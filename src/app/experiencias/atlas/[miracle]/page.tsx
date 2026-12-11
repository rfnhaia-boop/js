import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import MiracleStory from '@/components/MiracleStory';
import {miracleStories} from '@/lib/miracles';

export function generateStaticParams(){return miracleStories.map(item=>({miracle:item.id}))}

export async function generateMetadata({params}:{params:Promise<{miracle:string}>}):Promise<Metadata>{
  const {miracle}=await params;
  const story=miracleStories.find(item=>item.id===miracle);
  if(!story)return {title:'Milagre Eucarístico'};
  return {title:`${story.city} — Milagre Eucarístico`,description:`Conheça o relato de ${story.city}, preservado na exposição de São Carlo Acutis.`};
}

export default async function MiraclePage({params}:{params:Promise<{miracle:string}>}){
  const {miracle}=await params;
  const story=miracleStories.find(item=>item.id===miracle);
  if(!story)notFound();
  return <MiracleStory story={story}/>;
}
