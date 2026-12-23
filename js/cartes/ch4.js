CARTES[4] = {
  astuce: `Le reste est toujours plus petit que le diviseur. Sinon, c’est que je peux encore en mettre un de plus !`,
  branches: [
    { t: '[[diveucl|Division euclidienne]]', h: `<table class="mini"><tr><td>52</td><td style="border-left:2px solid #222;border-bottom:2px solid #222">6</td></tr><tr><td>−48</td><td>8</td></tr><tr><td>4</td><td></td></tr></table>52 = 6 × 8 + 4 avec 4 &lt; 6.` },
    { t: 'Vocabulaire', h: `a = b × q + r avec r &lt; b<br>a : [[dividende]] ; b : [[diviseur]] ;<br>q : [[quotient]] ; r : [[reste]].` },
    { t: 'Attention', h: `52 = 7 × 6 + 10 est vrai, mais ce n'est <b>pas</b> la division euclidienne de 52 par 7 car 10 &gt; 7.<br>Le reste doit toujours être plus petit que le diviseur.` },
    { t: '[[multiple|Multiples]] et [[diviseurd|diviseurs]]', h: `15 = 3 × 5 + 0 : le reste est nul.<br>15 est un multiple de 5 ; 5 est un diviseur de 15 ; 15 est [[divisible]] par 5.<br>Diviseurs de 20 : 1 ; 2 ; 4 ; 5 ; 10 ; 20.` },
    { t: '[[criteres|Critères de divisibilité]]', h: `Un nombre est divisible :<br>• par 2 si son chiffre des unités est 0, 2, 4, 6 ou 8 ;<br>• par 5 s'il se termine par 0 ou 5 ; par 10 s'il se termine par 0 ;<br>• par 4 si le nombre formé par ses deux derniers chiffres l'est ;<br>• par 3 (ou par 9) si la somme de ses chiffres l'est.` },
    { t: 'Problèmes', h: `79 biscuits pour 5 enfants : 79 = 5 × 15 + 4 → 15 biscuits chacun, il en reste 4.<br>Pour des cars ou des boîtes, si le reste n'est pas nul il faut <b>un de plus</b> !` },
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
