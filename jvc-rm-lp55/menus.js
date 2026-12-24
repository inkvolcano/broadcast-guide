/* The setup menu, mode keys and start-up settings of the RM-LP55, pages 7 to 20 of JVC's instructions (LST0301-001A). */
const LPDEF={cam:0,con:1,conL:0,sc:0,sf:0,hp:0,gam:1,det:0,title:0,ts:0,tp:1,rt:0,rtv:2,hi:0,wb:2,pnt:0,gm:0,gv:1,sm:0,st:0,vs:0,sl:1};
const CAMM=['CAM','BARS','NEGA'],SCC=['0°','90°','180°','270°'],DET=['NORMAL','PEAK','AVG'],TSM=['EDIT','POSITION','CLEAR'],WBM=['PRESET','MANUAL','AUTO1','AUTO2','FAW'],GMM=['dB mode','ALC+EEI','ALC'],GVV=['-3dB','0dB','+3dB','+6dB','+9dB','+12dB','+15dB','+18dB','LOLUX'],SMM=['NORMAL','STEP','EEI','V.SCAN','SLOW'];
/* the two versions of the camera differ in a few shutter values */
const VER={u:{rt:['1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],st:['1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],vs:['1/60.0','1/10168'],sl:240},e:{rt:['1/50','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],st:['1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],vs:['1/50.0','1/10040'],sl:200}};
const LM=[
{n:'CAM MODE',p:7,what:'Chooses what the camera sends out. FUNC2 changes it.',f2:['cam',CAMM]},
{n:'CONTOUR',p:7,what:'Contour correction. FUNC2 switches it on or off. When it is on, FUNC1 sets the level.',f1:['conL',-99,99],f2:['con',['OFF','ON']]},
{n:'SC FINE COARSE',p:8,what:'Colour phase for genlock. FUNC2 sets the coarse value, FUNC1 the fine value.',f1:['sf',-128,127],f2:['sc',SCC]},
{n:'H.PHASE',p:8,what:'Horizontal phase for genlock. FUNC1 changes it.',f1:['hp',-128,127]},
{n:'GAMMA',p:8,what:'Gamma correction. FUNC2 switches it on or off.',f2:['gam',['OFF','ON']]},
{n:'IRIS DETECT',p:8,what:'How automatic iris measures the picture. FUNC2 changes it.',f2:['det',DET]},
{n:'TITLE',p:9,what:'Shows a title on the monitor. FUNC2 switches it on or off.',f2:['title',['OFF','ON']]},
{n:'TITLE SET',p:[9,10],what:'FUNC2 chooses EDIT, POSITION or CLEAR. ENTER/SET starts it.',f2:['ts',TSM]},
{n:'RANDOM TRIGGER',p:11,what:'FUNC2 switches it on or off. When it is on, FUNC1 sets the shutter speed.',f2:['rt',['OFF','ON']]},
{n:'HI-RESO',p:11,what:'Improves the vertical resolution. FUNC2 switches it on or off.',f2:['hi',['OFF','ON']]}];
const OPM=[
{n:'AUTO IRIS LEVEL',k:'ail',v:['ON','OFF'],what:'ON: in automatic iris the IRIS knob adjusts the level. OFF: the knob does nothing in automatic iris.'},
{n:'ALC IRIS SET',k:'alc',v:['AUTO','OFF'],what:'AUTO: ALC and EEI force automatic iris. OFF: you can choose automatic or manual iris there.'},
{n:'CAMERA TYPE',k:'type',v:['1','2','3','4'],what:'Makes the V.SCAN speed read correctly. 1: KY-F55, KY-F55B, KY-F50. 2: no camera. 3: KY-F32, GY-DV550, KY-F560, KY-F550. 4: shows V.SCAN data as a number.'}];
/* what the monitor shows while a title is edited or cleared, copied from the pictures on pages 9 and 10 */
const CHARS=['ABCDEFGHIJKLMNOPQ','RSTUVWXYZ012345678',"9.,:?<>!'~+-*/%& "],TITLE=['JVC COLOR CAMERA  ',' KY-F55 TITLE SET ','**SAMPLE DISPLAY**'];
const menuTabs=()=>{const W=(n,p,what,go,opts)=>({n,p,what,go,opts});return [
{n:'Setup menu',p:7,items:[W('Work the menu',7,'MENU ▲ goes to the next item and MENU ▼ to the one before. FUNC1 changes the value on the left, FUNC2 the value on the right. Items that the camera does not have are not shown.','m1'),
 W('1: CAM MODE',7,'What the camera sends out.','m1','CAM (camera picture), BARS (colour bars), NEGA (negative). Factory setting: CAM'),
 W('2: CONTOUR',7,'Corrects contours. When it is on you can set the level. Hold the button to change it in steps of 10.','m2','OFF, ON with -99 to +99. Factory setting: ON, 0'),
 W('3: SC FINE COARSE',8,'Colour phase for genlock. Hold the button to change it in steps of 10.','m3','Fine -128 to +127, coarse 0, 90, 180, 270 degrees. Factory setting: 0 and 0 degrees'),
 W('4: H.PHASE',8,'Horizontal phase for genlock. Hold the button to change it in steps of 10.','m4','-128 to +127. Factory setting: 0'),
 W('5: GAMMA',8,'Gamma correction.','m5','OFF, ON. Factory setting: ON'),
 W('6: IRIS DETECT',8,'NORMAL combines the peak and the average value. PEAK uses the peak value. AVG uses the average value.','m6','NORMAL, PEAK, AVG. Factory setting: NORMAL'),
 W('7: TITLE',9,'Shows the title on the monitor.','m7','OFF, ON. Factory setting: OFF'),
 W('8: TITLE SET, EDIT',9,'Changes the title. FUNC1 moves in the title, FUNC2 in the list of characters. ENTER/SET stores it in the camera.','edit'),
 W('8: TITLE SET, POSITION',10,'Moves the title up (FUNC1 ▲) or down (FUNC1 ▼). ENTER/SET stores it in the remote.','pos','1 to 20. Factory setting: 1'),
 W('8: TITLE SET, CLEAR',10,'Deletes the title from the camera with ENTER/SET. MENU cancels.','clear'),
 W('9: RANDOM TRIGGER',11,'Random trigger mode with its own shutter speed. It is not available while EEI is on.','m9','OFF, ON with 1/60 (E version 1/50), 1/100 (1/120), 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/10000. Factory setting: OFF'),
 W('10: HI-RESO',11,'Improves the vertical resolution.','m10','OFF, ON. Factory setting: OFF')]},
{n:'White balance',p:11,items:[W('White balance mode',11,'Press W.BAL, then FUNC2. PRESET is 3200 K. MANUAL uses the WHITE PAINT knobs. AUTO1 and AUTO2 use the values stored in the camera. FAW follows the light all the time.','wb','PRESET, MANUAL, AUTO1, AUTO2, FAW. Factory setting: AUTO1'),
 W('Auto white balance',12,'On AUTO1 or AUTO2, fill the picture with something white and press ENTER/SET.','awb'),W('White paint',13,'On AUTO1 or AUTO2, FUNC1 chooses PNT ON. The WHITE PAINT knobs then correct red and blue.','paint','PNT OFF, PNT ON. Factory setting: OFF')]},
{n:'Gain',p:13,items:[W('Gain mode',13,'Press GAIN, then FUNC2.','gain','dB mode, ALC+EEI, ALC. Factory setting: 0 dB'),W('Gain value',13,'In dB mode FUNC1 changes the value. Values that the camera does not have are not shown.','gain','-3, 0, +3, +6, +9, +12, +15, +18 dB, LOLUX'),W('ALC+EEI',[14,16],'The shutter becomes EEI and the iris automatic.','alceei')]},
{n:'Shutter',p:14,items:[W('Shutter mode',14,'Press SHUTTER, then FUNC2.','sh','NORMAL, STEP, EEI, V.SCAN, SLOW. Factory setting: NORMAL'),W('STEP',14,'Fixed speeds. FUNC1 changes the speed.','step','1/100 (E version 1/120), 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/10000'),W('V.SCAN',[14,15],'Fine speeds that match a computer screen. FUNC1 changes the speed, faster when you hold it.','vscan','1/60.0 to 1/10168 (E version 1/50.0 to 1/10040)'),W('SLOW',15,'Several frames for one picture, for dark places. FUNC1 changes the number of frames.','slow','1 to 240 frames, about 8 seconds (E version 200)')]},
{n:'Files',p:16,items:[W('Write a scene file',16,'Press FILE. FUNC1 chooses SCENE A or SCENE B, FUNC2 WRITE. Press ENTER/SET twice.','file'),W('Read a scene file',17,'The same with READ. Zoom, focus, measured white balance and title data are not in the file.','read'),W('RM DATA TO CAM',17,'Copies the settings of the remote to the camera, so that they stay when you disconnect the remote. Not every camera has it.','tocam')]},
{n:'Start-up settings',p:18,items:[W('Open the settings',18,'Hold ENTER/SET and FAR and set OPERATE to ON. MENU chooses the item, FUNC2 the value. ENTER/SET stores them.','setup'),
 ...OPM.map((o,i)=>W(o.n,[18,19],o.what,'op'+i,o.v.join(', ')+'. Factory setting: '+['ON','AUTO','3'][i])),W('Only AUTO IRIS LEVEL',18,'Hold ENTER/SET alone and set OPERATE to ON.','setup1'),W('SYSTEM RESET',20,'Hold MENU ▲ and MENU ▼ and set OPERATE to ON. The start-up settings, the scene files and the camera do not change.','reset')]},
{n:'Messages',p:12,items:[W('INITIALIZE',6,'Normal after you switch the remote on.','init'),W('AUTO WHITE 1, OPERATION',12,'The camera measures the white balance.','awb'),W('LOW LIGHT ERROR',12,'Too little light. Add light or raise the gain.','eLow'),W('OVER LIGHT ERROR',12,'Too much light. Keep the sun and other strong light out of the lens.','eOver'),W('OBJECT ERROR',12,'The object does not suit. Use another white object.','eObj'),W('COLOR BARS WORKING',12,'Colour bars are on. Set CAM MODE to CAM.','eBars'),W('GAIN MODE, ALC+EEI WORKING',14,'ALC+EEI fixes the shutter at EEI. Choose another gain mode.','eGain'),W('RANDOM TRIGGER WORKING',14,'Random trigger fixes the shutter. Switch it off.','eRt'),W('RANDOM TRIGGER, EEI WORKING',11,'EEI is on. Random trigger is not available until you leave EEI.','eEei')]}]};
