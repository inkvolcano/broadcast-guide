/* Ikegami HDK-790GX camera menu. p = PDF pages: the printed numbers jump (31 to 34 are missing), so PDF page = printed + 16 up to 30 and printed + 12 from 35. */
window.CAM_MENU_URL="https://www.ikegami.com/dl/_en/d8180ed552436563b3f172e8da3c9a3a";
{const N='The manual shows this line in its picture of the screen but does not list it in the table.';
window.CAM_CFG={n:4,offset:0,page:79,pages:{m3:103,lens:89,card:95,load:96,pre:103},x08:1,
 top:["VF DISPLAY","VF DTL","VF MODE","FOCUS ASSIST","MIC GAIN CONTROL","RETURN SELECT MODE","FILTER SERVO MODE","SW FUNCTION","INFORMATION"],
 top3:["SCAN FORMAT SELECT","CPU SYSTEM CONTROL","AUTO IRIS SET","AUTO SETUP MODE","LENS SELECT","LEVEL ADJUST","PROCESS MODE","PRESET FILE LOAD"],
 setSay:'Press MENU SELECT to open it.',
 extra:{'DISPLAY MODE':'Sets which markers and text appear in the viewfinder. '+N,'MARKER/CHAR LVL':N,'AUTO VF ASPECT':N,'ZEBRA INDICATOR':N},
 keys:[['simple','CHARACTER to MENU'],['main','Hold MENU SELECT + CHARACTER to MENU'],['up','MENU SELECT: turn up'],['down','MENU SELECT: turn down'],['set','Press MENU SELECT'],['char','CHARACTER to OFF'],['list','All settings as a list']],
 offSay:'The menu is closed. Push CHARACTER to MENU for the simple menu. Hold MENU SELECT while you do it for the main menu.'}}
{const S=['OFF','ON-0.3s','ON-0.5s','ON-0.7s','ON-1.0s','ON-1.5s','ON-2.0s'].join('|'),D='+4dB|0dB|-10dB|-20dB|-30dB|-40dB|-50dB|-60dB',C5='CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5',NO='NO.1|NO.2|NO.3|NO.4|NO.5|NO.6|NO.7|NO.8',g=(n,p,what,items)=>({n,p,what,items}),i=(...x)=>x,I=(n,w)=>[n,'---','',w];
window.CAM_MENUS=[
{n:'MENU (1/4)',groups:[
 g('VF DISPLAY',82,'What is drawn over the viewfinder picture.',[
  i('VF ASPECT','16:9','16:9|4:3','Picture shape of the viewfinder.'),
  i('SIDE MASK','OFF','ON-14:9|ON-13:9|ON-4:3|OFF','Shades the sides that a narrower picture would lose.'),
  i(' CONTRAST','50','0..100','Contrast in the shaded sides.'),i(' BRIGHT','60','0..100','Brightness in the shaded sides.'),
  i('SAFETY AREA','ACTION','ACTION|TITLE','Size of the safety marker: ACTION is 93% of the picture height and width, TITLE is 89%.'),
  i('SAFETY MARKER','ON-16:9','ON-4:3|ON-16:9|OFF','Shows the safety marker.'),
  i('CENTER MARKER','ON','OFF|TYPE1|TYPE2|TYPE3','Shows a mark in the middle of the picture. The table gives ON as the first setting, although ON is not among the choices.'),
  i('FRAME MARKER','OFF','ON-16:9|ON-14:9|ON-13:9|ON-4:3|OFF','Marks the frame of another picture shape.'),
  i('FOCUS INDICATE','ON','OFF|ON','Shows the focus position. Only with a serial lens.'),i('ZOOM INDICATE','ON','OFF|ON','Shows the zoom position. Only with a serial lens.')]),
 g('VF DTL',82,'Extra edge sharpness in the viewfinder, to help you focus.',[
  i('BOOST FREQ','10MHz','10MHz|15MHz|18MHz|18MHzWIDE','How fine the boosted detail is.'),i('NOISE SUP','5','0..10','How much noise is removed.')]),
 g('VF MODE',82,'Type of viewfinder and what it shows.',[
  i('COLOR VF MODE','AUTO','AUTO','AUTO recognises a colour viewfinder and sends it a colour signal.'),
  i('VF VIDEO SELECT','Y','Y|R|G|B|R+G+B|(R/G/B)','Which part of the picture the viewfinder gets. R/G/B needs a colour viewfinder and is chosen by itself when one is recognised.'),
  i('FRONT TALLY','ENABLE','ENABLE|DISABLE','Lets the front tally lamp of the viewfinder work.')]),
 g('FOCUS ASSIST',82,'Shows an area with highlighted edges while you focus. Four sets of settings can be stored.',[
  i('ASSIST AREA','TRIGGER ON','TRIGGER ON|ALWAYS ON|OFF','When the area appears. TRIGGER ON: when you move the lens, for example.'),
  i('TRIGGER','FOCUS','FOCUS|FOCUS/ZOOM','What makes it appear when ASSIST AREA is TRIGGER ON.'),
  i('VF DOT BY DOT','UNLINK','UNLINK|LINK','Links to a viewfinder that has a dot-by-dot display.'),i('FOR RET','ON','ON|OFF','Keeps the area on return pictures.'),
  i('ASSIST DATA','NO.1','NO.1|NO.2|NO.3|NO.4','Stored set in use.'),
  i('AREA DISP TIME','1.0S','0.0S..5.0S/0.5','ASSIST DATA SETTING: how long the area stays after the trigger.'),i('AREA SIZE','15','1..100','ASSIST DATA SETTING: size of the area. 100 is the whole screen.'),
  i('AREA LEVEL','60%','100%..25%','ASSIST DATA SETTING: picture level in the area.'),i('AREA COLOR','MONO','MONO|COLOR|NEGA','ASSIST DATA SETTING: picture in the area in black and white, colour or negative.'),
  i('AREA MARKER','OFF','ON|OFF','ASSIST DATA SETTING: draws a frame around the area.'),i('EDGE BOOST LEVEL','55','1..100','ASSIST DATA SETTING: strength of the edges.'),
  i('EDGE COLOR','MONO','MONO|CYAN|MAGENTA|YELLOW|GREEN|RED|BLUE','ASSIST DATA SETTING: colour of the edges.'),i('STORE DATA','---','NO.1|NO.2|NO.3|NO.4','ASSIST DATA SETTING: stores these settings over the chosen set.')]),
 g('MIC GAIN CONTROL',83,'Input level of the two microphone connectors.',[
  i('MIC1 STEP','-40dB',D,'Gain of MIC-1 in steps.'),i('MIC1 FINE','0','-100..100','Fine gain of MIC-1: the full range is about 8 dB down to 8 dB up.'),
  i('MIC2 STEP','-40dB',D,'Gain of MIC-2 in steps.'),i('MIC2 FINE','0','-100..100','Fine gain of MIC-2: the full range is about 8 dB down to 8 dB up.')]),
 g('RETURN SELECT MODE',83,'Return picture on the MON SDI output.',[
  i('RET PRIORITY','NOTHING','NOTHING|RET-3|RET-2|RET-1','Which return picture goes to MON SDI when the viewfinder shows none. NOTHING keeps the last one.')]),
 g('FILTER SERVO MODE',83,'How the filters move.',[i('SERVO CONT','SERVO','SERVO|MANUAL','Automatic or manual filter control.')]),
 g('SW FUNCTION',83,'Job of the FUNC switch on the rear.',[
  i('FUNC SW','VF SEL','VF SEL|SIDE MASK|D.EXT|DOT BY DOT|NONE','VF SEL switches the viewfinder between the VF VIDEO SELECT signal and colour. SIDE MASK, D.EXT (digital extender) and DOT BY DOT turn that function on and off.')]),
 g('INFORMATION',83,'Read-only information.',[I('MPU MODULE SW','Shows the switch settings on the processor board.'),I('WORKING TIME','Shows the total running time of the camera.'),['SUB TIME','---','RESET','Shows running time that you can set back to zero.'],I('VERSION','Shows the software and hardware versions: MPU ROM, D.PROC (PRE), D.PROC (POST), OPT-PULSE, DRIVE&PULSE, MPU and SDI-TRX.')])]},
{n:'MENU (2/4)',groups:[
 g('VIDEO OUTPUT MODE',84,'What each video connector sends out.',[
  i('SDI OUT','CAM','CAM|HD Q-TV','SDI OUT on the front: main picture, or the HD teleprompter picture from the CCU.'),i('MONITOR OUT','MON','MON|SYNC','Q-TV/GL and MON OUT connector: black-and-white HD monitor picture or tri-level sync.'),
  i('MON SDI OUT','VF','VF|MAIN|RETURN|HD Q-TV','MONI-SDI OUT: same as the viewfinder, main picture, return, or HD teleprompter.')]),
 g('BARS MODE',84,'Colour bars.',[i('BARS MODE','---','FULL|MULTI','Ordinary bars or multiformat bars. The factory setting depends on the country.'),i('BARS ON','OFF','ON|OFF','Turns the bars on.')]),
 g('FAN CONTROL',84,'Cooling fans.',[
  i('FAN CONT MODE','AUTO','AUTO|SLOW|QUIET|STOP','AUTO follows the temperature. SLOW runs very slowly for 5 minutes, then goes back to AUTO. QUIET stops the fan until it is about 35°C outside. STOP keeps it off until the inside gets critically hot, and goes back to AUTO at the next power-on.'),
  I('FRONT BOTTOM','Shows the speed of this fan.'),I('BACKWARD BOTTOM','Shows the speed of this fan.'),I('POWER BOX','Shows the speed of this fan.'),I('VF CONT','Shows the speed of this fan.'),I('FAN CONDITION','Shows OK, or NG when a fan has stopped, for FRONT BOTTOM, BACKWARD BOTTOM and POWER BOX.')]),
 g('H PHASE CONTROL',84,'Timing against an outside sync signal.',[i('H PHASE','0.0','-100..+100','Shifts the horizontal timing. Only when the camera works on its own.')]),
 g('TIME SETTING',84,'Clock used for files on the memory card.',[I('TIME','Hours, minutes, seconds.'),I('DATE (YY/MM/DD)','Year, month, day.')]),
 g('MEMORY CARD',84,'Saves settings to the card and loads them again.',[...['ALL DATA','SNAP SHOT','SCENE','REFERENCE','LENS','MENU DATA'].map(n=>I('SAVE: '+n,n=='ALL DATA'?'Saves everything to the card.':`Saves the ${n.toLowerCase()} settings to the card.`)),I('LOAD: ALL DATA','Loads everything.'),I('LOAD: SNAP SHOT','Loads the snapshot files.'),
  i('LOAD: SCENE','---','ALL|SELECT NUMBER','Loads all scene files or one, 1 to 8.'),I('LOAD: REFERENCE','Loads the reference file.'),i('LOAD: LENS','---','ALL|SELECT NUMBER','Loads all lens files or one, 1 to 8.'),i('LOAD: MENU DATA','---','ALL|VF','Loads all menu settings or only those for the viewfinder.')])]},
{n:'MENU (3/4)',groups:[
 g('SCAN FORMAT SELECT',85,'Video format.',[i('SCAN MODE','---','1080I59|1080I50|1080P29SF|1080P25SF','Format of the camera. With a CCU connected it follows the CCU. The factory setting depends on the country.')]),
 g('CPU SYSTEM CONTROL',85,'Working with and without the remote panel.',[i('SEMI SELF MODE','ON','OFF|ON','For using the camera alone after it was adjusted from a remote panel.')]),
 g('AUTO IRIS SET',85,'Automatic exposure.',[
  i('IRIS SET MODE','OFF','OFF|ON','Turns on auto iris setup. The panel cannot adjust the iris meanwhile.'),i('IRIS LEVEL SET','0','-100..+100','Target level. Shoot the registration chart and set the video level to 75%.'),
  i('PEAK RATIO SET','-70','-100..+100','Balance between bright and dark areas. Shoot a gray scale chart and set the level to 100%.'),i('IRIS GAIN','50','1..100','Sensitivity. Higher values can make the iris hunt. Stay at 50 unless that happens.'),
  i('IRIS SPEED','50','1..100','Speed. Higher is faster.'),i('IRIS LIMIT','F22','F22|F20|F18|F16','Smallest opening, so that the iris does not close fully.'),i('LENS ADJUST','OFF','OFF|F2.8|F16','Sends the control voltage of F2.8 or F16 to the lens, for adjusting the lens.')]),
 g('AUTO SETUP MODE',85,'Automatic adjustments.',[
  i('AUTO SETUP','LEVEL','FULL|QUICK|F.QUICK|AWS|ABS|AWB|ABB|LEVEL','Chooses and starts an automatic setup.'),i('FULL AUTO REF','INT','INT|EXT','Reference for the full setup: INT is the factory one, EXT your own.'),
  i('AWB WITH A.IRIS','OFF','ON|OFF','Uses auto iris during white balance. Only when the camera works on its own.'),i('SMOOTH AWB','ON-0.5s',S,'Fades between white balance memories A and B.'),
  i('AWB REFERENCE','ON','ON|OFF','ON aims at the stored reference. OFF matches red and blue to green.'),i('ABS MODE','NORMAL','NORMAL|APS|P ONLY','Automatic black shading: NORMAL, NORMAL followed by peak shading (APS), or only peak shading.'),
  I('CHART SEARCH','Listed without an explanation.'),i('REFERENCE SET','ABB','ABB|AWB|FULL','Stores a new reference. Switch 2 of S11 on the MPU board must be ON meanwhile.')]),
 g('LENS SELECT',85,'Lens files: stored corrections for up to eight lenses.',[
  i('NUMBER','OFF','OFF|'+NO,'Lens file in use.'),i('NAME','(---------)','','Your own name for the file, up to 12 characters.'),i('(LENS NAME)','(---------)','','Shows the name read from a serial lens.'),
  i('EXTENDER','OFF','OFF|ON-1|ON-2','Shows and switches the lens extender.',86),i('AUTO SEL','OFF','OFF|ON','Picks the lens file from the model name in the lens.',86),i('FILE SET','OFF','OFF|MANUAL|AUTO','Makes a new lens file.',[86,88]),
  i('LENS TYPE','OFF','OFF|C.PORTABLE|C.STUDIO|C.FIELD|F.PORTABLE|F.STUDIO|F.FIELD','Canon (C.) or Fujinon (F.) lens, so that zoom tracking detail follows the lens.',86),i('AUTO X0.8 CONV','OFF','OFF|ON','Switches the 0.8x converter in the lens with the output picture shape.',86),i('LENS SERIAL I/F','ON','ON|OFF','Uses the serial connection of the lens.',86)]),
 g('LEVEL ADJUST',86,'Main picture levels.',[i('MASTER GAMMA','0.0','-100..+100','Overall gamma.'),i('MASTER PED','0.0','-100..+100','Overall black level (pedestal).'),i('MASTER FLARE','0.0','-100..+100','Overall flare correction.'),i('DTL GAIN','0.0','-100..+100','Amount of picture detail.'),i('ADJ CLR','READY','READY|PUSH SET→CLR|CANCEL','Undoes the changes made here.')]),
 g('PROCESS MODE',86,'Picture processing.',[
  i('GAMMA TYPE','NORMAL','NORMAL|'+C5,'Gamma curve in use.'),i('SMOOTH STEP GAIN','ON-0.5s',S,'Fades between gain steps.'),i('SMOOTH STEP ECC','ON-0.5s',S,'Fades between colour filter steps.'),i('MATRIX','OFF','OFF|1|2|3','Colour matrix in use.'),
  i('HI-LIGHT DTL','ON','OFF|ON','Adds detail in highlights.'),i(' GAIN','0.0','0..100','Amount of highlight detail.'),i(' LIMIT','0.0','-100..+100','Upper limit of highlight detail.'),
  i('SMOOTH KNEE','TYPE-1','OFF|TYPE1|TYPE2|TYPE3','Compression of highlights: TYPE1 low, TYPE2 medium, TYPE3 high.'),i('DTL V FILTER','OFF','ON|OFF','Less noise, but less vertical sharpness.'),i('LINE MIX','OFF','ON|OFF','Lowers vertical resolution. Only in 1080P29SF and 1080P25SF.')]),
 g('CUSTOM GAMMA DATA',87,'Makes your own gamma curves (easy mode). The manual lists SHUTTER here too.',[
  i('DEFAULT RESET','---','READY|EXECUTE|CANCEL','Goes back to the last saved curve.'),i('SELECT','NORMAL','NORMAL|CINE1|CINE2|'+C5,'Curve to edit.'),i('CURVE TYPE','---','NORMAL|LOG|SPECIAL','Basic shape.'),i('INITIAL GAIN','---','1.0..9.0','Slope near black. Higher is steeper.'),
  i('18% GRAY','---','14.0%..107.0%','Level that 18% gray ends up at.'),i('DYNAMIC RANGE','---','100%..600%','Brightest input the curve accepts.'),i('WHITE LIMIT','---','70%..109%','Where white is clipped.'),i('CAL','OFF','OFF|CAL100%|CAL200%|CAL300%|CAL400%|CAL600%','Test signal for checking the curve.'),
  i('SAVE','---','READY|EXECUTE|CANCEL','Keeps the curve. Without saving, it is lost when you close the menu.'),i('SHUTTER','OFF','OFF|PRESET|VARIABLE','Electronic shutter.'),i('SHUTTER SPEED','1/100','PRESET: 1/100 to 1/2000|VARIABLE: 1/63.4 to 1/1983','Speed of the shutter.'),
  I('GAMMA CURVE COPY','Copies one custom curve to another, CUSTOM1 to 5.'),I('SD MEMORY CARD: SAVE','Saves the curves on a card.'),I('SD MEMORY CARD: LOAD','Loads curves from a card.')]),
 g('PRESET FILE LOAD',87,'Goes back to earlier settings.',[i('FILE SELECT','ENGINEER','ENGINEER|FACTORY','Your saved settings or the factory settings.'),i('LOAD START','READY','READY|START|CANCEL','Starts the reset.')])]},
{n:'MENU (4/4)',groups:[
 g('DIGITAL EXTENDER MODE',87,'Enlarges the picture electronically.',[i('DIGITAL EXTENDER','OFF','OFF|ON','Turns the digital extender on.'),i('MAGNIFICATION','x1.5','x1.5|x2|x3|x4','How much the picture is enlarged.'),i('HEAD SW CONTROL','ENABLE','ENABLE|DISABLE','Lets the MENU SELECT switch on the camera control the digital extender.'),i('PUSH SET SW','ON/OFF','ON/OFF|MAG','What that switch does: only on and off, or also the magnification.')]),
 g('MENU MODE',87,'Opens the engineer pages. The manual does not list what is on them.',[i('ENGINEER MENU','OFF','OFF|ON','Shows the engineer menu. Goes back to OFF when the camera is switched off.')])]}]}
