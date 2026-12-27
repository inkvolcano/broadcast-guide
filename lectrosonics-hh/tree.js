/* Menus of the HH: manual pages 6 to 10. */
const HHF = { base: 614.4, get: S => HHF.base + S.q * .025, hex: S => Math.floor(S.q / 4).toString(16).toUpperCase().padStart(2, '0'), fr: S => ['', '1/4', '1/2', '3/4'][S.q % 4] };
const HHDOC = 'https://lectrosonics.com//wp-content/uploads/filr/6931/hhman.pdf';
const HHBTN = ['TalkBk', 'Power', 'Cough', 'Mute', '(none)'];
const HHMAIN = () => [
  { id: 'gain', n: 'Gain', k: 'n', meter: 1, o: Array.from({ length: 46 }, (_, i) => String(i)), d: 25, opts: '0 to 45 dB', p: [8, 9, 14], t: 'Input level. Let the person speak at the loudest level and set the gain so that the −20 light just turns red on the loudest peaks.' },
  { id: 'freq', n: 'Freq.', k: 'freq', opts: 'Hex code and MHz', p: [4, 8], t: 'The transmitting frequency. UP and DOWN go through one block of 25.6 MHz. It must be the same as on the receiver.' },
  { id: 'btn', n: 'Button', k: 'btn', o: HHBTN, d: 0, opts: 'TalkBk, Power, Cough, Mute, (none)', p: [8, 10], t: 'What the side button on the housing does.', os: ['Push to talk: while you press the side button, the sound goes to another channel of the receiver. For a receiver with this function, such as the Venue, and only in Hybrid mode.', 'The side button switches the power on and off. Hold it until the countdown ends.', 'The sound is muted while you press the side button.', 'Each press of the side button mutes the sound or brings it back. It works with every receiver.', 'The side button does nothing.'] },
  { id: 'roll', n: 'Rolloff', k: 'n', o: ['35 Hz', '50 Hz', '70 Hz', '100 Hz', '125 Hz'], d: 2, opts: '35, 50, 70, 100, 125 Hz', p: [8], t: 'Takes away low sounds, such as handling noise. Set it by ear.' },
  { id: 'compat', n: 'Compat', k: 'n', o: ['Hybrid', 'Mode 3', '200 Mode', '100 Mode', 'Mode 6', 'IFB Mode'], d: 0, opts: 'Hybrid, Mode 3, 200 Mode, 100 Mode, Mode 6, IFB Mode', p: [8], t: 'Must match the receiver.', os: ['For Digital Hybrid receivers.', 'For another brand. Ask the factory.', 'For earlier Lectrosonics receivers.', 'For the 100 Series receivers.', 'For another brand. Ask the factory.', 'For Lectrosonics IFB receivers.'] },
  { id: 'tune', n: 'Tuning', k: 'r', o: ['100 kHz', '25 kHz'], d: 0, p: [8], t: 'The step in which you choose a frequency. Lectrosonics systems use 100 kHz. In the 25 kHz mode the hex code on the main window is smaller, with a fraction beside it.', did: (S, v) => { if (!v) S.q -= S.q % 4; } },
  { id: 'txp', n: 'TxPower', k: 'r', o: ['50 mW', '100 mW'], d: 1, p: [8, 14], t: '100 mW gives more range. 50 mW makes the batteries last a little longer.' },
  { id: 'phase', n: 'Phase', k: 'r', o: ['Pos', 'Neg'], d: 0, p: [9], t: 'Turns the audio polarity around, to match other microphones.' },
  { id: 'back', n: 'Backlgt', k: 'r', o: ['On', '30 sec', '5 min'], d: 1, p: [9], t: 'How long the display stays lit after you press a button on the control panel.' },
  { id: 'rf', n: 'Rf On?', k: 'r', o: ['No', 'Yes'], d: 1, p: [9], t: 'Switches the radio signal on or off. Useful after you set up the transmitter in standby.', did: (S, v) => { S.rf = v; } },
  { id: 'def', n: 'Default', k: 'def', o: ['No', 'Yes'], d: 0, p: [9], t: 'Back to the factory settings.' }];
const HHPOW = () => [
  { id: 'res', n: 'Resume', k: 'a', p: [7], t: 'Goes on as before.', act: (S, X) => X.home() },
  { id: 'rf2', n: 'Rf On?', k: 'a', p: [7, 9], t: 'Opens the question whether to send a radio signal.', act: (S, X) => X.go('rf') },
  { id: 'poff', n: 'Pwr Off?', k: 'a', p: [7], t: 'Switches the transmitter off.', act: (S, X) => X.off() }];
const HHTABS = () => [...TXTABS([{ n: 'Main menu (MENU/SEL)', p: 7, ch: HHMAIN() }]), ...TXTABS([{ n: 'Power button menu', p: 7, ch: HHPOW() }])];
const HHC = { H: 64, ink: '#2b4a86', bg: '#a3c4cd' }, HHHOME = S => { const b = HHBTN[S.v.btn], q = S.v.tune == 1, w = b == 'TalkBk' ? 'TB' : b == 'Cough' || b == 'Mute' ? 'MUTE' : ''; return { L: [q ? { t: HHF.hex(S), x: 0, y: 10 } : { t: HHF.hex(S), x: 0, y: 0, dd: 1 }, ...(q && HHF.fr(S) ? [{ t: HHF.fr(S), x: 17, y: 14, s: 1 }] : []), { t: HHF.get(S).toFixed(3), x: 0, y: 32 }, ...(w && !(S.sideOn && w == 'MUTE' && !S.bl) ? [{ t: w, x: w == 'TB' ? 40 : 32, y: 20, n: 1, f: S.sideOn }] : []), ...(S.sideOn && w == 'MUTE' && S.bl ? [{ t: '<-MUTE->', x: 0, y: 48 }] : [])], ant: S.rf || S.bl ? [40, 0] : 0, rf: S.rf, bat: [58, 16], ...(S.sideOn && w == 'MUTE' ? {} : { lv: S.lv }) }; };
const HHREST = () => ({ ...HHC, ...HHHOME({ q: 900, v: { btn: 4, tune: 0 }, rf: 1, lv: -8 }) });
