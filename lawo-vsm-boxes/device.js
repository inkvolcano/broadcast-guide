/* Lawo vsmGPIObox, vsmSmartHub and vsmUMD: 3D models and the Guide() call. Text is in content.js. Scale: 1/40 unit per mm.
   Front positions are measured on Lawo's front photos, scaled with the sizes in the manual; the backs follow its rear drawings. */
{
const U = 1 / 40, HUB = ['s111', 's208', 's244', 's280'];
/* dot patterns of the display text in Lawo's photos, 7 rows high */
const DOT = { C: ['.##.', '#..#', '#...', '#...', '#...', '#..#', '.##.'], a: ['....', '....', '.##.', '...#', '.###', '#..#', '.###'], m: ['.....', '.....', '####.', '#.#.#', '#.#.#', '#.#.#', '#.#.#'], e: ['....', '....', '.##.', '#..#', '####', '#...', '.###'], r: ['...', '...', '#.#', '##.', '#..', '#..', '#..'], 1: ['.#.', '##.', '.#.', '.#.', '.#.', '.#.', '###'], 2: ['####', '...#', '...#', '####', '#...', '#...', '####'], 3: ['####', '...#', '...#', '.###', '...#', '...#', '####'], 4: ['#..#', '#..#', '#..#', '####', '...#', '...#', '...#'], ':': ['..', '##', '##', '..', '##', '##', '..'], ' ': ['.', '.', '.', '.', '.', '.', '.'], P: ['###.', '#..#', '#..#', '###.', '#...', '#...', '#...'], G: ['.##.', '#..#', '#...', '#.##', '#..#', '#..#', '.##.'], M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'], R: ['###.', '#..#', '#..#', '###.', '#.#.', '#..#', '#..#'], U: ['#..#', '#..#', '#..#', '#..#', '#..#', '#..#', '.##.'] };
function build(k, id) {
  const umd = id == 'u19' ? 1 : id == 'u9' ? 2 : 0, W = umd == 2 ? 260 : 483, H = 43.7, b = BehringerParts(k, U, .32), { S, pl, metal, T } = b, v = VsmGear(k, b, W, H), run = v.run, HB = '#7c8082'; b.light();
  if (umd) display(); else if (id == 'gpio') gpio(); else hub();

  /* status lights 1 to 5 around x (distance from the right edge) */
  function five(X, col) { v.leds([['l1', X + 8.8, col[0]], ['l2', X + 4.4, col[1]], ['l3', X, '#3fe25a'], ['l4', X - 4.4, '#3fe25a'], ['l5', X - 8.8, '#ff9a1e']].map(([i, x, c]) => [i, v.x(x), c])); }
  function gpio() {
    v.body({ d: 117, hw: 440 }); const F = v.F, X = v.x, cx = [68, 110, 152, 194, 290, 332, 374, 416.5], INK = '#26282b';
    F.print(44, 2.2, 440, 41.5, v.col, (g, L) => cx.forEach((x, i) => run(4, j => { const n = (i % 4) * 4 + j + 1, X = x + (j - 1.5) * 7.62; L.t(16 + n, X, 6.4, 2.4, INK); L.t(n, X, 36, 2.4, INK); })));
    v.name(466, 21.9);
    [['c-l', cx.slice(0, 4)], ['c-r', cx.slice(4)]].forEach(([p, l]) => F.many(p, l.flatMap(x => [[x, 15.3], [x, 25.6]]), phx2(), { zoom: 6 }));
    v.torx(F, [29, 454].flatMap(x => [[x, 5.6], [x, 38]]).concat([38, 223, 260, 445].flatMap(x => [[x, 10], [x, 33.5]]), [[241.5, 5.6], [241.5, 38]]), 2.2);
    const bar = b.bar([[-236, 0, 0], [-236, -12, 61], [236, -12, 61], [236, 0, 0]].map(p => [p[0], p[1] - 1, p[2]]), 3.2, metal('#8a8378', .38, .8), 16); k.put(k.scene, bar, 0, 0, 0); k.part('bar', bar, { zoom: 12 });
    v.txt([['LAN', X(10.5), 22.6], ['1    2    3    4    5', X(52), 4.4], ['Status LEDs', X(52), 14.4, 2], ['NC', X(129), 16.6], ['-  +  -  +', X(163), 4, 2], ['PSU Input', X(163), 16.6], ['NC', X(137), 38.4], ['NC', X(120), 38.4]], HB); five(52, ['#3d7bff', '#3d7bff']);
    v.R.one('r-lan', X(10.5), 12.6, v.rj(), { zoom: 5 }); v.R.one('r-nc', X(129), 10, v.phx(8), { zoom: 5 }); v.R.one('r-12', X(163), 10, v.phx(4), { zoom: 5 }); v.R.many('r-nc', [[X(137), 29], [X(120), 29]], v.rj(), { zoom: 5 });
  }
  /* green 8-pole socket of the GPIO box with screw flanges, 41.7 mm wide */
  function phx2() { const l = v.phx(8, { c: '#3f8f63' }); l.forEach(q => q.geo.scale(41.7 / 41.48, 1.24, 1)); return l; }

  function hub() {
    const two = id != 's111'; v.body({ d: 43, hw: 440, col: '#b5b3ae' }); v.name(471, 21.9, '#1688bb'); const F = v.F, X = v.x, INK = '#26282b';
    for (const o of two ? [0, 239] : [0]) {
      const x = 121.8 + o; F.print(66 + o, 31, 84 + o, 42, v.col, (g, L) => { L.t('RESET', 75 + o, 39.8, 2.5, INK); }); F.one('reset', 75 + o, 34.9, [{ ...S(b.cyl(1.5, .1, pl('#0a0a0a'))), flat: 1 }], { zoom: 4, z: .15 });
      const keys = [['k-esc', 91.2, 'ESC'], ['k-l', 103.2, 0, -1, 0], ['k-d', 115.2, 0, 0, 1], ['k-u', 127.2, 0, 0, -1], ['k-r', 139.4, 0, 1, 0], ['k-ok', 151.4, 'OK']];
      F.put(b.rbox(73.6, 36.5, .8, 1.4, pl('#1d2a63'), .2), x, 22.25);
      const pan = b.panel(null, 'left', W, H, 1, 0, 0, .84); pan.print(85.6 + o, 20.4, 158 + o, 27.4, '#1d2a63', (g, L) => keys.forEach(([p, kx, a, dx, dy]) => { if (a) return L.t(a, kx + o, 24, 2.7, '#fff'); const s = 1.5, X0 = L.X(kx + o), Y0 = L.Y(24); g.fillStyle = '#fff'; g.beginPath(); [[dx, dy], [dy - dx * .3, dx - dy * .3], [-dy - dx * .3, -dx - dy * .3]].forEach(([p, q], i) => g[i ? 'lineTo' : 'moveTo'](X0 + p * s * L.s, Y0 + q * s * L.s)); g.fill(); }), 14);
      const lcd = new T.Mesh(new T.PlaneGeometry(55.6 * U, 13.7 * U), new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(890, 220, (g, w, h) => { g.fillStyle = '#4a4458'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3546'; g.fillRect(22, 14, w - 44, h - 28); g.strokeStyle = '#d2a43a'; g.lineWidth = 5; g.strokeRect(24, -8, w - 48, h - 18); g.fillStyle = '#e8b63c'; g.font = '500 74px Barlow, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Lawo AG', w / 2, h * .47); }) }));
      F.one('lcd', 122.2 + o, 12.2, [S(b.frame(58, 15.6, 1.1, 1.3, .8, pl('#c9c3cc'))), { ...S(lcd, .9), ink: 1 }], { zoom: 5, z: .8 });
      /* lights left and right of the display */
      for (const s of [-1, 1]) { const m = (c, y) => ({ ...S(b.box(1.4, 6, .15, new T.MeshBasicMaterial({ color: b.lin(c), toneMapped: false })), 0, 0, y), ink: 1 }); F.one('d-led', 122.2 + o + s * 32.6, 12.2, [m('#c8262f', 3.3), m('#2f62e8', -3.3)], { zoom: 4, z: .9 }); }
      keys.forEach(([p, kx]) => F.one(p, kx + o, 34, [S(b.rbox(6.3, 13, 1.7, .8, pl('#d9d8de'), .4))], { press: .02, zoom: 4, z: .85 }));
    }
    const R = v.R, half = (o, rs) => { five(52 + o, ['#3d7bff', '#3d7bff']); R.one('r-lan', X(10.5 + o), 12.6, v.rj(), { zoom: 5 }); R.one('r-12', X(164 + o), 10, v.phx(4), { zoom: 5 }); const xs = [136, 119, 102, 85].map(x => [X(x + o), 30]); if (rs == 4) R.many('r-422', xs, v.rj(), { zoom: 5 }); else R.many('r-232', xs, v.dsub9(Math.PI / 2).map(l => { l.geo.scale(.94, .94, 1); return l; }), { zoom: 5 }); };
    const lab = (o, rs) => [['LAN', X(10.5 + o), 22.6], ['1    2    3    4    5', X(52 + o), 4.4], ['Status LEDs', X(52 + o), 14.4, 2], ['-  +  -  +', X(164 + o), 4, 2], ['PSU Input', X(164 + o), 16.6], [rs == 4 ? 'RS-422' : 'RS-232', X(110.5 + o), rs == 4 ? 20 : 11]];
    if (!two) { v.txt([['LAN', X(10.5), 22.6], ['1    2    3    4    5', X(52), 4.4], ['Status LEDs', X(52), 14.4, 2], ['unused', X(129), 16.6], ['-  +  -  +', X(163), 4, 2], ['PSU Input', X(163), 16.6], ['RS-422', X(128.5), 38.6], ['RS-232', X(187), 40.4]], HB); five(52, ['#3d7bff', '#3d7bff']); R.one('r-lan', X(10.5), 12.6, v.rj(), { zoom: 5 }); R.one('r-nc', X(129), 10, v.phx(8), { zoom: 5 }); R.one('r-12', X(163), 10, v.phx(4), { zoom: 5 }); R.many('r-422', [[X(137), 29], [X(120), 29]], v.rj(), { zoom: 5 }); R.one('r-232', X(187), 21.8, v.dsub9(Math.PI / 2), { zoom: 5 }); }
    else { const k2 = { s208: [4, 4], s244: [4, 2], s280: [2, 2] }[id]; v.txt([...lab(0, k2[0]), ...lab(239, k2[1])], HB); half(0, k2[0]); half(239, k2[1]); }
  }

  function display() {
    const big = umd == 1, BK = '#26241f', n = big ? 170 : 80, x0 = big ? 26 : 28.7, q = 2.54, y0 = 13.9; v.body({ d: 30, hw: big ? 444 : 222, col: BK, back: pl('#33322f') });
    const F = v.F, wx = big ? [20.6, 462.4] : [21.6, 238.4];
    F.one('win', W / 2, H / 2, [S(b.box(wx[1] - wx[0], H - 3.4, .6, pl('#0d0d0e')))], { zoom: 12 });
    for (const x of [wx[0] + 2.6, wx[1] - 2.6]) F.put(b.rbox(4.4, 39, 2.2, .8, pl('#1d1b18'), .4), x, H / 2 + .4, .5);
    const text = (s, c) => { const o = []; let x = c; for (const ch of s) { const d = DOT[ch]; d.forEach((r, j) => [...r].forEach((p, i) => p == '#' && o.push([x + i, j]))); x += d[0].length + 1; } return o; };
    const on = new Set, inv = (s, c) => { const t = new Set(text(s, c).map(String)); for (let i = 0; i < 40; i++) for (let j = 0; j < 7; j++) if (!t.has(i + ',' + j)) on.add(i + ',' + j); };
    if (big) { inv('PGM', 13); text('Camera 1', 54).forEach(p => on.add(String(p))); text('12:24:43', 118).forEach(p => on.add(String(p))); } else { inv('RCP 1', 8); text('CCU 3', 45).forEach(p => on.add(String(p))); }
    const lit = new T.Mesh(new T.PlaneGeometry(n * q * U, 7 * q * U), new T.MeshBasicMaterial({ toneMapped: false, map: b.tex(n * 22, 154, g => { g.fillStyle = '#0d0d0e'; g.fillRect(0, 0, n * 22, 154); for (let i = 0; i < n; i++) for (let j = 0; j < 7; j++) { const o = on.has(i + ',' + j); g.fillStyle = o ? '#b4e61c' : '#1b1214'; g.beginPath(); g.arc(i * 22 + 11, j * 22 + 11, o ? 9 : 6, 0, 7); g.fill(); } }) }));
    F.one('mat', x0 + n * q / 2, y0 + 7 * q / 2, [{ ...S(lit), ink: 1 }], { zoom: big ? 14 : 8, z: 1.5 });
    const m = big ? 21 : 10, st = i => big ? (i > 4 && i < 9 ? '#ff2230' : i > 8 && i < 13 ? '#a8d81c' : 0) : i > 3 && i < 10 ? '#ff2230' : 0, geo = c => c ? new T.MeshBasicMaterial({ color: b.lin(c), toneMapped: false }) : pl('#1c1a1c');
    F.one('tally', x0 + m * 20.32 / 2, 5.5, run(m, i => ({ ...S(b.box(19.4, big ? 2.4 : 2.8, .2, geo(st(i))), 0, (i - (m - 1) / 2) * 20.32), ink: st(i) ? 1 : 0, flat: 1 })), { zoom: big ? 14 : 8, z: 1.4 });
    const X = v.x, TX = '#c9c9c6', rot = () => [S(b.box(7.2, 7.2, 3, pl('#2a5fa8'))), S(b.ring(3, 2.4, .2, pl('#e8e8e4')), 3), S(b.cyl(2.3, .3, pl('#e6e3d6')), 3), { ...S(b.box(3.8, .8, .06, pl('#2a2a2a')), 3.32), flat: 1 }];
    v.txt([['1   2', X(21), 4.4, 2.2, TX], ['Status LEDs', X(21), 14.4, 2, TX], ['I1  -  I2  -  I3  -  I4  -', X(58.5), 4, 2, TX], ['GPI', X(58.5), 16.6, 2.2, TX], ['-  +  -  +', X(92.7), 4, 2, TX], ['PSU Input', X(92.7), 16.6, 2.2, TX], ['IN', X(66.7), 39.4, 2.2, TX], ['OUT', X(49.7), 39.4, 2.2, TX], ['NC', X(104), 38.4, 2.2, TX], ['LSB', X(94), 38.4, 2.2, TX], ['MSB', X(84), 38.4, 2.2, TX]], '#33322f');
    v.leds([['u-l1', X(23), '#ff3b30'], ['u-l2', X(19), '#3fe25a']]); const R = v.R; R.one('u-gpi', X(58.5), 10, v.phx(8), { zoom: 5 }); R.one('r-12', X(92.7), 10, v.phx(4), { zoom: 5 }); R.one('u-in', X(66.7), 29.6, v.rj(), { zoom: 5 }); R.one('u-out', X(49.7), 29.6, v.rj(), { zoom: 5 }); R.one('u-nc', X(104), 31, rot(), { zoom: 4 }); R.one('u-lsb', X(94), 31, rot(), { zoom: 4 }); R.one('u-msb', X(84), 31, rot(), { zoom: 4 });
  }
}
const VW = (d, z) => ({ front: { n: 'Front', az: -16, el: 13, d, t: [0, 0, -.4] }, fsq: { n: 'Front, straight on', az: 0, el: 0, d: d - 1.4, t: [0, 0, 0] }, ...z });
const RB = (d, x = -3.1) => ({ rear: { n: 'Back', az: 164, el: 13, d, t: [0, 0, -.6] }, rsq: { n: 'Back, sockets', az: 180, el: 0, d: 9, t: [x, 0, -1] } }), DS = { disp: { n: 'Display and keys', az: 0, el: 0, d: 5, t: [-2.99, 0, 0] } };
const Mo = (id, n, title, intro, z, note, d = 16.6) => ({ id, n, over: { title, intro, dist: d, floor: -43.7 / 80 - .05, views: VW(d, z), modelNote: NOTES[note], unsure: UNSURE[note] } });
const all = [
  Mo('gpio', 'GPIObox', 'Lawo vsmGPIObox', 'Box with 64 contact inputs, 64 relay outputs, or 32 of each, for Lawo\'s vsm control system.', RB(16.6), 'gpio', 17),
  Mo('s111', 'SmartHub 111', 'Lawo vsmSmartHub 111', 'Connects equipment with a serial port to the network: one RS-422 and one RS-232 port.', { ...DS, ...RB(16.6) }, 'hub'),
  Mo('s208', 'SmartHub 208', 'Lawo vsmSmartHub 208', 'Connects equipment with a serial port to the network: eight RS-422 ports.', { ...DS, ...RB(16.6) }, 'hub'),
  Mo('s244', 'SmartHub 244', 'Lawo vsmSmartHub 244', 'Connects equipment with a serial port to the network: four RS-422 and four RS-232 ports.', { ...DS, ...RB(16.6) }, 'h244'),
  Mo('s280', 'SmartHub 280', 'Lawo vsmSmartHub 280', 'Connects equipment with a serial port to the network: eight RS-232 ports.', { ...DS, ...RB(16.6) }, 'hub'),
  Mo('u19', 'UMD 19"', 'Lawo vsmUMD SD 19"', 'Under monitor display with 170 x 7 dots and a tally line, for Lawo\'s vsm control system.', RB(16.6, -4), 'umd'),
  Mo('u9', 'UMD ½-19"', 'Lawo vsmUMD SD ½-19"', 'Under monitor display with 80 x 7 dots and a tally line, half a rack wide.', RB(10.5, -1.4), 'umd', 10.5)];
Guide({ maker: 'Lawo', example: 'address', manual: MANUAL, sources: SOURCES, center: [0, 0, 0], start: { n: 'Pick a part', what: 'Drag to turn the box. Tap a socket, light, key or display to read what it does. Choose another device with the buttons above.' }, groups: GROUPS, controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, ...all[0].over, models: all.map((m, i) => i ? m : { ...m, over: {} }) });
}
