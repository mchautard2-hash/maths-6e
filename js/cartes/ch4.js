CARTES[4] = {
  astuce: `Le reste est toujours plus petit que le diviseur. Sinon, c’est que je peux encore en mettre un de plus !`,
  branches: [
    { t: 'Poser la [[diveucl|division]]', h: `<svg viewBox="0 0 250 88" width="250"><g font-size="18" font-weight="bold" fill="#1d4f91"><text x="92" y="22">52</text><text x="142" y="22">6</text><text x="80" y="48">− 48</text><text x="102" y="76">4</text><text x="142" y="48">8</text></g><path d="M134 6 V84 M134 30 H170 M80 54 H118" stroke="#222" stroke-width="2"/><g font-size="11" fill="#333"><text x="8" y="21">dividende →</text><text x="160" y="21">← diviseur</text><text x="160" y="47">← quotient</text><text x="116" y="76">← reste</text></g></svg>` },
    { t: 'L’égalité', h: `<div class="exemple">52 = 6 × 8 + 4</div><div class="petit">et 4 &lt; 6 : le [[reste]] est toujours plus petit que le [[diviseur|diviseur]]</div><div class="def">a = b × q + r avec r &lt; b ; si r = 0, a est divisible par b.</div>` },
    { t: '[[multiple|Multiples]] et [[diviseurd|diviseurs]]', h: `<div class="exemple">15 = 5 × 3</div><span class="bulle-cle">15 est un multiple de 5</span> <span class="bulle-cle">5 est un diviseur de 15</span> <span class="bulle-cle">15 est [[divisible]] par 5</span><div class="def">diviseurs de 12 : 1, 2, 3, 4, 6, 12</div>` },
    { t: '[[criteres|Divisible par…]]', h: `<table class="mini"><tr><th>2</th><td>finit par 0, 2, 4, 6, 8</td></tr><tr><th>5</th><td>finit par 0 ou 5</td></tr><tr><th>10</th><td>finit par 0</td></tr><tr><th>3</th><td>somme des chiffres multiple de 3</td></tr><tr><th>9</th><td>somme des chiffres multiple de 9</td></tr><tr><th>4</th><td>nombre formé par les 2 derniers chiffres multiple de 4</td></tr></table>` },
    { t: 'Exemple : 123', h: `<div class="exemple">1 + 2 + 3 = 6</div>123 est divisible par 3 mais pas par 9 ; il finit par 3 : ni par 2, ni par 5.` },
    { t: 'Problème', h: `<div class="petit">130 élèves, cars de 50 places</div><div class="exemple">130 = 50 × 2 + 30</div>2 cars pleins + 30 élèves → <b>3 cars</b> !` },
  ],
  glossaire: [
    { cle: 'diveucl', mot: 'Division euclidienne', def: 'Effectuer la division euclidienne de a par b (b ≠ 0), c’est trouver les entiers q et r tels que a = b × q + r avec r &lt; b.' },
    { cle: 'dividende', mot: 'Dividende', def: 'Le nombre que l’on divise (a).' },
    { cle: 'diviseur', mot: 'Diviseur (dans une division)', def: 'Le nombre par lequel on divise (b).' },
    { cle: 'quotient', mot: 'Quotient', def: 'Le nombre de fois que le diviseur « entre » dans le dividende (q).' },
    { cle: 'reste', mot: 'Reste', def: 'Ce qu’il reste (r) ; il est toujours strictement plus petit que le diviseur.' },
    { cle: 'multiple', mot: 'Multiple', def: 'a est un multiple de b si a est dans la table de b, c’est-à-dire si a = b × k avec k entier.' },
    { cle: 'diviseurd', mot: 'Diviseur d’un nombre', def: 'b est un diviseur de a si le reste de la division euclidienne de a par b est 0.' },
    { cle: 'divisible', mot: 'Divisible', def: 'a est divisible par b si le reste de la division euclidienne de a par b est 0.' },
    { cle: 'criteres', mot: 'Critère de divisibilité', def: 'Règle qui permet de savoir si un nombre est divisible par 2, 3, 4, 5, 9 ou 10 sans poser la division.' },
  ]
};
