# CLAUDE.md

Portfolio photo statique vanilla. Pas de build, pas de framework, pas de npm.

## Architecture

```
index.html    Home — 7 scènes GSAP, dark #0a0a08
gallery.html  Galerie horizontale, dark #0a0a08, scroll infini wheel→lerp RAF
projet.html   Fiche photo, query param ?i=<index>, dark cinéma
photos.js     Source de données unique chargée en <script> par gallery.html et projet.html
style.css     Styles de index.html uniquement
script.js     JS de index.html uniquement
photos/       33 PNG originaux (DSC06xxx.png) + photos/web/ 33 JPEG optimisés (q85, 2000px max)
```

## Règles clés

**Source de vérité des photos : `photos.js` uniquement.**
Ne jamais mettre de données photo en dur dans le HTML.

**Trois pages, responsabilités séparées — gallery.html est vanilla, pas de GSAP :**

- `index.html` a ses propres `style.css` + `script.js` inline et externes.
- `gallery.html` et `projet.html` ont tout inline (style + script) pour rester autonomes.
- `gallery.html` charge uniquement `photos.js` (aucun GSAP).
- `projet.html` charge `photos.js` + gsap.min.js + ScrollTrigger.min.js.

**Ordre de chargement scripts dans projet.html :**

```html
<script src="photos.js"></script>
<script src="gsap.min.js"></script>
<script src="ScrollTrigger.min.js"></script>
<script>/* code page */</script>
```

**gallery.html (vanilla uniquement) :**

```html
<script src="photos.js"></script>
<script>/* wheel→lerp RAF, scroll infini, FLIP lightbox, effet vitesse EMA */</script>
```

**Palettes :**

| Page | Fond | Usage |
|---|---|---|
| `index.html`, `gallery.html`, `projet.html` | `#0a0a08` | Dark cinéma |

**Dépendances CDN (ne pas changer la version sans tester) :**

- GSAP 3.12.5 + ScrollTrigger : `cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/` — **index.html uniquement**
- Google Fonts : Cormorant Garamond (display, italic) + DM Sans (body)

**`gallery.html` : mécanique scroll**

- Wheel event → accumule dans `target`, lerp vers `current` (ease 0.09) en RAF
- Rail HTML dupliqué (×2) pour boucle infinie — `wrapPos()` modulo normalise la position
- Vélocité EMA (facteur 0.13) expose `--vel` / `--spd` sur `.rail` → skew/scale/blur CSS
- FLIP lightbox : `getBoundingClientRect()` au clic → transform inverse → transition CSS
- Event delegation via `data-idx` sur `.slide__btn` (nécessaire car rail est cloné)

**Navigation entre pages :**

- Clic photo dans `gallery.html` → `projet.html?i=<index>`
- `projet.html` lit `window.PHOTOS[idx]` depuis `photos.js`
- Index hors borne → redirect `gallery.html`

**`projet.html` : clavier**

- `ArrowLeft` / `ArrowRight` → photo précédente / suivante
- `Escape` → ferme overlay Infos **ou** retour `gallery.html`

**`gallery.html` : clavier**

- `ArrowLeft` / `ArrowRight` → `target ±= 0.82 * innerWidth` (pixels)

## Valider un changement

```bash
python3 -m http.server 8080
```

Vérifier :

1. `http://localhost:8080` — scènes scroll, contact, footer
2. `http://localhost:8080/gallery.html` — loader, scroll infini, effet vitesse au scroll, clic → lightbox FLIP, clic "Voir détail" → projet.html
3. `http://localhost:8080/projet.html?i=0` — hero, méta, série, overlay Infos
4. `http://localhost:8080/projet.html?i=32` — dernière photo, footer "Projet suivant" → index 0
5. Console : 0 erreur, 0 image 404

**`prefers-reduced-motion: reduce`** : toutes animations désactivées, contenu toujours visible.

## Ce qu'il ne faut pas casser

- `photos.js` référence `photos/web/*.jpg` (JPEG optimisés). Ne jamais pointer vers les PNG originaux dans `photos/`.
- `photos.js` doit rester un script synchrone (pas de module ES) — chargé sans `type="module"`.
- L'ordre des 33 entrées dans `window.PHOTOS` conditionne les index dans les URL (`?i=`). **Ne pas réordonner** sans régénérer tous les liens existants.
- Les `alt` des images sont utilisés dans les `aria-label` des boutons — ne pas les laisser vides.

## TODO

- `TODO:` Email réel dans `index.html` (actuellement `lucas@exemple.fr`)
- `TODO:` Cible de déploiement — voir `README.md`
- `TODO:` `.gitignore` manquant
- `TODO:` `alt` des 23 photos série `selection` sont génériques (`"Photographie automobile"`)
