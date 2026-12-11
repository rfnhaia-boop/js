"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Camera,
  Plus,
  Search,
  ImagePlus,
  Copy,
  Check,
  Save,
  X,
  CalendarDays,
  Send,
  Download,
  Eye,
  Users,
  Images,
  Clock3,
} from "lucide-react";
import {
  servoApi,
  samplePosts,
  demoSession,
  statusNames,
  type CommPost,
  type ServoSession,
  type MinistryShift,
} from "@/lib/servos";
import { signInPath } from "@/lib/maranata-member";
import Modal from "./Modal";
import "./Servos.css";
import "./CommunicationDashboard.css";
const fresh = (): CommPost => ({
  id: "",
  author_id: "",
  author_name: "",
  title: "",
  caption: "",
  format: "feed",
  planned_date: "",
  status: "draft",
  image_url: "",
  version: 0,
  created_at: "",
  updated_at: "",
});
export default function Communication() {
  const [session, setSession] = useState<ServoSession | null>(null),
    [posts, setPosts] = useState<CommPost[]>([]),
    [team, setTeam] = useState<{ user_id: string; name: string }[]>([]),
    [shifts, setShifts] = useState<MinistryShift[]>([]),
    [state, setState] = useState("loading"),
    [demo, setDemo] = useState(false),
    [filter, setFilter] = useState("all"),
    [query, setQuery] = useState(""),
    [edit, setEdit] = useState<CommPost | null>(null),
    [file, setFile] = useState<File | null>(null),
    [localImage, setLocalImage] = useState(""),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState(""),
    [dirty, setDirty] = useState(false),
    [discard, setDiscard] = useState(false),
    [publishConfirm, setPublishConfirm] = useState(false);
  const editorTitle = useRef<HTMLInputElement>(null);
  async function load() {
    setState("loading");
    setError("");
    try {
      const s = await servoApi("session");
      setSession(s);
      if (!s.active) {
        setState("pending");
        return;
      }
      const [postData, teamData, shiftData] = await Promise.all([
        servoApi("posts"),
        servoApi("team"),
        servoApi("shifts"),
      ]);
      setPosts(postData.posts);
      setTeam(teamData.members);
      setShifts(shiftData.shifts);
      setState("ready");
    } catch (e) {
      setState((e as { status?: number }).status === 401 ? "login" : "error");
    }
  }
  useEffect(() => {
    if (new URLSearchParams(location.search).get("demo") === "1") {
      setDemo(true);
      setSession(demoSession);
      setPosts(samplePosts);
      setTeam([
        { user_id: "1", name: "Ana Clara" },
        { user_id: "2", name: "Gabriel" },
        { user_id: "3", name: "Maria Eduarda" },
      ]);
      setShifts([
        {
          id: "1",
          ministry: "comunicacao",
          title: "Encontro de sábado",
          service_date: "2026-12-05",
          start_time: "17:00",
          notes: "Fotos, stories e acolhida",
          created_at: "",
        },
        {
          id: "2",
          ministry: "comunicacao",
          title: "Missa da missão",
          service_date: "2026-12-12",
          start_time: "17:00",
          notes: "Registrar a celebração",
          created_at: "",
        },
      ]);
      setState("ready");
    } else void load();
  }, []);
  useEffect(() => {
    if (file) {
      const u = URL.createObjectURL(file);
      setLocalImage(u);
      return () => URL.revokeObjectURL(u);
    }
    setLocalImage("");
  }, [file]);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function open(p: CommPost) {
    setEdit({ ...p });
    setFile(null);
    setDirty(false);
    setError("");
    setNotice("");
    setTimeout(() => editorTitle.current?.focus(), 0);
  }
  function close() {
    if (dirty) {
      setDiscard(true);
      return;
    }
    setEdit(null);
    setFile(null);
    setError("");
  }
  function change(key: keyof CommPost, value: string) {
    setEdit((p) => (p ? { ...p, [key]: value } : p));
    setDirty(true);
    setNotice("");
  }
  function receiveFile(f?: File) {
    if (!f) return;
    if (
      !["image/png", "image/jpeg", "image/webp"].includes(f.type) ||
      f.size > 8 * 1024 * 1024
    ) {
      setError("Escolha PNG, JPEG ou WebP de até 8 MB.");
      return;
    }
    setError("");
    setFile(f);
    setDirty(true);
  }
  async function save(status = "draft") {
    if (!edit) return;
    if (edit.title.trim().length < 3) {
      setError("Dê um título de pelo menos 3 letras ao post.");
      editorTitle.current?.focus();
      return;
    }
    if (status === "review" && !edit.caption.trim()) {
      setError("Escreva a legenda antes de enviar para revisão.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    let saved = edit;
    try {
      if (demo) {
        saved = {
          ...edit,
          id: edit.id || `demo-${Date.now()}`,
          author_id: "demo",
          author_name: "Equipe de exemplo",
          status,
          version: edit.version + 1,
          image_url: localImage
            ? await new Promise<string>((resolve, reject) => {
                const r = new FileReader();
                r.onload = () => resolve(String(r.result));
                r.onerror = reject;
                r.readAsDataURL(file!);
              })
            : edit.image_url,
        };
      } else {
        if (!saved.id)
          saved = (
            await servoApi("posts", {
              method: "POST",
              body: JSON.stringify(saved),
            })
          ).post;
        else
          saved = (
            await servoApi("posts/" + saved.id, {
              method: "PATCH",
              body: JSON.stringify({ ...saved, status: "draft" }),
            })
          ).post;
        setEdit(saved);
        if (file) {
          saved = (
            await servoApi("posts/" + saved.id + "/image", {
              method: "PUT",
              body: file,
              headers: { "Content-Type": file.type },
            })
          ).post;
          setEdit(saved);
          setFile(null);
        }
        if (status !== "draft")
          saved = (
            await servoApi("posts/" + saved.id, {
              method: "PATCH",
              body: JSON.stringify({ ...saved, status }),
            })
          ).post;
      }
      setPosts((ps) => [saved, ...ps.filter((p) => p.id !== saved.id)]);
      setEdit(saved);
      setFile(null);
      setDirty(false);
      setNotice(
        demo
          ? "Alteração aplicada na demonstração."
          : status === "review"
            ? "Post enviado para revisão."
            : "Rascunho salvo.",
      );
    } catch (e) {
      setEdit(saved);
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function transition(status: string) {
    if (!edit) return;
    setBusy(true);
    setError("");
    try {
      const p = demo
        ? { ...edit, status, version: edit.version + 1 }
        : (
            await servoApi("posts/" + edit.id, {
              method: "PATCH",
              body: JSON.stringify({ ...edit, status }),
            })
          ).post;
      setEdit(p);
      setPosts((ps) => ps.map((x) => (x.id === p.id ? p : x)));
      setNotice(
        status === "published"
          ? "Publicado no mural interno. Nenhuma rede social recebeu este post."
          : "Post devolvido para rascunho.",
      );
      setDirty(false);
      setPublishConfirm(false);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function copy() {
    if (!edit) return;
    try {
      await navigator.clipboard.writeText(edit.caption);
      setNotice("Legenda copiada.");
    } catch {
      setError(
        "Não foi possível copiar automaticamente. Selecione a legenda e copie.",
      );
    }
  }
  const canEdit =
      !!edit &&
      !!session?.communication &&
      (session.admin || edit.author_id === session.member?.user_id || !edit.id),
    locked = edit?.status !== "draft",
    shown = posts.filter(
      (p) =>
        (filter === "all" || p.status === filter) &&
        `${p.title} ${p.caption}`.toLowerCase().includes(query.toLowerCase()),
    );
  if (state !== "ready")
    return (
      <main id="conteudo" className="sv-center sv-wrap">
        <Camera size={44} />
        <h1>
          {state === "loading"
            ? "Abrindo Comunicação…"
            : state === "pending"
              ? "Seu acesso está a caminho."
              : state === "login"
                ? "Entre para continuar."
                : "Não foi possível abrir os conteúdos."}
        </h1>
        <p>
          {state === "pending"
            ? "A coordenação precisa liberar seu acesso à área dos servos."
            : "Criação, revisão e histórias da nossa missão."}
        </p>
        {state === "login" && (
          <a
            className="sv-button sv-gold"
            href={signInPath("/servos/comunicacao/")}
            target="_top"
          >
            Entrar com ChatGPT
          </a>
        )}
        {state === "error" && (
          <button onClick={load} className="sv-button sv-gold">
            Tentar novamente
          </button>
        )}
        <Link href="/servos/area/" className="sv-underlink">
          Área dos servos
        </Link>
        <a href="/servos/comunicacao/?demo=1" className="sv-underlink">
          Experimentar com posts de exemplo
        </a>
      </main>
    );
  return (
    <main id="conteudo" className="sv-studio sv-wrap">
      {demo && (
        <div className="sv-demo">
          Demonstração interativa · Posts fictícios. Nada é salvo no servidor ou
          publicado nas redes.
        </div>
      )}
      <Link
        className="sv-underlink"
        href={"/servos/area/" + (demo ? "?demo=1" : "")}
      >
        Todos os ministérios
      </Link>
      <header className="sv-studio-header">
        <div>
          <p>Ministério da Comunicação</p>
          <h1>
            Histórias que
            <br />
            aproximam.
          </h1>
          <p>Crie com intenção. Revise em equipe. Compartilhe a missão.</p>
        </div>
        <div className="sv-studio-still">
          <Image
            src="/art/servos-comunicacao.png"
            alt="Mesa de criação da Comunicação, arte ilustrativa"
            fill
            sizes="330px"
          />
        </div>
      </header>
      {!edit ? (
        <>
          <section className="sv-comm-overview">
            <article>
              <div>
                <Images />
                <span>Fotos da missão</span>
              </div>
              <strong>{posts.filter((p) => p.image_url).length}</strong>
              <p>Memórias enviadas pela equipe.</p>
              <button onClick={() => open(fresh())}>Enviar fotos</button>
            </article>
            <article>
              <div>
                <CalendarDays />
                <span>Próximas escalas</span>
              </div>
              <strong>{shifts.length}</strong>
              <p>
                {shifts[0]
                  ? `${new Date(shifts[0].service_date + "T12:00:00").toLocaleDateString("pt-BR")} · ${shifts[0].start_time || "horário a definir"}`
                  : "Nenhuma escala cadastrada."}
              </p>
              <a href="#escala">Ver calendário</a>
            </article>
            <article>
              <div>
                <Users />
                <span>Equipe da Comunicação</span>
              </div>
              <strong>{team.length}</strong>
              <p>Servos com acesso liberado.</p>
              <a href="#equipe">Ver equipe</a>
            </article>
          </section>
          <section id="escala" className="sv-comm-calendar">
            <header>
              <div>
                <Clock3 />
                <h2>Calendário de serviço</h2>
              </div>
              <p>Quando a Comunicação serve.</p>
            </header>
            <div>
              {shifts.length ? (
                shifts.slice(0, 6).map((s) => (
                  <article key={s.id}>
                    <time>
                      <b>
                        {new Date(
                          s.service_date + "T12:00:00",
                        ).toLocaleDateString("pt-BR", { day: "2-digit" })}
                      </b>
                      <span>
                        {new Date(
                          s.service_date + "T12:00:00",
                        ).toLocaleDateString("pt-BR", { month: "short" })}
                      </span>
                    </time>
                    <div>
                      <h3>{s.title}</h3>
                      <p>
                        {s.start_time && `${s.start_time} · `}
                        {s.notes || "Detalhes com a coordenação"}
                      </p>
                    </div>
                  </article>
                ))
              ) : (
                <p className="sv-small">
                  A coordenação ainda não publicou a próxima escala.
                </p>
              )}
            </div>
          </section>
          <section id="equipe" className="sv-comm-team">
            <header>
              <h2>Todo mundo da Comunicação</h2>
              <span>{team.length} pessoas</span>
            </header>
            <div>
              {team.map((m, i) => (
                <article key={m.user_id}>
                  <span>
                    {m.name
                      .split(" ")
                      .map((x) => x[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <b>{m.name}</b>
                    <small>
                      {i === 0 && session?.admin
                        ? "Coordenação"
                        : "Comunicação"}
                    </small>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <div className="sv-studio-tools">
            <div className="sv-filter" aria-label="Etapas dos conteúdos">
              {[
                ["all", session?.communication ? "Todos" : "Mural"],
                ...(session?.communication
                  ? [
                      ["draft", "Rascunhos"],
                      ["review", "Em revisão"],
                    ]
                  : []),
                ...(session?.communication ? [["published", "Mural"]] : []),
              ].map(([value, label]) => (
                <button
                  aria-pressed={filter === value}
                  className={filter === value ? "active" : ""}
                  key={value}
                  onClick={() => setFilter(value)}
                >
                  {label}
                  <span>
                    {
                      posts.filter((p) => value === "all" || p.status === value)
                        .length
                    }
                  </span>
                </button>
              ))}
            </div>
            {session?.communication && (
              <button
                className="sv-button sv-gold"
                onClick={() => open(fresh())}
              >
                <Plus size={18} />
                Criar post
              </button>
            )}
          </div>
          <label className="sv-search">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar um conteúdo"
              aria-label="Buscar um conteúdo"
            />
          </label>
          <div className="sv-post-list">
            {shown.map((p) => (
              <button
                key={p.id}
                className="sv-post-row"
                onClick={() => open(p)}
              >
                <div className="sv-post-thumb">
                  {p.image_url ? (
                    <img src={p.image_url} alt="" />
                  ) : (
                    <ImagePlus />
                  )}
                </div>
                <div>
                  <span className={"sv-status " + p.status}>
                    {statusNames[p.status]}
                  </span>
                  <h2>{p.title}</h2>
                  <p>{p.caption || "A legenda ainda está em branco."}</p>
                  <small>
                    {p.format === "story"
                      ? "Story"
                      : p.format === "reels"
                        ? "Reels"
                        : "Feed"}{" "}
                    ·{" "}
                    {p.planned_date
                      ? new Date(
                          p.planned_date + "T12:00:00",
                        ).toLocaleDateString("pt-BR")
                      : "Sem data prevista"}
                  </small>
                </div>
                <span className="sv-post-open">
                  <Eye size={18} />
                  Abrir
                </span>
              </button>
            ))}
          </div>
          {!shown.length && (
            <div className="sv-empty">
              <Camera size={36} />
              <h2>
                {query
                  ? "Nenhum conteúdo encontrado."
                  : "A próxima história começa aqui."}
              </h2>
              <p>
                {query
                  ? "Tente outro termo de busca."
                  : session?.communication
                    ? "Crie o primeiro rascunho da Comunicação."
                    : "Os posts aparecem aqui depois da revisão e publicação no mural."}
              </p>
            </div>
          )}
          <p className="sv-small">
            O mural é interno. A data é uma previsão de trabalho; não agenda
            publicações no Instagram.
          </p>
        </>
      ) : (
        <section className="sv-editor">
          <div className="sv-editor-top">
            <div>
              <span className={"sv-status " + edit.status}>
                {statusNames[edit.status]}
              </span>
              <h2>{edit.id ? "Detalhes do conteúdo" : "Um novo conteúdo"}</h2>
            </div>
            <button
              className="sv-button sv-glass"
              disabled={busy}
              onClick={close}
            >
              <X size={18} />
              Fechar
            </button>
          </div>
          <div className="sv-editor-grid">
            <div>
              <fieldset
                className="sv-form sv-editor-fields"
                disabled={busy || !canEdit || locked}
              >
                <label htmlFor="post-title">Título para a equipe</label>
                <input
                  id="post-title"
                  ref={editorTitle}
                  value={edit.title}
                  maxLength={120}
                  onChange={(e) => change("title", e.target.value)}
                  placeholder="Qual história vamos contar?"
                />
                <div className="sv-form-columns">
                  <div>
                    <label htmlFor="post-format">Formato</label>
                    <select
                      id="post-format"
                      value={edit.format}
                      onChange={(e) => change("format", e.target.value)}
                    >
                      <option value="feed">Feed</option>
                      <option value="story">Story</option>
                      <option value="reels">Reels (roteiro e capa)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="post-date">
                      Data prevista <small>(opcional)</small>
                    </label>
                    <input
                      type="date"
                      id="post-date"
                      value={edit.planned_date}
                      onChange={(e) => change("planned_date", e.target.value)}
                    />
                  </div>
                </div>
                <label htmlFor="post-caption">
                  {edit.format === "reels" ? "Legenda / roteiro" : "Legenda"}
                </label>
                <textarea
                  id="post-caption"
                  rows={8}
                  value={edit.caption}
                  maxLength={2200}
                  onChange={(e) => change("caption", e.target.value)}
                  placeholder="Escreva uma mensagem que acolha e aproxime…"
                />
                <small className="sv-character-count">
                  {edit.caption.length} / 2200
                </small>
                <label className="sv-upload">
                  <ImagePlus />
                  <span>
                    {file
                      ? file.name
                      : edit.image_url
                        ? "Trocar imagem"
                        : "Adicionar uma imagem"}
                    <small>PNG, JPEG ou WebP · até 8 MB</small>
                  </span>
                  <input
                    aria-label="Imagem do post"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => receiveFile(e.target.files?.[0])}
                  />
                </label>
              </fieldset>
              {locked && (
                <p className="sv-small">
                  Conteúdo{" "}
                  {edit.status === "review"
                    ? "em revisão"
                    : "publicado no mural"}
                  .{" "}
                  {canEdit
                    ? "Volte para rascunho para editar."
                    : "Somente o autor e a coordenação podem editar."}
                </p>
              )}
              {error && (
                <p className="sv-error" role="alert">
                  {error}
                </p>
              )}
              {notice && (
                <p className="sv-notice" role="status">
                  <Check size={16} />
                  {notice}
                </p>
              )}
              <div className="sv-editor-actions">
                {canEdit && !locked && (
                  <>
                    <button
                      className="sv-button sv-glass"
                      disabled={busy}
                      onClick={() => save("draft")}
                    >
                      <Save size={17} />
                      {busy ? "Salvando…" : "Salvar rascunho"}
                    </button>
                    <button
                      className="sv-button sv-gold"
                      disabled={busy}
                      onClick={() => save("review")}
                    >
                      <Send size={17} />
                      Enviar para revisão
                    </button>
                  </>
                )}
                {canEdit && locked && (
                  <button
                    disabled={busy}
                    className="sv-button sv-glass"
                    onClick={() => transition("draft")}
                  >
                    Voltar para rascunho
                  </button>
                )}
                {session?.admin && edit.status === "review" && (
                  <button
                    disabled={busy}
                    className="sv-button sv-gold"
                    onClick={() => setPublishConfirm(true)}
                  >
                    Publicar no mural
                  </button>
                )}
              </div>
              <div className="sv-export-actions">
                <button disabled={!edit.caption || busy} onClick={copy}>
                  <Copy size={16} />
                  Copiar legenda
                </button>
                {edit.image_url && !file && (
                  <a href={edit.image_url} download="post-js">
                    <Download size={16} />
                    Baixar imagem
                  </a>
                )}
              </div>
            </div>
            <aside className="sv-preview">
              <p>Prévia do conteúdo</p>
              <article className={"sv-phone " + edit.format}>
                <header>
                  <Image
                    src="/art/tau-icon.png"
                    width={26}
                    height={30}
                    alt=""
                  />
                  <b>Jovens Sarados</b>
                  <span>Comunicação</span>
                </header>
                <div className="sv-preview-image">
                  {localImage || edit.image_url ? (
                    <img
                      src={localImage || edit.image_url}
                      alt="Prévia da imagem selecionada"
                    />
                  ) : (
                    <div>
                      <ImagePlus size={38} />
                      <p>Sua imagem aparece aqui.</p>
                    </div>
                  )}
                </div>
                <div className="sv-preview-caption">
                  <b>{edit.title || "Uma história da nossa missão"}</b>
                  <p>
                    {edit.caption ||
                      "Escreva a legenda para ver como o conteúdo vai ficar."}
                  </p>
                </div>
              </article>
              <p className="sv-small">
                Prévia visual. A publicação aqui é no mural dos servos.
              </p>
            </aside>
          </div>
        </section>
      )}
      {discard && (
        <Modal title="Sair sem salvar?" onClose={() => setDiscard(false)}>
          <p>As alterações deste rascunho ainda não foram salvas.</p>
          <div className="sv-actions">
            <button
              className="sv-button sv-gold"
              onClick={() => setDiscard(false)}
            >
              Continuar editando
            </button>
            <button
              className="sv-button sv-glass"
              onClick={() => {
                setDiscard(false);
                setDirty(false);
                setEdit(null);
                setFile(null);
              }}
            >
              Descartar alterações
            </button>
          </div>
        </Modal>
      )}
      {publishConfirm && (
        <Modal
          title="Publicar no mural dos servos?"
          onClose={() => setPublishConfirm(false)}
        >
          <p>
            “{edit?.title}” ficará visível para os servos com acesso liberado.
            Isso não publica no Instagram ou em outras redes sociais.
          </p>
          <button
            disabled={busy}
            className="sv-button sv-gold"
            onClick={() => transition("published")}
          >
            {busy ? "Publicando…" : "Confirmar publicação no mural"}
          </button>
          {error && <p role="alert">{error}</p>}
        </Modal>
      )}
    </main>
  );
}
