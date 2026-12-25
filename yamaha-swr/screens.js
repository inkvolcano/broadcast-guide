/* Lamps of the Yamaha SWR2311P-10G, by the tables on pages 16 to 19 of the manual. */
const SW = (() => {
  const MODES = ['LINK/ACT', 'PoE', 'VLAN', 'STATUS', 'OFF'], ML = [['g', ''], ['o', ''], ['', 'g'], ['', 'o'], ['', '']];
  const N = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], up = n => n > 8;
  const VL = [['', ''], ['g', ''], ['o', ''], ['', 'g'], ['', 'o'], ['g', 'o'], ['o', 'g'], ['g', 'g'], ['o', 'o']], VN = ['VLAN 1 only', '1st VLAN ID', '2nd VLAN ID', '3rd VLAN ID', '4th VLAN ID', '5th VLAN ID', '6th VLAN ID', '7th or later', 'More than one'];
  const ERR = { loop: { n: 'Loop', l: ['of', ''], t: 'A loop was found. The port is blocked or shut down.' }, dev: { n: 'Device fault', l: ['o', ''], t: 'The powered device has a fault and gets no power.' }, tot: { n: 'Total power', l: ['', 'of'], t: 'The total of 240 W is passed, or there is no safe room for one more device.' }, one: { n: 'Port power', l: ['', 'o'], t: 'This port took more power than its device class allows.' }, opt: { n: 'Light level', l: ['of', ''], t: 'The light level of the SFP port is wrong.' } };
  const links = n => up(n) ? [0, 1000, 'SFP'] : [0, 1000, 100, 10], errs = (s, n) => s.link[n] == 'SFP' ? ['loop', 'opt'] : up(n) ? ['loop'] : ['loop', 'dev', 'tot', 'one'];
  const fresh = () => ({ on: 1, mode: 0, link: {}, poe: {}, vlan: {}, err: {}, cleared: 0, sd: 0, hot: 0, sel: 1, msg: '' });
  const bad = s => N.filter(n => s.err[n]);
  function lamps(s) { const port = {}, sfp = {}; for (const n of N) { sfp[n] = s.link[n] == 'SFP'; const l = s.link[n], e = ERR[s.err[n]]; port[n] = !s.on || s.mode == 4 ? ['', ''] : s.mode == 0 ? l ? ['g', l == 100 ? 'o' : l == 10 ? '' : 'g'] : ['', ''] : s.mode == 1 ? [l && s.poe[n] && !['dev', 'tot', 'one'].includes(s.err[n]) ? 'g' : '', ''] : s.mode == 2 ? VL[s.vlan[n] || 0] : e ? e.l.map(c => c[0] || '') : ['', '']; }
    return { power: s.on ? s.hot ? 'o' : 'g' : '', sd: s.on && s.sd ? 'g' : '', mode: s.on ? ML[s.mode] : ['', ''], port, sfp }; }
  const flash = (s, n, j) => !!(s.on && s.mode == 3 && s.err[n] && ERR[s.err[n]].l[j][1]);
  function key(s, a) { s.msg = ''; const [k0, v] = String(a).split(':'), n = s.sel;
    if (k0 == 'model') return; if (k0 == 'fresh') { Object.assign(s, fresh()); return; } if (k0 == 'power') { s.on = s.on ? 0 : 1; s.mode = bad(s).length ? 3 : 0; return; }
    if (k0 == 'port') { if (N.includes(+v)) s.sel = +v; return; } if (k0 == 'sd') { s.sd = s.sd ? 0 : 1; return; } if (k0 == 'hot') { s.hot = s.hot ? 0 : 1; return; }
    if (k0 == 'link') { const x = v == 'SFP' ? v : +v; if (!links(n).includes(x)) return; s.link[n] = x; if (!x) s.poe[n] = 0; if (s.err[n] && !errs(s, n).includes(s.err[n])) key(s, 'err:'); return; }
    if (k0 == 'poe') { if (up(n)) { s.msg = 'Ports 9 and 10 do not give power.'; return; } s.poe[n] = s.poe[n] ? 0 : 1; if (s.poe[n] && !s.link[n]) s.link[n] = 1000; return; }
    if (k0 == 'vlan') { if (VN[+v]) s.vlan[n] = +v; return; }
    if (k0 == 'err') { if (!v || s.err[n] == v) { s.err[n] = ''; if (!bad(s).length && s.mode == 3) { s.mode = 0; s.msg = 'All errors are gone, so the lamps go back to LINK/ACT.'; } } else if (errs(s, n).includes(v)) { s.err[n] = v; if (!s.link[n]) s.link[n] = 1000; if (['dev', 'tot', 'one'].includes(v)) s.poe[n] = 1; s.mode = 3; s.msg = 'The unit went to STATUS by itself, because of the error.'; } return; }
    if (!s.on) { s.msg = 'The unit is off.'; return; }
    if (k0 == 'mode') s.mode = (s.mode + 1) % 5; if (k0 == 'hold') { s.err = {}; s.mode = 0; s.msg = 'The errors are cleared by hand. The lamps are back at LINK/ACT.'; } }
  function go(s, g) { s.msg = ''; const i = { link: 0, poe: 1, vlan: 2, status: 3, off: 4 }[g]; if (g == 'hot') { s.on = 1; s.hot = 1; return; } if (g == 'sd') { s.on = 1; s.sd = 1; return; } if (i == null) return; s.on = 1; s.mode = i; const any = o => Object.values(o).some(Boolean);
    if (i < 2 && !any(s.link)) Object.assign(s.link, { 1: 1000, 2: 1000, 3: 100, 9: 'SFP' }); if (i == 1 && !any(s.poe)) { s.poe[1] = s.poe[2] = 1; s.link[1] = s.link[1] || 1000; s.link[2] = s.link[2] || 1000; } if (i == 2 && !any(s.vlan)) Object.assign(s.vlan, { 1: 1, 2: 1, 3: 2, 4: 8 }); if (i == 3 && !bad(s).length) { s.sel = 1; key(s, 'err:loop'); } }
  function info(s) { if (!s.on) return { n: 'Switched off', t: 'All lamps are off. The switch has no power key: it is on when it has power.', p: [11, 32] };
    if (s.hot) return { n: 'POWER is orange', t: 'A fan has stopped, or it is too hot inside. With a stopped fan, stop using the unit at once. The Web GUI shows which of the two it is.', p: 11 }; const e = ERR[s.err[s.sel]];
    return [{ n: 'LINK/ACT', t: 'Left lamp: green is connected, flashing is traffic. Right lamp: green is 1000 Mbps, orange 100 Mbps, off 10 Mbps.', p: [16, 17] }, { n: 'PoE', t: 'Left lamp: green means that this port gives power to a device. The right lamp stays off.', p: [16, 18] }, { n: 'VLAN', t: 'The two lamps show the place of the VLAN in the list, from the lowest ID up. VLAN 1 is the default and is not shown.', p: [16, 18] }, { n: 'STATUS', t: e ? `Port ${s.sel}: ${e.t}` : 'Shows which ports have an error. No lamp is good.', p: [16, 18, 19] }, { n: 'OFF', t: 'All port lamps stay off.', p: [16, 19] }][s.mode]; }
  return { MODES, N, VN, ERR, links, errs, up, fresh, lamps, flash, key, go, info };
})();
