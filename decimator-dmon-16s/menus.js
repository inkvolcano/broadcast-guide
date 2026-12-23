/* DMON-16S menus: hardware manual for firmware version 1.3, printed pages 2 to 15. The settings are in ../decimator-shared/dmon-menus.js */
const MENU = DmonMenu({
  n: 16, outs: 1, steps: '1 to 4, 5 to 8, 9 to 12 and 13 to 16',
  st: [['1:3GA 1080p59.94', '2:HD 720p50', '3:SD 480i59.94', '4:HD 1080i59.94'], ['5:3GA 1080p60', '6:3GB 1080p50', '7:3GA 1080p60', '8:3GB 1080p59.94'], [' 9:HD 1080p24', '10:HD 720p50', '11:SD 480i59.94', '12:HD 1080i59.94'], ['13:SD 576i50', '14:HD 720p24', '15:SD 480i59.94', '163GB 1080p59.94']],
  pg: { s: '2', c: '3 3 3 4 4 4 4 5 5 5 5 5 6 6', r: '6', k: '7 7 7 7 8 8 8 9 9 9 10', n: '10', m: '10 10 11 11 11 11 11 11 11 12 12 12', g: '12 12 12 12 12 12 12 12 13 13', p: '13', u: '14 14 14 14 15 15 15' },
  gpi: 'Chooses what the 37 pins of the GPI socket do. 00: a red and a green tally for every window. 01: the same, but pin 37 steps through the outputs. 02: green tallies for windows 1 to 14, and pins that choose a window or the multiviewer.',
  pins: [dmonPins({ 3: dmonW(1, 15, 'Tally Green'), 11: dmonW(1, 15, 'Tally Red'), 22: dmonW(2, 16, 'Tally Green'), 30: dmonW(2, 16, 'Tally Red') }),
    dmonPins({ 3: dmonW(1, 15, 'Tally Green'), 11: dmonW(1, 15, 'Tally Red'), 22: dmonW(2, 16, 'Tally Green'), 30: [...dmonW(2, 14, 'Tally Red'), 'Output Select Toggle'] }),
    dmonPins({ 3: dmonW(1, 13, 'Tally Green'), 10: [...dmonW(1, 15, 'Select'), 'Multi-View Select'], 22: dmonW(2, 14, 'Tally Green'), 29: [...dmonW(2, 16, 'Select'), 'Output Select Toggle'] })]
});
