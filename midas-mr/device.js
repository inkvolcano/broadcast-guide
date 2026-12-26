/* Midas MR18 and MR12 (M AIR): 3D models and the Guide() call. Text is in content.js.
   Scale: 1/36 unit per mm (333 x 149 x 140 mm, MR12 95 mm high). Front: read from Midas' square-on photos, 6.006 px per mm.
   Case and parts: BehringerCase in ../behringer-shared/case.js, the same housing as the X AIR mixers. */
{
const row = (n, x0, dx, y) => Array.from({ length: n }, (_, i) => [x0 + dx * i, y]);
const BASE = '#3f3f3f';
function build(k, model) {
  const id = model || 'mr18', U = 1 / 36, b = BehringerParts(k, U), { S, pl, metal, T } = b, scene = k.scene; b.light();
  const W = '#d2d4d3', LN = '#7d8b8b', SK = { zoom: 4.5 };
  const lam = c => new T.MeshLambertMaterial({ color: b.lin(c).multiplyScalar(.33) });
  /* RJ45 with two lights; up: clip notch and lights at the top */
  const net = (p, id, x, y, up, c, q) => { p.one(id, x, y, b.rj45(up ? 2 : 0), SK); const s = up ? -1 : 1; [-1, 1].forEach((a, i) => p.lit(id, x + a * 5.4 / q, y + s * 5.1 / q, c[i], 3, 2.1, 1.65, 0)); };
  const remote = (p, x, y, o = {}) => { p.one('remote', x, y, [S(b.box(9, 3.7, .3, pl('#050505')))], { zoom: 4, ...o }); const n = b.rbox(3.8, 3.1, 2.4, .4, pl('#2b2b2b'), .3); p.put(n, x, y, .3); n.traverse(m => m.userData.part = 'remote'); };
  const hole = (p, x, y) => p.one('reset', x, y, [S(b.cyl(1.4, .15, pl('#000')))], { zoom: 3.5 });
  const wifi = (L, x, y, r, c) => { const g = L.g; g.strokeStyle = g.fillStyle = c; g.lineWidth = r * .22 * L.s; for (const a of [1, .66, .34]) { g.beginPath(); g.arc(L.X(x), L.Y(y), r * a * L.s, -Math.PI * .75, -Math.PI * .25); g.stroke(); } L.dot(x, y, r * .14, c); };
  const cans = (L, x, y, r, c) => { const g = L.g; g.strokeStyle = g.fillStyle = c; g.lineWidth = r * .2 * L.s; g.beginPath(); g.arc(L.X(x), L.Y(y), r * L.s, Math.PI, 0); g.stroke(); for (const s of [-1, 1]) L.area(x + s * r * .82 - r * .24, y, x + s * r * .82 + r * .24, y + r * .95, c, r * .15); };
  const dial = (L, x, y, r, z, c) => { for (let i = 0; i < 9; i++) { const a = (-240 + i * 37.5 + 0) * Math.PI / 180; if (i > 0 && i < 8) L.dot(x + Math.cos(a) * r, y + Math.sin(a) * r, z, c); } for (const s of [-1, 1]) L.wire([[x + s * r * .42, y + r * .76], [x + s * r * .54, y + r * 1.0]], z * 1.4, c); };
  buildMR();

  function buildMR() {
    const m18 = id == 'mr18', m12 = id == 'mr12', H = m12 ? 94.6 : 139.5, q = 1 / 6.006, y0 = m12 ? 357 : 358, cs = BehringerCase(k, b, H, { base: BASE, cap: '#2c2c2c' }), f = cs.front(q), at = a => a.map(([x, y]) => [x, y - y0]), P = (x, y) => [x, y - y0];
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
    const C = m18 ? { rj: [241, 479], s1: [318, 456], sw: [395, 468], ho: [479, 461], mi: [578, 747], pw: 1230, s2: [1185, 456] } : { rj: [325, 478], s1: [402, 456], sw: [478, 469], ho: [563, 461], mi: [662, 831], pw: 1138, s2: [1199, 456] };
    const X8 = row(8, C.rj[0], 168.65, 0).map(a => a[0]);
    const aux = m18 ? row(6, 241, 168.6, 1054) : [[1337, 824], [1506, 824]], mains = m18 ? [[1252.6, 1054], [1421.2, 1054]] : [[1337, 662], [1506, 662]];
    const combos = m18 ? [...X8.map(x => [x, 671]), ...X8.map(x => [x, 862])] : X8.slice(0, 4).map(x => [x, 663]), trs = m18 ? [] : [[999, 663], [1168, 663], ...row(6, 325, 168.7, 824)];
    const ph = m18 ? [1589, 1054] : [1674, 824], kn = m18 ? [1758, 1054] : [1674, 662];
    f.print(124, 14, 1876, H / q - 14, BASE, (g, L) => {
      const t = (a, x, y, z, c = W, al, it) => L.t(a, x, y - y0, z * 1.13, c, al, it), w = (p, d = 1.8, c = W) => L.wire(at(p), d, c), ln = p => L.wire(at(p), 4, LN);
      t('REMOTE', C.rj[0], 418, 15); t('ETHERNET', C.rj[0], 534, 12.5); w([[C.rj[0] + 45, 534], [C.sw[0] - 18, 534], [C.sw[0] - 18, C.sw[1] + 16]]); t('WIFI\nCLIENT', C.ho[0] - 16, 414, 12.5); w([[C.sw[0], C.sw[1] - 16], [C.sw[0], 431], [C.sw[0] + 32, 431]]); t('ACCESS\nPOINT', C.ho[0] - 19, 516, 12.5); w([[C.sw[0] + 18, C.sw[1] + 16], [C.sw[0] + 18, 526], [C.sw[0] + 32, 526]]); wifi(L, C.ho[0], 498 - y0, 15, W);
      const mid = (C.mi[0] + C.mi[1]) / 2; t('MIDI', mid, 418, 15); t('IN', C.mi[0], 432, 11.5); t('OUT', C.mi[1], 432, 11.5);
      if (m18) { t('USB', 915, 418, 15); L.usb(915, 543 - y0, 26, W); t('ULTRANET', 1084, 418, 15); t('PERSONAL\nMONITORING', 1084, 534, 12); [502, 824, 1007, 1161].forEach(x => ln([[x, 413], [x, 562]])); ln([[163, 572], [1163, 572]]); ln([[163, 955], [1837, 955]]); ln([[1168, 965], [1168, 1143]]); ln([[1517, 965], [1517, 1143]]); }
      else { const u = 1007, vs = [593, 900, 1100], h = [246, 1101]; t('USB', u, 418, 15); L.usb(u, 535 - y0, 24, W); vs.forEach(x => ln([[x, 413], [x, 562]])); ln([[h[0], 571], [h[1], 571]]); [1253, 1590].forEach(x => ln([[x, 575], [x, 872]])); }
      L.power(C.pw, 423 - y0, 9.5, W); t(id.toUpperCase(), 1495, 440, 34, W, 'center');
      const num = (n, x, y, d = 74, up = 71) => t(n, x + d, y - up, 15, W, 'right'), hz = (x, y, d = 84) => t('HI-Z', x, y - d, 10.5);
      combos.forEach(([x, y], i) => { num(i + 1, x, y); });
      trs.forEach(([x, y], i) => { const n = combos.length + i + 1, last = i >= trs.length - 2; num(n, x, y); if (last) hz(x - 4, y, 66); });
      if (m12) { t('AUX 1', 1411, 757, 15, W, 'right'); t('AUX 2', 1580, 757, 15, W, 'right'); t('MAIN L', 1411, 581, 15, W, 'right'); t('MAIN R', 1580, 581, 15, W, 'right'); }
      else { aux.forEach(([x, y], i) => t('AUX ' + (i + 1), x + 74, y - 79, 15, W, 'right')); mains.forEach(([x, y], i) => t('MAIN ' + 'LR'[i], x + 74, y - 79, 15, W, 'right')); }
      if (m18) { t('LINE 17/18', 1673, 795, 15); w([[1629, 862], [1718, 862]]); t('L/MONO', 1589, 930, 12.5); t('R', 1758, 930, 12.5); }
      combos.forEach(([x, y]) => t('PUSH', x, y - 77, 11.5, '#55534f'));
      dial(L, kn[0], kn[1] - y0, 60, 3.2, W); t('MIN', kn[0] - 50, kn[1] + 69, 11.5); t('MAX', kn[0] + 51, kn[1] + 69, 11.5); t('LEVEL', kn[0], kn[1] + 82, 12.5);
      if (m18) { t('PHONES', (ph[0] + kn[0]) / 2, 971, 15); }
    });
    /* front parts */
    net(f, 'ethernet', ...P(...C.rj), 1, ['#ffd23a', '#4be36a'], q); remote(f, ...P(...C.sw)); hole(f, ...P(...C.ho));
    f.many('midi', at(C.mi.map(x => [x, 498])), b.din5(), SK); f.screws([P(...C.s1), P(...C.s2)], 2.9);
    if (m18) { f.one('usbb', ...P(915, 470), b.usbB(0), SK); f.one('ultranet', ...P(1084, 479), b.rj45(2), SK); }
    else { const u = 1007; f.one('usba', ...P(u, 466), b.usbA(0), SK); f.led('usbled', [P(929, 457)], '#c22a22', 0, 1.5); }
    f.led('powerled', [P(C.pw, 457)], '#ffae2b', 1, 1.5);
    f.many('in', at(combos), b.combo(), SK); { const pin = pl('#a9a7a3'); for (const [x, y] of at(combos)) { const m = b.rbox(10, 7.2, 1.1, 2, pin, .2); f.put(m, x, y - 77, .2); m.traverse(o => o.userData.part = 'in'); f.put(b.box(10.6, 1.1, .9, pin), x, y - 55, .2); } } sc(combos);
    if (trs.length) f.many('line', at(trs), b.trs({ r: 8, r2: 7.2 }), SK);
    if (m18) f.many('line1718', at([[1589, 862], [1758, 862]]), b.trs({ r: 8, r2: 7.2 }), SK);
    if (m12) f.many('aux', at(aux), b.trs({ r: 8, r2: 7.2 }), SK); else { f.many('aux', at(aux), b.xlrM({ up: m18 ? -1 : 1 }), SK); sc(aux); }
    f.many('main', at(mains), b.xlrM({ up: -1 }), SK); sc(mains);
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

}

const V = { all: { n: 'Overview', az: -24, el: 14, d: 14.5, t: [0, .5, 0] }, front: { n: 'Front', az: 0, el: 2, d: 12.5, t: [0, .5, 1.6] }, left: { n: 'Left side', az: -78, el: 6, d: 10, t: [-4, 0, 0] }, power: { n: 'Power side', az: 78, el: 6, d: 10, t: [4, 0, 0] }, rear: { n: 'Rear', az: 180, el: 6, d: 12.5, t: [0, .5, -1.6] } };
const START = { n: 'Pick a part', what: 'Drag to turn the mixer. Tap any socket, switch or knob to read what it does. New to this mixer? Start with the Remote switch, then the inputs, then the control app below.' };
const mk = (id, n, w, h) => ({ id, n, over: { title: 'Midas ' + n, sources: SRC[id], center: [0, .4, 0], floor: -h / 72, dist: 14.5, views: V, intro: w } });
Guide({
  title: 'Midas MR18', maker: 'Midas', example: 'phantom power', manual: MAN, sources: SRC.mr18, dist: 14.5, center: [0, .4, 0], floor: -139.5 / 72,
  views: V, start: START, groups: GROUPS.map(g => ({ zoom: 6, ...g })), controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, unsure: UNSURE, build,
  modelNote: 'Sizes come from the manual. Places are measured from Midas’ square-on photos.',
  models: [
    mk('mr18', 'MR18', 'A digital mixer in a stage box, with 16 microphone inputs. You control it from a tablet, phone or computer. Every part is explained from the manual.', 139.5),
    mk('mr12', 'MR12', 'A digital mixer in a small stage box, with 4 microphone inputs and 8 line inputs. You control it from a tablet, phone or computer. Every part is explained from the manual.', 94.6),
  ],
});
}
