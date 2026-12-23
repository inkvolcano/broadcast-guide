/* Behringer X AIR XR18, X18, XR16 and XR12: 3D models and the Guide() call. Text is in content.js.
   Scale: XR models 1/36 unit per mm (333 x 149 x 140 mm, XR12 95 mm high). X18 1/40 unit per mm.
   XR front: read from Behringer's square-on photos, 6.006 px per mm. Sides: BehringerCase in ../behringer-shared/case.js.
   X18: no drawing exists. Shape solved from five product photos together, scaled on the manual's depth of 357 mm. */
{
const row = (n, x0, dx, y) => Array.from({ length: n }, (_, i) => [x0 + dx * i, y]);
const BASE = '#474747';
function build(k, id) {
  const X = id == 'x18', U = X ? 1 / 40 : 1 / 36, b = BehringerParts(k, U), { S, pl, metal, T } = b, scene = k.scene; b.light();
  const W = '#d2d4d3', LN = '#7d8b8b', SK = { zoom: 4.5 };
  const lam = c => new T.MeshLambertMaterial({ color: b.lin(c).multiplyScalar(.33) });
  /* RJ45 with two lights; up: clip notch and lights at the top */
  const net = (p, id, x, y, up, c, q) => { p.one(id, x, y, b.rj45(up ? 2 : 0), SK); const s = up ? -1 : 1; [-1, 1].forEach((a, i) => p.lit(id, x + a * 5.4 / q, y + s * 5.1 / q, c[i], 3, 2.1, 1.65, 0)); };
  const remote = (p, x, y, o = {}) => { p.one('remote', x, y, [S(b.box(9, 3.7, .3, pl('#050505')))], { zoom: 4, ...o }); const n = b.rbox(3.8, 3.1, 2.4, .4, pl('#2b2b2b'), .3); p.put(n, x, y, .3); n.traverse(m => m.userData.part = 'remote'); };
  const hole = (p, x, y) => p.one('reset', x, y, [S(b.cyl(1.4, .15, pl('#000')))], { zoom: 3.5 });
  const wifi = (L, x, y, r, c) => { const g = L.g; g.strokeStyle = g.fillStyle = c; g.lineWidth = r * .22 * L.s; for (const a of [1, .66, .34]) { g.beginPath(); g.arc(L.X(x), L.Y(y), r * a * L.s, -Math.PI * .75, -Math.PI * .25); g.stroke(); } L.dot(x, y, r * .14, c); };
  const cans = (L, x, y, r, c) => { const g = L.g; g.strokeStyle = g.fillStyle = c; g.lineWidth = r * .2 * L.s; g.beginPath(); g.arc(L.X(x), L.Y(y), r * L.s, Math.PI, 0); g.stroke(); for (const s of [-1, 1]) L.area(x + s * r * .82 - r * .24, y, x + s * r * .82 + r * .24, y + r * .95, c, r * .15); };
  const dial = (L, x, y, r, z, c) => { for (let i = 0; i < 9; i++) { const a = (-240 + i * 37.5 + 0) * Math.PI / 180; if (i > 0 && i < 8) L.dot(x + Math.cos(a) * r, y + Math.sin(a) * r, z, c); } for (const s of [-1, 1]) L.wire([[x + s * r * .42, y + r * .76], [x + s * r * .54, y + r * 1.0]], z * 1.4, c); };
  X ? buildX18() : buildXR();

  function buildXR() {
    const m18 = id == 'xr18', m16 = id == 'xr16', m12 = id == 'xr12', H = m12 ? 94.6 : 139.5, q = 1 / 6.006, y0 = m12 ? 357 : 358, cs = BehringerCase(k, b, H, { base: BASE, cap: '#3a3a3a' }), f = cs.front(q), at = a => a.map(([x, y]) => [x, y - y0]), P = (x, y) => [x, y - y0];
    const sc = (pts, dx = 60, dy = 60) => f.screws(at(pts).flatMap(([x, y]) => [[x - dx, y - dy], [x + dx, y + dy]]), 2.9);
    /* sides */
    cs.left.area((g, L) => { const [e0, e1] = m12 ? [48.5, 0] : [48, 53.3]; if (m12) for (let i = 0; i < 9; i++) cs.left.slots(L, [e0 + i * 5.9], [27.3, 47.6, 67.9]); else cs.left.slots(L, [e0, e1], [28.3, 48.7, 69.1, 89.5, 109.9]); });
    const gy = m12 ? 29 : 48.9, py = m12 ? 64.5 : 94.8, GX = 79.7;
    cs.right.area((g, L) => {
      L.dot(GX, gy, 18.3, '#1d1d1d'); g.strokeStyle = '#4a4a4a'; for (const r of [5, 8.2, 11.4, 14.6, 17.6]) { g.lineWidth = 1.1 * L.s; g.beginPath(); g.arc(L.X(GX), L.Y(gy), r * L.s, 0, 7); g.stroke(); } for (const a of [0, 60, 120, 180, 240, 300]) { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); L.wire([[GX + c * 5, gy + s * 5], [GX + c * 17.6, gy + s * 17.6]], 1.4, '#4a4a4a'); } L.dot(GX, gy, 4.6, '#4a4a4a');
      L.rot('AC/POWER', m12 ? 52 : 49.6, py, 3.9, W, -Math.PI / 2);
    });
    cs.right.screws([-1, 1].flatMap(a => [-1, 1].map(c => [GX + a * 16.1, gy + c * 16.1])), 3.1); cs.right.power('power', GX, py);
    /* front print */
    const C = m18 ? { rj: [241, 479], s1: [318, 456], sw: [395, 468], ho: [479, 461], mi: [578, 747], pw: 1230, s2: [1185, 456] } : m16 ? { rj: [409, 478], s1: [486, 456], sw: [563, 468], ho: [647, 461], mi: [747, 915], pw: 1222, s2: [1283, 456] } : { rj: [325, 478], s1: [402, 456], sw: [478, 469], ho: [563, 461], mi: [662, 831], pw: 1138, s2: [1199, 456] };
    const dx = C.rj[0] - 241, X8 = row(8, C.rj[0], 168.65, 0).map(a => a[0]);
    const aux = m18 ? row(6, 241, 168.6, 1054) : m16 ? row(4, 409, 168.8, 1052) : [[1337, 824], [1506, 824]], mains = m18 ? [[1252.6, 1054], [1421.2, 1054]] : m16 ? [[1084, 1052], [1253, 1052]] : [[1337, 662], [1506, 662]];
    const combos = m18 ? [...X8.map(x => [x, 671]), ...X8.map(x => [x, 862])] : m16 ? X8.map(x => [x, 670]) : X8.slice(0, 4).map(x => [x, 663]), trs = m18 ? [] : m16 ? X8.map(x => [x, 862]) : [[999, 663], [1168, 663], ...row(6, 325, 168.7, 824)];
    const ph = m18 ? [1589, 1054] : m16 ? [1421, 1052] : [1674, 824], kn = m18 ? [1758, 1054] : m16 ? [1590, 1052] : [1674, 662], label = [1495, 547], byear = m18 ? [1672, 723] : m16 ? [1772, 814] : [1804, 700];
    f.print(124, 14, 1876, H / q - 14, BASE, (g, L) => {
      const t = (a, x, y, z, c = W, al, it) => L.t(a, x, y - y0, z * 1.13, c, al, it), w = (p, d = 1.8, c = W) => L.wire(at(p), d, c), ln = p => L.wire(at(p), 4, LN);
      t('REMOTE', C.rj[0], 418, 15); t('ETHERNET', C.rj[0], 534, 12.5); w([[C.rj[0] + 45, 534], [C.sw[0] - 18, 534], [C.sw[0] - 18, C.sw[1] + 16]]); t('WIFI\nCLIENT', C.ho[0] - 16, 414, 12.5); w([[C.sw[0], C.sw[1] - 16], [C.sw[0], 431], [C.sw[0] + 32, 431]]); t('ACCESS\nPOINT', C.ho[0] - 19, 516, 12.5); w([[C.sw[0] + 18, C.sw[1] + 16], [C.sw[0] + 18, 526], [C.sw[0] + 32, 526]]); wifi(L, C.ho[0], 498 - y0, 15, W);
      const mid = (C.mi[0] + C.mi[1]) / 2; t('MIDI', mid, 418, 15); t('IN', C.mi[0], 432, 11.5); t('OUT', C.mi[1], 432, 11.5);
      if (m18) { t('USB', 915, 418, 15); L.usb(915, 543 - y0, 26, W); t('ULTRANET', 1084, 418, 15); t('PERSONAL\nMONITORING', 1084, 534, 12); [502, 824, 1007, 1161].forEach(x => ln([[x, 413], [x, 562]])); ln([[163, 572], [1163, 572]]); ln([[163, 955], [1837, 955]]); ln([[1168, 965], [1168, 1143]]); ln([[1517, 965], [1517, 1143]]); }
      else { const u = m16 ? 1091 : 1007, vs = m16 ? [678, 985, 1184] : [593, 900, 1100], h = m16 ? [331, 1185] : [246, 1101]; t('USB', u, 418, 15); L.usb(u, 535 - y0, 24, W); vs.forEach(x => ln([[x, 413], [x, 562]])); ln([[h[0], 571], [h[1], 571]]); if (m16) { ln([[331, 953], [1668, 953]]); [1000, 1349].forEach(x => ln([[x, 963], [x, 1140]])); } else [1253, 1590].forEach(x => ln([[x, 575], [x, 872]])); }
      L.power(C.pw, 423 - y0, 9.5, W); t('X AIR', 1499, 435, 34, W, 'center', 1); t(id.toUpperCase(), ...label, 19); t('BEHRINGER', ...byear, m12 ? 14 : 20);
      const num = (n, x, y, d = 74, up = 71) => t(n, x + d, y - up, 15, W, 'right'), hz = (x, y, d = 84) => t('HI-Z', x, y - d, 10.5);
      combos.forEach(([x, y], i) => { num(i + 1, x, y); if (m18 && i < 2) hz(x, y); });
      trs.forEach(([x, y], i) => { const n = combos.length + i + 1, last = i >= trs.length - 2; num(n, x, y); if (last) hz(x - 4, y, 66); });
      if (m12) { t('AUX 1', 1411, 757, 15, W, 'right'); t('AUX 2', 1580, 757, 15, W, 'right'); t('MAIN L', 1411, 581, 15, W, 'right'); t('MAIN R', 1580, 581, 15, W, 'right'); }
      else { aux.forEach(([x, y], i) => t('AUX ' + (i + 1), x + 74, y - 79, 15, W, 'right')); mains.forEach(([x, y], i) => t('MAIN ' + 'LR'[i], x + 74, y - 79, 15, W, 'right')); }
      if (m18) { t('LINE 17/18', 1673, 795, 15); w([[1629, 862], [1718, 862]]); t('L/MONO', 1589, 930, 12.5); t('R', 1758, 930, 12.5); }
      dial(L, kn[0], kn[1] - y0, 60, 3.2, W); t('MIN', kn[0] - 50, kn[1] + 69, 11.5); t('MAX', kn[0] + 51, kn[1] + 69, 11.5); t('LEVEL', kn[0], kn[1] + 82, 12.5);
      if (m12) cans(L, 1730, 765 - y0, 11, W); else { t('PHONES', (ph[0] + kn[0]) / 2, 971, 15); cans(L, ph[0], 1127 - y0, 11, W); }
    });
    /* front parts */
    net(f, 'ethernet', ...P(...C.rj), 1, ['#ffd23a', '#4be36a'], q); remote(f, ...P(...C.sw)); hole(f, ...P(...C.ho));
    f.many('midi', at(C.mi.map(x => [x, 498])), b.din5(), SK); f.screws([P(...C.s1), P(...C.s2)], 2.9);
    if (m18) { f.one('usbb', ...P(915, 470), b.usbB(0), SK); f.one('ultranet', ...P(1084, 479), b.rj45(2), SK); }
    else { const u = m16 ? 1091 : 1007; f.one('usba', ...P(u, 466), b.usbA(0), SK); f.led('usbled', [P(m16 ? 1013 : 929, 457)], '#c22a22', 0, 1.5); }
    f.led('powerled', [P(C.pw, 457)], '#ffae2b', 1, 1.5);
    f.many('in', at(combos), b.combo(), SK); sc(combos);
    if (trs.length) f.many('line', at(trs), b.trs({ r: 8, r2: 7.2 }), SK);
    if (m18) f.many('line1718', at([[1589, 862], [1758, 862]]), b.trs({ r: 8, r2: 7.2 }), SK);
    if (m12) f.many('aux', at(aux), b.trs({ r: 8, r2: 7.2 }), SK); else { f.many('aux', at(aux), b.xlrM({ up: m18 ? -1 : 1 }), SK); sc(aux); }
    f.many('main', at(mains), b.xlrM({ up: m16 ? 1 : -1 }), SK); sc(mains);
    f.one('phones', ...P(...ph), b.trs({ r: 8, r2: 7.2 }), SK); f.one('level', ...P(...kn), [S(b.cyl(7.4, .8, pl('#101010'))), ...b.turned(b.cap(6.9, 5.6, 12.5, '#e8e8e6', '#1d1d1d'), .6)], { zoom: 3.6, turn: 1 });
    /* aerial: oval recess with a gold SMA socket, hinged black aerial and the clip that holds it when folded */
    const oval = (w, h, d, c) => b.rbox(w, h, d, h / 2 - .1, c, .1), A = P(1725, 503); f.put(oval(35.8, 24.1, .5, pl('#232323')), ...A, 0); f.put(oval(31.6, 19.9, .55, pl('#0b0b0b')), ...A, .02);
    const G = new T.Group(), mm = (m, x, y, z, rx) => { m.position.set(x * U, y * U, z * U); if (rx) m.rotation.x = rx; G.add(m); return m; }, B = pl('#1f1f1f'), gold = metal('#d9b45a', .3);
    mm(b.cyl(4.2, 1, gold), 0, 0, .5); mm(b.cyl(3.4, 4, gold), 0, 0, 1.4); mm(b.cyl(4.1, 9, pl('#171717'), 3.8), 0, 0, 4.6); for (const s of [-1, 1]) mm(b.box(1.6, 8.6, 8, B), s * 3.4, 0, 17.6); mm(b.cyl(1.4, 7.8, metal('#8b8b88')), -3.9, 0, 17.6).rotation.y = Math.PI / 2;
    const up = -Math.PI / 2, R = (r0, r1, y, h) => mm(b.cyl(r0, h, B, r1), 0, y, 17.6, up); R(4.4, 4.3, 3, 15); R(4.3, 3.75, 18, 14); R(3.75, 3.75, 32, 43.4); R(3.2, 3.2, 75.4, 1); R(3.75, 3.75, 76.4, 1.4); R(3.2, 3.2, 77.8, 1); R(3.75, 3.5, 78.8, 7.2); R(3.5, 1.8, 86, 3);
    k.put(f.f, G, ...f.P(1726, 520 - y0), .1 * U); k.part('antenna', G, { zoom: 8, at: [0, 40 * U, 21 * U] });
    const [cx, cy] = P(1337, 504), K = b.shapeMesh([[0, -8.5], [14, -8.5], [19, -6.5], [19, -4.4], [15.4, -4], [15.4, 4], [19, 4.4], [19, 6.5], [14, 8.5], [0, 8.5]], 12.2, B); K.geometry.rotateY(-Math.PI / 2); K.geometry.translate(6.1 * U, 0, 0); f.put(K, cx, cy, 0);
    /* rear: plain sheet with a seam and screws */
    const r = cs.rear(1); r.put(b.box(295, .6, .2, pl('#0c0c0c')), 166.5, 18.7, 0); r.screws([[38.8, 24], [166.4, 24], [293.9, 24]]); if (m12) r.put(b.frame(104, 41.6, .25, .4, 2, pl('#262626')), 252, 54.1, 0);
  }

  function buildX18() {
    const XB = '#363636', CZ = 63.5, G = new T.Group(); scene.add(G); G.position.z = -CZ * U; const m = (o, x, y, z) => { o.position.set(x * U, y * U, z * U); G.add(o); return o; };
    const side = (pts, x0, x1, mat) => { const o = b.shapeMesh(pts.map(([z, y]) => [-z, y]), x1 - x0, mat); o.rotation.y = Math.PI / 2; return m(o, x0, 0, 0); };
    /* body: steel tub. [z, y] outline from the side: rear wall, bevel, panel, step, tray, lip, front */
    const dark = lam(XB), tray = lam('#262626'), blk = lam('#1c1c1c'), out = [[-110, -80], [-110, -25], [-103, -17], [-8, -2.3], [-3, -4.2], [2, -11], [12.5, -16], [204, -53.6], [204.7, -38.5], [228, -51], [233.5, -55], [236.6, -61], [237, -67], [236, -80]];
    side(out, -142.6, 142.6, dark); const cut = out.map(([z, y]) => [z, Math.max(y, -67.3)]); for (const s of [-1, 1]) side(cut, s > 0 ? 142.6 : -155.3, s > 0 ? 155.3 : -142.6, dark);
    for (const s of [-1, 1]) { const e = new T.Mesh(new T.CylinderGeometry(12.7 * U, 12.7 * U, 346 * U, 20, 1, false, s > 0 ? 0 : -Math.PI / 2, Math.PI / 2), dark); e.rotation.x = Math.PI / 2; e.rotation.z = 0; m(e, s * 142.6, -67.3, 63); e.scale.set(1, 1, 1); e.castShadow = true; }
    /* sloping connector panel */
    const th = Math.atan2(14.7, 95), PH = Math.hypot(95, 14.7), PW = 310.6, pn = new T.Group(); m(pn, 0, -9.65, -55.5); pn.rotation.x = -Math.PI / 2 - th;
    const f = b.panel(pn, 'left', PW, PH, 1, 0, 0, .05), M = (u, v) => [(u - 1720) / 9.125 + PW / 2, (v - 132) / 9.03], a4 = (x, y) => M(x * 1.14667, y * 1.14667), a5 = (x, y) => M(1721 + x * 1.14667, y * 1.14667);
    const cx = i => a4(425 + 223.1 * i, 0)[0], y1 = a4(0, 412)[1], y2 = a4(0, 663)[1], com = [...Array.from({ length: 8 }, (_, i) => [cx(i), y1]), ...Array.from({ length: 8 }, (_, i) => [cx(i), y2])], ml = [a5(709, 415), a5(709, 666)];
    f.print(.5, 0, PW - .5, PH - .4, XB, (g, L) => {
      const t = (a, p, z, al, c = W, it) => L.t(a, p[0], p[1], z, c, al, it), wr = (ps, w = .3, c = W) => L.wire(ps, w, c);
      t('X AIR', a4(600, 190), 6.4, 'center', W, 1); t('X18', a4(872, 192), 4.6); com.forEach(([x, y], i) => { t(i + 1, [x + 9.9, y - (i < 8 ? 14 : 13)], 2.9, 'right'); if (i < 2) t('HI-Z', [x, y - 13.9], 2.2); });
      wr([a5(598, 289), a5(598, 528)], .8, LN); wr([a5(598, 547), a5(598, 785)], .8, LN); t('MAIN L', a5(816, 299), 2.9, 'right'); t('MAIN R', a5(816, 558), 2.9, 'right'); t('BEHRINGER', a5(942, 268), 3.4);
      t('L', a5(942, 313), 2.8); t('R', a5(942, 512), 2.8); t('IN 17/18', a5(886, 543), 2.3); t('OUT', a5(998, 543), 2.3); wr([a5(886, 395), a5(886, 425)]); wr([a5(998, 395), a5(998, 425)]); wr([a5(998, 412), a5(1090, 412)]);
      for (const [v, h] of [[340, 1], [366, 0]]) { const [x, y] = a5(1060, v); L.area(x - .8, y - (h ? .9 : .1), x + .8, y + .5, W, 0); wr([[x - 1.4, y + .6], [x + 1.4, y + .6]], .22); } t('MAIN OUT', a5(1077, 340), 2.3, 'left'); t('CTRL/PHNS', a5(1077, 366), 2.3, 'left');
      L.power(...a5(1124, 510), 1.9, W); dial(L, ...a5(1124, 671), 9.8, .55, W); t('MIN', a5(1069, 765), 2.2); t('MAX', a5(1183, 765), 2.2); t('PHONES', a5(1125, 797), 2.9); cans(L, ...a5(943, 772), 2.4, W);
    }, 14);
    f.many('in', com, b.combo(), SK); f.screws(com.flatMap(([x, y]) => [[x - 9.9, y - 9.2], [x + 9.9, y + 10.3]]), 2.5);
    f.many('main', ml, b.xlrM({ up: 1 }), SK); f.screws(ml.flatMap(([x, y]) => [[x - 9.9, y - 9.8], [x + 9.9, y + 9.8]]), 2.5);
    const rca = c => b.rca(c).slice(1); for (const [u, i] of [[886, 'rcain'], [998, 'rcaout']]) { const e = c => [S(b.cyl(5.1, .8, pl('#0f0f0f'))), S(b.ring(4.2, 3, 12, metal('#d5d8d7', .25))), S(b.ring(3, 1.5, 12.2, pl(c))), S(b.cyl(1.5, 4, pl('#000')))]; f.one(i, ...a5(u, 352), e('#e9e9e9'), SK); f.one(i, ...a5(u, 463), e('#d01f1f'), SK); } f.screws([a5(942, 414)], 2.4);
    f.one('ctrl', ...a5(1124, 414), [S(b.rbox(6, 6, .5, .4, pl('#0c0c0c'), .1)), S(b.rbox(5, 5, 3.4, .5, pl('#1b1b1b'), .3))], { zoom: 3.6, press: 1 });
    f.led('powerled', [a5(1124, 556)], '#ffae2b', 1, 1.5); f.one('phones', ...a5(942, 662), b.trs({ r: 7.6, r2: 6.6 }), SK); f.one('level', ...a5(1124, 671), [S(b.cyl(7.9, .8, pl('#101010'))), ...b.turned(b.cap(7.6, 5.4, 15, '#e8e8e6', '#1d1d1d'), -.7)], { zoom: 3.6, turn: 1 });
    /* tray: rubber floor with dots, ledge, rails with notches and screws */
    const tl = Math.hypot(191.5, 37.6), ta = Math.atan2(37.6, 191.5), tg = new T.Group(); m(tg, 0, -34.8, 108.25); tg.rotation.x = -Math.PI / 2 + ta; const tf = b.panel(tg, 'left', 296, tl, 1, 0, 0, .05);
    const pat = b.tex(128, 128, (g, w, h) => { g.fillStyle = '#202020'; g.fillRect(0, 0, w, h); for (const [x, y] of [[32, 32], [96, 96]]) { g.fillStyle = '#0a0a0a'; g.beginPath(); g.arc(x, y + 4, 16, 0, 7); g.fill(); g.fillStyle = '#3c3c3c'; g.beginPath(); g.arc(x, y - 2, 13, 0, 7); g.fill(); } }); pat.wrapS = pat.wrapT = T.RepeatWrapping; pat.repeat.set(296 / 7.2, tl / 7.2);
    tf.put(new T.Mesh(new T.PlaneGeometry(296 * U, tl * U), b.printed(pat)), 148, tl / 2, .1); const rub = b.box(296, tl, .4, tray); tf.put(rub, 148, tl / 2, -.3); k.part('tray', rub, { zoom: 9 });
    for (const s of [-1, 1]) {
      const rail = [[6, -2.7], [15, -4], [104, -11.8], [203, -34], [203, -55], [150, -45], [6, -16]]; side(rail, s > 0 ? 148 : -154.7, s > 0 ? 154.7 : -148, blk);
      const rs = b.panel(G, s > 0 ? 'front' : 'rear', 200, 60, 1, s * 147.9, -30, 100); for (const [z, y] of [[50.3, -13.4], [152.9, -35]]) { const u = s > 0 ? z : 200 - z; rs.screws([[u, -y]], 3); for (const d of [11.6, 27]) rs.put(b.box(1.2, 9, .3, pl('#050505')), s > 0 ? z + d - 19 : 200 - z - d + 19, -y + 2, .1); }
    }
    /* front lip: seven staggered rows of raised dots */
    const la = Math.atan2(12.5, 23.3), lg = new T.Group(); m(lg, 0, -44.75, 216.35); lg.rotation.x = -Math.PI / 2 + la; const lf = b.panel(lg, 'left', 306, 26.4, 1, 0, 0, .02), dots = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 53; i++) dots.push([153 - 134 + i * 5.1 + (j % 2) * 2.55, 5 + j * 2.8]); lf.many(null, dots, [S(b.cyl(.85, .5, pl('#3a3a3a'), .5))]);
    /* silver cheeks: curved slab over a tapered skirt */
    const silver = new T.MeshPhongMaterial({ color: b.lin('#c3c6c8').multiplyScalar(.27), specular: '#1c1c1c', shininess: 30 }), arch = [[-110, -17.5], [-95, -11.6], [-75, -5.6], [-52, -.8], [-28, 1.7], [-4, 2.2], [20, 1], [48, -1.8], [80, -6.8], [108, -12.4], [140, -20.6], [172, -30], [203, -40], [222, -48.4], [229, -52]];
    for (const s of [-1, 1]) {
      const rings = []; const zr = arch.map(a => a[0]), N = arch.length, wAt = z => { const c = 17.6, zf = 229, e = zf - z; return e < c ? 188 - c + Math.sqrt(Math.max(0, c * c - (c - e) ** 2)) : z < -104 ? 188 - (-104 - z) * .55 : 188; };
      const zs = [...zr.slice(0, -2), 211.4, 216, 220, 224, 227, 229], yAt = z => { const i = Math.max(1, zr.findIndex(q => q >= z)); const [a, c] = [arch[i - 1], arch[i]]; return a[1] + (c[1] - a[1]) * (z - a[0]) / (c[0] - a[0]); };
      for (const z of zs) { const y = yAt(z), w = Math.max(wAt(z), 157), p = [[155.6, y], [w - 2.2, y], [w - .6, y - .8], [w, y - 2.4], [w, y - 6], [w - 1.2, y - 7.2], [155.6, y - 7.2]]; rings.push({ x: -z, pts: p.map(([x, v]) => [v, s * x]) }); }
      /* rings: { x: -z, pts: [y, x] }. Smooth along the curve, sharp across it. */
      const mk = (rg, mat) => { const pos = [], idx = [], n = rg[0].pts.length, tri = (a, c, d) => s > 0 ? idx.push(a, d, c) : idx.push(a, c, d), P = r => ([y, x]) => [x * U, y * U, -r.x * U];
        for (let e = 0; e < n; e++) { const o = pos.length / 3; rg.forEach(r => pos.push(...P(r)(r.pts[e]), ...P(r)(r.pts[(e + 1) % n]))); for (let i = 0; i < rg.length - 1; i++) { const a = o + i * 2; tri(a, a + 1, a + 2); tri(a + 1, a + 3, a + 2); } }
        for (const [r, f] of [[rg[0], 0], [rg.at(-1), 1]]) { const o = pos.length / 3; r.pts.forEach(p => pos.push(...P(r)(p))); for (let i = 1; i < n - 1; i++) f ? tri(o, o + i, o + i + 1) : tri(o, o + i + 1, o + i); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const o = k.mesh(g, mat); G.add(o); return o; };
      mk(rings, silver);
      const sk = zs.filter(z => z <= 211.4 && z > -112).map(z => { const y = yAt(z) - 7, d = -65.6, wd = z > 190 ? (z - 190) * .35 : 0, t = Math.min(1, Math.max(0, (y - d) / 40)); return { x: -z, pts: [[y, s * 155.4], [y, s * (183.5 - wd)], [d + 4, s * (173 - wd)], [d, s * (169 - wd)], [d, s * 155.4]] }; }); mk(sk, silver);
    }
    /* rear panel, read from the rear photo: 5.31 px per mm */
    const RW = 310.6, r = b.panel(G, 'right', RW, 55, 1, 0, -52.5, -110.05), V = (u, v) => [(u - 999.5) / 5.31 + RW / 2, 55 - (455 - v) / 5.31], ink = '#c6c8c9';
    r.print(.3, .3, RW - .3, 54.6, XB, (g, L) => {
      const t = (a, u, v, z, c = ink, al) => L.t(a, ...V(u, v), z / 5.31, c, al), wr = (ps, w = .32, c = ink) => L.wire(ps.map(p => V(...p)), w, c); wr([[176, 237], [1823, 237]], .35, '#101010'); for (const u of [364, 1637]) wr([[u - 31, 222], [u - 31, 229], [u + 31, 229], [u + 31, 222]], .3, '#151515');
      t('BEHRINGER', 307, 330, 20); t('AC / POWER', 551, 419, 17);
      for (const [a, c, n] of [[783, 882, 'USB'], [892, 1134, 'REMOTE'], [1143, 1376, 'MIDI'], [1385, 1493, 'ULTRANET'], [1502, 1789, 'AUX SENDS']]) { L.W = ink; const p = V(a, 251), q = V(c, 436); L.line(...p, ...q, 1.9, .5); L.area(p[0], V(0, 409)[1], ...q, ink, 1.5); t(n, (a + c) / 2, 423, 15, '#262626'); }
      L.usb(...V(832, 299), 4.8, ink); t('ETHERNET', 951, 300, 13.5); wifi(L, ...V(1025, 312), 2.6, ink); t('ACCESS\nPOINT', 1025, 326, 10.5); t('WIFI CLIENT', 1091, 398, 10.5); wr([[1056, 333], [1112, 333], [1112, 360]]); wr([[1003, 398], [1048, 398], [1048, 376], [1068, 376]]);
      t('OUT', 1198, 283, 13.5); t('IN', 1319, 283, 13.5); t('PERSONAL\nMONITORING', 1438, 283, 12.5); [[5, 1588, 308], [3, 1676, 308], [1, 1765, 308], [6, 1588, 393], [4, 1676, 393], [2, 1765, 393]].forEach(([n, u, v]) => t(n, u, v, 14));
    }, 16);
    r.put(b.frame(41, 29.5, .8, 1.6, 2, pl('#161616')), ...V(550, 330), 0); r.one('power', ...V(550, 330), [S(b.rbox(38, 26.6, .7, 1.4, pl('#151515'), .2)), ...b.iec(1).map(l => { l.geo.translate(-9.1 * U, 0, .7 * U); return l; }), ...b.rocker(12.4, 19).map(l => { l.geo.translate(8.9 * U, 0, .7 * U); return l; })], { zoom: 5, az: .15 });
    r.one('usbb', ...V(832, 376), b.usbB(0), SK); { const [x, y] = V(951, 367); net(r, 'ethernet', x, y, 0, ['#4be36a', '#ffd23a'], 1); } hole(r, ...V(1025, 382)); remote(r, ...V(1096, 377));
    r.many('midi', [V(1198, 349), V(1319, 349)], b.din5(), SK); r.one('ultranet', ...V(1438, 367), b.rj45(0), SK); r.many('aux', [[1732, 282], [1732, 369], [1644, 282], [1644, 369], [1556, 282], [1556, 369]].map(p => V(...p)), [S(b.ring(4.9, 4, 1, pl('#111'))), S(b.ring(4, 3.1, 1.6, metal('#d8dbda', .3))), S(b.cyl(3.1, .3, pl('#000')))], SK); r.screws([[228, 210], [1000, 210], [1771, 210]].map(p => V(...p)), 2.5);
    for (const x of [-131, 131]) for (const z of [-92, 215]) { const o = b.cyl(8, 5.3, pl('#141414'), 6.6); o.rotation.x = Math.PI / 2; m(o, x, -80, z); }
    /* tablet, an accessory: size and screen area of a full-size iPad as in Behringer's photo */
    const tb = new T.Group(); m(tb, 0, -30.2, 112.3); tb.rotation.x = -Math.PI / 2 + ta; const pad = b.rbox(243, 190, 9, 14, new T.MeshPhongMaterial({ color: b.lin('#6f7173').multiplyScalar(.26), specular: '#111' }), 1); pad.position.z = 1 * U; tb.add(pad);
    const scr = k.screen(197.8 * U, 147.8 * U, 1024, (g, w, h) => { g.fillStyle = '#0d1114'; g.fillRect(0, 0, w, h); g.fillStyle = '#7fd6de'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${w * .05}px "Barlow Semi Condensed",Arial`; g.fillText('X AIR for iPad', w / 2, h * .46); g.font = `600 ${w * .028}px "Barlow Semi Condensed",Arial`; g.fillStyle = '#c4d2d3'; g.fillText('The control app. See the app section below.', w / 2, h * .56); }); scr.position.z = 10.3 * U; tb.add(scr); k.part('tray', tb, { zoom: 10 }); k.extra('tablet', tb);
  }
}

const V = (h, X) => X ? { all: { n: 'Overview', az: -24, el: 38, d: 15, t: [0, -1, 0] }, panel: { n: 'Connector panel', az: 0, el: 66, d: 9.5, t: [0, -.2, -2.9] }, tray: { n: 'Tray', az: 0, el: 60, d: 11, t: [0, -.8, 1.2] }, rear: { n: 'Rear', az: 180, el: 4, d: 10.5, t: [0, -1.3, -4.4] }, side: { n: 'Side', az: 90, el: 4, d: 12, t: [0, -1, 0] } }
  : { all: { n: 'Overview', az: -24, el: 14, d: 14.5, t: [0, .5, 0] }, front: { n: 'Front', az: 0, el: 2, d: 12.5, t: [0, .5, 1.6] }, left: { n: 'Left side', az: -78, el: 6, d: 10, t: [-4, 0, 0] }, power: { n: 'Power side', az: 78, el: 6, d: 10, t: [4, 0, 0] }, rear: { n: 'Rear', az: 180, el: 6, d: 12.5, t: [0, .5, -1.6] } };
const START = { n: 'Pick a part', what: 'Drag to turn the mixer. Tap any socket, switch or knob to read what it does. New to this mixer? Start with the Remote switch, then the inputs, then the control app below.' };
const mk = (id, n, w, h) => ({ id, n, over: { title: 'Behringer X AIR ' + n, sources: SRC[id], center: [0, .4, 0], floor: -h / 72, dist: 14.5, views: V(h), intro: w } });
Guide({
  title: 'Behringer X AIR XR18', maker: 'Behringer', example: 'phantom power', manual: MAN, sources: SRC.xr18, dist: 14.5, center: [0, .4, 0], floor: -139.5 / 72,
  views: V(139.5), start: START, groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, unsure: UNSURE.xr, build,
  modelNote: 'Sizes come from the manual. Places are measured from Behringer’s square-on photos.',
  models: [
    mk('xr18', 'XR18', 'A digital mixer in a stage box, with 16 microphone inputs. You control it from a tablet, phone or computer. Every part is explained from the manual.', 139.5),
    { id: 'x18', n: 'X18', over: { title: 'Behringer X AIR X18', sources: SRC.x18, center: [0, -.8, 0], floor: -85.3 / 40, dist: 15, views: V(0, 1), unsure: UNSURE.x18, extras: [{ id: 'tablet', n: 'Tablet', on: true }], intro: 'A digital mixer for the table top, with 16 microphone inputs and a tray for a tablet. You control it from a tablet, phone or computer. Every part is explained from the manual.', modelNote: 'Behringer has no drawing of this model. The shape is measured from five of its photos.' } },
    mk('xr16', 'XR16', 'A digital mixer in a stage box, with 8 microphone inputs and 8 line inputs. You control it from a tablet, phone or computer. Every part is explained from the manual.', 139.5),
    mk('xr12', 'XR12', 'A digital mixer in a small stage box, with 4 microphone inputs and 8 line inputs. You control it from a tablet, phone or computer. Every part is explained from the manual.', 94.6),
  ],
});
}
