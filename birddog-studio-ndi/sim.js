/* The LED display of the Studio NDI: manual pages 5, 11 and 12. */
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const $ = i => document.getElementById(i), st = { led: 'cam1', dim: false }; let T = [];
const show = o => { Object.assign(st, { dim: false }, o); const c = $('lcd'); STDRAW(c.getContext('2d'), c.width, c.height, st); post(); };
const A = { boot: ['Start', 'The display shows START UP. After about 5 seconds the text gets brighter: the start is almost done. Then it shows the IP address, when it comes from a DHCP server, and after that the input and its format. At last it shows CAM1. The manual does not picture the address and the input, so this practice leaves them out.', 5, [[{ led: 'start', dim: true }, 0], [{ led: 'start' }, 2500], [{ led: 'cam1' }, 5000]]],
  program: ['On air', 'The whole display is red: this picture is on air (program). It is also red when the picture is on air and on preview.', 11, [[{ led: 'red' }, 0]]],
  preview: ['Next', 'The whole display is green: this picture is on preview.', 11, [[{ led: 'green' }, 0]]],
  name: ['Name', 'With a picture on the input the display shows this name. Change it on the System page.', [5, 12], [[{ led: 'cam1' }, 0]]],
  reset: ['Factory reset', 'Wait until the converter has started. Hold the reset button for 6 seconds. The display flashes red and green. When it stops, the name and the network settings are back to the first values.', 12, [...[0, 1, 2, 3, 4, 5].map(i => [{ led: i % 2 ? 'green' : 'red' }, i * 500]), [{ led: 'cam1' }, 3200]]] };
$('keys').innerHTML = [['boot', 'Switch it on'], ['name', 'Name'], ['program', 'On air'], ['preview', 'On preview'], ['reset', 'Hold the reset button']].map(([k, n]) => `<button data-k="${k}" aria-pressed="false">${n}</button>`).join('');
function post() { try { parent.postMessage({ sim: { h: $('w').offsetHeight, state: { ...st } } }, '*'); } catch (e) {} }
function press(k) { const a = A[k]; if (!a) return; T.forEach(clearTimeout); T = []; $('say').innerHTML = `<b>${a[0]}</b>${a[1]} ${[].concat(a[2]).map(p => `<a href="${STUDIO_DOC}#page=${p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join(' ')}`; document.querySelectorAll('#keys button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k == k)); a[3].forEach(([o, t]) => t ? T.push(setTimeout(() => show(o), t)) : show(o)); post(); }
$('keys').addEventListener('click', e => e.target.dataset.k && press(e.target.dataset.k));
addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) return; const k = g.act || (g.go || '').replace(/^k:/, ''); if (A[k]) press(k); });
addEventListener('resize', post); $('say').innerHTML = '<b>Try the display</b>Choose what happens. The display on the 3D model follows.'; show({});
