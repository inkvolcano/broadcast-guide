/* Working touch screen of the Soundcraft Vi1. Needs MANUAL, SCREENS and PICS (content.js) and VI1 (display.js). */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';');
document.body.insertAdjacentHTML('afterbegin', `<main><div class="keys" id="keys" role="group" aria-label="Groups of pages"></div><div id="scr" aria-live="polite"></div>
<div class="nav"><button data-a="page:-1">Previous page</button><button data-a="page:1">Next page</button></div></main>`);
const st = { s: 0, t: 0, in: 'in/home', out: 'menu/main' }, set = {}, mod = (a, n) => (a % n + n) % n, link = p => Array.isArray(p) ? p.map(link).join(', ') : `<a href="${MANUAL.url}#page=${p}" target="_blank" rel="noopener">manual, PDF page ${p}</a>`;
let hits = [], left = 0;
$('#keys').innerHTML = SCREENS.map((s, i) => `<button data-s="${i}">${esc(s.n)}</button>`).join('');
const id = () => SCREENS[st.s].id + '/' + SCREENS[st.s].tabs[st.t].id;
const paint = () => { const g = $('#pic').getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); hits = []; VI1.draw(g, id(), set, hits); };
function draw() {
  const s = SCREENS[st.s], t = s.tabs[st.t], opens = t.open || s.open; st[VI1.half(id())] = id(); left = $('.wide')?.scrollLeft || 0;
  document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s == st.s));
  $('#scr').innerHTML = `<div id="tabs" role="tablist">${s.tabs.map((x, i) => `<button role="tab" data-t="${i}" aria-selected="${i == st.t}">${esc(x.n)}</button>`).join('')}</div><h1>${esc(t.n)}</h1><p>${esc(t.what)} ${link(t.p)}</p>` +
    `<figure><div class="wide"><canvas id="pic" width="1600" height="450" role="img" aria-label="The ${esc(t.n)} page as the manual shows it. Press its fields and buttons to try them."></canvas></div><figcaption>${VI1.half(id()) == 'in' ? 'Lower' : 'Upper'} half of the screen.${opens ? ' Opens with ' + esc(opens) + '.' : ''} Redrawn from the ${link(PICS[id()])}, with the names and values of that picture.<span class="hint">Swipe the screen sideways to see all of it.</span></figcaption></figure>` +
    `<ul class="fields" aria-label="What is on this page">${t.L.map(x => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ul>`;
  $('.wide').scrollLeft = left; paint();
  parent.postMessage({ sim: { h: $('main').offsetHeight + 2, state: { ...st, id: id(), set: { ...set } } } }, '*');
}
const open = (s, t = 0) => { st.s = s; st.t = t; draw(); };
function act(a) { const [k, v] = a.split(':'); if (k == 'page') { const n = st.t + +v, s = SCREENS[st.s]; if (s.tabs[n]) open(st.s, n); else { const j = mod(st.s + +v, SCREENS.length); open(j, v > 0 ? 0 : SCREENS[j].tabs.length - 1); } } }
function go(g) { if (g == 'in/bus2') g = 'in/bus'; const [a, b] = g.split('/'), i = SCREENS.findIndex(s => s.id == a); if (i >= 0) open(i, Math.max(0, SCREENS[i].tabs.findIndex(t => t.id == b))); }
const hitAt = e => { const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) * 1600 / r.width, y = (e.clientY - r.top) * 450 / r.height; return hits.findLast(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h); };
document.addEventListener('click', e => {
  if (e.target.id == 'pic') { const h = hitAt(e); if (!h) return; if (h.act.open) return go(h.act.open == id() ? { in: 'in/home', out: 'out/home' }[SCREENS[st.s].id] || id() : h.act.open); set[h.act.k] = h.act.v; if (/^in\/(gate|dees)\.o7$/.test(h.act.k)) { const v = h.act.v; delete set[h.act.k]; return go(v ? 'in/dees' : 'in/gate'); } return draw(); }
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.a) act(d.a); else if (d.s) open(+d.s); else if (d.t) { open(st.s, +d.t); $('[data-t="' + st.t + '"]').focus(); }
});
document.addEventListener('pointermove', e => { if (e.target.id == 'pic') e.target.classList.toggle('on', !!hitAt(e)); });
addEventListener('message', e => { if (e.source != parent) return; const g = e.data?.guide; if (g?.act) act(g.act); if (g?.go) go(g.go); });
addEventListener('resize', draw); document.fonts?.ready.then(draw); draw();
}
