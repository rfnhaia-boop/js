'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {Check, LockKeyhole, Pencil, UserRound} from 'lucide-react';
import {DRAFT_KEY,emptyDraft,signInPath,type ParticipantDraft} from '@/lib/maranata-member';
import './MaranataFlow.css';

export default function MaranataRegistration(){
 const [draft,setDraft]=useState<ParticipantDraft>(emptyDraft),[step,setStep]=useState(1),[demo,setDemo]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const [session,setSession]=useState<{authenticated:boolean;email?:string}|null>(null);
 const title=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{
   const query=new URLSearchParams(window.location.search);const isDemo=query.get('demo')==='1';setDemo(isDemo);
   let restored=false;
   if(!isDemo){try{const saved=JSON.parse(sessionStorage.getItem(DRAFT_KEY)||'null');if(saved&&Date.now()-saved.savedAt<86400000&&['name','email','phone','city','invitedName'].every(k=>typeof saved.draft?.[k]==='string')){setDraft({...emptyDraft,...saved.draft});restored=true;if(query.get('concluir')==='1')setStep(2);}else sessionStorage.removeItem(DRAFT_KEY);}catch{/* storage unavailable: keep form in memory */}}
   if(!restored){const invited=(query.get('nome')||'').trim().slice(0,60);setDraft({...emptyDraft,invitedName:invited,invitationKind:query.get('origem')==='pessoal'||(invited&&query.get('origem')!=='aberto')?'personal':'open'});}
   fetch('/api/maranata/session',{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(setSession).catch(()=>setSession({authenticated:false}));
 },[]);
 useEffect(()=>{title.current?.focus({preventScroll:step===1});},[step]);
 function update(key:keyof ParticipantDraft,value:string|boolean){setDraft(d=>({...d,[key]:value}));setError('');}
 function review(event:React.FormEvent){event.preventDefault();setError('');if(!demo){try{sessionStorage.setItem(DRAFT_KEY,JSON.stringify({draft,savedAt:Date.now()}));}catch{setError('Seu navegador não permite guardar o rascunho. Mantenha esta aba aberta; se precisar entrar na conta, você poderá preencher os dados novamente.');}}setStep(2);}
 async function finish(){
   if(demo){window.location.assign('/minha-area/?demo=1');return;}
   setBusy(true);setError('');
   try{const res=await fetch('/api/maranata/registration',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(draft)});const body=await res.json();if(res.status===401){setSession({authenticated:false});setError('Entre na sua conta para concluir o cadastro.');return;}if(!res.ok)throw new Error(body.error||'Não foi possível concluir agora.');try{sessionStorage.removeItem(DRAFT_KEY);}catch{}window.location.assign('/minha-area/?boasvindas=1');}
   catch(e){setError(e instanceof Error?e.message:'Não foi possível salvar. Seus dados continuam nesta tela.');}finally{setBusy(false);}
 }
 return <main id="conteudo" className="mr-registration mr-wrap">
  <Link href="/maranata/" className="mr-text-link">Voltar ao Maranatá</Link>
  {demo&&<div className="mr-demo-note">Demonstração com dados de exemplo. Nenhuma conta ou inscrição será criada.</div>}
  <div className="mr-registration-layout"><aside><Image src="/art/tau-icon.png" width={65} height={75} alt=""/><p>Maranatá · Seu primeiro passo</p><h1>Agora, a história<br/>ganha seu nome.</h1><p>Primeiro seus dados. Depois seu acesso. E um espaço para guardar seu convite e se preparar para o encontro.</p><ol className="mr-progress"><li className={step===1?'current':'complete'}><span>{step>1?<Check size={16}/>:'1'}</span>Seus dados</li><li className={step===2?'current':''}><span>2</span>Revisão e acesso</li><li><span>3</span>Sua área de membros</li></ol><small>O cadastro guarda seu convite. A participação no retiro será confirmada pela equipe.</small></aside>
  <section className="mr-form-panel"><h2 ref={title} tabIndex={-1}>{step===1?'Como podemos chamar você?':'Tudo certo para começar?'}</h2>
   {step===1?<><p>Conte o essencial para preparar seu espaço.</p><form onSubmit={review}>
    <label htmlFor="mr-name">Nome completo</label><input id="mr-name" required maxLength={100} minLength={2} autoComplete="name" value={draft.name} onChange={e=>update('name',e.target.value)} placeholder="Seu nome"/>
    <label htmlFor="mr-email">E-mail de contato</label><input id="mr-email" required maxLength={254} type="email" autoComplete="email" value={draft.email} onChange={e=>update('email',e.target.value)} placeholder="voce@exemplo.com"/>
    <div className="mr-form-row"><div><label htmlFor="mr-phone">WhatsApp <small>(opcional)</small></label><input id="mr-phone" type="tel" maxLength={25} autoComplete="tel" value={draft.phone} onChange={e=>update('phone',e.target.value)} placeholder="DDD + número"/></div><div><label htmlFor="mr-city">Cidade</label><input id="mr-city" required minLength={2} maxLength={100} autoComplete="address-level2" value={draft.city} onChange={e=>update('city',e.target.value)} placeholder="Sua cidade"/></div></div>
    <label className="mr-consent"><input type="checkbox" required checked={draft.consent} onChange={e=>update('consent',e.target.checked)}/><span>Quero guardar meu convite e autorizo o uso desses dados para organizar meu acesso e o contato sobre o Maranatá.</span></label>
    <details className="mr-data-note"><summary>Como meus dados serão usados?</summary><p>Seu nome, e-mail, cidade e WhatsApp opcional serão vinculados à sua conta ao concluir o cadastro. Antes disso, o rascunho fica temporariamente nesta aba. Não pedimos documentos, informações de saúde ou senha neste formulário. Você pode solicitar a exclusão à equipe pelo Instagram da comunidade.</p></details>
    <button className="mr-button mr-gold" type="submit">Revisar meus dados</button>
   </form>{!demo&&<a href="/maranata/cadastro/?demo=1" className="mr-demo-link">Ver demonstração com dados fictícios</a>}{demo&&<button className="mr-demo-link" onClick={()=>setDraft({...draft,name:'Jovem Sarado',email:'jovem@example.com',city:'Várzea Paulista',consent:true})}>Preencher exemplo</button>}</>:<>
    <p>Confira seus dados antes de concluir seu acesso.</p><dl className="mr-review"><dt>Nome</dt><dd>{draft.name}</dd><dt>E-mail de contato</dt><dd>{draft.email}</dd><dt>Cidade</dt><dd>{draft.city}</dd>{draft.phone&&<><dt>WhatsApp</dt><dd>{draft.phone}</dd></>}<dt>Seu convite</dt><dd>{draft.invitationKind==='personal'?'Convite pessoal':'Convite aberto'}</dd></dl><button className="mr-edit" onClick={()=>setStep(1)}><Pencil size={15}/>Corrigir dados</button>
    <div className="mr-access-step"><LockKeyhole/><h3>Agora, seu acesso.</h3><p>Seu convite e os materiais ficam ligados à sua conta, para você encontrar tudo novamente.</p>{demo?<button className="mr-button mr-gold" onClick={finish}>Ver área de membros de exemplo</button>:session===null?<p role="status">Verificando seu acesso…</p>:session.authenticated?<><div className="mr-account"><UserRound size={17}/><span>Conta conectada{session.email&&<small>{session.email}</small>}</span></div><button className="mr-button mr-gold" disabled={busy} onClick={finish}>{busy?'Guardando seu convite…':'Concluir cadastro e entrar'}</button></>:<><a className="mr-button mr-gold" target="_top" href={signInPath('/maranata/cadastro/?concluir=1')}>Continuar com ChatGPT</a><p className="mr-security-note">O acesso desta versão usa sua conta ChatGPT. Você não precisa criar outra senha aqui. Ao voltar, confirme o cadastro.</p></>}</div>
   </>}{error&&<p className="mr-error" role="alert">{error}</p>}
  </section></div></main>;
}
