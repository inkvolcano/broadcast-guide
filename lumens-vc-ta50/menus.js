/* On-screen menu of the VC-TA50, from the table on pages 15 to 18 of the user manual. d = factory setting, bold in the manual. No o: the manual gives only a range or does not explain the letter in it, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, PAGE = { 17: 'PTZ Assist,SMART AF,Preset AF', 18: 'Control Device,Protocol,Pelco D Address,Factory Reset' }, page = n => +Object.keys(PAGE).find(k => PAGE[k].split(',').includes(n)) || 0, M6 = num(1, 6).map(i => 'Mode ' + i);
const R = (n, d, o, w, x) => ({ n, d, ...(o ? { o } : {}), w, ...(page(n) ? { p: page(n) } : {}), ...x }), md = (a, ...b) => ({ need: [a, b] }), IM = md('Image Mode', 'Self-defined'), LIM = md('Pan/Tilt Limit', 'On'), IPX = md('DHCP', 'Off'), RG = r => ({ x: `Range: ${r}.` }), AB = (r, c) => ({ x: `Range: ${r}. The factory setting is ${c}; the manual does not explain the letter.` });
window.LUM = { url: 'https://www.mylumens.com/Download/VC-TA50-User%20Manual-English_2024_0520.pdf', off: 1, p: { remote: 14, menu: 15, ir: 35, led: 4, limit: 16 }, webp: 21, rv: 'r31', trk: 1, trig: 'Corrects the framing by hand, when the picture does not fit the number of people.', pan: [-170, 170], tilt: [-30, 90],
 sb: 'The light POWER is orange and the light STANDBY is off.', menu: {
 'Exposure': { p: 15, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', { ...md('Exposure Comp.', 'On'), ...AB('-6 to C to 5', 'C') }),
  R('Shutter Pri', '', 0, 'Shutter time that you choose. The camera sets the rest.', { ...md('Mode', 'Shutter Pri'), ...RG('1/10000 to 1/1') }),
  R('Iris Pri', 'F1.6', 0, 'Opening of the lens that you choose. The camera sets the rest.', { ...md('Mode', 'Iris Pri'), ...RG('F1.6 to F6.3') }),
  R('Manual Gain', '0', 0, 'Electronic amplification. More gain gives a lighter picture.', { ...md('Mode', 'Manual'), ...RG('0 to 45 dB') }),
  R('Manual Speed', '', 0, 'Shutter time in Manual.', { ...md('Mode', 'Manual'), ...RG('1/10000 to 1/1') }),
  R('Manual Iris', 'F1.6', 0, 'Opening of the lens in Manual.', { ...md('Mode', 'Manual'), ...RG('F1.6 to F6.3') }),
  R('Gain Limit', 'C', 0, 'The most gain that the camera may use by itself.', AB('9 to C to 45 dB', 'C')),
  R('Iris Limit', 'C', 0, 'The limit of the iris.', AB('F1.6 to C to F6.3', 'C')),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4'], 'For a picture with very bright and very dark parts.')] },
 'White Balance': { p: 15, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K', 'WideAuto'], 'Matches the colours to the light. Auto works from 4000K to 7000K, One Push WB and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', { ...md('Mode', 'Manual'), ...AB('0 to C to 128', 'C') }), R('Manual Blue', 'C', 0, 'More or less blue.', { ...md('Mode', 'Manual'), ...AB('0 to C to 128', 'C') })] },
 'Tracking': { p: 16, rows: [R('Type', 'Auto Tracking', ['Auto Tracking', 'Auto Framing'], 'What the camera does by itself. Auto Tracking follows one person, Auto Framing shows the whole group.')] },
 'Picture': { p: 16, rows: [
  R('Picture Effect', 'OFF', ['OFF', 'Neg', 'B&W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', AB('0 to A to 15', 'A')),
  R('2D NR', '1', ['Off', 'Auto', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.'),
  R('3D NR', 'Standard', ['Off', 'Low', 'Standard', 'Highest'], 'Noise reduction across pictures.'),
  R('Image Mode', '', [...M6, 'Self-defined'], 'The look of the picture. Self-defined opens the settings below. The text beside it calls that Custom.', { x: 'The manual does not mark the factory setting.' }),
  R('Image Mode Load', '', 0, 'Copies the settings of a mode to Custom.', { ...IM, ...RG('Mode 1 to 6') }),
  ...[['Brightness', 25, 'Brightness of the picture.'], ['Contrast', 25, 'Difference between light and dark.'], ['Saturation', 25, 'Strength of the colours.']].map(([n, b, w]) => R(n, 'C', 0, w, { ...IM, ...AB('0 to C to ' + b, 'C') })),
  R('Black Level', 'Off', ['Type 1', 'Type 2', 'Type 3', 'Type 4', 'Type 5', 'Off'], 'How dark the black parts are.', IM),
  R('Gamma', 'C', 0, 'Brightness of the middle tones.', { ...IM, ...AB('0 to C to 3', 'C') }), R('Skin Tone', 'C', 0, 'Colour of skin.', { ...IM, ...AB('0 to C to 5', 'C') })] },
 'Pan Tilt Zoom': { p: 16, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', { ...LIM, ...RG('0 to 170') }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', { ...LIM, ...RG('-170 to 0') }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', { ...LIM, ...RG('0 to 90') }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', { ...LIM, ...RG('-30 to 0') }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', 'C', 0, 'How fast the camera moves to a preset.', AB('5 to C to 300 degrees per second', 'C')),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the pan and tilt speed with the zoom position.'),
  R('Zoom Limit', 'x1', num(1, 20).map(v => 'x' + v), 'The manual calls it the limit of the digital zoom.')] },
 'D-Effect': { p: 16, rows: [R('Mirror', 'OFF', ['OFF', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 16, rows: [
  R('AF Sensitivity', 'Mid', ['Low', 'Mid', 'High'], 'How fast the autofocus reacts. A higher setting is faster.'), R('AF Frame', 'All Area', ['Center Area', 'All Area'], 'The part of the picture that the autofocus looks at: the middle, or the whole picture.'),
  R('Zoom tracking', 'Off', oo, 'Keeps the focus right while you zoom. It works in manual focus.'), R('PTZ Assist', 'Off', oo, 'Focuses once after a pan, tilt or zoom. It works in manual focus.'),
  R('SMART AF', 'Off', oo, 'The autofocus looks mainly at the face.'), R('Preset AF', 'On', oo, 'Focuses by itself when the camera reaches a preset.')] },
 'Ethernet': { p: 17, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.'),
  R('IP Address', '192.168.100.150', 0, 'Address of the camera.', { ...IPX, x: 'Press the middle button, pick a part and change the number with left and right or with the number keys.' }), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', IPX), R('Gateway', '192.168.100.254', 0, 'Address of the router.', IPX)] },
 'Audio': { p: 17, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.'), R('Audio Enable', 'Off', oo, 'Switches the sound on.'), R('Audio Volume', 'C', 0, 'Volume of the sound.', AB('0 to C to 10', 'C')),
  R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.'), R('Audio Delay Time (ms)', '-1', 0, 'Length of the delay.', { ...md('Audio Delay', 'On'), ...RG('-1 to -500 ms') }),
  R('Encode Sample Rate', '48 KHz(AAC)', ['48 KHz(AAC)', '44.1 KHz(AAC)', '16 KHz(AAC)', '16 KHz(G.711)', '8 KHz(G.711)'], 'Kind of sound compression and samples per second. SDI only takes 48 KHz.')] },
 'System': { p: 17, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote. After Off, the remote works again only when you switch the power off and on.'),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.'), R('Tally Lamp', 'On', oo, 'Off: the tally light does not listen to commands.'),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu.'),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.'),
  R('Output Mode', '1080p 60', ['1080p 60', '1080p 59.94', '1080p 50', '1080p 30', '1080p 29.97', '1080p 25', '1080i 60', '1080i 59.94', '1080i 50', '720p 60', '720p 59.94', '720p 50'], 'Resolution and frame rate of the outputs.'),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller: for a joystick. Encoder: for a tracking system.'), R('Protocol', 'Protocol V', ['Protocol V', 'Pelco D'], 'Control language. Protocol V is VISCA.'),
  R('Pelco D Address', '1', 0, 'Camera number for Pelco D.', { ...md('Protocol', 'Pelco D'), ...RG('1 to 255') }),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 18, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
