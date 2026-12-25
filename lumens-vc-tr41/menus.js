/* On-screen menu of the VC-TR41 and VC-TR41N, from the table on pages 10 to 13 of the user manual. d = factory setting, bold in the manual. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const NF = 'The manual marks no factory setting.', C = 'C is the factory setting in the manual; it does not explain the letter.', PAGE = {}, page = n => +Object.keys(PAGE).find(k => PAGE[k].split(',').includes(n)) || 0, R = (n, d, o, w, x) => ({ n, d, ...(o ? { o } : {}), w: w + (d === '' && o ? ' ' + NF : ''), ...(page(n) ? { p: page(n) } : {}), ...x }), RG = r => ({ x: `Range: ${r}.${r.includes(' C ') ? ' ' + C : ''}` }), md = (a, b) => ({ need: [a, [b]] }), LIM = md('Pan/Tilt Limit', 'On'), AD = md('Advanced', 'On'), ENT = 'Press the middle button. Pick a part with up and down, and change it with left and right or the numbers.';
window.LUM = { url: 'https://www.mylumens.com/Download/VC-TR41_VC-TR41N%20-User%20Manual-English_1_4.pdf', off: 1, call: 8, rv: 'r32', irmenu: 1, p: { remote: 8, menu: 10, ir: 13, led: 3, limit: 11 }, webp: 16, trk: 1, trig: 'The manual says that this camera does not support this button.', pan: [-170, 170], tilt: [-30, 90], 
 sb: 'The light STATUS is orange and the light POWER is off.', menu: {
 'Exposure': { p: 10, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker. First set Advanced to On in the part Picture.'),
  R('Level', '', num(-5, 5), 'How much lighter or darker.', md('Exposure Comp.', 'On')),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Position. The manual does not explain it further.'),
  R('Position', '', 0, 'The place of the spot.', { ...md('Spot Light', 'On'), ...RG('X 0 to 6 and Y 0 to 4') }),
  R('Shutter Pri', '', 0, 'Shutter time that you choose. The camera sets the rest.', { ...md('Mode', 'Shutter Pri'), ...RG('1/10000 to 1/25') }),
  R('Iris Pri', 'C', 0, 'Opening of the lens that you choose. The camera sets the rest.', { ...md('Mode', 'Iris Pri'), ...RG('F1.6 to C to F6.3') }),
  R('Manual Gain', '', 0, 'Electronic amplification. More gain gives a lighter picture.', { ...md('Mode', 'Manual'), ...RG('0 to 45 dB') }),
  R('Manual Speed', '', 0, 'Shutter time in Manual.', { ...md('Mode', 'Manual'), ...RG('1/10000 to 1/25') }),
  R('Manual Iris', 'C', 0, 'Opening of the lens in Manual.', { ...md('Mode', 'Manual'), ...RG('F1.6 to C to F6.3') }),
  R('Gain Limit', '45 dB', 0, 'The most gain that the camera may use by itself.', RG('9 to 45 dB')),
  R('Iris Limit', 'C', 0, 'The widest opening of the lens that the camera may use by itself.', RG('F1.6 to C to F6.3')),
  R('WDR', 'OFF', ['OFF', '1', '2', '3'], 'For a picture with very bright and very dark parts. First set Advanced to On in the part Picture.')] },
 'White Balance': { p: 10, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K'], 'Matches the colours to the light. Auto works from 4000K to 7000K and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.'),
  R('One Push', 'ENTER', 0, 'Measures the white balance once.', { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', { ...md('Mode', 'Manual'), ...RG('0 to C to 128') }), R('Manual Blue', 'C', 0, 'More or less blue.', { ...md('Mode', 'Manual'), ...RG('0 to C to 128') })] },
 'Tracking': { p: 10, rows: [R('Type', '', ['Auto Tracking', 'Auto Framing'], 'What the camera does by itself. Auto Tracking follows one person, Auto Framing shows the whole group.')] },
 'Picture': { p: 11, rows: [
  R('Picture effect', 'OFF', ['OFF', 'B&W'], 'A black and white picture.'),
  R('Advanced', 'Off', oo, 'On opens the settings below, and also Exposure Comp. and WDR in the part Exposure.'),
  R('Sharpness', 'C', 0, 'How hard the edges look.', { ...AD, ...RG('0 to C to 14') }), R('2D NR', '1', ['OFF', '1', '2', '3'], 'Noise reduction within one picture.', AD), R('3D NR', 'Typical', ['OFF', 'Low', 'Typical', 'Highest'], 'Noise reduction across pictures.', AD),
  R('Image Mode', 'Standard', ['Standard', 'LED mode', 'Brilliant'], 'The look of the picture. The manual does not explain LED mode.'),
  R('Brightness', 'C', 0, 'Brightness of the picture.', { ...AD, ...RG('0 to C to 15') }), R('Hue', 'C', 0, 'Shifts all colours.', { ...AD, ...RG('0 to C to 15') }), R('Saturation', 'C', 0, 'Strength of the colours.', { ...AD, ...RG('0 to C to 15') }), R('Gamma', '3', num(0, 3), 'Brightness of the middle tones.', AD)] },
 'Pan Tilt Zoom': { p: 11, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', { ...LIM, ...RG('0 to 170') }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', { ...LIM, ...RG('-170 to 0') }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', { ...LIM, ...RG('0 to 90') }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', { ...LIM, ...RG('-30 to 0') }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', '160', ['5', '25', '50', '80', '120', '160', '200'], 'How fast the camera moves to a preset, in degrees per second. The product page gives 120 degrees per second as the highest speed for turning.'),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the pan and tilt speed with the zoom position.'),
  R('D-Zoom Limit', 'x1', num(1, 12).map(v => 'x' + v), 'The limit of the digital zoom.'),
  R('PTZ Motion Sync', 'Off', oo, 'With a preset, pan, tilt and zoom move together. The camera may change the speed for that.')] },
 'D-Effect': { p: 12, rows: [R('Mirror / Flip', 'OFF', ['OFF', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 12, rows: [
  R('AF Sensitivity', 'Mid', ['Low', 'Mid', 'High'], 'How fast the autofocus reacts.'), R('AF Frame', 'Auto', ['Center Area', 'All Area', 'Auto'], 'The part of the picture that the autofocus looks at.'),
  R('Zoom tracking', 'Curve Tracing', ['Manual', 'Curve Tracing', 'Zoom Tracking'], 'What the focus does while you zoom. Works in manual focus.'), R('PTZ Assist', 'Off', oo, 'Focuses once after a pan, tilt or zoom. Works in manual focus.'), R('Preset AF', 'On', oo, 'Focuses after the camera has gone to a preset.'), R('Smart AF', '', oo, 'Focuses mainly on people.')] },
 'Ethernet': { p: 12, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.', { x: 'Press the middle button to apply.' }),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', { ...md('DHCP', 'Off'), x: ENT }), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', { ...md('DHCP', 'Off'), x: ENT }), R('Gateway', '192.168.100.254', 0, 'Address of the router.', { ...md('DHCP', 'Off'), x: ENT })] },
 'Audio': { p: 12, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.'), R('Audio Enable', 'Off', oo, 'Switches the sound on.'), R('Volume', 'C', 0, 'Volume of the sound.', RG('0 to C to 10')), R('Delay', 'Off', oo, 'Delays the sound when it does not match the picture.'), R('Delay Time(ms)', '', 0, 'Length of the delay.', { ...md('Delay', 'On'), ...RG('-1 to -500 ms') }),
  R('Encode Type', 'AAC', ['AAC'], 'Kind of sound compression. There is only this one.'), R('Sample Rate', '48 KHz', ['48 KHz'], 'Samples per second. There is only this one.')] },
 'System': { p: 13, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'),
  R('IR Select', '1', ['1', '2', '3'], 'Number of the camera for the remote. Camera select on the remote must have the same number.'), R('Language', 'English', ['English', '中文'], 'Language of the menu. This copy stays in English.'),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.'), R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller: for a joystick. Encoder: for a tracking system.'), R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.'),
  R('Control Port', 'RS-232', ['RS-232', 'RS-422'], 'The kind of serial control that you use.'), R('Privacy Mode', 'Off', oo, 'On: when you switch the camera off with the remote or with software, the lens turns to the bottom right.'), R('Protocol', 'VISCA', ['VISCA'], 'Control language. There is only this one.'), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Set the same speed on the control panel.'), R('VISCA Address', '', num(0, 7), 'Camera number for the control panel.'),
  R('Output Mode', '1080p 60', ['1080p 60', '1080p 50', '1080p 30', '1080p 25', '720p 60', '720p 50'], 'Resolution and frame rate of the outputs.'), R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 13, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
