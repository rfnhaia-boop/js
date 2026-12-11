'use client';
import {useState, type Ref} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {Check, Heart, BookOpen} from 'lucide-react';
import {useJourney} from './Store';
import type {Config} from '@/lib/rosary';
import {mysteries} from '@/lib/rosary';
import PrayerVideo from './PrayerVideo';

export default function RosaryFinish({config,title,heading,onRestart}:{config:Config;title:string;heading:Ref<HTMLHeadingElement>;onRestart:()=>void}){
 const {data,saveNote,storageError}=useJourney();
 const [note,setNote]=useState(data.notes['terco-agradecimento']||'');
 const [saved,setSaved]=useState(false);
 const angelic=config.mode==='saomiguel',marian=config.mode==='mariano';
 return <section className="prayer-complete" aria-labelledby="rosary-finish">
  <div className="prayer-complete-scene">
   <div className="prayer-complete-emblem" aria-hidden="true"><span/><Image src="/art/tau-icon.png" alt="" width={132} height={132}/></div>
   <span className="prayer-complete-label"><Check size={16}/>{title} concluído</span>
   <h2 id="rosary-finish" tabIndex={-1} ref={heading}>Permaneça<br/>em paz.</h2>
   <p>Este tempo foi um encontro.<br/>Leve a oração para os pequenos gestos do seu dia.</p>
   <div className="prayer-complete-summary"><span>{angelic?'Nove coros contemplados':marian?`Mistérios ${mysteries[config.group].label.toLowerCase()}`:'Cinco dezenas rezadas'}</span><span>{angelic?'27 Ave-Marias e 13 Pai-Nossos':marian?'53 Ave-Marias rezadas':'50 invocações de misericórdia'}</span></div>
   <div className="prayer-complete-actions"><Link href="/minha-caminhada/" className="button primary"><BookOpen size={17}/>Minha caminhada</Link><button className="button outline" onClick={onRestart}>Rezar outro terço</button></div>
   <small className="prayer-complete-saved">{storageError?'Oração concluída. Não foi possível salvar neste navegador.':'Este gesto faz parte da sua caminhada.'}</small>
  </div>
  <div className="prayer-complete-after">
   <form className="prayer-thanks" onSubmit={e=>{e.preventDefault();saveNote('terco-agradecimento',note.trim());setSaved(true)}}>
    <Heart size={23}/><h3>O que fica no coração?</h3><p>Se quiser, guarde um agradecimento deste momento.</p>
    <label htmlFor="prayer-gratitude">Meu agradecimento</label><textarea id="prayer-gratitude" rows={3} maxLength={1000} placeholder="Hoje, eu agradeço por…" value={note} onChange={e=>{setNote(e.target.value);setSaved(false)}}/>
    <div><button className="button outline" disabled={!note.trim()} type="submit">{saved?'Agradecimento guardado':'Guardar agradecimento'}</button><small role="status">{saved?(storageError?'Não foi possível salvar neste navegador.':'Guardado somente neste navegador.'):'Só você, neste navegador.'}</small></div>
   </form>
   <PrayerVideo config={config}/>
  </div>
 </section>;
}
