/* Yamaha RSio64-D: how the front keys, lamps, small switches and routing patterns work, from the Owner's Manual (pages 9 to 23). Shared by the page, the working copy (menu.html) and the 3D model.
   Lamp values: '' = off, g green, r red, o orange, y yellow. Capital = flashing, a number = flashes that many times. X = green and red in turn, P and Q = red in turn.
   d = device setting switches 1 to 8, w = SRC WCLK switches 1 to 4: 0 = up (off), 1 = down (on). */
const RSIO = (() => {
  const fresh = () => ({ pw: 1, dc: 0, src: [0, 0, 0, 0], card: ['none', 'none', 'none', 'none'], clk: 2, wci: 0, lock: 0, flash: 0, boot: '', pat: 1, eff: 1, uid: 1, d: [0, 0, 0, 0, 0, 0, 0, 0], w: [0, 0, 0, 0], sys: 'ok', syn: 'follow', hz: 48, msg: '', hi: '' });
  const CARDS = [['none', 'No card', '', 'There is no card in this slot, or a card that the unit does not support.'], ['lock', 'Card, synchronized', 'g', 'LOCK: the clock of the card is synchronized with the unit. If the sample rate is close, the lamp can also be green without real synchronization.'], ['sync', 'Card, different clock', 'G', 'SYNC ERROR: the card sends a valid clock, but it is not synchronized. Sound does not pass correctly. Switch SRC on for this slot.'], ['unlock', 'Card, no valid clock', 'r', 'UNLOCK: the card sends no valid clock. Sound does not pass correctly.'], ['wrong', 'Card, rate not supported', 'R', 'WRONG WORD CLOCK: the card does not support the sample rate of the chosen clock. Choose another rate, or switch SRC on. An analog card then works at the 48 kHz of the unit.']];
  const S = (id, on, a, b, n, what, p, k) => ({ id, on, a, b, n, what, p, k });
  const STATES = [
    S('ok', 'SYSTEM', 'g', '', 'Green lit', 'The unit works normally.', 11), S('int', 'SYSTEM', '', 'R2', 'Green off, red flashes 2 times', 'Internal error. Contact Yamaha for repair.', 22), S('mac', 'SYSTEM', '', 'R3', 'Green off, red flashes 3 times', 'The MAC address is damaged, so the unit cannot communicate. Contact Yamaha for repair.', 22), S('uid', 'SYSTEM', '', 'r', 'Green off, red lit', 'Another device has the same unit ID. Give each device its own.', 22, 'duplicate'), S('dip', 'SYSTEM', '', 'R', 'Green off, red flashing', 'The small switches are not set correctly. Check them.', 22),
    S('flows', 'SYSTEM', 'g', 'R', 'Green lit, red flashing', 'Too many Dante flows. Change some to multicast in Dante Controller.', 22, 'multicast'), S('fan', 'SYSTEM', 'g', 'R2', 'Green lit, red flashes 2 times', 'The fan has stopped. Check that nothing is caught in it. Contact Yamaha if it stays.', 22, 'cooling'), S('mem', 'SYSTEM', 'g', 'R3', 'Green lit, red flashes 3 times', 'The internal memory is damaged. In NORMAL mode, switch the unit off and on again. Contact Yamaha if it stays.', 22), S('dev', 'SYSTEM', 'g', 'r', 'Green lit, red lit', 'The small switches do not match the Dante settings. Check them, and switch Device Lock off in Dante Controller if it is on.', 22),
    S('follow', 'SYNC', 'g', '', 'Green lit', 'Normal. The unit follows the clock of another device.', 23, 'slave follower'), S('lead', 'SYNC', 'G', '', 'Green flashing', 'Normal. The unit is the clock leader. The manual calls this word clock master.', 23, 'master'), S('start', 'SYNC', '', 'o', 'Orange lit', 'Starting or synchronizing. The unit is muted. This can take up to 45 seconds.', 23, 'mute'), S('clock', 'SYNC', '', 'O', 'Orange flashing', 'The word clock is not set correctly. Set the clock leader and the sample rate on the mixer or in Dante Controller.', 23), S('cable', 'SYNC', '', 'O2', 'Orange flashes 2 times', 'No Dante connection. Check that the network cables are in and not damaged.', 23), S('wiring', 'SYNC', '', 'O3', 'Orange flashes 3 times', 'No other Dante devices found. Check how the network cables are connected.', 23),
    S('giga', 'SYNC', 'g', 'o', 'Green and orange lit', 'A device on the network does not support gigabit Ethernet. Green can also flash.', 23, 'gigabit'), S('sec', 'SYNC', 'g', 'O', 'Green lit, orange flashing', 'SECONDARY has taken over. Check the network on PRIMARY. Green can also flash.', 23, 'backup redundant'), S('secerr', 'SYNC', 'g', 'O2', 'Green lit, orange flashes 2 times', 'There is an error on SECONDARY. Check that network. Green can also flash.', 23, 'backup redundant'),
  ];
  const BOOT = { over: 'All LOCK, SRC and WORD CLOCK lamps flash red together: a card draws too much current or is faulty. Switch off and remove that card.', hw: 'The LOCK and SRC lamps flash red in turn: the hardware settings must be updated. Switch the unit on while you hold the SRC key of slot 3.', init: 'The LOCK and SRC lamps flash green and red in turn: the unit is back at its factory settings. Switch it off, put switches 7 and 8 up, and switch it on again.' };
  const CLK = ['WCLK IN', 'SLOT1 1/2', 'DANTE'];
  const card = (s, i) => CARDS.find(c => c[0] == s.card[i]), on = s => s.pw || s.dc, valid = s => [s.wci, ['lock', 'sync'].includes(s.card[0]), 1][s.clk];
  const srcOk = (s, i) => s.w[i] ? s.wci : ['lock', 'sync', 'wrong'].includes(s.card[i]);
  function lamps(s) {
    const L = {}, st = (o, id) => STATES.find(x => x.on == o && x.id == id), y = st('SYSTEM', s.sys), z = st('SYNC', s.syn), set = (id, v, b) => { L[id] = !on(s) ? '' : b !== undefined && s.boot ? b : s.flash ? (v && /[ro]/i.test(v) ? v[0].toUpperCase() : 'G') : v || ''; };
    for (let i = 0; i < 4; i++) { set('L' + i, card(s, i)[2], { over: 'R', hw: 'P', init: 'X' }[s.boot]); set('S' + i, s.src[i] ? srcOk(s, i) ? 'g' : 'r' : '', { over: 'R', hw: 'Q', init: 'X' }[s.boot]); }
    CLK.forEach((c, i) => set('C' + i, s.clk == i ? valid(s) ? 'g' : 'G' : '', s.boot == 'over' ? 'R' : '')); set('ya', y.a); set('yb', y.b); set('za', z.a); set('zb', z.b); L.int = s.pw ? 'g' : ''; L.ext = s.dc ? 'y' : ''; L.act = on(s) ? 'g' : ''; return L;
  }
  /* what each slot sends out: D = channels of Dante in blocks of 16, S = input of another slot */
  const PAT = { 1: ['D0', 'D1', 'D2', 'D3'], 2: ['D0', 'S0', 'S0', 'S0'], 3: ['D0', 'S0', 'D1', 'S2'], 4: ['S1', 'S0', 'S3', 'S2'], 5: ['D0', 'D0', 'D0', 'D0'], 6: ['D0', 'D0', 'D1', 'D1'], 7: ['D0', 'D1', 'S3', 'S2'] };
  const PN = ['User pattern', 'Each slot has its own Dante channels', 'Slot 1 goes to slots 2, 3 and 4', 'Slot 1 goes to 2, slot 3 goes to 4', 'Slots 1 and 2, and slots 3 and 4, are linked', 'The same Dante channels go to every slot', 'Two slots share the same Dante channels', 'Slots 1 and 2 to Dante, slots 3 and 4 linked'];
  const chans = (s, b) => { const n = s.hz > 50 ? 8 : 16; return `${b * n + 1}-${b * n + n}`; };
  const routes = s => s.eff ? PAT[s.eff].map((r, i) => ({ slot: i + 1, to: 'Dante ' + chans(s, i), from: r[0] == 'D' ? 'Dante ' + chans(s, +r[1]) : 'Slot ' + (+r[1] + 1) })) : null;
  const unit = s => (s.d[0] * 16 + s.uid).toString(16).toUpperCase().padStart(2, '0');
  const ip = s => [['AUTO IP', 'The address is 169.254.xx.xx.'], ['STATIC IP (AUTO)', 'The address is 192.168.0. followed by the unit ID.'], ['DHCP', 'The DHCP server of the network gives the address.'], ['STATIC IP (MANUAL)', 'You set the address with R Remote V4. Do that before you move the switches.']][s.d[1] * 2 + s.d[2]];
  function rows(s) {
    const m = s.d[6] + '' + s.d[7];
    return [
      { id: '1', k: 'UNIT ID', v: unit(s), t: 'The rotary switch together with switch 1. Up gives 00 to 0F, down gives 10 to 1F.', p: 10 }, { id: '23', k: '2 and 3: IP address', v: ip(s)[0], t: ip(s)[1], p: 10 },
      { id: '4', k: '4: SECONDARY', v: s.d[3] ? 'Redundant' : 'Daisy chain', t: s.d[3] ? 'SECONDARY takes over when PRIMARY fails.' : 'Goes on to the next device, without a network switch.', p: 11 }, { id: '5', k: '5', v: '', t: s.d[4] ? 'Not used. Leave it up.' : 'Not used.', p: 11, warn: s.d[4] },
      { id: '6', k: '6: converter', v: s.d[5] ? 'CARD' : 'NORMAL', t: s.d[5] ? 'Uses the converter on the MY8-AE96S card. Other cards still use the converter of the unit.' : 'Uses the converter of the unit.', p: [11, 20] },
      { id: '78', k: '7 and 8: start', v: m == '00' ? 'NORMAL' : m == '10' ? 'INITIALIZE' : '', t: m == '00' ? 'Starts with the settings of last time.' : m == '10' ? 'Erases the settings when you switch the unit on.' : 'The manual does not describe this position.', p: 11, warn: m != '00' },
      { id: 'w', k: 'SRC WCLK', v: s.w.map((v, i) => `${i + 1}: ${v ? 'WCLK IN' : 'SLOT'}`).join(', '), t: 'Clock of the converter for each slot.', p: 11 },
    ];
  }
  const late = 'The change works after three seconds.', offT = 'Switch the unit off before you move this switch. A change while it is on only works after you switch off and on again.';
  const srcMsg = (s, i) => !s.src[i] ? `SRC is off for slot ${i + 1}.` : srcOk(s, i) ? `SRC is on for slot ${i + 1}. The slot can now use another clock than the unit.` : `The SRC lamp of slot ${i + 1} is red, because the chosen clock (${s.w[i] ? 'WCLK IN' : 'SLOT'}) is not valid. Switch SRC off or move the SRC WCLK switch.`;
  const clkMsg = s => valid(s) ? `The unit follows ${['the WORD CLOCK IN connector', 'channels 1 and 2 of slot 1', 'the Dante network'][s.clk]}.` : `There is no valid clock on ${s.clk ? 'slot 1' : 'WORD CLOCK IN'}, so the lamp flashes. The unit works on the clock of Dante.`;
  function boot(s) { s.flash = s.lock; s.boot = ''; if (s.d[6] && !s.d[7]) { s.src = [0, 0, 0, 0]; s.clk = 2; s.lock = s.flash = 0; s.boot = 'init'; s.msg = BOOT.init; } else s.msg = s.lock ? 'The unit is on. The front is still locked.' : 'The unit is on.'; }
  function key(s, a) {
    const [k, v] = a.split(':'); s.hi = '';
    if (k == 'pw' || k == 'dc') { const was = on(s); s[k] ^= 1; if (!on(s)) { s.boot = ''; s.msg = 'The unit is off. Wait at least 6 seconds before you switch it on again.'; } else if (!was) boot(s); else s.msg = k == 'pw' ? s.pw ? 'Both power supplies are on.' : 'The unit goes on with the external power supply.' : s.dc ? 'Both power supplies are on. If one fails, the other takes over. Switch everything off before you connect or remove the plug.' : 'The unit goes on with its own power supply.'; return; }
    if (k == 'd') { const i = v - 1; s.d[i] ^= 1; const r = rows(s).find(r => r.id.includes(v)), t = r.v ? `${r.v}. ${r.t}` : r.t; s.msg = on(s) ? i == 5 ? `${t} ${late}` : i == 4 ? t : offT : t; return; }
    if (k == 'w') { s.w[v - 1] ^= 1; s.msg = `Slot ${v}: the converter uses the clock ${s.w[v - 1] ? 'on WORD CLOCK IN' : 'of the slot'}. ` + late; return; }
    if (k == 'uid') { s.uid = parseInt(v, 16); s.msg = on(s) ? offT : `Unit ID ${unit(s)}.`; return; }
    if (k == 'pat') { s.pat = parseInt(v, 16); if (s.pat < 8) { s.eff = s.pat; s.msg = s.pat ? `Pattern ${s.pat}: ${PN[s.pat].toLowerCase()}. ${late}` : 'User pattern: you make it yourself with R Remote V4 or a Yamaha CL or QL mixer. From the factory it is the same as pattern 1.'; } else s.msg = 'Positions 8 to F do nothing. The previous pattern stays.'; return; }
    if (k == 'hz') { s.hz = +v; s.msg = ''; return; } if (k == 'wci') { s.wci ^= 1; s.msg = s.clk == 0 ? clkMsg(s) : s.wci ? 'There is a clock on WORD CLOCK IN.' : 'There is no clock on WORD CLOCK IN.'; return; }
    if (k[0] == 'c' && /^c\d$/.test(k)) { const i = k[1] - 1; s.card[i] = v; s.boot = ''; s.msg = `Slot ${i + 1}. ` + card(s, i)[3]; return; }
    if (k == 'sys' || k == 'syn') { s[k] = v; s.flash = 0; s.msg = STATES.find(x => x.id == v && x.on == (k == 'sys' ? 'SYSTEM' : 'SYNC')).what; return; } if (k == 'boot') { s.boot = v; if (v && !on(s)) s.pw = 1; s.msg = BOOT[v] || ''; return; }
    if (!on(s)) { s.msg = 'The unit is off.'; return; } if (s.boot) { s.msg = BOOT[s.boot]; return; }
    if (k == 'lock') { s.lock ^= 1; s.flash = s.lock; s.msg = s.lock ? 'Locked. All lamps except POWER flash, and the front does nothing. Hold the SRC keys of slot 1 and slot 4 for 3 seconds again to unlock. The lock stays when you switch the unit off.' : 'Unlocked.'; return; }
    if (s.lock) { s.msg = 'The front is locked. Hold the SRC keys of slot 1 and slot 4 for at least 3 seconds to unlock it.'; return; }
    if (k == 's') { s.src[v - 1] ^= 1; s.msg = srcMsg(s, v - 1); } if (k == 'clk') { s.clk = (s.clk + 1) % 3; s.msg = clkMsg(s); }
  }
  /* 's/1', 'clk/0', 'lock', 'd/4', 'd/4/1', 'w', 'pat/3', 'sys/fan', 'boot/hw', 'card/sync', 'uid' */
  function go(s, g) {
    const [a, b, c] = g.split('/'); s.msg = ''; s.hi = a; if (a == 'd') { s.hi = 'd' + b; if (c) [...b].forEach((n, i) => { s.d[n - 1] = +c[i]; }); return; } if (a == 'w' || a == 'uid') return; if (a == 'pat') { if (b) key(s, 'pat:' + b); s.hi = a; return; }
    if (!on(s)) s.pw = 1; s.lock = s.flash = 0; s.boot = ''; if (a == 'lock') key(s, 'lock'); if (a == 'boot') key(s, 'boot:' + b); if (a == 'sys' || a == 'syn') key(s, a + ':' + b); if (a == 's') { s.src[0] = 1; s.msg = srcMsg(s, 0); } if (a == 'card') key(s, 'c1:' + b); if (a == 'clk') { s.clk = +b; s.msg = clkMsg(s); } s.hi = a;
  }
  return { fresh, lamps, rows, routes, key, go, STATES, CARDS, BOOT, CLK, PN, unit };
})();
