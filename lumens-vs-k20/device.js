/* Lumens VS-K20. Facts: the maker's user manual, file of December 2018. p = printed page, PDF page = p + 1. */
{
const T = (n, say, steps, o) => ({ n, say, steps, ...o }), join = (n, ...a) => ({ n, p: K20.find(m => m[0] == a[0])[1], items: a.flatMap(h => { const m = K20.find(q => q[0] == h); return m[2].map(r => ({ n: r[0], go: `m:${h}:${r[0]}`, p: h == 'JOYSTICK CALIB' ? [11, 15] : m[1] == 10 || m[1] == 11 ? m[1] : [h == 'SPEED SETTING' || h == 'DEFAULT SETUP' ? 11 : 10, m[1]], what: r[4] + (/^(opt|pin)$/.test(r[1]) ? ` Factory setting: ${r[3]}.` : ''), ...(Array.isArray(r[2]) ? { opts: r[2].join(', ') } : r[1] == 'num' ? { opts: '1 to 255' } : {}) })); }) });
const C = (id, n, label, g, what, p, k, tr, x) => ({ id, n, label, g, what, p, k, ...(tr ? { try: tr } : {}), ...x });
Guide({
 title: 'Lumens VS-K20', maker: 'Lumens', example: 'preset, focus, pin code, baud rate',
 intro: 'A small control panel with a joystick for remote cameras. It moves the camera, zooms, focuses and saves positions over RS-232 or RS-422. Turn the 3D model, tap a part to read what it does, or practise on the working copy below.',
 manual: { url: K20_URL, name: 'Lumens VS-K20 User Manual, English (PDF)', date: 'December 2018 (date of the file)', offset: 1, note: 'Page numbers are the ones printed in the manual. The link opens the PDF one page further, on the same page.' },
 sources: [{ n: 'Lumens, product page of the VS-K20 (photos)', url: 'https://www.mylumens.com/en/Products_detail/5/VS-K20' }],
 dist: 16, center: [0, 0, 0], floor: -.82,
 views: { main: { n: 'Panel', az: 0, el: 48, d: 16, t: [0, 1, 0] }, angled: { n: 'Angled', az: 32, el: 28, d: 16, t: [0, 1.2, 0] }, top: { n: 'Top', az: 0, el: 89, d: 15 }, keys: { n: 'Buttons', az: 0, el: 62, d: 9, t: [-2.4, .8, 0] }, joy: { n: 'Joystick', az: 24, el: 26, d: 10, t: [2.9, 2.2, 0] }, side: { n: 'Side', az: 90, el: 4, d: 14, t: [0, 1.6, 0] }, rear: { n: 'Rear', az: 190, el: 14, d: 15, t: [0, 1.2, 0] } },
 groups: [{ id: 'move', n: 'Move, zoom and focus', zoom: 9 }, { id: 'pick', n: 'Cameras and positions', zoom: 8 }, { id: 'image', n: 'Picture', zoom: 7 }, { id: 'set', n: 'Screen and settings', zoom: 7 }, { id: 'case', n: 'Case and cable', zoom: 9 }],
 start: { n: 'Pick a part', what: 'Drag to turn the panel. Tap a part to read what it does. The practice panel below also works the screen and the joystick of this model.' },
 controls: [
  C('joystick', 'Joystick', 'No label', 'move', 'Moves the camera, and zooms or focuses when you turn it. In a menu it moves through the options.', [7, 15], 'ptz pan tilt zoom focus twist draaien bewegen', [['Push left', 'left'], ['Push up', 'up'], ['Turn clockwise', 'cw']], { pos: [['Left, right', 'Pan. In a menu: go back, or open and confirm'], ['Up, down', 'Tilt. In a menu: the option above or below'], ['Turn clockwise', 'Zoom in'], ['Turn counterclockwise', 'Zoom out']] }),
  C('zfkey', 'Zoom and focus button', 'No label', 'move', 'The button on top of the joystick. It chooses if turning the joystick zooms or focuses.', 7, 'zoom focus switch scherpstellen', [['Press', 'zf']], { use: 'Press it: the cross light near the joystick goes out and turning zooms. Press again: the light comes on and turning focuses.' }),
  C('camera', 'CAMERA', 'CAMERA', 'pick', 'Goes to another camera. Type the number first.', 6, 'switch select camera kiezen', [['Go to camera 2', 'cam']], { go: 'k:2,cam' }),
  C('call', 'CALL', 'CALL', 'pick', 'Sends the camera to a saved position. Type the number first.', 6, 'preset recall position terughalen', [['Press', 'call']], { go: 'k:1,set,1,call' }),
  C('set', 'SET', 'SET', 'pick', 'Saves or clears a position. Type the number first.', 6, 'preset save store clear delete opslaan wissen', [['Press', 'set']], { go: 'k:1,set', pos: [['Press short', 'Saves the position'], ['Hold', 'Clears the position']] }),
  C('keypad', 'Number buttons', '0 to 9', 'pick', 'For the numbers of cameras and positions, the codes and the time.', 6, 'digits numbers cijfers', [['Press 1', '1']]),
  C('power', 'POWER', 'POWER', 'image', 'Switches the camera on or off. It does not switch the panel.', 6, 'on off camera aan uit', [['Press', 'power']]),
  C('mirror', 'MIRROR', 'MIRROR', 'image', 'Turns the picture of the camera. Each press goes to the next choice: Normal, Mirror, Flip, Mirror+Flip.', 6, 'upside down flip mirror spiegelen omgekeerd', [['Press', 'mirror']]),
  C('blc', 'BACK LIGHT', 'BACK LIGHT', 'image', 'Switches the back light compensation of the camera on or off. It has nothing to do with the light behind the buttons.', 6, 'blc too dark window tegenlicht', [['Press', 'blc']]),
  C('freeze', 'FREEZE', 'FREEZE', 'image', 'Freezes the picture of the camera.', 6, 'still stop picture stilzetten', [['Press', 'freeze']]),
  C('brt-', 'BRT-', 'BRT-', 'image', 'Makes the picture darker.', 6, 'brightness darker donkerder', [['Press', 'brt-']]),
  C('brt+', 'BRT+', 'BRT+', 'image', 'Makes the picture lighter.', 7, 'brightness lighter lichter', [['Press', 'brt+']]),
  C('menu', 'MENU', 'MENU', 'image', 'Opens the menu of the camera, which shows on the picture. Move through it with the joystick.', 7, 'camera menu osd', [['Press', 'menu']]),
  C('screen', 'Screen', 'No label', 'set', 'A small OLED screen under the black panel. It shows the number of the camera, the settings, or the time when you do not use the panel for a while.', [5, 12, 13], 'display oled scherm', null, { go: 'k:off' }),
  C('setup', 'SETUP', 'SETUP', 'set', 'Opens the setting menu of the panel. It asks for the admin code first; the factory code is 111111.', [6, 12], 'settings menu instellingen', [['Press', 'setup']], { go: 'k:setup,1,1,1,1,1,1,ent' }),
  C('enter', 'ENTER', 'ENTER', 'set', 'Confirms a choice. The manual calls it ENT.', 6, 'confirm ok bevestigen ent', [['Press', 'ent']]),
  C('esc', 'ESC', 'ESC', 'set', 'Leaves a menu, or deletes a digit.', 6, 'exit back delete terug wissen', [['Press', 'esc']]),
  C('lock', 'LOCK', 'LOCK', 'set', 'Locks the panel. Type the user code to open it again.', 6, 'lock unlock vergrendelen', [['Press', 'lock']], { go: 'k:lock' }),
  C('speaker', 'Loudspeaker', 'No label', 'set', 'A group of small holes. The manual draws it but does not name it. The menu has a volume for the panel.', [6, 13], 'sound beep geluid volume', null, { go: 'm:VOLUME SETTING:VOLUME SETTING' }),
  C('spot', 'Round spot', 'No label', 'case', 'A dark round spot in the panel. The photos show it. The manual does not draw or explain it.', 6, 'sensor'),
  C('body', 'Case', 'No label', 'case', 'The case of the panel.', 5, 'size weight maat gewicht', null, { spec: [['Size', '200 wide, 120 deep, 103 mm high with the joystick'], ['Weight', '0.5 kg'], ['Power', '12 V DC, less than 2 W'], ['Works at', '0 to 40 °C']] }),
  C('cable', 'Cable', 'No label', 'case', 'One cable leaves the rear and splits into three: RS-422, RS-232 and 12 V power. The panel has no other connection.', [8, 9], 'rs232 rs422 power pinout visca kabel aansluiten', null, { spec: [['RS-232 pin 3, 4, 5', 'TXD, GND, RXD'], ['RS-232, other pins', 'Not used'], ['RS-422 pin 1', 'GND'], ['RS-422 pin 2, 3', 'RXD IN-, RXD IN+'], ['RS-422 pin 4, 5', 'TXD IN-, TXD IN+']] })
 ],
 tasks: [
  T('Switch the panel on', 'start user pin code 111111 first time opstarten', ['Connect the 12 V power supply to the power plug of the cable.', 'The screen asks for USER PIN. Type 111111 and press [ENTER].'], { p: [8, 12], go: 'k:off,1,1,1,1,1,1,ent', part: 'screen' }),
  T('Connect a camera', 'rs232 rs422 wire connect visca aansluiten', ['Put the RS-232 plug in RS-232 IN of the camera, or wire the RS-422 end to the RS-422 port.', 'Set the protocol, the baud rate and the address in CAMERA SETTING.'], { p: [8, 9, 12], go: 'm:CAMERA SETTING:PROTOCOL', part: 'cable' }),
  T('Add a camera to the panel', 'new camera setup id protocol address baud toevoegen', ['Press [SETUP], type the admin code 111111 and press [ENTER].', 'Open CAMERA SETTING and type the number of the camera.', 'Choose the protocol V or PD, the baud rate, and type the address. Press [ENTER] after each one.'], { p: [12, 13], go: 'm:CAMERA SETTING:CAMERA ID', part: 'setup' }),
  T('Control another camera', 'switch camera select next kiezen wisselen', ['Type the number of the camera.', 'Press [CAMERA].'], { p: 6, go: 'k:2,cam', part: 'camera' }),
  T('Move the camera', 'pan tilt turn joystick bewegen', ['Push the joystick left, right, up or down.'], { p: 7, go: 'k:left', part: 'joystick' }),
  T('Zoom in or out', 'zoom tele wide inzoomen uitzoomen', ['Turn the joystick clockwise to zoom in, and the other way to zoom out.', 'Does it focus? Press the button on top of the joystick.'], { p: 7, go: 'k:cw', part: 'joystick' }),
  T('Focus by hand', 'focus near far sharp blurry scherpstellen onscherp', ['Press the button on top of the joystick, until the cross light near the joystick is on.', 'Turn the joystick.'], { p: 7, go: 'k:zf,cw', part: 'zfkey' }),
  T('Save a position', 'preset store save shot positie opslaan', ['Aim the camera.', 'Type a number and press [SET] briefly.'], { p: 6, go: 'k:1,set', part: 'set' }),
  T('Go to a saved position', 'preset call recall terughalen', ['Type the number.', 'Press [CALL].'], { p: 6, go: 'k:1,set,1,call', part: 'call' }),
  T('Clear a saved position', 'preset delete clear wissen', ['Type the number.', 'Hold [SET].'], { p: 6, go: 'k:1,set,1,set!', part: 'set' }),
  T('Make the picture lighter or darker', 'brightness too dark too bright exposure helderheid', ['Press [BRT+] or [BRT-].', 'With a bright window behind the subject, press [BACK LIGHT].'], { p: [6, 7], go: 'k:brt+', part: 'brt+' }),
  T('Turn the picture upside down', 'flip mirror ceiling upside down spiegelen plafond', ['Press [MIRROR] until the picture is right.'], { p: 6, go: 'k:mirror,mirror', part: 'mirror' }),
  T('Open the menu of the camera', 'camera osd menu settings cameramenu', ['Press [MENU].', 'Push the joystick up or down to choose, right to open, left to go back.'], { p: 7, go: 'k:menu,down,right', part: 'menu' }),
  T('Make the joystick faster or slower', 'speed joystick slow fast snelheid', ['Press [SETUP], type the admin code and press [ENTER].', 'Open SPEED SETTING and choose HIGH, MIDDLE or LOW.'], { p: 15, go: 'm:SPEED SETTING:SPEED SETTING', part: 'joystick' }),
  T('The camera moves by itself', 'joystick drift calibrate calibration drijft kalibreren', ['Press [SETUP], type the admin code and press [ENTER].', 'Open JOYSTICK CALIB. Push the joystick fully the way the screen says, hold it and press [ENTER].', 'At the end, choose SAVE and press [ENTER].'], { p: 15, go: 'm:JOYSTICK CALIB:PAN LEFT', part: 'joystick', note: 'The manual says that the joystick may need this after long use. It does not name this fault.' }),
  T('The camera does not react', 'no control not working wrong baud address protocol reageert niet', ['Check that the baud rate is the same on the camera and the panel.', 'Check that ADDRESS is the same as the ID of the camera.', 'With VISCA, use a camera ID from 1 to 7.'], { p: 10, go: 'm:CAMERA SETTING:BAUD RATE', part: 'cable' }),
  T('Lock the panel', 'lock unlock prevent touching vergrendelen', ['Press [LOCK].', 'To open it again, type the user code and press [ENTER].'], { p: 6, go: 'k:lock', part: 'lock' }),
  T('Change or remove the pin code', 'pin password code change disable remove wachtwoord wijzigen', ['Press [SETUP], type the admin code and press [ENTER].', 'Open PIN SETTING and choose USER or ADMIN.', 'Type the old code, the new code, and the new code again. Leave the new code empty twice to switch the protection off.'], { p: [14, 15], go: 'm:PIN SETTING:PIN SETTING' }),
  T('Set the clock', 'time clock display tijd klok instellen', ['Press [SETUP], type the admin code and press [ENTER].', 'Open TIME SETTING. Type the hours, minutes and seconds.', 'Press [ENTER] to save.'], { p: 13, go: 'm:TIME SETTING:SET TIME', part: 'screen' }),
  T('Set the light behind the buttons', 'backlight keys dark light toetsverlichting', ['Press [SETUP], type the admin code and press [ENTER].', 'Open KEYBOARD LIGHT and choose AUTO, ON or OFF.'], { p: [10, 13], go: 'm:KEYBOARD LIGHT:KEYBOARD LIGHT' }),
  T('Set the sound of the panel', 'beep volume sound mute geluid piep', ['Press [SETUP], type the admin code and press [ENTER].', 'Open VOLUME SETTING and choose OFF or 1 to 6.'], { p: 13, go: 'm:VOLUME SETTING:VOLUME SETTING', part: 'speaker' }),
  T('Let the screen go to sleep', 'sleep screen off timeout slaapstand', ['Press [SETUP], type the admin code and press [ENTER].', 'Open SLEEP SETTING and choose a time from 30S to 60M.'], { p: [10, 14], go: 'm:SLEEP SETTING:SLEEP SETTING', part: 'screen' }),
  T('Reset the panel', 'factory default restore fabrieksinstellingen', ['Press [SETUP], type the admin code and press [ENTER].', 'Open DEFAULT SETUP, choose YES and press [ENTER].'], { p: 16, go: 'm:DEFAULT SETUP:DEFAULT SETUP' })
 ],
 menus: { title: 'Practice panel', intro: 'A working copy of the panel with its setting menu. A photo shows the screen only with “USER PIN :”. The other texts use the words of the manual, but how they look on the screen is our own arrangement.', frame: 'menu.html', tabs: [
  join('Camera', 'CAMERA SETTING'), join('Time and sleep', 'TIME SETTING', 'TIME DISPLAY', 'SLEEP SETTING'), join('Light and sound', 'KEYBOARD LIGHT', 'VOLUME SETTING'), join('Joystick', 'SPEED SETTING', 'JOYSTICK CALIB'), join('Codes and reset', 'PIN SETTING', 'DEFAULT SETUP', 'INFORMATION') ] },
 modelNote: 'Built from the manual: the drawing on page 6, scaled to the size on page 5. The colours, the heights of the case and the shape of the joystick follow the photos on the maker’s product page.',
 unsure: ['The heights of the case and the joystick are measured in a photo. Only the total height of 103 mm is in the manual.', 'No source shows the rear or the underside. The place of the cable comes from the drawing on page 8. The underside is plain gray.', 'The place of the round spot and the size of the screen are measured in photos.'],
 gaps: [
  'The manual tells of a cross light near the joystick, but the drawing and the photos do not show where it is.',
  'The manual does not picture the setting menu, only lists it. The first screen after INFORMATION is not described.',
  'The manual does not say how many positions you can save, how long you must hold SET, and if you must press ENTER after a code. In the copy you do.',
  'The factory choice in JOYSTICK CALIB is CANCEL in the table on page 11, but the text on page 15 shows the mark on SAVE. For DEFAULT SETUP it is NO on page 11 and YES on page 16. The copy follows the text.',
  'The table calls the menu KEYBOARD LIGHT; the text on page 13 says BACKLIGHT MODE.',
  'The table gives the user code and the admin code as choices of PIN SETTING, but the text on page 14 speaks of choosing the PIN digits.',
  'The maker’s name is left out of the model.'
 ],
 build: k => LumensK20(k)
});
}
