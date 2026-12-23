// Chapitre 9 : Propriétés des droites, médiatrice, distance d'un point à une droite
(() => {
const { ri, pick, fr, qcm, num, shuffle, r } = U;
const P1 = 'Si deux droites sont perpendiculaires à une même troisième, alors elles sont parallèles entre elles.';
const P2 = 'Si deux droites sont parallèles à une même troisième, alors elles sont parallèles entre elles.';
const P3 = 'Si deux droites sont parallèles, alors toute droite perpendiculaire à l’une est perpendiculaire à l’autre.';
const E1 = 'Si un point est sur la médiatrice d’un segment, alors il est à égale distance des extrémités de ce segment.';
const E2 = 'Si un point est à égale distance des extrémités d’un segment, alors il est sur la médiatrice de ce segment.';
const NOMS = [['(a)', '(b)', '(c)'], ['(d₁)', '(d₂)', '(d₃)'], ['(d)', '(d’)', '(Δ)']];
const CAS = [
  ([a, b, c]) => ({ s: [`${a} ⊥ ${c}`, `${b} ⊥ ${c}`], p: P1, ok: `${a} // ${b}`, ko: [`${a} ⊥ ${b}`] }),
  ([a, b, c]) => ({ s: [`${a} // ${c}`, `${b} // ${c}`], p: P2, ok: `${a} // ${b}`, ko: [`${a} ⊥ ${b}`] }),
  ([a, b, c]) => ({ s: [`${a} // ${b}`, `${c} ⊥ ${a}`], p: P3, ok: `${c} ⊥ ${b}`, ko: [`${c} // ${b}`] }),
];
const cas = k => CAS[k === undefined ? ri(0, 2) : k](pick(NOMS));
// repère tourné : figure inclinée pour ne pas dépendre de l'horizontale
const tour = (W, H, a) => { const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return { p: (x, y) => [W / 2 + x * c - y * s, H / 2 + x * s + y * c], u: [c, s], v: [-s, c] }; };
const nom = (p, t, o = {}) => G.text(p[0], p[1] + 5, t, { b: 1, s: 15, ...o });
const coche = (a, b, n = 1) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; let s = ''; for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) * 6, x = m[0] + k * u[0], y = m[1] + k * u[1], v = [-u[1] * 8 + u[0] * 3, u[0] * 8 + u[1] * 3]; s += G.line(x - v[0], y - v[1], x + v[0], y + v[1], { w: 1.8 }); } return s; };
// trois droites : 'pp' deux angles droits codés, 'p1' un seul, 'rien' aucun codage
function troisDroites(type) {
  const W = 400, H = 210, T = tour(W, H, pick([-14, -9, 9, 14])), D = (a, b, o) => G.line(...T.p(...a), ...T.p(...b), o), [ux, uy] = T.u, [vx, vy] = T.v;
  let s = D([-65, -80], [-65, 80], { w: 2.6 }) + D([65, -80], [65, 80], { w: 2.6 });
  if (type !== 'rien') { s += D([-150, 25], [150, 25], { w: 2 }) + G.rightAngle(...T.p(-65, 25), ux, uy, -vx, -vy, 13) + nom(T.p(-162, 25), '(c)'); if (type === 'pp') s += G.rightAngle(...T.p(65, 25), ux, uy, -vx, -vy, 13); }
  return G.wrap(s + nom(T.p(-84, -72), '(a)') + nom(T.p(84, -72), '(b)'), W, H);
}
// segment [AB] et droite (d) : 'oui' médiatrice codée, 'pasperp', 'pasmil', 'inconnu' (milieu non codé)
function figMed(type) {
  const W = 400, H = 220, T = tour(W, H, pick([-18, -10, 8, 16])), A = T.p(-120, 0), B = T.p(120, 0), x = type === 'pasmil' ? -45 : 0, I = T.p(x, 0), t = type === 'pasperp' ? 62 * Math.PI / 180 : Math.PI / 2;
  const q = k => T.p(x + k * Math.cos(t), -k * Math.sin(t));
  let s = G.line(...A, ...B, { w: 2.6 }) + G.line(...q(-85), ...q(85), { w: 2.2, c: '#1f4fd1' }) + G.cross(...A) + G.cross(...B) + nom(T.p(-138, 0), 'A') + nom(T.p(138, 0), 'B') + nom([q(85)[0] + 20, Math.max(14, q(85)[1] + 4)], '(d)', { c: '#1f4fd1' });
  if (type !== 'pasperp') s += G.rightAngle(...I, ...T.u, -T.v[0], -T.v[1], 13);
  if (type === 'oui' || type === 'pasperp') s += coche(A, I) + coche(I, B);
  if (type === 'pasmil') s += coche(A, I) + coche(I, B, 2);
  return G.wrap(s, W, H);
}
// triangle MAB, M sur la médiatrice (d) de [AB]
function figEq(ma, ab) {
  const W = 360, H = 220, A = [70, 170], B = [290, 170], M = [180, 45], I = [180, 170];
  return G.wrap(G.line(180, 8, 180, 208, { c: '#1f4fd1' }) + G.line(...A, ...B, { w: 2.6 }) + G.line(...M, ...A) + G.line(...M, ...B) + G.rightAngle(...I, 1, 0, 0, -1, 12) + coche(A, I) + coche(I, B) + [A, B, M].map(p => G.cross(...p)).join('')
    + nom([54, 172], 'A') + nom([307, 172], 'B') + nom([198, 40], 'M') + nom([196, 16], '(d)', { c: '#1f4fd1' }) + (ma ? nom([100, 98], ma) : '') + (ab ? nom([232, 192], ab, { s: 14 }) : ''), W, H);
}
// distance d'un point à une droite : H au pied de la perpendiculaire
function figDist(L, code) {
  const W = 420, H = 220, A = [200, 30], y = 165, X = { M: 65, H: 200, N: 300, P: 392 };
  let s = G.line(15, y, 405, y, { w: 2.6, c: '#1f4fd1' }) + nom([24, y - 16], '(d)', { c: '#1f4fd1' }) + G.cross(...A) + nom([182, 26], 'A');
  for (const k in L) { s += G.line(...A, X[k], y, { w: 1.8 }) + G.cross(X[k], y, 4) + nom([X[k], y + 20], k); const m = [A[0] + (X[k] - A[0]) * 0.7, A[1] + (y - A[1]) * 0.7]; s += `<rect x="${m[0] - 25}" y="${m[1] - 11}" width="50" height="20" fill="#fff"/>` + G.text(m[0], m[1] + 5, L[k], { s: 13.5 }); }
  return G.wrap(s + (code ? G.rightAngle(200, y, 1, 0, 0, -1, 13) : ''), W, H);
}
const cm = x => `${fr(x)} cm`;
BANKS[9] = [
  { id: 'proprietes', nom: 'Les 3 propriétés des droites', partie: 'I – Les 3 propriétés',
    gen(l) {
      if (l === 1) {
        const T = [['Si deux droites sont <b>perpendiculaires</b> à une même troisième, alors elles sont…', 'parallèles entre elles', ['perpendiculaires entre elles', 'sécantes'], `${P1} Imagine les barreaux d’une échelle : ils sont tous perpendiculaires au même montant.`],
          ['Si deux droites sont <b>parallèles</b> à une même troisième, alors elles sont…', 'parallèles entre elles', ['perpendiculaires entre elles', 'sécantes'], `${P2} Imagine les lignes de ton cahier.`],
          ['Si deux droites sont parallèles, alors toute droite perpendiculaire à l’une est…', 'perpendiculaire à l’autre', ['parallèle à l’autre', 'parallèle aux deux'], P3]];
        return qcm(...pick(T));
      }
      const c = cas();
      if (l === 2) return qcm(`On sait que <b>${c.s[0]}</b> et <b>${c.s[1]}</b>.<br>Que peut-on en conclure ?`, c.ok, [...c.ko, 'On ne peut rien conclure'], `${c.p} Conclusion : ${c.ok}.`);
      return qcm(`On sait que <b>${c.s[0]}</b> et <b>${c.s[1]}</b>.<br>Quelle propriété permet de conclure ?`, c.p, [P1, P2, P3], `On regarde ce que l’on sait : ${c.p === P1 ? 'deux droites perpendiculaires à la même troisième' : c.p === P2 ? 'deux droites parallèles à la même troisième' : 'deux droites parallèles, et une perpendiculaire à l’une'}. Conclusion : ${c.ok}.`);
    } },
  { id: 'figure', nom: 'Lire une figure codée', partie: 'II – La démonstration',
    gen(l) {
      const t = l === 1 ? 'pp' : pick(['pp', 'p1', 'rien', 'p1seul']);
      if (t === 'pp') return qcm('D’après les codages, que peut-on démontrer ?', '(a) // (b)', ['(a) ⊥ (b)', '(a) // (c)', 'On ne peut rien conclure'], `Les codages donnent (a) ⊥ (c) et (b) ⊥ (c). ${P1}`, { svg: troisDroites('pp') });
      if (t === 'p1') return qcm('On donne : <b>(a) // (b)</b>. Que peut-on démontrer ?', '(c) ⊥ (b)', ['(c) // (b)', '(a) ⊥ (b)', 'On ne peut rien conclure'], `On sait que (a) // (b), et le codage donne (c) ⊥ (a). ${P3}`, { svg: troisDroites('p1') });
      if (t === 'p1seul') return qcm('Voici tout ce que l’on sait : un seul angle droit est codé. Peut-on démontrer que (a) // (b) ?', 'Non, il manque une information', ['Oui, avec la propriété des perpendiculaires', 'Oui, on le voit sur la figure'], 'On sait seulement que (a) ⊥ (c). Il faudrait aussi savoir que (b) ⊥ (c). « Ça se voit » n’est pas une preuve !', { svg: troisDroites('p1') });
      return qcm('Peut-on démontrer que (a) // (b) avec cette figure ?', 'Non : rien n’est codé ni donné', ['Oui : cela se voit', 'Oui : elles ne se coupent pas sur le dessin'], 'Voir ne suffit pas ! Sans codage et sans information dans l’énoncé, on ne peut rien démontrer.', { svg: troisDroites('rien') });
    } },
  { id: 'demo', nom: 'Rédiger une démonstration', partie: 'II – La démonstration',
    gen(l) {
      if (l === 1) return qcm(...pick([
        ['Dans une démonstration, qu’écrit-on après « <b>Je sais que</b> » ?', 'ce que donnent l’énoncé et les codages', ['ce que je vois sur la figure', 'la réponse à la question', 'la phrase du cours'], 'On part seulement de ce qui est sûr : l’énoncé et les codages de la figure.'],
        ['Dans une démonstration, qu’écrit-on après « <b>Propriété</b> » ?', 'une phrase du cours « Si… alors… »', ['ce que j’ai mesuré', 'la réponse à la question', 'les codages de la figure'], 'La propriété est la règle du cours qui fait passer de ce que l’on sait à la conclusion.'],
        ['Dans une démonstration, qu’écrit-on après « <b>Conclusion</b> » ?', 'ce que l’on vient de prouver', ['ce que donne l’énoncé', 'la phrase du cours', 'une nouvelle question'], 'La conclusion répond à la question posée.'],
        ['Pourquoi faut-il démontrer, au lieu de regarder la figure ?', 'parce que nos yeux et nos instruments peuvent nous tromper', ['parce que les figures sont toujours fausses', 'pour écrire davantage'], 'Une figure aide à avoir une idée. La démonstration permet d’en être sûr.']]));
      if (l === 2) { const c = cas(); return { type: 'ordre', enonce: 'Remets la démonstration dans l’ordre.', items: [`<b>Je sais que :</b> ${c.s[0]} et ${c.s[1]}`, `<b>Propriété :</b> ${c.p}`, `<b>Conclusion :</b> ${c.ok}`], sep: '→', expl: 'Toujours dans cet ordre : ce que je sais, la propriété du cours, puis la conclusion.' }; }
      const [a, b, c, d] = pick([['(d₁)', '(d₂)', '(d₃)', '(d₄)'], ['(a)', '(b)', '(c)', '(e)']]);
      return pick([
        () => qcm(`On sait que ${a} ⊥ ${b}, ${c} ⊥ ${b} et ${d} // ${c}.<br>Que peut-on dire de ${a} et ${d} ?`, `${a} // ${d}`, [`${a} ⊥ ${d}`, 'On ne peut rien conclure'], `Étape 1 : ${a} et ${c} sont perpendiculaires à ${b}, donc ${a} // ${c}. Étape 2 : ${a} et ${d} sont parallèles à ${c}, donc ${a} // ${d}.`),
        () => qcm(`On sait que ${a} // ${b}, ${b} // ${c} et ${d} ⊥ ${a}.<br>Que peut-on dire de ${d} et ${c} ?`, `${d} ⊥ ${c}`, [`${d} // ${c}`, 'On ne peut rien conclure'], `Étape 1 : ${a} et ${c} sont parallèles à ${b}, donc ${a} // ${c}. Étape 2 : ${d} est perpendiculaire à ${a}, donc aussi à ${c}.`)])();
    } },
  { id: 'mediatrice', nom: 'Reconnaître une médiatrice', partie: 'III – Médiatrice',
    gen(l) {
      if (l === 1) return qcm(...pick([
        ['La médiatrice d’un segment est la droite…', 'perpendiculaire à ce segment et passant par son milieu', ['parallèle à ce segment', 'passant par une extrémité du segment', 'perpendiculaire à ce segment, n’importe où'], 'Deux conditions à la fois : perpendiculaire au segment ET passant par son milieu.'],
        ['La médiatrice d’un segment est…', 'une droite', ['un segment', 'un point', 'une longueur'], 'La médiatrice est une droite : elle est illimitée des deux côtés.'],
        ['(d) est la médiatrice de [AB] et coupe [AB] en I. Quelle égalité est vraie ?', 'IA = IB', ['IA = AB', 'AB = IB', 'IA = 2 × AB'], 'La médiatrice passe par le milieu : I est le milieu de [AB], donc IA = IB.']]));
      const t = pick(['oui', 'pasperp', 'pasmil', ...(l === 3 ? ['inconnu', 'inconnu'] : [])]), R = { oui: 'Oui', pasperp: 'Non : elle n’est pas perpendiculaire à [AB]', pasmil: 'Non : elle ne passe pas par le milieu de [AB]', inconnu: 'On ne peut pas le savoir : le milieu n’est pas codé' };
      return qcm('La droite (d) est-elle la médiatrice du segment [AB] ?', R[t], Object.values(R).filter(x => l === 3 || x !== R.inconnu), { oui: 'L’angle droit et les longueurs égales sont codés : (d) est perpendiculaire à [AB] et passe par son milieu.', pasperp: '(d) passe par le milieu, mais elle n’est pas perpendiculaire à [AB] : il manque une condition.', pasmil: '(d) est perpendiculaire à [AB], mais les deux longueurs ont des codages différents : elle ne coupe pas [AB] en son milieu.', inconnu: 'L’angle droit est codé, mais rien ne dit que (d) passe par le milieu. « On dirait que oui » ne suffit pas !' }[t], { svg: figMed(t) });
    } },
  { id: 'equidistance', nom: 'Utiliser l’égalité des distances', partie: 'III – Médiatrice',
    gen(l) {
      const ma = ri(41, 79) / 10, ab = ri(31, 69) / 10;
      if (l === 1) return num(`(d) est la médiatrice de [AB] et M est un point de (d). MA = ${cm(ma)}. Combien mesure MB ?`, ma, `${E1} Donc MB = MA = ${cm(ma)}.`, { unit: 'cm', svg: figEq(cm(ma)) });
      if (l === 2) return pick([
        () => num(`(d) est la médiatrice de [AB] et M est un point de (d). MA = ${cm(ma)} et AB = ${cm(ab)}. Quel est le périmètre du triangle MAB ?`, r(2 * ma + ab), `M est sur la médiatrice de [AB], donc MB = MA = ${cm(ma)}. Périmètre : ${fr(ma)} + ${fr(ma)} + ${fr(ab)} = ${fr(r(2 * ma + ab))} cm.`, { unit: 'cm', svg: figEq(cm(ma), cm(ab)) }),
        () => qcm('M est un point tel que MA = MB. Que peut-on affirmer à coup sûr ?', 'M est sur la médiatrice de [AB]', ['M est le milieu de [AB]', 'Le triangle MAB est équilatéral', 'M est sur le segment [AB]'], `${E2} M n’est pas forcément le milieu : il peut être en dehors de [AB].`),
        () => qcm('On plie la feuille le long de la médiatrice de [AB]. Où vient se placer le point A ?', 'sur le point B', ['au milieu de [AB]', 'sur la médiatrice', 'il ne bouge pas'], 'La médiatrice est l’axe de symétrie du segment : A et B se superposent.')])();
      const p = r(2 * ma + 2 * ri(18, 29) / 10), b = r(p - 2 * ma);
      return pick([
        () => num(`M est sur la médiatrice de [AB] et I est le milieu de [AB]. MA = ${cm(ma)} et le périmètre du triangle MAB est ${cm(p)}. Combien mesure AI ?`, r(b / 2), `MB = MA = ${cm(ma)}, donc MA + MB = ${cm(r(2 * ma))}. AB = ${fr(p)} − ${fr(r(2 * ma))} = ${cm(b)}. I est le milieu : AI = ${fr(b)} ÷ 2 = ${cm(r(b / 2))}.`, { unit: 'cm', svg: figEq(cm(ma)) }),
        () => qcm('Un point N n’est pas sur la médiatrice de [AB]. Il est du même côté que A. Que peut-on dire ?', 'NA < NB', ['NA = NB', 'NA > NB', 'On ne peut rien conclure'], 'La médiatrice partage le plan en deux zones : du côté de A, tous les points sont plus proches de A que de B.')])();
    } },
  { id: 'construire', nom: 'Construire une médiatrice', partie: 'III – Médiatrice',
    gen(l) {
      if (l === 2) return pick([
        () => ({ type: 'ordre', enonce: 'Construire la médiatrice de [RS] au compas : remets les étapes dans l’ordre.', items: ['J’ouvre le compas à plus de la moitié de RS', 'Je trace un arc de centre R, des deux côtés de [RS]', 'Sans changer l’écartement, je trace un arc de centre S', 'Je trace la droite passant par les deux points obtenus'], sep: '→', expl: 'Même écartement depuis R et depuis S : les deux points obtenus sont à égale distance de R et de S, donc sur la médiatrice.' }),
        () => ({ type: 'ordre', enonce: 'Construire la médiatrice de [EF] à la règle et à l’équerre : remets les étapes dans l’ordre.', items: ['Je mesure [EF] et je place son milieu I', 'Je pose l’équerre avec l’angle droit en I', 'Je trace la perpendiculaire à [EF] passant par I', 'Je code l’angle droit et les longueurs égales'], sep: '→', expl: 'On applique la définition : perpendiculaire au segment et passant par son milieu.' })])();
      const T = [['Pour construire la médiatrice de [RS] au compas, quel écartement faut-il choisir ?', 'plus de la moitié de RS', ['exactement la moitié de RS', 'moins de la moitié de RS'], 'Avec moins de la moitié, les deux arcs ne se coupent pas. Avec exactement la moitié, ils se touchent en un seul point : le milieu.'],
        ['Au compas, entre l’arc de centre R et l’arc de centre S, on doit…', 'garder le même écartement', ['doubler l’écartement', 'changer d’écartement'], 'Le même écartement donne des points à égale distance de R et de S.'],
        ['Pourquoi la droite obtenue au compas est-elle la médiatrice de [RS] ?', 'ses deux points de construction sont à égale distance de R et de S', ['elle est tracée au crayon', 'elle coupe [RS]', 'elle passe par R'], E2]];
      const c = ri(5, 13); return l === 1 ? qcm(...pick(T.slice(0, 2))) : pick([() => qcm(...T[2]), () => num(`[EF] mesure ${c} cm. À quelle distance de E faut-il placer le milieu I pour tracer la médiatrice de [EF] ?`, c / 2, `I est le milieu de [EF] : EI = ${c} ÷ 2 = ${cm(c / 2)}.`, { unit: 'cm' })])();
    } },
  { id: 'circonscrit', nom: 'Les médiatrices d’un triangle', partie: 'III – Médiatrice',
    gen(l) {
      const R = ri(21, 59) / 10;
      if (l === 1) return qcm(...pick([
        ['Les trois médiatrices d’un triangle…', 'se coupent en un même point', ['sont parallèles', 'forment un petit triangle', 'passent toujours par les sommets'], 'On dit qu’elles sont concourantes. Si elles forment un petit triangle sur ta figure, c’est que le tracé manque de précision.'],
        ['Le point commun aux trois médiatrices d’un triangle est le centre…', 'du cercle qui passe par les trois sommets', ['du plus grand côté', 'du cercle tracé dans le triangle', 'd’un des angles'], 'Ce cercle s’appelle le cercle circonscrit au triangle.'],
        ['Des droites « concourantes » sont des droites qui…', 'passent toutes par un même point', ['sont parallèles', 'ne se coupent jamais', 'sont perpendiculaires'], 'Concourantes : elles se rejoignent toutes au même point.']]));
      if (l === 2) return pick([
        () => num(`O est le centre du cercle circonscrit au triangle ABC. OA = ${cm(R)}. Combien mesure OC ?`, R, `Le cercle circonscrit passe par A, B et C : OA = OB = OC = ${cm(R)}.`, { unit: 'cm' }),
        () => qcm('Pour tracer le cercle circonscrit à un triangle, combien de médiatrices suffit-il de construire ?', 'deux', ['une', 'trois obligatoirement'], 'Deux médiatrices donnent déjà le point O. La troisième passe forcément par O : elle sert à vérifier.'),
        () => ({ type: 'ordre', enonce: 'Tracer le cercle circonscrit au triangle ABC : remets les étapes dans l’ordre.', items: ['Je trace une première médiatrice, celle de [AB]', 'Je trace une deuxième médiatrice, celle de [BC]', 'Je nomme O leur point d’intersection', 'Je trace le cercle de centre O passant par A'], sep: '→', expl: 'Le cercle de centre O passant par A passe aussi par B et par C, car OA = OB = OC.' })])();
      return pick([
        () => qcm('O est sur la médiatrice de [AB] et sur la médiatrice de [BC]. Pourquoi est-il aussi sur celle de [AC] ?', 'car OA = OB et OB = OC, donc OA = OC', ['car cela se voit sur la figure', 'car O est le milieu de [AC]', 'car ABC est équilatéral'], `OA = OB et OB = OC donnent OA = OC. ${E2}`),
        () => qcm('Dans un triangle rectangle, où semble se trouver le centre du cercle circonscrit ?', 'au milieu de l’hypoténuse', ['au sommet de l’angle droit', 'à l’extérieur du triangle', 'au milieu du plus petit côté'], 'Trace-le : les deux médiatrices des côtés de l’angle droit se coupent sur l’hypoténuse, en son milieu.')])();
    } },
  { id: 'distance', nom: 'Distance d’un point à une droite', partie: 'IV – Distance',
    gen(l) {
      const h = ri(24, 38) / 10, m = r(h + ri(9, 14) / 10), n = r(h + ri(4, 7) / 10), p = r(h + ri(17, 25) / 10);
      if (l === 1) return qcm(...pick([
        ['La distance d’un point A à une droite (d) est la longueur…', 'du plus court chemin entre A et (d)', ['du plus long chemin entre A et (d)', 'de la droite (d)', 'de n’importe quel segment qui va de A à (d)'], 'Le plus court chemin s’obtient avec la perpendiculaire à (d) passant par A.'],
        ['Pour mesurer la distance de A à (d), on trace d’abord…', 'la perpendiculaire à (d) passant par A', ['la parallèle à (d) passant par A', 'un cercle de centre A', 'une droite quelconque passant par A'], 'On mesure ensuite AH, où H est le point de (d) tel que (AH) ⊥ (d).']]));
      if (l === 2) return num('Quelle est la distance du point A à la droite (d) ?', h, `(AH) est perpendiculaire à (d) : la distance de A à (d) est AH = ${cm(h)}. Les autres segments sont plus longs.`, { unit: 'cm', svg: figDist({ M: cm(m), H: cm(h), N: cm(n), P: cm(p) }, true) });
      const L1 = r(h - ri(3, 9) / 10), L2 = r(h + ri(3, 9) / 10), k = pick([L1, L2]);
      return pick([
        () => qcm(`Un robot tondeuse est relié à la prise A. L’allée (d) est à ${fr(h)} m de A. Le câble mesure ${fr(k)} m. Le robot peut-il atteindre l’allée ?`, k > h ? `Oui, car ${fr(k)} > ${fr(h)}` : `Non, car ${fr(k)} < ${fr(h)}`, [k > h ? `Non, car ${fr(k)} > ${fr(h)}` : `Oui, car ${fr(k)} < ${fr(h)}`, 'On ne peut pas le savoir'], `La distance de A à (d) est le plus court chemin : ${fr(h)} m. On la compare à la longueur du câble, ${fr(k)} m.`),
        () => qcm('Le point K est sur la droite (d). Quelle est la distance de K à (d) ?', '0 cm', ['1 cm', 'On ne peut pas la mesurer', 'la longueur de (d)'], 'K est déjà sur la droite : la distance est nulle.'),
        () => qcm('Où se trouvent tous les points situés à 2 cm d’une droite (d) ?', 'sur deux droites parallèles à (d)', ['sur un cercle', 'sur une seule droite parallèle à (d)', 'sur la perpendiculaire à (d)'], 'Une parallèle de chaque côté de (d), à 2 cm.')])();
    } },
];
})();
