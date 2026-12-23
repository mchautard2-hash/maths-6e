CARTES[3] = {
  astuce: `Crochet = ça s’arrête ; parenthèse = ça continue. [AB], (AB), [AB)… je regarde de quel côté !`,
  branches: [
    { t: 'Point', h: `Un [[point]] se représente par une croix et se nomme par une lettre majuscule : ×A.<br>Deux points [[distinct|distincts]] ne sont pas au même endroit.` },
    { t: '[[segment|Segment]] [AB]', h: `${FIG.segment}<br>Il s'arrête en A et en B (ses extrémités). Notation : [AB] ou [BA]. Sa [[longueur]] se note AB.` },
    { t: '[[droite|Droite]] (AB)', h: `${FIG.droite}<br>Elle passe par A et B et ne s'arrête pas. Notation : (AB) ou (BA), ou une lettre : (d).` },
    { t: '[[demidroite|Demi-droite]] [AB)', h: `${FIG.demiDroite}<br>Elle a une [[origine]], A, et passe par B. Le crochet est du côté de l'origine.` },
    { t: '∈ et ∉', h: `[[appartient|∈]] : « appartient à » ; ∉ : « n'appartient pas à ».<br>Si C est entre A et B sur (AB) : C ∈ [AB], C ∈ (AB).<br>Trois points sur une même droite sont [[alignes|alignés]].` },
    { t: '[[secantes|Droites sécantes]]', h: `Elles se coupent en un seul point, leur [[intersection|point d'intersection]].` },
    { t: '[[milieu|Milieu]] d’un segment', h: `${FIG.memeLongueur}<br>I ∈ [AB] et AI = IB. Le [[codage]] (mêmes petits traits) indique des longueurs égales.` },
  ],
  glossaire: [
    { cle: 'point', mot: 'Point', def: 'Endroit précis du plan, représenté par une croix et nommé par une lettre majuscule.' },
    { cle: 'distinct', mot: 'Points distincts', def: 'Points qui ne sont pas au même endroit.' },
    { cle: 'segment', mot: 'Segment [AB]', def: 'Portion de droite limitée par deux points A et B, appelés ses extrémités.', fig: FIG.segment },
    { cle: 'droite', mot: 'Droite (AB)', def: 'Ligne droite illimitée des deux côtés qui passe par A et B.', fig: FIG.droite },
    { cle: 'demidroite', mot: 'Demi-droite [AB)', def: 'Partie de la droite (AB) qui commence en A (son origine) et passe par B ; elle est illimitée du côté de B.', fig: FIG.demiDroite },
    { cle: 'origine', mot: 'Origine', def: 'Point où commence une demi-droite.' },
    { cle: 'longueur', mot: 'Longueur AB', def: 'Distance entre A et B, c’est-à-dire longueur du segment [AB] (sans crochets : AB = 5 cm).' },
    { cle: 'appartient', mot: '∈ (appartient à)', def: 'C ∈ (d) signifie que le point C est sur la droite (d). Le contraire se note ∉.' },
    { cle: 'alignes', mot: 'Points alignés', def: 'Points qui appartiennent à une même droite.' },
    { cle: 'secantes', mot: 'Droites sécantes', def: 'Deux droites qui se coupent en un seul point.', fig: FIG.secantes },
    { cle: 'intersection', mot: 'Point d’intersection', def: 'Point commun à deux droites sécantes.' },
    { cle: 'milieu', mot: 'Milieu', def: 'Point d’un segment qui le partage en deux segments de même longueur : I ∈ [AB] et AI = IB.', fig: FIG.memeLongueur },
    { cle: 'codage', mot: 'Codage', def: 'Signes dessinés sur une figure pour donner une information : mêmes petits traits = même longueur ; petit carré = angle droit.', fig: FIG.memeLongueur },
  ]
};
