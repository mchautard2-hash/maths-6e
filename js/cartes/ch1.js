CARTES[1] = {
  astuce: `Pour lire un grand nombre, je fais des paquets de 3 chiffres en partant de la droite !`,
  branches: [
    { t: 'Les [[classe|classes]]', h: `<table class="mini"><tr><th>millions</th><th>mille</th><th>unités</th></tr><tr><td>4 5</td><td>7 1 2</td><td>5 4 2</td></tr></table><div class="exemple">45 712 542</div><div class="petit">un espace entre chaque classe</div><div class="def">Chaque chiffre a une valeur selon son rang : dans 542, le 5 vaut 500.</div>` },
    { t: 'Écrire en lettres', h: `<div class="petit">des tirets partout !</div>300 → trois-cent<b>s</b><br>306 → trois-cent-six<br>80 → quatre-vingt<b>s</b><br>4 000 → quatre-mille <span class="petit">(jamais de s)</span><div class="def">« cent » et « vingt » prennent un s s’ils sont multipliés et ne sont pas suivis d’un autre nombre.</div>` },
    { t: '[[chiffrede|Chiffre]] ou [[nombrede|nombre]] ?', h: `<svg viewBox="0 0 250 92" width="250"><g font-size="26" font-weight="bold" fill="#1b2233" text-anchor="middle"><text x="70" y="44">5</text><text x="100" y="44" fill="#c0392b">1</text><text x="130" y="44">7</text><text x="160" y="44">3</text></g><circle cx="100" cy="35" r="15" fill="none" stroke="#c0392b" stroke-width="2"/><path d="M108 22 Q140 4 172 12" fill="none" stroke="#c0392b" stroke-width="1.5"/><text x="174" y="16" font-size="11" fill="#c0392b">chiffre des</text><text x="174" y="28" font-size="11" fill="#c0392b">centaines : 1</text><path d="M58 54 V62 H112 V54" fill="none" stroke="#1d4f91" stroke-width="2"/><text x="85" y="80" font-size="11" fill="#1d4f91" text-anchor="middle">nombre de centaines : 51</text></svg>` },
    { t: '[[decomposer|Décomposer]]', h: `<div class="exemple">304 = 3 × 100 + 4</div>52 384 = 52 × 1 000 + 384<div class="def">52 384 = 5 × 10 000 + 2 × 1 000 + 3 × 100 + 8 × 10 + 4</div>` },
    { t: '[[comparer|Comparer]]', h: `<div class="exemple">12 &lt; 15 &nbsp; 24 &gt; 21</div><div class="petit">la pointe du signe montre le plus petit</div>[[croissant|croissant]] : 3 &lt; 8 &lt; 12<br>[[decroissant|décroissant]] : 12 &gt; 8 &gt; 3<div class="def">Plus de chiffres → plus grand ; sinon on compare de gauche à droite.</div>` },
    { t: '[[encadrer|Encadrer]]', h: `${DESS.graduee(10, { 0: '1 400', 10: '1 500' }, { '1 423': 2.3 })}<div class="exemple">1 400 &lt; 1 423 &lt; 1 500</div><div class="def">à la centaine : entre deux centaines qui se suivent. [[intercaler|Intercaler]] : 1 410 &lt; 1 415 &lt; 1 420.</div>` },
    { t: 'Se repérer', h: `${DESS.graduee(4, { 0: '15', 4: '35' }, { A: 3 })}<div class="petit">4 intervalles entre 15 et 35 : (35 − 15) ÷ 4 = 5, chaque intervalle vaut 5</div>[[abscisse|abscisse]] de A : 30 → A(30)<div class="def">L’[[origine]] O a pour abscisse 0.</div>` },
  ],
  glossaire: [
    { cle: 'chiffre', mot: 'Chiffre', def: 'Un des dix symboles 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 qui servent à écrire les nombres (comme les lettres pour les mots).' },
    { cle: 'classe', mot: 'Classe', def: 'Groupe de trois chiffres (centaines, dizaines, unités) : classe des unités simples, des mille, des millions, des milliards.' },
    { cle: 'chiffrede', mot: 'Chiffre des…', def: 'Le chiffre écrit dans la colonne demandée. Dans 5 173, le chiffre des centaines est 1.' },
    { cle: 'nombrede', mot: 'Nombre de…', def: 'Le nombre formé par le chiffre du rang demandé et tous les chiffres à sa gauche. Dans 5 173, le nombre de centaines est 51.' },
    { cle: 'decomposer', mot: 'Décomposer', def: 'Écrire un nombre comme une somme qui fait apparaître la valeur de ses chiffres : 304 = 3 × 100 + 4.' },
    { cle: 'comparer', mot: 'Comparer', def: 'Dire si un nombre est inférieur (&lt;), supérieur (&gt;) ou égal (=) à un autre.' },
    { cle: 'croissant', mot: 'Ordre croissant', def: 'Du plus petit au plus grand : 3 &lt; 8 &lt; 12.' },
    { cle: 'decroissant', mot: 'Ordre décroissant', def: 'Du plus grand au plus petit : 12 &gt; 8 &gt; 3.' },
    { cle: 'encadrer', mot: 'Encadrer', def: 'Donner un nombre plus petit et un nombre plus grand que le nombre étudié : 1 400 &lt; 1 423 &lt; 1 500.' },
    { cle: 'intercaler', mot: 'Intercaler', def: 'Trouver un nombre compris entre deux nombres donnés.' },
    { cle: 'ddg', mot: 'Demi-droite graduée', def: 'Demi-droite sur laquelle on a reporté régulièrement, à partir de l’origine, une même longueur (l’unité).' },
    { cle: 'abscisse', mot: 'Abscisse', def: 'Nombre qui repère la position d’un point sur une demi-droite graduée. On écrit A(30).' },
  ]
};
