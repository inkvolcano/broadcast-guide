/* What the RMQ-200 and RMT-173 show. Layouts from RMT-173 guide pages 8 and 10, RMQ guide pages 7, 8 and 10. The pictures themselves are drawn examples. */
const RMS = (() => {
  const fresh = q => q ? { k: 1, q: 1, sw: 1, on: 1, view: 'big', ch: 1, dvi: 0, marker: 1, meters: 1, wave: 'off', status: 1, imd: 'white', ty: 'off', led: 'g' } : { k: 1, q: 0, sw: 1, on: 1, inp: 'SDI1', sub: 'PIP', marker: 1, meters: 1, wave: 1, status: 1, imd: 'red', tally: 'off', led: 'g' };
  const COL = { red: '#ff2a22', green: '#35e23c', yellow: '#f4e02c', white: '#fff' }, R = (c, f, x, y, w, h) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  function pic(c, k, x, y, w, h) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); R(c, '#000', x, y, w, h);
    const g = (a, b, y0, y1) => { const q = c.createLinearGradient(0, y + h * y0, 0, y + h * y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; }, hill = (f, b, a, n, ph) => { c.fillStyle = f; c.beginPath(); c.moveTo(x, y + h); for (let i = 0; i <= 60; i++) c.lineTo(x + w * i / 60, y + h * (b - a * (Math.sin(i / 60 * n + ph) + .45 * Math.sin(i / 60 * n * 2.7 + ph * 2)))); c.lineTo(x + w, y + h); c.fill(); };
    if (k == 'bars') ['#fff', '#f2ee1a', '#19e4ea', '#1fe02a', '#ee1ee6', '#f0221c', '#1414f0'].forEach((q, i) => R(c, q, x + w * i / 7, y, w / 7 + 1, h));
    else if (k == 'card') { R(c, '#87949b', x, y, w, h); c.strokeStyle = '#111'; c.lineWidth = Math.max(1, h / 180); c.beginPath(); c.arc(x + w / 2, y + h / 2, h * .42, 0, 7); c.moveTo(x + w / 2, y + h * .08); c.lineTo(x + w / 2, y + h * .92); c.moveTo(x + w / 2 - h * .42, y + h / 2); c.lineTo(x + w / 2 + h * .42, y + h / 2); c.stroke(); }
    else if (k == 'lake') { R(c, g('#2f7fd0', '#cfe6f5', 0, .5), x, y, w, h); hill('#7d92a8', .42, .07, 9, .6); hill('#4c6a4a', .52, .04, 13, 2); R(c, g('#2c6ea8', '#123c63', .58, 1), x, y + h * .58, w, h * .42); hill('#2d4a26', .95, .05, 5, 4); }
    else if (k == 'sand') { R(c, g('#d9b48f', '#b98d66', 0, 1), x, y, w, h); for (let i = 0; i < 9; i++) hill(i % 2 ? '#c79d77' : '#d8b28d', .12 + i * .1, .02, 14 + i, i * 1.7); }
    else if (k == 'desk') { R(c, g('#20508c', '#0e2747', 0, 1), x, y, w, h); R(c, '#e8ecf0', x + w * .14, y + h * .16, w * .5, h * .56); R(c, '#3f79bf', x + w * .14, y + h * .16, w * .5, h * .06); R(c, '#cfd6dd', x, y + h * .94, w, h * .06); }
    c.restore();
  }
  const seg = (c, x, y, w, h, v, pk, hor, n) => { for (let i = 0; i < n; i++) { const a = i / n, col = a > .85 ? '#ff2a1c' : a > .68 ? '#f2e21c' : '#22e02a', dim = a > .68 ? 'rgba(130,30,20,.55)' : 'rgba(20,60,20,.35)', on = a < v || pk && Math.abs(a - pk) < .6 / n; if (hor && !on) continue; c.fillStyle = on ? col : dim; if (hor) c.fillRect(hor > 0 ? x + w * a : x + w - w * (a + .75 / n), y, w * .75 / n, h); else c.fillRect(x, y + h - h * (a + .75 / n), w, h * .75 / n); } };
  const LV = [.79, .79, .54, .54, .57, .48, .33, .33, .57, .58, .71, .71, 0, 0, 1, 1], PK = [0, 0, .69, .69, .72, .54, .47, .47, .72, .72, 0, 0, 0, 0, 0, 0];
  function vect(c, x, y, r, col, ink, pts) { c.strokeStyle = col; c.lineWidth = Math.max(1, r / 50); c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.fillStyle = ink; c.font = `${r * .13}px Barlow,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [n, a, b, e, f] of [['R', -.17, -.7, -.17, -.84], ['Mg', .48, -.66, .6, -.5], ['B', .64, .03, .8, .05], ['Cy', .14, .64, .18, .8], ['G', -.53, .6, -.55, .47], ['Yl', -.68, -.08, -.82, -.08]]) { c.strokeRect(x + (a - .05) * r, y + (b - .05) * r, r * .1, r * .1); c.fillText(n, x + e * r, y + f * r); } c.fillStyle = '#fff'; c.beginPath(); pts.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a * r, y + b * r)); c.fill(); }
  const trace = (c, x, y, w, h, col) => { for (let i = 0; i < 90; i++) { const a = .55 + .25 * Math.sin(i * .37) + .1 * Math.sin(i * 1.9), b = .12 + .08 * Math.sin(i * .8); c.strokeStyle = col; c.lineWidth = w / 100; c.beginPath(); c.moveTo(x + w * i / 90, y + h * (1 - a)); c.lineTo(x + w * i / 90, y + h * (1 - b)); c.stroke(); } };
  const mark = (c, x, y, w, h, simple) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.strokeStyle = '#fff'; c.lineWidth = Math.max(1, w / 640); const q = h * 4 / 3, l = x + (w - q) / 2; if (q < w) c.strokeRect(l, y - 4, q, h + 8); if (!simple) c.strokeRect(l + q * .1, y + h * .1, q * .8, h * .8); const m = w * .011; c.beginPath(); c.moveTo(x + w / 2 - m, y + h / 2); c.lineTo(x + w / 2 + m, y + h / 2); c.moveTo(x + w / 2, y + h / 2 - m); c.lineTo(x + w / 2, y + h / 2 + m); c.stroke(); c.restore(); };
  function rmt(c, w, h, S) {
    const sig = S.inp == 'SDI1' ? 'lake' : S.inp == 'SDI2' ? 'bars' : null, pbp = S.sub == 'PBP', T = (t, x, y, z, col, al = 'left', f = 'Barlow,sans-serif', b = 600) => { c.fillStyle = col; c.font = `${b} ${z}px ${f}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(t, x, y); };
    const box = (n, f, x, al) => { R(c, '#141a86', x, 0, w * .11, h * .044); T(n, x + 4, h * .012, h * .02, '#fff'); T(f, x + 4, h * .034, h * .02, '#fff'); };
    if (sig) pbp ? pic(c, sig, 0, h * .25, w * .49, h * .5) : pic(c, sig, 0, 0, w, h);
    if (S.marker && !pbp && sig) mark(c, 0, 0, w, h);
    if (S.sub == 'PIP') pic(c, 'bars', w * .76, 0, w * .24, h * .25); if (pbp) pic(c, 'bars', w * .51, h * .25, w * .49, h * .5);
    if (S.status) { if (sig) box(S.inp, S.inp == 'SDI1' ? '1080I59.94' : '720P60', 0); if (S.sub != 'OFF') box('SDI2', '720P60', w * .89); }
    if (S.meters) { if (pbp) for (let i = 0; i < 8; i++) { if (sig) seg(c, w * .018, h * (.045 + i * .018), w * .2, h * .012, [.76, .76, .47, .48, .63, .24, .15, .15][i], [.99, .99, .7, .67, .78, .5, .49, .47][i], 1, 48); seg(c, w * .777, h * (.055 + i * .018), w * .2, h * .012, [.53, .54, .65, .65, 0, 0, .9, .9][i], [.69, .7, 0, 0, 0, 0, .93, .93][i], -1, 48); } else if (sig) for (let i = 0; i < 16; i++) seg(c, w * (.009 + i * .0109), h * .62, w * .008, h * .34, LV[i], PK[i], 0, 48); }
    if (S.wave) { const x = w * (pbp ? .002 : .735), y = h * .77, W = w * .135, H = h * .225; if (!pbp) R(c, '#000', x, y, w * .265, H + h * .01); c.strokeStyle = '#c8703a'; c.lineWidth = 1; for (let i = 0; i < 5; i++) { c.globalAlpha = i % 4 ? .45 : 1; c.beginPath(); c.moveTo(x + W * .07, y + H * (.04 + i * .23)); c.lineTo(x + W, y + H * (.04 + i * .23)); c.stroke(); c.globalAlpha = 1; T(100 - i * 25, x + W * .06, y + H * (.04 + i * .23), h * .013, '#c8703a', 'right'); } if (sig) trace(c, x + W * .08, y + H * .04, W * .92, H * .92, 'rgba(190,200,255,.7)'); vect(c, x + w * (pbp ? .21 : .2), y + H * .5, w * .061, '#c8703a', '#c8703a', sig ? [[-.12, -.2], [.02, -.1], [.1, .05], [-.02, .12], [-.03, -.02]] : []); }
    if (S.imd != 'off') { if (!pbp) R(c, 'rgba(30,34,38,.72)', w * .31, h * .93, w * .405, h * .066); T('RMT-173-3G', w * .51, h * .963, h * .06, COL[S.imd], 'center', '"DejaVu Sans Mono",Menlo,Consolas,monospace', 500); }
    if (pbp) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(w * .26, h * .755); c.lineTo(w * .268, h * .77); c.lineTo(w * .252, h * .77); c.fill(); }
  }
  const PIC = ['card', 'lake', 'sand', 'bars'];
  function win(c, S, i, x, y, w, h) {
    const m = h, hd = i == 1 && S.dvi; pic(c, hd ? 'desk' : PIC[i - 1], x, y, w, h); if (S.marker) mark(c, x, y, w, h, 1); c.textBaseline = 'middle'; c.shadowColor = '#000'; c.shadowBlur = m * .01;
    if (S.status && !hd) { c.fillStyle = '#fff'; c.textAlign = 'left'; c.font = `600 ${m * .036}px Barlow,sans-serif`; c.fillText('SDI 1080i 50', x + m * .025, y + m * .035); } c.shadowBlur = 0;
    if (S.meters) for (let j = 0; j < 8; j++) { const v = [.95, .6, .7, .55, .66, .8, .5, .62]; seg(c, x + m * (.035 + j * .009), y + m * .27, m * .007, m * .48, v[j], 0, 0, 40); seg(c, x + w - m * (.105 - j * .009), y + m * .27, m * .007, m * .48, v[7 - j], 0, 0, 40); }
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `500 ${m * .04}px "DejaVu Sans Mono",Menlo,Consolas,monospace`; c.fillText('--:--:--:--', x + w / 2, y + m * .895); if (S.imd != 'off') { c.fillStyle = COL[S.imd]; c.font = `600 ${m * .055}px "DejaVu Sans Mono",Menlo,Consolas,monospace`; c.fillText('WOHLER', x + w / 2, y + m * .955); }
    if (i == 1 && S.ty != 'off') R(c, COL[S.ty], x + w / 2 + (S.ty == 'red' ? -1 : 1) * m * .2 - m * .017, y + m * .935, m * .034, m * .04);
  }
  function rmq(c, w, h, S) {
    const g = 3; if (S.view == 'full') return win(c, S, S.ch, 0, 0, w, h);
    if (S.view == 'big') { win(c, S, 1, 0, 0, w * .664 - g, h); for (let i = 0; i < 3; i++) win(c, S, i + 2, w * .664, h * i / 3 + (i ? g : 0), w * .336, h / 3 - (i ? g : 0)); return; }
    [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([a, b], i) => { const x = a * (w / 2 + g), y = b * (h / 2 + g), W = w / 2 - g, H = h / 2 - g; if (S.wave != 'off' && i % 2) { R(c, '#000', x, y, W, H); if (S.wave == 'vector') vect(c, x + W / 2, y + H * .52, H * .41, '#9fb4c4', '#d5e2ea', [[-.12, -.18], [.05, -.12], [.4, .1], [.6, .3], [.2, .17], [-.1, .08]]); else { trace(c, x + W * .1, y + H * .1, W * .8, H * .8, 'rgba(200,225,235,.75)'); } } else win(c, S, i + 1, x, y, W, H); });
  }
  const draw = (c, w, h, S) => { c.save(); R(c, S.on && S.sw ? '#050607' : '#0b0c0e', 0, 0, w, h); if (S.on && S.sw) (S.q ? rmq : rmt)(c, w, h, S); c.restore(); };
  return { fresh, draw };
})();
