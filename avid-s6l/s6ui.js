/* Avid S6L: drawings of the touch screens, knob displays and soft key displays. Used by the 3D model and by menu.html.
   Redrawn from the pictures in the VENUE S6L System Guide v7.2: Universe p. 52, Auxes p. 170 and 172, Meters p. 39 and 167, Channel p. 41 and 56, knob displays p. 35, 125, 143 and 150, soft keys p. 101. */
const S6 = (() => {
  const F = '"Barlow Semi Condensed",Barlow,Arial,sans-serif', OR = '#ff9d3c', YE = '#e9e04a', GR = '#5f8f1c', BLU = '#3f8fd0';
  const start = { v: 'uni', t: 'Inputs', fn: 'att', att: 'I1', mute: {}, solo: {}, ib: 0, ob: 0, sel: '', f: 'strip', ma: 0, set: {} };
  const kit = (g, W, H, w, h) => {
    g.setTransform(W / w, 0, 0, H / h, 0, 0); const hits = [], q = { hits };
    q.r = (x, y, a, b, c, s, rad = 0) => { g.beginPath(); if (rad) { g.moveTo(x + rad, y); g.arcTo(x + a, y, x + a, y + b, rad); g.arcTo(x + a, y + b, x, y + b, rad); g.arcTo(x, y + b, x, y, rad); g.arcTo(x, y, x + a, y, rad); g.closePath(); } else g.rect(x, y, a, b); if (c) { g.fillStyle = c; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = q.lw || 1; g.stroke(); } };
    q.t = (a, x, y, z, c = '#d6d6d6', al = 'left', b = 0) => { g.fillStyle = c; g.font = `${b ? 600 : 500} ${z}px ${F}`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(a, x, y); };
    q.l = (p, c, wd = 1, fill) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); if (fill) { g.fillStyle = fill; g.fill(); } if (c) { g.strokeStyle = c; g.lineWidth = wd; g.stroke(); } };
    q.arc = (x, y, r, a, b, c, wd = 1.5) => { g.beginPath(); g.arc(x, y, r, a, b); g.strokeStyle = c; g.lineWidth = wd; g.stroke(); };
    q.dot = (x, y, r, c) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = c; g.fill(); };
    q.hit = (x, y, a, b, act, n) => hits.push({ x, y, w: a, h: b, act, n }); return q;
  };
  const brush = (q, x, y, c) => { q.l([[x - 5, y + 5], [x + 5, y - 5]], c, 2.4); q.dot(x - 4.5, y + 4.5, 2.4, c); }, star = (q, x, y, c, r = 6.5) => q.l(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .45 : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; }), null, 1, c);
  const gear = (q, x, y, c = '#cfcfcf') => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; q.l([[x + Math.cos(a) * 3, y + Math.sin(a) * 3], [x + Math.cos(a) * 6.8, y + Math.sin(a) * 6.8]], c, 2.6); } q.arc(x, y, 3.7, 0, 7, c, 2.4); };
  const K = { I: { n: 'Ch', b: '#141d09', e: '#527a16', bar: '#4d7c15', no: i => i, num: '#8fa84e' }, A: { n: 'Aux', b: '#1c0f23', e: '#5d2f78', bar: '#5a2d73', no: i => 'A' + i, num: '#a487b5' } };
  const parse = id => [id[0], +id.slice(1)], name = id => { const [k, n] = parse(id); return K[k].n + ' ' + n; };
  function foot(q, st, w, h) {
    q.r(0, h - 32, w, 32, '#151515'); q.l([[0, h - 32], [w, h - 32]], '#333');
    [['Universe', 'uni', 48], ['Meters', 'met', 138], ['Channel', 'cha', 220]].forEach(([a, v, x]) => { q.t(a, x, h - 16, 15.5, st.v == v ? OR : '#c4c4c4'); q.hit(x - 14, h - 32, 84, 32, 'v:' + v, a); });
    q.r(516, h - 25, 98, 19, '#0c0c0c', '#2e2e2e'); q.r(634, h - 25, 200, 19, '#0c0c0c', '#2e2e2e');
    q.t('MONS:', 642, h - 15.5, 13, '#d6d6d6'); q.t('A', 686, h - 15.5, 13.5, YE, 'left', 1); q.t('0.0 dB', 714, h - 15.5, 13, YE); q.t('B', 762, h - 15.5, 13.5); q.t('0.0 dB', 790, h - 15.5, 13); gear(q, w - 20, h - 16); q.hit(w - 38, h - 32, 38, 32, 'cfg', 'Gear');
  }
  function tile(q, id, x, y, w, h, st, act) {
    const [k, n] = parse(id), c = K[k]; q.lw = 1; q.r(x, y, w, h, c.b, '#2a3315', 2); q.r(x + 1, y + h - 3, w - 2, 2.6, c.bar);
    q.t(c.no(n), x + 4, y + 9, 9.5, c.num); q.r(x + w - 15, y + 7, 4, h - 26, '#050505', '#000'); q.t(name(id), x + w / 2 + 4, y + h - 11, 11, '#e2e2e2', 'center');
    if (st.mute[id]) { q.lw = 2; q.r(x - 1, y - 1, w + 2, h + 2, null, '#ff3b30', 2); } if (st.solo[id]) { q.lw = 2; q.r(x - 1, y - 1, w + 2, h + 2, null, '#ffe93c', 2); }
    if (st.att == id) { q.lw = 2; q.r(x - 1, y - 1, w + 2, h + 2, null, '#4aa3ea', 2); }
    if (st.ma && st.set[id]) { q.lw = 2; q.r(x - 1, y - 1, w + 2, h + 2, null, OR, 2); } q.lw = 1; q.hit(x, y, w, h, 'tile:' + id, name(id));
  }
  /* Master Touch Screen */
  function mts(g, W, H, st, M) {
    if (st.v == 'met') return meters(g, W, H, st, M.under(st), 1); if (st.v == 'cha') return channel(g, W, H, st, st.att, 1);
    const q = kit(g, W, H, 880, 544); q.r(0, 0, 880, 544, '#101010'); q.r(0, 0, 880, 42, '#191919');
    [['Inputs', 57], ['Auxes', 151], ['Groups', 249], ['Matrixes', 355], ['VCAs', 455], ['Mutes', 547], ['Mains', 639]].forEach(([a, x]) => { q.t(a, x, 21, 15.5, st.t == a ? OR : '#cfcfcf', 'center'); q.hit(x - 45, 0, 90, 42, 't:' + a, a); });
    const bt = (x, a, on) => { q.r(x, 8, 34, 26, on ? '#3a2a18' : '#232323', on ? OR : '#333', 2); a(x + 17, 21); }; bt(687, (x, y) => q.t('123', x, y, 14.5, OR, 'center'), 1); bt(731, (x, y) => q.t('A..Z', x, y, 14, '#ddd', 'center')); bt(774, (x, y) => brush(q, x, y, '#ddd')); bt(818, (x, y) => star(q, x, y, '#ddd'));
    q.hit(687, 6, 34, 30, 'say:sort', '123'); q.hit(731, 6, 34, 30, 'say:sort', 'A..Z'); q.hit(774, 6, 34, 30, 'say:cfilter', 'Color filter'); q.hit(818, 6, 34, 30, 'say:sfilter', 'Favorites filter');
    const k = st.t == 'Auxes' ? 'A' : st.t == 'Inputs' ? 'I' : 0, X = i => 16 + i * 54 + (i > 7 ? 3 : 0);
    if (k) for (let i = 0; i < 96; i++) tile(q, k + (i + 1), X(i % 16), 44 + Math.floor(i / 16) * 56.4, 51, 53, st);
    else { q.t('Avid does not picture the ' + st.t + ' page.', 440, 190, 19, '#a9a9a9', 'center'); q.t('The buttons work the same way as for Inputs.', 440, 216, 16, '#a9a9a9', 'center'); }
    const fb = (x, w, a, on, c, act) => { q.r(x, 392, w, 31, on ? c : '#1d1d1d', on ? '#4aa3ea' : '#303030', 2); q.t(a, x + w / 2 + (act.startsWith('fn') ? 9 : 0), 408, 11.5, '#ececec', 'center', 1); q.hit(x, 388, w, 38, act, a); };
    const ax = st.t == 'Auxes' ? -1 : 0, xs = ax ? [31, 118, 208] : [31, 125, 217]; fb(xs[0], 86, 'ATTENTION', st.fn == 'att', '#1f4d66', 'fn:att'); fb(xs[1], 86, 'MUTE', st.fn == 'mute', '#1f4d66', 'fn:mute'); fb(xs[2], 86, 'SOLO', st.fn == 'solo', '#1f4d66', 'fn:solo');
    q.l([[xs[0] + 9, 412], [xs[0] + 21, 412], [xs[0] + 15, 402]], null, 1, '#7a5cff'); q.r(xs[1] + 21, 405, 11, 5, '#e2443c'); q.r(xs[2] + 21, 405, 11, 5, YE);
    if (ax) { fb(322, 98, 'SENDS ON FADERS', st.sof, '#8a4c1c', 'sof'); fb(426, 82, 'SPILL', st.spill, '#8a4c1c', 'spill'); }
    fb(525, 86, 'MULTI ASSIGN', st.ma, '#8a4c1c', 'ma'); fb(618, 86, 'LAYOUT ASSIGN', st.la, '#8a4c1c', 'la'); q.r(711, 392, 57, 31, '#161616', '#242424', 2); q.t('CANCEL', 739, 408, 11.5, '#4d4d4d', 'center', 1); q.hit(711, 388, 57, 38, 'cancel', 'Cancel');
    q.r(783, 392, 34, 31, '#1d1d1d', '#303030', 2); brush(q, 800, 408, '#ddd'); q.r(826, 392, 34, 31, '#1d1d1d', '#303030', 2); star(q, 843, 408, '#ddd'); q.hit(783, 388, 34, 38, 'say:cassign', 'Color assign'); q.hit(826, 388, 34, 38, 'say:sassign', 'Favorites assign');
    q.l([[0, 440], [880, 440]], '#2c2c2c'); M.strips(st).slice(0, 16).forEach((id, i) => { q.t(i + 1, X(i) + 25, 448, 9.5, '#cfcfcf', 'center'); if (id) tile(q, id, X(i), 455, 51, 53, st); });
    foot(q, st, 880, 544); return q.hits;
  }
  const curve = (q, x, y, w, h) => { q.r(x, y, w, h, '#101112', '#232323'); for (const i of [1, 2, 3]) q.l([[x, y + h * i / 4], [x + w, y + h * i / 4]], '#222'); };
  const pan = (q, x, y, w) => { q.t('L', x, y, 10, '#7fc4f4'); q.t('R', x + w, y, 10, '#7fc4f4', 'right'); q.r(x + 11, y - 2, w - 22, 4, '#1d3447'); q.r(x + w / 2 - 1.5, y - 4, 3, 8, '#a9dcff'); };
  const ladder = (q, x, y, w, h, z, side = 1) => { [['+20', 0], ['15', .1], ['9', .2], ['3', .3], ['0', .4], ['-3', .5], ['-9', .6], ['-15', .7], ['-21', .8], ['-30', .9], ['-60', 1]].forEach(([a, v]) => { if (z > 8.5 || !/15|30/.test(a)) q.t(a, x - 4, y + v * h, z, '#a9a9a9', 'right'); }); q.r(x, y, w, h * .4, '#2a1c0c'); q.r(x, y + h * .4, w, h * .6, '#10240f'); };
  const inzone = (q, x, y, w, aux) => { q.r(x, y, w, 74, '#141414', '#262626'); if (!aux) { q.arc(x + 20, y + 14, 9, 2.4, 6.9, '#777', 3); q.t('Gain', x + 20, y + 29, 9.5, '#cfcfcf', 'center'); } q.r(x + w - 39, y + 5, 34, 21, '#2b2b2b'); q.t('Delay', x + w - 22, y + 10.5, 8.5, '#8d8d8d', 'center'); q.t('0.0 ms', x + w - 22, y + 20, 8.5, '#6b6b6b', 'center');
    (aux ? [['Ø', w - 26]] : [['48v', 5], ['Pad', 38], ['Ø', w - 29]]).forEach(([a, d]) => { q.r(x + d, y + 34, 25, 15, '#191919', a == '48v' ? '#5a2222' : a == 'Pad' ? '#54401c' : '#3a3a3a', 1); q.t(a, x + d + 12.5, y + 42, 9.5, '#9a9a9a', 'center'); }); pan(q, x + 7, y + 62, w - 14); };
  /* Meters view: eight strips */
  function meters(g, W, H, st, ids, isM) {
    const q = kit(g, W, H, 880, 544); q.r(0, 0, 880, 544, '#101010');
    ids.forEach((id, i) => { const x = i * 110 + 2, w = 106; if (!id) return q.r(x, 0, w, 510, '#141414'); const k = K[id[0]], n = +id.slice(1), aux = id[0] == 'A';
      const zone = (z, y, h) => { if (st.sel == id && !isM && st.f == z) { q.lw = 2; q.r(x, y, w, h, null, OR, 2); q.lw = 1; } q.hit(x, y, w, h, z == 'meter' ? 'open:' + id : 'zone:' + id + ':' + z, name(id)); };
      q.r(x, 0, w, 116, '#121212', '#1d1d1d'); ladder(q, x + 50, 8, 11, 100, 8); q.r(x + 66, 48, 4, 38, '#15222c'); q.t('L-R', x + 4, 97, 8.5, '#6b6b6b'); q.t('M', x + 4, 107, 8.5, '#6b6b6b'); zone('meter', 0, 143);
      q.r(x, 117, w, 26, k.b == '#141d09' ? '#22330d' : '#2b1637'); q.r(x, 140, w, 3, k.bar); q.t(k.no(n), x + 6, 129, 12.5, YE); q.t(name(id), x + w / 2 + 6, 129, 13.5, '#fff', 'center');
      inzone(q, x, 148, w, aux); zone('input', 148, 74); q.r(x, 227, w, 78, '#141414', '#262626'); curve(q, x + 5, 233, w - 10, 58); q.l([[x + 5, 262], [x + w - 5, 262]], '#3f6d3a', 1.3); q.t('EQ', x + 6, 298, 8.5, '#9a9a9a'); zone('eq', 227, 78);
      q.r(x, 309, w, 74, '#141414', '#262626'); curve(q, x + 5, 314, w - 24, 56); q.l([[x + 5, 370], [x + w - 19, 314]], '#4a6478', 1.3); q.r(x + w - 13, 316, 4, 50, '#15222c'); q.t('DYN', x + 6, 377, 8.5, '#9a9a9a'); zone('dyn', 309, 74);
      q.r(x, 387, w, 74, '#141414', '#262626'); for (let j = 0; j < 4; j++) q.t('No Plug-In', x + w / 2, 399 + j * 16, 10, '#4a4a4a', 'center'); zone('plug', 387, 74);
      q.r(x, 465, w, 44, '#141414', '#262626'); q.t('1-32', x + 5, 471, 7.5, '#8d8d8d'); for (let a = 0; a < 4; a++) for (let b = 0; b < 8; b++) q.r(x + 6 + a * 25, 477 + b * 3.8, 19, 1.6, '#2c2c2c'); zone('mix', 465, 44);
      if (st.mute[id]) { g.fillStyle = 'rgba(150,0,0,.42)'; g.fillRect(x, 0, w, 510); } });
    if (isM) foot(q, st, 880, 544); else { q.r(0, 512, 880, 32, '#101010'); } return q.hits;
  }
  /* Channel view: CTM with tiles, MTS with the bottom bar */
  function channel(g, W, H, st, id, isM, tiles = []) {
    const q = kit(g, W, H, 880, 544), k = K[id[0]], n = +id.slice(1), aux = id[0] == 'A'; q.r(0, 0, 880, 544, '#101010'); q.r(0, 0, 50, 30, '#3a3a3a'); q.l(isM ? [[20, 19], [26, 12], [32, 19]] : [[30, 8], [22, 15], [30, 22]], '#fff', 3); q.hit(0, 0, 50, 32, 'back', 'Back');
    q.r(51, 0, 387, 26, aux ? '#2b1637' : '#22330d'); q.r(51, 26, 387, 4, k.bar); const lab = (aux ? 'Aux ' : 'Input ') + n + ' - '; q.t(lab, 62, 14, 17, YE); g.font = `500 17px ${F}`; q.t(name(id), 62 + g.measureText(lab).width + 3, 14, 17, '#fff');
    const box = (x, y, w, h, z, a) => { q.lw = st.f == z && !isM ? 2 : 1; q.r(x, y, w, h, '#141414', st.f == z && !isM ? OR : '#2b2b2b', 1); q.lw = 1; q.t(a, x + 8, y + 13, 11.5, '#cfcfcf'); if (!isM) q.hit(x, y, w, h, 'zone:' + id + ':' + z, a); };
    const PW = (x, y, on) => { q.arc(x, y, 4, -1, 4.1, on ? '#fff' : '#777', 1.3); q.l([[x, y - 6], [x, y - 1]], on ? '#fff' : '#777', 1.3); };
    box(1, 40, 212, 378, 'input', 'INPUT'); ladder(q, 54, 72, 9, 274, 9.5); q.r(65, 184, 4, 108, '#15222c');
    (aux ? [['Ø', 176]] : [['48v', 115], ['Pad', 146], ['Ø', 178]]).forEach(([a, x]) => { q.r(x, 69, 25, 16, '#191919', a == '48v' ? '#7a2a2a' : a == 'Pad' ? '#6b5020' : '#4a4a4a', 1); q.t(a, x + 12.5, 77, 10.5, '#bdbdbd', 'center'); });
    (aux ? [['Delay', '0.0 ms', 188], ['LPF', '20.00 kHz', 226], ['HPF', '20 Hz', 264], ['Direct Out', '0.0 dB', 302]] : [['Gain', '+10.0 dB', 112], ['Delay', '0.0 ms', 188], ['LPF', '20.00 kHz', 226], ['HPF', '20 Hz', 264], ['Direct Out', '0.0 dB', 302]]).forEach(([a, v, y]) => { q.r(115, y, 85, 27, '#1b1b1b', '#262626'); q.t(a, 118, y + 1, 8.5, '#a9a9a9'); q.t(v, 177, y + 15, v.length > 8 ? 10 : 11.5, a == 'Gain' ? '#eee' : '#7a7a7a', 'right'); q.arc(189, y + 14, 8, 2.3, 7.1, '#555', 2.4); if (a != 'Gain') PW(123, y + 15); });
    pan(q, 116, 349, 88); q.r(37, 367, 44, 16, '#191919', '#5a2222', 1); q.t('Mute', 59, 375, 11, '#a9a9a9', 'center'); q.r(37, 391, 44, 16, '#191919', '#5a5320', 1); q.t('Solo', 59, 399, 11, '#a9a9a9', 'center'); ['A', 'S', 'B'].forEach((a, i) => q.t(a, 118 + i * 21, 375, 11.5, '#d0d0d0')); q.t('MON A', 116, 399, 11.5);
    box(216, 40, 440, 186, 'eq', '   EQ'); PW(226, 53); curve(q, 236, 77, 412, 134); ['+18', '+12', '+6', '0', '-6', '-12', '-18'].forEach((a, i) => q.t(a, 233, 77 + i * 22.3, 8.5, '#a9a9a9', 'right')); [['20', 236], ['100', 333], ['1k', 471], ['10k', 607], ['20k', 646]].forEach(([a, x]) => q.t(a, x, 218, 8.5, '#a9a9a9', 'center')); q.l([[236, 144], [648, 144]], '#7fd6a0', 1.4); q.r(604, 50, 44, 17, '#181818', '#2c4a2c'); q.t('Analog', 626, 59, 10.5, '#5f7a5f', 'center');
    box(216, 229, 220, 189, 'dyn', 'DYNAMICS'); PW(318, 242); q.t('Exp/Gate', 326, 242, 10.5, '#9a9a9a'); PW(380, 242); q.t('Comp/Lim', 388, 242, 10.5, '#9a9a9a'); curve(q, 236, 268, 128, 128); q.l([[236, 396], [364, 268]], '#6fa8d0', 1.6); q.r(400, 300, 7, 96, '#15222c'); ['0', '-3', '-9', '-15', '-21'].forEach((a, i) => q.t(a, 396, 302 + i * 22.5, 8.5, '#a9a9a9', 'right'));
    box(439, 229, 217, 189, 'plug', 'INSERTS'); ['HW', '1', '2', '3', '4'].forEach((a, i) => { const y = 281 + i * 27.5; q.t(a, 470, y, 11.5, '#d6d6d6', 'right'); q.r(478, y - 8, 16, 16, '#181818', i ? '#2a4a66' : '#6a2020'); q.t('In', 486, y, 10, '#9a9a9a', 'center'); q.t(i ? 'No Plug-In' : '---', 502, y, 11, '#6b6b6b'); q.l([[458, y + 14], [644, y + 14]], '#242424'); });
    box(659, 40, 219, 378, 'mix', 'AUX SENDS'); for (let i = 0; i < 96; i++) { const c = i % 4, r = Math.floor(i / 4), y = 72 + r * 12.1 + Math.floor(r / 8) * 14; q.t(String(i + 1).padStart(2, '0'), 676 + c * 50, y, 8.5, '#8d8d8d', 'center'); q.r(686 + c * 50, y - 1.5, 26, 3, '#303030'); }
    q.t('Bus Assign', 667, 408, 10.5); q.t('L-R', 806, 408, 10.5, '#a83030'); q.t('C/Mono', 834, 408, 10.5, '#9a9a9a');
    if (isM) foot(q, st, 880, 544); else tiles.forEach((t, i) => { if (!t) return; const x = i * 110 + 2, kk = K[t[0]]; q.lw = 1; q.r(x, 430, 106, 112, '#121212', '#262626'); inzone(q, x + 1, 434, 104, t[0] == 'A'); q.r(x, 514, 106, 26, t[0] == 'A' ? '#2b1637' : '#22330d'); q.r(x, 537, 106, 3, kk.bar); q.t(kk.no(+t.slice(1)), x + 6, 526, 12.5, YE); q.t(name(t), x + 59, 526, 13.5, '#fff', 'center'); if (t == st.sel) { q.lw = 2; q.r(x, 430, 106, 112, null, OR, 2); q.lw = 1; } q.hit(x, 430, 106, 112, 'sel:' + t, name(t)); });
    if (st.mute[id]) { q.r(37, 367, 44, 16, '#b3261e', '#e06a60', 1); q.t('Mute', 59, 375, 11, '#fff', 'center'); } if (st.solo[id]) { q.r(37, 391, 44, 16, '#cfc23a', '#fff', 1); q.t('Solo', 59, 399, 11, '#222', 'center'); }
    return q.hits;
  }
  /* What the 32 knobs do. [name, value, tag, colour, pressed state] by row, left to right */
  const W_ = '#ffffff', R_ = '#ff0000', G_ = '#00ff00', Y_ = '#ffff00', B_ = '#0000ff';
  const PAGE = {
    strip: [['Gain', '0.0 dB', '', W_], ['LPF', '20.00 kHz', '', W_], ['HPF', '80 Hz', '', W_], ['Pan', '<0>', '', W_]].map(k => Array(8).fill(k)),
    eq: [[['EQ In', '', 'ON', R_, 1], ['EQ Mix', '100 %', '', G_], , ['Pre DYN', '', 'ON', 0], ['Analog', '', 'ON', R_]], [['LPF', '20.00 kHz', 'IN', W_, 1], ['Lo Q', '1.00', '', G_], ['LM Q', '1.00', '', G_], ['HM Q', '1.00', '', G_], ['Hi Q', '1.00', '', G_]], [['HPF', '80 Hz', 'IN', W_, 1], ['Lo Freq', '200 Hz', '', G_], ['LM Freq', '1.00 kHz', '', G_], ['HM Freq', '5.00 kHz', '', G_], ['Hi Freq', '10.00 kHz', '', G_]], [, ['Lo Gain', '0.0 dB', 'IN', G_, 1], ['LM Gain', '0.0 dB', 'IN', G_, 1], ['HM Gain', '0.0 dB', 'IN', G_, 1], ['Hi Gain', '0.0 dB', 'IN', G_, 1]]],
    dyn: [[['E/G In', '', 'ON', R_, 1], ['E/G Mix', '100 %', '', Y_], , , , , ['Key In', '', 'IN', Y_], ['KeyListn', '', 'IN', Y_]], [['Thrshld', '-10.0 dB', 'ON', Y_, 1], ['Ratio', '100:1', '', Y_], ['Attack', '1.00 ms', '', Y_], ['Hold', '100 ms', '', Y_], ['Release', '250 ms', '', Y_], ['Range', '-20 dB', '', Y_], ['Key HPF', '10 Hz', 'IN', Y_], ['Key LPF', '20.00 kHz', 'IN', Y_]], [['C/L In', '', 'ON', R_], ['C/L Mix', '100 %', '', B_], , , , , ['Key In', '', 'IN', B_], ['KeyListn', '', 'IN', B_]], [['Thrshld', '0.0 dB', 'ON', B_], ['Ratio', '2:1', '', B_], ['Attack', '10.0 ms', '', B_], ['Knee', '0', '', B_], ['Release', '250 ms', '', B_], ['Gain', '0.0 dB', '', B_], ['Key HPF', '10 Hz', 'IN', B_], ['Key LPF', '20.00 kHz', 'IN', B_]]] };
  const oled = (q, x, y, w, h, k, on) => { q.r(x, y, w, h, '#000'); if (!k) return; const Y = '#f0e94a', cx = x + w - 19; q.t(k[0], x + 3, y + 8, 12.5, Y); if (k[1]) q.t(k[1], x + 3, y + 21, k[1].length > 7 ? 10.5 : 11.5, Y); if (k[2]) { q.r(x + 2, y + h - 14, 26, 12, on ? Y : null, Y); q.t(k[2], x + 15, y + h - 7.6, 10, on ? '#000' : Y, 'center'); }
    if (on && !k[1]) q.dot(cx, y + h / 2, 17, Y); q.arc(cx, y + h / 2, 16, 0, 7, on && !k[1] ? '#000' : Y, 1.8); q.arc(cx, y + h / 2, 10.5, 0, 7, on && !k[1] ? '#000' : Y, 1.8); if (k[2]) q.t(k[2], cx, y + h / 2 + .5, 9, on && !k[1] ? '#000' : Y, 'center'); };
  const ox = i => 64 + 114 * i, oy = r => 693 + 109.5 * r;
  /* displays and colour rings of one knob module, on a see-through canvas. Module units: x 0..1014, y 627..1247 */
  const page = (st, here) => here && PAGE[st.f] && st.f != 'strip' ? PAGE[st.f] : here && st.f != 'strip' ? null : PAGE.strip, isOn = (st, k, r, i) => k && (k[4] || 0) ^ (st.kn?.[st.f + r + i] || 0);
  function knobs(g, W, H, st, here = 1) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); const q = kit(g, W, H, 1014, 620); g.translate(0, -627); const pg = page(st, here);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) { const k = pg?.[r]?.[i], on = isOn(st, k, r, i); oled(q, ox(i), oy(r), 79, 42, k, on); if (k && k[3]) { q.arc(133 + 114 * i, 773 + 109.5 * r, 27.5, 0, 7, k[3], 6); if (on && k[2]) q.dot(95 + 114 * i, 789 + 109.5 * r, 2.4, '#31f24b'); } }
    const lit = here && { eq: [2, G_], dyn: [3, B_] }[st.f]; if (lit) q.r(106 + 114 * lit[0] - 14, 1143, 28, 5, lit[1], null, 2); return q.hits; }
  const range = (a, b, z) => z ? a + ' ' + b : b;
  /* soft key displays: the first split banking page and the Global Controls page */
  function soft(g, W, H, st, side, nIn = 16) {
    const q = kit(g, W, H, 140, 237); q.r(0, 0, 140, 237, '#000'); q.r(0, 0, 140, 9, '#c9c9c9'); q.t(side ? 'Global Controls' : 'Inputs/Outputs', 70, 5, 6.5, '#111', 'center'); q.r(0, 226, 140, 11, '#c9c9c9'); if (!side) q.t('Next', 118, 232, 7, '#111', 'center');
    const cell = (l, i, c, a, s, t) => { const x = l ? 90 : 7, y = 14 + i * 35.7; q.r(x, y, 48, 21, c); if (!side) for (const j of [0, 1, 2]) { q.l([[x + 4 + j * 4, y + 5], [x + 4 + j * 4, y + 16]], t || '#000', 1); q.r(x + 2.6 + j * 4, y + 7 + j * 2.6, 3, 2, t || '#000'); } q.t(a, x + (side ? 24 : 30), y + 11, side ? 14 : a.length > 5 ? 9.5 : 12, t || '#000', 'center'); q.t(s, x + 24, y + 26, 7, '#e6e6e6', 'center'); };
    if (side) { for (let i = 0; i < 6; i++) cell(0, i, '#f01f1f', 'M' + (i + 1), 'Mute Group ' + (i + 1)); cell(1, 0, '#f01f1f', '', 'Mute Group'); cell(1, 1, '#00ffff', '', 'Function Keys'); return; }
    for (let i = 0; i < 6; i++) { const a = i * nIn + 1, b = a + nIn - 1; cell(0, i, '#00ff00', a + '-' + b, 'Ch ' + a + '-' + b); } ['1-8', '9-16', '17-24', '25-32'].forEach((a, i) => cell(1, i, '#ff00ff', a, 'Aux ' + a)); ['1-8', '9-16'].forEach((a, i) => cell(1, 4 + i, '#00ffff', a, 'VCA ' + a));
  }
  /* channel strip displays, colour keys and lit switches of one fader module. x 0..1014, y 1249..2037 */
  function strips(g, W, H, st, ids, off = [0, 788]) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); const q = kit(g, W, H, 1014, off[1]); g.translate(0, -1249 - off[0]);
    ids.forEach((id, i) => { const s = 50 + 114 * i; q.r(s + 17, 1329, 77, 42, '#000'); if (!id) return; const Y = '#f0e94a', [k, n] = parse(id), sel = st.sel == id, att = st.att == id, c = k == 'A' ? 'A' + n : 'CH ' + n;
      if (sel || att) q.r(s + 17, att ? 1334 : 1329, 77, att ? 32 : 42, Y); q.r(s + 18, 1337, c.length * 7.2 + 5, 15, sel || att ? '#000' : Y); q.t(c, s + 20, 1345, 13.5, sel || att ? Y : '#000'); q.t(name(id), s + 56 + (c.length > 4 ? 8 : 0), 1345, n > 99 ? 11 : 13, sel || att ? '#000' : Y, 'left'); q.t('0.0 dB', s + 55, 1360, 10, sel || att ? '#000' : Y, 'center');
      if (sel) q.r(s + 60, 1463, 30, 7, '#7fc4ff', null, 2); if (st.mute[id]) q.r(s + 41, 1376, 27, 7, '#ff3b30', null, 2); if (st.solo[id]) q.r(s + 60, 1420, 30, 7, '#ffe93c', null, 2); if (att) { q.l([[s + 14, 1557], [s + 30, 1557], [s + 22, 1544]], null, 1, '#ff3cf0'); }
      q.r(s + 13, 1937, 18, 30, k == 'A' ? '#b43cff' : '#22e83a', null, 6); }); return q.hits; }
  const BASE = { d48: 'CCCMCC', d32: 'CCMC', d24: 'CMC', c24: 'CCM', c16: 'CM' };
  /* what the faders hold in split banking: inputs under the knob modules, outputs under the Master Live Module */
  const model = id => { const L = [...(BASE[id] || 'CMC')], nC = L.filter(x => x == 'C').length, mod = (st, m) => { const i = L.slice(0, m).filter(x => x == 'C').length; return Array.from({ length: 8 }, (_, j) => { if (L[m] == 'M') return st.ob < 4 ? 'A' + (st.ob * 8 + j + 1) : ''; const n = st.ib * nC * 8 + i * 8 + j + 1; return n > 192 ? '' : 'I' + n; }); }; return { L, nC, mod, strips: st => L.flatMap((_, m) => mod(st, m)), under: st => mod(st, id == 'c24' ? 1 : L.indexOf('M')) }; };
  function press(st, a, hint) { const [k, v, z] = a.split(':'); if (k == 'v') st.v = v; if (k == 't') { st.t = v; st.v = 'uni'; } if (k == 'fn') st.fn = v; if (k == 'ma') { st.ma = !st.ma; st.la = 0; st.set = {}; } if (k == 'la') { st.la = !st.la; st.ma = 0; } if (k == 'sof') { st.sof = !st.sof; st.spill = 0; } if (k == 'spill') { st.spill = !st.spill; st.sof = 0; } if (k == 'cancel') st.ma = st.la = st.sof = st.spill = 0;
    if (k == 'tile') { if (st.ma) st.set[v] = !st.set[v]; else if (st.fn == 'att') st.att = v; else st[st.fn][v] = !st[st.fn][v]; } if (k == 'open') { st.sel = v; st.att = v; if (st.f == 'strip') st.f = 'input'; if (hint == 'mts') st.v = 'cha'; else st.cv = 1; } if (k == 'zone') { if (st.sel == v && st.f == z && !st.cv) { st.sel = ''; st.f = 'strip'; } else { st.sel = st.att = v; st.f = z; } }
    if (k == 'sel') { st.sel = st.att = v; } if (k == 'back') { if (hint == 'mts') st.v = 'met'; else st.cv = 0; } if (k == 'knob') { st.kn = { ...st.kn, [v]: !st.kn?.[v] }; } if (k == 'f') { st.f = v; if (v != 'strip' && !st.sel) st.sel = 'I1'; if (v == 'strip') st.sel = ''; } if (k == 'ib') st.ib = +v; if (k == 'ob') st.ob = +v; return st; }
  return { start, mts, meters, channel, knobs, soft, strips, model, press, name, PAGE, isOn, F };
})();
