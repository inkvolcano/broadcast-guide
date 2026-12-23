/* Signal helper of the MD-LX: pick a mode and what comes in, see what goes out and the colour of the two lights. */
{
try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t } catch (e) { }
const $ = i => document.getElementById(i); let mode = 0; const inp = { h: 2, s: 0 }, NAME = { h: 'HDMI input', s: 'SDI input' }, SHOW = ['#f59a1c', '#ff3b2e', '#2fe05a'];
const pick = (id, list, cur) => $(id).innerHTML = list.map((t, i) => `<button data-set="${id}" data-v="${i}" aria-pressed="${i == cur}">${t}</button>`).join('');
const text = f => !f ? 'Nothing: neither input is active' : inp[f] ? `${NAME[f]}, ${FLOW.signals[inp[f]]}` : `${NAME[f]}, but nothing comes in there`;
function drawing(r) {
  const wire = (f, y2) => { if (!f || !inp[f]) return ''; const y = f == 'h' ? 34 : 96; return `<path d="M112 ${y}C170 ${y} 170 ${y2} 222 ${y2}" class="${f}"/><path d="M220 ${y2 - 5}l9 5l-9 5z" class="t${f}"/>` };
  const box = (x, y, t, c, on) => `<g><rect x="${x}" y="${y - 19}" width="104" height="38" rx="4" class="b${on ? ' on' : ''}"/><text x="${x + 52}" y="${y}">${t}</text>${c == null ? '' : `<circle cx="${x + 13}" cy="${y}" r="5" fill="${SHOW[c]}"/>`}</g>`;
  $('draw').innerHTML = wire(r.hdmi, 34) + wire(r.sdi, 96) + box(8, 34, '&#160;&#160;HDMI INPUT', inp.h, inp.h) + box(8, 96, '&#160;&#160;SDI INPUT', inp.s, inp.s) + box(230, 34, 'HDMI OUTPUT', null, inp[r.hdmi]) + box(230, 96, 'SDI OUTPUT', null, inp[r.sdi]);
}
function draw() {
  const r = FLOW.route(mode, inp.h, inp.s), m = FLOW.modes[mode];
  $('mode').innerHTML = FLOW.modes.map((o, i) => `<button data-set="mode" data-v="${i}" aria-pressed="${i == mode}"><b>${i + 1}</b><span>${o.n}</span></button>`).join('');
  pick('h', FLOW.signals, inp.h); pick('s', FLOW.signals, inp.s); $('what').textContent = m.what; drawing(r);
  $('out').innerHTML = [['HDMI OUTPUT sends', text(r.hdmi)], ['SDI OUTPUT sends', text(r.sdi)], ['HDMI INPUT LOCK light', FLOW.lock[inp.h]], ['SDI INPUT LOCK light', FLOW.lock[inp.s]]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join(''); post();
}
function post() { parent.postMessage({ sim: { h: $('w').offsetHeight + 30, state: { h: inp.h, s: inp.s } } }, '*') }
document.addEventListener('click', e => { const b = e.target.closest('[data-set]'); if (!b) return; const { set, v } = b.dataset; if (set == 'mode') mode = +v; else inp[set] = +v; draw(); document.querySelector(`[data-set=${set}][data-v="${v}"]`).focus() });
/* go: "mode|HDMI signal|SDI signal"; an x keeps what is there */
addEventListener('message', e => { const g = e.source == parent && e.data?.guide; if (!g?.go) return; const [m, h, s] = g.go.split('|'); if (m != 'x') mode = +m; if (h && h != 'x') inp.h = +h; if (s && s != 'x') inp.s = +s; draw() });
draw(); new ResizeObserver(post).observe($('w'));
}
