import {h,useState,TD,Y,TARIF,CH,setCH,NIV,JOURS,HEURES,RL,ROLES,BADGE,cl,nm,mt,sl,kid,paid,nt,lg,up,et,T,sel,num,dat,txt,oc,om,oe,L,age,ann,ph,scope,check,calc,appr,done} from '../lib/core.js';
import {P,I,Logo,RS,AVS,St,AN,Brand,EM,Strip,Ava,GRP} from './ui.js';
import {E,NOT,V,MENU,RW,PEERS,TYPES_EV} from '../data/entities.js';
export const Field=({f,all,v,e,on})=>h('div',null,h('label',null,f.l),f.t=='select'?h('select',{value:v||'',className:e?'bad':'',onChange:x=>on(x.target.value)},h('option',{value:''},'— Choisir —'),...f.o(all).map(([a,b])=>h('option',{key:a,value:a},b)))
 :h('input',{type:f.t||'text',value:v||'',className:e?'bad':'',onChange:x=>on(x.target.value)}),e&&h('div',{className:'err',role:'alert'},e));
export function Crud({name,all,setAll,say,u}){
 const c=E[name],rw=RW[u.role]=='*'||RW[u.role].includes(name),ed=rw&&!c.immut,[f,setF]=useState(null),[er,setEr]=useState({}),[del,setDel]=useState(null),[q,setQ]=useState('');
 const save=()=>{const x={};c.fields.forEach(p=>{const m=check(p,f[p.k]);if(m)x[p.k]=m});setEr(x);if(Object.keys(x).length)return say('Corrigez les champs en rouge.',1);
  const rec={...f};c.fields.forEach(p=>{if(p.t=='number')rec[p.k]=+rec[p.k]});if(name=='annonces')rec.date=TD;if(name=='inscriptions'&&!rec.id)rec.statut='En attente';
  const vm=c.valid&&c.valid(rec,all);if(vm)return say(vm,1);
  setAll(a=>{let s={...a,[name]:rec.id?a[name].map(r=>r.id==rec.id?rec:r):[...a[name],{...rec,id:Date.now()}]};s=lg(s,u.label+(rec.id?' a modifié ':' a ajouté ')+c.one);
   if(name=='inscriptions'&&!rec.id)s=nt(s,'admin','Nouvelle pré-inscription : '+rec.prenom+' '+rec.nom);if(!rec.id&&NOT[name])NOT[name][0].forEach(t=>s=nt(s,t,NOT[name][1]));return s});
  say(name=='paiements'&&!rec.id?'Paiement enregistré · solde mis à jour · reçu PDF généré · parent notifié':'Enregistré avec succès');setF(null)};
 const rm=r=>{const m=c.canDel(r,all,u);if(m){setDel(null);return say(m,1)}setAll(a=>lg({...a,[name]:a[name].filter(x=>x.id!=r.id)},u.label+' a supprimé '+c.one));setDel(null);say('Supprimé')};
 const rows=all[name].filter(r=>(!c.filter||c.filter(r,u))&&scope(name,r,all,u)).filter(r=>c.cols(r,all).join(' ').toLowerCase().includes(q.toLowerCase())),hasA=ed||(c.act&&rows.some(r=>c.act.some(a=>a.show(r,u,all))));
 return h('div',null,h('div',{className:'top'},h('h2',null,c.label+' ('+rows.length+')'),h('input',{className:'search',placeholder:'Rechercher…','aria-label':'Rechercher',value:q,onChange:x=>setQ(x.target.value)}),
  rw?h('button',{className:'btn',onClick:()=>{setEr({});setF(name=='classes'?{annee:Y}:{})}},h(I,{n:'plus',s:16}),'Ajouter '+c.one):h('span',{className:'badge'},'Lecture seule')),
  f&&h('div',{className:'card',style:{marginBottom:16}},h('div',{className:'form'},...c.fields.map(p=>h(Field,{key:p.k,f:p,all,v:f[p.k],e:er[p.k],on:v=>setF({...f,[p.k]:v})}))),h('button',{className:'btn',onClick:save},c.immut?'Publier':f.id?'Modifier':'Enregistrer'),' ',h('button',{className:'btn g',onClick:()=>setF(null)},'Annuler')),
  h('div',{className:'card'},rows.length?h('table',null,h('thead',null,h('tr',null,...c.head.map(x=>h('th',{key:x},x)),hasA&&h('th'))),
   h('tbody',null,...rows.map(r=>h('tr',{key:r.id},...c.cols(r,all).map((x,i)=>h('td',{key:i},BADGE[x]?h('span',{className:'badge '+BADGE[x]},x):x)),hasA&&h('td',{style:{textAlign:'right',whiteSpace:'nowrap'}},
    ...(c.act||[]).filter(a=>a.show(r,u,all)).map(a=>h('button',{key:'a'+a.l,className:'btn s',style:{marginRight:6},onClick:()=>a.fn(r,{all,setAll,say,u})},typeof a.l=='function'?a.l(r,all):a.l)),
    ed&&h('button',{className:'btn g s',onClick:()=>{setEr({});setF(r)}},'Modifier'),' ',ed&&(del==r.id?h('button',{className:'btn r s',onClick:()=>rm(r)},'Confirmer ?'):h('button',{className:'btn g s',onClick:()=>setDel(r.id)},'Supprimer')))))))
   :h('div',{className:'empty'},'Aucun résultat')));
}
