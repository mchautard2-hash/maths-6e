// ===== Figures et écritures communes au site de 5e =====
// ⟦a/b⟧ → fraction ; ‹ABC› → angle avec chapeau. S'applique aux textes des cartes, exercices, contrôles et leçons du hibou.
const TX = s => String(s).replace(/⟦((?:<\/|[^⟧\/])*)\/([^⟧]*)⟧/g, (m, a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`).replace(/‹([^›]+)›/g, '<span class="ang">$1</span>');
const TXO = o => typeof o === 'string' ? TX(o) : Array.isArray(o) ? o.map(TXO) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, TXO(v)])) : o;
const F5 = (() => {
  const wrap = (s, w, h, max) => `<svg class="fig" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${max || w}px" role="img">${s}</svg>`;
  const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 14}" text-anchor="${o.a || 'middle'}" fill="${o.c || '#222'}" ${o.b ? 'font-weight="bold"' : ''}>${s}</text>`;
  const l = (a, b, o = {}) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${o.c || '#222'}" stroke-width="${o.w || 2}" ${o.d ? `stroke-dasharray="${o.d}"` : ''} stroke-linecap="round"/>`;
  const x = (p, c = '#222', r = 4.5) => l([p[0] - r, p[1] - r], [p[0] + r, p[1] + r], { c, w: 1.8 }) + l([p[0] - r, p[1] + r], [p[0] + r, p[1] - r], { c, w: 1.8 });
  // droite graduée de a à b : pas = valeur d'une graduation, et(v) = étiquette ou '', P = {nom: valeur}
  function droite(a, b, pas, et, P = {}, w = 520) {
    const n = Math.round((b - a) / pas), st = (w - 60) / n, X = v => 28 + (v - a) / pas * st; let s = l([6, 40], [w - 8, 40]) + `<path d="M${w - 6} 40 l-10 -5 v10 z" fill="#222"/>`;
    for (let i = 0; i <= n; i++) { const v = U.r(a + i * pas), e = et(v); s += l([X(v), e !== '' ? 32 : 35], [X(v), e !== '' ? 48 : 45], { w: v === 0 ? 3 : e !== '' ? 2 : 1.2 }); if (e !== '') s += t(X(v), 66, e, { s: 14 }); }
    for (const k in P) s += x([X(P[k]), 40], '#1f4fd1') + t(X(P[k]), 24, k, { b: 1, c: '#1f4fd1', s: 15 });
    return wrap(s, w, 74);
  }
  // repère orthogonal de −n à n
  function repere(P, n = 5, o = {}) {
    const u = 24, c = (n + 1) * u, W = 2 * c, X = v => c + v * u, Y = v => c - v * u; let s = '';
    for (let i = -n; i <= n; i++) s += l([X(i), Y(-n)], [X(i), Y(n)], { c: '#c9d3e3', w: 1 }) + l([X(-n), Y(i)], [X(n), Y(i)], { c: '#c9d3e3', w: 1 });
    s += l([X(-n) - 12, c], [X(n) + 14, c]) + l([c, Y(-n) + 12], [c, Y(n) - 14]) + `<path d="M${X(n) + 18} ${c} l-9 -4 v8z M${c} ${Y(n) - 18} l-4 9 h8z" fill="#222"/>`;
    for (let i = -n; i <= n; i++) if (i) s += t(X(i), c + 14, U.fr(i), { s: 10.5 }) + t(c - 5, Y(i) + 4, U.fr(i), { s: 10.5, a: 'end' });
    s += t(c - 6, c + 14, '0', { s: 10.5, a: 'end' });
    if (o.poly) s += `<polygon points="${o.poly.map(p => [X(p[0]), Y(p[1])].join()).join(' ')}" fill="#dfe9fb" stroke="#1f4fd1" stroke-width="2"/>`;
    for (const k in P) s += x([X(P[k][0]), Y(P[k][1])], '#b8323a') + t(X(P[k][0]) + 9, Y(P[k][1]) - 7, k, { b: 1, c: '#b8323a' });
    return wrap(s, W, W, 330);
  }
  const un = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
  const coche = (a, b, n = 1, c = '#222') => { const u = un(a, b), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = ''; for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) * 5, p = [m[0] + k * u[0], m[1] + k * u[1]]; s += l([p[0] + u[1] * 7 - u[0] * 2, p[1] - u[0] * 7 - u[1] * 2], [p[0] - u[1] * 7 + u[0] * 2, p[1] + u[0] * 7 + u[1] * 2], { w: 1.8, c }); } return s; };
  const droit = (p, a, b, r = 12, c = '#222') => { const u = un(p, a), v = un(p, b); return `<polyline points="${p[0] + u[0] * r},${p[1] + u[1] * r} ${p[0] + (u[0] + v[0]) * r},${p[1] + (u[1] + v[1]) * r} ${p[0] + v[0] * r},${p[1] + v[1] * r}" fill="none" stroke="${c}" stroke-width="1.6"/>`; };
  // arc de l'angle de sommet p, avec texte
  const arc = (p, a, b, r = 24, txt = '', c = '#b8323a', d = 15) => { const u = un(p, a), v = un(p, b), m = un([0, 0], [u[0] + v[0], u[1] + v[1]]), sw = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0; return `<path d="M${p[0] + u[0] * r} ${p[1] + u[1] * r} A${r} ${r} 0 0 ${sw} ${p[0] + v[0] * r} ${p[1] + v[1] * r}" fill="none" stroke="${c}" stroke-width="1.8"/>` + (txt ? t(p[0] + m[0] * (r + d), p[1] + m[1] * (r + d) + 5, txt, { s: 13, c, b: 1 }) : ''); };
  // triangle : a, b = angles en A (gauche) et B (droite), N = noms, o = {ang:[ta,tb,tc], c:[AB,BC,CA] (nombre de traits), droit:i, long:[ab,bc,ca]}
  function tri(a, b, N = 'ABC', o = {}) {
    const ra = a * Math.PI / 180, rb = b * Math.PI / 180, W = 330; let c = 220, h = c * Math.sin(ra) * Math.sin(rb) / Math.sin(ra + rb); if (h > 170) { c *= 170 / h; h = 170; }
    let xa = 0, xc = h / Math.tan(ra), mn = Math.min(0, xc), mx = Math.max(c, xc), k = Math.min(1, 250 / (mx - mn)); c *= k; h *= k; xc *= k; mn *= k; mx *= k;
    const ox = (W - (mx - mn)) / 2 - mn, H = h + 58, A = [ox, H - 28], B = [ox + c, H - 28], C = [ox + xc, H - 28 - h], P = [A, B, C], g = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    let s = `<polygon points="${P.map(p => p.join()).join(' ')}" fill="#f1f5fd" stroke="#222" stroke-width="2" stroke-linejoin="round"/>`;
    P.forEach((p, i) => { const u = un(g, p); s += t(p[0] + u[0] * 14, p[1] + u[1] * 14 + 5, N[i], { b: 1, s: 15 }); });
    (o.c || []).forEach((n, i) => { if (n) s += coche(P[i], P[(i + 1) % 3], n); });
    if (o.droit !== undefined) s += droit(P[o.droit], P[(o.droit + 1) % 3], P[(o.droit + 2) % 3]);
    (o.ang || []).forEach((v, i) => { if (v) s += arc(P[i], P[(i + 1) % 3], P[(i + 2) % 3], 20, v, v === '?' ? '#1f4fd1' : '#b8323a', 16); });
    (o.long || []).forEach((v, i) => { if (v) { const p = P[i], q = P[(i + 1) % 3], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], u = un(g, m); s += t(m[0] + u[0] * 18, m[1] + u[1] * 14 + 5, v, { s: 13 }); } });
    return wrap(s, W, H);
  }
  // bandes partagées en d, n parts hachurées
  function bande(L, w = 300) {
    let s = '<defs><pattern id="hh" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#e9f0fb"/><line x1="0" y1="0" x2="0" y2="7" stroke="#1f4fd1" stroke-width="2.4"/></pattern></defs>', y = 4;
    for (const [n, d, lab] of L) { const k = Math.ceil(n / d) || 1, W = (w - 70) / Math.max(...L.map(z => Math.ceil(z[0] / z[1]) || 1)) - 6; for (let i = 0; i < k; i++) for (let j = 0; j < d; j++) s += `<rect x="${60 + i * (W + 6) + j * W / d}" y="${y}" width="${W / d}" height="26" fill="${i * d + j < n ? 'url(#hh)' : '#fff'}" stroke="#222" stroke-width="1.4"/>`; s += t(28, y + 19, lab || '', { b: 1 }); y += 36; }
    return wrap(s, w, y);
  }
  // quadrillage : points nommés, polygones
  function quadri(w, h, P, polys = [], extra = '') {
    const u = 22; let s = ''; for (let i = 0; i <= w; i++) s += l([i * u + 6, 6], [i * u + 6, h * u + 6], { c: '#c9d3e3', w: 1 }); for (let j = 0; j <= h; j++) s += l([6, j * u + 6], [w * u + 6, j * u + 6], { c: '#c9d3e3', w: 1 });
    const q = p => [p[0] * u + 6, p[1] * u + 6];
    for (const [L, col, f] of polys) s += `<polygon points="${L.map(p => q(p).join()).join(' ')}" fill="${f || 'none'}" stroke="${col || '#222'}" stroke-width="2.2" stroke-linejoin="round"/>`;
    for (const k in P) { const c = /^O/.test(k) ? '#b8323a' : '#1f4fd1', p = q(P[k]); s += x(p, c) + t(p[0] + 10, p[1] - 6, k, { b: 1, c }); }
    return wrap(s + extra, w * u + 12, h * u + 12);
  }
  return { wrap, t, l, x, droite, repere, tri, bande, quadri, coche, droit, arc, un };
})();
