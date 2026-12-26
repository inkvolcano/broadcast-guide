/* Practice panel of the VS-PTC-200. Words on the display come from the text of the manual (p. 9 to 15). */
{
const $ = i => document.getElementById(i), c = $('cv').getContext('2d'), P = PTC200, D0 = () => ({ cam: 1, set: {}, v: Object.fromEntries(Object.entries(P.LV).map(([k, q]) => [k, q[2]])), pins: { USER: '111111', ADMIN: '111111' }, time: [12, 0, 0], foc: 0, lock: 0 });
let C = D0(), S = { m: 'user' }, ty = '';
const post = () => { try { parent.postMessage({ sim: { h: $('w').offsetHeight + 2, state: { lcd: { t: S.t, m: S.m, foc: C.foc } } } }, '*'); } catch (e) {} };
const say = (t, x, p) => { $('say').innerHTML = '<b></b><p></p><small></small>'; $('say').children[0].textContent = t; $('say').children[1].textContent = x; $('say').children[2].textContent = p ? 'Manual, page ' + p : ''; };
const two = n => String(n).padStart(2, '0'), stars = () => '*'.repeat(ty.length), cs = i => C.set[i] || (C.set[i] = { pr: i < 8 ? 0 : 1, br: 0, ad: i });
const line = () => ({
  home: () => '#' + C.cam, user: () => 'USER PIN :' + stars(), locked: () => 'USER PIN :' + stars(), uerr: () => 'USER PIN:ERROR', admin: () => 'ADMIN PIN:' + stars(), main: () => P.MAIN[S.i][1],
  id: () => '#:' + (S.err ? 'ERROR' : ty), pr: () => 'PROTOCOL: ' + (cs(S.id).pr ? 'PD' : 'V'), br: () => 'BAUD: ' + P.BR[cs(S.id).br], ad: () => 'ADDRESS: ' + (ty || cs(S.id).ad),
  time: () => S.hms.map((n, i) => (i == S.f ? '>' : i ? ':' : '') + two(n)).join(''), val: () => P.LV[S.k][1][S.o], who: () => S.w, old: () => 'OLD PIN:' + (S.err ? 'ERROR' : stars()), new: () => 'NEW PIN:' + stars(), conf: () => 'CONFIRM:' + stars(), pinno: () => 'PIN NOT MATCH', ok: () => 'OK!',
  cal: () => P.CAL[S.n], calsave: () => S.o ? 'SAVE <CANCEL>' : '<SAVE> CANCEL', def: () => S.o ? 'YES <NO>' : '<YES> NO', inf: () => 'INFORMATION'
})[S.m]();
const draw = () => { S.t = line(); P.paint(c, 960, 170, S); $('foc').textContent = C.foc ? 'Twist: focus' : 'Twist: zoom'; post(); };
const to = (m, o) => { ty = ''; S = { m, ...o }; };
const CALT = ['Hold the joystick fully to the left and press ENTER.', 'Hold the joystick fully to the right and press ENTER.', 'Hold the joystick fully up and press ENTER.', 'Hold the joystick fully down and press ENTER.', 'Twist the joystick clockwise as far as it goes and press ENTER.', 'Twist the joystick anticlockwise as far as it goes and press ENTER.', 'Do nothing with the joystick and press ENTER.'];
const tell = () => { const m = S.m, x = {
  user: ['User PIN', 'Type the PIN and press ENTER. From the factory it is 111111.', 11], uerr: ['Wrong PIN', 'Type the PIN again. From the factory it is 111111.', 11], locked: ['Locked', 'The keys do nothing until you type the user PIN and press ENTER.', 5], admin: ['Admin PIN', 'Type the PIN and press ENTER. From the factory it is 111111.', 11],
  id: ['Camera number', 'Type the number of the camera, 1 to 255, and press ENTER.', 11], pr: ['Protocol', 'Push up or down to choose V (VISCA) or PD (Pelco D), then ENTER. VISCA only works with camera 1 to 7.', 11], br: ['Baud rate', 'Push up or down to choose 9600 or 38400, then ENTER. Use the same speed as in the camera.', 11], ad: ['Address', 'Type the address and press ENTER. It must be the same as in the camera.', [12, 9]],
  time: ['Time', 'Type two digits, or push up or down. Right goes to the next part. ENTER saves.', 12], who: ['PIN setting', 'Push up or down to choose the user or the admin PIN, then ENTER.', [10, 13]], old: ['Old PIN', 'Type the old PIN and press ENTER. ESC removes a digit.', 13], new: ['New PIN', 'Type the new PIN and press ENTER. Leave it empty to switch the PIN off.', 13], conf: ['Confirm', 'Type the new PIN again and press ENTER.', 13], pinno: ['The two PINs differ', 'Press ENTER to go back to the new PIN.', 13], ok: ['PIN changed', 'Press ENTER to go back to the menu.', 13],
  calsave: ['Save or cancel', 'Push left or right to choose, then ENTER.', 14], def: ['Factory settings', 'Push left or right to choose, then ENTER.', 15], inf: ['Information', 'Shows data about the controller. The manual does not say what. ESC goes back.', 10]
 }[m]; if (x) return say(x[0], x[1], Array.isArray(x[2]) ? x[2].join(' and ') : x[2]); if (m == 'home') return say('Camera ' + C.cam, 'The controller works this camera. Type a number and press CAMERA, CALL or SET, or press SETUP for the menu.', 11); if (m == 'main') return say(P.MAIN[S.i][1], (P.LV[P.MAIN[S.i][0]] || [])[4] || { cam: 'Number, protocol, baud rate and address of every camera.', time: 'Sets the clock.', pin: 'Changes or switches off the PINs.', cal: 'Teaches the controller the end points of the joystick again.', def: 'Puts the factory settings back.', inf: 'Data about the controller.' }[P.MAIN[S.i][0]], P.MAIN[S.i][2]); if (m == 'val') return say(P.LV[S.k][0], P.LV[S.k][4] + ' Push up or down to choose, then ENTER.', P.LV[S.k][3]); if (m == 'cal') return say(P.CAL[S.n], CALT[S.n], 14); };
const at = k => P.MAIN.findIndex(q => q[0] == k), open = k => {
  if (k == 'cam') to('id'); else if (k == 'time') to('time', { hms: [...C.time], f: 0, d: 0 }); else if (k == 'pin') to('who', { w: 'USER' }); else if (k == 'cal') to('cal', { n: 0 }); else if (k == 'def') to('def', { o: 1 }); else if (k == 'inf') to('inf'); else to('val', { k, o: C.v[k] });
};
const back = k => to('main', { i: at(k) }), step = (l, i, d) => (i + d + l) % l;
const ent = () => { const m = S.m;
  if (m == 'user' || m == 'uerr' || m == 'locked') { if (ty == C.pins.USER) { C.lock = 0; to('home'); } else to('uerr'); }
  else if (m == 'admin') ty == C.pins.ADMIN ? to('main', { i: 0 }) : to('admin');
  else if (m == 'main') open(P.MAIN[S.i][0]);
  else if (m == 'id') { const n = +ty; if (n < 1 || n > 255) { to('id', { err: 1 }); draw(); return say('ERROR', 'The number must be 1 to 255. Type it again.', 11); } to('pr', { id: n }); cs(n); }
  else if (m == 'pr') to('br', { id: S.id }); else if (m == 'br') to('ad', { id: S.id }); else if (m == 'ad') { const n = +ty; if (ty && (n < 1 || n > 255)) { ty = ''; draw(); return say('Address', 'The table gives 1 to 255, the text 1 to 7. Type it again.', '9 and 12'); } if (ty) cs(S.id).ad = n; back('cam'); }
  else if (m == 'time') { C.time = S.hms; back('time'); } else if (m == 'val') { C.v[S.k] = S.o; back(S.k); }
  else if (m == 'who') to('old', { w: S.w }); else if (m == 'old') ty == C.pins[S.w] ? to('new', { w: S.w }) : to('old', { w: S.w, err: 1 }); else if (m == 'new') to('conf', { w: S.w, n: ty });
  else if (m == 'conf') { if (ty == S.n) { C.pins[S.w] = ty; to('ok'); } else to('pinno', { w: S.w }); } else if (m == 'pinno') to('new', { w: S.w }); else if (m == 'ok') back('pin');
  else if (m == 'cal') S.n < 6 ? S.n++ : to('calsave', { o: 0 }); else if (m == 'calsave') back('cal'); else if (m == 'def') { if (!S.o) C = D0(); back('def'); } else if (m == 'inf') back('inf');
  else { draw(); return say('ENTER', 'Confirms a choice in the menu. On this screen there is nothing to confirm.', 5); }
  tell(); draw(); };
const PINS = ['user', 'uerr', 'locked', 'admin', 'old', 'new', 'conf'];
const joy = d => { const m = S.m, y = d == 'up' ? -1 : d == 'down' ? 1 : 0;
  if (d == 'in' || d == 'out') { const f = C.foc; if (m == 'cal') return say(P.CAL[S.n], CALT[S.n], 14); return say('Twist the joystick', d == 'in' ? (f ? 'Focuses nearer or farther. The manual does not say which direction does what.' : 'Clockwise zooms in.') : (f ? 'Focuses nearer or farther. The manual does not say which direction does what.' : 'Anticlockwise zooms out.'), 6); }
  if (d == 'ok') { C.foc = !C.foc; draw(); return say('Zoom/Focus key', C.foc ? 'The light near the joystick is on. Twisting now changes the focus.' : 'The light near the joystick is off. Twisting now zooms.', 6); }
  if (m == 'home') return say('Joystick ' + d, { up: 'The camera tilts up.', down: 'The camera tilts down.', left: 'The camera turns left.', right: 'The camera turns right.' }[d], 6);
  if (m == 'cal') return say(P.CAL[S.n], CALT[S.n], 14); if (PINS.includes(m)) return tell();
  if (m == 'time') { if (y) { const L = [24, 60, 60][S.f]; S.hms[S.f] = step(L, S.hms[S.f], -y); } else S.f = step(3, S.f, d == 'right' ? 1 : -1); S.d = 0; return draw(); }
  if (m == 'calsave' || m == 'def') { if (!y) S.o = d == 'right' ? 1 : 0; return draw(); }
  if (d == 'right') return ent(); if (d == 'left') { if (m == 'main') to('home'); else if (m != 'ok' && m != 'pinno') back({ val: S.k, who: 'pin', inf: 'inf' }[m] || 'cam'); tell(); return draw(); }
  if (m == 'main') S.i = step(P.MAIN.length, S.i, y); else if (m == 'val') S.o = step(P.LV[S.k][1].length, S.o, y); else if (m == 'who') S.w = S.w == 'USER' ? 'ADMIN' : 'USER'; else if (m == 'pr') { if (S.id > 7) { say('Protocol', 'Camera 8 and higher only work with PD (Pelco D).', '9 and 11'); return; } cs(S.id).pr ^= 1; } else if (m == 'br') cs(S.id).br ^= 1;
  tell(); draw(); };
const HM = { call: ['CALL', n => `The camera goes to preset ${n}.`, 'Type the number of a preset first, then press CALL.'], set: ['SET', n => `Saves the position of the camera as preset ${n}. A long press clears the preset.`, 'Type a number first, then press SET. That saves the position of the camera.'] };
const ONE = { back: ['BACK LIGHT', 'Switches the backlight correction of the camera on or off, for a bright background.'], mirror: ['MIRROR', 'Turns the picture of the camera around.'], freeze: ['FREEZE', 'Freezes the picture of the camera, or lets it run again.'], power: ['POWER', 'Switches the camera on or off.'], menu: ['MENU', 'Opens the menu of the camera itself, on the screen of the camera. Move through it with the joystick.'], brtm: ['BRT−', 'Makes the picture darker.'], brtp: ['BRT+', 'Makes the picture brighter.'] };
const press = k => {
  if (k.startsWith('j-')) return joy(k.slice(2)); const m = S.m, dg = /^\d$/.test(k); if (k == 'ent') return ent();
  if (PINS.includes(m)) { if (dg) { if (m == 'uerr') to('user'); S.err = 0; if (ty.length < 6) ty += k; draw(); return; } if (k == 'esc') { if (ty) ty = ty.slice(0, -1); else if (['old', 'new', 'conf'].includes(m)) back('pin'); else if (m == 'admin') to('home'); } tell(); return draw(); }
  if (m == 'home') {
    if (dg) { ty = (ty + k).slice(-3); draw(); return say('Number ' + ty, 'Now press CAMERA, CALL or SET. The manual does not say how the display shows the number.', 5); }
    const n = +ty, had = ty; ty = '';
    if (k == 'camera') { if (!had) say('CAMERA', 'Type the number of a camera first, then press CAMERA.', 5); else if (n < 1 || n > 255) say('CAMERA', 'The controller works with camera 1 to 255.', 4); else { C.cam = n; draw(); tell(); } return; }
    if (HM[k]) return say(HM[k][0], had ? HM[k][1](n) : HM[k][2], 5);
    if (k == 'setup') to('admin'); else if (k == 'lock') to('locked'); else if (k == 'esc') { draw(); return say('ESC', had ? 'The typed number is cleared.' : 'Leaves a menu or deletes a digit.', 5); } else if (ONE[k]) return say(ONE[k][0], ONE[k][1], /^(menu|brtp)$/.test(k) ? 6 : 5);
    tell(); return draw();
  }
  if (k == 'esc') { if (ty) ty = ty.slice(0, -1); else if (m == 'main') to('home'); else if (m == 'ok' || m == 'pinno') back('pin'); else back({ val: S.k, time: 'time', who: 'pin', cal: 'cal', calsave: 'cal', def: 'def', inf: 'inf' }[m] || 'cam'); tell(); return draw(); }
  if (dg && (m == 'id' || m == 'ad')) { S.err = 0; ty = (ty + k).slice(0, 3); return draw(); }
  if (dg && m == 'time') { const L = [23, 59, 59][S.f]; S.d ? (S.hms[S.f] = Math.min(L, S.hms[S.f] * 10 + +k), S.d = 0, S.f < 2 && S.f++) : (S.hms[S.f] = +k, S.d = 1); return draw(); }
  tell(); draw();
};
const run = q => { if (q == 'home') { to('home'); tell(); return draw(); } if (q == 'pin') { C = D0(); to('user'); tell(); return draw(); } if (q == 'cam5') { to('home'); press('5'); return press('camera'); } if (q == 'call3') { to('home'); press('3'); return press('call'); } if (q == 'set3') { to('home'); press('3'); return press('set'); } if (q.length > 0 && S.m != 'home' && !q.startsWith('j-') && !/^(ent|esc|\d)$/.test(q)) to('home'); press(q); };
const mk = (l, h) => { h.innerHTML = l.map(q => `<button type="button" data-k="${q[0]}"${/^\d$/.test(q[0]) ? ' class="n"' : ''}>${q[1]}</button>`).join(''); };
mk(P.KEYS, $('keys')); $('pn').addEventListener('click', e => { const k = e.target.dataset.k; if (k) press(k); });
$('ex').addEventListener('click', e => e.target.dataset.q && run(e.target.dataset.q));
addEventListener('message', e => { const d = e.data || {}; if (d.theme) document.documentElement.dataset.theme = d.theme; const g = d.guide; if (!g) return; if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.act) return run(g.act); if (!g.go) return;
  if (g.go.startsWith('k:')) return run(g.go.slice(2)); const [, k, v] = g.go.split(':'); if (at(k) < 0) return; open(k); if (v == 'pr' || v == 'br' || v == 'ad') { to(v, { id: 1 }); cs(1); } tell(); draw(); });
addEventListener('resize', post); document.fonts && document.fonts.ready.then(draw); run('pin');
}
