// Chapitre 6 : Inégalité triangulaire et angles d'un triangle
(() => {
const { ri, pick, fr, qcm, num, shuffle, r } = U, A = s => `<span class="ang">${s}</span>`, cm = x => `${fr(r(x))} cm`;
const N3 = () => pick(['ABC', 'EFG', 'RST', 'KLM', 'JEU']);
BANKS[6] = [
  { id: 'inegalite', nom: 'L’inégalité triangulaire', partie: 'I – Inégalité triangulaire',
    gen(l) {
      const [a, b, c] = N3();
      if (l === 1) return qcm(...pick([[`Dans un triangle ${a}${b}${c} non aplati, on a toujours…`, `${a}${b} &lt; ${a}${c} + ${c}${b}`, [`${a}${b} &gt; ${a}${c} + ${c}${b}`, `${a}${b} = ${a}${c} + ${c}${b}`], 'Chaque côté est plus petit que la somme des deux autres : la ligne droite est le plus court chemin.'], ['Pour savoir si un triangle est constructible, on compare…', 'le plus grand côté à la somme des deux autres', ['le plus petit côté à la somme des deux autres', 'les trois côtés à 180'], 'Si le plus grand côté convient, les deux autres conviennent forcément.']]));
      const x = ri(3, 8), y = ri(3, 8);
      if (l === 2) return qcm(`Si ${a}${b} = ${a}${c} + ${c}${b}, alors…`, `${c} appartient au segment [${a}${b}]`, [`le triangle est rectangle en ${c}`, `${c} est le milieu de [${a}${b}]`, 'c’est impossible'], `Les trois points sont alignés : le triangle est « aplati ». ${c} n’est pas forcément le milieu.`);
      return num(`Deux côtés d’un triangle mesurent ${x} cm et ${y} cm. Le troisième mesure un nombre entier de centimètres et le triangle n’est pas aplati. Quelle est la plus grande longueur possible du troisième côté ?`, x + y - 1, `Il doit être strictement inférieur à ${x} + ${y} = ${x + y} : au plus ${x + y - 1} cm.`, { unit: 'cm' });
    } },
  { id: 'constructible', nom: 'Ce triangle est-il constructible ?', partie: 'I – Méthode',
    gen(l) {
      const d = l === 1 ? 1 : 10, a = ri(3 * d, 7 * d), b = ri(3 * d, 7 * d), t = pick(l === 3 ? [-1, 0, 1] : [-1, 1]), g = t < 0 ? a + b - ri(1, Math.min(a, b) - 1) : a + b + t * ri(1, 2 * d), G = Math.max(g, a, b), s = a + b + g - G, [A1, B1, C1] = N3(), V = shuffle([a, b, g]).map(v => cm(v / d));
      const R = G < s ? 'Oui' : G === s ? 'Oui, mais il est aplati' : 'Non';
      return qcm(`Peut-on construire un triangle ${A1}${B1}${C1} dont les côtés mesurent ${V.join(', ')} ?`, R, ['Oui', 'Non', 'Oui, mais il est aplati'], `Le côté le plus long mesure ${cm(G / d)}. Somme des deux autres : ${cm(s / d)}. ${fr(r(G / d))} ${G < s ? '&lt;' : G > s ? '&gt;' : '='} ${fr(r(s / d))}.`);
    } },
  { id: 'somme', nom: 'Calculer le troisième angle', partie: 'II – Somme des angles d’un triangle',
    gen(l) {
      const N = N3(), a = ri(25, 75), b = ri(25, 75), c = 180 - a - b;
      if (l === 1) return qcm('Dans un triangle, la somme des mesures des trois angles est égale à…', '180°', ['90°', '360°', 'cela dépend du triangle'], 'C’est vrai pour tous les triangles, petits ou grands.');
      if (l === 2) return num(`Combien mesure l’angle ${A(N[0] + N[2] + N[1])} ?`, c, `Je travaille dans le triangle ${N}.<br>${a} + ${b} = ${a + b}<br>180 − ${a + b} = ${c}. L’angle mesure ${c}°.`, { unit: '°', svg: F5.tri(a, b, N, { ang: [a + '°', b + '°', '?'] }) });
      return pick([() => { const x = ri(20, 80), y = ri(20, 80), ok = Math.random() < .5, z = 180 - x - y + (ok ? 0 : pick([-10, -5, 5, 10])); return qcm(`Existe-t-il un triangle dont les angles mesurent ${x}°, ${y}° et ${z}° ?`, ok ? 'Oui' : 'Non', [ok ? 'Non' : 'Oui'], `${x} + ${y} + ${z} = ${x + y + z}${ok ? '' : ', et non 180'}.`); }, () => qcm('Un triangle peut-il avoir deux angles obtus ?', 'Non', ['Oui'], 'Deux angles obtus dépassent déjà 90 + 90 = 180.')])();
    } },
  { id: 'isocele', nom: 'Angles d’un triangle isocèle', partie: 'III – Angles des triangles particuliers',
    gen(l) {
      const N = N3(), b = ri(25, 75), s = 180 - 2 * b, [p, q, S] = N;
      if (l === 1) return num(`${N} est isocèle en ${S} et ${A(S + p + q)} = ${b}°. Combien mesure ${A(S + q + p)} ?`, b, `Dans un triangle isocèle, les deux angles à la base sont égaux.`, { unit: '°', svg: F5.tri(b, b, N, { c: [0, 1, 1], ang: [b + '°', '?', ''] }) });
      if (l === 2) return num(`${N} est isocèle en ${S} et ${A(S + p + q)} = ${b}°. Combien mesure ${A(p + S + q)} ?`, s, `Les angles à la base mesurent ${b}° chacun : 2 × ${b} = ${2 * b}, puis 180 − ${2 * b} = ${s}.`, { unit: '°', svg: F5.tri(b, b, N, { c: [0, 1, 1], ang: [b + '°', '', '?'] }) });
      return num(`${N} est isocèle en ${S} et ${A(p + S + q)} = ${s}°. Combien mesure ${A(S + p + q)} ?`, b, `180 − ${s} = ${2 * b} pour les deux angles à la base. ${2 * b} ÷ 2 = ${b}.`, { unit: '°', svg: F5.tri(b, b, N, { c: [0, 1, 1], ang: ['?', '', s + '°'] }) });
    } },
  { id: 'particuliers', nom: 'Triangles équilatéral et rectangle', partie: 'III – Angles des triangles particuliers',
    gen(l) {
      const N = N3(), a = ri(20, 70);
      if (l === 1) return pick([() => num('Combien mesure chaque angle d’un triangle équilatéral ?', 60, 'Les trois angles sont égaux : 180 ÷ 3 = 60.', { unit: '°' }), () => qcm('Dans un triangle rectangle, la somme des deux angles aigus est…', '90°', ['180°', '60°', '45°'], '180 − 90 = 90.')])();
      if (l === 2) return num(`${N} est rectangle en ${N[0]}. Combien mesure ${A(N[0] + N[2] + N[1])} ?`, 90 - a, `Les deux angles aigus ont pour somme 90° : 90 − ${a} = ${90 - a}.`, { unit: '°', svg: F5.tri(90, a, N, { droit: 0, ang: ['', a + '°', '?'] }) });
      return pick([() => num(`${N} est rectangle et isocèle en ${N[0]}. Combien mesure ${A(N[0] + N[1] + N[2])} ?`, 45, 'Les deux angles aigus sont égaux et ont pour somme 90° : 90 ÷ 2 = 45.', { unit: '°' }), () => num(`${N} est équilatéral. On prolonge [${N[0]}${N[1]}] au-delà de ${N[1]}. Combien mesure l’angle formé avec [${N[1]}${N[2]}], à l’extérieur du triangle ?`, 120, 'L’angle plat mesure 180° : 180 − 60 = 120.', { unit: '°' })])();
    } },
  { id: 'deduire', nom: 'Trouver la nature d’un triangle', partie: 'III – Angles des triangles particuliers',
    gen(l) {
      const a = ri(25, 65), T = [[[a, 90 - a], a === 45 ? 'rectangle isocèle' : 'rectangle'], [[60, 60], 'équilatéral'], [[45, 90], 'rectangle isocèle'], [[70, 40], 'isocèle'], [[50, 80], 'isocèle'], [[35, 110], 'isocèle'], [[30, 70], 'quelconque']], t = l === 1 ? pick(T.slice(1, 3)) : pick(T), z = 180 - t[0][0] - t[0][1];
      return qcm(`Un triangle a deux angles qui mesurent ${t[0][0]}° et ${t[0][1]}°. Quelle est sa nature la plus précise ?`, t[1], ['rectangle', 'équilatéral', 'isocèle', 'rectangle isocèle', 'quelconque'], `Troisième angle : 180 − ${t[0][0] + t[0][1]} = ${z}°. Les angles sont ${t[0][0]}°, ${t[0][1]}° et ${z}°.`);
    } },
];
})();
