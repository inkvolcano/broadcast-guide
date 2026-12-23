/* The portable box that the Behringer SD16, SD8, XR18, XR16 and XR12 share: steel body, two plastic end caps and two handles.
   Sizes in mm. 333 mm wide and 149 mm deep with the handles; the end caps are 121 mm deep (read from the square-on side photo of the XR18, 7.56 px per mm).
   BehringerCase(k, b, H) builds it and returns the faces to work on. H = height: 139.5 or 94.6. */
function BehringerCase(k, b, H, o = {}) {
  const { S, pl, metal, T, U } = b, scene = k.scene, BASE = o.base || '#4c4c4c', CAP = o.cap || '#3f3f3f', W = 333, D = 121, PX = 156.3, FZ = D / 2 - 2.43, hc = H / 2, h = hc - 3.1, c = 3.2, lam = a => new T.MeshLambertMaterial({ color: b.lin(a).multiplyScalar(.33) }), mB = lam(BASE), mC = lam(CAP);
  /* body: rolled steel box, front and rear edges bevelled */
  const prof = [[-FZ, -h + c], [-FZ + c, -h], [FZ - c, -h], [FZ, -h + c], [FZ, h - c], [FZ - c, h], [-FZ + c, h], [-FZ, h - c]], body = b.shapeMesh(prof, 293, mB); body.rotation.y = Math.PI / 2; k.put(scene, body, -146.5 * U, 0, 0);
  const t = hc - 13.5, sides = {};
  for (const s of [-1, 1]) {
    /* end cap: thick frame with cut corners, a bevelled edge and an eight-sided opening */
    const y = hc, z = D / 2, e = 6.2, i1 = 11.9, e2 = 14, ho = new T.Path(), pts = [[-z + i1, -y + i1 + e2], [-z + i1 + e2, -y + i1], [z - i1 - e2, -y + i1], [z - i1, -y + i1 + e2], [z - i1, y - i1 - e2], [z - i1 - e2, y - i1], [-z + i1 + e2, y - i1], [-z + i1, y - i1 - e2]];
    pts.forEach(([a, q], i) => ho[i ? 'lineTo' : 'moveTo'](a * U, q * U)); ho.closePath();
    const sh = b.shape([[-z, -y + e], [-z + e, -y], [z - e, -y], [z, -y + e], [z, y - e], [z - e, y], [-z + e, y], [-z, y - e]], [ho]), g = b.extrude(sh, 20.3, mC, 2.4); g.rotation.y = Math.PI / 2; k.put(scene, g, (s > 0 ? 146.2 : -166.5) * U, 0, 0);
    const back = b.box(1.4, 2 * h - 4, D - 14, mB); k.put(scene, back, s * (PX - .8) * U, 0, 0);
    const sp = b.panel(null, s > 0 ? 'rear' : 'front', D, H, 1, s * 166.4, 0, 0); sp.screws([[12.3, 14.3], [D - 12.3, 14.3], [12.3, H - 14.4], [D - 12.3, H - 14.4]], 4, '#2a2a2a');
    /* handle: satin steel tube, set into round holes at the inner edge of the cap */
    const x = s * (166.5 - 17.4); scene.add(b.bar([[x, t, D / 2 - 8], [x, t, D / 2 + 25.4], [x, -t, D / 2 + 25.4], [x, -t, D / 2 - 8]], 3.1, metal('#cfcac3', .38), 9));
    const fp = b.panel(null, 'left', W, H, 1, 0, 0, D / 2 - 4); for (const q of [t, -t]) fp.put(b.cyl(5, 4.2, pl('#0c0c0c')), x + 166.5, hc - q, 0);
    /* recessed side plate. at(e, y): e = mm from the front edge of the cap, y = mm from the top */
    const r = b.panel(null, s > 0 ? 'rear' : 'front', D, H, 1, s * PX, 0, 0); r.at = (a, q) => [s > 0 ? a : D - a, q]; r.area = f => r.print(13.5, 13, D - 13.5, H - 13, BASE, f, 11); r.slots = (L, cols, rows) => { for (const a of cols) for (const q of rows) { const [X, Y] = r.at(a, q); L.area(X - .8, Y - 7.7, X + .8, Y + 7.7, '#050505', .8); } };
    r.power = (id, a, q, opt) => { const L = b.rbox(40, 30, 3.4, 2.4, pl('#1a1a1a'), .5), l = (ls, dz, dx) => { ls.forEach(v => v.geo.translate(dx * U, 0, dz * U)); return ls; }; const [X, Y] = r.at(a, q); r.one(id, X, Y, [S(L), ...l(b.rocker(12.6, 19.5), 3.4, -9.2), ...l(b.iec(1), 3.4, 8.3)], { zoom: 5, az: .15, ...opt }); };
    sides[s > 0 ? 'right' : 'left'] = r;
  }
  return { ...sides, front: q => b.panel(null, 'left', W, H, q, 0, 0, FZ + .05), rear: q => b.panel(null, 'right', W, H, q, 0, 0, -FZ - .05), top: () => b.panel(null, 'top', W, 2 * FZ, 1, 0, h + .05, 0), D, W, H, FZ };
}
