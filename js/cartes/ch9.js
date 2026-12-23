const FIG9 = {
  med: `<svg viewBox="0 0 150 84" width="150"><line x1="15" y1="52" x2="135" y2="52" stroke="#222" stroke-width="2"/><line x1="75" y1="4" x2="75" y2="80" stroke="#1d4f91" stroke-width="2"/><polyline points="75,42 85,42 85,52" fill="none" stroke="#222" stroke-width="1.6"/><g stroke="#222" stroke-width="1.8"><path d="M42 58 l6 -12 M102 58 l6 -12"/><path d="M11 48 l8 8 M19 48 l-8 8 M131 48 l8 8 M139 48 l-8 8"/></g><g font-size="12" text-anchor="middle"><text x="15" y="70">A</text><text x="135" y="70">B</text><text x="67" y="66">I</text><text x="88" y="14" fill="#1d4f91">(d)</text></g></svg>`,
  equi: `<svg viewBox="0 0 150 96" width="150"><line x1="20" y1="70" x2="130" y2="70" stroke="#222" stroke-width="2"/><line x1="75" y1="2" x2="75" y2="92" stroke="#1d4f91" stroke-width="2"/><path d="M75 20 L20 70 M75 20 L130 70" stroke="#222" stroke-width="1.6" fill="none"/><g stroke="#222" stroke-width="1.6"><path d="M43 39 l8 9 M47 36 l8 9 M107 39 l-8 9 M103 36 l-8 9"/></g><g font-size="12" text-anchor="middle"><text x="12" y="75">A</text><text x="139" y="75">B</text><text x="87" y="20">M</text></g></svg>`,
  circ: `<svg viewBox="0 0 120 108" width="120"><circle cx="60" cy="54" r="46" fill="none" stroke="#1d4f91" stroke-width="2"/><polygon points="45,10.500 19,75 103,70" fill="none" stroke="#222" stroke-width="2"/><g stroke="#1d4f91" stroke-width="1.2" stroke-dasharray="4 3"><path d="M60 54 L45 10.500 M60 54 L19 75 M60 54 L103 70"/></g><path d="M56 50 l8 8 M64 50 l-8 8" stroke="#222" stroke-width="1.8"/><g font-size="12" text-anchor="middle"><text x="38" y="11">A</text><text x="9" y="84">B</text><text x="113" y="78">C</text><text x="66" y="46">O</text></g></svg>`,
  dist: `<svg viewBox="0 0 150 84" width="150"><line x1="5" y1="62" x2="145" y2="62" stroke="#222" stroke-width="2"/><line x1="70" y1="10" x2="70" y2="62" stroke="#c0392b" stroke-width="3"/><path d="M70 10 L30 62 M70 10 L115 62" stroke="#777" stroke-width="1.4" stroke-dasharray="4 3" fill="none"/><polyline points="70,52 80,52 80,62" fill="none" stroke="#222" stroke-width="1.6"/><path d="M66 6 l8 8 M74 6 l-8 8" stroke="#222" stroke-width="1.8"/><g font-size="12" text-anchor="middle"><text x="57" y="14">A</text><text x="70" y="77">H</text><text x="136" y="56">(d)</text></g></svg>`,
  p1: `<svg viewBox="0 0 120 62" width="120"><line x1="5" y1="48" x2="115" y2="48" stroke="#222" stroke-width="1.6"/><path d="M35 4 V60 M85 4 V60" stroke="#222" stroke-width="2.6"/><path d="M35 38 h10 v10 M85 38 h10 v10" fill="none" stroke="#222" stroke-width="1.5"/></svg>`,
  p2: `<svg viewBox="0 0 120 56" width="120"><path d="M5 10 H115 M5 28 H115" stroke="#222" stroke-width="2.6"/><path d="M5 46 H115" stroke="#222" stroke-width="1.4"/></svg>`,
  p3: `<svg viewBox="0 0 120 62" width="120"><path d="M35 4 V60 M85 4 V60" stroke="#222" stroke-width="2.6"/><line x1="5" y1="48" x2="115" y2="48" stroke="#c0392b" stroke-width="2"/><path d="M35 38 h10 v10" fill="none" stroke="#222" stroke-width="1.5"/><path d="M85 38 h10 v10" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="2 2"/></svg>`,
};
CARTES[9] = {
  astuce: `« Ça se voit » n’est pas une preuve ! Je pars de l’énoncé et des codages, puis j’utilise une propriété du cours.`,
  branches: [
    { t: 'Propriété 1 : ⊥ et ⊥ → //', h: `${FIG9.p1}<div class="petit">2 droites <b>perpendiculaires</b> à une même troisième sont <b>parallèles</b> entre elles.</div>` },
    { t: 'Propriété 2 : // et // → //', h: `${FIG9.p2}<div class="petit">2 droites <b>parallèles</b> à une même troisième sont <b>parallèles</b> entre elles.</div>` },
    { t: 'Propriété 3 : // et ⊥ → ⊥', h: `${FIG9.p3}<div class="petit">Si 2 droites sont parallèles, toute droite ⊥ à l’une est <b>⊥ à l’autre</b>.</div>` },
    { t: '[[demo|Démontrer]] en 3 étapes', h: `<div class="petit"><b>Je sais que :</b> énoncé et codages<br><b>Propriété :</b> « Si… alors… »<br><b>Conclusion :</b> je réponds à la question</div>` },
    { t: '[[mediatrice|Médiatrice]] d’un segment', h: `${FIG9.med}<div class="petit">⊥ au segment <b>et</b> passe par son [[milieu]]</div>` },
    { t: 'À [[equidistant|égale distance]]', h: `${FIG9.equi}<div class="petit">M sur la médiatrice de [AB] → <b>MA = MB</b>, et si MA = MB → M sur la médiatrice</div>` },
    { t: '[[circonscrit|Cercle circonscrit]]', h: `${FIG9.circ}<div class="petit">3 médiatrices [[concourantes|concourantes]] en O : <b>OA = OB = OC</b></div>` },
    { t: '[[distance|Distance]] à une droite', h: `${FIG9.dist}<div class="petit">le plus court chemin : <b>AH</b>, avec (AH) ⊥ (d)</div>` },
  ],
  glossaire: [
    { cle: 'demo', mot: 'Démonstration', def: 'Texte qui prouve un résultat à partir de ce que l’on sait et des propriétés du cours, sans s’appuyer sur « ce que l’on voit ».' },
    { cle: 'mediatrice', mot: 'Médiatrice d’un segment', def: 'Droite perpendiculaire à ce segment et passant par son milieu.', fig: FIG9.med },
    { cle: 'milieu', mot: 'Milieu', def: 'Point du segment situé à égale distance de ses deux extrémités.', fig: FIG.memeLongueur },
    { cle: 'equidistant', mot: 'Équidistant', def: 'À égale distance. M est équidistant de A et de B quand MA = MB.', fig: FIG9.equi },
    { cle: 'concourantes', mot: 'Droites concourantes', def: 'Droites qui passent toutes par un même point.' },
    { cle: 'circonscrit', mot: 'Cercle circonscrit à un triangle', def: 'Cercle qui passe par les trois sommets du triangle. Son centre est le point commun aux trois médiatrices.', fig: FIG9.circ },
    { cle: 'distance', mot: 'Distance d’un point à une droite', def: 'Longueur du plus court chemin entre le point et la droite. On la mesure sur la perpendiculaire à la droite passant par le point.', fig: FIG9.dist },
  ]
};
