// Surprises mathématiques cachées dans le décor (fichier identique sur les sites de 6e et de 5e).
// Rien n'est envoyé : les surprises trouvées restent sur l'appareil. Pas de surprise pendant les entraînements notés.
const Secrets = (() => {
  const N = window.HIBOU_NIVEAU === 6 ? 6 : 5, CLE = `secrets${N}e`;
  const fr = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
  // id, titre, question, réponse, zone du décor + position (centre x, y, largeur, hauteur), position dans la frise (téléphone et tablette)
  const L = N === 6 ? [
    ['ruche', '🐝 Les alvéoles', 'Avec des triangles équilatéraux, des carrés ou des hexagones réguliers identiques, on peut recouvrir une surface sans trou. Pourquoi les abeilles font-elles des hexagones ?', 'Pour enfermer la <b>même aire</b>, c’est l’hexagone qui a le <b>plus petit périmètre</b> des trois : il faut donc moins de cire.', 'g', [95, 242, 130, 95]],
    ['papillon', '🦋 Le papillon', 'Le trait rouge est l’axe de symétrie du papillon. Et un carré, combien a-t-il d’axes de symétrie ?', '<b>4 axes</b> : ses 2 diagonales et les 2 droites qui passent par les milieux des côtés opposés.', 'g', [325, 262, 120, 130], [125, 40, 74, 74]],
    ['maison', '🏠 La maison', 'Cherche dans la maison un triangle, un carré, un rectangle et un cercle.', 'Le toit est un <b>triangle</b>, le mur est un <b>carré</b>, la porte est un <b>rectangle</b> et la fenêtre du toit est un <b>cercle</b>.', 'g', [200, 450, 130, 190], [54, 100, 76, 108]],
    ['cloture', '🚧 Les piquets', 'On plante un piquet tous les mètres le long d’une clôture de 10 m, avec un piquet à chaque bout. Combien faut-il de piquets ?', '<b>11 piquets</b>, et pas 10 ! Il y a 10 intervalles de 1 m, mais il faut aussi compter le piquet du départ, celui du zéro.', 'g', [205, 597, 380, 54], [205, 165, 180, 40]],
    ['avion', '✈️ La banderole', '1 km = 1 000 m. Combien y a-t-il de millimètres dans 1 km ?', '<b>1 000 000 mm</b>, un million ! 1 m = 1 000 mm, donc 1 km = 1 000 × 1 000 mm.', 'd', [190, 238, 350, 80], [290, 36, 215, 56]],
    ['escargot', '🐌 La spirale', '1 ; 1 ; 2 ; 3 ; 5 ; 8 ; … Quel est le nombre suivant ?', '<b>13</b>. Chaque nombre est la somme des deux précédents : 5 + 8 = 13. C’est la suite de Fibonacci. On la retrouve dans les spirales des pommes de pin.', 'd', [110, 580, 120, 80]],
    ['cubes', '🧊 Les cubes', 'Combien faut-il de petits cubes identiques, au minimum, pour construire un cube plus grand ?', '<b>8 cubes</b> : 2 en longueur, 2 en largeur et 2 en hauteur. 2 × 2 × 2 = 8.', 'd', [363, 592, 100, 86], [365, 150, 64, 58]],
    ['soleil', '☀️ La lumière du Soleil', 'Le Soleil est à environ 150 000 000 km. La lumière parcourt environ 300 000 km par seconde. Combien de temps met-elle pour arriver ?', 'Environ 150 000 000 ÷ 300 000 = 500 secondes. Et 500 = 8 × 60 + 20 : cela fait <b>8 minutes et 20 secondes</b>.', 'cg', [90, 90, 170, 170]],
    ['cerf', '🪁 Le cerf-volant', 'Observe les deux baguettes blanches du cerf-volant. Quel angle forment-elles ?', 'Un <b>angle droit</b> : les diagonales d’un cerf-volant sont toujours <b>perpendiculaires</b>.', 'cg', [255, 245, 120, 170]],
    ['ballon', '🎈 Le palindrome', '11 × 11 = 121. À ton avis, combien font 111 × 111 ?', '<b>12 321</b>. Ce nombre se lit pareil dans les deux sens. Et 1 111 × 1 111 = 1 234 321 !', 'cd', [220, 215, 180, 300]],
  ] : [
    ['satellite', '🛰️ La somme sans fin', `${fr(1, 2)} + ${fr(1, 4)} = ${fr(3, 4)}. On continue avec + ${fr(1, 8)}, puis + ${fr(1, 16)}, et ainsi de suite. Finit-on par dépasser 1 ?`, `<b>Non, jamais.</b> On obtient ${fr(3, 4)}, puis ${fr(7, 8)}, puis ${fr(15, 16)}… Il manque toujours la dernière fraction ajoutée pour arriver à 1.`, 'g', [130, 235, 220, 90], [73, 25, 112, 48]],
    ['observatoire', '🔭 Mesurer la Terre', 'Il y a plus de 2 200 ans, Ératosthène a trouvé que deux villes d’Égypte, à environ 800 km l’une de l’autre, étaient séparées par un angle de 7,2° au centre de la Terre. Quel est le tour de la Terre ?', '360 ÷ 7,2 = 50, donc le tour complet mesure 50 fois plus : 50 × 800 = <b>40 000 km</b> environ. C’est presque la vraie valeur !', 'g', [215, 435, 170, 200], [47, 112, 85, 100]],
    ['tente', '⛺ Les trois angles', 'Découpe un triangle en papier, déchire ses trois coins et place-les côte à côte. Qu’obtient-on ?', 'Un <b>angle plat</b> ! La somme des angles d’un triangle vaut toujours <b>180°</b>, quelle que soit sa forme.', 'g', [330, 572, 120, 100], [282, 138, 74, 62]],
    ['mat', '🌡️ La grande somme', 'Additionne tous les nombres entiers de −100 à +100. Combien trouves-tu ?', '<b>0</b>. Chaque nombre se regroupe avec son opposé : (−100) + 100 = 0, (−99) + 99 = 0… et il reste 0.', 'd', [94, 422, 70, 340]],
    ['fusee', '🚀 Le compte à rebours', 'Le compte à rebours commence à −10 s. Combien de secondes se sont écoulées quand l’horloge affiche +5 s ?', '<b>15 secondes</b> : 10 s pour aller de −10 à 0, puis 5 s. On calcule 5 − (−10) = 5 + 10 = 15.', 'd', [235, 420, 130, 300], [222, 85, 66, 150]],
    ['premiers', '🪐 Les planètes premières', '2 ; 3 ; 5 et 7 sont des nombres premiers. Pourquoi 2 est-il le seul nombre premier pair ?', 'Tous les autres nombres pairs sont <b>divisibles par 2</b> : ils ont donc plus de deux diviseurs. Et Euclide a démontré qu’il existe une <b>infinité</b> de nombres premiers.', 'd', [348, 270, 130, 190], [374, 50, 80, 96]],
    ['lune', '🌕 Le froid de la Lune', 'Sur la Lune, il fait environ +120 °C au soleil et −130 °C la nuit. Quel est l’écart entre ces deux températures ?', '120 − (−130) = 120 + 130 = <b>250 °C</b> environ !', 'cg', [110, 100, 130, 130]],
    ['ovni', '🛸 Des carrés de tête', '5² = 25. Sais-tu calculer 35² de tête ?', '<b>1 225</b>. Quand un nombre finit par 5, multiplie le chiffre des dizaines par le suivant : 3 × 4 = 12, puis écris 25 derrière. Essaie avec 45² : 4 × 5 = 20, donc 2 025.', 'cg', [300, 135, 135, 130]],
    ['pi', '☄️ Le nombre π', 'Une roue a un diamètre de 1 m. Quelle distance parcourt-elle en un tour ?', 'Environ 3,14 m : exactement <b>π mètres</b>. L’écriture décimale de π ne s’arrête jamais, et aucun groupe de chiffres ne s’y répète sans fin.', 'cd', [110, 105, 110, 110]],
    ['para', '✨ La constellation', 'Fais faire un demi-tour à cette constellation autour du point O. Que se passe-t-il ?', 'Elle <b>se superpose à elle-même</b> : c’est un parallélogramme et O est son <b>centre de symétrie</b>.', 'cd', [210, 355, 230, 160]],
  ];
  const BONUS = N === 6
    ? ['🏆 Le secret final', 'On raconte que Gauss, encore enfant, a trouvé très vite 1 + 2 + 3 + … + 100. Comment faire ?', 'On regroupe : 1 + 100 = 101, 2 + 99 = 101, 3 + 98 = 101… Il y a 50 paires : 50 × 101 = <b>5 050</b>.']
    : ['🏆 Le secret final', '1 + 3 = 4 ; 1 + 3 + 5 = 9 ; 1 + 3 + 5 + 7 = 16. Combien font tous les impairs de 1 à 99 ?', 'On trouve toujours le carré du nombre de termes : 2², 3², 4²… De 1 à 99, il y a 50 nombres impairs : 50² = <b>2 500</b>.'];
  const Z = { g: [420, 640], d: [420, 640], cg: [420, 500], cd: [420, 500], f: [420, 190] };
  const lire = () => { try { const t = JSON.parse(localStorage.getItem(CLE) || '[]'); return Array.isArray(t) ? t : []; } catch (e) { return []; } };
  const ecrire = t => { try { localStorage.setItem(CLE, JSON.stringify(t)); } catch (e) {} };
  let couche, bulle, retour;
  const bouton = (s, z, p) => { const [W, H] = Z[z], [x, y, w, h] = p;
    return `<button type="button" class="oeuf" data-s="${s[0]}" aria-label="Surprise du décor : ${s[1].replace(/^\S+ /, '')}" style="left:${100 * x / W}%;top:${100 * y / H}%;width:${100 * w / W}%;height:${100 * h / H}%"></button>`; };
  const visibles = () => [...document.querySelectorAll('.oeuf')].filter(b => b.offsetWidth);
  function marquer() { const t = lire(); document.querySelectorAll('.oeuf').forEach(b => b.classList.toggle('vu', t.includes(b.dataset.s))); }
  function fermer(rendre) { if (!bulle) return; bulle.remove(); bulle = null; if (rendre && retour && retour.isConnected) retour.focus({ preventScroll: true }); }
  function ouvrir(titre, question, reponse, id, b) {
    fermer(); retour = b || retour;
    bulle = document.createElement('div'); bulle.className = 'secret'; bulle.setAttribute('role', 'dialog'); bulle.setAttribute('aria-label', 'Surprise mathématique');
    bulle.innerHTML = `<button type="button" class="s-x" aria-label="Fermer">✕</button><h2>${titre}</h2><p>${question}</p><p class="s-act"><button type="button" class="btn s-voir">Voir la réponse</button></p>`;
    document.body.appendChild(bulle);
    const placer = () => { if (!b) return; const r = b.getBoundingClientRect();
      if (innerWidth <= 1100) { bulle.classList.toggle('haut', r.top + r.height / 2 > innerHeight / 2); return; } // jamais sur l'objet à observer
      const g = r.left < innerWidth / 2, c = bulle.getBoundingClientRect();
      bulle.style.left = `${g ? Math.max(12, Math.min(r.left, innerWidth - c.width - 12)) : Math.max(12, Math.min(r.right - c.width, innerWidth - c.width - 12))}px`; bulle.style.right = 'auto'; bulle.style.bottom = 'auto';
      bulle.style.top = `${Math.max(70, Math.min(r.top - c.height - 10 > 70 ? r.top - c.height - 10 : r.bottom + 10, innerHeight - c.height - 12))}px`; };
    placer();
    bulle.querySelector('.s-x').onclick = () => fermer(true);
    bulle.querySelector('.s-voir').onclick = () => {
      const t = lire(); if (id && !t.includes(id)) { t.push(id); ecrire(t); } marquer(); indice();
      const v = visibles(), n = v.filter(x => t.includes(x.dataset.s)).length, tout = v.length > 0 && n === v.length;
      bulle.querySelector('.s-act').outerHTML = `<p class="s-rep" tabindex="-1">${reponse}</p>${id ? `<p class="s-nb">🔎 ${n} surprise${n > 1 ? 's' : ''} sur ${v.length}${tout ? ' : bravo, tu as tout trouvé !' : ' dans ce décor'}</p>` : '<p class="s-nb">🏆 Bravo, explorateur ou exploratrice des maths !</p>'}${id && tout ? '<p><button type="button" class="btn s-bonus">Ouvrir le secret final</button></p>' : ''}`;
      const f = bulle.querySelector('.s-bonus'); if (f) f.onclick = () => ouvrir(...BONUS, null, b);
      placer(); bulle.querySelector('.s-rep').focus({ preventScroll: true });
    };
    bulle.querySelector('.s-voir').focus({ preventScroll: true });
  }
  // sur l'accueil, un seul objet pas encore trouvé scintille doucement : c'est l'indice
  function indice() {
    document.querySelectorAll('.oeuf.indice').forEach(b => b.classList.remove('indice'));
    if (document.body.dataset.vue !== 'accueil') return;
    const r = visibles().filter(b => !b.classList.contains('vu')); if (r.length) r[Math.floor(Math.random() * r.length)].classList.add('indice');
  }
  function maj() {
    fermer(); if (!couche) return;
    couche.hidden = /^#\/(automatismes|tables|prof)|\/quiz$/.test(location.hash); // on se concentre : pas de surprise
    const app = document.getElementById('app'), z = app.querySelector('.oeufs-frise');
    if (document.body.dataset.vue === 'accueil' && !z && app.querySelector('.hero')) app.insertAdjacentHTML('beforeend', `<div class="oeufs-frise">${L.filter(s => s[6]).map(s => bouton(s, 'f', s[6])).join('')}</div>`);
    marquer(); indice();
  }
  function init() {
    couche = document.createElement('div'); couche.className = 'oeufs';
    couche.innerHTML = ['cg', 'cd', 'g', 'd'].map(z => `<div class="oz oz-${z}">${L.filter(s => s[4] === z).map(s => bouton(s, z, s[5])).join('')}</div>`).join('');
    document.body.appendChild(couche);
    document.addEventListener('click', e => { const b = e.target.closest('.oeuf'); if (b) { const s = L.find(x => x[0] === b.dataset.s); return ouvrir(s[1], s[2], s[3], s[0], b); } if (bulle && e.target.isConnected && !e.target.closest('.secret')) fermer(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fermer(true); });
    let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(indice, 200); });
    maj();
  }
  return { init, maj };
})();
