/* Display of the Zoom R8 and R24, 128 x 64 dots. rLCD(c, w, h, vm, colours): vm is
   { pic } a picture from the manual, with vm.soft (names of the four keys) and vm.cut (areas to clear, vm.txt to write), or
   { t, rows: [[name, value, arrow]], i, top, soft, ar } a list, or { yn: title, i } the question with YES and NO. */
const RBITS = {}; const rGet = (P, k) => RBITS[k] || (RBITS[k] = Uint8Array.from(atob(P[k]), c => c.charCodeAt(0)));
function rFrame(v, PIC) {
  const B = new Uint8Array(8192), at = (x, y, q) => { if (x >= 0 && x < 128 && y >= 0 && y < 64) B[y * 128 + x] = q; }, box = (x, y, w, h, q = 1) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) at(i, j, q); };
  const glyph = (hex, w, x, y, q, f) => { const n = parseInt(hex.slice(0, -4) || '0', 16), m = parseInt(hex.slice(-4), 16), N = w * 7; for (let k = 0; k < N; k++) { const p = N - 1 - k, on = p >= 16 ? Math.floor(n / 2 ** (p - 16)) & 1 : m >> p & 1; if (on) { at(x + k % w, y + (k / w | 0), q); if (f) at(x + 1 + k % w, y + (k / w | 0), q); } } };
  const L = (s, x, y, q = 1, max = 127) => { for (const c of String(s)) { if (x + 5 > max) break; if (RZF.L[c]) glyph(RZF.L[c], 5, x, y, q); x += 6; } };
  const T = (s, x, y, q = 1) => { for (const c of String(s)) { if (RZF.T[c]) glyph(RZF.T[c], 6, x, y, q); else if (RZF.L[c]) glyph(RZF.L[c], 5, x, y, q, 1); x += 7; } };
  const strip = (rows, w, x, y, inv) => rows.forEach((h, j) => { const n = parseInt(h, 16); for (let i = 0; i < w; i++) at(x + i, y + j, (Math.floor(n / 2 ** (w - 1 - i)) & 1) ^ (inv ? 1 : 0)); });
  const title = s => { box(0, 0, 128, 9); T(s, 64 - Math.floor(7 * s.length / 2), 1, 0); }, soft = S => S.forEach((n, i) => { box(1 + 32 * i, 57, 30, 7); if (n && RZF.S[n]) strip(RZF.S[n], 30, 1 + 32 * i, 57); });
  const tri = (x, y, d, q) => { for (let j = 0; j < 7; j++) { const w = 2 * (4 - Math.abs(j - 3)); for (let i = 0; i < w; i++) at(d > 0 ? x + i : x + 7 - i, y + j, q); } };
  if (v.pic) { const b = rGet(PIC, v.pic); for (let i = 0; i < 8192; i++) B[i] = b[i >> 3] >> (7 - i % 8) & 1; (v.cut || []).forEach(a => box(...a, 0)); (v.txt || []).forEach(([s, x, y, big]) => big ? T(s, x, y) : L(s, x, y)); if (v.soft) { box(0, 56, 128, 8, 0); soft(v.soft); } (v.inv || []).forEach(([x, y, w, h]) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) B[j * 128 + i] ^= 1; }); return B; }
  if (v.yn) { const b = rGet(PIC, 'yes'); for (let i = 0; i < 8192; i++) B[i] = b[i >> 3] >> (7 - i % 8) & 1; title(v.yn.length > 18 ? v.yn.slice(0, 18) : v.yn); if (v.i) for (let k = 33 * 128; k < 50 * 128; k++) B[k] ^= 1; return B; }
  title(v.t); if (v.ar) { if (v.ar & 1) tri(1, 1, -1, 0); if (v.ar & 2) tri(119, 1, 1, 0); }
  const n = v.rows.length, top = v.top || 0, wide = v.rows.every(r => r.length < 2), bar = n > 5; if (!wide) box(60, 9, 1, 48);
  v.rows.slice(top, top + 5).forEach((r, j) => { const y = 11 + 9 * j, on = top + j == v.i; L(r[0], 1, y + 1, 1, wide ? 122 : 60); if (r[3]) strip(RZF.A, 24, 36, y, 0); if (r[1] != null) L(r[1], 62, y + 1, 1, r[2] ? 113 : bar ? 121 : 127); if (r[2]) tri(114, y + 1, 1, 1); if (on) { for (let yy = y; yy < y + 9; yy++) for (let x = 0; x < (bar ? 122 : 128); x++) { if (r[3] && x >= 36 && x < 60) continue; B[yy * 128 + x] ^= 1; } } });
  if (bar) { box(122, 9, 6, 48, 0); const a = 18, H = 31, h = Math.max(6, Math.round(H * 5 / n)), y = a + Math.round((H - h) * top / (n - 5)); box(123, a - 1, 5, 1); box(123, a + H, 5, 1); box(123, a, 1, H); box(127, a, 1, H); box(123, y, 5, h); [[125, 1], [124, 3], [123, 5]].forEach(([x, w], j) => { box(x, 12 + j, w, 1); box(x, a + H + 5 - j, w, 1); }); }
  soft(v.soft || ['', '', '', '']); return B;
}
function rLCD(c, w, h, v, PIC, col) { const B = rFrame(v, PIC), sx = w / 136, sy = h / 70, ox = 4 * sx, oy = 3 * sy; c.fillStyle = col[0]; c.fillRect(0, 0, w, h); c.fillStyle = col[1]; for (let y = 0; y < 64; y++) for (let x = 0; x < 128; x++) if (B[y * 128 + x]) { let n = 1; while (x + n < 128 && B[y * 128 + x + n]) n++; c.fillRect(ox + x * sx, oy + y * sy, n * sx + .3, sy + .3); x += n - 1; } }
