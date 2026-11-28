import React,{useState} from 'react';
import {iso} from './dates.js';
export {useState};
export const h=React.createElement,TD=iso(new Date()),Y='2026-2027',TARIF=1200;
// élève/enfant actuellement connecté (mis à jour au login)
export let CH=1;
export const setCH=v=>{CH=v};
export const NIV=['1ère année','2ème année','3ème année','4ème année','5ème année','6ème année'],JOURS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],HEURES=['08h–09h','09h–10h','10h–11h','11h–12h','14h–15h','15h–16h'];
export const RL={admin:'Administration',enseignant:'Enseignants',parent:'Parents',eleve:'Élèves',comptable:'Comptabilité'},ROLES=Object.entries(RL);
export const BADGE={'Justifiée':'ok','En attente':'wa','Non justifiée':'no','Acceptée':'ok','Refusée':'no','Soldé':'ok','Impayé':'no','Rendu':'ok','À rendre':'wa','En retard':'no','Disponible':'ok','Indisponible':'no','À venir':'pri','Aujourd’hui':'wa','Terminé':'ok'};
export const cl=(a,id)=>{const c=a.classes.find(c=>c.id==id);return c?c.niveau+' '+c.section:'—'},nm=(a,id)=>{const e=a.eleves.find(e=>e.id==id);return e?e.nom+' '+e.prenom:'—'},
 mt=(a,id)=>(a.matieres.find(m=>m.id==id)||{}).nom||'—',sl=(a,id)=>(a.salles.find(s=>s.id==id)||{}).nom||'—',kid=a=>a.eleves.find(e=>e.id==CH),
 paid=(a,id)=>a.paiements.filter(p=>p.eleve==id).reduce((s,p)=>s+p.montant,0);
export const nt=(a,to,text)=>({...a,notifs:[{id:Math.random(),to,text,date:TD,lu:false},...a.notifs]}),lg=(a,text)=>({...a,log:[{id:Math.random(),text,date:TD},...a.log].slice(0,30)}),
 up=(set,n,id,pt)=>set(a=>({...a,[n]:a[n].map(r=>r.id==id?{...r,...pt}:r)})),et=(set,k,id,v)=>set(a=>({...a,etat:{...a.etat,[k]:{...a.etat[k],[id]:v}}}));
export const T=()=>({req:1,re:/^[A-Za-zÀ-ÿ\u0600-\u06FF'’ -]{2,40}$/,msg:'Lettres uniquement, 2 caractères minimum'}),
 sel=(k,l,o)=>({k,l,t:'select',o,req:1,msg:'Veuillez choisir'}),num=(k,l,min,max)=>({k,l,t:'number',req:1,min,max,msg:'Entre '+min+' et '+max}),
 dat=(k,l,chk,msg)=>({k,l,t:'date',req:1,msg:msg||'Date requise',chk}),txt=(k,l,re,msg)=>({k,l,req:1,re,msg}),
 oc=a=>a.classes.map(c=>[c.id,c.niveau+' '+c.section]),om=a=>a.matieres.map(m=>[m.id,m.nom]),oe=a=>a.eleves.map(e=>[e.id,e.nom+' '+e.prenom]),L=a=>a.map(x=>[x,x]),
 age=v=>{const a=(Date.now()-new Date(v))/31557600000;return a>=5&&a<=13},ann=(r,u)=>r.pub=='tous'||r.pub==u.role||u.role=='admin';
export const ph=(re,msg)=>({re,msg});
export const scope=(n,r,a,u)=>{if(u.role!='parent'&&u.role!='eleve')return true;const k=kid(a);if(r.eleve!==undefined)return r.eleve==CH;if(n=='devoirs'||n=='creneaux'||n=='controles')return k&&r.classe==k.classe;return true};
export const check=(f,v)=>{v=(v??'')+'';if(!v.trim())return f.req?'Champ obligatoire':'';if(f.re&&!f.re.test(v.trim()))return f.msg;if(f.t=='number'&&(isNaN(v)||+v<f.min||+v>f.max))return f.msg;if(f.chk&&!f.chk(v))return f.msg;return''};
export const calc=a=>{const ns=a.notes.filter(n=>n.eleve==CH),rows=a.matieres.map(m=>{const x=ns.filter(n=>n.matiere==m.id);return x.length?{m,moy:x.reduce((s,n)=>s+n.note,0)/x.length,comm:x.map(n=>n.comm).filter(Boolean).join(' · ')}:null}).filter(Boolean),tc=rows.reduce((s,r)=>s+r.m.coef,0);return{rows,g:tc?rows.reduce((s,r)=>s+r.moy*r.m.coef,0)/tc:null}};
export const appr=g=>g>=16?'Excellent':g>=14?'Très bien':g>=12?'Bien':g>=10?'Assez bien':'À encourager';
export const done=(a,id,k='rendu')=>!!a.etat[k][CH+':'+id];
