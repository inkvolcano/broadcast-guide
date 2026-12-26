/* Display and menu of the Marshall VS-PTC-200, for the 3D model and the practice panel. Words: chapters 3 and 4 of the manual. The manual pictures no screens; one line of blue letters is what Marshall's photo shows. */
const PTC200 = (() => {
  const LV = {
    td: ['TIME DISPLAY', ['ON', 'OFF'], 0, 9, 'Shows the time on the display when you do nothing for a while.'],
    vol: ['VOLUME SETTING', ['OFF', '1', '2', '3', '4', '5', '6'], 0, 12, 'Volume of the sounds of the controller, 1 to 6 or off.'],
    bl: ['BACKLIGHT MODE', ['AUTO', 'ON', 'OFF'], 0, 12, 'Light behind the keys.'],
    sl: ['SLEEP SETTING', ['OFF', '60M', '30M', '10M', '5M', '1M', '30S'], 0, 13, 'Time without use after which the display goes to sleep.'],
    sp: ['SPEED SETTING', ['HIGH', 'MIDDLE', 'LOW'], 0, 14, 'How fast the joystick moves the camera.']
  };
  const MAIN = [['cam', 'CAMERA SETTING', 11], ['time', 'TIME SETTING', 12], ['td', 'TIME DISPLAY', 9], ['vol', 'VOLUME SETTING', 12], ['bl', 'BACKLIGHT MODE', 12], ['sl', 'SLEEP SETTING', 13], ['pin', 'PIN SETTING', 13], ['cal', 'JOYSTICK CALIB', 14], ['sp', 'SPEED SETTING', 14], ['def', 'DEFAULT SETTING', 15], ['inf', 'INFORMATION', 10]];
  const CAL = ['PAN LEFT', 'PAN RIGHT', 'TILT UP', 'TILT DOWN', 'ZOOM TELE', 'ZOOM WIDE', 'FREE STATE'], BR = ['9600', '38400'];
  const START = { m: 'user', t: 'USER PIN :' };
  /* one line; # is the camera picture that the manual prints in front of the number */
  const paint = (c, W, H, s) => {
    c.fillStyle = '#020305'; c.fillRect(0, 0, W, H); if (s.dim) return; const t = s.t || '', h = H * .74, cw = Math.min(W / 17, W / (t.length + .5)), ink = '#4b86ff'; c.fillStyle = c.strokeStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${Math.min(h, cw * 1.75)}px "Courier New",monospace`; const x0 = W * .015;
    [...t].forEach((q, i) => { const x = x0 + (i + .5) * cw, y = H * .53; if (q == '#') { c.lineWidth = H * .06; c.strokeRect(x - cw * .2, y - H * .17, cw * .62, H * .34); c.beginPath(); c.moveTo(x - cw * .2, y); c.lineTo(x - cw * .48, y - H * .15); c.lineTo(x - cw * .48, y + H * .15); c.closePath(); c.stroke(); } else c.fillText(q, x, y); });
  };
  const KEYS = [['camera', 'CAMERA'], ['call', 'CALL'], ['7', '7'], ['8', '8'], ['9', '9'], ['setup', 'SETUP'], ['set', 'SET'], ['4', '4'], ['5', '5'], ['6', '6'], ['back', 'BACK LIGHT'], ['mirror', 'MIRROR'], ['1', '1'], ['2', '2'], ['3', '3'], ['freeze', 'FREEZE'], ['lock', 'LOCK'], ['esc', 'ESC'], ['0', '0'], ['ent', 'ENTER']];
  return { LV, MAIN, CAL, BR, START, KEYS, paint };
})();
