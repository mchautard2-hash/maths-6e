// Chapitre 6 : Fractions décimales et nombres décimaux
(() => {
const { ri, pick, fr, qcm, num, shuffle, dec, r, frac } = U;
const RG = ['dixièmes', 'centièmes', 'millièmes'];
BANKS[6] = [
  { id: 'fracdec', nom: 'Fraction décimale ↔ écriture décimale', partie: 'I et II – Fractions décimales',
    gen(l) {
      const k = l === 1 ? pick([1, 2]) : l === 2 ? pick([2, 3]) : 3, n = l === 3 ? pick([ri(1, 99), ri(1001, 99999)]) : ri(3, 999);
      const x = dec(n, k), p = 10 ** k;
      if (Math.random() < 0.6) return num(`Écris sous forme décimale : ${frac(n, p)}`, x, `Diviser par ${fr(p)}, c'est avoir ${k} chiffre${k > 1 ? 's' : ''} après la virgule : ${frac(n, p)} = ${fr(x)}${k === 3 && n < 100 ? ' (on complète avec des zéros)' : ''}.`, { show: fr(x) });
      return qcm(`Quelle fraction décimale est égale à ${fr(x)} ?`, frac(n, p), [frac(n, p * 10), frac(n * 10, p), p >= 100 ? frac(n, p / 10) : frac(n, 1000)],
        `${fr(x)} a ${k} chiffre${k > 1 ? 's' : ''} après la virgule : c'est ${fr(n)} ${RG[k - 1]}, soit ${frac(n, p)}.`);
    } },
  { id: 'chiffrede', nom: 'Chiffre des… / nombre de dixièmes, centièmes', partie: 'II – Rangs après la virgule',
    gen(l) {
      const x = dec(ri(10000, 999999), 3), s = fr(x); const [e, d] = U.clean(x).split('.');
      const dd = (d || '').padEnd(3, '0');
      if (l === 1 || (l === 2 && Math.random() < 0.5)) {
        const i = ri(0, 2); return num(`Dans ${fr(x)}, quel est le chiffre des <b>${RG[i]}</b> ?`, +dd[i], `Après la virgule : 1er chiffre = dixièmes, 2e = centièmes, 3e = millièmes. Le chiffre des ${RG[i]} est ${dd[i]}.`);
      }
      const i = l === 2 ? 0 : ri(0, 1), v = +(e + dd.slice(0, i + 1));
      return num(`Combien y a-t-il de <b>${RG[i]}</b> en tout dans ${fr(x)} ?`, v, `Le nombre de ${RG[i]} s'obtient en prenant tous les chiffres jusqu'à celui des ${RG[i]} (sans la virgule) : ${fr(v)}. Exemple du cours : dans 4,035 il y a 40 dixièmes.`, { show: fr(v) });
    } },
  { id: 'zeros', nom: 'Partie entière, partie décimale, zéros inutiles', partie: 'II – Règle des zéros',
    gen(l) {
      if (l === 1) { const x = dec(ri(1001, 99999), ri(1, 3)); const e = Math.floor(x); return num(`Quelle est la partie entière de ${fr(x)} ?`, e, `La partie entière est le nombre écrit avant la virgule : ${fr(e)}.`); }
      if (l === 2) { const x = dec(ri(101, 9999), 2); const e = Math.floor(x), d = r(x - e); return num(`${fr(x)} = ${fr(e)} + … : quelle est la partie décimale ?`, d, `La partie décimale est plus petite que 1 : ${fr(x)} = ${fr(e)} + ${fr(d)}.`, { show: fr(d) }); }
      let m = ri(101, 999); if (m % 10 === 0) m++; const base = dec(m, pick([1, 2])), z = '0'.repeat(ri(1, 2)) + fr(base) + '0'.repeat(ri(1, 2));
      const goodS = fr(base);
      return qcm(`Quelle est l'écriture la plus simple de <b>${z}</b> ?`, goodS, [z.replace(/^0+/, ''), z.replace(/0+$/, ''), fr(base * 10)],
        `On supprime les zéros à gauche de la partie entière (sauf le zéro des unités) et les zéros à droite de la partie décimale : ${goodS}.`);
    } },
  { id: 'reperer', nom: 'Repérer un point sur une demi-droite graduée', partie: 'III – Demi-droite graduée',
    gen(l) {
      let sub = l === 1 ? 10 : l === 2 ? pick([5, 10]) : pick([10, 4, 5]);
      const unitStep = l === 3 ? pick([0.1, 1]) : 1; if (unitStep === 0.1 && sub === 4) sub = 5; const start = l === 1 ? 0 : (l === 2 ? ri(0, 6) : r(ri(10, 60) / 10));
      const n = 4, i = ri(1, n * sub - 1); if (i % sub === 0) return this.gen(l);
      const val = r(start + i * unitStep / sub);
      const labels = {}; for (let k = 0; k <= n; k++) labels[k * sub] = fr(r(start + k * unitStep));
      const svg = G.graduated({ n, sub, px: 120, labels, points: { A: i }, w: 540 });
      return num(`Quelle est l'abscisse du point A ?`, val, `Entre deux nombres consécutifs écrits (écart ${fr(unitStep)}) il y a ${sub} petits intervalles : chacun vaut ${fr(r(unitStep / sub))}. A est à ${i} petit${i > 1 ? 's' : ''} intervalle${i > 1 ? 's' : ''} de ${fr(start)} : ${fr(start)} + ${i} × ${fr(r(unitStep / sub))} = ${fr(val)}, donc A(${fr(val)}).`, { svg, show: fr(val) });
    } },
  { id: 'comparer', nom: 'Comparer des nombres décimaux', partie: 'IV – Comparaison',
    gen(l) {
      let a, b;
      if (l === 1) { a = dec(ri(11, 99), 1); b = dec(ri(110, 990), 2); if (Math.floor(a) === Math.floor(b)) b = r(b + 1); }
      else if (l === 2) { const e = ri(1, 50); a = r(e + dec(ri(1, 9), 1)); b = r(e + dec(ri(10, 99), 2)); }
      else { const e = ri(0, 20); a = r(e + dec(ri(11, 99), 2)); b = r(a + pick([0.001, -0.001, 0.009, -0.09, 0])); }
      if (Math.random() < 0.5) [a, b] = [b, a];
      const sym = a < b ? '<' : a > b ? '>' : '=';
      const sb = sym === '=' ? (fr(b).includes(',') ? fr(b) + '0' : fr(b) + ',0') : fr(b);
      return qcm(`Choisis le bon symbole : ${fr(a)} … ${sb}`, sym, ['<', '>', '='],
        sym === '=' ? `${sb} = ${fr(a)} : un zéro écrit à droite de la partie décimale ne change pas la valeur du nombre.` : Math.floor(a) !== Math.floor(b) ? `Les parties entières sont différentes : on compare ${Math.floor(a)} et ${Math.floor(b)}.` : `Même partie entière : on compare les chiffres de la partie décimale un par un, de gauche à droite (dixièmes, puis centièmes…). Attention : 8,7 &gt; 8,65 car 7 dixièmes &gt; 6 dixièmes.`);
    } },
  { id: 'ranger', nom: 'Ranger des nombres décimaux', partie: 'V – Ranger',
    gen(l) {
      const e = ri(2, 30), t = shuffle([r(e + 0.8), r(e + 0.75), r(e + 0.08), r(e + 1)]).slice(0, l === 1 ? 3 : 4);
      const croiss = Math.random() < 0.6, c = t.slice().sort((x, y) => croiss ? x - y : y - x), s = croiss ? ' < ' : ' > ';
      const naive = t.slice().sort((x, y) => { const f = v => +U.clean(v).split('.')[1] || 0; return croiss ? f(x) - f(y) : f(y) - f(x); });
      return qcm(`Range dans l'ordre <b>${croiss ? 'croissant' : 'décroissant'}</b> : ${t.map(v => fr(v)).join(' ; ')}`, c.map(v => fr(v)).join(s), [naive.map(v => fr(v)).join(s), c.slice().reverse().map(v => fr(v)).join(s), t.map(v => fr(v)).join(s)],
        `${croiss ? 'Croissant : du plus petit au plus grand' : 'Décroissant : du plus grand au plus petit'}. Piège : ${fr(r(e + 0.8))} &gt; ${fr(r(e + 0.75))} car 8 dixièmes &gt; 7 dixièmes (ce n'est pas « 80 contre 75 »).`);
    } },
  { id: 'encadrer', nom: 'Encadrer et intercaler', partie: 'VI – Encadrer, intercaler',
    gen(l) {
      if (l === 3 && Math.random() < 0.5) {
        const a = dec(ri(11, 98), 1), b = r(a + 0.1);
        const good = fr(r(a + 0.05)); return qcm(`Quel nombre est compris entre ${fr(a)} et ${fr(b)} ?`, good, [fr(r(a + 0.5)), fr(r(b + 0.05)), fr(r(b + 0.01))], `On écrit ${fr(a)} = ${fr(a, 2)} et ${fr(b)} = ${fr(b, 2)} : par exemple ${good} est entre les deux.`);
      }
      const x = dec(ri(1000, 9999) * 10 + ri(1, 9), 3), p = l === 1 ? 1 : l === 2 ? 0.1 : 0.01, k = l - 1;
      const N = Math.round(x * 1000), P = 10 ** (3 - k), lo = dec(Math.floor(N / P) * P, 3), hi = r(lo + p), inf = Math.random() < 0.5;
      const nom = ['à l’unité', 'au dixième', 'au centième'][k];
      return num(`Encadre ${fr(x)} ${nom} : <b>${inf ? '?' : fr(lo, k)}</b> &lt; ${fr(x)} &lt; <b>${inf ? fr(hi, k) : '?'}</b>`, inf ? lo : hi, `Encadrement ${nom} (amplitude ${fr(p)}) : ${fr(lo, k)} &lt; ${fr(x)} &lt; ${fr(hi, k)}.`, { show: fr(inf ? lo : hi, k) });
    } },
  { id: 'arrondi', nom: 'Arrondir', partie: 'VII – Arrondir',
    gen(l) {
      const x = dec(ri(1000, 9999) * 10 + ri(1, 9), 3), k = l - 1, p = 10 ** -k;
      const N = Math.round(x * 1000), P = 10 ** (3 - k), lo = dec(Math.floor(N / P) * P, 3), hi = r(lo + p), nx = Math.floor(N / (P / 10)) % 10, ans = nx >= 5 ? hi : lo;
      const nom = ['à l’unité', 'au dixième', 'au centième'][k];
      return num(`Donne l'arrondi ${nom} de ${fr(x)}.`, ans, `On encadre : ${fr(lo, k)} &lt; ${fr(x)} &lt; ${fr(hi, k)}. Le chiffre juste à droite du rang demandé est ${nx} : ${nx >= 5 ? 'il vaut 5, 6, 7, 8 ou 9, on prend la valeur supérieure' : 'il vaut 0, 1, 2, 3 ou 4, on prend la valeur inférieure'}. Arrondi : ${fr(ans, k)}.`, { show: fr(ans, k) });
    } },
];
})();
