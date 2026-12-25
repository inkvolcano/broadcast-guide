/* Lamps and switches of the Yamaha SWP1 and SWP2, by the tables in the manuals. dip: 1 = up. v = VLAN of each port for the presets NORMAL, A, B, C (t = trunk). */
const SW = (() => {
  const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i), z = (n, s) => ({ n, v: s.split(' ') });
  const V8 = { NORMAL: '1 1 1 1 1 1 1 1 1 1', A: '1 1 2 2 1 1 2 2 t1 t1', B: '1 1 2 2 1 2 t1 t1 t2 t2', C: '1 1 2 2 1 1 2 2 1 2' };
  const V16 = { NORMAL: '1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1', A: '1 1 1 1 1 1 2 2 1 1 2 2 1 1 2 2 t1 t1', B: '1 1 1 1 1 1 2 2 1 1 2 2 1 2 t1 t1 t2 t2', C: '1 1 1 1 2 2 2 2 1 1 2 2 1 1 2 2 1 2' };
  const V10 = { NORMAL: '1 1 1 1 1 1 1 1 1 1 1 1', A: '1 1 1 1 2 2 1 1 2 2 t1 t1', B: '1 1 1 1 2 2 1 2 t1 t1 t2 t2', C: '1 1 1 2 2 2 1 1 2 2 1 2' };
  const row = (a, b, o = []) => [...seq(a, b).map((n, i) => [n, i]), ...o.map((n, i) => [n, 5 + i])];
  const M = {
    'swp1-8': { n: 'SWP1-8', v: V8, back: 4, f0: 5, opt: [9, 10], fib: [0, 0], one: [9, 10], rows: [row(1, 4), row(5, 8, [9, 10])], tw: 268, l2: 1190 },
    'swp1-8mmf': { n: 'SWP1-8MMF', v: V8, back: 4, f0: 5, opt: [9, 10], fib: [1, 0], one: [9, 10], rows: [row(1, 4), row(5, 8, [9, 10])], tw: 402, l2: 1056 },
    'swp1-16mmf': { n: 'SWP1-16MMF', v: V16, back: 12, f0: 13, opt: [17, 18], fib: [1, 0], one: [17, 18], rows: [row(1, 12), row(13, 16, [17, 18])], tw: 424, l2: 1034 },
    'swp2-10mmf': { n: 'SWP2-10MMF', v: V10, back: 6, f0: 7, opt: [11, 12], fib: [1, 1], one: [], rows: [row(1, 6), row(7, 10, [11, 12])], tw: 458, l2: 1001, std: '10GBASE-SR' },
    'swp2-10smf': { n: 'SWP2-10SMF', v: V10, back: 6, f0: 7, opt: [11, 12], fib: [1, 1], one: [], rows: [row(1, 6), row(7, 10, [11, 12])], tw: 454, l2: 1005, std: '10GBASE-LR' },
  };
  const DEF = 'swp1-16mmf', MODES = ['LINK/ACT', 'STATUS', 'VLAN', 'OFF'];
  const start = s => { s.dante = s.dip[0]; s.pre = s.dip[1] ? s.dip[2] ? 'NORMAL' : 'B' : s.dip[2] ? 'A' : 'C'; s.on = 1; };
  const fresh = m => { m = M[m] ? m : DEF; const s = { m, mode: 0, dip: [1, 1, 1, 1], link: {}, loop: {}, init: 0, sel: 0, msg: '' }; start(s); return s; };
  const nums = s => M[s.m].rows.flat().map(a => a[0]), fib = (s, n) => { const i = M[s.m].opt.indexOf(n); return i < 0 ? 0 : M[s.m].fib[i] ? 1 : 2; };
  const vlan = (s, n) => s.dante ? M[s.m].v[s.pre].split(' ')[n - 1] : '';
  function lamps(s) { const port = {}, none = ['', '']; for (const n of nums(s)) { const l = s.link[n]; port[n] = !s.on ? none : s.init ? ['o', 'o'] : s.mode == 0 ? l ? ['g', l == 1000 ? 'g' : l == 100 ? 'o' : ''] : none : s.mode == 1 ? s.loop[n] ? ['o', 'o'] : none : s.mode == 2 ? { 1: none, 2: ['g', ''], t1: ['o', 'o'], t2: ['o', 'o'], '': none }[vlan(s, n)] : none; }
    return { power: s.on, mode: MODES.map((_, i) => s.on && (s.init ? i % 2 : i == s.mode)), port }; }
  function key(s, a) { s.msg = ''; const [k0, v] = String(a).split(':');
    if (k0 == 'model') { if (M[v]) Object.assign(s, fresh(v)); return; }
    if (k0 == 'dip') { const i = +v - 1; if (i >= 0 && i < 4) { s.dip[i] = s.dip[i] ? 0 : 1; s.msg = s.on ? 'Nothing changes yet. The switches only work when you switch the unit on.' : ''; } return; }
    if (k0 == 'power') { if (s.on) { s.on = s.init = 0; } else start(s); return; }
    if (k0 == 'restart') { s.init = 0; start(s); return; }
    if (k0 == 'reset') { if (/swp1/.test(s.m)) { s.link = {}; s.loop = {}; start(s); s.mode = 0; s.init = 1; } return; }
    if (k0 == 'fresh') { Object.assign(s, fresh(s.m)); return; }
    if (!s.on) { s.msg = 'The unit is off.'; return; }
    if (k0 == 'mode') { if (s.init) { s.init = 0; s.msg = 'Button released. The unit goes back to the factory settings and starts again by itself.'; } else s.mode = (s.mode + 1) % 4; }
    if (k0 == 'port') { const n = +v; if (!nums(s).includes(n)) return; if (fib(s, n) == 2) { s.msg = 'This port only works with the optional MMF-SWP1.'; return; } const L = fib(s, n) ? [0, 1000] : [0, 1000, 100, 10], i = L.indexOf(s.link[n] || 0); s.link[n] = L[(i + 1) % L.length]; if (!s.link[n]) delete s.loop[n]; s.sel = n; }
    if (k0 == 'loop') { const n = s.sel && s.link[s.sel] ? s.sel : +Object.keys(s.link).find(q => s.link[q]) || 0; if (!n) s.msg = 'Connect a port first.'; else { s.loop[n] = s.loop[n] ? 0 : 1; s.msg = s.loop[n] ? `Port ${n} is in a loop, so the switch stops the traffic on it.` : `The loop on port ${n} is gone.`; } }
  }
  function go(s, g) { const d = { link: 0, status: 1, vlan: 2, off: 3 }; s.msg = ''; if (g in d) { if (!s.on) start(s); s.init = 0; s.mode = d[g]; if (g != 'vlan' && g != 'off' && !Object.values(s.link).some(Boolean)) { const [a, b, c] = nums(s); s.link[a] = s.link[b] = 1000; s.link[c] = 100; s.sel = a; } if (g == 'status' && !Object.values(s.loop).some(Boolean)) { const n = +Object.keys(s.link)[0]; s.loop[n] = 1; } }
    else if (/^pre[NABC]$/.test(g)) { const p = g[3]; s.init = 0; s.dip = [1, p == 'N' || p == 'B' ? 1 : 0, p == 'N' || p == 'A' ? 1 : 0, s.dip[3]]; start(s); s.mode = 2; } else if (g == 'user') { s.init = 0; s.dip[0] = 0; start(s); s.mode = 2; } else if (g == 'dip') { s.init = 0; s.on = 0; } else if (g == 'reset') key(s, 'reset'); }
  function info(s) { const p = /swp1/.test(s.m) ? 1 : 2; if (!s.on) return { n: 'Switched off', t: 'Now the small switches can be set. They only work at the next start.', p: 11 }; if (s.init) return { n: 'Back to the factory settings', t: 'STATUS, OFF and all port lamps are lit, the port lamps in orange. Release LED MODE now.', p: 14 };
    const cfg = s.dante ? `Started with DANTE, VLAN preset ${s.pre}.` : 'Started with USER, so with your own settings.';
    return [{ n: 'LINK/ACT', t: 'Upper lamp: green is connected, flashing is traffic. Lower lamp: green is 1000 Mbps' + (p == 2 ? ' (or 10 gigabit on an optical port)' : '') + ', orange 100 Mbps, off 10 Mbps. ' + cfg, p: 14 }, { n: 'STATUS', t: 'Both lamps flash orange when a loop was found and the traffic was stopped' + (p == 2 ? ', or when an optical port gets a wrong light level' : '') + '.', p: 14 }, { n: 'VLAN', t: s.dante ? 'Off is VLAN 1, upper lamp green is VLAN 2, both orange is a trunk. ' + cfg : cfg + ' The lamps then show your own VLANs, which this guide does not know.', p: [12, 14] }, { n: 'OFF', t: 'All port lamps stay off.', p: 14 }][s.mode]; }
  return { M, MODES, def: DEF, fresh, lamps, key, go, info, nums, fib, vlan };
})();
