CARTES[6] = {
  astuce: `8,7 est plus grand que 8,65 : je compare chiffre par chiffre, pas le « nombre de chiffres » !`,
  branches: [
    { t: '[[fracdec|Fraction décimale]]', h: `<div class="exemple"><span class="frac"><span>56</span><span>10</span></span> = 5,6 &nbsp; <span class="frac"><span>7</span><span>100</span></span> = 0,07</div><div class="petit">dénominateur 10, 100, 1 000…</div><div class="def">10 dixièmes = 1 unité ; 10 centièmes = 1 dixième</div>` },
    { t: 'Le tableau', h: `<table class="mini"><tr><th>d</th><th>u</th><th></th><th>dixièmes</th><th>centièmes</th><th>millièmes</th></tr><tr><td></td><td>4</td><td>,</td><td>0</td><td>3</td><td>5</td></tr></table><div class="petit">4 = [[pentiere|partie entière]] · 0,035 = [[pdecimale|partie décimale]]</div><div class="def">zéros inutiles : 03,50 = 3,5</div>` },
    { t: 'Chiffre ou nombre ?', h: `Dans 4,035 :<br>chiffre des dixièmes : <b>0</b><br>nombre de dixièmes : <b>40</b>` },
    { t: 'Repérer', h: `${DESS.graduee(10, { 0: '1', 10: '2' }, { A: 4 })}<div class="petit">une graduation = 0,1</div>A(1,4)` },
    { t: '[[comparer|Comparer]]', h: `<table class="mini"><tr><td>8</td><td>,</td><td><b>7</b></td><td></td></tr><tr><td>8</td><td>,</td><td><b>6</b></td><td>5</td></tr></table><div class="exemple">8,7 &gt; 8,65</div><div class="petit">on compare chiffre par chiffre</div><div class="def">même partie entière : on compare dixièmes, puis centièmes…</div>` },
    { t: '[[encadrer|Encadrer]]', h: `${DESS.graduee(10, { 0: '8,7', 10: '8,8' }, { '8,725': 2.5 })}<div class="exemple">8,7 &lt; 8,725 &lt; 8,8</div>` },
    { t: '[[arrondi|Arrondir]]', h: `<div class="petit">au dixième, je regarde le chiffre des centièmes</div><div class="exemple">8,7<u>2</u>5 → 8,7</div><div class="petit">0 à 4 : je garde le 7 · 5 à 9 : le 7 devient 8</div><div class="exemple">8,7<u>7</u>5 → 8,8</div><div class="def">au dixième : 8,725 ≈ 8,7 car 8,7 &lt; 8,725 &lt; 8,8 et le chiffre suivant est 2</div>` },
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
