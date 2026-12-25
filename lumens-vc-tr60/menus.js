/* On-screen menu of the VC-TR60, from the table on pages 10 to 13 of the user manual. d = factory setting, bold in the manual. No o: the manual gives only a range or does not explain the letter in it, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, PAGE = { 11: 'Saturation,Sharpness', 12: 'IP Address,Subnet mask,Gateway', 13: 'Motionless Preset,Privacy Mode,Protocol,Baud Rate,VISCA Address,HDMI,SDI,Factory Reset' }, page = n => +Object.keys(PAGE).find(k => PAGE[k].split(',').includes(n)) || 0;
const R = (n, d, o, w, x) => ({ n, d, ...(o ? { o } : {}), w, ...(page(n) ? { p: page(n) } : {}), ...x }), md = (a, ...b) => ({ need: [a, b] }), IM = md('Image Mode', 'Custom'), LIM = md('Pan/Tilt Limit', 'On'), IPX = md('DHCP', 'Off'), RG = r => ({ x: `Range: ${r}.` }), AB = (r, c) => ({ x: `Range: ${r}. The factory setting is ${c}; the manual does not explain the letter.` });
window.LUM = { url: 'https://www.mylumens.com/Download/VC-TR60-User%20Manual-English.pdf', off: 1, irmenu: 1, p: { remote: 9, menu: 10, ir: 12, led: 3, limit: 11 }, call: 9, rv: 'r31', trk: 1, trig: 'Corrects the framing by hand, when the picture does not fit the number of people.', pan: [-170, 170], tilt: [-30, 90],
 sb: 'The light STANDBY is orange and the light POWER is off.', menu: {
 'Exposure': { p: 10, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', { ...md('Exposure Comp.', 'On'), ...AB('-6 to C to 4', 'C') }),
  R('Shutter Speed', '', 0, 'Shutter time.', { ...md('Mode', 'Shutter Pri', 'Manual'), ...RG('1/10000 to 1/1') }),
  R('Iris Level', 'C', 0, 'Opening of the lens.', { ...md('Mode', 'Iris Pri', 'Manual'), ...AB('F1.8 to C to F11, and Close', 'C') }),
  R('Gain Limit', '30 dB', 0, 'The most gain that the camera may use by itself.', RG('8 to 30 dB')),
  R('Gain Level', '0 dB', 0, 'Electronic amplification. More gain gives a lighter picture.', { ...md('Mode', 'Manual'), ...RG('0 to 45 dB') }),
  R('WDR', 'Off', ['Off', '1', '2', '3'], 'For a picture with very bright and very dark parts.')] },
 'White Balance': { p: 10, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp'], 'Matches the colours to the light. Auto works from 4000K to 7000K, One Push WB and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', { ...md('Mode', 'Manual'), ...AB('0 to C to 128', 'C') }), R('Manual Blue', 'C', 0, 'More or less blue.', { ...md('Mode', 'Manual'), ...AB('0 to C to 128', 'C') })] },
 'Tracking': { p: 10, rows: [R('Type', 'Auto Tracking', ['Auto Tracking', 'Auto Framing'], 'What the camera does by itself. Auto Tracking follows one person, Auto Framing shows the whole group.')] },
 'Picture': { p: 10, rows: [
  R('3D NR', 'Standard', ['Off', 'Low', 'Standard', 'Highest'], 'Noise reduction across pictures.'),
  R('Image Mode', 'Default', ['Default', 'Custom'], 'Custom opens the settings below.'),
  R('Gamma', 'C', 0, 'Brightness of the middle tones.', { ...IM, ...AB('0 to C to 3', 'C') }), R('Brightness', 'C', 0, 'Brightness of the picture.', { ...IM, ...AB('0 to C to 25', 'C') }), R('Contrast', 'C', 0, 'Difference between light and dark.', { ...IM, ...AB('0 to C to 25', 'C') }), R('Saturation', 'C', 0, 'Strength of the colours.', { ...IM, ...AB('0 to C to 25', 'C') }), R('Sharpness', 'C', 0, 'How hard the edges look.', { ...IM, ...AB('0 to C to 11', 'C') })] },
 'Pan Tilt Zoom': { p: 11, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', { ...LIM, ...RG('0 to 170') }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', { ...LIM, ...RG('-170 to 0') }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', { ...LIM, ...RG('0 to 90') }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', { ...LIM, ...RG('-30 to 0') }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', '120', ['5', '25', '50', '80', '120'], 'How fast the camera moves to a preset, in degrees per second.'),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the pan and tilt speed with the zoom position.'),
  R('D-Zoom Mode', 'Digital Zoom', ['Digital Zoom', 'Sensor Zoom'], 'The kind of extra zoom. The manual does not explain the difference.'), R('D-Zoom/Sensor Zoom Limit', 'x1', num(1, 8).map(v => 'x' + v), 'The limit of the extra zoom: x1 to x8 for Digital Zoom, x1 to x3 for Sensor Zoom.')] },
 'D-Effect': { p: 11, rows: [ R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror+Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 11, rows: [
  R('AF Sensitivity', 'Mid', ['Low', 'Mid', 'High'], 'How fast the autofocus reacts. A higher setting is faster.'), R('AF Frame', 'Full Frame', ['Center', 'Full Frame'], 'The part of the picture that the autofocus looks at: the middle, or the whole picture.'),
  R('Zoom Tracking', 'Off', oo, 'Keeps the focus right while you zoom. It works in manual focus.'), R('PTZ Assist', 'Off', oo, 'Focuses once after a pan, tilt or zoom. It works in manual focus.')] },
 'Ethernet': { p: 11, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.'),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', IPX), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', IPX), R('Gateway', '192.168.100.254', 0, 'Address of the router.', IPX)] },
 'Audio': { p: 12, rows: [
  R('Audio Enable', 'Off', oo, 'Switches the sound on.'), R('Audio In', 'Line In', ['Line In'], 'What is connected to the audio input. There is only this one.'), R('Audio Volume', 'C', 0, 'Volume of the sound.', AB('0 to C to 10', 'C')),
  R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.'), R('Audio Delay Time(ms)', '-10', 0, 'Length of the delay.', { ...md('Audio Delay', 'On'), ...RG('-10 to -500 ms') }),
  R('Encode Sample Rate', '48 KHz(AAC)', ['48 KHz(AAC)'], 'Samples per second. There is only this one.')] },
 'System': { p: 12, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote. After Off, the remote works again only when you switch the power off and on.'),
  R('IR Select', '1', ['1', '2', '3'], 'Number of the camera for the remote. Camera select on the remote must have the same number.'), R('Tally Lamp', 'Off', oo, 'Switches the tally light on the camera head on. The controller then tells it when to light.'), R('Tally CMMD Mode', 'Link', ['Normal', 'Link'], 'Normal: the lamp and its colour are switched separately. Link: the lamp lights red as soon as it is on, and a colour command also switches it on.'),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu.'),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.'), R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.'),
  R('Privacy Mode', 'Off', oo, 'On: when you switch the camera off with the remote or with software, the lens turns to the bottom right.'),
  R('Protocol', 'VISCA', ['VISCA'], 'Control language. There is only this one in the table, but the text beside it also names PELCO D.'), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Set the same speed on the control panel.'), R('VISCA Address', '0', num(0, 7), 'Camera number for the control panel. 0 is automatic.'),
  R('HDMI', '2160p 59.94', ['2160p 59.94', '2160p 50', '2160p 29.97', '2160p 25', '1080p 59.94', '1080p 50', '1080p 29.97', '1080p 25', '720p 59.94', '720p 50', '720p 29.97', '720p 25', '1080i 59.94', '1080i 50'], 'Resolution and frame rate of the HDMI output.'), R('SDI', '1080p 59.94', ['1080p 59.94', '1080p 50', '1080p 29.97', '1080p 25', '720p 59.94', '720p 50', '1080i 59.94', '1080i 50'], 'Resolution and frame rate of the SDI output.'), R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 13, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
