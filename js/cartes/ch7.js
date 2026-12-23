CARTES[7] = {
  astuce: `Le diamètre, c’est 2 rayons mis bout à bout : d = 2 × r.`,
  branches: [
    { t: '[[cercle|Le cercle]]', h: `<svg viewBox="0 0 230 116" width="230"><circle cx="70" cy="58" r="48" fill="none" stroke="#222" stroke-width="2"/><line x1="70" y1="58" x2="104" y2="24" stroke="#c0392b" stroke-width="3"/><line x1="22" y1="58" x2="118" y2="58" stroke="#1d4f91" stroke-width="3"/><line x1="38" y1="22" x2="52" y2="102" stroke="#1e7a3c" stroke-width="3"/><circle cx="70" cy="58" r="3" fill="#222"/><text x="64" y="74" font-size="12">O</text><g font-size="13" font-weight="bold"><text x="132" y="28" fill="#c0392b">— rayon</text><text x="132" y="62" fill="#1d4f91">— diamètre</text><text x="132" y="96" fill="#1e7a3c">— corde</text></g></svg><div class="def">tous les points à la même distance r du centre O : OM = r</div>` },
    { t: 'Rayon et diamètre', h: `<div class="exemple">d = 2 × r</div><div class="exemple">r = d ÷ 2</div><div class="petit">rayon 3 cm → diamètre 6 cm</div>` },
    { t: '[[disque|Le disque]]', h: `<svg viewBox="0 0 150 80" width="150"><circle cx="50" cy="40" r="32" fill="#dfe7f5" stroke="#222" stroke-width="2"/><g font-size="11"><path d="M46 36 l8 8 M54 36 l-8 8" stroke="#222" stroke-width="2"/><text x="56" y="34">N</text><path d="M78 36 l8 8 M86 36 l-8 8" stroke="#222" stroke-width="2"/><text x="90" y="34">M</text><path d="M118 36 l8 8 M126 36 l-8 8" stroke="#222" stroke-width="2"/><text x="130" y="34">P</text></g></svg><div class="petit">N dans le disque · M sur le cercle · P dehors</div><div class="def">points à une distance ≤ r de O (le cercle et son intérieur)</div>` },
    { t: '[[polygone|Polygones]]', h: `<div class="rangee"><figure><svg viewBox="0 0 40 36" width="40"><polygon points="20,3 37,33 3,33" fill="none" stroke="#222" stroke-width="2"/></svg>3 : triangle</figure><figure><svg viewBox="0 0 36 36" width="36"><rect x="4" y="4" width="28" height="28" fill="none" stroke="#222" stroke-width="2"/></svg>4 : quadrilatère</figure><figure><svg viewBox="0 0 40 38" width="40"><polygon points="20,3 37,15 31,35 9,35 3,15" fill="none" stroke="#222" stroke-width="2"/></svg>5 : pentagone</figure><figure><svg viewBox="0 0 40 36" width="40"><polygon points="11,3 29,3 38,18 29,33 11,33 2,18" fill="none" stroke="#222" stroke-width="2"/></svg>6 : hexagone</figure></div><div class="def">figure fermée dont les côtés sont des segments</div>` },
    { t: 'Triangles', h: `<div class="rangee"><figure>${FIG.isocele.replace('width="120"', 'width="58"')}[[isocele|isocèle]]</figure><figure>${FIG.equilateral.replace('width="120"', 'width="58"')}[[equilateral|équilatéral]]</figure><figure>${FIG.rectangle.replace('width="120"', 'width="58"')}[[rectangle]]</figure></div><div class="def">l’[[hypotenuse|hypoténuse]] est le côté opposé à l’angle droit</div>` },
    { t: 'Construire', h: `<svg viewBox="0 0 150 80" width="150"><line x1="15" y1="70" x2="135" y2="70" stroke="#222" stroke-width="2"/><path d="M40 20 A 60 60 0 0 1 75 12" fill="none" stroke="#1d4f91" stroke-width="1.6"/><path d="M78 14 A 70 70 0 0 1 110 26" fill="none" stroke="#1d4f91" stroke-width="1.6"/><line x1="15" y1="70" x2="76" y2="14" stroke="#222" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="135" y1="70" x2="76" y2="14" stroke="#222" stroke-width="1.5" stroke-dasharray="3 3"/><g font-size="11"><text x="5" y="78">A</text><text x="138" y="78">B</text><text x="72" y="10">C</text></g></svg><div class="petit">la règle pour le grand côté, le compas pour les deux autres</div><div class="def">possible seulement si la plus grande longueur &lt; la somme des deux autres</div>` },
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
