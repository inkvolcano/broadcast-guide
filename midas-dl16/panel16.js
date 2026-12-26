/* The DL16 display window: 4 digits and status lights. Used by the 3D model and by the routing page. */
function panel16(g, W, H, s) {
  const k = W / 170, F = '"Barlow Semi Condensed",Barlow,Arial,sans-serif'; g.setTransform(k, 0, 0, k, 0, 0); g.fillStyle = '#121010'; g.fillRect(0, 0, 170, 64); g.fillStyle = '#171414'; g.fillRect(9, 26, 97, 35);
  const t = (a, x, y, al, max) => { g.fillStyle = '#efeeea'; g.font = `600 8.6px ${F}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(a, x, y, max); }, led = (x, y, c, w = 12) => { g.fillStyle = c || '#5b5150'; g.fillRect(x - w / 2, y - 2, w, 4); };
  t('AES50 NETWORK LINK', 53, 6, 'center', 86); t('A — PORT — B', 47, 21, 'center'); led(14, 14); led(73, 14); const L = s.l;
  [['HA LOCKED', 0], ['SN MASTER', L.includes('m') && '#49e06a'], ['SPLITTER', L.includes('s') && '#ffb32e'], ['OUT +16', L.includes('6') && '#ffb32e'], ['OUT +8', L.includes('8') && '#ffb32e']].forEach(([a, c], i) => { t(a, 149, 6 + i * 12.7, 'right', 44); led(158, 6 + i * 12.7, c); });
  const M = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', S: 'afgcd', P: 'abfge', C: 'adef', I: 'ef', n: 'ceg', d: 'bcdeg', b: 'cdefg', A: 'abcefg', B: 'cdefg', ' ': '' }, Q = { a: [0, 0, 1, 0], d: [0, 1, 1, 1], g: [0, .5, 1, .5], f: [0, 0, 0, .5], b: [1, 0, 1, .5], e: [0, .5, 0, 1], c: [1, .5, 1, 1] };
  const str = s.d || '    ', n = str.replace('.', '').length; let i = Math.max(0, 4 - n); const w = 12, h = 26, x0 = 17, y0 = 30.5, sk = v => (1 - v) * 2.6; if (n > 4) i = 0;
  const step = n > 4 ? 18 : 22.5;
  for (const ch of str) { if (ch == '.') { g.fillStyle = '#ffa82a'; g.fillRect(x0 + i * step - 6, y0 + h - 2, 3, 3); continue; } for (const q in Q) { const on = M[ch]?.includes(q), [a, b, c, d] = Q[q], X = x0 + i * step; g.strokeStyle = on ? '#ffa82a' : '#241813'; g.lineWidth = 2.9; g.beginPath(); if (b == d) { g.moveTo(X + sk(b) + 2, y0 + b * h); g.lineTo(X + w + sk(b) - 2, y0 + b * h); } else { g.moveTo(X + a * w + sk(b), y0 + b * h + 2); g.lineTo(X + a * w + sk(d), y0 + d * h - 2); } g.stroke(); } i++; }
}
