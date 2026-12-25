/* 3D model of the Lumens VC-A61P / VC-A61PN. Shared body with this camera's own rear panel. The PN has one more line above the network socket (maker's photo). */
function A61(k, m) { const o = A61PORTS(); if (m == 'a61pn') o.lan[4] = { t: [['ETHERNET', -35, 11, 1.8], ['NDI|HX', -35, 30.6, 1.7]] }; LumensA61(k, { mods: Object.values(o) }); }
