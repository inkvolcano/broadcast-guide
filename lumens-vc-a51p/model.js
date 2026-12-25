/* 3D model of the Lumens VC-A51P / VC-A51PN. The body, the smaller head, the rear and the underside are shared with its sisters (lumens-shared/body-a61.js). */
function A51(k, m) { const n = m == 'a51pn'; LumensA61(k, { small: 1, col: { body: '#1f2123' }, mods: A50PORTS(n ? 'USB' : 'SERVICE', n), under: A50UNDER(k) }); }
