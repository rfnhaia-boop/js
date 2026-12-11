'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {Check, Pause, Play, RotateCcw, Sun, BookOpen, Type, Shield} from 'lucide-react';
import {advanceSession, buildSteps, mysteries, choirs, choirTitle, recommendedGroup, restoreSession, type Config, type Group, type Session} from '@/lib/rosary';
import {useJourney} from './Store';
import Modal from './Modal';
import RosaryBeads from './RosaryBeads';
import PrayerVideo from './PrayerVideo';
import RosaryFinish from './RosaryFinish';

const KEY='js-rosary-v1';
const defaults:Config={mode:'mariano',group:'luminosos',fatima:true};

export default function Rosary(){
 const {complete,ready:journeyReady}=useJourney();
 const [config,setConfig]=useState<Config>(defaults);
 const [session,setSession]=useState<Session|null>(null);
 const [ready,setReady]=useState(false),[active,setActive]=useState(false),[storageError,setStorageError]=useState(false);
 const [showBeads,setShowBeads]=useState(false),[resetOpen,setResetOpen]=useState(false),[large,setLarge]=useState(false),[today,setToday]=useState<Group>('luminosos');
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{
  const group=recommendedGroup();setToday(group);setConfig({...defaults,group});
  try{const saved=restoreSession(localStorage.getItem(KEY));setSession(saved);if(saved)setConfig(saved.config);}catch{setStorageError(true)}
  setReady(true);
 },[]);
 useEffect(()=>{
  if(!ready)return;
  try{if(session)localStorage.setItem(KEY,JSON.stringify(session));else localStorage.removeItem(KEY);}catch{setStorageError(true)}
 },[session,ready]);
 const steps=buildSteps(session?.config||config),index=session?.index||0,step=steps[index];
 const finished=!!session&&index===steps.length;
 useEffect(()=>{if(finished&&journeyReady)complete('stone-terco');},[finished,journeyReady,complete]);
 const current=session?.config||config;
 const marian=current.mode==='mariano';
 const decade=step?.decade||0;
 const angelic=current.mode==='saomiguel';
 const groupCount=angelic?9:5;
 const title=marian?'Terço Mariano':angelic?'Terço de São Miguel':'Terço da Misericórdia';
 const move=(next:number)=>{setSession(s=>s?{...s,index:Math.max(0,Math.min(next,steps.length))}:s);};
 const next=()=>setSession(s=>s?advanceSession(s):s);
 const start=()=>{setSession({version:1,config,index:0});setActive(true);};
 const phase=finished?'Oração concluída':decade?(angelic?`${decade}ª saudação de 9`:`${decade}ª dezena de 5`):index>steps.length/2?'Encerramento':'Orações iniciais';
 useEffect(()=>{if(active)heading.current?.focus({preventScroll:true});if(finished)heading.current?.scrollIntoView({block:'center',behavior:'instant'});},[active,finished]);

 return <main id="conteudo" className={`rosary-page${active?' is-praying':''}${!active&&!finished?' is-welcoming':''}${finished?' is-finished':''}`}>
  <div className="section-wrap rosary-shell">
   <div className="rosary-topline"><Link href="/#pequenos-gestos" className="text-link">Pequenos gestos</Link><span>Um tempo com Deus.</span></div>
   <div className="rosary-heading"><div><h1>Uma conta.<br/> Uma oração.</h1><p>Reze com calma. Nós acompanhamos o caminho.</p></div>
    {session&&active&&!finished&&<button className="button outline" onClick={()=>setActive(false)}><Pause size={17}/>Pausar oração</button>}
   </div>
   {!ready?<p role="status">Preparando seu momento de oração…</p>:!active&&!finished?<div className="rosary-setup">
    <div className={`rosary-welcome-art welcome-${current.mode}`}>
     <div className="rosary-art-heading"><span>Reze no seu ritmo</span><h2>{title}</h2><p>{marian?'Com Maria, contemple a vida de Jesus.':angelic?'Um momento de oração com os santos anjos.':'Confie o seu dia à misericórdia de Jesus.'}</p></div>
     <RosaryBeads config={current} index={session?.index||0} onMove={()=>{}} onNext={()=>{}} preview/>
     <div className="rosary-art-foot"><span>{angelic?'9 coros angélicos':'5 '+(marian?'mistérios':'dezenas')}</span><span>{angelic?'3 Ave-Marias por coro':marian?'10 Ave-Marias por mistério':'10 invocações por dezena'}</span></div>
    </div>
    <div className="rosary-choices">
     {session?<><span className="rosary-kicker">Sua oração está guardada</span><h2>{title}</h2><p className="muted">{marian?`Mistérios ${mysteries[current.group].label.toLowerCase()} · `:''}{phase}<br/>{step.title}{step.bead?` · ${step.bead} de ${step.total}`:''}</p><button className="button primary full-width" onClick={()=>setActive(true)}><Play size={17}/>Continuar de onde parei</button><button className="text-link rosary-new" onClick={()=>setResetOpen(true)}>Começar outra oração</button></>:<>
      <div className="rosary-choice-heading"><h2>Seu momento de oração.</h2><p>Escolha o terço. O resto, a gente acompanha com você.</p></div>
      <div className="rosary-modes" aria-label="Escolha o terço">
       <button className={config.mode==='mariano'?'selected':''} aria-pressed={config.mode==='mariano'} onClick={()=>setConfig({...config,mode:'mariano'})}><span className="rosary-mode-symbol"><BookOpen size={22}/></span><span><b>Terço Mariano</b><small>Cinco mistérios, dez Ave-Marias por dezena.</small></span><span className="rosary-mode-check" aria-hidden="true">{config.mode==='mariano'&&<Check size={14}/>}</span></button>
       <button className={config.mode==='misericordia'?'selected':''} aria-pressed={config.mode==='misericordia'} onClick={()=>setConfig({...config,mode:'misericordia'})}><span className="rosary-mode-symbol"><Sun size={23}/></span><span><b>Terço da Misericórdia</b><small>Para as 15h — ou seu momento de oração.</small></span><span className="rosary-mode-check" aria-hidden="true">{config.mode==='misericordia'&&<Check size={14}/>}</span></button>
       <button className={config.mode==='saomiguel'?'selected':''} aria-pressed={config.mode==='saomiguel'} onClick={()=>setConfig({...config,mode:'saomiguel'})}><span className="rosary-mode-symbol"><Shield size={23}/></span><span><b>Terço de São Miguel</b><small>Nove saudações aos coros dos anjos.</small></span><span className="rosary-mode-check" aria-hidden="true">{config.mode==='saomiguel'&&<Check size={14}/>}</span></button>
      </div>
      <div className="rosary-preparation">{config.mode==='mariano'?<><label className="rosary-select-label" htmlFor="mysteries">Mistérios para contemplar</label><select id="mysteries" value={config.group} onChange={e=>setConfig({...config,group:e.target.value as Group})}>{Object.entries(mysteries).map(([key,value])=><option key={key} value={key}>{value.label} · {value.days}</option>)}</select><p className="rosary-hint">Hoje: {mysteries[today].label}. Você também pode escolher outro grupo.</p><label className="rosary-checkbox"><input type="checkbox" checked={config.fatima} onChange={e=>setConfig({...config,fatima:e.target.checked})}/>Incluir a oração de Fátima após cada dezena</label></>:config.mode==='saomiguel'?<p className="rosary-mode-note">Cada saudação tem um Pai-Nosso e três Ave-Marias, seguidos de Glória e jaculatória. Ao final, quatro Pai-Nossos e as orações de encerramento, conforme a Basílica de São Miguel Arcanjo.</p>:<p className="rosary-mode-note">Cinco dezenas com “Eterno Pai” e “Pela Sua dolorosa Paixão”, seguidas de três invocações “Deus Santo”.</p>}</div>
      <button className="button primary full-width" onClick={start}><Play size={17}/>Começar a rezar</button><p className="rosary-start-note">Um instante de silêncio. Uma intenção no coração.</p>
     </>}
     <PrayerVideo config={current}/>
    </div>
   </div>:finished?<RosaryFinish config={current} title={title} heading={heading} onRestart={()=>{setSession(null);setActive(false)}}/>:<>
    <div className="rosary-toolbar"><span>{title}{marian&&<> · {mysteries[current.group].label}</>}</span><button className="text-link" aria-pressed={large} onClick={()=>setLarge(!large)}><Type size={18}/>{large?'Texto normal':'Ampliar texto'}</button></div>
    <div className="prayer-progress"><span>{phase}</span><span>{index} de {steps.length} etapas rezadas</span><progress value={index} max={steps.length} aria-label="Progresso da oração"/></div>
    <section className={`rosary-workspace${showBeads?' beads-expanded':''}`} aria-label="Oração guiada">
     <div className="rosary-visual" id="prayer-beads"><div className="prayer-beads-title">Seu terço, conta por conta.</div>
      <div className="rosary-decade-track" aria-label={angelic?'Progresso dos nove coros':'Progresso das cinco dezenas'}>{Array.from({length:groupCount},(_,i)=>i+1).map(d=>{
       const last=steps.findLastIndex(s=>s.decade===d),done=index>last;
       return <span key={d} className={done?'done':decade===d?'current':''} aria-label={`${d}ª ${angelic?'saudação':'dezena'}${done?', concluída':decade===d?', atual':', a rezar'}`}>{done?<Check size={14}/>:d}</span>;
      })}</div>
      <RosaryBeads config={current} index={index} onMove={move} onNext={next}/>
     </div>
     <div className={`rosary-reader${large?' large-text':''}`}>
      <PrayerVideo config={current}/><div className="prayer-reading"><div className="rosary-step-info" role="status">{phase}{step.bead&&<> · {step.bead} de {step.total}</>}</div>
      {marian&&decade>0&&step.kind!=='mystery'&&<p className="rosary-mystery-context">{mysteries[current.group].items[decade-1].title}</p>}
      {angelic&&decade>0&&step.kind!=='salutation'&&<p className="rosary-mystery-context">{choirTitle(choirs[decade-1][0])}</p>}
      {step.honor&&<p className="rosary-mystery-context">Em honra de {step.honor}</p>}
      <h2 ref={heading} tabIndex={-1}>{step.title}</h2>{step.reference&&<span className="rosary-reference">{step.reference}</span>}
      <p className="rosary-prayer-text" key={step.id}>{step.text}</p>
      {step.kind==='mystery'&&<p className="rosary-hint">Contemple por um instante. Depois, comece a dezena.</p>}
      <div className="rosary-reader-actions"><button className="button primary" onClick={next}>{index===steps.length-1?'Concluir terço':step.kind==='mystery'?'Começar esta dezena':step.kind==='mary'?'Rezei esta Ave-Maria':'Rezei. Continuar'}</button><button className="button ghost" disabled={index===0} onClick={()=>move(index-1)}>Voltar</button></div>
      {steps[index+1]&&<p className="prayer-up-next">A seguir: {steps[index+1].title}{steps[index+1].bead?` · ${steps[index+1].bead} de ${steps[index+1].total}`:''}</p>}</div>
      <button className="prayer-toggle-beads" aria-expanded={showBeads} aria-controls="prayer-beads" onClick={()=>setShowBeads(!showBeads)}>{showBeads?'Recolher contas do terço':'Ver contas do terço'}</button>
     </div>
    </section>
    <div className="rosary-bottom"><span>{storageError?'Não foi possível salvar neste navegador.':'Seu ponto da oração é salvo neste navegador.'}</span><button className="text-link" onClick={()=>setResetOpen(true)}><RotateCcw size={15}/>Recomeçar</button></div>
   </>}
   {storageError&&!active&&<p role="alert">Seu navegador não permitiu salvar o progresso. Você ainda pode rezar aqui.</p>}
   <details className="rosary-about"><summary>Como acompanhar a oração</summary><p>Leia a oração e confirme quando terminar. Durante a dezena, você pode usar o botão ou a conta iluminada. Não há contagem de tempo nem avanço automático. O botão Voltar permite corrigir um toque.</p><p>No Terço Mariano, cada mistério tem um Pai-Nosso, dez Ave-Marias e um Glória. A oração de Fátima é opcional. No Terço da Misericórdia, as contas seguem as invocações próprias dessa devoção. Ele pode ser rezado a qualquer hora.</p><p>O desenho acompanha uma dezena por vez: a cruz, o Pai-Nosso inicial e as três Ave-Marias estão na parte de baixo. O Pai-Nosso do mistério aparece na conta grande próxima à medalha. Após dez Ave-Marias, Glória e a oração de Fátima (se escolhida), começa o próximo mistério, com as dez contas novamente apagadas.</p><p>São Miguel segue a forma publicada pela Basílica de São Miguel Arcanjo: invocação e Glória iniciais; nove saudações, cada uma com Pai-Nosso, três Ave-Marias, Glória e jaculatória; quatro Pai-Nossos em honra de Miguel, Gabriel, Rafael e do Anjo da Guarda; antífona e oração final. A figura destaca um coro por vez e suas quatro contas finais.</p><p>Seu progresso fica apenas neste navegador, sem sincronização entre aparelhos. As meditações breves são propostas de reflexão deste site.</p><div className="rosary-sources"><a href="https://www.vatican.va/special/rosary/documents/misteri_po.html" target="_blank" rel="noreferrer">Rosário · Vaticano</a><a href="https://santuario.cancaonova.com/oracao/terco-da-misericordia/" target="_blank" rel="noreferrer">Misericórdia · Canção Nova</a><a href="https://basilicasaomiguelarcanjo.org.br/oracoes/" target="_blank" rel="noreferrer">São Miguel · Basílica</a></div></details>
  </div>
  {resetOpen&&<Modal title="Começar outra oração?" onClose={()=>setResetOpen(false)}><p>O ponto atual deste terço será substituído. Seus outros registros da caminhada continuam guardados.</p><div className="rosary-modal-actions"><button className="button outline" onClick={()=>setResetOpen(false)}>Continuar este terço</button><button className="button primary" onClick={()=>{setSession(null);setActive(false);setResetOpen(false)}}>Escolher nova oração</button></div></Modal>}
 </main>;
}
