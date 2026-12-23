CARTES[2] = {
  astuce: `Avant de poser un calcul, je cherche un ordre de grandeur : il me dira si mon résultat est cohérent.`,
  branches: [
    { t: 'Addition', h: `${DESS.legende([['24', '[[terme]]'], ' + ', ['36', 'terme'], ' = ', ['60', '[[somme]]']])}<div class="def">On peut changer l’ordre des termes : 24 + 36 = 36 + 24.</div>` },
    { t: 'Soustraction', h: `${DESS.legende([['27', 'terme'], ' − ', ['5', 'terme'], ' = ', ['22', '[[difference|différence]]']])}<div class="petit">le plus grand nombre en premier</div><div class="def">Vérification : 22 + 5 = 27. On ne peut pas changer l’ordre.</div>` },
    { t: 'Multiplication', h: `${DESS.legende([['21', '[[facteur]]'], ' × ', ['4', 'facteur'], ' = ', ['84', '[[produit]]']])}<div class="petit">n × 1 = n &nbsp;·&nbsp; n × 0 = 0</div><div class="def">× 10 : 42 × 10 = 420 · × 100 : 42 × 100 = 4 200</div>` },
    { t: 'Calcul malin', h: `<div class="exemple">7 + 48 + 3 = 10 + 48 = 58</div><div class="exemple">4 × 17 × 25 = 100 × 17</div><div class="petit">[[r1|on peut changer l’ordre]] (pas pour −)</div>` },
    { t: '[[odg|Ordre de grandeur]]', h: `<div class="exemple">425 + 297 ≈ 400 + 300 = 700</div><div class="petit">pour vérifier mon résultat</div><div class="def">On remplace chaque nombre par un nombre proche facile : 251 × 23 ≈ 250 × 20 = 5 000.</div>` },
    { t: 'Quelle opération ?', h: `<span class="bulle-cle">assembler → +</span> <span class="bulle-cle">enlever → −</span> <span class="bulle-cle">répéter → ×</span><div class="petit">puis une phrase réponse !</div><div class="def">Méthode : lire, souligner les données utiles, chercher la question, calculer, rédiger.</div>` },
  ],
  glossaire: [
    { cle: 'somme', mot: 'Somme', def: 'Résultat d’une addition.' },
    { cle: 'terme', mot: 'Termes', def: 'Nombres que l’on additionne (ou que l’on soustrait).' },
    { cle: 'difference', mot: 'Différence', def: 'Résultat d’une soustraction.' },
    { cle: 'produit', mot: 'Produit', def: 'Résultat d’une multiplication.' },
    { cle: 'facteur', mot: 'Facteurs', def: 'Nombres que l’on multiplie entre eux.' },
    { cle: 'retenue', mot: 'Retenue', def: 'Dizaine (ou centaine…) obtenue dans une colonne et reportée dans la colonne suivante, à gauche.' },
    { cle: 'odg', mot: 'Ordre de grandeur', def: 'Valeur approchée d’un résultat, obtenue en remplaçant chaque nombre par un nombre proche facile à calculer de tête.' },
    { cle: 'r1', mot: 'Règle 1 (addition)', def: 'On peut modifier l’ordre des termes d’une somme et les regrouper : cela ne change pas le résultat.' },
    { cle: 'r2', mot: 'Règle 2 (multiplication)', def: 'On peut modifier l’ordre des facteurs d’un produit et les regrouper : cela ne change pas le résultat.' },
  ]
};
