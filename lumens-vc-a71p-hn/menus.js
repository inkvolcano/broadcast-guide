/* On-screen menu of the VC-A71P-HN, from the table on pages 17 to 20 of the user manual. d = factory setting, bold in the manual. No o: the manual does not explain the letter in the range, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], PAGE = { 18: 'Brightness,Hue,Saturation,Gamma'.split(','), 19: 'Prompt,IR Receive,Tally Lamp,Tally CMMD Mode'.split(','), 20: 'Language,Initial Position,Control Device,Motionless Preset,Control Port,Protocol,Baud Rate,VISCA Address,PELCO D Address,Genlock - Hor. Phase,Output Mode,Color Space,Factory Reset'.split(',') }, page = n => +Object.keys(PAGE).find(k => PAGE[k].includes(n)) || 0, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, IRIS = { x: 'Range: F1.6 to C to F18, and Off. The manual does not explain the letter.' }, SPEED = { x: 'Range: 1/10000 to 1/1 second. The manual marks no factory setting.' };
const R = (n, d, o, w, x) => ({ n, d, ...(o ? { o } : {}), w, ...(page(n) ? { p: page(n) } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, HX = { x: 'Works only with NDI|HX off.' }, AB = r => ({ x: `Range: ${r}. The manual does not explain the letter.` });
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A71P-HN-User%20Manual-English_2024-0315.pdf', off: 0, p: { remote: 16, menu: 17, ir: 41, led: 6, limit: 18 }, call: 16, webp: 22, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 17, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', { need: ['Exposure Comp.', ['On']], ...AB('-5 to C to 5') }),
  R('Spot Light', 'Off', oo, 'Switches Spot Light on.'),
  R('Spot Light Position', '', 0, 'Place of the spot in the picture.', { need: ['Spot Light', ['On']], x: 'Range: X 0 to 6, Y 0 to 4. The manual gives no factory setting.' }),
  R('Shutter Pri', '', 0, 'Shutter speed.', { need: ['Mode', ['Shutter Pri']], ...SPEED }),
  R('Iris Pri', 'C', 0, 'Opening of the lens. A lower number lets in more light.', { need: ['Mode', ['Iris Pri']], ...IRIS }),
  R('Manual Gain', '0', 0, 'Electronic amplification. More gain gives a lighter picture.', { need: ['Mode', ['Manual']], x: 'Range: 0 to 45 dB.' }),
  R('Manual Speed', '', 0, 'Shutter speed, set by hand.', { need: ['Mode', ['Manual']], ...SPEED }),
  R('Manual Iris', 'C', 0, 'Opening of the lens, set by hand.', { need: ['Mode', ['Manual']], ...IRIS }),
  R('Gain Limit', '45 dB', 0, 'The highest gain that the camera may use.', { x: 'Range: 9 to 45 dB.' }),
  R('Iris Limit', 'F2.2', 0, 'The limit of the iris.', { x: 'Range: F2.2 to F11.' }),
  R('WDR', 'Off', ['Off', '1', '2', '3'], 'Wide dynamic range, for a picture with very bright and very dark parts.'),
  R('Smart AE', 'Off', oo, 'Smart exposure. Works only when SMART AF is on, under Auto Focus.')] },
 'White Balance': { p: 17, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K'], 'Matches the colours to the light. Auto works from 4000 to 7000 K. Indoor is 3200 K, Outdoor 5800 K and Sodium Lamp 2800 K. One Push WB and ATW work from 1700 to 10000 K.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', { need: ['Mode', ['Manual']], ...AB('0 to C to 128') }),
  R('Manual Blue', 'C', 0, 'More or less blue.', { need: ['Mode', ['Manual']], ...AB('0 to C to 128') })] },
 'Picture': { p: 17, rows: [
  R('Picture Effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'C', 0, 'How hard the edges look.', AB('0 to C to 14')),
  R('2D NR', '1', ['Off', '1', '2', '3'], 'Noise reduction within one picture.'),
  R('3D NR', 'Typical', ['Off', 'Low', 'Typical', 'Highest'], 'Noise reduction across pictures.'),
  R('Image Mode', 'Default', ['Default', 'Custom'], 'The look of the picture. Custom opens the settings below.'),
  R('Image Mode Load', 'ENTER', 0, 'Copies the settings of the chosen Image Mode to Custom.', { ...IM, x: 'Press the middle button.' }),
  R('Brightness', 'C', 0, 'Brightness of the picture.', { ...IM, ...AB('0 to C to 15') }), R('Hue', 'C', 0, 'Colour shade of the picture.', { ...IM, ...AB('0 to C to 15') }), R('Saturation', 'C', 0, 'Strength of the colours.', { ...IM, ...AB('0 to C to 15') }),
  R('Gamma', '3', num(0, 3), 'Brightness of the middle tones.', IM)] },
 'Pan Tilt Zoom': { p: 18, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits for turning and tilting on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', { x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', { x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may tilt up.', { x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may tilt down.', { x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', '160 deg/sec', [5, 25, 50, 80, 120, 160, 200, 300].map(x => x + ' deg/sec'), 'How fast the camera moves to a preset.'),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the speed of turning and tilting with the zoom position.'),
  R('Preset Mode', 'Default', ['Default', 'PTZ Only'], 'What a preset brings back. Default: position, zoom, focus and picture settings. PTZ Only: only position, zoom and focus.'),
  R('D-Zoom Limit', 'x1', num(1, 12).map(x => 'x' + x), 'The most digital zoom.'),
  R('PTZ Motion Sync', 'Off', oo, 'For moves to a preset: pan, tilt and zoom in step. The camera uses the preset speed, but may change it.')] },
 'D-Effect': { p: 18, rows: [R('Mirror / Flip', 'Off', ['Off', 'Mirror', 'Flip', 'Mirror + Flip'], 'Mirrors the picture or turns it upside down.')] },
 'Auto Focus': { p: 18, rows: [
  R('AF Sensitivity', 'Mid', ['Low', 'Mid', 'High'], 'How fast the autofocus reacts.'),
  R('AF Frame', 'Auto', ['Center Area', 'All Area', 'Auto'], 'The part of the picture that the autofocus looks at.'),
  R('Zoom Tracking', 'Curve Tracking', ['Manual', 'Curve Tracking', 'Zoom Tracking'], 'What the focus does while you zoom. Works only in manual focus.'),
  R('PTZ Assist', 'Off', oo, 'Focuses once after a move of the camera. Works only in manual focus.'),
  R('SMART AF', 'Off', oo, 'Focuses mainly on faces.')] },
 'Ethernet': { p: 19, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Press the middle button to apply.'),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', { x: 'Press the middle button, choose a part with up and down, and change it with left and right or the numbers. This copy does not change it.' }), R('Subnet Mask', '255.255.255.0', 0, 'Size of the network.'), R('Gateway', '192.168.100.254', 0, 'Address of the router.')] },
 'Audio': { p: 19, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.'), R('Audio Enable', 'Off', oo, 'Switches the sound in the outputs on.'), R('Audio Volume', 'C', 0, 'Volume of the sound.', AB('0 to C to 10')),
  R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.', HX), R('Audio Delay Time(ms)', '-1', 0, 'Length of the delay.', { x: 'Range: -1 to -500 ms. Works only with NDI|HX off.' }),
  R('Encode Type', 'AAC', ['AAC', 'G.711'], 'How the sound of the stream is compressed.', HX), R('Encode Sample Rate', '48 KHz (AAC)', ['48 KHz (AAC)', '44.1 KHz (AAC)', '16 KHz (AAC)', '16 KHz (G.711)', '8 KHz (G.711)'], 'Samples per second.', HX)] },
 'System': { p: 19, rows: [
  R('Prompt', 'Off', oo, 'Shows messages on the picture.'), R('IR Receive', 'On', oo, 'Off: the camera ignores the remote. Switch the camera off and on to use the remote again.'),
  R('Tally Lamp', 'Off', oo, 'Lets the tally light work.'), R('Tally CMMD Mode', 'Link', ['General', 'Link'], 'What a control command does to the tally light. General: the light works only when Tally Lamp is on, and starts dark. Link: a command also switches Tally Lamp on, and the light starts red.'),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.'),
  R('Initial Position', 'Last operated', ['Last operated', 'First default position'], 'Where the camera looks after switching on: the last position, or preset 0.'),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller is for a joystick, Encoder for a tracking system.'),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.'),
  R('Control Port', 'RS-232', ['RS-232', 'RS-422'], 'The serial connection that you use.'), R('Protocol', 'VISCA', ['VISCA', 'Pelco D'], 'The language of the control signal.'), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Use the same speed on the controller.'),
  R('VISCA Address', '0', num(0, 7), 'Number of the camera for VISCA. With 0, the camera gets its number by itself.', { need: ['Protocol', ['VISCA']] }), R('PELCO D Address', '1', num(1, 255), 'Number of the camera for Pelco D.', { need: ['Protocol', ['Pelco D']] }),
  R('Genlock - Hor. Phase', 'C', 0, 'Sets the horizontal timing of the picture against the sync signal on G/L IN.', AB('500 to C to -500')),
  R('Output Mode', '3840 x 2160/59.94p', ['3840 x 2160/59.94p', '3840 x 2160/50p', '3840 x 2160/29.97p', '3840 x 2160/25p', '1080p/59.94', '1080p/50', '1080p/29.97', '1080p/25', '720p/59.94', '720p/50', '720p/29.97', '720p/25', '1080i/59.94', '1080i/50'], 'Resolution and frame rate of the outputs.'),
  R('Color Space', 'Standard Profile', ['Standard Profile', 'REC.709', 'BT.2020'], 'The colour standard.'),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 20, rows: [R('Status', '', 0, 'Shows the present settings of the camera.', { x: 'The manual does not picture it.' })] }
} };
}
