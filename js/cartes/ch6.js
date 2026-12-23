CARTES[6] = {
  astuce: `8,7 est plus grand que 8,65 : je compare chiffre par chiffre, pas le « nombre de chiffres » !`,
  branches: [
    { t: '[[fracdec|Fractions décimales]]', h: `Dénominateur 10, 100, 1 000…<br>{56/10} se lit « cinquante-six dixièmes ».<br>10 dixièmes = 1 unité ; 10 centièmes = 1 dixième ; 10 millièmes = 1 centième.`.replace(/\{(\d+)\/(\d+)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>') },
    { t: '[[decimal|Nombre décimal]]', h: `Il peut s'écrire avec une fraction décimale : 7,21 = <span class="frac"><span>721</span><span>100</span></span>.<br>7,21 = 7 + 0,21 : [[pentiere|partie entière]] 7, [[pdecimale|partie décimale]] 0,21.<br>On supprime les [[zeros|zéros inutiles]] : 00158,5 = 158,5 ; 25,410 = 25,41.` },
    { t: 'Tableau de numération', h: `<table class="mini"><tr><th>c</th><th>d</th><th>u</th><th>,</th><th>dixièmes</th><th>centièmes</th><th>millièmes</th></tr><tr><td></td><td></td><td>4</td><td>,</td><td>0</td><td>3</td><td>5</td></tr></table>Dans 4,035 : le chiffre des dixièmes est 0, le nombre de dixièmes est 40.` },
    { t: 'Demi-droite graduée', h: `Chaque point est repéré par son [[abscisse]].<br>Si l'unité est partagée en 10, chaque graduation vaut 0,1 : le point placé 4 graduations après 1 a pour abscisse 1,4.` },
    { t: '[[comparer|Comparer]] et ranger', h: `1) On compare les parties entières : 3,8 &gt; 2,75.<br>2) Si elles sont égales, on compare les chiffres un par un : 8,92 &gt; 8,7 (9 &gt; 7) ; 4,09 &lt; 4,1.<br>Croissant : du plus petit au plus grand.` },
    { t: '[[encadrer|Encadrer]], [[intercaler|intercaler]]', h: `8 &lt; 8,725 &lt; 9 (à l'unité)<br>8,7 &lt; 8,725 &lt; 8,8 (au dixième)<br>8,72 &lt; 8,725 &lt; 8,73 (au centième)<br>12,7 &lt; 12,75 &lt; 12,8.` },
    { t: '[[arrondi|Arrondir]]', h: `On regarde le chiffre juste à droite du rang demandé : 0 à 4 → valeur inférieure ; 5 à 9 → valeur supérieure.<br>8,725 ≈ 9 (unité) ; 8,7 (dixième) ; 8,73 (centième).` },
  ],
  glossaire: [
    { cle: 'fracdec', mot: 'Fraction décimale', def: 'Fraction dont le dénominateur est 10, 100, 1 000…' },
    { cle: 'decimal', mot: 'Nombre décimal', def: 'Nombre qui peut s’écrire sous la forme d’une fraction décimale (par exemple 2,5 = 25/10).' },
    { cle: 'pentiere', mot: 'Partie entière', def: 'Le nombre entier écrit avant la virgule.' },
    { cle: 'pdecimale', mot: 'Partie décimale', def: 'Ce qui suit la virgule : un nombre plus petit que 1 (dans 7,21, c’est 0,21).' },
    { cle: 'zeros', mot: 'Zéros inutiles', def: 'Zéros à gauche de la partie entière (sauf celui des unités) et zéros à droite de la partie décimale : on peut les supprimer.' },
    { cle: 'abscisse', mot: 'Abscisse', def: 'Nombre qui repère un point sur une demi-droite graduée ; l’origine a pour abscisse 0.' },
    { cle: 'comparer', mot: 'Comparer', def: 'Dire si un nombre est inférieur, supérieur ou égal à un autre (symboles &lt;, &gt;, =).' },
    { cle: 'encadrer', mot: 'Encadrer', def: 'Donner une valeur inférieure et une valeur supérieure à un nombre.' },
    { cle: 'intercaler', mot: 'Intercaler', def: 'Trouver un nombre compris entre deux nombres.' },
    { cle: 'arrondi', mot: 'Arrondi', def: 'Valeur la plus proche du nombre parmi les deux valeurs de son encadrement (si le nombre est au milieu, on prend la valeur supérieure).' },
  ]
};
