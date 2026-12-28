/* Draws the settings plate on the underside of the Model 210, 220 and 230 on a canvas. Our own drawing: the words, the switch numbers and the places follow the plate in Appendix A of the user guides. Gives a data URI. */
function STPlateDraw(W, H, f) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), FF = 'Helvetica,Arial,"Liberation Sans",sans-serif', K = '#0c0d0e';
  c.beginPath(); { const r = 56; c.moveTo(r, 1); c.arcTo(W - 1, 1, W - 1, H - 1, r); c.arcTo(W - 1, H - 1, 1, H - 1, r); c.arcTo(1, H - 1, 1, 1, r); c.arcTo(1, 1, W - 1, 1, r); c.closePath(); } c.fillStyle = '#fff'; c.fill(); c.strokeStyle = K; c.lineWidth = 2; c.stroke(); c.fillStyle = K; c.textBaseline = 'middle';
  const D = {
    /* text round height y. a: l, r or c. w: width in pixels to fill */
    t(s, x, y, h = 22, a = 'l', o = {}) { c.font = `${o.b ? 700 : 400} ${h}px ${o.f || FF}`; c.textAlign = 'left'; const m = c.measureText(s).width, w = o.w || m * (o.k || 1), x0 = a == 'l' ? x : a == 'r' ? x - w : x - w / 2; c.save(); c.translate(x0, y); c.scale(w / m, 1); c.fillText(s, 0, 1); c.restore(); },
    line(...p) { c.lineWidth = 1.6; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(...q) : c.moveTo(...q)); c.stroke(); },
    arrow(x, y, up, s = 1) { const d = up ? -1 : 1; c.beginPath(); c.moveTo(x, y + 10 * d * s); c.lineTo(x - 7.5 * s, y - 3 * d * s); c.lineTo(x + 7.5 * s, y - 3 * d * s); c.fill(); c.fillRect(x - 1.5 * s, y - 10 * s, 3 * s, 20 * s); },
    /* row of small switches; first and pitch place the columns */
    sw(x, y, w, h, n, first, pitch) { c.lineWidth = 2; c.strokeRect(x, y, w, h); D.t('O', x + 7, y + 11, 10, 'c'); D.t('N', x + 7, y + 21, 10, 'c'); D.arrow(x + 7, y + h - 15, 1, .6); const col = i => first + pitch * (i - 1); for (let i = 1; i <= n; i++) { D.t('' + i, col(i), y + 12, 14, 'c', i > 9 ? { w: 12.5 } : {}); c.fillRect(col(i) - 5, y + h - 21, 10, 11); } return { x, y, w, h, col }; },
    /* label with a line to one or more switches. side l: words end at x, side r: words start at x */
    lead(S, cols, s, x, y, side, up) { const e = side == 'l' ? x + 10 : x - 9, far = S.col(side == 'l' ? Math.max(...cols) : Math.min(...cols)), y1 = up ? S.y - 7 : S.y + S.h + 8; if (s) D.t(s, x, y, 22, side == 'l' ? 'r' : 'l'); D.line([e, y], [far, y]); for (const i of cols) D.line([S.col(i), y], [S.col(i), y1]); },
    /* a setting with its choices: 'ud' = first switch up, second down */
    block(x, y, title, rows, tx, h = 23) { D.t(title, x, y, h, 'l', { b: 1, k: 1.02 }); for (const [a, s, yy] of rows) { [...a].forEach((q, i) => D.arrow(x + 9 + i * 26, yy, q == 'u')); D.t(s, tx, yy, 22, 'l', { k: 1.07 }); } },
    trim(x, y) { for (const r of [21, 16.5]) { c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); } c.lineWidth = 1.6; c.beginPath(); const a = 2.6, b = 10; [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]].forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](x + p[0], y + p[1])); c.closePath(); c.stroke(); },
    /* bracket under a pair of trimmers */
    under(x0, x1, y) { D.line([x0, y - 8], [x0, y], [x1, y], [x1, y - 8]); D.line([(x0 + x1) / 2, y], [(x0 + x1) / 2, y + 8]); },
    gain(S, x, ys, bx, tx) { ['60 dB', '50 dB', '40 dB', '30 dB', '20 dB'].forEach((s, i) => D.lead(S, [5 - i], s, x, ys[i], 'l', 1)); const a = ys[0] - 10, b = ys[4] + 10, m = (a + b) / 2; D.line([bx + 8, a], [bx, a], [bx, b], [bx + 8, b]); D.line([bx - 8, m], [bx, m]); D.t('Mic Preamp Gain', tx, m - 13, 22, 'r'); D.t('(select one only)', tx, m + 12, 22, 'r'); },
    dot(x, y) { c.beginPath(); c.arc(x, y, 10.5, 0, 7); c.fill(); },
    head(m, x, y) { D.t(`Model ${m} Configuration Settings`, x, y, 33, 'c', { b: 1, w: m == 210 ? 553 : 521 }); D.t('For full documentation go to www.studio-tech.com', x, y + (m == 210 ? 38 : 36), 26, 'c', { b: 1, w: m == 210 ? 687 : 649 }); },
    /* maker's name in plain letters */
    name(x, y, w) { const S = '"Times New Roman","Liberation Serif",serif'; D.t('STUDIO', x + w * .495, y, 36, 'c', { b: 1, f: S, w: w * .47 }); D.t('TECHNOLOGIES', x, y + 27, 36, 'l', { b: 1, f: S, w }); for (const q of [[0, .25], [.75, 1]]) D.line([x + q[0] * w, y + 12], [x + q[1] * w, y + 12]); D.line([x, y + 42], [x + w, y + 42]); D.t('www.studio-tech.com', x, y + 68, 27, 'l', { w }); }
  };
  f(D); return cv.toDataURL('image/png');
}
