/* On-screen menu of the VC-BC301P, from the table on pages 7 to 11 of the user manual (English, June 2023). d = factory setting, bold and underlined in the manual. */
{
const oo = ['On', 'Off'], sh = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), db = (a, b) => { const o = []; for (let i = a; i <= b; i += 3) o.push(i + ' dB'); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), CC = r => ({ x: `Range: ${r}. The manual does not explain the letter.` }), md = (a, ...b) => ({ need: [a, b] }), IM = md('Image Mode', 'Custom'), S50 = { pn: 'In the 50 and 25 modes the times are a little different: 1/50 takes the place of 1/60.' }, KEY = { x: 'Press the middle button to change it. The up and down arrows choose the part, and the left and right arrows or the number keys change it.' };
window.LUM = { url: 'https://www.mylumens.com/Download/VC-BC301P-User%20Manual-English-2023-0629.pdf', off: 1, box: 1, p: { remote: 6, menu: 7, web: 17 }, pan: [-51, 51], tilt: [-28, 28], menu: {
 'Exposure': { p: 7, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 7, { ...md('Exposure Comp.', 'On'), ...CC('-5 to C to 5') }),
  R('Spot Light', 'Off', oo, 'The manual lists this setting without an explanation. The place is set with Spot Light Position.'),
  R('Spot Light Position', '', 0, 'The place of the spot.', 7, { ...md('Spot Light', 'On'), x: 'Range: X 0 to 6 and Y 0 to 4.' }),
  R('Shutter Pri', '1/60', sh, 'Shutter time that you choose. The camera sets the rest.', 7, { ...md('Mode', 'Shutter Pri'), ...S50 }),
  R('Manual Gain', '0 dB', db(0, 45), 'Electronic amplification. More gain gives a lighter picture.', 8, md('Mode', 'Manual')),
  R('Manual Speed', '', sh, 'Shutter time in Manual. The manual marks no factory setting.', 8, { ...md('Mode', 'Manual'), ...S50 }),
  R('Gain Limit', '45 dB', db(9, 45), 'The most gain that the camera may use by itself.', 8),
  R('WDR', 'Disable', ['Disable', '1', '2', '3'], 'For a picture with very bright and very dark parts.', 8)] },
 'White Balance': { p: 9, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp'], 'Matches the colours to the light. Auto works from 4000K to 7000K and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 9, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 9, { ...md('Mode', 'Manual'), ...CC('0 to C to 128') }), R('Manual Blue', 'C', 0, 'More or less blue.', 9, { ...md('Mode', 'Manual'), ...CC('0 to C to 128') })] },
 'Picture': { p: 9, rows: [
  R('Picture effect', 'Disable', ['Disable', 'Neg', 'B & W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 9, CC('0 to A to 14')),
  R('2D NR', '1', ['Disable', '1', '2', '3'], 'Noise reduction within one picture.'), R('3D NR', 'Typ', ['Disable', 'Low', 'Typ', 'Max'], 'Noise reduction across pictures.'),
  R('Image Mode', 'Default', ['Default', 'Custom'], 'The look of the picture. Custom opens the settings below.'),
  R('Image Mode Load', 'ENTER', 0, 'Reads the settings of the image mode and copies them to Custom.', 9, { ...IM, x: 'Press the middle button.' }),
  ...[['Brightness', 'Brightness of the picture.', '0 to A to 15'], ['Hue', 'Shifts all colours.', '0 to A to 15'], ['Saturation', 'Strength of the colours.', '0 to A to 15'], ['Gamma', 'Brightness of the middle tones.', '0 to A to 3']].map(([n, w, r]) => R(n, 'A', 0, w, 9, { ...IM, ...CC(r) }))] },
 'Pan Tilt Zoom': { p: 9, rows: [
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Zoom Mode', 'Digital Zoom', ['Clear Image Zoom', 'Digital Zoom'], 'The manual lists both without an explanation. The maker’s product page gives 12 times digital zoom, and a pixel zoom of 2 times in 1080p and 3 times in 720p.', 10)] },
 'D-Effect': { p: 10, rows: [R('Mirror', 'Disable', ['Disable', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture, turns it upside down, or both.')] },
 'Ethernet': { p: 10, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Choose with the left and right arrows and press the middle button.'),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', 10, KEY), R('Subnet Mask', '255.255.255.0', 0, 'Size of the network.', 10, KEY), R('Gateway', '192.168.100.254', 0, 'Address of the router.', 10, KEY)] },
 'Audio': { p: 10, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.'), R('Audio Enable', 'Off', oo, 'Switches the sound on.'), R('Audio Volume', 'A', 0, 'Volume of the sound.', 10, CC('0 to A to 10')),
  R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.'), R('Audio Delay Time (ms)', '', 0, 'Length of the delay.', 10, { x: 'Range: -1 to -500 ms.' }),
  R('Encode Type', 'AAC', ['AAC', 'G.711'], 'How the sound is compressed.'), R('Encode Sample Rate', '48 KHz(AAC)', ['48 KHz(AAC)', '44.1 KHz(AAC)', '16 KHz(AAC)', '16 KHz(G.711)', '8 KHz(G.711)'], 'Samples per second.', 11)] },
 'System': { p: 11, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote.'), R('Tally Lamp', 'On', oo, 'Lets the tally light work.'), R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.'),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Which part of the picture the camera shows after switching on: the last one, or the first preset.'),
  R('Output Mode', '', ['3840x2160/59.94p', '3840x2160/50p', '3840x2160/29.97p', '3840x2160/25p', '1080p/59.94', '1080p/50', '1080p/29.97', '1080p/25', '720p/59.94', '720p/50', '720p/29.97', '720p/25', '1080i/59.94', '1080i/50'], 'Resolution and frame rate of the output. The table marks no factory setting.'),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 11, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
