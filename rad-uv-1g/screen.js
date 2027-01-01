/* Displays of the Radio Active Designs UV-1G: letters on a grid, as in the pictures of the user manual.
   s = { rows: text lines, box: [[row, first column, columns, more height]], side: [upper, lower word] (base only), tri: [up, down], bars: [[row, column, 0 to 5]], gauge: [row, 0 to 11], splash, off, dark } */
function uvDraw(g, w, h, s, base) {
  const C = base ? 32 : 22, L = base ? 4 : 3, ch = w / (C + 1), lh = h / (L + .35), ox = ch * .5, oy = lh * .18, INK = '#23281f';
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = s.off || s.dark ? '#8d968a' : '#d4dfcd'; g.fillRect(0, 0, w, h); if (s.off) return;
  const fs = Math.min(ch / .6, lh * .98), T = (t, x, y) => { g.fillStyle = INK; g.font = `700 ${fs}px "Courier New",Courier,"Liberation Mono",monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; [...String(t)].forEach((c, i) => g.fillText(c, ox + (x + i + .5) * ch, oy + (y + .54) * lh)); }, R = (x, y, a, b) => { g.fillStyle = INK; g.fillRect(x, y, a, b); };
  if (s.splash) { ['RADIO', 'ACTIVE', 'DESIGNS . . .'].forEach((t, i) => T(t, base ? 12 : 8, i + (base ? .5 : 0))); return; }
  const X = base ? 7 : 0; if (base) { R(ox + 6.25 * ch, 0, Math.max(1, ch * .1), h); T(s.side[0], .3, 0); T(s.side[1], .3, 3); }
  s.rows.forEach((t, i) => T(t, X, i)); const lw = Math.max(1, ch * .1);
  for (const [r, c, n] of s.box || []) { g.strokeStyle = INK; g.lineWidth = lw; g.strokeRect(ox + (X + c - .12) * ch, oy + (r + .03) * lh, (n + .24) * ch, lh * .94); }
  const tri = (x, y, d) => { g.fillStyle = INK; g.beginPath(); g.moveTo(x - ch * .55, y); g.lineTo(x + ch * .55, y); g.lineTo(x, y + d * lh * .38); g.fill(); };
  if (s.tri) { const x = base ? w - ch * .9 : ox + 11 * ch; if (s.tri[0]) tri(x, base ? lh * .7 : oy + lh * .72, -1); if (s.tri[1]) tri(x, base ? h - lh * .65 : oy + lh * 2.35, 1); }
  for (const [r, c, n] of s.bars || []) for (let i = 0; i < 5; i++) { const a = ox + (X + c + i * .85) * ch, b = lh * (.2 + i * .13), y = oy + (r + .85) * lh - b; if (i < n) R(a, y, ch * .6, b); else { g.strokeStyle = INK; g.lineWidth = lw; g.strokeRect(a + lw / 2, y, ch * .6 - lw, b); } }
  if (s.gauge) { const [r, n] = s.gauge, x = ox + (X + .1) * ch, W = 12.6 * ch, y = oy + (r + .08) * lh, H = lh * .84; g.strokeStyle = INK; g.lineWidth = lw; g.strokeRect(x, y, W, H); for (let i = 0; i < n; i++) R(x + ch * .35 + i * ch * 1.09, y + H * .14, ch * .82, H * .72); }
}
