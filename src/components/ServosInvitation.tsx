"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, LockKeyhole, MailOpen } from "lucide-react";
import { servoApi, type ServantInvitation } from "@/lib/servos";
const demo: ServantInvitation = {
  id: "demo",
  guest_name: "Jovem Sarado",
  ministry: "comunicacao",
  journey: { maranata: true, escuta: true, missao: true, celula: true },
  status: "active",
  created_at: "",
};
export default function ServosInvitation({
  token,
  isDemo,
}: {
  token: string;
  isDemo: boolean;
}) {
  const [invite, setInvite] = useState<ServantInvitation | null>(
      isDemo ? demo : null,
    ),
    [opened, setOpened] = useState(false),
    [auth, setAuth] = useState(isDemo),
    [accepting, setAccepting] = useState(false),
    [done, setDone] = useState(false),
    [error, setError] = useState("");
  useEffect(() => {
    if (isDemo || !token) return;
    servoApi("invitation?token=" + encodeURIComponent(token))
      .then((d) => {
        setInvite(d.invitation);
        setAuth(d.authenticated);
      })
      .catch((e) => setError(e.message));
  }, [token, isDemo]);
  useEffect(() => {
    if (!auth || isDemo || !token || done || accepting) return;
    const key = "js-invite-accept:" + token;
    if (sessionStorage.getItem(key) === "1") {
      sessionStorage.removeItem(key);
      void accept();
    }
  }, [auth, token, isDemo, done, accepting]);
  async function accept() {
    if (isDemo) {
      setDone(true);
      return;
    }
    try {
      setAccepting(true);
      await servoApi("invitation/accept", {
        method: "POST",
        body: JSON.stringify({ token, consent: true }),
      });
      if (isDemo) setDone(true);
      else window.location.replace("/servos/comunicacao/");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setAccepting(false);
    }
  }
  const visibleError =
    error ||
    (!token && !isDemo
      ? "Este convite precisa do link completo enviado pela coordenação."
      : "");
  if (visibleError)
    return (
      <main className="sv-invite-shell">
        <div className="sv-invite-letter">
          <LockKeyhole />
          <h1>Convite indisponível</h1>
          <p>{visibleError}</p>
          <Link href="/servos/">Conhecer a caminhada</Link>
        </div>
      </main>
    );
  if (!invite)
    return (
      <main className="sv-invite-shell">
        <p>Preparando seu convite…</p>
      </main>
    );
  if (done)
    return (
      <main className="sv-invite-shell">
        <div className="sv-invite-letter sv-done">
          <Check />
          <p className="sv-stamp">SEU SIM FOI RECEBIDO</p>
          <h1>Bem-vindo à Comunicação.</h1>
          <p>
            Sua área foi liberada. Agora é hora de criar, cuidar da memória e
            servir por amor.
          </p>
          <Link
            className="sv-button sv-orange"
            href="/servos/area/"
            target="_top"
          >
            Entrar na área dos servos
          </Link>
        </div>
      </main>
    );
  return (
    <main className={"sv-invite-shell " + (opened ? "is-open" : "")}>
      <div className="sv-invite-glow" />
      <button
        className="sv-envelope"
        onClick={() => setOpened(true)}
        aria-label="Abrir convite"
      >
        <span>
          <Image
            src="/art/tau-icon.png"
            width={56}
            height={66}
            alt="TAU Jovens Sarados"
          />
        </span>
        <i />
        <b>ABRIR CONVITE</b>
      </button>
      {opened && (
        <section className="sv-invite-letter">
          <MailOpen />
          <p className="sv-stamp">CONVITE PESSOAL · COMUNICAÇÃO</p>
          <h1>
            {invite.guest_name},<br />
            <i>a missão reconheceu seu caminho.</i>
          </h1>
          <p>
            Você foi convidado para servir na Comunicação dos Jovens Sarados.
            Seu olhar, sua presença e sua criatividade têm lugar aqui.
          </p>
          <div className="sv-invite-stages">
            {["Maranatá", "Escuta", "Missão", "Célula"].map((x) => (
              <span key={x}>
                <Check size={14} />
                {x}
              </span>
            ))}
          </div>
          {!auth ? (
            <a
              className="sv-button sv-orange"
              target="_top"
              onClick={() =>
                sessionStorage.setItem("js-invite-accept:" + token, "1")
              }
              href={
                "/signin-with-chatgpt?return_to=" +
                encodeURIComponent("/servos/convite/?codigo=" + token)
              }
            >
              Aceitar convite e entrar
            </a>
          ) : (
            <button
              disabled={accepting}
              onClick={accept}
              className="sv-button sv-orange"
            >
              {accepting ? "Liberando sua área…" : "Aceitar e abrir minha área"}
            </button>
          )}
        </section>
      )}
    </main>
  );
}
