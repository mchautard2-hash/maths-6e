CARTES[7] = {
  astuce: `Le diamètre, c’est 2 rayons mis bout à bout : d = 2 × r.`,
  branches: [
    { t: '[[cercle|Le cercle]]', h: `${FIG.cercle}<br>Tous les points à la distance r du [[centre]] O. Si M est sur le cercle, OM = r.` },
    { t: 'Vocabulaire du cercle', h: `[[rayon]] : relie le centre à un point du cercle ;<br>[[corde]] : relie deux points du cercle ;<br>[[diametre|diamètre]] : corde qui passe par le centre ;<br>[[arc]] : portion de cercle.<br><b>d = 2 × r</b> et <b>r = d ÷ 2</b>.` },
    { t: '[[disque|Le disque]]', h: `Points à une distance <b>inférieure ou égale</b> à r du centre : le cercle et son intérieur.<br>OM &lt; r : M est à l'intérieur ; OM &gt; r : à l'extérieur.` },
    { t: '[[polygone|Polygones]]', h: `Figure fermée dont les côtés sont des segments. [[sommet|Sommets]], [[cote|côtés]], [[diagonale|diagonales]].<br>3 triangle, 4 quadrilatère, 5 pentagone, 6 hexagone, 8 octogone, 10 décagone, 12 dodécagone.<br>On le nomme en lisant les sommets dans l'ordre.` },
    { t: 'Triangles particuliers', h: `[[isocele|Isocèle]] : 2 côtés égaux ; [[equilateral|équilatéral]] : 3 côtés égaux ;<br>[[rectangle]] : un angle droit (côté opposé : [[hypotenuse|hypoténuse]]) ;<br>rectangle isocèle : les deux à la fois.` },
    { t: 'Construire un triangle', h: `Croquis, puis le plus long côté à la règle, puis deux arcs de cercle au compas ; le 3<sup>e</sup> sommet est leur intersection.<br><b>Attention :</b> la plus grande longueur doit être plus petite que la somme des deux autres (7 cm, 3 cm, 2 cm : impossible).` },
  ],
  glossaire: [
    { cle: 'cercle', mot: 'Cercle', def: 'Le cercle de centre O et de rayon r est formé de tous les points situés à une distance égale à r du point O.', fig: FIG.cercle },
    { cle: 'centre', mot: 'Centre', def: 'Point situé à la même distance de tous les points du cercle.' },
    { cle: 'rayon', mot: 'Rayon', def: 'Segment qui relie le centre à un point du cercle ; c’est aussi sa longueur r.' },
    { cle: 'corde', mot: 'Corde', def: 'Segment qui relie deux points du cercle.' },
    { cle: 'diametre', mot: 'Diamètre', def: 'Corde qui passe par le centre ; sa longueur est le double du rayon.' },
    { cle: 'arc', mot: 'Arc de cercle', def: 'Portion de cercle comprise entre deux de ses points ; l’arc de G à H se note avec un petit arc au-dessus de GH.' },
    { cle: 'disque', mot: 'Disque', def: 'Ensemble des points situés à une distance inférieure ou égale à r du centre : le cercle et son intérieur.' },
    { cle: 'polygone', mot: 'Polygone', def: 'Figure fermée dont les côtés sont des segments.' },
    { cle: 'sommet', mot: 'Sommet', def: 'Extrémité commune à deux côtés consécutifs d’un polygone.' },
    { cle: 'cote', mot: 'Côté', def: 'Un des segments qui forment le polygone.' },
    { cle: 'diagonale', mot: 'Diagonale', def: 'Segment qui relie deux sommets non consécutifs.' },
    { cle: 'isocele', mot: 'Triangle isocèle', def: 'Triangle qui a deux côtés de même longueur. Ex. DSP isocèle en D : D est le sommet principal, [SP] la base.', fig: FIG.isocele },
    { cle: 'equilateral', mot: 'Triangle équilatéral', def: 'Triangle qui a ses trois côtés de même longueur.', fig: FIG.equilateral },
    { cle: 'rectangle', mot: 'Triangle rectangle', def: 'Triangle qui a un angle droit (codé par un petit carré).', fig: FIG.rectangle },
    { cle: 'hypotenuse', mot: 'Hypoténuse', def: 'Côté opposé à l’angle droit dans un triangle rectangle ; c’est le plus long côté.' },
  ]
};
