/* Screen of the ACL 204, drawn after the pictures in manual V3.11, p. 8 to 21. Grid 128 x 36.
   State: { tc, big, mark:'A'|'M'|'L', off, bat, fps, warn, l2, r2, l3:[[text, highlighted]], l1, r3 } */
window.OLED = (c, w, h, o) => {
  const u = w / 128, F = "'Barlow Semi Condensed',Barlow,'Arial Narrow',Arial,sans-serif", on = '#19e9f0', T = (t, x, y, s = 9.4, a = 'left', col = on, wt = 500) => { c.fillStyle = col; c.font = `${wt} ${s * u}px ${F}`; c.textAlign = a; c.textBaseline = 'middle'; c.fillText(t, x * u, y * u); return c.measureText(t).width / u; }, R = (x, y, a, b, col = on) => { c.fillStyle = col; c.fillRect(x * u, y * u, a * u, b * u); };
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h); if (!o) return;
  const digits = (t, x, y, s, wt) => { c.font = `${wt} ${s * u}px ${F}`; const d = c.measureText('0').width / u, g = d * .52; for (const q of t) { const a = q == ':' ? g : d; T(q, x + a / 2, y, s, 'center', on, wt); x += a; } return x; };
  if (o.mark == 'L') { R(.5, 2.6, 4.6, 4, on); c.strokeStyle = on; c.lineWidth = .8 * u; c.beginPath(); c.arc(2.8 * u, 2.6 * u, 1.5 * u, Math.PI, 0); c.stroke(); } else if (o.mark) T(o.mark, .3, 3.6, 7.4);
  if (o.tc) { if (o.off) { digits(o.tc, 8, 5, 11.5, 400); T(o.off, 74, 4.4, 9); } else digits(o.tc, 8.5, 7.4, 17.5, 600); }
  if (o.bat !== false) { R(110, .4, 17.6, 6.6); R(108.6, 2.1, 1.6, 3); R(111.2, 1.6, 7.6, 4.2, '#000'); }
  if (o.fps) T(o.fps, 127.6, 13, 8.4, 'right'); if (o.warn) T('!', 104.5, 13, 9);
  if (o.l0) T(o.l0, .5, 5.4); if (o.l1) T(o.l1, .5, 14); if (o.l2) T(o.l2, .5, 21.6); if (o.r2) T(o.r2, 127.6, 21.6, 9.4, 'right');
  if (o.low) digits(o.low, 0, 29.6, 15, 600);
  let x = .6, z = 9.4; { c.font = `500 ${9.4 * u}px ${F}`; const all = (o.l3 || []).reduce((q, [t]) => q + c.measureText(t).width / u + 2.8, 0) - 2.8, max = o.r3 ? 80 : 126.5; if (all > max) z *= max / all; } for (const [t, hi] of o.l3 || []) { c.font = `500 ${z * u}px ${F}`; const m = c.measureText(t).width / u; if (hi) R(x - .6, 26.3, m + 1.4, 9.4); T(t, x, 31.1, z, 'left', hi ? '#000' : on); x += m + 2.8; }
  if (o.r3) T(o.r3, o.ant ? 118 : 127.6, 31.1, 9.4, 'right'); if (o.ant) { c.strokeStyle = on; c.lineWidth = .8 * u; c.beginPath(); for (const [a, b] of [[123.8, 35.4], [123.8, 28], [120.6, 27], [123.8, 31], [127, 27]]) a == 123.8 && b == 35.4 ? c.moveTo(a * u, b * u) : c.lineTo(a * u, b * u); c.stroke(); }
};
window.OLED0 = { tc: '02:34:41:19', mark: 'A', fps: '25F', l2: 'Video 1080I 50', r2: 'LNA', l3: [['ACN', 0], ['', 0], ['COM', 0]], r3: 'Jam  20', ant: 1 };
