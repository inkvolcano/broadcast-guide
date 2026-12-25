/* Practice display of the Lectrosonics beltpack transmitters, shared by the SMWB and the DBSM.
   Letters: the 8 x 16 VGA font that the photos of both displays show. Antenna, waves, battery and scale: read dot by dot from the maker's front photo of the DBSM. */
const TXI = {
  ant: ['########...####', '.##########....', '..##....##.....', '...##..##......', '....####.......', '.....##........', '.....##........', '.....##........', '.....##........', '.....##........', '.....##........', '.....##........'],
  mark: ['...#...', '..###..', '.#####.', '#######', '.......', '#######', '.#####.', '..###..', '...#...'],
  D: { 0: ['####', '#..#', '#..#', '#..#', '#..#', '#..#', '####'], 2: ['####', '...#', '...#', '####', '#...', '#...', '####'], 4: ['#..#', '#..#', '#..#', '####', '...#', '...#', '...#'] },
  w1: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [3, 6], [3, 7], [2, 8], [1, 9], [0, 10]], w2: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3], [3, 3], [2, 4], [3, 4], [3, 5], [4, 5], [3, 6], [4, 6], [3, 7], [4, 7], [2, 8], [3, 8], [2, 9], [3, 9], [1, 10], [2, 10], [0, 11], [1, 11], [0, 12]]
};
TXI.ant[0] = '############'; TXI.ant[1] = '.##########.'; TXI.ant[2] = '..##....##..'; TXI.ant[3] = '...##..##...'; TXI.ant[4] = '....####....'; for (let i = 5; i < 12; i++) TXI.ant[i] = '.....##.....';
/* small 5 x 7 letters, only those that the takes screen needs */
TXI.N = { 0: [14, 17, 19, 21, 25, 17, 14], 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 2, 4, 8, 31], 3: [31, 2, 4, 2, 1, 17, 14], 4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14], 6: [6, 8, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8], ':': [0, 4, 4, 0, 4, 4, 0], '/': [0, 1, 2, 4, 8, 16, 0], D: [28, 18, 17, 17, 17, 18, 28], L: [16, 16, 16, 16, 16, 16, 31], T: [31, 4, 4, 4, 4, 4, 4], a: [0, 0, 14, 1, 15, 17, 15], t: [8, 8, 28, 8, 8, 9, 6], e: [0, 0, 14, 17, 31, 16, 14], i: [4, 0, 12, 4, 4, 4, 14], m: [0, 0, 26, 21, 21, 17, 17] };
function TX_DRAW(c, W, H, vm) {
  const HH = vm.H || 64, ink = vm.ink, bg = vm.bg, o = LXB(64, HH, bg), pt = (L, x, y) => L.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] == '#') o.px(x + i, y + j, ink); });
  const t = l => { const s = String(l.t), x = l.r ? 64 - s.length * 8 - (l.x || 0) : l.x || 0; if (l.n) return [...s].forEach((ch, i) => (TXI.N[ch] || []).forEach((r, j) => { for (let b = 0; b < 5; b++) if (r >> (4 - b) & 1) o.px(x + i * 6 + b, l.y + j, ink); })); if (l.s) return o.s(s, x, l.y, l.f ? bg : ink, l.f ? ink : 0); if (l.d) { const b = LXB(s.length * 8, 16, '0'); b.t(s, 0, 0, '1'); b.d.forEach((v, i) => { if (v == '1') o.box(x + (i % b.W) * 2, l.y + Math.floor(i / b.W), 2, 1, ink); }); return; } o.t(s, x, l.y, l.f ? bg : ink, l.f ? ink : 0); };
  if (vm.off) { o.put(c, W, H); return; }
  (vm.L || []).forEach(t); (vm.fill || []).forEach(([x, y, w, h]) => o.box(x, y, w, h, ink));
  if (vm.list) { const n = vm.list.length, y0 = vm.h ? 16 : 0, R = (HH - y0) / 16; if (vm.h) o.t(vm.h, 0, 0, ink); vm.list.slice(vm.top, vm.top + R).forEach((s, i) => { const f = vm.top + i == vm.sel, y = y0 + i * 16; const x = vm.flush ? 0 : 8; if (f) o.box(x, y, 64 - x, 16, ink); o.t(s, x, y, f ? bg : ink); }); if (n > R && !vm.flush) { if (vm.top) [7, 7, 5, 5, 3, 3, 1, 1].forEach((n, i) => o.box((7 - n) / 2, y0 + 13 - i, n, 1, ink)); else { o.box(1, y0 + 11, 5, 1, ink); o.box(0, y0 + 12, 7, 2, ink); } for (let y = y0 + 16; y < HH - 16; y++) for (let x = y % 2; x < 7; x += 2) o.px(x, y, ink); const y = HH - 14; if (vm.top + R < n) [7, 7, 5, 5, 3, 3, 1, 1].forEach((n, i) => o.box((7 - n) / 2, y + i, n, 1, ink)); else { o.box(0, y, 7, 2, ink); o.box(1, y + 2, 5, 1, ink); } } }
  (vm.box || []).forEach(([x, y, on]) => { o.rect(x, y, 9, 10, ink); if (on) o.box(x + 2, y + 2, 5, 6, ink); });
  if (vm.mark != null) pt(TXI.mark, 56, vm.mark);
  if (vm.ant) { const [x, y] = vm.ant; pt(TXI.ant, x, y + 2); if (vm.rf) { o.box(x + 12, y + 7, 2, 2, ink); TXI.w1.forEach(([a, b]) => o.px(x + 15 + a, y + 2 + b, ink)); TXI.w2.forEach(([a, b]) => o.px(x + 19 + a, y + 1 + b, ink)); } else for (let i = 0; i < 16; i++) { o.px(x - 1 + i, y + 14 - Math.floor(i * .8), ink); } }
  if (vm.bat) { const [x, y] = vm.bat; o.box(x + 1, y, 3, 2, ink); o.box(x, y + 2, 5, 12, ink); }
  if (vm.stop) o.box(vm.stop[0], vm.stop[1], 7, 7, ink); if (vm.rec) { const [x, y] = vm.rec; for (let j = -3; j < 4; j++) for (let i = -3; i < 4; i++) { const r = Math.hypot(i, j); if (r < 3.6 && (r > 2.4 || r < 1.2)) o.px(x + i, y + j, ink); } }
  if (vm.lv != null) { const y = HH - 12, n = v => pt(TXI.D[v[0]], v[1], y + 4), w = Math.max(0, Math.min(62, Math.round((vm.lv + 40) * 1.36))); if (w) o.box(2, y - 4, w, 4, ink); for (const x of [2, 29, 57]) o.box(x, y, 1, 6, ink); o.box(1, y + 7, 3, 1, ink); o.box(28, y + 7, 3, 1, ink); n([4, 5]); n([0, 10]); n([2, 32]); n([0, 38]); o.box(46, y + 7, 3, 1, ink); o.box(47, y + 6, 1, 3, ink); n([0, 51]); if (vm.lv > 5) { o.box(57, y - 5, 7, 7, ink); pt(['#', '#', '###'], 59, y - 4); o.box(59, y - 4, 1, 4, bg); o.box(59, y - 1, 3, 1, bg); } }
  o.put(c, W, H);
}
/* the menus. CFG: { doc, H, ink, bg, key, main: [node], power: [node] | null, state, home(S), p: {pages}, custom, text } ; node: { id, n, h (title), k, o, d, p, t, ch } */
function TXSim(CFG) {
  const R = CFG.H / 16, S = { on: 1, rf: 1, rec: 0, st: [], msg: null, v: {}, tick: 0, led: 1, files: CFG.files.slice(), ...CFG.state }, N = {}, walk = (L, up) => L.forEach(e => { e.up = up; N[e.id] = e; if (e.d != null) S.v[e.id] = e.d; if (e.ch) walk(e.ch, e); }); walk(CFG.main, 0); if (CFG.power) walk(CFG.power, 1); (CFG.more || []).forEach(e => { N[e.id] = e; S.v[e.id] = e.d; });
  const init = JSON.stringify([S.v, CFG.state]); let say; const top = () => S.st[S.st.length - 1], home = () => { S.st = []; say = CFG.homeSay; }; home(); const page = p => Array.isArray(p) ? p[0] : p, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = (v, d, n) => (v + d + n) % n;
  const tell = e => say = [e.n, e.t, page(e.p)], push = f => { S.st.push(f); if (f.e && !f.L) tell(f.e); }, listOf = f => f.L ? f.L : f.e.ch, menu = (L, h, up) => ({ L, h, up, s: 0, t: 0 });
  const K = Object.assign({
    r: { vm: f => { const e = f.e, two = (e.h2 ? 1 : 0), y0 = CFG.H - e.o.length * 16; return { L: [{ t: e.h || e.n, x: 0, y: 0 }, ...(e.h2 ? [{ t: e.h2, x: 0, y: 16 }] : []), ...e.o.map((t, i) => ({ t, x: t.length > 6 ? 9 : 11, y: y0 + i * 16 }))], box: e.o.map((_, i) => [0, y0 + 3 + i * 16, i == S.v[e.id]]) }; }, ud: (f, d) => { if (lock(f.e)) return; const e = f.e; S.v[e.id] = clamp(S.v[e.id] + d, 0, e.o.length - 1); say = [e.n + ': ' + e.o[S.v[e.id]], e.os ? e.os[S.v[e.id]] : e.t, page(e.p)]; if (e.did) e.did(S, S.v[e.id], X); }, menu: () => pop() },
    n: { vm: f => ({ L: [{ t: f.e.h || f.e.n, x: 0, y: 0 }, { t: f.e.o[S.v[f.e.id]], r: 1, y: f.e.meter ? 16 : CFG.H > 48 ? 32 : 24 }], ...(f.e.plain ? {} : { mark: 3 }), lv: f.e.meter ? S.lv : undefined }), ud: (f, d) => { if (lock(f.e)) return; const e = f.e; S.v[e.id] = clamp(S.v[e.id] - d, 0, e.o.length - 1); say = [e.n + ': ' + e.o[S.v[e.id]], e.os ? e.os[S.v[e.id]] : e.t, page(e.p)]; if (e.did) e.did(S, S.v[e.id], X); }, menu: () => pop() }
  }, CFG.custom || {});
  const lock = e => { if (S.v.lock !== CFG.lockedAt || e.id == 'lock') return 0; msg([['LOCKED', 8, 0], ['(menu to', 0, 28, 1], ['unlock)', 4, 38, 1]], 8); say = ['Locked', CFG.lockSay[0], CFG.lockSay[1]]; return 1; };
  const msg = (L, n, then) => { S.msg = { L: L.map(([t, x, y, s]) => ({ t, x, y, s })), n, then }; };
  const X = { S, N, push, pop: () => pop(), msg, home, lock, say: a => say = a, top, menu, clamp, wrap, go: id => go(id) };
  const pop = () => { S.st.pop(); const f = top(); if (!f) return home(); const e = f.L ? f.L[f.s] : f.e; tell(e); };
  const enter = e => { if (e.k == 'm') { S.st.push({ L: e.ch, h: e.h, s: 0, t: 0 }); return tell(e.ch[0]); } if (e.k == 'a') return e.act(S, X); const f = { e }; if (K[e.k].init) K[e.k].init(f, S); push(f); };
  const off = () => { S.on = 0; S.st = []; S.rec = 0; say = ['Off', CFG.offSay[0], CFG.offSay[1]]; };
  const record = on => { if (on == S.rec) return; if (on) { S.rec = 1; S.rfw = S.rf; if (!CFG.recTx) S.rf = 0; msg([['RECORD-', 8, CFG.H / 2 - 16], ['ING', 40, CFG.H / 2]], 6); say = ['Recording', CFG.recSay[0], CFG.recSay[1]]; } else { S.rec = 0; if (!CFG.recTx) S.rf = S.rfw; S.files.unshift(String(+S.files[0].slice(0, 4) + 1).padStart(4, '0') + 'A000'); msg([['SAVED', 24, CFG.H / 2 - 8]], 6); say = ['Saved', 'The recording is on the card. To hear it, put the card in a computer and copy the files first.', CFG.recSay[1]]; } };
  X.record = record; X.off = off;
  function act(a) {
    if (!S.on) { if (a == 'power') { S.on = 1; S.rf = 0; home(); say = CFG.onSay[0]; } else if (a == 'powerL') { S.on = 1; S.rf = 1; home(); msg([['Hold', 16, 0], ['for', 16, 16], ['Rf On...3', 0, CFG.H - 16]].map((l, i) => i == 2 && CFG.H < 64 ? ['Rf On', 8, 32] : l), 7); say = CFG.onSay[1]; } else say = ['Off', CFG.offSay[0], CFG.offSay[1]]; return; }
    if (S.msg) S.msg = null; const f = top();
    if (a == 'powerL') { if (S.v.lock === CFG.lockedAt) return say = ['Locked', CFG.lockSay[0], CFG.lockSay[1]]; msg([['Off...', 8, CFG.H / 2 - 8]], 7, off); return say = CFG.holdOff; }
    if (a == 'power') { if (CFG.power) { S.st = [menu(CFG.power)]; tell(CFG.power[0]); } else say = CFG.powerSay; return; }
    if (!f) { if (a == 'menu') { S.st = [menu(CFG.main, CFG.mainH)]; return tell(CFG.main[0]); } if (a == CFG.recKeys[0]) return record(1); if (a == CFG.recKeys[1]) return record(0); if (a == 'up' || a == 'dn') { if (S.v.lock === CFG.lockedAt) return lock({}); S.led = a == 'up' ? 1 : 0; if ('leds' in S.v) S.v.leds = S.led ? 0 : 1; return say = CFG.ledSay; } if (/^m(up|dn)$/.test(a) && N.gain && CFG.gainKeys) { push({ e: N.gain }); return K.n.ud(top(), a == 'mup' ? -1 : 1); } return; }
    const d = a.endsWith('up') ? -1 : 1, big = /^m(up|dn)$/.test(a); if (/^b(up|dn)$/.test(a)) return;
    if (a == 'back') { if (f.e && K[f.e.k].back && K[f.e.k].back(f, S, X)) return; return pop(); }
    if (f.L) { if (a == 'menu') return enter(f.L[f.s]); const r = R - (f.h ? 1 : 0); f.s = clamp(f.s + d, 0, f.L.length - 1); if (f.s < f.t) f.t = f.s; if (f.s > f.t + r - 1) f.t = f.s - r + 1; return tell(f.L[f.s]); }
    const k = K[f.e.k]; if (a == 'menu') return k.menu && k.menu(f, S, X); return k.ud && k.ud(f, d, big, S, X);
  }
  const nameOf = e => typeof e.n == 'function' ? e.n(S) : e.sw && S.rec ? e.sw : e.n;
  function vm() { const b = { H: CFG.H, ink: CFG.ink, bg: CFG.bg }; if (!S.on) return { ...b, off: 1 }; if (S.msg) return { ...b, L: S.msg.L }; const f = top(); if (!f) return { ...b, ...CFG.home(S) }; if (f.L) return { ...b, flush: CFG.flush, h: f.h, list: f.L.map(nameOf), sel: f.s, top: f.t }; return { ...b, ...K[f.e.k].vm(f, S) }; }
  function go(id) { S.on = 1; S.msg = null; if (!id || id == 'home') return home(); const e = N[id]; if (!e) return; if (e.need) e.need(S, X); const chain = []; let q = e; while (q && q.id) { chain.unshift(q); q = q.up; } const L = q === 1 ? CFG.power : CFG.main; S.st = []; let cur = L, h = q === 1 ? '' : CFG.mainH; chain.forEach((c, i) => { const r = R - (h ? 1 : 0), s = cur.indexOf(c); S.st.push({ L: cur, h, s, t: clamp(s - r + 1, 0, 99) }); if (i < chain.length - 1 || c.k == 'm') { cur = c.ch; h = c.h; } }); if (e.k == 'm') { S.st.push({ L: e.ch, h: e.h, s: 0, t: 0 }); return tell(e.ch[0]); } if (e.k != 'a') enter(e); else tell(e); }
  /* an example voice, so that the lights and the bar react to the gain */
  const voice = () => { S.tick++; const w = [-9, -6, -2, 0, -3, -8, -5, -1, -4, -12, -7, -3, 1, -2, -10, -14][Math.floor(S.tick / 2) % 16]; S.lv = clamp(w + (+(N.gain.o[S.v.gain]) - 25), -44, 14); };
  const leds = () => { const l = S.on && S.led, v = S.lv; return { batt: l ? 'g' : '', m20: l ? v > 0 ? 'r' : v > -20 ? 'g' : '' : '', m10: l ? v > 10 ? 'r' : v > -10 ? 'g' : '' : '', enc: l && S.rf ? 1 : 0, bl: S.on }; };
  X.reset = () => { const [a] = JSON.parse(init); S.v = a; Object.assign(S, CFG.state); home(); }; voice();
  const sh = LXShell({ doc: CFG.doc, W: 64, H: CFG.H, key: 'tx', draw: TX_DRAW, vm, act, go, say: () => say, leds, tick() { voice(); if (S.msg && !--S.msg.n) { const t = S.msg.then; S.msg = null; if (t) t(); } const f = top(); if (f?.e && K[f.e.k].tick) K[f.e.k].tick(f, S, X); }, hit(x, y) { if (!S.on || S.msg) return; const f = top(); if (f?.L) { const h = f.h ? 16 : 0; if (y < h) return; const i = f.t + Math.floor((y - h) / 16); if (i < f.L.length) { if (i == f.s) return act('menu'); f.s = i; tell(f.L[i]); } } else act('menu'); } });
  window.SIM = { S, P: Object.fromEntries(Object.keys(N).map(k => [k, 1])), act: sh.act, vm, go };
}
/* the list of settings for the guide, made from the same data */
const TXTABS = L => L.map(g => ({ n: g.n, p: [g.p].flat(), items: (g.ch || [g]).map(e => ({ n: typeof e.n == 'function' ? e.n({}) : e.n, p: [e.p].flat(), what: e.t, go: e.id, opts: e.opts || (e.o && e.k == 'r' ? e.o.join(', ') : undefined) })) }));
