/* Practice copy of the display. LiveU's quick start guides of the LU810 and LU610S. */
try { const R = parent.document.documentElement, f = () => { const t = R.dataset.theme; if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }; f(); new MutationObserver(f).observe(R, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {}
const $ = i => document.getElementById(i), S = { s: 'home', sel: 0, on: 0, sf: 0, ch: 2 };
const D = {
  home: () => ['Home screen', S.on ? 'The unit is streaming. The bottom line shows the bandwidth. Press Start/Stop twice shortly to stop.' : 'Press the JOG for the main menu. Press Start/Stop shortly to start streaming.', 'q8'],
  menu: () => ['Main menu', 'Turn the JOG to move the selection bar and press it to choose. The bar on the right shows that there are more items below, but the guide does not picture them.', 'q8'],
  mode: () => ['Mode', 'Live streams at once with the chosen delay. Store & Forward gives a high picture quality with a long delay, and the video becomes a file in LiveU Central.', 'q8'],
  chan: () => ['Channels', 'Turn the JOG to a channel and press it to choose. The channel names here are examples.', 'q8'], off: () => ['Off', 'Use the ON/OFF switch on the front. The home screen comes within about 30 seconds.', 'q8'] };
let say = D.home();
const n = () => ({ menu: 5, mode: 2, chan: 4 })[S.s] || 0, go = (s, sel = 0) => { S.s = s; S.sel = sel; say = D[s](); };
const NP = { 0: ['Control App Pairing', 'The guide shows this item but not its screen. LiveU’s Control app can operate the unit.', 'q8'], 1: ['Interfaces', 'The guide shows this item but not its screen. It does not explain the numbers beside it either.', 'q8'], 3: ['Delay', 'The delay in Live mode. The guide shows 5 sec and 1.5 sec, but not the screen with the choices.', 'q8'] };
function act(a) {
  const [k, v] = a.split(':');
  if (k == 'u') { if (v == 'live') { S.on = 1; S.sf = 0; go('home'); } else if (v == 'sf') { S.on = 0; S.sf = 1; go('home'); } else if (v == 'modem') { go('menu', 2); } else if (v == 'chanm') go('menu', 4); else { if (v == 'home') S.on = 0; go(v, v == 'mode' ? S.sf : v == 'chan' ? S.ch : 0); } }
  else if (S.s == 'off') { if (k == 'hold') { go('home'); say = ['The unit is on', 'On the real unit the home screen comes within about 30 seconds.', 'q8']; } else say = D.off(); }
  else if (k == 'jl' || k == 'jr') { if (n()) { S.sel = Math.max(0, Math.min(n() - 1, S.sel + (k == 'jr' ? 1 : -1))); say = D[S.s](); } else say = D[S.s](); }
  else if (k == 'jp') { if (S.s == 'home') go('menu'); else if (S.s == 'menu') { if (NP[S.sel]) say = NP[S.sel]; else S.sel == 2 ? go('mode', S.sf) : go('chan', S.ch); } else if (S.s == 'mode') { S.sf = S.sel; say = ['Mode', S.sf ? 'Store & Forward is chosen.' : 'Live is chosen. This is also the standard setting.', 'q8']; } else { S.ch = S.sel; say = ['Channel', 'The check mark shows the chosen channel. Its name is also on the home screen.', 'q8']; } }
  else if (k == 'back') { if (S.s == 'menu') go('home'); else if (S.s != 'home') go('menu', S.s == 'mode' ? 2 : 4); }
  else if (k == 'play') { if (S.on) { say = ['Still streaming', 'One short press does not stop the stream. Press Start/Stop twice shortly.', 'q8']; } else { S.on = 1; go('home'); say = ['Streaming', 'The home screen shows the state and the bandwidth over the camera picture.', 'q8']; } }
  else if (k == 'dbl') { if (S.on) { S.on = 0; go('home'); say = ['The stream has stopped', 'Press Start/Stop shortly to start again.', 'q8']; } else say = ['Not streaming', 'Two short presses stop a stream. Start one first.', 'q8']; }
  else if (k == 'hold') { S.on = 0; go('off'); say = ['The unit is off', 'The ON/OFF switch on the front is off.', 'q8']; }
  paint();
}
function paint() { const c = $('cv'); RACK_LCD(c.getContext('2d'), c.width, c.height, S); $('say').innerHTML = `<b>${say[0]}</b>${say[1]} <a target="_blank" rel="noopener" href="${PAGE_URL(say[2])}">${PAGE[say[2]][0]}</a>`; try { parent.postMessage({ sim: { h: document.documentElement.scrollHeight, state: { rk: { ...S } } } }, '*'); } catch (e) {} }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
addEventListener('message', e => { const g = e.data?.guide; if (!g) return; if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.go != null) g.go.split(',').forEach(act); if (g.act) act(g.act); }); addEventListener('resize', paint);
paint(); document.fonts?.ready.then(paint);
