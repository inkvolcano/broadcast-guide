/* On-screen menu of the VC-A71P and VC-A71PN, from the table on pages 18 to 28 of the user manual (English, 1.9). d = factory setting, bold in the manual. No o: the manual does not explain the letter in the range, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], up = 'Works only with Exposure Mode on ', S6 = '1/10000,1/5000,1/3000,1/2500,1/2000,1/1500,1/1000,1/725,1/500,1/350,1/250,1/180,1/120,1/100,1/90,1/60,1/30,1/15,1/8,1/4,1/2,1/1'.split(','), F = 'F1.6,F2,F2.2,F2.7,F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11,F13,F16,F18'.split(',').concat('Off'), dB = (a, b) => { const o = []; for (let i = a; i <= b; i += 3) o.push(i + ' dB'); return o; }, num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; };
const R = (n, d, o, w, p, x) => ({ n, d, ...(o ? { o } : {}), w, ...(p ? { p } : {}), ...x }), IM = { need: ['Image Mode', ['Custom']] }, PN = { pn: 'On the VC-A71PN, switch NDI|HX off first.' }, sh50 = 'In the 50 and 25 formats the list differs a little and the factory setting is 1/50.', AB = r => ({ x: `Range: ${r}. The manual does not explain the letter.` });
window.LUM = { url: 'https://www.mylumens.com/Download/VC-A71P_A71PN-User_Manual-English_1_9.pdf', off: 1, p: { remote: 17, menu: 18, ir: 50, led: 7, limit: 22 }, call: 17, webp: 34, pan: [-170, 170], tilt: [-30, 90], menu: {
 'Exposure': { p: 18, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual'], 'Who sets the brightness: the camera, or you.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', 18, { need: ['Exposure Comp.', ['On']], ...AB('-5 to C to 5') }),
  R('Spot Light', 'Off', oo, 'Switches Spot Light on.'),
  R('Spot Light Position', '', 0, 'Place of the spot in the picture.', 18, { need: ['Spot Light', ['On']], x: 'Range: X 0 to 6, Y 0 to 4. The manual gives no factory setting.' }),
  R('Shutter Pri', '1/60', S6, 'Shutter speed. ' + sh50, 18, { need: ['Mode', ['Shutter Pri']] }),
  R('Iris Pri', 'F2.2', F, 'Opening of the lens. A lower number lets in more light.', 19, { need: ['Mode', ['Iris Pri']] }),
  R('Manual Gain', '0 dB', dB(0, 45), 'Electronic amplification. More gain gives a lighter picture.', 19, { need: ['Mode', ['Manual']] }),
  R('Manual Speed', '1/60', S6, 'Shutter speed, set by hand. ' + sh50, 19, { need: ['Mode', ['Manual']] }),
  R('Manual Iris', 'F2.2', F, 'Opening of the lens, set by hand.', 20, { need: ['Mode', ['Manual']] }),
  R('Gain Limit', '45 dB', dB(9, 45), 'The highest gain that the camera may use.', 20),
  R('Iris Limit', 'F2.2', 'F2.2,F2.7,F3.2,F3.8,F4.5,F5.4,F6.3,F7.8,F9,F11'.split(','), 'The limit of the iris.', 21),
  R('WDR', 'Off', ['Off', '1', '2', '3'], 'Wide dynamic range, for a picture with very bright and very dark parts.', 21),
  R('Smart AE', 'Off', oo, 'Smart exposure. Works only when SMART AF is on, under Auto Focus.', 21)] },
 'White Balance': { p: 21, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp', '3000K', '4300K', '5000K', '6500K', '8000K'], 'Matches the colours to the light. Auto works from 4000 to 7000 K. Indoor is 3200 K, Outdoor 5800 K and Sodium Lamp 2800 K. One Push WB and ATW work from 1700 to 10000 K.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', 21, { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', 21, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') }),
  R('Manual Blue', 'C', 0, 'More or less blue.', 21, { need: ['Mode', ['Manual']], ...AB('0 to C to 128') })] },
 'Picture': { p: 21, rows: [
  R('Picture Effect', 'Off', ['Off', 'Neg', 'B & W'], 'A negative or a black and white picture.'),
  R('Sharpness', 'A', 0, 'How hard the edges look.', 21, AB('0 to A to 14')),
  R('2D NR', '1', ['Off', '1', '2', '3'], 'Noise reduction within one picture.', 22),
  R('3D NR', 'Typ', ['Off', 'LOW', 'Typ', 'Max'], 'Noise reduction across pictures.', 22),
  R('Image Mode', 'Standard', ['Standard', 'LED Mode', 'Custom'], 'The look of the picture. Custom opens the settings below.', 22),
  R('Image Mode Load', 'ENTER', 0, 'Copies the settings of the chosen Image Mode to Custom.', 22, { ...IM, x: 'Press the middle button.' }),
  R('Brightness', 'A', 0, 'Brightness of the picture.', 22, { ...IM, ...AB('0 to A to 15') }), R('Hue', 'A', 0, 'Colour shade of the picture.', 22, { ...IM, ...AB('0 to A to 15') }), R('Saturation', 'A', 0, 'Strength of the colours.', 22, { ...IM, ...AB('0 to A to 15') }),
  R('Gamma', '3', num(0, 3), 'Brightness of the middle tones.', 22, IM),
  R('Black Level', 'Auto', 0, 'Brightness of the dark parts.', 22, { x: 'Range: 0 to Auto to 10.' })] },
 'Pan Tilt Zoom': { p: 22, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits for turning and tilting on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', 22, { x: 'Range: 0 to 170.' }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', 22, { x: 'Range: -170 to 0.' }), R('Tilt UP Limit', '90', 0, 'How far the camera may tilt up.', 22, { x: 'Range: 0 to 90.' }), R('Tilt Down Limit', '-30', 0, 'How far the camera may tilt down.', 22, { x: 'Range: -30 to 0.' }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', '160 deg/sec', [5, 25, 50, 80, 120, 160, 200, 300].map(x => x + ' deg/sec'), 'How fast the camera moves to a preset.', 23),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the speed of turning and tilting with the zoom position.', 23),
  R('Preset Mode', 'Default', ['Default', 'PTZ Setting'], 'What a preset brings back. Default: position, zoom, focus and picture settings. PTZ Setting: only position, zoom and focus.', 23),
  R('D-Zoom Limit', 'x1', num(1, 12).map(x => 'x' + x), 'The most digital zoom. It does not work in 3840 x 2160 at 59.94 or 50.', 23),
  R('PTZ Motion Sync', 'Off', oo, 'For moves to a preset: pan, tilt and zoom in step. The camera uses the preset speed, but may change it.', 23)] },
 'D-Effect': { p: 23, rows: [R('Mirror / Flip', 'Off', ['Off', 'MIRROR', 'Flip', 'Mirror + Flip'], 'Mirrors the picture or turns it upside down.')] },
 'Auto Focus': { p: 23, rows: [
  R('AF Sensitivity', 'Middle', ['LOW', 'Middle', 'High'], 'How fast the autofocus reacts.'),
  R('AF Frame', 'Auto', ['Center Area', 'Full Area', 'Auto'], 'The part of the picture that the autofocus looks at.', 24),
  R('Zoom Tracking', '', ['Manual', 'Curve Tracking', 'Zoom Tracking'], 'What the focus does while you zoom. Works only in manual focus. The manual marks no factory setting.', 24),
  R('PTZ Assist', 'Off', oo, 'Focuses once after a move of the camera. Works only in manual focus.', 24),
  R('SMART AF', 'Off', oo, 'Focuses mainly on faces.', 24)] },
 'Ethernet': { p: 24, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Press the middle button to apply.'),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', 24, { x: 'Press the middle button, choose a part with up and down, and change it with left and right or the numbers. This copy does not change it.' }), R('Subnet Mask', '255.255.255.0', 0, 'Size of the network.', 25), R('Gateway', '192.168.100.254', 0, 'Address of the router.', 25)] },
 'Audio': { p: 25, rows: [
  R('Audio In', 'Line In', ['Line In', 'Mic In'], 'What is connected to the audio input.'), R('Audio Enable', 'Off', oo, 'Switches the sound in the outputs on.'), R('Audio Volume', 'A', 0, 'Volume of the sound.', 25, AB('0 to A to 10')),
  R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.', 25, PN), R('Audio Delay Time(ms)', '-1', 0, 'Length of the delay.', 25, { ...PN, x: 'Range: -1 to -500 ms.' }),
  R('Encode Type', 'AAC', ['AAC', 'G.711'], 'How the sound of the stream is compressed.', 25, PN), R('Encode Sample Rate', '48 KHz (AAC)', ['48 KHz (AAC)', '44.1 KHz (AAC)', '16 KHz (AAC)', '16 KHz (G.711)', '8 KHz (G.711)'], 'Samples per second. SDI carries only 48 kHz.', 25, PN)] },
 'System': { p: 26, rows: [
  R('Prompt', 'Off', oo, 'Shows messages on the picture.'), R('IR Receive', 'On', oo, 'Off: the camera ignores the remote. Switch the camera off and on to use the remote again.'),
  R('Tally Lamp', 'Off', oo, 'Lets the tally light work.'), R('Tally CMMD Mode', '', ['Normal', 'Link'], 'What a control command does to the tally light. Normal: the light works only when Tally Lamp is on, and starts dark. Link: a command also switches Tally Lamp on, and the light starts red. The manual marks no factory setting.'),
  R('Language', 'English', ['English', 'Chinese'], 'Language of the menu. This copy stays in English.'),
  R('Initial Position', 'Last Memory', ['Last Memory', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.', 27),
  R('Control Device', 'Controller', ['Encoder', 'Controller'], 'Controller is for a joystick, Encoder for a tracking system.', 27),
  R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.', 27),
  R('Control Port', 'RS-232', ['RS-232', 'RS-422'], 'The serial connection that you use.', 27), R('Protocol', 'VISCA', ['VISCA', 'Pelco D'], 'The language of the control signal.', 27), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Use the same speed on the controller.', 27),
  R('VISCA Address', '0', num(0, 7), 'Number of the camera for VISCA. With 0, the camera gets its number by itself.', 27, { need: ['Protocol', ['VISCA']] }), R('PELCO D Address', '1', num(1, 255), 'Number of the camera for Pelco D.', 27, { need: ['Protocol', ['Pelco D']] }),
  R('Output Mode', '3840 x 2160/59.94p', ['3840 x 2160/59.94p', '3840 x 2160/50p', '3840 x 2160/29.97p', '3840 x 2160/25p', '1080p/59.94', '1080p/50', '1080p/29.97', '1080p/25', '720p/59.94', '720p/50', '720p/29.97', '720p/25', '1080i/59.94', '1080i/50'], 'Resolution and frame rate of the outputs.', 28, { pn: 'The VC-A71PN has no 720p/29.97 and 720p/25. With 1080i, NDI sends 1080p.' }),
  R('Color Space', '', ['Standard Profile', 'rec.709', 'BT.2020'], 'The colour standard. The manual marks no factory setting.', 28, { pn: 'The VC-A71PN does not have this setting.' }),
  R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.', 28)] },
 'Status': { p: 28, rows: [R('Status', '', 0, 'Shows the present settings of the camera.', 28, { x: 'The manual does not picture it.' })] }
} };
}
