/* Sound Devices MixPre-6 II. Facts: MixPre II Series User Guide v9.01. p = printed page; the page in the PDF is one higher. */
{
const o = { gen: 2, pins: 1,  P: { front: 7, left: [7, 9], right: [7, 9], rear: 7, spec: 66, spo: [66, 67], spt: 67, led: 29, bt: 13, pows: 13, usba: [38, 53, 54, 56], arm: 24 },
 star: 'Shortcut button. At first it goes to the screens of channels 5 and 6, which have no knob of their own. You can give it another task in the menu.', ring: [['Green', 'There is a signal'], ['Orange', 'The limiter works'], ['Red', 'Too loud'], ['Flashing orange', 'Solo'], ['Steady red', 'Muted']],
 lcd: [['Size', '1.6 inch, colour'], ['Resolution', '320 x 256']], max: '+14 dBu microphone, +28 dBu line',
 usba: 'For a USB keyboard, a USB drive that gets a copy of each recording, or a fader panel. A hub joins several of them, but not while the recorder runs on AA batteries.', usbc: 'Gives the recorder power, connects it to a computer as a sound interface, and copies files from the card.', usbcUse: 'If one USB-A port of a computer is too weak, use the optional MX-USBY cable with two USB-A plugs. With a weak source only two channels have phantom power, and the USB-A port and the camera timecode input are off.',
 usbSpec: [['Sound to the computer', '8 channels'], ['Sound from the computer', '4 channels'], ['Sample rate', '44.1 to 96 kHz'], ['Bit depth', '16, 24, 32 or 32-bit float'], ['Speed', 'USB 2.0 high speed']],
 outWhat: 'Stereo output for a camera, a loudspeaker or another device. It can also give timecode, or sound on one side and timecode on the other.', hpSpec: [['Power', '300 mW per side']], hpWarn: 'It can be loud enough to harm your hearing. Turn the knob down before you put headphones on.', tcl: 'Cam TC In', sleds: [['In the box', 'MX-4AA sled for 4 AA batteries'], ['Optional', 'MX-8AA for 8 AA, or MX-LMount for one or two L-mount batteries'], ['Advice', 'Energizer Ultimate Lithium, not alkaline']], sdfmt: 'exFAT',
 mref: { t: 'MixPre II Series User Guide v9.01', n: 'page 62, Mounting to a Camera or Tripod', s: 'v9.01 guide', u: MXD.v9 + '#page=63' } };
Guide({
 title: 'Sound Devices MixPre-6 II', maker: 'Sound Devices', example: 'gain, 32-bit float, usb, timecode',
 intro: 'A small recorder, mixer and USB sound interface with 4 microphone inputs and a stereo aux input. It records up to 8 tracks on an SD card, also in 32-bit float, which keeps sounds that are far too loud.',
 manual: { url: MXD.v9, name: 'MixPre II Series User Guide v9.01 (PDF)', date: 'firmware 9.01, copy at Boston University', offset: 1, note: 'Page links open the copy of the maker’s guide at Boston University.' },
 sources: [{ n: 'MixPre II Series User Guide, earlier edition: larger photos of the four sides (copy at Full Compass)', url: 'https://www.fullcompass.com/common/files/39278-MixPreIISeriesUsersGuide.pdf' }, { n: 'Sound Devices, MixPre-6 II product page: photo of the top, used for shape only', url: 'https://www.sounddevices.com/product/mixpre-6-ii/' }],
 dist: 16, center: [0, 0, 0], floor: -.96, views: MXD.views(14), groups: MXD.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The touch screen shows the same as the working copy below.' },
 controls: [...MXD.front(o), ...MXD.io(o)], tasks: MXD.jobs(o),
 menus: { title: 'The touch screen and the menus', intro: 'A working copy of the screens in the user guide, for firmware 9.01. Tap the screen, or use the buttons and knobs below it. Menus that the guide describes without a picture are shown as a plain list.', frame: 'menu.html', tabs: MXD.tabs() },
 modelNote: 'Built from the photos of the four sides in the user guide, page 7, and the size on page 67. The outline of the top comes from the photo on the product page.',
 unsure: ['The depth of the battery bay, and how far knobs and connectors stand out, are estimated from photos.', 'No photo shows the bottom from straight below. It is drawn with the outline of the top, a pad and the screw hole.'],
 gaps: ['The guide pictures the menu without the * Button menu of this model, so its place on the screen is not known. You find it in the list of menus.', 'The guide has no pictures of the settings inside most menus, the headphone presets, the keyboard and the questions before formatting. The working copy says so and draws nothing.',
  'The guide shows two of the four Outputs pages. The other USB tracks are in a list.', 'The meters of the separate channels are drawn as in the guide of the first MixPre-6; this guide pictures them only for the MixPre-10 II.',
  'The plugins Musician, Ambisonics, MixAssist, NoiseAssist and Reporter have their own guides and are not in the working copy.', 'The levels in the copy are examples close to the pictures in the guide. There is no real sound in them.', 'The battery sled is not drawn, so that the card slot, the wrench and the pin can be seen.', 'The maker’s logo is left out.'],
 build: k => SDMX6(k)
});
}
