/* Monitor picture of the Hitachi DK-H200: 24 letters on 12 lines, after the pictures in the manual (p. 6, 10, 22 to 28). */
window.SKVF = (c, w, h, o) => {
  c.setTransform(w / 640, 0, 0, h / 360, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, 360); [[0, '#6f7a84'], [.52, '#b5b1a6'], [.56, '#57584f'], [1, '#2b2c29']].forEach(q => g.addColorStop(...q)); c.fillStyle = g; c.fillRect(0, 0, 640, 360);
  c.fillStyle = '#4a4d50'; for (const [x, y, a] of [[60, 120, 70], [140, 84, 54], [205, 134, 90], [420, 104, 60], [490, 140, 80]]) c.fillRect(x, y, a, 196 - y);
  if (o.bars) ['#c0c0c0', '#c0c000', '#00c0c0', '#00c000', '#c000c0', '#c00000', '#0000c0'].forEach((q, i) => { c.fillStyle = q; c.fillRect(i * 640 / 7, 0, 640 / 7 + 1, 360); });
  const X = 62, Y = 40, CW = 22, RH = 24.4, T = (t, col, row, max) => { c.font = '700 23px "Courier New",Courier,monospace'; c.textBaseline = 'middle'; c.textAlign = 'center'; c.lineJoin = 'round'; [...t].forEach((q, i) => { if (q == ' ') return; const x = X + (col + i) * CW, y = Y + row * RH; if (q == '■') { c.fillStyle = '#fff'; c.fillRect(x - 8, y - 9, 16, 17); return; } if (q == '◆') { c.fillStyle = '#fff'; c.fillRect(x - 8, y - 9, 16, 17); c.fillStyle = '#000'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 1.5, y - 5); c.lineTo(x + s * 6.5, y - .5); c.lineTo(x + s * 1.5, y + 4); c.fill(); } return; } c.lineWidth = 3.4; c.strokeStyle = '#111'; c.strokeText(q, x, y); c.fillStyle = '#fff'; c.fillText(q, x, y); }); };
  if (o.rows) o.rows.forEach((r, i) => T(r, 0, i)); else if (o.st) { const s = o.st; T(s.ext, 1, 0); T(s.sh, 5, 0); T(s.zoom, 13, 0); T(s.focus, 19, 0); T(s.nd, 1, 11.6); T(s.wb, 4, 11.6); T(s.gain, 6, 11.6); T(s.iris, 19, 11.6); if (s.msg) s.msg.forEach((m, i) => T(m, Math.max(0, Math.min(6, 24 - m.length)), 4 + i)); }
  c.setTransform(1, 0, 0, 1, 0, 0);
};
window.SKVF0 = { st: { ext: '', sh: '', zoom: '', focus: '', nd: '1A', wb: 'M', gain: '', iris: 'F8.0' } };
