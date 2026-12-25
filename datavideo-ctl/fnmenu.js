/* Two-line menu of the RMC-180 and RMC-185+. menu: [{ n, subs: [{ n, k, o: [options] | info }], chk }]. The knobs: push = open or set, turn = browse or change. */
function FnMenu(menu, val) {
  const M = { on: 0, i: 0, j: 0, ed: 0, msg: '' }, it = () => menu[M.i], sub = () => it().subs[M.j];
  return Object.assign(M, { menu, item: it, sub,
    push() { M.msg = ''; if (!M.on) { M.on = 1; M.i = M.j = M.ed = 0; return 'open'; } const q = it(); if (!q.subs) { M.on = 0; return 'exit'; } if (!M.ed) { const c = q.chk?.(); if (c) { M.msg = c; return 'no'; } M.ed = 1; M.j = 0; return 'in'; } if (M.ed == 1 && q.subs.length > 1 && Array.isArray(sub().o)) { M.ed = 2; return 'edit'; } M.ed = 0; return 'set'; },
    turn(d) { M.msg = ''; if (!M.on) return; const q = it(), w = (a, n) => (a + n) % n; if (!M.ed) { M.i = w(M.i + d, menu.length); M.j = 0; } else if (q.subs.length > 1 && M.ed == 1) M.j = w(M.j + d, q.subs.length); else if (Array.isArray(sub().o)) { const o = sub().o; val[sub().k] = o[w(o.indexOf(val[sub().k]) + d, o.length)]; } },
    lines() { const q = it(), a = 'FN' + (M.i + 1) + ' ' + q.n; if (M.msg) return [a, M.msg]; if (!q.subs) return [a, '']; const z = sub(), v = Array.isArray(z.o) ? val[z.k] : z.o; return [a, (M.ed ? (M.ed == 2 || q.subs.length == 1 ? '>' : ' ') : ' ') + (z.n ? z.n + ' ' : '') + v]; },
    open(n) { M.on = 1; M.i = menu.findIndex(q => q.n == n); M.j = M.ed = 0; M.msg = ''; return M.i >= 0; } });
}
