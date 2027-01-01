// Chapitre 2 : Opérations sur les nombres entiers
(() => {
const { ri, pick, fr, qcm, num, shuffle } = U;
BANKS[2] = [
  { id: 'vocab', nom: 'Vocabulaire : somme, différence, produit, termes, facteurs', partie: 'I et II – Définitions',
    gen(l) {
      const a = ri(12, 99), b = ri(2, 11);
      const T = [
        [`Dans ${a} + ${b} = ${a + b}, comment s'appelle ${a + b} ?`, 'la somme', ['la différence', 'le produit', 'un terme'], `Le résultat d'une addition s'appelle une somme ; ${a} et ${b} sont les termes.`],
        [`Dans ${a} − ${b} = ${a - b}, comment s'appelle ${a - b} ?`, 'la différence', ['la somme', 'le quotient', 'un terme'], `Le résultat d'une soustraction s'appelle une différence.`],
        [`Dans ${a} × ${b} = ${a * b}, comment s'appellent ${a} et ${b} ?`, 'les facteurs', ['les termes', 'les produits', 'les différences'], `Les nombres que l'on multiplie sont les facteurs ; le résultat ${a * b} est le produit.`],
        [`Dans ${a} + ${b} = ${a + b}, comment s'appellent ${a} et ${b} ?`, 'les termes', ['les facteurs', 'les sommes', 'les produits'], `Les nombres que l'on additionne sont les termes de la somme.`],
        [`Le produit de ${a} par ${b} est égal à :`, fr(a * b), [fr(a + b), fr(a - b), fr(a * b + b)], `Le produit est le résultat de la multiplication : ${a} × ${b} = ${fr(a * b)}.`],
        [`La différence entre ${a} et ${b} est égale à :`, fr(a - b), [fr(a + b), fr(a * b), fr(b - a + 2 * b)], `La différence est le résultat de la soustraction : ${a} − ${b} = ${a - b}.`],
        [`La somme de ${a} et de ${b} est égale à :`, fr(a + b), [fr(a * b), fr(a - b), fr(a + b + 10)], `La somme est le résultat de l'addition : ${a} + ${b} = ${a + b}.`],
      ];
      const t = l === 1 ? pick(T.slice(0, 4)) : pick(T);
      return qcm(...t);
    } },
  { id: 'addsous', nom: 'Additionner et soustraire', partie: 'I – Poser une opération',
    gen(l) {
      let a, b, op = Math.random() < 0.5 ? '+' : '−';
      if (l === 1) { a = ri(25, 99); b = ri(12, 79); }
      else if (l === 2) { a = ri(150, 999); b = ri(108, 899); }
      else { a = pick([ri(1000, 9999), ri(1, 9) * 1000 + ri(0, 9), ri(10, 99) * 100]); b = ri(186, 4999); op = Math.random() < 0.7 ? '−' : '+'; }
      if (op === '−' && b > a) [a, b] = [b, a];
      const r = op === '+' ? a + b : a - b;
      return num(`Calcule : ${fr(a)} ${op} ${fr(b)}`, r,
        op === '+' ? `On pose l'addition en alignant les unités sous les unités, les dizaines sous les dizaines… sans oublier les retenues : ${fr(a)} + ${fr(b)} = ${fr(r)}.` + Poser.addsub(a, b, '+')
          : `On pose la soustraction en écrivant le plus grand nombre en premier et en alignant les chiffres de même rang ; quand on ne peut pas soustraire, on ajoute 10 en haut et 1 en bas (retenue). Vérification : ${fr(r)} + ${fr(b)} = ${fr(a)}.` + Poser.addsub(a, b, op === '+' ? '+' : '-'), { show: fr(r) });
    } },
  { id: 'astuce', nom: 'Calculer astucieusement (regrouper les termes ou les facteurs)', partie: 'Règles 1 et 2',
    gen(l) {
      if (l === 1 || (l === 2 && Math.random() < 0.5)) {
        const x = ri(2, 8) * 10 + ri(1, 9), y = 100 - x, z = ri(11, 89);
        const t = shuffle([x, z, y]);
        return num(`Calcule de tête : ${t.join(' + ')}`, x + y + z, `On regroupe les termes qui « vont bien ensemble » : ${x} + ${y} = 100, puis 100 + ${z} = ${100 + z}.`);
      }
      const [p, q] = pick([[4, 25], [2, 50], [5, 20], [8, 125], [4, 250], [2, 500]]), z = ri(3, 47);
      const t = shuffle([p, z, q]);
      return num(`Calcule de tête : ${t.join(' × ')}`, p * q * z, `On peut changer l'ordre des facteurs et les regrouper : ${p} × ${q} = ${fr(p * q)}, puis ${fr(p * q)} × ${z} = ${fr(p * q * z)}.`, { show: fr(p * q * z) });
    } },
  { id: 'odg', nom: 'Ordre de grandeur', partie: 'Ordre de grandeur',
    gen(l) {
      let a, b, op, oa, ob, res, exact;
      const arr = (x, p) => Math.round(x / p) * p;
      do {
      if (l === 1) { a = ri(110, 980); b = ri(110, 980); op = '+'; oa = arr(a, 100); ob = arr(b, 100); res = oa + ob; }
      else if (l === 2) { a = ri(1100, 9800); b = ri(110, 980); op = pick(['+', '−']); oa = arr(a, 1000) === 0 ? 1000 : arr(a, 100); ob = arr(b, 100); if (op === '−' && oa - ob < 500) op = '+'; res = op === '+' ? oa + ob : oa - ob; }
      else { a = ri(21, 98); b = ri(110, 980); op = '×'; oa = arr(a, 10); ob = arr(b, 100); res = oa * ob; }
      exact = op === '+' ? a + b : op === '−' ? a - b : a * b;
      } while (Math.abs(exact - res) > exact * .1);
      return qcm(`Quel est le meilleur ordre de grandeur de ${fr(a)} ${op} ${fr(b)} ?`, fr(res), [fr(res * 10), fr(Math.round(res / 10)), fr(op === '×' ? oa + ob : res + 1000)],
        `On remplace chaque nombre par un nombre proche facile à calculer : ${fr(oa)} ${op} ${fr(ob)} = ${fr(res)}. (Le résultat exact est ${fr(exact)}.)`);
    } },
  { id: 'mult', nom: 'Multiplier', partie: 'II – Poser une multiplication',
    gen(l) {
      if (l === 1) { const a = ri(12, 99), b = ri(3, 9); return num(`Calcule : ${a} × ${b}`, a * b, `${a} × ${b} = ${a * b}. Pense à la retenue des dizaines.` + Poser.mul(a, b)); }
      if (l === 2) {
        if (Math.random() < 0.4) { const a = ri(12, 999), p = pick([10, 100, 1000]); return num(`Calcule : ${fr(a)} × ${fr(p)}`, a * p, `Multiplier par ${fr(p)}, c'est écrire ${String(p).length - 1} zéro${p > 10 ? 's' : ''} à droite du nombre entier : ${fr(a * p)}.`, { show: fr(a * p) }); }
        const a = ri(112, 489), b = ri(12, 39); return num(`Calcule : ${a} × ${b}`, a * b, `On pose : ${a} × ${b % 10} = ${fr(a * (b % 10))} puis ${a} × ${b - b % 10} = ${fr(a * (b - b % 10))} (on décale d'un rang), et on additionne : ${fr(a * b)}.`, { show: fr(a * b) });
      }
      const a = ri(205, 987), b = ri(102, 409);
      return num(`Calcule : ${a} × ${b}`, a * b, `On pose la multiplication en trois lignes (unités, dizaines, centaines de ${b}) puis on additionne : ${fr(a * b)}. Ordre de grandeur : ${fr(Math.round(a / 100) * 100)} × ${fr(Math.round(b / 100) * 100)} = ${fr(Math.round(a / 100) * Math.round(b / 100) * 10000)}.` + Poser.mul(a, b), { show: fr(a * b) });
    } },
  { id: 'probleme', nom: 'Résoudre un problème : choisir l’opération', partie: 'III – Choix de l’opération',
    gen(l) {
      const P = [
        () => { const a = ri(120, 480), b = ri(35, 110); return { t: `Un fermier a ${a} poules. Il en vend ${b}. Combien lui en reste-t-il ?`, op: 'une soustraction', r: a - b, e: `On enlève : ${a} − ${b} = ${a - b} poules.` }; },
        () => { const a = ri(12, 28), b = ri(15, 45); return { t: `Une salle compte ${a} rangées de ${b} sièges. Combien y a-t-il de sièges ?`, op: 'une multiplication', r: a * b, e: `On répète ${a} fois ${b} : ${a} × ${b} = ${a * b} sièges.` }; },
        () => { const a = ri(230, 680), b = ri(145, 390); return { t: `Léa a ${a} cartes, Tom en a ${b}. Combien de cartes ont-ils ensemble ?`, op: 'une addition', r: a + b, e: `On assemble : ${a} + ${b} = ${a + b} cartes.` }; },
        () => { const p = ri(7, 19), n = ri(12, 31); return { t: `Un livre coûte ${p} €. Combien coûtent ${n} livres identiques ?`, op: 'une multiplication', r: p * n, e: `${n} × ${p} = ${n * p} €.` }; },
        () => { const a = ri(1200, 2400), b = ri(350, 990); return { t: `Un randonneur doit parcourir ${fr(a)} m. Il a déjà fait ${b} m. Quelle distance lui reste-t-il ?`, op: 'une soustraction', r: a - b, e: `${fr(a)} − ${b} = ${fr(a - b)} m.` }; },
      ];
      const p = pick(P)();
      if (l === 1) return qcm(`${p.t}<br>Quelle opération faut-il effectuer ?`, p.op, ['une addition', 'une soustraction', 'une multiplication'], p.e);
      if (l === 2) return num(`${p.t}`, p.r, p.e, { show: fr(p.r) });
      const a = ri(3, 6), pa = ri(12, 25), b = ri(2, 5), pb = ri(6, 15);
      const tot = a * pa + b * pb, bil = Math.ceil((tot + 1) / 50) * 50;
      return num(`Au cinéma, ${a} places adultes à ${pa} € et ${b} places enfants à ${pb} €. On paie avec ${bil} €. Combien rend-on ?`, bil - tot,
        `Plusieurs étapes : adultes ${a} × ${pa} = ${a * pa} € ; enfants ${b} × ${pb} = ${b * pb} € ; total ${a * pa} + ${b * pb} = ${tot} € ; monnaie ${bil} − ${tot} = ${bil - tot} €.`, { unit: '€' });
    } },
];
})();
