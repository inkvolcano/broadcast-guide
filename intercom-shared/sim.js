/* Small frame for a practice panel in menu.html. Styles: ../studio-tech-shared/panel.css and panel.css here.
 ICSim({ S, html, paint(S, $) -> state for the 3D model, act: { name(arg) }, down(id), up(id, quick), set(key, value), tick(S), every })
 In html: data-act="name:arg" (tap), data-hold="id" (hold), data-f="key" (select, slider or checkbox).
 go strings: "name:arg", "hold:id", "up:id", "tap:id", "key=value", "#id" (shows a part of the panel), several with a comma. */
function ICSim(C) {
  try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], S = C.S, held = {};
  const box = document.createElement('main'); document.body.prepend(box); let last = {};
  const send = s => { last = s || last; parent.postMessage({ sim: { h: Math.ceil(document.body.getBoundingClientRect().height), state: last } }, '*'); };
  const paint = () => { for (const e of $$('[data-f]')) if (e != document.activeElement || e.type != 'range') { if (e.type == 'checkbox') e.checked = !!S[e.dataset.f]; else if (e.value != S[e.dataset.f]) e.value = S[e.dataset.f]; } send(C.paint(S, $, $$)); };
  const down = id => { if (held[id]) return; held[id] = performance.now(); C.down?.(id); paint(); }, up = (id, q) => { if (!held[id]) return; const t = performance.now() - held[id]; held[id] = 0; C.up?.(id, q || t < 350); paint(); };
  const act = a => { const [n, v] = a.split(/:(.*)/s); C.act[n](v); paint(); }, set = (k, v) => { S[k] = v; C.set?.(k, v); paint(); };
  function draw() { box.innerHTML = typeof C.html == 'function' ? C.html(S) : C.html;
    $$('[data-act]').forEach(e => e.onclick = () => act(e.dataset.act));
    $$('[data-hold]').forEach(e => { const i = e.dataset.hold; e.onpointerdown = v => { try { e.setPointerCapture(v.pointerId); } catch (x) {} down(i); }; e.onpointerup = e.onpointercancel = e.onblur = () => up(i); e.onkeydown = v => (v.key == ' ' || v.key == 'Enter') && !v.repeat && (v.preventDefault(), down(i)); e.onkeyup = v => (v.key == ' ' || v.key == 'Enter') && up(i); });
    $$('[data-f]').forEach(e => e[e.type == 'range' ? 'oninput' : 'onchange'] = () => set(e.dataset.f, e.type == 'checkbox' ? +e.checked : isNaN(e.value) || e.value === '' ? e.value : +e.value)); }
  function go(q) { for (const a of String(q).split(',')) { if (a[0] == '#') { C.show?.(a.slice(1)); paint(); $$('.hit').forEach(e => e.classList.remove('hit')); const e = $(a); if (!e) throw Error('no ' + a); e.classList.add('hit'); e.scrollIntoView({ block: 'nearest' }); } else if (/^[\w]+=/.test(a)) { const [k, v] = a.split('='); if (!(k in S)) throw Error('no setting ' + k); set(k, isNaN(v) ? v : +v); } else { const [n, v] = a.split(':'); if (n == 'hold') down(v); else if (n == 'up') up(v); else if (n == 'tap') { down(v); setTimeout(() => up(v, true), 80); } else if (C.act[n]) act(a); else throw Error('no action ' + a); } } }
  addEventListener('message', e => { const q = e.data && e.data.guide; if (q) go(q.act || q.go); }); addEventListener('resize', () => send());
  window.__sim = { go, st: S }; const api = { paint, draw: () => { draw(); paint(); }, S, go }; draw(); paint(); if (C.every) setInterval(() => C.tick(S) !== false && paint(), C.every); new ResizeObserver(() => send()).observe(document.body); return api;
}
