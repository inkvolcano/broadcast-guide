/* Practice screen of the CV-RCP-V2. It opens the seven screens that Marshall pictures; the values stay as pictured and every button explains itself. */
{
const $ = i => document.getElementById(i), c = $('cv').getContext('2d'), S = { page: 'wb', help: 0, hot: '' };
let mode = 0, timer = 0, held = 0, t0 = 0;
const V = ' The value is the one in Marshall’s picture.', NO = ' The guide does not explain this button.', H = 'Hold a camera for 4 to 5 seconds to set it up. In this copy one second is enough.', RED = 'More or less red. Auto is the value in Marshall’s picture. Red and blue are on almost every page.';
const SAY = {
  1: ['Camera 1', H], wb: ['WB', 'White balance and color.'], exp: ['Exp', 'Exposure.'], zf: ['Z/F', 'The letters fit zoom and focus, which the product page says the panel controls. We found no picture of this page that opens, so this copy does not show it.'], osd: ['OSD', 'The menu of the camera itself. The guide says: open it to see if the control works.'], adv: ['Adv', 'More functions. In software 2.0.0 you shut the panel down here.'], fav: ['Fav', 'Favorites. The product page says that this page holds the controls you need most.'],
  power: ['Power', 'This button is in the pictures of software 2.5.3. The guide, which is about an earlier version, does not have it. It says: choose SHUTDOWN on the Adv page before you take the power away.'],
  help: ['Help', 'Help flashes while it is on. Press a button to read what it does.'],
  manual: ['Manual', 'White balance by hand.'], auto: ['Auto', 'Automatic white balance. It is on in Marshall’s picture.'], sat: ['Saturation', 'More or less color.' + V], hue: ['Hue', 'Shifts the hue of the colors.' + V], detail: ['Detail', NO.trim() + V], matrix: ['Matrix', 'Opens the color matrix. Hold it to turn the matrix off.'], red: ['RED', RED], blue: ['BLUE', RED.replace('less red', 'less blue')],
  eauto: ['Auto', 'Automatic exposure. It is on in Marshall’s picture.'], iris: ['Iris', 'The opening of the lens.' + V], ae: ['AE Offset', 'Brightness. The product page calls it brightness (AE offset).' + V], agc: ['AGC Max', NO.trim() + V], gamma: ['Gamma', 'Gamma.' + V], nr: ['NR', NO.trim() + V], clip: ['White Clip', NO.trim() + V], ped: ['Pedestal', 'The black level.' + V + ' On the Exp page you can hold it for R&B.'],
  on: ['On', 'Opens the menu of the camera. The product page says that changes made on the panel itself do not put a menu in the picture.'], enter: ['Enter', 'The button to choose in the camera menu.'], left: ['Left knob', 'The picture shows L with an arrow up and down: turn the left knob to go up and down in the camera menu.'], right: ['Right knob', 'The picture shows R with an arrow left and right: turn the right knob to go left and right in the camera menu.'],
  vflip: ['V Flip', NO.trim()], hflip: ['H Flip', NO.trim()], ir: ['Infrared', NO.trim()], air: ['Auto Infrared', NO.trim()], admin: ['Admin', NO.trim()], fact: ['Cam Fact Reset', NO.trim() + ' It is about the camera, not the panel.'], save: ['Cam User Save', NO.trim() + ' It is about the camera, not the panel.'],
  shut: ['Shutter', 'The shutter speed. It is gray in Marshall’s picture.' + V], gain: ['Gain', 'The gain. It is gray in Marshall’s picture.' + V], awb: ['Auto WB', 'Automatic white balance.'], aexp: ['Auto Exp', 'Automatic exposure.'],
  close: ['X', 'Closes the color matrix.'], umat: ['User Matrix', NO.trim() + ' It is OFF in Marshall’s picture.'], mdef: ['Set to Default', 'Hold it for 2 seconds to go back to the standard values.'], mmode: ['Mode', NO.trim() + ' Marshall’s picture shows FL Light.'], mgain: ['Gain', 'The strength of one color: R, MG, B, CY, G or YL.' + V], mhue: ['Hue', 'The hue of one color: R, MG, B, CY, G or YL.' + V], mred: ['Red', 'More or less red.' + V], mblue: ['Blue', 'More or less blue.' + V],
  model: ['Select Camera Model', 'Choose the model of your camera.'], format: ['Select Output Format', 'Choose the video format of your camera, for example 1080i 59.94fps.'], psave: ['Save Profiles', 'The product page says that settings can be saved in the panel or on a USB stick.'], pload: ['Load Profiles', 'Brings saved settings back.' ], label: ['RCP Label', 'The number of the camera on this panel. For the first camera, set it to 1.'], id: ['Camera ID', 'Must be the same as CAM ID in the menu of the camera, under DISPLAY CONTROL.'], apply: ['Apply', 'Press it when the model, format, RCP Label and Camera ID are right.'], cancel: ['Cancel', 'Leaves the page without a change.']
};
for (let i = 2; i < 8; i++) SAY[i] = ['Camera ' + i, H];
const PT = { wb: 'White balance', exp: 'Exposure', osd: 'Menu of the camera', adv: 'Advanced', fav: 'Favorites', matrix: 'Color matrix', setup: 'Set up camera 1' };
const PX = { wb: 'Choose Manual or Auto, or change the color. Marshall pictures this page with software 2.5.3.', exp: 'Iris, brightness, black level and more. Press a button to read about it.', osd: 'Press On to open the menu of the camera. The knobs move through it, Enter chooses.', adv: 'Press a button to read what is known of it.', fav: 'With software 2.0.0 the panel shows other buttons here: Saturation, Hue, Shutter Speed, Gain, Gamma, Pedestal, Red and Blue.', matrix: 'Gain and hue for six colors. Press X to close it.', setup: 'Choose the model and the format, set RCP Label and Camera ID, and press Apply. Marshall pictures this page with software 2.0.0, which has Help in place of the power button.' };
const post = () => { try { parent.postMessage({ sim: { h: $('w').offsetHeight + 2, state: { lcd: { ...S } } } }, '*'); } catch (e) {} };
const say = (t, x) => { $('say').innerHTML = '<b></b><p></p>'; $('say').firstChild.textContent = t; $('say').lastChild.textContent = x; };
const draw = () => { c.save(); c.scale(2, 2); RCPV2.paint(c, S); c.restore(); post(); };
const setMode = m => { mode = m; S.help = m; clearInterval(timer); if (m && !matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => { S.help = S.help ? 0 : 1; draw(); }, 600); };
const spots = () => { $('hs').innerHTML = ''; for (const q of RCPV2.spots(S.page)) { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', SAY[q.id][0]); b.dataset.id = q.id; b.style.cssText = `left:${q.x / 4.08}%;top:${q.y / 7}%;width:${Math.min(q.w, 408 - q.x) / 4.08}%;height:${q.h / 7}%${q.cam ? ';border-radius:50%' : ''}`; $('hs').append(b); } };
const show = (page, hot) => { S.hot = hot || ''; if (S.page != page) { if (page != 'setup') setMode(0); S.page = page; spots(); } };
const open = p => { show(p); say(PT[p], PX[p]); draw(); };
const press = id => {
  if (id == 'help') { if (S.page != 'setup') show('setup'); if (mode) { setMode(0); S.hot = ''; say('Help is off', 'Press Help to start it again.'); } else { setMode(1); S.hot = ''; say(...SAY.help); } return draw(); }
  if (mode) { S.hot = id; say(SAY[id][0], 'The panel now shows its own explanation of this button. The guide does not print those texts. Press Help to stop.'); return draw(); }
  if (PT[id]) return open(id); if (id == 'close') return open('wb'); if (id == 'apply' || id == 'cancel') { show('wb'); say(...SAY[id]); return draw(); }
  if (!RCPV2.spots(S.page).some(q => q.id == id)) { const p = Object.keys(RCPV2.PG).find(p => RCPV2.spots(p).some(q => q.id == id)); p && show(p); }
  S.hot = id; say(...SAY[id]); draw();
};
const hold = id => { if (!+id) return press(id); setMode(0); show('setup'); say(PT.setup.replace('1', id), (id == '1' ? '' : 'Marshall pictures this page only for camera 1. ') + PX.setup); draw(); };
const run = q => { if (q.endsWith('!')) return hold(q.slice(0, -1)); if (q == 'help' && mode) return; setMode(0); if (SAY[q]) press(q); };
$('hs').addEventListener('pointerdown', e => { const id = e.target.dataset.id; if (!id) return; held = 0; clearTimeout(t0); if (+id && !mode) t0 = setTimeout(() => { held = 1; hold(id); }, 900); });
for (const n of ['pointerup', 'pointercancel', 'pointerleave']) $('hs').addEventListener(n, () => clearTimeout(t0));
$('hs').addEventListener('contextmenu', e => e.preventDefault());
$('hs').addEventListener('click', e => { clearTimeout(t0); if (held) { held = 0; return; } const id = e.target.dataset.id; if (id) press(id); });
$('keys').addEventListener('click', e => e.target.dataset.q && run(e.target.dataset.q));
addEventListener('message', e => {
  const d = e.data || {}; if (d.theme) document.documentElement.dataset.theme = d.theme; const g = d.guide; if (!g) return;
  if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.act) return run(g.act); if (!g.go) return;
  if (g.go.startsWith('k:')) return run(g.go.slice(2)); const [, p, r] = g.go.split(':'); if (!RCPV2.PG[p]) return; setMode(0); show(p, r); r ? say(...SAY[r]) : say(PT[p], PX[p]); draw();
});
addEventListener('resize', post); document.fonts && document.fonts.ready.then(draw);
spots(); say('Practice screen', 'Press the buttons on the screen. Hold 1 to set up a camera.'); draw();
}
