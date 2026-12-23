/* HDK-99 camera menu, from the manual's tables on printed pages 85-98.
   Page: {n, groups:[{n, p, what, items:[[name, factory setting, options, explanation, page?]]}]}
   Options are separated by |. "a..b" is a number range; text after it is the unit, "/x" the step. A leading space in a name marks an indented item. */
{
const LR='BOTH|LEFT|RIGHT',OO='ON|OFF',T='OFF|ON-0.3s|ON-0.5s|ON-0.7s|ON-1.0s|ON-1.5s|ON-2.0s',H='-100..+100',MP='OFF|SMPTE|EBU|BT.709|BT.2020|USER1|USER2',GN='+4dB|0dB|-10dB|-20dB|-30dB|-40dB|-50dB|-60dB',RD='READY|EXECUTE|CANCEL',CAL='OFF|CAL100%|CAL200%|CAL300%|CAL400%|CAL600%',CU='CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5',A8='ALL|NO.1|NO.2|NO.3|NO.4|NO.5|NO.6|NO.7|NO.8';
const lr=(h,p)=>['INCOM1','INCOM2','PGM1','PGM2'].map(s=>[` ${h}: ${s}`,'BOTH',LR,`Which ear of headset ${h.slice(5,6)} gets ${s}.`,p]);
const user=n=>[['DATA SET MODE','OFF',OO,`Turn on to edit colour matrix USER${n}.`],...['R-G','R-B','G-R','G-B','B-R','B-G'].map(s=>[s,'0.0',H,`The ${s} value of matrix USER${n}.`]),['DATA CLEAR','READY','READY|PUSH SET→CLR|CANCEL','Clears this matrix.']];
window.CAM_MENU_PAGE=82;window.CAM_MENU_URL='https://www.ikegami.com/dl/_en/49463f91404b6c9d23ffed795c418457';
window.CAM_MENUS=[
{n:'MENU (1/4)',groups:[
 {n:'VF DISPLAY',p:85,what:'What is drawn over the viewfinder picture.',items:[
  ['DISPLAY MODE','2','OFF|1|2','OFF shows only warnings. 1 always shows markers, and shows text for 2 seconds when something changes. 2 always shows markers and text.'],
  ['VF DTL','35','0..100','Edge sharpness of the viewfinder picture.'],
  ['MARKER/CHAR LVL','100','1..100','Brightness of markers and text. Lower is darker.'],
  ['FRAME MARKER','ON-16:9','ON-16:9|ON-14:9|ON-13:9|ON-4:3|OFF','Marks the frame of another picture shape.'],
  ['VF ASPECT','16:9','16:9|4:3','Picture shape of the viewfinder.'],
  ['SIDE MASK','OFF','OFF|ON-4:3|ON-13:9|ON-14:9','Shades the sides that a narrower picture will not show.'],
  [' CONTRAST','50','0..100','Contrast of the side mask.'],
  [' BRIGHT','40','0..100','Brightness of the side mask.'],
  ['SAFETY AREA','ACTION','ACTION|TITLE','Size of the safety marker: 93% of the picture for ACTION, 89% for TITLE.'],
  ['SAFETY MARKER','ON-16:9','ON-4:3|ON-16:9|OFF','Shows the safety marker.'],
  ['CENTER MARKER','TYPE3','TYPE1|TYPE2|TYPE3|OFF','Shows a marker in the middle of the picture.'],
  ['FOCUS INDICATE','ON-STD','OFF|ON-STD|ON-METER|ON-FEET','Shows the focus position. Needs a serial lens.'],
  ['ZOOM INDICATE','ON',OO,'Shows the zoom position. Needs a serial lens.'],
  ['AUTO VF ASPECT','OFF',OO,'Lets the viewfinder shape follow the down converter of the base station or CCU.'],
  ['ZEBRA1 DETECT','100%','30..109%','Picture level where the first zebra starts. Its fine stripes run up to the right and help you judge overall exposure.'],
  ['ZEBRA2 IND','OFF',OO,'Turns on the second zebra, with thick stripes, for a subject such as a face.'],
  ['ZEBRA2 DETECT','70%','30..109%','Picture level that the second zebra marks.'],
  ['ZEBRA IND LVL','78','1..100','How strongly the zebra stripes show.']]},
 {n:'VF DTL',p:85,what:'Edge sharpening in the viewfinder, to make focusing easier.',items:[
  ['VF DTL','35','0..100','Amount of edge sharpening.'],
  ['BOOST FREQ','18MHz','10MHz|15MHz|18MHz|18MHzWIDE','Which fineness of detail is sharpened.'],
  ['NOISE SUP','5','0..100','Noise reduction in the sharpening.']]},
 {n:'FOCUS ASSIST',p:86,what:'Shows an area of the viewfinder in a way that makes focus easier to judge.',items:[
  ['ASSIST AREA','TRIGGER ON','TRIGGER ON|ALWAYS ON|OFF','When the assist area shows. TRIGGER ON shows it when you use the lens.'],
  ['TRIGGER','FOCUS','FOCUS|FOCUS/ZOOM|LENS VTR','What makes the area appear with TRIGGER ON. LENS VTR gives the VTR button on the lens this job only.'],
  ['AREA ON/OFF SW','NONE','NONE|LENS VTR','Lets the VTR button on the lens turn the area on and off.'],
  ['VF DOT BY DOT','UNLINK','UNLINK|LINK','Sends the control signal to viewfinders that can show the picture dot by dot.'],
  ['FOR RET','ON',OO,'Keeps the assist area on when you look at a return picture.'],
  ['ASSIST DATA','NO.1','NO.1|NO.2|NO.3|NO.4','Picks one of four stored looks, made with the settings below.'],
  ['SW ACTION','ALTERNATE','ALTERNATE|MOMENTARY','Whether the lens VTR button switches on and off, or works only while you hold it.'],
  ['AREA DISP TIME','1.0S','0.0..5.0S/0.5','How long the area stays after the trigger.'],
  ['AREA SIZE','15','1..100','Size of the area. 100 fills the screen.'],
  ['AREA LEVEL','60%','25..100%','Picture level inside the area.'],
  ['AREA COLOR','MONO','MONO|COLOR|NEGA','Shows the area in black and white, colour or negative.'],
  ['AREA MARKER','OFF',OO,'Draws a frame around the area.'],
  ['EDGE BOOST LEVEL','55','1..100','How strongly edges are lifted.'],
  ['EDGE COLOR','MONO','MONO|CYAN|MAGENTA|YELLOW|GREEN|RED|BLUE','Colour of the lifted edges.'],
  ['STORE DATA','---','NO.1|NO.2|NO.3|NO.4','Stores these settings in one of the four memories. It overwrites what was there.']]},
 {n:'MIC GAIN CONTROL',p:86,what:'Input level of the two microphone connectors.',items:[
  ['MIC1 STEP','-40dB',GN,'Coarse level for MIC-1.'],['MIC1 FINE','0.0',H,'Fine level for MIC-1, about 8 dB down or up at the ends.'],
  ['MIC2 STEP','-40dB',GN,'Coarse level for MIC-2.'],['MIC2 FINE','0.0',H,'Fine level for MIC-2, about 8 dB down or up at the ends.']]},
 {n:'RETURN SELECT MODE',p:86,what:'Jobs of the return buttons.',items:[
  ['RET-2/MIC SEL','RET-2','RET-2|MIC','What the RET-2/MIC buttons on the handle and the far side do.'],
  ['VTR SW SEL','RET-2','RET-2|MIC|DBD','What the VTR button on the lens does, unless FOCUS ASSIST already uses it.'],
  ['RET PRIORITY','NOTHING','NOTHING|RET-1|RET-2','Which return picture MON SDI sends when the viewfinder is not showing one. NOTHING keeps the last one you watched.']]},
 {n:'COLOR VF MODE',p:86,what:'Signal for a colour viewfinder.',items:[
  ['COLOR VF','ON','AUTO|ON','AUTO detects a colour viewfinder. ON always sends red, green and blue.'],
  ['VF SELECT','(R/G/B)','Y|R|G|B|R+G+B|(R/G/B)','Which signal the viewfinder shows. (R/G/B) needs a colour viewfinder or COLOR VF set to ON.'],
  ['FRONT TALLY','ENABLE','ENABLE|DISABLE','Lets the front tally lamp of the viewfinder light, or keeps it off.']]},
 {n:'SW FUNCTION',p:86,what:'Jobs of the two buttons on the handle.',items:[
  ['RET-1 (HANDLE)','RET-1','RET-1|ZOOM-|FOCUS-|NONE','Job of the RET-1 button on the handle. Zoom and focus need a serial lens.'],
  ['RET-2 (HANDLE)','RET-2','RET-2|ZOOM+|FOCUS+|NONE','Job of the RET-2/MIC button on the handle. Zoom and focus need a serial lens.'],
  ['ZOOM SPEED','15','1..100','Zoom speed of these buttons.'],['FOCUS SPEED','15','1..100','Focus speed of these buttons.']]},
 {n:'INFORMATION',p:87,what:'Hours used and software versions. You can only read these.',items:[
  ['MPU MODULE SW','---','','Positions of the small switches on the processor board.'],
  ['WORKING TIME','---','','Total hours the camera has been on.'],
  ['SUB TIME','---','','Hours since the last reset. This counter can be reset.'],
  ['VERSION','---','','Overall software version.'],['MPU ROM','---','','Camera software version.'],['CHECK SUM','---','','Check number of the software.'],
  ['D.PROC','---','','Version of the picture processing chip.'],['DRIVE PULSE','---','','Version of the sensor timing chip.'],['MPU','---','','Version of the processor board chip.'],['SDI-TRX','---','','Version of the SDI chip in the adapter.']]}]},
{n:'MENU (2/4)',groups:[
 {n:'VIDEO OUTPUT MODE',p:88,what:'What each video output carries.',items:[
  ['SDI OUT','CAM','CAM|HD Q-TV','Signal on SDI OUT: camera or teleprompter.'],
  ['MONITOR OUT','MONI','MONI|SYNC','Analog signal of Q-TV/GL, MON OUT when its switch is on MON.'],
  ['MONI SDI OUT','VF','MONI|VF|RETURN|HD Q-TV','Signal on MON SDI.']]},
 {n:'MID/HIGH GAIN MODE',p:88,what:'Gain for the M and H positions of the GAIN switch.',items:[
  ['MID GAIN','-3dB','-6dB|-3dB|+3dB|+6dB|+9dB|+12dB','Gain at M.'],['HIGH GAIN','+6dB','-3dB|+3dB|+6dB|+9dB|+12dB|+18dB','Gain at H.']]},
 {n:'FILTER SERVO MODE',p:88,what:'How the filter wheels are driven.',items:[['SERVO CONT','SERVO','SERVO|MANUAL','SERVO moves the filters by motor. MANUAL is for control by hand.']]},
 {n:'BATTERY WARNING',p:88,what:'Low voltage warning.',items:[['BATT WARN VOLT','11.0V','10.5..13.5V/0.1','Warns when the supply drops below this voltage.']]},
 {n:'BARS MODE',p:88,what:'Colour bars.',items:[['BARS MODE','MULTI','FULL|MULTI','FULL gives classic bars, MULTI the multi-format pattern.'],['BARS ON','OFF',OO,'Turns the bars on.']]},
 {n:'FAN CONTROL',p:88,what:'Cooling fan and noise.',items:[
  ['FAN CONT MODE','AUTO','AUTO|SLOW|FAST|QUIET|STOP','AUTO follows the temperature. SLOW runs very slowly for 5 minutes, then goes back to AUTO. FAST runs faster. QUIET stops the fan until it is about 35 °C outside. STOP keeps it off until the camera gets critically hot, or until you power up again. The case can get warmer with QUIET and STOP.'],
  ['TIMER','---','','Time until the fan starts again after SLOW or STOP.'],
  ['HEAD TOP','---','','Speed of the fan at the top of the head.'],['HEAD SIDE','---','','Speed of the fan at the side of the head.'],['ADAPTOR','---','','Speed of the fan in the adapter.'],['VF CONT','---','','Fan speed shown for the viewfinder control.'],
  ['FAN CONDITION','---','','OK, or NG when a fan has stopped.']]},
 {n:'H PHASE CONTROL',p:88,what:'Timing with an external sync signal.',items:[['H PHASE','0.0',H,'Moves the picture earlier or later so it lines up with the external sync. Only when the camera works on its own.']]},
 {n:'TIME SETTING',p:88,what:'Clock for files on the memory card.',items:[['TIME','---','','Hours, minutes and seconds.'],['DATE(YY/MM/DD)','---','','Year, month and day.']]},
 {n:'MEMORY CARD',p:89,what:'Saves and loads camera settings on an SD card.',items:[
  ['SAVE: ALL DATA','---','','Saves everything.'],['SAVE: SNAP SHOT','---','','Saves the snapshot files.'],['SAVE: SCENE','---','','Saves the scene files.'],['SAVE: REFERENCE','---','','Saves the reference file.'],['SAVE: LENS','---','','Saves the lens files.'],['SAVE: MENU DATA','---','','Saves the menu settings.'],
  ['LOAD: ALL DATA','---','','Loads everything.'],['LOAD: SNAP SHOT','---','','Loads the snapshot files.'],['LOAD: SCENE','ALL',A8,'Loads all scene files or one of them.'],['LOAD: REFERENCE','---','','Loads the reference file.'],['LOAD: LENS','ALL',A8,'Loads all lens files or one of them.'],['LOAD: MENU DATA','MENU','MENU|VF','Loads all menu settings, or only the ones for the viewfinder.']]}]},
{n:'MENU (3/4)',groups:[
 {n:'SCAN FORMAT SELECT',p:90,what:'Picture format. With a CCU or base station, that unit sets the format.',items:[
  ['CURRENT','---','','The format in use now.'],['BASE FREQ.','By region','59.94Hz|50Hz','Base frequency of your region.'],
  ['IMAGE SIZE','By region','1080I|1080P|720P','Picture size, interlaced or progressive.'],
  ['FIELD FREQ.','By region','59.94|23.98','Picture rate.'],
  ['SUBSAMPLING','By region','YPbPr422-10BIT|RGB444-12BIT','How much colour detail is sent.'],
  ['CHANGE FORMAT','READY',RD,'Restarts the camera in the format you chose.']]},
 {n:'CPU SYSTEM CONTROL',p:90,what:'How the camera and a control panel share control.',items:[
  ['SEMI SELF MODE','ON',OO,'ON keeps changes made on a control panel after you unplug it. OFF drops them.'],
  ['SEMI REMOTE MODE','OFF',OO,'ON gives the switches on the camera priority. OFF gives a connected control panel priority.']]},
 {n:'AUTO IRIS SET',p:90,what:'How automatic iris reacts.',items:[
  ['IRIS SET MODE','OFF',OO,'Turn on to set automatic iris. The remote control cannot move the iris meanwhile.'],
  ['IRIS LEVEL SET','0',H,'The level that automatic iris aims for. The manual sets it to 75% with a registration chart.'],
  ['PEAK RATIO SET','-70',H,'Towards + it exposes for bright parts, towards - for dark parts.'],
  ['IRIS GAIN','50','1..100','How strongly the iris reacts. High values can make it swing back and forth.'],
  ['IRIS SPEED','50','1..100','How fast the iris moves.'],['IRIS LIMIT','F22','F22|F20|F18|F16','How far the iris may close.'],
  ['LENS ADJUST','OFF','F16|F2.8|OFF','Sends the lens a fixed iris voltage, to match lens and camera.']]},
 {n:'AUTO SETUP MODE',p:91,what:'Automatic adjustment of the camera.',items:[
  ['AUTO SETUP','LEVEL','LEVEL|FULL|QUICK|F.QUICK','FULL adjusts everything, for maintenance. LEVEL adjusts video levels, for daily use. QUICK and F.QUICK do it without a chart.'],
  ['FULL AUTO REF','EXT','INT|EXT','Whether FULL aims at the built-in reference or at your own.'],
  ['AWB WITH A.IRIS','OFF',OO,'Turns automatic iris on during white balance. Only when the camera works on its own.'],
  ['SMOOTH AWB','ON-0.5s',T,'How gradually white balance changes between memory A and B.'],
  ['AWB REFERENCE','ON',OO,'ON aims at your stored reference. OFF matches red and blue to green.'],
  ['CHART SEARCH','ENABLE','ENABLE|DISABLE','Finds the chart automatically during FULL.'],
  ['REFERENCE SET','ABB','ABB|AWB|FULL','Stores a new reference. A small switch inside the camera must be on when you do this from the menu.']]},
 {n:'LENS SELECT',p:[91,99],what:'Lens files correct the camera for each lens.',items:[
  ['NUMBER','OFF','OFF|NO.1|NO.2|NO.3|NO.4|NO.5|NO.6|NO.7|NO.8','Picks a lens file.'],['NAME','---','','A name of up to 12 characters for the file.'],
  ['AUTO SEL NAME','---','','The lens name that a serial lens reports.'],['EXTENDER','OFF','OFF|ON-1|ON-2|ON-3|x0.8 CONV','State of the lens extender.'],
  ['AUTO SEL','ON',OO,'Picks the file from the model name that the lens reports.'],['FILE SET','OFF','OFF|MANUAL|AUTO','Makes a lens file: MANUAL stores the current state, AUTO runs a setup with a white chart.'],
  ['LENS TYPE','OFF','OFF|C.PORTABLE|C.STUDIO|C.FIELD|F.PORTABLE|F.STUDIO|F.FIELD','Matches detail to the zoom of your lens. C is Canon, F is Fujinon.'],
  ['AUTO x0.8 CONV','OFF',OO,'Switches the 0.8x converter in the lens along with the output picture shape.'],['LENS SERIAL I/F','ON',OO,'Uses the data link to the lens.']]},
 {n:'LEVEL ADJUST',p:91,what:'Master picture levels.',items:[['MASTER GAMMA','0.0',H,'Brightness of the midtones.'],['MASTER PED','0.0',H,'Black level.'],['MASTER FLARE','0.0',H,'Correction of stray light in the lens.'],['DTL GAIN','0.0',H,'Picture sharpness.'],['ADJ CLR','READY','READY|PUSH SET→CLR|CANCEL','Puts these levels back.']]},
 {n:'PROCESS MODE',p:92,what:'Gamma, colour matrix, knee and detail.',items:[
  ['GAMMA TYPE','NORMAL','NORMAL|'+CU,'Normal gamma or one of five curves of your own.'],['SMOOTH STEP GAIN','ON-0.5s',T,'How gradually gain steps change.'],
  ['MATRIX','OFF','OFF|1|2|3','Colour matrix in use.'],['ADVANCED MATRIX','ON',OO,'Turns the advanced matrix on.'],
  ['HI-LIGHT DTL','OFF',OO,'More detail in bright parts.'],[' GAIN','0.0','-40.1..+59.9','Amount of highlight detail.'],[' LIMIT','0.0','-150..+49.9','Upper limit of highlight detail. Towards + lowers the detail level.'],
  ['SMOOTH KNEE','TYPE1','TYPE1|TYPE2|TYPE3|OFF','How much highlights are compressed: low, medium or high.'],
  ['DTL V FILTER','OFF',OO,'Less noise, with a little less vertical sharpness.'],['HV SLIM DTL TYPE','H ONLY','H ONLY|V ONLY|H+V','Makes edges thinner: upright edges, level edges or both.'],['V SLIM DTL FREQ','A','A|B|C|D','Which vertical fineness is sharpened, finest at A.'],['NR MODE','OFF','OFF|LOW|HIGH','Noise reduction.']]},
 {n:'CUSTOM GAMMA: EASY MODE',p:92,what:'Makes a gamma curve from a few values.',items:[
  ['DEFAULT RESET','---',RD,'Undoes your changes. After SAVE it goes back to the saved curve.'],['SELECT','NORMAL','NORMAL|'+CU,'The curve to edit. NORMAL is only for comparing. CUSTOM5 is an HLG curve from the factory (page 125).'],
  ['CURVE TYPE','---','NORMAL|SPECIAL|LOG','Basic shape of the curve.'],['INITIAL GAIN','---','1.0..9.0/0.1','Steepness near black.'],['18% GRAY','---','14.0..107.0%/0.1','Output level of 18% grey.'],['DYNAMIC RANGE','---','100..600%','Brightest level the curve takes in.'],['WHITE LIMIT','---','70..109%','Where white is cut off.'],['CAL','OFF',CAL,'Test signal to check the curve.'],['SAVE','---',RD,'Saves the curve. Leaving without SAVE loses it.']]},
 {n:'CUSTOM GAMMA: FLEXIBLE MODE',p:93,what:'Bends one part of a gamma curve.',items:[
  ['DEFAULT RESET','CANCEL','CANCEL|START','Puts the curve back to the original.'],['SELECT','NORMAL','NORMAL|'+CU,'The curve to edit.'],['POINT','100%','35..440%','Middle of the range you change.'],['WIDTH','60%','20..100%','Width of that range. Stripes show it in the picture.'],['LEVEL','0','-100..100','Raises or lowers that range.'],['CAL','OFF',CAL,'Test signal to check the curve.']]},
 {n:'CUSTOM GAMMA: OTHER',p:93,what:'Items the manual lists after the gamma modes.',items:[
  ['SHUTTER','OFF','OFF|PRESET|VARIABLE','Electronic shutter.'],['SHUTTER SPEED','1/100','','Speed for PRESET (1/100 to 1/2000) or VARIABLE (1/60 to 1/9633).'],['GAMMA CURVE COPY','CUSTOM1',CU,'Copies one curve of your own to another.'],['SD CARD: SAVE','---','','Saves your curves to the SD card.'],['SD CARD: LOAD','---','','Loads curves from the SD card.']]},
 {n:'PRESET FILE LOAD',p:93,what:'Puts levels and menus back to a known state.',items:[['FILE SELECT','ENGINEER','ENGINEER|FACTORY','Your own saved state, or the factory state.'],['LOAD START','READY','READY|START|CANCEL','Loads the file.']]}]},
{n:'MENU (4/4)',groups:[
 {n:'DIGITAL EXTENDER MODE',p:94,what:'Enlarges the picture electronically.',items:[
  ['DIGITAL EXTENDER','OFF',OO,'Turns it on.'],['MAGNIFICATION','x1.5','x1.5|x2|x3|x4','How much it enlarges.'],['HEAD SW CONTROL','DISABLE','ENABLE|DISABLE','Lets a switch on the camera work it.'],['PUSH SET SW','ON/OFF','ON/OFF|MAG','Whether that switch only turns it on and off, or also changes the size.']]},
 {n:'INCOM SETUP',p:94,what:'What you hear in each headset.',items:[...lr('INCOM1 L/R CH'),...lr('INCOM2 L/R CH'),
  ['PGM FRONT VR','PGM1','PGM1|PGM2','Which programme sound the PGM knob on the operator side controls.'],['FRONT MIC ON SEL','SW SEL','SW SEL|INC1|INC2','Which intercom line the side MIC button and the lens VTR button open. SW SEL follows INCOM SEL on the rear.']]},
 {n:'MENU MODE',p:94,what:'Extra menu pages.',items:[['ENGINEER MENU','OFF','OFF|ON','Shows the ENGINEER pages. It goes back to OFF when you turn the camera off.']]}]},
{n:'ENGINEER (1/2)',eng:1,groups:[
 {n:'FIBER SINGLE MODE CONT',p:95,what:'Fiber without power over the cable.',items:[['SINGLE MODE','OFF',OO,'Turn on when the camera has its own power and the cable carries only the signals.']]},
 {n:'CAMERA ID SETUP',p:95,what:'Camera number.',items:[['PROGRAM NO.','1','1..99|OFF','Number that the camera shows. A number set on the control panel is shown here too.'],['ID NO','1','1..40','Number that the CCU or base station sees.'],['DIMMER','OFF',OO,'Makes the camera number light less bright.']]},
 {n:'MATRIX PRESET DATA',p:95,what:'What is behind matrix 1, 2 and 3.',items:[['MATRIX 1','SMPTE',MP,'Colour matrix 1.'],['MATRIX 2','EBU',MP,'Colour matrix 2.'],['MATRIX 3','BT.709',MP,'Colour matrix 3.']]},
 {n:'MATRIX USER1 DATA SET',p:95,what:'Your own colour matrix 1.',items:user(1)},{n:'MATRIX USER2 DATA SET',p:95,what:'Your own colour matrix 2.',items:user(2)},
 {n:'INCOM (ENG): HEADSET',p:95,what:'Type of headset microphone.',items:[1,2].flatMap(n=>[[`INCOM${n}`,'DYNAMIC','CARBON|DYNAMIC',`Microphone type of headset ${n}.`],[`INCOM${n} POWER`,'OFF',OO,`Power for the microphone of headset ${n}. Always on with CARBON.`],[`INCOM${n} GAIN`,'NORMAL','NORMAL|HI',`Microphone gain of headset ${n} with CARBON.`]])},
 {n:'INCOM (ENG): RECEIVE',p:96,what:'What headsets and the earphone get.',items:[...lr('INCOM1 L/R CH'),...lr('INCOM2 L/R CH'),['EARPHONE: INCOM1','ON',OO,'Sends intercom 1 to the EARPHONE jack.'],['EARPHONE: INCOM2','OFF',OO,'Sends intercom 2 to the EARPHONE jack.'],['EARPHONE: PGM SELECT','OFF','OFF|INC1|INC2','Sends programme sound to the EARPHONE jack, with the volume knobs of intercom 1 or 2.']]},
 {n:'INCOM (ENG): MODE',p:96,what:'How the intercom lines are joined.',items:[
  ['INCOM MODE','NORMAL','NORMAL|CROSS|1LINE ENG|USA|USER1|USER2','Ready-made intercom set-up.'],['DATA LOAD','READY','READY|NORMAL|CROSS|1LINE ENG|USA|USER1|USER2|CANCEL','Loads a set-up as a starting point for your own.'],
  ['INCOM1 MIX','ENG','OFF|ENG|PRD|BOTH|SW LINK','Lines you hear in headset 1. SW LINK follows the talk switch on the rear.'],['INCOM2 MIX','PRD','OFF|ENG|PRD|BOTH|SW LINK','Lines you hear in headset 2. SW LINK follows the talk switch on the rear.'],
  ['INCOM1 -> INCOM2','OFF',OO,'Lets headset 2 hear intercom 1.'],['INCOM1 <- INCOM2','OFF',OO,'Lets headset 1 hear intercom 2.'],
  ['AFTER VR: 1 -> 2','OFF',OO,'As above, but the volume knob of intercom 1 still sets the level.'],['AFTER VR: 1 <- 2','OFF',OO,'As above, but the volume knob of intercom 2 still sets the level.'],['DATA SAVE','READY','READY|USER1|USER2|CANCEL','Saves your set-up as USER1 or USER2.']]},
 {n:'INCOM (ENG): PGM',p:96,what:'Programme sound.',items:[['PGM FRONT VR','PGM1','PGM1|PGM2','Which programme sound the PGM knob on the operator side controls.'],['PGM LEVEL','LOW','NORMAL|LOW','LOW is 10 dB softer.'],['PGM2 OUT PGM2','ON',OO,'Puts PGM2 on the PGM2 line.'],['PGM2 OUT PGM3','OFF',OO,'Puts PGM3 on the PGM2 line.'],['PGM2 OUT MIC1','OFF',OO,'Puts MIC-1 on the PGM2 line.'],['PGM2 OUT MIC2','OFF',OO,'Puts MIC-2 on the PGM2 line.']]},
 {n:'INCOM (ENG): OPTIONS',p:97,what:'Only with extra hardware: a belt pack or the INCOM SUB board.',items:[
  ['INCOM1 B.P','OFF',OO,'On when a belt pack is connected to INCOM1.'],['INCOM2 B.P','OFF',OO,'On when a belt pack is connected to INCOM2.'],
  ['INCOM1 LISTEN','OFF',OO,'Sends intercom 1 at a fixed level to PHONE/UTILITY.'],['INCOM2 LISTEN','OFF',OO,'Sends intercom 2 at a fixed level to PHONE/UTILITY.'],['INCOM1 TALK','OFF',OO,'Sends the UTILITY talk line to intercom 1.'],['INCOM2 TALK','OFF',OO,'Sends the UTILITY talk line to intercom 2.'],
  ['OUTPUT LEVEL','0dB','+4dB|0dB|-20dB|VR SET','Level of PHONE/UTILITY.'],['INPUT LEVEL','UNBALANCE','UNBALANCE|VR SET','Level of the UTILITY input.'],['INPUT','BALANCE','UNBALANCE|BALANCE','Signal type of the UTILITY input: 0 dB unbalanced or -16 dB balanced.']]},
 {n:'PGM OUT SET(OPTION)',p:97,what:'Only with the optional programme output connector.',items:[['LEVEL','-20dB','+4dB|0dB|-20dB','Output level.'],...[1,2].flatMap(o=>[1,2,3].map(n=>[`PGM OUT-${o} PGM${n}`,'OFF',OO,`Sends PGM${n} to output ${o}.`]))]},
 {n:'ENGINEER SET FILE RENEW',p:97,what:'Your own default state.',items:[['DATA RENEW MODE','---','','Saves the current levels and menus. PRESET FILE LOAD in MENU (3/4) brings them back.']]}]},
{n:'ENGINEER (2/2)',eng:1,groups:[
 {n:'PROCESS ENABLE',p:98,what:'What a control panel may change.',items:[['COLOR CORR','ENABLE','ENABLE|DISABLE','Lets a control panel change colour correction.']]},
 {n:'VF CONT',p:98,what:'Return signal to the viewfinder.',items:[['RETURN ON CONT','ON',OO,'Tells the viewfinder when you look at a return picture. Its zoom-linked peaking then pauses.']]},
 {n:'VIDEO MAINTENANCE MODE',p:98,what:'Colour bandwidth and teleprompter link.',items:[['COLOR FILTER','LPF4','LPF1|LPF2|LPF3|LPF4','Colour bandwidth of HD-SDI: LPF1 is the narrowest, LPF4 the widest.'],['Q-TV MODE(50Hz)','9MHz x 1ch','6MHz x 2ch|9MHz x 1ch|4.5MHz x 2ch','Teleprompter channels at 50 Hz. At 59.94 Hz it is always 2 channels.']]},
 {n:'HD SDI TRUNK SETTING',p:98,what:'Trunk signal.',items:[['EMB .AUDIO OUT','OFF',OO,'Adds embedded audio to the HD-SDI trunk signal. Only with the FA-97A.']]},
 {n:'OPTICAL ABERRATION CORR.',p:98,what:'Corrects lens errors.',items:[['CORRECTION','ENABLE','ENABLE|DISABLE|NONCOP.LENS','Turns the correction on or off. The choice is kept when you turn the camera off.'],['CORR. LEVEL R','0','-10..10','Amount of correction in red.'],['CORR. LEVEL B','0','-10..10','Amount of correction in blue.']]},
 {n:'PROGRAM UPDATE',p:98,what:'Software update.',items:[['CURRENT VERSION','---','','Version in the camera now.'],['FILE SELECT','---','','Picks the update file.']]}]}];
}
