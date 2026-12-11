export type ParticipantDraft={name:string;email:string;phone:string;city:string;invitationKind:'open'|'personal';invitedName:string;consent:boolean};
export type Member={id:string;name:string;email:string;phone:string;city:string;invitationKind:'open'|'personal';invitedName:string;createdAt:string;checklist:number[]};
export const DRAFT_KEY='js-maranata-registration-v1';
export const SAMPLE_MEMBER:Member={id:'exemplo',name:'Jovem Sarado',email:'jovem@example.com',phone:'',city:'Várzea Paulista',invitationKind:'open',invitedName:'',createdAt:'',checklist:[]};
export const emptyDraft:ParticipantDraft={name:'',email:'',phone:'',city:'',invitationKind:'open',invitedName:'',consent:false};
export const signInPath=(returnTo:string)=>`/signin-with-chatgpt?return_to=${encodeURIComponent(returnTo.startsWith('/')&&!returnTo.startsWith('//')?returnTo:'/minha-area/')}`;
export function invitationPath(member:Pick<Member,'name'|'invitationKind'>){return `/maranata/convite/?nome=${encodeURIComponent(member.name.split(' ')[0])}&origem=${member.invitationKind==='personal'?'pessoal':'aberto'}`;}
