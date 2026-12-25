/* TVLogic LUM-096G, from Operation Manual V1.1 (printed page = PDF page). The menu itself is in g9.js. */
const TV = {
  name: 'LUM-096G', keys: 4, W: 1920, H: 1200, manual: 'https://drive.google.com/file/d/1kmErO36irlVwgUTDs58yT2x5rCMh1Fco/view', inputs: ['SDI A', 'SDI B', 'SDI 2SI', 'SDI QUAD', 'HDMI'], pin: 31, pf: [11, 32], ppw: 11, pmn: 13, ptal: 26, pmaxb: 11, barnum: 1, nodir: 1, cvol: ['aout'], cmax: ['max'],
  tmax: 'The colours are then those of the panel itself. This copy cannot show the real brightness.', tin: ['Press SDI for SDI A. Each next press goes to SDI B, SDI 2SI and SDI QUAD.', 'Press HDMI for the HDMI input.', 'Or hold MENU longer than 1 second, turn the knob to an input and press it.'],
  front: [{ id: 'sdi', n: 'SDI', src: [0, 1, 2, 3], p: [11, 31], what: 'Chooses SDI A, SDI B, SDI 2SI or SDI QUAD. Each press goes to the next one.', k: 'input source ingang quad link', spec: [['SDI 2SI', 'Four cables together, 2-sample interleave'], ['SDI QUAD', 'Four cables together, square division']] }, { id: 'hdmi', n: 'HDMI', src: [4], p: [11, 31], what: 'Chooses the HDMI input.', k: 'input source ingang' }, TV_BTN.marker(11), TV_BTN.wform(11), TV_BTN.scan([11, 32]), TV_BTN.blue(11), TV_BTN.aspect([11, 32]), TV_BTN.max(11)],
  tabs: TV_G9(0), func: TV_FUNC9,
};
