export type Mode = 'mariano' | 'misericordia' | 'saomiguel';
export type Group = 'gozosos' | 'luminosos' | 'dolorosos' | 'gloriosos';
export type Config = {mode: Mode; group: Group; fatima: boolean};
export type Session = {version: 1; config: Config; index: number};
export const prayers = {
 cross: ['Sinal da Cruz', 'Em nome do Pai, do Filho e do Espírito Santo. Amém.'],
 creed: ['Creio', 'Creio em Deus Pai todo-poderoso, Criador do céu e da terra; e em Jesus Cristo, seu único Filho, nosso Senhor; que foi concebido pelo poder do Espírito Santo; nasceu da Virgem Maria; padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado; desceu à mansão dos mortos; ressuscitou ao terceiro dia; subiu aos céus; está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos.\n\nCreio no Espírito Santo; na Santa Igreja Católica; na comunhão dos santos; na remissão dos pecados; na ressurreição da carne; na vida eterna. Amém.'],
 father: ['Pai-Nosso', 'Pai nosso que estais nos céus, santificado seja o vosso nome; venha a nós o vosso Reino; seja feita a vossa vontade, assim na terra como no céu.\n\nO pão nosso de cada dia nos dai hoje; perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido; e não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.'],
 mary: ['Ave-Maria', 'Ave, Maria, cheia de graça, o Senhor é convosco; bendita sois vós entre as mulheres, e bendito é o fruto do vosso ventre, Jesus.\n\nSanta Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora de nossa morte. Amém.'],
 glory: ['Glória ao Pai', 'Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.'],
 fatima: ['Oração de Fátima', 'Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno; levai as almas todas para o céu, principalmente as que mais precisarem.'],
 queen: ['Salve-Rainha', 'Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva; a vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei; e, depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.\n\nRogai por nós, Santa Mãe de Deus. Para que sejamos dignos das promessas de Cristo. Amém.'],
 eternal: ['Eterno Pai', 'Eterno Pai, eu Vos ofereço o Corpo e o Sangue, a Alma e a Divindade de Vosso diletíssimo Filho, Nosso Senhor Jesus Cristo, em expiação dos nossos pecados e dos do mundo inteiro.'],
 passion: ['Pela Sua dolorosa Paixão', 'Pela Sua dolorosa Paixão, tende misericórdia de nós e do mundo inteiro.'],
 holy: ['Deus Santo', 'Deus Santo, Deus Forte, Deus Imortal, tende piedade de nós e do mundo inteiro.'],
 help: ['Invocação inicial', 'Deus, vinde em nosso auxílio.\nSenhor, socorrei-nos e salvai-nos.'],
 michael: ['São Miguel, defendei-nos', 'São Miguel Arcanjo, defendei-nos no combate.'],
 antiphon: ['Antífona a São Miguel', 'Gloriosíssimo São Miguel, chefe e príncipe dos exércitos celestes, fiel guardião das almas, vencedor dos espíritos rebeldes, amado da casa de Deus, nosso admirável guia depois de Cristo; vós, cuja excelência e virtudes são eminentíssimas, dignai-vos livrar-nos de todos os males, nós todos que recorremos a vós com confiança, e fazei pela vossa incomparável proteção, que adiantemos cada dia mais na fidelidade em servir a Deus. Amém.\n\nRogai por nós, ó bem-aventurado São Miguel, príncipe da Igreja de Cristo. Para que sejamos dignos de suas promessas. Amém.'],
 michaelClosing: ['Oração final', 'Deus, todo-poderoso e eterno, que por um prodígio de bondade e misericórdia para a salvação dos homens, escolhestes para príncipe de Vossa Igreja o gloriosíssimo Arcanjo São Miguel, tornai-nos dignos, nós vo-lo pedimos, de sermos preservados de todos os nossos inimigos, a fim de que na hora da nossa morte nenhum deles nos possa inquietar, mas que nos seja dado de sermos introduzidos por ele na presença da Vossa poderosa e augusta Majestade, pelos merecimentos de Jesus Cristo, Nosso Senhor. Amém.'],
} as const;
export const choirs = [
 ['Serafins', 'Pela intercessão de São Miguel e do coro celeste dos Serafins, para que o Senhor Jesus nos torne dignos de sermos abrasados de uma perfeita caridade. Amém.'],
 ['Querubins', 'Pela intercessão de São Miguel e do coro celeste dos Querubins, para que o Senhor Jesus nos conceda a graça de fugirmos do pecado e procurarmos a perfeição cristã. Amém.'],
 ['Tronos', 'Pela intercessão de São Miguel e do coro celeste dos Tronos, para que Deus derrame em nossos corações o espírito de verdadeira e sincera humildade. Amém.'],
 ['Dominações', 'Pela intercessão de São Miguel e do coro celeste das Dominações, para que o Senhor nos conceda a graça de dominar nossos sentidos e de nos corrigir das nossas más paixões. Amém.'],
 ['Potestades', 'Pela intercessão de São Miguel e do coro celeste das Potestades, para que o Senhor Jesus se digne de proteger nossas almas contra as ciladas e as tentações de Satanás e dos demônios. Amém.'],
 ['Virtudes', 'Pela intercessão de São Miguel e do coro admirável das Virtudes, para que o Senhor não nos deixe cair em tentação, mas que nos livre de todo o mal. Amém.'],
 ['Principados', 'Pela intercessão de São Miguel e do coro celeste dos Principados, para que o Senhor encha nossas almas do espírito de uma verdadeira e sincera obediência. Amém.'],
 ['Arcanjos', 'Pela intercessão de São Miguel e do coro celeste dos Arcanjos, para que o Senhor nos conceda o dom da perseverança na fé e nas boas obras, a fim de que possamos chegar a possuir a glória do Paraíso. Amém.'],
 ['Anjos', 'Pela intercessão de São Miguel e do coro celeste de todos os Anjos, para que sejamos guardados por eles nesta vida mortal, para sermos conduzidos por eles à glória eterna do Céu. Amém.'],
] as const;
export function choirTitle(name:string){return `Coro ${['Dominações','Potestades','Virtudes'].includes(name)?'das':'dos'} ${name}`;}
export const finalHonors=['São Miguel Arcanjo','São Gabriel','São Rafael','Anjo da Guarda'] as const;
export const mysteries: Record<Group, {label: string; days: string; items: {title: string; reference: string; reflection: string}[]}> = {
 gozosos: {label:'Gozosos',days:'Segunda e sábado',items:[
  {title:'A anunciação a Maria',reference:'Lucas 1,26–38',reflection:'Contemple o sim de Maria. Apresente a Deus aquilo que você ainda tem receio de acolher.'},
  {title:'A visita a Santa Isabel',reference:'Lucas 1,39–56',reflection:'Maria se coloca a caminho para servir. Lembre de alguém que precisa da sua presença.'},
  {title:'O nascimento de Jesus',reference:'Lucas 2,1–20',reflection:'Deus se aproxima na simplicidade de uma criança. Abra espaço para Ele no seu cotidiano.'},
  {title:'A apresentação no Templo',reference:'Lucas 2,22–40',reflection:'Maria e José apresentam Jesus ao Senhor. Entregue a Deus o que você ama e deseja cuidar.'},
  {title:'O encontro de Jesus no Templo',reference:'Lucas 2,41–52',reflection:'Contemple a busca de Maria e José. Peça a graça de procurar Jesus quando o caminho parecer incerto.'},
 ]},
 luminosos:{label:'Luminosos',days:'Quinta-feira',items:[
  {title:'O batismo de Jesus',reference:'Mateus 3,13–17',reflection:'Às margens do Jordão, contemple Jesus. Recorde que sua vida é chamada a responder ao amor de Deus.'},
  {title:'As bodas de Caná',reference:'João 2,1–11',reflection:'Maria percebe o que falta e conduz a Jesus. Apresente a Ele as necessidades da sua família.'},
  {title:'O anúncio do Reino de Deus',reference:'Marcos 1,14–15',reflection:'Jesus convida à conversão. Pense em uma atitude concreta que pode aproximar seu dia do Evangelho.'},
  {title:'A transfiguração',reference:'Lucas 9,28–36',reflection:'No monte, os discípulos contemplam a glória de Jesus. Faça silêncio para escutar sua voz.'},
  {title:'A instituição da Eucaristia',reference:'Lucas 22,14–20',reflection:'Jesus se oferece como alimento. Agradeça sua presença e peça um coração disponível para se doar.'},
 ]},
 dolorosos:{label:'Dolorosos',days:'Terça e sexta',items:[
  {title:'A agonia de Jesus no Horto',reference:'Mateus 26,36–46',reflection:'Permaneça com Jesus em sua oração. Entregue a Ele seus medos e os de quem sofre perto de você.'},
  {title:'A flagelação de Jesus',reference:'João 19,1',reflection:'Contemple Jesus ferido. Reze por quem sofre violência e por quem cuida das pessoas feridas.'},
  {title:'A coroação de espinhos',reference:'Mateus 27,27–31',reflection:'Jesus enfrenta a humilhação. Peça a graça de reconhecer a dignidade de cada pessoa.'},
  {title:'Jesus carrega a cruz',reference:'João 19,16–17',reflection:'Acompanhe Jesus no caminho. Lembre de alguém cujo peso você pode ajudar a carregar.'},
  {title:'A crucificação e morte de Jesus',reference:'João 19,25–30',reflection:'Fique aos pés da cruz com Maria. Confie ao amor de Jesus o que você não consegue resolver sozinho.'},
 ]},
 gloriosos:{label:'Gloriosos',days:'Quarta e domingo',items:[
  {title:'A ressurreição de Jesus',reference:'Mateus 28,1–10',reflection:'Contemple a vida que vence a morte. Peça esperança para os lugares do seu coração que precisam recomeçar.'},
  {title:'A ascensão de Jesus',reference:'Atos 1,6–11',reflection:'Jesus envia seus discípulos ao mundo. Reze pela missão que você pode viver onde está.'},
  {title:'A vinda do Espírito Santo',reference:'Atos 2,1–4',reflection:'Com Maria e os apóstolos, peça o Espírito Santo. Apresente a Ele sua comunidade.'},
  {title:'A assunção de Nossa Senhora',reference:'Contemplação da fé da Igreja',reflection:'Contemple Maria acolhida na glória de Deus. Renove a esperança na vida eterna.'},
  {title:'A coroação de Nossa Senhora',reference:'Contemplação da fé da Igreja',reflection:'Contemple Maria, Rainha do céu e da terra. Confie à sua intercessão as pessoas por quem você reza.'},
 ]},
};
export type Step = {id:string; kind:keyof typeof prayers | 'mystery' | 'salutation'; title:string; text:string; decade?:number; bead?:number; total?:number; reference?:string; honor?:string};
export function buildSteps(config:Config):Step[]{
 const steps:Step[]=[];
 const add=(kind:keyof typeof prayers,extra:Partial<Step>={})=>steps.push({id:`${steps.length}-${kind}`,kind,title:prayers[kind][0],text:prayers[kind][1],...extra});
 add('cross');
 if(config.mode==='mariano'){
  add('creed');add('father');for(let i=1;i<=3;i++)add('mary',{bead:i,total:3,reference:['Pela fé','Pela esperança','Pela caridade'][i-1]});add('glory');
  mysteries[config.group].items.forEach((m,i)=>{
   const decade=i+1;
   steps.push({id:`mystery-${decade}`,kind:'mystery',title:m.title,text:m.reflection,reference:m.reference,decade});
   add('father',{decade});for(let bead=1;bead<=10;bead++)add('mary',{decade,bead,total:10});
   add('glory',{decade});if(config.fatima)add('fatima',{decade});
  });
  add('queen');
 }else if(config.mode==='saomiguel'){
  add('help');add('glory');
  choirs.forEach(([title,text],i)=>{
   const decade=i+1;
   steps.push({id:`salutation-${decade}`,kind:'salutation',title:choirTitle(title),text,decade});
   add('father',{decade});for(let bead=1;bead<=3;bead++)add('mary',{decade,bead,total:3});
   add('glory',{decade});add('michael',{decade});
  });
  finalHonors.forEach((honor,i)=>add('father',{honor,bead:i+1,total:4}));
  add('antiphon');add('michaelClosing');
 }else{
  add('father');add('mary');add('creed');
  for(let decade=1;decade<=5;decade++){
   add('eternal',{decade});for(let bead=1;bead<=10;bead++)add('passion',{decade,bead,total:10});
  }
  for(let bead=1;bead<=3;bead++)add('holy',{bead,total:3});
 }
 add('cross');return steps;
}
export function recommendedGroup(date=new Date()):Group{
 const day=new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'America/Sao_Paulo'}).format(date);
 return ({Mon:'gozosos',Tue:'dolorosos',Wed:'gloriosos',Thu:'luminosos',Fri:'dolorosos',Sat:'gozosos',Sun:'gloriosos'} as Record<string,Group>)[day];
}
export function restoreSession(raw:string|null):Session|null{
 try{
  const s=JSON.parse(raw||'null');
  if(!s||s.version!==1||!['mariano','misericordia','saomiguel'].includes(s.config?.mode)||!Object.hasOwn(mysteries,s.config?.group)||typeof s.config?.fatima!=='boolean'||!Number.isInteger(s.index))return null;
  const max=buildSteps(s.config).length;
  return s.index>=0&&s.index<=max?{version:1,config:s.config,index:s.index}:null;
 }catch{return null;}
}
export function advanceSession(session:Session):Session{
 return {...session,index:Math.min(session.index+1,buildSteps(session.config).length)};
}

// Each visible bead points to a real prayer step, never to a separate counter.
// The loop displays one decade (or one angelic choir) at a time.
export function beadLayout(config:Config,index:number){
 const steps=buildSteps(config),step=steps[index],angelic=config.mode==='saomiguel';
 const groupCount=angelic?9:5;
 const firstGroup=steps.findIndex(s=>s.decade===1);
 const group=step?.decade||(index<firstGroup?1:groupCount);
 const loop=steps.map((s,i)=>({step:s,index:i})).filter(s=>s.step.decade===group&&s.step.bead&&s.step.total===(angelic?3:10)).map(s=>s.index);
 const groupFather=steps.findIndex(s=>s.decade===group&&(s.kind==='father'||s.kind==='eternal'));
 const openingEnd=firstGroup;
 const findOpening=(kind:Step['kind'],bead?:number)=>steps.findIndex((s,i)=>i<openingEnd&&s.kind===kind&&(bead===undefined||s.bead===bead));
 const stem=angelic?steps.map((s,i)=>s.honor?i:-1).filter(i=>i>=0):config.mode==='mariano'?[findOpening('father'),findOpening('mary',1),findOpening('mary',2),findOpening('mary',3)]:[findOpening('father'),findOpening('mary'),findOpening('creed'),-1];
 return {group,groupCount,loop,groupFather,stem,steps};
}
