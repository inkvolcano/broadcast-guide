/* Sound Devices MixPre-6, first version. Facts: MixPre-6 User Guide of November 2018 (firmware 3.00). p = page of the PDF. */
{
const o = { gen: 1, armBack: 0, P: { front: 10, left: 10, right: 11, rear: 11, spec: 87, spo: 88, spt: 89, led: 27, bt: 8, pows: 8, usba: [48, 50] },
 star: 'Shortcut button. At first it goes to the screens of channels 5 and 6, which have no knob of their own. You can give it another task in the menu.',
 ring: [['Green', 'There is a signal'], ['Orange', 'The limiter works'], ['Red', 'Too loud'], ['Flashing orange', 'Solo'], ['Steady red', 'Muted']],
 lcd: [['Size', '1.6 inch, colour'], ['Resolution', '320 x 240']], max: '+14 dBu microphone, +28 dBu line',
 usba: 'For a USB keyboard or a fader panel.', usbc: 'Gives the recorder power, connects it to a computer as a sound interface, and copies files from the card.', usbcUse: 'If one USB-A port of a computer is too weak, use the cable with two USB-A plugs from the box. With a weak source only two channels have phantom power.',
 usbSpec: [['Sound to the computer', '8 channels'], ['Sound from the computer', '4 channels'], ['Sample rate', '44.1 to 96 kHz'], ['Speed', 'USB 2.0 high speed']],
 outWhat: 'Stereo output for a camera, a loudspeaker or another device. In Basic mode it gives the mix.', hpSpec: [['Power', '300 mW per side']], tcl: 'HDMI TC In', sleds: [['In the box', 'Sled for 4 AA batteries'], ['Optional', 'Sled for 8 AA, or for two L-mount batteries'], ['Advice', 'NiMH or lithium AA; alkaline is empty soon']], sdfmt: 'FAT32 up to 32 GB, exFAT above',
 mref: { t: 'MixPre Series User Guide v8.00', n: 'page 45, Mounting to a Camera or Tripod', s: 'v8.00 guide', u: MXD.v8 + '#page=47' } };
Guide({
 title: 'Sound Devices MixPre-6', maker: 'Sound Devices', example: 'gain, phantom, usb, timecode',
 intro: 'A small recorder, mixer and USB sound interface with 4 microphone inputs and a stereo aux input. It records up to 8 tracks on an SD card. This is the first version; the MixPre-6 II came later.',
 manual: { url: 'https://www.fullcompass.com/common/files/37558-MixPre6UserManual.pdf', name: 'MixPre-6 User Guide (PDF)', date: 'firmware 3.00, copy at Full Compass', offset: 0, note: 'Page links open the copy of the maker’s guide at Full Compass.' },
 sources: [{ n: 'MixPre Series User Guide v8.00, May 2022: newer and shorter guide for the MixPre-3, 6 and 10T (copy at Adorama)', url: MXD.v8 }, { n: 'Mix, review of the MixPre-6M: photos of the front and sides, used for shape and colour only', url: 'https://www.mixonline.com/technology/review-sound-devices-mixpre-6m' }, { n: 'Sound Devices, MixPre-6 II product page: photo of the top, used for shape only', url: 'https://www.sounddevices.com/product/mixpre-6-ii/' }],
 dist: 16, center: [0, 0, 0], floor: -.96, views: MXD.views(14), groups: MXD.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The touch screen shows the same as the working copy below.' },
 controls: [...MXD.front(o), ...MXD.io(o)], tasks: MXD.jobs(o),
 menus: { title: 'The touch screen and the menus', intro: 'A working copy of the screens in the user guide, for firmware 3.00. Tap the screen, or use the buttons and knobs below it. Menus that the guide describes without a picture are shown as a plain list.', frame: 'menu.html', tabs: MXD.tabs() },
 modelNote: 'Built from the drawings of the four sides in the user guide, pages 10 and 11, and the size on page 90. The outline of the top comes from the photo of the MixPre-6 II, which has the same size.',
 unsure: ['The depth of the battery bay, and how far knobs and connectors stand out, are estimated from photos.', 'No photo shows the bottom from straight below. It is drawn with the outline of the top, a pad and the screw hole.', 'The colour of the rings on the posts is taken from photos.'],
 gaps: ['The working copy follows firmware 3.00. The v8.00 guide lists later additions, such as MixAssist, a USB routing matrix, a lock for the front panel, a 100 Hz low cut and the Reporter plugin. It is linked under Sources.',
  'The guide has no pictures of most menu pages, the keyboard, the file transfer screen and the questions before formatting. The working copy says so and draws nothing.',
  'The levels in the copy come from the pictures in the guide. There is no real sound in them.',
  'The battery sled is not drawn, so that the card slot, the wrench and the pin can be seen.',
  'The maker’s logo on the power light is left out.'],
 build: k => SDMX6(k)
});
}
