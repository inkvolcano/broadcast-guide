/* DMON-12S menus: hardware manual for firmware version 1.3, printed pages 2 to 14. The settings are in ../decimator-shared/dmon-menus.js */
const MENU = DmonMenu({
  n: 12, outs: 2, steps: '1 to 4, 5 to 8 and 9 to 12',
  st: [['1:3GA 1080p59.94', '2:HD 720p50', '3:SD 480i59.94', '4:HD 1080i59.94'], ['5:3GA 1080p60', '6:3GB 1080p50', '7:3GA 1080p60', '8:3GB 1080p59.94'], [' 9:HD 1080p24', '10:HD 720p50', '11:SD 480i59.94', '12:HD 1080i59.94']],
  pg: { s: '2', c: '2 3 3 3 4 4 4 4 4 5 5 5 5 5', r: '6', k: '6 6 7 7 7 7 8 8 8 9 9', n: '9', m: '10 10 10 10 10 10 10 11 11 11 11 11', g: '11 11 11 11 12 12 12 12 12 12', p: '12', u: '13 13 13 13 14 14 14' },
  b2s: ['5 seconds', '15 seconds', '30 seconds', '1 minute', '5 minutes', '30 minutes', 'Never'],
  gpi: 'Chooses what the 37 pins of the GPI socket do. 00: a green and a red tally for every window, and pins for the outputs. 01: a green tally for every window, and pins that choose a window or the multiviewer.',
  pins: [dmonPins({ 3: dmonW(1, 11, 'Tally Green'), 9: dmonW(1, 11, 'Tally Red'), 15: [...dmonW(1, 5, 'Tally Green'), 'Multi-View Select'], 22: dmonW(2, 12, 'Tally Green'), 28: dmonW(2, 12, 'Tally Red'), 34: [...dmonW(2, 6, 'Tally Green'), 'Output Select Toggle'] }),
    dmonPins({ 3: dmonW(1, 11, 'Tally Green'), 9: ['Not Used', 'Not Used', 'Not Used', ...dmonW(1, 11, 'Select'), 'Multi-View Select'], 22: dmonW(2, 12, 'Tally Green'), 28: ['Not Used', 'Not Used', 'Not Used', ...dmonW(2, 12, 'Select'), 'Output Select Toggle'] })]
});
