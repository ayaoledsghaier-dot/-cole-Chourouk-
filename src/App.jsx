import { useState, useEffect } from 'react';
import { setCH } from './lib/core.js';
import { seed } from './data/seed.js';
import { V, MENU } from './data/entities.js';
import { I, St, Brand, RS } from './components/ui.js';
import { Login } from './components/Login.js';
import { Bell } from './components/Bell.js';
import { Crud } from './components/Crud.js';
import { Dash } from './pages/Dashboard.js';
import { Profile } from './pages/Profile.js';
import { Messenger } from './pages/Messenger.js';
import { Bulletin } from './pages/Bulletin.js';
import { Impayes, Solde } from './pages/Finance.js';
import { Grid } from './pages/Schedule.js';
import DevoirsPage from './pages/DevoirsPage.jsx';
import ControlesPage from './pages/ControlesPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';

// Local bech tjareb, w ba3ed f Render badlou b lien backend
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:10000";

export default function App() {
  const [u, setU] = useState(false);
  const [all, setAll] = useState(seed);
  const [v, setV] = useState('home');
  const [t, setT] = useState(null);
  const [loading, setLoading] = useState(true);
  const say = (m, e) => { setT({ m, e }); setTimeout(() => setT(null), 3400); };

  // 1. Jib données men Neon 3an tri9 Backend
  useEffect(() => {
    fetch(`${API_URL}/api/data`)
      .then(res => res.json())
      .then(data => {
        // N5altou données Neon m3a seed bech comptes, devoirs, etc maythi3ouch
        setAll(prev => ({
          ...prev,
          ...data,
          // Ken Neon raja3 tableau feragh, n5aliw seed
          classes: data.classes?.length ? data.classes : prev.classes,
          eleves: data.eleves?.length ? data.eleves : prev.eleves,
          matieres: data.matieres?.length ? data.matieres : prev.matieres,
          salles: data.salles?.length ? data.salles : prev.salles,
          paiements: data.paiements?.length ? data.paiements : prev.paiements,
          notes: data.notes?.length ? data.notes : prev.notes,
        }));
        setLoading(false);
      })
      .catch(err => {
        console.log("Backend ma5demch, nsta3mel seed local:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{padding: 40, textAlign: 'center'}}>Chargement Ecole Chourouk...</div>;
  }

  if (!u) {
    return (
      <Login
        comptes={all.comptes}
        ok={a => {
          setCH(a.eleve || 1);
          setV('home');
          setU({ ...a, label: a.prenom + ' ' + a.nom, rl: RS[a.role], av: (a.prenom[0] + a.nom[0]).toUpperCase() });
        }}
      />
    );
  }

  const view = v === 'home' || MENU[u.role].includes(v) ? v : 'home';
  const pr = u.role === 'parent' || u.role === 'eleve';
  const cx = { all, setAll, say, u };

  const pages = {
    home: <Dash all={all} u={u} go={setV} />,
    profil: <Profile {...cx} setU={setU} />,
    messenger: <Messenger key={u.id} {...cx} />,
    impayes: <Impayes {...cx} />,
    bulletin: <Bulletin all={all} />,
    devoirs: <DevoirsPage {...cx} />,
    controles: <ControlesPage {...cx} />,
    calendrier: <CalendarPage {...cx} />,
  };
  const body = pages[view] || (
    <div>
      {view === 'creneaux' && <Grid all={all} u={u} />}
      {view === 'paiements' && pr && <Solde all={all} />}
      <Crud key={view} name={view} {...cx} />
    </div>
  );
  const nav = [['home', 'Tableau de bord', 'home'], ...MENU[u.role].map(k => [k, V[k].label, V[k].ic])];

  return (
    <div className="app">
      <aside>
        <Brand />
        {nav.map(([k, l, i]) => (
          <button key={k} className={'nav' + (view === k ? ' on' : '')} title={l} onClick={() => setV(k)}>
            <I n={i} /><span className="l">{l}</span>
          </button>
        ))}
        <div style={{ marginTop: 'auto', textAlign: 'center', padding: '12px 0' }}><St e="🐘" c="fl sm" /></div>
        <button className="nav" onClick={() => setU(false)}><I n="out" /><span className="l">Déconnexion</span></button>
      </aside>
      <div className="work">
        <div className="bar">
          <h2>{view === 'home' ? 'Tableau de bord' : V[view].label}</h2>
          <div className="right">
            <Bell all={all} setAll={setAll} u={u} />
            <div className="user">
              {u.emo ? <St e={u.emo} c="sm" /> : <span className="av">{u.av}</span>}
              <span>{u.label}<small style={{ display: 'block', color: 'var(--mut)', fontWeight: 600, fontSize: 12 }}>{u.rl}</small></span>
            </div>
          </div>
        </div>
        <main>{body}</main>
      </div>
      {t && <div className={'toast' + (t.e ? ' e' : '')} role="status">{t.m}</div>}
    </div>
  );
}