// ===== « Le hibou des maths » : assistant conversationnel gratuit, sans intelligence artificielle =====
// Tout fonctionne dans le navigateur. Le hibou :
//  - comprend des questions écrites librement (mots du cours, fautes de frappe tolérées, synonymes) ;
//  - se souvient du sujet en cours (« je n'ai pas compris », « un autre exemple », « plus dur »…) ;
//  - fait et vérifie les calculs (opérations posées avec retenues), arrondit, encadre, compare, convertit,
//    cherche les diviseurs, teste la divisibilité, écrit les nombres en lettres… en expliquant la méthode ;
//  - explique les notions (contenu de js/hibou-contenu.js), pose des questions corrigées,
//    propose des exercices (générateurs des révisions), des défis et des enquêtes.
const Hibou = (() => {
  const TACTILE = window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches;
  const CHATMD = 'https://chatmd.forge.apps.education.fr/#https://mchautard2-hash.github.io/maths-6e/chatbot.md';
  const av = `<svg viewBox="0 0 80 90" width="40" aria-hidden="true"><ellipse cx="40" cy="55" rx="28" ry="32" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="3"/><circle cx="29" cy="42" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="51" cy="42" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="31" cy="43" r="4" fill="#1b2233"/><circle cx="49" cy="43" r="4" fill="#1b2233"/><path d="M36 52 L40 59 L44 52 Z" fill="#e8a33a"/><path d="M16 30 L22 14 L32 26 M64 30 L58 14 L48 26" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="3"/></svg>`;
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const SYMB = s => String(s).replace(/∉/g, ' n appartient pas ').replace(/∈/g, ' appartient ').replace(/⊥/g, ' perpendiculaire ').replace(/\/\//g, ' parallele ');
  const N = s => U.norm(SYMB(s)).replace(/'/g, ' ').replace(/([a-z])-(?=[a-z])/g, '$1 ').replace(/[?!;«»"]/g, ' ').replace(/(\D)[.:]|[.:](\D|$)/g, '$1 $2').replace(/\s+/g, ' ').trim();
  const F = x => U.fr(x);
  const titreCh = n => (CHAPITRES.find(c => c.n === n) || {}).titre || '';
  // Markdown léger du contenu → HTML (gras, italique, retours à la ligne, fractions LaTeX simples)
  const mdh = s => String(s)
    .replace(/\$\\dfrac\{([^}]*)\}\{([^}]*)\}([^$]*)\$/g, (m, a, b, r) => `<span class="frac"><span>${a}</span><span>${b}</span></span>${r}`)
    .replace(/\$([^$]*)\$/g, '$1').replace(/\{,\}/g, ',').replace(/\\,/g, '\u202f')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<i>$2</i>').replace(/\n/g, '<br>');

  // ---------- état de la conversation
  const S = { n: null, ctx: null, niv: 1, attente: null, essais: 0, journal: [], serie: 0, serieMax: 0, seance: null };

  // ---------- affichage
  function ecouter() {
    const ch = $('#chat'); if (!ch || ch.dataset.ec) return; ch.dataset.ec = 1;
    ch.addEventListener('click', e => { const b = e.target.closest('.ex-q'); if (b) envoyer(b.textContent); });
    ch.addEventListener('submit', e => { const f = e.target.closest('.rep-inline'); if (!f) return; e.preventDefault(); const v = [...f.querySelectorAll('input')].map(i => i.value.trim()); if (v.some(x => !x)) return; f.querySelectorAll('input,button').forEach(i => i.disabled = true); envoyer(v.join(' ')); });
  }
  // suggestions pendant que l'élève écrit (mots du cours, thèmes d'exercices, demandes fréquentes)
  let SUG = null;
  function listeSug() {
    if (SUG) return SUG; const L = [];
    for (const e of GLOS()) { const m = txtMot(e.mot.replace(/\(.*?\)/g, '')); if (m.length > 2) L.push(`c’est quoi « ${m.toLowerCase()} » ?`); }
    for (const x of NOTIONS()) L.push(`explique-moi : ${x.titre.toLowerCase()}`);
    for (const id in Auto.TH) L.push(`des exercices : ${Auto.TH[id].nom.toLowerCase()}`);
    for (let k = 2; k <= 9; k++) L.push(`interroge-moi sur la table de ${k}`);
    L.push('du calcul mental', 'que me conseilles-tu ?', 'mes progrès', 'revoir mes erreurs', 'un défi', 'une enquête', 'une séance de 10 minutes', 'aide-moi à poser 853 : 7', 'où est la carte mentale ?', 'où sont les exercices corrigés ?');
    return SUG = [...new Set(L)];
  }
  function suggerer(v) {
    const z = $('#h-sug'); if (!z) return;
    const w = N(v).split(' ').filter(x => x.length >= 3); if (!w.length || /\d/.test(v) && /[+×x*÷:=]/.test(v)) { z.innerHTML = ''; return; }
    const R = listeSug().map(s => { const ns = N(s); return [s, w.reduce((a, x) => a + (ns.includes(x) ? 2 : ns.split(' ').some(y => y.startsWith(x.slice(0, 4))) ? 1 : 0), 0)]; }).filter(a => a[1] >= w.length).sort((a, b) => b[1] - a[1] || a[0].length - b[0].length).slice(0, 4);
    z.innerHTML = R.length ? '<span class="small">Tu veux dire :</span> ' + R.map(([s]) => `<button type="button" class="sug">${esc(s)}</button>`).join('') : '';
    z.querySelectorAll('.sug').forEach(b => b.onclick = () => envoyer(b.textContent));
  }
  function majBarre() { const e = $('#h-niv'); if (e) e.textContent = `Niveau : ${'★'.repeat(S.niv)}${'☆'.repeat(3 - S.niv)}`; const c = $('#h-ch'); if (c) c.value = S.n || ''; }
  function memoriser() { if (S.prive) return; try { const c = $('#chat'); if (c) sessionStorage.setItem('hibouChat', c.innerHTML.slice(-150000)); } catch (e) {} }
  function page(n, neuf) {
    S.prive = 0;
    S.n = n && BANKS[n] && HIB(n) ? n : null; S.ctx = null; S.attente = null; FILE = []; enCours = false; BTatt = null; gen++; clearTimeout(minuteur);
    const c = S.n ? CHAPITRES.find(x => x.n === S.n) : null;
    $('#app').innerHTML = `${fil(S.n ? [['Accueil', '#/'], [`Chapitre ${S.n}`, `#/ch/${S.n}`], ['Le hibou des maths']] : [['Accueil', '#/'], ['Le hibou des maths']])}
      <div class="ch-head"><span class="ch-ico hib">${av}</span><h1>Le hibou des maths<br><span class="sous">${c ? `Chapitre ${S.n} : ${c.titre}` : 'Pose-moi tes questions de maths'}</span></h1></div>
      <div class="chat-barre">
        <label>📚 Chapitre : <select id="h-ch"><option value="">Tous</option>${HIBOU.map(h => `<option value="${h.n}" ${S.n === h.n ? 'selected' : ''}>${h.n}. ${titreCh(h.n)}</option>`).join('')}</select></label>
        <span id="h-niv" class="h-niv" title="Niveau des exercices"></span>
        <button type="button" class="lien" id="h-taille" title="Agrandir ou réduire le texte">A+ / A−</button>
        <button type="button" class="lien" id="h-nouveau">🆕 Nouvelle conversation</button>
      </div>
      <div class="chat-cadre"><div class="chat" id="chat" aria-live="polite"></div><button type="button" class="chat-bas" id="h-bas" hidden aria-label="Aller au dernier message">⬇</button></div>
      <div class="raccourcis" id="rac"></div>
      <div class="suggest" id="h-sug" aria-label="Suggestions"></div>
      <form class="saisie" id="saisie"><textarea id="msg-h" rows="2" maxlength="300" placeholder="${innerWidth <= 720 ? 'Écris ta question ou ta réponse…' : 'Écris ta question ou ta réponse… (exemples : c’est quoi un diviseur ? · 245 × 12 · arrondis 12,46 au dixième)'}" aria-label="Ton message"></textarea><button class="btn">Envoyer</button></form>
      <p class="note">Le hibou fonctionne dans ton navigateur, sans intelligence artificielle : rien n’est envoyé ni enregistré. Version pour l’ENT : <a href="${CHATMD}" target="_blank" rel="noopener">le hibou sur ChatMD</a>.</p>
      <p>${S.n ? `<a href="#/ch/${S.n}">← Retour au chapitre ${S.n}</a> · ` : ''}<a href="#/">← Retour au menu principal</a></p>`;
    $('#saisie').onsubmit = e => { e.preventDefault(); envoyer($('#msg-h').value); };
    $('#msg-h').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); envoyer($('#msg-h').value); } };
    $('#h-ch').onchange = e => { S.n = +e.target.value || null; S.ctx = null; majBarre(); if (S.n) { dit(`D’accord, on travaille le <b>chapitre ${S.n}</b> : ${titreCh(S.n)}. Que veux-tu faire ?`); menu(); } };
    $('#h-nouveau').onclick = () => { try { sessionStorage.removeItem('hibouChat'); } catch (e) {} page(S.n, true); };
    $('#h-taille').onclick = () => { const c = $('#chat'); c.classList.toggle('grand'); try { localStorage.setItem('hibouGrand', c.classList.contains('grand') ? '1' : ''); } catch (e) {} };
    try { if (localStorage.getItem('hibouGrand')) $('#chat').classList.add('grand'); } catch (e) {}
    majBarre();
    // on retrouve la conversation en cours (dans cet onglet seulement)
    let ancien = null; try { ancien = !neuf && sessionStorage.getItem('hibouChat'); } catch (e) {}
    if (ancien) { $('#chat').innerHTML = ancien; delete $('#chat').dataset.ec; $('#chat').querySelectorAll('.rep-inline input, .rep-inline button').forEach(x => x.disabled = true); $('#chat').querySelectorAll('.msg.lui').forEach(m => { if (/^\s*Re-bonjour/.test(m.querySelector('.txt').textContent)) m.remove(); }); $('#chat').scrollTop = $('#chat').scrollHeight; dit('Re-bonjour ! 😊 On continue ? (Le bouton « 🆕 Nouvelle conversation » efface tout.)'); menu(); ecouter(); return; }
    const ta = $('#msg-h'); ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(140, ta.scrollHeight) + 'px'; suggerer(ta.value); });
    // flèche du haut : rappeler le dernier message écrit
    ta.addEventListener('keydown', e => { if (e.key === 'ArrowUp' && !ta.value && S.dernierMsg) { ta.value = S.dernierMsg; e.preventDefault(); } if (e.key === 'Escape') suggerer(''); });
    const chEl = $('#chat'); chEl.addEventListener('scroll', () => { $('#h-bas').hidden = chEl.scrollHeight - chEl.scrollTop - chEl.clientHeight < 120; });
    $('#h-bas').onclick = () => { chEl.scrollTop = chEl.scrollHeight; };
    if (!TACTILE) setTimeout(() => ta && ta.focus(), 50); // sur téléphone : pas de focus automatique (il masquerait la page)
    dit(`Salut ! Je suis <b>Hibou</b> 🦉. Écris-moi ta question comme tu veux : je t’explique les leçons, je fais et je vérifie les calculs avec toi, je te pose des questions et je t’aide quand tu te trompes.${S.n ? `<br>On travaille le <b>chapitre ${S.n}</b> : ${titreCh(S.n)}.` : ''}`);
    const errs = aRevoir(); if (errs.length) dit(`Content de te revoir ! 😊 La dernière fois, tu as eu un peu de mal avec <b>${nomCle(errs[0]).replace(/^\S+ /, '')}</b>. On commence par le revoir ? (bouton « 🔁 Revoir mes erreurs »)`);
    dit(`<span class="small">Exemples de questions (clique pour essayer) :</span><div class="exemples">${['c’est quoi un diviseur ?', 'donne-moi des divisions à faire', 'du calcul mental', '368 + 457 = 715', 'interroge-moi sur la table de 7', 'où est la carte mentale ?'].map(q => `<button class="ex-q" type="button">${q}</button>`).join('')}</div>`);
    menu();
    ecouter();
  }
  // affichage : les messages du hibou arrivent l'un après l'autre, précédés de « … » (plus vivant et plus lisible)
  let FILE = [], enCours = false, BT = [], BTatt = null, vitesse = 1;
  let minuteur = null, courant = null, tapeEl = null, gen = 0;
  function dit(html) { FILE.push(html); if (!enCours) suivant(); }
  function afficher(html) { const ch = $('#chat'); if (!ch || html == null) return; ch.insertAdjacentHTML('beforeend', `<div class="msg lui"><span class="av-h">${av}</span><div class="txt">${html}</div></div>`); defiler(ch.lastElementChild); const inp = ch.lastElementChild.querySelector('.rep-inline input'); if (inp && !TACTILE) inp.focus({ preventScroll: true }); memoriser(); majBarre(); }
  function suivant() {
    const ch = $('#chat'); if (!ch) { FILE = []; enCours = false; return; }
    if (!FILE.length) { enCours = false; courant = null; if (BTatt) { rendreBoutons(BTatt); BTatt = null; } return; }
    enCours = true; courant = FILE.shift();
    const d = vitesse ? Math.min(700, 250 + courant.replace(/<[^>]+>/g, '').length * 1.2) : 0;
    if (!d) { afficher(courant); return suivant(); }
    ch.insertAdjacentHTML('beforeend', `<div class="msg lui tape"><span class="av-h">${av}</span><div class="txt"><span class="dots"><i></i><i></i><i></i></span></div></div>`); tapeEl = ch.lastElementChild; defiler(tapeEl);
    const g = ++gen, h = courant;
    minuteur = setTimeout(() => { if (g !== gen) return; if (tapeEl) tapeEl.remove(); tapeEl = null; afficher(h); suivant(); }, d);
  }
  // l'élève écrit pendant que le hibou « tape » : on affiche tout de suite ce qui restait
  function vider() {
    if (!enCours) return; clearTimeout(minuteur); gen++; if (tapeEl) tapeEl.remove(); tapeEl = null;
    if (courant) afficher(courant); FILE.forEach(afficher); FILE = []; courant = null; enCours = false;
    if (BTatt) { rendreBoutons(BTatt); BTatt = null; }
  }
  // on montre le début du nouveau message (pas seulement la fin) quand il est long
  function defiler(el) { const ch = $('#chat'); if (!ch || !el) return; const haut = el.offsetTop - ch.offsetTop - 8; ch.scrollTop = el.offsetHeight > ch.clientHeight * 0.7 ? haut : ch.scrollHeight; }
  function moi(t) { const ch = $('#chat'); ch.insertAdjacentHTML('beforeend', `<div class="msg moi"><div class="txt">${esc(t)}</div></div>`); ch.scrollTop = ch.scrollHeight; memoriser(); }
  function boutons(L) { BT = L; if (enCours) { BTatt = L; const r = $('#rac'); if (r) r.innerHTML = ''; } else rendreBoutons(L); }
  function rendreBoutons(L) {
    const r = $('#rac'); if (!r) return;
    const avecMenu = L.some(([t]) => /Menu|Plus…/.test(t)) ? L : L.concat([['🏠 Menu', menu]]);
    BT = avecMenu;
    r.innerHTML = avecMenu.map(([t], i) => `<button class="etiq rac${/Menu/.test(t) ? ' rac-menu' : ''}" data-i="${i}">${t}</button>`).join('');
    r.querySelectorAll('.rac').forEach(b => b.onclick = () => { vider(); const [t, f] = BT[+b.dataset.i]; moi(t.replace(/<[^>]+>/g, '')); f(); });
  }
  function menu() {
    S.attente = null;
    boutons([['📘 Comprendre une leçon', choisirLecon], ['✏️ Un exercice', () => exercice()], ['⚡ Questions flash', () => flash(null)], ['🧮 Vérifier un calcul', () => { dit('Écris ton calcul, avec ou sans ton résultat. Par exemple : <b>245 × 12 = 2 940</b>, <b>52,3 − 7,86</b> ou <b>853 : 7</b>. Si tu veux le poser avec moi, écris « aide-moi à poser 853 : 7 ».'); boutons([['🏠 Menu', menu]]); }], ['🦉 Que me conseilles-tu ?', conseil]].concat(aRevoir().length ? [['🔁 Revoir mes erreurs', revoirErreurs]] : []).concat([['➕ Plus…', plus]]));
  }
  function plus() {
    boutons([['🎯 Tester un chapitre', () => choisirCh(n => entrainement(n))], ['⏱️ Séance de 10 min', () => seance()], ['🧩 Un défi', () => defi()], ['🕵️ Une enquête', () => enquete()], ['✖️ Mes tables', () => { dit('Sur quelle table veux-tu que je t’interroge ? Tu peux aussi jouer dans <a href="#/tables"><b>Tables de multiplication</b></a>.'); boutons([2, 3, 4, 5, 6, 7, 8, 9].map(k => [`Table de ${k}`, () => quizTable(k)])); }], ['📈 Mes progrès', progres], ['🧭 Où trouver… ?', () => guide('')], ['🏠 Menu', menu]]);
  }
  function envoyer(t) {
    t = (t || '').trim(); if (!t) return; S.dernierMsg = t; suggerer(''); vider(); $('#msg-h').value = ''; $('#msg-h').style.height = ''; moi(t);
    try { comprendre(t); } catch (e) { console.error(e); dit('Oups, je me suis emmêlé les plumes 🪶. Peux-tu reformuler ?'); menu(); }
  }

  // ---------- progrès de l'élève (gardés uniquement dans ce navigateur)
  const PG = { lire() { try { return JSON.parse(localStorage.getItem('hibou6e') || '{}'); } catch (e) { return {}; } }, ecrire(d) { try { localStorage.setItem('hibou6e', JSON.stringify(d)); } catch (e) {} } };
  function noter(cle, ok) { const d = PG.lire(); const v = d[cle] || [0, 0]; v[ok ? 0 : 1]++; d[cle] = v; PG.ecrire(d); }
  function aRevoir() { const d = PG.lire(); return Object.entries(d).filter(([, [o, k]]) => k > o).sort((a, b) => (b[1][1] - b[1][0]) - (a[1][1] - a[1][0])).map(([c]) => c); }
  function nomCle(c) { const [t, a, b] = c.split('|'); if (t === 'n') return `📘 ${a} (ch. ${b})`; const sk = BANKS[+a] && BANKS[+a].find(x => x.id === b); return `✏️ ${sk ? sk.nom : b} (ch. ${a})`; }
  function progres() {
    const d = PG.lire(), L = Object.entries(d); S.attente = null;
    if (!L.length) { dit('Je n’ai encore rien noté : réponds à quelques questions ou exercices, et je te montrerai tes progrès ici 📈. (Tes résultats restent dans ton navigateur, personne d’autre ne les voit.)'); return menu(); }
    let ok = 0, ko = 0; L.forEach(([, v]) => { ok += v[0]; ko += v[1]; });
    const forts = L.filter(([, [o, k]]) => o > 0 && o >= 2 * k).map(([c]) => nomCle(c)), faibles = aRevoir().map(nomCle);
    dit(`📈 <b>Tes progrès</b><br>Bonnes réponses : <b>${ok}</b> · erreurs : <b>${ko}</b><div class="encadre ex"><b>✅ Ce que tu réussis bien</b><br>${forts.slice(0, 6).join('<br>') || 'Continue, ça va venir !'}</div><div class="encadre pg"><b>🔁 À retravailler</b><br>${faibles.slice(0, 6).join('<br>') || 'Rien pour l’instant, bravo !'}</div><span class="small">Ces résultats restent uniquement dans ce navigateur.</span>`);
    boutons((faibles.length ? [['🔁 Revoir mes erreurs', revoirErreurs]] : []).concat([['🗑️ Effacer mes résultats', () => { PG.ecrire({}); dit('C’est effacé. On repart de zéro ! 🦉'); menu(); }], ['🏠 Menu', menu]]));
  }
  function revoirErreurs() {
    const L = aRevoir(); if (!L.length) { dit('Tu n’as pas d’erreur à revoir pour le moment. Bravo ! 🎉'); return menu(); }
    const [t, a, b] = L[0].split('|');
    if (t === 'n') { const x = NOTIONS().find(y => y.titre === a && y.n === +b); if (x) { dit(`On reprend une notion qui t’a posé problème : <b>${x.titre}</b>. Relis bien, puis je te repose une question.`); return notion(x); } }
    const sk = BANKS[+a] && BANKS[+a].find(x => x.id === b); if (sk) { dit(`On retravaille : <b>${sk.nom}</b>.`); return exercice(+a, '', sk); }
    menu();
  }

  // ---------- données pédagogiques
  const HIB = n => (typeof HIBOU !== 'undefined' ? HIBOU : []).find(h => h.n === n);
  const NOTIONS = () => { const L = []; for (const h of HIBOU) h.notions.forEach((x, k) => L.push({ ...x, n: h.n, k })); return L; };
  const GLOS = () => { const L = []; for (const n in CARTES) for (const e of CARTES[n].glossaire) L.push({ ...e, n: +n }); return L; };

  // ---------- tolérance aux fautes : distance d'édition
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  const VIDES = new Set('le la les un une des de du d l et ou a au aux en est c ce ca que qui quoi quel quelle quels quelles comment pourquoi je j tu il on me moi te mon ma mes ton ta tes pas ne n pour par sur avec dans se s y faire fait fais veut dire c est explique expliquer moi svp stp merci comprends comprend compris aide aider bien tres plus nombre nombres peux peut pouvoir sais savoir veux voudrais aimerais donne donner un deux ca cela ce cette ces quand ou on va fois'.split(' '));
  ['teste', 'testes', 'test', 'tester', 'montre', 'etapes'].forEach(w => VIDES.add(w));
  // familles de mots : toutes les formes ramenées à un même « lemme »
  const LEMMES = {};
  [['ecrire', 'ecrit', 'ecris', 'ecrire', 'ecriture', 'ecrite', 'ecrivent'], ['lettre', 'lettres'], ['chiffre', 'chiffres'], ['multiplication', 'multiplier', 'multiplie', 'multiplies', 'multiplications', 'multiplient', 'multiplier'], ['multiple', 'multiples'],
   ['division', 'diviser', 'divise', 'divises', 'divisions', 'divisent', 'partager', 'partage'], ['diviseur', 'diviseurs'], ['divisible', 'divisibles', 'divisibilite'], ['arrondi', 'arrondir', 'arrondis', 'arrondit', 'arrondie', 'arrondies', 'arrondissement'],
   ['encadrer', 'encadre', 'encadres', 'encadrement', 'encadrements'], ['comparer', 'compare', 'compares', 'comparaison', 'comparaisons'], ['ranger', 'range', 'ranges', 'rangement', 'classer'], ['convertir', 'convertis', 'convertit', 'conversion', 'conversions', 'convertie'],
   ['addition', 'additionner', 'additionne', 'additions', 'ajouter', 'additionnes'], ['soustraction', 'soustraire', 'soustrait', 'soustractions', 'soustrais', 'enlever'], ['tracer', 'trace', 'traces', 'tracage', 'dessiner', 'dessine'], ['construire', 'construis', 'construit', 'construction', 'constructible'],
   ['poser', 'pose', 'posee', 'poses', 'posees'], ['graduee', 'graduation', 'graduations', 'gradue', 'graduees'], ['parallele', 'paralleles'], ['perpendiculaire', 'perpendiculaires'], ['secante', 'secantes'], ['decimal', 'decimaux', 'decimale', 'decimales', 'virgule', 'virgules'],
   ['fraction', 'fractions'], ['triangle', 'triangles'], ['cercle', 'cercles'], ['polygone', 'polygones'], ['droite', 'droites'], ['segment', 'segments'], ['point', 'points'], ['milieu', 'milieux'], ['rayon', 'rayons'], ['diametre', 'diametres'],
   ['retenue', 'retenues', 'retient', 'retenir'], ['probleme', 'problemes', 'pb'], ['utiliser', 'utilise', 'utilises', 'utilisation', 'sert', 'servir', 'servent'], ['comprendre', 'capte', 'capter', 'pige', 'piger'], ['reste', 'restes'], ['quotient', 'quotients'], ['egalite', 'egalites', 'egal', 'egale'], ['propriete', 'proprietes'], ['codage', 'coder', 'code', 'codes'],
   ['alignes', 'aligne', 'alignement', 'alignee', 'alignees'], ['appartient', 'appartenir', 'appartenance', 'appartiennent'], ['conversion', 'unite', 'unites'], ['abscisse', 'abscisses'], ['diagonale', 'diagonales'], ['sommet', 'sommets'], ['corde', 'cordes'], ['disque', 'disques'],
   ['isocele', 'isoceles'], ['equilateral', 'equilateraux', 'equilaterale'], ['zero', 'zeros'], ['dixieme', 'dixiemes'], ['centieme', 'centiemes'], ['millieme', 'milliemes'], ['entier', 'entiers', 'entiere', 'entieres']].forEach(([l, ...f]) => f.concat(l).forEach(w => LEMMES[w] = l));
  const lem = w => LEMMES[w] || w;
  const mots = t => N(t).split(' ').filter(w => w && !VIDES.has(w)).map(lem);
  const racine = w => lem(w).replace(/(ements|ement|tions|tion|ees|ee|es|s|x|ez|ent)$/, '');
  const proche = (x, w) => x === w || racine(x) === racine(w) || (w.length >= 5 && x.length >= 4 && lev(x, w) <= (w.length >= 8 ? 2 : 1));
  function score(texte, cles) {
    const W = mots(texte); if (!W.length) return 0; const nt = ' ' + W.join(' ') + ' ';
    let best = 0, nb = 0, partiel = 0; const couverts = new Set();
    for (const c of cles) {
      const cw = mots(c); if (!cw.length) continue; const cn = cw.join(' ');
      let v = 0;
      if (nt.includes(' ' + cn + ' ')) v = 3 + cw.length * 2;
      else { let ok = 0; for (const w of cw) if (W.some(x => proche(x, w))) ok++; if (ok === cw.length) v = 2 + cw.length * 2; else if (cw.length > 1 && ok >= cw.length - 1 && ok >= 1) partiel = 1; }
      if (v) { nb++; best = Math.max(best, v); W.forEach((x, i) => { if (cw.some(w => proche(x, w))) couverts.add(i); }); }
    }
    if (!best) return partiel;
    return best + 0.25 * (nb - 1) + 4 * couverts.size / W.length;
  }
  // mots-clés supplémentaires (formulations d'élèves) pour chaque notion
  const EXTRA = {
    'Chiffre ou nombre ?': ['difference chiffre nombre', 'combien de chiffres'],
    'La valeur d’un chiffre (les classes)': ['classes', 'tableau des nombres', 'unites dizaines centaines', 'chiffre des centaines', 'nombre de centaines'],
    'Écrire un nombre en lettres': ['nombres en lettres', 'ecrire lettres', 'cent s', 'vingt s', 'mille s', 'tiret', 'orthographe nombre'],
    'Comparer et ranger': ['plus grand nombre', 'plus petit nombre', 'signe inferieur', 'signe superieur', 'croissant', 'decroissant'],
    'La demi-droite graduée': ['demi droite graduee', 'droite graduee', 'lire graduation', 'valeur graduation', 'trouver abscisse'],
    'Poser une addition (les retenues)': ['retenue', 'additions posees', 'addition posee'],
    'Poser une multiplication': ['zero multiplication', 'decalage', 'decaler ligne', 'ligne des dizaines', 'multiplication posee', 'multiplication deux chiffres'],
    'L’ordre de grandeur': ['estimer resultat', 'estimation', 'environ'],
    'Résoudre un problème': ['quelle operation', 'choisir operation', 'phrase reponse', 'methode probleme'],
    'Segment, droite, demi-droite': ['difference segment droite', 'crochet parenthese', 'noter demi droite', 'notation'],
    'Appartient (∈) ou pas (∉)': ['symbole appartient', 'appartient', 'n appartient pas', 'points alignes', 'alignes'],
    'Coder une figure': ['petits traits', 'traits figure', 'codage', 'coder', 'petit carre'],
    'Le milieu d’un segment': ['trouver milieu', 'placer milieu', 'milieu segment'],
    'Poser une division': ['potence', 'division posee', 'abaisser chiffre', 'division', 'faire une division'],
    'Le vocabulaire de la division euclidienne': ['division euclidienne', 'quotient reste'],
    'Multiples et diviseurs': ['table de multiplication', 'liste diviseurs', 'trouver diviseurs'],
    'Les critères de divisibilité': ['savoir divisible', 'criteres', 'divisible par 2', 'divisible par 3', 'divisible par 4', 'divisible par 5', 'divisible par 9'],
    'Problèmes : que faire du reste ?': ['reste probleme', 'faire du reste'],
    'Tracer avec l’équerre': ['utiliser equerre', 'tracer perpendiculaire', 'tracer parallele', 'construire perpendiculaire', 'construire parallele'],
    'Les trois propriétés': ['proprietes droites', 'rediger demonstration', 'demonstration', 'on sait que', 'or donc'],
    'Les fractions décimales': ['dixieme', 'centieme', 'fraction decimale', 'fraction'],
    'Partie entière et partie décimale': ['nombre decimal', 'partie entiere', 'partie decimale', 'zeros inutiles', 'pareil 0,5 0,50'],
    'Comparer des nombres décimaux': ['comparer decimal', 'ranger decimal', 'plus grand decimal'],
    'Arrondir': ['arrondi', 'valeur approchee dixieme'],
    'Le cercle': ['tracer cercle', 'compas', 'centre cercle'],
    'Rayon, diamètre, corde': ['rayon', 'diametre', 'corde', 'arc'],
    'Les polygones': ['nombre de cotes', 'hexagone', 'pentagone', 'quadrilatere', 'octogone'],
    'Les triangles particuliers': ['isocele', 'equilateral', 'triangle rectangle', 'hypotenuse', 'cotes egaux', 'trois cotes egaux', 'deux cotes egaux', 'meme longueur', 'nature triangle', 'sorte de triangle'],
    'Construire un triangle': ['construire triangle', 'tracer triangle', 'triangle compas'],
    'Additionner et soustraire des décimaux': ['addition decimal', 'soustraction decimal', 'aligner virgule', 'additionner decimal'],
    'Multiplier par 10, 100, 0,1…': ['multiplier par 10', 'multiplier par 100', 'multiplier par 1000', 'multiplier par 0,1', 'decaler virgule'],
    'Convertir des longueurs': ['convertir', 'conversion', 'tableau de conversion', 'metre centimetre', 'unite longueur'],
    'Multiplier deux décimaux': ['virgule multiplication', 'multiplication decimal', 'multiplier decimal', 'virgule produit'],
    'Démontrer en trois étapes': ['faire une demonstration', 'rediger demonstration', 'trois etapes', 'etapes demonstration', 'comment prouver'],
    'La médiatrice d’un segment': ['mediatrice', 'mediatrices', 'definition mediatrice'],
    'À égale distance de deux points': ['egale distance', 'equidistant', 'propriete mediatrice', 'meme distance deux points'],
    'Construire une médiatrice': ['tracer mediatrice', 'construire mediatrice', 'mediatrice compas', 'faire mediatrice'],
    'Le cercle circonscrit à un triangle': ['cercle circonscrit', 'circonscrit', 'concourante', 'mediatrices triangle', 'centre cercle circonscrit'],
    'La distance d’un point à une droite': ['distance point droite', 'distance droite', 'plus court chemin'],
    'Diviser un décimal par un entier': ['diviser decimal', 'division decimal', 'virgule quotient', 'division virgule'],
  };
  function notionsNotees(t) {
    return NOTIONS().map(x => [score(t, [x.titre, ...x.motsCles, ...(EXTRA[x.titre] || [])]) + (S.n === x.n ? 0.5 : 0), x]).filter(a => a[0] >= 3).sort((a, b) => b[0] - a[0]);
  }
  function meilleuresNotions(t, max = 3) { return notionsNotees(t).slice(0, max).map(a => a[1]); }
  function scoreMot(t, e) {
    const m = txtMot(e.mot), court = txtMot(e.mot.replace(/\(.*?\)/g, ''));
    const W = mots(t), premier = mots(court)[0], pos = W.findIndex(x => proche(x, premier || ''));
    return Math.max(score(t, [m]), score(t, [court])) - court.split(' ').length * 0.1 + (e.n === S.n ? 0.05 : 0) - (pos < 0 ? 0 : pos * 0.01);
  }
  // le mot du lexique est-il le sujet principal de la question (premier mot important) ?
  function motPrincipal(t, e) { const W = mots(t), M = mots(txtMot(e.mot.replace(/\(.*?\)/g, ''))); return W.length && M.length && proche(W[0], M[0]) && M.every(w => W.some(x => proche(x, w))); }
  function meilleurMot(t) {
    let best = null, bs = 0;
    for (const e of GLOS()) { const s = scoreMot(t, e); if (s > bs) { bs = s; best = e; } }
    if (best) best = { ...best, sc: bs };
    return bs >= 2.5 ? best : null;
  }
  const txtMot = m => (' ' + m + ' ').replace(/\[\[|\]\]/g, '').replace(/\s[\[(]?[A-Z]{1,2}[\])]?(?=\s)/g, ' ').replace(/[\[\]()]/g, ' ').replace(/…/g, '').replace(/\s+/g, ' ').trim();

  // ---------- connaissances complémentaires (mots courants, ou notions vues plus tard dans l'année)
  const PLUS_TARD = ' <span class="small">(Cette notion n’est pas encore dans les leçons du site : ton professeur la traitera dans un autre chapitre.)</span>';
  const DICO = [
    { cles: ['nombre entier', 'entier naturel', 'nombres entiers'], ch: 1, t: 'Un <b>nombre entier</b> s’écrit sans virgule : 0, 1, 2, 3… 15, 2 026… Il y en a une infinité. Un nombre décimal, lui, peut avoir des chiffres après la virgule (2,5).' },
    { cles: ['nombre pair', 'pair', 'impair', 'nombre impair'], ch: 4, t: 'Un nombre entier est <b>pair</b> s’il est divisible par 2, c’est-à-dire s’il se termine par 0, 2, 4, 6 ou 8. Sinon, il est <b>impair</b> (il se termine par 1, 3, 5, 7 ou 9).' },
    { cles: ['nombre premier', 'premier'], ch: 4, t: 'Un <b>nombre premier</b> a exactement deux diviseurs : 1 et lui-même. Exemples : 2, 3, 5, 7, 11, 13… (1 n’est pas premier).' + PLUS_TARD },
    { cles: ['perimetre', 'tour d une figure'], t: 'Le <b>périmètre</b> d’une figure est la longueur de son contour : on additionne les longueurs de tous ses côtés. Exemple : un rectangle de 5 cm sur 3 cm a pour périmètre 5 + 3 + 5 + 3 = 16 cm.' + PLUS_TARD },
    { cles: ['aire', 'surface'], t: 'L’<b>aire</b> d’une figure mesure la place qu’elle occupe (sa surface), en cm², m²… Exemple : un rectangle de 5 cm sur 3 cm a une aire de 5 × 3 = 15 cm².' + PLUS_TARD },
    { cles: ['angle aigu', 'aigu', 'angle obtus', 'obtus', 'angle plat', 'mesurer un angle', 'rapporteur', 'angle'], t: 'Un <b>angle droit</b> mesure 90° ; un angle <b>aigu</b> est plus petit qu’un angle droit (moins de 90°) ; un angle <b>obtus</b> est plus grand qu’un angle droit (entre 90° et 180°) ; un angle <b>plat</b> mesure 180°. On les mesure avec un rapporteur.' + PLUS_TARD },
    { cles: ['carre d un nombre', 'au carre', 'carre'], t: 'Le <b>carré</b> d’un nombre, c’est ce nombre multiplié par lui-même : 5 au carré = 5 × 5 = 25. (Le carré est aussi un quadrilatère qui a 4 côtés égaux et 4 angles droits.)' },
    { cles: ['priorite', 'priorites de calcul', 'priorite operatoire', 'ordre des calculs'], ch: 2, t: 'Dans un calcul sans parenthèses, on effectue d’abord les <b>multiplications et divisions</b>, puis les additions et soustractions. Les calculs entre <b>parenthèses</b> se font en premier. Exemple : 3 + 4 × 2 = 3 + 8 = 11, mais (3 + 4) × 2 = 7 × 2 = 14. Tu peux m’écrire un calcul, je le fais pas à pas !' },
    { cles: ['heure', 'minute', 'seconde', 'duree', 'heures minutes'], t: '1 heure = 60 minutes ; 1 minute = 60 secondes ; donc 1 h = 3 600 s. Attention : les durées ne se convertissent pas comme les longueurs (on compte par 60, pas par 10) ! Exemple : 1 h 30 min = 90 min = 1,5 h.' },
    { cles: ['quadrilatere particulier', 'rectangle', 'losange', 'carre quadrilatere', 'parallelogramme'], t: 'Quelques quadrilatères particuliers : le <b>rectangle</b> a 4 angles droits ; le <b>losange</b> a 4 côtés de même longueur ; le <b>carré</b> a 4 angles droits et 4 côtés de même longueur.' + PLUS_TARD },
    { cles: ['fraction', 'fractions', 'numerateur', 'denominateur'], ch: 6, t: 'Une <b>fraction</b> s’écrit a/b : b (le <b>dénominateur</b>) dit en combien de parts égales on partage l’unité, a (le <b>numérateur</b>) combien de parts on prend. 3/4 : on partage en 4, on prend 3 parts. Les fractions de dénominateur 10, 100, 1 000… sont les fractions décimales (chapitre 6).' },
    { cles: ['symetrie', 'axe de symetrie', 'symetrique'], t: 'Deux figures sont <b>symétriques</b> par rapport à une droite (l’axe) si elles se superposent quand on plie la feuille le long de cette droite.' + PLUS_TARD },
    { cles: ['pourcentage', 'pourcent', '%'], t: 'Un <b>pourcentage</b> est une proportion sur 100 : 25 % signifie 25 sur 100. Exemple : 25 % de 80, c’est 80 × 25 ÷ 100 = 20.' + PLUS_TARD },
    { cles: ['moyenne'], t: 'Pour calculer une <b>moyenne</b>, on additionne toutes les valeurs, puis on divise par le nombre de valeurs. Exemple : notes 12, 15 et 9 → (12 + 15 + 9) ÷ 3 = 36 ÷ 3 = 12.' + PLUS_TARD },
    { cles: ['proportionnalite', 'proportionnel'], t: 'Deux grandeurs sont <b>proportionnelles</b> si on passe de l’une à l’autre en multipliant toujours par le même nombre. Exemple : 1 stylo coûte 2 €, 3 stylos coûtent 6 €, 5 stylos coûtent 10 €.' + PLUS_TARD },
    { cles: ['solide', 'cube', 'pave', 'pave droit', 'cylindre', 'pyramide'], t: 'Les <b>solides</b> sont des objets en 3 dimensions. Le <b>cube</b> a 6 faces carrées, 12 arêtes et 8 sommets ; le <b>pavé droit</b> a 6 faces rectangulaires.' + PLUS_TARD },
  ];
  function dico(t) { let b = null, bs = 0; for (const d of DICO) { const sc = score(t, d.cles); if (sc > bs) { bs = sc; b = d; } } return bs >= 4 ? { ...b, sc: bs } : null; }

  // ---------- guide du site : où trouver quoi
  function guide(t) {
    const nt = N(t), n = +((nt.match(/chapitre (\d+)/) || [])[1] || S.n || 0), ch = n && CHAPITRES.find(c => c.n === n), L = [];
    const ajoute = (re, txt) => { if (!t || re.test(nt)) L.push(txt); };
    ajoute(/cours|lecon|corrige/.test(nt) && !/exercice/.test(nt) ? /./ : /^$/, ch ? `📘 Le cours et son corrigé du chapitre ${n} : sur la <a href="#/ch/${n}">page du chapitre ${n}</a>, partie 1.` : '📘 Les cours et leurs corrigés : sur la page de chaque chapitre (partie 1). Les chapitres sont sur la <a href="#/">page d’accueil</a>.');
    ajoute(/carte|mental|resume|essentiel/, ch ? `🗺️ La carte mentale du chapitre ${n} : <a href="#/ch/${n}/carte">ici</a>.` : '🗺️ Les cartes mentales : sur la page de chaque chapitre (partie 1).');
    ajoute(/exercice|fiche|corrige|survol/, ch ? `✏️ Les exercices corrigés du chapitre ${n} (correction au survol) : <a href="#/ch/${n}/exercices">ici</a>.` : '✏️ Les exercices corrigés : sur la page de chaque chapitre (partie 2, « S’exercer et réviser »).');
    ajoute(/evaluation|controle|interro|\bds\b|se tester|me tester/, ch && ch.evaluation ? `📝 Le contrôle blanc sur 10 du chapitre ${n}, avec son corrigé : <a href="${ch.evaluation}" target="_blank" rel="noopener">ouvrir le PDF</a>.` : '📝 Les contrôles blancs avec corrigé : sur la page de chaque chapitre (partie 3, « Prêt pour le contrôle ? »).');
    ajoute(/revision|reviser|parcours|controle/, ch ? `🎯 La révision interactive du chapitre ${n} : <a href="#/ch/${n}/quiz">ici</a>.` : '🎯 Les révisions interactives : sur la page de chaque chapitre (partie 2).');
    ajoute(/automatisme|defi du jour|course aux nombres|calcul mental|flash/, (ch && Auto.CONSEILS[n] ? `⚡ Les automatismes du chapitre ${n} : <a href="#/automatismes/${n}">ici</a>.` : '⚡ Les automatismes (par chapitre, course aux nombres, défi du jour) : <a href="#/automatismes">ici</a>.'));
    ajoute(/table/, '✖️ Le jeu des tables de multiplication : <a href="#/tables">ici</a>.');
    ajoute(/permis|equerre|rapporteur/, '📐 Le permis équerre : <a href="https://mathix.org/permis_equerre/" target="_blank" rel="noopener">mathix.org</a> · 🧭 le permis rapporteur : <a href="https://mathix.org/permis_rapporteur/" target="_blank" rel="noopener">mathix.org</a> (sites extérieurs).');
    ajoute(/parent/, '👨‍👩‍👧 Conseils pour les parents : en bas de la <a href="#/">page d’accueil</a>.');
    dit(`🧭 <b>Où trouver…</b><br>${(L.length ? L : ['Tout est sur la <a href="#/">page d’accueil</a> : les chapitres, les automatismes, le jeu des tables et le hibou.']).join('<br>')}`);
    S.ctx = null; menu(); return true;
  }

  // ---------- questions flash (automatismes, esprit « course aux nombres »)
  const AUTO_CLES = { complements: ['complement', 'complement a 100', 'faire 100'], presque: ['ajouter 9', 'ajouter 99', 'enlever 9', 'soustraire 9'], double: ['double', 'moitie', 'triple'], tables: ['table', 'tables', 'tables de multiplication'],
    x10: ['multiplier par 10', 'diviser par 10', 'par 100', 'par 1000', 'par 0,1'], astuces: ['calcul astucieux', 'astuce', 'calcul malin', 'multiplier par 5', 'multiplier par 25', 'multiplier par 11'], manquant: ['nombre manquant', 'terme manquant', 'a trou', 'trou'],
    numeration: ['ecriture des nombres', 'numeration', 'recomposer', 'milliers centaines'], fracdec: ['fraction decimale'], fractions: ['fraction', 'fractions', 'fraction d une quantite', 'quart', 'tiers'], decimaux: ['calcul decimal', 'operation decimal', 'addition decimal'],
    comparer: ['comparer', 'arrondir', 'arrondi', 'encadrer', 'plus grand'], graduee: ['droite graduee', 'graduation', 'abscisse'], division: ['reste', 'division', 'divisible', 'multiple', 'paquet'], durees: ['duree', 'heure', 'minute', 'horaire'],
    mesures: ['conversion', 'convertir', 'unite', 'perimetre', 'aire', 'longueur', 'masse', 'contenance'], problemes: ['probleme', 'programme de calcul', 'fois plus', 'de plus que', 'nombres qui se suivent'], pourcent: ['pourcentage', 'pourcentages', 'pour cent', 'solde', 'proportionnalite', 'prix'], odg: ['ordre de grandeur', 'estimer'] };
  function autoTheme(t) { let b = null, bs = 0; for (const k in AUTO_CLES) { const sc = score(t, AUTO_CLES[k]); if (sc > bs) { bs = sc; b = k; } } return bs >= 3 ? b : null; }
  function flash(id, n = 5) {
    const th = id && Auto.TH[id];
    S.attente = { type: 'flash', id, L: [], i: 0, n, score: 0, essai: 0 }; S.ctx = null;
    dit(`⚡ <b>Questions flash${th ? ` : ${th.nom}` : ''}</b> ! ${n} questions rapides : en cas d’erreur, je te donne tout de suite la correction. Prêt ?`);
    questionFlash();
  }
  function questionFlash() {
    const a = S.attente;
    if (a.i >= a.n) {
      dit(`🏁 <b>${a.score} / ${a.n}</b> du premier coup. ${a.score === a.n ? '🏆 Bravo, sans faute !' : a.score >= a.n * 0.6 ? '👍 Bien joué !' : '💪 Continue à t’entraîner, ça viendra !'}<br>Pour aller plus loin : la <a href="#/automatismes">course aux nombres et le défi du jour</a>.`);
      S.attente = null; return boutons([['⚡ Encore 5 questions', () => flash(a.id)], ['🔀 Un autre thème', () => flash(null)], ['🏃 La course aux nombres', () => { location.hash = '#/automatismes'; }], ['🏠 Menu', menu]]);
    }
    const id = a.id || U.pick(Object.keys(Auto.TH)), q = Auto.generer(id); a.q = q; a.essai = 0;
    dit(`<span class="small">Question ${a.i + 1} / ${a.n} · ${Auto.TH[q.th].ico} ${Auto.TH[q.th].nom}</span><br><b>${q.e}</b>${q.fig ? `<div class="fig-h">${q.fig}</div>` : ''}${q.c ? '' : `<form class="rep-inline"><label><input inputmode="${q.t ? 'text' : 'decimal'}" autocomplete="off" size="8" placeholder="${q.t === 'heure' ? '__ h __' : q.t === 'hm' ? '_ h __ min' : ''}"></label>${q.u ? ` <span>${q.u}</span>` : ''} <button class="btn petit">Valider</button></form>${q.t ? `<span class="small">${q.t === 'heure' ? 'Écris l’heure ainsi : 17 h 05.' : 'Écris la durée ainsi : 1 h 30 min.'}</span>` : ''}`}`);
    boutons((q.c ? q.c.map(c => [c, () => repondreFlash(c)]) : []).concat([['🙋 Je ne sais pas', () => repondreFlash(null)], ['⏹️ Arrêter', menu]]));
  }
  function repondreFlash(v) {
    const a = S.attente, q = a.q; if (!q) return false;
    if (v !== null && q.c && !q.c.includes(v)) { const c = q.c.find(x => N(x) === N(v)); if (!c) return false; v = c; }
    const ok = v === null ? false : Auto.juste(q, v);
    if (ok === null) return false;
    const bonne = Auto.affiche(q), dg = ok || q.c || q.t || v === null ? '' : diagnostiquer({ type: 'num', answer: q.a, enonce: q.e }, U.parseNum(v), v);
    if (ok) a.score++;
    a.q = null;
    dit(`${ok ? `✅ ${U.pick(['Bravo !', 'Exact !', 'Parfait !'])}` : `❌ ${v === null ? 'Pas de souci.' : 'Ce n’est pas ça.'} La bonne réponse est <b>${bonne}</b>.${dg}`}<div class="expl">💡 <b>Méthode :</b> ${q.x}</div>`);
    a.i++;
    if (ok || a.i >= a.n) return questionFlash(), true;
    boutons([[a.i < a.n ? '➡️ Question suivante' : '🏁 Mon score', questionFlash], ['🏠 Menu', menu]]); return true;
  }

  // ---------- thèmes d'exercices : formulations d'élèves → générateur de questions
  const THEMES = {
    '1.chiffres': ['ecrire en chiffres', 'nombre en chiffres', 'dictee de nombres'], '1.lettres': ['en lettres', 'ecrire lettres', 'orthographe nombres', 'nombres en lettres'],
    '1.chiffrede': ['chiffre des', 'nombre de dizaines', 'nombre de centaines', 'classes', 'valeur chiffre', 'tableau de numeration'], '1.decomp': ['decomposer', 'decomposition'],
    '1.comparer': ['comparer entier', 'comparer', 'ranger', 'croissant', 'decroissant', 'plus grand', 'plus petit'], '1.encadrer': ['encadrer', 'intercaler'], '1.reperer': ['demi droite graduee', 'graduee', 'abscisse', 'reperer'],
    '2.vocab': ['somme', 'difference', 'produit', 'terme', 'facteur', 'vocabulaire operations'], '2.addsous': ['addition', 'soustraction', 'poser addition', 'retenue', 'calcul pose', 'operations posees', 'operation'],
    '2.astuce': ['calcul astucieux', 'astucieusement', 'calcul malin', 'regrouper', 'calcul mental'], '2.odg': ['ordre de grandeur', 'estimer', 'estimation'], '2.mult': ['multiplication', 'tables', 'poser multiplication', 'multiplication posee'],
    '2.probleme': ['probleme', 'choisir operation', 'quelle operation'],
    '3.notation': ['segment', 'droite', 'demi droite', 'notation', 'crochet'], '3.appart': ['appartient', 'appartenance', 'alignes'], '3.partie': ['partie de droite', 'partie coloree', 'nommer'],
    '3.inter': ['secante', 'intersection'], '3.milieu': ['milieu', 'milieu segment', 'longueur segment', 'distance'], '3.milieuVF': ['reconnaitre milieu'],
    '4.vocab': ['dividende', 'diviseur', 'quotient', 'reste', 'vocabulaire division'], '4.calcul': ['division', 'division euclidienne', 'poser division', 'potence'], '4.egalite': ['egalite division', 'egalite'],
    '4.multiples': ['multiple', 'diviseur', 'table'], '4.criteres': ['divisible', 'criteres', 'critere divisibilite'], '4.probleme': ['probleme division', 'partage', 'groupement', 'probleme reste'],
    '5.defs': ['perpendiculaire', 'parallele', 'droites paralleles', 'droites perpendiculaires', 'definition', 'notation droites'], '5.reconnaitre': ['reconnaitre figure', 'perpendiculaire figure', 'parallele figure'], '5.proprietes': ['propriete', 'demonstration', 'demontrer', 'deduire', 'on sait que'],
    '5.grille': ['quadrillage', 'grille'], '5.methode': ['tracer', 'equerre', 'construire perpendiculaire', 'construire parallele'],
    '6.fracdec': ['fraction decimale', 'fraction', 'ecriture decimale'], '6.chiffrede': ['dixieme', 'centieme', 'millieme', 'chiffre des dixiemes', 'nombre de dixiemes'], '6.zeros': ['partie entiere', 'partie decimale', 'zeros inutiles'],
    '6.reperer': ['graduee decimal', 'reperer decimal', 'abscisse decimal'], '6.comparer': ['comparer decimal', 'comparer'], '6.ranger': ['ranger decimal', 'ranger', 'croissant', 'decroissant'], '6.encadrer': ['encadrer decimal', 'encadrer', 'intercaler'], '6.arrondi': ['arrondi', 'valeur approchee'],
    '7.vocab': ['cercle', 'centre', 'corde', 'arc', 'vocabulaire cercle'], '7.rayondiam': ['rayon', 'diametre'], '7.position': ['disque', 'position point', 'interieur cercle'], '7.polygones': ['polygone', 'cotes', 'pentagone', 'hexagone', 'quadrilatere'],
    '7.triangles': ['triangle', 'isocele', 'equilateral', 'triangle rectangle', 'hypotenuse'], '7.construire': ['construire triangle', 'constructible'],
    '8.addsous': ['addition decimal', 'soustraction decimal', 'aligner virgule', 'operation decimal', 'calcul decimal'], '8.x10': ['multiplier par 10', 'multiplier par 100', 'multiplier par 1000', 'multiplier par 0,1', 'decaler virgule', 'par 10'],
    '8.conv': ['conversion', 'convertir', 'unite', 'metre', 'gramme', 'litre', 'cm', 'km'], '8.mult': ['multiplication decimal', 'multiplier decimal', 'calcul decimal'], '8.div': ['division decimal', 'diviser decimal', 'quotient decimal'], '8.problemes': ['probleme decimal', 'prix', 'monnaie', 'argent'],
    '9.proprietes': ['propriete droite', 'trois proprietes', 'proprietes des droites'], '9.demo': ['demonstration trois etapes', 'rediger demonstration', 'je sais que'], '9.mediatrice': ['mediatrice', 'reconnaitre mediatrice'], '9.equidistance': ['egale distance', 'equidistant'], '9.construire': ['construire mediatrice', 'tracer mediatrice', 'mediatrice compas'],
    '9.circonscrit': ['cercle circonscrit', 'circonscrit', 'mediatrices triangle', 'concourante'], '9.distance': ['distance point droite', 'distance droite', 'plus court chemin'],
  };
  function themeExercice(t, n0, strict) {
    const dec = /decima|virgule|\d,\d/.test(N(t)), ent = /entier/.test(N(t));
    let best = null, bs = 0;
    for (const k in THEMES) {
      const [n, id] = k.split('.'), sk = BANKS[+n] && BANKS[+n].find(x => x.id === id); if (!sk || (strict && +n !== n0)) continue;
      let sc = score(t, THEMES[k]); if (!sc) continue;
      if (dec && (n === '6' || n === '8')) sc += 2; if (ent && (n === '1' || n === '2' || n === '4')) sc += 2;
      if (!dec && n === '8' && !/conv|unite|metre|gramme|litre|cm|km|prix|monnaie|argent|par 10|par 100|par 0/.test(k + ' ' + N(t))) sc -= 1;
      if (+n === (n0 || S.n)) sc += 0.5;
      if (sc > bs) { bs = sc; best = { n: +n, sk }; }
    }
    return bs >= 3 ? best : null;
  }

  // ---------- compréhension du message
  const A = (nt, ...re) => re.some(r => r.test(nt));
  // demandes fréquentes, reconnues avant l'analyse par mots-clés : [formulation, notion du cours ou texte]
  const PT = (t5, commun) => `<span class="small">${HibouCalcul.NIV === 6 && !commun ? 'Tu verras cela en 5e.' : t5}</span>`;
  const DIRECT = [
    [/pourquoi .*(multiplication|division|fois).*(premier|avant|d abord|prioritaire)|(multiplication|division).*(en premier|avant l addition)/, 'Quelle opération en premier ?'],
    [/quelle? (calcul|operation).*(en premier|d abord|commence)/, 'Quelle opération en premier ?'],
    [/(calcul\w*|trouv\w*|prendre|faire|cherch\w*).*(fraction) d (un nombre|une quantite|une? )/, 'Fraction d’une quantité'],
    [/(calcul\w*|trouv\w*|faire|comment).*pourcentage/, 'Proportion et pourcentage'],
    [/triangle.*(constructible|existe|possible|impossible)|constructible/, 'L’inégalité triangulaire'],
    [/^(c est quoi |explique moi |j ai rien compris aux? |j ai pas compris |je comprends pas )?(une |les |la )?fractions?$/, 'La fraction est un quotient'],
    [/abscisse.*ordonnee|ordonnee.*abscisse/, 'Se repérer dans le plan'],
    [/(tracer|trace|construi\w*|faire|dessiner).*triangle.*(3|trois) (cotes?|longueurs?)|triangle.*(compas)/, 'Construire avec trois côtés'],
    [/(tracer|trace|construi\w*|faire|dessiner|placer).*symetrique/, 'Construire un symétrique'],
    [/^(la |c est quoi la |c est quoi une |qu est ce que la |qu est ce qu une )?symetrie axiale$/, 'La <b>symétrie axiale</b> correspond à un <b>pliage</b> le long d’une droite, l’axe. Le symétrique de A est le point A’ tel que l’axe soit la médiatrice de [AA’].<br>À ne pas confondre avec la symétrie <b>centrale</b>, qui est un <b>demi-tour</b> autour d’un point.'],
    [/symetrie.*axiale.*centrale|symetrie.*centrale.*axiale|axiale (ou|et) centrale|centrale (ou|et) axiale/, '• Symétrie <b>axiale</b> : un <b>pliage</b> le long d’une <b>droite</b> (l’axe).<br>• Symétrie <b>centrale</b> : un <b>demi-tour</b> autour d’un <b>point</b> (le centre).<br>Les deux conservent les longueurs, les angles, l’alignement et les aires.'],
    [/(utilis\w*|sert|lire|mesurer|tracer|placer|marche).*(rapporteur|un angle)|rapporteur.*(comment|utilis|sert|lire)/, '<b>Mesurer un angle avec le rapporteur</b><br>1) Je place le <b>centre</b> du rapporteur sur le <b>sommet</b> de l’angle.<br>2) J’aligne le <b>zéro</b> avec un côté de l’angle.<br>3) Je lis la mesure sur l’autre côté, en suivant la graduation qui part de ce zéro.<br>4) Je vérifie : angle aigu, moins de 90° ; angle obtus, plus de 90°.'],
    [/(tracer|trace|construi\w*|faire|dessiner).*mediatrice/, 'Construire une médiatrice'],
    [/mediatrices? .*triangle|cercle circonscrit/, 'Le cercle circonscrit à un triangle'],
    [/egale distance/, 'À égale distance de deux points'],
    [/axes? .*(rectangle|carre|losange|triangle|cercle|parallelogramme|figure)|(rectangle|carre|losange|triangle|cercle|parallelogramme) .*axes?/, 'Nombre d’<b>axes de symétrie</b> :<br>• rectangle : <b>2</b> ; losange : <b>2</b> ; carré : <b>4</b><br>• triangle isocèle : <b>1</b> ; triangle équilatéral : <b>3</b><br>• parallélogramme quelconque : <b>0</b><br>• cercle : une <b>infinité</b><br>⚠️ Les diagonales d’un rectangle ne sont pas des axes : plie une feuille pour le voir.'],
    [/mediatrice/, 'La <b>médiatrice</b> d’un segment est la droite <b>perpendiculaire</b> à ce segment et qui passe par son <b>milieu</b>.<br>Tout point de la médiatrice de [AB] est à égale distance de A et de B.<br>Au compas : je trace deux arcs de même rayon, de centres A et B (plus de la moitié de AB), puis la droite qui passe par leurs deux points d’intersection.', 'Mediatrice'],
    [/bissectrice/, 'La <b>bissectrice</b> d’un angle est la demi-droite qui le partage en <b>deux angles égaux</b>. Pour un angle de 80°, elle forme deux angles de 40°.'],
    [/alternes? internes?|angles? correspondants?/, 'Deux droites sont coupées par une <b>sécante</b>.<br>• Les angles <b>alternes-internes</b> sont entre les deux droites, de part et d’autre de la sécante.<br>• Les angles <b>correspondants</b> sont du même côté de la sécante, l’un entre les deux droites, l’autre à l’extérieur.<br>Si les deux droites sont <b>parallèles</b>, ces angles sont égaux deux à deux. Réciproquement, s’ils sont égaux, les droites sont parallèles.'],
    [/oppose\w* par le sommet/, 'Deux angles <b>opposés par le sommet</b> ont le même sommet et leurs côtés dans le prolongement l’un de l’autre. Ils ont la <b>même mesure</b>.'],
    [/angles? supplementaires?/, 'Deux angles sont <b>supplémentaires</b> si la somme de leurs mesures est <b>180°</b>. Exemple : 110° et 70°.'],
    [/parallelogramme/, 'Un <b>parallélogramme</b> est un quadrilatère dont les côtés opposés sont <b>parallèles</b> deux à deux. Ses côtés opposés ont la même longueur et ses diagonales se coupent en leur milieu.<br>' + PT('Ce sera le chapitre 8.')],
    [/aire .*triangle/, 'Aire d’un triangle = <b>(base × hauteur) ÷ 2</b>, avec la hauteur perpendiculaire à la base. Exemple : base 6 cm, hauteur 4 cm : (6 × 4) ÷ 2 = 12 cm².<br>' + PT('Tu verras cette formule plus tard dans l’année.')],
    [/\bpgcd\b|plus grand diviseur commun/, 'Le <b>PGCD</b> de deux nombres est leur <b>plus grand diviseur commun</b>. Exemple : les diviseurs communs à 12 et 18 sont 1, 2, 3 et 6. Le plus grand est 6.<br>Écris-moi par exemple « PGCD de 48 et 72 ».'],
    [/\bproba\w*|hasard/, 'La <b>probabilité</b> d’un événement mesure ses chances de se réaliser : 0 s’il est impossible, 1 s’il est certain.<br>Quand toutes les issues ont autant de chances : probabilité = nombre d’issues favorables ÷ nombre total d’issues. Avec un dé équilibré, obtenir 6 : <b>1 chance sur 6</b>.<br>' + PT('Ce sera un chapitre de fin d’année.', 1)],
    [/\bequation/, 'Une <b>équation</b> est une égalité où une lettre remplace un nombre inconnu. Exemple : x + 3 = 7. Je cherche le nombre qui, ajouté à 3, donne 7 : x = 7 − 3 = 4.<br>Tu peux m’écrire « x + 3 = 7 » ou « 5x = 20 ».<br>' + PT('Tu les verras plus tard dans l’année.')],
  ];
  function direct(nt) {
    for (const [re, r, ti] of DIRECT) if (re.test(nt)) { const x = notionDe(ti || r); if (x) { notion(x); return true; } if (/<b>/.test(r)) { dit(`📖 ${r}`); S.ctx = null; boutons([['📘 Choisir une leçon', choisirLecon], ['✏️ Un exercice', () => exercice()], ['🏠 Menu', menu]]); return true; } }
    return false;
  }
  // titres de leçons propres au site de 6e
  const TITRES6 = { 'Construire avec trois côtés': 'Construire un triangle', 'L’inégalité triangulaire': 'Construire un triangle', 'Trouver tous les diviseurs': 'Multiples et diviseurs', 'Mediatrice': 'La médiatrice d’un segment' };
  const notionDe = titre => titre ? NOTIONS().find(y => y.titre === titre || y.titre === TITRES6[titre]) : null;
  const OCCUPE = () => S.attente && !['prio', 'calc'].includes(S.attente.type); // un exercice est en cours : on ne le remplace pas
  // réponse du module de calcul exact ; montre = vrai : on donne toutes les étapes sans faire chercher
  function calculExact(t, montre) {
    const C = HibouCalcul, su = C.suite(t, S.derQ), q = su || t, r = C.repondre(q);
    if (!r) { if (su && calculer(su, N(su))) { S.derQ = su; return true; } return false; }
    S.derQ = q; const x = notionDe(r.notion);
    if (r.T && r.seul && r.etapes > 1 && !montre && !OCCUPE() && !r.fm) { guidePrio(r.T, r.fm, q, x); return true; }
    dit(r.h + (OCCUPE() ? '<br><span class="small">↩️ Ta question d’avant attend toujours ta réponse.</span>' : '')); if (OCCUPE()) return true;
    S.attente = null; S.ctx = x ? { type: 'notion', x, vu: new Set() } : null; boutonsCalc(r.T, r.fm, x); return true;
  }
  function boutonsCalc(T, fm, x) { boutons((T && T.length > 1 ? [['🎲 À moi : un calcul du même type', () => memeType(T, fm, x)]] : []).concat(x ? [[`📘 La leçon : ${x.titre}`, () => notion(x)]].concat(T && T.length > 1 ? [] : [['✏️ Un exercice là-dessus', () => exercice(x.n, x.titre)]]) : []).concat([['🏠 Menu', menu]])); }
  // ----- calcul guidé : l'élève choisit l'opération prioritaire, puis calcule la fin
  function guidePrio(T, fm, q, x) {
    T = HibouCalcul.nettoie(T.map(t => ({ ...t }))); S.ctx = null; S.attente = { type: 'prio', T, T0: T.map(t => ({ ...t })), fm, q, x, err: 0 };
    dit(`🧠 On le fait <b>ensemble</b>, une opération à la fois.${HibouCalcul.NIV === 6 && T.some(t => t.o === '*' || t.o === '÷') && T.some(t => t.o === '+' || t.o === '-') ? '<br><span class="small">(La priorité de × et ÷ sur + et − se travaille surtout en 5e. Entre parenthèses, on calcule toujours en premier.)</span>' : ''}`); etapePrio('');
  }
  const libelle = (T, k, fm) => { const g = z => T[z] && T[z].v ? HibouCalcul.aff(T[z].v, fm) : '( … )'; return T[k].e ? `${T[k - 1] && T[k - 1].v ? (T[k - 1].v.n < 0 ? `(${g(k - 1)})` : g(k - 1)) : '( … )'}${T[k].e === 2 ? '²' : '³'}` : `${g(k - 1)} ${HibouCalcul.SY[T[k].o]} ${T[k + 1].v && T[k + 1].v.n < 0 ? `(${g(k + 1)})` : g(k + 1)}`; };
  // peut-on faire l'opération k maintenant sans changer le résultat ? (2 × 3 + 4 × 5 : on peut commencer par l'un ou l'autre)
  function permise(T, k) {
    const t = T[k], ga = T[k - 1], dr = T[k + 1], av = T[k - 2], ap = T[k + 2]; if (!ga || !ga.v) return false; if (t.e) return true; if (!dr.v || (ap && ap.e)) return false;
    if (t.o === '*' || t.o === '÷') return !(av && (av.o === '÷' || (av.o === '*' && t.o === '÷')));
    return !(av && ['*', '÷', '-'].includes(av.o)) && !(ap && ['*', '÷'].includes(ap.o));
  }
  function etapePrio(debut) {
    const a = S.attente, C = HibouCalcul, P = a.T.map((t, k) => t.o || t.e ? k : -1).filter(k => k >= 0), ex = C.ecris(a.T, a.fm), voir = ['👀 Montre-moi les étapes', () => { S.attente = null; calculExact(a.q, true); }];
    if (P.length === 1) { a.fin = 1; dit(`${debut}Il reste : <b>${ex}</b>. Combien trouves-tu ?<form class="rep-inline"><label>Résultat <input autocomplete="off" size="7"></label> <button class="btn petit">Valider</button></form>`); return boutons([voir, ['🏠 Menu', menu]]); }
    a.fin = 0; dit(`${debut}${debut ? 'Il reste : ' : ''}<b>${ex}</b><br>Quelle opération fais-tu <b>${debut ? 'maintenant' : 'en premier'}</b> ?`);
    boutons(P.map(k => [libelle(a.T, k, a.fm), () => choixPrio(k)]).concat([voir, ['🏠 Menu', menu]]));
  }
  function choixPrio(k) {
    const a = S.attente, C = HibouCalcul; if (!a || a.type !== 'prio') return; const T = a.T, bon = C.prochaine(T), l = libelle(T, k, a.fm);
    if (!permise(T, k)) {
      a.err++; const dans = z => { let n = 0; for (let i = 0; i < z; i++) n += T[i].p === '(' ? 1 : T[i].p === ')' ? -1 : 0; return n; }, b = T[bon.k], c = T[k];
      const w = dans(bon.k) > dans(k) || !T[k - 1].v || (T[k + 1] && !c.e && !T[k + 1].v) ? 'Il y a encore des <b>parenthèses</b> : leur calcul passe avant tout le reste (en commençant par les plus intérieures).' : b.e ? 'Les <b>puissances</b> passent avant les autres opérations.' : (b.o === '*' || b.o === '÷') && (c.o === '+' || c.o === '-') ? 'La <b>multiplication</b> et la <b>division</b> passent avant l’addition et la soustraction.' : 'Ces opérations ont la même priorité : on calcule <b>de la gauche vers la droite</b>.';
      dit(`❌ Pas encore « ${l} ». ${w}${a.err > 1 ? `<br>Ici, il faut commencer par <b>${libelle(T, bon.k, a.fm)}</b>.` : ' Réessaie !'}`); return;
    }
    const v = C.val, av = T.length; C.effectue(T, k); void v; void av; const r = T[T[k - 2] && T[k - 2].v ? k - 2 : T[k - 1] && T[k - 1].v ? k - 1 : 0]; a.err = 0;
    etapePrio(`✅ Oui : ${l} = <b>${C.aff(r.v, a.fm)}</b>.<br>`);
  }
  // un calcul du même type, avec d'autres nombres, corrigé avec l'analyse de l'erreur
  function memeType(T, fm, x) {
    const g = HibouCalcul.semblable(T); if (!g) return x ? exercice(x.n, x.titre) : exercice();
    S.ctx = null; S.attente = { type: 'calc', T: g.T, T0: T, v: g.v, fm, x, essais: 0 };
    dit(`✏️ <b>À toi !</b> Calcule sur ton brouillon, une étape par ligne :<br><b>${g.h}</b>${fm ? '<br><span class="small">Écris une fraction sous la forme 3/4.</span>' : ''}<form class="rep-inline"><label>Résultat <input autocomplete="off" size="7"></label> <button class="btn petit">Valider</button></form>`);
    boutons([['💡 Un indice', indice], ['🙋 Je ne sais pas', solution], ['🏠 Menu', menu]]);
  }
  const rouvre = () => { const f = [...document.querySelectorAll('#chat .rep-inline')].pop(); if (f) f.querySelectorAll('input,button').forEach(i => { i.disabled = false; if (i.tagName === 'INPUT') i.value = ''; }); };
  function etapesDe(T, fm) { const r = HibouCalcul.calcul(T, fm); return `<div class="encadre ex">${r.L.map((l, i) => (i ? '= ' : '') + l).join('<br>')}<br>= <b>${HibouCalcul.aff(r.v, fm)}</b></div>${r.N.length ? `💡 ${[...new Set(r.N)].slice(0, 2).join('<br>💡 ')}` : ''}`; }
  function repondreCalc(t) {
    const a = S.attente, C = HibouCalcul, x = C.lisReponse(t);
    if (a.type === 'prio' && !a.fin && !x) { const z = C.norm(t).replace(/\s/g, ''), k = a.T.findIndex((u, i) => (u.o || u.e) && C.norm(libelle(a.T, i, a.fm).replace(/[()]/g, '')).replace(/\s/g, '') === z.replace(/[()]/g, '')); if (k >= 0) { choixPrio(k); return true; } }
    if (!x) return false;
    const T = a.type === 'calc' ? a.T : a.T0, v = C.calcul(T, a.fm).v, fini = () => { S.attente = null; boutonsCalc(a.type === 'calc' ? a.T0 : a.T0, a.fm, a.x); S.ctx = a.x ? { type: 'notion', x: a.x, vu: new Set() } : null; };
    if (C.egal(x, v)) { dit(`✅ <b>${U.pick(['Bravo', 'Exact', 'Parfait', 'Bien joué'])} !</b>${a.type === 'calc' && !a.essais ? serie(true) : ''}${etapesDe(T, a.fm)}`); fini(); return true; }
    a.essais = (a.essais || 0) + 1; serie(false); const d = C.diagnostic(a.type === 'prio' && a.fin ? a.T : T, x) || C.diagnostic(T, x);
    if (a.essais === 1 || (a.type === 'prio' && !a.fin && a.essais < 3)) { rouvre(); dit(`❌ Ce n’est pas ça.${d ? `<br>🔎 ${d}` : ' Reprends étape par étape.'}<br>Réessaie !`); return true; }
    dit(`❌ Ce n’est toujours pas ça.${d ? `<br>🔎 ${d}` : ''}<br>Regardons ensemble :${etapesDe(T, a.fm)}`); fini(); return true;
  }
  // ----- problème rédigé : on aide à démarrer, sans deviner l'opération
  function problemeGuide(pb) {
    S.ctx = null; dit(`🧩 <b>Cherchons ensemble.</b> C’est toi qui choisis l’opération, voici comment démarrer :<br>1) <b>Ce qu’on cherche</b> : « ${esc(pb.q)} »<br>2) <b>Les nombres de l’énoncé</b> : ${pb.nb.map(F).join(' ; ')}. Écris à côté ce que chacun représente. En vois-tu un qui ne sert pas ?<br>3) <b>Un schéma</b> : dessine la situation.<br>4) <b>La réponse</b> doit-elle être plus grande ou plus petite que ces nombres ?`);
    const [a, b] = pb.nb, D = pb.nb.length === 2, g = Math.max(a, b), p = Math.min(a, b), ess = (o, v) => D ? `<br>Avec tes deux nombres : ${F(o === '−' || o === '÷' ? g : a)} ${o} ${F(o === '−' || o === '÷' ? p : b)} = <b>${v}</b>. Relis l’énoncé avec cette réponse : est-ce <b>logique</b> ?` : '';
    const op = [['➕ J’ajoute', () => `On <b>ajoute</b> quand on réunit des quantités, ou quand on cherche la plus grande (« 5 de plus que… »).${ess('+', F(U.r(a + b)))}`], ['➖ Je soustrais', () => `On <b>soustrait</b> quand on enlève, quand on cherche ce qui reste, ce qui manque ou un écart.${ess('−', F(U.r(g - p)))}`], ['✖️ Je multiplie', () => `On <b>multiplie</b> quand la même quantité est répétée plusieurs fois (des paquets identiques, un prix par objet).${ess('×', F(U.r(a * b)))}`], ['➗ Je divise', () => `On <b>divise</b> quand on partage en parts égales, ou quand on cherche combien de groupes on peut faire.${D && p ? (g % p === 0 || !Number.isInteger(g) || !Number.isInteger(p) ? ess('÷', Number.isInteger(U.r(g / p * 1000)) ? F(U.r(g / p)) : '≈ ' + F(Math.round(g / p * 100) / 100)) : `<br>Avec tes deux nombres : ${F(g)} = ${F(p)} × ${Math.floor(g / p)} + ${g % p}. Que fais-tu du <b>reste</b>, ${g % p} ? Relis la question.`) : ''}`]];
    const B = () => boutons(op.map(([l, f]) => [l, () => { dit(f() + '<br><span class="small">Termine par une phrase réponse, avec l’unité.</span>'); B(); }]).concat([['🏠 Menu', menu]])); B(); return true;
  }
  function comprendre(t) {
    const nt = N(t); S._dern = t; let m0;
    const alerte = HibouCalcul.securite(nt);
    if (alerte) { S.attente = null; S.prive = 1; try { sessionStorage.removeItem('hibouChat'); } catch (e) {} dit(alerte); return boutons([['🏠 Menu', menu]]); }
    // 1. réponse attendue (question, exercice, défi, enquête)
    if (S.attente && ['prio', 'calc'].includes(S.attente.type) && repondreCalc(t)) return;
    if (S.attente && !A(nt, /^(menu|stop|arrete|fin|quitter|autre chose)\b/)) {
      if (A(nt, /\b(indice|aide|aide moi|un coup de pouce|bloque)\b/)) return indice();
      if (A(nt, /\b(je (ne )?sais pas|j sais pas|sais pas|aucune idee|la reponse|solution|donne la reponse|abandon)\b/)) return solution();
      if (reponse(t, nt)) return;
    }
    if (A(nt, /\b(fais|fait|faire|finis) (moi )?(mes?|mon|le|les) (devoirs?|dm|exercices?)\b|\b(reponses?|corriges?|solutions?) (de l|des|du|aux?|a l) (exercices?|dm|devoirs?|fiches?|controles?|evaluations?)\b/) && !A(nt, /\bou (est|sont|trouver)\b/)) { dit('Je ne fais pas les devoirs à ta place 😉, mais on peut les faire <b>ensemble</b> :<br>• recopie-moi un calcul de l’exercice, je te montre les étapes ;<br>• ou dis-moi la notion (« les fractions », « les angles »…), je te réexplique ;<br>• pour une fiche, commence par les <b>exercices corrigés</b> du même chapitre.'); return boutons([['📘 Comprendre une leçon', choisirLecon], ['✏️ Un exercice semblable', () => exercice()], ['🏠 Menu', menu]]); }
    if (A(nt, /\b(ou (est|sont|se trouve|se trouvent|trouver|je trouve|il y a)|comment (je )?trouve|lien|quelle page|sur le site)\b/) && A(nt, /\b(evaluation|evaluations|controles?|cours|lecon|corrige|carte|exercice|fiche|revision|automatisme|defi du jour|course aux nombres|table|permis|equerre|rapporteur|parent)/)) return guide(t);
    if (A(nt, /\b(permis equerre|permis rapporteur)\b/)) return guide(t);
    if (A(nt, /\b(defi du jour)\b/)) { dit('📅 Le défi du jour : les mêmes 10 questions pour toute la classe aujourd’hui, avec la correction tout de suite en cas d’erreur. C’est par <a href="#/automatismes"><b>ici</b></a> !'); return menu(); }
    if (A(nt, /\b(mes progres|progression|mon niveau|mes resultats|mes scores|mon score)\b/)) return progres();
    if ((m0 = nt.match(/^explique moi (.+)$/))) { const x = NOTIONS().find(y => N(y.titre) === m0[1].trim()); if (x) return notion(x); }
    if ((m0 = nt.match(/^des exercices (.+)$/))) { const id = Object.keys(Auto.TH).find(k => N(Auto.TH[k].nom) === m0[1].trim()); if (id) return flash(id); }
    if (A(nt, /\b(calcul mental|calculs mentaux|automatismes?|questions? flash|flash|course aux nombres|can|questions rapides|calcul rapide)\b/)) return flash(autoTheme(t.replace(/calcul mental|automatismes?|flash|course aux nombres/gi, '')));
    if (A(nt, /\b(seance|sceance|session|10 minutes|dix minutes|programme de revision|plan de travail)\b/)) return seance((nt.match(/chapitre (\d)/) || [])[1] ? +(nt.match(/chapitre (\d)/))[1] : null);
    if (A(nt, /\b(conseil\w*|par quoi (je )?commence|je fais quoi|que dois je faire|quoi faire|on fait quoi|que me proposes)\b/)) return conseil();
    if (A(nt, /^(au revoir|bye|salut a plus|a plus|a\+|bonne nuit|a demain|je dois y aller|je m en vais|ciao|tchao)\b/)) return bilanSession();
    if (A(nt, /\b(mes erreurs|revoir mes erreurs|ce que je rate|mes fautes|reviser mes erreurs)\b/)) return revoirErreurs();
    if (A(nt, /^(menu|accueil|retour|stop|arrete|fin|quitter)\b/)) { S.choixCh = null; dit('D’accord ! Que veux-tu faire ?'); return menu(); }
    if (S.choixCh) { const c = (nt.match(/^(?:chapitre |ch |le )?(\d)$/) || nt.match(/chapitre (\d)/) || [])[1]; const f = S.choixCh; S.choixCh = null; if (c && HIB(+c)) { S.n = +c; return f(+c); } }
    // 2. politesse et discussion
    if (A(nt, /^(bonjour|salut|slt|bjr|coucou|hello|bonsoir|yo|wesh|hey|cc)\b/) && nt.split(' ').length > 3) { const reste = t.replace(/^\s*\S+[\s,!]*/, ''); if (reste.trim()) return comprendre(reste); }
    if (A(nt, /^(bonjour|salut|slt|bjr|coucou|hello|bonsoir|yo|wesh|hey|cc)\b/) && nt.split(' ').length <= 3) { dit(U.pick(['Salut ! 😊 Quelle est ta question de maths ?', 'Bonjour ! Sur quoi veux-tu travailler aujourd’hui ?'])); return menu(); }
    if (A(nt, /^(merci|super|cool|genial|top|trop bien)\b/)) { dit(U.pick(['Avec plaisir ! 🦉', 'De rien, c’est un plaisir !', 'Content de t’aider !']) + ' On continue ?'); return suiteContexte(); }
    if (A(nt, /^(ok|d accord|daccord|oui|ouais|vas y|go|c est parti)$/)) return oui();
    if (A(nt, /^(j ai compris|c est bon|compris|ok j ai compris|ah d accord|je comprends|j ai capte)$/)) { if (S.ctx && S.ctx.type === 'notion') return question(S.ctx.x); dit('Super ! 😊 Que veux-tu faire maintenant ?'); return menu(); }
    if (A(nt, /^(non|non merci|pas maintenant)$/)) { dit('Pas de souci ! Pose-moi une autre question quand tu veux.'); return menu(); }
    if (A(nt, /(qui es tu|tu es qui|t es qui|comment tu t appelles|tu es un robot|tu es une ia)/)) { dit('Je suis Hibou, le compagnon de maths de la classe 🦉. Je ne suis pas une intelligence artificielle : je suis un programme qui connaît les leçons de 6e et qui sait faire les calculs. Pose-moi une question !'); return menu(); }
    if (A(nt, /(ca va|comment vas tu|tu vas bien)/)) { dit('Je vais très bien, merci ! Et toi, prêt(e) à faire des maths ? 😄'); return menu(); }
    if (A(nt, /\b(je suis|suis|j suis) (trop |tres |vraiment |super )?(nul|nulle|debile|bete|mauvais|mauvaise|con|conne|idiot|idiote)\b|\bnul(le)? (en|aux) maths?\b|\bj y arrive (pas|jamais)\b/)) { dit('Tu n’es pas nul(le) : se tromper, c’est normal, et ça fait partie de l’apprentissage 🦉. On reprend tranquillement ? Dis-moi la notion qui te bloque, ou choisis une leçon.'); return boutons([['📘 Choisir une leçon', choisirLecon], ['✏️ Un exercice facile', () => { S.niv = 1; exercice(); }], ['🏠 Menu', menu]]); }
    if (A(nt, /\b(con|connard|nul|debile|idiot|ta gueule|tg|merde|putain)\b/)) { dit('Je comprends que les maths peuvent énerver parfois 😅. Mais restons polis ! Dis-moi ce qui te bloque, je vais t’aider.'); return menu(); }
    // 3. demandes liées au sujet en cours
    const autre = S.ctx && S.ctx.type === 'notion' && meilleuresNotions(t, 1)[0];
    if (S.ctx && S.ctx.type === 'notion' && A(nt, /^(voir |revoir |montre moi |je veux )?(la )?(lecon|regle|methode)$/)) return notion(S.ctx.x);
    if (S.ctx && !(autre && autre.titre !== S.ctx.x.titre) && suiviContexte(nt)) return;
    // 4. calculs et questions « à faire »
    if (calculExact(t, /\b(etapes?|montre|corrige|solution|directement)\b/.test(nt))) return;
    if (!/\d/.test(nt) && !A(nt, /\b(exercices?|exos?|entrain\w*|teste|quiz)\b/) && direct(nt)) return;
    if (calculer(t, nt)) { S.derQ = t; return; }
    if (/\d/.test(nt) && !A(nt, /\b(exercices?|exos?|entrain\w*|teste|quiz|chapitre)\b/) && direct(nt)) return;
    if (A(nt, /\b(controle|interro|evaluation|ds)\b/) && A(nt, /\b(demain|bientot|lundi|mardi|mercredi|jeudi|vendredi|semaine|j ai|on a|reviser|revise|preparer)\b/)) { const n = +((nt.match(/chapitre (\d+)/) || [])[1] || (themeExercice(t) || {}).n || chapitreDe(t) || 0); if (n && HIB(n)) { S.n = n; dit(`💪 On prépare ton contrôle sur le <b>chapitre ${n} (${titreCh(n)})</b> :<br>${typeof CTRL5 === 'undefined' ? `1) relis le cours et la <a href="#/ch/${n}/carte">carte mentale</a> ;<br>2) refais les exercices de la <a href="#/ch/${n}">page du chapitre</a> ;<br>3) termine par le contrôle blanc, sans ton cours.` : `1) relis la <a href="#/ch/${n}/carte">carte mentale</a> ;<br>2) cherche les <a href="#/ch/${n}/exercices">exercices corrigés</a> ;<br>3) termine par le <a href="#/ch/${n}/controle">contrôle blanc sur 10</a>.`}<br>Et moi, je peux te réexpliquer une leçon ou t’interroger.`); return boutons([['📘 Les leçons du chapitre', () => lecons(n)], ['🎯 Interroge-moi', () => entrainement(n)], ['⏱️ Séance de 10 min', () => seance(n)], ['🏠 Menu', menu]]); } }
    // 5. activités
    const chNum = (nt.match(/chapitre (\d+)/) || [])[1] ? +(nt.match(/chapitre (\d+)/) || [])[1] : null;
    const demandeExo = A(nt, /\b(exercices?|exos?|exo|entrain\w*|revis\w*|pratiquer|travailler|bosser|interro\w*|controle|evaluation|teste moi|tester|questions?|a faire|fais moi faire|fais moi|donne moi des|je veux faire|je voudrais faire|calculs? a faire|des calculs|une serie|s exercer|m exercer|exerce moi)\b/)
      || A(nt, /\b(des|quelques|plein de|d autres|encore des|autres) (divisions|additions|multiplications|soustractions|conversions|problemes|arrondis|calculs|operations|fractions|encadrements|comparaisons|triangles|cercles)\b/);
    if (A(nt, /\b(defi|defis|enigme|enigmes|casse tete|truc dur|difficile|dur)\b/) && !A(nt, /\b(trop dur|c est dur|difficile a comprendre)\b/)) return defi(chNum || chapitreDe(t));
    if (A(nt, /\b(enquete|enquetes|tache complexe|taches complexes|probleme concret|situation|mission)\b/) || A(nt, /^(un|une|des|donne moi un|donne moi des|je veux un|un autre) (probleme|problemes)$/)) return enquete(chNum || chapitreDe(t));
    if (A(nt, /\b(teste moi|test|quiz|interro|evaluation|score|controle blanc)\b/) && chNum) return entrainement(chNum);
    if (demandeExo) {
      if (A(nt, /\b(controle|interro|evaluation)\b/) && !themeExercice(t) && !chNum) { dit('Un contrôle bientôt ? 💪 Dis-moi sur quel chapitre, et je te fais réviser : d’abord la leçon, puis des questions.'); return choisirCh(n => entrainement(n)); }
      if (!chNum && !themeExercice(t) && autoTheme(t)) return flash(autoTheme(t));
      if (/\b(facile|simple|pas trop dur)\b/.test(nt)) S.niv = 1; if (/\b(dur|difficile|complique)\b/.test(nt)) S.niv = 3;
      return exercice(chNum, t);
    }
    if (chNum && HIB(chNum)) { S.n = chNum; return lecons(chNum); }
    // 6. notions du cours
    let m2; const notes = notionsNotees(t), L = notes.slice(0, 3).map(a => a[1]);
    const mot = meilleurMot(t);
    if (mot && !/difference entre .+ et /.test(nt) && A(nt, /\b(c est quoi|c est qui|qu est.ce|definition|veut dire|signifie|definir|ca veut dire|c quoi|cest quoi|kesako)\b/) && (!notes.length || mot.sc >= notes[0][0] - 3 || motPrincipal(t, mot))) return definition(mot);
    const dc = dico(t);
    if (dc && !/difference entre .+ et /.test(nt) && (!L.length || dc.sc >= notes[0][0] - 0.5) && !(mot && motPrincipal(t, mot))) { dit(`📖 ${dc.t}`); S.ctx = L[0] ? { type: 'notion', x: L[0], vu: new Set() } : null; return boutons((dc.ch && HIB(dc.ch) ? [[`📘 Leçons du chapitre ${dc.ch}`, () => lecons(dc.ch)]] : []).concat([['📘 Choisir une leçon', choisirLecon], ['🏠 Menu', menu]])); }
    // « la différence entre X et Y »
    if ((m2 = nt.match(/difference entre (?:un |une |le |la |les |l )?(.+?) et (?:un |une |le |la |les |l )?(.+)$/)) && !/\d/.test(nt)) {
      const x1 = meilleuresNotions(m2[1], 1)[0], x2 = meilleuresNotions(m2[2], 1)[0];
      if (x1 && x2 && x1.titre === x2.titre) return notion(x1);
      const g1 = meilleurMot(m2[1]); let g2 = meilleurMot(m2[2]);
      if (g1 && g2) { const w1 = mots(m2[1])[0], alt = GLOS().filter(e => scoreMot(m2[2], e) >= 2.5 && e.mot !== g1.mot && N(e.def + ' ' + e.mot).includes(w1)); if (alt.length) g2 = alt[0]; }
      if (g1 && g2) { dit(`Comparons les deux :<div class="encadre ex"><b>${g1.mot}</b> : ${g1.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (q, k, w) => w || k)}</div><div class="encadre ex"><b>${g2.mot}</b> : ${g2.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (q, k, w) => w || k)}</div>`); return boutons((x1 ? [[`📘 ${x1.titre}`, () => notion(x1)]] : []).concat(x2 && (!x1 || x2.titre !== x1.titre) ? [[`📘 ${x2.titre}`, () => notion(x2)]] : []).concat([['🏠 Menu', menu]])); }
    }
    if (L.length) {
      // pas sûr ? on demande plutôt que de répondre à côté
      if (notes.length > 1 && notes[0][0] < 6 && notes[1][0] >= notes[0][0] - 0.5 && notes[0][1].titre !== notes[1][1].titre) {
        dit('Je veux être sûr de bien t’aider 🦉 : tu parles de quoi exactement ?');
        return boutons(L.map(x => [`📘 ${x.titre} (ch. ${x.n})`, () => notion(x)]).concat([['✏️ Plutôt un exercice', () => exercice(L[0].n, t)], ['🏠 Menu', menu]]));
      }
      const x = L[0];
      if (A(nt, /\b(exemple)\b/)) return notion(x, 'exemple');
      if (A(nt, /\b(piege|erreur|attention)\b/)) return notion(x, 'piege');
      notion(x);
      if (L.length > 1) boutons(BT.concat(L.slice(1).map(y => [`📘 Plutôt : ${y.titre}`, () => notion(y)])));
      return;
    }
    if (mot) return definition(mot);
    if (A(nt, /\b(rien compris|pas compris|comprends pas|comprend pas|comprends rien|perdu|je suis nul|je suis nulle|j y arrive pas|galere)\b/)) { dit('Pas de panique, on va y aller pas à pas 🦉. Dis-moi ce qui te bloque : écris le mot ou la leçon (par exemple « le quotient », « les parallèles », « poser une division »), ou choisis le chapitre :'); return choisirLecon(); }
    if (A(nt, /\b(explique|lecon|cours|apprendre|revoir)\b/)) { dit('Quelle leçon veux-tu revoir ? Écris son nom ou choisis :'); return choisirLecon(); }
    if (A(nt, /\b(aide|aider|aidez|help|m aider|que faire|je sais pas quoi faire|tu sais faire quoi|tu fais quoi|que sais tu faire)\b/)) { dit('Voici ce que je sais faire 🦉 :<br>• t’expliquer une leçon (« c’est quoi un multiple ? », « comment on arrondit ? »)<br>• te donner des exercices sur un thème (« des divisions », « un exercice sur les conversions »)<br>• faire et vérifier un calcul (« 245 × 12 = 2 940 ? », « 853 : 7 »)<br>• arrondir, encadrer, comparer, convertir, trouver des diviseurs, écrire un nombre en lettres<br>• te proposer un défi ou une enquête.'); return menu(); }
    if (A(nt, /\b(deteste|nul|ennuyeux|ennui|marre|j aime pas|j aime pas les maths|c est nul)\b/)) { dit('Je comprends, les maths ne sont pas toujours faciles 😕. Mais chaque petite réussite compte ! On essaie un défi rigolo, ou je t’explique ce qui te pose problème ?'); return boutons([['🧩 Un défi', () => defi()], ['📘 Une leçon', choisirLecon], ['🏠 Menu', menu]]); }
    // 7. hors sujet ou incompris
    if (A(nt, /\b(fortnite|minecraft|roblox|jeu|jeux|video|youtube|tiktok|foot|football|musique|chanson|film|serie|manga|pokemon|meteo|blague|anime|instagram|snap|chat|chien)\b/)) { dit('Ça a l’air chouette 😄, mais moi je suis un hibou des <b>mathématiques</b> : je ne sais parler que de maths ! On s’y remet ?'); return menu(); }
    incompris(t);
  }
  function incompris(t) {
    if (S.attente && ['choix', 'defi', 'exo', 'flash', 'table', 'guide', 'prio', 'calc'].includes(S.attente.type)) { dit('Je n’ai pas reconnu ta réponse 🤔. Clique sur une des réponses proposées (ou écris-la), ou demande-moi un <b>indice</b>. Tu peux aussi écrire « menu » pour faire autre chose.'); return; }
    const proches = NOTIONS().map(x => [x, mots(t).reduce((s, w) => s + [x.titre, ...x.motsCles].join(' ').split(/\s+/).map(N).filter(c => c.length > 3 && (c.startsWith(w.slice(0, 4)) || lev(c, w) <= 2)).length, 0)]).filter(a => a[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3).map(a => a[0]);
    dit(`Hmm 🤔, je n’ai pas bien compris${proches.length ? '. Tu parles peut-être de :' : '.'}${proches.length ? '' : '<br>Tu peux m’écrire par exemple :<br>• <i>c’est quoi un multiple ?</i><br>• <i>245 × 12</i><br>• <i>est-ce que 2 345 est divisible par 3 ?</i><br>• <i>simplifie 12/18</i><br>• <i>arrondis 8,725 au dixième</i>'}`);
    boutons(proches.map(x => [`📘 ${x.titre}`, () => notion(x)]).concat([['📘 Choisir une leçon', choisirLecon], ['🏠 Menu', menu]]));
  }
  function chapitreDe(t) { const L = meilleuresNotions(t, 1); return L.length ? L[0].n : null; }
  function oui() {
    if (S.attente) { dit('Alors, quelle est ta réponse ? 😊 (Tu peux aussi demander un <b>indice</b>.)'); return; }
    if (S.ctx && S.ctx.type === 'notion') return question(S.ctx.x);
    if (S.ctx && S.ctx.suite) return S.ctx.suite();
    dit('Super ! Que veux-tu faire ?'); menu();
  }
  function suiteContexte() { if (S.ctx && S.ctx.type === 'notion') boutonsNotion(S.ctx.x); else menu(); }

  // ---------- suivi du sujet en cours
  function suiviContexte(nt) {
    const c = S.ctx;
    if (c.type === 'notion') {
      const x = c.x;
      if (A(nt, /(pas compris|comprends pas|comprend pas|comprends rien|j ai pas capte|autrement|reexplique|re explique|encore une fois|plus simple|pas clair|hein|quoi)$/) || A(nt, /^(pas compris|j ai pas compris|je comprends pas|autrement|explique autrement|j y arrive pas)/)) return notion(x, 'autre'), true;
      if (A(nt, /\b(un autre exemple|autre exemple|encore un exemple|exemple)\b/)) { if (c.vu && c.vu.has('exemple')) exempleGenere(x.n); else notion(x, 'exemple'); return true; }
      if (A(nt, /\b(piege|erreur|attention)\b/)) return notion(x, 'piege'), true;
      if (A(nt, /^(teste moi|test|question|interroge moi|pose moi une question|une question|j ai compris|compris|c est bon|ok j ai compris)/)) return question(x), true;
      if (A(nt, /^(un exercice|exercice|entraine moi|un exo)/)) return exercice(x.n, x.titre), true;
      if (A(nt, /^(suivant|suite|apres|la suite|notion suivante|et apres)/)) { const h = HIB(x.n), y = h.notions[x.k + 1]; if (y) notion({ ...y, n: x.n, k: x.k + 1 }); else { dit(`C’était la dernière notion du chapitre ${x.n} ! Tu veux te tester sur tout le chapitre ?`); S.ctx = { type: 'fin', suite: () => entrainement(x.n) }; boutons([[`🎯 Je me teste sur le chapitre ${x.n}`, () => entrainement(x.n)], ['🏠 Menu', menu]]); } return true; }
      if (A(nt, /^pourquoi/)) return notion(x, 'autre'), true;
    }
    if (c.type === 'exo' || c.type === 'fini') {
      if (A(nt, /^(encore|un autre|une autre|autre exercice|encore un|again|on continue|continue|suivant|la suite|next|ok encore)/)) return exercice(c.n, '', c.fixe), true;
      if (A(nt, /\b(plus dur|plus difficile|plus compliqu|niveau superieur|trop facile)\b/)) { S.niv = Math.min(3, S.niv + 1); dit('D’accord, je monte le niveau ! 💪'); exercice(c.n, '', c.fixe); return true; }
      if (A(nt, /\b(plus facile|plus simple|trop dur|trop difficile)\b/)) { S.niv = Math.max(1, S.niv - 1); dit('Pas de souci, on reprend plus doucement.'); exercice(c.n, '', c.fixe); return true; }
      if (A(nt, /(pas compris|comprends pas|pourquoi|explique)/) && c.q) { dit(`Reprenons la correction :<div class="expl">${c.q.expl || ''}</div>Si tu veux, je peux aussi te réexpliquer la leçon.`); const x = meilleuresNotions(c.sk ? c.sk.nom : '', 1)[0]; boutons([x ? [`📘 Revoir : ${x.titre}`, () => notion(x)] : ['📘 Choisir une leçon', choisirLecon], ['✏️ Un autre exercice', () => exercice(c.n, c.sujet)], ['🏠 Menu', menu]]); return true; }
    }
    return false;
  }

  // ---------- leçons
  function choisirLecon() {
    if (S.n) return lecons(S.n);
    dit('Quel chapitre ?'); boutons(HIBOU.map(h => [`${h.emoji} ${h.n}. ${titreCh(h.n)}`, () => { S.n = h.n; lecons(h.n); }]));
  }
  function choisirCh(f) { S.choixCh = f; dit('Sur quel chapitre ? (clique ou écris son numéro)'); boutons(HIBOU.map(h => [`${h.emoji} ${h.n}. ${titreCh(h.n)}`, () => { S.n = h.n; f(h.n); }])); }
  function lecons(n) {
    const h = HIB(n); S.ctx = null;
    dit(`${h.emoji} <b>Chapitre ${n} : ${titreCh(n)}</b><br>Quelle notion veux-tu revoir ?`);
    boutons(h.notions.map((x, k) => [x.titre, () => notion({ ...x, n, k })]).concat([[`🎯 Me tester sur le chapitre ${n}`, () => entrainement(n)], ['📚 Autre chapitre', () => { S.n = null; choisirLecon(); }]]));
  }
  function notion(x, part) {
    S.n = x.n; S.attente = null;
    const vu = S.ctx && S.ctx.type === 'notion' && S.ctx.x.titre === x.titre ? S.ctx.vu : new Set();
    S.ctx = { type: 'notion', x, vu };
    const h = HIB(x.n);
    if (part === 'autre') { vu.add('autre'); dit(`🤔 <b>Autrement dit…</b><br>${mdh(x.autre)}`); }
    else if (part === 'exemple') { vu.add('exemple'); dit(`💡 <b>Exemple : ${x.titre}</b>${x.fig ? `<div class="fig-h">${x.fig}</div>` : '<br>'}${mdh(x.exemple)}`); }
    else if (part === 'piege') { vu.add('piege'); dit(`⚠️ <b>Le piège à éviter</b><br>${mdh(x.piege)}`); }
    else {
      vu.add('exemple'); vu.add('piege');
      dit(`${h.emoji} <b>${x.titre}</b><br>${mdh(x.simple)}${x.fig ? `<div class="fig-h">${x.fig}</div>` : ''}<div class="encadre ex"><b>💡 Exemple</b><br>${mdh(x.exemple)}</div><div class="encadre pg"><b>⚠️ Le piège</b><br>${mdh(x.piege)}</div><span class="small">Tu peux me dire « je n’ai pas compris », « un autre exemple » ou « teste-moi ».</span>`);
    }
    boutonsNotion(x);
  }
  function boutonsNotion(x) {
    const h = HIB(x.n), y = h.notions[x.k + 1];
    boutons([['✅ J’ai compris : teste-moi !', () => question(x)], ['🤔 Explique autrement', () => notion(x, 'autre')], ['💡 Un autre exemple', () => exempleGenere(x.n)], ['✏️ Un exercice', () => exercice(x.n, x.titre)]].concat(y ? [[`➡️ ${y.titre}`, () => notion({ ...y, n: x.n, k: x.k + 1 })]] : []).concat([['🏠 Menu', menu]]));
  }
  function definition(e, x) {
    const def = e.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, t) => t || k);
    dit(`🔎 <b>${e.mot}</b><br>${def}${e.fig ? `<div class="fig-h">${e.fig}</div>` : ''}<span class="small">Chapitre ${e.n} : ${titreCh(e.n)}</span>`);
    const nx = x || meilleuresNotions(txtMot(e.mot), 1)[0];
    S.ctx = nx ? { type: 'notion', x: nx, vu: new Set() } : null;
    boutons((nx ? [[`📘 La leçon : ${nx.titre}`, () => notion(nx)], ['✅ Teste-moi', () => question(nx)]] : []).concat([['💡 Un exemple', () => exempleGenere(e.n)], ['🏠 Menu', menu]]));
  }
  // exemple corrigé tiré des générateurs de questions
  function exempleGenere(n) {
    const q = tirer(n, S.niv, S.ctx && S.ctx.x ? S.ctx.x.titre : '');
    if (!q) return dit('Je n’ai pas d’autre exemple pour ce chapitre, désolé !');
    const rep = q.q.type === 'qcm' ? q.q.answer : q.q.type === 'multi' ? q.q.labels.map((l, i) => `${l} ${F(q.q.answer[i])}`).join(' ; ') : (q.q.show || F([].concat(q.q.answer)[0])) + (q.q.unit ? ' ' + q.q.unit : '');
    dit(`💡 <b>Un exemple corrigé</b><br>${q.q.enonce}${q.q.svg ? `<div class="fig-h">${q.q.svg}</div>` : ''}<div class="encadre ex">Réponse : <b>${rep}</b><br>${q.q.expl || ''}</div>`);
  }

  // ---------- questions à choix (contenu du hibou)
  function question(x, mode) {
    const Q = x.q; const choix = U.shuffle([[Q.ok[0], null]].concat(Q.ko.map(c => [c[0], c[1]])));
    S.attente = { type: 'choix', x, Q, choix, mode }; S.essais = 0;
    dit(`${mode ? `<span class="small">Question ${mode.i + 1} / ${mode.L.length} · ${x.titre}</span><br>` : '❓ <b>À toi de jouer !</b><br>'}${mdh(Q.e)}${x.qfig ? `<div class="fig-h">${x.fig}</div>` : ''}<span class="small">Clique sur une réponse ou écris-la.</span>`);
    boutons(choix.map(([t]) => [esc(t), () => repondreChoix(t)]).concat(mode ? [] : [['💡 Un indice', indice]]));
  }
  function repondreChoix(t) {
    const a = S.attente, nt = N(t), c = a.choix.find(([v]) => N(v) === nt || N(v).replace(/\s/g, '') === nt.replace(/\s/g, ''));
    if (!c) return false;
    const juste = c[1] === null;
    if (!a.note) { a.note = 1; noter(`n|${a.x.titre}|${a.x.n}`, juste); }
    if (a.mode) { // entraînement : un seul essai
      const m = a.mode; if (juste) m.score++;
      dit(juste ? `✅ <b>Juste !</b> ${mdh(a.Q.ok[1])}` : `❌ Ce n’est pas ça. La bonne réponse était <b>${esc(a.Q.ok[0])}</b>.<br>${mdh(c[1])}`);
      dit(`<span class="score">Score : ${m.score} / ${m.i + 1}</span>`);
      S.attente = null; m.i++;
      if (m.i < m.L.length) boutons([[`➡️ Question ${m.i + 1}`, () => question(m.L[m.i], m)], ['🏠 Menu', menu]]); else bilan(m);
      return true;
    }
    if (juste) {
      dit(`✅ <b>${U.pick(['Bravo', 'Exact', 'Parfait', 'Bien joué'])} !</b> ${mdh(a.Q.ok[1])}`);
      S.attente = null; const x = a.x, h = HIB(x.n), y = h.notions[x.k + 1];
      S.ctx = { type: 'notion', x, vu: new Set(['exemple', 'piege']) };
      boutons([['✏️ Un exercice pour m’entraîner', () => exercice(x.n, x.titre)]].concat(y ? [[`➡️ Notion suivante : ${y.titre}`, () => notion({ ...y, n: x.n, k: x.k + 1 })]] : [[`🎯 Me tester sur tout le chapitre ${x.n}`, () => entrainement(x.n)]]).concat([['🏠 Menu', menu]]));
    } else {
      S.essais++;
      dit(`❌ <b>Pas tout à fait…</b> Tu as répondu <b>${esc(c[0])}</b>.<br>${mdh(c[1])}${S.essais === 1 ? '<br>Réessaie !' : ''}`);
      if (S.essais >= 2) { dit(`La bonne réponse est <b>${esc(a.Q.ok[0])}</b> : ${mdh(a.Q.ok[1])}`); S.attente = null; boutonsNotion(a.x); }
      else boutons(a.choix.filter(([v]) => v !== c[0]).map(([v]) => [esc(v), () => repondreChoix(v)]).concat([['🤔 Réexplique-moi', () => notion(a.x, 'autre')]]));
    }
    return true;
  }
  function entrainement(n) {
    const h = HIB(n); if (!h) return choisirCh(entrainement);
    S.n = n; const m = { n, L: h.notions.map((x, k) => ({ ...x, n, k })), i: 0, score: 0 };
    dit(`🎯 <b>Entraînement : chapitre ${n}</b><br>${m.L.length} questions, une par notion, un seul essai chacune. Prends ton brouillon !`);
    question(m.L[0], m);
  }
  function bilan(m) {
    const T = m.L.length, s = m.score;
    dit(`🏁 <b>Résultat : <span class="score">${s} / ${T}</span></b><br>${s === T ? '🏆 Parfait, tu maîtrises ce chapitre ! Essaie le défi pour aller plus loin.' : s >= T / 2 ? '👍 Bien joué ! Revois les notions où tu t’es trompé, puis recommence pour faire un sans-faute.' : '💪 Courage ! Reprends les notions une par une avec moi, puis refais le test : tu vas progresser.'}`);
    S.ctx = { type: 'fin', suite: () => entrainement(m.n) };
    boutons([['🔁 Recommencer', () => entrainement(m.n)], ['📘 Revoir les notions', () => lecons(m.n)], ['🧩 Le défi du chapitre', () => defi(m.n)], ['🏠 Menu', menu]]);
  }

  // ---------- exercices générés (révisions)
  function tirer(n, niv, sujet = '', skFixe) {
    if (!n || !BANKS[n]) return null;
    const sks = BANKS[n], th = !skFixe && sujet ? themeExercice(sujet, n) : null;
    const cands = skFixe ? [skFixe] : th && th.n === n ? [th.sk] : sks;
    for (let k = 0; k < 40; k++) { const sk = U.pick(cands); const q = sk.gen(niv); if (['qcm', 'num', 'multi'].includes(q.type)) return { sk, q }; }
    for (let k = 0; k < 40; k++) { const sk = U.pick(sks); const q = sk.gen(niv); if (['qcm', 'num', 'multi'].includes(q.type)) return { sk, q }; }
    return null;
  }
  function exercice(n, sujet = '', skFixe) {
    if (!skFixe && sujet) { const th = themeExercice(sujet, n, !!n); if (th) { n = th.n; skFixe = th.sk; } }
    if (!n && !skFixe && sujet) { const ns = N(sujet), dom = /geometr|figure|tracer|construction/.test(ns) ? [3, 5, 7] : /decima|virgule/.test(ns) ? [6, 8] : /entier/.test(ns) ? [1, 2, 4] : /calcul|operation/.test(ns) ? [2, 8] : null; if (dom) n = U.pick(dom); }
    if (!n) n = S.n;
    if (!n) { dit('Sur quel chapitre veux-tu t’entraîner ? Tu peux aussi me dire le thème (par exemple : « des divisions », « les arrondis », « les conversions »).'); return boutons(HIBOU.map(h => [`${h.emoji} ${h.n}. ${titreCh(h.n)}`, () => { S.n = h.n; exercice(h.n); }]).concat([['🎲 Au hasard', () => exercice(U.pick(HIBOU).n)]])); }
    S.n = n; const r = tirer(n, S.niv, sujet, skFixe); if (!r) return dit('Je n’ai pas d’exercice pour ce chapitre.');
    const { sk, q } = r;
    S.attente = { type: 'exo', q, sk }; S.ctx = { type: 'exo', n, sujet, q, sk, fixe: skFixe }; S.attente.ctx = S.ctx; S.essais = 0;
    dit(`<span class="small">✏️ Exercice ${'★'.repeat(S.niv)}${'☆'.repeat(3 - S.niv)} · ${sk.nom} (chapitre ${n})</span><br>${q.enonce}${q.svg ? `<div class="fig-h">${q.svg}</div>` : ''}${q.type === 'qcm' ? '' : `<form class="rep-inline">${(q.type === 'multi' ? q.labels : ['Ta réponse']).map(l => `<label>${l.replace(/\s*:\s*$/, '')} <input inputmode="decimal" autocomplete="off" size="7"></label>`).join(' ')}${q.unit ? ` <span>${q.unit}</span>` : ''} <button class="btn petit">Valider</button></form>`}`);
    if (q.type === 'qcm') boutons(q.choices.map(c => [c, () => reponse(c, N(c))]).concat([['💡 Un indice', indice], ['🙋 Je ne sais pas', solution]]));
    else boutons([['💡 Un indice', indice], ['🙋 Je ne sais pas', solution], ['🏠 Menu', menu]]);
  }
  function reponse(t, nt) {
    const a = S.attente; if (!a || a.type === 'prio' || a.type === 'calc') return false;
    const court = t.trim().split(/\s+/).length <= 4 && !/[+×*÷:\/=]|\d\s*[x−-]\s*\d/.test(t);
    if (!court && a.type !== 'choix' && a.type !== 'defi' && !(a.type === 'flash' && a.q && a.q.c)) return false;
    if ((a.type === 'guide' || a.type === 'table') && !/\d/.test(t)) return false;
    if (a.type === 'flash' && (!a.q || (!a.q.c && !/\d/.test(t)))) return false;
    if (a.type === 'flash' && a.q && a.q.t) return repondreFlash(t);
    if (a.type === 'choix') return repondreChoix(t);
    if (a.type === 'defi') return repondreDefi(t);
    if (a.type === 'enquete') return repondreEnquete(t);
    if (a.type === 'guide') return repondreGuide(t);
    if (a.type === 'table') return repondreTable(t);
    if (a.type === 'flash') return repondreFlash(t);
    if (a.ctx) S.ctx = a.ctx; // l'élève a pu poser une autre question entre-temps
    const q = a.q; let ok;
    if (q.type === 'qcm') { const c = q.choices.find(x => N(x) === nt || N(x).replace(/\s/g, '') === nt.replace(/\s/g, '')); if (!c) { const i = '123456'.indexOf(nt) >= 0 ? +nt - 1 : 'abcdef'.indexOf(nt); if (i >= 0 && q.choices[i]) return reponse(q.choices[i], N(q.choices[i])); return false; } ok = c === q.answer; }
    else if (q.type === 'num') { const x = U.parseNum((t.match(/-?\d[\d\s\u202f]*(?:[.,]\d+)?/) || [''])[0]); if (isNaN(x)) return false; ok = [].concat(q.answer).some(v => Math.abs(v - x) < 1e-9); a.val = x; }
    else { const xs = (t.match(/\d[\d\u202f]*(?:[.,]\d+)?/g) || []).map(U.parseNum); if (xs.length < q.answer.length) return false; ok = q.answer.every((v, i) => Math.abs(v - xs[i]) < 1e-9); a.val = xs; }
    S.journal.push({ ok, sk: a.sk.nom, essai: S.essais });
    if (!a.note) { a.note = 1; noter(`s|${S.ctx.n}|${a.sk.id}`, ok); }
    if (ok) {
      const sr = S.essais ? serie(false) : serie(true); S.serieMax = Math.max(S.serieMax, S.serie);
      if (S.seance && !S.essais) S.seance.score++;
      dit(`✅ ${U.pick(['Bravo, c’est juste ! 🎉', 'Exact ! Bien raisonné.', 'Parfait !', 'Oui, c’est ça !'])}${S.essais ? '' : ' Du premier coup !'}${sr}<div class="expl">${q.expl || ''}</div>`);
      if (!S.essais) S.niv = Math.min(3, S.niv + 1);
      S.attente = null; S.ctx.type = 'fini'; return finExo(), true;
    }
    S.essais++; serie(false);
    if (S.essais === 1) { const f = [...document.querySelectorAll('#chat .rep-inline')].pop(); if (f) f.querySelectorAll('input,button').forEach(i => { i.disabled = false; if (i.tagName === 'INPUT') i.value = ''; }); dit(`❌ Pas tout à fait…${diagnostiquer(q, a.val, t) || ''} Réessaie ! Tu peux demander un <b>indice</b>.`); return true; }
    solution(true); return true;
  }
  function indice() {
    const a = S.attente; if (!a) return dit('Il n’y a pas de question en cours. Demande-moi un exercice !');
    if (a.type === 'choix') return dit(`💡 Indice : relis bien la leçon.<br>${mdh(a.x.simple.split('\n')[0])}`);
    if (a.type === 'defi') return dit(`💡 ${mdh(a.D.indice)}`);
    if (a.type === 'enquete') return dit(`💡 ${a.T.etapes[a.k].indice}`);
    if (a.type === 'guide') { const e = a.E[a.k]; return dit(`💡 ${e.aide || `Calcule sur ton brouillon : la réponse est entre ${F(Math.max(0, e.r - 3))} et ${F(e.r + 3)}.`}`); }
    if (a.type === 'prio' || a.type === 'calc') { const k = HibouCalcul.prochaine(HibouCalcul.nettoie(a.T.map(t => ({ ...t })))); const T = HibouCalcul.nettoie(a.T.map(t => ({ ...t }))); return dit(`💡 L’ordre : parenthèses, puis puissances, puis × et ÷, puis + et −.${k ? ` Ici, commence par <b>${libelle(T, k.k, a.fm)}</b>.` : ''}`); }
    if (a.type === 'flash' && !a.q) return questionFlash();
    if (a.type === 'flash') return dit(`💡 ${a.q && a.q.c ? 'Élimine d’abord les réponses impossibles.' : 'Fais un petit calcul au brouillon, étape par étape.'} Tu peux aussi écrire « je ne sais pas » pour voir la méthode.`);
    if (a.type === 'table') { const n = a.L[a.i]; return dit(`💡 ${a.k} × ${n}, c’est ${a.k} × ${n - 1} = ${a.k * (n - 1)}, et encore ${a.k}.`); }
    a.nbInd = (a.nbInd || 0) + 1;
    if (a.nbInd >= 2) { const x = meilleuresNotions(a.sk.nom + ' ' + (a.sk.partie || ''), 1)[0]; if (x) return dit(`💡 Deuxième indice : voici la règle à utiliser (<b>${x.titre}</b>) :<br>${mdh(x.simple)}${x.fig ? `<div class="fig-h">${x.fig}</div>` : ''}`); }
    const q = a.q, conseils = { qcm: 'Élimine d’abord les réponses impossibles, puis vérifie la dernière.', num: 'Pose l’opération sur ton brouillon et vérifie avec un ordre de grandeur.', multi: 'Rappel : a = b × q + r avec r < b. Cherche le plus grand multiple de b qui ne dépasse pas a.' };
    dit(`💡 Indice : ${q.indice || conseils[q.type]}${a.sk.partie ? `<br>Partie du cours : <b>${a.sk.partie}</b>.` : ''}`);
  }
  function solution(err) {
    const a = S.attente; if (!a) return dit('Il n’y a pas de question en cours.');
    if (a.type === 'flash') return a.q ? repondreFlash(null) : questionFlash();
    if (a.type === 'prio') { S.attente = null; return calculExact(a.q, true); }
    if (a.type === 'calc') { dit(`Pas de souci, voici la correction :${etapesDe(a.T, a.fm)}`); S.attente = null; return boutonsCalc(a.T0, a.fm, a.x); }
    if (a.type === 'table') { const n = a.L[a.i]; dit(`C’est <b>${a.k} × ${n} = ${a.k * n}</b>. Retiens-le !`); a.i++; return questionTable(); }
    if (a.type === 'choix') { dit(`La bonne réponse est <b>${esc(a.Q.ok[0])}</b> : ${mdh(a.Q.ok[1])}`); S.attente = null; return boutonsNotion(a.x); }
    if (a.type === 'defi') { dit(`La solution : <b>${esc(a.D.ok[0])}</b>. ${mdh(a.D.ok[1])}`); S.attente = null; return boutons([['🧩 Un autre défi', () => defi()], ['🏠 Menu', menu]]); }
    if (a.type === 'guide') { const e = a.E[a.k]; dit(`C’est <b>${F(e.r)}</b> : ${e.ok}`); a.k++; a.essais = 0; return etapeGuide(); }
    if (a.type === 'enquete') { const e = a.T.etapes[a.k]; dit(`La réponse est <b>${F(e.r)}${e.unite ? ' ' + e.unite : ''}</b>. ${e.expl}`); return etapeSuivante(); }
    if (a.ctx) S.ctx = a.ctx;
    const q = a.q, bonne = q.type === 'multi' ? q.labels.map((l, i) => `${l} ${F(q.answer[i])}`).join(' ; ') : q.type === 'qcm' ? q.answer : (q.show || F([].concat(q.answer)[0])) + (q.unit ? ' ' + q.unit : '');
    dit(`${err ? 'Ce n’est toujours pas ça, regardons ensemble.' + (diagnostiquer(q, a.val, '') || '') : 'Voici la correction.'}<br>La réponse est <b>${bonne}</b>.<div class="expl">${q.expl || ''}</div>`);
    S.niv = Math.max(1, S.niv - 1); S.attente = null; S.ctx.type = 'fini'; finExo();
  }
  function finExo() {
    if (S.seance) { const z = S.seance; return boutons([[z.i < z.total ? `➡️ Exercice suivant (${z.i + 1}/${z.total})` : '🏁 Voir mon bilan', seanceSuivante], ['📘 Revoir la leçon', () => { const x = meilleuresNotions(S.ctx.sk ? S.ctx.sk.nom : '', 1)[0]; if (x) notion(x); }], ['⏹️ Arrêter la séance', () => { S.seance = null; menu(); }]]); }
    const c = S.ctx, x = meilleuresNotions(c.sk ? c.sk.nom : '', 1)[0];
    boutons([['✏️ Encore un', () => exercice(c.n, '', c.fixe)], ['💪 Plus dur', () => { S.niv = Math.min(3, S.niv + 1); exercice(c.n, '', c.fixe); }], ['🔀 Autre thème du chapitre', () => exercice(c.n)]].concat(x ? [[`📘 Revoir la leçon`, () => notion(x)]] : []).concat([['🏠 Menu', menu]]));
  }

  // ---------- analyse de l'erreur : on essaie de comprendre POURQUOI la réponse est fausse
  function diagnostiquer(q, x, t) {
    if (x == null) return '';
    const D = m => `<br>🔎 <i>${m}</i>`;
    if (q.type === 'multi' && Array.isArray(x)) {
      const [r0, r1] = q.answer, [x0, x1] = x;
      if (x0 === r1 && x1 === r0) return D('Tu as inversé les deux réponses (par exemple le quotient et le reste) !');
      if (x0 === r0 && x1 !== r1) return D(`${q.labels[0].replace(/\s*:\s*$/, '')} est juste 👍. Recalcule ${q.labels[1].replace(/\s*:\s*$/, '').toLowerCase()} (dans une division : reste = dividende − diviseur × quotient).`);
      if (x0 === r0 - 1 && /quotient/i.test(q.labels[0])) return D('Ton quotient est trop petit de 1 : le diviseur « va » encore une fois de plus. Rappel : le reste doit toujours être plus petit que le diviseur.');
      if (x0 === r0 + 1 && /quotient/i.test(q.labels[0])) return D('Ton quotient est trop grand de 1 : vérifie que diviseur × quotient ne dépasse pas le dividende.');
      return '';
    }
    const r = [].concat(q.answer)[0]; if (typeof r !== 'number' || typeof x !== 'number' || r === 0) return '';
    for (const k of [10, 100, 1000]) {
      if (Math.abs(x - r * k) < 1e-9 * k * Math.abs(r) + 1e-9) return D(`Ta réponse est ${F(k)} fois trop grande : vérifie la place de la <b>virgule</b>${k >= 10 ? ' (ou le nombre de zéros)' : ''}.`);
      if (Math.abs(x * k - r) < 1e-9 * k * Math.abs(r) + 1e-9) return D(`Ta réponse est ${F(k)} fois trop petite : vérifie la place de la <b>virgule</b> (ou le nombre de zéros).`);
    }
    const sx = String(U.clean(x)).replace('.', ''), sr = String(U.clean(r)).replace('.', '');
    if (sx !== sr && sx.length === sr.length && sx.split('').sort().join('') === sr.split('').sort().join('')) return D('Tu as les bons chiffres, mais pas dans le bon ordre.');
    if (Number.isInteger(r) && Number.isInteger(x)) {
      const d = Math.abs(x - r), p = Math.round(Math.log10(d));
      if (d >= 10 && Math.pow(10, p) === d) return D(`Un seul chiffre est faux (celui des ${['unités', 'dizaines', 'centaines', 'milliers', 'dizaines de mille'][p] || 'grands rangs'}) : vérifie la <b>retenue</b> de cette colonne.`);
      if (d === 1 && r > 10) return D('Tu es tout près ! Vérifie ton dernier petit calcul.');
    }
    if (/arrondi|approch|encadr/i.test(q.enonce || '')) { const rg = /unit/.test(q.enonce) ? 0 : /dixi/.test(q.enonce) ? 1 : /centi/.test(q.enonce) ? 2 : /milli/.test(q.enonce) ? 3 : null, dx = (String(U.clean(x)).split('.')[1] || '').length; if (rg !== null && dx > rg) return D(rg === 0 ? 'À l’unité, ta réponse ne doit pas avoir de chiffre après la virgule.' : `Au ${['', 'dixième', 'centième', 'millième'][rg]}, ta réponse doit avoir au plus ${rg} chiffre${rg > 1 ? 's' : ''} après la virgule.`); }
    if (/arrondi|approch/i.test(q.enonce || '') && !Number.isInteger(r)) { const dec = (String(U.clean(r)).split('.')[1] || '').length, pas = Math.pow(10, -dec); if (Math.abs(Math.abs(x - r) - pas) < 1e-9) return D('Regarde bien le chiffre qui suit le rang demandé : de 0 à 4 on garde, de 5 à 9 on augmente de 1.'); }
    if (x > 3 * r || x < r / 3) return D(`Ta réponse est très loin du bon résultat : fais d’abord un <b>ordre de grandeur</b> pour savoir à peu près combien tu dois trouver.`);
    return '';
  }
  // séries de réussites, séance guidée, conseils, bilan
  function serie(ok) {
    if (!ok) { S.serie = 0; return ''; }
    S.serie = (S.serie || 0) + 1;
    return { 3: '<br>🔥 3 bonnes réponses d’affilée !', 5: '<br>🔥🔥 5 d’affilée, tu es en forme !', 10: '<br>🏆 10 d’affilée : impressionnant !' }[S.serie] || '';
  }
  function seance(n) {
    n = n || S.n || (aRevoir()[0] ? +aRevoir()[0].split('|')[2 - (aRevoir()[0][0] === 's' ? 1 : 0)] : null);
    if (!n || !HIB(n)) return choisirCh(seance);
    S.n = n; S.seance = { n, i: 0, total: 6, score: 0, erreurs: aRevoir().filter(c => c.split('|')[c[0] === 'n' ? 2 : 1] == n) };
    dit(`⏱️ <b>Séance de 10 minutes : chapitre ${n}</b><br>Je te propose 6 exercices variés${S.seance.erreurs.length ? ', en commençant par ce qui t’a posé problème' : ''}. À la fin, je te fais un bilan. C’est parti !`);
    seanceSuivante();
  }
  function seanceSuivante() {
    const z = S.seance; if (!z) return menu();
    if (z.i >= z.total) {
      dit(`🏁 <b>Fin de la séance !</b> <span class="score">${z.score} / ${z.total}</span> du premier coup.<br>${z.score === z.total ? '🏆 Parfait ! Essaie un défi pour aller plus loin.' : z.score >= z.total / 2 ? '👍 Belle séance ! Reviens demain pour consolider.' : '💪 Tu as travaillé, c’est ce qui compte. Revois la leçon et refais une séance demain : tu progresseras.'}`);
      S.seance = null; return boutons([['🧩 Un défi', () => defi(z.n)], ['📈 Mes progrès', progres], ['📘 Revoir les leçons', () => lecons(z.n)], ['🏠 Menu', menu]]);
    }
    z.i++;
    const c = z.erreurs.shift();
    if (c && c[0] === 's') { const [, a, b] = c.split('|'), sk = BANKS[+a].find(x => x.id === b); if (sk) { z.dernier = sk.id; return exercice(+a, '', sk); } }
    z.vus = z.vus || []; let L = BANKS[z.n].filter(x => !z.vus.includes(x.id)); if (!L.length) { z.vus = []; L = BANKS[z.n].filter(x => x.id !== z.dernier); }
    const sk = U.pick(L); z.vus.push(sk.id); z.dernier = sk.id; exercice(z.n, '', sk);
  }
  function conseil() {
    let fait = null; try { fait = (JSON.parse(localStorage.getItem('auto6e') || '{}').jour || {})[new Date().toISOString().slice(0, 10)]; } catch (e) {}
    if (fait == null && !S._defiPropose) { S._defiPropose = 1; dit('📅 Tu n’as pas encore fait le <a href="#/automatismes"><b>défi du jour</b></a> : 10 questions flash, comme toute la classe. C’est un bon échauffement !'); }
    const err = aRevoir(), d = PG.lire(), vus = new Set(Object.keys(d).map(c => +c.split('|')[c[0] === 'n' ? 2 : 1]));
    if (err.length) { dit(`Mon conseil 🦉 : commence par revoir ce qui t’a posé problème (${nomCle(err[0]).replace(/^\S+ /, '')}), puis fais une petite séance d’entraînement.`); return boutons([['🔁 Revoir mes erreurs', revoirErreurs], ['⏱️ Une séance de 10 minutes', () => seance()], ['🏠 Menu', menu]]); }
    const pas = HIBOU.find(h => !vus.has(h.n));
    if (S.n) { dit(`Mon conseil 🦉 : fais une séance de 10 minutes sur le chapitre ${S.n}, puis un défi pour aller plus loin.`); return boutons([['⏱️ Une séance de 10 minutes', () => seance(S.n)], ['🧩 Un défi', () => defi(S.n)], ['🏠 Menu', menu]]); }
    dit(`Mon conseil 🦉 : ${pas ? `tu n’as pas encore travaillé le chapitre ${pas.n} (${titreCh(pas.n)}) avec moi. On commence par la leçon, puis quelques exercices ?` : 'tu as déjà travaillé tous les chapitres : lance une séance sur celui que tu veux, ou attaque les défis !'}`);
    boutons((pas ? [[`📘 Chapitre ${pas.n}`, () => { S.n = pas.n; lecons(pas.n); }], [`⏱️ Séance sur le chapitre ${pas.n}`, () => seance(pas.n)]] : [['⏱️ Une séance', () => seance()], ['🧩 Un défi', () => defi()]]).concat([['🏠 Menu', menu]]));
  }
  function bilanSession() {
    const J = S.journal, ok = J.filter(j => j.ok && !j.essai).length, tot = J.filter(j => !j.essai).length;
    dit(tot ? `👋 À bientôt ! Aujourd’hui : <b>${ok} / ${tot}</b> exercices réussis du premier coup${S.serieMax >= 3 ? `, avec une série de ${S.serieMax} réussites` : ''}. ${ok / tot >= 0.7 ? 'Très bon travail ! 🎉' : 'Tu as bien travaillé, continue comme ça ! 💪'}` : '👋 À bientôt ! Reviens quand tu veux pour une leçon, un exercice ou un défi.');
    menu();
  }

  // ---------- mini-interrogation sur une table
  function quizTable(k) {
    const L = U.shuffle(Array.from({ length: 9 }, (_, i) => i + 2)).slice(0, 8);
    S.attente = { type: 'table', k, L, i: 0, score: 0, rate: false }; S.ctx = null;
    dit(`🧠 <b>Table de ${k}</b> : je te pose 8 questions dans le désordre. Réponds le plus vite possible !`);
    questionTable();
  }
  function questionTable() {
    const a = S.attente; if (a.i >= a.L.length) {
      dit(`🏁 <b>${a.score} / ${a.L.length}</b> du premier coup. ${a.score === a.L.length ? '🏆 Tu connais ta table de ' + a.k + ' !' : a.score >= 6 ? '👍 Presque parfait !' : '💪 Encore un peu d’entraînement : rejoue, ou va dans le jeu des tables (mode « Apprendre »).'}`);
      S.attente = null; return boutons([[`🔁 Encore la table de ${a.k}`, () => quizTable(a.k)], ['🎮 Le jeu des tables', () => { location.hash = '#/tables'; }], ['🏠 Menu', menu]]);
    }
    a.rate = false; const n = a.L[a.i];
    dit(`${a.k} × ${n} = ?<form class="rep-inline"><label><input inputmode="numeric" autocomplete="off" size="4"></label> <button class="btn petit">Valider</button></form>`);
    boutons([['🙋 Je ne sais pas', () => repondreTable('?')], ['⏹️ Arrêter', menu]]);
  }
  function repondreTable(t) {
    const a = S.attente, n = a.L[a.i], r = a.k * n, x = parseInt((t.match(/\d+/) || [''])[0], 10);
    if (t !== '?' && isNaN(x)) return false;
    if (x === r) { if (!a.rate) a.score++; dit(`✅ ${a.k} × ${n} = <b>${r}</b>${a.rate ? '' : ' ' + U.pick(['Bravo !', 'Super !', 'Exact !'])}`); a.i++; questionTable(); return true; }
    a.rate = true;
    const f = [...document.querySelectorAll('#chat .rep-inline')].pop(); if (f) f.querySelectorAll('input,button').forEach(i => { i.disabled = false; if (i.tagName === 'INPUT') i.value = ''; });
    dit(`❌ ${a.k} × ${n} = <b>${r}</b>.<br>💡 ${Tables.astuce(a.k, n)}<br><span class="small">Recopie la bonne réponse pour continuer.</span>`);
    return true;
  }

  // ---------- défis
  function defi(n) {
    const h = HIB(n) || HIB(S.n) || U.pick(HIBOU), D = h.defi;
    S.attente = { type: 'defi', D, n: h.n }; S.essais = 0; S.ctx = null;
    const choix = U.shuffle([D.ok[0]].concat(D.ko.map(c => c[0])));
    dit(`🧩 <b>Défi : ${D.titre}</b> <span class="small">(chapitre ${h.n})</span><br>${mdh(D.e)}`);
    boutons(choix.map(c => [esc(c), () => repondreDefi(c)]).concat([['💡 Un indice', indice], ['🙋 La solution', solution]]));
  }
  function repondreDefi(t) {
    const a = S.attente, D = a.D, nt = N(t).replace(/\s/g, '');
    if (N(D.ok[0]).replace(/\s/g, '') === nt) { dit(`🏆 <b>Défi réussi !</b> ${mdh(D.ok[1])}`); S.attente = null; boutons([['🧩 Un autre défi', () => defi(U.pick(HIBOU.filter(h => h.n !== a.n)).n)], ['🏠 Menu', menu]]); return true; }
    const k = D.ko.find(c => N(c[0]).replace(/\s/g, '') === nt);
    if (!k && !/^\s*[\d\s.,]+\s*[a-z€]{0,3}\s*$/i.test(t)) return false;
    dit(`🤔 Pas encore… ${k ? mdh(k[1]) : 'Vérifie ton raisonnement sur ton brouillon.'}`); return true;
  }

  // ---------- enquêtes (tâches complexes)
  function enquete(n) {
    const L = TACHES.filter(t => !n || t.ch.includes(n)), T = U.pick(L.length ? L : TACHES);
    S.attente = { type: 'enquete', T, k: 0 }; S.essais = 0; S.ctx = null;
    dit(`🕵️ <b>Enquête : ${T.titre}</b><br>${T.intro}<br><span class="small">On avance étape par étape. Écris tes réponses en bas.</span>`);
    poserEtape();
  }
  function poserEtape() {
    const a = S.attente, e = a.T.etapes[a.k];
    dit(`🔍 <b>Étape ${a.k + 1} / ${a.T.etapes.length}</b> : ${e.q}`);
    boutons([['💡 Un indice', indice], ['🙋 Je ne sais pas', solution], ['🏠 Menu', menu]]);
  }
  function repondreEnquete(t) {
    const a = S.attente, e = a.T.etapes[a.k];
    const x = U.parseNum((t.match(/\d[\d\s\u202f]*(?:[.,]\d+)?/) || [''])[0]); if (isNaN(x)) return false;
    if (Math.abs(x - e.r) < 1e-9) { dit(`✅ Juste ! ${e.expl}`); etapeSuivante(); return true; }
    S.essais++;
    if (S.essais < 2) dit(`Pas tout à fait. 💡 ${e.indice}`); else { dit(`La réponse est <b>${F(e.r)}${e.unite ? ' ' + e.unite : ''}</b>. ${e.expl}`); etapeSuivante(); }
    return true;
  }
  function etapeSuivante() {
    const a = S.attente; a.k++; S.essais = 0;
    if (a.k < a.T.etapes.length) return poserEtape();
    dit(`🏆 <b>Enquête résolue !</b> ${a.T.fin}<div class="encadre ex"><b>La solution rédigée</b><br>${a.T.etapes.map((e, i) => `${i + 1}) ${e.q}<br>→ ${e.expl}`).join('<br>')}</div>`);
    S.attente = null; boutons([['🕵️ Une autre enquête', () => enquete()], ['🏠 Menu', menu]]);
  }

  // ---------- calculs et questions « à faire »
  const NB = '(\\d[\\d\\s\\u202f]*(?:[.,]\\d+)?)';
  const num = s => U.parseNum(String(s).replace(/[\s\u202f]/g, ''));
  const nbStr = s => String(s).replace(/[\s\u202f]/g, '').replace('.', ',');
  function calculer(t, nt) {
    const s = t.replace(/[\u202f\u00a0]/g, ' ');
    let m;
    // carré d'un nombre
    if ((m = nt.match(/(\d+(?:[.,]\d+)?) (?:au carre|puissance 2|²)/)) || (m = nt.match(/carre de (\d+(?:[.,]\d+)?)/))) { const v = num(m[1]); dit(`${F(v)} au carré = ${F(v)} × ${F(v)} = <b>${F(U.r(v * v))}</b>.`); return finCalc(2); }
    // durées
    if ((m = nt.match(/(\d+(?:[.,]\d+)?) ?(h|heures?|min|minutes?|s|secondes?)\b.*?\b(?:en|combien de|=)\s*(h|heures?|min|minutes?|s|secondes?)\b/)) && !/\b(m|cm|km|mm|g|kg|l)\b/.test(m[2])) {
      const u = x => /^h/.test(x) ? 3600 : /^min/.test(x) ? 60 : 1, v = num(m[1]), a = u(m[2]), b = u(m[3]), r = U.r(v * a / b), nom = x => /^h/.test(x) ? 'h' : /^min/.test(x) ? 'min' : 's';
      if (a !== b) { dit(`<b>${F(v)} ${nom(m[2])} = ${Number.isInteger(r * 100) ? F(r) : '≈ ' + F(Math.round(r * 100) / 100, 2)} ${nom(m[3])}</b><br>${a > b ? `On multiplie par ${F(a / b)}` : `On divise par ${F(b / a)}`} car 1 h = 60 min et 1 min = 60 s.<br><span class="small">Attention : pour les durées, on compte par 60 (et pas par 10 comme pour les longueurs).</span>`); return finCalc(null); }
    }
    // pair ou impair
    if ((m = nt.match(/(\d[\d ]*) (?:est (?:il |t il )?)?(?:un nombre )?(pair|impair)/)) || (m = nt.match(/(pair|impair).*?(\d[\d ]*)/)) && (m = [m[0], m[2], m[1]])) { const v = num(m[1]); if (Number.isInteger(v)) { const p = v % 2 === 0; dit(`<b>${F(v)} est ${p ? 'pair' : 'impair'}</b> : il se termine par ${String(v).slice(-1)}${p ? ', il est divisible par 2' : ', il n’est pas divisible par 2'}.`); return finCalc(4); } }
    // diagonales d'un polygone
    if (/diagonale/.test(nt) && (m = nt.match(/(triangle|quadrilatere|pentagone|hexagone|heptagone|octogone|decagone|(\d+) cotes)/))) {
      const nc = m[2] ? +m[2] : { triangle: 3, quadrilatere: 4, pentagone: 5, hexagone: 6, heptagone: 7, octogone: 8, decagone: 10 }[m[1]], d = nc * (nc - 3) / 2;
      dit(`Un polygone à ${nc} côtés a <b>${d} diagonale${d > 1 ? 's' : ''}</b>.<br>De chaque sommet partent ${nc - 3} diagonales (vers tous les sommets sauf lui-même et ses deux voisins). Cela fait ${nc} × ${nc - 3} = ${nc * (nc - 3)}, mais chaque diagonale est comptée deux fois (une fois par extrémité) : ${nc * (nc - 3)} ÷ 2 = ${d}.`);
      return finCalc(7);
    }
    // nombre de côtés
    if ((m = nt.match(/combien de cotes? .*?(triangle|quadrilatere|pentagone|hexagone|heptagone|octogone|decagone)/))) { const nc = { triangle: 3, quadrilatere: 4, pentagone: 5, hexagone: 6, heptagone: 7, octogone: 8, decagone: 10 }[m[1]]; dit(`Un ${m[1].replace('quadrilatere', 'quadrilatère').replace('decagone', 'décagone')} a <b>${nc} côtés</b> (et ${nc} sommets).`); return finCalc(7); }
    // « combien de dizaines dans 1 234 »
    if ((m = nt.match(/combien (?:de |d )(unites de mille|dizaines de mille|dizaines|centaines|milliers|dixiemes|centiemes|milliemes) (?:y a t il )?(?:dans|en) (\d[\d ]*(?:[.,]\d+)?)/))) { chiffreDe(nbStr(m[2]), 'nombre', { 'unites de mille': 3, 'dizaines de mille': 4, dizaines: 1, centaines: 2, milliers: 3, dixiemes: -1, centiemes: -2, milliemes: -3 }[m[1]], m[1]); return true; }
    // moitié, double, triple, quart
    if ((m = nt.match(/\b(moitie|double|triple|quart|tiers)\b\D*(\d[\d ]*(?:[.,]\d+)?)/))) {
      const v = num(m[2]), k = { moitie: [2, '÷'], double: [2, '×'], triple: [3, '×'], quart: [4, '÷'], tiers: [3, '÷'] }[m[1]];
      const r = k[1] === '×' ? U.r(v * k[0]) : U.r(v / k[0]), ok = Number.isInteger(U.r(r * 1000));
      dit(`${{ moitie: 'La moitié', double: 'Le double', triple: 'Le triple', quart: 'Le quart', tiers: 'Le tiers' }[m[1]]} de ${F(v)} : ${F(v)} ${k[1]} ${k[0]} = <b>${ok ? F(r) : '≈ ' + F(Math.round(r * 100) / 100, 2)}</b>${ok ? '' : ' (arrondi au centième)'}.`);
      return finCalc(k[1] === '×' ? 2 : 4);
    }
    // nombre en lettres
    if ((m = nt.match(/(?:ecri[st]?|ecrire|comment (?:on )?(?:ecrit|dit|lit|prononce)|lire|se lit|en lettres?).*?(\d[\d ]*)/)) && /lettre|comment (?:on )?(?:dit|lit|prononce)|lire|se lit/.test(nt) && !/[.,/]\d/.test(nt)) {
      const n = num(m[1]); if (n < 1e12) { dit(`<b>${F(n)}</b> s’écrit : <b>${LETTRES.enLettres(n)}</b><br><span class="small">Règles : des traits d’union entre tous les mots ; « mille » ne prend jamais de s ; « cent » et « vingt » prennent un s quand ils sont multipliés et terminent le nombre.</span>`); return finCalc(1); }
    }
    // « a est-il divisible par b », « a multiple de b », « b diviseur de a »
    if ((m = nt.match(/(\d[\d ]*\d|\d) (?:est (?:il |t il |elle )?)?(?:bien )?(?:un )?multiple de (\d+)/))) { divisible(num(m[1]), num(m[2]), 'multiple'); return true; }
    if ((m = nt.match(/(\d+) (?:est (?:il |t il )?)?(?:bien )?(?:un )?diviseur de (\d[\d ]*)/))) { divisible(num(m[2]), num(m[1]), 'diviseur'); return true; }
    // diviseurs
    if ((m = nt.match(/diviseurs? (?:de |du nombre )?(\d[\d ]*)/)) && !/divisible/.test(nt)) { diviseurs(num(m[1])); return true; }
    // tables de multiplication : réciter, s'entraîner
    if ((m = nt.match(/table (?:de |du )?(\d{1,2})\b/)) && /(revis|interro|quiz|entrain|apprend|recit|teste|exerc|questions?|par coeur|joue|jeu)/.test(nt)) { quizTable(+m[1]); return true; }
    if (/\b(tables de multiplication|mes tables|les tables)\b/.test(nt) && !/\d/.test(nt)) { dit('Pour réviser tes tables en t’amusant, va dans le jeu <a href="#/tables"><b>Tables de multiplication</b></a> (course contre le robot, chrono…). Je peux aussi t’interroger ici : sur quelle table ?'); boutons([2, 3, 4, 5, 6, 7, 8, 9].map(k => [`Table de ${k}`, () => quizTable(k)]).concat([['🎮 Ouvrir le jeu', () => { location.hash = '#/tables'; }]])); return true; }
    if ((m = nt.match(/^(?:c est quoi |donne moi |dis moi |recite |montre moi |affiche |je veux |la )?(?:la )?table (?:de |du )(\d{1,2})$/))) { const k = +m[1]; dit(`<b>Table de ${k}</b><br>${Array.from({ length: 10 }, (_, i) => `${k} × ${i + 1} = <b>${k * (i + 1)}</b>`).join('<br>')}<br><span class="small">💡 ${{ 2: 'Ce sont les doubles : tous les résultats sont pairs.', 4: 'Multiplier par 4, c’est doubler deux fois.', 5: 'Les résultats se terminent par 0 ou 5 : c’est la moitié de la table de 10.', 8: 'Multiplier par 8, c’est doubler trois fois.', 9: 'Dans la table de 9, les chiffres des résultats ont pour somme 9 (18 : 1 + 8 = 9) ; et 9 × n = 10 × n − n.', 10: 'On écrit un 0 à droite du nombre.', 11: 'Jusqu’à 11 × 9, on écrit deux fois le même chiffre.' }[k] || `Chaque résultat s’obtient en ajoutant ${k} au précédent. Et n’oublie pas : ${k} × 7 = 7 × ${k}, l’ordre ne compte pas !`}</span>`); S.ctx = null; boutons([[`🧠 Interroge-moi sur la table de ${k}`, () => quizTable(k)], ['🎮 Le jeu des tables', () => { location.hash = '#/tables'; }], ['🏠 Menu', menu]]); return true; }
    // multiples / table
    if ((m = nt.match(/(?:multiples? (?:de |du nombre )?|table (?:de |du )?)(\d[\d ]*)/)) && !/est (?:un )?multiple/.test(nt)) { const n = num(m[1]); if (n > 0) { dit(`Les premiers multiples de ${F(n)} sont : ${Array.from({ length: 11 }, (_, i) => F(n * i)).join(' ; ')}…<br><span class="small">Ce sont les résultats de la table de ${F(n)} : ${F(n)} × 0, ${F(n)} × 1, ${F(n)} × 2… La liste ne s’arrête jamais.</span>`); return finCalc(4); } }
    // « a est-il divisible par b », « a multiple de b », « b diviseur de a »
    if ((m = nt.match(/(\d[\d ]*\d|\d) (?:est (?:il |t il )?)?divisible par (\d+)/)) || (m = nt.match(/divisible par (\d+)\D+(\d[\d ]*)/)) && (m = [m[0], m[2], m[1]])) { divisible(num(m[1]), num(m[2])); return true; }
    if ((m = nt.match(/(\d[\d ]*\d|\d) (?:est (?:il |t il )?)?(?:un )?multiple de (\d+)/))) { divisible(num(m[1]), num(m[2]), 'multiple'); return true; }
    if ((m = nt.match(/(\d+) (?:est (?:il |t il )?)?(?:un )?diviseur de (\d[\d ]*)/))) { divisible(num(m[2]), num(m[1]), 'diviseur'); return true; }
    // « l'arrondi à l'unité de 7,5 »
    if ((m = nt.match(/(arrondi\w*|encadre\w*) (?:au |a l |a la )(millieme|centieme|dixieme|unite|dizaine|centaine|millier)s? (?:pres )?(?:de |du nombre |le nombre )?(\d[\d ]*(?:[.,]\d+)?)/))) { const k = { millieme: 3, centieme: 2, dixieme: 1, unite: 0, dizaine: -1, centaine: -2, millier: -3 }[m[2]]; if (/encadr/.test(m[1])) encadrer(nbStr(m[3]), k, m[2]); else arrondir(nbStr(m[3]), k, m[2]); return true; }
    // arrondir / encadrer / valeur approchée
    const RANG = { 'millieme': 3, 'centieme': 2, 'dixieme': 1, 'unite': 0, 'dizaine': -1, 'centaine': -2, 'millier': -3, 'mille': -3 };
    if ((m = nt.match(/(arrondi\w*|encadr\w*|valeur approchee|tronqu\w*).*?(\d[\d ]*(?:[.,]\d+)?).*?(?:au |a l |a la |a l')\s*(millieme|centieme|dixieme|unite|dizaine|centaine|millier|mille)/)) || (m = nt.match(/(\d[\d ]*(?:[.,]\d+)?).*?(arrondi\w*|encadr\w*).*?(?:au |a l |a la )\s*(millieme|centieme|dixieme|unite|dizaine|centaine|millier)/)) && (m = [m[0], m[2], m[1], m[3]])) {
      const k = RANG[m[3]]; if (/encadr|tronq/.test(m[1])) encadrer(nbStr(m[2]), k, m[3]); else arrondir(nbStr(m[2]), k, m[3]); return true;
    }
    // conversions
    if ((m = nt.match(new RegExp(NB.replace('\\s', ' ') + ' ?(km|hm|dam|m|dm|cm|mm|kg|hg|dag|g|dg|cg|mg|hl|dal|l|dl|cl|ml)\\b.*?\\b(?:en|=|vers|combien de|combien d)\\s*(km|hm|dam|m|dm|cm|mm|kg|hg|dag|g|dg|cg|mg|hl|dal|l|dl|cl|ml)\\b')))) { if (convertir(nbStr(m[1]), m[2], m[3])) return true; }
    // combien de cm dans 1 m
    if ((m = nt.match(/combien (?:de |d )\s*(km|hm|dam|m|dm|cm|mm|kg|hg|dag|g|dg|cg|mg|hl|dal|l|dl|cl|ml)\b.*?\b(?:dans|pour|en|font|fait)\s*(?:un |une )?(\d+(?:[.,]\d+)?)?\s*(km|hm|dam|m|dm|cm|mm|kg|hg|dag|g|dg|cg|mg|hl|dal|l|dl|cl|ml)\b/))) { if (convertir(nbStr(m[2] || '1'), m[3], m[1])) return true; }
    // fraction décimale → décimal
    if ((m = nt.match(/(\d+) ?\/ ?(10|100|1000|10000)\b/))) { const a = +m[1], b = +m[2]; dit(`${U.frac(a, b)} = <b>${F(U.r(a / b))}</b><br><span class="small">Diviser par ${F(b)} : la virgule se décale de ${String(b).length - 1} rang${b > 10 ? 's' : ''} vers la gauche. Il y a ${F(a)} ${['', 'dixièmes', 'centièmes', 'millièmes', 'dix-millièmes'][String(b).length - 1]}.</span>`); return finCalc(6); }
    // rayon / diamètre : le mot juste avant le nombre est la donnée, l'autre est cherché
    if (/rayon/.test(nt) && /diametre/.test(nt) && (m = nt.match(/(\d+(?:[.,]\d+)?)/))) {
      const v = num(m[1]), avant = nt.slice(0, m.index), donneRayon = avant.lastIndexOf('rayon') > avant.lastIndexOf('diametre');
      dit(donneRayon ? `Le diamètre est le double du rayon : d = 2 × r = 2 × ${F(v)} = <b>${F(U.r(2 * v))}</b>.` : `Le rayon est la moitié du diamètre : r = d ÷ 2 = ${F(v)} ÷ 2 = <b>${F(U.r(v / 2))}</b>.`);
      return finCalc(7);
    }
    // triangle constructible
    if (/triangle/.test(nt) && (m = nt.match(/(\d+(?:[.,]\d+)?)\D+(\d+(?:[.,]\d+)?)\D+(\d+(?:[.,]\d+)?)/)) && /(construi|possible|existe|tracer)/.test(nt)) {
      const L = [num(m[1]), num(m[2]), num(m[3])].sort((a, b) => a - b), ok = L[2] < U.r(L[0] + L[1]);
      dit(`On compare la plus grande longueur à la somme des deux autres : ${F(L[0])} + ${F(L[1])} = ${F(U.r(L[0] + L[1]))}.<br>${ok ? `${F(L[2])} < ${F(U.r(L[0] + L[1]))} : <b>le triangle est constructible</b>. On trace le plus grand côté, puis deux arcs de cercle au compas.` : `${F(L[2])} ${L[2] === U.r(L[0] + L[1]) ? '=' : '>'} ${F(U.r(L[0] + L[1]))} : <b>on ne peut pas construire ce triangle</b> (les deux arcs de cercle ne se coupent pas${L[2] === U.r(L[0] + L[1]) ? ' en dehors du segment : les trois points seraient alignés' : ''}).`}`);
      return finCalc(7);
    }
    // chiffre des… / nombre de…
    const RG = { 'unites': 0, 'dizaines': 1, 'centaines': 2, 'unites de mille': 3, 'milliers': 3, 'dizaines de mille': 4, 'centaines de mille': 5, 'millions': 6, 'dixiemes': -1, 'centiemes': -2, 'milliemes': -3 };
    if ((m = nt.match(/(chiffre|nombre) des? (unites de mille|dizaines de mille|centaines de mille|unites|dizaines|centaines|milliers|millions|dixiemes|centiemes|milliemes).*?(\d[\d ]*(?:[.,]\d+)?)/))) { chiffreDe(nbStr(m[3]), m[1], RG[m[2]], m[2]); return true; }
    // décomposer
    if ((m = nt.match(/decompos\w*\D*(\d[\d ]*)/))) { decomposer(num(m[1])); return true; }
    // comparer / ranger
    const nbs = (s.match(/\d[\d ]*(?:[.,]\d+)?/g) || []).map(x => x.trim()).filter(x => x);
    if (/(compar|plus grand|plus petit|superieur|inferieur|ranger|range|ordre croissant|ordre decroissant|lequel|laquelle|pareil|egaux|meme nombre|la meme chose)/.test(nt) && nbs.length >= 2 && !/[+×x*÷:\/=−-]/.test(s.replace(/\d[\d ]*(?:[.,]\d+)?/g, ''))) { comparer(nbs, /decroissant/.test(nt)); return true; }
    // division euclidienne explicite
    if ((m = nt.match(/division (?:euclidienne )?de (\d[\d ]*) par (\d[\d ]*)/)) || (m = nt.match(/(\d[\d ]*) divise par (\d[\d ]*)/))) { operation(num(m[1]), '÷', num(m[2]), null, true); return true; }
    // nombre écrit en lettres → en chiffres
    if (/en chiffres?/.test(nt) && !/\d/.test(nt.replace(/en chiffres?/, ''))) { const v = lettresVersNombre(nt.replace(/.*?(?:ecri[st]?|ecrire|nombre|c est|ca fait|donne)\s*/, '').replace(/en chiffres?.*/, '')); if (v !== null) { dit(`<b>${LETTRES.enLettres(v)}</b> s’écrit en chiffres : <b>${F(v)}</b>`); return finCalc(1); } }
    // expression avec plusieurs opérations (et parenthèses)
    const ex = s.replace(/(\d)\s+(?=\d{3}\b)/g, '$1').replace(/[x*]/g, '×').replace(/[:\/]/g, '÷').replace(/-/g, '−');
    if ((m = ex.match(/[\d(][\d\s.,+×÷−()]*[+×÷−][\d\s.,+×÷−()]*[+×÷−][\d\s.,+×÷−()]*\d\)?/)) && (m[0].match(/[+×÷−]/g) || []).length >= 2) {
      const r = evaluer(m[0].replace(/\s/g, '')); if (r) { dit(`On calcule pas à pas${/[×÷]/.test(m[0]) && /[+−]/.test(m[0]) ? ' (règle : les multiplications et divisions se font <b>avant</b> les additions et soustractions, sauf parenthèses)' : ''} :<br>${r.etapes.map(e => '= ' + e).join('<br>')}<br>➡️ Résultat : <b>${F(r.v)}</b>`); return finCalc(/,/.test(m[0]) ? 8 : 2); }
    }
    // « aide-moi à poser 245 × 12 », « on fait 853 : 7 ensemble »
    if (/(aide moi|aide-moi|guide|ensemble|etape par etape|pas a pas|montre moi comment|apprends moi|comment on pose|comment poser|comment faire|comment on fait)/.test(nt) && (m = s.replace(/(\d)\s+(?=\d{3}\b)/g, '$1').match(/(\d+)\s*([+×x*÷:\/])\s*(\d+)/))) {
      const op = { 'x': '×', '*': '×', ':': '÷', '/': '÷' }[m[2]] || m[2], a = +m[1], b = +m[3];
      if (guidable(a, op, b)) { guider(a, op, b); return true; }
    }
    // opérations : a op b (= c)
    const e = s.replace(/(\d)\s+(?=\d{3}\b)/g, '$1').replace(/fois|multiplie par|multiplié par/gi, '×').replace(/plus/gi, '+').replace(/moins/gi, '−').replace(/divisé par|divise par/gi, '÷');
    if ((m = e.match(/(\d+(?:[.,]\d+)?)\s*([+×x*÷:\/−-])\s*(\d+(?:[.,]\d+)?)(?:\s*=\s*(\d+(?:[.,]\d+)?))?/))) {
      const op = { 'x': '×', '*': '×', ':': '÷', '/': '÷', '-': '−' }[m[2]] || m[2];
      if (op === '÷' && /^(10|100|1000)$/.test(m[3]) && !m[4] && /\//.test(m[2])) return false;
      operation(num(m[1]), op, num(m[3]), m[4] !== undefined ? num(m[4]) : null); return true;
    }
    // problème rédigé : méthode guidée
    const pb = HibouCalcul.probleme(t); if (pb && !OCCUPE()) return problemeGuide(pb);
    return false;
  }
  // nombre en lettres → nombre
  function lettresVersNombre(t) {
    const V = { zero: 0, un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
    const W = N(t).replace(/-/g, ' ').split(/\s+/).filter(w => w && w !== 'et'); if (!W.length) return null;
    let total = 0, cur = 0, vu = false;
    for (let i = 0; i < W.length; i++) {
      const w = W[i];
      if (w in V) { if ((w === 'vingt' || w === 'vingts') && W[i - 1] === 'quatre') cur += 76; else cur += V[w]; vu = true; }
      else if (w === 'cent' || w === 'cents') { cur = (cur || 1) * 100; vu = true; }
      else if (w === 'mille') { total += (cur || 1) * 1000; cur = 0; vu = true; }
      else if (/^millions?$/.test(w)) { total += (cur || 1) * 1e6; cur = 0; vu = true; }
      else if (/^milliards?$/.test(w)) { total += (cur || 1) * 1e9; cur = 0; vu = true; }
      else return null;
    }
    return vu ? total + cur : null;
  }
  // calcul d'une expression avec priorités, étape par étape
  function evaluer(e) {
    const etapes = []; let x = e;
    const val = s => num(s.replace(',', '.'));
    const fmt = v => String(U.clean(v)).replace('.', ',');
    const op1 = (a, o, b) => { a = val(a); b = val(b); if (o === '÷' && b === 0) throw 0; return U.r(o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : a / b); };
    try {
      for (let k = 0; k < 30; k++) {
        let m = x.match(/\(([^()]*)\)/);
        if (m && !/[+×÷−]/.test(m[1])) { x = x.replace(m[0], m[1]); continue; }
        const zone = m ? m[1] : x;
        let mm = zone.match(/(\d+(?:,\d+)?)([×÷])(\d+(?:,\d+)?)/) || zone.match(/(\d+(?:,\d+)?)([+−])(\d+(?:,\d+)?)/);
        if (!mm) break;
        const r = op1(mm[1], mm[2], mm[3]); if (r < 0) return null;
        const nz = zone.replace(mm[0], fmt(r)); x = m ? x.replace(m[0], /^\d+(?:,\d+)?$/.test(nz) ? nz : '(' + nz + ')') : nz;
        etapes.push(x.replace(/(\d+(?:,\d+)?)/g, d => F(val(d))).replace(/([+×÷−])/g, ' $1 '));
        if (/^\d+(?:,\d+)?$/.test(x)) break;
      }
    } catch (err) { return null; }
    if (!/^\(?\d+(?:,\d+)?\)?$/.test(x)) return null;
    return { v: val(x.replace(/[()]/g, '')), etapes };
  }
  function finCalc(n, extra = []) {
    S.ctx = null; S.attente = null;
    const x = n ? HIB(n) : null;
    boutons(extra.concat([['🧮 Un autre calcul', () => dit('Vas-y, écris-le !')]]).concat(x ? [[`✏️ Un exercice (chapitre ${n})`, () => exercice(n)]] : []).concat([['🏠 Menu', menu]]));
    return true;
  }
  function operation(a, op, b, prop, euclid) {
    let res = null, pose = '', txt = '', ch = 2;
    const ent = Number.isInteger(a) && Number.isInteger(b);
    if (op === '+') { res = U.r(a + b); pose = Poser.addsub(a, b, '+'); ch = ent ? 2 : 8; }
    else if (op === '−') {
      if (b > a) { dit(`En 6<sup>e</sup>, on ne peut soustraire qu’un nombre plus petit d’un nombre plus grand : ${F(a)} − ${F(b)} est impossible pour l’instant (tu verras les nombres négatifs en 5<sup>e</sup>). Peut-être voulais-tu ${F(b)} − ${F(a)} = <b>${F(U.r(b - a))}</b> ?`); return finCalc(2); }
      res = U.r(a - b); pose = Poser.addsub(a, b, '-'); ch = ent ? 2 : 8;
    }
    else if (op === '×') { res = U.r(a * b); pose = (String(a).replace('.', '').length + String(b).replace('.', '').length <= 9) ? Poser.mul(a, b) : ''; ch = ent ? 2 : 8; }
    else {
      if (b === 0) { dit('On ne peut pas diviser par 0 ! (Aucun nombre multiplié par 0 ne donne ' + F(a) + '.)'); return finCalc(4); }
      ch = ent ? 4 : 8;
      if (ent) {
        const q = Math.floor(a / b), r = a - b * q, dec = (String(U.clean(a / b)).split('.')[1] || '');
        const posable = b < 100 && a < 1e7;
        if (euclid || r !== 0) {
          txt = `<b>Division euclidienne</b> : ${F(a)} = ${F(b)} × <b>${F(q)}</b> + <b>${F(r)}</b> avec ${F(r)} < ${F(b)}.<br>Le quotient est ${F(q)}, le reste est ${F(r)}.${r === 0 ? ` Le reste est nul : ${F(a)} est divisible par ${F(b)}.` : ''}`;
          if (posable) pose = Poser.div(a, b);
          if (!euclid && r !== 0) txt += dec.length <= 3 ? `<br>Et le quotient décimal exact est <b>${F(U.r(a / b))}</b>.` : `<br>La division décimale ne s’arrête pas : ${F(a)} ÷ ${F(b)} ≈ <b>${F(Math.round(a * 100 / b) / 100, 2)}</b> (arrondi au centième).`;
          if (prop !== null) { const pr = U.r(a / b); txt = (Math.abs(prop - q) < 1e-9 && r !== 0 ? `Attention : ${F(prop)} est le <b>quotient entier</b>, mais il reste ${F(r)}. ` : Math.abs(prop - pr) < 1e-9 ? '✅ Ton résultat est juste. ' : `❌ Ce n’est pas ${F(prop)}. `) + txt; }
          dit(txt + (pose ? '<br>L’opération posée :' + pose : '')); return finCalc(ch, guidable(a, op, b) ? [['🧑‍🏫 On la pose ensemble, étape par étape', () => guider(a, op, b)]] : []);
        }
        res = q; if (posable) pose = Poser.div(a, b);
      } else if (Number.isInteger(b) && b < 100) {
        res = U.r(a / b); const d = (String(U.clean(res)).split('.')[1] || '').length;
        if (d > 3) { dit(`${F(a)} ÷ ${F(b)} ne tombe pas juste : ${F(a)} ÷ ${F(b)} ≈ <b>${F(Math.round(a * 100 / b) / 100, 2)}</b> (arrondi au centième).`); return finCalc(8); }
        pose = Poser.div(a, b, Math.max(d, (String(a).split('.')[1] || '').length));
      } else { dit('En 6<sup>e</sup>, on divise par un nombre entier. Pour diviser par un nombre décimal, on multiplie d’abord les deux nombres par 10 (ou 100…) : c’est au programme de 5<sup>e</sup> !'); return finCalc(8); }
    }
    const og = ordreGrandeur(a, op, b);
    if (prop !== null) {
      if (Math.abs(prop - res) < 1e-9) dit(`✅ <b>Bravo, ton calcul est juste</b> : ${F(a)} ${op} ${F(b)} = ${F(res)}. 👍${pose}`);
      else dit(`❌ <b>Attention</b> : ${F(a)} ${op} ${F(b)} = <b>${F(res)}</b>, et non ${F(prop)}.${diagnostic(a, op, b, res, prop)}${og ? `<br>${og}` : ''}${pose ? '<br>Voici l’opération posée, avec les retenues :' + pose : ''}`);
    } else dit(`${F(a)} ${op} ${F(b)} = <b>${F(res)}</b>${pose ? '<br>L’opération posée' + (op === '+' || op === '×' || op === '−' ? ', avec les retenues' : '') + ' :' + pose : ''}${og ? `<span class="small">${og}</span>` : ''}`);
    return finCalc(ch, guidable(a, op, b) ? [['🧑‍🏫 On le pose ensemble, étape par étape', () => guider(a, op, b)]] : []);
  }
  // ---------- poser une opération avec l'élève, étape par étape
  function guidable(a, op, b) {
    if (!Number.isInteger(a) || !Number.isInteger(b)) return false;
    if (op === '+') return a >= 10 && b >= 10 && a < 1e7 && b < 1e7;
    if (op === '×') return a >= 10 && b >= 10 && a < 1e6 && b < 1000;
    if (op === '÷') return b >= 2 && b < 100 && a >= b && a < 1e7;
    return false;
  }
  function guider(a, op, b) {
    const E = []; // étapes : { q, r, ok }
    if (op === '+') {
      const A2 = String(a), B2 = String(b), L = Math.max(A2.length, B2.length), RG = ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille', 'millions'];
      let ret = 0;
      for (let i = 0; i < L; i++) {
        const x = +(A2[A2.length - 1 - i] || 0), y = +(B2[B2.length - 1 - i] || 0), sm = x + y + ret, der = i === L - 1;
        E.push({ q: `Colonne des <b>${RG[i]}</b> : ${x} + ${y}${ret ? ` + ${ret} <span class="small">(la retenue)</span>` : ''} = ?`, r: sm, ok: sm >= 10 && !der ? `${sm} : j’écris <b>${sm % 10}</b> et je retiens <b>1</b> dans la colonne des ${RG[i + 1]}.` : `j’écris <b>${sm}</b>.` });
        ret = sm >= 10 && !der ? 1 : 0;
      }
      E.push({ fin: `Résultat : <b>${F(a)} + ${F(b)} = ${F(a + b)}</b>${Poser.addsub(a, b, '+')}` });
    } else if (op === '×') {
      const B2 = String(b), lignes = [];
      for (let i = 0; i < B2.length; i++) {
        const d = +B2[B2.length - 1 - i], v = a * d * Math.pow(10, i); if (d === 0) continue;
        lignes.push(v);
        E.push({ q: i === 0 ? `Ligne des unités : ${F(a)} × ${d} = ?` : `Ligne des ${['', 'dizaines', 'centaines'][i]} : ${F(a)} × ${F(d * Math.pow(10, i))} = ? <span class="small">(c’est ${F(a)} × ${d}, puis on décale : on écrit ${i === 1 ? 'un 0' : i + ' zéros'} à droite)</span>`, r: v, ok: `${F(a)} × ${F(d * Math.pow(10, i))} = <b>${F(v)}</b>.` });
      }
      if (lignes.length > 1) E.push({ q: `On additionne les lignes : ${lignes.map(F).join(' + ')} = ?`, r: a * b, ok: `${lignes.map(F).join(' + ')} = <b>${F(a * b)}</b>.` });
      E.push({ fin: `Résultat : <b>${F(a)} × ${F(b)} = ${F(a * b)}</b>${Poser.mul(a, b)}` });
    } else {
      const D = String(a); let i = 0, part = 0, q = '';
      while (i < D.length && part < b) { part = part * 10 + +D[i]; i++; }
      E.push({ info: `On cherche d’abord dans les premiers chiffres de ${F(a)} un nombre supérieur ou égal à ${b} : on prend <b>${F(part)}</b>.` });
      for (;;) {
        const k = Math.floor(part / b), r = part - b * k;
        E.push({ aide: `Table de ${b} : ${[k - 1, k, k + 1].filter(j => j >= 0 && j <= 10).map(j => `${b} × ${j} = ${F(b * j)}`).join(' ; ')}. Lequel est le plus grand sans dépasser ${F(part)} ?`, q: `Combien de fois ${b} dans ${F(part)} ? <span class="small">(le plus grand nombre de fois sans dépasser)</span>`, r: k, ok: `${b} × ${k} = ${F(b * k)} ≤ ${F(part)} et ${b} × ${k + 1} = ${F(b * (k + 1))} > ${F(part)} : j’écris <b>${k}</b> au quotient.` });
        E.push({ q: `Le reste : ${F(part)} − ${F(b * k)} = ?`, r, ok: `${F(part)} − ${F(b * k)} = <b>${F(r)}</b> (il est bien plus petit que ${b} ✔️).` });
        q += k;
        if (i >= D.length) { E.push({ ch: 4, fin: `C’est fini : il n’y a plus de chiffre à abaisser.<br><b>${F(a)} = ${b} × ${F(+q)} + ${F(r)}</b> (quotient ${F(+q)}, reste ${F(r)}).${Poser.div(a, b)}` }); break; }
        part = r * 10 + +D[i]; E.push({ info: `On abaisse le chiffre suivant, ${D[i]} : on obtient <b>${F(part)}</b>.` }); i++;
      }
    }
    S.attente = { type: 'guide', E, k: 0, essais: 0 }; S.ctx = null;
    dit(`🧑‍🏫 On pose <b>${F(a)} ${op} ${F(b)}</b> ensemble, étape par étape. Écris le résultat de chaque petit calcul.`);
    etapeGuide();
  }
  function etapeGuide() {
    const g = S.attente; let pre = '';
    while (g.E[g.k] && g.E[g.k].info) { pre += g.E[g.k].info + '<br>'; g.k++; }
    const e = g.E[g.k];
    if (e.fin) { dit(pre + '🏆 ' + e.fin); S.attente = null; return finCalc(e.ch || 2); }
    dit(`${pre}<b>Étape :</b> ${e.q}<form class="rep-inline"><label>= <input inputmode="numeric" autocomplete="off" size="6"></label> <button class="btn petit">Valider</button></form>`);
    boutons([['💡 Aide-moi', () => { dit(`💡 ${e.aide || `Calcule sur ton brouillon : la réponse est entre ${F(Math.max(0, e.r - 3))} et ${F(e.r + 3)}.`}`); }], ['🙋 Je ne sais pas', () => { dit(`C’est <b>${F(e.r)}</b> : ${e.ok}`); g.k++; g.essais = 0; etapeGuide(); }]]);
  }
  function repondreGuide(t) {
    const g = S.attente, e = g.E[g.k], x = num((t.match(/\d[\d\s\u202f]*/) || [''])[0]); if (isNaN(x)) return false;
    if (x === e.r) { dit(`✅ ${e.ok}`); g.k++; g.essais = 0; etapeGuide(); return true; }
    g.essais++;
    if (g.essais === 1) { const f = [...document.querySelectorAll('#chat .rep-inline')].pop(); if (f) f.querySelectorAll('input,button').forEach(i => { i.disabled = false; if (i.tagName === 'INPUT') i.value = ''; }); dit(`❌ Ce n’est pas ${F(x)}. Recompte tranquillement${/fois/.test(e.q) ? ' (pense à ta table de multiplication)' : ''} !`); return true; }
    dit(`Ce n’est pas grave : c’était <b>${F(e.r)}</b>. ${e.ok}`); g.k++; g.essais = 0; etapeGuide(); return true;
  }
  function ordreGrandeur(a, op, b) {
    if (op === '÷' || a < 10 || b < 10) return '';
    const r = x => { if (x < 10) return Math.round(x); const p = Math.pow(10, Math.floor(Math.log10(x))); return Math.round(x / p) * p; };
    const A2 = r(a), B2 = r(b), v = op === '+' ? A2 + B2 : op === '−' ? A2 - B2 : A2 * B2;
    if (v <= 0) return '';
    return `Vérification par un ordre de grandeur : ${F(a)} ${op} ${F(b)} ≈ ${F(A2)} ${op} ${F(B2)} = ${F(v)}.`;
  }
  function diagnostic(a, op, b, res, p) {
    if (op === '+' || op === '−') {
      const sa = String(a), sb = String(b);
      if (!Number.isInteger(a) || !Number.isInteger(b)) { const sansVirg = U.r(op === '+' ? +sa.replace('.', '') + +sb.replace('.', '') : 0); if (Math.abs(res - p) > 0 && (sa.includes('.') || sb.includes('.'))) return '<br>💡 As-tu bien aligné les <b>virgules</b> (et complété avec des zéros) ?'; }
      if (op === '+' && Math.abs(res - p) >= 10 && String(Math.abs(Math.round(res - p))).replace(/0/g, '').split('').every(c => c === '1')) return '<br>💡 On dirait qu’une <b>retenue</b> a été oubliée.';
      return '';
    }
    if (op === '×') { const q = res / p; if ([10, 100, 1000, 0.1, 0.01, 0.001].some(v => Math.abs(q - v) < 1e-9 * v)) return '<br>💡 Vérifie la place de la <b>virgule</b> (ou le <b>décalage</b> des lignes).'; if (Math.abs(res - p) < res * 0.2) return '<br>💡 Le résultat est proche : vérifie les <b>retenues</b> de chaque ligne.'; return '<br>💡 N’oublie pas le <b>décalage</b> d’un rang pour la ligne des dizaines.'; }
    return '';
  }
  function diviseurs(n) {
    if (!Number.isInteger(n) || n < 1 || n > 1e7) { dit('Donne-moi un nombre entier positif (pas trop grand) !'); return finCalc(4); }
    const L = [], P = [];
    for (let d = 1; d * d <= n; d++) if (n % d === 0) { L.push(d); P.push(`${F(n)} = ${F(d)} × ${F(n / d)}`); if (d * d !== n) L.push(n / d); }
    L.sort((a, b) => a - b);
    dit(`On cherche les produits égaux à ${F(n)} :<br>${P.join('<br>')}<br>Les diviseurs de ${F(n)} sont : <b>${L.map(F).join(' ; ')}</b> (${L.length} diviseurs).${L.length === 2 ? `<br><span class="small">${F(n)} n’a que deux diviseurs, 1 et lui-même : on dit que c’est un nombre premier (tu le verras plus tard).</span>` : ''}`);
    return finCalc(4);
  }
  function divisible(a, b, forme) {
    if (!Number.isInteger(a) || !Number.isInteger(b) || b === 0) { dit('Je travaille avec des nombres entiers, et on ne divise pas par 0 !'); return finCalc(4); }
    const ok = a % b === 0, sc = String(a).split('').reduce((s, c) => s + +c, 0), u = String(a).slice(-1), d2 = +String(a).slice(-2);
    const crit = { 2: `${F(a)} se termine par ${u}, ${ok ? 'un chiffre pair' : 'un chiffre impair'}`, 5: `${F(a)} se termine par ${u}${ok ? '' : ' (ni 0, ni 5)'}`, 10: `${F(a)} se termine par ${u}`, 3: `la somme de ses chiffres est ${String(a).split('').join(' + ')} = ${sc}, ${sc % 3 === 0 ? 'un multiple de 3' : 'qui n’est pas un multiple de 3'}`, 9: `la somme de ses chiffres est ${String(a).split('').join(' + ')} = ${sc}, ${sc % 9 === 0 ? 'un multiple de 9' : 'qui n’est pas un multiple de 9'}`, 4: `le nombre formé par ses deux derniers chiffres est ${d2}, ${d2 % 4 === 0 ? 'un multiple de 4' : 'qui n’est pas un multiple de 4'}` }[b];
    const q = Math.floor(a / b), r = a % b;
    const phrase = forme === 'multiple' ? `${F(a)} ${ok ? 'est' : 'n’est pas'} un multiple de ${F(b)}` : forme === 'diviseur' ? `${F(b)} ${ok ? 'est' : 'n’est pas'} un diviseur de ${F(a)}` : `${F(a)} ${ok ? 'est' : 'n’est pas'} divisible par ${F(b)}`;
    dit(`${ok ? '✅ Oui' : '❌ Non'} : <b>${phrase}</b>.<br>${crit ? `Critère de divisibilité : ${crit}.<br>` : ''}Vérification : ${F(a)} = ${F(b)} × ${F(q)} + ${F(r)}${ok ? ' (le reste est nul).' : ` (le reste ${F(r)} n’est pas nul).`}`);
    return finCalc(4);
  }
  // arrondi exact (sur l'écriture décimale, sans erreur d'arrondi binaire)
  function decal(str) { const [e, d = ''] = str.split(','); return { big: BigInt(e + d), dec: d.length }; }
  function versStr(big, dec) { let s = big.toString(); if (dec <= 0) return s + '0'.repeat(-dec); s = s.padStart(dec + 1, '0'); const i = s.slice(0, -dec), f = s.slice(-dec).replace(/0+$/, ''); return f ? i + ',' + f : i; }
  function bornes(str, k) { // encadrement au rang k (k décimales ; k négatif : dizaine…)
    const { big, dec } = decal(str), p = BigInt(10) ** BigInt(Math.max(0, dec - k)), inf = k >= dec ? big * BigInt(10) ** BigInt(k - dec) : big / p, exact = k >= dec || big % p === 0n;
    return { inf, sup: exact ? inf : inf + 1n, exact, big, dec, p };
  }
  const fmtK = (b, k) => { const v = versStr(k >= 0 ? b : b * BigInt(10) ** BigInt(-k), Math.max(k, 0)); return F(num(v)); };
  const NOMS = { 3: 'au millième', 2: 'au centième', 1: 'au dixième', 0: 'à l’unité', '-1': 'à la dizaine', '-2': 'à la centaine', '-3': 'au millier' };
  function encadrer(str, k, nom) {
    const B = bornes(str, k), x = F(num(str));
    if (B.exact) { dit(`${x} tombe juste ${NOMS[k]} : il n’y a pas besoin de l’encadrer.`); return finCalc(k > 0 ? 6 : 1); }
    dit(`Encadrement de ${x} ${NOMS[k]} :<br><b>${fmtK(B.inf, k)} < ${x} < ${fmtK(B.sup, k)}</b><br><span class="small">On utilise ${{ 3: 'deux millièmes', 2: 'deux centièmes', 1: 'deux dixièmes', 0: 'deux nombres entiers', '-1': 'deux dizaines', '-2': 'deux centaines', '-3': 'deux milliers' }[k]} qui se suivent.</span>`);
    return finCalc(k > 0 ? 6 : 1);
  }
  function arrondir(str, k, nom) {
    const B = bornes(str, k), x = F(num(str));
    if (B.exact) { dit(`${x} tombe déjà juste ${NOMS[k]} : son arrondi ${NOMS[k]} est ${x} lui-même.`); return finCalc(6); }
    const chiffres = B.big.toString().padStart(Math.max(B.dec, B.dec - k) + 1, '0'), pos = chiffres.length - (B.dec - k), suivant = +chiffres[pos];
    const haut = suivant >= 5, res = fmtK(haut ? B.sup : B.inf, k);
    const rangSuiv = { 3: 'dix-millièmes', 2: 'millièmes', 1: 'centièmes', 0: 'dixièmes', '-1': 'unités', '-2': 'dizaines', '-3': 'centaines' }[k];
    dit(`Arrondi de ${x} ${NOMS[k]} :<br>1) On l’encadre : ${fmtK(B.inf, k)} < ${x} < ${fmtK(B.sup, k)}.<br>2) On regarde le chiffre des ${rangSuiv} : c’est <b>${suivant}</b>, ${haut ? 'entre 5 et 9 : on prend la valeur du dessus' : 'entre 0 et 4 : on garde la valeur du dessous'}.<br>➡️ <b>${x} ≈ ${res}</b> ${NOMS[k]}.`);
    return finCalc(6);
  }
  function convertir(str, u1, u2) {
    const G = [['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'], ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'], ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml']];
    const g = G.find(l => l.includes(u1) && l.includes(u2));
    if (!g) { dit(`Je ne peux pas convertir des ${u1} en ${u2} : ce ne sont pas des unités de la même grandeur !`); return finCalc(8), true; }
    const d = g.indexOf(u2) - g.indexOf(u1), { big, dec } = decal(str);
    const v = versStr(big, dec - d), U2 = u2.replace('l', 'L'), U1 = u1.replace('l', 'L');
    dit(`<b>${F(num(str))} ${U1} = ${F(num(v))} ${U2}</b><br>${d === 0 ? '' : `De ${U1} à ${U2}, on ${d > 0 ? 'descend' : 'monte'} de ${Math.abs(d)} colonne${Math.abs(d) > 1 ? 's' : ''} dans le tableau : on ${d > 0 ? 'multiplie' : 'divise'} par ${F(Math.pow(10, Math.abs(d)))} (la virgule se décale de ${Math.abs(d)} rang${Math.abs(d) > 1 ? 's' : ''} vers la ${d > 0 ? 'droite' : 'gauche'}).`}<br><span class="small">${d > 0 ? 'L’unité d’arrivée est plus petite : le nombre devient plus grand.' : d < 0 ? 'L’unité d’arrivée est plus grande : le nombre devient plus petit.' : ''}</span>`);
    finCalc(8); return true;
  }
  function chiffreDe(str, type, rg, nom) {
    const [e, d = ''] = str.split(',');
    if (type === 'chiffre') {
      const c = rg >= 0 ? e[e.length - 1 - rg] : d[-rg - 1];
      dit(c === undefined ? `${F(num(str))} n’a pas de chiffre des ${nom.replace('dixiemes', 'dixièmes').replace('centiemes', 'centièmes').replace('milliemes', 'millièmes').replace('unites', 'unités')} (ce serait un 0 inutile).` : `Dans ${F(num(str))}, le <b>chiffre</b> des ${nom.replace('unites', 'unités').replace('dixiemes', 'dixièmes').replace('centiemes', 'centièmes').replace('milliemes', 'millièmes')} est <b>${c}</b>.<br><span class="small">Attention à ne pas confondre avec le <i>nombre</i> de ${nom.replace('unites', 'unités').replace('dixiemes', 'dixièmes').replace('centiemes', 'centièmes').replace('milliemes', 'millièmes')} !</span>`);
    } else {
      const all = e + d, len = rg >= 0 ? e.length - rg : e.length - rg; const v = all.slice(0, Math.max(0, len)).replace(/^0+(?=\d)/, '') || '0';
      dit(`Dans ${F(num(str))}, le <b>nombre</b> de ${nom.replace('unites', 'unités').replace('dixiemes', 'dixièmes').replace('centiemes', 'centièmes').replace('milliemes', 'millièmes')} est <b>${F(+v)}</b> : on prend tous les chiffres jusqu’au rang des ${nom.replace('unites', 'unités').replace('dixiemes', 'dixièmes').replace('centiemes', 'centièmes').replace('milliemes', 'millièmes')} inclus.<br><span class="small">Le <i>chiffre</i> des ${nom.replace('unites', 'unités')}, lui, est un seul chiffre.</span>`);
    }
    return finCalc(rg < 0 ? 6 : 1);
  }
  function decomposer(n) {
    if (!Number.isInteger(n) || n <= 0) { dit('Donne-moi un nombre entier à décomposer.'); return finCalc(1); }
    const s = String(n), parts = []; for (let i = 0; i < s.length; i++) if (s[i] !== '0') { const p = s.length - 1 - i; parts.push(p ? `${s[i]} × ${F(Math.pow(10, p))}` : s[i]); }
    const m = Math.floor(n / 1000), r = n % 1000;
    dit(`Décomposition de ${F(n)} :<br><b>${F(n)} = ${parts.join(' + ')}</b>${m ? `<br>ou encore : ${F(n)} = ${F(m)} × 1 000 + ${F(r)}` : ''}`);
    return finCalc(1);
  }
  function comparer(L, dec) {
    const V = L.map(x => ({ s: x, v: num(x) }));
    if (V.length === 2) {
      const [a, b] = V, signe = a.v < b.v ? '<' : a.v > b.v ? '>' : '=';
      const [ea, da = ''] = a.s.replace(/\s/g, '').split(','), [eb, db = ''] = b.s.replace(/\s/g, '').split(',');
      let why = '';
      if (+ea !== +eb) why = Number.isInteger(a.v) && Number.isInteger(b.v) && ea.length !== eb.length ? `${F(a.v)} a ${ea.length} chiffres et ${F(b.v)} en a ${eb.length}.` : `On compare d’abord les parties entières : ${F(+ea)} ${+ea < +eb ? '<' : '>'} ${F(+eb)}.`;
      else if (da.padEnd(9, '0') !== db.padEnd(9, '0')) { const n = Math.max(da.length, db.length), pa = da.padEnd(n, '0'), pb = db.padEnd(n, '0'); let i = 0; while (i < n && pa[i] === pb[i]) i++; why = `Même partie entière (${F(+ea)}). On compare chiffre par chiffre après la virgule (${ea},${pa} et ${eb},${pb}) : au rang des ${['dixièmes', 'centièmes', 'millièmes', 'dix-millièmes'][i] || 'décimales suivantes'}, ${pa[i]} ${pa[i] < pb[i] ? '<' : '>'} ${pb[i]}.`; }
      if (signe === '=' && a.s.replace(/\s/g, '') !== b.s.replace(/\s/g, '')) why = `Ce sont deux écritures du même nombre : les zéros à la fin de la partie décimale (ou au début de la partie entière) sont des <b>zéros inutiles</b>. ${a.s} = ${b.s}.`;
      const quel = signe === '=' ? '' : /plus petit|inferieur|moins grand/.test(N(L.join(' ') + ' ' + (S._dern || ''))) ? `Le plus petit est <b>${F(Math.min(a.v, b.v))}</b>. ` : /plus grand|superieur/.test(N(S._dern || '')) ? `Le plus grand est <b>${F(Math.max(a.v, b.v))}</b>. ` : '';
      dit(`${quel}<b>${signe === '=' ? a.s + ' = ' + b.s : F(a.v) + ' ' + signe + ' ' + F(b.v)}</b><br>${why}`);
    } else {
      const T = V.slice().sort((x, y) => dec ? y.v - x.v : x.v - y.v);
      dit(`Dans l’ordre ${dec ? 'décroissant' : 'croissant'} :<br><b>${T.map(x => F(x.v)).join(dec ? ' > ' : ' < ')}</b><br><span class="small">Méthode : on compare d’abord les parties entières, puis les dixièmes, les centièmes…</span>`);
    }
    return finCalc(V.some(x => !Number.isInteger(x.v)) ? 6 : 1);
  }

  return { page, _rapide: () => { vitesse = 0; }, _comprendre: comprendre, _etat: S, _mot: t => { const m = meilleurMot(t); return m && [m.mot, m.sc]; }, _notes: t => notionsNotees(t).slice(0, 3).map(a => [a[0], a[1].titre]), _mots: mots };
})();
