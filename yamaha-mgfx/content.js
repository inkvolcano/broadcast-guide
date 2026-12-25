/* Yamaha MG32/14FX and MG24/14FX mixing consoles. All facts from the Owner's Manual. PDF page = printed page. */
const CONTENT = (() => {
  const PDF = 'https://data.yamaha.com/files/download/other_assets/8/323938/mg32_14fx_en_om_e0.pdf';
  const make = id => {
    const B = id == 'mg32', n = B ? 24 : 16, st = B ? '25/26 to 31/32' : '17/18 to 23/24', rca = B ? '29 to 32' : '21 to 24', mono1 = B ? '25/26 and 27/28' : '17/18 and 19/20';
    const A = [], T = [], X = (id, g, n, o) => A.push({ id, g, n, ...o }), K = (n, say, steps, c, p) => T.push({ n, say, steps, c, p }), S = s => [['Specification', s]];
    const cable = 'Needs a special insert cable, sold separately: tip is send, ring is return, sleeve is ground.', pfl = 'The signal goes to PHONES. If any PFL is on too, only PFL is heard.', xlr = 'Pin 1 ground, 2 hot, 3 cold.', imp = 'TRS phone, impedance balanced. Tip hot, ring cold, sleeve ground.';
    X('phantom', 'ch', 'PHANTOM +48V switches', { label: 'PHANTOM +48V', what: `Phantom power for INPUT A, one switch for every eight channels: ${B ? '1 to 8, 9 to 16 and 17 to 24' : '1 to 8 and 9 to 16'}.`, use: 'Turn it on for condenser microphones. Turn off the amplifiers or powered speakers first.', warn: 'Leave it off if you do not need it. Unbalanced devices and ungrounded transformers may hum or be damaged. Balanced dynamic microphones are no problem.', spec: S('+48 V DC on pins 2 and 3.'), p: 12 });
    X('pad', 'ch', 'PAD switch', { label: 'PAD', what: 'Lowers the input of a mono channel by 26 dB, for loud or line level sources.', p: 10 });
    X('gain', 'ch', 'GAIN knob', { label: 'GAIN', what: 'Sets the gain of the input. Set it so that PEAK comes on just as the signal nears its maximum.', spec: S('Mono: −60 to −16 dBu, or −34 to +10 dBu with PAD on. Stereo: −34 to +10 dBu.'), p: 10 });
    X('hpf', 'ch', 'High pass filter switch', { label: '/80', what: 'Cuts sounds below 80 Hz on a mono channel.', spec: S('80 Hz, 12 dB per octave.'), p: [10, 22] });
    X('eq', 'ch', 'Equalizer knobs', { label: 'HIGH, MID, LOW', what: 'Boost or cut the high, mid and low tones. At the ▼ mark the sound is flat.', use: 'On mono channels the second knob, marked 250 to 5K, sets the frequency of MID, and the third its level. Stereo channels have four level knobs: HIGH, HI MID, LO MID and LOW.', spec: S('±15 dB. HIGH 10 kHz, LOW 100 Hz. MID 250 Hz to 5 kHz on mono channels. HI MID 3 kHz, LO MID 800 Hz on stereo channels.'), p: 10 });
    X('aux', 'ch', 'AUX1 to AUX4 knobs', { label: 'AUX1-4', what: 'Set how much of the channel goes to AUX buses 1 to 4, for monitors or effects.', use: 'Usually set them close to the ▼ mark. On stereo channels left and right are mixed.', p: 11 });
    X('pre', 'ch', 'PRE switches', { label: 'PRE', what: 'On: AUX gets the signal from before the channel fader. Off: from after the fader. The upper switch is for AUX1 and AUX2, the lower for AUX3 and AUX4.', p: 11 });
    X('eff', 'ch', 'EFF1 and EFF2 knobs', { label: 'EFF1, EFF2', what: 'Set how much of the channel goes to effect 1 and effect 2. With the AUX5/AUX6 switch on they feed AUX5 and AUX6.', use: 'The signal is always taken after the channel fader.', p: 11 });
    X('aux56', 'ch', 'AUX5, AUX6 switch', { label: 'AUX5 AUX6', what: 'Chooses where the EFF1 and EFF2 knobs send the channel. On: AUX buses 5 and 6. Off: the two effect buses.', p: 11 });
    X('pan', 'ch', 'PAN knob', { label: 'PAN', what: 'Places a mono channel between left and right, and between group 1 and 2, or 3 and 4.', p: 11 });
    X('bal', 'ch', 'BAL knob', { label: 'BAL', what: 'Balance of a stereo channel. The left input feeds groups 1 and 3 and stereo left, the right input groups 2 and 4 and stereo right.', use: 'With a plug in L (MONO) only, it works as a PAN knob.', p: 11 });
    X('on', 'ch', 'Channel ON switch', { label: 'ON', what: 'Turns the channel on and lights orange. Off cuts it from the stereo, group, AUX and effect buses.', use: 'Turn unused channels off to lower the noise. PFL still works when ON is off.', p: 11 });
    X('pfl', 'ch', 'Channel PFL switch', { label: 'PFL', what: 'Lets you hear the channel before its fader in the headphones. It lights up when it is on.', use: 'Channels with PFL on are mixed together. PFL goes before AFL.', p: 11 });
    X('peak', 'ch', 'PEAK lamp', { label: 'PEAK', what: 'Lights when the channel, after the equalizer, comes within 3 dB of clipping.', p: 11 });
    X('signal', 'ch', 'SIGNAL lamp', { label: 'SIGNAL', what: 'Lights when a signal comes into the channel.', spec: S('Green, comes on at −10 dBu after the equalizer.'), p: [11, 22] });
    X('bus', 'ch', 'GROUP switches 1-2 and 3-4', { label: '1-2, 3-4', what: 'Send the channel to groups 1 and 2, or 3 and 4. They work apart from the ST switch.', p: 11 });
    X('stsw', 'ch', 'Channel ST switch', { label: 'ST', what: 'Sends the channel to the main stereo bus.', p: 11 });
    X('fader', 'ch', 'Channel faders', { label: 'Faders', what: 'Set the level of each channel and the balance between channels.', use: 'Pull faders of unused channels all the way down, which lowers the noise.', p: 11 });
    /* effects */
    X('program', 'fx', 'PROGRAM dials', { label: 'PROGRAM', what: 'Choose the type of effect 1 (left) and effect 2 (right). The list above each dial names the 16 types.', use: '1 to 9 are the same in both: reverbs, vocal echoes and delays. 10 to 16 differ. Program 16 of effect 2 is TAP DELAY.', p: [16, 24] });
    X('param', 'fx', 'PARAMETER knobs', { label: 'PARAMETER', what: 'Set one value of the chosen effect, such as the reverb time or delay time.', use: 'The mixer remembers the last value of every effect type, also after power off. When you go back to a type, that value returns whatever the knob position is.', p: [16, 24] });
    X('fxaux', 'fx', 'Effect AUX PRE knobs', { label: 'AUX1-4 PRE', what: 'Set how much of the effect sound goes to AUX buses 1 to 4, for example to add reverb to a monitor.', p: 16 });
    X('tap', 'fx', 'TAP button and lamp', { label: 'TAP', what: 'Sets the delay time of effect 2 by tapping in time with the music. The mixer uses the time between the last two taps. The lamp flashes in the same time.', use: 'Works only with TAP DELAY (16) in effect 2. The time is kept after power off.', spec: S('100 ms (600 bpm) to 2690 ms (22.3 bpm).'), p: [16, 24] });
    X('fxon', 'fx', 'Effect ON switches', { label: 'ON', what: 'Turn effect 1 and effect 2 on or off.', p: 16 });
    X('fxpfl', 'fx', 'Effect PFL switches', { label: 'PFL', what: 'Let you hear the effect before its EFF RTN fader.', use: 'Nothing is heard when the ON switch of the effect is off.', p: 16 });
    X('fxgroup', 'fx', 'Effect GROUP switches', { label: '1-2, 3-4', what: 'Send the effect sound to groups 1 and 2, or 3 and 4.', p: 16 });
    X('fxst', 'fx', 'Effect ST switches', { label: 'ST', what: 'Send the effect sound to the main stereo bus.', p: 16 });
    X('fxfader', 'fx', 'EFF RTN 1 and 2 faders', { label: 'EFF RTN', what: 'Set the level of the effect sound in the stereo and group buses.', p: 16 });
    /* returns, sends */
    X('retaux', 'aux', 'RETURN AUX1 to AUX4 knobs', { label: 'RETURN AUX1-4', what: 'Set how much of RETURN 1 or 2 goes to AUX buses 1 to 4. Left and right are mixed.', p: 15 });
    X('retst', 'aux', 'RETURN ST knobs', { label: 'RETURN ST', what: 'Set the level of RETURN 1 or 2 in the main stereo bus.', p: 15 });
    X('retpfl', 'aux', 'RETURN PFL switches', { label: 'RETURN PFL', what: 'Let you hear the return before its knobs.', p: 15 });
    X('sendaux', 'aux', 'SEND AUX1 to AUX6 knobs', { label: 'SEND AUX1-6', what: 'Set the total level at each AUX SEND jack.', p: 14 });
    X('sendeff', 'aux', 'SEND EFF1 and EFF2 knobs', { label: 'SEND EFF1, EFF2', what: 'Set the level that goes to the EFFECT SEND jack and also to the built-in effect with the same number.', p: 14 });
    X('sendafl', 'aux', 'SEND AFL switches', { label: 'SEND AFL', what: 'Let you hear each AUX or effect send after its knob.', use: 'On EFF1 or EFF2 you hear what goes into the built-in effect. ' + pfl, p: 14 });
    X('twotr', 'aux', '2TR IN knob', { label: '2TR IN', what: 'Level of the 2TR IN jacks in the main stereo bus.', p: 17 });
    X('twotrpfl', 'aux', '2TR IN PFL switch', { label: '2TR IN PFL', what: 'Lets you hear 2TR IN before its knob.', p: 17 });
    X('tbmic', 'aux', 'Talkback MIC jack', { label: 'MIC', what: 'Input for a talkback microphone.', use: 'It gives no phantom power.', warn: 'Do not plug the microphone into the LAMP jack by mistake. It may be damaged.', spec: S('XLR-3-31, unbalanced. Pin 1 ground, 2 hot, 3 ground.'), p: [18, 21, 23] });
    X('tblevel', 'aux', 'Talkback level knob', { label: 'TALK BACK', what: 'Level of the talkback microphone.', p: 18 });
    X('tbaux', 'aux', 'Talkback AUX1-4 switch', { label: 'AUX1-4', what: 'Sends the talkback microphone to AUX buses 1 to 4.', p: 18 });
    X('tbst', 'aux', 'Talkback ST switch', { label: 'ST', what: 'Sends the talkback microphone to the main stereo bus.', p: 18 });
    /* masters */
    X('gpan', 'main', 'GROUP PAN knobs', { label: 'GROUP PAN', what: 'Place each group between left and right in the main stereo bus, when its TO ST switch is on.', p: 14 });
    X('gst', 'main', 'TO ST switches', { label: 'TO ST', what: 'Send the group to the main stereo bus, after its fader and PAN knob.', p: 14 });
    X('gafl', 'main', 'GROUP AFL switches', { label: 'GROUP AFL', what: 'Let you hear the group after its fader.', use: pfl, p: 14 });
    X('gfader', 'main', 'GROUP faders 1 to 4', { label: 'GROUP 1-4', what: 'Set the level at each GROUP OUT jack.', p: 14 });
    X('stfader', 'main', 'ST master fader', { label: 'ST', what: 'Sets the level at the ST OUT jacks, the main output.', p: 13 });
    X('monofader', 'main', 'MONO fader', { label: 'MONO', what: 'Sets the level at the MONO jack, a mono mix of the main stereo bus.', p: 13 });
    X('mafl', 'main', 'ST and MONO AFL switches', { label: 'AFL', what: 'Let you hear the signal that goes to the ST OUT and MONO jacks.', use: pfl, p: 13 });
    X('lpf', 'main', 'LPF (MONO) dial and switch', { label: 'LPF', what: 'Low pass filter for the MONO output, for a subwoofer. The switch turns it on, the dial sets the frequency above which sound is cut.', use: 'Turn the dial with a flat screwdriver.', spec: S('80 to 120 Hz, 12 dB per octave.'), p: [13, 22] });
    X('stsub', 'main', 'ST SUB OUT knob', { label: 'ST SUB OUT', what: 'Level of the main stereo mix at the ST SUB OUT jacks. It does not change ST OUT.', p: 13 });
    X('stmeter', 'main', 'STEREO level meters', { label: 'STEREO', what: 'Show the level at ST OUT left and right. With the GROUP switch on they show groups 1 and 2.', use: '0 is the standard level. PEAK lights red at the clipping point.', spec: S('12 steps, −20 to +5 and PEAK.'), p: [17, 22] });
    X('pflmeter', 'main', 'PFL-AFL level meters', { label: 'PFL·AFL', what: 'Show the level of the sound you check with PFL or AFL in the headphones. With the GROUP switch on they show groups 3 and 4.', p: 17 });
    X('mgroup', 'main', 'Meter GROUP switch', { label: 'GROUP', what: 'On: the four meters show groups 1 to 4. Off: stereo and PFL/AFL.', p: 17 });
    X('phlevel', 'main', 'PHONES knob', { label: 'PHONES', what: 'Level of the headphones.', warn: 'Do not listen for a long time at a high level. It can damage your hearing.', p: [3, 17] });
    X('phonesj', 'main', 'PHONES jack', { label: 'PHONES jack', what: 'Stereo headphone jack, for listening to PFL and AFL signals.', spec: S('Phone jack, 3 mW nominal and 75 mW maximum into 40 Ω.'), p: [17, 23] });
    /* rear inputs */
    X('micin', 'in', 'INPUT A jacks', { label: 'INPUT A', what: `Balanced XLR inputs for channels 1 to ${n}, for microphones and line sources.`, use: 'Use INPUT A or INPUT B, not both. If both are connected, only INPUT B works.', spec: S('XLR-3-31, 3 kΩ. ' + xlr), p: [19, 21, 23] });
    X('linein', 'in', 'INPUT B jacks', { label: 'INPUT B', what: 'Balanced phone inputs for the same channels. Balanced and unbalanced plugs both fit.', use: 'Use INPUT A or INPUT B, not both. If both are connected, only INPUT B works.', spec: S('TRS phone, 3 kΩ. Tip hot, ring cold, sleeve ground.'), p: [19, 21, 23] });
    X('insert', 'in', 'INSERT I/O jacks', { label: 'INSERT I/O', what: 'Send and return in one jack for each mono channel, for a graphic equalizer, compressor or noise filter.', use: cable, p: [19, 21] });
    X('stin', 'in', 'Stereo channel inputs', { label: st, what: `Line inputs for stereo channels ${st}. Left goes in the odd number, right in the even number. Channels ${rca} also have RCA jacks.`, use: `Use the phone or the RCA jacks of a channel, not both. On ${mono1} a plug in L (MONO) only gives sound on both sides.`, spec: S('Unbalanced, 10 kΩ.'), p: [19, 23] });
    X('returnj', 'in', 'RETURN 1 and 2 jacks', { label: 'RETURN', what: 'Line inputs for the sound that comes back from an external effect. Also usable as extra stereo inputs.', use: 'With a plug in L (MONO) only, the same signal goes to left and right.', spec: S('Phone, unbalanced, nominal +4 dBu.'), p: [20, 23] });
    X('twotrj', 'in', '2TR IN jacks', { label: '2TR IN', what: 'RCA stereo input for a CD player or DAT deck. Goes to the main stereo bus.', spec: S('Unbalanced, nominal −10 dBV.'), p: [20, 23] });
    X('foot', 'in', 'FOOT SWITCH TAP jack', { label: 'FOOT SWITCH', what: 'For a Yamaha FC5 foot switch, sold separately. Step on it twice to set the time of TAP DELAY in effect 2, like the TAP button.', p: 21 });
    /* rear outputs */
    X('stoutj', 'out', 'ST OUT jacks', { label: 'ST OUT', what: 'Main stereo output, for the amplifiers of your main speakers.', spec: S('XLR-3-32, balanced, +4 dBu, +24 dBu maximum. ' + xlr), p: [21, 23] });
    X('monooutj', 'out', 'MONO jack', { label: 'MONO', what: 'Mono mix of the main stereo bus, for example for a subwoofer.', spec: S('XLR-3-32, balanced, +4 dBu.'), p: [6, 21, 23] });
    X('stsubj', 'out', 'ST SUB OUT jacks', { label: 'ST SUB OUT', what: 'A copy of the main stereo mix with its own level, for another mixer or extra speakers.', use: 'The ST master fader does not change it.', spec: S(imp), p: [21, 23] });
    X('stinsert', 'out', 'ST INSERT I/O jacks', { label: 'ST INSERT I/O', what: 'Send and return for the main stereo bus, for an external processor.', use: cable, p: 21 });
    X('goutj', 'out', 'GROUP OUT jacks 1 to 4', { label: 'GROUP OUT', what: 'Outputs of the four groups, for a multitrack recorder or another mixer.', spec: S(imp), p: [20, 23] });
    X('ginsert', 'out', 'GROUP INS I/O jacks', { label: 'GRP INS I/O', what: 'Send and return for each group.', use: cable, p: 20 });
    X('auxsendj', 'out', 'SEND AUX1 to AUX6 jacks', { label: 'SEND AUX1-6', what: 'Outputs of the six AUX buses, for stage monitors or effects.', spec: S(imp), p: [20, 23] });
    X('effsendj', 'out', 'SEND EFF1 and EFF2 jacks', { label: 'SEND EFF1, EFF2', what: 'Outputs of the two effect buses, for an external effect.', spec: S(imp), p: [20, 23] });
    X('recj', 'out', 'REC OUT jacks', { label: 'REC OUT', what: 'RCA outputs with the main mix, for a recorder.', use: 'The ST master fader and the ST INSERT jacks do not change it. Set the level on the recorder.', spec: S('Unbalanced, −10 dBV.'), p: [20, 23] });
    /* power, case */
    X('psw', 'case', 'POWER switch', { label: 'POWER', what: 'Turns the mixer on and off.', use: 'Turn on the connected devices first, then the mixer, then the amplifiers. Turn off in the opposite order.', p: [7, 21] });
    X('acin', 'case', 'AC IN connector', { label: 'AC IN', what: 'For the included power cord. Turn the power switch off before you connect it.', warn: 'Unplug the cord when there is lightning or when you will not use the mixer for a long time.', spec: S(`Power use ${B ? 120 : 100} W.`), p: [7, 21, 22] });
    X('power', 'case', 'POWER lamp', { label: 'POWER', what: 'Lit when the mixer is on.', p: 17 });
    X('lampj', 'case', 'LAMP jack', { label: 'LAMP(12V)', what: 'Power for a gooseneck lamp. Yamaha names the Littlite X-HI series.', warn: 'Do not use a lamp that connects pin 2 or 3 to its shell, and never plug a microphone in here.', spec: S('XLR, 12 V between pins 2 and 3, 5 W at most. Pin 1 is not connected.'), p: [18, 22] });
    X('vents', 'case', 'Vents', { what: 'Air openings on the top, rear and sides. The manual also names the front and bottom.', warn: 'Never block them, so that the mixer does not overheat.', p: [7, 25] });
    X('cheek', 'case', 'Side panels', { what: `The mixer is ${B ? 1027 : 819} mm wide, 140 mm high and 551 mm deep, and weighs ${B ? 22 : 18.5} kg.`, p: 22 });
    X('feet', 'case', 'Feet', { what: 'Four feet under the mixer.', p: 25 });

    K('Connect a microphone', 'connect a mic, plug in a microphone, xlr', ['Pull the channel fader and the ST fader down', 'Plug the microphone into INPUT A at the rear', 'Leave PAD off', 'Turn on ON and ST of the channel', 'Turn up GAIN until PEAK lights only at the loudest moments', 'Raise the channel fader and the ST fader'], ['micin', 'pad', 'gain', 'on', 'stsw', 'fader', 'stfader'], [7, 10, 11, 19]);
    K('Turn on phantom power', 'phantom, 48v, condenser microphone has no sound', ['Turn off the amplifiers or powered speakers', 'Turn on PHANTOM +48V for the block of eight channels that holds the microphone'], ['phantom', 'micin'], 12);
    K('Lower the gain when the input is too loud', 'lower gain, distorted, clipping, peak', ['Turn GAIN to the left until PEAK stays dark', 'For a loud or line level source, turn on PAD'], ['gain', 'peak', 'pad'], [10, 11]);
    K('Find out why there is no sound', 'no sound, silent, nothing from the speakers', ['Check that SIGNAL lights on the channel', 'Turn on ON and ST of the channel', 'Raise the channel fader and the ST fader', 'A condenser microphone needs PHANTOM +48V', 'If INPUT A and INPUT B are both connected, unplug INPUT B'], ['signal', 'on', 'stsw', 'fader', 'stfader', 'phantom', 'linein'], [11, 12, 13, 19]);
    K('Add reverb to a voice', 'reverb, echo, vocal effect, delay', ['Turn PROGRAM of effect 1 to a reverb, for example 4, REVERB VOCAL 1', 'Turn on the effect ON switch and its ST switch', 'Leave AUX5 AUX6 off on the channel and turn up EFF1', 'Turn up EFF1 in the SEND section', 'Raise EFF RTN 1', 'Set the reverb time with PARAMETER'], ['program', 'fxon', 'fxst', 'aux56', 'eff', 'sendeff', 'fxfader', 'param'], [11, 14, 16, 24]);
    K('Set the delay time to the music', 'tap tempo, delay in time, tap delay', ['Turn PROGRAM of effect 2 to 16, TAP DELAY', 'Tap the TAP button in time with the music, or use the foot switch', 'Set the amount of repeats with PARAMETER'], ['program', 'tap', 'foot', 'param'], [16, 21, 24]);
    K('Make a monitor mix', 'monitor mix, foldback, wedge, stage monitor', ['Connect the monitor amplifier to a SEND AUX jack', 'Turn on PRE so that the channel faders do not change the mix', 'Set the AUX knob on every channel', 'Set the total level with the knob in the SEND section'], ['auxsendj', 'pre', 'aux', 'sendaux'], [11, 14, 20]);
    K('Use AUX5 and AUX6', 'aux 5, aux 6, more aux, extra monitors', ['Turn on AUX5 AUX6 on each channel you want to send', 'Set the level with the EFF1 and EFF2 knobs', 'Set the total with AUX5 and AUX6 in the SEND section'], ['aux56', 'eff', 'sendaux'], [11, 14]);
    K('Connect an external effect', 'external reverb, outboard effect, effect loop', ['Connect SEND EFF1 to the input of the effect', 'Connect the effect output to RETURN 1', 'Turn up EFF1 on the channels and in the SEND section', 'Turn up ST in the RETURN 1 section'], ['effsendj', 'returnj', 'eff', 'sendeff', 'retst'], [11, 14, 15, 20]);
    K('Control several channels with one fader', 'group, subgroup, drums on one fader', ['Turn off ST and turn on 1-2 or 3-4 on each channel', 'Turn PAN left for the odd group or right for the even group', 'Turn on TO ST of that group', 'Set the level with the GROUP fader'], ['bus', 'stsw', 'pan', 'gst', 'gfader'], [11, 14]);
    K('Listen to one channel in the headphones', 'solo, cue, pfl, check a channel', ['Plug headphones into the PHONES jack', 'Turn on PFL at the channel', 'Set the level with PHONES. The PFL·AFL meters show the signal'], ['phonesj', 'pfl', 'phlevel', 'pflmeter'], [11, 17]);
    K('Connect a subwoofer', 'subwoofer, bass speaker, low pass, crossover', ['Connect the MONO jack to the subwoofer amplifier', 'Turn on the LPF switch', 'Set 80 to 120 Hz with a flat screwdriver', 'Set the level with the MONO fader'], ['monooutj', 'lpf', 'monofader'], [6, 13, 21]);
    K('Talk to the stage', 'talkback, speak to the band', ['Connect a microphone to MIC in the TALK BACK section', 'Turn on AUX1-4', 'Turn up the talkback knob'], ['tbmic', 'tbaux', 'tblevel'], 18);
    K('Record the mix', 'record, rec out, recorder', ['Connect a recorder to REC OUT', 'Set the level on the recorder. The ST fader does not change it'], ['recj'], 20);
    K('Play music from a CD player', 'music, cd player, 2 track, background', ['Connect the player to 2TR IN', 'Turn up the 2TR IN knob'], ['twotrj', 'twotr'], [17, 20]);
    K('Connect a keyboard or other stereo source', 'keyboard, stereo input, synth, line', [`Connect left to the odd and right to the even jack of channels ${st}`, 'Turn on ON and ST and raise the fader', 'Set the balance with BAL'], ['stin', 'on', 'stsw', 'bal', 'fader'], [11, 19]);
    K('See the levels of the groups', 'group meter, group level', ['Turn on the GROUP switch under the meters. The four meters now show groups 1 to 4'], ['mgroup', 'stmeter', 'pflmeter'], 17);
    K('Remove rumble', 'rumble, low noise, hpf, low cut', ['Turn on the /80 switch of the channel'], ['hpf'], 10);
    K('Change the tone of a channel', 'eq, equalizer, bass, treble, mid', ['Turn HIGH, MID or LOW. The ▼ mark is flat', 'On a mono channel choose the MID frequency with the 250 to 5K knob'], ['eq'], 10);
    K('Insert a compressor in a channel', 'compressor, insert, outboard, graphic eq', ['Use an insert cable: tip send, ring return', 'Plug it into INSERT I/O of the channel'], ['insert', 'ginsert', 'stinsert'], [19, 20, 21]);
    K('Turn the system on and off', 'power, switch on, start, shut down', ['Pull all channel and master faders down', 'Turn on the sound sources, then the mixer, then the amplifiers', 'Turn off in the opposite order'], ['psw', 'power', 'fader', 'stfader'], 7);

    const intro = `Mixing console with ${n} mono channels, four stereo channels, four groups, six AUX buses and two built-in SPX effects. It has no screen or menus.`;
    const gaps = ['The mixer has no display, so there are no menus to show.', 'The manual names program 10 to 16 as 0 and A to F in its effect list (page 24). The panel and page 16 use 10 to 16, and so does this guide. The manual also writes one name as SYNPHONIC on the panel and SYMPHONIC in the list.', 'The vents on the top and rear follow the manual drawings (pages 8, 9 and 25). Some Yamaha photos show no vents on top and fewer on the rear.', 'The height of the raised strips at the rear and front, and of the knobs, is not in the drawings. It is estimated from Yamaha\'s photos.', 'The sides are drawn dark brown with a wood grain as in Yamaha\'s photos. The manual does not name the material.', 'Knobs and faders stand as in Yamaha\'s photos. These are not default settings. Lamps are shown unlit.', 'Some small warning labels on the rear, the logo and the underside are left out.'];
    const d = B ? 14 : 12, t = [0, .7, 0], views = { angle: { n: 'Angle', az: 24, el: 44, d, t }, front: { n: 'Front', az: 0, el: 24, d: d * .92, t }, top: { n: 'Top', az: 0, el: 79, d: d * .98, t }, rear: { n: 'Rear', az: 180, el: 14, d: d * .85, t }, side: { n: 'Side', az: 90, el: 6, d: 10, t } };
    const groups = [{ id: 'ch', n: 'Channels', zoom: 4 }, { id: 'fx', n: 'Effects', zoom: 4 }, { id: 'aux', n: 'Sends, returns, talkback', zoom: 4 }, { id: 'main', n: 'Groups, masters, meters', zoom: 4 }, { id: 'in', n: 'Rear inputs', zoom: 4 }, { id: 'out', n: 'Rear outputs', zoom: 4 }, { id: 'case', n: 'Power and case', zoom: 5 }];
    return { controls: A, tasks: T, intro, gaps, groups, views, dist: d };
  };
  const a = make('mg32'), b = make('mg24');
  return {
    models: [{ id: 'mg32', n: 'MG32/14FX' }, { id: 'mg24', n: 'MG24/14FX', over: b }],
    title: 'Yamaha MG32/14FX and MG24/14FX', maker: 'Yamaha', example: 'reverb, monitor mix, no sound', ...a,
    manual: { url: PDF, page: p => PDF + '#page=' + p, label: p => 'page ' + p, name: "MG32/14FX, MG24/14FX Owner's Manual (PDF)", note: 'All explanations come from this manual.' },
    sources: [{ n: 'MG32/14FX and MG24/14FX data sheet with photos (PDF)', url: 'https://ca.yamaha.com/files/download/other_assets/2/322292/MG32-14FX_24-14FX_datasheet.pdf' }, { n: 'Yamaha product page with photos', url: 'https://usa.yamaha.com/products/proaudio/mixers/mg32_14fx_mg24_14fx/index.html' }],
    center: [0, .7, 0], floor: 0,
    start: { n: 'Pick a part', what: 'Every channel strip works the same way, from GAIN at the top to the fader at the bottom. Drag to turn the model, and tap a knob, switch or jack.' },
  };
})();
