/**
 * Script Google Apps Script du site « Maths en 6e »
 *  - doGet  : liste les dossiers de chapitres du Drive (mise à jour automatique du site) ;
 * (Le hibou des maths fonctionne dans le navigateur, sans ce script.)
 */
const RACINE = '1WK80lztge6tLh9h1Tw2Sjov0fXwOJ2ZD';

function doGet() {
  const out = [];
  const it = DriveApp.getFolderById(RACINE).getFolders();
  while (it.hasNext()) {
    const f = it.next(), files = [], fi = f.getFiles();
    while (fi.hasNext()) { const x = fi.next(); files.push({ id: x.getId(), name: x.getName(), mime: x.getMimeType() }); }
    out.push({ id: f.getId(), name: f.getName(), files: files });
  }
  return json({ date: new Date().toISOString(), dossiers: out });
}

function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
