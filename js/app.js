// ===== Navigation (menu principal ↔ chapitre ↔ révision) =====
const $ = s => document.querySelector(s);
const THEMES = { nombres: ['Nombres et calculs', '🔢'], geo: ['Espace et géométrie', '📐'], grandeurs: ['Grandeurs et mesures', '📏'], donnees: ['Données et hasard', '🎲'] };
const dispo = c => !!c.cours;
function menu() {
  document.title = 'Maths 6e – M. Chautard';
  $('#app').innerHTML = `
    <section class="hero"><h1>Maths 6<sup>e</sup></h1><p>Choisis un chapitre pour retrouver ton cours, son corrigé, des fiches d'exercices et une révision interactive qui s'adapte à toi.</p></section>
    <div class="grid">${CHAPITRES.map(c => `
      <a class="card ${dispo(c) ? '' : 'off'}" href="#/ch/${c.n}">
        <span class="num">${c.n}</span>
        <span class="tt">${c.titre}</span>
        <span class="th">${THEMES[c.theme][1]} ${THEMES[c.theme][0]}</span>
        ${dispo(c) ? '' : '<span class="soon">Pas encore disponible</span>'}
      </a>`).join('')}</div>`;
}
function back() { return `<a class="back" href="#/">← Menu principal</a>`; }
function chapitre(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c) return menu();
  document.title = `Chapitre ${n} – ${c.titre}`;
  if (!dispo(c)) { $('#app').innerHTML = `${back()}<div class="chap"><h1><span class="num">${n}</span> ${c.titre}</h1><p class="soonbig">Pas encore disponible</p></div>`; return; }
  const doc = (href, label, sub, icon, ext = true) => href ? `<a class="doc" href="${href}" ${ext ? 'target="_blank" rel="noopener"' : ''}><span class="ic">${icon}</span><span><b>${label}</b><br><span class="small">${sub}</span></span></a>` : '';
  $('#app').innerHTML = `${back()}
    <div class="chap"><h1><span class="num">${n}</span> ${c.titre}</h1>
    <h2>📘 Le cours</h2><div class="docs">
      ${doc(c.cours, c.coursNom || 'Cours élève', 'À compléter en classe – s’ouvre dans Google Drive', '📄')}
      ${doc(c.corrige, 'Cours corrigé', 'PDF à imprimer – les réponses sont en bleu', '✅')}
    </div>
    ${(c.fiches && c.fiches.length) ? `<h2>✏️ Exercices du chapitre</h2><div class="docs">${c.fiches.map(f => doc(f[1], f[0], 'S’ouvre dans Google Drive', '📝')).join('')}</div>` : ''}
    <h2>🎯 Révision interactive</h2>
    <div class="quizbox"><p>Environ <b>24 questions</b> (40 minutes au maximum), corrigées une par une. La difficulté (★ à ★★★) s'adapte à tes réponses : en cas d'erreur, une explication s'affiche et une autre question sur la même notion revient un peu plus tard. Un bilan par compétence est donné à la fin.</p>
    <a class="btn big" href="#/ch/${n}/quiz">Commencer la révision</a></div>
    <h2>🖨️ Fiche d'exercices supplémentaire</h2><div class="docs">
      ${doc(c.supp, 'Fiche d’exercices', 'PDF à imprimer', '📝')}
      ${doc(c.suppCorr, 'Corrigé de la fiche', 'PDF – à consulter après avoir cherché !', '✅')}
    </div></div>`;
}
function quiz(n) {
  const c = CHAPITRES.find(x => x.n === n); if (!c || !dispo(c) || !BANKS[n]) return chapitre(n);
  $('#app').innerHTML = `<a class="back" href="#/ch/${n}">← Chapitre ${n}</a> <a class="back" href="#/">Menu principal</a><h1 class="qt">Révision – ${c.titre}</h1><div id="quiz"></div>`;
  Quiz.start(c, $('#quiz'));
}
function route() {
  const h = location.hash.replace(/^#\/?/, '').split('/');
  window.scrollTo(0, 0);
  if (h[0] === 'ch' && h[1]) { const n = +h[1]; return h[2] === 'quiz' ? quiz(n) : chapitre(n); }
  menu();
}
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route);
