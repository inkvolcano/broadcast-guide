/* Control panel of the 3Play 820 and 425: places in mm from the middle of the plate and from its front edge, measured in the picture on page 91 of the manual (0.4125 mm for each dot). The size of the panel is not published: it follows from the buttons, which stand 16.5 and 19 mm apart as on the later 3Play panel. */
const O3 = (() => { const X = x => (x - 307) * .4125, Y = y => (678 - y) * .4125, B = 1.15, b = (id, x, y, c, t, w = 1) => [id, X(x), Y(y), c, t, w, w]; return { q: 15.6, H: 12, x0: -123.75, w: 247.5, d: 277.6, b: [
  b('shift', 411, 105, 'p', 'SHIFT'), b('ctrl', 451, 105, 'p', 'CTRL'), b('rec', 524, 105, 'R', 'REC'),
  b('esc', 242, 199, 'p', 'ESC', B), b('remove', 288, 199, 'p', 'REMOVE', B), b('src', 432, 201, 'p', 'CLIP|LIST', B), b('src', 478, 201, 'p', 'PLAY|LIST', B), b('src', 524, 201, 'p', 'LIVE', B),
  b('ch', 90, 245, 'p', 'A', B), b('ch', 137, 245, 'p', 'B', B), b('ch', 183, 245, 'p', 'A+B', B), b('edit', 243, 245, 'p', 'EDIT', B), b('add', 288, 245, 'p', 'ADD TO|PLAYLIST', B),
  ...[386, 431, 478, 524].map((x, i) => b('page', x, 245, 'p', 'P' + (i + 1), B)),
  b('prev', 386, 316, 'n', '@prev', B), b('stop', 431, 316, 'n', '@stop', B), b('play', 478, 316, 'n', '@play', B), b('next', 524, 316, 'n', '@next', B), b('fast', 524, 362, 'p', 'FAST|JOG', B),
  ...[[25, 490], [33, 452], [50, 413], [75, 374], [100, 335]].map(([v, y]) => b('speed', 103, y, 'p', v + '%')),
  b('alt', 103, 571, 'p', 'ALT'), b('in', 243, 571, 'b', 'IN', B), b('out', 288, 571, 'b', 'OUT', B)],
  lines: [], bg: '#1b1c1f', txt: [['PLAY SPEED', X(96), Y(297), 4.4, '#e9ecee']], box: [X(77), Y(524), X(315), Y(297)],
  tb: { id: 'tbar', x: X(212), y0: Y(470), y1: Y(352), len: 54, r: 7.4, h: 34, rings: [], black: [-2.8, 2.8], c: '#888888' }, jog: { id: 'jog', x: X(455), y: Y(490), r: 28.5, h: 17, dimple: [-17, -6.2, 6.2] } }; })();
