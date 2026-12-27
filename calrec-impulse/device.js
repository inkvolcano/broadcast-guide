/* Calrec ImPulse core: 3D model and the Guide() call. Text is in content.js. Scale: 1/40 unit per mm.
   Positions are measured in mm from the front pictures of the core and its modules in the Installation Manual (p. 14 to 19). */
{
const U = 1 / 40, W = 483, H = 222, D = 500, run = (n, f) => Array.from({ length: n }, (_, i) => f(i));
function build(k) {
  const b = BehringerParts(k, U, .3), { S, pl, metal, T } = b, scene = k.scene, INK = '#1b1b1b', BLUE = '#118fce', DARK = '#2a2b2d', PLATE = '#d6d6d3'; b.light();
  const at = (m, x, y, z) => k.put(scene, m, x * U, y * U, z * U), turn = (ls, deg) => b.turned(ls, deg * Math.PI / 180);
  const Z = D / 2, F = b.panel(null, 'left', W, H, 1, 0, 0, Z), B = b.panel(null, 'left', W, H, 1, 0, 0, Z - 7);
  const px = x => x - W / 2, py = y => H / 2 - y;
  /* chassis: body, dark front frame with rack slots, rails at the top and bottom */
  at(b.box(444, H - 1, D - 10, pl('#b9bab9')), 0, 0, -5);
  at(b.extrude(b.shape([[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]], [37.5, 110.5, 183].flatMap(y => [8.5, 474.5].map(x => b.slot(px(x), py(y), 10.5, 7)))), 3, pl(DARK), .4), 0, 0, Z - 10);
  at(b.box(440, 14, 6, pl('#222325')), 0, py(214), Z - 5);
  const led = (id, x, y, c = 'g', on = 1) => F.led(id, [[x, y]], on ? { g: '#4fe04a', y: '#ffd21f' }[c] : '#8d8f8c', on, .75);
  const sfp = (s = 1) => turn([S(b.frame(14.6, 13.4, 1.6, .8, .3, metal('#8f9393', .45))), S(b.box(13.2, 12, .4, pl('#26282a'))), S(b.box(10.6, 2.6, .5, pl('#0a0a0a')), .4), { ...S({ geometry: b.join(run(10, i => b.box(.4, 1.8, .1, pl('#fff')).geometry.translate((i - 4.5) * U, 0, 0))), material: metal('#b98f3a', .4) }, .95), flat: 1 }, S(b.box(9, 2.4, 1.2, metal('#777b7b', .45)), .4, 0, 4.6)], 90 * s);
  const cage = (id, x, y) => F.many(null, [[x, y]], [S(b.box(27.4, 31, 1, metal('#7f8383', .5)))]);
  const screw = (p, l, r = 5) => p.many(null, l, [S(b.cyl(r, 4, pl('#1c1c1d'), r * .94)), S(b.cyl(r * .58, 4.6, metal('#b9bcbb', .4))), { ...S(b.box(r * .8, .8, .06, pl('#222')), 4.64), flat: 1 }, { ...S(b.box(.8, r * .8, .06, pl('#222')), 4.64), flat: 1 }]);
  /* ejector handles: blue, one row above and one below, with a latch at the bottom */
  const handle = up => [S(b.extrude(b.shape(up ? [[-20.3, -5], [20.3, -5], [20.3, 2.4], [18, 5], [-18, 5], [-20.3, 2.4]] : [[-18.6, -5], [18.6, -5], [20.3, -2.6], [20.3, 2.6], [18, 5.2], [-18, 5.2], [-20.3, 2.6], [-20.3, -2.6]]), 15, pl(BLUE), 1.4))];
  const tag = (id, x, t) => { F.many(id, [[x, 23]], handle(1), { zoom: 7 }); F.many(id, [[x, 202]], [...handle(0), S(b.rbox(15.4, 9, 9, 1, pl('#0f7db4'), .5), 0, 0, -9.6), S({ geometry: b.join([-3.6, 3.6].map(q => b.box(3, 7, .4, pl('#fff')).geometry.translate(q * U, -9.6 * U, 0))), material: pl('#0a5f8a') }, 9)], { zoom: 7 });
    F.put(b.rbox(15.6, 5.4, .8, .8, pl('#e6e6e3'), .1), x, 25, 15); const m = k.text(t, { h: 2.7 * U, color: '#1b1b1b' }); F.put(m, x, 25, 16); };
  /* module plate with its printing */
  const X0 = { p1: 22, c: 76.5, d: 127.4, r0: 219.5, r1: 265.4, r2: 311, r3: 357, p2: 402.6 };
  function plate(id, x, a, c, draw) { const w = c - a, m = b.rbox(w, 203, 6, .8, pl(PLATE), .3); B.put(m, x + (a + c) / 2, 104, 1); F.many(id, [[x + (a + c) / 2, 7]], [S(b.box(w, 13.4, .5, pl('#cfcfcc')))], { zoom: 10 }); F.print(x + a, 2.6, x + c, 205, PLATE, (g, L) => { const M = { ...L }; draw(g, L, v => x + v); }, 8); }
  /* honeycomb grille, drawn, inside a box or circle */
  const comb = (L, clip) => { const g = L.g, s = L.s; g.save(); clip(g, L); g.clip(); g.fillStyle = '#2f3133'; g.fillRect(0, 0, 1e4, 1e4); g.strokeStyle = '#d4d4d1'; g.lineWidth = .42 * s; const r = 2.75 * s, dx = r * Math.sqrt(3), dy = r * 1.5; g.beginPath(); for (let j = 0; j * dy < g.canvas.height + r; j++) for (let i = -1; i * dx < g.canvas.width + r; i++) { const x = i * dx + (j % 2 ? dx / 2 : 0), y = j * dy; for (let q = 0; q < 4; q++) { const t = Math.PI / 6 + q * Math.PI / 3; g[q ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } } g.stroke(); g.restore(); };
  /* bent black bars over a grille: ends at y + d, middle at y */
  const bar = (x0, x1, f0, f1, y, d, h = 3) => { const t = [[x0, y + d - h / 2], [f0 - 4.5, y + d - h / 2], [f0, y - h / 2], [f1, y - h / 2], [f1 + 4.5, y + d - h / 2], [x1, y + d - h / 2]], c = t.map(([x, v]) => [x, v + h]).reverse(); return [...t, ...c]; };
  const bars = (id, x, ox, oy, list, posts) => F.many(id, [[x + ox, oy]], [...list.map(q => S(b.extrude(b.shape(q.map(([a, c]) => [a - ox, oy - c])), 7, pl('#1e1f21'), .8), 2)), ...posts.map(([a, c, w, h]) => S(b.rbox(w, h, 8, .8, pl('#1e1f21'), .5), 0, a - ox, oy - c))], { zoom: 9 });

  /* power supplies */
  for (const x of [X0.p1, X0.p2]) {
    plate('p-mod', x, 1.6, 53.4, (g, L, q) => { for (const [a, c] of [[14, 36], [42.5, 36], [14, 82], [42.5, 82]]) { g.beginPath(); g.arc(L.X(q(a)), L.Y(c), 2.1 * L.s, 0, 7); g.strokeStyle = '#8b8d8b'; g.lineWidth = .3 * L.s; g.stroke(); } });
    tag('p-hand', x + 27.5, 'PSU'); F.one('p-ok', x + 28.4, 59.3, [S(b.frame(37.6, 33.6, 1.2, .8, 5.6, metal('#d9dbda', .4))), S(b.rbox(36.4, 32.4, 1, 5, pl('#0b0b0c'), .2))], { zoom: 6 });
    F.one('p-ac', x + 28.4, 121, turn([S(b.shapeMesh([[-24, -4.4], [-12.4, -11.5], [12.4, -11.5], [24, -4.4], [24, 4.4], [12.4, 11.5], [-12.4, 11.5], [-24, 4.4]], 2, pl('#121213'))), ...b.iec().map(l => { l.geo.translate(0, 0, 2 * U); return l; }), S({ geometry: b.join([-20.4, 20.4].map(v => b.shapeMesh(run(6, i => [Math.sin(i * Math.PI / 3) * 3.4 + v, Math.cos(i * Math.PI / 3) * 3.4]), 4, pl('#fff')).geometry)), material: metal('#d2d5d4', .35) }, 2)], -90), { zoom: 6 });
    F.one('p-clip', x + 28.4, 121, [S(b.bar([[-1, 15.6, 5], [-13.6, 14, 9], [-13.6, 9, 16], [-7, 7, 20], [-7, -7, 20], [-13.6, -9, 16], [-13.6, -14, 9], [-1, -15.6, 5]], .9, metal('#c9cccb', .3), 3))], { zoom: 6 });
    F.many(null, [[x + 30, 192.6]], [S(b.cyl(3, .8, metal('#d2d5d4', .4))), S(b.cyl(1.1, .85, pl('#222')))]); screw(F, [[x + 27.2, 6.4]]);
  }
  /* control processor */
  { const x = X0.c;
    plate('c-mod', x, 1.6, 50.4, (g, L, q) => { comb(L, (g, L) => { g.beginPath(); g.rect(L.X(q(8)), L.Y(28), 36 * L.s, 33 * L.s); }); const t = (a, u, y, z = 2.5, al = 'center') => L.t(a, q(u), y, z, INK, al);
      t('Reset', 37.8, 67.4, 2.5, 'right'); t('PTP', 15.2, 77, 2.5, 'right'); t('In/Out', 15.2, 80, 2.5, 'right'); t('1', 46.9, 76.4); t('P', 46.9, 81.6); t('2', 46.9, 86.8); t('Wclck', 21.7, 89.4); t('Video', 37.3, 89.4);
      L.wire([[q(46.2), 95.6], [q(46.2), 98.6], [q(44), 98.6]], .4, INK); L.wire([[q(46.2), 105], [q(46.2), 108], [q(21.7), 108], [q(21.7), 106]], .4, INK);
      ['Primary', 'Core', 'Twin', 'Module', 'Fan'].forEach((a, i) => t(a, 44.2, 111.6 + 4.05 * i, 2.5, 'right')); t('1', 12.4, 140); t('2', 47, 140); [3, 4, 5, 6].forEach((a, i) => t(a, 47.2, 160.4 + 7.15 * i)); });
    tag('c-hand', x + 25.6, 'Control'); screw(F, [[x + 25.6, 6.4]]);
    bars('c-fan', x, 25.7, 45, [35, 44, 52.6, 61].map(y => bar(5, 46.4, 14.6, 36.8, y, -5)), [[7, 43.4, 4, 29], [44.4, 43.4, 4, 29]]);
    F.one('c-reset', x + 40.6, 67.4, [S(b.ring(2.1, 1.4, .5, metal('#777a7a', .5))), S(b.cyl(1.4, .2, pl('#3a3a3a')))], { zoom: 4 });
    F.many(null, [[x + 31, 79]], [S(b.box(28, 16.6, 1, metal('#7f8383', .5)))]); F.one('c-ptp', x + 24.2, 79, sfp(1), { zoom: 5, z: 1 }); F.one('c-ptp', x + 37.4, 79, sfp(-1), { zoom: 5, z: 1 });
    led('c-lptp', x + 46.2, 73.6); led('c-lptp', x + 46.2, 78.8); led('c-lptp', x + 46.2, 84); led('c-lsync', x + 46.2, 93.6, 'g', 0); led('c-lsync', x + 46.2, 103.2, 'g', 0);
    const bnc = () => [S(b.ring(6.8, 4.8, 1.4, metal('#5e6161', .4))), S(b.ring(4.8, 3.7, 8.5, metal('#8c9090', .35))), S(b.cyl(3.7, 4.6, pl('#444'))), S(b.cyl(.7, 7, metal('#d9b45a'))), S(b.box(12, 1.7, 1.7, metal('#8c9090')), 5.6)];
    F.one('c-wclk', x + 21.7, 98.6, bnc(), { zoom: 5 }); F.one('c-video', x + 37.3, 98.6, bnc(), { zoom: 5 }); F.many(null, [[x + 29.4, 92.6], [x + 29.4, 104.2]], [S(b.cyl(2, .8, metal('#d2d5d4', .4))), { ...S(b.box(2.4, .5, .06, pl('#333')), .84), flat: 1 }, { ...S(b.box(.5, 2.4, .06, pl('#333')), .84), flat: 1 }]);
    ['c-lprim', 'c-lcore', 'c-ltwin', 'c-lok', 'c-lok'].forEach((id, i) => led(id, x + 46.2, 111.6 + 4.05 * i));
    F.many(null, [[x + 30, 140]], [S(b.box(29.4, 19, 1, metal('#8d9190', .5)))]); const rj = r => b.rj45(r, 16, 13.6); F.one('c-rj1', x + 22.8, 140, rj(1), { zoom: 5, z: 1 }); F.one('c-rj2', x + 37.2, 140, rj(-1), { zoom: 5, z: 1 });
    cage(null, x + 31, 168.6); [[24.2, 161], [37.8, 161], [24.2, 176.2], [37.8, 176.2]].forEach(([a, y], i) => { F.one('c-sfp' + (i + 3), x + a, y, sfp(i % 2 ? -1 : 1), { zoom: 5, z: 1 }); led('c-lsfp', x + 46.2, 157.4 + 7.15 * i); });
  }
  /* DSP carrier with two fans */
  { const x = X0.d;
    plate('d-mod', x, 1.6, 91.4, (g, L, q) => { for (const y of [68, 157]) comb(L, (g, L) => { g.beginPath(); g.arc(L.X(q(44.6)), L.Y(y), 38.5 * L.s, 0, 7); }); L.t('Module', q(85.4), 110.8, 2.5, INK, 'right'); L.t('Fan', q(85.4), 118, 2.5, INK, 'right'); });
    tag('d-hand', x + 25.6, 'DSP'); tag('d-hand', x + 68.4, 'DSP'); screw(F, [[x + 23, 6.4], [x + 69.8, 6.4]]);
    bars('d-fan', x, 47, 66, [35, 43.6, 52.2, 60.9, 69.6, 78.2, 86.9, 95.6, 104].map(y => bar(3.6, 91, 15, 79.4, y, -5)), [[5.8, 65, 4.4, 71], [88.8, 65, 4.4, 71]]);
    bars('d-fan', x, 47, 157, [120.6, 129.2, 137.8, 146.6, 155.2, 163.8, 172.4, 181, 189.8].map(y => bar(3.6, 91, 15, 79.4, y, 5)), [[5.8, 158, 4.4, 73], [88.8, 158, 4.4, 73]]);
    F.many('d-name', [[x + 47, 112.2]], [S(b.rbox(50, 17, 7, 2.4, pl('#1e1f21'), .8)), S(b.frame(43, 15, 1, .8, 1.6, pl('#3aa0d0')), 7), S(b.rbox(41.4, 13.4, .7, 1, pl('#9b9ea0'), .1), 7)], { zoom: 7 }); F.put(k.text('IMPULSE', { h: 6.6 * U, color: '#1b1b1b' }), x + 47, 112.2, 8.2);
    led('d-lok', x + 87.4, 110.8); led('d-lok', x + 87.4, 118);
  }
  /* four router modules */
  for (let n = 0; n < 4; n++) { const x = X0['r' + n];
    plate('r-mod', x, 1.6, 44.6, (g, L, q) => { comb(L, (g, L) => { g.beginPath(); g.rect(L.X(q(6)), L.Y(28), 34 * L.s, 33 * L.s); }); L.t('A', q(9), 122.6, 2.8, INK); L.t('B', q(9), 168.6, 2.8, INK); for (const y of [116, 160.4]) run(4, i => L.t(i + 1, q(41.2), y + 7.15 * i, 2.4, INK)); L.t('Module', q(38.2), 141.8, 2.5, INK, 'right'); L.t('Fan', q(38.2), 148.8, 2.5, INK, 'right'); });
    tag('r-hand', x + 23, 'Router'); screw(F, [[x + 23, 6.4]]); bars('r-fan', x, 23, 45, [35, 44, 52.6, 61].map(y => bar(2.6, 43.4, 12, 34, y, -5)), [[4.6, 43.4, 4, 29], [41.4, 43.4, 4, 29]]);
    for (const [id, y, l] of [['r-a', 115.2, 113], ['r-b', 161, 157.4]]) { cage(null, x + 25.2, y + 7.6); [[18.4, 0], [32, 0], [18.4, 15.2], [32, 15.2]].forEach(([a, c], i) => { F.one(id, x + a, y + c, sfp(i % 2 ? -1 : 1), { zoom: 5, z: 1 }); led('r-lsfp', x + 40.4, l + 7.15 * i); }); }
    led('r-lok', x + 40.4, 141.8); led('r-lok', x + 40.4, 148.8);
  }
  F.many(null, [31, 63, 86, 118, 134.6, 211.6, 226.6, 258.6, 272.6, 304.6, 318.4, 350.4, 364, 396, 414, 446].map(x => [x, 215]), [S(b.cyl(3.4, 1.6, pl('#3a3b3d'), 3.1), -4), S(b.cyl(1.5, 1.7, pl('#0a0a0a')), -4)]);
}
const V = (n, az, el, d, x = 0, y = 0) => ({ n, az, el, d, t: [(x ? x - W / 2 : 0) * U, (y ? H / 2 - y : 0) * U, x ? D / 2 * U : 0] });
Guide({
  title: 'Calrec ImPulse core', maker: 'Calrec', example: 'ptp', manual: MANUAL, sources: SOURCES, dist: 23, center: [0, 0, 0], floor: -H / 80 - .05,
  views: { front: V('Overview', -22, 14, 23), fsq: V('Front, straight on', 0, 0, 18.5), ctl: V('Control Processor', 0, 0, 7, 102, 112), rou: V('Router modules', 0, 0, 7.5, 310, 130), psu: V('Power supply', -14, 4, 6.5, 50, 110) },
  intro: 'The 5U processing rack of Calrec\'s ImPulse system: it mixes and routes sound over IP networks, for Apollo and Artemis consoles or from web pages.',
  start: { n: 'Pick a part', what: 'Drag to turn the rack. Tap any port, light, button or module to read what it does.' },
  groups: GROUPS, controls: CONTROLS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build, modelNote: 'Shown with four router modules, as in the picture in the manual (p. 14). The lights are shown as in normal operation with PTP sync.',
});
}
