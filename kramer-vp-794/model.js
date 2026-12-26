/* Kramer VP-794 */
function VP794(k) {
  RACK79(k, { fx: 909, fy: 549, rx: 905, ry: 823, feet: 1, model: 'VP-794', name: 'Scaler-Switcher', nx: 178, sb: 324, inputs: [[458, 'SDI', '3G-SDI'], [525, 's-VIDEO', 'S-Video'], [592, 'CV1', 'CVBS 1'], [660, 'CV2', 'CVBS 2'], [727, 'VGA', 'VGA'], [794, 'RGB/YPbPr', 'Component'], [861, 'HDMI', 'HDMI'], [928, 'DVI', 'DVI']],
    front({ T, K, P, ft, pf, key, ky, M, k }) {
      key('back', '#19191b', 'key:back', 1129, ky); key('menu', '#b9b1ac', 'key:menu', 1195, ky); ft('BACK', 2.6, 1128, 542, M); ft('MENU', 2.6, 1195, 542, M);
      { const g = new T.Group; P.put(g, P.fr(64.5, 21.8, 1.2, .8, 1.4, P.dark('#111114', .5)), 0, 0, 0); P.put(g, P.bx(61.8, 19, .3, P.dark('#071d36', .25, { reflectivity: .5 })), 0, 0, 0); P.put(g, P.flat(P.bx(56, 14.5, .05, P.dark('#07294a', .3))), 0, 0, .33); pf(g, 1381, 550); k.part('lcd', g, { zoom: 5 }); }
      { const g = new T.Group; P.put(g, P.cy(13, 2.5, P.dark('#17171a', .6), { top: 12.6 }), 0, 0, 0); P.put(g, P.cy(12, 11, P.dark('#1d1d20', .5, { reflectivity: .3 }), { top: 11.4 }), 0, 0, 2); P.put(g, P.cy(11, .8, P.dark('#5e5e5e', .6, { reflectivity: .3 }), { top: 10.6 }), 0, 0, 13); pf(g, 1608, 556); k.part('jog', g, { zoom: 5, press: 'key:down' }); }
    },
    rear({ T, K, P, rt, box, pt, dvi, vga, scr, y, put, cy, rg }) {
      const bnc = () => P.bnc(11), v = () => { const g = vga(); K.posts(g, 12.5, 'nut'); return g; };
      box(145, y + 69, 214, y + 165, '3G-SDI', 180); rt('IN', 2.6, 180, y + 82); pt('sdiin', bnc(), 180, y + 127);
      box(217, y + 25, 298, y + 162, 'S-VIDEO IN', 258, 1); rt('CV2 IN', 2.6, 256, y + 31); pt('cv2', K.rca('#e0c21c', 4.4), 249, y + 65); { const g = new T.Group; put(g, cy(6.9, 1.2, P.dark('#161618', .5)), 0, 0, 0); put(g, rg(5.9, 4.6, .8, P.dark('#2b2b2e', .5)), 0, 0, 1.2); put(g, cy(4.6, .1, P.HOLE), 0, 0, 1.2); for (const [a, b] of [[-1.7, 1.2], [1.7, 1.2], [-1.2, -1.6], [1.2, -1.6]]) put(g, cy(.5, .3, P.GOLD || P.NI), a, b, 1.3); pt('svid', g, 251, y + 120); } scr(281, y + 96);
      box(302, y + 25, 383, y + 162, 'CV1 IN', 343, 1); rt('GENLOCK IN', 2.6, 409, y + 36); pt('genlock', bnc(), 345, y + 50); pt('cv1', bnc(), 345, y + 120); scr(318, y + 83);
      box(386, y + 69, 443, y + 162, 'SPDIF', 414); rt('OUT', 2.6, 414, y + 82); pt('spdif', K.rca('#141416', 4.2), 414, y + 124);
      box(456, y + 69, 531, y + 162, 'HDMI IN', 493); scr(493, y + 95); pt('hdmi', P.hdmi(), 494, y + 137);
      box(544, y + 25, 711, y + 96, 'VGA IN', 627); pt('vga', v(), 625, y + 65); box(544, y + 109, 711, y + 162, 'DVI-D IN', 627, 1); pt('dviin', dvi(), 627, y + 130);
      box(714, y + 25, 862, y + 162, 'RGB/YPbPr IN', 790, 1); rt('S', 2.6, 726, y + 33); rt('R/Pr', 2.6, 852, y + 33); rt('G/Y', 2.6, 727, y + 87); rt('B/Pb', 2.6, 852, y + 87); [[753, 52], [828, 52], [753, 120], [828, 120]].forEach(([x, d]) => pt('comp', bnc(), x, y + d)); scr(790, y + 34);
      box(870, y + 25, 1038, y + 96, 'VGA OUT', 953); pt('vgaout', v(), 952, y + 65); box(870, y + 109, 1038, y + 162, 'DVI-D (HDMI) OUT', 952, 1); pt('dviout', dvi(), 952, y + 130);
      box(1045, y + 69, 1113, y + 165, '3G-SDI', 1079); rt('OUT', 2.6, 1079, y + 82); pt('sdiout', bnc(), 1080, y + 123);
    } });
}
