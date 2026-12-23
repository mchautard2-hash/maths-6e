CARTES[2] = {
  astuce: `Avant de poser un calcul, je cherche un ordre de grandeur : il me dira si mon résultat est cohérent.`,
  branches: [
    { t: 'Addition', h: `24 + 36 = 60 : 24 et 36 sont les [[terme|termes]], 60 est la [[somme]].<br>[[r1|Règle 1]] : on peut changer l'ordre des termes et les regrouper : 13 + 34 + 7 + 26 = (13 + 7) + (34 + 26) = 80.` },
    { t: 'Soustraction', h: `27 − 5 = 22 : 22 est la [[difference|différence]] de 27 et 5.<br>On ne peut <b>pas</b> changer l'ordre : on écrit le terme le plus grand en premier.<br>Une soustraction est une addition à trou : 5 + … = 27.` },
    { t: 'Poser une opération', h: `On aligne les unités sous les unités, les dizaines sous les dizaines…<br>On n'oublie pas les [[retenue|retenues]].<br>Vérification d'une soustraction : 136 + 78 = 214 donc 214 − 78 = 136.` },
    { t: 'Multiplication', h: `21 × 4 = 84 : 21 et 4 sont les [[facteur|facteurs]], 84 est le [[produit]].<br>[[r2|Règle 2]] : on peut changer l'ordre des facteurs : 4 × 36 × 25 = (4 × 25) × 36 = 3 600.<br>n × 0 = 0 ; n × 1 = n ; × 10, × 100 : on écrit 1 ou 2 zéros.` },
    { t: '[[odg|Ordre de grandeur]]', h: `On remplace chaque nombre par un nombre proche simple :<br>425 + 297 ≈ 400 + 300 = 700<br>251 × 23 ≈ 250 × 20 = 5 000.<br>Il permet de vérifier qu'un résultat est cohérent.` },
    { t: 'Résoudre un problème', h: `1. Lire l'énoncé ; 2. souligner les informations utiles ; 3. ce que je cherche ; 4. choisir l'opération : <b>assembler → +</b>, <b>enlever → −</b>, <b>répéter → ×</b> ; 5. phrase réponse.` },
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
