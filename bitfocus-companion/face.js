/* Draws one Companion button as in the user guide's pictures. c = { k: kind, t: text, bg, loc: 'page/row/col', on: pressed }. dev = as on a device or emulator */
function CompFace(d, w, h, c, dev) {
  const Y = '#ffc600'; d.save(); d.scale(w / 100, h / 100); d.fillStyle = '#000'; d.fillRect(0, 0, 100, 100); d.textAlign = 'center'; d.textBaseline = 'middle'; d.lineCap = d.lineJoin = 'round';
  const T = (t, y, s, col = '#fff', b = 400, it = '') => { let z = s; do d.font = `${it} ${b} ${z}px Arial,sans-serif`; while (d.measureText(t).width > 94 && --z > 6); d.fillStyle = col; d.fillText(t, 50, y); }, L = (...p) => { d.beginPath(); p.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)); d.stroke(); };
  const bar = col => { if (c.on) { d.fillStyle = Y; d.fillRect(0, 0, 100, 17); } d.font = '400 13px Arial,sans-serif'; d.textAlign = 'left'; d.fillStyle = c.on ? '#000' : col; d.fillText(c.loc, 6, 9); d.textAlign = 'center'; d.strokeStyle = col; d.lineWidth = 1.6; L([0, 18], [100, 18]); };
  if (c.k == 'empty') { if (dev) bar('#33322e'); else T(c.loc.split('/').slice(1).join('/'), 50, 34, '#2b2b2b', 700); }
  else if (c.k == 'up' || c.k == 'down') { d.fillStyle = '#111'; d.fillRect(0, 0, 100, 100); const u = c.k == 'up'; d.strokeStyle = '#fff'; d.lineWidth = 4; u ? L([37, 45], [50, 32], [63, 45]) : L([37, 56], [50, 69], [63, 56]); T(u ? 'UP' : 'DOWN', u ? 63 : 38, 15, Y); }
  else if (c.k == 'pnum') { d.fillStyle = '#111'; d.fillRect(0, 0, 100, 100); if (c.t == 'PAGE') { T('PAGE', 33, 15, Y); T(c.loc.split('/')[0], 60, 26); } else T(c.t, 50, 24); }
  else { d.fillStyle = c.bg || '#000'; d.fillRect(0, 0, 100, 100); d.fillStyle = '#000'; d.fillRect(0, 0, 100, 18);
    if (c.k == 'gauge') { d.strokeStyle = '#143a14'; d.lineWidth = 7; d.beginPath(); d.arc(50, 59, 29, 0, 7); d.stroke(); d.strokeStyle = '#0be00b'; d.beginPath(); d.arc(50, 59, 29, 2.2, 7.1); d.stroke(); T(c.t, 60, 19); }
    else if (c.k == 'mic') { d.fillStyle = '#0f1820'; d.fillRect(0, 18, 100, 82); d.fillStyle = '#25323f'; d.strokeStyle = '#3f566d'; d.lineWidth = 4; d.beginPath(); d.roundRect(8, 26, 84, 68, 8); d.fill(); d.stroke(); T('MIC 1', 37, 15, '#fff', 700); T('-12 dB', 57, 15, '#fff', 400, 'italic'); const g = d.createLinearGradient(14, 0, 86, 0); g.addColorStop(0, '#0ac80a'); g.addColorStop(.65, '#ffc800'); g.addColorStop(.85, '#c01010'); d.fillStyle = g; d.fillRect(14, 73, 72, 13); }
    else { const l = (c.t || '').split('\n'), s = l.length > 1 ? 27 : c.s || 26; l.forEach((x, i) => T(x, 59 + (i - (l.length - 1) / 2) * 25, s)); if (c.k == 'bar') { d.fillStyle = '#0ab80a'; d.fillRect(7, 85, 86, 10); } }
    bar(Y); }
  d.restore();
}
/* The example page of the user guide, 'Buttons' */
const CompPage = { '0/0': { k: 'up' }, '1/0': { k: 'pnum' }, '2/0': { k: 'down' }, '0/1': { k: 'text', t: 'Camera\n1', cam: 1 }, '0/2': { k: 'text', t: 'Camera\n2', cam: 2 }, '0/3': { k: 'text', t: 'Camera\n3', cam: 3 }, '0/4': { k: 'text', t: 'Camera\n4', cam: 4 }, '1/1': { k: 'text', t: 'CUT', bg: '#262626', s: 38 }, '1/2': { k: 'gauge', t: '-12 dB' }, '1/3': { k: 'ref', src: '1/0/1' }, '1/4': { k: 'text', t: 'Jane\nSmith' }, '1/5': { k: 'mic' }, '1/6': { k: 'bar', t: 'CAM 2', s: 20 } };
