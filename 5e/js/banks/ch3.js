// Chapitre 3 : Priorités (enchaînement d'opérations)
(() => {
const { ri, pick, fr, qcm, num, shuffle, r, frac } = U;
const calc = (e, a, x) => num(`Calcule : <b>${e}</b>`, a, x);
const et = (...L) => L.join('<br>= ');
BANKS[3] = [
  { id: 'astuce', nom: 'Calculer astucieusement', partie: 'I – Règle 1',
    gen(l) {
      if (l === 1) { const a = pick([25, 35, 45, 65]), b = ri(11, 49); return calc(`${a} + ${b} + ${100 - a}`, 100 + b, `On regroupe ${a} + ${100 - a} = 100, puis on ajoute ${b}.`); }
      if (l === 2) { const [a, b] = pick([[4, 25], [2, 50], [5, 20], [8, 125]]), c = ri(6, 39); return calc(`${a} × ${c} × ${b}`, a * b * c, `On change l’ordre : ${a} × ${b} = ${fr(a * b)}, puis ${fr(a * b)} × ${c} = ${fr(a * b * c)}.`); }
      return pick([() => { const a = ri(1, 9) + ri(1, 9) / 10, b = ri(1, 9) + ri(1, 9) / 10, s = Math.ceil(a) + 1 - a; return calc(`${fr(r(a))} + ${fr(r(b))} + ${fr(r(s))}`, r(a + b + s), `${fr(r(a))} + ${fr(r(s))} = ${fr(r(a + s))}, puis on ajoute ${fr(r(b))}.`); }, () => { const c = r(ri(11, 99) / 10); return calc(`0,5 × ${fr(c)} × 2`, c, `0,5 × 2 = 1, et 1 × ${fr(c)} = ${fr(c)}.`); }, () => qcm('Dans quel calcul peut-on changer l’ordre des nombres sans changer le résultat ?', '25 × 7 × 4', ['25 − 7 − 4', '100 ÷ 5 ÷ 2', '20 − 6 + 4'], 'C’est possible dans une suite d’additions, ou dans une suite de multiplications.')])();
    } },
  { id: 'gauche', nom: 'De gauche à droite', partie: 'I – Règle 2',
    gen(l) {
      const a = ri(15, 40), b = ri(2, 9), c = ri(2, 9), d = ri(2, 9);
      if (l === 1) return calc(`${a} − ${b} + ${c}`, a - b + c, `Seulement + et − : de gauche à droite.<br>${a} − ${b} = ${a - b}, puis ${a - b} + ${c} = ${a - b + c}. (On ne commence pas par ${b} + ${c} !)`);
      if (l === 2) { const q = ri(2, 9), k = ri(2, 6), m = ri(2, 6); return calc(`${q * k} ÷ ${k} × ${m}`, q * m, `Seulement × et ÷ : de gauche à droite.<br>${q * k} ÷ ${k} = ${q}, puis ${q} × ${m} = ${q * m}.`); }
      return calc(`${a + 10} − ${b} − ${c} + ${d}`, a + 10 - b - c + d, `De gauche à droite :<br>${et(`${a + 10} − ${b} − ${c} + ${d}`, `${a + 10 - b} − ${c} + ${d}`, `${a + 10 - b - c} + ${d}`, a + 10 - b - c + d)}`);
    } },
  { id: 'priorite', nom: 'Les multiplications et divisions d’abord', partie: 'I – Règle 3',
    gen(l) {
      const a = ri(3, 12), b = ri(2, 9), c = ri(2, 9), g = b * c + ri(1, 20), k = ri(2, 6), q = ri(2, 9);
      if (l === 1) return pick([() => calc(`${a} + ${b} × ${c}`, a + b * c, `La multiplication est prioritaire : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${a + b * c}.`), () => qcm(`Quelle opération effectue-t-on en premier dans ${a} + ${b} × ${c} ?`, `${b} × ${c}`, [`${a} + ${b}`, 'celle de gauche'], 'La multiplication est prioritaire sur l’addition.')])();
      if (l === 2) return pick([() => calc(`${g} − ${b} × ${c}`, g - b * c, `${b} × ${c} = ${b * c}, puis ${g} − ${b * c} = ${g - b * c}.`), () => calc(`${a} + ${q * k} ÷ ${k}`, a + q, `${q * k} ÷ ${k} = ${q}, puis ${a} + ${q} = ${a + q}.`)])();
      return pick([() => calc(`${b + 2} × ${c + 1} − ${b} × ${c}`, (b + 2) * (c + 1) - b * c, et(`${b + 2} × ${c + 1} − ${b} × ${c}`, `${(b + 2) * (c + 1)} − ${b * c}`, (b + 2) * (c + 1) - b * c)), () => calc(`${a + 9} + ${q * k} ÷ ${k} − ${b}`, a + 9 + q - b, et(`${a + 9} + ${q * k} ÷ ${k} − ${b}`, `${a + 9} + ${q} − ${b}`, `${a + 9 + q} − ${b}`, a + 9 + q - b))])();
    } },
  { id: 'parentheses', nom: 'Parenthèses et crochets', partie: 'II – Règle 4',
    gen(l) {
      const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), d = b + c;
      if (l === 1) return calc(`${a} × (${b} + ${c})`, a * d, `Les parenthèses d’abord : ${b} + ${c} = ${d}, puis ${a} × ${d} = ${a * d}.`);
      if (l === 2) return pick([() => calc(`${a} + ${c} × (${b + 5} − ${b})`, a + 5 * c, et(`${a} + ${c} × (${b + 5} − ${b})`, `${a} + ${c} × 5`, `${a} + ${5 * c}`, a + 5 * c)), () => qcm(`Où faut-il placer des parenthèses pour que ${a} + ${b} × ${c} soit égal à ${(a + b) * c} ?`, `(${a} + ${b}) × ${c}`, [`${a} + (${b} × ${c})`, `(${a} + ${b} × ${c})`], `(${a} + ${b}) × ${c} = ${a + b} × ${c} = ${(a + b) * c}. Sans parenthèses, on trouve ${a + b * c}.`)])();
      const k = ri(2, 5), z = ri(2, 6), S = k * z + b + c; return calc(`[ ${S} − ( ${b} + ${c} ) ] ÷ ${k}`, z, `On commence par les parenthèses les plus intérieures :<br>${et(`[ ${S} − ( ${b} + ${c} ) ] ÷ ${k}`, `[ ${S} − ${b + c} ] ÷ ${k}`, `${k * z} ÷ ${k}`, z)}`);
    } },
  { id: 'quotient', nom: 'Calculs écrits avec un trait de fraction', partie: 'III – Règle 5',
    gen(l) {
      const q = ri(2, 9), k = ri(2, 6), a = ri(1, q * k - 1), c = ri(1, 6);
      if (l === 1) return calc(frac(`${a} + ${q * k - a}`, `${k}`), q, `Le numérateur est prioritaire : ${a} + ${q * k - a} = ${q * k}, puis ${q * k} ÷ ${k} = ${q}.`);
      if (l === 2) return pick([() => calc(frac(`${q * k}`, `${k + c} − ${c}`), q, `Le dénominateur est prioritaire : ${k + c} − ${c} = ${k}, puis ${q * k} ÷ ${k} = ${q}.`), () => qcm(`Comment écrit-on ${frac(`${a} + ${q}`, `${k}`)} en ligne ?`, `(${a} + ${q}) ÷ ${k}`, [`${a} + ${q} ÷ ${k}`, `${a} + (${q} ÷ ${k})`], 'Le trait de fraction joue le rôle des parenthèses : il faut les écrire quand on passe en ligne.')])();
      const u = ri(2, 4), v = ri(2, 3), D = c + u * v; return calc(frac(`${D * q - a} + ${a}`, `${c} + ${u} × ${v}`), q, `Numérateur : ${D * q}. Dénominateur : ${c} + ${u * v} = ${D}. Puis ${D * q} ÷ ${D} = ${q}.`);
    } },
  { id: 'francais', nom: 'Un peu de français', partie: 'IV – Règle 6',
    gen(l) {
      const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), g = b + c;
      if (l === 1) return { type: 'paires', enonce: 'Relie chaque opération au nom de son résultat.', pairs: [['addition', 'somme'], ['soustraction', 'différence'], ['multiplication', 'produit'], ['division', 'quotient']], expl: 'Addition → somme ; soustraction → différence ; multiplication → produit ; division → quotient.' };
      const T = [[`Le produit de ${a} par la somme de ${b} et ${c}`, `${a} × (${b} + ${c})`, [`${a} × ${b} + ${c}`, `(${a} + ${b}) × ${c}`]], [`La somme de ${a} et du produit de ${b} par ${c}`, `${a} + ${b} × ${c}`, [`(${a} + ${b}) × ${c}`, `${a} × ${b} + ${c}`]], [`Le quotient de la différence de ${g} et ${b} par ${c}`, `(${g} − ${b}) ÷ ${c}`, [`${g} − ${b} ÷ ${c}`, `${g} ÷ (${b} − ${c})`]]], t = pick(T);
      if (l === 2) return qcm(`Quel calcul correspond à : « ${t[0]} » ?`, t[1], t[2], 'L’opération qui donne son nom au calcul est celle qui se fait en dernier.');
      const e = pick([[`${a} + ${b} × ${c}`, 'une somme', 'l’addition'], [`(${a} + ${b}) × ${c}`, 'un produit', 'la multiplication'], [`(${g} − ${b}) ÷ ${c}`, 'un quotient', 'la division'], [`${a * b + 9} − ${a} × ${b}`, 'une différence', 'la soustraction']]);
      return qcm(`Le calcul ${e[0]} est…`, e[1], ['une somme', 'un produit', 'un quotient', 'une différence'], `L’opération effectuée en dernier est ${e[2]} : elle donne son nom au calcul.`);
    } },
  { id: 'durees', nom: 'Calculer avec des durées', partie: 'V – Règle 7',
    gen(l) {
      const h = ri(1, 5), m = pick([10, 15, 20, 25, 35, 45, 50]);
      if (l === 1) return num(`Convertis ${h} h ${m} min en minutes.`, 60 * h + m, `1 h = 60 min : ${h} × 60 + ${m} = ${60 * h} + ${m} = ${60 * h + m}.`, { unit: 'min' });
      if (l === 2) return pick([() => num(`Convertis ${h} min ${m} s en secondes.`, 60 * h + m, `1 min = 60 s : ${h} × 60 + ${m} = ${60 * h + m}.`, { unit: 's' }), () => ({ type: 'multi', enonce: `Convertis ${60 * h + m} minutes en heures et minutes.`, labels: ['heures :', 'minutes :'], answer: [h, m], expl: `${60 * h + m} = 60 × ${h} + ${m} : ${h} h ${m} min.` })])();
      const d = pick([.5, .25, .75, .2, .1]), v = r(h + d); return num(`Convertis ${fr(v)} h en minutes.`, r(60 * v), `${fr(v)} × 60 = ${fr(r(60 * v))}. Attention : ${fr(v)} h n’est pas ${h} h ${String(d).slice(2).padEnd(2, '0')} min.`, { unit: 'min' });
    } },
];
})();
