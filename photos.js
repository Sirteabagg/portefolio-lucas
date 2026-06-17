/* ══════════════════════════════════════════════════════════
   photos.js — source de données commune
   Chargé par gallery.html ET projet.html via <script src="photos.js">

   ⚠️  PERSONNALISER : les champs `name`, `cadre`, `lieu`, `annee`,
       `desc` de chaque projet (tous marqués TODO ci-dessous).
══════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────
   SÉRIES — 1 projet = 1 série
   Structure identique à l'originale : {name, cadre, lieu, annee, roles, desc}
───────────────────────────────────────────────────────── */
window.SERIES = {

  projet1: {
    name:  'Projet 1',           /* TODO: nom réel du projet */
    cadre: 'À compléter',        /* TODO */
    lieu:  'À compléter',        /* TODO */
    annee: '2026',               /* TODO */
    roles: ['Photographie'],     /* TODO: adapter les rôles */
    desc:  'Description à compléter.', /* TODO */
    edits: [
      "photos/projet1/edits/Capture%20d'%C3%A9cran%202026-06-17%20120003.png",
      "photos/projet1/edits/Capture%20d'%C3%A9cran%202026-06-17%20120045.png",
    ],
  },

  projet2: {
    name:  'Projet 2',           /* TODO */
    cadre: 'À compléter',        /* TODO */
    lieu:  'À compléter',        /* TODO */
    annee: '2026',               /* TODO */
    roles: ['Photographie'],     /* TODO */
    desc:  'Description à compléter.', /* TODO */
    edits: [
      'photos/projet2/edits/DSC08736.jpg',
      'photos/projet2/edits/DSC08774.jpg',
    ],
  },

  projet3: {
    name:  'Projet 3',           /* TODO */
    cadre: 'À compléter',        /* TODO */
    lieu:  'À compléter',        /* TODO */
    annee: '2026',               /* TODO */
    roles: ['Photographie'],     /* TODO */
    desc:  'Description à compléter.', /* TODO */
    edits: [
      "photos/projet3/edits/Capture%20d'%C3%A9cran%202026-06-17%20115805.png",
      "photos/projet3/edits/Capture%20d'%C3%A9cran%202026-06-17%20115917.png",
    ],
  },

};

/* ─────────────────────────────────────────────────────────
   PHOTOS — 1 entrée par image photo_caroussel
   Champs :
     src    → chemin relatif (noms de fichiers encodés URL)
     alt    → description accessible (aria-label des boutons)
     title  → titre affiché (non null = apparaît en vue List)
     ref    → référence courte affichée au survol (N°<ref>)
     series → clé de window.SERIES

   Pour ajouter des images à un projet : ajouter des entrées
   avec le même `series` — elles s'affichent automatiquement
   dans le slider, la vue List et la section Série de projet.html.
───────────────────────────────────────────────────────── */
window.PHOTOS = [

  {
    src:    "photos/projet1/photo_caroussel/Capture%20d'%C3%A9cran%202026-06-17%20114613.png",
    alt:    'Projet 1 — aperçu',
    title:  'Projet 1',   /* TODO: titre réel */
    ref:    'P1',
    series: 'projet1',
    video:  "photos/projet1/videos/Maison%20Gloria%20-%20Cocktail%20r%C3%A9veillon%20-%20HD.mp4",
  },

  {
    src:    "photos/projet2/photo_caroussel/Capture%20d'%C3%A9cran%202026-06-17%20115123.png",
    alt:    'Projet 2 — aperçu',
    title:  'Projet 2',   /* TODO: titre réel */
    ref:    'P2',
    series: 'projet2',
    video:  "photos/projet2/videos/S%C3%A9quence%2001_4.mp4",
  },

  {
    src:    "photos/projet3/photo_caroussel/Capture%20d'%C3%A9cran%202026-06-17%20115714.png",
    alt:    'Projet 3 — aperçu',
    title:  'Projet 3',   /* TODO: titre réel */
    ref:    'P3',
    series: 'projet3',
    video:  "photos/projet3/videos/DANIEL%20RATAJCZAK%20VF%202026.mp4",
  },

];
