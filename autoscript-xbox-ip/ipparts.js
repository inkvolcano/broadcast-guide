/* Shared by the Autoscript guides: closed skins through cross-sections, the name on the housing and the IP badge.
   P = HDParts(k, s); everything in millimetres. */
function IPParts(k, P) {
  const T = k.T, { put, bx, rg, cy, pl, flat } = P, u = P.u, Q = {};
  /* mesh from a flat list of triangle corners, in scene units; smooth where neighbours meet at less than 35 degrees */
  Q.solid = (v, m) => {
    const g = new T.BufferGeometry; g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
    const pos = g.attributes.position, nor = g.attributes.normal, map = {}, key = i => [pos.getX(i), pos.getY(i), pos.getZ(i)].map(x => Math.round(x * 2e3)).join(), N = i => new T.Vector3(nor.getX(i), nor.getY(i), nor.getZ(i)), F = []; for (let i = 0; i < pos.count; i++) { F.push(N(i)); (map[key(i)] ??= []).push(i); }
    for (const l of Object.values(map)) for (const i of l) { const s = new T.Vector3; for (const j of l) if (F[i].dot(F[j]) > .8) s.add(F[j]); s.normalize(); nor.setXYZ(i, s.x, s.y, s.z); }
    const o = k.mesh(g, m); o.material.side = T.DoubleSide; return o;
  };
  /* smooth line through measured points [[at, value], ...] */
  Q.line = P => a => { let i = 0; while (i < P.length - 2 && a > P[i + 1][0]) i++; const [x0, y0] = P[i], [x1, y1] = P[i + 1], d = x1 - x0, t = Math.min(1, Math.max(0, (a - x0) / d)), m = j => { const p = P[Math.max(0, j - 1)], q = P[Math.min(P.length - 1, j + 1)]; return (q[1] - p[1]) / (q[0] - p[0]); }, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * d * m(i) + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * d * m(i + 1); };
  /* body with a curved top. plan(u -1..1, t 0..1 from back to front) = [x, z] of the foot; H(x, z) = height of the top; base(x, z, side) = lower edge;
     lean(h, side) = how far the wall stands inward at height h; r = rounding of the upper edge; side = back, right, front, left */
  Q.slab = ({ plan, H, base = () => 0, lean = h => h * .08, r = 2, m, us, nu = 28, nt = 28, floor = true }) => {
    us = us || Array.from({ length: nu + 1 }, (_, i) => i / nu * 2 - 1); nu = us.length - 1;
    const L = []; for (let i = 0; i < nu; i++) L.push([i, 0, 'back']); for (let j = 0; j < nt; j++) L.push([nu, j, 'right']); for (let i = nu; i > 0; i--) L.push([i, nt, 'front']); for (let j = nt; j > 0; j--) L.push([0, j, 'left']);
    const p = L.map(([i, j]) => plan(us[i], j / nt)), n = p.length, nr = p.map((_, i) => { const a = p[(i + n - 1) % n], b = p[(i + 1) % n], x = b[1] - a[1], z = a[0] - b[0], l = Math.hypot(x, z) || 1; return [x / l, z / l]; });
    const at = (i, h, q) => { const d = lean(h, L[i][2]) + q; return [p[i][0] - nr[i][0] * d, p[i][1] - nr[i][1] * d]; };
    const top = p.map((c, i) => { let q = at(i, H(...c), r); return [q[0], H(...q), q[1]]; }), ring = f => p.map((_, i) => { const t = top[i], h = t[1] - r * f, q = at(i, h, r * (1 - Math.sqrt(Math.max(0, 1 - (1 - f) ** 2)))); return [q[0], h, q[1]]; });
    const rings = [top, ring(.3), ring(.6), ring(1), p.map((c, i) => { const b = base(c[0], c[1], L[i][2]), q = at(i, b, 0); return [q[0], b, q[1]]; })], id = {}; L.forEach(([i, j], q) => id[i + ',' + j] = q);
    /* the flat part of the top stays inside the rounded edge */
    const wd = Math.hypot(...[0, 1].map(a => p[0][a] - p[nu][a])), dp = Math.hypot(...[0, 1].map(a => plan(0, 0)[a] - plan(0, 1)[a])), ins = r + Math.max(0, lean(H(...plan(1, .5)), 'right')), fu = 1 - 2 * ins / wd, ft = r / dp;
    const g = (i, j) => { const q = id[i + ',' + j]; if (q != null) return top[q]; const c = plan(us[i] * fu, ft + (1 - 2 * ft) * j / nt); return [c[0], H(...c), c[1]]; }, v = [], tri = (a, b, c) => v.push(...a.map(u), ...b.map(u), ...c.map(u));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nt; j++) { const a = g(i, j), b = g(i + 1, j), c = g(i + 1, j + 1), d = g(i, j + 1); tri(a, c, b); tri(a, d, c); }
    for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = rings[k][i], b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i]; tri(a, b, c); tri(a, c, d); }
    if (floor) { const f = rings[4], c = [0, 1, 2].map(a => f.reduce((s, q) => s + q[a], 0) / n); for (let i = 0; i < n; i++) tri(c, f[i], f[(i + 1) % n]); }
    return Q.solid(v, m);
  };
  /* a group lying on the surface H: x = right, y = to the back, z = out of the surface */
  Q.on = (parent, H, x, z, lift = 0) => { const g = new T.Group, a = new T.Vector3(1, (H(x + 1, z) - H(x - 1, z)) / 2, 0).normalize(), b = new T.Vector3(0, -(H(x, z + 1) - H(x, z - 1)) / 2, -1).normalize(), n = a.clone().cross(b).normalize(); b.copy(n).cross(a); g.matrix.makeBasis(a, b, n); g.quaternion.setFromRotationMatrix(g.matrix); g.position.set(u(x), u(H(x, z)), u(z)).addScaledVector(n, u(lift)); parent.add(g); return g; };
  /* skin through rings of the same number of points [x,y,z]; closed = each ring is a loop, caps = close both ends */
  Q.skin = (R, m, closed = true, caps = true) => {
    const v = [], n = R[0].length, q = (a, b, c) => v.push(...a.map(u), ...b.map(u), ...c.map(u)), e = closed ? n : n - 1;
    for (let r = 0; r < R.length - 1; r++) for (let i = 0; i < e; i++) { const j = (i + 1) % n; q(R[r][i], R[r][j], R[r + 1][i]); q(R[r][j], R[r + 1][j], R[r + 1][i]); }
    if (caps) for (const [r, f] of [[R[0], 1], [R[R.length - 1], 0]]) { const c = [0, 1, 2].map(a => r.reduce((s, p) => s + p[a], 0) / n); for (let i = 0; i < n; i++) f ? q(c, r[(i + 1) % n], r[i]) : q(c, r[i], r[(i + 1) % n]); }
    return Q.solid(v, m);
  };
  Q.arc = (cx, cy0, r, a, b, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + Math.cos(t) * r, cy0 + Math.sin(t) * r]; });
  /* the maker's name in the plain type of this site, not the logo. w = printed width */
  Q.name = (w, c) => { const o = P.text('autoscript', 10, { color: c, w: 700 }), b = new T.Box3().setFromObject(o), f = u(w) / (b.max.x - b.min.x); o.scale.set(f, f, 1); return o; };
  Q.badge = (h, c) => { const g = new T.Group, m = P.ink(c), w = h * .76, t = h * .035; for (const [x, y, a, b] of [[-w / 2, 0, t, h], [w / 2, -.04 * h, t, h * .92], [0, h / 2, w, t], [0, -h / 2, w, t]]) put(g, flat(bx(a, b, .05, m)), x, y, 0); put(g, P.text('IP', h * .5, { color: c, w: 700 }), 0, .02 * h, .06); return g; };
  return Q;
}
