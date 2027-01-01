/* Reactions of the TM3 practice screen. sw: wipe, load: play key, k:group|key, s: status key, f: fader. go('pre|NAME'), go('browse'), go('key|Stop'), go('mon'). */
{
const $ = i => document.getElementById(i), cv = $('cv'), C = cv.getContext('2d'), esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt() + ';'); try { const t = parent.document.documentElement.dataset.theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
const mod = (/[?&]m=(\w)/.exec(location.search) || [])[1] || 's', L = TM3P[mod], A = mod == 'g' ? 1000 : 0, OP = A ? 1022 : 24; let S = TM3_NEW(mod), say; const hello = ['The screen in use', 'Wipe sideways over the screen to see the other presets. Start, Stop and Reset Loudness control the measurement.', OP]; say = hello;
const nm = i => [L[i].n, L[i].w, L[i].p], ACT = {
  sw: d => { const n = L.length, i = S.br ?? S.pre; S.br = (i + +d + n) % n; say = [L[S.br].n, 'This is a preview. Touch the white arrow to load it, or wipe again.', OP]; },
  load: () => { if (S.br == null) return say = ['Wipe first', 'The arrow comes up when you wipe over the screen.', OP]; S.pre = S.br; S.br = null; S.g = TM3_NEW().g; say = nm(S.pre); },
  k: v => { const [g, k] = v.split('|'), G = S.g[+g], who = L[S.pre].c.filter(c => c[0] == 'keys').length > 1 ? ' Only for this channel pair.' : '', P = A ? 1048 : 43; if (/^start/i.test(k)) { G.run = 1; G.off = 0; say = ['The measurement runs', 'The integrated loudness I and the range LRA count from here on.' + who, P]; } else if (/^stop/i.test(k)) { G.run = 0; say = ['The measurement is stopped', 'This is the end point of the program. Start is available again.' + who, P]; } else { G.off = 1; say = ['The values are back to zero', 'Use this before a new program.' + who, P]; } },
  s: k => { say = [k, /Next|Prev/.test(k) ? 'Goes to the next or previous channel.' : 'The unit changes to another view of the status bytes. The manual does not picture that view with this preset, so the copy stays as it is.', 1059]; },
  f: p => { if (p !== '') S.lv = TM3_PL(+p); say = ['Level ' + S.lv, 'Slide the white lines up or down. It changes Line Out and Phones, not the AES3 outputs.', [1057, 1058]]; },
  w: () => { S = TM3_NEW(mod); say = hello; }
};
const act = a => { const i = a.indexOf(':'), k = a.slice(0, i), v = a.slice(i + 1); if (S.br != null && /^[ksf]$/.test(k)) return; ACT[k] && ACT[k](v); show(); };
const go = q => { ACT.w(); S.miss = 0; const [a, b] = q.split('|'), f = L.findIndex(p => p.n == b); if (a == 'pre' && f >= 0) { S.pre = f; say = nm(f); } else if (a == 'browse') ACT.sw(1); else if (a == 'key') { if (A && /^Channel|^Next|^Prev/.test(b)) { S.pre = L.findIndex(p => /STATUS/.test(p.n)); ACT.s(b); } else ACT.k('0|' + b); } else if (a == 'mon' && A) { S.pre = L.findIndex(p => /MON/.test(p.n)); ACT.f(''); } else S.miss = 1; show(); };
const post = () => { try { const { hot, ...q } = S; parent.postMessage({ sim: { h: document.documentElement.scrollHeight, state: { tm: JSON.parse(JSON.stringify(q)) } } }, '*'); } catch (e) {} };
function show() { TM3_DRAW(C, 544, 960, S); $('say').innerHTML = `<b>${esc(say[0])}</b>${esc(say[1])}<br>` + [say[2]].flat().map(n => `<a href="${TMP.link(n)}" target="_blank" rel="noopener">${TMP.label(n)}</a>`).join(''); post(); }
let dn = null; const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 320, (e.clientY - r.top) / r.height * 565]; }, hit = (x, y) => [...S.hot].reverse().find(q => x >= q[0] && y >= q[1] && x <= q[0] + q[2] && y <= q[1] + q[3]), fad = (h, y) => act('f:' + (y - h[1]) / h[3]);
cv.addEventListener('pointerdown', e => { const [x, y] = at(e), h = hit(x, y); dn = { x, y, h }; try { cv.setPointerCapture(e.pointerId); } catch (_) {} if (h && h[4] == 'f:') fad(h, y); });
cv.addEventListener('pointermove', e => { if (dn && dn.h && dn.h[4] == 'f:') fad(dn.h, at(e)[1]); });
cv.addEventListener('pointerup', e => { if (!dn) return; const [x] = at(e), d = x - dn.x, h = dn.h; dn = null; if (h && h[4] == 'f:') return; if (Math.abs(d) > 30) act('sw:' + (d < 0 ? 1 : -1)); else if (h) act(h[4]); });
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act(b.dataset.a); });
addEventListener('message', e => { const g = e.data && e.data.guide; if (!g) return; if (g.theme) document.documentElement.dataset.theme = g.theme; if (g.act) act(g.act); if (g.go) go(g.go); });
addEventListener('resize', post); window.__tek = { act, go, get S() { return S; }, get say() { return say; } }; show(); document.fonts && document.fonts.ready.then(show);
}
