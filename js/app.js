// ===== Navigation (menu principal, chapitre, carte, exercices, révision) =====
const $ = s => document.querySelector(s);
const THEMES = { nombres: 'Nombres et calculs', geo: 'Espace et géométrie', grandeurs: 'Grandeurs et mesures', donnees: 'Données et hasard' };
const dispo = c => !!c.cours;
const fil = (items) => `<nav class="fil">${items.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`).join(' › ')}</nav>`;
function menu() {
  document.title = 'Maths 6e – M. C.';
  const item = c => dispo(c)
    ? `<a class="chap-item th-${c.theme}" href="#/ch/${c.n}"><span class="ci-ico">${ICO.chap(c.n)}</span><span class="ci-txt"><span class="ci-n">Chapitre ${c.n}</span><span class="ci-t">${c.titre}</span><span class="ci-th">${THEMES[c.theme]}</span></span></a>`
    : `<div class="chap-item off th-${c.theme}"><span class="ci-ico">${ICO.chap(c.n)}</span><span class="ci-txt"><span class="ci-n">Chapitre ${c.n}</span><span class="ci-t">${c.titre}</span><span class="ci-th">Pas encore disponible</span></span></div>`;
  $('#app').innerHTML = `<h1>Les chapitres de 6<sup>e</sup></h1>
    <p class="intro">Choisis un chapitre : tu y trouveras le cours et son corrigé, une carte mentale, des exercices corrigés et une révision interactive.</p>
    <div class="chap-list">${CHAPITRES.map(item).join('')}</div>
    <h2>Pour s’entraîner aussi</h2>
    <a class="tuile large" href="#/tables"><span class="t-ico tb-ico" aria-hidden="true">×</span><span><span class="t-tit">Tables de multiplication</span><span class="t-txt">Révise tes tables en jouant : apprendre, course contre le robot, chrono, et tes calculs pièges.</span></span><span class="t-go">Jouer →</span></a>
    <div class="tuiles">
      <a class="tuile" href="https://mathix.org/permis_equerre/" target="_blank" rel="noopener"><span class="t-ico" aria-hidden="true">📐</span><span><span class="t-tit">Passer le permis équerre</span><span class="t-txt">S’entraîner à reconnaître et tracer des angles droits (site Mathix, s’ouvre dans un nouvel onglet)</span></span></a>
      <a class="tuile" href="https://mathix.org/permis_rapporteur/" target="_blank" rel="noopener"><span class="t-ico" aria-hidden="true">🧭</span><span><span class="t-tit">Passer le permis rapporteur</span><span class="t-txt">S’entraîner à mesurer des angles (site Mathix, s’ouvre dans un nouvel onglet)</span></span></a>
    </div>
    <a class="tuile large hibou-accueil" href="#/hibou"><span class="t-ico">${ICO.revision}</span><span><span class="t-tit">Le hibou des maths</span><span class="t-txt">Une question de maths ? Le hibou t’explique, te propose des exercices guidés, des défis et des tâches complexes.</span></span><span class="t-go">Discuter →</span></a>`;
}
// Les documents du Drive s'affichent dans le site (aperçu intégré), sans renvoyer vers le Drive.
const DOCS = {};
const driveId = u => (String(u).match(/drive\.google\.com\/file\/d\/([\w-]+)/) || [])[1];
function tuile(href, ico, titre, texte, ext) {
  if (!href) return '';
  const id = driveId(href);
  return `<a class="tuile" href="${href}" ${ext ? 'target="_blank" rel="noopener"' : ''}><span class="t-ico">${ico}</span><span><span class="t-tit">${titre}</span><span class="t-txt">${texte}</span></span></a>`;
}
function motsCles(n) {
  const C = CARTES[n]; if (!C) return '';
  return `<div class="mots"><span class="mots-tit">${ICO.cle} Mots clés du chapitre <span class="mots-aide">(passe la souris ou touche un mot pour voir sa définition)</span></span>
    <div class="mots-liste">${C.glossaire.map(e => `<span class="term chip" tabindex="0" data-k="${e.cle}">${e.mot}</span>`).join('')}</div></div>`;
}
function chapitre(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c) return menu();
  document.title = `Chapitre ${n} – ${c.titre}`;
  const head = `${fil([['Accueil', '#/'], [`Chapitre ${n}`]])}<div class="ch-head"><span class="ch-ico">${ICO.chap(n)}</span><h1><span class="nch">Chapitre ${n}</span><br>${c.titre}</h1></div>`;
  if (!dispo(c)) { $('#app').innerHTML = `${head}<p class="nd big">Ce chapitre n'est pas encore disponible.</p><p><a href="#/">← Revenir à la liste des chapitres</a></p>`; return; }
  const fiches = (c.fiches || []).map(f => tuile(f[1], ICO.fiche, f[0], 'Fiche d’exercices donnée en classe', true)).join('');
  const hibIco = `<svg class="ico" viewBox="0 0 80 90" aria-hidden="true"><ellipse cx="40" cy="55" rx="28" ry="32" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="29" cy="42" r="9" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="51" cy="42" r="9" fill="none" stroke="currentColor" stroke-width="4"/><path d="M16 30 L22 14 L32 26 M64 30 L58 14 L48 26" fill="none" stroke="currentColor" stroke-width="5"/></svg>`;
  $('#app').innerHTML = `${head}${motsCles(n)}
    <section class="partie p-cours"><h2><span class="p-num">1</span> Le cours et ses exercices</h2><div class="tuiles">
      ${tuile(c.cours, ICO.cours, c.coursNom || 'Cours élève', 'Le cours à compléter en classe', true)}
      ${tuile(c.corrige, ICO.corrige, 'Cours corrigé', 'PDF à imprimer, réponses en bleu', true)}
      ${fiches}
      ${CARTES[n] ? tuile(`#/ch/${n}/carte`, ICO.carte, 'Carte mentale', 'L’essentiel du chapitre sur une page', false) : ''}
    </div></section>
    <section class="partie p-eval"><h2><span class="p-num">2</span> S’évaluer et réviser</h2><div class="tuiles">
      ${EXOS[n] ? tuile(`#/ch/${n}/exercices`, ICO.survol, 'Exercices corrigés', `${EXOS[n]} exercices : la correction apparaît au survol`, false) : ''}
      ${EXOS[n] ? tuile(c.supp, ICO.imprimer, 'Énoncé à imprimer', 'Les mêmes exercices en PDF', true) : ''}
      ${n === 5 ? tuile('https://mathix.org/permis_equerre/', '<span aria-hidden="true" style="font-size:28px">📐</span>', 'Passer le permis équerre', 'S’entraîner à reconnaître et tracer des angles droits (site Mathix)', true) : ''}
    </div>
    ${BANKS[n] ? `<a class="tuile large" href="#/ch/${n}/quiz"><span class="t-ico">${ICO.revision}</span><span><span class="t-tit">Révision interactive</span><span class="t-txt">Environ 24 questions (40 minutes au plus), corrigées une à une avec une explication. La difficulté s’adapte à tes réponses et un bilan par compétence est donné à la fin.</span></span><span class="t-go">Commencer →</span></a>` : `<p class="nd">La révision interactive de ce chapitre sera bientôt disponible.</p>`}
    </section>
    <section class="partie p-hibou"><h2><span class="p-num">3</span> Besoin d’aide ? Le hibou des maths</h2><div class="tuiles">
      ${tuile(`#/ch/${n}/hibou`, hibIco, 'Le hibou des maths', 'Il t’explique les notions avec des exemples, te pose des questions et corrige tes erreurs', false)}
    </div></section>
`;
}
function exercices(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !EXOS[n]) return chapitre(n);
  document.title = `Exercices corrigés – ${c.titre}`;
  let h = `${fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], ['Exercices corrigés']])}
    <div class="ch-head"><span class="ch-ico">${ICO.survol}</span><h1>Exercices corrigés<br><span class="sous">${c.titre}</span></h1></div>
    <p class="consigne">Cherche d’abord l’exercice sur ta feuille ou ton cahier, puis <b>passe la souris sur l’exercice</b> pour afficher la correction (sur tablette ou téléphone : <b>touche l’exercice</b>).</p>
    <p><a class="btn ghost" href="${c.supp}" target="_blank" rel="noopener">${ICO.imprimer} Télécharger l’énoncé à imprimer (PDF)</a></p>`;
  for (let k = 1; k <= EXOS[n]; k++)
    h += `<figure class="exo"><img src="exos/ch${n}/e${k}.png" data-e="exos/ch${n}/e${k}.png" data-c="exos/ch${n}/e${k}_c.png" alt="Exercice ${k}" loading="lazy"><figcaption>Exercice ${k} – <span class="etat">énoncé</span></figcaption></figure>`;
  h += `<p><a href="#/ch/${n}">← Retour au chapitre ${n}</a></p>`;
  $('#app').innerHTML = h;
  document.querySelectorAll('.exo').forEach(f => {
    const im = f.querySelector('img'), et = f.querySelector('.etat');
    const pre = new Image(); pre.src = im.dataset.c;
    const set = c => { im.src = c ? im.dataset.c : im.dataset.e; et.textContent = c ? 'correction' : 'énoncé'; f.classList.toggle('corr', c); };
    f.addEventListener('mouseenter', () => set(true)); f.addEventListener('mouseleave', () => set(false));
    f.addEventListener('click', () => set(!f.classList.contains('corr')));
  });
}
function doc(n, id) {
  const c = CHAPITRES.find(x => x.n === n); if (!c) return menu();
  const titre = DOCS[id] || (driveId(c.cours) === id ? (c.coursNom || 'Cours élève') : ((c.fiches || []).find(f => driveId(f[1]) === id) || [])[0]) || 'Document';
  document.title = `${titre} – Chapitre ${n}`;
  $('#app').innerHTML = `${fil([['Accueil', '#/'], [`Chapitre ${n}`, `#/ch/${n}`], [titre]])}
    <div class="doc-bar"><h1>${titre}</h1>
      <a class="btn" href="https://drive.google.com/uc?export=download&id=${id}">${ICO.imprimer} Télécharger pour imprimer</a></div>
    <div class="doc-view"><iframe src="https://drive.google.com/file/d/${id}/preview" title="${titre}" allow="autoplay"></iframe><div class="doc-cache" aria-hidden="true"></div></div>
    <p><a href="#/ch/${n}">← Retour au chapitre ${n}</a></p>`;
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
  requestAnimationFrame(() => Carte.liens());
}
function licence() {
  document.title = 'Licence et droits d’auteur';
  $('#app').innerHTML = `${fil([['Accueil', '#/'], ['Licence']])}<h1>Licence et droits d’auteur</h1>
    <p>Les cours, fiches, exercices, cartes mentales et révisions de ce site ont été créés par M. C., professeur de mathématiques au collège Jean Moulin, pour ses élèves de 6<sup>e</sup>.</p>
    <p>Ils sont diffusés sous licence <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/deed.fr" target="_blank" rel="noopener license">Creative Commons Attribution – Pas d’utilisation commerciale – Pas de modification 4.0 International (CC BY-NC-ND 4.0)</a>.</p>
    <h2>Ce qui est autorisé</h2><ul class="liens"><li>Consulter, télécharger, imprimer et partager les documents, par exemple avec un camarade ou en classe.</li></ul>
    <h2>À condition de</h2><ul class="liens"><li><b>citer l’auteur</b> (« M. C., collège Jean Moulin ») et la licence ;</li><li><b>ne pas en faire un usage commercial</b> (vente, site payant…) ;</li><li><b>ne pas diffuser de version modifiée</b>.</li></ul>
    <p class="note">Pour toute autre utilisation, demander l’autorisation à l’auteur par l’intermédiaire du collège.</p>`;
}
// un lien vers la page déjà affichée (même adresse) doit quand même la recharger
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash && !e.ctrlKey && !e.metaKey) { e.preventDefault(); route(); } });
function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/');
  const ph = h[0] === 'hibou' || h[2] === 'hibou' ? 'hibou' : h[2] === 'carte' ? 'cours' : ['exercices', 'quiz'].includes(h[2]) ? 'eval' : '';
  document.body.dataset.p = ph;
  window.scrollTo(0, 0); const tp = document.getElementById('tip'); if (tp) tp.style.display = 'none';
  if (typeof Tables !== 'undefined') Tables.stop();
  if (h[0] === 'tables') return Tables.page();
  if (h[0] === 'licence') return licence();
  if (h[0] === 'hibou') return Hibou.page(null);
  if (h[0] === 'ch' && h[1]) { const n = +h[1]; if (h[2] === 'doc' && h[3]) return doc(n, h[3]); if (h[2] === 'hibou') return Hibou.page(n); const v = { quiz, carte, exercices }[h[2]]; return v ? v(n) : chapitre(n); }
  menu();
}
window.addEventListener('hashchange', route);
window.addEventListener('resize', () => Carte.liens());
window.addEventListener('beforeprint', () => setTimeout(() => Carte.liens(), 0));
window.addEventListener('DOMContentLoaded', () => {
  Carte.init(); route();
  Drive.charger().then(() => { if (!/quiz/.test(location.hash)) route(); });
});
