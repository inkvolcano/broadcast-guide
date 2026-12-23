/* DMON-6S menus: hardware manual for firmware version 1.3, printed pages 2 to 13. The settings are in ../decimator-shared/dmon-menus.js */
const MENU = DmonMenu({
  n: 6, outs: 2, steps: '1 to 4, and 5 and 6',
  st: [['1:3GB 1080p59.94', '2:HD 720p50', '3:SD 480i59.94', '4:HD 1080i59.94'], ['5:3GA 1080p60', '6:3GB 1080p60']],
  pg: { s: '2', c: '2 3 3 3 3 4 4 4 4 4 5 5 5 5', r: '5', k: '6 6 6 6 7 7 7 8 8 8 9', n: '9', m: '9 9 10 10 10 10 10 10 10 11 11 11', g: '11 11 11 11 11 11 11 11 12 12', p: '2', u: '12 12 12 12 12 12 13' },
  pins: [dmonPins({ 3: dmonW(1, 5, 'Tally Green'), 6: dmonW(1, 5, 'Tally Red'), 9: dmonW(1, 5, 'Tally Blue'), 12: dmonW(1, 3, 'Tally Yellow'), 14: ['Window 5 Tally Red'], 15: [...dmonW(1, 5, 'Select'), 'Multi-View Select'], 22: dmonW(2, 6, 'Tally Green'), 25: dmonW(2, 6, 'Tally Red'), 28: dmonW(2, 6, 'Tally Blue'), 31: dmonW(2, 6, 'Tally Yellow'), 34: [...dmonW(2, 6, 'Select'), 'Output Select Toggle'] })]
});
