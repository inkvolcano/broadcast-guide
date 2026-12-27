/* Shared by the Lawo vsm guides (lawo-vsm-lbp, lawo-vsm-boxes): links to Lawo's web manual and the common 3D parts of the vsm hardware.
   All positions in mm: x from the left, y from the top; on the back seen from behind. */
const VDOC = 'https://docs.lawo.com/vsm-ip-broadcast-control-system/vsmgear-user-manual/';
const VCH = { l: ['vsmlbp-lcd-pushbutton-panels', 'vsmLBPLCDPushbuttonPanels', 'vsmLBP'], e: ['vsmenc-17-lcd-pushbutton-panel-accessory', 'vsmENC17LCDPushbuttonPanelAccessory', 'vsmENC 17'], g: ['vsmgpiobox-gpio-interface', 'vsmGPIOBoxGPIOInterface', 'vsmGPIObox'], s: ['vsmsmarthub-serial-to-ip-interface', 'vsmSmartHubSerialtoIPInterface', 'vsmSmartHub'], u: ['vsmumd-under-monitor-display', 'vsmUMDUnderMonitorDisplay', 'vsmUMD'] };
const VHEAD = { Introduction: 'Introduction', Features: 'Features', StatusLEDs: 'Status LEDs', Buttons: 'Buttons', PowerConnectorsandWiring: 'Power Connectors and Wiring', 'HiroseHR10A-7P-4P': 'Hirose HR10A-7P-4P', PowerSupply: 'Power Supply', 'GPI/OInterfaceandWiring': 'GPI/O Interface and Wiring', 'GPI-GeneralPurposeInput': 'GPI - General Purpose Input', 'GPO-GeneralPurposeOutput': 'GPO - General Purpose Output', SerialInterfaceandWiring: 'Serial Interface and Wiring', EthernetInterfaceandWiring: 'Ethernet Interface and Wiring', GettingReadyforOperation: 'Getting Ready for Operation', PowerConnector: 'Power Connector', TechnicalSpecifications: 'Technical Specifications', TechnicalSpecification: 'Technical Specification', GetReadyforOperation: 'Get Ready for Operation', 'NativeEmber+Interface': 'Native Ember+ Interface', 'gpiopinoutConnectorPin-outs': 'Connector Pin-outs', 'Rear-view': 'Rear view', Display: 'Display', 'StatusLEDs.1': 'Display: Status LEDs', DisplayErrorMessages: 'Display Error Messages', Menustructure: 'Menu structure', 'MainInfoscreen/Screensaver': 'Main Infoscreen / Screensaver', Menu: 'Menu', SettingsperProtocol: 'Settings per Protocol', TunnelMode: 'Tunnel Mode', 'Probel-sw-p-08': 'Probel-sw-p-08', ResettheInterface: 'Reset the Interface', AddressingtheUMDs: 'Addressing the UMDs', MountingUMDs: 'Mounting UMDs', 'GPI(GeneralPurposeInput)Interface': 'GPI Interface' };
/* page name: letter of the chapter, a colon and the heading, such as "l:StatusLEDs"; only the letter opens the whole chapter */
const vsmUrl = p => { const [a, h] = String(p).split(/:(.*)/); return VDOC + VCH[a][0] + (h ? '#' + VCH[a][1] + '-' + encodeURI(h) : ''); };
const vsmName = p => { const [a, h] = String(p).split(/:(.*)/); return '"' + VCH[a][2] + (h ? ': ' + (VHEAD[h] || h.replace(/^vsm([A-Za-z]+?)(\d)/, 'vsm$1 $2')) : '') + '"'; };

function VsmGear(k, b, W, H) {
  const { S, pl, metal, U, T } = b, v = {}, put = (m, x, y, z) => k.put(k.scene, m, x * U, y * U, z * U), INK = '#26282b';
  const run = v.run = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  v.put = put;
  /* front plate with rack slots and the housing behind it; the front of the plate is at z = 0 */
  v.body = (o = {}) => {
    const two = H > 60, ys = [5.9, two ? 82.1 : 37.65], p = W / 2, q = H / 2, e = 1.5, sh = b.shape([[-p + e, -q], [p - e, -q], [p, -q + e], [p, q - e], [p - e, q], [-p + e, q], [-p, q - e], [-p, -q + e]], ys.flatMap(y => [-1, 1].map(s => b.slot(s * (W / 2 - 8.3), H / 2 - y, 10.5, 6.5))));
    const g = b.extrude(sh, 3, pl(v.col = o.col || '#c6c9ca'), .3); put(g, 0, 0, -3); k.part('plate', g, { zoom: 14 });
    const hw = v.hw = o.hw || W - 43, d = o.d; put(b.box(hw, H - 1.6, d, o.back || metal('#7f8385', .6, .5)), 0, 0, -3 - d / 2);
    v.F = b.panel(null, 'left', W, H, 1, 0, 0, .02); v.R = b.panel(null, 'right', hw, H, 1, 0, 0, -3 - d - .1); v.x = d => hw - d;
    return v;
  };
  v.name = (x = W - 14, y = H / 2, c = '#0f5c96') => { v.F.print(x - 7, y - 2.6, x + 7, y + 2.6, v.col, (g, L) => L.t('VSM', x, y, 3.1, c), 20); };
  v.torx = (p, l, r = 2) => p.many(null, l, [S(b.cyl(r, .7, metal('#8d9192', .35), r * .92)), { ...S(b.cyl(r * .52, .06, pl('#17181a')), .7), flat: 1 }]);
  /* Phoenix MC 1,5 socket with n poles and two screw flanges */
  v.phx = (n, o = {}) => { const w = n * 3.81, W2 = w + 11, G = pl(o.c || '#3f8f63'); return [S(b.box(W2, 7.4, 5.4, G)), { ...S(b.box(w, 5, .12, pl('#0d1a13')), 5.4), flat: 1 }, { ...S({ geometry: b.join(run(n, i => b.box(1, 1, .5, pl('#fff')).geometry.translate((i - (n - 1) / 2) * 3.81 * U, -.3 * U, 0))), material: metal('#d8d9d6', .3) }, 5.5) }, { ...S({ geometry: b.join([-1, 1].map(s => b.cyl(1.5, .4, pl('#fff')).geometry.translate(s * (w / 2 + 3) * U, 0, 0))), material: metal('#c9a659', .35) }, 5.4) }]; };
  v.rj = () => b.rj45(0, 16.2, 13.6);
  v.trap = (w, h, s = 1.6) => [[-w / 2, h / 2], [w / 2, h / 2], [w / 2 - s, -h / 2], [-w / 2 + s, -h / 2]].reverse();
  v.dsub9 = rot => { const P = [...run(5, i => [(i - 2) * 2.77, 1.42]), ...run(4, i => [(i - 1.5) * 2.77, -1.42])], M = metal('#c4c8c8', .4); return b.turned([S(b.shapeMesh(v.trap(30.8, 12.4, 0), .8, M)), S(b.shapeMesh(v.trap(18.6, 10), 5.4, M)), { ...S(b.shapeMesh(v.trap(17, 8.4), .15, pl('#121212')), 5.4), flat: 1 }, S({ geometry: b.join(P.map(([x, y]) => b.cyl(.5, .5, pl('#fff')).geometry.translate(x * U, y * U, 0))), material: metal('#d3b25c', .35) }, 5.5), S({ geometry: b.join([-12.5, 12.5].map(x => b.cyl(2.4, 4.6, pl('#fff'), 2.2).geometry.translate(x * U, 0, 0))), material: metal('#b9bdbc', .4) })], rot || 0); };
  /* status lights on the back: number, distance from the right edge, height, colour */
  v.leds = (l, y = 9) => l.forEach(([id, x, c]) => v.R.led(id, [[x, y]], c, 1, 1.2));
  v.txt = (l, base, x0 = 2, x1 = v.hw - 2) => v.R.print(x0, 1.4, x1, H - 1.4, base, (g, L) => l.forEach(([a, x, y, z = 2.2, c = INK]) => L.t(a, x, y, z, c)));
  return v;
}
