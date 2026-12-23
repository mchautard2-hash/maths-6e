// ===== Formats de questions supplémentaires : ordre, paires, tri, placer =====
// Chaque format : html(q) → code de saisie ; init(q, root, submit) ; check(q, val) ; good(q) ; reveal(q, root, val)
const Formats = {
  ordre: {   // cliquer les étiquettes dans le bon ordre
    html(q) { q._mel = U.shuffle(q.items.map((t, i) => i)); return `<div class="consigne-f">${q.aide || 'Clique sur les étiquettes dans le bon ordre.'}</div><div class="zone-ordre" id="zo"></div><div class="etiquettes">${q._mel.map(i => `<button class="etiq" data-i="${i}">${q.items[i]}</button>`).join('')}</div><div class="row"><button class="btn ghost" id="effacer">Effacer</button><button class="btn" id="valider" disabled>Valider</button></div>`; },
    init(q, R, submit) {
      const sel = [], zo = R.querySelector('#zo'), val = R.querySelector('#valider');
      const maj = () => { zo.innerHTML = sel.map(i => `<span class="etiq pose">${q.items[i]}</span>`).join(`<span class="sep">${q.sep || ''}</span>`) || '<span class="small">…</span>'; val.disabled = sel.length !== q.items.length; R.querySelectorAll('.etiquettes .etiq').forEach(b => b.disabled = sel.includes(+b.dataset.i)); };
      R.querySelectorAll('.etiquettes .etiq').forEach(b => b.onclick = () => { sel.push(+b.dataset.i); maj(); });
      R.querySelector('#effacer').onclick = () => { sel.length = 0; maj(); };
      val.onclick = () => submit(sel.slice()); maj();
    },
    check(q, v) { return v.every((x, k) => q.items[x] === q.items[k]); },   // items donnés dans l'ordre correct
    good(q) { return q.items.join(` ${q.sep || ''} `); },
    reveal() {},
  },
  paires: {  // relier chaque élément de gauche à un élément de droite
    html(q) {
      q._d = U.shuffle(q.pairs.map((p, i) => i));
      return `<div class="consigne-f">Clique sur un élément de gauche, puis sur l’élément de droite qui lui correspond.</div><div class="paires"><div class="col g">${q.pairs.map((p, i) => `<button class="etiq" data-g="${i}">${p[0]}</button>`).join('')}</div><div class="col d">${q._d.map(j => `<button class="etiq" data-d="${j}">${q.pairs[j][1]}</button>`).join('')}</div></div><div class="row"><button class="btn ghost" id="effacer">Effacer</button><button class="btn" id="valider" disabled>Valider</button></div>`;
    },
    init(q, R, submit) {
      const lien = {}; let cur = null; const val = R.querySelector('#valider');
      const cols = ['#1d4f91', '#b0480a', '#1e7a3c', '#8a2b8f', '#a3122a', '#0f6e7a'];
      const maj = () => {
        R.querySelectorAll('[data-g]').forEach(b => { const g = +b.dataset.g; b.classList.toggle('actif', cur === g); b.style.borderColor = g in lien ? cols[g % 6] : ''; b.dataset.num = g in lien ? g + 1 : ''; });
        R.querySelectorAll('[data-d]').forEach(b => { const d = +b.dataset.d, g = Object.keys(lien).find(k => lien[k] === d); b.style.borderColor = g !== undefined ? cols[g % 6] : ''; b.dataset.num = g !== undefined ? +g + 1 : ''; });
        val.disabled = Object.keys(lien).length !== q.pairs.length;
      };
      R.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { cur = +b.dataset.g; maj(); });
      R.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { if (cur === null) return; const d = +b.dataset.d; for (const k in lien) if (lien[k] === d) delete lien[k]; lien[cur] = d; cur = null; maj(); });
      R.querySelector('#effacer').onclick = () => { for (const k in lien) delete lien[k]; cur = null; maj(); };
      val.onclick = () => submit({ ...lien }); maj();
    },
    check(q, v) { return q.pairs.every((p, i) => q.pairs[v[i]] && q.pairs[v[i]][1] === p[1]); },
    good(q) { return q.pairs.map(p => `${p[0]} ↔ ${p[1]}`).join(' ; '); },
    reveal(q, R, v) { R.querySelectorAll('[data-g]').forEach(b => { const i = +b.dataset.g; b.classList.add(q.pairs[v[i]] && q.pairs[v[i]][1] === q.pairs[i][1] ? 'good' : 'bad'); }); },
  },
  tri: {     // ranger chaque étiquette dans l'une des deux boîtes
    html(q) {
      return `<div class="consigne-f">Clique sur chaque étiquette pour la ranger : un clic → « ${q.bins[0]} », deux clics → « ${q.bins[1]} ».</div><div class="etiquettes">${q.items.map((t, i) => `<button class="etiq tri" data-i="${i}" data-b="">${t}</button>`).join('')}</div><div class="boites"><div class="boite b0"><b>${q.bins[0]}</b><div></div></div><div class="boite b1"><b>${q.bins[1]}</b><div></div></div></div><div class="row"><button class="btn" id="valider" disabled>Valider</button></div>`;
    },
    init(q, R, submit) {
      const st = q.items.map(() => -1), val = R.querySelector('#valider');
      const maj = () => {
        R.querySelectorAll('.etiq.tri').forEach(b => { const i = +b.dataset.i; b.dataset.b = st[i]; b.classList.toggle('t0', st[i] === 0); b.classList.toggle('t1', st[i] === 1); });
        [0, 1].forEach(k => R.querySelector(`.b${k} div`).innerHTML = q.items.filter((t, i) => st[i] === k).map(t => `<span class="etiq mini2">${t}</span>`).join(' '));
        val.disabled = st.includes(-1);
      };
      R.querySelectorAll('.etiq.tri').forEach(b => b.onclick = () => { const i = +b.dataset.i; st[i] = st[i] === 0 ? 1 : 0; maj(); });
      val.onclick = () => submit(st.slice()); maj();
    },
    check(q, v) { return v.every((b, i) => b === q.answer[i]); },
    good(q) { return q.bins.map((b, k) => `${b} : ${q.items.filter((t, i) => q.answer[i] === k).join(' ; ') || 'aucun'}`).join(' — '); },
    reveal(q, R, v) { R.querySelectorAll('.etiq.tri').forEach(b => { const i = +b.dataset.i; b.classList.add(v[i] === q.answer[i] ? 'good' : 'bad'); }); },
  },
  placer: {  // cliquer sur une demi-droite graduée pour placer un point
    html(q) {
      const L = q.ligne; q._w = 540; const x0 = 30, st = (q._w - 60) / (L.n * L.sub);
      let s = `<line x1="${x0 - 15}" y1="50" x2="${q._w - 10}" y2="50" stroke="#222" stroke-width="2"/><path d="M${q._w - 10} 50 l-10 -5 v10z" fill="#222"/>`;
      for (let i = 0; i <= L.n * L.sub; i++) { const x = x0 + i * st, g = i % L.sub === 0; s += `<line x1="${x}" y1="${g ? 41 : 45}" x2="${x}" y2="${g ? 59 : 55}" stroke="#222" stroke-width="${g ? 2 : 1.2}"/><rect class="cible" data-t="${i}" x="${x - st / 2}" y="22" width="${st}" height="50" fill="transparent"/>`; }
      for (const [i, t] of Object.entries(L.labels)) s += `<text x="${x0 + i * st}" y="82" font-size="15" text-anchor="middle">${t}</text>`;
      q._x = i => x0 + i * st;
      return `<div class="consigne-f">Clique sur la graduation où se trouve le point ${q.nom || 'A'}, puis valide.</div><svg class="fig placer" viewBox="0 0 ${q._w} 95" width="100%" style="max-width:${q._w}px">${s}<g id="marque"></g></svg><div class="row"><button class="btn" id="valider" disabled>Valider</button></div>`;
    },
    init(q, R, submit) {
      let t = null; const val = R.querySelector('#valider'), mk = R.querySelector('#marque');
      R.querySelectorAll('.cible').forEach(c => c.onclick = () => { t = +c.dataset.t; const x = q._x(t); mk.innerHTML = `<path d="M${x - 7} 43 l14 14 M${x + 7} 43 l-14 14" stroke="#1d4f91" stroke-width="3"/><text x="${x}" y="30" font-size="15" font-weight="bold" fill="#1d4f91" text-anchor="middle">${q.nom || 'A'}</text>`; val.disabled = false; });
      val.onclick = () => submit(t);
    },
    check(q, v) { return v === q.answer; },
    good(q) { return q.show; },
    reveal(q, R, v) { if (v !== q.answer) { const x = q._x(q.answer); R.querySelector('#marque').insertAdjacentHTML('beforeend', `<path d="M${x - 7} 43 l14 14 M${x + 7} 43 l-14 14" stroke="#1e7a3c" stroke-width="3"/><text x="${x}" y="30" font-size="13" fill="#1e7a3c" text-anchor="middle">ici</text>`); } },
  },
};
