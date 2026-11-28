import {h,useState,TD,Y,TARIF,CH,setCH,NIV,JOURS,HEURES,RL,ROLES,BADGE,cl,nm,mt,sl,kid,paid,nt,lg,up,et,T,sel,num,dat,txt,oc,om,oe,L,age,ann,ph,scope,check,calc,appr,done} from '../lib/core.js';
import {P,I,Logo,RS,AVS,St,AN,Brand,EM,Strip,Ava,GRP} from '../components/ui.js';
import {E,NOT,V,MENU,RW,PEERS,TYPES_EV} from '../data/entities.js';
export function Bulletin({all}){const k=kid(all),{rows,g}=calc(all);
 return h('div',{className:'card'},h('div',{className:'top'},h(Brand),h('button',{className:'btn noprint',style:{marginLeft:'auto'},onClick:()=>window.print()},h(I,{n:'file',s:16}),'Imprimer / PDF')),
  h('h2',null,'Bulletin scolaire · '+Y),h('p',{className:'mut'},k.prenom+' '+k.nom+' · '+cl(all,k.classe)),
  rows.length?h('table',null,h('thead',null,h('tr',null,...['Matière','Coef.','Moyenne','Appréciation'].map(x=>h('th',{key:x},x)))),h('tbody',null,...rows.map(r=>h('tr',{key:r.m.id},h('td',null,r.m.nom),h('td',null,r.m.coef),h('td',null,r.moy.toFixed(2)),h('td',null,appr(r.moy)+(r.comm?' · '+r.comm:'')))))):EM,
  g!=null&&h('div',{className:'row',style:{marginTop:14}},h('span',null,'Moyenne générale (coefficients appliqués)'),h('span',null,h('span',{className:'big'},g.toFixed(2)),' / 20 · '+appr(g))));}
