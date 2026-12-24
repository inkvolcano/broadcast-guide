/* Yamaha Ri8-D and Ro8-D: page numbers (of the PDF) and texts from the Owner's Manual */
const CFG = { models: ['ri8', 'ro8'], fan: 0, p: { sys: 10, err: 18, sync: 19, d1: 11, d4: 11, d5: 12, d7: 12, init: 15, ha: 16, p48: 12 },
  mem: 'Set START UP MODE to REFRESH and switch the box off and on. If the lamps still show this after you set it back to RESUME, contact your Yamaha dealer.', chain: 'What comes in on one connector goes on to the next box.',
  refresh: 'The box clears a part of its memory and stays silent until the mixer sends its settings. Gain goes to -6 dB. Phantom power, low cut and Gain Compensation go off.' };
const BOX = (cfg => {
  const fresh = m => ({ m: m || cfg.models[0], id: 1, d: [0, 0, 0, 0, 0, 0, 0, 0], fan: 0, p48: 0, lamp: 'ok', msg: '' });
  const P = cfg.p, L = (id, on, a, b, n, what, p, k) => ({ id, on, a, b, n, what, p, k });
  /* lamp patterns. a = green, b = red or orange: 0 off, 1 lit, f flashing, 2 or 3 = number of flashes */
  const LAMPS = [
    L('ok', 'SYSTEM', 1, 0, 'Normal', 'The box works.', P.sys), L('dante', 'SYSTEM', 0, 2, 'Internal error', 'The box is faulty. Contact your Yamaha dealer for repair.', P.err), L('mac', 'SYSTEM', 0, 3, 'MAC address damaged', 'The box cannot communicate. Contact your Yamaha dealer for repair.', P.err), L('id', 'SYSTEM', 0, 1, 'Same unit ID twice', 'Give each box on the Dante network its own unit ID.', P.err, 'duplicate'), L('bad', 'SYSTEM', 0, 'f', 'Small switches set wrongly', 'Check the small switches and set them correctly.', P.err, 'dip'),
    L('flows', 'SYSTEM', 1, 'f', 'Too many Dante flows', 'Use fewer flows, for example by changing some to multicast in Dante Controller.', P.err, 'multicast'), ...(cfg.fan ? [L('fan', 'SYSTEM', 1, 2, 'The fan has stopped', 'Check that nothing is caught in the fan. Contact your Yamaha dealer if it stays.', P.err, 'cooling')] : []), L('mem', 'SYSTEM', 1, 3, 'Memory damaged', cfg.mem, P.err), L('dip', 'SYSTEM', 1, 1, 'Switches do not match the Dante settings', 'The small switches, the unit ID or the Dante settings were changed. Check the small switches, or switch Device Lock off in Dante Controller if it is on.', P.err, 'dip device lock'),
    L('follow', 'SYNC', 1, 0, 'Clock follower', 'Normal. The box follows the clock of another device.', P.sync, 'slave'), L('lead', 'SYNC', 'f', 0, 'Clock leader', 'Normal. The other devices follow the clock of this box.', P.sync, 'master'), L('wait', 'SYNC', 0, 1, 'Starting, or waiting for the mixer', 'Starting can take up to 45 seconds. In REFRESH mode the box is muted until the mixer sends its settings.', P.sync, 'mute no sound'), L('clock', 'SYNC', 0, 'f', 'Wrong clock settings', 'Set the clock leader and the sample rate on the mixer or in Dante Controller.', P.sync, 'sample rate word clock'), L('cable', 'SYNC', 0, 2, 'Dante network broken', 'Check that the network cables are connected and have no short circuit.', P.sync), L('wiring', 'SYNC', 0, 3, 'No other Dante devices found', 'Check how the network cables are connected.', P.sync),
    L('giga', 'SYNC', 1, 1, 'A device is too slow', 'Everything on the network must support gigabit Ethernet. The green lamp can also flash.', P.sync, 'gigabit'), L('sec', 'SYNC', 1, 'f', 'Running on SECONDARY', 'Check the network on PRIMARY. The green lamp can also flash.', P.sync, 'backup redundant'), L('secerr', 'SYNC', 1, 2, 'Error on SECONDARY', 'Check the network on SECONDARY. The green lamp can also flash.', P.sync, 'backup redundant'),
  ];
  const hex = n => n.toString(16).toUpperCase(), unit = s => hex(s.d[0] * 16 + s.id), two = (s, a) => s.d[a - 1] * 2 + s.d[a], none = ['Not in the manual', 'The manual does not say what this position does.'];
  const ip = s => [['AUTO IP', 'Dante gives the address by itself.'], ['STATIC IP (AUTO)', 'The address is 192.168.0. followed by the unit ID.'], ['DHCP', 'A DHCP server on the network gives the address.'], ['STATIC IP (MANUAL)', 'You set the address with a program such as R Remote. Set the address first, and move the switches after that.']][two(s, 2)];
  const inp = s => s.m != 'ro8', init = s => s.d[4] && s.d[5], ad8 = s => inp(s) && s.d[4] && !s.d[5];
  const virt = s => { const n = { r32: 4, r16: 2, ri8: 1 }[s.m], i = s.d[0] * 16 + s.id; return i < 1 || i > 15 ? '' : Array.from({ length: n }, (_, j) => hex((i - 1) * n + 1 + j)).join(', '); };
  const name = { r32: 'Rio3224-D', r16: 'Rio1608-D', ri8: 'Ri8-D', ro8: 'Ro8-D' };
  const rows = s => [
    { k: 'Unit ID', v: unit(s), t: `The UNIT ID switch together with small switch 1. ${s.d[0] ? 'Switch 1 is down: 10 to 1F.' : 'Switch 1 is up: 0 to F.'} Each box on the network needs its own number.`, p: P.d1 },
    { k: 'IP address', v: ip(s)[0], t: ip(s)[1], p: P.d1 },
    { k: 'SECONDARY port', v: s.d[3] ? 'REDUNDANT' : 'DAISY CHAIN', t: s.d[3] ? 'SECONDARY is a backup network that takes over when PRIMARY fails.' : cfg.chain, p: P.d4 },
    init(s) ? { k: 'Reset', v: 'INITIALIZE', t: 'The box goes back to its factory settings when you switch it on. The SYSTEM and SYNC lamps are off while it does this. After that, switch off and set switches 5 and 6 again.', p: P.init, warn: 1 }
      : !inp(s) ? { k: 'Switches 5 and 6', v: s.d[4] || s.d[5] ? none[0] : 'No function', t: 'REMOTE is only for the Ri8-D. On the Ro8-D these two switches only matter when both are down: that resets the box.', p: P.d5 }
      : { k: 'REMOTE', v: ad8(s) ? 'AD8HR' : s.d[5] ? none[0] : 'NATIVE', t: ad8(s) ? (virt(s) ? `For an older mixer, such as an M7CL or LS9 with a Dante-MY16-AUD card. The mixer sees the ${name[s.m]} as AD8HR number ${virt(s)}.` : 'For an older mixer. The mixer cannot control this box with this unit ID: use 1 to F.') : s.d[5] ? none[1] : `For a mixer that knows this box, such as the CL series.`, p: ad8(s) && virt(s) ? [P.d5, P.ha] : P.d5, warn: ad8(s) && !virt(s) },
    { k: 'START UP MODE', v: init(s) ? 'After the reset' : ad8(s) ? 'RESUME' : [['REFRESH'], none, ['RESUME'], none][two(s, 7)][0], t: init(s) ? 'Switches 7 and 8 count again after the reset.' : ad8(s) ? 'With AD8HR the box always starts in RESUME, whatever switches 7 and 8 say.' : [cfg.refresh, none[1], 'The box starts as it was when you last switched it off.', none[1]][two(s, 7)], p: ad8(s) ? P.ha : P.d7 },
    ...(cfg.fan ? [{ k: 'FAN', v: s.fan ? 'HIGH' : 'LOW', t: s.fan ? 'More cooling. For a hot place, direct sunlight, or three or more boxes on top of each other.' : 'Quieter. This is the setting from the factory.', p: P.fan }] : []),
    ...(inp(s) ? [{ k: '+48V MASTER', v: s.p48 ? 'ON' : 'OFF', t: s.p48 ? 'Inputs with phantom power switched on get 48 volts.' : 'No input gets phantom power. The +48V lamps flash for the inputs where it is switched on.', p: P.p48 }] : []),
  ];
  const off = 'Switch the box off before you move this switch. A change while it is on has no effect.';
  const widgets = s => [{ n: 'Front', w: [{ t: 'rot', k: 'id', n: 'UNIT ID' }, { t: 'dip', k: 'd', n: 'Small switches' }, ...(inp(s) ? [{ t: 'sl', k: 'p48', n: '+48V MASTER', a: 'OFF', b: 'ON' }] : [])] }, ...(cfg.fan ? [{ n: 'Rear', w: [{ t: 'sl', k: 'fan', n: 'FAN', a: 'HIGH', b: 'LOW', flip: 1 }] }] : [])];
  function key(s, a) {
    const [k, v] = a.split(':');
    if (k == 'lamp') { s.lamp = v; s.msg = ''; return; } if (k == 'd') s.d[v - 1] ^= 1; if (k == 'id') s.id = (s.id + (v == '+' ? 1 : 15)) % 16; if (k == 'up') s.d = s.d.map(() => 0); if (k == 'fan' || k == 'p48') s[k] ^= 1;
    s.msg = k == 'fan' || k == 'p48' ? '' : off;
  }
  const at = (s, k) => { const [a, b] = k.split(/[:\/]/), R = rows(s), f = n => Math.max(0, R.findIndex(r => r.k == n)); return a == 'd' ? [0, 1, 1, 2, 3, 3, 4, 4][b[0] - 1] : a == 'id' ? 0 : a == 'red' || a == 'chain' ? 2 : a == 'ad8hr' || a == 'native' || a == 'reset' ? 3 : a == 'resume' || a == 'refresh' ? 4 : a == 'fan' ? f('FAN') : a == 'p48' ? f('+48V MASTER') : 0; };
  /* 'd/4', 'd/23', 'id', 'reset', 'lamp/ok', ... */
  const SET = { reset: [[5, 1], [6, 1]], native: [[5, 0], [6, 0]], ad8hr: [[5, 1], [6, 0]], red: [[4, 1]], chain: [[4, 0]], refresh: [[7, 0], [8, 0]], resume: [[7, 1], [8, 0]] };
  function go(s, g) { const [a, b] = g.split('/'); s.msg = ''; s.hi = a == 'd' ? b : a; if (a == 'lamp') s.lamp = b; if (SET[a]) { SET[a].forEach(([i, v]) => { s.d[i - 1] = v; }); s.hi = SET[a].map(q => q[0]).join(''); } }
  return { fresh, LAMPS, lamps: () => LAMPS, lampNames: g => g == 'SYSTEM' ? ['green', 'red'] : ['green', 'orange'], rows, widgets, key, go, at, unit, SET };
})(CFG);
