// ===== « Le hibou des maths » : assistant gratuit, sans intelligence artificielle =====
// Il fonctionne entièrement dans le navigateur, à partir du contenu du site :
// définitions des cartes mentales, générateurs de questions des révisions, tâches complexes guidées,
// vérification et pose des opérations. Il ne peut parler que de mathématiques.
const Hibou = {
  URL: 'https://chatmd.forge.apps.education.fr/#https://mchautard2-hash.github.io/maths-6e/chatbot.md',
  esc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); },
  av: `<svg viewBox="0 0 80 90" width="44" aria-hidden="true"><ellipse cx="40" cy="55" rx="28" ry="32" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="3"/><circle cx="29" cy="42" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="51" cy="42" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="31" cy="43" r="4" fill="#1b2233"/><circle cx="49" cy="43" r="4" fill="#1b2233"/><path d="M36 52 L40 59 L44 52 Z" fill="#e8a33a"/><path d="M16 30 L22 14 L32 26 M64 30 L58 14 L48 26" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="3"/></svg>`,
  page(n) {
    const c = n ? CHAPITRES.find(x => x.n === n) : null;
    this.n = c && c.cours && BANKS[n] ? n : null; this.mode = null; this.niv = 1;
    $('#app').innerHTML = `${fil(this.n ? [['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Le hibou des maths']] : [['Accueil', '#/'], ['Le hibou des maths']])}
      <div class="ch-head"><span class="ch-ico hib">${this.av}</span><h1>Le hibou des maths<br><span class="sous">${this.n ? `Chapitre ${n} : ${c.titre}` : 'Ton compagnon de révision'}</span></h1></div>
      <div class="onglets-h" role="tablist"><button class="etiq on" id="t-chatmd" role="tab">💬 Discuter avec le hibou</button><button class="etiq" id="t-atelier" role="tab">✏️ Atelier : exercices et calculs</button></div>
      <div id="p-chatmd"><p class="consigne">Pose ta question ou clique sur un bouton : le hibou t’explique les <b>notions du cours</b> et te guide dans des <b>tâches complexes</b>.</p>
        <iframe class="chatmd" src="${this.URL}" title="Le hibou des maths (ChatMD)" loading="lazy"></iframe>
        <p class="note">Chatbot réalisé avec <a href="https://chatmd.forge.apps.education.fr/" target="_blank" rel="noopener">ChatMD</a>, outil libre et gratuit de la Forge des communs numériques éducatifs, sans intelligence artificielle. <a href="${this.URL}" target="_blank" rel="noopener">Ouvrir en plein écran</a>.</p></div>
      <div id="p-atelier" hidden><p class="consigne">Dans l’atelier, le hibou te donne des <b>exercices guidés</b> (avec indice puis correction), des <b>défis</b> et des <b>tâches complexes</b>, et il <b>vérifie tes calculs</b> (écris par exemple <i>245 × 12 = 2 940</i>).</p>
      <div class="chat" id="chat" aria-live="polite"></div>
      <div class="raccourcis" id="rac"></div>
      <form class="saisie" id="saisie"><textarea id="msg-h" rows="2" maxlength="300" placeholder="Écris ta question ou ta réponse…" aria-label="Ton message"></textarea><button class="btn">Envoyer</button></form>
      <p class="note">L’atelier fonctionne dans ton navigateur, sans intelligence artificielle : rien n’est envoyé ni enregistré.</p></div>`;
    const onglet = a => { $('#p-chatmd').hidden = a; $('#p-atelier').hidden = !a; $('#t-chatmd').classList.toggle('on', !a); $('#t-atelier').classList.toggle('on', a); };
    $('#t-chatmd').onclick = () => onglet(false); $('#t-atelier').onclick = () => onglet(true);
    $('#saisie').onsubmit = e => { e.preventDefault(); this.recevoir($('#msg-h').value); };
    $('#msg-h').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.recevoir($('#msg-h').value); } };
    this.dit(`Bonjour ! Je suis le hibou des maths.${this.n ? ` On travaille le <b>chapitre ${n}</b>.` : ''} Que veux-tu faire ?`);
    this.menu();
  },
  // ---------- affichage
  dit(html) { const ch = $('#chat'); ch.insertAdjacentHTML('beforeend', `<div class="msg lui"><span class="av-h">${this.av}</span><div class="txt">${html}</div></div>`); ch.scrollTop = ch.scrollHeight; },
  moi(t) { const ch = $('#chat'); ch.insertAdjacentHTML('beforeend', `<div class="msg moi"><div class="txt">${this.esc(t)}</div></div>`); ch.scrollTop = ch.scrollHeight; },
  boutons(liste) {
    const r = $('#rac'); r.innerHTML = liste.map(([t], i) => `<button class="etiq rac" data-i="${i}">${t}</button>`).join('');
    r.querySelectorAll('.rac').forEach(b => b.onclick = () => { const [t, f] = liste[+b.dataset.i]; this.moi(t.replace(/<[^>]+>/g, '')); f(); });
  },
  menu() {
    this.mode = null;
    this.boutons([['Explique-moi une notion', () => this.demanderNotion()], ['Un exercice guidé', () => this.exo(false)], ['Un défi', () => this.exo(true)], ['Une tâche complexe', () => this.tache()], ['Vérifie mon calcul', () => { this.dit('Écris ton calcul avec ton résultat, par exemple <b>245 × 12 = 2 940</b> ou <b>52,3 − 7,86 = 44,44</b>. Sans résultat, je pose l’opération pour toi.'); this.mode = 'calcul'; }]]);
  },
  // ---------- réception d'un message
  recevoir(t) {
    t = (t || '').trim(); if (!t) return; $('#msg-h').value = ''; this.moi(t);
    const nt = U.norm(t);
    if (this.mode === 'exo') return this.repExo(t, nt);
    if (this.mode === 'tache') return this.repTache(t, nt);
    if (this.calcul(t)) return;
    if (/^(bonjour|salut|coucou|hello|bonsoir|yo)\b/.test(nt)) return this.dit('Bonjour ! Choisis une activité avec les boutons ou pose-moi une question de maths.');
    if (/merci/.test(nt)) return this.dit('Avec plaisir ! Tu veux continuer ?');
    if (/defi|difficile|dur\b|plus fort/.test(nt)) return this.exo(true);
    if (/tache|probleme complexe|enquete|mission/.test(nt)) return this.tache();
    if (/exercice|entrain|question|reviser|quiz/.test(nt)) return this.exo(false, nt);
    const g = this.chercher(nt);
    if (g.length) return this.expliquer(g);
    if (/explique|comprends|comprend pas|c.est quoi|qu.est.ce|definition|signifie|veut dire|comment/.test(nt)) return this.demanderNotion();
    this.dit('Je suis un hibou des <b>mathématiques</b> : je ne sais parler que de maths ! 🦉 Essaie par exemple « c’est quoi un diamètre ? », « explique-moi la division euclidienne », « un exercice » ou « 12,5 × 4 ».');
    this.menu();
  },
  // ---------- notions (glossaires des cartes mentales)
  tous() { const L = []; for (const n in CARTES) for (const e of CARTES[n].glossaire) L.push({ ...e, n: +n }); return L; },
  chercher(nt) {
    const L = this.tous(), res = [];
    for (const e of L) {
      const m = U.norm(e.mot.replace(/\(.*?\)|\[.*?\]|\[.*?\)|…/g, '')).replace(/[^a-z0-9' -]/g, '').trim();
      if (m.length < 3) continue;
      const mots = m.split(/[\s-]+/).filter(w => w.length > 2 && !['des', 'les', 'une', 'par', 'dun', 'nombre'].includes(w));
      let sc = nt.includes(m) ? 10 + m.length : 0;
      if (!sc && mots.length && mots.every(w => nt.includes(w.replace(/s$/, '')))) sc = 5 + m.length;
      if (!sc) { const fort = mots.filter(w => w.length >= 6 && !/^droite|^nombre|^points?$/.test(w)); if (fort.some(w => nt.includes(w.replace(/s$/, '').slice(0, Math.max(6, w.length - 2))))) sc = 3 + m.length / 10; }
      if (sc) res.push([sc + (e.n === this.n ? 3 : 0), e]);
    }
    res.sort((a, b) => b[0] - a[0]);
    const vus = new Set(); return res.filter(([, e]) => !vus.has(e.mot) && vus.add(e.mot)).slice(0, 2).map(x => x[1]);
  },
  demanderNotion() {
    const C = this.n ? CARTES[this.n] : null;
    this.dit(`Quelle notion veux-tu revoir ? Écris un mot (par exemple <i>diviseur</i>, <i>demi-droite</i>, <i>arrondi</i>…)${C ? ' ou choisis un mot clé du chapitre :' : '.'}`);
    if (C) this.boutons(C.glossaire.slice(0, 10).map(e => [e.mot, () => this.expliquer([{ ...e, n: this.n }])]).concat([['Retour au menu', () => this.menu()]]));
  },
  expliquer(L) {
    for (const e of L) {
      const ch = CHAPITRES.find(c => c.n === e.n);
      const def = e.def.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, t) => t || k);
      this.dit(`<b>${e.mot}</b><br>${def}${e.fig ? `<div class="fig-h">${e.fig}</div>` : ''}<div class="small">C’est dans le chapitre ${e.n} : ${ch ? ch.titre : ''}.</div>`);
    }
    const n = L[0].n; this.n = this.n || n;
    this.dit('As-tu compris ? Je te propose de vérifier avec un exercice.');
    this.boutons([['Un exercice sur ce chapitre', () => { this.n = n; this.exo(false); }], ['Voir la carte mentale', () => { location.hash = `#/ch/${n}/carte`; }], ['Une autre notion', () => this.demanderNotion()], ['Menu', () => this.menu()]]);
  },
  // ---------- exercices guidés (générateurs des révisions)
  choisirChapitre(suite) {
    this.dit('Sur quel chapitre ?');
    this.boutons(CHAPITRES.filter(c => c.cours && BANKS[c.n]).map(c => [`${c.n}. ${c.titre}`, () => { this.n = c.n; suite(); }]));
  },
  exo(defi, nt = '') {
    if (!this.n) return this.choisirChapitre(() => this.exo(defi, nt));
    const sks = BANKS[this.n];
    let sk = sks.find(s => nt && U.norm(s.nom).split(/\W+/).some(w => w.length > 4 && nt.includes(w))) || U.pick(sks);
    const niv = defi ? 3 : this.niv;
    let q; for (let k = 0; k < 40; k++) { q = sk.gen(niv); if (['qcm', 'num', 'multi'].includes(q.type)) break; sk = U.pick(sks); }
    this.q = q; this.sk = sk; this.essais = 0; this.mode = 'exo'; this.defi = defi;
    const etoiles = '★'.repeat(niv) + '☆'.repeat(3 - niv);
    this.dit(`<div class="small">${defi ? 'Défi' : 'Exercice'} ${etoiles} · ${sk.nom}</div>${q.enonce}${q.svg ? `<div class="fig-h">${q.svg}</div>` : ''}${q.type === 'multi' ? `<div class="small">Écris ${q.labels.join(' puis ')} séparés par un espace (par exemple : 12 3).</div>` : q.type === 'num' ? '<div class="small">Écris ta réponse dans la zone en bas.</div>' : ''}`);
    if (q.type === 'qcm') this.boutons(q.choices.map(c => [c, () => this.repExo(c, U.norm(c), true)]).concat([['Un indice', () => this.indice()]]));
    else this.boutons([['Un indice', () => this.indice()], ['Je ne sais pas', () => this.solution(false)], ['Menu', () => this.menu()]]);
  },
  indice() {
    const q = this.q, sk = this.sk;
    const conseils = { qcm: 'Élimine d’abord les réponses impossibles, puis vérifie la dernière.', num: 'Pose l’opération sur ton brouillon et vérifie avec un ordre de grandeur.', multi: 'Rappel : a = b × q + r avec r plus petit que b. Cherche le plus grand multiple de b qui ne dépasse pas a.' };
    this.dit(`Indice : ${q.indice || conseils[q.type]}${sk.partie ? `<br>Relis aussi la partie du cours : <b>${sk.partie}</b>.` : ''}`);
  },
  repExo(t, nt, clic) {
    if (/indice|aide/.test(nt) && !clic) return this.indice();
    if (/sais pas|solution|reponse|abandon/.test(nt) && !clic) return this.solution(false);
    if (/^(menu|stop|fin|arrete)/.test(nt)) return this.menu();
    const q = this.q; let ok;
    if (q.type === 'qcm') ok = t === q.answer || nt === U.norm(q.answer);
    else if (q.type === 'num') { const x = U.parseNum(t.replace(/[a-zA-Z€%]+$/,'').replace(/\s/g, '')); if (isNaN(x)) return this.dit('Écris un nombre, par exemple 12 ou 3,5.'); ok = (Array.isArray(q.answer) ? q.answer : [q.answer]).some(a => Math.abs(a - x) < 1e-9); }
    else { const xs = (t.match(/\d+(?:[.,]\d+)?/g) || []).map(U.parseNum); if (xs.length < q.answer.length) return this.dit(`Écris ${q.labels.join(' puis ')} (deux nombres).`); ok = q.answer.every((a, i) => Math.abs(a - xs[i]) < 1e-9); }
    if (ok) {
      this.dit(U.pick(['Bravo, c’est juste ! 🎉', 'Exact ! Bien raisonné.', 'Parfait !', 'Oui, c’est ça !']) + (this.essais ? '' : ' Du premier coup !'));
      if (!this.defi) this.niv = Math.min(3, this.niv + 1);
      this.mode = null; return this.suite();
    }
    this.essais++;
    if (this.essais === 1) { this.dit('Pas tout à fait… Réessaie !'); this.indice(); }
    else this.solution(true);
  },
  solution(err) {
    const q = this.q, bonne = q.type === 'multi' ? q.labels.map((l, i) => `${l} ${U.fr(q.answer[i])}`).join(' ; ') : q.type === 'qcm' ? q.answer : (q.show || U.fr(Array.isArray(q.answer) ? q.answer[0] : q.answer)) + (q.unit ? ' ' + q.unit : '');
    this.dit(`${err ? 'Ce n’est toujours pas ça, regardons ensemble.' : 'Voici la correction.'}<br>La réponse est <b>${bonne}</b>.<div class="expl">${q.expl || ''}</div>`);
    this.niv = Math.max(1, this.niv - 1); this.mode = null; this.suite();
  },
  suite() { this.boutons([['Encore un exercice', () => this.exo(false)], ['Un défi', () => this.exo(true)], ['Changer de chapitre', () => { this.n = null; this.exo(false); }], ['Menu', () => this.menu()]]); },
  // ---------- tâches complexes
  tache() {
    const L = TACHES.filter(t => !this.n || t.ch.includes(this.n)), T = U.pick(L.length ? L : TACHES);
    this.T = T; this.etape = 0; this.essais = 0; this.mode = 'tache';
    this.dit(`<b>Tâche complexe : ${T.titre}</b><br>${T.intro}<div class="small">On avance étape par étape.</div>`);
    this.poserEtape();
  },
  poserEtape() {
    const e = this.T.etapes[this.etape];
    this.dit(`<b>Étape ${this.etape + 1} / ${this.T.etapes.length}</b> : ${e.q}`);
    this.boutons([['Un indice', () => this.dit('Indice : ' + e.indice)], ['Je ne sais pas', () => this.repTache('', 'je ne sais pas')], ['Menu', () => this.menu()]]);
  },
  repTache(t, nt) {
    const e = this.T.etapes[this.etape];
    if (/indice|aide/.test(nt)) return this.dit('Indice : ' + e.indice);
    if (/^(menu|stop|fin|arrete)/.test(nt)) return this.menu();
    const pas = /sais pas|solution|abandon/.test(nt);
    if (!pas) {
      const x = U.parseNum(t.replace(/[a-zA-Zéèàùç€%]+\.?$/g, '').replace(/\s/g, ''));
      if (isNaN(x)) return this.dit('Écris un nombre (par exemple 12 ou 3,5).');
      if (Math.abs(x - e.r) < 1e-9) { this.dit(`Juste ! ${e.expl}`); return this.etapeSuivante(); }
      this.essais++;
      if (this.essais < 2) return this.dit(`Pas tout à fait. Indice : ${e.indice}`);
    }
    this.dit(`La réponse est <b>${U.fr(e.r)}${e.unite ? ' ' + e.unite : ''}</b>. ${e.expl}`); this.etapeSuivante();
  },
  etapeSuivante() {
    this.etape++; this.essais = 0;
    if (this.etape < this.T.etapes.length) return this.poserEtape();
    this.dit(`🏆 ${this.T.fin}`); this.mode = null;
    this.boutons([['Une autre tâche complexe', () => this.tache()], ['Un exercice', () => this.exo(false)], ['Menu', () => this.menu()]]);
  },
  // ---------- calculs : vérifier ou poser
  calcul(t) {
    const s = t.replace(/\s/g, '').replace(/[x*]/g, '×').replace(/[:/]/g, '÷').replace(/-/g, '−');
    const m = s.match(/^(\d+(?:[.,]\d+)?)([+−×÷])(\d+(?:[.,]\d+)?)(?:=(\d+(?:[.,]\d+)?))?\??$/);
    if (!m) return false;
    const a = U.parseNum(m[1]), b = U.parseNum(m[3]), op = m[2], prop = m[4] !== undefined ? U.parseNum(m[4]) : null;
    let res, pose = '', txt;
    if (op === '+') { res = U.r(a + b); pose = Poser.addsub(a, b, '+'); }
    else if (op === '−') { if (b > a) { this.dit(`En 6<sup>e</sup>, on soustrait un nombre plus petit d’un nombre plus grand : ${U.fr(a)} − ${U.fr(b)} n’est pas possible (on verra les nombres négatifs en 5<sup>e</sup> !).`); return true; } res = U.r(a - b); pose = Poser.addsub(a, b, '-'); }
    else if (op === '×') { res = U.r(a * b); pose = Poser.mul(a, b); }
    else {
      if (b === 0) { this.dit('On ne peut pas diviser par 0 !'); return true; }
      if (Number.isInteger(a) && Number.isInteger(b)) {
        const q = Math.floor(a / b), r = a - b * q;
        if (r === 0) { res = q; pose = b < 100 && a < 1e6 ? Poser.div(a, b) : ''; }
        else {
          const ex = U.r(a / b), dec = String(U.clean(ex)).split('.')[1] || '';
          txt = `Division euclidienne : <b>${U.fr(a)} = ${U.fr(b)} × ${U.fr(q)} + ${U.fr(r)}</b> (reste ${U.fr(r)} &lt; ${U.fr(b)}).<br>` + (dec.length <= 3 ? `Le quotient exact est <b>${U.fr(ex)}</b>.` : `La division décimale ne s’arrête pas : ${U.fr(a)} ÷ ${U.fr(b)} ≈ <b>${U.fr(Math.round(a * 100 / b) / 100, 2)}</b> (arrondi au centième).`);
          res = dec.length <= 3 ? ex : null; pose = b < 100 && a < 1e6 ? Poser.div(a, b, dec.length <= 3 ? dec.length : 3) : '';
        }
      } else if (Number.isInteger(b) && b < 100) { res = U.r(a / b); const d = (String(U.clean(res)).split('.')[1] || '').length; if (d > 3) { this.dit(`${U.fr(a)} ÷ ${U.fr(b)} ≈ ${U.fr(Math.round(a * 100 / b) / 100, 2)} (arrondi au centième).`); return true; } pose = Poser.div(a, b, d); }
      else { this.dit('En 6<sup>e</sup>, on divise par un nombre entier. Pour diviser par un nombre décimal, demande à ton professeur l’astuce de la multiplication par 10 !'); return true; }
    }
    if (prop !== null && res !== null) {
      if (Math.abs(prop - res) < 1e-9) this.dit(`Bravo, ton calcul est juste : <b>${U.fr(a)} ${op} ${U.fr(b)} = ${U.fr(res)}</b>. 👍${pose}`);
      else this.dit(`Attention, ce n’est pas ça : ${U.fr(a)} ${op} ${U.fr(b)} = <b>${U.fr(res)}</b> et non ${U.fr(prop)}.${pose ? ' Voici l’opération posée :' + pose : ''}`);
    } else this.dit(`${txt || `${U.fr(a)} ${op} ${U.fr(b)} = <b>${U.fr(res)}</b>.`}${pose ? '<br>L’opération posée :' + pose : ''}`);
    return true;
  },
};
