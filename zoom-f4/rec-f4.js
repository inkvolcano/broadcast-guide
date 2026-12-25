/* What is on the practice display of the F4. */
window.REC = {
  name: 'F4', doc: 'https://www.zoom.co.jp/sites/default/files/products/downloads/pdfs/E_F4.pdf', w: 128, h: 64, px: 7, rows: 5, tree: F4_TREE, menuPage: 11, offPage: 17, draw: (c, W, H, v) => F4_DRAW(c, W, H, v), tap: { y: 10, h: 9, foot: 57 },
  hello: ['Turn the selection encoder or press a button', 'This is a working copy of the display. It has no sound. Screens with meters and knobs are the manual’s own pictures.', 11],
  state: { arm: [1, 0, 1, 1, 0, 0] },
  home: [{ pic: '065', t: 'Home screen: mixer, TRIM', s: 'The track knobs set the input level. Press the encoder to choose TRIM or FADER.', p: 27 }, { pic: '066', t: 'Home screen: mixer, FADER', s: 'The track knobs set what you hear. This does not change the recording.', p: 27 }, { pic: '021', t: 'Home screen: level meters', s: 'Turn the encoder on the home screen to come here. There are four of these views.', p: 12 }],
  foot: e => ['k'].includes(e.k) ? 'MENU:CANCEL' : 'MENU:RETURN', foot2: e => e.k == 'k' ? 'REW/FF:<-/->' : '', keyAt: (x, y, n) => { let b = -1, d = 9; for (let i = 0; i < n; i++) { const [a, c] = ZDOT.key(i), q = Math.hypot((x - a) / (i > 27 ? 3 : 1), y - c - 3); if (q < d) { d = q; b = i; } } return b; },
  dim: (e, get) => { const m = get('TIMECODE (TC)/Mode/Mode'); if (e.path == 'TIMECODE (TC)/Mode/Int Auto Mute') return !['Int Free Run', 'Int RTC Run'].includes(m) && m != 'Int Record Run'; if (/^TIMECODE \(TC\)\/Mode\/Ext/.test(e.path)) return !m.startsWith('Ext'); if (/^(INPUT\/Input Delay|OUTPUT\/Output Delay)$/.test(e.path)) return get('REC/PLAY/Sample Rate') == '192kHz'; return 0; },
  hide: (e, get) => e.path == 'OUTPUT/Fader' && !window.REC.viaOut,
  exec(e, api) { const r = e.a.split('>')[1]; if (r) { api.S.pop = r; api.say(e.n, 'The result as the manual shows it.', e.p[0]); return; } if (e.n == 'Factory Reset') { api.S.v = {}; api.W.st = []; api.S.on = 0; api.say('Factory Reset', 'All settings of this copy are back at their start values, and the recorder has switched off.', 146); return 0; } },
  acts: {
    out: a => { REC.viaOut = 1; a.go('OUTPUT'); a.say('OUTPUT button', 'Opens the output menu, with the line Fader on top. The recorder also shows meters of the outputs here.', 96); }, menu: a => { if (!a.W.on) REC.viaOut = 0; return 0; }, 'go:OUTPUT/Fader': (a, p) => { REC.viaOut = 1; a.go(p); },
    option: (a, f) => { if (f && f.e.n == 'FINDER') return a.go(f.sel ? 'FINDER/Take menu' : 'FINDER/SD card menu'); a.say('OPTION button', 'Opens more choices in the FINDER. On the home screen, hold it and press 1 to 4 for a shortcut.', 156); },
    pfl12: ['Track 1: PFL screen', 'You hear only this input. Here you set trim, fader, pan and everything else of this input. Press the button again to close it.', 72, '243'], in56: ['Tracks 5/6: PFL screen', 'Settings of input 5/6. Input can be Off, On or RTN (Monitor Only).', 25, '310'],
    ...Object.fromEntries([1, 2, 3, 4].map(i => ['t' + i, a => { const S = a.S; S.arm[i - 1] ^= 1; a.say('Track key ' + i, S.st == 'play' ? 'During playback this key mutes the track.' : S.arm[i - 1] ? 'Red: this input will be recorded.' : 'Off: this input will not be recorded.', S.st == 'play' ? 49 : 25); }])),
    link: a => a.say('Stereo link', 'Hold track key 1 and press track key 2. Tracks 1 and 2 become one stereo track. The same again undoes it.', 26),
    rec: a => { const S = a.S; if (!S.arm.some(q => q)) return a.say('No input is on', 'Press a track key first, so that it lights red.', 25); a.home(); S.st = 'rec'; a.say('Recording', 'The REC light is red and the counter runs. Press STOP to stop, or PLAY/PAUSE to pause and set a mark. The display picture stays the same, because the manual does not picture it during recording.', 29); },
    stop: a => { const S = a.S, was = S.st; a.home(); S.st = 'stop'; a.say(was == 'stop' ? 'STOP' : 'Stopped', 'Hold it to see the name of the next take. Hold it and press another button for a shortcut.', was == 'stop' ? 156 : 29); },
    stopH: a => a.say('Next take', 'While you hold STOP, the home screen shows the name and tracks of the next take.', 156),
    play: a => { const S = a.S; if (S.st == 'rec') return a.say('Pause & Mark', 'During recording this button pauses and sets a mark, unless you change it under PLAY Key Option.', 139); a.home(); S.st = 'play'; S.pop = '143'; a.say('Playback', 'Press the track keys to mute tracks. Press STOP to go back to the home screen.', 49); },
    rew: ['REW', 'Chooses the previous take or mark. Hold it during playback to search back.', 49], ff: ['FF', 'Chooses the next take or mark. Hold it during playback to search forward.', 49],
    rewH: ['Move to FALSE TAKE', 'Hold REW on the home screen when the last take was bad. Choose Yes to move it to the FALSE TAKE folder.', 39, '099'],
    tone: a => a.get('SLATE TONE/On/Off') == 'On' ? a.say('Slate tone', 'Sends the tone. Hold it for a second to keep the tone on, and press again to stop.', 118) : a.say('Slate tone', 'The button is locked in the menu.', 118),
    lr: ['L/R track volume', 'Hold OPTION and press the PFL key of track 3. Then turn the encoder.', 71, '241'], lock: a => { a.S.hold ^= 1; a.say(a.S.hold ? 'Track knobs locked' : 'Track knobs unlocked', 'Hold OPTION and press the PFL key of track 1.', 28); }
  },
  homePress: a => { a.S.h = a.S.h ? 0 : 1; const q = REC.home[a.S.h]; a.say(q.t, q.s, q.p); },
  led: S => ({ pw: S.on ? 'g' : '', rec: S.on && S.st == 'rec' ? 'r' : '', play: S.on && S.st == 'play' ? 'g' : '', hold: S.hold ? 1 : '', ...Object.fromEntries([1, 2, 3, 4].map(i => ['t' + i, S.on && S.arm[i - 1] ? S.st == 'play' ? 'g' : 'r' : ''])), pfl1: S.pop == '243' ? 'o' : '', t5: S.pop == '310' ? 'o' : '' }),
  keys: [['Selection encoder', [['enc-', '&#8634; Turn left'], ['enc', 'Press encoder'], ['enc+', 'Turn right &#8635;'], ['menu', 'MENU', 'menuH'], ['option', 'OPTION'], ['out', 'OUTPUT']]],
    ['Transport', [['rew', '&#9198; REW', 'rewH'], ['stop', '&#9209; STOP', 'stopH'], ['ff', 'FF &#9197;'], ['play', '&#9654;/II', '', 'play', 'Play or pause'], ['rec', '&#9210; REC', '', 'rec']]],
    ['Tracks', [['t1', '1', '', 't1', 'Track key 1'], ['t2', '2', '', 't2', 'Track key 2'], ['t3', '3', '', 't3', 'Track key 3'], ['t4', '4', '', 't4', 'Track key 4'], ['pfl12', 'PFL 1', '', 'pfl1'], ['in56', 'INPUT 5/6', '', 't5']]],
    ['More', [['link', 'Hold 1, press 2'], ['lr', 'OPTION + PFL 3'], ['lock', 'OPTION + PFL 1', '', 'hold'], ['tone', 'SLATE TONE'], ['power', 'POWER']]]],
  hint: 'Hold MENU, REW or STOP for its second job.'
};
ZK.sets = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ_-', 'abcdefghijklmnopqrstuvwxyz_-', "1234567890+=!#',;()[]{}$@^`~"]; ZK.names = ['abc', '#+=', 'ABC']; ZK.keys = m => [...ZK.sets[m], 'Del', '@m', ' ', 'Enter'];
