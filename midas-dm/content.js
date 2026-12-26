// Midas DM12 and DM16: all content for the guide.
// Every fact is from Midas' quick start guide of the DM16 and DM12. p = PDF page (one PDF page holds two printed pages).
// Record shapes follow ../CONVENTIONS.md. device.js builds the 3D models.
const MANUAL = { title: 'DM16/DM12 Quick Start Guide', date: 'midasconsoles.com', url: 'https://cdn-media.empowertribe.com/2067750f6d374a24bd75431b70dfdf0d/QSG_MI_0601-AHB_DM16-DM12_WW.pdf' };
const GROUPS = [
  { id: 'in', n: 'Channel inputs', p: 8, about: 'The sockets and the gain knob at the top of each channel. The DM16 has 12 mono channels and the DM12 has 8. Both have 2 stereo channels.' },
  { id: 'eq', n: 'Equaliser', p: 8, about: 'Tone control. A mono channel has three bands with a movable middle. A stereo channel has only treble and bass.' },
  { id: 'send', n: 'Aux, pan and keys', p: 8, about: 'Send the channel to an effect or a stage monitor, place it left or right, listen to it or switch it off.' },
  { id: 'fad', n: 'Faders', p: 8, about: 'The levels of the channels and of the main mix.' },
  { id: 'out', n: 'Outputs and 2 track', p: 8, about: 'The sockets at the top right.' },
  { id: 'mas', n: 'Master section', p: 8, about: 'Phantom power, local monitor, aux masters, 2 track keys and meters.' },
  { id: 'rear', n: 'Rear and case', p: 8, about: 'Mains, power switch and case.' },
];
const EQR = ['Range', '-15 to +15 dB'];
const CONTROLS = [
  { id: 'mic', n: 'Microphone input', label: 'mic', g: 'in', what: 'Balanced XLR input for a microphone, with a Midas preamplifier.', spec: [['Highest level', '+11 dBu at +10 dB gain'], ['Load', '2 kilohm']], p: [8, 26] },
  { id: 'line', n: 'Line input', label: 'line', g: 'in', what: 'Jack input for a keyboard, a player or other line equipment.', spec: [['Gain range', '-10 to +40 dB'], ['Highest level', '+30 dBu']], p: [8, 26] },
  { id: 'insert', n: 'Channel insert', label: 'insert', g: 'in', what: 'Puts outside equipment, such as a compressor, in the channel. One jack carries the sound out and back.', use: 'It needs an insert cable that splits into two plugs. Tip: send. Ring: return.', p: [8, 9] },
  { id: 'gain', n: 'Gain', label: 'gain 10, 30, 60', g: 'in', what: 'Sets how much the microphone or line input is amplified.', use: 'Press PFL and set it so that the loudest peaks reach 0 on the master meters.', spec: [['Microphone', '+10 to +60 dB'], ['Line', '-10 to +40 dB']], p: [8, 9, 26], k: 'input level trim' },
  { id: 'sgain', n: 'Stereo gain', label: 'gain -20, 0, +20', g: 'in', what: 'Sets the level of the stereo input.', spec: [['Range', '-20 to +20 dB']], p: [8, 26] },
  { id: 'stin', n: 'Stereo inputs', label: 'l (mono), r', g: 'in', what: 'Left and right jack inputs of a stereo channel, for example for the return of an effect.', use: 'For a mono sound, use only the l (mono) socket.', spec: [['Highest level', '+21 dBu']], p: [8, 26], k: 'effect return reverb' },
  { id: 'treble', n: 'Treble', label: 'treble 12k', g: 'eq', what: 'More or less high tones, from 12 kHz.', spec: [EQR], p: [8, 26], k: 'high' },
  { id: 'freq', n: 'Mid frequency', label: 'freq', g: 'eq', what: 'Picks which middle tones the MID knob changes.', spec: [['Range', '150 Hz to 3.5 kHz']], p: [8, 26] },
  { id: 'mid', n: 'Mid', label: 'mid', g: 'eq', what: 'More or less of the middle tones that FREQ picks.', spec: [EQR], p: [8, 26] },
  { id: 'bass', n: 'Bass', label: 'bass 80', g: 'eq', what: 'More or less low tones, from 80 Hz.', spec: [EQR], p: [8, 26], k: 'low' },
  { id: 'aux', n: 'Aux sends', label: 'aux 1, aux 2', g: 'send', what: 'Set how much of the channel goes to the AUX OUT sockets, for stage monitors or effects.', p: 8, k: 'monitor effect reverb send' },
  { id: 'pan', n: 'Pan', label: 'pan', g: 'send', what: 'Places the channel between left and right.', p: 8 },
  { id: 'bal', n: 'Balance', label: 'bal', g: 'send', what: 'Sets the balance between left and right of a stereo channel.', p: 8 },
  { id: 'pfl', n: 'PFL key', label: 'pfl', g: 'send', what: 'Lets you hear only this channel, before its fader, on the headphones and MONITOR OUT. The master meters then show its level.', use: 'PFL means pre fader listen. Press it again when you are done.', p: [8, 9], k: 'solo listen' },
  { id: 'mute', n: 'Mute key', label: 'mute', g: 'send', what: 'Switches the channel off.', p: 8, k: 'silence' },
  { id: 'peak', n: 'Peak light', label: 'peak', g: 'send', what: 'Lights when the channel is overloaded.', use: 'Turn GAIN down.', p: 8, k: 'clip distortion' },
  { id: 'fader', n: 'Channel fader', g: 'fad', what: 'Sets the level of the channel in the main mix.', spec: [['Length', '60 mm']], p: [7, 8], k: 'volume' },
  { id: 'mix', n: 'Mix faders', label: 'mix l, r', g: 'fad', what: 'Set the level of the main left and right outputs.', use: 'Lower them when the red +10 or +16 light comes on.', p: [8, 9], k: 'main master volume' },
  { id: 'monout', n: 'Monitor outputs', label: 'monitor out l, r', g: 'out', what: 'Give a copy of the main mix for speakers near the operator. During PFL they carry the PFL sound.', spec: [['Highest level', '+21 dBu']], p: [8, 26] },
  { id: 'auxout', n: 'Aux outputs', label: 'aux out 1, 2', g: 'out', what: 'Carry the aux mixes to stage monitors or effects.', spec: [['Highest level', '+21 dBu']], p: [8, 26] },
  { id: 'main', n: 'Main outputs', label: 'master left, master right', g: 'out', what: 'Balanced XLR outputs of the main mix, for the main speakers.', spec: [['Highest level', '+21 dBu']], p: [8, 26], k: 'pa speakers' },
  { id: 'mainins', n: 'Main inserts', label: 'main out insert', g: 'out', what: 'Put outside equipment in the main mix, just before the main outputs.', p: 8 },
  { id: 'track', n: '2 track input', label: '2 track l, r', g: 'out', what: 'RCA inputs for a player. The keys 2 TRACK MONITOR and 2 TRACK MIX send it on.', use: 'There is no knob for it. Set the level on the player.', p: [8, 26], k: 'music playback phone' },
  { id: 'rec', n: 'Record output', label: 'record out l, r', g: 'out', what: 'RCA outputs with a copy of the main mix, for a recorder.', p: [8, 26] },
  { id: 'hp', n: 'Headphone socket', label: 'phones', g: 'out', what: 'For headphones with a 6.3 mm jack plug. You hear the main mix, or the PFL sound.', p: 8 },
  { id: 'phkey', n: 'Phantom power key', label: 'phantom power', g: 'mas', what: 'Switches the 48 volt power for condenser microphones on or off.', use: 'There is one key for the whole mixer.', p: [8, 26], k: '48v condenser di box' },
  { id: 'phled', n: 'Phantom power light', label: '+48V', g: 'mas', what: 'Lights when phantom power is on.', p: 8 },
  { id: 'local', n: 'Local level', label: 'local', g: 'mas', what: 'Sets the level of MONITOR OUT.', p: 8 },
  { id: 'phones', n: 'Headphone level', label: 'phones', g: 'mas', what: 'Sets the level of the headphones.', p: 8 },
  { id: 'auxpre', n: 'Aux master keys', label: 'aux 1 pre / post, aux 2 pre / post', g: 'mas', what: 'Key out: the aux takes the sound before the channel faders. Key in: after them.', use: 'Use pre for stage monitors and post for effects.', p: 8 },
  { id: 'trmon', n: '2 track to monitor key', label: '2 track monitor', g: 'mas', what: 'Sends the 2 track input to MONITOR OUT.', p: 8 },
  { id: 'trmix', n: '2 track to mix key', label: '2 track mix', g: 'mas', what: 'Sends the 2 track input to the main mix.', p: 8 },
  { id: 'pow', n: 'Power light', label: 'pow', g: 'mas', what: 'Lights when the mixer is on.', p: 8 },
  { id: 'pflled', n: 'PFL light', label: 'pfl', g: 'mas', what: 'Lights when a PFL key is in. The meters then show that channel.', p: 8 },
  { id: 'meters', n: 'Master meters', label: 'mix/solo, -22 to +16', g: 'mas', what: 'Show the level of the main mix, or of the channel with PFL on.', p: [8, 9] },
  { id: 'mains', n: 'Mains input', g: 'rear', what: 'For the mains cable.', spec: [['Voltage', '100 to 240 V, 50/60 Hz'], ['Power', '40 W'], ['Fuse', 'T 1.6 A H 250 V']], p: [8, 26] },
  { id: 'power', n: 'Power switch', label: 'power on', g: 'rear', what: 'Switches the mixer on and off.', p: 8, k: 'turn on' },
  { id: 'case', n: 'Case', g: 'rear', what: 'Metal case with four feet.', spec: [['DM16', '438 x 370 x 95 mm, 5 kg'], ['DM12', '328 x 370 x 95 mm, 3.9 kg']], p: 26 },
];
const GAPS = [
  'The quick start guide is the only manual of these mixers. It calls the maker DDA, a sister company of Midas. The mixers themselves carry the name Midas.',
  'The specification on page 26 gives 8 microphone inputs under DM16 and 12 under DM12. The feature list on page 7 and the drawings show it the other way round: 12 on the DM16 and 8 on the DM12.',
  'The guide does not give the size of the angles of the case.',
];
const UNSURE = [
  'All knobs point up and all faders stand at 0. That is an example, not a setting.',
  'The slope of the top and the front edge is worked out from the photos by Midas and the total size. It can differ a few millimetres.',
  'The underside is not shown in any photo, so only the feet are drawn there.',
];
const T = (n, say, steps, c, p) => ({ n, say, steps, c, p });
const TASKS = [
  T('Set the input level of a channel', 'lower gain, raise gain, too loud, distortion, clipping, peak light, microphone level, trim', ['Press PFL on the channel. The PFL light comes on.', 'Let someone sing or play at the real level.', 'Turn GAIN until the loudest peaks reach 0 on the master meters.', 'Press PFL again.'], ['gain', 'pfl', 'meters', 'pflled'], 9),
  T('Switch on phantom power', '48 volt, condenser microphone, di box, 48v', ['Lower the faders first.', 'Press the red PHANTOM POWER key. The +48V light comes on.'], ['phkey', 'phled'], 8),
  T('Change the tone of a channel', 'equaliser, eq, bass, treble, more high, less low, boomy, sharp', ['Turn TREBLE for high tones and BASS for low tones.', 'For the middle, pick the tones with FREQ and turn MID.'], ['treble', 'freq', 'mid', 'bass'], 8),
  T('Send a channel to the main speakers', 'no sound, first sound, start, mix', ['Set all faders down and switch the mixer on.', 'Set GAIN for each channel.', 'Raise the MIX faders slowly.', 'Raise the channel fader.'], ['gain', 'fader', 'mix', 'main'], 9),
  T('Make a monitor mix for the stage', 'wedge, foldback, artist cannot hear, aux send', ['Connect the monitor speaker to AUX OUT 1.', 'Leave the AUX 1 key out, so the faders do not change this mix.', 'Turn AUX 1 on each channel that the artist wants to hear.'], ['auxout', 'auxpre', 'aux'], 8),
  T('Add a reverb or other effect', 'effects, echo, delay, aux send, return', ['Connect AUX OUT 2 to the effect and the effect to a stereo input.', 'Press the AUX 2 key in for post.', 'Turn AUX 2 on the channels.', 'Raise the fader of the stereo channel.'], ['auxout', 'auxpre', 'aux', 'stin', 'fader'], [8, 9]),
  T('Listen to one channel in the headphones', 'solo, pfl, check microphone, cue', ['Press PFL on the channel.', 'Turn PHONES up.', 'Press PFL again when you are ready.'], ['pfl', 'phones', 'hp'], 8),
  T('Play music from a player', 'playback, cd, phone, background music, walk-in music', ['Connect the player to 2 TRACK.', 'Press 2 TRACK MIX.', 'Set the level on the player.'], ['track', 'trmix'], 8),
  T('Record the main mix', 'recorder, record output', ['Connect the recorder to RECORD OUT.'], ['rec'], 8),
  T('Connect an outside compressor', 'insert, outboard, gate, dynamics', ['Connect it to INSERT of the channel with an insert cable.', 'For the whole mix, use the INSERT sockets under the main outputs.'], ['insert', 'mainins'], [8, 9]),
  T('Lower the main level when the red lights come on', 'too loud, overload, clipping, master', ['Lower the MIX faders until the +10 and +16 lights stay off.'], ['mix', 'meters'], 9),
  T('Find out why there is no sound', 'silent, no audio, not working, no output', ['Check that MUTE of the channel is out.', 'Press PFL. No level on the meters means no input: check the cable and GAIN.', 'Check the channel fader and the MIX faders.'], ['mute', 'pfl', 'gain', 'fader', 'mix'], [8, 9]),
  T('Switch the mixer on', 'power, start, turn on, turn off', ['Lower the faders.', 'Use the POWER ON switch on the rear. The POW light comes on.'], ['power', 'pow', 'mains'], [8, 9]),
];
