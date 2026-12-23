// ===== Icônes (SVG au trait, lisibles en noir et blanc) =====
const ICO = (() => {
  const S = (inner, vb = 32) => `<svg class="ico" viewBox="0 0 ${vb} ${vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const T = (t, s = 13) => `<text x="16" y="${16 + s * .36}" text-anchor="middle" font-size="${s}" font-family="Comic Relief, Comic Sans MS, sans-serif" font-weight="700" fill="currentColor" stroke="none">${t}</text>`;
  const outils = {
    cours: S('<path d="M5 7c4-2 8-2 11 1 3-3 7-3 11-1v19c-4-2-8-2-11 1-3-3-7-3-11-1z"/><path d="M16 8v19"/>'),
    corrige: S('<rect x="6" y="4" width="20" height="24" rx="2"/><path d="M11 17l4 4 7-9"/>'),
    carte: S('<circle cx="16" cy="16" r="4.5"/><circle cx="6" cy="7" r="2.5"/><circle cx="26" cy="7" r="2.5"/><circle cx="6" cy="25" r="2.5"/><circle cx="26" cy="25" r="2.5"/><path d="M8 9l4.5 4M24 9l-4.5 4M8 23l4.5-4M24 23l-4.5-4"/>'),
    fiche: S('<path d="M8 4h11l6 6v18H8z"/><path d="M19 4v6h6M12 16h9M12 21h9"/>'),
    survol: S('<rect x="4" y="5" width="18" height="16" rx="2"/><path d="M8 11h10M8 15h6"/><path d="M19 17l8 4-3.5 1.5L22 26z" fill="currentColor"/>'),
    imprimer: S('<path d="M9 12V4h14v8"/><rect x="5" y="12" width="22" height="10" rx="2"/><path d="M9 18h14v10H9z"/>'),
    revision: S('<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="7"/><circle cx="16" cy="16" r="2" fill="currentColor"/>'),
    note: S('<rect x="6" y="4" width="20" height="24" rx="2"/><text x="16" y="15" text-anchor="middle" font-size="9" font-family="Comic Relief, sans-serif" font-weight="700" fill="currentColor" stroke="none">/10</text><path d="M10 20h12M10 24h8"/>'),
    dossier: S('<path d="M4 9h9l3 3h12v14H4z"/>'),
    cle: S('<circle cx="10" cy="16" r="5"/><path d="M15 16h13M24 16v4M28 16v3"/>'),
  };
  const chap = {
    1: S(T('123', 12)), 2: S(T('+−', 18)), 3: S('<circle cx="9" cy="23" r="1.5" fill="currentColor"/><path d="M4 26L28 6"/><path d="M6 10h12"/><path d="M6 7v6M18 7v6"/>'),
    4: S(T('÷', 22)), 5: S('<path d="M4 24h24M11 24V5"/><path d="M11 19h5v5"/><path d="M20 5l8 8"/>'),
    6: S(T('3,5', 13)), 7: S('<circle cx="11" cy="12" r="7"/><path d="M17 28l6-11 6 11z"/>'), 8: S(T('×,', 18)),
    9: S('<path d="M4 25L28 7"/><path d="M11 6l10 20"/><path d="M15 14l2 4"/>'), 10: S('<text x="16" y="13" text-anchor="middle" font-size="11" fill="currentColor" stroke="none" font-weight="700">1</text><path d="M9 16h14"/><text x="16" y="27" text-anchor="middle" font-size="11" fill="currentColor" stroke="none" font-weight="700">4</text>'),
    11: S('<path d="M5 26h22M5 26L23 8"/><path d="M14 26a9 9 0 0 0-2.6-6.4"/>'), 12: S('<path d="M5 27h22"/><rect x="7" y="16" width="4" height="11"/><rect x="14" y="9" width="4" height="18"/><rect x="21" y="13" width="4" height="14"/>'),
    13: S('<path d="M16 3v26" stroke-dasharray="3 3"/><path d="M13 8L5 22h8zM19 8l8 14h-8z"/>'), 14: S(T('×k', 14)),
    15: S('<rect x="4" y="11" width="24" height="10" rx="1"/><path d="M8 11v4M12 11v3M16 11v4M20 11v3M24 11v4"/>'), 16: S(T('%', 18)),
    17: S('<path d="M6 24l4-16h16l-4 16z"/>'), 18: S('<rect x="6" y="6" width="20" height="20"/><path d="M6 13h20M6 19h20M13 6v20M19 6v20" stroke-width="1"/>'),
    19: S('<rect x="6" y="6" width="20" height="20" rx="4"/><circle cx="11" cy="11" r="1.6" fill="currentColor"/><circle cx="21" cy="21" r="1.6" fill="currentColor"/><circle cx="16" cy="16" r="1.6" fill="currentColor"/>'),
    20: S('<path d="M6 11l10-6 10 6v12l-10 6-10-6z"/><path d="M6 11l10 6 10-6M16 17v12"/>'),
  };
  return { ...outils, chap: n => chap[n] || S(T(String(n))) };
})();
