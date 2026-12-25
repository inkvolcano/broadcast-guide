/* TVLogic F-5A: every line of the on-screen menu, from Operation Manual V1.0.1 (printed page = PDF page). TV_L and the lines are explained in ../tvlogic-f-7hs/rows.js. */
const TV = {
  name: 'F-5A', keys: 3, W: 1920, H: 1080, manual: 'https://drive.google.com/file/d/1JjQ4E0iWHcQ6U8UAbhKVpOto9yuQ3nJH/view', inputs: ['SDI', 'HDMI'], pin: 26, pf: 26, phot: 8, ptal: 34, barnum: 1,
  tabs: [
    { id: 'picture', n: 'PICTURE', pages: [TV_L(11, 'bright', 'contrast', 'chroma', 'sharp', 'peak', 'lock', ['lut', { n: '3D LUT LOAD', v: 'DEFAULT', o: ['DEFAULT', 'IMPORT 1', 'IMPORT 2', 'IMPORT 3'] }], ['sync', { t: 'Reads the list of tables on the USB stick. Kinds: Cube, GV Lut, Quantel, Davinci and Assimilate Scratch, size 17 or 33.' }], 'imp1', 'imp2', 'imp3')] },
    { id: 'color', n: 'COLOR', pages: [[...TV_L(12, 'std', ['range', { v: 'LIMITED109', o: ['LIMITED109', 'FULL'] }], 'lum', 'black', 'gamut', 'temp', 'eotf', 'dimm'), ...TV_L(13, 'eetf', 'hsg', 'sg', 'cam', 'thru')], TV_L(14, 'tcp', 'g0', 'g1', 'g2', 'b0', 'b1', 'b2', ['copy', { v: '6500K_60P', o: ['6500K_60P'], t: TV_LIB.copy.t + ' The manual pictures only this choice.' }], 'space')] },
    { id: 'marker', n: 'MARKER', pages: [[...TV_L(15, 'men', 'mark', 'cross', 'safe', 'fit', 'mat', 'mcol', 'mth', 'h1', 'h2', 'v1', 'v2'), ...TV_L(16, 'grid', 'gty', ['gth', { v: '2' }], 'gout')]] },
    { id: 'video', n: 'VIDEO', pages: [TV_L(17, 'scan', 'asp', 'hv', 'blue', 'uw', 'uh', 'g3', ['flip', { p: 18 }], ['zoom', { p: [18, 29] }], ['zs', { p: 18 }]), TV_L(19, ['dsel', { p: [19, 32] }], ['dsc', { p: [19, 32] }], 'tc', ['foc', { p: [19, 31] }], 'fcol', 'flev', ['tal', { p: [20, 34] }], ['tlev', { p: [20, 34] }], ['tcol', { p: [20, 34] }], ['lowb', { p: 20 }])] },
    { id: 'wave', n: 'WAVEFORM', pages: [[...TV_L(21, 'wen', ['wty', { p: [21, 28] }], 'wint', 'wtr', 'wsz', ['wln', { p: [21, 29] }], ['wps', { p: [21, 29] }], ['lch', { p: [21, 30] }]), ...TV_L(22, ['lad', { p: [22, 30] }], ['rng', { p: [22, 31] }], 'ymax', 'ymin', 'cmax', 'cmin', 'ybl', 'cbl')]] },
    { id: 'audio', n: 'AUDIO', pages: [TV_L(24, 'vol', 'al', 'ar', 'alm', 'ald', 'alr', 'als', 'pdt')] },
    { id: 'system', n: 'SYSTEM', pages: [TV_L(25, 'def', 'blk', ['pat', { p: [25, 34] }], 'den', 'eco', 'fast', 'fan', ['upg', { p: [25, 35] }], ['ver', { s: 1 }], 'ser')] },
  ],
  func: [['SCAN', 'scan'], ['ASPECT', 'asp'], ['MARKER', 'mark'], ['H/V DELAY', 'hv'], ['BLUE ONLY', 'blue'], ['ZOOM', 'zoom'], ['FREEZE', '!frz'], ['DSLR SCALE', 'dsc'], ['AUDIO LVM', 'alm'], ['TIME CODE', 'tc'], ['FOCUS ASSIST', 'foc'], ['WAVEFORM', 'wty'], ['LUMA(Y`) ZONE', 'lch'], ['RANGE ERROR', 'rng'], ['H/V FLIP', 'flip'], ['MAX BRIGHTNESS', '!max'], ['CAMERA LUT', 'cam'], ['DISPLAY ENABLE', '!den'], ['INPUT SELECT', '!inp'], ['ARRI METADATA', '!arri'], ['GRID', 'gty']],
  parri: 35, nodir: 1,
};
