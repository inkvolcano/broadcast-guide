/* Zoom F-Control (FRC-8). p = printed page of its operation manual; pages from 1000 on are pages of the F4 manual, which explains the settings (1125 = F4 page 125). */
{
const F4 = 'https://www.zoom.co.jp/sites/default/files/products/downloads/pdfs/E_F4.pdf', url = 'https://zoomcorp.com/media/documents/E_FRC-8.pdf';
const T = (n, k, steps, o) => ({ n, k, steps, ...o }), UP = 'USB/FRC-8/';
const it = (n, go, p, what, opts) => ({ n, at: 'USB > FRC-8', go: UP + go, p: [1000 + p], what, ...(opts ? { opts } : {}) });
const tabs = [{ n: 'FRC-8 menu of the recorder', p: [1125], items: [
  it('Connect', 'Connect', 125, 'Turns the USB port of the recorder on for the F-Control. Choose Disconnect here before you unplug the cable.'),
  it('User Key', 'User Key', 127, 'Chooses what each of the three user keys does.', 'None, Tone, Mark, Set Trim Link, Knob Lock, Clear Clip Indicator, Circled, Option'),
  it('Power Source', 'Power Source', 128, 'Tells which supply and batteries are used, so that the battery lights are right.'),
  it('Keyboard Type', 'Keyboard Type', 126, 'The kind of computer keyboard on the KEYBOARD connector.', 'US, JP'),
  it('USB Bus Power', 'USB Bus Power', 129, 'Lets the recorder power the F-Control. Connect nothing else to that USB port then. The F8 cannot do this.', 'Not Supply, Supply to FRC-8'),
  it('LED Brightness', 'LED Brightness', 130, 'Brightness of the lights on the F-Control.', '5 to 100'),
  it('Firmware Version', 'Firmware Version', 132, 'Shows the version of the software in the F-Control.'),
  it('Update Firmware', 'Update Firmware', 131, 'Updates the F-Control from an SD card in slot 1 of the recorder.')] }];
const key = (id, label, n, what, p, o = {}) => ({ id, n, label, g: 'keys', what, p, k: 'shortcut key toets', ...o });
Guide({
 title: 'Zoom F-Control', maker: 'Zoom', example: 'user key, scene, fader, battery',
 intro: 'A controller with faders, also called FRC-8, for the F4, F8 and other F-series recorders. It has a fader, a trim and pan knob and level lights for eight tracks, and keys for the most used functions.',
 manual: { url, page: n => n > 999 ? F4 + '#page=' + (n - 1000) : url + '#page=' + (n < 5 ? n : n - 1), label: n => n > 999 ? 'F4 manual p. ' + (n - 1000) : 'p. ' + n, name: 'F-Control Operation Manual (PDF)', date: '2016, Z2I-2852-01', note: 'Page links open the manuals on Zoom’s own site. The menu settings are only in the manual of the recorder. Here that is the F4.' },
 sources: [{ n: 'F4 Operation Manual (PDF), the chapter about the FRC-8', url: F4 + '#page=125' }, { n: 'Shape and colours: photos on Zoom’s product page', url: 'https://zoomcorp.com/en/us/field-recorders/field-recorders/f-control/' }],
 dist: 20, center: [0, 0, 0], floor: -1.25,
 views: { main: { n: 'Angled', az: 24, el: 42, d: 20 }, top: { n: 'Top', az: 0, el: 86, d: 19 }, front: { n: 'Front', az: 0, el: 12, d: 19 }, rear: { n: 'Back', az: 180, el: 6, d: 18 }, reara: { n: 'Back, angled', az: 205, el: 30, d: 20 } },
 groups: [{ id: 'trk', n: 'Tracks', zoom: 6 }, { id: 'out', n: 'Output', zoom: 6 }, { id: 'keys', n: 'Shortcut keys', zoom: 6 }, { id: 'run', n: 'Menu, recording and playback', zoom: 6 }, { id: 'con', n: 'Connections', zoom: 7 }, { id: 'pow', n: 'Power', zoom: 6 }, { id: 'body', n: 'Case', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the controller. Tap a part to read what it does. The F-Control has no display, so the copy below shows the display of a connected F4.' },
 controls: [
  ...[1, 2, 3, 4, 5, 6, 7, 8].flatMap(i => [
   { id: 'trk' + i, n: 'TRACK key ' + i, label: String(i), g: 'trk', what: `Works as the track key of the recorder: it switches input ${i} on or off for the recording.`, p: [4, 1025], k: 'arm input on enable track', ...(i < 5 ? { try: [['Press', 't' + i]] } : {}) },
   { id: 'pfl' + i, n: 'PFL key ' + i, label: 'PFL' + i, g: 'trk', what: `Lets you hear only track ${i}, as the PFL key of the recorder does.`, p: [4, 1072], k: 'solo listen monitor one track', ...(i < 2 ? { try: [['Press', 'pfl12']] } : {}) },
   { id: 'knob' + i, n: 'TRIM/PAN knob ' + i, label: '10, 75', g: 'trk', what: `Sets the trim or the pan of track ${i}. The TRIM/PAN select key chooses which.`, use: 'The trim is the input level that is recorded. The pan is the place between left and right.', p: [4], k: 'gain level trim pan volume' },
   { id: 'fader' + i, n: 'TRACK fader ' + i, label: '+12 to −∞', g: 'trk', what: `Sets the volume of track ${i} in the mix that you hear.`, use: 'The fader does not change the recording of the track itself.', p: [4, 1027], k: 'level volume mix slider schuif' }]),
  { id: 'meter', n: 'Track level meters', label: '0 to −48', g: 'trk', what: 'Lights that show the input level of each track.', p: [4], k: 'led clip loud peak' },
  { id: 'trimpan', n: 'TRIM/PAN select key', label: 'TRIM — PAN', g: 'trk', what: 'Chooses if the row of knobs sets the trim or the pan. The light above it shows which.', p: [5], k: 'switch knob function' },
  { id: 'output', n: 'OUTPUT select key', label: 'OUTPUT', g: 'out', what: 'Chooses the output that you want to adjust: L/R, MAIN or SUB.', p: [5], k: 'main sub select' },
  { id: 'outled', n: 'Output lights', label: 'L R, MAIN, SUB', g: 'out', what: 'Show which output the fader and the meters work on.', p: [5], k: 'led indicator' },
  { id: 'outmeter', n: 'Output level meters', label: '0 to −48', g: 'out', what: 'Lights that show the level of the chosen output.', p: [5], k: 'led clip loud peak' },
  { id: 'outfader', n: 'OUTPUT fader', label: '+12 to −∞', g: 'out', what: 'The red fader. It sets the level of the output that you chose with the OUTPUT select key.', p: [5, 4], k: 'master main level volume' },
  { id: 'hpvol', n: 'Headphone volume', label: 'Headphone symbol', g: 'out', what: 'Sets how loud the headphones on the F-Control are.', p: [5], k: 'phones monitor louder softer koptelefoon' },
  ...[1, 2, 3].map(i => key('user' + i, 'USER ' + i, 'User key ' + i, 'Does what you choose for it in the menu of the recorder.', [5, 1127], { go: UP + 'User Key/User ' + i, spec: [['Choices', 'Tone, Mark, Set Trim Link, Knob Lock, Clear Clip Indicator, Circled, Option']], try: [['Press', 'user' + i]], k: 'assign function programmable toewijzen' })),
  key('sceneinc', 'SCENE INC', 'SCENE INC key', 'Raises the scene number by one.', [5], { k: 'next scene number', try: [['Press', 'sinc']] }),
  key('scenename', 'SCENE NAME', 'SCENE NAME key', 'Opens the User Scene Name screen of the recorder.', [5, 1043], { go: 'METADATA (Next Take)/Scene/User Scene Name', k: 'rename scene metadata', try: [['Press', 'sname']] }),
  key('note', 'NOTE', 'NOTE key', 'Opens the Note screen of the recorder.', [5, 1040], { go: 'METADATA (Next Take)/Note', k: 'comment text metadata', try: [['Press', 'note']] }),
  key('trackname', 'TRACK NAME', 'TRACK NAME key', 'Opens the Track Name screen of the recorder.', [5, 1047], { go: 'METADATA (Next Take)/Track Name', k: 'rename track metadata', try: [['Press', 'tname']] }),
  key('false', 'FALSE', 'FALSE key', 'Moves the last take to the FALSE TAKE folder.', [5, 1039], { k: 'bad take delete mistake wissen', try: [['Press', 'rewH']] }),
  key('tc', 'TC', 'TC key', 'Opens the Timecode or Jam screen of the recorder.', [5, 1110], { go: 'TIMECODE (TC)/Jam', k: 'timecode jam sync tijdcode', try: [['Press', 'tc']] }),
  { id: 'enc', n: 'Selection encoder', label: 'No label', g: 'run', what: 'Moves through the menus on the display of the recorder and changes values.', pos: [['Turn', 'Moves the cursor or changes a value'], ['Press', 'Opens or confirms']], p: [5], k: 'knob select dial scroll draaiknop', try: [['Turn left', 'enc-'], ['Press', 'enc'], ['Turn right', 'enc+']] },
  { id: 'menu', n: 'MENU key', label: 'MENU', g: 'run', what: 'Opens the menu of the recorder, or goes one step back in it.', p: [5], k: 'settings back return', try: [['Press', 'menu'], ['Hold', 'menuH']] },
  { id: 'play', n: 'PLAY/PAUSE key', label: '▶/II', g: 'run', what: 'Plays the chosen take, and pauses playback or recording.', p: [5, 1049, 1029], k: 'playback listen afspelen pauze', try: [['Press', 'play']] },
  { id: 'rec', n: 'REC key', label: '●', g: 'run', what: 'Starts a recording. During a recording it starts a new take.', p: [5, 1029], k: 'record start opnemen', try: [['Press', 'rec']] },
  { id: 'rew', n: 'REW key', label: 'I◀◀', g: 'run', what: 'Goes to the previous take or mark.', p: [5, 1049], k: 'rewind back previous terugspoelen', try: [['Press', 'rew']] },
  { id: 'stop', n: 'STOP key', label: '■', g: 'run', what: 'Stops recording and playback.', p: [5, 1029], k: 'stoppen', try: [['Press', 'stop']] },
  { id: 'ff', n: 'FF key', label: '▶▶I', g: 'run', what: 'Goes to the next take or mark.', p: [5, 1049], k: 'forward skip vooruit', try: [['Press', 'ff']] },
  { id: 'tof', n: 'TO F Series connector', label: 'TO F Series', g: 'con', what: 'Connects the F-Control to the recorder with a USB cable.', spec: [['Connector', 'USB type A']], use: 'First choose Connect in the recorder: USB, FRC-8, Connect. Choose Disconnect there before you unplug it.', p: [6, 7, 1125], go: UP + 'Connect', k: 'usb cable recorder f8 f4 connect' },
  { id: 'keyboard', n: 'KEYBOARD connector', label: 'KEYBOARD', g: 'con', what: 'For a USB computer keyboard, to type notes and names.', spec: [['Connector', 'USB type A, up to 100 mA']], use: 'It only works on screens where you enter text. Set the keyboard type in the recorder.', p: [6, 7, 1126], go: UP + 'Keyboard Type', k: 'usb type text metadata toetsenbord' },
  { id: 'hpin', n: 'Headphone input', label: 'HEADPHONE IN (FROM F Series)', g: 'con', what: 'Takes the headphone sound from the recorder, so that you can listen on the F-Control.', spec: [['Connector', '1/4 inch stereo jack']], use: 'Connect it to the headphone jack of the recorder with a stereo cable.', p: [6, 7], k: 'monitor from f series cable' },
  { id: 'phones', n: 'HEADPHONE jack', label: 'HEADPHONE OUT', g: 'con', what: 'For headphones. You only hear something when the headphone input on the back is connected to the recorder.', spec: [['Connector', '1/4 inch stereo jack']], p: [5, 6, 7], k: 'monitor headset koptelefoon' },
  { id: 'power', n: 'POWER key', label: 'POWER', g: 'pow', what: 'Switches the F-Control on and off.', use: 'It switches off by itself after 10 hours without use when no recorder is connected. With a recorder connected it follows that recorder.', p: [5, 2], k: 'on off aan uit' },
  { id: 'batt', n: 'Battery lights', label: 'BATT.', g: 'pow', what: 'Three lights show how much charge the batteries still have.', use: 'Set the battery type in the recorder, so that they are right.', p: [5, 1128], go: UP + 'Power Source', k: 'battery level accu batterij empty' },
  { id: 'dcin', n: 'DC IN', label: '9-16V DC IN', g: 'pow', what: 'For an external battery or mains supply with a Hirose 4-pin plug.', spec: [['Voltage', '9 to 16 V DC'], ['Pins', '1 is minus, 4 is plus'], ['Power', '2.5 W']], use: 'Zoom recommends the AD-19 and DHC-1 adapters. This supply goes before USB power and batteries.', p: [6, 3, 7, 2], k: 'hirose battery adapter psu mains accu stroom' },
  { id: 'klock', n: 'Security slot', label: 'Lock symbol', g: 'body', what: 'For a Kensington-type security cable. The manual shows it but does not name it.', p: [6], k: 'kensington theft lock slot' },
  { id: 'screws', n: 'Corner screws', label: 'No label', g: 'body', what: 'Four raised screws in the corners of the top. The manual shows them but does not name them.', p: [4], k: 'hex bolt' }
 ],
 tasks: [
  T('Connect it to the recorder', 'pair, link, usb, f8, f4, verbinden', ['On the recorder press MENU, then USB, FRC-8, Connect, and choose Yes.', 'Connect TO F Series to the USB port of the recorder.', 'Switch the F-Control on.'], { c: ['tof', 'power'], go: UP + 'Connect', p: [6, 1125] }),
  T('Disconnect it', 'unplug, remove, loskoppelen', ['On the recorder choose USB, FRC-8, Disconnect.', 'Then unplug the USB cable.'], { c: ['tof'], p: [1125] }),
  T('Give a user key a function', 'assign, program button, shortcut, toewijzen', ['On the recorder press MENU, then USB, FRC-8, User Key.', 'Choose the key, then the function.'], { c: ['user1', 'user2', 'user3'], go: UP + 'User Key', p: [1127] }),
  T('Power it from the recorder', 'usb bus power, no batteries, voeding', ['On the F4 press MENU, then USB, FRC-8, USB Bus Power, and choose Supply to FRC-8.', 'Connect nothing but an F-Control to that USB port.', 'The F8 cannot give power. Use batteries or a DC supply there.'], { c: ['tof'], go: UP + 'USB Bus Power', p: [3, 1129] }),
  T('Put in batteries', 'aa, accu, replace batteries, batterijen', ['Remove the battery cover on the back.', 'Put in four AA batteries, all of the same kind.', 'On the recorder set the kind of battery under USB, FRC-8, Power Source.'], { c: ['batt'], go: UP + 'Power Source', p: [3, 7, 1128] }),
  T('Change the volume of an output', 'main out, sub out, l/r, master level', ['Press OUTPUT until the light of the output is on: L R, MAIN or SUB.', 'Move the red fader.'], { c: ['output', 'outfader'], p: [5, 4] }),
  T('Switch the knobs between trim and pan', 'gain, balance, left right', ['Press the key below TRIM — PAN.', 'The light above it shows what the knobs do now.'], { c: ['trimpan', 'knob1'], p: [5, 4] }),
  T('Listen on the F-Control', 'headphones, no sound, monitor, koptelefoon', ['Connect the headphone jack of the recorder to HEADPHONE IN with a stereo cable.', 'Plug your headphones into HEADPHONE OUT.', 'Set the volume with the headphone knob.'], { c: ['hpin', 'phones', 'hpvol'], p: [6, 5] }),
  T('Type notes with a keyboard', 'usb keyboard, metadata, text entry, toetsenbord', ['Connect a USB keyboard to KEYBOARD.', 'On the recorder set USB, FRC-8, Keyboard Type to US or JP.', 'Press NOTE, SCENE NAME or TRACK NAME and type.'], { c: ['keyboard', 'note'], go: UP + 'Keyboard Type', p: [6, 1126] }),
  T('Throw away the last take', 'false take, mistake, delete, wissen, bad take', ['Press FALSE.', 'Choose Yes on the recorder. The take goes to the FALSE TAKE folder.'], { c: ['false'], p: [5, 1039] }),
  T('Make the lights brighter or darker', 'led brightness, dim, helderheid', ['On the recorder press MENU, then USB, FRC-8, LED Brightness.', 'Choose a value from 5 to 100.'], { go: UP + 'LED Brightness', p: [1130] })
 ],
 menus: { title: 'What it does on the recorder', intro: 'The F-Control has no display and no menu of its own. Below is the display of a connected F4, which you can work with the keys of the F-Control. The list shows the settings for the F-Control in that recorder.', frame: 'menu.html', tabs },
 modelNote: 'Built to the maker’s published size, 245.0 x 180.7 x 47.4 mm. The top and the back follow the maker’s photos and the drawings in the manual.',
 unsure: ['The slope of the case is worked out from the published height and the photos. No source gives the height of the front.', 'The underside is not pictured, except for the battery cover, so it is not shown here.', 'The place of the feet from front to back is estimated.', 'The manual does not say at which level each meter light changes colour. The meters are drawn unlit.'],
 gaps: ['The F6, F8, F8n and F8n Pro have other displays and partly other menu names. Their manuals explain the FRC-8 too.', 'The F4 has six inputs, so track keys 7 and 8 have no track there.', 'The copy only answers to track keys 1 to 4 and PFL1, because the F4 manual pictures no more screens than that.'],
 build: k => ZoomFRC8(k)
});
}
