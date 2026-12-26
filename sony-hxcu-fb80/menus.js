/* Sony HXCU-FB80 menu and status screens, from manual pages 16 to 33. Shared by the guide and the menu simulator.
   @page manualpage TITLE :: what the page is for
   ITEM = field & field ; note      > in front: indented under the line above.
   field: a|*b|c (star = factory value), 0..100%/1*25 (range, unit, step, factory value), ! (press to run), ?text (display only), - (heading, no value), ip (address) */
const MENU_SRC={
'SYSTEM OPERATION':`
@S01 23 OUTPUT SELECT :: Chooses the picture this unit sends out, the signal for the picture monitor, and the laser for the fibre.
OUTPUT = *CAMERA|BAR|TEST1|TEST2 ; The picture that goes out: the camera, colour bars or a test signal. TEST1 and TEST2 need contact with the camera.
PIX = *ENC|R|G|B|R&G|G&B|R&B|RGB ; Signal on the PIX connector.
LASER DIODE = ON|*OFF ; Turns the light from this unit into the fibre on or off. You need ON when you use only plain fibre cable. The unit shows (ON) when the cable also supplies the camera with power.
@S02 23 GENLOCK PHASE :: Locks this unit to an external reference signal and sets the timing.
REFERENCE = ? ; Shows NONE or EXT IN.
GENLOCK = ? ; Shows HD or SD, OK when locked or NG when not, and the format of the signal.
H STEP = -8.29..9.48 μs/.01*0.00 ; Horizontal timing in steps. This is the range with an SD reference. With an HD reference it is -3.01 to 3.45 μs.
COARSE = -99.9..99.9/.1*0.0 ; Horizontal timing.
SC PHASE = 0..359*0 ; Phase of the colour signal.
V PHASE = 0..7*0 ; Vertical timing in lines.
SYNC OUT = HD SYNC|*SD SYNC ; Signal on the SYNC connector.
@S03 23 MULTI FORMAT :: Sets the video format of the camera and this unit. A new FREQUENCY or CAMERA FORMAT works only after you turn the unit off and on again.
FREQUENCY = *59.94Hz|50Hz & ? ; System frequency. (525 NTSC) belongs to 59.94 Hz and (625 PAL) to 50 Hz.
CAMERA FORMAT = *1080/59.94I|1080/29.97PsF|1080/59.94P|1080/23.98PsF|720/59.94P ; At 50 Hz the choices are 1080/50I, 1080/25PsF, 1080/50P and 720/50P. 1080/59.94P, 1080/50P and 1080/23.98PsF work only with an HXC-FB80. With LIVE HDR only 1080I and 1080P stay.
OETF = ? ; Light curve of the camera: HLG_LIVE or SDR.
@S04 24 OUTPUT FORMAT :: Sets the format for each pair of SDI outputs. What you can choose depends on the camera format on page S03.
SLOT-NO = - ; The first number is the slot: 1 for the HD/SD outputs, 2 for the 4K/3G/HD TRUNK outputs.
1-1&2 = 1080/59.94I|525/59.94I ; Format of SDI outputs 1 and 2 of slot 1.
1-3&4 = M1080/59.94I|M525/59.94I ; Format of SDI outputs 3 and 4 of slot 1.
2-1&2 = 1080/59.94P|4K/59.94P SQD|4K/59.94P 2SI|4K/59.94P 12G ; Format of SDI outputs 1 and 2 of slot 2. 4K needs an HXC-FB80, a 1080P camera format and HDR MODE at OFF.
2-3&4 = ? ; Shows the format of SDI outputs 3 and 4 of slot 2. It follows the line above.
3G-SDI = *Level A|Level B ; Type of 3G-SDI signal (SMPTE 425).
HD TRUNK = *OFF|ON ; ON sends the HD TRUNK picture to SDI outputs 3 and 4. OFF sends the main picture there. Only appears with HDR MODE at OFF.
COLOR = *BT.709|BT.2020 ; Colour space of the 4K output. Only appears with a 4K format.
@S05 24 SD ASPECT :: Sets how the wide HD picture fits on the SD outputs.
SD ASPECT = SQUEEZE|*EDGE CROP|LETTER BOX ; Squeeze the picture, cut off the sides, or show all of it with black bars.
SD LB SEL = *16:9|15:9|14:9|13:9 ; Picture shape for LETTER BOX.
H POSITION = -99..99*0 ; Moves the picture sideways. Display only with SQUEEZE, or with LETTER BOX at 16:9.
>CENTER = *ON|OFF ; Centres the picture sideways. Display only with SQUEEZE, or with LETTER BOX at 16:9.
V POSITION = -99..99*0 ; Moves the picture up or down. Display only with SQUEEZE or EDGE CROP.
>CENTER = *ON|OFF ; Centres the picture up and down. Display only with SQUEEZE or EDGE CROP.
H INTERP = *A|B|C|D|E ; Horizontal filter of the down converter.
V INTERP = *A|B|C|D|E ; Vertical filter of the down converter.
@S06 25 RETURN SET :: Chooses which input goes to each of the four return channels of the camera.
RET-1 = *SDI-1(HD)|SDI-1(SD)|SDI-2(HD)|SDI-2(SD)|VBS-1|VBS-2 & *SQUEEZE|EDGE CROP|LETTER BOX & *16:9|15:9|14:9|13:9 ; Which input goes to return 1, and how an SD picture fits. The last two choices disappear with an HD input.
RET-2 = SDI-1(HD)|SDI-1(SD)|SDI-2(HD)|*SDI-2(SD)|VBS-1|VBS-2 & *SQUEEZE|EDGE CROP|LETTER BOX & *16:9|15:9|14:9|13:9 ; Which input goes to return 2, and how an SD picture fits. The last two choices disappear with an HD input.
RET-3 = SDI-1(HD)|SDI-1(SD)|SDI-2(HD)|SDI-2(SD)|*VBS-1|VBS-2 & *SQUEEZE|EDGE CROP|LETTER BOX & *16:9|15:9|14:9|13:9 ; Which input goes to return 3, and how an SD picture fits. The last two choices disappear with an HD input.
RET-4 = SDI-1(HD)|SDI-1(SD)|SDI-2(HD)|SDI-2(SD)|VBS-1|*VBS-2 & *SQUEEZE|EDGE CROP|LETTER BOX & *16:9|15:9|14:9|13:9 ; Which input goes to return 4, and how an SD picture fits. The last two choices disappear with an HD input.
@S07 25 HD HDR :: High dynamic range for HD. It works only with an HXC-FB80 with software 1.10 or later.
HDR MODE = LIVE HDR|*OFF ; LIVE HDR sends out HDR and SDR video. OFF is normal SDR. The unit asks MODE CHANGE OK? and restarts. With LIVE HDR there is no 4K output.
SDR GAIN = -7.5dB|-6.0dB|-4.5dB ; Gain of the SDR output. Only with LIVE HDR.
HDR BLACK OFFSET = -99.9..99.9/.1*0.0 ; Black level of the HDR picture. Only with LIVE HDR. `,
'CCU CONFIGURATION':`
@C01 26 COLOR BAR :: Chooses the colour bars for the 4K/HD and SD outputs.
4K/HD BAR = -
>SEL = *BAR 16:9 (100%)|BAR 16:9 (75%)|SMPTE 16:9 (BLACK)|SMPTE 16:9 (-I/Q)|BAR 4:3 (100%)|BAR 4:3 (75%)|SMPTE 4:3 (BLACK)|SMPTE 4:3 (-I/Q)|MF-ARIB (75%)|MF-ARIB (100%)|MF-ARIB (+I)|MF-SMPTE (-I,Q)|MF-SMPTE (75%,Q)|MF-SMPTE (100%,Q)|MF-SMPTE (+I,Q)|HD-CUSTOM|SDI CHECK FIELD|Y-RAMP|Y/C-RAMP|HD-CUSTOM2 ; Type of colour bars. Slot 2 can show other bars than you chose when it sends 4K or HDR.
>MF CB = *MODIFY|EVEN ; Setting for multi-format colour bars.
>SLOPE = *WIDE|NARROW ; Chroma band of the colour bars.
SD BAR = *SMPTE|EIA|FULL|95%|NTSC100%|Y/C-RAMP|Y-RAMP ; Type of SD colour bars for NTSC. For PAL: SMPTE (factory), EIA, EBU, 95%, PAL100%, Y/C-RAMP and Y-RAMP.
BAR CHARA = ON|*OFF ; Shows a text in the colour bars. Write the text on page C02.
2SI DIAMOND MARKER = *OFF|ON ; Puts a diamond pattern in the lower right corner of the 4K bars. You read OK there when links 1 to 4 are connected in the right order.
GRAY = *ON|OFF ; What goes out when the camera is off: ON gives a grey picture, OFF gives colour bars.
@C02 27 BAR CHARACTER :: The text in the colour bars, 12 places.
BAR CHARACTER = ? ; Texts 1 to 12 in the colour bars.
ALL CLEAR = ! ; Clears all the texts.
@C03 27 MONITOR 1 :: Brightness of the text in the pictures.
CHARACTER = - ; Text in the colour bars.
>WHITE LEVEL = 0.0..107.0%/.1*71.5 ; Brightness of the letters in the colour bars.
>BLACK LEVEL = 0.0..107.0%/.1*0.0 ; Level of the border around those letters.
PIX CHARACTER = - ; Text on the PIX output.
>WHITE LEVEL = 75.0..107.0%/.1*75.0 ; Brightness of the letters on the PIX output.
>BLACK LEVEL = 0.0..25.0%/.1*0.0 ; Level of the border around those letters.
@C04 28 MONITOR 2 :: Level gates (zebra) and markers in the monitor picture.
LEVEL GATE = 1&2|1|2|*OFF ; Shows which parts of the picture lie between two levels. The unit shows --- when no camera is connected, when the output is not CAMERA, or when GATE MARKER is on.
Y LEVEL1 = 0..108%*49 & 0..108%*61 ; Lowest and highest level of gate 1.
>(no name) = -99..99*-25 ; Strength of the zebra pattern of gate 1. The manual gives this line no name.
Y LEVEL2 = 0..108%*74 & 0..108%*108 ; Lowest and highest level of gate 2.
>(no name) = -99..99*-25 ; Strength of the zebra pattern of gate 2. The manual gives this line no name.
GATE MARKER = ON|*OFF & -99..99*0 ; Shows the gate signal, and sets its level.
MODULATION = ON|*OFF & -99..99*0 ; Mask for the 4:3 picture shape when EDGE CROP is used, and the level of the mask.
MARKER = ON|*OFF & *4:3|13:9|14:9|EU VISTA|VISTA|CINEMA|FOLLOW DC ; Shows a marker for another picture shape, and which one.
@C05 28 MIC/AUDIO :: Gain of the camera microphones and level of the audio outputs.
CAM MIC GAIN = -
>CH1 = 20|30|40|50|*60 & ?dB ; Gain of camera microphone 1. The unit shows --- when no camera is connected.
>CH2 = 20|30|40|50|*60 & ?dB ; Gain of camera microphone 2. The unit shows --- when no camera is connected.
AUDIO OUTPUT = -
>CH1 LEVEL = -20|*0|+4 & ?dBu ; Level of AUDIO OUTPUT CH-1.
>CH2 LEVEL = -20|*0|+4 & ?dBu ; Level of AUDIO OUTPUT CH-2.
@C06 28 INTERCOM :: Settings for the intercom system on the INTERCOM/TALLY/PGM connector.
CAMERA = ? ; Shows the line and the microphone of the camera operator: ENG or PROD, with MIC ON or MIC OFF.
SYSTEM I/F = *4WIRE|RTS|CLEAR COM ; Type of intercom system.
CANCEL LVL = -99..99*0 ; Takes your own voice out of the intercom sound.
TERMINATION = ON|OFF ; 200-ohm termination for RTS or CLEAR COM. With 4WIRE the unit shows (OFF) and you cannot change it.
PGM INPUT = -20|*0|+4 & ?dBu ; Level of the program sound input.
@C07 29 FRONT INCOM :: Settings for the headset on the front panel.
(no name, first line) = ? ; Position of the MIC/PGM switch: MIC ON, MIC OFF or PGM ON. The manual gives this line no name.
(no name, second line) = ? ; Position of the INTERCOM switch: PROD or ENG. The manual gives this line no name.
INCOM MIC = CARBON|ECM|*DYNAMIC ; Type of headset microphone. CARBON: with power, 20 dB gain. ECM: with power, 40 dB gain. DYNAMIC: no power, 60 dB gain.
MIC TYPE = BALANCE|*UNBALANCE ; Wiring of the headset microphone.
MIC GAIN = -6dB|*0dB|+6dB ; Gain of the headset microphone.
SIDE TONE = 0..99*50 ; How loud you hear your own voice.
PGM MIX = *OFF|INCOM+PGM|L-INCOM/R-PGM ; Program sound in the headset: not at all, mixed with the intercom, or intercom left and program right.
PGM SEL = OFF|*PGM|MIC1|MIC2|MIC1+MIC2 ; What you hear as program sound.
PGM LEVEL = 0..99*50 ; Volume of the program sound.
@C08 29 PROMPT/TRUNK :: Settings for the trunk lines and the HD prompter.
TRUNK IF = *232C|422A ; Type of the TRUNK connector. The unit shows ---- when SUB CMD is at TRUNK IF.
HD PROMPTER = ? ; Shows ENABLE or DISABLE.
FRAME SYNC = ON|*OFF ; Frame synchroniser on or off.
HD TRUNK = ? ; Shows ENABLE or DISABLE.
SUB CMD = OFF|*TRUNK IF ; The manual lists the choices but does not explain this item. The unit shows -------- when it is not available.
@C09 29 VIDEO SETUP :: Settings for the NTSC composite signal. With PAL the unit shows -- on both lines.
SETUP = ON|*OFF ; Black setup on the composite output.
Q FILTER = *NARROW|WIDE ; Bandwidth of the Q filter.
@C10 29 VIDEO ADJUST :: Level of the composite and the picture monitor output.
VBS = - ; Composite outputs VBS 1 and 2.
>LEVEL = -99..99*0 ; Level of the composite output.
>CHROMA = -99..99*0 ; Colour strength of the composite output.
PIX = - ; Picture monitor output.
>LEVEL = -99..99*0 ; Level of the PIX output.
>CHROMA = -99..99*0 ; Colour strength of the PIX output.
@C11 30 MENU SETTINGS :: How the menu and the CONTROL knob work.
RESUME = *ON|OFF ; ON opens the menu at the page you saw last.
RE DIRECTION = - ; Turning direction of the CONTROL knob. STD is normal, RVS is reversed.
>CATEGORY = *STD|RVS ; Direction in the list of menus.
>PAGE = *STD|RVS ; Direction when you change the page.
>ITEM = *STD|RVS ; Direction when you go to another line.
>DATA = *STD|RVS ; Direction when you change a value.
@C12 30 DISPLAY :: Chooses what appears on the status screen with the camera settings.
MESSAGE = *ALL|WARNING|OFF ; Which messages appear. OFF still shows the messages of the menu itself.
ALARM JUMP = ON|*OFF ; Jumps to the right page when there is an error.
MASTER GAIN = *ON|OFF ; Shows the gain.
ECS/SHUTTER = *ON|OFF ; Shows the shutter or ECS value.
ND FILTER = *ON|OFF ; Shows the ND filter.
CC FILTER = *ON|OFF ; Shows the colour filter.
IRIS = *ON|OFF ; Shows the lens opening.
EXTENDER = *ON|OFF ; Shows the lens extender.
@C13 30 DATE :: Date, time and time zone.
DATE/TIME = ? ; Year, month, day, hours and minutes, on a 24-hour clock.
TIME ZONE = ? ; From -11 hours 59 minutes to +11 hours 59 minutes.
@C14 30 OTHERS :: Preview button, laser memory and the camera menu.
REAR PREVIEW = *MOMENTARY|TOGGLE ; How the PREVIEW button on a remote control panel works. MOMENTARY: preview while you hold it. TOGGLE: press for on, press again for off.
LASER DIODE ON BACKUP = ENABLE|*OFF ; ENABLE keeps the LASER DIODE setting of page S01 when you turn the unit off. With OFF the laser starts at OFF.
CAM MENU = *ON|OFF ; The manual lists the choices but does not explain this item.
@C15 31 FRONT PANEL 1 :: Jobs of SW1, SW2 and the CUSTOM knob, and how the knobs on the front work.
ASSIGNABLE/CUSTOM = -
>SW1 = *NOT ASSIGN|GAMMA OFF|DTL OFF|SD DTL OFF|BLK GAMMA|KNEE OFF|AUTO KNEE|5600K|CAM POWER|LASER ON|TLCS|ND|CC|D.EX|SLS|SDR GAIN ; Job of the SW1 button.
>SW2 = *NOT ASSIGN|GAMMA OFF|DTL OFF|SD DTL OFF|BLK GAMMA|KNEE OFF|AUTO KNEE|5600K|CAM POWER|LASER ON|TLCS|ND|CC|D.EX|SLS|SDR GAIN ; Job of the SW2 button.
>VOLUME = *NOT ASSIGN|HD GAMMA|SD GAMMA|DTL LEVEL|HD DTL LEVEL|4K DTL LEVEL|SD DTL LEVEL|BLK GAMMA|HDR BLK OFFSET ; Job of the CUSTOM knob.
VOLUME MODE = - ; ABS follows the position of the knob. REL changes the value from where it is.
>IRIS = REL|*ABS ; IRIS knob.
>M BLACK = *REL|ABS ; MASTER BLACK knob.
>R/B BLACK = *REL/BLACK|ABS/BLACK|REL/FLARE|ABS/FLARE ; BLACK/FLARE knobs: relative or absolute, for black or for flare.
>R/B WHITE = *REL|ABS ; WHITE knobs.
@C16 32 FRONT PANEL 2 :: How much the knobs change in relative mode, and the brightness of the button lamps.
VOLUME REL COEFF = - ; 1/1 is the full range, 1/2 half of it and 1/4 a quarter.
>IRIS = 1/1|*1/2|1/4 ; Range of the IRIS knob in relative mode. 1/1 is the full range, 1/2 half of it and 1/4 a quarter.
>M BLACK = 1/1|1/2|*1/4 ; Range of the MASTER BLACK knob in relative mode. 1/1 is the full range, 1/2 half of it and 1/4 a quarter.
>R/B BLACK = 1/1|*1/2|1/4 ; Range of the BLACK/FLARE knobs in relative mode. 1/1 is the full range, 1/2 half of it and 1/4 a quarter. The unit shows (FLARE) when the knobs work on flare.
>R/B WHITE = 1/1|1/2|*1/4 ; Range of the WHITE knobs in relative mode. 1/1 is the full range, 1/2 half of it and 1/4 a quarter.
>CUSTOM = 1/1|*1/2|1/4 ; Range of the CUSTOM knob in relative mode. 1/1 is the full range, 1/2 half of it and 1/4 a quarter.
SW BRIGHT = *NORMAL|LOW ; Brightness of the lamps in the buttons.
@C17 32 FRONT PANEL 3 :: Chooses which controls the LOCK switch on the front locks.
AWB = *ON|OFF ; Automatic white balance.
ABB = *ON|OFF ; Automatic black balance.
ATW = *ON|OFF ; ATW button.
BARS = *ON|OFF ; BARS button.
CALL = ON|*OFF ; CALL button.
PANEL = ON|*OFF ; PANEL ACTIVE button.
A-SW1 = *ON|OFF ; SW1 button.
A-SW2 = *ON|OFF ; SW2 button.
INCOM = *ON|OFF ; Intercom controls.
STANDARD = *ON|OFF ; STANDARD button.
IRIS AT = *ON|OFF ; AUTO button for the iris.
SHUT-ECS = *ON|OFF ; ECS button.
SHUT = *ON|OFF ; Shutter ON button.
GAIN-U/D = *ON|OFF ; MASTER GAIN lever.
SHUT-U/D = *ON|OFF ; SHUTTER lever.
PRST WHT = *ON|OFF ; PRESET button.
VOLUME = *ON|OFF ; The adjustment knobs.
MENU = *ON|OFF ; Menu controls.`,
'NETWORK SETTINGS':`
@N01 33 TCP/IP SETTING :: Network address of this unit.
IP ADDRESS = ip ; Address of this unit.
SUBNET MASK = ip ; From 0.0.0.0 to 255.255.255.254.
DEFAULT GATEWAY = ip ; Address of the gateway.
SET = ! ; Stores the addresses. The unit asks SET OK? and you press once more.
@N02 33 LAN SETTINGS :: Speed and type of the network connection.
AUTO NEGOTIATION = *ON|OFF ; Sets speed and communication by itself.
CONNECTION SPEED = 10M|*100M ; Only with AUTO NEGOTIATION at OFF.
DUPLEX MODE = HALF|*FULL ; Only with AUTO NEGOTIATION at OFF.
LINK CONDITION = ? ; Shows UP when connected or DOWN when not.
SET = ! ; Stores the settings. The unit asks SET OK? and you press once more.
@N03 33 CNS SETTINGS :: How this unit talks to the control panels.
CNS MODE = *LEGACY|BRIDGE|PC CONTROL|MCS ; LEGACY: panel on a CCA-5 cable only. BRIDGE: one panel directly over a network cable. PC CONTROL: the HZC-RCP5 software over the network. MCS: a master device, such as an MSU-1000, over the network.
CCU NO = 0..96*0 ; Number of this unit. You can also choose a letter, A to Z. With MCS only 0 to 24.
MASTER IP ADDRESS = ip ; Address of the PC in PC CONTROL mode, or of the master device in MCS mode.
@N04 33 NETWORK RESET :: Puts the network settings back to factory values.
ALL RESET = ! ; Puts all network settings back.`};
const MENU={};
for(const [m,src] of Object.entries(MENU_SRC)){MENU[m]=[];let par='';for(const l of src.trim().split('\n')){
 if(l[0]=='@'){const [,no,p,t,w]=l.match(/^@(\S+) (\d+) (.*?) :: (.*)$/);MENU[m].push({menu:m,no,p:+p,t,what:w,items:[]});par='';continue}
 const [,sub,n,r]=l.match(/^(>?)(.*?) = (.*)$/),i=r.indexOf(' ; '),f=i<0?r:r.slice(0,i),note=i<0?'':r.slice(i+3);if(!sub)par=n;
 const one=s=>{s=s.trim();if(s=='!')return{k:'run'};if(s=='-')return{k:'head'};if(s[0]=='?')return{k:'show',v:s.slice(1)};
  const q=s.match(/^(-?[\d.]+)\.\.(-?[\d.]+?)([^\d*\/.][^*\/]*)?(?:\/([\d.]+))?\*(-?[\d.]+)$/);if(q)return{k:'num',a:+q[1],b:+q[2],u:(q[3]||'').split('~')[0],z:(q[3]||'').split('~')[1],s:+(q[4]||1),d:+q[5],dp:Math.max(...[q[1],q[4]||'',q[5]].map(x=>(x.split('.')[1]||'').length))};
  const o=s.split('|'),d=o.findIndex(x=>x[0]=='*');return{k:'opt',o:o.map(x=>x.replace(/^\*/,'')),d}};
 const ip=f=='ip';MENU[m].at(-1).items.push({n,sub:!!sub,full:sub?par+' '+n:n,note,ip,f:ip?[0,1,2,3].map(()=>one('0..255*0')):f.split(' & ').map(one)})}}
const numText=(f,v)=>f.z&&!v?f.z:v.toFixed(f.dp)+f.u;
const optText=x=>x.ip?'network address (factory 0.0.0.0)':x.f.filter(f=>f.k!='head'&&(f.k!='show'||f.v||x.f.length==1)).map(f=>f.k=='run'?'press to run':f.k=='show'?(f.v&&x.f.length>1?f.v:'display only'):f.k=='num'?`${f.z?f.z+', '+(f.a+1):f.a} to ${f.b}${f.u} ${x.n=='HDR BLACK OFFSET'?'':`(factory ${numText(f,f.d)})`}`:f.o.join(', ')+(f.d>=0?` (factory ${f.o[f.d]})`:'')).join('; ');

/* Status screens as drawn in the manual: 24 letters by 12 lines. [manual page, name, what it tells you, lines] */
const STATUS=[[16, "Camera settings 1", "Gain, shutter speed, shutter on or off, ND filter, lens opening, lens extender (EX) and colour filter (CC). Messages from the automatic setup appear in the empty area. Without a camera each item shows a dash.", {"0": " 6dB      1/2000    OFF", "11": "ND:1 F:4.7 EX       CC:A"}], [16, "Camera settings 2", "White balance, black balance, BLK γ (black gamma), flare and DTL (detail level).", {"0": " 6dB      1/2000    OFF", "2": "White              Black", "3": "R:  0              R:  0", "4": "G:  0              G:  0", "5": "B:  0              B:  0", "6": "                   M:0.0", "7": "BLK γ              Flare", "8": " :  0              R:  0", "9": "DTL                G:  0", "10": " :  0              B:  0", "11": "ND:1 F:4.7 EX"}], [17, "System status 1", "The camera and its format, the light curve (OETF), the reference signal, and the formats of the four pairs of outputs.", {"0": "*System Status  1/2*", "2": "HXC-FB80   1080/59.94P", "3": "       (OETF : HLG_LIVE)", "4": "Reference:Free Lock", "5": "SLOT1-1&2:1080/59.94I", "6": "SLOT1-3&4:1080/59.94I", "7": "SLOT2-1&2:4K/59.94P 2SI", "8": "       (OETF : HLG_LIVE)", "9": "SLOT2-3&4:4K/59.94P 2SI", "10": "       (OETF : SDR)"}], [17, "System status 2", "Which input goes to each return channel.", {"0": "*System Status  2/2*", "2": "HXC-FB80   1080/59.94I", "3": "       (OETF : HLG_LIVE)", "5": "Return-1 :SDI-1(HD)", "6": "Return-2 :SDI-2(SD)", "7": "Return-3 :VBS-1", "8": "Return-4 :VBS-2"}], [17, "Boards", "Test result of the DPR board, the AT board and the front panel.", {"0": "*Diagnosis*         3/14", "4": "  DPR  :OK", "5": "  AT   :OK", "6": "  Front Panel : OK"}], [17, "System check 1", "Light level at the camera and at this unit, the fan, the time since power-on, the power supply and the serial number.", {"0": "*System Diag 1/3*   4/14", "2": "Optical Condition", "4": " CAMERA    OK", "5": " CCU       OK", "7": " Fan Power OK", "8": " Timer     0H", "9": " CCU Power OK", "11": "SerialNo 00000000"}], [17, "System check 2", "Cable, data and power of the camera and of the device on the REMOTE connector. The two bars show the light level at the camera and at this unit.", {"0": "*System Diag 2/3*   5/14", "2": "  CAMERA  Cable Connect", "3": "          Data  OK", "4": "          Power OK", "5": "  REMOTE  Cable Connect", "6": "          Data  OK", "7": "          Power OK", "9": "  CAM:□□▒▒▒■■■◄ Green", "10": "  CCU:□□▒▒▒■■■◄ Green"}], [17, "System check 3", "Intercom choice of this unit and of the camera, and the gain of the camera microphones.", {"0": "*System Diag 3/3*   6/14", "2": " Intercom", "3": "   CCU FRONT  ENG", "4": "              PGM ON", "5": "   CAMERA     ENG", "6": "              MIC ON", "7": " CAM MIC Gain", "8": "   CH1(FRONT) 60dB", "9": "   CH2(REAR)  60dB", "11": " SUB CMD      --------"}], [18, "Network check 1", "MAC address, connection speed and whether the network connection works.", {"0": "*Network Diag 1/3*  7/14", "2": "MacAddress:000000-000000", "3": "Auto Negotiation: ON", "4": "Connection Speed:100M", "5": "Duplex Mode     :HALF", "7": "Link Status     :OK"}], [18, "Network check 2", "Communication mode and number of this unit.", {"0": "*Network Diag 2/3*  8/14", "2": "CNS Mode     :BRIDGE", "4": "CCU No.      :1"}], [18, "Network check 3", "Network address, subnet mask and gateway of this unit.", {"0": "*Network Diag 3/3*  9/14", "3": "IP Address", "4": "       0.  0.  0.  0", "5": "Subnet Mask", "6": "       0.  0.  0.  0", "7": "Default Gateway", "8": "       0.  0.  0.  0"}], [18, "AT board", "Formats and state of the slot 2 outputs, and the logic and power of the AT board.", {"0": "*AT Diag*          10/14", "4": "SLOT2-1&2:4K/59.94P 2SI", "5": "SLOT2-3&4:4K/59.94P 2SI", "6": "SDI OUT:1 2 3 4", "7": " STATUS1 OK OK OK OK", "8": " STATUS2 OK OK OK OK", "9": "PLD Status :OK", "10": "      AT   :1.00", "11": "AT  POWER  :OK"}], [18, "DPR board", "Reference signal, the chosen colour bars, and the logic and power of the DPR board.", {"0": "*DPR Diag*         11/14", "2": "Reference :HD", "4": "4K/HD CB", "5": "        :BAR 16:9(100%)", "6": "SD CB :SMPTE", "7": "PLD Status:OK", "8": "    SY :1.00", "9": "    POST :1.00", "10": "IIC :OK", "11": "DPR POWER:OK"}], [18, "Front panel", "Jobs of SW1, SW2 and the CUSTOM knob, and the brightness of the button lamps.", {"0": "*Front Panel Diag* 12/14", "2": "Assignable/Custom", "3": " SW1     :CAM POWER", "4": " SW2     :5600K", "5": " VOLUME  :SD DTL Level", "7": "SW Bright:Normal", "9": "IIC      :OK"}], [19, "Camera hardware", "Test result of the camera.", {"0": "*CAMERA Diag*      13/14", "2": "      ALL BOARD OK"}], [19, "ROM versions", "Software version of the camera and of this unit.", {"0": "*ROM Version*      14/14", "2": "CAMERA HXC-FB80", "3": "       1.00     XX.XX.XX", "4": "CCU    HXCU-FB80", "5": "       1.00     XX.XX.XX"}]];
