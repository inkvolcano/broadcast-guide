/* Displays of the RT units, drawn from the photos in the reference guide (pages 4, 5, 13, 14, 16, 18). State st.rt = {u, on, bright, title, lines} */
function RT_OLED(c, w, h, st, id) {
  const S = (st && st.rt && st.rt.u == id && st.rt) || {}, u = w / 128; c.fillStyle = '#030304'; c.fillRect(0, 0, w, h); if (S.on === 0 || S.bright == 'OFF') return;
  const C = S.bright == 'NIGHT' ? '#6e7276' : '#eef2f6', f = (t, x, y, px = 8, a = 'left', b = 600) => { c.font = `${b} ${px * u}px "Courier New", monospace`; c.textAlign = a; c.fillText(t, x * u, y * u); }, box = (t, x, y, bw) => { c.fillStyle = C; c.beginPath(); c.roundRect((x - bw / 2) * u, (y - 4.6) * u, bw * u, 9.2 * u, 1.2 * u); c.fill(); c.fillStyle = '#030304'; f(t, x, y + .3, 8.4, 'center', 700); c.fillStyle = C; };
  c.fillStyle = c.strokeStyle = C; c.textBaseline = 'middle';
  const batt = (x, y) => { c.fillRect(x * u, (y - 2.3) * u, 8 * u, 4.6 * u); c.fillRect((x + 8) * u, (y - 1) * u, 1.2 * u, 2 * u); }, ant = (x, y) => { c.lineWidth = .8 * u; for (const r of [2, 4]) { c.beginPath(); c.arc((x + 4) * u, y * u, r * u, Math.PI * .75, Math.PI * 1.25); c.stroke(); } c.fillRect((x + 4.4) * u, (y - 2.4) * u, .9 * u, 5 * u); c.fillRect((x + 3.2) * u, (y - 2.4) * u, 3.4 * u, .9 * u); };
  if (id == 'mdrx') { f('BATTERY', 5, 18, 8.6); f('15.8', 52, 21, 16); f('V', 93, 26, 8); ant(97, 7); f('C23', 106, 7, 8.6); f('MOTORS', 5, 36, 8.6); f('FIZ', 54, 38, 18); box('CAM', 36, 56, 23); box('MOTS', 73, 56, 27); box('LINK', 108, 56, 27); return; }
  batt(3, 6); f('100%', 14, 6.5, 8.4);
  if (id == 'ctrl1') { f('F', 45, 6.5, 8.4); ant(93, 6.5); f('CH05', 102, 6.5, 8.4); f('F', 19, 23, 8.6); f('4', 45, 32, 27); f('\u2019', 61, 24, 15); f('8', 80, 32, 27); f('\u201d', 97, 24, 13); c.fillStyle = C; c.fillRect(3 * u, 51.4 * u, 11 * u, 9.2 * u); c.fillStyle = '#030304'; c.save(); c.translate(8.5 * u, 56 * u); c.rotate(Math.PI / 4); c.fillRect(-2.2 * u, -2.2 * u, 4.4 * u, 4.4 * u); c.restore(); c.fillStyle = C; box('CAL', 34, 56, 26); box('DISP', 69, 56, 27); box('MOTS', 104, 56, 27); return; }
  ant(97, 6.5); f('C23', 106, 6.5, 8.4);
  if (id == 'ctrl3') { f('F', 18, 28, 8.6); f('20', 48, 32, 19); f('\u2019', 71, 28, 12); f('0', 86, 32, 19); f('\u201d', 97, 28, 11); box('OLED', 28, 56, 26); box('LINK', 64, 56, 26); box('AXIS', 98, 56, 26); return; }
  f('F', 3, 19, 8.4); f('424', 26, 24, 17); f('I', 80, 19, 8.4); f('98', 102, 24, 17); f('Z', 3, 42, 8.4); f('0', 30, 42, 8.4); f('Z.SPEED', 60, 42, 8.4); f('99', 108, 42, 8.4); box('MAG', 29, 57, 21); box('EDGE', 66, 57, 26); box('FOCUS', 105, 57, 31);
}
