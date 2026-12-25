/* Magewell Pro Convert IP to USB. Facts: Pro Convert IP to USB user manual (2025), PDF page = printed page, and the maker's specifications page. */
{
const M = 'https://www.magewell.com/files/documents/User_Manual/Pro_Convert_IP_to_USB_User_Manual_en_US.pdf', SP = 'https://www.magewell.com/tech-specs/pro-convert-ip-to-usb', ref = { t: 'Specifications', n: 'Pro Convert IP to USB', s: 'maker’s page', u: SP }, T = (n, say, steps, p, o) => ({ n, say, steps, p, ...o });
Guide({
 title: 'Magewell Pro Convert IP to USB', maker: 'Magewell', example: 'ndi in zoom, ptz, buffer, password',
 intro: 'A small box that takes an NDI or other network stream and gives it to a computer as a USB camera. Zoom, Teams or OBS then see it as a webcam.',
 manual: { url: M, name: 'Pro Convert IP to USB user manual (PDF)', date: 'copyright 2025', offset: 0, note: 'Page links open the maker’s own manual.' },
 sources: [{ n: 'Specifications on the maker’s site', url: SP }, { n: 'Photos on the maker’s product page', url: 'https://www.magewell.com/products/pro-convert-ip-to-usb' }],
 dist: 14, center: [0, 0, 0], floor: -.92,
 views: { main: { n: 'USB end', az: 28, el: 32, d: 15 }, front: { n: 'USB side', az: 0, el: 0, d: 9 }, back: { n: 'Network end', az: 208, el: 32, d: 15 }, rear: { n: 'Network side', az: 180, el: 0, d: 9 }, top: { n: 'Top', az: 0, el: 88, d: 15 } },
 groups: [{ id: 'con', n: 'Connections', zoom: 7 }],
 start: { n: 'Pick a part', what: 'Drag to turn the unit. Tap a port to read what it does. Below you can practise on a working copy of its web page.' },
 controls: [
  { id: 'usb', n: 'USB-C port', label: 'SS (SuperSpeed sign)', g: 'con', what: 'Connects to the computer. It gives the picture and sound, takes power, and opens the web page at 192.168.66.1.', use: 'A light beside the port glows blue when the unit has power. Connect no more than one unit to the same computer for the web page.', spec: [['Connector', 'USB 3.0 type C, 5 Gbps'], ['Power', '5 V, 1 A; about 3.8 W at most'], ['Picture on USB 3.0', 'Up to 1080p60, YUY2 or NV12'], ['Picture on USB 2.0', 'Up to 1080p30, MJPEG'], ['Sound', '2 channels, 16-bit, 48 kHz']], p: [3, 6, 7], ref, go: 'gen/usbname', k: 'webcam computer laptop uvc power stroom light led blue blauw' },
  { id: 'net', n: 'Network port', label: 'ETH', g: 'con', what: 'Takes the stream from the network. The web page uses it too.', spec: [['Connector', 'RJ45'], ['Speed', '10, 100 or 1000 Mbps; the maker asks for a gigabit network']], p: [4, 6], ref, go: 'net/man', k: 'ethernet lan rj45 netwerk' }
 ],
 tasks: [
  T('Open the web page', 'web ui, log in, settings, ip address, inloggen', ['Connect the unit to the computer with the USB cable.', 'Open 192.168.66.1 in the browser. In Windows you can also double click the unit under Network, Other Devices.', 'Sign in. From the factory the user name and the password are both Admin.'], [7, 8, 9], { c: ['usb'], go: 'dash/info' }),
  T('Use an NDI source as a webcam', 'zoom, teams, obs, camera', ['On the web page, open Sources, click + Add Source and choose NDI.', 'Click Search and choose the source, or type its name. Click Apply.', 'Switch it on in the list.', 'In your program, choose the unit as the camera.'], [3, 17, 18], { go: 'form/k0' }),
  T('Show an SRT stream', 'srt caller listener', ['Open Sources, click + Add Source and choose MPEG-TS over SRT.', 'Choose Caller or Listener and fill in the address and port.', 'If the sender uses a password, switch Encrypted on and fill it in.', 'Click Apply and switch it on in the list.'], [17, 25], { go: 'form/k6' }),
  T('Switch to another stream', 'change source, wisselen', ['Open Sources.', 'Switch the other stream on.'], 17, { go: 'source/list' }),
  T('Show the picture as content in Zoom Rooms', 'share, presentation, zoom rooms, delen', ['Open System, General and go to USB DEVICE.', 'Choose Content Mode and click Apply.', 'Restart the unit.'], 28, { go: 'gen/usbm' }),
  T('Steer a camera', 'ptz, visca, pan tilt zoom, camera besturen', ['Check in the manual of the camera that it knows VISCA over UDP, and which port it uses.', 'Open the stream under Sources and switch PTZ on.', 'Fill in the address and port of the camera and click Apply.', 'Keep the USB device in Normal Mode.'], [17, 20, 21], { go: 'form/ptz' }),
  T('Find NDI sources in another part of the network', 'discovery server, subnet, vlan', ['Open Options and go to NDI.', 'Switch Discovery server on and fill in its address.', 'Click Apply.'], 15, { go: 'opts/ds' }),
  T('Fix black bars or a stretched picture', 'aspect ratio, letterbox, zwarte balken', ['Open Options and go to DISPLAY.', 'Choose Windowbox, Crop or Stretch under Aspect ratio mode.', 'Click Apply.'], 14, { go: 'opts/asp' }),
  T('Change the sound level', 'volume, gain, mute, harder, zachter, dempen', ['Open Options and go to GAIN.', 'Move the slider, or choose a value under Quick gain set.'], [15], { go: 'opts/gain' }),
  T('Show your own picture when nothing plays', 'no signal image, logo, geen signaal', ['Make a PNG of up to 1920x1080 and 1 MB.', 'Open Options, go to NO SIGNAL IMAGE and click Upload.'], 16, { go: 'opts/nsi' }),
  T('Fix a picture that stutters', 'jitter, lag, dropouts, hapert, buffer', ['Look at Jitter on the Dashboard.', 'Open the stream under Sources and make Buffer duration longer than that.', 'On a slow network, switch Low bandwidth on for an NDI source.'], [12, 18, 19], { go: 'form/buf' }),
  T('Get back in without the password', 'forgot password, factory reset, wachtwoord vergeten', ['Connect the unit to your computer by USB.', 'Open 192.168.66.1.', 'Click Reset all settings at the top right of the sign-in page. All your settings are lost.', 'Sign in with Admin and Admin.'], [45, 50, 51], { c: ['usb'] })
 ],
 menus: { title: 'The web page', intro: 'A working copy of the unit’s web page, drawn from the pictures in the manual. Nothing you do here changes a real unit.', frame: 'menu.html', tabs: MWtabs(DX_UI) },
 modelNote: 'Built to the size on the maker’s specifications page. The places of the parts were measured in the drawing on page 6 of the manual.',
 unsure: ['The underside is not pictured, so it is plain.'],
 gaps: ['There are three small holes beside the USB port. The manual says that the power light is beside the port, but not which hole it is, and it does not name the other two.', 'The manual says a remote camera can be steered from the web page, but does not picture the buttons for that.', 'The manual does not picture an imported certificate. The buttons in the copy follow the text.', 'The pictures show 60 ms for HTTP(S); the text gives 300 ms, with 240 as the lowest. The copy follows the text.', 'For the transport mode the text calls both Auto and UDP (Multicast) the factory value, and a picture shows UDP (Unicast). The copy starts with Auto.', 'Serial numbers, addresses, versions and readings in the manual’s pictures are left out. A dash means your unit fills it in.'],
 build: k => IpToUsb(k)
});
}
