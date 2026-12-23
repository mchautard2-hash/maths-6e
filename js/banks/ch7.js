// Chapitre 7 : Cercle, polygones et triangles
(() => {
const { ri, pick, fr, qcm, num, shuffle, dec, r } = U;
function figCercle(focus) {
  const c = [170, 120], R = 90, P = a => [c[0] + R * Math.cos(a), c[1] - R * Math.sin(a)];
  const A = P(-1.2), E = P(Math.PI - 0.3), F = P(-0.3), Gp = P(2.2), H = P(1.0);
  let s = G.circle(...c, R, { w: 2 });
  const arc = `<path d="M${Gp[0]} ${Gp[1]} A ${R} ${R} 0 0 1 ${H[0]} ${H[1]}" fill="none" stroke="#1f4fd1" stroke-width="6"/>`;
  const segs = { rayon: [c, A], diametre: [E, F], corde: [Gp, H] };
  for (const [k, [p, q]] of Object.entries(segs)) s += G.line(...p, ...q, { w: k === focus ? 4 : 1.6, c: k === focus ? '#1f4fd1' : '#555' });
  if (focus === 'arc') s += arc;
  const lab = (p, t, dx = 0, dy = 0) => G.cross(...p, 4) + G.text(p[0] + dx, p[1] + dy, t, { b: 1 });
  s += lab(c, 'O', -12, 18) + lab(A, 'A', 6, 18) + lab(E, 'E', -14, 4) + lab(F, 'F', 14, 6) + lab(Gp, 'G', -12, -6) + lab(H, 'H', 10, -6);
  return G.wrap(s, 340, 240);
}
const POLY = [[3, 'triangle'], [4, 'quadrilatère'], [5, 'pentagone'], [6, 'hexagone'], [7, 'heptagone'], [8, 'octogone'], [9, 'ennéagone'], [10, 'décagone'], [12, 'dodécagone']];
function figPoly(n) {
  const c = [110, 105], R = 80; let pts = [];
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + 2 * Math.PI * i / n; pts.push([c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]); }
  return G.wrap(`<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="#eee" stroke="#222" stroke-width="2"/>`, 220, 210);
}
BANKS[7] = [
  { id: 'vocab', nom: 'Vocabulaire du cercle', partie: 'I – Le cercle',
    gen(l) {
      const items = [['rayon', '[OA]', 'un rayon'], ['diametre', '[EF]', 'un diamètre'], ['corde', '[GH]', 'une corde'], ['arc', 'La partie en gras du cercle, de G à H,', 'un arc de cercle']];
      const [k, nm, good] = pick(l === 1 ? items.slice(0, 2) : items);
      return qcm(`${k === 'arc' ? nm : 'Le segment ' + nm} est :`, good, items.map(x => x[2]).filter(x => x !== good).concat(['le centre']),
        `Un rayon relie le centre à un point du cercle ; une corde relie deux points du cercle ; un diamètre est une corde qui passe par le centre ; un arc est une portion de cercle.`, { svg: figCercle(k) });
    } },
  { id: 'rayondiam', nom: 'Rayon et diamètre', partie: 'I – Propriété d = 2 × r',
    gen(l) {
      const v = l === 1 ? ri(2, 15) : dec(ri(11, 99), 1), toR = Math.random() < 0.5;
      if (l === 3) { const d = dec(ri(21, 199), 1); return num(`Un cercle a un diamètre de ${fr(d)} cm. Quelle est la longueur de son rayon ?`, r(d / 2), `r = d ÷ 2 = ${fr(d)} ÷ 2 = ${fr(r(d / 2))} cm.`, { unit: 'cm' }); }
      return toR ? num(`Le diamètre d'un cercle mesure ${fr(2 * v)} cm. Quel est son rayon ?`, v, `Le rayon est la moitié du diamètre : ${fr(r(2 * v))} ÷ 2 = ${fr(v)} cm.`, { unit: 'cm' })
        : num(`Le rayon d'un cercle mesure ${fr(v)} cm. Quel est son diamètre ?`, r(2 * v), `Le diamètre mesure le double du rayon : 2 × ${fr(v)} = ${fr(r(2 * v))} cm.`, { unit: 'cm' });
    } },
  { id: 'position', nom: 'Cercle et disque : position d’un point', partie: 'I – Le disque',
    gen(l) {
      const R = l === 1 ? ri(3, 8) : dec(ri(25, 80), 1), mode = pick(['sur', 'in', 'out']);
      const d = mode === 'sur' ? R : mode === 'in' ? r(R - dec(ri(1, Math.min(20, R * 10 - 1)), 1)) : r(R + dec(ri(1, 30), 1));
      const ask = l === 3 ? 'disque' : 'cercle';
      if (ask === 'disque') {
        const good = mode === 'out' ? 'Non' : 'Oui';
        return qcm(`(C) est le cercle de centre O et de rayon ${fr(R)} cm. OM = ${fr(d)} cm. Le point M appartient-il au <b>disque</b> de centre O et de rayon ${fr(R)} cm ?`, good, ['Oui', 'Non'],
          `Le disque est formé des points situés à une distance inférieure ou égale à ${fr(R)} cm de O (le cercle et son intérieur). ${fr(d)} ${d <= R ? '≤' : '&gt;'} ${fr(R)}.`);
      }
      const good = { sur: 'sur le cercle', in: 'à l’intérieur du cercle', out: 'à l’extérieur du cercle' }[mode];
      return qcm(`(C) a pour centre O et pour rayon ${fr(R)} cm. OM = ${fr(d)} cm. Où est le point M ?`, good, ['sur le cercle', 'à l’intérieur du cercle', 'à l’extérieur du cercle'],
        `On compare OM au rayon : ${fr(d)} ${d === R ? '=' : d < R ? '&lt;' : '&gt;'} ${fr(R)}.`);
    } },
  { id: 'polygones', nom: 'Polygones : nom et nombre de côtés', partie: 'II – Les polygones',
    gen(l) {
      if (l === 3) {
        const v = shuffle('ABCDEF'.split('')).slice(0, 0); // noms valides d'un hexagone ABCDEF
        const good = pick(['CDEFAB', 'FEDCBA', 'DCBAFE', 'BCDEFA']);
        return qcm(`Un hexagone a pour sommets consécutifs A, B, C, D, E, F (dans cet ordre). Quel nom est correct ?`, good, ['ACBDEF', 'ABDCEF', 'ABCEDF'],
          `On lit les sommets dans l'ordre, en tournant dans un sens ou dans l'autre, en partant de n'importe quel sommet. Dans ${good}, deux lettres voisines sont toujours deux sommets consécutifs.`);
      }
      const [n, nom] = pick(POLY);
      if (l === 1) return qcm(`Comment s'appelle ce polygone à ${n} côtés ?`, nom, shuffle(POLY.map(x => x[1]).filter(x => x !== nom)).slice(0, 3), `Un polygone à ${n} côtés s'appelle un ${nom}.`, { svg: figPoly(n) });
      return num(`Combien de côtés a un <b>${nom}</b> ?`, n, `Un ${nom} a ${n} côtés (et ${n} sommets).`);
    } },
  { id: 'triangles', nom: 'Triangles particuliers', partie: 'III – Les triangles',
    gen(l) {
      const a = ri(3, 9), b = ri(3, 9);
      const T = [
        [`Le triangle ABC a : AB = AC = ${a} cm et BC = ${a === 5 ? 7 : 5} cm. Quelle est sa nature ?`, 'isocèle en A', ['équilatéral', 'rectangle en A', 'isocèle en B'], `Deux côtés de même longueur, [AB] et [AC], qui ont pour sommet commun A : le triangle est isocèle en A.`],
        [`Le triangle RST a : RS = ST = TR = ${a} cm. Quelle est sa nature ?`, 'équilatéral', ['isocèle seulement en R', 'rectangle', 'quelconque'], `Trois côtés de même longueur : triangle équilatéral.`],
        [`Le triangle KLM est rectangle en K. Quel est son hypoténuse ?`, '[LM]', ['[KL]', '[KM]', 'le point K'], `L'hypoténuse est le côté opposé à l'angle droit : l'angle droit est en K, donc l'hypoténuse est [LM].`],
        [`Le triangle EFG est rectangle en E et EF = EG. Quelle est sa nature ?`, 'rectangle isocèle en E', ['équilatéral', 'isocèle en F', 'rectangle en F'], `Un angle droit en E et deux côtés égaux issus de E : rectangle isocèle en E.`],
        [`DSP est isocèle en D. Quel est son sommet principal ?`, 'D', ['S', 'P', '[SP]'], `Dans un triangle isocèle en D, D est le sommet principal et [SP] est la base.`],
        [`Dans le triangle ABC, quel est le côté opposé au sommet B ?`, '[AC]', ['[AB]', '[BC]', 'le point B'], `Le côté opposé à un sommet est le côté qui ne passe pas par ce sommet : [AC].`],
      ];
      return qcm(...(l === 1 ? pick(T.slice(0, 2)) : pick(T.slice(2))));
    } },
  { id: 'construire', nom: 'Peut-on construire le triangle ?', partie: 'III – Attention (constructibilité)',
    gen(l) {
      let x = ri(2, 9), y = ri(2, 9), z;
      const k = pick(['ok', 'non', l === 3 ? 'plat' : 'ok']);
      if (k === 'ok') z = Math.max(x, y) + ri(1, Math.min(x, y) - 1 || 1) ; else if (k === 'non') z = x + y + ri(1, 4); else z = x + y;
      if (k === 'ok' && z >= x + y) z = x + y - 1;
      const L = shuffle([x, y, z]), big = Math.max(...L), sum = L.reduce((a, b) => a + b) - big;
      const good = big < sum ? 'Oui' : big === sum ? 'Non : les trois points seraient alignés' : 'Non';
      return qcm(`Peut-on construire un triangle dont les côtés mesurent ${L.join(' cm, ')} cm ?`, good, ['Oui', 'Non', 'Non : les trois points seraient alignés'],
        `On compare la plus grande longueur, ${big} cm, à la somme des deux autres : ${L.filter((v, i) => i !== L.indexOf(big)).join(' + ')} = ${sum} et ${sum} ${big < sum ? '&gt;' : big === sum ? '=' : '&lt;'} ${big}. ${big < sum ? 'Les deux arcs de cercle se coupent : le triangle existe.' : big === sum ? 'Les arcs se touchent en un point situé sur le grand côté : on obtient un triangle « aplati », pas un vrai triangle.' : 'Les deux arcs de cercle ne se coupent pas : le triangle n\u2019existe pas.'}`);
    } },
];
})();
