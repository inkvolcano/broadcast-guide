/* Working display of the X32 family. What each encoder does comes from the manual's text; the picture of a tab only appears where Behringer shows one.
   Needs SCREENS, x32-display.js and X32DEV = { id, url, offset }. */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';');
document.body.insertAdjacentHTML('afterbegin', `<main><div class="keys" id="keys" role="group" aria-label="Screens"></div><div id="scr" aria-live="polite"></div>
<div class="nav"><button data-a="page:-1">Page left</button><button data-a="page:1">Page right</button><button data-a="layer:-1">Layer up</button><button data-a="layer:1">Layer down</button></div></main>`);
const st = { s: 0, t: 0, l: 0, in: 0, bus: 0 }, mod = (a, n) => (a % n + n) % n, link = p => `<a href="${X32DEV.url}#page=${p + X32DEV.offset}" target="_blank" rel="noopener">manual, page ${p}</a>`;
$('#keys').innerHTML = SCREENS.map((s, i) => `<button data-s="${i}">${esc(s.key || s.n)}</button>`).join('');
function draw() {
  const s = SCREENS[st.s], t = s.tabs[st.t], L = t.L[st.l], id = s.id + '/' + t.id, pic = lcdPictured(id, st.l, X32DEV.id);
  document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s == st.s));
  $('#scr').innerHTML = `<div id="tabs" role="tablist">${s.tabs.map((x, i) => `<button role="tab" data-t="${i}" aria-selected="${i == st.t}">${esc(x.n)}</button>`).join('')}</div><h1>${esc(t.n)}</h1><p>${esc(t.what)} ${t.p ? link([].concat(t.p)[0]) : ''}</p>` +
    (pic ? `<figure><canvas id="pic" width="1000" height="600" role="img" aria-label="The ${esc(t.n)} tab as Behringer shows it"></canvas><figcaption>Redrawn from ${pic.p ? link(pic.p) : pic.t}. The names and values are the ones in that picture.</figcaption></figure>` : `<p class="no-pic">The manual ${t.L.length > 1 && lcdPictured(id, 0, X32DEV.id) ? 'has no picture of this layer' : 'has no picture of this tab'}, so we describe it in words only.</p>`) +
    (t.L.length > 1 ? `<p class="lay">Layer ${st.l + 1} of ${t.L.length}</p>` : '') +
    (L ? `<ol aria-label="The six knobs under the display">${L.map((x, i) => x ? `<li><b>${i + 1}. ${esc(x[0])}</b>${x[1] ? `<span><i>Turn</i> ${esc(x[1])}</span>` : ''}${x[2] ? `<span><i>Press</i> ${esc(x[2])}</span>` : ''}</li>` : `<li class="no"><b>${i + 1}.</b><span>Not described</span></li>`).join('')}</ol>` : '');
  if (pic) lcdDraw.draw($('#pic').getContext('2d'), id);
  parent.postMessage({ sim: { h: $('main').offsetHeight + 2, state: { ...st } } }, '*');
}
function act(a) {
  const [k, v] = a.split(':'), n = +v;
  if (k == 'page') { st.t = mod(st.t + n, SCREENS[st.s].tabs.length); st.l = 0; }
  else if (k == 'layer') st.l = Math.max(0, Math.min(SCREENS[st.s].tabs[st.t].L.length - 1, st.l + n));
  else if (k == 'in' || k == 'bus') st[k] = n;
  draw();
}
function go(g) { const [a, b] = g.split('/'), i = SCREENS.findIndex(s => s.id == a); if (i < 0) return; st.s = i; st.t = Math.max(0, SCREENS[i].tabs.findIndex(t => t.id == b)); st.l = 0; draw(); }
document.addEventListener('click', e => { const d = e.target.closest('button')?.dataset; if (!d) return; if (d.a) act(d.a); else if (d.s) { st.s = +d.s; st.t = st.l = 0; draw(); } else if (d.t) { st.t = +d.t; st.l = 0; draw(); $('[data-t="' + st.t + '"]').focus(); } });
addEventListener('message', e => { if (e.source != parent) return; const g = e.data?.guide; if (g?.act) act(g.act); if (g?.go) go(g.go); });
addEventListener('resize', draw); document.fonts?.ready.then(draw); draw();
}
