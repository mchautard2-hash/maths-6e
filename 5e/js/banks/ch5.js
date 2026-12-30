// Chapitre 5 : Arithmétique (et puissances : carrés et cubes)
(() => {
const { ri, pick, fr, qcm, num, shuffle, r } = U;
const div = n => { const D = []; for (let i = 1; i <= n; i++) if (n % i === 0) D.push(i); return D; }, som = n => [...String(n)].reduce((a, c) => a + +c, 0);
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
BANKS[5] = [
  { id: 'multiples', nom: 'Multiples et diviseurs', partie: 'I – Multiples et diviseurs',
    gen(l) {
      const a = ri(4, 12), b = ri(3, 12), n = a * b;
      if (l === 1) return pick([() => qcm(`${n} = ${a} × ${b}. Quelle phrase est vraie ?`, `${n} est un multiple de ${a}`, [`${n} est un diviseur de ${a}`, `${a} est un multiple de ${n}`], `${a} et ${b} sont des diviseurs de ${n} ; ${n} est un multiple de ${a} et de ${b}.`), () => qcm(`${n} = ${a} × ${b}. Quelle phrase est vraie ?`, `${a} est un diviseur de ${n}`, [`${a} est un multiple de ${n}`, `${n} est un diviseur de ${a}`], `${n} est divisible par ${a} : le reste est nul.`)])();
      if (l === 2) { const k = ri(6, 12), m = k * ri(3, 9); return num(`Quel est le multiple de ${k} compris entre ${m - ri(1, k - 1)} et ${m + ri(1, k - 1)} ?`.replace(/entre (\d+) et (\d+)/, (z, x, y) => `entre ${Math.max(+x, m - k + 1)} et ${Math.min(+y, m + k - 1)}`), m, `${k} × ${m / k} = ${m}.`); }
      const N = pick([12, 18, 20, 24, 28, 30, 36, 42, 45]), D = div(N);
      return pick([() => num(`Combien ${N} a-t-il de diviseurs ?`, D.length, `On cherche les paires : ${D.filter(d => d * d <= N).map(d => `${d} × ${N / d}`).join(', ')}. Les diviseurs sont ${D.join(' ; ')}.`), () => { const m = D[ri(2, D.length - 2)]; return num(`Il manque un diviseur de ${N} dans cette liste : ${D.filter(d => d !== m).join(' ; ')}. Lequel ?`, m, `${N} = ${m} × ${N / m}.`); }])();
    } },
  { id: 'premiers', nom: 'Nombres premiers', partie: 'I – Nombres premiers',
    gen(l) {
      if (l === 1) return qcm(...pick([['Un nombre premier a…', 'exactement deux diviseurs : 1 et lui-même', ['un seul diviseur', 'au moins trois diviseurs'], 'Exemples : 2 ; 3 ; 5 ; 7 ; 11…'], ['1 est-il un nombre premier ?', 'Non, il n’a qu’un seul diviseur', ['Oui, car il est divisible par 1'], 'Il faut exactement deux diviseurs.'], ['Quel est le seul nombre premier pair ?', '2', ['4', '0', '1'], 'Tous les autres nombres pairs sont divisibles par 1, par 2 et par eux-mêmes : cela fait au moins trois diviseurs.']]));
      const c = pick([9, 15, 21, 25, 27, 4, 6, 14, 22]), p = shuffle(PR.slice(1)).slice(0, 3), d = div(c)[1];
      if (l === 2) return qcm('Quel nombre n’est <b>pas</b> premier ?', String(c), p.map(String), `${c} = ${d} × ${c / d} : il a d’autres diviseurs que 1 et lui-même.`);
      const n = pick([30, 20]), L = PR.filter(x => x < n); return pick([() => num(`Combien y a-t-il de nombres premiers inférieurs à ${n} ?`, L.length, `Ce sont ${L.join(' ; ')}.`), () => { const i = ri(3, 8); return num(`Quel est le nombre premier qui suit ${PR[i]} ?`, PR[i + 1], `Les nombres premiers inférieurs à 30 : ${PR.join(' ; ')}.`); }])();
    } },
  { id: 'criteres', nom: 'Critères de divisibilité', partie: 'II – Critères de divisibilité',
    gen(l) {
      const C = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0', 3: 'la somme de ses chiffres est divisible par 3', 9: 'la somme de ses chiffres est divisible par 9', 4: 'le nombre formé par ses deux derniers chiffres est divisible par 4' };
      if (l === 1) { const k = pick([2, 5, 10, 3, 9, 4]); return qcm(`Un nombre entier est divisible par ${k} lorsque…`, C[k], shuffle(Object.keys(C).filter(z => +z !== k).map(z => C[z])).slice(0, 3), `C’est le critère de divisibilité par ${k}.`); }
      if (l === 2) { const k = pick([3, 9, 4]), n = Math.random() < .55 ? k * ri(Math.ceil(120 / k), Math.floor(3000 / k)) : ri(120, 3000), ok = n % k === 0, d2 = n % 100; return qcm(`${fr(n)} est-il divisible par ${k} ?`, ok ? 'Oui' : 'Non', [ok ? 'Non' : 'Oui'], k === 4 ? `Ses deux derniers chiffres forment ${String(d2).padStart(2, '0')}, qui ${ok ? 'est' : 'n’est pas'} divisible par 4.` : `Somme des chiffres : ${[...String(n)].join(' + ')} = ${som(n)}, qui ${som(n) % k ? 'n’est pas' : 'est'} divisible par ${k}.`); }
      const a = ri(1, 9), b = ri(1, 9), s = a + b, c = (9 - s % 9) % 9; if (c === 0) return this.gen(3);
      return pick([() => num(`Le nombre ${a}□${b} est divisible par 9. Quel chiffre faut-il écrire à la place du carré ?`, c, `${a} + ${b} = ${s}. Il faut ajouter ${c} pour obtenir ${s + c}, multiple de 9.`), () => { const t = ri(1, 9), z = [0, 5].filter(u => (4 + t + u) % 3 === 0)[0]; return z === undefined ? num(`Le nombre 4${a}□ est divisible par 2 et par 5. Quel est son chiffre des unités ?`, 0, 'Divisible par 2 et par 5 : il se termine par 0.') : num(`Le nombre 4${t}□ est divisible par 3 et par 5. Quel est son chiffre des unités ?`, z, `Il se termine par 0 ou 5. 4 + ${t} + ${z} = ${4 + t + z}, divisible par 3.${(4 + t + 5 - z) % 3 === 0 ? '' : ` Avec ${5 - z}, la somme serait ${4 + t + 5 - z}.`}`); }])();
    } },
  { id: 'carres', nom: 'Carrés et cubes', partie: 'III – Carré et cube d’un nombre',
    gen(l) {
      const n = ri(2, 12), c = pick([1, 2, 3, 4, 5, 10]);
      if (l === 1) return Math.random() < .5 ? num(`${n}² = ?`, n * n, `${n}² = ${n} × ${n} = ${n * n} (et non ${n} × 2).`) : num(`${c}³ = ?`, c ** 3, `${c}³ = ${c} × ${c} × ${c} = ${fr(c ** 3)} (et non ${c} × 3).`);
      if (l === 2) return pick([() => num(`${n * n} est le carré de quel nombre entier ?`, n, `${n} × ${n} = ${n * n}.`), () => num(`0,${ri(2, 9)}² = ?`.replace(/0,(\d)²/, (m, d) => { this._d = +d; return m; }), r(this._d * this._d / 100), `0,${this._d} × 0,${this._d} = ${fr(r(this._d ** 2 / 100))}.`), () => num(`${n * 10}² = ?`, n * n * 100, `${n * 10} × ${n * 10} = ${n * n} × 100 = ${fr(n * n * 100)}.`)])();
      return pick([() => num(`Quelle est l’aire d’un carré de côté ${n} cm ?`, n * n, `${n}² = ${n} × ${n} = ${n * n}.`, { unit: 'cm²' }), () => num(`Quel est le volume d’un cube d’arête ${c} cm ?`, c ** 3, `${c}³ = ${c} × ${c} × ${c} = ${fr(c ** 3)}.`, { unit: 'cm³' }), () => qcm('64 peut s’écrire…', '8² ou 4³', ['8² seulement', '32²', '4²'], '8 × 8 = 64 et 4 × 4 × 4 = 64.'), () => qcm('Quelle égalité est vraie ?', '3² + 4² = 5²', ['2³ = 3²', '10² + 10² = 20²', '5² = 10'], '9 + 16 = 25 = 5². Les autres : 8 ≠ 9 ; 200 ≠ 400 ; 25 ≠ 10.')])();
    } },
  { id: 'calculs', nom: 'Calculer avec des puissances', partie: 'IV – Calculer avec des puissances',
    gen(l) {
      const a = ri(2, 6), b = ri(2, 5), c = ri(1, 9);
      if (l === 1) return num(`Calcule : ${c} + ${a}²`, c + a * a, `La puissance d’abord : ${a}² = ${a * a}, puis ${c} + ${a * a} = ${c + a * a}.`);
      if (l === 2) return pick([() => num(`Calcule : ${b} × ${a}²`, b * a * a, `${a}² = ${a * a}, puis ${b} × ${a * a} = ${b * a * a}. L’exposant ne porte que sur ${a}.`), () => num(`Calcule : (${b} × ${a})²`, (a * b) ** 2, `Les parenthèses d’abord : ${b} × ${a} = ${a * b}, puis ${a * b}² = ${fr((a * b) ** 2)}.`)])();
      return pick([() => num(`Calcule : ${a + 5}² − ${b} × 2³`, (a + 5) ** 2 - b * 8, `${(a + 5) ** 2} − ${b} × 8 = ${(a + 5) ** 2} − ${b * 8} = ${(a + 5) ** 2 - b * 8}.`), () => num(`Calcule : (${a + b} − ${b})³ + ${c}`, a ** 3 + c, `(${a})³ + ${c} = ${a ** 3} + ${c} = ${a ** 3 + c}.`), () => num(`Calcule x² + ${b}x pour x = ${a}.`, a * a + a * b, `On remplace x par ${a} : ${a}² + ${b} × ${a} = ${a * a} + ${a * b} = ${a * a + a * b}.`)])();
    } },
  { id: 'problemes', nom: 'Problèmes de partage', partie: 'I et II',
    gen(l) {
      const k = pick([3, 4, 9]), n = l === 1 ? k * ri(12, 40) : ri(100, 400), ok = n % k === 0;
      if (l < 3) return qcm(`Peut-on répartir ${n} élèves en groupes de ${k} exactement, sans qu’il en reste ?`, ok ? 'Oui' : 'Non', [ok ? 'Non' : 'Oui'], k === 4 ? `Les deux derniers chiffres forment ${String(n % 100).padStart(2, '0')}, ${ok ? '' : 'non '}divisible par 4.` : `Somme des chiffres : ${som(n)}, ${ok ? '' : 'non '}divisible par ${k}.`);
      const g = pick([6, 8, 9, 12]), [x, y] = pick([[2, 3], [3, 4], [3, 5], [2, 5]]); return num(`Un pâtissier a ${g * x} éclairs et ${g * y} tartelettes. Il veut faire des boîtes identiques en utilisant tous les gâteaux. Combien de boîtes peut-il faire au maximum ?`, g, `On cherche le plus grand diviseur commun : ${g * x} = ${g} × ${x} et ${g * y} = ${g} × ${y}. ${g} boîtes, avec ${x} éclairs et ${y} tartelettes dans chacune.`);
    } },
];
})();
