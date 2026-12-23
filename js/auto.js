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
  // axe gradué : n intervalles, étiquettes, un ou plusieurs points
  function axe(n, et, pts) {
    const W = 340, X = i => 32 + i * (W - 70) / n; let g = `<svg viewBox="0 0 ${W} 66" width="${W}" role="img" aria-label="Demi-droite graduée"><line x1="8" y1="34" x2="${W - 4}" y2="34" ${TR}/><path d="M${W - 12} 29l9 5l-9 5" fill="none" ${TR}/>`;
    for (let i = 0; i <= n; i++) { const t = et(i), b = t !== ''; g += `<line x1="${X(i)}" y1="${b ? 26 : 29}" x2="${X(i)}" y2="${b ? 42 : 39}" stroke="#1b2233" stroke-width="${b ? 2.5 : 1.3}"/>${b ? `<text x="${X(i)}" y="58" text-anchor="middle" font-size="14" fill="#1b2233">${t}</text>` : ''}`; }
    [].concat(pts).forEach((k, i) => { g += `<path d="M${X(k) - 5} 29l10 10m0 -10l-10 10" stroke="#b8323a" stroke-width="3"/><text x="${X(k)}" y="18" text-anchor="middle" font-size="16" font-weight="700" fill="#b8323a">${'ABC'[i]}</text>`; });
    return g + '</svg>';
  }
  function courbe(T, H) {
    const X = i => 50 + i * 62, Y = v => 150 - v * 11; let g = '<svg viewBox="0 0 330 184" width="330" role="img" aria-label="Courbe de température"><text x="4" y="14" font-size="12" fill="#1b2233">Température (°C)</text>';
    for (let k = 0; k <= 11; k++) g += `<line x1="40" y1="${Y(k)}" x2="320" y2="${Y(k)}" stroke="${k ? '#c6cedb' : '#1b2233'}" stroke-width="${k ? 1 : 2}"/>${k % 2 ? '' : `<text x="34" y="${Y(k) + 4}" text-anchor="end" font-size="12" fill="#1b2233">${2 * k}</text>`}`;
    H.forEach((h, i) => { g += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(11)}" stroke="#c6cedb"/><text x="${X(i)}" y="168" text-anchor="middle" font-size="12.5" fill="#1b2233">${h} h</text>`; });
    return g + `<polyline points="${T.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="#b8323a" stroke-width="3"/>${T.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4.5" fill="#b8323a"/>`).join('')}</svg>`;
  }
  // empilement de cubes : H[rang][colonne] = hauteur ; rang 0 devant
  function cubes(H) {
    const a = 24, dx = 12, dy = 8, R = H.length, C = H[0].length, M = Math.max(...H.flat()), w = C * a + R * dx + 12, h = M * a + R * dy + 12; let g = '';
    for (let i = R - 1; i >= 0; i--) for (let j = 0; j < C; j++) for (let k = 0; k < H[i][j]; k++) { const x = 6 + j * a + i * dx, y = h - 6 - (k + 1) * a - i * dy; g += `<path d="M${x + a} ${y}l${dx} ${-dy}v${a}l${-dx} ${dy}z" fill="#8aa9d8"/><path d="M${x} ${y}l${dx} ${-dy}h${a}l${-dx} ${dy}z" fill="#f3f7fd"/><path d="M${x} ${y}h${a}v${a}h${-a}z" fill="#c4d6f2"/>`; }
    return `<svg viewBox="0 0 ${w} ${h}" width="${Math.round(w * 1.25)}" role="img" aria-label="Empilement de cubes"><g stroke="#1b2233" stroke-width="1.5" stroke-linejoin="round">${g}</g></svg>`;
  }
  function allumettes() { let g = '', x = 8; for (const n of [1, 2, 3]) { for (let i = 0; i <= n; i++) g += `<line x1="${x + i * 34}" y1="10" x2="${x + i * 34}" y2="42"/>`; for (let i = 0; i < n; i++) g += `<line x1="${x + i * 34 + 2}" y1="8" x2="${x + i * 34 + 32}" y2="8"/><line x1="${x + i * 34 + 2}" y1="44" x2="${x + i * 34 + 32}" y2="44"/>`; x += n * 34 + 32; } return `<svg viewBox="0 0 290 52" width="290" role="img" aria-label="1, 2 puis 3 carrés en allumettes"><g stroke="#8a5a1f" stroke-width="4" stroke-linecap="round">${g}</g></svg>`; }
  function jetons() { let g = '', x = 12; for (const n of [1, 2, 3]) { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) g += `<circle cx="${x + i * 20}" cy="${60 - j * 20}" r="8" fill="#5b8fd6" stroke="#1b2233" stroke-width="1.5"/>`; x += n * 20 + 34; } return `<svg viewBox="0 0 220 72" width="220" role="img" aria-label="1, 4 puis 9 jetons">${g}</svg>`; }
  const robot = i => `<svg viewBox="0 0 150 150" width="150" role="img" aria-label="Robot et points cardinaux"><circle cx="75" cy="75" r="46" fill="#f3f7fd" stroke="#1b2233" stroke-width="2"/><g font-size="15" font-weight="700" fill="#1b2233" text-anchor="middle"><text x="75" y="22">N</text><text x="138" y="80">E</text><text x="75" y="142">S</text><text x="12" y="80">O</text></g><path d="M75 38L92 92L75 80L58 92z" fill="#b8323a" stroke="#1b2233" stroke-width="2" transform="rotate(${i * 90} 75 75)"/></svg>`;
  function grille(x0, y0, T) { const c = 34, X = i => 16 + i * c, Y = j => 16 + (4 - j) * c; let g = ''; for (let i = 0; i <= 5; i++) g += `<line x1="${X(i)}" y1="${Y(4)}" x2="${X(i)}" y2="${Y(0)}" stroke="#b9c3d3"/>`; for (let j = 0; j <= 4; j++) g += `<line x1="${X(0)}" y1="${Y(j)}" x2="${X(5)}" y2="${Y(j)}" stroke="#b9c3d3"/>`; T.forEach((p, i) => { g += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="#1b2233"/><text x="${X(p[0]) + 8}" y="${Y(p[1]) - 6}" font-size="15" font-weight="700" fill="#1b2233">${'ABCD'[i]}</text>`; }); return `<svg viewBox="0 0 210 170" width="230" role="img" aria-label="Quadrillage">${g}<rect x="${X(x0) - 9}" y="${Y(y0) - 9}" width="18" height="18" rx="4" fill="#b8323a"/><text x="${X(x0)}" y="${Y(y0) + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">R</text></svg>`; }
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
      () => { const a = ri(12, 188); const b = a % 10 ? a : a + 3, h = Math.ceil(b / 10) * 10; return N(`${b} + … = ${h}`, h - b, `Pour aller à la dizaine suivante, on regarde les unités : ${b % 10} + ${h - b} = 10.`); },
      () => { const a = nonEntier(r(ri(11, 95) / 10)); return N(`${F(a)} + … = 10`, r(10 - a), `On complète à l’unité : ${F(a)} + ${F(r(Math.ceil(a) - a))} = ${Math.ceil(a)}${Math.ceil(a) < 10 ? `, puis ${Math.ceil(a)} + ${10 - Math.ceil(a)} = 10` : ''}. En tout : ${F(r(10 - a))}.`); },
    ] },
    { id: 'presque', nom: 'Ajouter ou soustraire 9, 19, 99…', ico: '🎯', g: [
      () => { const k = pick([9, 19, 29, 99]), a = ri(23, 480); return N(`${F(a)} + ${k}`, a + k, `Ajouter ${k}, c’est ajouter ${k + 1} puis enlever 1 : ${F(a)} + ${k + 1} = ${F(a + k + 1)}, puis ${F(a + k + 1)} − 1 = ${F(a + k)}.`); },
      () => { const k = pick([9, 19, 99, 11, 21]), a = ri(120, 600); const p = k % 10 === 9; return N(`${F(a)} − ${k}`, a - k, p ? `Enlever ${k}, c’est enlever ${k + 1} puis rajouter 1 (on a enlevé 1 de trop) : ${F(a)} − ${k + 1} = ${F(a - k - 1)}, puis ${F(a - k - 1)} + 1 = ${F(a - k)}.` : `Enlever ${k}, c’est enlever ${k - 1} puis encore 1 : ${F(a)} − ${k - 1} = ${F(a - k + 1)}, puis ${F(a - k + 1)} − 1 = ${F(a - k)}.`); },
      () => { const k = pick([11, 21, 31, 101]), a = ri(24, 380); return N(`${a} + ${k}`, a + k, `Ajouter ${k}, c’est ajouter ${k - 1} puis 1 : ${a} + ${k - 1} = ${a + k - 1}, puis ${a + k}.`); },
      () => { const k = pick([98, 97, 198]), a = ri(210, 640); return N(`${a} − ${k}`, a - k, `Enlever ${k}, c’est enlever ${k + (100 - k % 100)} puis rajouter ${100 - k % 100} : ${a} − ${k + (100 - k % 100)} = ${a - k - (100 - k % 100)}, puis ${a - k}.`); },
      () => { const a = nonEntier(r(ri(12, 89) / 10)); return N(`${F(a)} + 0,9`, r(a + 0.9), `Ajouter 0,9, c’est ajouter 1 puis enlever 0,1 : ${F(r(a + 1))} − 0,1 = ${F(r(a + 0.9))}.`); },
    ] },
    { id: 'double', nom: 'Doubles et moitiés', ico: '✌️', g: [
      () => { const a = ri(13, 99); return N(`Le double de ${a}`, 2 * a, `Double de ${a} = ${a} + ${a} = ${2 * a}.`); },
      () => { const a = 2 * ri(12, 99); return N(`La moitié de ${a}`, a / 2, `${a} ÷ 2 = ${a / 2}.`); },
      () => { const a = 2 * ri(4, 49) + 1; return N(`La moitié de ${a}`, r(a / 2), `${a} = ${a - 1} + 1 ; la moitié de ${a - 1} est ${(a - 1) / 2} et la moitié de 1 est 0,5. Donc ${F(r(a / 2))}.`); },
      () => { const a = nonEntier(r(ri(11, 49) / 10)); return N(`Le double de ${F(a)}`, r(2 * a), `${F(a)} + ${F(a)} = ${F(r(2 * a))}.`); },
      () => { let k = ri(6, 49); if (k % 5 === 0) k++; const a = r(2 * k / 10); return N(`La moitié de ${F(a)}`, r(a / 2), `${F(a)} ÷ 2 = ${F(r(a / 2))}.`); },
      () => { const a = ri(11, 40); return N(`Le triple de ${a}`, 3 * a, `${a} × 3 = ${3 * a}.`); },
      () => { const a = ri(12, 45); return N(`Le quadruple de ${a}`, 4 * a, `Le quadruple, c’est 4 fois le nombre, donc le double du double : ${a} → ${2 * a} → ${4 * a}.`); },
      () => { const a = ri(13, 60); return N(`Le double d’un nombre est ${2 * a}. Quel est ce nombre ?`, a, `On cherche la moitié de ${2 * a} : ${2 * a} ÷ 2 = ${a}.`); },
    ] },
    { id: 'tables', nom: 'Tables de multiplication', ico: '✖️', g: [
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`${a} × ${b}`, a * b, Tables.astuce(a, b)); },
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`${a} × … = ${a * b}`, b, `Dans la table de ${a} : ${a} × ${b} = ${a * b}.`); },
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`${a * b} ÷ ${a}`, b, `${a} × ${b} = ${a * b}, donc ${a * b} ÷ ${a} = ${b}.`); },
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`Combien de fois ${a} dans ${a * b} ?`, b, `Car ${a} × ${b} = ${a * b}.`); },
      () => { const a = ri(4, 9), b = ri(4, 9), v = a * b; const F0 = shuffle([[a, b + 1], [a + 1, b], [a - 1, b], [a, b - 1], [a + 1, b + 1]]).filter(x => x[0] * x[1] !== v).slice(0, 3); return Q(`Quel produit est égal à ${v} ?`, `${a} × ${b}`, F0.map(x => `${x[0]} × ${x[1]}`), `${a} × ${b} = ${v}. Les autres : ${F0.map(x => `${x[0]} × ${x[1]} = ${x[0] * x[1]}`).join(' ; ')}.`); },
      () => { const a = ri(3, 9), b = pick([11, 12, 15]); return N(`${a} × ${b}`, a * b, `On décompose : ${a} × 10 + ${a} × ${b - 10} = ${a * 10} + ${a * (b - 10)} = ${a * b}.`); },
    ] },
    { id: 'x10', nom: 'Multiplier, diviser par 10, 100, 1 000', ico: '🔟', g: [
      () => { const a = r(ri(11, 999) / pick([1, 10, 100])), k = pick([10, 100, 1000]); return N(`${F(a)} × ${F(k)}`, r(a * k), `Multiplier par ${F(k)} : chaque chiffre prend une valeur ${F(k)} fois plus grande ; la virgule se décale de ${String(k).length - 1} rang${k > 10 ? 's' : ''} vers la droite.`); },
      () => { const a = ri(11, 9999), k = pick([10, 100, 1000]); return N(`${F(a)} ÷ ${F(k)}`, r(a / k), `Diviser par ${F(k)} : la virgule se décale de ${String(k).length - 1} rang${k > 10 ? 's' : ''} vers la gauche.`); },
      () => { const a = r(ri(11, 999) / 10), k = pick([0.1, 0.01]); return N(`${F(a)} × ${F(k)}`, r(a * k), `Multiplier par ${F(k)}, c’est diviser par ${k === 0.1 ? 10 : 100}.`); },
      () => { const a = r(ri(2, 99) / 10), k = pick([10, 100]); return N(`${F(a)} × … = ${F(r(a * k))}`, k, `Le nombre est devenu ${F(k)} fois plus grand.`); },
      () => { const a = ri(3, 12), k = pick([20, 30, 40, 50, 60]); return N(`${a} × ${k}`, a * k, `${a} × ${k / 10} = ${a * k / 10}, puis × 10 : ${a * k}.`); },
      () => { const a = ri(3, 9), b = ri(3, 9), z = pick([10, 100]); return N(`${F(a * b * z * 10)} ÷ ${b * 10}`, a * z, `On divise d’abord par 10 : ${F(a * b * z)}, puis par ${b} : ${F(a * b * z)} ÷ ${b} = ${F(a * z)}. Vérification : ${F(a * z)} × ${b * 10} = ${F(a * b * z * 10)}.`); },
      () => { const n = ri(2, 9), u = pick([['dixièmes', 0.1], ['centièmes', 0.01], ['unités', 1]]), k = pick([10, 100]); return N(`Quel nombre est ${k} fois plus grand que ${n} ${u[1] === 1 ? 'unités' : u[0]} ? <span class="small">(en écriture décimale)</span>`, r(n * u[1] * k), `${n} ${u[0]} = ${F(r(n * u[1]))}, et ${F(r(n * u[1]))} × ${k} = ${F(r(n * u[1] * k))}.`); },
    ] },
    { id: 'astuces', nom: 'Calculs astucieux', ico: '💡', g: [
      () => { const a = 2 * ri(6, 49); return N(`${a} × 5`, a * 5, `Multiplier par 5, c’est multiplier par 10 puis diviser par 2 : ${a * 10} ÷ 2 = ${a * 5}.`); },
      () => { const a = 4 * ri(2, 20); return N(`${a} × 25`, a * 25, `25 = 100 ÷ 4 : ${a} × 25 = ${a} ÷ 4 × 100 = ${a / 4} × 100 = ${a * 25}.`); },
      () => { const a = ri(12, 49); return N(`${a} × 11`, a * 11, `× 11 = × 10 + × 1 : ${a * 10} + ${a} = ${a * 11}.`); },
      () => { const a = ri(3, 9), b = ri(12, 30); return N(`25 × ${b} × 4`, 100 * b, `On regroupe : 25 × 4 = 100, puis 100 × ${b} = ${100 * b}.`); },
      () => { const a = ri(12, 60), b = pick([9, 99]); return N(`${a} × ${b}`, a * b, `× ${b} = × ${b + 1} − × 1 : ${a * (b + 1)} − ${a} = ${a * b}.`); },
      () => { const a = ri(21, 79), c = ri(21, 79), b = 100 - a; return N(`${a} + ${c} + ${b}`, 100 + c, `On regroupe ${a} + ${b} = 100, puis 100 + ${c} = ${100 + c}.`); },
      () => { const a = 2 * ri(6, 40); return N(`${a} × 50`, a * 50, `50 = 100 ÷ 2 : la moitié de ${a} est ${a / 2}, puis × 100 : ${F(a * 50)}.`); },
      () => { const a = 2 * ri(6, 24); return N(`${a} × 15`, a * 15, `15 = 10 + 5 : ${a} × 10 = ${a * 10} et ${a} × 5 = ${a * 5} (la moitié). ${a * 10} + ${a * 5} = ${a * 15}.`); },
      () => { const a = 5 * ri(9, 80); return N(`${a} ÷ 5`, a / 5, `Diviser par 5, c’est diviser par 10 puis doubler : ${F(a / 10)} × 2 = ${a / 5}.`); },
      () => { const a = ri(2, 8), b = pick([12, 13, 14, 17, 18, 23, 35]); return N(`${a} × ${b} + ${10 - a} × ${b}`, 10 * b, `On a ${a} fois ${b}, puis encore ${10 - a} fois ${b} : en tout 10 fois ${b} = ${10 * b}.`); },
      () => { const b = pick([3, 7, 9, 13, 17]); return N(`0,25 × ${b} × 4`, b, `On regroupe : 0,25 × 4 = 1, puis 1 × ${b} = ${b}.`); },
      () => { const b = nonEntier(r(ri(11, 79) / 10)); return N(`2 × ${F(b)} × 5`, r(10 * b), `On regroupe : 2 × 5 = 10, puis 10 × ${F(b)} = ${F(r(10 * b))}.`); },
    ] },
    { id: 'manquant', nom: 'Nombre manquant', ico: '❓', g: [
      () => { const a = ri(15, 80), b = ri(15, 80); return N(`${a} + … = ${a + b}`, b, `${a + b} − ${a} = ${b}.`); },
      () => { const a = ri(40, 150), b = ri(12, a - 5); return N(`${a} − … = ${a - b}`, b, `${a} − ${a - b} = ${b}.`); },
      () => { const a = r(ri(11, 49) / 10), b = r(ri(11, 49) / 10); return N(`${F(a)} + … = ${F(r(a + b))}`, b, `${F(r(a + b))} − ${F(a)} = ${F(b)}.`); },
      () => { const a = ri(12, 79), k = pick([10, 100, 1000]); return N(`… × ${a} = ${F(a * k)}`, k, `${a} est devenu ${F(k)} fois plus grand : ${F(k)} × ${a} = ${F(a * k)}.`); },
      () => { const a = pick([4, 5, 6, 8]), b = pick([15, 20, 25, 12, 30]); return N(`${a} × … = ${a * b}`, b, `On cherche ${a * b} ÷ ${a} = ${b}.`); },
      () => { const a = ri(6, 19), b = ri(6, 19), c = ri(2, a + b - 2); return N(`${a} + ${b} = … + ${c}`, a + b - c, `Le signe = veut dire « autant de chaque côté ». ${a} + ${b} = ${a + b}, et ${a + b} − ${c} = ${a + b - c}.`); },
      () => { const a = ri(3, 9), b = ri(3, 9); return N(`… ÷ ${a} = ${b}`, a * b, `On fait l’opération inverse : ${b} × ${a} = ${a * b}.`); },
    ] },
    { id: 'numeration', nom: 'Écriture des nombres', ico: '🔢', g: [
      () => { const m = ri(1, 9), c = ri(0, 9), d = ri(0, 9), u = ri(0, 9); return N(`${pl(m, 'millier')} + ${pl(c, 'centaine')} + ${pl(d, 'dizaine')} + ${pl(u, 'unité')} = ?`, m * 1000 + c * 100 + d * 10 + u, `On place chaque chiffre à son rang : ${F(m * 1000 + c * 100 + d * 10 + u)}.`); },
      () => { const c = ri(2, 9), u = ri(1, 9), d = ri(2, 9); return N(`${pl(c, 'centaine')} + ${pl(u, 'unité')} + ${pl(d, 'dizaine')}`, c * 100 + d * 10 + u, `Attention à l’ordre : centaines, dizaines, unités → ${c * 100 + d * 10 + u}.`); },
      () => { const n = ri(12, 99), k = pick([10, 100]); return N(`${n} ${k === 10 ? 'dizaines' : 'centaines'} = ? unités`, n * k, `1 ${k === 10 ? 'dizaine' : 'centaine'} = ${k} unités, donc ${n} × ${k} = ${F(n * k)}.`); },
      () => { const n = ri(1000, 99999), rg = pick([[1, 'dizaines'], [2, 'centaines'], [3, 'milliers']]); return N(`Combien de ${rg[1]} y a-t-il dans ${F(n)} ? <span class="small">(le nombre de ${rg[1]})</span>`, Math.floor(n / Math.pow(10, rg[0])), `On prend tous les chiffres jusqu’au rang des ${rg[1]} : ${F(Math.floor(n / Math.pow(10, rg[0])))}.`); },
      () => { const n = ri(2, 9) * 1000 + ri(0, 9) * 10; return Q(`Comment s’écrit ${F(n)} en lettres ?`, LETTRES.enLettres(n), [LETTRES.enLettres(n + 100), LETTRES.enLettres(n * 10), LETTRES.enLettres(n - n % 1000 + (n % 100) * 10)].filter(x => x), `Règles : traits d’union entre tous les mots, « mille » invariable.`); },
      () => { const n = pick([ri(12, 98) * 1000 + ri(1, 9), ri(12, 98) * 1000 + ri(11, 99), ri(101, 899) * 1000 + ri(1, 9) * 100 + ri(1, 99)]); return N(`Écris en chiffres : <b>${LETTRES.enLettres(n)}</b>`, n, `Avant « mille » : ${Math.floor(n / 1000)}. Après « mille », il faut 3 chiffres : ${String(n % 1000).padStart(3, '0')}. Donc ${F(n)}.`); },
      () => { const k = pick([[10, 'dizaine'], [100, 'centaine'], [1000, 'millier']]), g = k[0] * 10, n = ri(2, 9) * g + 9 * k[0] + ri(0, k[0] - 1); return N(`Ajoute 1 ${k[1]} à ${F(n)}.`, n + k[0], `Il y a déjà 9 au rang des ${k[1]}s : 9 + 1 = 10, on échange contre 1 au rang suivant. ${F(n)} + ${F(k[0])} = ${F(n + k[0])}.`); },
      () => { const c = ri(2, 7), d = ri(11, 29); return N(`${c} centaines et ${d} dizaines = ?`, c * 100 + d * 10, `${d} dizaines = ${d * 10}. ${c * 100} + ${d * 10} = ${c * 100 + d * 10}.`); },
      () => { const L = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), i = ri(0, 3), n = +L.join(''), v = L[i] * Math.pow(10, 4 - i); return N(`Dans ${F(n)}, quelle est la valeur du chiffre ${L[i]} ?`, v, `Le ${L[i]} est le chiffre des ${['dizaines de mille', 'unités de mille', 'centaines', 'dizaines'][i]} : il vaut ${F(v)}.`); },
    ] },
    { id: 'fracdec', nom: 'Fractions décimales', ico: '🍕', g: [
      () => { const q = pick([['dixièmes', '1 unité', 10], ['centièmes', '1 unité', 100], ['millièmes', '1 unité', 1000], ['centièmes', '1 dixième', 10], ['millièmes', '1 centième', 10], ['millièmes', '1 dixième', 100]]); return N(`Combien de ${q[0]} y a-t-il dans ${q[1]} ?`, q[2], `Chaque rang vaut 10 fois le rang suivant : ${q[1]} = ${F(q[2])} ${q[0]}.`); },
      () => { const a = ri(1, 9), b = ri(1, 9), u = ri(1, 9); return N(`${u} + ${frac(a, 10)} + ${frac(b, 100)} = ? <span class="small">(en écriture décimale)</span>`, r(u + a / 10 + b / 100), `${pl(a, 'dixième')} et ${pl(b, 'centième')} : ${F(r(u + a / 10 + b / 100))}.`); },
      () => { const a = ri(11, 999), b = pick([10, 100, 1000]); return N(`${frac(a, b)} = ? <span class="small">(en écriture décimale)</span>`, r(a / b), `Diviser par ${F(b)} : ${F(r(a / b))}.`); },
      () => { const a = ri(1, 9), b = ri(1, 9); return N(`${frac(a, 10)} + ${frac(b, 100)} = ?`, r(a / 10 + b / 100), `${pl(a, 'dixième')} + ${pl(b, 'centième')} = 0,${a}${b}.`); },
      () => { const x = r(ri(101, 999) / 100); return N(`${F(x)} = ${frac('…', 100)} : quel est le numérateur ?`, Math.round(x * 100), `${F(x)} = ${Math.round(x * 100)} centièmes.`); },
      () => { const n = ri(12, 98), k = pick([['dixièmes', 10], ['centièmes', 100]]); return N(`Écris en écriture décimale : <b>${LETTRES.enLettres(n)} ${k[0]}</b>`, r(n / k[1]), `${n} ${k[0]} = ${frac(n, k[1])} = ${F(r(n / k[1]))}.`); },
      () => { const c = ri(1, 9), d = pick([1, 9, 9]), e = ri(1, 9), k = pick([[0.1, 'dixième'], [0.01, 'centième']]), x = k[0] === 0.1 ? r(c + d / 10 + e / 100) : r(c + e / 10 + d / 100); return N(`Ajoute 1 ${k[1]} à ${F(x)}.`, r(x + k[0]), `1 ${k[1]} = ${F(k[0])}. ${F(x)} + ${F(k[0])} = ${F(r(x + k[0]))}.${d === 9 ? ` Attention : 9 ${k[1]}s + 1 ${k[1]} = 10 ${k[1]}s, on passe au rang de gauche.` : ''}`); },
      () => { const d = ri(11, 19), c = ri(11, 29); return N(`${d} dixièmes et ${c} centièmes = ? <span class="small">(en écriture décimale)</span>`, r(d / 10 + c / 100), `${d} dixièmes = ${F(r(d / 10))} et ${c} centièmes = ${F(r(c / 100))}. Somme : ${F(r(d / 10 + c / 100))}.`); },
      () => { const a = ri(1, 9), k = pick([[10, 100], [10, 1000], [100, 1000]]); return N(`${frac(a, k[0])} = ${frac('?', k[1])} : quel est le numérateur ?`, a * k[1] / k[0], `De ${k[0]} à ${F(k[1])}, on multiplie par ${k[1] / k[0]} : ${a} × ${k[1] / k[0]} = ${a * k[1] / k[0]}.`); },
    ] },
    { id: 'fractions', nom: 'Fractions simples', ico: '🥧', g: [
      () => { const q = pick([[`Combien de quarts y a-t-il dans ${frac(1, 2)} ?`, 2, `${frac(1, 2)} = ${frac(2, 4)} : une moitié, c’est deux quarts.`], ['Combien de quarts y a-t-il dans 1 unité ?', 4, `1 = ${frac(4, 4)}.`], [`Combien de quarts y a-t-il dans 1 + ${frac(1, 2)} ?`, 6, `1 = ${frac(4, 4)} et ${frac(1, 2)} = ${frac(2, 4)} : 4 + 2 = 6 quarts.`], [`${frac(3, 4)} + … = 1. Combien de quarts manque-t-il ?`, 1, `1 = ${frac(4, 4)} et 4 − 3 = 1.`], ['Combien de demis y a-t-il dans 3 unités ?', 6, `1 unité = 2 demis, donc 3 × 2 = 6 demis.`]]); return N(q[0], q[1], q[2]); },
      () => { const q = pick([[1, 2, 1, 4, 3, 4], [1, 2, 1, 6, 4, 6], [1, 3, 1, 6, 3, 6], [1, 5, 3, 10, 5, 10], [2, 5, 1, 10, 5, 10], [1, 4, 3, 8, 5, 8], [2, 3, 1, 6, 5, 6]]), [a, b, c, d, n, m] = q; return Q(`${frac(a, b)} + ${frac(c, d)} = ?`, frac(n, m), [frac(a + c, b + d), frac(a + c, m), frac(n + 1, m)], `On écrit avec le même dénominateur : ${frac(a, b)} = ${frac(a * d / b, d)}, donc ${frac(a * d / b, d)} + ${frac(c, d)} = ${frac(n, m)}. On n’additionne jamais les dénominateurs !`); },
      () => { const d = pick([2, 3, 4, 5]), n = ri(1, d - 1), k = pick([2, 3, 4, 5, 10]); return N(`${frac(n, d)} = ${frac('?', d * k)} : quel est le numérateur ?`, n * k, `On multiplie le numérateur et le dénominateur par ${k} : ${n} × ${k} = ${n * k}.`); },
      () => { const d = pick([2, 3, 4, 5, 10]), q = ri(2, 12) * d; return N(`${frac(1, d)} de ${q}`, q / d, `${frac(1, d)} de ${q}, c’est ${q} ÷ ${d} = ${q / d}.`); },
      () => { const d = pick([3, 4, 5]), n = pick([2, 3, 4].filter(k => k < d && U.gcd(k, d) === 1)), q = ri(2, 10) * d; return N(`${frac(n, d)} de ${q}`, q / d * n, `${q} ÷ ${d} = ${q / d}, puis × ${n} = ${q / d * n}.`); },
      () => { const d = pick([3, 4, 5, 6, 8]), n = ri(1, d - 1); const W = 240, h = 40; let s = `<svg viewBox="0 0 ${W + 4} ${h + 4}" width="${W + 4}">`; for (let i = 0; i < d; i++) s += `<rect x="${2 + i * W / d}" y="2" width="${W / d}" height="${h}" fill="${i < n ? '#5b8fd6' : '#fff'}" stroke="#1b2233" stroke-width="2"/>`; s += '</svg>'; return Q(`Quelle fraction du rectangle est coloriée ?`, `${n}/${d}`, [`${d}/${n}`, `${d - n}/${d}`, `${n}/${d + 1}`].filter(f => f !== `${n}/${d}`), `Le rectangle est partagé en ${d} parts égales (le dénominateur) ; ${n} ${n > 1 ? 'sont coloriées' : 'est coloriée'} (le numérateur) : ${n}/${d}. Attention : ${d - n}/${d} est la partie <i>non</i> coloriée.`, { fig: s }); },
      () => { const d = pick([2, 4, 5, 10]), n = ri(1, d * 2); const v = r(n / d); return N(`${frac(n, d)} = ? <span class="small">(en écriture décimale)</span>`, v, `${n} ÷ ${d} = ${F(v)}.`); },
      () => { const d = ri(3, 9), n = ri(1, d - 1); return Q(`1 − ${frac(n, d)} = ?`, frac(d - n, d), [frac(n, d), frac(d - n, 1), frac(d - n + 1, d), frac(n + 1, d)].filter(x => x !== frac(d - n, d)), `1 = ${frac(d, d)}, donc ${frac(d, d)} − ${frac(n, d)} = ${frac(d - n, d)}.`); },
      () => { const d = ri(3, 9), n = pick([d, d - 1, d + 1, d + 2]); return Q(`La fraction ${frac(n, d)} est…`, n === d ? 'égale à 1' : n < d ? 'plus petite que 1' : 'plus grande que 1', ['égale à 1', 'plus petite que 1', 'plus grande que 1'], `On compare le numérateur et le dénominateur : ${n} ${n === d ? '=' : n < d ? '<' : '>'} ${d}. ${frac(d, d)} = 1.`); },
      () => { const m = Math.random() < 0.5, a = ri(2, 8), b = ri(2, 8) === a ? a + 1 : ri(2, 8), c = b === a ? a + 1 : b, k = ri(9, 11), x = m ? frac(a, k) : frac(k - 8, Math.min(a, c) + 1), y = m ? frac(c, k) : frac(k - 8, Math.max(a, c) + 2); return m ? Q('Quelle est la plus grande fraction ?', a > c ? x : y, [a > c ? y : x], `Les parts ont la même taille (des ${k}es) : on compare le nombre de parts, ${Math.max(a, c)} > ${Math.min(a, c)}.`) : Q('Quelle est la plus grande fraction ?', x, [y], 'Il y a le même nombre de parts. Plus on partage en un grand nombre de parts, plus chaque part est petite.'); },
      () => { const d = ri(2, 6), q = ri(1, 5), rr = ri(1, d - 1); return N(`${frac(d * q + rr, d)} est compris entre deux entiers qui se suivent : … et ${q + 1}. Lequel manque ?`, q, `${d * q + rr} = ${d} × ${q} + ${rr}, donc ${frac(d * q + rr, d)} = ${q} + ${frac(rr, d)}.`); },
    ] },
    { id: 'decimaux', nom: 'Calculs avec des décimaux', ico: '🧮', g: [
      () => { const a = nonEntier(r(ri(11, 99) / 10)), b = nonEntier(r(ri(11, 99) / 10)); return N(`${F(a)} + ${F(b)}`, r(a + b), `Unités avec unités, dixièmes avec dixièmes : ${F(r(a + b))}.`); },
      () => { const a = nonEntier(r(ri(11, 99) / 10)), b = r(ri(105, 395) / 100); return N(`${F(a)} + ${F(b)}`, r(a + b), `On écrit ${F(a)} = ${a.toFixed(2).replace('.', ',')} pour aligner les centièmes : ${F(r(a + b))}.`); },
      () => { const a = pick([10, 20, 5]), b = nonEntier(r(ri(11, a * 10 - 6) / 10)); return N(`${a} − ${F(b)}`, r(a - b), `Complément : ${F(b)} + ${F(r(a - b))} = ${a}.`); },
      () => { const a = nonEntier(r(ri(11, 49) / 10)), k = ri(2, 5); return N(`${F(a)} × ${k}`, r(a * k), `${F(a)} × ${k} = ${F(r(a * k))} (${Math.round(a * 10)} dixièmes × ${k} = ${Math.round(a * 10) * k} dixièmes).`); },
      () => { const a = r(ri(1, 9) / 10), b = r(ri(1, 9) / 10); return N(`${F(a)} × ${F(b)}`, r(a * b), `${Math.round(a * 10)} × ${Math.round(b * 10)} = ${Math.round(a * 10) * Math.round(b * 10)}, et 1 + 1 = 2 chiffres après la virgule : ${F(r(a * b))}.`); },
      () => { const n = ri(7, 49); return N(`0,5 × ${n}`, r(n / 2), `Multiplier par 0,5, c’est prendre la moitié : ${n} ÷ 2 = ${F(r(n / 2))}.`); },
      () => { const c = ri(2, 9), d = ri(1, 9), x = r(c + d / 10); return N(`${F(x)} − 0,01`, r(x - 0.01), `${F(x)} = ${x.toFixed(2).replace('.', ',')} : ${d}0 centièmes − 1 centième = ${d * 10 - 1} centièmes. Résultat : ${F(r(x - 0.01))}.`); },
      () => { const a = ri(3, 9), b = ri(2, 9); return N(`${a} × 0,${b}`, r(a * b / 10), `${a} × ${b} dixièmes = ${a * b} dixièmes = ${F(r(a * b / 10))}.`); },
      () => { const a = ri(2, 9), b = ri(2, 9), x = r(a * b / 10); return N(`${F(x)} ÷ ${a}`, r(b / 10), `${F(x)} = ${a * b} dixièmes, et ${a * b} ÷ ${a} = ${b} dixièmes, soit ${F(r(b / 10))}.`); },
      () => { const e = ri(1, 8), d = ri(1, 9), f = ri(1, 7); return N(`${F(r(e + d / 10))} + ${F(r(f + (10 - d) / 10))}`, e + f + 1, `Les dixièmes se complètent : 0,${d} + ${F(r((10 - d) / 10))} = 1. Donc ${e} + ${f} + 1 = ${e + f + 1}.`); },
    ] },
    { id: 'comparer', nom: 'Comparer, arrondir, encadrer', ico: '⚖️', g: [
      () => { const e = ri(1, 9), a = r(e + ri(1, 9) / 10), b = r(e + ri(11, 99) / 100), c = r(e + ri(101, 999) / 1000); const L = [a, b, c].filter((v, i, t) => t.indexOf(v) === i); const m = Math.max(...L); return Q(`Quel est le plus grand nombre ?`, F(m), L.filter(v => v !== m).map(F).concat([F(r(m - 0.01))]), `Même partie entière : on compare les dixièmes, puis les centièmes… Le plus grand est ${F(m)}.`); },
      () => { const x = r(ri(1001, 9999) / 100), e = Math.floor(x), dx = +x.toFixed(2).split('.')[1][0]; return N(`Arrondi de ${F(x)} à l’unité`, Math.round(x), `${F(x)} est entre ${e} et ${e + 1}. On regarde le chiffre des dixièmes : ${dx}. ${dx >= 5 ? `De 5 à 9 : ${F(x)} est plus proche de ${e + 1}` : `De 0 à 4 : ${F(x)} est plus proche de ${e}`}, donc l’arrondi à l’unité est ${Math.round(x)}.`); },
      () => { const x = r(ri(1001, 9999) / 1000), bas = Math.floor(x * 10) / 10, c = +x.toFixed(3).split('.')[1][1], v = r(c >= 5 ? bas + 0.1 : bas); return N(`Arrondi de ${F(x)} au dixième`, v, `${F(x)} est entre ${F(r(bas))} et ${F(r(bas + 0.1))}. On regarde le chiffre des centièmes : ${c}. ${c >= 5 ? 'De 5 à 9 : on prend la valeur du dessus' : 'De 0 à 4 : on garde la valeur du dessous'}, donc ${F(x)} ≈ ${F(v)}.`); },
      () => { const x = r(ri(101, 999) / 100); return N(`Quel est l’entier juste après ${F(x)} ? <span class="small">(${Math.floor(x)} < ${F(x)} < …)</span>`, Math.floor(x) + 1, `${Math.floor(x)} < ${F(x)} < ${Math.floor(x) + 1}.`); },
      () => { const a = r(ri(11, 99) / 10), b = r(a + ri(1, 9) / 100); return N(`Donne un nombre compris entre ${F(a)} et ${F(r(a + 0.1))} qui a deux chiffres après la virgule.`, b, `Par exemple ${F(b)} : ${F(a)} < ${F(b)} < ${F(r(a + 0.1))}.`, { verif: v => v > a && v < r(a + 0.1) && Math.abs(r(v * 100) - Math.round(v * 100)) < 1e-9 }); },
      () => { const x = nonEntier(r(ri(102, 989) / 10)); return N(`${F(x)} est compris entre deux entiers qui se suivent. Quel est le plus petit des deux ?`, Math.floor(x), `${Math.floor(x)} < ${F(x)} < ${Math.floor(x) + 1}.`); },
      () => { const e = ri(1, 9), a = ri(2, 8), L = [r(e + a / 100), r(e + a / 10), r(e + (a * 10 + ri(1, 9)) / 100)]; return Q('Quelle liste est rangée dans l’ordre croissant ?', L.map(F).join(' ; '), [[L[1], L[0], L[2]], [L[0], L[2], L[1]], [L[2], L[1], L[0]]].map(x => x.map(F).join(' ; ')), `On écrit avec deux chiffres après la virgule : ${L.map(x => x.toFixed(2).replace('.', ',')).join(' < ')}.`); },
      () => { const e = ri(10, 99), a = ri(1, 8); const L = [r(e + a / 10), r(e + a / 100), r(e + (a + 1) / 10)]; return Q('Quel est le plus petit nombre ?', F(L[1]), [F(L[0]), F(L[2])], `Même partie entière : on compare les dixièmes. ${F(L[1])} a 0 dixième.`); },
      () => { const n = ri(1100, 9890), k = pick([[100, 'à la centaine'], [1000, 'au millier']]), v = Math.round(n / k[0]) * k[0], b = Math.floor(n / k[0]) * k[0]; return N(`Arrondi de ${F(n)} ${k[1]}`, v, `${F(n)} est entre ${F(b)} et ${F(b + k[0])}. Le milieu est ${F(b + k[0] / 2)} : on prend ${F(v)}.`); },
    ] },
    { id: 'graduee', nom: 'Droite graduée', ico: '📏', g: [
      () => { const pas = pick([1, 2, 5, 10, 0.1, 0.5]), d0 = pas < 1 ? ri(0, 5) : ri(0, 10) * pas * 2, k = ri(1, 9); const v = r(d0 + k * pas), n = 10, W = 520; let s = `<svg viewBox="0 0 ${W + 40} 60" width="${W + 40}"><line x1="10" y1="30" x2="${W + 30}" y2="30" stroke="#1b2233" stroke-width="2"/>`; for (let i = 0; i <= n; i++) s += `<line x1="${20 + i * W / n}" y1="${i % 5 ? 24 : 20}" x2="${20 + i * W / n}" y2="${i % 5 ? 36 : 40}" stroke="#1b2233" stroke-width="2"/>`; s += `<text x="20" y="56" font-size="14" text-anchor="middle">${F(d0)}</text><text x="${20 + 5 * W / n}" y="56" font-size="14" text-anchor="middle">${F(r(d0 + 5 * pas))}</text><path d="M${20 + k * W / n - 6} 24 l12 12 M${20 + k * W / n + 6} 24 l-12 12" stroke="#c0392b" stroke-width="3"/><text x="${20 + k * W / n}" y="16" font-size="15" text-anchor="middle" fill="#c0392b" font-weight="bold">A</text></svg>`; return N(`Quelle est l’abscisse du point A ?`, v, `Entre ${F(d0)} et ${F(r(d0 + 5 * pas))}, il y a 5 intervalles : chacun vaut ${F(r(5 * pas))} ÷ 5 = ${F(pas)}. A est à ${k} intervalles de ${F(d0)} : ${F(d0)} + ${k} × ${F(pas)} = ${F(v)}.`, { fig: s }); },
      () => { const d = pick([2, 3, 4, 5]), n = ri(1, 2 * d - 1) || 1, k = n === d ? n + 1 : n; return N(`L’abscisse du point A est une fraction de dénominateur ${d}. Quel est son numérateur ?`, k, `Chaque unité est partagée en ${d} : une petite graduation vaut ${frac(1, d)}. Le point A est à la ${k}${k === 1 ? 're' : 'e'} graduation après 0 : ${frac(k, d)}.`, { fig: axe(2 * d, i => i % d === 0 ? i / d : '', k) }); },
      () => { const p = pick([100, 1000, 10000, 250]), d0 = ri(1, 8) * p * 10, k = pick([1, 2, 3, 4, 6, 7, 8, 9]); return N('Quelle est l’abscisse du point A ?', d0 + k * p, `De ${F(d0)} à ${F(d0 + 10 * p)}, il y a 10 intervalles pour ${F(10 * p)} : chacun vaut ${F(p)}. ${F(d0)} + ${k} × ${F(p)} = ${F(d0 + k * p)}.`, { fig: axe(10, i => i % 10 === 0 ? F(d0 + i * p) : '', k) }); },
      () => { const d0 = ri(0, 8), k = ri(1, 9), aut = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== k)).slice(0, 2), T = shuffle([k, ...aut]), nom = 'ABC'; return Q(`Quel point a pour abscisse ${F(r(d0 + k / 10))} ?`, nom[T.indexOf(k)], [...nom].filter((x, i) => T[i] !== k), `L’unité est partagée en 10 : chaque graduation vaut 0,1. On compte ${k} graduation${k > 1 ? 's' : ''} après ${d0}.`, { fig: axe(10, i => i % 10 === 0 ? d0 + i / 10 : '', T) }); },
    ] },
    { id: 'division', nom: 'Division et multiples', ico: '➗', g: [
      () => { const b = pick([3, 4, 5, 6]), q = ri(5, 20), rr = ri(1, b - 1); return N(`Reste de la division euclidienne de ${b * q + rr} par ${b}`, rr, `${b * q + rr} = ${b} × ${q} + ${rr}, et ${rr} < ${b}.`); },
      () => { const b = pick([2, 3, 5, 9, 10]); const ok = ri(20, 150) * b, ko = ok + pick([1, 2]); const n = pick([ok, ko]); return Q(`${F(n)} est-il divisible par ${b} ?`, n % b === 0 ? 'Oui' : 'Non', [n % b === 0 ? 'Non' : 'Oui'], { 2: `Il se termine par ${n % 10}.`, 3: `Somme des chiffres : ${String(n).split('').reduce((s, c) => s + +c, 0)}.`, 5: `Il se termine par ${n % 10}.`, 9: `Somme des chiffres : ${String(n).split('').reduce((s, c) => s + +c, 0)}.`, 10: `Il se termine par ${n % 10}.` }[b] + ` ${F(n)} ${n % b === 0 ? 'est' : 'n’est pas'} divisible par ${b}.`); },
      () => { const b = ri(3, 9), q = ri(6, 15); return N(`Combien de paquets complets de ${b} peut-on faire avec ${b * q + ri(0, b - 1)} objets ?`, q, `Division euclidienne : on cherche le quotient. ${b} × ${q} = ${b * q} et ${b} × ${q + 1} = ${b * (q + 1)} : on fait ${q} paquets.`); },
      () => { const a = ri(3, 9); return N(`Quel est le plus petit multiple de ${a} supérieur à 50 ?`, Math.ceil(51 / a) * a, `${a} × ${Math.ceil(51 / a) - 1} = ${a * (Math.ceil(51 / a) - 1)} ≤ 50 et ${a} × ${Math.ceil(51 / a)} = ${Math.ceil(51 / a) * a}.`); },
      () => { const b = ri(3, 9), q = ri(6, 12), rr = ri(1, b - 1); return N(`${b * q + rr} = ${b} × … + ${rr}`, q, `${b} × ${q} = ${b * q}, et ${b * q} + ${rr} = ${b * q + rr}.`); },
      () => { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 42]), D = [3, 4, 5, 6, 7, 8, 9].filter(x => n % x === 0), E = shuffle([5, 7, 8, 9, 11, 13].filter(x => n % x)), b = pick(D); return Q(`Lequel est un diviseur de ${n} ?`, String(b), [String(E[0]), String(E[1]), String(2 * n)], `${n} = ${b} × ${n / b}, donc ${b} est un diviseur de ${n}. (${2 * n} est un multiple de ${n}.)`); },
      () => { const b = pick([3, 4, 5, 6, 7]), q = ri(12, 19); return N(`${b * q} ÷ ${b}`, q, `On décompose : ${b * q} = ${b * 10} + ${b * q - b * 10}. ${b * 10} ÷ ${b} = 10 et ${b * q - b * 10} ÷ ${b} = ${q - 10}. Donc ${q}.`); },
      () => { const b = pick([4, 6, 8, 5]), q = ri(4, 12), rr = ri(1, b - 1); return N(`${b * q + rr} élèves montent dans des barques de ${b} places. Combien faut-il de barques au minimum ?`, q + 1, `${b * q + rr} = ${b} × ${q} + ${rr}. Il reste ${rr} élève${rr > 1 ? 's' : ''} : il faut une barque de plus, donc ${q + 1}.`); },
    ] },
    { id: 'durees', nom: 'Durées et heures', ico: '⏰', g: [
      () => { const h = ri(1, 3), m = pick([10, 15, 20, 30, 45]); return N(`${h} h ${m} min = ? min`, 60 * h + m, `1 h = 60 min : ${h} × 60 + ${m} = ${60 * h + m} min.`, { u: 'min' }); },
      () => { const f = pick([[1, 4, 15, 'Un quart d’heure'], [1, 2, 30, 'Une demi-heure'], [3, 4, 45, 'Trois quarts d’heure']]); return N(`${f[3]} = ? min`, f[2], f[0] === 1 ? `Une heure = 60 min, partagée en ${f[1]} : 60 ÷ ${f[1]} = ${f[2]} min.` : `Un quart d’heure = 60 ÷ 4 = 15 min, donc trois quarts d’heure = 3 × 15 = 45 min.`, { u: 'min' }); },
      () => { const h = ri(8, 16), m = pick([15, 20, 30, 40, 45, 50]), d = pick([10, 20, 25, 35, 45]); const t = h * 60 + m + d, av = 60 - m;
        return N(`Il est ${h} h ${String(m).padStart(2, '0')}. Quelle heure sera-t-il dans ${d} minutes ?`, t, d >= av ? `On complète d’abord jusqu’à l’heure suivante : ${h} h ${String(m).padStart(2, '0')} + ${av} min = ${h + 1} h 00. Il reste ${d} − ${av} = ${d - av} min à ajouter : ${h + 1} h ${String(d - av).padStart(2, '0')}.` : `${m} min + ${d} min = ${m + d} min, et ${m + d} < 60 : il sera ${h} h ${m + d}.`, { t: 'heure' }); },
      () => { const h = ri(13, 16), m = pick([0, 15, 30, 45]), dh = 1, dm = pick([15, 30, 45]); const t = h * 60 + m + 60 * dh + dm;
        return N(`Un film commence à ${h} h ${String(m).padStart(2, '0')} et dure ${dh} h ${dm} min. À quelle heure finit-il ?`, t, `On ajoute d’abord 1 h : ${h + 1} h ${String(m).padStart(2, '0')}. Puis ${dm} min : ${m + dm < 60 ? `${h + 1} h ${m + dm}` : `${m} + ${dm} = ${m + dm} min = 1 h${m + dm > 60 ? ` ${m + dm - 60} min` : ''}, donc ${h + 2} h ${String(m + dm - 60).padStart(2, '0')}`}.`, { t: 'heure' }); },
      () => { const m = pick([70, 75, 80, 90, 100, 105, 135, 150]); return N(`Convertis ${m} min en heures et minutes.`, m, `${m} min = 60 min + ${m - 60} min${m >= 120 ? '' : ''} : ${Math.floor(m / 60)} h ${m % 60} min (car 1 h = 60 min${m >= 120 ? ` et ${Math.floor(m / 60)} × 60 = ${Math.floor(m / 60) * 60}` : ''}).`.replace(`${m} min = 60 min + ${m - 60} min`, m >= 120 ? `${m} min = ${Math.floor(m / 60) * 60} min + ${m % 60} min` : `${m} min = 60 min + ${m - 60} min`), { t: 'hm' }); },
      () => { const h = ri(8, 17), m = pick([35, 40, 45, 50, 55]), d = pick([20, 25, 30, 35, 40]), f = m + d; return N(`Combien de minutes s’écoulent entre ${h} h ${m} et ${h + 1} h ${deux(f - 60)} ?`, d, `De ${h} h ${m} à ${h + 1} h 00 : ${60 - m} min. Puis ${f - 60} min. En tout ${60 - m} + ${f - 60} = ${d} min.`, { u: 'min' }); },
      () => { const j = pick([2, 3, 5, 10]); return N(`${j} jours = ? heures`, 24 * j, `1 jour = 24 h : ${j} × 24 = ${24 * j} h.`, { u: 'h' }); },
      () => { const m = ri(1, 4), x = pick([5, 10, 15, 20, 30, 40, 45]); return N(`${m} min ${x} s = ? s`, 60 * m + x, `${m} min = ${m} × 60 = ${60 * m} s, puis ${60 * m} + ${x} = ${60 * m + x} s.`, { u: 's' }); },
      () => { const h = ri(9, 17), m = pick([5, 10, 15, 20]), d = pick([25, 30, 35, 40, 45]); const t = h * 60 + m - d; return N(`Il est ${h} h ${deux(m)}. Quelle heure était-il ${d} minutes plus tôt ?`, t, `On recule de ${m} min : ${h} h 00. Il reste ${d - m} min à reculer : ${h - 1} h ${deux(60 - d + m)}.`, { t: 'heure' }); },
    ] },
    { id: 'mesures', nom: 'Unités et conversions', ico: '📐', g: [
      () => { const c = pick([['m', 'cm', 100], ['km', 'm', 1000], ['m', 'mm', 1000], ['cm', 'mm', 10], ['kg', 'g', 1000], ['L', 'cL', 100], ['L', 'mL', 1000]]); const v = r(ri(2, 99) / pick([1, 10])); return N(`${F(v)} ${c[0]} = ? ${c[1]}`, r(v * c[2]), `1 ${c[0]} = ${F(c[2])} ${c[1]} : on multiplie par ${F(c[2])}, ${F(v)} × ${F(c[2])} = ${F(r(v * c[2]))} ${c[1]}.`, { u: c[1] }); },
      () => { const c = pick([['cm', 'm', 100], ['m', 'km', 1000], ['g', 'kg', 1000], ['mm', 'cm', 10], ['cL', 'L', 100]]); const v = ri(5, 950); return N(`${F(v)} ${c[0]} = ? ${c[1]}`, r(v / c[2]), `${F(c[2])} ${c[0]} = 1 ${c[1]} : on divise par ${F(c[2])}, ${F(v)} ÷ ${F(c[2])} = ${F(r(v / c[2]))} ${c[1]}.`, { u: c[1] }); },
      () => { const o = pick([['La hauteur d’une porte', '2 m', ['2 cm', '2 km', '20 m']], ['La masse d’une pomme', '150 g', ['150 kg', '15 g', '1,5 kg']], ['La contenance d’une bouteille d’eau', '1,5 L', ['1,5 mL', '15 L', '150 L']], ['La longueur d’un crayon', '15 cm', ['15 m', '15 mm', '1,5 m']], ['La distance Paris – Marseille', '775 km', ['775 m', '77 km', '7 750 km']], ['La masse d’un élève de 6e', '40 kg', ['40 g', '4 kg', '400 kg']]]); return Q(`${o[0]} est d’environ…`, o[1], o[2], `Pense à des objets que tu connais : ${o[0].charAt(0).toLowerCase() + o[0].slice(1)} est d’environ ${o[1]}.`); },
      () => { const L = ri(3, 12), l = ri(2, L - 1); return N(`Périmètre d’un rectangle de ${L} cm sur ${l} cm`, 2 * (L + l), `Périmètre = longueur des 4 côtés : ${L} + ${l} + ${L} + ${l} = ${2 * (L + l)} cm.`, { u: 'cm' }); },
      () => { const c = ri(3, 12); return N(`Périmètre d’un carré de côté ${c} cm`, 4 * c, `4 côtés de ${c} cm : 4 × ${c} = ${4 * c} cm.`, { u: 'cm' }); },
      () => { const L = ri(3, 12), l = ri(2, 9); return N(`Aire d’un rectangle de ${L} cm sur ${l} cm`, L * l, `Aire = longueur × largeur = ${L} × ${l} = ${L * l} cm².`, { u: 'cm²' }); },
      () => { const q = pick([['kilo', 1000, 'kilomètre', 'mètres'], ['hecto', 100, 'hectomètre', 'mètres'], ['déca', 10, 'décamètre', 'mètres']]); return N(`1 ${q[2]} = ? ${q[3]}`, q[1], `Le préfixe « ${q[0]} » veut dire ${F(q[1])}.`); },
      () => { const q = pick([['centi', 'un centième', 'centimètre'], ['milli', 'un millième', 'millimètre'], ['déci', 'un dixième', 'décimètre']]); return Q(`Un ${q[2]}, c’est…`, `${q[1]} de mètre`, ['un dixième de mètre', 'un centième de mètre', 'un millième de mètre', '1 000 mètres'].filter(x => x !== `${q[1]} de mètre`).slice(0, 3), `Le préfixe « ${q[0]} » veut dire ${q[1]}.`); },
      () => { const m = ri(1, 5), c = pick([5, 8, 20, 35, 60]); return N(`${m} m ${c} cm = ? cm`, 100 * m + c, `${m} m = ${100 * m} cm, puis ${100 * m} + ${c} = ${100 * m + c} cm.`, { u: 'cm' }); },
      () => { const c = ri(4, 30); return N(`Le périmètre d’un carré est ${4 * c} cm. Combien mesure un côté ?`, c, `Les 4 côtés ont la même longueur : ${4 * c} ÷ 4 = ${c} cm.`, { u: 'cm' }); },
      () => { const v = pick([[1, 'L'], [2, 'L'], [3, 'L']]), n = pick([20, 25, 50]); return N(`Combien de verres de ${n} cL peut-on remplir avec ${v[0]} L de jus ?`, v[0] * 100 / n, `${v[0]} L = ${v[0] * 100} cL, et ${v[0] * 100} ÷ ${n} = ${v[0] * 100 / n}.`); },
    ] },
    { id: 'problemes', nom: 'Petits problèmes', ico: '🕵️', g: [
      () => { const n = ri(3, 8), p = ri(2, 9), m = pick([2, 3, 4, 5, 6, 10].filter(k => k !== n)); return N(`${n} cahiers coûtent ${n * p} €. Combien coûtent ${m} cahiers ?`, m * p, `1 cahier coûte ${n * p} ÷ ${n} = ${p} €, donc ${m} cahiers coûtent ${m} × ${p} = ${m * p} €.`, { u: '€' }); },
      () => { const a = ri(20, 60), d = ri(5, 19); return N(`Léo a ${a} billes. Il en a ${d} de plus que Zoé. Combien Zoé a-t-elle de billes ?`, a - d, `Léo en a plus : Zoé en a ${d} de moins, ${a} − ${d} = ${a - d}.`); },
      () => { const a = ri(8, 12), k = pick([3, 4]); return N(`Sam a ${a} ans. Son père a ${k} fois plus que lui. Quel âge a son père ?`, a * k, `« ${k} fois plus » → on multiplie : ${a} × ${k} = ${a * k} ans.`, { u: 'ans' }); },
      () => { const x = ri(3, 12); const e = pick([['Je pense à un nombre, je le multiplie par 2 et j’ajoute 5. Je trouve', v => 2 * v + 5, v => `${2 * v + 5} − 5 = ${2 * v}, puis ${2 * v} ÷ 2 = ${v}.`], ['Je pense à un nombre, j’ajoute 4 et je multiplie par 3. Je trouve', v => 3 * (v + 4), v => `${3 * (v + 4)} ÷ 3 = ${v + 4}, puis ${v + 4} − 4 = ${v}.`]]); return N(`${e[0]} ${e[1](x)}. Quel est mon nombre ?`, x, `On remonte le programme à l’envers : ${e[2](x)}`); },
      () => { const s = 2 * ri(10, 60) + 1; return N(`La somme de deux nombres entiers qui se suivent est ${s}. Quel est le plus petit ?`, (s - 1) / 2, `Les deux nombres sont n et n + 1 : n + n + 1 = ${s}, donc 2 × n = ${s - 1} et n = ${(s - 1) / 2}. Vérification : ${(s - 1) / 2} + ${(s + 1) / 2} = ${s}.`); },
      () => { const n = ri(4, 9), d = pick([5, 10, 20]); return N(`On plante ${n} arbres en ligne droite, un tous les ${d} m. Quelle distance y a-t-il entre le premier et le dernier ?`, (n - 1) * d, `Entre ${n} arbres, il y a ${n - 1} intervalles (un dessin aide !) : ${n - 1} × ${d} = ${(n - 1) * d} m.`, { u: 'm' }); },
      () => { const n = pick([3, 4, 5]), p = ri(6, 15), c = ri(1, 9); return N(`${n} amis achètent ensemble un jeu à ${n * p - c} € et un livre à ${c} €. Ils partagent la dépense en parts égales. Combien paie chacun ?`, p, `Total : ${n * p - c} + ${c} = ${n * p} €. Partage : ${n * p} ÷ ${n} = ${p} €.`, { u: '€' }); },
      () => { const n = ri(5, 9), a = ri(3, 6), t = n + a; return N(`Dans une ferme, il y a ${t} animaux : des poules et des lapins. On compte ${n} poules. Combien y a-t-il de pattes en tout ?`, 2 * n + 4 * a, `Lapins : ${t} − ${n} = ${a}. Pattes : ${n} × 2 + ${a} × 4 = ${2 * n} + ${4 * a} = ${2 * n + 4 * a}.`); },
      () => { const a = pick([3, 4, 5]), b = pick([2, 3, 4]); return N(`Un menu propose ${a} plats et ${b} desserts. Combien de menus différents (un plat et un dessert) peut-on choisir ?`, a * b, `Pour chaque plat, il y a ${b} desserts possibles : ${a} × ${b} = ${a * b}.`); },
      () => { const s = pick([4, 5, 10]), k = ri(3, 9), t = s * k * 10; return N(`Des pochettes de ${s} cartes font ${t} cartes en tout. Combien y a-t-il de pochettes ?`, t / s, `On cherche combien de fois ${s} dans ${t} : ${t} ÷ ${s} = ${t / s}.`); },
    ] },
    { id: 'pourcent', nom: 'Pourcentages et proportionnalité', ico: '%', g: [
      () => { const p = pick([10, 20, 50, 25]), n = pick([40, 60, 80, 120, 200]); return N(`${p} % de ${n}`, n * p / 100, p === 50 ? `50 %, c’est la moitié : ${n} ÷ 2 = ${n / 2}.` : p === 25 ? `25 %, c’est le quart : ${n} ÷ 4 = ${n / 4}.` : p === 10 ? `10 %, c’est le dixième : ${n} ÷ 10 = ${n / 10}.` : `10 % de ${n} = ${n / 10}, donc 20 % = 2 × ${n / 10} = ${n / 5}.`); },
      () => { const p = pick([[50, '1/2', 'la moitié'], [25, '1/4', 'le quart'], [10, '1/10', 'le dixième'], [75, '3/4', 'les trois quarts']]); return Q(`${p[0]} %, c’est…`, p[2], ['la moitié', 'le quart', 'le dixième', 'les trois quarts', 'le double'].filter(x => x !== p[2]).slice(0, 3), `${p[0]} % = ${p[0]}/100 = ${p[1]} : c’est ${p[2]}.`); },
      () => { const n = pick([20, 40, 60, 80, 100, 120, 200]); return N(`Un article coûte ${n} €. Il est soldé à −50 %. Quel est son nouveau prix ?`, n / 2, `50 %, c’est la moitié : on enlève ${n / 2} €, il reste ${n} − ${n / 2} = ${n / 2} €.`, { u: '€' }); },
      () => { const u = ri(2, 6), a = ri(2, 5), b = ri(6, 10); return N(`${a} baguettes coûtent ${F(r(u * a / 2))} €. Combien coûtent ${b} baguettes ?`, r(u * b / 2), `1 baguette coûte ${F(r(u * a / 2))} ÷ ${a} = ${F(r(u / 2))} €, donc ${b} baguettes coûtent ${b} × ${F(r(u / 2))} = ${F(r(u * b / 2))} €.`, { u: '€' }); },
      () => { const a = pick([2, 3, 4]), u = pick([4, 5, 6, 7]), k = pick([3, 4, 5]); return N(`${a} morceaux de sucre pèsent ${a * u} g. Combien pèsent ${a * k} morceaux ?`, a * k * u, `${a * k}, c’est ${k} fois ${a} : on multiplie la masse par ${k}. ${a * u} × ${k} = ${a * k * u} g.`, { u: 'g' }); },
      () => { const v = pick([40, 60, 80, 100, 120]), t = pick([[30, 2, 'la moitié'], [15, 4, 'le quart']]); return N(`Une voiture parcourt ${v} km en 1 heure, toujours à la même vitesse. Quelle distance parcourt-elle en ${t[0]} minutes ?`, v / t[1], `${t[0]} min, c’est ${t[2]} d’une heure : ${v} ÷ ${t[1]} = ${v / t[1]} km.`, { u: 'km' }); },
      () => { const p = pick([2, 3, 4, 6]), m = pick([1.5, 2.5, 0.5]); return N(`1 kg de pommes coûte ${p} €. Combien coûtent ${F(m)} kg ?`, r(p * m), `${F(m)} × ${p} = ${F(r(p * m))} €${m === 0.5 ? ' (la moitié du prix d’un kilogramme)' : ''}.`, { u: '€' }); },
      () => { const a = pick([[4, 6], [2, 5], [3, 5], [4, 10]]), u = pick([2, 3, 5]); return N(`${a[0]} tickets coûtent ${a[0] * u} € et ${a[1]} tickets coûtent ${a[1] * u} €. Combien coûtent ${a[0] + a[1]} tickets ?`, (a[0] + a[1]) * u, `${a[0] + a[1]} = ${a[0]} + ${a[1]} : on ajoute les prix, ${a[0] * u} + ${a[1] * u} = ${(a[0] + a[1]) * u} €.`, { u: '€' }); },
      () => { const q = pick([['Un ticket coûte 2 €. On achète plusieurs tickets.', 'Oui', 'Si on prend 3 fois plus de tickets, on paie 3 fois plus.'], ['La taille d’une personne selon son âge.', 'Non', 'Si on mesure 1,40 m à 10 ans, on ne mesurera pas 2,80 m à 20 ans : la taille n’est pas proportionnelle à l’âge.'], ['Un robinet verse 5 L par minute, sans changer de débit.', 'Oui', 'En 2 fois plus de temps, il verse 2 fois plus d’eau.'], ['Un joueur marque 3 buts lors du premier match.', 'Non', 'On ne peut pas prévoir qu’il en marquera 6 en deux matchs.'], ['Le périmètre d’un carré selon la longueur de son côté.', 'Oui', 'Périmètre = 4 × côté : si le côté double, le périmètre double.']]); return Q(`${q[0]} Est-ce une situation de proportionnalité ?`, q[1], [q[1] === 'Oui' ? 'Non' : 'Oui'], q[2]); },
    ] },
    { id: 'odg', nom: 'Ordres de grandeur', ico: '🔭', g: [
      () => { const a = ri(21, 89) * 10 + ri(1, 9), b = ri(11, 49) * 10 + ri(1, 9), v = a + b; const o = Math.round(v / 100) * 100; return Q(`Quel est l’ordre de grandeur de ${a} + ${b} ?`, F(o), [F(o * 10), F(o / 10 > 10 ? o / 10 : o + 300), F(o + 200)], `${a} ≈ ${Math.round(a / 100) * 100} et ${b} ≈ ${Math.round(b / 100) * 100} : environ ${F(Math.round(a / 100) * 100 + Math.round(b / 100) * 100)}.`); },
      () => { let a = ri(19, 61), b = ri(19, 41); if (a % 10 === 0) a++; if (b % 10 === 0) b--; const A = Math.round(a / 10) * 10, B = Math.round(b / 10) * 10; return Q(`Quel est l’ordre de grandeur de ${a} × ${b} ?`, F(A * B), [F(A * B * 10), F(A * B / 10), F(A + B)], `${a} ≈ ${A} et ${b} ≈ ${B} : ${A} × ${B} = ${F(A * B)}.`); },
      () => { const a = r(ri(195, 405) / 100), b = ri(3, 9); return Q(`${F(a)} × ${b} est proche de…`, F(Math.round(a) * b), [F(Math.round(a) * b * 10), F(Math.round(a) * b / 10), F(Math.round(a) + b)], `${F(a)} ≈ ${Math.round(a)} : ${Math.round(a)} × ${b} = ${Math.round(a) * b}.`); },
      () => { const b = ri(3, 9), q = ri(3, 9) * 10, a = b * q + ri(1, b - 1); return Q(`${a} ÷ ${b} est proche de…`, String(q), [String(q * 10), String(q / 10), String(q + 40)], `${a} est proche de ${b * q}, et ${b * q} ÷ ${b} = ${q}.`); },
      () => { const a = ri(5, 9) * 1000 + pick([-20, 15, 30, -8]), b = ri(1, 4) * 1000 + pick([-12, 9, 25]), v = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000; return Q(`${F(a)} − ${F(b)} est proche de…`, F(v), [F(v * 10), F(v / 10), F(v + 2000)], `${F(a)} ≈ ${F(Math.round(a / 1000) * 1000)} et ${F(b)} ≈ ${F(Math.round(b / 1000) * 1000)} : environ ${F(v)}.`); },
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
      () => { const h = ri(2, 11), q = pick([['et quart', 15], ['et demie', 30], ['moins le quart', -15], ['moins dix', -10], ['moins vingt', -20]]); return N(`Écris l’heure du matin : « <b>${h} heures ${q[0]}</b> ».`, h * 60 + q[1], q[1] > 0 ? `« ${q[0]} » : on ajoute ${q[1]} min, donc ${h} h ${q[1]}.` : `« ${q[0]} » : on enlève ${-q[1]} min à ${h} h. Il est ${h - 1} h ${60 + q[1]}.`, { t: 'heure' }); },
      () => { const h = ri(9, 20), m = pick([50, 55, 48]), d = pick([['un quart d’heure', 15], ['une demi-heure', 30]]); const t = h * 60 + m + d[1]; return N(`Il est ${h} h ${m}. Quelle heure sera-t-il dans ${d[0]} ?`, t, `${d[0]} = ${d[1]} min. Il manque ${60 - m} min pour arriver à ${h + 1} h 00, puis on ajoute ${d[1] - 60 + m} min.`, { t: 'heure' }); },
    ] },
    { id: 'aires', nom: 'Aires', ico: '🟩', g: [
      () => { const L = ri(4, 7), l = ri(3, 4), a = ri(1, 3), b = ri(1, 2), c = 26; let g = ''; for (let i = 0; i < L; i++) for (let j = 0; j < l; j++) if (!(i >= L - a && j < b)) g += `<rect x="${5 + i * c}" y="${5 + j * c}" width="${c}" height="${c}" fill="#8fc7a4" stroke="#1b2233"/>`; return N('Chaque carreau a pour aire 1 cm². Quelle est l’aire de la figure verte ?', L * l - a * b, `On compte les carreaux : un rectangle de ${L} × ${l} = ${L * l} carreaux, moins le coin de ${a} × ${b} = ${a * b}. ${L * l} − ${a * b} = ${L * l - a * b} cm².`, { u: 'cm²', fig: `<svg viewBox="0 0 ${L * c + 10} ${l * c + 10}" width="${L * c + 10}" role="img" aria-label="Figure sur quadrillage">${g}</svg>` }); },
      () => { const q = pick([['m²', 'dm²', 'm', 'dm'], ['dm²', 'cm²', 'dm', 'cm'], ['cm²', 'mm²', 'cm', 'mm']]), n = pick([1, 2, 3, 5]); return N(`${n} ${q[0]} = ? ${q[1]}`, 100 * n, `1 ${q[2]} = 10 ${q[3]}, donc un carré de 1 ${q[2]} de côté contient 10 × 10 = 100 carrés de 1 ${q[3]} de côté : 1 ${q[0]} = 100 ${q[1]}${n > 1 ? `, et ${n} × 100 = ${100 * n}` : ''}.`, { u: q[1] }); },
      () => { const q = pick([['cm²', 'dm²'], ['dm²', 'm²']]), n = pick([1, 5, 20, 50, 300]); return N(`${n} ${q[0]} = ? ${q[1]}`, r(n / 100), `100 ${q[0]} = 1 ${q[1]} : on divise par 100, ${n} ÷ 100 = ${F(r(n / 100))}.`, { u: q[1] }); },
      () => { const c = ri(2, 12); return N(`Aire d’un carré de côté ${c} cm`, c * c, `Aire = côté × côté = ${c} × ${c} = ${c * c} cm². (4 × ${c} = ${4 * c} cm, c’est le périmètre.)`, { u: 'cm²' }); },
      () => { const c = ri(2, 9), l = ri(2, 9); return N(`Un rectangle a une aire de ${c * l} cm² et une largeur de ${Math.min(c, l)} cm. Quelle est sa longueur ?`, Math.max(c, l), `Longueur = aire ÷ largeur = ${c * l} ÷ ${Math.min(c, l)} = ${Math.max(c, l)} cm.`, { u: 'cm' }); },
      () => { const L = 2 * ri(2, 3), l = ri(2, 4), c = 26; let g = ''; for (let i = 0; i <= L; i++) g += `<line x1="${5 + i * c}" y1="5" x2="${5 + i * c}" y2="${5 + l * c}" stroke="#8b93a1"/>`; for (let j = 0; j <= l; j++) g += `<line x1="5" y1="${5 + j * c}" x2="${5 + L * c}" y2="${5 + j * c}" stroke="#8b93a1"/>`; return N('Chaque carreau a pour aire 1 cm². Quelle est l’aire du triangle rectangle vert ?', L * l / 2, `Le triangle est la moitié du rectangle de ${L} × ${l} = ${L * l} carreaux : ${L * l} ÷ 2 = ${L * l / 2} cm².`, { u: 'cm²', fig: `<svg viewBox="0 0 ${L * c + 10} ${l * c + 10}" width="${L * c + 10}" role="img" aria-label="Triangle sur quadrillage"><polygon points="5,5 5,${5 + l * c} ${5 + L * c},${5 + l * c}" fill="#8fc7a4" stroke="#1b2233" stroke-width="2"/>${g}</svg>` }); },
      () => { const q = pick([['Deux figures de même périmètre ont toujours la même aire.', 'Faux', 'Par exemple, un rectangle de 4 cm sur 2 cm et un carré de côté 3 cm ont le même périmètre (12 cm), mais leurs aires sont 8 cm² et 9 cm².'], ['Si on découpe une figure et qu’on recolle les morceaux autrement, sans les superposer, son aire ne change pas.', 'Vrai', 'On garde la même surface. Le périmètre, lui, peut changer.'], ['Un carré de 1 m de côté a une aire de 100 cm².', 'Faux', '1 m = 100 cm, donc son aire est 100 × 100 = 10 000 cm².'], ['Un carré de 1 dm de côté a une aire de 100 cm².', 'Vrai', '1 dm = 10 cm, donc son aire est 10 × 10 = 100 cm².'], ['Le périmètre se mesure en cm².', 'Faux', 'Le périmètre est une longueur : il se mesure en cm. Les cm² servent pour les aires.']]); return Q(`Vrai ou faux ? ${q[0]}`, q[1], [q[1] === 'Vrai' ? 'Faux' : 'Vrai'], q[2]); },
      () => { const c = ri(2, 9); return N(`Un carré a une aire de ${c * c} cm². Combien mesure son côté ?`, c, `On cherche le nombre qui, multiplié par lui-même, donne ${c * c} : ${c} × ${c} = ${c * c}.`, { u: 'cm' }); },
    ] },
    { id: 'figures', nom: 'Figures, codages et angles', ico: '🔺', g: [
      () => { const q = pick([['isocèle', T3([[20, 120], [140, 120], [80, 15]], [0, 1, 1]), 'Deux côtés portent le même codage : ils ont la même longueur.'], ['équilatéral', T3([[20, 119], [140, 119], [80, 15]], [1, 1, 1]), 'Les trois côtés portent le même codage : ils ont la même longueur.'], ['rectangle', T3([[20, 120], [160, 120], [20, 30]], [0, 0, 0], 1), 'Le petit carré code un angle droit.'], ['rectangle isocèle', T3([[30, 120], [130, 120], [30, 20]], [1, 0, 1], 1), 'Il a un angle droit et deux côtés de même longueur.']]); return Q('Observe les codages. Quel est le nom le plus précis de ce triangle ?', q[0], ['isocèle', 'équilatéral', 'rectangle', 'rectangle isocèle'].filter(x => x !== q[0]), q[2], { fig: q[1] }); },
      () => { const q = pick([['carré', [[30, 15], [130, 15], [130, 115], [30, 115]], 1, 1, 'Il a quatre angles droits et quatre côtés de même longueur.'], ['rectangle', [[15, 25], [165, 25], [165, 110], [15, 110]], 1, 0, 'Il a quatre angles droits, mais ses côtés ne sont pas tous de même longueur.'], ['losange', [[90, 5], [165, 62], [90, 119], [15, 62]], 0, 1, 'Il a quatre côtés de même longueur, mais aucun angle droit n’est codé.']]); return Q('Observe les codages. Quel est le nom le plus précis de ce quadrilatère ?', q[0], ['carré', 'rectangle', 'losange', 'triangle'].filter(x => x !== q[0]), q[4], { fig: Q4(q[1], q[2], q[3]) }); },
      () => { const q = pick([['un carré', 4, '2 médianes et 2 diagonales'.replace('médianes', 'droites qui passent par les milieux des côtés opposés')], ['un rectangle qui n’est pas un carré', 2, 'les 2 droites qui passent par les milieux des côtés opposés. Les diagonales n’en sont pas : en pliant, les bords ne se superposent pas'], ['un losange qui n’est pas un carré', 2, 'ses 2 diagonales'], ['un triangle équilatéral', 3, 'un par sommet'], ['un triangle isocèle qui n’est pas équilatéral', 1, 'il passe par le sommet principal et par le milieu de la base']]); return N(`Combien d’axes de symétrie possède ${q[0]} ?`, q[1], `${q[1] > 1 ? 'Ses axes' : 'Son axe'} : ${q[2]}.`); },
      () => { const a = pick([90, 180, ri(5, 88), ri(5, 88), ri(92, 175), ri(92, 175)]), n = a === 90 ? 'droit' : a === 180 ? 'plat' : a < 90 ? 'aigu' : 'obtus'; return Q(`Un angle de ${a}° est un angle…`, n, ['aigu', 'droit', 'obtus', 'plat'].filter(x => x !== n), 'Aigu : entre 0° et 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.'); },
      () => { const t = pick([[90, 'droit'], [180, 'plat']]), a = 5 * ri(2, t[0] / 5 - 2); return N(`Deux angles forment ensemble un angle ${t[1]}. L’un mesure ${a}°. Combien mesure l’autre ?`, t[0] - a, `Un angle ${t[1]} mesure ${t[0]}° : ${t[0]} − ${a} = ${t[0] - a}°.`, { u: '°' }); },
      () => { const x = nonEntier(r(ri(12, 90) / 10)), y = pick([x, ri(2, 20)]); return Math.random() < 0.5 ? N(`Le rayon d’un cercle mesure ${F(y)} cm. Combien mesure son diamètre ?`, r(2 * y), `Diamètre = 2 × rayon = 2 × ${F(y)} = ${F(r(2 * y))} cm.`, { u: 'cm' }) : N(`Le diamètre d’un cercle mesure ${F(r(2 * y))} cm. Combien mesure son rayon ?`, y, `Rayon = diamètre ÷ 2 = ${F(r(2 * y))} ÷ 2 = ${F(y)} cm.`, { u: 'cm' }); },
      () => { const q = pick([['Un carré est un rectangle particulier.', 'Vrai', 'Il a quatre angles droits, donc c’est un rectangle, avec en plus des côtés égaux.'], ['Un losange a toujours quatre angles droits.', 'Faux', 'Il a quatre côtés de même longueur. S’il a aussi des angles droits, c’est un carré.'], ['Un triangle équilatéral est un triangle isocèle particulier.', 'Vrai', 'Il a au moins deux côtés de même longueur.'], ['Un triangle peut avoir deux angles droits.', 'Faux', 'Les deux côtés seraient parallèles : ils ne se rejoindraient jamais.'], ['Deux droites perpendiculaires sont sécantes.', 'Vrai', 'Elles se coupent en formant un angle droit.'], ['Une droite a deux extrémités.', 'Faux', 'Une droite est illimitée. C’est le segment qui a deux extrémités.'], ['Les diagonales d’un rectangle ont la même longueur.', 'Vrai', 'C’est une propriété du rectangle (et donc aussi du carré).']]); return Q(`Vrai ou faux ? ${q[0]}`, q[1], [q[1] === 'Vrai' ? 'Faux' : 'Vrai'], q[2]); },
      () => { const q = pick([['pentagone', 5], ['hexagone', 6], ['octogone', 8], ['décagone', 10], ['quadrilatère', 4], ['dodécagone', 12]]); return N(`Combien de côtés possède un ${q[0]} ?`, q[1], `Un ${q[0]} est un polygone à ${q[1]} côtés.`); },
    ] },
    { id: 'solides', nom: 'Reconnaître les solides', ico: '🧊', g: [
      () => { const k = pick(Object.keys(SOL)); return Q('Quel est ce solide ?', k, shuffle(Object.keys(SOL).filter(x => x !== k && !(k === 'cube' && x === 'pavé droit'))).slice(0, 3), SOL[k][1], { fig: SOL[k][0] }); },
      () => { const q = pick([['faces', 'un cube', 6, '6 faces carrées.'], ['faces', 'un pavé droit', 6, '3 paires de faces opposées : 3 × 2 = 6.'], ['sommets', 'un cube', 8, '4 sommets en haut et 4 en bas.'], ['arêtes', 'un pavé droit', 12, '4 en haut, 4 en bas et 4 verticales : 4 × 3 = 12.'], ['faces', 'une pyramide à base carrée', 5, 'La base et 4 faces triangulaires : 1 + 4 = 5.'], ['sommets', 'une pyramide à base carrée', 5, '4 sommets pour la base et le sommet principal : 4 + 1 = 5.'], ['faces', 'un prisme droit à base triangulaire', 5, '2 bases et 3 faces latérales : 2 + 3 = 5.']]); return N(`Combien de ${q[0]} possède ${q[1]} ?`, q[2], q[3]); },
      () => { const q = pick([['Quelle est la forme des bases d’un cylindre ?', 'un disque', ['un carré', 'un triangle', 'un rectangle'], 'Un cylindre a deux bases en forme de disque.'], ['Quelle est la forme des faces d’un cube ?', 'un carré', ['un triangle', 'un disque', 'un losange non carré'], 'Les 6 faces d’un cube sont des carrés superposables.'], ['Quel solide n’a aucune face plane ?', 'la boule', ['le cône', 'le cylindre', 'le cube'], 'La boule est ronde dans toutes les directions. Le cône et le cylindre ont au moins un disque plat.'], ['Quelle est la forme des faces latérales d’une pyramide ?', 'un triangle', ['un rectangle', 'un disque', 'un carré'], 'Les faces latérales d’une pyramide sont des triangles qui se rejoignent au sommet principal.'], ['Une boîte de chaussures a la forme d’…', 'un pavé droit', ['un cylindre', 'une pyramide', 'un cône'], 'Ses 6 faces sont des rectangles.'], ['Une boîte de conserve a la forme d’…', 'un cylindre', ['un cône', 'un pavé droit', 'une boule'], 'Elle a deux bases en forme de disque.']]); return Q(q[0], q[1], q[2], q[3]); },
    ] },
    { id: 'donnees', nom: 'Lire un tableau, un diagramme', ico: '📊', g: [
      () => { const D = donnees(), i = ri(0, 3); return N(`Combien d’élèves ont choisi ${D.s[i]} ?`, D.v[i], `On lit la hauteur de la barre « ${D.s[i]} » sur l’axe gradué de ${D.p} en ${D.p} : ${D.v[i]} élèves.`, { fig: barres(D) }); },
      () => { const D = donnees(), i = ri(0, 3), j = (i + ri(1, 3)) % 4, a = D.v[i] > D.v[j] ? i : j, b = a === i ? j : i; return N(`Combien d’élèves de plus ont choisi ${D.s[a]} plutôt que ${D.s[b]} ?`, D.v[a] - D.v[b], `${D.s[a]} : ${D.v[a]} ; ${D.s[b]} : ${D.v[b]}. ${D.v[a]} − ${D.v[b]} = ${D.v[a] - D.v[b]}.`, { fig: barres(D) }); },
      () => { const D = donnees(), t = D.v.reduce((x, y) => x + y, 0); return N('Combien d’élèves ont répondu en tout ?', t, `On ajoute : ${D.v.join(' + ')} = ${t}.`, { fig: `<table class="au-tab"><tr><th>Sport</th>${D.s.map(x => `<td>${x.replace(/^(le |la |l’)/, '')}</td>`).join('')}</tr><tr><th>Élèves</th>${D.v.map(x => `<td>${x}</td>`).join('')}</tr></table>` }); },
      () => { const q = pick([[180, 'la moitié', 2], [90, 'le quart', 4], [120, 'le tiers', 3]]), n = 12 * ri(2, 10), a = q[0] * Math.PI / 180, x = 70 + 60 * Math.sin(a), y = 70 - 60 * Math.cos(a); return N(`${n} élèves ont répondu à une enquête. La partie foncée du diagramme représente ${q[0] === 120 ? 'un tiers' : q[0] === 90 ? 'un angle de 90°' : 'un demi-disque'} : ce sont les externes. Combien y en a-t-il ?`, n / q[2], `La partie foncée est ${q[1]} du disque : ${n} ÷ ${q[2]} = ${n / q[2]} élèves.`, { fig: `<svg viewBox="0 0 140 140" width="140" role="img" aria-label="Diagramme circulaire"><circle cx="70" cy="70" r="60" fill="#e8edf5" stroke="#1b2233" stroke-width="2"/><path d="M70 70V10A60 60 0 ${q[0] > 180 ? 1 : 0} 1 ${x} ${y}Z" fill="#3f6fb5" stroke="#1b2233" stroke-width="2"/></svg>` }); },
      () => { const D = donnees(), m = Math.max(...D.v), mi = Math.min(...D.v), h = Math.random() < 0.5, b = D.s[D.v.indexOf(h ? m : mi)]; return Q(`Quel sport est le ${h ? 'plus' : 'moins'} choisi ?`, b, D.s.filter(x => x !== b), `La barre la plus ${h ? 'haute' : 'basse'} est celle de « ${b} » : ${h ? m : mi} élèves.`, { fig: barres(D) }); },
      () => { const T = [ri(1, 4), ri(4, 7), ri(7, 10), ri(8, 11), ri(3, 7)], H = [6, 9, 12, 15, 18], i = ri(0, 4); return N(`Quelle température faisait-il à ${H[i]} h ?`, 2 * T[i], `On part de ${H[i]} h, on monte jusqu’à la courbe, puis on lit à gauche : ${2 * T[i]} °C.`, { u: '°C', fig: courbe(T, H) }); },
    ] },
    { id: 'suites', nom: 'Suites logiques', ico: '🧠', g: [
      () => { const p = ri(3, 12), a = ri(2, 40); return N(`Complète la suite : ${a} ; ${a + p} ; ${a + 2 * p} ; ${a + 3 * p} ; …`, a + 4 * p, `On ajoute ${p} à chaque fois : ${a + 3 * p} + ${p} = ${a + 4 * p}.`); },
      () => { const p = pick([0.1, 0.2, 0.5, 0.25]), a = r(ri(4, 9) + pick([0.05, 0.25, 0.5])), L = [0, 1, 2, 3].map(k => r(a - k * p)); return N(`Complète la suite : ${L.map(F).join(' ; ')} ; …`, r(a - 4 * p), `On enlève ${F(p)} à chaque fois : ${F(L[3])} − ${F(p)} = ${F(r(a - 4 * p))}.`); },
      () => { const k = pick([2, 3, 10]), a = ri(1, 5); return N(`Complète la suite : ${[0, 1, 2, 3].map(i => F(a * Math.pow(k, i))).join(' ; ')} ; …`, a * Math.pow(k, 4), `On multiplie par ${k} à chaque fois : ${F(a * Math.pow(k, 3))} × ${k} = ${F(a * Math.pow(k, 4))}.`); },
      () => { const n = pick([5, 6, 10, 20]); return N(`Avec des allumettes, on aligne des carrés collés : 4 allumettes pour 1 carré, 7 pour 2 carrés, 10 pour 3 carrés. Combien en faut-il pour ${n} carrés ?`, 3 * n + 1, `Chaque nouveau carré demande 3 allumettes de plus. 1 + ${n} × 3 = ${3 * n + 1}.`, { fig: allumettes() }); },
      () => { const n = pick([5, 6, 7, 10]); return N(`Étape 1 : 1 jeton. Étape 2 : 4 jetons. Étape 3 : 9 jetons. Les jetons forment des carrés. Combien de jetons à l’étape ${n} ?`, n * n, `À l’étape ${n}, on a ${n} rangées de ${n} jetons : ${n} × ${n} = ${n * n}.`, { fig: jetons() }); },
    ] },
    { id: 'monnaie', nom: 'Monnaie et achats', ico: '💶', g: [
      () => { const c = ri(12, 89); return N(`Je dois payer ${c} centimes. Je donne une pièce de 1 €. Combien de centimes me rend-on ?`, 100 - c, `1 € = 100 centimes : 100 − ${c} = ${100 - c} centimes.`); },
      () => { const b = pick([10, 20]), p = r(ri(21, b * 10 - 11) / 10 + pick([0, 0.05])); return N(`Un livre coûte ${p.toFixed(2).replace('.', ',')} €. Je paie avec un billet de ${b} €. Combien me rend-on ?`, r(b - p), `On complète : de ${p.toFixed(2).replace('.', ',')} à ${Math.ceil(p)}, il y a ${F(r(Math.ceil(p) - p))} ; puis de ${Math.ceil(p)} à ${b}, il y a ${b - Math.ceil(p)}. On rend ${F(r(b - p))} €.`, { u: '€' }); },
      () => { const a = ri(2, 8), p = pick([1.5, 2.5, 3.5, 4.5, 5.5]); return N(`Eva achète ${a} BD à ${p.toFixed(2).replace('.', ',')} € l’une et ${10 - a} romans à ${p.toFixed(2).replace('.', ',')} € l’un. Combien paie-t-elle ?`, 10 * p, `${a} + ${10 - a} = 10 livres au même prix : 10 × ${F(p)} = ${F(10 * p)} €.`, { u: '€' }); },
      () => { const c = pick([10, 20, 50]), e = ri(1, 6); return N(`Combien faut-il de pièces de ${c} centimes pour faire ${e} € ?`, e * 100 / c, `1 € = ${100 / c} pièces de ${c} centimes, donc ${e} € = ${e} × ${100 / c} = ${e * 100 / c} pièces.`); },
      () => { const n = pick([3, 4, 5, 6]), p = ri(2, 9) / 2; return N(`${n} stylos coûtent ${F(n * p)} €. Quel est le prix d’un stylo ?`, p, `On partage : ${F(n * p)} ÷ ${n} = ${F(p)} €.`, { u: '€' }); },
    ] },
    { id: 'volumes', nom: 'Volumes en cubes', ico: '📦', g: [
      () => { const L = ri(2, 5), l = ri(2, 3), h = ri(2, 4); return N('Chaque petit cube a pour volume 1 cm³. Quel est le volume de ce pavé droit plein ?', L * l * h, `Une couche contient ${L} × ${l} = ${L * l} cubes, et il y a ${h} couches : ${L * l} × ${h} = ${L * l * h} cm³.`, { u: 'cm³', fig: cubes(Array.from({ length: l }, () => Array(L).fill(h))) }); },
      () => { const A = shuffle([3, 2, 1]).concat(pick([1, 2])), t = A.reduce((x, y) => x + y, 0); return N('Combien de petits cubes contient cette construction ?', t, `On compte colonne par colonne, de gauche à droite : ${A.join(' + ')} = ${t}.`, { fig: cubes([A]) }); },
      () => { const c = ri(2, 5); return N(`Un grand cube est fait de petits cubes de 1 cm de côté. Son arête mesure ${c} cm. Combien contient-il de petits cubes ?`, c * c * c, `Une couche : ${c} × ${c} = ${c * c}. Il y a ${c} couches : ${c * c} × ${c} = ${c * c * c}.`); },
      () => { const a = pick([4, 6, 8, 10, 12]), h = ri(2, 6); return N(`Une boîte contient ${a * h} cubes de 1 cm³, rangés en couches de ${a} cubes. Combien y a-t-il de couches ?`, h, `${a * h} ÷ ${a} = ${h} couches.`); },
    ] },
    { id: 'proba', nom: 'Probabilités', ico: '🎲', g: [
      () => { const a = ri(1, 6), b = ri(1, 6), c = b === a ? b + 1 : b; return Q(`Un sac contient ${pl(a, 'boule')} noire${a > 1 ? 's' : ''} et ${pl(c, 'boule')} blanche${c > 1 ? 's' : ''}, indiscernables au toucher. On en tire une au hasard. Quelle est la probabilité qu’elle soit noire ?`, frac(a, a + c), [frac(a, c), frac(c, a + c), frac(1, a + c), frac(1, a)].filter(x => x !== frac(a, a + c) && !(a === 1 && x === frac(1, 1))), `Il y a ${a} boule${a > 1 ? 's' : ''} noire${a > 1 ? 's' : ''} sur ${a} + ${c} = ${a + c} boules en tout : ${frac(a, a + c)}.`); },
      () => { const q = pick([['Obtenir 7 en lançant un dé classique à 6 faces.', 'impossible', 'Un dé classique porte les nombres de 1 à 6. La probabilité est 0.'], ['Obtenir un nombre plus petit que 10 avec un dé classique à 6 faces.', 'certain', 'Tous les résultats, de 1 à 6, conviennent. La probabilité est 1.'], ['Obtenir pile en lançant une pièce équilibrée.', 'possible, une chance sur deux', 'Il y a 2 résultats, qui ont autant de chances : la probabilité est 1/2.'], ['Obtenir un nombre pair avec un dé équilibré à 6 faces.', 'possible, une chance sur deux', '2, 4 et 6 conviennent : 3 résultats sur 6, donc une chance sur deux.'], ['Le lendemain d’un lundi sera un mardi.', 'certain', 'C’est toujours vrai : la probabilité est 1.'], ['Tirer une boule verte dans un sac qui ne contient que des boules rouges.', 'impossible', 'Il n’y a aucune boule verte : la probabilité est 0.']]); return Q(`Cet événement est… « ${q[0]} »`, q[1], ['impossible', 'certain', 'possible, une chance sur deux'].filter(x => x !== q[1]), q[2]); },
      () => { const q = pick([['un 6', 1, 'seul le 6 convient'], ['un nombre pair', 3, '2, 4 et 6 conviennent'], ['un nombre plus grand que 4', 2, '5 et 6 conviennent'], ['un nombre inférieur ou égal à 5', 5, '1, 2, 3, 4 et 5 conviennent'], ['un multiple de 3', 2, '3 et 6 conviennent']]); return N(`On lance un dé équilibré à 6 faces. La probabilité d’obtenir ${q[0]} est ${frac('?', 6)}. Quel est le numérateur ?`, q[1], `Sur 6 résultats possibles, ${q[2]} : ${frac(q[1], 6)}.`); },
      () => { const a = ri(1, 3), b = a + ri(2, 4), c = b + ri(1, 3), K = shuffle(['rouge', 'bleue', 'verte']), L = shuffle([[K[0], a], [K[1], b], [K[2], c]]); return Q(`Un sac contient ${L.map(x => `${x[1]} boule${x[1] > 1 ? 's' : ''} ${x[0]}${x[1] > 1 ? 's' : ''}`).join(', ')}. On tire une boule au hasard. Quelle couleur a le plus de chances de sortir ?`, K[2], [K[0], K[1]], `Les boules ${K[2]}s sont les plus nombreuses (${c}). Les autres couleurs restent possibles, mais moins probables.`); },
    ] },
    { id: 'programmes', nom: 'Programmes et robots', ico: '🤖', g: [
      () => { const x = ri(2, 9), m = ri(2, 5), a = ri(1, 12); return N(`Programme : choisir un nombre ; le multiplier par ${m} ; ajouter ${a}. Quel résultat obtient-on avec ${x} ?`, m * x + a, `${x} × ${m} = ${m * x}, puis ${m * x} + ${a} = ${m * x + a}.`); },
      () => { const n = ri(3, 8), p = ri(2, 9), d = ri(0, 10); return N(`Un lutin part de ${d}. Programme : « répéter ${n} fois : ajouter ${p} ». À quel nombre arrive-t-il ?`, d + n * p, `${n} fois ${p} = ${n * p}. ${d} + ${n * p} = ${d + n * p}.`); },
      () => { const c = pick([[4, 90, 'carré'], [3, 120, 'triangle équilatéral'], [6, 60, 'hexagone']]), l = 10 * ri(2, 9); return N(`« Répéter ${c[0]} fois : avancer de ${l} pas, tourner de ${c[1]}°. » Le robot trace un ${c[2]}. Combien de pas fait-il en tout ?`, c[0] * l, `Il avance ${c[0]} fois de ${l} pas : ${c[0]} × ${l} = ${c[0] * l}.`); },
      () => { const D = ['le nord', 'l’est', 'le sud', 'l’ouest'], i = ri(0, 3), n = ri(1, 3), dr = Math.random() < 0.5, j = (i + (dr ? n : 4 - n)) % 4; return Q(`Un robot regarde vers ${D[i]}. Il tourne ${n} fois d’un quart de tour vers la ${dr ? 'droite' : 'gauche'}. Vers où regarde-t-il ?`, D[j], D.filter(x => x !== D[j]), `En tournant vers la droite, on passe du nord à l’est, puis au sud, puis à l’ouest. Vers la gauche, c’est l’inverse. ${Array.from({ length: n + 1 }, (_, k) => D[(i + (dr ? k : 4 - k)) % 4]).join(' → ')}.`, { fig: robot(i) }); },
      () => { const x0 = ri(0, 1), y0 = ri(0, 1), a = ri(1, 3), b = ri(1, 2), L = [[x0 + a, y0 + b], [x0 + b, y0 + a], [x0 + a, y0], [x0, y0 + b]].filter((p, i, t) => t.findIndex(q => q[0] === p[0] && q[1] === p[1]) === i), T = shuffle(L), nom = 'ABCD', k = T.findIndex(p => p[0] === x0 + a && p[1] === y0 + b); return Q(`Le robot R avance de ${a} carreau${a > 1 ? 'x' : ''} vers la droite, puis de ${b} carreau${b > 1 ? 'x' : ''} vers le haut. Sur quel point arrive-t-il ?`, nom[k], [...nom].slice(0, T.length).filter((_, i) => i !== k), `${a} vers la droite, puis ${b} vers le haut : il arrive sur ${nom[k]}.`, { fig: grille(x0, y0, T) }); },
      () => { const x = ri(3, 12), a = ri(2, 9); return N(`Programme : choisir un nombre ; ajouter ${a} ; multiplier par 2. On obtient ${2 * (x + a)}. Quel nombre avait-on choisi ?`, x, `On remonte le programme : ${2 * (x + a)} ÷ 2 = ${x + a}, puis ${x + a} − ${a} = ${x}.`); },
    ] },
  ];
  // les familles suivent les domaines du programme de 6e
  const FAMILLES = [['Calcul mental', ['complements', 'presque', 'double', 'tables', 'astuces', 'manquant', 'odg']], ['Nombres entiers et décimaux', ['numeration', 'x10', 'comparer', 'graduee', 'decimaux', 'division']], ['Fractions', ['fractions', 'fracdec']], ['Proportionnalité et problèmes', ['fois', 'pourcent', 'monnaie', 'problemes']], ['Grandeurs et mesures', ['horloge', 'durees', 'mesures', 'aires', 'volumes']], ['Géométrie', ['figures', 'solides']], ['Données et probabilités', ['donnees', 'proba']], ['Logique et programmation', ['suites', 'programmes']]];
  const TH = Object.fromEntries(THEMES.map(t => [t.id, t]));

  // ---------- stockage local
  const ST = { lire() { try { return JSON.parse(localStorage.getItem('auto6e') || '{}'); } catch (e) { return {}; } }, ecrire(d) { try { localStorage.setItem('auto6e', JSON.stringify(d)); } catch (e) {} } };
  // ---------- les ceintures : 10 questions choisies pour leur difficulté, gagnée à partir de 8 bonnes réponses
  // q : { thème: [numéros des générateurs] } ; t : coefficient du chrono (0 = sans chrono)
  const CEINTURES = [
    { nom: 'blanche', col: '#ffffff', titre: 'Je m’échauffe', txt: 'compléments à 100, doubles, petites tables, lire l’heure, solides', t: 0,
      q: { complements: [0, 1, 3], double: [0, 1], tables: [0], numeration: [0, 2, 5], horloge: [0], solides: [0], fois: [0], donnees: [0, 4], manquant: [0], suites: [0], programmes: [0], monnaie: [0], presque: [2] } },
    { nom: 'jaune', col: '#f8dc4a', titre: 'Je prends confiance', txt: 'ajouter 9 ou 99, tables à trous, triangles codés, durées, aires', t: 0,
      q: { presque: [0], tables: [1, 2, 4], double: [5, 7], numeration: [1, 8], figures: [0, 7], durees: [0, 1], division: [2], fois: [3], mesures: [2, 4, 6], horloge: [1, 3], aires: [0], volumes: [1], monnaie: [3], programmes: [1, 4], x10: [4] } },
    { nom: 'orange', col: '#f39237', titre: 'J’accélère', txt: '× 10 et ÷ 100, calculs astucieux, fractions, périmètres, angles', t: 1.5,
      q: { presque: [1, 3], tables: [3, 5], astuces: [0, 5, 6], x10: [0, 1], fracdec: [0, 5], fractions: [3, 5, 8], comparer: [3, 5], mesures: [3, 8], figures: [1, 3, 5], problemes: [1, 2, 8], manquant: [1, 4, 6], horloge: [2, 4], division: [1, 4, 6], double: [6], solides: [2], suites: [2, 4], proba: [1, 3], volumes: [0], pourcent: [4], numeration: [6, 7], durees: [6, 7] } },
    { nom: 'verte', col: '#3f9d5a', titre: 'Je deviens solide', txt: 'nombres décimaux, fractions égales, droite graduée, diagrammes', t: 1.5,
      q: { double: [2, 3], fractions: [0, 2, 6, 7, 9], fracdec: [1, 2, 3, 6], decimaux: [0, 3, 5, 7, 9], comparer: [0, 4, 7], graduee: [0, 1, 3], division: [0, 5], numeration: [3], fois: [1, 4], durees: [2, 5], pourcent: [1, 7], mesures: [5, 7, 9], donnees: [1, 3, 5], figures: [4, 6], aires: [5], monnaie: [2, 4], complements: [4], proba: [2], programmes: [2, 3], astuces: [9], manquant: [3, 5], presque: [4], problemes: [9] } },
    { nom: 'bleue', col: '#2f62b8', titre: 'Je suis expert', txt: 'pourcentages, conversions, arrondis, ordres de grandeur', t: 1,
      q: { decimaux: [1, 2, 6, 8], astuces: [2, 4, 7, 8, 10], x10: [2, 3, 5], comparer: [1, 2, 6, 8], fractions: [4, 10], pourcent: [0, 2, 5, 6], mesures: [0, 1, 10], figures: [2], aires: [1, 3, 7], solides: [1], complements: [2], double: [4], problemes: [0, 7], odg: [0, 1, 4], durees: [3, 8], fracdec: [4, 7, 8], manquant: [2], donnees: [2], numeration: [4], graduee: [2], suites: [1], proba: [0], monnaie: [1], volumes: [2, 3], division: [7] } },
    { nom: 'noire', col: '#20242e', titre: 'Je relève le grand défi', txt: 'sommes de fractions, énigmes, pièges de vocabulaire, conversions d’aires', t: 1,
      q: { decimaux: [4], astuces: [1, 3, 11], fractions: [1], aires: [2, 4, 6], problemes: [3, 4, 5, 6], pourcent: [3, 8], fois: [2], durees: [3, 4], odg: [2, 3], division: [3, 7], x10: [2, 6], comparer: [2], suites: [3], programmes: [5] } },
  ];
  const REUSSI = 8;
  const gagnee = (d, k) => ((d.cb || {})[k] || 0) >= REUSSI;
  const plusHaute = d => { for (let k = 5; k >= 0; k--) if (gagnee(d, k)) return k; return -1; };
  const conseillee = d => { for (let k = 0; k < 6; k++) if (!gagnee(d, k)) return k; return 5; };
  function tirerCeinture(k) { // 10 types de questions différents, jamais plus de deux du même thème
    const L = shuffle(Object.entries(CEINTURES[k].q).flatMap(([id, g]) => g.map(n => [id, n]))), nb = {}, R = [];
    for (const [id, n] of L) if (R.length < 10 && (nb[id] || 0) < 2) { const q = generer(id, n); if (q) { R.push(q); nb[id] = (nb[id] || 0) + 1; } }
    return R;
  }
  const dessinCeinture = (c, w = 96) => `<svg viewBox="0 0 120 52" width="${w}" aria-hidden="true"><g fill="${c}" stroke="#1b2233" stroke-width="3" stroke-linejoin="round"><path d="M4 12h112v15H4z"/><path d="M54 26L34 48h15l15-20zM66 26L86 48H71L56 28z"/><rect x="48" y="7" width="24" height="25" rx="6"/></g></svg>`;
  // le hibou du dojo porte la plus haute ceinture gagnée
  const hibouDojo = (c, w = 120) => `<svg viewBox="0 0 140 150" width="${w}" class="au-hib" aria-hidden="true"><g stroke="#5a3e1b" stroke-width="4" stroke-linejoin="round"><ellipse cx="70" cy="86" rx="50" ry="58" fill="#f4e3c4"/><path d="M36 46L28 10L56 32M104 46L112 10L84 32" fill="#f4e3c4"/><path d="M22 92Q70 74 118 92Q122 130 96 142H44Q18 130 22 92z" fill="#fff"/><path d="M40 86L74 118M100 86L62 122" fill="none" stroke-width="3"/><circle cx="52" cy="60" r="17" fill="#fff"/><circle cx="88" cy="60" r="17" fill="#fff"/><path d="M63 74L70 86L77 74z" fill="#e8a33a" stroke-width="2"/></g><circle cx="55" cy="62" r="7" fill="#1b2233"/><circle cx="85" cy="62" r="7" fill="#1b2233"/><circle cx="57" cy="59" r="2.2" fill="#fff"/><circle cx="87" cy="59" r="2.2" fill="#fff"/><g fill="${c}" stroke="#1b2233" stroke-width="2.5" stroke-linejoin="round"><path d="M21 113Q70 124 119 113L118 125Q70 136 22 125z"/><path d="M64 128L52 147h11l9-16zM76 128L88 147H77L68 131z"/><rect x="60" y="114" width="20" height="18" rx="5"/></g></svg>`;

  // les étoiles d'un thème : +1 par bonne réponse, −1 par erreur (jamais sous 0)
  const SEUILS = [5, 12, 25];
  const points = (d, id) => { const v = (d.th || {})[id] || [0, 0]; return (d.pt || {})[id] ?? Math.max(0, v[0] - v[1]); };
  const etoiles = n => SEUILS.filter(x => n >= x).length;
  const jourLocal = (dec = 0) => { const j = new Date(); j.setDate(j.getDate() - dec); return `${j.getFullYear()}-${deux(j.getMonth() + 1)}-${deux(j.getDate())}`; };
  const suite = d => d.fl && (d.fl.j === jourLocal() || d.fl.j === jourLocal(1)) ? d.fl.n : 0;
  function noter(id, ok) {
    const d = ST.lire(); d.pt = d.pt || {}; d.th = d.th || {};
    const av = points(d, id); d.pt[id] = Math.max(0, av + (ok ? 1 : -1));
    if (P && etoiles(d.pt[id]) > etoiles(av)) P.gagne = [etoiles(d.pt[id]), TH[id].nom];
    const v = d.th[id] || [0, 0]; v[ok ? 0 : 1]++; d.th[id] = v;
    if (!d.fl || d.fl.j !== jourLocal()) d.fl = { j: jourLocal(), n: suite(d) + 1 };
    ST.ecrire(d);
  }
  // les thèmes ratés reviennent plus souvent
  function poidsTheme(id) { const v = ((ST.lire().th || {})[id]) || [0, 0]; return 1 + 2 * v[1] / (v[0] + v[1] + 1); }
  function tirerTheme(ids) { const P = ids.map(poidsTheme), t = P.reduce((s, x) => s + x, 0); let x = Math.random() * t; for (let i = 0; i < ids.length; i++) { x -= P[i]; if (x <= 0) return ids[i]; } return ids[0]; }
  // les grands nombres des énoncés et corrections sont écrits avec des espaces (3 960, 12 500…)
  const espaces = t => String(t).replace(/(^|[^\d,.])(\d{4,})(?![\d,.]\d)/g, (m, a, n) => a + F(+n));
  const euros = t => t.replace(/(?<a>\d,\d)(?<b>\s€)/g, '$<a>0$<b>'); // 1,3 € s'écrit 1,30 €
  function generer(id, n) { for (let k = 0; k < 20; k++) { try { const q = (n === undefined ? pick(TH[id].g) : TH[id].g[n])(); if (q && (q.c || Number.isFinite(q.a))) return { ...q, e: euros(espaces(q.e)), x: euros(espaces(q.x)), th: id }; } catch (e) { console.warn(e); } } return null; }
  // générateur pseudo-aléatoire « graine » (même défi du jour pour toute la classe)
  function graine(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function avecGraine(seed, f) { const old = Math.random; Math.random = graine(seed); try { return f(); } finally { Math.random = old; } }

  // ---------- page d'accueil des automatismes
  let P = null, chrono = null;
  function stop() { clearInterval(chrono); chrono = null; const b = document.getElementById('au-temps'); if (b) { const w = getComputedStyle(b).width; b.style.transition = 'none'; b.style.width = w; } }
  function page() {
    stop(); document.title = 'Automatismes – Maths 6e';
    const d = ST.lire(), dj = (d.jour || {})[new Date().toISOString().slice(0, 10)], choisis = d.v === 3 && d.sel ? d.sel : [];
    const haut = plusHaute(d), cons = conseillee(d), fl = suite(d);
    let k = Number.isInteger(d.cs) && !gagnee(d, d.cs) ? d.cs : cons;
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Automatismes']])}
      <section class="au-dojo">${hibouDojo(haut < 0 ? '#ffffff' : CEINTURES[haut].col)}
        <div><h1>Le dojo des automatismes</h1>
        <p>${haut < 0 ? 'Choisis ta ceinture et réponds à 10 questions. <b>Avec 8 bonnes réponses, elle est à toi !</b>' : haut === 5 && cons === 5 && gagnee(d, 5) ? 'Tu as gagné toutes les ceintures, bravo ! Garde la forme avec le défi du jour.' : `Ta plus haute ceinture : <b>${CEINTURES[haut].nom}</b>. Prochain objectif : la <b>${CEINTURES[cons].nom}</b> !`}</p>
        ${fl > 1 ? `<p class="au-flamme">🔥 ${fl} jours de suite</p>` : ''}</div></section>
      <h2 id="au-h-c">Choisis ta ceinture</h2>
      <div class="au-ceintures" role="radiogroup" aria-labelledby="au-h-c">${CEINTURES.map((c, i) => { const b = (d.cb || {})[i]; return `<button class="au-cb" role="radio" data-k="${i}">${dessinCeinture(c.col)}<b>${c.nom[0].toUpperCase() + c.nom.slice(1)}</b><span>${gagnee(d, i) ? `✔ gagnée (${b}/10)` : b !== undefined ? `meilleur : ${b}/10` : i === cons ? 'commence ici' : `niveau ${i + 1}`}</span></button>`; }).join('')}</div>
      <div class="au-choisie" id="au-choisie" aria-live="polite"></div>
      <h2>Ou joue autrement</h2>
      <div class="au-modes">
        <button class="au-mode au-jour" data-m="jour"><span class="au-m-ico">📅</span><b>Le défi du jour</b><span>${dj !== undefined ? `Fait aujourd’hui : <b>${dj} / 10</b>. Reviens demain !` : 'Les mêmes 10 questions pour toute la classe. Compare ton score !'}</span></button>
        <button class="au-mode au-course" data-m="course"><span class="au-m-ico">🏃</span><b>La course aux nombres</b><span>10 questions surprises contre la montre.${d.record ? ` Ton record : <b>${d.record} / 10</b>.` : ''}</span></button>
      </div>
      <details class="au-perso" ${d.pv ? 'open' : ''}><summary>🎛️ Je choisis mes thèmes <span>sans chrono, à mon rythme</span></summary>
        <label class="au-tout"><input type="checkbox" id="au-tout"><b id="au-tout-t">Tout cocher</b><span id="au-nb"></span></label>
        ${FAMILLES.map(([nom, ids], f) => `<div class="au-fam"><label class="au-tout au-tf"><input type="checkbox" data-f="${f}"><b>${nom}</b></label><div class="au-themes">${ids.map(id => { const e = etoiles(points(d, id)); return `<label class="au-th"><input type="checkbox" value="${id}" ${choisis.includes(id) ? 'checked' : ''}><span class="au-th-ico">${TH[id].ico}</span><span class="au-th-t">${TH[id].nom}</span><span class="au-et" title="${e} étoile${e > 1 ? 's' : ''} sur 3" aria-label="${e} étoile${e > 1 ? 's' : ''} sur 3">${'★'.repeat(e)}<i>${'☆'.repeat(3 - e)}</i></span></label>`; }).join('')}</div></div>`).join('')}
        <p class="note">Les étoiles se gagnent avec les bonnes réponses : ${SEUILS.join(', ')} points. Une erreur enlève un point.</p>
        <div class="au-go"><button class="btn" id="au-libre">C’est parti !</button></div>
      </details>
      <p><button class="lien" id="au-raz">Effacer mes résultats</button></p>
      <p class="note">Ces thèmes s’appuient sur la liste officielle des automatismes de 6e. Pour en faire encore plus : <a href="https://mathsmentales.net/automatismes-6e.html" target="_blank" rel="noopener">MathsMentales 6e</a>, les <a href="https://www.mathgm.fr/public_html/public_html/index.php/course-aux-nombres/can-coopmaths/377-can-6ieme" target="_blank" rel="noopener">courses aux nombres 6e sur MathALÉA</a> et les <a href="https://mathsapiens.fr/can.html" target="_blank" rel="noopener">vrais sujets du concours, avec corrigés</a>.</p>`;
    const app = $('#app');
    // la ceinture choisie
    const choisir = i => {
      k = i; const c = CEINTURES[i];
      app.querySelectorAll('.au-cb').forEach((b, j) => { b.setAttribute('aria-checked', j === i); b.tabIndex = j === i ? 0 : -1; });
      $('#au-choisie').innerHTML = `<div><b>Ceinture ${c.nom} : ${c.titre}</b><span>${c.txt[0].toUpperCase() + c.txt.slice(1)}.</span><span>${c.t === 0 ? '🐢 Sans chrono' : c.t > 1 ? '⏱️ Chrono tranquille' : '⏱️ Chrono rapide'} · 10 questions · ${REUSSI} bonnes réponses pour gagner</span></div><button class="btn" id="au-partir">C’est parti !</button>`;
      $('#au-partir').onclick = () => { const d2 = ST.lire(); d2.cs = k; ST.ecrire(d2); lancer('ceinture', k); };
    };
    app.querySelectorAll('.au-cb').forEach((b, i) => {
      b.onclick = () => { choisir(i); $('#au-choisie').scrollIntoView({ block: 'nearest' }); };
      b.onkeydown = e => { const m = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (m) { e.preventDefault(); const j = (i + m + 6) % 6; choisir(j); app.querySelectorAll('.au-cb')[j].focus(); } };
    });
    choisir(k);
    app.querySelectorAll('.au-mode').forEach(b => b.onclick = () => lancer(b.dataset.m, THEMES.map(t => t.id)));
    // les thèmes ; cases « tout » : cochée = tout, tiret = une partie, vide = rien
    const sel = () => [...app.querySelectorAll('.au-th input:checked')].map(i => i.value);
    const save = () => { const d2 = ST.lire(); d2.sel = sel(); d2.v = 3; ST.ecrire(d2); };
    const cases = f => [...app.querySelectorAll('.au-th input')].filter(i => f === null || FAMILLES[f][1].includes(i.value));
    const maj = () => {
      app.querySelectorAll('.au-tout input').forEach(m => { const L = cases(m.dataset.f ? +m.dataset.f : null), n = L.filter(i => i.checked).length; m.checked = n === L.length; m.indeterminate = n > 0 && n < L.length; });
      const n = sel().length; $('#au-tout-t').textContent = n === THEMES.length ? 'Tout décocher' : 'Tout cocher'; $('#au-nb').textContent = `${n} thème${n > 1 ? 's' : ''} sur ${THEMES.length}`;
      $('#au-libre').disabled = !n; $('#au-libre').textContent = n ? `C’est parti ! (${n} thème${n > 1 ? 's' : ''})` : 'Coche au moins un thème';
    };
    app.querySelectorAll('.au-th input').forEach(i => i.onchange = () => { save(); maj(); });
    app.querySelectorAll('.au-tout input').forEach(m => m.onchange = () => { cases(m.dataset.f ? +m.dataset.f : null).forEach(i => i.checked = m.checked); save(); maj(); });
    maj();
    app.querySelector('.au-perso').ontoggle = e => { const d2 = ST.lire(); d2.pv = e.target.open ? 1 : 0; ST.ecrire(d2); };
    $('#au-libre').onclick = () => lancer('libre', sel());
    $('#au-raz').onclick = () => { if (confirm('Effacer toutes tes ceintures, tes étoiles et tes records ?')) { ST.ecrire({}); page(); } };
  }

  // ---------- une partie
  function lancer(mode, ids) {
    stop();
    let L;
    if (mode === 'jour') { const j = new Date(), s = j.getFullYear() * 10000 + (j.getMonth() + 1) * 100 + j.getDate(); L = avecGraine(s, () => shuffle(THEMES.map(t => t.id)).slice(0, 10).map(generer)); }
    else if (mode === 'course') { const vus = []; L = []; for (let i = 0; i < 10; i++) { let id = tirerTheme(ids); if (vus.slice(-2).includes(id) && ids.length > 2) id = tirerTheme(ids.filter(x => !vus.slice(-2).includes(x))); vus.push(id); L.push(generer(id)); } }
    else if (mode === 'ceinture') L = tirerCeinture(ids);
    else L = null; // libre : questions tirées au fil de l'eau
    P = { mode, ids, L, i: 0, res: [], serie: 0, max: mode === 'libre' ? Infinity : 10 };
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Automatismes', '#/automatismes'], [{ course: 'Course aux nombres', jour: 'Défi du jour', libre: 'Entraînement', ceinture: 'Ceinture ' + (CEINTURES[ids] || {}).nom }[mode]]])}
      <div class="au-jeu">
        ${mode === 'ceinture' ? `<div class="au-bandeau">${dessinCeinture(CEINTURES[ids].col, 70)}<b>Ceinture ${CEINTURES[ids].nom}</b></div>` : ''}
        <div class="au-haut"><span id="au-info"></span><span id="au-serie" class="au-serie"></span><button class="lien" id="au-stop">✖ ${mode === 'libre' ? 'Terminer' : 'Arrêter'}</button></div>
        <div class="au-points" id="au-points">${mode === 'libre' ? '' : Array.from({ length: 10 }, (_, k) => `<span data-k="${k}"></span>`).join('')}</div>
        ${mode === 'libre' || (mode === 'ceinture' && !CEINTURES[ids].t) ? '' : '<div class="tb-barre"><div id="au-temps"></div></div>'}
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
      <button class="lien au-passe" id="au-passe">Je ne sais pas, montre-moi</button>
      <div class="au-retour" id="au-retour" aria-live="assertive"></div>`;
    if (q.c) $('#au-carte').querySelectorAll('.au-choix button').forEach(b => b.onclick = () => repondre(q.c[+b.dataset.k], b));
    else { $('#au-carte').querySelector('form').onsubmit = e => { e.preventDefault(); const v = $('#au-rep').value.trim(); if (v) repondre(v); }; setTimeout(() => $('#au-rep') && $('#au-rep').focus(), 30); }
    $('#au-passe').onclick = () => { if (P && P.q) { P.passe = true; repondre(null); } };
    const coef = P.mode === 'libre' ? 0 : P.mode === 'ceinture' ? CEINTURES[P.ids].t : 1;
    if (coef) {
      const T = Math.round(tempsPour(q) * coef); let reste = T; const bar = $('#au-temps'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${T}s linear`; bar.style.width = '0%';
      chrono = setInterval(() => { reste--; if (reste <= 0) { stop(); repondre(null); } }, 1000);
    }
  }
  // la réponse attendue, écrite comme l'élève doit l'écrire
  function affiche(q) {
    if (q.c) return q.a;
    if (q.t === 'heure') { const t = q.a % 1440; return `${Math.floor(t / 60)} h ${deux(t % 60)}`; }
    if (q.t === 'hm') return `${Math.floor(q.a / 60)} h ${q.a % 60} min`;
    if (q.u === '€' && !Number.isInteger(q.a)) return q.a.toFixed(2).replace('.', ',') + ' €';
    return F(q.a) + (q.u ? (q.u === '°' ? '' : ' ') + q.u : '');
  }
  // lit « 17 h 05 », « 17h », « 17:05 », « 1 h 30 min »… ; renvoie des minutes, ou NaN
  function lireHeure(v) { const m = String(v).trim().match(/^(\d{1,2})\s*(?:h|H|:)\s*(\d{1,2})?\s*(?:min|mn)?\.?$/); return m ? +m[1] * 60 + (m[2] ? +m[2] : 0) : NaN; }
  function juste(q, v) {
    if (q.c) return v === q.a;
    if (q.t === 'heure' || q.t === 'hm') { const x = lireHeure(v); if (isNaN(x)) return null; return q.t === 'heure' ? x % 1440 === q.a % 1440 : x === q.a; }
    const x = U.parseNum(String(v).replace(/\s*(cm³|mm²|cm²|dm²|m²|centimes?|°C?|cm|mm|km|dm|m|kg|g|mg|cl|ml|dl|l|min|s|h|€|%|ans?)\.?\s*$/i, '').trim());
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
    return `${ok ? `<span class="ok">✅ ${U.pick(['Bravo !', 'Exact !', 'Parfait !', 'Bien joué !'])}</span>` : `<span class="ko">${v === null ? (P && P.passe ? '👀 Regarde bien la méthode.' : '⏰ Temps écoulé !') : '❌ Ce n’est pas ça.'}</span>`}
      <div class="au-expl">${ok ? '' : `<div class="au-rep">La bonne réponse est <b>${bonne}</b>${v === null ? '' : ` (tu as répondu ${q.c ? v : esc(v)})`}.</div>`}${d ? `<div class="au-diag">🔎 ${d}</div>` : ''}<div><b>💡 Méthode :</b> ${q.x}</div></div>`;
  }
  function repondre(v, bouton) {
    if (!P || !P.q) return;
    const q = P.q, ok = v === null ? false : juste(q, v);
    if (ok === null) { $('#au-retour').innerHTML = `<span class="ko">${q.t === 'heure' ? 'Écris l’heure ainsi : 17 h 05.' : q.t === 'hm' ? 'Écris la durée ainsi : 1 h 30 min.' : 'Écris un nombre (avec une virgule pour les décimaux).'}</span>`; return; }
    stop(); P.q = null;
    noter(q.th, ok);
    P.res.push({ q, v, ok, passe: P.passe }); P.serie = ok ? P.serie + 1 : 0; serieAff();
    const pt = $('#au-points').querySelector(`[data-k="${P.i}"]`); if (pt) pt.className = ok ? 'ok' : 'ko';
    $('#au-carte').querySelectorAll('button, input').forEach(b => b.disabled = true);
    if (bouton) bouton.classList.add(ok ? 'choisi-ok' : 'choisi-ko');
    if (q.c && !ok) $('#au-carte').querySelectorAll('.au-choix button').forEach(b => { if (q.c[+b.dataset.k] === q.a) b.classList.add('choisi-ok'); });
    // bonne réponse en course : on enchaîne vite ; sinon (ou en entraînement) : correction tout de suite, et l'élève passe quand il a lu
    if (ok && P.mode !== 'libre') { $('#au-retour').innerHTML = corrige(q, v, true).replace(/<div class="au-expl">[\s\S]*$/, ''); setTimeout(() => { if (P && document.getElementById('au-retour')) { P.i++; suivante(); } }, 700); return; }
    $('#au-retour').innerHTML = corrige(q, v, ok) + `<button class="btn" id="au-suiv">${P.i + 1 >= P.max ? 'Voir mon résultat →' : 'Question suivante →'}</button>`;
    P.passe = false; $('#au-passe').hidden = true;
    $('#au-suiv').onclick = () => { P.i++; suivante(); }; $('#au-suiv').focus();
  }
  function serieAff() { const s = $('#au-serie'); if (s) s.innerHTML = P.mode === 'libre' && P.gagne && P.gagne[2] !== 1 ? (P.gagne[2] = 1, `${'★'.repeat(P.gagne[0])} gagnée${P.gagne[0] > 1 ? 's' : ''} !`) : P.serie >= 3 ? `🔥 ${P.serie} d’affilée` : ''; }
  function fin(arret) {
    stop(); if (!P) return; const p = P; P = null;
    const ok = p.res.filter(x => x.ok).length, n = p.res.length;
    if (p.mode === 'jour' && !arret) { const d = ST.lire(); d.jour = d.jour || {}; const k = new Date().toISOString().slice(0, 10); d.jour[k] = Math.max(d.jour[k] || 0, ok); ST.ecrire(d); }
    if (p.mode === 'course' && !arret) { const d = ST.lire(); d.record = Math.max(d.record || 0, ok); ST.ecrire(d); }
    const C = p.mode === 'ceinture' ? CEINTURES[p.ids] : null; let nouvelle = false;
    if (C && !arret) { const d = ST.lire(); d.cb = d.cb || {}; nouvelle = ok >= REUSSI && !gagnee(d, p.ids); d.cb[p.ids] = Math.max(d.cb[p.ids] || 0, ok); ST.ecrire(d); }
    const rec = ST.lire().record || 0, reussi = C && !arret && ok >= REUSSI, suiv = C && p.ids < 5 ? CEINTURES[p.ids + 1] : null;
    const msg = !n ? 'Tu n’as répondu à aucune question.' : reussi ? (nouvelle ? 'Elle est à toi ! Le hibou la porte déjà.' : 'Tu confirmes ta ceinture, bravo !') : C && !arret ? `Il te manque ${REUSSI - ok} bonne${REUSSI - ok > 1 ? 's' : ''} réponse${REUSSI - ok > 1 ? 's' : ''}. Lis les corrections, puis réessaie.` : ok === n ? '🏆 Parfait ! Sans faute !' : ok / n >= 0.7 ? '👍 Très bien ! Regarde la correction de tes erreurs.' : ok / n >= 0.4 ? '💪 C’est un bon début. Lis bien les corrections, puis rejoue.' : '🌱 Pas facile ! Entraîne-toi sans chrono, avec la correction après chaque question.';
    const ko = p.res.filter(x => !x.ok), bons = p.res.filter(x => x.ok), faibles = [...new Set(ko.map(x => x.q.th))];
    const ligne = x => `<li class="${x.ok ? 'ok' : 'ko'}"><div class="au-c-q">${x.q.e}</div>${x.q.fig ? `<div class="au-fig petit">${x.q.fig}</div>` : ''}<div>Bonne réponse : <b>${affiche(x.q)}</b>${x.ok ? '' : ` · ta réponse : ${x.v === null ? `<i>${x.passe ? 'passée' : 'temps écoulé'}</i>` : x.q.c ? x.v : esc(x.v)}`}</div><div class="au-expl">${!x.ok && !x.q.t && diag(x.q, x.v) ? `🔎 ${diag(x.q, x.v)}<br>` : ''}💡 ${x.q.x}</div></li>`;
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Automatismes', '#/automatismes'], ['Résultat']])}
      <div class="au-fin ${reussi ? 'au-gagne' : ''}">
      ${nouvelle ? `<div class="au-confettis" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 41) % 100}%;background:${['#f8dc4a', '#f39237', '#3f9d5a', '#2f62b8', '#c2417c'][i % 5]};animation-delay:${(i % 8) * 0.12}s"></i>`).join('')}</div>` : ''}
      ${C ? `<div class="au-fin-h">${reussi ? hibouDojo(C.col, 130) : dessinCeinture(C.col, 120)}</div>` : ''}
      <h1>${C ? (reussi ? `Ceinture ${C.nom} ${nouvelle ? 'gagnée' : 'confirmée'} !` : `Ceinture ${C.nom}`) : p.mode === 'jour' ? '📅 Défi du jour' : p.mode === 'course' ? '🏃 Course aux nombres' : '🎯 Entraînement'} <span class="score">${ok} / ${n}</span></h1>
      <p class="big">${msg}${p.mode === 'course' ? ` <span class="small">(record : ${rec} / 10)</span>` : ''}</p>${p.mode === 'libre' && p.gagne ? `<p class="big">${'★'.repeat(p.gagne[0])} pour le thème « ${p.gagne[1]} » !</p>` : ''}
      <p class="tb-boutons">${reussi && suiv ? `<button class="btn" id="au-suivante">Ceinture ${suiv.nom} →</button> ` : ''}<button class="btn ${reussi && suiv ? 'ghost' : ''}" id="au-rejouer">🔁 ${p.mode === 'jour' ? 'Refaire le défi' : C ? 'Réessayer' : 'Rejouer'}</button>${faibles.length ? ` <button class="btn ghost" id="au-faibles">🎯 M’entraîner sur mes erreurs</button>` : ''} <button class="btn ghost" id="au-menu">🏯 Retour au dojo</button></p>
      ${ko.length ? `<h2>À revoir (${ko.length})</h2><ul class="au-corr">${ko.map(ligne).join('')}</ul>` : ''}
      ${bons.length ? `<details class="au-bons"><summary>✅ Mes bonnes réponses (${bons.length})</summary><ul class="au-corr">${bons.map(ligne).join('')}</ul></details>` : ''}</div>`;
    if ($('#au-suivante')) $('#au-suivante').onclick = () => lancer('ceinture', p.ids + 1);
    $('#au-rejouer').onclick = () => lancer(p.mode, p.ids);
    if ($('#au-faibles')) $('#au-faibles').onclick = () => lancer('libre', faibles);
    $('#au-menu').onclick = () => page();
    window.scrollTo(0, 0);
  }
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  return { page, stop, THEMES, TH, generer, juste: (q, v) => juste(q, v), affiche, _lancer: lancer, _q: () => P && P.q, CEINTURES, tirerCeinture };
})();
