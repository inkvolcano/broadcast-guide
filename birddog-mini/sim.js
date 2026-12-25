/* The three lights of the Mini: manual pages 5, 11 and 12. */
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const $ = i => document.getElementById(i), C = { green: '#12b352', red: '#e0161d', blue: '#2b7de0', white: '#f2f6f7', off: '#3a3d40' }, OFF = { power: 'off', status: 'off', tally: 'off' }, RUN = { power: 'green', status: 'white', tally: 'off' }, st = { ...RUN }; let T = [];
const show = o => { Object.assign(st, o); [['lp', 'power'], ['ls', 'status'], ['lt', 'tally']].forEach(([i, k]) => $(i).style.setProperty('--h', C[st[k]])); post(); };
const A = { boot: ['Start', 'The left light is green as soon as there is power. After 10 to 20 seconds the middle light is blue. When it is white, the converter is ready and you can find it on the network.', 5, [[OFF, 0], [{ power: 'green' }, 500], [{ status: 'blue' }, 2500], [{ status: 'white' }, 4500]]],
  program: ['On air', 'The large light is red: this picture is on air (program). It is also red when the picture is on air and on preview.', 11, [[{ ...RUN, tally: 'red' }, 0]]],
  preview: ['Next', 'The large light is green: this picture is on preview.', 11, [[{ ...RUN, tally: 'green' }, 0]]],
  reset: ['Factory reset', 'Wait until the converter has started. Hold the reset button for 6 seconds. The large light flashes red and green. When it stops, the name and the network settings are back to the first values.', 12, [...[0, 1, 2, 3, 4, 5].map(i => [{ ...RUN, tally: i % 2 ? 'green' : 'red' }, i * 500]), [RUN, 3200]]] };
$('keys').innerHTML = [['boot', 'Switch it on'], ['program', 'On air'], ['preview', 'On preview'], ['reset', 'Hold the reset button']].map(([k, n]) => `<button data-k="${k}" aria-pressed="false">${n}</button>`).join('');
function post() { try { parent.postMessage({ sim: { h: $('w').offsetHeight, state: { ...st } } }, '*'); } catch (e) {} }
function press(k) { const a = A[k]; if (!a) return; T.forEach(clearTimeout); T = []; $('say').innerHTML = `<b>${a[0]}</b>${a[1]} <a href="${MINI_DOC}#page=${a[2]}" target="_blank" rel="noopener">Manual, page ${a[2]}</a>`; document.querySelectorAll('#keys button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k == k)); a[3].forEach(([o, t]) => t ? T.push(setTimeout(() => show(o), t)) : show(o)); post(); }
$('keys').addEventListener('click', e => e.target.dataset.k && press(e.target.dataset.k));
addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) return; const k = g.act || (g.go || '').replace(/^k:/, ''); if (A[k]) press(k); });
addEventListener('resize', post); $('say').innerHTML = '<b>Try the lights</b>Choose what happens. The lights on the 3D model follow.'; show({});
