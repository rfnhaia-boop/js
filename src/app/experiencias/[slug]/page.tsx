import Experience from '@/components/Experiences';import {paths} from '@/lib/content';import {notFound} from 'next/navigation';
export function generateStaticParams(){return paths.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:paths.find(p=>p.slug===slug)?.name||'Jornada'}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;if(!paths.some(p=>p.slug===slug))notFound();return <Experience slug={slug}/>}
