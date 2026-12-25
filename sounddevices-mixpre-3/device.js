/* Sound Devices MixPre-3, first version. Facts: MixPre-3 User Guide of February 2019 (firmware 3.02). p = page of the PDF. */
{
const o = { gen: 1, P: { front: 9, left: 9, right: 10, rear: 10, spec: 77, spo: 78, spt: 79, led: 24, bt: 7, pows: 7, usba: [46, 47], arm: 28 },
 ring: [['Green', 'There is a signal'], ['Orange', 'The limiter works'], ['Red', 'Peaks: too loud'], ['Flashing orange', 'Solo'], ['Steady red', 'Muted, in a music project']],
 lcd: [['Size', '1.6 inch, colour'], ['Resolution', '320 x 240']], max: '+14 dBu microphone, +40 dBu line',
 usba: 'For a USB keyboard or a fader panel.', usbc: 'Gives the recorder power, connects it to a computer as a sound interface, and copies files from the card.', usbcUse: 'If one USB-A port of a computer is too weak, use the cable with two USB-A plugs from the box. With a weak source only two channels have phantom power.',
 usbSpec: [['Sound to the computer', '5 channels'], ['Sound from the computer', '2 channels'], ['Sample rate', '44.1 to 96 kHz'], ['Speed', 'USB 2.0 high speed']],
 outWhat: 'Stereo output for a camera, a loudspeaker or another device. In Basic mode it gives the mix.', tcl: 'HDMI TC In', sleds: [['In the box', 'Sled for 4 AA batteries'], ['Optional', 'Sled for 8 AA, or for two L-mount batteries'], ['Advice', 'NiMH']], sdfmt: 'FAT32 up to 32 GB, exFAT above',
 mref: { t: 'MixPre Series User Guide v8.00', n: 'page 45, Mounting to a Camera or Tripod', s: 'v8.00 guide', u: MXD.v8 + '#page=47' } };
Guide({
 title: 'Sound Devices MixPre-3', maker: 'Sound Devices', example: 'gain, phantom, usb, timecode',
 intro: 'A small recorder, mixer and USB sound interface with 3 microphone inputs and a stereo aux input. It records up to 5 tracks on an SD card. This is the first version; the MixPre-3 II came later.',
 manual: { url: 'https://www.fullcompass.com/common/files/37550-MixPre3UserManual.pdf', name: 'MixPre-3 User Guide (PDF)', date: 'firmware 3.02, February 2019, copy at Full Compass', offset: 0, note: 'Page links open the copy of the maker’s guide at Full Compass.' },
 sources: [{ n: 'MixPre Series User Guide v8.00, May 2022: newer and shorter guide for the MixPre-3, 6 and 10T (copy at Adorama)', url: MXD.v8 }, { n: 'Sound on Sound, review of the MixPre-3: photos of all sides and the top, used for shape and colour only', url: 'https://www.soundonsound.com/reviews/sound-devices-mixpre-3' }],
 dist: 15, center: [0, 0, 0], floor: -.96, views: MXD.views(13), groups: MXD.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The touch screen shows the same as the working copy below.' },
 controls: [...MXD.front(o), ...MXD.io(o)], tasks: MXD.jobs(o),
 menus: { title: 'The touch screen and the menus', intro: 'A working copy of the screens in the user guide, for firmware 3.02. Tap the screen, or use the buttons and knobs below it. Menus that the guide describes without a picture are shown as a plain list.', frame: 'menu.html', tabs: MXD.tabs() },
 modelNote: 'Built from the drawings of the four sides in the user guide, pages 9 and 10, and the size on page 80. The outline of the top comes from the photos in the Sound on Sound review.',
 unsure: ['The depth of the battery bay, and how far knobs and connectors stand out, are estimated from photos.', 'No photo shows the bottom from straight below. It is drawn with the outline of the top, a pad and the screw hole.', 'The colour of the rings on the posts is taken from photos.'],
 gaps: ['The working copy follows firmware 3.02. The v8.00 guide lists later additions, such as MixAssist, a USB routing matrix, a lock for the front panel, a 100 Hz low cut and the Reporter plugin. It is linked under Sources.',
  'The table on page 13 lists Timecode in the menu; the pictures on page 12 do not show it. The copy follows the pictures. Timecode opens from the list beside it.',
  'This guide has no picture of the file list and the cue list. They are drawn as in the MixPre-6 guide for firmware 3.00.',
  'Page 14 does not mention the Mute button that the picture of the channel screen shows.',
  'The guide has no pictures of most menu pages, the keyboard, the file transfer screen and the questions before formatting. The working copy says so and draws nothing.',
  'The levels in the copy come from the pictures in the guide. There is no real sound in them.',
  'The battery sled is not drawn, so that the card slot, the wrench and the pin can be seen.',
  'The maker’s logo on the power light is left out.'],
 build: k => SDMX3(k)
});
}
