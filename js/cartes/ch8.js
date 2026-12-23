CARTES[8] = {
  astuce: `Dans une multiplication, je compte les chiffres après la virgule dans les deux nombres : le résultat en a autant !`,
  branches: [
    { t: 'Addition et soustraction', h: `On pose en [[aligner|alignant les virgules]] (unités sous unités, dixièmes sous dixièmes…) et on complète par des zéros : 12 = 12,00.<br>18,2 + 5,96 = 24,16 ; 12 − 4,37 = 7,63.` },
    { t: '× 10 ; 100 ; 1 000', h: `On décale la virgule de 1, 2 ou 3 rangs vers la <b>droite</b> (le nombre devient plus grand) :<br>2,75 × 10 = 27,5 ; 0,12 × 1 000 = 120.` },
    { t: '× 0,1 ; 0,01 ; 0,001', h: `On décale la virgule de 1, 2 ou 3 rangs vers la <b>gauche</b> (le nombre devient plus petit) :<br>14,4 × 0,1 = 1,44 ; 0,74 × 0,001 = 0,000 74.` },
    { t: '[[conversion|Conversions]]', h: `<table class="mini"><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr></table>Chaque unité vaut 10 fois celle de droite : 3,5 kg = 3 500 g ; 4,2 m = 420 cm.` },
    { t: 'Multiplication', h: `On calcule sans les virgules, puis on place dans le [[produit]] autant de chiffres après la virgule qu'il y en a dans les deux [[facteur|facteurs]] :<br>2,3 × 4,7 → 23 × 47 = 1 081 → 10,81.` },
    { t: '[[divdec|Division décimale]]', h: `On place la virgule au quotient quand on abaisse le chiffre des dixièmes ; on peut ajouter des zéros : 23 = 23,0.<br>23 ÷ 5 = 4,6 ; 2,96 ÷ 4 = 0,74.` },
    { t: '[[approchee|Valeurs approchées]]', h: `Si la division ne se termine pas, on donne une valeur approchée : 17 ÷ 3 ≈ 5,7 (au dixième) ; 100 ÷ 27 ≈ 3,70 (au centième).` },
    { t: '[[odg|Ordre de grandeur]]', h: `On vérifie la cohérence d'un résultat : 18,2 + 5,96 ≈ 18 + 6 = 24.` },
  ],
  glossaire: [
    { cle: 'aligner', mot: 'Aligner les virgules', def: 'Dans une addition ou une soustraction posée, les virgules sont les unes sous les autres pour que chaque chiffre soit sous un chiffre du même rang.' },
    { cle: 'conversion', mot: 'Convertir', def: 'Exprimer une mesure dans une autre unité ; on peut s’aider d’un tableau de conversion.' },
    { cle: 'produit', mot: 'Produit', def: 'Résultat d’une multiplication.' },
    { cle: 'facteur', mot: 'Facteurs', def: 'Nombres que l’on multiplie.' },
    { cle: 'divdec', mot: 'Division décimale', def: 'Division dont le quotient peut être un nombre décimal : on continue la division après la virgule.' },
    { cle: 'approchee', mot: 'Valeur approchée', def: 'Nombre proche du résultat exact, donné à l’unité, au dixième, au centième… (souvent l’arrondi).' },
    { cle: 'odg', mot: 'Ordre de grandeur', def: 'Calcul simple, fait de tête avec des nombres proches, qui donne une idée du résultat.' },
  ]
};
