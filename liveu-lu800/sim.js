/* Practice copy of the touch screen of the LU800. LiveU pictures the home screen with one and with four cameras; the other screens are not pictured, so a tap there only gives LiveU's explanation. */
try { const R = parent.document.documentElement, f = () => { const t = R.dataset.theme; if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; }; f(); new MutationObserver(f).observe(R, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) {}
const $ = i => document.getElementById(i), cv = $('cv'), esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), NP = ' LiveU does not picture the screen that opens.';
let S = LU800_START();
const SAY = {
  cam: ['Home screen, one camera', 'Tap a button to read what it does. START begins the transmission.', 'home'], multi: ['Home screen, several cameras', 'Four cameras at once, drawn after LiveU’s photo of the unit. LiveU does not explain the arrow with 50%.', 'over'],
  start: ['START', 'Starts the transmission. Tap STOP to end it. LiveU does not picture the screen during a transmission.', 'over'], live: ['Streaming mode', 'Changes between Live and Store and Forward.' + NP, 'home'], delay: ['Delay', 'Sets the delay. The default is 5 seconds.' + NP, 'home'], chan: ['Channel', 'Chooses the channel to send to.' + NP, 'home'],
  meta: ['Metadata', 'LiveU pictures this button but does not explain it.', 'home'], store: ['Storing', 'LiveU pictures this button but does not explain it. The data sheet lists Live and Store as a mode.', 'home'], test: ['Test', 'LiveU pictures this button but does not explain it.', 'home'], cams: ['4 Cameras', 'The number of cameras. With several cameras, one must be on SDI 1.', 'con'],
  head: ['Headset', 'Shows only while a headset is connected. Tap it for the settings of the headset.' + NP, 'con'], up: ['Arrow with a percentage', 'LiveU pictures this but does not explain it.', 'over'], qr: ['Pairing', 'Pairs the unit with the LiveU Control app, for remote control.' + NP, 'home'], net: ['Network connections', 'Changes the settings of the mobile, WiFi and network cable connections.' + NP, 'home'], res: ['Resolution', 'Shows how many cameras are connected and the resolution that the unit sees.', 'home'], bat: ['Battery', 'Tap it for the time that is left, or the state of charging.' + NP, 'home'], set: ['Settings', 'Changes the settings of the unit.' + NP, 'home'], pow: ['Power', 'Tap it, and then Shut Down or Restart.' + NP, 'over'],
  prev: ['Preview area', 'Shows the picture of the camera. In the Field Switcher mode you choose here which camera is sent.', 'con'], ifb: ['Intercom or IFB', 'One of the modes of operation. Connect the headset to headset connector 1. One LiveU picture calls this tab IFB, the other INTERCOM.', 'con'], ret: ['Video Return', 'Shows video from the station, here or on a monitor at HDMI OUT.' + NP, 'data'], files: ['Files', 'For sending files. The USB port next to HDMI OUT is for a stick with files.' + NP, 'con'], db: ['Databridge', 'LiveU’s data sheet calls it DataBridge with access point.' + NP, 'data'],
  on: ['The unit is on', 'Press the power button for about two seconds. The home screen shows the picture of the camera.', 'over'], off: ['The unit is off', 'Use the power button above.', 'over'] };
let say = SAY.cam;
function act(a) {
  const [k, v] = a.split(':');
  if (k == 'pbtn') { if (S.on) say = SAY.pow; else { S = LU800_START(); say = SAY.on; } }
  else if (k == 'off') { S.on = 0; say = SAY.off; }
  else if (!S.on) say = SAY.off; else if (k == 'home') { S.tab = 'cam'; say = SAY.cam; } else if (k == 'tab') { S.tab = v; say = SAY[v]; } else if (k == 'say') say = SAY[v] || SAY.cam;
  draw();
}
const post = () => { try { parent.postMessage({ sim: { h: $('w').offsetHeight + 4, state: { l8: { ...S } } } }, '*'); } catch (e) {} };
function draw() {
  const f = document.activeElement?.dataset?.a, H = $('hits'); H.innerHTML = '';
  LU800_UI(cv.getContext('2d'), 1470, 920, S).forEach(q => { const e = document.createElement('button'); e.type = 'button'; e.style.cssText = `left:${q.x / 14.7}%;top:${q.y / 9.2}%;width:${q.w / 14.7}%;height:${q.h / 9.2}%`; e.dataset.a = q.a; e.setAttribute('aria-label', q.n); e.title = q.n; H.append(e); }); if (f) [...H.children].find(e => e.dataset.a == f)?.focus({ preventScroll: true });
  $('say').innerHTML = `<b>${esc(say[0])}</b>${esc(say[1])} <a href="${PAGE_URL(say[2])}" target="_blank" rel="noopener">${esc(PAGE[say[2]][0])}</a>`; post();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
addEventListener('message', e => { const g = (e.source == parent || e.source == window) && e.data?.guide; if (!g) return; if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.go != null) { S = LU800_START(); g.go.split(',').forEach(act); } if (g.act) act(g.act); });
draw(); document.fonts?.ready.then(draw); new ResizeObserver(post).observe($('w'));
