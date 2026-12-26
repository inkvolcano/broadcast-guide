/* The small yellow displays of the iQx, used by the 3D model and by the practice menu.
   list: the setup menu as pictured on page 2 of the manual. o = { L: lines, cur: highlighted line, foot: bar at the bottom, edit } */
const OLED = (() => {
  const Y = '#e8f04a', F = '"DejaVu Sans Mono","Liberation Mono",Menlo,Consolas,monospace';
  const line = (c, s, x, y, h, w, col = Y, al = 'left') => { c.fillStyle = col; c.font = `${h}px ${F}`; c.textAlign = al; c.textBaseline = 'middle'; c.fillText(s, x, y, w); };
  const list = (c, w, h, o) => { c.fillStyle = '#050603'; c.fillRect(0, 0, w, h); const r = h / 7.3; o.L.forEach((s, i) => { const y = r * (.65 + i); if (i == o.cur) { c.fillStyle = Y; c.fillRect(w * .02, y, w * .96, r); if (o.edit) { c.fillStyle = '#050603'; c.fillRect(w * .5, y + r * .12, w * .46, r * .76); line(c, s, w * .73, y + r * .55, r * .82, w * .44, Y, 'center'); } } line(c, s, w * .08, y + r * .55, r * .92, w * .8, i == o.cur ? '#050603' : Y); }); c.fillStyle = Y; c.fillRect(w * .02, h - r * 1.15, w * .96, r); line(c, o.foot, w / 2, h - r * .62, r * .86, w * .9, '#050603', 'center'); };
  /* a name in the middle; bar = text in the bar below it */
  const name = (c, w, h, s, bar) => { c.fillStyle = '#050603'; c.fillRect(0, 0, w, h); line(c, s, w / 2, h * .42, h * .2, w * .9, Y, 'center'); if (bar) { c.fillStyle = Y; c.fillRect(w * .02, h * .8, w * .96, h * .15); line(c, bar, w / 2, h * .885, h * .12, w * .9, '#050603', 'center'); } };
  return { list, name, line, Y };
})();
