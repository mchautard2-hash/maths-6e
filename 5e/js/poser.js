// ===== Opérations posées (affichées dans les corrections des révisions) =====
const Poser = (() => {
  const split = x => { let s = U.clean(+x); let [e, d] = s.split('.'); return [e, d || '']; };
  function grid(L) {
    const { cols, rows, cells, small = [], rules = [], commas = [], potence } = L;
    const M = Array.from({ length: rows }, () => Array(cols).fill(''));
    for (const [c, r, ch] of cells) M[r][c] = ch;
    const S = Array.from({ length: rows }, () => Array(cols).fill(''));
    for (const [c, r, ch, w] of small) S[r][c] = `<sup class="ret ${w}">${ch}</sup>`;
    const isRule = (r, c) => rules.some(([rr, c0, c1]) => rr === r && c >= c0 && c < c1);
    const isComma = (r, c) => commas.some(([cc, rr]) => cc === c && rr === r);
    let h = '<table class="pose">';
    for (let r = 0; r < rows; r++) {
      h += '<tr>';
      for (let c = 0; c < cols; c++) {
        const cl = [];
        if (isRule(r, c)) cl.push('ru');
        if (potence && c === potence[0] + 1) cl.push('pl');
        if (potence && r === 0 && c > potence[0]) cl.push('ru');
        h += `<td class="${cl.join(' ')}">${S[r][c]}${M[r][c]}${isComma(r, c) ? '<span class="vg">,</span>' : ''}</td>`;
      }
      h += '</tr>';
    }
    return h + '</table>';
  }
  function addsub(a, b, op) {
    let [ea, da] = split(a), [eb, db] = split(b);
    const nd = Math.max(da.length, db.length); da = da.padEnd(nd, '0'); db = db.padEnd(nd, '0');
    const r = U.r(op === '+' ? a + b : a - b); let [er, dr] = split(r); dr = dr.padEnd(nd, '0');
    const ni = Math.max(ea.length, eb.length, er.length);
    const A = ea.padStart(ni) + da, B = eb.padStart(ni) + db, R = er.padStart(ni) + dr, n = ni + nd;
    const cells = [], small = [];
    [...A].forEach((ch, i) => ch !== ' ' && cells.push([i + 1, 1, ch]));
    cells.push([0, 2, op === '+' ? '+' : '−']);
    [...B].forEach((ch, i) => ch !== ' ' && cells.push([i + 1, 2, ch]));
    [...R].forEach((ch, i) => ch !== ' ' && cells.push([i + 1, 3, ch]));
    const ia = [...A].map(c => c === ' ' ? 0 : +c), ib = [...B].map(c => c === ' ' ? 0 : +c);
    let carry = 0;
    for (let i = n - 1; i >= 0; i--) {
      if (op === '+') { const s = ia[i] + ib[i] + carry; carry = Math.floor(s / 10); if (carry && i > 0) small.push([i, 0, '1', 'top']); }
      else { const u = ib[i] + carry; if (ia[i] < u) { small.push([i + 1, 1, '1', 'gauche']); carry = 1; if (i > 0) small.push([i, 2, '1', 'gauche']); } else carry = 0; }
    }
    return grid({ cols: n + 1, rows: 4, cells, small, rules: [[2, 1, n + 1]], commas: nd ? [1, 2, 3].map(r => [ni, r]) : [] });
  }
  function mul(a, b) {   // avec les retenues : une ligne par chiffre du multiplicateur, puis celles de l'addition
    const [ea, da] = split(a), [eb, db] = split(b), A = +(ea + da), B = +(eb + db), k = da.length + db.length;
    const sa = ea + da, sb = eb + db, res = A * B, parts = [];
    [...sb].reverse().forEach((ch, j) => { if (ch !== '0' || sb.length === 1) parts.push([+ch * A, j, +ch]); });
    const sres = k ? String(res).padStart(k + 1, '0') : String(res);
    const w = Math.max(sa.length, sb.length + 1, sres.length, ...parts.map(([p, j]) => String(p).length + j)) + 1;
    const digA = [...String(A)].map(Number), carry = [];
    for (const [, , d] of parts) { const row = []; let c = 0; for (let i = digA.length - 1; i >= 0; i--) { const t = digA[i] * d + c; c = Math.floor(t / 10); if (c && i > 0) row.push([w - 1 - (digA.length - i), c]); } if (row.length) carry.push(row); }
    const off = carry.length, cells = [], small = [], rules = [[off + 1, 0, w]], commas = [];
    carry.forEach((row, r) => row.forEach(([c, v]) => small.push([c, r, String(v), 'mil'])));
    const put = (s, r) => [...s].reverse().forEach((ch, i) => cells.push([w - 1 - i, r, ch]));
    put(sa, off); put(sb, off + 1); cells.push([w - 1 - sb.length, off + 1, '×']);
    if (da.length) commas.push([w - 1 - da.length, off]); if (db.length) commas.push([w - 1 - db.length, off + 1]);
    let row = off + 2;
    if (parts.length > 1) {
      const first = row, lines = parts.map(([p, j]) => String(p) + '0'.repeat(j));
      for (const s of lines) { put(s, row); row++; }
      cells.push([0, row - 1, '+']); rules.push([row - 1, 0, w]);
      let c = 0; for (let pos = 0; pos < w; pos++) { const t = lines.reduce((acc, s) => acc + (pos < s.length ? +s[s.length - 1 - pos] : 0), 0) + c; c = Math.floor(t / 10); if (c) small.push([w - 2 - pos, first, String(c), 'top']); }
    }
    put(sres, row); if (k) commas.push([w - 1 - k, row]);
    return grid({ cols: w, rows: row + 1, cells, small, rules, commas });
  }
  function div(a, b, ndec = 0) {
    const [ea, da] = split(a), nint = ea.length, Dg = [...ea + da];
    while (Dg.length - nint < ndec) Dg.push('0');
    let k = 1; while (k < nint && +Dg.slice(0, k).join('') < b) k++;
    let cur = +Dg.slice(0, k).join(''), q = '', qcomma = null, first = true, row = 1, pr = 0;
    const cells = Dg.map((ch, i) => [i + 1, 0, ch]), rules = [], commas = Dg.length > nint ? [[nint, 0]] : [];
    while (true) {
      const qd = Math.floor(cur / b), prod = qd * b, rem = cur - prod; q += qd;
      if (k === nint && Dg.length > nint) qcomma = q.length;
      const cont = k < Dg.length && !(rem === 0 && k >= ea.length + da.length);
      if (qd > 0) {
        const sp = String(prod);
        [...sp].reverse().forEach((ch, i) => cells.push([k - i, row, ch])); cells.push([k - sp.length, row, '−']);
        rules.push([row, k - sp.length + 1, k + 1]); row++;
        const sv = cont ? String(rem) + Dg[k] : String(rem), endc = cont ? k + 1 : k;
        [...sv].reverse().forEach((ch, i) => cells.push([endc - i, row, ch])); pr = row; row++;
      } else if (!first && cont && pr > 0) cells.push([k + 1, pr, Dg[k]]);
      first = false;
      if (!cont) break;
      cur = rem * 10 + +Dg[k]; k++;
    }
    if (q.startsWith('0') && qcomma !== 1) q = q.replace(/^0+(?=\d)/, '');
    const bx = Dg.length + 2, sb = String(b);
    [...sb].forEach((ch, i) => cells.push([bx + i, 0, ch])); [...q].forEach((ch, i) => cells.push([bx + i, 1, ch]));
    if (qcomma !== null && qcomma < q.length) commas.push([bx + qcomma - 1, 1]);
    return grid({ cols: bx + Math.max(sb.length, q.length) + 1, rows: Math.max(row, 2), cells, rules, commas, potence: [bx - 1] });
  }
  return { addsub, mul, div };
})();
