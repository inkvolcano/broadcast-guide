/* Zoom R8. Texts, tasks and menus are in rdevice.js, which the R24 also uses. PDF page = printed page. */
{
const url = 'https://zoomcorp.com/media/documents/E_R8.pdf', D = RDEV('r8', {});
Guide({
 title: 'Zoom R8', maker: 'Zoom', example: 'too loud, punch in, drum pattern, mix down',
 intro: 'An eight-track recorder with two inputs, built-in stereo microphones, drum pads and a sampler. It records on an SD card and also works as a sound card and controller for a computer.',
 manual: { url, page: n => url + '#page=' + n, label: n => 'p. ' + n, name: 'R8 Operation Manual (PDF)', note: 'Zoom’s own manual.' },
 sources: [{ n: 'Photos: Zoom’s product page of the R8', url: 'https://zoomcorp.com/en/us/digital-mixer-multi-track-recorders/multi-track-recorders/r8/' }],
 dist: 21, center: [0, 0, 0], floor: -1.27,
 views: { main: { n: 'Angled', az: -22, el: 44, d: 21 }, top: { n: 'Top', az: 0, el: 84, d: 20 }, front: { n: 'Front', az: 0, el: 14, d: 20 }, rear: { n: 'Rear', az: 180, el: 6, d: 21 }, reara: { n: 'Rear, angled', az: 205, el: 32, d: 21 }, right: { n: 'Side with card and USB', az: 90, el: 6, d: 19 }, left: { n: 'Other side', az: -90, el: 6, d: 19 } },
 ...D,
 modelNote: 'Built to the size in the manual, 257 x 190 x 51 mm. The top and the rear are measured from Zoom’s photos, the side from the drawing on page 7.',
 unsure: ['The underside with the battery compartment is not pictured, so it is plain here.', 'The left side is not pictured. It is drawn like the right side, without ports.', 'The switches stand on the left and the faders at 0. They do not move.', 'The manual names three AA batteries in the specifications and four on page 14.'],
 build: k => ZoomR8(k)
});
}
