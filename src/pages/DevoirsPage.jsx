import { useState } from 'react';
import { kid, mt, done, et, nt, CH, BADGE } from '../lib/core.js';
import { daysLeft, fmt, rel } from '../lib/dates.js';
import { Crud } from '../components/Crud.js';

const FILTRES = ['Tous', 'À rendre', 'Rendu', 'En retard'];

// Élève / parent : cartes avec consigne + date limite. Enseignant / admin : gestion (CRUD).
export default function DevoirsPage(props) {
  const pr = props.u.role === 'parent' || props.u.role === 'eleve';
  return pr ? <DevoirsEleve {...props} /> : <Crud name="devoirs" {...props} />;
}

function DevoirsEleve({ all, setAll, say, u }) {
  const [f, setF] = useState('Tous');
  const k = kid(all);
  const list = all.devoirs
    .filter(d => k && d.classe == k.classe)
    .map(d => {
      const dn = done(all, d.id), n = daysLeft(d.remise);
      return { ...d, dn, n, s: dn ? 'Rendu' : n < 0 ? 'En retard' : 'À rendre' };
    })
    .sort((a, b) => a.remise.localeCompare(b.remise))
    .filter(d => f === 'Tous' || d.s === f);

  const deposer = d => {
    et(setAll, 'rendu', CH + ':' + d.id, true);
    setAll(a => nt(a, 'enseignant', 'Un élève a déposé : ' + d.titre));
    say('Travail déposé avec succès');
  };
  const vu = d => et(setAll, 'vu', CH + ':' + d.id, !done(all, d.id, 'vu'));

  return (
    <div>
      <div className="top">
        <h2>Devoirs à faire ({list.length})</h2>
        <div className="filters">
          {FILTRES.map(x => <button key={x} className={'btn s' + (f === x ? '' : ' g')} onClick={() => setF(x)}>{x}</button>)}
        </div>
      </div>
      {list.length ? (
        <div className="wg">
          {list.map(d => (
            <div className="card" key={d.id}>
              <div className="row" style={{ border: 0, padding: 0 }}>
                <b>{mt(all, d.matiere)}</b>
                <span className={'badge ' + BADGE[d.s]}>{d.s}</span>
              </div>
              <h3 style={{ margin: '8px 0' }}>{d.titre}</h3>
              <div className="consigne"><b>Consigne :</b> {d.desc}</div>
              <div className="row">
                <span>📅 Date limite : <b>{fmt(d.remise)}</b></span>
                <span className={'badge ' + (d.dn ? 'ok' : d.n < 0 ? 'no' : d.n <= 2 ? 'wa' : '')}>{d.dn ? 'Terminé' : rel(d.n)}</span>
              </div>
              {u.role === 'eleve' && d.n >= 0 && (
                <button className="btn" style={{ marginTop: 10 }} onClick={() => deposer(d)}>
                  {d.dn ? 'Remplacer le dépôt' : 'Déposer mon travail'}
                </button>
              )}
              {u.role === 'parent' && (
                <button className="btn g" style={{ marginTop: 10 }} onClick={() => vu(d)}>
                  {done(all, d.id, 'vu') ? '✓ Vu' : 'Marquer comme vu'}
                </button>
              )}
            </div>
          ))}
        </div>
      ) : <div className="card"><div className="empty">Aucun devoir dans cette catégorie</div></div>}
    </div>
  );
}
