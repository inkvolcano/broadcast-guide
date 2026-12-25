/* 3D models of the Autoscript EPIC-IP, EVO-IP and EVO-IPS prompter monitors. Millimetres, 1 mm = .022 units; x = right for the presenter-side view, y = up, front (towards the presenter) = +z, y 0 = top of the prompt monitor.
   Sizes and display areas from pages 40 to 43. Places from the angled and rear drawings on page 4, which fit the 17 inch size, the talent monitor also from page 10, the underside from page 11, the key strip from page 16, finish from the cover photo.
   w d = prompt monitor, sw sd = its display; t = talent monitor: w h thickness, display w h */
const EPIC = {
  epic15: { w: 400, d: 317, sw: 304, sd: 228, t: [400, 285, 19, 344, 194] }, epic17: { w: 440, d: 360, sw: 338, sd: 270, t: [440, 310, 19, 382, 215] }, epic19: { w: 468, d: 399, sw: 376, sd: 301, t: [468, 327, 19, 409, 230] }, epic19xl: { w: 467, d: 399, sw: 376, sd: 301, t: [596, 397, 22, 531, 299] },
  evo15: { w: 400, d: 317, sw: 304, sd: 228 }, evo17: { w: 440, d: 360, sw: 338, sd: 270 }, evo19: { w: 468, d: 399, sw: 376, sd: 301 }, ips15: { w: 400, d: 317, sw: 304, sd: 228, s: 1 }, ips19: { w: 467, d: 399, sw: 376, sd: 301, s: 1 }
};
function EPICIP(k, id) {
  const T = k.T, s = .022, P = HDParts(k, s), Q = IPParts(k, P), { cy, rg, bx, rb, put, pl, HOLE } = P, M = EPIC[id] || EPIC.epic17, { w, d } = M, all = new T.Group; k.scene.add(all); all.position.y = (M.t ? 160 : 20) * s;
  const BLK = P.dark('#17191b', .55), LOW = P.dark('#141618', .6), GLASS = new T.MeshPhysicalMaterial({ color: '#07090b', roughness: .16, metalness: 0, clearcoat: .6, clearcoatRoughness: .1 }), INK = '#aeb3b6', W = P.ink(INK);
  const lay = (y, z) => { const g = new T.Group; g.position.set(0, y * s, z * s); g.rotation.x = -Math.PI / 2; all.add(g); return g; }; /* x right, y to the back, z up */
  const screw = (r = 2.6) => { const g = P.torx(r); return g; }, sock = r => { const g = new T.Group; g.add(rg(r, r * .55, .7, P.PLB)); g.add(cy(r * .55, .3, HOLE)); return g; };

  /* tray: plate with a raised edge; front corners rounded */
  const R = 26, out = [[w / 2, d / 2], [-w / 2, d / 2], ...Q.arc(-w / 2 + R, -d / 2 + R, R, 180, 270, 12), ...Q.arc(w / 2 - R, -d / 2 + R, R, 270, 360, 12)], top = lay(-20.6, 0);
  const sq = (a, b, x = 0, y = 0) => [[x + a / 2, y + b / 2], [x + a / 2, y - b / 2], [x - a / 2, y - b / 2], [x - a / 2, y + b / 2]], back = 42 + (d - 360) * .13, sy = d / 2 - back - M.sd / 2;
  put(top, P.holed(P.shape(out), [sq(M.sw, M.sd, 0, sy)], 20.6, BLK, .9), 0, 0, 0);
  put(top, rb(M.sw + 6, M.sd + 6, 16, .5, BLK), 0, sy, .15);
  { const g = rb(M.sw + 2, M.sd + 2, 1, .5, GLASS), scr = new T.Group; scr.add(g); put(top, scr, 0, sy, 18.4); k.part('screen', scr, { zoom: 14, at: [M.sw * .28 * s, M.sd * .22 * s, 1.2 * s] }); }

  /* body under the tray, 45 mm in from the sides and up to 50 mm from the front */
  const bw = w - 90, bd = d - 51, bz = -d / 2 + bd / 2 + .5, body = lay(-41, bz); put(body, rb(bw, bd, 21, 2, LOW, .8), 0, 0, 0);
  { const slot = new T.BoxGeometry(11 * s, .5 * s, 2 * s), spots = [], n = Math.floor((bd - 40) / 34); for (const a of [-1, 1]) for (let i = 0; i < n; i++) for (const q of [-1, 0]) { const z = -d / 2 + 34 + i * 34 + q * 14; for (let j = 0; j < 3; j++) spots.push([a * (w / 2 - 12 - j * 7), -20.75, z + 7, 0]); for (let j = 0; j < 2; j++) spots.push([a * (bw / 2 + .05), -27 - j * 6, z + 7, 1]); }
    const m = new T.InstancedMesh(slot, HOLE, spots.length), o = new T.Object3D; spots.forEach(([x, y, z, v], i) => { o.position.set(x * s, y * s, z * s); o.rotation.set(0, Math.PI / 2, 0); if (v) o.rotation.set(Math.PI / 2, 0, Math.PI / 2); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); const g = new T.Group; g.add(m); all.add(g); k.part('vents', g, { zoom: 12, n: [0, -1, 0], at: [(w / 2 - 19) * s, -21 * s, 0] }); }

  /* the three holes in each side */
  for (const f of ['front', 'rear']) { const g = k.face(all, f, (f == 'front' ? -w / 2 : w / 2) * s, 0, 0); for (const z of [24, 146, 281]) put(g, sock(3), (f == 'front' ? 1 : -1) * (-d / 2 + z * d / 360), -11, 0); }

  /* key strip */
  if (!M.s) { const y = -d / 2 + 18.4, g = new T.Group, L = P.ink('#e8eaeb'), sym = [], line = (p, x) => { for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o = bx(l + .45, .45, .05, L); o.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); put(x, P.flat(o), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, .1); } };
    put(top, rb(107, 17, .7, 8.4, P.dark('#050606', .35)), 0, y, 20.6); put(top, g, 0, y, 21.3);
    const tri = a => [90, 210, 330].map(t => (t + a) * Math.PI / 180).map(t => [Math.cos(t) * 3.4, Math.sin(t) * 3.4]);
    ['toggle', 'up', 'down', 'enter', 'left', 'right'].forEach((n, i) => { const c = new T.Group, x = (i - 2.5) * 16.4; put(c, rb(13, 12, .25, 3, P.dark('#08090a', .4)), 0, 0, 0); const q = new T.Group; put(c, q, 0, 0, .2); if (n == 'toggle') { line(sq(7.4, 5.8), q); line(sq(4.8, 3.4), q); } else if (n == 'enter') put(q, P.text('ENTER', 2.7, { color: '#e8eaeb', w: 700 }), 0, 0, .1); else line(tri({ up: 0, left: 90, down: 180, right: 270 }[n]), q); put(g, c, x, 0, 0); k.part(n, c, { zoom: 7 }); k.screens.push(S => { c.position.z = (S.key == n ? -.2 : 0) * s; L.color.copy(P.C('#e8eaeb')); }); }); }

  /* rear: x from the middle and depth from the top, drawn for the 17 inch size; the group keeps its distance to the right end of the body */
  const r = k.face(all, 'right', 0, 0, -d / 2 * s), sh = bw / 2 - 175, at = (o, x, h, z = .6) => put(r, o, x + sh, -h, z), part = (id, o, x, h) => { at(o, x, h); k.part(id, o, { zoom: 7 }); }, tx = (t, x, h, q = 2.2) => at(P.text(t, q, { color: INK, w: 600 }), x, h, .66), ln = (a, b, x, h) => at(P.flat(bx(a, b, .05, W)), x, h, .64);
  for (const x of [-190, 190]) put(r, screw(2.6), x * w / 440, -8.5, .1); for (const [x, h] of [[-31, 8.5], [19, 8.5], [-31, 32.7], [19, 32.7]]) put(r, sock(2.8), x, -h, .2);
  put(r, rb(bw - 1, 20, .6, 1, LOW), 0, -30.6, 0);
  { const g = P.xlr('m4'); g.scale.setScalar(.85); part('power', g, 90, 23.6); }
  for (const [x, h] of [[90, 9.2]]) { ln(12.6, .9, x, h); for (const i of [-1, 0, 1]) ln(3.5, .9, x + i * 4.5, h + 1.4); tx('12-16.8V', x, h - 2.4, 2.2); }
  const jack = (id, x, h) => { const g = P.bnc(12); g.scale.setScalar(.8); part(id, g, x, h); };
  const rj = (x, h, a, b, up) => { const g = new T.Group; g.add(rb(a, b, .3, .3, HOLE)); const j = P.rj45(up); j.scale.set(a / 18.6 * .97, b / 12 * .97, 1); g.add(j); return g; };
  if (!M.s) { jack('sdip', 111, 13.9); jack('sdit', 126.7, 13.9); jack('cvbsp', 111, 28.7); jack('cvbst', 126.7, 29); jack('ltc', 141.8, 29);
    part('tally', rj(0, 0, 12.4, 11.8, 0), 145.6, 12.7); tx('SDI', 118.9, 7.6); tx('CVBS', 118.6, 36.9); tx('LTC', 135.5, 36.9); tx('TALLY', 146, 20.5); tx('P', 104.8, 21.5); tx('T', 132.7, 21.5); ln(3.6, .3, 118.9, 10.4); ln(.3, 1.4, 118.9, 9.7); ln(3.6, .3, 118.9, 32.3); ln(.3, 1.9, 118.9, 33.4); }
  { const g = new T.Group; g.add(rg(3.5, 2.3, 1.6, P.PLB)); g.add(cy(2.2, 2.4, P.dark('#2a2d30', .4))); part('switch', g, 163, 13.4); const c = rg(2.2, 1.75, .05, W); at(P.flat(c), 158.4, 8, .64); ln(1.1, 1, 158.4, 5.9); at(P.flat(bx(1.1, 1.2, .06, LOW)), 158.4, 6, .63); ln(.45, 2.6, 158.4, 6.4); }
  part('lan', rj(0, 0, 14.5, 11.8, 1), 159.4, 28.4); for (const [x, h] of [[159.2, 17.6], [156.9, 20.2], [161.5, 20.2]]) { ln(2, .3, x, h - .7); ln(2, .3, x, h + .7); ln(.3, 1.6, x - .9, h); ln(.3, 1.6, x + .9, h); } ln(5.6, .3, 159.2, 18.9);

  /* talent monitor on its hinge */
  if (M.t) { const [a, h, t, vw, vh] = M.t, g = new T.Group; g.position.set(0, -16 * s, (d / 2 + 24 - t) * s); all.add(g); const cx = 0, o = [...Q.arc(a / 2 - 14, -14, 14, 0, 90, 8), ...Q.arc(-a / 2 + 14, -14, 14, 90, 180, 8), ...Q.arc(-a / 2 + 14, -h + 14, 14, 180, 270, 8), ...Q.arc(a / 2 - 14, -h + 14, 14, 270, 360, 8)], ty = -h + 16 + vh / 2;
    put(g, P.holed(P.shape(o), [sq(vw, vh, cx, ty)], t, BLK, .8), 0, 0, 0); put(g, rb(vw + 6, vh + 6, t - 4, .5, BLK), 0, ty, .15); const v = new T.Group; v.add(rb(vw + 2, vh + 2, 1, .5, GLASS)); put(g, v, 0, ty, t - 2.2); k.part('talent', v, { zoom: 15, at: [vw * .28 * s, -vh * .2 * s, 1.2 * s] });
    const pw = 337 / 440 * a, cover = new T.Group; put(cover, pl([[-pw / 2, 0], [pw / 2, 0], ...Q.arc(pw / 2 - 5, -52, 5, 360, 270, 6), ...Q.arc(-pw / 2 + 5, -52, 5, 270, 180, 6)], .8, P.dark('#1b1d20', .5)), 0, 0, 0); put(g, cover, 0, .1, t + .1); k.part('blank', cover, { zoom: 10 });
    const tp = new T.Group; tp.rotation.x = -Math.PI / 2; g.add(tp); put(tp, rb(pw + 22, t * .7, .8, .5, P.dark('#1b1d20', .5)), 0, -t * .6, .1); for (const x of [-1, 1]) put(tp, screw(2.2), x * (pw / 2 + 6), -t * .6, .9);
    for (const q of ['front', 'rear']) { const f = k.face(g, q, (q == 'front' ? -a / 2 : a / 2) * s, 0, t / 2 * s); for (const y of [44, 82, 206, 262]) put(f, sock(2.4), 0, -y * h / 310, 0); }
    for (const x of [-1, 1]) for (const y of [-26, -h + 26]) put(g, rb(4.6, 18, .5, 2.3, P.dark('#3a3f44', .25)), x * (a / 2 - 13), y, t + .1);
    /* hinge: round ends on the talent monitor, a bar under the prompt monitor between them */
    const hg = new T.Group, rod = (r, l, x) => { const m = cy(r, l, BLK, { seg: 32 }); m.rotation.y = Math.PI / 2; m.position.set((x - l / 2) * s, -10 * s, -7 * s); hg.add(m); }, e = Math.min(a, w) * .125; for (const x of [-1, 1]) rod(10, e, x * (Math.min(a, w) / 2 - e / 2)); rod(6, Math.min(a, w) - 2 * e, 0); put(hg, bx(Math.min(a, w) - 2 * e - 20, 9, 14, BLK), 0, -9.5, -21); for (const x of [-.55, 0, .55]) { const m = screw(2.4); put(hg, m, x * (w / 2 - e - 20), -9.5, -7); } g.add(hg); k.part('hinge', hg, { zoom: 10, n: [0, -.3, -1], at: [(-Math.min(a, w) / 2 + e / 2) * s, -14 * s, -16 * s] }); }
  P.backlight(k.scene); P.finish(all);
}
