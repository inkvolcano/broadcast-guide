/* Menus of the DBSM: manual pages 6 to 15. */
const DBC = { H: 64, ink: '#35c8ff', bg: '#0d0b14' };
const DBFR = S => (S.f / 40).toFixed(3), DBKEY = ['Universal: every Lectrosonics device with encryption has this key. Easy, but not as safe as a key of your own.', 'Shared: made once, and the transmitter may pass it on to other transmitters and receivers.', 'Standard: the usual level. The key can be handed out 256 times, then the receiver must make a new one.', 'Volatile: the safest. A key for one use. After the transmitter has been off it needs a new sync.'];
const DBWIPE = { id: 'wipe', n: 'WipeKey', h: 'WipeKey?', k: 'r', o: ['No', 'Yes'], d: 0, p: [14], t: 'Erases the key, so that the transmitter can take a new one. The line is only there with the key types Standard, Shared and Volatile.', need: (S, X) => { if (!S.v.ktype) S.v.ktype = 2; DBKT(S, S.v.ktype, X); } };
const DBKT = (S, v, X) => { const c = X.N.irk.ch, i = c.findIndex(e => e.id == 'wipe'); if (v && i < 0) { DBWIPE.up = X.N.irk; X.N.wipe = DBWIPE; c.push(DBWIPE); S.v.wipe = 0; } if (!v && i >= 0) c.splice(i, 1); };
const DBSYNC = (id, n, h, t) => ({ id, n, h, k: 'sync', p: [13], t });
const DBMAIN = () => [
  { id: 'input', n: 'Input', h: 'Input...', k: 'm', p: [8, 10], t: 'Gain, rolloff, polarity and the kind of source.', ch: [
    { id: 'gain', n: 'Gain', k: 'n', meter: 1, o: Array.from({ length: 52 }, (_, i) => String(i - 7)), d: 29, opts: '−7 to 44 dB', p: [8, 10, 28], t: 'Input level. Let the person speak at the loudest level and raise the gain until the −20 light starts to flicker red.' },
    { id: 'roll', n: 'Rolloff', k: 'n', o: ['20 Hz', '35 Hz', '50 Hz', '70 Hz', '100 Hz', '120 Hz', '150 Hz'], d: 3, opts: '20, 35, 50, 70, 100, 120, 150 Hz', p: [8, 10], t: 'Takes away low sounds, such as rumble and wind. Set it before the gain.' },
    { id: 'pol', n: 'Polarity', k: 'r', o: ['Normal', 'Invert'], d: 0, p: [8, 10], t: 'Turns the audio polarity around, for when you mix this microphone with others.' },
    { id: 'line', n: 'LineIn', k: 'r', o: ['Line', 'Instr.'], d: 0, p: [8, 11], t: 'The kind of signal on the input: line level or instrument.' }] },
  { id: 'xmit', n: 'Xmit', h: 'Xmit...', k: 'm', p: [8, 11], t: 'Frequency, power and the radio signal on or off.', ch: [
    { id: 'freq', n: 'Freq', k: 'freq', opts: 'MHz, kHz and group', p: [8, 11], t: 'The transmitting frequency. MENU/SEL chooses one of three fields.' },
    { id: 'txp', n: 'TxPower', k: 'txp', o: ['10 mW', '25 mW', '50 mW'], d: 1, opts: '10 mW, 25 mW, 50 mW; 2 mW in HDM mode', p: [8, 11, 28], t: 'More power gives more range, but empties the battery sooner: 7:25 hours at 10 mW, 6:35 at 25 mW, 4:45 at 50 mW with one lithium battery.' },
    { id: 'rfon', n: 'Rf On?', k: 'r', o: ['Yes', 'No'], d: 0, p: [8, 11], t: 'Sends a radio signal, or not. In Standby the antenna sign blinks and has a line through it.', did: (S, v) => { S.rf = v ? 0 : 1; } }] },
  { id: 'compat', n: 'Compat', k: 'r', o: ['D2', 'HDM'], d: 0, p: [8, 11], t: 'Must match the receiver. D2 is the standard mode. HDM takes half the space in the spectrum, 100 kHz, and always sends 2 mW.' },
  { id: 'sd', n: 'SDCard', h: 'SDCard...', k: 'm', p: [8, 11, 12], t: 'The recorder and the microSDHC card.', ch: [
    { id: 'record', n: 'Record', sw: 'Stop', k: 'a', p: [7, 8, 12], t: 'Starts a recording on the card. The same line then says Stop.', act: (S, X) => X.record(!S.rec) },
    { id: 'files', n: 'Files', k: 'files', p: [8, 12], t: 'Shows the recordings on the card.' },
    { id: 'takes', n: 'Takes', k: 'takes', p: [8, 12], t: 'Shows the recordings by scene and take. MENU/SEL shows the details of one.' },
    { id: 'sct', n: 'Sc&Take', k: 'sct', opts: 'Scene, take', p: [8, 12], t: 'Sets the scene and take number for the next recording. MENU/SEL changes between the two.' },
    { id: 'format', n: 'Format', k: 'r', o: ['No', 'Yes'], d: 0, p: [5, 8, 12], t: 'Prepares the card for recording. This erases everything on it.' },
    { id: 'name', n: 'Naming', k: 'r', o: ['Seq #', 'Clock', 'Sc&Tak'], d: 0, p: [8, 12], t: 'Names the recordings by number, by clock time, or by scene and take.' },
    { id: 'sdi', n: 'SD Info', k: 'info', p: [8, 12], t: 'How full the card is, how long you can still record and the name of the next file.' },
    { id: 'lgrp', n: 'LoadGrp', k: 'r', o: ['No', 'Yes'], d: 0, p: [8, 12], t: 'Loads a group of frequencies from the card.' },
    { id: 'sgrp', n: 'SaveGrp', k: 'r', o: ['No', 'Yes'], d: 0, p: [8, 12], t: 'Saves a group of frequencies on the card.' }] },
  { id: 'tc', n: 'TCode', h: 'TCode...', k: 'm', p: [9, 13], t: 'Timecode for the recordings.', ch: [
    { id: 'jam', n: 'TC Jam', k: 'jam', p: [9, 13, 16], t: 'Takes over the timecode. JAM NOW blinks; plug the timecode source into the microphone input with an adapter cable and it happens by itself.' },
    { id: 'rate', n: 'Fr. Rate', k: 'n', plain: 1, o: ['30', '29.97', '25', '24', '23.976', '30DF', '29.97DF'], d: 0, opts: '30, 29.97, 25, 24, 23.976, 30DF, 29.97DF', p: [9, 13], t: 'The frame rate of the timecode. You mostly look here to check which rate came in with the last jam.' },
    { id: 'uclk', n: 'Use Clk', k: 'txt', L: [{ t: 'LOADING', x: 0, y: 0 }, { t: 'TIMECODE', x: 0, y: 16 }, { t: 'FROM', x: 0, y: 32 }, { t: 'CLOCK', x: 0, y: 48 }], p: [9, 13], t: 'Uses the clock of the transmitter as timecode. Only when it does not have to match another source: this clock is not accurate enough for that.' }] },
  { id: 'irk', n: 'IR&Key', h: 'IR&Key...', k: 'm', p: [9, 13], t: 'Infrared sync with other devices, and encryption.', ch: [
    DBSYNC('sfr', 'SendFreq', 'SendFreq', 'Sends the frequency to another transmitter or receiver. Hold the infrared ports together.'),
    DBSYNC('sall', 'SendAll', 'SendAll', 'Sends frequency, transmitter name, talkback setting and compat mode to another device. It does not send the encryption key.'),
    DBSYNC('gfr', 'GetFrq', 'GetFrq', 'Takes the frequency over from another transmitter or receiver.'),
    DBSYNC('gall', 'GetAll', 'GetAll', 'Takes frequency, transmitter name, talkback setting and compat mode over from another device.'),
    { id: 'ktype', n: 'KeyType', k: 'n', plain: 1, o: ['Univrsal', 'Shared', 'Standard', 'Volatile'], os: DBKEY, d: 0, opts: 'Univrsal, Shared, Standard, Volatile', p: [9, 13, 14], t: 'The kind of encryption key. It must be the same as on the receiver. Then send the key from the receiver through the infrared port.', did: DBKT }] },
  { id: 'setup', n: 'Setup', h: 'Setup...', k: 'm', p: [9, 14, 15], t: 'Settings of the transmitter itself.', ch: [
    { id: 'auto', n: 'AutoOn?', k: 'r', o: ['No', 'Yes'], d: 1, p: [9, 14], t: 'With Yes the transmitter switches on by itself.' },
    { id: 'rem', n: 'Remote', k: 'r', o: ['Enable', 'Ignore'], d: 0, p: [9, 14, 26], t: 'Whether the transmitter listens to the remote control tones ("dweedle tones") of a phone app.' },
    { id: 'bat', n: 'BattType', k: 'r', o: ['Alk.', 'Lith.'], d: 1, p: [9, 14], t: 'The type of battery, so that the battery sign is right. The maker recommends lithium.' },
    { id: 'clk', n: 'Clock', k: 'clk', opts: 'Year, month, day, hour, minute', p: [9, 14], t: 'Sets the date and the time.' },
    { id: 'lock', n: 'Locked?', k: 'r', o: ['No', 'Yes'], d: 0, p: [9, 14, 15], t: 'Nobody can change a setting by accident. While locked, only taking out the battery switches the transmitter off.' },
    { id: 'disp', n: 'DispOff', h: 'DispOff?', k: 'r', o: ['On', '30 sec', '5 sec'], d: 0, p: [9, 15], t: 'The display always stays on, or goes off after 30 or 5 seconds.' },
    { id: 'leds', n: 'LED Off', h: 'LEDs', k: 'r', o: ['On', 'Off'], d: 0, p: [9, 15], t: 'Switches the lights on the panel on or off. On the home screen, UP switches them on and DOWN off.', did: (S, v) => { S.led = v ? 0 : 1; } },
    { id: 'def', n: 'Default', h: 'Restore?', k: 'r', o: ['No', 'Yes'], d: 0, p: [9, 15], t: 'Back to the factory settings.' },
    { id: 'about', n: 'About', k: 'txt', L: [{ t: 'DBSM', x: 0, y: 0 }, { t: 'V 0.23', x: 8, y: 16 }, { t: '/0.20', x: 16, y: 32 }, { t: 'SN 1234', x: 8, y: 48 }], p: [9, 15], t: 'The model, the firmware and software version and the serial number.' }] }];
const DBTABS = () => { const M = DBMAIN(); M.find(e => e.id == 'irk').ch.push(DBWIPE); return M.flatMap(g => TXTABS([g])); };
/* home: h48 = the arrangement in the photo of the real display, 64 x 48 dots; the rest = the arrangement in the manual */
const DBHOME = S => { const i = { L: [{ t: DBFR(S), x: 3, y: 0 }], rf: S.rf, lv: S.lv }; return { ...i, ant: S.rf || S.bl ? [43, 19] : 0, bat: [4, 20], ...(S.rec ? { rec: [31, 23], L: [...i.L, { t: 'REC', x: 20, y: 29, s: 1 }] } : { stop: [28, 23] }), h48: { ant: S.rf || S.bl ? [43, 16] : 0, bat: [4, 17], ...(S.rec ? { rec: [31, 19], L: [...i.L, { t: 'REC', x: 20, y: 24, s: 1 }] } : { stop: [28, 20] }) } }; };
const DBREST = () => ({ ...DBC, ...DBHOME({ f: 516.2 * 40, rf: 1, lv: -8 }) });
