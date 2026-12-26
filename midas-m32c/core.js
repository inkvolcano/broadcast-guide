/* Midas M32C: the steps of the SELECT knob. Source: M32C manual, PDF page 8.
   The manual lists what the display shows, but does not picture it. Only the product photo does (the name M32C), so coreScreen() draws only that.
   Adapted from the X32 CORE guide (../behringer-x32-rack/core.js). */
const IP = 'Turn to set the first number and press to go to the next. After the fourth number, a press confirms and leaves the page.';
const CORE_SETUP = [
  { n: 'Load Show', what: 'Loads a show from the main folder of a USB drive. Turn to a show file and press to load it. Exit goes back to Setup.', k: 'usb' },
  { n: 'Contrast', what: 'Contrast of the display. Turn to change it and press to confirm.', opts: '0 to 100' },
  { n: 'LEDs', what: 'Brightness of the lights. Turn to change it and press to confirm.', opts: '0 to 100' },
  { n: 'Clock Rate', what: 'The internal sample rate. You must restart the M32C after a change.', opts: '44.1 or 48 kHz' },
  { n: 'Sync', what: 'Chooses where the clock comes from.', opts: 'INT (internal), AES50 A, AES50 B', k: 'word clock' },
  { n: 'IP Address', what: 'The network address. ' + IP, opts: '0 to 255, four numbers', k: 'network wifi ipad' },
  { n: 'IP Mask', what: 'The subnet mask of the network. ' + IP, opts: '0 to 255, four numbers', k: 'network' },
  { n: 'IP Gateway', what: 'The gateway of the network. ' + IP, opts: '0 to 255, four numbers', k: 'network' },
  { n: 'Lock', what: 'Prevents accidental changes. Turn right to lock: the display goes from green to red and shows LOCKED. A press cancels. To unlock, hold SELECT for 5 seconds.', k: 'unlock' }];
const coreStart = () => ({ mode: 'start', page: 0, open: false, field: 0, msg: '' });
function coreAct(s, a) {
  const [k, x] = a.split(':'), d = +x || 0; s.msg = '';
  if (k == 'go') { const [m, p] = x.split('/'); s.mode = m; s.open = p != null; s.page = +(p || 0); s.field = 0; return; }
  if (s.mode == 'locked') { if (k == 'hold5') { s.mode = 'start'; s.msg = 'Unlocked.'; } else s.msg = 'Still locked.'; return; }
  if (k == 'hold5') return;
  if (k == 'hold') { s.mode = 'scene'; s.open = false; return; }
  if (s.mode == 'start') { if (k == 'press') { s.mode = 'setup'; s.open = false; s.page = 0; } return; }
  if (s.mode == 'scene') { s.msg = { turn: 'Another scene is chosen as the next one.', press: 'The chosen scene is loaded.' }[k] || ''; return; }
  if (!s.open) { if (k == 'turn') s.page = (s.page + d + 9) % 9; else if (k == 'press') { s.open = true; s.field = 0; } }
  else if (k == 'turn') { if (s.page == 8) { if (d > 0) { s.mode = 'locked'; s.open = false; } } else s.msg = s.page == 0 ? 'Another line is chosen.' : 'The value changes. Press to confirm.'; }
  else if (k == 'press') { if (s.page > 4 && s.page < 8 && s.field < 3) s.field++; else { s.msg = s.page == 0 ? 'The chosen show is loaded, or you leave with Exit.' : s.page == 8 ? 'Locking is canceled.' : s.page == 3 ? 'Confirmed. Restart the M32C to use a new clock rate.' : 'Confirmed.'; s.open = false; s.field = 0; } }
}
/* the display: the name as on the product photo, plain red or green where the manual names that color, otherwise dark */
function coreScreen(g, W, H, s) {
  g.setTransform(1, 0, 0, 1, 0, 0); const red = s.mode == 'locked', green = s.mode == 'setup' && s.open && s.page == 8;
  if (s.mode != 'start') { g.fillStyle = red ? '#b3180e' : green ? '#138040' : '#0b0d10'; g.fillRect(0, 0, W, H); return; }
  const q = g.createRadialGradient(W / 2, H / 2, H * .1, W / 2, H / 2, W * .62); q.addColorStop(0, '#0b5fd0'); q.addColorStop(1, '#04173a'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  g.fillStyle = '#25b4ff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${H * .33}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`; g.fillText('M32C', W / 2, H * .52, W * .8);
}
