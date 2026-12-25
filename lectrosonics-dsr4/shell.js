/* Page around a practice display, shared by the Lectrosonics guides. o: { doc, W, H, key (name in the state), draw(c, W, H, vm), vm(), act(a), go(p), say(), leds(), tick(), hit(x, y), pressed(a) }
   Buttons: data-a = tap, data-h = hold. off = PDF page minus printed page. Two buttons together have their own button. */
function LXShell(o) {
  const $ = i => document.getElementById(i), cv = $('cv'); let prev = '', last = '';
  const show = () => { const v = o.vm(), s = JSON.stringify(v), say = o.say(); if (s != prev || show.f) { o.draw(cv.getContext('2d'), cv.width, cv.height, v); prev = s; show.f = 0; } cv.setAttribute('aria-label', 'Display: ' + (v.h || v.v));
    const b = $('say'); if (b.dataset.s != say.join()) { b.innerHTML = '<b></b><span></span> <a target="_blank" rel="noopener"></a>'; b.children[0].textContent = say[0]; b.children[1].textContent = say[1]; b.children[2].textContent = 'Manual, page ' + say[2]; b.children[2].href = o.url ? o.url(say[2]) : o.doc + '#page=' + (say[2] + (o.off || 0)); b.dataset.s = say.join(); }
    if (o.pressed) document.querySelectorAll('[aria-pressed]').forEach(b => b.setAttribute('aria-pressed', !!o.pressed(b.dataset.a)));
    const st = { [o.key]: v, led: o.leds ? o.leds() : {} }, k = JSON.stringify(st) + document.documentElement.scrollHeight; if (k != last) { last = k; try { parent.postMessage({ sim: { h: $('w').offsetHeight, state: st } }, '*'); } catch (e) {} } };
  const doA = a => { o.act(a); show(); };
  document.querySelectorAll('[data-a]').forEach(b => { let t, held; b.onpointerdown = () => { held = 0; if (b.dataset.h) t = setTimeout(() => { held = 1; doA(b.dataset.h); }, 700); }; b.onpointerleave = b.onpointercancel = () => clearTimeout(t); b.onclick = () => { clearTimeout(t); if (!held) doA(b.dataset.a); held = 0; }; });
  document.addEventListener('keydown', e => { if (document.activeElement != cv) return; const m = { ArrowUp: 'up', ArrowDown: 'dn', Enter: 'menu', Escape: 'back' }[e.key]; if (m) { e.preventDefault(); doA((e.shiftKey && (m == 'up' || m == 'dn') ? 'm' : '') + m); } });
  if (o.hit) cv.onclick = e => { const r = cv.getBoundingClientRect(); o.hit((e.clientX - r.left) / r.width * o.W, (e.clientY - r.top) / r.height * o.H); show(); };
  setInterval(() => { if (o.tick) o.tick(); if (!document.hidden) show(); }, 200);
  addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) { if (e.data && e.data.theme) document.documentElement.dataset.theme = e.data.theme; return; } if (g.act) doA(g.act); if (g.go != null) { o.go(g.go); show(); } });
  new ResizeObserver(() => { show.f = 1; show(); }).observe($('w')); show(); return { show, act: doA };
}
