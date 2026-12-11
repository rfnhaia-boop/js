import test from 'node:test';
import assert from 'node:assert/strict';
import {buildSteps,beadLayout,mysteries,recommendedGroup,restoreSession,advanceSession} from '../src/lib/rosary.ts';
const config={mode:'mariano',group:'gozosos',fatima:true};
for(const group of Object.keys(mysteries))test(`Mariano ${group}: sequência, 5 mistérios e 53 Ave-Marias`,()=>{
 const steps=buildSteps({...config,group});
 assert.deepEqual(steps.slice(0,7).map(x=>x.kind),['cross','creed','father','mary','mary','mary','glory']);
 assert.equal(steps.filter(x=>x.kind==='mary').length,53);
 assert.equal(steps.filter(x=>x.kind==='mystery').length,5);
 for(let d=1;d<=5;d++)assert.deepEqual(steps.filter(x=>x.decade===d).map(x=>x.kind),['mystery','father',...Array(10).fill('mary'),'glory','fatima']);
 assert.deepEqual(steps.slice(-2).map(x=>x.kind),['queen','cross']);
});
test('Oração de Fátima é opcional, sem alterar as contas',()=>{
 const a=buildSteps(config),b=buildSteps({...config,fatima:false});assert.equal(a.length-b.length,5);assert.equal(b.filter(x=>x.kind==='mary').length,53);
});
test('Misericórdia: 5 dezenas, 50 invocações e 3 Deus Santo',()=>{
 const s=buildSteps({...config,mode:'misericordia'});assert.deepEqual(s.slice(0,4).map(x=>x.kind),['cross','father','mary','creed']);
 for(let d=1;d<=5;d++)assert.deepEqual(s.filter(x=>x.decade===d).map(x=>x.kind),['eternal',...Array(10).fill('passion')]);
 assert.deepEqual(s.slice(-4).map(x=>x.kind),['holy','holy','holy','cross']);assert.equal(s.filter(x=>x.kind==='mystery').length,0);
});
test('Recomendação usa o dia em São Paulo',()=>{
 assert.equal(recommendedGroup(new Date('2026-11-27T01:00:00Z')),'luminosos');assert.equal(recommendedGroup(new Date('2026-11-27T15:00:00Z')),'dolorosos');
});
test('Restaura posição válida e rejeita dados corrompidos',()=>{
 const s={version:1,config,index:30};assert.deepEqual(restoreSession(JSON.stringify(s)),s);
 for(const value of ['bad',null,JSON.stringify({...s,index:-1}),JSON.stringify({...s,index:999}),JSON.stringify({...s,config:{...config,group:'__proto__'}})])assert.equal(restoreSession(value),null);
 const end={...s,index:buildSteps(config).length};assert.deepEqual(advanceSession(end),end);assert.equal(advanceSession(s).index,31);
});

test('São Miguel: nove coros em ordem, 27 Ave-Marias e 13 Pai-Nossos',()=>{
 const s=buildSteps({...config,mode:'saomiguel'});
 assert.deepEqual(s.slice(0,3).map(x=>x.kind),['cross','help','glory']);
 assert.deepEqual(s.filter(x=>x.kind==='salutation').map(x=>x.title),['Coro dos Serafins','Coro dos Querubins','Coro dos Tronos','Coro das Dominações','Coro das Potestades','Coro das Virtudes','Coro dos Principados','Coro dos Arcanjos','Coro dos Anjos']);
 for(let d=1;d<=9;d++)assert.deepEqual(s.filter(x=>x.decade===d).map(x=>x.kind),['salutation','father','mary','mary','mary','glory','michael']);
 assert.equal(s.filter(x=>x.kind==='mary').length,27);assert.equal(s.filter(x=>x.kind==='father').length,13);
 assert.deepEqual(s.filter(x=>x.honor).map(x=>x.honor),['São Miguel Arcanjo','São Gabriel','São Rafael','Anjo da Guarda']);
 assert.deepEqual(s.slice(-3).map(x=>x.kind),['antiphon','michaelClosing','cross']);
 assert.equal(s.some(x=>x.kind==='mystery'||x.kind==='fatima'),false);
});
test('Contas de baixo correspondem às quatro orações iniciais e à conta grande do mistério',()=>{
 const v=beadLayout(config,0);assert.deepEqual(v.stem,[2,3,4,5]);assert.equal(v.steps[v.groupFather].kind,'father');assert.equal(v.steps[v.groupFather].decade,1);
 assert.equal(v.loop.length,10);assert.ok(v.loop.every(i=>i>v.groupFather));
});
test('Cada OK avança uma Ave-Maria; dezena só reinicia no mistério seguinte',()=>{
 for(const fatima of [true,false]){
  const c={...config,fatima},steps=buildSteps(c);
  for(let d=1;d<=5;d++){
   const first=steps.findIndex(s=>s.decade===d&&s.bead===1),v=beadLayout(c,first);
   for(let n=0;n<10;n++)assert.equal(beadLayout(c,first+n).loop.filter(i=>i<first+n).length,n);
   assert.equal(steps[first+10].kind,'glory');assert.equal(beadLayout(c,first+10).loop.filter(i=>i<first+10).length,10);
   if(d<5){const next=steps.findIndex(s=>s.decade===d+1);assert.equal(beadLayout(c,next).loop.filter(i=>i<next).length,0);}
   assert.equal(v.group,d);
  }
 }
});
test('São Miguel mostra três contas e quatro Pai-Nossos finais, com retomada válida',()=>{
 const c={...config,mode:'saomiguel'},steps=buildSteps(c),v=beadLayout(c,3);assert.equal(v.loop.length,3);assert.equal(v.stem.length,4);
 assert.deepEqual(v.stem.map(i=>steps[i].honor),['São Miguel Arcanjo','São Gabriel','São Rafael','Anjo da Guarda']);
 const session={version:1,config:c,index:v.stem[2]};assert.deepEqual(restoreSession(JSON.stringify(session)),session);
});
