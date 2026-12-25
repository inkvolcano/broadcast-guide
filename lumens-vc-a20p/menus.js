/* On-screen menu of the VC-A20P, from the table on pages 19 to 24 of the user manual. d = factory setting, bold and underlined in the manual. No o: the manual does not explain the letter in the range, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], S6 = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), F = 'F1.8,F2.1,F2.5,F3.0,F3.6,F4.3,F5.1,F6.1,F7.2,F8.6,F10.2,F12.1,F14.4,F17,F20.4'.split(','), dB = (a, b) => { const o = []; for (let i = a; i <= b; i += 2) o.push(i + ' dB'); return o; }, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, sh50 = 'In the 50 and 25 formats the list differs a little and the factory setting is 1/50.', CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), LIM = { need: ['Pan/Tilt Limit', ['On']] }, M6 = ['Mode 1', 'Mode 2', 'Mode 3', 'Mode 4', 'Mode 5', 'Mode 6'];
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A20P-Installation%20Manual-English-2018-1122.pdf', off: 0, p: { remote: 18, menu: 19, ir: 38, led: 7, limit: 23 }, webp: 30, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 19, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board', 'Smooth Auto'], 'Who sets the brightness: the camera, or you.', 19),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.', 19),
  R('Exposure Comp. Level', '0', num(-6, 5), 'How much lighter or darker.', 19, { need: ['Exposure Comp.', ['On']] }),
  R('Shutter Pri', '1/60', S6, 'Shutter time that you choose. The camera sets the rest.', 19, { need: ['Mode', ['Shutter Pri']], pn: sh50 }),
  R('Iris Pri', 'F1.8', F, 'Opening of the lens that you choose. The camera sets the rest.', 20, { need: ['Mode', ['Iris Pri']] }),
  R('Manual Gain', '0 dB', dB(0, 30), 'Electronic amplification. More gain gives a lighter picture.', 20, { need: ['Mode', ['Manual']] }),
  R('Manual Speed', '1/60', S6, 'Shutter time in Manual.', 20, { need: ['Mode', ['Manual']], pn: sh50 }),
  R('Manual Iris', 'F1.8', F, 'Opening of the lens in Manual.', 21, { need: ['Mode', ['Manual']] }),
  R('Gain Limit', '30 dB', dB(8, 30), 'The most gain that the camera may use by itself.', 21),
  R('Iris Limit', 'F1.8', F, 'The limit of the iris.', 21),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.', 21)] },
 'White Balance': { p: 22, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K', 'WideAuto'], 'Matches the colours to the light. Auto works from 4000K to 7000K, ATW from 1700K to 10000K, WideAuto from 3000K to 7000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.', 22),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 22, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 22, { need: ['Mode', ['Manual']], ...CC('0 to C to 128') }), R('Manual Blue', 'C', 0, 'More or less blue.', 22, { need: ['Mode', ['Manual']], ...CC('0 to C to 128') })] },
 'Picture': { p: 22, rows: [
  R('Picture effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.', 22),
  R('Sharpness', 'C', 0, 'How hard the edges look.', 22, CC('0 to C to 15')),
  R('2D NR', 'Auto', ['Auto', 'Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.', 22),
  R('3D NR', 'Low', ['Off', 'Low', 'Typ', 'Max', 'Auto'], 'Noise reduction across pictures.', 22),
  R('Image Mode', 'Mode 2', [...M6, 'Custom'], 'The look of the picture. Custom opens the settings below.', 22),
  R('Image Mode Load', 'Mode 4', M6, 'Copies the settings of the chosen mode to Custom.', 22, IM),
  ...[['Brightness', 'Brightness of the picture.'], ['Contrast', 'Difference between light and dark.']].map(([n, w]) => R(n, 'C', 0, w, 22, { ...IM, ...CC('0 to C to 25') })),
  R('Saturation', 'C', 0, 'Strength of the colours.', 23, { ...IM, ...CC('0 to C to 25') }),
  R('Black Level', 'Off', ['Off', 'Type 1', 'Type 2', 'Type 3', 'Type 4', 'Type 5'], 'How dark the black parts are.', 23, IM),
  R('Gamma', 'C', 0, 'Brightness of the middle tones.', 23, { ...IM, ...CC('0 to C to 3') }),
  R('Skin Tone', 'C', 0, 'Colour of skin.', 23, { ...IM, ...CC('0 to C to 5') })] },
 'Pan Tilt Zoom': { p: 23, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.', 23),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 23, { ...LIM, x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 23, { ...LIM, x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', 23, { ...LIM, x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 23, { ...LIM, x: 'Range: -30 to 0.' })] },
 'D-Effect': { p: 23, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling.', 23)] },
 'Auto Focus': { p: 23, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts. High or Middle for fast subjects, Low in the dark or when the light changes.', 23),
  R('AF speed', 'Normal', ['Fast', 'Normal'], 'How fast the lens then focuses. Normal gives the calmest picture.', 23),
  R('AF Frame', 'Full Frame', ['Full Frame', 'Center'], 'The part of the picture that the autofocus looks at.', 23)] },
 'Ethernet': { p: 23, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.', 23, { x: 'Press the middle button to apply.' }),
  R('IP Address', '192.168.100.150', 0, 'Address of the camera.', 23, { need: ['DHCP', ['Off']], x: 'Press the middle button, pick a part with left and right and type the number.' }), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', 23, { need: ['DHCP', ['Off']] }), R('Gateway', '192.168.100.254', 0, 'Address of the router. Pages 16 and 17 give 192.168.100.1 as the factory setting, the menu table gives this one.', 23, { need: ['DHCP', ['Off']] })] },
 'System': { p: 23, rows: [
  R('C-Video', 'NTSC SQ', ['NTSC LB', 'NTSC CP', 'NTSC SQ', 'PAL LB', 'PAL CP', 'PAL SQ'], 'Kind of picture on the yellow output C-VIDEO OUT. The manual does not explain LB, CP and SQ.', 23),
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.', 23),
  R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.', 23),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.', 24),
  R('Output Mode', '1080p/60', ['1080p/60', '1080p/59.94', '1080p/50', '1080p/30', '1080p/29.97', '1080p/25', '1080i/60', '1080i/59.94', '1080i/50', '720p/60', '720p/59.94', '720p/50'], 'Resolution and frame rate of the output.', 24),
  R('Protocol', 'Protocol V', ['Protocol V', 'Protocol PD'], 'Control language. V is VISCA, PD is Pelco D.', 24),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 24),
  R('FW Upgrade', 'Off', oo, 'For an update of the software in the camera.', 24)] },
 'Status': { p: 24, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.', 24)] }
} };
}
