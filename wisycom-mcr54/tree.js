/* Menus of the MCR54, manual pages 9 to 21 (printed numbers). o = values, d = place of the example value, u = unit, k = special screen, rx = every receiver has its own */
const rng = (a, b, st = 1) => Array.from({ length: Math.round(Math.abs(b - a) / st) + 1 }, (_, i) => String(a < b ? a + i * st : a - i * st));
const PR = Array.from({ length: 16 }, (_, i) => 'U' + String(i + 1).padStart(2, '0') + '-Preset' + (i + 1)), PT = ['T', 'T+', 'T-', 'OFF'];
const WYRX = [
  { id: 'name', n: 'Name', k: 'name', p: [10], opts: 'Up to 12 characters', t: 'Name of the receiver. After a sync the transmitter shows the same name, when its NAME function is on.' },
  { id: 'freq', n: 'Frequency', k: 'freq', p: [8, 10], opts: 'Group, channel, and MHz in steps of 5 kHz', t: 'Choose the channel, the group, or the frequency itself. A padlock means that the frequency of this channel cannot be changed.' },
  { id: 'mod', n: 'Ch. Mod', o: ['Wide', 'Narrow'], d: 0, p: [4, 10], t: 'Wide for normal transmitters, Narrow for high density. A sync sends this choice to the transmitter.' },
  { id: 'comp', n: 'Compand', o: ['ENS Wisy', 'ENC Wisy', 'ENR Wisy', 'ENR-1.2', 'ENC-1.2'], d: 2, p: [10, 11], t: 'Must be the same as in the transmitter. ENS: voice and music. ENR: least noise, for loud places. ENC: best sound, for quiet places. The 1.2 types are for cameras that take a smaller signal: set ENR or ENC in the transmitter.' },
  { id: 'sq', n: 'Sq. mode', o: ['User', 'Normal', 'LongRange'], d: 1, p: [11], t: 'When the receiver mutes itself. Normal: 6 dBµV and tone squelch on. LongRange: 3 dBµV and tone squelch off. User: your own values, set in Wisycom Manager.' },
  { id: 'audio', n: 'Audio', p: [10, 12], t: 'Output levels, push-to-talk, phase and the test tone of this receiver.', c: [
    { id: 'aes', n: 'AES level', o: rng(-30, 0), d: 30, u: 'dBFS', p: [12], t: 'Highest level of the digital AES3 output.' },
    { id: 'base', n: 'Base level', o: rng(-24, 18), d: 42, u: 'dBu', p: [12], t: 'Highest level of the analog outputs on the rear panel.' },
    { id: 'top', n: 'Top level', o: rng(-24, 18), d: 42, u: 'dBu', p: [12], t: 'Highest level of the analog output beside the display.' },
    { id: 'ptt', n: 'PTT', o: ['No', 'Yes'], d: 0, p: [10, 12], t: 'Lets the talk button of the transmitter switch the outputs.' },
    { id: 'pttb', n: 'PTT Base', o: PT, d: 0, p: [12], t: 'T: always on. T+: on while the talk button is pressed. T−: off while it is pressed. OFF: always off.' },
    { id: 'pttt', n: 'PTT Top', o: PT, d: 0, p: [12], t: 'T: always on. T+: on while the talk button is pressed. T−: off while it is pressed. OFF: always off.' },
    { id: 'phase', n: 'Phase', o: ['0', '180'], d: 0, u: '°', p: [12], t: 'Turns the audio polarity around.' },
    { id: 'cal', n: 'Cal. Tone', p: [12], t: 'A test tone on the outputs, to match the level of the next device.', c: [
      { id: 'tone', n: 'Cal. Tone', o: ['OFF', 'ON'], d: 0, p: [12], t: 'The light of this receiver turns blue while the tone sounds.' },
      { id: 'tonef', n: 'Frequency', o: ['400', '600', '1000'], d: 2, u: 'Hz', p: [12], t: 'Pitch of the test tone.' },
      { id: 'tonel', n: 'Level', o: rng(-30, 0), d: 30, u: 'dB', p: [12], t: 'Level of the test tone, compared with the highest output level.' }] }] },
  { id: 'sync', n: 'Sync', k: 'sync', p: [13], t: 'Sends the settings of this receiver to a transmitter through the infrared window. Switch on infrared in the transmitter first.' }];
const WYSET = [
  { id: 'act', n: 'Active RXs', p: [14], t: 'Switches each receiver on or off.', c: [1, 2, 3, 4].map(i => ({ id: 'act' + i, n: 'RX' + i, o: ['OFF', 'ON'], d: 1, p: [13, 14], t: 'A receiver that is off shows OFF, and its light is dark.' })) },
  { id: 'bt', n: 'BT', p: [13, 14], t: 'Bluetooth, for the Wisycom Manager program.', c: [
    { id: 'bton', n: 'Power on', o: ['No', 'Yes'], d: 0, p: [13], t: 'Bluetooth on or off. The BT light is blue.' },
    { id: 'btpair', n: 'Pairing', o: ['No', 'Yes'], d: 0, p: [14], t: 'Pairs a phone, tablet or computer. Only a paired device can change settings; others just see information.' },
    { id: 'btpass', n: 'Passcode', o: ['No', 'Yes'], d: 0, p: [14], t: 'Asks for a password.' },
    { id: 'btres', n: 'Reset Dev.', k: 'ask', q: ['Reset', 'devices'], p: [14], t: 'Forgets all paired devices.' }] },
  { id: 'route', n: 'Audio Route', p: [14], t: 'Which receivers come out of each connector, analog (A) or digital AES3 (D). This is the choice with the BPA54 rear panel.', c: [
    { id: 'rb1', n: 'Base#1', o: ['A1,A2', 'D1-D4'], d: 0, p: [14], t: 'Rear connector RX1-2. Digital carries all four receivers. Not digital here and on TOP at the same time.' },
    { id: 'rb2', n: 'Base#2', o: ['A3,A4'], d: 0, p: [14], t: 'Rear connector RX3-4. Always receivers 3 and 4, analog.' },
    { id: 'rt', n: 'TOP', o: ['A1,A2', 'A3,A4', 'D1-D4'], d: 0, p: [14], t: 'Connector beside the display. Digital is possible when Base#1 is analog.' }] },
  { id: 'hp', n: 'Headphones', p: [17], t: 'What you hear in the headphones, and how loud.', c: [
    { id: 'hpv', n: 'Volume', o: rng(-24, 12), d: 24, u: 'dB', p: [13, 17], t: 'The menu table says −24 to +12 dB. The text on page 17 says 0 to −24.' },
    { id: 'hps', n: 'RX select', o: ['RX1', 'RX2', 'RX3', 'RX4'], d: 0, p: [17], t: 'The receiver that you hear.' }] },
  { id: 'disp', n: 'Display', p: [17], t: 'Lights, brightness and when the display goes dark.', c: [
    { id: 'led', n: 'Led mode', o: ['Full', 'Alarms', 'OFF'], d: 0, p: [17], t: 'Alarms: only the red warnings light up.' },
    { id: 'bri', n: 'Brightn.', o: rng(0, 5), d: 5, p: [13], t: 'Brightness of the display.' },
    { id: 'low', n: 'LOW', o: rng(5, 60, 5), d: 5, u: 's', p: [13, 17], t: 'After this time the display dims. After the same time again it returns to the status screen.' },
    { id: 'doff', n: 'OFF', o: [...rng(10, 120, 10), 'OFF'], d: 12, u: 's', p: [13, 17], t: 'After this time the display goes dark. OFF: it never does.' }] },
  { id: 'code', n: 'Act. code', k: 'info', v: '', p: [17], t: 'Here you type the code for an extra compander. The manual does not show this screen, so the copy stops here.' },
  { id: 'lock', n: 'Panel lock', o: ['No', 'Yes'], d: 0, p: [17], t: 'You can still open the menus and read the settings, but not change them.' },
  { id: 'fn', n: 'fn menu', o: ['Audio', 'ActRX', 'BT'], d: 0, p: [17], t: 'What opens when you press the SCAN and SYNC buttons together: Audio Route, Active RXs or Bluetooth.' }];
const WYSCAN = [
  { id: 'now', n: 'Scan now', p: [18], t: 'Looks for an empty frequency.', c: [
    { id: 'sch', n: 'Channels', k: 'sch', p: [19], t: 'Measures the channels of one group, and puts the quietest first.' },
    { id: 'sfr', n: 'Freq.', k: 'sfr', p: [20], t: 'Measures a range that you choose, in the steps that you choose.' }] },
  { id: 'ssq', n: 'Squelch', o: ['OFF', ...'0 3 6 9 12 15 18 21 24 28 32 36 40 46'.split(' ')], d: 5, u: 'dBuV', p: [18, 19], t: 'The dotted line in the result. It helps you see what is too strong.' },
  { id: 'sbt', n: 'Button', o: ['Channels', 'Freq.'], d: 0, p: [18], t: 'Which scan starts when you hold the SCAN button.' },
  { id: 'last', n: 'View Last', k: 'last', p: [18], t: 'Shows the result of the last scan again.' }];
const inf = (id, n, v, t, p = [21]) => ({ id, n, k: 'info', v, t, p });
const WYINFO = [inf('i1', 'Supply', '12.0 V', 'The voltage on the rear connector. Example from the manual.'), inf('i2', 'Model', 'MCR54', 'Model of the device.'), inf('i3', 'Serial', '10900174', 'Serial number. Example from the manual.'), inf('i4', 'Range', '470--960', 'Lowest and highest frequency of this band version.'), inf('i5', 'Antenna', 'BLACK', 'Colour of the antennas that fit. Example from the manual.'), inf('i6', 'Base', 'BPA54', 'Rear panel that is fitted: BPA54, BPA54-SX, BPA54-IK, MRK16 or NONE.'),
  { id: 'hw', n: 'HW', p: [21], t: 'Versions of the electronics.', c: [inf('h1', 'Country', 'EU', 'Country code.'), inf('h2', 'Main rev.', '00.08', 'Main board.'), inf('h3', 'Main opt.', '-', 'Option of the main board.'), inf('h4', 'RF rev.', '01.02', 'Radio board.'), inf('h5', 'Panel rev.', '00.01', 'Front panel board.')] },
  { id: 'fw', n: 'FW', p: [21], t: 'Versions of the software.', c: [inf('w1', 'Version:', 'v2.0', 'Firmware.'), inf('w2', 'BL:', 'v.1.0', 'Bootloader.'), inf('w3', 'DSP:', 'V1.1', 'Sound processor.')] },
  inf('i9', 'Diag.', '', 'Diagnostics. The manual gives no more details.'), inf('i10', 'Alarms', '0', 'Number of alarms. When there are any, MENU/SEL opens a list with a short text and an error code.')];
const WYROOT = [{ id: 'preset', n: 'Preset', p: [9], t: 'Keeps complete settings, up to 16.', c: [
    { id: 'pact', n: 'Active', k: 'info', v: '', p: [9], t: 'Shows which preset is in use.' }, { id: 'pload', n: 'Load', k: 'pload', o: PR, p: [9], t: 'Brings back one of the 16 presets.' }, { id: 'psave', n: 'Save', k: 'psave', o: PR, p: [9], t: 'Keeps the settings of now in one of the 16 presets.' }, { id: 'pfac', n: 'Factory', k: 'ask', q: ['Factory', 'reset'], p: [9], t: 'Back to the factory settings.' }] },
  ...[1, 2, 3, 4].map(i => ({ id: 'rx' + i, n: 'Edit RX' + i, rx: i, p: [10], t: 'All settings of receiver ' + i + '.', c: WYRX })),
  { id: 'set', n: 'Settings', p: [13], t: 'Settings for the whole receiver.', c: WYSET }, { id: 'scan', n: 'Scan', p: [18], t: 'Finds free frequencies.', c: WYSCAN }, { id: 'info', n: 'Info', p: [21], t: 'Voltage, model, versions and alarms.', c: WYINFO }];
