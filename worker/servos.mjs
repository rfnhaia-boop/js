const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
const ministries = [
  "comunicacao",
  "musica",
  "acolhida",
  "intercessao",
  "liturgia",
  "estrutura",
];
const clean = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const row = (env, uid) =>
  env.DB.prepare("SELECT * FROM servo_members WHERE user_id = ?")
    .bind(uid)
    .first();
const post = (env, id) =>
  env.DB.prepare("SELECT * FROM communication_posts WHERE id = ?")
    .bind(id)
    .first();
const list = async (query) => (await query.all()).results;
const isAdmin = (request, env) =>
  Boolean(env.SERVOS_COORDINATOR_USER_ID) &&
  request.headers.get("oai-authenticated-user-id") ===
    env.SERVOS_COORDINATOR_USER_ID;
const hash = async (value) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)),
    ),
  )
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("");
const safeInvite = (i) => ({
  id: i.id,
  guest_name: i.guest_name,
  ministry: i.ministry,
  journey: JSON.parse(i.journey || "{}"),
  status: i.status,
  created_at: i.created_at,
});
const apiPost = (p) => ({
  ...p,
  image_url: p.image_key
    ? `/api/servos/posts/${p.id}/image?v=${p.version}`
    : "",
  image_key: undefined,
});
async function body(req, limit = 16000) {
  if (!req.headers.get("Content-Type")?.startsWith("application/json"))
    throw { status: 415, message: "Envie os dados em JSON." };
  const raw = await req.text();
  if (raw.length > limit)
    throw { status: 413, message: "Conteúdo muito grande." };
  try {
    return JSON.parse(raw);
  } catch {
    throw { status: 400, message: "Dados inválidos." };
  }
}
function validatePost(b) {
  const title = clean(b.title, 120),
    caption = clean(b.caption, 2200),
    format = b.format,
    plannedDate = clean(b.planned_date, 10);
  if (
    title.length < 3 ||
    !["feed", "story", "reels"].includes(format) ||
    (plannedDate && !/^\d{4}-\d{2}-\d{2}$/.test(plannedDate))
  )
    return null;
  return { title, caption, format, plannedDate };
}
function imageType(bytes) {
  if (
    bytes[0] === 137 &&
    bytes[1] === 80 &&
    bytes[2] === 78 &&
    bytes[3] === 71 &&
    bytes[4] === 13 &&
    bytes[5] === 10 &&
    bytes[6] === 26 &&
    bytes[7] === 10
  )
    return "image/png";
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255)
    return "image/jpeg";
  if (
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  )
    return "image/webp";
  return null;
}
export async function servosFetch(request, env) {
  try {
    const url = new URL(request.url),
      path = url.pathname.replace(/\/$/, ""),
      uid = request.headers.get("oai-authenticated-user-id"),
      admin = isAdmin(request, env);
    if (!env.DB)
      return json({ error: "A área está indisponível. Tente novamente." }, 503);
    if (
      ["POST", "PUT", "PATCH", "DELETE"].includes(request.method) &&
      request.headers.get("Origin") !== url.origin
    )
      return json({ error: "Origem não autorizada." }, 403);
    if (path === "/api/servos/invitation" && request.method === "GET") {
      const token = clean(url.searchParams.get("token"), 200);
      if (token.length < 20) return json({ error: "Convite inválido." }, 404);
      const invitation = await env.DB.prepare(
        "SELECT * FROM servant_invitations WHERE token_hash = ?",
      )
        .bind(await hash(token))
        .first();
      if (!invitation) return json({ error: "Convite não encontrado." }, 404);
      if (invitation.status !== "active")
        return json(
          { error: "Este convite já foi utilizado ou encerrado." },
          410,
        );
      return json({
        invitation: safeInvite(invitation),
        authenticated: Boolean(uid),
      });
    }
    if (!uid)
      return json(
        { error: "Entre com sua conta para acessar os servos." },
        401,
      );
    const member = await row(env, uid),
      leader =
        member?.status === "approved" &&
        member?.ministry === "comunicacao" &&
        member?.role === "leader",
      active = admin || member?.status === "approved",
      communication = admin || (active && member?.ministry === "comunicacao");
    if (path === "/api/servos/session" && request.method === "GET")
      return json({
        admin,
        leader,
        active,
        communication,
        member: member || null,
      });
    if (path === "/api/servos/request" && request.method === "POST") {
      return json(
        {
          error:
            "O acesso de servos acontece somente por convite da coordenação.",
        },
        403,
      );
    }
    if (path === "/api/servos/invitations" && request.method === "GET") {
      if (!admin && !leader)
        return json(
          { error: "Apenas líderes da Comunicação gerenciam convites." },
          403,
        );
      const invitations = await list(
        env.DB.prepare(
          "SELECT id,guest_name,ministry,journey,status,created_at,accepted_at FROM servant_invitations ORDER BY created_at DESC LIMIT 200",
        ).bind(),
      );
      return json({ invitations: invitations.map(safeInvite) });
    }
    if (path === "/api/servos/invitations" && request.method === "POST") {
      if (!admin && !leader)
        return json(
          { error: "Apenas líderes da Comunicação criam convites." },
          403,
        );
      const b = await body(request),
        name = clean(b.name, 100),
        email = clean(b.email, 200),
        ministry = clean(b.ministry, 40),
        journey = b.journey || {};
      if (leader && ministry !== "comunicacao")
        return json(
          {
            error:
              "Líderes da Comunicação convidam apenas para a própria equipe.",
          },
          403,
        );
      if (
        name.length < 2 ||
        !ministries.includes(ministry) ||
        !["maranata", "escuta", "missao", "celula"].every(
          (k) => journey[k] === true,
        )
      )
        return json(
          { error: "Confirme o nome e todas as etapas da caminhada." },
          422,
        );
      const token = crypto.randomUUID() + crypto.randomUUID(),
        id = crypto.randomUUID(),
        now = new Date().toISOString();
      await env.DB.prepare(
        "INSERT INTO servant_invitations (id,token_hash,guest_name,guest_email,ministry,journey,status,created_by,created_at) VALUES (?,?,?,?,?,?,?,?,?)",
      )
        .bind(
          id,
          await hash(token),
          name,
          email,
          ministry,
          JSON.stringify(journey),
          "active",
          uid,
          now,
        )
        .run();
      return json(
        {
          invitation: {
            id,
            guest_name: name,
            ministry,
            journey,
            status: "active",
            created_at: now,
          },
          token,
        },
        201,
      );
    }
    if (path === "/api/servos/invitations" && request.method === "PATCH") {
      if (!admin && !leader)
        return json(
          { error: "Apenas líderes da Comunicação gerenciam convites." },
          403,
        );
      const b = await body(request);
      if (typeof b.id !== "string" || b.status !== "revoked")
        return json({ error: "Convite inválido." }, 422);
      await env.DB.prepare(
        "UPDATE servant_invitations SET status='revoked',revoked_at=? WHERE id=? AND status='active'",
      )
        .bind(new Date().toISOString(), b.id)
        .run();
      return json({ ok: true });
    }
    if (path === "/api/servos/invitation/accept" && request.method === "POST") {
      const b = await body(request),
        token = clean(b.token, 200);
      if (token.length < 20 || b.consent !== true)
        return json({ error: "Confirme o convite e a autorização." }, 422);
      const tokenHash = await hash(token),
        invitation = await env.DB.prepare(
          "SELECT * FROM servant_invitations WHERE token_hash=? AND status='active'",
        )
          .bind(tokenHash)
          .first();
      if (!invitation)
        return json({ error: "Este convite não está mais disponível." }, 410);
      const now = new Date().toISOString();
      const used = await env.DB.prepare(
        "UPDATE servant_invitations SET status='used',accepted_by=?,accepted_at=? WHERE id=? AND status='active'",
      )
        .bind(uid, now, invitation.id)
        .run();
      if (!used.meta?.changes)
        return json({ error: "Este convite já foi utilizado." }, 410);
      await env.DB.prepare(
        "INSERT INTO servo_members (user_id,name,email,ministry,experience,status,created_at) VALUES (?,?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET name=excluded.name,email=excluded.email,ministry=excluded.ministry,experience='invited',status='approved'",
      )
        .bind(
          uid,
          invitation.guest_name,
          request.headers.get("oai-authenticated-user-email") ||
            invitation.guest_email,
          invitation.ministry,
          "invited",
          "approved",
          now,
        )
        .run();
      return json({ ok: true });
    }
    if (path === "/api/servos/members" && request.method === "GET") {
      if (!admin)
        return json({ error: "Apenas a coordenação gerencia acessos." }, 403);
      return json({
        members: await list(
          env.DB.prepare(
            "SELECT * FROM servo_members ORDER BY created_at DESC LIMIT 200",
          ).bind(),
        ),
      });
    }
    if (path === "/api/servos/members" && request.method === "PATCH") {
      if (!admin)
        return json({ error: "Apenas a coordenação gerencia acessos." }, 403);
      const b = await body(request);
      if (
        typeof b.user_id !== "string" ||
        !["approved", "revoked"].includes(b.status) ||
        !ministries.includes(b.ministry) ||
        !["member", "leader"].includes(b.role || "member")
      )
        return json({ error: "Acesso inválido." }, 422);
      if (!(await row(env, b.user_id)))
        return json({ error: "Solicitação não encontrada." }, 404);
      await env.DB.prepare(
        "UPDATE servo_members SET status = ?, ministry = ?, role = ? WHERE user_id = ?",
      )
        .bind(b.status, b.ministry, b.role || "member", b.user_id)
        .run();
      return json({ ok: true });
    }
    if (!active)
      return json(
        { error: "Seu acesso precisa ser liberado pela coordenação." },
        403,
      );
    if (path === "/api/servos/team" && request.method === "GET") {
      if (!communication)
        return json({ error: "Conteúdo restrito à Comunicação." }, 403);
      const members = await list(
        env.DB.prepare(
          "SELECT user_id,name,ministry,status,created_at FROM servo_members WHERE status='approved' AND ministry='comunicacao' ORDER BY name ASC LIMIT 200",
        ).bind(),
      );
      return json({ members });
    }
    if (path === "/api/servos/shifts" && request.method === "GET") {
      if (!communication)
        return json({ error: "Conteúdo restrito à Comunicação." }, 403);
      return json({
        shifts: await list(
          env.DB.prepare(
            "SELECT id,ministry,title,service_date,start_time,notes,created_at FROM ministry_shifts WHERE ministry='comunicacao' ORDER BY service_date ASC,start_time ASC LIMIT 100",
          ).bind(),
        ),
      });
    }
    if (path === "/api/servos/shifts" && request.method === "POST") {
      if (!admin)
        return json({ error: "A coordenação organiza a escala." }, 403);
      const b = await body(request),
        title = clean(b.title, 100),
        date = clean(b.service_date, 10),
        time = clean(b.start_time, 5),
        notes = clean(b.notes, 500);
      if (
        title.length < 3 ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        (time && !/^\d{2}:\d{2}$/.test(time))
      )
        return json({ error: "Confira o título, a data e o horário." }, 422);
      const shift = {
        id: crypto.randomUUID(),
        ministry: "comunicacao",
        title,
        service_date: date,
        start_time: time,
        notes,
        created_at: new Date().toISOString(),
      };
      await env.DB.prepare(
        "INSERT INTO ministry_shifts (id,ministry,title,service_date,start_time,notes,created_by,created_at) VALUES (?,?,?,?,?,?,?,?)",
      )
        .bind(
          shift.id,
          shift.ministry,
          shift.title,
          shift.service_date,
          shift.start_time,
          shift.notes,
          uid,
          shift.created_at,
        )
        .run();
      return json({ shift }, 201);
    }
    if (path === "/api/servos/posts" && request.method === "GET") {
      const rows = communication
        ? await list(
            env.DB.prepare(
              "SELECT * FROM communication_posts ORDER BY updated_at DESC LIMIT 100",
            ).bind(),
          )
        : await list(
            env.DB.prepare(
              "SELECT * FROM communication_posts WHERE status = 'published' ORDER BY updated_at DESC LIMIT 100",
            ).bind(),
          );
      return json({ posts: rows.map(apiPost) });
    }
    if (path === "/api/servos/posts" && request.method === "POST") {
      if (!communication)
        return json(
          { error: "A criação de posts é do ministério da Comunicação." },
          403,
        );
      const b = await body(request),
        p = validatePost(b);
      if (!p)
        return json({ error: "Informe título, formato e data válida." }, 422);
      const id = crypto.randomUUID(),
        now = new Date().toISOString();
      await env.DB.prepare(
        "INSERT INTO communication_posts (id,author_id,author_name,title,caption,format,planned_date,status,image_key,version,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
      )
        .bind(
          id,
          uid,
          member?.name || "Coordenação JS",
          p.title,
          p.caption,
          p.format,
          p.plannedDate,
          "draft",
          "",
          1,
          now,
          now,
        )
        .run();
      return json({ post: apiPost(await post(env, id)) }, 201);
    }
    const match = path.match(/^\/api\/servos\/posts\/([a-f0-9-]+)(\/image)?$/);
    if (match) {
      const p = await post(env, match[1]);
      if (!p) return json({ error: "Post não encontrado." }, 404);
      if (!communication && p.status !== "published")
        return json({ error: "Conteúdo restrito à Comunicação." }, 403);
      if (match[2] && request.method === "GET") {
        if (!p.image_key || !env.BUCKET)
          return json({ error: "Imagem não encontrada." }, 404);
        const object = await env.BUCKET.get(p.image_key);
        if (!object) return json({ error: "Imagem não encontrada." }, 404);
        return new Response(object.body, {
          headers: {
            "Content-Type":
              object.httpMetadata?.contentType || "application/octet-stream",
            "Cache-Control": "private, no-store",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }
      if (!communication || (!admin && p.author_id !== uid))
        return json({ error: "Você só pode editar os seus posts." }, 403);
      if (match[2] && request.method === "PUT") {
        if (p.status !== "draft")
          return json(
            { error: "Volte o post para rascunho antes de trocar a imagem." },
            409,
          );
        if (!env.BUCKET)
          return json({ error: "O envio de imagens está indisponível." }, 503);
        if (
          Number(request.headers.get("Content-Length") || 0) >
          8 * 1024 * 1024
        )
          return json({ error: "Use uma imagem de até 8 MB." }, 413);
        const buffer = await request.arrayBuffer();
        if (buffer.byteLength > 8 * 1024 * 1024)
          return json({ error: "Use uma imagem de até 8 MB." }, 413);
        const type = imageType(new Uint8Array(buffer));
        if (!type) return json({ error: "Envie PNG, JPEG ou WebP." }, 415);
        const key = `servos/${p.id}/${crypto.randomUUID()}`;
        await env.BUCKET.put(key, buffer, {
          httpMetadata: { contentType: type },
        });
        const result = await env.DB.prepare(
          "UPDATE communication_posts SET image_key = ?, version = version + 1, updated_at = ? WHERE id = ? AND version = ? AND status = 'draft'",
        )
          .bind(key, new Date().toISOString(), p.id, p.version)
          .run();
        if (result.meta?.changes === 0) {
          await env.BUCKET.delete(key);
          return json(
            { error: "O post mudou. Reabra para carregar a versão atual." },
            409,
          );
        }
        if (p.image_key) await env.BUCKET.delete(p.image_key);
        return json({ post: apiPost(await post(env, p.id)) });
      }
      if (!match[2] && request.method === "PATCH") {
        const b = await body(request),
          next = b.status || p.status;
        if (!["draft", "review", "published"].includes(next))
          return json({ error: "Etapa inválida." }, 422);
        if (b.version !== p.version)
          return json(
            { error: "O post mudou. Reabra para carregar a versão atual." },
            409,
          );
        if (next === "published" && (!admin || p.status !== "review"))
          return json(
            { error: "A coordenação publica posts que estão em revisão." },
            403,
          );
        if (p.status === "published" && next !== "draft")
          return json({ error: "Volte para rascunho antes de editar." }, 409);
        const fields = validatePost(b);
        if (!fields) return json({ error: "Confira os campos do post." }, 422);
        if (next === "review" && !fields.caption)
          return json(
            { error: "Escreva a legenda antes de enviar para revisão." },
            422,
          );
        const r = await env.DB.prepare(
          "UPDATE communication_posts SET title = ?,caption = ?,format = ?,planned_date = ?,status = ?,version = version + 1,updated_at = ? WHERE id = ? AND version = ?",
        )
          .bind(
            fields.title,
            fields.caption,
            fields.format,
            fields.plannedDate,
            next,
            new Date().toISOString(),
            p.id,
            p.version,
          )
          .run();
        if (r.meta?.changes === 0)
          return json(
            { error: "O post mudou. Reabra para carregar a versão atual." },
            409,
          );
        return json({ post: apiPost(await post(env, p.id)) });
      }
    }
    return json({ error: "Rota não encontrada." }, 404);
  } catch (e) {
    return json(
      {
        error: e?.status
          ? e.message
          : "Não foi possível concluir. Tente novamente.",
      },
      e?.status || 503,
    );
  }
}
