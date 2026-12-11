'use client';

import Link from 'next/link';
import {useState} from 'react';
import {Check, Heart, Sun, BookOpen, Leaf, HandHeart, Play} from 'lucide-react';
import {stones} from '@/lib/content';
import {useJourney} from './Store';

const icons = [Heart, Sun, BookOpen, Leaf, HandHeart];
const rootPaths = [
  'M150 30 Q140 65 55 80 L20 104 M85 74 L76 100',
  'M150 30 Q135 80 110 112 L90 140 M117 105 L132 133',
  'M150 30 Q160 100 150 157 M154 112 L174 139',
  'M150 30 Q175 70 204 103 L218 141 M200 99 L232 109',
  'M150 30 Q187 57 249 76 L283 106 M236 72 L248 104',
];

function Rosary() {
  return <div className="home-rosary-entry">
    <div className="home-rosary-copy">
      <span>Seu momento de oração</span>
      <strong>Uma conta por vez.<br/>Sem pressa.</strong>
      <p>Acompanhe os mistérios, toque nas contas e continue exatamente de onde parou.</p>
      <Link href="/terco/" className="home-rosary-button"><Play size={16} fill="currentColor"/>Começar a rezar</Link>
      <small>Mariano · Misericórdia · São Miguel</small>
    </div>
    <div className="home-rosary-visual" aria-hidden="true">
      <svg viewBox="0 0 210 290"><path className="home-rosary-chain" d="M105 18C51 18 24 58 28 105c4 43 36 76 77 92 41-16 73-49 77-92 4-47-23-87-77-87Z"/><path className="home-rosary-chain" d="M105 193v72"/></svg>
      {Array.from({length:20},(_,i)=>{const angle=(i/20)*Math.PI*2-Math.PI/2;return <i key={i} style={{left:`${50+40*Math.cos(angle)}%`,top:`${36+30*Math.sin(angle)}%`}}/>})}
      <b className="home-rosary-medal">M</b><i className="stem-bead stem-1"/><i className="stem-bead stem-2"/><i className="stem-bead stem-3"/><i className="stem-bead stem-4"/><span className="home-rosary-cross">†</span>
    </div>
  </div>;
}

function WordPractice() {
  const {data, saveNote} = useJourney();
  const [draft, setDraft] = useState(data.notes['stone-palavra'] || '');
  const saved = !!draft.trim() && draft === data.notes['stone-palavra'];
  return <form className="word-practice" onSubmit={event => {
    event.preventDefault(); if (draft.trim()) saveNote('stone-palavra', draft.trim());
    setDraft(draft.trim());
  }}>
    <label htmlFor="word-today">Que frase da sua leitura você quer levar para hoje?</label>
    <textarea id="word-today" value={draft} maxLength={300} onChange={event => setDraft(event.target.value)}
      placeholder="Leia o Evangelho e escreva a frase que te tocou…"/>
    <div className="practice-foot"><small>Só para você, neste navegador.</small>
      <button className="text-link" disabled={!draft.trim()}>{saved ? 'Frase guardada' : 'Guardar frase'}</button>
    </div>
  </form>;
}

function QuietPractice({confession = false}: {confession?: boolean}) {
  const [step, setStep] = useState(0);
  const questions = confession ? [
    ['Reconhecer', 'Em que momento de hoje eu poderia ter amado melhor?'],
    ['Entregar', 'O que desejo apresentar a Deus com sinceridade?'],
    ['Recomeçar', 'Que gesto de reconciliação posso dar?'],
  ] : [
    ['Chegar', 'Deixe as distrações de lado e perceba como você está.'],
    ['Agradecer', 'Recorde algo de hoje pelo qual você quer agradecer a Jesus.'],
    ['Permanecer', 'Faça silêncio. Você não precisa preencher este momento com palavras.'],
  ];
  return <div className="quiet-practice">
    <div className="practice-stages" aria-label={confession ? 'Exame do dia' : 'Preparação para oração'}>
      {questions.map(([label], i) => <button key={label} aria-pressed={i === step}
        onClick={() => setStep(i)} className={i === step ? 'active' : ''}>{label}</button>)}
    </div>
    <p key={step} className="quiet-question" role="status">{questions[step][1]}</p>
    <small>{confession ? 'Reflita em silêncio. Para a confissão, procure um sacerdote.' : 'Uma preparação para seu momento de oração e adoração.'}</small>
  </div>;
}

function FastingPractice() {
  const {data, saveNote} = useJourney();
  const options = ['Deixar o celular de lado para ouvir alguém', 'Trocar uma reclamação por um agradecimento', 'Reservar alguns minutos para o silêncio'];
  return <div className="fasting-practice"><p>O que você quer abrir espaço para viver?</p>
    <div className="commitment-choices">{options.map(option => <button key={option}
      aria-pressed={data.notes['stone-jejum'] === option} onClick={() => saveNote('stone-jejum', option)}>
      <span>{option}</span>{data.notes['stone-jejum'] === option ? <Check size={18}/> : <span className="commitment-dot"/>}
    </button>)}</div>
    <small role="status">{data.notes['stone-jejum'] ? 'Escolha guardada. Marque o gesto depois de vivê-lo.' : 'Escolha uma ação possível para hoje.'}</small>
  </div>;
}

export default function LivingStones() {
  const [selected, setSelected] = useState(0);
  const {data, toggle, ready} = useJourney();
  const current = stones[selected];
  const completed = stones.filter(stone => data.completed.includes('stone-' + stone.id));
  const done = data.completed.includes('stone-' + current.id);

  function select(index: number, focus = false) {
    setSelected(index);
    if (focus) document.getElementById(`stone-tab-${index}`)?.focus();
  }

  return <section className="stones-section living-stones" id="pequenos-gestos">
    <div className="section-wrap stones-layout">
      <div className="stones-intro">
        <span className="section-label">O que sustenta a caminhada</span>
        <h2>Pequenos gestos.<br/>Raízes profundas.</h2>
        <p>A fé ganha raiz quando vira gesto. Toque em uma pedrinha e encontre um jeito de vivê-la hoje.</p>
        <div className="living-roots" aria-hidden="true">
          <svg viewBox="0 0 300 190"><path className="root-soil" d="M15 30 Q150 25 285 30"/>
            <path className="root-stem" d="M150 30 L150 8 M150 18 Q120 0 132 3 Q150 2 150 18 M150 12 Q171 -3 170 5 Q166 15 150 17"/>
            {rootPaths.map((d, i) => <g key={d} className={data.completed.includes('stone-' + stones[i].id) ? 'root-branch grown' : 'root-branch'}>
              <path d={d}/><path className="root-light" d={d}/>
            </g>)}
          </svg>
          <div className="root-seed"/>
        </div>
        <p className="roots-caption" role="status">{completed.length ? `${completed.length} de 5 gestos registrados na sua caminhada.` : 'Um gesto vivido. Uma nova raiz.'}</p>
        <Link href="/minha-caminhada/" className="text-link">Acompanhar meus passos</Link>
      </div>
      <div className="stone-interactive">
        <div className="stone-selector" role="tablist" aria-label="As cinco pedrinhas">
          {stones.map((stone, i) => {
            const Icon = icons[i];
            return <button key={stone.id} id={`stone-tab-${i}`} role="tab" aria-selected={selected === i}
              aria-controls="stone-panel" tabIndex={selected === i ? 0 : -1}
              className={selected === i ? 'stone active' : 'stone'} onClick={() => select(i)}
              onKeyDown={event => {
                if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
                  event.preventDefault();
                  select(event.key === 'Home' ? 0 : event.key === 'End' ? 4 : (i + (event.key === 'ArrowRight' ? 1 : 4)) % 5, true);
                }
              }}>
              <span className="stone-orb"><Icon strokeWidth={1.2}/></span><span>{stone.name}</span>
              {data.completed.includes('stone-' + stone.id) && <Check className="stone-check" size={14}/>}
            </button>;
          })}
        </div>
        <div id="stone-panel" className="stone-detail" role="tabpanel" aria-labelledby={`stone-tab-${selected}`}>
          <span>{current.subtitle}</span><h3>{current.name}</h3><p>{current.text}</p>
          <div className="stone-practice" key={current.id}>
            {selected === 0 ? <Rosary/> : selected === 1 ? <QuietPractice/> : selected === 2 ? ready && <WordPractice/> : selected === 3 ? <FastingPractice/> : <QuietPractice confession/>}
          </div>
          <button className={done ? 'daily-action done' : 'daily-action'} aria-pressed={done}
            onClick={() => toggle('stone-' + current.id)}>
            <span className="check-box">{done && <Check size={16}/>}</span>
            <span>{done ? 'Gesto registrado na caminhada' : 'Já vivi este gesto'}</span>
          </button>
          {done && <button className="undo-gesture text-link" onClick={() => toggle('stone-' + current.id)}>Desfazer registro</button>}
        </div>
      </div>
    </div>
  </section>;
}
