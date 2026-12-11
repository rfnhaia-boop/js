import type {Metadata} from 'next';
import Rosary from '@/components/Rosary';
export const metadata:Metadata={title:'Rezar o terço',description:'Terço Mariano, da Misericórdia e de São Miguel com orações completas, mistérios e contas interativas. Reze no seu ritmo.'};
export default function RosaryPage(){return <Rosary/>}
