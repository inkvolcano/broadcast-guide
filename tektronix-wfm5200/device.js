/* Tektronix WFM5200. Texts and tasks: tektronix-shared/dev5200.js. */
Tek5200Guide('wfm', {
  dsp: 11, date: '077-0531-03', z: [9, 9],
  intro: 'Compact waveform monitor with its own screen, half a rack wide and three units high. It measures SDI video and sound and shows up to four displays at once.',
  note: 'Page links open the maker’s own manual, in the copy that the dealer AV Broadcast keeps online.',
  view: { dist: 19, center: [0, 0, 0], floor: -3.6, views: { main: { n: 'Front, angled', az: 24, el: 16, d: 18, t: [0, 0, 1] }, front: { n: 'Front', az: 0, el: 0, d: 16, t: [0, 0, 3] }, rear: { n: 'Rear', az: 180, el: 0, d: 16, t: [0, 0, -3] }, reara: { n: 'Rear, angled', az: 205, el: 18, d: 18, t: [0, 0, -1] }, top: { n: 'Top', az: 0, el: 88, d: 18 }, side: { n: 'Side', az: -90, el: 4, d: 17 } } },
  modelNote: 'Built from the front drawing on page 12 of the manual, and the photos of the front and the rear and the sizes in the data sheet.',
  unsure: ['The data sheet gives a depth of 14 cm and does not say if the knobs and connectors are part of it. Here the case itself is 14 cm deep.', 'The sides, the top and the underside are on no picture. The handle and the feet are drawn as far as the front and rear photos show them; how wide the handle is from front to back and how far apart the feet stand is an estimate.', 'On the photo a part of the rear edge covers the start of the text at the power input. It is written out here as on the WVR5200.'],
  build: k => WFM5200(k)
});
