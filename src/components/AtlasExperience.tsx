'use client';

import {useEffect,useMemo,useState} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {AnimatePresence,motion} from 'motion/react';
import {BookOpen,Check,ChevronRight,ExternalLink,Globe2,Landmark,MapPin,Microscope,Search,Sparkles} from 'lucide-react';
import catalogData from '@/lib/eucharistic-catalog.json';
import {places} from '@/lib/content';
import world from '@/lib/world.json';
import {useJourney} from './Store';

type Chapter='event'|'investigation'|'church';
type CatalogItem=(typeof catalogData)[number];
const catalog=catalogData as CatalogItem[];
const chapters:{id:Chapter;label:string;icon:typeof BookOpen}[]=[
  {id:'event',label:'O acontecimento',icon:BookOpen},
  {id:'investigation',label:'A investigação',icon:Microscope},
  {id:'church',label:'O discernimento',icon:Landmark}
];
const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const eras=['Todos','Até 1200','1201–1600','Depois de 1600'] as const;
function yearNumber(year:string){const match=year.match(/\d{3,4}/);return match?Number(match[0]):0}
function matchesEra(item:CatalogItem,era:(typeof eras)[number]){if(era==='Todos')return true;const year=yearNumber(item.year);if(era==='Até 1200')return year>0&&year<=1200;if(era==='1201–1600')return year>=1201&&year<=1600;return year>1600}

export default function AtlasExperience(){
  const [active,setActive]=useState('lanciano-map');
  const [hovered,setHovered]=useState<string|null>(null);
  const [chapter,setChapter]=useState<Chapter>('event');
  const [search,setSearch]=useState('');
  const [era,setEra]=useState<(typeof eras)[number]>('Todos');
  const [limit,setLimit]=useState(16);
  const {data,toggle}=useJourney();
  const selected=catalog.find(item=>item.id===active)??catalog[0];
  const featureKey='featured' in selected?selected.featured:undefined;
  const story=featureKey?places.find(item=>item.id===featureKey):undefined;
  const filtered=useMemo(()=>catalog.filter(item=>normalize(`${item.city} ${item.country} ${item.year}`).includes(normalize(search))&&matchesEra(item,era)),[search,era]);
  const visible=new Set(filtered.map(item=>item.id));
  const countries=new Set(catalog.map(item=>item.country)).size;
  const completed=data.completed.filter(id=>id.startsWith('atlas-')).length;
  const choose=(id:string)=>{setActive(id);setChapter('event')};
  useEffect(()=>setLimit(16),[search,era]);

  return <>
    <section className="carlo-memorial">
      <div className="carlo-memorial-sky" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      <div className="carlo-memorial-copy">
        <span className="eyebrow"><Sparkles size={14}/> Memorial digital</span>
        <h1>O mundo que<br/><em>Carlo iluminou.</em></h1>
        <p>Um jovem, um computador e uma pergunta: como tornar visível a presença de Jesus na história? Carlo transformou pesquisa em missão. Este atlas continua o caminho que ele começou.</p>
        <blockquote>“Todos nascem como originais, mas muitos morrem como fotocópias.”</blockquote>
        <a href="#atlas-mundial">Percorrer o atlas <ChevronRight size={17}/></a>
      </div>
      <div className="carlo-memorial-portrait">
        <span aria-hidden="true">CA</span><Image src="/patrons/carlo.jpg" alt="São Carlo Acutis" fill priority sizes="(max-width: 800px) 100vw, 48vw"/>
        <div><small>1991 — 2006</small><strong>São Carlo Acutis</strong><span>Padroeiro da internet</span></div>
      </div>
      <div className="carlo-memorial-line" aria-hidden="true"/>
    </section>

    <section className="carlo-intention section-wrap">
      <div><span>01 / O gesto</span><h2>Ele não colecionou fenômenos.<br/>Ele construiu uma ponte.</h2></div>
      <div className="carlo-intention-text"><p>Depois de visitar uma exposição em Rimini, em 2002, Carlo passou cerca de dois anos e meio pesquisando lugares, documentos, fotografias e relatos. O resultado foi uma mostra internacional que chegou aos cinco continentes.</p><a href="https://www.carloacutis.com/en/avm/la-storia-della-mostra" target="_blank" rel="noreferrer">História oficial da exposição <ExternalLink size={15}/></a></div>
      <dl><div><dt>≈136</dt><dd>acontecimentos reunidos no projeto</dd></div><div><dt>166</dt><dd>painéis de 60 × 80 cm</dd></div><div><dt>{catalog.length}</dt><dd>lugares históricos posicionados neste mapa</dd></div><div><dt>{countries}</dt><dd>países e territórios representados</dd></div></dl>
    </section>

    <section className="atlas-monument" id="atlas-mundial" aria-labelledby="atlas-title">
      <header className="section-wrap"><div><span>02 / A obra</span><h2 id="atlas-title">Um atlas vivo da Eucaristia.</h2></div><p>Cada ponto está ligado à cidade ou ao santuário indicado no catálogo oficial. Casos com mais de um acontecimento aparecem juntos no mesmo lugar, preservando a geografia da exposição.</p></header>
      <div className="atlas-control section-wrap">
        <label><Search size={17}/><input aria-label="Buscar lugar no atlas" placeholder="Cidade, país ou ano…" value={search} onChange={event=>setSearch(event.target.value)}/></label>
        <div>{eras.map(item=><button key={item} className={era===item?'active':''} onClick={()=>setEra(item)}>{item}</button>)}</div><span>{filtered.length} lugares visíveis</span>
      </div>
      <div className="atlas-canvas">
        <div className="atlas-coordinate" aria-hidden="true"><span>90° N</span><span>0°</span><span>90° S</span></div>
        <svg viewBox="0 0 960 540" role="img" aria-label={`Mapa-múndi com ${catalog.length} lugares da exposição de Carlo Acutis`}>
          <defs><radialGradient id="oceanLight"><stop offset="0" stopColor="#123d50"/><stop offset=".55" stopColor="#082331"/><stop offset="1" stopColor="#031018"/></radialGradient><filter id="pinGlow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          <rect width="960" height="540" fill="url(#oceanLight)"/><g className="atlas-grid"><path d="M0 90H960M0 180H960M0 270H960M0 360H960M0 450H960M160 0V540M320 0V540M480 0V540M640 0V540M800 0V540"/></g>
          <g className="map-countries">{world.countries.map((country,index)=><path d={country.d||''} key={country.id??index}/>)}</g>
          <g className="atlas-points">{world.cities.map(city=>{const item=catalog.find(entry=>entry.id===city.id);if(!item)return null;const isVisible=visible.has(item.id);const isActive=active===item.id;return <g key={item.id} className={`${isActive?'active ':''}${isVisible?'':'hidden'}`} transform={`translate(${city.point![0]},${city.point![1]})`} role="button" tabIndex={isVisible?0:-1} aria-label={`${item.city}, ${item.country}, ${item.year}`} onMouseEnter={()=>setHovered(item.id)} onMouseLeave={()=>setHovered(null)} onFocus={()=>setHovered(item.id)} onBlur={()=>setHovered(null)} onClick={()=>choose(item.id)} onKeyDown={event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();choose(item.id)}}}><circle className="halo" r={isActive?15:8}/><circle className="dot" r={isActive?4.5:2.4}/></g>})}</g>
        </svg>
        <AnimatePresence>{hovered&&visible.has(hovered)&&(()=>{const item=catalog.find(entry=>entry.id===hovered)!;return <motion.div className="atlas-tooltip" initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}}><small>{item.country}</small><strong>{item.city}</strong><span>{item.year}</span></motion.div>})()}</AnimatePresence>
        <div className="atlas-selected"><span><MapPin size={14}/>{selected.country}</span><strong>{selected.city}</strong><small>{selected.year}</small>{story?<Link href={`/experiencias/atlas/${story.id}/`}>Conhecer este milagre</Link>:<button onClick={()=>document.getElementById('arquivo-selecionado')?.scrollIntoView({behavior:'smooth'})}>Abrir arquivo</button>}</div>
        <div className="atlas-legend"><i/> Local documentado <i className="selected"/> Selecionado</div>
      </div>
      <div className="atlas-results section-wrap">
        <div className="atlas-results-head"><span>Índice geográfico</span><small>{filtered.length} lugares · selecione um para abrir</small></div>
        {filtered.length?<div>{filtered.slice(0,limit).map(item=><button key={item.id} className={active===item.id?'active':''} onClick={()=>choose(item.id)}><span>{item.country}</span><strong>{item.city}</strong><small>{item.year}</small></button>)}</div>:<div className="atlas-empty"><Search/><strong>Nenhum lugar encontrado</strong><span>Tente outra cidade, país ou período.</span></div>}
        {limit<filtered.length&&<button className="atlas-more" onClick={()=>setLimit(value=>value+16)}>Mostrar mais lugares <ChevronRight size={15}/></button>}
      </div>
    </section>

    <AnimatePresence mode="wait"><motion.article id="arquivo-selecionado" className="archive-sheet section-wrap" key={selected.id} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.35}}>
      <header><div><span>03 / Arquivo selecionado</span><p>{selected.country} · {selected.year}</p><h2>{selected.city}</h2></div><div className="archive-number"><small>LOCAL</small><b>{String(catalog.findIndex(item=>item.id===selected.id)+1).padStart(3,'0')}</b><span>/{catalog.length}</span></div></header>
      {story?<div className="archive-content">
        <nav aria-label="Capítulos da matéria">{chapters.map(item=>{const Icon=item.icon;return <button key={item.id} className={chapter===item.id?'active':''} onClick={()=>setChapter(item.id)}><Icon size={17}/>{item.label}</button>})}</nav>
        <div className="archive-copy"><span>{chapters.find(item=>item.id===chapter)!.label}</span><p>{story[chapter]}</p><div><b>Nota editorial</b><p>Relato histórico, análise científica e discernimento eclesial aparecem separados. A linguagem respeita o conteúdo do painel oficial sem transformar fé em sensacionalismo.</p></div></div>
        <aside><span>Fonte primária da mostra</span><a href={story.source} target="_blank" rel="noreferrer">{story.sourceLabel}<ExternalLink size={15}/></a><Link className="button outline" href={`/experiencias/atlas/${story.id}/`}>Ver homenagem completa</Link><button className={data.completed.includes('atlas-'+story.id)?'button primary done':'button primary'} onClick={()=>toggle('atlas-'+story.id)}><Check size={17}/>{data.completed.includes('atlas-'+story.id)?'Arquivo visitado':'Marcar como visitado'}</button></aside>
      </div>:<div className="archive-preview"><Globe2/><div><span>Arquivo catalogado</span><h3>{selected.city}, {selected.country}</h3><p>Este local já está posicionado no atlas com a coordenada da cidade ou do santuário histórico. A matéria editorial completa será aberta a partir do painel original da exposição.</p></div><a href="https://www.miracolieucaristici.org/pr/Liste/list.html" target="_blank" rel="noreferrer">Consultar catálogo oficial <ExternalLink size={15}/></a></div>}
    </motion.article></AnimatePresence>

    <section className="carlo-finale"><div className="section-wrap"><span>04 / Continuidade</span><h2>A exposição não termina.<br/>Ela encontra uma nova geração.</h2><p>Os {catalog.length} lugares já podem ser percorridos. As matérias completas serão publicadas progressivamente, sempre com a fonte original ao lado.</p><div><i style={{'--progress':`${completed/Math.max(places.length,1)*100}%`} as React.CSSProperties}/><span>{completed} de {places.length} matérias aprofundadas visitadas</span></div></div></section>
    <p className="atlas-credits section-wrap">Catálogo e conteúdo-base: <a href="https://www.miracolieucaristici.org/pr/Liste/list.html" target="_blank" rel="noreferrer">Exposição Internacional dos Milagres Eucarísticos</a>, idealizada por Carlo Acutis. As coordenadas representam a cidade, igreja ou santuário associado a cada registro; em tradições antigas sem endereço preciso, utiliza-se o núcleo histórico indicado pela exposição. Mapa-base: Natural Earth.</p>
  </>;
}
