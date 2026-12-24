/* Yamaha Tio1608-D: what the switches mean, from the Owner's Manual (pages 9 to 14). Shared by the page, the working copy (menu.html) and the 3D model.
   d = the eight small switches: 0 = up, 1 = down. */
const TIO = (() => {
  const fresh = () => ({ id: 1, qc: 0, d: [0, 0, 0, 0, 0, 0, 0, 0], fan: 0, p48: 0, lamp: 'ok', msg: '' });
  /* lamp patterns of pages 17 and 18. a = green, b = red or orange: 0 off, 1 lit, f flashing, 2 or 3 = number of flashes */
  const L = (id, on, a, b, n, what, p, k) => ({ id, on, a, b, n, what, p, k });
  const LAMPS = [
    L('ok', 'SYSTEM', 1, 0, 'Normal', 'The box works.', 10), L('dante', 'SYSTEM', 0, 2, 'Dante error', 'The box is faulty. Contact Yamaha.', 16), L('mac', 'SYSTEM', 0, 3, 'MAC address damaged', 'Dante does not work. Contact Yamaha.', 16), L('id', 'SYSTEM', 0, 1, 'Same unit ID twice', 'Give each box on the Dante network its own unit ID.', 16, 'duplicate'),
    L('flows', 'SYSTEM', 1, 'f', 'Too many Dante flows', 'Use fewer flows, for example by changing some to multicast in Dante Controller.', 16, 'multicast'), L('ha', 'SYSTEM', 1, 2, 'Error in the input amplifiers', 'Switch the box off and on again. Contact Yamaha if it stays.', 16, 'head amp'), L('mem', 'SYSTEM', 1, 3, 'Memory error', 'In RESUME mode, switch the box off and on again. Contact Yamaha if it stays.', 16), L('dip', 'SYSTEM', 1, 1, 'Small switches do not match the Dante settings', 'Check the small switches. Switch Device Lock off in Dante Controller if it is on.', 16, 'dip device lock'),
    L('follow', 'SYNC', 1, 0, 'Clock follower', 'Normal. The box follows the clock of another device.', 17), L('lead', 'SYNC', 'f', 0, 'Clock leader', 'Normal. The other devices follow the clock of this box.', 17, 'master'), L('wait', 'SYNC', 0, 1, 'Starting, or waiting for the mixer', 'Starting can take up to 45 seconds. In REFRESH mode the box is muted until the mixer sends its settings.', 17, 'mute no sound'), L('clock', 'SYNC', 0, 'f', 'Wrong clock settings', 'Check the clock leader and the sample rate of the box and in Dante Controller.', 17, 'sample rate'), L('cable', 'SYNC', 0, 2, 'No Dante network', 'Check that the cables are whole and connected well.', 17), L('wiring', 'SYNC', 0, 3, 'No other Dante devices found', 'Check how the network cables are connected.', 17),
    L('giga', 'SYNC', 1, 1, 'A device is too slow', 'Everything on the network must support gigabit Ethernet. The green lamp can also flash.', 17, 'gigabit'), L('sec', 'SYNC', 1, 'f', 'Running on SECONDARY', 'Check the network on PRIMARY. The green lamp can also flash.', 17, 'backup redundant'), L('secerr', 'SYNC', 1, 2, 'Error on SECONDARY', 'Check the network on SECONDARY. The green lamp can also flash.', 17, 'backup redundant'),
  ];
  const two = (s, a) => s.d[a - 1] * 2 + s.d[a];
  const unit = s => s.qc ? '0' + s.id : (two(s, 1) * 3 + s.id).toString(16).toUpperCase().padStart(2, '0');
  const start = s => [['REFRESH', 'At the start the box takes the settings of the mixer. Until then it is muted.'], ['Update mode', 'For maintenance. You normally do not use this.'], ['RESUME', 'The box starts as it was when you last used it.'], ['Diagnostic mode', 'For maintenance. You normally do not use this.']][two(s, 7)];
  const ip = s => [['Auto IP', 'The box gives itself an address (link local).'], ['DHCP', 'The network gives the address.'], ['Static IP Auto', 'The address is 192.168.0. followed by the unit ID.'], ['Static IP Manual', 'You set the address with a program such as R Remote.']][two(s, 5)];
  const off = 'Quick Config is ON, so this switch does nothing.';
  function rows(s) {
    const maint = s.d[7];
    return [
      { k: 'QUICK CONFIG', v: s.qc ? 'ON' : 'OFF', t: s.qc ? 'A Yamaha TF mixer with an NY64-D card sets the box up by itself.' : 'You set the box up yourself, with these switches and Dante Controller.', p: s.qc ? 13 : 14 },
      { k: 'Unit ID', v: unit(s), t: s.qc ? 'Only the UNIT ID switch on the front counts. Small switches 1 and 2 do nothing.' : 'The UNIT ID switch on the front together with small switches 1 and 2.', p: s.qc ? 9 : 11 },
      { k: 'Switch 3', v: s.d[2] ? maint ? 'No reset' : 'Reset at the next start' : 'Off', t: s.d[2] ? maint ? 'In update mode and diagnostic mode the box is not reset.' : 'The box goes back to its factory settings when you switch it on. After that it starts in the mode of switches 7 and 8.' : 'The box keeps its settings.', p: maint && s.d[2] ? 12 : 11, warn: s.d[2] },
      { k: 'SECONDARY port', v: s.qc ? 'Daisy chain' : s.d[3] ? 'Redundant' : 'Daisy chain', t: s.qc ? off : s.d[3] ? 'SECONDARY is a backup of PRIMARY. The mixer controls the gain through PRIMARY only.' : 'What comes in on one connector goes out on the other, to the next box.', p: s.qc ? 14 : 12 },
      { k: 'IP address', v: s.qc ? 'Previous setting' : ip(s)[0], t: s.qc ? 'Quick Config keeps the setting that was used before.' : ip(s)[1], p: s.qc ? 14 : 12 },
      { k: 'Start', v: s.qc && !s.d[7] ? 'Set by Quick Config' : start(s)[0], t: s.qc && !s.d[7] ? 'REFRESH and RESUME do nothing when Quick Config is on.' : start(s)[1], p: 12 },
      { k: 'FAN', v: s.fan ? 'HIGH' : 'LOW', t: s.fan ? 'More cooling. Use it in the heat, in the sun, or with three or more boxes on top of each other.' : 'Quieter. This is the setting from the factory.', p: 11 },
      { k: '+48V MASTER', v: s.p48 ? 'ON' : 'OFF', t: s.p48 ? 'Inputs with phantom power switched on get 48 volts.' : 'No input gets phantom power.', p: 10 },
    ];
  }
  function key(s, a) {
    const [k, v] = a.split(':'), live = k == 'fan' || k == 'p48';
    if (k == 'd') s.d[v - 1] ^= 1; if (k == 'id') s.id = +v; if (k == 'qc') s.qc ^= 1; if (live) s[k] ^= 1; if (k == 'lamp') { s.lamp = v; s.msg = ''; return; } if (k == 'up') s.d = s.d.map(() => 0);
    s.msg = live ? 'You can move this switch while the box is on.' : 'Switch the box off before you move this switch. A change while it is on has no effect.';
  }
  /* 'd/4', 'd/56', 'id', 'qc/1', 'compat', ... */
  function go(s, g) { const [a, b] = g.split('/'); s.hi = a == 'd' ? b : a; s.msg = ''; if (a == 'lamp') s.lamp = b; if (a == 'reset') { s.d[2] = 1; s.d[7] = 0; s.hi = '3'; } if (a == 'red') { s.qc = 0; s.d[3] = 1; s.hi = '4'; } if (a == 'chain') { s.d[3] = 0; s.hi = '4'; } if (a == 'resume') { s.qc = 0; s.d[2] = 0; s.d[6] = 1; s.d[7] = 0; s.hi = '78'; } if (a == 'quick') { s.qc = 1; s.d = [0, 0, 0, 0, 0, 0, 0, 0]; s.hi = 'qc'; } }
  return { fresh, LAMPS, rows, key, go, unit };
})();
