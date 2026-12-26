/* 3Play 440 control panel, the same as that of the 4800, the same as that of the 3P1 but for the text GOTO: places in mm from the middle of the panel and from the front edge of the black plate, measured in the product photos (corrected for the perspective). */
const B3 = 1.15, R3 = { q: 15.6, H: 14.7, x0: -153, w: 306, d: 268, b: [
  ['ch', -120, 173, 'p', 'A'], ['ch', -103.5, 173, 'p', 'B'], ['link', -87, 173, 'p', 'LINK'], ['take', -57, 173, 'o', 'TAKE'], ['auto', -40.5, 173, 'o', 'AUTO'],
  ['src', -2, 173, 'p', 'CLIPS|LIST', B3, B3], ['src', 17, 173, 'p', 'PLAY|LIST', B3, B3], ['src', 36, 173, 'p', 'LIVE', B3, B3], ['rec', 120.5, 210, 'r', 'REC'],
  ['cut', 71, 173, 'p', 'CUT|COPY'], ['paste', 87.5, 173, 'p', 'PASTE'], ['grab', 104, 173, 'p', 'GRAB|PUBLISH'], ['add', 120.5, 173, 'p', 'ADD TO|PLAYLIST'],
  ['prev', -10.7, 133, 'o', '@prev', B3, B3], ['stop', 8.3, 133, 's', '@stop', B3, B3], ['play', 27.4, 133, 'o', '@play', B3, B3], ['next', 46.4, 133, 'o', '@next', B3, B3], ['fast', 46.4, 114, 'p', 'FAST|JOG', B3, B3],
  ['tag', 83.5, 144.3, 't', 'TAG', B3, B3], ['goto', 102.5, 144.3, 'o', 'GOTO', B3, B3], ['search', 121.5, 144.3, 'o', 'SEARCH', B3, B3],
  ...[[0, 83.5, 68.5], [1, 83.5, 87.5], [2, 102.5, 87.5], [3, 121.5, 87.5], [4, 83.5, 106.3], [5, 102.5, 106.3], [6, 121.5, 106.3], [7, 83.5, 125.3], [8, 102.5, 125.3], [9, 121.5, 125.3]].map(([n, x, y]) => ['num', x, y, 'p', '' + n, B3, B3]),
  ['esc', 102.5, 68.5, 'p', 'ESC', B3, B3], ['enter', 121.5, 68.5, 'o', 'ENTER', B3, B3],
  ['tab', 86, 39.8, 'p', '<TAB'], ['tab', 119.4, 39.8, 'p', 'TAB>'], ['arrow', 86, 23.3, 'p', '@left'], ['arrow', 102.7, 39.8, 'p', '@up'], ['arrow', 102.7, 23.3, 'p', '@down'], ['arrow', 119.4, 23.3, 'p', '@right'],
  ['pm', -108, 65.3, 'p', '+/-'], ['shift', -121.4, 25, 'p', 'SHIFT'], ['angle', -105, 25, 'p', 'ANGLE'], ['book', -83.5, 25, 'b', 'BOOK|MARK'], ['in', -59.7, 25, 'b', 'SET|IN', B3, B3], ['out', -40.5, 25, 'b', 'SET|OUT', B3, B3]],
  lines: ['CUT|COPY', 'GRAB|PUBLISH', 'SET|IN', 'SET|OUT'], zones: [[-135, 55, 104, 114], [-26, 15, 87, 155]], line: [-135, 158.6, 104], txt: [['PLAY SPEED', -133, 163.5, 4.4, '#4f6b78']],
  tb: { id: 'tbar', x: -62, y0: 70, y1: 132, len: 52, r: 7.6, h: 34, rings: [[-8.2, -3.2], [3.2, 8.2]], black: [-3.2, 3.2], c: '#12a8e0' }, jog: { id: 'jog', x: 17.5, y: 66, r: 28.8, h: 17.5, dimple: [-9.5, -10.5, 6.6] } };
