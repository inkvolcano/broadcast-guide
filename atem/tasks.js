/* Jobs in plain words for the shared search ("Search by task" in CONVENTIONS.md).
   Every step is in the manual of the model, on the pages in p. c = controls to show. No page means no task. */
const ATEMTASKS=(()=>{
const t=(n,say,steps,c,p)=>({n,say,steps,c:c.split(' '),p:[].concat(p)});
/* ATEM Mini manual (m) and ATEM SDI manual (d) */
const mini=(s,e,b)=>{const P=(m,d)=>s?d:m,V=s?'SDI':'HDMI';return [
 t('Cut to another camera','switch camera, change source, hard cut',['Press CUT.','Press the button of the input you want. It goes on air at once.'],'cut src',P(12,10)),
 t('Make a smooth transition','mix, dissolve, crossfade, wipe',['Press MIX, or another effect button.','Press a duration.','Press AUTO.','Press the button of the input you want.'],'eff dur auto src',P([12,13],[10,11])),
 t('Raise or lower the sound of an input','volume, too loud, too quiet, audio level',['Press ▲ above that input for more sound, ▼ for less.','Press RESET to go back to the default level.'],'alev arst',P([14,15],[12,13])),
 t('Turn the sound of an input off','mute camera, no sound',['Press OFF above that input. You never hear it then, also not when its picture is on air.'],'aon',P(14,12)),
 t('Hear a camera only while it is on air','audio follows video, afv',['Press AFV above that input.'],'afv',P(15,12)),
 t('Show a second picture in a corner','picture in picture, pip, small window, reaction',['Connect the source for the small picture to '+V+' input 1.','Connect the main picture to another '+V+' input.','Press ON in the PICTURE IN PICTURE group.','Press a position button to move the small picture.'],'pip vin',P(16,14)),
 t('Fade everything to black','end the show, start the show, black screen',['Press FTB. The button flashes while the picture is black.','Press FTB again to fade back up.'],'ftb',P(17,15)),
 ...(b?[]:[t('Record the program','rec, save to disk, ssd',['Connect a formatted disk to the USB-C port.','Wait until the DISK light is green.','Press REC.','Press STOP to end the recording.'],'recb disk usb',P([30,31],22)),
  t('Start and stop the live stream','go live, broadcast online, youtube',['Choose the streaming service and enter the stream key in ATEM Software Control. The switcher remembers them.','Press ON AIR to go live.','Press OFF to stop.'],'onair',P(30,[21,22]))]),
 ...(b||s?[]:[t('Choose what the HDMI output shows','monitor, multiview, clean feed',['Press the source you want in the VIDEO OUT group.'],'vout',34)]),
 ...(e?[t('Raise or lower the gain of a camera','iso, brighter picture, less noise, exposure',['Press GAIN above that camera.','Press ▲ for more gain, ▼ for less.'],'camsel camadj',P(42,[80,81])),
  t('Open or close the iris of a camera','aperture, exposure, too bright, too dark',['Press ▲ to open the iris, ▼ to close it. Nothing else may be selected.','Press both arrows together for auto exposure.'],'camadj',P(42,80)),
  t('Run a macro','automation, one button',['Press the numbered macro button.',...(s?[]:['If it flashes, the macro waits for you. Press it again to continue.'])],'macro',P(43,34)),
  t('Choose the source of a key','keyer source, title, green screen',['Press K1 LUM in the lower SELECT BUS row.','Press the source you want in the upper row.'],'busd buss',P(41,33))]:[])]};
const g2=[
 t('Cut to another camera','switch camera, hard cut',['Press the number of the source. It goes on air at once.'],'src',19),
 t('Preview a camera before you cut to it','check next source, program preview',['Hold PVW, or press it twice to keep it on.','Press the number of the next source. It lights green.','Press CUT.'],'pvw src cut',[19,20]),
 t('Make a transition by hand','fader, t-bar, mix, dissolve',['Push the fader bar up or down, all the way.'],'fader',20),
 t('Make an automatic transition','mix, dissolve, auto',['Press AUTO. As delivered it is a mix of one second.'],'auto',20),
 t('See the audio meters on a screen','audio monitor, levels, sound',['Connect a display to HDMI output 2.','Press OUT 2 AUDIO.'],'oaud vot',21),
 t('Record the program','rec, save, cfexpress, ssd',['Connect a disk to USB-C or insert a CFexpress card.','Wait until the DISK light is green.','Press REC.','Press STOP to end the recording.'],'recb disk usb cfx',[30,31]),
 t('Fade everything to black','end the show, black screen',['Press FTB. The button flashes while the picture is black.','Press FTB again to fade back up.'],'ftb',17)];
/* menus with one knob and SET: Constellation, monitoring panels, Television Studio HD and Pro */
const cut=(c,p)=>t('Cut to another camera','switch camera, next source, hard cut',['Press the button of the next source. It lights green.','Press CUT.'],c,p);
const con=two=>[
 cut('src cut',16),
 t('Make a smooth transition','mix, dissolve, wipe, crossfade',['Press the button of the next source. It lights green.',...(two?['Press the button of the transition you want, such as WIPE.']:[]),'Press AUTO.'],two?'src ttype auto':'src auto',two?[16,17]:16),
 t('Choose another type of transition','mix, dip, wipe, dve, effect',['Press MENU.','Turn the knob to Transition and press SET.','Press SET on the transition line, turn the knob to the type you want and press SET.','Press MENU until you are back at the picture.'],'menu knob set',17),
 t('Change the sound level of one input','volume, too loud, too quiet, audio level',['Press the button of that input. The LCD shows its name.','Turn the knob.','Press SET to return to the master level.'],'src knob set',[15,16]),
 t('Change the master sound level','volume, program too loud',['Check that the LCD says Master. If not, press SET.','Turn the knob.'],'knob set',[15,16]),
 t('Put a logo on or off air','downstream key, bug, dsk, title',['Set up the logo in downstream key 1 first.','Press DSK 1 MIX to fade it on. Press it again to fade it off.'],'dskmix',[17,18]),
 t('Fade everything to black','end the show, black screen',['Press FTB. The button flashes while the picture is black.'],'ftb',18),
 t('Lock the front panel','prevent accidents, child lock, safety',['Hold LOCK for two seconds to lock.','Hold LOCK for one second to unlock.'],'lock',18),
 t('Put a source on air with one press','cut bus mode, direct switching',['Press MENU.','Turn the knob to Settings and press SET.','Turn to the mode line and press SET.','Turn to cut bus and press SET.','Press MENU to leave the menus.'],'menu knob set',14),
 t('Set the network address','ip address, ethernet, network',['Press MENU, turn the knob to Settings and press SET.','Turn to IP address in the network part and press SET.','Change each number with the knob and confirm it with SET.','Turn to the update icon and press SET to save.'],'menu knob set ctl',27)];
const ipmenu=[t('Change a setting in the LCD menu','menu, settings',['Press MENU.','Turn the knob to the menu you want and press SET.','Turn to the setting and press SET.','Turn to the value you want and press SET.','Press MENU until you are back at the picture.'],'menu knob set',13)];
const mon=[
 cut('src cut',58),
 t('Preview a source before it goes on air','program preview mode, switching mode',['Press MENU.','Turn the knob to Settings and press SET.','Turn to switching mode and press SET.','Turn to program/preview and press SET.','Press MENU to leave the menus.'],'menu knob set',57),
 t('Switch an output of the switcher','aux, output switching',['Press MENU.','Turn the knob to Settings and press SET.','Turn to switching mode and press SET.','Turn to an output below output switching and select it.','Press MENU to leave the menus.','Press the number of a source to cut it to that output.'],'menu knob set src',57),
 t('Make a smooth transition','mix, dissolve, wipe',['Press the button of the next source. It lights green.','Press the button of the transition you want, such as WIPE.','Press AUTO.'],'src ttype auto',58),
 ...ipmenu.map(x=>({...x,p:[56]}))];
/* Television Studio HD8 and 4K8 */
const hd8=[
 t('Cut to another camera','switch camera, hard cut',['Press the source in the program row. It goes on air at once.'],'pgm',12),
 t('Make a smooth transition','mix, dissolve, crossfade',['Press the next source in the preview row. It lights green.','Press MIX, or another transition button.','Press AUTO.'],'pvw ttype auto',14),
 t('Change the sound level of an input','volume, too loud, too quiet, audio',['Press LEVEL.','Turn the knob of that channel.'],'amode aknob',33),
 t('Raise or lower the audio gain','input gain, microphone too quiet, clipping',['Press LEVEL.','Press ALT. The knobs now set the gain.','Turn the knob of that channel.'],'amode alt aknob',33),
 t('Hear a camera only while it is on air','audio follows video, afv, mute',['Press LEVEL.','Press the button below the display of that channel until it shows audio follows video.'],'amode aon',33),
 t('Fade everything to black','end the show, black screen',['Press FTB. The button flashes red while the picture is black.','Press FTB again to fade back up.'],'ftb',29),
 t('Fade a logo on or off air','downstream key, bug, dsk, title',['Press DSK AUTO.'],'dauto',29),
 t('Record the program','rec, save to disk, ssd',['Press REC.','Press STOP to end the recording.'],'recb stop',37),
 t('Start the live stream','go live, broadcast online, youtube',['Choose the streaming service in ATEM Software Control first.','Press ON AIR.'],'onair',37),
 t('Format a disk','prepare ssd, usb, storage',['Press SETTINGS and go to the format page with the arrows.','Turn the media knob to the disk. For an external disk, choose the format with the format knob.','Press the format button above the LCD.','Hold it for 3 seconds until the tick appears. Everything on the disk is lost.'],'settings arrows sknob soft',[38,39]),
 t('Try a transition before it goes on air','rehearse, preview transition',['Press PREV TRANS.','Move the fader bar. Only the preview shows it.','Press PREV TRANS again to stop.'],'prev fader',27),
 t('Set the network address','ip address, dhcp, ethernet',['Press HOME.','Press the network button above the LCD and go to IP address with the right arrow.','Press the DHCP button above the LCD to turn DHCP off.','Turn the knobs below the LCD to set the address.','Press save changes.'],'home soft arrows sknob',15)];
/* Television Studio HD (front panel) and Television Studio Pro */
const oldhd=[
 cut('src cut',106),
 t('Make a smooth transition','mix, dissolve, wipe, crossfade',['Press the next source. It lights green.','Choose the type and rate in the Transition menu.','Press AUTO.'],'src menu knob set auto',108),
 t('Change the sound level of one input','volume, too loud, too quiet, audio level',['Press the button of that input.','Turn the knob.','Press SET to return to the master level.'],'src knob set',86),
 t('Hear a camera only while it is on air','audio follows video, afv, mute',['Press AFV above that input. Press ON instead to hear it all the time.'],'afv on',85),
 t('Fade a logo on or off air','downstream key, bug, dsk, title',['Set up the logo in downstream key 1 first.','Press DSK 1 MIX.'],'dsk',86),
 t('Fade everything to black','end the show, black screen',['Press FTB. The button flashes while the picture is black.'],'ftb',87),
 t('Choose what the aux output shows','auxiliary, second output, monitor',['Press AUX. The source buttons turn white.','Press the source for the aux output.','Press AUX again to go back to normal switching.'],'auxb src',87)];
const pro=[
 cut('pvw cut',[106,107]),
 t('Make a smooth transition','mix, dissolve, wipe, crossfade',['Press the next source in the preview row.','Press a transition button, such as MIX, or a wipe pattern.','Press AUTO, or move the slider.'],'pvw ttype wipe auto fader',[90,108]),
 t('Change how long a transition takes','duration, rate, speed, slower, faster',['Press MENU, turn the knob to Transition and press SET.','Turn to the rate and press SET.','Turn the knob and press SET to confirm.','Press MENU until you are back at the picture.'],'menu knob set',91),
 t('Hear a camera only while it is on air','audio follows video, afv, mute',['Press AFV above that input. Press ON instead to hear it all the time.'],'afv on',92),
 t('Change the gain of a camera','iso, brighter picture, light sensitivity, exposure, less gain',['Press the number of the camera.','Press dB GAIN. Each press goes to the next setting of the camera.'],'camn dbg',[93,94]),
 t('Open or close the iris of a camera','aperture, exposure, too bright, too dark',['Press the number of the camera.','Turn the IRIS knob. AUTO IRIS sets the exposure by itself with a compatible lens.'],'camn iris airis',[94,95]),
 t('Change the color of a camera','tint, color balance, grading, lift gamma gain',['Press the number of the camera.','Press PRIM COLOR.','Press LIFT, GAMMA or GAIN.','Roll the trackball towards the color you want.'],'camn prim tone ball',96),
 t('Talk to the camera operators','talkback, intercom',['Hold SHIFT and press the number of a camera to talk to one operator.','Press all four DIRECT TALK buttons to talk to everyone. Press them again to stop.'],'shift camn talk',100),
 t('Show a second picture in a corner','picture in picture, pip, dve',['Press one of the four DVE PIP buttons. Preview shows the small picture.','Press KEY 1 FILL and then the source for the small picture.','Press CUT or AUTO.'],'pip sel ksrc cut auto',102),
 t('Choose what the aux output shows','auxiliary, second output, monitor',['Press AUX. The source buttons turn white.','Press the source for the aux output.','Press AUX again to go back to normal switching.'],'auxb pvw',103),
 t('Steer a remote camera head','ptz, pan, tilt, zoom, visca',['Press PTZ.','Press the number of the camera head.','Roll the trackball to pan and tilt. Turn ZOOM right to zoom in.'],'ptz camn ball zoom',99)];
const prod=one=>[t('Choose what an aux output shows','auxiliary, route, output, monitor',[...(one?[]:['Press the AUX button of that output.']),'Press the source you want. The LCD shows the picture.'],one?'num lcd':'aux num lcd',[9,165])];
/* control panels */
const adv=[
 t('Cut to another camera','switch camera, hard cut',['Press the next source in the preview row.','Press CUT.'],'pvw cut',36),
 t('Make a smooth transition','mix, dissolve, crossfade',['Press the next source in the preview row.','Press MIX, or another transition button.','Press AUTO.'],'pvw ttype auto',[36,37]),
 t('Make a wipe with a colored edge','wipe border, pattern',['Press the next source in the preview row.','Press WIPE.','Turn the pattern knob to the shape you want.','Set the border, rate and direction with the knobs below the LCD.','Choose the source of the border in the source select row.','Press AUTO or move the fader bar.'],'pvw ttype sknob src auto fader',39),
 t('Make a transition by hand','fader, t-bar, manual',['Press the next source in the preview row.','Press a transition button.','Move the fader bar from one end to the other.'],'pvw ttype fader',45),
 t('Try a transition before it goes on air','rehearse, preview transition',['Press PREV TRANS.','Move the fader bar. Only the preview shows it.','Press PREV TRANS again to stop.'],'prev fader',28),
 t('Fade everything to black','end the show, black screen',['Press FTB. The button flashes red while the picture is black.','Press FTB again to fade back up.'],'ftb',29),
 t('Save my panel settings','user profile, presets, preferences',['Press the profiles button above the LCD.','Press the right arrow to go to the profile page.','Turn the knob to an empty profile.','Press the save button above the LCD.'],'soft arrows sknob',46),
 t('Play an animated transition','stinger, clip, logo transition',['Press STING.','Turn the source knob below the LCD to a media player.','Press MEDIA PLAYERS and choose the clip or still with the media knob.','Press AUTO.'],'ttype sknob mp auto',41)];
const micro=[
 t('Cut to another camera','switch camera, hard cut',['Press the source in the program row. It goes on air at once.','Or press it in the preview row and then CUT.'],'pgm pvw cut',[15,16]),
 t('Run a macro','automation, one button',['Hold MACRO and press the macro in the program row. It lights green.','Let go of MACRO.','If MACRO blinks yellow, press it to continue. Press the green MACRO button to stop early.'],'macro pgm',[18,19]),
 t('Fade a logo on or off air','downstream key, bug, dsk, title',['Press DSK AUTO.'],'dauto',17),
 t('Connect the panel by Bluetooth','wireless, pair, laptop',['Switch the battery on at the rear.','Press the Bluetooth button. A blue light flashes.','Choose the panel in the Bluetooth settings of the computer.'],'bat bt',7)];
const cam=c=>{const q=(m,d)=>c?d:m;return [
 t('Raise or lower the gain of a camera','iso, master gain, brighter picture, less noise',['Press ▲ beside the gain display for more gain, ▼ for less.'],'gain',q(70,89)),
 t('Open or close the iris','aperture, exposure, too bright, too dark',['Lean the joystick forwards or backwards.','Read the f-stop on the iris display.','Press AUTO IRIS for a quick automatic exposure with a compatible lens.'],'iris idisp airis',q([73,75],[91,92,94])),
 t('Set the white balance automatically','awb, color temperature, too blue, too orange',['Hold W/B until the shutter display shows auto.'],'wb shut',q(71,90)),
 t('Make the picture warmer or cooler','white balance, kelvin, color temperature',['Hold W/B and press the shutter arrows. The display shows the value in kelvin.'],'wb shut',q(71,90)),
 t('Change the shutter speed','motion blur, flicker, sharper movement',['Press ▲ beside the shutter display for a faster shutter, ▼ for a slower one.'],'shut',q(71,[90,91])),
 t('Show color bars','test signal, bars',['Hold BARS for three seconds.','Press it again to turn the bars off.'],'bars',q(71,90)),
 t('Save a camera look and call it back','scene file, preset, store settings',['Press STORE. It lights red.','Press one of the five scene buttons.','Press that scene button later to call the look back.'],'store scene',q(69,88)),
 t('Warn a camera operator','call, tally, attention',['Hold CALL. The tally light of the camera flashes.'],'call',q(75,94)),
 t('Lock the controls of a camera','prevent accidents, panel lock',['Press PANEL ACTIVE to lock everything. Press it again to unlock.','Press IRIS/MB ACTIVE to lock only the iris and master black.'],'pact imb',q(75,[93,94])),
 t('Check a camera before it goes on air','preview, monitor',['Press PREVIEW or press the joystick down. The camera goes to the output for camera control.'],'cprev iris',q([72,73],[86,92]))]};
const by={'mini':()=>mini(0,0,1),'mini-pro':()=>mini(0),'mini-pro-iso':()=>mini(0),'mini-extreme':()=>mini(0,1),'mini-extreme-iso':()=>mini(0,1),'mini-extreme-iso-g2':()=>g2,'sdi':()=>mini(1,0,1),'sdi-pro-iso':()=>mini(1),'sdi-extreme-iso':()=>mini(1,1),'con-ip':()=>ipmenu,'con-ip-plus':()=>ipmenu,'tvs-hd':()=>oldhd,'ps-4k':()=>prod(1),'ps-1me-4k':()=>prod(),'ps-2me-4k':()=>prod(),'bs-4me-4k':()=>prod(),'panel-micro':()=>micro,'panel-micro-camera':()=>cam(0),'panel-camera-control':()=>cam(1)};
return id=>(by[id]||(/^con-1/.test(id)?()=>con(0):/^con/.test(id)?()=>con(1):/^mon/.test(id)?()=>mon:/^tvs-pro/.test(id)?()=>pro:/^tvs/.test(id)?()=>hd8:()=>adv))()})();
