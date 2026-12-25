/* On-screen menu of the VC-A51P and VC-A51PN, from the table on pages 16 to 19 of the user manual (English, June 2024). d = factory setting, bold in the manual. No o: the manual gives only a range or does not explain the letter in it, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), RG = r => ({ x: `Range: ${r}.` }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), IM = { need: ['Image Mode', ['Self-defined']] }, LIM = { need: ['Pan/Tilt Limit', ['On']] }, PN = { pn: 'On the VC-A51PN, switch NDI|HX off first.' };
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A51P_A51PN-User_Manual-English_2024_0613.pdf', off: 1, p: { remote: 15, menu: 16, ir: 39, led: 4, limit: 17 }, webp: 24, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 16, rows: [
  R('Mode', 'Automatic', ['Automatic', 'Shutter Priority', 'Aperture Priority', 'Manual'], 'Who sets the brightness: the camera, or you.', 16),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.', 16),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 16, { need: ['Exposure Comp.', ['On']], ...CC('-6 to C to 5') }),
  R('Shutter Pri', '', 0, 'Shutter time that you choose. The camera sets the rest.', 16, { need: ['Mode', ['Shutter Priority']], ...RG('1/10000 to 1/1') }),
  R('Iris Pri', 'F1.6', 0, 'Opening of the lens that you choose. The camera sets the rest.', 16, { need: ['Mode', ['Aperture Priority']], ...RG('F1.6 to F6.3') }),
  R('Manual Gain', '0', 0, 'Electronic amplification. More gain gives a lighter picture.', 16, { need: ['Mode', ['Manual']], ...RG('0 to 45 dB') }),
  R('Manual Speed', '', 0, 'Shutter time in Manual.', 16, { need: ['Mode', ['Manual']], ...RG('1/10000 to 1/1') }),
  R('Manual Iris', 'F1.6', 0, 'Opening of the lens in Manual.', 16, { need: ['Mode', ['Manual']], ...RG('F1.6 to F6.3') }),
  R('Gain Limit', 'C', 0, 'The most gain that the camera may use by itself.', 16, CC('9 to C to 45 dB')),
  R('Iris Limit', 'C', 0, 'The limit of the iris.', 16, CC('F1.6 to C to F6.3')),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.', 16)] },
 'White Balance': { p: 16, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K', 'WideAuto'], 'Matches the colours to the light. Auto works from 4000K to 7000K and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.', 16),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 16, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 16, { need: ['Mode', ['Manual']], ...CC('0 to C to 128') }), R('Manual Blue', 'C', 0, 'More or less blue.', 17, { need: ['Mode', ['Manual']], ...CC('0 to C to 128') })] },
 'Picture': { p: 17, rows: [
  R('Picture effect', 'OFF', ['OFF', 'Neg', 'B&W'], 'A negative or a black and white picture.', 17),
  R('Sharpness', 'C', 0, 'How hard the edges look.', 17, CC('0 to C to 15')),
  R('2D NR', 'AUTO', ['AUTO', 'OFF', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.', 17),
  R('3D NR', 'Standard', ['Off', 'Low', 'Standard', 'Highest', 'Auto'], 'Noise reduction across pictures.', 17),
  R('Image Mode', '', ['Mode 1', 'Mode 2', 'Mode 3', 'Mode 4', 'Mode 5', 'Mode 6', 'Self-defined'], 'The look of the picture. Self-defined opens the settings below; the web page calls it Custom.', 17),
  R('Image Mode Load', 'ENTER', 0, 'Copies the settings of the chosen mode to Custom.', 17, { ...IM, x: 'Press the middle button.' }),
  ...[['Brightness', 'Brightness of the picture.', '0 to C to 25'], ['Contrast', 'Difference between light and dark.', '0 to C to 25'], ['Saturation', 'Strength of the colours.', '0 to C to 25']].map(([n, w, r]) => R(n, 'C', 0, w, 17, { ...IM, ...CC(r) })),
  R('Black Level', 'Off', ['Off', 'Type 1', 'Type 2', 'Type 3', 'Type 4', 'Type 5'], 'How dark the black parts are.', 17, IM),
  R('Gamma', 'C', 0, 'Brightness of the middle tones.', 17, { ...IM, ...CC('0 to C to 3') }), R('Skin Tone', 'C', 0, 'Colour of skin.', 17, CC('0 to C to 5'))] },
 'Pan Tilt Zoom': { p: 17, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.', 17),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 17, { ...LIM, x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 17, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 17, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 17, { ...LIM, x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.', 17), R('Tilt Flip', 'Off', oo, 'Reverses up and down.', 17),
  R('Preset Speed', '', 0, 'How fast the camera moves to a preset.', 17, { x: 'Range: 5 to 300 deg/sec. The manual marks no factory setting.' }),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the pan and tilt speed with the zoom position.', 17),
  R('Zoom Limit', 'x1', num(1, 20).map(v => 'x' + v), 'The limit of the zoom ratio.', 17)] },
 'D-Effect': { p: 17, rows: [R('Mirror', 'OFF', ['OFF', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.', 17)] },
 'Auto Focus': { p: 18, rows: [
  R('AF Sensitivity', 'Mid', ['Low', 'Mid', 'High'], 'How fast the autofocus reacts.', 18), R('AF Frame', 'All Area', ['Center Area', 'All Area'], 'The part of the picture that the autofocus looks at.', 18),
  R('Zoom Tracking', 'Off', oo, 'Focuses by itself after a zoom, in manual focus.', 18), R('PTZ Assist', 'Off', oo, 'Uses autofocus in manual mode too.', 18), R('Preset AF', 'Off', oo, 'Focuses after the camera has gone to a preset.', 18), R('Smart AF', 'Off', oo, 'Focuses mainly on faces.', 18)] },
 'Ethernet': { p: 18, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.', 18, { x: 'Press the middle button to apply.' }),
  R('IP Address', '192.168.100.150', 0, 'Address of the camera.', 18, { need: ['DHCP', ['Off']], x: 'Press the middle button. Pick a part with up and down, and change it with left and right or the numbers.' }), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', 18, { need: ['DHCP', ['Off']] }), R('Gateway', '192.168.100.254', 0, 'Address of the router.', 18, { need: ['DHCP', ['Off']] })] },
 'Audio': { p: 18, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.', 18), R('Audio Enable', 'Off', oo, 'Switches the sound on.', 18), R('Audio Volume', 'C', 0, 'Volume of the sound.', 18, CC('0 to C to 10')), R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.', 18), R('Audio Delay Time(ms)', '-1', 0, 'Length of the delay.', 18, { need: ['Audio Delay', ['On']], x: 'Range: -1 to -500 ms.' }),
  R('Encode Sample Rate', '48 KHz(AAC)', ['48 KHz(AAC)', '44.1 KHz(AAC)', '16 KHz(AAC)', '16 KHz(G.711)', '8 KHz(G.711)'], 'Kind of sound compression and samples per second. SDI needs 48 KHz.', 18, { pn: 'The VC-A51PN has only the first two.' })] },
 'System': { p: 18, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.', 18), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.', 18), R('Tally Lamp', 'On', oo, 'Lets control commands switch the tally light. With Off, commands do nothing.', 18), R('Language', 'English', ['English', 'Chinese'], 'Language of the menu.', 18),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.', 19),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller: for a joystick. Encoder: for a tracking system.', 19),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 19),
  R('Protocol', 'VISCA', ['VISCA', 'Pelco D'], 'Control language for RS-232 and RS-422.', 19), R('Pelco D Address', '1', num(1, 255), 'Camera number for Pelco D.', 19, { need: ['Protocol', ['Pelco D']] }),
  R('Output Mode', '1080p 60', ['1080p 60', '1080p 59.94', '1080p 50', '1080p 30', '1080p 29.97', '1080p 25', '1080i 60', '1080i 59.94', '1080i 50', '720p 60', '720p 59.94', '720p 50'], 'Resolution and frame rate of the outputs.', 19),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 19), R('FW Upgrade', 'Off', oo, 'The manual lists this without a word of explanation.', 19)] },
 'Status': { p: 19, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.', 19)] }
} };
}
