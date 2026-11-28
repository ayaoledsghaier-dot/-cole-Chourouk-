import { useState } from 'react';
import { TD, kid, mt, sl } from '../lib/core.js';
import { fmt } from '../lib/dates.js';
import { Crud } from '../components/Crud.js';

const COL = { Rentrée: '#16a34a', Vacances: '#0ea5e9', 'Jour férié': '#f59e0b', Réunion: '#14b8a6', Examen: '#dc2626', Sortie: '#ec4899', Autre: '#64748b' };
const CT = '#e11d48', DV = '#8b5cf6';
const JR = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

export default function CalendarPage({ all, setAll, say, u }) {
  const now = new Date();
  const [m, setM] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const [sel, setSel] = useState(TD);
  const pr = u.role === 'parent' || u.role === 'eleve';
  const acad = u.role !== 'comptable';
  const k = kid(all);
  const mine = c => !pr || (k && c.classe == k.classe);

  const nb = new Date(m.y, m.m + 1, 0).getDate();
  const blanks = (new Date(m.y, m.m, 1).getDay() + 6) % 7;
  const key = d => m.y + '-' + String(m.m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  const first = key(1);

  // tous les éléments d'une date (st = premier jour affiché pour un événement sur plusieurs jours)
  const itemsOf = date => [
    ...all.evenements.filter(e => e.debut <= date && date <= e.fin).map(e => ({
      t: e.titre, c: COL[e.type] || COL.Autre, st: date === e.debut || date === first,
      s: e.type + (e.debut !== e.fin ? ' · jusqu’au ' + e.fin.split('-').reverse().join('/') : '') + (e.note ? ' · ' + e.note : ''),
    })),
    ...(acad ? all.controles.filter(c => mine(c) && c.date === date).map(c => ({
      t: c.titre, c: CT, st: true, s: 'Contrôle surveillé · ' + c.heure + ' · ' + sl(all, c.salle) })) : []),
    ...(acad ? all.devoirs.filter(d => mine(d) && d.remise === date).map(d => ({
      t: d.titre, c: DV, st: true, s: 'Date limite du devoir · ' + mt(all, d.matiere) })) : []),
  ];

  const go = n => { const d = new Date(m.y, m.m + n, 1); setM({ y: d.getFullYear(), m: d.getMonth() }); };
  const monthList = Array.from({ length: nb }, (_, i) => key(i + 1))
    .flatMap(d => itemsOf(d).filter(x => x.st).map(x => ({ ...x, d })));
  const dayItems = itemsOf(sel);

  return (
    <div>
      <div className="wg">
        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div className="mhead">
            <button className="btn g s" onClick={() => go(-1)} aria-label="Mois précédent">←</button>
            <h3>{new Date(m.y, m.m, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</h3>
            <button className="btn g s" onClick={() => { setM({ y: now.getFullYear(), m: now.getMonth() }); setSel(TD); }}>Aujourd’hui</button>
            <button className="btn g s" onClick={() => go(1)} aria-label="Mois suivant">→</button>
          </div>
          <div className="mcal">
            {JR.map(j => <div className="dh" key={j}>{j}</div>)}
            {Array.from({ length: blanks }, (_, i) => <span className="mblank" key={'b' + i} />)}
            {Array.from({ length: nb }, (_, i) => {
              const d = key(i + 1), its = itemsOf(d);
              return (
                <button key={d} className={'mday' + (d === TD ? ' td' : '') + (d === sel ? ' sel' : '')} onClick={() => setSel(d)}>
                  {i + 1}
                  <span className="dots">{its.slice(0, 4).map((x, j) => <i key={j} style={{ background: x.c }} />)}</span>
                </button>
              );
            })}
          </div>
          <div className="legend">
            {Object.entries(COL).map(([t, c]) => <span key={t}><i style={{ background: c }} />{t}</span>)}
            {acad && <><span><i style={{ background: CT }} />Contrôle surveillé</span><span><i style={{ background: DV }} />Date limite devoir</span></>}
          </div>
        </div>

        <div className="card">
          <h3 style={{ textTransform: 'capitalize' }}>{fmt(sel)}</h3>
          {dayItems.length ? dayItems.map((x, i) => (
            <div className="row" key={i}><span><b>{x.t}</b><br /><small className="mut">{x.s}</small></span><i style={{ width: 12, height: 12, borderRadius: '50%', background: x.c, flex: 'none' }} /></div>
          )) : <div className="empty">Rien de prévu ce jour-là</div>}
        </div>

        <div className="card">
          <h3>Ce mois-ci ({monthList.length})</h3>
          {monthList.length ? monthList.map((x, i) => (
            <div className="row" key={i}>
              <span><b>{x.t}</b><br /><small className="mut">{x.s}</small></span>
              <span className="badge" style={{ background: x.c + '22', color: x.c }}>{x.d.slice(8)}/{x.d.slice(5, 7)}</span>
            </div>
          )) : <div className="empty">Aucun événement ce mois-ci</div>}
        </div>
      </div>

      {u.role === 'admin' && (
        <div style={{ marginTop: 22 }}>
          <Crud name="evenements" all={all} setAll={setAll} say={say} u={u} />
        </div>
      )}
    </div>
  );
}
