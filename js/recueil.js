// Recueil de tous les cours corrigés, réservé au professeur (fichier identique sur les sites de 6e et de 5e).
// Le fichier pdf/recueil.bin est chiffré (AES-256) : sans le code, il est illisible. Le code n'est écrit nulle part sur le site.
const Recueil = {
  // majuscules, accents et espaces ne comptent pas
  propre: c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ''),
  html: () => `<h2>Tous les cours corrigés</h2><p>Un seul PDF avec tous les cours corrigés à la suite, pour projeter ou imprimer.</p>
    <form class="ansform" id="rec-form"><input type="password" id="rec-code" placeholder="Code du recueil" aria-label="Code du recueil" autocomplete="off" required><button class="btn">Ouvrir le recueil</button></form><div id="rec-msg" role="status"></div>`,
  brancher() {
    const f = document.getElementById('rec-form'), m = document.getElementById('rec-msg'); if (!f) return;
    f.onsubmit = async e => {
      e.preventDefault(); const b = f.querySelector('button'); b.disabled = true; m.innerHTML = '<p>Ouverture en cours…</p>';
      try {
        const r = await fetch('pdf/recueil.bin', { cache: 'no-cache' }); if (!r.ok) throw new Error('reseau');
        const d = new Uint8Array(await r.arrayBuffer()), k0 = await crypto.subtle.importKey('raw', new TextEncoder().encode(this.propre(f.elements[0].value)), 'PBKDF2', false, ['deriveKey']);
        const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: d.slice(0, 16), iterations: 600000 }, k0, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        const pdf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(16, 28) }, k, d.slice(28));
        if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
        f.reset(); m.innerHTML = `<p>✅ Le recueil est prêt.</p><p><a class="btn" href="${this.url}" target="_blank">Ouvrir le PDF</a> <a class="btn" href="${this.url}" download="Cours_corriges_${window.HIBOU_NIVEAU === 6 ? 6 : 5}e.pdf">Télécharger</a></p>`;
      } catch (x) { m.innerHTML = x.name === 'OperationError' ? '<p>❌ Ce code n’est pas le bon.</p>' : '<p>Le recueil n’a pas pu être chargé. Vérifie la connexion, puis réessaie.</p>'; }
      b.disabled = false;
    };
  }
};
