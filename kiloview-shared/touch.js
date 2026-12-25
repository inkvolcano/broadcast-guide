/* Touch screen of the Kiloview P3 and P3 Mini on a canvas. A screen is a list of rows; every touch spot is also listed in L.hit, so the practice page can lay buttons over it.
   Look measured in the pictures of the manuals. KVtouch(ctx, w, h, L, W, H, fn) draws screen L.scr with fn(U). */
const BXI = '#32363c', KVT = { cy: '#00cfff', bl: '#3f97ff', bg: '#272a33', hd: '#2f323b', box: '#35383d', tx: '#f1f3f5', dim: '#7d8289', gr: '#1fd07c' };
function KVtouch(c, w, h, L, W, H, fn) {
  c.save(); c.scale(w / W, h / H); if (L.rot) { c.translate(W, H); c.rotate(Math.PI); } c.fillStyle = KVT.bg; c.fillRect(0, 0, W, H); c.textBaseline = 'middle'; c.lineCap = 'round'; L.hit = []; L.max = 0; const F = '"Barlow",Arial,sans-serif', V = L.v;
  let clip = [0, H];
  const U = {
    c, L, V, W, H,
    t(s, x, y, z, o = {}) { c.font = `${o.w || 400} ${z}px ${F}`; c.textAlign = o.a || 'left'; c.fillStyle = o.c || KVT.tx; if (o.m && c.measureText(s).width > o.m) { c.font = `${o.w || 400} ${z * o.m / c.measureText(s).width}px ${F}`; } c.fillText(s, x, y); },
    b(x, y, w, h, q = KVT.box, r = 6, st) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); if (st) { c.strokeStyle = q; c.lineWidth = st; c.stroke(); } else { c.fillStyle = q; c.fill(); } },
    ln(q, z, ...p) { c.strokeStyle = q; c.lineWidth = z; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.stroke(); },
    ar(q, x, y, r, a = 0, b = 7, z) { c.beginPath(); c.arc(x, y, r, a, b); if (z) { c.strokeStyle = q; c.lineWidth = z; c.stroke(); } else { c.fillStyle = q; c.fill(); } },
    hit(x, y, w, h, act, n, k) { const a = Math.max(y, clip[0]), b = Math.min(y + h, clip[1]); if (b - a < 8) return; L.hit.push(L.rot ? [(W - x - w) / W, (H - b) / H, w / W, (b - a) / H, act, n, k] : [x / W, a / H, w / W, (b - a) / H, act, n, k]); },
    sw(x, y, on, act, n, k, s = 1) { U.b(x, y - 24 * s, 84 * s, 48 * s, on ? KVT.bl : '#202228', 24 * s); U.ar('#fff', x + (on ? 60 : 24) * s, y, 20 * s); U.hit(x, y - 26 * s, 84 * s, 52 * s, act, n, k); },
    seg(x, y, w, h, o, v, k, z = 25, wd) { U.b(x, y, w, h); let q = x; const tot = wd ? wd.reduce((a, b) => a + b) : o.length; o.forEach((s, i) => { const sw = w * (wd ? wd[i] : 1) / tot; if (s == v) U.b(q, y, sw, h, KVT.cy); U.t(s, q + sw / 2, y + h / 2 + 1, z, { a: 'center', w: s == v ? 600 : 400, c: s == v ? '#17303a' : '#d5d8da', m: sw - 6 }); U.hit(q, y, sw, h, `set:${k}=${s}`, s, k); q += sw; }); },
    /* icons, centred on x, y, about 40 wide at s = 1 */
    ic(i, x, y, s = 1, q = '#fff') { c.save(); c.translate(x, y); c.scale(s, s); const a = (r, f, t, z = 4) => U.ar(q, 0, 12, r, f, t, z);
      if (i == 'wifi') { a(24, -2.36, -.78); a(15, -2.36, -.78); U.ar(q, 0, 11, 4.5); }
      if (i == 'eth') { U.b(-17, -9, 34, 25, q, 4, 3.4); U.b(-9, -17, 18, 8, q, 2, 3.4); for (let n = 0; n < 4; n++) U.ln(q, 2.6, -9 + n * 6, 4, -9 + n * 6, 10); }
      if (i == 'sim') for (let n = 0; n < 4; n++) { c.fillStyle = q; c.fillRect(-17 + n * 9, 14 - 8 * (n + 1), 6, 8 * (n + 1)); }
      if (i == 'ap') { U.ar(q, 0, -2, 18, 2.2, 7.2, 3.6); U.ar(q, 0, -2, 10, 2.2, 7.2, 3.6); U.ar(q, 0, -2, 4.5); c.fillStyle = q; c.fillRect(-3, 2, 6, 16); }
      if (i == 'bond') { for (const r of [24, 17, 10]) U.ar(q, 0, 10, r, -2.9, -.24, 3); U.ar(q, 0, 9, 4.5); }
      if (i == 'cam') { U.b(-19, -14, 28, 28, q, 5, 3.4); c.fillStyle = q; c.beginPath(); c.moveTo(-9, -7); c.lineTo(3, 0); c.lineTo(-9, 7); c.fill(); c.fillRect(13, -13, 6, 26); }
      if (i == 'gear') { for (let n = 0; n < 8; n++) { c.save(); c.rotate(n * .785); c.fillStyle = q; c.fillRect(-5, -18, 10, 9); c.restore(); } U.ar(q, 0, 0, 9.5, 0, 7, 8); }
      if (i == 'adj') for (const [y, m] of [[-12, 4], [0, -7], [12, 7]]) { U.ln(q, 3.4, -16, y, 16, y); U.ln(q, 3.4, m, y - 5, m, y + 5); }
      if (i == 'rec') { U.ar(q, 0, 0, 19, 0, 7, 2.6); U.ar(q, 0, 0, 12); }
      if (i == 'cast') { U.ar(q, 0, 0, 4); for (const [f, r] of [[0, 9], [0, 15], [3.1416, 9], [3.1416, 15]]) U.ar(q, 0, 0, r, f - .75, f + .75, 2.6); }
      if (i == 'sun') { U.ar(q, 0, 0, 6.5); for (let n = 0; n < 8; n++) { const u = n * .785; U.ln(q, 2.4, Math.cos(u) * 11, Math.sin(u) * 11, Math.cos(u) * 14, Math.sin(u) * 14); } }
      if (i == 'lock') { U.b(-9, -3, 18, 15, q, 2); U.ar(q, 0, -4, 6, 3.14, 6.29, 3); }
      if (i == 'info') { U.ar(KVT.bl, 0, 0, 11.5, 0, 7, 2); U.ln(KVT.bl, 2.4, 0, -6, 0, 1); U.ar(KVT.bl, 0, 6, 1.6); }
      if (i == 'back') U.ln(q, 3.4, 5, -12, -7, 0, 5, 12);
      if (i == 'arrow') { U.ln(q, 3.4, -21, 0, 21, 0); U.ln(q, 3.4, 7, -13, 21, 0, 7, 13); }
      if (i == 'out') { U.ln(q, 3.4, -5, 14, -5, -14, -11, -7); U.ln(q, 3.4, 5, -14, 5, 14, 11, 7); }
      if (i == 'film') { U.b(-21, -14, 42, 28, q, 3, 3); for (const x of [-14, 14]) { U.ln(q, 2, x, -14, x, 14); for (const y of [-5, 5]) U.ln(q, 2, x, y, x < 0 ? -21 : 21, y); } c.fillStyle = q; c.beginPath(); c.moveTo(-5, -7); c.lineTo(7, 0); c.lineTo(-5, 7); c.fill(); }
      if (i == 'camo') { U.b(-20, -14, 27, 28, q, 5, 3); U.ar(q, -12, -6, 2.6); U.b(12, -9, 9, 18, q, 2, 3); }
      if (i == 'scr') { U.b(-21, -16, 42, 28, q, 3, 3); U.ln(q, 3, -12, 18, 12, 18); U.ln(q, 2, -14, -9, 14, 6); }
      if (i == 'wave') U.ln(q, 3, -20, 3, -12, 3, -6, -15, 2, 16, 8, -4, 12, 3, 20, 3);
      if (i == 'lay') { U.ln(q, 3, 0, -18, 19, -10, 0, -2, -19, -10, 0, -18); U.ln(q, 3, -19, -1, 0, 7, 19, -1); U.ln(q, 3, -19, 8, 0, 16, 19, 8); }
      if (i == 'phn') { U.ar(q, 0, -1, 17, 3.14, 6.29, 3); U.b(-20, 1, 8, 16, q, 3, 3); U.b(12, 1, 8, 16, q, 3, 3); for (const [x, y] of [[-6, 4], [0, 9], [6, 5]]) U.ln(q, 2, x, 7 - y / 2, x, 7 + y / 2); }
      if (i == 'mic') { U.b(-9, -24, 18, 30, q, 9); for (const y of [-14, -7]) U.ln(BXI, 2, -9, y, 9, y); U.ar(q, 0, -2, 15, .2, 2.94, 3); U.ln(q, 3, 0, 13, 0, 20); U.ln(q, 3, -9, 21, 9, 21); }
      if (i == 'rot') { U.b(-20, -16, 17, 30, q, 3, 3); U.b(-8, -4, 28, 19, '#32363c', 3); U.b(-8, -4, 28, 19, q, 3, 3); U.ln(q, 3, 2, -18, 12, -18, 15, -11); U.ln(q, 3, 10, -14, 15, -10, 19, -15); }
      if (i == 'rst') { U.ar(q, 0, 0, 17, -1.9, 2.9, 5); U.ln(q, 5, -13, -19, -7, -14, -14, -8); }
      if (i == 'pow') { U.ar(q, 0, 2, 17, -.95, 4.1, 4); U.ln(q, 4, 0, -20, 0, 0); }
      if (i == 'up') { U.ln(q, 2.4, 0, 8, 0, -8); U.ln(q, 2.4, -5, -3, 0, -8, 5, -3); }
      if (i == 'dn') { U.ln(q, 2.4, 0, -8, 0, 8); U.ln(q, 2.4, -5, 3, 0, 8, 5, 3); }
      c.restore(); },
    head(t, apply) { c.fillStyle = KVT.hd; c.fillRect(0, 0, W, 60); U.ic('back', 38, 30); U.hit(0, 0, 90, 60, 'back', 'Back', ''); U.t(t, W / 2, 31, 27, { a: 'center', m: W * .55 }); if (apply) { U.t('Apply', W - 20, 31, 25, { a: 'right', c: KVT.bl }); U.hit(W - 110, 0, 110, 60, 'apply', 'Apply', ''); } },
    /* part that scrolls: from y0 to the bottom, content height ch */
    body(y0, ch, f) { const max = Math.max(0, ch - (H - y0)), y = L.y[L.scr] = Math.min(max, Math.max(0, L.y[L.scr] || 0)); L.max = max; c.save(); c.beginPath(); c.rect(0, y0, W, H - y0); c.clip(); clip = [y0, H]; f(y0 - y); c.restore(); clip = [0, H]; if (max) { const vh = H - y0, bh = Math.max(40, vh * vh / ch); U.b(W - 9, y0 + 4 + (vh - bh - 8) * y / max, 5, bh, '#8b9095', 2.5); } }
  };
  fn(U); c.restore();
}
/* buttons over the canvas; drag or wheel scrolls */
function KVTlay(root, V, L, draw) {
  const b = root.querySelector('.tch'); if (!b) return; const cv = b.querySelector('canvas'), o = b.querySelector('.hs'), go = () => { draw(cv.getContext('2d'), cv.width, cv.height, L); o.innerHTML = L.hit.map(([x, y, w, h, a, n, k]) => `<button data-b="tap:${V.E(a)}" ${k ? `data-row="${k}"` : ''} aria-label="${V.E(n)}" title="${V.E(n)}" class="${k && k == L.hot ? 'on' : ''}" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%"></button>`).join(''); ; b.style.touchAction = L.max ? 'none' : 'pan-y'; }; go();
  const mv = d => { const s = L.scr, a = L.y[s] || 0, n = Math.min(L.max || 0, Math.max(0, a + (L.rot ? -d : d))); if (n == a) return false; L.y[s] = n; go(); return true; };
  b.onwheel = e => { if (mv(e.deltaY)) e.preventDefault(); }; let y0 = null, moved = 0; b.onpointerdown = e => { y0 = e.clientY; moved = 0; }; b.onpointermove = e => { if (y0 == null || !e.buttons) return; const d = (y0 - e.clientY) * cv.height / cv.clientHeight / (cv.width / L.W); if (Math.abs(d) > 6) { moved = 1; mv(d); y0 = e.clientY; } }; b.onclick = e => { if (moved) { e.stopPropagation(); moved = 0; } y0 = null; };
}
const KVTcss = `.tch{position:relative;margin:0 auto;background:#050506;padding:16px;border-radius:10px;user-select:none}.tch canvas{display:block;width:100%;height:auto;border-radius:3px}.hs{position:absolute;inset:16px}.hs button{position:absolute;background:none;border:0;padding:0;cursor:pointer;border-radius:4px}.hs button.on{box-shadow:0 0 0 2px #ffcf3e}.hs button:hover{background:rgba(255,255,255,.06)}`;
