/* ARRI SXU-1 screens, from the instruction manual of 5 February 2014. p = page. at = where the setting sits. s = screen to open in menu.html. */
const SXUMENU=(()=>{
const M='MENU',i=(go,n,at,p,what,s,o={})=>({go,n,at,p,what,s,...o});
const tabs=[
{n:'Home',p:10,items:[
 i('cal','CAL','HOME',[16,21],'Hold for at least three seconds. The display counts down, then the lens motor turns the ring from one end to the other. CALIBRATING blinks until it is done. Let go during the countdown to stop.','home',{warn:'Each change of lens needs a new calibration. Check torque and motor direction too.',k:'calibrate motor lens change'}),
 i('conn','Connection','HOME',17,'Top left on the display. Tells you if there is a link to the camera.','home',{opts:'init blinking: starting. rdy: ready, no link yet. Bars: white radio link. Empty: radio is off, a cable is used, or the channel is taken',k:'signal bars rdy init no connection radio strength'}),
 i('chn','Channel, lens axis and battery','HOME',10,'The number is the radio channel, the word is the axis you control, the symbol on the right is the battery.','home',{k:'low battery icons'}),
 i('limit','LIMIT','HOME',[25,26],'Keeps the lens motor between two places, for finer control. Turn to the first place and press LIMIT: it blinks. Turn to the second place and press it again: an icon shows that the limits are set. Press once more to remove them.','home',{warn:'You can also hold LIMIT from the first place to the second.',k:'motor range stop end stop'}),
 i('klim','K-LIM','HOME',[26,27],'Limits the turn of the knob, so the lens reacts faster. You set it the same way as LIMIT. Both limits can be used together.','home',{k:'knob range faster'})]},
{n:'MENU',p:18,items:[
 i('radio','Radio Channel',M,[18,19,37],'Pick a channel with UP and DOWN and confirm with SET. Go UP past the first channel to OFF to switch the radio off. There, ON and SET switch it on again.','radio',{opts:'0 (2.410 GHz), 1 (2.415), 2 (2.430), 3 (2.435), 4 (2.450), 5 (2.455), 6 (2.470), 7 (2.475), OFF',warn:'Do not use a frequency that disturbs other radio gear. ARRI advises to choose the channel on the camera receiver first.',k:'wireless frequency white radio off on'}),
 i('axis','Lens Axis',M,20,'What the knob controls. All other axes are then off. Use off to freeze the lens so nothing moves by accident.','axis',{opts:'Focus, Iris, Zoom, off (n/a = not available)',k:'focus iris zoom freeze lock'}),
 i('torque','Motor Torque',M,22,'The force of each motor. Choose a motor with UP and DOWN and press CHANGE. n/a means that no motor is connected.','torque',{opts:'1, 2, 3, 4 (4 is the highest)',warn:'Too much torque can damage the lens. Small lens, small torque. Go up in small steps.',k:'force strength stiff lens'}),
 i('dir','Motor Direction',M,23,'Which way each motor turns. Choose a motor with UP and DOWN and press CHANGE.','dir',{opts:'Left, Right',k:'reverse wrong way side'}),
 i('light','Backlight',M,[24,25],'MODE switches between AUTO, which follows the light sensor, and FIX. UP and DOWN set how bright. Confirm with HOME.','light',{opts:'AUTO or FIX. 0 is off, 7 is on ARRI’s pictures',k:'brightness dim night display'}),
 i('fw','Firmware',M,[31,32,33],'Shows the firmware that is in the unit. Press both UPDATE keys at the same time to load a new one from the memory card.','fw',{warn:'Do not switch off or take out battery or card while the light flashes red and green.',k:'software update sd card sup'}),
 i('info','System Info',M,[33,34],'Shows version, date and MAC address of the unit.','info',{k:'version serial'})]},
{n:'On and off',p:17,items:[
 i('on','Switch on','Power button',[17,18],'Press the power button. init blinks, then CALIBRATING blinks while each connected lens motor turns its ring from end to end.','on',{warn:'Motors move when you switch on. Keep hair, fingers and cables away from them.',k:'start power boot'}),
 i('offp','Switch off','Power button',28,'Hold the power button for at least three seconds, until the countdown is over. Let go earlier and the unit stays on.','offp',{k:'power down shut'})]}
];
return {title:'Screens and menus',frame:'menu.html',intro:'A working copy of the SXU-1 display, drawn after the pictures in the manual. Press the four keys and turn the knob. Changes stay in this copy.',tabs}})();
