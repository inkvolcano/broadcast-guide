/* Practice display of the Zoom H1. Pages are those printed in the Quick Start Guide. */
{
const doc = 'https://www.zoom.co.jp/sites/default/files/products/downloads/pdfs/E_H1.pdf', WAV = ['4416', '4424', '4816', '4824', '9616', '9624'], MP3 = ['48', '56', '64', '80', '96', '112', '128', '160', '192', '224', '256', '320'];
const S = { on: 1, hold: 0, lo: 0, auto: 0, fmt: 'wav', wi: 0, mi: 6, inl: 50, vol: 80, st: 'home', t: 0, marks: 0, files: [{ d: ' 53110', len: 398, w: 1 }], f: 0, date: [5, 31, 10, 10, 0, 0], di: 0 }, two = n => String(Math.floor(n)).padStart(2, '0'), hms = t => two(t / 3600) + two(t / 60 % 60) + two(t % 60);
let say = ['Press a button', 'This is a working copy of the display. It has no sound, so the level meters stay empty. The figures are those in the manual’s pictures.', 7], flash = 0;
const tell = (a, b, p) => { say = [a, b, p]; }, home = () => { S.st = 'home'; }, now = () => Date.now() / 1000;
const el = () => S.pa ? S.t : S.t + now() - S.t0;
/* bytes a second, for the time that is left: the manual shows 6:03:58 at 44.1/16 on its card */
const rate = () => { if (S.fmt == 'mp3') return MP3[S.mi] * 125; const [k, b] = [WAV[S.wi].slice(0, 2), +WAV[S.wi].slice(2)]; return ({ 44: 44100, 48: 48000, 96: 96000 })[k] * 2 * b / 8; }, left = () => 21838 * 176400 / rate();
const fmt = () => S.fmt == 'wav' ? { s: WAV[S.wi] + '  ', sl: [1], wav: 1, khz: 1 } : { s: MP3[S.mi].padStart(6), mp3: 1, kbps: 1 }, dt = () => S.date;
const small = f => ({ s: f.d, sl: [1, 1], date: 1 });
function vm() {
  const b = { bat: S.usb ? undefined : 3, lo: S.lo, m: [0, 0] }; if (!S.on) return { off: 1 };
  if (flash && now() < flash.t) return { ...b, ...flash.v }; flash = 0;
  switch (S.st) {
    case 'home': return { ...b, ...fmt(), b: hms(left()), co: 1, rem: 1 };
    case 'rec': return { ...b, ...(S.marks ? { s: '  ' + two(S.marks) + two(S.marks), sl: [0, 1] } : fmt()), b: hms(el()), co: 1, rec: 1 };
    case 'play': { const f = S.files[S.f], r = f.len - el(); return { ...b, ...small(f), b: hms(Math.max(0, r)), co: 1, play: 1 }; }
    case 'del': return { ...b, s: 'dELEtE', b: '  ' + String(S.f + 1).padStart(4, '0') };
    case 'format': return { ...b, s: 'ForMAt', b: ' PrESS' };
    case 'date': { const d = dt(), on = Math.floor(now() * 2) % 2, q = (n, i) => i == S.di && !on ? '  ' : i < 2 ? String(n).padStart(2) : two(n); return { ...b, s: q(d[0], 0) + q(d[1], 1) + q(d[2], 2), sl: [1, 1], date: 1, b: q(d[3], 3) + q(d[4], 4) + q(d[5], 5), co: 1 }; }
    case 'usb': return { ...b, s: '   USb', b: Math.floor(now()) % 2 ? ' AUdIo' : '  CArd' };
    case 'usbr': return { ...b, s: '   USb', b: '  CArd' };
    case 'usbs': return { ...b, s: (Math.floor(now() * 2) % 2 ? S.uf : '    ') + '  ', sl: [1], wav: 1, khz: 1, b: 'SELECt' };
    case 'usba': return { ...b, s: S.uf + '  ', sl: [1], wav: 1, khz: 1, b: '   USb' };
    case 'ver': return { ...b, s: '   100', sl: [0, 1], b: S.vc ? '   rEC' : 'VEr UP' };
  }
}
const level = (k, d, name, w, p) => { S[k] = Math.max(0, Math.min(100, S[k] + d)); flash = { t: now() + 2, v: w ? { s: '   VOL', b: '    ' + two(S[k]).slice(-2) } : { s: ' LEVEL', b: '    ' + two(S[k]).slice(-2) } }; if (S[k] == 100) flash.v.b = '   100'; tell(name, w ? 'Sets the level of the line and headphone jack and the speaker. Hold the button to change it faster.' : 'If the red light blinks fast, the sound is too loud. Then lower the level.', p); };
const cancel = () => { home(); tell('Home screen', 'Shows the recording format and how much time is left on the card.', 7); };
function act(a) { if (a == '_') return;
  if (a.startsWith('on')) { S.on = 1; S.hold = 0; S.usb = 0; S.st = { ondate: 'date', onfmt: 'format', onver: 'ver' }[a]; S.di = 0; S.vc = 0; return a == 'ondate' ? tell('Date and time', 'You get here by pressing the record button while you switch on. Use the forward and reverse buttons to set the blinking value, and play for the next one.', 2) : a == 'onfmt' ? tell('Format the card', 'You get here by pressing the delete button while you switch on. Press the record button to format. Any other button cancels. Formatting deletes everything on the card.', 6) : tell('Firmware upgrade', 'You get here by pressing play while you switch on, with the upgrade file on the card. The display changes between the old and the new version. Press record, and once more to start. The copy stops here.', 10); }
  if (a == 'power') { if (S.usb) { S.usb = 0; S.on = 0; return tell('Off', 'Slide the switch again to switch on.', 1); } S.on ^= 1; S.hold = 0; home(); return S.on ? tell('Home screen', 'Shows the recording format and how much time is left on the card.', 7) : tell('Off', 'Slide the switch down for about a second to switch on.', 1); }
  if (a == 'usb') { S.usb = 1; S.on = 1; S.st = 'usb'; S.uf = '4416'; S.u0 = now(); return tell('Connected to a computer', 'The display changes between CArd and AUdIo. Press the record button at the one you want. After 10 seconds it becomes a card reader by itself.', '6a'); }
  if (!S.on) return tell('The recorder is off', 'Slide the power switch down for about a second.', 1);
  if (a == 'hold') { S.hold ^= 1; return S.hold ? tell('Buttons locked', 'The switch is on HOLD, so nothing stops a recording by mistake.', 1) : tell('Buttons work again', 'The switch is back in the middle.', 1); }
  if (S.hold) return tell('The buttons are locked', 'Slide the power switch back to the middle.', 1);
  if (a == 'lo') { S.lo ^= 1; return tell('LO CUT ' + (S.lo ? 'on' : 'off'), S.lo ? 'Less wind and other low noise. Its symbol is under the battery.' : 'All low sound is recorded.', 2); }
  if (a == 'auto') { S.auto ^= 1; return tell('AUTO LEVEL ' + (S.auto ? 'on' : 'off'), S.auto ? 'The recorder sets the level itself. The input level buttons do nothing now.' : 'You set the level with the input level buttons.', 3); }
  if (a == 'format') { if (S.st == 'rec') return; S.fmt = S.fmt == 'wav' ? 'mp3' : 'wav'; return tell('REC FORMAT: ' + S.fmt.toUpperCase(), S.fmt == 'wav' ? 'The best quality. Marks only work with WAV.' : 'Uses less of the card, but sounds less good than WAV.', 4); }
  if (a == 'in+' || a == 'in-') return S.auto ? tell('Automatic level', 'The input level buttons do nothing while AUTO LEVEL is on.', 3) : level('inl', a == 'in+' ? 1 : -1, 'Input level', 0, 3); if (a == 'v+' || a == 'v-') return level('vol', a == 'v+' ? 1 : -1, 'Volume', 1, 3);
  const st = S.st, d = a == 'ff' ? 1 : a == 'rew' ? -1 : 0;
  if (st == 'home') { if (a == 'rec') { S.st = 'rec'; S.t = 0; S.t0 = now(); S.pa = 0; S.marks = 0; return tell('Recording', 'The red light is on and the display shows how long you are recording. Press the record button again to stop.', 4); }
    if (d) { if (S.fmt == 'wav') S.wi = (S.wi + d + WAV.length) % WAV.length; else S.mi = (S.mi + d + MP3.length) % MP3.length; return tell('Recording quality', 'Higher numbers sound better but use more of the card. The manual asks you to press the record button when the right one is shown.', 4); }
    if (a == 'play') { if (!S.files.length) return tell('No recording', 'Record something first.', 5); S.f = S.files.length - 1; S.st = 'play'; S.t = 0; S.t0 = now(); S.pa = 0; return tell('Playback', 'Plays the last recording. The display shows when it was made and how much is left of it.', 5); } if (a == 'trash') return tell('Delete', 'Press it during playback of the recording that you want to delete.', 5); }
  if (st == 'rec') { if (a == 'rec') { const q = dt(); S.files.push({ d: String(q[0]).padStart(2) + String(q[1]).padStart(2) + two(q[2]), len: Math.max(1, Math.round(el())), w: S.fmt == 'wav' }); home(); return tell('Stopped', 'The recording is on the card. Press play to hear it.', 4); } if (a == 'play') { if (S.fmt != 'wav') return tell('No mark', 'Marks only work when the format is WAV.', 6); if (S.marks < 99) S.marks++; return tell('Mark ' + S.marks, 'Sets a mark at this moment, up to 99 in a recording. During playback the forward and reverse buttons jump to the marks.', 6); } return; }
  if (st == 'play') { if (a == 'rec') return cancel(); if (a == 'play') { if (S.pa) { S.t0 = now(); S.pa = 0; } else { S.t = el(); S.pa = 1; } return tell(S.pa ? 'Paused' : 'Playback', 'Press play to pause or go on. Press the record button to go back to the home screen.', 5); } if (d) { S.f = (S.f + d + S.files.length) % S.files.length; S.t = 0; S.t0 = now(); return tell('Recording ' + (S.f + 1) + ' of ' + S.files.length, 'The forward and reverse buttons choose a recording, or jump to its marks. Hold them to search.', 5); } if (a == 'trash') { S.st = 'del'; return tell('Delete this recording?', 'Press the record button to delete it. Any other button cancels.', 5); } }
  if (st == 'del') { if (a == 'rec') { S.files.splice(S.f, 1); home(); return tell('Deleted', 'The recording is gone. This cannot be undone.', 5); } return cancel(); }
  if (st == 'format') { if (a == 'rec') { S.files = []; home(); return tell('Formatted', 'The card is empty now.', 6); } return cancel(); }
  if (st == 'date') { const lim = [[1, 12], [1, 31], [0, 99], [0, 23], [0, 59], [0, 59]][S.di]; if (d) { let v = dt()[S.di] + d; if (v > lim[1]) v = lim[0]; if (v < lim[0]) v = lim[1]; S.date[S.di] = v; } else if (a == 'play') { if (S.di == 5) { home(); return tell('Date and time set', 'The recorder is ready.', 2); } S.di++; } else if (a == 'rec') S.di = Math.max(0, S.di - 1); return tell(['Month', 'Day', 'Year', 'Hours', 'Minutes', 'Seconds'][S.di], 'Forward and reverse change the value, play goes to the next one and record to the previous one.', 2); }
  if (st == 'usb') { if (a == 'rec') { if (Math.floor(now()) % 2) { S.st = 'usbs'; return tell('Audio interface', 'Choose 44 or 48 kHz with the forward and reverse buttons and press the record button. Use the same value in your software.', '6a'); } S.st = 'usbr'; return tell('Card reader', 'The computer now shows the card. Recordings are in the folder STEREO, FOLDER01.', 11); } }
  if (st == 'usbs') { if (d) S.uf = S.uf == '4416' ? '4816' : '4416'; else if (a == 'rec') { S.st = 'usba'; return tell('Audio interface', 'The computer gets the sound of the H1, and you can listen to the computer on the H1.', '6a'); } }
  if (st == 'ver') { if (a == 'rec') return tell('Firmware upgrade', 'A second press would start the upgrade. The manual does not show the screens after this, so the copy stops here.', 10); return cancel(); }
}
const go = p => { if (p == 'home') { S.on = 1; S.usb = 0; S.hold = 0; return cancel(); } S.on = 1; S.hold = 0; if (['date', 'fmt', 'ver'].includes(p)) return act('on' + p); if (p == 'usb') return act('usb'); if (S.st != 'home') cancel(); S.usb = 0; act(p); };
const s = MINI({ key: 'h1', W: 60, H: 38.6, px: 12, max: 420, frame: '#101114', doc, url: p => doc + '#page=' + (p == '6a' || p < 7 ? 2 : 1), draw: H1LCD, vm, act, go, say: () => [say[0], say[1], say[2] == '6a' ? 'after 6' : say[2]],
  leds: () => ({ on: S.on, rec: S.on && S.st == 'rec' ? 'r' : '', hold: S.hold ? 1 : 0, lo: S.lo ? 1 : 0, auto: S.auto ? 1 : 0, mp3: S.fmt == 'mp3' ? 1 : 0 }), tick() { if (S.st == 'play' && !S.pa && el() >= S.files[S.f].len) { if (S.f < S.files.length - 1) { S.f++; S.t = 0; S.t0 = now(); } else cancel(); } if (S.st == 'usb' && now() - S.u0 > 10) { S.st = 'usbr'; tell('Card reader', 'Nothing was pressed for 10 seconds, so it works as a card reader now.', '6a'); } },
  keys: [['Buttons on the side', [['rew', '&#9664;&#9664;', '', '', 'Reverse'], ['play', '&#9654;/II MARK', '', '', 'Play, pause or mark'], ['ff', '&#9654;&#9654;', '', '', 'Forward'], ['trash', 'Delete'], ['rec', '&#9210; Record', '', 'rec']]], ['Levels', [['in-', 'Input &minus;'], ['in+', 'Input +'], ['v-', 'Volume &minus;'], ['v+', 'Volume +']]], ['Switches', [['lo', 'LO CUT', '', 'lo'], ['auto', 'AUTO LEVEL', '', 'auto'], ['format', 'MP3', '', 'mp3', 'Rec format: MP3 when on, WAV when off'], ['hold', 'HOLD', '', 'hold'], ['power', 'Power']]], ['Together with the power switch', [['ondate', 'Record + power on'], ['onfmt', 'Delete + power on'], ['onver', 'Play + power on'], ['usb', 'Connect USB']]]],
  hint: 'The last row stands for two hands: hold the button while you switch the recorder on.' });
window.SIM = { S, act: s.act, vm, go };
}
