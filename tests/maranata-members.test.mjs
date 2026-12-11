import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync,readdirSync} from 'node:fs';
import worker from '../worker/index.mjs';

function environment(){
 const db=new DatabaseSync(':memory:');
 for(const file of readdirSync(new URL('../drizzle/',import.meta.url)).filter(n=>n.endsWith('.sql'))){
  db.exec(readFileSync(new URL('../drizzle/'+file,import.meta.url),'utf8'));
 }
 return {
  DB:{prepare(sql){return {bind(...values){return {
   async first(){return db.prepare(sql).get(...values)||null;},
   async run(){return db.prepare(sql).run(...values);}
  };}};}},
  ASSETS:{fetch:async()=>new Response('static page')}
 };
}

function req(path,{user='alice',method='GET',body,origin='https://example.com'}={}){return new Request('https://example.com/api/maranata/'+path,{method,headers:{...(user?{'oai-authenticated-user-id':user,'oai-authenticated-user-email':user+'@example.com'}:{}),...(method==='GET'?{}:{Origin:origin,'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body)});}
const registration={name:'Participante Exemplo',email:'pessoa@example.com',phone:'',city:'Várzea Paulista',invitationKind:'open',invitedName:'',consent:true};
test('anonymous callers cannot read or create members',async()=>{const env=environment();assert.equal((await worker.fetch(req('member',{user:null}),env)).status,401);assert.equal((await worker.fetch(req('registration',{user:null,method:'POST',body:registration}),env)).status,401);});
test('session uses platform identity and does not create membership',async()=>{const env=environment();const session=await(await worker.fetch(req('session'),env)).json();assert.equal(session.authenticated,true);assert.equal((await worker.fetch(req('member'),env)).status,404);});
test('registration persists and repeated submit cannot overwrite it',async()=>{const env=environment();assert.equal((await worker.fetch(req('registration',{method:'POST',body:registration}),env)).status,200);await worker.fetch(req('registration',{method:'POST',body:{...registration,name:'Another name'}}),env);const {member}=await(await worker.fetch(req('member'),env)).json();assert.equal(member.name,registration.name);assert.equal(member.id,'alice');assert.deepEqual(member.checklist,[]);});
test('users cannot read or change another account via body or query',async()=>{const env=environment();await worker.fetch(req('registration',{method:'POST',body:registration}),env);assert.equal((await worker.fetch(req('member?userId=alice',{user:'bob'}),env)).status,404);assert.equal((await worker.fetch(req('member/checklist',{user:'bob',method:'PUT',body:{userId:'alice',checklist:[1]}}),env)).status,404);await worker.fetch(req('registration',{user:'bob',method:'POST',body:{...registration,userId:'alice',name:'Bob Example'}}),env);assert.equal((await(await worker.fetch(req('member',{user:'bob'}),env)).json()).member.name,'Bob Example');assert.equal((await(await worker.fetch(req('member'),env)).json()).member.name,registration.name);});
test('cross-origin mutation and invalid or unconsented data rejected',async()=>{const env=environment();assert.equal((await worker.fetch(req('registration',{method:'POST',origin:'https://evil.example',body:registration}),env)).status,403);for(const body of [{...registration,consent:false},{...registration,email:'bad'},{...registration,name:'x'},{...registration,invitationKind:'admin'},{...registration,phone:'wrong phone'}])assert.equal((await worker.fetch(req('registration',{method:'POST',body}),env)).status,422);});
test('checklist persists for owner only and rejects out-of-range indexes',async()=>{const env=environment();await worker.fetch(req('registration',{method:'POST',body:registration}),env);await worker.fetch(req('member/checklist',{method:'PUT',body:{checklist:[2,0,2]}}),env);assert.deepEqual((await(await worker.fetch(req('member'),env)).json()).member.checklist,[0,2]);assert.equal((await worker.fetch(req('member/checklist',{method:'PUT',body:{checklist:[6]}}),env)).status,422);});
test('personal invitation is attribution, not an identity credential',async()=>{const env=environment();await worker.fetch(req('registration',{method:'POST',body:{...registration,invitationKind:'personal',invitedName:'Outra Pessoa'}}),env);const {member}=await(await worker.fetch(req('member'),env)).json();assert.equal(member.id,'alice');assert.equal(member.name,registration.name);assert.equal(member.invitationKind,'personal');});
test('non-API requests retain static Next output',async()=>{assert.equal(await(await worker.fetch(new Request('https://example.com/maranata/'),environment())).text(),'static page');});
