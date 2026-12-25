/* Draws the display of the Zoom H4n Pro, 128 x 64 dots, with the letters and pictures of its manual. */
const H4NLCD = (() => {
  const W = 128, H = 64, F = H4NF;
  const make = () => { const b = new Uint8Array(W * H), D = { b,
    p: (x, y, v = 1) => { if (x >= 0 && x < W && y >= 0 && y < H) b[y * W + x] = v; },
    r: (x, y, w, h, v = 1) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) D.p(i, j, v); },
    t: (s, x, y, v = 1) => { let q = /^No\./.test(s) ? 3 : 0; for (const c of String(s).replace(/\.(?=WAV|MP3|WA$|W$)/, '·').replace(/^(N[oO])\./, '$1‚')) { const g = F[c]; if (g) g.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r >> (6 - i) & 1) D.p(x + i + (q > 0), y + j, v); }); q--; x += 7; } return x; },
    pic: (k, x = 0, y = 0, w = W, h = H, X = x, Y = y) => { const a = atob(PICS[k]); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = (y + j) * W + x + i; D.p(X + i, Y + j, a.charCodeAt(n >> 3) >> (7 - (n & 7)) & 1); } },
    inv: (x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) b[j * W + i] ^= 1; } }; return D; };
  const mid = s => Math.ceil((W - 7 * [...s].length) / 2);
  const title = (D, s, tag) => { D.r(0, 0, W, 11); if (tag) { D.pic(tag, 0, 0, 36, 11); D.t(s, 36, 2, 0); } else D.t(s, mid(s), 2, 0); };
  const foot = (D, v) => { D.r(0, 55, W, 9); if (v.tag2) v.tag2 == 'rec' ? D.pic('273', 0, 55, 29, 9) : D.pic('479', 0, 55, 29, 9); const s = v.foot; if (s == 'CANCEL') D.pic('475', 57, 55, 71, 9); if (s == 'EXIT') D.pic('548', 57, 55, 71, 9); if (/^F\d/.test(s)) { D.pic('479', 57, 55, 71, 9); if (s != 'F01') { D.r(111, 56, 15, 7, 1); D.t(s.slice(1), 111, 56, 0); } } if (s == 'PRJ') D.pic('606', 57, 55, 71, 9); };
  const scroll = (D, off, n) => { D.pic('479', 123, 12, 5, 4); D.pic('479', 123, 50, 5, 4); D.r(123, 16, 5, 34); const a = 17 + Math.round(32 * off / n), z = 17 + Math.round(32 * (off + 4) / n); if (a > 17) D.r(124, 17, 3, a - 17, 0); if (z < 49) D.r(124, z, 3, 49 - z, 0); };
  const list = (D, v) => { const menu = v.title == 'MENU', y0 = menu ? 18 : 16, bw = menu ? 65 : v.n > 4 ? 123 : W; if (!menu && v.two) D.r(72, 12, 1, 42);
    v.rows.forEach((r, i) => { const y = y0 + 9 * i, on = i == v.sel; if (on) D.r(0, y - 1, bw, 9); if (on && v.two) D.r(72, y - 1, 1, 9, 0); const [a, b] = r.n.split('   '); D.t(a, 1, y, on ? 0 : 1); if (b) D.t(b, 66, y, on ? 0 : 1); if (v.two) D.t(r.a ? '→' : r.v, 73, y, on ? 0 : 1); });
    if (menu) D.pic(ICON[v.rows[v.sel].n] || '469', 65, 11, 58, 44); if (v.n > 4) { D.r(123, 12, 5, 42, 0); scroll(D, v.off, v.n); } };
  const ICON = { FOLDER: '826', PROJECT: '948', FILE: '259', EFFECT: '606', INPUT: '469', REC: '298', 'REC MODE': '336', TOOL: '542', MIXER: '800', 'PLAY MODE': '768', SYSTEM: '083', 'SD CARD': '1081', USB: '110', MODE: '132' };
  const over = (D, v) => v.over.forEach(o => { const [k, ...a] = o; if (k == 'cut') D.pic(...a); if (k == 't') D.t(a[0], a[1], a[2], a[3] ?? 1); if (k == 'r') D.r(...a); if (k == 's') small(D, ...a); if (k == 'inv') D.inv(...a); if (k == 'brk') brk(D, ...a); });
  /* the four corners that mark the chosen field */
  const brk = (D, x, y, w, h) => { for (const [a, b, u, v] of [[x, y, 1, 1], [x + w - 1, y, -1, 1], [x, y + h - 1, 1, -1], [x + w - 1, y + h - 1, -1, -1]]) { D.r(u > 0 ? a : a - 2, b, 3, 1); D.r(a, v > 0 ? b : b - 2, 1, 3); } };
  const small = (D, s, x, y, v = 1) => { for (const c of s) { const g = ZFONT.s[c]; if (!g) { x += 4; continue; } for (let j = 1; j < g.length; j++) for (let i = 0; i < g[0]; i++) if (g[j] >> (g[0] - 1 - i) & 1) D.p(x + i, y + j - 1, v); x += g[0] + 1; } };
  function vm(v) { const D = make(), t = v.t; if (t == 'off') return D; if (t == 'pic') { D.pic(v.pic); v.over && over(D, v); return D; }
    title(D, v.title, v.tag);
    if (t == 'list') list(D, v);
    if (t == 'num') { const s = v.v, w = 7 * [...s].length + 1, x = Math.floor((W - w) / 2); D.r(x, 23, w, 9); D.t(s, x + 1, 24, 0); }
    if (t == 'yes') { v.lines.forEach((l, i) => D.t(l, mid(l), 16 + 9 * i)); (v.btns || []).forEach((s, i) => { const y = 34 + 9 * i; if (i == v.sel) D.r(0, y - 1, W, 9); D.t(s, 54, y, i == v.sel ? 0 : 1); }); }
    foot(D, v); v.over && over(D, v); return D; }
  const draw = (c, w, h, v) => { const D = vm(v), k = w / W, l = h / H, g = k > 4 ? .6 : 0; c.fillStyle = v.t == 'off' ? '#8f96b4' : '#bccbf6'; c.fillRect(0, 0, w, h); c.fillStyle = '#2f3f9c'; for (let y = 0; y < H; y++) for (let x = 0, a = -1; x <= W; x++) { const q = x < W && D.b[y * W + x]; if (q && a < 0) a = x; if (!q && a >= 0) { c.fillRect(a * k, y * l, (x - a) * k - g, l - g); a = -1; } } };
  return { vm, draw, make };
})();
