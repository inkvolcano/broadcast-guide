/* Working screen of the Midas PRO1. Needs MANUAL, QSG, SCREENS and PICS (content.js) and PRO (display.js). */
{
PRO.one = 1;
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';');
document.body.insertAdjacentHTML('afterbegin',  `<main><div class="keys" id="keys" role="group" aria-label="Groups of pages"></div><div id="scr" aria-live="polite"></div>
<div class="nav"><button data-a="page:-1">Previous page</button><button data-a="page:1">Next page</button></div></main>`);
const st = { s: 0, t: 0 };
const set = {}, mod = (a, n) => (a % n + n) % n, link = p => typeof p?.[0] == 'string' ? `<a href="${p[1]}" target="_blank" rel="noopener">${esc(p[0])}</a>` : Array.isArray(p) ? p.map(link).join(', ') : `<a href="${p > 1000 ? QSG.url + '#page=' + (p - 1000) : MANUAL.url + '#page=' + (p + 18)}" target="_blank" rel="noopener">${p > 1000 ? 'quick start guide, PDF page ' + (p - 1000) : 'manual page ' + p}</a>`;
let hits = [], left = 0;
$('#keys').innerHTML = SCREENS.map((s, i) => `<button data-s="${i}">${esc(s.n)}</button>`).join('');
const id = () => SCREENS[st.s].id + '/' + SCREENS[st.s].tabs[st.t].id;
const paint = () => { const g = $('#pic').getContext('2d'); hits = []; g.setTransform(2, 0, 0, 2, 0, 0); PRO.draw(g, id(), set, hits); };
function draw() {
  const s = SCREENS[st.s], t = s.tabs[st.t], opens = t.open || s.open; left = $('.wide')?.scrollLeft || 0;
  document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s == st.s));
  $('#scr').innerHTML = `<div id="tabs" role="tablist">${s.tabs.map((x, i) => `<button role="tab" data-t="${i}" aria-selected="${i == st.t}">${esc(x.n)}</button>`).join('')}</div><h1>${esc(t.n)}</h1><p>${esc(t.what)} ${link(t.p)}</p>` +
    `<figure><div class="wide"><canvas id="pic" width="2048" height="1536" role="img" aria-label="The ${esc(t.n)} page as the manual shows it. Press its fields and buttons to try them."></canvas></div><figcaption>Opens with ${esc(opens)}. Redrawn from the ${link(PICS[id()])}, with the names and values of that picture.</figcaption></figure>` +
    `<ul class="fields" aria-label="What is on this page">${t.L.map(x => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join('')}</ul>`;
  $('.wide').scrollLeft = left; paint();
  parent.postMessage({ sim: { h: $('main').offsetHeight + 2, state: { ...st, id: id(), set: { ...set } } } }, '*');
}
const hist = [], open = (s, t = 0) => { hist.push([st.s, st.t]); st.s = s; st.t = t; draw(); };
function act(a) { const [k, v] = a.split(':'); if (k == 'page') { const n = st.t + +v, s = SCREENS[st.s]; if (s.tabs[n]) open(st.s, n); else { const j = mod(st.s + +v, SCREENS.length); open(j, v > 0 ? 0 : SCREENS[j].tabs.length - 1); } } }
function go(g) { const [a, b] = g.split('/'), i = SCREENS.findIndex(s => s.id == a); if (i >= 0) open(i, Math.max(0, SCREENS[i].tabs.findIndex(t => t.id == b))); }
const hitAt = e => { const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) * PRO.W / r.width, y = (e.clientY - r.top) * PRO.H / r.height; return hits.findLast(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h); };
document.addEventListener('click', e => {
  if (e.target.id == 'pic') { const h = hitAt(e); if (!h) return; if (h.act.set) Object.assign(set, h.act.set); if (h.act.back) { const b = hist.pop(); return b ? (st.s = b[0], st.t = b[1], draw()) : draw(); } if (h.act.open) return go(h.act.open); return draw(); }
  const d = e.target.closest('button')?.dataset; if (!d) return;
  if (d.a) act(d.a); else if (d.s) open(+d.s); else if (d.t) { open(st.s, +d.t); $('[data-t="' + st.t + '"]').focus(); }
});
document.addEventListener('pointermove', e => { if (e.target.id == 'pic') e.target.classList.toggle('on', !!hitAt(e)); });
addEventListener('message', e => { if (e.source != parent) return; const g = e.data?.guide; if (g?.act) act(g.act); if (g?.go) go(g.go); });
addEventListener('resize', draw); document.fonts?.ready.then(draw); draw();
}
