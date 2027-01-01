/* Display of the Cube 155, after the pictures in the quick start guide. st = {s: screen, sel: line, live, pw} */
const CUBE_MENUS = { menu: ['Main Menu', ['A/V Setup', 'Network Setup', 'System']], net: ['Network Select', ['Status', 'Configure']], wifi: ['WiFi Configuration', ['Mode', 'Scan', 'Manual']], mode: ['WiFi Mode', ['Infrastructure', 'Master', 'Disabled']], scan: ['Select WiFi Network:', ['Network 1', 'Network 2', 'Network 3']], apply: ['Configure Network?', ['Yes', 'No']], dmenu: ['Main Menu', ['Decoder Setup', 'Output Setup', 'System']], dec: ['Decoder Setup', ['Automatic', 'RTP/RTSP', 'MPEG TS']], strm: ['Stream', ['Cube 1', 'Cube 2', 'Cube 3']], out: ['Output Setup', ['Resolution', 'Audio', 'Stereo Mode']] };
function CUBE155_OLED(c, w, h, st) {
  const S = st || {}, u = w / 132, C = '#7cc4ff'; c.fillStyle = '#030406'; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = C; c.textBaseline = 'middle';
  const f = (t, x, y, a = 'left') => { c.font = `600 ${8.6 * u}px "Courier New", monospace`; c.textAlign = a; c.fillText(t, x * u, y * u); }, bar = t => { c.font = `600 ${8.6 * u}px "Courier New", monospace`; c.fillRect(1 * u, .4 * u, c.measureText(t).width + 3 * u, 7.6 * u); c.fillStyle = '#030406'; f(t, 2, 4.6); c.fillStyle = C; };
  const home = () => { c.beginPath(); [[119, 5], [123.5, .8], [128, 5], [126.5, 5], [126.5, 8.6], [120.5, 8.6], [120.5, 5]].forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * u, y * u)); c.fill(); };
  const M = CUBE_MENUS[S.s];
  if (M) { bar(M[0]); if (S.s != 'scan' && S.s != 'apply') home(); M[1].forEach((t, i) => { const y = 12.6 + i * 7.6; f(((S.sel || 0) == i ? '>' : ' ') + t, 2, y); if (S.s == 'scan') { f([100, 75, 54][i], 119, y, 'right'); if (i != 1) { c.fillRect(122 * u, (y - .8) * u, 6 * u, 4 * u); c.lineWidth = u; c.strokeRect(123.5 * u, (y - 3.4) * u, 3 * u, 3 * u); } } }); return; }
  if (S.s == 'pass') { bar('Network Password:'); f('***a_____________', 2, 21); return; }
  if (S.s == 'stat') { bar('WiFi Status'); home(); f('WiFi:', 2, 20.2); f('Network 1', 130, 20.2, 'right'); f('IP:', 2, 27.8); f('192.168.1.50', 130, 27.8, 'right'); return; }
  c.lineWidth = .9 * u; c.strokeRect(2 * u, 1.4 * u, 12 * u, 6.4 * u); c.fillRect(15 * u, 3.4 * u, 1.2 * u, 2.4 * u); for (let i = 0; i < 4; i++) c.fillRect((3.8 + i * 2.4) * u, 3 * u, 1.4 * u, 3.2 * u);
  for (const r of [2.2, 4.4, 6.6]) { c.beginPath(); c.arc(28 * u, 7.6 * u, r * u, -2.4, -.75); c.stroke(); } c.fillRect(27.3 * u, 6.6 * u, 1.5 * u, 1.5 * u);
  if (S.live) { f('Online', 130, 5, 'right'); f('URL: teradek.tv', 2, 17.5); f('1080p30 2.0Mbps', 2, 26.5); } else { f('Stream: RTSP', 2, 18.5); f('unknown 2.0Mbps', 2, 27); }
}
