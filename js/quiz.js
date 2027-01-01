// ===== Moteur de révision adaptatif =====
// Chaque compétence a un niveau 1, 2 ou 3. Réussite → niveau supérieur ; erreur → niveau inférieur
// et une question de remédiation sur la même compétence revient un peu plus tard.
const Quiz = {
  MAXQ: 24, MAXMIN: 40,
  start(ch, root, direct) {
    if (!direct) return Parcours.accueil(ch, root, () => this.start(ch, root, true));
    const skills = BANKS[ch.n].map(s => ({ ...s, lvl: 1, ok: 0, ko: 0, hist: [], last: -9 }));
    this.s = { ch, root, skills, i: 0, t0: Date.now(), queue: [], score: 0, log: [] };
    this.next();
  },
  pickSkill() {
    const S = this.s;
    // compétences jamais vues d'abord (en alternance avec les remédiations), puis les plus fragiles
    let cand = S.skills.filter(k => S.i - k.last > 1);
    if (!cand.length) cand = S.skills;
    const unseen = cand.filter(k => k.ok + k.ko === 0);
    const due = S.queue.length && S.queue[0].at <= S.i;
    if (due && (!unseen.length || S.lastWasRemed !== true)) { S.lastWasRemed = true; return S.queue.shift().sk; }
    S.lastWasRemed = false;
    if (unseen.length) return unseen[0];
    const w = k => (k.lvl === 3 && k.hist.slice(-2).every(x => x) ? 0.25 : 1) * (1 + k.ko * 1.5) / (1 + k.ok * 0.6) * (4 - k.lvl);
    let tot = cand.reduce((a, k) => a + w(k), 0), r = Math.random() * tot;
    for (const k of cand) { r -= w(k); if (r <= 0) return k; }
    return cand[0];
  },
  next() {
    const S = this.s, min = (Date.now() - S.t0) / 60000;
    if (S.i >= this.MAXQ || min >= this.MAXMIN) return this.end();
    const sk = this.pickSkill();
    let q; for (let t = 0; t < 8; t++) { q = sk.gen(sk.lvl); if (q.enonce !== S.lastEnonce) break; }
    S.lastEnonce = q.enonce; S.cur = { sk, q, lvl: sk.lvl };
    this.render();
  },
  check(val) {
    const { q } = this.s.cur;
    if (Formats[q.type]) return Formats[q.type].check(q, val);
    if (q.type === 'qcm') return val === q.answer;
    if (q.type === 'num') {
      const x = U.parseNum(val); if (isNaN(x)) return null;
      const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
      return ans.some(a => Math.abs(x - a) < 1e-9);
    }
    if (q.type === 'multi') {
      const xs = val.map(U.parseNum); if (xs.some(isNaN)) return null;
      return xs.every((x, i) => Math.abs(x - q.answer[i]) < 1e-9);
    }
    if (q.type === 'text') return (Array.isArray(q.answer) ? q.answer : [q.answer]).some(a => U.norm(a) === U.norm(val));
  },
  answer(val) {
    const S = this.s, { sk, q, lvl } = S.cur;
    const ok = this.check(val);
    if (ok === null) { this.flash('Écris un nombre (par exemple 12 ou 3,5).'); return; }
    sk.hist.push(ok); sk.last = S.i; S.i++;
    if (ok) { sk.ok++; S.score++; sk.lvl = Math.min(3, lvl + 1); }
    else { sk.ko++; sk.lvl = Math.max(1, lvl - 1); S.queue.push({ sk, at: S.i + 2 }); }
    S.log.push({ sk: sk.id, ok, lvl });
    this.feedback(ok, q, val);
  },
  // ---------- affichage ----------
  render() {
    const S = this.s, { q, lvl, sk } = S.cur, R = S.root;
    const min = Math.floor((Date.now() - S.t0) / 60000);
    const stars = '★'.repeat(lvl) + '☆'.repeat(3 - lvl);
    let inp = '';
    if (Formats[q.type]) inp = Formats[q.type].html(q);
    else if (q.type === 'qcm') inp = `<div class="choices">${q.choices.map((c, i) => `<button class="choice" data-i="${i}">${c}</button>`).join('')}</div>`;
    else if (q.type === 'num' || q.type === 'text')
      inp = `<form class="ansform"><input id="ans" autocomplete="off" ${q.type === 'num' ? 'inputmode="decimal"' : ''} placeholder="Ta réponse" aria-label="Ta réponse">${q.unit ? `<span class="unit">${q.unit}</span>` : ''}<button class="btn">Valider</button></form>`;
    else if (q.type === 'multi')
      inp = `<form class="ansform multi">${q.labels.map((l, i) => `<label>${l} <input class="m" data-i="${i}" inputmode="decimal" autocomplete="off"></label>`).join('')}<button class="btn">Valider</button></form>`;
    R.innerHTML = `
      ${Parcours.carte(S)}
      <div class="qhead"><span>Étape ${S.i + 1} / ${this.MAXQ}</span><span class="score">★ ${S.score} étoile${S.score > 1 ? 's' : ''}${Parcours.serie(S) >= 2 ? ` · série de ${Parcours.serie(S)} !` : ''}</span><span class="lvl" title="Niveau de difficulté">${stars}</span><span>${min} min</span></div>
      <div class="skill">${sk.nom}</div>
      <div class="qcard"><div class="enonce">${q.enonce.replace(/ ([?!;:])/g, '\u00a0$1')}</div>${q.svg || ''}${inp}<div id="msg"></div></div>
      <div class="qfoot"><button class="btn ghost" id="stop">Terminer et voir mon bilan</button></div>`;
    R.querySelectorAll('.choice').forEach(b => b.onclick = () => this.answer(q.choices[+b.dataset.i]));
    { const qc = R.querySelector('.qcard'), qh = R.querySelector('.qhead'), t = qc.getBoundingClientRect().top; // la question doit être visible (téléphone)
      if (t < 60 || t > innerHeight * 0.55) window.scrollTo({ top: Math.max(0, scrollY + qh.getBoundingClientRect().top - 64) }); }
    const f = R.querySelector('.ansform');
    if (f) {
      f.onsubmit = e => { e.preventDefault(); this.answer(q.type === 'multi' ? [...R.querySelectorAll('.m')].map(x => x.value) : R.querySelector('#ans').value); };
      const first = R.querySelector('input'); if (first) setTimeout(() => first.focus({ preventScroll: true }), 50);
    }
    if (Formats[q.type]) Formats[q.type].init(q, R, v => this.answer(v));
    R.querySelector('#stop').onclick = () => this.end();
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([R]);
  },
  flash(t) { const m = this.s.root.querySelector('#msg'); m.className = 'warn'; m.textContent = t; },
  feedback(ok, q, val) {
    const R = this.s.root;
    R.querySelectorAll('button.choice, .ansform input, .ansform button, .qcard .etiq, .qcard #valider, .qcard #effacer').forEach(b => b.disabled = true);
    R.querySelectorAll('.cible').forEach(c => c.onclick = null);
    if (Formats[q.type]) Formats[q.type].reveal(q, R, val);
    if (q.type === 'qcm') R.querySelectorAll('.choice').forEach(b => {
      const c = q.choices[+b.dataset.i];
      if (c === q.answer) b.classList.add('good'); else if (c === val) b.classList.add('bad');
    });
    const good = Formats[q.type] ? Formats[q.type].good(q) : q.type === 'multi' ? q.labels.map((l, i) => `${l} ${U.fr(q.answer[i])}`).join(' ; ')
      : q.type === 'qcm' ? q.answer : (q.show || U.fr(Array.isArray(q.answer) ? q.answer[0] : q.answer)) + (q.unit ? ' ' + q.unit : '');
    const m = R.querySelector('#msg'), card = R.querySelector('.qcard');
    const svgp = R.querySelector('svg.parcours'); if (svgp) svgp.outerHTML = Parcours.carte(this.s);
    if (ok) Parcours.confettis(card); else { card.classList.remove('secoue'); void card.offsetWidth; card.classList.add('secoue'); }
    const ser = Parcours.serie(this.s);
    if (ok && ser >= 3 && ser % 3 === 0) q.bravo = (q.bravo || '') + ` <b>Série de ${ser} bonnes réponses, bravo !</b>`;
    m.className = ok ? 'ok' : 'ko';
    m.innerHTML = ok ? `<b>Bravo, c’est juste.</b>${q.bravo ? ' ' + q.bravo : ''}`
      : `<b>Ce n’est pas juste.</b> La bonne réponse est : <b>${good}</b>.<div class="expl">${q.expl || ''}</div>`;
    m.insertAdjacentHTML('beforeend', `<div><button class="btn" id="nx">Question suivante →</button></div>`);
    const nx = R.querySelector('#nx'); nx.onclick = () => this.next(); nx.focus();
    if (window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([m]);
  },
  end() {
    const S = this.s, R = S.root, n = S.i;
    const min = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
    const pct = n ? Math.round(100 * S.score / n) : 0;
    const rows = S.skills.filter(k => k.ok + k.ko).map(k => {
      const last = k.hist.slice(-2);
      const st = (k.lvl === 3 && last.every(x => x)) || (k.ok >= 2 && last.every(x => x) && k.lvl >= 2) ? ['m', 'Acquis'] : k.ok > k.ko ? ['e', 'En bonne voie'] : ['r', 'À revoir'];
      return `<tr><td>${k.nom}${k.partie ? `<div class="small">Cours : ${k.partie}</div>` : ''}</td><td>${k.ok} / ${k.ok + k.ko}</td><td><span class="st ${st[0]}">${st[1]}</span></td></tr>`;
    }).join('');
    const med = Parcours.medaille(pct);
    R.innerHTML = `<div class="qcard bilan"><div class="trophee">${med.svg}<div><h2>Parcours terminé !</h2><p>Tu remportes la <b>médaille ${med.nom}</b> avec <b>${S.score} étoile${S.score > 1 ? 's' : ''}</b>.</p></div></div>
      <p class="big">${S.score} bonne${S.score > 1 ? 's' : ''} réponse${S.score > 1 ? 's' : ''} sur ${n} <span class="small">(${pct} %, en ${min} min)</span></p>
      ${n ? `<table class="tb"><tr><th>Compétence</th><th>Réussites</th><th>Bilan</th></tr>${rows}</table>
      <p class="small">« Acquis » : les dernières questions, de niveau ★★ ou ★★★, sont réussies. Pour une compétence « À revoir », relis la partie du cours indiquée puis recommence.</p>` : ''}
      <div class="row"><button class="btn" id="again">Recommencer une série</button><a class="btn ghost" href="#/ch/${S.ch.n}">Retour au chapitre</a></div></div>`;
    if (n >= 8 && pct >= 50) { const z = document.createElement('div'); R.querySelector('.bilan .big').after(z); Defis.reussi(z); }
    R.querySelector('#again').onclick = () => this.start(S.ch, R, true);
  }
};
