// ===== « Automatismes » : questions flash de 6e, aléatoires et corrigées (esprit « course aux nombres ») =====
// Modes : Course aux nombres (10 questions chronométrées, correction à la fin), Entraînement par thème (correction
// immédiate), Défi du jour (les mêmes questions pour toute la classe ce jour-là). Résultats gardés dans le navigateur.
const Auto = (() => {
  const { ri, pick, shuffle, fr } = U;
  const r = x => U.r(x);
  const F = x => fr(x);
  const frac = (a, b) => U.frac(a, b);
  // une question : { e: énoncé, a: réponse (nombre) ou c: [choix] + a: bonne (texte), x: explication, fig?, u?: unité }
  const N = (e, a, x, extra = {}) => ({ e, a, x, ...extra });
  const pl = (n, mot) => `${n} ${mot}${n > 1 ? 's' : ''}`;
  const nonEntier = x => Number.isInteger(x) ? r(x + 0.1 * pick([1, 3, 7])) : x; // un « décimal » de l'exercice doit avoir une virgule
  const Q = (e, bonne, faux, x, extra = {}) => { const c = [bonne]; for (const f of faux) if (!c.includes(f) && c.length < 4) c.push(f); return { e, a: bonne, c: shuffle(c), x, ...extra }; };

  const deux = n => String(n).padStart(2, '0');
  // ---------- les figures
  const TR = 'stroke="#1b2233" stroke-width="2" stroke-linejoin="round"';
  function horloge(h, m) {
    let s = '<svg viewBox="0 0 180 180" width="180" role="img" aria-label="Horloge à aiguilles"><circle cx="90" cy="90" r="84" fill="#fff" stroke="#1b2233" stroke-width="3"/>';
    for (let k = 0; k < 60; k++) { const a = k * Math.PI / 30, R = k % 5 ? 79 : 74; s += `<line x1="${90 + R * Math.sin(a)}" y1="${90 - R * Math.cos(a)}" x2="${90 + 83 * Math.sin(a)}" y2="${90 - 83 * Math.cos(a)}" stroke="#1b2233" stroke-width="${k % 5 ? 1 : 2.5}"/>`; }
    for (let k = 1; k <= 12; k++) { const a = k * Math.PI / 6; s += `<text x="${90 + 61 * Math.sin(a)}" y="${96 - 61 * Math.cos(a)}" text-anchor="middle" font-size="16" fill="#1b2233">${k}</text>`; }
    const main = (a, L, w, c) => `<line x1="90" y1="90" x2="${90 + L * Math.sin(a)}" y2="${90 - L * Math.cos(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
    return s + main((h % 12 + m / 60) * Math.PI / 6, 30, 7, '#1b2233') + main(m * Math.PI / 30, 48, 4, '#b8323a') + '<circle cx="90" cy="90" r="5" fill="#1b2233"/></svg>';
  }
  const coche = (a, b) => { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L * 7, (b[0] - a[0]) / L * 7]; return `<line x1="${x - n[0]}" y1="${y - n[1]}" x2="${x + n[0]}" y2="${y + n[1]}" stroke="#b8323a" stroke-width="3"/>`; };
  const coin = (p, a, b) => { const u = q => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / L * 13, (q[1] - p[1]) / L * 13]; }, x = u(a), y = u(b); return `<path d="M${p[0] + x[0]} ${p[1] + x[1]}l${y[0]} ${y[1]}l${-x[0]} ${-x[1]}" fill="none" stroke="#b8323a" stroke-width="2"/>`; };
  const poly = (P, w) => `<svg viewBox="0 0 180 130" width="${w || 180}" role="img" aria-label="Figure codée"><polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#e9f0fb" ${TR}/>`;
  const T3 = (P, c, d) => poly(P) + [[0, 1], [1, 2], [2, 0]].map(([i, j], k) => c[k] ? coche(P[i], P[j]) : '').join('') + (d ? coin(P[0], P[1], P[2]) : '') + '</svg>';
  const Q4 = (P, d, c) => poly(P) + [0, 1, 2, 3].map(i => (c ? coche(P[i], P[(i + 1) % 4]) : '') + (d ? coin(P[i], P[(i + 1) % 4], P[(i + 3) % 4]) : '')).join('') + '</svg>';
  const sol = t => `<svg viewBox="0 0 180 140" width="180" role="img" aria-label="Solide à reconnaître"><g fill="#e9f0fb" ${TR}>${t}</g></svg>`, cache = 'fill="none" stroke-width="1.5" stroke-dasharray="5 4"';
  const boite = (x, y, w, h, d) => `<path d="M${x} ${y}h${w}v${h}h${-w}z"/><path d="M${x} ${y}l${d} ${-d * .6}h${w}l${-d} ${d * .6}z"/><path d="M${x + w} ${y}l${d} ${-d * .6}v${h}l${-d} ${d * .6}z"/><path d="M${x} ${y + h}l${d} ${-d * .6}h${w}M${x + d} ${y + h - d * .6}v${-h}" ${cache}/>`;
  const SOL = {
    'cube': [sol(boite(40, 45, 80, 80, 34)), 'Ses 6 faces sont des carrés.'],
    'pavé droit': [sol(boite(12, 60, 120, 55, 36)), 'Ses 6 faces sont des rectangles.'],
    'pyramide': [sol('<path d="M20 115L115 125L160 95L90 12z"/><path d="M115 125L90 12" fill="none"/><path d="M20 115L65 88L160 95M65 88L90 12" ' + cache + '/>'), 'Une base polygonale et des faces triangulaires qui se rejoignent en un même sommet.'],
    'prisme droit': [sol('<path d="M15 120L75 120L45 55z"/><path d="M75 120L165 95L135 30L45 55z"/><path d="M15 120L105 95L165 95M105 95L135 30" ' + cache + '/>'), 'Deux bases superposables et parallèles (ici, des triangles), et des faces latérales rectangulaires.'],
    'cylindre': [sol('<path d="M45 30v80a45 15 0 0 0 90 0v-80z"/><ellipse cx="90" cy="30" rx="45" ry="15"/><path d="M45 110a45 15 0 0 1 90 0" ' + cache + '/>'), 'Deux bases en forme de disque, comme une boîte de conserve.'],
    'cône': [sol('<path d="M40 112L90 10L140 112a50 15 0 0 1 -100 0z"/><path d="M40 112a50 15 0 0 1 100 0" ' + cache + '/>'), 'Une seule base en forme de disque et un sommet, comme un cornet de glace.'],
    'boule': [sol('<circle cx="90" cy="70" r="58"/><path d="M32 70a58 17 0 0 0 116 0" fill="none"/><path d="M32 70a58 17 0 0 1 116 0" ' + cache + '/>'), 'Elle est ronde dans toutes les directions, comme un ballon.'],
  };
  function donnees() { const p = pick([2, 5]), v = shuffle([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4).map(x => x * p); return { p, v, s: shuffle(['le football', 'la danse', 'le judo', 'la natation', 'le tennis', 'l’escalade']).slice(0, 4) }; }
  function barres({ p, v, s }) {
    const h = 15, Y = 145; let g = '<svg viewBox="0 0 330 178" width="330" role="img" aria-label="Diagramme en barres">';
    for (let k = 0; k <= 8; k++) g += `<line x1="38" y1="${Y - k * h}" x2="325" y2="${Y - k * h}" stroke="${k ? '#b9c3d3' : '#1b2233'}" stroke-width="${k ? 1 : 2}"/><text x="32" y="${Y + 4 - k * h}" text-anchor="end" font-size="12" fill="#1b2233">${k * p}</text>`;
    v.forEach((x, i) => { g += `<rect x="${54 + i * 70}" y="${Y - x / p * h}" width="38" height="${x / p * h}" fill="#5b8fd6" stroke="#1b2233" stroke-width="1.5"/><text x="${73 + i * 70}" y="${Y + 17}" text-anchor="middle" font-size="12.5" fill="#1b2233">${s[i].replace(/^(le |la |l’)/, '')}</text>`; });
    return g + `<text x="6" y="12" font-size="12" fill="#1b2233">Nombre d’élèves</text></svg>`;
  }

  // ---------- les générateurs, par thème
  const THEMES = [
    { id: 'complements', nom: 'Compléments à 10, 100, 1 000', ico: '🧩', g: [
      () => { const b = pick([10, 100, 1000]), a = b === 10 ? ri(1, 9) : b === 100 ? ri(11, 89) : ri(110, 890); return N(`Combien faut-il ajouter à ${F(a)} pour obtenir ${F(b)} ?`, b - a, `${F(a)} + ${F(b - a)} = ${F(b)}. Astuce : on complète d’abord jusqu’à la dizaine (ou la centaine) suivante.`); },
      () => { const a = ri(11, 89); return N(`${F(a)} + … = 100`, 100 - a, `On complète à la dizaine : ${F(a)} + ${10 - a % 10 === 10 ? 0 : 10 - a % 10} = ${F(Math.ceil(a / 10) * 10)}, puis jusqu’à 100 : ${F(100 - Math.ceil(a / 10) * 10)}. Total : ${F(100 - a)}.`); },
      () => { const a = r(ri(1, 9) / 10 + ri(0, 9) / 100); return N(`Combien faut-il ajouter à ${F(a)} pour obtenir 1 ?`, r(1 - a), `${F(a)} + ${F(r(1 - a))} = 1 (1 = 1,00 = 100 centièmes).`); },
    ] },
    { id: 'presque', nom: 'Ajouter ou soustraire 9, 19, 99…', ico: '🎯', g: [
      () => { const k = pick([9, 19, 29, 99]), a = ri(23, 480); return N(`${F(a)} + ${k}`, a + k, `Ajouter ${k}, c’est ajouter ${k + 1} puis enlever 1 : ${F(a)} + ${k + 1} = ${F(a + k + 1)}, puis ${F(a + k + 1)} − 1 = ${F(a + k)}.`); },
      () => { const k = pick([9, 19, 99, 11, 21]), a = ri(120, 600); const p = k % 10 === 9; return N(`${F(a)} − ${k}`, a - k, p ? `Enlever ${k}, c’est enlever ${k + 1} puis rajouter 1 (on a enlevé 1 de trop) : ${F(a)} − ${k + 1} = ${F(a - k - 1)}, puis ${F(a - k - 1)} + 1 = ${F(a - k)}.` : `Enlever ${k}, c’est enlever ${k - 1} puis encore 1 : ${F(a)} − ${k - 1} = ${F(a - k + 1)}, puis ${F(a - k + 1)} − 1 = ${F(a - k)}.`); },
    ] },
    { id: 'double', nom: 'Doubles et moitiés', ico: '✌️', g: [
      () => { const a = ri(13, 99); return N(`Le double de ${a}`, 2 * a, `Double de ${a} = ${a} + ${a} = ${2 * a}.`); },
      () => { const a = 2 * ri(12, 99); return N(`La moitié de ${a}`, a / 2, `${a} ÷ 2 = ${a / 2}.`); },
      () => { const a = 2 * ri(4, 49) + 1; return N(`La moitié de ${a}`, r(a / 2), `${a} = ${a - 1} + 1 ; la moitié de ${a - 1} est ${(a - 1) / 2} et la moitié de 1 est 0,5. Donc ${F(r(a / 2))}.`); },
      () => { const a = nonEntier(r(ri(11, 49) / 10)); return N(`Le double de ${F(a)}`, r(2 * a), `${F(a)} + ${F(a)} = ${F(r(2 * a))}.`); },
      () => { let k = ri(6, 49); if (k % 5 === 0) k++; const a = r(2 * k / 10); return N(`La moitié de ${F(a)}`, r(a / 2), `${F(a)} ÷ 2 = ${F(r(a / 2))}.`); },
      () => { const a = ri(11, 40); return N(`Le triple de ${a}`, 3 * a, `${a} × 3 = ${3 * a}.`); },
    ] },
    { id: 'tables', nom: 'Tables de multiplication', ico: '✖️', g: [
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`${a} × ${b}`, a * b, Tables.astuce(a, b)); },
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`${a} × … = ${a * b}`, b, `Dans la table de ${a} : ${a} × ${b} = ${a * b}.`); },
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`${a * b} ÷ ${a}`, b, `${a} × ${b} = ${a * b}, donc ${a * b} ÷ ${a} = ${b}.`); },
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`Combien de fois ${a} dans ${a * b} ?`, b, `Car ${a} × ${b} = ${a * b}.`); },
    ] },
    { id: 'x10', nom: 'Multiplier, diviser par 10, 100, 1 000', ico: '🔟', g: [
      () => { const a = r(ri(11, 999) / pick([1, 10, 100])), k = pick([10, 100, 1000]); return N(`${F(a)} × ${F(k)}`, r(a * k), `Multiplier par ${F(k)} : chaque chiffre prend une valeur ${F(k)} fois plus grande ; la virgule se décale de ${String(k).length - 1} rang${k > 10 ? 's' : ''} vers la droite.`); },
      () => { const a = ri(11, 9999), k = pick([10, 100, 1000]); return N(`${F(a)} ÷ ${F(k)}`, r(a / k), `Diviser par ${F(k)} : la virgule se décale de ${String(k).length - 1} rang${k > 10 ? 's' : ''} vers la gauche.`); },
      () => { const a = r(ri(11, 999) / 10), k = pick([0.1, 0.01]); return N(`${F(a)} × ${F(k)}`, r(a * k), `Multiplier par ${F(k)}, c’est diviser par ${k === 0.1 ? 10 : 100}.`); },
      () => { const a = r(ri(2, 99) / 10), k = pick([10, 100]); return N(`${F(a)} × … = ${F(r(a * k))}`, k, `Le nombre est devenu ${F(k)} fois plus grand.`); },
    ] },
    { id: 'astuces', nom: 'Calculs astucieux', ico: '💡', g: [
      () => { const a = 2 * ri(6, 49); return N(`${a} × 5`, a * 5, `Multiplier par 5, c’est multiplier par 10 puis diviser par 2 : ${a * 10} ÷ 2 = ${a * 5}.`); },
      () => { const a = 4 * ri(2, 20); return N(`${a} × 25`, a * 25, `25 = 100 ÷ 4 : ${a} × 25 = ${a} ÷ 4 × 100 = ${a / 4} × 100 = ${a * 25}.`); },
      () => { const a = ri(12, 49); return N(`${a} × 11`, a * 11, `× 11 = × 10 + × 1 : ${a * 10} + ${a} = ${a * 11}.`); },
      () => { const a = ri(3, 9), b = ri(12, 30); return N(`25 × ${b} × 4`, 100 * b, `On regroupe : 25 × 4 = 100, puis 100 × ${b} = ${100 * b}.`); },
      () => { const a = ri(12, 60), b = pick([9, 99]); return N(`${a} × ${b}`, a * b, `× ${b} = × ${b + 1} − × 1 : ${a * (b + 1)} − ${a} = ${a * b}.`); },
      () => { const a = ri(21, 79), c = ri(21, 79), b = 100 - a; return N(`${a} + ${c} + ${b}`, 100 + c, `On regroupe ${a} + ${b} = 100, puis 100 + ${c} = ${100 + c}.`); },
    ] },
    { id: 'manquant', nom: 'Nombre manquant', ico: '❓', g: [
      () => { const a = ri(15, 80), b = ri(15, 80); return N(`${a} + … = ${a + b}`, b, `${a + b} − ${a} = ${b}.`); },
      () => { const a = ri(40, 150), b = ri(12, a - 5); return N(`${a} − … = ${a - b}`, b, `${a} − ${a - b} = ${b}.`); },
      () => { const a = r(ri(11, 49) / 10), b = r(ri(11, 49) / 10); return N(`${F(a)} + … = ${F(r(a + b))}`, b, `${F(r(a + b))} − ${F(a)} = ${F(b)}.`); },
    ] },
    { id: 'numeration', nom: 'Écriture des nombres', ico: '🔢', g: [
      () => { const m = ri(1, 9), c = ri(0, 9), d = ri(0, 9), u = ri(0, 9); return N(`${pl(m, 'millier')} + ${pl(c, 'centaine')} + ${pl(d, 'dizaine')} + ${pl(u, 'unité')} = ?`, m * 1000 + c * 100 + d * 10 + u, `On place chaque chiffre à son rang : ${F(m * 1000 + c * 100 + d * 10 + u)}.`); },
      () => { const c = ri(2, 9), u = ri(1, 9), d = ri(2, 9); return N(`${pl(c, 'centaine')} + ${pl(u, 'unité')} + ${pl(d, 'dizaine')}`, c * 100 + d * 10 + u, `Attention à l’ordre : centaines, dizaines, unités → ${c * 100 + d * 10 + u}.`); },
      () => { const n = ri(12, 99), k = pick([10, 100]); return N(`${n} ${k === 10 ? 'dizaines' : 'centaines'} = ? unités`, n * k, `1 ${k === 10 ? 'dizaine' : 'centaine'} = ${k} unités, donc ${n} × ${k} = ${F(n * k)}.`); },
      () => { const n = ri(1000, 99999), rg = pick([[1, 'dizaines'], [2, 'centaines'], [3, 'milliers']]); return N(`Combien de ${rg[1]} y a-t-il dans ${F(n)} ? <span class="small">(le nombre de ${rg[1]})</span>`, Math.floor(n / Math.pow(10, rg[0])), `On prend tous les chiffres jusqu’au rang des ${rg[1]} : ${F(Math.floor(n / Math.pow(10, rg[0])))}.`); },
      () => { const n = ri(2, 9) * 1000 + ri(0, 9) * 10; return Q(`Comment s’écrit ${F(n)} en lettres ?`, LETTRES.enLettres(n), [LETTRES.enLettres(n + 100), LETTRES.enLettres(n * 10), LETTRES.enLettres(n - n % 1000 + (n % 100) * 10)].filter(x => x), `Règles : traits d’union entre tous les mots, « mille » invariable.`); },
    ] },
    { id: 'fracdec', nom: 'Fractions décimales', ico: '🍕', g: [
      () => { const q = pick([['dixièmes', '1 unité', 10], ['centièmes', '1 unité', 100], ['millièmes', '1 unité', 1000], ['centièmes', '1 dixième', 10], ['millièmes', '1 centième', 10], ['millièmes', '1 dixième', 100]]); return N(`Combien de ${q[0]} y a-t-il dans ${q[1]} ?`, q[2], `Chaque rang vaut 10 fois le rang suivant : ${q[1]} = ${F(q[2])} ${q[0]}.`); },
      () => { const a = ri(1, 9), b = ri(1, 9), u = ri(1, 9); return N(`${u} + ${frac(a, 10)} + ${frac(b, 100)} = ? <span class="small">(en écriture décimale)</span>`, r(u + a / 10 + b / 100), `${pl(a, 'dixième')} et ${pl(b, 'centième')} : ${F(r(u + a / 10 + b / 100))}.`); },
      () => { const a = ri(11, 999), b = pick([10, 100, 1000]); return N(`${frac(a, b)} = ? <span class="small">(en écriture décimale)</span>`, r(a / b), `Diviser par ${F(b)} : ${F(r(a / b))}.`); },
      () => { const a = ri(1, 9), b = ri(1, 9); return N(`${frac(a, 10)} + ${frac(b, 100)} = ?`, r(a / 10 + b / 100), `${pl(a, 'dixième')} + ${pl(b, 'centième')} = 0,${a}${b}.`); },
      () => { const x = r(ri(101, 999) / 100); return N(`${F(x)} = ${frac('…', 100)} : quel est le numérateur ?`, Math.round(x * 100), `${F(x)} = ${Math.round(x * 100)} centièmes.`); },
    ] },
    { id: 'fractions', nom: 'Fractions simples', ico: '🥧', g: [
      () => { const q = pick([[`Combien de quarts y a-t-il dans ${frac(1, 2)} ?`, 2, `${frac(1, 2)} = ${frac(2, 4)} : une moitié, c’est deux quarts.`], ['Combien de quarts y a-t-il dans 1 unité ?', 4, `1 = ${frac(4, 4)}.`], [`Combien de quarts y a-t-il dans 1 + ${frac(1, 2)} ?`, 6, `1 = ${frac(4, 4)} et ${frac(1, 2)} = ${frac(2, 4)} : 4 + 2 = 6 quarts.`], [`${frac(3, 4)} + … = 1. Combien de quarts manque-t-il ?`, 1, `1 = ${frac(4, 4)} et 4 − 3 = 1.`], ['Combien de demis y a-t-il dans 3 unités ?', 6, `1 unité = 2 demis, donc 3 × 2 = 6 demis.`]]); return N(q[0], q[1], q[2]); },
      () => { const q = pick([[1, 2, 1, 4, 3, 4], [1, 2, 1, 6, 4, 6], [1, 3, 1, 6, 3, 6], [1, 5, 3, 10, 5, 10], [2, 5, 1, 10, 5, 10], [1, 4, 3, 8, 5, 8], [2, 3, 1, 6, 5, 6]]), [a, b, c, d, n, m] = q; return Q(`${frac(a, b)} + ${frac(c, d)} = ?`, frac(n, m), [frac(a + c, b + d), frac(a + c, m), frac(n + 1, m)], `On écrit avec le même dénominateur : ${frac(a, b)} = ${frac(a * d / b, d)}, donc ${frac(a * d / b, d)} + ${frac(c, d)} = ${frac(n, m)}. On n’additionne jamais les dénominateurs !`); },
      () => { const d = pick([2, 3, 4, 5]), n = ri(1, d - 1), k = pick([2, 3, 4, 5, 10]); return N(`${frac(n, d)} = ${frac('?', d * k)} : quel est le numérateur ?`, n * k, `On multiplie le numérateur et le dénominateur par ${k} : ${n} × ${k} = ${n * k}.`); },
      () => { const d = pick([2, 3, 4, 5, 10]), q = ri(2, 12) * d; return N(`${frac(1, d)} de ${q}`, q / d, `${frac(1, d)} de ${q}, c’est ${q} ÷ ${d} = ${q / d}.`); },
      () => { const d = pick([3, 4, 5]), n = pick([2, 3, 4].filter(k => k < d && U.gcd(k, d) === 1)), q = ri(2, 10) * d; return N(`${frac(n, d)} de ${q}`, q / d * n, `${q} ÷ ${d} = ${q / d}, puis × ${n} = ${q / d * n}.`); },
      () => { const d = pick([3, 4, 5, 6, 8]), n = ri(1, d - 1); const W = 240, h = 40; let s = `<svg viewBox="0 0 ${W + 4} ${h + 4}" width="${W + 4}">`; for (let i = 0; i < d; i++) s += `<rect x="${2 + i * W / d}" y="2" width="${W / d}" height="${h}" fill="${i < n ? '#5b8fd6' : '#fff'}" stroke="#1b2233" stroke-width="2"/>`; s += '</svg>'; return Q(`Quelle fraction du rectangle est coloriée ?`, `${n}/${d}`, [`${d}/${n}`, `${d - n}/${d}`, `${n}/${d + 1}`].filter(f => f !== `${n}/${d}`), `Le rectangle est partagé en ${d} parts égales (le dénominateur) ; ${n} ${n > 1 ? 'sont coloriées' : 'est coloriée'} (le numérateur) : ${n}/${d}. Attention : ${d - n}/${d} est la partie <i>non</i> coloriée.`, { fig: s }); },
      () => { const d = pick([2, 4, 5, 10]), n = ri(1, d * 2); const v = r(n / d); return N(`${frac(n, d)} = ? <span class="small">(en écriture décimale)</span>`, v, `${n} ÷ ${d} = ${F(v)}.`); },
    ] },
    { id: 'decimaux', nom: 'Calculs avec des décimaux', ico: '🧮', g: [
      () => { const a = nonEntier(r(ri(11, 99) / 10)), b = nonEntier(r(ri(11, 99) / 10)); return N(`${F(a)} + ${F(b)}`, r(a + b), `Unités avec unités, dixièmes avec dixièmes : ${F(r(a + b))}.`); },
      () => { const a = nonEntier(r(ri(11, 99) / 10)), b = r(ri(105, 395) / 100); return N(`${F(a)} + ${F(b)}`, r(a + b), `On écrit ${F(a)} = ${a.toFixed(2).replace('.', ',')} pour aligner les centièmes : ${F(r(a + b))}.`); },
      () => { const a = pick([10, 20, 5]), b = nonEntier(r(ri(11, a * 10 - 6) / 10)); return N(`${a} − ${F(b)}`, r(a - b), `Complément : ${F(b)} + ${F(r(a - b))} = ${a}.`); },
      () => { const a = nonEntier(r(ri(11, 49) / 10)), k = ri(2, 5); return N(`${F(a)} × ${k}`, r(a * k), `${F(a)} × ${k} = ${F(r(a * k))} (${Math.round(a * 10)} dixièmes × ${k} = ${Math.round(a * 10) * k} dixièmes).`); },
      () => { const a = r(ri(1, 9) / 10), b = r(ri(1, 9) / 10); return N(`${F(a)} × ${F(b)}`, r(a * b), `${Math.round(a * 10)} × ${Math.round(b * 10)} = ${Math.round(a * 10) * Math.round(b * 10)}, et 1 + 1 = 2 chiffres après la virgule : ${F(r(a * b))}.`); },
    ] },
    { id: 'comparer', nom: 'Comparer, arrondir, encadrer', ico: '⚖️', g: [
      () => { const e = ri(1, 9), a = r(e + ri(1, 9) / 10), b = r(e + ri(11, 99) / 100), c = r(e + ri(101, 999) / 1000); const L = [a, b, c].filter((v, i, t) => t.indexOf(v) === i); const m = Math.max(...L); return Q(`Quel est le plus grand nombre ?`, F(m), L.filter(v => v !== m).map(F).concat([F(r(m - 0.01))]), `Même partie entière : on compare les dixièmes, puis les centièmes… Le plus grand est ${F(m)}.`); },
      () => { const x = r(ri(1001, 9999) / 100), e = Math.floor(x), dx = +x.toFixed(2).split('.')[1][0]; return N(`Arrondi de ${F(x)} à l’unité`, Math.round(x), `${F(x)} est entre ${e} et ${e + 1}. On regarde le chiffre des dixièmes : ${dx}. ${dx >= 5 ? `De 5 à 9 : ${F(x)} est plus proche de ${e + 1}` : `De 0 à 4 : ${F(x)} est plus proche de ${e}`}, donc l’arrondi à l’unité est ${Math.round(x)}.`); },
      () => { const x = r(ri(1001, 9999) / 1000), bas = Math.floor(x * 10) / 10, c = +x.toFixed(3).split('.')[1][1], v = r(c >= 5 ? bas + 0.1 : bas); return N(`Arrondi de ${F(x)} au dixième`, v, `${F(x)} est entre ${F(r(bas))} et ${F(r(bas + 0.1))}. On regarde le chiffre des centièmes : ${c}. ${c >= 5 ? 'De 5 à 9 : on prend la valeur du dessus' : 'De 0 à 4 : on garde la valeur du dessous'}, donc ${F(x)} ≈ ${F(v)}.`); },
      () => { const x = r(ri(101, 999) / 100); return N(`Quel est l’entier juste après ${F(x)} ? <span class="small">(${Math.floor(x)} < ${F(x)} < …)</span>`, Math.floor(x) + 1, `${Math.floor(x)} < ${F(x)} < ${Math.floor(x) + 1}.`); },
      () => { const a = r(ri(11, 99) / 10), b = r(a + ri(1, 9) / 100); return N(`Donne un nombre compris entre ${F(a)} et ${F(r(a + 0.1))} qui a deux chiffres après la virgule.`, b, `Par exemple ${F(b)} : ${F(a)} < ${F(b)} < ${F(r(a + 0.1))}.`, { verif: v => v > a && v < r(a + 0.1) && Math.abs(r(v * 100) - Math.round(v * 100)) < 1e-9 }); },
    ] },
    { id: 'graduee', nom: 'Droite graduée', ico: '📏', g: [
      () => { const pas = pick([1, 2, 5, 10, 0.1, 0.5]), d0 = pas < 1 ? ri(0, 5) : ri(0, 10) * pas * 2, k = ri(1, 9); const v = r(d0 + k * pas), n = 10, W = 520; let s = `<svg viewBox="0 0 ${W + 40} 60" width="${W + 40}"><line x1="10" y1="30" x2="${W + 30}" y2="30" stroke="#1b2233" stroke-width="2"/>`; for (let i = 0; i <= n; i++) s += `<line x1="${20 + i * W / n}" y1="${i % 5 ? 24 : 20}" x2="${20 + i * W / n}" y2="${i % 5 ? 36 : 40}" stroke="#1b2233" stroke-width="2"/>`; s += `<text x="20" y="56" font-size="14" text-anchor="middle">${F(d0)}</text><text x="${20 + 5 * W / n}" y="56" font-size="14" text-anchor="middle">${F(r(d0 + 5 * pas))}</text><path d="M${20 + k * W / n - 6} 24 l12 12 M${20 + k * W / n + 6} 24 l-12 12" stroke="#c0392b" stroke-width="3"/><text x="${20 + k * W / n}" y="16" font-size="15" text-anchor="middle" fill="#c0392b" font-weight="bold">A</text></svg>`; return N(`Quelle est l’abscisse du point A ?`, v, `Entre ${F(d0)} et ${F(r(d0 + 5 * pas))}, il y a 5 intervalles : chacun vaut ${F(r(5 * pas))} ÷ 5 = ${F(pas)}. A est à ${k} intervalles de ${F(d0)} : ${F(d0)} + ${k} × ${F(pas)} = ${F(v)}.`, { fig: s }); },
    ] },
    { id: 'division', nom: 'Division et multiples', ico: '➗', g: [
      () => { const b = pick([3, 4, 5, 6]), q = ri(5, 20), rr = ri(1, b - 1); return N(`Reste de la division euclidienne de ${b * q + rr} par ${b}`, rr, `${b * q + rr} = ${b} × ${q} + ${rr}, et ${rr} < ${b}.`); },
      () => { const b = pick([2, 3, 5, 9, 10]); const ok = ri(20, 150) * b, ko = ok + pick([1, 2]); const n = pick([ok, ko]); return Q(`${F(n)} est-il divisible par ${b} ?`, n % b === 0 ? 'Oui' : 'Non', [n % b === 0 ? 'Non' : 'Oui'], { 2: `Il se termine par ${n % 10}.`, 3: `Somme des chiffres : ${String(n).split('').reduce((s, c) => s + +c, 0)}.`, 5: `Il se termine par ${n % 10}.`, 9: `Somme des chiffres : ${String(n).split('').reduce((s, c) => s + +c, 0)}.`, 10: `Il se termine par ${n % 10}.` }[b] + ` ${F(n)} ${n % b === 0 ? 'est' : 'n’est pas'} divisible par ${b}.`); },
      () => { const b = ri(3, 9), q = ri(6, 15); return N(`Combien de paquets complets de ${b} peut-on faire avec ${b * q + ri(0, b - 1)} objets ?`, q, `Division euclidienne : on cherche le quotient. ${b} × ${q} = ${b * q} et ${b} × ${q + 1} = ${b * (q + 1)} : on fait ${q} paquets.`); },
      () => { const a = ri(3, 9); return N(`Quel est le plus petit multiple de ${a} supérieur à 50 ?`, Math.ceil(51 / a) * a, `${a} × ${Math.ceil(51 / a) - 1} = ${a * (Math.ceil(51 / a) - 1)} ≤ 50 et ${a} × ${Math.ceil(51 / a)} = ${Math.ceil(51 / a) * a}.`); },
    ] },
    { id: 'durees', nom: 'Durées et heures', ico: '⏰', g: [
      () => { const h = ri(1, 3), m = pick([10, 15, 20, 30, 45]); return N(`${h} h ${m} min = ? min`, 60 * h + m, `1 h = 60 min : ${h} × 60 + ${m} = ${60 * h + m} min.`, { u: 'min' }); },
      () => { const f = pick([[1, 4, 15, 'Un quart d’heure'], [1, 2, 30, 'Une demi-heure'], [3, 4, 45, 'Trois quarts d’heure']]); return N(`${f[3]} = ? min`, f[2], f[0] === 1 ? `Une heure = 60 min, partagée en ${f[1]} : 60 ÷ ${f[1]} = ${f[2]} min.` : `Un quart d’heure = 60 ÷ 4 = 15 min, donc trois quarts d’heure = 3 × 15 = 45 min.`, { u: 'min' }); },
      () => { const h = ri(8, 16), m = pick([15, 20, 30, 40, 45, 50]), d = pick([10, 20, 25, 35, 45]); const t = h * 60 + m + d, av = 60 - m;
        return N(`Il est ${h} h ${String(m).padStart(2, '0')}. Quelle heure sera-t-il dans ${d} minutes ?`, t, d >= av ? `On complète d’abord jusqu’à l’heure suivante : ${h} h ${String(m).padStart(2, '0')} + ${av} min = ${h + 1} h 00. Il reste ${d} − ${av} = ${d - av} min à ajouter : ${h + 1} h ${String(d - av).padStart(2, '0')}.` : `${m} min + ${d} min = ${m + d} min, et ${m + d} < 60 : il sera ${h} h ${m + d}.`, { t: 'heure' }); },
      () => { const h = ri(13, 16), m = pick([0, 15, 30, 45]), dh = 1, dm = pick([15, 30, 45]); const t = h * 60 + m + 60 * dh + dm;
        return N(`Un film commence à ${h} h ${String(m).padStart(2, '0')} et dure ${dh} h ${dm} min. À quelle heure finit-il ?`, t, `On ajoute d’abord 1 h : ${h + 1} h ${String(m).padStart(2, '0')}. Puis ${dm} min : ${m + dm < 60 ? `${h + 1} h ${m + dm}` : `${m} + ${dm} = ${m + dm} min = 1 h${m + dm > 60 ? ` ${m + dm - 60} min` : ''}, donc ${h + 2} h ${String(m + dm - 60).padStart(2, '0')}`}.`, { t: 'heure' }); },
      () => { const m = pick([70, 75, 80, 90, 100, 105, 135, 150]); return N(`Convertis ${m} min en heures et minutes.`, m, `${m} min = 60 min + ${m - 60} min${m >= 120 ? '' : ''} : ${Math.floor(m / 60)} h ${m % 60} min (car 1 h = 60 min${m >= 120 ? ` et ${Math.floor(m / 60)} × 60 = ${Math.floor(m / 60) * 60}` : ''}).`.replace(`${m} min = 60 min + ${m - 60} min`, m >= 120 ? `${m} min = ${Math.floor(m / 60) * 60} min + ${m % 60} min` : `${m} min = 60 min + ${m - 60} min`), { t: 'hm' }); },
    ] },
    { id: 'mesures', nom: 'Unités et conversions', ico: '📐', g: [
      () => { const c = pick([['m', 'cm', 100], ['km', 'm', 1000], ['m', 'mm', 1000], ['cm', 'mm', 10], ['kg', 'g', 1000], ['L', 'cL', 100], ['L', 'mL', 1000]]); const v = r(ri(2, 99) / pick([1, 10])); return N(`${F(v)} ${c[0]} = ? ${c[1]}`, r(v * c[2]), `1 ${c[0]} = ${F(c[2])} ${c[1]} : on multiplie par ${F(c[2])}, ${F(v)} × ${F(c[2])} = ${F(r(v * c[2]))} ${c[1]}.`, { u: c[1] }); },
      () => { const c = pick([['cm', 'm', 100], ['m', 'km', 1000], ['g', 'kg', 1000], ['mm', 'cm', 10], ['cL', 'L', 100]]); const v = ri(5, 950); return N(`${F(v)} ${c[0]} = ? ${c[1]}`, r(v / c[2]), `${F(c[2])} ${c[0]} = 1 ${c[1]} : on divise par ${F(c[2])}, ${F(v)} ÷ ${F(c[2])} = ${F(r(v / c[2]))} ${c[1]}.`, { u: c[1] }); },
      () => { const o = pick([['La hauteur d’une porte', '2 m', ['2 cm', '2 km', '20 m']], ['La masse d’une pomme', '150 g', ['150 kg', '15 g', '1,5 kg']], ['La contenance d’une bouteille d’eau', '1,5 L', ['1,5 mL', '15 L', '150 L']], ['La longueur d’un crayon', '15 cm', ['15 m', '15 mm', '1,5 m']], ['La distance Paris – Marseille', '775 km', ['775 m', '77 km', '7 750 km']], ['La masse d’un élève de 6e', '40 kg', ['40 g', '4 kg', '400 kg']]]); return Q(`${o[0]} est d’environ…`, o[1], o[2], `Pense à des objets que tu connais : ${o[0].charAt(0).toLowerCase() + o[0].slice(1)} est d’environ ${o[1]}.`); },
      () => { const L = ri(3, 12), l = ri(2, L - 1); return N(`Périmètre d’un rectangle de ${L} cm sur ${l} cm`, 2 * (L + l), `Périmètre = longueur des 4 côtés : ${L} + ${l} + ${L} + ${l} = ${2 * (L + l)} cm.`, { u: 'cm' }); },
      () => { const c = ri(3, 12); return N(`Périmètre d’un carré de côté ${c} cm`, 4 * c, `4 côtés de ${c} cm : 4 × ${c} = ${4 * c} cm.`, { u: 'cm' }); },
      () => { const L = ri(3, 12), l = ri(2, 9); return N(`Aire d’un rectangle de ${L} cm sur ${l} cm`, L * l, `Aire = longueur × largeur = ${L} × ${l} = ${L * l} cm².`, { u: 'cm²' }); },
    ] },
    { id: 'problemes', nom: 'Petits problèmes', ico: '🕵️', g: [
      () => { const n = ri(3, 8), p = ri(2, 9), m = pick([2, 3, 4, 5, 6, 10].filter(k => k !== n)); return N(`${n} cahiers coûtent ${n * p} €. Combien coûtent ${m} cahiers ?`, m * p, `1 cahier coûte ${n * p} ÷ ${n} = ${p} €, donc ${m} cahiers coûtent ${m} × ${p} = ${m * p} €.`, { u: '€' }); },
      () => { const a = ri(20, 60), d = ri(5, 19); return N(`Léo a ${a} billes. Il en a ${d} de plus que Zoé. Combien Zoé a-t-elle de billes ?`, a - d, `Léo en a plus : Zoé en a ${d} de moins, ${a} − ${d} = ${a - d}.`); },
      () => { const a = ri(8, 12), k = pick([3, 4]); return N(`Sam a ${a} ans. Son père a ${k} fois plus que lui. Quel âge a son père ?`, a * k, `« ${k} fois plus » → on multiplie : ${a} × ${k} = ${a * k} ans.`, { u: 'ans' }); },
      () => { const x = ri(3, 12); const e = pick([['Je pense à un nombre, je le multiplie par 2 et j’ajoute 5. Je trouve', v => 2 * v + 5, v => `${2 * v + 5} − 5 = ${2 * v}, puis ${2 * v} ÷ 2 = ${v}.`], ['Je pense à un nombre, j’ajoute 4 et je multiplie par 3. Je trouve', v => 3 * (v + 4), v => `${3 * (v + 4)} ÷ 3 = ${v + 4}, puis ${v + 4} − 4 = ${v}.`]]); return N(`${e[0]} ${e[1](x)}. Quel est mon nombre ?`, x, `On remonte le programme à l’envers : ${e[2](x)}`); },
      () => { const s = 2 * ri(10, 60) + 1; return N(`La somme de deux nombres entiers qui se suivent est ${s}. Quel est le plus petit ?`, (s - 1) / 2, `Les deux nombres sont n et n + 1 : n + n + 1 = ${s}, donc 2 × n = ${s - 1} et n = ${(s - 1) / 2}. Vérification : ${(s - 1) / 2} + ${(s + 1) / 2} = ${s}.`); },
    ] },
    { id: 'pourcent', nom: 'Pourcentages et proportionnalité', ico: '%', g: [
      () => { const p = pick([10, 20, 50, 25]), n = pick([40, 60, 80, 120, 200]); return N(`${p} % de ${n}`, n * p / 100, p === 50 ? `50 %, c’est la moitié : ${n} ÷ 2 = ${n / 2}.` : p === 25 ? `25 %, c’est le quart : ${n} ÷ 4 = ${n / 4}.` : p === 10 ? `10 %, c’est le dixième : ${n} ÷ 10 = ${n / 10}.` : `10 % de ${n} = ${n / 10}, donc 20 % = 2 × ${n / 10} = ${n / 5}.`); },
      () => { const p = pick([[50, '1/2', 'la moitié'], [25, '1/4', 'le quart'], [10, '1/10', 'le dixième'], [75, '3/4', 'les trois quarts']]); return Q(`${p[0]} %, c’est…`, p[2], ['la moitié', 'le quart', 'le dixième', 'les trois quarts', 'le double'].filter(x => x !== p[2]).slice(0, 3), `${p[0]} % = ${p[0]}/100 = ${p[1]} : c’est ${p[2]}.`); },
      () => { const n = pick([20, 40, 60, 80, 100, 120, 200]); return N(`Un article coûte ${n} €. Il est soldé à −50 %. Quel est son nouveau prix ?`, n / 2, `50 %, c’est la moitié : on enlève ${n / 2} €, il reste ${n} − ${n / 2} = ${n / 2} €.`, { u: '€' }); },
      () => { const u = ri(2, 6), a = ri(2, 5), b = ri(6, 10); return N(`${a} baguettes coûtent ${F(r(u * a / 2))} €. Combien coûtent ${b} baguettes ?`, r(u * b / 2), `1 baguette coûte ${F(r(u * a / 2))} ÷ ${a} = ${F(r(u / 2))} €, donc ${b} baguettes coûtent ${b} × ${F(r(u / 2))} = ${F(r(u * b / 2))} €.`, { u: '€' }); },
    ] },
    { id: 'odg', nom: 'Ordres de grandeur', ico: '🔭', g: [
      () => { const a = ri(21, 89) * 10 + ri(1, 9), b = ri(11, 49) * 10 + ri(1, 9), v = a + b; const o = Math.round(v / 100) * 100; return Q(`Quel est l’ordre de grandeur de ${a} + ${b} ?`, F(o), [F(o * 10), F(o / 10 > 10 ? o / 10 : o + 300), F(o + 200)], `${a} ≈ ${Math.round(a / 100) * 100} et ${b} ≈ ${Math.round(b / 100) * 100} : environ ${F(Math.round(a / 100) * 100 + Math.round(b / 100) * 100)}.`); },
      () => { let a = ri(19, 61), b = ri(19, 41); if (a % 10 === 0) a++; if (b % 10 === 0) b--; const A = Math.round(a / 10) * 10, B = Math.round(b / 10) * 10; return Q(`Quel est l’ordre de grandeur de ${a} × ${b} ?`, F(A * B), [F(A * B * 10), F(A * B / 10), F(A + B)], `${a} ≈ ${A} et ${b} ≈ ${B} : ${A} × ${B} = ${F(A * B)}.`); },
      () => { const a = r(ri(195, 405) / 100), b = ri(3, 9); return Q(`${F(a)} × ${b} est proche de…`, F(Math.round(a) * b), [F(Math.round(a) * b * 10), F(Math.round(a) * b / 10), F(Math.round(a) + b)], `${F(a)} ≈ ${Math.round(a)} : ${Math.round(a)} × ${b} = ${Math.round(a) * b}.`); },
    ] },
    { id: 'fois', nom: '« Fois plus », « fois moins »', ico: '🔁', g: [
      () => { const k = ri(3, 6), b = ri(4, 12); return N(`Léa a ${b} cartes. Tom en a ${k} fois plus. Combien Tom a-t-il de cartes ?`, k * b, `« ${k} fois plus » : on multiplie. ${b} × ${k} = ${k * b}.`); },
      () => { const k = ri(3, 6), b = ri(4, 12); return N(`Un vélo coûte ${F(k * b * 10)} €. Un casque coûte ${k} fois moins cher. Quel est le prix du casque ?`, b * 10, `« ${k} fois moins » : on divise. ${F(k * b * 10)} ÷ ${k} = ${b * 10} €.`, { u: '€' }); },
      () => { const k = ri(2, 6), b = ri(4, 12); return N(`Tom a ${k * b} billes. C’est ${k} fois plus que Zoé. Combien Zoé a-t-elle de billes ?`, b, `Attention au piège : c’est Tom qui en a le plus. Zoé en a ${k} fois moins : ${k * b} ÷ ${k} = ${b}.`); },
      () => { const q = pick([['Le tiers', 3], ['Le quart', 4], ['La moitié', 2], ['Le cinquième', 5]]), b = ri(4, 15); return N(`${q[0]} de ${q[1] * b}`, b, `On divise par ${q[1]} : ${q[1] * b} ÷ ${q[1]} = ${b}.`); },
      () => { const k = ri(3, 9), b = ri(3, 9); return N(`Par combien faut-il multiplier ${b} pour obtenir ${k * b} ?`, k, `${b} × ${k} = ${k * b}.`); },
    ] },
    { id: 'horloge', nom: 'Lire l’heure', ico: '🕒', g: [
      () => { const h = ri(1, 11), m = 5 * ri(0, 11); return N('C’est le matin. Quelle heure est-il ?', h * 60 + m, `La petite aiguille indique les heures : ${m === 0 ? `elle est sur le ${h}` : `elle a dépassé le ${h}`}. La grande aiguille est sur le ${m / 5 || 12} : ${m / 5 ? `${m / 5} × 5 = ${m}` : 0} min.`, { t: 'heure', fig: horloge(h, m) }); },
      () => { const h = ri(1, 9), m = 5 * ri(0, 11); return N('C’est l’après-midi ou le soir. Quelle heure est-il ? <span class="small">(entre 13 h et 24 h)</span>', (h + 12) * 60 + m, `Sur le cadran, on lit ${h} h ${deux(m)}. L’après-midi, on ajoute 12 heures : ${h} + 12 = ${h + 12}, donc ${h + 12} h ${deux(m)}.`, { t: 'heure', fig: horloge(h, m) }); },
      () => { const q = pick([['Combien y a-t-il de jours dans une année non bissextile ?', 365, 'Une année a 365 jours, et 366 jours si elle est bissextile.'], ['Combien y a-t-il de jours dans une année bissextile ?', 366, 'Le mois de février a alors 29 jours : 365 + 1 = 366.'], ['Combien y a-t-il d’années dans un siècle ?', 100, '1 siècle = 100 ans.'], ['Combien y a-t-il d’années dans un millénaire ?', 1000, '1 millénaire = 1 000 ans.'], ['Combien y a-t-il de siècles dans un millénaire ?', 10, '1 000 ÷ 100 = 10.'], ['Combien y a-t-il d’heures dans un jour ?', 24, '1 jour = 24 heures.'], ['Combien y a-t-il de secondes dans une minute ?', 60, '1 min = 60 s.'], ['Combien y a-t-il de secondes dans une heure ?', 3600, '1 h = 60 min et 1 min = 60 s : 60 × 60 = 3 600.'], ['Combien y a-t-il d’heures dans deux jours ?', 48, '2 × 24 = 48.']]); return N(q[0], q[1], q[2]); },
    ] },
    { id: 'aires', nom: 'Aires', ico: '🟩', g: [
      () => { const L = ri(4, 7), l = ri(3, 4), a = ri(1, 3), b = ri(1, 2), c = 26; let g = ''; for (let i = 0; i < L; i++) for (let j = 0; j < l; j++) if (!(i >= L - a && j < b)) g += `<rect x="${5 + i * c}" y="${5 + j * c}" width="${c}" height="${c}" fill="#8fc7a4" stroke="#1b2233"/>`; return N('Chaque carreau a pour aire 1 cm². Quelle est l’aire de la figure verte ?', L * l - a * b, `On compte les carreaux : un rectangle de ${L} × ${l} = ${L * l} carreaux, moins le coin de ${a} × ${b} = ${a * b}. ${L * l} − ${a * b} = ${L * l - a * b} cm².`, { u: 'cm²', fig: `<svg viewBox="0 0 ${L * c + 10} ${l * c + 10}" width="${L * c + 10}" role="img" aria-label="Figure sur quadrillage">${g}</svg>` }); },
      () => { const q = pick([['m²', 'dm²', 'm', 'dm'], ['dm²', 'cm²', 'dm', 'cm'], ['cm²', 'mm²', 'cm', 'mm']]), n = pick([1, 2, 3, 5]); return N(`${n} ${q[0]} = ? ${q[1]}`, 100 * n, `1 ${q[2]} = 10 ${q[3]}, donc un carré de 1 ${q[2]} de côté contient 10 × 10 = 100 carrés de 1 ${q[3]} de côté : 1 ${q[0]} = 100 ${q[1]}${n > 1 ? `, et ${n} × 100 = ${100 * n}` : ''}.`, { u: q[1] }); },
      () => { const q = pick([['cm²', 'dm²'], ['dm²', 'm²']]), n = pick([1, 5, 20, 50, 300]); return N(`${n} ${q[0]} = ? ${q[1]}`, r(n / 100), `100 ${q[0]} = 1 ${q[1]} : on divise par 100, ${n} ÷ 100 = ${F(r(n / 100))}.`, { u: q[1] }); },
      () => { const c = ri(2, 12); return N(`Aire d’un carré de côté ${c} cm`, c * c, `Aire = côté × côté = ${c} × ${c} = ${c * c} cm². (4 × ${c} = ${4 * c} cm, c’est le périmètre.)`, { u: 'cm²' }); },
      () => { const c = ri(2, 9), l = ri(2, 9); return N(`Un rectangle a une aire de ${c * l} cm² et une largeur de ${Math.min(c, l)} cm. Quelle est sa longueur ?`, Math.max(c, l), `Longueur = aire ÷ largeur = ${c * l} ÷ ${Math.min(c, l)} = ${Math.max(c, l)} cm.`, { u: 'cm' }); },
    ] },
    { id: 'figures', nom: 'Figures, codages et angles', ico: '🔺', g: [
      () => { const q = pick([['isocèle', T3([[20, 120], [140, 120], [80, 15]], [0, 1, 1]), 'Deux côtés portent le même codage : ils ont la même longueur.'], ['équilatéral', T3([[20, 119], [140, 119], [80, 15]], [1, 1, 1]), 'Les trois côtés portent le même codage : ils ont la même longueur.'], ['rectangle', T3([[20, 120], [160, 120], [20, 30]], [0, 0, 0], 1), 'Le petit carré code un angle droit.'], ['rectangle isocèle', T3([[30, 120], [130, 120], [30, 20]], [1, 0, 1], 1), 'Il a un angle droit et deux côtés de même longueur.']]); return Q('Observe les codages. Quel est le nom le plus précis de ce triangle ?', q[0], ['isocèle', 'équilatéral', 'rectangle', 'rectangle isocèle'].filter(x => x !== q[0]), q[2], { fig: q[1] }); },
      () => { const q = pick([['carré', [[30, 15], [130, 15], [130, 115], [30, 115]], 1, 1, 'Il a quatre angles droits et quatre côtés de même longueur.'], ['rectangle', [[15, 25], [165, 25], [165, 110], [15, 110]], 1, 0, 'Il a quatre angles droits, mais ses côtés ne sont pas tous de même longueur.'], ['losange', [[90, 5], [165, 62], [90, 119], [15, 62]], 0, 1, 'Il a quatre côtés de même longueur, mais aucun angle droit n’est codé.']]); return Q('Observe les codages. Quel est le nom le plus précis de ce quadrilatère ?', q[0], ['carré', 'rectangle', 'losange', 'triangle'].filter(x => x !== q[0]), q[4], { fig: Q4(q[1], q[2], q[3]) }); },
      () => { const q = pick([['un carré', 4, '2 médianes et 2 diagonales'.replace('médianes', 'droites qui passent par les milieux des côtés opposés')], ['un rectangle qui n’est pas un carré', 2, 'les 2 droites qui passent par les milieux des côtés opposés. Les diagonales n’en sont pas : en pliant, les bords ne se superposent pas'], ['un losange qui n’est pas un carré', 2, 'ses 2 diagonales'], ['un triangle équilatéral', 3, 'un par sommet'], ['un triangle isocèle qui n’est pas équilatéral', 1, 'il passe par le sommet principal et par le milieu de la base']]); return N(`Combien d’axes de symétrie possède ${q[0]} ?`, q[1], `${q[1] > 1 ? 'Ses axes' : 'Son axe'} : ${q[2]}.`); },
      () => { const a = pick([90, 180, ri(5, 88), ri(5, 88), ri(92, 175), ri(92, 175)]), n = a === 90 ? 'droit' : a === 180 ? 'plat' : a < 90 ? 'aigu' : 'obtus'; return Q(`Un angle de ${a}° est un angle…`, n, ['aigu', 'droit', 'obtus', 'plat'].filter(x => x !== n), 'Aigu : entre 0° et 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.'); },
    ] },
    { id: 'solides', nom: 'Reconnaître les solides', ico: '🧊', g: [
      () => { const k = pick(Object.keys(SOL)); return Q('Quel est ce solide ?', k, shuffle(Object.keys(SOL).filter(x => x !== k && !(k === 'cube' && x === 'pavé droit'))).slice(0, 3), SOL[k][1], { fig: SOL[k][0] }); },
      () => { const q = pick([['faces', 'un cube', 6, '6 faces carrées.'], ['faces', 'un pavé droit', 6, '3 paires de faces opposées : 3 × 2 = 6.'], ['sommets', 'un cube', 8, '4 sommets en haut et 4 en bas.'], ['arêtes', 'un pavé droit', 12, '4 en haut, 4 en bas et 4 verticales : 4 × 3 = 12.'], ['faces', 'une pyramide à base carrée', 5, 'La base et 4 faces triangulaires : 1 + 4 = 5.'], ['sommets', 'une pyramide à base carrée', 5, '4 sommets pour la base et le sommet principal : 4 + 1 = 5.'], ['faces', 'un prisme droit à base triangulaire', 5, '2 bases et 3 faces latérales : 2 + 3 = 5.']]); return N(`Combien de ${q[0]} possède ${q[1]} ?`, q[2], q[3]); },
    ] },
    { id: 'donnees', nom: 'Lire un tableau, un diagramme', ico: '📊', g: [
      () => { const D = donnees(), i = ri(0, 3); return N(`Combien d’élèves ont choisi ${D.s[i]} ?`, D.v[i], `On lit la hauteur de la barre « ${D.s[i]} » sur l’axe gradué de ${D.p} en ${D.p} : ${D.v[i]} élèves.`, { fig: barres(D) }); },
      () => { const D = donnees(), i = ri(0, 3), j = (i + ri(1, 3)) % 4, a = D.v[i] > D.v[j] ? i : j, b = a === i ? j : i; return N(`Combien d’élèves de plus ont choisi ${D.s[a]} plutôt que ${D.s[b]} ?`, D.v[a] - D.v[b], `${D.s[a]} : ${D.v[a]} ; ${D.s[b]} : ${D.v[b]}. ${D.v[a]} − ${D.v[b]} = ${D.v[a] - D.v[b]}.`, { fig: barres(D) }); },
      () => { const D = donnees(), t = D.v.reduce((x, y) => x + y, 0); return N('Combien d’élèves ont répondu en tout ?', t, `On ajoute : ${D.v.join(' + ')} = ${t}.`, { fig: `<table class="au-tab"><tr><th>Sport</th>${D.s.map(x => `<td>${x.replace(/^(le |la |l’)/, '')}</td>`).join('')}</tr><tr><th>Élèves</th>${D.v.map(x => `<td>${x}</td>`).join('')}</tr></table>` }); },
      () => { const q = pick([[180, 'la moitié', 2], [90, 'le quart', 4], [120, 'le tiers', 3]]), n = 12 * ri(2, 10), a = q[0] * Math.PI / 180, x = 70 + 60 * Math.sin(a), y = 70 - 60 * Math.cos(a); return N(`${n} élèves ont répondu à une enquête. La partie foncée du diagramme représente ${q[0] === 120 ? 'un tiers' : q[0] === 90 ? 'un angle de 90°' : 'un demi-disque'} : ce sont les externes. Combien y en a-t-il ?`, n / q[2], `La partie foncée est ${q[1]} du disque : ${n} ÷ ${q[2]} = ${n / q[2]} élèves.`, { fig: `<svg viewBox="0 0 140 140" width="140" role="img" aria-label="Diagramme circulaire"><circle cx="70" cy="70" r="60" fill="#e8edf5" stroke="#1b2233" stroke-width="2"/><path d="M70 70V10A60 60 0 ${q[0] > 180 ? 1 : 0} 1 ${x} ${y}Z" fill="#3f6fb5" stroke="#1b2233" stroke-width="2"/></svg>` }); },
    ] },
  ];
  // les familles suivent les domaines du programme de 6e
  const FAMILLES = [['Calcul mental', ['complements', 'presque', 'double', 'tables', 'astuces', 'manquant', 'odg']], ['Nombres entiers et décimaux', ['numeration', 'x10', 'comparer', 'graduee', 'decimaux', 'division']], ['Fractions', ['fractions', 'fracdec']], ['Proportionnalité et problèmes', ['fois', 'pourcent', 'problemes']], ['Grandeurs et mesures', ['horloge', 'durees', 'mesures', 'aires']], ['Géométrie', ['figures', 'solides']], ['Données', ['donnees']]];
  const TH = Object.fromEntries(THEMES.map(t => [t.id, t]));

  // ---------- stockage local
  const ST = { lire() { try { return JSON.parse(localStorage.getItem('auto6e') || '{}'); } catch (e) { return {}; } }, ecrire(d) { try { localStorage.setItem('auto6e', JSON.stringify(d)); } catch (e) {} } };
  // les ceintures : +1 par bonne réponse, −1 par erreur (jamais sous 0)
  const CEINT = [[0, 'blanche', '#ffffff'], [4, 'jaune', '#f6d743'], [8, 'orange', '#f09433'], [14, 'verte', '#3f9d5a'], [22, 'bleue', '#2f62b8'], [32, 'noire', '#1b2233']];
  const points = (d, id) => { const v = (d.th || {})[id] || [0, 0]; return (d.pt || {})[id] ?? Math.max(0, v[0] - v[1]); };
  const ceinture = n => CEINT.filter(c => n >= c[0]).pop();
  function noter(id, ok) { const d = ST.lire(); d.pt = d.pt || {}; const av = points(d, id); d.pt[id] = Math.max(0, av + (ok ? 1 : -1)); if (P && ok && ceinture(d.pt[id])[0] > ceinture(av)[0]) P.gagne = [ceinture(d.pt[id])[1], TH[id].nom]; d.th = d.th || {}; const v = d.th[id] || [0, 0]; v[ok ? 0 : 1]++; d.th[id] = v; ST.ecrire(d); }
  // les thèmes ratés reviennent plus souvent
  function poidsTheme(id) { const v = ((ST.lire().th || {})[id]) || [0, 0]; return 1 + 2 * v[1] / (v[0] + v[1] + 1); }
  function tirerTheme(ids) { const P = ids.map(poidsTheme), t = P.reduce((s, x) => s + x, 0); let x = Math.random() * t; for (let i = 0; i < ids.length; i++) { x -= P[i]; if (x <= 0) return ids[i]; } return ids[0]; }
  // les grands nombres des énoncés et corrections sont écrits avec des espaces (3 960, 12 500…)
  const espaces = t => String(t).replace(/(^|[^\d,.])(\d{4,})(?![\d,.]\d)/g, (m, a, n) => a + F(+n));
  function generer(id) { for (let k = 0; k < 20; k++) { try { const q = pick(TH[id].g)(); if (q && (q.c || Number.isFinite(q.a))) return { ...q, e: espaces(q.e), x: espaces(q.x), th: id }; } catch (e) { console.warn(e); } } return null; }
  // générateur pseudo-aléatoire « graine » (même défi du jour pour toute la classe)
  function graine(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function avecGraine(seed, f) { const old = Math.random; Math.random = graine(seed); try { return f(); } finally { Math.random = old; } }

  // ---------- page d'accueil des automatismes
  let P = null, chrono = null;
  function stop() { clearInterval(chrono); chrono = null; const b = document.getElementById('au-temps'); if (b) { const w = getComputedStyle(b).width; b.style.transition = 'none'; b.style.width = w; } }
  function page() {
    stop(); document.title = 'Automatismes – Maths 6e';
    const d = ST.lire(), th = d.th || {}, today = new Date().toISOString().slice(0, 10), dj = (d.jour || {})[today], choisis = d.v === 2 && d.sel ? d.sel : THEMES.map(x => x.id);
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Automatismes']])}
      <div class="ch-head"><span class="ch-ico au-ico" aria-hidden="true">⚡</span><h1>Automatismes<br><span class="sous">Des questions flash pour devenir rapide et sûr de toi</span></h1></div>
      <div class="au-modes">
        <button class="au-mode au-course" data-m="course"><span class="au-m-ico">🏃</span><b>Course aux nombres</b><span>10 questions variées, chacune avec un temps limité. En cas d’erreur, la correction s’affiche tout de suite.</span></button>
        <button class="au-mode au-jour" data-m="jour"><span class="au-m-ico">📅</span><b>Le défi du jour</b><span>${dj ? `Fait aujourd’hui : <b>${dj} / 10</b>. Reviens demain !` : 'Les mêmes 10 questions pour toute la classe aujourd’hui. Compare ton score !'}</span></button>
        <button class="au-mode au-libre" data-m="libre"><span class="au-m-ico">🎯</span><b>Entraînement par thème</b><span>Choisis tes thèmes ci-dessous : sans chrono, avec la correction expliquée après chaque question.</span></button>
      </div>
      <h2>Les thèmes</h2>
      <p class="note">Ouvre une partie et coche ce que tu veux travailler. Chaque bonne réponse te rapproche de la ceinture suivante : <b>blanche, jaune, orange, verte, bleue, noire</b>. Une erreur enlève un point.</p>
      <label class="au-tout"><input type="checkbox" id="au-tout"><b id="au-tout-t">Tout cocher</b><span id="au-nb"></span></label>
      ${FAMILLES.map(([nom, ids], f) => `<details class="au-fam" ${innerWidth > 720 ? 'open' : ''}><summary>${nom} <span>${ids.length} thème${ids.length > 1 ? 's' : ''}</span></summary><button class="btn ghost au-seul" data-f="${f}">🎯 S’entraîner sur cette partie</button>${ids.length > 1 ? `<label class="au-tout au-tf"><input type="checkbox" data-f="${f}"><span>Toute la partie</span></label>` : ''}<div class="au-themes">${ids.map(id => { const t = TH[id], n = points(d, id), c = ceinture(n), sv = CEINT[CEINT.indexOf(c) + 1], p = sv ? Math.round(100 * (n - c[0]) / (sv[0] - c[0])) : 100; return `<label class="au-th"><input type="checkbox" value="${id}" ${choisis.includes(id) ? 'checked' : ''}><span class="au-th-ico">${t.ico}</span><span class="au-th-t">${t.nom}<span class="au-ceint"><i class="au-c" style="background:${c[2]}"></i>ceinture ${c[1]}${sv ? ` · encore ${sv[0] - n}` : ' 🏆'}</span><span class="au-jauge"><i style="width:${p}%"></i></span></span></label>`; }).join('')}</div></details>`).join('')}
      <p><button class="lien" id="au-raz">Effacer mes résultats</button></p>
      <p class="note">Ces thèmes s’appuient sur la liste officielle des automatismes de 6e. Pour en faire encore plus (diaporamas, fiches, duels) : <a href="https://mathsmentales.net/automatismes-6e.html" target="_blank" rel="noopener">MathsMentales, automatismes de 6e</a>.</p>
      <p><a href="#/">← Retour au menu principal</a></p>`;
    const sel = () => [...$('#app').querySelectorAll('.au-th input:checked')].map(i => i.value);
    const save = () => { const d2 = ST.lire(); d2.sel = sel(); d2.v = 2; ST.ecrire(d2); };
    $('#app').querySelectorAll('.au-seul').forEach(b => b.onclick = () => { const ids = FAMILLES[+b.dataset.f][1]; $('#app').querySelectorAll('.au-th input').forEach(i => i.checked = ids.includes(i.value)); save(); lancer('libre', ids); });
    // cases « tout » : cochée = tout, tiret = une partie, vide = rien
    const cases = f => [...$('#app').querySelectorAll('.au-th input')].filter(i => f === null || FAMILLES[f][1].includes(i.value));
    const maj = () => {
      $('#app').querySelectorAll('.au-tout input').forEach(m => { const L = cases(m.dataset.f ? +m.dataset.f : null), n = L.filter(i => i.checked).length; m.checked = n === L.length; m.indeterminate = n > 0 && n < L.length; });
      const n = sel().length; $('#au-tout-t').textContent = n === THEMES.length ? 'Tout décocher' : 'Tout cocher'; $('#au-nb').textContent = `${n} thème${n > 1 ? 's' : ''} sur ${THEMES.length}`;
    };
    $('#app').querySelectorAll('.au-th input').forEach(i => i.onchange = () => { save(); maj(); });
    $('#app').querySelectorAll('.au-tout input').forEach(m => m.onchange = () => { cases(m.dataset.f ? +m.dataset.f : null).forEach(i => i.checked = m.checked); save(); maj(); });
    maj();
    $('#au-raz').onclick = () => { if (confirm('Effacer tes résultats des automatismes ?')) { ST.ecrire({}); page(); } };
    $('#app').querySelectorAll('.au-mode').forEach(b => b.onclick = () => {
      const ids = sel(); if (!ids.length && b.dataset.m !== 'jour') { alert('Coche au moins un thème !'); return; }
      if (b.dataset.m === 'jour') return lancer('jour', THEMES.map(t => t.id));
      lancer(b.dataset.m, ids);
    });
  }

  // ---------- une partie
  function lancer(mode, ids) {
    stop();
    let L;
    if (mode === 'jour') { const j = new Date(), s = j.getFullYear() * 10000 + (j.getMonth() + 1) * 100 + j.getDate(); L = avecGraine(s, () => shuffle(THEMES.map(t => t.id)).slice(0, 10).map(generer)); }
    else if (mode === 'course') { const vus = []; L = []; for (let i = 0; i < 10; i++) { let id = tirerTheme(ids); if (vus.slice(-2).includes(id) && ids.length > 2) id = tirerTheme(ids.filter(x => !vus.slice(-2).includes(x))); vus.push(id); L.push(generer(id)); } }
    else L = null; // libre : questions tirées au fil de l'eau
    P = { mode, ids, L, i: 0, res: [], serie: 0, max: mode === 'libre' ? Infinity : 10 };
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Automatismes', '#/automatismes'], [{ course: 'Course aux nombres', jour: 'Défi du jour', libre: 'Entraînement' }[mode]]])}
      <div class="au-jeu">
        <div class="au-haut"><span id="au-info"></span><span id="au-serie" class="au-serie"></span><button class="lien" id="au-stop">✖ ${mode === 'libre' ? 'Terminer' : 'Arrêter'}</button></div>
        <div class="au-points" id="au-points">${mode === 'libre' ? '' : Array.from({ length: 10 }, (_, k) => `<span data-k="${k}"></span>`).join('')}</div>
        ${mode === 'libre' ? '' : '<div class="tb-barre"><div id="au-temps"></div></div>'}
        <div class="au-carte" id="au-carte"></div>
      </div>`;
    $('#au-stop').onclick = () => fin(true);
    suivante();
  }
  function tempsPour(q) { return q.c ? 20 : /fig|svg/.test(q.fig || '') ? 35 : q.e.length > 90 ? 45 : 30; }
  function suivante() {
    stop();
    if (!P) return;
    if (P.i >= P.max) return fin();
    const q = P.L ? P.L[P.i] : generer(tirerTheme(P.ids));
    if (!q) { P.i++; return suivante(); }
    P.q = q; P.essai = 0; P.t0 = Date.now();
    const t = TH[q.th];
    $('#au-info').innerHTML = P.mode === 'libre' ? `${t.ico} ${t.nom} · question ${P.i + 1}` : `Question <b>${P.i + 1}</b> / 10 · ${t.ico} ${t.nom}`;
    $('#au-carte').innerHTML = `<div class="au-q">${q.e}</div>${q.fig ? `<div class="au-fig">${q.fig}</div>` : ''}
      ${q.c ? `<div class="au-choix">${q.c.map((c, k) => `<button data-k="${k}">${c}</button>`).join('')}</div>` : `<form class="au-form"><input id="au-rep" inputmode="${q.t ? 'text' : 'decimal'}" autocomplete="off" aria-label="Ta réponse" placeholder="${q.t === 'heure' ? '__ h __' : q.t === 'hm' ? '_ h __ min' : '?'}">${q.u ? `<span class="au-u">${q.u}</span>` : ''}<button class="btn">Valider</button></form><p class="small">${q.t === 'heure' ? 'Écris l’heure ainsi : 17 h 05 (ou 17h05).' : q.t === 'hm' ? 'Écris la durée ainsi : 1 h 30 min.' : 'Écris les nombres décimaux avec une virgule (exemple : 2,5).'}</p>`}
      <div class="au-retour" id="au-retour" aria-live="assertive"></div>`;
    if (q.c) $('#au-carte').querySelectorAll('.au-choix button').forEach(b => b.onclick = () => repondre(q.c[+b.dataset.k], b));
    else { $('#au-carte').querySelector('form').onsubmit = e => { e.preventDefault(); const v = $('#au-rep').value.trim(); if (v) repondre(v); }; setTimeout(() => $('#au-rep') && $('#au-rep').focus(), 30); }
    if (P.mode !== 'libre') {
      const T = tempsPour(q); let reste = T; const bar = $('#au-temps'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${T}s linear`; bar.style.width = '0%';
      chrono = setInterval(() => { reste--; if (reste <= 0) { stop(); repondre(null); } }, 1000);
    }
  }
  // la réponse attendue, écrite comme l'élève doit l'écrire
  function affiche(q) {
    if (q.c) return q.a;
    if (q.t === 'heure') { const t = q.a % 1440; return `${Math.floor(t / 60)} h ${deux(t % 60)}`; }
    if (q.t === 'hm') return `${Math.floor(q.a / 60)} h ${q.a % 60} min`;
    return F(q.a) + (q.u ? ' ' + q.u : '');
  }
  // lit « 17 h 05 », « 17h », « 17:05 », « 1 h 30 min »… ; renvoie des minutes, ou NaN
  function lireHeure(v) { const m = String(v).trim().match(/^(\d{1,2})\s*(?:h|H|:)\s*(\d{1,2})?\s*(?:min|mn)?\.?$/); return m ? +m[1] * 60 + (m[2] ? +m[2] : 0) : NaN; }
  function juste(q, v) {
    if (q.c) return v === q.a;
    if (q.t === 'heure' || q.t === 'hm') { const x = lireHeure(v); if (isNaN(x)) return null; return q.t === 'heure' ? x % 1440 === q.a % 1440 : x === q.a; }
    const x = U.parseNum(String(v).replace(/\s*(mm²|cm²|dm²|m²|cm|mm|km|dm|m|kg|g|mg|cl|ml|dl|l|min|s|h|€|%|ans?)\.?\s*$/i, '').trim());
    if (isNaN(x)) return null;
    return q.verif ? q.verif(x) : Math.abs(x - q.a) < 1e-9;
  }
  // analyse de l'erreur la plus probable, pour une correction ciblée
  function diag(q, v) {
    if (q.c || v === null) return '';
    const x = U.parseNum(String(v).replace(/[a-zA-Zé€²%]+$/g, '').trim()), rr = q.a; if (isNaN(x) || typeof rr !== 'number' || rr === 0) return '';
    for (const k of [10, 100, 1000]) {
      if (Math.abs(x - rr * k) < 1e-9 * k * Math.abs(rr) + 1e-9) return `Ta réponse est ${F(k)} fois trop grande : vérifie la place de la virgule (ou le nombre de zéros).`;
      if (Math.abs(x * k - rr) < 1e-9 * k * Math.abs(rr) + 1e-9) return `Ta réponse est ${F(k)} fois trop petite : vérifie la place de la virgule (ou le nombre de zéros).`;
    }
    const sx = String(U.clean(x)).replace('.', ''), sr = String(U.clean(rr)).replace('.', '');
    if (sx !== sr && sx.length === sr.length && sx.split('').sort().join('') === sr.split('').sort().join('')) return 'Tu as les bons chiffres, mais pas dans le bon ordre : attention au rang de chaque chiffre.';
    if (Number.isInteger(rr) && Number.isInteger(x)) { const d = Math.abs(x - rr), p = Math.round(Math.log10(d)); if (d >= 10 && Math.pow(10, p) === d) return `Un seul chiffre est faux (celui des ${['unités', 'dizaines', 'centaines', 'milliers'][p] || 'grands rangs'}) : vérifie la retenue.`; if (d === 1) return 'Tu es tout près : une petite erreur de calcul (un de trop ou un de moins).'; }
    if (q.th === 'tables' || q.th === 'astuces') return '';
    if (x > 3 * rr || x < rr / 3) return 'Ta réponse est très loin du résultat : un ordre de grandeur t’aurait aidé à le voir.';
    return '';
  }
  function corrige(q, v, ok) {
    const bonne = affiche(q), d = ok || q.t ? '' : diag(q, v);
    return `${ok ? `<span class="ok">✅ ${U.pick(['Bravo !', 'Exact !', 'Parfait !', 'Bien joué !'])}</span>` : `<span class="ko">${v === null ? '⏰ Temps écoulé !' : '❌ Ce n’est pas ça.'}</span>`}
      <div class="au-expl">${ok ? '' : `<div class="au-rep">La bonne réponse est <b>${bonne}</b>${v === null ? '' : ` (tu as répondu ${q.c ? v : esc(v)})`}.</div>`}${d ? `<div class="au-diag">🔎 ${d}</div>` : ''}<div><b>💡 Méthode :</b> ${q.x}</div></div>`;
  }
  function repondre(v, bouton) {
    if (!P || !P.q) return;
    const q = P.q, ok = v === null ? false : juste(q, v);
    if (ok === null) { $('#au-retour').innerHTML = `<span class="ko">${q.t === 'heure' ? 'Écris l’heure ainsi : 17 h 05.' : q.t === 'hm' ? 'Écris la durée ainsi : 1 h 30 min.' : 'Écris un nombre (avec une virgule pour les décimaux).'}</span>`; return; }
    stop(); P.q = null;
    noter(q.th, ok);
    P.res.push({ q, v, ok }); P.serie = ok ? P.serie + 1 : 0; serieAff();
    const pt = $('#au-points').querySelector(`[data-k="${P.i}"]`); if (pt) pt.className = ok ? 'ok' : 'ko';
    $('#au-carte').querySelectorAll('button, input').forEach(b => b.disabled = true);
    if (bouton) bouton.classList.add(ok ? 'choisi-ok' : 'choisi-ko');
    if (q.c && !ok) $('#au-carte').querySelectorAll('.au-choix button').forEach(b => { if (q.c[+b.dataset.k] === q.a) b.classList.add('choisi-ok'); });
    // bonne réponse en course : on enchaîne vite ; sinon (ou en entraînement) : correction tout de suite, et l'élève passe quand il a lu
    if (ok && P.mode !== 'libre') { $('#au-retour').innerHTML = corrige(q, v, true).replace(/<div class="au-expl">[\s\S]*$/, ''); setTimeout(() => { if (P && document.getElementById('au-retour')) { P.i++; suivante(); } }, 700); return; }
    $('#au-retour').innerHTML = corrige(q, v, ok) + `<button class="btn" id="au-suiv">${P.i + 1 >= P.max ? 'Voir mon résultat →' : 'Question suivante →'}</button>`;
    $('#au-suiv').onclick = () => { P.i++; suivante(); }; $('#au-suiv').focus();
  }
  function serieAff() { const s = $('#au-serie'); if (s) s.innerHTML = P.gagne && P.gagne[2] !== 1 ? (P.gagne[2] = 1, `🥋 Ceinture ${P.gagne[0]} !`) : P.serie >= 3 ? `🔥 ${P.serie} d’affilée` : ''; }
  function fin(arret) {
    stop(); if (!P) return; const p = P; P = null;
    const ok = p.res.filter(x => x.ok).length, n = p.res.length;
    if (p.mode === 'jour' && !arret) { const d = ST.lire(); d.jour = d.jour || {}; const k = new Date().toISOString().slice(0, 10); d.jour[k] = Math.max(d.jour[k] || 0, ok); ST.ecrire(d); }
    if (p.mode === 'course' && !arret) { const d = ST.lire(); d.record = Math.max(d.record || 0, ok); ST.ecrire(d); }
    const rec = ST.lire().record || 0;
    const msg = !n ? 'Tu n’as répondu à aucune question.' : ok === n ? '🏆 Parfait ! Sans faute !' : ok / n >= 0.7 ? '👍 Très bien ! Regarde la correction de tes erreurs.' : ok / n >= 0.4 ? '💪 C’est un bon début. Lis bien les corrections, puis rejoue.' : '🌱 Pas facile ! Entraîne-toi par thème, avec la correction après chaque question.';
    const faibles = [...new Set(p.res.filter(x => !x.ok).map(x => x.q.th))];
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Automatismes', '#/automatismes'], ['Résultat']])}
      <div class="au-fin"><h1>${p.mode === 'jour' ? '📅 Défi du jour' : p.mode === 'course' ? '🏃 Course aux nombres' : '🎯 Entraînement'} : <span class="score">${ok} / ${n}</span></h1>
      <p class="big">${msg}${p.mode === 'course' ? ` <span class="small">(record : ${rec} / 10)</span>` : ''}</p>${p.gagne ? `<p class="big">🥋 Tu as gagné la <b>ceinture ${p.gagne[0]}</b> du thème « ${p.gagne[1]} ».</p>` : ''}
      ${n ? `<h2>La correction</h2><ol class="au-corr">${p.res.map(x => `<li class="${x.ok ? 'ok' : 'ko'}"><div class="au-c-q">${x.ok ? '✅' : '❌'} ${x.q.e}</div>${x.q.fig ? `<div class="au-fig petit">${x.q.fig}</div>` : ''}<div>Réponse attendue : <b>${affiche(x.q)}</b>${x.ok ? '' : ` · ta réponse : ${x.v === null ? '<i>temps écoulé</i>' : x.q.c ? x.v : esc(x.v)}`}</div><div class="au-expl">${!x.ok && !x.q.t && diag(x.q, x.v) ? `<div class="au-diag">🔎 ${diag(x.q, x.v)}</div>` : ''}<b>💡 Méthode :</b> ${x.q.x}</div></li>`).join('')}</ol>` : ''}
      <p class="tb-boutons"><button class="btn" id="au-rejouer">🔁 ${p.mode === 'jour' ? 'Refaire le défi' : 'Rejouer'}</button>${faibles.length ? ` <button class="btn" id="au-faibles">🎯 M’entraîner sur mes erreurs</button>` : ''} <button class="btn ghost" id="au-menu">Changer de jeu</button></p></div>`;
    $('#au-rejouer').onclick = () => lancer(p.mode, p.ids);
    if ($('#au-faibles')) $('#au-faibles').onclick = () => lancer('libre', faibles);
    $('#au-menu').onclick = () => page();
    window.scrollTo(0, 0);
  }
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  return { page, stop, THEMES, TH, generer, juste: (q, v) => juste(q, v), affiche, _lancer: lancer };
})();
