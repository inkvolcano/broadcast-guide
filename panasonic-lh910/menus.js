/* Panasonic BT-LH910: every menu and setting, from pages 24 to 63 of the operating instructions (VQT3N15-2).
   Field: n name on the screen, o choices or r [lowest, highest], d factory value (area NTSC), w what it does (own words), s indented, sub opens another page, act asks yes or no, show only shown, c text of the choices, p page. */
(()=>{
const o=(n,l,d,w,x)=>({n,o:l.split('|'),d,w,...x}),r=(n,a,b,d,w,x)=>({n,r:[a,b],d,w,...x}),sub=(n,to,w,x)=>({n,sub:to,w,...x}),act=(n,w,x)=>({n,act:1,w,...x}),S={s:1},OO='OFF|ON',
 AREA='95%|93%|90%|88%|80%',GM='4:3|13:9|14:9|CNSCO 2.39|CNSCO 2.35|2:1|VISTA|'+['16:9','4:3'].map(a=>['95%','93%','90%','88%','80%','USER'].map(s=>`${s}(${a})`).join('|')).join('|'),
 FN='HV DELAY|BLUE ONLY|GAMMA SELECT|SD ASPECT|SCAN|SUB WINDOW|WFM/VECTOR|MARKER|WHITE BALANCE|PIXEL TO PIXEL|PIXEL POSITION|FOCUS-IN-RED|ZEBRA|REAR TALLY|LEVEL METER|CROSS HATCH|MONO|BLACK MODE|TIME CODE|CLOSED CAPTION|UNDEF',
 GPI='UNDEF|MARKER1 ON/OFF|MARKER2 ON/OFF|MARKER BACK HALF|MARKER BACK BLACK|CENTER MARKER|INPUT SEL. VIDEO|INPUT SEL. SDI1|INPUT SEL. SDI2|INPUT SEL. HDMI|INPUT SEL. YPBPR|INPUT SEL. VF|INPUT SEL. INT SG|SD ASPECT|SCAN|R-TALLY|G-TALLY|MONO|GAMMA SEL. FILM|GAMMA SEL. STDIO/PST|PIXEL TO PIXEL|FOCUS-IN-RED|REMOTE STANDBY',
 US='USER5|USER4|USER3|USER2|USER1',inp=n=>o(n,OO,'ON',`Off takes ${n} out of the round of the INPUT button. One of the seven inputs must stay on.`,{p:48});
window.LH910_FN=FN.split('|');
window.LH910_MENUS=[
{id:'MARKER',p:25,w:'Frame lines, safe areas, the centre cross and the grid over the picture.',f:[
 o('MARKER',OO,'OFF','Master switch of the frame lines.',{p:25}),
 o('16:9','OFF|4:3|13:9|14:9|CNSCO 2.39|CNSCO 2.35|2:1|VISTA|'+AREA+'|USER','4:3','Marker for a 16:9 picture: another picture shape, or a safe area. USER is an area from 80 to 100 %.',{s:1,p:[25,28],k:'aspect ratio safe area title safe action safe letterbox cinemascope'}),
 o('4:3','OFF|'+AREA+'|USER','OFF','Safe area for a 4:3 picture. It can be on together with the 16:9 marker.',{s:1,p:[26,29],k:'safe area'}),
 o('BACK','NORMAL|HALF|BLACK','NORMAL','Brightness of the picture outside the marker: unchanged, half, or black.',{s:1,p:26,k:'shade mask dim outside'}),
 o('CENTER',OO,'OFF','Cross in the middle of the picture.',{s:1,p:[26,29],k:'centre cross'}),
 o('GPI MARKER1',GM,'95%(16:9)','The marker that the GPI function MARKER1 ON/OFF shows.',{p:27}),
 o('GPI MARKER2',GM,'95%(16:9)','The marker that the GPI function MARKER2 ON/OFF shows.',{p:27}),
 o('MARKER TYPE','TYPE 1|TYPE 2','TYPE 1','Size of the markers: TYPE 1 as on earlier monitors, TYPE 2 as in Panasonic camera recorders.',{p:27}),
 o('CROSS HATCH','HIGH|LOW|OFF','OFF','A grid over the picture, bright or dim.',{p:[27,45],k:'grid lines level horizon'}),
 o('SIZE','80|40','80','Distance between the lines of the grid, in dots and lines.',{s:1,p:27,k:'grid size'})]},
{id:'VIDEO CONFIG',p:30,w:'Gamma, colour temperature, sharpness and picture shape.',f:[
 o('GAMMA SELECT','STANDARD|FILM|STDIO/PST','STDIO/PST','Brightness curve. FILM is for film-like recordings and shows FILM in the status. STDIO/PST comes close to a tube monitor, for studio and post-production.',{p:30,k:'cine gamma crt log lut'}),
 o('FILM GAMMA','VARICAM|OTHER','VARICAM','Which film curve FILM uses.',{p:30}),
 {n:'COLOR TEMP.',o:['USER','D93','D65','D56','VAR1','VAR2','VAR3'],d:'D65',w:'Colour of white: D93 is 9300 K, D65 is 6500 K and D56 is 5600 K. USER has 64 steps from 3000 to 9300 K. VAR1 to VAR3 open the white balance page.',p:[30,32],k:'white balance kelvin d65 warm cool tint'},
 o('SHARPNESS MODE','HIGH|LOW','HIGH','Width of the sharpened edge: HIGH is narrow, LOW is wide. The factory value is HIGH for HD, and LOW for SD and VIDEO.',{p:31}),
 r('SHARPNESS H',0,30,0,'Sharpness from left to right. While you change it, only this line stays, low on the screen.',{p:[19,31],k:'detail'}),
 r('SHARPNESS V',0,30,0,'Sharpness from top to bottom. While you change it, only this line stays, low on the screen.',{p:[19,31],k:'detail'}),
 o('I-P MODE','MODE2|MODE1','MODE1','How interlaced pictures are made whole. MODE1 uses more fields and keeps the delay within one field. MODE2 works inside each field: better for fast movement and to judge interlace.',{p:31,k:'deinterlace delay'}),
 o('MONO',OO,'OFF','Black and white picture.',{p:31,k:'monochrome black and white grey'}),
 o('ANAMO',OO,'OFF','Corrects the stretched picture of an anamorphic lens, with HD-SDI input.',{p:31,k:'anamorphic desqueeze'}),
 o('SD ASPECT','4:3|16:9','4:3','Picture shape of SD signals.',{p:31,k:'aspect ratio widescreen'}),
 o('SCAN','NORMAL|UNDER','NORMAL','UNDER shows the whole picture with its edges.',{p:31,k:'underscan overscan edges'})]},
{id:'WHITE BALANCE',t:'WHITE BALANCE VAR1',p:32,from:'VIDEO CONFIG',w:'Own white balance, with its own values for VAR1, VAR2 and VAR3.',f:[
 o('COLOR TEMP.','USER|D93|D65|D56','D65','The colour temperature to start from. After a change the monitor asks if the gains and biases may go back to it.',{p:32}),
 act('GAIN','Press ENTER to set the bright parts of red, green and blue with knobs 1, 2 and 3 while you look at the picture.',{wb:'GAIN',p:[32,33],k:'white balance red green blue'}),
 {n:'RED',show:1,s:1,w:'Gain of red, 0 to 1023. The factory adjusts it for each monitor.',p:32,key:'GR'},{n:'GREEN',show:1,s:1,w:'Gain of green, 0 to 1023. The factory adjusts it for each monitor.',p:32,key:'GG'},{n:'BLUE',show:1,s:1,w:'Gain of blue, 0 to 1023. The factory adjusts it for each monitor.',p:32,key:'GB'},
 act('BIAS','Press ENTER to set the dark parts of red, green and blue with knobs 1, 2 and 3.',{wb:'BIAS',p:[32,33],k:'white balance black'}),
 {n:'RED',show:1,s:1,w:'Bias of red, -512 to 511.',d:0,p:32,key:'BR'},{n:'GREEN',show:1,s:1,w:'Bias of green, -512 to 511.',d:0,p:32,key:'BG'},{n:'BLUE',show:1,s:1,w:'Bias of blue, -512 to 511.',d:0,p:32,key:'BB'},
 act('RESET','Puts the gains and biases back to the values of the chosen COLOR TEMP.',{p:32})]},
{id:'SYSTEM CONFIG',p:34,w:'The menu itself, battery warning, stored settings, colour space, calibration and area.',f:[
 o('SUB WINDOW','FULL|PART','FULL','How the split screen shows its two pictures: whole and smaller, or only the middle at its real size.',{p:[34,42],k:'split screen compare'}),
 o('MENU POSITION','CENTER|LB|RB|RT|LT','CENTER','Place of the menu: middle, left or right bottom (LB, RB), right or left top (RT, LT).',{p:34}),
 o('STATUS DISPLAY','CONTINUE|3SEC OFF|OFF','3SEC OFF','The line with input and format: always, 3 seconds after a change, or never.',{p:[18,34],k:'format input text'}),
 o('BATTERY REMAIN',OO,'OFF','Shows the supply voltage and, with an Anton/Bauer battery that tells it, the charge.',{p:[18,21,34],k:'battery level voltage'}),
 o('WARNING VOLTAGE','TYPE1|TYPE2','TYPE1','Voltage at which the warning starts to flash: about 11.3 V (TYPE1, for a mains supply) or 13.3 V (TYPE2, for a battery). BATTERY REMAIN must be on.',{p:34}),
 o('SETUP LOAD',US+'|FACTORY','FACTORY','Loads stored settings, or the factory settings.',{ask:1,p:[23,34],k:'preset recall factory reset'}),
 o('SETUP SAVE',US,'USER1','Stores the menu settings and the knobs in one of five places.',{ask:1,p:[23,34],k:'preset store'}),
 o('POWER ON SETUP',US+'|FACTORY|LAST','LAST','The settings at switch-on: a stored place, the factory settings, or as you left it.',{p:34}),
 o('COLOR SPACE','SMPTE-C|EBU|ITU-709','SMPTE-C','Colour standard. The factory value follows the area: SMPTE-C for NTSC, EBU for NTSC (J) and PAL.',{p:[8,35],k:'rec 709 gamut'}),
 o('POWER SAVE MODE',OO,'OFF','Dims the backlight after 60 seconds without a signal.',{p:35,k:'eco standby'}),
 sub('CALIBRATION','CALIBRATION','Opens the page to calibrate with a colour analyzer.',{p:[35,36],k:'calibrate probe ca-210 ca-310'}),
 o('AREA SETTING','NTSC|NTSC (J)|PAL','NTSC','Area of use. It sets the factory values of COLOR SPACE and HEAD ROOM.',{ask:1,p:[8,35],k:'pal 50 hz region'})]},
{id:'CALIBRATION',p:36,from:'SYSTEM CONFIG',w:'Measures the panel with a Konica Minolta CA-210 or CA-310 on the SERIAL socket.',f:[
 act('AUTO CALIBRATION','Asks yes or no and then runs. The screen shows EXECUTING, and COMPLETE or INCOMPLETE at the end. Let the monitor warm up for an hour and work in the dark. Switch it off and on afterwards.',{ask:1,p:[35,36]}),
 act('RESET','Puts the calibration back to the factory data. Switch the monitor off and on afterwards.',{ask:1,p:[36,37]})]},
{id:'VF CONFIG',p:37,w:'What the monitor does as the viewfinder of a camera.',f:[
 o('VF CONTROL','VF-CH|ALL-CH','VF-CH','Tally, zebra and the camera’s warning mark work with the VF input only, or with every input.',{p:37}),
 o('REAR TALLY',OO,'ON','Lets the red lamps on the rear follow the tally.',{p:37,k:'tally lamp back off'}),
 o('ZEBRA',OO,'ON','Tells the camera to show zebra stripes or not.',{p:37,k:'zebra exposure'})]},
{id:'FUNCTION',p:38,w:'What the three FUNCTION buttons do.',f:[
 o('FUNCTION1',FN,'WFM/VECTOR','Job of FUNCTION1 (∨).',{p:[38,39],k:'assign user button waveform'}),o('FUNCTION2',FN,'PIXEL TO PIXEL','Job of FUNCTION2 (∧).',{p:[38,39],k:'assign user button'}),o('FUNCTION3',FN,'FOCUS-IN-RED','Job of FUNCTION3 (ENTER). In 3D assist mode it is always 2D ADJUST.',{p:[38,39],k:'assign user button peaking'}),
 o('FUNCTION DISPLAY','OFF|ON1|ON2','ON1','ON1 shows the three names and does the job at once. ON2 shows them first; the second press does the job. OFF hides them.',{p:39})]},
{id:'GPI',p:47,w:'What the contacts on the GPI socket do.',f:[
 o('GPI CONTROL','DISABLE|ENABLE','DISABLE','Switches the GPI contacts on.',{p:47,k:'tally remote contact'}),
 ...[1,2,3,4,5,6,7,8].map(i=>o('GPI'+i,GPI,'UNDEF',`Job of pin ${i<5?i:i+1}. The job runs when the pin is connected to pin 5 (GND).`,{p:[47,62,63],k:'tally remote contact closure'}))]},
{id:'INPUT SELECT',p:48,w:'Which inputs the INPUT button passes, and how the analogue inputs are read.',f:[
 inp('VIDEO'),o('FORMAT','AUTO|NTSC|PAL','AUTO','Colour system of the VIDEO input. Choose one by hand when noise disturbs the picture.',{s:1,p:48}),o('NTSC SETUP','75|00','75','Black level of NTSC: 75 for a signal with 7.5 % setup, 00 for one without.',{s:1,p:48,k:'black level pedestal ire'}),
 inp('SDI1'),inp('SDI2'),inp('HDMI'),inp('YPBPR'),o('COMPONENT LEVEL','SMPTE|B75|B00','SMPTE','Level of the component input: SMPTE, or Betacam with (B75) or without (B00) setup.',{s:1,p:48}),
 inp('VF'),o('VIDEO/YPBPR','VIDEO|YPBPR','YPBPR','Signal that the camera sends over the viewfinder cable.',{s:1,p:48}),o('SIGNAL TYPE','HD|SD','HD','HD or SD from the camera.',{s:1,p:48}),inp('INT SG')]},
{id:'AUDIO',p:49,w:'Sound on the headphones and the level meter in the picture.',f:[
 o('SELECT L','CH1|CH2|CH3|CH4|CH5|CH6|CH7|CH8','CH1','Sound channel for the left ear. HDMI always gives channel 1.',{p:49,k:'headphones audio channel'}),o('SELECT R','CH1|CH2|CH3|CH4|CH5|CH6|CH7|CH8','CH2','Sound channel for the right ear. HDMI always gives channel 2.',{p:49,k:'headphones audio channel'}),
 o('LEVEL METER',OO,'OFF','Shows the sound level at the top of the picture.',{p:[20,49],k:'audio meter vu'}),o('CH SELECT','8CH|4CH|2CH','8CH','Number of channels on the meter. HDMI shows 2, SD-SDI at most 4.',{s:1,p:49}),
 o('POINT LINE',OO,'ON','Line at 0 dB on the meter.',{s:1,p:49}),o('CH INFO.',OO,'ON','Channel numbers beside the meter.',{s:1,p:49}),o('HEAD ROOM','12dB|18dB|20dB','20dB','Place of the reference point on the meter. The factory value is 20 dB, or 18 dB for the PAL area.',{s:1,p:[8,49]})]},
{id:'DISPLAY SETUP',p:50,w:'Waveform, vectorscope, time code and subtitles in the picture.',f:[
 o('WFM/VECTOR','OFF|WFM Y|WFM R|WFM G|WFM B|VECTOR','OFF','Waveform of the brightness or of one colour, or the vectorscope. The vectorscope works with SDI only.',{p:[43,50],k:'waveform monitor vectorscope exposure scope'}),
 o('POSITION','LB|RB|RT|LT','RB','Corner of the picture for the scope.',{s:1,p:50}),o('VECTOR MODE','×8|×4|×2|×2S|×1','×1','Enlarges the vectorscope. ×2S enlarges only the trace.',{s:1,p:50}),o('VECTOR SCALE','100%|75%','100%','Scale for 100 % or 75 % colour bars.',{s:1,p:50}),
 o('TIME CODE',OO,'OFF','Shows the time code, with HD-SDI.',{p:[20,50],k:'timecode ltc'}),o('MODE SELECT','LTC|VITC|LUB|VUB','LTC','LTC or VITC time code, or their user bits (LUB, VUB).',{s:1,p:[20,50]}),
 o('CLOSED CAPTION',OO,'OFF','Shows the subtitles in the signal, with SDI and VIDEO.',{p:[21,50,73],k:'subtitles cc'}),o('CC TYPE','CEA-608|CEA-708','CEA-708','Subtitle standard.',{s:1,p:50}),o('CAPTION CHANNEL','CC4|CC3|CC2|CC1','CC1','Subtitle channel for CEA-608.',{s:1,p:50}),o('CAPTION SERVICE','SRV6|SRV5|SRV4|SRV3|SRV2|SRV1','SRV1','Subtitle service for CEA-708.',{s:1,p:50})]},
{id:'CONTROL',p:51,w:'Locks the front of the monitor for remote control.',f:[
 o('CONTROL','LOCAL|REMOTE','LOCAL','REMOTE locks the front and shows a key. You can still open the menu, but only this page works.',{p:51,k:'lock key buttons do not work'}),
 o('LOCAL ENABLE','DISABLE|INPUT','DISABLE','What still works in the lock: nothing, or the INPUT button and the volume knob. It can be set with REMOTE only.',{s:1,p:51,k:'lock'})]},
{id:'HOURS METER',p:51,w:'How long the monitor has been used.',f:[
 {n:'OPERATION',show:1,d:'XXXXXXh',w:'Hours that the monitor was on.',p:51,k:'hours'},{n:'LCD',show:1,d:'XXXXXXh',w:'Hours that the backlight was on.',p:51,k:'hours backlight'}]}];
/* knobs in 2D mode: [name, lowest, highest, factory], page 11 */
window.LH910_KNOBS=[[['PEAK',0,30,0],['PHASE',0,60,30]],[['F-IN-R',0,30,30],['CHROMA',0,60,30]],[['VOLUME',0,60,0],['BRIGHT',0,60,30]],[['CONT.',0,60,50],['B.LIGHT',0,100,80]]];
/* 3D assist: name, short name, pictures side by side (2), over each other (O) or one (1), knobs [name, choices or range, factory] , pages 52 to 58 */
window.LH910_3D=[
 {n:'MIRROR',s:'MIRR',v:2,p:54,w:'Turns the picture of the right camera around, for a rig with a half mirror.',k:[['MIRROR',['OFF','LR','TB','LRTB'],'OFF','Turns the SDI2 picture left to right (LR), top to bottom (TB), or both.']]},
 {n:'SHIFT',s:'SHFT',v:'O',p:54,w:'Lays the two pictures over each other and moves the right one, to check the axes of the lenses.',k:[['H',[-128,127],0,'Moves the SDI2 picture sideways.'],['V',[-32,31],0,'Moves the SDI2 picture up or down.']]},
 {n:'COMPARISON',s:'CMPR',v:2,p:54,w:'Shows the two pictures with a 70 % marker, to find things that only one camera sees.',k:[]},
 {n:'CONVERGENCE',s:'CONV',v:1,p:55,w:'Switches between left and right. What stays still is at the depth of the screen.',k:[['MODE',['MANU','AUTO'],'MANU','Switch by hand or automatically.'],['MANUAL',['L','R'],'L','The picture to show when MODE is MANU.'],['SPEED',['SLOW','FAST'],'SLOW','Speed of AUTO: every second, or every 4 frames (8 with 720p).']]},
 {n:'COLOR',s:'COLR',v:'O',p:55,w:'Mixes left and right in a checkerboard. If you see the squares, brightness or colour differ.',k:[['SIZE',['128','256'],'256','Size of the squares.']]},
 {n:'ZOOM FOCUS',s:'ZOOM',v:2,p:56,w:'Enlarges a part of both pictures to compare zoom and focus.',k:[['ZOOM',['OFF','C','LT','CT','RT','RB','CB','LB'],'OFF','The part to enlarge. With 720p there are only OFF, C, L and R.'],['F-IN-R',['OFF','30L','30R'],'OFF','Focus in red for the left or the right picture. Press the knob to choose it.']]},
 {n:'VERTICAL',s:'VTCL',v:2,p:57,w:'Two horizontal lines to measure a difference in height. The number of lines between them is shown at the bottom left.',k:[['EXPAND',['DISP','×1','×2'],'DISP','Press for the whole picture, real pixels, or twice the height. Turn for the top (T), middle (C) or bottom (B).'],['MARKER1',[0,767],384,'Moves the upper line.'],['MARKER2',[0,767],384,'Moves the lower line.']]},
 {n:'OVERLAY',s:'OVLY',v:'O',p:58,w:'Lays the pictures over each other with vertical lines every 3 % of the width, to measure the depth.',k:[['OVERLAY',['STD','GRAY'],'STD','Normal, or grey with only the differences.'],['MARKER',[0,38],19,'Moves the vertical lines sideways.']]}];
window.LH910_PATH=(m,f)=>{const i=LH910_MENUS.findIndex(x=>x.id==m),j=f?LH910_MENUS[i].f.findIndex(x=>x.n==f):0;if(i<0||j<0)throw Error('path '+m+' '+f);return `m|${i}|${j}`};
})();
