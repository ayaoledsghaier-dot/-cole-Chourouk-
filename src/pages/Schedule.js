import {h,useState,TD,Y,TARIF,CH,setCH,NIV,JOURS,HEURES,RL,ROLES,BADGE,cl,nm,mt,sl,kid,paid,nt,lg,up,et,T,sel,num,dat,txt,oc,om,oe,L,age,ann,ph,scope,check,calc,appr,done} from '../lib/core.js';
import {P,I,Logo,RS,AVS,St,AN,Brand,EM,Strip,Ava,GRP} from '../components/ui.js';
import {E,NOT,V,MENU,RW,PEERS,TYPES_EV} from '../data/entities.js';
export function Grid({all,u}){const pr=u.role=='parent'||u.role=='eleve',k=kid(all),cs=all.creneaux.filter(c=>!pr||(k&&c.classe==k.classe));
 return h('div',{className:'card',style:{marginBottom:18}},h('h3',null,'Semaine type'),h('table',{className:'gt'},h('thead',null,h('tr',null,h('th'),...JOURS.map(j=>h('th',{key:j},j)))),
  h('tbody',null,...HEURES.map(hr=>h('tr',{key:hr},h('th',null,hr),...JOURS.map(j=>{const c=cs.find(x=>x.jour==j&&x.heure==hr);return h('td',{key:j},c&&h('div',{className:'cell'},h('b',null,mt(all,c.matiere)),h('br'),sl(all,c.salle)+' · '+c.prof))}))))));}
