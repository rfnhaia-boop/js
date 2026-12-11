import type {Config, Group} from './rosary';
// Public recordings verified against YouTube and publisher listings, November 2026.
export type PrayerRecording={id:string;title:string;channel:string};
const marian:Record<Group,PrayerRecording>={
 gozosos:{id:'57IEMYCJ3N8',title:'Mistérios Gozosos',channel:'Padre Paulo Ricardo'},
 luminosos:{id:'yk6a22O2RXw',title:'Mistérios Luminosos',channel:'Padre Paulo Ricardo'},
 dolorosos:{id:'aBe2FenKacg',title:'Mistérios Dolorosos',channel:'Padre Paulo Ricardo'},
 gloriosos:{id:'BaW18kw0_WA',title:'Mistérios Gloriosos',channel:'Padre Paulo Ricardo'},
};
export function prayerRecording(config:Config):PrayerRecording{
 if(config.mode==='mariano')return marian[config.group];
 if(config.mode==='misericordia')return {id:'XsIK6Xi0Jig',title:'Terço da Misericórdia',channel:'Canção Nova Oficial'};
 return {id:'vjR2H9gPovM',title:'Terço de São Miguel Arcanjo',channel:'Gustavo Moreira'};
}
