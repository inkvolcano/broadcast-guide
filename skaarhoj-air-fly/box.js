/* The small SKAARHOJ boxes: case, connection plate and page. Used by the ETH Link boxes, the Micro Fly and the Smart Tally.
   Millimetres. x = right, y = up, front towards +z. Sizes come from the technical drawings (Figure 1 of each manual), colours from the cover photos. */
const SkBoxCase = {
  small: { w: 57, h: 26, L: 86, r: 5.4, pr: 3.6, grooves: [5.4, 2.3, -2.3, -5.4], screws: [[-24, 0], [24, 0]], base: 0, top: 0, k: .1,
    ports: { earth: [-14.8, .8], usbmicro: [-13.9, -5.1], lan: [0, .8], dc: [13.5, 1.8], status: [10.7, -5.8], config: [15.6, -5.7], erase: [15.6, -8.6] } },
  big: { w: 81, h: 30.1, L: 126, r: 5.6, pr: 4.2, grooves: [8.85, 2.95, -2.95, -8.85], screws: [[-35, 9.4], [35, 9.4], [-35, -9.4], [35, -9.4]], base: 1.6, top: 34, k: .07,
    ports: { earth: [-25.4, -1.3], usbmicro: [-24.3, -7.2], lan: [-10.4, -1.3], dc: [3.1, -.2], status: [.25, -7.9], config: [5.3, -7.9], erase: [5.3, -10.7] } },
  /* the older SDI-B4 Link: same case, connectors drawn by the guide itself */
  sdib4: { w: 81, h: 30.1, L: 126, r: 5.6, pr: 4.2, grooves: [8.85, 2.95, -2.95, -8.85], screws: [[-35, 9.4], [35, 9.4], [-35, -9.4], [35, -9.4]], base: 1.6, top: 34, k: .07 },
  dual: { w: 81, h: 45.9, L: 126, r: 5.6, pr: 4.2, grooves: [14.75, 8.85, 2.95, -2.95, -8.85, -14.75], screws: [[-34.9, 17.5], [34.9, 17.5], [-34.9, -17.4], [34.9, -17.4]], base: 1.6, top: 34, k: .07,
    ports: { earth: [-15.1, .5], usbmicro: [-14.2, -5.5], lan: [-.3, .4], dc: [13.2, 1.5], status: [10.3, -6.1], config: [15.3, -6.1], erase: [15.3, -9] } }
};
function SkBoxBuild(k, D) {
  const C = SkBoxCase[D.box], T = k.T, s = C.k, P = HDParts(k, s), { rb, cy, bx, rg, pl, put } = P, H = P.HOLE, NI = P.NI, all = new T.Group; k.scene.add(all);
  const BLK = P.dark('#0e0f10', .7, { reflectivity: .1 }), RIM = P.dark('#0a0b0c', .6, { reflectivity: .1 }), BLUE = P.dark(D.body || '#00314f', .8, { reflectivity: 0 }), W = C.w, up = D.upright, hh = up ? W : C.h, body = new T.Group; all.add(body);
  body.position.y = (hh / 2 + C.base) * s; if (up) body.rotation.z = -Math.PI / 2;
  /* case: an extrusion with grooves along the sides, and a bulging frame on both ends */
  const bw = W - 3, bh = C.h - 3, prof = P.rr(bw, bh, C.r - 1.2, 0, 0, 8), side = (sg) => { const o = []; for (const y of (sg > 0 ? C.grooves.slice().reverse() : C.grooves)) { const a = .32 * (sg > 0 ? -1 : 1); o.push([sg * bw / 2, y + a], [sg * (bw / 2 - .55), y + a * .6], [sg * (bw / 2 - .55), y - a * .6], [sg * bw / 2, y - a]); } return o; };
  const pts = []; prof.forEach((p, i) => { const q = prof[(i + 1) % prof.length]; pts.push(p); if (p[0] < 0 && q[0] < 0 && p[1] > 0 && q[1] < 0) pts.push(...side(-1)); if (p[0] > 0 && q[0] > 0 && p[1] < 0 && q[1] > 0) pts.push(...side(1)); });
  if (C.top) { const add = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; add.push(p); if (p[1] > bh / 2 - .01 && q[1] > bh / 2 - .01 && p[0] > 0 && q[0] < 0) for (const x of [C.top, -C.top]) add.push([x + .3, bh / 2], [x + .2, bh / 2 - .5], [x - .2, bh / 2 - .5], [x - .3, bh / 2]); }); pts.splice(0, pts.length, ...add); }
  put(body, pl(pts, C.L - 16, BLUE), 0, 0, -(C.L - 16) / 2);
  const ends = [1, -1].map(d => { const e = new T.Group; e.position.z = d * C.L / 2 * s; if (d < 0) e.rotation.y = Math.PI; body.add(e);
    const lay = (z, i) => P.rr(W - 2 * i, C.h - 2 * i, C.r - i * .5, 0, 0, 10).map(p => [p[0], p[1], z]), rim = P.skin([lay(-9, 1), lay(-6.5, .55), lay(-4.5, .2), lay(-3, 0), lay(-1.6, .12), lay(-.6, .45), lay(-.1, .95), lay(.05, 1.45)], RIM); e.add(rim);
    put(e, rb(W - 3, C.h - 3, .12, C.pr + .2, H), 0, 0, .02); put(e, rb(W - 3.4, C.h - 3.2, D.plateOut && d > 0 ? 1.3 : .25, C.pr, (d > 0 ? D.front : D.rear) ? P.dark(d > 0 ? D.front : D.rear, .8, { reflectivity: 0 }) : BLK, .06), 0, 0, .1);
    for (const [x, y] of C.screws) { const g = P.cross(up || D.box == 'small' ? 2.9 : 2.7); put(e, g, x, y, D.plateOut && d > 0 ? 1.4 : .32); } return e; });
  if (C.base) for (const x of [-25.8, 25.6]) for (const z of [-1, 1]) { const f = cy(4.75, 1.9, k.mat('#0a0a0b', { roughness: .9, metalness: 0 }), { top: 3.6 }); f.rotation.x = Math.PI / 2; f.position.set(x * s, (C.base + 1.5) * s, z * (C.L / 2 - 13.7) * s); all.add(f); }
  const A = { k, T, s, P, all, body, C, up, z: D.plateOut ? 1.4 : .36, F: new T.Group, R: new T.Group };
  /* F and R: front and rear plate with x to the right and y up, also for the upright box */
  ends[0].add(A.F); ends[1].add(A.R); A.F.position.z = A.z * s; A.R.position.z = .36 * s; if (up) A.F.rotation.z = Math.PI / 2;
  A.part = (id, o, x, y, q = {}, rear) => { k.part(id, o, { zoom: 4.5, ...q }); return put(rear ? A.R : A.F, o, x, y, 0); };
  A.print = (t, x, y, h, q = {}, rear) => { const o = put(rear ? A.R : A.F, P.flat(P.text(t, h, { color: '#f2f4f5', w: 500, ...q })), x, y, .04); if (q.rot) o.rotation.z = q.rot; return o; };
  if (C.ports) SkBoxPorts(A, C.ports, D.prints); D.parts3d(A); P.finish(all); return A;
}
/* the plate with the network, power, Micro USB, light and buttons */
function SkBoxPorts(A, at, prints) {
  const { P, k, T, s } = A, { rb, cy, bx, rg, pl, put } = P, H = P.HOLE, NI = P.NI, CH = k.mat('#c9ccce', { metalness: .8, roughness: .32 }), on = (id, o, z = 5) => { const g = A.part(id, o, ...at[id], { zoom: z, el: .1, az: 0 }, 1); return g; };
  { const q = new T.Group; q.add(cy(3, 1.1, NI, { top: 2.5 })); put(q, cy(1.25, .06, H, { seg: 6 }), 0, 0, 1.1); on('earth', q); }
  { const q = new T.Group, v = [[-3.7, 1.4], [3.7, 1.4], [3.7, .4], [2.7, -1.3], [-2.7, -1.3], [-3.7, .4]].reverse(), f = m => v.map(p => p.map(c => c * m)); q.add(rb(8.6, 3.5, .1, .5, H)); q.add(pl(f(1), .5, CH)); put(q, pl(f(.84), .1, H), 0, 0, .5); put(q, bx(4.4, .5, .3, k.mat('#2a2c2f')), 0, .25, .55); on('usbmicro', q); }
  { const q = new T.Group; q.add(rb(16.6, 14, .3, .4, H)); q.add(P.holed(P.shape(P.rr(15.9, 13.3, .4)), [[[-6, 5], [6, 5], [6, -3], [3, -3], [3, -5.2], [-3, -5.2], [-3, -3], [-6, -3]].reverse()], 1.6, CH, .15)); put(q, rb(12.6, 11, .2, .2, H), 0, 0, .3); for (let i = 0; i < 8; i++) put(q, bx(.35, 2.6, .12, P.GOLD), -3.56 + i * 1.02, 3.5, .55); for (const x of [-5.4, 5.4]) put(q, bx(2.4, 1.3, .3, k.mat('#6f7463')), x * .98, -4.5, 1.4); on('lan', q, 4.4); }
  { const q = new T.Group; q.add(cy(5.7, 1.9, CH, { seg: 6 })); put(q, rg(4.7, 3.35, 3, CH), 0, 0, 1.4); for (let i = 0; i < 3; i++) put(q, rg(4.85, 4.4, .3, NI), 0, 0, 2.2 + i * .7); put(q, cy(3.35, .1, H), 0, 0, 1.95); put(q, cy(1.05, 1.6, CH), 0, 0, 2); on('dc', q); }
  { const q = new T.Group; q.add(cy(1, .1, H)); put(q, cy(.8, .12, P.ink('#7fe08a')), 0, 0, .06); on('status', q, 7); }
  { const q = new T.Group; q.add(rb(3.6, 2.7, .1, .5, H)); put(q, rb(2.6, 1.3, .3, .4, k.mat('#c9cdd0')), 0, 0, .05); on('config', q, 7); }
  { const q = new T.Group; q.add(cy(.65, .12, H)); put(q, rg(.85, .65, .05, k.mat('#3a3d40')), 0, 0, 0); on('erase', q, 7); }
  for (const p of prints || []) A.print(p[0], p[1], p[2], p[3], p[4], 1);
}
/* rotary switch with numbers around it */
function SkRotary(A, id, x, y, r, digits, start, pos) { const { P, k, T } = A, { cy, put, bx } = P, g = new T.Group, n = digits.length, B = P.dark('#1c1d1f', .5); g.add(cy(r + .25, .1, P.HOLE)); g.add(cy(r, .7, k.mat('#d9dad6', { roughness: .6, metalness: 0 })));
  [...digits].forEach((t, i) => { const a = start - i / n * Math.PI * 2, o = P.flat(P.text(t, r * (n > 10 ? .34 : .4), { color: '#4a4c4e', w: 500 })); o.rotation.z = a - Math.PI / 2; put(g, o, Math.cos(a) * r * .74, Math.sin(a) * r * .74, .72); });
  put(g, cy(r * .46, .5, k.mat('#a9aca9', { roughness: .5 })), 0, 0, .7); put(g, cy(r * .4, .05, k.mat('#8b8e8c')), 0, 0, 1.2); const ar = P.flat(P.shape ? pl2(P, [[-r * .3, r * .09], [r * .02, r * .09], [r * .02, r * .24], [r * .34, 0], [r * .02, -r * .24], [r * .02, -r * .09], [-r * .3, -r * .09]].reverse(), P.HOLE) : bx(1, 1, 1, P.HOLE)); ar.rotation.z = pos; put(g, ar, 0, 0, 1.22); return A.part(id, g, x, y, { zoom: 6 }); }
function pl2(P, p, m) { return P.pl(p, .06, m); }
/* DB25 socket. Pin 13 is top left, pin 25 is below it */
function SkDb25(A, id, x, y, n, off) { const { P, k, T } = A, { cy, put, rg, pl } = P, g = new T.Group, CH = k.mat('#c4c7c9', { metalness: .8, roughness: .32 }), f = (w, h, t, r) => { const a = w / 2, b = h / 2, o = []; [[a, b, -1], [a - t, -b, 1], [-a + t, -b, 1], [-a, b, -1]].reverse().forEach(q => o.push([q[0], q[1], r])); return SkCorners(o); };
  g.add(pl(f(40.9, 10.2, 2, 2.6), 1.3, CH, .3)); g.add(P.holed(P.shape(f(38.6, 8.6, 1.7, 2)), [f(36.6, 6.9, 1.4, 1.5).reverse()], 5.6, CH, .2)); g.add(pl(f(36.8, 7.1, 1.4, 1.5), 5, k.mat('#0c0c0d', { roughness: .6 })));
  for (let i = 0; i < 25; i++) { const t = i < 13, px = t ? -16.62 + i * 2.77 : -15.235 + (i - 13) * 2.77; put(g, rg(.92, .6, .05, k.mat('#2b2c2e')), px, t ? 1.42 : -1.42, 5.02); put(g, cy(.6, .06, P.HOLE), px, t ? 1.42 : -1.42, 5.02); }
  for (const d of [-1, 1]) { put(g, cy(3, 4.2, CH, { seg: 6 }), d * 23.5, 0, 0); put(g, rg(2.1, 1.25, .5, CH), d * 23.5, 0, 4.2); put(g, cy(1.25, .1, P.HOLE), d * 23.5, 0, 4.25); }
  return A.part(id, g, x, y, { zoom: 5 }); }
/* page */
function SkBoxPage(D) {
  const C = SkCommon({ name: D.name, d: 0, q: { dc: D.pc, usba: D.pc, earth: D.pe, noUsb: 1 } }), l = SkLink(D.link), cl = C.tasks.find(t => /^Clean/.test(t.n)), L = D.labels || {}, base = 'https://pid.skaarhoj.com/', p = D.pc;
  const R = { lan: { what: `Connects the ${D.short || 'unit'} to the network, for control over IP. A PoE switch powers it through the same cable.`, spec: [['Connector', 'RJ45, 100 Mbit Ethernet'], ['Power', 'PoE, IEEE 802.3af']], warn: 'Use only shielded Cat6 (STP) cables.' },
    usbmicro: { what: 'Connects to a computer with the program SKAARHOJ Discovery, to update the firmware or set the IP address.', warn: 'Unplug this cable for normal use. The unit can stop when the computer goes to sleep.' }, status: { what: D.status || 'For monitoring and debugging.', k: 'led colour kleur' }, config: { what: D.config, k: 'reset factory fabrieksinstellingen', go: 'adv' }, earth: {}, dc: {} };
  const rear = C.rear.filter(c => R[c.id]).map(c => ({ ...c, x: undefined, est: undefined, p, label: L[c.id] || 'No label pictured', go: { ip: 'net', updater: 'setip', updaterip: 'setip' }[c.go] || c.go, ...R[c.id], ...(c.id == 'earth' ? { p: [...new Set([].concat(p, D.pe))], what: 'The functional earth of the case, above the Micro USB port. Connect it to a suitable earth point with a short wire of at least 0.75 mm² (18 AWG).' } : {}), ...((D.over || {})[c.id] || {}) })).filter(c => !(D.no || []).includes(c.id));
  const V = D.view || {}, d = D.dist;
  return { title: 'SKAARHOJ ' + D.name, maker: 'SKAARHOJ', example: D.example, intro: D.intro, manual: { url: `${base}Manuals/SKAARHOJ_manual-${D.sku}.pdf`, name: D.name + ' User Manual (PDF)', date: D.date, offset: 1, size: D.mb },
    sources: [{ n: 'Data sheet: photo, sizes, parts', url: `${base}ext/SKAARHOJ_datasheet-${D.sku}.pdf` }, ...(D.sources || [])], dist: d, center: V.c || [0, 1.4, 0], floor: 0, views: V.v,
    extras: D.extras, groups: D.groups || [{ id: 'btn', n: D.groupName || 'Front', zoom: 5 }, { id: 'rear', n: D.rearName || 'Rear connections', zoom: 5 }],
    start: { n: 'Pick a part', what: D.start || 'Drag to turn the box. Tap a part to read what it is.' },
    controls: [...D.parts.map(c => ({ label: 'No label', g: 'btn', ...c })), ...rear, ...(D.no || []).includes('erase') ? [] : [{ id: 'erase', n: 'Erase button', label: 'No label pictured', g: 'rear', p, what: D.erase, k: 'reset firmware bricked wissen' }]],
    tasks: [...(D.tasks || []), ...l.tasks, { ...cl, n: D.clean || 'Clean the unit', p: [D.link.pg.clean, D.link.pg.clean + 1] }], menus: l.menus, modelNote: D.modelNote, unsure: D.unsure || [], gaps: [...(D.gaps || []), 'The maker’s logo on the case is left out of the model.'],
    build: k => (D.build || SkBoxBuild)(k, D) };
}
/* Smart Tally: 72 x 54 x 25 mm */
function SkSmart(k) {
  const T = k.T, s = .1, P = HDParts(k, s), { rb, cy, bx, rg, pl, put } = P, H = P.HOLE, NI = P.NI, all = new T.Group; k.scene.add(all); const Y0 = 17, BK = P.dark('#121314', .72, { reflectivity: .12 }), CH = k.mat('#c9ccce', { metalness: .8, roughness: .32 });
  /* two shells with a thin line between them; the hole goes through both */
  const circ = (x, y, r) => Array.from({ length: 40 }, (_, i) => { const a = -i / 40 * Math.PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), shell = (z, h) => { const g = P.holed(P.shape(P.rr(71.6, 53.6, 9.8, 0, 0, 12)), [circ(0, -5.1, 3.5)], h, BK, .9); g.rotation.x = -Math.PI / 2; g.position.y = (Y0 + z) * s; all.add(g); };
  shell(0, 13); shell(12, 13); { const g = rb(70.6, 52.6, .6, 9.4, H); g.rotation.x = -Math.PI / 2; g.position.y = (Y0 + 12.2) * s; const q = P.holed(P.shape(P.rr(70.8, 52.8, 9.4, 0, 0, 12)), [circ(0, -5.1, 3.5)], .5, H, 0); q.rotation.x = -Math.PI / 2; q.position.y = (Y0 + 12.25) * s; all.add(q); }
  const F = new T.Group, B = new T.Group, S = new T.Group, D = new T.Group; for (const g of [F, B, S, D]) all.add(g); F.position.set(0, (Y0 + 12.5) * s, 27 * s); B.position.set(0, (Y0 + 12.5) * s, -27 * s); B.rotation.y = Math.PI; S.position.set(36 * s, (Y0 + 12.5) * s, 0); S.rotation.y = Math.PI / 2; D.position.y = Y0 * s; D.rotation.x = Math.PI / 2;
  const at = (id, o, g, x, y, q) => { k.part(id, o, { zoom: 4.5, el: .1, az: 0, ...q }); return put(g, o, x, y, .02); };
  const win = (c, t) => { const g = new T.Group; g.add(rb(52, 15.5, .1, .4, H)); put(g, c ? P.glow(51.4, 14.9, .1, .3, c) : rb(51.4, 14.9, .1, .3, k.mat('#5d6063', { roughness: .4, metalness: 0 })), 0, 0, .04); if (t) put(g, P.flat(P.text(t, 8.4, { color: '#1c0204', w: 600 })), 0, 0, .2); return g; };
  at('front', win('#ff1f2e', 'Camera 1'), F, 0, -1, { zoom: 3 }); at('back', win(null), B, 0, -1, { zoom: 3 });
  /* connections, on the right seen from the front */
  { const q = new T.Group; q.add(rb(16.7, 14, .1, .4, H)); q.add(P.holed(P.shape(P.rr(16, 13.3, .4)), [[[-6, 3], [-3, 3], [-3, 5.2], [3, 5.2], [3, 3], [6, 3], [6, -5], [-6, -5]].slice().reverse()], .5, CH, 0)); put(q, rb(12.6, 11, .05, .2, H), 0, 0, .12); for (let i = 0; i < 8; i++) put(q, bx(.35, 2.6, .12, P.GOLD), -3.56 + i * 1.02, -3.5, .2); at('lan', q, S, 0, -1.5); }
  { const q = new T.Group; q.add(rb(11.7, 6.7, .08, 1, H)); const u = P.usbc(); u.scale.z = .12; put(q, u, 0, 0, .05); at('usbc', q, S, 14.1, 3.8, { zoom: 6 }); }
  { const q = new T.Group; q.add(cy(1, .1, H)); put(q, cy(.8, .12, P.ink('#7fe08a')), 0, 0, .06); at('status', q, S, -10.7, 4.8, { zoom: 7 }); }
  { const q = new T.Group; q.add(rb(3.6, 1.5, .08, .7, H)); put(q, rb(1.5, .8, .08, .3, k.mat('#8f9396')), 0, 0, .05); at('config', q, S, -15.7, 4.8, { zoom: 7 }); }
  { const q = new T.Group; q.add(cy(.6, .1, H)); put(q, rg(.75, .6, .06, k.mat('#2c2e31')), 0, 0, 0); at('erase', q, S, -15.7, 7.9, { zoom: 7 }); }
  /* bottom. D looks down: x to the right as seen from the front, y towards the rear is negative */
  { const q = new T.Group; for (const x of [-30, 30]) for (const y of [-21, 21]) { const m = new T.Group; m.add(rg(2.35, 1, .1, k.mat('#2a2c2e'))); put(m, cy(1, .06, H), 0, 0, 0); put(q, m, x, y, 0); } at('mag', q, D, 0, 0, { zoom: 2.6, el: -70 }); }
  { const q = new T.Group; q.add(rg(6.25, 3.5, .08, k.mat('#191a1c'))); at('hole', q, D, 0, 5.1, { zoom: 4, el: -70 }); }
  { const q = new T.Group; q.add(rg(3.2, 2.55, .15, CH)); q.add(cy(2.55, .08, H)); at('thread', q, D, 0, -7.2, { zoom: 5, el: -70 }); }
  put(D, rb(20.5, 8, .06, 1, P.dark('#1a1b1d', .8)), -15.7, 14.7, 0);
  { const q = new T.Group, M = P.dark('#0c0d0e', .5), kn = new T.Group; for (let i = 0; i < 48; i++) { const b = bx(.5, .5, 4.4, M), a = i / 48 * Math.PI * 2; b.rotation.z = a; put(kn, b, Math.cos(a) * 10.4, Math.sin(a) * 10.4, 2.7); } q.add(cy(10.4, 5, M)); q.add(kn); put(q, cy(3, 7, M), 0, 0, 5); for (let i = 0; i < 4; i++) put(q, rg(3.35, 2.9, .5, M), 0, 0, 6 + i * 1.2); const c = 4.2, a = 9.3; put(q, pl([[a, a - c], [a - c, a], [-a + c, a], [-a, a - c], [-a, -a + c], [-a + c, -a], [a - c, -a], [a, -a + c]], 1.9, M, .3), 0, 0, 12); at('shoe', q, D, 0, -7.2, { zoom: 3.4, el: -.2 }); k.extra('shoe', q); }
  P.finish(all); return all;
}
