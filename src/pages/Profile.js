import {h,useState,TD,Y,TARIF,CH,setCH,NIV,JOURS,HEURES,RL,ROLES,BADGE,cl,nm,mt,sl,kid,paid,nt,lg,up,et,T,sel,num,dat,txt,oc,om,oe,L,age,ann,ph,scope,check,calc,appr,done} from '../lib/core.js';
import {P,I,Logo,RS,AVS,St,AN,Brand,EM,Strip,Ava,GRP} from '../components/ui.js';
import {E,NOT,V,MENU,RW,PEERS,TYPES_EV} from '../data/entities.js';
export function Profile({all,setAll,u,setU,say}){
 const c=all.comptes.find(x=>x.id==u.id)||u,[f,setF]=useState({prenom:u.prenom,nom:u.nom,tel:u.tel||'',emo:u.emo||'',cur:'',np:'',cp:''}),[er,setEr]=useState({});
 const set=k=>x=>setF({...f,[k]:x.target.value}),F=(k,l,t)=>h('div',{key:k},h('label',null,l),h('input',{type:t||'text',value:f[k],className:er[k]?'bad':'',onChange:set(k)}),er[k]&&h('div',{className:'err',role:'alert'},er[k]));
 const save=()=>{const x={},re=T().re;if(!re.test(f.prenom.trim()))x.prenom='Lettres uniquement, 2 caractères minimum';if(!re.test(f.nom.trim()))x.nom='Lettres uniquement, 2 caractères minimum';if(!/^[2459]\d{7}$/.test(f.tel))x.tel='8 chiffres (ex. 22123456)';
  if(f.np||f.cur||f.cp){if(f.cur!=c.pw)x.cur='Mot de passe actuel incorrect';if(!/^(?=.*[A-Za-z])(?=.*\d).{8,40}$/.test(f.np))x.np='8 caractères minimum avec lettres et chiffres';if(f.np!=f.cp)x.cp='Les mots de passe ne correspondent pas'}
  setEr(x);if(Object.keys(x).length)return say('Corrigez les champs en rouge.',1);
  const pt={prenom:f.prenom.trim(),nom:f.nom.trim(),tel:f.tel,emo:f.emo,...(f.np?{pw:f.np}:{})};up(setAll,'comptes',u.id,pt);setAll(a=>lg(a,u.label+' a mis à jour son profil'));
  setU({...u,...pt,label:pt.prenom+' '+pt.nom,av:(pt.prenom[0]+pt.nom[0]).toUpperCase()});setF({...f,cur:'',np:'',cp:''});say('Profil mis à jour')};
 return h('div',null,h('div',{className:'banner'},h('div',null,h('h1',null,'Mon profil'),h('p',null,'Modifiez vos informations personnelles et votre mot de passe.'),h('span',{className:'chip'},u.email),h('span',{className:'chip'},u.rl)),h('div',{className:'art'},h(St,{e:f.emo||'🦁',c:'fl'}))),
  h('div',{className:'wg'},h('div',{className:'card'},h('h3',null,'Informations personnelles'),F('prenom','Prénom'),F('nom','Nom'),F('tel','Téléphone'),h('label',null,'Mon autocollant'),h('div',{className:'pick'},...AVS.map(a=>h('button',{key:a,type:'button','aria-label':'Choisir '+a,className:'stk sm'+(f.emo==a?' sel':''),onClick:()=>setF({...f,emo:a})},a)))),
   h('div',{className:'card'},h('h3',null,'Changer le mot de passe'),h('p',{className:'mut',style:{marginTop:0}},'Laissez vide pour le conserver.'),F('cur','Mot de passe actuel','password'),F('np','Nouveau mot de passe','password'),F('cp','Confirmer le nouveau mot de passe','password'))),
  h('button',{className:'btn',style:{marginTop:18},onClick:save},'Enregistrer mon profil'));
}
