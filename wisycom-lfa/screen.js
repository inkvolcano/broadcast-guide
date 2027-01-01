/* Status page of the LFA, 176 x 176 pixels, after the photo in the brochure (white) and the picture on manual page 2 (black). s: { name, gain, freq, sn, dark, off, rot } */
const LFREST = { name: 'LFA-B-F1', gain: '26 dB', freq: '940-960', sn: 'X3200084' };
function LFDraw(c, W, H, s) {
  c.save(); c.scale(W / 176, H / 176); c.fillStyle = s.dark ? '#23235a' : '#eef0f8'; if (s.dim) c.fillStyle = s.dark ? '#15152e' : '#9a9ca6'; if (s.off) c.fillStyle = '#3a3f42'; c.fillRect(0, 0, 176, 176); if (s.off) return c.restore();
  if (s.rot) { c.translate(176, 176); c.rotate(Math.PI); } const F = 'Verdana, "DejaVu Sans", sans-serif', t = (v, x, y, f, a, col, w) => { c.font = f + F; c.textAlign = a; c.fillStyle = col; c.fillText(v, x, y, w); }, ink = s.dark ? '#cfd0d6' : '#1c1f3c';
  c.textBaseline = 'alphabetic'; t(s.name, 88, 66, 'bold 22px ', 'center', s.dark ? '#cfd0d6' : '#1f6b3c', 160); [['GAIN:', s.gain], ['FREQ:', s.freq], ['SN:', s.sn]].forEach(([a, b], i) => { t(a, 4, 109 + i * 25, '18px ', 'left', ink, 62); t(b, 170, 109 + i * 25, '18px ', 'right', ink, 108); }); c.restore();
}
