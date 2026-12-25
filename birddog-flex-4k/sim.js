/* The light around the FLEX 4K: what it shows and when (manual pages 6, 12 to 15). */
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const $ = i => document.getElementById(i), C = { green: '#12b352', red: '#e0161d', orange: '#f08a12', off: '#3a3d40' }, DOC = FLEX_DOC[OUT ? 'out' : 'in'];
let halo = 'green', T = [], cur = ''; const set = h => { halo = h; $('dev').style.setProperty('--h', C[h]); post(); };
const A = {
  boot: ['Start', 'Orange first. After about 20 seconds red, then green. Now the converter is ready.' + (OUT ? ' Red and green mean that it found NDI video.' : ''), 6, () => [['orange', 0], ['red', 2200], ['green', 3400]]],
  program: ['On air', 'Red: this picture is on air (program). Set the tally to ON and use a video switcher that sends tally.', OUT ? 12 : 14, () => [['red', 0]]],
  preview: ['Next', 'Green: this picture is on preview.', OUT ? 12 : 14, () => [['green', 0]]],
  video: ['Video mode', OUT ? 'The light shows that an NDI source comes in. The manual does not name the colour.' : 'The light shows that there is an HDMI signal. The manual does not name the colour.', OUT ? 12 : 14, () => []],
  off: ['Tally off', 'The light no longer shows the tally.', OUT ? 12 : 14, () => [['off', 0]]],
  reset: ['Reset', 'Press the reset button for 5 seconds with a thin tool, until the light flashes red. About 10 seconds later the converter has its factory settings.', OUT ? 13 : 15, () => [['off', 0], ['red', 700], ['off', 1100], ['red', 1500], ['off', 1900], ['orange', 2600], ['red', 4400], ['green', 5600]]] };
$('keys').innerHTML = [['boot', 'Switch it on'], ['program', 'On air'], ['preview', 'On preview'], ['video', 'Video mode'], ['off', 'Tally off'], ['reset', 'Hold the reset button']].map(([k, n]) => `<button data-k="${k}" aria-pressed="false">${n}</button>`).join('');
function post() { try { parent.postMessage({ sim: { h: $('w').offsetHeight, state: { halo } } }, '*'); } catch (e) {} }
function press(k) { const a = A[k]; if (!a) return; cur = k; T.forEach(clearTimeout); T = []; $('say').innerHTML = `<b>${a[0]}</b>${a[1]} <a href="${DOC}#page=${a[2] + 2}" target="_blank" rel="noopener">Manual, page ${a[2]}</a>`; document.querySelectorAll('#keys button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k == k)); a[3]().forEach(([h, t]) => t ? T.push(setTimeout(() => set(h), t)) : set(h)); post(); }
$('keys').addEventListener('click', e => e.target.dataset.k && press(e.target.dataset.k));
addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) return; const k = g.act || (g.go || '').replace(/^k:/, ''); if (A[k]) press(k); });
addEventListener('resize', post); $('say').innerHTML = '<b>Try the light</b>Choose what happens. The light on the 3D model follows.'; set('green');
