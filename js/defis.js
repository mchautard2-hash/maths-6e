// Défis réussis : tenue du hibou (sur l'appareil) et jauge commune à tous les élèves du niveau (fichier identique en 6e et en 5e).
// Un défi = une série terminée avec au moins la moitié de bonnes réponses, ou l'énigme de la semaine. 3 par jour au maximum.
// Seul « un défi de plus » est envoyé au script du professeur : ni nom, ni résultat, ni identifiant.
const Defis = (() => {
  const N = window.HIBOU_NIVEAU === 6 ? 6 : 5, CLE = `defis${N}e`, MAX = 3, K = '#1b2233', O = '#5a3e1b';
  const url = () => typeof COMPTEUR_URL !== 'undefined' ? COMPTEUR_URL : DRIVE_SYNC_URL;
  const lire = () => { try { const d = JSON.parse(localStorage.getItem(CLE) || '{}'); return d && typeof d === 'object' ? d : {}; } catch (e) { return {}; } };
  const ecrire = d => { try { localStorage.setItem(CLE, JSON.stringify(d)); } catch (e) {} };
  const auj = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const fr = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'), pl = (n, m) => `${fr(n)}\u00a0${m}${n > 1 ? 's' : ''}`;

  // ---------- le hibou à habiller ----------
  // place : tete, yeux, cou, aile, dos ; s : nombre de défis réussis pour débloquer
  const TENUE = [
    { id: 'mortier', p: 'tete', s: 0, n: 'Chapeau de diplômé', d: `<path d="M66 60h88l-44 -22z" fill="#1d4f91"/><path d="M88 58v8q22 9 44 0v-8z" fill="#163d72"/><rect x="104" y="38" width="12" height="6" fill="#1d4f91"/><path d="M154 60v22" stroke="#e8a33a" stroke-width="3"/><circle cx="154" cy="84" r="4" fill="#e8a33a"/>` },
    { id: 'noeud', p: 'cou', s: 1, n: 'Nœud papillon', d: `<path d="M110 146L84 134v24zM110 146l26 -12v24z" fill="#c2412d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><circle cx="110" cy="146" r="6" fill="#e0604b" stroke="${O}" stroke-width="2.5"/>` },
    { id: 'casquette', p: 'tete', s: 2, n: 'Casquette', d: `<path d="M68 66Q70 30 110 30Q150 30 152 66z" fill="#2f8f4e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M110 66h62q-2 -13 -26 -13z" fill="#226b3a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><text x="98" y="58" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">π</text>` },
    { id: 'rondes', p: 'yeux', s: 4, n: 'Lunettes rondes', d: `<g fill="none" stroke="#c2412d" stroke-width="5"><circle cx="88" cy="98" r="23"/><circle cx="132" cy="98" r="23"/><path d="M65 94l-12 -5M155 94l12 -5"/></g>` },
    { id: 'echarpe', p: 'cou', s: 6, n: 'Écharpe', d: `<path d="M60 136Q110 166 160 136l3 15Q110 182 57 151z" fill="#f2b632" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M130 160l6 34h18l-6 -40z" fill="#f2b632" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><path d="M134 176l18 -3M136 186l18 -3" stroke="#c2412d" stroke-width="3.5"/>` },
    { id: 'crayon', p: 'aile', s: 9, n: 'Crayon géant', d: `<g transform="rotate(12 186 130)"><path d="M178 82h16v76l-8 18l-8 -18z" fill="#f8dc4a" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M178 158l8 18l8 -18z" fill="#f4e3c4" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M183.500 170l2.500 6l2.500 -6z" fill="${K}"/><rect x="178" y="74" width="16" height="11" rx="3" fill="#e58a9a" stroke="${O}" stroke-width="3"/></g>` },
    { id: 'bonnet', p: 'tete', s: 12, n: 'Bonnet à pompon', d: `<path d="M68 68Q70 26 110 26Q150 26 152 68z" fill="#3d7cc9" stroke="${O}" stroke-width="4"/><path d="M76 50l10 -8l10 8l10 -8l10 8l10 -8l10 8l8 -7" fill="none" stroke="#fff" stroke-width="3.500"/><rect x="62" y="60" width="96" height="14" rx="7" fill="#fff" stroke="${O}" stroke-width="3.500"/><circle cx="110" cy="20" r="11" fill="#fff" stroke="${O}" stroke-width="3.500"/>` },
    { id: 'cape', p: 'dos', s: 15, n: 'Cape de super-héros', d: `<path d="M70 118Q26 150 22 196Q110 176 198 196Q194 150 150 118z" fill="#8a2fa0" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>` },
    { id: 'etoiles', p: 'yeux', s: 19, n: 'Lunettes étoiles', d: `<g fill="#f8dc4a" stroke="${O}" stroke-width="3" stroke-linejoin="round" fill-opacity=".9">${[88, 132].map(x => `<polygon points="${Array.from({ length: 10 }, (_, k) => { const r = k % 2 ? 13 : 27, a = (-90 + 36 * k) * Math.PI / 180; return `${(x + r * Math.cos(a)).toFixed(1)},${(98 + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}"/>`).join('')}</g><circle cx="88" cy="99" r="7" fill="${K}"/><circle cx="132" cy="99" r="7" fill="${K}"/>` },
    { id: 'loupe', p: 'aile', s: 23, n: 'Loupe de détective', d: `<path d="M178 138l-8 30" stroke="${O}" stroke-width="10" stroke-linecap="round"/><circle cx="185" cy="114" r="22" fill="#dff1ff" stroke="${O}" stroke-width="6"/><path d="M174 106q6 -9 16 -8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` },
    { id: 'magicien', p: 'tete', s: 28, n: 'Chapeau de magicien', d: `<path d="M74 62L118 2L146 62z" fill="#3b2a86" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="110" cy="63" rx="54" ry="10" fill="#4d39a6" stroke="${O}" stroke-width="4"/><path d="M112 24l2.500 6l6 1l-4.500 4l1.500 6l-5.500 -3l-5.500 3l1.500 -6l-4.500 -4l6 -1zM98 44l1.500 4l4 .5l-3 2.500l1 4l-3.500 -2l-3.500 2l1 -4l-3 -2.500l4 -.5z" fill="#f8dc4a"/>` },
    { id: 'medaille', p: 'cou', s: 34, n: 'Médaille', d: `<path d="M74 132L104 160M146 132L116 160" stroke="#1d4f91" stroke-width="9"/><circle cx="110" cy="166" r="17" fill="#f8c93a" stroke="${O}" stroke-width="3.500"/><text x="110" y="173" font-size="20" font-weight="700" text-anchor="middle" fill="${O}">1</text>` },
    { id: 'pirate', p: 'tete', s: 41, n: 'Chapeau de pirate', d: `<path d="M50 66Q62 20 110 22Q158 20 170 66Q110 46 50 66z" fill="${K}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M100 30l20 18M120 30l-20 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` },
    { id: 'compas', p: 'aile', s: 50, n: 'Compas d’or', d: `<path d="M186 84l-14 84M186 84l16 84" stroke="#d9a520" stroke-width="7" stroke-linecap="round"/><path d="M176 128h20" stroke="${O}" stroke-width="3.500"/><circle cx="186" cy="82" r="8" fill="#f8dc4a" stroke="${O}" stroke-width="3"/>` },
    { id: 'couronne', p: 'tete', s: 60, n: 'Couronne', d: `<path d="M70 66L62 24L88 44L110 14L132 44L158 24L150 66z" fill="#f8c93a" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="110" cy="52" r="6" fill="#c2412d"/><circle cx="86" cy="55" r="4.500" fill="#1d4f91"/><circle cx="134" cy="55" r="4.500" fill="#1d4f91"/>` }
  ];
  const PLACES = { tete: 'Sur la tête', yeux: 'Les yeux', cou: 'Autour du cou', aile: 'Dans l’aile', dos: 'Dans le dos' };
  const porte = () => ({ tete: 'mortier', ...(lire().tenue || {}) });
  function hibou(cls, tenue = porte()) {
    const n = lire().n || 0, de = p => { const o = TENUE.find(x => x.id === tenue[p] && x.p === p && x.s <= n); return o ? o.d : ''; };
    return `<svg viewBox="0 -4 220 206" class="${cls}" aria-hidden="true">${de('dos')}<ellipse cx="110" cy="118" rx="58" ry="66" fill="#f4e3c4" stroke="${O}" stroke-width="5"/><path d="M70 74L60 34L94 62M150 74L160 34L126 62" fill="#f4e3c4" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><circle cx="88" cy="98" r="20" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="132" cy="98" r="20" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="92" cy="100" r="8" fill="${K}"/><circle cx="128" cy="100" r="8" fill="${K}"/><circle cx="95" cy="97" r="2.500" fill="#fff"/><circle cx="131" cy="97" r="2.500" fill="#fff"/><path d="M102 116L110 130L118 116z" fill="#e8a33a" stroke="${O}" stroke-width="2"/><path d="M80 150q30 18 60 0" fill="none" stroke="#e3cfa6" stroke-width="5" stroke-linecap="round"/>${['yeux', 'cou', 'tete', 'aile'].map(de).join('')}</svg>`;
  }
  function garderobe() {
    const d = lire(), n = d.n || 0, suiv = TENUE.find(o => o.s > n), T = porte();
    document.title = 'Mon hibou';
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Mon hibou']])}<h1>🦉 Mon hibou</h1>
      <div class="gr"><div class="gr-haut"><div id="gr-hib">${hibou('gr-svg')}</div><div class="gr-txt"><p>Tu as réussi <b>${pl(n, 'défi')}</b>.</p><p>${suiv ? `Encore <b>${pl(suiv.s - n, 'défi')}</b> pour gagner : <b>${suiv.n}</b>.` : 'Tu as débloqué toute la garde-robe, bravo ! 🏆'}</p></div>
        <div class="gr-onglets" role="group" aria-label="Que veux-tu changer ?">${Object.entries(ONGLETS).map(([p, nom]) => `<button type="button" data-o="${p}" aria-pressed="false">${nom}</button>`).join('')}</div></div>
      <div class="gr-choix">${Object.entries(PLACES).map(([p, nom]) => `<div class="gr-liste" data-l="${p}" role="group" aria-label="${nom}"><button type="button" class="gr-obj" data-p="${p}" data-id="" aria-pressed="${!T[p]}"><span class="gr-ico">∅</span><span>Rien</span></button>${TENUE.filter(o => o.p === p).map(o => o.s <= n
        ? `<button type="button" class="gr-obj" data-p="${p}" data-id="${o.id}" aria-pressed="${T[p] === o.id}"><span class="gr-ico">${vignette(o)}</span><span>${o.n}</span></button>`
        : `<div class="gr-obj off"><span class="gr-ico">🔒</span><span>${o.n}<br><small>à ${o.s} défi${o.s > 1 ? 's' : ''}</small></span></div>`).join('')}</div>`).join('')}</div></div>
      <div class="df-info"><b>Comment réussir un défi\u00a0?</b> Termine une série d’automatismes, de tables ou de révision interactive avec au moins la moitié de bonnes réponses, ou trouve l’énigme de la semaine. Jusqu’à ${MAX} défis comptent chaque jour : un peu tous les jours, c’est le mieux !</div>
      <p class="tb-boutons"><a class="btn" href="#/automatismes">⚡ Faire un défi</a></p>`;
    const onglet = p => {
      document.querySelectorAll('.gr-onglets button').forEach(x => x.setAttribute('aria-pressed', x.dataset.o === p));
      document.querySelectorAll('.gr-liste').forEach(x => { x.hidden = x.dataset.l !== p; });
    };
    document.querySelectorAll('.gr-onglets button').forEach(b => b.onclick = () => onglet(b.dataset.o));
    onglet('tete');
    document.querySelectorAll('.gr-obj[data-p]').forEach(b => b.onclick = () => {
      const e = lire(); e.tenue = { ...porte(), [b.dataset.p]: b.dataset.id }; ecrire(e); $('#gr-hib').innerHTML = hibou('gr-svg saut');
      document.querySelectorAll(`.gr-obj[data-p="${b.dataset.p}"]`).forEach(x => x.setAttribute('aria-pressed', x === b));
    });
  }
  const ONGLETS = { tete: 'Tête', yeux: 'Yeux', cou: 'Cou', aile: 'Aile', dos: 'Dos' };
  const BOITE = { tete: '44 0 132 92', yeux: '48 62 124 72', cou: '50 124 120 76', aile: '150 70 66 112', dos: '14 108 192 94' };
  const vignette = o => `<svg viewBox="${BOITE[o.p]}" aria-hidden="true">${o.d}</svg>`;

  // ---------- la jauge commune ----------
  const V = N === 6
    ? { ico: '🎈', nom: 'L’ascension de l’Everest', pas: 10, u: 'm', but: 8849, arrivee: 'le sommet de l’Everest', depart: 'le sol', texte: 'Chaque défi réussi par un élève de 6<sup>e</sup> fait monter la montgolfière de <b>10 m</b>. Objectif : le sommet de l’Everest avant les grandes vacances\u00a0!', E: [[330, 'La tour Eiffel'], [1910, 'Le mont Ventoux'], [4806, 'Le mont Blanc'], [5895, 'Le Kilimandjaro'], [8849, 'L’Everest']] }
    : { ico: '🚀', nom: 'Le voyage vers la Lune', pas: 500, u: 'km', but: 384400, arrivee: 'la Lune', depart: 'la Terre', texte: 'Chaque défi réussi par un élève de 5<sup>e</sup> fait avancer la fusée de <b>500 km</b>. Objectif : atteindre la Lune avant les grandes vacances\u00a0!', E: [[400, 'La Station spatiale'], [20200, 'Les satellites GPS'], [40000, 'Un tour de la Terre'], [192200, 'La moitié du chemin'], [384400, 'La Lune']] };
  let total = null;
  const garder = n => { total = n; const d = lire(); d.total = n; d.vu = Date.now(); ecrire(d); };
  async function appel(q) {
    const c = new AbortController(), m = setTimeout(() => c.abort(), 20000);
    try { const r = await (await fetch(`${url()}?${q}=${N}`, { signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' })).json(); if (Number.isInteger(r.defis)) { garder(r.defis); return true; } } catch (e) {} finally { clearTimeout(m); }
    return false;
  }
  const connu = () => total != null ? total : Number.isInteger(lire().total) ? lire().total : null;
  const part = n => Math.min(100, 100 * n * V.pas / V.but);
  const barre = n => `<span class="jg" aria-hidden="true"><i style="width:${part(n).toFixed(1)}%"></i><b style="left:${Math.min(95, Math.max(4, part(n))).toFixed(1)}%">${V.ico}</b></span>`;
  function carte() {
    const n = connu(); if (n == null) return '';
    return `<a class="sem-carte" href="#/defi"><span class="sem-ico" aria-hidden="true">${V.ico}</span><span class="sem-txt"><span class="sem-tit">${V.nom}</span>${barre(n)}<span class="sem-sous">${n * V.pas >= V.but ? 'Objectif atteint ! 🎉' : `${fr(n * V.pas)}\u00a0${V.u} sur ${fr(V.but)}\u00a0${V.u}`}</span></span><span class="sem-fl" aria-hidden="true">›</span></a>`;
  }
  const semaine = () => `<section class="semaine" aria-label="Cette semaine">${Enigmes.carte()}${carte()}</section>`;
  // dessin du voyage : montagne (6e) ou espace (5e)
  function scene(n) {
    const p = part(n) / 100;
    if (N === 6) {
      const Y = m => 300 - 262 * m / V.but, y = Y(Math.min(V.but, n * V.pas));
      return `<svg class="jg-scene" viewBox="0 0 360 330" role="img" aria-label="La montgolfière est à ${fr(n * V.pas)} mètres"><rect width="360" height="330" rx="16" fill="#cfe8fb"/><path d="M150 300L262 38L360 250V300z" fill="#8d9bb0" stroke="${K}" stroke-width="2"/><path d="M234 104L262 38L291 102l-14 -8l-14 14l-14 -12z" fill="#fff" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><path d="M0 300Q90 284 180 298T360 296V314a16 16 0 0 1 -16 16H16a16 16 0 0 1 -16 -16z" fill="#8cc977" stroke="${K}" stroke-width="2"/>${V.E.map(([m, t], k) => `<path d="M112 ${Y(m)}H${k === 4 ? 256 : 150 + 112 * (300 - Y(m)) / 262}" stroke="${K}" stroke-width="1.500" stroke-dasharray="5 4"/><text x="354" y="${k === 4 ? 30 : Y(m) - 5}" text-anchor="end" font-size="14" font-weight="700" fill="${K}" stroke="#fff" stroke-width="4" paint-order="stroke">${n * V.pas >= m ? '✔ ' : ''}${t}, ${fr(m)} m</text>`).join('')}<path d="M112 30V300" stroke="#fff" stroke-width="3"/><g transform="translate(60 ${Math.max(50, y - 35)})"><path d="M0 -44C-34 -44 -40 -8 -14 14H14C40 -8 34 -44 0 -44z" fill="#e0604b" stroke="${K}" stroke-width="2.500"/><path d="M0 -44C-14 -36 -14 0 -5 14H5C14 0 14 -36 0 -44z" fill="#f8dc4a" stroke="${K}" stroke-width="2"/><path d="M-10 14l4 10M10 14l-4 10" stroke="${K}" stroke-width="2"/><rect x="-8" y="24" width="16" height="11" rx="2" fill="#a9713a" stroke="${K}" stroke-width="2"/></g></svg>`;
    }
    const X = k => 62 + 226 * k / V.but, x = X(Math.min(V.but, n * V.pas));
    return `<svg class="jg-scene" viewBox="0 0 360 200" role="img" aria-label="La fusée est à ${fr(n * V.pas)} kilomètres de la Terre"><rect width="360" height="200" rx="16" fill="#14204a"/>${[[90, 24], [150, 50], [210, 20], [250, 62], [320, 30], [120, 168], [190, 180], [262, 158], [338, 176], [30, 30], [40, 176]].map(s => `<circle cx="${s[0]}" cy="${s[1]}" r="1.800" fill="#fff"/>`).join('')}<path d="M62 104H288" stroke="#9fb4e6" stroke-width="2" stroke-dasharray="3 6"/><circle cx="34" cy="104" r="27" fill="#3f8fe0" stroke="#fff" stroke-width="2"/><path d="M18 92q10 -12 20 -4t-6 12q-12 4 -14 -8zM36 114q12 -6 16 2q-4 10 -12 8z" fill="#7ccf7a"/><circle cx="312" cy="104" r="22" fill="#e9e4cf" stroke="#fff" stroke-width="2"/><circle cx="305" cy="97" r="4" fill="#c9c2a5"/><circle cx="319" cy="111" r="5" fill="#c9c2a5"/>${[[192200, 'moitié']].map(e => `<path d="M${X(e[0])} 96v16" stroke="#fff" stroke-width="2"/><text x="${X(e[0])}" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${e[1]}</text>`).join('')}<text x="34" y="150" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">Terre</text><text x="312" y="148" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">Lune</text><g transform="translate(${x.toFixed(1)} 104)"><path d="M-22 0l-14 -6l4 6l-4 6z" fill="#f8a53a"/><path d="M-20 -9H2Q16 -6 20 0Q16 6 2 9H-20z" fill="#fff" stroke="#c2412d" stroke-width="2.500"/><path d="M-20 -9l-8 -7h12l4 7zM-20 9l-8 7h12l4 -7z" fill="#c2412d"/><circle cx="2" cy="0" r="4" fill="#5aa9ff" stroke="#14204a" stroke-width="1.500"/></g></svg>`;
  }
  function page() {
    document.title = V.nom;
    const dessiner = () => {
      const n = connu(), z = $('#jg-zone'); if (!z) return;
      if (n == null) { z.innerHTML = '<p>La jauge n’est pas disponible pour le moment. Tes défis comptent quand même pour habiller ton hibou !</p>'; return; }
      const m = n * V.pas, suiv = V.E.find(e => e[0] > m);
      z.innerHTML = `${scene(n)}<p class="big jg-calc"><b>${fr(n)}</b> défi${n > 1 ? 's' : ''} × ${fr(V.pas)} ${V.u} = <b>${fr(m)} ${V.u}</b></p>
        ${suiv ? `<p>Prochaine étape : <b>${suiv[1]}</b> (${fr(suiv[0])}\u00a0${V.u}). Il manque <b>${pl(Math.ceil((suiv[0] - m) / V.pas), 'défi')}</b>.</p>` : `<p class="big">🎉 Objectif atteint : vous êtes arrivés ! Bravo à tous.</p>`}
        <ol class="jg-etapes">${V.E.map(e => `<li class="${m >= e[0] ? 'ok' : ''}"><span>${m >= e[0] ? '✅' : '○'}</span> ${e[1]} <small>${fr(e[0])}\u00a0${V.u}</small></li>`).join('')}</ol>`;
    };
    $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Le défi de la classe']])}<h1>${V.ico} ${V.nom}</h1><p>${V.texte}</p><div id="jg-zone">${connu() == null ? '<p>Chargement…</p>' : ''}</div>
      <div class="df-info"><b>Comment faire avancer tout le monde\u00a0?</b> Termine une série d’automatismes, de tables ou de révision interactive avec au moins la moitié de bonnes réponses, ou trouve l’énigme de la semaine. Jusqu’à ${MAX} défis par jour comptent.</div>
      <p class="tb-boutons"><a class="btn" href="#/automatismes">⚡ Faire un défi</a> <a class="btn ghost" href="#/mon-hibou">🦉 Habiller mon hibou</a></p>
      <p class="small">Le site compte seulement le nombre de défis réussis, sans savoir par qui.</p>`;
    if (connu() != null) dessiner();
    appel('defis').then(dessiner);
  }
  // appelé à la fin d'une série réussie ; cible : bloc de résultat en haut duquel s'affiche le message
  function reussi(cible) {
    const d = lire(), j = auj(); if (d.jour !== j) { d.jour = j; d.auj = 0; }
    let h;
    if (d.auj >= MAX) h = `<p>✅ Défi réussi ! Tes ${MAX} défis du jour sont déjà comptés. Reviens demain pour continuer.</p>`;
    else {
      d.auj++; d.n = (d.n || 0) + 1; const gain = TENUE.filter(o => o.s === d.n), suiv = TENUE.find(o => o.s > d.n); ecrire(d);
      const en = connu() != null;
      if (en) garder(connu() + 1);
      if (/github\.io$/.test(location.hostname) && !navigator.webdriver && !Visites.exclu()) appel('defi');
      h = `<p><b>✅ Défi réussi !</b>${en ? ` Tu fais avancer ${V.ico} de <b>${fr(V.pas)}\u00a0${V.u}</b> pour tous les élèves de ${N}<sup>e</sup>.` : ''}</p>${gain.length ? `<p>🎁 Nouveau pour ton hibou : <b>${gain.map(o => o.n).join(', ')}</b> !</p>` : suiv ? `<p class="small">Encore ${pl(suiv.s - d.n, 'défi')} avant le prochain accessoire : ${suiv.n}.</p>` : ''}<p class="tb-boutons"><a class="btn${gain.length ? '' : ' ghost'}" href="#/mon-hibou">🦉 Habiller mon hibou</a>${en ? ' <a class="btn ghost" href="#/defi">Voir le voyage</a>' : ''}</p>`;
    }
    if (cible) { const b = document.createElement('div'); b.className = 'df-gagne'; b.setAttribute('role', 'status'); b.innerHTML = h; cible.appendChild(b); }
  }
  // la jauge se met à jour au plus toutes les 10 minutes sur l'accueil
  function init() {
    if (!url() || !/github\.io$/.test(location.hostname)) return;
    const d = lire(); if (d.vu && Date.now() - d.vu < 6e5) return;
    appel('defis').then(ok => { if (ok && document.body.dataset.vue === 'accueil') { const z = document.querySelector('.semaine'); if (z) z.outerHTML = semaine(); } });
  }
  return { hibou, garderobe, page, reussi, semaine, init, scene, TENUE, _v: V, _total: garder };
})();
