import { TD, kid, mt, done } from '../lib/core.js';
import { daysLeft, rel } from '../lib/dates.js';

// Carte "À venir" du tableau de bord : devoirs, contrôles et événements les plus proches
export default function Upcoming({ all, u, go }) {
  const pr = u.role === 'parent' || u.role === 'eleve';
  const acad = u.role !== 'comptable';
  const k = kid(all);
  const mine = c => !pr || (k && c.classe == k.classe);
  const items = [
    ...(acad ? all.devoirs.filter(d => mine(d) && d.remise >= TD && !done(all, d.id))
      .map(d => ({ date: d.remise, t: d.titre, s: 'Devoir · ' + mt(all, d.matiere), v: 'devoirs', c: '#8b5cf6' })) : []),
    ...(acad ? all.controles.filter(c => mine(c) && c.date >= TD)
      .map(c => ({ date: c.date, t: c.titre, s: 'Contrôle surveillé · ' + c.heure, v: 'controles', c: '#e11d48' })) : []),
    ...all.evenements.filter(e => e.fin >= TD)
      .map(e => ({ date: e.debut < TD ? TD : e.debut, t: e.titre, s: e.type, v: 'calendrier', c: '#0ea5e9' })),
  ].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);

  return (
    <div className="card">
      <h3>À venir</h3>
      {items.length ? items.map((x, i) => (
        <div className="row" key={i} style={{ cursor: 'pointer' }} onClick={() => go(x.v)}>
          <span><b>{x.t}</b><br /><small className="mut">{x.s}</small></span>
          <span className="badge" style={{ background: x.c + '22', color: x.c }}>{rel(daysLeft(x.date))}</span>
        </div>
      )) : <div className="empty">Rien de prévu</div>}
    </div>
  );
}
