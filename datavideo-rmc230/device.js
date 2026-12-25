/* Datavideo RMC-230. Facts: RMC-230 manual, edition E3 (p = page). */
{
const I = (n, go, p, w) => ({ n, go, p, w }), T = (n, say, steps, x) => ({ n, say, steps, ...x });
Guide({
 title: 'Datavideo RMC-230', maker: 'Datavideo', example: 'iris by hand',
 intro: 'A small box with a T-bar for the iris and a knob for the shutter of a Sony camera. It works alone or with an MCU-100S or MCU-200S.',
 manual: { url: CTL.url, name: 'RMC-230 Instruction Manual (Datavideo)', date: 'E3, 2018', offset: 0, note: 'This is Datavideo’s own manual, on Datavideo’s own server.' },
 dist: 13, center: [0, .3, 0], floor: -1.83,
 views: { main: { n: 'Box', az: 30, el: 38, d: 14 }, top: { n: 'From above', az: 0, el: 80, d: 13 }, side: { n: 'Side', az: 90, el: 3, d: 13 }, rear: { n: 'Rear', az: 180, el: 0, d: 10 }, reara: { n: 'Rear, angled', az: 212, el: 24, d: 13 } },
 groups: [{ id: 'iris', n: 'Iris', zoom: 5.5 }, { id: 'sh', n: 'Shutter', zoom: 5 }, { id: 'disp', n: 'Display', zoom: 5 }, { id: 'rear', n: 'Rear', zoom: 5 }],
 start: { n: 'Pick a part', what: 'Drag to turn the box. Tap a part to read what it does. Below the model you can practise on a working copy.' },
 controls: [
  { id: 'tbar', n: 'T-bar', g: 'iris', what: 'Sets the iris by hand.', pos: [['Up', 'Higher iris value'], ['Down', 'Lower iris value']], use: 'First push the IRIS switch to the right, so the IRIS light is on.', p: 9, go: 'iris+,tbar+', k: 'lever exposure brightness diafragma', try: [['Up', 'tbar+'], ['Down', 'tbar-']] },
  { id: 'speed', n: 'Iris speed buttons', label: 'IRIS TRANS. SPEED: HIGH, MID, SLOW', g: 'iris', what: 'Set how fast the iris changes.', p: [9, 10], go: 'slow', k: 'transition speed snelheid', try: [['HIGH', 'high'], ['MID', 'mid'], ['SLOW', 'slow']] },
  { id: 'iris', n: 'IRIS switch', label: 'IRIS', g: 'iris', what: 'A switch with two jobs.', pos: [['Push right', 'Iris: automatic or by hand'], ['Push left', 'Next shutter mode']], p: 10, go: 'iris+', k: 'toggle auto manual tuimelschakelaar', try: [['Right', 'iris+'], ['Left', 'iris-']] },
  { id: 'shutter', n: 'SHUTTER knob', label: 'SHUTTER', g: 'sh', what: 'Turn it to change the shutter speed of the camera. Press it to turn the shutter mode off.', use: 'Hold it while you switch the box on to update the firmware.', p: [10, 13], go: 'shutter+', k: 'sluitertijd', try: [['Left', 'shutter-'], ['Right', 'shutter+'], ['Press', 'shutter']] },
  { id: 'modes', n: 'Shutter mode lights', label: 'SLS, ECS, SHU', g: 'sh', what: 'Show the shutter mode of the camera.', pos: [['SLS', 'Slow shutter'], ['ECS', 'Extended clear scan'], ['SHU', 'Shutter']], p: 10, go: 'iris-', k: 'slow shutter clear scan ss fix off' },
  { id: 'seg', n: 'Number display', g: 'disp', what: 'Shows the value of the iris or the shutter.', p: 10, go: 'home', k: '7-segment screen' },
  { id: 'dled', n: 'Lights in the display', label: 'deg, SHTR, ON/OFF, IRIS', g: 'disp', what: 'Tell what the number means and what is on.', pos: [['deg on', 'The shutter as an angle'], ['deg off', 'The shutter as a speed'], ['SHTR on', 'The number is the shutter'], ['SHTR off', 'The number is the iris'], ['ON/OFF on', 'The shutter of the camera is on'], ['IRIS on', 'The iris is set by hand']], p: 10, go: 'shutter+', k: 'led indicator lampjes' },
  { id: 'ad1', n: 'Camera connector', label: 'AD-1', g: 'rear', what: 'Goes to the camera through an AD-1S adapter, which fits the 8-pin remote connector of a Sony camera. It is not a network port.', use: 'Use a Cat 5e cable.', p: [6, 11, 12], k: 'rj45 rj-45 ad-1s sony' },
  { id: 'mcu', n: 'MCU connector', label: 'MCU', g: 'rear', what: 'Goes to an MCU-100S or MCU-200S control panel, which then also powers the box. It is not a network port.', spec: [['Cable', 'Cat 5e, at most 50 m']], p: [11, 12, 15], k: 'rj45 rj-45 mcu-100 mcu-200' },
  { id: 'dc', n: 'Power connector', label: 'DC IN 12V', g: 'rear', what: 'For the 12 V power supply. Screw the ring on to hold the plug.', use: 'You do not need it when an MCU-100S or MCU-200S is connected.', p: [11, 12], k: 'power supply adapter voeding' },
  { id: 'casc', n: 'Power for the next box', label: 'PWR CASCADE', g: 'rear', what: 'Passes the power on to DC IN of another RMC-230.', p: [11, 12], k: 'power loop daisy chain doorlussen' },
  { id: 'usb', n: 'USB connector', label: 'F/W UPGRADE', g: 'rear', what: 'Connects a computer for a firmware update.', p: [11, 13], k: 'firmware pc' } ],
 tasks: [
  T('Set the iris by hand', 'exposure brightness lighter darker belichting', ['Push the IRIS switch to the right, so the IRIS light is on.', 'Move the T-bar: up for a higher value, down for a lower one.'], { p: [9, 10], c: ['iris', 'tbar', 'dled'], go: 'iris+,tbar+' }),
  T('Go back to automatic iris', 'auto iris', ['Push the IRIS switch to the right, so the IRIS light is off.'], { p: 10, c: ['iris'], go: 'home' }),
  T('The T-bar does nothing', 'not working iris werkt niet', ['Look at the IRIS light in the display. If it is off, push the IRIS switch to the right.'], { p: 10, c: ['iris', 'dled', 'tbar'], go: 'tbar+' }),
  T('Make the iris move slower or faster', 'transition speed smooth snelheid', ['Press HIGH, MID or SLOW.'], { p: [9, 10], c: ['speed'], go: 'slow' }),
  T('Change the shutter speed', 'shutter sluitertijd', ['Turn the SHUTTER knob.', 'The SHTR light goes on and the display shows the value.'], { p: 10, c: ['shutter', 'seg'], go: 'shutter+' }),
  T('Turn the shutter off', 'shutter off uit', ['Press the SHUTTER knob.'], { p: 10, c: ['shutter'], go: 'shutter+,shutter' }),
  T('Choose the shutter mode', 'slow shutter sls ecs clear scan flicker', ['Push the IRIS switch to the left until SLS, ECS or SHU is lit.'], { p: 10, c: ['iris', 'modes'], go: 'iris-,iris-' }),
  T('Read the display', 'number meaning deg shtr getal', ['SHTR on: the number is the shutter. SHTR off: it is the iris.', 'deg on: the shutter is an angle. deg off: it is a speed.'], { p: 10, c: ['seg', 'dled'], go: 'shutter+' }),
  T('Connect one camera', 'sony 8 pin ad-1s cable aansluiten', ['Connect AD-1 to an AD-1S adapter with a Cat 5e cable.', 'Connect the AD-1S to the 8-pin remote connector of the Sony camera.', 'Connect 12 V to DC IN.'], { p: [6, 11], c: ['ad1', 'dc'] }),
  T('Use it with an MCU-100S', 'mcu-200s control unit multi camera', ['Connect the panel to MCU and the camera adapter to AD-1, both with a Cat 5e cable.', 'The box gets its power from the panel.'], { p: [6, 12], c: ['mcu', 'ad1'], note: 'The cable to the MCU-100S can be at most 50 m.' }),
  T('Power more boxes from one supply', 'cascade daisy chain power doorlussen', ['Connect the power supply to DC IN of the first box.', 'Connect PWR CASCADE to DC IN of the next box with a DC cable.'], { p: 12, c: ['dc', 'casc'] }),
  T('Update the firmware', 'upgrade usb', ['Switch the box off and connect F/W UPGRADE to a computer.', 'Hold the SHUTTER knob and switch the box on. The display shows L-0.5.', 'Open the disk RMC-230_U1 and remove the .bin file.', 'Copy the new .bin file to it.', 'Restart the box.'], { p: 13, c: ['usb', 'shutter', 'seg'] }) ],
 menus: { title: 'Practise on the box', frame: 'menu.html', intro: 'Tap the parts as on the real box. It has no menu.', tabs: [ { n: 'Controls', p: 9, items: [I('Iris by hand', 'iris+,tbar+', 9, 'IRIS switch and T-bar.'), I('Iris speed', 'slow', 10, 'HIGH, MID or SLOW.'), I('Shutter speed', 'shutter+', 10, 'SHUTTER knob.'), I('Shutter mode', 'iris-', 10, 'SLS, ECS or SHU.'), I('Shutter off', 'shutter+,shutter', 10, 'Press the knob.')] } ] },
 modelNote: 'Built from the drawings on pages 9, 11 and 14 of the manual: 90 mm wide, 150 mm deep and 97.6 mm high. The colours come from a dealer photo.',
 unsure: ['How far the T-bar swings is estimated from the drawing and a photo.', 'The manual draws slots in the underside without naming them. They are left out.'],
 gaps: ['The manual gives no examples of the numbers on the display, so the copy shows dashes.', 'The panel also has the words SS, FIX and OFF beside the shutter lights. The manual does not explain them.', 'The manual does not say how to change between an angle and a speed (deg).', 'The colours of the lights in the copy are green, as the unlit lamps in the photo look green. The light of the speed buttons is a guess.', 'The manual says that SHTR and ON/OFF are both about the shutter. In the copy ON/OFF lights as soon as a shutter mode is on.', 'The text calls the adapter AD-1 in one place and AD-1S in another.'],
 build: RMC230
});
}
