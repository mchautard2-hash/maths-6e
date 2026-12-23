CARTES[8] = {
  astuce: `Dans une multiplication, je compte les chiffres après la virgule dans les deux nombres : le résultat en a autant !`,
  branches: [
    { t: '+ et −', h: `${Poser.addsub(18.2, 5.96, '+')}<div class="petit">j’[[aligner|aligne les virgules]] et je complète par des 0</div>` },
    { t: '× 10 ; 100 ; 1 000', h: `<div class="exemple">2,75 × 10 = 27,5</div><div class="petit">la virgule se décale vers la droite →</div>` },
    { t: '× 0,1 ; 0,01', h: `<div class="exemple">14,4 × 0,1 = 1,44</div><div class="petit">← la virgule se décale vers la gauche</div>` },
    { t: '[[conversion|Convertir]]', h: `<table class="mini"><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr><tr><td></td><td></td><td></td><td>4,</td><td>2</td><td>0</td><td></td></tr></table><div class="exemple">4,2 m = 420 cm</div><div class="def">chaque unité vaut 10 fois celle de droite</div>` },
    { t: 'Multiplier', h: `${Poser.mul(2.35, 4)}<div class="petit">2 + 0 = 2 chiffres après la virgule</div><div class="def">235 × 4 = 940, donc 2,35 × 4 = 9,40 = 9,4</div>` },
    { t: '[[divdec|Diviser]]', h: `${Poser.div(23, 5, 1)}<div class="petit">j’ajoute un 0 : 23 = 23,0</div><div class="def">la virgule du quotient se place quand on abaisse le chiffre des dixièmes</div>` },
    { t: '[[approchee|Valeur approchée]]', h: `<div class="exemple">17 ÷ 3 = 5,666…</div>≈ 5,7 au dixième` },
    { t: '[[odg|Vérifier]]', h: `<div class="exemple">18,2 + 5,96 ≈ 18 + 6 = 24</div><div class="petit">mon résultat 24,16 est cohérent</div>` },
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
