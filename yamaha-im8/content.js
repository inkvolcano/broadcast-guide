/* Yamaha IM8 mixing consoles. All facts from the IM8 Owner's Manual. p = page of the PDF file (24 to 27 are printed 166 to 169). */
const CONTENT = (() => {
  const PDF = 'https://data.yamaha.com/files/download/other_assets/2/335582/im8_en_om_a0.pdf';
  const make = n => {
    const A = [], X = (id, g, n, o) => A.push({ id, g, n, ...o, ...(o.spec ? { spec: [['Specification', o.spec]] } : {}) }), T = [], K = (n, say, steps, c, at, p) => T.push({ n, say, steps, c, p });
    const lamps = n == 40 ? 'three' : 'two', w = { 40: '1716', 32: '1471.5', 24: '1227' }[n], kg = { 40: '51.5', 32: '44.4', 24: '37.8' }[n];
    const cable = 'Needs a special insert cable, sold separately: tip is send, ring is return, sleeve is ground.', pfl = 'Turn off all PFL switches first: PFL goes before AFL.';
    /* inputs */
    X('micin', 'in', 'INPUT A jacks, mono channels', { label: 'INPUT A', what: `Balanced XLR inputs for channels 1 to ${n}, for microphones or instruments.`, use: 'Use INPUT A or INPUT B on a channel, not both.', spec: 'XLR-3-31. Pin 1 ground, 2 hot, 3 cold. Input impedance 3 kΩ.', p: [8, 25] });
    X('linein', 'in', 'INPUT B jacks, mono channels', { label: 'INPUT B', what: 'Balanced phone inputs for the same channels. Balanced and unbalanced plugs both fit.', use: 'Use INPUT A or INPUT B on a channel, not both.', spec: 'TRS phone. Tip hot, ring cold, sleeve ground. Input impedance 10 kΩ. No phantom power: that goes to INPUT A.', p: [8, 9, 25] });
    X('insert', 'in', 'INSERT jacks, mono channels', { label: 'INSERT', what: 'Send and return in one jack, between the compressor and the equalizer. For a graphic equalizer or noise filter in that channel.', use: cable, spec: 'TRS phone, nominal level 0 dBu.', p: [8, 25, 26] });
    X('direct', 'in', 'DIRECT OUT jacks', { label: 'DIRECT OUT', what: 'Sends out each mono channel after its compressor.', use: 'A Yamaha dealer can change an internal jumper so the signal comes from just before or just after the channel fader. There is a fee.', spec: 'Phone jack, impedance balanced, nominal 0 dBu.', p: [8, 26] });
    X('stin', 'in', 'STEREO INPUT jacks 1 to 4', { label: 'STEREO INPUT', what: 'Line inputs for the four stereo channels, for example for a synthesizer. INPUT A is a pair of phone jacks, INPUT B a pair of RCA jacks.', use: 'Use INPUT A or INPUT B on a channel, not both.', spec: 'Unbalanced, 10 kΩ.', p: [8, 25] });
    X('auxretj', 'in', 'AUX RETURN jacks 1 to 4', { label: 'AUX RETURN', what: 'Stereo line inputs, usually for the signal that comes back from a reverb or delay. They also work as extra stereo inputs.', use: 'With a plug in L/MONO only, the same signal goes to left and right.', spec: 'Phone, unbalanced, nominal +4 dBu.', p: [13, 25] });
    X('twotrj', 'in', '2TR IN jacks, rear', { label: '2TR IN', what: 'RCA stereo input for a CD player or a similar source. Goes to the stereo or MONO bus.', use: 'Sound from here, from the front jack and from USB is mixed together.', spec: 'RCA, nominal −10 dBV.', p: [13, 25] });
    X('front2tr', 'in', '2TR IN mini jack, front', { label: '2TR IN, front', what: 'Stereo mini jack under the front edge, for a portable player. The same input as the rear 2TR IN jacks.', spec: '3.5 mm stereo jack.', p: [13, 20, 25] });
    X('tbmic', 'in', 'TALKBACK MIC IN jack', { label: 'TALKBACK MIC IN', what: 'Input for the talkback microphone.', spec: 'XLR-3-31, unbalanced, nominal −50 dBu.', p: [15, 25] });
    /* channel top */
    X('v48', 'ch', '+48V switch and lamp', { label: '+48V', what: 'Phantom power for the INPUT A jack of that channel, for condenser microphones. The lamp is lit when it is on.', use: 'Turn off the amplifiers and turn down the STEREO OUT and GROUP OUT faders before you switch it.', warn: 'Leave it off unless a condenser microphone is connected. Other devices may be damaged. Balanced dynamic microphones are not affected.', spec: '+48 V DC on pins 2 and 3.', p: 9 });
    X('pad', 'ch', '26dB switch', { label: '26dB', what: 'Lowers the input of a mono channel by 26 dB.', use: 'On for a line level device, off for a microphone. It also changes the GAIN range.', p: 9 });
    X('gain', 'ch', 'GAIN knob', { label: 'GAIN', what: 'Sets how sensitive the input is.', use: 'The values printed on a light ground count when the 26dB switch is on.', spec: 'Mono: −60 to −16 dB, or −34 to +10 dB with 26dB on. Stereo: −34 to +10 dB.', p: 9 });
    X('phase', 'ch', 'Phase switch', { label: 'Phase', what: 'Inverts the phase of the input.', use: 'Try it when microphones cancel each other, for example when the bass drum does not come forward in the mix.', p: [9, 20] });
    X('hpf', 'ch', 'High pass filter switch', { label: '/80', what: 'Cuts the low end of a mono channel.', spec: 'Below 80 Hz, 12 dB per octave.', p: 9 });
    X('comp', 'ch', 'COMP knob and lamp', { label: 'COMP', what: 'One knob compressor on every mono channel. Turning it right raises the ratio, and the output gain follows by itself. The lamp lights while the compressor works.', use: 'Do not set it too high: the higher average level may cause feedback.', p: [10, 25] });
    X('eqg', 'ch', 'EQ gain: HIGH, HI-MID, LO-MID, LOW', { label: 'EQ gain', what: 'Boosts or cuts each of the four bands. At the ▼ mark the band is flat.', spec: '±15 dB. HIGH 10 kHz and LOW 100 Hz shelving. On stereo channels HI-MID is fixed at 3 kHz and LO-MID at 800 Hz.', p: 10 });
    X('eqf', 'ch', 'EQ frequency: HI-MID, LO-MID', { label: 'EQ frequency', what: 'Sets the center frequency of the two middle bands on mono channels.', spec: 'HI-MID 400 Hz to 8 kHz, LO-MID 80 Hz to 1.6 kHz.', p: 10 });
    X('eqon', 'ch', 'EQ ON switch', { label: 'EQ ON', what: 'Turns the equalizer of the channel on or off.', p: 10 });
    X('aux', 'ch', 'AUX 1 to 8 knobs', { label: 'AUX 1-8', what: 'Set how much of the channel goes to each of the eight AUX buses, for monitors or effects.', use: 'Usually set them close to the ▼ mark, the nominal level.', p: 10 });
    X('pre', 'ch', 'PRE switches', { label: 'PRE', what: 'One switch for each pair of AUX buses. On: the signal is taken after the equalizer and before the channel fader, so the fader does not change it. Off: after the fader.', use: 'A dealer can change an internal jumper so the pre-fader signal comes from before the equalizer. It then also flows when the channel ON switch is off.', p: 10 });
    X('pan', 'ch', 'PAN knob', { label: 'PAN', what: 'Places a mono channel between the odd groups with stereo left, and the even groups with stereo right.', use: 'The panel is marked L and ODD on the left, R and EVEN on the right.', p: [10, 30] });
    X('bal', 'ch', 'BAL knob', { label: 'BAL', what: 'Balance of a stereo channel. The left input goes to the odd groups and stereo left, the right input to the even groups and stereo right.', p: 10 });
    X('on', 'ch', 'Channel ON switch and lamp', { label: 'ON', what: 'Turns the channel on. The lamp is lit when it is on, and goes dark when the channel is muted.', use: 'With ON off, the channel can still be heard through PFL.', p: 10 });
    X('meterc', 'ch', 'Input meter', { label: 'PEAK, 0, -20', what: 'Three lamps for the channel level after the equalizer: −20 dB, 0 (nominal) and PEAK.', use: 'PEAK lights red 3 dB before the signal clips.', p: 10 });
    X('bus', 'ch', 'Bus assign switches', { label: '1-2 to MONO', what: 'Choose where the channel goes: group pairs 1-2, 3-4, 5-6 and 7-8, ST for the stereo bus, MONO for the mono bus.', use: 'The channel ON switch must be on too.', p: 10 });
    X('mute', 'ch', 'MUTE switches 1 to 4', { label: 'MUTE 1-4', what: 'Put the channel in mute group 1, 2, 3 or 4. The MUTE MASTER switch with that number then mutes it.', p: [10, 15] });
    X('pfl', 'ch', 'Channel PFL switch and lamp', { label: 'PFL', what: 'Lets you hear the channel before its fader in PHONES and MONITOR OUT.', p: 11 });
    X('fader', 'ch', 'Channel faders', { label: 'Faders', what: 'Set the output level of each channel, and the balance between them.', use: 'Keep faders of unused channels all the way down, which lowers the noise.', spec: 'The nominal position (0) is 10 dB below the top.', p: [11, 25] });
    /* returns and tape */
    X('auxretaux', 'ret', 'STEREO AUX RETURN: AUX 1 to 4 knobs', { label: 'Return to AUX', what: 'Send a return, left and right mixed, to AUX buses 1 to 4.', use: 'The ▼ mark is nominal level, 0 dB.', p: 13 });
    X('auxretbus', 'ret', 'STEREO AUX RETURN: bus switches', { label: 'Return buses', what: 'Send the return to the group pairs, the stereo bus (ST) or the MONO bus.', p: 13 });
    X('auxret', 'ret', 'RETURN 1 to 4 knobs', { label: 'RETURN', what: 'Level of each return to the group, stereo and MONO buses.', use: 'They do not change what goes to AUX 1 to 4.', p: 13 });
    X('auxretpfl', 'ret', 'STEREO AUX RETURN: PFL', { label: 'Return PFL', what: 'Lets you hear the return before its AUX and RETURN knobs.', p: 13 });
    X('twotrbus', 'ret', '2TR IN/USB bus switches', { label: '2TR IN buses', what: 'ST sends 2TR IN and USB to the stereo bus. MONO sends left and right mixed to the MONO bus.', p: 14 });
    X('twotr', 'ret', '2TR IN/USB knob', { label: '2TR IN level', what: 'Level of the sound from the 2TR IN jacks and from the computer.', use: 'Turn it all the way down before you connect or disconnect the USB cable.', p: [13, 14] });
    X('twotrpfl', 'ret', '2TR IN/USB PFL', { label: '2TR IN PFL', what: 'Lets you hear 2TR IN and USB before the level knob.', p: 14 });
    X('recbus', 'ret', 'REC OUT/USB bus switches', { label: 'REC OUT buses', what: 'Choose what REC OUT and USB send out: ST for the stereo bus, MONO for the mono bus on both sides, or both mixed.', p: 14 });
    /* groups, aux */
    X('auxmeter', 'aux', 'AUX SEND meters', { label: 'AUX meters', what: 'Three lamps per AUX for the level after the AUX SEND fader: −20, 0 and PEAK.', use: 'PEAK lights red 3 dB before clipping.', p: 16 });
    X('auxfader', 'aux', 'AUX SEND faders 1 to 8', { label: 'AUX SEND faders', what: 'Set the level at the AUX SEND jacks. With a fader on every send, an AUX bus can carry a monitor mix of its own.', p: [6, 16] });
    X('auxafl', 'aux', 'AUX SEND AFL', { label: 'AUX AFL', what: 'Lets you hear an AUX bus after its fader.', use: pfl, p: 16 });
    X('gpan', 'aux', 'GROUP PAN knobs', { label: 'GROUP PAN', what: 'Place a group between left and right in the stereo bus.', p: 17 });
    X('gon', 'aux', 'GROUP ON switches', { label: 'GROUP ON', what: 'Turn each GROUP OUT on. The lamp is lit when it is on.', use: 'It must be on to send the group to the stereo or MONO bus.', p: 17 });
    X('gmeter', 'aux', 'GROUP OUT meters', { label: 'GROUP meters', what: 'Three lamps per group for the level after the GROUP OUT fader: −20, 0 and PEAK.', p: 17 });
    X('gbus', 'aux', 'GROUP ST and MONO switches', { label: 'GROUP to ST, MONO', what: 'Send the group to the stereo bus and the MONO bus.', p: 17 });
    X('gfader', 'aux', 'GROUP OUT faders 1 to 8', { label: 'GROUP faders', what: 'Set the level of each group.', p: 17 });
    X('gafl', 'aux', 'GROUP AFL', { label: 'GROUP AFL', what: 'Lets you hear a group after the fader and before its ON switch, so it also works while the group is off.', use: pfl, p: [17, 20] });
    /* matrix, mute, talkback */
    X('matgrp', 'mat', 'MATRIX: GROUP 1 to 8 knobs', { label: 'MATRIX GROUP', what: 'Set how much of each group goes to the four MATRIX outputs.', p: 14 });
    X('matst', 'mat', 'MATRIX: L and R knobs', { label: 'MATRIX L, R', what: 'Set how much of the stereo output, left and right, goes to each MATRIX output.', p: 14 });
    X('matmono', 'mat', 'MATRIX: MONO knobs', { label: 'MATRIX MONO', what: 'Set how much of MONO OUT goes to each MATRIX output.', p: 15 });
    X('matmaster', 'mat', 'MATRIX 1 to 4 master knobs', { label: 'MATRIX master', what: 'Total level of each MATRIX output. The ▼ mark is nominal, 0 dB.', p: 15 });
    X('matafl', 'mat', 'MATRIX AFL', { label: 'MATRIX AFL', what: 'Lets you hear a MATRIX output after its master knob.', use: pfl, p: 15 });
    X('mutem', 'mat', 'MUTE MASTER switches 1 to 4', { label: 'MUTE MASTER', what: 'Mute all channels that have the MUTE switch with this number on. The ON lamps of those channels go dark.', p: 15 });
    X('tbbus', 'mat', 'TALKBACK destination switches', { label: 'TALKBACK to', what: 'Choose where the talkback microphone goes: AUX 1-2, 3-4, 5-6 or 7-8, GROUP 1-8, STEREO/MONO, MATRIX 1-2 or 3-4.', p: 15 });
    X('tblevel', 'mat', 'TALKBACK LEVEL knob', { label: 'TALKBACK LEVEL', what: 'Level of the talkback microphone.', p: 15 });
    X('tbon', 'mat', 'TALKBACK ON switch', { label: 'TALKBACK ON', what: 'Turns talkback on. The lamp flashes while it is on.', p: 15 });
    /* masters */
    X('stmeter', 'main', 'STEREO level meter', { label: 'STEREO meter', what: 'Level at the STEREO OUT jacks. 0 is the nominal output level, PEAK lights red near clipping.', spec: '12 steps, −30 dB to PEAK, for left and right.', p: [18, 25] });
    X('ston', 'main', 'STEREO ON switch', { label: 'STEREO ON', what: 'Turns the stereo output on. The lamp is lit when it is on.', p: 18 });
    X('stfader', 'main', 'STEREO OUT master faders', { label: 'STEREO faders', what: 'Set the level at the STEREO OUT jacks, left and right.', p: 18 });
    X('stpfl', 'main', 'STEREO PFL', { label: 'STEREO PFL', what: 'Lets you hear the stereo bus before the master faders.', p: 18 });
    X('stafl', 'main', 'STEREO AFL', { label: 'STEREO AFL', what: 'Lets you hear the stereo bus after the master faders.', use: pfl, p: 18 });
    X('monoon', 'main', 'MONO ON switch', { label: 'MONO ON', what: 'Turns the mono output on. The lamp is lit when it is on.', p: 19 });
    X('monometer', 'main', 'MONO meter', { label: 'MONO meter', what: 'Three lamps for the level after the MONO fader: −20, 0 and PEAK.', p: 19 });
    X('monofader', 'main', 'MONO fader', { label: 'MONO fader', what: 'Sets the level at the MONO OUT jack.', p: 19 });
    X('monoafl', 'main', 'MONO AFL', { label: 'MONO AFL', what: 'Lets you hear the mono output after its fader.', use: pfl, p: 19 });
    X('monmeter', 'main', 'MONITOR level meter', { label: 'MONITOR meter', what: 'Level of the signal that goes to MONITOR OUT and PHONES, before the MONITOR knob.', spec: '12 steps, −30 dB to PEAK.', p: [18, 25] });
    X('pflafl', 'main', 'PFL and AFL lamps', { label: 'PFL, AFL lamps', what: 'Show what you hear in PHONES and MONITOR OUT: PFL is a signal before a fader, AFL a signal after it.', use: 'If switches of both kinds are on, PFL is heard.', p: 18 });
    X('monlevel', 'main', 'MONITOR knob', { label: 'MONITOR', what: 'Level at the MONITOR OUT jacks.', p: 18 });
    X('phlevel', 'main', 'PHONES knob', { label: 'PHONES level', what: 'Level at the headphone jack.', warn: 'Do not listen for a long time at a high level, since this can cause permanent hearing loss.', p: [4, 18] });
    X('phonesj', 'main', 'PHONES jack', { label: 'PHONES jack', what: 'Stereo headphone jack under the front edge.', spec: 'Stereo phone jack, 3 mW nominal, 75 mW maximum into 40 Ω.', p: [18, 26] });
    /* outputs */
    X('stoutj', 'out', 'STEREO OUT jacks', { label: 'STEREO OUT', what: 'The mixed stereo signal, for the amplifiers of your main speakers.', spec: 'XLR-3-32, balanced, +4 dBu, +24 dBu maximum.', p: [18, 26] });
    X('stinsert', 'out', 'STEREO INSERT jacks', { label: 'STEREO INSERT', what: 'Send and return before the STEREO OUT master faders, for a graphic equalizer or other processor.', use: cable, p: [17, 18] });
    X('monooutj', 'out', 'MONO OUT jack', { label: 'MONO OUT', what: 'The signal of the MONO bus.', spec: 'XLR-3-32, balanced, +4 dBu.', p: [19, 26] });
    X('monoinsert', 'out', 'MONO INSERT jack', { label: 'MONO INSERT', what: 'Send and return before the MONO fader.', use: cable, p: 19 });
    X('monoutj', 'out', 'MONITOR OUT jacks', { label: 'MONITOR OUT', what: 'Carry the signal chosen with the PFL and AFL switches to your monitor speakers.', spec: 'TRS phone, impedance balanced, +4 dBu.', p: [18, 26] });
    X('auxsendj', 'out', 'AUX SEND jacks 1 to 8', { label: 'AUX SEND', what: 'Outputs of the eight AUX buses, for a monitor system or an effect unit.', spec: 'XLR-3-32, balanced, +4 dBu.', p: [16, 26] });
    X('auxinsert', 'out', 'AUX INSERT jacks', { label: 'AUX INSERT', what: 'Send and return before each AUX SEND fader.', use: cable, p: 16 });
    X('goutj', 'out', 'GROUP OUT jacks 1 to 8', { label: 'GROUP OUT', what: 'Outputs of the eight groups, for a multitrack recorder or another mixer.', spec: 'TRS phone, impedance balanced, +4 dBu.', p: [17, 26] });
    X('ginsert', 'out', 'GROUP INSERT jacks', { label: 'GROUP INSERT', what: 'Send and return before each GROUP OUT fader.', use: cable, p: 16 });
    X('matj', 'out', 'MATRIX OUT jacks 1 to 4', { label: 'MATRIX OUT', what: 'Outputs of the four MATRIX mixes.', spec: 'TRS phone, impedance balanced, +4 dBu.', p: [14, 26] });
    X('recj', 'out', 'REC OUT jacks', { label: 'REC OUT', what: 'RCA outputs for a recorder. They carry the stereo or the MONO bus.', use: 'The STEREO OUT and MONO faders do not change this level.', spec: '−10 dBV nominal.', p: [14, 26] });
    X('usb', 'out', 'USB connector', { label: 'USB', what: 'Sends the REC OUT signal to a computer and plays sound from the computer through the 2TR IN/USB knob.', use: 'Connect the computer before you turn on the power, use a cable shorter than about 3 m, and wait at least six seconds between unplugging and plugging in.', warn: 'Turn the 2TR IN/USB knob all the way down before you connect or disconnect the cable.', spec: 'USB type B, USB Audio 1.1, 16 bit, 44.1 or 48 kHz.', p: [13, 14, 25, 26] });
    /* power, case */
    X('dcin', 'case', 'DC POWER INPUT', { label: 'DC POWER INPUT', what: 'Takes power from the separate Yamaha PW8 power supply through the included cable.', use: 'Turn on the sound sources first, then the PW8, then the amplifiers. Turn off in the opposite order.', warn: 'Turn the PW8 off before you connect or disconnect its cable.', p: [4, 15] });
    X('powerled', 'case', 'POWER lamp', { label: 'POWER', what: 'Lit when the PW8 is connected and turned on.', p: 15 });
    X('lampj', 'case', 'LAMP connectors', { label: 'LAMP', what: `Power for gooseneck lamps such as the Yamaha LA5000, sold separately. The IM8-${n} has ${lamps}.`, spec: 'XLR-4-31, 12 V DC between pins 3 and 4, 5 W for each lamp at most.', p: [7, 19, 25] });
    X('rail', 'case', 'Front edge', { what: 'The black edge along the front. The PHONES jack and the 2TR IN mini jack are under it.', p: [18, 28] });
    X('cheek', 'case', 'Side panels', { what: `The console is ${w} mm wide, 739 mm deep and 219 mm high, and weighs ${kg} kg.`, warn: 'Always move it with two or more people.', p: [4, 25] });
    X('feet', 'case', 'Feet', { what: 'Four feet under the case. They count in the height of 219 mm.', p: 28 });
    X('bumper', 'case', 'Rear blocks', { what: 'Three small blocks low on the rear in the dimension drawing. The manual gives them no name or use.', p: 28 });

    K('Connect a microphone', 'connect a mic, plug in a microphone, input xlr', ['Turn the GAIN knob and the channel fader down', 'Plug the microphone into INPUT A', 'Leave the 26dB switch off', 'Turn on the channel ON switch and ST', 'Raise GAIN until the 0 lamp lights now and then and PEAK stays dark'], ['micin', 'gain', 'pad', 'on', 'bus', 'meterc'], 'micin', [8, 9, 10]);
    K('Turn on phantom power', 'phantom power, 48v, condenser mic has no sound', ['Turn off the amplifiers or powered speakers', 'Turn down the STEREO OUT and GROUP OUT faders', 'Check that a condenser microphone is in INPUT A', 'Press +48V. Its lamp lights'], ['v48', 'micin', 'stfader', 'gfader'], 'v48', 9);
    K('Lower the gain when the input is too loud', 'lower gain, distorted, peak light, clipping, too loud', ['Turn GAIN to the left until PEAK stays dark', 'For a line level device, turn on the 26dB switch'], ['gain', 'meterc', 'pad'], 'gain', [9, 10]);
    K('Send a channel to the main speakers', 'no sound, main mix, stereo out, assign to stereo', ['Turn on the channel ON switch', 'Turn on ST at that channel', 'Turn on the STEREO ON switch', 'Raise the channel fader and the STEREO OUT master faders'], ['on', 'bus', 'ston', 'fader', 'stfader'], 'bus', [10, 11, 18]);
    K('Send channels through a group', 'group, subgroup, bus, drums together', ['Turn on the pair, such as 1-2, at each channel', 'Turn PAN to the odd or the even group of the pair', 'Turn on the GROUP ON switch and its ST switch', 'Set the level with the GROUP OUT fader'], ['bus', 'pan', 'gon', 'gbus', 'gfader'], 'gfader', [10, 17]);
    K('Make a monitor mix', 'monitor mix, foldback, wedge, stage monitor, aux send', ['Connect the monitor amplifier to an AUX SEND jack', 'Turn on PRE for that AUX pair, so channel faders do not change the mix', 'Set the AUX knob on every channel', 'Set the total level with the AUX SEND fader'], ['auxsendj', 'pre', 'aux', 'auxfader'], 'aux', [10, 16]);
    K('Connect a reverb or delay', 'reverb, delay, effects, external effect', ['Connect an AUX SEND jack to the input of the effect', 'Connect the effect output to AUX RETURN', 'Leave PRE off and turn up that AUX knob on the channels', 'Turn on ST in the STEREO AUX RETURN section', 'Set the level with RETURN'], ['auxsendj', 'auxretj', 'pre', 'aux', 'auxretbus', 'auxret'], 'auxret', [10, 13, 16]);
    K('Mute several channels at once', 'mute group, mute all, silence band', ['Turn on MUTE 1, 2, 3 or 4 on each channel', 'Press the MUTE MASTER switch with that number'], ['mute', 'mutem'], 'mutem', [10, 15]);
    K('Listen to one channel in the headphones', 'solo, listen, headphones, pfl, cue', ['Plug headphones into the PHONES jack', 'Turn on PFL at the channel', 'Set the level with PHONES'], ['phonesj', 'pfl', 'phlevel', 'pflafl'], 'pfl', [11, 18]);
    K('Hear a group before you send it to the main mix', 'check group, afl, listen to group', ['Turn the GROUP ON switch off', 'Turn all PFL switches off', 'Turn on AFL at that group'], ['gon', 'gafl', 'pfl'], 'gafl', [17, 20]);
    K('Talk to the stage or intercom', 'talkback, intercom, speak to stage', ['Connect a microphone to TALKBACK MIC IN', 'Turn on the destination, for example AUX 1-2. For an intercom on a MATRIX output use only MATRIX 1-2 or 3-4', 'Turn on TALKBACK ON. Its lamp flashes', 'Set TALKBACK LEVEL'], ['tbmic', 'tbbus', 'tbon', 'tblevel'], 'tbon', [15, 20]);
    K('Record the mix', 'record, rec out, recorder, computer recording', ['Connect a recorder to REC OUT, or a computer to USB', 'In REC OUT/USB turn on ST for the stereo mix or MONO for the mono bus'], ['recj', 'usb', 'recbus'], 'recbus', [13, 14]);
    K('Record each channel separately', 'multitrack, direct out, record each mic', ['Connect the DIRECT OUT jacks to the recorder', 'Turn COMP off if you want the recording without the compressor'], ['direct', 'comp'], 'direct', [8, 20]);
    K('Play music from a phone or player', 'background music, play music, phone, mp3, cd player', ['Plug the player into the 2TR IN mini jack at the front, or the RCA jacks at the rear', 'Turn on ST in 2TR IN/USB', 'Set the level with the 2TR IN/USB knob'], ['front2tr', 'twotrj', 'twotrbus', 'twotr'], 'front2tr', [13, 14, 20]);
    K('Connect a computer over USB', 'usb, computer, pc audio, laptop', ['Turn the 2TR IN/USB knob all the way down', 'Connect the computer before you turn on the PW8', 'Turn on ST or MONO in 2TR IN/USB', 'Raise the knob slowly'], ['usb', 'twotr', 'twotrbus'], 'usb', [13, 14]);
    K('Remove rumble', 'rumble, wind, low noise, low cut, hpf', ['Turn on the /80 switch of the channel'], ['hpf'], 'hpf', 9);
    K('Even out a voice', 'compressor, compress vocals, level jumps', ['Turn COMP to the right until the lamp lights on loud parts', 'Turn it back if you hear feedback'], ['comp'], 'comp', 10);
    K('Change the tone of a channel', 'eq, equalizer, bass, treble, mids', ['Turn on EQ ON', 'Choose the frequency of the middle bands on a mono channel', 'Turn HIGH, HI-MID, LO-MID or LOW. The ▼ mark is flat'], ['eqon', 'eqf', 'eqg'], 'eqg', 10);
    K('Insert an external processor', 'insert, graphic eq, outboard', ['Use an insert cable: tip send, ring return', 'Plug it into the INSERT jack of the channel, AUX, group, stereo or mono output'], ['insert', 'auxinsert', 'ginsert', 'stinsert', 'monoinsert'], 'insert', [8, 16, 17, 19]);
    K('Make a matrix mix', 'matrix, delay speakers, lobby feed', ['Connect a MATRIX OUT jack', 'Set the GROUP, L, R and MONO knobs in that column', 'Set the total with the MATRIX master knob'], ['matj', 'matgrp', 'matst', 'matmono', 'matmaster'], 'matmaster', [14, 15]);
    K('Power on and off in the right order', 'turn on, power, start up, shut down', ['Turn on the sound sources', 'Turn on the PW8 power supply. The POWER lamp lights', 'Turn on the amplifiers last', 'Turn off in the opposite order'], ['dcin', 'powerled'], 'dcin', 15);
    K('The console does not turn on', 'no power, dead, wont turn on', ['Check that the PW8 is plugged into the right power outlet', 'Check the included cable between the PW8 and DC POWER INPUT. Without it the PW8 does not turn on either', 'If that does not help, call Yamaha service'], ['dcin', 'powerled'], 'dcin', 20);
    K('The bass drum sounds weak with several microphones', 'phase, thin sound, hollow, kick', ['Turn on the phase switch on one of the channels'], ['phase'], 'phase', 20);

    const intro = `Mixing console with ${n} mono channels, four stereo channels, eight AUX buses, eight groups and four MATRIX outputs. Every mono channel has a one knob compressor. The power comes from a separate PW8 supply. The console has no screen or menus.`;
    const gaps = ['The console has no display, so there are no menus to show.', 'The manual describes the PAN knob the other way round from the printing on the panel (page 10). The guide follows the panel, which Yamaha also prints on the track sheet (page 30).', 'The specifications list MATRIX OUT 1-8 and "IM8-40: 1-24". The panel and the rest of the manual show four MATRIX outputs, and 1-24 belongs to the IM8-24.', 'The numbers on the COMP scale are printed on the panel but not explained in the manual.', 'The faders and knobs stand where they do in Yamaha\'s photos. These are not default settings. The lamps are shown unlit.', 'Small print on the rear follows the manual drawing and a small Yamaha photo, so the exact place of some small words can differ. The approval labels and the logo are left out.', 'The underside is not shown in the manual: the feet follow the side and rear drawings.'];
    const D = { 40: 19, 32: 16.5, 24: 14 }[n], t = [0, .8, 0], views = { angle: { n: 'Angle', az: 24, el: 44, d: D, t }, front: { n: 'Front', az: 0, el: 22, d: D * .92, t }, top: { n: 'Top', az: 0, el: 79, d: D * .95, t }, rear: { n: 'Rear', az: 180, el: 12, d: D * .85, t }, side: { n: 'Side', az: 90, el: 6, d: 11, t } };
    const groups = [{ id: 'in', n: 'Inputs', zoom: 4 }, { id: 'ch', n: 'Channels', zoom: 4 }, { id: 'ret', n: 'Returns, 2TR and REC', zoom: 4 }, { id: 'aux', n: 'AUX and groups', zoom: 4 }, { id: 'mat', n: 'Matrix, mute, talkback', zoom: 4 }, { id: 'main', n: 'Stereo, mono, monitor', zoom: 4 }, { id: 'out', n: 'Outputs and USB', zoom: 4 }, { id: 'case', n: 'Power and case', zoom: 6 }];
    return { controls: A, tasks: T, intro, gaps, groups, views, dist: D };
  };
  const ids = [40, 32, 24], all = ids.map(make);
  return {
    models: ids.map((n, i) => ({ id: 'im8-' + n, n: 'IM8-' + n, ...(i ? { over: all[i] } : {}) })),
    title: 'Yamaha IM8-40, IM8-32 and IM8-24', maker: 'Yamaha', example: 'phantom power, mute group, talkback', ...all[0],
    manual: { url: PDF, page: p => PDF + '#page=' + p, label: p => 'page ' + (p > 23 ? p + 142 : p), name: "IM8 Owner's Manual (PDF)", note: 'All explanations come from this manual.' },
    sources: [{ n: 'IM8 brochure with a rear photo (PDF)', url: 'https://ca.yamaha.com/files/download/brochure/4/322154/brochure_im8.pdf' }, { n: 'IM8 data sheet (PDF)', url: 'https://ca.yamaha.com/files/download/other_assets/1/322291/datasheet_IM8_en.pdf' }, { n: 'Yamaha product page with photos', url: 'https://usa.yamaha.com/products/proaudio/mixers/im8/index.html' }],
    center: [0, .8, 0], floor: 0,
    start: { n: 'Pick a part', what: 'Every channel strip works the same way, from GAIN at the top to the fader at the bottom. Drag to turn the model, and tap a knob, switch or jack.' },
  };
})();
