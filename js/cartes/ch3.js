CARTES[3] = {
  astuce: `Crochet = ça s’arrête ; parenthèse = ça continue. [AB], (AB), [AB)… je regarde de quel côté !`,
  branches: [
    { t: '[[segment|Segment]] [AB]', h: `${FIG.segment}<div class="petit">il s’arrête en A et en B</div><div class="def">sa [[longueur]] se note AB (sans crochets)</div>` },
    { t: '[[droite|Droite]] (AB)', h: `${FIG.droite}<div class="petit">elle ne s’arrête jamais</div><div class="def">par deux points distincts passe une seule droite</div>` },
    { t: '[[demidroite|Demi-droite]] [AB)', h: `${FIG.demiDroite}<div class="petit">elle part de A, son [[origine]]</div>` },
    { t: '∈ ou ∉ ?', h: `<svg viewBox="0 0 200 40" width="200"><line x1="5" y1="20" x2="195" y2="20" stroke="#222" stroke-width="2"/><g stroke="#222" stroke-width="2"><line x1="40" y1="14" x2="40" y2="26"/><line x1="120" y1="14" x2="120" y2="26"/></g><path d="M76 15 l8 10 M84 15 l-8 10 M161 15 l8 10 M169 15 l-8 10" stroke="#c0392b" stroke-width="2"/><g font-size="12" text-anchor="middle"><text x="40" y="38">A</text><text x="80" y="38" fill="#c0392b">C</text><text x="120" y="38">B</text><text x="165" y="38" fill="#c0392b">E</text></g></svg><div class="exemple">C ∈ [AB] &nbsp; E ∉ [AB]</div><div class="petit">A, B, C, E sont [[alignes|alignés]]</div>` },
    { t: '[[secantes|Sécantes]]', h: `${FIG.secantes}<div class="petit">elles se coupent en I, leur [[intersection|point d’intersection]]</div><div class="def">deux droites sécantes ont un seul point commun</div>` },
    { t: '[[milieu|Milieu]]', h: `${FIG.memeLongueur}<div class="exemple">I ∈ [AB] et AI = IB</div><div class="petit">même [[codage]] = même [[longueur]]</div><div class="def">AB = 6 cm → AI = IB = 3 cm</div>` },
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
