import Image from 'next/image';
import Link from 'next/link';
import {paths} from '@/lib/content';

export const portraits = {
 jardim: {src:'/patrons/alegria-cutout.png',alt:'Imagem de Nossa Senhora da Alegria com o Menino Jesus',credit:'Jovens Sarados · imagem devocional com recorte preparado com IA',source:'https://www.jovenssarados.com/',text:'Com Maria, apresente a Jesus suas intenções e encontre um tempo para agradecer. A alegria também cresce quando a gente aprende a cuidar.'},
 oratorio: {src:'/patrons/bosco.jpg',alt:'Fotografia histórica de Dom Bosco entre seus jovens',credit:'Salesianos de Dom Bosco · acervo histórico',source:'https://www.sdb.org/en/Don_Bosco/',text:'Acolher, educar e caminhar junto. A inspiração de Dom Bosco ganha vida quando alguém encontra espaço para pertencer à comunidade.'},
 coragem: {src:'/patrons/joao-paulo-cutout.png',alt:'Retrato de São João Paulo II, com solidéu branco e estola vermelha',credit:'Jovens Sarados · retrato com recorte preparado com IA',source:'https://www.jovenssarados.com/',text:'A fé convida a dar o próximo passo. Esta jornada inspirada em João Paulo II abre espaço para refletir sobre suas raízes, sua vocação e sua missão.'},
 atlas: {src:'/patrons/carlo.jpg',alt:'Fotografia de Carlo Acutis, de camisa vermelha, nas montanhas',credit:'Associação Carlo Acutis · fotografia do acervo oficial',source:'https://www.carloacutis.com/pt/association',text:'A Eucaristia no centro da vida. Com a inspiração de Carlo, explore os lugares e os materiais da exposição dos milagres eucarísticos.'},
} as const;
export function PatronImage({slug,className=''}:{slug:keyof typeof portraits;className?:string}){
 const p=portraits[slug];
 return <div className={`patron-photo patron-photo-${slug} ${className}`}><Image src={p.src} alt={p.alt} fill sizes="(max-width:650px) 45vw, 280px"/></div>;
}
export function PatronPortraits(){return <section className="patron-faces" aria-labelledby="patron-faces-title"><div className="section-heading"><h2 id="patron-faces-title">Quem inspira nossos passos.</h2><p>Conheça os rostos de cada jornada.</p></div><div className="patron-faces-grid">{paths.map(p=><Link key={p.slug} href={`/experiencias/${p.slug}/`} className="patron-face-link"><PatronImage slug={p.slug}/><h3>{p.patron}</h3><span>{p.name}</span></Link>)}</div><details className="patron-credits"><summary>Sobre as imagens</summary><p>João Paulo II e Nossa Senhora da Alegria: recortes preparados com IA a partir das imagens publicadas pelos Jovens Sarados. Carlo Acutis e Dom Bosco: fotografias dos respectivos acervos.</p><div>{paths.map(p=><a key={p.slug} href={portraits[p.slug].source} target="_blank" rel="noreferrer">{p.patron}</a>)}</div></details></section>}
export function PatronIdentity({slug}:{slug:keyof typeof portraits}){const p=paths.find(p=>p.slug===slug)!;return <section className="patron-identity section-wrap"><PatronImage slug={slug}/><div><span className="section-label">A inspiração desta jornada</span><h2>{p.patron}</h2><p>{portraits[slug].text}</p><small>{portraits[slug].credit}. <a href={portraits[slug].source} target="_blank" rel="noreferrer">Ver acervo</a></small></div></section>}
