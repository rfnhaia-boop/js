import Image from "next/image";
import Link from "next/link";
import { ArrowRight, LockKeyhole, Camera } from "lucide-react";
const stages = [
  ["01", "Maranatá", "O primeiro encontro com a missão."],
  ["02", "Escuta", "Tempo de acolher, discernir e caminhar."],
  ["03", "Missão", "Viver a experiência junto da comunidade."],
  ["04", "Célula", "Criar raízes antes de assumir um serviço."],
];
export default function ServosLanding() {
  return (
    <main id="conteudo" className="sv-page sv-poster">
      <section className="sv-new-hero">
        <Image
          src="/art/servos-hero.png"
          alt="Jovens preparando um encontro"
          fill
          priority
          sizes="100vw"
        />
        <div className="sv-new-shade" />
        <div className="sv-wrap sv-new-copy">
          <p className="sv-stamp">Jovens Sarados · Missão Várzea Paulista</p>
          <h1>
            VOCÊ NÃO SE
            <br />
            <i>INSCREVE</i>
            <br />
            PARA SERVIR.
          </h1>
          <p>
            O serviço nasce de uma caminhada. Esta área não é um cadastro
            público: cada convite é reconhecido e enviado pela coordenação.
          </p>
          <div className="sv-actions">
            <Link className="sv-button sv-orange" href="/servos/area/">
              Já faço parte <ArrowRight size={18} />
            </Link>
            <a className="sv-button sv-glass" href="#caminho">
              Entender o caminho
            </a>
          </div>
        </div>
        <div className="sv-vertical">SERVIR POR AMOR · JOÃO 12,26</div>
      </section>
      <section id="caminho" className="sv-journey sv-wrap">
        <header>
          <p className="sv-stamp teal">ANTES DO CONVITE</p>
          <h2>
            RAÍZES
            <br />
            PROFUNDAS.
          </h2>
          <p>
            As etapas abaixo registram o caminho vivido junto da comunidade.
          </p>
        </header>
        <div>
          {stages.map(([n, t, d]) => (
            <article key={n}>
              <b>{n}</b>
              <span>
                <h3>{t}</h3>
                <p>{d}</p>
              </span>
            </article>
          ))}
        </div>
      </section>
      <section className="sv-communication-call">
        <div className="sv-wrap">
          <p className="sv-stamp">PRIMEIRO MINISTÉRIO</p>
          <Camera size={38} />
          <h2>COMUNICAÇÃO</h2>
          <p>
            Não é só postar. É guardar a memória, revelar a alegria e levar a
            missão para quem ainda não chegou.
          </p>
          <Link className="sv-button sv-orange" href="/servos/area/">
            Entrar na área reservada
          </Link>
        </div>
      </section>
      <section className="sv-reserved sv-wrap">
        <LockKeyhole />
        <h2>Recebeu um convite?</h2>
        <p>
          Abra o link pessoal enviado pela coordenação. Cada convite funciona
          uma única vez e libera o ministério correto.
        </p>
        <Link href="/servos/area/" className="sv-underlink">
          Acessar minha área
        </Link>
      </section>
    </main>
  );
}
