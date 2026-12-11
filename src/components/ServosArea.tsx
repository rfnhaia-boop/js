"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  Music,
  Users,
  Heart,
  BookOpen,
  Wrench,
  ShieldCheck,
  Clock,
  Check,
  LockKeyhole,
} from "lucide-react";
import {
  ministries,
  demoSession,
  servoApi,
  type ServoSession,
  type ServoMember,
  type CommPost,
} from "@/lib/servos";
import { signInPath } from "@/lib/maranata-member";
import Modal from "./Modal";
import "./Servos.css";
const icons = [Camera, Music, Users, Heart, BookOpen, Wrench];
export default function ServosArea() {
  const [session, setSession] = useState<ServoSession | null>(null),
    [demo, setDemo] = useState(false),
    [state, setState] = useState("loading"),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [name, setName] = useState(""),
    [ministry, setMinistry] = useState("comunicacao"),
    [experience, setExperience] = useState("new"),
    [consent, setConsent] = useState(false),
    [selected, setSelected] = useState(""),
    [members, setMembers] = useState<ServoMember[]>([]),
    [manage, setManage] = useState(false),
    [posts, setPosts] = useState<CommPost[]>([]);
  async function load() {
    setError("");
    setState("loading");
    try {
      const s = await servoApi("session");
      setSession(s);
      setState("ready");
      if (s.active)
        try {
          setPosts(
            (await servoApi("posts")).posts.filter(
              (p: CommPost) => p.status === "published",
            ),
          );
        } catch {
          setError(
            "Seu acesso carregou, mas o mural não. Tente atualizar a página.",
          );
        }
    } catch (e) {
      setState((e as { status?: number }).status === 401 ? "login" : "error");
    }
  }
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    if (q.get("demo") === "1") {
      setDemo(true);
      setSession(demoSession);
      setState("ready");
    } else void load();
    if (q.get("chegada") === "nova") setExperience("new");
    if (ministries.some((m) => m.id === q.get("ministerio")))
      setMinistry(q.get("ministerio")!);
  }, []);
  async function request(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const d = await servoApi("request", {
        method: "POST",
        body: JSON.stringify({ name, ministry, experience, consent }),
      });
      setSession((s) => (s ? { ...s, member: d.member } : s));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function openMembers() {
    setManage(true);
    setBusy(true);
    setError("");
    if (demo) {
      setMembers([
        {
          user_id: "example",
          name: "Servo de exemplo",
          email: "exemplo@exemplo.com",
          ministry: "comunicacao",
          experience: "new",
          status: "pending",
          created_at: "",
        },
      ]);
      setBusy(false);
      return;
    }
    try {
      setMembers((await servoApi("members")).members);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function changeMember(m: ServoMember, status: string) {
    setBusy(true);
    setError("");
    try {
      if (!demo)
        await servoApi("members", {
          method: "PATCH",
          body: JSON.stringify({
            user_id: m.user_id,
            status,
            ministry: m.ministry,
            role: m.role || "member",
          }),
        });
      setMembers((ms) =>
        ms.map((x) => (x.user_id === m.user_id ? { ...x, status } : x)),
      );
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if (state === "loading")
    return (
      <main id="conteudo" className="sv-center sv-wrap" role="status">
        <h1>Preparando seu espaço…</h1>
      </main>
    );
  if (state === "error" || state === "login")
    return (
      <main id="conteudo" className="sv-center sv-wrap">
        <Image src="/art/tau-icon.png" width={70} height={80} alt="" />
        <h1>
          {state === "login"
            ? "Seu lugar na missão."
            : "Vamos tentar novamente?"}
        </h1>
        <p>
          {state === "login"
            ? "Entre com a mesma conta usada para aceitar seu convite. Seu ministério aparecerá automaticamente."
            : "Não foi possível carregar a área dos servos."}
        </p>
        {state === "login" ? (
          <a
            className="sv-button sv-gold"
            href={signInPath("/servos/area/")}
            target="_top"
          >
            Entrar com ChatGPT
          </a>
        ) : (
          <button className="sv-button sv-gold" onClick={load}>
            Tentar novamente
          </button>
        )}
        <a className="sv-underlink" href="/servos/area/?demo=1">
          Explorar a demonstração
        </a>
        <Link href="/servos/" className="sv-underlink">
          Voltar à apresentação
        </Link>
      </main>
    );
  if (!session?.active)
    return (
      <main id="conteudo" className="sv-access sv-wrap">
        <aside>
          <Image src="/art/tau-icon.png" width={66} height={76} alt="" />
          <h1>
            O seu sim
            <br />
            começa aqui.
          </h1>
          <p>Esta área é liberada por um convite pessoal da coordenação.</p>
          <p className="sv-small">
            A área é exclusiva para servos com acesso liberado pela coordenação.
          </p>
        </aside>
        <section className="sv-panel">
          {session?.member ? (
            <>
              <Clock />
              <h2>
                {session.member.status === "revoked"
                  ? "Converse com a coordenação."
                  : "Recebemos seu pedido."}
              </h2>
              <p>
                {session.member.status === "revoked"
                  ? "Seu acesso está pausado. A equipe poderá orientar os próximos passos."
                  : "Seu pedido aguarda acolhida e liberação da equipe. Não é necessário preencher novamente."}
              </p>
              <p>
                <b>{session.member.name}</b>
                <br />
                {
                  ministries.find((m) => m.id === session.member?.ministry)
                    ?.name
                }
              </p>
              <button className="sv-button sv-glass" onClick={load}>
                Verificar meu acesso
              </button>
              <a
                href="https://www.instagram.com/js.varzeapaulista/"
                target="_blank"
                rel="noreferrer"
                className="sv-underlink"
              >
                Falar com a comunidade
              </a>
            </>
          ) : (
            <>
              <LockKeyhole />
              <h2>Acesso somente por convite</h2>
              <p>
                Abra o link pessoal enviado pela coordenação, aceite o convite e
                entre com sua conta. A autorização será aplicada
                automaticamente.
              </p>
              <Link className="sv-button sv-gold" href="/servos/">
                Entender a caminhada
              </Link>
            </>
          )}
          {error && (
            <p role="alert" className="sv-error">
              {error}
            </p>
          )}
        </section>
      </main>
    );
  return (
    <main id="conteudo" className="sv-hub sv-wrap">
      {demo && (
        <div className="sv-demo">
          Demonstração: pessoas e posts de exemplo. Alterações ficam apenas
          nesta página.
        </div>
      )}
      <header className="sv-hub-head">
        <div>
          <p>Área dos servos</p>
          <h1>
            {session.admin
              ? "Vamos cuidar da missão."
              : `Que bom ter você, ${session.member?.name.split(" ")[0]}.`}
          </h1>
          <p>Encontre seu ministério e acompanhe o que estamos preparando.</p>
        </div>
        <Image src="/art/tau-icon.png" width={80} height={90} alt="" />
      </header>
      <div className="sv-hub-toolbar">
        <span>
          <ShieldCheck size={18} />
          {session.admin ? "Coordenação" : "Acesso liberado"}
        </span>
        <div className="sv-actions">
          {(session.admin || session.leader) && (
            <Link className="sv-button sv-gold" href="/servos/admin/">
              Criar convites
            </Link>
          )}
          {session.admin && (
            <button className="sv-button sv-glass" onClick={openMembers}>
              Gerenciar acessos
            </button>
          )}
        </div>
      </div>
      <section aria-label="Ministérios" className="sv-ministry-grid">
        {ministries.map((m, i) => {
          const Icon = icons[i];
          return m.id === "comunicacao" ? (
            <Link
              key={m.id}
              href={"/servos/comunicacao/" + (demo ? "?demo=1" : "")}
              className="sv-hub-communication"
            >
              <Image
                src="/art/servos-comunicacao.png"
                alt=""
                fill
                sizes="(max-width:700px) 100vw,60vw"
              />
              <div>
                <Icon />
                <h2>{m.name}</h2>
                <p>
                  Da primeira ideia ao post. Crie, revise e compartilhe com a
                  equipe.
                </p>
                <span className="sv-button sv-glass">
                  {session.communication
                    ? "Abrir Comunicação"
                    : "Ver mural da Comunicação"}
                </span>
              </div>
            </Link>
          ) : (
            <button
              key={m.id}
              className="sv-ministry-card"
              onClick={() => setSelected(m.name)}
            >
              <Icon />
              <h2>{m.name}</h2>
              <p>{m.description}</p>
              <small>Espaço em preparação</small>
            </button>
          );
        })}
      </section>
      <section className="sv-hub-mural">
        <h2>Da Comunicação para a missão.</h2>
        <p>Publicações internas aprovadas pela coordenação.</p>
        {posts.length ? (
          posts.map((p) => (
            <article key={p.id}>
              <h3>{p.title}</h3>
              <p>{p.caption}</p>
            </article>
          ))
        ) : (
          <div className="sv-empty">
            <Camera />
            <p>O mural está pronto para a primeira publicação da equipe.</p>
            <Link href={"/servos/comunicacao/" + (demo ? "?demo=1" : "")}>
              Abrir Comunicação
            </Link>
          </div>
        )}
      </section>
      {error && (
        <p role="alert" className="sv-error">
          {error}
        </p>
      )}
      {selected && (
        <Modal title={selected} onClose={() => setSelected("")}>
          <p>
            Este ministério já tem seu lugar na área dos servos. Os materiais, a
            escala e os avisos serão construídos com a equipe nas próximas
            etapas.
          </p>
          <button className="sv-button sv-gold" onClick={() => setSelected("")}>
            Voltar aos ministérios
          </button>
        </Modal>
      )}
      {manage && (
        <Modal title="Acessos dos servos" onClose={() => setManage(false)}>
          <p>
            A liberação vale para esta área. A permissão de entrada no site
            continua independente.
          </p>
          {busy && <p role="status">Atualizando…</p>}
          {!busy && !members.length && (
            <p>Nenhuma solicitação recebida ainda.</p>
          )}
          {members.map((m) => (
            <article className="sv-request" key={m.user_id}>
              <h3>{m.name}</h3>
              <p>{m.email}</p>
              <label>
                Ministério
                <select
                  value={m.ministry}
                  onChange={(e) =>
                    setMembers((ms) =>
                      ms.map((x) =>
                        x.user_id === m.user_id
                          ? { ...x, ministry: e.target.value }
                          : x,
                      ),
                    )
                  }
                >
                  {ministries.map((v) => (
                    <option value={v.id} key={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </label>
              {m.ministry === "comunicacao" && (
                <label>
                  Função
                  <select
                    value={m.role || "member"}
                    onChange={(e) =>
                      setMembers((ms) =>
                        ms.map((x) =>
                          x.user_id === m.user_id
                            ? { ...x, role: e.target.value }
                            : x,
                        ),
                      )
                    }
                  >
                    <option value="member">Membro da equipe</option>
                    <option value="leader">Líder da Comunicação</option>
                  </select>
                </label>
              )}
              <p>
                {m.experience === "new" ? "Novo servo" : "Já serve"} ·{" "}
                {m.status === "approved"
                  ? "Acesso liberado"
                  : m.status === "revoked"
                    ? "Acesso pausado"
                    : "Aguardando liberação"}
              </p>
              <div className="sv-actions">
                <button
                  disabled={busy}
                  className="sv-button sv-gold"
                  onClick={() => changeMember(m, "approved")}
                >
                  <Check size={16} />
                  Liberar acesso
                </button>
                {m.status === "approved" && (
                  <button
                    disabled={busy}
                    className="sv-button sv-glass"
                    onClick={() => changeMember(m, "revoked")}
                  >
                    <LockKeyhole size={16} />
                    Pausar acesso
                  </button>
                )}
              </div>
            </article>
          ))}
          {error && (
            <p role="alert" className="sv-error">
              {error}
            </p>
          )}
        </Modal>
      )}
    </main>
  );
}
