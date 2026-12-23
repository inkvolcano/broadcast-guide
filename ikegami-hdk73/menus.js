/* HDK-73 camera menu, from the manual's tables on printed pages 81-93.
   Page: {n, groups:[{n, p, what, items:[[name, factory setting, options, explanation, page?, 'info']]}]}
   Options are separated by |. "a..b" is a number range; text after it is the unit, "/x" the step. A leading space in a name marks an indented item. */
{
const LR='BOTH|LEFT|RIGHT',OO='ON|OFF',T='ON-0.3s|ON-0.5s|ON-0.7s|ON-1.0s|ON-1.5s|ON-2.0s|OFF',H='-100..+100',MP='OFF|SMPTE|EBU|BT.709|BT.2020|USER1|USER2';
const lr=(h,p)=>['INCOM1','INCOM2','PGM1','PGM2'].map(s=>[` ${h}: ${s}`,'BOTH',LR,`Which ear of headset ${h.slice(5,6)} gets ${s}.`,p]);
const user=n=>[['DATA SET MODE','OFF',OO,`Turn on to edit colour matrix USER${n} and to be able to choose it in MATRIX PRESET DATA.`],...['R-G','R-B','G-R','G-B','B-R','B-G'].map(s=>[s,'0.0',H,`The ${s} value of matrix USER${n}.`]),['DATA CLEAR','READY','READY|PUSH SET→CLR|CANCEL','Clears this matrix.']];
window.CAM_MENU_PAGE=78;window.CAM_MENU_URL='https://www.ikegami.com/dl/_en/02d0beeaf43ef797b7110f9a360e4a33';
window.CAM_MENUS=[
{n:'MENU (1/4)',groups:[
 {n:'VF DISPLAY',p:81,what:'What is drawn over the viewfinder picture.',items:[
  ['DISPLAY MODE','2','OFF|1|2','OFF shows only warnings. 1 always shows markers, and shows text for 2 seconds when you change something. 2 always shows markers and text.'],
  ['MARKER/CHAR LVL','100','1..100','Brightness of markers and text. Lower is darker.'],
  ['FRAME MARKER','OFF','ON-16:9|ON-14:9|ON-13:9|ON-4:3|OFF','Marks the frame of another picture shape.'],
  ['VF ASPECT','16:9','16:9|4:3','Picture shape of the viewfinder.'],
  ['SIDE MASK','OFF','OFF|ON-4:3|ON-13:9|ON-14:9','Shades the sides that a narrower picture will not show.'],
  [' CONTRAST','50','0..100','Contrast of the side mask.'],
  [' BRIGHT','60','0..100','Brightness of the side mask.'],
  ['SAFETY AREA','ACTION','ACTION|TITLE','Size of the safety marker: 93% of the picture for ACTION, 89% for TITLE.'],
  ['SAFETY MARKER','ON-16:9','ON-4:3|ON-16:9|OFF','Shows the safety marker.'],
  ['CENTER MARKER','TYPE1','TYPE1|TYPE2|TYPE3|OFF','Shows a marker in the middle of the picture.'],
  ['FOCUS INDICATE','ON',OO,'Shows the focus position. Works only with a serial lens.'],
  ['ZOOM INDICATE','ON',OO,'Shows the zoom position. Works only with a serial lens.'],
  ['AUTO VF ASPECT','OFF',OO,'Makes the viewfinder shape follow the down-converter in the base station.'],
  ['ZEBRA1 DETECT','100%','30..109%','Zebra 1, fine stripes, covers everything brighter than this level. Useful for overall exposure.'],
  ['ZEBRA2 IND','OFF',OO,'Turns the second zebra on.'],
  ['ZEBRA2 DETECT','70%','30..109%','Level for zebra 2, thick stripes. Useful for one subject, such as a face.'],
  ['ZEBRA IND LVL','78','1..100','How strongly the stripes show.']]},
 {n:'VF DTL',p:81,what:'Extra edge sharpness in the viewfinder, to help you focus.',items:[
  ['BOOST FREQ','10MHz','10MHz|15MHz|18MHz|18MHzWIDE','How fine the boosted detail is.'],
  ['NOISE SUP','5','0..10','How much noise is removed.'],
  ['VF DTL','35','0..100','Amount of edge sharpness.'],
  ['V FILTER','OFF',OO,'Filter for the viewfinder detail.']]},
 {n:'VF MODE',p:81,what:'Type of viewfinder and what it shows.',items:[
  ['COLOR VF MODE','AUTO','AUTO|ON','AUTO recognises a colour viewfinder. ON always sends it a colour signal.'],
  ['VF VIDEO SELECT','Y','Y|R|G|B|R+G+B|R/G/B','Which part of the picture the viewfinder gets. R/G/B needs a colour viewfinder or COLOR VF MODE on, and is chosen by itself when one is recognised.',[81,83]],
  ['FRONT TALLY','ENABLE','ENABLE|DISABLE','Lets the front tally lamp work.']]},
 {n:'FOCUS ASSIST',p:82,what:'Shows an area with highlighted edges while you focus. Four sets of settings can be stored.',items:[
  ['ASSIST AREA','TRIGGER ON','TRIGGER ON|ALWAYS ON|OFF','When the area appears.'],
  ['TRIGGER','FOCUS','FOCUS|FOCUS/ZOOM|LENS VTR','What makes it appear when ASSIST AREA is TRIGGER ON.'],
  ['AREA ON/OFF SW','NONE','LENS VTR|EXT SW|NONE','Switch that turns the area on and off.'],
  ['VF DOT BY DOT','UNLINK','LINK|UNLINK','Links to a viewfinder that has a dot-by-dot display.'],
  ['FOR RET','ON',OO,'Keeps the area visible on return pictures.'],
  ['ASSIST DATA','NO.1','NO.1|NO.2|NO.3|NO.4','Which stored set is used.'],
  [' SW ACTION','ALTERNATE','ALTERNATE|MOMENTARY','How the lens VTR button works as a trigger.'],
  [' AREA DISP TIME','1.0S','0.0..5.0S/0.5','How long the area stays after the trigger.'],
  [' AREA SIZE','15','1..100','Size of the area; 100 is the whole screen. Factory setting is 15 in sets 1 to 3 and 100 in set 4.'],
  [' AREA LEVEL','60%','25..100%','Picture level in the area. Factory setting is 60% in sets 1 to 3 and 100% in set 4.'],
  [' AREA COLOR','MONO','MONO|COLOR|NEGA','Black and white, colour or negative. Factory setting is MONO in sets 1 and 2, COLOR in sets 3 and 4.'],
  [' AREA MARKER','OFF',OO,'Draws a frame round the area.'],
  [' EDGE BOOST LEVEL','55','1..100','How strongly edges are highlighted.'],
  [' EDGE COLOR','MONO','MONO|CYAN|MAGENTA|YELLOW|GREEN|RED|BLUE','Colour of the edges. Factory setting is MONO, YELLOW, GREEN and YELLOW in sets 1 to 4.'],
  [' STORE DATA','---','NO.1|NO.2|NO.3|NO.4','Stores these settings over the set you choose.']]},
 {n:'MIC GAIN CONTROL',p:82,what:'Input level of the two microphone connectors.',items:[1,2].flatMap(n=>[
  [`MIC${n} STEP`,'-40dB','+4dB|0dB|-10dB|-20dB|-30dB|-40dB|-50dB|-60dB',`Gain of MIC-${n} in steps.`],
  [`MIC${n} FINE`,'0','-100..100',`Fine gain of MIC-${n}: the full range is about 8 dB down to 8 dB up.`]])},
 {n:'RETURN SELECT MODE',p:82,what:'What the return buttons do.',items:[
  ['RET-2/MIC SEL','RET-2','RET-2|MIC','Job of the RET-2/MIC buttons.'],
  ['VTR SW SEL','RET-2','RET-2|MIC|FOCUS ASST','Job of the VTR button on the lens. It is fixed to FOCUS ASST when that button is the focus assist trigger.'],
  ['RET PRIORITY','NOTHING','NOTHING|RET-1|RET-2','Which return picture goes to MON SDI when the viewfinder shows none. NOTHING keeps the last one.']]},
 {n:'FILTER SERVO MODE',p:82,what:'How the filters move.',items:[['SERVO CONT','SERVO','SERVO|MANUAL','Automatic or manual filter control.']]},
 {n:'SW FUNCTION',p:83,what:'Other jobs for the buttons on top of the handle.',items:[
  ['RET-1 (HANDLE)','RET-1','RET-1|ZOOM-|FOCUS-|NONE','Job of RET-1 on the handle. Zoom and focus need a serial lens.'],
  ['RET-2 (HANDLE)','RET-2','RET-2|ZOOM+|FOCUS+|NONE','Job of RET-2/MIC on the handle. Zoom and focus need a serial lens.'],
  ['ZOOM SPEED','15','0..100','Zoom speed from the handle. Higher is faster.'],
  ['FOCUS SPEED','15','0..100','Focus speed from the handle. Higher is faster.']]},
 {n:'INFORMATION',p:83,what:'Read-only information.',items:[
  ['MPU MODULE SW','---','','Shows the switch settings on the processor board.'],
  ['WORKING TIME','---','','Shows the total running time of the camera.'],
  ['SUB TIME','---','RESET','Shows running time that you can set back to zero.'],
  ['VERSION','---','','Shows the software and hardware versions: MPU ROM, D.PROC (PRE), D.PROC (POST), DRIVE PULSE, MPU and SDI-TRX.']]}]},
{n:'MENU (2/4)',groups:[
 {n:'VIDEO OUTPUT MODE',p:84,what:'What each video connector sends out.',items:[
  ['SDI OUT','ON',OO,'Turns HD SDI OUT on.'],
  ['MON SDI OUT','VF','VF|MAIN|RETURN|OFF','Picture on MON SDI: same as the viewfinder, main picture or return.'],
  ['MON ANA OUT','MON','MON|SYNC','Analog monitor picture or tri-level sync.'],
  ['Q-TV ANA OUT','Q-TV1','Q-TV1|Q-TV2|VBS|OFF','Signal on the Q-TV connector. VBS is the main picture, down-converted.'],
  ['AUX ANA OUT','VBS','VBS|Q-TV1|Q-TV2|OFF','Signal on AUX OUT.'],
  ['VBS ASPECT','SQUEEZE','SQUEEZE|LETTER BOX|SIDE CROP','How the wide picture fits the down-converted output.']]},
 {n:'MID/HIGH GAIN MODE',p:84,what:'Values behind the M and H positions of GAIN SELECT.',items:[
  ['MID GAIN','-3dB','-6dB|-3dB|+3dB|+6dB|+9dB|+12dB','Gain in position M.',[16,84]],
  ['HIGH GAIN','+6dB','-3dB|+3dB|+6dB|+9dB|+12dB|+18dB','Gain in position H.',[16,84]]]},
 {n:'BATTERY WARNING',p:84,what:'When the camera warns about low voltage.',items:[['BATT WARN VOLT','11.0V','10.5..13.5V','Warns below this voltage.']]},
 {n:'BARS MODE',p:84,what:'Colour bars.',items:[
  ['BARS MODE','---','FULL|MULTI','Ordinary bars or multiformat bars. The factory setting depends on the country.'],
  ['BARS ON','OFF',OO,'Turns the bars on.']]},
 {n:'FAN CONTROL',p:84,what:'Cooling fan.',items:[
  ['FAN CONT MODE','AUTO','AUTO|SLOW|QUIET|STOP','AUTO follows the temperature. SLOW runs very slowly for 5 minutes. QUIET stops the fan until about 35°C outside. STOP keeps it off until the camera gets critically hot, and goes back to AUTO at the next power-on. The case can get hotter than usual in QUIET and STOP.'],
  ['HEAD TOP','---','','Shows the speed of the fan in the camera head.'],
  ['ADAPTOR','---','','Shows the speed of the fan in the adapter.'],
  ['VF CONT','---','','Shows whether the viewfinder fan is slow or fast.'],
  ['FAN CONDITION','---','','Shows OK, or NG when a fan has stopped.']]},
 {n:'H PHASE CONTROL',p:84,what:'Timing against an outside sync signal.',items:[['H PHASE','0.0',H,'Shifts the horizontal timing. Only without a base station.']]},
 {n:'TIME SETTING',p:84,what:'Clock used for files on the memory card.',items:[['TIME','---','','Hours, minutes, seconds.'],['DATE (YY/MM/DD)','---','','Year, month, day.']]},
 {n:'MEMORY CARD',p:85,what:'Saves settings to the card and loads them again.',items:[
  ...['ALL DATA','SNAP SHOT','SCENE','REFERENCE','LENS','MENU DATA'].map(s=>[`SAVE: ${s}`,'---','',s=='ALL DATA'?'Saves everything to the card.':`Saves ${s.toLowerCase()} to the card.`,[85,100]]),
  ['LOAD: ALL DATA','---','','Loads everything.',[85,100]],['LOAD: SNAP SHOT','---','','Loads the snapshot files.',[85,100]],
  ['LOAD: SCENE','---','ALL|SELECT NUMBER','Loads all scene files or one of the eight.',[85,100]],['LOAD: REFERENCE','---','','Loads the reference file.',[85,100]],
  ['LOAD: LENS','---','ALL|SELECT NUMBER','Loads all lens files or one of the eight.',[85,100]],['LOAD: MENU DATA','---','ALL|VF','Loads all menu settings or only the viewfinder ones.',[85,100]]]}]},
{n:'MENU (3/4)',groups:[
 {n:'SCAN FORMAT SELECT',p:86,what:'Video format.',items:[['SCAN MODE','---','1080I59|720P59|1080I50|720P50','Format of the camera. On a base station it follows the base station. The factory setting depends on the country.']]},
 {n:'CPU SYSTEM CONTROL',p:86,what:'Who has control: camera or panel.',items:[
  ['SEMI SELF MODE','ON',OO,'ON keeps the control panel settings after the panel is unplugged. OFF goes back to the settings on the camera.'],
  ['SEMI REMOTE MODE','OFF',OO,'ON lets you use GAIN, AWB and SHUTT/SUP-V on the camera while it is on a base station.']]},
 {n:'AUTO IRIS SET',p:86,what:'Automatic exposure.',items:[
  ['IRIS SET MODE','OFF',OO,'Turns on auto iris setup. The panel cannot adjust the iris meanwhile.'],
  ['IRIS LEVEL SET','0',H,'Target level. Shoot the registration chart and set the video level to 75%.'],
  ['PEAK RATIO SET','-70',H,'Balance between bright and dark areas. Shoot a gray scale chart and set the level to 100%.'],
  ['IRIS GAIN','50','1..100','Sensitivity. Higher values can make the iris hunt; stay at 50 unless that happens.'],
  ['IRIS SPEED','50','1..100','Speed. Higher is faster.'],
  ['IRIS LIMIT','F22','F22|F20|F18|F16','Smallest opening that auto iris may use.'],
  ['LENS ADJUST','OFF','F16|F2.8|OFF','Sends the lens a fixed iris voltage for adjustment.']]},
 {n:'AWB/ABB MODE',p:86,what:'Automatic white and black balance.',items:[
  ['AWB WITH A.IRIS','OFF',OO,'Uses auto iris during white balance. Only without a base station.'],
  ['SMOOTH AWB','ON-0.5s',T,'Fades between white balance memories A and B.'],
  ['AWB REFERENCE','ON',OO,'ON aims at the stored reference. OFF matches red and blue to green.'],
  ['REFERENCE SET','ABB','ABB|AWB','Makes the reference values. From the menu this needs a switch inside the camera to be changed first, with the power off.',[86,88]],
  ['AUTO WHITE SHADING','---','SET→START','Evens out white across the picture. Shoot an evenly lit white surface.']]},
 {n:'LENS SELECT',p:87,what:'Lens files: stored corrections for up to eight lenses.',items:[
  ['NUMBER','OFF','OFF|NO.1|NO.2|NO.3|NO.4|NO.5|NO.6|NO.7|NO.8','Lens file in use.'],
  ['NAME','(---------)','','Your own name for the file, up to 12 characters.'],
  ['(LENS NAME)','(---------)','','Shows the name read from a serial lens.'],
  ['EXTENDER','OFF','','Shows the state of the lens extender: ON-1, ON-2, ON-3, x0.8 CONV or OFF.'],
  ['AUTO SEL','OFF',OO,'Picks the lens file from the model name in the lens.'],
  ['FILE SET','OFF','MANUAL|AUTO|OFF','Makes a new lens file.',[87,94]],
  ['LENS TYPE','OFF','C.PORTABLE|C.STUDIO|C.FIELD|F.PORTABLE|F.STUDIO|F.FIELD|OFF','Matches detail to the zoom. C is Canon and F is Fujinon.'],
  ['AUTO x0.8 CONV','OFF',OO,'Switches the lens ratio converter together with the down-converter.'],
  ['LENS SERIAL I/F','ON',OO,'Uses the serial link to the lens.']]},
 {n:'LEVEL ADJUST',p:87,what:'Main picture levels.',items:[
  ['MASTER GAMMA','0.0',H,'Overall gamma.'],['MASTER PED','0.0',H,'Overall black level (pedestal).'],['MASTER FLARE','0.0',H,'Overall flare correction.'],['DTL GAIN','0.0',H,'Amount of picture detail.'],
  ['ADJ CLR','READY','READY|PUSH SET→CLR|CANCEL','Undoes the changes made here.']]},
 {n:'PROCESS MODE',p:[87,88],what:'Picture processing.',items:[
  ['GAMMA TYPE','NORMAL','NORMAL|CUSTOM 1|CUSTOM 2|CUSTOM 3|CUSTOM 4|CUSTOM 5','Gamma curve in use.',87],
  ['SMOOTH STEP GAIN','ON-0.5s',T,'Fades between gain steps.',87],['SMOOTH STEP ECC','ON-0.5s',T,'Fades between colour filter steps.',87],
  ['MATRIX','OFF','1|2|3|OFF','Colour matrix in use.',87],['ADVANCED MATRIX','OFF',OO,'Turns the advanced matrix on.',87],
  ['HI-LIGHT DTL','OFF',OO,'Adds detail in highlights.',88],[' GAIN','0.0','0..100','Amount of highlight detail.',88],[' LIMIT','0.0',H,'Upper limit of highlight detail.',88],
  ['SMOOTH KNEE','TYPE2','TYPE1|TYPE2|TYPE3|OFF','How strongly bright areas are compressed: low, medium or high.',88],
  ['DTL V FILTER','OFF',OO,'Less noise, but less vertical resolution.',88],['NR MODE','OFF','OFF|LOW|HIGH','Noise reduction.',88]]},
 {n:'CUSTOM GAMMA DATA',p:88,what:'Makes your own gamma curves. The manual lists SHUTTER here too.',items:[
  ['DEFAULT RESET','---','EXECUTE|CANCEL','Goes back to the last saved curve.'],['SELECT','NORMAL','NORMAL|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5','Curve to edit.'],['CURVE TYPE','---','NORMAL|LOG|SPECIAL','Basic shape.'],
  ['INITIAL GAIN','---','1.0..9.0/0.1','Slope near black. Higher is steeper.'],['18% GRAY','---','14.0..107.0%/0.1','Level that 18% gray ends up at.'],['DYNAMIC RANGE','---','100..600%','Brightest input the curve accepts.'],['WHITE LIMIT','---','70..109%','White clip after gamma.'],
  ['CAL','OFF','OFF|CAL100%|CAL200%|CAL300%|CAL400%|CAL600%','Test signal for checking the curve.'],['SAVE','---','EXECUTE|CANCEL','Saves the curve. Without it the curve is lost when you leave the menu.'],
  ['SHUTTER','OFF','OFF|PRESET|VARIABLE','Turns the electronic shutter on.'],['SHUTTER SPEED','1/100','1/100|1/120|1/250|1/500|1/1000|1/2000','Preset speeds. With VARIABLE you can set 1/60 to 1/9633 at 59.94 Hz, or 1/50 to 1/8306 at 50 Hz.',[72,88]],
  ['GAMMA CURVE COPY','---','','Copies one custom curve to another.'],['SD MEMORY CARD','---','SAVE|LOAD','Saves or loads custom gamma on the card.']]},
 {n:'PRESET FILE LOAD',p:88,what:'Goes back to earlier settings.',items:[
  ['FILE SELECT','ENGINEER','ENGINEER|FACTORY','Your saved settings or the factory settings.'],['LOAD START','READY','READY|START|CANCEL','Starts the reset.']]}]},
{n:'MENU (4/4)',groups:[
 {n:'INCOM SETUP',p:89,what:'What you hear in each headset, and what the side controls act on.',items:[...lr('INCOM1 L/R CH'),...lr('INCOM2 L/R CH'),
  ['PGM FRONT VR','PGM1','PGM1|PGM2','Programme sound controlled by the PGM knob on the side.'],['FRONT MIC ON SEL','SW SEL','SW SEL|INC1|INC2','Intercom line opened by the MIC button on the side.']]},
 {n:'MENU MODE',p:89,what:'Opens the engineer pages.',items:[['ENGINEER MENU','OFF','OFF|ON','Shows the ENGINEER pages. Goes back to OFF when the camera is switched off.']]}]},
{n:'ENGINEER (1/2)',eng:1,groups:[
 {n:'FIBER SINGLE MODE CONT',p:90,what:'Runs the camera from local power through the adapter while it is on a base station.',items:[['SINGLE MODE','OFF',OO,'Switches to single fiber mode.']]},
 {n:'CAMERA ID SETUP',p:90,what:'Camera number.',items:[['PROGRAM NO.','1','OFF|1..99','Camera number for the programme. Shared with the control panel.'],['ID NO','1','1..40','Number that the base station detects.'],['DIMMER','OFF',OO,'Dims the number lights on the camera.']]},
 {n:'MATRIX PRESET DATA',p:90,what:'Which colour matrix sits behind MATRIX 1, 2 and 3.',items:[['MATRIX 1','SMPTE',MP,'Matrix behind number 1. USER1 and USER2 need DATA SET MODE on.'],['MATRIX 2','EBU',MP,'Matrix behind number 2.'],['MATRIX 3','BT.709',MP,'Matrix behind number 3.']]},
 {n:'MATRIX USER1 DATA SET',p:90,what:'Your own colour matrix 1.',items:user(1)},
 {n:'MATRIX USER2 DATA SET',p:90,what:'Your own colour matrix 2.',items:user(2)},
 {n:'INCOM SETUP (ENG)',p:91,what:'Headset and earphone setup.',items:[...[1,2].flatMap(n=>[[`INCOM${n}`,'CARBON','CARBON|DYNAMIC',`Microphone type of headset ${n}.`],[`INCOM${n} POWER`,'ON',OO,`Power for the microphone of headset ${n}. Always on with CARBON.`],[`INCOM${n} GAIN`,'NORMAL','NORMAL|HI',`Microphone gain of headset ${n}.`]]),
  ...lr('INCOM1 L/R CH'),...lr('INCOM2 L/R CH'),['EARPHONE: INCOM1','ON',OO,'Sends intercom 1 to the EARPHONE jack.'],['EARPHONE: INCOM2','OFF',OO,'Sends intercom 2 to the EARPHONE jack.'],['EARPHONE: PGM SELECT','OFF','INC1|INC2|OFF','Sends programme sound to the EARPHONE jack, with the PGM knobs of the headset you pick as volume.']]}]},
{n:'ENGINEER (2/2)',eng:1,groups:[
 {n:'PROCESS ENABLE',p:93,what:'What the control panel may change.',items:[...['COLOR CORR','CUSTOM COL1','CUSTOM COL2'].map(s=>[s,'ENABLE','ENABLE|DISABLE',`Lets the panel control ${s}.`]),['PROGRAM UPDATE','ENABLE','ENABLE|DISABLE','Lets the panel update the camera software.']]},
 {n:'VF CONT',p:93,what:'Viewfinder control.',items:[['RETURN ON CONT','ON',OO,'Tells the viewfinder when a return picture is showing. Zoom-linked peaking then stops during returns.']]},
 {n:'HD SDI TRUNK SETTING',p:93,what:'Needs the FA-97A adapter.',items:[['EMB .AUDIO OUT','---',OO,'Adds embedded audio to the HD-SDI trunk signal. Only with the FA-97A.']]},
 {n:'HD SDI OUT',p:93,what:'Colour bandwidth of HD-SDI.',items:[['COLOR FILTER','LPF4','LPF1|LPF2|LPF3|LPF4','Bandwidth of the colour signal.']]},
 {n:'OPTICAL ABERRATION CORR.',p:93,what:'Corrects lens errors, using data from a serial lens.',items:[['CORRECTION','ENABLE','ENABLE|DISABLE','Turns the correction on.'],['CORR. LEVEL','0','-10..10','Amount of correction.'],['OAC GUIDE MARK','ON',OO,'Warns in the viewfinder when the lens data does not arrive properly.']]},
 {n:'VIDEO MAINTENANCE MODE',p:93,what:'Teleprompter link.',items:[['Q-TV MODE(50Hz)','9MHz x 1ch','6MHz x 2ch|4.5MHz x 2ch|9MHz x 1ch','Q-TV channels at 50 Hz. At 59.94 Hz it is always one channel.']]},
 {n:'PROGRAM UPDATE',p:93,what:'Software update.',items:[['FILE SELECT','---','','Updates all camera programs.']]}]}];
}
