import { TD, kid, mt, sl, BADGE } from '../lib/core.js';
import { daysLeft, fmt, rel } from '../lib/dates.js';
import { Crud } from '../components/Crud.js';

// Élève / parent : cartes des contrôles surveillés. Enseignant / admin : gestion (CRUD).
export default function ControlesPage(props) {
  const pr = props.u.role === 'parent' || props.u.role === 'eleve';
  return pr ? <ControlesEleve {...props} /> : <Crud name="controles" {...props} />;
}

function ControlesEleve({ all }) {
  const k = kid(all);
  const list = all.controles
    .filter(c => k && c.classe == k.classe)
    .map(c => {
      const n = daysLeft(c.date);
      return { ...c, n, s: n < 0 ? 'Terminé' : n === 0 ? 'Aujourd’hui' : 'À venir' };
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <div>
      <div className="top"><h2>Contrôles surveillés ({list.filter(c => c.date >= TD).length} à venir)</h2></div>
      {list.length ? (
        <div className="wg">
          {list.map(c => (
            <div className={'card' + (c.n < 0 ? ' dim' : '')} key={c.id}>
              <div className="row" style={{ border: 0, padding: 0 }}>
                <b>{mt(all, c.matiere)}</b>
                <span className={'badge ' + BADGE[c.s]}>{c.n < 0 ? 'Terminé' : rel(c.n)}</span>
              </div>
              <h3 style={{ margin: '8px 0' }}>{c.titre}</h3>
              <div className="info">
                <span>📅 <b>{fmt(c.date)}</b></span>
                <span>🕘 {c.heure} · durée {c.duree} min</span>
                <span>📍 {sl(all, c.salle)}</span>
                <span>👁️ Surveillant : {c.surveillant}</span>
              </div>
              <div className="consigne"><b>Consignes :</b> {c.consignes}</div>
            </div>
          ))}
        </div>
      ) : <div className="card"><div className="empty">Aucun contrôle programmé</div></div>}
    </div>
  );
}
