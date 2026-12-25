/* The setting list of an XGA guide, made from the same menu tree as the working screen, so that both always agree. One tab per key. Needs tree.js, core.js, help.js and ui.js. */
function XgaList(skip) {
  const X = window.XGA, U = window.XGAUI, S = new X.State(), out = [], NO = /(YES|NO|CANCEL|COMPLETE|up menu|next menu|prev menu)$/, pg = r => U.modes[r]?.[2] || U.keys[r.toLowerCase()]?.[2];
  const help = q => { for (const [r, t, g] of window.XHELP) if (r.test(q)) return [typeof t == 'function' ? t(S, q) : t, typeof g == 'function' ? g(S, q) : g]; return ['', 0]; }, dial = f => f.replace(/^D/, 'F·D ');
  for (const r of ['PIC', 'WFM', 'VECT', 'AUDIO', 'STATUS', 'MULTI', 'PSET', 'INPUT', 'CAP', 'SYS']) { const items = [], seen = new Set();
    if (r == 'PSET') items.push({ n: 'No. 1 to No. 5', at: 'press PSET, F1 to F5', what: 'Loads a preset.', p: pg('PSET'), go: 'PSET' }, { n: 'more', at: 'press PSET, F·D 1', what: 'The next five presets, up to number 30.', p: pg('PSET'), go: 'PSET' });
    (function w(L, path, at) { for (const n of L) { const k = X.flat(n.l), q = path + '>' + k; if (NO.test(k) || seen.has(q) || skip && skip.test(q)) continue; seen.add(q); const [t, p] = help(q);
      items.push({ n: k, at: [at, dial(n.f)].filter(Boolean).join(', '), what: t, opts: n.o ? n.o.join(', ') : n.n ? `${n.n[0]} to ${n.n[2]}${n.n[3] || ''}, normally ${n.n[1]}` : undefined, p: p || n.p, go: q }); if (n.c) w(n.c, q, at ? at + ' > ' + k : k); } })(window.XTREE[r], r, '');
    out.push({ n: r, p: pg(r), items }); }
  return out; }
