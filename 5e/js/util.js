// ===== Outils communs =====
const U = {
  ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },          // entier aléatoire dans [a ; b]
  pick(t) { return t[Math.floor(Math.random() * t.length)]; },
  shuffle(t) { t = t.slice(); for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; } return t; },
  // écriture française : espaces entre classes, virgule décimale
  fr(x, dec) {
    if (typeof x === 'string') return x;
    let s = (dec === undefined) ? U.clean(x) : x.toFixed(dec);
    let [e, d] = s.split('.');
    let neg = e.startsWith('-'); if (neg) e = e.slice(1);
    e = e.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
    return (neg ? '−' : '') + e + (d ? ',' + d : '');
  },
  // supprime les erreurs d'arrondi binaire
  clean(x) { let s = (+x.toPrecision(12)).toString(); if (s.includes('e')) s = x.toFixed(10).replace(/0+$/, '').replace(/\.$/, ''); return s; },
  r(x) { return +(+x).toPrecision(12); },
  // décimal construit à partir d'un entier et d'un nombre de décimales
  dec(n, k) { return U.r(n / Math.pow(10, k)); },
  parseNum(s) {
    if (s == null) return NaN;
    s = String(s).trim().replace(/[\s\u202f\u00a0]/g, '').replace(',', '.').replace('−', '-');
    if (!/^-?\d*\.?\d+$/.test(s) && !/^-?\d+\.?$/.test(s)) return NaN;
    return parseFloat(s);
  },
  norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim(); },
  gcd(a, b) { return b ? U.gcd(b, a % b) : Math.abs(a); },
  frac(n, d) { return `<span class="frac"><span>${U.fr(n)}</span><span>${U.fr(d)}</span></span>`; },
  // QCM : bonne réponse + distracteurs (dédoublonnés)
  qcm(enonce, bonne, faux, expl, extra = {}) {
    const ch = [bonne]; for (const f of faux) if (!ch.includes(f) && ch.length < 4) ch.push(f);
    return Object.assign({ type: 'qcm', enonce, choices: U.shuffle(ch), answer: bonne, expl }, extra);
  },
  num(enonce, answer, expl, extra = {}) { return Object.assign({ type: 'num', enonce, answer, expl }, extra); },
};

// ===== Nombres en lettres (orthographe rectifiée de 1990 : traits d'union partout) =====
const LETTRES = (() => {
  const u = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'];
  const d = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
  function sous100(n) {
    if (n <= 16) return u[n];
    if (n < 20) return 'dix-' + u[n - 10];
    const t = Math.floor(n / 10), r = n % 10;
    if (t <= 6) return d[t] + (r === 0 ? '' : r === 1 ? '-et-un' : '-' + u[r]);
    if (t === 7) return 'soixante-' + (r === 1 ? 'et-onze' : sous100(10 + r));
    if (t === 8) return 'quatre-vingt' + (r === 0 ? 's' : '-' + u[r]);
    return 'quatre-vingt-' + sous100(10 + r);
  }
  function sous1000(n) {
    const c = Math.floor(n / 100), r = n % 100;
    let s = '';
    if (c === 1) s = 'cent'; else if (c > 1) s = u[c] + '-cent' + (r === 0 ? 's' : '');
    if (r) s += (s ? '-' : '') + sous100(r);
    return s || 'zéro';
  }
  // mot devant mille : « quatre-vingt-mille », « deux-cent-mille » (pas de s devant mille)
  function devantMille(n) { return sous1000(n).replace(/vingts$/, 'vingt').replace(/cents$/, 'cent'); }
  function enLettres(n) {
    if (n === 0) return 'zéro';
    const parts = [];
    const mds = Math.floor(n / 1e9), mns = Math.floor(n / 1e6) % 1000, ml = Math.floor(n / 1000) % 1000, r = n % 1000;
    if (mds) parts.push(sous1000(mds) + '-milliard' + (mds > 1 ? 's' : ''));
    if (mns) parts.push(sous1000(mns) + '-million' + (mns > 1 ? 's' : ''));
    if (ml) parts.push(ml === 1 ? 'mille' : devantMille(ml) + '-mille');
    if (r) parts.push(sous1000(r));
    return parts.join('-');
  }
  return { enLettres };
})();
