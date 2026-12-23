/* Yamaha RPio622 and RPio222: the front display and what the switches do. Shared by the page, the working copy (menu.html) and the 3D models.
   Pictured by Yamaha: start screen, menu, Unit ID, DONE (RIVAGE PM10 System Setup Guide, page 38) and the initialize screen (Owner's Manual, page 16). */
const RPIO = (() => {
  const IDS = ['M', 'S'].flatMap(a => [1, 2, 3, 4, 5, 6, 7, 8].map(n => a + n));
  const MENU = [
    { id: 'unit', n: 'Unit ID', p: 8, what: 'The number of this rack. Each device on the network needs its own.' },
    { id: 'fan', n: 'Fan Spd', p: 8, what: 'Speed of the fans of the rack. The fans of the power supplies do not follow it.' },
    { id: 'bright', n: 'Brightns', p: 8, what: 'Brightness of the display.' },
    { id: 'contrast', n: 'Contrast', p: 8, what: 'Contrast of the display.' },
    { id: 'fault', n: 'FaultOut', p: 9, what: 'When the FAULT OUTPUT connector gives an alarm.' },
    { id: 'fw', n: 'F/W Ver.', p: 9, what: 'Version of the firmware.' },
    { id: 'init', n: 'Initialz', p: 9, what: 'Puts the rack back to its factory settings.' },
  ];
  const E = (id, lines, bar, n, fix, p) => ({ id, lines, bar, n, fix, p });
  const ERR = [
    E('ry', ['[ERR R0*]', 'H/W ERROR', 'RY SLOT*'], 'red', 'Card in an RY slot does not work', 'The star stands for the slot number. Contact Yamaha.', 17), E('my', ['[ERR M0*]', 'H/W ERROR', 'MY SLOT*'], 'red', 'Card in a Mini-YGDAI slot does not work', 'The star stands for the slot number. Contact Yamaha.', 17), E('hy', ['[ERR H0*]', 'H/W ERROR', 'HY SLOT*'], 'red', 'Card in an HY slot does not work', 'The star stands for the slot number. Contact Yamaha.', 17),
    E('t11', ['[ERR T11]', 'TWINLANe', 'T V B OP IP'], 'red', 'The optical part of the TWINLANe card is faulty', 'Clean or change the fiber cable, as for T12. Contact Yamaha if it stays. T is temperature, V voltage, B bias current, OP output power, IP input power.', 17), E('fan', ['[ERR F01]', 'COOLING FAN', 'ERROR'], 'red', 'The fans are faulty', 'Contact Yamaha.', 17),
    E('t0', ['[ERR T0*]', 'TWINLANe', 'WRONG LOOP'], 'red', 'The fiber cable is connected wrongly', 'T01: the rack is connected to itself. T02: IN goes to IN. T03: OUT goes to OUT. Check the cables.', 17), E('t12', ['[ERR T12]', 'TWINLANe', 'T V B OP IP'], 'yellow', 'Weak or faulty optical signal', 'Push the cable in fully. Clean both ends and the connectors on the card. Try another cable. Contact Yamaha if it stays. The rack keeps working.', 17),
    E('p01', ['[ERR P01]', 'POWER A OFF'], 'yellow', 'Power supply A gives no power', 'Switch power switch A on and check its cord.', 17), E('p02', ['[ERR P02]', 'POWER B OFF'], 'yellow', 'Power supply B gives no power', 'Switch power switch B on and check its cord.', 17),
  ];
  const fresh = m => ({ m: m || 'r622', scr: 'home', i: 0, id: 'M1', draft: 'M1', err: '', pA: 1, pB: 1, p48: 0, mic: 1, msg: '' });
  const on = s => !!(s.pA || s.pB), error = s => ERR.find(e => e.id == (s.err || (!s.pA ? 'p01' : !s.pB ? 'p02' : '')));
  const plain = s => on(s) && s.scr == 'home' && !!error(s) || s.scr == 'value';
  const bar = s => !on(s) ? '#15181c' : ({ red: '#ff3b34', yellow: '#ffd23c' })[error(s)?.bar] || '#2fc25d';
  function lcd(g, w, h, s) {
    const F = '"Barlow Semi Condensed",Barlow,Arial,sans-serif', t = (x, a, b, z, al = 'center') => { g.font = `700 ${z * h}px ${F}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(x, a * w, b * h); };
    g.fillStyle = on(s) ? '#eaf3f8' : '#3a4048'; g.fillRect(0, 0, w, h); if (!on(s)) return; g.fillStyle = '#14181c';
    if (plain(s)) return;
    if (s.scr == 'home') t(s.id, .5, .58, .48);
    if (s.scr == 'menu') { t('>' + MENU[s.i].n, .06, .5, .24, 'left'); if (MENU[s.i + 1]) t(MENU[s.i + 1].n, .19, .75, .19, 'left'); }
    if (s.scr == 'unit') { t('Unit ID', .06, .23, .23, 'left'); t(s.draft, .47, .66, .48); for (const q of [-1, 1]) { g.beginPath(); g.moveTo(.86 * w, (.235 + q * .125) * h); g.lineTo(.81 * w, (.235 + q * .03) * h); g.lineTo(.91 * w, (.235 + q * .03) * h); g.fill(); } }
    if (s.scr == 'done') t('DONE', .42, .52, .25);
    if (s.scr == 'init') { t('Press&Hold', .5, .27, .19); t('[ENTER] to', .5, .5, .19); t('initialize', .5, .73, .19); }
  }
  function key(s, a) {
    const [k, v] = a.split(':'); s.msg = '';
    if (k == 'A' || k == 'B') { s['p' + k] ^= 1; s.err = ''; if (!on(s)) { s.scr = 'home'; s.i = 0; } s.msg = !on(s) ? 'The rack is off. Wait at least 6 seconds before you switch it on again.' : ''; return; }
    if (k == 'p48' || k == 'mic') { s[k] ^= 1; return; }
    if (k == 'err') { s.err = v == 'none' ? '' : v; s.scr = 'home'; return; }
    if (!on(s)) { s.msg = 'The rack is off. Switch A or B on.'; return; }
    const step = k == 'up' ? -1 : k == 'down' ? 1 : 0, item = MENU[s.i];
    if (s.scr == 'done') { s.scr = 'home'; return; }
    if (s.scr == 'home') { if (k == 'menu') { s.scr = 'menu'; s.i = 0; } else s.msg = 'Press MENU to open the menu.'; return; }
    if (s.scr == 'menu') { if (step) s.i = Math.max(0, Math.min(MENU.length - 1, s.i + step)); else if (k == 'menu') s.scr = 'home'; else if (item.id == 'unit') { s.scr = 'unit'; s.draft = s.id; } else s.scr = item.id == 'init' ? 'init' : 'value'; return; }
    if (s.scr == 'unit') { if (step) s.draft = IDS[Math.max(0, Math.min(15, IDS.indexOf(s.draft) + step))]; else if (k == 'menu') { s.scr = 'home'; s.msg = 'Back to the start screen. The unit ID did not change.'; } else { s.id = s.draft; s.scr = 'done'; s.msg = 'The rack restarts by itself with the new unit ID.'; } return; }
    if (s.scr == 'init') { if (k == 'hold') { const m = s.m; Object.assign(s, { scr: 'home', i: 0, msg: 'All settings go back to the factory values, and the rack restarts by itself. The manual does not say which unit ID it then has.' }); s.m = m; } else if (k == 'enter') s.msg = 'Hold ENTER for two seconds or longer.'; else { s.scr = 'menu'; s.msg = 'Cancelled.'; } return; }
    if (s.scr == 'value') { if (k == 'menu') s.scr = 'menu'; else s.msg = 'The manual does not show this screen or its values.'; }
  }
  function go(s, g) { const m = s.m; Object.assign(s, fresh(m)); const [a, b] = g.split('/'); if (a == 'menu') { s.scr = 'menu'; s.i = Math.max(0, MENU.findIndex(q => q.id == b)); } if (a == 'unit') s.scr = 'unit'; if (a == 'init') { s.scr = 'init'; s.i = 6; } if (a == 'err') s.err = b; if (a == 'p48') s.p48 = 1; }
  return { MENU, ERR, IDS, fresh, plain, bar, lcd, key, go, error, on };
})();
