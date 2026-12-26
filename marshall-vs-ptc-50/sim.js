/* Practice panel of the VS-PTC-50. The display shows only what the manual pictures (pages 4 to 7); everything else is said in words. */
{
const $ = i => document.getElementById(i), c = $('cv').getContext('2d'), P = PTC50; let S = { ...P.START }, typed = '', t0 = 0, held = 0, idle = 0, cfg = {};
/* protocol and baud rate belong to one camera number */
const load = i => { const q = cfg[i] || [P.START.pr, P.START.br]; S.pr = q[0]; S.br = q[1]; }, keep = () => { if (S.sid > 255) { cfg = {}; for (let i = 0; i <= 256; i++) cfg[i] = [S.pr, S.br]; } else cfg[S.sid] = [S.pr, S.br]; };
const post = () => { try { parent.postMessage({ sim: { h: $('w').offsetHeight + 2, state: { lcd: { ...S } } } }, '*'); } catch (e) {} };
const say = (t, x) => { $('say').innerHTML = '<b></b><p></p>'; $('say').firstChild.textContent = t; $('say').lastChild.textContent = x; };
const draw = () => { P.paint(c, 960, 240, S); $('ty').textContent = typed ? 'Typed number: ' + typed + '. The manual does not picture it on the display.' : ''; post(); };
const to = (m, o) => Object.assign(S, { m, dim: 0 }, o);
const wake = () => { S.dim = 0; clearTimeout(idle); idle = setTimeout(() => { if (S.m == 'home') { S.dim = 1; typed = ''; draw(); } }, 30000); };
const ONE = {
  tele: ['Tele', 'Zooms in. The subject gets larger.'], wide: ['Wide', 'Zooms out. The subject gets smaller.'], near: ['Near', 'Focuses closer.'], far: ['Far', 'Focuses farther away.'], open: ['Open', 'Opens the iris: a brighter picture.'], close: ['Close', 'Closes the iris: a darker picture.'],
  esc: ['Esc', 'Goes back or leaves the setup. On this screen there is nothing to leave.']
};
const NUM = { preset: ['Preset', n => `Saves the position and zoom of the camera as preset ${n}.`, 'Type a number first, then press Preset. That saves the position and zoom under that number.'], shot: ['Shot', n => `The camera goes to preset ${n}.`, 'Type a number first, then press Shot. The camera goes to that preset.'] };
const inSetup = () => !['home', 'rec', 'stop'].includes(S.m);
const WHERE = {
  pw: ['Password', 'Type the password with the number keys and press the joystick. From the factory it is 8888.'], ptz: ['Setup', 'Press the joystick to open PTZ setup, for the protocol and baud rate of a camera. Down goes to system setup.'], sys: ['Setup', 'Press the joystick to open system setup: language, password, key tone, key backlight and factory reset.'],
  id: ['Camera number', 'Left and right choose the camera number. One step left of 001 is 0-255, which sets all cameras the same. Then press the joystick.'], pr: ['Protocol', 'Left and right choose Pelco D, Pelco P, HIK or DAHUA. Choose the same as in the camera. Then press the joystick.'], br: ['Baud rate', 'Left and right choose 2400 to 38400. Choose the same as in the camera. Press the joystick to finish. Esc leaves the setup.'],
  lang: ['Language', 'Chinese or English. The next choices, password setup, key tone and key backlight, are listed in the manual without a picture of their screens. Down goes to the factory reset.'], fac: ['Factory reset', 'Move the joystick to the right. A question mark appears.'], fac2: ['Factory reset', 'Press the joystick to do it. A long tone sounds and the question mark disappears.']
};
const step = (l, i, d) => (i + d + l) % l;
const joy = d => {
  wake(); const m = S.m; if (!inSetup()) { if (d == 'ok') say('Press the joystick', 'Confirms a choice in the setup. The manual gives it no use on this screen.'); else say('Joystick ' + d, { up: 'The camera tilts up.', down: 'The camera tilts down.', left: 'The camera turns left.', right: 'The camera turns right.' }[d] + (m == 'rec' ? ' The movement is recorded in the pattern.' : ' In the menu of a camera, the joystick moves through the menu.')); return draw(); }
  const x = d == 'left' ? -1 : 1;
  if (d == 'ok') {
    if (m == 'pw') { if (S.pw == 4 && typed == '8888') { typed = ''; to('ptz', { pw: 0 }); } else { typed = ''; S.pw = 0; draw(); return say('Password not right', 'Type 8888 in this copy. The manual does not picture what the display shows after a wrong password.'); } }
    else if (m == 'ptz') { to('id', { sid: 1 }); load(1); } else if (m == 'sys') to('lang'); else if (m == 'id') to('pr'); else if (m == 'pr') to('br'); else if (m == 'br') to('id');
    else if (m == 'fac2') { Object.assign(S, P.START); cfg = {}; to('fac'); say('Factory reset done', 'A long tone sounds. Press Esc to leave the setup. The manual does not list the factory settings.'); return draw(); }
  } else if (d == 'up' || d == 'down') {
    if (m == 'ptz' || m == 'sys') to(m == 'ptz' ? 'sys' : 'ptz'); else if (m == 'lang' && d == 'down') to('fac'); else if (m.startsWith('fac') && d == 'up') to('lang');
  } else if (m == 'id') { S.sid = S.sid + x < 1 ? 256 : S.sid + x > 256 ? 1 : S.sid + x; load(S.sid); } else if (m == 'pr') { S.pr = step(P.PR.length, S.pr, x); keep(); } else if (m == 'br') { S.br = step(P.BR.length, S.br, x); keep(); } else if (m == 'fac' && d == 'right') to('fac2'); else if (m == 'fac2' && d == 'left') to('fac');
  say(...WHERE[S.m]); draw();
};
const home = (t, x) => { typed = ''; to('home', { pw: 0 }); load(S.id); say(t, x); draw(); };
const press = id => {
  wake();
  if (id.startsWith('j-')) return joy(id.slice(2));
  if (inSetup()) { if (id == 'esc') return home('Setup closed', 'You are back on the normal screen.'); if (/^\d$/.test(id) && S.m == 'pw') { if (typed.length < 4) typed += id; S.pw = typed.length; say(...WHERE.pw); draw(); $('ty').textContent = ''; return; } say(WHERE[S.m][0], WHERE[S.m][1]); return draw(); }
  if (S.m == 'rec' && id == 'pattern') { to('stop'); say('Pattern saved', 'The recording has stopped. Press Run to play it. The controller keeps one pattern.'); return draw(); }
  if (S.m == 'rec') { say((P.KEYS.find(k => k && k[0] == id) || ['', id])[1], 'Move with the joystick and change the zoom. Press Pattern to stop the recording.'); return draw(); }
  if (S.m == 'stop') to('home');
  if (/^\d$/.test(id)) { typed = (typed + id).slice(-3); say('Number ' + typed, 'Now press Cam, Preset, Shot, Aux on or Aux off. Auto clears the number.'); return draw(); }
  const n = typed && +typed; typed = '';
  if (id == 'cam') { if (n === '') say('Cam', 'Type the number of the camera first, then press Cam. For example 2, 8, Cam.'); else if (n > 255) say('Number too high', 'The controller works with at most 255 cameras.'); else { S.id = n; load(n); say('Camera ' + P.id3(n), 'The controller now controls this camera. The display also shows its protocol and baud rate.'); } }
  else if (NUM[id]) say(NUM[id][0], n === '' ? NUM[id][2] : NUM[id][1](n));
  else if (id == 'auxon' || id == 'auxoff') { const on = id == 'auxon', K = on ? 'Aux on' : 'Aux off'; if (n !== '') say(K, `Switches extra function ${n} of the camera ${on ? 'on' : 'off'}.`); else { const v = S.id + (on ? 1 : -1); if (v < 0 || v > 255) say(K, 'The manual does not say what happens past the last number.'); else { S.id = v; load(v); say(K, `Without a number, this key goes to the ${on ? 'next' : 'previous'} camera: ${P.id3(v)}.`); } } }
  else if (id == 'auto') say('Auto', n === '' ? 'The camera turns from side to side by itself.' : 'The typed number is cleared.');
  else if (id == 'f1') { S.sp = S.sp % 4 + 1; say('F1', `Control speed ${S.sp}. The speed is the number in the circle, from 1 to 4.`); }
  else if (id == 'run') say('Run', 'The camera repeats the recorded pattern. Press any single key to stop it. The manual does not picture the display during the pattern.');
  else if (id == 'pattern') say('Pattern', 'Hold it for 3 seconds to start a recording. In this copy one second is enough.'); else if (id == 'setup') say('Setup', 'Hold it for more than 3 seconds to open the setup. In this copy one second is enough.');
  else if (ONE[id]) say(...ONE[id]); draw();
};
const hold = id => { wake(); if (inSetup()) return press(id); typed = ''; if (id == 'setup') { to('pw', { pw: 0 }); say(...WHERE.pw); return draw(); } if (id == 'pattern' && S.m != 'rec') { to('rec'); say('Recording a pattern', 'Move the camera with the joystick and change the zoom. Press Pattern again to stop.'); return draw(); } if (id == 'auxoff') { say('Aux off, held for 3 seconds', 'Calls preset 95. On most cameras that opens the menu on the screen. Move through it with the joystick.'); return draw(); } press(id); };
const run = q => {
  if (q == 'home') { S = { ...P.START }; cfg = {}; wake(); return home('Practice panel', 'Press the keys. Hold Setup, Pattern or Aux off for their second function.'); }
  if (q == 'cam28') { to('home', { id: 1 }); typed = ''; press('2'); press('8'); return press('cam'); }
  if (q.endsWith('!')) { if (inSetup() || S.m == 'rec') to('home'); return hold(q.slice(0, -1)); }
  press(q);
};
$('keys').innerHTML = P.KEYS.map((q, i) => q ? `<button type="button" data-k="${q[0]}"${i < 6 ? ' class="s"' : ''}>${q[1]}</button>` : '<span></span>').join('');
$('keys').addEventListener('pointerdown', e => { const id = e.target.dataset.k; held = 0; clearTimeout(t0); if (['setup', 'pattern', 'auxoff'].includes(id)) t0 = setTimeout(() => { held = 1; hold(id); }, 900); });
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) $('keys').addEventListener(n, () => clearTimeout(t0));
$('keys').addEventListener('contextmenu', e => e.preventDefault());
$('keys').addEventListener('click', e => { clearTimeout(t0); if (held) { held = 0; return; } const id = e.target.dataset.k; if (id) press(id); });
$('joy').addEventListener('click', e => e.target.dataset.j && joy(e.target.dataset.j));
$('ex').addEventListener('click', e => e.target.dataset.q && run(e.target.dataset.q));
addEventListener('message', e => {
  const d = e.data || {}; if (d.theme) document.documentElement.dataset.theme = d.theme; const g = d.guide; if (!g) return;
  if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.act) return run(g.act); if (!g.go) return;
  if (g.go.startsWith('k:')) return run(g.go.slice(2)); const m = g.go.split(':')[1]; if (!WHERE[m]) return; wake(); typed = ''; to(m, { pw: 0, sid: 28 }); load(28); say(...WHERE[m]); draw();
});
addEventListener('resize', post); document.fonts && document.fonts.ready.then(draw);
run('home');
}
