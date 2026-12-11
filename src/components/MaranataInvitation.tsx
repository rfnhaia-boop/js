'use client';

import {useEffect, useRef, useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight, RotateCcw, CalendarDays, MapPin} from 'lucide-react';
import './MaranataInvitation.css';

export default function MaranataInvitation() {
  const [name, setName] = useState('');
  const [phase, setPhase] = useState<'sealed'|'opening'|'letter'>('sealed');
  const [origin, setOrigin] = useState('aberto');
  const heading = useRef<HTMLHeadingElement>(null);
  const seal = useRef<HTMLButtonElement>(null);

  useEffect(() => {const q=new URLSearchParams(window.location.search);const n=(q.get('nome')||'').trim().slice(0,60);setName(n);setOrigin(q.get('origem')==='pessoal'||(n&&q.get('origem')!=='aberto')?'pessoal':'aberto');}, []);
  useEffect(() => {
    if (phase !== 'opening') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setPhase('letter'), reduced ? 0 : 1850);
    return () => window.clearTimeout(timer);
  }, [phase]);
  useEffect(() => {if (phase === 'letter') heading.current?.focus({preventScroll:true});}, [phase]);

  function replay() {
    setPhase('sealed');
    requestAnimationFrame(() => seal.current?.focus({preventScroll:true}));
  }

  return <main id="conteudo" className={`mi-experience mi-phase-${phase}`}>
    <div className="mi-landscape" aria-hidden="true"><Image src="/art/maranata.png" alt="" fill preload sizes="100vw"/><div/></div>
    <div className="mi-aura" aria-hidden="true"/>
    <div className="mi-dust" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{'--i':i} as React.CSSProperties}/>)}</div>
    <header className="mi-brand"><Image src="/art/tau-icon.png" alt="" width={30} height={36}/><span>Jovens Sarados<span>UM CONVITE PARA VOCÊ</span></span></header>

    {phase !== 'letter' ? <section className="mi-arrival" aria-label="Seu convite do Maranatá">
      <div className="mi-intro"><span className="mi-kicker">ANTES DE UM NOVO CAMINHO, UM ENCONTRO.</span><h1>Tem um lugar<br/>esperando por <em>você.</em></h1><p>{name ? `${name}, preparamos algo especial para você.` : 'Jovem Sarado, preparamos algo especial para você.'}</p></div>
      <div className="mi-envelope-space">
        <div className="mi-envelope" aria-hidden="true">
          <div className="mi-envelope-back"/>
          <div className="mi-paper-peek"><Image src="/art/tau-icon.png" width={48} height={60} alt=""/><span>Você é nosso convidado.</span><strong>Maranatá</strong></div>
          <div className="mi-envelope-pocket"><span>MARANATÁ</span><small>Uma nova história começa no encontro.</small></div>
          <div className="mi-envelope-fold"/>
        </div>
        <button ref={seal} className="mi-seal" aria-label="Romper o selo e abrir meu convite" onClick={()=>setPhase('opening')} disabled={phase==='opening'}><span className="mi-seal-ring"/><Image src="/art/tau-icon.png" width={62} height={70} alt=""/><span className="mi-seal-glint"/></button>
      </div>
      <div className="mi-open-prompt"><button disabled={phase==='opening'} onClick={()=>setPhase('opening')}>{phase==='opening'?'Um encontro espera por você…':'Toque no selo para abrir'}{phase==='sealed'&&<ArrowRight size={16}/>}</button><span>Feito com carinho. Entregue ao seu coração.</span></div>
      <span className="mi-status" role="status">{phase==='opening'?'Abrindo seu convite do Maranatá.':''}</span>
    </section> : <section className="mi-unveiled" aria-label="Convite aberto">
      <article className="mi-letter">
        <div className="mi-letter-border" aria-hidden="true"/>
        <div className="mi-letter-top"><span>{origin==='pessoal'?'UM CONVITE PESSOAL':'UM CONVITE PARA VOCÊ'}</span><Image src="/art/tau-icon.png" alt="Tau dos Jovens Sarados" width={58} height={72}/><span>UM NOVO COMEÇO</span></div>
        <p className="mi-letter-prelude">Existem encontros que ficam com a gente.</p>
        <h1 ref={heading} tabIndex={-1}>Maranatá<span>O próximo pode ser o seu.</span></h1>
        <div className="mi-letter-rule" aria-hidden="true"><span>✦</span></div>
        <p className="mi-dear">{name ? `${name},` : 'Jovem Sarado,'}</p>
        <div className="mi-message"><p>Em meio a tantos caminhos, queremos te convidar a fazer uma pausa. A respirar fundo. A abrir o coração para um encontro com Jesus.</p><p>Você não precisa ter todas as respostas.<br/><strong>Só precisa dar o primeiro passo.</strong></p><p>O Maranatá é o nosso retiro de jovens e o início de uma caminhada na missão. Um tempo de oração, amizade e descobertas — vivido com uma comunidade que quer caminhar com você.</p></div>
        <p className="mi-letter-invitation">Vem viver essa história com a gente?</p>
        <div className="mi-letter-details"><span><CalendarDays size={15}/>Data a confirmar</span><span><MapPin size={15}/>Local a confirmar</span></div>
        <Link className="mi-accept" href={`/maranata/cadastro/?origem=${origin}${name?`&nome=${encodeURIComponent(name)}`:''}`}>Quero dar esse primeiro passo</Link>
        <p className="mi-signoff">Com carinho e oração,<strong>Jovens Sarados</strong><span>Tudo por Jesus. Nada sem Maria.</span></p>
      </article>
      <div className="mi-after-letter"><button onClick={replay}><RotateCcw size={14}/>Reviver a abertura</button><Link href="/maranata/">Conhecer o retiro<ArrowRight size={14}/></Link></div>
    </section>}
    <footer className="mi-footer">MARANATÁ <span>✦</span> JOVENS SARADOS</footer>

  </main>;
}
