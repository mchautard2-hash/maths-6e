// ===== Carte mentale + définitions avec info-bulles =====
// Dans les textes, [[clé]] ou [[clé|texte affiché]] renvoie à une entrée du glossaire du chapitre.
window.CARTES = window.CARTES || {};
const Carte = {
  terme(n, html) {
    const g = CARTES[n].glossaire;
    return html.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, t) => {
      const e = g.find(x => x.cle === k.trim()); if (!e) return t || k;
      return `<span class="term" tabindex="0" data-k="${e.cle}">${t || e.mot}</span>`;
    });
  },
  page(c) {
    const C = CARTES[c.n], R = h => this.terme(c.n, h);
    const pos = ['tl', 'tc', 'tr', 'ml', 'mr', 'bl', 'bc', 'br'];
    const six = C.branches.length <= 6, order = six ? ['tl', 'tr', 'ml', 'mr', 'bl', 'br'] : pos;
    return `
      <h1 class="noprint">Carte mentale : ${c.titre}</h1>
      <p class="noprint consigne">Passe la souris sur les mots <span class="term demo">soulignés en pointillés</span> (ou touche-les sur une tablette) pour voir leur définition. <button class="btn petit" onclick="window.print()">Imprimer la carte (1 page)</button></p>
      <div class="carte${six ? ' c6' : ''}">
        <div class="centre"><div class="ct-ch">Chapitre ${c.n}</div><div class="ct-t">${c.titre}</div></div>
        ${C.branches.map((b, i) => `<div class="bra ${order[i]}"><h3><span class="bn">${i + 1}</span> ${R(b.t)}</h3><div>${R(b.h)}</div></div>`).join('')}
      </div>
      <section class="gloss"><h2>Définitions et codages à connaître</h2>
        <div class="glist">${C.glossaire.map(e => `<div class="gi" id="g-${e.cle}"><div class="gm">${e.mot}</div><div class="gd">${R(e.def)}</div>${e.fig ? `<div class="gf">${e.fig}</div>` : ''}</div>`).join('')}</div>
      </section>`;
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
