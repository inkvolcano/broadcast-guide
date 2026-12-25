/* Midas HD96-AIR: texts of the guide. The surface and the connectors come from the official quick start guide (p = the page printed there).
   Pages over 1000 are pages of the HD96-24 user manual (page + 1000): the AIR guide says that the AIR has the same touch screen and the same processing. */
const MANUAL = { title: 'Midas HD96-AIR quick start guide', date: '2025-05-27', url: 'https://cdn-media.empowertribe.com/1b2f5b58ad4b425584473ecc6ba746c3/QSG_MI_0603-AER_HD96-AIR-CC-TP_A4_WW_WEB_2025-05-27_Rev.0.pdf' };
const HD24 = { title: 'Midas HD96-24 user manual, V2.0', date: '2021-10-29', url: 'https://cdn-media.empowertribe.com/ac182a70cf8844778de92decdc9e2c56/M_MI_P0BHN_HD96-24-CC-TP_A4_EN_2021-10-29.pdf' };
const SOURCES = [
  { n: 'HD96-24 user manual, V2.0: the pages of the touch screen', url: HD24.url },
  { n: 'Midas product page: flat photos of the surface and the rear', url: 'https://www.midasconsoles.com/en/products/0603-AEQ' },
  { n: 'Midas product page of the version with a flight case', url: 'https://www.midasconsoles.com/en/products/0603-AER' },
];
/* page of the HD96-24 manual that each screen page is redrawn from */
const PICS = { 'work/home': 46, 'work/tags': 48, 'work/bus': 49, 'work/osc': 50, 'work/meter': 50, 'work/channel': 51, 'work/console': 52, 'work/foh': 53, 'work/auto': 54, 'work/faders': 55, 'work/layer': 56,
  'in/config': 84, 'in/link': 86, 'in/patch': 87, 'in/direct': 88, 'in/options': 88, 'in/eq': 92, 'in/filter': 93, 'in/comp': 95, 'in/side': 96, 'in/gate': 97, 'in/gateside': 97, 'in/sends': 100, 'in/ai': 300,
  'out/config': 89, 'out/link': 90, 'out/patch': 90, 'out/direct': 91, 'out/options': 91, 'out/osc': 92, 'out/contrib': 281, 'patch/patch': 66, 'patch/devices': 67, 'show/scene': 204, 'show/manager': 205, 'show/files': 217, 'show/open': 79,
  'name/list': 80, 'name/title': 81, 'name/image': 82, 'name/tags': 83, 'group/pop': 99, 'nav/clip': 62, 'nav/nav': 63, 'nav/assign': 198, 'nav/bar': 46, 'nav/menu': 282, 'nav/lock': 101,
  'man/line': 285, 'man/eq': 287, 'man/comp': 289, 'man/gate': 290, 'man/sends': 293, 'pref/mon': 223, 'pref/talk': 225, 'pref/solo': 226, 'pref/dsp': 227, 'pref/hw': 229, 'pref/delay': 239, 'fx/rack': 127, 'fx/new': 129, 'shout/assign': 119 };
const GROUPS = [
  { id: 'screen', n: 'Touch screen', p: 16, about: 'A 21 inch touch screen that reacts to up to ten fingers. All channels, equalisers and effects are here.' },
  { id: 'meters', n: 'Meters', p: 21, about: 'Levels of the master and the monitor bus.' },
  { id: 'side', n: 'Assignable controls', p: 21, about: 'Eight knobs with a key each. You choose what they do.' },
  { id: 'talk', n: 'USB, talk and phones', p: 21, about: 'A USB port, the level of the talk microphone and the headphone level.' },
  { id: 'strip', n: 'Channel faders', p: 21, about: 'Three strips that can follow any channels. They start as Left, Right and Mono.' },
  { id: 'glob', n: 'Global assignable shortcuts', p: 21, about: 'Twenty-four keys with their own displays. You choose what they do.' },
  { id: 'body', n: 'Sides', p: [22, 27], about: 'Headphone socket and air vents.' },
  { id: 'rear', n: 'Rear panel', p: 21, about: 'Mains, networks, stage boxes and local connections.' },
];
const CONTROLS = [
  { id: 'tscreen', n: 'Touch screen', g: 'screen', what: 'Shows and changes everything in the console.', use: 'Tap, swipe and pinch as on a phone. Hold the buttons that take a long press until a line has gone all the way round them.', warn: 'Keep it out of direct sunlight. It can stop reacting and become too hot to touch.', spec: [['Size', '21 inch'], ['Pixels', '1920 x 1080'], ['Touch', 'Up to 10 fingers at once']], p: [16, 17], go: 'work/console', k: 'display monitor gui swipe pinch' },

  { id: 'mastermeter', n: 'Master meters', label: 'LEFT, RIGHT', g: 'meters', what: 'Level of the master bus, left and right.', spec: [['Lights', '20 on each side'], ['Range', '-36 to +21 dBu']], p: 21, k: 'level loudness main mix output' },
  { id: 'monmeter', n: 'Monitor meters', label: 'LEFT, RIGHT', g: 'meters', what: 'Level of the monitor bus, left and right.', spec: [['Lights', '20 on each side'], ['Range', '-36 to +21 dBu']], p: 21, k: 'level loudness listening' },
  { id: 'unfoldmaster', n: 'Unfold master', label: 'MASTER, UNFOLD', g: 'meters', what: 'Puts the masters on the three faders, over the channels that are there.', p: 21, k: 'main left right mono spill' },
  { id: 'unfoldmon', n: 'Unfold monitor', label: 'MONITOR, UNFOLD', g: 'meters', what: 'Puts the monitors on the three faders, over the channels that are there.', p: 21, k: 'listening level spill' },

  { id: 'assrot', n: 'Assignable knobs', g: 'side', what: 'Change what you give them. A bar at the side of the screen shows what each one does.', use: 'They can follow the last thing you touched (One-Shot Pot), do that by themselves (Auto One-Shot Pot), keep your own set of functions (Customer Rotary Layers) or set the sends to an aux.', spec: [['Number', '8'], ['Color', 'Lit ring']], p: 21, go: 'nav/assign', k: 'rotary encoder pot one shot gain pan sends' },
  { id: 'asskey', n: 'Assignable knob keys', g: 'side', what: 'The key beside each knob. You choose what it does.', use: 'With One-Shot Pot it keeps the function on the knob. The key is then green.', spec: [['Number', '8']], p: [21, 1061], go: 'nav/assign', k: 'button on off pin' },

  { id: 'usbtop', n: 'USB port on the surface', label: 'USB', g: 'talk', what: 'For a USB drive, to load or save your data.', spec: [['Connector', 'USB 2.0, type A'], ['Power', '5 V, 500 mA']], p: 21, go: 'show/files', k: 'stick memory drive show backup' },
  { id: 'talkgain', n: 'Talk gain', label: 'TALK GAIN', g: 'talk', what: 'Sets the level of the talk microphone at the rear.', spec: [['Range', '+15 to +60 dB']], p: 21, k: 'talkback microphone volume' },
  { id: 'talk', n: 'Talk', label: 'TALK', g: 'talk', what: 'Sends the talk microphone to the buses or channels you chose.', use: 'It can stay on after a press, or work only while you hold it.', p: 21, go: 'pref/talk', k: 'talkback speak to stage latching momentary' },
  { id: 'hplevel', n: 'Headphone level', label: 'PHONES', g: 'talk', what: 'Sets the volume of the headphones. They follow the Monitor A bus, where solo A is heard.', p: 21, k: 'phones volume listen' },
  { id: 'hpmute', n: 'Headphone mute', label: 'MUTE', g: 'talk', what: 'Switches the headphones off.', p: 21, k: 'phones silence' },

  { id: 'mute', n: 'Mute', label: 'MUTE', g: 'strip', what: 'Switches the sound of that strip off.', p: 21, k: 'silence off channel' },
  { id: 'slcd', n: 'Strip displays', g: 'strip', what: 'Show which channel each fader works on.', p: 21, go: 'name/title', k: 'lcd name label scribble strip' },
  { id: 'sel', n: 'Select', label: 'SEL', g: 'strip', what: 'Picks the channel of that strip, so that the screen shows its settings.', use: 'It can work as the solo key too: switch on Solo Follows Select.', p: [21, 1226], go: 'pref/solo', k: 'choose channel solo listen' },
  { id: 'fader', n: 'Channel faders', g: 'strip', what: 'Set the level of the channel on that strip. They move by themselves when you put other channels on them.', spec: [['Number', '3, motorized'], ['Length', '100 mm']], p: 21, k: 'volume level slider motor' },

  { id: 'shkey', n: 'Shortcut keys', g: 'glob', what: 'Do what the display beside them says. Every key can get another function.', spec: [['Number', '24']], p: 21, go: 'nav/assign', k: 'assignable buttons pop scene mute group vca' },
  { id: 'shlcd', n: 'Shortcut displays', g: 'glob', what: 'Twelve displays. Each one shows the names of two keys.', p: 21, go: 'nav/assign', k: 'lcd names labels' },
  { id: 'shpage', n: 'Shortcut pages', label: '◀ ▶', g: 'glob', what: 'Go to the previous or next page of shortcut keys.', p: 21, go: 'nav/assign', k: 'layer left right arrows' },

  { id: 'hpsocket', n: 'Headphone socket', g: 'body', what: 'For headphones. The level is the PHONES knob on the surface.', use: 'The photos show a socket at the front of both sides. The specifications list one.', spec: [['Connector', '1/4 inch jack, stereo'], ['Headphone output', '10 Ω, +21 dBu at most']], p: 148, k: 'phones jack 6.35' },
  { id: 'vent', n: 'Air vents', g: 'body', what: 'The console pulls in cool air through the vents at both sides. It leaves through the fan at the rear.', warn: 'Do not cover them. The console can overheat.', p: 22, k: 'cooling fan hot' },

  { id: 'linein', n: 'Microphone inputs', label: 'IN 1 to 8', g: 'rear', what: 'Eight local inputs. You can send them to any channel.', use: 'Each pair can be switched to AES3. The first connector of the pair is then a stereo digital input.', spec: [['Connector', 'XLR, 3-pin'], ['Gain', '-2.5 to +45 dB, plus a digital trim of -40 to +20 dB'], ['Highest level', '+24 dBu'], ['Impedance', '10 kΩ'], ['Phantom power', '+48 V, per input']], p: [21, 148], go: 'in/config', k: 'mic line aes3 digital local' },
  { id: 'lineout', n: 'Line outputs', label: 'OUT 1 to 8', g: 'rear', what: 'Eight local outputs. Any channel or bus can go to them.', use: 'Each pair can be switched to AES3. The first connector of the pair is then a stereo digital output.', spec: [['Connector', 'XLR, 3-pin'], ['Highest level', '+21 dBu'], ['Impedance', '50 Ω']], p: [21, 148], go: 'out/patch', k: 'speakers amplifier aes3 digital local' },
  { id: 'talkin', n: 'Talk input', label: 'TALK', g: 'rear', what: 'For the talk microphone. The level knob is on the surface.', warn: 'It always has +48 V phantom power.', spec: [['Connector', 'XLR, 3-pin'], ['Highest level', '+6 dBu'], ['Impedance', '5 kΩ']], p: [21, 148], k: 'talkback microphone' },
  { id: 'snake', n: 'Snake ports', label: 'SNAKE 1, SNAKE 2', g: 'rear', what: 'Fast links to stage boxes far away, over glass fibre or network cable.', use: 'Use them as two separate links, or as one with a spare that takes over by itself. The lights show which connector is in use and if the link is good.', warn: 'Copper needs a cable with solid cores. Fibre needs a multi-mode cable.', spec: [['Channels', '192 in and 192 out on each'], ['Protocol', 'HyperMAC'], ['Lights', 'OPTICAL, COPPER, OK, ERROR']], p: [21, 23, 24], go: 'patch/devices', k: 'hypermac fibre optical copper redundant stage dn9680' },
  { id: 'aes50', n: 'AES50 ports', label: 'AES50 1 to 4', g: 'rear', what: 'For stage boxes nearby, such as the DL231.', use: 'Use four separate links, or two pairs where the second takes over by itself.', warn: 'Only use shielded CAT5E cable (STP) with shielded plugs.', spec: [['Channels', '24 in and 24 out on each'], ['Protocol', 'SuperMAC']], p: [21, 22, 23, 25], go: 'patch/devices', k: 'supermac network cat5 dl231 dl251 dl155 stagebox' },
  { id: 'wordclock', n: 'Word clock', label: 'WORD CLOCK 75R, IN, OUT', g: 'rear', what: 'Keeps digital devices in step.', spec: [['Connector', 'BNC, 75 Ω']], p: 21, k: 'sync clock bnc' },
  { id: 'midi', n: 'MIDI', label: 'MIDI IN, OUT', g: 'rear', what: 'Receives and sends MIDI messages.', spec: [['Connector', '5-pin DIN']], p: 21, k: 'show control keyboard' },
  { id: 'lamp', n: 'Lamp socket', label: 'LAMP', g: 'rear', what: 'Power for a lamp above the console.', spec: [['Connector', '4-pin'], ['Power', '12 V DC, 150 mA at most']], p: 21, go: 'pref/hw', k: 'light gooseneck' },
  { id: 'hdmi1', n: 'HDMI 1', label: 'HDMI 1', g: 'rear', what: 'Shows a copy of the touch screen on another screen.', spec: [['Picture', '1920 x 1080 or 720 x 480, 59.94 or 60 Hz']], p: 21, k: 'external monitor mirror video' },
  { id: 'hdmi2', n: 'HDMI 2', label: 'HDMI 2', g: 'rear', what: 'Shows a second screen with its own pages.', spec: [['Picture', '1920 x 1080 or 720 x 480, 59.94 or 60 Hz']], p: 21, go: 'pref/mon', k: 'external monitor second screen video' },
  { id: 'ethernet', n: 'Network', label: 'ETHERNET', g: 'rear', what: 'Connects the console to your network, and through it to the Midas mCloud.', spec: [['Connector', 'RJ45']], p: [18, 21], k: 'lan internet mcloud cloud update' },
  { id: 'wireless', n: 'Wireless module', g: 'rear', what: 'Wi-Fi and Bluetooth, with an antenna that is clipped to the rear.', use: 'You can take it out. The console works on without Wi-Fi.', warn: 'Only fit modules from Midas.', spec: [['Wi-Fi', '802.11 a/b/g/n/ac, 2.4 and 5 GHz'], ['Bluetooth', '5.0']], p: [21, 22], k: 'wifi antenna bluetooth internet' },
  { id: 'module', n: 'Expansion slots', label: 'EXPANSION, MODULE 1, MODULE 2', g: 'rear', what: 'Two slots for cards with more connections.', use: 'For CM-1 cards of Klark Teknik and Midas: MADI, Dante, USB and AES50.', p: 21, k: 'cm-1 cm1 dante madi recording card' },
  { id: 'faderport', n: 'Fader port', label: 'FADER PORT', g: 'rear', what: 'Four USB ports for drives or for extra faders: the HD96-FB16 fader unit.', spec: [['Connector', 'USB 3.0, type A'], ['Power', '5 V, 900 mA']], p: [19, 21], k: 'fb16 expansion more faders usb' },
  { id: 'usbhub', n: 'USB hub', label: 'USB HUB', g: 'rear', what: 'Four USB ports for drives.', spec: [['Connector', 'USB 3.0, type A'], ['Power', '5 V, 900 mA']], p: 21, k: 'stick drive storage' },
  { id: 'service', n: 'Service ports', label: 'SERVICE', g: 'rear', what: 'Two micro USB ports for service. The guide does not explain them further.', p: 148, k: 'micro usb repair' },
  { id: 'recovery', n: 'Recovery', label: 'RECOVERY', g: 'rear', what: 'A small hole beside each group of USB ports. The guide does not explain it.', p: 21, k: 'reset pinhole' },
  { id: 'mainsin', n: 'Mains inputs', label: 'AC/POWER 1, AC/POWER 2', g: 'rear', what: 'Two separate power supplies. When one fails, the other keeps the console on.', use: 'Connect both.', spec: [['Mains', '100-240 V, 50/60 Hz'], ['Power', '220 W typical, 350 W at most for each']], p: [21, 26], k: 'power cable electricity redundant' },
  { id: 'mainsw', n: 'Power switches', g: 'rear', what: 'One switch for each power supply.', warn: 'Shut the console down on the screen first. Otherwise unsaved changes can be lost.', p: [20, 21, 26], k: 'on off' },
  { id: 'fan', n: 'Fan', g: 'rear', what: 'Blows the warm air out.', warn: 'Keep it free.', p: 22, k: 'cooling hot' },
];
const T = (id, n, what, p, L, open) => ({ id, n, what, p, L, open });
const SCREENS = [
  { id: 'work', n: 'Workflows', open: 'a name in the bar at the top of the screen', tabs: [
    T('console', 'Console View', 'All groups, inputs, VCAs and outputs in one view. Tap a bank to bring it to the faders.', 52, [['Layers, Inputs, VCAs, Outputs', 'The four rows'], ['Macros', 'Lets the small meters show the fader level, gain attenuation or gain reduction']]),
    T('home', 'HOME, Overview', 'Banks of channels at the top, the selected input and output below.', 46, [['Navigation', 'Brings a bank to the faders'], ['Control Groups Navigation', 'VCA and POP groups'], ['Flip Target', 'Picks the output that the faders send to'], ['Fader Flip', 'Puts the sends on the faders']]),
    T('tags', 'HOME, Tags & Pops', 'Finds channels by a tag or a state, such as 48V or Comp On.', 48, [['System', 'Tags that the console sets itself'], ['Match All', 'Shows only channels with all chosen tags'], ['Clipping channels', 'Channels that were too loud']]),
    T('bus', 'HOME, Bus Setup', 'Changes many outputs in one go.', 49, [['Mono, Link, Stereo', 'Makes pairs'], ['LEVEL CHANGE', 'Absolute, relative or pass-thru'], ['FLEXI AUX', 'Turns an aux into one that can feed other auxes'], ['MUTE, SOLO', 'For all chosen outputs']]),
    T('osc', 'HOME, Oscillator & Talk', 'Sends the test tone or your voice to outputs.', 50, [['INTERNAL', 'Switches the tone on'], ['1 kHz', 'A fixed tone'], ['PINK NOISE', 'Noise in place of the tone'], ['SYSTEM ROUTING', 'Where it goes']]),
    T('meter', 'HOME, Meter Bridge', 'Large meters of 32 channels at a time.', 50, [['IN', 'Level'], ['GR', 'Gain reduction']]),
    T('channel', 'Channel View', 'Everything of one channel.', 51, [['Six tiles', 'Tap one to open it large'], ['Outputs', 'Changes from inputs to outputs']]),
    T('foh', 'FOH', 'Front of house: banks, one input, one output and the scenes.', 53, [['Current Scene', 'Notes and events of the scene']]),
    T('auto', 'Automation', 'Runs the show: the playlist of scenes with its events.', 54, [['PREVIOUS, GO, NEXT', 'Recall a scene'], ['IGNORE SAFES', 'The manual shows it but does not explain it'], ['Store Options', 'Store the scene'], ['Add Event', 'Adds something that happens with the scene']]),
    T('faders', 'Touch Faders', 'The faders of the surface on the screen.', 55, [['MUTE, SOLO', 'As on the surface'], ['Fader', 'Drag it']], 'Touch Faders in the middle of the layer overview'),
    T('layer', 'Layer overview', 'All settings of the 16 channels above the faders.', 56, [['From top to bottom', 'Mute, pan, 48 V and polarity, gate, compressor, effects, equaliser, solo'], ['Tap a part', 'Opens it']], 'a press on the channel tiles at the bottom') ] },
  { id: 'in', n: 'One input', open: 'SEL on an input, in HOME, Channel View or FOH', tabs: [
    T('config', 'Configuration', 'Gain, delay and main mix of the input.', [84, 85], [['48V', 'Phantom power'], ['GAIN', '-2.5 to +45 dB'], ['TRIM', '-40 to +20 dB'], ['DELAY', 'Up to 50 ms, or type the distance in metres'], ['AUX RETURN MODE', 'Makes this an effect return'], ['Solo B', 'Solos go to monitor B']]),
    T('link', 'Linking & Stereo', 'Makes a pair with the next input and chooses what goes together.', [86, 102], [['MONO, LINK, STEREO', 'Hold LINK or STEREO until the line has gone round'], ['PAN OPTIONS', 'Independent or Mirror']]),
    T('patch', 'Patching', 'Which socket feeds the input.', 87, [['Source', 'The normal input'], ['Tape Return', 'The input for a recording'], ['Direct Out', 'An output of this channel only']]),
    T('direct', 'Direct Output', 'Where the direct output takes its sound.', 88, [['PICK OFF POINT', 'After the input, after the processing or after the fader'], ['LEVEL', 'Level of the direct output']]),
    T('options', 'Options', 'The order of the parts and what scenes may not change.', 88, [['PROCESSING ORDER', 'Hold a block and move it'], ['Safes', 'A safe part does not change with a scene']]),
    T('eq', 'Equaliser', 'Four bands. Drag a dot, or use the knobs.', [92, 93], [['Tabs', 'Pick a band'], ['SHAPE', 'Shelf or bell, for the first and last band'], ['FLATTEN', 'Hold it to set all bands to 0 dB']]),
    T('filter', 'HPF and LPF', 'The filters for the lowest and highest tones.', 93, [['FILTER SLOPE', 'HPF 12 or 24 dB, LPF 6 or 12 dB per octave']]),
    T('gate', 'Gate', 'Turns the channel down when nobody speaks or plays.', 97, [['THRESHOLD', 'Level at which it opens'], ['RANGE', 'How far it closes'], ['Arrow', 'Opens the side chain filter']]),
    T('gateside', 'Gate, side chain', 'Which tones open the gate.', 97, [['SOURCE', 'The channel itself or another one'], ['LISTEN', 'Hear it on the solo bus'], ['WIDTH', '0.1, 0.3, 1 or 2 octaves']]),
    T('comp', 'Compressor', 'Makes loud and soft closer together.', [95, 96], [['KNEE', 'Hard, Medium or Soft'], ['MODE', 'Corrective, Adaptive, Creative or Vintage'], ['MAKE-UP', '0 to 24 dB']]),
    T('side', 'Compressor, side chain', 'Which tones the compressor reacts to.', 96, [['SOURCE', 'The channel itself or another one'], ['LISTEN', 'Hear it on the solo bus'], ['WIDTH', '0.1, 0.3, 1 or 2 octaves']]),
    T('sends', 'Sends', 'How much of this input goes to each aux and matrix.', 100, [['PRE FADER', 'The send ignores the fader'], ['TAP OFF POINT', 'Where in the channel the send starts'], ['UNITY', 'Hold it to set the send to 0 dB']]),
    T('ai', 'Channel AI', 'Listens to the channel, names it and suggests an EQ.', [298, 300], [['Confidence', 'How good the recording is'], ['EQ SUGGESTIONS', 'Tap one and press Apply'], ['Profile', 'Keeps a recording of this instrument']], 'the AI button at the top of an input') ] },
  { id: 'out', n: 'One output', open: 'SEL on an aux, matrix or master', tabs: [
    T('config', 'Configuration', 'Trim, delay and main mix of the output.', 89, [['TRIM', '-12 to +6 dB'], ['DELAY', 'Up to 500 ms'], ['FLEXI AUX', 'Lets this aux feed other auxes'], ['GROUP MODE', 'Uses the aux as a group']]),
    T('link', 'Linking & Stereo', 'Makes a stereo output.', [90, 103], [['MONO, LINK, STEREO', 'An odd output pairs with the next even one'], ['PAN OPTIONS', 'Independent or Mirror']]),
    T('patch', 'Patching', 'Direct input, insert and output socket.', 90, [['INPUT ZONE', 'Shows the inputs that feed the bus'], ['MUTE', 'Mutes the output socket']]),
    T('direct', 'Direct Input', 'Brings another signal straight into the output.', 91, [['Inject point selection', 'Where in the output it comes in']]),
    T('options', 'Options', 'The order of the parts and what scenes may not change.', 91, [['PROCESSING ORDER', 'Hold a block and move it'], ['Safes', 'A safe part does not change with a scene']]),
    T('osc', 'Oscillator', 'Test tone or talk on this output.', 92, [['1 kHz', 'A fixed tone'], ['PINK NOISE', 'Noise in place of the tone']]),
    T('contrib', 'Contributors', 'Which channels feed this output.', 281, [['All Contributors Pre or Post', 'Sets all of them before or after the fader']]) ] },
  { id: 'patch', n: 'Patching', open: 'Patching in the bar at the top', tabs: [
    T('patch', 'Patching', 'Connects sockets to channels: sources at the left, destinations at the right.', [66, 72], [['Locked', 'Unlock first. The lines turn from red to blue'], ['Green', 'Is patched'], ['Unpatch', 'Takes the patch away'], ['48V and GAIN', 'Of the chosen socket']]),
    T('devices', 'Available IO devices', 'Adds a stage box.', 67, [['Auto Detect', 'Finds connected boxes'], ['GenericAes50', 'For other AES50 gear']], '+ Add New Device') ] },
  { id: 'show', n: 'Shows and files', open: 'the scene name in the bar at the top', tabs: [
    T('scene', 'Scenes', 'Recall and store a scene.', 204, [['PREVIOUS, GO, NEXT', 'Recall a scene'], ['Store Options', 'Opens the choices to store'], ['Master Scene', 'Stores into the scene that is the base of all others']]),
    T('manager', 'Show Manager', 'Makes shows and puts scenes in playlists.', [203, 205], [['Open', 'Opens the chosen show. It does not load a scene'], ['Playlist Editor', 'The order of the scenes'], ['All Scenes', 'The arrow adds a scene to the playlist']], 'Show Manager in the scene window or the menu'),
    T('open', 'Open Show', 'What to take from the show file.', 79, [['Safes, IO Configuration, Master Scene', 'From the show, or keep the current ones'], ['Automate Patching', 'Lets scenes change the patching']], 'Open in the Show Manager'),
    T('files', 'File Manager', 'Copies shows and presets to and from a USB drive.', [75, 217], [['Copy To USB', 'Saves the chosen show on the drive'], ['Copy To Console', 'Loads a file from the drive'], ['Eject', 'Press before you take the drive out']], 'File Manager in the menu') ] },
  { id: 'name', n: 'Naming', open: 'Naming in the bar at the top', tabs: [
    T('list', 'Channel list', 'All channels. Tap one to name it.', 80, [['Left side', 'Inputs, auxes, matrices or masters']]),
    T('title', 'Title and color', 'Type a name and pick a color. Try the keys.', 81, [['Bottom row', 'Goes to the next channel']], 'a channel in the list'),
    T('tags', 'Tags', 'Tags find channels later, in Tags & Pops.', 83, [['Recent', 'Tags you used last']], 'the second round button'),
    T('image', 'Image', 'Picks an icon.', 82, [['User', 'Your own pictures']], 'the third round button') ] },
  { id: 'group', n: 'Groups', open: 'Groups in the bar at the top', tabs: [
    T('pop', 'POP groups', 'Puts channels in a group that comes to the faders with one key.', 99, [['Top', 'Pick a group'], ['Bottom', 'Tap the channels that belong to it'], ['UNFOLD TO', 'Area A or B of the surface'], ['Left side', 'VCA, mute and talk groups']]) ] },
  { id: 'nav', n: 'Layout and menu', open: 'Navigation in the bar at the top', tabs: [
    T('nav', 'Navigation', 'What each bank of faders shows.', [62, 63], [['Navigation Layouts', 'Five fixed ones and your own'], ['Surface Layout 1 to 3', 'Which layout goes with which page on the screen']]),
    T('assign', 'Global assignables', 'What the shortcut keys and the assignable knobs do.', [198, 200], [['Cyclic, List', 'Goes round at the end, or stops'], ['Add', 'Up to 20 pages'], ['Assignables', 'Hold one and drag it to a key']], 'Edit under Global Assignables Presets'),
    T('clip', 'Clipped Channels', 'Lists channels that were too loud.', [61, 62], [['Threshold, Occurrences', 'How loud and how often'], ['Trim -0.5 dB', 'Turns all of them down a little'], ['Clear', 'Empties the list']], 'Clipped Channels'),
    T('bar', 'Customise Toolbar', 'Drag your favourites into the bar at the top.', 46, [['Workflows, Devices, Configuration, System', 'What you can choose']], 'Customise Toolbar in the menu'),
    T('menu', 'MENU', 'Everything else, and Shutdown.', 282, [['Shutdown', 'Hold it until the line has gone round'], ['User', 'Change the user or lock the screen']], 'MENU at the top right'),
    T('lock', 'Console Locked', 'The lock screen.', 101, [['Unlock Console', 'Goes back to work']], 'the user in the menu') ] },
  { id: 'man', n: 'Manchino', open: 'Manchino in the bar at the top', tabs: [
    T('line', 'Linecheck', 'Changes many channels in one go. Pick them at the left.', [284, 285], [['Multiple Select', 'Choose more than one'], ['Right side', 'Knobs for all chosen channels'], ['Safes', 'For all chosen channels']]),
    T('eq', 'Equaliser', 'One EQ for all chosen channels.', 287, [['Right side', 'Gain, frequency and width of the band']]),
    T('comp', 'Compressor', 'One compressor setting for all chosen channels.', 289, [['Right side', 'The knobs of the compressor']]),
    T('gate', 'Gate', 'One gate setting for all chosen channels.', 290, [['Right side', 'The knobs of the gate']]),
    T('sends', 'Sends', 'Sends of all chosen channels.', 293, [['Absolute, Relative, Pass-thru', 'How the change works'], ['UNITY', 'Hold it to set them to 0 dB']]) ] },
  { id: 'pref', n: 'Preferences', open: 'Preferences in the menu', tabs: [
    T('mon', 'Monitor', 'Everything of monitor A and B.', [113, 114, 223], [['Delay', 'Up to 500 ms, for speakers far from the stage'], ['Talkback Ducker', 'Turns the music down when somebody talks'], ['Limiter', 'Protects your ears from loud peaks'], ['Sources', 'What you hear when nothing is soloed']]),
    T('talk', 'Talk & Oscillator', 'Talk microphone and test tone.', [115, 116, 225], [['LEVEL', 'Off to +10 dB'], ['FREQUENCY', '50 Hz to 5 kHz'], ['System Routing', 'Where talk and tone go']]),
    T('solo', 'Solo System', 'How solo works.', [111, 226], [['Solo In Place', 'Mutes the other inputs instead of using the solo bus. Use it with care and turn it off afterwards'], ['Select Follows Solo', 'A soloed channel is also selected']]),
    T('dsp', 'DSP', 'Clock, stage connections and meters.', [227, 228], [['Clocking', 'Which device sets the clock'], ['SNAKE', 'Optical up to 500 m, copper up to 100 m'], ['HYPERMAC', 'Both snakes carry the same, as a spare'], ['Metering', 'Meters before the fader, slower or later']]),
    T('delay', 'Delay Compensation', 'Keeps channels with inserts in time with the others.', [237, 239], [['Number of inserts', '1, 2 or 3 to correct for'], ['Align All Outputs', 'All outputs leave at the same moment']], 'the title in DSP Configuration'),
    T('hw', 'Hardware', 'Brightness and colors.', 229, [['GLOBAL', 'All lights together'], ['LAMP', 'The lamps above the surface']]) ] },
  { id: 'fx', n: 'Effects', open: 'Effect Rack in the menu', tabs: [
    T('rack', 'Effects Rack', 'All effects, in 24 slots.', [125, 127], [['Slot', 'A large effect takes three slots, small ones share one'], ['Effect Sub-Slots', 'The parts of a shared slot']]),
    T('new', 'New effect', 'Picks an effect for the slot.', 129, [['Tabs', 'Reverb, delay, dynamics, equaliser, modulation, distortion'], ['+ Add Effect', 'Puts it in the slot']], '+ New Effect') ] },
  { id: 'shout', n: 'Shout', open: 'Shout Configuration in the menu', tabs: [
    T('assign', 'Shout Configuration', 'A small intercom inside the console: 16 inputs to 12 groups.', [116, 119], [['Assignment', 'Who hears a group'], ['Matrix Mixer', 'Tap a crossing to let an input talk to a group. Try it'], ['Presets', 'Stores the setup']]) ] },
];
const GAPS = [
  'Screens: the quick start guide of the HD96-AIR shows almost no pages. It names an HD96-AIR Owner\'s Manual, but we found none on the Midas site. The pages here come from the HD96-24 manual, version 2.0 of October 2021. The guide says that the AIR takes all the power and processing of the HD96-24 and has the same 21 inch touch screen.',
  'Software: the photos of the AIR show newer software. Its bar at the top, colors and faders look different from the pages here.',
  'Shortcut keys: the guide says that you choose their functions. The names on the model are those in the photos of Midas. The guide does not say if they are the factory setting.',
  'SERVICE and RECOVERY at the rear: the guide does not explain them.',
  'Size: the drawing on page 27 gives 805.82 x 434.98 x 199.23 mm. The specifications on page 148 give 805.8 x 464.5 x 210.5 mm and do not say what is counted.',
  'Raised screen: photos show that the part with the screen can stand up on two struts. The guide does not describe it, so the model shows it flat.',
];
const UNSURE = [
  'Lights, meters, displays and the screen show an example, not a real show.',
  'The shape of the sides, the hand rests and the feet is taken from photos, not from a drawing.',
  'The headphone sockets: the photos show one on both sides, the specifications list one.',
];
const FROM24 = p => [p].flat().map(n => n + 1000);
const MENUS = {
  title: 'Touch screen',
  intro: 'Pick a page to see the screen and what is on it. You can also press the names, tabs and buttons on the screen itself. The pages come from the HD96-24 manual, because the AIR has the same screen and no full manual of its own. Newer software looks different.',
  frame: 'menu.html',
  tabs: SCREENS.map(s => ({ n: s.n, p: FROM24([s.tabs[0].p].flat()[0]), what: 'Opens with ' + s.open + '.', items: s.tabs.map(t => ({ n: t.n, p: FROM24(t.p), what: t.what, go: s.id + '/' + t.id, k: t.L.map(l => l[0]).join(' ') })) })),
};
const TASKS = [
  { n: 'Switch the console on', say: 'start, power up, boot', steps: ['Mute the speakers, wedges and in-ears first.', 'Connect both mains cables.', 'Switch on both power switches at the rear.', 'Wait for the first page on the screen, then unmute the speakers.'], c: ['mainsin', 'mainsw', 'tscreen'], p: 26 },
  { n: 'Switch the console off', say: 'shutdown, power off, turn off', steps: ['Save your show.', 'Press Menu in the bar at the top of the screen.', 'Hold the red SHUTDOWN button until the line has gone all the way round it.', 'The screen goes black, shows the logo and goes black again. Now switch off both power switches.'], c: ['tscreen', 'mainsw'], go: 'nav/menu', p: [20, 26] },
  { n: 'Put the main mix back on the faders', say: 'left right mono, master volume, main level', steps: ['Press UNFOLD under MASTER.', 'Move the faders.'], c: ['unfoldmaster', 'fader', 'slcd'], p: 21 },
  { n: 'Set the monitor level with a fader', say: 'speakers louder, control room, listening level', steps: ['Press UNFOLD under MONITOR.', 'Move the faders.'], c: ['unfoldmon', 'fader', 'monmeter'], p: 21 },
  { n: 'Change the headphone volume', say: 'phones louder, softer, cans', steps: ['Turn the PHONES knob.', 'Press MUTE under it to switch the headphones off or on.'], c: ['hplevel', 'hpmute', 'hpsocket'], p: 21 },
  { n: 'Talk to the stage', say: 'talkback, speak to band, intercom', steps: ['Connect a microphone to TALK at the rear.', 'Set its level with TALK GAIN.', 'Pick where it goes on the Talk & Oscillator page.', 'Press TALK.'], c: ['talkin', 'talkgain', 'talk'], go: 'pref/talk', p: [21, 1225] },
  { n: 'Make TALK work only while I hold it', say: 'momentary, latching, talk stays on', steps: ['The TALK key can work both ways.', 'The quick start guide does not say where you set it.'], c: ['talk'], p: 21 },
  { n: 'Listen to a channel with SEL', say: 'solo, pfl, check microphone, solo follows select', steps: ['Open the Solo page in Preferences.', 'Switch on Input Solo Follows Select.', 'Press SEL on a strip. You now hear that channel in the headphones.'], c: ['sel', 'hplevel', 'tscreen'], go: 'pref/solo', p: [21, 1226] },
  { n: 'Turn something on the screen with a real knob', say: 'one shot pot, assign rotary, turn gain', steps: ['Go to the Assignables page in the bar at the side of the screen, with its arrows.', 'Touch the control on the screen. The first assignable knob takes it over.', 'Press the key beside that knob to keep it there. The key turns green. Press it again to let it go.'], c: ['assrot', 'asskey', 'tscreen'], p: [21, 1061] },
  { n: 'Change what the shortcut keys do', say: 'assign keys, custom buttons, macros', steps: ['Open Global Assignables.', 'Press Edit.', 'Hold a function and drag it to a key.'], c: ['shkey', 'shlcd'], go: 'nav/assign', p: [21, 1198, 1200] },
  { n: 'See more shortcut keys', say: 'next page, other shortcuts', steps: ['Press ◀ or ▶ under the displays.'], c: ['shpage', 'shlcd'], p: 21 },
  { n: 'Set the input level of a channel', say: 'lower gain, raise gain, too loud, distortion, clipping, microphone level', steps: ['Select the channel on the screen.', 'Open Configuration.', 'Change GAIN while you watch the meter.'], c: ['tscreen'], go: 'in/config', p: 1084 },
  { n: 'Switch on phantom power', say: '48 volt, condenser microphone, 48v', steps: ['Select the channel on the screen.', 'Open Configuration and press 48V.'], c: ['tscreen'], go: 'in/config', p: 1084 },
  { n: 'Take away rumble', say: 'low cut, high pass, wind noise, handling noise, hum', steps: ['Select the channel on the screen.', 'Open Equaliser, Filters.', 'Switch the high-pass filter on and raise its frequency until the rumble is gone.'], c: ['tscreen'], go: 'in/filter', p: 1093 },
  { n: 'Change the tone of a channel', say: 'eq, equalizer, bass, treble, sounds dull, sounds sharp', steps: ['Select the channel on the screen.', 'Open Equaliser and switch it on.', 'Drag a dot in the picture, or change gain, frequency and width of that band.'], c: ['tscreen'], go: 'in/eq', p: [1092, 1093] },
  { n: 'Set the EQ back to flat', say: 'reset eq, neutral, clear equaliser', steps: ['Open the Equaliser page of the channel.', 'Hold FLATTEN for two seconds, until the line has gone round it.'], c: ['tscreen'], go: 'in/eq', p: 1093 },
  { n: 'Make a voice more even', say: 'compressor, compression, level jumps, loud and soft', steps: ['Select the channel on the screen.', 'Open Compressor and switch it on.', 'Lower the threshold until it works on loud words.', 'Bring the level back with the make-up gain.'], c: ['tscreen'], go: 'in/comp', p: 1095 },
  { n: 'Reduce noise between sentences', say: 'gate, background noise, noise gate, bleed', steps: ['Select the channel on the screen.', 'Open Gate and switch it on.', 'Set the threshold so that the voice opens it.'], c: ['tscreen'], go: 'in/gate', p: 1097 },
  { n: 'Make a monitor mix with the faders', say: 'aux send, wedge, in-ear, sends on fader, stage monitor, flip', steps: ['Select the output of the monitor.', 'Press Flip in the bar at the top. It turns green.', 'Move the faders. They are now the sends to that output.', 'Press Flip again to go back.'], c: ['tscreen', 'fader'], go: 'work/home', p: 1060 },
  { n: 'Reach more channels', say: 'other channels, change layer, bank, page, more inputs', steps: ['Tap a bank on the Home page of the screen.'], c: ['tscreen'], go: 'work/home', p: 1046 },
  { n: 'Add more real faders', say: 'fb16, fader expansion, more strips', steps: ['Connect an HD96-FB16 fader unit to a FADER PORT at the rear.'], c: ['faderport'], p: [19, 21] },
  { n: 'Connect a stage box', say: 'dl231, dl251, dl155, add device, remote inputs, dn9680', steps: ['Nearby: connect the box to an AES50 port with shielded CAT5E cable.', 'Far away: connect a Klark Teknik DN9680 to a SNAKE port, and the box to the DN9680.', 'Open Patching and press + Add New Device.', 'Give each box of the same family its own ID number.'], c: ['aes50', 'snake', 'tscreen'], go: 'patch/devices', p: [22, 23, 24, 1067] },
  { n: 'Update the software of a stage box', say: 'firmware, sync io, box not working', steps: ['Connect all boxes.', 'Open Update Manager.', 'Press Sync I/O and follow the steps.'], c: ['tscreen', 'aes50'], p: 23 },
  { n: 'Patch an input to a channel', say: 'route input, assign socket, patching, wrong channel', steps: ['Open Patching and press Locked to unlock it.', 'Pick the box at the left and tap its socket.', 'Pick Inputs at the right and tap the channel. Green means patched.', 'Lock the page again.'], c: ['tscreen'], go: 'patch/patch', p: [1066, 1072] },
  { n: 'Use the XLR sockets for digital sound', say: 'aes3, aes ebu, digital input, spdif', steps: ['Each pair of inputs or outputs can be switched to AES3.', 'Connect a 110 Ω AES cable to the first socket of the pair. It carries both channels.'], c: ['linein', 'lineout'], p: [21, 23] },
  { n: 'Name a channel and give it a color', say: 'label, rename, scribble strip, colour, icon', steps: ['Open Naming.', 'Tap the channel.', 'Type the name and tap a color.', 'Go to the next channel in the bottom row.'], c: ['tscreen', 'slcd'], go: 'name/title', p: [1080, 1081] },
  { n: 'Save the settings as a scene', say: 'store scene, snapshot, memory, preset', steps: ['Press the scene name at the top of the screen.', 'Press Store Options.', 'Press New Scene, or Current Scene to store over it.'], c: ['tscreen'], go: 'show/scene', p: 1204 },
  { n: 'Recall a scene', say: 'load scene, next song, go', steps: ['Press the scene name at the top of the screen.', 'Tap the scene in the list.', 'Press GO. NEXT goes to the one after it.'], c: ['tscreen'], go: 'show/scene', p: 1204 },
  { n: 'Copy a show to a USB drive', say: 'backup, export, save on stick', steps: ['Put the drive in the USB port on the surface.', 'Open File Manager in the menu.', 'Pick the show and press Copy To USB.', 'Press Eject before you take the drive out.'], c: ['usbtop', 'tscreen'], go: 'show/files', p: [21, 1217] },
  { n: 'Use my shows from the cloud', say: 'mcloud, online backup, login, forgot usb stick', steps: ['Connect the console to the internet, with a cable or Wi-Fi.', 'Log in to your mCloud account on the User Login page.', 'Your files are then in Show Manager.'], c: ['ethernet', 'wireless', 'tscreen'], go: 'show/manager', p: [18, 19] },
  { n: 'See if my show is safe in the cloud', say: 'synced, pending, syncing, conflicted, error, mcloud status', steps: ['Synced: the cloud has every version.', 'Pending: a newer version is waiting to go there.', 'Syncing: files are on their way.', 'Conflicted: the show was changed on the console and in the cloud. Pick the right one.', 'Error: a problem with this show, such as no contact with the cloud.'], c: ['tscreen'], p: 20 },
  { n: 'Take out the Wi-Fi module', say: 'remove wireless, no wifi allowed, antenna', steps: ['Unclip the antenna.', 'Remove the two screws at the sides of the antenna.', 'Slide the plastic window off over the antenna.', 'Pull out the module. The console works on without Wi-Fi.'], c: ['wireless'], p: 22 },
  { n: 'Show the screen on another monitor', say: 'hdmi, external display, second screen', steps: ['Connect HDMI 1 for a copy of the touch screen.', 'Connect HDMI 2 for a second screen with its own pages.'], c: ['hdmi1', 'hdmi2'], p: 21 },
  { n: 'Find channels that are too loud', say: 'clipping, distortion, red light, overload', steps: ['Open Clipped Channels.', 'Press Trim -0.5 dB to turn all of them down a little.', 'Press Clear and see if they come back.'], c: ['tscreen'], go: 'nav/clip', p: [1061, 1062] },
  { n: 'Lock the screen', say: 'lock console, password, break', steps: ['Press MENU and tap your user.', 'Choose to lock the screen.', 'Press Unlock Console to go on.'], c: ['tscreen'], go: 'nav/lock', p: [19, 1101] },
];
