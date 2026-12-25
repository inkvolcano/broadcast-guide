/* On-screen menu of the VC-B30U, from the table on pages 18 to 24 of the manual. d = factory setting, bold and underlined in the manual. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, sh = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), ir = 'F1.8,F2.5,F3.6,F5.1,F7.2,F10,F14,F20'.split(','), db = (a, b) => { const o = []; for (let i = a; i <= b; i += 2) o.push(i + ' dB'); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), md = (a, ...b) => ({ need: [a, b] }), LIM = md('Pan/Tilt Limit', 'On'), S50 = { pn: 'In the 50 and 25 modes the times are a little different: the default is then 1/50.' };
window.LUM = { url: 'https://www.mylumens.com/Download/VC-B30U-Installation%20Manual-English-2023-0214.pdf', off: 1, p: { remote: 17, menu: 18, ir: 29, led: 8, limit: 23 }, pan: [-100, 100], tilt: [-30, 30], menu: {
 'Exposure': { p: 18, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Smooth Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'On', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 18, { ...md('Exposure Comp.', 'On'), ...CC('-6 to C to 4') }),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position.', 18, md('Mode', 'Full Auto', 'Shutter Pri')),
  R('Spot Light Position', '', 0, 'The place of the spot.', 18, { ...md('Spot Light', 'On'), x: 'Range: X 0 to 8 and Y 0 to 6.' }),
  R('Shutter Pri', '1/60', sh, 'Shutter time that you choose. The camera sets the rest.', 18, { ...md('Mode', 'Shutter Pri'), ...S50 }),
  R('Iris Pri', 'F1.8', ir, 'Opening of the lens that you choose. The camera sets the rest.', 19, md('Mode', 'Iris Pri')),
  R('Manual Gain', '0 dB', db(0, 30), 'Electronic amplification. More gain gives a lighter picture.', 20, md('Mode', 'Manual')),
  R('Manual Speed', '1/60', sh, 'Shutter time in Manual.', 20, { ...md('Mode', 'Manual'), ...S50 }),
  R('Manual Iris', 'F1.8', ir, 'Opening of the lens in Manual.', 21, md('Mode', 'Manual')),
  R('Gain Limit', '30 dB', db(8, 30), 'The most gain that the camera may use by itself.', 21),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.', 21)] },
 'White Balance': { p: 22, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8300K', 'WideAuto'], 'Matches the colours to the light. Auto works from 4000K to 7000K, ATW from 1700K to 10000K and WideAuto from 3000K to 7000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K. The table writes 8300K in one column and 8000K in the other.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 22, { x: 'Press the middle button.' }),
  R('Manual R Gain', 'C', 0, 'More or less red.', 22, { ...md('Mode', 'Manual'), ...CC('0 to C to 60') }), R('Manual B Gain', 'C', 0, 'More or less blue.', 22, { ...md('Mode', 'Manual'), ...CC('0 to C to 60') })] },
 'Picture': { p: 22, rows: [
  R('Picture Effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 22, CC('1 to A to 16')),
  R('2D NR', 'Auto', ['Auto', 'Off', '1', '2', '3', '4', '5'], 'Noise reduction within one picture.'), R('3D NR', 'Low', ['Off', 'Low', 'Typ', 'Max', 'Auto'], 'Noise reduction across pictures.', 23),
  ...[['Saturation', 'Strength of the colours.', '0 to A to 25'], ['Hue', 'Shifts all colours.', '0 to A to 14'], ['Gamma', 'Brightness of the middle tones.', '0 to A to 3'], ['Skin Tone', 'Colour of skin.', '1 to A to 5'], ['Brightness', 'Brightness of the picture.', '0 to A to 14'], ['Contrast', 'Difference between light and dark.', '0 to A to 14']].map(([n, w, r]) => R(n, 'A', 0, w, 23, CC(r))),
  R('Black Level', 'Off', ['Off', 'Type 1', 'Type 2', 'Type 3'], 'How much you see in the dark parts.', 23)] },
 'Pan Tilt Zoom': { p: 23, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '100', 0, 'How far the camera may turn to the right.', 23, { ...LIM, x: 'Range: 0 to 100.' }), R('Pan Left Limit', '-100', 0, 'How far the camera may turn to the left.', 23, { ...LIM, x: 'Range: -100 to 0.' }), R('Tilt UP Limit', '30', 0, 'How far the camera may look up.', 23, { ...LIM, x: 'Range: 0 to 30.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', 23, { ...LIM, x: 'Range: -30 to 0.' }),
  R('D-Zoom Limit', 'x1', num(1, 12).map(v => 'x' + v), 'The limit of the digital zoom. The product page says that digital zoom works only on HDMI.'), R('Pan Direction', 'Normal', ['Normal', 'Reverse'], 'Reverses left and right.')] },
 'D-Effect': { p: 23, rows: [R('Mirror', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both.')] },
 'Auto Focus': { p: 24, rows: [R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts.'), R('AF Frame', 'Full Area', ['Full Area', 'Center Area'], 'The part of the picture that the autofocus looks at.')] },
 'System': { p: 24, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset. For the HDMI output.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'),
  R('Privacy Mode', 'Off', oo, 'When you switch the camera off with the remote or the software, the lens turns to the bottom right.'), R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.'),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 24, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
