/* On-screen menu of the VC-TR60A, from the table on pages 10 to 14 of the user manual. d = factory setting, bold in the manual. No o: the manual gives only a range or does not explain the letter in it, so the value can not be changed in the copy. */
{
const oo = ['On', 'Off'], num = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push(String(i)); return o; }, PAGE = { 11: 'Brightness,Hue,Saturation,Gamma,Sharpness', 12: 'Audio In,Audio Volume,Audio Delay,Audio Delay Time(ms),Encode Sample Rate', 13: 'PIP,PIP Mode Select,PIP Size,PIP Position,Tracking Led Status,Language,Initial Position,Motionless Switch,Motionless Preset,Privacy Mode,Protocol,Baud Rate,VISCA Address', 14: 'USB 4K Mode,Output Source,Output Mode,Factory Reset' }, page = n => +Object.keys(PAGE).find(k => PAGE[k].split(',').includes(n)) || 0;
const R = (n, d, o, w, x) => ({ n, d, ...(o ? { o } : {}), w, ...(page(n) ? { p: page(n) } : {}), ...x }), md = (a, ...b) => ({ need: [a, b] }), IM = md('Image Mode', 'Custom'), LIM = md('Pan/Tilt Limit', 'On'), IPX = md('DHCP', 'Off'), RG = r => ({ x: `Range: ${r}.` }), AB = (r, c) => ({ x: `Range: ${r}. The factory setting is ${c}; the manual does not explain the letter.` });
window.LUM = { url: 'https://www.mylumens.com/Download/VC-TR60A_VC-TR60A%2C%20Dante%20AV-H-User%20Manual-English_1_9.pdf', off: 1, irmenu: 1, p: { remote: 8, menu: 10, ir: 12, led: 3, limit: 11 }, call: 8, rv: 'r31', trk: 1, trig: 'Switches voice tracking on or off. The camera then turns to the person who speaks. On newer remotes the button is called Voice Tracking. (Page 9)', pan: [-170, 170], tilt: [-30, 90],
 sb: 'The light STANDBY is orange and the light POWER is off.', menu: {
 'Exposure': { p: 10, rows: [
  R('Mode', 'Full Auto', ['Full Auto', 'Shutter Pri', 'Iris Pri', 'Manual', 'White Board'], 'Who sets the brightness: the camera, or you.'),
  R('Spot Light', 'Off', oo, 'Sets the exposure on one spot of the picture, which you choose with Spot Light Position. The manual does not explain it further.'),
  R('Spot Light Position', '', 0, 'The place of the spot.', { ...md('Spot Light', 'On'), ...RG('X 0 to 5 and Y 0 to 3') }),
  R('Anti-flicker', 'Off', ['50Hz', '60Hz', 'Off'], 'For LED lights that seem to flicker. Choose the frequency of the mains.'),
  R('Exposure Comp.', 'Off', oo, 'Switches exposure compensation on, to make the picture lighter or darker.'),
  R('Exposure Comp. Level', 'C', 0, 'How much lighter or darker.', { ...md('Exposure Comp.', 'On'), ...AB('-7 to C to 7', 'C') }),
  R('Shutter Speed', '', 0, 'Shutter time.', { ...md('Mode', 'Shutter Pri', 'Manual'), ...RG('1/10000 to 1/1') }),
  R('Iris Level', 'C', 0, 'Opening of the lens.', { ...md('Mode', 'Iris Pri', 'Manual'), ...AB('F1.6 to C to F14, and Off', 'C') }),
  R('Gain Limit', '30 dB', 0, 'The most gain that the camera may use by itself.', RG('8 to 30 dB')),
  R('Gain Level', '0 dB', 0, 'Electronic amplification. More gain gives a lighter picture.', { ...md('Mode', 'Manual'), ...RG('0 to 30 dB') }),
  R('WDR', 'Off', ['Off', '1', '2', '3', '4', '5'], 'For a picture with very bright and very dark parts.')] },
 'White Balance': { p: 10, rows: [
  R('Mode', 'Auto', ['Auto', 'Indoor', 'Outdoor', 'One Push WB', 'ATW', 'Manual', 'Sodium Lamp'], 'Matches the colours to the light. Auto works from 4000K to 7000K, One Push WB and ATW from 1700K to 10000K. Indoor is 3200K, Outdoor 5800K and Sodium Lamp 2800K.'),
  R('One Push Trigger', 'ENTER', 0, 'Measures the white balance once.', { x: 'Press the middle button.' }),
  R('Manual Red', 'C', 0, 'More or less red.', { ...md('Mode', 'Manual'), ...AB('0 to C to 127', 'C') }), R('Manual Blue', 'C', 0, 'More or less blue.', { ...md('Mode', 'Manual'), ...AB('0 to C to 127', 'C') })] },
 'Tracking': { p: 10, rows: [R('Type', 'Voice Tracking', ['Voice Tracking', 'Auto Tracking', 'Auto Framing'], 'What the camera does by itself. Voice Tracking goes to the person who speaks, Auto Tracking follows one person, Auto Framing shows the whole group.')] },
 'Picture': { p: 10, rows: [
  R('2D NR', 'C', 0, 'Noise reduction within one picture.', AB('Off, and 1 to C to 7', 'C')), R('3D NR', 'C', 0, 'Noise reduction across pictures.', AB('Off, and 1 to C to 7', 'C')),
  R('Image Mode', 'Default', ['Default', 'Custom'], 'Custom opens the settings below.'),
  R('Brightness', 'C', 0, 'Brightness of the picture.', { ...IM, ...AB('0 to C to 14', 'C') }), R('Hue', 'C', 0, 'Shifts all colours.', { ...IM, ...AB('0 to C to 14', 'C') }), R('Saturation', 'C', 0, 'Strength of the colours.', { ...IM, ...AB('0 to C to 14', 'C') }), R('Gamma', 'C', 0, 'Brightness of the middle tones.', { ...IM, ...AB('0 to C to 4', 'C') }), R('Sharpness', 'C', 0, 'How hard the edges look.', { ...IM, ...AB('0 to C to 11', 'C') })] },
 'Pan Tilt Zoom': { p: 11, rows: [
  R('Pan/Tilt Limit', 'Off', oo, 'Switches your own limits on.'),
  R('Pan Right Limit', '170', 0, 'How far the camera may turn to the right.', { ...LIM, ...RG('0 to 170') }), R('Pan Left Limit', '-170', 0, 'How far the camera may turn to the left.', { ...LIM, ...RG('-170 to 0') }), R('Tilt UP Limit', '90', 0, 'How far the camera may look up.', { ...LIM, ...RG('0 to 90') }), R('Tilt Down Limit', '-30', 0, 'How far the camera may look down.', { ...LIM, ...RG('-30 to 0') }),
  R('Pan Flip', 'Off', oo, 'Reverses left and right.'), R('Tilt Flip', 'Off', oo, 'Reverses up and down.'),
  R('Preset Speed', '120', ['5', '25', '50', '80', '120'], 'How fast the camera moves to a preset, in degrees per second.'),
  R('PTZ Speed Comp', 'Off', oo, 'Changes the pan and tilt speed with the zoom position.'),
  R('D-Zoom Mode', '', num(1, 8).map(v => 'x' + v), 'The limit of the digital zoom. The manual prints the whole range x1 to x8 in bold, so the factory setting is not clear.')] },
 'D-Effect': { p: 11, rows: [R('Mirror', '', ['Off', 'Mirror', 'Flip', 'Mirror+Flip'], 'Mirrors the picture, turns it upside down, or both. For a camera on the ceiling. The manual marks no clear factory setting.')] },
 'Auto Focus': { p: 11, rows: [
  R('AF Sensitivity', 'Middle', ['Low', 'Middle', 'High'], 'How fast the autofocus reacts. A higher setting is faster.'), R('AF Frame', 'Auto', ['Center', 'Full Frame', 'Auto'], 'The part of the picture that the autofocus looks at: the middle, or the whole picture.')] },
 'Ethernet': { p: 11, rows: [
  R('DHCP', 'On', oo, 'On: the network gives the camera its address. Off: you type an address.'),
  R('IP Address', '192.168.100.100', 0, 'Address of the camera.', IPX), R('Subnet mask', '255.255.255.0', 0, 'Size of the network.', IPX), R('Gateway', '192.168.100.254', 0, 'Address of the router.', IPX)] },
 'Audio': { p: 11, rows: [
  R('Audio Enable', 'Off', oo, 'Switches the sound on.'), R('Audio In', 'Line In', ['Line In'], 'What is connected to the audio input. There is only this one in the menu; the web page also has Dante Channel.'), R('Audio Volume', 'C', 0, 'Volume of the sound.', AB('0 to C to 10', 'C')),
  R('Audio Delay', 'Off', oo, 'Delays the sound when it does not match the picture.'), R('Audio Delay Time(ms)', '-10', 0, 'Length of the delay.', { ...md('Audio Delay', 'On'), ...RG('-10 to -500 ms') }),
  R('Encode Sample Rate', '48 KHz(AAC)', ['48 KHz(AAC)'], 'Samples per second. There is only this one.')] },
 'System': { p: 12, rows: [
  R('Prompt', 'Off', oo, 'Shows short messages in the picture.'), R('IR Receive', 'On', oo, 'Lets the camera listen to the remote. After Off, the remote works again only when you switch the power off and on.'),
  R('IR Select', '1', ['1', '2', '3'], 'Number of the camera for the remote. Camera select on the remote must have the same number.'), R('Tally Lamp', 'Off', oo, 'Switches the tally light on the camera head on. The controller then tells it when to light.'), R('Tally CMMD Mode', 'Link', ['Normal', 'Link'], 'Normal: the lamp and its colour are switched separately. Link: the lamp lights red as soon as it is on, and a colour command also switches it on.'),
  R('PIP', 'Off', oo, 'Picture in picture: a small second picture in the corner. The Motionless Switch does not work with it.'), R('PIP Mode Select', 'PTZ', ['Auto Switch', 'PTZ', 'Panoramic'], 'Which picture is the big one. Auto Switch works only with Voice Tracking.', md('PIP', 'On')), R('PIP Size', '', ['Small', 'Normal', 'Large'], 'Size of the small picture. The manual marks no factory setting.', md('PIP', 'On')), R('PIP Position', '', ['Bottom-R', 'Bottom-L', 'Upper-R', 'Upper-L'], 'Corner of the small picture: right or left, at the bottom or the top. The manual marks no factory setting.', md('PIP', 'On')),
  R('Tracking Led Status', 'Off', oo, 'On: the lights on the front blink green while the camera follows or frames people.'), R('Language', 'English', ['English', 'Chinese'], 'Language of the menu.'),
  R('Initial Position', 'Last MEM', ['Last MEM', '1st Preset'], 'Where the camera looks after switching on: the last position, or preset 0.'), R('Motionless Switch', 'Off', oo, 'Shows the picture of the wide lens while the camera turns to another speaker. Only with Voice Tracking.'), R('Motionless Preset', 'Off', oo, 'Holds the picture still while the camera moves to a preset.'),
  R('Privacy Mode', 'Off', oo, 'On: when you switch the camera off with the remote or with software, the lens turns to the bottom right.'),
  R('Protocol', 'VISCA', ['VISCA'], 'Control language. There is only this one.'), R('Baud Rate', '9600', ['9600', '38400'], 'Speed of the control signal. Set the same speed on the control panel.'), R('VISCA Address', '1', num(1, 7), 'Camera number for the control panel.'),
  R('USB 4K Mode', 'Off', oo, 'Sends 4K at 25 or 30 frames over USB. Stream 1 then goes to 1080p at most. The camera restarts after the change.'), R('Output Source', '', ['PTZ', 'Panoramic'], 'Which lens the output shows. The manual marks no factory setting.'), R('Output Mode', '', ['2160p 60', '2160p 50', '2160p 30', '2160p 25', '1080p 60', '1080p 50', '1080p 30', '1080p 25', '720p 60', '720p 50', '1080i 60', '1080i 50'], 'Resolution and frame rate of the outputs. The manual marks no factory setting.'), R('Factory Reset', 'Off', oo, 'Sets everything back to the factory settings. Choose On and press the middle button.')] },
 'Status': { p: 14, rows: [R('Status', '', 0, 'Shows the settings that the camera uses now. The manual does not picture it.')] }
} };
}
