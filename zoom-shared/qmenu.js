/* Setting lists of the Zoom Q cameras. DEF = { TITLE: [page, text, [[name, value, page, text, texts of the choices], ...]], ... }
   value: 'A;*B;C' choices (* = the one that is set at the start), '>Title' opens another list, '!x' opens the special screen x, '?Question' asks yes or no.
   QMENU(DEF) keeps the settings; .tap() gives the next screen, .items() the entries for the guide. */
const QMENU = DEF => {
  const set = {}, M = { DEF, set }; const cut = s => s.split(';').map(x => x.replace(/^\*/, '')), key = (t, n) => t + '>' + n;
  M.reset = () => { for (const [t, [, , rows]] of Object.entries(DEF)) for (const [n, v] of rows) if (!/^[>!?]/.test(v)) set[key(t, n)] = Math.max(0, v.split(';').findIndex(x => x[0] == '*')); }; M.reset();
  M.row = (t, n) => DEF[t][2].find(r => r[0] == n); M.val = (t, n) => cut(M.row(t, n)[1])[set[key(t, n)]]; M.put = (t, n, v) => { set[key(t, n)] = cut(M.row(t, n)[1]).indexOf(v); };
  M.list = t => ({ k: 'list', t, sel: 0, off: 0 });
  M.rows = (f, skip) => f.k == 'pick' ? cut(M.row(f.l, f.t)[1]).map((n, i) => ({ n, c: i == set[key(f.l, f.t)] })) : DEF[f.t][2].filter(r => !skip?.(f.t, r[0])).map(([n, v]) => /^[>!?]/.test(v) ? { n, a: 1 } : { n, v: M.val(f.t, n) });
  /* returns the new frame, or nothing when a choice was made; say = [title, text, page] */
  M.tap = (f, i, skip) => { const r = M.rows(f, skip)[i]; if (!r) return {}; if (f.k == 'pick') { set[key(f.l, f.t)] = i; const q = M.row(f.l, f.t); return { say: [f.t + ': ' + r.n, (q[4]?.[i] || q[3]), q[2]], set: 1 }; } return M.enter(f.t, r.n); };
  M.enter = (t, n) => { const [, v, p, w] = M.row(t, n); if (v[0] == '>') { const u = v.slice(1), d = DEF[u]; return { f: M.list(u), say: [u, d[1], d[0]] }; } if (v[0] == '!') return { f: { k: v.slice(1), t: n }, say: [n, w, p] }; if (v[0] == '?') return { f: { k: 'ask', l: t, n, q: v.slice(1).split('|') }, say: [n, w, p] }; const s = set[key(t, n)]; return { f: { k: 'pick', l: t, t: n, sel: s, off: 0 }, say: [n, w, p] }; };
  M.items = (t, at, go) => DEF[t][2].map(([n, v, p, w]) => ({ n, at, go: go + '>' + n, p: [].concat(p), what: w, ...(/^[>!?]/.test(v) ? {} : { opts: cut(v).join(', ') }) }));
  return M;
};
