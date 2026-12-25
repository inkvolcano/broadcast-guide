/* 3D model of the Atomos Shogun Studio, 447 x 152 x 251 mm, 490 mm wide with the rack ears (specifications, page 44).
   Millimetres; x = left to right seen from the front, y = up, front towards +z. Front and rear are measured in the straight-on pictures on pages 11 and 12 (px and py below are places in those pictures), the ears, the depth of the screens and the disk caddies in the maker's product sheets of September and November 2015. */
function AtomosStudio(k) {
  const T = k.T, s = .03, P = HDParts(k, s), { rb, cy, rg, bx, put, HOLE } = P, root = new T.Group; k.scene.add(root); root.position.z = 118 * s;
  const mt = (c, r = .85) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, side: T.DoubleSide }), BODY = mt('#08090a', 1), REAR = mt('#0e0f11', .95), DK = P.dark('#0c0d0f', .7), INK = '#dcdfe1', BAR = '#c4c1c8', W = 447, H = 132.7, D = 243;
  const TX = (g, t, h, x, y, z, o = {}) => { const m = P.text(t, h, { color: INK, w: 600, ...o }); if (o.fit) m.scale.x = o.fit * s / m.geometry.parameters.width; return put(g, m, x, y, z); }, slab = (g, w, h, c, x, y, z) => put(g, P.flat(k.mesh(new T.PlaneGeometry(w * s, h * s), P.ink(c))), x, y, z);
  const at = (id, g, o) => k.part(id, g, { zoom: 5, ...o }), screw = (g, x, y, z = 0, r = 2.6) => { const c = P.cross(r); c.scale.z = .5; put(g, rg(r + .7, r, .12, HOLE), x, y, z); put(g, c, x, y, z); };

  /* case: folded steel, with the openings for screens and disks in the front */
  const X = v => (v - 997) / 4.183, Y = v => (317 - v) / 4.183, F = k.face(root, 'left', 0, 0, 0), G = [[153, 898], [1094, 1838]], GX = G.map(([a, b]) => (X(a) + X(b)) / 2), gy = (Y(72) + Y(505)) / 2, gw = X(898) - X(153), gh = Y(72) - Y(505), CX = [X(517.5), X(1472)], cyy = Y(560), cw = 79.5, ch = 14.2;
  put(F, P.holed(P.shape(P.rr(W, H, 1.2)), [...GX.map(a => P.rr(gw, gh, 1.2, a, gy).reverse()), ...CX.map(a => P.rr(cw + .8, ch + .8, 1, a, cyy).reverse())], 1.5, BODY, 0), 0, 0, -1.5);
  { const g = new T.Group; for (const [w, h, d, x, y, z] of [[W, 1.5, D - 1.5, 0, H / 2 - .75, -D / 2 - .7], [W, 1.5, D - 1.5, 0, -H / 2 + .75, -D / 2 - .7]]) put(g, bx(w, h, d, BODY), x, y, z); for (const d of [-1, 1]) put(g, bx(1.5, H, D - 1.5, BODY), d * (W / 2 - .75), 0, -D / 2 - .7); root.add(g); k.part('body', g, { zoom: 14, az: 28, el: 24 }); }
  put(root, bx(W - 3, H - 3, .5, k.mat('#040405', { roughness: 1 })), 0, 0, -30);
  for (const [a, b, r] of [[95, 90], [1892, 90], [997, 87], [95, 550], [1893, 547], [957, 553], [1037, 553]]) screw(F, X(a), Y(b), 0, 2.5);

  /* screens; the second one shows channel 2 with its home screen */
  GX.forEach((a, i) => { const g = new T.Group; put(F, g, a, gy, -3.4); g.add(rb(gw + 1, gh + 1, .4, 1, P.dark('#040405', .28), .05)); for (const d of [-1, 1]) { put(g, bx(gw, .3, 3.2, DK), 0, d * gh / 2, 1.7); put(g, bx(.3, gh, 3.2, DK), d * gw / 2, 0, 1.7); }
    const scr = k.screen(152.4 * s, 95.25 * s, 1280, (c, w, h, st) => { const q = st.nv || {}; return AF_DRAW(c, w, h, i ? { pw: q.pw ?? 1, lock: q.lock, dark: q.dark, chn: 2 } : q); }); put(g, scr, X(i ? 1466.5 : 529.5) - a, Y(291) - gy, .6);
    const l = P.ink('#8fe01e'), lamp = P.flat(cy(1.5, .15, l)); put(g, lamp, X(i ? 1810 : 876) - a, Y(i ? 388 : 393) - gy, .5); k.screens.push(S => { const q = S.nv; l.color.set(q && !q.pw ? '#0c0d0e' : !i && q && q.rec ? '#ff2a1a' : '#8fe01e').convertSRGBToLinear(); }); at('screen' + (i ? 2 : ''), g, { zoom: 7.5 }); });
  document.fonts?.ready.then(() => k.screens.forEach(f => f({})));

  /* centre column */
  TX(F, 'SHOGUN', 5.6, 0, Y(276), .06, { fit: 26.3, w: 700 }); TX(F, 'STUDIO', 2.9, 0, Y(299.5), .06, { fit: 13.6 });
  { const b = new T.Group, c = new T.Group, m = P.ink('#e3e6e8'); b.add(rg(8.3, 7.5, .9, DK)); b.add(cy(7.5, .1, HOLE)); c.add(cy(7.2, 1.4, P.dark('#15161a', .5), { top: 6.9 })); put(c, P.flat(k.mesh(new T.RingGeometry(2.1 * s, 2.7 * s, 30, 1, Math.PI / 2 + .55, Math.PI * 2 - 1.1), m)), 0, 0, 1.46); put(c, P.flat(k.mesh(new T.PlaneGeometry(.6 * s, 2.7 * s), m)), 0, 1.75, 1.46); b.add(c); put(F, b, 0, Y(435), 0); at('power', b, { press: .3, zoom: 4.5 }); }
  { const b = new T.Group; b.add(rg(2.9, 1.7, .6, P.CHR)); put(b, rg(1.8, 1.3, .3, P.GOLD)); b.add(cy(1.3, .1, HOLE)); put(F, b, 0, Y(530), 0); at('cal', b, { zoom: 3.4 }); TX(F, 'CALIBRATION', 2, 0, Y(564), .06, { fit: 14 }); }

  /* headphone sockets, air holes and disks */
  [[150, 549, 121, 531], [1841, 547, 1869, 531]].forEach(([a, b, c, d], i) => { const g = new T.Group, j = P.phones(); j.scale.set(.72, .72, 1); g.add(j); put(F, g, X(a), Y(b), 0); at('phones' + (i ? 2 : ''), g, { zoom: 3.6 }); const q = new T.Group, m = P.ink(INK); q.add(P.flat(k.mesh(new T.RingGeometry(1.3 * s, 1.75 * s, 24, 1, -.3, Math.PI + .6), m))); for (const e of [-1, 1]) put(q, P.flat(k.mesh(new T.PlaneGeometry(.75 * s, 1.5 * s), m)), e * 1.3, -.9, 0); put(F, q, X(c), Y(d), .06); });
  { const g = new T.Group, geo = new T.CylinderGeometry(1.28 * s, 1.28 * s, .1 * s, 14); geo.rotateX(Math.PI / 2); for (const [a, b] of [[176, 344], [712, 893], [1101, 1290], [1650, 1818]]) { const n = Math.round((b - a) / 15.2), st = (b - a) / n; for (let r = 0; r < 4; r++) for (let i = 0; i < n + (r % 2 ? 0 : 1); i++) { const o = k.mesh(geo, HOLE); put(g, o, X(a + i * st + (r % 2 ? st / 2 : 0)), Y(531 + r * 13.4), .06); } } F.add(g); at('vents', g, { zoom: 14, az: 0, el: 0 }); }
  CX.forEach((a, i) => { const g = new T.Group, M = P.dark('#17181b', .6), c = new T.Group; put(g, bx(cw, ch, .3, HOLE), 0, 0, -12); for (const d of [-1, 1]) { put(g, bx(cw, .4, 12, DK), 0, d * ch / 2, -6); put(g, bx(.4, ch, 12, DK), d * cw / 2, 0, -6); } c.add(rb(cw - .8, ch - 1.6, 9.5, 1.2, M, .5)); put(c, rb(3.2, ch - 3, .2, .4, HOLE), -cw / 2 + 2.6, 0, 9.5); put(c, rb(cw - 7, ch - 1.4, 1.4, 1, M, .4), 1.8, .1, 9.4); put(g, c, 0, 0, -.6); put(F, g, a, cyy, 0); at('slot' + (i ? 2 : ''), g, { zoom: 5.5, az: -16, el: 12 }); if (!i) k.screens.push(S => { c.visible = !S.nv || !!S.nv.disk; }); });

  /* rack ears */
  { const g = new T.Group; for (const d of [-1, 1]) { const y = 31.75, a = 0, b = 21.5, n = [[a, H / 2 - 1], [a, -H / 2 + 1], [b, -H / 2 + 1]]; for (const c of [-y, y]) { const r = 3.5; n.push([b, c - r], [b - 8, c - r]); for (let i = 1; i < 10; i++) { const t = -Math.PI / 2 - i / 10 * Math.PI; n.push([b - 8 + Math.cos(t) * r, c + Math.sin(t) * r]); } n.push([b - 8, c + r], [b, c + r]); } n.push([b, H / 2 - 1]); const p = P.holed(P.shape(d > 0 ? n : n.map(([u, v]) => [-u, v]).reverse()), [], 2.2, BODY, .15); put(g, p, d * W / 2, 0, -3.2); put(g, bx(2, H - 2, 26, BODY), d * (W / 2 + 1), 0, -15.5); const S = k.face(g, d > 0 ? 'rear' : 'front', d * (W / 2 + 2) * s, 0, 0); for (const v of [-46, 46]) screw(S, d > 0 ? 17 : -17, v, 0, 2.6); } root.add(g); at('ears', g, { zoom: 15, az: 30, el: 12 }); }
  { const g = new T.Group, B = k.face(g, 'bottom', 0, -H / 2 * s, 0); for (const x of [-190, 190]) for (const z of [-30, -212]) { const f = cy(9, 4, P.dark('#0b0c0d', .9), { top: 7.6 }); put(B, f, x, z, 0); } root.add(g); at('feet', g, { zoom: 14, az: 20, el: -40 }); }

  /* rear; R: x to the right seen from behind */
  const x = v => (v - 999) / 4.237, y = v => (939 - v) / 4.237, R = k.face(root, 'right', 0, 0, -D * s), v = .07; put(R, rb(W, H, 1.5, 1, REAR), 0, 0, -1.5);
  const tx = (t, h, a, b, o) => TX(R, t, h, x(a), y(b), v, o), add = (id, o, a, b, q) => { put(R, o, x(a), y(b), 0); return at(id, o, q); };
  const arrow = (a, b, d) => { const p = [[-1.6, 1.7], [.2, 1.7], [1.7, 0], [.2, -1.7], [-1.6, -1.7], [-.4, 0]].map(q => [q[0] * d, q[1]]), m = k.mesh(new T.ShapeGeometry(P.shape(d > 0 ? p : p.reverse())), P.ink(INK)); m.material.side = T.DoubleSide; put(R, P.flat(m), x(a), y(b), v); };
  const frame = (a, b, c, d, r = 1.6) => { const w = x(b) - x(a), h = y(c) - y(d), o = P.rr(w, h, r), m = k.mesh(new T.ShapeGeometry((() => { const q = P.shape(o); q.holes.push(new T.Path(P.rr(w - .7, h - .7, r - .3).reverse().map(p => new T.Vector2(p[0] * s, p[1] * s)))); return q; })()), P.ink('#8d8a91')); put(R, P.flat(m), x((a + b) / 2), y((c + d) / 2), v - .02); };
  const bar = (a, b, c, d, t) => { slab(R, x(b) - x(a), y(c) - y(d), BAR, x((a + b) / 2), y((c + d) / 2), v); TX(R, t, 3.1, x((a + b) / 2), y((c + d) / 2), v + .03, { color: '#17181a', w: 700 }); };

  /* mains and fan */
  [[231, 1], [456, 2]].forEach(([a, n]) => { const g = new T.Group, i = P.iec(); i.rotation.z = -Math.PI / 2; g.add(i); for (const d of [-20.5, 20.5]) screw(g, d, 0, 0, 2.5); add('ac' + n, g, a, 1122, { zoom: 4.2 }); tx('100-240V~  0.8A 50/60Hz', 2.1, a, 1179, { fit: 29 }); tx('AC ' + n, 2.8, a, 1196); });
  { const g = new T.Group, arc = (r0, r1, a, b) => put(g, k.mesh(new T.RingGeometry(r0 * s, r1 * s, 60, 1, a, b - a), HOLE), 0, 0, v); g.add(P.flat(k.mesh(new T.RingGeometry(20 * s, 39.5 * s, 70), REAR))); [[21.4, 25.2], [28, 32], [35, 39]].forEach(([p, q], i) => { const o = -.62 - i * .42; for (let j = 0; j < 4; j++) arc(p, q, o + j * Math.PI / 2 + .07, o + (j + 1) * Math.PI / 2 - .07); }); for (const a of [-1, 1]) for (const b of [-1, 1]) screw(g, a * 35.8, b * 35.9, 0, 2.7); add('fan', g, 341, 881, { zoom: 6 }); }

  /* printed fields */
  for (const [a, b, c, d] of [[672, 832, 694, 1179], [837, 1127, 694, 980], [837, 1127, 1006, 1180], [1131, 1384, 838, 1003], [1131, 1384, 1010, 1180], [1388, 1675, 694, 978], [1388, 1675, 1004, 1178], [1680, 1840, 694, 1175]]) frame(a, b, c, d);
  bar(671, 833, 671, 694, 'VIDEO'); bar(836, 1128, 670, 694, 'AUDIO'); bar(837, 1128, 984, 1007, 'SYNCHRONIZATION'); bar(1131, 1385, 815, 839, 'RS422'); bar(1387, 1676, 669, 693, 'AUDIO'); bar(1387, 1676, 981, 1005, 'SYNCHRONIZATION'); bar(1679, 1841, 669, 693, 'VIDEO'); bar(671, 1129, 1184, 1206, 'RECORDER CHANNEL 2'); bar(1131, 1385, 1182, 1204, 'CONTROL & UPDATES'); bar(1387, 1841, 1180, 1202, 'RECORDER CHANNEL 1');
  frame(1147, 1365, 700, 812, .5); slab(R, 24.5, 13, '#050506', x(1253.5), y(755), v); slab(R, 24, 6.8, '#e6e5e8', x(1253), y(796), v); { let q = x(1215), r = 9; while (q < x(1290)) { r = r * 16807 % 2147483647; const w = .3 + r % 3 * .25; slab(R, w, 3.4, '#222', q + w / 2, y(795), v + .02); q += w + .35 + r % 2 * .25; } }

  /* sockets of the two recorder channels */
  for (const [n, vx, ax, sx, tags] of [['2', 750, [926, 1064], [1000, 1085], [915, 938]], ['', 1757, [1446, 1583], [1425, 1511], [1573, 1594]]]) {
    add('sdiin' + n, P.bnc(12), vx, 751); add('sdiout' + n, P.bnc(12), vx, 903); [['SDI IN', 801, 1], ['SDI OUT', 949, -1], ['HDMI IN', 1060, 1], ['HDMI OUT', 1161, -1]].forEach(([t, b, d]) => { arrow(vx - 33 - (t[0] == 'H' ? 9 : 0), b, d); tx(t, 2.7, vx + 5, b); });
    [['hdmiin', 1029], ['hdmiout', 1131]].forEach(([id, b]) => { const g = new T.Group; g.add(P.hdmi()); for (const d of [-13, 13]) screw(g, d, 0, 0, 2.2); add(id + n, g, vx, b, { zoom: 4 }); }); for (const b of [989, 1092]) put(R, cy(1.4, .1, HOLE), x(vx), y(b), .02);
    for (const [id, kind, b, t, d] of [['audio', 'f3', 751, 'IN', 1], ['audioout', 'm3', 902, 'OUT', -1]]) { const g = new T.Group; ax.forEach((a, i) => { const c = P.xlr(kind); c.rotation.z = (i ? -1 : 1) * Math.PI / 2; put(g, c, x(a) - x(ax[0]), 0, 0); arrow(a - (d > 0 ? 24 : 22), b + (d > 0 ? 69 : 64), d); tx(`CH ${i + 1} ${t}`, 2.7, a + 16, b + (d > 0 ? 69 : 64)); }); add(id + n, g, ax[0], b, { zoom: 5.5 }); }
    for (const [i, id, t] of [[0, 'genlock', 'GENLOCK'], [1, 'ltc', 'LTC']]) { const g = new T.Group; g.add(P.bnc(12)); put(g, P.bnc(12), 0, y(1120) - y(1050), 0); add(id + n, g, sx[i], 1050, { zoom: 5 }); tx(t, 2.6, sx[i] + 3, 1169); }
    [['IN', 1055, 1], ['OUT', 1122, -1]].forEach(([t, b, d]) => { arrow(tags[0], b, d); tx(t, 2.7, tags[1] + (t == 'OUT' ? 5 : 0), b); });
  }

  /* control sockets */
  [['rs1', 867, 1350, 'CH 1'], ['rs2', 955, 1168, 'CH 2']].forEach(([id, b, a, t]) => { const g = P.de9(); g.children[1].material = k.mat('#1f7fd6', { roughness: .5 }); g.scale.set(.93, .93, 1); add(id, g, 1255, b, { zoom: 4 }); tx(t, 2.7, a, b - 3); });
  { const g = new T.Group; g.add(rb(14.6, 7.2, .2, .4, HOLE)); g.add(P.fr(13.6, 6.2, 1.2, .45, .4, P.CHR)); put(g, bx(11, 1.9, 1, P.WHT), 0, 1.1, .2); for (let i = 0; i < 4; i++) put(g, bx(1.1, .25, 1.05, P.GOLD), -3.6 + i * 2.4, .05, .2); for (const d of [-12.6, 12.6]) screw(g, d, 0, 0, 2.2); add('usb', g, 1255, 1052, { zoom: 4 }); tx('SERVICE ONLY', 2.6, 1261, 1081); }
  { const g = P.rj45(); g.children.slice(-2).forEach(q => g.remove(q)); g.scale.set(.9, 1, 1); add('eth', g, 1255, 1131, { zoom: 4 }); tx('ETHERNET CONTROL', 2.6, 1262, 1167); put(R, cy(1.5, .1, HOLE), x(1363), y(1135), .02); }
  P.backlight(root); P.finish(root);
}
