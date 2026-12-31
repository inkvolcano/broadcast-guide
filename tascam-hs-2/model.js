/* TASCAM HS-2: case and front from hs-body.js, the rear measured from the maker's straight photo of it (0.125 mm per px in the enlarged photo). */
function HS2(k) {
  HSBODY(k, { name: 'HS-2', face: '#9f9687', slots: ['SD', 'CF'], slot: 1, pic: 1, map: [1889, 468, .125], top: [[766, 194], [1885, 193], [3009, 193]], rear(q) {
    const { con, U, V, r, rbox, sw, rl, xl, k, rp, rb, put, T, R, CHR, HOLE } = q, WH = k.mat('#e8e9ea'), RD = k.mat('#c81f24'), OR = k.mat('#ff6a13'), x2 = 1900;
    r('ANALOG IN', 2.4, 364, 264); r('DIGITAL IN', 2.4, 1132, 264); r('ANALOG OUT', 2.4, 376, 517); r('DIGITAL OUT', 2.4, 1146, 518);
    for (const y of [0, 252]) { r('R', 2.4, 380, 312 + y); r('L', 2.4, 492, 312 + y); r('R', 2.4, 767, 257 + y); r('L', 2.4, 1005, 257 + y); sw(435, 343 + y); sw(1217, 343 + y); }
    con.rca('inrca', U(373), V(400), RD); con.rca('inrca', U(485), V(400), WH); con.rca('outrca', U(373), V(652), RD); con.rca('outrca', U(485), V(652), WH); con.rca('spin', U(1162), V(400), OR); con.rca('spout', U(1162), V(651), OR);
    xl('inxlr', 697, 350, 'f3'); xl('inxlr', 938, 350, 'f3'); xl('aesin', 1378, 352, 'f3'); xl('outxlr', 700, 604, 'm3'); xl('outxlr', 941, 604, 'm3'); xl('aesout', 1378, 604, 'm3');
    r('(UNBALANCED)', 2.3, 437, 729); r('(BALANCED)', 2.3, 820, 729); r(HSREAR.pins, 1.9, 983, 755); r('(S/PDIF)', 2.3, 1164, 729); r('(AES/EBU)', 2.3, 1380, 729); rbox('LINE', 377, 773, 19); rbox('LINE', 1152, 773, 19); rl(302, 483, 1482, 483); rl(1060, 250, 1060, 467); rl(1060, 497, 1060, 790); rl(1499, 250, 1499, 790); sw(689, 763); sw(1848, 415); sw(1886, 763);
    { const g = new T.Group; put(g, rb(36.4, 26.6, 1, .8, q.dark('#17181a', .8, { reflectivity: .06 }), .3), 0, 0, 0); for (const e of [-1, 1]) { put(g, q.cy(3.6, .6, CHR), e * 13.4, .5, 1); put(g, q.bx(4, .9, .1, HOLE), e * 13.4, .5, 1.6); put(g, q.bx(.9, 4, .1, HOLE), e * 13.4, .5, 1.6); } put(g, q.text('REMOTE', 2.5, { color: '#c9ced3', w: 600 }), -.5, 9.3, 1.06); rp('remote', g, U(1660), V(401), 5.2); }
    { const g = new T.Group; put(g, rb(99, 47, 1, .6, q.dark('#1d1e20', .9, { reflectivity: .05 }), .3), 0, 0, 0); for (const x of [-44, 44.5]) for (const y of [16.4, -3.6]) put(g, q.cross(2.6), x, y, 1); rp('option', g, U(2282), V(608), 7); }
    r('RS-232C', 2.5, x2 + 628, 261); con.dsub('rs232', U(x2 + 628), V(335), 9, 1); r('PARALLEL', 2.5, x2 + 1002, 261); con.dsub('parallel', U(x2 + 1003), V(335), 25, 1); rbox('CONTROL I/O', x2 + 1280, 261, 22); rl(x2 + 366, 407, x2 + 1297, 407); r('~ IN', 3, x2 + 1551, 268); HSREAR.inlet(q, x2 + 1480, 472);
    for (const y of [517, 652]) con.bnc(y < 600 ? 'wordin' : 'wordout', U(x2 + 897), V(y)); r('IN', 2.4, x2 + 953, 458); r('THRU/\nOUT', 2.3, x2 + 975, 590); for (const x of [825, 1135]) rl(x2 + x, 426, x2 + x, 787); sw(x2 + 825, 583); q.term(x2 + 1058, 667); rbox('WORD/VIDEO', x2 + 928, 771, 22);
    r('ETHERNET', 2.5, x2 + 1233, 575); q.lan(x2 + 1233, 504); q.etc('lan', x2 + 1233, 649); sw(x2 + 1189, 759); r('GROUND', 2.5, x2 + 1361, 770); HSREAR.earth(q, x2 + 1361, 727); q.gnd('ground', x2 + 1484, 737);
  } });
}
