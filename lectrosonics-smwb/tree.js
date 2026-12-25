/* Menus of the SMWB: manual pages 5 to 13. */
const SMF = { base: { 470: 470.1, 19: 486.4, 20: 512 }, get: S => Math.round((SMF.base[S.b] + S.q * .025) * 1000) / 1000, hex: S => { const h = Math.floor(S.q / 4), r = S.q % 4; return S.v.step == 0 && r ? '**' : h.toString(16).toUpperCase().padStart(2, '0'); }, fr: S => ['', '1/4', '1/2', '3/4'][S.v.step == 1 ? S.q % 4 : 0],
  add(S, n) { const B = ['470', '19', '20'], max = { 470: 1020, 19: 1020, 20: 1023 }; let q = S.q + n, i = B.indexOf(S.b); if (q > max[S.b]) { if (i == 2) return; const f = SMF.base[S.b] + q * .025; i = i == 0 ? 1 : 2; q = Math.round((f - SMF.base[B[i]]) / .025); if (q < 0) q = 0; } if (q < 0) { if (i == 0) return; const f = SMF.base[S.b] + q * .025; i--; q = Math.round((f - SMF.base[B[i]]) / .025); if (q > 1020) q = 1020; if (q < 0) return; } S.b = B[i]; S.q = q; } };
const SMMAIN = () => [
  { id: 'files', n: 'Files', k: 'files', p: [8, 10], t: 'Shows the recordings on the microSDHC card.' },
  { id: 'format', n: 'Format', h: 'Format?', h2: '(erases)', k: 'fmt', o: ['No', 'Yes'], d: 0, p: [8, 11], t: 'Prepares the card for recording. This erases everything on it.' },
  { id: 'record', n: 'Record', sw: 'Stop', k: 'a', p: [7, 8], t: 'Starts a recording on the card. While it records, the transmitter sends no audio to the receiver. The same line then says Stop.', act: (S, X) => X.record(!S.rec) },
  { id: 'gain', n: 'Gain', k: 'n', meter: 1, o: Array.from({ length: 45 }, (_, i) => String(i)), d: 25, opts: 'A range of 44 dB', p: [8, 11], t: 'Input level. Let the person speak at the loudest level and raise the gain until the −20 light starts to flicker red.' },
  { id: 'freq', n: 'Freq.', k: 'freq', opts: 'Block, hex code, MHz, kHz', p: [8, 11, 12], t: 'The transmitting frequency. MENU/SEL chooses one of four fields.' },
  { id: 'roll', n: 'Rolloff', k: 'n', o: ['35 Hz', '50 Hz', '70 Hz', '100 Hz', '120 Hz', '150 Hz'], d: 2, opts: '35, 50, 70, 100, 120, 150 Hz', p: [8, 12], t: 'Takes away low sounds, such as rumble and wind.' },
  { id: 'compat', n: 'Compat', k: 'n', o: ['NA Hybr', 'Mode 3', '200 Mode', '100 Mode', 'Mode 6', 'Mode 7', 'IFB Mode'], d: 0, opts: 'NA Hybr, Mode 3, 200 Mode, 100 Mode, Mode 6, Mode 7, IFB Mode', p: [8, 12], t: 'Must match the receiver. NA Hybr sounds best, with a Digital Hybrid Wireless receiver.' },
  { id: 'step', n: 'StepSiz', k: 'r', o: ['100 kHz', '25 kHz'], d: 0, p: [8, 10, 13], t: 'The step in which you choose a frequency. A frequency that ends in .025, .050 or .075 needs 25 kHz.' },
  { id: 'phase', n: 'Phase', k: 'r', o: ['Pos.', 'Neg.'], d: 0, p: [8, 13], t: 'Turns the audio polarity around, for when you mix this microphone with others.' },
  { id: 'txp', n: 'TxPower', k: 'r', o: ['25 mW', '50 mW', '100 mW'], d: 1, p: [8, 13, 22], t: 'More power gives more range, but empties the battery sooner: 7.25 hours at 50 mW, 5.5 hours at 100 mW with one lithium battery.' },
  { id: 'name', n: 'Naming', k: 'r', o: ['Seq #', 'Clock'], d: 0, p: [8, 13], t: 'Names the recordings by number or by clock time.' },
  { id: 'sdi', n: 'SD Info', k: 'info', p: [8, 13], t: 'How full the card is, and how long you can still record.' },
  { id: 'def', n: 'Default', h2: 'settings', k: 'def', o: ['No', 'Yes'], d: 0, p: [8, 13], t: 'Back to the factory settings.' }];
const SMPOW = () => [
  { id: 'res', n: 'Resume', k: 'a', p: [6, 9], t: 'Goes back to the screen you came from.', act: (S, X) => X.home() },
  { id: 'poff', n: 'Pwr Off', k: 'a', p: [6, 9], t: 'Switches the transmitter off.', act: (S, X) => X.off() },
  { id: 'rf', n: 'Rf On?', k: 'r', o: ['No', 'Yes'], d: 1, p: [6, 9], t: 'Sends a radio signal, or not. In Standby the antenna sign blinks and has a line through it.', did: (S, v) => { if (!S.rec) S.rf = v; else S.rfw = v; } },
  { id: 'auto', n: 'AutoOn?', k: 'r', o: ['No', 'Yes'], d: 0, p: [6, 9], t: 'With Yes the transmitter switches on by itself after you change the battery.' },
  { id: 'rem', n: 'Remote', k: 'r', o: ['Enable', 'Ignore'], d: 0, p: [6, 9], t: 'Whether the transmitter listens to the remote control tones ("dweedle tones") of a phone app.' },
  { id: 'bat', n: 'BatType', k: 'r', o: ['Alk.', 'Lith.'], d: 1, p: [6, 9], t: 'The type of battery, so that the battery sign is right. The maker recommends lithium.' },
  { id: 'back', n: 'Backlit', k: 'r', o: ['On', '30 sec', '5 min'], d: 0, p: [6, 9], t: 'How long the display stays lit.' },
  { id: 'clk', n: 'Clock', k: 'clk', opts: 'Year, month, day, hour, minute', p: [6, 9], t: 'Sets the date and the time.' },
  { id: 'lock', n: 'Locked', h: 'Locked?', k: 'r', o: ['No', 'Yes'], d: 0, p: [9, 10], t: 'Nobody can change a setting by accident. While locked, only taking out the battery switches the transmitter off.' },
  { id: 'leds', n: 'LED Off', h: 'LEDs', k: 'r', o: ['On', 'Off'], d: 0, p: [9, 10], t: 'Switches the lights on the panel on or off. On the home screen, UP switches them on and DOWN off.', did: (S, v) => { S.led = v ? 0 : 1; } },
  { id: 'about', n: 'About', k: 'txt', L: [{ t: 'About', x: 0, y: 0 }, { t: 'SMWB', x: 0, y: 16 }, { t: 'v1.00', x: 0, y: 32 }], p: [6, 9], t: 'The model and the firmware version.' }];
const SMTABS = () => [...TXTABS([{ n: 'Main menu (MENU/SEL)', p: 8, ch: SMMAIN() }]), ...TXTABS([{ n: 'Power button menu', p: 9, ch: SMPOW() }])];
const SMC = { H: 64, ink: '#0d4a6e', bg: '#6cb9a8' }, SMHOME = S => { const h = SMF.hex(S), big = S.v.step == 0; return { L: [{ t: 'b ' + S.b, x: 0, y: 0 }, { t: h, x: 0, y: 16, d: big }, ...(SMF.fr(S) ? [{ t: SMF.fr(S), x: 18, y: 20, s: 1 }] : []), { t: SMF.get(S).toFixed(3), x: 0, y: 32 }], ant: S.rf || S.bl ? [40, 0] : 0, rf: S.rf, bat: [57, 17], ...(S.rec ? { rec: [47, 24] } : { stop: [44, 20] }), lv: S.lv }; };
const SMREST = () => ({ ...SMC, ...SMHOME({ b: '19', q: 696, v: { step: 0 }, rf: 1, lv: -8 }) });
