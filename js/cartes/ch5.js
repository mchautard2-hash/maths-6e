CARTES[5] = {
  astuce: `Pas de petit carré (codage) ? Alors je n’ai pas le droit de dire que l’angle est droit, même s’il en a l’air !`,
  branches: [
    { t: '[[secantes|Droites sécantes]]', h: `${FIG.secantes}<br>Elles ont un seul point commun.` },
    { t: '[[perp|Droites perpendiculaires]]', h: `${FIG.angleDroit}<br>Deux droites sécantes qui forment un [[angledroit|angle droit]].<br>On note (d) ⊥ (d'). On vérifie avec l'[[equerre|équerre]].` },
    { t: '[[para|Droites parallèles]]', h: `${FIG.paralleles}<br>Deux droites qui ne sont pas sécantes. On note (d) // (d').` },
    { t: 'Propriété 1', h: `Si deux droites sont ⊥ à une même troisième droite, alors elles sont parallèles entre elles.<br>(d₁) ⊥ (d₃) et (d₂) ⊥ (d₃) donc (d₁) // (d₂).` },
    { t: 'Propriété 2', h: `Si deux droites sont parallèles et si une troisième est ⊥ à l'une, alors elle est ⊥ à l'autre.<br>(d₁) // (d₂) et (d₃) ⊥ (d₁) donc (d₃) ⊥ (d₂).` },
    { t: 'Propriété 3', h: `Si deux droites sont parallèles à une même troisième, alors elles sont parallèles entre elles.<br>(d₁) // (d₃) et (d₂) // (d₃) donc (d₁) // (d₂).` },
    { t: 'Tracer une perpendiculaire', h: `Je place un côté de l'angle droit de l'équerre sur (d), je la fais glisser jusqu'à A, je trace et je code l'angle droit.` },
    { t: 'Tracer une parallèle', h: `Je trace (d') ⊥ (d) passant par A, puis (d'') ⊥ (d') passant par A : (d'') // (d) (propriété 1).` },
  ],
  glossaire: [
    { cle: 'secantes', mot: 'Droites sécantes', def: 'Deux droites qui n’ont qu’un seul point en commun.', fig: FIG.secantes },
    { cle: 'perp', mot: 'Droites perpendiculaires', def: 'Deux droites sécantes qui forment 4 angles droits. Notation : (d) ⊥ (d’).', fig: FIG.angleDroit },
    { cle: 'para', mot: 'Droites parallèles', def: 'Deux droites qui ne sont pas sécantes : elles ne se coupent jamais. Notation : (d) // (d’).', fig: FIG.paralleles },
    { cle: 'angledroit', mot: 'Angle droit (codage)', def: 'Angle formé par deux droites perpendiculaires ; on le code par un petit carré.', fig: FIG.angleDroit },
    { cle: 'equerre', mot: 'Équerre', def: 'Instrument qui possède un angle droit : il sert à tracer et à vérifier des perpendiculaires.' },
  ]
};
