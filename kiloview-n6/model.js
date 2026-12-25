/* Kiloview N6 and N5. Case 100 x 95 x 23 mm; places measured in the maker's front and back pictures and the drawings on pages 6 and 7 of the manual. */
const KVN6 = (k, m) => KVbox100(k, { D: 95, H: 23, scr: 1, io: m == 'n5' ? 'sdi' : 'hdmi', back: m, name: m.toUpperCase(), draw: (c, w, h, S) => K6draw(c, w, h, S && S.L) });
