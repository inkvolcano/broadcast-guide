/* Touch screens of the Wohler iAM-AUDIO-1 and iAM-AUDIO-2. Used by the 3D model and by the practice panel.
   Layouts, colours and texts copied from the pictures in the User Guide, Revision F: page 9 (1RU), 14 to 21.
   Positions are those of the manual's pictures, 840 x 480 for the menus and 854 x 494 for the meters. */
const WScreens = (() => {
  const G = '#008000', GR = '#808080', BR = '#993300', HI = '#00ff00', LV = [0, -41, -21, -52, 0, -41, -21, -52, 0, -41, -12, -12, 0, -41, -20, -52];
  const NM = ['SDI 1-16', 'AES 1-8', 'Analog 1-8', 'AoIP 1-16', 'MADI 1-16', 'MADI 17-32', 'MADI 33-48', 'MADI 49-64'], SRC = ['SDI-1', 'AES', 'Analog', 'AoIP', 'MADI', 'MADI', 'MADI', 'MADI'], ROWS = ['Analog', 'AES', 'MADI', 'AoIP', 'SDI-1', 'SDI-2', 'Dolby'];
  const preset = i => ({ name: NM[i], restore: false, ch: Array.from({ length: 16 }, (_, c) => { const none = (i == 1 || i == 2) && c > 7; return { cn: none ? '' : 'Stereo P' + ((c >> 1) + 1), ct: none ? 'None' : 'Stereo 2.0', it: none ? 'None' : SRC[i], clk: c == 0, n: c + 1 + (i > 4 ? (i - 4) * 16 : 0), l1: none ? '' : SRC[i].replace('-1', ''), l2: none ? '' : '' + (c + 1 + (i > 4 ? (i - 4) * 16 : 0)), on: false, d: 'Label 1 & 2', mix: c % 2 ? 'Right' : 'Left' }; }) });
  const SIZE = { 'Mono 1.0': 1, 'Stereo 2.0': 2, 'Surround 5.1': 6, 'Surround 7.1': 8, None: 1 };
  /* clusters of a preset: {a: first meter, n: size, name} */
  const clusters = P => { const o = []; for (let c = 0; c < 16;) { const q = P.ch[c], n = SIZE[q.ct] || 1; if (q.ct != 'None') o.push({ a: c, n: Math.min(n, 16 - c), name: q.cn }); c += n; } return o; };
  const start = () => { const presets = NM.map((_, i) => preset(i)); return { power: 'on', scr: 'main', presets, live: presets[0], cur: 0, pick: -1, mute: clusters(presets[0]).map(() => true), sel: [], solo: -1, chan: -1, chSolo: false, ip: [[192, 168, 1, 100], [255, 255, 255, 0], [192, 168, 1, 1]], dhcp: false, edit: null, typed: '', dirty: false, vol: 50, bal: 50, phones: false }; };
  const DEF = start();
  /* painter: x, y in the picture's units; b = touch areas */
  const pen = (g, W, H, w, h, hits) => {
    const sx = W / w, sy = H / h, t = Math.min(sx, sy);
    const font = (px, st) => g.font = `${st} ${px * t}px Arial, "Liberation Sans", Helvetica, sans-serif`;
    const text = (s, x, y, px, c, o = {}) => { font(px, o.st || 'bold'); g.fillStyle = c; g.textAlign = o.al || 'center'; g.textBaseline = 'middle'; g.fillText(s, x * sx, y * sy, o.max ? o.max * sx : undefined); };
    const rect = (x, y, ww, hh, c, r = 0) => { g.fillStyle = c; g.beginPath(); const X = x * sx, Y = y * sy, A = ww * sx, B = hh * sy; r *= t; g.moveTo(X + r, Y); g.arcTo(X + A, Y, X + A, Y + B, r); g.arcTo(X + A, Y + B, X, Y + B, r); g.arcTo(X, Y + B, X, Y, r); g.arcTo(X, Y, X + A, Y, r); g.fill(); };
    const btn = (x, y, ww, hh, c, s, act, fg = '#fff', px = 24) => { rect(x, y, ww, hh, c, w < 300 ? 1.6 : 6); text(s, x + ww / 2, y + hh / 2, px, fg, { max: ww - 12 }); if (act) hits.push([x * sx, y * sy, ww * sx, hh * sy, act, s]); };
    return { sx, sy, t, text, rect, btn };
  };
  function menu(g, W, H, S, hits = []) {
    const p = pen(g, W, H, 840, 480, hits), T = s => p.text(s, 14, 24, 34, '#c0c0c0', { st: 'italic bold', al: 'left' }), MM = (x, y) => p.btn(x, y, 381, 61, G, 'Main Menu', 'scr:main'), BK = (x, y) => p.btn(x, y, 381, 61, G, 'Back', S.scr == 'input' ? 'scr:preset' : 'scr:setup');
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); if (S.power != 'on') return hits;
    if (S.scr == 'main') { T('Main Menu'); p.btn(89, 113, 648, 71, G, 'Audio Preset', 'scr:preset'); p.btn(96, 301, 645, 71, G, 'System Setup', 'scr:setup'); }
    if (S.scr == 'preset') { T('Audio Preset'); MM(426, 29); S.presets.forEach((q, i) => p.btn(i % 2 ? 426 : 32, 105 + (i >> 1) * 63, 381, 49, i == S.pick ? '#e0a800' : i == S.cur ? G : GR, q.name, 'pick:' + i)); p.btn(32, 365, 381, 62, '#ff00ff', 'Input Detail', 'scr:input'); p.btn(426, 365, 381, 62, '#3366ff', 'Apply Preset', 'apply'); }
    if (S.scr == 'input') { T('Audio Preset Input'); MM(425, 29); ROWS.forEach((r, j) => { p.text(r, 26, 125 + 28.2 * j, 23, '#00ccff', { st: '', al: 'left' }); for (let c = 0; c < 16; c++) p.rect(168 + 32.6 * c, 111 + 29.3 * j, 23, 23, S.live.ch[c].it == r ? HI : GR, 5); }); p.text(`Preset ${S.cur + 1}: ${S.live.name}`, 26, 335, 28, '#ffcc00', { st: 'italic', al: 'left', max: 390 }); BK(425, 365); }
    if (S.scr == 'setup') { T('Setup Menu'); MM(420, 32); p.btn(89, 126, 648, 71, G, 'System Info', 'scr:info'); p.btn(93, 217, 645, 71, G, 'Network Settings', 'scr:net'); p.btn(93, 306, 645, 71, G, 'Factory Reset', 'scr:reset'); }
    if (S.scr == 'info') { T('System Info'); MM(415, 32); [['Serial Number', '000000'], ['MAC Address', '60:64:05:1d:e2:85'], ['System IP Address', S.saved || '192.168.1.100'], ['Software Version', '3.2-0']].forEach((r, i) => { p.btn(43, 111 + 57.7 * i, 377, 51, BR, r[0]); p.btn(425, 111 + 57.7 * i, 377, 51, GR, r[1]); }); BK(415, 369); }
    if (S.scr == 'net') { T('Network Settings'); MM(414, 29); const on = '#0000ff', d = S.dhcp; p.btn(33, 104, 237, 45, d ? on : GR, 'DHCP', 'dhcp', d ? '#ffff00' : '#c0c0c0', 22); p.btn(280, 104, 237, 45, d ? GR : on, 'Static IP', 'static', d ? '#c0c0c0' : '#ffff00', 22);
      ['IP Address', 'Net Mask', 'Gateway'].forEach((n, r) => { const y = 161 + 53 * r; p.btn(33, y, 237, 45, d ? GR : BR, n, 0, d ? '#000' : '#fff', 22); for (let c = 0; c < 4; c++) { const e = S.edit && S.edit[0] == r && S.edit[1] == c; p.btn(280 + 129 * c, y, 118, 45, e ? HI : GR, e && S.typed ? S.typed : '' + S.ip[r][c], d ? 0 : `edit:${r},${c}`, e ? '#fff' : '#000', 22); } });
      p.btn(33, 329, 237, 52, S.dirty ? '#3366ff' : GR, 'Save | Reboot', 'reboot', S.dirty ? '#fff' : '#000', 22); BK(414, 333); }
    if (S.scr == 'reset') { T('Factory Reset'); for (const [i, s] of ['Set system to factory', 'default settings?'].entries()) p.text(s, 426, 188 + 50 * i, 40, '#ffcc00', { st: 'italic' }); p.btn(58, 357, 329, 61, G, 'YES', 'yes'); p.btn(440, 357, 329, 61, BR, 'NO', 'scr:main'); }
    return hits;
  }
  /* which: 'all' (2RU), 'l' or 'r' (1RU, meters 1 to 8 and 9 to 16) */
  function meters(g, W, H, S, which, hits = []) {
    g.fillStyle = '#000'; g.fillRect(0, 0, W, H); if (S.power != 'on') return hits;
    const all = which == 'all', w = all ? 854 : 164, h = all ? 494 : 119, p = pen(g, W, H, w, h, hits), F = all ? 22 : 7.4;
    if (S.edit && which != 'r') { const X = v => v / 211 * w, Y = v => v / 155 * h, key = (s, x, y, kw, kh) => p.btn(X(x), Y(y), X(kw), Y(kh), '#fff', s, 'key:' + s, '#0000ff', F * 1.15); for (let i = 0; i < 10; i++) key('' + i, 20 + 35 * (i % 5), i < 5 ? 38 : 67.5, 34, 23); key('Enter', 20, 96, 49, 20); key('Clear', 74, 96, 49, 20); return hits; }
    const CL = clusters(S.live), sel = S.sel, can = { mute: sel.some(i => S.solo == i || !S.mute[i]), unmute: sel.some(i => S.mute[i]) && S.solo < 0, solo: sel.length == 1 && S.solo != sel[0] };
    const sb = (x, y, bw, bh, c, s, a) => p.btn(x, y, bw, bh, c, s, a, can[a] ? '#000' : '#969696', F * 1.05);
    if (all) { sb(59, 13, 177, 52, '#ffccff', 'Mute', 'mute'); sb(254, 13, 177, 52, '#ccffcc', 'Un-Mute', 'unmute'); sb(449, 13, 177, 52, '#99ccff', 'Solo', 'solo'); }
    else if (which == 'l') { sb(7, 3, 69, 12, '#ffccff', 'Mute', 'mute'); sb(87, 3, 69, 12, '#ccffcc', 'Un-Mute', 'unmute'); } else sb(7, 3, 69, 12, '#99ccff', 'Solo', 'solo');
    const Y = all ? [101, 172, 247, 305, 408, 457] : [24, 41, 59, 72, 97, 106], D = [0, -20, -30, -40, -60, -70], y = v => { for (let i = 1; i < 6; i++) if (v >= D[i]) return Y[i] - (Y[i] - Y[i - 1]) * (v - D[i]) / (D[i - 1] - D[i]); return Y[5]; };
    const x0 = all ? 95 : 26, pitch = all ? 86 : 27, bw = all ? 23 : 8, b2 = all ? 28 : 9, lx = all ? 67 : 21, f = which == 'r' ? 8 : 0, last = all ? 16 : f + 8, X = c => x0 + ((c - f) >> 1) * pitch + (c % 2) * b2;
    for (let i = 0; i < 5; i++) { p.rect(all ? 75 : 20, Y[i], all ? 707 : 121, all ? 1.4 : .5, '#9a9a9a'); p.text('' + D[i], all ? 72 : 18, Y[i], F, '#969696', { st: '', al: 'right' }); p.text('' + D[i], all ? 837 : 157, Y[i], F, '#969696', { st: '', al: 'right' }); }
    for (let c = f; c < last; c++) { if (S.live.ch[c].it == 'None') continue; const v = LV[c], seg = (a, b, col) => { if (v > b) p.rect(X(c), y(Math.min(v, a)), bw, y(b) - y(Math.min(v, a)), col); }; seg(-30, -70, '#008000'); seg(-20, -30, '#ffff00'); seg(0, -20, '#ff0000'); }
    const line = (a, b, col, k) => { const x = X(a) - (all ? 4 : 1.2), e = X(b) + bw + (all ? 4 : 1.2), t0 = Y[0] - (all ? 9 : 2), t1 = Y[5] + (all ? 5 : 1.5); g.strokeStyle = col; g.lineWidth = (all ? k : k * .3) * p.t; g.strokeRect(x * p.sx, t0 * p.sy, (e - x) * p.sx, (t1 - t0) * p.sy); };
    CL.forEach((q, i) => { const a = Math.max(q.a, f), b = Math.min(q.a + q.n, last) - 1; if (a > b) return; if (q.a + q.n - 1 == b) { const n = [...q.name].slice(0, 9), st = all ? 28.5 : 6.2; n.forEach((ch, j) => p.text(ch, (b % 2 ? X(b - 1) + lx : X(b) + bw + (all ? 12 : 3)), Y[0] + (all ? 30 : 8) + st * j, all ? 24 : 6.6, '#ff9900', { st: '' })); }
      const pink = S.solo >= 0 ? S.solo != i : S.mute[i]; if (S.solo == i) line(a, b, '#2222ff', 5); else if (pink) line(a, b, '#ff00ff', 3); if (sel.includes(i)) line(a, b, '#ffff99', 5);
      hits.push([(X(a) - bw * .2) * p.sx, Y[0] * p.sy - 4, (X(b) + bw * 1.2 - X(a) + bw * .4) * p.sx, (Y[5] - Y[0]) * p.sy + 8, 'cl:' + i, 'Meters of ' + q.name]); });
    if (S.chan >= f && S.chan < last) line(S.chan, S.chan, '#ffff00', 5);
    return hits;
  }
  return { menu, meters, clusters, start, preset, DEF, LV, NM, SIZE, ROWS };
})();
