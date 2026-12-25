/* On-screen menu of the VC-B20D, from the table on pages 16 to 22 of the manual. d = factory setting, bold and underlined in the manual. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, sh = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), ir = 'F2.8,F4,F5.6,F8,F11,F16'.split(','), db = (a, b) => { const o = []; for (let i = a; i <= b; i += 2) o.push(i + ' dB'); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), md = (a, ...b) => ({ need: [a, b] }), IM = md('Image Mode', 'Custom'), LIM = md('Pan/Tilt Limit', 'On'), S50 = { pn: 'In the 50 and 25 modes the times are a little different: the default is then 1/50.' };
window.LUM = { url: 'https://www.mylumens.com/Download/VC-B20D%2CV01-Installation%20Manual-English-2017-0202.pdf', off: 1, p: { remote: 15, menu: 16, ir: 27, led: 8, limit: 21 }, pan: [-100, 100], tilt: [-30, 30], menu: {
 'Exposure': { p: 16, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', '0', num(-6, 4), 'How much lighter or darker.', 16, md('Exposure Comp.', 'On')),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position.', 16, md('Mode', 'Full Auto', 'Shutter Pri')),
  R('Spot Light Position', '', 0, 'The place of the spot.', 16, { ...md('Spot Light', 'On'), x: 'Range: X 0 to 8 and Y 0 to 6.' }),
  R('Shutter Pri', '1/60', sh, 'Shutter time that you choose. The camera sets the rest.', 16, { ...md('Mode', 'Shutter Pri'), ...S50 }),
  R('Iris Pri', 'F2.8', ir, 'Opening of the lens that you choose. The camera sets the rest.', 17, md('Mode', 'Iris Pri')),
  R('Manual Gain', '0 dB', db(0, 30), 'Electronic amplification. More gain gives a lighter picture.', 17, md('Mode', 'Manual')),
  R('Manual Speed', '1/60', sh, 'Shutter time in Manual.', 18, { ...md('Mode', 'Manual'), ...S50 }),
  R('Manual Iris', 'F2.8', ir, 'Opening of the lens in Manual.', 18, md('Mode', 'Manual')),
  R('Gain Limit', '30 dB', db(8, 30), 'The most gain that the camera may use by itself.', 19),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.', 19)] },
 'White Balance': { p: 19, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', '3000K', '4300K', '5000K', '6500K', '8300K', 'Wide Auto', 'Sodium Lamp'], 'Matches the colours to the light.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 19, { x: 'Press the middle button.' }),
  R('Manual B Gain', 'C', 0, 'More or less blue.', 19, { ...md('Mode', 'Manual'), ...CC('0 to C to 60') }), R('Manual R Gain', 'C', 0, 'More or less red.', 20, { ...md('Mode', 'Manual'), ...CC('0 to C to 60') })] },
 'Picture': { p: 20, rows: [
  R('Picture effect', 'Off', ['Off', 'Neg', 'B&W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 20, CC('1 to A to 16')),
  R('2D NR', 'Auto', ['Auto', 'Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.'), R('3D NR', 'Low', ['Off', 'Low', 'Typ', 'Max', 'Auto'], 'Noise reduction across pictures.'),
  R('Image Mode', 'Mode5', ['Mode1', 'Mode2', 'Mode3', 'Mode4', 'Mode5', 'Mode6', 'Custom'], 'The look of the picture. Custom opens the settings below.'),
  R('Image Mode Load', 'Mode1', ['Mode1', 'Mode2', 'Mode3', 'Mode4', 'Mode5', 'Mode6'], 'Copies the settings of a mode to Custom.', 20, IM),
  ...[['Saturation', 'Strength of the colours.', '0 to A to 25', 20], ['Hue', 'Shifts all colours.', '0 to A to 14', 20], ['Gamma', 'Brightness of the middle tones.', '0 to A to 3', 21], ['Skin Tone', 'Colour of skin.', '1 to A to 5', 21], ['Brightness', 'Brightness of the picture.', '0 to A to 14', 21], ['Contrast', 'Difference between light and dark.', '0 to A to 14', 21]].map(([n, w, r, p]) => R(n, 'A', 0, w, p, { ...IM, ...CC(r) })),
  R('Black Level', 'Off', ['Off', 'Type 1', 'Type 2', 'Type 3'], 'How much you see in the dark parts.', 21, IM)] },
 'Pan Tilt Zoom': { p: 21, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '100', 0, 'How far the camera may turn to the right.', 21, { ...LIM, x: 'Range: 0 to 100.' }), R('Pan Left Limit', '-100', 0, 'How far the camera may turn to the left.', 21, { ...LIM, x: 'Range: -100 to 0.' }), R('Tilt UP Limit', '30', 0, 'How far the camera may look up.', 21, { ...LIM, x: 'Range: 0 to 30.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 21, { ...LIM, x: 'Range: -30 to 0.' }),
  R('D-Zoom Limit', 'x1', num(1, 12).map(v => 'x' + v), 'The limit of the digital zoom.')] },
 'D-Effect': { p: 21, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both.')] },
 'Auto Focus': { p: 21, rows: [R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts.'), R('AF speed', 'Normal', ['Fast', 'Normal'], 'How fast the lens then focuses. With Normal the picture may not flicker.'), R('AF Frame', 'Full Frame', ['Full Frame', 'Center'], 'The part of the picture that the autofocus looks at.', 22)] },
 'System': { p: 22, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'),
  R('Output Mode', '1920x1080/60p', ['1920x1080/60p', '1920x1080/50p', '1920x1080/30p', '1920x1080/25p', '1280x720/60p', '1280x720/50p', '1280x720/30p', '1280x720/25p'], 'Resolution and frame rate of the DVI output.'),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 22, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
