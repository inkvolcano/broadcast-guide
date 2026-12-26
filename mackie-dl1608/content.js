/* Mackie DL1608 and DL806 guide: controls, tasks and page settings. The app screens and shared app tasks are in ../mackie-dl16s/, the models in device.js. */
{
const G = MFGUIDE(['1608', '806'], 'https://archive.org/download/manualsonline-id-a2bce7a8-6fea-4620-b370-2181ee18d6df/a2bce7a8-6fea-4620-b370-2181ee18d6df.pdf'), { X, T } = G, XLR = ['Pins', '1 shield, 2 hot (+), 3 cold (-)'];
const CONTROLS = [
  X('gain', 'panel', 'GAIN knobs', { label: 'GAIN', what: 'Set how loud each microphone or line signal comes in. This is the only sound setting on the mixer itself, the rest is in the app.', spec: [['XLR', '0 to 60 dB'], ['1/4" line', '-20 to +40 dB, no change (U) at 10 o\'clock']], use: 'These are analog knobs, so a snapshot can not store or recall them. When the mixer stands out of reach, set them a little lower, so there is room for louder sound.', p: ['h11'], k: 'level microphone louder softer trim volume' }),
  X('sig', 'panel', 'Signal and overload lights', { label: 'Beside each GAIN knob', what: 'Show the level of each input.', spec: [['Green', 'There is a signal, above -20 dBu'], ['Red', 'Too loud, 3 dB before clipping']], use: 'When a light turns red often, turn the GAIN knob down.', p: ['h11'], k: 'led clip peak distortion sig ol' }),
  X('phones', 'panel', 'Phones output', { label: 'Headphone sign', what: 'Output for stereo headphones.', spec: [['Connector', '6.3 mm (1/4") stereo jack'], ['Wiring', 'Tip left, ring right, sleeve ground']], warn: 'The headphone amplifier is loud and can damage your hearing. Turn the knob all the way down before you connect headphones or press solo.', p: ['h12'], go: 'quick', k: 'headphone koptelefoon' }),
  X('level', 'panel', 'PHONES knob', { label: 'PHONES', what: 'Volume of the headphones, from off to the most.', use: 'This is an analog knob, so a snapshot can not store or recall it.', p: ['h12'], go: 'quick', k: 'headphone volume koptelefoon' }),
  X('dock', 'tray', 'iPad dock connector', { what: 'Slide the iPad in from the right, with its home button at the left, until it clicks on this connector. Then it charges, controls the mixer without Wi-Fi, and can record and play.', spec: [['Lightning version', 'iPad 4th generation, iPad mini to mini 4, iPad Air and Air 2'], ['30-pin version', 'iPad 2 and iPad 3rd generation']], use: 'The iPad mini and iPad Air need another tray insert. It is sold separately. The model shows the Lightning version.', p: ['h5', 'h6'], go: 'dev', k: 'lightning 30-pin ipad charge connect wired' }),
  X('tray', 'tray', 'iPad tray', { what: 'Holds the iPad. The insert that comes with the mixer fits the iPad 2, 3rd and 4th generation.', use: 'To change the insert, take out its four screws and slide it out. If you swap often, you can leave the screws hand-tight.', p: ['h6', 'h7', 'h8', 'h9'], k: 'insert ipad mini air screws' }),
  X('padlock', 'tray', 'Holes for the PadLock', { what: 'The PadLock is a small bracket that comes with the mixer. It locks the iPad in the tray.', spec: [['To fit it', 'Slide it from right to left against the iPad, then tighten its two security screws by hand with the wrench']], warn: 'Slide it sideways, not down. It makes theft harder, but not impossible.', p: ['h10'], k: 'security theft lock ipad' }),
  X('xlrin', 'rear', 'MIC/LINE inputs, XLR', { label: 'MIC/LINE', what: 'For microphones or balanced line signals. On the DL1608 these are inputs 1 to 12, on the DL806 1 to 4.', spec: [['Connector', 'XLR'], XLR, ['Input impedance', '3 kΩ'], ['Highest level', '+21 dBu']], p: ['h15', 'h25'], go: 'routing', k: 'microphone mic microfoon xlr line' }),
  X('combo', 'rear', 'MIC/LINE inputs, combo', { label: 'MIC/LINE', what: 'Take an XLR plug or a 6.3 mm (1/4") jack plug. On the DL1608 these are inputs 13 to 16, on the DL806 5 to 8.', spec: [XLR, ['1/4" balanced (TRS)', 'Tip hot, ring cold, sleeve shield'], ['1/4" unbalanced (TS)', 'Tip hot, sleeve shield']], p: ['h15'], go: 'routing', k: 'jack line keyboard' }),
  X('main', 'rear', 'Main outputs L and R', { label: 'MAIN OUTS', what: 'The main mix, for powered speakers or an amplifier.', spec: [['Connector', 'XLR'], XLR], p: ['h16'], go: 'geq', k: 'speaker pa master luidspreker uitgang' }),
  X('aux', 'rear', 'Aux sends', { label: 'AUX SENDS', what: 'Separate mixes for stage monitors, headphone amplifiers or effects. The DL1608 has six, the DL806 four.', spec: [['Connector', '6.3 mm (1/4") jack, balanced or unbalanced']], use: 'Balanced cables are less noisy.', p: ['h16', 71], try: [['Choose an aux', 'mixsel']], go: 'mixsel', k: 'monitor wedge in-ear effect foldback' }),
  X('pwrsw', 'rear', 'Power switch', { label: 'POWER', what: 'Press the top for on, the bottom for off.', use: 'Turn the mixer on before the amplifiers and powered speakers. That lowers the chance of a thump in the speakers.', p: ['h14'], k: 'on off aan uit' }),
  X('ledpw', 'rear', 'POWER light', { label: 'POWER', what: 'Green when the mixer is on.', use: 'When it stays off, check the power supply, the cables and the outlet.', p: ['h14'], k: 'led lamp' }),
  X('phan', 'rear', 'Phantom power switch', { label: 'PHANTOM', what: 'Gives 48 V to all XLR microphone inputs at once, for condenser microphones. Press the top for on.', warn: 'Never plug in unbalanced or ribbon microphones while it is on. Turn the master fader down before you connect a microphone. After you switch it off, wait about 15 seconds until the light is out.', p: ['h14', 'h15'], k: '48v phantom condenser fantoomvoeding' }),
  X('ledph', 'rear', 'PHANTOM light', { label: 'PHANTOM', what: 'Red when phantom power is on.', p: ['h15'], k: 'led lamp 48v' }),
  X('dc', 'rear', 'Power connector', { label: '12VDC 48 W', what: 'For the power supply that comes with the mixer, which Mackie calls the Power Block.', spec: [['Power supply', '100 to 240 V'], ['Output', '12 V DC'], ['Plug', 'With a locking ring. Turn it clockwise, not too tight']], use: 'The light on the power supply is green when it works.', p: ['h13'], k: 'mains adapter supply stroom' }),
  X('net', 'rear', 'Network connector', { what: 'Connects the mixer to a Wi-Fi router, so you can control it wirelessly.', spec: [['Connector', 'RJ45, 100 Mb'], ['Cable', 'CAT5, to a LAN port of the router, not WAN']], use: 'The mixer has no Wi-Fi of its own.', p: ['h17', 182], go: 'dev', k: 'ethernet router wifi wireless lan netwerk' }),
  X('reset', 'rear', 'Force update button', { what: 'Sits in a small hole between the power and network connectors. Press it with a bent paper clip while you switch the mixer on, and the mixer loads its firmware again.', warn: 'Save your show on the iPad first, or you may lose it. Do this only when support asks for it.', p: ['h18'], k: 'firmware update reset' }),
  X('lock', 'rear', 'Kensington lock slot', { label: 'Lock sign with a K', what: 'For a cable lock.', p: ['h17'], k: 'kensington security theft slot' }),
];
const TASKS = [
  T('Set the gain of a microphone', 'gain level louder softer mic microfoon volume input', ['Turn the GAIN knob of the input all the way down.', 'Let the person talk or play as loud as in the show.', 'Turn the knob up until the light beside it is green, and not red.'], ['gain', 'sig'], undefined, ['h11']),
  T('Switch phantom power on', '48v phantom condenser fantoomvoeding', ['Turn the master fader down.', 'Press the top of the PHANTOM switch. It works for all XLR inputs at once.'], ['phan', 'ledph'], undefined, ['h14']),
  T('Dock an iPad', 'connect ipad wired lightning charge', ['Slide the iPad from right to left into the tray, with the home button at the left.', 'Push until it sits on the connector.', 'Open Master Fader.'], ['tray', 'dock'], 'dev', ['h5']),
  T('Control the mixer wirelessly', 'wifi router ipad iphone connect verbinden', ['Connect the network connector to a LAN port of a Wi-Fi router.', 'Put the iPad on the Wi-Fi of that router.', 'Open Master Fader, tap the Devices symbol and tap your mixer.'], ['net'], 'dev', ['h17', 182]),
  T('Record the mix', 'record stereo ipad opnemen', ['Dock the iPad.', 'Tap the round Record symbol at the top of the app.', 'Press record.'], ['dock'], 'rec16', ['h5', 225]),
  ...G.tasks(['xlrin', 'combo'], ['phones', 'level'], ['aux'], []).filter(t => !/^(Set the gain|Switch phantom)/.test(t.n)),
];
const d = 22.5, y = .9;
globalThis.CONTENT = {
  title: 'Mackie DL1608 and DL806', maker: 'Mackie', example: 'I want to set the gain of a microphone',
  intro: 'Digital mixers from Mackie with a tray for an iPad, which is their screen.',
  models: [{ id: '1608', n: 'DL1608', over: { intro: 'Digital mixer from Mackie with 16 inputs and a tray for an iPad, which is its screen. Turn it, tap a part, and read what it does.' } }, { id: '806', n: 'DL806', over: { intro: 'Digital mixer from Mackie with 8 inputs and a tray for an iPad, which is its screen. Turn it, tap a part, and read what it does.' } }],
  manual: { url: G.page('h1'), page: G.page, label: G.label, name: "DL806 and DL1608 Owner's Manual", note: "The Owner's Manual is about the hardware, the Master Fader V5.0 Reference Guide is about the app. Both are Mackie's own manuals, from the Internet Archive and the website of a dealer." },
  floor: -.01, dist: d, center: [0, y, 0],
  views: { angle: { n: 'Angle', az: 28, el: 34, d, t: [0, y, 0] }, top: { n: 'Top', az: 0, el: 87, d: d * 1.05, t: [0, y, 0] }, front: { n: 'Front', az: 0, el: 14, d: d * .85, t: [0, y, 0] }, rear: { n: 'Rear', az: 180, el: 34, d: d * .8, t: [0, y, -2] }, side: { n: 'Side', az: 88, el: 3, d: d * .85, t: [0, y, 0] } },
  start: { n: 'Pick a part', what: 'Drag to turn the mixer, and tap any knob or connector. A working copy of the Master Fader app is further down.' },
  groups: [{ id: 'panel', n: 'Knobs and headphones', zoom: 4 }, { id: 'tray', n: 'iPad tray', zoom: 4 }, { id: 'rear', n: 'Connectors', zoom: 4 }],
  controls: CONTROLS, tasks: TASKS,
  modelNote: "Sizes and places were measured in Mackie's scale drawings on pages 29 to 32 of the Owner's Manual. Prints and colours follow Mackie's panel drawings and photos.",
  gaps: [
    'The model has no iPad in the tray. The working copy of the app further down shows its screen.',
    'Mackie gives no picture of the bottom. The PadLock bracket is not drawn.',
    'The app changes with updates. This copy follows version 5.0, so your version can look different.',
    'Pages that the guide only describes in words are not drawn.',
  ],
  menus: G.menus,
};
}
