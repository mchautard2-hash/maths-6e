// ===== Tâches complexes guidées (étapes à réponse numérique) =====
const TACHES = [
  { ch: [2, 4, 8], titre: 'Le goûter de la classe', intro: 'Ta classe de <b>28 élèves</b> organise un goûter. Chaque élève mange <b>2 gâteaux</b> et boit <b>25 cL</b> de jus. Les gâteaux sont vendus par paquets de <b>12</b> à <b>2,35 €</b> le paquet ; le jus en bouteilles de <b>1,5 L</b> à <b>1,20 €</b> la bouteille. Quel sera le prix total ?',
    etapes: [
      { q: 'Combien de gâteaux faut-il en tout ?', r: 56, indice: 'Chaque élève en mange 2 : multiplie.', expl: '28 × 2 = 56 gâteaux.' },
      { q: 'Combien de paquets de 12 faut-il acheter ?', r: 5, indice: 'Fais la division euclidienne de 56 par 12. S’il reste des gâteaux, il faut un paquet de plus !', expl: '56 = 12 × 4 + 8 : 4 paquets ne suffisent pas (il manque 8 gâteaux), il faut 5 paquets.' },
      { q: 'Combien coûtent les gâteaux (en €) ?', r: 11.75, unite: '€', indice: '5 paquets à 2,35 € : multiplie un décimal par un entier.', expl: '5 × 2,35 = 11,75 €.' },
      { q: 'Quelle quantité de jus faut-il, en litres ?', r: 7, unite: 'L', indice: '25 cL = 0,25 L. Multiplie par le nombre d’élèves.', expl: '28 × 0,25 = 7 L.' },
      { q: 'Combien de bouteilles de 1,5 L faut-il acheter ?', r: 5, indice: '4 bouteilles font 4 × 1,5 = 6 L : est-ce assez ?', expl: '4 × 1,5 = 6 L, c’est moins que 7 L ; 5 × 1,5 = 7,5 L suffit : il faut 5 bouteilles.' },
      { q: 'Quel est le prix total du goûter (en €) ?', r: 17.75, unite: '€', indice: 'Jus : 5 × 1,20 €. Puis ajoute le prix des gâteaux.', expl: 'Jus : 5 × 1,20 = 6 € ; total : 11,75 + 6 = 17,75 €.' },
    ], fin: 'Le goûter coûtera <b>17,75 €</b>. Bravo, tu as résolu une tâche complexe en 6 étapes !' },
  { ch: [2, 4], titre: 'La sortie au zoo', intro: 'Le collège emmène <b>127 élèves</b> et <b>9 adultes</b> au zoo. Les cars ont <b>50 places</b> et la location d’un car coûte <b>350 €</b>. Un billet coûte <b>8 €</b> pour un élève et <b>12 €</b> pour un adulte. Quel est le coût total de la sortie ?',
    etapes: [
      { q: 'Combien de personnes partent en tout ?', r: 136, indice: 'Élèves + adultes.', expl: '127 + 9 = 136 personnes.' },
      { q: 'Combien de cars faut-il réserver ?', r: 3, indice: 'Division euclidienne de 136 par 50 ; attention au reste !', expl: '136 = 50 × 2 + 36 : 2 cars pleins et 36 personnes restantes, donc 3 cars.' },
      { q: 'Combien coûtent les cars (en €) ?', r: 1050, unite: '€', indice: '3 cars à 350 €.', expl: '3 × 350 = 1 050 €.' },
      { q: 'Combien coûtent tous les billets (en €) ?', r: 1124, unite: '€', indice: 'Billets élèves : 127 × 8 ; billets adultes : 9 × 12. Puis additionne.', expl: '127 × 8 = 1 016 € ; 9 × 12 = 108 € ; 1 016 + 108 = 1 124 €.' },
      { q: 'Quel est le coût total de la sortie (en €) ?', r: 2174, unite: '€', indice: 'Cars + billets.', expl: '1 050 + 1 124 = 2 174 €.' },
    ], fin: 'La sortie coûte <b>2 174 €</b>. Ordre de grandeur pour vérifier : 1 000 + 1 100 = 2 100. Cohérent !' },
  { ch: [6, 8], titre: 'Le relais 4 × 100 m', intro: 'Quatre coureurs font un relais. Leurs temps : <b>12,8 s</b> ; <b>13,05 s</b> ; <b>12,95 s</b> ; <b>13,2 s</b>. Le record du collège est de <b>52,1 s</b>. L’équipe a-t-elle battu le record ?',
    etapes: [
      { q: 'Quel est le temps du coureur le plus rapide (en s) ?', r: 12.8, unite: 's', indice: 'Le plus rapide a le plus petit temps. Compare les parties entières, puis les dixièmes…', expl: '12,8 &lt; 12,95 &lt; 13,05 &lt; 13,2 : le plus rapide a couru en 12,8 s.' },
      { q: 'Quel est le temps total de l’équipe (en s) ?', r: 52, unite: 's', indice: 'Additionne les quatre temps en alignant les virgules (12,80 + 13,05 + …).', expl: '12,80 + 13,05 + 12,95 + 13,20 = 52,00 s.' },
      { q: 'De combien de secondes le record est-il battu ?', r: 0.1, unite: 's', indice: 'Calcule l’écart entre 52,1 et le temps de l’équipe.', expl: '52 &lt; 52,1 : le record est battu ; 52,1 − 52 = 0,1 s.' },
    ], fin: 'Record battu de <b>0,1 s</b>, c’est-à-dire un dixième de seconde !' },
  { ch: [4], titre: 'Le code du cadenas', intro: 'Le code d’un cadenas est un nombre de 3 chiffres compris entre 200 et 300. Il est <b>divisible par 5</b>, <b>divisible par 9</b> et il est <b>pair</b>. Trouve le code !',
    etapes: [
      { q: 'Quel est le chiffre des unités du code ?', r: 0, indice: 'Divisible par 5 : il finit par 0 ou 5. Pair : il finit par 0, 2, 4, 6 ou 8.', expl: 'Le seul chiffre commun aux deux listes est 0.' },
      { q: 'Le chiffre des centaines est 2. Quel est le chiffre des dizaines ?', r: 7, indice: 'Divisible par 9 : la somme des chiffres 2 + ? + 0 doit être un multiple de 9.', expl: '2 + 7 + 0 = 9, multiple de 9 (avec 2 + ? + 0 = 18, il faudrait ? = 16, impossible).' },
      { q: 'Quel est le code ?', r: 270, indice: 'Assemble les chiffres trouvés.', expl: '270 : il finit par 0 (divisible par 5 et pair) et 2 + 7 + 0 = 9.' },
    ], fin: 'Le code est <b>270</b>. Vérification : 270 = 5 × 54 = 9 × 30 = 2 × 135.' },
  { ch: [8, 6], titre: 'Les crêpes de la classe', intro: 'Pour <b>4 personnes</b>, une recette de crêpes demande <b>250 g</b> de farine, <b>0,5 L</b> de lait et <b>3 œufs</b>. On veut faire des crêpes pour <b>12 personnes</b>. La farine coûte <b>1,15 €</b> le kilogramme.',
    etapes: [
      { q: 'Combien de fois faut-il faire la recette ?', r: 3, indice: '12 personnes, c’est combien de fois 4 personnes ?', expl: '12 = 4 × 3 : il faut faire 3 fois la recette.' },
      { q: 'Quelle masse de farine faut-il (en g) ?', r: 750, unite: 'g', indice: '3 fois 250 g.', expl: '3 × 250 = 750 g.' },
      { q: 'Quel volume de lait faut-il (en L) ?', r: 1.5, unite: 'L', indice: '3 fois 0,5 L.', expl: '3 × 0,5 = 1,5 L.' },
      { q: 'Combien d’œufs faut-il ?', r: 9, indice: '3 fois 3 œufs.', expl: '3 × 3 = 9 œufs.' },
      { q: 'Convertis la masse de farine en kg.', r: 0.75, unite: 'kg', indice: '1 kg = 1 000 g : de g à kg, la virgule se décale de 3 rangs vers la gauche.', expl: '750 g = 0,75 kg.' },
      { q: 'Combien coûte cette farine (en €, arrondi au centième) ?', r: 0.86, unite: '€', indice: 'Calcule 0,75 × 1,15 puis arrondis au centième.', expl: '0,75 × 1,15 = 0,8625 ; le chiffre des millièmes est 2, donc l’arrondi au centième est 0,86 €.' },
    ], fin: 'Il faut 750 g de farine, 1,5 L de lait et 9 œufs ; la farine coûte environ <b>0,86 €</b>.' },
  { ch: [7, 3], titre: 'L’arroseur du jardin', intro: 'Un arroseur placé en O arrose tous les points situés à <b>4 m au plus</b> de O : il arrose un disque de centre O et de rayon 4 m. Un banc est à <b>3,5 m</b> de O, un arbre à <b>4 m</b> et le portail à <b>6 m</b>.',
    etapes: [
      { q: 'Quel est le diamètre de la zone arrosée (en m) ?', r: 8, unite: 'm', indice: 'Le diamètre est le double du rayon.', expl: 'd = 2 × r = 2 × 4 = 8 m.' },
      { q: 'Combien d’objets parmi le banc, l’arbre et le portail sont arrosés ?', r: 2, indice: 'Un point est dans le disque si sa distance à O est inférieure ou égale à 4 m.', expl: 'Banc : 3,5 ≤ 4, arrosé ; arbre : 4 ≤ 4, arrosé (il est sur le cercle) ; portail : 6 &gt; 4, pas arrosé. Donc 2 objets.' },
      { q: 'De combien de mètres faudrait-il augmenter le rayon pour arroser aussi le portail ?', r: 2, unite: 'm', indice: 'Le rayon doit atteindre la distance du portail.', expl: '6 − 4 = 2 m (rayon de 6 m).' },
    ], fin: 'Avec un rayon de 6 m, le disque arrosé contiendrait le portail, qui serait alors sur le cercle.' },
  { ch: [1], titre: 'Le nombre mystère', intro: 'Je suis un nombre de 7 chiffres. Mon nombre de milliers est <b>4 025</b>. Mon chiffre des dizaines est <b>3</b>, mon chiffre des centaines est le <b>double</b> de mon chiffre des dizaines et mon chiffre des unités est <b>0</b>.',
    etapes: [
      { q: 'Quel est mon chiffre des millions ?', r: 4, indice: 'Le nombre de milliers donne tous les chiffres jusqu’à celui des unités de mille : 4 025 milliers.', expl: '4 025 milliers : les chiffres sont 4 (millions), 0, 2, 5 (unités de mille).' },
      { q: 'Quel est mon chiffre des centaines ?', r: 6, indice: 'Le double de 3.', expl: '2 × 3 = 6.' },
      { q: 'Qui suis-je ?', r: 4025630, indice: 'Écris 4 025 puis les chiffres des centaines, des dizaines et des unités.', expl: '4 025 630.' },
    ], fin: 'Je suis <b>4 025 630</b> : quatre-millions-vingt-cinq-mille-six-cent-trente.' },
];
