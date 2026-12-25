/* The CL-16 menu of the mixer in version 11, from page 32 of the CL-16 User Guide v11.00. The other menus are those of the Scorpio.
   A page such as 'c32' is a page of the CL-16 guide, a number is a page of the Scorpio guide. */
{
const L = SD8.cfg.scr.cl16.rows, by = n => L.find(r => r.n == n), P = 'c32';
SD8.cfg.scr.cl16.p = P; L.forEach(r => r.p = P);
Object.assign(by('GPIO Configuration'), { p: 'c34', u: { x: 'Flick Mic/Tone to choose input or output, and */** to choose active high or active low. At first: GPIO_1 Record, 2 Play, 3 Stop, 4 and 5 None, 6 Record, 7 Play, 8 Stop.' } });
Object.assign(by('Channel Colors'), { p: 'c18', what: 'A background colour for each channel strip, 1 to 32. It takes the place of gray for channels 1 to 16 and of green for 17 to 32.', u: { x: 'You can see it here with the colours of the pictures on page 23.', b: [['Colours of the picture', 'colr:1'], ['No colours', 'colr:0']] } });
Object.assign(by('Group Colors'), { u: { x: 'Groups 1 to 4 start with yellow, orange, light blue and light green. You can also choose green, light brown, brown, violet and pink.' } });
L.push({ n: 'Waveform Display', p: 'c23', what: 'Shows the waveforms of up to 20 recorded tracks above the meters, while nothing records.', u: { x: 'Waveform View, Waveform Tracks, Waveform Colors, Waveform Style and Waveform Background.', b: [['View on or off', 'wv:on'], ['Signed', 'wv:s:0'], ['Signed (dB)', 'wv:s:1'], ['Rectified', 'wv:s:2'], ['Rectified (dB)', 'wv:s:3'], ['Background black or white', 'wv:bg']] } },
 { n: 'Fader Calibration', p: 'c37', what: 'Tells the CL-16 where 0 dB is on each fader.', u: { x: 'The mixer says: “Set all CL-16 faders to 0dB positions and press Ok.” If a fader is not at 0 dB, it names that fader and you try again. At the end it says “Fader Calibration Success”.' } });
}
