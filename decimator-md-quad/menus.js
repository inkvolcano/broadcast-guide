/* MD-QUAD version 3: hardware manual for firmware version 2.0 (2014). Printed page = p, PDF page = p + 1.
   SET['subset|dial'] = { n: name in the manual, o: choices in the order of the manual, d: default (yellow in the manual), c: how the four LEDs show choice i, p } . LEDs: 0 off, 1 green, 2 red, 3 orange. */
const MENU = (() => {
  const four = i => [0, i >> 4 & 3, i >> 2 & 3, i & 3], two = i => [i >> 3 & 1, i >> 2 & 1, i >> 1 & 1, i & 1], one = i => [i, 0, 0, 0], src = [1, 2, 3, 4].map(n => 'Video Source ' + n), pick = i => [1, 2, 3, 4].map(n => +(n == i));
  const fmt = ['SD 720x487i59.94', 'SD 720x576i50', ...['i60', 'i59.94', 'i50', 'psf30', 'psf29.97', 'psf25', 'psf24', 'psf23.98', 'p30', 'p29.97', 'p25', 'p24', 'p23.98'].map(x => 'HD 1920x1080' + x), ...['60', '59.94', '50', '30', '29.97', '25', '24', '23.98'].map(x => 'HD 1280x720p' + x), '3G 1920x1080p60', '3G 1920x1080p59.94', '3G 1920x1080p50'];
  const S = '% of Screen Size', lay = ['100' + S, `100${S} with Border`, '90' + S, `90${S} with Border`, `100${S} with Gap`, `100${S} with Border and Gap`, `90${S} with Gap`, `90${S} with Border and Gap`, ...Array(22).fill('Custom'), 'Top to Bottom', 'Left to Right'];
  const pat = 'SMPTE HD Bars|Bars 100/0/100/0|Bars 100/0/75/0|Bars 75/0/75/0|Bars 100% & Red|SMPTE EG 1 Bars|Path Equalizer & PLL|Square on 4:3 Mon.|Square on 16:9 Mon.|5 Step Y Staircase|5 Step UV Staircase|Y Sweep|UV Sweep|Y Multiburst|UV Multiburst|Y Ramp|UV Ramp|Pluge|Convergence|Tartan Bars|1 Field in 8 White|White 100%|White 75%|Black|Red|Yellow|Green|Blue|Magenta|Cyan|Y Static X ZP/L|Y Static X ZP/H|Y Static Y ZP|Y Moving Left X ZP|Y Moving Right X ZP|Y Moving Up Y ZP|Y Moving Down Y ZP|Y Moving Up XY ZP|Y Moving Down XY ZP|Y Static C ZP|Y Moving In C ZP|Y Moving Out C ZP|UV Static X ZP/L|UV Static X ZP/H|UV Static Y ZP|UV Moving Left X ZP|UV Moving Right X ZP|UV Moving Up Y ZP|UV Moving Down Y ZP|UV Moving Up XY ZP|UV Moving Down XY ZP|UV Static C ZP|UV Moving In C ZP|UV Moving Out C ZP'.split('|');
  const M = [[0, 0, 0, 0], [0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 1, 0, 1], [1, 0, 0, 1], [0, 0, 1, 0], [0, 1, 1, 0], [1, 0, 1, 0]];
  const PINS = [[['1', 'Q1_TALLY_EN', 'Tally on input 1'], ['2', 'Q2_TALLY_EN', 'Tally on input 2'], ['3', 'Q3_TALLY_EN', 'Tally on input 3'], ['4', 'RX+', 'RS422/RS485 receive, positive'], ['5', 'RX-', 'RS422/RS485 receive, negative'], ['6', 'Q4_TALLY_EN', 'Tally on input 4'], ['7', 'OS_TOGGLE', 'Steps the outputs between the quad split and inputs 1, 2, 3 and 4'], ['8', 'GROUND', 'Reference ground']],
    [['1', 'Q1_PT_EN', 'Input 1 to the outputs'], ['2', 'Q2_PT_EN', 'Input 2 to the outputs'], ['3', 'Q3_PT_EN', 'Input 3 to the outputs'], ['4', 'RX+', 'RS422/RS485 receive, positive'], ['5', 'RX-', 'RS422/RS485 receive, negative'], ['6', 'Q4_PT_EN', 'Input 4 to the outputs'], ['7', 'QS_EN', 'Quad split to the outputs'], ['8', 'GROUND', 'Reference ground']]];
  const SET = {
    '0|2': { n: 'HDMI Output Type', p: 1, d: 1, c: two, o: ['DVI RGB 4:4:4, No audio is passed', ...[2, 8].flatMap(a => ['RGB 4:4:4', 'YCbCr 4:4:4', 'YCbCr 4:2:2'].map(x => `HDMI ${x}, ${a} Audio channels passed`))], what: 'Chooses the kind of HDMI signal: colour format, and no, 2 or 8 channels of audio.' },
    '0|3': { n: 'Output Select', p: 1, d: 0, c: i => i ? pick(i) : [1, 1, 1, 1], o: ['Multi-View', ...src], what: 'Chooses what goes out on HDMI and SDI: the multiviewer or one source.' },
    '0|4': { n: 'Multi-View Audio Source', p: 2, d: 0, c: i => pick(i + 1), o: src, what: 'Chooses the source that the sound of the multiviewer comes from.' },
    '0|5': { n: 'Multi-View / Test-Pattern Mode Output Format', p: 2, d: 3, c: four, o: fmt, what: 'The video format of the multiviewer and of the test patterns. 26 formats.' },
    '0|6': { n: 'Multi-View Windows', p: 2, d: 3, c: i => two(i + 1), o: ['1', '2', '3', '4'], what: 'How many windows the multiviewer shows.' },
    '0|7': { n: 'Multi-View Layout', p: 3, d: 1, c: four, o: lay, what: 'How the windows are arranged. 10 of the 32 layouts are ready made.' },
    '0|8': { n: 'Select Input/s to Configure', p: 3, d: 0, c: pick, o: ['All inputs', ...src], what: 'Chooses which inputs you change with MENU at 9 and at A.' },
    '0|9': { n: 'UMD Enable for Selected Input/s', p: 3, d: 0, c: one, o: ['Off', 'On'], per: 1, what: 'Shows the name (UMD) in the picture, for the inputs that you chose with MENU at 8.' },
    '0|10': { n: 'Audio Meter Enable for Selected Input/s', p: 4, d: 0, c: i => M[i], per: 1, o: ['Off', '1 Pairs on Left', '2 Pairs on Left', '1 Pairs on Right', '1 Pairs on Left and Right', '2 Pairs on Left and 1 Pair on Right', '2 Pair on Right', '1 Pairs on Left and 2 Pair on Right', '2 Pairs on Left and 2 Pair on Right'], what: 'Shows audio meters in the picture, for the inputs that you chose with MENU at 8.' },
    '0|11': { n: 'Audio Bar Scale', p: 4, d: 0, c: two, o: ['AES/EBU', 'VU', 'Extended VU', 'BBC (IEC 2a)', 'EBU (IEC 2b)', 'DIN (IEC 2b)', 'NORDIC (IEC 2b)'], what: 'The scale of the audio meters.' },
    '0|12': { n: 'Audio Test Signals', p: 4, d: 0, c: two, o: ['Off', '1kHz on Group1, Pair 1 only', 'Pair 1 = 1kHz Tone, Pair 2 = 500Hz Tone, Pair 3 = 1kHz Broken Tone, Pair 4 = 500Hz Broken Tone', '1kHz Tone on Left for Pair 1, 2, 3 & 4, 1kHz Broken Tone on Right for Pair 1, 2, 3 & 4'], what: 'Sends out test tones.' },
    '0|13': { n: 'Test Pattern', p: 4, d: 0, c: four, o: pat, what: 'Chooses one of 54 test patterns. Switch it on with MENU at F. ZP means zone plate.' },
    '0|15': { n: 'Test Pattern Enable', p: 5, d: 0, c: one, o: ['Off', 'On'], what: 'Switches the test pattern on.' },
    '1|2': { n: 'Audio Meter Style', p: 6, d: 0, c: i => two([3, 1, 2][i]), o: ['Vertical Bar and Float', 'Vertical Bar', 'Vertical Float'], what: 'Shows a bar, a floating mark, or both.' },
    '1|3': { n: 'Audio Meter Reference Level', p: 6, d: 1, c: one, o: ['-20dBFS', '-18dBFS', '-15dBFS'], what: 'The reference level of the audio meters.' },
    '1|4': { n: 'On Screen Input Format Enable', p: 6, d: 1, c: one, o: ['Off', 'On for 5 seconds', 'Always on'], what: 'Shows the input format in the picture.' },
    '1|5': { n: 'Multi-View Output Reference', p: 6, d: 0, c: one, o: ['Free-run', 'Video Source 1'], what: 'Chooses what the multiviewer takes its timing from.' },
    '1|6': { n: 'GPI Configuration', p: 6, d: 0, c: one, o: ['Configuration 1', 'Configuration 2'], what: 'Chooses what the pins of the GPI socket do. The pin tables in the manual are called configuration 0 and 1.' },
    '1|7': { n: '3G Output Level', p: 6, d: 0, c: one, o: ['A', 'B'], what: 'Sends 3G-SDI as level A or level B.' }
  };
  const all = {
    0: { n: 'Input Status', p: 1, what: 'Each LED shows what comes in on its input. The button does nothing here.', o: ['Off: None', 'Green: SD', 'Red: HD', 'Orange: 3G'] },
    1: { n: 'Menu Subset', p: 1, d: 0, c: two, o: ['0', '1'], what: 'Chooses which of the two lists of settings the MENU dial opens.' },
    14: { n: 'Reset', p: 5, what: 'Pressing the button puts all settings back to their defaults.' }
  };
  return { SET, all, PINS, HEX: '0123456789ABCDEF', get: (m, r) => all[r] || SET[m + '|' + r] };
})();
