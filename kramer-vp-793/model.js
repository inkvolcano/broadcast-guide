/* Kramer VP-793 */
function VP793(k) {
  RACK79(k, { fx: 910, fy: 88, rx: 902, ry: 363, model: 'VP-793', name: 'Warp-Blend', nx: 160, sb: 326, inputs: [[794, 'VGA', 'VGA'], [861, 'HDMI', 'HDMI'], [928, 'DVI', 'DVI']],
    front({ K, P, ft, pf, key, ky, M }) {
      key('up', '#19191b', 'key:up', 1128, 62); key('down', '#19191b', 'key:down', 1128, ky); key('menu', '#19191b', 'key:menu', 1195, ky); ft('MENU', 2.6, 1193, 80, M);
      for (const [y, d] of [[64, 1], [116, -1]]) { pf(P.flat(P.rb(8.2, 8.2, .06, 1.2, K.GI, .01)), 1089, y); const t = P.flat(P.pl(d > 0 ? [[-2.7, -2.3], [2.7, -2.3], [0, 2.6]] : [[-2.7, 2.3], [0, -2.6], [2.7, 2.3]], .06, P.dark('#1f1f25', .9))); P.put(pf(new k.T.Group(), 1089, y), t, 0, 0, .1); }
    },
    rear({ K, P, rt, box, pt, dvi, vga, scr, y }) {
      box(382, y + 67, 437, y + 165, 'SPDIF', 409); rt('OUT', 2.6, 409, y + 82); pt('spdif', K.rca('#141416', 4.2), 409, y + 125);
      box(450, y + 67, 527, y + 165, 'HDMI IN', 488); scr(489, y + 98); pt('hdmi', P.hdmi(), 490, y + 138);
      box(539, y + 25, 706, y + 95, 'VGA IN', 620); { const g = vga(); K.posts(g, 12.5, 'nut'); pt('vga', g, 622, y + 66); } box(539, y + 108, 706, y + 165, 'DVI-D IN', 624, 1); pt('dviin', dvi(), 623, y + 133);
      box(866, y + 108, 1034, y + 165, 'DVI-D (HDMI) OUT', 948, 1); pt('dviout', dvi(), 951, y + 132);
    } });
}
