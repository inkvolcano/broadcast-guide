/* Start screens of the Beam TX and RX, after the photos on pages 4 and 6 of the manual. */
function BEAM_OLED(c, w, h, rx) {
  const u = w / 132, C = '#2fd6ee'; c.fillStyle = '#020304'; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = C; c.textBaseline = 'middle'; c.lineWidth = u;
  const f = (t, x, y, a = 'left') => { c.font = `600 ${8.4 * u}px "Courier New", monospace`; c.textAlign = a; c.fillText(t, x * u, y * u); };
  for (const r of [2, 4, 6]) { c.beginPath(); c.arc(7 * u, 9 * u, r * u, -2.4, -.75); c.stroke(); } c.fillRect(6.4 * u, 8 * u, 1.3 * u, 1.3 * u);
  f(rx ? 'P2P Decoder' : 'P2P Encoder', 130, 5.4, 'right'); f(rx ? 'Output:' : 'Input:', 2, 19.4); f(rx ? 'Decoder ID: SLAVE0' : 'Encoder: 12Mbps', 2, 27);
}
