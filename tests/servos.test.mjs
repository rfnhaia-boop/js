import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync } from "node:fs";
import worker from "../worker/index.mjs";

function environment() {
  const db = new DatabaseSync(":memory:");
  for (const file of readdirSync(
    new URL("../drizzle/", import.meta.url),
  ).filter((n) => n.endsWith(".sql")))
    db.exec(
      readFileSync(new URL("../drizzle/" + file, import.meta.url), "utf8"),
    );
  const files = new Map();
  return {
    _db: db,
    SERVOS_COORDINATOR_USER_ID: "coord",
    DB: {
      prepare(sql) {
        return {
          bind(...values) {
            return {
              async first() {
                return db.prepare(sql).get(...values) || null;
              },
              async run() {
                const result = db.prepare(sql).run(...values);
                return { meta: { changes: Number(result.changes) } };
              },
              async all() {
                return { results: db.prepare(sql).all(...values) };
              },
            };
          },
        };
      },
    },
    BUCKET: {
      async put(key, body, options) {
        files.set(key, { body, options });
      },
      async get(key) {
        const f = files.get(key);
        return f
          ? {
              body: f.body,
              httpMetadata: { contentType: f.options.httpMetadata.contentType },
            }
          : null;
      },
      async delete(key) {
        files.delete(key);
      },
    },
    ASSETS: { fetch: async () => new Response("static") },
  };
}
function request(
  path,
  {
    user = "alice",
    email = "alice@example.com",
    method = "GET",
    body,
    raw,
    type = "application/json",
    origin = "https://example.com",
  } = {},
) {
  return new Request("https://example.com/api/servos/" + path, {
    method,
    headers: {
      ...(user
        ? {
            "oai-authenticated-user-id": user,
            "oai-authenticated-user-email": email,
          }
        : {}),
      ...(method === "GET" ? {} : { Origin: origin, "Content-Type": type }),
    },
    body: raw ?? (body === undefined ? undefined : JSON.stringify(body)),
  });
}
const join = {
  name: "Servo Exemplo",
  ministry: "comunicacao",
  experience: "new",
  consent: true,
};
async function approve(env, user = "alice", email = "alice@example.com") {
  env._db
    .prepare(
      "INSERT INTO servo_members (user_id,name,email,ministry,experience,status,role,created_at) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET status='approved',ministry='comunicacao'",
    )
    .run(
      user,
      "Servo Exemplo",
      email,
      "comunicacao",
      "invited",
      "approved",
      "member",
      new Date().toISOString(),
    );
  return new Response(null, { status: 200 });
}

test("servos require identity and approval", async () => {
  const env = environment();
  assert.equal(
    (await worker.fetch(request("session", { user: null }), env)).status,
    401,
  );
  assert.equal(
    (
      await worker.fetch(
        request("request", { method: "POST", body: join }),
        env,
      )
    ).status,
    403,
  );
  assert.equal((await worker.fetch(request("posts"), env)).status, 403);
  await approve(env);
  assert.equal((await worker.fetch(request("posts"), env)).status, 200);
});
test("only coordinator manages access", async () => {
  const env = environment();
  await approve(env);
  assert.equal(
    (await worker.fetch(request("members", { method: "GET" }), env)).status,
    403,
  );
  assert.equal(
    (
      await worker.fetch(
        request("members", { user: "coord", email: "coordenacao@example.com" }),
        env,
      )
    ).status,
    200,
  );
  assert.equal((await approve(env)).status, 200);
});
test("communication draft follows review then coordinator publication", async () => {
  const env = environment();
  await approve(env);
  const created = await (
    await worker.fetch(
      request("posts", {
        method: "POST",
        body: {
          title: "Encontro de sábado",
          caption: "",
          format: "feed",
          planned_date: "",
        },
      }),
      env,
    )
  ).json();
  assert.equal(created.post.status, "draft");
  let version = created.post.version;
  assert.equal(
    (
      await worker.fetch(
        request("posts/" + created.post.id, {
          method: "PATCH",
          body: { ...created.post, version, status: "review" },
        }),
        env,
      )
    ).status,
    422,
  );
  let reviewed = await (
    await worker.fetch(
      request("posts/" + created.post.id, {
        method: "PATCH",
        body: {
          ...created.post,
          version,
          caption: "Uma legenda acolhedora.",
          status: "review",
        },
      }),
      env,
    )
  ).json();
  assert.equal(reviewed.post.status, "review");
  assert.equal(
    (
      await worker.fetch(
        request("posts/" + created.post.id, {
          method: "PATCH",
          body: { ...reviewed.post, status: "published" },
        }),
        env,
      )
    ).status,
    403,
  );
  const published = await (
    await worker.fetch(
      request("posts/" + created.post.id, {
        user: "coord",
        email: "coordenacao@example.com",
        method: "PATCH",
        body: { ...reviewed.post, status: "published" },
      }),
      env,
    )
  ).json();
  assert.equal(published.post.status, "published");
});
test("image upload validates type and draft version", async () => {
  const env = environment();
  await approve(env);
  const { post } = await (
    await worker.fetch(
      request("posts", {
        method: "POST",
        body: {
          title: "Post com imagem",
          caption: "Legenda",
          format: "story",
          planned_date: "",
        },
      }),
      env,
    )
  ).json();
  assert.equal(
    (
      await worker.fetch(
        request("posts/" + post.id + "/image", {
          method: "PUT",
          raw: new Uint8Array([1, 2, 3]),
          type: "text/plain",
        }),
        env,
      )
    ).status,
    415,
  );
  const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 0, 0]);
  const uploaded = await (
    await worker.fetch(
      request("posts/" + post.id + "/image", {
        method: "PUT",
        raw: png,
        type: "image/png",
      }),
      env,
    )
  ).json();
  assert.match(uploaded.post.image_url, /\/api\/servos\/posts\/.+\/image/);
  assert.equal(
    (await worker.fetch(request("posts/" + post.id + "/image"), env)).status,
    200,
  );
});
test("approved non communication members see only mural posts", async () => {
  const env = environment();
  await approve(env);
  const { post } = await (
    await worker.fetch(
      request("posts", {
        method: "POST",
        body: {
          title: "Rascunho privado",
          caption: "Legenda",
          format: "feed",
          planned_date: "",
        },
      }),
      env,
    )
  ).json();
  env._db
    .prepare(
      "INSERT INTO servo_members (user_id,name,email,ministry,experience,status,role,created_at) VALUES (?,?,?,?,?,?,?,?)",
    )
    .run(
      "music",
      "Músico",
      "music@example.com",
      "musica",
      "invited",
      "approved",
      "member",
      new Date().toISOString(),
    );
  const result = await (
    await worker.fetch(
      request("posts", { user: "music", email: "music@example.com" }),
      env,
    )
  ).json();
  assert.deepEqual(result.posts, []);
  assert.equal(
    (
      await worker.fetch(
        request("posts/" + post.id, {
          user: "music",
          email: "music@example.com",
        }),
        env,
      )
    ).status,
    403,
  );
});
