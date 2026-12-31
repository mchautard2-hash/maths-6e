// Chapitre 4 : Division euclidienne
(() => {
const { ri, pick, fr, qcm, num, shuffle } = U;
const mkDiv = l => {
  const b = l === 1 ? ri(2, 9) : l === 2 ? ri(3, 9) : ri(11, 35);
  const q = l === 1 ? ri(3, 12) : l === 2 ? ri(25, 320) : ri(12, 99);
  const r = ri(0, b - 1); return { a: b * q + r, b, q, r };
};
BANKS[4] = [
  { id: 'vocab', nom: 'Vocabulaire : dividende, diviseur, quotient, reste', partie: 'I – Division euclidienne',
    gen(l) {
      const { a, b, q, r } = mkDiv(2);
      const roles = [[a, 'le dividende'], [b, 'le diviseur'], [q, 'le quotient'], [r, 'le reste']];
      const [v, nom] = pick(roles.filter(x => roles.filter(y => y[0] === x[0]).length === 1));
      return qcm(`On a effectué la division euclidienne de ${fr(a)} par ${b} : ${fr(a)} = ${b} × ${q} + ${r} avec ${r} &lt; ${b}. Que représente ${fr(v)} ?`, nom, roles.map(x => x[1]).filter(x => x !== nom),
        `Dans la division euclidienne de a par b : a = b × q + r avec r &lt; b ; a est le dividende, b le diviseur, q le quotient et r le reste. Ici : dividende ${fr(a)}, diviseur ${b}, quotient ${q}, reste ${r}.`);
    } },
  { id: 'calcul', nom: 'Effectuer une division euclidienne', partie: 'I – Poser une division',
    gen(l) {
      const { a, b, q, r } = mkDiv(l);
      return { type: 'multi', enonce: `Effectue la division euclidienne de <b>${fr(a)}</b> par <b>${b}</b>.`, labels: ['Quotient :', 'Reste :'], answer: [q, r],
        expl: `${fr(a)} = ${b} × ${q} + ${r} et ${r} &lt; ${b}. Vérification : ${b} × ${q} = ${fr(b * q)}, puis ${fr(b * q)} + ${r} = ${fr(a)}.` + Poser.div(a, b) };
    } },
  { id: 'egalite', nom: 'Reconnaître l’égalité de la division euclidienne', partie: 'I – Définition (r < b)',
    gen(l) {
      const { a, b, q, r } = mkDiv(l === 3 ? 3 : 2);
      const good = `${fr(a)} = ${b} × ${q} + ${r}`;
      const bad = [];
      if (q > 1) bad.push(`${fr(a)} = ${b} × ${q - 1} + ${r + b}`);
      bad.push(`${fr(a)} = ${b} × ${q + 1} + ${r}`); bad.push(`${fr(a)} = ${b} × ${r} + ${q}`); bad.push(`${fr(a)} = ${q} × ${b} − ${b - r}`);
      return qcm(`Quelle égalité traduit la division euclidienne de ${fr(a)} par ${b} ?`, good, bad,
        `Il faut que l'égalité soit vraie <b>et</b> que le reste soit strictement inférieur au diviseur : ${r} &lt; ${b}. Par exemple ${fr(a)} = ${b} × ${q - 1} + ${r + b} est vraie mais ${r + b} ≥ ${b} : ce n'est pas la division euclidienne.`);
    } },
  { id: 'multiples', nom: 'Multiples et diviseurs', partie: 'II – Multiples et diviseurs',
    gen(l) {
      const d = l === 1 ? ri(2, 9) : ri(6, 25), k = ri(3, l === 3 ? 40 : 12);
      const yes = Math.random() < 0.55, n = d * k + (yes ? 0 : ri(1, d - 1));
      const f = pick([`${fr(n)} est un multiple de ${d}`, `${d} est un diviseur de ${fr(n)}`, `${fr(n)} est divisible par ${d}`]);
      if (l === 3 && Math.random() < 0.5) {
        const m = pick([12, 18, 20, 24, 30, 36]); const div = []; for (let i = 1; i <= m; i++) if (m % i === 0) div.push(i);
        const wrong = div.slice(); wrong.splice(ri(1, wrong.length - 2), 1);
        const w2 = div.concat([m / 2 + 1]).sort((x, y) => x - y);
        return qcm(`Quelle est la liste de <b>tous</b> les diviseurs de ${m} ?`, div.join(' ; '), [wrong.join(' ; '), w2.join(' ; '), div.filter(x => x !== 1 && x !== m).join(' ; ')],
          `On cherche les produits égaux à ${m} : ${div.filter(x => x * x <= m).map(x => `${x} × ${m / x}`).join(', ')}. N'oublie pas 1 et ${m} lui-même.`);
      }
      return qcm(`Vrai ou faux : ${f} ?`, yes ? 'Vrai' : 'Faux', ['Vrai', 'Faux'],
        yes ? `${fr(n)} = ${d} × ${k} : le reste de la division de ${fr(n)} par ${d} est 0.` : `${fr(n)} = ${d} × ${k} + ${n - d * k} : le reste n'est pas nul, donc ${fr(n)} n'est pas dans la table de ${d}.`);
    } },
  { id: 'criteres', nom: 'Critères de divisibilité (2, 3, 4, 5, 9, 10)', partie: 'III – Critères de divisibilité',
    gen(l) {
      const ds = l === 1 ? [2, 5, 10] : l === 2 ? [3, 9, 2, 5] : [3, 9, 4];
      const d = pick(ds);
      const sc = n => String(n).split('').reduce((a, c) => a + +c, 0);
      let cand = []; while (cand.length < 4) { const n = ri(l === 3 ? 1000 : 100, l === 3 ? 99999 : 9999); if (!cand.includes(n)) cand.push(n); }
      // exactement un nombre divisible
      let good = cand.find(n => n % d === 0);
      if (!good) { good = cand[0] - (cand[0] % d); cand[0] = good; }
      cand = cand.map(n => n === good ? n : (n % d === 0 ? n + 1 : n));
      const why = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0', 3: `la somme de ses chiffres (${sc(good)}) est divisible par 3`, 9: `la somme de ses chiffres (${sc(good)}) est divisible par 9`, 4: `le nombre formé par ses deux derniers chiffres (${good % 100}) est divisible par 4` };
      return qcm(`Lequel de ces nombres est divisible par <b>${d}</b> ?`, fr(good), cand.filter(n => n !== good).map(v => fr(v)),
        `${fr(good)} est divisible par ${d} car ${why[d]}.`);
    } },
  { id: 'probleme', nom: 'Problèmes de partage et de groupement', partie: 'I – Exemple concret',
    gen(l) {
      const P = [
        () => { const b = ri(4, 9), q = ri(8, 25), r = ri(1, b - 1), a = b * q + r; return num(`${fr(a)} bonbons sont partagés équitablement entre ${b} enfants. Combien chaque enfant reçoit-il de bonbons au maximum ?`, q, `${fr(a)} = ${b} × ${q} + ${r} : chacun reçoit ${q} bonbons et il en reste ${r}.`); },
        () => { const b = ri(4, 9), q = ri(8, 25), r = ri(1, b - 1), a = b * q + r; return num(`${fr(a)} bonbons sont partagés équitablement entre ${b} enfants (chacun en reçoit le plus possible). Combien de bonbons reste-t-il ?`, r, `${fr(a)} = ${b} × ${q} + ${r} avec ${r} &lt; ${b} : il en reste ${r}.`); },
        () => { const b = pick([45, 50, 52, 55, 60]), q = ri(3, 8), r = ri(1, b - 1), a = b * q + r; return num(`${fr(a)} élèves partent en sortie dans des cars de ${b} places. Combien faut-il de cars au minimum ?`, q + 1, `${fr(a)} = ${b} × ${q} + ${r} : ${q} cars sont pleins et il reste ${r} élèves, il faut donc un car de plus : ${q + 1} cars.`); },
        () => { const b = pick([6, 8, 12]), q = ri(10, 40), r = ri(1, b - 1), a = b * q + r; return num(`On range ${fr(a)} œufs dans des boîtes de ${b}. Combien de boîtes pleines obtient-on ?`, q, `${fr(a)} = ${b} × ${q} + ${r} : ${q} boîtes pleines (et ${r} œuf${r > 1 ? 's' : ''} restant${r > 1 ? 's' : ''}).`); },
      ];
      return l === 1 ? P[pick([0, 1])]() : l === 2 ? P[pick([0, 1, 3])]() : P[2]();
    } },
];
})();
