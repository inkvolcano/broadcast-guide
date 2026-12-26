/* Screens of the TASCAM HS recorders: draws picture n of HSP (the manual's own screens) and shows another choice as chosen by swapping the look of two buttons.
   State: { n: picture, t: [[button that loses the blue, button that gets it], …], on: 0 = display dark } */
const HSS = (() => {
  const P = HSP, W = 320, H = 240, ix = {}, im = P.src.map(u => { const i = new Image(); i.src = u; return i; }); P.n.forEach((n, i) => ix[n] = i);
  const ready = f => Promise.all(im.map(i => i.decode().catch(() => 0))).then(f), off = document.createElement('canvas'); off.width = W; off.height = H; const O = off.getContext('2d', { willReadFrequently: true });
  const raw = (c, n) => { const i = ix[n], q = i % P.per, g = im[i / P.per | 0]; if (g && g.complete && g.naturalWidth) c.drawImage(g, q % P.C * W, (q / P.C | 0) * H, W, H, 0, 0, W, H); };
  /* buttons in reading order */
  const order = n => (P.r[n] || []).map((r, i) => [...r, i]).sort((a, b) => Math.abs(a[1] + a[3] / 2 - b[1] - b[3] / 2) > 8 ? a[1] + a[3] / 2 - b[1] - b[3] / 2 : a[0] - b[0]);
  const full = r => r[4] ? [r[0] - 3, r[1] - 3, r[2] + 5, r[3] + 5] : [r[0] - 1, r[1] - 1, r[2] + 2, r[3] + 2];
  /* one column of a button without letters, row by row */
  const col = (d, f) => { let best = 0, bs = -1; for (let x = 5; x < f[2] - 5; x++) { let s = 0; for (let y = 4; y < f[3] - 4; y++) { const p = ((f[1] + y) * W + f[0] + x) * 4; s += Math.min(d[p], d[p + 1], d[p + 2]) > 95 || d[p + 2] > 200 ? 1 : 0; } if (s > bs) { bs = s; best = x; } } return best; };
  const swap = (img, src, dst, like) => { const d = src.data, a = full(dst), b = full(like), ca = col(d, a), cb = col(d, b), at = (x, y) => (Math.max(0, Math.min(H - 1, y)) * W + Math.max(0, Math.min(W - 1, x))) * 4;
    for (let y = 0; y < a[3]; y++) for (let x = 0; x < a[2]; x++) { const px = at(a[0] + x, a[1] + y), by = y < a[3] / 2 ? y : b[3] - a[3] + y, edge = x < 5 || x >= a[2] - 5, bx = x < 5 ? x : x >= a[2] - 5 ? b[2] - a[2] + x : cb; let q = at(b[0] + bx, b[1] + by);
      if (!edge && y > 3 && y < a[3] - 4) { const z = at(a[0] + ca, a[1] + y); if (Math.abs(d[px] - d[z]) + Math.abs(d[px + 1] - d[z + 1]) + Math.abs(d[px + 2] - d[z + 2]) > 110) q = px; }
      for (let k = 0; k < 3; k++) img.data[px + k] = d[q + k]; } };
  const draw = (c, w, h, S) => { c.fillStyle = '#050607'; c.fillRect(0, 0, w, h); if (!S || S.on === 0 || !(S.n in ix)) return; O.clearRect(0, 0, W, H); raw(O, S.n); if (S.t && S.t.length) { const a = O.getImageData(0, 0, W, H), b = O.getImageData(0, 0, W, H), R = P.r[S.n]; for (const [x, y] of S.t) { swap(b, a, R[x], R[y]); swap(b, a, R[y], R[x]); } O.putImageData(b, 0, 0); } c.imageSmoothingEnabled = w < W; c.drawImage(off, 0, 0, w, h); };
  return { draw, order, ready, R: P.r, has: n => n in ix };
})();
