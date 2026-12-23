# Maths 6e – site de révision

Site statique (GitHub Pages) : menu des chapitres, cours et corrigés, fiches d'exercices, révisions interactives adaptatives.

## Ajouter ou modifier un chapitre
Tout se règle dans `js/config.js` :
- `cours` : lien Drive du cours élève (sans ce lien, le chapitre affiche « Pas encore disponible ») ;
- `corrige`, `supp`, `suppCorr` : PDF placés dans le dossier `pdf/` ;
- `fiches` : liste `[nom, lien Drive]` des fiches d'exercices (jamais les corrigés).

Les questions de révision d'un chapitre sont dans `js/banks/chN.js` (à créer pour un nouveau chapitre et à ajouter dans `index.html`).

## Mise à jour automatique depuis le Drive
1. Sur script.google.com, créer un projet et coller le contenu de `outils/apps-script.gs` (synchronisation Drive et hibou des maths).
2. Déployer → Nouveau déploiement → Application Web ; « Exécuter en tant que : moi » ; « Accès : tout le monde ».
3. Copier l’URL obtenue dans `DRIVE_SYNC_URL` (fichier `js/drive.js`).
Le site lit alors les dossiers « Chapitre N … » : un chapitre dont le dossier contient un cours en PDF devient disponible, et ses fiches d’exercices (sans les corrigés) apparaissent.

## Licence
Contenus sous licence CC BY-NC-ND 4.0 (voir `LICENSE.md`).
