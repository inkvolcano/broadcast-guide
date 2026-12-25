/* On-screen menu of the VC-R30, from the table on pages 11 to 13 of the user manual, version 1.3. d = factory setting, bold in the manual. No o: the manual gives only a range or does not explain the letter in it, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, V1 = ' Only on the VC-R30,V1.';
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), md = (a, ...b) => ({ need: [a, b] }), IM = md('Image Mode', 'Custom'), LIM = md('Pan/Tilt Limit', 'On'), IPX = md('DHCP', 'Off'), RG = r => ({ x: `Range: ${r}.` }), AB = (r, c) => ({ x: `Range: ${r}. The factory setting is ${c}; the manual does not explain the letter.` });
window.LUM = { url: 'https://www.mylumens.com/Download/VC-R30-User%20Manual-English_1_3.pdf', off: 1, irmenu: 1, p: { remote: 10, menu: 11, ir: 13, led: 5, limit: 12 }, webp: 17, pan: [-170, 170], tilt: [-30, 90],
 sb: 'On the VC-R30,V1 the light STANDBY is red and the light POWER is off.', pic: 'The manual calls this button reserved: it has no function yet.', menu: {
 'Exposure': { p: 11, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 11, { ...md('Exposure Comp.', 'On'), ...AB('-6 to C to 4', 'C') }),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position. The manual does not explain it further.'),
  R('Spot Light Position', '', 0, 'The place of the spot.', 11, { ...md('Spot Light', 'On'), ...RG('X 0 to 6 and Y 0 to 4') }),
  R('Shutter Speed', '', 0, 'Shutter time.', 11, { ...md('Mode', 'Shutter Pri', 'Manual'), ...RG('1/10000 to 1/25') }),
  R('Iris Level', 'C', 0, 'Opening of the lens.', 11, { ...md('Mode', 'Iris Pri', 'Manual'), ...AB('F1.6 to C to F14, and Close', 'C') }),
  R('Gain Limit', '30 dB', 0, 'The most gain that the camera may use by itself.', 11, RG('8 to 30 dB')),
  R('Gain Level', '0 dB', 0, 'Electronic amplification. More gain gives a lighter picture.', 11, { ...md('Mode', 'Manual'), ...RG('0 to 30 dB') }),
  R('WDR', 'Off', ['Off', '1', '2', '3'], 'For a picture with very bright and very dark parts.')] },
 'White Balance': { p: 11, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp'], 'Matches the colours to the light. Auto works from 4000K to 7000K, One Push WB and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 11, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 11, { ...md('Mode', 'Manual'), ...AB('0 to C to 127', 'C') }), R('Manual Blue', 'C', 0, 'More or less blue.', 11, { ...md('Mode', 'Manual'), ...AB('0 to C to 127', 'C') })] },
 'Picture': { p: 12, rows: [
  R('2D NR', '1', ['Off', '1', '2', '3'], 'Noise reduction within one picture.', 11), R('3D NR', 'Typ', ['Off', 'Low', 'Typ', 'Max'], 'Noise reduction across pictures.', 11),
  R('Image Mode', 'Default', ['Default', 'Custom'], 'Custom opens the settings below.', 11),
  R('Brightness', 'A', 0, 'Brightness of the picture.', 12, { ...IM, ...AB('0 to A to 15', 'A') }), R('Hue', 'A', 0, 'Shifts all colours.', 12, { ...IM, ...AB('0 to A to 15', 'A') }), R('Saturation', 'A', 0, 'Strength of the colours.', 12, { ...IM, ...AB('0 to A to 15', 'A') }), R('Gamma', 'A', 0, 'Brightness of the middle tones.', 12, { ...IM, ...AB('0 to A to 3', 'A') }), R('Sharpness', 'A', 0, 'How hard the edges look.', 12, { ...IM, ...AB('0 to A to 14', 'A') })] },
 'Pan Tilt Zoom': { p: 12, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 12, { ...LIM, ...RG('0 to 170') }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 12, { ...LIM, ...RG('-170 to 0') }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 12, { ...LIM, ...RG('0 to 90') }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 12, { ...LIM, ...RG('-30 to 0') }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', '120', ['5', '25', '50', '80', '120'], 'How fast the camera moves to a preset, in degrees per second.'),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the pan and tilt speed with the zoom position.'),
  R('D-Zoom Limit', 'x1', num(1, 12).map(v => 'x' + v), 'The limit of the digital zoom.')] },
 'D-Effect': { p: 12, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror+Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 12, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts. A higher setting is faster.'), R('AF Frame', 'Auto', ['Center', 'Full Frame', 'Auto'], 'The part of the picture that the autofocus looks at: the middle, or the whole picture.')] },
 'Ethernet': { p: 12, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.'),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', 12, IPX), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', 12, IPX), R('Gateway', '192.168.100.254', 0, 'Address of the router.', 12, IPX)] },
 'Audio': { p: 12, rows: [
  R('Audio Enable', 'Off', oo, 'Switches the sound on.'), R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.' + V1), R('Audio Volume', 'A', 0, 'Volume of the sound.', 12, AB('0 to A to 10', 'A')),
  R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.', 13), R('Audio Delay Time(ms)', '', 0, 'Length of the delay.', 13, { ...md('Audio Delay', 'On'), ...RG('-10 to -500 ms') }),
  R('Encode Sample Rate', '48 KHz(AAC)', ['48 KHz(AAC)', '44.1 KHz(AAC)', '16 KHz(AAC)'], 'Samples per second. 44.1 and 16 kHz are only on the first VC-R30, not on the VC-R30,V1.', 13)] },
 'System': { p: 13, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote. After Off, the remote works again only when you switch the power off and on.'),
  R('IR Select', '1', ['1', '2', '3'], 'Number of the camera for the remote. Camera select on the remote must have the same number.'), R('Language', 'English', ['English'], 'Language of the menu. There is only this one.'),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.'), R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.'),
  R('Privacy Mode', 'Off', oo, 'On: when you switch the camera off with the remote or with software, the lens turns to the bottom right.'),
  R('Protocol', 'VISCA', ['VISCA'], 'Control language. There is only this one.'), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Set the same speed on the control panel.'), R('VISCA Address', '', num(1, 7), 'Camera number for the control panel. The manual also says: 0 is for automatic. It marks no factory setting.'),
  R('Output Mode', '1080p 60', ['1080p 60', '1080p 50', '1080p 30', '1080p 25', '720p 60', '720p 50', '1080i 60', '1080i 50'], 'Resolution and frame rate of the outputs. 1080i is only on the first VC-R30, not on the VC-R30,V1.'), R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 13, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
