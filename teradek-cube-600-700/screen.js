/* Front display of the Cube: the start screen (cover and page 4) and the list of WiFi networks (page 6). */
function CB_OLED(c, w, h, st) {
  const S = (st && st.cb) || {}, u = w / 192, C = '#a9d2ff'; c.fillStyle = '#040509'; c.fillRect(0, 0, w, h); if (S.on === 0) return; c.fillStyle = c.strokeStyle = C; c.textBaseline = 'middle';
  const f = (t, x, y, a = 'left', px = 11.2) => { c.font = `600 ${px * u}px "Courier New", monospace`; c.textAlign = a; c.fillText(t, x * u, y * u); };
  if (S.scr == 'nets') { f('Networks:', 3, 6.5); ['Your network', 'Another network', 'Guest'].forEach((t, i) => { const y = 18 + i * 11.2; c.lineWidth = 1.1 * u; c.strokeRect(5 * u, (y - 1) * u, 7 * u, 5 * u); c.beginPath(); c.arc(8.5 * u, (y - 1) * u, 2.4 * u, Math.PI, 0); c.stroke(); if (S.sel == i || (S.sel == null && !i)) { const m = (c.font = `600 ${11.2 * u}px "Courier New", monospace`, c.measureText(t).width); c.fillRect(15 * u, (y - 5.4) * u, m + 3 * u, 10.8 * u); c.fillStyle = '#040509'; f(t, 16.5, y); c.fillStyle = C; } else f(t, 16.5, y); }); return; }
  c.lineWidth = 1.2 * u; const pl = p => { c.beginPath(); p.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * u, y * u)); c.stroke(); };
  pl([[6, 5], [2.5, 8.5], [6, 12]]); pl([[13, 5], [16.5, 8.5], [13, 12]]); for (const x of [6.8, 9.2, 11.6]) c.fillRect(x * u, 7.9 * u, 1.3 * u, 1.3 * u);
  c.strokeRect(21 * u, 2.5 * u, 15 * u, 11 * u); f('AP', 28.5, 8.6, 'center', 9.5); f(S.live ? 'Live' : 'Ready', 190, 8, 'right');
  pl([[79, 5], [74, 5], [72, 8], [74, 11], [79, 11]]); pl([[82, 5], [87, 5], [89, 8], [87, 11], [82, 11]]); pl([[76.5, 8], [84.5, 8]]);
  f('Core: Teradek', 2, 27); f('1920x1080p60 2Mbps', 2, 37.5);
}
