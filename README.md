# École Chourouk · مدرسة الشروق

Application web de gestion d'école primaire (React + Vite).

## Lancer le projet
```
npm install
npm run dev        # http://localhost:5173
npm run build      # version de production dans /dist
```

## Comptes de démonstration
| Rôle | E-mail | Mot de passe |
|---|---|---|
| Administrateur | admin@ecole-chourouk.tn | Chourouk@2026! |
| Enseignant | prof@ecole-chourouk.tn | Prof@2026! |
| Parent | parent@ecole-chourouk.tn | Parent@2026! |
| Élève | eleve@ecole-chourouk.tn | Eleve@2026! |
| Comptable | comptable@ecole-chourouk.tn | Compta@2026! |

## Structure
```
src/
  main.jsx, App.jsx        point d'entrée et navigation
  styles.css               tout le CSS
  lib/core.js              constantes, helpers, validation, calculs
  lib/dates.js             fonctions de dates (jours restants, formats)
  data/seed.js             données de démonstration
  data/entities.js         tables (champs, colonnes, droits, menus)
  components/              ui, Crud (tableau + formulaire), Login, Bell, Upcoming
  pages/                   Dashboard, Messenger, Profile, Bulletin, Finance, Schedule,
                           DevoirsPage, ControlesPage, CalendarPage
```

## Nouvelles fonctionnalités
- **Devoirs** : l'élève/parent voit la consigne, la date limite, les jours restants, filtre par statut, dépôt du travail. L'enseignant publie et modifie les devoirs.
- **Contrôles surveillés** : date, heure, durée, salle, surveillant, consignes ; détection des conflits de salle/surveillant.
- **Calendrier scolaire** : vue mensuelle avec événements de l'école, contrôles et dates limites des devoirs ; l'administrateur gère les événements.

Les données sont en mémoire (elles reviennent à l'état initial au rechargement). Les dates des vacances/jours fériés du seed sont indicatives.
