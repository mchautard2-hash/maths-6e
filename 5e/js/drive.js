// ===== Synchronisation avec le Google Drive =====
// Si DRIVE_SYNC_URL est renseigné (script Apps Script, voir outils/drive-sync.gs),
// le site lit les dossiers « Chapitre N … » du Drive : un chapitre dont le dossier
// contient un cours en PDF devient disponible automatiquement.
const DRIVE_SYNC_URL = ''; // vide : pas de lecture automatique du Drive (voir README.md)
const Drive = {
  num(name) { const m = name.match(/(?:chapitre|ch)\s*(\d+)/i); return m ? +m[1] : null; },
  // titre lisible : « Exercices_5e_symetrie_eleve.pdf » → « Fiche d’exercices »
  titre(nom) { const t = nom.replace(/\.pdf$/i, '').replace(/_/g, ' ').replace(/\b(5e|5[eè]me|[eé]l[eè]ves?|imprimer)\b/gi, '').replace(/\s+/g, ' ').trim(); return /^(fiche (d['’ ]?)?)?exercices?\b/i.test(t) ? 'Fiche d’exercices' : t; },
  interdit: /corrig|correction|[eé]val|contr[oô]le|interro|\bcc ?\d|\bds\b|notes?_|complet|professeur|prof\b|solution|reponse|réponse/i,
  analyse(dossiers) {
    for (const d of dossiers) {
      const n = this.num(d.name); if (!n) continue;
      const c = CHAPITRES.find(x => x.n === n); if (!c) continue;
      const pdfs = d.files.filter(f => /pdf/i.test(f.mime) && !this.interdit.test(f.name));
      const cours = pdfs.find(f => /cours/i.test(f.name) && /eleve|élève|imprimer/i.test(f.name)) || pdfs.find(f => /cours/i.test(f.name)) || pdfs.find(f => /carte.?mentale/i.test(f.name));
      if (cours && !c.cours) c.cours = `https://drive.google.com/file/d/${cours.id}/view`;
      const fiches = pdfs.filter(f => /exercice|fiche/i.test(f.name) && f !== cours);
      c.fiches = c.fiches || [];
      for (const f of fiches) {
        const url = `https://drive.google.com/file/d/${f.id}/view`;
        if (!c.fiches.some(x => x[1] === url)) c.fiches.push([this.titre(f.name), url]);
      }
    }
  },
  async charger() {
    if (!DRIVE_SYNC_URL) return;
    let data = null;
    try { data = JSON.parse(localStorage.getItem('drive5e') || 'null'); } catch (e) {}
    if (data) this.analyse(data.dossiers);
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 25000);
      const r = await fetch(DRIVE_SYNC_URL, { signal: ctl.signal });
      data = await r.json(); this.analyse(data.dossiers);
      try { localStorage.setItem('drive5e', JSON.stringify(data)); } catch (e) {}
    } catch (e) { /* hors ligne : on garde la configuration */ }
  }
};
