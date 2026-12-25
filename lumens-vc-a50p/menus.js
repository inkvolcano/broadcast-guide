/* On-screen menu of the VC-A50P, from the table on pages 18 to 23 of the user manual. d = factory setting, bold in the manual. No o: the manual does not explain the letter in the range, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], S6 = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), F = 'F1.6,F2,F2.2,F2.7,F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11,F13,F16,F18'.split(','), dB = (a, b) => { const o = []; for (let i = a; i <= b; i += 2) o.push(i + ' dB'); return o; }, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, sh50 = 'In the 50 and 25 formats the list differs a little and the factory setting is 1/50.', CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), LIM = { need: ['Pan/Tilt Limit', ['On']] }, M6 = ['Mode 1', 'Mode 2', 'Mode 3', 'Mode 4', 'Mode 5', 'Mode 6'];
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A50P-Installation%20Manual-English-2024_0806.pdf', off: 1, p: { remote: 17, menu: 18, ir: 37, led: 6, limit: 22 }, webp: 29, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 18, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board', 'Smooth Auto'], 'Who sets the brightness: the camera, or you.', 18),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.', 18),
  R('Exposure Comp. Level', '0', num(-6, 5), 'How much lighter or darker.', 18, { need: ['Exposure Comp.', ['On']] }),
  R('Shutter Pri', '1/60', S6, 'Shutter time that you choose. The camera sets the rest. ' + sh50, 18, { need: ['Mode', ['Shutter Pri']] }),
  R('Iris Pri', 'F1.6', F, 'Opening of the lens that you choose. The camera sets the rest.', 19, { need: ['Mode', ['Iris Pri']] }),
  R('Manual Gain', '0 dB', dB(0, 30), 'Electronic amplification. More gain gives a lighter picture.', 19, { need: ['Mode', ['Manual']] }),
  R('Manual Speed', '1/60', S6, 'Shutter time in Manual. ' + sh50, 19, { need: ['Mode', ['Manual']] }),
  R('Manual Iris', 'F1.6', F, 'Opening of the lens in Manual.', 20, { need: ['Mode', ['Manual']] }),
  R('Gain Limit', '20 dB', dB(8, 20), 'The most gain that the camera may use by itself.', 20),
  R('Iris Limit', 'F2.2', 'F1.6,F2.2,F3.2,F4.5,F6.3,F9,F13,F18'.split(','), 'The limit of the iris.', 20),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.', 20)] },
 'White Balance': { p: 21, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K', 'WideAuto'], 'Matches the colours to the light. Auto works from 4000K to 7000K, ATW from 1700K to 10000K, WideAuto from 3000K to 7000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.', 21),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 21, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 21, { need: ['Mode', ['Manual']], ...CC('0 to C to 128') }), R('Manual Blue', 'C', 0, 'More or less blue.', 21, { need: ['Mode', ['Manual']], ...CC('0 to C to 128') })] },
 'Picture': { p: 21, rows: [
  R('Picture effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.', 21),
  R('Sharpness', 'C', 0, 'How hard the edges look.', 21, CC('0 to C to 15')),
  R('2D NR', 'Auto', ['Auto', 'Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.', 21),
  R('3D NR', 'Typ', ['Off', 'Low', 'Typ', 'Max', 'Auto'], 'Noise reduction across pictures.', 21),
  R('Image Mode', 'Mode 2', [...M6, 'Custom'], 'The look of the picture. Custom opens the settings below.', 21),
  R('Image Mode Load', 'Mode 4', M6, 'Copies the settings of the chosen mode to Custom.', 21, IM),
  ...['Brightness', 'Contrast'].map(n => R(n, 'C', 0, n + ' of the picture.', 21, { ...IM, ...CC('0 to C to 25') })),
  R('Saturation', 'C', 0, 'Strength of the colours.', 22, { ...IM, ...CC('0 to C to 25') }),
  R('Black Level', 'Off', ['Off', 'Type 1', 'Type 2', 'Type 3', 'Type 4', 'Type 5'], 'How dark the black parts are.', 22, IM),
  R('Gamma', 'C', 0, 'Brightness of the middle tones.', 22, { ...IM, ...CC('0 to C to 3') }),
  R('Skin Tone', 'C', 0, 'Colour of skin.', 22, { ...IM, ...CC('0 to C to 5') })] },
 'Pan Tilt Zoom': { p: 22, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.', 22),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 22, { ...LIM, x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 22, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 22, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 22, { ...LIM, x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.', 22), R('Tilt Flip', 'Off', oo, 'Reverses up and down.', 22),
  R('Preset Speed', '120 per second', [5, 15, 25, 35, 50, 75, 100, 120].map(v => v + ' per second'), 'How fast the camera moves to a preset.', 22),
  R('PTZ Speed Comp', 'Off', oo, 'Speed compensation for pan, tilt and zoom.', 22),
  R('Zoom Limit', 'x20', num(1, 20).map(v => 'x' + v), 'The most optical zoom.', 22)] },
 'Dig-Effect': { p: 22, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.', 22)] },
 'Auto Focus': { p: 22, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts. High or Middle for fast subjects, Low in the dark or when the light changes.', 22),
  R('AF speed', 'Normal', ['Fast', 'Normal'], 'How fast the lens then focuses. Normal gives the calmest picture.', 22),
  R('AF Frame', 'Full Frame', ['Full Frame', 'Center'], 'The part of the picture that the autofocus looks at.', 22),
  R('PTZ Assist', 'On', oo, 'Uses autofocus in manual mode too.', 22)] },
 'Ethernet': { p: 22, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.', 22, { x: 'Press the middle button to apply.' }),
  R('IP Address', '192.168.100.150', 0, 'Address of the camera.', 22, { need: ['DHCP', ['Off']], x: 'Press the middle button, pick a part with left and right and type the number.' }), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', 23, { need: ['DHCP', ['Off']] }), R('Gateway', '192.168.100.254', 0, 'Address of the router.', 23, { need: ['DHCP', ['Off']] })] },
 'Audio': { p: 23, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.', 23), R('Audio Enable', 'Off', oo, 'Switches the sound on.', 23), R('Audio Volume', 'C', 0, 'Volume of the sound.', 23, CC('0 to C to 10')), R('Audio Delay', 'Off', 0, 'Delays the sound when it does not match the picture.', 23, { x: 'Range: 0 to 500 ms, or Off.' }),
  R('Encode Sample Rate', '48 KHz (AAC)', ['48 KHz (AAC)', '44.1 KHz (AAC)', '16 KHz (G.711)', '8 KHz (G.711)'], 'Kind of sound compression and samples per second. SDI needs 48 KHz.', 23)] },
 'System': { p: 23, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.', 23),
  R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.', 23),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 23),
  R('Tally Lamp', 'Enable', ['Enable', 'Disable'], 'Lets the tally light work.', 23),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu.', 23),
  R('Initial position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or the first preset.', 23),
  R('Output Mode', '1080p/60', ['1080p/60', '1080p/59.94', '1080p/50', '1080p/30', '1080p/29.97', '1080p/25', '1080i/60', '1080i/59.94', '1080i/50', '720p/60', '720p/59.94', '720p/50'], 'Resolution and frame rate of the outputs.', 23),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller: for a joystick. Encoder: for a tracking system.', 23),
  R('Protocol', 'Protocol V', ['Protocol V', 'Protocol PD'], 'Control language. V is VISCA, PD is Pelco D.', 23),
  R('PD Address', 'C', 0, 'Camera number for Pelco D.', 23, { need: ['Protocol', ['Protocol PD']], ...CC('1 to C to 255') }),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 23),
  R('FW Upgrade', 'Off', oo, 'For an update of the software in the camera.', 23)] },
 'Status': { p: 23, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.', 23)] }
} };
}
