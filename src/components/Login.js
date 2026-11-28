import {h,useState,TD,Y,TARIF,CH,setCH,NIV,JOURS,HEURES,RL,ROLES,BADGE,cl,nm,mt,sl,kid,paid,nt,lg,up,et,T,sel,num,dat,txt,oc,om,oe,L,age,ann,ph,scope,check,calc,appr,done} from '../lib/core.js';
import {P,I,Logo,RS,AVS,St,AN,Brand,EM,Strip,Ava,GRP} from './ui.js';
export function Login({ok,comptes}){
 const [v,setV]=useState({email:'',pw:''}),[e,setE]=useState({}),[sh,setSh]=useState(false),[busy,setBusy]=useState(false);
 const go=()=>{const x={};if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.email))x.email='Adresse e‑mail invalide';if(v.pw.length<8)x.pw='8 caractères minimum';setE(x);if(Object.keys(x).length)return;
  setBusy(true);setTimeout(()=>{setBusy(false);const a=comptes.find(c=>c.email.toLowerCase()==v.email.trim().toLowerCase()&&c.pw==v.pw);if(a)ok(a);else setE({form:'Identifiants incorrects. Vérifiez votre e‑mail et votre mot de passe.'})},700)};
 const set=k=>x=>setV({...v,[k]:x.target.value});
 return h('div',{className:'login'},h('section',{className:'hero'},h(Brand,{light:1}),h('h1',null,'Ensemble, faisons briller chaque élève.'),h('p',null,'Une plateforme unique pour l’administration, les enseignants, les parents et les élèves.'),
  h('ul',null,...['Notes, bulletins et absences','Devoirs, emploi du temps et annonces','Paiements, reçus et messagerie instantanée'].map(t=>h('li',{key:t},'✓  '+t))),h('div',{style:{display:'flex',gap:16,flexWrap:'wrap',margin:'6px 0'}},h(St,{e:'🦁',c:'fl'}),h(St,{e:'🐘',c:'fl b'}),h(St,{e:'🦒',c:'fl'}),h(St,{e:'🐵',c:'fl b'})),h('small',null,'© 2026 École Chourouk · Données protégées')),
  h('div',{className:'formside'},h('div',{className:'box'},h('div',{className:'mlogo'},h(Brand)),h('h2',null,'Bon retour 👋'),h('p',{className:'mut',style:{margin:'6px 0 0'}},'Connectez-vous à votre espace personnel.'),
   e.form&&h('div',{className:'alert',role:'alert'},e.form),
   h('label',null,'Adresse e‑mail'),h('input',{type:'email',autoComplete:'username',placeholder:'nom@ecole-chourouk.tn',value:v.email,className:e.email?'bad':'',onChange:set('email')}),e.email&&h('div',{className:'err'},e.email),
   h('label',null,'Mot de passe'),h('div',{className:'pw'},h('input',{type:sh?'text':'password',autoComplete:'current-password',placeholder:'••••••••',value:v.pw,className:e.pw?'bad':'',onChange:set('pw'),onKeyDown:x=>x.key=='Enter'&&go()}),h('button',{type:'button',onClick:()=>setSh(!sh)},sh?'Masquer':'Afficher')),e.pw&&h('div',{className:'err'},e.pw),
   h('button',{className:'btn',disabled:busy,style:{width:'100%',marginTop:22,minHeight:48},onClick:go},busy?'Connexion…':'Se connecter'))));
}
