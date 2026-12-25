/* Shape helpers for remote-controlled cameras, used by several makers' models. Millimetres in, scene units out. */
function PTZShape(k, P, s) {
  const T = k.T, { put, rb, bx, cy, rg } = P, two = m => { m.side = T.DoubleSide; return m; };
  const X = { two };
  /* surface from a function of row and column; out = the side that must face outwards; skip = leaves out the pieces that touch a place */
  X.grid = (nv, nu, f, m, g, out, skip) => { const v = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) v.push(...f(j / nv, i / nu, j, i).map(P.u)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; if (skip && [a, b, c, d].some(e => skip(v[e * 3] / s, v[e * 3 + 1] / s, v[e * 3 + 2] / s))) continue; ix.push(a, b, c, b, d, c); }
    const q = new T.BufferGeometry; q.setAttribute('position', new T.Float32BufferAttribute(v, 3)); q.setIndex(ix); q.computeVertexNormals();
    if (out) { const a = q.attributes.normal, h = Math.floor(nv / 2) * (nu + 1) + Math.floor(nu / 2); if (a.getX(h) * out[0] + a.getY(h) * out[1] + a.getZ(h) * out[2] < 0) { for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; q.setIndex(ix); q.computeVertexNormals(); } }
    const o = k.mesh(q, m); g.add(o); return o; };
  /* profile [radius, height] turned around the upright axis. Sharp corners stay sharp: every straight piece is its own surface unless smooth is set */
  X.lathe = (p, m, g, n = 120, smooth = 1) => { const one = q => { const o = k.mesh(new T.LatheGeometry(q.map(([r, y]) => new T.Vector2(r * s, y * s)), n), m); g.add(o); return o; }; if (smooth) return one(p); const h = new T.Group; for (let i = 1; i < p.length; i++) { const o = one([p[i - 1], p[i]]); h.add(o); } g.add(h); return h; };
  /* the same around the lens axis: [radius, z] */
  X.round = (p, m, g, smooth = 1) => { const o = X.lathe(p, m, g, 120, smooth); o.rotation.x = Math.PI / 2; return o; };
  X.lerp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, b] = t[i - 1], [c, d] = t[i]; return b + (d - b) * (y - a) / (c - a || 1); } return t[t.length - 1][1]; };
  X.glass = (c, r, z, o, g) => { const q = X.round([[0, z], [r * .35, z - r * .012], [r * .7, z - r * .05], [r, z - r * .11]], two(new T.MeshPhysicalMaterial({ color: c, roughness: .05, metalness: 0, transparent: true, opacity: o, clearcoat: 1 })), g); q.castShadow = false; return q; };
  /* put something flat on an upright cylinder: angle in degrees (0 = front, + = right seen from the front) */
  X.on = (g, o, deg, y, r) => { const q = new T.Group, a = deg * Math.PI / 180; q.rotation.y = a; q.position.set(Math.sin(a) * r * s, y * s, Math.cos(a) * r * s); q.add(o); g.add(q); return q; };
  /* no colour source for a side: plain gray, openings darker, with a tag on the model */
  const NG = { a: '#7b7e82', b: '#94979b', d: '#bfc2c5', c: '#3f4246' }; for (const i in NG) NG[i] = two(k.mat(NG[i], { roughness: i == 'c' ? .8 : .6, metalness: 0 }));
  X.plain = (g, base) => g.traverse(o => { const m = o.material; if (!m || m.map) return; const c = m.color, v = Math.max(c.r, c.g, c.b); o.material = base.includes(m) ? NG.a : v < .03 ? NG.c : m.metalness > .3 || v > .6 ? NG.d : NG.b; });
  X.tag = (g, x, y, z, h = 4.4) => { const w = h * 8.8, q = new T.Group; q.add(rb(w, h, .4, 1, k.mat('#eceeed', { roughness: .6 }), .1)); put(q, P.text('Colours not confirmed', h * .58, { color: '#17191b' }), 0, 0, .46); return put(g, q, x, y, z); };
  /* sockets that every camera has */
  const HO = P.HOLE;
  X.jack = (r = 1.8, ro = 3.2, m = P.dark('#0e0f10', .4)) => { const g = new T.Group; g.add(rg(ro, r, .8, m)); g.add(cy(r, .1, HO)); return g; };
  X.dc = (ro = 4.2, ri = 2.9, pin = .7, m = P.dark('#0e0f10', .4)) => { const g = new T.Group; g.add(rg(ro, ri, .8, m)); g.add(cy(ri, .1, HO)); put(g, cy(pin, .7, P.NI, { seg: 20 }), 0, 0, .1); return g; };
  X.usba = up => { const g = new T.Group; g.add(rb(6.6, 14.2, .15, .6, HO)); put(g, P.fr(6, 13.4, 1, .45, .4, P.NI), 0, 0, .1); put(g, bx(2, 11.2, .7, k.mat('#e9ebeb', { roughness: .5 })), -1.1, 0, .15); for (let i = 0; i < 4; i++) put(g, bx(.9, 1.1, .55, P.GOLD), .5, (i - 1.5) * 2.4, .2); if (up) g.rotation.z = Math.PI; return g; };
  /* rotary DIP switch with 16 positions */
  X.dial = (r, ring, cap, ink, chars = '0123456789ABCDEF') => { const g = new T.Group; g.add(cy(r, .5, k.mat(ring, { roughness: .5 }))); put(g, cy(r * .5, .5, k.mat(cap, { roughness: .5 })), 0, 0, .5); [...chars].forEach((c, i) => { const a = i / chars.length * Math.PI * 2, t = P.text(c, r * .3, { color: '#fff', w: 600 }); t.rotation.z = -a; put(g, t, Math.sin(a) * r * .77, Math.cos(a) * r * .77, .56); }); const q = P.flat(P.pl([[-.09, -.36], [.09, -.36], [.09, .05], [.26, .05], [0, .38], [-.26, .05], [-.09, .05]].map(a => a.map(v => v * r)), .05, P.ink(ink))); put(g, q, 0, 0, 1.02); return g; };
  X.lines = (g, c, w, z) => (...pts) => { const m = P.ink(c); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [e, f] = pts[i], l = Math.hypot(e - a, f - b), o = P.flat(bx(l + w, w, .04, m)); o.rotation.z = Math.atan2(f - b, e - a); put(g, o, (a + e) / 2, (b + f) / 2, z); } };
  return X;
}
