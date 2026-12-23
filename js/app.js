// ===== Navigation (menu principal, chapitre, carte, exercices, révision) =====
const $ = s => document.querySelector(s);
const THEMES = { nombres: 'Nombres et calculs', geo: 'Espace et géométrie', grandeurs: 'Grandeurs et mesures', donnees: 'Données et hasard' };
const dispo = c => !!c.cours;
const fil = (items) => `<nav class="fil">${items.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`).join(' › ')}</nav>`;
// dernier chapitre ouvert, gardé seulement sur l'appareil
const dernierCh = () => { try { return +localStorage.getItem('dernierCh') || 0; } catch (e) { return 0; } };
function menu() {
  document.title = 'Maths 6e – M. C.';
  const item = c => dispo(c)
    ? `<a class="chap-item th-${c.theme}" href="#/ch/${c.n}"><span class="ci-ico">${ICO.chap(c.n)}</span><span class="ci-txt"><span class="ci-n">Chapitre ${c.n}</span><span class="ci-t">${c.titre}</span><span class="ci-th">${THEMES[c.theme]}</span></span></a>`
    : `<div class="chap-item off th-${c.theme}"><span class="ci-ico">${ICO.chap(c.n)}</span><span class="ci-txt"><span class="ci-n">Chapitre ${c.n}</span><span class="ci-t">${c.titre}</span><span class="ci-th">Pas encore disponible</span></span></div>`;
  let dj = null; try { const d = JSON.parse(localStorage.getItem('auto6e') || '{}'); dj = (d.jour || {})[new Date().toISOString().slice(0, 10)]; } catch (e) {}
  const tri = CHAPITRES.slice().sort((a, b) => a.n - b.n), ouverts = tri.filter(dispo), aVenir = tri.filter(c => !dispo(c)), nb = ouverts.length;
  const der = ouverts.find(c => c.n === dernierCh());
  $('#app').innerHTML = `<section class="hero">
      <div class="hero-txt"><p class="hero-hello">Bienvenue en 6<sup>e</sup> ! 👋</p>
        <h1>Les maths, pas à pas</h1>
        <p>Les <b>cours</b> et leurs corrigés, des <b>exercices corrigés</b>, des <b>révisions en jeu</b>… et un hibou pour t’aider.</p>
        <p class="hero-btns">${der ? `<a class="btn" href="#/ch/${der.n}">▶ Reprendre le ch<span class="gd">apitre</span><span class="pt">.</span> ${der.n}</a>` : '<a class="btn" href="#chapitres">📚 Mes chapitres</a>'} <a class="btn ghost" href="#/automatismes">⚡ ${dj != null ? `Défi du jour : ${dj} / 10 ✔` : 'Le défi du jour'}</a></p></div>
      ${'<svg viewBox="0 0 220 200" class="hero-hibou" aria-hidden="true"><g font-weight="700" font-size="26" fill="#9db7df"><text x="8" y="40">+</text><text x="180" y="52">×</text><text x="12" y="170">÷</text><text x="186" y="168">=</text><text x="40" y="104" font-size="18">3,5</text><text x="160" y="110" font-size="18">½</text></g><ellipse cx="110" cy="118" rx="58" ry="66" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="5"/><path d="M70 74 L60 34 L94 62 M150 74 L160 34 L126 62" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="5" stroke-linejoin="round"/><circle cx="88" cy="98" r="20" fill="#fff" stroke="#5a3e1b" stroke-width="4"/><circle cx="132" cy="98" r="20" fill="#fff" stroke="#5a3e1b" stroke-width="4"/><circle cx="92" cy="100" r="8" fill="#1b2233"/><circle cx="128" cy="100" r="8" fill="#1b2233"/><circle cx="95" cy="97" r="2.5" fill="#fff"/><circle cx="131" cy="97" r="2.5" fill="#fff"/><path d="M102 116 L110 130 L118 116 Z" fill="#e8a33a" stroke="#5a3e1b" stroke-width="2"/><path d="M80 150 q30 18 60 0" fill="none" stroke="#e3cfa6" stroke-width="5" stroke-linecap="round"/><path d="M66 60 h88 l-44 -22 z" fill="#1d4f91"/><rect x="104" y="38" width="12" height="6" fill="#1d4f91"/><path d="M154 60 v22" stroke="#e8a33a" stroke-width="3"/><circle cx="154" cy="84" r="4" fill="#e8a33a"/></svg>'}
    </section>
    <section class="raccourcis-accueil" aria-label="Accès rapides">
      <a class="rac-carte rc-auto" href="#/automatismes"><span class="rc-ico">⚡</span><b>Automatismes</b><span>Plus de 450 types de questions, toutes corrigées</span></a>
      <a class="rac-carte rc-tables" href="#/tables"><span class="rc-ico">✖️</span><b>Tables de multiplication</b><span>Course contre le robot, chrono, tes pièges</span></a>
      <a class="rac-carte rc-hibou" href="#/hibou"><span class="rc-ico">🦉</span><b>Le hibou des maths</b><span>Une question ? Il explique, corrige et te fait progresser</span></a>
    </section>
    <h2 id="chapitres">📚 Les chapitres</h2>
    <div class="chap-list">${ouverts.map(item).join('')}</div>
    ${aVenir.length ? `<details class="a-venir"><summary>🔒 ${aVenir.length} chapitre${aVenir.length > 1 ? 's' : ''} à venir au fil de l’année</summary><div class="chap-list">${aVenir.map(item).join('')}</div></details>` : ''}
    <h2>🧰 Pour s’entraîner aussi</h2>
    <div class="tuiles">
      <a class="tuile" href="https://mathix.org/permis_equerre/" target="_blank" rel="noopener"><span class="t-ico" aria-hidden="true">📐</span><span><span class="t-tit">Passer le permis équerre</span><span class="t-txt">Reconnaître et tracer des angles droits (site Mathix, nouvel onglet)</span></span></a>
      <a class="tuile" href="https://mathix.org/permis_rapporteur/" target="_blank" rel="noopener"><span class="t-ico" aria-hidden="true">🧭</span><span><span class="t-tit">Passer le permis rapporteur</span><span class="t-txt">Mesurer des angles (site Mathix, nouvel onglet)</span></span></a>
    </div>
    <details class="parents"><summary>👨‍👩‍👧 Pour les parents : comment utiliser ce site ?</summary>
      <ul><li><b>Le cours</b> : votre enfant le complète en classe ; le <b>cours corrigé</b> permet de vérifier et de réviser.</li>
      <li><b>Un peu chaque jour</b> vaut mieux que beaucoup la veille : 10 minutes d’automatismes ou de tables suffisent.</li>
      <li>Avant un contrôle : la <b>carte mentale</b>, puis les <b>exercices corrigés</b> (correction en touchant ou en survolant l’exercice) et la <b>révision interactive</b>. La veille : le <b>contrôle blanc</b>, avec son corrigé.</li>
      <li>Aucun compte : les résultats restent sur votre appareil. Le site compte seulement le nombre de visites, sans savoir qui vient (<a href="#/licence">en savoir plus</a>).</li></ul></details>`;
}
// Les documents du Drive s'affichent dans le site (aperçu intégré), sans renvoyer vers le Drive.
const DOCS = {};
const driveId = u => (String(u).match(/drive\.google\.com\/file\/d\/([\w-]+)/) || [])[1];
// Jeux de juliettehernando.com : lien vers une page du site autorisé (mentions légales lues le 23/12/2026), aucune copie.
// Exercices interactifs de Mathix (mathix.org, A. Durand) retenus chapitre par chapitre :
// uniquement des exerciseurs ou jeux pour élèves, au niveau 6e, en lien direct avec les notions du chapitre.
const MATHIX = {
  3: [['https://juliettehernando.com/jeu-geometres-du-port.php', '⚓', 'Les géomètres du port', '12 défis pour ne plus confondre droite, segment et demi-droite <i>(J. Hernando)</i>'],
      ['https://view.genial.ly/5f4ba947033a890d1cc221c9', '🧩', 'Éléments de géométrie', 'Associe figures et notations, complète des consignes de tracé : points, droites, segments, demi-droites <i>(Genially de Juliette Hernando)</i>']],
  9: [['https://view.genially.com/5f6f4270be23070d182df8ba', '✂️', 'Médiatrice d’un segment', 'La leçon interactive sur la médiatrice <i>(Genially de Juliette Hernando)</i>'],
      ['https://view.genial.ly/605443027296780d847170cf', '📏', 'Propriétés des parallèles et perpendiculaires', 'Les 3 propriétés, puis tes premières démonstrations <i>(Genially de Juliette Hernando)</i>']],
  12: [['https://juliettehernando.com/jeu-festival-donnees.php', '🎪', 'Le festival des données', 'Compte les votes, complète le tableau et construis le diagramme <i>(J. Hernando)</i>'],
      ['https://view.genially.com/682d96607a6d3a29fe0c7c78', '🔎', 'Mener une enquête', 'Enquête ou relevé ? Trouve la population et le caractère étudiés <i>(Genially de Juliette Hernando)</i>'], ['https://view.genial.ly/60b9dafe630d2a0d5a4fe0e5', '📊', 'Tableaux, diagrammes et graphiques', 'Lire et construire des tableaux, des diagrammes et des graphiques <i>(Genially de Juliette Hernando)</i>']],
  14: [['https://juliettehernando.com/jeu-carte-iles-flottantes.php', '🗺️', 'La carte des îles flottantes', 'Utilise l’échelle d’une carte pour calculer des distances <i>(J. Hernando)</i>'],
      ['https://view.genial.ly/5f4b6060e784e30d71863612', '⚖️', 'Proportionnalité', 'Vrai ou faux, questions flash et petits problèmes avec des tableaux <i>(Genially de Juliette Hernando)</i>'],
      ['https://sites.google.com/view/mathfournel/6e/chapitres-6e/proportionnalit%C3%A9-6e', '🏴‍☠️', 'Pirates et proportionnalité', 'Chasse au trésor et situations de proportionnalité : descends jusqu’à « Pour réviser à la maison » <i>(R. Fournel)</i>']],
  16: [['https://juliettehernando.com/jeu-glacier-pourcentages.php', '🍨', 'Le glacier des pourcentages', '10 commandes de sorbet : calcule 50 %, 25 %, 10 %, puis 35 %… <i>(J. Hernando)</i>'],
      ['https://view.genial.ly/6464a035197c0600131a5506', '💯', 'Pourcentage et proportion', '10 calculs rapides (10 %, 25 %, 50 %…), puis des proportions à calculer <i>(Genially de Juliette Hernando)</i>'], ['https://view.genial.ly/60819e29632b090d940c2441', '🍰', 'Fraction d’une quantité et pourcentages', 'Calculer une fraction ou un pourcentage d’une quantité <i>(Genially de Juliette Hernando)</i>']],
  19: [['https://juliettehernando.com/jeu-cartes-enchantees.php', '🃏', 'Le salon des cartes', 'Choisis les cartes favorables et écris la probabilité <i>(J. Hernando)</i>'],
      ['https://view.genially.com/682f23bf5f475cd22f63b1fe', '🎲', 'Probabilités', 'Boules, cartes et dés : exprime une probabilité en fraction, en décimal et en pourcentage <i>(Genially de Juliette Hernando)</i>']],
  1: [['https://juliettehernando.com/jeu-traces-secrets.php', '✨', 'Les tracés secrets', 'Place des points sur des droites graduées pour faire apparaître un dessin <i>(J. Hernando)</i>'],
      ['https://www.mathix.org/nombre_en_lettres/index.html', '✍️', 'Écrire les nombres en lettres', 'Remplis des chèques : 4 niveaux, ta réponse est vérifiée']],
  2: [['https://juliettehernando.com/dessins-caches.php', '🖼️', 'Les dessins cachés', 'Tables, divisions, soustractions : chaque bonne réponse dévoile un morceau d’illustration <i>(J. Hernando)</i>'],
      ['https://juliettehernando.com/jeu-coffres-partage.php', '💎', 'Les coffres du partage', '6 problèmes de partage à résoudre avec des schémas en barres <i>(J. Hernando)</i>'],
      ['https://mathix.org/mathador', '🎯', 'Mathadorix', 'Atteins un nombre cible avec + − × ÷ : du calcul mental en jeu'],
      ['https://www.mathix.org/course-produit/', '🏎️', 'Course au produit', 'Une course de voitures où il faut connaître ses tables de multiplication']],
  4: [['https://juliettehernando.com/jeu-gare-colis-egares.php', '🚂', 'La gare des colis égarés', '8 défis : trouve le quotient et le reste pour remplir les wagons <i>(J. Hernando)</i>'],
      ['https://juliettehernando.com/jeu-mino-maths.php', '👾', 'Mino-Maths', 'Traverse 5 labyrinthes en suivant les multiples ou les diviseurs <i>(J. Hernando)</i>'],
      ['https://mathix.org/rullo_produit', '🧩', 'Rullo produit', 'Un casse-tête où les critères de divisibilité sont la clé'],
      ['https://mathix.org/labydiv2', '🌀', 'Labyrinthe de la divisibilité', 'Sors du labyrinthe grâce aux critères de divisibilité par 2, 3, 4, 5 et 9 (sur ordinateur : il se joue avec les flèches du clavier)'],
      ['https://view.genially.com/603793f022f12e0dabcdd8b3', '🍬', 'Divisions euclidiennes', 'Vocabulaire, égalités à compléter, questions flash et problèmes de partage <i>(Genially de Juliette Hernando)</i>'],
      ['https://sites.google.com/view/mathfournel/6e/chapitres-6e/division', '🐠', 'Jeux sur la division', 'Problèmes, multiples et diviseurs : descends jusqu’à « Pour réviser à la maison » <i>(R. Fournel)</i>']],
  5: [['https://mathix.org/permis_equerre/', '📐', 'Passer le permis équerre', 'Tracer des perpendiculaires et des parallèles avec méthode, puis obtenir son permis'],
      ['https://sites.google.com/view/mathfournel/6e/chapitres-6e/parall%C3%A8les-perpendiculaires-1', '🛤️', 'Position des droites', 'Reconnaître des droites parallèles ou perpendiculaires : descends jusqu’à « Pour réviser à la maison » <i>(R. Fournel)</i>']],
  6: [['https://juliettehernando.com/jeu-metro-decimaux.php', '🚇', 'Le métro des décimaux', 'Place les stations sur la droite graduée, en dixièmes puis en centièmes <i>(J. Hernando)</i>'],
      ['https://juliettehernando.com/jeu-traces-secrets.php', '✨', 'Les tracés secrets (décimaux)', 'Place des décimaux sur des droites graduées pour faire apparaître un dessin <i>(J. Hernando)</i>'],
      ['https://www.mathix.org/differentes_ecritures_nombres/', '🔢', 'Différentes écritures d’un nombre', 'Fraction décimale, décomposition, partie entière et partie décimale : à toi de les écrire'],
      ['https://mathix.org/arrondi', '🎯', 'Arrondir un nombre', '10 questions d’arrondi corrigées'],
      ['https://view.genially.com/60632642bfdb130d23f3803c', '↔️', 'Repérer, comparer, ranger, encadrer', 'Compare des décimaux avec &lt;, &gt; ou =, range-les et repère-les <i>(Genially de Juliette Hernando)</i>']],
  7: [['https://juliettehernando.com/jeu-programmes-construction.php', '⭕', 'Reproduction de figures', 'Reproduis des figures faites de cercles et de demi-cercles : ton tracé est vérifié <i>(J. Hernando)</i>'],
      ['https://mathix.org/mots-croises/', '🔤', 'Mots croisés de géométrie', 'Grille « vocabulaire de géométrie » : rayon, diamètre, centre, triangles rectangle, isocèle, équilatéral…'],
      ['https://view.genially.com/606eb7bcb483a40d16035a3e', '🔷', 'Polygones', 'Vocabulaire et origine des noms, reconnaître un polygone, quiz <i>(R. Fournel)</i>'],
      ['https://sites.google.com/view/mathfournel/6e/chapitres-6e/triangles-particuliers', '🔺', 'Triangles particuliers', 'Vocabulaire et constructions : descends jusqu’à « Pour réviser à la maison » <i>(R. Fournel)</i>']],
  8: [['https://juliettehernando.com/jeu-marche-magiciens.php', '🔮', 'Le marché des magiciens', '8 additions de décimaux à calculer de tête <i>(J. Hernando)</i>'],
      ['https://juliettehernando.com/jeu-aiguillages-du-sommet.php', '🚠', 'Les aiguillages du sommet', '12 calculs et problèmes sur les entiers et les décimaux, avec des indices <i>(J. Hernando)</i>'],
      ['https://www.mathix.org/division_assistee/', '➗', 'Division assistée', 'Pose une division décimale pas à pas : chaque chiffre est vérifié (5 niveaux)'],
      ['https://mathix.org/calcul_mental_nombres_maudits/', '🧙', 'Les nombres maudits', 'Calcul mental sur les décimaux : choisis le niveau « 6e Initiation »'],
      ['https://view.genially.com/5f3fd2c9c529860d7914ce78', '➕', 'Additions et soustractions de décimaux', 'Retrouve les opérations bien posées, puis entraîne-toi aux compléments <i>(Genially de Juliette Hernando)</i>'],
      ['https://sites.google.com/view/mathfournel/6e/chapitres-6e/multiplications', '✖️', 'Jeux de multiplications', 'Multiplier des décimaux, multiplier par 10, 100 ou 0,1 : descends jusqu’à « Pour réviser à la maison » <i>(R. Fournel)</i>']],
  10: [['https://juliettehernando.com/jeu-nurserie-dragons.php', '🐉', 'La nurserie des dragons', 'Prends une fraction d’une quantité pour nourrir les dragonneaux <i>(J. Hernando)</i>'],
      ['https://juliettehernando.com/jeu-banquet-ecureuils.php', '🐿️', 'Le banquet des écureuils', 'Additionne et soustrais des fractions de même dénominateur <i>(J. Hernando)</i>'],
      ['https://mathix.org/fraction', '🍰', 'Construis les fractions', 'Assemble des parts de disque (demis, tiers, quarts…) pour représenter chaque fraction, niveau après niveau'],
       ['https://mathix.org/regle_fraction', '📏', 'Mesurer avec une règle en fractions', 'Mesure des segments avec des règles graduées en demis, tiers, quarts…'],
      ['https://view.genially.com/5f48f021ab36c80d598909e1', '🧁', 'Fractions et partages', 'Aide à préparer un anniversaire en calculant des parts de gâteaux et de donuts <i>(Genially de Juliette Hernando)</i>'],
      ['https://view.genially.com/6256ba374bcab5001278af7d', '🏆', 'Les 3 épreuves des fractions', 'Écrire des fractions, trouver la partie coloriée, colorier le bon nombre de cases <i>(R. Fournel)</i>']],
  11: [['https://juliettehernando.com/jeu-phare-angles.php', '🗼', 'Le phare des angles', '10 défis : construis un angle, puis lis une mesure sur le rapporteur <i>(J. Hernando)</i>'],
      ['https://mathix.org/permis_rapporteur/', '📐', 'Passer le permis rapporteur', 'Mesurer et construire des angles avec précision, puis obtenir son permis'],
      ['https://view.genially.com/5fb17d13adefec0d0e85ac68', '👀', 'Angles : vocabulaire et mesures', 'Reconnais les angles, estime des mesures à vue d’œil, utilise le rapporteur <i>(Genially de Juliette Hernando)</i>']],
  13: [['https://juliettehernando.com/jeu-jardin-reflets.php', '⛲', 'Le jardin des reflets', 'Place et oriente les statues par symétrie axiale <i>(J. Hernando)</i>'],
      ['https://mathix.org/transformation', '🦋', 'Construire le symétrique', 'Choisis « Symétrie axiale » dans le menu, trace le symétrique sur papier quadrillé, puis clique sur « Dessiner la solution » pour vérifier'],
      ['https://view.genially.com/5f3fd323c529860d7914ce7c', '🗡️', 'Symétrie axiale', 'Place le symétrique d’un point ou d’une figure, avec et sans quadrillage <i>(Genially de Juliette Hernando)</i>'],
      ['https://view.genially.com/601db4aca198a90d2050c91a', '🔍', 'Le jeu des 7 erreurs', 'Entoure les 7 erreurs de la symétrie axiale. La symétrie centrale, c’est pour la 5e <i>(R. Fournel)</i>']],
  15: [['https://juliettehernando.com/jeu-chantier-baleines.php', '🐋', 'Le chantier des baleines', '10 défis sur la longueur d’un cercle et le périmètre <i>(J. Hernando)</i>'],
      ['https://mathix.org/conversion/', '📊', 'Le tableau de conversion', 'Place une longueur dans le tableau et vois où va la virgule'],
      ['https://view.genially.com/60c629a3e948810d27bf94f1', '🔁', 'Conversions', 'Longueurs et masses : cours, jeux et questions flash <i>(Genially de Juliette Hernando)</i>']],
  17: [['https://mathix.org/puzzle-zukei', '🔷', 'Zukei : trouve les quadrilatères', 'Retrouve carrés, rectangles, losanges… cachés dans une grille de points (43 niveaux)'],
      ['https://view.genially.com/606eb7bcb483a40d16035a3e', '🧠', 'Quadrilatères : quiz et casse-tête', 'Décrire et construire les quadrilatères, quiz et casse-tête <i>(R. Fournel)</i>']],
  18: [['https://juliettehernando.com/jeu-jardin-coraux.php', '🪸', 'Le jardin des coraux', 'Dessine des jardins de même aire et de périmètres différents <i>(J. Hernando)</i>'],
      ['https://mathix.org/perimaire', '🃏', 'Périmaire', 'Un jeu de cartes (IREM de Basse-Normandie) contre l’ordinateur pour ne plus confondre aire et périmètre'],
      ['https://view.genially.com/5f48fdc8098e410d71fc9107', '🟦', 'Aire ou périmètre ?', 'Comparer sans mesurer, vrai ou faux, compter les carreaux, dessiner en pixel art <i>(Genially de Juliette Hernando)</i>']],
  20: [['https://juliettehernando.com/jeu-archives-cubes.php', '📦', 'Les archives des cubes', 'Compte les cubes d’un assemblage, couche par couche <i>(J. Hernando)</i>'],
      ['https://juliettehernando.com/jeu-usine-lutins.php', '🎁', 'L’usine des lutins', 'Tourne les solides en 3D et range-les dans la bonne boîte <i>(J. Hernando)</i>'],
      ['https://mathix.org/cube', '🧊', 'Empilements de cubes', 'Construis des empilements de cubes et fais-les tourner pour les voir sous tous les angles']],
};
// consignes indispensables, affichées sous les boutons ronds (une bulle ne se voit pas sur téléphone)
const CONSIGNES = {
  'Les tracés secrets': 'choisis « La clairière dorée », puis « La forêt givrée » (nombres entiers).',
  'Les tracés secrets (décimaux)': 'choisis « Le ciel des fêtes » (décimaux positifs).',
  'Reproduction de figures': 'plus facile sur ordinateur ou tablette.',
  'Le jardin des reflets': 'garde « Axiale · 6e » (la symétrie centrale, c’est pour la 5e).',
  'Les nombres maudits': 'choisis le niveau « 6e Initiation ».',
  'Labyrinthe de la divisibilité': 'sur ordinateur, avec les flèches du clavier.',
  'Construire le symétrique': 'choisis « Symétrie axiale », trace sur papier quadrillé, puis clique sur « Dessiner la solution ».',
  'Mots croisés de géométrie': 'choisis la grille « vocabulaire de géométrie ».',
  'Le jeu des 7 erreurs': 'fais seulement la symétrie axiale (la symétrie centrale, c’est pour la 5e).',
};
function rond(m) {
  const src = /Hernando/.test(m[3]) ? 'J. Hernando' : /Fournel/.test(m[3]) ? 'R. Fournel' : 'Mathix', d = m[3].replace(/ <i>.*<\/i>/, '');
  return `<a class="rond" href="${m[0]}" target="_blank" rel="noopener" title="${d}"><span class="r-ico" aria-hidden="true">${m[1]}</span><span class="r-tit">${m[2]}</span><span class="r-src">${src}</span></a>`;
}
function consignes(L) {
  const page = L.filter(m => /mathfournel/.test(m[0])).map(m => `<li><b>${m[2]}</b> : descends jusqu’à « Pour réviser à la maison ».</li>`);
  const c = L.filter(m => CONSIGNES[m[2]]).map(m => `<li><b>${m[2]}</b> : ${CONSIGNES[m[2]]}</li>`).concat(page);
  return c.length ? `<ul class="r-aide">${c.join('').replace(/« /g, '«\u00a0').replace(/ ([»:])/g, '\u00a0$1')}</ul>` : '';
}
function tuile(href, ico, titre, texte, ext) {
  if (!href) return '';
  const id = driveId(href);
  return `<a class="tuile" href="${href}" ${ext ? 'target="_blank" rel="noopener"' : ''}><span class="t-ico">${ico}</span><span><span class="t-tit">${titre}</span><span class="t-txt">${texte}</span></span></a>`;
}
function motsCles(n) {
  const C = CARTES[n]; if (!C) return '';
  return `<details class="mots" ${innerWidth > 720 ? 'open' : ''}><summary class="mots-tit">${ICO.cle} Mots clés du chapitre <span class="mots-aide">touche un mot pour voir sa définition</span></summary>
    <div class="mots-liste">${C.glossaire.map(e => `<span class="term chip" tabindex="0" data-k="${e.cle}">${e.mot}</span>`).join('')}</div></details>`;
}
function chapitre(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c) return menu();
  document.title = `Chapitre ${n} – ${c.titre}`;
  const head = `${fil([['Accueil', '#/'], [`Chapitre ${n}`]])}<div class="ch-head"><span class="ch-ico">${ICO.chap(n)}</span><h1><span class="nch">Chapitre ${n}</span><br>${c.titre}</h1></div>`;
  if (!dispo(c)) { $('#app').innerHTML = `${head}<p class="nd big">Ce chapitre n’est pas encore disponible. Il arrivera au fil de l’année.</p><p class="rangee"><a class="btn" href="#chapitres">📚 Voir les chapitres ouverts</a> <a class="btn ghost" href="#/automatismes">⚡ M’entraîner en attendant</a></p>`; return; }
  try { localStorage.setItem('dernierCh', n); } catch (e) {}
  const fiches = (c.fiches || []).map(f => tuile(f[1], ICO.fiche, f[0], 'Fiche d’exercices donnée en classe', true)).join('');
  const hibIco = `<svg class="ico" viewBox="0 0 80 90" aria-hidden="true"><ellipse cx="40" cy="55" rx="28" ry="32" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="29" cy="42" r="9" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="51" cy="42" r="9" fill="none" stroke="currentColor" stroke-width="4"/><path d="M16 30 L22 14 L32 26 M64 30 L58 14 L48 26" fill="none" stroke="currentColor" stroke-width="5"/></svg>`;
  let num = 2; // numéro de la dernière partie affichée
  const som = [['p-cours', '📘', 'Cours'], ['p-eval', '✏️', 'Réviser'], c.evaluation && ['p-test', '📝', 'Contrôle'], MATHIX[n] && ['p-jeux', '🎮', 'Jeux'], ['p-hibou', '🦉', 'Aide']].filter(Boolean);
  const voisins = CHAPITRES.filter(dispo).sort((a, b) => a.n - b.n), ici = voisins.indexOf(c), av = voisins[ici - 1], ap = voisins[ici + 1];
  $('#app').innerHTML = `${head}<nav class="ch-som" aria-label="Dans ce chapitre">${som.map(s => `<button data-v="${s[0]}"><span aria-hidden="true">${s[1]}</span> ${s[2]}</button>`).join('')}</nav>${motsCles(n)}
    <section class="partie p-cours"><h2><span class="p-num">1</span> Le cours et ses exercices</h2><div class="tuiles">
      ${tuile(c.cours, ICO.cours, c.coursNom || 'Cours élève', 'Le cours à compléter en classe', true)}
      ${tuile(c.corrige, ICO.corrige, 'Cours corrigé', 'PDF à imprimer, réponses en bleu', true)}
      ${fiches}
      ${CARTES[n] ? tuile(`#/ch/${n}/carte`, ICO.carte, 'Carte mentale', 'L’essentiel du chapitre sur une page', false) : ''}
    </div></section>
    <section class="partie p-eval"><h2><span class="p-num">2</span> S’exercer et réviser</h2><div class="tuiles">
      ${EXOS[n] ? tuile(`#/ch/${n}/exercices`, ICO.survol, 'Exercices corrigés', `${EXOS[n]} exercices : touche un exercice pour voir sa correction`, false) : ''}
      ${Auto.CONSEILS[n] ? tuile(`#/automatismes/${n}`, '<span class="t-emo" aria-hidden="true">⚡</span>', 'Automatismes du chapitre', '10 questions flash, corrigées tout de suite', false) : ''}
      ${BANKS[n] ? tuile(`#/ch/${n}/quiz`, ICO.revision, 'Révision interactive', 'Environ 24 questions corrigées une à une ; la difficulté s’adapte à toi', false) : ''}
    </div>${BANKS[n] ? '' : '<p class="nd">La révision interactive de ce chapitre sera bientôt disponible.</p>'}
    </section>
    ${c.evaluation ? `<section class="partie p-test"><h2><span class="p-num">${++num}</span> Prêt pour le contrôle ?</h2>
      <a class="tuile large" href="${c.evaluation}" target="_blank" rel="noopener"><span class="t-ico">${ICO.note}</span><span><span class="t-tit">Contrôle blanc sur 10</span><span class="t-txt">40 minutes, comme en classe : cours, QCM, exercices, raisonnement et tâche complexe. Le corrigé détaillé et le barème sont à la fin.</span></span><span class="t-go">Ouvrir le PDF →</span></a>
      <ol class="etapes"><li><b>Imprime les pages 1 et 2</b>${[3, 5, 7].includes(n) ? ' <b>à 100 %</b> (sinon les longueurs seront fausses)' : ', ou réponds sur une feuille'}.</li><li><b>Cherche sans aide</b> : pas de cours, pas de calculatrice.</li><li><b>Corrige-toi</b> avec les pages 3 et 4, compte tes points et remplis ton bilan.</li></ol>
    </section>` : ''}
    ${MATHIX[n] ? `<section class="partie p-jeux"><h2><span class="p-num">${++num}</span> S’entraîner en jouant</h2>
      <p class="p-intro">Touche un bouton : le jeu ou l’exercice s’ouvre dans un nouvel onglet.</p><div class="ronds">
      ${MATHIX[n].map(rond).join('')}</div>${consignes(MATHIX[n])}
    </section>` : ''}
    <section class="partie p-hibou"><h2><span class="p-num">${++num}</span> Besoin d’aide ? Le hibou des maths</h2><div class="tuiles">
      ${tuile(`#/ch/${n}/hibou`, hibIco, 'Le hibou des maths', 'Il t’explique les notions avec des exemples, te pose des questions et corrige tes erreurs', false)}
    </div></section>
    <nav class="ch-voisins" aria-label="Autres chapitres">${av ? `<a href="#/ch/${av.n}"><span>← Chapitre ${av.n}</span>${av.titre}</a>` : '<i></i>'}${ap ? `<a class="ap" href="#/ch/${ap.n}"><span>Chapitre ${ap.n} →</span>${ap.titre}</a>` : ''}</nav>`;
  $('#app').querySelectorAll('.ch-som button').forEach(b => b.onclick = () => { const s = $('#app').querySelector('.' + b.dataset.v); s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); });
}
function exercices(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !EXOS[n]) return chapitre(n);
  document.title = `Exercices corrigés – ${c.titre}`;
  let h = `${fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Exercices corrigés']])}
    <div class="ch-head"><span class="ch-ico">${ICO.survol}</span><h1>Exercices corrigés<br><span class="sous">${c.titre}</span></h1></div>
    <p class="consigne">Cherche d’abord l’exercice sur ta feuille ou ton cahier, puis <b>touche l’exercice</b> pour afficher sa correction.</p>
    <p><a class="btn ghost" href="${c.supp}" target="_blank" rel="noopener">${ICO.imprimer} Télécharger l’énoncé à imprimer (PDF)</a></p>`;
  for (let k = 1; k <= EXOS[n]; k++)
    h += `<figure class="exo"><img src="exos/ch${n}/e${k}.png" data-e="exos/ch${n}/e${k}.png" data-c="exos/ch${n}/e${k}_c.png" alt="Exercice ${k}" loading="lazy"><figcaption><span>Exercice ${k} – <span class="etat">énoncé</span></span><span class="exo-b"><button class="btn petit ghost exo-v">Voir la correction</button><button class="btn petit ghost exo-z" aria-label="Agrandir l’exercice ${k}">🔍 Agrandir</button></span></figcaption></figure>`;
  h += `<p><a href="#/ch/${n}">← Retour au chapitre ${n}</a></p>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('.exo').forEach(f => {
    const im = f.querySelector('img'), et = f.querySelector('.etat');
    const pre = new Image(); pre.src = im.dataset.c;
    const bt = f.querySelector('.exo-v'); let fixe = false;
    const set = c => { im.src = c ? im.dataset.c : im.dataset.e; et.textContent = c ? 'correction' : 'énoncé'; bt.textContent = c ? 'Cacher la correction' : 'Voir la correction'; f.classList.toggle('corr', c); };
    if (matchMedia('(hover:hover)').matches) { f.addEventListener('mouseenter', () => set(true)); f.addEventListener('mouseleave', () => set(fixe)); }
    f.addEventListener('click', e => { if (e.target.closest('.exo-z')) return agrandir(im, set, f); fixe = !(matchMedia('(hover:hover)').matches ? fixe : f.classList.contains('corr')); set(fixe); });
  });
}
// exercice en plein écran : le texte devient lisible sur téléphone, on fait glisser avec le doigt
function agrandir(im, set, f) {
  const d = document.createElement('dialog'); d.className = 'loupe';
  d.innerHTML = `<div class="loupe-h"><button class="btn petit" data-a="c"></button><button class="btn petit ghost" data-a="x">✖ Fermer</button></div><div class="loupe-i"><img src="${im.src}" alt="${im.alt}"></div><p class="small">Fais glisser l’image, ou tourne ton téléphone.</p>`;
  const b = d.querySelector('[data-a=c]'), maj = () => { d.querySelector('img').src = im.src; b.textContent = f.classList.contains('corr') ? 'Cacher la correction' : 'Voir la correction'; };
  b.onclick = () => { set(!f.classList.contains('corr')); maj(); }; d.querySelector('[data-a=x]').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); }; d.onclose = () => d.remove(); window.addEventListener('hashchange', () => d.close(), { once: true });
  document.body.appendChild(d); maj(); d.showModal();
}
function doc(n, id) {
  const c = CHAPITRES.find(x => x.n === n); if (!c) return menu();
  const titre = DOCS[id] || (driveId(c.cours) === id ? (c.coursNom || 'Cours élève') : ((c.fiches || []).find(f => driveId(f[1]) === id) || [])[0]) || 'Document';
  document.title = `${titre} – Chapitre ${n}`;
  $('#app').innerHTML = `${fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], [titre]])}
    <div class="doc-bar"><h1>${titre}</h1>
      <a class="btn" href="https://drive.google.com/uc?export=download&id=${id}">${ICO.imprimer} Télécharger pour imprimer</a></div>
    <div class="doc-view"><iframe src="https://drive.google.com/file/d/${id}/preview" title="${titre}" allow="autoplay"></iframe><div class="doc-cache" aria-hidden="true"></div></div>
    <p><a href="#/ch/${n}">← Retour au chapitre ${n}</a></p>`;
}
function quiz(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !dispo(c) || !BANKS[n]) return chapitre(n);
  $('#app').innerHTML = `${fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Révision']])}<h1>Révision : ${c.titre}</h1><div id="quiz"></div>`;
  Quiz.start(c, $('#quiz'));
}
function carte(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !dispo(c) || !CARTES[n]) return chapitre(n);
  document.title = `Carte mentale – ${c.titre}`;
  $('#app').innerHTML = fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Carte mentale']]) + Carte.page(c);
  requestAnimationFrame(() => Carte.liens());
}
function licence() {
  document.title = 'Licence et droits d’auteur';
  $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Licence']])}<h1>Licence et droits d’auteur</h1>
    <p>Les cours, fiches, exercices, cartes mentales et révisions de ce site ont été créés par M. C., professeur de mathématiques au collège Jean Moulin, pour ses élèves de 6<sup>e</sup>.</p>
    <p>Ils sont diffusés sous licence <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr" target="_blank" rel="noopener license">Creative Commons Attribution – Pas d’utilisation commerciale – Pas de modification 4.0 International (CC BY-NC-ND 4.0)</a>.</p>
    <h2>Ce qui est autorisé</h2><ul class="liens"><li>Consulter, télécharger, imprimer et partager les documents, par exemple avec un camarade ou en classe.</li></ul>
    <h2>À condition de</h2><ul class="liens"><li><b>citer l’auteur</b> (« M. C., collège Jean Moulin ») et la licence ;</li><li><b>ne pas en faire un usage commercial</b> (vente, site payant…) ;</li><li><b>ne pas diffuser de version modifiée</b>.</li></ul>
    <p class="note">Pour toute autre utilisation, demander l’autorisation à l’auteur par l’intermédiaire du collège.</p>
    <h2>Le compteur de visites</h2><p>Le professeur connaît seulement le nombre de visites et d’appareils par jour. Ni nom, ni réponse, ni page consultée ne sont transmis au compteur. Pour ne pas compter deux fois la même visite, l’appareil garde l’heure de sa dernière page. L’envoi passe par un script Google : comme pour tout site, Google reçoit alors l’adresse IP de l’appareil, qui n’apparaît pas dans le compteur.</p>
    <p><label class="coche"><input type="checkbox" onchange="Visites.exclure(this.checked)" ${Visites.exclu() ? 'checked' : ''}> Ne pas compter cet appareil</label></p>`;
}
// un lien vers la page déjà affichée (même adresse) doit quand même la recharger
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash && !e.ctrlKey && !e.metaKey) { e.preventDefault(); route(); } });
function route() {
  if (location.hash === '#chapitres') { const e = document.getElementById('chapitres'); if (e) { e.scrollIntoView({ behavior: 'smooth' }); document.querySelectorAll('[data-r]').forEach(a => a.classList.toggle('actif', a.dataset.r === 'chapitres')); return; } history.replaceState(null, '', '#/'); route(); const c = document.getElementById('chapitres'); if (c) c.scrollIntoView(); document.querySelectorAll('[data-r]').forEach(a => a.classList.toggle('actif', a.dataset.r === 'chapitres')); return; }
  const h = location.hash.replace(/^#\/?/, '').split('/');
  const ph = h[0] === 'hibou' || h[2] === 'hibou' ? 'hibou' : h[2] === 'carte' ? 'cours' : ['exercices', 'quiz'].includes(h[2]) ? 'eval' : '';
  document.body.dataset.p = ph;
  document.querySelectorAll('[data-r]').forEach(a => a.classList.toggle('actif', a.dataset.r === (h[0] === 'ch' && h[2] === 'hibou' ? 'hibou' : h[0] === 'ch' ? 'chapitres' : h[0] || 'accueil')));
  Visites.signaler(); window.scrollTo(0, 0); const tp = document.getElementById('tip'); if (tp) tp.style.display = 'none';
  if (typeof Tables !== 'undefined') Tables.stop();
  if (typeof Auto !== 'undefined') Auto.stop();
  if (h[0] === 'tables') return Tables.page();
  if (h[0] === 'automatismes') return h[1] ? Auto.chapitre(+h[1]) : Auto.page();
  if (h[0] === 'licence') return licence();
  if (h[0] === 'prof') return Visites.page();
  if (h[0] === 'hibou') return Hibou.page(null);
  if (h[0] === 'ch' && h[1]) { const n = +h[1]; if (h[2] === 'doc' && h[3]) return doc(n, h[3]); if (h[2] === 'hibou') return Hibou.page(n); const v = { quiz, carte, exercices }[h[2]]; return v ? v(n) : chapitre(n); }
  menu();
}
window.addEventListener('hashchange', route);
// téléphone : quand le clavier est ouvert, on masque la barre de navigation du bas
document.addEventListener('focusin', e => { if (e.target.matches('input:not([type=checkbox]):not([readonly]), textarea')) document.body.classList.add('clavier'); });
document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement || !document.activeElement.matches('input:not([type=checkbox]):not([readonly]), textarea')) document.body.classList.remove('clavier'); }, 100));
window.addEventListener('resize', () => Carte.liens());
window.addEventListener('beforeprint', () => setTimeout(() => Carte.liens(), 0));
window.addEventListener('DOMContentLoaded', () => {
  Carte.init(); route();
  Drive.charger().then(() => { if (!/quiz/.test(location.hash)) route(); });
});
