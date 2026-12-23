// ===== « Le hibou des maths » : assistant de mathématiques (via le script Apps Script) =====
const Hibou = {
  hist: [], envois: 0, MAX: 40,
  esc(s) { return s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); },
  md(s) {   // mise en forme simple : blocs ```…```, **gras**, retours à la ligne
    return this.esc(s).split('```').map((p, i) => i % 2 ? `<pre>${p.replace(/^\w*\n/, '')}</pre>` : p.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>')).join('');
  },
  page(n) {
    const c = n ? CHAPITRES.find(x => x.n === n) : null;
    this.chap = c && c.cours ? `Chapitre ${c.n} : ${c.titre}` : '';
    const hibou = `<svg viewBox="0 0 80 90" width="44" aria-hidden="true"><ellipse cx="40" cy="55" rx="28" ry="32" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="3"/><circle cx="29" cy="42" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="51" cy="42" r="10" fill="#fff" stroke="#5a3e1b" stroke-width="2"/><circle cx="31" cy="43" r="4" fill="#1b2233"/><circle cx="49" cy="43" r="4" fill="#1b2233"/><path d="M36 52 L40 59 L44 52 Z" fill="#e8a33a"/><path d="M16 30 L22 14 L32 26 M64 30 L58 14 L48 26" fill="#f4e3c4" stroke="#5a3e1b" stroke-width="3"/></svg>`;
    this.av = hibou;
    $('#app').innerHTML = `${fil(n ? [['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Le hibou des maths']] : [['Accueil', '#/'], ['Le hibou des maths']])}
      <div class="ch-head"><span class="ch-ico hib">${hibou}</span><h1>Le hibou des maths<br><span class="sous">${this.chap || 'Pose-moi tes questions de maths !'}</span></h1></div>
      <p class="consigne">Le hibou t’explique une notion, te propose des exercices guidés et corrigés, des défis ou des tâches complexes. Il ne parle <b>que de mathématiques</b>.<br>
      <b>Ne donne jamais ton nom ni d’informations personnelles.</b> Le hibou peut se tromper : vérifie avec ton cours ou demande à ton professeur.</p>
      <div class="chat" id="chat"></div>
      <div class="raccourcis">${[['Explique-moi une notion', 'Peux-tu m’expliquer une notion que je n’ai pas comprise ? Demande-moi laquelle.'], ['Un exercice guidé', 'Propose-moi un exercice d’entraînement et guide-moi pas à pas.'], ['Un défi', 'Donne-moi un défi de maths un peu plus difficile.'], ['Une tâche complexe', 'Propose-moi une tâche complexe (un problème concret à plusieurs étapes).'], ['Vérifie mon calcul', 'Je voudrais que tu vérifies un calcul que j’ai fait. Je te l’écris.']].map(([t, m]) => `<button class="etiq rac" data-m="${this.esc(m)}">${t}</button>`).join('')}</div>
      <form class="saisie" id="saisie"><textarea id="msg-h" rows="2" maxlength="600" placeholder="Écris ta question de maths…" aria-label="Ta question"></textarea><button class="btn">Envoyer</button></form>
      <p class="note">Les conversations ne sont pas enregistrées par le site. Elles sont traitées par une intelligence artificielle (Claude, d’Anthropic).</p>`;
    this.hist = [];
    this.bulle('assistant', `Bonjour ! Je suis le hibou des maths${this.chap ? `, et je vois que tu travailles le **${this.chap}**` : ''}. Que veux-tu faire ? Tu peux cliquer sur un bouton ou m’écrire ta question.`, false);
    $('#saisie').onsubmit = e => { e.preventDefault(); this.envoyer($('#msg-h').value); };
    $('#msg-h').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.envoyer($('#msg-h').value); } };
    document.querySelectorAll('.rac').forEach(b => b.onclick = () => this.envoyer(b.dataset.m.replace(/&amp;/g, '&')));
  },
  bulle(role, texte, garder = true) {
    if (garder) this.hist.push({ role, content: texte });
    const ch = $('#chat'); if (!ch) return;
    ch.insertAdjacentHTML('beforeend', `<div class="msg ${role === 'user' ? 'moi' : 'lui'}">${role === 'user' ? '' : `<span class="av-h">${this.av}</span>`}<div class="txt">${this.md(texte)}</div></div>`);
    ch.scrollTop = ch.scrollHeight;
  },
  async envoyer(t) {
    t = (t || '').trim(); if (!t || this.attente) return;
    if (this.envois >= this.MAX) { this.bulle('assistant', 'On a déjà bien travaillé ! Fais une pause et reviens plus tard.', false); return; }
    $('#msg-h').value = ''; this.bulle('user', t); this.envois++;
    if (!DRIVE_SYNC_URL) { this.bulle('assistant', 'Le hibou n’est pas encore disponible.', false); return; }
    this.attente = true; $('#chat').insertAdjacentHTML('beforeend', `<div class="msg lui attente" id="att"><span class="av-h">${this.av}</span><div class="txt">Le hibou réfléchit…</div></div>`);
    try {
      const r = await fetch(DRIVE_SYNC_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ messages: this.hist, chapitre: this.chap }) });
      const j = await r.json(); document.getElementById('att')?.remove();
      if (j.reponse) this.bulle('assistant', j.reponse); else { this.hist.pop(); this.bulle('assistant', j.erreur || 'Le hibou n’a pas pu répondre.', false); }
    } catch (e) { document.getElementById('att')?.remove(); this.hist.pop(); this.bulle('assistant', 'Le hibou n’est pas joignable pour le moment. Réessaie plus tard.', false); }
    this.attente = false;
  },
};
