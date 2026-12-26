/* Shared 3D parts of the blue Midas rack units: DL151 to DL155 (2U), DL231, DL251 and DL252 (5U).
   Positions are read from Midas' square-on photos of front and rear, all scaled to the 482.6 mm wide front plate. Scale: 1/42 unit per mm.
   DLRack(k, H, q, o): H = height in mm, q = mm per picture unit, o.D = depth in mm, o.f = correction for the rear photo. */
const DLU = 1 / 42;
function DLRack(k, H, q, o) {
  const U = DLU, b = BehringerParts(k, U), { S, pl, metal, T } = b, scene = k.scene, D = o.D, FZ = D / 2, BASE = '#3f3f3f', BLUE = '#3355c2', CREAM = '#f3eaa6', W = 482.6, BW = 440, SK = { zoom: 4.5 }; b.light();
  /* body, lid with seam, and the blue front plate with four slots */
  k.put(scene, b.rbox(BW, H - 1.6, D - 3.2, .8, pl(BASE), .4), 0, 0, -FZ * U); k.put(scene, b.box(BW + .6, 1.3, D - 8, pl('#383838')), 0, (H / 2 - .7) * U, -3 * U);
  const sl = o.slots, holes = [-1, 1].flatMap(s => sl.map(y => b.slot(s * 232.8, H / 2 - y, 10.4, 7.2))), r = 3, w2 = W / 2, h2 = H / 2;
  k.put(scene, b.extrude(b.shape([[-w2 + r, -h2], [w2 - r, -h2], [w2, -h2 + r], [w2, h2 - r], [w2 - r, h2], [-w2 + r, h2], [-w2, h2 - r], [-w2, -h2 + r]], holes), 3.2, pl(BLUE), .3), 0, 0, (FZ - 3.2) * U);
  /* support brackets at the back of both sides */
  const bh = o.bracket[1] - o.bracket[0], by = H / 2 - (o.bracket[0] + o.bracket[1]) / 2;
  for (const s of [-1, 1]) { k.put(scene, b.box(2, bh, o.bracket[2], pl('#262626')), s * (BW / 2 + 1.2) * U, by * U, (-FZ + o.bracket[2] / 2 + 2) * U); k.put(scene, b.box(14, bh, 2, pl('#262626')), s * (BW / 2 + 8) * U, by * U, (-FZ + 3) * U); const sp = b.panel(null, s > 0 ? 'rear' : 'front', D, H, 1, s * (BW / 2 + 2.3), 0, 0), X = a => s > 0 ? a : D - a; sp.screws([[X(D - 12), H / 2 - by - bh / 2 + 8], [X(D - 12), H / 2 - by + bh / 2 - 8]], 3.6, '#b9b9b6'); }
  const top = b.panel(null, 'top', W, D, 1, 0, H / 2 + .1, 0); top.screws([28, 135, 241, 348, 454].flatMap(x => [[x, 14], [x, D - 12]]), 2.6);
  const f = b.panel(null, 'left', W, H, q, 0, 0, FZ), cap = b.panel(null, 'left', W, H, q, 0, 0, FZ + 3.1), rr = b.panel(null, 'right', W, H, q, 0, 0, -FZ), cx = W / 2 / q, cy = H / 2 / q;
  const R = ([x, y]) => [(x - cx) * o.f + cx, (y - o.y0 - cy) * o.f + cy], RL = a => a.map(R);
  const turn = (ls, n) => { if (n) ls.forEach(l => l.geo.rotateZ(n * Math.PI / 2)); return ls; }, silver = { latchC: '#d8d8d4' };
  const g = {
    k, b, f, cap, rr, R, RL, turn, SK, BLUE, CREAM, BASE, q,
    front(draw) { f.print(62, 0, 2 * cx - 62, 2 * cy, BLUE, (c, L) => { L.W = CREAM; draw(L, c); }); },
    /* one field of lights and its frame: x0, x1, y0, y1 and title */
    field: (L, x0, x1, y0, y1, t, z = 7) => { L.line(x0, y0, x1, y1, 5, 1.2); L.t(t, (x0 + x1) / 2, y0 + (y1 - y0) * .16, z); },
    dots: (id, xy, c, on) => f.led(id, xy, on ? c : '#3a3420', on ? 1 : 0, 1.5),
    lcd(x, y, w, h, first) { const G = new T.Group(); G.add(b.rbox(w * q + 3, h * q + 3, 1, .8, pl('#0c0c10'), .2)); f.put(G, x, y); const sc = k.screen(w * q * U, h * q * U, 1000, (c, a, e, s) => dlLcd(c, a, e, s.l || first(), s.fl)); f.put(sc, x, y, 1.15); sc.userData.part = 'display'; k.part('display', G, { zoom: 5 }); },
    keys(xs, ys, w) { [['menu', xs[0], ys[0], 'MENU'], ['up', xs[1], ys[0], '↑'], ['select', xs[0], ys[1], 'SELECT'], ['down', xs[1], ys[1], '↓']].forEach(([id, x, y, t]) => { f.one(id, x, y, b.key(w * q, w * q, '#c9c9cc', 3), { zoom: 5 }); const m = cap.print(x - w * .4, y - w * .4, x + w * .4, y + w * .4, '#c9c9cc', (c, L) => { L.area(x - w * .39, y - w * .39, x + w * .39, y + w * .39, '#e4e4e6', w * .38); L.t(t, x, y + (t.length > 1 ? 0 : 1), t.length > 1 ? w * (t.length > 4 ? .155 : .2) : w * .6, '#26262c'); }, 24); m.userData.part = id; m.userData.ink = 1; }); },
    round(id, x, y, r) { f.one(id, x, y, [S(b.ring(r + .8, r, .8, pl('#15151a'))), S(b.cyl(r, 2.2, pl('#77777b')))], { zoom: 5 }); },
    rear(draw) { const h = (W - BW) / 2 / q + 2; rr.print(h, 0, 2 * cx - h, 2 * cy, BASE, (c, L) => { L.W = '#ececea'; const t = L.t, sc = o.f; const M = { t: (a, x, y, z, al) => { const p = R([x, y]); t(a, p[0], p[1], z * sc, L.W, al); }, slot: (x, y, w, h) => { const p = R([x, y]); w *= sc; h *= sc; L.area(p[0] - w / 2, p[1] - h / 2, p[0] + w / 2, p[1] + h / 2, '#070707', Math.min(w, h) / 2); }, wire: pts => L.wire(RL(pts), 1.3), L }; draw(M); }); },
    /* n quarter turns: 0 = release tab on top, 1 = tab on the left */
    inXlr: (id, pts, n = 0) => rr.many(id, RL(pts), turn(b.xlrF(silver), n), SK), outXlr: (id, pts, n = 0) => rr.many(id, RL(pts), turn(b.xlrM(), n), SK),
    ether: (id, pts, n = 0) => { rr.many(id, RL(pts), turn(b.ether(), n), SK); rr.many(null, RL(pts), turn([S(b.rbox(9.6, 5.4, 1.2, 1.8, metal('#d8d8d4', .4), .3), 2.2, 0, 13)], n)); },
    led: (id, pts, c, on, r = 1.1) => rr.led(id, RL(pts), c, on, r), screws: (pts, r = 2.9, c = '#c4c4c1') => rr.screws(RL(pts), r, c),
    dsub: (x, y, n, c) => { rr.one('diag', ...R([x, y]), turn([S(b.rbox(31, 12.4, .8, 1, metal('#c6c6c3', .4), .2)), S(b.shapeMesh([[-9.2, 4.6], [9.2, 4.6], [7.8, -4.6], [-7.8, -4.6]], 5, metal('#d0d0cc', .35)), .8), S(b.shapeMesh([[-8.3, 3.8], [8.3, 3.8], [7, -3.8], [-7, -3.8]], .2, pl(c)), 5.8), { ...S({ geometry: b.join([...[-5.4, -2.7, 0, 2.7, 5.4].map(i => b.cyl(.6, .1, pl('#000')).geometry.translate(i * U, 1.6 * U, 0)), ...[-4, -1.3, 1.3, 4].map(i => b.cyl(.6, .1, pl('#000')).geometry.translate(i * U, -1.6 * U, 0))]), material: pl('#050505') }, 6.05), flat: 1 }, S(b.cyl(2.6, 4.6, metal('#d0d0cc', .3)), .4, -12.9), S(b.cyl(2.6, 4.6, metal('#d0d0cc', .3)), .4, 12.9)], n), SK); },
    midi: pts => rr.many('midi', RL(pts), turn(b.din5(), 1).map((l, i) => i == 0 ? { ...l, mat: pl('#2a2a2a') } : l), SK),
    mute(x, y) { const p = R([x, y]); rr.one('mute', ...p, [S(b.frame(12.4, 12.4, 1.2, 1, .8, pl('#0c0c0c'))), S(b.rbox(10.4, 10.4, 3, .8, pl('#96211b'), .4))], { ...SK, press: 1 }); const c = b.panel(null, 'right', W, H, q, 0, 0, -FZ - 3.15), m = c.print(p[0] - 13, p[1] - 8, p[0] + 13, p[1] + 8, '#96211b', (g, L) => L.t('MUTE', p[0], p[1], 7, '#fff'), 24); m.userData.part = 'mute'; m.userData.ink = 1; },
    /* the two red mains switches behind their guard bar, and the two locking mains sockets (5U units) */
    mains(xs, ys, yi) {
      const p = xs.map(x => R([x, ys])), i = xs.map(x => R([x, yi])), mx = (p[0][0] + p[1][0]) / 2, half = (p[1][0] - p[0][0]) / 2 * q + 19;
      rr.many('switches', p, [S(b.rbox(24, 32, .8, 1, pl('#101010'), .2)), { ...S(b.rbox(20.5, 28.5, 5, 1.4, new T.MeshPhongMaterial({ color: b.lin('#ff1c1c'), emissive: b.lin('#a30808'), specular: '#331111' }), .8), .6), flat: 1 }], SK);
      const c = b.panel(null, 'right', W, H, q, 0, 0, -FZ - 5.75); p.forEach(([x, y]) => { const w = 20, m = c.print(x - w, y - w * 1.4, x + w, y + w * 1.4, '#ff2020', (g, L) => { L.g.strokeStyle = '#fff'; L.g.lineWidth = 3 * L.s; L.g.beginPath(); L.g.arc(L.X(x), L.Y(y - 14), 8 * L.s, 0, 7); L.g.stroke(); L.wire([[x, y + 9], [x, y + 25]], 3, '#fff'); }, 9, 1.6); m.userData.part = 'switches'; m.userData.ink = 1; });
      for (const s of [-1, 1]) { rr.put(b.box(2, 34, 15, pl('#1b1b1b')), mx + s * half / q, p[0][1], 7.5); rr.put(b.box(11, 34, 1.6, pl('#1b1b1b')), mx + s * (half + 5.5) / q, p[0][1], .8); rr.screws([[mx + s * (half + 6.5) / q, p[0][1]]], 3, '#c4c4c1'); }
      const bar = b.cyl(1.9, half * 2 + 6, metal('#c9c9c6', .25)); bar.geometry.center(); bar.geometry.rotateY(Math.PI / 2); rr.put(bar, mx, p[0][1], 12.5);
      i.forEach((a, n) => rr.one('mains', ...a, [S(b.rbox(23.5, 31, 5, 4, pl('#3d56a6'), .8)), S(b.shapeMesh((n ? [[-8, 6], [-4, 11], [8, 11], [8, -11], [-4, -11], [-8, -6]] : [[8, 6], [4, 11], [-8, 11], [-8, -11], [4, -11], [8, -6]]), .3, pl('#050505')), 5), ...[[n ? 4 : -4, 7], [0, 0], [n ? 4 : -4, -7]].map(([x, y]) => ({ ...S(b.box(4, 1, 1.4, pl('#e4e4e2')), 5.2, x, y), flat: 1 }))], SK));
    },
  };
  return g;
}
/* The 2 x 16 character display. l = two lines, fl = the second line is flashing. Used by the 3D model and by menu.html. */
function dlLcd(c, W, H, l, fl) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#0b0b12'; c.fillRect(0, 0, W, H); c.fillStyle = '#2b479c'; c.fillRect(W * .025, H * .1, W * .95, H * .8);
  const cw = W * .92 / 16, ch = H * .34; c.textAlign = 'center'; c.textBaseline = 'middle';
  [0, 1].forEach(r => { for (let i = 0; i < 16; i++) { const x = W * .04 + cw * (i + .5), y = H * (.32 + r * .36); c.fillStyle = 'rgba(0,0,0,.07)'; c.fillRect(x - cw * .44, y - ch * .48, cw * .88, ch * .96); const a = (l[r] || '')[i]; if (a && a != ' ') { c.fillStyle = fl && r ? '#a9bdf0' : '#e9f0ff'; c.font = `600 ${ch * .98}px "DejaVu Sans Mono","Courier New",monospace`; c.fillText(a, x, y + ch * .04, cw * .92); } } });
  if (fl) { c.strokeStyle = '#a9bdf0'; c.lineWidth = W * .004; c.setLineDash([W * .012, W * .01]); c.strokeRect(W * .036, H * .515, cw * Math.max(1, (l[1] || '').length) + W * .01, ch * 1.0); c.setLineDash([]); }
}
