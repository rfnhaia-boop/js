'use client';

import Link from 'next/link';
import {BookOpen,Check,ExternalLink,Heart,MapPin,Microscope,Play,Quote} from 'lucide-react';
import type {MiracleStory as MiracleStoryType} from '@/lib/miracles';
import {useJourney} from './Store';
import styles from './MiracleStory.module.css';

export default function MiracleStory({story}:{story:MiracleStoryType}){
  const {data,toggle}=useJourney();
  const visited=data.completed.includes('atlas-'+story.id);
  const gallery=story.media?.gallery??[];
  const sanctuary=gallery[2]?.src??story.media?.hero;
  const youtubeUrl=story.media?.video?`https://www.youtube.com/watch?v=${story.media.video.id}`:undefined;

  return <main id="conteudo" className={styles.page}>
    <section className={styles.hero}>
      {sanctuary&&<img className={styles.heroBackdrop} src={sanctuary} alt="" aria-hidden="true"/>}
      <div className={styles.heroAtmosphere} aria-hidden="true"/>
      <div className={styles.heroCopy}>
        <Link className={styles.back} href="/experiencias/atlas/#atlas-mundial">Voltar ao atlas de Carlo</Link>
        <p className={styles.kicker}><MapPin size={15}/>{story.city}, {story.country} · {story.year}</p>
        <h1>O milagre de {story.city}</h1>
        <p className={styles.lead}>{story.lead}</p>
        <div className={styles.heroActions}>
          <a href="#historia">Entrar nesta história</a>
          <a className={styles.officialAction} href={story.source} target="_blank" rel="noreferrer">Abrir painel original <ExternalLink size={17}/></a>
          <button type="button" aria-pressed={visited} className={visited?styles.visited:styles.mark} onClick={()=>toggle('atlas-'+story.id)}><Check size={17}/>{visited?'Guardado na caminhada':'Guardar na caminhada'}</button>
        </div>
      </div>
      <figure className={styles.heroRelic}>
        {story.media?.hero?<img src={story.media.hero} alt={`Relíquia associada ao Milagre Eucarístico de ${story.city}`}/>:<div className={styles.symbol}><span>IHS</span></div>}
        <figcaption><span>Registro preservado</span><strong>{story.city}, {story.year}</strong></figcaption>
      </figure>
      {story.media?.hero&&<p className={styles.heroCredit}>Fotos do arquivo documental da exposição de São Carlo Acutis</p>}
    </section>

    <nav className={styles.chapterNav} aria-label="Capítulos desta história">
      <a href="#historia">História</a>{gallery.length>0&&<a href="#registros">Registros</a>}<a href="#investigacao">Investigação</a>{story.media?.video&&<a href="#video">Vídeo</a>}<a href="#discernimento">Discernimento</a><a href="#fontes">Fontes</a>
    </nav>

    <section className={styles.opening} id="historia">
      <div className={styles.openingMark}><Quote/><span>Uma história preservada<br/>para conduzir ao essencial.</span></div>
      <div>
        <p className={styles.chapter}>O acontecimento</p>
        <h2>O que a tradição preservou.</h2>
        <p className={styles.storyText}>{story.event}</p>
        <p className={styles.context}>O relato é apresentado conforme a tradição preservada no santuário e os materiais reunidos pela exposição idealizada por Carlo. Aqui, história, exame científico e discernimento eclesial aparecem em partes distintas.</p>
      </div>
    </section>

    {gallery.length>0&&<section className={styles.gallerySection} id="registros" aria-labelledby="galeria-title">
      <header><div><p className={styles.chapter}>Memória visual</p><h2 id="galeria-title">O que foi preservado.</h2></div><p>Fotografias e registros reproduzidos no arquivo documental da exposição.</p></header>
      <div className={styles.gallery}>{gallery.map((image,index)=><figure key={image.src} className={index===0?styles.featured:''}>
        <img src={image.src} alt={image.alt} loading={index<2?'eager':'lazy'}/><figcaption>{image.caption}</figcaption>
      </figure>)}</div>
      {story.media?.official&&<a className={styles.gallerySource} href={story.media.official} target="_blank" rel="noreferrer">Ver todas as imagens no acervo documental <ExternalLink size={17}/></a>}
    </section>}

    <section className={styles.investigation} id="investigacao">
      <div className={styles.investigationTitle}><Microscope/><p className={styles.chapter}>A investigação</p><h2>Fé não precisa de sensacionalismo.</h2></div>
      <div className={styles.investigationCopy}><p>{story.investigation}</p><aside><strong>Como ler este arquivo</strong><p>Os resultados são descritos como aparecem na documentação da exposição. O registro histórico e a interpretação religiosa não substituem a leitura crítica das fontes originais.</p></aside></div>
    </section>

    {story.media?.video&&<section className={styles.videoSection} id="video">
      <div className={styles.videoCopy}>
        <Play/>
        <p className={styles.chapter}>Assista em português</p>
        <h2>Entre no santuário.</h2>
        <p>{story.media.video.description}</p>
        <small>{story.media.video.channel}</small>
        {youtubeUrl&&<a className={styles.youtubeLink} href={youtubeUrl} target="_blank" rel="noreferrer">Assistir diretamente no YouTube <ExternalLink size={17}/></a>}
      </div>
      <div className={styles.videoFrame}>
        <iframe src={`https://www.youtube-nocookie.com/embed/${story.media.video.id}?rel=0`} title={story.media.video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>
      </div>
    </section>}

    <section className={styles.discernment} id="discernimento">
      <div><BookOpen/><p className={styles.chapter}>O discernimento</p><h2>O sinal aponta para Jesus.</h2></div>
      <p>{story.church}</p>
    </section>

    <section className={styles.carlo}>
      <div className={styles.carloGlow} aria-hidden="true"/>
      <div className={styles.carloMonogram}>CA</div>
      <div className={styles.carloCopy}><Heart/><p className={styles.chapter}>A homenagem</p><h2>Carlo tornou a memória uma missão.</h2><p>Ele usou as ferramentas do seu tempo para ajudar outras pessoas a olhar para a Eucaristia. Esta página continua esse gesto: organizar, explicar e conduzir — sem ocupar o lugar do encontro com Jesus.</p><blockquote>“A Eucaristia é a minha estrada para o céu.”</blockquote></div>
    </section>

    <section className={styles.sources} id="fontes">
      <div><p className={styles.chapter}>Fontes e documentos</p><h2>Continue a pesquisa.</h2></div>
      <div className={styles.sourceLinks}>
        {story.media?.official&&<a href={story.media.official} target="_blank" rel="noreferrer"><span>Arquivo documental</span><strong>Registro completo de {story.city}</strong><ExternalLink size={18}/></a>}
        <a href={story.source} target="_blank" rel="noreferrer"><span>Painel original</span><strong>{story.sourceLabel}</strong><ExternalLink size={18}/></a>
        <a href="https://www.carloacutis.com/pt/association/mostra-miracoli-eucaristici" target="_blank" rel="noreferrer"><span>Legado de Carlo</span><strong>Mostra Internacional dos Milagres Eucarísticos</strong><ExternalLink size={18}/></a>
      </div>
      <Link className={styles.returnLink} href="/experiencias/atlas/#atlas-mundial">Explorar outro milagre no atlas</Link>
    </section>
  </main>;
}
