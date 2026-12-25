/* Lumens OIP-N40E. Facts: the maker's user manual 1.11. p = printed page, PDF page = p + 1. Sizes and power: product page. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x }), CAB = 'Use a USB 3.1 Gen 2 cable (10 Gbps).';
Guide({
 title: 'Lumens OIP-N40E', maker: 'Lumens', example: 'NDI, tally, webcam, IP address',
 intro: 'A small box that puts an HDMI camera or a computer screen on the network, as NDI HX, RTSP or RTMP. It also turns a network camera into a webcam for a computer. The two clear corners light up when the camera is live. Turn the 3D model, tap a part to read what it does, or practise with the copies of its menu and web page.',
 manual: { url: OIPURL.n40, name: 'Lumens OIP-N40E User Manual, English, version 1.11 (PDF)', offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the OIP-N40E (photos, size and power)', url: 'https://www.mylumens.com/en/Products_detail/1115/OIP-N40E' }],
 dist: 14, center: [0, 0, 0], floor: -.76,
 views: { main: { n: 'Front and top', az: -24, el: 32, d: 13 }, front: { n: 'Front', az: 0, el: 4, d: 11 }, rear: { n: 'Rear', az: 180, el: 4, d: 11 }, side: { n: 'Side', az: 74, el: 10, d: 11 }, top: { n: 'Top', az: 0, el: 89, d: 13 } },
 groups: [{ id: 'front', n: 'Front', zoom: 6 }, { id: 'rear', n: 'Rear', zoom: 6 }, { id: 'case', n: 'Case', zoom: 8 }],
 controls: [
  { id: 'tally', n: 'Tally light', label: 'No label', g: 'front', what: 'Two clear corners, front left and rear right. They show if the camera on this box is in use.', pos: [['Red and green, flickering', 'Starting'], ['Off', 'In use, not on preview or live'], ['Green', 'On preview'], ['Red', 'Live']], p: [3, 4], try: [['Live', 'l:pgm'], ['Preview', 'l:pvw'], ['Off', 'l:use']], go: 'l:pgm', k: 'on air lamp corner hoek' },
  { id: 'usbc', n: 'USB-C port', label: 'TYPE-C', g: 'front', what: 'Takes the screen of a computer, or gives the computer a network camera as webcam. It can also power the box.', note: CAB, spec: [['Picture in', 'Needs a computer with DP over USB-C'], ['Power use on USB', '5 W']], p: [3, 6, 7], go: 'web:v1', k: 'dp displayport webcam laptop power stroom' },
  { id: 'reset', n: 'Reset hole', label: 'Round arrow', g: 'front', what: 'A small hole with a reset sign. The drawings show it, but the manual does not explain it.', p: [3, 5], k: 'factory reset pin' },
  { id: 'power', n: 'Power light', label: 'POWER', g: 'front', what: 'Red when the box has power.', p: 4, try: [['In use', 'l:use'], ['Starting', 'l:start']], k: 'led' },
  { id: 'status', n: 'Status light', label: 'STATUS', g: 'front', what: 'Green when the box is ready. Off while it starts.', p: 4, try: [['In use', 'l:use'], ['Starting', 'l:start']], k: 'led standby' },
  { id: 'menu', n: 'Menu dial', label: 'MENU', g: 'front', what: 'Opens the menu on the HDMI OUT screen. Turn it to move or change a value. Press it to choose.', p: 5, try: [['Turn left', 'left'], ['Press', 'press'], ['Turn right', 'right']], go: 'k:press', k: 'rocker switch osd wheel' },
  { id: 'hin', n: 'HDMI input', label: 'HDMI IN', g: 'rear', what: 'For the camera or computer that you want on the network.', spec: [['Picture', '1080p or 720p, up to 1080p60']], p: [3, 6, 25], go: 'web:so', k: 'video camera' },
  { id: 'hout', n: 'HDMI output', label: 'HDMI OUT', g: 'rear', what: 'Shows the input picture and the menu on a screen.', p: [3, 5, 6], go: 'k:press', k: 'loop pass-through monitor' },
  { id: 'ain', n: 'Audio input', label: 'AUDIO IN', g: 'rear', what: '3.5 mm. For a microphone or a line signal. You choose which on the web page.', p: [3, 15], go: 'web:a1', k: 'mic line sound geluid' },
  { id: 'aout', n: 'Audio output', label: 'AUDIO OUT', g: 'rear', what: '3.5 mm. For headphones or speakers.', p: [3, 15], go: 'web:a3', k: 'speaker headphones sound geluid' },
  { id: 'lan', n: 'Network port', label: 'ETHERNET', g: 'rear', what: 'For the stream and the web page. A switch with PoE powers the box through this cable.', spec: [['Speed', '1 Gbps'], ['Power', 'PoE, IEEE 802.3af, 6 W']], p: [3, 10], go: 'web:dh', k: 'ethernet rj45 poe power stroom' },
  { id: 'mount', n: 'Screw holes on the sides', label: 'No label', g: 'case', what: 'The small holes are for the two metal plates in the box, with M3 screws. The holes in the middle are for a tripod with a 1/4"-20 screw.', p: 3, k: 'mounting bracket tripod statief montage' }
 ],
 tasks: [
  T('Put an HDMI camera on the network', 'stream encode ndi rtsp hdmi to ip streamen', ['Connect the camera to HDMI IN and the box to your network.', 'Open the web page, then Stream. Set Source to HDMI.', 'Choose NDI, RTSP or RTMP at Stream Type and press Apply.'], { p: [6, 11, 12], part: 'hin', go: 'web:ty' }),
  T('Send a computer screen to the network', 'usb-c dp laptop screen stream', ['Connect the computer to TYPE-C. It must be able to send DP over USB-C. ' + CAB, 'Open the web page, then Stream. Set Source to DP.', 'Choose the Stream Type.'], { p: 7, part: 'usbc', go: 'web:so' }),
  T('Use a network camera as a webcam', 'zoom teams uvc usb ip camera computer', ['Connect the computer to TYPE-C. ' + CAB, 'Open the web page, then Output. Switch Virtual USB Output on.', 'Open Source, search for the camera, select it and press Play.'], { p: [6, 14], part: 'usbc', go: 'web:v1' }),
  T('Use a USB camera in another room', 'usb extender oip-n60d webcam extension', ['Plug the USB camera into an OIP-N60D and the computer into the OIP-N40E.', 'On the web page of the OIP-N60D, open Output and switch USB Extender and Virtual USB Output on.', 'On the web page of the OIP-N40E, open Output and connect the OIP-N60D in Extender Source List.'], { p: [7, 8], part: 'usbc', go: 'web:x1', note: 'Set Source to DP to also show the computer screen on the screen of the OIP-N60D.' }),
  T('Find the IP address', 'network address ip opzoeken', ['Connect a screen to HDMI OUT.', 'Press the MENU dial and turn it to Status.'], { p: 5, part: 'menu', go: 'm:Status' }),
  T('Open the web page', 'login password browser wachtwoord admin', ['Type the IP address in a browser.', 'Log in with admin and 9999.', 'With a direct cable to the computer the address is 192.168.100.100. Give the computer an address in the same range.'], { p: [5, 10], part: 'lan', go: 'web:he' }),
  T('Set a fixed IP address', 'static ip dhcp off network vast', ['Press the MENU dial and open Network.', 'Set IP Mode to Static, then change the address. On the web page, switch DHCP off on the page Network.'], { p: [9, 20], part: 'menu', go: 'm:Network:IP Mode' }),
  T('Change the stream type', 'ndi rtsp rtmp encode', ['Press the MENU dial and open Encode.', 'Choose Stream Type.'], { p: 9, part: 'menu', go: 'm:Encode:Stream Type' }),
  T('Stream to a live service', 'youtube facebook rtmp key', ['Open the web page, then Stream. Set Stream Type to RTMP/RTMPS.', 'Fill in RTMP URL and Stream Key and press Apply.'], { p: 13, go: 'web:t1' }),
  T('Change the picture quality of the stream', 'bit rate codec resolution frame rate', ['Open the web page, then Stream.', 'Set Resolution and Frame Rate.', 'For RTSP and RTMP, also set Bit Rate and Rate Control.'], { p: [12, 13], go: 'web:re' }),
  T('Let more than 4 people watch', 'multicast viewers', ['Open the web page, then Stream.', 'Tick Multicast.'], { p: [12, 13], go: 'web:r5' }),
  T('Send sound with the stream', 'audio source microphone embed geluid', ['Open the web page, then Audio and Stream Audio.', 'Switch Stream Audio on and choose the Audio Source.'], { p: 16, part: 'ain', go: 'web:b2' }),
  T('Connect a microphone', 'mic line level audio in', ['Plug it into AUDIO IN.', 'Open the web page, then Audio. Set Audio In to Mic In.'], { p: 15, part: 'ain', go: 'web:a1' }),
  T('Talk back between two boxes', 'intercom two way audio', ['Connect the OIP-N40E and an OIP-N60D with the Lumens Routing Switcher software.', 'Open the web page, then Audio and Talk Back Audio. Switch it on.'], { p: 18, go: 'web:c1' }),
  T('Show the time or a text in the picture', 'overlay clock osd', ['Open the web page, then Output.', 'Choose what you want at Top Left or Top Right.'], { p: 19, go: 'web:y1' }),
  T('Find this box in a rack', 'hello blink locate identify', ['Open the web page, then Dashboard.', 'Switch HELLO on. The light blinks for one minute.'], { p: 11, go: 'web:he' }),
  T('Show your own picture without a signal', 'custom image logo background no signal', ['Open the web page, then Settings.', 'Choose a JPEG or BMP file, press Upload and then Apply.'], { p: 22, go: 'web:q3' }),
  T('Change the password', 'user account admin wachtwoord', ['Open the web page, then User.', 'Tick the user and press Edit. Use 4 to 32 letters and numbers.'], { p: 21, go: 'web:u1' }),
  T('Update the firmware', 'software upgrade', ['Open the web page, then Update.', 'Choose the file and press Upgrade. It takes 2 to 3 minutes.'], { p: 23, go: 'web:m3', warn: 'Do not switch the box off during the update.' }),
  T('Reset to factory settings', 'default erase fabrieksinstellingen', ['Open the web page, then Update.', 'Tick Except the network settings to keep the address.', 'Press Reset.'], { p: [21, 23], go: 'web:m4', note: 'This also removes all users.' }),
  T('Restart by itself', 'schedule reboot daily', ['Open the web page, then Reboot.', 'Choose a daily time or a number of hours.'], { p: [23, 24], go: 'web:rs' }),
  T('No picture', 'no signal black screen source geen beeld', ['Check the cables.', 'Set the camera or computer to 1080p or 720p.', 'Use a USB-C cable of 10 Gbps or faster.'], { p: 25, part: 'hin' }),
  T('The OIP-N60D is not in the list', 'usb extender not found multicast', ['Switch USB Extender on at the OIP-N60D.', 'Check that the network switch does not block multicast.'], { p: 25, go: 'web:x1' }),
  T('Set up the network switch', 'igmp snooping qos eee', ['Use a managed switch with 1 Gbps on every port.', 'Switch IGMP Snooping on.', 'Use QoS with 4 queues and strict priority if 100 Mbps and 1 Gbps devices share the network.', 'Switch EEE and other power saving off.'], { p: 25, part: 'lan' }),
  T('Mount the box', 'install plate tripod desk montage', ['Screw the two metal plates to the sides with the M3 screws, then screw them to a desk or wall.', 'Or put the box on a tripod with a 1/4"-20 screw.'], { p: 3, part: 'mount' })
 ],
 menus: { title: 'Practice menu and web page', intro: 'A working copy of the menu on the screen and of the web page.', frame: 'menu.html', tabs: [{ n: 'Menu on the screen', p: 9, items: OSD.menu.flatMap(m => m.rows ? m.rows.map(r => ({ n: m.n + ': ' + r.n, go: `m:${m.n}:${r.n}`, p: 9 })) : [{ n: m.n, go: 'm:' + m.n, p: 5 }]) }, WEBUI.tab(LUMWEB[0])] },
 modelNote: 'Built from the photos and the size on the maker’s product page, 125 x 25 x 89 mm, and checked with the drawings on pages 3 and 5 of the manual.',
 unsure: ['The page Settings of the web page is in the text, but the menu of the web page shows it only in some pictures.', 'The drawing on page 3 has a small circle at the bottom of the front. The photos do not show it, so it is left out.', 'The manual calls the second light Standby in the table. The box says STATUS.'],
 gaps: ['The manual does not explain the reset hole.', 'The web page has a page Control. The manual does not describe it.', 'The underside is not in any picture, so it is plain on the model.', 'The metal plates are in the box, but not on the model.', 'The maker’s name on the lid is left out of the model. NDI HX3 is written in plain letters.'],
 build: k => LumensOIP(k, 'e', [['1080P', 16.8, -31.6, 3.4, 13.4], ['NDI', 31.5, -31.6, 5.2, 0], ['HX3', 45.5, -31.6, 5.2, 0]])
});
}
