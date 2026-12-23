/* Yamaha RMio64-D: how the front keys, lamps and rear switches work, from the Owner's Manual (pages 8 to 18). Shared by the page, the working copy (menu.html) and the 3D model.
   Lamp values: 0 = off, 1 = lit, 2 = flashing. dd and md = the small switches: 0 = up (off), 1 = down (on). */
const RMIO = (() => {
  const fresh = () => ({ pw: 1, src: 1, sw: 0, rate: 0, out: 0, clk: 2, lock: 0, flash: 0, reset: 0, madi: '48/64', wc: '', ws: 0, dan: '48', sys: 'ok', syn: 'follow', ext: 0, last: '48', uid: 0, dd: [0, 0, 0, 0], md: [0, 0, 0, 0], msg: '', hi: '' });
  const FS = { 44.1: ['44.1', '88.2', '176.4'], 48: ['48', '96', '192'] }, RATES = ['1Fs', '2Fs', '4Fs'], SRC = ['WCLK IN', 'MADI', 'DANTE'], WF = ['192', '96', '48', '176.4', '88.2', '44.1'];
  const MADI = [['', 'No signal'], ['48/64', '48 kHz, 64 channels'], ['48/56', '48 kHz, 56 channels'], ['44.1/64', '44.1 kHz, 64 channels'], ['44.1/56', '44.1 kHz, 56 channels']];
  const S = (id, on, g, b, n, what, p, k) => ({ id, on, g, b, n, what, p, k });
  const STATES = [
    S('ok', 'SYSTEM', 1, 0, 'Green, lit', 'The unit works properly.', 9), S('fw', 'SYSTEM', 2, 0, 'Green, flashing', 'The firmware is being updated.', 9, 'update'), S('mem', 'SYSTEM', 0, 1, 'Red, lit', 'The memory of the unit does not work properly.', 9, 'error fault'), S('dan', 'SYSTEM', 0, 2, 'Red, flashing', 'There is an error in the Dante module.', 9, 'fault'),
    S('follow', 'SYNC', 1, 0, 'Green, lit', 'The unit follows the clock of another device on the Dante network.', 9, 'follower slave'), S('lead', 'SYNC', 2, 0, 'Green, flashing', 'The unit is the clock leader of the Dante network.', 9, 'master'), S('busy', 'SYNC', 0, 1, 'Orange, lit', 'The unit is synchronizing with the Dante network.', 9), S('lost', 'SYNC', 0, 2, 'Orange, flashing', 'The unit is not synchronized with the Dante network.', 9, 'no sync'),
    S('prim', 'SYNC', 1, 2, 'Green lit or flashing, orange flashes once', 'Redundant network: there is an error on the primary network.', 12, 'backup'), S('sec', 'SYNC', 1, 2, 'Green lit or flashing, orange flashes twice', 'Redundant network: there is an error on the secondary network.', 12, 'backup'),
  ];
  const base = s => s.madi.split('/')[0], valid = s => [!!s.wc, !!s.madi, s.syn != 'lost'][s.clk];
  const freq = s => valid(s) ? [s.wc, s.madi && FS[base(s)][s.rate], s.dan][s.clk] : s.last;
  function lamps(s) {
    const L = {}, st = (on, id) => STATES.find(x => x.on == on && x.id == id), y = st('SYSTEM', s.sys), z = st('SYNC', s.syn), ch = s.madi.split('/')[1], b = base(s);
    const set = (id, v) => { L[id] = !s.pw ? 0 : s.flash ? 2 : +v; };
    set('src', s.src); set('sw', s.sw ? (s.ws ? 1 : 2) : 0); set('i44.1', b == '44.1'); set('i48', b == '48'); RATES.forEach((r, i) => set(r, s.rate == i)); set('in', !s.out); set('out', s.out);
    /* 4Fs signals only exist in a 48k frame. A 2Fs signal is shown here in the 96k frame. */
    set('f48', s.madi && s.rate != 1); set('f96', s.madi && s.rate == 1); set('c64', ch == '64'); set('c56', ch == '56');
    SRC.forEach((r, i) => set(r, s.clk == i ? (i < 2 && !valid(s) ? 2 : 1) : 0)); WF.forEach(f => set('w' + f, f == freq(s) ? (valid(s) ? 1 : 2) : 0));
    set('yg', y.g); set('yb', y.b); set('zg', z.g); set('zb', z.b); set('ext', s.ext); L.pw = s.pw; return L;
  }
  const inTxt = s => s.madi ? '' : ' There is no MADI signal now, so the lamps under Fs, FRAME and CHANNEL are off.';
  const off = 'Switch the unit off before you move this switch. Otherwise the change has no effect.';
  const info = {
    src: s => s.src ? 'The sample rate converter is on. MADI and Dante can now run on different clocks.' : 'The sample rate converter is off.',
    sw: s => !s.sw ? 'The converter does not use the clock on the WCLK IN FOR SRC connector.' : s.ws ? 'The converter uses the clock on the WCLK IN FOR SRC connector on the rear.' : 'The lamp flashes, because there is no valid clock on the WCLK IN FOR SRC connector.',
    rate: s => `${RATES[s.rate]}: ` + (s.madi ? `with a ${base(s)} kHz MADI signal this gives ${FS[base(s)][s.rate]} kHz.` : 'choose this together with the Fs lamps.' + inTxt(s)),
    out: s => (s.out ? 'FRAME and CHANNEL now show the MADI output.' : 'FRAME and CHANNEL now show the MADI input.') + inTxt(s),
    clk: s => `Word clock from ${['the WORD CLOCK IN connector', 'the MADI input', 'the Dante network'][s.clk]}. ` + (valid(s) ? `The unit runs at ${freq(s)} kHz.` : 'There is no valid clock, so the lamps flash. The unit goes on with its internal clock, at the last frequency.'),
  };
  const NAMES = { src: 'SRC ON', sw: 'SRC WCLK IN', rate: 'INPUT RATE', out: 'STATUS', clk: 'WORD CLOCK' };
  function dips(s) {
    return [
      { id: 'd1', k: 'Dante switch 1', v: s.dd[0] ? 'Redundant' : 'Daisy chain', t: s.dd[0] ? 'For a star network with a network switch. SECONDARY takes over when PRIMARY fails.' : 'The units are connected one after the other.', p: s.dd[0] ? 12 : 11 },
      { id: 'd2', k: 'Dante switch 2', v: s.dd[1] ? 'Factory settings' : 'Off', t: s.dd[1] ? 'The unit goes back to its factory settings when you switch it on.' : 'The unit keeps its settings.', p: 18, warn: s.dd[1] },
      { id: 'm1', k: 'MADI switch 1', v: s.md[0] ? 'Coaxial first' : 'Optical first', t: s.md[2] ? s.md[0] ? 'With split on, COAXIAL IN also goes to OPTICAL OUT.' : 'With split on, OPTICAL IN also goes to COAXIAL OUT.' : `${s.md[0] ? 'COAXIAL IN' : 'OPTICAL IN'} has priority.`, p: s.md[2] ? 14 : 13 },
      { id: 'm2', k: 'MADI switch 2', v: s.md[1] ? 'Redundant on' : 'Redundant off', t: s.md[1] ? 'Connect both inputs. If one fails, the sound goes on through the other. This does not work when WCLK IN FOR SRC is the clock of the converter.' : 'No backup between the two MADI inputs.', p: 13 },
      { id: 'm3', k: 'MADI switch 3', v: s.md[2] ? 'Split on' : 'Split off', t: s.md[2] ? 'The input signal also goes out through the other type of connector, and to the Dante network.' : 'The input signal goes only to the Dante network.', p: 14 },
      { id: 'uid', k: 'UNIT ID', v: s.uid.toString(16).toUpperCase(), t: 'Give each Yamaha device on the Dante network its own number, 0 to F.', p: 10 },
      { id: 'x', k: 'Other switches', v: '', t: 'The manual does not explain Dante switches 3 and 4 and MADI switch 4.', p: 10 },
    ];
  }
  function key(s, a) {
    const i = a.indexOf(':'), k = i < 0 ? a : a.slice(0, i), v = i < 0 ? '' : a.slice(i + 1); s.hi = '';
    if (k == 'pw') { s.pw ^= 1; s.flash = 0; s.msg = s.pw ? 'The unit is on.' : 'The unit is off. Wait at least 6 seconds before you switch it on again.'; if (s.pw && s.dd[1]) { s.flash = 1; s.msg = 'All lamps flash: the unit is back at its factory settings. The manual does not list those settings. Now switch off, put Dante switch 2 up and switch on again.'; } return; }
    if (/^[dm]\d$/.test(k)) { (k[0] == 'd' ? s.dd : s.md)[k[1] - 1] ^= 1; s.msg = s.pw ? off : dips(s).find(r => r.id == (/d[34]|m4/.test(k) ? 'x' : k)).t; return; }
    if (k == "uid") { s.uid = v ? parseInt(v, 16) : (s.uid + 1) % 16; s.msg = s.pw ? off : 'Unit ID ' + s.uid.toString(16).toUpperCase() + '.'; return; }
    if (['madi', 'wc', 'dan', 'sys', 'syn'].includes(k)) { s[k] = v; s.flash = 0; if (valid(s)) s.last = freq(s); s.msg = k == 'madi' ? info.rate(s) : k == 'sys' || k == 'syn' ? STATES.find(x => x.id == v && x.on == (k == 'sys' ? 'SYSTEM' : 'SYNC')).what : info.clk(s); return; }
    if (k == 'ws') { s.ws ^= 1; s.msg = info.sw(s); return; } if (k == 'ext') { s.ext ^= 1; s.msg = s.ext ? 'A setting that only the remote control can change is active.' : 'No such setting is active.'; return; }
    if (!s.pw) { s.msg = 'The unit is off.'; return; }
    if (k == 'lock') { s.lock ^= 1; s.flash = s.lock; s.msg = s.lock ? 'Locked. All lamps except the power lamp flash, and the front keys do nothing. Hold the STATUS key for 3 seconds again to unlock. Remote control still works.' : 'Unlocked.'; return; }
    if (s.lock) { s.msg = 'The front is locked. Hold the STATUS key for at least 3 seconds to unlock it.'; return; }
    s.flash = 0; if (k == 'rate') s.rate = (s.rate + 1) % 3; else if (k == 'clk') s.clk = (s.clk + 1) % 3; else s[k] ^= 1;
    if (valid(s)) s.last = freq(s); s.msg = info[k](s);
  }
  /* 'src', 'rate/2', 'clk/1', 'lock', 'd1', 'm3/1', 'sys/mem', ... */
  function go(s, g) {
    const [a, b] = g.split('/'); s.msg = ''; if (/^[dm]\d$/.test(a)) { if (b) (a[0] == 'd' ? s.dd : s.md)[a[1] - 1] = +b; s.hi = a; return; } if (a == 'uid') { s.hi = a; return; }
    s.pw = 1; s.lock = 0; s.flash = 0; if (a == 'lock') { key(s, 'lock'); s.hi = 'out'; return; }
    if (a == 'sys' || a == 'syn') { key(s, a + ':' + b); s.hi = a; return; } if (a == 'ext') { s.ext = 1; s.msg = 'A setting that only the remote control can change is active.'; s.hi = a; return; }
    if (b) s[a] = +b; if (valid(s)) s.last = freq(s); if (info[a]) s.msg = info[a](s); s.hi = a;
  }
  return { fresh, lamps, dips, key, go, STATES, MADI, WF, RATES, SRC, NAMES, freq };
})();
