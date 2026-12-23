/**
 * Script Google Apps Script : liste les dossiers de chapitres du Drive
 * pour que le site se mette à jour tout seul quand un chapitre est ajouté.
 * À déployer comme « Application Web » (exécuter en tant que : moi ;
 * accès : tout le monde). Ne renvoie que les noms et identifiants des
 * fichiers des dossiers de chapitres, rien d'autre.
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
  return ContentService.createTextOutput(JSON.stringify({ date: new Date().toISOString(), dossiers: out }))
    .setMimeType(ContentService.MimeType.JSON);
}
