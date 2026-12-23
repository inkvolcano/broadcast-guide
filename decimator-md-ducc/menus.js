/* MD-DUCC: settings sheet for firmware version 1.7 (2016). Printed page = PDF page = p.
   SET[number] = { n: name in the manual, o: choices in the order of the manual, d: default (yellow in the manual; null = the manual marks none), c: how LED 1 to 4 show choice i, p }. LEDs: 0 off, 1 green, 2 red, 3 orange. */
const MENU = (() => {
  /* 0 to 15 count in green, 16 and up in red: the way the manual codes menu numbers and long lists */
  const code = i => { const [n, c] = i < 16 ? [i, 1] : [i - 15, 2]; return [8, 4, 2, 1].map(b => n & b ? c : 0); }, one = i => [i, 0, 0, 0], OO = ['Off', 'On'];
  const fmt = ['SD 720x487i59.94', 'SD 720x576i50', ...['i60', 'i59.94', 'i50', 'psf30', 'psf29.97', 'psf25', 'psf24', 'psf23.98', 'p30', 'p29.97', 'p25', 'p24', 'p23.98'].map(x => 'HD 1920x1080' + x), ...['60', '59.94', '50', '30', '29.97', '25', '24', '23.98'].map(x => 'HD 1280x720p' + x), '3G 1920x1080p60', '3G 1920x1080p59.94', '3G 1920x1080p50'];
  const io = l => ['ANAMORPHIC', ...l.trim().split('\n').map(x => { const [a, b] = x.trim().split(' > '); return `IN=${a},OUT=${b}`; })];
  const sdhd = io(`16:9 with 14:9 PB > 16:9 with 14:9 ZM
    16:9 with 4:3 PB > 16:9 with 4:3 ZM
    14:9 FS > 16:9 with 14:9 PB
    14:9 FS > 16:9 with 14:9 ZM
    14:9 with 4:3 PB > 16:9 with 4:3 PB
    14:9 with 4:3 PB > 16:9 with 4:3 ZM
    4:3 FS > 16:9 with 4:3 PB
    4:3 FS > 16:9 with 4:3 ZM
    4:3 with 14:9 LB > 16:9 with 14:9 PB
    4:3 with 14:9 LB > 16:9 with 14:9 ZM`), hdsd = `16:9 FS > 14:9 with 16:9 LB
    16:9 FS > 4:3 with 16:9 LB
    16:9 FS > 14:9 with 16:9 CC
    16:9 FS > 4:3 with 16:9 CC
    16:9 with 14:9 PB > 4:3 with 14:9 LB
    16:9 with 14:9 PB > 4:3 with 14:9 CC
    16:9 with 14:9 PB > 16:9 with 14:9 ZM
    16:9 with 4:3 PB > 14:9 with 4:3 PB
    16:9 with 4:3 PB > 16:9 with 4:3 ZM
    16:9 with 4:3 PB > 14:9 with 4:3 ZM`, sdsd = io(hdsd + `
    14:9 FS > 16:9 with 14:9 PB
    14:9 FS > 4:3 with 14:9 LB
    14:9 FS > 4:3 with 14:9 CC
    14:9 FS > 16:9 with 14:9 ZM
    14:9 with 4:3 PB > 16:9 with 4:3 PB
    14:9 with 4:3 PB > 16:9 with 4:3 ZM
    14:9 with 4:3 PB > 14:9 with 4:3 ZM
    14:9 with 16:9 LB > 4:3 with 16:9 LB
    14:9 with 16:9 LB > 14:9 with 16:9 CC
    14:9 with 16:9 LB > 4:3 with 16:9 CC
    4:3 FS > 16:9 with 4:3 PB
    4:3 FS > 14:9 with 4:3 PB
    4:3 FS > 16:9 with 4:3 ZM
    4:3 FS > 14:9 with 4:3 ZM
    4:3 with 16:9 LB > 14:9 with 16:9 LB
    4:3 with 16:9 LB > 14:9 with 16:9 CC
    4:3 with 16:9 LB > 4:3 with 16:9 CC
    4:3 with 14:9 LB > 16:9 with 14:9 PB
    4:3 with 14:9 LB > 4:3 with 14:9 CC
    4:3 with 14:9 LB > 16:9 with 14:9 ZM`);
  const S = (n, p, d, c, o, what) => ({ n, p, d, c, o, what }), sw = (n, p, what) => S(n, p, null, one, OO, what), asp = (a, b) => `How the picture shape is changed when ${a} becomes ${b}. IN is the shape of the incoming picture, OUT that of the outgoing one.`;
  const SET = [
    { n: 'Input Status', p: 2, o: null, what: 'LED1 shows what comes in on the SDI input.' },
    S('HDMI Output Type', 2, 0, code, ['DVI RGB 4:4:4, No audio is passed', ...[2, 8].flatMap(a => ['RGB 4:4:4', 'YCbCr 4:4:4', 'YCbCr 4:2:2'].map(x => `HDMI ${x}, ${a} Audio channels passed`))], 'Chooses the kind of HDMI signal: colour format, and no, 2 or 8 channels of audio.'),
    S('Analogue Video Output', 2, null, one, ['CVBS, CVBS, CVBS', 'Y, Pb, Pr', 'G, B, R', 'CVBS, C, Y'], 'Chooses the signals on the three analogue video sockets, from the rear one to the front one. Composite (CVBS) works only with 487i and 576i; other formats go out as Y, Pb, Pr. 3G formats have no analogue video.'),
    S('Audio Output Type', 2, 0, one, ['Analogue', 'AES/EBU'], 'Chooses analogue or digital sound on the two audio sockets.'),
    S('Audio Output Group/Pair', 2, 0, code, [1, 2, 3, 4].flatMap(g => [1, 2].map(p => `Group ${g} Pair ${p}`)), 'Chooses which sound of the SDI signal goes to the audio sockets.'),
    S('3G-SDI Output Format', 3, 0, one, ['Level A', 'Level B'], 'Sends 3G-SDI as level A or level B.'),
    sw('Scaling Enable', 3, 'Switches the conversion to the format of menu 7 on or off.'),
    S('Scaled Output Format', 3, 3, code, fmt, 'The format that the converter makes. 26 formats.'),
    S('SD to SD Aspect', 4, 0, code, sdsd, asp('SD', 'SD')), S('SD to HD Aspect', 4, 0, code, sdhd, asp('SD', 'HD')), S('HD to SD Aspect', 5, 0, code, io(hdsd), asp('HD', 'SD')),
    S('HD to HD Aspect', 5, 0, code, sdhd.slice(0, 3), asp('HD', 'HD')),
    sw('Recognise 1080i as 1080psf', 5, 'Treats an incoming 1080i signal as 1080psf.'),
    sw('Horizontal Flip Enable', 5, 'Flips the picture horizontally.'), sw('Vertical Flip Enable', 5, 'Flips the picture vertically.'),
    S('On Screen Format Enable', 5, 1, one, ['Off', 'On for 5 seconds', 'Always on'], 'Shows the input format in the picture.'),
    sw('Safe Action Graticule Enable', 5, 'Shows the safe action lines in the picture.'), sw('Safe Title Graticule Enable', 5, 'Shows the safe title lines in the picture.'), sw('Centre Cross Enable', 5, 'Shows a cross in the middle of the picture.'),
    sw('Text Overlay Enable', 6, 'Shows a text of 16 characters in the picture.'),
    ...[1, 2, 3, 4].map(g => sw(`Audio Meter Group ${g} Enable`, 6, `Shows the audio meters of audio group ${g} in the picture.`)),
    S('Audio Meter Style', 6, 0, i => [0, 0, ...[[1, 1], [0, 1], [1, 0]][i % 3].map(x => x * (i < 3 ? 1 : 2))], ['Vertical', 'Horizontal'].flatMap(v => ['Bar and Float', 'Bar', 'Float'].map(x => v + ' ' + x)), 'Shows a bar, a floating mark, or both, standing or lying.'),
    S('Audio Meter Reference Level', 6, 1, one, ['-20dBFS', '-18dBFS', '-15dBFS'], 'The reference level of the audio meters.'),
    S('Audio Bar Scale', 6, 0, code, ['AES/EBU', 'VU', 'Extended VU', 'BBC (IEC 2a)', 'EBU (IEC 2b)', 'DIN (IEC 2b)', 'NORDIC (IEC 2b)'], 'The scale of the audio meters.'),
    sw('Pedestal Enable', 7, 'The manual gives only the name of this setting.'),
    S('Analogue Audio Reference Level', 7, 0, code, ['-10dBu', '-8 dBu', '-7.781513 dBU or -10dBV', '-5 dBu', '-2 dBu', '0 dBu', '+4 dBu', '+6 dBu'], 'The level of the analogue sound on the audio sockets.'),
    { n: 'Load Defaults', p: 7, o: null, what: 'Puts the settings back to their defaults. The manual does not say which button to press for it.' },
    sw('Auto Save', 7, 'Saves changes by itself.')
  ];
  const PINS = [['1', 'GREEN_TALLY_EN', 'Connect to ground for a green block tally'], ['2', 'RED_TALLY_EN', 'Connect to ground for a red block tally'], ['3', 'BLUE_TALLY_EN', 'Connect to ground for a blue block tally'], ['4', 'RX+', 'RS422/RS485 receive, positive'], ['5', 'RX-', 'RS422/RS485 receive, negative'], ['6', 'GREEN_BORDER_EN', 'Connect to ground for a green border'], ['7', 'RED_BORDER_EN', 'Connect to ground for a red border. With pin 6 also connected, the border is yellow'], ['8', 'GROUND', 'Reference ground']];
  return { SET, PINS, code, CN: ['Off', 'Green', 'Red', 'Orange'] };
})();
