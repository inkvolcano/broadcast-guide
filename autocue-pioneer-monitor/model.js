/* 3D models of the Autocue Pioneer prompter monitors, 12, 17 and 19 inch. Millimetres, 1 mm = .022 units.
   Sizes: Specifications and Technical Specifications in the manual. Places of buttons, sockets, screws, vents and box: measured in the maker's product photos
   P7008-0950, -0952 and -0954 with tools/cam.py of autoscript-control-net, fitted to the known outer size (error below .3 image pixel).
   Below, x is counted from the left end, y down from the top, f from the front edge (the edge with the buttons).
   w d h = body; sw sd = picture; sf = picture to the front edge; box = left, width, front, depth; b0 = left side of the MENU button; scr = front screws; so = shift of the sockets */
const PIONEER = {
  19: { w: 420, d: 356, h: 57, sw: 376, sd: 301, sf: 27, box: [95.5, 229, 50, 252], b0: 160, scr: [108.6, 309.4], side: [57.4, 299], sock: { xlr: 274, rj: 250, so: 192.5, si: 171.8, hdmi: 152, vga: 126, cin: 95, cout: 76.5 } },
  17: { w: 382, d: 329, h: 56, sw: 338, sd: 270, sf: 29.5, box: [76.5, 229, 37.5, 254], b0: 141, scr: [89, 290], side: [84, 245], sock: { xlr: 258, rj: 234, so: 176.5, si: 156.4, hdmi: 136.4, vga: 110, cin: 78.4, cout: 60.6 } },
  12: { w: 307, d: 245, h: 56, sw: 247, sd: 185.6, sf: 30, box: [58, 179, 0, 229], b0: 106, scr: [78.4, 229.3], side: [33, 213.5], sock: { xlr: 209, rj: 187, so: 134.6, si: 114, hdmi: 94.5, vga: 67.2, cin: 37.5, cout: 18.5 } } };
function PIONEERMON(k, size) {
  const T = k.T, s = .022, P = HDParts(k, s), { cy, rg, bx, rb, put, pl, HOLE } = P, M = PIONEER[size], { w, d, h } = M, F = 21.6, all = new T.Group; k.scene.add(all); all.position.y = h / 2 * s;
  const BODY = P.dark('#1c2022', .6), LOW = P.dark('#171a1c', .66), INK = '#e6e9ea', W = P.ink(INK), GLASS = new T.MeshPhysicalMaterial({ color: '#07090b', roughness: .2, metalness: 0, clearcoat: .5, clearcoatRoughness: .15 });
  const [bl, bw, bf, bd] = M.box, zf = d / 2, X = x => x - w / 2;

  /* frame: top plate with the opening of the picture, four walls, floor */
  const t = 1.6, top = new T.Group; top.rotation.x = -Math.PI / 2; top.position.y = -t * s; all.add(top); const sy = -zf + M.sf + M.sd / 2;
  put(top, P.holed(P.shape(P.rr(w, d, .6)), [P.rr(M.sw, M.sd, .3, 0, sy).reverse()], t, BODY, .12));
  { const g = new T.Group; g.add(rb(M.sw + 1, M.sd + 1, .6, .2, GLASS)); put(top, g, 0, sy, -1.4); k.part('screen', g, { zoom: 15, at: [-M.sw * .27 * s, M.sd * .15 * s, .7 * s] }); }
  for (const x of [-1, 1]) put(all, bx(1.6, F - t, d, BODY), x * (w / 2 - .8), -(F + t) / 2, 0); put(all, bx(w - 3.2, F - t, 1.6, BODY), 0, -(F + t) / 2, -zf + .8); put(all, bx(w - 3.4, F - 6, d - 12, LOW), 0, -(F + 4) / 2 - .4, -2);
  /* front wall with the recess of the buttons. The tab under the buttons lies a little deeper, with a gap on its right */
  const f = k.face(all, 'left', 0, 0, zf * s), at = (o, x, y, z = 0) => { put(f, o, X(x), -y, z); return o; }, b0 = M.b0, b1 = b0 + 96.6, nt = 10.2, nl = 15.7;
  { const A = X(0) + .02, B = X(w) - .02, a = X(b0 - .6), b = X(b1 + .6), o = [[A, -t], [A, -F], [a, -F], [a, -nt], [b, -nt], [b, -F], [B, -F], [B, -t]]; put(f, pl(o, 1.6, BODY, .1), 0, 0, -1.6); at(bx(97.8, F - nt, .4, HOLE), (b0 + b1) / 2, (nt + F) / 2, -5); at(rb(93, F - nl + (size == 12 ? 1.5 : 0), 3.4, .5, BODY, .2), b0 + 46, (nl + F + (size == 12 ? 1.5 : 0)) / 2, -3.8); }
  const screw = (m = P.dark('#33393b', .4), r = 2.6) => { const g = new T.Group; g.add(rg(r + .5, r, .12, HOLE)); g.add(cy(r, .35, m)); for (const a of [0, 1]) put(g, a ? bx(.6, r * 1.25, .1, HOLE) : bx(r * 1.25, .6, .1, HOLE), 0, 0, .36); return g; };
  for (const x of M.scr) at(screw(), x, 11.4); at(P.text('Autocue', 7.4, { color: '#f2f4f4', w: 600 }), 28, 11.2, .25);
  /* buttons and their symbols */
  const CAP = P.dark('#0c0d0e', .45), IDS = ['menu', 'down', 'up', 'auto', 'power'], mid = i => b0 + [8, 26.6, 46.4, 66, 86.8][i], bwid = [16, 17.4, 17.4, 17.4, 18.4];
  IDS.forEach((id, i) => { const g = new T.Group, q = rb(bwid[i], 4.7, 5, .8, CAP, .35); g.add(q); at(g, mid(i), 12.9, -3.9); k.part(id, g, { zoom: 5 }); k.screens.push(S => { q.position.z = (S.key == id ? -1.1 : 0) * s; }); });
  const tri = u => P.flat(pl([[-1.15 * u, -u], [1.15 * u, -u], [0, u]], .05, W));
  at(P.text('MENU/SELECT', 2, { color: INK, w: 500 }), mid(0) + .5, 6.5, .25); at(tri(-1), mid(1), 6.5, .02); at(tri(1), mid(2), 6.5, .02); at(P.text('AUTO/EXIT', 2, { color: INK, w: 500 }), mid(3) - .3, 6.5, .25);
  { const g = new T.Group; for (let i = 0; i < 16; i++) { const a = (125 + i * 290 / 16 + 9) * Math.PI / 180, o = P.flat(bx(.55, .26, .05, W)); o.rotation.z = a + Math.PI / 2; put(g, o, Math.cos(a) * 1.25, Math.sin(a) * 1.25, 0); } put(g, P.flat(bx(.28, 1.3, .05, W)), 0, .9, 0); at(g, mid(4) + 1, 6.5, .05); }
  { const g = new T.Group, m = P.flat(cy(1, .3, P.ink('#35d56c'), { seg: 24 })); g.add(cy(1.35, .1, HOLE)); g.add(m); at(g, b0 + 79.2, 7.2); k.part('led', g, { zoom: 4 }); k.screens.push(S => m.material.color.copy(P.C(S.on === false ? '#3c4043' : S.sig === false ? '#ffae2b' : '#35d56c'))); }

  /* box under the frame */
  { const o = rb(bw, bd, h - F + .2, 1, BODY, .2), g = new T.Group; g.rotation.x = Math.PI / 2; g.position.set((X(bl) + bw / 2) * s, -F * s + .2 * s, (zf - bf - bd / 2) * s); g.add(o); all.add(g); k.part('box', g, { zoom: 13, n: [0, -1, 0], at: [0, 0, (h - F) * s] }); }
  if (size == 12) for (const x of [106.6, 174.8]) at(screw(), x, 28.5);
  /* air slots: rows of small holes at the front and rear, on both sides of the box */
  { const pts = [], n = Math.floor((w / 2 - 22) / 5.2); for (const z of size == 12 ? [-zf + 18] : [zf - 42, -zf + 20]) for (const e of [-1, 1]) for (let i = 0; i < n; i++) for (let r = 0; r < 3; r++) { const x = e * (w / 2 - 22 - i * 5.2 - (r % 2) * 2.6); if (Math.abs(x) > bw / 2 + 3 || z < zf - bf - bd - 5) pts.push([x, z + (r - 1) * 5]); }
    const geo = new T.CylinderGeometry(1.45 * s, 1.45 * s, .12 * s, 14), im = new T.InstancedMesh(geo, HOLE, pts.length), q = new T.Matrix4; pts.forEach(([x, z], i) => { q.makeTranslation(x * s, (-F - .02) * s, z * s); im.setMatrixAt(i, q); }); all.add(im); put(all, bx(w - 3.2, .8, d - 3.2, BODY), 0, -F + .4, 0); }

  /* left end of the frame, and the sockets on the left wall of the box */
  { const e = k.face(all, 'front', -w / 2 * s, 0, 0); for (const q of M.side) put(e, screw(), zf - q, -11.3, 0); }
  const e = k.face(all, 'front', X(bl) * s, 0, 0), on = (o, q, y, z = 0) => { put(e, o, zf - q, -y, z); return o; }, K = M.sock, part = (id, o, q, y) => { on(o, q, y); k.part(id, o, { zoom: 5.5 }); }, tx = (q, x, y, hh = 3.1) => on(P.text(q, hh, { color: INK, w: 600 }), x, y, .25);
  { const g = new T.Group, q = P.xlr('m4'); g.add(P.flat(rg(11.5, 10.4, .12, W))); q.scale.set(.93, .93, .7); g.add(q); part('dcin', g, K.xlr, 41.2); const l = P.text('PWR 12V DC', 3.2, { color: INK, w: 600 }); l.rotation.z = Math.PI / 2; on(l, K.xlr + 15.4, 41, .25); }
  { const g = new T.Group, o = [[-3.6, 5], [3.6, 5], [3.6, -3.6], [2, -3.6], [2, -5.2], [-2, -5.2], [-2, -3.6], [-3.6, -3.6]]; g.add(P.holed(P.shape(P.rr(11, 15, .5)), [o.slice()], 1, P.dark('#3a3f42', .5), .15)); g.add(pl(o.slice().reverse(), .1, HOLE)); for (let i = 0; i < 6; i++) put(g, bx(.45, 2.6, .5, P.GOLD), -2.6 + i * 1.04, 3.4, .1); part('aux', g, K.rj, 36.1); tx('AUX', K.rj, 45.6, 2.7).position.z += .2 * s; tx('PWR', K.rj, 49, 2.7); }
  part('sdiout', P.bnc(13), K.so, 42.4); part('sdiin', P.bnc(13), K.si, 42.3); tx('SDI OUT', K.so + 1, 31.8); tx('SDI IN', K.si - 1.2, 31.8);
  part('hdmi', P.hdmi(), K.hdmi, 39.5); on(screw(P.NI, 1.9), K.hdmi, 33.6); tx('HDMI', K.hdmi, 48.4);
  { const ds = (a, b, q, r) => [[-a / 2 + r, b / 2], [a / 2 - r, b / 2], [a / 2, b / 2 - r], [a / 2 - q, -b / 2 + r], [a / 2 - q - r, -b / 2], [-a / 2 + q + r, -b / 2], [-a / 2 + q, -b / 2 + r], [-a / 2, b / 2 - r]], g = new T.Group, m = k.mat('#2d63c8', { roughness: .5, metalness: 0 }); g.add(P.holed(P.shape(ds(18.4, 10.2, 1.6, 2)), [ds(16.4, 8.4, 1.3, 1.5).reverse()], 5, P.CHR, .3)); g.add(pl(ds(16.6, 8.6, 1.3, 1.5), 4.4, m)); [[1.95, 0], [0, -1.1], [-1.95, 0]].forEach(([y, o]) => { for (let i = 0; i < 5; i++) put(g, cy(.55, .1, HOLE, { seg: 16 }), (i - 2) * 2.2 + o, y, 4.4); }); for (const x of [-1, 1]) { put(g, cy(2.6, 4.4, P.NI, { seg: 6 }), x * 12.4, 0, 0); put(g, cy(1.3, .1, HOLE), x * 12.4, 0, 4.4); } part('vga', g, K.vga, 36); tx('VGA', K.vga, 48.2); }
  part('cvbsin', P.bnc(13), K.cin, 34.4); part('cvbsout', P.bnc(13), K.cout, 34.4); for (const [q, a] of [[K.cin, 'IN'], [K.cout, 'OUT']]) { tx('CVBS', q, 45.6).position.z += .2 * s; tx(a, q, 49.3); }
  P.backlight(k.scene); P.finish(all);
}
