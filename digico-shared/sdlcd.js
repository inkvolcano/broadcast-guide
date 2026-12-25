/* The small LCDs above the faders of the DiGiCo SD consoles, with the LCD functions (SD9 User Manual p. 52 to 56). Needs sdui.js.
   SDL.row(ctx, w, h, state, 'L'|'R', base) draws twelve LCDs. SDL.press(state, side, i) is the Channel Select key below LCD i. SDL.bank(...) draws the four bank LCDs.
   State: lf = { L, R } the function of each section ('menu' while choosing), solo = { id: 1 } soloed channels, sch = { id: 0..2 } solo choice. */
const SDL = (() => {
  const FN = SD.cfg.lcdfn || ['SOLO', 'SOLO|CHOICE', 'GANG', 'JOIN|CG', ...(SD.cfg.nofn ? ['', ''] : ['ASSIGN|FADERS', 'UNASSIGN|FADERS']), '', '', 'COPY BNK|FROM', 'COPY BNK|TO', 'CLEAR|BANK', ''], id = f => f.replace('|', ' '), ALL = () => Object.fromEntries(SD.cfg.secs.map(k => [k, 'SOLO']));
  const LC = c => SD.cfg.lcol?.[c[0]], mode = (s, d) => s.join || SD.cfg.secs.some(k => s.lf?.[k] == 'JOIN CG') ? 'JOIN CG' : s.lf?.[d] || 'SOLO', chans = (s, d) => SD.cfg.banks[d][s.bank[d]][2], sch = (s, c) => ['1', '2', '1+2'][s.sch?.[c] ?? 0];
  const MSG = { 'COPY BNK FROM': ['PRESS', 'A BANK', 'BUTTON', 'FOR', 'COPYIN', 'FROM'], 'COPY BNK TO': ['PRESS', 'A BANK', 'BUTTON', 'FOR', 'COPYIN', 'TO'], 'CLEAR BANK': ['CONFIR', 'CLEAR', 'BANK:', 'YES', 'NO'] };
  const afl = (s, n) => SD.on(s, 'solo' + n + '.afl') ? 'AFL' : 'PFL';
  /* one LCD: [background, top text, middle text, bottom text] */
  function cell(s, d, i) {
    const m0 = mode(s, d), m = m0 == 'CREATE MULTI' ? 'SOLO' : m0, c = chans(s, d)[i]; if (m == 'menu') return ['#f2e022', '', FN[i], '']; if (MSG[m]) return ['#f2e022', '', MSG[m][i] || '', '']; if (!c) return ['#7d8088', '', '', ''];
    const nr = (c[0] == 'I' ? '' : c[0]) + c.slice(1), nm = SD.name(c), k = sch(s, c);
    if (m == 'SOLO' && SD.cfg.q && !SD.cfg.lcol) return [s.solo?.[c] ? '#118a3a' : '#050507', nr, nm, k == '1+2' ? `${afl(s, 1)}1 ${afl(s, 2)}2` : afl(s, k) + k, LC(c) || SD.COL[c[0]]];
    if (m == 'SOLO') return [s.solo?.[c] ? '#4be04e' : LC(c) || (c[0] == 'C' ? '#6d93d6' : SD.COL[c[0]]), nr, nm, k == '1+2' ? `1 ${afl(s, 1)} 2 ${afl(s, 2)}` : `${k} ${afl(s, k)}`];
    if (m == 'SOLO CHOICE') return ['#41dede', nr, nm, 'SOLO ' + k]; if (m == 'GANG') return [SD.on(s, 'gang@' + c) ? '#d86ab4' : SD.COL[c[0]], nr, nm, 'GANG'];
    if (m == 'JOIN CG') return s.join ? c == s.join ? ['#5aa0f0', nr, nm, '✓'] : c[0] == 'C' ? ['#2f55a8', nr, nm, 'JOIN CG'] : [SD.members(s, s.join).includes(c) ? '#6db4ff' : '#2a4488', nr, nm, 'CG ' + s.join.slice(1)] : [c[0] == 'C' ? '#6db4ff' : '#2a4488', nr, nm, 'JOIN CG'];
    return ['#2f7a45', nr, nm, { 'ASSIGN FADERS': 'ASSIGN', 'SWAP FADERS': 'SWAP', 'MOVE FADERS': 'MOVE>>' }[m] || 'UNASSIGN'];
  }
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  function lcd(g, x, y, w, h, [bg, a, b, c, fr], lit = 1) {
    g.fillStyle = SD.cfg.frame || '#dfe3e4'; rr(g, x, y, w, h, h * .1); g.fill(); const p = h * .09, X = x + p, Y = y + p, w1 = w - 2 * p, h1 = h - 2 * p; g.fillStyle = '#15171a'; g.fillRect(X, Y, w1, h1); g.fillStyle = bg; g.fillRect(X + h * .03, Y + h * .03, w1 - h * .06, h1 - h * .06); if (fr) { g.strokeStyle = fr; g.lineWidth = h * .025; g.strokeRect(X + h * .04, Y + h * .04, w1 - h * .08, h1 - h * .08); }
    const n = parseInt((bg.length > 6 ? bg : '#888888').slice(1), 16), dark = ((n >> 16) * .3 + ((n >> 8) & 255) * .59 + (n & 255) * .11) < 105; g.fillStyle = dark ? '#f2f6ff' : '#15182a'; g.textBaseline = 'middle';
    const t = (s, cx, cy, z, al = 'center') => { g.textAlign = al; let f = z; do { g.font = `600 ${f}px Arial,Helvetica,sans-serif`; f *= .94; } while (g.measureText(s).width > w1 * .92 && f > 3); g.fillText(s, cx, cy); };
    if (a) t(a, X + w1 * .05, Y + h1 * .17, h * .2, 'left'); const L = b.split('|'); L.forEach((s, i) => t(s, X + w1 / 2, Y + h1 * (c || a ? .48 : L.length > 1 ? .33 + i * .34 : .5), h * (c || a ? .25 : .27))); if (c) t(c, X + w1 / 2, Y + h1 * .81, h * .22);
  }
  function row(g, w, h, s, d, base = '#1a1b1e', o = {}) { const P = w / 12, lw = P * (o.lw || .77); g.fillStyle = base; g.fillRect(0, 0, w, h); o.under?.(g, w, h); g.fillStyle = SD.cfg.frame || '#dfe3e4'; for (const [y, t] of o.bars || [[.43, .14]]) g.fillRect(o.from ?? 0, h * y, w - (o.from ?? 0) - (o.to ?? 0), h * t); for (let i = 0; i < 12; i++) lcd(g, i * P + (P - lw) / 2, h * .03, lw, h * .94, cell(s, d, i)); }
  const BC = { I: '#b6b2dc', G: '#d4686a', A: '#b48ac0', X: '#7cc0c4', C: '#6d93d6', B: '#8fbde6' };
  const bankCell = (s, d, i) => { const b = SD.cfg.banks[d][i], c = b[2].find(Boolean); if (SD.cfg.q && !SD.cfg.lcol) return c || b[0] ? [s.bank[d] == i ? '#8f7a12' : '#050507', '', b[0], b[1] || ' ', LC(c || 'I') || SD.COL[c?.[0]] || '#888'] : ['#050507', '', '', '']; return [s.bank[d] == i ? SD.cfg.v7 || SD.cfg.sd5 ? '#f2e022' : '#f0b02c' : c ? LC(c) || BC[c[0]] : '#c8ccd6', '', b[0], b[1] || ' ']; };
  function press(s, d, i) {
    s.lf = { ...ALL(), ...s.lf }; const m = mode(s, d), c = chans(s, d)[i];
    if (m == 'menu') { if (FN[i]) s.lf[d] = id(FN[i]); return id(FN[i]); }
    if (MSG[m]) { if (m == 'CLEAR BANK' && (i == 3 || i == 4)) { s.lf[d] = 'SOLO'; return i == 3 ? 'cleared' : 'SOLO'; } return m; } if (!c) return m;
    if (m == 'SOLO' || m == 'CREATE MULTI') { s.solo = { ...s.solo, [c]: !s.solo?.[c] }; } else if (m == 'SOLO CHOICE') s.sch = { ...s.sch, [c]: ((s.sch?.[c] ?? 0) + 1) % 3 }; else if (m == 'GANG') s.t['gang@' + c] = !SD.on(s, 'gang@' + c);
    else if (m == 'JOIN CG') { if (c[0] == 'C') s.join = c; else if (s.join) { const l = SD.members(s, s.join); s.cg = { C1: SD.members(s, 'C1'), C2: SD.members(s, 'C2'), ...s.cg, [s.join]: l.includes(c) ? l.filter(x => x != c) : [...l, c] }; } }
    return m;
  }
  const key = (s, d) => { s.lf = { ...ALL(), ...s.lf }; if (mode(s, d) == 'JOIN CG') { s.join = null; s.lf = { ...ALL(), [d]: 'menu' }; } else s.lf[d] = s.lf[d] == 'menu' ? 'SOLO' : 'menu'; };
  return { FN, row, lcd, cell, bankCell, press, key, mode };
})();
