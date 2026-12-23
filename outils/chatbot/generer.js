// Génère chatbot.md (format ChatMD) à partir de contenu.js, des cartes mentales et des tâches complexes.
// Usage : node outils/chatbot/generer.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SITE = 'https://mchautard2-hash.github.io/maths-6e/';
const ctx = { window: {}, document: { addEventListener() {}, querySelector() { return null; } } }; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^const (\w+)\s*=/gm, 'var $1 ='), ctx, { filename: f });
['js/util.js', 'js/svg.js', 'js/poser.js', 'js/config.js', 'js/icones.js', 'js/carte.js'].forEach(load);
vm.runInContext('var CARTES = {};', ctx);
for (let n = 1; n <= 8; n++) load(`js/cartes/ch${n}.js`);
load('js/taches.js'); load('outils/chatbot/contenu.js');
const { HIBOU, CARTES, TACHES, CHAPITRES } = ctx;

const md = s => String(s).replace(/<b>(.*?)<\/b>/g, '**$1**').replace(/<i>(.*?)<\/i>/g, '*$1*').replace(/<sup>(.*?)<\/sup>/g, '$1').replace(/<br>/g, '\n')
  .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, k, t) => t || k);
const txt = s => md(s).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const lignes = s => s.split('\n').join('  \n');           // retours à la ligne Markdown
const fr = x => String(Math.round(x * 1e6) / 1e6).replace('.', ',').replace(/^(\d+)/, m => m.replace(/\B(?=(\d{3})+$)/g, ' '));
const fig = f => f ? `\n<div class="fig">${f}</div>\n` : '';
const titreCh = n => CHAPITRES.find(c => c.n === n).titre;
const esc = t => String(t).replace(/\[/g, '&#91;').replace(/\]/g, '&#93;');
const btn = (L, alea = false) => L.map(([t, cible], i) => `${i + 1}${alea ? ')' : '.'} [${esc(t)}](${cible})`).join('\n') + '\n';
const rep = (id, corps, motsCles = []) => `\n## ${id}\n${motsCles.map(m => `- ${m}`).join('\n')}${motsCles.length ? '\n' : ''}\n${corps.trim()}\n`;
const MENU = ['🏠 Menu', 'Menu principal'];

let o = `---
avatar: ${SITE}img/hibou.svg
favicon: ${SITE}img/hibou.svg
typewriter: false
maths: true
obfuscate: true
variablesDynamiques: true
gestionGrosMots: true
darkmode: false
messageParDéfaut:
  - "Hmm… 🤔 Je n’ai pas compris. Je ne connais que les maths de 6e ! Essaie un mot du cours (*multiple*, *arrondir*, *corde*…) ou retourne au [🏠 menu](#Menu principal)."
  - "Oups, je n’ai pas trouvé 🦉. Écris un mot du cours, comme *quotient* ou *demi-droite*, ou va au [🏠 menu](#Menu principal)."
  - "Je suis un hibou des **mathématiques** : je ne sais parler que de maths ! Essaie *diamètre*, *diviseur*… ou retourne au [🏠 menu](#Menu principal)."
footer: 'Le hibou des maths · Collège Jean Moulin · M. C. · CC BY-NC-ND 4.0'
synonymes:
  - multiplication, multiplier, fois, produit
  - division, diviser, partager, quotient
  - addition, additionner, ajouter, somme
  - soustraction, soustraire, enlever, différence
  - perpendiculaire, perpendiculaires, angle droit
  - parallèle, parallèles
  - décimal, décimaux, virgule
style: |
  @font-face{font-family:"Comic Relief";src:url("${SITE}fonts/ComicRelief-Regular.ttf")}
  @font-face{font-family:"Comic Relief";font-weight:700;src:url("${SITE}fonts/ComicRelief-Bold.ttf")}
  body,#chatmd,#chatmd *{font-family:"Comic Relief","Comic Sans MS",system-ui,sans-serif}
  body{background:#fbf7ef}
  h1{color:#1f4e8c;font-size:1.5em}
  #chat,.chat{background:#fffdf8 !important;border:2px solid #e3d7c1;border-radius:16px}
  .bot-message{font-size:1.05em;line-height:1.5;color:#1b2233}
  .user-message{background:#1f4e8c !important;color:#fff !important;border-radius:16px 16px 4px 16px}
  .messageOptions a,.messageOptions button{display:inline-block;margin:4px 6px 4px 0;padding:8px 14px;border:2px solid #1f4e8c;border-radius:999px;background:#fff;color:#1f4e8c;font-weight:700;text-decoration:none;font-size:1em}
  .messageOptions a:hover,.messageOptions button:hover{background:#1f4e8c;color:#fff}
  .messageOptions li{list-style:none}
  .fig{margin:8px 0;display:flex;flex-wrap:wrap;gap:14px;align-items:center}
  .fig svg{background:#fff;max-width:100%;height:auto}
  h3{color:#1f4e8c;margin:.2em 0 .4em;font-size:1.15em}
  table.tab{border-collapse:collapse;margin:6px 0;font-size:.95em}
  table.tab th,table.tab td{border:1px solid #888;padding:3px 7px;text-align:center}
  table.tab th{background:#eef3fa}
  table.tab tr.ch td{font-weight:700;color:#1f4e8c;font-size:1.15em}
  table.tab .v{border-left:none;border-right:none;padding:0 1px;font-weight:700}
  table.pose{border-collapse:collapse;margin:8px 0;font-size:17px}
  table.pose td{width:22px;height:24px;border:1px solid #d2d2d2;text-align:center;position:relative;padding:0;color:#1f4e8c;font-weight:700}
  table.pose td.ru{border-bottom:2px solid #1b2233}
  table.pose td.pl{border-left:2px solid #1b2233}
  table.pose .vg{position:absolute;z-index:3;right:-3px;bottom:-4px;font-weight:700;color:#1f4e8c}
  table.pose sup.ret{color:#1a8a3a;font-size:10px;position:absolute}
  table.pose sup.top{right:2px;top:1px}
  table.pose sup.gauche{left:1px;top:3px}
  table.pose sup.mil{left:0;right:0;top:4px;font-size:12px}
  .leg{font-size:18px;font-weight:700;margin:6px 0 2px}
  .leg ruby{ruby-position:under;margin:0 2px}
  .leg rt{font-size:11px;font-weight:400;color:#555}
  .score{display:inline-block;background:#fff3c4;border:2px solid #e8a33a;border-radius:10px;padding:2px 10px;font-weight:700}
---
# Le hibou des maths 🦉

<section class="unique">
Salut ! Je suis **Hibou**, ton compagnon de maths en 6e.

Je ne donne pas les réponses toutes faites : je t’explique avec des exemples, puis je te pose une question pour vérifier que tu as compris. Si tu te trompes, je t’explique **pourquoi**. 😉

Tu peux cliquer sur les boutons ou m’écrire un mot du cours (par exemple : *diamètre*, *arrondir*, *quotient*).
</section>

Qu’est-ce qu’on fait ?

${btn([['📘 Comprendre une leçon', 'Comprendre'], ['🎯 M’entraîner avec un score', 'Entraînement'], ['🧩 Relever un défi', 'Défis'], ['🕵️ Mener une enquête', 'Enquêtes'], ['🔎 Chercher un mot du cours', 'Lexique']])}`;

o += rep('Menu principal', `Qu’est-ce qu’on fait maintenant ?\n\n${btn([['📘 Comprendre une leçon', 'Comprendre'], ['🎯 M’entraîner avec un score', 'Entraînement'], ['🧩 Relever un défi', 'Défis'], ['🕵️ Mener une enquête', 'Enquêtes'], ['🔎 Chercher un mot du cours', 'Lexique']])}`, ['menu', 'accueil', 'bonjour', 'salut', 'aide']);
o += rep('Pas compris', `Hmm… 🤔 Je n’ai pas trouvé de réponse à ça. Je suis un hibou des **mathématiques** : je ne connais que les leçons de 6e.\n\nEssaie un mot du cours (*multiple*, *demi-droite*, *arrondir*, *corde*…) ou choisis :\n\n${btn([['📘 Comprendre une leçon', 'Comprendre'], ['🔎 Chercher un mot du cours', 'Lexique'], MENU])}`);

o += rep('Hors sujet', `🦉 Ça a l’air chouette, mais moi je suis un hibou des **mathématiques** : je ne sais parler que de maths !\n\nOn s’y remet ?\n\n${btn([['📘 Comprendre une leçon', 'Comprendre'], ['🧩 Relever un défi', 'Défis'], MENU])}`, ['fortnite', 'minecraft', 'roblox', 'jeu vidéo', 'jeux vidéo', 'youtube', 'tiktok', 'football', 'foot', 'musique', 'chanson', 'film', 'série', 'dessin animé', 'manga', 'pokémon', 'météo', 'blague', 'tu aimes', 'qui es-tu', 'ton âge', 'quel âge', 'ta couleur préférée', 'histoire', 'anglais', 'français', 'géographie', 'sciences']);
const chs = HIBOU.map(h => h.n);
const nomCh = h => `${h.emoji} Chapitre ${h.n} : ${titreCh(h.n)}`;
o += rep('Comprendre', `### 📘 Comprendre une leçon\nChoisis ton chapitre :\n\n${btn(HIBOU.map(h => [nomCh(h), `Chapitre ${h.n}`]).concat([MENU]))}`, ['comprendre', 'leçon', 'cours', 'expliquer', 'explique', 'je comprends pas']);
o += rep('Entraînement', `### 🎯 M’entraîner\nJe te pose une question sur chaque notion du chapitre et je compte tes points. À la fin, je te donne ton score et des conseils.\n\nQuel chapitre ?\n\n${btn(HIBOU.map(h => [nomCh(h), `Entraînement ${h.n}`]).concat([MENU]))}`, ['entraîner', 'entraînement', 'exercice', 'exercices', 'quiz', 'réviser', 'question']);
o += rep('Défis', `### 🧩 Les défis\nDes énigmes pour faire chauffer tes neurones ! Prends ton brouillon. Tu peux demander un indice.\n\n${btn(HIBOU.map(h => [`${h.emoji} ${h.defi.titre} (chapitre ${h.n})`, `Défi ${h.n}`]).concat([MENU]))}`, ['défi', 'défis', 'énigme', 'difficile', 'casse-tête']);

for (const h of HIBOU) {
  const n = h.n, N = h.notions;
  o += rep(`Chapitre ${n}`, `### ${nomCh(h)}\nQuelle notion veux-tu comprendre ?\n\n${btn(N.map((x, k) => [x.titre, `n${n}-${k + 1}`]).concat([[`🎯 Je teste tout le chapitre ${n}`, `Entraînement ${n}`], ['📚 Autre chapitre', 'Comprendre']]))}`, [`chapitre ${n}`, titreCh(n).toLowerCase()]);
  N.forEach((x, k) => {
    const id = `n${n}-${k + 1}`, suiv = k + 1 < N.length ? [[`➡️ Notion suivante : ${N[k + 1].titre}`, `n${n}-${k + 2}`]] : [[`🎯 Je teste tout le chapitre ${n}`, `Entraînement ${n}`]];
    o += rep(id, `### ${h.emoji} ${x.titre}\n${lignes(x.simple)}\n${fig(x.fig)}\n:::info Exemple\n${lignes(x.exemple)}\n:::\n\n:::warning Le piège\n${lignes(x.piege)}\n:::\n\n${btn([['✅ J’ai compris : teste-moi !', `${id} question`], ['🤔 Explique-moi autrement', `${id} autrement`], [`📚 Les autres notions du chapitre ${n}`, `Chapitre ${n}`]])}`, x.motsCles);
    o += rep(`${id} autrement`, `### 🤔 Autrement dit…\n${lignes(x.autre)}\n\n${btn([['✅ Teste-moi !', `${id} question`], ['↩️ Revoir l’explication', id], [`📚 Chapitre ${n}`, `Chapitre ${n}`]])}`);
    const Q = x.q, choix = [[Q.ok[0], `${id} q-ok`]].concat(Q.ko.map((c, j) => [c[0], `${id} q-${j + 1}`]));
    o += rep(`${id} question`, `### ❓ À toi de jouer !\n${lignes(Q.e)}\n${x.qfig ? fig(x.fig) : ''}\n${btn(choix, true)}`);
    o += rep(`${id} q-ok`, `### ✅ Bravo, c’est juste !\n${lignes(Q.ok[1])}\n\n${btn(suiv.concat([[`📚 Chapitre ${n}`, `Chapitre ${n}`], MENU]))}`);
    Q.ko.forEach((c, j) => o += rep(`${id} q-${j + 1}`, `### ❌ Pas tout à fait…\nTu as répondu **${c[0]}**.\n\n${lignes(c[1])}\n\n${btn([['🔁 Je réessaie', `${id} question`], ['↩️ Revoir l’explication', id], ['🤔 Explique-moi autrement', `${id} autrement`]])}`));
  });
  // entraînement avec score
  o += rep(`Entraînement ${n}`, `### 🎯 Entraînement : chapitre ${n}\n${titreCh(n)}\n\n${N.length} questions, une par notion. Un point par bonne réponse au premier essai. Prends ton brouillon !\n\n\`@score = 0\`\n\n${btn([['🚀 C’est parti !', `e${n}-1`], [`📘 Revoir le cours d’abord`, `Chapitre ${n}`]])}`);
  N.forEach((x, k) => {
    const id = `e${n}-${k + 1}`, suite = k + 1 < N.length ? [`➡️ Question ${k + 2}`, `e${n}-${k + 2}`] : ['🏁 Voir mon score', `e${n} bilan`];
    const Q = x.q, choix = [[Q.ok[0], `${id} ok`]].concat(Q.ko.map((c, j) => [c[0], `${id} ko${j + 1}`]));
    o += rep(id, `### Question ${k + 1} / ${N.length} · ${x.titre}\n${lignes(Q.e)}\n\n${btn(choix, true)}`);
    o += rep(`${id} ok`, `\`@score = calc(@score+1)\`\n### ✅ Juste !\n${lignes(Q.ok[1])}\n\n<span class="score">Score : \`@score\` / ${k + 1}</span>\n\n${btn([suite])}`);
    Q.ko.forEach((c, j) => o += rep(`${id} ko${j + 1}`, `### ❌ Ce n’est pas ça.\nTu as répondu **${c[0]}**. La bonne réponse était **${Q.ok[0]}**.\n\n${lignes(c[1])}\n\n<span class="score">Score : \`@score\` / ${k + 1}</span>\n\n${btn([suite, ['📘 Revoir cette notion', `n${n}-${k + 1}`]])}`));
  });
  const T = N.length;
  o += rep(`e${n} bilan`, `### 🏁 Résultat : <span class="score">\`@score\` / ${T}</span>\n\n\`if @score==${T}\`\n🏆 **Parfait !** Tu maîtrises le chapitre ${n}. Essaie le défi pour aller plus loin !\n\`endif\`\n\n\`if @score>=${Math.ceil(T / 2)} && @score<${T}\`\n👍 **Bien joué !** Revois les notions où tu t’es trompé, puis recommence pour faire un sans-faute.\n\`endif\`\n\n\`if @score<${Math.ceil(T / 2)}\`\n💪 **Courage !** Reprends les notions une par une avec mes explications, puis refais l’entraînement : tu vas progresser.\n\`endif\`\n\n${btn([['🔁 Recommencer', `Entraînement ${n}`], [`📘 Revoir les notions`, `Chapitre ${n}`], [`🧩 Le défi du chapitre ${n}`, `Défi ${n}`], ['📝 Plus d’exercices sur le site', `link:${SITE}#/ch/${n}`], MENU])}`);
  // défi
  const D = h.defi, cD = [[D.ok[0], `Défi ${n} ok`]].concat(D.ko.map((c, j) => [c[0], `Défi ${n} ko${j + 1}`]));
  o += rep(`Défi ${n}`, `### 🧩 Défi : ${D.titre}\n${lignes(D.e)}\n\n${btn(cD, true)}${cD.length + 1}. [💡 Un indice, s’il te plaît](Défi ${n} indice)\n`);
  o += rep(`Défi ${n} indice`, `### 💡 Indice\n${lignes(D.indice)}\n\n${btn([['🧩 Je reprends le défi', `Défi ${n}`]])}`);
  o += rep(`Défi ${n} ok`, `### 🏆 Défi réussi !\n${lignes(D.ok[1])}\n\n${btn([['🧩 Un autre défi', 'Défis'], MENU])}`);
  D.ko.forEach((c, j) => o += rep(`Défi ${n} ko${j + 1}`, `### 🤔 Pas encore…\nTu as répondu **${c[0]}**. ${lignes(c[1])}\n\n${btn([['🔁 Je réessaie', `Défi ${n}`], ['💡 Un indice', `Défi ${n} indice`]])}`));
}

// enquêtes (tâches complexes) : étapes à choix, avec indice en cas d’erreur et solution rédigée à la fin
const faux = r => { const S = new Set(), c = Number.isInteger(r) ? [r + 1, r > 1 ? r - 1 : r + 2, r * 10] : [Math.round(r * 10 * 1e6) / 1e6, Math.round(r / 10 * 1e6) / 1e6, Math.round((r + 1) * 1e6) / 1e6]; for (const x of c) { if (x !== r && x > 0) S.add(x); if (S.size === 2) break; } return [...S]; };
o += rep('Enquêtes', `### 🕵️ Les enquêtes\nUne situation de la vie réelle, résolue étape par étape. À chaque étape, choisis la bonne réponse : je t’aide si tu te trompes. À la fin, tu auras la solution complète rédigée.\n\n${btn(TACHES.map((T, i) => [`🕵️ ${T.titre}`, `Enquête ${i + 1}`]).concat([MENU]))}`, ['enquête', 'tâche complexe', 'problème', 'situation']);
TACHES.forEach((T, i) => {
  const E = `Enquête ${i + 1}`;
  o += rep(E, `### 🕵️ ${T.titre}\n${md(T.intro)}\n\nOn résout ça en ${T.etapes.length} étapes. Prends ton brouillon !\n\n${btn([['🔍 Étape 1', `${E} étape 1`], ['↩️ Autre enquête', 'Enquêtes']])}`);
  T.etapes.forEach((e, k) => {
    const id = `${E} étape ${k + 1}`, u = e.unite ? ' ' + e.unite : '';
    const suite = k + 1 < T.etapes.length ? [`➡️ Étape ${k + 2}`, `${E} étape ${k + 2}`] : ['🏆 Voir la solution complète', `${E} fin`];
    o += rep(id, `### 🔍 Étape ${k + 1} / ${T.etapes.length}\n${md(e.q)}\n\n${btn([[fr(e.r) + u, `${id} ok`]].concat(faux(e.r).map(w => [fr(w) + u, `${id} indice`])), true)}`);
    o += rep(`${id} ok`, `### ✅ Exact !\n${md(e.expl)}\n\n${btn([suite])}`);
    o += rep(`${id} indice`, `### 🤔 Pas tout à fait…\n💡 ${md(e.indice)}\n\n${btn([['🔁 Je réessaie', id]])}`);
  });
  o += rep(`${E} fin`, `### 🏆 Enquête résolue !\nVoici la solution complète, comme on la rédige :\n\n${T.etapes.map((e, k) => `${k + 1}) ${md(e.q)}  \n→ ${md(e.expl)}`).join('\n\n')}\n\n**${md(T.fin)}**\n\n${btn([['🕵️ Une autre enquête', 'Enquêtes'], MENU])}`);
});

// lexique : les mots clés des cartes mentales
o += rep('Lexique', `### 🔎 Chercher un mot du cours\nÉcris simplement le mot dans la zone de texte en bas (par exemple *hypoténuse* ou *dividende*), ou choisis un chapitre :\n\n${btn(HIBOU.map(h => [nomCh(h), `Lexique ${h.n}`]).concat([MENU]))}`, ['lexique', 'vocabulaire', 'mot', 'définition', 'dictionnaire']);
const vus = new Set(), sid = s => txt(s).replace(/[\[\]()]/g, '').replace(/\s+/g, ' ').trim();
for (const h of HIBOU) {
  const G = CARTES[h.n].glossaire;
  o += rep(`Lexique ${h.n}`, `### 🔎 Les mots du chapitre ${h.n}\n\n${btn(G.map(e => [txt(e.mot), `Mot ${sid(e.mot)}`]).concat([['↩️ Autre chapitre', 'Lexique']]))}`);
  for (const e of G) {
    const t = sid(e.mot); if (vus.has(t)) continue; vus.add(t);
    const base = t.toLowerCase().replace(/…/g, '').trim();
    o += rep(`Mot ${t}`, `### 🔎 ${txt(e.mot)}\n${txt(e.def)}\n${fig(e.fig)}\n*Chapitre ${h.n} : ${titreCh(h.n)}*\n\n${btn([[`📘 Comprendre le chapitre ${h.n}`, `Chapitre ${h.n}`], [`🔎 Les autres mots du chapitre ${h.n}`, `Lexique ${h.n}`], MENU])}`, base.length > 2 ? [base] : []);
  }
}

// contrôles : chaque cible de bouton doit exister
const ids = new Set([...o.matchAll(/^## (.+)$/gm)].map(m => m[1].trim()));
const cibles = [...o.matchAll(/^\d+[.)] \[[^\]]*\]\(([^)]*)\)/gm)].map(m => m[1]).filter(c => c && !c.startsWith('link:'));
const manquantes = [...new Set(cibles.filter(c => !ids.has(c)))];
if (manquantes.length) { console.error('Cibles manquantes :', manquantes); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'chatbot.md'), o);
console.log('chatbot.md :', o.length, 'caractères,', ids.size, 'réponses');
