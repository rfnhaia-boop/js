'use client';
import {Check, Shield} from 'lucide-react';
import {beadLayout, type Config} from '@/lib/rosary';

export default function RosaryBeads({config,index,onMove,onNext,preview=false}:{config:Config;index:number;onMove:(index:number)=>void;onNext:()=>void;preview?:boolean}){
 const {loop,groupFather,stem,steps}=beadLayout(config,index),step=steps[index],angelic=config.mode==='saomiguel';
 const count=loop.filter(i=>i<index).length;
 const onPrayer=!!step?.decade,marian=config.mode==='mariano';
 const crossIndex=step?.kind==='cross'||(!angelic&&step?.kind==='creed'&&config.mode==='mariano')?index:0;
 const mapped=[...loop,groupFather,...stem,crossIndex];
 const medallionCurrent=!!step&&!mapped.includes(index);
 const bead=(i:number,label:string,x:number,y:number,shape='small',number?:number)=>{
  const current=!preview&&i===index,done=!preview&&i>=0&&i<index;
  return <button key={label} className={`rosary-real-bead ${shape}${current?' current':''}${done?' done':''}`}
   style={{left:`${x/360*100}%`,top:`${y/650*100}%`}}
   disabled={preview||i<0||i>index} aria-current={current?'step':undefined}
   aria-label={`${label}${preview?'':current?', atual; marcar como rezada':done?', rezada; voltar a esta oração':i<0?', não utilizada nesta oração':', ainda não iniciada'}`}
   onClick={()=>current?onNext():onMove(i)}>
   {shape==='cross'?<span aria-hidden="true">†</span>:shape==='medal'?<Shield size={20}/>:done?<Check size={shape==='large'?17:14}/>:number||<span className="bead-glint"/>}
  </button>;
 };
 return <div className={`rosary-bead-scene${angelic?' angelic':''}${preview?' preview':''}`}>
  <div className="rosary-full-form" aria-label={angelic?'Contas do coro em destaque e quatro Pai-Nossos finais':'Contas iniciais e uma dezena em destaque'}>
   <svg viewBox="0 0 360 650" className="rosary-full-chain" aria-hidden="true"><ellipse cx="180" cy="148" rx="139" ry="116"/><path d="M180 264V602"/></svg>
   {loop.map((i,j)=>{
    const angle=(-90+j*360/loop.length)*Math.PI/180;
    return bead(i,`Conta ${j+1}`,180+139*Math.cos(angle),148+116*Math.sin(angle),'small',j+1);
   })}
   <div className="rosary-real-center"><span>{preview?(angelic?'Nove coros angélicos':'Uma dezena por vez'):onPrayer?(angelic?`${step.decade}º coro de 9`:`${step.decade}ª ${marian?'dezena':'dezena'} de 5`):index<steps.length/2?(angelic?'Comece pela medalha':'Comece pela cruz'):'Encerramento'}</span><strong>{!preview&&onPrayer?`${count}/${loop.length}`:'†'}</strong><small>{!preview&&onPrayer?'contas rezadas':angelic?'Em oração com os anjos':'Tudo por Jesus.'}</small></div>
   <button className={`rosary-junction${!preview&&medallionCurrent?' current':''}`} disabled={preview||!medallionCurrent} style={{top:`${284/650*100}%`}} onClick={onNext} aria-label={medallionCurrent?`${step.title}, atual; continuar`:'Medalha do terço'}><span aria-hidden="true">✦</span></button>
   {bead(groupFather,angelic?'Pai-Nosso do coro':config.mode==='mariano'?'Pai-Nosso do mistério':'Eterno Pai da dezena',180,330,'large')}
   {stem.map((i,j)=>{
    const label=angelic?`Pai-Nosso final ${j+1}${steps[i]?.honor?`, em honra de ${steps[i].honor}`:''}`:j===0?'Pai-Nosso inicial':config.mode==='mariano'?`${j}ª Ave-Maria inicial`:j===1?'Ave-Maria inicial':j===2?'Creio':'Conta de apoio';
    return bead(i,label,180,angelic?384+j*51:537-j*51,angelic||j===0?'large':'small');
   })}
   {bead(crossIndex,angelic?'Medalha de São Miguel':'Crucifixo',180,605,angelic?'medal':'cross')}
   {!preview&&<><span className="rosary-stem-caption" style={{top:'57%'}}>{angelic?'Quatro Pai-Nossos finais':marian?'Três Ave-Marias iniciais':'Ave-Maria e Creio'}</span><span className="rosary-stem-caption lower" style={{top:'81%'}}>{angelic?'Miguel · Gabriel\nRafael · Anjo da Guarda':'Pai-Nosso inicial'}</span></>}
  </div>
  {!preview&&<p className="rosary-bead-hint">{onPrayer?(angelic?'Este coro tem três Ave-Marias. Ao terminar, seguimos para a próxima saudação.':`As dez contas recomeçam a cada ${marian?'mistério':'dezena'}. Cada toque confirma uma oração.`):(index<steps.length/2?angelic?'Siga a invocação inicial e depois a primeira saudação.':'Siga a conta iluminada, da cruz até a primeira dezena.':'Termine as orações indicadas para concluir o terço.')} Toque numa conta rezada para voltar.</p>}
 </div>;
}
