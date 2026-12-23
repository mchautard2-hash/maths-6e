// ===== Carte mentale + définitions avec info-bulles =====
// Dans les textes, [[clé]] ou [[clé|texte affiché]] renvoie à une entrée du glossaire du chapitre.
window.CARTES = window.CARTES || {};
const Carte = {
  terme(n, html) {
    const g = CARTES[n].glossaire;
    return html.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, t, off) => {
      const e = g.find(x => x.cle === k.trim()); if (!e) return t || k;
      // mot du glossaire repris dans une phrase : minuscule, sauf en début de ligne
      const debut = /(^|<br>|\.\s)\s*$/.test(html.slice(0, off));
      const mot = t || (debut ? e.mot : e.mot.charAt(0).toLowerCase() + e.mot.slice(1));
      return `<span class="term" tabindex="0" data-k="${e.cle}">${mot}</span>`;
    });
  },
  page(c) {
    const C = CARTES[c.n], R = h => this.terme(c.n, h);
    const pos = ['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'];
    const six = C.branches.length <= 6, order = six ? ['tl', 'tr', 'ml', 'mr', 'bl', 'br'] : pos;
    const hibou = `<svg class="hibou" viewBox="0 0 80 90" aria-hidden="true"><ellipse cx="40" cy="55" rx="28" ry="32" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="2.5"/><ellipse cx="40" cy="62" rx="16" ry="20" fill="#fff7e8" stroke="#5a3e1b" stroke-width="1.5"/><path d="M16 30 L22 14 L32 26 M64 30 L58 14 L48 26" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="2.5" stroke-linejoin="round"/><circle cx="29" cy="40" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="51" cy="40" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="31" cy="41" r="4" fill="#1b2233"/><circle cx="49" cy="41" r="4" fill="#1b2233"/><path d="M36 50 L40 57 L44 50 Z" fill="#e8a33a" stroke="#5a3e1b" stroke-width="1.5"/><path d="M18 72 q-6 -8 0 -18 M62 72 q6 -8 0 -18" fill="none" stroke="#5a3e1b" stroke-width="2"/><rect x="22" y="22" width="36" height="6" rx="1" fill="#1b2233"/><path d="M24 22 L40 14 L56 22" fill="#1b2233"/><path d="M56 23 v9" stroke="#e8a33a" stroke-width="2"/></svg>`;
    return `
      <h1 class="noprint">Carte mentale : ${c.titre}</h1>
      <p class="noprint consigne">Touche les mots <span class="term demo">soulignés en pointillés</span> (ou passe la souris dessus) pour voir leur définition.</p>
      <p class="noprint"><a class="btn ghost" href="pdf/ch${c.n}_carte_mentale.pdf" target="_blank" rel="noopener">${ICO.imprimer} Imprimer la carte (PDF, 1 page)</a></p>
      <div class="print-titre">Chapitre ${c.n} – ${c.titre} <span>Carte mentale · Maths 6<sup>e</sup></span></div>
      <div class="carte fun${six ? ' c6' : ''}" id="carte">
        <svg class="liens" id="liens" aria-hidden="true"></svg>
        <div class="centre"><div class="eclat"><div class="ct-ch">Chapitre ${c.n}</div><div class="ct-t">${c.titre}</div></div></div>
        ${C.branches.map((b, i) => `<div class="bra ${order[i]} c${i % 8}"><h3><span class="bn">${i + 1}</span> <span class="bt">${R(b.t)}</span></h3><div>${R(b.h)}</div></div>`).join('')}
        ${C.astuce ? `<div class="astuce">${hibou}<div class="bulle"><b>Le conseil du hibou :</b> ${R(C.astuce)}</div></div>` : ''}
      </div>
      <p class="noprint"><a href="#/ch/${c.n}">← Retour au chapitre ${c.n}</a></p>`;
  },
  // traits courbes du centre vers chaque branche
  liens() {
    const box = document.getElementById('carte'), svg = document.getElementById('liens'); if (!box || !svg) return;
    const B = box.getBoundingClientRect(), ce = box.querySelector('.centre').getBoundingClientRect();
    const cx = ce.left + ce.width / 2 - B.left, cy = ce.top + ce.height / 2 - B.top;
    svg.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`); svg.setAttribute('width', B.width); svg.setAttribute('height', B.height);
    let h = '';
    box.querySelectorAll('.bra').forEach(el => {
      const r = el.getBoundingClientRect(), x = r.left + r.width / 2 - B.left, y = r.top + r.height / 2 - B.top;
      const mx = (cx + x) / 2 + (y - cy) * 0.15, my = (cy + y) / 2 - (x - cx) * 0.15;
      h += `<path d="M${cx} ${cy} Q${mx} ${my} ${x} ${y}" />`;
    });
    svg.innerHTML = h;
  },
  // info-bulle unique, positionnée près du mot
  init() {
    const tip = document.createElement('div'); tip.id = 'tip'; tip.setAttribute('role', 'tooltip'); document.body.appendChild(tip);
    let cur = null;
    const show = el => {
      const n = +(location.hash.match(/ch\/(\d+)/) || [])[1]; const C = CARTES[n]; if (!C) return;
      const e = C.glossaire.find(x => x.cle === el.dataset.k); if (!e) return;
      tip.innerHTML = `<b>${e.mot}</b><div>${e.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, t) => t || (C.glossaire.find(x => x.cle === k) || { mot: k }).mot)}</div>${e.fig ? `<div class="tf">${e.fig}</div>` : ''}`;
      tip.style.display = 'block';
      const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      let x = r.left + r.width / 2 - w / 2; x = Math.max(8, Math.min(innerWidth - w - 8, x));
      let y = r.bottom + 8; if (y + h > innerHeight - 8) y = r.top - h - 8;
      tip.style.left = x + 'px'; tip.style.top = (y + scrollY) + 'px'; cur = el;
    };
    const hide = () => { tip.style.display = 'none'; cur = null; };
    document.addEventListener('mouseover', e => { const t = e.target.closest('.term'); if (t && t.dataset.k) show(t); });
    document.addEventListener('mouseout', e => { if (e.target.closest('.term')) hide(); });
    document.addEventListener('focusin', e => { const t = e.target.closest('.term'); if (t && t.dataset.k) show(t); });
    document.addEventListener('focusout', hide);
    document.addEventListener('click', e => { const t = e.target.closest('.term'); if (t && t.dataset.k) { if (cur === t) hide(); else show(t); } else hide(); });
    window.addEventListener('scroll', hide);
  }
};
// petits schémas pour les cartes mentales
const DESS = {
  // demi-droite graduée : de a à b, nb graduations, étiquettes {index: texte}, points {nom: index}
  graduee(n, lab, pts = {}, w = 240) {
    const x0 = 22, st = (w - 44) / n; let s = `<line x1="4" y1="22" x2="${w - 4}" y2="22" stroke="#222" stroke-width="2"/><path d="M${w - 4} 22 l-8 -4 v8z" fill="#222"/>`;
    for (let i = 0; i <= n; i++) s += `<line x1="${x0 + i * st}" y1="17" x2="${x0 + i * st}" y2="27" stroke="#222" stroke-width="1.5"/>`;
    for (const [i, t] of Object.entries(lab)) s += `<text x="${x0 + i * st}" y="42" font-size="12" text-anchor="middle">${t}</text>`;
    for (const [nm, i] of Object.entries(pts)) s += `<path d="M${x0 + i * st - 4} 18 l8 8 M${x0 + i * st + 4} 18 l-8 8" stroke="#c0392b" stroke-width="2"/><text x="${x0 + i * st}" y="12" font-size="12" font-weight="bold" fill="#c0392b" text-anchor="middle">${nm}</text>`;
    return `<svg viewBox="0 0 ${w} 48" width="${w}">${s}</svg>`;
  },
  // expression avec étiquettes sous les termes : [['24', 'terme'], ' + ', ...]
  legende(parts) { return `<div class="leg">${parts.map(p => Array.isArray(p) ? `<ruby>${p[0]}<rt>${p[1]}</rt></ruby>` : `<span>${p}</span>`).join('')}</div>`; },
};
// figures de codage réutilisables
const FIG = {
  angleDroit: `<svg viewBox="0 0 120 70" width="120"><line x1="10" y1="60" x2="110" y2="60" stroke="#222" stroke-width="2"/><line x1="40" y1="60" x2="40" y2="5" stroke="#222" stroke-width="2"/><polyline points="40,48 52,48 52,60" fill="none" stroke="#222" stroke-width="1.6"/></svg>`,
  memeLongueur: `<svg viewBox="0 0 150 40" width="150"><line x1="10" y1="22" x2="140" y2="22" stroke="#222" stroke-width="2"/><g stroke="#222" stroke-width="2"><line x1="10" y1="16" x2="10" y2="28"/><line x1="75" y1="16" x2="75" y2="28"/><line x1="140" y1="16" x2="140" y2="28"/><line x1="40" y1="30" x2="46" y2="14"/><line x1="104" y1="30" x2="110" y2="14"/></g><text x="10" y="40" font-size="11" text-anchor="middle">A</text><text x="75" y="40" font-size="11" text-anchor="middle">I</text><text x="140" y="40" font-size="11" text-anchor="middle">B</text></svg>`,
  paralleles: `<svg viewBox="0 0 140 60" width="140"><line x1="5" y1="15" x2="135" y2="5" stroke="#222" stroke-width="2"/><line x1="5" y1="55" x2="135" y2="45" stroke="#222" stroke-width="2"/><text x="120" y="25" font-size="11">(d)</text><text x="120" y="40" font-size="11">(d')</text></svg>`,
  secantes: `<svg viewBox="0 0 120 70" width="120"><line x1="5" y1="60" x2="115" y2="10" stroke="#222" stroke-width="2"/><line x1="10" y1="10" x2="110" y2="62" stroke="#222" stroke-width="2"/><text x="60" y="28" font-size="11" text-anchor="middle">I</text></svg>`,
  segment: `<svg viewBox="0 0 140 36" width="140"><line x1="15" y1="15" x2="125" y2="15" stroke="#222" stroke-width="2"/><g stroke="#222" stroke-width="2"><line x1="15" y1="9" x2="15" y2="21"/><line x1="125" y1="9" x2="125" y2="21"/></g><text x="15" y="34" font-size="11" text-anchor="middle">A</text><text x="125" y="34" font-size="11" text-anchor="middle">B</text></svg>`,
  droite: `<svg viewBox="0 0 140 36" width="140"><line x1="0" y1="15" x2="140" y2="15" stroke="#222" stroke-width="2"/><g stroke="#222" stroke-width="1.6"><path d="M36 10 l8 10 M44 10 l-8 10"/><path d="M96 10 l8 10 M104 10 l-8 10"/></g><text x="40" y="34" font-size="11" text-anchor="middle">A</text><text x="100" y="34" font-size="11" text-anchor="middle">B</text></svg>`,
  demiDroite: `<svg viewBox="0 0 140 36" width="140"><line x1="20" y1="15" x2="140" y2="15" stroke="#222" stroke-width="2"/><line x1="20" y1="9" x2="20" y2="21" stroke="#222" stroke-width="2"/><path d="M86 10 l8 10 M94 10 l-8 10" stroke="#222" stroke-width="1.6"/><text x="20" y="34" font-size="11" text-anchor="middle">A</text><text x="90" y="34" font-size="11" text-anchor="middle">B</text></svg>`,
  cercle: `<svg viewBox="0 0 120 100" width="120"><circle cx="60" cy="50" r="40" fill="none" stroke="#222" stroke-width="2"/><line x1="60" y1="50" x2="88" y2="22" stroke="#222" stroke-width="2"/><text x="52" y="62" font-size="11">O</text><text x="78" y="44" font-size="11">r</text></svg>`,
  isocele: `<svg viewBox="0 0 120 90" width="120"><polygon points="60,8 15,80 105,80" fill="none" stroke="#222" stroke-width="2"/><g stroke="#222" stroke-width="2"><line x1="33" y1="47" x2="42" y2="41"/><line x1="78" y1="41" x2="87" y2="47"/></g></svg>`,
  equilateral: `<svg viewBox="0 0 120 100" width="120"><polygon points="60,8 12,90 108,90" fill="none" stroke="#222" stroke-width="2"/><g stroke="#222" stroke-width="2"><line x1="31" y1="50" x2="40" y2="44"/><line x1="34" y1="52" x2="43" y2="46"/><line x1="80" y1="44" x2="89" y2="50"/><line x1="77" y1="46" x2="86" y2="52"/><line x1="57" y1="84" x2="57" y2="96"/><line x1="63" y1="84" x2="63" y2="96"/></g></svg>`,
  rectangle: `<svg viewBox="0 0 120 90" width="120"><polygon points="15,10 15,80 105,80" fill="none" stroke="#222" stroke-width="2"/><polyline points="15,68 27,68 27,80" fill="none" stroke="#222" stroke-width="1.6"/></svg>`,
};
