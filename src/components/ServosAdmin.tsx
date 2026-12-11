"use client";
import { useEffect, useState } from "react";
import { Copy, Plus, ShieldCheck, X } from "lucide-react";
import { ministries, servoApi, type ServantInvitation } from "@/lib/servos";
const initial = {
  maranata: false,
  escuta: false,
  missao: false,
  celula: false,
};
export default function ServosAdmin({ demo = false }: { demo?: boolean }) {
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [ministry, setMinistry] = useState("comunicacao"),
    [journey, setJourney] = useState(initial),
    [items, setItems] = useState<ServantInvitation[]>([]),
    [link, setLink] = useState(""),
    [error, setError] = useState(""),
    [access, setAccess] = useState(demo ? "ready" : "loading");
  useEffect(() => {
    if (!demo)
      servoApi("invitations")
        .then((d) => {
          setItems(d.invitations);
          setAccess("ready");
        })
        .catch((e) => {
          setError(e.message);
          setAccess("denied");
        });
  }, [demo]);
  async function create(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (demo) {
      setLink(location.origin + "/servos/convite/?demo=1");
      return;
    }
    try {
      const d = await servoApi("invitations", {
        method: "POST",
        body: JSON.stringify({ name, email, ministry, journey }),
      });
      setLink(location.origin + "/servos/convite/?codigo=" + d.token);
      setItems((x) => [d.invitation, ...x]);
      setName("");
      setEmail("");
      setJourney(initial);
    } catch (e) {
      setError((e as Error).message);
    }
  }
  async function revoke(id: string) {
    if (!demo)
      await servoApi("invitations", {
        method: "PATCH",
        body: JSON.stringify({ id, status: "revoked" }),
      });
    setItems((x) =>
      x.map((v) => (v.id === id ? { ...v, status: "revoked" } : v)),
    );
  }
  if (access !== "ready")
    return (
      <main className="sv-center sv-wrap">
        <ShieldCheck />
        <h1>
          {access === "loading"
            ? "Verificando sua liderança…"
            : "Área dos líderes"}
        </h1>
        <p>{access === "loading" ? "Aguarde um instante." : error}</p>
        {access === "denied" && (
          <a className="sv-button sv-glass" href="/servos/area/">
            Voltar para minha área
          </a>
        )}
      </main>
    );
  return (
    <main className="sv-admin sv-wrap">
      <header>
        <div>
          <p className="sv-admin-kicker">Coordenação · acesso restrito</p>
          <h1>Convites que chamam</h1>
          <p>Confirme a caminhada e envie um acesso pessoal para cada servo.</p>
        </div>
        <ShieldCheck size={70} />
      </header>
      {demo && (
        <div className="sv-demo">
          Demonstração do painel. Nenhum convite real será criado.
        </div>
      )}
      <div className="sv-admin-grid">
        <form className="sv-form sv-panel" onSubmit={create}>
          <div className="sv-panel-title">
            <span>01</span>
            <div>
              <h2>Novo convite</h2>
              <p>Dados da pessoa convidada</p>
            </div>
          </div>
          <label>Nome da pessoa</label>
          <input
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como aparecerá no convite"
          />
          <label>
            E-mail <small>(opcional)</small>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Ministério</label>
          <select
            value={ministry}
            onChange={(e) => setMinistry(e.target.value)}
          >
            {ministries.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          <fieldset>
            <legend>Confirme a caminhada</legend>
            {Object.keys(journey).map((k) => (
              <label className="sv-radio" key={k}>
                <input
                  type="checkbox"
                  checked={journey[k as keyof typeof journey]}
                  onChange={(e) =>
                    setJourney((v) => ({ ...v, [k]: e.target.checked }))
                  }
                />
                {k[0].toUpperCase() + k.slice(1)}
              </label>
            ))}
          </fieldset>
          <button className="sv-button sv-orange">
            <Plus />
            Criar convite pessoal
          </button>
          {error && <p className="sv-error">{error}</p>}
        </form>
        <section className="sv-panel">
          <div className="sv-panel-title">
            <span>02</span>
            <div>
              <h2>Link pronto</h2>
              <p>Envie individualmente</p>
            </div>
          </div>
          {link ? (
            <>
              <p>Envie somente para a pessoa convidada.</p>
              <input readOnly value={link} />
              <button
                className="sv-button sv-glass"
                onClick={() => navigator.clipboard.writeText(link)}
              >
                <Copy />
                Copiar link
              </button>
            </>
          ) : (
            <p className="sv-small">
              O link aparecerá aqui uma única vez depois da criação.
            </p>
          )}
        </section>
      </div>
      <section className="sv-admin-list">
        <h2>Convites recentes</h2>
        {items.length ? (
          items.map((i) => (
            <article key={i.id}>
              <div>
                <b>{i.guest_name}</b>
                <span>
                  {ministries.find((m) => m.id === i.ministry)?.name} ·{" "}
                  {i.status}
                </span>
              </div>
              {i.status === "active" && (
                <button onClick={() => revoke(i.id)}>
                  <X />
                  Revogar
                </button>
              )}
            </article>
          ))
        ) : (
          <p>Nenhum convite criado ainda.</p>
        )}
      </section>
    </main>
  );
}
