/* The F-Control has no display of its own. This page is the F4 display (zoom-f4) worked with the keys of the F-Control. */
Object.assign(REC, { menuPage: 125, offPage: 17,
  hello: ['The display of the F4, worked from the F-Control', 'The F-Control has no display. These are the screens of a connected F4. The links go to the F4 manual.', 125],
  hint: 'Hold MENU, REW or STOP for its second job.',
  keys: [['Encoder and menu', [['enc-', '&#8634; Turn left'], ['enc', 'Press encoder'], ['enc+', 'Turn right &#8635;'], ['menu', 'MENU', 'menuH']]],
    ['Shortcut keys', [['user1', 'USER 1'], ['user2', 'USER 2'], ['user3', 'USER 3'], ['sinc', 'SCENE INC'], ['sname', 'SCENE NAME'], ['note', 'NOTE'], ['tname', 'TRACK NAME'], ['rewH', 'FALSE'], ['tc', 'TC']]],
    ['Transport', [['play', '&#9654;/II', '', 'play', 'Play or pause'], ['rec', '&#9210; REC', '', 'rec'], ['rew', '&#9198; REW', 'rewH'], ['stop', '&#9209; STOP', 'stopH'], ['ff', 'FF &#9197;']]],
    ['Tracks', [['t1', '1', '', 't1', 'Track key 1'], ['t2', '2', '', 't2', 'Track key 2'], ['t3', '3', '', 't3', 'Track key 3'], ['t4', '4', '', 't4', 'Track key 4'], ['pfl12', 'PFL1', '', 'pfl1']]]] });
Object.assign(REC.acts, {
  ...Object.fromEntries([1, 2, 3].map(i => ['user' + i, a => { const v = a.get('USB/FRC-8/User Key/User ' + i); if (v == 'Set Trim Link') { a.go('INPUT/Trim Link'); a.say('USER ' + i, 'Opens the Trim Link screen.', 127); } else if (v == 'Knob Lock') { a.S.hold ^= 1; a.say('USER ' + i + ': Knob Lock', a.S.hold ? 'The track knobs are locked.' : 'The track knobs work again.', 127); } else if (v == 'None') { a.go('USB/FRC-8/User Key/User ' + i); a.say('USER ' + i, 'No function yet. Choose one here in the menu of the F4.', 127); } else a.say('USER ' + i + ': ' + v, { Tone: 'Starts and stops the slate tone.', Mark: 'Adds a mark to a WAV take during recording and playback.', 'Clear Clip Indicator': 'Clears the clip marks of the level meters.', Circled: 'Circles the chosen take, to mark it as a good one.', Option: 'Works as the OPTION button of the F4.' }[v] || '', 127); }])),
  sinc: ['SCENE INC', 'The scene number goes up by one.', 156],
  sname: a => { a.go('METADATA (Next Take)/Scene/User Scene Name'); a.say('SCENE NAME', 'Opens the screen for your own scene name.', 43); },
  note: a => { a.go('METADATA (Next Take)/Note'); a.say('NOTE', 'Opens the note of the next take.', 40); },
  tname: a => { a.go('METADATA (Next Take)/Track Name'); a.say('TRACK NAME', 'Opens the names of the tracks.', 47); },
  tc: a => { a.go('TIMECODE (TC)/Jam'); a.say('TC', 'Opens the Timecode or Jam screen.', 110); }
});
