// Chapitre 1 : Nombres entiers
(() => {
const { ri, pick, fr, qcm, num, shuffle } = U;
const L = LETTRES.enLettres;
const RANGS = ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille', 'millions', 'dizaines de millions', 'centaines de millions', 'milliards'];
const RANG1 = ['unité', 'dizaine', 'centaine', 'millier', 'dizaine de mille', 'centaine de mille', 'million'];
function bigN(lvl) {
  if (lvl === 1) return ri(1000, 99999);
  if (lvl === 2) return ri(100000, 99999999);
  return ri(1e8, 9.9e9);
}
// distracteurs d'orthographe
function fautes(n) {
  const s = L(n), out = [];
  if (/mille/.test(s)) out.push(s.replace('mille', 'milles'));
  if (/cents/.test(s)) out.push(s.replace('cents', 'cent'));
  if (/cent-/.test(s)) out.push(s.replace(/cent-(?!mille|millions?|milliards?)/, 'cents-'));
  if (/vingts/.test(s)) out.push(s.replace('vingts', 'vingt'));
  if (/vingt-/.test(s)) out.push(s.replace('vingt-', 'vingts-'));
  if (/millions/.test(s)) out.push(s.replace('millions', 'million'));
  if ((s.match(/-/g) || []).length >= 2) out.push(s.replace('-', ' '));   // faux dans les deux orthographes
  return out.filter(x => x !== s);
}
window.BANKS = window.BANKS || {};
BANKS[1] = [
  { id: 'chiffres', nom: 'Écrire un nombre en chiffres', partie: '② Écrire',
    gen(l) {
      let n = l === 1 ? ri(1001, 9999) : l === 2 ? pick([ri(10001, 999999), ri(1, 99) * 1000 + ri(0, 99), ri(100, 999) * 1000 + ri(1, 9)]) : pick([ri(1, 999) * 1e6 + ri(0, 999) * 1000 + ri(0, 99), ri(1, 9) * 1e9 + ri(0, 999) * 1e3]);
      return num(`Écris en chiffres : <b>${L(n)}</b>.`, n,
        `On découpe par classes : ${n >= 1e9 ? `milliards ${fr(Math.floor(n / 1e9))}, ` : ''}${n >= 1e6 ? `millions ${fr(Math.floor(n / 1e6) % 1000)}, ` : ''}${n >= 1000 ? `milliers ${fr(Math.floor(n / 1000) % 1000)}, ` : ''}unités simples ${n % 1000}. Chaque classe a 3 chiffres (on complète par des zéros) : ${fr(n)}.`,
        { show: fr(n) });
    } },
  { id: 'lettres', nom: 'Écrire un nombre en lettres', partie: '② Écrire',
    gen(l) {
      const pools = [
        () => pick([ri(2, 9) * 100, ri(2, 9) * 100 + ri(1, 99), 80 + ri(0, 19), 1000 * ri(2, 9) + ri(1, 99), 1000 + ri(100, 999)]),
        () => pick([ri(2, 9) * 100 * 1000 + ri(0, 999), 80000 + ri(1, 999), ri(2, 9) * 1e6 + ri(2, 9) * 100, ri(2, 99) * 1000 + 80 + ri(0, 9)]),
        () => pick([ri(2, 9) * 100 * 1e6, ri(2, 9) * 1e6 + 80 * 1000 + ri(1, 999), ri(200, 999) * 1000 + ri(200, 980), ri(2, 9) * 1e9 + ri(2, 9) * 1e5])];
      let n, f; for (let t = 0; t < 20; t++) { n = pools[l - 1](); f = fautes(n); if (f.length >= 2) break; }
      return qcm(`Quelle est l'écriture correcte de <b>${fr(n)}</b> ?`, L(n), shuffle(f),
        `Règles du cours (orthographe de 1990) : on met des traits d'union entre tous les mots ; « mille » est invariable ; « cent » et « vingt » prennent un s seulement s'ils sont multipliés et ne sont pas suivis d'un autre nombre ; « million » et « milliard » prennent un s au pluriel.`);
    } },
  { id: 'chiffrede', nom: '« Chiffre des… » et « nombre de… »', partie: '③ Chiffre de / Nombre de',
    gen(l) {
      const n = bigN(l), len = String(n).length;
      const k = ri(1, Math.min(len - 1, 6));
      const nomb = l === 1 ? Math.random() < 0.5 : Math.random() < 0.7;
      if (!nomb) {
        const c = Math.floor(n / 10 ** k) % 10;
        return num(`Dans <b>${fr(n)}</b>, quel est le <b>chiffre des ${RANGS[k]}</b> ?`, c, `On lit le chiffre situé dans la colonne des ${RANGS[k]} : c'est ${c}.`);
      }
      const v = Math.floor(n / 10 ** k), nomRang = k === 3 ? 'milliers' : RANGS[k];
      return num(`Dans <b>${fr(n)}</b>, quel est le <b>nombre de ${nomRang}</b> ?`, v,
        `Le « nombre de ${nomRang} » s'obtient en prenant le chiffre des ${RANGS[k]} et tous les chiffres situés à sa gauche : ${fr(v)}.`, { show: fr(v) });
    } },
  { id: 'decomp', nom: 'Décomposer un nombre', partie: '④ Décomposer',
    gen(l) {
      const n = l === 1 ? ri(1000, 9999) : l === 2 ? ri(10000, 999999) : ri(1e6, 99e6);
      if (l === 1 || Math.random() < 0.4) {
        const ch = String(n).split('').map(Number), len = ch.length;
        const terms = ch.map((c, i) => c ? `${c} × ${fr(10 ** (len - 1 - i))}` : null).filter(Boolean);
        return num(`Quel nombre est égal à : ${shuffle(terms).join(' + ')} ?`, n, `On place chaque chiffre dans la bonne colonne (les rangs absents valent 0) : ${fr(n)}.`, { show: fr(n) });
      }
      const k = pick([2, 3]), p = 10 ** k, a = Math.floor(n / p), b = n % p;
      return num(`Complète : ${fr(n)} = <b>?</b> × ${fr(p)} + ${fr(b)}`, a, `${fr(n)} contient ${fr(a)} ${k === 2 ? 'centaines' : 'milliers'} et il reste ${fr(b)}. Donc ${fr(n)} = ${fr(a)} × ${fr(p)} + ${fr(b)}.`, { show: fr(a) });
    } },
  { id: 'comparer', nom: 'Comparer et ranger', partie: '⑤ Comparer',
    gen(l) {
      if (l < 3) {
        let a = l === 1 ? ri(100, 9999) : ri(10000, 9999999), b;
        const m = pick(['chiffre', 'long', 'egal']);
        if (m === 'chiffre') { const s = String(a).split(''); const i = ri(1, s.length - 1); s[i] = String((+s[i] + ri(1, 9)) % 10); b = +s.join(''); if (b === a) b = a + 1; }
        else if (m === 'long') b = parseInt('9' + String(a).slice(2), 10);
        else b = a;
        const sym = a < b ? '<' : a > b ? '>' : '=';
        const sb = m === 'egal' && Math.random() < 0.5 ? '0' + String(b) : fr(b);
        return qcm(`Choisis le bon symbole : ${fr(a)} … ${sb}`, sym, ['<', '>', '='],
          m === 'egal' ? `Un zéro placé à gauche d'un nombre ne change pas sa valeur : les deux nombres sont égaux.` :
          String(a).length !== String(b).length ? `Le nombre qui a le plus de chiffres est le plus grand.` : `Même nombre de chiffres : on compare les chiffres un par un en partant de la gauche ; le premier chiffre différent permet de conclure.`);
      }
      const base = ri(10, 99) * 1000, t = shuffle([base + ri(100, 999), base + ri(10, 99), base * 10 + ri(1, 9), base + ri(100, 999) - 1000]);
      const c = t.slice().sort((x, y) => x - y), good = c.map(v => fr(v)).join(' < ');
      const bad1 = t.map(v => fr(v)).join(' < '), bad2 = c.slice().reverse().map(v => fr(v)).join(' < '), bad3 = [c[0], c[2], c[1], c[3]].map(v => fr(v)).join(' < ');
      return qcm(`Range dans l'ordre <b>croissant</b> : ${t.map(v => fr(v)).join(' ; ')}`, good, [bad3, bad1, bad2], `Ordre croissant = du plus petit au plus grand. On compare d'abord le nombre de chiffres, puis les chiffres de gauche à droite.`);
    } },
  { id: 'encadrer', nom: 'Encadrer et intercaler', partie: '⑤ Encadrer',
    gen(l) {
      const n = l === 1 ? ri(1001, 9999) : l === 2 ? ri(10001, 99999) : ri(100001, 9999999);
      const opts = l === 1 ? [[10, 'à la dizaine']] : l === 2 ? [[10, 'à la dizaine'], [100, 'à la centaine']] : [[100, 'à la centaine'], [1000, 'au millier']];
      let [p, nom] = pick(opts); let m = n; if (m % p === 0) m += ri(1, p - 1);
      const lo = Math.floor(m / p) * p, hi = lo + p, inf = Math.random() < 0.5;
      return num(`Encadre ${fr(m)} ${nom} près : <b>${inf ? '?' : fr(lo)}</b> &lt; ${fr(m)} &lt; <b>${inf ? fr(hi) : '?'}</b>`, inf ? lo : hi,
        `Les deux nombres de l'encadrement sont deux ${p === 10 ? 'dizaines consécutives' : p === 100 ? 'centaines consécutives' : 'milliers consécutifs'} : ${fr(lo)} &lt; ${fr(m)} &lt; ${fr(hi)}.`, { show: fr(inf ? lo : hi) });
    } },
  { id: 'reperer', nom: 'Se repérer sur une demi-droite graduée', partie: '⑥ Se repérer',
    gen(l) {
      const steps = l === 1 ? [1, 2] : l === 2 ? [5, 10, 20] : [25, 50, 100, 250];
      const st = pick(steps), start = l === 1 ? 0 : st * ri(0, 20), n = 12;
      const sub = 1, i = ri(1, n - 1), j0 = 0, j1 = l === 1 ? 1 : 2;
      const labels = { [j0]: fr(start), [j1]: fr(start + j1 * st) };
      const ans = start + i * st;
      const svg = G.graduated({ n, px: 40, labels, points: { A: i } });
      return num(`Quelle est l'abscisse du point A ?`, ans,
        `Entre ${fr(start)} et ${fr(start + j1 * st)} il y a ${j1} intervalle${j1 > 1 ? 's' : ''} : ${j1 > 1 ? `(${fr(start + j1 * st)} − ${fr(start)}) ÷ ${j1} = ${fr(st)}, donc ` : ''}un intervalle vaut ${fr(st)}. A est à ${i} intervalles de ${fr(start)} : ${fr(start)} + ${i} × ${fr(st)} = ${fr(ans)}.`, { svg, show: fr(ans) });
    } },
];
})();
