/* Working display of the Midas M32 family. What each knob does comes from the manual's text; the picture of a tab only appears where Midas shows one.
   Needs MANUAL, SCREENS and PICS (content.js) and M32LCD (../midas-m32/display.js). */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';');
document.body.insertAdjacentHTML('afterbegin', `<main><div class="keys" id="keys" role="group" aria-label="Screens"></div><div id="scr" aria-live="polite"></div>
<div class="nav"><button data-a="page:-1">Left</button><button data-a="page:1">Right</button><button data-a="layer:-1">Up</button><button data-a="layer:1">Down</button></div></main>`);
const st = { s: 0, t: 0, l: 0, in: 0, bus: 0 }, set = {}, mod = (a, n) => (a % n + n) % n, LIVE = MANUAL.live, link = p => Array.isArray(p) ? p.map(link).join(', ') : typeof p == 'string' ? `<a href="${LIVE.url}#page=${LIVE.pdf(+p.slice(4))}" target="_blank" rel="noopener">DN32-LIVE guide, page ${p.slice(4)}</a>` : `<a href="${MANUAL.url}#page=${p + MANUAL.offset}" target="_blank" rel="noopener">manual, page ${p}</a>`;
let hits = [];
$('#keys').innerHTML = SCREENS.map((s, i) => `<button data-s="${i}">${esc(s.key || s.n)}</button>`).join('');
const id = () => SCREENS[st.s].id + '/' + SCREENS[st.s].tabs[st.t].id;
const paint = () => { const c = $('#pic'); if (!c) return; const g = c.getContext('2d'); g.setTransform(2, 0, 0, 2, 0, 0); hits = []; M32LCD.draw(g, id(), set, hits); };
function draw() {
  const s = SCREENS[st.s], t = s.tabs[st.t], L = t.L[st.l], pic = PICS[id()] && M32LCD.D[id()];
  document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s == st.s));
  $('#scr').innerHTML = `<div id="tabs" role="tablist">${s.tabs.map((x, i) => `<button role="tab" data-t="${i}" aria-selected="${i == st.t}">${esc(x.n)}</button>`).join('')}</div><h1>${esc(t.n)}</h1><p>${esc(t.what)} ${link(t.p)}</p>` +
    (t.list ? `<ul class="list">${t.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '') +
    (pic ? `<figure><canvas id="pic" width="1760" height="1068" role="img" aria-label="The ${esc(t.n)} tab as the manual shows it. Press its tabs, lists and tick boxes to try them."></canvas><figcaption>Redrawn from the ${link(PICS[id()])}. The names and values are the ones in that picture. Press tabs, lists and tick boxes to try them.</figcaption></figure>` : '<p class="no-pic">The manual has no picture of this tab, so we describe it in words only.</p>') +
    (t.L.length > 1 ? `<p class="lay">Page ${st.l + 1} of ${t.L.length}</p>` : '') +
    (L ? `<ol aria-label="The six knobs under the display">${L.map((x, i) => x ? `<li><b>${i + 1}. ${esc(x[0])}</b>${x[1] ? `<span><i>Turn</i> ${esc(x[1])}</span>` : ''}${x[2] ? `<span><i>Press</i> ${esc(x[2])}</span>` : ''}</li>` : `<li class="no"><b>${i + 1}.</b><span>Not described</span></li>`).join('')}</ol>` : '');
  paint();
  parent.postMessage({ sim: { h: $('main').offsetHeight + 2, state: { ...st, id: id(), set: { ...set } } } }, '*');
}
const open = (s, t = 0) => { st.s = s; st.t = t; st.l = 0; draw(); };
function act(a) {
  const [k, v] = a.split(':'), n = +v, s = SCREENS[st.s];
  if (k == 'page') return open(st.s, mod(st.t + n, s.tabs.length));
  if (k == 'layer') st.l = Math.max(0, Math.min(s.tabs[st.t].L.length - 1, st.l + n));
  else if (k == 'in' || k == 'bus') st[k] = n;
  draw();
}
function go(g) { const [a, b] = g.split('/'), i = SCREENS.findIndex(s => s.id == a); if (i >= 0) open(i, Math.max(0, SCREENS[i].tabs.findIndex(t => t.id == b))); }
const hitAt = e => { const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) * 880 / r.width, y = (e.clientY - r.top) * 534 / r.height; return hits.findLast(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h); };
document.addEventListener('click', e => {
  if (e.target.id == 'pic') { const h = hitAt(e); if (!h) return; if (h.act.tab) { if (SCREENS[st.s].tabs[st.t].lcd == h.act.tab) return; const i = SCREENS[st.s].tabs.findIndex(t => t.lcd == h.act.tab || h.act.tab == 'talkback' && t.id == 'talk-a'); if (i >= 0) open(st.s, i); } else { set[h.act.k] = h.act.v; draw(); } return; }
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.a) act(d.a); else if (d.s) open(+d.s); else if (d.t) { open(st.s, +d.t); $('[data-t="' + st.t + '"]').focus(); }
});
document.addEventListener('pointermove', e => { if (e.target.id == 'pic') e.target.classList.toggle('on', !!hitAt(e)); });
addEventListener('message', e => { if (e.source != parent) return; const g = e.data?.guide; if (g?.act) act(g.act); if (g?.go) go(g.go); });
addEventListener('resize', draw); document.fonts?.ready.then(draw); draw();
}
