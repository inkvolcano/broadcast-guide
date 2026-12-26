/* Practice screen of the CV-RCP-100. It moves only between the two pages that Marshall pictures; every other button explains itself. */
{
const $ = i => document.getElementById(i), c = $('cv').getContext('2d'), S = { page: 'wb', cam: '1', help: 0, hot: '' };
let mode = 0, timer = 0, held = 0;
const NO = ' Marshall has no picture of this page, so this copy does not open it.', SET = 'Hold this button for 4 to 5 seconds to set up the camera.';
const SAY = {
  1: ['Camera 1', SET + ' In this copy one second is enough.'], 2: ['Camera 2', SET], 3: ['Camera 3', SET], 4: ['Camera 4', SET],
  next: ['Arrow', 'The panel has positions for 7 cameras and shows 4. The guides do not explain the arrow.'],
  wb: ['WB', 'White balance.'], adj: ['Adj', 'The guides do not explain this page.' + NO], exp: ['Exp', 'The guides do not explain this page.' + NO], zf: ['Z/F', 'The guides do not explain this page.' + NO],
  adv: ['Adv', 'On this page is On Screen Menu, which opens the menu of the camera itself.' + NO], fav: ['Fav', 'The product page speaks of favorite presets. The guides do not explain this page.' + NO],
  help: ['?', 'Hold it for help. It flashes, and the functions that have an explanation turn blue. Press one to read about it. Press ? again to stop.'],
  manual: ['Manual', 'White balance by hand. It is on in Marshall’s picture.'], auto: ['Auto', 'Automatic white balance.'], sat: ['SAT', 'Saturation. The value is the one in Marshall’s picture.'], hue: ['Hue', 'Hue. The value is the one in Marshall’s picture.'],
  red: ['Red', 'More or less red. The value is the one in Marshall’s picture.'], blue: ['Blue', 'More or less blue. The value is the one in Marshall’s picture.'],
  model: ['CAMERA MODEL', 'Choose the model of your camera, then press Apply.'], format: ['OUTPUT FORMAT', 'The video format, for example 1080i - 59.94 FPS. The guides do not explain this button.'],
  save: ['Save', 'User memories. The product page says that presets can be saved in the panel or on a USB stick.'], load: ['Load', 'User memories. The guides do not explain this button.'],
  label: ['RCP Label', 'The number of the camera on this panel. For the first camera, set it to 1.'], apply: ['Apply', 'Press it when the camera model, RCP Label and Camera ID are right.'], id: ['Camera ID', 'Must be the same as CAM ID in the menu of the camera, under DISPLAY CONTROL.']
};
const post = () => { try { parent.postMessage({ sim: { h: $('w').offsetHeight + 2, state: { lcd: { ...S } } } }, '*'); } catch (e) {} };
const say = (t, x) => { $('say').innerHTML = '<b></b><p></p>'; $('say').firstChild.textContent = t; $('say').lastChild.textContent = x; };
const draw = () => { RCP100.paint(c, S); post(); };
const setMode = m => { mode = m; S.help = m; clearInterval(timer); if (m && !matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => { S.help = S.help ? 0 : 1; draw(); }, 600); };
const spots = () => { $('hs').innerHTML = ''; for (const [id, x, y, w, h] of [...RCP100.NAV, ...RCP100.PG[S.page]]) { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', SAY[id][0]); b.dataset.id = id; b.style.cssText = `left:${x / 10.7}%;top:${y / 7.4}%;width:${w / 10.7}%;height:${h / 7.4}%`; $('hs').append(b); } };
const show = (page, hot) => { S.hot = hot || ''; if (S.page != page) { S.page = page; spots(); } };
const press = id => {
  if (id == 'help') { if (mode) { setMode(0); S.hot = ''; say('Help is off', 'Hold ? to start it again.'); } else { S.hot = 'help'; say(...SAY.help); } return draw(); }
  if (mode) { S.hot = id; say(SAY[id][0], 'The panel now shows its own explanation of this function. The guides do not print those texts. Press ? to stop.'); return draw(); }
  if (id == 'wb') { show('wb', 'wb'); say('White balance', 'Choose Manual or Auto. Red and Blue change the color. Marshall advises to try these to see if the camera answers.'); return draw(); }
  S.hot = id; say(...SAY[id]); draw();
};
const hold = id => {
  if (id == 'help') { S.hot = ''; setMode(1); say('Help is on', 'The ? flashes. On the panel, the functions that have an explanation turn blue. Press one to read about it. Press ? again to stop.'); return draw(); }
  if (+id) { setMode(0); show('setup', ''); say('Set up camera ' + id, (id == '1' ? '' : 'Marshall pictures this page only for camera 1. ') + 'Set RCP Label and Camera ID, choose the camera model and press Apply.'); return draw(); }
  press(id);
};
const run = q => { if (q == 'hold') return hold('1'); if (q == 'help') return mode ? press('help') : hold('help'); if (q.endsWith('!')) return hold(q.slice(0, -1)); if (SAY[q]) press(q); };
let t0 = 0;
$('hs').addEventListener('pointerdown', e => { const id = e.target.dataset.id; if (!id) return; held = 0; clearTimeout(t0); if (+id || (id == 'help' && !mode)) t0 = setTimeout(() => { held = 1; hold(id); }, 900); });
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) $('hs').addEventListener(n, () => clearTimeout(t0));
$('hs').addEventListener('contextmenu', e => e.preventDefault());
$('hs').addEventListener('click', e => { clearTimeout(t0); if (held) { held = 0; return; } const id = e.target.dataset.id; if (id) press(id); });
$('keys').addEventListener('click', e => e.target.dataset.q && run(e.target.dataset.q));
addEventListener('message', e => {
  const d = e.data || {}; if (d.theme) document.documentElement.dataset.theme = d.theme; const g = d.guide; if (!g) return;
  if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.act) return run(g.act); if (!g.go) return;
  if (g.go.startsWith('k:')) return run(g.go.slice(2)); const [, p, r] = g.go.split(':'); if (!RCP100.PG[p]) return; setMode(0); show(p, r); if (r) say(...SAY[r]); draw();
});
addEventListener('resize', post); document.fonts && document.fonts.ready.then(draw);
spots(); say('Practice screen', 'Press the buttons on the screen. Hold 1 to set up a camera.'); draw();
}
