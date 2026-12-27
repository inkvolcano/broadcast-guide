/* Panasonic BT-LH2550: every menu and setting, from pages 21 to 45 of the operating instructions (VQT2A05-2).
   Field: n name on the screen, o choices or r [lowest, highest], d factory value (underlined in the manual), w what it does (own words), s indented, key own name for storage,
   num a choice that takes a number [choice, lowest, highest, factory, unit], tw kept apart for the sub-window, sub opens another page, act does something, show only shown, p page. */
(()=>{
const o=(n,l,d,w,x)=>({n,o:l.split('|'),d,w,...x}),r=(n,a,b,d,w,x)=>({n,r:[a,b],d,w,...x}),sub=(n,to,w,x)=>({n,sub:to,w,...x}),act=(n,w,x)=>({n,act:1,w,...x}),OO='OFF|ON',
 PRE='4:3|13:9|14:9|CNSCO|VISTA|'+['16:9','4:3'].map(a=>['95%','93%','90%','88%','80%','USER'].map(s=>`${s} (${a})`).join('|')).join('|'),
 FN='HV DELAY|AUTOSETUP|BLUE ONLY|GAMMA SELECT|COLOR SPACE|SD ASPECT|SCAN|TWO WINDOW|SUB INPUT SEL.|WFM/VECTOR|MARKER|LEVEL METER|CROSS HATCH|MONO|TIME CODE|CLOSED CAPTION|ANAMO|UNDEF',
 GPI='UNDEF|MARKER1 ON/OFF|MARKER2 ON/OFF|MARKER BACK HALF|MARKER BACK BLACK|CENTER MARKER|INPUT SEL. VIDEO|INPUT SEL. SDI1|INPUT SEL. SDI2|INPUT SEL. YPBPR/RGB|INPUT SEL. DVI-D|SD ASPECT|SCAN|R-TALLY|G-TALLY|MONO|GAMMA SEL. FILM|GAMMA SEL. STDIO/PST|SELECT SYNC',
 US='USER5|USER4|USER3|USER2|USER1',CH='CH1|CH2|CH3|CH4|CH5|CH6|CH7|CH8',UM=['USER',80,100,85,'%'],UC=['USER',0,63,0,''],INP='VIDEO|SDI1|SDI2|YPBPR/RGB|DVI-D';
window.LH25_FN=FN.split('|');
/* ADJUST menu, page 19: lowest, highest, factory value */
window.LH25_ADJ={PHASE:[0,60,30],CHROMA:[0,60,30],BRIGHT:[0,60,30],'B.LIGHT':[0,60,50],'CONT.':[0,60,50],VOLUME:[0,60,0]};
window.LH25_MENUS=[
{id:'MARKER',p:22,w:'Frame lines, safe areas, the centre mark and the grid over the picture.',f:[
 o('MARKER',OO,'OFF','Master switch of the markers. They don’t show in a split screen.',{p:22}),
 o('16:9','OFF|4:3|13:9|14:9|CNSCO|VISTA|95%|93%|90%|88%|80%|USER','4:3','Marker for a 16:9 picture, HD or SD: another picture shape, or a safe area. USER is an area of your own size, 80 to 100 %.',{s:1,p:[22,24],num:UM,k:'aspect ratio safe area title safe action safe letterbox cinemascope'}),
 o('4:3','OFF|95%|93%|90%|88%|80%|USER','OFF','Safe area for a 4:3 picture. It can be on together with the 16:9 marker. USER is an area of your own size, 80 to 100 %.',{s:1,p:[22,24],num:UM,k:'safe area'}),
 o('BACK','NORMAL|HALF|BLACK','NORMAL','Brightness of the picture outside the marker: unchanged, half, or black.',{s:1,p:22,k:'shade mask dim outside'}),
 o('CENTER',OO,'OFF','Mark in the middle of the picture.',{s:1,p:[22,24],k:'centre cross'}),
 o('GPI PRESET1',PRE,'95% (16:9)','The marker that the GPI function MARKER1 ON/OFF shows.',{p:[23,48]}),
 o('GPI PRESET2',PRE,'95% (16:9)','The marker that the GPI function MARKER2 ON/OFF shows.',{p:[23,48]}),
 o('MARKER TYPE','TYPE2|TYPE1','TYPE1','Size of the markers: TYPE1 as on the earlier BT-LH2600W, TYPE2 as in Panasonic camera recorders.',{p:[23,24]}),
 o('CROSS HATCH','OFF|LOW|HIGH','OFF','A grid over the picture, dim or bright. The lines are 120 dots apart. It also works in a split screen.',{p:[23,25],k:'grid lines level horizon'})]},
{id:'VIDEO CONFIG',p:26,w:'Gamma, colour space, colour temperature, sharpness and picture shape.',f:[
 o('GAMMA SELECT','STANDARD|STDIO/PST|FILM','STDIO/PST','Brightness curve. FILM is for VariCam recordings and shows FILM on the screen. STDIO/PST comes close to a tube monitor, for studio and post-production.',{p:26,tw:1,k:'cine gamma crt log'}),
 o('COLOR SPACE','SMPTE-C|EBU|ITU-709|WIDE1|WIDE2|WIDE3','EBU','Colour standard. WIDE1 and WIDE2 use Adobe colours with gamma 2.2 and 1.8, WIDE3 uses D-Cinema colours with gamma 2.6. The factory value is SMPTE-C in the USA and Canada and EBU elsewhere.',{p:26,tw:1,k:'rec 709 gamut adobe rgb p3 cinema'}),
 o('COLOR TEMP.','USER|D93|D65|D56|VAR1|VAR2|VAR3','D65','Colour of white: D93 is 9300 K, D65 is 6500 K and D56 is 5600 K. USER has 64 steps from 3000 to 9300 K; USER20 is about 5000 K. VAR1 to VAR3 open the white balance page.',{p:[26,28],num:UC,k:'white balance kelvin d65 warm cool tint'}),
 o('SHARPNESS MODE','HIGH|LOW','HIGH','Width of the sharpened edge: HIGH is thin, LOW is wide. The factory value is HIGH for HD, and LOW for SD and VIDEO.',{p:26}),
 r('SHARPNESS H',0,30,0,'Sharpness from left to right. While you change it, only this line stays, low on the screen.',{p:[15,26],k:'detail'}),
 r('SHARPNESS V',0,30,0,'Sharpness from top to bottom. While you change it, only this line stays, low on the screen.',{p:[15,26],k:'detail'}),
 o('I-P MODE','MODE2|MODE1','MODE1','How interlaced pictures are made whole. MODE1 uses more than one frame. MODE2 works inside each field: better for fast movement and to judge interlace.',{p:27,k:'deinterlace delay'}),
 o('MONO',OO,'OFF','Black and white picture.',{p:27,k:'monochrome black and white grey'}),
 o('ANAMO',OO,'OFF','Corrects the stretched picture of an anamorphic lens, with an HD-SDI signal.',{p:27,k:'anamorphic desqueeze'}),
 o('SD ASPECT','4:3|16:9','4:3','Picture shape of SD signals.',{p:27,k:'aspect ratio widescreen'}),
 o('SCAN','NORMAL|UNDER','NORMAL','UNDER shows the whole picture with its edges.',{p:27,k:'underscan overscan edges'}),
 ...['R','G','B'].map(c=>r('COLOR GAIN '+c,0,30,30,`Fine setting of the ${{R:'red',G:'green',B:'blue'}[c]} in the sub-window, to match two pictures. It works in a split screen or with the sub-window alone.`,{p:27,sw:1,k:'match cameras split screen'}))]},
{id:'WHITE BALANCE',p:28,from:'VIDEO CONFIG',w:'Own white balance, with its own values for VAR1, VAR2 and VAR3.',f:[
 o('COLOR TEMP.','USER|D93|D65|D56','D65','The colour temperature to start from. After a change the monitor asks if the gains and biases may go back to it.',{p:28,num:UC}),
 ...['RED','GREEN','BLUE'].map(c=>r('GAIN '+c,0,1023,null,`Bright parts of ${c.toLowerCase()}. The factory adjusts the start value for each monitor.`,{p:28,k:'white balance'})),
 ...['RED','GREEN','BLUE'].map(c=>r('BIAS '+c,-512,511,0,`Dark parts of ${c.toLowerCase()}.`,{p:28,k:'white balance black'})),
 act('RESET','Puts the gains and biases back to the values of the chosen COLOR TEMP.',{p:28})]},
{id:'SYSTEM CONFIG',p:29,w:'Backlight or contrast, the menu itself, stored settings and calibration.',f:[
 o('B.LIGHT/CONT.','BACKLIGHT|CONTRAST','BACKLIGHT','What the fourth item of the ADJUST menu does.',{p:29,k:'contrast backlight'}),
 r('BACKLIGHT',0,50,50,'Brightness of the lamp behind the picture. While the ADJUST menu has this job, two dashes stand here.',{p:[20,29],k:'brighter dimmer'}),
 o('MENU POSITION','CENTER|LB|RB|RT|LT','CENTER','Place of the menu: middle, left or right bottom (LB, RB), right or left top (RT, LT).',{p:29}),
 o('STATUS DISPLAY','OFF|3SEC OFF|CONTINUE','3SEC OFF','The line with input and format: never, 3 seconds after a change, or always.',{p:[15,29],k:'format input text'}),
 o('SETUP LOAD',US+'|FACTORY','FACTORY','Loads stored settings, or the factory settings.',{ask:1,p:[20,29],k:'preset recall factory reset'}),
 o('SETUP SAVE',US,'USER1','Stores the menu settings and the ADJUST menu in one of five places.',{ask:1,p:[20,29],k:'preset store'}),
 o('POWER ON SETUP',US+'|FACTORY|LAST','LAST','The settings at switch-on: a stored place, the factory settings, or as you left it.',{p:29}),
 o('POWER SAVE MODE',OO,'OFF','Dims the backlight after 60 seconds without a signal.',{p:29,k:'eco standby'}),
 sub('CALIBRATION','CALIBRATION','Opens the calibration with a colour analyzer.',{p:[29,30,31],k:'probe konica minolta ca-210'})]},
{id:'CALIBRATION',p:31,from:'SYSTEM CONFIG',w:'Calibration with the Konica Minolta CA-210 display colour analyzer on the RS-232C socket.',f:[
 act('AUTO CALIBRATION','Measures the panel from dark to bright and corrects it, at D65. Let the monitor warm up for about an hour, darken the room and connect the analyzer with a straight cable first.',{p:[30,31],k:'probe color analyzer'}),
 act('RESET','Puts the calibration back to the factory data.',{p:31})]},
{id:'FUNCTION',p:32,w:'Jobs of the five FUNCTION buttons.',f:[
 ...['MARKER','WFM/VECTOR','TWO WINDOW','TIME CODE','LEVEL METER'].map((d,i)=>o('FUNCTION'+(i+1),FN,d,`Job of FUNCTION button F${i+1}.`,{p:[32,33],k:'assign user button'})),
 o('FUNCTION DISPLAY','OFF|ON1|ON2','ON2','ON1 shows the names and does the job at the first press. ON2 shows the names first and does the job at the second press. OFF shows no names.',{p:32})]},
{id:'GPI',p:35,w:'Jobs of the eight contacts on the GPI socket.',f:[
 o('GPI CONTROL','DISABLE|ENABLE','DISABLE','Switches the contacts on.',{p:35}),
 ...Array.from({length:8},(_,i)=>o('GPI'+(i+1),GPI,'UNDEF',`Job of contact ${i+1}, pin ${i<4?i+1:i+2} of the socket.`,{p:[35,48],k:'tally contact remote'}))]},
{id:'INPUT SELECT',p:36,w:'Which inputs the INPUT button offers, and the kind of signal.',f:[
 o('VIDEO',OO,'ON','Lets the INPUT button offer VIDEO, or skip it. At least one input stays on.',{p:36,k:'skip hide input'}),
 o('FORMAT','AUTO|NTSC|PAL','AUTO','Colour system of the VIDEO input. Choose it by hand when noise on the signal confuses the monitor.',{s:1,p:36}),
 o('NTSC SETUP','75|00','00','75 for NTSC signals with 7.5 % setup, 00 for signals without.',{s:1,p:36,k:'black level pedestal'}),
 o('SDI1',OO,'ON','Lets the INPUT button offer SDI1, or skip it.',{p:36,k:'skip hide input'}),
 o('SDI2',OO,'ON','Lets the INPUT button offer SDI2, or skip it.',{p:36,k:'skip hide input'}),
 o('YPBPR/RGB',OO,'ON','Lets the INPUT button offer YPBPR/RGB, or skip it.',{p:36,k:'skip hide input'}),
 o('MODE','YPBPR|RGB-VIDEO|RGB-COMP.','YPBPR','Signal on the component sockets: YPBPR, RGB video, or RGB from a computer.',{s:1,key:'RGB MODE',p:36,k:'component computer pc vga'}),
 o('COMPONENT LEVEL','SMPTE|B75|B00','SMPTE','Level of the YPBPR signal: SMPTE, or Betacam with (B75) or without (B00) setup.',{s:1,p:36,k:'betacam'}),
 o('SELECT SYNC','INT|EXT','INT','For YPBPR and RGB video. INT takes the sync from the G or Y signal, EXT from the SYNC/HD socket.',{s:1,p:36,k:'external sync'}),
 sub('COMP.','COMP.','Opens the settings for a computer picture. It works with RGB-COMP. only.',{s:1,p:[36,37],k:'pc computer vga'}),
 o('DVI-D',OO,'ON','Lets the INPUT button offer DVI-D, or skip it.',{p:36,k:'skip hide input'}),
 o('MODE','DVI-VIDEO|DVI-COMP.','DVI-VIDEO','Signal on the DVI-D socket: video, or a computer picture.',{s:1,key:'DVI MODE',p:36,k:'pc computer'})]},
{id:'COMP.',p:37,from:'INPUT SELECT',w:'Place and sharpness of a computer picture on the RGB sockets.',f:[
 act('AUTOSETUP','Adjusts the computer picture by itself. The screen says COMPLETE, or INCOMPLETE if it did not work. Fill the whole screen with the picture first.',{p:37,k:'auto adjust pc'}),
 r('H POSITION',0,60,30,'Place of the picture from left to right.',{p:37}),r('V POSITION',0,60,30,'Place of the picture up and down.',{p:37}),
 r('PHASE',0,60,16,'Fine timing of the dots. Change it when small text is not sharp.',{p:37}),r('CLOCK',700,2200,1344,'Number of dots in a line. The factory value depends on the format, for example 1344 for 1024 × 768 at 60 Hz.',{p:37}),
 o('WXGA/XGA','XGA|WXGA','XGA','Goes between XGA (UXGA) and WXGA (WUXGA).',{p:37}),act('RESET','Puts position, phase and clock of this format back to the factory values.',{p:37})]},
{id:'AUDIO',p:38,w:'Sound for the headphones, and the level meter.',f:[
 o('INPUT SELECT','AUTO|ANALOG','AUTO','AUTO takes the sound in the SDI signal with SDI1 and SDI2, and the AUDIO IN sockets with the other inputs. ANALOG always takes the AUDIO IN sockets.',{p:38}),
 o('EMBEDDED SELECT L',CH,'CH1','SDI sound channel for the left ear.',{p:38}),o('EMBEDDED SELECT R',CH,'CH2','SDI sound channel for the right ear.',{p:38}),
 o('LEVEL METER',OO,'OFF','Sound level of the SDI signal, over the picture.',{p:[16,38],k:'audio meter vu'}),
 o('CH SELECT','8CH|4CH|2CH','8CH','Number of channels on the meter.',{s:1,p:38}),o('0 dB POINT',OO,'ON','Line at 0 dB on the meter.',{s:1,p:[16,38]}),o('CH INFO.',OO,'ON','Channel numbers beside the meter.',{s:1,p:[16,38]})]},
{id:'DISPLAY SETUP',p:39,w:'Split screen, waveform, vectorscope, time code and subtitles.',f:[
 o('TWO WINDOW SIZE','L/S|M/M|S/L','M/M','Sizes in the split screen: main window large (L/S), both equal (M/M) or sub-window large (S/L). With the same input in both it is always M/M.',{p:[39,42,43],k:'split screen compare'}),
 o('SUB INPUT SEL.',INP,'VIDEO','Input of the sub-window.',{p:[39,41],k:'split screen compare second picture'}),
 o('WFM/VECTOR','OFF|WFM|VECTOR','OFF','Shows the waveform or, with an SDI input, the vectorscope.',{p:[39,40],k:'waveform vectorscope exposure'}),
 o('POSITION','LB|RB|RT|LT','RB','Corner for the scope: left or right bottom (LB, RB), right or left top (RT, LT).',{s:1,p:39}),
 o('VECTOR MODE','×8|×4|×2|×1','×1','Enlarges the vectorscope.',{s:1,p:39}),o('VECTOR SCALE','100%|75%','100%','Scale of the vectorscope, for 100 % or 75 % colour bars.',{s:1,p:39,k:'colour bars'}),
 o('TIME CODE',OO,'OFF','Shows the time code of an HD-SDI signal.',{p:[17,39]}),
 o('POSITION','TOP|LEFT|CENTER|RIGHT','CENTER','Place of the time code: middle of the top, or left, middle or right at the bottom.',{s:1,key:'TC POSITION',p:39}),
 o('FONT SIZE','LARGE|SMALL','LARGE','Size of the time code. SMALL is as large as the letters of the menu, LARGE is twice as large.',{s:1,p:39}),
 o('MODE SELECT','LTC|VITC|LUB|VUB','LTC','Kind of time code: LTC, VITC, or the user bits of either (LUB, VUB).',{s:1,p:[17,39],key:'TC MODE',k:'user bits'}),
 o('CLOSED CAPTION',OO,'OFF','Shows the subtitles in an NTSC signal on the VIDEO input.',{p:[17,39],k:'subtitles cc'}),
 o('MODE SELECT','CC4|CC3|CC2|CC1','CC1','Subtitle channel.',{s:1,p:39,key:'CC MODE',k:'subtitles'})]},
{id:'CONTROL',p:45,w:'Lock of the front, for remote control.',f:[
 o('CONTROL','LOCAL|REMOTE','LOCAL','REMOTE locks the front and shows a key. Only this page then still works in the menu.',{p:45,k:'lock key rs-232'}),
 o('LOCAL ENABLE','DISABLE|INPUT','DISABLE','What still works on the front while it is on REMOTE: nothing, or the INPUT button.',{p:45})]},
{id:'HOURMETER',p:45,w:'Hours of use.',f:[
 {n:'OPERATION',show:1,d:'XXXXXXh',w:'Hours that the monitor has been on. From 300,000 hours it shows OVER.',p:45},{n:'LCD',show:1,d:'XXXXXXh',w:'Hours that the backlight has been on.',p:45}]}
];
window.LH25_PATH=(m,n,key)=>{const i=LH25_MENUS.findIndex(x=>x.id==m),j=LH25_MENUS[i].f.findIndex(f=>f.n==n&&(!key||f.key==key));return `m|${i}|${j}`};
})();
