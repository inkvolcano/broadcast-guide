/* Small additions to TR (tascam-rack-shared/rack.js) for other rack units: case, lights, keys, feet. Millimetres; origin in the middle of the front plate, front towards +z. */
function AR(k, o) {
  const q = TR(k, o), { T, s, rb, cy, bx, rg, pl, put, flat, ink, F, R, all, HOLE, CHR, BLK } = q, P = q, D = o.D;
  const X = { ...q };
  /* paint that looks on screen like the given colour: the lights work in linear colour */
  X.paint = (c, r = .55, o2 = {}, gain = .8) => { const n = parseInt(c.slice(1), 16), v = [n >> 16, n >> 8 & 255, n & 255].map(a => Math.round(Math.pow(a / 255, 2.2) * gain * 255)); return P.dark('#' + v.map(a => a.toString(16).padStart(2, '0')).join(''), r, o2); };
  /* closed box behind the front. w,h = size; y = middle */
  /* back = thickness kept free for a rear plate */
  X.box = (w, h, mat, id = 'case', y = 0, z0 = 1, back = 0) => { const g = new T.Group; put(g, rb(w, h, D - z0 - back, .8, mat, .3), 0, y, -D + back); k.part(id, g, { zoom: 16, at: [w * .2 * s, (y + h / 2) * s, -D * .45 * s], n: [.1, 1, .4] }); all.add(g); return g; };
  X.feet = (xs, zs, y, r = 8, h = 4, id = 'feet') => { const g = new T.Group; for (const x of xs) for (const z of zs) { const f = cy(r, h, P.dark('#141516', .9)); f.rotation.x = Math.PI / 2; put(g, f, x, y, z); } if (id) k.part(id, g, { zoom: 9, at: [xs[0] * s, (y - h / 2) * s, zs[0] * s], n: [-.2, -.3, 1] }); all.add(g); return g; };
  /* light: fn(state) returns a colour or nothing */
  X.lamp = (g, x, y, r, off, fn, z = .1, sq) => { const m = ink(off), b = flat(sq ? rb(sq[0], sq[1], .3, sq[2] || .2, m) : cy(r, .3, m, { seg: 24 })); put(g, b, x, y, z); const f = S => m.color.copy(P.C(fn(S || {}) || off)); k.screens.push(f); return b; };
  /* round key with printing; lit(state) returns a cap colour */
  X.rkey = (id, x, y, r, lines, c, tc, o2 = {}) => { const g = new T.Group, h = o2.h || 3; put(g, cy(r + .7, .25, HOLE, { seg: 40 }), 0, 0, 0); const m = X.paint(c, .5, { reflectivity: .35 }); const cap = put(g, cy(r, h, m, { seg: 44 }), 0, 0, .1); const top = flat(cy(r * .95, .06, ink(c), { seg: 44 })); put(g, top, 0, 0, h + .1); [].concat(lines).forEach((t, i, a) => t && put(g, P.text(t, o2.t || 1.75, { color: tc, w: 600 }), 0, ((a.length - 1) / 2 - i) * (o2.t || 1.75) * 1.25, h + .2)); if (o2.sym) q.icon(g, o2.sym, 0, 0, ink(tc), o2.sc || 1, h + .2); if (o2.lit) k.screens.push(S => { const v = o2.lit(S || {}); top.material.color.copy(P.C(v || c)); }); q.fp(id, g, x, y, o2.zoom || 4.4); return g; };
  /* female XLR without the release tab */
  X.noTab = g => { const del = []; g.traverse(m => { if (!m.isMesh) return; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; if (m.position.y + b.min.y > 7 * s) del.push(m); }); del.forEach(m => m.parent.remove(m)); return g; };
  X.logo = (f, t, h, x, y, c, o2 = {}) => (f == R ? q.rt : q.ft)(t, h, x, y, { c, ...o2 });
  return X;
}
