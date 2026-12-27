/* Panasonic BT-LH1710 and BT-LH1760: every menu and setting, from pages 17 to 34 of the operating instructions (VQT1Z04-1).
   Field: n name on the screen, o choices or r [lowest, highest], d factory value (underlined in the manual), w what it does (own words), s indented, sub opens another page, act does something, show only shown, p page. */
(()=>{
const o=(n,l,d,w,x)=>({n,o:l.split('|'),d,w,...x}),r=(n,a,b,d,w,x)=>({n,r:[a,b],d,w,...x}),sub=(n,to,w,x)=>({n,sub:to,w,...x}),act=(n,w,x)=>({n,act:1,w,...x}),OO='OFF|ON',S={s:1},
 PRE='4:3|13:9|14:9|CNSCO|VISTA|'+['16:9','4:3'].map(a=>['95%','93%','90%','88%','80%'].map(s=>`${s} (${a})`).join('|')).join('|'),
 FN='HV DELAY|AUTOSETUP|BLUE ONLY|GAMMA SELECT|SD ASPECT|SCAN|SUB WINDOW|WFM/VECTOR|MARKER|PIXEL TO PIXEL|PIXEL POSITION|LEVEL METER|CROSS HATCH|MONO|TIME CODE|CLOSED CAPTION|UNDEF',
 GPI='UNDEF|MARKER1 ON/OFF|MARKER2 ON/OFF|MARKER BACK HALF|MARKER BACK BLACK|CENTER MARKER|INPUT SEL. VIDEO|INPUT SEL. SDI1|INPUT SEL. SDI2|INPUT SEL. YPBPR/RGB|INPUT SEL. DVI-D|SD ASPECT|SCAN|R-TALLY|G-TALLY|MONO|GAMMA SEL. FILM|GAMMA SEL. STDIO/PST|SELECT SYNC|PIXEL TO PIXEL',
 US='USER5|USER4|USER3|USER2|USER1',CH='CH1|CH2|CH3|CH4|CH5|CH6|CH7|CH8';
window.LH17_FN=FN.split('|');
/* knobs, page 9: name, lowest, highest, factory value */
window.LH17_KNOBS={PHASE:[0,60,30],CHROMA:[0,60,30],BRIGHT:[0,60,30],CONTRAST:[0,60,50],BACKLIGHT:[0,60,60]};
window.LH17_MENUS=[
{id:'MARKER',p:18,w:'Frame lines, safe areas, the centre mark and the grid over the picture.',f:[
 o('MARKER',OO,'OFF','Master switch of the markers.',{p:18}),
 o('16:9','OFF|4:3|13:9|14:9|CNSCO|VISTA|95%|93%|90%|88%|80%','4:3','Marker for a 16:9 picture, HD or SD: another picture shape, or a safe area.',{s:1,p:[18,19],k:'aspect ratio safe area title safe action safe letterbox cinemascope'}),
 o('4:3','OFF|95%|93%|90%|88%|80%','OFF','Safe area for an SD picture in 4:3. It can be on together with the 16:9 marker.',{s:1,p:[18,19],k:'safe area'}),
 o('BACK','NORMAL|HALF|BLACK','NORMAL','Brightness of the picture outside the marker: unchanged, half, or black.',{s:1,p:18,k:'shade mask dim outside'}),
 o('CENTER',OO,'OFF','Mark in the middle of the picture.',{s:1,p:[18,19],k:'centre cross'}),
 o('GPI PRESET1',PRE,'95% (16:9)','The marker that the GPI function MARKER1 ON/OFF shows.',{p:[18,36]}),
 o('GPI PRESET2',PRE,'95% (16:9)','The marker that the GPI function MARKER2 ON/OFF shows.',{p:[18,36]}),
 o('MARKER TYPE','TYPE1|TYPE2','TYPE1','Size of the markers: TYPE1 as on earlier monitors, TYPE2 as in Panasonic camera recorders.',{p:[18,19]}),
 o('CROSS HATCH','HIGH|LOW|OFF','OFF','A grid over the picture, bright or dim. The lines are 80 dots apart.',{p:[18,28],k:'grid lines level horizon'})]},
{id:'VIDEO CONFIG',p:20,w:'Gamma, colour temperature, sharpness and picture shape.',f:[
 o('GAMMA SELECT','STANDARD|FILM|STDIO/PST','STDIO/PST','Brightness curve. FILM is for film-like recordings and shows FILM on the screen. STDIO/PST comes close to a tube monitor, for studio and post-production.',{p:20,k:'cine gamma crt log'}),
 o('FILM GAMMA','VARICAM|OTHER','VARICAM','Which film curve FILM uses.',{p:20}),
 o('COLOR TEMP.','USER|D93|D65|D56|VAR1|VAR2|VAR3','D65','Colour of white: D93 is 9300 K, D65 is 6500 K and D56 is 5600 K. USER has 64 steps from 3000 to 9300 K. VAR1 to VAR3 open the white balance page.',{p:[20,21],k:'white balance kelvin d65 warm cool tint'}),
 o('SHARPNESS MODE','HIGH|LOW','HIGH','Width of the sharpened edge: HIGH is narrow, LOW is wide. The factory value is HIGH for HD, and LOW for SD and VIDEO.',{p:20}),
 r('SHARPNESS H',0,30,0,'Sharpness from left to right. While you change it, only this line stays, low on the screen.',{p:[12,20],k:'detail'}),
 r('SHARPNESS V',0,30,0,'Sharpness from top to bottom. While you change it, only this line stays, low on the screen.',{p:[12,20],k:'detail'}),
 o('I-P MODE','MODE2|MODE1','MODE1','How interlaced pictures are made whole. MODE1 uses more than one frame and keeps the delay within one field. MODE2 works inside each field: better for fast movement and to judge interlace.',{p:[20,21],k:'deinterlace delay'}),
 o('MONO',OO,'OFF','Black and white picture.',{p:20,k:'monochrome black and white grey'}),
 o('ANAMO',OO,'OFF','Corrects the stretched picture of an anamorphic lens, with SDI 720/60P or 59.94P.',{p:20,k:'anamorphic desqueeze'}),
 o('SD ASPECT','4:3|16:9','4:3','Picture shape of SD signals.',{p:20,k:'aspect ratio widescreen'}),
 o('SCAN','NORMAL|UNDER','NORMAL','UNDER shows the whole picture with its edges.',{p:20,k:'underscan overscan edges'})]},
{id:'WHITE BALANCE',p:21,from:'VIDEO CONFIG',w:'Own white balance, with its own values for VAR1, VAR2 and VAR3.',f:[
 o('COLOR TEMP.','USER|D93|D65|D56','D65','The colour temperature to start from. After a change the monitor asks if the gains and biases may go back to it.',{p:21}),
 ...['RED','GREEN','BLUE'].map(c=>r('GAIN '+c,0,1023,null,`Bright parts of ${c.toLowerCase()}. The factory adjusts the start value for each monitor.`,{p:21,k:'white balance'})),
 ...['RED','GREEN','BLUE'].map(c=>r('BIAS '+c,-512,511,0,`Dark parts of ${c.toLowerCase()}.`,{p:21,k:'white balance black'})),
 act('RESET','Puts the gains and biases back to the values of the chosen COLOR TEMP.',{p:21})]},
{id:'SYSTEM CONFIG',p:22,w:'Knob for contrast or backlight, the menu itself, stored settings and colour space.',f:[
 o('CONT./BACK.','BACKLIGHT|CONTRAST','BACKLIGHT','What the fourth knob on the front does.',{p:22,k:'knob contrast backlight'}),
 r('BACKLIGHT',0,60,60,'Brightness of the lamp behind the picture. While the knob has this job, the menu shows two dashes here.',{p:[16,22],k:'brighter dimmer'}),
 o('SUB WINDOW','FULL|PART','FULL','How the split screen shows its two pictures: whole and smaller, or only the middle at its real size.',{p:[22,25],k:'split screen compare'}),
 o('MENU POSITION','CENTER|LB|RB|RT|LT','CENTER','Place of the menu: middle, left or right bottom (LB, RB), right or left top (RT, LT).',{p:22}),
 o('STATUS DISPLAY','CONTINUE|3SEC OFF|OFF','3SEC OFF','The line with input and format: always, 3 seconds after a change, or never.',{p:[12,22],k:'format input text'}),
 o('SETUP LOAD',US+'|FACTORY','FACTORY','Loads stored settings, or the factory settings.',{ask:1,p:[16,22],k:'preset recall factory reset'}),
 o('SETUP SAVE',US,'USER1','Stores the menu settings and the knobs in one of five places.',{ask:1,p:[16,22],k:'preset store'}),
 o('POWER ON SETUP',US+'|FACTORY|LAST','LAST','The settings at switch-on: a stored place, the factory settings, or as you left it.',{p:22}),
 o('COLOR SPACE','SMPTE-C|EBU|ITU-709','EBU','Colour standard. The factory value is SMPTE-C in the USA and Canada and EBU elsewhere.',{p:22,k:'rec 709 gamut'}),
 o('POWER SAVE MODE',OO,'OFF','Dims the backlight after 60 seconds without a signal.',{p:22,k:'eco standby'}),
 o('BLACK DATA INSERTION',OO,'ON','Only on the BT-LH1760: drives the panel at double speed with a black picture in between. Movement is sharper, but the picture is darker and may flicker.',{p:22,k:'double speed motion blur 120 hz'})]},
{id:'FUNCTION',p:23,w:'Jobs of the five FUNCTION buttons.',f:[
 ...[['MARKER'],['WFM/VECTOR'],['PIXEL TO PIXEL'],['TIME CODE'],['LEVEL METER']].map(([d],i)=>o('FUNCTION'+(i+1),FN,d,`Job of FUNCTION button ${i+1}.`,{p:[23,24],k:'assign user button'})),
 o('FUNCTION DISPLAY','OFF|ON1|ON2','ON2','ON1 shows the names and does the job at the first press. ON2 shows the names first and does the job at the second press. OFF shows no names.',{p:23})]},
{id:'GPI',p:29,w:'Jobs of the eight contacts on the GPI socket.',f:[
 o('GPI CONTROL','DISABLE|ENABLE','DISABLE','Switches the contacts on.',{p:29}),
 ...Array.from({length:8},(_,i)=>o('GPI'+(i+1),GPI,'UNDEF',`Job of contact ${i+1}, pin ${i<4?i+1:i+2} of the socket.`,{p:[29,36],k:'tally contact remote'}))]},
{id:'INPUT SELECT',p:30,w:'Settings of the analogue and DVI inputs.',f:[
 o('VIDEO','AUTO|NTSC|PAL','AUTO','Colour system of the VIDEO input. Choose it by hand when noise on the signal confuses the monitor.',{p:30}),
 o('NTSC SETUP','75|00','00','75 for NTSC signals with 7.5 % setup, 00 for signals without.',{p:30,k:'black level pedestal'}),
 o('YPBPR/RGB','YPBPR|RGB-VIDEO|RGB-COMP.','YPBPR','Signal on the four component sockets: YPBPR, RGB video, or RGB from a computer.',{p:30,k:'component computer pc vga'}),
 o('COMPONENT LEVEL','SMPTE|B75|B00','SMPTE','Level of the YPBPR signal: SMPTE, or Betacam with (B75) or without (B00) setup.',{p:30,k:'betacam'}),
 o('SELECT SYNC','INT|EXT','INT','INT takes the sync from the G or Y signal, EXT from the SYNC/HD socket.',{p:30,k:'external sync'}),
 sub('COMP.','COMP.','Opens the settings for a computer picture. It works with RGB-COMP. only.',{p:[30,31],k:'pc computer vga'}),
 o('DVI-D','DVI-VIDEO|DVI-COMP.','DVI-VIDEO','Signal on the DVI-D socket: video, or a computer picture.',{p:30,k:'pc computer'})]},
{id:'COMP.',p:31,from:'INPUT SELECT',w:'Place and sharpness of a computer picture on the RGB sockets.',f:[
 act('AUTOSETUP','Adjusts the computer picture by itself. The screen says COMPLETE, or INCOMPLETE if it did not work.',{p:31,k:'auto adjust pc'}),
 r('H POSITION',0,60,30,'Place of the picture from left to right.',{p:31}),r('V POSITION',0,60,30,'Place of the picture up and down.',{p:31}),
 r('PHASE',0,31,16,'Fine timing of the dots. Change it when small text is not sharp.',{p:31}),r('CLOCK',700,1800,1344,'Number of dots in a line. The factory value depends on the format, for example 1344 for 1024 × 768 at 60 Hz.',{p:31}),
 o('WXGA/XGA','XGA|WXGA','XGA','Goes between XGA and WXGA.',{p:31}),act('RESET','Puts position, phase and clock of this format back to the factory values.',{p:31})]},
{id:'AUDIO',p:32,w:'Sound for the speakers and headphones, and the level meter.',f:[
 o('INPUT SELECT','AUTO|ANALOG','AUTO','AUTO takes the sound in the SDI signal with SDI1 and SDI2, and the AUDIO sockets with the other inputs. ANALOG always takes the AUDIO sockets.',{p:32}),
 o('EMBEDDED SELECT L',CH,'CH1','SDI sound channel for the left speaker and ear.',{p:32}),o('EMBEDDED SELECT R',CH,'CH2','SDI sound channel for the right speaker and ear.',{p:32}),
 o('LEVEL METER',OO,'OFF','Sound level of the SDI signal, over the picture.',{p:[13,32],k:'audio meter vu'}),
 o('CH SELECT','8CH|4CH|2CH','8CH','Number of channels on the meter.',{p:32}),o('0 dB POINT',OO,'ON','Line at 0 dB on the meter.',{p:[13,32]}),o('CH INFO.',OO,'ON','Channel numbers beside the meter.',{p:[13,32]})]},
{id:'DISPLAY SETUP',p:33,w:'Waveform, vectorscope, time code and subtitles over the picture.',f:[
 o('WFM/VECTOR','OFF|WFM|VECTOR','OFF','Shows the waveform or, with an SDI input, the vectorscope.',{p:[26,33],k:'waveform vectorscope exposure'}),
 o('POSITION','LB|RB|RT|LT','RB','Corner for the scope: left or right bottom (LB, RB), right or left top (RT, LT).',{p:33}),
 o('VECTOR MODE','×8|×4|×2|×1','×1','Enlarges the vectorscope.',{p:33}),o('VECTOR SCALE','100%|75%','100%','Scale of the vectorscope, for 100 % or 75 % colour bars.',{p:33,k:'colour bars'}),
 o('TIME CODE',OO,'OFF','Shows the time code of an HD-SDI signal.',{p:[14,33]}),
 o('MODE SELECT','LTC|VITC|LUB|VUB','LTC','Kind of time code: LTC, VITC, or the user bits of either (LUB, VUB).',{p:[14,33],key:'TC MODE',k:'user bits'}),
 o('CLOSED CAPTION',OO,'OFF','Shows the subtitles in an NTSC signal on the VIDEO input.',{p:[14,33],k:'subtitles cc'}),
 o('MODE SELECT','CC4|CC3|CC2|CC1','CC1','Subtitle channel.',{p:33,key:'CC MODE',k:'subtitles'})]},
{id:'CONTROL',p:34,w:'Lock of the front, for remote control.',f:[
 o('CONTROL','LOCAL|REMOTE','LOCAL','REMOTE locks the front and shows a key. Only this page then still works in the menu.',{p:34,k:'lock key rs-232'}),
 o('LOCAL ENABLE','DISABLE|INPUT','DISABLE','What still works on the front while it is on REMOTE: nothing, or the INPUT SELECT buttons. The volume knob keeps working.',{p:34})]},
{id:'HOURMETER',p:34,w:'Hours of use.',f:[
 {n:'OPERATION',show:1,d:'XXXXXXH',w:'Hours that the monitor has been on. Above 262,800 hours it shows OVER.',p:34},{n:'LCD',show:1,d:'XXXXXXH',w:'Hours that the backlight has been on.',p:34}]}
];
window.LH17_PATH=(m,n,key)=>{const i=LH17_MENUS.findIndex(x=>x.id==m),j=LH17_MENUS[i].f.findIndex(f=>f.n==n&&(!key||f.key==key));return `m|${i}|${j}`};
})();
