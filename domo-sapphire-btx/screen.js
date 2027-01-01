/* Side display of the Sapphire-BTX, as pictured on pages 4-10 to 4-12 of the setup guide. */
function SB_OLED(c, w, h, st) {
  const S = Object.assign({ on: 1, scr: 'status', cur: 0, hz: '2.225', mw: '10mW', rf: 1, fmt: '1080p60', name: 'BWS Sapphire' }, st && st.sb), u = w / 128, C = '#eef3ff';
  c.fillStyle = '#020204'; c.fillRect(0, 0, w, h); if (!S.on || S.scr == 'sleep') return;
  c.fillStyle = c.strokeStyle = C; c.textBaseline = 'middle';
  const f = (t, x, y) => { c.font = `600 ${9.6 * u}px "Courier New", "Liberation Mono", monospace`; c.textAlign = 'left'; const m = c.measureText('0').width || 1; [...String(t)].forEach((q, i) => { c.save(); c.translate((x + i * 6) * u, y * u); c.scale(6 * u / m, 1); c.fillText(q, 0, 0); c.restore(); }); };
  f('Video: ERR', 4, 58); c.lineWidth = u; c.strokeRect(81 * u, 54.5 * u, 8 * u, 7 * u); c.fillRect(89.5 * u, 56.5 * u, 1.5 * u, 3 * u); for (let i = 0; i < 3; i++) c.fillRect((82.6 + i * 2.2) * u, 56 * u, 1.3 * u, 4 * u); f('11.4V', 95, 58);
  if (S.scr == 'status') { f(S.name.slice(0, 20), 4, 6); f('Frequency: ' + S.hz + ' GHz', 1, 20); f('RF Status: ' + S.mw, 1, 29); f('Format:' + S.fmt, 4, 45); return; }
  f(S.hz + ' GHz', 4, 6); f(S.rf ? 'RF:On' : 'RF:Off', 84, 6);
  if (S.scr == 'unit') { f('UNIT NAME', 4, 24); f(S.name.slice(0, 18), 16, 34); return; }
  const L = { menu: ['STATUS', 'CONFIG', 'UNIT'], config: ['VIDEO', 'AUDIO', 'SERVICE', 'TX'], config2: ['CAMERA', 'IP'] }[S.scr] || [];
  L.forEach((t, i) => f(t, i < 2 ? 14 : 72, i % 2 ? 36 : 26)); f('>', S.cur < 2 ? 4 : 62, S.cur % 2 ? 36 : 26); c.fillRect(58 * u, 21 * u, u, 19 * u);
}
