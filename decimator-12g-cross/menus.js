/* 12G-CROSS menus: operating manual version 1.0, printed pages 3 to 11. d = index of the default (yellow in the manual), sub:1 = own sub-menu moved with < and >, lcd = short forms that the manual gives.
   Used by ../decimator-shared/sim.js and device.js. */
const MENU = (() => {
  const yn = ['Yes', 'No'], ny = ['No', 'Yes'], time = ['5 seconds', '15 seconds', '30 seconds', '1 minute', '5 minutes', '10 minutes', '30 minutes', 'Never'];
  const col = ['Black', 'Blue', 'Green', 'Cyan', 'Red', 'Magenta', 'Yellow', 'White'], src = ['SDI IN', 'HDMI IN', 'Scaler'], sd = ['4:3', '14:9', '16:9'];
  const slow = ['30', '29.97', '25', '24', '23.98'], fast = ['60', '59.94', '50'], f = (n, r) => r.map(x => n + x);
  const fmt = ['SD 720x487i59.94', 'SD 720x576i50', 'ED 720x487p59.94', 'ED 720x576p50', ...f('HD 1280x720p', [...fast, ...slow]), ...f('HD 1920x1080i', fast), ...f('HD 1920x1080psf', slow), ...f('HD 1920x1080p', slow), ...f('HD 2048x1080psf', slow), ...f('HD 2048x1080p', slow),
    ...f('3G 1920x1080p', fast), ...f('3G 2048x1080p', fast), ...f('6G 3840x2160p', slow), ...f('6G 4096x2160p', slow), ...f('12G 3840x2160p', fast), ...f('12G 4096x2160p', fast)];
  /* page 5: 2048x1080 is written as 2k, 3840x2160 as 2160p and 4096x2160 as 4Kp */
  const short = {}; fmt.forEach((x, i) => { const y = x.replace('2048x1080', '2k').replace('3840x2160p', '2160p').replace('4096x2160p', '4Kp'); if (y != x) short[i] = y; });
  const img = ['Input', '4:3 (1.333)', '14:9 (1.556)', '16:9 (1.778)', '256:135 (1.896)', '64:87 (0.736)', '3:4 (0.75)', '1:1 (1)', '5:4 (1.25)', '32:25 (1.28)', '192:145 (1.324)', '296:221 (1.339)', '960:617 (1.556)', '467:300 (1.557)', '51:32 (1.594)', '307:192 (1.599)', '8:5 (1.6)', '5:3 (1.667)', '53:30 (1.767)', '85:48 (1.771)', '133:75 (1.773)', '71:40 (1.775)', '932:525 (1.775)', '341:192 (1.776)', '683:384 (1.779)', '9:5 (1.8)', '64:35 (1.829)', '72:35 (2.057)'];
  const pair = [1, 2, 3, 4].flatMap(g => [1, 2].map(p => `Group ${g} Pair ${p}`)).concat('Off'), lo = ['709 (Default)', '2020 (Default)', '709 (Always)', '2020 (Always)'], hi = ['2020 (Default)', '709 (Always)', '2020 (Always)', '709 (Default)'];
  const PIC = { 'S:3GB 1080p59.94/H:ED 480p59.94/G:HD 1080i50/D:12G 4Kp50': 3, 'Control/SDI OUT SOURCE/SDI IN/': 3, 'Scaling/Output Format/12G 4Kp60/': 5, 'Aspect/SD IN ASPECT/4:3/': 6, 'Audio/SDI Out Pair 1/Group 1 Pair 1/': 8, 'Setup/Load Defaults//': 11 };
  const how = 'A choice with (Default) is a fallback, one with (Always) ignores what the signal says.', sdi = g => `The colour space, 709 or 2020, that the unit uses for ${g} on the SDI input. It first reads the label in the signal, the payload ID. ${how}`, hdmi = g => `The colour space that the unit uses for ${g} on the HDMI input. The signal can carry a label for it, the AVI InfoFrame. ${how}`, out = (o, g) => `The colour space on the ${o} output when the format is ${g}.`;
  const menus = [
    { id: 's', n: 'Input Status', p: 3, items: [], what: 'Shows the formats on the SDI, HDMI and genlock inputs, and the output format of the scaler. It has no settings. The unit starts here.' },
    { id: 'c', n: 'Control', p: 3, items: [
      { id: 'sdi', n: 'SDI OUT SOURCE', o: src, d: 0, p: 3, what: 'Chooses what goes out on SDI.' },
      { id: 'hdmi', n: 'HDMI OUT SOURCE', o: src, d: 0, p: 3, what: 'Chooses what goes out on HDMI.' },
      { id: 'type', n: 'HDMI OUT TYPE', o: ['DVI RGB444', 'HDMI RGB444 2C', 'HDMI YCbCr444 2C', 'HDMI YCbCr422 2C', 'HDMI RGB444 8C', 'HDMI YCbCr444 8C', 'HDMI YCbCr422 8C'], d: 1, p: 4, what: 'Chooses the kind of HDMI signal: colour format, and 2 or 8 channels of audio (2C, 8C). DVI RGB444 is listed without audio.' },
      { id: 'duc', n: 'Scaler Source', o: ['SDI IN', 'HDMI IN'], d: 0, p: 4, what: 'Chooses the input that the scaler converts.' },
      { id: 'ref', n: 'Scaler REF', o: ['SOURCE', 'FREE-RUN', 'SDI IN', 'HDMI IN'], d: 0, p: 4, what: 'Chooses what the scaler takes its timing from. With FREE-RUN the scaler keeps sending a signal when no input is present.' },
      { id: 'gen', n: 'Use Genlock', o: ['If Present', 'Always', 'No'], d: 0, p: 4, what: 'Chooses whether the unit locks to the signal on the GENLOCK input or ignores it.' },
      { id: 'nsc', n: 'No Signal Colour', o: col, d: 0, p: 4, what: 'Background colour of the text that tells you there is no signal.' },
      { id: '3gb', n: '3G Output is B', o: ny, d: 0, p: 4, what: 'Yes sends 3G-SDI as level B. No sends level A.' },
      { id: 'loop', n: 'Output 1 is loop', o: ny, d: 1, p: 4, what: 'Yes makes the two SDI OUTPUT 1 sockets a loop copy of the SDI input. No gives them the same picture as SDI OUTPUT 2.' }] },
    { id: 'f', n: 'Scaling', p: 5, items: [
      { id: 'fmt', n: 'Output Format', o: fmt, d: 56, sub: 1, no: 1, lcd: short, p: 5, what: 'The video format that the scaler makes. 57 formats.' },
      { id: 'psf', n: '1080i=1080psf', o: ny, d: 0, p: 5, what: 'Yes treats a 1080i input as 1080psf. The two have the same structure, so the unit cannot tell them apart.' },
      { id: 'filt', n: 'Horz Filter', o: ['Auto', 'None', 'Low', 'Medium', 'High'], d: 0, p: 5, what: 'How strong the horizontal anti-aliasing filter before the scaler is.' },
      { id: 'mot', n: 'Motion Det Level', r: [0, 1023, ''], d: 32, sub: 1, p: 6, opts: 'up to 1023', what: 'How different two frames must be to count as motion. A higher value suits pictures with little motion, a lower value pictures with a lot of motion.' },
      { id: 'hf', n: 'Horizontal Flip', o: ny, d: 0, p: 6, what: 'Flips the picture horizontally.' },
      { id: 'vf', n: 'Vertical Flip', o: ny, d: 0, p: 6, what: 'Flips the picture vertically.' }] },
    { id: 'a', n: 'Aspect', p: 6, items: [
      { id: 'sin', n: 'SD IN ASPECT', o: sd, d: 0, p: 6, what: 'The aspect ratio of SD input signals.' },
      { id: 'sout', n: 'SD OUT ASPECT', o: sd, d: 0, p: 6, what: 'The aspect ratio of SD output signals.' },
      { id: 'iin', n: 'IN IMAGE ASPECT', o: img, d: 0, sub: 1, p: 7, what: 'The aspect ratio of the picture that comes in. Input means the same as the input signal.' },
      { id: 'iout', n: 'OUT IMAGE ASPECT', o: ['AN or LB or PB', 'AN or CC', 'AN or RC or BC', 'AN or LC or TC', '16:9', 'Stretch'], d: 0, p: 7, what: 'The aspect ratio of the picture that goes out. The manual does not explain the short codes.' }] },
    { id: 'p', n: 'Audio', p: 8, items: [...[1, 2, 3, 4, 5, 6, 7, 8].map(n => ['SDI', n]), ...[1, 2, 3, 4].map(n => ['HDMI', n])].map(([o, n]) => ({ id: o.toLowerCase() + 'p' + n, n: `${o} Out Pair ${n}`, o: pair, d: n - 1, p: 8, what: `Chooses the pair of audio channels that goes out as pair ${n} on ${o}.` })) },
    { id: 'k', n: 'Colours', p: 9, items: [
      { id: 's3', n: 'SDI 3G IN', o: lo, d: 0, p: 9, what: sdi('3G') }, { id: 's6', n: 'SDI 6G/12G IN', o: hi, d: 0, p: 9, what: sdi('6G and 12G') },
      { id: 'h3', n: 'HDMI 3G IN', o: lo, d: 0, p: 9, what: hdmi('3G formats') }, { id: 'h6', n: 'HDMI 6G/12G IN', o: hi, d: 0, p: 9, what: hdmi('6G and 12G formats') },
      { id: 'hv', n: 'HDMI VESA IN', o: ['709 (Default)', '2020 (Default)', '601 (Always)', '709 (Always)', '2020 (Always)', '601 (Default)'], d: 0, p: 10, what: hdmi('VESA formats') },
      { id: 'so3', n: 'SDI 3G OUT', o: ['709', '2020'], d: 0, p: 10, what: out('SDI', '3G') }, { id: 'so6', n: 'SDI 6G/12G OUT', o: ['2020', '709'], d: 0, p: 10, what: out('SDI', '6G or 12G') },
      { id: 'ho3', n: 'HDMI 3G OUT', o: ['709', '2020'], d: 0, p: 10, what: out('HDMI', '3G') }, { id: 'ho6', n: 'HDMI 6G/12G OUT', o: ['2020', '709'], d: 0, p: 10, what: out('HDMI', '6G or 12G') },
      { id: 'rgb', n: 'HDMI RGB OUT', o: ['Full', 'Limited'], d: 0, p: 10, what: 'The level range of the HDMI output when it sends RGB.' },
      { id: 'ycc', n: 'HDMI Y,Cb,Cr OUT', o: ['Limited', 'Full'], d: 0, p: 10, what: 'The level range of the HDMI output when it sends Y, Cb, Cr.' }] },
    { id: 'u', n: 'Setup', p: 11, items: [
      { id: 'def', n: 'Load Defaults', act: 1, p: 11, what: 'ENTER loads the default settings. The unit then goes back to Input Status.' },
      { id: 'off', n: 'LCD OFF TIME', o: time, d: 7, p: 11, what: 'How long after the last button press the light of the screen goes off.' },
      { id: 'b2s', n: 'BACK2STATUS TIME', o: time, d: 7, p: 11, what: 'How long after the last button press the screen goes back to Input Status.' },
      { id: 'save', n: 'AUTO SAVE', o: yn, d: 0, p: 11, what: 'Chooses whether changes are saved to memory when you make them.' }] }
  ];
  const find = id => menus.flatMap(m => m.items).find(i => i.id == id);
  const status = V => ['S:3GB 1080p59.94', 'H:ED 480p59.94', 'G:HD 1080i50', short[V.fmt] ? 'D:' + short[V.fmt] : ''].map(l => [l]);
  const flowAll = V => {
    const from = v => v == 2 ? `the scaler, ${fmt[V.fmt]}` : v ? 'the HDMI input' : 'the SDI input', flip = [V.hf && 'horizontally', V.vf && 'vertically'].filter(Boolean).join(' and '), two = from(V.sdi);
    return [['SDI OUTPUT 1', V.loop ? 'the SDI input, as a loop copy' : 'the same as SDI OUTPUT 2: ' + two], ['SDI OUTPUT 2', two], ['HDMI OUTPUT', from(V.hdmi)], ['Scaler converts', from(V.duc)], ['Scaler makes', fmt[V.fmt] + (flip ? ', flipped ' + flip : '')], ['Scaler timing', find('ref').o[V.ref]], ['Use Genlock', find('gen').o[V.gen]]];
  };
  return { menus, pic: PIC, status, flowAll, find, sayStatus: 'The formats behind S, H and G are the example that the manual pictures on page 3, not real inputs. D is the format that you choose in Scaling.', enterStatus: 'Input Status has no sub-menu, so ENTER does nothing here.' };
})();
