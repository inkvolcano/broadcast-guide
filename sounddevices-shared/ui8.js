/* The 320 x 240 screen of the Sound Devices 8-Series, drawn from the screen pictures in the user guides.
   Used by the 3D models and by the practice screens. SD8.cfg (from the guide's menus.js) holds the menus of one model.
   State S is plain data: { pw, st:[{id,sel,off,arg,pop,edit}], v:{key:value}, m:{key:state}, ch:[...], ... } */
const SD8 = (() => {
const U = {}, cfg = () => U.cfg, W = 320, H = 240;
const F = (s, w = 400) => `${w} ${s}px Ubuntu,"Barlow Semi Condensed",Barlow,Arial,sans-serif`;
let g;
const tx = (t, x, y, s = 16, c = '#fff', a = 'left', w = 400, max) => { g.font = F(s, w); g.fillStyle = c; g.textAlign = a; g.textBaseline = 'middle'; max ? g.fillText(t, x, y, max) : g.fillText(t, x, y); };
const bx = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const ST = { off: ['#5a5a5a', '#262626', '#050505', '#fff'], blue: ['#2a2aff', '#0808ff', '#0000c8', '#fff'], green: ['#b4ff8c', '#98f272', '#5fdc3a', '#000'], orange: ['#ffa92e', '#ff9414', '#d85c00', '#000'], sky: ['#9adcff', '#6cb4f4', '#3a80dc', '#000'], red: ['#ff3a3a', '#fa1010', '#d00000', '#fff'], hot: ['#ff7a30', '#ff4a10', '#d42000', '#000'], hotw: ['#ff7a30', '#ff4a10', '#d42000', '#fff'], dim: ['#2c2c2c', '#1c1c1c', '#0a0a0a', '#4a4a4a'], white: ['#fff', '#fff', '#fff', '#000'], plain: ['#0000ff', '#0000ff', '#0000ff', '#fff'], black: ['#050505', '#000', '#000', '#fff'] };
U.ST = ST;
const face = (x, y, w, h, st, hot) => { const c = ST[st] || ST.off, q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, c[0]); q.addColorStop(.35, c[1]); q.addColorStop(1, c[2]); rr(x, y, w, h, Math.min(2.5, h / 4)); g.fillStyle = q; g.fill(); g.lineWidth = hot ? 1.8 : 1; g.strokeStyle = hot ? '#ff1010' : st == 'plain' || st == 'white' ? '#fff' : '#7c7c7c'; g.stroke(); return c[3]; };
const btn = (x, y, w, h, st, t, o = {}) => { const c = face(x, y, w, h, st, o.hot), L = String(t).split('\n'), s = o.s || (h < 14.5 ? 13.5 : 15); if (L.length > 1) { const p = o.p || 14; tx(L[0], x + w / 2, y + h / 2 - p / 2, L[0].length > 11 ? 12 : s, o.c || c, 'center', 400, w - 2); tx(L[1], x + w / 2, y + h / 2 + p / 2 + 1, s, o.c || c, 'center', 400, w - 2); } else tx(t, x + w / 2, y + h / 2 + .7, s, o.c || c, 'center', o.hot ? 700 : 400, w - 2); };
const mic = (x, y) => { g.strokeStyle = '#fff'; g.lineWidth = 1.8; rr(x - 3.6, y - 11.5, 7.2, 14, 3.6); g.stroke(); g.beginPath(); g.arc(x, y - 1, 6.6, 0, Math.PI); g.moveTo(x, y + 5.6); g.lineTo(x, y + 11); g.moveTo(x - 4.4, y + 11); g.lineTo(x + 4.4, y + 11); g.stroke(); };
const phones = (x, y, c = '#fff') => { g.strokeStyle = c; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, 5, Math.PI, 0); g.stroke(); bx(x - 6, y - 1, 3.4, 6.5, c); bx(x + 2.6, y - 1, 3.4, 6.5, c); };
const title = (t, y = 8) => tx(t, 161, y, 16, '#fff', 'center', 400, 312);
/* dB to pixels: the marks on the pictured scales */
const lin = (p, d) => { if (d <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (d <= p[i][0]) { const [a, b] = p[i - 1], [c, e] = p[i]; return b + (d - a) / (c - a) * (e - b); } return p[p.length - 1][1]; };
const HX = [[-50, 12], [-35, 95], [-20, 181], [-12, 222], [0, 291]], VY = [[-50, 188], [-35, 159], [-20, 130], [-12, 112], [0, 90]];
const pk = d => d > -9.5 ? '#ff3c00' : d > -20 ? '#ffee00' : '#10ff10';
U.level = (S, i) => { const c = S.ch[i]; if (!c.on || c.mute || c.sig == null) return null; const d = c.sig + (c.trim - c.trim0) + (c.iso == 'Post' ? c.fad : 0); return d <= -50 ? null : Math.min(0, d); };
const hbar = (d, y, h, p, x1 = 294) => { bx(12, y, x1 - 12, h, '#232323'); if (d == null) return; const x = lin(HX, d); bx(12, y, Math.min(x, 181) - 12, h, '#00d000'); if (x > 181) bx(181, y, Math.min(x, 222) - 181, h, '#b8b400'); if (x > 222) bx(222, y, x - 222, h, '#a02800'); if (p != null) bx(lin(HX, p) - 2, y, 4, h, pk(p)); };

function home(S, top) {
 const rec = S.rec, c = rec ? '#ff0000' : '#fff'; tx(S.name, 3, 8, 18, c, 'left', 700);
 cfg().media.forEach(([n, left], i) => { const x = 6 + i * 75; tx(n, x, 25, 13.5, rec ? '#e00000' : S.v.drive == n ? '#3cd03c' : '#fff'); bx(x + 25, 19, 38, 13, '#009a00'); tx(left, x + 27, 25.5, 13.5); });
 if (S.q) tx('Q' + String(S.q).padStart(2, '0'), 213, 8, 16.5, '#5aa8ff'); tx(cfg().dcv, 297, 7, 13.5, '#fff', 'right'); bx(306, 0, 8, 5, '#3cff3c'); { const q = g.createLinearGradient(300, 0, 320, 0); q.addColorStop(0, '#2fe02f'); q.addColorStop(1, '#12a412'); rr(300, 3, 19, 30, 2); g.fillStyle = q; g.fill(); } tx('DC', 310, 18, 14, '#fff', 'center');
 for (const [t, x] of [['-50', 1], ['-35', 86], ['-20', 168], ['-12', 213], ['0', 286], ['Lim', 300]]) tx(t, x, 39, 12.5);
 const lr = S.lr, off = S.ch.every((q, i) => U.level(S, i) == null); hbar(off ? null : lr[0], 45, 12, lr[1]); hbar(off ? null : lr[0], 59, 12, lr[1]);
 bx(0, 45, 12, 26, '#fff'); bx(1, 46, 10, 24, S.lrarm ? '#ff0000' : '#000'); tx('L', 7, 52, 12, '#fff', 'center'); tx('R', 7, 65.5, 12, '#fff', 'center');
 tx('Lim', 7, 80, 12.5); for (const [t, y, x] of [['0', 92, 13], ['-12', 113, 8], ['-20', 130, 8], ['-35', 160, 8], ['-50', 188, 8]]) { tx(t, x, y, 12.5); }
 for (const y of [90, 113, 131, 159, 187]) bx(32, y - 1, 288, 2, '#2c2c2c');
 const mb = S.mbase || 0; for (let j = 0; j < 8; j++) { const i = j + mb, x = 35 + j * 36, q = S.ch[i], w = 33, d = U.level(S, i); bx(x - 3, 88, 3, 112, '#000'); bx(x, 88, w, 100, q.on ? '#232323' : '#0c0c0c');
  if (d != null) { const y = lin(VY, d); bx(x, Math.max(y, 128), w, 188 - Math.max(y, 128), '#00d000'); if (y < 128) bx(x, Math.max(y, 112), w, 128 - Math.max(y, 112), '#b8b400'); if (y < 112) bx(x, y, w, 112 - y, '#a02800'); const p = Math.min(0, d + q.pk), py = lin(VY, p); bx(x, py - 2, w, 4, pk(p)); }
  if (S.m.autoOn && S.v.auto == 'Dugan Automixer' && S.m['am' + (i + 1)]) bx(x - 3, 120, 39, 2, '#800080');
  g.save(); g.translate(x + 17, 186); g.rotate(-Math.PI / 2); tx(q.name, 0, 0, 12.5, '#fff', 'left', 400, 92); g.restore();
  if (q.arm) bx(x, 188, w, 12, '#ff0000'); if (S.track == i) { g.strokeStyle = '#fff'; g.lineWidth = 1; g.strokeRect(x + .5, 188.5, w - 1, 11); } tx(String(i + 1), x + 17, 194.5, 12.5, q.arm ? '#fff' : '#8a8a8a', 'center'); }
 tx(S.el, 1, 211, 14, rec ? '#d00000' : '#fff'); tx(S.tc, 3, 228.5, 20, c, 'left', 400, 101);
 const lt = S.last && S.last.t ? S.last : null; tx(lt ? lt.a : 'INT:' + S.v.rate, 120, 211, 14, lt ? lt.c : '#8f8c10', 'left', 400, 64); tx('FPS:' + String(S.v.fps).split(' ')[0], 121, 228.5, 14, '#ffff00');
 phones(243, 214); tx(S.hp, 255, 214, 14.5, '#fff', 'left', 400, 63); cfg().returns(tx, bx);
}
const meterHead = (t, d, p, y = 27, lim = 1, w = 294) => { bx(0, 0, w, y - 1, '#232323'); if (d != null) { const k = w / 294, X = v => lin(HX, v) * k; bx(0, 0, Math.min(X(d), 181 * k), y - 1, '#00d000'); if (d > -20) bx(181 * k, 0, X(d) - 181 * k, y - 1, '#b8b400'); if (p != null) bx(X(p) - 2, 0, 4, y - 1, pk(p)); } tx(t, 2, y / 2 - .5, 17, '#fff', 'left', 700, 180); };
const scale = (y, o) => { for (const [t, x] of o || [['-50', 1], ['-35', 85], ['-20', 166], ['-12', 211], ['0', 283], ['Lim', 299]]) tx(t, x, y, 12.5); };
/* channel screen: the fields the Select knob walks through */
U.chf = S => cfg().chFields;
function channel(S, top) {
 const n = top.arg, q = S.ch[n], d = U.level(S, n); meterHead('Ch' + (n + 1) + ': ' + q.name, d, d == null ? null : Math.min(0, d + q.pk), 20); scale(28, [['-50', 1], ['-35', 85], ['-20', 167], ['-12', 212], ['0', 286], ['Lim', 300]]);
 tx('Trim', 6, 56, 14.5); tx(q.on ? q.trim.toFixed(1) + ' dB' : '-inf', 153, 56, 14.5, '#fff', 'right'); tx('Fader', 166, 56, 14.5); tx(q.fad <= -50 ? '-inf' : q.fad.toFixed(1) + ' dB', 314, 56, 14.5, '#fff', 'right');
 U.chf(S).forEach((f, i) => { const [k, x, y, w] = f, s = top.sel == i, ed = top.edit && s; { const na = k == 'na' && !S.m.nsOn, c = s ? ST.blue : na ? ['#3a3a3a', '#343434', '#282828'] : ['#2e2e2e', '#1c1c1c', '#000']; const a = g.createLinearGradient(0, y - 10, 0, y + 10); a.addColorStop(0, ed ? '#ff7a30' : c[0]); a.addColorStop(.5, ed ? '#ff4a10' : c[1]); a.addColorStop(1, ed ? '#d42000' : c[2]); rr(x, y - 10, w, k == 'lim' ? 23 : 20, 3); g.fillStyle = a; if (!['hp', 'copy'].includes(k) || s) g.fill(); }
  const r = x + w - 3, R = (t, c = '#fff') => tx(t, r, y, 14, c, 'right');
  const NP = v => v == 'Pre' ? '#00f000' : v == 'Post' ? '#ff9414' : '#fff', nsq = S.m['ns' + (n + 1)];
  if (k == 'src') { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x + 11, y + .5, 8.4, Math.PI * 1.25, Math.PI * .75 + Math.PI * 2 - .01); g.stroke(); g.beginPath(); g.moveTo(x, y + .5); g.lineTo(x + 15, y + .5); g.moveTo(x + 11, y - 3); g.lineTo(x + 15, y + .5); g.lineTo(x + 11, y + 4); g.stroke(); R(U.srcName(q)); }
  if (k == 'link') { g.strokeStyle = '#fff'; g.lineWidth = 2.4; g.strokeRect(x + 2, y - 3, 10, 6); g.strokeRect(x + 14, y - 3, 10, 6); bx(x + 9, y - 1, 8, 2, '#fff'); R(q.link); }
  if (k == 'hpfon') { g.strokeStyle = q.hpfOn ? '#00ff00' : '#e8e8e8'; g.lineWidth = 2; g.beginPath(); g.moveTo(x + 4, y + 7); g.lineTo(x + 8, y - 2); g.lineTo(x + 20, y - 2); g.stroke(); }
  if (k == 'hpf') R(q.hpf + ' Hz', q.hpfOn ? '#fff' : '#4c4c4c'); if (k == 'delay') { tx('Delay', x + 3, y, 14.5); R(q.delay.toFixed(1) + ' ms'); } if (k == 'lim') tx('Lim', x + 5, y, 14.5, q.lim ? '#00f000' : '#fff');
  if (k == 'comp') { tx('Comp', x + 4, y, 14.5); R(q.comp, NP(q.comp)); } if (k == 'iso') { tx('Iso', x + 2, y, 14.5); R(q.iso, NP(q.iso)); } if (k == 'eq') { tx('EQ', x + 2, y, 14.5); R(q.eq, NP(q.eq)); }
  if (k == 'am') tx('Automix', x + w / 2, y, 14.5, !S.m.autoOn ? '#4c4c4c' : S.m['am' + (n + 1)] ? '#b020b0' : '#fff', 'center'); if (k == 'na') { const c = S.m.nsOn ? '#fff' : '#4c4c4c'; tx(S.v.nsMode == 'CEDAR sdnx' ? 'NX' : 'NA', x + 4, y, 14.5, c); R(S.m.nsOn && nsq ? q.na + ' dB' : '—', c); }
  if (k == 'pol') { const c = q.pol ? '#00ff00' : '#fff'; g.strokeStyle = c; g.lineWidth = 2; g.beginPath(); g.arc(x + 15, y + 1, 6, 0, 7); g.moveTo(x + 8, y + 9); g.lineTo(x + 22, y - 7); g.stroke(); }
  if (k == 'copy') { g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.strokeRect(x + 6, y - 6, 8, 11); bx(x + 9, y - 4, 9, 12, '#000'); g.strokeRect(x + 9.5, y - 3, 8, 11); }
  if (k == 'bus') { const B = cfg().buses, p = cfg().busPitch || 9; B.forEach((b, j) => { const v = S.m['c' + n + 'b' + b]; tx(b, x + w / 2 + (j - (B.length - 1) / 2) * p, y, 14.5, { Post: '#ff5010', Pre: '#00f000', Send: '#6cc0ff' }[v] || '#fff', 'center'); }); }
  if (k == 'hp') { phones(x + 55, y + 2); tx(S.pfl ? 'PFL ' + (n + 1) : S.hp, r - 1, y, 14.5, '#fff', 'right', 400, 48); } });
 mic(25, 226); btn(53, 216, 49, 22, q.mute ? 'blue' : 'off', 'Mute'); btn(107, 216, 102, 22, 'off', ''); for (const [t, x, c] of [['L', 123, q.pan < 0], ['C', 158, !q.pan], ['R', 193, q.pan > 0]]) tx(t, x, 227.5, 15, c ? '#ff5010' : '#fff', 'center'); btn(213, 216, 102, 22, q.arm ? 'red' : 'off', 'Arm');
}
U.srcName = q => { const t = q.src; if (!t) return 'Off'; const n = t.replace(/^[a-z]+/, ''), k = t.slice(0, t.length - n.length); return k == 'm' ? (q.line ? 'Line-' : 'Mic-') + n + (q.phan ? '/Ph' : '') : ({ a: 'AES ', u: 'USB ', r: 'Return ', d: 'Dante ', s: 'SL-6 ' })[k] + n; };
/* the equalizer: the curve is worked out with common filter formulas, because the guide shows one picture only */
const biq = (c, f) => { const w = 2 * Math.PI * f / 48000, C = Math.cos(w), Z = Math.sin(w), C2 = Math.cos(2 * w), Z2 = Math.sin(2 * w), n = (a, b, d) => Math.hypot(a + b * C + d * C2, b * Z + d * Z2); return 20 * Math.log10(n(c[0], c[1], c[2]) / n(c[3], c[4], c[5])); };
const eqc = (e, i) => { const A = 10 ** (e.g / 40), w = 2 * Math.PI * e.f / 48000, C = Math.cos(w), al = Math.sin(w) / 2 / (e.q || 1); if (i == 1 || e.t == 'Peak') return [1 + al * A, -2 * C, 1 - al * A, 1 + al / A, -2 * C, 1 - al / A]; const q = 2 * Math.sqrt(A) * Math.sin(w) / 2 / Math.max(.5, Math.min(1, e.q)), s = i ? 1 : -1; return [A * (A + 1 + s * (A - 1) * C + q), -s * 2 * A * (A - 1 + s * (A + 1) * C), A * (A + 1 + s * (A - 1) * C - q), A + 1 - s * (A - 1) * C + q, s * 2 * (A - 1 - s * (A + 1) * C), A + 1 - s * (A - 1) * C - q]; };
U.eqdb = (q, f) => { let d = 0; q.eb.forEach((e, i) => { if (!e.off) d += biq(eqc(e, i), f); }); if (q.hpfOn || q.eqDemo) d -= 10 * Math.log10(1 + (q.hpf / f) ** 6); return d; };
const FX = f => 35 + 281 * Math.log10(f / 20) / 3, GY = d => 115.5 - Math.max(-15, Math.min(15, d)) * 4.6;
const fq = f => f >= 10000 ? (f / 1000).toFixed(1) + 'k' : f + 'Hz';
function eqs(S, top) { const n = top.arg, q = S.ch[n], on = q.eq != 'Off'; meterHead('Ch' + (n + 1) + ': ' + q.name, null, null, 20); scale(28, [['-50', 1], ['-35', 85], ['-20', 167], ['-12', 212], ['0', 286], ['Lim', 300]]);
 for (const [t, f] of [['20', 20], ['100', 100], ['500', 500], ['1k', 1000], ['5k', 5000], ['10k', 10000], ['20k', 20000]]) { const x = FX(f); bx(x - .5, 46, 1, 139, '#444'); tx(t, Math.min(x + 1, 311), 40.5, 12.5, '#fff', 'center'); } for (let d = 15; d >= -15; d -= 5) { bx(28, GY(d) - .5, 288, 1, '#444'); tx(String(d), 17, GY(d) + 1.5, 13, '#fff', d < 0 ? 'right' : 'right'); } for (let d = -15; d < 15; d++) bx(31, GY(d) - .5, 4, 1, '#444');
 const P = f => GY(U.eqdb(q, f)); g.strokeStyle = on ? '#fff' : '#777'; g.lineWidth = 1.3; g.beginPath(); for (let i = 0; i <= 140; i++) { const f = 20 * 10 ** (i / 140 * 3); g[i ? 'lineTo' : 'moveTo'](FX(f), P(f)); } g.stroke(); const dot = (f, c, s) => { g.beginPath(); g.arc(FX(f), P(f), s ? 7 : 5.5, 0, 7); if (s) { g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(FX(f), P(f), 5.5, 0, 7); } g.fillStyle = c; g.fill(); }; dot(q.hpf, '#0000ff'); q.eb.forEach((e, i) => dot(e.f, ['#ff3c00', '#ffff00', '#00f000'][i], q.band == i));
 q.eb.forEach((e, i) => tx('LMH'[i] + ':' + fq(e.f) + '/' + e.g + 'dB', [36, 118, 209][i], 195.5, 12.5, ['#ff3c00', '#ffff00', '#00f000'][i], 'left', 400, [78, 88, 80][i])); tx('Sel=Hz', 1, 208.5, 12.5); tx('dB=', 277, 208.5, 12.5); phones(306, 210); }
function comps(S, top) { const n = top.arg, q = S.ch[n], c = q.cp, d = U.level(S, n), on = q.comp != 'Off'; meterHead('Ch' + (n + 1) + ': ' + q.name, d, d == null ? null : Math.min(0, d + q.pk), 20); scale(28, [['-50', 1], ['-35', 85], ['-20', 167], ['-12', 212], ['0', 286], ['Lim', 300]]);
 bx(36, 48, 20, 139, '#232323'); if (on && d != null) { const gr = Math.max(0, (Math.min(0, d + q.pk) - c.thr) * (1 - 1 / c.ratio)); bx(36, 48, 20, Math.min(139, gr * 3.5), '#ff3c00'); }
 for (let i = 0; i < 5; i++) { bx(103 + i * 40 - .5, 48, 1, 140, '#444'); bx(98, 48 + i * 35 - .5, 165, 1, '#444'); tx(String(-10 * i), i ? 90 : 79, 50 + i * 35, 13.5, '#fff', 'right'); } for (let i = 0; i < 20; i++) bx(100, 48 + i * 7 - .5, 3, 1, '#444');
 g.strokeStyle = on ? '#fff' : '#777'; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i <= 80; i++) { const x = -40 + i / 2, w = c.knee == 'Soft' ? 6 : 0, e = x - c.thr; let y = x; if (w && Math.abs(e) < w / 2) y = x + (1 / c.ratio - 1) * (e + w / 2) ** 2 / 2 / w; else if (e > 0) y = c.thr + e / c.ratio; g[i ? 'lineTo' : 'moveTo'](103 + i * 2, 48 - y * 3.5); } g.stroke(); }
/* list screens */
U.rowY = (scr, i, off) => (scr.y || 50) + (i - (off || 0)) * 20;
function hl(y) { face(1, y - 8.6, 317, 17.2, 'blue'); }
function list(S, top, scr) {
 title(typeof scr.t == 'function' ? scr.t(S, top) : scr.t, scr.ty || 8); if (scr.head) scr.head(S); const R = U.rows(S, top), n = scr.vis || 10; R.slice(top.off || 0, (top.off || 0) + n).forEach((r, j) => { const i = j + (top.off || 0), y = U.rowY(scr, i, top.off); if (i == top.sel) hl(y); const c = r.grey ? '#4a4a4a' : r.c ? r.c(S) : '#fff'; tx(i + 1 + '. ' + r.n, 2, y, 16, c); const v = U.show(S, r); if (v) tx(v, 318, y, 16, c, 'right', 400, 190); });
}
U.rows = (S, top) => { const s = cfg().scr[top.id], r = typeof s.rows == 'function' ? s.rows(S, top) : s.rows; return r || []; };
U.val = (S, r) => r.get ? r.get(S) : S.v[r.k];
U.show = (S, r) => r.k || r.get ? String(U.val(S, r) ?? '') : r.v || '';
const popup = (S, top) => { const p = top.pop, y0 = p.y, n = p.o.length > 11 ? 11 : p.o.length, w = Math.min(230, Math.max(...p.o.map(t => { g.font = F(16); return g.measureText(t).width; }), 60) + 14), x = 320 - w; bx(x - 1, y0 - 1, w + 1, n * 20 + 2, '#fff'); bx(x, y0, w - 1, n * 20, '#000'); p.o.slice(p.off, p.off + n).forEach((t, j) => { btn0(x + 1, y0 + 1 + j * 20, w - 3, 18, j + p.off == p.sel ? 'hotw' : 'off'); tx(t, 317, y0 + 10.5 + j * 20, 16, '#fff', 'right', 400, w - 6); }); };
const btn0 = (x, y, w, h, st) => face(x, y, w, h, st);
/* the six switch positions below the screen: Mic, Tone, *, **, Rtn, Fav */
U.SX = [[0, 50], [53, 49], [107, 49], [159.5, 50], [213, 50], [265, 50]];
const soft = (S, top) => { const L = U.soft(S, top); if (!L) return; if (!L[0] && !cfg().scr[top.id]?.nomic) mic(...(cfg().scr[top.id]?.mic || [25, 222])); L.forEach((b, i) => { if (!b || b.hide) return; const x = U.SX[i][0], w = b.w || U.SX[i][1], y = b.y || 208, h = b.h || 30; btn(b.x ?? x, y, w, h, b.st || (top.edit && top.edit.b == i ? 'hot' : 'off'), b.t, { c: b.c, s: b.s, p: b.p, hot: b.hot }); if (b.tri) b.tri.forEach((t, j) => tx(t, x + 11 + j * 40, y + h / 2 + 1, 16, j == b.on ? '#ff3c00' : '#fff', 'center')); }); };
U.soft = (S, top) => { if (top.id == 'eq') { const q = S.ch[top.arg], e = q.eb[q.band], pc = { Pre: '#00f000', Post: '#ff9414' }[q.eq], z = { y: 216.5, h: 22 }; return [{ ...z, x: 1, w: 51, t: q.eq, c: pc, s: 16, act: 'eqx:pos' }, { ...z, x: 53, w: 51, t: e.off ? 'Bypass' : 'Active', c: e.off ? '#ff9414' : 0, s: 16, act: 'eqx:act' }, { ...z, x: 107, w: 103, t: '', tri: ['LF', 'MF', 'HF'], on: q.band, act: 'eqx:b-' }, { hide: 1, act: 'eqx:b+' }, { ...z, x: 213, w: 51, t: 'Q ' + e.q.toFixed(1), s: 16, act: 'eqx:q', hot: top.q }, { ...z, x: 265, w: 51, t: q.band == 1 ? 'Peak' : e.t, st: q.band == 1 ? 'dim' : 0, s: 16, act: 'eqx:t' }]; } if (top.id == 'comp') { const q = S.ch[top.arg], c = q.cp, E = (t, v, k, L, f) => ({ t: t + '\n' + v, ed: { L, get: () => f(c[k]), set: v => c[k] = k == 'knee' ? v : parseFloat(v) } }); return [{ x: 1, w: 51, t: q.comp, c: { Pre: '#00f000', Post: '#ff9414' }[q.comp], act: 'cpx' }, E('Thresh.', c.thr + 'dB', 'thr', U.rng(-40, 0, 1, 'dB'), v => v + 'dB'), E('Ratio', c.ratio + ':1', 'ratio', U.rng(1, 20, .1, ':1', 1), v => v.toFixed(1) + ':1'), E('Knee', c.knee, 'knee', ['Hard', 'Soft'], v => v), E('Attack', c.att + 'ms', 'att', U.rng(1, 200, 1, 'ms'), v => v + 'ms'), E('Rel.', c.rel + 'ms', 'rel', [...U.rng(50, 200, 1, 'ms'), ...U.rng(210, 1000, 10, 'ms')], v => v + 'ms')]; } const s = cfg().scr[top.id]; return s && s.soft ? s.soft(S, top) : null; };
function grid(S, top, scr) { if (scr.t) title(typeof scr.t == 'function' ? scr.t(S, top) : scr.t, scr.ty || 8); scr.draw && scr.draw(S, top, U.api); U.cells(S, top).forEach((c, i) => btn(c.x, c.y, c.w, c.h, c.st ? c.st(S, top) : S.m[c.k] ? 'blue' : 'off', typeof c.t == 'function' ? c.t(S, top) : c.t, { hot: top.sel == i && !c.quiet, s: c.s, p: c.p })); }
U.cells = (S, top) => { const s = cfg().scr[top.id]; return typeof s.cells == 'function' ? s.cells(S, top) : s.cells; };
/* n buttons from x, pitch p, as wide as w */
U.row = (x, y, p, w, h, T, K, o = {}) => T.map((t, i) => ({ x: x + (i % (o.per || 99)) * p, y: y + Math.floor(i / (o.per || 99)) * (o.vp || h + 2), w, h, t, k: K + t, ...o }));
U.KB = [...'0123456789'].concat([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ_=-+'], [...'%&$()[]{}#'], [...'<>~^.,;\'@']);
function keys(S, top) {
 tx(top.title, 161, 9, 16, '#fff', 'center'); bx(2, 25, 316, 20, '#fff'); const t = top.text; g.font = F(16); const cw = g.measureText(t.slice(0, top.cur)).width; tx(t, 4, 35.5, 16, '#000', 'left', 400, 310); bx(Math.min(4 + cw, 306), 27, t && top.cur < t.length ? 1.5 : 10, 16, '#000');
 U.KB.forEach((k, i) => { const x = 9 + (i % 10) * 30, y = 51 + Math.floor(i / 10) * 25, dis = '<>.'.includes(k), s = top.sel == i; bx(x, y, 28, 23, s ? '#fff' : dis ? '#303030' : '#fff'); if (s) bx(x + 1, y + 1, 26, 21, '#ff3c00'); tx(top.low ? k.toLowerCase() : k, x + 14.5, y + 10, 15, dis ? '#555' : '#000', 'center', 700); });
 mic(25, 220); const D = top.shift, b = (x, w, a, c) => { face(x, 205, w, 31, 'off'); const y = '#444'; if (a) tx(a, x + w / 2, 213, 14, D ? '#fff' : y, 'center', 400, w - 2); tx(c, x + w / 2, 227.5, 14.5, D && a ? '#6a6a6a' : '#fff', 'center', 400, w - 2); };
 b(53, 49, '', top.low ? 'abc' : 'ABC'); b(107, 51, 'Clear', 'Delete'); b(158.5, 51, 'End', 'Space'); b(213, 51, 'Home', 'Phrase'); b(264.5, 51, 'Exit', 'Save');
}
function files(S, top, scr) {
 title(scr.t, 11); const L = scr.items, y0 = 33.5, off = top.off || 0; g.strokeStyle = '#fff'; g.lineWidth = 1; g.beginPath(); g.moveTo(170, 22); g.lineTo(160, 32); g.lineTo(160, 200); g.lineTo(170, 210); g.stroke();
 L.slice(off, off + 9).forEach((t, i) => { const y = y0 + i * 21; if (i + off == top.sel) { g.beginPath(); g.moveTo(.5, y - 10); g.lineTo(150, y - 10); g.lineTo(159.5, y); g.lineTo(150, y + 10); g.lineTo(.5, y + 10); g.closePath(); g.fillStyle = '#0000ff'; g.fill(); g.stroke(); } tx(t[0], 2, y, 16, t[2] || '#fff', 'left', 400, 150); });
 (L[top.sel]?.[1] || []).forEach(([a, b], i) => { tx(a, 168, 36 + i * 21, 14, '#00f000'); tx(b, 317, 36 + i * 21, 14.5, '#fff', 'right'); });
 if (scr.over) scr.over(S, top, U.api);
}
function media(S, top) { title('MEDIA'); cfg().mediaList.forEach(([n, f, z], i) => { const y = 24 + i * 47; if (i == top.sel) { bx(0, y, 320, 47, '#fff'); bx(1, y + 1, 318, 45, '#0000ff'); } tx(n, 5, y + 11, 16); tx('Free:', 173, y + 11, 14, '#00f000'); tx(f, 313, y + 11, 14.5, '#fff', 'right'); tx('Size:', 173, y + 33, 14, '#00f000'); tx(z, 313, y + 33, 14.5, '#fff', 'right'); }); }
function meters(S, top) { bx(0, 0, 180, 240, 'rgba(28,28,28,.82)'); tx('Meters', 91, 10, 16, '#fff', 'center'); cfg().meterViews.slice(top.off || 0, (top.off || 0) + 11).forEach((t, i) => { i += top.off || 0; const y = 30 + (i - (top.off || 0)) * cfg().meterPitch; face(1, y - 7.8, 178, 15.8, i == top.sel ? 'hotw' : 'off'); tx(`[${i + 1}] ${t}`, 2, y, 15, '#fff', 'left', 400, 175); }); }
U.api = { get g() { return g; }, tx, bx, rr, btn, face, mic, phones, meterHead, scale, title, lin, HX };
U.top = S => S.st[S.st.length - 1];
U.draw = (ctx, w, h, S) => {
 g = ctx; g.save(); g.setTransform(w / W, 0, 0, h / H, 0, 0); bx(0, 0, W, H, '#000'); if (!S || !S.st) S = U.start(); if (S.pw) { const top = U.top(S), scr = cfg().scr[top.id] || {}, k = scr.type || 'list';
  if (top.id == 'home') home(S, top); else if (top.id == 'meters') { home(S, top); meters(S, top); } else if (k == 'ch') channel(S, top); else if (k == 'eq') eqs(S, top); else if (k == 'comp') comps(S, top); else if (k == 'kb') keys(S, top); else if (k == 'files') files(S, top, scr); else if (k == 'media') media(S, top); else if (k == 'grid') grid(S, top, scr); else list(S, top, scr); if (k != 'kb' && k != 'ch' && !['home', 'meters'].includes(top.id)) soft(S, top); if (top.pop) popup(S, top); }
 g.restore(); };
U.start = () => { const c = cfg(), S = { pw: 1, st: [{ id: 'home', sel: 0 }], v: {}, m: { ...c.m }, ch: c.ch(), name: c.name, el: '00:00:00.0', tc: c.tc, hp: 'LR Stereo', fav: 'LR Stereo', lr: c.lr, lrarm: 1, q: 0, mbase: 0, solo: 0, rec: 0, play: 0, track: -1, vol: 0, last: 0 }; for (const s of Object.values(c.scr)) if (Array.isArray(s.rows)) for (const r of s.rows) if (r.k) S.v[r.k] = r.d; Object.assign(S.v, c.v); return S; };
U.rng = (a, b, s, u = '', f = 0) => { const o = [], n = Math.round((b - a) / s); for (let i = 0; i <= n; i++) o.push((a + i * s).toFixed(f) + u); return o; };
return U;
})();
