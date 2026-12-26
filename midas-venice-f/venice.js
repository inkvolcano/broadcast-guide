/* Shared parts for the Midas Venice F and Venice U guides, in mm: knobs with their printed ring, keys, faders and lights.
   const v = Venice(k, b, U): v.at(id, panel, x, y, layers, opts) collects places, v.done() puts them on the model. */
function Venice(k, b, U) {
  const T = k.T, { S, pl, metal, tex, lin, FONT } = b, v = {}, flat = l => l.map(q => ({ ...q, flat: 1 })), list = new Map, kinds = {};
  v.C = { navy: '#2c2e5e', sky: '#b4cbe2', white: '#e6eef6', ink: '#eef2f8', dark: '#20235f', red: '#d81f2a', yel: '#f2d21c', grn: '#0f8a52', blu: '#1b7fc4', key: '#d5d6d3', grey: '#6d7076', skirt: '#77797e', wht: '#f0f0ec', org: '#f07028' };
  /* A coloured cap on a ridged skirt with a white line. big: a second ring under it (two knobs on one shaft). */
  const line = (r, h) => ({ ink: 1, ...S(b.box(r * .2, r * .95, .3, new T.MeshBasicMaterial({ color: lin('#ffffff'), toneMapped: false })), h, 0, r * .5) });
  const dline = (r, h) => ({ ...line(r, h), mat: new T.MeshBasicMaterial({ color: lin('#26262a'), toneMapped: false }) });
  v.knob = (r, h, c, sk = v.C.skirt) => kinds['k' + r + h + c + sk] ??= [...b.cap(r, r * .84, h, null, sk), S(b.cyl(r * .72, h + .7, pl(c), r * .66)), (c == v.C.wht || c == v.C.yel ? dline : line)(r * .68, h + .75), { ink: 1, ...S(b.box(r * .16, .3, h * .7, new T.MeshBasicMaterial({ color: lin('#ffffff'), toneMapped: false })), h * .15, 0, r * .93) }];
  v.dual = (r, c, sk = '#4b4d53') => kinds['d' + r + c + sk] ??= [...b.cap(r, r * .9, 7.5, null, sk), ...b.cap(r * .72, r * .6, 16, null, sk), S(b.cyl(r * .53, 16.6, pl(c), r * .48)), (c == v.C.wht ? dline : line)(r * .5, 16.65), { ink: 1, ...S(b.box(r * .16, r * .3, .3, new T.MeshBasicMaterial({ color: lin('#ffffff'), toneMapped: false })), 7.5, 0, r * .78) }];
  /* Square key; t: word on the key; icon 'fw' or 'usb'. */
  const face = (t, bg, c, w, h) => { const map = tex(w * 26, h * 26, (g, W, H) => { g.fillStyle = bg; g.fillRect(0, 0, W, H); if (t == 'fw' || t == 'usb') v.icon(g, W / 2, H / 2, H * .36, c, t); else { g.fillStyle = c; g.font = `600 ${H * .56}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2, H * .53); } }); return b.printed(map, 1.05); };
  v.key = (c = v.C.key, w = 8, h = 6.6, t, tc = '#ffffff', d = 4) => kinds['y' + c + w + h + t + d] ??= flat([S(b.rbox(w + 1.4, h + 1.4, .8, 1, pl('#121225'), .1)), S(b.rbox(w, h, d, .8, pl(c), .6)), ...(t ? [S(k.mesh(new T.PlaneGeometry((w - 1.4) * U, (h - 1.4) * U), face(t, c, tc, w - 1.4, h - 1.4)), d + .05)] : [])]);
  v.mute = () => v.key(v.C.red, 10.4, 6, 'MUTE'); v.solo = () => v.key(v.C.yel, 10.4, 6, 'SOLO', '#3a3410');
  v.led = (c, r = 1.45) => kinds['l' + c + r] ??= flat([S(b.ring(r + .8, r, .8, pl('#15151c'))), S(b.cyl(r, 1.1, pl(c, 1.25), r * .7))]);
  v.icon = (g, x, y, r, c, t) => { g.save(); g.translate(x, y); g.scale(r, r); g.strokeStyle = g.fillStyle = c; g.lineWidth = .2; const L = (...p) => { g.beginPath(); p.forEach(([a, q], i) => g[i ? 'lineTo' : 'moveTo'](a, q)); g.stroke(); }, D = (a, q, z) => { g.beginPath(); g.arc(a, q, z, 0, 7); g.fill(); }; if (t == 'fw') { L([0, .1], [0, .85]); L([-.75, -.65], [0, .1], [.75, -.65]); D(-.75, -.65, .27); D(.75, -.65, .27); g.fillRect(-.24, .55, .48, .42); } else { L([-1.4, 0], [1.3, 0]); L([-.7, 0], [-.2, -.6], [.4, -.6]); L([-.3, 0], [.2, .6], [.7, .6]); D(-1.4, 0, .3); D(.5, -.6, .2); g.fillRect(.6, .4, .4, .4); g.beginPath(); g.moveTo(1.8, 0); g.lineTo(1.2, .3); g.lineTo(1.2, -.3); g.fill(); } g.restore(); };
  /* Fader cap: narrow in the middle, with two scoops and a line across. */
  v.fader = (c, ln) => kinds['f' + c] ??= (() => { const pts = [], n = 14, w = y => 3.3 + 1.15 * Math.pow(Math.min(1, Math.abs(y) / 8.5), 1.6) - (Math.abs(y) > 10.8 ? (Math.abs(y) - 10.8) * 1.5 : 0); for (let i = 0; i <= n; i++) { const y = -12.1 + 24.2 * i / n; pts.push([w(y), y]); } for (let i = n; i >= 0; i--) { const y = -12.1 + 24.2 * i / n; pts.push([-w(y), y]); }
    const o = b.extrude(b.shape(pts), 9, pl(c), .8), p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (p.getZ(i) > 4 * U) { const y = Math.abs(p.getY(i) / U); p.setZ(i, p.getZ(i) + (y < 1.6 ? 1.6 : y > 7.5 ? 1.2 + (y > 10.8 ? -(y - 10.8) * 1.2 : 0) : -1 + (y - 1.6) * .25) * U); } o.geometry.computeVertexNormals();
    return [S(o, 3), S(b.box(1.6, 9, 4, pl('#141418'))), S(b.box(7, .75, .5, pl(ln)), 13.2, 0, 0), ...[5, -5].map(y => ({ ...S(b.box(6.6, .3, .2, pl('#000000', .1)), 11.2, 0, y), ink: 1 }))]; })();
  v.slot = len => [S(b.rbox(2.7, len, .7, .5, pl('#050508'), .05))];
  v.at = (id, p, x, y, layers, o = {}) => { let m = list.get(p); m || list.set(p, m = new Map); const n = id + '|' + (layers.uid ??= 'u' + Math.random()), e = m.get(n) || { id, layers, o, xy: [] }; e.xy.push([x, y]); m.set(n, e); };
  v.done = () => { for (const [p, m] of list) for (const { id, layers, o, xy } of m.values()) p.many(id, xy, layers, o); list.clear(); };
  /* ---- printing: g is the canvas, L the drawing help of b.panel().print ---- */
  v.pen = (g, L) => { const w = {}, s = L.s, C = v.C;
    w.t = (a, x, y, z = 1.9, c = C.ink, al) => L.t(a, x, y, z, c, al);
    /* Ring of blocks round a knob, from the lower left to the lower right. r is the radius of the knob. */
    w.ring = (x, y, r, c = C.ink, n = 11) => { g.fillStyle = c; for (let i = 0; i < n; i++) { g.save(); g.translate(L.X(x), L.Y(y)); g.rotate((i - (n - 1) / 2) * 2.36 / ((n - 1) / 2)); g.fillRect(-.75 * s, -(r + 2) * s, 1.5 * s, 2.1 * s); g.restore(); } };
    w.lim = (x, y, r, a, z, c, m) => { L.t(a, x - r * .95, y + r + 1.4, 1.5, c); L.t(z, x + r * .95, y + r + 1.4, 1.5, c); if (m) L.t(m, x + r * .85, y - r - 1.3, 1.5, c); };
    w.frame = (a, c, d, e, r = 2, col = C.white, lw = .45) => { L.path(a, c, d, e, r); g.strokeStyle = col; g.lineWidth = lw * s; g.stroke(); };
    w.box = (a, c, d, e, col = C.white, r = .3) => L.area(a, c, d, e, col, r); w.ln = (p, c = C.white, lw = .4) => L.wire(p, lw, c);
    w.shaft = (x, y, c) => { g.strokeStyle = c; g.lineWidth = .35 * s; for (const [r, a] of [[2.5, .9], [1.1, .9]]) { g.beginPath(); g.arc(L.X(x), L.Y(y), r * s, -Math.PI / 2 + a, Math.PI * 1.5 - a); g.stroke(); } g.beginPath(); g.moveTo(L.X(x), L.Y(y - 3)); g.lineTo(L.X(x), L.Y(y)); g.stroke(); };
    w.hpf = (x, y, c) => w.ln([[x - 3.4, y + 1], [x - 2.4, y - .8]], c, .35); return w; };
  return v;
}
