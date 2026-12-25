/* Working copy of the Model 392 settings. Names, choices and factory settings: user guide pages 9 to 11 and 17. Timing of the flashes: page 10. */
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const $ = i => document.getElementById(i), F = [
  ['src', 'Control Source', ['STcontroller On/Off Button', 'UDP Commands', 'Tone Detect (TOX)', 'Input Audio (Level Meter)']],
  ['min', 'Minimum On Time', ['Follow Source', '2 Seconds', '4 Seconds', '6 Seconds']],
  ['act', 'On Action', ['Continuous', 'Slow Flash', 'Fast Flash', 'Pulse']],
  ['oni', 'On Intensity', ['High', 'Medium', 'Low']], ['onc', 'On Color', 'color'],
  ['ofi', 'Off Intensity', ['High', 'Medium', 'Low', 'Off']], ['ofc', 'Off Color', 'color']];
const DEF = () => ({ src: 0, min: 0, act: 0, oni: 0, onc: '#ff0000', ofi: 1, ofc: '#ffffff' }), LV = [1, .6, .3, 0];
let S = DEF(), btn = 0, db = -60, req = 0, until = 0, t0 = 0, special = null, last = '', timer = 0;
const meter = () => S.src == 3, on = () => !meter() && (S.src == 0 ? btn : req || performance.now() < until);
const wave = t => S.act == 0 ? 1 : S.act == 1 ? +(t % 500 < 250) : S.act == 2 ? +(t % 235 < 118) : +((t %= 900) < 140 || (t >= 280 && t < 420));
function light() {
  const now = performance.now();
  if (special) { const t = now - special.t; if (t < special.n * special.p) return t % special.p < special.p / 2 ? [special.c, 1] : ['#000000', 0]; special = null; }
  if (meter()) return db < -40 ? ['#000000', 0] : db <= -16 ? ['#00d84a', .3 + .7 * (db + 40) / 24] : db <= -6 ? ['#ffd800', .3 + .7 * (db + 15) / 9] : ['#ff1a10', .3 + .7 * (db + 5) / 5];
  if (on()) return wave(now - t0) ? [dark(S.onc), LV[S.oni]] : ['#000000', 0];
  return [dark(S.ofc), LV[S.ofi]];
}
const dark = c => c == '#000000' ? '#3a3a3a' : c;
function paint() {
  const [c, i] = light(), k = c + i.toFixed(2); if (k != last) { last = k; const m = (a, b, q) => Math.round(a + (b - a) * q), h = [1, 3, 5].map(j => parseInt(c.slice(j, j + 2), 16)), base = [185, 188, 198], q = i ? .35 + .65 * i : 0;
    [...$('sh').children].forEach((e, n) => { const d = [.94, .8, .87, .87, 1][n]; e.setAttribute('fill', `rgb(${base.map((b, j) => Math.round(m(b, h[j], q) * d)).join()})`); }); post({ lens: { c, i } }); }
  clearTimeout(timer); const w = S.act && on() || special; if (w) timer = setTimeout(paint, 30); else if (performance.now() < until) timer = setTimeout(say, until - performance.now() + 5);
}
let state = { lens: { c: '#ffffff', i: .6 }, usb: '' };
const post = s => { Object.assign(state, s || {}); parent.postMessage({ sim: { h: document.documentElement.scrollHeight, state } }, '*'); };
function say() {
  const o = on(); let a, b;
  if (meter()) { a = db < -40 ? 'No green, yellow or red' : db <= -16 ? 'Green: normal level' : db <= -6 ? 'Yellow: more than normal' : 'Red: near or at the maximum'; b = db + ' dBFS. The light gets brighter as the level rises inside each color.'; }
  else { a = o ? 'The light is on' : S.ofi == 3 ? 'The light is off and dark' : 'The light is off, but still lit'; b = o ? !req && S.src && performance.now() < until ? 'The request has ended. The minimum on time keeps the light on.' : 'It shows the On Color, with the chosen action.' : S.ofi == 3 ? 'With Off Intensity set to Off you can’t see if the unit has power.' : 'The Off Color shows that the unit works.'; }
  $('now').textContent = a; $('why').textContent = b; const p = $('src').querySelector('[aria-pressed]'); if (p) p.setAttribute('aria-pressed', !!(S.src == 0 ? btn : req)); paint();
}
function source() {
  $('src').innerHTML = S.src == 3 ? `<h2>Level of the Dante audio</h2><input type="range" id="db" min="-60" max="0" value="${db}" aria-label="Level in dBFS">` : S.src == 0 ? '<h2>On/Off Button</h2><button class="b" id="go" aria-pressed="false">Indicator</button>' : S.src == 1 ? '<h2>Command over the network</h2><button class="b" data-u="1">Send “on”</button> <button class="b" data-u="0">Send “off”</button>' : '<h2>Call tone from a beltpack</h2><button class="b" id="tone" aria-pressed="false">Hold for a call tone</button>';
  const x = $('db'), g = $('go'), t = $('tone'); if (x) x.oninput = () => { db = +x.value; say(); }; if (g) g.onclick = () => push(!btn);
  document.querySelectorAll('[data-u]').forEach(e => e.onclick = () => request(+e.dataset.u)); if (t) { t.onpointerdown = () => request(1); t.onpointerup = t.onpointerleave = t.onpointercancel = () => req && request(0); t.onkeydown = e => (e.key == ' ' || e.key == 'Enter') && !e.repeat && request(1); t.onkeyup = () => req && request(0); }
  say(); requestAnimationFrame(() => post());
}
const start = () => { t0 = performance.now(); }, push = v => { btn = v ? 1 : 0; if (btn) start(); say(); };
function request(v) { if (v && !req) { if (performance.now() >= until) start(); until = performance.now() + [0, 2000, 4000, 6000][S.min]; } req = v; say(); }
function form() {
  $('f').innerHTML = F.map(([k, n, o]) => { const no = meter() && k != 'src'; return `<label class="r${no ? ' no' : ''}" id="r-${k}"><span>${n}</span>${o == 'color' ? `<input type="color" data-k="${k}" value="${S[k]}"${no ? ' disabled' : ''}>` : `<select data-k="${k}"${no ? ' disabled' : ''}>${o.map((t, i) => `<option value="${i}"${S[k] == i ? ' selected' : ''}>${t}</option>`).join('')}</select>`}</label>`; }).join('');
}
const flash = (c, n, p) => { special = { c, n, p, t: performance.now() }; paint(); };
function set(k, v, quiet) { S[k] = v; if (k == 'src') { btn = req = until = 0; form(); source(); } start(); say(); if (!quiet) flash('#ff8a00', 2, 320); }
$('f').addEventListener('change', e => { const k = e.target.dataset.k; if (k) { set(k, e.target.type == 'color' ? e.target.value : +e.target.value); $('r-' + k).querySelector('select,input').focus(); } });
$('def').onclick = () => { S = DEF(); btn = req = until = 0; form(); source(); };
function hit(k) { document.querySelectorAll('.hit').forEach(e => e.classList.remove('hit')); const e = $('r-' + k); if (e) { e.classList.add('hit'); e.scrollIntoView({ block: 'nearest' }); } }
/* go: "act" shows a setting, "act=3" sets it, "on" "off" "id" "usb:g" run something */
function go(q) { for (const a of String(q).split(',')) { const [k, v] = a.split('='); if (k == 'on' || k == 'off') { if (S.src) set('src', 0, 1); push(k == 'on'); } else if (k == 'id') flash('#ff0000', 3, 500); else if (k == 'db') { if (S.src != 3) set('src', 3, 1); db = +v; source(); } else if (k == 'def') $('def').click(); else if (k == 'usb') post({ usb: v }); else if (S[k] != null) { if (v != null) { set(k, k == 'onc' || k == 'ofc' ? v : +v, 1); form(); } hit(k); } } }
addEventListener('message', e => { const q = e.data && e.data.guide; if (q) go(q.act || q.go); if (e.data && e.data.theme) document.documentElement.dataset.theme = e.data.theme; });
addEventListener('resize', () => post()); window.__sim = { go, S: () => S, light, on };
form(); source();
