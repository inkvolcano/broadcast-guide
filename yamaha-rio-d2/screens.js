/* Yamaha Rio3224-D2 and Rio1608-D2: the front display, drawn after the pictures in the Owner's Manual (591 x 49 dots), and how its keys work.
   Shared by the page, the working copy (menu.html) and the small display on the 3D model. */
const RIO = (() => {
  /* letters and symbols, one number per row of dots; read from the pictures in the manual. Only w, / and the small s, e, c of the thin letters are drawn by us. */
  const A = {"F":{"N":{"0":[5,14,17,17,17,17,14,0],"1":[2,1,3,1,1,1,1,0],":":[2,0,3,3,0,3,3,0],"5":[5,31,16,30,1,17,14,0],"9":[5,14,17,15,1,2,12,0],".":[2,0,0,0,0,3,3,0],"E":[5,31,16,31,16,16,31,0],"V":[5,17,17,17,17,10,4,0],"T":[5,31,4,4,4,4,4,0],"F":[5,31,16,30,16,16,16,0],"A":[5,14,17,31,17,17,17,0],"C":[5,14,17,16,16,17,14,0],"O":[5,14,17,17,17,17,14,0],"R":[5,30,17,17,30,18,17,0],"Y":[5,17,17,10,4,4,4,0],"I":[1,1,1,1,1,1,1,0],"N":[5,17,25,21,21,19,17,0],"L":[5,16,16,16,16,16,31,0],"Z":[5,31,1,6,8,16,31,0],"P":[5,30,17,17,30,16,16,0],"G":[5,14,17,16,19,17,14,0],"S":[5,15,16,14,1,17,14,0],"2":[5,14,17,1,6,8,31,0],"M":[5,17,27,21,17,17,17,0],"D":[5,30,17,17,17,17,30,0],"3":[5,14,17,6,1,17,14,0],"U":[5,17,17,17,17,17,14,0],"W":[5,21,21,21,21,21,10,0],"K":[5,17,18,20,28,18,17,0],"4":[5,6,10,18,31,2,2,0],"[":[2,3,2,2,2,2,3,0],"_":[5,0,0,0,0,0,31,0],"]":[2,3,1,1,1,1,3,0],"=":[5,0,31,0,31,0,0,0],"i":[1,1,0,1,1,1,1,0],"o":[5,0,14,17,17,17,14,0],"-":[5,0,0,31,0,0,0,0],"B":[5,30,17,30,17,17,30,0],"J":[5,1,1,1,1,17,14,0],"(":[2,1,2,2,2,2,1,0],")":[2,2,1,1,1,1,2,0],"m":[5,0,26,21,21,21,21,0],"n":[5,0,22,25,17,17,17,0],"H":[5,17,17,31,17,17,17,0],"7":[5,31,1,2,4,4,4,0],"%":[5,28,21,30,15,21,7,0],"6":[5,14,16,30,17,17,14,0],"8":[5,14,17,14,17,17,14,0],"+":[5,4,4,31,4,4,0,0],"!":[1,1,1,1,1,0,1,0]},"W":{"U":[7,99,99,99,99,99,99,62,0],"N":[7,99,115,123,127,111,103,99,0],"I":[2,3,3,3,3,3,3,3,0],"T":[8,255,24,24,24,24,24,24,0],"D":[7,126,99,99,99,99,99,126,0],"S":[7,62,99,96,62,3,99,62,0],"A":[7,62,99,99,127,99,99,99,0],"R":[7,126,99,99,127,108,102,99,0],"P":[7,126,99,99,126,96,96,96,0],"M":[7,99,119,127,107,99,99,99,0],"O":[7,62,99,99,99,99,99,62,0],"E":[7,127,96,96,126,96,96,127,0],"C":[7,62,99,96,96,96,99,62,0],"Y":[8,195,102,60,24,24,24,24,0],"F":[7,127,96,96,126,96,96,96,0],"W":[8,219,219,219,219,219,219,102,0],"K":[7,99,102,124,120,108,102,99,0],"B":[7,126,99,99,124,99,99,126,0],"L":[7,96,96,96,96,96,96,127,0],"G":[7,62,99,96,111,99,99,62,0],"H":[7,99,99,99,127,99,99,99,0],"Z":[7,127,7,14,28,56,112,127,0],":":[2,0,3,3,0,3,3,0,0],"0":[7,62,99,99,99,99,99,62,0],"1":[3,3,7,3,3,3,3,3,0],"-":[6,0,0,0,63,0,0,0,0],"a":[7,0,0,63,99,99,111,59,0],"m":[8,0,0,230,219,219,219,219,0],"h":[7,96,96,126,99,99,99,99,0],"i":[2,3,3,0,3,3,3,3,0],"o":[7,0,0,62,99,99,99,62,0],"3":[7,62,99,3,30,3,99,62,0],"2":[7,62,67,7,14,28,56,127,0],"4":[7,14,30,54,102,127,6,6,0],"b":[7,96,96,126,99,99,99,126,0],"c":[7,0,0,62,99,96,99,62,0],"V":[7,99,99,99,99,99,54,28,0],".":[2,0,0,0,0,0,3,3,0],"5":[7,127,96,96,126,3,99,62,0],"!":[2,3,3,3,3,3,0,3,0],"9":[7,62,99,99,63,3,3,62,0],"6":[7,62,96,96,126,99,99,62,0],"k":[6,48,48,51,54,60,54,51,0],"z":[7,0,0,127,7,28,112,127,0],",":[2,0,0,0,0,3,1,2,0],"+":[6,0,12,12,63,12,12,0,0],"7":[7,127,3,14,28,24,24,24,0],"%":[7,113,82,116,8,23,37,71,0],"t":[7,0,48,126,48,48,48,31,0],"s":[7,0,0,62,96,62,3,126,0],"/":[3,1,1,3,2,6,4,4,0],"8":[7,62,99,99,62,99,99,62,0]},"T":{"G":[4,7,8,11,9,7,0],"C":[4,6,9,8,9,6,0],"-":[5,0,0,31,0,0,0],"3":[4,14,1,6,1,14,0],"0":[4,6,9,9,9,6,0],"+":[5,4,4,31,4,4,0],"1":[2,3,1,1,1,1,0],"2":[4,6,9,2,4,15,0],"5":[4,15,8,14,1,14,0],"6":[4,6,8,14,9,6,0],"7":[4,15,1,2,4,4,0],".":[2,0,0,0,3,3,0],"4":[4,6,10,10,15,2,0],"H":[4,9,9,15,9,9,0],"z":[4,0,15,2,4,15,0],"8":[4,6,9,6,9,6,0],"d":[4,1,1,7,9,7,0],"B":[4,14,9,14,9,14,0]}},"I":{"t0":[24,"ffffff","ffffff","ffffff","ffffff","ffcfff","ffc9ff","ffc93f","fe493f","fe493f","fe493f","fe493f","fe493f","fe493f","fe493f","ffffff","ffffff","ffffff","ffffff"],"t1":[24,"ffffff","ffffff","ffffff","ffffff","ffffff","830c99","20489","3e6489","220481","220481","326491","26491","866499","ffffff","ffffff","ffffff","ffffff","ffffff"],"t2":[24,"ffffff","ffffff","ffffff","ffffff","ffffff","e1c333","e18133","c99933","c9c333","c08133","c09933","f98187","f9c3cf","ffffff","ffffff","ffffff","ffffff","ffffff"],"t3":[24,"ffffff","ffffff","ffffff","ffffff","ffffff","f01fff","f01fff","e7f8dd","e7f74d","cff755","cff755","9ff759","9ff8dd","ffffff","ffffff","ffffff","ffffff","ffffff"],"t4":[24,"ffffff","ffffff","ffffff","ffffff","ffffff","fc07ff","fc07ff","f9fe0f","f9feff","f3fe1f","f3feff","e7feff","e7feff","ffffff","ffffff","ffffff","ffffff","ffffff"],"t5":[24,"ffffff","ffffff","ffffff","ffffff","ffffff","fe0c3f","fc081f","fcf99f","fc89ff","fc89ff","fcc99f","fc081f","fe1c3f","ffffff","ffffff","ffffff","ffffff","ffffff"],"t6":[24,"ffffff","ffffff","ffffff","fff8ff","fff1ff","ffe3bf","ffe33f","ffe03f","ffe07f","ffc0ff","ff87ff","ff0fff","fe1fff","fc3fff","fc7fff","ffffff","ffffff","ffffff"],"t7":[24,"ffffff","ffffff","ffffff","ffffff","ffc3ff","ffc3ff","ffc3ff","ffffff","ff83ff","ffc3ff","ffc3ff","ffc3ff","ffc3ff","ff81ff","ffffff","ffffff","ffffff","ffffff"],"err":[16,"0","0","300","480","480","840","b40","1320","1320","2310","2010","4308","4008","7ff8","0"],"inf":[16,"0","0","3ff0","4008","4308","4308","4008","4308","4308","4308","4308","4308","4008","3ff0","0"],"mute":[16,"0","0","0","200","600","e00","7e44","7e6c","7e38","7e38","7e6c","7e44","e00","600","200","0"],"lock":[16,"0","0","780","cc0","840","840","3ff0","3ff0","3cf0","3870","3870","3cf0","3cf0","3ff0","0"],"chain":[13,"1df7","514","514","514","fbe","8a2","8a2","8a2","fbe"],"ro":[13,"1f1e","1fbf","19b3","19b3","1fb3","1f33","19b3","19b3","19bf","199e"],"al":[14,"0","0","0","10","30","70","f0","1f0","3f0","3f0","1f0","f0","70","30","10","0","0","0"],"ar":[12,"0","0","0","100","180","1c0","1e0","1f0","1f8","1f8","1f0","1e0","1c0","180","100","0","0","0"],"sl":[12,"0","0","20","60","e0","1e0","1e0","e0","60","20","0","0"],"sr":[10,"0","0","10","18","1c","1e","1e","1c","18","10","0","0"],"br":[48,"0","180000000003","11fffffffff1","11fffffffff1","11fffffffff1","11fffffffff1","11fffffffff1","11fffffffff1","11fffffffff1","11fffffffff1","180000000003","0"],"b48":[30,"0","7fffffc","8000002","8831c8a","885228a","be91c8a","88fa28a","8812252","8011c22","8000002","7fffffc","0"],"bhpf":[29,"0","3fffffe","4000001","422f3e1","4228a01","43e8bc1","422f201","4228201","4228201","4000001","3fffffe","0"],"bgc":[30,"0","3fffffe","4000001","4038e01","4045101","4041001","404d001","4045101","4038e01","4000001","3fffffe","0"],"sys":[24,"0","0","3fffff","3ffe01","3ffe01","3fffff","3ffe49","3ffe49","3fffff","3fffff","3fffff","3fffff","0","1e001e","0","0"],"dan":[25,"0","0","0","0","0","1fc00","1fc00","1fc00","1fc00","1fc00","2000","2000","2000","1fffc0","202020","202020","202020","f8f8f8","f8f8f8","f8f8f8","f8f8f8","0","0","0"],"log":[20,"0","3ffe0","20070","20058","2004c","2007c","27f04","20004","20004","27fe4","20004","20004","27fe4","20004","20004","27fe4","20004","20004","20004","20004","3fffc","0"],"rep":[25,"0","3ffff0","600018","400008","4fffc8","400008","400008","4fffc8","400008","400008","4fffc8","400008","600018","3f07f0","11800","22000","4c000","b0000","c0000","0"],"cls":[9,"1fe","132","186","1ce","186","132","1fe"],"wn":[12,"0","60","90","90","168","168","264","204","462","402","7fe","0"],"hz":[10,"0","3e","40","40","80","80"]}};
  const W = 591, H = 49, MENUS = ['METER', 'GAIN', '+48V ON', 'HPF ON', 'HPF F', 'GC ON', 'SETUP', 'INFORMATION'], KEYS = ['meter', 'gain', 'p48', 'hpf', 'hpff', 'gc', 'setup', 'info'];
  const hex = n => 'Y0' + n.toString(16).toUpperCase().padStart(2, '0');
  /* ---- what can be set, with the values and factory settings the manual gives ---- */
  const HZ = ['20.0', '21.2', '22.4', '23.6', '25.0', '26.5', '28.0', '30.0', '50.0', '53.0', '56.0', '60.0', '63.0', '67.0', '71.0', '75.0', '80.0', '90.0', '95.0', '100', '106', '112', '118', '125', '132', '400', '425', '450', '475', '500', '530', '560', '600'];
  const SETUP = [
    { id: 'unitid', n: 'UNIT ID', r: [0, 127], f: hex, d: 1, p: 18, what: 'Number that identifies this box on the network, Y000 to Y07F.' },
    { id: 'startup', n: 'START UP MODE', o: ['REFRESH', 'RESUME', 'REFRESH w/o MUTE'], d: 0, p: 18, what: 'What happens with gain, 48V and low cut when you switch the box on. It takes effect at the next start. REFRESH: first values, and no sound until a mixer sends its settings. RESUME: as it was before, with sound. REFRESH w/o MUTE: first values, with sound.' },
    { id: 'secport', n: 'SECONDARY PORT', o: ['DAISY CHAIN', 'REDUNDANT'], d: 0, p: [19, 11, 25], what: 'What the SECONDARY connector does: pass the network on to the next box, or work as a backup connection.' },
    { id: 'fan', n: 'FAN SPEED', o: ['LOW', 'HIGH'], d: 0, p: [19, 8], what: 'Speed of the fan.' },
    { id: 'netmode', n: 'NETWORK MODE', o: ['AUTO', 'STATIC IP'], d: 0, p: 19, what: 'How the box gets its IP address for remote control and firmware updates. This is not the address for Dante.' },
    { id: 'ip', n: 'IP ADDRESS', v: ['192.168. 0 . 4', '0 . 0 . 0 . 0'], p: 19, what: 'IP address. You can change it when NETWORK MODE is STATIC IP. In AUTO it only shows the present value.' },
    { id: 'mask', n: 'SUBNET MASK', v: ['255.255.255. 0', '0 . 0 . 0 . 0'], p: 19, what: 'Subnet mask. You can change it when NETWORK MODE is STATIC IP.' },
    { id: 'gw', n: 'DEFAULT GW', v: ['192.168. 0 . 1', '0 . 0 . 0 . 0'], p: 19, what: 'Default gateway. You can change it when NETWORK MODE is STATIC IP.' },
    { id: 'dimmer', n: 'DIMMER', o: ['10sec', '30sec', '1min', '2min', '3min', '5min'], d: 4, p: 19, what: 'Time until the display goes dark when nobody uses the box. This makes the display last longer.' },
    { id: 'errmsg', n: 'ERROR MESSAGES', o: ['LIGHT OFF', 'KEEP MESSAGES'], d: 0, p: 19, what: 'Whether the display stays on to show an error message.' },
    { id: 'bright', n: 'BRIGHTNESS', r: [1, 20], f: n => n * 5 + '%', d: 14, p: [19, 24], what: 'Brightness of the display, 5% to 100% in steps of 5%.' },
    { id: 'init', n: 'INITIALIZE', o: ['FACTORY PRESET', 'HA PARAMETERS', 'DANTE SETTINGS'], d: 0, p: [19, 24], what: 'Erases settings. FACTORY PRESET: everything. HA PARAMETERS: only gain, 48V, low cut and gain compensation. DANTE SETTINGS: only the Dante settings.' },
  ];
  const INFO = [
    { id: 'system', n: 'SYSTEM', p: 21, what: 'Versions of the box, and the SYSTEM, SYNC and ERROR state.' },
    { id: 'dante', n: 'DANTE', p: [21, 22], what: 'Dante settings. You can only read them here. Change them in Dante Controller.' },
    { id: 'log', n: 'LOG', p: 21, what: 'List of events and errors. Turn the encoder to scroll.' },
    { id: 'report', n: 'REPORT', p: [21, 23], what: 'Data and history of the box. Turn the encoder to scroll.' },
  ];
  const ERRS = ['', 'DANTE AUDIO RESOURCE OVERFLOW!', 'WRONG WORD CLOCK!'];
  const NI = m => m == 'r16' ? 16 : 32, NO = m => m == 'r16' ? 8 : 24, name = s => s.m == 'r16' ? 'Rio1608-D2' : 'Rio3224-D2', label = s => hex(s.o.unitid) + '-Yamaha-' + name(s) + '-123abc';
  const first = () => ({ g: -6, v: 0, h: 0, f: 16, c: 0, cg: -6 });
  const fresh = m => ({ m, menu: 1, o: Object.fromEntries(SETUP.filter(q => 'd' in q).map(q => [q.id, q.d])), ch: 0, show: 0, mc: 0, si: 0, ii: 0, page: null, sc: 0, pend: null, mute: 1, ro: 0, lock: 0, err: 0, ddm: '', io: {}, pop: null, msg: '' });
  const io = (s, i) => s.io[i] ??= first();
  const setVal = (s, q) => { const v = s.pend != null && SETUP[s.si] == q && s.menu == 6 ? s.pend : s.o[q.id]; return q.v ? q.v[s.o.netmode] : q.f ? q.f(v) : q.o[v]; };

  /* ---- drawing: a grid of dots. ph = 0 or 1, for values that flash until you confirm them ---- */
  function dots(s, ph = 0) {
    const B = new Uint8Array(W * H), set = (x, y, v) => { if (x >= 0 && x < W && y >= 0 && y < H) B[y * W + x] = v; };
    const box = (x, y, a, b, v = 1) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) set(i, j, v); };
    const inv = (x, y, a, b) => { for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) B[j * W + i] ^= 1; };
    const bits = (q, x, y) => { const w = q[0]; for (let r = 1; r < q.length; r++) { const v = typeof q[r] == 'string' ? BigInt('0x' + q[r]) : BigInt(q[r]); for (let i = 0; i < w; i++) if (v >> BigInt(w - 1 - i) & 1n) set(x + i, y + r - 1, 1); } };
    const icon = (k, x, y) => bits(A.I[k], x, y);
    const adv = (f, c) => { if (c == ' ') return [f == 'T' ? 5 : 6, 0]; const g = A.F[f][c] || A.F[f]['-']; if (f == 'N') return [6, ':1.'.includes(c) ? 1 : 'Ii!])'.includes(c) ? 2 : '[('.includes(c) ? 1 : 0]; if (f == 'T') return c == '1' ? [5, 1] : c == '.' ? [5, 0] : [g[0] + 1, 0]; return c == '1' ? [8, 2] : c == ':' ? [7, 2] : c == '.' ? [6, 1] : c == ',' ? [6, 0] : c == 'I' ? s.page ? [7, 2] : [5, 1] : c == 'i' || c == '!' ? [7, 2] : [g[0] + 1, 0]; };
    const wd = (f, t) => [...t].reduce((q, c) => q + adv(f, c)[0], 0);
    const txt = (f, t, x, y, al = 0) => { x -= Math.round(wd(f, t) * al); for (const c of t) { const [a, o] = adv(f, c); if (c != ' ') bits(A.F[f][c] || A.F[f]['-'], x + o, y); x += a; } return x; };
    const S = KEYS[s.menu];
    if (s.page) { const P = s.page;
      box(576, 0, 1, H - 1); icon('cls', 579, 2);
      if (P == 'system') { box(327, 2, 1, 44); [['NAME', label(s)], ['MODEL', 'V1.00'], ['FPGA', 'V1.00'], ['DANTE', '3.10.2.2']].forEach(([a, b], i) => { txt('W', a, 45, 4 + i * 11, 1); txt('W', ':', 45, 4 + i * 11); txt('W', b, 52, 4 + i * 11); }); txt('W', '4.0.3.5', 128, 37); txt('W', '1.3.4', 196, 37);
        [['SYSTEM', 'NORMAL'], ['SYNC', s.err == 2 ? 'E01-03' : 'NORMAL'], ['ERROR', ERRS[s.err]]].forEach(([a, b], i) => { txt('W', a, 382, 4 + i * 11, 1); txt('W', ':', 382, 4 + i * 11); txt('W', b, 389, 4 + i * 11); }); }
      if (P == 'dante') { let x = txt('W', 'DEVICE LABEL:', 4, 4); txt('W', label(s), 106, 4); box(4, 14, 571, 1); box(289, 18, 1, 27); [['SAMPLE RATE', '96.0kHz, NONE'], ['ENCODING', '24bit'], ['LATENCY', '1.00ms']].forEach(([a, b], i) => { txt('W', a, 91, 18 + i * 10, 1); txt('W', ':', 91, 18 + i * 10); txt('W', b, 100, 18 + i * 10); }); [['PREFERRED LEADER', 'OFF'], ['SECONDARY PORT', s.o.secport ? 'REDUNDANT' : 'SWITCHED'], ['LINK SPEED', 'PRI 1G, SEC -']].forEach(([a, b], i) => { txt('W', a, 421, 18 + i * 10, 1); txt('W', ':', 421, 18 + i * 10); txt('W', b, 430, 18 + i * 10); });
        if (s.ddm) { [[399, 'DDM', 30], [434, s.ddm, 40]].forEach(([x, t, w]) => { const n = wd('W', t) - 1; txt('W', t, x + Math.round((w - n) / 2) - 1, 3); inv(x, 2, w, 10); }); } }
      if (P == 'log') { ['00001 00:00:59.001 EVT: FACTORY INITIALIZE IN PROGRESS', '00002 00:01:00.102 EVT: FACTORY INITIALIZE COMPLETED', '00003 00:03:13.055 INF: UNIT OPERATING AS WORD CLOCK LEADER', '00004 00:05:19.000 EVT: FRONT PANEL LOCKED', '00005 00:09:34.503 ERR: ERROR OCCURRED AT DANTE SECONDARY PORT'].forEach((t, i) => txt('N', t, 6, 3 + i * 9)); box(579, 11, 8, 9); }
      if (P == 'report') { const D = s.ddm && s.ddm != 'DISC', L = s.sc ? ['DDM_CONNECT_STATE = ' + (D ? 'CONNECTED' : 'DISCONNECTED'), 'DDM_DOMAIN_KIND = DOMAIN', 'DDM_DOMAIN_UUID = 00-FD-FD-FD-FD-AB-AB-AB-AB-AB-AB-AB-AB-FE-EE-FE', 'DDM_LOCAL_ACCESS = READ_ONLY', 'DDM_REMOTE_ACCESS = NONE'] : ['[DEVICE_OVERVIEW]', '  MODEL_NAME = ' + name(s), '  SERIAL_NUMBER = ZU41150JE2010000', '  MAC_ADDRESS = AC-44-F2-3A-4B-5C', '  VERSION_NUMBER(BOOT) = V1.00']; L.forEach((t, i) => txt('N', t, s.sc ? 18 : 6, 3 + i * 9)); s.sc ? box(579, 30, 8, 4) : box(579, 11, 8, 9); }
      return B; }
    /* menu tab at the left, status bar at the right */
    icon('t' + s.menu, 0, [0, 5, 9, 13, 17, 21, 25, 30][s.menu]); box(24, 0, 1, H - 1); box(570, 0, 1, H - 1);
    if (s.err == 1) icon('err', 573, 0); else if (s.err) icon('inf', 573, 0);
    if (s.mute) icon('mute', 573, 15); else if (s.o.secport == 0) icon('chain', 575, 19);
    if (s.err == 3) icon('inf', 573, 0); if (s.lock) icon('lock', 573, 32); else if (s.ro) icon('ro', 575, 35);
    if (S == 'meter') { box(24, 12, 547, 1); const n = NI(s.m), c = s.mc, out = c >= n, i = out ? c - n : c, q = out ? null : io(s, c);
      icon('sl', 25, 0); icon('sr', 88, 0); if (!out) { txt('N', 'INPUT ' + (i + 1), 39, 3); icon('br', 106, 0); const g = (q.g > 0 ? '+' : '') + q.g, B2 = 131.5 - (wd('N', g) - 1) / 2; box(113, 2, 37, 8, 1); const x0 = Math.ceil(B2); inv(113, 2, 37, 8); txt('N', g, x0, 3); inv(113, 2, 37, 8); if (q.v) icon('b48', 164, 0); if (q.h) icon('bhpf', 194, 0); if (q.c) icon('bgc', 223, 0); }
      txt('N', 'NAME:', 265, 3); txt('N', String(i + 1).padStart(2, '0'), 296, 3);
      box(334, 13, 2, 36);
      const bx = (o, k) => (o ? 344 : 33) + k * 9 + (k >> 3) * 3, dash = x => [16, 20, 24, 28, 32, 38].forEach(y => box(x, y, 3, 1));
      [[0, n], [1, NO(s.m)]].forEach(([o, N]) => { for (let g = 0; g <= N >> 3; g++) dash((o ? 339 : 28) + g * 75);
        for (let k = 0; k < N; k++) { const x = bx(o, k), on = s.show && (o ? out && i == k : !out && c == k); if (on) box(x - 3, 13, 11, 35, 0); box(x, 16, 5, 1); for (let y = 25; y < 29; y++) for (let j = 0; j < 5; j++) if ((j + y) % 2) set(x + j, y, 1); box(x, 29, 5, 10); const t = String(k + 1); if (k % 4 == 0 || on) txt('N', t, x - (t.length - 1) * 3, 41); else { box(x + 1, 44, 3, 1); box(x + 2, 43, 1, 3); }
          if (on) { box(x - 3, 13, 2, 27); box(x + 6, 13, 2, 27); box(x - 1, 13, 7, 2); inv(x - 3, 40, 11, 8); box(x - 1, 15, 7, 1, 0); } } });
      return B; }
    if (S == 'setup') { const pg = s.si >> 2; txt('W', 'SETUP', 29, 4); icon('al', 28, 18); icon('ar', 554, 18); SETUP.slice(pg * 4, pg * 4 + 4).forEach((q, j) => { const x = 55 + j * 125; txt('W', q.n, x, 18); box(x, 28, 1, 6); box(x, 33, 5, 1); txt('N', setVal(s, q), x + 7 + (q.v ? q.id == 'ip' ? 1 : 2 : 0), 30); if (s.show && s.si == pg * 4 + j && !(s.pend != null && ph)) inv(x + 6, 28, 106, 10); }); const x = [280, 295, 309][pg]; box(x + 1, 41, 3, 5); box(x, 42, 5, 3); return B; }
    if (S == 'info') { txt('W', 'INFORMATION', 29, 4); icon('al', 28, 18); icon('ar', 554, 18); INFO.forEach((q, j) => { const x = 55 + j * 125; icon(['sys', 'dan', 'log', 'rep'][j], [53, 179, 306, 429][j], [20, 14, 16, 17][j]); txt('W', q.n, x + 26, 24); if (s.show && s.ii == j) { inv(53, 15, 114, 24); if (j) { inv(53, 15, 114, 24); inv(53 + j * 125, 15, 114, 24); } } }); return B; }
    /* GAIN, +48V ON, HPF ON, HPF F and GC ON */
    const n = NI(s.m), big = n == 32, st = s.ch == n, outPage = big && st;
    const cell = (k, top) => [k < 8 ? 24 + 34 * k : 298 + 34 * (k - 8), top ? 0 : 25];
    box(24, 23, 547, 2); for (let i = 0; i < 8; i++) box(24 + i * 34, 0, 1, H - 1); box(296, 0, 3, H - 1);
    const put = (c, x, y, inp) => { if (x != 24) box(x, y ? 25 : 0, 1, y ? 23 : 23); txt('N', String(c + 1).padStart(2, '0'), x + 2, y + 1); if (!inp) return; const q = io(s, c), sel = s.show && s.ch == c, pv = sel && s.pend != null, r = x + 34;
      const sg = v => (v > 0 ? '+' : '') + v;
      if (S == 'gain') { if (q.c) txt('T', 'GC ' + sg(q.cg), x + 2, y + 9); txt('W', sg(q.g), r, y + 15, 1); }
      if (S == 'p48') { const v = pv ? s.pend : q.v; if (v) txt('W', 'ON', r, y + 15, 1); else if (sel) txt('W', 'OFF', r, y + 15, 1); }
      if (S == 'hpf') { const v = pv ? s.pend : q.h; if (v || sel) { txt('T', HZ[q.f] + 'Hz', x + 2, y + 9); txt('W', v ? 'ON' : 'OFF', r, y + 15, 1); } }
      if (S == 'hpff') { if (q.h) icon('hz', x, y + 8); txt('W', HZ[q.f], r, y + 15, 1); }
      if (S == 'gc') { const v = pv ? s.pend : q.c; if (v || sel) { txt('T', sg(v && q.c ? q.cg : q.g) + 'dB', x + 2, y + 9); txt('W', v ? 'ON' : 'OFF', r, y + 15, 1); } }
      if (sel && !(pv && ph)) { inv(x + 1, y ? 25 : 0, 33, 23); } };
    if (!outPage) for (let k = 0; k < 8; k++) { put(k, ...cell(k, 1), 1); put(k + 8, ...cell(k, 0), 1); if (big) { put(k + 16, ...cell(k + 8, 1), 1); put(k + 24, ...cell(k + 8, 0), 1); } else put(k, ...cell(k + 8, 0), 0); }
    else for (let k = 0; k < 8; k++) { put(k, ...cell(k, 1), 0); put(k + 8, ...cell(k, 0), 0); put(k + 16, ...cell(k + 8, 0), 0); }
    if (outPage || !big) { txt('W', label(s), 302, 1); if (s.err) { icon('wn', 300, 10); txt('N', ERRS[s.err], 313, 14); } if (st && s.show) inv(299, 0, 271, 23); }
    return B;
  }
  /* paint the dots on a canvas of w x h */
  function lcd(g, w, h, s, look = {}) {
    const B = dots(s, look.ph || 0), dx = w / W, dy = h / H; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = look.bg || '#050607'; g.fillRect(0, 0, w, h); g.fillStyle = look.fg || '#f4f8ff'; g.globalAlpha = .5 + .5 * Math.min(1, s.o.bright / 15);
    for (let y = 0; y < H; y++) for (let x = 0; x < W;) { if (!B[y * W + x]) { x++; continue; } let e = x; while (e < W && B[y * W + e]) e++; g.fillRect(x * dx, y * dy, (e - x) * dx, dy + .04); x = e; }
    g.globalAlpha = 1;
  }
  /* ---- keys. Returns nothing; s.msg holds a remark for the reader ---- */
  const drop = s => { s.pend = null; }, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), HA = m => m > 0 && m < 6;
  const LOCKED = ['FRONT PANEL LOCKED.', 'TO UNLOCK - PRESS ALL BUTTONS FOR 3 SECONDS'];
  const INIT = o => ['ARE YOU SURE YOU WANT TO INITIALIZE?', '- ' + ['FACTORY PRESET', 'HA PARAMETERS', 'DANTE SETTINGS'][o] + ' -'];
  function menu(s, d) { drop(s); s.page = null; s.sc = 0; s.menu = (s.menu + d + 8) % 8; s.show = 0; }
  function move(s, d, far) {
    if (s.pend != null) { drop(s); s.msg = 'You moved away before pressing the encoder, so the change is dropped.'; }
    if (!s.show && !far) { s.show = 1; return; } s.show = 1; const S = KEYS[s.menu], n = NI(s.m);
    if (S == 'setup') s.si = far ? clamp((s.si >> 2) + d, 0, 2) * 4 : clamp(s.si + d, 0, 11);
    else if (S == 'info') s.ii = clamp(s.ii + d, 0, 3);
    else if (S == 'meter') { const N = n + NO(s.m); s.mc = clamp(far ? ((s.mc >> 3) + d) * 8 : s.mc + d, 0, N - 1); }
    else s.ch = far ? clamp(d > 0 ? ((s.ch >> 3) + 1) * 8 : s.ch % 8 ? (s.ch >> 3) * 8 : s.ch - 8, 0, n) : clamp(s.ch + d, 0, n);
  }
  function turn(s, d) {
    const S = KEYS[s.menu], n = NI(s.m); if (s.page) { if (s.page == 'report') { s.sc = clamp(s.sc + d, 0, 1); } else if (s.page == 'log') s.msg = 'On the box you scroll through the list now. The manual shows only this part.'; return; }
    if (S == 'info') { s.msg = 'Choose an item with the two keys and press the encoder.'; return; }
    if (S == 'setup') { if (!s.show) { s.show = 1; return; } const q = SETUP[s.si];
      if (q.v) { s.msg = s.o.netmode ? 'Now you can set this address. The manual does not show how the box lets you enter it, so it is left out here.' : 'You can only change this when NETWORK MODE is STATIC IP. In AUTO it shows the present value.'; return; }
      if (s.ddm == 'R/O' && (q.id == 'unitid' || q.id == 'secport')) { s.pop = { l: ['DANTE DDM READ ONLY SETTING'], o: ['OK'], k: 'ddm' }; return; }
      const v = s.pend ?? s.o[q.id]; s.pend = q.r ? clamp(v + d, ...q.r) : clamp(v + d, 0, q.o.length - 1); if (s.pend == s.o[q.id]) s.pend = null; return; }
    const c = S == 'meter' ? s.mc : s.ch; if (c >= n) { if (S != 'meter') s.msg = 'The status part is selected. Press the encoder to see the versions and the state of the box.'; else s.msg = 'An output is selected. The gain belongs to the inputs.'; return; }
    if (s.ro) { s.msg = 'HA READ ONLY is on, so gain, 48V, low cut and gain compensation can only be changed from the mixer.'; return; }
    s.show = 1; const q = io(s, c);
    if (S == 'meter' || S == 'gain') q.g = clamp(q.g + d, -6, 66);
    else if (S == 'hpff') { const a = HZ[q.f]; q.f = clamp(q.f + d, 0, HZ.length - 1); const b = HZ[q.f]; if ([a, b].includes('30.0') && [a, b].includes('50.0') || [a, b].includes('132') && [a, b].includes('400')) s.msg = 'The box has more steps between these two. The manual does not show them, so this copy skips them.'; }
    else { const f = { p48: 'v', hpf: 'h', gc: 'c' }[S], v = d > 0 ? 1 : 0; s.pend = v == q[f] ? null : v; }
  }
  function press(s) {
    const S = KEYS[s.menu], n = NI(s.m);
    if (s.page) { s.page = null; s.sc = 0; return; }
    if (S == 'info') { if (!s.show) { s.show = 1; return; } s.page = INFO[s.ii].id; s.sc = 0; return; }
    if (S == 'setup') { const q = SETUP[s.si]; if (!s.show) { s.show = 1; return; } if (q.id == 'init') { s.o.init = s.pend ?? s.o.init; s.pend = null; s.pop = { l: INIT(s.o.init), o: ['OK'], k: 'init' }; return; }
      if (s.pend != null) { s.o[q.id] = s.pend; s.pend = null; if (q.id == 'startup') s.msg = 'Saved. It takes effect the next time you switch the box on.'; } return; }
    if (S == 'meter') { s.msg = 'This clears the held peaks of the meters.'; return; }
    if (s.ch >= n && s.show) { s.page = 'system'; return; }
    if (s.pend != null) { const q = io(s, s.ch), f = { p48: 'v', hpf: 'h', gc: 'c' }[S]; q[f] = s.pend; if (f == 'c' && q.c) q.cg = q.g; s.pend = null; }
  }
  function wipe(s, k) { const d = fresh(s.m); if (k != 2) s.io = {}; if (!k) { s.o = d.o; } s.msg = ['Everything is back to the factory settings.', 'Gain, 48V, low cut and gain compensation are back to the factory settings.', 'The Dante settings are back to the factory settings.'][k] + ' The box reports ' + ['FACTORY INITIALIZE COMPLETED', 'HA MEMORY INITIALIZE COMPLETED', 'DANTE INITIALIZE COMPLETED'][k] + '.'; }
  function key(s, a) {
    s.msg = ''; if (a.startsWith('model-')) { const m = a.slice(6); if (m != s.m) Object.assign(s, fresh(m)); return; }
    if (a == 'mute') { s.mute ^= 1; s.msg = s.mute ? 'All ports are muted.' : 'The mute is over, for example because the mixer has sent its settings.'; return; }
    if (a == 'ro') { s.ro ^= 1; s.msg = s.ro ? 'HA READ ONLY is on.' : 'HA READ ONLY is off.'; return; }
    if (a == 'error') { s.err = (s.err + 1) % 3; s.msg = s.err ? 'Message: ' + ERRS[s.err] + ' You read it in the GAIN to GC ON menus, in the status part.' : 'No message.'; return; }
    if (a == 'ddm') { s.ddm = { '': 'R/W', 'R/W': 'R/O', 'R/O': 'DISC', DISC: '' }[s.ddm]; s.menu = 7; s.ii = 1; s.page = 'dante'; s.msg = s.ddm ? { 'R/W': 'The box is in a Dante domain and may change its Dante settings.', 'R/O': 'The box is in a Dante domain and may only read its Dante settings.', DISC: 'The box was in a Dante domain, but the DDM server is gone.' }[s.ddm] : 'No Dante domain.'; return; }
    if (a == 'time') { s.show = 0; drop(s); s.msg = 'Ten seconds without a key: the highlight disappears. The next press of a key brings it back at the same place.'; return; }
    if (a == 'start2') { Object.assign(s, fresh(s.m)); s.pop = { l: INIT(0), o: ['OK'], k: 'init' }; s.o.init = 0; return; }
    if (a == 'lock') { s.lock ^= 1; s.pop = null; drop(s); s.msg = s.lock ? 'FRONT PANEL LOCKED' : 'FRONT PANEL UNLOCKED'; return; }
    if (s.lock) { s.pop = s.pop ? null : { l: LOCKED, o: [], k: 'lock' }; return; }
    if (s.pop) { const p = s.pop; if (a == 'enc') { s.pop = null; if (p.k == 'init') wipe(s, s.o.init); } else if (p.k != 'ddm') { s.pop = null; s.msg = 'Message closed without erasing. The manual names only OK, so how you cancel on the box is not known.'; } else s.pop = null; return; }
    const I = { dec: () => s.page || move(s, -1), inc: () => s.page || move(s, 1), dechold: () => s.page || move(s, -1, 1), inchold: () => s.page || move(s, 1, 1), both: () => menu(s, 1), bothhold: () => menu(s, -1), 'enc+': () => turn(s, 1), 'enc-': () => turn(s, -1), enc: () => press(s), 'bri+': () => s.o.bright = clamp(s.o.bright + 1, 1, 20), 'bri-': () => s.o.bright = clamp(s.o.bright - 1, 1, 20) };
    if (I[a]) { I[a](); if (a.startsWith('bri')) s.msg = 'BRIGHTNESS ' + s.o.bright * 5 + '%'; }
  }
  /* go to a menu, a setting (setup/<id>) or a page (info/<id>) */
  function go(s, g) { const [a, b] = g.split('/'), i = KEYS.indexOf(a); if (i < 0) return false; s.pop = null; s.lock = 0; drop(s); s.msg = ''; s.page = null; s.sc = 0; s.menu = i; s.show = 1;
    if (a == 'setup' && b) { const j = SETUP.findIndex(q => q.id == b); if (j < 0) return false; s.si = j; }
    if (a == 'info' && b) { const j = INFO.findIndex(q => q.id == b); if (j < 0) return false; s.ii = j; s.page = b; }
    if (b == 'status') s.ch = NI(s.m); else if (HA(i) && s.ch >= NI(s.m)) s.ch = 0; return true; }
  return { dots, lcd, fresh, io, key, go, HZ, W, H, SETUP, INFO, KEYS, MENUS, value: setVal, name, NI, NO, ERRS };

})();
