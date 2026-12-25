/* Web page of the Bolin R9-418F and R9-420F (manual pages 20 to 40). It is the same page as that of the EXU248N and EXU420N, so the rows come from ../bolin-exu248n/web.js, which has to load first. The pictures in the R9 manual are cut off at the right. */
window.R9WEB = big => { const [w] = EXUWEB(big), P = { dash: 23, out: [23, 24], gen: 25, over: 26, mask: 27, serv: [28, 29, 30], codec: [30, 31, 32], audio: 32, net: 33, port: 34, track: 35, firm: 36, user: [36, 37], logs: [38, 39], date: [39, 40], reset: 40 };
  const fix = x => typeof x == 'string' ? x.replace(/EXU420N/g, 'R9-420F') : Array.isArray(x) ? x.map(fix) : x && typeof x == 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, fix(v)])) : x, o = fix(w);
  o.doc = R9DOC; o.off = 0; o.note += ' The pictures in this manual are cut off at the right. Bolin\'s EXU manual shows the same pages whole, and the missing parts come from there.';
  for (const p of o.pages) p.p = P[p.id]; const d = o.pages.find(p => p.id == 'dash'); d.p = [22, 23]; d.g = d.g.filter(g => g.n != 'Status');
  return [o]; };
