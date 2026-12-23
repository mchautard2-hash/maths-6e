// ===== Petites figures SVG =====
const G = {
  wrap(inner, w = 520, h = 160) { return `<svg class="fig" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:${w}px" role="img">${inner}</svg>`; },
  line(x1, y1, x2, y2, o = {}) { return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c || '#222'}" stroke-width="${o.w || 2}" ${o.dash ? `stroke-dasharray="${o.dash}"` : ''} stroke-linecap="round"/>`; },
  text(x, y, t, o = {}) { return `<text x="${x}" y="${y}" font-size="${o.s || 16}" text-anchor="${o.a || 'middle'}" fill="${o.c || '#222'}" ${o.b ? 'font-weight="bold"' : ''} ${o.i ? 'font-style="italic"' : ''}>${t}</text>`; },
  cross(x, y, r = 5, c = '#222') { return G.line(x - r, y - r, x + r, y + r, { c, w: 1.8 }) + G.line(x - r, y + r, x + r, y - r, { c, w: 1.8 }); },
  dot(x, y, c = '#222') { return `<circle cx="${x}" cy="${y}" r="3.5" fill="${c}"/>`; },
  circle(x, y, r, o = {}) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f || 'none'}" stroke="${o.c || '#222'}" stroke-width="${o.w || 2}"/>`; },
  arrow(x1, y, x2) { return G.line(x1, y, x2, y) + `<path d="M${x2} ${y} l-10 -5 v10 z" fill="#222"/>`; },
  // droite infinie passant par deux points, coupée au cadre
  through(p, q, W, H, o = {}) {
    const dx = q[0] - p[0], dy = q[1] - p[1]; let t0 = -1e9, t1 = 1e9;
    [[p[0], dx, 0, W], [p[1], dy, 0, H]].forEach(([a, b, lo, hi]) => { if (Math.abs(b) < 1e-9) return; let u = (lo - a) / b, v = (hi - a) / b; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); });
    return G.line(p[0] + dx * t0, p[1] + dy * t0, p[0] + dx * t1, p[1] + dy * t1, o);
  },
  ray(p, q, W, H, o = {}) {           // demi-droite d'origine p passant par q
    const dx = q[0] - p[0], dy = q[1] - p[1]; let t1 = 1e9;
    [[p[0], dx, 0, W], [p[1], dy, 0, H]].forEach(([a, b, lo, hi]) => { if (Math.abs(b) < 1e-9) return; const v = Math.max((lo - a) / b, (hi - a) / b); t1 = Math.min(t1, v); });
    return G.line(p[0], p[1], p[0] + dx * t1, p[1] + dy * t1, o);
  },
  rightAngle(px, py, ux, uy, vx, vy, s = 12, c = '#222') {   // marque d'angle droit au point p (u, v unitaires)
    const a = [px + ux * s, py + uy * s], b = [a[0] + vx * s, a[1] + vy * s], d = [px + vx * s, py + vy * s];
    return `<polyline points="${a} ${b} ${d}" fill="none" stroke="${c}" stroke-width="1.6"/>`;
  },
  // demi-droite graduée : origine x0, pas en pixels, étiquettes
  graduated({ x0 = 30, y = 70, px = 40, n = 12, sub = 1, labels = {}, points = {}, w = 540 }) {
    let s = G.arrow(x0 - 10, y, Math.min(w - 8, x0 + px * n + 25));
    for (let i = 0; i <= n * sub; i++) {
      const x = x0 + i * px / sub, big = i % sub === 0;
      s += G.line(x, y - (big ? 8 : 5), x, y + (big ? 8 : 5), { w: big ? 2 : 1.2 });
    }
    for (const [i, t] of Object.entries(labels)) s += G.text(x0 + (+i) * px / sub, y + 28, t, { s: 15 });
    for (const [nom, i] of Object.entries(points)) { const x = x0 + i * px / sub; s += G.line(x, y - 12, x, y + 12, { w: 3, c: '#1f4fd1' }) + G.text(x, y - 18, nom, { b: 1, c: '#1f4fd1' }); }
    return G.wrap(s, w, 115);
  },
};
