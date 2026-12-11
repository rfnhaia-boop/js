import {servosFetch} from './servos.mjs';
// Sites dispatch validates identity and supplies these headers. Never accept a
// user ID from the request body, URL, contact email, or invitation name.
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','Vary':'Cookie','X-Content-Type-Options':'nosniff'}});
const clean=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
function publicMember(row){return {id:row.user_id,name:row.name,email:row.email,phone:row.phone,city:row.city,invitationKind:row.invitation_kind,invitedName:row.invited_name,createdAt:row.created_at,checklist:JSON.parse(row.checklist)};}
const find=(env,userId)=>env.DB.prepare('SELECT * FROM maranata_members WHERE user_id = ?').bind(userId).first();

export function validateRegistration(body){
 if(!body||typeof body!=='object'||Array.isArray(body))return null;
 const name=clean(body.name,100),email=clean(body.email,254),phone=clean(body.phone,25),city=clean(body.city,100),invitedName=clean(body.invitedName,60);
 if(name.length<2||city.length<2||!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||body.consent!==true||!['open','personal'].includes(body.invitationKind))return null;
 if(phone&&!/^[\d+()\s.-]{8,25}$/.test(phone))return null;
 return {name,email,phone,city,invitedName,invitationKind:body.invitationKind};
}

export default {
 async fetch(request,env){
  const url=new URL(request.url);const path=url.pathname.replace(/\/$/,'');
  if(path.startsWith('/api/servos/'))return servosFetch(request,env);
  if(!path.startsWith('/api/maranata/'))return env.ASSETS.fetch(request);
  try{
   const userId=request.headers.get('oai-authenticated-user-id');
   if(path==='/api/maranata/session'&&request.method==='GET')return json({authenticated:Boolean(userId),...(userId?{email:request.headers.get('oai-authenticated-user-email')||''}:{})});
   if(!userId)return json({error:'Entre na sua conta para acessar seu cadastro.'},401);
   if(!env.DB)return json({error:'O cadastro está temporariamente indisponível. Tente novamente.'},503);
   if(['POST','PUT','PATCH','DELETE'].includes(request.method)){
    if(request.headers.get('Origin')!==url.origin)return json({error:'Origem não autorizada.'},403);
    if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Formato inválido.'},415);
    const declared=Number(request.headers.get('Content-Length')||0);if(declared>8192)return json({error:'Dados excedem o limite.'},413);
   }
   if(path==='/api/maranata/member'&&request.method==='GET'){
    const member=await find(env,userId);return member?json({member:publicMember(member)}):json({error:'Cadastro ainda não concluído.'},404);
   }
   if(path==='/api/maranata/registration'&&request.method==='POST'){
    const raw=await request.text();if(raw.length>8192)return json({error:'Dados excedem o limite.'},413);
    let body;try{body=JSON.parse(raw);}catch{return json({error:'Dados inválidos.'},400);}
    const data=validateRegistration(body);if(!data)return json({error:'Confira nome, e-mail, cidade, telefone e autorização de uso dos dados.'},422);
    // One member per authenticated account; repeat submission never duplicates or
    // overwrites an existing registration. An invitation name confers no access.
    await env.DB.prepare('INSERT INTO maranata_members (user_id,name,email,phone,city,invitation_kind,invited_name,consent_version,created_at,checklist) VALUES (?,?,?,?,?,?,?,?,?,?) ON CONFLICT(user_id) DO NOTHING').bind(userId,data.name,data.email,data.phone,data.city,data.invitationKind,data.invitedName,'maranata-v1',new Date().toISOString(),'[]').run();
    const member=await find(env,userId);return json({member:publicMember(member)},200);
   }
   if(path==='/api/maranata/member/checklist'&&request.method==='PUT'){
    const raw=await request.text();if(raw.length>512)return json({error:'Dados excedem o limite.'},413);
    let body;try{body=JSON.parse(raw);}catch{return json({error:'Dados inválidos.'},400);}
    if(!Array.isArray(body.checklist)||body.checklist.length>5||!body.checklist.every(n=>Number.isInteger(n)&&n>=0&&n<5))return json({error:'Lista inválida.'},422);
    if(!await find(env,userId))return json({error:'Conclua seu cadastro primeiro.'},404);
    const checklist=[...new Set(body.checklist)].sort();await env.DB.prepare('UPDATE maranata_members SET checklist = ? WHERE user_id = ?').bind(JSON.stringify(checklist),userId).run();return json({checklist});
   }
   return json({error:'Rota não encontrada.'},404);
  }catch{return json({error:'Não foi possível acessar seus dados agora. Tente novamente.'},503);}
 }
};
