/* Setup screens of the SMQV: manual pages 8 and 9. */
const SQC = { ink: '#4a3fc0', bg: '#b9b6ec', base: 640, q: 176, pU: 8, pD: 9, freqSteps: 1, battAuto: 1, pbOn: 1,
  doc: 'https://www.adorama.com/col/productManuals/LESMQV19.pdf',
  setU: [
    { id: 'cp', n: 'Compatibility mode', p: 8, d: 3, t: 'Must be the same as on the receiver.', o: [['CP 100', '100 Series'], ['CP 200', '200 Series'], ['CP   3', 'Mode 3, ask the factory'], ['CP 400', '400 Series or Digital Hybrid Wireless'], ['CP IFb', 'IFB Series'], ['CP   6', 'Mode 6, ask the factory']] },
    { id: 'pr', n: 'Output power', p: [8, 23], d: 2, t: 'More power gives more range, less power a longer battery life: 14.5 hours at 50 mW, 14 at 100 mW and 7.5 at 250 mW with two lithium batteries.', o: [['Pr  50', '50 mW'], ['Pr 100', '100 mW'], ['Pr 250', '250 mW']] },
    { id: 'bl', n: 'Backlight', p: 8, d: 2, t: 'How long the display stays lit.', o: [['bL   5', '5 minutes'], ['bL  30', '30 seconds'], ['bL  on', 'always on']] }],
  setD: [
    { id: 'rc', n: 'Remote control', p: 9, d: 0, t: 'Whether the transmitter listens to the tones of the RM remote control. The factory setting is on.', o: [['rc  on', 'on'], ['rc oFF', 'off']] },
    { id: 'pb', n: 'Power restore', p: 9, d: 0, t: 'For use with a battery eliminator. When it is on, the transmitter switches on as soon as it gets power, until you switch it off by hand.', o: [['PbAc 0', 'off'], ['PbAc 1', 'on']] }] };
const SQTABS = SEGTABS(SQC, { p: 9, items: [
  { n: 'Aud', what: 'Input gain. Hold AUDIO and press UP or DOWN. Set it so that −10 is green and −20 now and then flickers red.', opts: '0 to 44 dB', p: [9, 10], go: 'gain' },
  { n: 'LF', what: 'Takes away sound below this frequency. Press AUDIO again to get here, then hold AUDIO and press UP or DOWN.', opts: '35, 50, 70, 100, 120, 150 Hz', p: [9, 10], go: 'roll' },
  { n: 'Frequency in MHz', what: 'Press FREQ. Hold FREQ and press UP or DOWN for steps of 100 kHz.', opts: '256 frequencies in one block', p: [9, 10], go: 'freq' },
  { n: 'CH', what: 'The same frequency as a two-digit hex code, like the switches on older Lectrosonics gear. Press FREQ again.', opts: '00 to FF', p: [9, 10], go: 'hex' },
  { n: 'rF OFF', what: 'Standby: everything can be set, without a radio signal.', p: [8], go: 'rf' },
  { n: 'Loc', what: 'The buttons are locked. You can look, but not change anything or switch off.', p: [9, 10], go: 'lock' }] });
