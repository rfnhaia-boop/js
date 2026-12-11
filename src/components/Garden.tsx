'use client';

import Image from 'next/image';
import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {Flame, Pause, Play, Plus, Trash2, X, Check} from 'lucide-react';
import {useJourney} from './Store';
import Modal from './Modal';

const prompts = [
  {label:'Quero agradecer', kind:'Gratidão', text:'Hoje eu agradeço por '},
  {label:'Preciso de força', kind:'Intenção', text:'Peço força para '},
  {label:'Rezar por alguém', kind:'Intenção', text:'Hoje eu quero rezar por '},
];
const positions = [[69,54],[83,67],[54,68],[75,79],[39,79],[88,48],[26,63],[58,84],[17,81],[42,55],[64,40],[91,84]];

function Candle({lit = true}: {lit?: boolean}) {
  return <span className={lit ? 'wax-candle lit' : 'wax-candle'} aria-hidden="true">
    <span className="flame-halo"/><span className="wax-flame"/><span className="wax-wick"/>
    <span className="wax-body"/><span className="wax-reflection"/>
  </span>;
}

export default function Garden({embedded = false}: {embedded?: boolean}) {
  const {data, addIntention, removeIntention, complete} = useJourney();
  const [form, setForm] = useState(false);
  const [text, setText] = useState('');
  const [kind, setKind] = useState('Intenção');
  const [selected, setSelected] = useState<string | null>(null);
  const [praying, setPraying] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [paused, setPaused] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const pauseRef = useRef<HTMLElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const intention = data.intentions.find(item => item.id === selected);
  const recent = data.intentions.slice(-12);
  const Heading = embedded ? 'h2' : 'h1';

  useEffect(() => {
    if (!praying || paused || seconds <= 0) return;
    const timer = setInterval(() => setSeconds(value => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, [praying, paused, seconds]);
  useEffect(() => { if (praying && seconds === 0) complete('prayer-moment'); }, [praying, seconds, complete]);
  useEffect(() => {
    if (!celebrating) return;
    const timer = setTimeout(() => setCelebrating(false), 5000);
    return () => clearTimeout(timer);
  }, [celebrating]);
  useEffect(() => { if (praying) pauseRef.current?.focus(); }, [praying]);

  function openPrayer(seed = '', category = 'Intenção') {
    setText(seed); setKind(category); setForm(true); setCelebrating(false);
  }
  function closePause() {
    setPraying(false);
    startRef.current?.focus();
  }
  const phase = seconds > 40 ? 'Respire com calma. Você pode chegar como está.'
    : seconds > 20 ? 'Entregue a Deus o que está no seu coração.' : 'Recorde uma alegria e permaneça em gratidão.';

  return <div className={embedded ? 'garden-experience embedded-garden' : 'garden-experience'}>
    <section className={`garden-scene living-garden${praying ? ' is-praying' : ''}${celebrating ? ' celebrating' : ''}`} aria-label="Jardim da Alegria">
      <Image src="/art/garden.png" alt="Jardim ilustrado com velas e um espelho d’água ao anoitecer" fill priority={!embedded} sizes="100vw"/>
      <div className="scene-overlay"/>
      <div className="garden-title" hidden={praying}>
        <span className="patron-name">Nossa Senhora da Alegria</span>
        <Heading>Uma pequena luz.<br/>Uma oração sua.</Heading>
        <p>O que você traz no coração hoje?<br/>Toque na vela e dê um lugar à sua oração.</p>
        <div className="prayer-prompts" aria-label="Por onde começar a oração">
          {prompts.map(prompt => <button key={prompt.label} onClick={() => openPrayer(prompt.text, prompt.kind)}>{prompt.label}</button>)}
        </div>
      </div>
      <div className="garden-lights" aria-label="Suas luzes no jardim" hidden={praying}>
        {recent.map((item, index) => <button key={item.id}
          className={`garden-candle${celebrating && index === recent.length - 1 ? ' just-lit' : ''}`}
          style={{left:`${positions[index][0]}%`, top:`${positions[index][1]}%`}}
          onClick={() => setSelected(item.id)} aria-label={`Ler ${item.kind.toLowerCase()}: ${item.text.slice(0,45)}`}>
          <Candle/><span className="candle-caption">{item.kind}</span>
        </button>)}
        {!recent.length && <button className="first-candle" onClick={() => openPrayer()} aria-label="Acender minha primeira luz">
          <span className="first-candle-ring"/><Candle lit={false}/><span>Toque para acender</span>
        </button>}
      </div>
      <div className="garden-bottom" hidden={praying}>
        <div className="garden-light-status">
          <span role="status">{celebrating ? <><Check size={17}/>Sua luz encontrou um lugar no jardim.</> : <><Flame size={17}/>{data.intentions.length ? `${data.intentions.length} ${data.intentions.length === 1 ? 'luz acesa por você' : 'luzes acesas por você'}` : 'O jardim começa com a sua luz.'}</>}</span>
          <small>{data.intentions.length ? 'Toque em uma vela para reler sua oração.' : 'Sua oração fica só com você, neste navegador.'}</small>
        </div>
        <div className="hero-actions">
          <button className="button primary" onClick={() => openPrayer()}><Plus size={18}/>{data.intentions.length ? 'Acender outra luz' : 'Acender uma luz'}</button>
          <button ref={startRef} className="button glass" onClick={() => {setSeconds(60); setPaused(false); setPraying(true);}}>Ficar um minuto</button>
        </div>
      </div>
      {praying && <section ref={pauseRef} tabIndex={-1} className="garden-pause" aria-label="Seu minuto de oração" onKeyDown={event => {if(event.key === 'Escape') closePause();}}>
        <button className="icon-button pause-close" onClick={closePause} aria-label="Sair do minuto de oração"><X/></button>
        <span className="patron-name">Seu momento com Maria</span>
        <h2>{seconds === 0 ? 'Leve essa paz com você.' : 'Apenas esteja aqui.'}</h2>
        <div className={`prayer-timer garden-breath${paused ? ' is-paused' : ''}`}>
          <svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="70"/><circle cx="80" cy="80" r="70" strokeDasharray="440" strokeDashoffset={440 * (1 - seconds / 60)}/></svg>
          <div><Candle/><strong>{seconds === 0 ? 'Amém' : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2,'0')}`}</strong></div>
        </div>
        <p className="timer-message" role="status">{seconds === 0 ? 'Seu momento de oração foi guardado na caminhada.' : phase}</p>
        {seconds > 0 ? <button className="button glass" onClick={() => setPaused(value => !value)}>{paused ? <Play size={16}/> : <Pause size={16}/>} {paused ? 'Continuar oração' : 'Pausar'}</button>
          : <button className="button primary" onClick={closePause}>Voltar ao jardim</button>}
      </section>}
    </section>

    {embedded ? <div className="garden-embedded-footer"><p>Este jardim é seu espaço de oração com Nossa Senhora da Alegria.</p><Link className="text-link" href="/experiencias/jardim/">Abrir meu jardim e minhas orações</Link></div>
      : <section className="section-wrap garden-journal"><div><span className="section-label">Seu espaço de oração</span><h2>O que você<br/>confia a Deus.</h2><p className="muted">Suas intenções ficam somente neste navegador. Elas não são publicadas nem enviadas à comunidade.</p></div>
        <div className="intention-list">{data.intentions.length === 0 ? <div className="empty-state"><Flame size={30}/><h3>Uma intenção de cada vez.</h3><p>Ao acender uma luz, sua oração aparece aqui para você retomar quando quiser.</p><button className="text-link" onClick={() => openPrayer()}>Escrever minha primeira oração</button></div>
          : data.intentions.map(item => <div className="intention-entry" key={item.id}><Flame size={20}/><div><small>{item.kind} · {new Date(item.created).toLocaleDateString('pt-BR')}</small><button className="intention-read-button" onClick={() => setSelected(item.id)}>{item.text}</button></div><button className="icon-button" onClick={() => removeIntention(item.id)} aria-label={`Apagar intenção: ${item.text.slice(0,30)}`}><Trash2 size={16}/></button></div>)}</div>
      </section>}

    {form && <Modal title="Acenda a sua luz" onClose={() => setForm(false)}>
      <div className="composer-candle"><Candle lit={!!text.trim()}/><p>Uma intenção ou um agradecimento.<br/>Escreva do seu jeito.</p></div>
      <form onSubmit={event => {
        event.preventDefault(); if (!text.trim()) return;
        addIntention(text.trim(), kind); complete('garden-intention'); setForm(false); setCelebrating(true);
      }}>
        <div className="segmented" role="group" aria-label="Tipo de oração">{['Intenção','Gratidão'].map(category => <button type="button" key={category} aria-pressed={kind === category} className={kind === category ? 'active' : ''} onClick={() => setKind(category)}>{category}</button>)}</div>
        <label htmlFor="prayer-text">O que está no seu coração?</label>
        <textarea autoFocus id="prayer-text" required maxLength={500} value={text} onChange={event => setText(event.target.value)} placeholder="Hoje eu gostaria de rezar por…"/>
        <div className="field-hint"><span>Visível apenas neste navegador</span><span>{text.length}/500</span></div>
        <button className="button primary full-width" disabled={!text.trim()}><Flame size={18}/>Acender minha luz</button>
      </form>
    </Modal>}
    {intention && <Modal title={intention.kind === 'Gratidão' ? 'Uma luz de gratidão' : 'Sua intenção'} onClose={() => setSelected(null)}>
      <div className="prayer-read"><Candle/><p>{intention.text}</p></div>
      <button className="button primary full-width" onClick={() => setSelected(null)}>Amém</button>
    </Modal>}
  </div>;
}
