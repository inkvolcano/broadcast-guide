/* The boxes of the Pro Convert family. Millimetres, 0.1 units per mm.
   Small case 100.9 x 60.2 x 23.3 mm, large case 117.5 x 66.7 x 23.4 mm, both from the maker's specifications.
   Positions measured in the photos in the manuals, after straightening each side to its real size. */
function PCkit(k, W, D, H, gap = 1.3, col = '#030405') {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root);
  const BODY = P.dark(col, .72, { envMapIntensity: .3, reflectivity: .1 }), HOLE = P.HOLE, INK = '#d5dbde', BLUE = '#5b95ea', RIM = P.dark('#0a0a0b', .5, { envMapIntensity: .4 }), ink = k.mat(INK, { roughness: .6 });
  /* a face with positions from its left and top edge */
  const F = (side, z) => { const f = k.face(root, side, ...(side == 'left' ? [0, 0, z * s] : side == 'right' ? [0, 0, -z * s] : side == 'rear' ? [z * s, 0, 0] : side == 'front' ? [-z * s, 0, 0] : [0, z * s, 0])), w = /left|right|top/.test(side) ? W : D, h = side == 'top' ? D : H; return { f, at: (o, x, y, d = 0) => put(f, o, x - w / 2, h / 2 - y, d), tx: (t, x, y, sz, o = {}) => put(f, P.text(t, sz, { color: INK, w: 600, ...o }), x - w / 2, h / 2 - y, .06) } };
  const G = () => new T.Group, part = (id, o, z = 4.6) => { k.part(id, o, { zoom: z }); return o; }, q = { T, s, P, root, BODY, HOLE, INK, BLUE, RIM, ink, F, G, part, front: F('left', D / 2 - gap), rear: F('right', D / 2 - gap), R: F('rear', W / 2), L: F('front', W / 2) };
  q.led = () => { const g = G(); g.add(cy(1.05, .1, HOLE)); put(g, cy(.7, .08, P.dark('#0d0e0e', .5, { envMapIntensity: .4 })), 0, 0, .1); return g; };
  q.trident = () => { const u = G(); put(u, bx(3.8, .25, .04, ink)); put(u, cy(.45, .04, ink), -1.9, 0); const a = bx(1.3, .22, .04, ink); a.rotation.z = .8; put(u, a, -.3, .5); const b = bx(1.3, .22, .04, ink); b.rotation.z = -.8; put(u, b, .5, -.5); put(u, cy(.35, .04, ink), .2, .95); put(u, bx(.6, .6, .04, ink), 1, -.95); const c = cy(.5, .04, ink, { seg: 3 }); c.rotation.z = -Math.PI / 2; put(u, c, 1.9, 0); return u; };
  /* USB type B: a = opening in the plate, frame = bare white housing of the large case */
  q.usbB = (w = 10.4, h = 10.2, m = P.NI2) => { const g = G(); g.add(rb(w, h, .1, m == P.WHT ? .2 : .8, HOLE)); if (m == P.WHT) put(g, P.holed(P.shape(P.rr(w - .4, h - .4, .2)), [[[-4.1, -3.9], [-4.1, 1.6], [-2.4, 3.6], [2.4, 3.6], [4.1, 1.6], [4.1, -3.9]]], .7, m, .05)); else put(g, P.holed(P.shape([[-4.3, -4.1], [4.3, -4.1], [4.3, 2.2], [2.5, 4.1], [-2.5, 4.1], [-4.3, 2.2]]), [[[-3.5, -3.3], [-3.5, 1.9], [-2.1, 3.3], [2.1, 3.3], [3.5, 1.9], [3.5, -3.3]]], .5, m, .05)); put(g, rb(4.8, 3, .5, .2, P.WHT), 0, .6, .1); for (const x of [-1, 1]) for (const y of [-1.1, 2.3]) put(g, bx(1.1, .25, .5, P.GOLD), x, y, .1); return g; };
  /* USB 3 type A with its blue tongue */
  q.usbA = (w = 13, h = 6) => { const g = G(); g.add(rb(w, h, .1, .3, HOLE)); put(g, k.frame((w - .5) * s, (h - .5) * s, .35 * s, .25 * s, .4 * s, P.NI2)); put(g, bx(w - 2.6, 1.9, .5, P.dark('#010512', .5, { envMapIntensity: .3 })), 0, .9, .1); for (let i = 0; i < 4; i++) put(g, bx(1, .2, .1, P.GOLD), -3.5 + i * 2.33, -.15, .5); return g; };
  q.hole = () => { const g = G(); g.add(cy(3.2, .06, HOLE)); for (let i = 0; i < 2; i++) put(g, rg(3.25 - i * .3, 2.9 - i * .3, .06, RIM), 0, 0, .02); return g; };
  /* rotary switch with its 16 marks */
  q.rot = (r = 3.5, face = RIM, sz = 1.15) => { const g = G(), y = face != RIM; g.add(cy(2.5, .06, HOLE)); put(g, cy(2, .08, face), 0, 0, .05); put(g, bx(2.6, .5, .1, HOLE), 0, 0, .1); for (let i = 0; i < 16; i++) { const a = Math.PI - i * Math.PI / 8, t = P.text(i.toString(16).toUpperCase(), sz, { color: INK, w: 600 }); t.rotation.z = a - Math.PI / 2; put(g, t, Math.cos(a) * r, Math.sin(a) * r, .06); } return g; };
  q.slot = () => { const g = G(); g.add(rb(13, 1.3, .08, .3, new T.MeshBasicMaterial({ color: 0 }))); return g; };
  /* 8-pin mini-DIN socket: recess = round pocket of the large case, else a square housing */
  q.din = recess => { const g = G(), IN = P.dark('#0a0a0b', .6, { envMapIntensity: .4 }), pin = P.dark('#020202', .7); if (recess) { g.add(cy(6.3, .05, BODY)); put(g, rg(6.3, 5.9, .1, RIM), 0, 0, .02); g.add(cy(4.6, .1, HOLE)); } else { g.add(rb(14.4, 13.9, .1, .1, HOLE)); put(g, P.holed(P.shape(P.rr(14, 13.5, .2)), [Array.from({ length: 40 }, (_, i) => [Math.cos(i * Math.PI / 20) * 4.7, Math.sin(i * Math.PI / 20) * 4.7])], .8, P.NI2, .05)); } put(g, cy(3.8, .35, IN), 0, 0, .1); put(g, rg(4.6, 4.25, .5, RIM), 0, 0, .1); put(g, bx(1.8, 1, .1, HOLE), 0, 3.4, .5); for (const d of [-1, 1]) put(g, bx(1.1, .9, .1, HOLE), d * 3, -2, .5); for (const [x, y] of [[-2, 1.6], [0, 1.6], [2, 1.6], [-2.5, -.4], [.3, -.4], [2.4, -.4], [-1, -2.4], [1, -2.4]]) { put(g, rg(.72, .5, .06, P.dark('#1a1a1b', .5)), x, y, .45); put(g, cy(.5, .03, pin), x, y, .46); } return g; };
  /* print on the top that reads from the front to the rear: x from the front edge, y from the left edge */
  q.top = F('top', H / 2); q.tt = (t, x, y, sz, o) => { const m = P.text(t, sz, { color: INK, w: 500, ...o }); m.rotation.z = Math.PI / 2; put(q.top.f, m, y - W / 2, x - D / 2, .06); };
  /* folded cover over a tray: the cover stands 1.3 mm past the end plates */
  q.small = () => { put(root, bx(W - 2.4, H - 2.4, D - 2.6, BODY)); put(root, bx(W, 1.2, D, BODY), 0, H / 2 - .6, 0); for (const d of [-1, 1]) put(root, bx(1.2, H, D, BODY), d * (W / 2 - .6), 0, 0); put(root, bx(W - 2.4, 1, D - 2.6, BODY), 0, -H / 2 + 1.5, 0); };
  q.names = (name, w) => { q.tt('Pro Convert', 50.3, 24, 3.6, { color: BLUE }); q.tt(name, 50.3, 31, w || 4.6); q.tt('MAGEWELL', 50.3, 37, 2.4, { color: BLUE, w: 700 }); };
  /* rear and right side that the small boxes share */
  q.smallRear = net => { const g = G(), b = P.rj45(true); q.rear.at(part('usb', q.usbB()), 14.1, 10.2); q.rear.tx('+5V', 14, 17.3, 1.9); q.rear.at(q.trident(), 14.4, 2.7, .05); g.add(rb(15, 12.8, .1, .8, HOLE)); b.scale.setScalar(.8); put(g, b, 0, .3); q.rear.at(part('net', g), 44, 8.4); q.rear.tx(net, 43.8, 17.5, 1.9); q.rear.at(part('pwr', q.led(), 3.6), 29.7, 16); for (const e of [q.R, q.L]) for (const x of [7.6, 93.7]) e.at(P.cross(3), x, 16.6, -.35); };
  return q;
}
function ProConvertAudio(k, name) {
  const q = PCkit(k, 60.2, 100.9, 23.3), { P, HOLE, RIM, G, part, front, tt } = q, { cy, rg, bx, put } = P, W = 60.2, D = 100.9; q.small();
  const jack = (r, i) => { const g = G(); put(g, rg(r, i, .5, RIM)); put(g, rg(i + .5, i, .7, P.PLB)); g.add(cy(i, .1, HOLE)); return g; };
  front.at(part('uin', jack(2.5, 1.75)), 12.6, 14.1); front.at(part('uout', jack(2.5, 1.75)), 23.5, 14.1); front.at(part('bin', jack(3.3, 2.6)), 36.1, 12.4); front.at(part('bout', jack(3.3, 2.6)), 47.3, 12.4); front.at(part('ptp', q.led(), 3.6), 29.7, 15.9);
  for (const [t, x] of [['IN', 12.7], ['OUT', 23.5], ['IN', 36.1], ['OUT', 47.2]]) front.tx(t, x, 6.4, 1.9); front.tx('UNBALANCED', 17.8, 20.2, 1.8); front.tx('BALANCED', 41.2, 20.3, 1.8);
  q.smallRear('ETH+POE'); q.R.at(part('hole', q.hole()), 52.4, 10.8); q.L.at(part('rot', q.rot(), 3.8), 52, 11.2);
  q.names(name); tt('IN', 4.5, 13, 1.8); tt('OUT', 5.7, 23.8, 1.8); tt('UNBALANCED', 18.4, 18.4, 1.8); tt('IN', 4.5, 35.8, 1.8); tt('OUT', 5.8, 46.4, 1.8); tt('BALANCED', 16.8, 41.1, 1.8); tt('ETH+POE', 93.2, 15.2, 1.8); if (name == 'Audio DX') tt('Dante', 94, 17.9, 1.9, { w: 700 }); tt('USB+POWER', 91.3, 45.9, 1.8);
  for (const c of [18.4, 41.1]) { const h = 5.4, b = (w, l, x, y) => put(q.top.f, bx(w, l, .04, q.ink), y - W / 2, x - D / 2, .06); b(.22, 1, 9.3, c - h); b(.22, 1, 9.3, c + h); b(2 * h, .22, 9.8, c); b(.22, .8, 10.2, c); }
}
/* m: 'hdmi', 'sdi', 'aio' */
function ProConvertDecoder(k, m) {
  const q = PCkit(k, 60.2, 100.9, 23.3), { P, HOLE, G, part, front, tt } = q, { cy, put } = P, sdi = m == 'sdi', aio = m == 'aio'; q.small();
  const bnc = () => { const g = G(), b = P.bnc(13); g.add(cy(6.4, .1, HOLE)); b.scale.setScalar(.86); g.add(b); return g; }, hd = () => { const g = G(); put(g, P.hdmi()); return g; }, V = [sdi ? 16.2 : 15.3, 44.3];
  if (!sdi) { front.at(part('hdmi', hd()), V[0], 12.3); front.tx('HDMI', 16, 6.2, 2.4, { w: 700 }); front.tx('OUT', 16.2, 19.3, 1.9); } if (sdi || aio) { front.at(part('sdi', bnc(), 6), aio ? V[1] : V[0], 11.5); front.tx('OUT', aio ? 48 : 18.4, 19.4, 1.9); } if (!aio) { front.at(part('host', q.usbA()), 43.6, 12); front.tx('USB HOST', 43.8, 19.3, 1.9); front.at(q.trident(), 43.8, 6.4, .05); }
  front.at(part('dec', q.led(), 3.6), 29.8, 15.9); q.smallRear('NDI®+POE');
  q.R.at(part('hole', q.hole()), 50, 10.2); q.R.at(part('sd', q.slot()), 69.9, 15.9);
  q.L.at(part('rot', q.rot(4.3), 3.8), 50.4, 12.4); for (const [id, x, t] of [['menu', 40, 'MENU'], ['select', 61, 'SELECT']]) { const g = G(); g.add(cy(3.15, .06, HOLE)); put(g, cy(2.85, .5, P.dark('#0a0b0b', .6, { envMapIntensity: .4 })), 0, 0, .05); q.L.at(part(id, g, 3.8), x, 12.5); q.L.tx(t, x, 19.3, 2); }
  q.names(`for NDI® to ${m.toUpperCase()}`, 4.4); tt(sdi ? 'SDI OUT' : 'HDMI OUT', 10.3, 15.6, 1.8); tt(aio ? 'SDI OUT' : 'USB HOST', 10.2, 42.6, 1.8); tt('NDI®+POE', 91.5, 15.6, 1.8); tt('USB+POWER', 91, 45.3, 1.8);
}
/* the small encoders. m: 'hdmi' or 'sdi' */
function ProConvertTX(k, m) {
  const q = PCkit(k, 60.2, 100.9, 23.3, 1.3, '#05080a'), { P, G, HOLE, part, front, tt } = q, { cy, put } = P, sdi = m == 'sdi'; q.small();
  if (sdi) { const g = G(), b = P.bnc(13); g.add(cy(6.4, .1, HOLE)); b.scale.setScalar(.86); g.add(b); front.at(part('sin', g, 6), 16.1, 9.6); front.tx('IN', 15.9, 18.8, 2.1); } else { front.at(part('hin', P.hdmi()), 16.3, 12.8); front.tx('HDMI', 16.2, 6.8, 2.4, { w: 700 }); front.tx('IN', 16.2, 18.7, 2.1); }
  front.at(part('lin', q.led(), 3.6), 30.1, 16); front.at(part('ptz', q.din()), 44.5, 9.8); front.tx('PTZ + TALLY', 44.4, 18.8, 2.1); q.smallRear('NDI®+POE');
  q.R.at(part('hole', q.hole()), 50.8, 11.2); q.R.at(part('sd', q.slot()), 70.5, 15.8);
  const w = G(), r = q.rot(3.3, P.dark('#5a4c02', .6, { envMapIntensity: .3 }), 1); r.rotation.z = Math.PI / 2; w.add(r); q.L.at(part('rot', w, 3.8), 50.4, 11.9);
  q.names(sdi ? 'SDI to NDI®' : 'HDMI to NDI®', 4.6); tt(sdi ? 'SDI IN' : 'HDMI IN', sdi ? 6.6 : 7.6, 15.6, 1.8); tt('PTZ+TALLY', 9.1, 44.4, 1.8); tt('NDI®+POE', 91.5, 16.2, 1.8); tt('USB+POWER', 90.5, 46.2, 1.8);
}
/* the large case with the round vent: an extruded shell with two screwed end plates */
/* enc: none = the 4K decoder, 'hdmi' or 'sdi' = the Plus encoders, which have the same case */
function ProConvert4K(k, enc) {
  const W = 66.7, D = 117.5, H = 23.4, q = PCkit(k, W, D, H, 0), { P, HOLE, G, part, front, rear, R, L, ink, tt } = q, { cy, rg, rb, bx, put } = P, NI = P.NI2, BODY = P.dark('#080808', .72, { envMapIntensity: .3, reflectivity: .1 }), VENT = new q.T.MeshBasicMaterial({ color: 0 });
  put(q.root, rb(W, H, D - 1.6, 4.4, BODY, .5), 0, 0, -(D - 1.6) / 2); for (const f of [front, rear]) put(f.f, rb(W - .7, H - .7, .9, 4.1, BODY, .3), 0, 0, -.9);
  for (const f of [front, rear]) for (const x of [3.9, W - 3.9]) for (const y of [3.9, H - 3.9]) { const g = G(); g.add(cy(1.75, .35, NI, { top: 1.5 })); put(g, cy(.75, .06, HOLE, { seg: 6 }), 0, 0, .33); f.at(g, x, y); }
  if (enc) {
    const sdi = enc == 'sdi', bnc = () => { const g = G(), b = P.bnc(13); g.add(cy(6.3, .1, HOLE)); b.scale.setScalar(.86); g.add(b); return g; };
    for (const [id, x, t] of [['in', sdi ? 14.1 : 14.8, 'IN'], ['out', sdi ? 52.5 : 51.9, 'OUT']]) { if (sdi) front.at(part('s' + id, bnc(), 6), x, 10.2); else { front.at(part('h' + id, P.hdmi()), x, 13.2); front.tx('HDMI', x, 7.9, 2.4, { w: 700 }); } front.tx(t, x, 18.5, 2); }
    front.at(part('ptz', q.din(1)), 33.4, 10.35); front.tx('PTZ+TALLY', 33.4, 18.5, 2); front.at(part('lin', q.led(), 3.6), 24.3, 16.4); front.at(part('lout', q.led(), 3.6), 42.4, 16.4);
  } else {
  /* front */
  front.at(part('host', q.usbA(13.6, 5.6)), 14.7, 12.3); front.tx('USB', 14.5, 8.1, 2); front.at(q.trident(), 14.4, 17.3, .05);
  { const g = G(), w = P.dark('#131313', .6, { envMapIntensity: .5 }); g.add(rb(13.8, 3, .1, .3, HOLE)); const c = cy(5.6, 2, w, { seg: 48 }); c.rotation.x = Math.PI / 2; put(g, c, 0, 1, -2.6); for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, z = Math.cos(a) * 5.65; if (z < 2.4) continue; put(g, bx(.25, 1.9, .25, P.dark('#222', .5, { envMapIntensity: .6 })), Math.sin(a) * 5.65, 0, z - 2.6); } front.at(part('menu', g, 4), 33.6, 15.1); front.tx('MENU', 33.6, 8.1, 2); front.at(cy(.55, .05, ink), 33.6, 11.2, .05); for (const d of [-1, 1]) { const t = cy(.75, .05, ink, { seg: 3 }); t.rotation.z = d < 0 ? -Math.PI / 2 : Math.PI / 2; front.at(t, 33.6 + d * 3.8, 11.2, .05); } }
  front.at(cy(1, .06, HOLE), 24.4, 15.8); front.at(part('dec', q.led(), 3.6), 42.6, 15.8); front.at(part('hdmi', P.hdmi()), 52.5, 12.9); front.tx('OUT', 52.4, 8.1, 2); front.tx('HDMI', 52.5, 18.1, 2);
  }
  /* rear, seen from the rear */
  rear.at(part('usb', q.usbB(12.4, 10.2, P.WHT)), 13.8, 11.3); rear.at(q.trident(), 13.6, 4.7, .05); rear.tx('+5V', 13.9, 18.1, 2); rear.at(part('pwr', q.led(), 3.6), 22.6, 15.9);
  { const g = G(), op = [[-6.4, -4.6], [-6.4, 2.4], [-3.2, 2.4], [-3.2, 4.2], [-2, 4.2], [-2, 5.4], [2, 5.4], [2, 4.2], [3.2, 4.2], [3.2, 2.4], [6.4, 2.4], [6.4, -4.6]]; g.add(rb(17, 12.8, .1, .3, P.dark('#02122e', .6, { envMapIntensity: .3 }))); put(g, P.holed(P.shape(P.rr(16.6, 12.4, .3)), [op], .9, P.WHT, .05)); for (const x of [-5, 5]) put(g, bx(3.4, 1.4, .1, P.dark('#141210', .5)), x, 4.2, .95); for (let i = 0; i < 8; i++) put(g, bx(.35, 3.2, .1, P.GOLD), -3.5 + i, -2.6, .1); rear.at(part('net', g), 33.6, 9.9); rear.tx('NDI® + POE', 33.4, 18.1, 2); }
  { const g = G(), u = 9.4 / 25; g.add(bx(9.8, 9.8, .05, ink)); const K = P.dark('#050606', .7), c = (x, y, w, h = w) => put(g, bx(w * u, h * u, .05, K), (x + w / 2 - 12.5) * u, (12.5 - y - h / 2) * u, .05); for (const [x, y] of [[0, 0], [18, 0], [0, 18]]) { c(x, y, 7, 1); c(x, y + 6, 7, 1); c(x, y + 1, 1, 5); c(x + 6, y + 1, 1, 5); c(x + 2, y + 2, 3); } let r = 7; for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) { r = r * 16807 % 2147483647; if ((x < 8 && (y < 8 || y > 16)) || (x > 16 && y < 8)) continue; if (r % 100 < 48) c(x, y, 1); } rear.at(g, 53.1, 11.5); }
  /* sides: two groups of seven slots, measured in the photos of the Plus encoders */
  for (const f of [R, L]) for (const a of [35.6, 65.5]) for (let i = 0; i < 7; i++) f.at(rb(1.25, 6.5, .06, .6, VENT), a + i * 2.75, 8.8);
  R.at(k.frame(1.04, .87, .01, .008, .3, q.RIM), 58.7, 13.3, .01); R.at(part('hole', q.hole()), 58.7, 13.3); R.at(part('sd', q.slot()), 80.7, 17.4); L.at(rb(9.6, 9.4, .04, .2, P.dark('#050505', .7, { envMapIntensity: .3 })), 58.7, 14); L.at(part('rot', q.rot(3.9, P.dark('#5a4c02', .6, { envMapIntensity: .3 })), 3.8), 58.7, 14, .05);
  for (const [id, x, t, d] of [['tpv', 42, 'PREVIEW', -6.8], ['tpg', 74.4, 'PROGRAM', 7.4]]) { const g = G(); g.add(P.text(t, 1.9, { color: q.INK, w: 600 })); put(g, q.led(), d, 0, -.05); k.part(id, g, { zoom: 4.4 }); L.at(g, x, 18.9, .06); }
  /* top: ring, grille and name bar */
  { const g = G(), ST = k.mat('#c9ccd0', { metalness: .9, roughness: .35 }); g.add(cy(17.4, .1, HOLE, { seg: 64 })); put(g, rg(20.2, 17, .7, ST), 0, 0, 0); put(g, bx(5.6, 35, .5, ST), 0, 0, .3); const wire = P.dark('#0b0b0c', .5, { envMapIntensity: .4 }); for (let y = -16; y <= 16; y += 1.8) for (let x = -16; x <= 16; x += 2.08) { const X = x + (Math.round(y / 1.8) % 2 ? 1.04 : 0); if (Math.hypot(X, y) > 16 || Math.abs(X) < 3.4) continue; put(g, rg(1.15, .85, .15, wire), X, y, .1); } put(q.top.f, part('vent', g, 8), 0, 0, 0); const t = P.text('MAGEWELL', 4.4, { color: '#15181b', w: 800 }); t.rotation.z = Math.PI / 2; put(g, t, 0, 0, .6); }
}
