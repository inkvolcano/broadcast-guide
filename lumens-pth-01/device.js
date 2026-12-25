/* Lumens PTH-01. Facts: the maker's user manual 1.0. p = printed page, PDF page = p + 1. */
{
const T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Lumens PTH-01', maker: 'Lumens', example: 'turn a camera, preset, tilt',
 intro: 'A motor head that turns a camera left and right, up to 270 degrees. You tilt the camera by hand. It works over the network or RS-232, for example with a control panel. Turn the 3D model, tap a part to read what it does, or practise with the web page below.',
 manual: { url: LUMURL, name: 'Lumens PTH-01 User Manual, English, version 1.0 (PDF)', date: 'February 2026', offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the PTH-01 (angles, load, power, photos)', url: 'https://www.mylumens.com/en/Products_detail/1152/PTH-01' }],
 dist: 18, center: [0, 0, 0], floor: -2.32, models: [{ id: 'black', n: 'Black' }, { id: 'white', n: 'White' }],
 views: { main: { n: 'Front and side', az: 32, el: 16, d: 18 }, front: { n: 'Front', az: 0, el: 2, d: 15 }, side: { n: 'Side', az: 90, el: 4, d: 17 }, rear: { n: 'Connections', az: 180, el: -4, d: 15 }, plate: { n: 'From above', az: 205, el: 48, d: 19 }, under: { n: 'Underside', az: 0, el: -86, d: 18 } },
 groups: [{ id: 'head', n: 'Head', zoom: 8 }, { id: 'rear', n: 'Connections', zoom: 7 }, { id: 'mount', n: 'Mounting', zoom: 9 }],
 controls: [
  { id: 'led', n: 'Status light', label: 'STATUS', g: 'head', what: 'Shows what the head does. You can switch it off on the web page.', pos: [['Off', 'No power'], ['Orange', 'Starting'], ['Green', 'Ready'], ['Green, blinking', 'Turning'], ['Red', 'Updating the firmware']], p: [3, 10], go: 'web:ls', k: 'led indicator lampje' },
  { id: 'pinhole', n: 'Small hole', label: 'No label', g: 'head', what: 'A small hole under the status light. The manual draws it but does not explain it.', p: 4, k: 'reset pin' },
  { id: 'body', n: 'Body', label: 'No label', g: 'head', what: 'Holds the motor and the connections. It stays still while the bracket on top turns.', spec: [['Size of the head', '223.21 long, 153.8 wide, 83.3 mm high'], ['Weight', '1.8 kg'], ['Turns', '270 degrees'], ['Power use', '7 W']], p: 4, k: 'size weight pan range maat gewicht motor' },
  { id: 'phoenix', n: 'RS-232 screw connector', label: 'T R G, RS-232 IN', g: 'rear', what: 'For a control panel with loose wires: send, receive and ground. Choose Phoenix on the web page to use it.', p: [3, 10], go: 'web:ct', k: 'phoenix terminal serial visca wires' },
  { id: 'mdin', n: 'RS-232 round connector', label: 'RS-232 IN', g: 'rear', what: 'For a control panel with an 8-pin mini DIN plug. This one works from the factory.', spec: [['Pin 1', 'DTR IN'], ['Pin 2', 'DSR IN'], ['Pin 3', 'TXD IN'], ['Pin 4, 6', 'GND'], ['Pin 5', 'RXD IN']], p: [3, 5, 10], go: 'web:ct', k: 'mini din serial visca pinout' },
  { id: 'lan', n: 'Network port', label: 'ETHERNET', g: 'rear', what: 'For control over the network. The cable can also power the head.', spec: [['Power', 'PoE, IEEE 802.3af'], ['Address without DHCP', '192.168.100.100']], p: [3, 5, 6], go: 'web:dh', k: 'ip poe rj45 netwerk' },
  { id: 'dc', n: 'Power input', label: 'DC IN 12V', g: 'rear', what: 'For the 12 V power adapter in the box. You do not need it with PoE.', p: 3, k: 'power stroom adapter' },
  { id: 'slot', n: 'Safety slot', label: 'SAFETY SLOT', g: 'rear', what: 'To secure the head against theft or a fall. The manual says it takes a Kensington lock. The product page calls it an M4 screw hole.', p: 3, k: 'kensington lock safety wire slot' },
  { id: 'plate', n: 'Camera plate', label: 'No label', g: 'mount', what: 'The camera goes on this plate. It turns with the bracket. The manual does not show how to fix the camera.', spec: [['Heaviest camera', '4 kg']], p: 4, k: 'camera mount load weight montageplaat' },
  { id: 'flange', n: 'Bent edge with slots', label: 'No label', g: 'mount', what: 'The rear edge of the plate, with four slots. The box holds four cable ties. The manual does not say that they belong here.', p: [2, 4], k: 'cable tie kabel' },
  { id: 'tiltscrew', n: 'Tilt screws', label: 'No label', g: 'mount', what: 'The plate tilts around these two screws, one on each side. You tilt by hand, 15 degrees up or down.', p: 4, k: 'tilt angle kantelen schuin' },
  { id: 'tiltrod', n: 'Rod between the plates', label: 'No label', g: 'mount', what: 'A silver rod with a black part around it, between the bracket and the plate. The manual draws it but does not explain it.', p: 4, k: 'tilt adjust' },
  { id: 'tripod', n: 'Screw hole', label: 'No label', g: 'mount', what: 'For a tripod or mount. Thread 1/4 inch, 20 UNC.', p: 4, k: 'tripod statief schroef' },
  { id: 'locate', n: 'Second hole', label: 'No label', g: 'mount', what: 'A hole 14 mm behind the screw hole. The product page tells of a positioning pin.', p: 4, k: 'pin locating' },
  { id: 'vesa', n: 'Four small screw holes', label: 'No label', g: 'mount', what: 'For a mount with a VESA pattern of 75 by 75 mm. Thread M3, 5 mm deep.', p: 4, k: 'vesa m3 75' }
 ],
 tasks: [
  T('Turn the camera left or right', 'pan rotate move draaien', ['Open Pan Control on the web page.', 'Press an arrow, or hold it to keep turning.'], { p: 8, part: 'body', go: 'web:pb' }),
  T('Turn the camera with a control panel', 'keyboard controller vs-kb21 joystick bedieningspaneel', ['Connect the panel to the same network.', 'Search for the head on the panel and add it.'], { p: 6, part: 'lan', note: 'The manual names the Lumens VS-KB21 as an example.' }),
  T('Tilt the camera', 'tilt up down angle kantelen', ['Tilt the plate by hand. The motor only turns left and right.'], { p: 4, part: 'tiltscrew', note: 'The product page gives 15 degrees up and down. The manual does not show the steps.' }),
  T('Save a position', 'preset store save opslaan', ['Turn the head to the position.', 'Type a number at Preset on the web page and press STORE.'], { p: 8, go: 'web:st' }),
  T('Go to a saved position', 'preset recall call terughalen', ['Type the number at Preset on the web page.', 'Press the button with the round arrow.'], { p: 8, go: 'web:st' }),
  T('See the picture while you set positions', 'live view camera web page monitor beeld', ['Open the web page of the camera next to the one of the head. The head itself shows no picture.'], { p: 6 }),
  T('Change the turning speed', 'speed slow fast snelheid', ['Set Pan Speed on the web page for the arrows.', 'Set Preset Speed for presets.'], { p: 8, go: 'web:sp' }),
  T('Left and right are swapped', 'reverse direction wrong ceiling omgekeerd', ['Set Pan Reverse to On on the web page.'], { p: 8, go: 'web:rv' }),
  T('Open the web page', 'browser ip login password admin inloggen', ['Connect the head and the computer to the same network.', 'Type the address of the head in a browser, 192.168.100.100 without DHCP.', 'Log in with admin and 9999.'], { p: [7, 8], part: 'lan', go: 'web:lu' }),
  T('Find the IP address', 'ip address search onvif device manager adres zoeken', ['Start the program ONVIF Device Manager on a computer in the same network.', 'Look for PTH-01 in the list.'], { p: 5, part: 'lan' }),
  T('Give the head a fixed IP address', 'static ip dhcp network vast', ['Open Network on the web page and switch DHCP off.', 'Fill in the address and press Apply.'], { p: 9, go: 'web:dh' }),
  T('Connect the power', 'power poe 12v adapter stroom', ['Connect a network cable from a switch with PoE, or the 12 V adapter.', 'Wait until the light is green.'], { p: [3, 5], part: 'dc' }),
  T('The head has no power', 'no power light off poe geen stroom', ['Check the power adapter.', 'With a network cable: check that the switch gives PoE, IEEE 802.3af.'], { p: 12, part: 'led' }),
  T('Control over RS-232 does not work', 'serial visca baud rate not working', ['Check the wires.', 'Set the baud rate on the web page to the same value as on the control panel.', 'Check RS232 Connector Type. Only the connector that you choose there works.'], { p: [5, 10, 12], part: 'mdin', go: 'web:br' }),
  T('Change the password', 'password security wachtwoord', ['Open User on the web page.', 'Fill in the old password once and the new one twice, and press Apply.'], { p: 10, go: 'web:u1' }),
  T('Switch off the status light', 'led off light distracting lampje uit', ['Open Control on the web page and set Led Status to Disable.'], { p: 10, part: 'led', go: 'web:ls' }),
  T('Mount the head', 'tripod vesa mount ceiling install ophangen', ['Use the 1/4 inch screw hole in the bottom, or the four M3 holes, 75 mm apart.', 'The camera must not weigh more than 4 kg.'], { p: 4, part: 'tripod', note: 'The load is on the product page.' }),
  T('Update the firmware', 'software update upgrade bijwerken', ['Open Maintenance on the web page, choose the file and press Upgrade.'], { p: 11, go: 'web:fu', warn: 'Do not use the head or take away its power during the update.' }),
  T('Reset the head', 'factory default restore reboot fabrieksinstellingen', ['Open Maintenance on the web page and press Reset. Reboot only restarts it.'], { p: 11, go: 'web:fr' }),
  T('Copy the settings', 'backup export import configuration kopie', ['Open Maintenance on the web page.', 'Press Export. Import puts the settings back.'], { p: 11, go: 'web:cf' })
 ],
 menus: { title: 'Web page', intro: 'A working copy of the web page of the head, drawn after the pictures in the manual. The arrows and presets also turn the 3D model.', frame: 'menu.html', tabs: [WEBUI.tab(LUMWEB[0])] },
 modelNote: 'Built from the manual: the size drawings on page 4. The colours, the rear and the parts between the plates follow the photos on the maker’s product page.',
 unsure: ['The rod between the plates and the screws next to it are drawn after the front drawing and the photos. How deep they sit is a guess.', 'No source shows the top of the plate, only its outline.'],
 gaps: [
  'The manual does not show how you fix a camera on the plate or how you lock the tilt.',
  'The manual does not explain the small hole on the front, the button with the house on the web page or the lists Pan Speed and Preset Speed.',
  'The table for RS-232 gives pins 1 to 6. The drawing shows 8 pins.',
  'In this copy each press on an arrow turns 30 degrees, so you can see it.',
  'The maker’s name on the front is left out of the model.'
 ],
 build: (k, m) => LumensPTH01(k, m)
});
}
