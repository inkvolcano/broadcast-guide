/* Yamaha DM7 Control: texts, and the parts of the 3D model that differ from the consoles. The body, keys and materials come from device.js.
   Places: DM7 Control Owner's Manual page 16 (drawing, 180 x 562 mm), finish and print from Yamaha's square-on photos.
   p = page in the DM7 series Reference Manual, which also covers the DM7 Control. */
const CONTROL_PAGE = {
  intro: 'Add-on panel for the DM7 and DM7 Compact, with 2 faders, 12 user defined keys, a panner, scene keys and a jog wheel. Turn it, tap a part, and read what it does.',
  sources: [{ n: "DM7 Control Owner's Manual (PDF), dimension drawing on page 16", url: 'https://data.yamaha.com/files/download/other_assets/6/2138366/ctldm7_en_om_b0.pdf' }, { n: 'Yamaha DM7 product page, photos used to check shape and color', url: 'https://usa.yamaha.com/products/proaudio/mixers/dm7/' }],
  dist: 15, views: { angle: { n: 'Angle', az: -28, el: 36, d: 15, t: [0, 1.5, .2] }, top: { n: 'Top', az: 0, el: 86, d: 18, t: [0, 1.4, .4] }, upper: { n: 'Upper panel', az: 0, el: 38, d: 8, t: [0, 2.8, -.9] }, lower: { n: 'Lower panel', az: 0, el: 62, d: 9, t: [0, 1.4, 1.5] }, rear: { n: 'Rear', az: 180, el: 5, d: 13.5, t: [0, 1.8, 0] }, side: { n: 'Side', az: 90, el: 4, d: 14, t: [0, 1.9, 0] } },
  start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap any key, knob, fader or connector to read what it does.' },
  modelNote: "The model is 180 x 323 x 562 mm to scale, without the link brackets. Its outline and the place of every key and connector were measured from Yamaha's own dimension drawing; colors were checked against photos.",
  menus: {
    title: 'Settings', intro: 'The settings of the DM7 Control itself, and its setup screen on the console, as the manual lists them.',
    live: { order: [32, 157] },
    tabs: [
      { n: 'Menu on the DM7 Control', p: 32, what: 'Press encoders 1 and 2 of the user defined knobs together. The two small displays then show the menu. Encoder 2 moves and selects, encoder 1 goes back.', items: [
        { n: 'Version', at: 'page 32', what: 'Shows the firmware version.', p: 32 },
        { n: 'Connection', at: 'page 32, 33', what: 'Chooses the DM7 to connect to: a console it has found, or one by its IP address (Direct IP).', p: [32, 33] },
        { n: 'Network, Mode', at: 'page 32', what: 'Automatic address (DHCP) or your own (Static IP).', p: [32, 33], v: ['DHCP', 'Static IP'], k: 'ip address' },
        { n: 'IP Address, Subnet Mask, Default Gateway', at: 'page 32, 33', what: 'Set these when Mode is Static IP.', p: [32, 33] },
        { n: 'Contrast, Mini LCD', at: 'page 32', what: 'Contrast of the small displays.', p: 32, v: { r: [0, 10, 1], u: '' }, vp: 32 },
        { n: 'Brightness, Mini LCD', at: 'page 32', what: 'Brightness of the small displays.', p: 32, v: { r: [0, 15, 1], u: '' }, vp: 32 },
        { n: 'Brightness, Color Bar', at: 'page 32', what: 'Brightness of the color bars under the displays.', p: 32, v: { r: [0, 15, 1], u: '' }, vp: 32 },
        { n: 'Brightness, Panel', at: 'page 32', what: 'Brightness of the panel.', p: 32, v: { r: [0, 15, 1], u: '' }, vp: 32 },
        { n: 'Brightness, Light', at: 'page 32', what: 'Brightness of the light.', p: 32, v: { r: [0, 15, 1], u: '' }, vp: 32 },
        { n: 'Color, Light', at: 'page 32', what: 'Color of the light.', p: 32, v: { r: [0, 10, 1], u: '' }, vp: 32 },
        { n: 'FanSpeed', at: 'page 32', what: 'Speed of the cooling fan.', p: 32, v: ['LOW', 'HIGH'] },
        { n: 'Fader Calibration', at: 'page 32', what: 'Calibrates the faders.', p: 32 },
        { n: 'Joy Stick Calibration', at: 'page 32', what: 'Calibrates the joystick.', p: 32 },
        { n: 'License', at: 'page 32', what: 'Shows license information.', p: 32 },
        { n: 'Log', at: 'page 32', what: 'Shows the log.', p: 32 } ] },
      { n: 'DM7 CONTROL SETUP on the console', p: 156, what: 'This screen on the DM7 sets what the parts of the DM7 Control do. It also shows the connection and warns when a power supply is off.', items: [
        { n: 'User Defined Keys', at: 'page 157', what: 'Opens the screen where you give the 12 keys their function.', p: [109, 157] },
        { n: 'User Defined Knobs', at: 'page 157', what: 'Opens the screen where you give the four knobs their function.', p: [106, 157] },
        { n: 'Custom Fader', at: 'page 157', what: 'Opens the screen where you choose the channels for faders E and F.', p: [104, 157] },
        { n: 'Panner Target', at: 'page 157', what: 'What the panner controls. AFC Image needs the Theatre Package, 5.1 Surround needs the Broadcast Package.', p: 157, v: ['AFC Image', '5.1 Surround'] },
        { n: 'Auto Grab', at: 'page 157', what: 'The panner takes over by itself when it comes close to the current position.', p: 157, v: 'on', dp: 157, d: 'on' },
        { n: 'Encoder Assign, AFC Image', at: 'page 157', what: 'What the panner knob does when the target is AFC Image.', p: 157, v: ['No Assign', 'Z', 'Width', 'Height', 'REV Send'] },
        { n: 'Encoder Assign, 5.1 Surround', at: 'page 157', what: 'What the panner knob does when the target is 5.1 Surround.', p: 157, v: ['No Assign', 'DIV', 'LFE'] },
        { n: 'DEC/INC', at: 'page 157', what: 'Whether the DEC and INC keys also recall the scene.', p: 157, v: ['Without Recall', 'With Recall'] },
        { n: 'Jog Wheel Target', at: 'page 157', what: 'What the jog wheel controls.', p: 157, v: ['DAW', 'Scene List', 'Touch and Turn'] } ] },
    ],
  },
};
const CONTROL_GROUPS = [{ id: 'cudk', n: 'User defined keys', zoom: 6 }, { id: 'cknob', n: 'User defined knobs', zoom: 5 }, { id: 'cmon', n: 'Monitor', zoom: 5 }, { id: 'cstrip', n: 'Channel strips E and F', zoom: 6 }, { id: 'cpan', n: 'Panner', zoom: 5 }, { id: 'cscene', n: 'Scene memory', zoom: 5 }, { id: 'cjog', n: 'Jog wheel', zoom: 6 }, { id: 'crear', n: 'Rear', zoom: 6 }].map(g => ({ ...g, m: ['control'] }));
const CONTROL_PARTS = [
  { id: 'xbank', g: 'cudk', n: 'BANK keys A to D', label: 'BANK', what: 'Switch the 12 user defined keys to another set of functions.', p: [43, 109], go: '1.0' },
  { id: 'xudk', g: 'cudk', n: 'USER DEFINED KEYS 1 to 12', label: 'USER DEFINED KEYS', what: 'Do what you have chosen for them on the DM7 console.', p: [43, 109], go: '1.0', k: 'function key macro' },
  { id: 'xudkdisplay', g: 'cudk', n: 'Key displays', what: 'Show the function of the keys below them, with a color bar for each key.', p: [32, 43], go: '0.4', k: 'mini lcd color bar' },
  { id: 'xknob', g: 'cknob', n: 'USER DEFINED KNOBS 1 to 4', label: 'USER DEFINED KNOBS', what: 'Four knobs for functions that you choose on the DM7 console. There are no banks.', pos: [['Knobs 1 and 2 pressed together', 'Opens the menu of the DM7 Control'], ['Knob 1 in the menu', 'Press to go back'], ['Knob 2 in the menu', 'Turn to move, press to select']], p: [32, 43, 106], go: '1.1', k: 'encoder menu network ip' },
  { id: 'xknobdisplay', g: 'cknob', n: 'Knob displays', what: 'The upper display and knobs 1 and 2 also work the menu of the DM7 Control.', p: [32, 43], go: '0.0', k: 'mini lcd menu' },
  { id: 'xlevel', g: 'cmon', n: 'LEVEL knobs A and B', label: 'LEVEL', what: 'Set the output level of monitor A and monitor B.', use: 'With a DIM key on, the knob sets the dimmer. On the console, the monitor level is then turned from here.', p: [43, 225], k: 'speaker volume control room' },
  { id: 'xdim', g: 'cmon', n: 'DIM keys', label: 'DIM', what: 'Turn the dimmer on, for monitor A and monitor B.', p: [43, 225], k: 'dimmer attenuate' },
  { id: 'xmono', g: 'cmon', n: 'MONO key', label: 'MONO', what: 'Switches the output mode of monitor A to mono.', p: 43 },
  { id: 'xspk', g: 'cmon', n: 'MAIN, ALT1 and ALT2 keys', label: 'MAIN, ALT1, ALT2', what: 'Choose which output of monitor A you listen to.', p: 43, k: 'speaker select' },
  { id: 'xstripdisplay', g: 'cstrip', n: 'Channel display', what: 'Shows the channels on faders E and F.', p: 43 },
  { id: 'xsel', g: 'cstrip', n: 'SEL keys E and F', label: 'SEL', what: 'Select the channel.', pos: [['Hold both while you switch on', 'Puts the DM7 Control back to its factory settings and erases its memory']], p: [36, 43], k: 'reset initialize' },
  { id: 'xcue', g: 'cstrip', n: 'CUE keys E and F', label: 'CUE', what: 'Let you check the sound of the channel.', p: [36, 43], k: 'pfl listen' },
  { id: 'xon', g: 'cstrip', n: 'ON keys E and F', label: 'ON', what: 'Switch the channel on or off.', p: [36, 43], k: 'mute' },
  { id: 'xfader', g: 'cstrip', n: 'Faders E and F', label: 'E, F', what: 'Set the level of the two channels that you assigned to E and F on the DM7 console.', p: [43, 104], go: '1.2', spec: [['Travel', '100 mm, motorized, senses touch']], k: 'custom fader level' },
  { id: 'xstick', g: 'cpan', n: 'Joystick', what: 'Moves the sound left and right, and forward and back (X and Y).', p: 43, go: '1.3', k: 'surround immersive pan' },
  { id: 'xpanknob', g: 'cpan', n: 'Panner knob', what: 'Moves the sound in the Z direction, or does another function that you choose.', p: [43, 157], go: '1.5', k: 'height width lfe div' },
  { id: 'xrel', g: 'cpan', n: 'REL and ABS keys', label: 'REL, ABS', what: 'Choose how the joystick works.', pos: [['REL', 'Relative movement'], ['ABS', 'Absolute movement']], p: 43 },
  { id: 'xgrab', g: 'cpan', n: 'GRAB key', label: 'GRAB', what: 'Applies the position of the panner at once.', p: [43, 157], go: '1.4' },
  { id: 'xassign', g: 'cpan', n: 'ASSIGN key', label: 'ASSIGN', what: 'Shows the screen that belongs to the panner on the DM7 console.', p: 43 },
  { id: 'xscenedisplay', g: 'cscene', n: 'SCENE MEMORY display', label: 'SCENE MEMORY', what: 'Shows the selected scene.', p: 43 },
  { id: 'xscene', g: 'cscene', n: 'UPDATE, PREVIEW, STORE and RECALL keys', label: 'UPDATE, PREVIEW, STORE, RECALL', what: 'Work the scene memory.', pos: [['UPDATE', 'Saves the current settings over the last recalled or stored scene'], ['STORE', 'Saves the current settings as a new scene'], ['RECALL', 'Recalls the selected scene'], ['PREVIEW', 'The page about this panel does not explain it']], p: [43, 74], k: 'snapshot save load' },
  { id: 'xdecinc', g: 'cscene', n: 'DEC and INC keys', label: 'DEC, INC', what: 'Step through the scenes. You choose whether the scene is recalled as well.', p: [43, 157], go: '1.7', k: 'previous next' },
  { id: 'xjogkey', g: 'cjog', n: 'JOG ON/OFF key', label: 'JOG ON/OFF', what: 'Key of the jog wheel section. The manual does not explain it further.', p: 43 },
  { id: 'xjog', g: 'cjog', n: 'Jog wheel', what: 'Controls a function that you choose: recording software (DAW), the scene list, or the value you tapped on the screen (Touch and Turn).', p: [43, 157], go: '1.8', k: 'shuttle daw' },
  { id: 'xf', g: 'cjog', n: 'F1 and F2 keys', label: 'F1, F2', what: 'Do a function that you assign on the DM7 console.', p: 43 },
  { id: 'xe', g: 'cjog', n: 'E1 to E4 keys', label: 'E1, E2, E3, E4', what: 'Do a function that you assign on the DM7 console.', p: 43 },
  { id: 'xedisplay', g: 'cjog', n: 'E key displays', what: 'Show the functions of E1 to E4.', p: 43 },
  { id: 'xpower', g: 'crear', n: 'Power switch', label: 'I, ⏻', what: 'Switches the built-in power supply on or off.', use: 'It does not switch the external supply.', warn: 'After switching off, wait at least 6 seconds before you switch on again.', p: [44, 45] },
  { id: 'xac', g: 'crear', n: 'AC IN', what: 'Mains input.', use: 'Push the cable in until it locks. Press the latch on the plug to take it out.', warn: 'Switch the power off before you connect or remove the power cord.', p: 45, k: 'v-lock' },
  { id: 'xdc', g: 'crear', n: 'EXT DC INPUT', label: 'EXT DC INPUT, 1P:GND 4P:+24V', what: 'Backup power from an external 24 V supply, such as the Yamaha PA-700. If one supply fails, the other keeps the panel running.', spec: [['Connector', 'XLR, 4 pins'], ['Wiring', '1 ground, 4 +24 V DC, 2 and 3 not connected']], warn: 'Switch the external supply off before you connect it.', p: 45, k: 'redundant pa-700' },
  { id: 'xnet', g: 'crear', n: 'Network connectors', what: 'One goes to the DM7 console, the other to a computer or similar device. A network switch is built in.', spec: [['Connector', '2 x RJ-45'], ['Cable', 'CAT5e or better, shielded']], warn: 'A redundant connection is not possible.', p: [33, 45], go: '0.2', k: 'ethernet lan switch' },
  { id: 'xground', g: 'crear', n: 'Ground screw', what: 'Yamaha\'s photo shows this screw. The manual of the DM7 Control does not explain it.', p: 44, k: 'earth' },
  { id: 'xfan', g: 'crear', n: 'Exhaust vent', what: 'The fan blows warm air out here. It has a low and a high speed.', warn: 'Do not cover it.', p: [32, 45], go: '0.10', k: 'noise cooling' },
].map(c => ({ ...c, m: ['control'] }));

function buildControl(h) {
  const { k, T, U, P, R, RU, top, panel, rearLow, rearUp, scene, sheet, tex, pl, metal, S, many, keys, scal, lathe, enc, FONT, SCALE, MINOR, DARK, LIGHT, LINE, tz, xlr, fan, iecLayers, rockerLayers, capLayers, unsure } = h;
  const pz = { n: [0, 0, 1] }, WH = '#e6e6e4', XE = [-3, 18.2, 40.2, 61.3], XF = [-58.6, -37.6];
  /* ---- lower panel, print ---- */
  sheet(top, -89.9, 48.8 - 282, 89.9, 311.7 - 282, 9, p => { const y = d => d - 282, G = '#d6d6d6', t = (s, x, d, z = 2.6, c) => p.text(s, x, y(d), z, c), fr = (a, b, c, d) => p.box(G, a, y(b), c, y(d), 1.6, .55);
    p.fill('#3a3a3a', -95, -240, 95, 40);
    XF.forEach((x, i) => { p.fill(i ? DARK : LIGHT, x - 11.4, -240, x + 9.6, 40); const f = x - 1.5; SCALE.forEach(([d, s]) => { p.line('#c4c4c4', .42, [f - 6.4, y(d)], [f + 5.2, y(d)]); t(s, f + 8.7, d, 2.3, '#c9c9c9'); }); MINOR.forEach(d => p.line('#a0a0a0', .28, [f - 5, y(d)], [f + 4.4, y(d)])); for (const d of [268.2, 267.2, 266.2, 252.4, 251.4, 250.4]) p.line('#9a9a9a', .28, [x - 11.4, y(d)], [x + 9.6, y(d)]); t('EF'[i], x - 1, 57.8, 2.9, '#bdbdbd'); });
    [0, 1, 2].forEach(i => p.line(LINE, i % 2 ? .8 : 1.25, [XF[0] - 11.4 + 21.02 * i, -240], [XF[0] - 11.4 + 21.02 * i, 40]));
    const gap = (a, b, d) => p.fill('#3a3a3a', a, y(d) - 2, b, y(d) + 2);
    fr(-15.5, 249, 74, 304.5); t('PANNER', 29.3, 307.2, 2.8); [['REL', XE[0]], ['ABS', 28.8]].forEach(([s, x]) => { p.round('#6a6a6a', x - 6.8, y(294.6), x + 6.8, y(299.4), .6); t(s, x, 297, 2.6); }); p.line('#8a8a8a', .35, [4, y(288)], [54, y(288)]); p.line('#8a8a8a', .35, [28.8, y(284)], [28.8, y(270)]); t('GRAB', 28.8, 267.6); t('ASSIGN', 61.3, 267.6);
    fr(-15.5, 194.7, 74, 231.5); gap(-14, 73, 231.5); p.line(G, .55, [-15.5, y(231.5)], [-9.5, y(231.5)]); p.line(G, .55, [4, y(231.5)], [9, y(231.5)]); p.line(G, .55, [49, y(231.5)], [54, y(231.5)]); p.line(G, .55, [67.5, y(231.5)], [73, y(231.5)]); t('SCENE MEMORY', 29.3, 244.7, 2.8); t('UPDATE', XE[0], 240.6); t('PREVIEW', 61.3, 240.6); t('STORE', XE[0], 212.6); t('RECALL', 61.3, 212.6); p.round('#c4c4c4', 8.8, y(197), 50, y(214), 1.4); p.line('#4a4a4a', .5, [29.3, y(197)], [29.3, y(214)]); t('DEC', XE[1], 211, 2.6, '#333'); t('INC', XE[2], 211, 2.6, '#333');
    p.round('#5e5e5e', -15.5, y(59), 74, y(186), 2); p.dot('#5e5e5e', 47.2, y(147), 36.5); p.round('#424242', -11, y(163), 40, y(176), 1); p.dot('#5e5e5e', 47.2, y(147), 34); t('JOG', XE[0], 182.3); t('ON/OFF', XE[0], 178.3); t('F1', XE[0], 154.2); t('F2', XE[0], 137); XE.forEach((x, i) => { t('E' + (i + 1), x, 75, 2.6); if (i) p.line('#333', .35, [(XE[i - 1] + x) / 2, y(62)], [(XE[i - 1] + x) / 2, y(76.5)]); });
  });
  /* ---- upper panel, print ---- */
  k.put(panel, new T.Mesh(new T.PlaneGeometry(180 * U, 232.4 * U), pl('#4a4a4a')), 0, 116.2 * U, .001);
  const KX = [-59.4, -38, -16.6, 5.2], ROW = [128.2, 74, 18.7], NX = [39.4, 60.4], LX = [37.6, 61.6];
  sheet(panel, -89.9, .5, 89.9, 231.5, 9, p => { const G = '#d6d6d6', t = (s, x, y, z = 2.6, c) => p.text(s, x, y, z, c), fr = (a, b, c, d) => p.box(G, a, b, c, d, 1.6, .55), ln = (...q) => p.line(G, .55, ...q);
    p.fill('#3c3c3c', -95, -5, 95, 240); t('USER DEFINED KEYS', -28, 216.4, 3.2); t('USER DEFINED KNOBS', 50, 216.4, 3.2); fr(-73, 176.6, 18.7, 213.4); p.round('#646464', -69.7, 182, 14.8, 207.5, 1.4); t('BANK', -27, 203.4, 2.8); KX.forEach((x, i) => t('ABCD'[i], x, 197.6, 2.8));
    p.line(G, .55, [-73, 173.6], [-73, 11]); fr(-73, 10, 18.7, 174); p.fill('#3c3c3c', -72.4, 172, 18.1, 176); ROW.forEach((y, r) => { KX.forEach((x, i) => { t(r * 4 + i + 1, x, y + 8.4, 2.6); if (i) p.line('#8a8a8a', .3, [(KX[i - 1] + x) / 2, y - 5], [(KX[i - 1] + x) / 2, y + 9]); }); if (r < 2) p.line('#a8a8a8', .45, [-69.7, y - 11.6], [14.8, y - 11.6]); });
    fr(26.5, 104, 74, 213.4); p.line('#a8a8a8', .45, [30, 157], [70.5, 157]); NX.forEach((x, i) => { t(i + 1, x, 179.4); t(i + 3, x, 123); }); p.line('#8a8a8a', .3, [49.9, 163], [49.9, 180]); p.line('#8a8a8a', .3, [49.9, 107], [49.9, 124]);
    t('MONITOR', 50, 99.4, 2.8); fr(26.5, 10, 74, 96); ln([49.9, 95.5], [49.9, 48], [73.5, 48]); LX.forEach((x, i) => { t('AB'[i], x, 90.6, 2.6); t('LEVEL', x, 67.6, 2.6); t('0', x - 9.6, 70.6, 2.3); t('10', x + 9.8, 70.6, 2.3); for (let j = 0; j <= 20; j++) { const a = (225 - j * 13.5) * Math.PI / 180, r = j % 2 ? 9.4 : 10.2; p.line(G, .3, [x + Math.cos(a) * 7.8, 77.5 + Math.sin(a) * 7.8], [x + Math.cos(a) * r, 77.5 + Math.sin(a) * r]); } t('DIM', x, 61.4, 2.6); }); t('MONO', LX[0], 44.3); t('ALT2', LX[1], 44.3); t('MAIN', LX[0], 27); t('ALT1', LX[1], 27); p.line('#8a8a8a', .4, [45, 18.7], [54, 18.7]); p.line('#8a8a8a', .4, [54, 36], [50, 36], [50, 18.7]);
  });
  /* ---- keys ---- */
  const key = (f, id, pts, lit, n, z = 5) => keys(f, id, pts, 10.7, 8.2, '', i => i == lit ? n : 'grey', { zoom: z, ...(f == panel ? pz : tz) });
  key(panel, 'xbank', KX.map(x => [x, 189]), 3, 'cyan'); key(panel, 'xudk', ROW.flatMap(y => KX.map(x => [x, y])), 0, 'salmon', 6); key(panel, 'xdim', LX.map(x => [x, 53.8])); key(panel, 'xmono', [[LX[0], 36]]); key(panel, 'xspk', [[LX[0], 18.7], [LX[1], 18.7], [LX[1], 36]], 0, 'salmon');
  keys(top, 'xsel', XF.map(x => P(x, 260)), 14.7, 9.9, 'SEL', () => 'grey', { zoom: 5 }); keys(top, 'xcue', XF.map(x => P(x, 242)), 10.7, 7.9, 'CUE', () => 'grey', { zoom: 5 }); keys(top, 'xon', XF.map(x => P(x, 222.8)), 14.7, 9.9, 'ON', () => 'salmon', { zoom: 5 });
  key(top, 'xrel', [P(XE[0], 288), P(28.8, 288)]); key(top, 'xgrab', [P(28.8, 260)]); key(top, 'xassign', [P(61.3, 260)]); key(top, 'xscene', [P(XE[0], 232.9), P(61.3, 232.9), P(XE[0], 204.4), P(61.3, 204.4)]); key(top, 'xdecinc', [P(XE[1], 204.4), P(XE[2], 204.4)]); key(top, 'xjogkey', [P(XE[0], 169)]); key(top, 'xf', [P(XE[0], 147), P(XE[0], 129.6)]); key(top, 'xe', XE.map(x => P(x, 67.4)), 0, 'salmon');
  /* ---- small displays: text and bar colors as in Yamaha's photo ---- */
  const TEAL = '#23e8c0', RED = '#ff7a6a', W2 = '#f4f4f4';
  const lcd = (face, id, x, y, cells, bars, o = {}) => { const n = cells.length / 2, w = n == 2 ? 85 : 41, g = new T.Group(); g.add(k.rbox(w * U, 24.5 * U, .022, 1.2 * U, pl('#0a0a0a'), .004));
    for (let q = 0; q < n; q++) { const s = new T.Mesh(new T.PlaneGeometry(38 * U, 14.2 * U), new T.MeshBasicMaterial({ toneMapped: false, map: tex(760, 284, (c, W, H) => { const I = '#4453b8'; c.fillStyle = '#e4ebff'; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.textBaseline = 'middle'; if (o.draw) { o.draw(c, I); return; } [0, 1].forEach(i => { const t = cells[q * 2 + i], X = 380 * i; c.fillStyle = I; c.fillRect(X + 8, 8, 364, 62); c.fillStyle = '#fff'; c.font = `600 56px ${FONT}`; c.fillText(t[0], X + 190, 41); c.fillStyle = I; t.slice(1).forEach((s, j) => c.fillText(s, X + 190, 111 + 66 * j)); }); c.fillRect(376, 20, 8, 244); }) })); s.userData.ink = 1; k.put(g, s, (n == 2 ? (q ? 21.8 : -21.8) : 0) * U, 3.1 * U, .024); }
    bars.forEach((c, i) => { const m = new T.Mesh(new T.PlaneGeometry(15.4 * U, 2.8 * U), new T.MeshBasicMaterial({ color: c, toneMapped: false })); m.userData.ink = 1; k.put(g, m, ((n == 2 ? (i > 1 ? 21.8 : -21.8) : 0) + (i % 2 ? 10.5 : -10.5)) * U, -9.4 * U, .024); });
    k.put(face, g, x * U, y * U, 0); k.part(id, g, { press: 0, zoom: 5, ...(face == panel ? pz : tz) }); };
  const M = i => ['MONITOR', 'MONITOR A', 'DEFINE ' + i], TB = i => ['TALKBACK', 'ON', 'LATCH', 'GROUP ' + i], L = s => ['LIVE REC', 'TRANSPORT', s];
  lcd(panel, 'xudkdisplay', -27, 153, [1, 2, 3, 4].map(M), Array(4).fill(TEAL)); lcd(panel, 'xudkdisplay', -27, 98.6, [1, 2, 3, 4].map(TB), Array(4).fill(RED)); lcd(panel, 'xudkdisplay', -27, 43.6, ['PREV MARK', 'STOP', 'START', 'NEXT MARK'].map(L), Array(4).fill(TEAL));
  lcd(panel, 'xknobdisplay', 49.9, 194, [['MiniLCD'], ['ColorBar']], [W2, W2]); lcd(panel, 'xknobdisplay', 49.9, 138.6, [['Panel'], ['Light']], [W2, W2]);
  { const p = P(-49.3, 286); lcd(top, 'xstripdisplay', p[0], p[1], [[''], ['']], [RED, RED], { draw: (c, I) => { c.fillStyle = I; [['MT 1', 'MT1'], ['MT 2', 'MT2']].forEach(([a, b], i) => { const X = 380 * i; c.font = `600 100px ${FONT}`; c.fillText(a, X + 180, 170); c.font = `600 40px ${FONT}`; c.fillText(b, X + 70, 250); c.fillText('0.00', X + 250, 250); c.strokeStyle = I; c.lineWidth = 4; c.strokeRect(X + 60, 20, 250, 18); c.strokeRect(X + 335, 30, 22, 230); }); c.fillRect(376, 20, 8, 244); } }); }
  { const p = P(28.8, 230.4); lcd(top, 'xscenedisplay', p[0], p[1], [[''], ['']], ['#b8b8b8', '#b8b8b8'], { draw: (c, I) => { c.fillStyle = I; c.textAlign = 'left'; c.font = `600 64px ${FONT}`; c.fillText('7.00', 170, 60); c.fillRect(8, 112, 744, 5); c.font = `600 120px ${FONT}`; c.fillText('DM7', 60, 205); c.textAlign = 'center'; } }); }
  { const p = P(29.3, 91.8); lcd(top, 'xedisplay', p[0], p[1], [['BRIGHTNESS', 'BANK', 'A'], ['BRIGHTNESS', 'BANK', 'B'], ['PREV', '', 'DEC RECALL'], ['GO', '', 'INC RECALL']], [TEAL, TEAL, '#5b9dff', '#ff5a44']); }
  /* ---- knobs, faders, joystick, jog wheel ---- */
  many(panel, 'xknob', [...NX.map(x => [x, 169]), ...NX.map(x => [x, 112.6])], enc, { turn: 1, press: 0, zoom: 5, ...pz });
  many(panel, 'xlevel', LX.map(x => [x, 77.5]), [S(lathe([[0, 0], [7, 0], [6.8, 2], [5.9, 3], [0, 3]], pl('#181818'))), S(k.plate(scal(5.9, 14, .6), 14 * U, pl('#121212'), .5 * U), null, 3 * U), { geo: (g => (g.rotateZ(-.78 * 1), g))((() => { const b = k.box(.8 * U, 4.6 * U, .3 * U, '#fff').geometry; b.translate(0, -2.8 * U, 0); return b; })()), mat: new T.MeshBasicMaterial({ color: '#eeeeee' }), z: 17.1 * U, ink: 1 }], { turn: 1, press: 0, zoom: 5, ...pz });
  many(top, 'xpanknob', [P(XE[0], 260)], enc, { turn: 1, press: 0, zoom: 4.5, ...tz });
  { const ch = metal('#d9dcdc', .2, 1); many(top, 'xstick', [P(61.3, 288)], [S(k.rbox(14.5 * U, 14.5 * U, .02, 2.6 * U, pl('#0c0c0c'), .006)), S(k.cyl(3 * U, 8 * U, pl('#161616')), null, .02), S(lathe([[0, 0], [4.3, 0], [4.7, 1], [4.7, 9.5], [3.9, 10.6], [0, 10.6]], ch), null, 7.4 * U)], { press: 0, zoom: 4.5, ...tz }); }
  many(top, null, XF.map(x => P(x - 1.5, 127.5)), [S(k.rbox(3 * U, 113 * U, .008, 1 * U, pl('#040404'), .001))]); many(top, 'xfader', XF.map(x => P(x - 1.5, 153.5)), capLayers('#b3262a'), { zoom: 6, press: 0, ...tz });
  many(top, 'xjog', [P(47.2, 147)], [S(k.cyl(31.4 * U, 2 * U, pl('#0a0a0a'))), S(lathe([[28.8, 0], [28.8, 5.5], [27.6, 8], [24.6, 9.4], [22.6, 9.2], [21.4, 8], [18, 7.4], [0, 7.2]], metal('#b9bdbf', .32, .9), 72), null, 2 * U)], { turn: 1, press: 0, zoom: 6, ...tz });
  /* ---- rear ---- */
  const rz = { press: 0, zoom: 5, z: .003, n: [0, 0, 1] }, screws = [S(k.cyl(2.4 * U, .02, metal('#565656', .5))), S(k.box(3 * U, .55 * U, .002, '#000'), pl('#000000'), .02), S(k.box(.55 * U, 3 * U, .002, '#000'), pl('#000000'), .02)];
  sheet(rearUp, -90, 0, 90, 139.4, 8, p => p.fill('#3d3d3d', -95, 0, 95, 141), { g: 1.15 });
  sheet(rearLow, -90, 3, 90, 94, 9, p => { p.fill('#2b2b2b', -95, 0, 95, 95); const b = (x0, x1, y0, y1) => p.box(WH, -x1, y0, -x0, y1, 1.6, .45), t = (s, x, y, z = 2.9) => p.text(s, -x, y, z, WH);
    b(32, 84.7, 8, 90); t('I', 73.2, 85, 3.6); t('⏻', 73.2, 56.7, 3.6); b(-2.2, 30.3, 8, 48.2); p.fill('#2b2b2b', -23, 46, 5.5 - 0, 50); p.fill('#2b2b2b', -24, 47, -4, 49.5); t('EXT DC', 14, 48.2, 3.2); t('INPUT', 14, 43.8, 3.2); t('1P:GND', 14, 14.4, 2.6); t('4P:+24V', 14, 10.4, 2.6); p.line(WH, .45, [2.2 - 14 + 8, 48.2], [2.2, 48.2]);
    b(-81, -6.7, 8, 39.6); { const x = 43.8; p.fill('#2b2b2b', x - 7, 37, x + 7, 42); p.fill(WH, x - 1.7, 38.6, x + 1.7, 41); p.fill(WH, x - 5.6, 34.4, x - 2.2, 36.8); p.fill(WH, x + 2.2, 34.4, x + 5.6, 36.8); p.line(WH, .4, [x - 5.4, 37.8], [x + 5.4, 37.8]); }
    t('MIXER ACCESSORY', -63.8, 86, 2.8); t('MODEL CTL-DM7', -61.4, 81.8, 2.8); t('INPUT : 20W', 14.7, 55, 2.8); p.line(WH, .5, [-25.8, 58.6], [-20, 68.4], [-14.2, 58.6], [-25.8, 58.6]); t('!', 20, 62, 4.4); }, { g: 1.15 });
  k.put(rearLow, k.box(180 * U, .9 * U, .006, pl('#141414')), 0, 94 * U, 0);
  many(rearLow, 'xac', [R(57.7, 30.7)], iecLayers(), rz); many(rearLow, 'xpower', [R(57.7, 71)], rockerLayers(), { ...rz, press: 1 }); many(rearLow, 'xdc', [R(14, 29)], xlr(4), rz);
  many(rearLow, 'xnet', [R(-56, 24.6), R(-30.6, 24.6)], [S(k.frame(17 * U, 15.4 * U, .045, 1.2 * U, .8 * U, metal('#d2d2cc'))), S(k.box(14.6 * U, 13 * U, .008, pl('#050505'))), S(k.box(9 * U, 1.6 * U, .02, metal('#d9b45a')), null, 0, 0, 4.6 * U), S(k.box(5 * U, 2.4 * U, .024, metal('#a8a8a4')), null, 0, 0, -5 * U)], rz);
  many(rearLow, 'xground', [R(14, 75.4)], [S(k.ring(5.2 * U, 4.6 * U, .004, pl('#d6d6d6'))), S(k.cyl(3.7 * U, .06, metal('#5a5a5a', .45))), S(k.box(5 * U, .9 * U, .002, '#000'), pl('#000000'), .06), S(k.box(.9 * U, 5 * U, .002, '#000'), pl('#000000'), .06)], { ...rz, zoom: 4 });
  many(rearLow, null, [[35.8, 21], [79.5, 21], [35.8, 56], [79.5, 56], [35.8, 85], [79.5, 85], [-11.4, 21.6], [-76, 21.6], [3.6, 19.4], [23.6, 39.4]].map(p => R(...p)), screws, { z: .003 });
  k.part('xfan', fan(rearUp, RU(0, 142.6)), { ...rz, zoom: 6 }); many(rearUp, null, [-54.2, 54.2].map(x => RU(x, 224)), screws, { z: .003 }); many(rearUp, null, [-77.8, 77.8].map(x => RU(x, 184.5)), [S(k.cyl(2.4 * U, .004, pl('#020202')))], { z: .003 });
  unsure(scene, 'height of knobs and keys', 0, 1.5, 3.45, [0, 1, 0], 2); unsure(scene, 'details of the side plate', 1.25, 1.2, 0, [1, 0, 0], 2.2); unsure(scene, 'details of the side plate', -1.25, 1.2, 0, [-1, 0, 0], 2.2); unsure(scene, 'underside', 0, -.05, 0, [0, -1, 0], 2);
}
