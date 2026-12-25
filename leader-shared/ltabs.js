/* The setting list of the guide, made from the same menu data as the working screen (ui.js), so that both always agree. One tab per key. */
function LeaderTabs(D, roots) {
  const flat = s => s.replace(/-\n/, '').replace(/\n/g, ' '), out = [], used = new Set();
  for (const [name, list] of roots) { const items = [], walk = (m, at) => { if (used.has(m)) return; used.add(m); const M = D.menus[m], kids = []; if (/^netq[2-7]$|^rcl[1-4]$/.test(m)) return;
      M.f.forEach((c, i) => [].concat(c || []).forEach((e, j) => { if (e.up) return; if (e.lo) { if (D.menus[e.m]) kids.push([e.m, at]); return; } if (/\n(YES|NO|CANCEL)$/.test(e.n) || /^[←→]$/.test(e.n)) return; const n = flat(e.n), o = e.v ? e.v.join(', ') : e.num ? `${e.num[0]} to ${e.num[2]}, normally ${e.num[1]}` : undefined;
        items.push({ n: n, at: [at, 'F' + (i + 1)].filter(Boolean).join(', '), what: e.w, opts: o, p: e.p, go: [m, i, j].join('|') }); if (e.m && D.menus[e.m]) kids.push([e.m, at ? at + ' > ' + n : n]); })); kids.forEach(k => walk(...k)); };
    list.forEach(m => walk(m, D.menus[m].t && list.length > 1 && m != list[0] ? D.menus[m].t : '')); out.push({ n: name, p: D.menus[list[0]].p, items }); }
  return out; }
