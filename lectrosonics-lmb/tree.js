/* Menus of the LMb: manual pages 6 to 11. Uses the frequency tables SMF of the SMWB (same band A1). */
const LTDOC = 'https://lectrosonics.com//wp-content/uploads/filr/3326/LMBman_ALL.pdf', LTSW = ['Power', 'Mute', 'TalkBk', '(none)'];
const LTMAIN = () => [
  { id: 'gain', n: 'Gain', k: 'n', meter: 1, o: Array.from({ length: 45 }, (_, i) => String(i)), d: 25, opts: 'A range of 44 dB', p: [9], t: 'Input level. Let the person speak at the loudest level and raise the gain until the −20 light starts to flicker red.' },
  { id: 'freq', n: 'Freq.', k: 'freq', opts: 'Block, hex code, MHz, kHz', p: [10], t: 'The transmitting frequency. MENU/SEL chooses one of four fields.' },
  { id: 'prog', n: 'ProgSw', k: 'n', o: LTSW, d: 1, opts: 'Power, Mute, TalkBk, (none)', p: [8], t: 'What the switch on top of the transmitter does.', os: ['The switch on top turns the power on and off.', 'The switch on top mutes the sound.', 'Sends the sound to another output of the receiver, for example to talk to the crew. For receivers with this function.', 'The switch on top does nothing.'], did: S => { S.sw = 0; } },
  { id: 'compat', n: 'Compat', k: 'n', o: ['Nu Hybrid', 'Mode 3', 'IFB Mode'], d: 0, opts: 'LMb: Nu Hybrid, Mode 3, IFB. E01: Digital Hybrid, IFB. E06 and X: Digital Hybrid, 100, 200, Mode 3, 6, 7 and IFB', p: [9, 18], t: 'Must match the receiver.', os: ['The best sound, with a Digital Hybrid Wireless receiver. If the receiver does not have it, set that to EU Dig. Hybrid.', 'For some receivers of other brands. Ask the factory.', 'For the analog receivers IFBR1 and IFBR1a.'] },
  { id: 'step', n: 'StepSiz', k: 'r', o: ['100 kHz', '25 kHz'], d: 0, p: [7], t: 'The step in which you choose a frequency. A frequency that ends in .025, .050 or .075 needs 25 kHz.' },
  { id: 'phase', n: 'Phase', k: 'r', o: ['Pos.', 'Neg.'], d: 0, p: [11], t: 'Turns the audio polarity around, for when you mix this microphone with others.' },
  { id: 'lock', n: 'Locked', h: 'Locked?', k: 'r', o: ['No', 'Yes'], d: 0, p: [7], t: 'Nobody can change a setting by accident. You can still look through the menus, use the switch on top and switch off with the power menu.' },
  { id: 'back', n: 'Backlit', k: 'r', o: ['On', '30 sec', '5 min'], d: 0, p: [11], t: 'How long the display stays lit.' },
  { id: 'rf', n: 'Rf On?', k: 'r', o: ['No', 'Yes'], d: 1, p: [7, 11], t: 'Sends a radio signal, or not. In standby the antenna sign blinks and has a line through it.', did: (S, v) => { S.rf = v; } },
  { id: 'bat', n: 'BatType', k: 'r', o: ['Alk.', 'Lith.'], d: 1, p: [11], t: 'The type of battery, so that the battery sign is right.' },
  { id: 'def', n: 'Default', k: 'def', o: ['No', 'Yes'], d: 0, p: [11], t: 'Back to the factory settings.' }];
const LTPOW = () => [
  { id: 'res', n: 'Resume', k: 'a', p: [7], t: 'Goes back to the screen you came from.', act: (S, X) => X.home() },
  { id: 'poff', n: 'Pwr Off', k: 'a', p: [7], t: 'Switches the transmitter off.', act: (S, X) => X.off() },
  { id: 'rf2', n: 'Rf On?', k: 'a', p: [7], t: 'Opens the question whether to send a radio signal.', act: (S, X) => X.go('rf') },
  { id: 'auto', n: 'AutoOn?', k: 'r', o: ['No', 'Yes'], d: 0, p: [7], t: 'With Yes the transmitter switches on by itself after a power failure or with fresh batteries.' },
  { id: 'back2', n: 'Backlit', k: 'a', p: [7], t: 'Opens the setting for how long the display stays lit.', act: (S, X) => X.go('back') },
  { id: 'leds', n: 'LED Off', k: 'r', o: ['Normal', 'Dark'], d: 0, p: [7], t: 'Normal: the lights are on. Dark: they are off.', did: (S, v) => { S.led = v ? 0 : 1; } },
  { id: 'about', n: 'About', k: 'txt', L: [{ t: 'LMB', x: 0, y: 0 }, { t: 'V6.00', x: 0, y: 16 }, { t: 'Band A1', x: 0, y: 32 }, { t: 'Nu', x: -1, y: 48 }, { t: 'Hybrid', x: 17, y: 48 }], p: [6, 7], t: 'The firmware version.' }];
const LTTABS = () => { const a = TXTABS([{ n: 'Main menu (MENU/SEL)', p: 7, ch: LTMAIN() }]), b = TXTABS([{ n: 'Power button menu', p: 7, ch: LTPOW() }]); b[0].items.push({ n: 'Blk606?', p: [7], what: 'Only on the LMb/E01 for bands B1 and C1: Legacy makes the transmitter work with older receivers of block 606. This copy does not have it.' }); return [...a, ...b]; };
const LTC = { H: 64, ink: '#17469c', bg: '#8dbbea' }, LTHOME = S => { const big = S.v.step == 0, b = LTSW[S.v.prog], w = b == 'TalkBk' ? 'TB' : b == 'Mute' ? 'MUTE' : '', mu = S.sw && w == 'MUTE'; return { L: [{ t: 'b' + S.b.padStart(3), x: 0, y: 0 }, { t: SMF.hex(S), x: 0, y: 16, d: big }, ...(SMF.fr(S) ? [{ t: SMF.fr(S), x: 16, y: 20, s: 1 }] : []), { t: SMF.get(S).toFixed(3), x: 0, y: 32 }, ...(w ? [{ t: w, x: w == 'TB' ? 42 : 32, y: 21, n: 1, f: S.sw }] : []), ...(mu && S.bl ? [{ t: '<-MUTE->', x: 0, y: 48 }] : [])], ant: S.rf || S.bl ? [40, 0] : 0, rf: S.rf, bat: [58, 17], ...(mu ? {} : { lv: S.lv }) }; };
const LTREST = () => ({ ...LTC, ...LTHOME({ b: '19', q: 324, v: { step: 0, prog: 1 }, rf: 1, lv: -8 }) });
