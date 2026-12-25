/* Small helpers to draw a remote control as SVG buttons. */
const ART = { t: (x, y, s, v, c = '') => `<text x="${x}" y="${y}" font-size="${s}" ${c ? `style="fill:${c}"` : ''}>${v}</text>`,
  key: (k, n, shape, inner = '') => `<g data-k="${k}" tabindex="0" role="button" aria-label="${n}">${shape}${inner}</g>`,
  c: (x, y, r) => `<circle class="f" cx="${x}" cy="${y}" r="${r}"/>`, r: (x, y, w, h, q = 2) => `<rect class="f" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${q}"/>`, path: d => `<path class="f" d="${d}"/>`,
  arrow: (x, y, a, s = 5, c = '#fff') => `<path d="M0-${s}L${s * .8} ${s * .7}H-${s * .8}z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}" pointer-events="none"/>` };
/* half of a two-button rocker */
ART.half = (x, y, w, h, top) => { const r = w / 2; return top ? `<path class="f" d="M${x - r} ${y}V${y - h + r}A${r} ${r} 0 0 1 ${x + r} ${y - h + r}V${y}z"/>` : `<path class="f" d="M${x - r} ${y}V${y + h - r}A${r} ${r} 0 0 0 ${x + r} ${y + h - r}V${y}z"/>`; };
