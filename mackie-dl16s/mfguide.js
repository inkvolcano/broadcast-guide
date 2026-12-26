/* Shared by the guides of the Mackie mixers that work with the Master Fader app: tabs and tasks for the app, and the page links.
   Pages: a number is a page of the Master Fader V5.0 Reference Guide, 'h5' is page 5 of the Owner's Manual of the mixer. */
const MFGUIDE = (list, hw) => {
  const R = MFAPP(list), S = !!R.net, P = !!R.mic, optText = q => Array.isArray(q) ? q.map(o => String(o).replace('*', '')).join(', ') : typeof q == 'string' && q.startsWith('sw') ? 'On, off' : q && q.r && !q.nor && AH.show(q, q.r[0]) ? `${AH.show(q, q.r[0])} to ${AH.show(q, q.r[1])}` : undefined;
  const HEADS = 'ov mx cv par nfx ndev ntl npt nqk nsh nrc smu smx svw sma mrt meq mgr mpan mmute mf mid rt eq gr pan mute f solo id bk no ys cl'.split(' '), first = p => [].concat(p)[0];
  const tabs = Object.entries(MFG).map(([g, n]) => { const L = Object.entries(R).filter(([k, s]) => k[0] != '$' && s.g == g), Z = new Set(); return L.length && { n, p: first(L[0][1].p), what: 'Pages: ' + L.map(([, s]) => s.n).join('; ') + '.', items: L.flatMap(([id, s]) => [{ n: s.n, at: s.at, what: s.what, warn: s.warn, p: s.p, go: id, k: 'screen page' }, ...Object.entries(s.it).filter(([k, t]) => t && !(HEADS.includes(k) && (Z.has(k) || !Z.add(k)))).map(([k, t]) => ({ n: t[0], at: s.n, what: t[1], p: s.p, go: id + '/' + k, opts: optText(t[2]) }))]) }; }).filter(Boolean);
  const T = (n, say, steps, c, go, p) => ({ n, say, steps, c, go, p });
  const tasks = (mic, ph, out, usb) => [
    T('Set the gain of a microphone', 'gain level louder softer mic microfoon volume input', ['In the app, tap the top picture of the channel strip to open the input routing.', 'Let the person talk or play as loud as in the show.', 'Move Gain until the meter is right.'], mic, 'routing', [90, 91]),
    T('Switch phantom power on', '48v phantom condenser fantoomvoeding', ['Turn the master fader down.', 'Tap the top picture of the channel strip.', 'Tap 48V.'], mic, 'routing', [90]),
    T('Mute a channel', 'mute silent dempen uit', ['Tap Mute in the strip of the channel.'], [], 'mixer', [47]),
    T('Mute many channels at once', 'mute group break pause pauze', ['Tap MUTE in the strip at the right, then Assign.', 'Choose a group and tap the channels that belong in it.', 'Later, tap MUTE and the group to switch it on or off.'], [], 'muteas', [57, 58]),
    T('Hear one channel in the headphones', 'solo pfl cue listen koptelefoon', ['Turn the phones knob down first.', 'Tap Solo in the strip of the channel.', 'Turn the knob up slowly.'], ph, 'mixer', [48, 231]),
    T('Switch all solos off', 'clear solo', ['Tap the Quick access symbol at the top.', 'Tap Clear Solo. It is orange when a solo is on.'], [], 'quick', [231]),
    T('Give a musician a monitor mix', 'aux send monitor wedge in-ear mix foldback', ['Tap MIX in the strip at the right and choose an aux.', 'The faders now set how loud each channel is in this monitor. The main mix does not change.', 'Tap MIX and LR to go back.'], out, 'mixsel', [63, 64, 71]),
    T('Make a monitor follow or ignore the main faders', 'pre post fader aux', ['Choose the aux with MIX.', 'Tap the button above the master mute.', 'Pre Fader does not follow the main faders, Post Fader does.'], [], 'auxcfg', [71, 72, 73]),
    T('Change the tone of a voice', 'eq treble bass high low equalizer klank', ['Tap the EQ curve in the channel strip.', 'Drag a ball: up is more, down is less, sideways changes the frequency.'], [], 'eq', [94, 98]),
    T('Take away low rumble', 'hpf high pass low cut rumble wind', ['Tap the EQ curve in the channel strip.', 'Switch HPF on and drag its ball to the right.'], [], 'eq', [103]),
    T('Stop feedback', 'feedback howl ringing piep rondzingen graphic eq', ['Tap the EQ picture of the master strip for the graphic EQ.', 'Switch it on, and tap RTA to see which frequency is loud.', 'Pull that band down a little.'], out, 'geq', [134, 135]),
    T('Lower background noise of a microphone', 'gate noise ruis', ['Tap the gain reduction meters in the channel strip.', 'Switch the gate on.', 'Move its threshold until it closes when nobody talks.'], [], 'dyn', [108, 109]),
    T('Make loud and soft parts more even', 'compressor dynamics', ['Tap the gain reduction meters in the channel strip.', 'Switch the compressor on.', 'Lower the threshold until the meter moves on the loud parts.'], [], 'dyn', [110, 111]),
    T('Delay speakers that stand further away', 'delay align tower speaker vertraging', ['Tap the gain reduction meter of the master strip.', 'Switch the delay on and set the alignment delay.'], out, 'ocomp', [146]),
    T('Add reverb to a voice', 'reverb echo effect fx galm', ['Tap FX at the top and choose a reverb with FX Select.', 'Open the input routing of the channel and turn up its FX send.'], [], 'fx', [159, 164]),
    T('Use ready-made settings for an instrument', 'preset factory drum vocal', ['Tap the name at the bottom of the channel.', 'Tap Presets and choose one.', 'Confirm it.'], [], 'chpre', [147, 148]),
    T('Give a channel a name, colour or picture', 'name label colour naam kleur', ['Tap the name at the bottom of the channel.', 'Type a name, or tap the image or a colour.'], [], 'chid', [40, 41, 42]),
    T('Save the mixer as it is now', 'save store snapshot scene bewaren', ['Tap Shows at the top right.', 'Tap Store Snapshot.'], [], 'shows', [233, 237]),
    T('Go back to a saved mix', 'recall snapshot scene load terug', ['Tap Shows at the top right.', 'Tap the snapshot, then Recall.', 'Confirm it.'], [], 'snap', [238]),
    T('Keep a channel out of a snapshot', 'channel safe recall', ['Tap Shows at the top right.', 'Tap the channel under Channel Safe, so that it turns green.'], [], 'shows', [239]),
    T('Reset the mixer to its first state', 'reset default factory snapshot 0', ['Save your own mix first.', 'Tap Shows at the top right.', 'Tap snapshot 0, Default, and recall it.'], [], 'shows', [238]),
    T('Let a singer change only their own mix', 'access limits lock passcode restrict', ['On their device, tap the Tools symbol, then Access Limits.', 'Tap what they may not use, so that it turns red.', 'Tap the lock and choose four digits.'], [], 'lim', [190, 193]),
    T('Practise without a mixer', 'offline demo try', ['Open the app and tap the Devices symbol at the top.', 'Choose your model below the offline mixers.'], [], 'dev', [173, 174]),
    ...(P ? [
      T('Send an input to another channel', 'patch route routing input channel', ['Tap the I/O Patch symbol at the top, then Input A.', 'Tap where the row of the source crosses the column of the channel.'], mic, 'pina', [198, 199]),
      T('Choose what comes out of each output', 'patch output route aux xlr uitgang', ['Tap the I/O Patch symbol at the top, then Output.', 'Tap where the row of the mix crosses the column of the output.'], out, 'pout', [204]),
      T('Send a test tone to a speaker', 'oscillator pink noise tone test', ['Turn the speaker down.', 'Tap the I/O Patch symbol, then Oscillator, and switch it on.', 'Route it in the tab Output.'], out, 'osc', [197]),
      T('Choose what the computer records', 'usb record multitrack daw opnemen', ['Tap the I/O Patch symbol at the top, then USB.', 'Tap where the row of the signal crosses the column of the USB channel.'], usb, 'pusb', [203]),
      T('Talk to the musicians', 'talkback talk mic', ['Tap the Quick access symbol at the top.', 'Turn up the talkback level and tap Talk.', 'Where it goes is set in the I/O Patch, tab Talkback.'], [], 'quick', [85, 206, 232]),
      T('Do a sound check without the band', 'virtual sound check playback usb input b', ['Play the recorded tracks back over USB.', 'Switch the source of each channel from A to B in its input routing.'], usb, 'pinb', [90, 201]),
    ] : []),
  ];
  return { tabs, tasks, T, X: (id, g, n, o) => ({ id, g, n, label: n, ...o }),
    page: p => String(p)[0] == 'h' ? hw + '#page=' + String(p).slice(1) : MFURL + '#page=' + p, label: p => String(p)[0] == 'h' ? "Owner's Manual p. " + String(p).slice(1) : 'Master Fader guide p. ' + p,
    menus: { title: 'Master Fader app', frame: 'menu.html', p: 24, tabs, intro: "A working copy of the pages in Mackie's Master Fader V5.0 Reference Guide. The mixer has no screen: you control it with this app. Tap a button or a value and see what it does. Names and values are examples." } };
};
