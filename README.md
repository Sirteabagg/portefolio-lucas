# Lucas — Portfolio Photographique Automobile

Site portfolio statique. Trois pages HTML, aucun outil de build.

## Stack

| Composant | Choix |
|---|---|
| HTML/CSS/JS | Vanilla, pas de framework |
| Animations | GSAP 3.12.5 + ScrollTrigger (CDN Cloudflare) |
| Typographie | Cormorant Garamond + DM Sans (Google Fonts CDN) |
| Photos | 33 PNG dans `photos/` |
| Build | Aucun |
| Dépendances npm | Aucune |

## Lancer en local

Requiert un serveur HTTP (pas `file://` — les scripts JS en `src` externe nécessitent CORS).

```bash
cd site-portefolio
python3 -m http.server 8080
# → http://localhost:8080
```

N'importe quel serveur statique convient (`npx serve`, `php -S`, Caddy, Nginx…).

## Structure du projet

```
index.html      Page d'accueil — 7 scènes scroll-animées (dark #0a0a08)
gallery.html    Galerie horizontale éditoriale (fond blanc #f2efe8)
projet.html     Fiche photo individuelle (dark cinéma)
photos.js       Source de données unique — photos + séries (voir ci-dessous)
style.css       Styles de index.html uniquement
script.js       JS de index.html (GSAP ScrollTrigger)
photos/         33 fichiers PNG (DSC06xxx.png)
```

## Navigation entre pages

```
index.html  ──→  gallery.html  ──→  projet.html?i=<index>
                                         ↑
                                    navigation prev/next
```

## Ajouter ou mettre à jour une photo

**Seul fichier à modifier : `photos.js`.**

Chaque entrée du tableau `window.PHOTOS` :

```js
{
  src:    'photos/DSC06820.png',   // chemin relatif
  alt:    'Description accessible',
  title:  'GT3 — I',              // null si sujet non identifié → affiche N°<ref>
  ref:    '06820',                 // extrait du nom de fichier
  series: 'gt3',                   // clé de window.SERIES
}
```

Séries disponibles : `sl` · `rassemblement` · `gt3` · `selection`.

Pour créer une nouvelle série, ajouter une entrée dans `window.SERIES` (même fichier) avec les champs `name`, `cadre`, `lieu`, `annee`, `roles`, `desc`.

## Personnaliser le contenu éditorial

Dans `photos.js` :

- `window.SERIES[key].desc` — paragraphe éditorial affiché sur `projet.html`
- `window.PHOTOS[n].alt` — texte alternatif accessible (important pour les 23 photos "sélection")
- `window.PHOTOS[n].title` — titre affiché dans la galerie et sur la fiche

Dans `index.html` :

- Email de contact : `<a href="mailto:lucas@exemple.fr">` — à remplacer
- Année copyright : `© 2024` — à mettre à jour

## TODO

- `TODO:` Documenter la cible de déploiement (Netlify ? GitHub Pages ? hébergement FTP ?)
- `TODO:` Remplacer `lucas@exemple.fr` par l'email réel
- `TODO:` Renseigner les `alt` des 23 photos de la série `selection`
- `TODO:` Ajouter `.gitignore` (au minimum `.DS_Store`)
