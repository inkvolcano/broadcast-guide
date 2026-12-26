/* Screens of the Marshall CV-RCP-V2 as pictured by Marshall: WB, Exp, OSD, Adv, Fav and Matrix from the product page (software 2.5.3), camera setup from the quick start guide (software 2.0.0). Canvas units: 408 x 700. */
const RCPV2 = (() => {
  const Y = '#e6f35a', L = '#7f97f0', D = '#02030a', INK = '#f6f8ff', DK = '#1c2310', G = '#43f51a', DIM = '#4152a0';
  const B = (id, x, y, n, v, o = {}) => ({ id, x, y, w: 112, h: 51, n, v, ...o }), A = 35, Z = 190;
  const RB = [B('red', A, 612, 'RED', 'Auto', { h: 59, bar: '#e8364a', dim: 1 }), B('blue', Z, 612, 'BLUE', 'Auto', { h: 59, bar: '#1414f0', dim: 1 })];
  const TABS = [['wb', 'WB', 233], ['exp', 'Exp', 298], ['zf', 'Z/F', 362], ['osd', 'OSD', 426], ['adv', 'Adv', 491], ['fav', 'Fav', 556], ['power', '', 619]].map(([id, n, y]) => ({ id, n, x: 341, y, w: 67, h: 50, tab: 1 }));
  const TS = [['wb', 'WB', 226], ['exp', 'Exp', 292], ['zf', 'Z/F', 357], ['osd', 'OSD', 423], ['adv', 'Adv', 489], ['fav', 'Fav', 555], ['help', 'Help', 620]].map(([id, n, y]) => ({ id, n, x: 343, y, w: 65, h: 51, tab: 1 }));
  const C = [[100, 62], [199, 62], [299, 62], [52, 141], [151, 141], [250, 141], [350, 141]].map(([x, y], i) => ({ id: String(i + 1), n: String(i + 1), x: x - 38, y: y - 38, w: 76, h: 76, cam: 1 }));
  const CS = [[57, 57], [152, 57], [248, 57], [343, 57], [105, 134], [201, 134], [297, 134]].map(([x, y], i) => ({ id: String(i + 1), n: i < 2 ? String(i + 1) : '', x: x - 37, y: y - 37, w: 74, h: 74, cam: 1 }));
  const m = (id, x, y, n, v, w, h, o) => ({ id, x, y, w, h, n, v, f: 13, ...o }), gh = [382, 443, 504].flatMap(y => [50, 125, 211, 285].map((x, i) => m(i % 2 ? 'mhue' : 'mgain', x, y, i % 2 ? 'Hue' : 'Gain', i % 2 ? '0.0' : '100', 73, 49, { vc: G })));
  const PG = {
    wb: { cam: C, tabs: TABS, b: [B('manual', 38, 224, 'Manual', '', { h: 76 }), B('auto', 194, 224, 'Auto', '', { h: 76, on: 1 }), B('sat', 38, 345, 'Saturation', '7', { h: 76 }), B('hue', 194, 345, 'Hue', '0', { h: 76, on: 1 }), B('detail', 38, 466, 'Detail', '0', { h: 77, on: 1 }), B('matrix', 194, 466, 'Matrix', '', { h: 77, sub: 'Hold to turn off' }), ...RB] },
    exp: { cam: C, tabs: TABS, b: [B('eauto', A, 232, 'Auto', '', { on: 1 }), B('iris', Z, 232, 'Iris', 'f/1.6', { on: 1 }), B('ae', A, 327, 'AE Offset', '0 dB'), B('agc', Z, 327, 'AGC Max', '8'), B('gamma', A, 423, 'Gamma', '0.45'), B('nr', Z, 423, 'NR', 'Off'), B('clip', A, 517, 'White Clip', '107 IRE'), B('ped', Z, 517, 'Pedestal', '0', { h: 60, sub: 'Hold for R&B' }), ...RB] },
    osd: { cam: C, tabs: TABS, b: [{ id: 'on', x: 133, y: 296, w: 86, h: 60, n: 'On' }, { id: 'enter', x: 132, y: 413, w: 86, h: 85, n: 'Enter' }, { id: 'left', x: 38, y: 420, w: 64, h: 70, icon: 'L' }, { id: 'right', x: 246, y: 420, w: 64, h: 76, icon: 'R' }] },
    adv: { cam: C, tabs: TABS, b: [B('vflip', A, 232, 'V Flip'), B('hflip', Z, 232, 'H Flip'), B('ir', A, 327, 'Infrared'), B('air', Z, 327, 'Auto|Infrared'), B('admin', A, 422, 'Admin'), B('fact', A, 515, 'Cam Fact|Reset'), B('save', Z, 515, 'Cam User|Save'), ...RB] },
    fav: { cam: C, tabs: TABS, b: [B('shut', A, 232, 'Shutter', '1/60', { gray: 1 }), B('gain', Z, 232, 'Gain', '0 dB', { gray: 1 }), B('gamma', A, 327, 'Gamma', '0.45'), B('ped', Z, 327, 'Pedestal', '0'), B('ae', A, 422, 'AE Offset', '0 dB'), B('detail', Z, 422, 'Detail', '0'), B('awb', A, 517, 'Auto WB'), B('aexp', Z, 517, 'Auto Exp'), ...RB] },
    matrix: { b: [{ id: 'close', x: 347, y: 25, w: 42, h: 42, n: 'X', f: 20 }, m('umat', 22, 321, 'User Matrix', 'OFF', 114, 49), { id: 'mdef', x: 145, y: 321, w: 123, h: 49, n: 'Set to Default', sub: 'Hold 2 seconds', f: 14 }, m('mmode', 277, 321, 'Mode', 'FL Light', 114, 49), ...gh, m('mred', 81, 582, 'Red', '133', 106, 57, { on: 1, bar: '#e8364a' }), m('mblue', 228, 582, 'Blue', '132', 106, 57, { on: 1, bar: '#1414f0' })] },
    setup: { cam: CS, tabs: TS, line: '#c9d2f2', b: [['model', 0, 226, 78, 'Select|Camera|Model'], ['format', 1, 226, 78, 'Select|Output|Format'], ['psave', 0, 331, 52, 'Save|Profiles'], ['pload', 1, 331, 52, 'Load|Profiles'], ['label', 0, 410, 79, 'RCP|Label', '1', 1], ['id', 1, 410, 79, 'Camera|ID', '1', 1], ['apply', 0, 517, 52, 'Apply'], ['cancel', 1, 517, 52, 'Cancel']].map(([id, c, y, h, n, v, on]) => ({ id, x: c ? 194 : 41, y, w: 111, h, n, v, on })) }
  };
  const spots = p => [...(PG[p].cam || []), ...PG[p].b, ...(PG[p].tabs || [])];
  const paint = (c, S = {}) => {
    const page = PG[S.page] ? S.page : 'wb', p = PG[page], ln = p.line || L; c.fillStyle = D; c.fillRect(0, 0, 408, 700); c.textAlign = 'center'; c.textBaseline = 'middle';
    const tx = (t, x, y, h, col = INK, w = 700, st = '') => { c.fillStyle = col; c.font = `${st} ${w} ${h}px "DejaVu Sans",Verdana,"Noto Sans",Arial,sans-serif`; c.fillText(t, x, y + h * .06); };
    const lines = (n, x, y, h, col) => { const q = n.split('|'); q.forEach((t, i) => tx(t, x, y + (i - (q.length - 1) / 2) * h * 1.13, h, col)); };
    for (const q of p.cam || []) { const X = q.x + q.w / 2, W = q.y + q.h / 2, on = q.id == '1'; c.beginPath(); c.arc(X, W, q.w / 2 - 1, 0, 7); c.fillStyle = on ? '#5cf516' : '#04140a'; c.fill(); c.strokeStyle = on ? '#8be85c' : ln; c.lineWidth = 1.8; c.stroke(); q.n && tx(q.n, X, W, 21, on ? '#123a06' : INK); }
    if (p.cam) page == 'setup' ? tx('CV350 · 1080i 59.94fps', 201, 195, 15.5, G) : tx('1: CV350 Series · 1080i 59.94fps · ID #1', 198, 201, 15.6, G);
    for (const q of p.b) {
      const { x, y, w, h } = q, X = x + w / 2, f = q.f || 16.5; if (q.icon) { icon(c, q, X); continue; }
      const top = q.v ? (q.bar ? 28 : f < 14 ? 24 : 26) : 0, ly = y + top + (q.bar ? 7 : 0), lh = h - top - (q.bar ? 7 : 0);
      if (q.gray) { c.fillStyle = '#3a4a94'; c.fillRect(x, y, w, h); }
      if (q.on || q.dim) { c.fillStyle = q.on ? Y : DIM; c.fillRect(x, ly, w, lh); } if (q.bar) { c.fillStyle = q.bar; c.fillRect(x, y + top, w, 7.5); }
      c.strokeStyle = ln; c.lineWidth = 1.6; c.strokeRect(x, y, w, h); if (top && !q.bar) { c.beginPath(); c.moveTo(x, y + top); c.lineTo(x + w, y + top); c.stroke(); }
      const col = q.on ? DK : q.dim || q.gray ? '#a9b6ee' : INK; if (q.v) tx(q.v, X, y + top / 2 + .5, f, q.vc || (q.gray ? col : INK), f < 14 ? 500 : 700);
      if (q.sub) { tx(q.n, X, ly + lh / 2 - 6, f, col); tx(q.sub, X, ly + lh / 2 + 9, 9.6, col); } else lines(q.n, X, ly + lh / 2, f, col);
    }
    for (const q of p.tabs || []) {
      const on = q.id == page || (q.id == 'help' && S.help); c.beginPath(); c.moveTo(410, q.y); c.lineTo(q.x + 15, q.y); c.quadraticCurveTo(q.x, q.y, q.x, q.y + 17); c.lineTo(q.x, q.y + q.h - 17); c.quadraticCurveTo(q.x, q.y + q.h, q.x + 15, q.y + q.h); c.lineTo(410, q.y + q.h); c.fillStyle = on ? '#e9ecff' : '#0a0f22'; c.fill(); c.strokeStyle = ln; c.lineWidth = 1.8; c.stroke();
      if (q.id == 'power') { const X = 373, W = q.y + 26; c.strokeStyle = '#e02a48'; c.lineWidth = 4.4; c.lineCap = 'round'; c.beginPath(); c.arc(X, W, 15, -Math.PI / 2 + .62, Math.PI * 1.5 - .62); c.stroke(); c.beginPath(); c.moveTo(X, W - 17); c.lineTo(X, W - 2); c.stroke(); c.lineCap = 'butt'; } else tx(q.n, q.x + 36, q.y + q.h / 2, 16.5, on ? '#20264a' : INK);
    }
    if (p.cam) tx(page == 'setup' ? 'RCP 2.0.0' : 'RCP 2.5.3', 370, 689, 11, INK, 500, 'italic');
    if (page == 'matrix') {
      c.strokeStyle = '#e4e9ff'; c.lineWidth = 2.6; c.beginPath(); c.arc(208, 165, 140, 0, 7); c.moveTo(68, 165); c.lineTo(348, 165); c.moveTo(208, 25); c.lineTo(208, 305); c.stroke();
      for (const [t, x, y] of [['R', 167, 62], ['MG', 273, 96], ['YL', 109, 143], ['B', 289, 195], ['G', 148, 252], ['CY', 240, 252]]) tx(t, x, y, 16.5, G);
      [['R', 'MG'], ['B', 'CY'], ['G', 'YL']].forEach(([a, b], i) => { tx(a, 29, 407 + i * 61, 13, INK, 500); tx(b, 380, 407 + i * 61, 13, INK, 500); });
    }
    const hot = S.hot && spots(page).find(q => q.id == S.hot); if (hot) { c.strokeStyle = '#ff5a4f'; c.lineWidth = 4; hot.cam ? (c.beginPath(), c.arc(hot.x + hot.w / 2, hot.y + hot.h / 2, hot.w / 2 + 2, 0, 7), c.stroke()) : c.strokeRect(hot.x - 3, hot.y - 3, Math.min(hot.w + 6, 406 - hot.x), hot.h + 6); }
  };
  function icon(c, q, X) { /* turning arrows around L or R, with a straight arrow: up and down for L, left and right for R */
    const y = q.icon == 'L' ? 456 : 455, x = q.icon == 'L' ? X + 7 : X - 2; c.strokeStyle = c.fillStyle = INK; c.lineWidth = 4.4; c.beginPath(); c.arc(x, y, 19, -.15, -Math.PI / 2 + .1, true); c.stroke(); c.beginPath(); c.arc(x, y, 19, .75, Math.PI * 1.9 - .5); c.stroke();
    const tri = (a, b, t, r = 7) => { c.save(); c.translate(a, b); c.rotate(t); c.beginPath(); c.moveTo(r, 0); c.lineTo(-r * .6, -r); c.lineTo(-r * .6, r); c.fill(); c.restore(); }; tri(x + 19, y - 4, Math.PI / 2); tri(x + 15, y + 12, -Math.PI / 3);
    c.font = '700 22px "DejaVu Sans",Verdana,Arial,sans-serif'; c.fillText(q.icon, x, y + 1); c.lineWidth = 3.4; c.beginPath(); if (q.icon == 'L') { c.moveTo(X - 24, y - 14); c.lineTo(X - 24, y + 14); c.stroke(); tri(X - 24, y - 16, -Math.PI / 2, 6); tri(X - 24, y + 16, Math.PI / 2, 6); } else { c.moveTo(X - 17, y + 30); c.lineTo(X + 13, y + 30); c.stroke(); tri(X - 19, y + 30, Math.PI, 6); tri(X + 15, y + 30, 0, 6); } }
  return { PG, spots, paint };
})();
