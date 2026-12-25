/* Sound Devices 833. Facts: 833 User Guide v9.20, February 2023. p = page of the PDF. */
{
const C = SD8.cfg, IO = SD8.io({ P: { L: 7, R: 8, R2: 9, main: 8, B: 9, T: 10, S: 109, quick: 108 } });
Guide({
 title: 'Sound Devices 833', maker: 'Sound Devices', example: 'phantom, gain, timecode, sd card',
 intro: 'A portable mixer and recorder for sound on location. It has 6 microphone inputs, 8 channels and 12 tracks, records on an SSD inside and on two SD cards, and sends the mix to cameras.',
 manual: { url: 'https://cdn.sounddevices.com/wp-content/uploads/2023/02/833-v9.20-User-Guide.pdf', name: '833 User Guide (PDF)', date: 'firmware 9.20, February 2023', offset: 0 },
 sources: [{ n: 'Older 833 User Guide, with larger photos of all sides', url: 'https://www.fullcompass.com/common/files/39307-833UserGuide.pdf' }],
 dist: 20, center: [0, 0, 0], floor: -1.32, views: SD8.views(20), groups: SD8.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The screen shows the same as the working copy below.' },
 controls: [
  ...SD8.front({ K: 6, hi: 'Channels 7 and 8', selBus: '1 to 4, L and R', warn: 'Yellow', P: { trim: 13, short: 89, trans: [5, 6], sel: [6, 7], lcd: 11 }, starWhat: 'Two shortcut buttons. Hold * and flick PFL switch 1 or 2 for channel 7 or 8.' }),
  IO.xin(1, 1), IO.xin(2), IO.xin(3), IO.tin(4), IO.tin(5), IO.tin(6), IO.com('Com Rtn', 'Input for the sound of a com line, such as the voice of the director.'), IO.hp35('Tip left, ring right, sleeve ground', 'Headphone symbol'), IO.headset(),
  IO.ant(), IO.hp14(), IO.sd(1), IO.sd(2), IO.door(), IO.usbc(), IO.usba(), IO.dc('dc', 'DC power input', '10-18V DC In', 'right', 8), IO.xout('outl', 'L', 'AES 1,2'), IO.xout('outr', 'R', 'AES 3,4'),
  { id: 'rtnin', n: 'Return input', label: 'Rtn', g: 'right', what: 'Stereo input for the sound that comes back from a camera, or for an extra source. The guide calls it Aux In.', spec: [['Connector', '3.5 mm'], ['Wiring', 'Tip left, ring right, sleeve ground'], ['Highest level', '+18 dBu']], p: [8, 109], go: 'g:slate', k: 'aux camera return confidence line in' },
  IO.jk('x34', 'X3', 'X4'), IO.ta('x1', 'X1'), IO.ta('x2', 'X2'), IO.ltc(), IO.bat(1), IO.bat(2), IO.latch(), IO.exp('For the A20-Nexus wireless receiver, the XL-AES input expander or the SL-2 wireless module. The port is below the cover in the top.')
 ],
 tasks: SD8.jobs({ trans: [5, 6], sel: [6, 7], trim: 13, ch: 13, chset: 25, src: 15, kb: 16, bus: 28, out: 30, tcs: 39, rec: 41, media2: 42, erase: 50, short2: 89, falset: 90, takes: 44, tedit: 47, auto: 34, usbt: 50, quick: 108 }),
 menus: { title: 'The screen and the menus', intro: 'A working copy of the screens in the user guide, for firmware 9.20. Tap a line on the screen, or use the switches and knobs below it. The model above shows the same screen.', frame: 'menu.html', tabs: SD8.tabs({ fields: SD8.fields(C) }) },
 modelNote: 'Built from the square-on photos of the front, both sides, the top and the rear in the user guide, pages 5 to 10, and the size on page 112.',
 unsure: ['No photo shows the underside. It is drawn as a plain plate with the outline of the top.', 'The depth of the battery bay is an estimate; the photo shows it from behind only.', 'How far the knobs, the screen frame and the open card door stand out is estimated from the photos.'],
 gaps: [
  'The guide does not name the small holes at the lower left of the front, or the red catch between the batteries.',
  'The guide has no pictures of some screens, such as Tone Setup, Set Generator TC, Version Info and USB File Transfer. The working copy says so and draws nothing.',
  'Page 5 speaks of channels 9 and 10 where the 833 has 7 and 8. Those are extra channels of the +4 plugin.',
  'The meters in the copy move on example levels from the guide’s pictures. There is no real sound in them.',
  'The ring of light around the trim knobs can also show yellow, red, blue and purple. The guide explains only a few of these colours, so the model shows green for a signal and no light without one.',
  'The colours of the front lights are drawn as in the photos. The maker’s logo is left out.' ],
 build: k => SD833(k)
});
}
