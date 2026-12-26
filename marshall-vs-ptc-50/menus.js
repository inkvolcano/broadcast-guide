/* Display of the Marshall VS-PTC-50 (128 x 32 dots, two lines of 16 characters), for the 3D model and the practice panel. Texts: the pictures on pages 4 to 7 of the manual. */
const PTC50 = (() => {
  const PR = ['PELCOD', 'PELCOP', 'HIK', 'DAHUA'], BR = ['2400', '4800', '9600', '19200', '38400'];
  const START = { m: 'home', id: 28, pr: 0, br: 0, sp: 4, sid: 1 };
  const id3 = v => v > 255 ? '0-255' : String(v).padStart(3, '0');
  const lines = s => {
    const home = 'PTZ ADDR: ' + id3(s.id) + ' @', a = 'PTZ ADDR: ' + id3(s.sid), p = 'P:' + PR[s.pr], b = 'B:' + BR[s.br];
    return ({
      home: () => [home, p + ' ' + b], rec: () => [home, 'PATTERN RECORD'], stop: () => [home, 'PATTERN STOP'], pw: () => [home, 'PASSWORD: ' + '*'.repeat(s.pw || 0).padEnd(4, '-')],
      ptz: () => ['*PTZ SETUP', ' SYSTEM SETUP'], sys: () => [' PTZ SETUP', '*SYSTEM SETUP'],
      id: () => ['*' + a, ' ' + p], pr: () => [' ' + a, '*' + p], br: () => [' ' + a, '*' + b],
      lang: () => ['*LANGUAGE', ' PASSWORD SETUP'], fac: () => ['*DEFAULT FACTORY', ' SETUP'], fac2: () => ['*DEFAULT FACTORY', ' SETUP  ?']
    })[s.m]();
  };
  /* W x H = 4 : 1; every character has a cell of one sixteenth of the width */
  const paint = (c, W, H, s) => {
    const off = s.m == 'home' && s.dim; c.fillStyle = off ? '#0b1238' : '#1420c8'; c.fillRect(0, 0, W, H);
    const cw = W / 16.6, x0 = W * .018, ink = off ? '#5b6ba6' : '#a9c4ff'; c.fillStyle = c.strokeStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle';
    lines(s).forEach((t, r) => [...t].forEach((ch, i) => { const x = x0 + (i + .5) * cw, y = H * (r ? .75 : .27); if (ch == '@') { c.lineWidth = W / 200; c.beginPath(); c.arc(x, y, cw * .55, 0, 7); c.stroke(); c.font = `700 ${H * .24}px "Courier New",monospace`; c.fillText(s.sp, x, y + H * .01); } else { c.font = `700 ${H * .38}px "Courier New",monospace`; c.fillText(ch, x, y); } }));
  };
  const KEYS = [['esc', 'Esc'], ['setup', 'Setup'], ['f1', 'F1'], 0, 0, 0, ['preset', 'Preset'], ['1', '1'], ['2', '2'], ['3', '3'], ['tele', 'Tele'], ['wide', 'Wide'], ['shot', 'Shot'], ['4', '4'], ['5', '5'], ['6', '6'], ['near', 'Near'], ['far', 'Far'], ['pattern', 'Pattern'], ['7', '7'], ['8', '8'], ['9', '9'], ['open', 'Open'], ['close', 'Close'], ['run', 'Run'], ['auto', 'Auto'], ['0', '0'], ['cam', 'Cam'], ['auxon', 'Aux on'], ['auxoff', 'Aux off']];
  return { START, PR, BR, KEYS, id3, lines, paint };
})();
if (typeof module == 'object') module.exports = PTC50;
