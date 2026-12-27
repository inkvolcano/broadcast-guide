/* 3D models of the CueScript EMC 15 and EMC 17 prompter monitors. Millimetres, 1 mm = .022 units. Uses csmOutline of ../cuescript-csm/model.js.
   Width, height and picture area: manual pages 3 and 4. The rest is measured in the two side photos on pages 5 and 7, with the 25 mm between the screws of the VGA socket as ruler,
   and in the cover photo. The side photos fit the 17 inch. They show a housing about 46 mm deep, where the manual gives 68 mm (the size of the CSM).
   q = distance from the straight rear edge, y = down from the screen side. No photo shows the rear or the bottom of the box. */
const EMC = {
  15: { w: 360, h: 295, sw: 304.1, sh: 228.1, sag: 20, bh: 143, sb: 27.2, d: -25, fs: [37, 135, 222], nx: 107 },
  17: { w: 396, h: 341, sw: 337.9, sh: 270.3, sag: 22, bh: 154, sb: 28.5, d: 0, fs: [37, 155, 257], nx: 118 } };
const EMCK = { rot: 198, up: 178.5, down: 163.7, left: 148.9, right: 134.1, menu: 119.1, led: 104.3, power: 84.2 };
function EMCMON(k, size) {
  const T = k.T, s = .022, P = HDParts(k, s), { cy, rg, bx, rb, put, pl, HOLE } = P, M = EMC[size], { w, h, sag, bh } = M, F = 24, H = 46, all = new T.Group; k.scene.add(all); all.position.y = H / 2 * s;
  const BODY = P.dark('#282a2c', .55), LOW = P.dark('#2b2d30', .6), INK = '#e9ebea', W = P.ink(INK), zc = q => q - h / 2, GLASS = new T.MeshPhysicalMaterial({ color: '#0b0d0f', roughness: .22, metalness: 0, clearcoat: .5, clearcoatRoughness: .15 });
  const O = csmOutline(w, h, sag), mir = p => p.map(([x, y]) => [x, -y]).reverse(), lay = y => { const g = new T.Group; g.rotation.x = -Math.PI / 2; g.position.y = y * s; all.add(g); return g; };
  const screw = (r = 2.6) => { const g = new T.Group; g.add(rg(r + .5, r, .12, HOLE)); g.add(cy(r, .35, P.dark('#33383b', .4))); for (const a of [0, 1]) put(g, a ? bx(.6, r * 1.25, .1, HOLE) : bx(r * 1.25, .6, .1, HOLE), 0, 0, .36); return g; };
  const sq = zc(M.sb + M.sh / 2);
  put(lay(-2.6), P.holed(P.shape(mir(O.P)), [P.rr(M.sw + 2, M.sh + 2, .8, 0, -sq).reverse()], 2.6, BODY, .8)); put(lay(-F), pl(mir(O.P), F - 2.5, BODY, .5));
  { const g = new T.Group; g.add(rb(M.sw + 1.6, M.sh + 1.6, .5, .3, GLASS)); put(lay(-2.5), g, 0, -sq, 0); k.part('screen', g, { zoom: 14, at: [-M.sw * .25 * s, M.sh * .1 * s, .6 * s] }); }
  { const R = O.R, c0 = O.cy; for (const e of [-1, 1]) { const x = e * M.nx, a = Math.asin(x / R), f = k.face(all, 'left', x * s, 0, (c0 + Math.cos(a) * R) * s); f.rotation.y += a; put(f, P.text('CueScript', 10, { color: INK, w: 600 }), 0, -11.5, .1); } }

  /* box with a slanted rear end and a slanted front, and the recess with the sockets */
  const RD = 7, a0 = 38.5, a1 = 205.5 + M.d * .4, zb = 219 + M.d * .6, zt = zb + 35, pr = (l, r) => [[l === 0 ? 1 : l, F - .5], [l === 0 ? 5 : l, H], [r ? r : zb, H], [r ? r : zt, F - .5]];
  const xf = k.face(all, 'rear', 0, 0, 0), lf0 = k.face(all, 'front', -(bh - RD) * s, 0, 0), ps = (p, e) => { const o = p.map(([q, y]) => [e * zc(q), -y]); return T.ShapeUtils.area(o.map(v => new T.Vector2(...v))) < 0 ? o.reverse() : o; };
  put(xf, pl(ps(pr(0), -1), 2 * bh - RD, LOW, .3), 0, 0, -(bh - RD)); put(lf0, pl(ps(pr(0, a0), 1), RD, LOW, .05)); put(lf0, pl(ps(pr(a1), 1), RD, LOW, .05)); put(lf0, bx(a1 - a0, 1.4, RD - .3, LOW), zc((a0 + a1) / 2), -(H - .7), 0);
  put(lf0, bx(a1 - a0 - .8, H - F - 2, .12, P.dark('#202326', .55)), zc((a0 + a1) / 2), -(F + H) / 2 + .7, 0);
  for (const q of [a0 + .2, a1 - .2]) put(lf0, bx(.5, H - F - .4, RD - .4, P.dark('#1c1f22', .9)), zc(q), -(F + H) / 2, .1);
  /* air slots in the bottom of the frame: a row beside the box and groups near the curved edge */
  for (const e of [1, -1]) { for (let q = 50; q < zb - 10; q += 6) put(all, bx(4.5, .12, 2, HOLE), e * (bh + 7), -F - .03, zc(q)); for (let i = 0; i < 6; i++) put(all, bx(2, .12, 34, HOLE), e * (bh - 6 - i * 6), -F - .03, zc(Math.min(zt + 23, h - sag - 24))); }

  const fl = k.face(all, 'front', -w / 2 * s, 0, 0), fr = k.face(all, 'rear', w / 2 * s, 0, 0);
  for (const q of M.fs) { put(fl, screw(), zc(q), -18); put(fr, screw(), -zc(q), -18.2); }
  const sl = k.face(all, 'front', -bh * s, 0, 0), sr = k.face(all, 'rear', bh * s, 0, 0); for (const y of [29, 41]) { put(sl, screw(2.2), zc(9 + (y - 29) * .2), -y); put(sr, screw(2.2), -zc(9 + (y - 29) * .2), -y); }

  /* sockets, in the recess */
  const part = (id, g, q, y, z = 5) => { put(lf0, g, zc(q), -y, .12); k.part(id, g, { zoom: z }); }, DX = M.d * .2, ds = (a, b, q, r) => [[-a / 2 + r, b / 2], [a / 2 - r, b / 2], [a / 2, b / 2 - r], [a / 2 - q, -b / 2 + r], [a / 2 - q - r, -b / 2], [-a / 2 + q + r, -b / 2], [-a / 2 + q, -b / 2 + r], [-a / 2, b / 2 - r]], hex = (g, x) => { put(g, cy(2.8, 4.6, P.NI, { seg: 6 }), x, 0, 0); put(g, cy(1.3, .1, HOLE), x, 0, 4.6); };
  { const g = new T.Group; g.add(P.holed(P.shape(P.rr(15, 7.6, .8)), [P.rr(12.6, 5.2, .4).reverse()], .9, P.CHR, .15)); g.add(bx(12.8, 5.4, .1, HOLE)); put(g, rb(10.6, 2, .5, .2, P.dark('#e4e4df', .5)), 0, 1.1, .1); part('usb', g, 51.7 + DX, 35.5, 4); }
  { const g = new T.Group; g.add(P.holed(P.shape(P.rr(9, 10.6, 1)), [Array.from({ length: 32 }, (_, i) => [Math.cos(-i * Math.PI / 16) * 3.4, Math.sin(-i * Math.PI / 16) * 3.4 - .6])], 1.4, P.dark('#141618', .45), .2)); put(g, cy(3.4, .12, HOLE), 0, -.6, .1); put(g, cy(1.2, 1.1, P.NI), 0, -.6, .1); part('dcin', g, 69.5 + DX, 34.6, 4); }
  part('cv', P.bnc(13), 96.5 + DX, 35.4, 4.5);
  { const g = new T.Group; g.add(rb(12.4, 13, .9, .8, P.dark('#141618', .45), .2)); put(g, rg(5.4, 4.6, .5, P.dark('#2f3337', .35)), 0, 0, .9); put(g, cy(4.6, .1, HOLE), 0, 0, .9); for (const [x, y] of [[-2.5, -.9], [2.5, -.9], [-1.5, 1.5], [1.5, 1.5]]) put(g, cy(.55, .1, P.GOLD), x, y, 1.02); put(g, bx(2.6, 1, .1, P.dark('#34383c', .5)), 0, -2.8, 1.02); part('din', g, 113.8 + DX, 35, 4); }
  { const g = new T.Group; g.add(P.holed(P.shape(ds(18.4, 10.2, 1.6, 2)), [ds(16.4, 8.4, 1.3, 1.5).reverse()], 5, P.CHR, .3)); g.add(pl(ds(16.6, 8.6, 1.3, 1.5), 4.4, k.mat('#1b63b0', { roughness: .5 }))); [[1.95, 0], [0, -1.1], [-1.95, 0]].forEach(([y, o]) => { for (let i = 0; i < 5; i++) put(g, cy(.6, .1, HOLE, { seg: 16 }), (i - 2) * 2.2 + o, y, 4.42); }); hex(g, -12.5); hex(g, 12.5); part('vga', g, 137.3 + DX, 34.4); }
  { const g = new T.Group, WH = P.dark('#e6e3da', .5); g.add(P.holed(P.shape(ds(25, 9.6, 1.2, 1.4)), [ds(23, 7.8, 1, 1).reverse()], 5, P.CHR, .3)); g.add(pl(ds(23.2, 8, 1, 1), 4.4, WH)); for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) put(g, bx(1.1, 1.1, .1, HOLE), -3.2 + i * 1.9, (1 - r) * 1.95, 4.4); put(g, bx(5, .5, .1, HOLE), -8, 0, 4.4); put(g, bx(.5, 4.6, .1, HOLE), -8, 0, 4.4); for (const x of [-1, 1]) for (const y of [-1, 1]) put(g, bx(.9, .9, .1, HOLE), -8 + x * 1.5, y * 1.5, 4.4); hex(g, -16.4); hex(g, 16.4); part('dvi', g, 179 + DX, 33.6); }

  /* buttons on the edge of the frame. Local x = towards the straight edge */
  const X = q => -zc(q + M.d), tr = (t, q, y = 11.6, hh = 3.6) => { const o = P.text(t, hh, { color: INK, w: 600 }); o.rotation.z = -Math.PI / 2; put(fr, o, X(q), -y, .12); }, LED = {};
  for (const id of ['rot', 'up', 'down', 'left', 'right', 'menu', 'power']) { const g = new T.Group, m = new T.MeshPhysicalMaterial({ color: '#c9cdc6', roughness: .25, metalness: .1, clearcoat: .7 }), c = cy(2.2, 1.7, m, { top: 1.7, seg: 28 }); g.add(rg(3.1, 2.1, .9, P.NI)); g.add(c); put(fr, g, X(EMCK[id]), -12); k.part(id, g, { zoom: 4 }); LED[id] = [c, m]; }
  const vm = P.dark('#dfe3de', .4), vg = new T.Group; vg.add(cy(1.6, .4, vm)); put(fr, vg, X(EMCK.led), -11.7); k.part('valid', vg, { zoom: 4 });
  k.screens.push(S => { for (const id in LED) { const [c, m] = LED[id]; c.position.z = (S.key == id ? -.7 : 0) * s; const lit = S.on !== false && S.hot; m.color.copy(P.C(lit ? '#ffffff' : '#c9cdc6')); m.emissive.copy(P.C(lit ? '#dfe8ff' : '#000')); m.emissiveIntensity = lit ? .7 : 0; } });
  const ar = (q, a) => { const g = new T.Group; g.add(P.flat(pl([[-.6, -1.7], [.6, -1.7], [.6, 0], [1.6, 0], [0, 1.8], [-1.6, 0], [-.6, 0]], .05, W))); g.rotation.z = a; put(fr, g, X(q), -11.6, .06); };
  ar(171.2, 0); ar(156.4, Math.PI); ar(141.6, Math.PI / 2); ar(126.6, -Math.PI / 2); tr('Rotate', 190.6, 11); tr('Menu', 111.4, 12); tr('Video', 98.9, 12.4); tr('Valid', 94, 10.8);
  { const g = new T.Group, n = 20; for (let i = 0; i < n; i++) { const a = (125 + i * 290 / (n - 1)) * Math.PI / 180, o = P.flat(bx(.6, .62, .05, W)); o.rotation.z = a; put(g, o, Math.cos(a) * 2.4, Math.sin(a) * 2.4); } put(g, P.flat(bx(.6, 2.6, .05, W)), 0, 1.7); g.rotation.z = 0; put(fr, g, X(76.6), -11.8, .06); }
  P.backlight(k.scene); P.finish(all);
}
