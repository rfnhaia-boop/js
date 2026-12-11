'use client';
import {useState} from 'react';
import Image from 'next/image';
import {Play, X, ExternalLink} from 'lucide-react';
import {prayerRecording, type PrayerRecording} from '@/lib/rosary-videos';
import type {Config} from '@/lib/rosary';

export default function PrayerVideo({config}:{config:Config}){
 const video=prayerRecording(config);
 return <Video key={video.id} video={video}/>;
}
function Video({video}:{video:PrayerRecording}){
 const [playing,setPlaying]=useState(false);
 const [imageFailed,setImageFailed]=useState(false);
 return <section className={`prayer-video${playing?' is-open':''}`} aria-label="Rezar com vídeo">
  <div className="prayer-video-heading"><span>Reze acompanhado</span>{playing&&<button className="text-link" onClick={()=>setPlaying(false)} aria-label="Fechar vídeo e parar reprodução"><X size={15}/>Fechar vídeo</button>}</div>
  {playing?<div className="prayer-player"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0&hl=pt-BR`} title={`${video.title} — ${video.channel}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></div>:<button className="prayer-video-launch" onClick={()=>setPlaying(true)} aria-label={`Dar play: ${video.title}, ${video.channel}`}>
   <span className="prayer-video-thumb">{!imageFailed&&<Image src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" width={160} height={90} onError={()=>setImageFailed(true)}/>}<span className="prayer-video-play"><Play size={19} fill="currentColor"/></span></span>
   <span className="prayer-video-caption"><b>{video.title}</b><small>{video.channel}</small><span>Dar play e rezar junto</span></span>
  </button>}
  {playing&&<div className="prayer-video-meta"><p>{video.channel}. O vídeo tem seu próprio ritmo; as contas avançam quando você confirma.</p><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">Abrir no YouTube<ExternalLink size={14}/></a><small>Se o player não carregar, use o link acima.</small></div>}
 </section>;
}
