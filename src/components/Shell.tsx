"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Footprints, Instagram, MapPin } from "lucide-react";
import { useJourney } from "./Store";
import "./MaranataFlow.css";
import "./Servos.css";
import "./ServosPoster.css";
import "./ServosPolish.css";
export function Tau({ className = "" }: { className?: string }) {
  return (
    <Image
      className={`tau-icon ${className}`}
      src="/art/tau-icon.png"
      width={48}
      height={48}
      alt=""
      aria-hidden="true"
    />
  );
}
export function Header() {
  const pathname = usePathname(),
    [open, setOpen] = useState(false);
  const { data } = useJourney();
  useEffect(() => setOpen(false), [pathname]);
  if (
    pathname.replace(/\/$/, "") === "/maranata/convite" ||
    pathname.startsWith("/servos/convite")
  )
    return null;
  if (pathname.startsWith("/servos"))
    return (
      <header className="sv-nav">
        <Link href="/" className="brand" aria-label="Jovens Sarados, início">
          <Tau />
          <span>
            Jovens
            <br />
            <b>Sarados</b>
          </span>
        </Link>
        <nav aria-label="Servos">
          <Link className="sv-nav-path" href="/servos/">
            Caminho
          </Link>
          <Link href="/servos/area/">Área reservada</Link>
        </nav>
      </header>
    );
  if (pathname.startsWith("/maranata") || pathname.startsWith("/minha-area"))
    return (
      <header className="mr-nav">
        <Link href="/" className="brand" aria-label="Jovens Sarados, início">
          <Tau />
          <span>
            Jovens
            <br />
            <b>Sarados</b>
          </span>
        </Link>
        <nav aria-label="Maranatá">
          <Link href="/maranata/">O retiro</Link>
          <Link href="/maranata/convite/?origem=aberto">Meu convite</Link>
          <Link href="/minha-area/">Minha área</Link>
        </nav>
      </header>
    );
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Jovens Sarados, início">
        <Tau />
        <span>
          Jovens
          <br />
          <b>Sarados</b>
        </span>
      </Link>
      <nav
        className={open ? "main-nav is-open" : "main-nav"}
        aria-label="Navegação principal"
      >
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>
          Início
        </Link>
        <Link
          href="/experiencias/"
          aria-current={
            pathname.startsWith("/experiencias") ? "page" : undefined
          }
        >
          Padroeiros
        </Link>
        <Link
          href="/terco/"
          aria-current={pathname.startsWith("/terco") ? "page" : undefined}
        >
          Rezar o terço
        </Link>
        <Link
          href="/maranata/"
          aria-current={pathname.startsWith("/maranata") ? "page" : undefined}
        >
          Maranatá
        </Link>
        <Link
          href="/encontros/"
          aria-current={pathname.startsWith("/encontros") ? "page" : undefined}
        >
          Nosso encontro
        </Link>
        <Link className="journey-link" href="/minha-caminhada/">
          <Footprints size={17} /> Minha caminhada{" "}
          {data.completed.length > 0 && (
            <span className="count">{data.completed.length}</span>
          )}
        </Link>
      </nav>
      <button
        className="icon-button menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
export function Footer() {
  const pathname = usePathname();
  if (pathname.replace(/\/$/, "") === "/maranata/convite") return null;
  return (
    <footer className="footer">
      <div className="footer-main">
        <Link href="/" className="brand">
          <Tau />
          <span>
            Jovens
            <br />
            <b>Sarados</b>
          </span>
        </Link>
        <p>
          Tudo por Jesus.
          <br />
          Nada sem Maria.
        </p>
        <div className="footer-links">
          <a
            href="https://www.instagram.com/js.varzeapaulista/"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={18} /> Nossa comunidade
          </a>
          <Link href="/encontros/">
            <MapPin size={18} /> Várzea Paulista, SP
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Uma comunidade. Muitos caminhos de encontro.</span>
        <span>
          Prévia do novo site • As artes dos ambientes são ilustrativas.
        </span>
      </div>
    </footer>
  );
}
