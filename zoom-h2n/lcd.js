/* Draws the display of the Zoom H2n, 128 x 64 dots, with the letters and pictures of its manual. */
const H2NLCD = (() => {
  const W = 128, H = 64, F = H2NF;
  const make = () => { const b = new Uint8Array(W * H), D = { b, ink: 1,
    p: (x, y, v = 1) => { if (x >= 0 && x < W && y >= 0 && y < H) b[y * W + x] = v; },
    r: (x, y, w, h, v = 1) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) D.p(i, j, v); },
    t: (s, x, y, v = 1) => { for (const c of String(s).replace(/\.(?=WAV|MP3|WA$|W$)/, '·')) { const g = F[c]; if (g) g.forEach((r, j) => { for (let i = 0; i < 7; i++) if (r >> (6 - i) & 1) D.p(x + i, y + j, v); }); x += 7; } return x; },
    pic: (k, x = 0, y = 0, w = W, h = H, X = x, Y = y) => { const a = atob(PICS[k]); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = (y + j) * W + x + i; D.p(X + i, Y + j, a.charCodeAt(n >> 3) >> (7 - (n & 7)) & 1); } } }; return D; };
  const mid = s => Math.ceil((W - 7 * [...s].length) / 2);
  const title = (D, s, tag) => { D.r(0, 0, W, 13); if (tag) { tagBox(D, 1, 2, tag); D.t(s, 29, 3, 0); } else D.t(s, mid(s), 3, 0); };
  /* the PLAY, repeat and REC labels: dark letters in a round box, reversed in a title bar */
  const TAG = { play: ['080', 1, 14], ab: ['091', 1, 14], rec: ['057', 1, 14] };
  const tagBox = (D, x, y, k) => { const [n, a, b] = TAG[k], q = make(); q.pic(n); for (let j = 0; j < 9; j++) for (let i = 0; i < 28; i++) if (q.b[(b + j) * W + a + i]) D.p(x + i, y + j, 0); };
  const bar = D => D.r(0, 55, W, 9), foot = (D, s) => { bar(D); if (s == 'CANCEL') return D.pic('138', 50, 55, 78, 9); if (s == 'EXIT') { D.pic('114', 60, 55, 68, 9); return; } if (s) D.t(s, W - 7 * [...s].length, 56, 0); };
  const scroll = (D, off, n, max) => { D.pic('051', 123, 14, 5, 4); D.pic('051', 123, 51, 5, 3); D.r(123, 18, 5, 32); const a = 19 + Math.round(30 * off / n), z = 19 + Math.round(30 * (off + max) / n); if (a > 19) D.r(124, 19, 3, a - 19, 0); if (z < 49) D.r(124, z, 3, 49 - z, 0); };
  const list = (D, vm) => { const bw = vm.wide || (vm.n > 4 ? 122 : W); vm.rows.forEach((r, i) => { const y = 17 + 9 * i, on = i == vm.sel; if (on) D.r(0, y - 1, bw, 9); D.t(r.n, 1, y, on ? 0 : 1); }); if (vm.n > 4) scroll(D, vm.off, vm.n, 4); };
  const box = (D, s, y, w, x) => { D.r(x, y, w, 9); D.t(s, x + 1, y + 1, 0); const c = x + w - 4; D.p(c, y + 1, 0); D.r(c - 1, y + 2, 3, 1, 0); D.r(c - 2, y + 3, 5, 1, 0); D.r(c - 2, y + 5, 5, 1, 0); D.r(c - 1, y + 6, 3, 1, 0); D.p(c, y + 7, 0); };
  const MENU = { FOLDER: '051', FILE: '111', INPUT: '032', REC: '059', TOOL: '070', SYSTEM: '036', 'SD CARD': '259', USB: '175' };
  function vm(v) { const D = make(), t = v.t; if (t == 'off') return D; if (t == 'pic') { D.pic(v.pic); v.over && over(D, v); return D; }
    if (t == 'list') { title(D, v.title, v.tag); if (v.title == 'MENU') { const s = v.rows[v.sel]; list(D, { ...v, wide: 65 }); D.pic(MENU[s.n], 66, 14, 57, 40); } else list(D, v); }
    if (t == 'num') { title(D, v.title, v.tag); if (v.name) D.t(v.name, mid(v.name), 17); const s = v.v, n = [...s].length, lev = v.lev, w = lev ? 33 : 7 * n + (v.sp ? 14 : 9); box(D, lev ? s.padStart(3) : s, v.name ? 31 : 23, w, Math.floor((W - w) / 2)); }
    if (t == 'yes') { title(D, v.title); v.lines.forEach((l, i) => D.t(l, mid(l), 16 + 9 * i)); if (v.btns) v.btns.forEach((s, i) => { const y = 34 + 9 * i; if (i == v.sel) D.r(0, y - 1, W, 9); D.t(s, i ? 54 : 54, y, i == v.sel ? 0 : 1); }); }
    if (t == 'text') { title(D, v.title); [...v.s].forEach((c, i) => D.t(c, 28 + 7 * i, 24)); }
    foot(D, v.foot); v.over && over(D, v); return D; }
  const small = (D, s, x, y, v = 1) => { for (const c of s) { const g = ZFONT.s[c]; if (!g) { x += 4; continue; } for (let j = 1; j < g.length; j++) for (let i = 0; i < g[0]; i++) if (g[j] >> (g[0] - 1 - i) & 1) D.p(x + i, y + j - 1, v); x += g[0] + 1; } };
  /* small changes on top of a picture: [kind, ...] */
  const over = (D, v) => v.over.forEach(o => { if (o[0] == 'cut') D.pic(...o.slice(1)); if (o[0] == 't') D.t(o[1], o[2], o[3], o[4] ?? 1); if (o[0] == 'r') D.r(...o.slice(1)); if (o[0] == 'box') box(D, ...o.slice(1)); if (o[0] == 's') small(D, ...o.slice(1)); if (o[0] == 'tag') tagBox(D, ...o.slice(1)); });
  const draw = (c, w, h, v) => { const D = vm(v), k = w / W, l = h / H, g = k > 4 ? .6 : 0; c.fillStyle = v.t == 'off' ? '#7f867c' : '#dfe6e4'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b1f22'; for (let y = 0; y < H; y++) for (let x = 0, a = -1; x <= W; x++) { const q = x < W && D.b[y * W + x]; if (q && a < 0) a = x; if (!q && a >= 0) { c.fillRect(a * k, y * l, (x - a) * k - g, l - g); a = -1; } } };
  return { vm, draw, make };
})();
