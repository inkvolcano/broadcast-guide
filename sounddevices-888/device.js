/* Sound Devices 888. Facts: 888 User Guide v9.20, February 2023. p = page of the PDF. */
{
const C = SD8.cfg, IO = SD8.io({ P: { L: 7, R: 8, R2: 8, main: 9, B: 9, T: 10, S: 113, quick: 111 } });
Guide({
 title: 'Sound Devices 888', maker: 'Sound Devices', example: 'phantom, dante, timecode, sd card',
 intro: 'A portable mixer and recorder for sound on location. It has 8 microphone inputs, 16 channels and 20 tracks, and Dante for 16 channels of sound over a network cable. It records on an SSD inside and on two SD cards.',
 manual: { url: 'https://cdn.sounddevices.com/wp-content/uploads/2023/02/888-v9.20-User-Guide.pdf', name: '888 User Guide (PDF)', date: 'firmware 9.20, February 2023', offset: 0 },
 dist: 22, center: [0, 0, 0], floor: -1.32, views: SD8.views(22), groups: SD8.groups,
 start: { n: 'Pick a part', what: 'Drag to turn the recorder. Tap a part to read what it does. The screen shows the same as the working copy below.' },
 controls: [
  ...SD8.front({ K: 8, hi: 'Channels 9 to 16', selBus: '1 to 8, L and R', warn: 'Orange', P: { trim: 13, short: 92, trans: [5, 6], sel: [6], lcd: 11 }, starWhat: 'Two shortcut buttons. Hold * and flick a PFL switch for channels 9 to 16.' }),
  IO.xin(1, 1), IO.xin(2), IO.xin(3), IO.xin(4), IO.tin(5), IO.tin(6), IO.tin(7), IO.tin(8), IO.com('Com Rtn', 'Input for the sound of a com line, such as the voice of the director.'), IO.hp35('Tip left (X7), ring right (X8), sleeve ground', '(X7/X8)'), IO.headset(' Route HP-L and HP-R to X7/X8, and the headphone knob sets its volume.'),
  IO.ant(), IO.hp14(), IO.sd(1), IO.sd(2), IO.door(), IO.usbc(), IO.usba(), IO.dc('dc', 'DC power input', '10-18V DC In', 'right', 8), IO.xout('outl', 'L', 'AES 1,2'), IO.xout('outr', 'R', 'AES 3,4'),
  { id: 'rtna', n: 'Return input A', label: 'Rtn A', g: 'right', what: 'Stereo input for the sound that comes back from a camera.', spec: [['Connector', 'TA3, 3 pins'], ['Pins', '1 ground, 2 left, 3 right'], ['Highest level', '+18 dBu']], p: [8, 113], go: 'g:slate', k: 'camera return confidence line in' },
  { id: 'rtnb', n: 'Return input B', label: 'Rtn B', g: 'right', what: 'A second stereo input for sound that comes back.', spec: [['Connector', '3.5 mm'], ['Wiring', 'Tip left, ring right, sleeve ground'], ['Highest level', '+18 dBu']], p: [8, 9, 113], go: 'g:slate', k: 'aux camera return confidence line in' },
  IO.jk('x56', 'X5', 'X6'), IO.ta('x1', 'X1'), IO.ta('x2', 'X2'), IO.ta('x3', 'X3'), IO.ta('x4', 'X4'), IO.ltc(), IO.bat(1), IO.bat(2), IO.latch(),
  { id: 'dante', n: 'Dante and Ethernet port', label: 'Dante', g: 'rear', what: 'Network port behind a cover. It carries 16 channels of Dante sound in and 16 out at the same time, and it also connects the recorder to Frame.io.', spec: [['Connector', 'RJ45, 1 Gb/s'], ['Works with', 'Dante, and compatible with AES67']], use: 'Use the Dante Controller app on a computer to connect the channels. In the recorder you choose Dante as a channel source, and what goes to each Dante output.', p: [9, 31, 113], go: 'g:dante', k: 'network ethernet rj45 aes67 ip audio frame.io cloud netwerk' },
  IO.exp('For the A20-Nexus wireless receiver, the XL-AES input expander or the SL-2 wireless module. The port is below the cover in the top; the photo and the model show it without that cover.')
 ],
 tasks: [...SD8.jobs({ trans: [5, 6], sel: [6], trim: 13, ch: 13, chset: 25, src: 15, kb: 16, bus: 28, out: 30, tcs: 40, rec: 42, media2: 42, erase: 51, short2: 92, falset: 92, takes: 45, tedit: 48, auto: 35, usbt: 51, quick: 111 }),
  { n: 'Send sound over Dante', say: 'network audio, ethernet, ip, netwerk', steps: ['Connect the Ethernet port to the network.', 'Open Outputs in the main menu, then the Dante output, and choose its source.', 'Connect the channels in the Dante Controller app on a computer.'], c: ['dante'], go: 'g:dante', p: [9, 31] },
  { n: 'Upload recordings to Frame.io', say: 'cloud, camera to cloud, c2c, internet, uploaden', steps: ['Connect the Ethernet port to a router or an LTE hotspot.', 'Open Files in the main menu, then Frame.io. Wait for the IP address and the word Online.', 'Choose Connect, and type the 6 figures from the screen in the Frame.io app.', 'Choose the drive and the way of uploading.'], c: ['dante'], go: 'g:frame', p: [52, 53] }],
 menus: { title: 'The screen and the menus', intro: 'A working copy of the screens in the user guide, for firmware 9.20. Tap a line on the screen, or use the switches and knobs below it. The model above shows the same screen.', frame: 'menu.html', tabs: SD8.tabs({ fields: SD8.fields(C), dante: [{ n: 'Dante output routing', p: 31, what: C.scr.dante.say, go: 'g:dante' }], frame: 1 }) },
 modelNote: 'Built from the square-on photos of the front, both sides, the top and the rear in the user guide, pages 5 to 10, and the size on page 116.',
 unsure: ['The guide gives the width as 24.5 cm and as 10.0 inch, which is 25.4 cm. The photos fit 25.4 cm, so the model uses that.', 'No photo shows the underside. It is drawn as a plain plate with the outline of the top.', 'The depth of the battery bay and of the network port is an estimate; the photos show them from behind and from the top only.', 'How far the knobs, the screen frame and the open card door stand out is estimated from the photos.'],
 gaps: [
  'The guide does not name the small holes at the lower left of the front, or the red catch between the batteries.',
  'The power screen in this guide is that of the Scorpio, with two DC inputs. The copy uses the picture from the 833 guide, because the 888 also has one DC input.',
  'The picture of the Slate/Coms/Returns menu lists Com Rtn2 and Rtn C, which the 888 does not have. The copy follows the text on page 55 and 56.',
  'The picture of Copy Channel shows only 8 channels. The copy shows 16, in the way the Scorpio guide shows them.',
  'The guide has no pictures of some screens, such as Tone Setup, Set Generator TC, Version Info and USB File Transfer. The working copy says so and draws nothing.',
  'The meters in the copy move on example levels from the guide’s pictures. There is no real sound in them.',
  'The ring of light around the trim knobs can also show yellow, red, blue and purple. The guide explains only a few of these colours, so the model shows green for a signal and no light without one.',
  'The colours of the front lights are drawn as in the photos. The maker’s logo is left out.' ],
 build: k => SD888(k)
});
}
