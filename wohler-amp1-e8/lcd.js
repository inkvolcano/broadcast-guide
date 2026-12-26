/* The 2-line display of the Wohler AMP1-E8, used by the 3D model and the practice panel. Layouts: AMPx-E8 User Guide, Revision G, pages 11, 12, 28 to 40, 53 and 59 to 65.
   S.lcd = { l, c, r } for line 1 or a text; line 2 a text, or { l, r, lock, dd }. lock = four pairs, true when locked. dd = letter after the Dolby sign. */
const E8LCD = {
  first: { on: true, a: { l: 'MIX', c: 'AES1', r: 'MIX' }, b: { lock: [1, 1, 0, 0] } },
  draw(c, w, h, L) {
    const u = w / 100, F = z => `600 ${z * u}px "DejaVu Sans Mono",Consolas,Menlo,monospace`, INK = '#04240f'; c.fillStyle = '#00c04b'; c.fillRect(0, 0, w, h); if (!L) return; c.fillStyle = INK; c.textBaseline = 'middle';
    const y1 = h * .29, y2 = h * .71, t = (s, x, y, al, z = 9.2) => { c.font = F(z); c.textAlign = al; const m = c.measureText(s).width, mx = 95 * u; c.save(); c.translate(x * u, y); if (m > mx) c.scale(mx / m, 1); c.fillText(s, 0, 0); c.restore(); };
    const line = (q, y) => { if (!q) return; if (typeof q == 'string') return t(q, 50, y, 'center'); if (q.l) t(q.l, 3, y, 'left'); if (q.c) t(q.c, 50, y, 'center'); if (q.r) t(q.r, 97, y, 'right'); if (q.block != null) c.fillRect((q.block - 2.7) * u, y - 5.4 * u, 5.4 * u, 10.6 * u);
      if (q.lock) q.lock.forEach((on, i) => { const x = 39 + i * 7; if (on) { t(String(i * 2 + 1), x - 1, y - 2.6 * u, 'center', 5.6); t(String(i * 2 + 2), x + 1.6, y + 2.8 * u, 'center', 5.6); } else t('-', x, y, 'center', 9.2); });
      if (q.dd) { c.fillRect(82 * u, y - 3.8 * u, 9 * u, 7.6 * u); c.fillStyle = '#00c04b'; for (const e of [-1, 1]) { c.beginPath(); c.arc((86.5 + e * 3.9) * u, y, 2.9 * u, e < 0 ? -Math.PI / 2 : Math.PI / 2, e < 0 ? Math.PI / 2 : Math.PI * 1.5); c.fill(); } c.fillStyle = INK; t(q.dd, 97, y, 'right'); } };
    line(L.a, y1); line(L.b, y2);
  }
};
/* Level meters: the levels are those in the photo on page 9 (lit segments from below, and the separate peak dot), 25 segments. They do not move. */
const E8MET = { lv: [18, 17, 15, 13, 11, 16, 8, 17], pk: [22, 21, 19, 17, 14, 17, 11, 19],
  col: i => i < 13 ? '#25b552' : i < 18 ? '#f0a51e' : '#e52b2b',
  draw(c, w, h, ch, sp, flash) { c.fillStyle = '#060607'; c.fillRect(0, 0, w, h); const n = 25, g = h * .012, sh = (h - g * (n + 1)) / n; for (let i = 0; i < n; i++) { const top = i == n - 1, on = i < E8MET.lv[ch] || i == E8MET.pk[ch]; c.fillStyle = top ? (sp == 1 || sp == 2 && !flash ? '#25d95c' : sp == 3 || sp == 2 ? '#ffa91f' : '#6f7073') : on ? E8MET.col(i) : '#6f7073'; c.fillRect(w * .1, h - g - (i + 1) * sh - i * g, w * .8, sh); } } };
