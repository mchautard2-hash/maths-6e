// Chapitre 2 : Triangles (rappels et tracés)
(() => {
const { ri, pick, fr, qcm, num, shuffle, r } = U, A = s => `<span class="ang">${s}</span>`;
const cm = x => `${fr(r(x))} cm`, NOM = () => pick(['ABC', 'EFG', 'RST', 'KLM', 'DUO']);
const NAT = ['isocèle', 'équilatéral', 'rectangle', 'rectangle isocèle'];
const FIGS = [N => ({ n: `isocèle en ${N[2]}`, f: F5.tri(68, 68, N, { c: [0, 1, 1] }), x: `[${N[1]}${N[2]}] et [${N[2]}${N[0]}] ont le même codage : le sommet principal est ${N[2]}.` }), N => ({ n: 'équilatéral', f: F5.tri(60, 60, N, { c: [1, 1, 1] }), x: 'Les trois côtés portent le même codage.' }), N => ({ n: `rectangle en ${N[0]}`, f: F5.tri(90, 35, N, { droit: 0 }), x: `L’angle droit est codé au sommet ${N[0]}.` }), N => ({ n: `rectangle et isocèle en ${N[0]}`, f: F5.tri(90, 45, N, { droit: 0, c: [1, 0, 1] }), x: `Angle droit en ${N[0]}, et deux côtés de même longueur qui partent de ${N[0]}.` })];
const CAS = ['3 côtés', '2 côtés et l’angle compris', '1 côté et 2 angles adjacents'];
BANKS[2] = [
  { id: 'nature', nom: 'Reconnaître un triangle particulier', partie: 'Triangles particuliers',
    gen(l) {
      if (l === 1) return qcm(...pick([['Un triangle isocèle a…', 'au moins deux côtés de même longueur', ['un angle droit', 'trois côtés de longueurs différentes'], 'Isocèle : deux côtés de même longueur.'], ['Un triangle équilatéral a…', 'trois côtés de même longueur', ['un angle droit', 'exactement deux côtés de même longueur'], 'Équilatéral : les trois côtés ont la même longueur.'], ['Un triangle rectangle a…', 'un angle droit', ['deux angles droits', 'quatre côtés', 'trois côtés égaux'], 'Un seul angle droit : avec deux, les côtés seraient parallèles et la figure ne se fermerait pas.']]));
      const N = NOM(), i = ri(0, 3), q = FIGS[i](N);
      if (l === 2) return qcm(`Quelle est la nature la plus précise du triangle ${N} ?`, q.n, [`isocèle en ${N[0]}`, `isocèle en ${N[2]}`, 'équilatéral', `rectangle en ${N[0]}`, `rectangle et isocèle en ${N[0]}`].filter(z => z !== q.n && !(i === 3 && /^(isocèle|rectangle) en/.test(z))), q.x, { svg: q.f });
      const a = ri(4, 9), b = a + pick([-2, -1, 1, 2]);
      return qcm(...pick([[`${N} est tel que ${N[0]}${N[1]} = ${cm(a)}, ${N[1]}${N[2]} = ${cm(b)} et ${N[0]}${N[2]} = ${cm(a)}. Quelle est sa nature ?`, `isocèle en ${N[0]}`, [`isocèle en ${N[1]}`, `isocèle en ${N[2]}`, 'équilatéral'], `[${N[0]}${N[1]}] et [${N[0]}${N[2]}] ont la même longueur : ils ont le sommet ${N[0]} en commun.`], ['Vrai ou faux ? Un triangle équilatéral est aussi isocèle.', 'Vrai', ['Faux'], 'Il a trois côtés de même longueur, donc au moins deux.'], ['Vrai ou faux ? Un triangle rectangle peut être équilatéral.', 'Faux', ['Vrai'], 'Les angles d’un triangle équilatéral sont tous égaux : aucun n’est droit.'], ['Vrai ou faux ? Un triangle rectangle peut être isocèle.', 'Vrai', ['Faux'], 'Par exemple, la moitié d’un carré coupé selon sa diagonale.']]));
    } },
  { id: 'vocab', nom: 'Base, sommet principal, hypoténuse', partie: 'Triangles particuliers',
    gen(l) {
      const N = NOM(), k = ri(0, 2), S = N[k], [p, q] = [...N].filter((_, i) => i !== k), seg = s => s.split('').sort((x, y) => N.indexOf(x) - N.indexOf(y)).join('');
      const autres = [`[${seg(S + p)}]`, `[${seg(S + q)}]`], b = `[${seg(p + q)}]`;
      if (l === 1) return qcm(...pick([['L’hypoténuse d’un triangle rectangle est…', 'le côté opposé à l’angle droit', ['un côté de l’angle droit', 'le plus petit côté'], 'C’est aussi le plus long des trois côtés.'], ['La base d’un triangle isocèle est…', 'le côté opposé au sommet principal', ['toujours le côté du bas', 'un des deux côtés de même longueur'], 'La base ne dépend pas de la position du triangle sur la feuille.']]));
      if (l === 2) return Math.random() < .5 ? qcm(`Le triangle ${N} est rectangle en ${S}. Quelle est son hypoténuse ?`, b, autres, `L’hypoténuse est en face de l’angle droit : elle ne contient pas la lettre ${S}.`) : qcm(`Le triangle ${N} est isocèle en ${S}. Quelle est sa base ?`, b, autres, `La base est en face du sommet principal ${S} : elle ne contient pas la lettre ${S}.`);
      return qcm(`Dans le triangle ${N}, l’hypoténuse est ${b}. En quel point le triangle est-il rectangle ?`, S, [p, q], `L’angle droit est en face de l’hypoténuse : c’est le troisième sommet, ${S}.`);
    } },
  { id: 'angles', nom: 'Nommer et estimer un angle', partie: 'Tracés',
    gen(l) {
      const N = NOM(), k = ri(0, 2), S = N[k], [p, q] = [...N].filter((_, i) => i !== k);
      if (l === 1) return qcm(`Quel est le sommet de l’angle ${A(p + S + q)} ?`, S, [p, q], 'Le sommet est toujours la lettre du milieu.');
      if (l === 2) { const m = pick([ri(20, 80), ri(100, 165), 90]); return qcm(`Un angle mesure ${m}°. Comment est-il ?`, m < 90 ? 'aigu' : m > 90 ? 'obtus' : 'droit', ['aigu', 'droit', 'obtus', 'plat'], 'Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.'); }
      const m = pick([35, 40, 55, 65, 70]); return pick([() => num(`L’angle est aigu. Sur le rapporteur, Tom hésite entre les graduations ${m} et ${180 - m}. Quelle est la bonne mesure ?`, m, `Un angle aigu mesure moins de 90° : c’est ${m}°.`, { unit: '°' }), () => qcm(`Quel est l’autre nom de l’angle ${A(p + S + q)} ?`, A(q + S + p), [A(S + p + q), A(p + q + S)], `On peut échanger les deux lettres des côtés, mais ${S} reste au milieu.`)])();
    } },
  { id: 'cas', nom: 'Choisir la méthode de construction', partie: 'Construire un triangle',
    gen(l) {
      const N = NOM(), [a, b, c] = N, m = ri(35, 110), m2 = ri(30, 60), x = ri(5, 8), y = ri(4, 7);
      const D = [[`${a}${b} = ${x} cm, ${b}${c} = ${y} cm et ${a}${c} = ${x - 1} cm`, 0, 'On connaît les trois longueurs : règle graduée et compas.'], [`${a}${b} = ${x} cm, ${a}${c} = ${y} cm et ${A(b + a + c)} = ${m}°`, 1, `${a} est le sommet commun aux deux côtés connus : l’angle est bien compris entre eux.`], [`${a}${b} = ${x} cm, ${A(b + a + c)} = ${m2}° et ${A(a + b + c)} = ${m2 + 15}°`, 2, `Les deux angles ont pour sommets ${a} et ${b}, les extrémités du côté connu.`]], d = pick(D);
      if (l === 1) return qcm(`On veut construire ${N} tel que ${d[0]}. Quelles sont les données ?`, CAS[d[1]], CAS, d[2]);
      if (l === 2) return qcm(`On veut construire ${N} tel que ${d[0]}. Quels instruments faut-il ?`, d[1] ? 'règle graduée et rapporteur' : 'règle graduée et compas', ['règle graduée et rapporteur', 'règle graduée et compas', 'équerre et compas'], d[2]);
      return pick([() => qcm(`${N} est tel que ${a}${b} = ${x} cm, ${b}${c} = ${y} cm et ${A(a + b + c)} = ${m}°. En quel point place-t-on le rapporteur ?`, b, [a, c], `On place le centre du rapporteur sur le sommet de l’angle : ${b}, la lettre du milieu.`), () => qcm(`${N} est équilatéral de côté ${x} cm. Quel écartement de compas utilise-t-on ?`, `${x} cm pour les deux arcs`, [`${x} cm, puis ${x * 2} cm`, `${x / 2} cm pour les deux arcs`.replace('.', ',')], 'Les trois côtés ont la même longueur.'), () => qcm(`${N} est isocèle en ${a}, avec ${b}${c} = ${y} cm et ${a}${b} = ${y + 2} cm. Combien mesure ${a}${c} ?`, `${y + 2} cm`, [`${y} cm`, `${2 * y + 2} cm`], `Isocèle en ${a} : ${a}${b} = ${a}${c}.`)])();
    } },
  { id: 'etapes', nom: 'Les étapes d’une construction', partie: 'Construire un triangle',
    gen(l) {
      const T = [['Construire ABC tel que AB = 6 cm, AC = 4 cm et BC = 5 cm.', ['Je trace [AB] de 6 cm', 'Je trace un arc de centre A et de rayon 4 cm', 'Je trace un arc de centre B et de rayon 5 cm', 'Je nomme C le point d’intersection des arcs et je relie'], 'On commence par un côté, puis le compas donne le troisième sommet. <span class="small">(Les deux arcs peuvent être échangés sur ta feuille.)</span>'],
        ['Construire DEF tel que DE = 5 cm, DF = 4 cm et ' + A('EDF') + ' = 50°.', ['Je trace [DE] de 5 cm', 'Je trace un angle de 50° de sommet D', 'Je place F à 4 cm de D sur le côté de l’angle', 'Je relie E et F'], 'L’angle est au sommet D, commun aux deux côtés connus.'],
        ['Construire GHI tel que GH = 7 cm, ' + A('HGI') + ' = 40° et ' + A('GHI') + ' = 60°.', ['Je trace [GH] de 7 cm', 'Je trace un angle de 40° de sommet G', 'Je trace un angle de 60° de sommet H, du même côté', 'I est le point d’intersection des deux demi-droites'], 'On trace d’abord le côté connu, puis un angle à chaque extrémité.']];
      if (l === 1) return qcm(...pick([['Avant de construire un triangle, on commence par…', 'un croquis à main levée avec les mesures', ['tracer les arcs de cercle', 'colorier la figure'], 'Le croquis aide à placer les données au bon endroit.'], ['Que fait-on des arcs de cercle après la construction ?', 'on les laisse', ['on les efface', 'on les repasse au stylo'], 'Les traits de construction montrent ta méthode.']]));
      const [e, items, expl] = l === 2 ? T[0] : pick(T.slice(1)); return { type: 'ordre', enonce: `${e}<br>Remets les étapes dans l’ordre.`, items, sep: '→', expl };
    } },
  { id: 'perimetre', nom: 'Longueurs et périmètre', partie: 'Triangles particuliers',
    gen(l) {
      const c = ri(4, 12), b = ri(3, 2 * c - 1);
      if (l === 1) return num(`Un triangle équilatéral a des côtés de ${c} cm. Quel est son périmètre ?`, 3 * c, `3 × ${c} = ${3 * c}.`, { unit: 'cm' });
      if (l === 2) return num(`ABC est isocèle en A, avec AB = ${c} cm et BC = ${b} cm. Quel est son périmètre ?`, 2 * c + b, `AC = AB = ${c} cm. ${c} + ${c} + ${b} = ${2 * c + b}.`, { unit: 'cm' });
      return num(`Un triangle isocèle a un périmètre de ${2 * c + b} cm et une base de ${b} cm. Combien mesure chacun des deux autres côtés ?`, c, `${2 * c + b} − ${b} = ${2 * c}, puis ${2 * c} ÷ 2 = ${c}.`, { unit: 'cm' });
    } },
];
})();
