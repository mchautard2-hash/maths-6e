// Chapitre 1 : Nombres relatifs
(() => {
const { ri, pick, fr, qcm, num, shuffle, r } = U, NEG = { neg: 1 };
const non0 = (a, b) => { let v; do v = ri(a, b); while (!v); return v; };
const vf = (e, v, x) => qcm(`Vrai ou faux ? ${e}`, v ? 'Vrai' : 'Faux', [v ? 'Faux' : 'Vrai'], x);
const demi = (a, b) => r(non0(a * 10, b * 10) / 10);
const lt = s => s.replace(/</g, '&lt;').replace(/>/g, '&gt;');
BANKS[1] = [
  { id: 'symboles', nom: 'Les symboles de comparaison', partie: 'I – Comparaison de nombres',
    gen(l) {
      if (l === 1) return qcm(...pick([['Que signifie le symbole ≠ ?', 'différent de', ['égal à', 'plus grand que', 'opposé à'], 'Le trait barre le signe égal : les deux nombres n’ont pas la même valeur. Exemple : 12 ≠ 9.'], ['Que signifie le symbole ≤ ?', 'inférieur ou égal à', ['strictement inférieur à', 'supérieur ou égal à', 'différent de'], 'Le trait sous le symbole veut dire « ou égal ». Exemples : 7 ≤ 8 et 7 ≤ 7.'], ['Que signifie le symbole ≥ ?', 'supérieur ou égal à', ['strictement supérieur à', 'inférieur ou égal à', 'égal à'], 'Exemples : 15 ≥ 13 et 15 ≥ 15.']]));
      const a = ri(3, 20), b = a + pick([-2, -1, 0, 0, 1, 2]), s = pick(['<', '≤', '>', '≥', '≠']), v = { '<': a < b, '≤': a <= b, '>': a > b, '≥': a >= b, '≠': a !== b }[s];
      if (l === 2) return vf(`${a} ${lt(s)} ${b}`, v, `On lit « ${a} est ${{ '<': 'strictement inférieur', '≤': 'inférieur ou égal', '>': 'strictement supérieur', '≥': 'supérieur ou égal', '≠': 'différent' }[s]} ${s === '≠' ? 'de' : 'à'} ${b} ». ${v ? 'C’est vrai.' : 'C’est faux.'}${a === b ? ' Les deux nombres sont égaux : seuls = ; ≤ et ≥ conviennent.' : ''}`);
      return qcm(...pick([['x est un nombre entier et x &lt; 4. Quelle est la plus grande valeur possible de x ?', '3', ['4', '5', '0'], '« Strictement inférieur à 4 » : 4 ne convient pas. Le plus grand entier possible est 3.'], ['x est un nombre entier et x ≤ 4. Quelle est la plus grande valeur possible de x ?', '4', ['3', '5'], '« Inférieur ou égal à 4 » : 4 convient.'], ['Un manège est interdit aux moins de 120 cm. Quelles tailles t (en cm) sont autorisées ?', 't ≥ 120', ['t &gt; 120', 't ≤ 120', 't &lt; 120'], 'Une personne de 120 cm n’a pas « moins de 120 cm » : elle peut entrer. On écrit t ≥ 120.']]));
    } },
  { id: 'vocab', nom: 'Positif, négatif, relatif', partie: 'II – Nombres relatifs',
    gen(l) {
      if (l === 1) return { type: 'tri', enonce: 'Range ces nombres.', bins: ['strictement négatif', 'strictement positif'], ...(() => { const L = shuffle([-ri(1, 20), -ri(1, 9) - .5, ri(1, 20), r(ri(1, 9) / 10), -r(ri(1, 9) / 100)]); return { items: L.map(v => v > 0 && Math.random() < .5 ? '+ ' + fr(v) : fr(v)), answer: L.map(v => +(v > 0)) }; })(), expl: 'Un nombre négatif s’écrit toujours avec le signe −. Sans signe, ou avec +, le nombre est positif.' };
      if (l === 2) return vf(...pick([['0 est à la fois positif et négatif.', 1, 'C’est le seul nombre dans ce cas.'], ['0 est strictement positif.', 0, 'Strictement positif veut dire plus grand que 0. Or 0 n’est pas plus grand que 0.'], ['8 est un nombre relatif.', 1, 'Les nombres relatifs sont les nombres positifs et les nombres négatifs. 8 est positif.'], ['Un nombre écrit sans signe est négatif.', 0, 'Sans signe, il est positif : 5 = + 5.'], ['− 0,3 est un nombre négatif.', 1, 'Il est écrit avec le signe − : il est inférieur à 0.']]));
      const n = ri(2, 5), m = ri(2, 5), L = shuffle([...Array(n)].map(() => -demi(1, 15)).map(v => -Math.abs(v)).concat([...Array(m)].map(() => Math.abs(demi(1, 15))), [0]));
      return num(`Combien y a-t-il de nombres <b>strictement négatifs</b> dans cette liste ?<br>${L.map(v => fr(v)).join(' ; ')}`, n, `Ce sont ceux qui ont le signe − : ${L.filter(v => v < 0).map(v => fr(v)).join(' ; ')}. Le nombre 0 n’est pas strictement négatif.`);
    } },
  { id: 'abscisse', nom: 'Se repérer sur une droite graduée', partie: 'III – Repérage sur une droite graduée',
    gen(l) {
      if (l === 1) { const v = non0(-6, 6); return num('Quelle est l’abscisse du point A ?', v, `On compte les graduations à partir de 0, vers la ${v < 0 ? 'gauche : l’abscisse est négative' : 'droite : l’abscisse est positive'}. A(${fr(v)}).`, { ...NEG, svg: F5.droite(-7, 7, 1, x => x === 0 || x === 1 ? x : '', { A: v }) }); }
      if (l === 2) { const v = non0(-6, 6); return { type: 'placer', nom: 'B', enonce: `Place le point B d’abscisse <b>${fr(v)}</b>.`, ligne: { n: 14, sub: 1, labels: { 7: '0', 8: '1' } }, answer: v + 7, show: `B est à ${Math.abs(v)} graduation${Math.abs(v) > 1 ? 's' : ''} de 0, à ${v < 0 ? 'gauche' : 'droite'}`, expl: `${fr(v)} est ${v < 0 ? 'négatif : on part de 0 vers la gauche' : 'positif : on part de 0 vers la droite'}.` }; }
      const p = pick([.5, .2, 2, 5]), k = non0(-6, 6), v = r(k * p), g = p === .5 ? 2 : p === .2 ? 5 : p === 2 ? 5 : 2, e = r(g * p);
      return num('Quelle est l’abscisse du point A ? <span class="small">(attention à la valeur d’une graduation)</span>', v, `De 0 à ${fr(e)}, il y a ${g} intervalles : une graduation vaut ${fr(e)} ÷ ${g} = ${fr(p)}. A est à ${Math.abs(k)} graduation${Math.abs(k) > 1 ? 's' : ''} de 0, à ${v < 0 ? 'gauche' : 'droite'} : A(${fr(v)}).`, { ...NEG, svg: F5.droite(-7 * p, 7 * p, p, x => x === 0 || Math.abs(x - e) < 1e-9 ? fr(x) : '', { A: v }) });
    } },
  { id: 'valabs', nom: 'Valeur absolue et opposé', partie: 'III – Repérage sur une droite graduée',
    gen(l) {
      const v = l === 1 ? non0(-20, 20) : demi(-15, 15);
      if (l < 3) return Math.random() < .5 ? num(`Quelle est la valeur absolue de ${fr(v)} ?`, Math.abs(v), `La valeur absolue est la distance à zéro : elle est toujours positive. Celle de ${fr(v)} est ${fr(Math.abs(v))}.`, NEG) : num(`Quel est l’opposé de ${fr(v)} ?`, -v, `Deux nombres opposés ont la même valeur absolue et des signes contraires : l’opposé de ${fr(v)} est ${fr(-v)}.`, NEG);
      return pick([() => qcm(`Quels nombres ont pour valeur absolue ${fr(Math.abs(v))} ?`, `${fr(-Math.abs(v))} et ${fr(Math.abs(v))}`, [`${fr(Math.abs(v))} seulement`, `${fr(-Math.abs(v))} seulement`, 'aucun nombre'], 'Deux nombres sont à cette distance de zéro : un de chaque côté.'),
        () => num('Quel nombre est égal à son opposé ?', 0, '0 est à la distance 0 de zéro : son opposé est 0.', NEG),
        () => num(`Quelle est la distance entre ${fr(v)} et son opposé sur la droite graduée ?`, r(2 * Math.abs(v)), `Chacun est à ${fr(Math.abs(v))} de zéro, de part et d’autre : ${fr(Math.abs(v))} × 2 = ${fr(r(2 * Math.abs(v)))}.`)])();
    } },
  { id: 'comparer', nom: 'Comparer des nombres relatifs', partie: 'IV – Comparaison de nombres relatifs',
    gen(l) {
      const cmp = (a, b, x) => qcm(`Complète : ${fr(a)} … ${fr(b)}`, a < b ? '&lt;' : '&gt;', [a < b ? '&gt;' : '&lt;', '='], x);
      if (l === 1) { const a = -ri(1, 20), b = ri(1, 20), i = Math.random() < .5; return cmp(i ? a : b, i ? b : a, `Règle 1 : tout nombre négatif est inférieur à tout nombre positif. Donc ${fr(a)} &lt; ${fr(b)}.`); }
      if (l === 2) { const a = -ri(1, 20); let b; do b = -ri(1, 20); while (a === b); return cmp(a, b, `Règle 2 : entre deux nombres négatifs, le plus grand est le plus proche de zéro. Donc ${fr(Math.min(a, b))} &lt; ${fr(Math.max(a, b))}.`); }
      const e = ri(1, 6), L = [...new Set([-e, -r(e + ri(1, 4) / 10), -r(e + ri(5, 9) / 10), -r(e + ri(11, 49) / 100 + .5), ri(1, 5), 0])].slice(0, 5), c = Math.random() < .5;
      return { type: 'ordre', enonce: `Range dans l’ordre <b>${c ? 'croissant' : 'décroissant'}</b>.`, items: L.sort((a, b) => c ? a - b : b - a).map(v => fr(v)), sep: c ? '&lt;' : '&gt;', expl: 'Les négatifs d’abord : le plus petit est le plus éloigné de zéro. Puis 0, puis les positifs.' };
    } },
  { id: 'repere', nom: 'Se repérer dans le plan', partie: 'V – Repérage dans un plan',
    gen(l) {
      const x = non0(-4, 4), y = non0(-4, 4);
      if (l === 1) return qcm(...pick([['Dans un repère, l’axe horizontal est…', 'l’axe des abscisses', ['l’axe des ordonnées', 'l’axe de symétrie'], 'Abscisses : horizontal. Ordonnées : vertical.'], ['Un point M a pour coordonnées (− 3 ; 5). Quelle est son ordonnée ?', '5', ['− 3', '3', '− 5'], 'On cite toujours l’abscisse en premier, puis l’ordonnée.'], ['Un point P a pour coordonnées (4 ; − 2). Quelle est son abscisse ?', '4', ['− 2', '2', '− 4'], 'L’abscisse est le premier nombre.']]));
      if (l === 2) return { type: 'multi', neg: 1, enonce: 'Lis les coordonnées du point A.', labels: ['abscisse :', 'ordonnée :'], answer: [x, y], svg: F5.repere({ A: [x, y] }), expl: `On lit d’abord sur l’axe horizontal : ${fr(x)}, puis sur l’axe vertical : ${fr(y)}. A(${fr(x)} ; ${fr(y)}).` };
      let x2, y2; do { x2 = non0(-4, 4); y2 = non0(-4, 4); } while (Math.abs(x2 - x) + Math.abs(y2 - y) < 3 || (x2 === y && y2 === x));
      const P = shuffle([[x, y], [y, x], [-x, y], [x2, y2]].filter((p, i, a) => a.findIndex(q => q[0] === p[0] && q[1] === p[1]) === i)), nomP = 'ABCD', i = P.findIndex(p => p[0] === x && p[1] === y);
      return qcm(`Quel point a pour coordonnées (${fr(x)} ; ${fr(y)}) ?`, nomP[i], [...nomP].slice(0, P.length).filter((_, j) => j !== i), `On part de l’origine : ${Math.abs(x)} vers la ${x < 0 ? 'gauche' : 'droite'}, puis ${Math.abs(y)} vers le ${y < 0 ? 'bas' : 'haut'}. On arrive au point ${nomP[i]}.`, { svg: F5.repere(Object.fromEntries(P.map((p, j) => [nomP[j], p]))) });
    } },
  { id: 'situations', nom: 'Températures, altitudes, dates', partie: 'II et IV',
    gen(l) {
      if (l === 1) return qcm(...pick([['Une plongeuse est à 12 m sous le niveau de la mer. Quelle est son altitude ?', '− 12 m', ['12 m', '0 m'], 'Le niveau de la mer est le zéro. En dessous, l’altitude est négative.'], ['Au parking, le rez-de-chaussée est le niveau 0. Quel est le deuxième sous-sol ?', '− 2', ['2', '− 1', '0'], 'Les sous-sols sont en dessous de 0 : − 1, puis − 2.'], ['L’empereur Auguste est né en 63 avant J.-C. Comment peut-on noter cette année ?', '− 63', ['63', '+ 63'], 'Les années avant J.-C. se notent avec un nombre négatif.']]));
      const V = shuffle(['Oslo', 'Moscou', 'Québec', 'Paris', 'Kiruna']).slice(0, 4), T = shuffle([-ri(12, 20), -ri(6, 11), -ri(1, 5), ri(1, 8)]), f = Math.random() < .5, m = f ? Math.min(...T) : Math.max(...T.filter(t => t < 0));
      if (l === 2) return qcm(`Températures : ${V.map((v, i) => `${v} ${fr(T[i])} °C`).join(' ; ')}.<br>${f ? 'Où fait-il le plus froid ?' : 'Parmi les villes où il gèle (température négative), où fait-il le moins froid ?'}`, V[T.indexOf(m)], V.filter((_, i) => T[i] !== m), `${f ? 'La plus petite température est' : 'Parmi les négatifs, le plus grand est le plus proche de zéro :'} ${fr(m)} °C.`);
      const a = -ri(2, 9), b = ri(1, 9); return num(`Le matin, il fait ${fr(a)} °C. L’après-midi, il fait ${b} °C. De combien de degrés la température a-t-elle augmenté ?`, b - a, `De ${fr(a)} à 0, il y a ${-a} degrés. De 0 à ${b}, il y a ${b} degrés. ${-a} + ${b} = ${b - a}.`, { unit: '°C' });
    } },
];
})();
