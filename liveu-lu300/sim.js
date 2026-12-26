/* Practice copy of the display. OneBand's quick operation guide of the LU300. */
try { const R = parent.document.documentElement, f = () => { const t = R.dataset.theme; if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }; f(); new MutationObserver(f).observe(R, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {}
const $ = i => document.getElementById(i), S = { s: 'home', sel: 0, sf: 0, ch: 1, dl: 6, ar: 1, cam: 0 }, M = ['ifc', 'mode', 'delay', 'chan', 'set'];
const D = {
  home: () => ['Home screen', (S.cam ? 'The top left shows the format of the camera.' : 'The red bar shows that there is no camera signal.') + ' Ready means that the unit has a network connection. Without one it says Off Line. Press the JOG for the menu.'],
  menu: () => ['Main menu', 'Turn the JOG to move the selection bar and press it to choose. Files and About come below Settings, but the guide does not picture them.'],
  ifc: () => ['Interfaces', 'The network connections. Green works and yellow does not. The first line is WiFi, 1 and 2 are the modems inside, 3 and 4 the external modems. The network cable comes last.'],
  mode: () => ['Mode', 'Live sends the video to the server at once. Store & Forward records the video in the unit and sends it as a file.'],
  delay: () => ['Delay', 'Turn the JOG left for less delay and right for more. The range is 0.6 to 20 seconds. The guide advises 3 to 5 seconds. The steps in this copy are our own.'],
  chan: () => ['Channels', 'Each line is an output of the server. Turn the JOG to a line and press it. The names here are examples.'],
  set: () => ['Settings', 'Three settings. Turn the JOG to one and press it.'] };
const I = { st: ['Store Settings', 'Sets the start of the file names and the quality of the recording. HD Quality: HQ 15, SP 8 or LP 3 Mbps. SD Quality: HQ 8, SP 4 or LP 2.5 Mbps. The guide does not picture this screen.'], op: ['On Premises', 'This is set at the factory and does not need to be changed. The guide does not picture its screen.'], files: ['Files', 'Lists the files on a USB stick or a memory card. Choose UPLOAD to send one to the server. The guide does not picture this screen.'], about: ['About', 'Shows the serial number, the software version and the network addresses. The guide does not picture this screen.'], wifi: ['WiFi', 'The guide does not picture the list of WiFi networks.'], net: ['Network connection', 'The guide does not picture a screen for one connection.'], play: ['Start and stop', 'This button switches the unit on and off and starts and stops the stream. The guide does not say how long to press, and it does not picture the screen during a stream.'] };
let say = D.home();
const n = () => ({ menu: 5, ifc: 5, mode: 2, chan: 5, set: 3 })[S.s] || 0, go = (s, sel) => { S.s = s; S.sel = sel ?? (s == 'mode' ? S.sf : s == 'chan' ? S.ch : 0); say = D[s](); };
function act(a) {
  const [k, v] = a.split(':');
  if (k == 'u') { if (I[v]) { go(v == 'st' || v == 'op' ? 'set' : v == 'wifi' ? 'ifc' : 'menu', v == 'op' ? 2 : v == 'files' || v == 'about' ? 4 : 0); say = I[v]; } else if (v == 'cam') { S.cam = 1; go('home'); } else { if (v == 'home') S.cam = 0; go(v); } }
  else if (k == 'jl' || k == 'jr') { const d = k == 'jr' ? 1 : -1; if (S.s == 'delay') { S.dl = Math.max(0, Math.min(LU3_DL.length - 1, S.dl + d)); say = ['Delay', `The delay is ${LU3_DL[S.dl]} seconds.`]; } else { if (S.s == 'menu' && d > 0 && S.sel == 4) { say = ['Files and About', 'These two items come next. The guide describes them but does not picture them.']; return paint(); } if (n()) S.sel = Math.max(0, Math.min(n() - 1, S.sel + d)); say = D[S.s](); } }
  else if (k == 'jp') { if (S.s == 'home') go('menu'); else if (S.s == 'menu') go(M[S.sel]); else if (S.s == 'mode') { S.sf = S.sel; say = ['Mode', S.sf ? 'Store & Forward is chosen.' : 'Live is chosen.']; } else if (S.s == 'chan') { S.ch = S.sel; say = ['Channel', 'The check mark shows the chosen channel. Its name is also on the home screen.']; } else if (S.s == 'delay') go('menu', 2); else if (S.s == 'ifc') say = S.sel ? I.net : I.wifi; else if (S.sel == 1) { S.ar = S.ar ? 0 : 1; say = ['Adaptive resolution', `Adaptive resolution is ${S.ar ? 'on' : 'off'}. The guide advises to keep it on.`]; } else say = S.sel ? I.op : I.st; }
  else if (k == 'back') { if (S.s == 'menu') go('home'); else if (S.s != 'home') go('menu', M.indexOf(S.s)); }
  else if (k == 'play') say = I.play; else if (k == 'cam') { S.cam = S.cam ? 0 : 1; go('home'); }
  paint();
}
function paint() { const c = $('cv'); SOLO_LCD(c.getContext('2d'), c.width, c.height, S); $('say').innerHTML = `<b>${say[0].replace('&', '&amp;')}</b>${say[1].replace(/&/g, '&amp;')} <a target="_blank" rel="noopener" href="${PAGE_URL('ob')}">${PAGE.ob[0]}</a>`; try { parent.postMessage({ sim: { h: document.documentElement.scrollHeight, state: { so: { ...S } } } }, '*'); } catch (e) {} }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
addEventListener('message', e => { const g = e.data?.guide; if (!g) return; if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.go != null) g.go.split(',').forEach(act); if (g.act) act(g.act); }); addEventListener('resize', paint);
paint(); document.fonts?.ready.then(paint);
