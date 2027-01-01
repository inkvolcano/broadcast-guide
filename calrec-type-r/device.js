/* Calrec Type R: 3D models and the Guide() call. Text is in content.js, the screens are in typerui.js. Scale: 1/40 unit per mm.
   All positions are in mm, measured in the drawings and pictures of Calrec's Installation Manual (p. 11 to 42). */
{
const U = 1 / 40, run = (n, f) => Array.from({ length: n }, (_, i) => f(i)), INK = '#26282a', PLATE = '#c3c6c6';
const EXTRA = run(18, () => ({ k: 'ch', n: 'No Input', lv: -100, tr: 0, r: [0, 0] })), S0 = (() => { const s = TYPER.start(); s.f = [...s.f, ...EXTRA]; return s; })(), ui = s => { const u = s?.ui; if (!u) return S0; return { ...u, f: [...u.f.slice(0, 6), ...EXTRA] }; };
function build(k, id) {
  const b = BehringerParts(k, U, .31), { S, pl, metal, T } = b, scene = k.scene; b.light();
  const PX = TYPER.PX, LX = TYPER.LX, SX = TYPER.SX, ALU = metal('#b2b5b6', .42), CORNER = pl('#1c1d1e'), BOX = pl('#2a2b2d'), V3 = (x, y, z) => new T.Vector3(x, y, z);
  const put = (p, m, x, y, z) => k.put(p, m, x * U, y * U, z * U), Q = {};
  /* a face on any side of a group: N is outwards, Y is up on that face */
  const side = (p, N, Y, x, y, z) => { const g = new T.Group, X = Y.clone().cross(N); g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X, Y, N)); return put(p, g, x, y, z); };
  const back = (p, x, y, z) => side(p, V3(0, 1, 0), V3(0, 0, 1), x, y, z), flank = (p, s, x, y, z) => side(p, V3(s, 0, 0), V3(0, 0, 1), x, y, z);
  const dark = c => ({ ...S(c), flat: 1 });
  /* live, see-through drawing over a part of a panel */
  const live = (P, x0, y0, x1, y1, z, res, f) => { const s = k.screen((x1 - x0) * U, (y1 - y0) * U, Math.round((x1 - x0) * res), (g, W, H, a) => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); g.save(); g.scale(W / (x1 - x0), H / (y1 - y0)); g.translate(-x0, -y0); f(g, ui(a)); g.restore(); }); s.material.transparent = true; s.material.depthWrite = false; s.raycast = () => {}; P.put(s, (x0 + x1) / 2, (y0 + y1) / 2, z); return s; };
  const rr = (g, x, y, w, h, r, c) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fillStyle = c; g.fill(); };
  const word = (g, t, x, y, h, c = '#111') => t.split('|').forEach((q, i, l) => { g.fillStyle = c; g.font = `500 ${h}px Barlow,Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q, x, y + .2 + (i - (l.length - 1) / 2) * h); });
  /* small hardware */
  const knob = () => [S(b.cyl(6.8, .5, pl('#141414'))), S(b.cyl(5.4, 11.5, pl('#161617'), 5), .4), S({ geometry: b.join(run(18, i => { const a = i * Math.PI / 9, m = b.box(.8, .8, 10, pl('#fff')); m.geometry.translate(Math.sin(a) * 5.3 * U, Math.cos(a) * 5.3 * U, 0); return m.geometry; })), material: pl('#121213') }, 1), S(b.cyl(4.1, .5, metal('#a7abb4', .35), 3.8), 11.9)];
  const hex = r => run(6, i => [Math.sin(i * Math.PI / 3) * r, Math.cos(i * Math.PI / 3) * r]);
  const skrew = (r = 2.6) => [S(b.cyl(r, .7, metal('#b6b9b9', .4), r * .8)), dark(b.shapeMesh(hex(r * .45), .05, pl('#222')))].map((l, i) => { if (i) l.geo.translate(0, 0, .72 * U); return l; });
  const rj = (rot = 0, w = 16, h = 14.4) => b.rj45(rot, w, h), hole = r => [dark(b.cyl(r, .06, pl('#070707')))];
  const dip = () => [S(b.box(20.6, 5.2, 1, pl('#111213'))), dark(b.box(18.6, 3, .06, pl('#050505'))), S({ geometry: b.join(run(8, i => b.box(1.3, 1.4, 1, pl('#fff')).geometry.translate((i - 3.5) * 2.3 * U, -.7 * U, .4 * U))), material: pl('#e8e8e6') }, .8)].map((l, i) => { if (i == 1) l.geo.translate(0, 0, 1.02 * U); return l; });
  /* aluminium frame with black corners; the top of the plate is z = 0 */
  const frame = (g, w, h, d, pid) => { const m = put(g, b.rbox(w - 1, h - 1, d, 1.6, ALU, .5), 0, 0, -d - .2); for (const x of [-1, 1]) for (const y of [-1, 1]) put(g, b.rbox(6.4, 6.4, d + .9, 1.4, CORNER, .5), x * (w / 2 - 3.2), y * (h / 2 - 3.2), -d - .5); k.part(pid, m, { zoom: 11 }); };
  const slotM = (w, h) => b.shapeMesh([...run(9, i => [Math.cos(i * Math.PI / 8) * w / 2, h / 2 - w / 2 + Math.sin(i * Math.PI / 8) * w / 2]), ...run(9, i => [-Math.cos(i * Math.PI / 8) * w / 2, -h / 2 + w / 2 - Math.sin(i * Math.PI / 8) * w / 2])], .05, pl('#08090a'));

  /* ---- 6-wide fader panel ---- */
  function faderPanel(p, n0) {
    const g = p, W = 248, H = 392, F = b.panel(g, 'left', W, H, 1, 0, 0, 0); frame(g, W, H, 23, 'f-body');
    F.print(4, 3.4, W - 4, H - 3.4, PLATE, (c, L) => { PX.col.forEach(x => { L.area(x - 1.9, PX.slot[0] - .3, x + 1.9, PX.slot[1] + .3, '#1a1b1c', 1.8); PX.sc.forEach(([v, y]) => { L.wire([[x - 7.4, y], [x - 1.9, y]], .4, INK); L.t(v == -100 ? '∞' : Math.abs(v), x - 8.6, y, 3.2, INK, 'right'); }); }); L.t('CALREC', 124, PX.name - 2, 11, INK); L.t('TYPE R', 137, PX.name + 7, 5.2, INK); }, 7);
    F.many(null, PX.cs, skrew()); F.many(null, PX.col.flatMap(x => PX.scr.map(y => [x, y])), skrew(2.3));
    const cols = y => PX.col.map(x => [x, y]), tft = () => [S(b.rbox(24, 24, .5, 1.4, pl('#0a0a0b'), .1)), { ink: 1, geo: new T.PlaneGeometry(22 * U, 22 * U).translate(0, 0, .55 * U), mat: new T.MeshBasicMaterial({ color: '#111113' }) }];
    F.many('f-up', cols(PX.up), tft(), { zoom: 6 }); F.many('f-lo', cols(PX.lo), tft(), { zoom: 6 });
    const cap = (w, h, d) => [S(b.rbox(w + 1.6, h + 1.6, .8, 1.2, pl('#101011'), .1)), S(b.rbox(w, h, d, 1.1, pl('#c9c9d2'), .5))];
    F.many('f-r', PX.col.flatMap(x => [[x - 8, PX.r], [x + 8, PX.r]]), cap(8.4, 8.4, 3.2), { zoom: 5, press: .03 }); F.many('f-rot', cols(PX.rot), knob(), { zoom: 5, press: .03 }); PX.f.forEach((y, i) => F.many('f-f' + (i + 1), cols(y), cap(16.2, 11.2, 3.6), { zoom: 5, press: .03 }));
    live(F, 20, PX.up - 11.5, 228, PX.up + 11.5, .75, 8, (c, st) => PX.col.forEach((x, i) => { c.save(); c.translate(x - 11, PX.up - 11); c.scale(22 / 96, 22 / 96); TYPER.upper(c, st, n0 + i); c.restore(); }));
    live(F, 20, PX.lo - 11.5, 228, PX.lo + 11.5, .75, 8, (c, st) => PX.col.forEach((x, i) => { c.save(); c.translate(x - 11, PX.lo - 11); c.scale(22 / 96, 22 / 96); TYPER.lower(c, st, n0 + i); c.restore(); }));
    const LIT = TYPER.LIT, key = (c, x, y, w, h, col, t, z) => { if (col != LIT.off) rr(c, x - w / 2, y - h / 2, w, h, .9, col); if (t) word(c, t, x, y, z); };
    live(F, 20, 52, 228, 119, 3.8, 6, (c, st) => PX.col.forEach((x, j) => { const i = n0 + j, f = st.f[i], con = st.con != null; [-8, 8].forEach((d, q) => key(c, x + d, PX.r, 7.6, 7.6, f.r[q] ? LIT.red : LIT.off)); key(c, x, PX.f[0], 15.4, 10.4, (con ? f.k == 'ch' && (f.rc ?? f.r[0]) && i != st.con : st.acc == i) ? LIT.acc : LIT.off, 'Access', 4.1); key(c, x, PX.f[1], 15.4, 10.4, st.f2 == 'TB' ? (f.tb ? LIT.tb : LIT.off) : st.con == i ? LIT.con : LIT.off, st.f2 == 'TB' ? 'TB' : 'Cntrib', 4.1); }));
    live(F, 20, 316, 228, 348, 3.9, 6, (c, st) => PX.col.forEach((x, j) => { const f = st.f[n0 + j]; key(c, x, PX.f[2], 15.4, 10.4, f.cut ? LIT.red : LIT.off, 'Start|Stop', 4); key(c, x, PX.f[3], 15.4, 10.4, f.pfl ? LIT.grn : LIT.off, 'PFL', 4.1); }));
    /* motor faders, they follow the working copy below the model */
    const waist = run(33, i => { const t = i / 32 * Math.PI * 2, y = Math.sin(t) * 11; return [Math.sign(Math.cos(t)) * Math.min(6.9, Math.abs(Math.cos(t)) ** .35 * (5.4 + 1.5 * (y / 11) ** 2)), y]; }).slice(0, 32);
    PX.col.forEach((x, j) => { const c = new T.Group, q = new T.Group; put(c, b.box(2.6, 8, 5, metal('#888b8c', .4)), 0, 0, 2.4); put(c, b.extrude(b.shape(waist), 8.6, pl('#19191b'), 1.6), 0, 0, 4.8); put(c, b.rbox(9.6, 6.6, .5, 3, pl('#37383c'), .1), 0, 0, 13.2); const m = put(c, b.box(12.6, .55, .1, pl('#e9e9e9')), 0, 0, 13.75); m.castShadow = false; put(F.f, q, 0, 0, 0); q.add(c); k.part('f-fad', q, { zoom: 8, press: 0 }); q.position.set(...F.P(x, PX.sc[2][1]), 0); const mv = s => { c.position.y = (PX.sc[2][1] - TYPER.fy(ui(s).f[n0 + j].lv)) * U; }; k.screens.push(mv); mv(); });
    /* box below, wedge-shaped so that it stands level on the desk */
    const y0 = H / 2 - 48, y1 = H / 2 - 369, bx = b.extrude(b.shape([[0, y0], [0, y1], [11, y1], [39.4, y0]]), 212, BOX, .6); bx.geometry.rotateY(Math.PI / 2); put(g, bx, -106, 0, -23.3); k.part('f-body', bx, { zoom: 11 });
    for (const x of [-92, 92]) for (const [d, z] of [[68, 37.7], [356, 12.2]]) { const f = put(g, b.cyl(6.4, 5, pl('#141415'), 7.2), x, H / 2 - d, -23.3 - z - 3.2); k.part('f-feet', f, { zoom: 6 }); }
    const R = b.panel(back(g, 0, y0 + .15, -43), 'left', 212, 39, 1, 0, 0, 0), X = v => 230 - v, vx = [98.8, 104.6, ...run(21, i => 134.8 + i * 6), 285.1, 290.9].map(v => v - 91.2);
    R.print(4, 1, 208, 38.6, '#2a2b2d', (c, L) => { const t = (a, x, y, z = 2.5, al = 'center') => L.t(a, x, y, z, '#e6e6e4', al); t('PoE+ (Core)', X(75), 25.4); t('Panel ID', X(106), 25.4); run(8, i => t(128 >> i, X(106) + (i - 3.5) * 2.3, 19.6, 1.25)); t('1', X(94), 13.4, 2); t('0', X(94), 17, 2); });
    R.one('f-poe', X(75), 14.2, rj(180), { zoom: 5 }); R.one('f-id', X(106), 15.4, dip(), { zoom: 4 }); R.many('f-vent', vx.map(x => [x - 0, 32.4]), [dark(slotM(2.7, 8.6))], { zoom: 9 });
    const E = b.panel(back(g, 0, H / 2 - .3, -11.5), 'left', W, 23, 1, 0, 0, 0); E.many('f-vent', vx.map(x => [x + 18, 19.9]), [dark(slotM(2.7, 5.6))], { zoom: 9 });
    for (const s of [-1, 1]) { const Fk = b.panel(flank(g, s, s * 106.1, (y0 + y1) / 2, -43), 'left', 321, 39.4, 1, 0, 0, 0); const P = []; for (let r = 0; r < 6; r++) for (let i = 0; i < 46; i++) { const d = 12 + i * 6.4 + (r % 2) * 3.2, dep = 5 + r * 5.2; if (dep < 11 + (1 - d / 321) * 28.4 - 4 && d < 311) P.push([s > 0 ? 321 - d : d, dep]); } Fk.many('f-vent', P, hole(1.7), { zoom: 9 }); }
    return F;
  }

  /* ---- soft panels: q = 1 large, 0 small ---- */
  function softPanel(g, big, lay, own) {
    const [W, H] = big ? [248, 227] : [182, 157], D = 23, M = big ? LX : SX, pre = big ? 'l' : 's', F = b.panel(g, 'left', W, H, 1, 0, 0, 0); frame(g, W, H, D, pre + '-body');
    F.print(4, M.split, W - 4, H - 3.4, PLATE, (c, L) => { L.t('TYPE R', big ? 230 : 166, big ? 177 : 124, 5, INK); L.rot('CALREC', big ? 13.6 : 11.6, big ? 199 : 136, big ? 8.4 : 6.4, INK, -Math.PI / 2); }, 7);
    const s = M.scr, gl = F.put(b.rbox(W - 8, M.split - 3.6, .9, 1, pl('#0a0a0b'), .2), W / 2, (M.split + 3.4) / 2, 0);
    const sc = new T.Group; sc.add(gl); F.f.add(sc); const cv = k.screen(s[2] * U, s[3] * U, big ? 1280 : 1024, (c, w, h, a) => { const st = ui(a); c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.scale(w / (big ? 1280 : 1024), h / (big ? 800 : 600)); const l = own ? st[big ? 'lsp' : 'ssp'] : lay; big ? TYPER.lsp(c, st, [], l) : TYPER.ssp(c, st, [], l); c.restore(); }); put(sc, cv, s[0] + s[2] / 2 - W / 2, H / 2 - s[1] - s[3] / 2, 1.05); k.part(pre + '-scr', sc, { zoom: 10, press: 0 });
    const kn = big ? LX.k.map(x => [x, LX.ky]) : [SX.k], bt = big ? LX.k.map(x => [x, LX.by]) : [SX.b];
    F.many(pre + '-knob', kn, knob(), { zoom: 5, press: .03 }); F.many(pre + '-btn', bt, [S(b.rbox(18.8, 18.8, .8, 1.3, pl('#101011'), .1)), S(b.rbox(17, 17, 3.6, 1.2, pl('#c9c9d2'), .5))], { zoom: 5, press: .03 });
    live(F, big ? 20 : 90, bt[0][1] - 10, big ? 228 : 116, bt[0][1] + 10, 3.95, 5, (c, st) => bt.forEach(([x, y], i) => { const l = own ? st[big ? 'lsp' : 'ssp'] : lay, col = TYPER.litc(st, TYPER.active(st, l, i)); if (col != TYPER.LIT.off) rr(c, x - 8.1, y - 8.1, 16.2, 16.2, 1, col); }));
    /* box on the back */
    const bw = big ? 169 : 170, by = big ? [54, 178] : [19, 141], bh = by[1] - by[0], cy = H / 2 - (by[0] + by[1]) / 2, bx = put(g, b.rbox(bw, bh, 24, 1.2, BOX, .4), 0, cy, -D - 24.2); k.part(pre + '-body', bx, { zoom: 11 });
    const R = b.panel(back(g, 0, H / 2 - by[0] + .12, -D - 12.2), 'left', bw, 24, 1, 0, 0, 0), X = v => W / 2 + bw / 2 - v, c = big ? [66, 102, 130, 141] : [33, 69, 97, 108];
    R.print(3, .6, bw - 3, 23.4, '#2a2b2d', (g2, L) => { const t = (a, x, y, z = 2.3) => L.t(a, x, y, z, '#e6e6e4'); t('PoE+ (Core)', X(c[0]), 2.6); t('Panel ID', X(c[1]), 5.6); t('Setup', X(c[2]), 2.6); t('Reset', X(c[3]), 2.6); run(8, i => t(128 >> i, X(c[1]) + (i - 3.5) * 2.3, 13.4, 1.25)); t('1', X(c[1]) + 13, 8.2, 1.8); t('0', X(c[1]) + 13, 11, 1.8); });
    R.one('p-poe', X(c[0]), 13.2, rj(180), { zoom: 5 }); R.one('p-id', X(c[1]), 9.6, dip(), { zoom: 4 }); R.one('p-setup', X(c[2]), 7.4, [S(b.frame(8.4, 3.6, 1, .6, .8, metal('#b9bcbc', .4))), dark(b.box(7, 2.2, .1, pl('#070707'))), dark(b.box(5, .7, .16, pl('#444')))], { zoom: 4 }); R.one('p-reset', X(c[3]), 8.6, [S(b.ring(1.9, 1.2, .5, metal('#b9bcbc', .4))), dark(b.cyl(1.2, .1, pl('#111')))], { zoom: 4 });
    const P = []; for (let r = 0; r < 4; r++) for (let i = 0; i * 5.2 < bw - 14; i++) { const x = 7 + i * 5.2 + (r % 2) * 2.6, y = 4 + r * 4.6; if (x < bw - 6 && Math.abs(x - X(c[0])) > 11 && Math.abs(x - X(c[1])) > 15.5 && !(y < 12 && x > X(c[3]) - 6 && x < X(c[2]) + 8)) P.push([x, y]); } R.many(pre + '-vent', P, hole(1.5), { zoom: 9 });
    const R2 = b.panel(side(g, V3(0, -1, 0), V3(0, 0, 1), 0, H / 2 - by[1] - .12, -D - 12.2), 'left', bw, 24, 1, 0, 0, 0), E = b.panel(back(g, 0, H / 2 - .3, -D / 2), 'left', W, D, 1, 0, 0, 0); const dots = (w) => { const q = []; for (let r = 0; r < 4; r++) for (let i = 0; 7 + i * 5.2 + (r % 2) * 2.6 < w - 6; i++) q.push([7 + i * 5.2 + (r % 2) * 2.6, 4 + r * 4.8]); return q; };
    R2.many(pre + '-vent', dots(bw), hole(1.5), { zoom: 9 }); const vs = big ? [22.4, 28.4, ...run(23, i => 58.2 + i * 6), 219.6, 225.6] : run(19, i => 36.6 + i * 6); E.many(pre + '-vent', vs.map(x => [x, D - 3.1]), [dark(slotM(2.7, 5.6))], { zoom: 9 });
    for (const s of [-1, 1]) b.panel(flank(g, s, s * (bw / 2 + .12), cy, -D - 12.2), 'left', bh, 24, 1, 0, 0, 0).many(pre + '-vent', dots(bh), hole(1.5), { zoom: 9 });
    /* back plate: VESA holes; seen from behind x runs the other way */
    const Bk = b.panel(g, 'right', W, H, 1, 0, 0, -D - 24.4), vy = big ? [76, 151] : [40, 115], vx = big ? [86, 162] : [53, 129]; Bk.many('p-vesa', vx.flatMap(x => vy.map(y => [x, y])), [S(b.ring(3.4, 2, .4, metal('#a5a8a8', .4))), dark(b.cyl(2, .08, pl('#050505')))], { zoom: 8 });
    if (big) { const m = put(g, b.rbox(bw, 9, 2, .8, BOX, .2), 0, H / 2 - by[1] - 4.5, -D - 2.2); k.part('l-body', m); b.panel(g, 'right', W, H, 1, 0, 0, -D - 2.3).many(null, [[90, by[1] + 4.6], [158, by[1] + 4.6]], skrew(2.4)); }
    const Bf = b.panel(g, 'right', W, H, 1, 0, 0, -D - .9); { const m = put(g, b.box(W - 9, H - 9, .6, pl('#4b4e50')), 0, 0, -D - .6); k.part(pre + '-body', m); } Bf.many(null, big ? [[14, 14], [124, 10], [234, 14], [14, 113], [234, 113], [14, 213], [124, 217], [234, 213]] : [[60, 9], [122, 9], [60, 148], [122, 148]], skrew(2.2));
    return F;
  }
  const PAINT = metal('#4a4e52', .55);
  /* desk stand (Installation Manual p. 20 to 25): forked bracket on the VESA holes, and a flat base with two legs, or a riser behind the fader panel */
  function stand(g, W, H, big, y0, riser) {
    const s = new T.Group, h = big ? [76, 151] : [42, 117], b0 = (big ? 30 : 30), top = h[1] + 12, Y = v => v - H / 2; g.add(s);
    const fork = b.shape([[-55, Y(b0)], [55, Y(b0)], [55, Y(b0 + 22)], [46, Y(top)], [29, Y(top)], [18, Y(b0 + 40)], [-18, Y(b0 + 40)], [-29, Y(top)], [-46, Y(top)], [-55, Y(b0 + 22)]], h.flatMap(v => [-1, 1].map(q => b.slot(q * 37.5, Y(v), 4.6, 4.5))));
    put(s, b.extrude(fork, 2, PAINT, .3), 0, 0, -50.6); b.panel(s, 'right', W, H, 1, 0, 0, -50.7).many(null, h.flatMap(v => [-1, 1].map(q => [W / 2 + q * 37.5, H - v])), skrew(3.4)); k.part('stand', s, { zoom: 12 });
    /* the base lies flat: its own group, turned back to level */
    const f = new T.Group, tilt = TS - Math.PI / 2; put(g, f, 0, Y(b0), -49.6); f.rotation.x = -tilt; const flat = (pts, y, d = 2) => { const m = b.extrude(b.shape(pts), d, PAINT, .3); m.geometry.rotateX(-Math.PI / 2); return put(f, m, 0, y, 0); };
    const lv = y0 + b0 * Math.sin(TS) - 49.6 * Math.cos(TS), foot = (x, z) => { const c = put(f, b.cyl(6, 3, pl('#151516'), 5), x, -lv, -z); c.rotation.x = -Math.PI / 2; };
    if (riser) { flat([[-40, -3], [40, -3], [40, 46], [-40, 46]], -2); for (const q of [-1, 1]) { put(f, b.box(26, lv - 5, 2, PAINT), q * 30, -(lv - 1) / 2, -46); } put(f, b.box(86, 22, 2, PAINT), 0, -12, -46); flat([[-62, 44], [62, 44], [62, 66], [-62, 66]], -lv + 3); foot(-52, 56); foot(52, 56); }
    else { flat([[-55, -4], [55, -4], [60, 28], [84, 96], [58, 104], [30, 40], [-30, 40], [-58, 104], [-84, 96], [-60, 28]], -lv + 3); for (const q of [-1, 1]) { foot(q * 46, 6); foot(q * 70, 94); } }
    k.part('stand', f, { zoom: 12 });
  }
  const TF = 5 * Math.PI / 180, TS = 50 * Math.PI / 180;
  /* places a panel group: lower edge at y, z; tilt from the desk */
  const lay = (H, tilt, x, y, z, ry = 0) => { const o = new T.Group, g = new T.Group; put(scene, o, x, y, z); o.rotation.y = ry; o.add(g); g.rotation.x = tilt - Math.PI / 2; g.position.set(0, Math.sin(tilt) * H / 2 * U, -Math.cos(tilt) * H / 2 * U); return g; };
  if (id == 'c24') {
    run(4, i => { const x = (i - 1.5) * 248.6; faderPanel(lay(392, TF, x, 37.6, 196), i * 6); const g = lay(227, TS, x, 73, -197); softPanel(g, 1, ['eq', 'eg', 'rou', 'aux'][i], !i); stand(g, 248, 227, 1, 73, 1); });
    const m = lay(227, TS, 688, 14, -20, -.42); softPanel(m, 1, 'mon'); stand(m, 248, 227, 1, 14);
    const q = lay(157, TS, -648, 14, -20, .42); softPanel(q, 0, 'smo', 1); stand(q, 182, 157, 0, 14);
  }
  if (id == 'pan') {
    faderPanel(lay(392, TF, -270, 37.6, 160), 0); const g = lay(227, TS, 24, 14, 60); softPanel(g, 1, 'eq', 1); stand(g, 248, 227, 1, 14); const q = lay(157, TS, 286, 14, 60); softPanel(q, 0, 'gst', 1); stand(q, 182, 157, 0, 14);
  }
  if (id == 'c24' || id == 'pan') return;

  /* ==== 19-inch units; z = 0 is the middle ==== */
  const core = id == 'core', H = core ? 88 : 44, D = id == 'aes' ? 239 : 363, zf = D / 2, e = 483 / (core ? 2000 : 1600), at = (m, x, y, z) => put(scene, m, x, y, z), F = b.panel(null, 'left', 483, H, 1, 0, 0, zf), R = b.panel(null, 'right', 483, H, 1, 0, 0, -zf), NICK = metal('#9a9e9f', .42), LINE = '#dfe0de';
  const hull = at(b.box(430, H - 1, D - 3, pl('#222325')), 0, 0, -1.5); k.part('r-body', hull, { zoom: 14, at: 'top' });
  const hy = core ? [26, 342].map(y => H / 2 - y * e) : [22, 126].map(y => H / 2 - y * e);
  at(b.extrude(b.shape([[-241.5, -H / 2], [241.5, -H / 2], [241.5, H / 2], [-241.5, H / 2]], hy.flatMap(y => [-1, 1].map(s => b.slot(s * 233.2, y, 11.6, 9)))), 2.6, pl('#1d1e20'), .3), 0, 0, zf - 5);
  at(b.rbox(core ? 433 : 434, H - .4, 2.4, 1, ALU, .4), 0, 0, zf - 2.5);
  const fx0 = 25.4, fx1 = 457.6, tx = (L, a, x, y, h, al) => L.t(a, x * e, y * e, h, INK, al), led = (pid, x, y, c, on = 1) => F.led(pid, [[x * e, y * e]], on ? { g: '#3fe03a', y: '#ffce1f', r: '#ff3a30', a: '#ffce1f' }[c] : { g: '#4f6b4d', y: '#77693a', r: '#6d3a37' }[c], on, .95);
  const range = (a, n, d) => run(n, i => a + i * d), sm = core ? 2.4 : 2.1;
  /* light groups: analogue in rows of 8, AES in pairs of 4 */
  const [ya, yb, yc] = core ? [138, 163, 217] : [54, 74, 117], st = core ? 25 : 20, xa = core ? [213, 487] : [169, 389];
  const kinds = { core: ['a', 'e'], combo: ['a', 'e'], ana: ['a', 'a'], aes: ['e', 'e'] }[id];
  F.print(fx0, .6, fx1, H - .6, '#c9caca', (g, L) => {
    const up = core ? 17 : 13.5, up2 = core ? 33.5 : 26.5;
    kinds.forEach((q, j) => { const x = xa[j], l = range(x, 8, st), n0 = j && kinds[0] == q ? (q == 'a' ? 9 : 5) : 1, c = x + 3.5 * st, solo = kinds[0] != kinds[1];
      if (q == 'a') { l.forEach((v, i) => { tx(L, n0 + i, v, ya - up, sm); tx(L, n0 + i, v, yc - up, sm); L.wire([[v * e, (ya + 6.5) * e], [v * e, (yb - 6.5) * e]], .35, INK); }); if (solo || !j) { tx(L, '48V', l[0] - 14, ya, sm, 'right'); } if (solo) { tx(L, 'Analogue In', c, ya - up2, sm); tx(L, 'Analogue Out', c, yc - up2, sm); } }
      else { range(x + st / 2, 4, 2 * st).forEach((v, i) => { tx(L, n0 + i, v, ya - up, sm); tx(L, n0 + i, v, yc - up, sm); for (const s of [-1, 1]) L.wire([[(v + s * 3.5) * e, (ya + 6.5) * e], [(v + s * st / 2 - s * 2) * e, (yb - 6) * e]], .35, INK); }); tx(L, 'SRC', l[0] - (core ? 9 : 5), ya, sm, 'right'); tx(L, 'AES In', c, ya - up2, sm); tx(L, 'AES Out', c, yc - up2, sm); }
      if (q == 'e' || solo || !j) { tx(L, 'SIG', l[0] - 14 + (core && q == 'e' ? 2 : 0), yb, sm, 'right'); tx(L, 'SIG', l[0] - 14, yc, sm, 'right'); } });
    if (id == 'ana') { tx(L, 'Analogue In', 349, ya - up2, sm); tx(L, 'Analogue Out', 349, yc - up2, sm); }
    if (core) { tx(L, 'CALREC', 960, 285, 11.6); tx(L, 'TYPE R', 1058, 328, 5.6); tx(L, 'AoIP', 1255, 113, sm); ['Pri 1', 'Sec 1', 'Pri 2', 'Sec 2', 'Pres 1', 'Pres 2'].forEach((a, i) => tx(L, a, 1281, 138 + 25 * i, sm, 'left')); ['Recover', 'Fan Fail', 'PSU Fail', 'Twin Active', 'Active', 'OK', 'Pri'].forEach((a, i) => tx(L, a, 1380, 138 + 24.8 * i, sm, 'left')); tx(L, 'Headphones', 1558, 113, sm); tx(L, '1', 1512, 204, sm); tx(L, '2', 1604, 204, sm); tx(L, 'CORE', 1819, 43, 4.6); L.usb?.(1668 * e, 347 * e, 2.2, INK); tx(L, 'Setup', 1751, 350, sm); tx(L, 'Reset', 1816, 350, sm); }
    else { tx(L, 'CALREC', 768, 80, 9.6); tx(L, 'TYPE R', 846, 116, 4.6); tx(L, 'AoIP', 1004, 34, sm); tx(L, 'Pri', 1024, 54, sm, 'left'); tx(L, 'Sec', 1024, 74, sm, 'left'); ['PSU 1', 'PSU 2', 'Status'].forEach((a, i) => tx(L, a, 1104, 54 + 20 * i, sm, 'left')); tx(L, 'Setup', 1402, 133.5, sm); tx(L, 'Reset', 1453, 133.5, sm); tx(L, { combo: 'COMBO', ana: 'ANALOGUE', aes: 'AES' }[id], 1480, 34, 4.4, 'right'); if (id == 'combo') { tx(L, 'Headphones', 1248, 41, sm); tx(L, '1', 1211, 114, sm); tx(L, '2', 1285, 114, sm); } }
  }, 8);
  kinds.forEach((q, j) => { const l = range(xa[j], 8, st); (q == 'a' ? l : range(xa[j] + st / 2, 4, 2 * st)).forEach((x, i) => led(q == 'a' ? 'l-48' : 'l-src', x, ya, 'r', q == 'a' ? i < 2 : i == 3)); l.forEach(x => { led('l-sig', x, yb, 'g'); led('l-out', x, yc, 'g'); }); });
  const jack = [S(b.cyl(8.4, 1.6, metal('#b9b7ae', .35), 8)), S(b.ring(7.4, 3.3, 3.4, metal('#d2d0c6', .3)), 1.4), S(b.cyl(3.3, .2, pl('#060606')), 1.7), S(b.ring(3.3, 2.8, 3.5, metal('#6e5a35', .4)), 1.4)], reset = () => [S(b.ring(1.9, 1.3, .3, metal('#8e9191', .4))), dark(b.cyl(1.3, .1, pl('#0a0a0a')))];
  const ledrj = () => [...rj(180, 17, 14.6), { ...S(b.box(2.8, 1.8, .1, new T.MeshBasicMaterial({ color: b.lin('#3aa53a'), toneMapped: false })), 1.5, -6, -5.6), ink: 1 }, { ...S(b.box(2.8, 1.8, .1, new T.MeshBasicMaterial({ color: b.lin('#e0b52a'), toneMapped: false })), 1.5, 6, -5.6), ink: 1 }];
  if (core) {
    range(138, 4, 25).forEach((y, i) => { led('l-aoip', 1243, y, 'g', i < 2); led('l-aoip', 1268, y, 'y', i < 2); }); led('l-pres', 1268, 238, 'g'); led('l-pres', 1268, 263, 'g', 0);
    [['l-rec', 'g', 0], ['l-fan', 'r', 0], ['l-psu', 'r', 0], ['l-twin', 'g', 0], ['l-act', 'g', 1], ['l-ok', 'g', 1], ['l-pri', 'g', 1]].forEach(([p, c, on], i) => led(p, 1367, 138 + 24.8 * i, c, on));
    F.many('hp', [[1512 * e, 158 * e], [1604 * e, 158 * e]], jack, { zoom: 6 }); F.one('usb', 1667 * e, 318 * e, b.usbA(), { zoom: 5 }); F.one('setup', 1751 * e, 306 * e, ledrj(), { zoom: 5 }); F.one('reset', 1816 * e, 323 * e, reset(), { zoom: 4, press: .01 });
  } else { led('l-aoip', 995, 54, 'g'); led('l-aoip', 1015, 54, 'y'); led('l-aoip', 995, 74, 'g'); led('l-aoip', 1015, 74, 'y'); led('l-bpsu', 1094, 54, 'g'); led('l-bpsu', 1094, 74, 'g'); led('l-stat', 1094, 94, 'g'); if (id == 'combo') F.many('hp', [[1211 * e, 77 * e], [1285 * e, 77 * e]], jack, { zoom: 6 }); F.one('setup', 1402 * e, 102 * e, ledrj(), { zoom: 5 }); F.one('reset', 1453 * e, 112 * e, reset(), { zoom: 4, press: .01 }); }

  /* ---- back ---- */
  const trap = (w, h, s = 1.6) => [[-w / 2, h / 2], [w / 2, h / 2], [w / 2 - s, -h / 2], [-w / 2 + s, -h / 2]].reverse();
  const dsub = () => { const w = 13 * 2.77 + 3.4, P = []; [13, 12].forEach((m, j) => { for (let i = 0; i < m; i++) P.push([(i - (m - 1) / 2) * 2.77, j ? -1.42 : 1.42]); }); return [S(b.shapeMesh(trap(w + 1.6, 9.8), 5, NICK)), S(b.shapeMesh(trap(w, 8.3), .15, pl('#1b1c1d')), 5), { ...S({ geometry: b.join(P.map(([x, y]) => b.cyl(.72, .1, pl('#fff')).geometry.translate(x * U, y * U, 0))), material: pl('#d9d9d4') }, 5.15), flat: 1 }, S({ geometry: b.join([-1, 1].map(s => b.shapeMesh(hex(2.8), 5, pl('#fff')).geometry.translate(s * 23.5 * U, 0, 0))), material: NICK }), { ...S({ geometry: b.join([-1, 1].map(s => b.cyl(1.3, .1, pl('#fff')).geometry.translate(s * 23.5 * U, 0, 0))), material: pl('#111') }, 5.05), flat: 1 }]; };
  const gang = n => [S(b.rbox(n * 15.8 + 1.4, 14, 1.6, .5, NICK, .2)), ...run(n, i => rj(0, 14.8, 13.4).map(l => { l.geo.translate((i - (n - 1) / 2) * 15.8 * U, 0, 1.4 * U); return l; })).flat()], stack = (l = 0) => [S(b.rbox(17.4, 28, 1.6, .5, NICK, .2)), ...rj(180, 15.4, 13.2).map(l => { l.geo.translate(0, 6.9 * U, 1.4 * U); return l; }), ...rj(0, 15.4, 13.2).map(l => { l.geo.translate(0, -6.9 * U, 1.4 * U); return l; }), ...(l ? [['#e0b52a', -5.6], ['#3aa53a', 5.6]].map(([c, x]) => ({ ...S(b.box(2.6, 1.6, .1, new T.MeshBasicMaterial({ color: b.lin(c), toneMapped: false })), 2.95, x, 12.4), ink: 1 })) : [])];
  const G4 = { core: [['Analogue In', '1-8', 'a', 1, 'b-ain'], ['Analogue Out', '1-8', 'a', 1, 'b-aout'], ['AES In', '1-4', 'e', 1, 'b-ein'], ['AES Out', '1-4', 'e', 1, 'b-eout']], ana: [['Analogue In', '1-8', 'a', 1, 'b-ain'], ['Analogue In', '9-16', 'a', 9, 'b-ain'], ['Analogue Out', '1-8', 'a', 1, 'b-aout'], ['Analogue Out', '9-16', 'a', 9, 'b-aout']], aes: [['AES In', '1-4', 'e', 1, 'b-ein'], ['AES In', '5-8', 'e', 5, 'b-ein'], ['AES Out', '1-4', 'e', 1, 'b-eout'], ['AES Out', '5-8', 'e', 5, 'b-eout']] }[id == 'combo' ? 'core' : id];
  const gx = core ? [298, 589, 880, 1171] : [238, 471, 704, 937], ro = core ? 0 : -2, y1 = core ? 237 : 42, y2 = core ? 305 : 97, px = core ? [1625, 1800] : [1300, 1440], py = core ? 280 : 78, dp = core ? 65 : 52.5;
  R.print(fx0, .6, fx1, H - .6, '#1b1c1e', (g, L) => { const t = (a, x, y, h = sm, al) => L.t(a, x * e, y * e, h, LINE, al), w = l => L.wire(l.map(([x, y]) => [x * e, y * e]), .45, LINE);
    gx.forEach((x, i) => { const [n, r, q, a] = G4[i], hw = core ? 141 : 113, yl = core ? 275 : 74, yb2 = core ? 348 : 132, yt = core ? 259 : 60; run(4, j => t(q == 'a' ? `${a + 2 * j}/${a + 2 * j + 1}` : a + j, x + (j - 1.5) * dp, yl)); t(r, x, core ? 338 : 124); const m = (core ? 52 : 46) + n.length * (core ? 5.6 : 4.8); t(n, x - hw + 20, yb2, sm, 'left'); w([[x - hw, yt], [x - hw, yb2], [x - hw + 15, yb2]]); w([[x - hw + m + 8, yb2], [x + hw, yb2], [x + hw, yt]]); });
    const box = (x0, y0, x1, y2) => w([[x0, y0], [x1, y0], [x1, y2], [x0, y2], [x0, y0]]); core ? box(130, 26, 150, 171) : box(104, 20, 119, 137); L.rot('Serial Number:', (core ? 122 : 98) * e, (core ? 128 : 105) * e, sm, LINE, -Math.PI / 2);
    if (core) { [['AoIP 1', 397], ['AoIP 2', 688]].forEach(([a, x]) => { t(a, x, 42); L.rot('Sec', (x - 47) * e, 86 * e, sm, LINE, -Math.PI / 2); L.rot('Pri', (x - 47) * e, 145 * e, sm, LINE, -Math.PI / 2); }); t('Sync', 1025, 41); t('1', 927, 83); t('2', 927, 147); t('In', 973, 184); t('Out', 1077, 184); L.usb?.(1199 * e, 127 * e, 2.4, LINE); t('Surface', 1420, 38); run(4, i => { t(i + 1, 1333 + 58.3 * i, 55); t(i + 5, 1333 + 58.3 * i, 183); }); t('Debug', 1657, 106); t('Pri/Sec', 1799, 135); [['1-6', 1366], ['7-12', 1474]].forEach(([a, x]) => { t('GPI ' + a, x, 213); t('GPO ' + a, x, 348); }); }
    else { t('GPI 1-6', 1093, 26); t('GPO 1-6', 1093, 130); L.rot('Sec', 1141 * e, 53 * e, sm, LINE, -Math.PI / 2); L.rot('Pri', 1141 * e, 104 * e, sm, LINE, -Math.PI / 2); t('AoIP', 1180, 130); }
    px.forEach((x, i) => { const y = core ? 316 : 106, dx = core ? 36 : 29; ['Power In', 'AC ~', 'PSU ' + (i + 1)].forEach((a, j) => t(a, x + dx, y + j * (core ? 14.4 : 11.5), sm, 'left')); const X = x + (core ? -66 : -53), Y = core ? 231 : 38; g.beginPath(); g.arc(L.X(X * e), L.Y(Y * e), 3 * L.s, 0, 7); g.strokeStyle = LINE; g.lineWidth = .4 * L.s; g.stroke(); const m = (a, c, d, f) => L.wire([[X * e + a, Y * e + c], [X * e + d, Y * e + f]], .4, LINE); m(0, -1.9, 0, .2); m(-1.7, .2, 1.7, .2); m(-1.1, 1, 1.1, 1); m(-.5, 1.8, .5, 1.8); });
  }, 8);
  G4.forEach((q, i) => { R.one(q[4], gx[i] * e, y1 * e, gang(4), { zoom: 7 }); R.one(q[4], gx[i] * e, y2 * e, dsub(), { zoom: 7 }); });
  const iec = () => { const a = Math.PI * 138 / 180, fl = b.shapeMesh([[-24, -4.4], [-12.4, -11.5], [12.4, -11.5], [24, -4.4], [24, 4.4], [12.4, 11.5], [-12.4, 11.5], [-24, 4.4]], 2, pl('#101011')); return [...b.turned([S(fl), ...b.iec().map(l => { l.geo.translate(0, 0, 2 * U); return l; }), S({ geometry: b.join([-19.4, 19.4].map(v => b.shapeMesh(hex(3.4).map(([x, y]) => [x + v, y]), 4, pl('#fff')).geometry)), material: metal('#a7abac', .35) }, 2)], a - Math.PI / 2)]; }, clip = () => b.turned([S(b.bar([[-1, 15.6, 5], [-13.6, 14, 9], [-13.6, 9, 16], [-7, 7, 20], [-7, -7, 20], [-13.6, -9, 16], [-13.6, -14, 9], [-1, -15.6, 5]], .9, metal('#c9cccb', .3), 3))], Math.PI * 138 / 180);
  px.forEach((x, i) => { const y = core ? 276 : 78; R.one('b-ac' + (i + 1), x * e, y * e, iec(), { zoom: 6 }); R.one('b-clip', x * e, y * e, clip(), { zoom: 6 }); });
  if (core) {
    R.one('b-a1', 397 * e, 115 * e, stack(1), { zoom: 6 }); R.one('b-a2', 688 * e, 115 * e, stack(1), { zoom: 6 });
    const bnc = [S(b.ring(6.8, 4.8, 1.4, metal('#5e6161', .4))), S(b.ring(4.8, 3.7, 8.5, metal('#a3a7a7', .35))), S(b.cyl(3.7, 4.6, pl('#d8d6cc'))), S(b.cyl(.7, 7, metal('#d9b45a'))), S(b.box(12, 1.7, 1.7, metal('#8c9090')), 5.6)]; R.many('b-win', [[973 * e, 83 * e], [973 * e, 147 * e]], bnc, { zoom: 6 }); R.many('b-wout', [[1077 * e, 83 * e], [1077 * e, 147 * e]], bnc, { zoom: 6 }); R.many(null, [950, 998, 1054, 1101].map(x => [x * e, 113 * e]), skrew(2.1));
    R.one('b-usb', 1200 * e, 155 * e, b.usbA(), { zoom: 5 });
    R.one('b-surf', 1420.5 * e, 120 * e, [S(b.rbox(60, 26.4, 1.6, .5, NICK, .2)), ...run(8, i => rj(i < 4 ? 180 : 0, 13.6, 12.2).map(l => { l.geo.translate((i % 4 - 1.5) * 14.08 * U, (i < 4 ? 6.3 : -6.3) * U, 1.4 * U); return l; })).flat()], { zoom: 7 });
    const pins = run(24, i => [(i % 8 - 5) * 1.9, (1 - (i / 8 | 0)) * 1.9]); R.one('b-dbg', 1657 * e, 150 * e, [S(b.rbox(26, 9.6, 3.6, 1.2, NICK, .3)), dark(b.rbox(23, 7.4, .1, .8, pl('#d6d6d2'), 0)), { ...S({ geometry: b.join([...pins.map(([x, y]) => b.box(.8, .8, .05, pl('#fff')).geometry.translate(x * U, y * U, 0)), b.box(4.4, .5, .05, pl('#fff')).geometry.translate(8.4 * U, 0, 0), b.box(.5, 4.4, .05, pl('#fff')).geometry.translate(8.4 * U, 0, 0)]), material: pl('#151515') }, 3.8), flat: 1 }, S({ geometry: b.join([-1, 1].map(s => b.shapeMesh(hex(2.6), 4.4, pl('#fff')).geometry.translate(s * 16.2 * U, 0, 0))), material: NICK })].map((l, i) => { if (i == 1) l.geo.translate(0, 0, 3.65 * U); return l; }), { zoom: 5 });
    R.one('b-ps', 1799 * e, 160 * e, [S(b.box(8.2, 4.6, .8, metal('#8d9091', .4))), S(b.box(6, 2.6, .2, pl('#0b0b0c')), .75), S(b.box(2.4, 2.2, 2.2, pl('#3a3b3d')), .8, -1.4, 0)], { zoom: 4 });
    R.one('b-gpi', 1366 * e, 280 * e, stack(), { zoom: 6 }); R.one('b-gpi', 1474 * e, 280 * e, stack(), { zoom: 6 });
  } else { R.one('b-gpi', 1093 * e, 78 * e, stack(), { zoom: 6 }); R.one('b-a1', 1180 * e, 78 * e, stack(1), { zoom: 6 }); }
  /* the core blows its air out at the right side, through one fan */
  if (core) for (const s of [-1, 1]) { const P = b.panel(flank(scene, s, 0, 0, 0), 'left', D, H, 1, 0, 0, 0); P.f.parent.position.x = s * 215.1 * U; P.f.parent.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V3(0, 0, -s), V3(0, 1, 0), V3(s, 0, 0))); const q = []; for (let j = 0; j < 11; j++) for (let i = 0; i < 12; i++) { const x = (i - 5.5) * 6.6 + (j % 2) * 3.3, y = (j - 5) * 6; if (Math.hypot(x, y) < 37) q.push([D / 2 + x, H / 2 + y]); } P.many(s > 0 ? 'r-fan' : 'r-vent', q, hole(2.3), { zoom: 9 }); }
}
const deskV = { over: { n: 'Whole console', az: -20, el: 34, d: 41, t: [.6, .4, -.6] }, top: { n: 'From above', az: 0, el: 62, d: 33, t: [0, 1.5, -1] }, one: { n: 'Fader panel and screen', az: -10, el: 38, d: 17, t: [-9.3, 2.4, -2.6] }, mon: { n: 'Monitor panel', az: -24, el: 42, d: 10, t: [17.4, 2.4, -2] }, sm: { n: 'Small soft panel', az: 24, el: 42, d: 8.5, t: [-16.4, 1.8, -1.6] }, back: { n: 'Back', az: 160, el: 24, d: 38, t: [0, .6, -2] } };
const panV = { over: { n: 'The three panels', az: -14, el: 38, d: 22, t: [-.2, .8, -.6] }, f: { n: 'Fader panel', az: 0, el: 78, d: 16.5, t: [-6.75, 1.3, -.9] }, l: { n: 'Large soft panel', az: 0, el: 40, d: 9.6, t: [.6, 2.4, -.2] }, s: { n: 'Small soft panel', az: 0, el: 40, d: 7.4, t: [7.15, 1.8, .2] }, fb: { n: 'Fader panel, back', az: 172, el: 12, d: 9.6, t: [-6.75, 1, -5] }, lb: { n: 'Soft panels, back', az: 170, el: 22, d: 13.5, t: [3.6, 2.2, -2] } };
const rackV = (d, z) => ({ front: { n: 'Front', az: -16, el: 16, d, t: [0, 0, 0] }, fl: { n: 'Lights', az: 0, el: 0, d: 7.6, t: [-3.3, 0, z] }, fr: { n: 'Right side of the front', az: 0, el: 0, d: 7.6, t: [3.4, 0, z] }, rear: { n: 'Back', az: 164, el: 16, d, t: [0, 0, 0] }, rl: { n: 'Back, audio sockets', az: 180, el: 0, d: 8.6, t: [2.6, 0, -z] }, rr: { n: 'Back, network and power', az: 180, el: 0, d: 7, t: [-3.4, 0, -z] } });
const rack = (id, n, intro, z, h) => ({ id, n, over: { title: 'Calrec Type R ' + n, intro, dist: 18, center: [0, 0, 0], floor: -h / 80 - .02, views: rackV(18, z), modelNote: NOTE_R, unsure: UNSURE_R } });
const all = [
  { id: 'c24', n: '24-fader console', over: { title: 'Calrec Type R', intro: INTRO, dist: 41, center: [.6, .4, -.6], floor: 0, views: deskV, modelNote: NOTE_C, unsure: UNSURE_C } },
  { id: 'pan', n: 'Single panels', over: { title: 'Calrec Type R panels', intro: 'The three panels that make a Type R console: six faders, a large touch panel and a small touch panel. You can also see their backs.', dist: 22, center: [-.2, .8, -.6], floor: 0, views: panV, modelNote: NOTE_C, unsure: UNSURE_C } },
  rack('core', 'Core UR6500', 'The 2U rack unit that does all the sound work, for up to three consoles. It has its own inputs, outputs and contacts.', 4.6, 88),
  rack('combo', 'Combo I/O box AD6501', 'A 1U box with 8 microphone or line inputs, 8 line outputs, 4 AES inputs and 4 AES outputs. It talks to the core over the network.', 4.6, 44),
  rack('ana', 'Analogue I/O box AD6502', 'A 1U box with 16 microphone or line inputs and 16 line outputs. It talks to the core over the network.', 4.6, 44),
  rack('aes', 'AES I/O box JD6503', 'A 1U box with 8 AES inputs and 8 AES outputs. It talks to the core over the network.', 3, 44)];
Guide({ maker: 'Calrec', example: 'phantom power', manual: MANUAL, sources: SOURCES, start: { n: 'Pick a part', what: 'Drag to turn the console. Tap a button, screen or socket to read what it does. Below the model is a working copy of the Assist app and the panels.' }, groups: GROUPS, controls: CONTROLS, menus: MENUS, tasks: TASKS, gaps: GAPS, build, ...all[0].over, models: all.map((m, i) => i ? m : { ...m, over: {} }) });
}
