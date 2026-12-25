/* 3D model of the Marshall CV630-NDI (black) and CV630-NDIW (white). Body of the Lumens VC-A61PN (lumens-shared/body-a61.js): the size drawings, the rear and the underside in the two manuals are the same. Colours and texts from the maker's photos. */
function CV630(k, white) {
  const s = .052, o = A61PORTS(), k1 = Object.create(k); delete o.lock[4]; o.lan[4] = { t: [['ETHERNET', -35, 11, 1.8], ['NDI|HX', -35, 30.6, 1.7]] };
  k1.mat = (c, q) => k.mat(c == '#c4c6c8' ? (white ? '#d6d7da' : '#1c1d1f') : c, q);
  LumensA61(k1, { mods: Object.values(o), col: white ? { matte: 1, side: '#d3d4d7', body: '#d6d7da' } : { body: '#1b1c1f', side: '#1d1e21' }, mark(g, H) {
    for (const e of [-1, 1]) { const q = H.P.text('Marshall', 10.4, { color: white ? '#6d7178' : '#9b9ea3', w: 700 }), t = new H.T.Group; q.rotation.set(0, e * Math.PI / 2, -Math.PI / 2, 'YXZ'); t.add(q); t.rotation.z = e * .097; t.position.set(e * 77.3 * s, 103 * s, 0); g.parent.add(t); }
    const n = H.P.text('NDI|HX', 6.2, { color: white ? '#1a1b1e' : '#eceeef', w: 700 }); n.rotation.x = -.62; n.position.set(0, 64 * s, 65.6 * s); g.parent.add(n);
  } });
}
