/* Facts of the Lumens BC-200. Everything comes from the maker's user manual. p = printed page; the PDF page is one higher. Lens, sensor and power come from the maker's product page. */
{
const I = (n, go, p, w) => ({ n, go, p, w }), T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Lumens BC-200', maker: 'Lumens',
 intro: 'A small camera that looks at a whole meeting room and finds the people. It works together with a ceiling microphone and the Lumens AI-Box1, which steer the PTZ cameras. Turn the 3D model, tap a part to read what it does, or practise with the web page below.',
 example: 'microphone position',
 manual: { url: LUMURL, name: 'Lumens BC-200 User Manual, English, version 1.1 (PDF)', date: 'June 2026', offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page. The date is the date of the PDF file.' },
 sources: [{ n: 'Lumens, product page of the BC-200 (lens, sensor, power, colours)', url: 'https://www.mylumens.com/en/Products_detail/1156/BC-200' }],
 dist: 17, center: [0, 0, 0], floor: -1.43,
 views: { main: { n: 'Camera', az: 28, el: 16, d: 17 }, front: { n: 'Front', az: 0, el: 0, d: 16 }, side: { n: 'Side with SERVICE', az: 90, el: 0, d: 11 }, left: { n: 'Other side', az: -90, el: 0, d: 11 }, rear: { n: 'Rear', az: 180, el: 0, d: 16 }, top: { n: 'Top', az: 0, el: 85, d: 17 }, under: { n: 'Underside', az: 0, el: -86, d: 17 } },
 groups: [{ id: 'cam', n: 'Camera', zoom: 8 }, { id: 'side', n: 'Side and rear', zoom: 6 }, { id: 'under', n: 'Mounting', zoom: 6 }],
 controls: [
  { id: 'lens', n: 'Lens', label: 'No label', g: 'cam', what: 'A lens without zoom, with fixed focus. The camera sees people from 1.5 to 8 meters away.', spec: [['View', '54 degrees wide, 29 degrees high'], ['Focal length', '6 mm'], ['Aperture', 'F1.6'], ['Closest distance', '1.5 m'], ['Sensor', '1/2.8 inch CMOS, 2.16 million pixels']], p: [3, 4], k: 'distance range zoom focus objectief afstand' },
  { id: 'led', n: 'Status light', label: 'STATUS', g: 'cam', what: 'Shows what the camera does. You can switch it off on the web page.', pos: [['Off', 'No power'], ['Green', 'In use'], ['Orange', 'In standby, or an update is ready and the camera is about to restart'], ['Orange, blinking', 'Starting'], ['Red, blinking', 'Updating the firmware. Do not take away the power']], p: [3, 11], go: 'web:ls', k: 'led indicator color lampje blinking' },
  { id: 'body', n: 'Housing', label: 'No label', g: 'cam', what: 'The white case of the camera.', spec: [['Size', '144.39 wide, 38.2 high, 56.22 mm deep'], ['Weight', '0.25 kg'], ['Power use', '11 W']], p: 5, k: 'size weight gewicht afmeting maten' },
  { id: 'lan', n: 'Network port', label: 'ETHERNET', g: 'side', what: 'The only connection of the camera. The cable carries the picture, the control and the power.', spec: [['Power', 'PoE, IEEE 802.3af'], ['First address', '192.168.100.100']], warn: 'The camera has no other power input. The network switch must give PoE.', p: [3, 6, 14], go: 'web:dh', k: 'ip poe rj45 ethernet netwerk stroom power' },
  { id: 'service', n: 'SERVICE hole', label: 'SERVICE', g: 'side', what: 'A small round hole beside the name SERVICE. The manual draws it but does not explain it.', p: 5, k: 'reset button pin' },
  { id: 'vents', n: 'Air slots', label: 'No label', g: 'side', what: 'Slots in both ends let warm air out. Do not cover them.', p: [5, 15], k: 'ventilation cooling heat ventilatie warm' },
  { id: 'tripod', n: 'Screw hole', label: 'No label', g: 'under', what: 'For the mount from the box or a tripod head. Thread 1/4 inch, 20 UNC.', p: [2, 5], k: 'tripod statief screw schroef bracket beugel' },
  { id: 'locate', n: 'Second hole', label: 'No label', g: 'under', what: 'A hole 14 mm in front of the screw hole. The manual gives the distance but no use.', p: 5, k: 'pin locating' }
 ],
 tasks: [
  T('Open the web page', 'browser ip address login password first time setup webpagina inloggen wachtwoord', ['Connect the camera and the computer to the same network switch.', 'Give the computer an address in the same range, such as 192.168.100.101.', 'Type http://192.168.100.100 in a browser. Log in with admin and 9999.'], { p: [6, 7], part: 'lan', go: 'web:un' }),
  T('Change the password', 'password admin security wachtwoord wijzigen', ['Open Maintenance on the web page.', 'Fill in the old password once and the new one twice.', 'Press Apply.'], { p: 11, go: 'web:p1' }),
  T('Choose the place of the camera', 'install position wall height distance range several cameras plaatsen muur', ['Fix the camera to the wall with an approved bracket.', 'Keep people 1.5 to 8 meters from the camera. This also goes for a second BC-200.', 'Set it up with two people. Keep at most five people in the room while you test.'], { p: 4, part: 'lens' }),
  T('Mount the camera upright or upside down', 'mount bracket upside down wm14 inverted under camera omgekeerd ophangen beugel', ['Upright: put the camera on the mount from the box.', 'Upside down: hang it under the camera bracket VC-WM14.', 'For a turned picture, open System, Control on the web page and change Image Mirror - Flip.'], { p: [2, 5, 10], part: 'tripod', go: 'web:mf' }),
  T('Line up the ceiling microphone', 'microphone direction angle zero 0 degrees logo display microfoon uitlijnen richting', ['Turn the 0 degree side of the microphone to the main screen of the room.', 'Check it: the logo faces the screen. Or speak in front of the screen and look at the angle on the web page of the microphone.', 'With a Sennheiser microphone, use the second check.'], { p: 4 }),
  T('Set where the camera is seen from the microphone', 'microphone relative position forward backward left right yamaha sennheiser shure', ['Open Correction Setup on the web page.', 'Look up your microphone on page 13 of the manual and find the drawing that matches your room.', 'Choose that name under Microphone Relative Position and press Apply.'], { p: [8, 13], go: 'web:mp', note: 'The drawings differ for each microphone. For the Sennheiser TCC2, Left and Right are the other way round than for the other three.' }),
  T('Switch a zone on', 'zone setup angle area range enable gebied instellen', ['Open Correction Setup on the web page and press Zone Setup.', 'Fill in the angles and tick Enable.', 'Press Apply.'], { p: 8, go: 'web:ze0' }),
  T('See if the microphone and the AI-Box1 are connected', 'ai box connected ip address microphone verbonden status', ['Open Correction Setup on the web page.', 'Read the addresses under the picture. An empty place says N/A.'], { p: 8, go: 'web:mc' }),
  T('Watch the camera in a video player', 'rtsp stream vlc url address player meekijken', ['Open Stream on the web page and tick RTSP.', 'Open rtsp://, the address of the camera and :8557/h264 in the player.'], { p: 9, go: 'web:rt' }),
  T('Protect the stream with a password', 'rtsp authentication account password security beveiligen', ['Open Stream on the web page and tick Authentication.', 'Fill in Account and Password and press Apply.'], { p: 9, go: 'web:au' }),
  T('Set the frame rate', 'frame rate 25 30 fps pal flicker beelden per seconde', ['Open Stream on the web page.', 'Set Frame Rate to 30 or 25 and press Apply.'], { p: 9, go: 'web:fr' }),
  T('Set a fixed address', 'ip address dhcp static network vast adres', ['Open System, Network on the web page.', 'Switch DHCP off and fill in the address.', 'Press Apply.'], { p: 10, go: 'web:dh' }),
  T('Switch the light on the front off', 'led off status light disturbing lampje uitzetten', ['Open System, Control on the web page.', 'Set Led Status to Off and press Apply.'], { p: [10, 11], part: 'led', go: 'web:ls' }),
  T('Settings are gone after a power cut', 'settings lost not saved power cycle instellingen kwijt opslaan', ['Wait at least 30 seconds after a change before you take away the power.', 'The camera checks every 30 seconds if there is something to save.'], { p: 14 }),
  T('The camera does not start', 'no power dead light off poe start niet aan', ['Check that the network switch gives PoE, IEEE 802.3af.'], { p: 14, part: 'lan' }),
  T('Another program does not find the camera', 'onvif not found vms discovery niet gevonden', ['Open System, Control on the web page.', 'Use only English letters and numbers in Camera Name and Location, no spaces or special signs.'], { p: 14, go: 'web:nn' }),
  T('I forgot the password', 'password lost forgotten login wachtwoord vergeten', ['Ask your dealer or the technical support of Lumens. The manual gives no way to do it yourself.'], { p: 14 }),
  T('Update the firmware', 'software update upgrade safari versie bijwerken', ['Open Maintenance on the web page.', 'Choose the file and press Upgrade. It takes 2 to 3 minutes.', 'Can Safari not choose the file? Use Google Chrome or Mozilla Firefox.'], { p: [11, 14], go: 'web:fu', warn: 'Do not take away the power during the update.' }),
  T('Copy the settings to a file', 'backup export import configuration back-up kopie', ['Open Maintenance on the web page.', 'Press Export behind Configuration. Import loads the file again.'], { p: 11, go: 'web:cf' }),
  T('Reset the camera', 'factory reset default restore fabrieksinstellingen', ['Open Maintenance on the web page.', 'Tick Except the network Settings if you want to keep the address.', 'Press Reset behind Factory Reset.'], { p: 11, go: 'web:fa' })
 ],
 menus: { title: 'Web page', intro: 'A working copy of the web page of the camera, drawn after the pictures in the manual.', frame: 'menu.html', tabs: [WEBUI.tab(LUMWEB[0])] },
 modelNote: 'Built from the manual: the size drawings on page 5 and the drawings on page 3. The colours and the text on the case follow the photos on the maker’s product page.',
 unsure: ['The height of the lens and of the light on the front comes from the drawing on page 3, which has no sizes.', 'The lens elements are a simple stand-in.'],
 gaps: [
  'The model has no mount, a loose part in the box. The manual gives no sizes for it.',
  'The manual does not explain the hole SERVICE, the button with the pencil on the web page and the ranges of the reference point and the offset angle.',
  'Frame rate, rate control, language and microphone position are lists whose choices come from the text and from page 13, not from a picture of the open list.',
  'Page 11 of the manual allows Chinese signs in the camera name. Page 14 says that ONVIF programs then do not find the camera.',
  'Page 14 speaks of an on/off button, but the drawings show none.',
  'The live picture is not drawn.',
  'The maker’s name on the front is left out of the model.'
 ],
 build: k => BC200(k)
});
}
