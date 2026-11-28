import {h,useState,TD,Y,TARIF,CH,setCH,NIV,JOURS,HEURES,RL,ROLES,BADGE,cl,nm,mt,sl,kid,paid,nt,lg,up,et,T,sel,num,dat,txt,oc,om,oe,L,age,ann,ph,scope,check,calc,appr,done} from '../lib/core.js';
import {P,I,Logo,RS,AVS,St,AN,Brand,EM,Strip,Ava,GRP} from './ui.js';
export function Bell({all,setAll,u}){const [o,setO]=useState(false),ns=all.notifs.filter(n=>n.to==u.role||n.to=='tous'||n.to==u.id),nu=ns.filter(n=>!n.lu).length,mark=ids=>setAll(a=>({...a,notifs:a.notifs.map(n=>ids.includes(n.id)?{...n,lu:true}:n)}));
 return h('div',{style:{position:'relative'}},h('button',{className:'ib','aria-label':'Notifications',onClick:()=>setO(!o)},h(I,{n:'bell'}),nu>0&&h('span',{className:'nb'},nu)),
  o&&h('div',{className:'pn'},h('div',{className:'row',style:{border:0,padding:'0 8px 8px'}},h('b',null,'Notifications'),h('button',{className:'btn g s',onClick:()=>mark(ns.map(n=>n.id))},'Tout marquer lu')),
   ...(ns.length?ns.slice(0,8).map(n=>h('div',{key:n.id,className:'ni'+(n.lu?'':' u'),onClick:()=>mark([n.id])},h('div',null,n.text,h('small',null,n.date)))):[EM])));}
