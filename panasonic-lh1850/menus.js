/* Panasonic BT-LH1850: every menu and setting, from pages 14 to 41 of the operating instructions (VQT4F03-1).
   Field: n name on the screen, o choices or r [lowest, highest], d factory value (underlined in the manual), num numbers that belong to a choice, w what it does (own words),
   s indented, sub opens another page, act does something, show only shown, key own key when a name comes twice, p page. */
(()=>{
const o=(n,l,d,w,x)=>({n,o:l.split('|'),d,w,...x}),r=(n,a,b,d,w,x)=>({n,r:[a,b],d,w,...x}),sub=(n,to,w,x)=>({n,sub:to,w,...x}),act=(n,w,x)=>({n,act:1,w,...x}),OO='OFF|ON',U=[['',80,100,85]],HV=[['H. ',80,100,85],['V. ',80,100,85]],
 GM='4:3|13:9|14:9|CNSCO 2.39|CNSCO 2.35|2:1|VISTA|'+['16:9','4:3'].map(a=>['95%','93%','90%','88%','80%','USER','VAR.'].map(s=>`${s}(${a})`).join('|')).join('|'),
 FN='HV DELAY|BLUE ONLY|GAMMA SELECT|SD ASPECT|SCAN|SUB WINDOW|WFM/VECTOR|MARKER|WHITE BALANCE|PIXEL TO PIXEL|PIXEL POSITION|FOCUS-IN-RED|LEVEL METER|CROSS HATCH|MONO|BLACK MODE|TIME CODE|CLOSED CAPTION|AUDIO MUTE|UNDEF',
 GPI='UNDEF|MARKER1 ON/OFF|MARKER2 ON/OFF|MARKER BACK HALF|MARKER BACK BLACK|CENTER MARKER|CROSS MARKER|INPUT SEL. VIDEO|INPUT SEL. SDI1|INPUT SEL. SDI2|INPUT SEL. HDMI|INPUT SEL. DVI-I|INPUT SEL. INT SG|SD ASPECT|SCAN|R-TALLY|G-TALLY|MONO|GAMMA SEL. FILM|GAMMA SEL. STDIO/PST|PIXEL TO PIXEL|FOCUS-IN-RED|REMOTE STANDBY',
 US='USER1|USER2|USER3|USER4|USER5',CH='CH1|CH2|CH3|CH4|CH5|CH6|CH7|CH8',CT='USER|D93|D65|D56';
window.LH18_FN=FN.split('|');
/* picture menu, page 19: lowest, highest, factory value */
window.LH18_PIC={PEAKING:[0,30,0],PHASE:[0,60,30],CHROMA:[0,60,30],BRIGHT:[0,60,30],CONTRAST:[0,60,50],BACKLIGHT:[0,100,80],'F-IN-R':[0,30,30]};
window.LH18_MENUS=[
{id:'MARKER',p:22,w:'Frame lines, safe areas, centre mark, cross and grid over the picture.',f:[
 o('MARKER',OO,'OFF','Master switch of the markers.',{p:22}),
 o('16:9','OFF|4:3|13:9|14:9|CNSCO 2.39|CNSCO 2.35|2:1|VISTA|95%|93%|90%|88%|80%|USER|VAR.','4:3','Marker for a 16:9 picture: another picture shape, or a safe area. USER is one size from 80 to 100 %, VAR. has its own width and height.',{s:1,num:{USER:U,'VAR.':HV},p:[22,24],k:'aspect ratio safe area title safe action safe letterbox cinemascope'}),
 o('4:3','OFF|95%|93%|90%|88%|80%|USER|VAR.','OFF','Safe area for an SD picture in 4:3. It can be on together with the 16:9 marker.',{s:1,num:{USER:U,'VAR.':HV},p:[22,24],k:'safe area'}),
 o('BACK','NORMAL|HALF|BLACK','NORMAL','Brightness of the picture outside the marker: unchanged, half, or black.',{s:1,p:22,k:'shade mask dim outside'}),
 o('CENTER',OO,'OFF','Mark in the middle of the picture.',{s:1,p:[22,24],k:'centre cross'}),
 o('CROSS','OFF|H.V.','OFF','A small cross that you can put anywhere. Choose H. V. and press the knob again to set the two positions.',{s:1,num:{'H.V.':[['H. ',20,1345,341],['V. ',20,747,192]]},p:[23,24],k:'crosshair position'}),
 o('COLOR','WHITE|BLACK|RED|GREEN|BLUE','WHITE','Colour of the markers.',{s:1,p:23}),
 o('GPI MARKER1',GM,'95%(16:9)','The marker that the GPI job MARKER1 ON/OFF shows.',{p:[23,44]}),
 o('GPI MARKER2',GM,'95%(16:9)','The marker that the GPI job MARKER2 ON/OFF shows.',{p:[23,44]}),
 o('MARKER TYPE','TYPE1|TYPE2','TYPE1','Size of the markers: TYPE1 as on earlier monitors, TYPE2 as in Panasonic camera recorders.',{p:[23,24]}),
 o('CROSS HATCH','OFF|LOW|HIGH','OFF','A grid over the picture, dim or bright.',{p:[23,36],k:'grid lines level horizon'}),
 o('SIZE','SMALL|LARGE','LARGE','Distance between the lines of the grid: 43 or 86 dots.',{s:1,p:[23,36],k:'grid'})]},
{id:'VIDEO CONFIG',p:25,w:'Gamma, colour temperature, sharpness and picture shape.',f:[
 o('GAMMA SELECT','STANDARD|FILM|STDIO/PST','STDIO/PST','Brightness curve. STANDARD is gamma 2.2 and STDIO/PST is 2.35. FILM is for film-like recordings and shows FILM on the screen.',{p:25,k:'cine gamma log'}),
 o('FILM GAMMA','VARICAM|OTHER','VARICAM','Which film curve FILM uses.',{p:25}),
 o('COLOR TEMP.',CT+'|VAR1|VAR2|VAR3','D65','Colour of white: D93 is 9300 K, D65 is 6500 K and D56 is 5600 K. USER has 64 steps from 3000 to 9300 K. VAR1 to VAR3 open the white balance page.',{num:{USER:[['',0,63,null]]},p:[25,26],k:'white balance kelvin d65 warm cool tint'}),
 o('SHARPNESS MODE','HIGH|LOW','HIGH','Width of the sharpened edge: HIGH is narrow, LOW is wide. The factory value is HIGH for HD, and LOW for SD and VIDEO.',{p:25}),
 r('SHARPNESS H',0,30,0,'Sharpness from left to right. While you change it, only this line stays, low on the screen.',{p:[16,25],k:'detail'}),
 r('SHARPNESS V',0,30,0,'Sharpness from top to bottom. While you change it, only this line stays, low on the screen.',{p:[16,25],k:'detail'}),
 o('I-P MODE','MODE1|MODE2','MODE1','How interlaced pictures are made whole. MODE1 uses more than one field and keeps the delay within one field. MODE2 works inside each field: better for fast movement and to judge interlace.',{p:[25,26],k:'deinterlace delay'}),
 o('MONO',OO,'OFF','Black and white picture.',{p:26,k:'monochrome black and white grey'}),
 o('ANAMO',OO,'OFF','Corrects the stretched picture of an anamorphic lens, with an HD-SDI input.',{p:26,k:'anamorphic desqueeze'}),
 o('SD ASPECT','4:3|16:9','4:3','Picture shape of SD signals.',{p:26,k:'aspect ratio widescreen'}),
 o('SCAN','NORMAL|UNDER','NORMAL','UNDER shows the whole picture with its edges.',{p:26,k:'underscan overscan edges'})]},
{id:'WHITE BALANCE',p:26,from:'VIDEO CONFIG',w:'Own white balance, with its own values for VAR1, VAR2 and VAR3.',f:[
 o('COLOR TEMP.',CT,'D65','The colour temperature to start from. After a change the monitor asks if the gains and biases may go back to it.',{num:{USER:[['',0,63,null]]},p:26}),
 sub('GAIN','=wb0','Opens the line on the picture where you set the bright parts of red, green and blue.',{p:[26,27],k:'white balance rgb gain'}),
 ...['RED','GREEN','BLUE'].map(c=>({n:c,key:'GAIN '+c,s:1,show:1,w:`Gain of ${c.toLowerCase()}, 0 to 1023. The factory adjusts the start value for each monitor.`,p:26,k:'white balance'})),
 sub('BIAS','=wb3','Opens the same line, at the dark parts of red, green and blue.',{p:[26,27],k:'white balance rgb bias black'}),
 ...['RED','GREEN','BLUE'].map(c=>({n:c,key:'BIAS '+c,s:1,show:1,w:`Bias of ${c.toLowerCase()}, -512 to 511, factory value 0.`,p:26,k:'white balance black'})),
 act('RESET','Puts the gains and biases back to the values of the chosen COLOR TEMP.',{p:26})]},
{id:'SYSTEM CONFIG',p:27,w:'The menu itself, stored settings, colour space, saving power and calibration.',f:[
 o('SUB WINDOW','FULL|PART','FULL','How the split screen shows its two pictures: whole and smaller, or only the middle at its real size.',{p:[27,34],k:'split screen compare'}),
 o('MENU POSITION','CENTER|LT|RT|RB|LB','CENTER','Place of the menu: middle, left or right top (LT, RT), right or left bottom (RB, LB).',{p:27}),
 o('STATUS DISPLAY','OFF|3SEC OFF|CONTINUE','3SEC OFF','The line with input and format: never, 3 seconds after a change, or always.',{p:[14,27],k:'format input text'}),
 sub('INPUT NAME SETUP','INPUT NAME SETUP','Gives the inputs other names, up to 9 characters.',{p:[27,28],k:'rename label input camera name'}),
 o('SETUP LOAD','FACTORY|'+US,'FACTORY','Loads stored settings, or the factory settings.',{ask:1,p:[20,27],k:'preset recall factory reset'}),
 o('SETUP SAVE',US,'USER1','Stores the menu settings and the picture settings in one of five places.',{ask:1,p:[20,27],k:'preset store'}),
 o('POWER ON SETUP','LAST|FACTORY|'+US,'LAST','The settings at switch-on: as you left it, the factory settings, or a stored place.',{p:28}),
 o('COLOR SPACE','SMPTE-C|EBU|ITU-709','EBU','Colour standard. The factory value is SMPTE-C on the BT-LH1850P and EBU on the BT-LH1850E.',{p:28,k:'rec 709 gamut'}),
 o('POWER DOWN',OO,'OFF','Switches the monitor off when there has been no signal and nobody has used it for some time.',{p:28,k:'auto off sleep'}),
 o('POWER SAVE MODE',OO,'OFF','Dims the backlight after 60 seconds without a signal.',{p:28,k:'eco standby'}),
 sub('CALIBRATION','CALIBRATION','Calibrates the panel with a Konica Minolta CA-310 colour analyzer on the RS-232C socket.',{p:[28,29],k:'colour analyzer probe'})]},
{id:'INPUT NAME SETUP',p:28,from:'SYSTEM CONFIG',w:'The names that the screen shows for the inputs.',f:['VIDEO','SDI1','SDI2','HDMI','YPBPR','RGB-COMP.','DVI-VIDEO','DVI-COMP.','INT-SG'].map(n=>({n,show:1,v:n,w:`Name for ${n}. Press the knob, turn to a character, press and turn to change it. When all is right, choose the arrow and press; “reset” brings the old name back. This copy shows only the list.`+(n=='YPBPR'?' The B and R of this name can’t be chosen.':''),p:[27,28],k:'rename label'}))},
{id:'CALIBRATION',p:29,from:'SYSTEM CONFIG',w:'Measures the panel at D65 and corrects it. The monitor calculates the other colour temperatures from that.',f:[
 act('AUTO CALIBRATION','Starts the measurement with the CA-310. The screen says EXECUTING, and then COMPLETE or INCOMPLETE. Switch the monitor off and on afterwards.',{p:29,k:'probe measure'}),
 act('RESET','Puts the calibration back as it left the factory. Switch the monitor off and on afterwards.',{p:[29,30]})]},
{id:'FUNCTION',p:30,w:'Jobs of the five FUNCTION buttons.',f:[
 ...['MARKER','WFM/VECTOR','PIXEL TO PIXEL','TIME CODE','LEVEL METER'].map((d,i)=>o('FUNCTION'+(i+1),FN,d,`Job of FUNCTION button ${i+1}, and of line F${i+1} in the FUNCTION menu.`,{p:[30,31],k:'assign user button'})),
 o('FUNCTION DISPLAY','OFF|ON1|ON2','ON2','ON1 shows the names and does the job at the first press. ON2 shows the names first and does the job at the second press. OFF shows no names.',{p:31})]},
{id:'WFM/VECTOR SELECT',p:33,from:'FUNCTION',w:'Opens after you give a button the job WFM/VECTOR. Set a step to OFF to skip it when you press the button.',f:['WFM Y ON','WFM R ON','WFM G ON','WFM B ON','VECTOR'].map(n=>o(n,'ON|OFF','ON',`Shows or skips the step ${n.replace(' ON','')}.`,{p:33,k:'skip'}))},
{id:'GPI',p:37,w:'Jobs of the eight contacts on the GPI socket.',f:[
 o('GPI CONTROL','DISABLE|ENABLE','DISABLE','Switches the contacts on.',{p:37}),
 ...Array.from({length:8},(_,i)=>o('GPI'+(i+1),GPI,'UNDEF',`Job of contact ${i+1}, pin ${i<4?i+1:i+2} of the socket.`,{p:[37,44,45],k:'tally contact remote'}))]},
{id:'INPUT SELECT',p:38,w:'Settings of the VIDEO and DVI-I inputs.',f:[
 o('VIDEO','AUTO|NTSC|PAL','AUTO','Colour system of the VIDEO input. Choose it by hand when noise on the signal confuses the monitor.',{p:38}),
 o('NTSC SETUP','00|75','00','75 for NTSC signals with 7.5 % setup, 00 for signals without.',{p:38,k:'black level pedestal'}),
 o('DVI-I','DIGITAL|ANALOG','DIGITAL','Uses the digital or the analogue pins of the DVI-I socket.',{p:38,k:'component vga'}),
 o('DIGITAL','AUTO|VIDEO|COMP.','AUTO','Digital signal on DVI-I: found by itself, video, or a computer.',{s:1,p:38,k:'pc computer'}),
 o('ANALOG','YPBPR|RGB-COMP.','YPBPR','Analogue signal on DVI-I: component video, or RGB from a computer.',{s:1,p:38,k:'component computer pc vga'}),
 o('COMPONENT LEVEL','SMPTE|B75|B00','SMPTE','Level of the YPBPR signal: SMPTE, or Betacam with (B75) or without (B00) setup.',{p:38,k:'betacam'}),
 sub('RGB-COMP.','RGB-COMP.','Opens the settings for an analogue computer picture. It needs DVI-I on ANALOG and ANALOG on RGB-COMP.',{p:38,k:'pc computer vga'})]},
{id:'RGB-COMP.',p:38,from:'INPUT SELECT',w:'Place and sharpness of an analogue computer picture.',f:[
 r('H POSITION',0,60,30,'Place of the picture from left to right.',{p:38}),r('V POSITION',0,15,8,'Place of the picture up and down.',{p:38}),
 r('PHASE',0,31,16,'Fine timing of the dots.',{p:38}),r('CLOCK',700,1900,1344,'Number of dots in a line. The factory value depends on the format, for example 1344 for 1024 × 768 at 60 Hz.',{p:38}),
 o('WXGA H SAMPLE','1280|1366','1280','Chooses 1280 × 768 or 1366 × 768.',{p:38}),act('RESET','Puts position, phase and clock of this format back to the factory values.',{p:38})]},
{id:'AUDIO',p:39,w:'Sound for the speaker and headphones, and the level meter.',f:[
 o('INPUT SELECT','AUTO|ANALOG','AUTO','AUTO takes the sound in the SDI or HDMI signal, and the AUDIO sockets with the other inputs. ANALOG always takes the AUDIO sockets.',{p:39}),
 o('SELECT L',CH,'CH1','SDI sound channel for the left ear. HDMI always gives channel 1.',{p:39}),o('SELECT R',CH,'CH2','SDI sound channel for the right ear. HDMI always gives channel 2.',{p:39}),
 o('SPEAKER OUT','MIX|L|R','MIX','What the single speaker plays: both channels, or only left or right.',{p:39,k:'mono'}),
 o('LEVEL METER',OO,'OFF','Sound level over the picture.',{p:[16,39],k:'audio meter vu'}),
 o('CH SELECT','2CH|4CH|8CH','8CH','Number of channels on the meter. HDMI and analogue sound show 2, SD-SDI at most 4.',{p:39}),o('POINT LINE',OO,'ON','Lines at the reference level and at 0 dB.',{p:[16,39]}),o('CH INFO.',OO,'ON','Channel numbers beside the meter.',{p:[16,39]}),
 o('HEAD ROOM','12dB|18dB|20dB','18dB','Place of the reference level. The factory value is 20 dB on the BT-LH1850P and 18 dB on the BT-LH1850E. Analogue sound always uses 20 dB.',{p:39})]},
{id:'DISPLAY SETUP',p:40,w:'Waveform, vectorscope, time code, subtitles and source name over the picture.',f:[
 o('WFM/VECTOR','OFF|WFM Y|WFM R|WFM G|WFM B|VECTOR','OFF','Shows the waveform of brightness (Y), red, green or blue or, with an SDI input, the vectorscope.',{p:[35,40],k:'waveform vectorscope exposure'}),
 o('POSITION','RT|RB|LB|LT','RB','Corner for the scope: right top or bottom (RT, RB), left bottom or top (LB, LT).',{s:1,key:'WFM POSITION',p:40}),
 o('VECTOR MODE','×1|×2S|×2|×4|×8','×1','Enlarges the vectorscope. ×2S enlarges the trace only, not the scale.',{s:1,p:40}),o('VECTOR SCALE','75%|100%','100%','Scale of the vectorscope, for 75 % or 100 % colour bars.',{s:1,p:40,k:'colour bars'}),
 o('TIME CODE',OO,'OFF','Shows the time code of an HD-SDI signal.',{p:[17,40]}),
 o('POSITION','TOP|RIGHT|CENTER|LEFT','CENTER','Place of the time code: top middle, bottom right, bottom middle or bottom left.',{s:1,key:'TC POSITION',p:40}),
 o('FONT SIZE','SMALL|LARGE','LARGE','Size of the time code. LARGE is twice as high and wide as the menu text.',{s:1,p:40}),
 o('MODE SELECT','LTC|VITC|LUB|VUB','LTC','Kind of time code: LTC, VITC, or the user bits of either (LUB, VUB).',{s:1,p:[17,40],k:'user bits'}),
 o('CLOSED CAPTION',OO,'OFF','Shows the subtitles in an SDI or VIDEO signal.',{p:[17,40],k:'subtitles cc teletext'}),
 o('CC TYPE','CEA-608 (ANC)|CEA-608 (VBI)|CEA-608 (708)|CEA-708|OP-42|OP-47','CEA-708','Standard of the subtitles.',{s:1,p:[17,40],k:'subtitles'}),
 o('CAPTION CHANNEL','CC1|CC2|CC3|CC4','CC1','Subtitle channel for CEA-608.',{s:1,p:40,k:'subtitles'}),
 o('CAPTION SERVICE','SRV1|SRV2|SRV3|SRV4|SRV5|SRV6','SRV1','Subtitle service for CEA-708.',{s:1,p:40,k:'subtitles'}),
 o('IN MONITOR DISPLAY',OO,'OFF','Shows a source name and tally blocks that a controller sends over RS-485 with the TSL protocol.',{p:[17,41],k:'imd umd under monitor display tally name tsl'}),
 o('POSITION','TOP|BOTTOM','BOTTOM','Place of the source name.',{s:1,key:'IMD POSITION',p:41,k:'imd umd'}),
 o('CHAR. COLOR','CMD|WHITE|BLUE|GREEN|YELLOW|CYAN|RED|GRAY|MAGENTA','CMD','Colour of the source name. CMD follows the command from the controller.',{s:1,p:41,k:'imd umd'})]},
{id:'CONTROL',p:41,w:'Lock of the front and settings for remote control.',f:[
 o('CONTROL','LOCAL|REMOTE','LOCAL','REMOTE locks the front and shows a key. Only this and the next line then still work in the menu.',{p:41,k:'lock key rs-232'}),
 o('LOCAL ENABLE','DISABLE|INPUT|FUNCTION|INPUT+FUNC.','DISABLE','What still works on the front while it is on REMOTE: nothing, the INPUT SELECT buttons, the FUNCTION buttons, or both. The volume always works.',{p:41}),
 o('PROTOCOL VER.','V3.1|V4.0','V4.0','Version of the TSL protocol for the source name.',{p:41,k:'tsl umd'}),
 r('RS-485 ID SETUP',0,126,null,'Number of this monitor on the RS-485 line. With 0 it obeys commands but doesn’t answer. The manual gives no factory value.',{p:[41,46],k:'address'}),
 o('RS-485 STX&ETX',OO,null,'Whether commands must start with STX and end with ETX. The manual gives no factory value.',{p:[41,46],k:'command format'})]},
{id:'HOURS METER',p:41,w:'Hours of use.',f:[
 {n:'OPERATION',show:1,v:'XXXXXXh',w:'Hours that the monitor has been on. From 262,800 hours it shows OVER.',p:41},{n:'LCD',show:1,v:'XXXXXXh',w:'Hours that the backlight has been on.',p:41}]}
];
window.LH18_PATH=(m,n)=>{const i=LH18_MENUS.findIndex(x=>x.id==m),j=LH18_MENUS[i].f.findIndex(f=>(f.key||f.n)==n);if(j<0)throw m+n;return `m|${i}|${j}`};
})();
