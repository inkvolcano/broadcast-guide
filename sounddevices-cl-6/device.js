/* Sound Devices CL-6. Facts: CL-6 User Guide, Rev 1-A, June 2015. p = page of the guide (the PDF has the same numbers). */
{
const per = C6.N.flatMap((n, i) => [
  { id: 'f' + n, n: 'Fader ' + n, label: String(n), g: 'in', what: `Level of input ${n}.`, spec: [['Range', 'OFF to +16 dB'], ['Middle', '0 dB, the normal position']], p: 5, go: 'k:' + i, k: 'volume level input knob' },
  { id: 'p' + n, n: 'PFL switch ' + n, label: 'PFL', g: 'in', what: `Slide it left to hear only input ${n}. Slide it right for its settings on the screen of the mixer.`, use: 'With the high-pass filter button held, left sends the input to L and right to R.', p: [6, 8], try: [['Slide left', 'pl:' + i], ['Slide right', 'pr:' + i]], k: 'solo listen input settings' },
  { id: 'h' + n, n: 'High-pass filter button ' + n, label: '', g: 'in', what: `Switches the high-pass filter of input ${n} on or off.`, use: 'It always switches on at 150 Hz. On the 688 you can choose another frequency in Input Settings.', p: [5, 7], try: [['Press', 'hp:' + i]], k: 'hpf low cut rumble' },
  { id: 'hl' + n, n: 'High-pass filter light ' + n, label: '', g: 'li', what: 'Amber when the high-pass filter is on.', p: 5, go: 'in:' + i, k: 'hpf led' },
  { id: 'l' + n, n: `L light ${n}`, label: 'L', g: 'li', what: `Blue when input ${n} goes to the left mix.`, p: 6, go: 'in:' + i, k: 'left bus routing' },
  { id: 'i' + n, n: `Input light ${n}`, label: '', g: 'li', what: `Shows the signal of input ${n}. The brightness follows the level.`, pos: [['Green', 'There is a signal'], ['Yellow', 'The limiter works'], ['Red', 'Too loud, it distorts'], ['Flashing yellow', 'PFL is on']], p: 6, go: 'in:' + i, k: 'signal overload clip limiter' },
  { id: 'r' + n, n: `R light ${n}`, label: 'R', g: 'li', what: `Blue when input ${n} goes to the right mix.`, p: 6, go: 'in:' + i, k: 'right bus routing' }]);
Guide({
 title: 'Sound Devices CL-6', maker: 'Sound Devices', example: 'fader, high-pass filter, PFL, record',
 intro: 'Fader panel for inputs 7 to 12 of the 664 and 688 mixers. It also has large level meters and its own record and stop buttons.',
 manual: { url: 'https://www.avbroadcast.fr/media/productfile/s/o/soud-devices-cl-6-extension-manuel.pdf', name: 'CL-6 User Guide (PDF, copy at AVBroadcast)', date: 'Rev 1-A, June 2015' },
 dist: 36, floor: -2.2, center: [0, 0, -2], views: { main: { n: 'Front', az: -18, el: 20, d: 26, t: [0, 0, -1] }, panel: { n: 'Front, straight', az: 0, el: 3, d: 25, t: [0, 0, 0] }, faders: { n: 'Faders', az: -6, el: 8, d: 17, t: [-2.8, 0, 0] }, meters: { n: 'Meters and buttons', az: 6, el: 6, d: 13, t: [5.2, 0, 0] }, top: { n: 'Top', az: 0, el: 62, d: 27, t: [0, 0, -2] } },
 groups: [{ id: 'in', n: 'Input controls', zoom: 6 }, { id: 'li', n: 'Input lights', zoom: 5 }, { id: 'me', n: 'Meters and recording', zoom: 6 }, { id: 'ca', n: 'Case and connections', zoom: 8 }],
 start: { n: 'Pick a part', what: 'Drag to turn it. Tap a part to read what it does. The lights and faders follow the working copy below.' },
 controls: [...per,
  { id: 'arm', n: 'Track arm lights', label: 'ARM', g: 'me', what: 'Red when the track is ready to record. There is one for L, R, X1 and X2.', p: 6, k: 'record enable armed' },
  { id: 'met', n: 'Level meters', label: 'L R X1 X2', g: 'me', what: 'Show the level of the tracks L, R, X1 and X2.', spec: [['Scale', '−30 to 20, and LIM']], p: [5, 6], k: 'vu level led bus' },
  { id: 'rec', n: 'Record button', label: 'REC', g: 'me', what: 'Starts a recording. The transport control of the mixer keeps working too.', p: 6, try: [['Press', 'rec']], k: 'start' },
  { id: 'stop', n: 'Stop button', label: '■', g: 'me', what: 'Stops the recording.', p: 6, try: [['Press', 'stop']] },
  { id: 'hdr', n: 'Multi-pin header, top', label: '', g: 'ca', what: 'Connects the CL-6 to the mixer with a ribbon cable. The model shows it without its cover.', p: 6, k: 'connector ribbon cable' },
  { id: 'hdr2', n: 'Multi-pin header, bottom', label: '', g: 'ca', what: 'The same connection on the bottom.', p: 6, k: 'connector ribbon cable' },
  { id: 'case', n: 'Case', label: '', g: 'ca', what: 'Is mounted on the mixer. The mixer powers it, or the SL-6 if you have one.', use: 'The steps for mounting are in the CL-6 Quick Start Guide, not in the User Guide.', p: [5, 8], k: 'mount attach power' }
 ],
 tasks: [
  { n: 'Set the level of an input', say: 'turn up input 7 | lower the volume | gain | make it louder', steps: ['Turn the fader of the input.', 'The middle is 0 dB, the normal position. It goes from OFF to +16 dB.'], c: ['f7', 'f8', 'f9', 'f10', 'f11', 'f12'], p: 5, go: 'k:0' },
  { n: 'Listen to one input', say: 'pfl | solo | hear only one microphone', steps: ['Slide the PFL switch of the input to the left.', 'The input light flashes yellow.'], c: ['p7', 'i7'], p: 6, go: 'pl:0' },
  { n: 'Open the settings of an input', say: 'input settings | channel menu', steps: ['Slide the PFL switch of the input to the right.', 'The settings open on the screen of the mixer.'], c: ['p7'], p: 6, go: 'pr:0' },
  { n: 'Take away low rumble', say: 'high-pass filter | low cut | wind noise | hpf', steps: ['Press the high-pass filter button of the input. The amber light comes on.', 'Press it again to switch the filter off.'], c: ['h7', 'hl7'], p: 7, go: 'hp:0' },
  { n: 'Send an input to the left mix', say: 'route to L | left bus | pan left', steps: ['Hold the high-pass filter button of the input.', 'Slide the PFL switch of that input to the left.', 'The blue L light comes on.'], c: ['h10', 'p10', 'l10'], p: 8, go: 'h:3' },
  { n: 'Send an input to the right mix', say: 'route to R | right bus | pan right', steps: ['Hold the high-pass filter button of the input.', 'Slide the PFL switch of that input to the right.', 'The blue R light comes on.'], c: ['h10', 'p10', 'r10'], p: 8, go: 'h:3' },
  { n: 'Set the trim on a 688', say: 'trim gain inputs 7 to 12 688 | mini fader', steps: ['Turn the mini-fader of the input on the 688. With the CL-6 on it, those are the trim controls.', 'Read the trim on the Input Settings screen of the 688.'], c: ['f7'], p: 7 },
  { n: 'Set the trim on a 664', say: 'trim gain inputs 7 to 12 664 | select knob', steps: ['Slide the PFL switch of the input on the CL-6 to the right.', 'Turn the SELECT knob of the 664 and read the trim on its screen.'], c: ['p7'], p: 7, go: 'pr:0' },
  { n: 'Start and stop a recording', say: 'record | stop | roll', steps: ['Press REC to start.', 'Press the stop button to stop.'], c: ['rec', 'stop'], p: 6, go: 'rec' },
  { n: 'Check that a track records', say: 'arm light | is it armed | red light', steps: ['Look at the first light of each meter row. Red means that the track is ready to record.'], c: ['arm'], p: 6 },
  { n: 'See if an input is too loud', say: 'clipping | overload | red light input | limiter', steps: ['Look at the input light above the fader.', 'Yellow means that the limiter works. Red means that the input is too loud.', 'Lower the trim or the fader.'], c: ['i7', 'f7'], p: [6, 7] },
  { n: 'Connect it to the mixer', say: 'attach | mount on 664 | ribbon cable', steps: ['Follow the CL-6 Quick Start Guide for the mounting.', 'A ribbon cable connects the header of the CL-6 to the mixer.'], c: ['hdr', 'hdr2'], p: [5, 6] }
 ],
 menus: { title: 'Working copy', intro: 'The CL-6 has no menu or screen. Try the faders, buttons and switches of the front here.', frame: 'menu.html', tabs: [{ n: 'Controls', items: [
  { n: 'Fader', what: 'Level of the input.', opts: 'OFF to +16 dB, middle 0 dB', p: 5, go: 'k:0' }, { n: 'High-pass filter button', what: 'Filter at 150 Hz, on or off.', p: 7, go: 'hp:0' }, { n: 'PFL switch to the left', what: 'You hear only this input.', p: 6, go: 'pl:0' }, { n: 'PFL switch to the right', what: 'Opens Input Settings on the mixer.', p: 6, go: 'pr:0' }, { n: 'Filter button held, then PFL switch', what: 'Sends the input to the L or R mix.', p: 8, go: 'h:3' }, { n: 'Record and stop', what: 'The same as on the mixer.', p: 6, go: 'rec' }] }] },
 modelNote: 'The front is measured in the drawing on page 5, which shows only inputs 11 and 12 and the meters. The other inputs repeat that. The case is from the drawing on page 6. The scale is set by the distance between the knobs of the 664, 3.2 cm. The colors are from a photo at PRG Gear.',
 unsure: ['Page 8 gives two sizes that do not match: 1.75 × 10.2 × 2.25 inch and 5.3 × 32 × 19.8 cm (H × W × D). The weights, 21.5 oz and 2.21 kg, do not match either. The drawing fits a width of 32 cm.', 'The guide does not say which colors the meters have. A photo at PRG Gear shows green lights and one red light at 2. Which of the lights above that are red is a guess.', 'The guide does not picture the back or the bottom.'],
 gaps: ['The sound on the inputs in the working copy is an example. The meters X1 and X2 stay empty, because you send inputs there on the mixer.', 'The guide does not say how you take an input off the L or R mix with the CL-6, so the working copy does not do it either.'],
 build: k => ({ root: C6M(k).root })
});
}
