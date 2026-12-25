/* Practice front panel of the LC300. What the buttons do: user manual 1.7, pages 6, 9, 21 and 39. */
const $ = i => document.getElementById(i), S = { on: 1, rec: 0, str: 0, sc: 0, turn: 0 }, F = 'fill="none" stroke="#111" stroke-width="2"';
const IC = { record: `<circle cx="20" cy="20" r="10" ${F}/><circle cx="20" cy="20" r="5"/>`, pause: '<rect x="12" y="10" width="5" height="20"/><rect x="23" y="10" width="5" height="20"/>', stream: `<circle cx="20" cy="20" r="2.6"/><g ${F}><path d="M25 15a7 7 0 0 1 0 10M29 11a12 12 0 0 1 0 18M15 15a7 7 0 0 0 0 10M11 11a12 12 0 0 0 0 18"/></g>`, scenes: `<rect x="7" y="9" width="23" height="17" rx="2" ${F}/><rect x="18" y="19" width="16" height="12" rx="2"/>` };
$('keys').innerHTML = [['record', 'RECORD'], ['pause', 'PAUSE'], ['stream', 'STREAM'], ['scenes', 'SCENES']].map(([k, t]) => `<button data-k="${k}"><svg viewBox="0 0 40 40" aria-hidden="true">${IC[k]}</svg>${t}</button>`).join('');
$('kbd').innerHTML = LC300V.map((q, i) => `<button data-k="v${i}">${q[0]}</button>`).join('');
const say = (b, t, p = 6) => { $('say').innerHTML = `<b>${b}</b>${t}<br>${[].concat(p).map(q => `<a href="${LUMURL}#page=${q}" target="_blank" rel="noopener">Manual page ${q}</a>`).join('')}`; };
/* the five scenes from the factory (page 21): [channel, x, y, w, h] in a 320 x 180 picture */
const SCN = [['#000', [[1, 0, 0, 320, 180]]], ['#000', [[1, 0, 0, 320, 180], [2, 234, 134, 78, 40]]], ['#9fd3b9', [[1, 6, 46, 152, 86], [2, 162, 46, 152, 86]]], ['#0b2a4a', [[1, 0, 30, 214, 122], [2, 218, 30, 102, 58], [3, 218, 94, 102, 58]]], ['#16181d', [[1, 0, 0, 159, 89], [2, 161, 0, 159, 89], [3, 0, 91, 159, 89], [4, 161, 91, 159, 89]]]], COL = ['', '#2f5f86', '#6b4a7a', '#3f6e4d', '#8a5a34'];
function draw() { document.querySelectorAll('#keys button').forEach(b => { const k = b.dataset.k; b.setAttribute('aria-pressed', !!(k == 'record' ? S.rec : k == 'pause' ? S.rec == 2 : k == 'stream' ? S.str : 0)); });
  const [bg, A] = SCN[S.sc]; $('pgm').innerHTML = !S.on ? '' : `<g transform="translate(0 30)"><rect width="320" height="180" fill="${bg}"/>` + A.map(([n, x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${COL[n]}" stroke="#fff" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + h / 2 + 8}">${n}</text>`).join('') + '</g>';
  try { parent.postMessage({ sim: { h: $('w').offsetHeight, state: { on: S.on, sc: S.sc, turn: S.turn } } }, '*'); } catch (e) {} }
function press(k) {
  if (k == 'reset!') { Object.assign(S, { on: 1, rec: 0, str: 0, sc: 0 }); say('Reset', 'You held the small Reset button for 3 seconds. The recorder is reset, also the password.', [6, 39]); return draw(); }
  if (k == 'power') { S.on ^= 1; if (!S.on) S.rec = S.str = 0; say(S.on ? 'Power on' : 'Power off', S.on ? 'The display shows the program picture.' : 'Press the power button to switch the recorder on.'); return draw(); }
  if (k[0] == 'v') { const q = LC300V[+k.slice(1)]; say('MultiView menu: ' + q[0], q[1], 9); return draw(); }
  if (!S.on) { say('The recorder is off', 'Press the power button first.'); return draw(); }
  if (k == 'left' || k == 'right') { S.turn += k == 'right' ? 1 : -1; say('Knob turned', 'Turning goes through the menu on the display and changes a value. The manual does not show this menu.'); }
  if (k == 'press') say('Knob pressed', 'Pressing confirms your choice in the menu. The manual does not show this menu.');
  if (k == 'record') { S.rec = S.rec ? 0 : 1; S.rec ? say('Recording', 'Press RECORD again to stop, or PAUSE to pause.') : say('Recording stopped', 'The file is on the disk.'); }
  if (k == 'pause') { if (!S.rec) say('Not recording', 'Start the recording first.'); else { S.rec = S.rec == 2 ? 1 : 2; S.rec == 2 ? say('Recording paused', 'Press PAUSE again to go on.') : say('Recording again', 'The recording goes on.'); } }
  if (k == 'stream') { S.str ^= 1; S.str ? say('Streaming', 'Press again to stop.') : say('Streaming stopped', 'Press STREAM to start again.'); }
  if (k == 'scenes') { S.sc = (S.sc + 1) % 5; say('Scene00' + (S.sc + 1), 'Each press shows the next scene. These are the five scenes from the factory.', [6, 21]); }
  draw(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b && $('w').contains(b)) press(b.dataset.k); });
addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) return; if (g.act) return press(g.act); if (!g.go || !g.go.startsWith('k:')) return; Object.assign(S, { on: 1, rec: 0, str: 0, sc: 0 }); g.go.slice(2).split(',').forEach(press); });
addEventListener('resize', draw); say('Try the front panel', 'Press the buttons. The display shows the program picture. Each number is a channel.'); draw(); document.fonts && document.fonts.ready.then(draw);
