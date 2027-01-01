/**
 * Script Google Apps Script des sites « Maths en 6e » et « Maths en 5e »
 *  - liste les dossiers de chapitres du Drive de 6e (mise à jour automatique du site de 6e) ;
 *  - compte les défis réussis par niveau, pour la jauge commune ;
 *  - compte les visites de chaque site, séparément (des nombres par jour, rien d'autre) et affiche le bilan au professeur.
 */
const RACINE = '1WK80lztge6tLh9h1Tw2Sjov0fXwOJ2ZD';
// À CHANGER dans Apps Script (jamais sur GitHub) : le code qui ouvre le bilan des visites.
const CODE_BILAN = 'CHOISIR-UN-CODE';

function doGet(e) {
  const p = (e && e.parameter) || {};
  // Défi de la classe : ajoute 1 défi (defi=6 ou defi=5) ou lit le total (defis=6 ou defis=5). Repart à zéro chaque 1er août.
  const classe = p.defi || p.defis;
  if (classe === '6' || classe === '5') {
    const P = PropertiesService.getScriptProperties(), jour = Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd');
    const annee = +jour.slice(0, 4) - (+jour.slice(5, 7) < 8 ? 1 : 0), cle = 'defi' + classe + '-' + annee, lire = () => JSON.parse(P.getProperty(cle) || '{"n":0}');
    let d = lire(); const verrou = LockService.getScriptLock();
    if (p.defi && verrou.tryLock(8000)) {
      d = lire(); if (d.j !== jour) { d.j = jour; d.a = 0; }
      if (d.a < 150) { d.n++; d.a++; P.setProperty(cle, JSON.stringify(d)); } // 150 par jour au maximum, contre les abus
      verrou.releaseLock();
    }
    return json({ defis: d.n });
  }
  if (p.visite) { compter('v-', p.visite === '2'); return json({ ok: true }); }     // site de 6e
  if (p.visite5) { compter('v5-', p.visite5 === '2'); return json({ ok: true }); }  // site de 5e
  if (p.bilan !== undefined) return bilan(p.bilan, p.site === '5');
  const out = [];
  const it = DriveApp.getFolderById(RACINE).getFolders();
  while (it.hasNext()) {
    const f = it.next(), files = [], fi = f.getFiles();
    while (fi.hasNext()) { const x = fi.next(); files.push({ id: x.getId(), name: x.getName(), mime: x.getMimeType() }); }
    out.push({ id: f.getId(), name: f.getName(), files: files });
  }
  return json({ date: new Date().toISOString(), dossiers: out });
}

// Une clé par site et par mois (v-2027-01 pour la 6e, v5-2027-01 pour la 5e) : { "23": [visites, appareils différents] }. Aucune information sur le visiteur.
function compter(prefixe, premiereDuJour) {
  const verrou = LockService.getScriptLock();
  if (!verrou.tryLock(8000)) return;
  try {
    const P = PropertiesService.getScriptProperties(), d = new Date();
    const cle = prefixe + Utilities.formatDate(d, 'Europe/Paris', 'yyyy-MM'), j = Utilities.formatDate(d, 'Europe/Paris', 'dd');
    const m = JSON.parse(P.getProperty(cle) || '{}'), x = m[j] || [0, 0];
    m[j] = [x[0] + 1, x[1] + (premiereDuJour ? 1 : 0)];
    P.setProperty(cle, JSON.stringify(m));
  } finally { verrou.releaseLock(); }
}

function bilan(code, cinquiemeDabord) {
  if (CODE_BILAN === 'CHOISIR-UN-CODE' || code !== CODE_BILAN) return page('<p>Code incorrect.</p>');
  const a = tableau('6e', 'v-'), b = tableau('5e', 'v5-');
  return page(cinquiemeDabord ? b + a : a + b);
}

function tableau(classe, prefixe) {
  const P = PropertiesService.getScriptProperties().getProperties(), jours = {}, mois = {};
  let total = 0;
  Object.keys(P).filter(k => k.indexOf(prefixe) === 0 && /^\d{4}-\d\d$/.test(k.slice(prefixe.length))).sort().forEach(k => {
    const m = JSON.parse(P[k]), nom = k.slice(prefixe.length);
    mois[nom] = 0;
    Object.keys(m).forEach(j => { jours[nom + '-' + j] = m[j]; mois[nom] += m[j][0]; total += m[j][0]; });
  });
  const cles = []; const t0 = new Date();
  for (let i = 0; i < 30; i++) cles.push(Utilities.formatDate(new Date(t0.getTime() - i * 864e5), 'Europe/Paris', 'yyyy-MM-dd'));
  const de = k => jours[k] || [0, 0], somme = n => cles.slice(0, n).reduce((s, k) => s + de(k)[0], 0);
  const max = Math.max.apply(null, cles.map(k => de(k)[0]).concat(1)), fr = k => k.split('-').reverse().join('/');
  const carte = (n, t) => '<div class="c"><b>' + n + '</b>' + t + '</div>';
  return '<h1>Visites du site Maths en ' + classe + '</h1><div class="g">' + carte(total, 'visites en tout') + carte(de(cles[0])[0], 'aujourd’hui') + carte(somme(7), 'sur 7 jours') + carte(somme(30), 'sur 30 jours') + '</div>'
    + '<h2>Les 30 derniers jours</h2><table><tr><th>Jour</th><th>Visites</th><th>Appareils</th><th></th></tr>'
    + cles.map(k => '<tr><td>' + fr(k) + '</td><td>' + de(k)[0] + '</td><td>' + de(k)[1] + '</td><td class="l"><i style="width:' + Math.round(100 * de(k)[0] / max) + '%"></i></td></tr>').join('') + '</table>'
    + '<h2>Par mois</h2><table><tr><th>Mois</th><th>Visites</th></tr>' + Object.keys(mois).reverse().map(k => '<tr><td>' + fr(k) + '</td><td>' + mois[k] + '</td></tr>').join('') + '</table>'
    + '<p class="n">Une visite se termine après 30 minutes sans changer de page. « Appareils » : appareils différents venus dans la journée.</p>';
}

function page(corps) {
  return HtmlService.createHtmlOutput('<style>body{font:16px sans-serif;max-width:640px;margin:20px auto;padding:0 14px;color:#1a1a1a}h1,h2{color:#1d4f91}h1{font-size:24px}h2{font-size:18px}.g{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.c{border:2px solid #1d4f91;border-radius:12px;padding:10px;text-align:center}.c b{display:block;font-size:30px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ccc;padding:5px;text-align:left}.l{width:45%}.l i{display:block;height:12px;background:#1d4f91}.n{color:#555;font-size:14px}</style>' + corps)
    .setTitle('Visites – Maths en 6e et en 5e').addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
