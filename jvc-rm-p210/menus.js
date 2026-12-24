/* The LCD menu of the RM-P210, pages 19 to 27 of JVC's instructions. v: values in order, d: initial setting, x: not available with the GY-DV550 (page 29), xv: values that the GY-DV550 does not have. */
const R=(a,b)=>Array.from({length:b-a+1},(_,i)=>String(a+i)),LV=(a=-10,b=10)=>R(a,b).map(v=>v=='0'?'NORMAL':v),GL=['-3 dB','0 dB','3 dB','6 dB','9 dB','12 dB','18 dB'],ONF=['OFF','ON'];
const FN={'NONE':['---','-------'],'BLACK STRETCH':['STR','BLK STR'],'BLACK COMPRESS':['CMP','BLK CMP'],'ALC + EEI':['ALC','ALC+EEI'],'LOLUX':['LUX','LOLUX'],'FAW':['FAW','FAW'],'AUTO KNEE':['KNE','AT KNEE'],'SKIN DETAIL':['SKN','SKN DTL'],'COLOR MATRIX':['MAT','COL MAT'],'DETAIL':['DTL','DETAIL'],'DNR':['DNR','DNR']};
const FU=Object.keys(FN),FX=['DNR'];
const M=(id,n,p,v,d,what,o={})=>({id,n,p,v,d,what,...o});
const HM=[
{n:'GENLOCK',p:21,items:[
 M('1A','H PHASE',21,R(0,255),'128','Shifts the horizontal sync of the camera to match the other sources.'),
 M('1B','SC COARSE',21,['0°','90°','180°','270°'],'0°','Coarse setting of the colour phase. Use a vectorscope.'),
 M('1C','SC FINE',21,R(0,255),'128','Fine setting of the colour phase, after SC COARSE. When you cannot get it right, start again with SC COARSE.')]},
{n:'CABLE',p:21,items:[
 M('2A','LENGTH',21,['5M','20M','50M','100M'],'20M','The total length of the camera cables in use. Set it when you connect a camera for the first time or change the cable. The unit remembers it when it is off.'),
 M('2B','Y CABLE EQ',21,LV(-128,127),'NORMAL','Fine setting of the brightness signal. The unit keeps one value for each cable length.'),
 M('2C','C CABLE EQ',21,LV(-128,127),'NORMAL','Fine setting of the colour signal. The unit keeps one value for each cable length. It shifts the colour phase, so set SC FINE again afterwards.')]},
{n:'FILE',p:22,items:[
 M('3A','READ FILE',22,['A','B','BACK'],null,'Reads the PROCESS and OPERATION settings back from file A or B.',{f:1}),
 M('3B','WRITE FILE',22,['A','B','BACK'],null,'Saves the PROCESS and OPERATION settings in file A or B.',{f:1}),
 M('3C','RESET FILE',22,['A','B','BACK'],null,'Puts a file back to the factory settings.',{f:1})]},
{n:'PROCESS',p:23,items:[
 M('4A','DETAIL',23,ONF,'ON','Turns detail enhancement of the camera on or off.'),
 M('4B','DETAIL LEVEL',23,LV(),'NORMAL','Higher is sharper, lower is softer.'),
 M('4C','DETAIL V/H',23,LV(),'NORMAL','Higher gives more enhancement in the horizontal direction, lower gives less. The vertical direction does not change.'),
 M('4D','DETAIL FRQ',23,['LOW','MIDDLE','HIGH','AUTO'],'MIDDLE','Which detail is enhanced. LOW for coarse patterns, HIGH for small or fine patterns, AUTO follows the object.',{xv:['AUTO']}),
 M('4E','SKIN DETAIL',23,ONF,'OFF','Less detail enhancement on skin, for a natural look.'),
 M('4F','AUTO KNEE',23,ONF,'ON','Turns the AUTO KNEE function on or off. It follows KNEE POINT.'),
 M('4G','KNEE POINT',23,LV(),'NORMAL','The video level where the knee starts. Higher starts at a higher level. The camera changes it in steps.'),
 M('4H','COLOR MATRIX',23,ONF,'ON','Improves the colour reproduction. It adds noise.'),
 M('4I','V.RESOLUTION',23,['NORMAL','V.MAX'],'NORMAL','V.MAX raises the vertical resolution. The camera becomes less sensitive and bright areas may look coloured.'),
 M('4J','GAMMA',24,ONF,'ON','Turns the gamma curve correction on or off. It decides how black is reproduced.'),
 M('4K','GAMMA LEVEL',24,LV(),'NORMAL','Higher shows black better but loses gradation in white. Lower is for when black matters less.'),
 M('4L','BLACK',24,['NORMAL','STRETCH','COMPRESS'],'NORMAL','Gain in the dark areas. STRETCH opens them up, COMPRESS adds contrast to a bright, flat picture.'),
 M('4M','ASPECT RATIO',24,['4:3','16:9','LETTER'],'4:3','The picture shape of the output. LETTER is letter size (16:9).',{xv:['16:9']}),
 M('4N','DNR',24,ONF,'OFF','Digital noise reduction.',{x:1}),
 M('4O','DNR LEVEL',24,['LOW','MIDDLE','HIGH','AUTO'],'MIDDLE','Strength of the noise reduction. LOW suits fast objects. MIDDLE and HIGH leave a visible trail. AUTO follows the object.',{x:1})]},
{n:'OPERATION',p:25,items:[
 M('5A','SHUTTER',25,['STEP','VARIABLE'],'STEP','STEP uses fixed shutter speeds. VARIABLE is for fine changes, such as when you film a computer screen.'),
 M('5B','V. GAIN STEP',25,['1.0 dB','0.1 dB'],'0.1 dB','The step of the VARIABLE knob in Variable Gain mode.'),
 M('5C','V. GAIN MAX',25,['9.0 dB','12.0 dB','18.0 dB'],'18.0 dB','The highest gain in Variable Gain mode.'),
 M('5D','GAIN LOW',25,GL,'0 dB','The gain when the STEP switch is on LOW.'),
 M('5E','GAIN MID',25,GL,'9 dB','The gain when the STEP switch is on MID.'),
 M('5F','GAIN HIGH',25,GL,'18 dB','The gain when the STEP switch is on HIGH.'),
 M('5G','SMOOTH TRANS',25,ONF,'OFF','Avoids a sudden jump when you move the GAIN or W.BAL switch.'),
 ...[1,2,3,4].map((n,i)=>M('5'+'HIJK'[i],'FUNC'+n,25,FU,['BLACK STRETCH','BLACK COMPRESS','ALC + EEI','LOLUX'][i],'What button F'+n+' switches on and off.',{xv:FX}))]},
{n:'LCD MODE',p:26,items:[M('6A','CONTRAST',26,LV(5),'NORMAL','Contrast of the LCD. It drops in the cold, so adjust it then.'),M('6B','BACKLIGHT',26,ONF,'ON','The light behind the LCD.')]},
{n:'SYSTEM RESET',p:27,items:[M('7A','SYSTEM RESET',27,['CANCEL','OK'],'CANCEL','Puts every menu item and the front controls back to the initial values on pages 21 to 27.',{r:1})]},
{n:'EXIT',p:20}];
const HMI=Object.fromEntries(HM.flatMap(m=>(m.items||[]).map(i=>[i.id,i])));
const menuTabs=()=>{const no='Not available with the GY-DV550.',op=i=>i.f?'A, B, BACK':i.v.length>12?`${i.v[0]} to ${i.v.at(-1)}`:i.v.filter(v=>v!=i.d).concat(i.d||[]).length?i.v.join(', '):'',
 tabs=HM.filter(m=>m.items).map((m,j)=>({n:m.n,p:m.p,items:m.items.map(i=>({n:i.n,at:i.id,what:[i.what,i.x?no:'',i.xv?`${i.xv.join(' and ')}: ${no.toLowerCase()}`:'',i.w||''].filter(Boolean).join(' '),opts:op(i)+(i.d&&!i.r?`. Factory setting: ${i.d}`:''),p:i.p,go:i.id}))}));
 const W=(n,p,what,go)=>({n,p,what,go});
 return [{n:'Working the menu',p:20,items:[W('Open the menu',20,'Hold MENU for about 1 second. The SHUTTER and GAIN lights must be off.','open'),W('Move and choose',20,'Turn the SHUTTER knob to move the cursor, the arrow on the screen. Press the knob to open the item, press again to put the cursor on the value, and turn to change it.','2A'),W('Go back',20,'Press the knob to return to the item, turn to BACK and press.','2Z'),W('Leave the menu',20,'Choose 8: EXIT and press the knob, or press MENU.','8'),W('See what F1 to F4 do',15,'Press MENU shortly. The screen shows the names for about 3 seconds.','names'),W('Normal screen',6,'The outer words are the functions of F1 to F4. In the middle are the shutter speed and the gain.','idle')]},...tabs,
 {n:'Messages',p:28,items:[W('INVALID ENTRY, GAIN : LOLUX',28,'You changed the gain in Lolux mode. Leave Lolux first.'),W('INVALID ENTRY, FULL AUTO : ON',28,'FULL AUTO is on. Press FULL AUTO so its light goes out, then try again.','mFas'),W('INVALID ENTRY, GAIN : ALC + EEI',28,'ALC + EEI is on. Switch it off, then try again.','mEei'),W('INVALID ENTRY, W.BAL : FAW',28,'The white balance is fully automatic. Switch FAW off first.'),W('INVALID ENTRY, W.BAL : PRESET',28,'W.BAL is on PRESET. Auto white needs A or B.','mPre'),W('INVALID ENTRY, W.BAL : MANUAL',28,'The white balance is in manual mode. Auto white needs A or B.','mMan'),W('INVALID ENTRY, BARS : ON',28,'Colour bars are on. Press BARS so its light goes out.','mBars'),
 W('AUTO WHITE A (B) ERROR: LOW LIGHT',28,'Too little light. Add light or raise the gain. It shows for about 5 seconds.'),W('AUTO WHITE A (B) NG: OBJECT',28,'The object is not suitable. Check that it is white.'),W('AUTO WHITE A (B) ERROR: OVER LIGHT',28,'Too much light, or the wrong colour temperature filter. Look for the sun or another strong source.'),W('AUTO BLACK LENS NOT CLOSED?',28,'The lens does not close for the auto black adjustment. Set the camera so that it can.'),W('AUTO BLACK ERROR!',28,'Auto black does not work properly. Check the setup of the unit and the camera.'),
 W('PLEASE CHECK THE CAMERA',30,'When this stays, check the cables, the power switches of the unit and the camera, and that the MODE switch on the camera adapter is on RM.'),W('NOW INITIALIZING JUST A MOMENT',30,'When this stays, check the same things as for PLEASE CHECK THE CAMERA.'),W('EXT',30,'The function is not available on the camera.'),W('---',[15,30],'The connected camera does not have the function on that F button.')]}]};
