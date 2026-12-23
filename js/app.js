// ===== Navigation (menu principal, chapitre, carte, exercices, révision) =====
const $ = s => document.querySelector(s);
const THEMES = { nombres: 'Nombres et calculs', geo: 'Espace et géométrie', grandeurs: 'Grandeurs et mesures', donnees: 'Données et hasard' };
const dispo = c => !!c.cours;
const fil = (items) => `<nav class="fil">${items.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`).join(' › ')}</nav>`;
function menu() {
  document.title = 'Maths 6e – M. Chautard';
  const col = list => `<ol class="chapitres">${list.map(c => `<li value="${c.n}" class="${dispo(c) ? '' : 'off'}">${dispo(c) ? `<a href="#/ch/${c.n}">${c.titre}</a>` : `${c.titre} <span class="nd">(pas encore disponible)</span>`}<span class="th">${THEMES[c.theme]}</span></li>`).join('')}</ol>`;
  const h = Math.ceil(CHAPITRES.length / 2);
  $('#app').innerHTML = `<h1>Les chapitres de 6<sup>e</sup></h1>
    <p class="intro">Pour chaque chapitre : le cours, son corrigé, une carte mentale, des exercices corrigés et une révision interactive.</p>
    <div class="deuxcol">${col(CHAPITRES.slice(0, h))}${col(CHAPITRES.slice(h))}</div>`;
}
function chapitre(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c) return menu();
  document.title = `Chapitre ${n} – ${c.titre}`;
  const head = `${fil([['Accueil', '#/'], [`Chapitre ${n}`]])}<h1><span class="nch">Chapitre ${n}</span> ${c.titre}</h1>`;
  if (!dispo(c)) { $('#app').innerHTML = `${head}<p class="nd big">Pas encore disponible.</p>`; return; }
  const lien = (href, label, note, ext = true) => href ? `<li><a href="${href}" ${ext ? 'target="_blank" rel="noopener"' : ''}>${label}</a>${note ? ` <span class="note">${note}</span>` : ''}</li>` : '';
  $('#app').innerHTML = `${head}
    <h2>Le cours</h2><ul class="liens">
      ${lien(c.cours, c.coursNom || 'Cours élève', 'à compléter en classe (Google Drive)')}
      ${lien(c.corrige, 'Cours corrigé', 'PDF à imprimer, réponses en bleu')}
      ${CARTES[n] ? lien(`#/ch/${n}/carte`, 'Carte mentale et définitions', 'l’essentiel sur une page', false) : ''}
    </ul>
    ${(c.fiches && c.fiches.length) ? `<h2>Exercices du chapitre</h2><ul class="liens">${c.fiches.map(f => lien(f[1], f[0], 'Google Drive')).join('')}</ul>` : ''}
    ${EXOS[n] ? `<h2>Exercices corrigés pour s’entraîner</h2><ul class="liens">
      ${lien(`#/ch/${n}/exercices`, `${EXOS[n]} exercices avec leur correction`, 'passe la souris sur un exercice pour voir la correction', false)}
      ${lien(c.supp, 'Énoncé à imprimer', 'PDF')}</ul>` : ''}
    <h2>Révision interactive</h2>
    ${BANKS[n] ? `<p>Une série d’environ 24 questions (40 minutes au plus). Chaque réponse est corrigée aussitôt, avec une explication en cas d’erreur. La difficulté s’adapte : elle augmente quand tu réussis, et une notion ratée revient un peu plus tard. Un bilan par compétence est donné à la fin.</p>
      <p><a class="btn" href="#/ch/${n}/quiz">Commencer la révision</a></p>` : `<p class="nd">La révision interactive de ce chapitre sera bientôt disponible.</p>`}
    ${c.dossier ? `<p class="note"><a href="${c.dossier}" target="_blank" rel="noopener">Tous les documents du chapitre sur le Drive</a></p>` : ''}`;
}
function exercices(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !EXOS[n]) return chapitre(n);
  document.title = `Exercices corrigés – ${c.titre}`;
  let h = `${fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Exercices corrigés']])}
    <h1>Se préparer au contrôle : ${c.titre}</h1>
    <p class="consigne">Cherche d’abord l’exercice sur ton cahier, puis <b>passe la souris sur l’exercice</b> pour afficher la correction (sur une tablette ou un téléphone : <b>touche l’exercice</b>).</p>
    <p><a href="${c.supp}" target="_blank" rel="noopener">Télécharger l’énoncé à imprimer (PDF)</a></p>`;
  for (let k = 1; k <= EXOS[n]; k++)
    h += `<figure class="exo"><img src="exos/ch${n}/e${k}.png" data-e="exos/ch${n}/e${k}.png" data-c="exos/ch${n}/e${k}_c.png" alt="Exercice ${k}" loading="lazy"><figcaption>Exercice ${k} – <span class="etat">énoncé</span></figcaption></figure>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('.exo').forEach(f => {
    const im = f.querySelector('img'), et = f.querySelector('.etat');
    const pre = new Image(); pre.src = im.dataset.c;
    const set = c => { im.src = c ? im.dataset.c : im.dataset.e; et.textContent = c ? 'correction' : 'énoncé'; f.classList.toggle('corr', c); };
    f.addEventListener('mouseenter', () => set(true)); f.addEventListener('mouseleave', () => set(false));
    f.addEventListener('click', () => set(!f.classList.contains('corr')));
  });
}
function quiz(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !dispo(c) || !BANKS[n]) return chapitre(n);
  $('#app').innerHTML = `${fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Révision']])}<h1>Révision : ${c.titre}</h1><div id="quiz"></div>`;
  Quiz.start(c, $('#quiz'));
}
function carte(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !dispo(c) || !CARTES[n]) return chapitre(n);
  document.title = `Carte mentale – ${c.titre}`;
  $('#app').innerHTML = fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Carte mentale']]) + Carte.page(c);
}
function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0); const tp = document.getElementById('tip'); if (tp) tp.style.display = 'none';
  if (h[0] === 'ch' && h[1]) { const n = +h[1]; const v = { quiz, carte, exercices }[h[2]]; return v ? v(n) : chapitre(n); }
  menu();
}
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', () => {
  Carte.init(); route();
  Drive.charger().then(() => { if (!/quiz/.test(location.hash)) route(); });
});
