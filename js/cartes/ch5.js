CARTES[5] = {
  astuce: `Pas de petit carré (codage) ? Alors je n’ai pas le droit de dire que l’angle est droit, même s’il en a l’air !`,
  branches: [
    { t: '[[secantes|Sécantes]]', h: `${FIG.secantes}<div class="petit">un seul point commun</div><div class="def">elles se coupent en un point : le point d’intersection</div>` },
    { t: '[[perp|Perpendiculaires]] ⊥', h: `${FIG.angleDroit}<div class="petit">un [[angledroit|angle droit]] codé ; on vérifie à l’[[equerre|équerre]]</div><div class="def">deux droites sécantes qui forment un angle droit : (d) ⊥ (d′)</div>` },
    { t: '[[para|Parallèles]] //', h: `${FIG.paralleles}<div class="petit">elles ne se coupent jamais</div><div class="def">elles ne sont pas sécantes : (d) // (d′)</div>` },
    { t: 'Propriété 1', h: `<svg viewBox="0 0 120 70" width="120"><line x1="5" y1="58" x2="115" y2="58" stroke="#222" stroke-width="2"/><line x1="35" y1="5" x2="35" y2="66" stroke="#222" stroke-width="2"/><line x1="85" y1="5" x2="85" y2="66" stroke="#222" stroke-width="2"/><polyline points="35,48 45,48 45,58" fill="none" stroke="#222" stroke-width="1.5"/><polyline points="85,48 95,48 95,58" fill="none" stroke="#222" stroke-width="1.5"/></svg><div class="petit">2 droites ⊥ à la même droite → <b>//</b></div>` },
    { t: 'Propriété 2', h: `<svg viewBox="0 0 120 70" width="120"><line x1="5" y1="20" x2="115" y2="20" stroke="#222" stroke-width="2"/><line x1="5" y1="52" x2="115" y2="52" stroke="#222" stroke-width="2"/><line x1="60" y1="4" x2="60" y2="68" stroke="#c0392b" stroke-width="2"/><polyline points="60,10 70,10 70,20" fill="none" stroke="#222" stroke-width="1.5"/><polyline points="60,42 70,42 70,52" fill="none" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="2 2"/></svg><div class="petit">2 droites // et une ⊥ à l’une → <b>⊥ à l’autre</b></div>` },
    { t: 'Propriété 3', h: `<svg viewBox="0 0 120 64" width="120"><line x1="5" y1="10" x2="115" y2="10" stroke="#222" stroke-width="2"/><line x1="5" y1="32" x2="115" y2="32" stroke="#222" stroke-width="2"/><line x1="5" y1="54" x2="115" y2="54" stroke="#222" stroke-width="2"/></svg><div class="petit">2 droites // à la même droite → <b>//</b></div>` },
    { t: 'Tracer ⊥ (équerre)', h: `<svg viewBox="0 0 120 70" width="120"><line x1="5" y1="60" x2="115" y2="60" stroke="#222" stroke-width="2"/><path d="M40 60 V12 L70 60 Z" fill="#dfe7f5" stroke="#1d4f91" stroke-width="2"/><path d="M36 20 l8 8 M44 20 l-8 8" stroke="#c0392b" stroke-width="2"/><text x="50" y="18" font-size="11">A</text></svg><div class="petit">un côté sur (d), on glisse jusqu’à A</div>` },
    { t: 'Tracer //', h: `<div class="petit">deux perpendiculaires de suite :</div><div class="exemple">(d′) ⊥ (d) et (d″) ⊥ (d′)</div>donc (d″) // (d)` },
  ],
  glossaire: [
    { cle: 'secantes', mot: 'Droites sécantes', def: 'Deux droites qui n’ont qu’un seul point en commun.', fig: FIG.secantes },
    { cle: 'perp', mot: 'Droites perpendiculaires', def: 'Deux droites sécantes qui forment 4 angles droits. Notation : (d) ⊥ (d’).', fig: FIG.angleDroit },
    { cle: 'para', mot: 'Droites parallèles', def: 'Deux droites qui ne sont pas sécantes : elles ne se coupent jamais. Notation : (d) // (d’).', fig: FIG.paralleles },
    { cle: 'angledroit', mot: 'Angle droit (codage)', def: 'Angle formé par deux droites perpendiculaires ; on le code par un petit carré.', fig: FIG.angleDroit },
    { cle: 'equerre', mot: 'Équerre', def: 'Instrument qui possède un angle droit : il sert à tracer et à vérifier des perpendiculaires.' },
  ]
};
