/* X32 CORE: the small display and the SELECT knob. Source: X32 CORE quick start guide, PDF page 9.
   CORE_MODES and CORE_SETUP are the menu texts. coreStart() and coreAct() follow the steps in that table.
   The guide lists what the display shows, but has no picture of it. The only official picture is the product photo (07, MixBus), so coreScreen() draws only that. */
const CORE_MODES = [
  { n: 'Channel mode', at: 'SCENE/SETUP light off', what: 'Turn SELECT to choose any input, aux, effects return, bus, matrix, main or DCA. Press it to solo that channel. Hold it to clear all solos. Channels with the display color black or off are skipped.', go: 'channel', k: 'solo listen' },
  { n: 'Scene mode', at: 'short press on SCENE/SETUP', what: 'The display shows the current scene and the next one. Turn SELECT to choose the next scene and press it to load that scene.', go: 'scene', k: 'recall load go' },
  { n: 'Setup mode', at: 'hold SCENE/SETUP', what: 'Opens the nine Setup pages. Press SCENE/SETUP again to leave.', go: 'setup/0' }];
const IP = 'Turn to set the first number and press to go to the next. After the fourth number, a press confirms and leaves the page.';
const CORE_SETUP = [
  { n: 'Load Show', what: 'Loads a show from the main folder of a USB drive. Turn to a show file and press to load it. Exit goes back to Setup.', k: 'usb' },
  { n: 'Contrast', what: 'Contrast of the display. Turn to change it and press to confirm.', opts: '0 to 100' },
  { n: 'LEDs', what: 'Brightness of the lights. Turn to change it and press to confirm.', opts: '0 to 100' },
  { n: 'Clock Rate', what: 'The internal sample rate. You must restart the X32 CORE after a change.', opts: '44.1 or 48 kHz' },
  { n: 'Sync', what: 'Chooses where the clock comes from.', opts: 'INT (internal), AES50 A, AES50 B', k: 'word clock' },
  { n: 'IP Address', what: 'The network address. ' + IP, opts: '0 to 255, four numbers', k: 'network wifi ipad' },
  { n: 'IP Mask', what: 'The subnet mask of the network. ' + IP, opts: '0 to 255, four numbers', k: 'network' },
  { n: 'IP Gateway', what: 'The gateway of the network. ' + IP, opts: '0 to 255, four numbers', k: 'network' },
  { n: 'Lock', what: 'Prevents accidental changes. Turn right to lock: the display turns red and shows LOCKED. A press cancels. To unlock, hold SCENE/SETUP for 5 seconds.', p: [9, 14], k: 'unlock' }];
/* shows: what the display lists in each mode, as the guide names it */
const CORE_SHOWS = { channel: ['Selected channel number', 'Input source', 'Channel icon and color', 'Nickname'], scene: ['“Scene” in bold', 'Current scene number', 'Number and name of the next scene'], load: ['Load Show', 'Exit', 'Show files'] };
const coreStart = () => ({ mode: 'channel', page: 0, open: false, field: 0, msg: '' });
function coreAct(s, a) {
  const [k, x] = a.split(':'), d = +x || 0; s.msg = '';
  if (k == 'go') { const [m, p] = x.split('/'); s.mode = m; s.open = p != null; s.page = +(p || 0); s.field = 0; return; }
  if (s.mode == 'locked') { if (k == 'hold') { s.mode = 'channel'; s.msg = 'Unlocked. The display shows the last channel again.'; } else s.msg = 'Still locked.'; return; }
  if (k == 'btn') { s.mode = s.mode == 'channel' ? 'scene' : 'channel'; s.open = false; }
  else if (k == 'hold') { s.mode = 'setup'; s.open = false; s.page = 0; }
  else if (s.mode == 'channel') s.msg = { turn: 'Another channel is selected.', press: 'Solo of this channel goes on or off.', long: 'All solos are cleared.' }[k];
  else if (s.mode == 'scene') s.msg = { turn: 'Another scene is chosen as the next one.', press: 'The chosen scene is loaded.' }[k] || '';
  else if (!s.open) { if (k == 'turn') s.page = (s.page + d + 9) % 9; else if (k == 'press') { s.open = true; s.field = 0; } }
  else if (k == 'turn') { if (s.page == 8) { if (d > 0) { s.mode = 'locked'; s.open = false; } } else s.msg = s.page == 0 ? 'Another line is chosen.' : 'The value changes. Press to confirm.'; }
  else if (k == 'press') { if (s.page > 4 && s.page < 8 && s.field < 3) s.field++; else { s.msg = s.page == 0 ? 'The chosen show is loaded, or you leave with Exit.' : s.page == 8 ? 'Locking is canceled.' : s.page == 3 ? 'Confirmed. Restart the X32 CORE to use a new clock rate.' : 'Confirmed.'; s.open = false; s.field = 0; } }
}
/* the display on the 3D model: the product photo in channel mode, a plain red or green light where the guide names that color, otherwise dark */
function coreScreen(g, W, H, s) {
  const red = s.mode == 'locked', green = s.mode == 'setup' && s.open && s.page == 8, k = W / 86; g.setTransform(1, 0, 0, 1, 0, 0);
  if (s.mode != 'channel') { g.fillStyle = red ? '#b3180e' : green ? '#138040' : '#0b0d10'; g.fillRect(0, 0, W, H); return; }
  g.setTransform(k, 0, 0, k, 0, 0); const h = H / k, q = g.createRadialGradient(43, h / 2, 5, 43, h / 2, 52); q.addColorStop(0, '#1a93f5'); q.addColorStop(1, '#0c3f86'); g.fillStyle = q; g.fillRect(0, 0, 86, h);
  g.fillStyle = '#2fd0ff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '600 16px "Barlow Semi Condensed",Barlow,Arial,sans-serif'; g.fillText('07', 9, 14); g.fillText('MixBus', 9, h - 11, 42); for (let i = 0; i < 5; i++) g.fillRect(66, 29 + i * 3.4, 14, 1.7); g.setTransform(1, 0, 0, 1, 0, 0);
}
