export const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
export const addDays=(n,from=new Date())=>{const d=new Date(from);d.setDate(d.getDate()+n);return iso(d)};
const at=s=>new Date(s+'T00:00:00');
export const daysLeft=s=>Math.round((at(s)-at(iso(new Date())))/864e5);
export const fmt=s=>at(s).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
export const fmtShort=s=>at(s).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});
export const rel=n=>n<0?'En retard de '+(-n)+' j':n===0?'Aujourd’hui':n===1?'Demain':'Dans '+n+' jours';
