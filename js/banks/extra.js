// ===== Formats variés (ordre, paires, tri, placer) ajoutés aux compétences existantes =====
(() => {
const { ri, pick, fr, shuffle, dec, r, frac } = U;
const L = LETTRES.enLettres;
const distincts = (gen, n, key = x => x) => { const out = []; let t = 0; while (out.length < n && t++ < 200) { const v = gen(); if (!out.some(o => key(o) === key(v))) out.push(v); } return out; };
const A = {};
// ---------- chapitre 1
A[1] = {
  comparer: l => {
    const base = ri(1, 9), len = l === 1 ? 4 : l === 2 ? 5 : 6;
    const nb = distincts(() => { const d = [base, ...Array.from({ length: len - 1 }, () => ri(0, 9))]; return +d.join(''); }, l === 1 ? 4 : 5);
    if (l === 3) nb[0] = +String(nb[0]).slice(0, -1);   // un nombre avec un chiffre de moins
    const croiss = Math.random() < 0.5, items = [...new Set(nb)].sort((a, b) => croiss ? a - b : b - a).map(v => fr(v));
    return { type: 'ordre', enonce: `Range ces nombres dans l’ordre <b>${croiss ? 'croissant' : 'décroissant'}</b>.`, items, sep: croiss ? '&lt;' : '&gt;',
      expl: `On compare d’abord le nombre de chiffres, puis les chiffres un à un de gauche à droite. ${croiss ? 'Croissant : du plus petit au plus grand.' : 'Décroissant : du plus grand au plus petit.'}` };
  },
  reperer: l => {
    const st = l === 1 ? 1 : l === 2 ? pick([2, 5, 10]) : pick([25, 50, 100]), start = l === 1 ? 0 : st * ri(0, 20), k = pick([2, 4, 5]);
    let t; do t = ri(1, 10); while (t === k || t === 0);
    const val = start + t * st;
    return { type: 'placer', enonce: `Place le point A d’abscisse <b>${fr(val)}</b>.`, ligne: { n: 10, sub: 1, labels: { 0: fr(start), [k]: fr(start + k * st) } }, answer: t, show: `la ${t}<sup>e</sup> graduation après ${fr(start)}`,
      expl: `Entre ${fr(start)} et ${fr(start + k * st)} il y a ${k} intervalles, donc un intervalle vaut (${fr(start + k * st)} − ${fr(start)}) ÷ ${k} = ${fr(st)}. ${fr(val)} = ${fr(start)} + ${t} × ${fr(st)} : A est à ${t} intervalles de ${fr(start)}.` };
  },
  lettres: l => {
    const gens = [() => ri(2, 9) * 100, () => ri(2, 9) * 100 + 80, () => ri(2, 9) * 1000 + ri(2, 9) * 100, () => 80 * 1000 + ri(2, 9), () => ri(2, 9) * 1e6 + ri(2, 9) * 100, () => 1000 + ri(1, 99)];
    const nb = distincts(() => pick(gens)(), l === 1 ? 3 : 4);
    return { type: 'paires', enonce: `Relie chaque nombre à son écriture en lettres.`, pairs: nb.map(n => [fr(n), L(n)]),
      expl: `Traits d’union entre tous les mots ; « mille » ne prend jamais de s ; « cent » et « vingt » prennent un s s’ils sont multipliés et non suivis d’un autre nombre (deux-cents, quatre-vingts, mais deux-cent-trois).` };
  },
};
// ---------- chapitre 2
A[2] = {
  vocab: () => ({ type: 'paires', enonce: `Relie chaque définition au bon mot.`, pairs: shuffle([['Résultat d’une addition', 'la somme'], ['Résultat d’une soustraction', 'la différence'], ['Résultat d’une multiplication', 'le produit'], ['Nombres que l’on multiplie', 'les facteurs'], ['Nombres que l’on additionne', 'les termes']]).slice(0, 4),
    expl: `Addition → somme (on additionne des termes) ; soustraction → différence ; multiplication → produit (on multiplie des facteurs).` }),
  mult: l => {
    const ops = distincts(() => { const a = l === 1 ? ri(12, 49) : ri(102, 399), b = l === 1 ? ri(3, 9) : ri(11, 29); return [a, b]; }, 3, o => o[0] * o[1]);
    return { type: 'paires', enonce: `Relie chaque multiplication à son résultat (aide-toi d’un ordre de grandeur !).`, pairs: ops.map(([a, b]) => [`${fr(a)} × ${b}`, fr(a * b)]),
      expl: ops.map(([a, b]) => `${fr(a)} × ${b} = ${fr(a * b)}`).join(' ; ') + '. Astuce : le chiffre des unités du produit est celui de (unités × unités), et l’ordre de grandeur permet d’éliminer les mauvaises réponses.' };
  },
  odg: () => {
    const items = [], ans = [];
    while (items.length < 6) {
      const k = pick(['+', '×']); let a, b, v;
      if (k === '+') { a = ri(150, 890); b = ri(150, 890); v = a + b; } else { a = ri(12, 48); b = ri(12, 48); v = a * b; }
      if (Math.abs(v - 1000) < 180 || items.includes(`${a} ${k} ${b}`)) continue;
      items.push(`${a} ${k} ${b}`); ans.push(v > 1000 ? 0 : 1);
    }
    if (!ans.includes(0) || !ans.includes(1)) return A[2].odg();
    return { type: 'tri', enonce: `Sans poser les opérations, utilise un ordre de grandeur pour trier ces calculs.`, items, bins: ['plus de 1 000', 'moins de 1 000'], answer: ans,
      expl: items.map((t, i) => { const [a, k, b] = t.split(' '); const v = k === '+' ? +a + +b : a * b; return `${t} = ${fr(v)}`; }).join(' ; ') + '. Par exemple 48 × 31 ≈ 50 × 30 = 1 500.' };
  },
  probleme: () => {
    const P = [[`On ajoute des billes à un sac`, 'addition'], [`On retire des pages d’un cahier`, 'soustraction'], [`On achète 12 fois le même objet`, 'multiplication'], [`On cherche l’écart entre deux tailles`, 'soustraction'], [`On regroupe deux classes`, 'addition'], [`On calcule le prix de 5 places identiques`, 'multiplication']];
    const ch = shuffle(P), pr = [ch.find(x => x[1] === 'addition'), ch.find(x => x[1] === 'soustraction'), ch.find(x => x[1] === 'multiplication')];
    return { type: 'paires', enonce: `Relie chaque situation à l’opération qui convient.`, pairs: shuffle(pr), expl: `Assembler → addition ; enlever ou chercher un écart → soustraction ; répéter la même quantité → multiplication.` };
  },
};
// ---------- chapitre 3
A[3] = {
  partie: () => {
    const t = shuffle('ABCDEFGHKLMNPRST'.split('')), [P, Q] = t;
    return { type: 'paires', enonce: `Relie chaque notation à sa description.`, pairs: shuffle([[`[${P}${Q}]`, `le segment d’extrémités ${P} et ${Q}`], [`(${P}${Q})`, `la droite passant par ${P} et ${Q}`], [`[${P}${Q})`, `la demi-droite d’origine ${P} passant par ${Q}`], [`[${Q}${P})`, `la demi-droite d’origine ${Q} passant par ${P}`]]),
      expl: `Le crochet est du côté où la figure s’arrête (extrémité ou origine) ; la parenthèse indique qu’elle continue.` };
  },
  appart: () => {
    const nm = shuffle('ABCDEFGHKLMNPRSTU'.split('')).slice(0, 5), xs = [40, 140, 260, 370, 440], y = 50;
    let s = G.line(20, y, 470, y, { w: 1.5 });
    xs.forEach((x, i) => { s += G.line(x, y - 8, x, y + 8, { w: 2 }) + G.text(x, y + 30, nm[i], { b: 1 }); });
    let i, j; do { i = ri(0, 2); j = ri(i + 2, 4); } while (i === 0 && j === 4); const seg = `[${nm[i]}${nm[j]}]`;
    const items = nm.filter((n, k) => k !== i && k !== j), ans = items.map(n => { const k = nm.indexOf(n); return k > i && k < j ? 0 : 1; });
    return { type: 'tri', enonce: `Les points sont alignés. Range chaque point selon qu’il appartient ou non au segment ${seg}.`, svg: G.wrap(s, 490, 90), items, bins: [`∈ ${seg}`, `∉ ${seg}`], answer: ans,
      expl: `Le segment ${seg} s’arrête en ${nm[i]} et en ${nm[j]} : seuls les points situés entre eux lui appartiennent.` };
  },
};
// ---------- chapitre 4
A[4] = {
  criteres: l => {
    const d = l === 1 ? pick([2, 5]) : pick([3, 9]);
    const sc = n => String(n).split('').reduce((a, c) => a + +c, 0);
    let items = [], ans = [];
    while (items.length < 6) { const n = ri(100, 9999); if (items.includes(fr(n))) continue; items.push(fr(n)); ans.push(n % d === 0 ? 0 : 1); }
    if (!ans.includes(0)) { const n = ri(12, 999) * d; items[0] = fr(n); ans[0] = 0; }
    if (!ans.includes(1)) { const n = ri(12, 999) * d + 1; items[1] = fr(n); ans[1] = 1; }
    const why = d === 2 ? 'chiffre des unités pair (0, 2, 4, 6, 8)' : d === 5 ? 'chiffre des unités 0 ou 5' : `somme des chiffres divisible par ${d}`;
    return { type: 'tri', enonce: `Trie ces nombres : sont-ils divisibles par <b>${d}</b> ?`, items, bins: [`divisible par ${d}`, `non divisible par ${d}`], answer: ans,
      expl: `Critère : ${why}. ` + (d > 2 && d !== 5 ? items.map(t => { const n = +t.replace(/\s|\u202f/g, ''); return `${t} → ${sc(n)}`; }).join(' ; ') : '') };
  },
  calcul: l => {
    const ops = distincts(() => { const b = l === 3 ? ri(11, 25) : ri(3, 9), q = ri(4, l === 1 ? 12 : 60), r_ = ri(0, b - 1); return [b * q + r_, b, q, r_]; }, 3, o => `${o[2]}-${o[3]}`);
    return { type: 'paires', enonce: `Relie chaque division euclidienne à son quotient et son reste.`, pairs: ops.map(([a, b, q, r_]) => [`${fr(a)} ÷ ${b}`, `q = ${q}, r = ${r_}`]),
      expl: ops.map(([a, b, q, r_]) => `${fr(a)} = ${b} × ${q} + ${r_} (${r_} &lt; ${b})`).join(' ; ') + '.' };
  },
};
// ---------- chapitre 5
A[5] = {
  proprietes: () => ({ type: 'paires', enonce: `Relie chaque information à ce que l’on peut en déduire.`, pairs: shuffle([["(d₁) ⊥ (d₃) et (d₂) ⊥ (d₃)", "(d₁) // (d₂)"], ["(d₁) // (d₂) et (d₃) ⊥ (d₁)", "(d₃) ⊥ (d₂)"], ["(d₂) // (d₁) et (d₃) // (d₁)", "(d₂) // (d₃)"]]).map(p => p),
    expl: `Propriété 1 : deux droites ⊥ à une même droite sont parallèles. Propriété 2 : deux droites parallèles à une même droite sont parallèles. Propriété 3 : si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre.` }),
  defs: () => {
    const S = [['Deux droites parallèles se coupent toujours.', 1], ['Deux droites perpendiculaires sont sécantes.', 0], ['Deux droites sécantes sont toujours perpendiculaires.', 1], ["« (d) ⊥ (d') » se lit « (d) est perpendiculaire à (d') ».", 0], ['Par un point A, il passe une seule droite parallèle à une droite (d).', 0], ['Deux droites sécantes ont deux points communs.', 1], ["On vérifie un angle droit avec l’équerre.", 0], ["Deux droites qui ne se coupent pas sur la feuille sont toujours parallèles.", 1]];
    const ch = shuffle(S).slice(0, 5);
    return { type: 'tri', enonce: `Vrai ou faux ? Range chaque affirmation.`, items: ch.map(x => x[0]), bins: ['Vrai', 'Faux'], answer: ch.map(x => x[1]),
      expl: `Des droites parallèles ne se coupent jamais ; des droites sécantes ont un seul point commun et ne sont perpendiculaires que si elles forment un angle droit. Attention : deux droites qui ne se coupent pas sur la feuille peuvent se couper plus loin si on les prolonge.` };
  },
};
// ---------- chapitre 6
A[6] = {
  ranger: l => {
    const e = ri(2, 20), v = shuffle([...new Set([r(e + 0.5), r(e + 0.45), r(e + 0.05), r(e + 0.505), l === 1 ? r(e + 1) : r(e + 0.055)])]);
    const croiss = Math.random() < 0.5, items = v.sort((a, b) => croiss ? a - b : b - a).map(x => fr(x));
    return { type: 'ordre', enonce: `Range dans l’ordre <b>${croiss ? 'croissant' : 'décroissant'}</b>.`, items, sep: croiss ? '&lt;' : '&gt;',
      expl: `On compare les parties entières, puis les dixièmes, puis les centièmes… Par exemple ${fr(r(e + 0.5))} = ${fr(r(e + 0.5))}00 &gt; ${fr(r(e + 0.45))}0 car 5 dixièmes &gt; 4 dixièmes.` };
  },
  reperer: l => {
    const sub = 10, start = l === 1 ? 0 : ri(1, 8), unit = l === 3 ? 0.1 : 1, n = 3;
    let t; do t = ri(1, n * sub - 1); while (t % sub === 0);
    const val = r(start + t * unit / sub), labels = {}; for (let k = 0; k <= n; k++) labels[k * sub] = fr(r(start + k * unit));
    return { type: 'placer', enonce: `Place le point A d’abscisse <b>${fr(val)}</b>.`, ligne: { n, sub, labels }, answer: t, show: `A(${fr(val)})`,
      expl: `Chaque intervalle de ${fr(unit)} est partagé en 10 : une petite graduation vaut ${fr(r(unit / 10))}. ${fr(val)} = ${fr(start)} + ${t} × ${fr(r(unit / 10))}.` };
  },
  fracdec: () => {
    const n = ri(2, 9); let m = ri(11, 99); if (m % 10 === 0) m++;
    const pairs = shuffle([[frac(n, 10), fr(dec(n, 1))], [frac(n, 100), fr(dec(n, 2))], [frac(n, 1000), fr(dec(n, 3))], [frac(m, 10), fr(dec(m, 1))]]);
    return { type: 'paires', enonce: `Relie chaque fraction décimale à son écriture décimale.`, pairs,
      expl: `Diviser par 10, 100 ou 1 000, c’est avoir 1, 2 ou 3 chiffres après la virgule : ${frac(n, 100)} = ${fr(dec(n, 2))} (${n} centièmes).` };
  },
  comparer: () => {
    const ref = dec(ri(21, 89), 1), cand = shuffle([r(ref + 0.05), r(ref - 0.05), r(ref + 0.1), r(ref - 0.01), r(ref + 0.001), r(ref - 0.3)]);
    return { type: 'tri', enonce: `Trie ces nombres par rapport à <b>${fr(ref)}</b>.`, items: cand.map(x => fr(x)), bins: [`plus grand que ${fr(ref)}`, `plus petit que ${fr(ref)}`], answer: cand.map(x => x > ref ? 0 : 1),
      expl: `On écrit ${fr(ref)} = ${fr(ref, 3)} pour comparer chiffre à chiffre : ${cand.map(x => `${fr(x)} ${x > ref ? '&gt;' : '&lt;'} ${fr(ref)}`).join(' ; ')}.` };
  },
};
// ---------- chapitre 7
A[7] = {
  polygones: () => {
    const P = shuffle([[3, 'triangle'], [4, 'quadrilatère'], [5, 'pentagone'], [6, 'hexagone'], [8, 'octogone'], [10, 'décagone']]).slice(0, 4);
    return { type: 'paires', enonce: `Relie chaque polygone à son nombre de côtés.`, pairs: P.map(([k, nm]) => [nm, `${k} côtés`]), expl: P.map(([k, nm]) => `${nm} : ${k} côtés`).join(' ; ') + '.' };
  },
  position: l => {
    const R = l === 1 ? ri(3, 7) : dec(ri(30, 70), 1), ds = [...new Set([R, r(R - 0.5), r(R + 0.2), r(R - 1.5), r(R + 1), 0.5])];
    return { type: 'tri', enonce: `(C) est le cercle de centre O et de rayon ${fr(R)} cm. Range chaque point M selon la distance OM.`, items: ds.map(d => `OM = ${fr(d)} cm`), bins: ['M est dans le disque', 'M est hors du disque'], answer: ds.map(d => d <= R ? 0 : 1),
      expl: `Le disque contient le cercle et son intérieur : M est dans le disque si OM ≤ ${fr(R)} cm (attention : OM = ${fr(R)} cm, M est sur le cercle, donc dans le disque).` };
  },
  triangles: () => ({ type: 'paires', enonce: `Relie chaque description à la nature du triangle.`, pairs: shuffle([['deux côtés de même longueur', 'isocèle'], ['trois côtés de même longueur', 'équilatéral'], ['un angle droit', 'rectangle'], ['un angle droit et deux côtés égaux', 'rectangle isocèle']]),
    expl: `Isocèle : 2 côtés égaux ; équilatéral : 3 côtés égaux ; rectangle : un angle droit ; rectangle isocèle : les deux à la fois.` }),
};
// ---------- chapitre 8
A[8] = {
  x10: () => {
    const x = dec(ri(11, 99), 1), M = shuffle([10, 100, 0.1, 0.01]);
    return { type: 'paires', enonce: `Relie chaque calcul à son résultat.`, pairs: M.map(m => [`${fr(x)} × ${fr(m)}`, fr(r(x * m))]),
      expl: `× 10, × 100 : la virgule se décale de 1 ou 2 rangs vers la droite ; × 0,1, × 0,01 : de 1 ou 2 rangs vers la gauche.` };
  },
  conv: () => {
    const x = dec(ri(11, 99), 1), C = shuffle([['km', 'm', 1000], ['m', 'cm', 100], ['g', 'kg', 0.001], ['L', 'cL', 100]]).slice(0, 3);
    return { type: 'paires', enonce: `Relie chaque mesure à sa conversion.`, pairs: C.map(([a, b, k]) => [`${fr(x)} ${a}`, `${fr(r(x * k))} ${b}`]),
      expl: C.map(([a, b, k]) => `${fr(x)} ${a} = ${fr(r(x * k))} ${b}`).join(' ; ') + '. Chaque unité vaut 10 fois l’unité située à sa droite dans le tableau.' };
  },
  problemes: () => {
    const items = [], ans = [];
    while (items.length < 5) {
      const a = dec(ri(101, 999), 1), b = ri(3, 19), v = a * b;
      if (Math.abs(v - 500) < 80 || items.includes(`${fr(a)} × ${b}`)) continue;
      items.push(`${fr(a)} × ${b}`); ans.push(v > 500 ? 0 : 1);
    }
    if (!ans.includes(0) || !ans.includes(1)) return A[8].problemes();
    return { type: 'tri', enonce: `Grâce à un ordre de grandeur, trie ces produits.`, items, bins: ['plus de 500', 'moins de 500'], answer: ans,
      expl: items.map(t => { const [a, , b] = t.split(' '); return `${t} = ${fr(r(+a.replace(',', '.') * b))}`; }).join(' ; ') + '.' };
  },
};
// branchement : 40 % des questions de ces compétences prennent le nouveau format
for (const n in A) for (const sk of BANKS[n]) if (A[n][sk.id]) {
  const orig = sk.gen.bind(sk), alt = A[n][sk.id];
  sk.gen = function (l) { return Math.random() < 0.4 ? alt(l) : orig(l); };
}
})();
