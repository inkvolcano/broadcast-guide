/* ARRI OCU-1 screens, from the user manual of 17 December 2018 (SUP 2.0). p = page. at = where the setting sits. s = how menu.html opens it. */
const OCUMENU=(()=>{
const MO='Motor screen, hold 1 second',BT='Button screen, hold a field for 1 second',SY='SYSTEM screen, hold 1 second',i=(go,n,at,p,what,s,o={})=>({go,n,at,p,what,s,...o});
const tabs=[
{n:'Motor screen',p:26,items:[
 i('motor','Motor screen','First screen after power on',[23,26],'Shows what the wheel controls: the lens axis, the value of the lens and the speed. OVR in place of the speed means that you took control from a WCU-4.','motor',{k:'home start screen focus iris zoom'}),
 i('gauge','Ring around the display','On all three main screens',[23,24],'The white line is where the motor is. The bright part is the range between your limits. The color shows the camera status.','motor',{opts:'blue: no camera. Grey: not ready, insert a card. Green: standby. Orange: pre-recording. Red: recording',k:'gauge colors indicator tally camera status'}),
 i('cal','Calibrate!','Motor screen',26,'Appears when there is a new motor or another motor axis. Swipe up to calibrate the motor. If you can skip it, swipe down.','cal',{k:'motor calibration swipe up'}),
 i('speed','Speed',MO,[26,27],'How far the lens turns for one turn of the wheel.','m:0',{opts:'1:4, 1:2, 1:1, 2:1, 4:1',k:'ratio faster slower'}),
 i('dir','Direction',MO,27,'Turns the working direction of the wheel around.','m:1',{k:'reverse wrong way'}),
 i('side','Motor Side',MO,27,'Meant for motors on rods below the lens. Choose the opposite side when the rods are above the lens.','m:2',{k:'rods above lens'}),
 i('torque','Motor Torque',MO,27,'The force of the motor. A stiff lens needs a higher level.','m:3',{opts:'1 (lowest) to 4 (highest)',warn:'The level must match the lens, or the lens can be damaged.',k:'force strength'}),
 i('axis','Axis',MO,27,'The main lens axis that the wheel controls.','m:4',{opts:'Focus, iris, zoom',warn:'The F/I button function only works when this is focus or iris.',k:'focus iris zoom'})]},
{n:'Button screen',p:28,items:[
 i('btn','Button screen','Swipe left from the motor screen',[25,28],'Shows what the three buttons on top do, in the same order. Tap it when a camera user button is on it, to see what that button does.','btn',{k:'user buttons assign'}),
 i('fiz','FIZ',BT,29,'Moves the wheel between focus, iris and zoom.','b:FIZ',{k:'switch axis'}),
 i('ovr','OVR',BT,[29,31,32],'Takes focus, iris or zoom from the WCU-4 hand unit, and gives it back. While you have control the buttons light up blue and the display shows OVR.','b:OVR',{k:'override take over wcu-4 no control'}),
 i('recb','REC',BT,29,'Starts and stops recording on the camera.','b:REC',{k:'record'}),
 i('lim','LIM',BT,29,'Limits the motor. Turn to the first place and press, turn to the second place and press again. Press once more to remove the limits.','b:LIM',{warn:'When you set a limit, the motor jumps to the new position. When you remove it, the motor runs to the next end (release notes SUP 2.0). Limits do not work with the ALEXA SXT.',k:'limits range stop'}),
 i('maxs','MAX SPD',BT,29,'Hold the button to run the lens motor at its highest speed, 4:1.','b:MAX SPD',{k:'fast'}),
 i('spd','SPD+ and SPD-',BT,29,'One step faster or slower.','b:SPD+',{k:'speed up down'}),
 i('fi','F/I',BT,29,'Switches between focus and iris.','b:F/I',{k:'toggle focus iris'}),
 i('setto','SET TO F, SET TO I, SET TO Z',BT,[29,30],'Sends the wheel straight to focus, iris or zoom.','b:SET TO F',{k:'focus iris zoom'}),
 i('ub','UB1 to UB12',BT,[28,30],'Works like a user button of the camera. You choose in the camera what that button does. One OCU-1 can hold three of them.','b:UB1',{k:'camera user button'}),
 i('clck','CTRL LCK',BT,30,'Locks the wheel. A red lock shows on the display, and turning the wheel shows Control is Locked. A factory reset also unlocks it.','b:CTRL LCK',{k:'lock wheel'}),
 i('tlck','TCH LCK',BT,30,'Locks the touch screen. The display then shows Touch Lock.','b:TCH LCK',{k:'lock touch screen'}),
 i('trk','FOC TRK',BT,30,'Focus tracking. When you let go of the button, the motor stays at the last tracked distance.','b:FOC TRK',{k:'follow focus distance'}),
 i('offb','OFF',BT,30,'The button does nothing.','b:OFF',{k:'none'})]},
{n:'System screen',p:33,items:[
 i('lang','Language',SY,33,'Language of the display.','y:0',{opts:'English, Spanish, Chinese, German',k:'taal'}),
 i('flip','Flip Display',SY,33,'Turns the picture upside down, for a unit that is mounted upside down.','y:1',{k:'rotate upside down'}),
 i('disp','Display ☀',SY,33,'Brightness of the display.','y:2',{opts:'1 (lowest) to 5 (brightest)',k:'brightness backlight dim'}),
 i('bbr','Button ☀',SY,33,'Brightness of the light in the buttons.','y:3',{opts:'1 (lowest) to 5 (brightest)',k:'brightness led'}),
 i('ovrm','OVR Mode',SY,33,'When you may take control from the WCU-4: always, or only while the camera is in standby.','y:4',{opts:'ALWAYS, STBY ONLY',k:'override recording'}),
 i('reci','REC Indicator',SY,33,'Turns the ring that shows the recording status of the camera on or off.','y:5',{k:'gauge tally'}),
 i('mctl','Menu Control',SY,[21,33],'Use the menus with the touch screen only, or with the buttons too.','y:6',{opts:'TOUCH ONLY, MULTI',k:'buttons navigate'}),
 i('tout','Disp. Timeout',SY,34,'After how long the display goes dark.','y:7',{opts:'NEVER (always on), 3 SEC, 10 SEC, 30 SEC',k:'sleep screen off'}),
 i('stat','Status',SY,34,'Shows the serial number and the software version.','y:8',{k:'version sup serial'}),
 i('pre','Presets',SY,34,'Save and load up to five sets of settings. For a factory reset choose Load and then Reset.','y:9',{k:'factory reset save load'})]}
];
return {title:'Touch screens',frame:'menu.html',intro:'A working copy of the OCU-1 touch display, drawn after the pictures in the manual. Swipe, tap and hold on the display, or use the keys next to it. Changes stay in this copy.',tabs}})();
