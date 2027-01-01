// Chapitre 8 : Opérations sur les nombres décimaux
(() => {
const { ri, pick, fr, qcm, num, shuffle, dec, r } = U;
const nz = (a, b) => { let v = ri(a, b); if (v % 10 === 0) v++; return v; };   // pas de zéro final
BANKS[8] = [
  { id: 'addsous', nom: 'Additionner et soustraire des décimaux', partie: 'I – Addition et soustraction',
    gen(l) {
      let a, b, op = pick(['+', '−']);
      if (l === 1) { a = dec(ri(11, 99), 1); b = dec(ri(11, 99), 1); }
      else if (l === 2) { a = dec(ri(101, 999), 1); b = dec(ri(101, 999), 2); }
      else { a = pick([ri(5, 60), dec(ri(10, 99), 1)]); b = dec(ri(101, 999), pick([2, 3])); op = '−'; if (b > a) a = r(a + Math.ceil(b)); }
      if (op === '−' && b > a) [a, b] = [b, a];
      const res = op === '+' ? r(a + b) : r(a - b);
      return num(`Calcule : ${fr(a)} ${op} ${fr(b)}`, res, `On aligne les virgules (unités sous unités, dixièmes sous dixièmes…) et on complète par des zéros si besoin : ${op === '−' && !fr(a).includes(',') ? `${fr(a)} = ${fr(a)},${'0'.repeat((fr(b).split(',')[1] || '0').length)} ; ` : ''}${fr(a)} ${op} ${fr(b)} = ${fr(res)}.` + Poser.addsub(a, b, op === '+' ? '+' : '-'), { show: fr(res) });
    } },
  { id: 'x10', nom: 'Multiplier par 10, 100, 1 000 ou par 0,1 ; 0,01 ; 0,001', partie: 'II.1 – Décaler la virgule',
    gen(l) {
      const x = dec(ri(11, 9999), ri(1, 3));
      const ps = l === 1 ? [10, 100] : l === 2 ? [10, 100, 1000, 0.1] : [1000, 0.1, 0.01, 0.001];
      const p = pick(ps), res = r(x * p);
      const k = p >= 1 ? String(p).length - 1 : -Math.round(Math.log10(p));
      return num(`Calcule : ${fr(x)} × ${fr(p)}`, res, p >= 1 ? `Multiplier par ${fr(p)}, c'est décaler la virgule de ${k} rang${k > 1 ? 's' : ''} vers la <b>droite</b> (le nombre devient plus grand) : ${fr(res)}.` : `Multiplier par ${fr(p)}, c'est décaler la virgule de ${k} rang${k > 1 ? 's' : ''} vers la <b>gauche</b> (le nombre devient plus petit) : ${fr(res)}.`, { show: fr(res) });
    } },
  { id: 'conv', nom: 'Conversions d’unités', partie: 'II.2 – Les conversions',
    gen(l) {
      const U1 = [['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']];
      const fam = l === 1 ? U1[pick([0, 1])] : pick(U1);
      const pairs = l === 1 ? [[0, 3], [3, 5], [3, 6]] : l === 2 ? [[0, 3], [3, 6], [1, 3], [3, 0], [5, 3]] : [[0, 5], [6, 3], [4, 0], [2, 6], [5, 1]];
      const [i, j] = pick(pairs), x = l === 1 ? dec(ri(11, 99), 1) : dec(ri(11, 9999), ri(1, 2));
      const res = r(x * 10 ** (j - i));
      return num(`Convertis : ${fr(x)} ${fam[i]} = … ${fam[j]}`, res, `Chaque unité vaut 10 fois l'unité située juste à sa droite. De ${fam[i]} à ${fam[j]} on se déplace de ${Math.abs(j - i)} colonne${Math.abs(j - i) > 1 ? 's' : ''} vers la ${j > i ? 'droite : on multiplie par ' + fr(10 ** (j - i)) : 'gauche : on multiplie par ' + fr(r(10 ** (j - i)))}. ${fr(x)} ${fam[i]} = ${fr(res)} ${fam[j]}.`, { show: fr(res), unit: fam[j] });
    } },
  { id: 'mult', nom: 'Multiplier deux décimaux', partie: 'II.3 – Multiplication',
    gen(l) {
      let a, b;
      if (l === 1) { a = dec(nz(11, 99), 1); b = ri(2, 9); }
      else if (l === 2) { a = dec(nz(101, 999), 2); b = dec(nz(11, 99), 1); }
      else { a = dec(nz(11, 99), 2); b = dec(nz(11, 99), 2); }
      const res = r(a * b), da = (U.clean(a).split('.')[1] || '').length, db = (U.clean(b).split('.')[1] || '').length;
      if (l === 3 && Math.random() < 0.4) {
        return num(`Combien de chiffres après la virgule faut-il placer dans le produit ${fr(a)} × ${fr(b)} (avant de supprimer les zéros inutiles) ?`, da + db, `On compte les chiffres après la virgule dans les deux facteurs : ${da} + ${db} = ${da + db}.`);
      }
      const ia = Math.round(a * 10 ** da), ib = Math.round(b * 10 ** db);
      return num(`Calcule : ${fr(a)} × ${fr(b)}`, res, `On calcule sans les virgules : ${fr(ia)} × ${fr(ib)} = ${fr(ia * ib)}. Il y a ${da} + ${db} = ${da + db} chiffre${da + db > 1 ? 's' : ''} après la virgule dans les facteurs, donc dans le produit : ${(() => { const t = String(ia * ib).padStart(da + db + 1, '0'); const w = t.slice(0, t.length - da - db) + ',' + t.slice(t.length - da - db); return da + db > 0 && fr(res).length < w.length ? `${w.replace(/^(\d+)/, m => fr(+m))} = ${fr(res)} (on supprime les zéros inutiles)` : fr(res); })()}.`, { show: fr(res) });
    } },
  { id: 'div', nom: 'Diviser un décimal par un entier', partie: 'III – Division décimale',
    gen(l) {
      if (l === 1) { const b = ri(2, 9); let m = ri(11, 99); if (m % 10 === 0) m++; const q = dec(m, 1), a = r(b * q); return num(`Calcule : ${fr(a)} ÷ ${b}`, q, `On pose la division ; on place la virgule au quotient dès qu'on abaisse le chiffre des dixièmes. Vérification : ${b} × ${fr(q)} = ${fr(a)}.` + Poser.div(a, b, 1), { show: fr(q) }); }
      if (l === 2) { const b = pick([4, 5, 8, 2]), n = ri(11, 99); if (n % b === 0) return this.gen(l); const q = r(n / b); return num(`Calcule le quotient exact : ${n} ÷ ${b}`, q, `On écrit ${n} = ${n},00… et on continue la division après la virgule : ${n} ÷ ${b} = ${fr(q)}.` + Poser.div(n, b, 3), { show: fr(q) }); }
      const b = pick([3, 6, 7, 9]), n = ri(10, 99); let red = b / U.gcd(n, b); while (red % 2 === 0) red /= 2; while (red % 5 === 0) red /= 5; if (red === 1) return this.gen(l);
      const q = Math.round(n * 100 / b) / 100; // arrondi au centième
      return num(`La division ${n} ÷ ${b} ne s'arrête jamais. Donne la valeur approchée <b>arrondie au centième</b> du quotient.`, q, `On calcule trois chiffres après la virgule : ${n} ÷ ${b} ≈ ${fr(Math.floor(n * 1000 / b) / 1000)}… puis on arrondit au centième : ${fr(q, 2)} (le chiffre des millièmes est ${Math.floor(n * 1000 / b) % 10}).` + Poser.div(n, b, 3), { show: fr(q, 2) });
    } },
  { id: 'problemes', nom: 'Problèmes et ordres de grandeur', partie: 'Problèmes',
    gen(l) {
      if (l === 1) {
        let a, b, oa, ob; do { a = dec(ri(201, 989), 1); b = ri(11, 49); oa = Math.round(a / 10) * 10; ob = Math.round(b / 10) * 10; } while (b % 10 === 5 || Math.abs(a * b - oa * ob) > .15 * a * b);
        return qcm(`Quel est le meilleur ordre de grandeur de ${fr(a)} × ${b} ?`, fr(oa * ob), [fr(oa * ob * 10), fr(Math.round(oa * ob / 10)), fr(oa + ob)], `${fr(a)} ≈ ${oa} et ${b} ≈ ${ob} : ${oa} × ${ob} = ${fr(oa * ob)}.`);
      }
      if (l === 2) {
        const p = dec(ri(105, 399), 2), n = ri(3, 8), res = r(p * n);
        return num(`Un cahier coûte ${fr(p, 2)} €. Combien coûtent ${n} cahiers ?`, res, `${n} × ${fr(p, 2)} = ${fr(res, 2)} €.`, { unit: '€', show: fr(res, 2) });
      }
      const tot = dec(ri(1200, 4800), 2), n = pick([4, 5, 8]), m = r(Math.round(tot * 100 / n) / 100);
      const t2 = r(m * n);
      return num(`${n} amis partagent équitablement une addition de ${fr(t2, 2)} €. Combien paie chacun ?`, m, `${fr(t2, 2)} ÷ ${n} = ${fr(m, 2)} €. Vérification : ${n} × ${fr(m, 2)} = ${fr(t2, 2)}.`, { unit: '€', show: fr(m, 2) });
    } },
];
})();
