// ===== « Tables de multiplication » : réviser les tables en jouant =====
// Modes : Apprendre (dans l'ordre puis dans le désordre), La course (contre un robot, médailles bronze/argent/or),
// Chrono 60 s (record), Mes pièges (les calculs les plus souvent ratés). Tout reste dans le navigateur.
const Tables = (() => {
  const TACTILE = window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches; // téléphone, tablette : le pavé du jeu remplace le clavier du système
  const ST = { lire() { try { return JSON.parse(localStorage.getItem('tables6e') || '{}'); } catch (e) { return {}; } }, ecrire(d) { try { localStorage.setItem('tables6e', JSON.stringify(d)); } catch (e) {} } };
  const cle = (a, b) => `${Math.min(a, b)}x${Math.max(a, b)}`;
  let choix = (() => { const d = ST.lire(); return d.choix || [2, 3, 4, 5, 6, 7, 8, 9, 10]; })();
  let son = (() => ST.lire().son !== false)();
  let G = null, timer = null, robotT = null;
  const MEDAILLES = { bronze: { nom: 'Bronze', pas: 4.2, coul: '#b87333' }, argent: { nom: 'Argent', pas: 3.0, coul: '#9aa4ad' }, or: { nom: 'Or', pas: 2.1, coul: '#e1b400' } };
  const ARRIVEE = 20;

  // ---------- sons (générés, aucun fichier)
  let AC = null;
  function bip(ok) {
    if (!son) return;
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = 'triangle'; o.frequency.value = ok ? 880 : 200; g.gain.setValueAtTime(0.12, AC.currentTime); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + (ok ? 0.18 : 0.35)); o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + (ok ? 0.2 : 0.4)); if (ok) { const o2 = AC.createOscillator(), g2 = AC.createGain(); o2.type = 'triangle'; o2.frequency.value = 1320; g2.gain.setValueAtTime(0.1, AC.currentTime + 0.09); g2.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + 0.3); o2.connect(g2); g2.connect(AC.destination); o2.start(AC.currentTime + 0.09); o2.stop(AC.currentTime + 0.32); } } catch (e) {}
  }

  // ---------- astuces pour retenir
  function astuce(a, b) {
    const [p, g] = [Math.min(a, b), Math.max(a, b)];
    if (p === 1) return `Multiplier par 1 ne change pas le nombre : ${g} × 1 = ${g}.`;
    if (a === 10 || b === 10) return `Multiplier un nombre entier par 10, c’est écrire un 0 à sa droite : ${p === 10 ? g : p} × 10 = ${a * b}.`;
    if (p === 2 || g === 2) return `Multiplier par 2, c’est prendre le double : ${g === 2 ? p : g} + ${g === 2 ? p : g} = ${a * b}.`;
    if (p === 5 || g === 5) { const n = p === 5 ? g : p; return `Multiplier par 5, c’est la moitié de multiplier par 10 : ${n} × 10 = ${n * 10}, et la moitié de ${n * 10} est ${n * 5}.`; }
    if (p === 9 || g === 9) { const n = p === 9 ? g : p; return `Astuce du 9 : ${n} × 9 = ${n} × 10 − ${n} = ${n * 10} − ${n} = ${n * 9}.`; }
    if (p === 11 || g === 11) { const n = p === 11 ? g : p; return n <= 9 ? `Pour 11 × ${n}, on écrit deux fois le chiffre ${n} : ${n * 11}.` : `${n} × 11 = ${n} × 10 + ${n} = ${n * 10} + ${n} = ${n * 11}.`; }
    if (p === 4 || g === 4) { const n = p === 4 ? g : p; return `Multiplier par 4, c’est doubler deux fois : ${n} → ${n * 2} → ${n * 4}.`; }
    if (p === 8 || g === 8) { const n = p === 8 ? g : p; return `Multiplier par 8, c’est doubler trois fois : ${n} → ${n * 2} → ${n * 4} → ${n * 8}.`; }
    if (p === g) return `${p} × ${p} = ${p * p} : c’est un « carré », à connaître par cœur !`;
    if (p === 7 && g === 8) return `Retiens « 5, 6, 7, 8 » : 56 = 7 × 8.`;
    if (p === 6 && g === 7) return `6 × 7 = 6 × 6 + 6 = 36 + 6 = 42.`;
    return `Pars d’un calcul que tu connais : ${g} × ${p - 1} = ${g * (p - 1)}, puis ajoute ${g} : ${g * (p - 1)} + ${g} = ${g * p}.`;
  }

  // ---------- choix des questions (les calculs ratés reviennent plus souvent)
  function tousFaits(tables) { const L = []; for (const t of tables) for (let k = 1; k <= 10; k++) L.push([t, k]); return L; }
  function poids(a, b) { const f = (ST.lire().faits || {})[cle(a, b)]; if (!f) return 2; const [ok, ko] = f; return 1 + 3 * ko / (ok + ko + 1) + (ok < 2 ? 1 : 0); }
  function tirer(L, dernier) {
    const P = L.map(([a, b]) => (dernier && a === dernier[0] && b === dernier[1]) ? 0 : poids(a, b)), tot = P.reduce((s, x) => s + x, 0);
    let r = Math.random() * tot; for (let i = 0; i < L.length; i++) { r -= P[i]; if (r <= 0) return Math.random() < 0.5 ? L[i] : [L[i][1], L[i][0]]; }
    return L[0];
  }
  function noter(a, b, ok) { const d = ST.lire(); d.faits = d.faits || {}; const k = cle(a, b), v = d.faits[k] || [0, 0]; v[ok ? 0 : 1]++; d.faits[k] = v; ST.ecrire(d); }
  function pieges() { const F = (ST.lire().faits || {}); return Object.entries(F).filter(([, [o, k]]) => k > 0 && k >= o / 2).sort((x, y) => (y[1][1] - y[1][0]) - (x[1][1] - x[1][0])).map(([k]) => k.split('x').map(Number)); }

  // ---------- page d'accueil du jeu
  function page() {
    stop();
    document.title = 'Tables de multiplication – Maths 6e';
    const d = ST.lire(), med = d.medailles || {}, rec = d.records || {}, nbP = pieges().length;
    const chips = Array.from({ length: 12 }, (_, i) => i + 1).map(t => `<button class="tb-chip ${choix.includes(t) ? 'on' : ''}" data-t="${t}" aria-pressed="${choix.includes(t)}">${t}</button>`).join('');
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Tables de multiplication']])}
      <div class="ch-head"><span class="ch-ico tb-ico" aria-hidden="true">×</span><h1>Tables de multiplication<br><span class="sous">Révise en jouant, un peu chaque jour</span></h1></div>
      <section class="tb-bloc"><h2>1. Choisis tes tables</h2>
        <div class="tb-chips">${chips}</div>
        <div class="tb-presets"><button data-p="2,5,10">Les faciles (2, 5, 10)</button><button data-p="3,4,6">Les moyennes (3, 4, 6)</button><button data-p="6,7,8,9">Les difficiles (6, 7, 8, 9)</button><button data-p="2,3,4,5,6,7,8,9,10">Toutes (2 à 10)</button><button data-p="11,12">11 et 12</button></div>
        <p class="note">Conseil : commence par 2, 5 et 10, puis travaille une ou deux tables à la fois. D’abord juste, ensuite vite&nbsp;!</p>
      </section>
      <section class="tb-bloc"><h2>2. Choisis ton jeu</h2>
        <div class="tb-modes">
          <button class="tb-mode" data-m="apprendre"><span class="tb-m-ico">🎓</span><b>Apprendre</b><span>Une table à la fois (celle que tu connais le moins) : d’abord avec la table sous les yeux, puis sans.</span></button>
          <button class="tb-mode" data-m="course"><span class="tb-m-ico">🏁</span><b>La course</b><span>Chaque bonne réponse te fait avancer. Bats le robot pour gagner une médaille !</span></button>
          <button class="tb-mode" data-m="chrono"><span class="tb-m-ico">⏱️</span><b>Chrono 60 s</b><span>Un maximum de bonnes réponses en une minute. Bats ton record !</span></button>
          <button class="tb-mode" data-m="pieges" ${nbP ? '' : 'disabled'}><span class="tb-m-ico">🎯</span><b>Mes pièges</b><span>${nbP ? `Les ${nbP} calcul${nbP > 1 ? 's' : ''} que tu rates le plus souvent.` : 'Joue d’abord un peu : je repérerai les calculs qui te piègent.'}</span></button>
        </div>
        <div class="tb-niv" id="tb-niv" hidden><b>Niveau de la course :</b> ${Object.entries(MEDAILLES).map(([k, m]) => `<button data-n="${k}" class="tb-med" style="--mc:${m.coul}">🏅 ${m.nom}</button>`).join('')}</div>
      </section>
      <section class="tb-bloc"><h2>Ma grille des tables</h2>
        ${grille()}
        <p class="note">Vert : bien su · orange : à revoir · gris : pas encore travaillé. ${Object.keys(med).length ? `<br>Mes médailles : ${Object.entries(med).map(([k, v]) => `tables ${k.replace(/,/g, ', ')} : ${MEDAILLES[v].nom}`).join(' · ')}` : ''}${Object.keys(rec).length ? `<br>Mes records au chrono : ${Object.entries(rec).map(([k, v]) => `tables ${k.replace(/,/g, ', ')} : ${v}`).join(' · ')}` : ''}</p>
        <p><button class="lien" id="tb-son">${son ? '🔊 Son activé' : '🔇 Son coupé'}</button> · <button class="lien" id="tb-raz">Effacer mes résultats</button> · <a href="#/hibou">Demander de l’aide au hibou</a></p>
      </section>
      <p><a href="#/">← Retour au menu principal</a></p>`;
    const maj = () => { $('#app').querySelectorAll('.tb-chip').forEach(b => { const on = choix.includes(+b.dataset.t); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); const d2 = ST.lire(); d2.choix = choix; ST.ecrire(d2); };
    $('#app').querySelectorAll('.tb-chip').forEach(b => b.onclick = () => { const t = +b.dataset.t; choix = choix.includes(t) ? choix.filter(x => x !== t) : choix.concat(t).sort((x, y) => x - y); maj(); });
    $('#app').querySelectorAll('.tb-presets button').forEach(b => b.onclick = () => { choix = b.dataset.p.split(',').map(Number); maj(); });
    $('#app').querySelectorAll('.tb-mode').forEach(b => b.onclick = () => {
      if (!choix.length && b.dataset.m !== 'pieges') return alerte('Choisis au moins une table !');
      if (b.dataset.m === 'course') { $('#tb-niv').hidden = false; $('#tb-niv').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      jouer(b.dataset.m);
    });
    $('#app').querySelectorAll('.tb-med').forEach(b => b.onclick = () => jouer('course', b.dataset.n));
    $('#tb-son').onclick = () => { son = !son; const d2 = ST.lire(); d2.son = son; ST.ecrire(d2); $('#tb-son').textContent = son ? '🔊 Son activé' : '🔇 Son coupé'; };
    $('#tb-raz').onclick = () => { if (confirm('Effacer tous tes résultats des tables (grille, médailles, records) ?')) { const d2 = ST.lire(); ST.ecrire({ choix: d2.choix, son: d2.son }); page(); } };
  }
  function alerte(t) { const p = document.createElement('p'); p.className = 'tb-alerte'; p.textContent = t; $('.tb-chips').after(p); setTimeout(() => p.remove(), 2500); }
  function grille() {
    const F = ST.lire().faits || {}, N = Math.max(10, ...choix);
    let h = '<table class="tb-grille" aria-label="Grille de maîtrise des tables"><tr><th>×</th>' + Array.from({ length: N }, (_, j) => `<th>${j + 1}</th>`).join('') + '</tr>';
    for (let i = 1; i <= N; i++) {
      h += `<tr><th>${i}</th>`;
      for (let j = 1; j <= N; j++) { const f = F[cle(i, j)], c = !f ? 'g' : f[1] === 0 && f[0] >= 2 ? 'v' : f[0] > 2 * f[1] ? 'v2' : 'o'; h += `<td class="${c}" title="${i} × ${j} = ${i * j}">${f ? i * j : ''}</td>`; }
      h += '</tr>';
    }
    return h + '</table>';
  }

  // ---------- parties
  function jouer(mode, niveau) {
    stop();
    let L = mode === 'pieges' ? pieges() : tousFaits(choix);
    if (mode === 'pieges' && !L.length) return page();
    // « Apprendre » : une seule table à la fois, celle que l'élève connaît le moins bien parmi celles choisies
    const maitrise = t => { const F = ST.lire().faits || {}; let s = 0; for (let k = 1; k <= 10; k++) { const f = F[cle(t, k)]; s += f ? f[0] - 2 * f[1] : -1; } return s; };
    const tA = mode === 'apprendre' ? choix.slice().sort((x, y) => maitrise(x) - maitrise(y))[0] : null;
    G = { mode, niveau, L, n: 0, bons: 0, erreurs: [], pos: 0, robot: 0, debut: Date.now(), dernier: null, ordre: mode === 'apprendre' ? tousFaits([tA]) : null, tA, phase: 1 };
    const av = (typeof Parcours !== 'undefined' && Parcours.avatars[Parcours.choix]) ? Parcours.avatars[Parcours.choix].svg : '';
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Tables de multiplication', '#/tables'], [{ apprendre: 'Apprendre', course: 'La course', chrono: 'Chrono 60 s', pieges: 'Mes pièges' }[mode]]])}
      <div class="tb-jeu">
        <div class="tb-haut"><span id="tb-info"></span><button class="lien" id="tb-quit">✖ Arrêter</button></div>
        ${mode === 'course' ? `<svg class="tb-piste" viewBox="0 0 1000 150" role="img" aria-label="La course"><rect x="0" y="0" width="1000" height="150" rx="14" fill="#eef6e9"/><line x1="40" y1="75" x2="960" y2="75" stroke="#cfe0c6" stroke-width="3" stroke-dasharray="10 8"/><g>${Array.from({ length: ARRIVEE + 1 }, (_, i) => `<line x1="${60 + i * 44}" y1="8" x2="${60 + i * 44}" y2="16" stroke="#9bbd8c" stroke-width="2"/>`).join('')}</g><rect x="944" y="5" width="16" height="140" fill="url(#damier)"/><defs><pattern id="damier" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#222"/><rect x="8" y="8" width="8" height="8" fill="#222"/><rect x="8" width="8" height="8" fill="#fff"/><rect y="8" width="8" height="8" fill="#fff"/></pattern></defs><g id="tb-moi" transform="translate(60 42)"><svg x="-26" y="-26" width="52" height="52" viewBox="-26 -26 52 52">${av}</svg></g><g id="tb-robot" transform="translate(60 112)"><rect x="-16" y="-18" width="32" height="28" rx="6" fill="#b8c4d6" stroke="#4a5568" stroke-width="2"/><circle cx="-7" cy="-6" r="4" fill="#e53e3e"/><circle cx="7" cy="-6" r="4" fill="#e53e3e"/><rect x="-8" y="2" width="16" height="3" fill="#4a5568"/><line x1="0" y1="-18" x2="0" y2="-26" stroke="#4a5568" stroke-width="2"/><circle cx="0" cy="-28" r="3" fill="#f6ad55"/><circle cx="-9" cy="14" r="5" fill="#4a5568"/><circle cx="9" cy="14" r="5" fill="#4a5568"/></g><text x="16" y="47" font-size="14">Toi</text><text x="10" y="117" font-size="14">Robot</text></svg>` : ''}
        ${mode === 'chrono' ? `<div class="tb-barre"><div id="tb-temps"></div></div>` : ''}
        <div class="tb-zone">
          ${mode === 'apprendre' ? `<div class="tb-aide" id="tb-aide"></div>` : ''}
          <div class="tb-carte"><div class="tb-q" id="tb-q" aria-live="polite"></div>
            <input id="tb-rep" ${TACTILE ? 'readonly inputmode="none"' : 'inputmode="numeric"'} autocomplete="off" maxlength="3" aria-label="Ta réponse">
            <div class="tb-retour" id="tb-retour" aria-live="assertive"></div></div>
        </div>
        <div class="tb-pave">${[7, 8, 9, 4, 5, 6, 1, 2, 3].map(k => `<button data-k="${k}">${k}</button>`).join('')}<button data-k="⌫" aria-label="Effacer">⌫</button><button data-k="0">0</button><button data-k="ok" aria-label="Valider">OK</button></div>
      </div>`;
    $('#tb-quit').onclick = () => fin(true);
    window.scrollTo(0, 0); // le jeu doit tenir sur l’écran du téléphone, question en haut
    const inp = $('#tb-rep');
    inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ''); verifier(false); };
    inp.onkeydown = e => { if (e.key === 'Enter') verifier(true); };
    $('#app').querySelectorAll('.tb-pave button').forEach(b => b.onclick = () => { const k = b.dataset.k; if (k === '⌫') inp.value = inp.value.slice(0, -1); else if (k === 'ok') return verifier(true); else if (inp.value.length < 3) inp.value += k; verifier(false); });
    if (mode === 'chrono') { G.reste = 60; tick(); timer = setInterval(tick, 1000); }
    if (mode === 'course') { const pas = MEDAILLES[niveau].pas * 1000; robotT = setInterval(() => { G.robot++; dessinerCourse(); if (G.robot >= ARRIVEE) fin(); }, pas); }
    suivante();
  }
  function tick() { G.reste--; const b = $('#tb-temps'); if (b) { b.style.width = (G.reste / 60 * 100) + '%'; b.classList.toggle('urgent', G.reste <= 10); } info(); if (G.reste <= 0) fin(); }
  function info() {
    const i = $('#tb-info'); if (!i) return;
    i.innerHTML = G.mode === 'chrono' ? `⏱️ <b>${Math.max(0, G.reste)} s</b> · ✅ ${G.bons}` : G.mode === 'course' ? `🏁 Médaille visée : <b>${MEDAILLES[G.niveau].nom}</b> · ${G.pos} / ${ARRIVEE}` : G.mode === 'apprendre' ? `🎓 Table de ${G.tA} · ${G.phase === 1 ? 'dans l’ordre, avec la table' : 'dans le désordre, sans la table'} · ${G.n} / ${G.ordre ? G.ordre.length : G.L.length}` : `🎯 Mes pièges · ${G.n} / ${Math.min(15, G.L.length * 2)}`;
  }
  function suivante() {
    if (!G) return;
    let q;
    if (G.mode === 'apprendre') {
      if (G.n >= G.ordre.length) { if (G.phase === 1) { G.phase = 2; G.n = 0; G.ordre = U.shuffle(tousFaits([G.tA])); } else return fin(); }
      q = G.ordre[G.n]; aideApprendre(q);
    } else if (G.mode === 'pieges' && G.n >= Math.min(15, G.L.length * 2)) return fin();
    else q = tirer(G.L, G.dernier);
    G.q = q; G.dernier = q; G.t0 = Date.now(); G.rate = false;
    $('#tb-q').innerHTML = `${q[0]} × ${q[1]} = <span class="tb-trou">?</span>`;
    const inp = $('#tb-rep'); inp.value = ''; inp.disabled = false; if (!TACTILE) inp.focus();
    info();
  }
  function aideApprendre(q) {
    const a = $('#tb-aide'); if (!a) return;
    if (G.phase === 2) { a.innerHTML = '<p class="note">Maintenant sans la table : à toi de jouer ! 💪</p>'; return; }
    const t = q[0];
    a.innerHTML = `<b>Table de ${t}</b><ul>${Array.from({ length: 10 }, (_, k) => k + 1).map(k => `<li class="${k === q[1] ? 'cur' : ''}">${t} × ${k} = <b>${k < q[1] ? t * k : k === q[1] ? '?' : '…'}</b></li>`).join('')}</ul>`;
  }
  function verifier(force) {
    if (!G || !G.q) return;
    const inp = $('#tb-rep'), v = inp.value, r = G.q[0] * G.q[1];
    if (!v) return;
    if (!force && v.length < String(r).length) return; // validation automatique dès que le bon nombre de chiffres est tapé
    const ok = +v === r;
    if (!G.rate) noter(G.q[0], G.q[1], ok);
    const ret = $('#tb-retour');
    if (ok) {
      bip(true);
      if (!G.rate) { G.bons++; if (G.mode === 'course') { G.pos++; dessinerCourse(); } }
      ret.innerHTML = `<span class="ok">✅ ${G.rate ? 'Oui, c’est bien ' + r : U.pick(['Bravo !', 'Super !', 'Juste !', 'Parfait !', 'Bien joué !'])}</span>`;
      $('#tb-q').innerHTML = `${G.q[0]} × ${G.q[1]} = <b class="ok">${r}</b>`;
      inp.disabled = true; G.n++; G.q = null;
      if (G.mode === 'course' && G.pos >= ARRIVEE) return fin();
      setTimeout(() => { if (G) { ret.innerHTML = ''; suivante(); } }, G.rate ? 900 : 450);
    } else {
      bip(false);
      if (!G.rate) G.erreurs.push(G.q.slice());
      G.rate = true;
      $('#app').querySelector('.tb-carte').classList.remove('secoue'); void $('#app').querySelector('.tb-carte').offsetWidth; $('#app').querySelector('.tb-carte').classList.add('secoue');
      ret.innerHTML = `<span class="ko">❌ ${G.q[0]} × ${G.q[1]} = <b>${r}</b></span><br><span class="tb-astuce">💡 ${astuce(G.q[0], G.q[1])}</span><br><span class="small">Recopie la bonne réponse pour continuer.</span>`;
      inp.value = ''; if (!TACTILE) inp.focus();
      if (G.mode === 'apprendre' || G.mode === 'pieges') { const e = G.mode === 'apprendre' ? G.ordre : null; if (e) e.splice(Math.min(e.length, G.n + 3), 0, G.q.slice()); }
    }
  }
  function dessinerCourse() {
    const x = p => 60 + Math.min(p, ARRIVEE) * 44;
    const m = $('#tb-moi'), r = $('#tb-robot'); if (m) m.setAttribute('transform', `translate(${x(G.pos)} 42)`); if (r) r.setAttribute('transform', `translate(${x(G.robot)} 112)`);
    info();
  }
  function stop() { clearInterval(timer); clearInterval(robotT); timer = robotT = null; }
  function fin(abandon) {
    if (!G) return; stop();
    const g = G; G = null;
    const d = ST.lire(), k = choix.join(','), duree = Math.round((Date.now() - g.debut) / 1000);
    let titre = '', msg = '';
    if (abandon) { titre = 'Partie arrêtée'; msg = `Tu as donné ${g.bons} bonne${g.bons > 1 ? 's' : ''} réponse${g.bons > 1 ? 's' : ''}.`; }
    else if (g.mode === 'course') {
      const gagne = g.pos >= ARRIVEE;
      if (gagne) { d.medailles = d.medailles || {}; const ordre = ['bronze', 'argent', 'or'], deja = d.medailles[k]; if (!deja || ordre.indexOf(g.niveau) > ordre.indexOf(deja)) d.medailles[k] = g.niveau; ST.ecrire(d); }
      titre = gagne ? `🏅 Médaille ${MEDAILLES[g.niveau].nom} !` : '🤖 Le robot a gagné…';
      msg = gagne ? `Tu as franchi la ligne d’arrivée en ${duree} secondes. ${g.niveau !== 'or' ? 'Essaie le niveau suivant !' : 'Tu es un champion des tables ! 🏆'}` : `Tu es arrivé à ${g.pos} / ${ARRIVEE}. Entraîne-toi avec « Apprendre » ou « Mes pièges », puis retente ta chance !`;
    } else if (g.mode === 'chrono') {
      d.records = d.records || {}; const rec = d.records[k] || 0; if (g.bons > rec) { d.records[k] = g.bons; ST.ecrire(d); }
      titre = `⏱️ ${g.bons} bonne${g.bons > 1 ? 's' : ''} réponse${g.bons > 1 ? 's' : ''} en 60 s`; msg = g.bons > rec ? `🎉 Nouveau record (avant : ${rec}) !` : `Ton record : ${rec}. Tu y es presque !`;
    } else { titre = g.mode === 'apprendre' ? `🎉 Table de ${g.tA} terminée !` : '🎉 Bravo, c’est terminé !'; msg = `${g.bons} réussite${g.bons > 1 ? 's' : ''} du premier coup${g.erreurs.length ? `, ${g.erreurs.length} erreur${g.erreurs.length > 1 ? 's' : ''}` : ', aucune erreur'}.`; }
    const errs = [...new Map(g.erreurs.map(([a, b]) => [cle(a, b), [a, b]])).values()];
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Tables de multiplication', '#/tables'], ['Résultat']])}
      <div class="tb-fin"><h1>${titre}</h1><p class="big">${msg}</p>
      ${errs.length ? `<div class="encadre pg"><b>À revoir :</b><ul>${errs.map(([a, b]) => `<li><b>${a} × ${b} = ${a * b}</b> — <span class="small">${astuce(a, b)}</span></li>`).join('')}</ul></div>` : ''}
      <p class="tb-boutons"><button class="btn" id="tb-rejouer">🔁 Rejouer</button> ${errs.length ? '<button class="btn" id="tb-pieges">🎯 Revoir mes pièges</button>' : ''} <button class="btn ghost" id="tb-changer">Changer de jeu</button></p></div>`;
    if (!abandon && (g.mode === 'course' ? g.pos >= ARRIVEE : g.bons >= (g.mode === 'chrono' ? 10 : 5) && g.bons >= g.erreurs.length)) { const z = document.createElement('div'); $('.tb-fin .big').after(z); Defis.reussi(z); }
    $('#tb-rejouer').onclick = () => jouer(g.mode, g.niveau);
    if ($('#tb-pieges')) $('#tb-pieges').onclick = () => jouer('pieges');
    $('#tb-changer').onclick = () => page();
    window.scrollTo(0, 0);
  }
  return { page, stop: () => { stop(); G = null; }, astuce, cle };
})();
