# Maths 6e – site de révision

Site statique (GitHub Pages) : menu des chapitres, cours et corrigés, fiches d'exercices, révisions interactives adaptatives.

## Ajouter ou modifier un chapitre
Tout se règle dans `js/config.js` :
- `cours` : lien Drive du cours élève (sans ce lien, le chapitre affiche « Pas encore disponible ») ;
- `corrige`, `supp`, `suppCorr` : PDF placés dans le dossier `pdf/` ;
- `fiches` : liste `[nom, lien Drive]` des fiches d'exercices (jamais les corrigés).

Les questions de révision d'un chapitre sont dans `js/banks/chN.js` (à créer pour un nouveau chapitre et à ajouter dans `index.html`).
