/* BirdDog Mini. Facts: the maker's user guide of December 2018 (copy kept by B&H, printed page = PDF page) and the maker's specification page. */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), SPEC = { t: 'Specifications', n: 'BirdDog Mini tech specs', s: 'birddog.tv', u: 'https://birddog.tv/mini-overview/mini-techspecs/' }, FM = ['Formats', '1080p at 25 to 60, 1080i at 50 to 60, 720p at 50 to 60'];
Guide({
 title: 'BirdDog Mini', maker: 'BirdDog', example: 'decode, tally, reset, fixed ip',
 intro: 'Mini is a small converter for HD. It sends an HDMI picture over the network as NDI, or shows an NDI stream on HDMI. The large light on the front shows the tally.',
 manual: { url: MINI_DOC, name: 'BirdDog Mini User Guide (PDF)', date: 'December 2018', offset: 0, note: 'This is the maker’s guide. We did not find it on BirdDog’s own site, so the links open the copy at the shop B&H.' },
 sources: [{ n: 'BirdDog Mini tech specs: size, formats, power', url: SPEC.u }, { n: 'BirdDog Mini product page with photos', url: 'https://birddog.tv/mini-overview/' }],
 dist: 20, center: [0, 0, 0], floor: -1.13,
 views: { main: { n: 'Lights', az: -16, el: 24, d: 19 }, rear: { n: 'Connectors', az: 180, el: 20, d: 18 }, right: { n: 'Power side', az: 90, el: 14, d: 17 }, left: { n: 'Reset side', az: -90, el: 14, d: 17 }, top: { n: 'Top', az: 0, el: 88, d: 20 }, under: { n: 'Underside', az: 180, el: -72, d: 20 } },
 groups: [{ id: 'av', n: 'Picture and sound', zoom: 7 }, { id: 'net', n: 'Network, power and reset', zoom: 7 }, { id: 'case', n: 'Lights and case', zoom: 10 }],
 start: { n: 'Pick a part', what: 'Drag to turn the converter. Tap a part to read what it does. The practice page below also changes the lights on this model.' },
 controls: [
  { id: 'hdmiin', n: 'HDMI input', label: 'No label', g: 'av', what: 'For a camera or computer with HDMI.', spec: [['Connector', 'HDMI 1.4a'], FM], p: 4, ref: SPEC, go: 'web:cg', k: 'camera computer signaal ingang' },
  { id: 'hdmiout', n: 'HDMI output', label: 'No label', g: 'av', what: 'Passes on the input. In decode mode it shows the NDI stream.', spec: [['Connector', 'HDMI 1.4a']], p: [4, 8, 11], ref: SPEC, go: 'web:ta', k: 'loop out monitor screen beeldscherm uitgang' },
  { id: 'headset', n: 'Headset connector', label: 'No label', g: 'av', what: 'For a headset with a microphone.', spec: [['Connector', '3.5 mm'], ['Jobs', 'Input and output']], p: 4, ref: SPEC, k: 'headphones microphone comms koptelefoon' },
  { id: 'lan', n: 'Network', label: 'No label', g: 'net', what: 'Carries the NDI stream and the web page. The same cable gives power from a PoE switch.', spec: [['Connector', 'RJ45, 10/100/1000'], ['Power', 'PoE 802.3af or at'], ['Uses', 'About 7 W']], p: 4, ref: SPEC, go: 'web:cm', k: 'ethernet lan poe rj45 netwerk' },
  { id: 'dc', n: 'Power input', label: 'No label', g: 'net', what: 'For the included adapter, or for a D-Tap cable to a battery. That cable is an extra. On a very hot day this gives less heat than PoE.', spec: [['Voltage', '5 to 18 V DC'], ['Power', '7 W']], p: 4, ref: SPEC, k: 'adapter battery d-tap psu voeding accu' },
  { id: 'reset', n: 'Reset button', label: 'No label', g: 'net', what: 'A small button in a hole. Hold it for 6 seconds. The light flashes red and green, and then the name and the network settings are back to the first values.', p: 12, go: 'k:reset', k: 'factory reset forgot password lost ip pinhole fabrieksinstellingen', try: [['Hold it', 'reset']] },
  { id: 'power', n: 'Power light', label: 'No label', g: 'case', what: 'Green as soon as there is power. The manual calls it the power and fault light, but does not say how it shows a fault.', p: 5, k: 'led power fault green lampje', try: [['Switch it on', 'boot']] },
  { id: 'status', n: 'Status light', label: 'No label', g: 'case', what: 'Shows how far the start is.', pos: [['Off', 'The first 10 to 20 seconds'], ['Blue', 'Second part of the start'], ['White', 'Ready, visible on the network']], p: 5, k: 'led status boot blue white lampje', try: [['Switch it on', 'boot']] },
  { id: 'tally', n: 'Tally light', label: 'No label', g: 'case', what: 'Shows whether this picture is on air.', pos: [['Red', 'On air (program)'], ['Green', 'On preview']], p: 11, k: 'tally on air red green licht rood groen', try: [['On air', 'program'], ['Preview', 'preview']] },
  { id: 'serial', n: 'Serial number', label: 'SERIAL', g: 'case', what: 'You need the last five characters for the address of the web page.', p: 5, go: 'web:bn', k: 'serial number sticker web address serienummer' },
  { id: 'lid', n: 'Case', label: 'BirdDog', g: 'case', what: 'There is no fan. The whole case takes the heat away, so it feels warm.', p: 4, k: 'hot heat warm fanless' }
 ],
 tasks: [
  T('Open the web page', 'browser login password ip address webpagina', ['Connect the network cable and wait until the status light is white.', 'Type birddog-xxxxx.local in a browser, with the end of the serial number. Or type the IP address.', 'Without a DHCP server the address is 192.168.100.100.', 'Log in with the password birddog.'], { p: [5, 6], go: 'web:net', part: 'lan' }),
  T('Use a camera that is not recognised', 'no picture format frame rate not detected geen beeld', ['Open Video and set Configuration to MANUAL.', 'Choose the format, the frame rate and the colour space of the camera, and click APPLY.'], { p: 7, go: 'web:fo', part: 'hdmiin' }),
  T('Show an NDI stream on a screen', 'decode output monitor receive source bron', ['Open Config. and choose DECODE.', 'Click REBOOT DEVICE and wait.', 'Choose the source at Available Sources and click APPLY.'], { p: [8, 9], go: 'web:om', part: 'hdmiout' }),
  T('Send a picture over the network again', 'encode mode back terug', ['Open Config. and choose ENCODE.', 'Click REBOOT DEVICE before APPLY.'], { p: 9, go: 'web:om' }),
  T('Mute the sound', 'audio mute sound geluid uit no sound', ['Open Video and set Mute to ON.', 'OFF sends the sound again.'], { p: 8, go: 'web:mu' }),
  T('Show the tally in the picture on the output', 'tally border loop monitor camera operator rand', ['Open Video and set Tally to ON.', 'A red or green border appears on the output.'], { p: 11, go: 'web:ta', part: 'hdmiout' }),
  T('Give the converter a fixed IP address', 'static ip address dhcp vast adres', ['Open Network and choose STATIC.', 'Type the address, the mask and the gateway with care, and click APPLY.', 'With a wrong address you need a factory reset.'], { p: 10, go: 'web:ip' }),
  T('Change the network name', 'rename ndi source birddog name naam', ['Open Network and type the name at BirdDog Name. Use a to z, 0 to 9 and a dash.', 'Click APPLY.'], { p: 10, go: 'web:bn' }),
  T('Reset the converter', 'factory reset forgot password lost ip fabrieksinstellingen', ['Wait about 20 seconds after you give it power.', 'Hold the reset button for 6 seconds.', 'Wait until the light stops flashing.'], { p: 12, go: 'k:reset', part: 'reset' }),
  T('Update the firmware', 'upgrade software version bijwerken', ['Open System, choose the file at System update and click UPDATE.', 'When the page asks for a power cycle, take away all power for 5 seconds.'], { p: 12, go: 'web:uf' })
 ],
 menus: { title: 'Lights and web page', intro: 'Try what the lights show, and use a copy of the web page of the converter. The pages follow the pictures in the manual, with the values from those pictures.', frame: 'menu.html', tabs: [WEBUI.tab(MINIWEB)] },
 modelNote: 'Built to the maker’s width and depth of 105 by 113 mm. The height of 22 mm is measured in the maker’s photos; the specification page says 24 mm.',
 unsure: ['The manual does not say which short side has the power input and which one has the reset button. This model puts them as on the BirdDog Studio NDI.', 'The maker does not picture the underside, so it is plain gray.', 'A bird on the top is left out.'],
 gaps: ['The photos of the maker show the status light in red. The manual names only blue and white.', 'The text of the manual says that the sound can come from SDI. The Mini has no SDI.', 'The manual says that the reset button is on the top. Its drawings show it on a short side.', 'The specification page calls PoE 802.3af and at. The manual writes 802.11.'],
 build: k => MINIMODEL(k)
});
}
