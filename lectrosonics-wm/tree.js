/* Setup screens of the WM: manual pages 9 to 11. The values are those of the WM (US) model. */
const WMC = { ink: '#4a45b8', bg: '#a9a9dc', base: 486.4, q: 648, pU: 9, pD: 10, pbOn: 1, tapOff: 1,
  doc: 'https://lectrosonics.com//wp-content/uploads/filr/3373/WM_man_ALL.pdf',
  setU: [
    { id: 'cp', n: 'Compatibility mode', p: 9, d: 0, t: 'Must be the same as on the receiver. If a Lectrosonics receiver has no Nu Hybrid mode, set it to Euro Digital Hybrid Wireless (EU Dig. Hybrid).', o: [['CP NU Hybr', 'Nu Hybrid. The manual does not picture this screen, so it stands here in plain letters', 1], ['CP IFb', 'IFB Series'], ['CP   3', 'Mode 3, ask the factory']] },
    { id: 'ph', n: 'Input type', p: 9, d: 3, t: 'What is connected. 4 volts is typical for most lavalier microphones, 2 volts for some, such as the Countryman B6 and E6.', o: [['L InE', 'line level, no supply voltage'], ['PH oFF', 'dynamic microphone, no supply voltage'], ['PH   2', '2 volts for an electret microphone'], ['PH   4', '4 volts for an electret microphone']] },
    { id: 'pr', n: 'Output power', p: [9, 20], d: 1, t: 'More power gives more range, less power a longer battery life. With two AA batteries: 13 hours at 50 mW, 10 hours and 45 minutes at 100 mW.', o: [['Pr  50', '50 mW'], ['Pr 100', '100 mW'], ['Pr 250', '250 mW']] },
    { id: 'bl', n: 'Backlight', p: 9, d: 2, t: 'How long the display stays lit after you press a button.', o: [['bL   5', '5 minutes'], ['bL  30', '30 seconds'], ['bL  on', 'always on']] },
    { id: 'stp', n: 'Frequency step', p: 10, d: 0, t: 'A frequency that ends in .025, .050 or .075 needs the 25 kHz step.', o: [['StP100', '100 kHz'], ['StP 25', '25 kHz']] }],
  setD: [
    { id: 'rc', n: 'Remote control', p: 10, d: 1, t: 'Whether the transmitter listens to the tones of a phone app such as LectroRM.', o: [['rc  on', 'on'], ['rc oFF', 'off']] },
    { id: 'pb', n: 'Auto power restore', p: 10, d: 0, t: 'For after a battery change. When it is on, a short press of AUDIO and FREQ starts the transmitter again, with its radio signal.', o: [['PbAC 0', 'off'], ['PbAC 1', 'on']] },
    { id: 'at', n: 'Audio mute', p: [10, 11], d: 1, t: 'Makes a mute button of AUDIO: a short press mutes the sound, the next press brings it back. For the US version from firmware 2.6.', o: [['At  on', 'on'], ['At oFF', 'off']] }] };
const WMTABS = SEGTABS(WMC, { p: 11, items: [
  { n: 'Aud', what: 'Input gain. Hold AUDIO and press UP or DOWN until −20 flickers red on the louder words.', opts: 'A range of 44 dB', p: [12], go: 'gain' },
  { n: 'LF', what: 'Low frequency roll-off: takes away sound below this frequency. Set it before the gain. Hold AUDIO and press UP or DOWN.', opts: '35, 50, 70, 100, 120, 150 Hz', p: [12], go: 'roll' },
  { n: 'Frequency in MHz', what: 'Press FREQ. Hold FREQ and press UP or DOWN to change it.', opts: '256 steps of 100 kHz in one block; also 25 kHz steps', p: [5, 11], go: 'freq' },
  { n: 'CH', what: 'The same frequency as a two-digit hex code, like the switches on older Lectrosonics transmitters. Press FREQ again.', opts: '00 to FF', p: [11], go: 'hex' },
  { n: 'rF OFF', what: 'Standby: everything can be set, without a radio signal.', p: [8], go: 'rf' },
  { n: 'Loc', what: 'The buttons are locked. You can look, but not change anything or switch off.', p: [8], go: 'lock' }] });
