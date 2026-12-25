/* 3D models for the Autoscript X-Box Lite and X-Box Ultra guides: lite = XBOXLITE, ultra / sdi = X-Box Ultra and X-Box Ultra SDI, hc5 = HC-5 desktop controller, hc7 = HC-7 hand controller. Millimetres, 1 mm = .05 units.
   The guides have only angled drawings. XBOXLITE and the rear of the Ultra are true isometric drawings (page 4 of each guide), measured along the axes; the lights and the fuse holder of the Ultra come from a camera fitted to its front drawing.
   The HC-5 has the housing of the HC-1 (../autoscript-control-net/model.js) and the HC-7 that of the WSC-RAT (../autoscript-wsc-wfc/model.js), so they are built there. */
function XBOXUSB(k, id) {
  if (id == 'hc5') return CNET(k, 'hc5');
  if (id == 'hc7') return WSCWFC(k, 'hc7');
  const T = k.T, s = .05, P = HDParts(k, s), Q = IPParts(k, P), W = WPARTS(k, P, s), { cy, rg, bx, rb, put, pl, HOLE, NI } = P, all = new T.Group; k.scene.add(all);
  const BODY = P.dark('#33373a', .55), DECK = P.dark('#2f3336', .5), LOW = P.dark('#2a2d30', .6), INK = P.ink('#f4f5f5');
  const part = (n, o, q = {}) => k.part(n, o, { zoom: 5, ...q }), lens = () => new T.MeshPhysicalMaterial({ color: '#6a7176', roughness: .25, emissive: '#000000' }), lit = (m, on) => { m.emissive.copy(P.C(on ? '#dfeef2' : '#000000')); m.color.copy(P.C(on ? '#e8f2f4' : '#6a7176')); };
  const box = (w, h, d, m, x, y, z) => { const o = k.box(w * s, h * s, d * s, m); o.position.set(x * s, y * s, z * s); all.add(o); return o; };
  /* profile [z, y] pulled out along x */
  const side = (pts, x0, x1, m, b = 0) => { const o = pl(pts.map(([z, y]) => [-z, y]), x1 - x0, m, b); o.rotation.y = Math.PI / 2; o.position.x = x0 * s; all.add(o); return o; };
  /* 4 pin XLR plug (male) on a rectangular plate */
  const xlr = (w, h, d, sx) => { const g = new T.Group, ring = Q.arc(0, 0, d / 2, 0, 360, 40).slice(0, -1); g.add(P.holed(P.shape(P.rr(w, h, 2)), [ring.slice().reverse()], 2.3, P.PLB, .3)); g.add(cy(d / 2, .2, HOLE)); for (const a of [45, 135, 225, 315]) put(g, cy(1.15, 1.9, P.NI, { top: .95 }), Math.cos(a * Math.PI / 180) * d * .29, Math.sin(a * Math.PI / 180) * d * .29, .2); for (const x of [-sx, sx]) put(g, P.cross(2.5), x, 0, 2.3); return g; };

  if (id == 'lite') {
    all.position.y = -18 * s; const D = 69, a = (r, x, y, p, q) => Q.arc(x, y, r, p, q, 8);
    /* front sheet, rolled over the lid at the top */
    side([[D, .4], ...a(8, D - 8, 32, 0, 90), [D - 11, 40], [D - 11, 38.6], ...a(6.6, D - 8, 32, 90, 0), [D - 1.4, .4]], -48.5, 48.5, BODY, .15);
    /* tray */
    { const o = pl([[-47.6, 38], [-47.6, 3], ...a(3, -44.6, 3, 180, 270), ...a(3, 44.6, 3, 270, 360), [47.6, 38]], D * 2 - 3.5, BODY, .1); o.position.z = (-D + 2) * s; all.add(o); }
    /* lid: top with a 10 mm edge along both sides, and the back */
    { const o = pl([...a(2, 46.5, 36.5, 0, 90), ...a(2, -46.5, 36.5, 90, 180), [-48.5, 28.6], [-47.4, 28.6], ...a(.9, -46.5, 36.5, 180, 90), ...a(.9, 46.5, 36.5, 90, 0), [47.4, 28.6], [48.5, 28.6]], D * 2 - 6, DECK, .1); o.position.z = (-D + .5) * s; all.add(o); }
    box(97, 38.2, 1.2, DECK, 0, 19.1, -D + .6); for (const x of [-48, 48]) box(1, 38, 4.6, DECK, x, 19, -D + 2.8);
    const F = new T.Group; F.position.set(-48.5 * s, 0, D * s); all.add(F); const so = (n, o, x, y, q) => { put(F, o, x, y, 0); part(n, o, q); };
    { const m = lens(), l = new T.Group; l.add(cy(2.5, 3, m)); put(l, cy(2.5, 1.1, m, { top: 1.7 }), 0, 0, 3); so('led', l, 13.4, 13.5, { zoom: 4 }); k.screens.push(S => lit(m, S.power)); }
    so('usb', W.usbb(12, 10.8), 26.1, 14.8, { zoom: 4 }); so('video', P.bnc(17), 45.1, 15.8); so('dcin', xlr(32.5, 19.2, 15.6, 12.9), 72.5, 18.1);
  }

  if (id == 'ultra' || id == 'sdi') {
    /* built with the sockets towards +z and then turned, so that the lights face the front */
    const H = 31, t = 2.3, g = all, q = (x, y, r, a, b) => Q.arc(x, y, r, a, b, 8); all.position.y = -15 * s; all.rotation.y = Math.PI;
    { const outer = [[-80, 0], ...q(83, 7, 7, -90, 0), ...q(78, H - 12, 12, 0, 90), [-80, H]], inner = [[-80, H - t], ...q(78, H - 12, 12 - t, 90, 0), ...q(83, 7, 7 - t, 0, -90), [-80, t]], b = pl([...outer, ...inner], 260, BODY, .15); b.rotation.y = Math.PI / 2; b.position.x = -130 * s; g.add(b); }
    const f = [[130, 10.2], [-130, 10.2], ...Q.arc(-124, 6, 6, 180, 270, 6), ...Q.arc(124, 6, 6, 270, 360, 6)]; for (const y of [t, H]) { const o = pl(f, t, BODY, .15), h = new T.Group; put(h, o, 0, -90, -t); h.rotation.x = -Math.PI / 2; h.position.y = y * s; g.add(h); }
    box(256.8, H - 2 * t, 176, LOW, 0, H / 2, 0).position.z = .4 * s;
    const F = new T.Group; g.add(F); F.position.set(-128.4 * s, (t + 1) * s, 88.4 * s); const so = (n, o, x, y, z) => { put(F, o, x, y, 0); part(n, o, z); };
    so('serial', P.de9(), 20, 12.9); so('usb', W.usbb(13, 11.4), 47.4, 11.5, { zoom: 4 }); so('cnet', P.bnc(17), 68.3, 9.8);
    { const n = id == 'sdi' ? 3 : 4, o = new T.Group; for (let i = 0; i < n; i++) put(o, P.bnc(17), 86.9 + i * 18.63, 9.8, 0); F.add(o); part(id == 'sdi' ? 'sdi' : 'video', o, { zoom: 6 }); if (id == 'sdi') so('video', P.bnc(17), 142.8, 9.8); }
    { const j = new T.Group; j.add(rg(3.4, 1.9, .9, NI)); j.add(cy(1.9, .1, HOLE)); so('dcout', j, 159.7, 10.8, { zoom: 4 }); }
    { const sw = new T.Group; sw.add(rb(13.2, 19.1, 1.5, .5, P.BLK)); const w = new T.Group, c = bx(9.6, 14.4, 2.6, P.dark('#2a2c2e', .4)); w.add(c); put(w, P.flat(rg(1.3, .95, .05, INK)), 0, 4, 1.32); put(w, P.flat(bx(.5, 2.8, .05, INK)), 0, -4, 1.32); put(sw, w, 0, 0, 1.5); so('power', sw, 176.2, 11.4, { zoom: 4 }); k.screens.push(S => w.rotation.x = S.power ? .14 : -.14); }
    so('dcin', xlr(30, 17.6, 14.4, 11.6), 200.5, 12); { const o = P.iec(), i = new T.Group; i.add(o); o.rotation.z = Math.PI / 2; o.scale.set(.87, .92, 1); so('mains', i, 234.3, 11.4); }
    const B = new T.Group; B.rotation.y = Math.PI; B.position.set(130 * s, 0, -90 * s); g.add(B); for (const [n, x] of [['acled', 112.5], ['dcled', 131.6]]) { const m = lens(), l = new T.Group; l.add(rg(2.6, 1.9, .3, P.dark('#1b1e20', .5))); l.add(cy(1.9, .5, m, { top: 1.4 })); put(B, l, x, 9.9, .02); part(n, l, { zoom: 4 }); k.screens.push(S => lit(m, S.power && S.src == n.slice(0, 2))); }
    { const e = k.face(g, 'rear', 128.4 * s, 14.4 * s, 24 * s), u = new T.Group; u.add(cy(7, 4.6, P.dark('#1b1e20', .5), { top: 6.6 })); put(u, rg(5.6, 5.2, .15, LOW), 0, 0, 4.55); put(u, bx(1.5, 8, .2, HOLE), 0, 0, 4.65); e.add(u); part('fuse', u, { zoom: 5 }); }
  }
  P.backlight(k.scene); P.finish(all);
}
