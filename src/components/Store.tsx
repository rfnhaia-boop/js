'use client';
import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
type Intention={id:string;text:string;kind:string;created:string};
type Saved={completed:string[];intentions:Intention[];notes:Record<string,string>;rsvp:boolean;name:string};
const initial:Saved={completed:[],intentions:[],notes:{},rsvp:false,name:''};
type Context={data:Saved;ready:boolean;storageError:boolean;toggle:(id:string)=>void;complete:(id:string)=>void;addIntention:(text:string,kind:string)=>void;removeIntention:(id:string)=>void;saveNote:(key:string,value:string)=>void;setRsvp:(value:boolean)=>void;setName:(name:string)=>void;reset:()=>void};
const Store=createContext<Context|null>(null);
const KEY='js-caminhada-v2';
export function StoreProvider({children}:{children:ReactNode}){
 const [data,setData]=useState<Saved>(initial),[ready,setReady]=useState(false),[storageError,setStorageError]=useState(false);
 useEffect(()=>{
  const restore=(raw:string|null)=>{
   if(!raw){setData(initial);return}
   try{const s=JSON.parse(raw);setData({completed:Array.isArray(s.completed)?s.completed.filter((x:unknown)=>typeof x==='string'):[],intentions:Array.isArray(s.intentions)?s.intentions.filter((x:Intention)=>x&&typeof x.id==='string'&&typeof x.text==='string'&&typeof x.kind==='string'&&typeof x.created==='string'):[],notes:s.notes&&typeof s.notes==='object'?Object.fromEntries(Object.entries(s.notes).filter((entry):entry is [string,string]=>typeof entry[1]==='string')):{},rsvp:s.rsvp===true,name:typeof s.name==='string'?s.name:''})}catch{setStorageError(true)}
  };
  try{restore(localStorage.getItem(KEY))}catch{setStorageError(true)}
  setReady(true);
  const sync=(event:StorageEvent)=>{if(event.key===KEY)restore(event.newValue)};
  window.addEventListener('storage',sync);
  return()=>window.removeEventListener('storage',sync);
 },[]);
 useEffect(()=>{if(ready)try{localStorage.setItem(KEY,JSON.stringify(data))}catch{setStorageError(true)}},[data,ready]);
 const value:Context={data,ready,storageError,toggle:id=>setData(s=>({...s,completed:s.completed.includes(id)?s.completed.filter(x=>x!==id):[...s.completed,id]})),complete:id=>setData(s=>s.completed.includes(id)?s:{...s,completed:[...s.completed,id]}),addIntention:(text,kind)=>setData(s=>({...s,intentions:[...s.intentions,{id:crypto.randomUUID(),text,kind,created:new Date().toISOString()}]})),removeIntention:id=>setData(s=>({...s,intentions:s.intentions.filter(x=>x.id!==id)})),saveNote:(key,value)=>setData(s=>({...s,notes:{...s.notes,[key]:value}})),setRsvp:rsvp=>setData(s=>({...s,rsvp})),setName:name=>setData(s=>({...s,name})),reset:()=>setData(initial)};
 return <Store.Provider value={value}>{children}{storageError&&<div className="storage-notice" role="status">Seu navegador não permitiu salvar. Você pode explorar, mas suas alterações podem ser perdidas ao fechar.</div>}</Store.Provider>
}
export function useJourney(){const s=useContext(Store);if(!s)throw Error('Missing provider');return s}
