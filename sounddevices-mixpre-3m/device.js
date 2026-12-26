/* Sound Devices MixPre-3M. Facts: MixPre-3M User Guide 2-A of June 2018 (firmware 2.21). p = page of the PDF. */
{
const x = MXM({ six: 0, P: { front: 13, left: 13, right: 14, rear: 14, spec: 55, spo: 56, spt: 57, led: 29, bt: 11, pows: 11, usba: 51 },
 ref: { t: 'MixPre Series User Guide v8.00', n: 'page 45, Mounting to a Camera or Tripod', s: 'v8.00 guide', u: MXD.v8 + '#page=47' } });
Guide({
 title: 'Sound Devices MixPre-3M', maker: 'Sound Devices', example: 'overdub, punch in, metronome, phantom',
 intro: 'A small recorder for musicians, with 3 microphone inputs and a stereo aux input. You record a song track by track, up to 12 tracks, 3 at a time, and mix it on the device. It is also a USB sound interface.',
 manual: { url: 'https://www.fullcompass.com/common/files/32887-MixPre3MUserGuide.pdf', name: 'MixPre-3M User Guide (PDF)', date: 'firmware 2.21, June 2018, copy at Full Compass', offset: 0, note: 'Page links open the copy of the maker’s guide at Full Compass.' },
 sources: [{ n: 'MixPre Series User Guide v8.00: used for the mounting screw only (copy at Adorama)', url: MXD.v8 }, { n: 'Vintage King, product page of the MixPre-3M: photos of the front, the back and both sides, used for shape and colour only', url: 'https://vintageking.com/products/sound-devices-mixpre-3m' }, { n: 'Sound on Sound, review of the MixPre-10M: photo of the three M models with the top in view, used for shape and colour only', url: 'https://www.soundonsound.com/reviews/sound-devices-mixpre-10m' }],
 dist: 15, center: [0, 0, 0], floor: -.96, views: MXD.views(13), groups: MXD.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The touch screen shows the same as the working copy below.' },
 ...x,
 modelNote: 'Built from the drawings of the four sides in the user guide, pages 13 and 14, the size on page 57, and photos. The housing is the one of the first MixPre-3, without the HDMI input. The photo of the top shows the name without the M.',
 unsure: ['The depth of the battery bay, and how far knobs and connectors stand out, are estimated from photos.', 'No photo shows the bottom from straight below. It is drawn with the outline of the top, a pad and the screw hole.'],
 gaps: ['The guide has no pictures of the settings behind Metronome, Reverb, Record, System, Presets and Project, nor of the keyboard and the questions before formatting. The working copy shows those as plain lists.',
  'The picture on page 34 calls the last line of the History list Restart Project; the text calls it Restart Song. The copy follows the picture.',
  'Page 13 names a Star button in the text, but the drawing and the photo on the cover have none, and neither does this model.',
  'Page 5 pictures a third menu page with USB Drive and * Shortcuts. Page 17 pictures it with System and Power only, and the table there agrees. The copy follows page 17.',
  'Page 19 says that USB channels 1 to 4 can be an input; the Input screen on page 20 has two, and page 49 calls it a 2-out interface. The copy follows the screen.',
  'The levels in the copy come from the picture of the home screen on page 15. There is no real sound in them.',
  'The battery sled is not drawn, so that the card slot, the wrench and the pin can be seen.',
  'The maker’s logo on the power light is left out.'],
 build: k => SDMX3M(k)
});
}
