/* Lawo A__stage 48, 64 and 80: 3D models and the Guide() call. Text is in content.js. Scale: 1/40 unit per mm.
   All positions are in mm, measured in the scale drawings that are attached to p. 90 of Lawo's A__line User Guide. */
{
const U = 1 / 40, W = 482.6, D = 205.1, BLUE = '#0a93d4', PLATE = '#e4e5e4';
const run = (n, f) => Array.from({ length: n }, (_, i) => f(i));
function build(k, id) {
  const b = BehringerParts(k, U, .31), { S, pl, metal, T } = b, X4 = id == 'a64', H = X4 ? 177 : 132.5, dy = X4 ? 0 : -44.7; b.light();
  const at = (m, x, y, z) => k.put(k.scene, m, x * U, y * U, z * U);
  const STEEL = metal('#c9cdcc', .4), NICKEL = metal('#a9acab', .42), BODY = pl('#b9bbbc'), INK = '#26282a';
  const hex = r => run(6, i => [Math.sin(i * Math.PI / 3) * r, Math.cos(i * Math.PI / 3) * r]);
  /* ---- connectors ---- */
  const small = l => [{ ...S({ geometry: b.join(l.map(([x, y]) => b.cyl(2.5, 1.3, pl('#fff'), 2.2).geometry.translate(x * U, y * U, 0))), material: metal('#b9bcbb', .4) }) }, ...l.flatMap(([x, y]) => [{ ...S(b.box(2.6, .6, .06, pl('#2c2c2c')), 1.34, x, y), flat: 1 }, { ...S(b.box(.6, 2.6, .06, pl('#2c2c2c')), 1.34, x, y), flat: 1 }])];
  const two = [[-9.8, 9.8], [9.8, -9.8]];
  const xf = () => [S(b.ring(11.2, 9.6, 2, NICKEL)), ...b.xlrF({ latchC: '#c2c4c3' }).slice(1), ...small(two)];
  const xm = () => [S(b.ring(11.2, 9.6, 2.2, NICKEL)), ...b.xlrM().slice(1).map((l, i) => i == 2 ? { ...l, mat: metal('#e0b24a', .3) } : l), ...small(two)];
  const trap = (w, h, s = 1.6) => [[-w / 2, h / 2], [w / 2, h / 2], [w / 2 - s, -h / 2], [-w / 2 + s, -h / 2]].reverse();
  const dsub = (n, male) => { const top = Math.ceil(n / 2), pit = 2.77, w = top * pit + 3.4, sc = n == 25 ? 23.5 : 31.75, P = []; [top, n - top].forEach((m, j) => { for (let i = 0; i < m; i++) P.push([(i - (m - 1) / 2) * pit, j ? -1.42 : 1.42]); });
    return [S(b.shapeMesh(trap(w + 5, 13, 1.8), 1, STEEL)), S({ geometry: b.join([-1, 1].map(s => b.box(9, 7.6, 1, pl('#fff')).geometry.translate(s * (sc + .4) * U, 0, 0))), material: STEEL }), S(b.shapeMesh(trap(w + 1.6, 10.2), 5, STEEL)), S(b.shapeMesh(trap(w, 8.7), .15, pl('#202123')), 5), { ...S({ geometry: b.join(P.map(([x, y]) => b.cyl(male ? .45 : .75, .1, pl('#fff')).geometry.translate(x * U, y * U, 0))), material: pl(male ? '#dcb85a' : '#050505') }, 5.15), flat: 1 }, S({ geometry: b.join([-1, 1].map(s => k.mesh(new T.ExtrudeGeometry(b.shape(hex(2.9)), { depth: 5 * U, bevelEnabled: false }), pl('#fff')).geometry.translate(s * sc * U, 0, U))), material: metal('#cfd2d1', .35) }), { ...S({ geometry: b.join([-1, 1].map(s => b.cyl(1.4, .1, pl('#fff')).geometry.translate(s * sc * U, 0, 0))), material: pl('#1a1a1a') }, 6.05), flat: 1 }]; };
  const sfp = () => [S(b.frame(15.6, 11.6, 1.8, .9, .4, metal('#c9cdcb', .4))), S(b.rbox(14, 10, 3, .5, pl('#17181a'), .4)), { ...S(b.box(9.6, 6, .1, pl('#050505')), 3.05), flat: 1 }, S(b.box(6, 1.1, 1.4, pl('#4d9a52')), .4, 0, -5.6)];
  const rj = () => [...b.rj45(0, 17.4, 14.2), { ...S(b.box(2.6, 1.6, .1, new T.MeshBasicMaterial({ color: b.lin('#46d23c'), toneMapped: false })), 1.45, -6.2, 5.3), ink: 1 }, { ...S(b.box(2.6, 1.6, .1, new T.MeshBasicMaterial({ color: b.lin('#f0c52a'), toneMapped: false })), 1.45, 6.2, 5.3), ink: 1 }];
  const bnc = () => [S(b.ring(8, 5, 1.2, metal('#8e9392', .35))), S(b.shapeMesh(hex(7.6), 3.4, metal('#8e9392', .4)), 0), S(b.cyl(5.9, 10, metal('#8e9392', .3), 5.7), 3), S(b.cyl(6.6, 4, metal('#8e9392', .35), 6.4), 7), S(b.ring(4.9, 3.9, 20.8 - 11, metal('#8e9392', .3)), 11), { ...S(b.cyl(3.9, .1, pl('#e9e7df')), 13), flat: 1 }, S(b.cyl(.8, 4, metal('#d9b45a')), 13), S(b.box(13, 1.8, 1.8, metal('#8e9392')), 15.5)];
  const torx = r => [S(b.cyl(r, 1.2, metal('#b4b6b5', .4), r * .8)), { ...S(b.shapeMesh(run(12, i => { const q = (i % 2 ? .27 : .46) * r, a = i * Math.PI / 6; return [Math.sin(a) * q, Math.cos(a) * q]; }).reverse(), .06, pl('#333')), 1.2), flat: 1 }];
  const nut = () => [S(b.shapeMesh(hex(3.2), 1.8, metal('#8f9293', .4))), S(b.cyl(1.8, 2.6, metal('#b9d0d8', .35)))];

  /* ---- housing ---- */
  const zf = D / 2, holes = X4 ? [37.7, 139.3] : [37.6, 94.9], sh = b.shape([[-W / 2 + 1, -H / 2], [W / 2 - 1, -H / 2], [W / 2, -H / 2 + 1], [W / 2, H / 2 - 1], [W / 2 - 1, H / 2], [-W / 2 + 1, H / 2], [-W / 2, H / 2 - 1], [-W / 2, -H / 2 + 1]], holes.flatMap(y => [-1, 1].map(s => b.slot(s * 232.35, H / 2 - y, 10.3, 6.3))));
  at(b.extrude(sh, 3, pl(PLATE), .3), 0, 0, zf - 3); const hull = at(b.box(446.4, H - 1.4, 202.1, BODY), 0, 0, -1.5); k.part('body', hull, { zoom: 16, at: 'top' });
  for (const s of [-1, 1]) at(b.box(1.4, H - 2.4, 190, BODY), s * 223.5, 0, zf - 98);
  const feet = new T.Group; for (const x of [-196.8, 196.8]) for (const z of [-28, -178]) k.put(feet, k.cyl(10.4 * U, 12 * U, pl('#242526')), x * U, (-H / 2 - 12) * U, (zf + z) * U).rotation.x = -Math.PI / 2; k.scene.add(feet); k.part('feet', feet, { zoom: 9 });
  const F = b.panel(null, 'left', W, H, 1, 0, 0, zf + .02), R = b.panel(null, 'right', W, H, 1, 0, 0, -D / 2 - .85);

  /* ---- front print: everything once in blue, and once in white where it crosses the stripes ---- */
  const cx = i => 53.6 + 25.02 * i, C = i => [178.8, 353.9][i];
  const fr = X4 ? [[5.5, 38.6, 'AES 3'], [40.1, 73.4, 'LINE OUT'], [75, 140.9, 'MIC / LINE IN']] : [[9.8, 25.2, 'AES3'], [26.7, 59.3, 'LINE OUT'], [60.9, 93.5, 'MIC / LINE IN']];
  const rows = X4 ? { aes: 26.1, out: 60.9, mic: [95.7, 128.6] } : id == 'a48' ? { aes: 17.5, out: [34.6], mic: [68.7] } : { aes: 17.5, out: [34.7, 51.7], mic: [68.6, 85.5] };
  const stripes = X4 ? [[[222, 1.4], [272.4, 1.4], [143.3, 175.6], [74.5, 175.6]], [[281.7, 1.4], [331.3, 1.4], [366.8, 175.6], [307.8, 175.6]]] : [[[221.8, 1.4], [272.4, 1.4], [175.6, 131], [112.2, 131]], [[281.5, 1.4], [331, 1.4], [357.2, 131], [300.5, 131]]];
  F.print(15.4, 1, W - 15.4, H - 1, PLATE, (g, L) => {
    const all = c => {
      L.W = c; const box = (x0, y0, x1, y1) => L.line(x0, y0, x1, y1, .8, .35);
      fr.forEach(([a, z]) => { L.wire([[36, a], [446.6, a]], .4); L.wire([[36, z], [446.6, z]], .4); });
      if (X4) { for (const [x0, x1] of [[36.4, 141.1], [141.1, 241.4], [241.4, 341.4], [341.4, 446.6]]) box(x0, 5.5, x1, 38.6);
        for (let i = 0; i < 16; i++) { L.t(i % 4 + (i > 7 ? 5 : 1), cx(i) - 10, 11, 4.2, c); L.t(i + 1, cx(i) - 10, 45.9, 4.2, c); L.t(i + 1, cx(i) - 10, 80.8, 4.2, c); L.t(i + 17, cx(i) - 10, 113.7, 4.2, c); } }
      else { const lb = (y, a) => [130.2, 304.6].forEach((x, i) => L.t(a[i], x - 3, y, 3.9, c, 'left')); lb(17.5, ['1-4', '5-8']); lb(rows.out[0], ['1-8', '9-16']); lb(rows.mic[0], ['1-8', '9-16']); if (rows.out[1]) { lb(rows.out[1], ['17-24', '25-32']); lb(rows.mic[1], ['17-24', '25-32']); } }
      const Y = y => y + dy, t = (a, x, y, z = 2.5) => L.t(a, x, Y(y), z, c);
      t('SECONDARY', 88.5, 144.4, 2.3); t('RAVENNA / AES67', 116.6, 143.6, 2.8); t('PRIMARY', 145.7, 144.4, 2.3); L.wire([[81.7, Y(151)], [81.7, Y(146.6)], [103.3, Y(146.6)], [103.3, Y(147.6)]], .3); L.wire([[129.3, Y(147.6)], [129.3, Y(146.6)], [150.6, Y(146.6)], [150.6, Y(151)]], .3);
      g.save(); for (const [a, x, y] of [['PSU1', 53, 151.2], ['PSU2', 52.9, 156.4], ['FAN', 61, 151.4]]) L.rot(a, x, Y(y), 1.8, c, -Math.PI / 4); g.restore(); t('NET ID', 62.5, 164.8, 2.2); L.wire([[58.9, Y(161.4)], [58.9, Y(162.8)], [66.4, Y(162.8)], [66.4, Y(161)]], .25);
      t('MADI', 289.7, 143.6, 2.8); t('SEC', 278.7, 147.4, 2.2); t('PRI', 300.3, 147.4, 2.2); t('ACTIVE', 265.9, 152.7, 2.1); t('ACTIVE', 313.9, 152.7, 2.1); t('LOCK / ERR', 289.7, 166.7, 2.2); L.wire([[289.7, Y(159.6)], [289.7, Y(164.6)]], .25);
      t('GPIO', 353.6, 143.6, 2.8); t('WCLK', 409.7, 142.9, 2.6); t('IN', 401.1, 145.1, 2.2); t('OUT', 418.1, 145.1, 2.2); t('MGMT', 439.1, 145.1, 2.2);
      L.wire([[42, H - 3.6], [451, H - 3.6]], .3); };
    all(BLUE); const path = () => { g.beginPath(); stripes.forEach(s => { s.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](L.X(x), L.Y(y))); g.closePath(); }); };
    path(); g.fillStyle = BLUE; g.fill(); g.save(); path(); g.clip(); all('#f2f3f2'); g.restore();
    /* solid labels */
    const bar = (x, a, z, s, r) => { L.area(x, a, x + 4.8, z, BLUE, .1); L.rot(s, x + 2.4, (a + z) / 2, X4 ? 3.5 : a < 20 ? 3.3 : 3.6, '#fff', r); };
    fr.forEach(([a, z, s]) => { bar(31.5, a, z, s, -Math.PI / 2); bar(446.5, a, z, s, Math.PI / 2); });
    if (X4) [['IN', 90.7], ['OUT', 190.7], ['IN', 291], ['OUT', 391]].forEach(([s, x]) => { L.area(x - 6, 5.5, x + 6, 8.9, x > 200 && x < 300 ? '#e4e5e4' : BLUE, .1); L.t(s, x, 7.3, 2.7, x > 200 && x < 300 ? BLUE : '#fff'); });
    L.area(31.6, 143 + dy, 45.7, 157 + dy, BLUE, .2); L.t('LAWO', 38.6, 154.4 + dy, 3.4, '#fff'); L.t('A__stage ' + id.slice(1), 32.6, H - 7.2, 4.4, BLUE, 'left', 1); L.t({ a48: '985/60', a64: '985/62', a80: '985/64' }[id], 448.4, H - 5.4, 2.6, BLUE);
  }, 8);
  /* screws */
  const big = X4 ? [9, 88.7, 167.9] : [8.9, 66, 123.2]; F.many(null, big.flatMap(y => [[26.1, y], [456.4, y]]), torx(3.9)); F.many(null, [141.1, 341.1].flatMap(x => [[x, X4 ? 6 : 5.6], [x, X4 ? 171.2 : 126.4]]), torx(2.9)); F.many(null, [[116.1, 159 + dy]], torx(2.9));

  /* ---- audio sockets ---- */
  if (X4) { const p = (l, y) => l.map(i => [cx(i), y]), a = [0, 1, 2, 3, 8, 9, 10, 11]; F.many('aes-in', p(a, 26.1), xf(), { zoom: 7 }); F.many('aes-out', p(a.map(i => i + 4), 26.1), xm(), { zoom: 7 }); F.many('line-out', p(run(16, i => i), 60.9), xm(), { zoom: 7 }); F.many('mic-in', rows.mic.flatMap(y => p(run(16, i => i), y)), xf(), { zoom: 7 }); }
  else { const p = ys => ys.flatMap(y => [[C(0), y], [C(1), y]]); F.many('aes-d', p([17.5]), dsub(25), { zoom: 6 }); F.many('line-d', p(rows.out), dsub(37, 1), { zoom: 7 }); F.many('mic-d', p(rows.mic), dsub(37), { zoom: 7 }); }
  /* ---- lower row ---- */
  const y = v => v + dy, G = '#35d83a'; F.led('l-psu', [[50.6, y(154.1)], [50.6, y(159.4)]], G, 1, 1.25); F.led('l-fan', [[58.9, y(154.1)]], '#5b3434', 0, 1.25); F.led('l-net', [[58.9, y(159.4)]], '#f2cb27', 1, 1.25);
  F.one('k-net', 66.4, y(157.9), [S(b.ring(2.5, 2, .3, pl('#3b3c3e'))), { ...S(b.cyl(2, .1, pl('#060606'))), flat: 1 }], { zoom: 4, press: .01 });
  F.one('s-sec', 81.7, y(157.1), sfp(), { zoom: 5 }); F.one('s-sec', 103.3, y(155.4), rj(), { zoom: 5 }); F.one('s-pri', 129.3, y(155.4), rj(), { zoom: 5 }); F.one('s-pri', 150.6, y(157.1), sfp(), { zoom: 5 });
  F.led('l-act', [[311.3, y(156.9)]], G, 1, 1.25); F.led('l-act', [[268.2, y(156.9)]], '#f2cb27', 1, 1.25); F.led('l-lock', [[289.7, y(156.9)]], G, 1, 1.25); F.one('m-sec', 278.7, y(157.1), sfp(), { zoom: 5 }); F.one('m-pri', 300.5, y(157.1), sfp(), { zoom: 5 });
  F.one('gpio', 353.9, y(155.6), dsub(37), { zoom: 6 }); F.one('w-in', 401.3, y(154.6), bnc(), { zoom: 5 }); F.one('w-out', 418, y(154.6), bnc(), { zoom: 5 }); F.one('mgmt', 439.1, y(155.4), rj(), { zoom: 5 });

  /* ---- back; x from the left as you look at the back ---- */
  const LB = '#ececea', fx = 241.2, fy = X4 ? 93.5 : 76.2, fw = X4 ? 117.5 : 78, gr = X4 ? 52.3 : 36, px = [48.7, 434.4];
  R.print(19, 1, 463.6, H - 1, '#b9bbbc', (g, L) => { px.forEach((x, i) => { L.t('PSU ' + (2 - i), x, 13.4, 3.5, INK); L.t('MAINS 100-240V AC', x, 18.8, 2.3, INK); L.t('47-63 Hz 2.0-0.8A', x, 22.3, 2, INK); }); L.t('CASE', 449, 73.6, 2.2, INK); });
  const lab = (pid, x0, y0, x1, y1, draw) => { const w = x1 - x0, h = y1 - y0, m = k.mesh(new T.PlaneGeometry(w * U, h * U), new T.MeshPhongMaterial({ specular: '#000', color: new T.Color(1, 1, 1).multiplyScalar(.31), map: b.tex(w * 12, h * 12, (g, a, c) => { g.fillStyle = '#eeeeec'; g.fillRect(0, 0, a, c); g.textBaseline = 'middle'; draw((s, x, y, z, al = 'left', q = 600) => { g.fillStyle = '#1a1a1a'; g.font = `${q} ${z * 16}px "Barlow Semi Condensed",Arial,sans-serif`; g.textAlign = al; g.fillText(s, x * 12, y * 12); }, (x, y, w, h, c = '#1a1a1a') => { g.fillStyle = c; g.fillRect(x * 12, y * 12, w * 12, h * 12); }); }) })); const o = R.put(m, (x0 + x1) / 2, (y0 + y1) / 2, .35); k.part(pid, o, { zoom: 5 }); };
  lab('plate', 327, 24.5, 403, 50.2, (t, r) => { t('LAWO AG', 14, 3, 1.8); t('76437 RASTATT', 14, 5.6, 1.8); t('GERMANY', 14, 8.2, 1.8); t('MADE IN GERMANY', 41, 3, 1.8); t('CE', 66, 4.6, 4.4, 'center'); t('TYPE', 2, 10.4, 1.6); t({ a48: '985/60', a64: '985/62', a80: '985/64' }[id], 2, 14, 3); t('S/N', 2, 19, 1.6); r(0, 17, 39, .3); r(39, 1, .3, 24); r(40, 16, 35, .3); });
  lab('qr', 89.6, 24.7, 165.9, 50, (t, r) => { let s = 7; const c = .82; for (let i = 0; i < 25; i++) for (let j = 0; j < 25; j++) { s = (s * 1103515245 + 12345) % 2147483648; if (s / 2147483648 > .5) r(3 + i * c, 2.4 + j * c, c, c); } for (const [i, j] of [[0, 0], [18, 0], [0, 18]]) { const X = 3 + i * c, Y = 2.4 + j * c; r(X - c * .5, Y - c * .5, 8 * c, 8 * c, '#eeeeec'); r(X, Y, 7 * c, 7 * c); r(X + c, Y + c, 5 * c, 5 * c, '#eeeeec'); r(X + 2 * c, Y + 2 * c, 3 * c, 3 * c); } t('PRODUCT', 27.5, 3.4, 1.4); t('A__stage', 27.5, 6.4, 2.4); t('DOCUMENT', 27.5, 9.6, 1.4); t('Quick Start Guide (QSG)', 27.5, 12.6, 2.4); });
  px.forEach((x, i) => R.one(i ? 'psu1' : 'psu2', x, 41.2, [S(b.rbox(25, 31.4, 2.2, 3, pl('#202122'), .5)), ...b.iec(-1).map(l => { l.geo.scale(.92, .92, 1); l.geo.translate(0, 0, 2.2 * U); return l; })], { zoom: 5 }));
  R.one('case', 448.9, 65.2, [S(b.cyl(4.6, .8, metal('#d5d8d7', .35))), S(b.cyl(3.6, 3.2, metal('#c2c6c5', .35), 3.2)), { ...S(b.shapeMesh(hex(1.6), .06, pl('#111')), 3.2), flat: 1 }], { zoom: 4 });
  /* fan behind its wire guard */
  const q = fw / 2, e = q * .56, oct = [[-e, -q], [e, -q], [q, -e], [q, e], [e, q], [-e, q], [-q, e], [-q, -e]], wire = metal('#b9bcbd', .3), rg = X4 ? [13.5, 20.5, 27.5, 34.5, 41.5, 48.5, 55.5] : [11.5, 17.5, 23.5, 29.5, 35.5], blades = run(X4 ? 7 : 7, i => { const a = i * Math.PI * 2 / 7, m = b.box(q * .62, q * .5, 1, pl('#4a4b4d')); m.geometry.translate(q * .56 * U, 0, 0); m.geometry.rotateZ(a); return m.geometry; });
  const tor = (r, z) => { const m = new T.TorusGeometry(r * U, 1 * U, 8, 72); m.translate(0, 0, z * U); return m; }, rod = (a, l, z) => { const m = b.box(l, 1.9, 1.9, wire); m.geometry.rotateZ(a); m.geometry.translate(0, 0, z * U); return m.geometry; };
  R.one('fan', fx, fy, [S(b.shapeMesh(oct, .3, pl('#151617'))), S(b.ring(q * .97, q * .93, .8, pl('#3a3b3d'))), { ...S({ geometry: b.join(blades), material: pl('#3f4143') }, .3), flat: 1 }, S(b.cyl(q * .3, 1.6, pl('#77797b'))), S({ geometry: b.join(rg.map(r => tor(r, 4))), material: wire }), S({ geometry: b.join([rod(Math.PI / 4, gr * 2.83, 2.6), rod(-Math.PI / 4, gr * 2.83, 2.6)]), material: wire }), S({ geometry: b.join([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([s, t]) => b.cyl(3.9, 4.6, pl('#fff')).geometry.translate(s * gr * U, t * gr * U, 0))), material: pl('#26282a') })], { zoom: X4 ? 8 : 7 });
  R.many(null, X4 ? [46.1, 161.3, 320.7, 436.4].flatMap(x => [[x, 65.3], [x, 130]]).concat([[46.1, 154.8], [436.4, 154.8]]) : [70.7, 186.3, 296.5, 412].flatMap(x => [[x, 20.8], [x, 86]]).concat([[70.7, 110.9], [412, 110.9]]), nut());
  R.many(null, [141.4, 341.2].flatMap(x => [[x, 7.8], [x, H - 6.2]]), torx(2.6));

  /* ---- sides: d = distance from the front of the plate ---- */
  const hr = X4 ? [[16.6, 0], [21.7, 1], [26.8, 2], [51.2, 0], [56.3, 1], [61.4, 2], [86, 0], [91.1, 1], [96.2, 2], [120, 0], [125.1, 1], [130.2, 2], [149.2, 0], [154.3, 1]] : [[12.5, 0], [17.4, 1], [32.8, 0], [49.9, 0], [67, 0], [84, 0], [102.5, 0], [107.4, 1]];
  const lv = X4 ? [[43, 38.8], [43, 73.9], [90.5, 73.9], [43, 108.5], [130.6, 108.5], [43, 141.3], [130.6, 141.3], [43, 162], [130.6, 162]] : [[43, 24], [43, 41], [93, 41], [43, 58.2], [93, 58.2], [43, 75.3], [130.6, 75.3], [43, 91.9], [130.6, 91.9], [43, 117.3], [130.6, 117.3]];
  for (const [side, s] of [['rear', 1], ['front', -1]]) {
    const P = b.panel(null, side, D, H, 1, s * 224.25, 0, 0), X = d => s > 0 ? d : D - d;
    P.many('vent', hr.flatMap(([y, o]) => run(22, i => [X(30.6 + o * 2.55 + i * 5.09), y])), [{ ...S(b.shapeMesh(hex(2.25), .05, pl('#111213'))), flat: 1 }], { zoom: 9, z: .02 });
    P.many(null, lv.flatMap(([d, y]) => [[X(d), y - 2.4], [X(d), y + 2.4]]), [{ ...S(b.shapeMesh([[-10.6, -1], [10.6, -1], [9.4, 1], [-9.4, 1]], .5, pl('#8d9092'))), flat: 1 }, { ...S(b.box(20, .5, .1, pl('#2b2c2e')), .5, 0, -.8), flat: 1 }], { z: .02 });
    P.many(null, (X4 ? [29.5, 88.2, 146.8] : [29, 102]).map(y => [X(15.2), y]).concat((X4 ? [29.5, 146.8] : [29, 102]).map(y => [X(199), y])), torx(2.6), { z: .02 });
  }
}
const V = h => ({ front: { n: 'Front', az: -16, el: 13, d: 16.8, t: [0, 0, 0] }, fsq: { n: 'Front, straight on', az: 0, el: 0, d: 15.4, t: [0, 0, 1] }, low: { n: 'Network, MADI, clock', az: 0, el: 0, d: 11, t: [.2, -h / 80 + .6, 1] }, side: { n: 'Side', az: -78, el: 8, d: 12, t: [0, 0, 0] }, rear: { n: 'Back', az: 164, el: 13, d: 16.8, t: [0, 0, 0] }, rsq: { n: 'Back, straight on', az: 180, el: 0, d: 15.4, t: [0, 0, -1] } });
const Mo = (id, n, h, intro) => ({ id, n, over: { title: 'Lawo A__stage ' + n, intro, dist: 16.8, floor: -h / 80 - .3, views: V(h), modelNote: NOTE, unsure: UNSURE } });
const all = [Mo('a64', '64', 177, 'Network stagebox for Lawo consoles and other audio-over-IP systems: 32 mic/line inputs, 16 line outputs and 8 AES3 inputs and outputs, all on XLR.'), Mo('a48', '48', 132.5, 'Network stagebox for Lawo consoles and other audio-over-IP systems: 16 mic/line inputs, 16 line outputs and 8 AES3 inputs and outputs, on multi-pin connectors.'), Mo('a80', '80', 132.5, 'Network stagebox for Lawo consoles and other audio-over-IP systems: 32 mic/line inputs, 32 line outputs and 8 AES3 inputs and outputs, on multi-pin connectors.')];
Guide({ maker: 'Lawo', example: 'phantom power', manual: MANUAL, sources: SOURCES, center: [0, 0, 0], start: { n: 'Pick a part', what: 'Drag to turn the box. Tap a socket, light or button to read what it does. Below the model is a working copy of the web pages of the box.' }, groups: GROUPS, controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, ...all[0].over, models: all.map((m, i) => i ? m : { ...m, over: {} }) });
}
