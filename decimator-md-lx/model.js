/* 3D model of the Decimator MD-LX. Millimetres; x = left (HDMI side) to right (SDI side), y = up, z = rear to front. Body 73.7 x 60 x 23 mm from the maker's brochure.
   Both ends are measured from the maker's straight-on photos, the top and the front from the angled photo. */
function MDLX(k) {
  const T = k.T, s = .11, P = HDParts(k, s), { rb, cy, rg, bx, put } = P, root = new T.Group; k.scene.add(root); root.position.y = -11.5 * s;
  const lin = c => new T.Color(c).convertSRGBToLinear(), RED = new T.MeshPhysicalMaterial({ color: lin('#8a0b16'), roughness: .7, metalness: .1, reflectivity: .1, envMapIntensity: .25 }), GRV = k.mat('#5a070d', { roughness: .8, metalness: 0 }), INK = '#eef2f1';
  /* outline of the end plates and the body: big corners at the top, small ones at the bottom */
  const prof = (w, h, a, b, y0 = 0) => { const o = [], c = (cx, cy, r, f) => { for (let i = 0; i <= 10; i++) { const t = (f + i / 10) * Math.PI / 2; o.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]); } }; c(w / 2 - a, y0 + h - a, a, 0); c(-w / 2 + a, y0 + h - a, a, 1); c(-w / 2 + b, y0 + b, b, 2); c(w / 2 - b, y0 + b, b, 3); return o; };
  const ext = (pts, d, x, m = RED) => { const g = new T.ExtrudeGeometry(P.shape(pts), { depth: d * s, bevelEnabled: false, curveSegments: 1 }); g.rotateY(Math.PI / 2); g.translate(x * s, 0, 0); root.add(k.mesh(g, m)); };
  ext(prof(60, 23, 3.4, 1.3), 1.5, -36.85); ext(prof(60, 23, 3.4, 1.3), 1.5, 35.35); ext(prof(59.6, 22.7, 3.2, 1.1, .15), 70.7, -35.35);
  for (const x of [-35.35, 35.25]) ext(prof(59.3, 22.4, 3.1, 1, .3), .1, x, GRV);
  /* front side: six grooves */
  const FR = k.face(root, 'left', 0, 0, 29.8 * s); for (const y of [14, 12, 10.1, 8.2, 6.4, 4.5]) put(FR, bx(70.6, .35, .06, GRV), 0, y, .02);
  const none = (f, y, h, d) => put(f, P.text('NOT PICTURED BY THE MAKER', h, { color: '#e3c4c4' }), 0, y, d);
  none(k.face(root, 'right', 0, 0, -29.8 * s), 11.5, 2.2, .08); none(k.face(root, 'bottom', 0, .15 * s, 0), 0, 2.6, .08);
  /* printing on the top */
  const top = k.face(root, 'top', 0, 22.85 * s, 0), ink = P.ink(lin(INK)); ink.side = T.DoubleSide;
  const tx = (t, h, w, x, z, a = 'left', q = {}) => { const o = P.text(t, h, { color: INK, align: a, ...q }); if (w) o.scale.x = w * s / o.geometry.parameters.width; return put(top, o, x, -z, .06); };
  const tri = (x, z, d) => put(top, P.flat(k.mesh(new T.ShapeGeometry(P.shape([[-1.3 * d, 1.1], [1.3 * d, 0], [-1.3 * d, -1.1]])), ink)), x, -z, .06);
  const block = (x, z, name, w) => { tx(name + ' INPUT LOCK', 1.5, w, x, z); tx('Orange', 1.5, 5.8, x, z + 2.45); tx('= No Signal', 1.5, 8.7, x + 6.2, z + 2.45); tx('Green', 1.5, 5, x, z + 4.9); tx('= HD/3G', 1.5, 6.5, x + 6.4, z + 4.9); tx('Red', 1.5, 3.2, x, z + 7.35); tx('= SD', 1.5, 3.1, x + 6.4, z + 7.35); };
  tri(-33.1, -11.8, -1); tx('HDMI OUTPUT', 1.6, 12.8, -31.2, -11.7); block(-34.3, -4, 'HDMI', 14.6); tri(-33.7, 11.2, 1); tx('HDMI INPUT', 1.6, 10.9, -31.3, 11.2);
  tri(33.9, -15.2, -1); tx('SDI INPUT', 1.6, 8.6, 31.2, -15, 'right'); block(19, -10.8, 'SDI', 12.4); tri(33.2, .8, 1); tx('SDI OUTPUT', 1.6, 10.6, 31.2, .8, 'right'); tri(33.8, 14.5, -1); tx('USB', 1.6, 3.6, 31.1, 14.8, 'right');
  tx('MD-LX', 5.4, 32.8, .6, 7.9, 'center', { w: 700 }); tx('HDMI / (3G/HD/SD)-SDI', 2, 31.1, -.3, 19.8, 'center'); tx('BI-DIRECTIONAL CONVERTER', 2, 37.6, 0, 23.8, 'center');
  /* screws and lock lights */
  const LF = k.face(root, 'front', -36.85 * s, 0, 0), RF = k.face(root, 'rear', 36.85 * s, 0, 0), ZN = k.mat('#b9c3c6', { metalness: .85, roughness: .35 });
  const screw = (r, a) => { const g = new T.Group; g.add(cy(r + .6, .04, GRV)); put(g, cy(r, .25, ZN), 0, 0, .02); for (const q of [a, a + Math.PI / 2]) { const b = bx(r * 1.25, .75, .05, P.HOLE); b.rotation.z = q; put(g, b, 0, 0, .27); } return g; };
  put(LF, screw(2.55, .15), -26.2, 9.2); put(LF, screw(2.55, .75), 26.2, 9.2); put(RF, screw(2.55, .1), -26.2, 9.2); put(RF, screw(2.55, .3), 26.2, 9.2); put(RF, screw(2.45, -.3), -14.95, 15.4);
  const add = (F, id, o, x, y, q = {}) => { k.part(id, o, { zoom: 4.5, ...q }); return put(F, o, x, y, .05); };
  const led = (F, id, x, y) => { const g = new T.Group, m = new T.MeshBasicMaterial({ color: '#1c0506', toneMapped: false }), d = k.mesh(new T.CircleGeometry(1.2 * s, 32), m); g.add(rg(1.45, 1.2, .05, GRV)); put(g, d, 0, 0, .04); add(F, id, g, x, y, { zoom: 5 }); return d; };
  /* HDMI side: x runs from the rear to the front */
  add(LF, 'hdmiout', P.hdmi(), -11.15, 11.1); add(LF, 'hdmiin', P.hdmi(), 11, 11.1); const lh = led(LF, 'hdmilock', -.15, 8.2);
  /* SDI side: x runs from the front to the rear */
  add(RF, 'usb', P.usbc(), -15.05, 8.9); const ls = led(RF, 'sdilock', 6, 8.1);
  const COL = ['#ff9a1f', '#ff2d22', '#2fe05a']; k.screens.push(st => { lh.material.color.set(COL[st?.h ?? 2]).convertSRGBToLinear(); ls.material.color.set(COL[st?.s ?? 0]).convertSRGBToLinear(); }); k.screens.at(-1)({});
  const G1 = k.mat('#dcb765', { metalness: .92, roughness: .22 }), G2 = k.mat('#b98a34', { metalness: .92, roughness: .34 }), TF = k.mat('#8f8a82', { roughness: .6, metalness: 0 }), WH = k.mat('#cfcac0', { roughness: .6, metalness: 0 });
  const bnc = () => { const b = new T.Group, lt = (p, m) => { const q = new T.LatheGeometry(p.map(v => new T.Vector2(v[0] * s, v[1] * s)), 48); q.rotateX(Math.PI / 2); const mm = m.clone(); mm.side = T.DoubleSide; b.add(k.mesh(q, mm)); };
    lt([[7.05, 0], [7.05, .8], [6.8, 1.1], [6, 1.1], [5.7, 1.6], [4.9, 3], [4.8, 3.4], [4.8, 15.6], [4.6, 15.9], [4.3, 15.9], [4.15, 15.6], [4.15, 7.5], [0, 7.5]], G1);
    lt([[3.1, 7.5], [3.1, 13], [1.55, 13]], TF); lt([[1.55, 7.5], [1.55, 13.05], [1, 13.05]], WH); lt([[1, 7.5], [1, 13.6], [.5, 13.6], [.5, 11], [0, 11]], G2);
    for (const a of [1, -1]) { const p = cy(.95, 1.1, G1, { seg: 20 }), h = new T.Group; p.rotation.x = a > 0 ? -Math.PI / 2 : Math.PI / 2; h.add(p); put(b, h, 0, a * 4.6, 10.9); } return b; };
  add(RF, 'sdiout', bnc(), -1.55, 13.9); add(RF, 'sdiin', bnc(), 13.9, 13.9);
}
