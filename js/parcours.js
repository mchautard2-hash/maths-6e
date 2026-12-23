// ===== Habillage « parcours » de la révision : carte du trajet, avatar, étoiles, médailles =====
const Parcours = {
  avatars: {
    hibou: { nom: 'Le hibou', svg: `<g><ellipse cx="0" cy="4" rx="14" ry="16" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="2"/><circle cx="-6" cy="-2" r="5" fill="#fff" stroke="#5a3e1b" stroke-width="1.5"/><circle cx="6" cy="-2" r="5" fill="#fff" stroke="#5a3e1b" stroke-width="1.5"/><circle cx="-5" cy="-2" r="2" fill="#222"/><circle cx="5" cy="-2" r="2" fill="#222"/><path d="M-2 4 L0 8 L2 4z" fill="#e8a33a"/><path d="M-12 -10 L-8 -18 L-4 -11 M12 -10 L8 -18 L4 -11" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="2"/></g>` },
    fusee: { nom: 'La fusée', svg: `<g><path d="M0 -20 C9 -10 9 6 6 14 H-6 C-9 6 -9 -10 0 -20z" fill="#e9eef7" stroke="#1d4f91" stroke-width="2"/><circle cx="0" cy="-4" r="4" fill="#9fc3ff" stroke="#1d4f91" stroke-width="1.5"/><path d="M-6 8 L-13 16 L-6 14z M6 8 L13 16 L6 14z" fill="#c0392b"/><path d="M-4 15 L0 23 L4 15z" fill="#f39c12"/></g>` },
    tortue: { nom: 'La tortue', svg: `<g><ellipse cx="0" cy="2" rx="15" ry="11" fill="#7fb77e" stroke="#2e6b2d" stroke-width="2"/><path d="M-8 -4 L0 -8 L8 -4 L8 6 L0 10 L-8 6z" fill="none" stroke="#2e6b2d" stroke-width="1.3"/><circle cx="18" cy="-1" r="5" fill="#a8d5a2" stroke="#2e6b2d" stroke-width="2"/><circle cx="19.5" cy="-2" r="1.2" fill="#222"/><path d="M-10 11 l-3 5 M10 11 l3 5" stroke="#2e6b2d" stroke-width="3" stroke-linecap="round"/></g>` },
    chat: { nom: 'Le chat', svg: `<g><circle cx="0" cy="2" r="13" fill="#f7c873" stroke="#8a5a1b" stroke-width="2"/><path d="M-11 -5 L-10 -17 L-3 -10 M11 -5 L10 -17 L3 -10" fill="#f7c873" stroke="#8a5a1b" stroke-width="2"/><circle cx="-5" cy="0" r="2" fill="#222"/><circle cx="5" cy="0" r="2" fill="#222"/><path d="M-2 5 L0 7 L2 5" fill="none" stroke="#8a5a1b" stroke-width="1.5"/><path d="M-14 4 h-8 M-14 8 h-7 M14 4 h8 M14 8 h7" stroke="#8a5a1b" stroke-width="1"/></g>` },
  },
  choix: (() => { try { return localStorage.getItem('avatar6e') || 'hibou'; } catch (e) { return 'hibou'; } })(),
  pts(n) { const P = []; for (let i = 0; i < n; i++) P.push([40 + i * (920 / (n - 1)), 92 + 48 * Math.sin(i * 0.75) * (i % 2 ? 1 : 0.85)]); return P; },
  carte(S) {
    const n = Quiz.MAXQ, P = this.pts(n);
    let path = `M${P[0][0]} ${P[0][1]}`; for (let i = 1; i < n; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; path += ` C${x0 + 20} ${y0} ${x1 - 20} ${y1} ${x1} ${y1}`; }
    let s = `<path d="${path}" fill="none" stroke="#d8c9a8" stroke-width="14" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 8"/>`;
    P.forEach(([x, y], i) => {
      const r = S.log[i], etape = (i + 1) % 6 === 0;
      const fill = r ? (r.ok ? '#2e9d57' : '#e67e22') : i === S.i ? '#ffd54a' : '#fff';
      s += etape ? `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" rx="6" fill="${fill}" stroke="#1b2233" stroke-width="2"/><path d="M${x - 4} ${y + 8} V${y - 9} l11 4 -11 4" fill="#c0392b" stroke="#1b2233" stroke-width="1.5"/>`
        : `<circle cx="${x}" cy="${y}" r="12" fill="${fill}" stroke="#1b2233" stroke-width="2"/><text x="${x}" y="${y + 4}" font-size="11" text-anchor="middle" fill="${r ? '#fff' : '#1b2233'}" font-weight="bold">${i + 1}</text>`;
    });
    const [tx, ty] = [P[n - 1][0] + 2, P[n - 1][1] - 34];
    s += `<g transform="translate(${tx} ${ty})"><path d="M-12 -14 h24 v6 a12 12 0 0 1 -24 0z" fill="#ffd54a" stroke="#8a6100" stroke-width="2"/><path d="M-4 4 h8 v6 h6 v4 h-20 v-4 h6z" fill="#ffd54a" stroke="#8a6100" stroke-width="2"/></g>`;
    const k = Math.min(S.i, n - 1), [ax, ay] = P[k];
    s += `<g class="avatar" transform="translate(${ax} ${ay - 30})">${this.avatars[this.choix].svg}</g>`;
    return `<svg class="parcours" viewBox="0 -38 1000 215" width="100%" role="img" aria-label="Ton parcours : étape ${S.i + 1} sur ${n}">${s}</svg>`;
  },
  accueil(ch, root, go) {
    const av = Object.entries(this.avatars).map(([k, a]) => `<button class="av ${k === this.choix ? 'sel' : ''}" data-k="${k}"><svg viewBox="-26 -26 52 52" width="70">${a.svg}</svg><span>${a.nom}</span></button>`).join('');
    root.innerHTML = `<div class="qcard accueil"><h2>Le parcours du chapitre ${ch.n}</h2>
      <p>Traverse les <b>${Quiz.MAXQ} étapes</b> du parcours jusqu’au trophée ! Chaque bonne réponse fait gagner une étoile ; tous les 6 pas, un drapeau marque une étape. Les questions deviennent plus difficiles quand tu réussis (★ → ★★★).</p>
      <p><b>Choisis ton compagnon de route :</b></p><div class="avs">${av}</div>
      <p class="row"><button class="btn big" id="partir">C’est parti !</button></p></div>`;
    root.querySelectorAll('.av').forEach(b => b.onclick = () => { this.choix = b.dataset.k; try { localStorage.setItem('avatar6e', this.choix); } catch (e) {} root.querySelectorAll('.av').forEach(x => x.classList.toggle('sel', x === b)); });
    root.querySelector('#partir').onclick = go;
  },
  serie(S) { let k = 0; for (let i = S.log.length - 1; i >= 0 && S.log[i].ok; i--) k++; return k; },
  confettis(el) {
    const cols = ['#ffd54a', '#2e9d57', '#1d4f91', '#e67e22', '#c0392b', '#8a2b8f'];
    for (let i = 0; i < 26; i++) { const c = document.createElement('i'); c.className = 'confetti'; c.style.left = Math.random() * 100 + '%'; c.style.background = cols[i % cols.length]; c.style.animationDelay = Math.random() * .25 + 's'; c.style.transform = `rotate(${Math.random() * 360}deg)`; el.appendChild(c); setTimeout(() => c.remove(), 1500); }
  },
  medaille(p) {
    const [nom, col, bord] = p >= 85 ? ['d’or', '#ffd54a', '#8a6100'] : p >= 65 ? ['d’argent', '#dfe3e8', '#6b7280'] : p >= 40 ? ['de bronze', '#e3a46d', '#7a4a1e'] : ['d’encouragement', '#bfe3c6', '#2e6b2d'];
    return { nom, svg: `<svg viewBox="0 0 80 100" width="90"><path d="M22 0 L40 34 L58 0 Z" fill="#1d4f91"/><path d="M30 0 L40 20 L50 0" fill="#c0392b"/><circle cx="40" cy="62" r="30" fill="${col}" stroke="${bord}" stroke-width="4"/><path d="M40 44 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#fff" stroke="${bord}" stroke-width="2"/></svg>` };
  },
};
