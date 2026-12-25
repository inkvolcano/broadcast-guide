/* On-screen menu of the VC-A53, from the table on pages 10 to 15 of the user manual, version 1.6. The manual marks a factory setting only for Advanced (Off), so the other values start empty. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const NF = 'The manual marks no factory setting.', R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w: w + (d === '' && o ? ' ' + NF : ''), ...(p ? { p } : {}), ...x }), RG = r => ({ x: `Range: ${r}. ${NF}` }), md = (a, b) => ({ need: [a, [b]] }), LIM = md('Pan/Tilt Limit', 'On'), AD = md('Advanced', 'On'), ENT = 'Press the middle button. Pick a part with up and down, and change it with left and right or the numbers.';
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A53-User%20Manual-English_1_6.pdf', off: 1, call: 9, irmenu: 1, p: { remote: 9, menu: 10, ir: 13, led: 4, limit: 11 }, webp: 18, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 10, rows: [
  R('Mode', '', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', '', oo, 'Switches exposure compensation on, to make the picture lighter or darker. First set Advanced to On in the part Picture.'),
  R('Level', '', num(-5, 5), 'How much lighter or darker.', 10, md('Exposure Comp.', 'On')),
  R('Spot Light', '', oo, 'Sets the exposure on one spot of the picture, which you choose with Position. The manual does not explain it further.'),
  R('Position', '', 0, 'The place of the spot.', 10, { ...md('Spot Light', 'On'), ...RG('X 0 to 6 and Y 0 to 4') }),
  R('Shutter Pri', '', 0, 'Shutter time that you choose. The camera sets the rest.', 10, { ...md('Mode', 'Shutter Pri'), ...RG('1/10000 to 1/25') }),
  R('Iris Pri', '', 0, 'Opening of the lens that you choose. The camera sets the rest.', 10, { ...md('Mode', 'Iris Pri'), ...RG('F1.6 to F6.3') }),
  R('Manual Gain', '', 0, 'Electronic amplification. More gain gives a lighter picture.', 10, { ...md('Mode', 'Manual'), ...RG('0 to 45 dB') }),
  R('Manual Speed', '', 0, 'Shutter time in Manual.', 10, { ...md('Mode', 'Manual'), ...RG('1/10000 to 1/25') }),
  R('Manual Iris', '', 0, 'Opening of the lens in Manual.', 10, { ...md('Mode', 'Manual'), ...RG('F1.6 to F6.3, and OFF') }),
  R('Gain Limit', '', 0, 'The most gain that the camera may use by itself.', 10, RG('9 to 45 dB')),
  R('Iris Limit', '', 0, 'The widest opening of the lens that the camera may use by itself.', 10, RG('F1.6 to F6.3')),
  R('WDR', '', ['OFF', '1', '2', '3'], 'For a picture with very bright and very dark parts. First set Advanced to On in the part Picture.')] },
 'White Balance': { p: 10, rows: [
  R('Mode', '', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K'], 'Matches the colours to the light. Auto works from 4000K to 7000K and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.'),
  R('One Push', 'ENTER', 0, 'Measures the white balance once.', 11, { x: 'Press the middle button.' }),
  R('Manual Red', '', 0, 'More or less red.', 11, { ...md('Mode', 'Manual'), ...RG('0 to 128') }), R('Manual Blue', '', 0, 'More or less blue.', 11, { ...md('Mode', 'Manual'), ...RG('0 to 128') })] },
 'Picture': { p: 11, rows: [
  R('Picture effect', '', ['OFF', 'Neg', 'B&W'], 'A negative or a black and white picture.'),
  R('Advanced', 'Off', oo, 'On opens the settings below, and also Exposure Comp. and WDR in the part Exposure.'),
  R('Sharpness', '', num(0, 14), 'How hard the edges look.', 11, AD), R('2D NR', '', ['OFF', '1', '2', '3'], 'Noise reduction within one picture.', 11, AD), R('3D NR', '', ['OFF', 'Low', 'Typical', 'Highest'], 'Noise reduction across pictures.', 11, AD),
  R('Image Mode', '', ['Standard', 'LED mode', 'Brilliant'], 'The look of the picture.'),
  R('Brightness', '', num(0, 15), 'Brightness of the picture.', 11, AD), R('Hue', '', num(0, 15), 'Shifts all colours.', 11, AD), R('Saturation', '', num(0, 15), 'Strength of the colours.', 11, AD), R('Gamma', '', num(0, 3), 'Brightness of the middle tones.', 11, AD)] },
 'Pan Tilt Zoom': { p: 11, rows: [
  R('Pan/Tilt Limit', '', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '', 0, 'How far the camera may turn to the right.', 11, { ...LIM, ...RG('0 to 170') }), R('Pan Left Limit', '', 0, 'How far the camera may turn to the left.', 11, { ...LIM, ...RG('-170 to 0') }), R('Tilt UP Limit', '', 0, 'How far the camera may look up.', 11, { ...LIM, ...RG('0 to 90') }), R('Tilt Down Limit', '', 0, 'How far the camera may look down.', 11, { ...LIM, ...RG('-30 to 0') }),
  R('Pan Flip', '', oo, 'Reverses left and right.'), R('Tilt Flip', '', oo, 'Reverses up and down.'),
  R('Preset Speed', '', ['5', '25', '50', '80', '120', '160', '200', '300'], 'How fast the camera moves to a preset, in degrees per second. The product page gives 225 degrees per second as the highest speed.'),
  R('PTZ Speed Comp', '', oo, 'Changes the pan and tilt speed with the zoom position.'),
  R('D-Zoom Limit', '', num(1, 12).map(v => 'x' + v), 'The limit of the digital zoom.'),
  R('PTZ Motion Sync', '', oo, 'With a preset, pan, tilt and zoom move together. The camera may change the speed for this by itself.', 12)] },
 'D-Effect': { p: 12, rows: [R('Mirror / Flip', '', ['OFF', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.')] },
 'Auto Focus': { p: 12, rows: [
  R('AF Sensitivity', '', ['Low', 'Mid', 'High'], 'How fast the autofocus reacts.'), R('AF Frame', '', ['Center Area', 'All Area', 'Auto'], 'The part of the picture that the autofocus looks at.'),
  R('Zoom tracking', '', ['Manual', 'Curve Tracing', 'Zoom Tracking'], 'What the focus does while you zoom. Works in manual focus.'), R('PTZ Assist', '', oo, 'Focuses once after a pan, tilt or zoom. Works in manual focus.'), R('Preset AF', '', oo, 'Focuses after the camera has gone to a preset.'), R('SMART AF', '', oo, 'Focuses mainly on faces.')] },
 'Ethernet': { p: 13, rows: [
  R('DHCP', '', oo, 'On: the network gives the camera its address. Off: you type an address.', 12, { x: 'Press the middle button to apply.' }),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', 13, { ...md('DHCP', 'Off'), x: ENT }), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', 13, { ...md('DHCP', 'Off'), x: ENT }), R('Gateway', '192.168.100.254', 0, 'Address of the router.', 13, { ...md('DHCP', 'Off'), x: ENT })] },
 'Audio': { p: 13, rows: [
  R('Audio In', '', ['Line In', 'Mic In'], 'What is connected to the audio input.'), R('Audio Enable', '', oo, 'Switches the sound on.'), R('Volume', '', 0, 'Volume of the sound.', 13, { x: 'Range: 0 to A to 10. The manual does not explain the letter A.' }), R('Delay', '', oo, 'Delays the sound when it does not match the picture.'), R('Delay Time(ms)', '', 0, 'Length of the delay.', 13, { ...md('Delay', 'On'), ...RG('-1 to -500 ms') }),
  R('Encode Type', '', ['AAC', 'G.711'], 'Kind of sound compression.'), R('Encode Sample Rate', '48 KHz(AAC)', ['48 KHz(AAC)'], 'Samples per second. The table names only this one; the web page has more.')] },
 'System': { p: 13, rows: [
  R('Prompt', '', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote. This copy starts with On.'),
  R('IR Select', '1', ['1', '2', '3'], 'Number of the camera for the remote. Camera select on the remote must have the same number. This copy starts with 1.'), R('Tally Lamp', '', oo, 'Lets the tally light work.'),
  R('Tally CMMD Mode', '', ['Normal', 'Link'], 'What a control command does to the tally light. Normal: the light works only when Tally Lamp is on, and starts dark. Link: a command also switches Tally Lamp on, and the light starts red.', 14), R('Language', 'English', ['English', '中文'], 'Language of the menu. This copy stays in English.', 14),
  R('Initial Position', '', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.', 14), R('Control Device', '', ['Encoder', 'Controller'], 'Controller: for a joystick. Encoder: for a tracking system.', 14), R('Motionless Preset', '', oo, 'Holds the picture still while the camera moves to a preset.', 14),
  R('Control Port', '', ['RS-232', 'RS-422'], 'The kind of serial control that you use.', 14), R('Protocol', 'VISCA', ['VISCA'], 'Control language. There is only this one.', 14), R('Baud Rate', '', ['9600', '38400'], 'Speed of the control signal. Set the same speed on the control panel.', 14), R('VISCA Address', '', num(0, 7), 'Camera number for the control panel.', 14),
  R('Output Mode', '', ['1080p/60', '1080p/50', '1080p/30', '1080p/25', '720p/60', '720p/50', '720p/30', '720p/25'], 'Resolution and frame rate of the outputs.', 15), R('Factory Reset', '', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 15)] },
 'Status': { p: 15, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
