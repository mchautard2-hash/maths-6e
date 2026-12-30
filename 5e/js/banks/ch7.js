// Chapitre 7 : Les fractions
(() => {
const { ri, pick, fr, qcm, num, shuffle, r, frac, gcd } = U, pour = (a, b) => frac(a, b);
const red = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
BANKS[7] = [
  { id: 'quotient', nom: 'La fraction, un quotient et un nombre', partie: 'I – La fraction : un quotient, donc un nombre',
    gen(l) {
      const a = ri(2, 9), b = pick([2, 4, 5, 8, 10].filter(x => x !== a));
      if (l === 1) return pick([() => qcm(`${pour(a, b)} est égal à…`, `${a} ÷ ${b}`, [`${b} ÷ ${a}`, `${a} × ${b}`, `${a} − ${b}`], `La fraction ${pour(a, b)} est le quotient de ${a} par ${b}.`), () => qcm(`Dans ${pour(a, b)}, que représente ${b} ?`, 'le dénominateur', ['le numérateur', 'le quotient'], 'Le dénominateur est en bas : il indique en combien de parts égales on partage l’unité.')])();
      if (l === 2) { const [x, y] = pick([[1, 2], [3, 2], [1, 4], [3, 4], [5, 4], [1, 5], [2, 5], [7, 5], [7, 10], [9, 2]]); return num(`Donne l’écriture décimale de ${pour(x, y)}.`, x / y, `${x} ÷ ${y} = ${fr(x / y)}.`); }
      return pick([() => num(`Complète : ${b} × ${pour(a, b)} = ?`, a, `${pour(a, b)} est le nombre qui, multiplié par ${b}, donne ${a}.`), () => qcm('Quel nombre, multiplié par 3, donne 7 ?', pour(7, 3), [pour(3, 7), '2,3', '4'], `3 × ${pour(7, 3)} = 7. La division 7 ÷ 3 ne s’arrête pas : 2,3 n’est qu’une valeur approchée (3 × 2,3 = 6,9).`), () => { const p = ri(2, 5), n = p + ri(1, 3); return qcm(`On partage équitablement ${p} pizzas entre ${n} amis. Quelle part reçoit chacun ?`, `${pour(p, n)} de pizza`, [`${pour(n, p)} de pizza`, `${pour(1, n)} de pizza`], `${p} ÷ ${n} = ${pour(p, n)}.`); }])();
    } },
  { id: 'droite', nom: 'Fractions sur une demi-droite', partie: 'I – Une fraction est un nombre',
    gen(l) {
      const d = pick([3, 4, 5, 6]); let k; do k = ri(1, 2 * d - 1); while (k === d);
      if (l === 1) return { type: 'placer', nom: 'A', enonce: `Place le point A d’abscisse ${pour(k, d)}.`, ligne: { n: 2, sub: d, labels: { 0: '0', [d]: '1', [2 * d]: '2' } }, answer: k, show: `A est à la ${k}${k === 1 ? 're' : 'e'} graduation après 0`, expl: `L’unité est partagée en ${d} : chaque graduation vaut ${pour(1, d)}.` };
      const sv = (D, K) => ({ svg: F5.droite(0, 2, 1 / D, v => Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : '', { A: K / D }) });
      if (l === 2) return qcm('Quelle est l’abscisse du point A ?', pour(k, d), [pour(d, k), pour(k + 1, d), pour(k, 2 * d)], `L’unité est partagée en ${d} parts égales. A est à ${k} parts de 0.`, sv(d, k));
      const [m, e] = pick([[2, 3], [1, 3], [3, 4], [1, 4], [1, 2], [3, 2], [4, 3], [5, 4]]), D = e * pick([2, 3]); return qcm('Quelle fraction est aussi égale à l’abscisse du point A ?', pour(m, e), [pour(m + 1, e), pour(e, m + (m === e ? 1 : 0)), pour(m, D)].filter(z => z !== pour(m, e)), `A est à ${m * D / e} graduations sur ${D} : ${pour(m * D / e, D)} = ${pour(m, e)}.`, sv(D, m * D / e));
    } },
  { id: 'egales', nom: 'Fractions égales', partie: 'II – Fractions égales',
    gen(l) {
      const [a, b] = pick([[2, 3], [3, 4], [2, 5], [4, 7], [5, 6], [3, 8], [5, 9], [7, 4]]), k = ri(2, 9);
      if (l === 1) return num(`Complète : ${pour(a, b)} = ${pour('?', b * k)}`, a * k, `${b} × ${k} = ${b * k}, donc on multiplie aussi le numérateur par ${k} : ${a} × ${k} = ${a * k}.`);
      if (l === 2) return pick([() => num(`Complète : ${pour(a * k, b * k)} = ${pour(a, '?')}`, b, `${a * k} ÷ ${k} = ${a}, donc ${b * k} ÷ ${k} = ${b}.`), () => { const D = pick([4, 5, 20, 25, 50]), n = ri(1, D - 1); return num(`Complète : ${pour(n, D)} = ${pour('?', 100)}`, n * 100 / D, `${D} × ${100 / D} = 100, donc ${n} × ${100 / D} = ${n * 100 / D}.`); }])();
      const f = [[a * k, b * k], [a * (k + 1), b * (k + 1)], [a * 10, b * 10]], x = [a + k, b + k]; return qcm(`Quelle fraction n’est <b>pas</b> égale à ${pour(a, b)} ?`, pour(...x), f.map(z => pour(...z)), `On a ajouté ${k} en haut et en bas : cela change la valeur de la fraction. Il faut multiplier ou diviser par un même nombre non nul.`);
    } },
  { id: 'simplifier', nom: 'Simplifier une fraction', partie: 'III – Simplifier une fraction',
    gen(l) {
      const [a, b] = pick([[2, 3], [3, 4], [2, 5], [4, 5], [5, 6], [3, 7], [7, 8], [5, 3], [7, 10]]), k = l === 1 ? pick([2, 5, 10]) : l === 2 ? pick([3, 4, 6, 9]) : pick([12, 15, 18, 24]);
      if (l === 3 && Math.random() < .35) { const n = ri(3, 9), d = ri(4, 12); return num(`${pour(n * d, d)} est égal à un nombre entier. Lequel ?`, n, `${n * d} ÷ ${d} = ${n}. Une fraction peut être un nombre entier.`); }
      return { type: 'multi', enonce: `Simplifie le plus possible ${pour(a * k, b * k)}.`, labels: ['numérateur :', 'dénominateur :'], answer: [a, b], expl: `On divise en haut et en bas par ${k} (en une ou plusieurs étapes) : ${pour(`${a * k} ÷ ${k}`, `${b * k} ÷ ${k}`)} = ${pour(a, b)}.` };
    } },
  { id: 'comparer', nom: 'Comparer des fractions', partie: 'IV – Comparer des fractions',
    gen(l) {
      const c = (p, q, x, svg) => { const s = p[0] * q[1] - q[0] * p[1]; return qcm(`Complète : ${pour(...p)} … ${pour(...q)}`, s < 0 ? '&lt;' : s > 0 ? '&gt;' : '=', ['&lt;', '&gt;', '='], x, svg ? { svg } : {}); };
      const d = ri(5, 9), a = ri(1, d - 2), n = ri(2, 7), e = ri(n + 1, n + 5);
      if (l === 1) return Math.random() < .5 ? c([a, d], [a + 1, d], `Même dénominateur : les parts ont la même taille, et ${a} &lt; ${a + 1}.`) : c([n, e], [n, e + 2], `Même numérateur : autant de parts, mais les parts sont plus grandes quand le dénominateur est plus petit.`, F5.bande([[n, e, ''], [n, e + 2, '']]));
      if (l === 2) return c([n, n + ri(1, 3)], [n + ri(1, 3), n], 'La première est plus petite que 1 (numérateur &lt; dénominateur). La seconde est plus grande que 1.');
      const b = pick([3, 4, 5, 6]), k = pick([2, 3]), x = ri(1, b - 1), y = x * k + pick([-1, 0, 1]); return y < 1 ? this.gen(3) : c([x, b], [y, b * k], `Même dénominateur : ${pour(x, b)} = ${pour(x * k, b * k)}. On compare ${x * k} et ${y}.`);
    } },
  { id: 'quantite', nom: 'Prendre une fraction d’une quantité', partie: 'V – Prendre une fraction d’une quantité',
    gen(l) {
      const d = pick([3, 4, 5, 6, 8]), n = ri(2, d - 1), k = ri(3, 12);
      if (l === 1) return num(`Calcule ${pour(1, d)} de ${d * k} €.`, k, `${d * k} ÷ ${d} = ${k}.`, { unit: '€' });
      if (l === 2) return num(`Calcule ${pour(n, d)} de ${d * k} L.`, n * k, `(${d * k} ÷ ${d}) × ${n} = ${k} × ${n} = ${n * k}.`, { unit: 'L', svg: F5.bande([[n, d, '']]) });
      return pick([() => { const m = pick([[3, 4], [2, 3], [5, 6], [1, 5], [5, 12], [7, 10]]); return num(`Combien de minutes représentent ${pour(...m)} d’une heure ?`, 60 * m[0] / m[1], `(60 ÷ ${m[1]}) × ${m[0]} = ${60 / m[1]} × ${m[0]} = ${60 * m[0] / m[1]}.`, { unit: 'min' }); }, () => num(`Lina a lu ${pour(n, d)} de son livre, soit ${n * k * 4} pages. Combien le livre a-t-il de pages ?`, d * k * 4, `${n} parts font ${n * k * 4} pages : une part fait ${n * k * 4} ÷ ${n} = ${k * 4} pages. Le livre : ${d} × ${k * 4} = ${d * k * 4}.`, { unit: 'pages', svg: F5.bande([[n, d, '']]) })])();
    } },
  { id: 'proportion', nom: 'Proportion et pourcentage', partie: 'VI – Proportion et pourcentage',
    gen(l) {
      const D = pick([10, 20, 25, 50]), n = ri(2, D - 1);
      if (l === 1) return qcm(`Dans une classe de ${D} élèves, ${n} font du sport. Quelle est la proportion d’élèves sportifs ?`, pour(n, D), [pour(D, n), pour(n, 100), pour(D - n, D)], 'Proportion = effectif du groupe ÷ effectif total.');
      if (l === 2) return num(`Dans un groupe de ${D} élèves, ${n} viennent à vélo. Quel est le pourcentage d’élèves qui viennent à vélo ?`, n * 100 / D, `${pour(n, D)} = ${pour(n * 100 / D, 100)} = ${n * 100 / D} %.`, { unit: '%' });
      const p = pick([10, 20, 25, 50, 30]), v = 20 * ri(2, 9), x = r(p * v / 100); return pick([() => num(`Un jeu coûte ${v} €. Remise : ${p} %. Combien de réduction obtient-on ?`, x, `${pour(p, 100)} × ${v} = ${fr(x)}.`, { unit: '€' }), () => num(`Un jeu coûte ${v} €. Remise : ${p} %. Quel est le nouveau prix ?`, r(v - x), `Réduction : ${pour(p, 100)} × ${v} = ${fr(x)}. Nouveau prix : ${v} − ${fr(x)} = ${fr(r(v - x))}.`, { unit: '€' })])();
    } },
];
})();
