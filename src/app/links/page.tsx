import type {Metadata} from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {Globe2,Instagram,Flame,Ticket,MapPin,Clock3} from 'lucide-react';

export const metadata:Metadata={title:'Links oficiais',description:'Todos os caminhos do Jovens Sarados de Várzea Paulista em um só lugar.'};

const links=[
  {title:'Conheça nosso site',description:'Nossa história, padroeiros e caminhada.',href:'/',icon:Globe2,ready:true},
  {title:'Acompanhe no Instagram',description:'Encontros, avisos e tudo o que estamos vivendo.',href:'https://www.instagram.com/js.varzeapaulista/',icon:Instagram,ready:true,external:true},
  {title:'Maranatá',description:'Conheça o retiro e receba seu convite.',href:'/maranata/',icon:Flame,ready:true},
  {title:'Convites',description:'Abra seu convite para viver o Maranatá.',href:'/maranata/convite/?origem=aberto',icon:Ticket,ready:true}
];

export default function LinksPage(){return <main id="conteudo" className="links-page">
  <div className="links-atmosphere" aria-hidden="true"><Image src="/art/tau.png" alt="" fill priority sizes="100vw"/><div/><i/><i/><i/></div>
  <section className="links-profile">
    <div className="links-mark"><Image src="/art/tau-icon.png" width={72} height={72} alt=""/><span/></div>
    <p className="links-location"><MapPin size={14}/>Várzea Paulista, SP</p>
    <h1>Jovens<br/>Sarados</h1>
    <p className="links-intro">Uma fé vivida em comunidade.<br/>Escolha por onde quer chegar.</p>
    <nav className="links-stack" aria-label="Links do Jovens Sarados">
      {links.map(item=>{const Icon=item.icon;const content=<><span className="link-glass-icon"><Icon size={22}/></span><span><strong>{item.title}</strong><small>{item.description}</small></span>{item.ready?<i className="link-status online"/>:<span className="link-soon"><Clock3 size={13}/>Em breve</span>}</>;return item.ready?(item.external?<a key={item.title} className="link-glass" href={item.href} target="_blank" rel="noreferrer">{content}</a>:<Link key={item.title} className="link-glass" href={item.href}>{content}</Link>):<div key={item.title} className="link-glass is-coming" aria-disabled="true">{content}</div>})}
    </nav>
    <p className="links-note">Sábado: 17h Santa Missa · 18h15 encontro JS<br/>Paróquia Cristo Redentor</p>
  </section>
</main>}
