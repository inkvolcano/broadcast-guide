/* Display and keys of the Marshall VS-PTC-150, for the 3D model and the practice panel. The words on the display are those pictured in the manual; two lines of 20 characters follow Marshall's photo. */
const PTC150 = (() => {
  const G1 = [['f1', 'F1'], ['pattern', 'PATTERN'], ['preset', 'PRESET'], ['f2', 'F2'], ['run', 'RUN'], ['shot', 'SHOT'], ['f3', 'F3'], ['patrol', 'PATROL'], ['auto', 'AUTO'], ['f4', 'F4'], ['tour', 'TOUR'], ['addr', 'Addr']];
  const G2 = [...'123456789'].map(q => [q, q]).concat([['clear', 'Clear'], ['0', '0'], ['enter', 'Enter']]);
  const G3 = [['focp', 'FOCUS+'], ['focm', 'FOCUS-'], ['zoop', 'ZOOM+'], ['zoom', 'ZOOM-'], ['irip', 'IRIS+'], ['irim', 'IRIS-'], ['auxon', 'AUX ON'], ['auxoff', 'AUX OFF']];
  const G0 = [['esc', 'Esc'], ['setup', 'Setup'], ['search', 'Search']];
  const PR = ['PelcoD', 'PelcoP', 'SONIC1', 'SONIC2', 'B01', 'SSUNG', 'PIH717', 'HIK', 'KRE301', 'RULE', 'SAE', 'VISCA', 'PTC250', 'DAHUA', 'KALATE'], BR = ['1200', '2400', '4800', '9600', '19200'];
  const LEARN = ['[pattern record]', '[stop pattern]', '[run pattern]', '[auto]', '[patrol no]', '[patrol time]', '[patrol speed]', '[run patrol]', '[direct zoom]', '[direct pan]', '[direct tilt]'];
  const START = { a: 'CAM :001', b: 'P:VISCA     BR: 9600' };
  const paint = (c, W, H, s) => {
    const off = s.off; c.fillStyle = off ? '#0a0d1c' : '#1218f0'; c.fillRect(0, 0, W, H); if (!off) { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2a39ff'); g.addColorStop(.5, '#1016ee'); g.addColorStop(1, '#0a0fd2'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    const cw = W * .9 / 20, x0 = W * .05; c.fillStyle = off ? '#2a3050' : '#f2f5ff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${Math.min(cw * 1.72, H * .42)}px "Courier New",monospace`;
    [s.a, s.b].forEach((t, r) => [...(t || '')].slice(0, 20).forEach((q, i) => q != ' ' && c.fillText(q, x0 + (i + .5) * cw, H * (r ? .73 : .29))));
  };
  return { G0, G1, G2, G3, PR, BR, LEARN, START, paint };
})();
