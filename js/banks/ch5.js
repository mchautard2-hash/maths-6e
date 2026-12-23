// Chapitre 5 : Droites perpendiculaires et parallèles
(() => {
const { ri, pick, fr, qcm, shuffle } = U;
const D = ['(d)', "(d')", '(d₁)', '(d₂)', '(d₃)', '(Δ)'];
// figure : deux droites ; type 'perp' (codée), 'par', 'sec'
function fig2(type) {
  const W = 420, H = 200, a = ri(-30, 30) * Math.PI / 180;
  const u = [Math.cos(a), Math.sin(a)], c = [210, 100];
  const p1 = [c[0] - u[0] * 150, c[1] - u[1] * 150], p2 = [c[0] + u[0] * 150, c[1] + u[1] * 150];
  let s = G.through(p1, p2, W, H, { w: 2.5 }), v, l2;
  if (type === 'perp') { v = [-u[1], u[0]]; s += G.through(c, [c[0] + v[0], c[1] + v[1]], W, H, { w: 2.5 }) + G.rightAngle(c[0], c[1], u[0], u[1], v[0], v[1], 14); l2 = [c[0] - v[0] * 85 + 22, c[1] - v[1] * 85]; }
  else if (type === 'sec') { const b = a + (ri(0, 1) ? 1 : -1) * ri(35, 65) * Math.PI / 180; v = [Math.cos(b), Math.sin(b)]; if (v[1] > 0) v = [-v[0], -v[1]]; s += G.through(c, [c[0] + v[0], c[1] + v[1]], W, H, { w: 2.5 }); l2 = [c[0] + v[0] * 85 + 24, c[1] + v[1] * 85]; }
  else { const off = [-u[1] * 60, u[0] * 60]; s += G.through([p1[0] + off[0], p1[1] + off[1]], [p2[0] + off[0], p2[1] + off[1]], W, H, { w: 2.5 }); l2 = [p2[0] + off[0] - 10, p2[1] + off[1] - 10]; }
  const cl = (p) => [Math.max(25, Math.min(W - 25, p[0])), Math.max(16, Math.min(H - 6, p[1]))];
  s += G.text(...cl([p2[0] - 10, p2[1] - 10]), '(d)') + G.text(...cl(l2), "(d')");
  return G.wrap(s, W, H);
}
// quadrillage : (d) donnée par un vecteur entier ; propositions de droites
function grille(rel) {
  const W = 360, H = 240, st = 24; let s = '';
  for (let x = 0; x <= W; x += st) s += G.line(x, 0, x, H, { c: '#ccc', w: 1 });
  for (let y = 0; y <= H; y += st) s += G.line(0, y, W, y, { c: '#ccc', w: 1 });
  const vs = [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2], [3, 1], [1, 3]];
  const v = pick(vs.slice(2)), perp = [-v[1], v[0]];
  const others = vs.filter(w => w[0] * v[1] - w[1] * v[0] !== 0 && w[0] * v[0] + w[1] * v[1] !== 0);
  const P = (i, j) => [i * st, j * st];
  const origin = [3, 5];
  s += G.through(P(...origin), P(origin[0] + v[0], origin[1] + v[1]), W, H, { w: 3 }) + `<rect x="${W - 96}" y="${H - 24}" width="92" height="20" fill="white" stroke="#999"/>` + G.text(W - 50, H - 9, '(d) en gras', { s: 13 });
  const target = rel === 'perp' ? perp : v;
  const choices = shuffle([target, ...shuffle(others).slice(0, 2)]);
  const names = ['(a)', '(b)', '(c)'], dashes = ['', '7 5', '2 4'];
  const starts = [[9, 2], [11, 6], [6, 8]];
  choices.forEach((w, k) => {
    const o = starts[k];
    s += G.through(P(...o), P(o[0] + w[0], o[1] + w[1]), W, H, { w: 2, dash: dashes[k], c: '#333' });
    s += `<rect x="${o[0] * st - 16}" y="${o[1] * st - 11}" width="32" height="20" fill="white"/>` + G.text(o[0] * st, o[1] * st + 5, names[k], { s: 14, b: 1 });
  });
  const good = names[choices.indexOf(target)];
  return { svg: G.wrap(s, W, H), good, names };
}
BANKS[5] = [
  { id: 'defs', nom: 'Définitions et notations', partie: 'I – Définitions',
    gen(l) {
      const T = [
        ['Deux droites sécantes sont deux droites qui…', 'ont un seul point commun', ['n’ont aucun point commun', 'forment un angle droit', 'sont confondues'], 'Définition du cours : deux droites sécantes sont deux droites qui n’ont qu’un seul point en commun (leur point d’intersection).'],
        ['Deux droites perpendiculaires sont deux droites sécantes qui…', 'forment un angle droit', ['n’ont aucun point commun', 'se coupent en deux points', 'ont la même longueur'], 'Deux droites perpendiculaires sont sécantes et forment 4 angles droits. On le code avec un petit carré.'],
        ['Deux droites parallèles sont deux droites qui…', 'ne sont pas sécantes', ['forment un angle droit', 'se coupent loin', 'ont un seul point commun'], 'Deux droites parallèles ne se coupent jamais, même si on les prolonge : elles ne sont pas sécantes.'],
        ["Comment note-t-on « (d) est perpendiculaire à (d') » ?", "(d) ⊥ (d')", ["(d) // (d')", "(d) = (d')", "(d) ∈ (d')"], 'Le symbole ⊥ (un angle droit) signifie « est perpendiculaire à » ; le symbole // signifie « est parallèle à ».'],
        ["Comment note-t-on « (d) est parallèle à (d') » ?", "(d) // (d')", ["(d) ⊥ (d')", "(d) ≠ (d')", "(d) ∈ (d')"], 'Le symbole // (deux traits parallèles) signifie « est parallèle à » ; ⊥ signifie « est perpendiculaire à ».'],
        ['Quel instrument permet de vérifier que deux droites sont perpendiculaires ?', 'l’équerre', ['le compas', 'le rapporteur seul', 'la gomme'], 'L’équerre possède un angle droit : on le place sur le point d’intersection pour vérifier.'],
      ];
      const t = l === 1 ? pick(T.slice(3)) : pick(T.slice(0, 3));
      return qcm(...t);
    } },
  { id: 'reconnaitre', nom: 'Reconnaître sur une figure', partie: 'I – Définitions',
    gen(l) {
      const type = pick(['perp', 'par', 'sec']);
      const good = { perp: 'perpendiculaires', par: 'parallèles', sec: 'sécantes mais pas perpendiculaires' }[type];
      return qcm(`Comment semblent être les droites (d) et (d') ?`, good, ['perpendiculaires', 'parallèles', 'sécantes mais pas perpendiculaires'],
        type === 'perp' ? `Le codage (le petit carré) indique un angle droit : (d) ⊥ (d').` : type === 'par' ? `Les deux droites ne se coupent pas, même si on les prolonge : (d) // (d').` : `Les droites se coupent mais aucun angle droit n'est codé (et l'angle n'est visiblement pas droit) : elles sont seulement sécantes.`, { svg: fig2(type) });
    } },
  { id: 'proprietes', nom: 'Utiliser les propriétés', partie: 'II – Propriétés',
    gen(l) {
      const [a, b, c] = shuffle(D).slice(0, 3);
      const P = [
        [`On sait que ${a} ⊥ ${c} et ${b} ⊥ ${c}. Que peut-on en déduire ?`, `${a} // ${b}`, [`${a} ⊥ ${b}`, `${a} et ${b} sont sécantes`, 'On ne peut rien dire'], `Propriété : si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.`],
        [`On sait que ${a} // ${b} et ${c} ⊥ ${a}. Que peut-on en déduire ?`, `${c} ⊥ ${b}`, [`${c} // ${b}`, `${a} ⊥ ${b}`, 'On ne peut rien dire'], `Propriété : si deux droites sont parallèles et si une troisième droite est perpendiculaire à l'une, alors elle est perpendiculaire à l'autre.`],
        [`On sait que ${a} // ${c} et ${b} // ${c}. Que peut-on en déduire ?`, `${a} // ${b}`, [`${a} ⊥ ${b}`, `${a} ⊥ ${c}`, 'On ne peut rien dire'], `Propriété : si deux droites sont parallèles à une même troisième droite, alors elles sont parallèles entre elles.`],
      ];
      if (l === 3) {
        const [x, y, z, w] = shuffle(D).slice(0, 4);
        return qcm(`On sait que ${x} ⊥ ${y}, ${z} ⊥ ${y} et ${w} ⊥ ${x}. Que peut-on dire de ${w} et ${z} ?`, `${w} ⊥ ${z}`, [`${w} // ${z}`, `${w} // ${x}`, 'On ne peut rien dire'],
          `Étape 1 : ${x} et ${z} sont perpendiculaires à ${y}, donc ${x} // ${z}. Étape 2 : ${w} ⊥ ${x} et ${x} // ${z}, donc ${w} ⊥ ${z}.`);
      }
      const t = l === 1 ? P[0] : pick(P); return qcm(...t);
    } },
  { id: 'grille', nom: 'Perpendiculaires et parallèles sur quadrillage', partie: 'Exercices 1 à 4',
    gen(l) {
      const rel = l === 1 ? 'par' : pick(['par', 'perp']);
      const { svg, good, names } = grille(rel);
      return qcm(`Sur le quadrillage, quelle droite est ${rel === 'par' ? 'parallèle' : 'perpendiculaire'} à (d) ?`, good, names,
        rel === 'par' ? `On compte les carreaux : une droite parallèle à (d) « avance » de la même façon (même nombre de carreaux vers la droite et vers le haut).` : `Pour une perpendiculaire, les nombres de carreaux s'échangent : si (d) avance de a carreaux vers la droite et b vers le haut, la perpendiculaire avance de b vers la gauche et a vers le haut. Vérifie avec l'équerre !`, { svg });
    } },
  { id: 'methode', nom: 'Méthodes de tracé', partie: 'Exemples de tracé',
    gen(l) {
      const T = [
        ['Pour tracer la perpendiculaire à (d) passant par A avec l’équerre, on place…', 'un côté de l’angle droit sur (d), l’autre passant par A', ['le sommet de l’angle droit sur A et rien sur (d)', 'la règle sur A et l’équerre au hasard', 'le compas sur A']],
        ['Pour tracer la parallèle à (d) passant par A avec la règle et l’équerre, on peut :', 'tracer (d′) ⊥ (d) passant par A, puis la perpendiculaire à (d′) passant par A', ['tracer une seule perpendiculaire à (d) passant par A', 'tracer un cercle de centre A', 'prolonger (d) jusqu’à A']],
        ['Par un point A, combien peut-on tracer de droites parallèles à une droite (d) donnée ?', 'une seule', ['deux', 'une infinité', 'aucune']],
        ['Par un point A, combien peut-on tracer de droites perpendiculaires à une droite (d) donnée ?', 'une seule', ['deux', 'une infinité', 'aucune']],
      ];
      const E = ['On fait glisser l’équerre le long de (d) (un côté de l’angle droit sur la droite) jusqu’à ce que l’autre côté passe par A, puis on trace.',
        'Méthode du cours : (d′) ⊥ (d) et (d″) ⊥ (d′), donc (d″) // (d) (deux droites perpendiculaires à une même droite sont parallèles).',
        'Par un point donné, il passe une seule droite parallèle à une droite donnée.',
        'Par un point donné, il passe une seule droite perpendiculaire à une droite donnée.'];
      const i = l === 1 ? pick([2, 3]) : pick([0, 1]);
      return qcm(T[i][0], T[i][1], T[i][2], E[i]);
    } },
];
})();
