CARTES[1] = {
  astuce: `Pour lire un grand nombre, je fais des paquets de 3 chiffres en partant de la droite !`,
  branches: [
    { t: 'Définition', h: `On écrit les nombres avec 10 [[chiffre|chiffres]] : 0, 1, 2, …, 9.<br>On regroupe par paquets de 10 et on range les chiffres en [[classe|classes]] de 3 :<table class="mini"><tr><th>milliards</th><th>millions</th><th>mille</th><th>unités</th></tr><tr><td>c d u</td><td>c d u</td><td>c d u</td><td>c d u</td></tr></table>` },
    { t: 'Écrire', h: `<b>En chiffres :</b> un espace entre chaque classe, en partant des unités : 45 712 542.<br><b>En lettres :</b> des traits d'union partout ; « mille » invariable ; « cent » et « vingt » prennent un s s'ils sont multipliés et non suivis d'un nombre (trois-cents, quatre-vingts mais trois-cent-six) ; million(s), milliard(s).` },
    { t: '[[chiffrede|Chiffre de]] / [[nombrede|Nombre de]]', h: `Dans 5 173 :<br>• 1 est le <b>chiffre</b> des centaines (on lit la colonne) ;<br>• 51 est le <b>nombre</b> de centaines (le chiffre et tous ceux à sa gauche).` },
    { t: '[[decomposer|Décomposer]]', h: `52 384 = 5 × 10 000 + 2 × 1 000 + 3 × 100 + 8 × 10 + 4<br>ou 52 384 = 52 × 1 000 + 384.` },
    { t: '[[comparer|Comparer]] et ranger', h: `Le nombre qui a le plus de chiffres est le plus grand ; sinon on compare les chiffres de gauche à droite.<br>12 &lt; 15 ; 24 &gt; 21 ; 0125 = 125.<br>[[croissant|Ordre croissant]] : du plus petit au plus grand ; [[decroissant|décroissant]] : l'inverse.` },
    { t: '[[encadrer|Encadrer]] et [[intercaler|intercaler]]', h: `1 420 &lt; 1 423 &lt; 1 430 (à la dizaine près)<br>1 400 &lt; 1 423 &lt; 1 500 (à la centaine près)<br>3 425 &lt; <b>3 486</b> &lt; 3 537 : 3 486 est intercalé.` },
    { t: 'Se repérer', h: `Sur une [[ddg|demi-droite graduée]], on cherche d'abord la valeur d'une graduation, puis on compte.<br>Exemple : entre 15 et 35 il y a 4 intervalles égaux : (35 − 15) ÷ 4 = 5. Le point A, placé 3 intervalles après 15, a pour [[abscisse]] 15 + 3 × 5 = 30 : A(30).` },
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
