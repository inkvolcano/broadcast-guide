/* Yamaha EXi8 / EXo8: how the lamps and rear switches work, from the Owner's Manual (pages 7 to 13), and the values in the editor window of ProVisionaire Design. Shared by the page, the working copy (menu.html) and the 3D model.
   Lamp values: '' = off, g green, r red. Capital = flashing, F = flashing fast, S = flashing slowly (both green). d = switches 1 to 8: 0 = up, 1 = down. */
const EXIO = (() => {
  const fresh = m => ({ m: m || 'i8', pw: 1, lv: [1, 1, 1, 1, 1, 1, 1, 1], al: '', net: 1, yd: 1, init: '', uid: 1, d: [0, 0, 0, 0, 0, 0, 0, 0], run: { uid: 1, ip: 0 }, v48: [], g: [], hpf: [], ph: [], off: [], inv: [], msg: '', hi: '' });
  const FULL = { i8: 'EXi8', o8: 'EXo8' }, hx = n => n.toString(16).toUpperCase();
  const ALERTS = [
    ['1', 1, 'Did not start up correctly', 'Switch the unit off, wait at least 6 seconds, and switch it on. If that does not help, initialize the memory. If that fails too, contact your Yamaha dealer.'],
    ['2', 2, 'Preset lost', 'The current preset in the internal memory is lost. Recall the preset. If that does not help, contact your Yamaha dealer.'],
    ['3', 3, 'Word clock unlocked', 'The word clock master has become unlocked. Make sure that the word clock signal comes in correctly.'],
    ['4', 4, 'Problem at YDIF IN', 'Check that the YDIF cables are connected well, and that they meet the requirements.'],
    ['5a', 5, 'Duplicate IP addresses', 'Change the IP addresses or unit IDs so that each one is used once.'],
    ['5b', 5, 'No IP address within 60 seconds', 'The IP address was not set within 60 seconds after the start. Check switch 6. If it is at PC, give the unit an address with the software or a DHCP server.'],
    ['5c', 5, 'Too many devices', 'Reduce the number of devices on the network.'],
    ['6a', 6, 'Unit ID is 00', 'Set the unit ID to another number.'],
    ['6b', 6, 'Same unit ID twice', 'Another device on the same network has the same unit ID. Change it.']];
  const alert = s => ALERTS.find(a => a[0] == s.al), id = s => s.d[0] * 16 + s.d[1] * 32 + s.uid, two = n => hx(n).padStart(2, '0');
  const lamps = s => { const o = {}, a = alert(s); for (let i = 0; i < 8; i++) { o['P' + i] = s.pw && !s.init && s.m == 'i8' && s.lv[i] == 2 ? 'r' : ''; o['S' + i] = !s.pw || s.init ? '' : a && a[1] == i + 1 ? 'G' : s.lv[i] ? 'g' : ''; }
    o.al = s.pw && (a || s.init == 'fail') ? 'R' : ''; o.pw = s.pw ? 'g' : ''; const q = { run: 'F', done: 'S', fail: '' }[s.init]; o.net = !s.pw ? '' : s.init ? q : ['', 'g', 'G'][s.net]; o.yd = !s.pw ? '' : s.init ? q : s.yd ? 'g' : ''; return o; };
  const IPT = ['UNIT ID', 'PC'];
  const start = s => { s.run = { uid: id(s), ip: s.d[5] }; s.init = ''; s.al = s.al == '6a' ? '' : s.al; if (s.d[6] && !s.d[7]) { s.init = 'run'; s.al = ''; s.msg = 'The unit goes back to the factory settings. NETWORK and YDIF flash fast. Do not switch it off now.'; } else { if (!id(s)) { s.al = '6a'; s.msg = 'The unit ID is 00, which you must not use. ALERT and SIGNAL 6 flash.'; } else s.msg = 'The unit is on. The rear switches now work as you set them.'; } };
  const rows = s => [
    { id: 'uid', k: 'Unit ID', v: two(id(s)), t: id(s) ? 'Each MTX, XMV, EXi8 and EXo8 on the network needs its own number.' : 'Do not use 00.', warn: !id(s) },
    { id: '12', k: '1 and 2: UNIT ID', v: hx(s.d[0] + 2 * s.d[1]) + 'x', t: 'First digit of the unit ID.' },
    { id: '3', k: '3', v: s.d[2] ? 'Down' : 'Up', t: s.d[2] ? 'This switch must be up.' : 'For future use. Leave it up.', warn: s.d[2] },
    { id: '45', k: '4 and 5: REMOTE', v: s.d[3] || s.d[4] ? '' : 'NATIVE', t: s.d[3] || s.d[4] ? 'Both must be up.' : 'Remote control with supported devices. Leave both up.', warn: s.d[3] || s.d[4] },
    { id: '6', k: '6: IP SETTING', v: IPT[s.d[5]], t: s.d[5] ? 'The software decides the IP address.' : 'The IP address is 192.168.0. followed by the unit ID.' },
    { id: '78', k: '7 and 8: START UP MODE', v: s.d[6] || s.d[7] ? s.d[6] && !s.d[7] ? 'INITIALIZE' : '' : 'RESUME', t: s.d[6] || s.d[7] ? s.d[6] && !s.d[7] ? 'The next start erases all settings.' : 'The manual does not describe this position.' : 'Starts as it was when you switched it off.', warn: s.d[6] || s.d[7] }];
  const SAY = ['is quieter than -40 dBFS, or there is no sound: SIGNAL is off.', 'is at -40 dBFS or louder: SIGNAL lights green.', 'is at -3 dBFS or louder: PEAK lights red too.'];
  const key = (s, a) => { const [k, v] = a.split(':'), n = +v - 1; s.hi = ''; s.msg = '';
    if (/^model-/.test(k)) { const m = k.slice(6); if (FULL[m] && m != s.m) Object.assign(s, fresh(m)); return; }
    if (k == 'pw') { if (s.pw) { if (s.init == 'run') { s.msg = 'Do not switch it off while NETWORK and YDIF flash fast. Wait until they flash slowly.'; return; } s.pw = 0; s.init = ''; s.msg = 'The unit is off. Wait at least 6 seconds before you switch it on again. Now you can set the rear switches.'; } else { s.pw = 1; start(s); } return; }
    if (k == 'd') { s.d[n] = s.d[n] ? 0 : 1; s.hi = 'd' + v; if (s.pw) s.msg = 'Set these switches while the unit is off. This change only works after you switch it off and on.'; return; }
    if (k == 'uid') { s.uid = parseInt(v, 16); s.hi = 'uid'; if (s.pw) s.msg = 'The new unit ID works after you restart the unit.'; return; }
    if (k == 'lv') { s.lv[n] = (s.lv[n] + 1) % (s.m == 'i8' ? 3 : 2); s.msg = (s.m == 'i8' ? 'Input ' : 'Output ') + v + ' ' + SAY[s.lv[n]]; return; }
    if (k == 'all') { s.lv = s.lv.map(() => +v); s.al = ''; s.msg = 'Every ' + (s.m == 'i8' ? 'input ' : 'output ') + SAY[+v]; return; }
    if (k == 'al') { s.init = ''; if (/^init/.test(v)) { s.al = ''; s.init = v.slice(4); s.pw = 1; s.msg = { run: 'Initialization is running: NETWORK and YDIF flash fast. Do not switch the unit off.', done: 'Initialization is ready: NETWORK and YDIF flash slowly. Switch the unit off, and put switches 7 and 8 at RESUME.', fail: 'Initialization failed: ALERT flashes. Contact Yamaha to have the unit checked.' }[s.init]; } else { s.al = v || ''; const q = alert(s); if (q) { s.pw = 1; s.msg = `Alert ${q[1]}: ${q[2][0].toLowerCase() + q[2].slice(1)}. ${q[3]}`; } } return; }
    if (k == 'net') { s.net = (s.net + 1) % 3; s.msg = ['NETWORK is off: there is no link with another device.', 'NETWORK is lit: there is a link.', 'NETWORK flashes: data goes in or out.'][s.net]; return; }
    if (k == 'yd') { s.yd = s.yd ? 0 : 1; s.msg = s.yd ? 'YDIF is lit: YDIF IN is connected to the YDIF OUT of another device.' : 'YDIF is off. Check the cable, and that the other YDIF devices are on.'; return; }
    /* editor window */
    if (k == 'v48') { s.v48[n] = !s.v48[n]; s.msg = `Phantom power of input ${v} is ${s.v48[n] ? 'on' : 'off'}. Leave it off for equipment that does not need it, and set the output level to minimum before you change it.`; return; }
    if (k == 'gu' || k == 'gd') { const o = s.g[n] || 0, q = Math.max(-6, Math.min(66, o + (k == 'gu' ? 1 : -1))); s.g[n] = q; s.msg = `Gain of input ${v}: ${q} dB. The range is -6 to +66 dB.` + (o + q == 35 ? ' Between +17 and +18 dB the unit switches its PAD on or off.' : ''); return; }
    for (const [i, on, t] of [['hpf', 'on', 'The high-pass filter of input '], ['inv', 'inverted', 'The polarity of output '], ['ph', 'switched', 'The phase of input ']]) if (k == i) { s[i][n] = !s[i][n]; s.msg = t + v + ' is ' + (s[i][n] ? on : i == 'hpf' ? 'off' : 'normal') + '.'; return; }
    if (k == 'on') { s.off[n] = !s.off[n]; s.msg = `${s.m == 'i8' ? 'Input' : 'Output'} channel ${v} is ${s.off[n] ? 'off' : 'on'}.`; return; }
    s.msg = { fq: 'This sets the cutoff frequency of the filter. The guide does not give the range, so it stays at 80.0 here.', og: 'This sets the output gain. The guide does not give the range, so it stays at 0.0 here.', yo: `Here you choose which channel goes to YDIF channel Y${v}. Thru passes on what comes in at YDIF IN. The guide does not show the list, so it stays closed here.`, yi: `Here you choose which YDIF channel goes to output ${v}. The guide does not show the list, so it stays closed here.`, mt: 'Level meter. There is no real sound here, so it stays dark.' }[k] || ''; };
  const go = (s, g) => { const [a, b] = g.split('/'); s.hi = ''; if (a == 'al') key(s, 'al:' + b); else if (a == 'd') { s.hi = 'd' + b; s.msg = ''; } else if (a == 'uid') { s.hi = 'uid'; s.msg = ''; } else if (a == 'ed') { s.hi = 'e' + b; key(s, 'none'); s.hi = 'e' + b; } else if (a == 'l') { key(s, 'none'); if (!s.pw) { s.pw = 1; start(s); } s.hi = 'l' + b; } };
  return { fresh, FULL, ALERTS, lamps, rows, key, go, id, two };
})();
