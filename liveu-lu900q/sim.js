/* Practice copy of the touch screen of the LU900Q. LiveU pictures the home screen (ready and live), two cameras, Channels and Connections. A tap on anything else gives LiveU's explanation. */
try { const R = parent.document.documentElement, f = () => { const t = R.dataset.theme; if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }; f(); new MutationObserver(f).observe(R, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {}
const $ = i => document.getElementById(i), cv = $('cv'), esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), NP = ' LiveU does not picture the screen that opens.';
let S = LU9_START();
const SAY = {
  cam: ['Camera', 'The home screen for one camera. Tap START to go live.', 'home'], multi: ['Multi-camera', 'Two cameras, each with its own START button, delay and channel. Drawn after LiveU’s photo of the unit.', 'hw'], chan: ['Channels', 'Tap the channel that you want. The star marks a favorite.', 'work'], net: ['Connections', 'All connections of the unit, with their speed. Switch one off or on with the switch.', 'work'],
  air: ['Live', 'The unit is sending. The button now says STOP and the total bitrate shows at the bottom. LiveU writes that the Camera tab turns red, but its picture shows it blue.', 'work'], stop: ['Stopped', 'On the real unit you also confirm this on the screen. LiveU does not picture that question.', 'work'],
  live: ['Streaming mode', 'Changes between Live and Store & Forward. Live & Store also keeps a copy on the unit.' + NP, 'work'], delay: ['Delay', 'Sets the delay. It does not work in Store & Forward.' + NP, 'work'], meta: ['Metadata', 'Metadata on or off. LiveU does not explain it further.', 'home'], chan2: ['Channel of this camera', 'Each camera has its own channel.' + NP, 'hw'], test: ['Test', 'LiveU pictures this button but does not explain it.', 'home'],
  up: ['File upload', 'Shows how much of the files is sent.', 'home'], head: ['Audio device', 'Shows when a headset is connected, with a cable or with Bluetooth. Tap it for the settings.' + NP, 'hw'], liq: ['LIQ', 'Shows if LiveU IQ is on. It needs a licence and LiveU Central.', 'home'], qr: ['Control+ app pairing', 'Pairs the unit with the LiveU Control+ app.' + NP, 'home'], set: ['Settings', 'Settings of the unit.' + NP, 'home'], bat: ['Battery', 'Shows the charge of the battery.', 'home'], pow: ['Power', 'Tap it and choose Shut down or Restart. Wait until the screen is off.' + NP, 'work'],
  prev: ['Preview', 'The picture of the camera, its input and its format. It shows by itself when a camera is connected.', 'work'], ifb: ['Intercom', 'Talk with the station, with a headset or with Bluetooth.' + NP, 'hw'], ret: ['Video Return', 'The picture from the station, here or on a monitor at HDMI OUT or SDI 2.' + NP, 'data'], files: ['Files', 'Sends files, also from other devices by WiFi.' + NP, 'data'], db: ['Databridge', 'A fast internet connection for other devices.' + NP, 'data'],
  search: ['Search', 'LiveU pictures this button but does not explain it.', 'work'], favs: ['Star', 'LiveU pictures this button but does not explain it. A star behind a channel marks a favorite.', 'work'], grid: ['Grid symbol', 'LiveU pictures this button but does not explain it.', 'work'], netset: ['Settings of the connections', 'LiveU pictures this button but does not explain it.', 'work'],
  on: ['The unit is on', 'Press the power button shortly. The home screen shows, and the picture of a connected camera.', 'work'], off: ['The unit is off', 'Use the power button above.', 'work'], hold: ['Emergency shutdown', 'Hold the power button for about six to eight seconds. Only do this if you must, because you can lose recordings.', 'work'] };
let say = SAY.cam;
function act(a) {
  const i = a.indexOf(':'), k = i < 0 ? a : a.slice(0, i), v = a.slice(i + 1);
  if (k == 'pbtn') { if (S.on) say = SAY.hold; else { S = LU9_START(); say = SAY.on; } } else if (k == 'hold') { S.on = 0; say = SAY.hold; }
  else if (!S.on) say = SAY.off;
  else if (k == 'home') { S.s = 'cam'; S.live = 0; say = SAY.cam; } else if (k == 'air') { S.s = 'cam'; S.live = 1; say = SAY.air; }
  else if (k == 'go') { if (v == 'play') { S.live = +!S.live; say = S.live ? SAY.air : SAY.stop; } else if (v == 'p0' || v == 'p1') { const q = +v[1]; S.ml[q] = +!S.ml[q]; say = S.ml[q] ? ['This camera is live', 'Each camera has its own button. With both live, the total bit rate shows at the bottom.', 'hw'] : SAY.stop; } else if (v == 'chan' && S.live) say = ['Channel', 'Gray while the unit is live.', 'work']; else { S.s = v; say = v == 'cam' && S.live ? SAY.air : SAY[v]; } }
  else if (k == 'ch') { S.ch = +v; say = ['Channel ' + (+v + 1), 'This channel is chosen. Tap the arrow at the top to go back.', 'work']; }
  else if (k == 'fav') { S.fav[+v] = +!S.fav[+v]; say = ['Favorite', 'The star marks your favorite channels.', 'work']; }
  else if (k == 'net') { S.net[+v] = +!S.net[+v]; say = [+v ? 'Modem ' + v : 'WiFi', S.net[+v] ? 'This connection is on.' : 'This connection is off.', 'work']; }
  else if (k == 'say') { say = SAY[v] || SAY.cam; if (S.s != 'cam' && S.s != 'multi' && !['search', 'favs', 'grid', 'netset'].includes(v)) S.s = 'cam'; }
  draw();
}
const post = () => { try { parent.postMessage({ sim: { h: $('w').offsetHeight + 4, state: { l9: JSON.parse(JSON.stringify(S)) } } }, '*'); } catch (e) {} };
function draw() {
  const f = document.activeElement?.dataset?.a, H = $('hits'); H.innerHTML = '';
  LU9_UI(cv.getContext('2d'), 1500, 840, S).forEach(q => { const e = document.createElement('button'); e.type = 'button'; e.style.cssText = `left:${q.x / 5}%;top:${q.y / 2.8}%;width:${q.w / 5}%;height:${q.h / 2.8}%`; e.dataset.a = q.a; e.setAttribute('aria-label', q.n); e.title = q.n; H.append(e); }); if (f) [...H.children].find(e => e.dataset.a == f)?.focus({ preventScroll: true });
  $('say').innerHTML = `<b>${esc(say[0])}</b>${esc(say[1])} <a href="${PAGE_URL(say[2])}" target="_blank" rel="noopener">${esc(PAGE[say[2]][0])}</a>`; post();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
addEventListener('message', e => { const g = (e.source == parent || e.source == window) && e.data?.guide; if (!g) return; if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.go != null) { S = LU9_START(); g.go.split(',').forEach(act); } if (g.act) act(g.act); });
draw(); document.fonts?.ready.then(draw); new ResizeObserver(post).observe($('w'));
