// Chapitre 3 : Éléments de géométrie
(() => {
const { ri, pick, fr, qcm, num, shuffle } = U;
const LET = 'ABCDEFGHIJKLMNOPRSTUVWXYZ'.split('');
const two = () => { const t = shuffle(LET); return [t[0], t[1]]; };
function figNotation(kind, A, B) {
  const p = [130, 95], q = [330, 55], W = 480, H = 150;
  let s = kind === 'seg' ? G.line(...p, ...q, { w: 2.5 }) : kind === 'droite' ? G.through(p, q, W, H, { w: 2.5 }) : G.ray(p, q, W, H, { w: 2.5 });
  s += G.cross(...p) + G.cross(...q) + G.text(p[0] - 4, p[1] + 26, A, { b: 1 }) + G.text(q[0] + 2, q[1] + 26, B, { b: 1 });
  return G.wrap(s, W, H);
}
// points alignés A M N P B sur une ligne (comme dans le cours)
function figAlign(names) {
  const xs = [40, 140, 260, 370, 440], y = 50; let s = G.line(20, y, 470, y, { w: 1.5 });
  xs.forEach((x, i) => { s += G.line(x, y - 8, x, y + 8, { w: 2 }) + G.text(x, y + 30, names[i], { b: 1 }); });
  return { svg: G.wrap(s, 490, 90), xs };
}
function partieColoree(names, k) {
  const xs = [60, 150, 240, 330, 420], y = 45; let s = G.line(15, y, 475, y, { w: 1.5 });
  // k : [type, i, j] → partie en gras
  const [type, i, j] = k; const a = xs[i], b = xs[j];
  let x1 = a, x2 = b;
  if (type === 'ray') x2 = 475; if (type === 'rayL') x1 = 15; if (type === 'line') { x1 = 15; x2 = 475; }
  s += G.line(x1, y, x2, y, { w: 6, c: '#1f4fd1' });
  xs.forEach((x, n) => { s += G.line(x, y - 8, x, y + 8, { w: 1.5 }) + G.text(x, y + 30, names[n], { i: 1 }); });
  return G.wrap(s, 490, 85);
}
BANKS[3] = [
  { id: 'notation', nom: 'Notations : segment, droite, demi-droite', partie: 'I – Vocabulaire de base',
    gen(l) {
      const [A, B] = two(), kind = pick(['seg', 'droite', 'ray']);
      const N = { seg: `[${A}${B}]`, droite: `(${A}${B})`, ray: `[${A}${B})` };
      if (l === 1) {
        const nom = { seg: 'le segment représenté', droite: 'la droite représentée', ray: 'la demi-droite représentée' };
        return qcm(`Comment se note ${nom[kind]} ci-dessous ?`, N[kind], [N.seg, N.droite, N.ray, `[${B}${A})`].filter(x => x !== N[kind]),
          `Crochets = la figure s'arrête au point ; parenthèse = elle continue au-delà. Segment [${A}${B}], droite (${A}${B}), demi-droite [${A}${B}) d'origine ${A}.`, { svg: figNotation(kind, A, B) });
      }
      if (l === 2) {
        const T = [[`[${A}${B}]`, 'le segment d’extrémités ' + A + ' et ' + B], [`(${A}${B})`, 'la droite passant par ' + A + ' et ' + B], [`[${A}${B})`, `la demi-droite d’origine ${A} passant par ${B}`], [`[${B}${A})`, `la demi-droite d’origine ${B} passant par ${A}`]];
        const [n, good] = pick(T);
        return qcm(`Que désigne la notation <b>${n}</b> ?`, good, T.map(t => t[1]).filter(x => x !== good), `Le crochet est du côté de l'origine (ou des extrémités) ; la parenthèse indique que la figure se prolonge.`);
      }
      const T = [[`[${A}${B}] et [${B}${A}]`, 'Oui'], [`(${A}${B}) et (${B}${A})`, 'Oui'], [`[${A}${B}) et [${B}${A})`, 'Non']];
      const [n, g] = pick(T);
      return qcm(`Les notations ${n} désignent-elles la même figure ?`, g, ['Oui', 'Non'],
        g === 'Oui' ? `Un segment ou une droite peut se nommer dans les deux sens.` : `[${A}${B}) a pour origine ${A}, [${B}${A}) a pour origine ${B} : ce ne sont pas les mêmes demi-droites.`);
    } },
  { id: 'appart', nom: 'Appartenance : ∈ ou ∉', partie: 'I – Compléter par ∈ ou ∉',
    gen(l) {
      const names = shuffle(LET).slice(0, 5), { svg } = figAlign(names);
      const pos = {}; names.forEach((n, i) => pos[n] = i);
      const kinds = l === 1 ? ['seg'] : l === 2 ? ['seg', 'line'] : ['seg', 'ray', 'line'];
      const k = pick(kinds); let i = ri(0, 3), j = ri(i + 1, 4); if (Math.random() < 0.5) [i, j] = [j, i];
      const P = names[ri(0, 4)];
      const lo = Math.min(i, j), hi = Math.max(i, j), x = pos[P];
      let inside, nota;
      if (k === 'seg') { inside = x >= lo && x <= hi; nota = `[${names[i]}${names[j]}]`; }
      else if (k === 'line') { inside = true; nota = `(${names[i]}${names[j]})`; }
      else { inside = j > i ? x >= i : x <= i; nota = `[${names[i]}${names[j]})`; }
      return qcm(`Les points sont alignés. Complète : ${P} … ${nota}`, inside ? '∈' : '∉', ['∈', '∉'],
        k === 'line' ? `Tous les points dessinés sont sur la même droite : ${P} ∈ ${nota}.` : k === 'seg' ? `Le segment ${nota} s'arrête en ${names[i]} et en ${names[j]} ; ${P} ${inside ? 'est' : "n'est pas"} entre ces deux points.` : `La demi-droite ${nota} part de ${names[i]} et continue du côté de ${names[j]} ; ${P} ${inside ? 'est' : "n'est pas"} de ce côté.`, { svg });
    } },
  { id: 'partie', nom: 'Nommer une partie de droite', partie: 'I – Nomme la partie colorée',
    gen(l) {
      const names = shuffle(LET).slice(0, 5);
      const types = l === 1 ? ['seg'] : l === 2 ? ['seg', 'ray', 'rayL'] : ['ray', 'rayL', 'line', 'seg'];
      const t = pick(types); let i = ri(0, 3), j = ri(i + 1, 4);
      const A = names[i], B = names[j];
      const good = t === 'seg' ? `[${A}${B}]` : t === 'ray' ? `[${A}${B})` : t === 'rayL' ? `[${B}${A})` : `(${A}${B})`;
      return qcm(`Comment nommer la partie en gras ?`, good, [`[${A}${B}]`, `[${A}${B})`, `[${B}${A})`, `(${A}${B})`].filter(x => x !== good),
        t === 'seg' ? `La partie s'arrête des deux côtés : c'est un segment.` : t === 'line' ? `La partie continue des deux côtés : c'est la droite.` : `La partie s'arrête d'un seul côté, en ${t === 'ray' ? A : B} : c'est une demi-droite d'origine ${t === 'ray' ? A : B}. Le crochet se met du côté de l'origine.`,
        { svg: partieColoree(names, [t, i, j]) });
    } },
  { id: 'inter', nom: 'Droites sécantes et point d’intersection', partie: 'I – Intersection',
    gen(l) {
      // trois droites formant un triangle de sommets P (d1∩d2), Q (d1∩d3), R (d2∩d3)
      const nm = shuffle(LET).slice(0, 3), [P, Q, R] = nm, W = 480, H = 230;
      const p = [120, 170], q = [380, 180], r = [250, 40];
      let s = G.through(p, q, W, H) + G.through(p, r, W, H) + G.through(q, r, W, H);
      s += G.cross(...p) + G.cross(...q) + G.cross(...r) + G.text(p[0] - 10, p[1] - 12, P, { b: 1 }) + G.text(q[0] + 10, q[1] - 12, Q, { b: 1 }) + G.text(r[0] + 16, r[1] + 4, R, { b: 1 });
      s += G.text(12, 156, '(d₁)', { a: 'start' }) + G.text(18, 222, '(d₂)', { a: 'start' }) + G.text(432, 222, '(d₃)', { a: 'start' });
      const svg = G.wrap(s, W, H);
      const pairs = [['(d₁)', '(d₂)', P], ['(d₁)', '(d₃)', Q], ['(d₂)', '(d₃)', R]];
      if (l < 3) { const [a, b, g] = pick(pairs); return qcm(`Quel est le point d'intersection des droites ${a} et ${b} ?`, g, nm.filter(x => x !== g).concat(['Il n’y en a pas']), `Le point d'intersection est le point commun aux deux droites : ${g} est à la fois sur ${a} et sur ${b}.`, { svg }); }
      const [a, b, g] = pick(pairs); return qcm(`Le point ${g} est l'intersection de quelles droites ?`, `${a} et ${b}`, pairs.filter(x => x[2] !== g).map(x => `${x[0]} et ${x[1]}`).concat([`${a} seulement`]), `${g} appartient à ${a} et à ${b}.`, { svg });
    } },
  { id: 'milieu', nom: 'Milieu et longueur d’un segment', partie: 'II – Distances, milieu',
    gen(l) {
      const [A, B] = two(); const I = 'I';
      if (l === 1) { const ab = 2 * ri(2, 9); return num(`${I} est le milieu de [${A}${B}] et ${A}${B} = ${ab} cm. Combien mesure ${A}${I} ?`, ab / 2, `Le milieu partage le segment en deux segments de même longueur : ${A}${I} = ${ab} ÷ 2 = ${ab / 2} cm.`, { unit: 'cm' }); }
      if (l === 2) { const ai = U.dec(ri(12, 79), 1); return num(`${I} est le milieu de [${A}${B}] et ${A}${I} = ${fr(ai)} cm. Combien mesure ${A}${B} ?`, U.r(2 * ai), `${A}${B} = 2 × ${A}${I} = 2 × ${fr(ai)} = ${fr(U.r(2 * ai))} cm.`, { unit: 'cm' }); }
      const ab = ri(5, 15); const odd = ab % 2 === 1;
      return num(`${I} est le milieu de [${A}${B}] et ${A}${B} = ${ab} cm. Combien mesure ${I}${B} ?`, ab / 2, `${I}${B} = ${A}${I} = ${ab} ÷ 2 = ${fr(ab / 2)} cm${odd ? ' (on peut obtenir un nombre décimal)' : ''}.`, { unit: 'cm' });
    } },
  { id: 'milieuVF', nom: 'Reconnaître un milieu', partie: 'II – Le milieu',
    gen(l) {
      const [A, B] = two(), M = 'M';
      const c = pick([
        [`${M} ∈ [${A}${B}] et ${A}${M} = ${M}${B}`, 'Oui', `Les deux conditions sont réunies : ${M} est sur le segment et à égale distance de ${A} et ${B}.`],
        [`${A}${M} = ${M}${B} = 3 cm et ${A}${B} = 5 cm`, 'Non', `Si ${M} était sur [${A}${B}], on aurait ${A}${B} = 3 + 3 = 6 cm. Ici ${A}${B} = 5 cm donc ${M} n'est pas sur le segment : ce n'est pas le milieu.`],
        [`${M} ∈ [${A}${B}], ${A}${M} = 4 cm et ${A}${B} = 8 cm`, 'Oui', `${M}${B} = 8 − 4 = 4 cm = ${A}${M} et ${M} ∈ [${A}${B}].`],
        [`${M} ∈ (${A}${B}) et ${A}${M} = 2 cm, ${A}${B} = 7 cm`, 'Non', `${A}${M} = 2 cm n'est pas la moitié de 7 cm.`],
        [`${A}${M} = ${M}${B} (et on ne sait pas si ${M} est sur [${A}${B}])`, 'On ne peut pas savoir', `Il faut aussi que ${M} appartienne au segment [${A}${B}] : un point à égale distance de ${A} et ${B} peut être en dehors du segment.`]]);
      return qcm(`${c[0]}. Le point ${M} est-il le milieu de [${A}${B}] ?`, c[1], ['Oui', 'Non', 'On ne peut pas savoir'], c[2]);
    } },
];
})();
