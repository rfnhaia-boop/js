import {places} from './content';

export const miracleMedia:Record<string,{
  hero?:string;
  gallery?:{src:string;alt:string;caption:string}[];
  video?:{id:string;title:string;channel:string;description:string};
  official?:string;
}>={
  lanciano:{
    hero:'https://miracolieucaristici.com/_extracted_materials/en/11_ITALY/Lanciano_1/images/img_p1_03_xref14_466x677.jpeg',
    gallery:[
      {src:'https://miracolieucaristici.com/_extracted_materials/en/11_ITALY/Lanciano_1/images/img_p1_03_xref14_466x677.jpeg',alt:'Relicário do Milagre Eucarístico de Lanciano',caption:'O relicário preservado no Santuário de São Francisco, em Lanciano.'},
      {src:'https://miracolieucaristici.com/_extracted_materials/en/11_ITALY/Lanciano_1/images/img_p1_02_xref13_475x761.jpeg',alt:'Inscrição histórica sobre o Milagre de Lanciano',caption:'Inscrição histórica que conserva o relato transmitido pelo santuário.'},
      {src:'https://miracolieucaristici.com/_extracted_materials/en/11_ITALY/Lanciano_2/images/img_p1_18_xref29_487x678.jpeg',alt:'Igreja de São Francisco em Lanciano',caption:'A Igreja de São Francisco foi construída sobre o lugar associado ao acontecimento.'},
      {src:'https://miracolieucaristici.com/_extracted_materials/en/11_ITALY/Lanciano_2/images/img_p1_07_xref18_464x706.jpeg',alt:'São João Paulo II diante das relíquias em Lanciano',caption:'Karol Wojtyła, futuro São João Paulo II, em visita às relíquias.'}
    ],
    video:{id:'xWmx-DYuJhQ',title:'Conheça mais sobre o Milagre Eucarístico de Lanciano',channel:'Canção Nova Play',description:'Reportagem gravada em Lanciano que apresenta o santuário, o relato histórico e a veneração das relíquias.'},
    official:'https://miracolieucaristici.com/miracles/en/lanciano'
  }
};

export const miracleStories=places.map(place=>({...place,media:miracleMedia[place.id]}));
export type MiracleStory=(typeof miracleStories)[number];
