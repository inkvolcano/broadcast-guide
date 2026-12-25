/* Front display of the Spark 4K, 128 x 32 dots, from the photos in the manual. Uses the dot letters of teradek-vidiu-x/screen.js. s = {rx, ble, off}, or {ace: 'tx' or 'rx'} for the Ace 750. */
function SP_OLED(c, w, h, st) {
  const s = (st && st.sp) || st || {}, W = 128, H = 36, on = new Uint8Array(W * H), px = (x, y, v = 1) => { if (x >= 0 && y >= 0 && x < W && y < H) on[y * W + x] = v; };
  const tx = (t, x, y) => { for (let i = -2; i < t.length * 6 + 1; i++) for (let j = 0; j < 8; j++) px(x + i, y + j, 0); for (const ch of t) { const g = VX_FONT[ch] || VX_FONT[' ']; for (let i = 0; i < 5; i++) { const b = parseInt(g.substr(i * 2, 2), 16); for (let j = 0; j < 8; j++) if (b >> j & 1) px(x + i, y + j); } x += 6; } };
  if (!s.off) {
    for (let x = 6; x < 122; x += 2) { px(x, 6); px(x, 30); } for (let y = 9; y < 29; y += 2) { px(3, y); px(124, y); } const sq = (x, y) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) px(x + i, y + j); };
    if (s.ace == 'tx') { tx('TRANSMITTING', 28, 13); tx('6025 MHz', 8, 26); tx('4K24 UHD', 73, 26); sq(98, 28); } else if (s.ace) { tx('4K24 UHD', 40, 3); sq(65, 5); tx('RECEIVING VIDEO', 19, 14); tx('6025 MHz', 6, 26); tx('Link:Good', 68, 26); }
    else if (s.rx) { tx('11.7V', 14, 3); tx('4K30 UHD', 64, 3); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) px(89 + i, 5 + j); tx('RECEIVING VIDEO', 19, 14); tx('5670', 7, 26); tx('MHz', 33, 26); tx('Link:Good', 64, 26); }
    else { for (let i = -2; i < 16; i++) for (let j = 0; j < 9; j++) px(12 + i, 2 + j, 0); for (let x = 11; x < 16; x++) px(x, 6); for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) if (!(i < 1 && (j < 2 || j > 4)) && !(i < 2 && (j < 1 || j > 5))) px(16 + i, 3 + j); for (const y of [4, 8]) for (let x = 22; x < 25; x++) px(x, y); tx('4K30 UHD', 64, 3); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) px(89 + i, 5 + j); tx('SENDING VIDEO', 25, 14); tx('5670', 7, 26); tx('MHz', 33, 26); tx(s.ble ? 'BLE ON' : 'BLE OFF', s.ble ? 82 : 76, 26); }
  }
  const u = w / W, v = h / H; c.fillStyle = '#04050a'; c.fillRect(0, 0, w, h); c.fillStyle = '#cfe6ff'; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on[y * W + x]) c.fillRect(x * u, y * v, u * .9, v * .9);
}
