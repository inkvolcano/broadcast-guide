/* Screen of the Marshall CV-RCP-100, for the 3D model and the practice screen. Two pages are pictured by Marshall: white balance (product photo, also in the quick start guide of 2017) and camera setup (quick start guide of 2017). Canvas units: 1070 x 740. */
const RCP100 = (() => {
  const Y = '#e6f01e', L = '#2f6fae', D = '#05070f', INK = '#f3f6f8', DK = '#15181c';
  const NAV = [['1', 64, 54, 170, 86], ['2', 276, 54, 168, 86], ['3', 476, 54, 170, 86], ['4', 680, 54, 172, 86], ['next', 896, 50, 132, 74], ['wb', 910, 136, 138, 86], ['adj', 910, 234, 138, 84], ['exp', 910, 330, 138, 84], ['zf', 910, 426, 138, 82], ['adv', 910, 518, 138, 84], ['fav', 910, 612, 138, 86]];
  const PG = {
    wb: [['help', 48, 622, 68, 72], ['manual', 126, 180, 280, 130], ['auto', 516, 180, 280, 130], ['sat', 128, 340, 280, 190], ['hue', 516, 340, 280, 190], ['red', 128, 560, 280, 114], ['blue', 516, 560, 280, 114]],
    setup: [['help', 39, 618, 64, 66], ['model', 77, 160, 363, 114], ['format', 481, 160, 370, 114], ['save', 53, 324, 214, 86], ['load', 654, 324, 220, 86], ['label', 53, 460, 257, 150], ['apply', 350, 523, 219, 87], ['id', 612, 460, 265, 150]]
  };
  const paint = (c, S = {}) => {
    const page = S.page == 'setup' ? 'setup' : 'wb', cam = S.cam || '1';
    c.fillStyle = D; c.fillRect(0, 0, 1070, 740); c.textAlign = 'center'; c.textBaseline = 'middle';
    const tx = (t, x, y, h, col = INK, w = 700) => { c.fillStyle = col; c.font = `${w} ${h}px "Barlow","Noto Sans",Arial,sans-serif`; c.fillText(t, x, y + h * .06); };
    const box = (x, y, w, h, on) => { if (on) { c.fillStyle = Y; c.fillRect(x, y, w, h); } else { c.strokeStyle = L; c.lineWidth = 4; c.strokeRect(x, y, w, h); } };
    for (const [id, x, y, w, h] of NAV) {
      const on = id == cam || (id == 'wb' && page == 'wb'); box(x, y, w, h, on);
      if (id == 'next') { c.fillStyle = INK; c.beginPath(); for (const [a, b] of [[-22, -6], [4, -6], [4, -17], [24, 0], [4, 17], [4, 6], [-22, 6]]) c.lineTo(x + w / 2 + a, y + h / 2 + b); c.fill(); }
      else tx({ wb: 'WB', adj: 'Adj', exp: 'Exp', zf: 'Z/F', adv: 'Adv', fav: 'Fav' }[id] || id, x + w / 2, y + h / 2, +id ? 56 : 44, on ? DK : INK);
    }
    const [, hx, hy, hw, hh] = PG[page][0]; box(hx, hy, hw, hh, S.help); tx('?', hx + hw / 2, hy + hh / 2, 46, S.help ? DK : INK);
    if (page == 'wb') {
      box(126, 180, 280, 130, 1); tx('Manual', 266, 245, 42, DK, 600); box(516, 180, 280, 130); tx('Auto', 656, 245, 44);
      for (const [x, v, n] of [[128, '7', 'SAT'], [516, '0', 'Hue']]) { box(x, 340, 280, 68); box(x, 408, 280, 122); tx(v, x + 140, 374, 40); tx(n, x + 140, 468, 46); }
      for (const [x, n, v, col] of [[128, 'Red', '125', '#f0562c'], [516, 'Blue', '122', '#2a22e8']]) { tx(n, x + 140, 578, 42); c.fillStyle = Y; c.fillRect(x, 602, 280, 72); c.fillStyle = col; c.fillRect(x, 602, 280, 15); tx(v, x + 140, 647, 38, DK, 600); }
    } else {
      tx('CAMERA MODEL', 258, 185, 34, INK, 600); tx('OUTPUT FORMAT', 666, 185, 34, INK, 600); box(77, 211, 363, 63); tx('Marshall CV502', 258, 243, 38); box(481, 211, 370, 63); tx('1080i - 59.94 FPS', 666, 243, 34);
      c.fillStyle = '#2f49c8'; c.fillRect(53, 299, 821, 12); c.fillRect(53, 427, 821, 12);
      box(53, 324, 214, 86); tx('Save', 160, 367, 42); tx('USER MEMORIES', 460, 368, 36, INK, 600); box(654, 324, 220, 86); tx('Load', 764, 367, 42);
      for (const [x, w] of [[53, 257], [612, 265]]) { box(x, 460, w, 62); tx('1', x + w / 2, 493, 42); c.fillStyle = Y; c.fillRect(x, 522, w, 88); }
      tx('RCP', 181, 545, 34, DK, 600); tx('Label', 181, 585, 34, DK, 600); tx('Camera ID', 744, 566, 42, DK, 600); box(350, 523, 219, 87); tx('Apply', 459, 567, 46);
    }
    if (S.hot) { const b = [...PG[page], ...NAV].find(q => q[0] == S.hot); if (b) { c.strokeStyle = '#ff5a4f'; c.lineWidth = 9; c.strokeRect(b[1] - 7, b[2] - 7, b[3] + 14, b[4] + 14); } }
  };
  return { NAV, PG, paint };
})();
