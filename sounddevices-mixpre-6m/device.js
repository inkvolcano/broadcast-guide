/* Sound Devices MixPre-6M. Facts: MixPre-6M User Guide 2-A of June 2018 (firmware 2.21). p = page of the PDF. */
{
const x = MXM({ six: 1, P: { front: 13, left: 13, right: 14, rear: 14, spec: 57, spo: 58, spt: 59, led: 31, bt: 11, pows: 11, usba: 53 },
 ref: { t: 'MixPre Series User Guide v8.00', n: 'page 45, Mounting to a Camera or Tripod', s: 'v8.00 guide', u: MXD.v8 + '#page=47' } });
Guide({
 title: 'Sound Devices MixPre-6M', maker: 'Sound Devices', example: 'overdub, punch in, metronome, phantom',
 intro: 'A small recorder for musicians, with 4 microphone and line inputs and a stereo aux input. You record a song track by track, up to 12 tracks, 6 at a time, and mix it on the device. It is also a USB sound interface.',
 manual: { url: 'https://vintageking.com/cdn/shop/files/sound_devices_mixpre_6m_manual.pdf', name: 'MixPre-6M User Guide (PDF)', date: 'firmware 2.21, June 2018, copy at Vintage King', offset: 0, note: 'Page links open the copy of the maker’s guide at Vintage King.' },
 sources: [{ n: 'MixPre Series User Guide v8.00: used for the mounting screw only (copy at Adorama)', url: MXD.v8 }, { n: 'Vintage King, product page of the MixPre-6M: photos of the front, the back and both sides, used for shape and colour only', url: 'https://vintageking.com/products/sound-devices-mixpre-6m' }, { n: 'Sound on Sound, review of the MixPre-10M: photo of the three M models with the top in view, used for shape and colour only', url: 'https://www.soundonsound.com/reviews/sound-devices-mixpre-10m' }],
 dist: 15, center: [0, 0, 0], floor: -.96, views: MXD.views(14), groups: MXD.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The touch screen shows the same as the working copy below.' },
 ...x,
 modelNote: 'Built from the drawings of the four sides in the user guide, pages 13 and 14, the size on page 59, and photos. The housing is the one of the first MixPre-6, without the HDMI input. The photo of the top shows the name without the M.',
 unsure: ['The depth of the battery bay, and how far knobs and connectors stand out, are estimated from photos.', 'No photo shows the bottom from straight below. It is drawn with the outline of the top, a pad and the screw hole.'],
 gaps: ['The guide has no pictures of the settings behind Metronome, Reverb, Record, System, Presets and Project, nor of the keyboard and the questions before formatting. The working copy shows those as plain lists.',
  'The picture on page 36 calls the last line of the History list Restart Project; the text calls it Restart Song. The copy follows the picture.',
  'The pictures call the menu * Button; the table on page 17 calls it * Shortcuts. The copy follows the pictures.',
  'The guide gives the depth as 188 mm and as 4.65 inches, which is 118 mm. The model uses 118 mm, the same as the MixPre-6.',
  'The levels in the copy come from the picture of the home screen on page 15. There is no real sound in them.',
  'The battery sled is not drawn, so that the card slot, the wrench and the pin can be seen.',
  'The maker’s logo on the power light is left out.'],
 build: k => SDMX6M(k)
});
}
