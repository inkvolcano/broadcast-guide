/* Sony HDCU1700 menu and status screens, from manual pages 17 to 38. Shared by the guide and the menu simulator.
   @page manualpage TITLE :: what the page is for
   ITEM = field & field ; note      > in front: indented under the line above.
   field: a|*b|c (star = factory value), 0..100%/1*25 (range, unit, step, factory value), ! (press to run), ?text (display only), - (heading, no value), ip (address) */
const MENU_SRC={
'SYSTEM OPERATION':`
@S01 26 OUTPUT SELECT :: Chooses the picture this unit sends out, and the signals for the picture and waveform monitors.
OUTPUT = CAMERA|*BAR|TEST1|TEST2 ; The picture that goes out: the camera, colour bars or a test signal. TEST1 and TEST2 need contact with the camera.
PIX = *ENC|R|G|B|R&G|G&B|R&B|RGB ; Signal on the PIX connector, for a picture monitor.
WFM = *ENC|R|G|B|SEQ|R&G|G&B|R&B|RGB ; Signal on the WFM connector, for a waveform monitor.
@S02 26 GENLOCK PHASE :: Locks this unit to an external reference signal and sets the timing.
CONTROL = ? ; Shows REMOTE or LOCAL.
REFERENCE = ? ; Shows EXT IN when a reference signal comes in, or NONE.
GENLOCK = HD|*SD & ? ; Type of reference: HD or SD. Next to it the unit shows OK when locked or NG when not, and the format of the signal.
>H STEP = -8.29..9.48 µsec/.01*0.00 ; Horizontal timing in steps. With GENLOCK at HD the range is -3.01 to 3.45 µsec.
>COARSE = -99..99*0 ; Horizontal timing.
>SC PHASE = 0..359*0 ; Phase of the colour signal on the SD analog output. Only appears with an HKCU1003 board.
>V PHASE = 0..7*0 ; Vertical timing in lines.
>SUB-REF = ? ; Shows NONE or EXT IN, and the format. Only appears with an HKCU1003 board.
@S03 27 MULTI FORMAT :: Sets the video format of the whole camera system. A new FREQUENCY or CAMERA FORMAT works only after you turn the CCU off and on again.
FREQUENCY = -
>HD = *1.001|1.000 ; 1.001 is for 59.94, 29.97 and 23.98. 1.000 is for 50, 25 and 24.
>SD = *(525NTSC)|(625PAL) ; Follows the HD frequency.
CAMERA FORMAT = *1080/59.94I|1080/29.97PsF|1080/23.98PsF|720/59.94P|1080/59.94P(4K/HDR) ; These are the choices at 1.001. At 1.000 they are 1080/50I, 1080/25PsF, 1080/24PsF, 720/50P and 1080/50P(4K/HDR). What you can choose also depends on the camera.
FRAME CONVERT DELAY = 0.8|1.2|*1.6 ; Output delay for signals with a converted frame rate. Only appears at 1.001.
CCU VIDEO CONVERT = *DSB|ENB ; ENB converts 1080/59.94P or 1080/50P to 720/59.94P or 720/50P. Set FRAME SYNCHRO on page S07 to ON first. The conversion adds a delay. Only appears with an HKCU2007 or HKCU2040 board.
3G-SDI = Level A|*Level B ; Type of 3G-SDI signal (SMPTE 425).
HD-SD DELAY = Line|*Frame (1F)|0-Delay ; Timing of the SD signal that is made from the HD signal.
COMPONENT = RGB|*YCD ; Format of the component output. Only appears with an HKCU1003 board.
@S04 27 OUTPUT FORMAT :: Sets the format for each pair of SDI outputs. It works together with CAMERA FORMAT on page S03.
CAMERA TRANSMIT = *1080/59.94I|1080/29.97PsF|1080/23.98PsF|720/59.94P|1080/59.94P(4K/HDR) ; Format from the camera. It works together with CAMERA FORMAT on page S03. At 1.000 the list has the 50, 25 and 24 formats.
SLOT2 = - ; Shows the board name.
>1&2 = ? ; Format for SDI OUT 1 and 2 of slot 2. The choices depend on the board. In the manual's example for 1080/59.94I this is 1080/59.94I, and with 4K/HDR it is 4K/59.94P(2SI).
>3&4 = ? ; Format for SDI OUT 3 and 4 of slot 2. Example in the manual: M1080/59.94I. The M means that text appears in the picture.
>OETF = S-Log3|HLG_BT.2100|HLG_Live|*SDR ; Light curve (OETF) of the outputs of this slot. Only appears with an HKCU2040 board.
>COLOR = BT.2020|*BT.709 ; Colour space of the outputs of this slot. Only appears with an HKCU2040 board.
SLOT3 = - ; Shows the board name.
>1&2 = ? ; Format for SDI OUT 1 and 2 of slot 3. Example in the manual: 525/59.94I.
>3&4 = ? ; Format for SDI OUT 3 and 4 of slot 3. Example in the manual: M525/59.94I.
>OETF = S-Log3|HLG_BT.2100|HLG_Live|*SDR ; Light curve (OETF) of the outputs of this slot. Only appears with an HKCU2040 board.
>COLOR = BT.2020|*BT.709 ; Colour space of the outputs of this slot. Only appears with an HKCU2040 board.
@S05 29 SD ASPECT :: Sets how the wide HD picture fits on the SD outputs.
SD ASPECT = SQUEEZE|*EDGE CROP|LETTER BOX ; Squeeze the picture, cut off the sides, or show all of it with black bars.
SD LB SEL = *16:9|15:9|14:9|13:9 ; Picture shape for LETTER BOX.
H-POSITION = -99..99*0 ; Moves the picture sideways. Display only with SQUEEZE or LETTER BOX.
>CENTER = *ON|OFF ; Centres the picture sideways. Display only with SQUEEZE or LETTER BOX.
V-POSITION = -99..99*0 ; Moves the picture up or down. Display only with SQUEEZE or EDGE CROP.
>CENTER = *ON|OFF ; Centres the picture up and down. The manual shows (ON) as the factory value, because EDGE CROP is chosen. Display only with SQUEEZE or EDGE CROP.
H-INTERP = *A|B|C|D|E ; Horizontal filter of the down converter.
V-INTERP = *A|B|C|D|E ; Vertical filter of the down converter.
@S06 29 RETURN FORMAT :: Tells the unit which format each return picture has.
RET1 = *1080/59.94I (PsF)|1080/23.97PsF|720/59.94P|525/59.94I (PsF)|NTSC ; Format of return 1. The choices depend on the output format. At 1.000 they are 1080/50I (PsF) (factory), 1080/24PsF, 720/50P, 625/50I (PsF) and PAL. SD formats also ask for SQUEEZE (factory), EDGE CROP or LETTER BOX, and 16:9 (factory), 15:9, 14:9 or 13:9.
RET2 = *1080/59.94I (PsF)|1080/23.97PsF|720/59.94P|525/59.94I (PsF)|NTSC ; Format of return 2.
RET3 = *1080/59.94I (PsF)|1080/23.97PsF|720/59.94P|525/59.94I (PsF)|NTSC ; Format of return 3.
RET4 = *NTSC ; Format of return 4. It is always NTSC or PAL.
AUTO SCAN = ! ; Finds the format of the return signals. If the result is not valid, the old setting flashes for 5 seconds and stays.
LINK TO MAIN = *MANUAL|AUTO ; Links the return signal to the main signal.
@S07 30 RETURN SETUP :: Extra settings for the return pictures.
FRAME SYNCHRO = OFF|*ON ; Frame synchroniser for the return signal.
RETURN BUFFER = *NORMAL|EXTEND ; Extends the buffer for the return signal.
SD-RETURN = -
>MATRIX = OFF|*ON ; Applies the HD colour matrix to an SD return signal.
>LB LINE = 360|*364 ; Number of picture lines for letterbox.
>ASPECT = *MANUAL|AUTO ; AUTO links the picture shape to the setting of this unit.
RETURN-TO-RETURN = -
>MODE = *NORMAL|SMOOTH ; SMOOTH is available when the return signal is HD-SDI.
@S08 30 CCU VIDEO :: Colour of the composite output and the single-colour picture.
VBS-CHROMA = OFF|*ON ; Colour on the composite (VBS) output.
MONO-COLOR = *OFF|ON ; Shows the picture in one colour.
>PHASE = 0..358*0 ; The colour used by MONO-COLOR.
>SATURATION = -99..99*0 ; How strong that colour is.
@S09 30 3D SETTINGS :: Settings for a 3D camera pair. This page needs an HKCU2007 board, and 3D MODE works only with the HDFA-200 expansion.
3D MODE = *OFF|ON
3D OUTPUT = *3D MONITOR|RIGHT ONLY|LEFT ONLY ; Picture on the 3D monitor output.
3D MONITOR = *SPLIT SCREEN|SIDE BY SIDE|ANAGLYPH|50% MIX|DIFFERENCE|DIFF Y ONLY|MIRROR|CROP SPLIT|V SPLIT|CHECKER BOARD|LINE BY LINE ; How the left and right pictures are shown together.
>POSITION = -99..99*0 ; Place of the split, or the mix ratio. Only appears with 3D MODE at ON.
>MIX CHROMA = *ON|OFF ; Shows colour in the MIX display.
>DIFF MODE = *L-R|R-L ; Which picture is subtracted from which.
>V SPLIT MODE = *L/R|R/L ; Swaps the left and right half.
>BORDER LINE = *OFF|ON ; Line between the two halves.
CHANNEL ID = *OFF|ON ; Shows the channel ID on this output.
@S10 30 4K/HDR :: High dynamic range output. This page needs an HKCU2040 board.
HDR MODE = *OFF|LIVE HDR ; OFF is normal SDR. LIVE HDR uses more of the range of the camera and sends out HDR video.
SDR GAIN = -15.0..0.0 dB/.1*0.0 ; Gain of the SDR output. Works only with LIVE HDR.
HDR CONTRAST = ? ; Shows the contrast of the HDR output, 100 to 566%. It follows SDR GAIN and works only with LIVE HDR.
BLACK OFFSET = -99.9..99.9/.1*0.0 ; Black level of the HDR output. Works only with LIVE HDR.`,
'CCU CONFIGURATION':`
@C01 31 COLOR BAR :: Chooses the colour bars for the HD and SD outputs.
4K/HD-BAR = -
>SEL = *BAR 16:9 (100%)|BAR 16:9 (75%)|SMPTE 16:9 (BLACK)|SMPTE 16:9 (-I/Q)|BAR 4:3 (100%)|BAR 4:3 (75%)|SMPTE 4:3 (BLACK)|SMPTE 4:3 (-I/Q)|MF-ARIB (75%)|MF-ARIB (100%)|MF-ARIB (+I)|MF-SMPTE (-I,Q)|MF-SMPTE (75%,Q)|MF-SMPTE (100%,Q)|MF-SMPTE (+I,Q)|HD-CUSTOM|SDI CHECK FIELD|Y-RAMP|Y/C-RAMP|HD-CUSTOM2 ; Type of HD colour bars.
>MF CB = *MODIFY|EVEN ; Setting for multi-format colour bars.
>SLOPE = *WIDE|NARROW ; Chroma band of the colour bars.
SD-BAR = *SMPTE|EIA|FULL|95%|NTSC100%|Y/C-RAMP|Y-RAMP & DSB|*ENB ; Type of SD colour bars for NTSC. For PAL: SMPTE (factory), EIA, EBU, 95%, PAL100%, Y/C-RAMP and Y-RAMP. ENB shows the SD bars you chose. DSB makes them from the HD bars.
2SI DIA MARKER = *OFF|ON ; Puts a diamond pattern in the lower right corner of the 4K bars. OK appears there when links 1 to 4 are connected in the right order. Only appears with an HKCU2040 board.
BAR-CHARA = ON|*OFF ; Shows your text in the colour bars. You write it on page C02.
GRAY = *ON|OFF ; Picture when the camera has no power: a gray screen with ON, colour bars with OFF.
MOVING SYMBOL = ON|*OFF ; A moving symbol in the colour bars.
>TYPE = *0|1|2 ; Type of symbol.
>SIZE = *SMALL|LARGE
@C02 32 BAR CHARACTER :: Text that appears in the colour bars, such as the camera name.
BAR CHARACTER = ? ; Text lines 1 to 12. Press the knob to get a cursor and a list of letters. Turn to a letter and press. INS adds a space, DEL deletes, RET goes back, END stores the text and ESC cancels.
ALL CLEAR = ! ; Clears all the text.
@C03 32 MONITOR 1 :: Brightness of the text in the monitor pictures.
CHARACTER = -
>WHITE-LEVEL = 0..107%/.5*71.5 ; Brightness of the letters on the monitor output.
>BLACK-LEVEL = 0..107%/.5*0 ; Black border around the letters.
PIX CHARACTER = - ; Only appears with an HKCU1001 or HKCU1003 board.
>WHITE-LEVEL = 0..107%/.5*75.0 ; Brightness of the letters on the PIX output.
>BLACK-LEVEL = 0..107%/.5*0 ; Black border around the letters.
@C04 33 MONITOR 2 :: Level marks and frame markers in the monitor picture.
LEVEL GATE = *---|1&2|1|2|OFF ; Marks parts of the picture within a level range. --- appears without a camera, when the output is not CAMERA, or when the gate marker is on.
>Y-LEVEL1 = 0..108%*49 & 0..108%*61 & -99..99*-25 ; Lowest and highest level of gate 1, then the zebra setting.
>Y-LEVEL2 = 0..108%*74 & 0..108%*108 & -99..99*-25 ; Lowest and highest level of gate 2, then the zebra setting.
GATE-MARKER = ---|ON|*OFF & -99..99*0 ; Shows the gate signal, and its level.
MODULATION = ---|ON|*OFF & -99..99*0 ; Darkens the area outside 4:3 when EDGE CROP is on, and the level of that area.
MARKER = ON|*OFF & *4:3|13:9|14:9|EU VISTA|VISTA|CINEMA|FOLLOW DC ; Frame marker and its shape.
@C05 33 I/F SETUP :: Shows the boards inside, and sets what some connectors do.
BOARD = ? ; Column heads: FRONT and REAR.
SLOT1 = ?(NONE) => (NONE) ; The boards at the front and rear of slot 1.
SLOT2 = ? ; Names of the boards at the front and rear of slot 2. The unit finds them by itself.
SLOT3 = ? ; Names of the boards at the front and rear of slot 3.
DSUB-15 = *MIC-REMOTE|WF-REMOTE ; Job of the MIC REMOTE connector.
CHARA/SYNC = *CHARACTER|SYNC ; Job of the CHARACTER/SYNC connector.
REAR PREVIEW = *MOMENTARY|TOGGLE ; How the rear preview output works.
@C06 33 MIC GAIN :: Gain of the microphones on the camera.
CAM MIC GAIN = -
>CH1 = ---|20|30|40|50|*60 & ?dB ; Choices depend on the microphone. --- appears without a camera.
>CH2 = ---|20|30|40|50|*60 & ?dB ; The manual says "Display only" here.
@C07 33 AUDIO OUT :: Sets the audio outputs that carry the camera's microphones.
DELAY = 0..3840FS*0 ; Delay of the camera's microphone sound.
ANALOG OUT = *MIC 1/2|AES|EBU ; Signal for the analog outputs.
CH1 LEVEL = *0|+4|-20 ; Output level of AUDIO OUT CH1.
>ADJUST = -99..99*0 ; Fine setting for CH1.
CH2 LEVEL = *0|+4|-20 ; Output level of AUDIO OUT CH2.
>ADJUST = -99..99*0 ; Fine setting for CH2.
@C08 34 INTERCOM :: Matches this unit to the intercom system in the building or truck.
INTERCOM CH = 1CH|*2CH ; Number of intercom channels.
SYSTEM INTERFACE = -
>PRODUCER = *4WIRE|RTS|CLEAR COM ; Type of intercom system on the producer line.
>CANCEL LVL = -99..99*0 ; Reduces your own voice on the producer line.
>TERMINATION = *(OFF)|ON ; ON adds 200 Ω. For RTS or CLEAR COM only.
>ENGINEER = *4WIRE|RTS|CLEAR COM ; Type of intercom system on the engineer line.
>CANCEL LVL = -99..99*0 ; Reduces your own voice on the engineer line.
>TERMINATION = *(OFF)|ON ; ON adds 200 Ω. For RTS or CLEAR COM only.
PGM1 INPUT = -20|*0|+4 & ?dBu ; Level of program audio input 1.
PGM2 INPUT = -20|*0|+4 & ?dBu ; Level of program audio input 2.
@C09 34 FRONT INCOM :: Settings for the headset on the front panel.
SWITCHES = ? ; Shows the position of the two intercom switches, such as (MIC OFF) and (PROD). The manual gives this line no name.
INCOM MIC = CARBON|ECM|*DYNAMIC ; Type of headset microphone. CARBON gives power and 20 dB gain, ECM gives power and 40 dB, DYNAMIC gives no power and 60 dB.
>MIC TYPE = BALANCE|*UNBALANCE ; Balanced or unbalanced microphone.
>MIC GAIN = -6dB|*0dB|+6dB
SIDE TONE = 0..99*50 ; How loud you hear yourself.
PGM MIX = *OFF|INCOM+PGM|L-INCOM/R-PGM ; Program sound in the headset: none, mixed with the intercom, or intercom left and program right.
PGM SEL = *PGM1|PGM2|PGM1 + PGM2 ; Which program sound you hear.
>PGM1 LVL = 0..99*50
>PGM2 LVL = 0..99*50
@C10 34 PROMPT/TRUNK 1 :: Teleprompter channels and data lines to the camera.
PROMPTER CH = ?1CH ; Number of teleprompter signals. This unit has one.
TRUNK LINE = -
>CH = 1CH|*2CH ; Number of data channels.
>IF = *232C|422A ; Type of data line.
>RATE = ? ; Speed of the line: 38, 19, 75 or 150 Kbps.
@C11 35 VIDEO SETUP :: Small settings for the SD and analog outputs.
SETUP = *ON|OFF|--- ; Adds a setup level to the composite and component signals. --- appears with PAL.
SD BLK CLP = OFF|*ON ; Clips the SD picture at 0% black.
Q FILTER = *WD|NA ; Bandwidth of the Q filter. Only appears with an HKCU1001 or HKCU1003 board.
G/Y SYNC = *OFF|ON ; Sync on the green signal of the component output. Same boards.
VCS RELAY = OFF|*ON ; PIX and WFM output setting. Same boards.
@C12 35 VIDEO ADJUST 1 :: Fine level setting of the analog outputs. Needs an HKCU1001 or HKCU1003 board.
VBS = -
>LEVEL = -99..99*0 ; Brightness of the VBS output.
>CHROMA = -99..99*0 ; Colour of the VBS output.
PIX = -
>LEVEL = -99..99*0 ; Brightness of the PIX output.
>CHROMA = -99..99*0 ; Colour of the PIX output.
WFM = -
>LEVEL = -99..99*0 ; Level of the WFM output.
>CHROMA = -99..99*0 ; Colour of the WFM output.
G/Y LEVEL = -99..99*0 ; Level of the G/Y output. Needs another VDA board of the HKCU1003.
B/B-Y LEVEL = -99..99*0 ; Level of the B/B-Y output. Needs the same board.
R/R-Y LEVEL = -99..99*0 ; Level of the R/R-Y output. Needs the same board.
@C13 35 MENU SETTINGS :: How the menu itself behaves.
RESUME = *ON|OFF ; Opens the menu at the page you used last.
ALARM JUMP = ON|*OFF ; Jumps to the page about an error when one occurs in the menu.
RE DIRECTION = - ; Turning direction of the CONTROL knob.
>CATEGORY = *STD|RVS ; In the CCU MENU list. With STD, clockwise goes down.
>PAGE = *STD|RVS ; When you flip pages. With STD, clockwise goes to the next page.
>ITEM = *STD|RVS ; When you move the pointer. With STD, clockwise goes down.
>DATA = *STD|RVS ; When you change a value. With STD, clockwise goes to the next choice.
@C14 36 DISPLAY :: Chooses which texts appear on the status screen.
MESSAGE = *ALL|WARNING|OFF ; Which messages appear: all, warnings and menu messages, or menu messages only.
MASTER GAIN = *ON|OFF ; Shows the gain.
EVS/SHUTTER = *ON|OFF ; Shows the shutter and ECS setting.
ND FILTER = *ON|OFF ; Shows the ND filter.
CC FILTER = *ON|OFF ; Shows the colour filter.
IRIS = *ON|OFF ; Shows the lens opening.
EXTENDER = *ON|OFF ; Shows EX when the lens extender is in use.
@C15 36 DATE :: Clock of this unit.
DATE/TIME = ? ; You set it as 20YY/MM/DD hh:mm.
TIME ZONE = ? ; From -11h59m to +11h59m.
@C16 36 TALLY INPUT :: Matches the tally inputs to the signal from your switcher.
R-TALLY = *CONTACT|POWER (24V)|POWER (TTL) ; Red tally.
G-TALLY = *CONTACT|POWER (24V)|POWER (TTL) ; Green tally.
Y-TALLY = *CONTACT|POWER (24V)|POWER (TTL) ; Yellow tally.
@C17 36 ALARM SETTINGS :: Turns off alarms you do not want to see.
FORCE LEGACY = OFF|*ON ; Alarm for the forced LEGACY mode.
SUB REF NONE = OFF|*ON ; Alarm when there is no sub-reference signal.
SUB REF INVALID = OFF|*ON ; Alarm when the sub-reference signal is not valid.
@C18 36 TRANSMIT :: How the camera and this unit are connected.
TRANSMIT = AUTO|HIGH BIT RATE|HD-SDI|*(HD-SDI) ; Speed of the fibre link. It normally stays at HD-SDI. AUTO and HIGH BIT RATE need an HKCU2007 board.
CABLE = *CAMERA CABLE|COAX ; How the camera is connected.
TRIAX ADAPTER = -
>TYPE = *DISABLE|A-TRIAX|D-TRIAX ; Type of triax adapter.
>MODE = AUTO TRIAX|FIBER ; Transmission of the triax adapter. The manual marks no factory value.
@C19 36 SPIRIT LEVEL :: The level indicator in the picture. This page needs a serial lens on the HDC1700 camera.
INDICATOR = *OFF|ON|--- ; Shows the spirit level.
REVERSE = *OFF|ON ; OFF moves the indicator to the tilted side, ON to the other side.
H POSITION = 0..99*50 ; Place of the indicator, left to right.
V POSITION = 0..99*50 ; Place of the indicator, up and down.
@C20 36 BOARD SETUP :: Settings for each output board.
BOARD SELECT = *DRX2|DRX3|RC|(DPR) ; First choose the board. DRX2 and DRX3 need an HKCU2007, DPR needs an HKCU2040.
>EMBED AUDIO = *ON|OFF ; Puts sound in the SDI signal.
>META DATA EMBED = *OFF|ON ; Puts metadata in the SDI signal.
>PAYLOAD ID = *LATEST|2002|2010|2011|2017 ; Version of the payload ID of the video.
>INTER LOCK = *OFF|ON ; Links the format of SDI outputs 3 and 4.
@C21 37 OTHERS :: Camera number, the SW button, the sync output and the camera menu.
ASSIGNABLE = *NONE|BARS|CLEAN|CAM POWER|FORCE LEGACY|REF LOCAL HD|REF LOCAL SD ; Job of the SW button. BARS: colour bars. CLEAN: text on all outputs on or off. CAM POWER: camera power. FORCE LEGACY: LEGACY communication. REF LOCAL HD or SD: genlock to local HD or SD.
CCU NO = 0..96*0 ; Number of this camera, shown on the front panel. You can also choose a letter, A to Z.
SYNC OUT = *SD SYNC|HD SYNC ; Signal of the CHARACTER/SYNC connector when it works as a sync output.
REF 10F BB = *OFF|ON ; Set to ON when the reference is black burst with 10 Field ID.
CAM MENU = *OFF|ON ; Shows the menu of the camera here. While it is on, you cannot use the CCU CONFIGURATION menu. It does not appear when SD goes out.`,
'NETWORK SETTINGS':`
@N01 38 IP ADDR SET :: Network address of this unit.
HOST IP ADDRESS = ip ; Address of this unit.
SUB NET MASK = ip ; From 0.0.0.0 to 255.255.255.254.
DEFAULT GATEWAY = ip
SET = ! ; Stores the addresses. The unit asks SET OK? and you press once more.
@N02 38 LAN SETTINGS :: Speed and type of the network connection.
AUTO NEGOTIATION = *ON|OFF ; Sets speed and communication by itself.
AUTO MDIX = *ON|OFF ; Sets the type of line by itself.
CONNECT CONFIGURATION = -
>CONNECT SPEED = 10M|*100M ; Only with AUTO NEGOTIATION at OFF.
>DUPLEX MODE = HALF|*FULL ; Only with AUTO NEGOTIATION at OFF.
>MDI/MDIX SELECT = *MDI|MDIX ; Type of communication line.
LINK CONDITION = ? ; Shows UP when connected or DOWN when not.
SET = ! ; Stores the settings. The unit asks SET OK? and you press once more.
@N03 38 CNS SETTINGS :: How this unit talks to the control panels.
CNS MODE = *LEGACY|BRIDGE|MCS ; Communication mode for the control panels.
MCS MODE = ?(CLIENT) ; The CCU is always a client.
CCU NO = 0..96~blank*0 ; Number of this unit in the network.
MASTER IP ADDRESS = ip ; Address of the master device, for MCS mode.
@N04 38 NETWORK RESET :: Puts the whole NETWORK SETTINGS menu back to factory values.
ALL RESET = ! ; The unit asks NET SETTINGS RESET OK? and you press once more.`,
};
const MENU={};
for(const [m,src] of Object.entries(MENU_SRC)){MENU[m]=[];let par='';for(const l of src.trim().split('\n')){
 if(l[0]=='@'){const [,no,p,t,w]=l.match(/^@(\S+) (\d+) (.*?) :: (.*)$/);MENU[m].push({menu:m,no,p:+p,t,what:w,items:[]});par='';continue}
 const [,sub,n,r]=l.match(/^(>?)(.*?) = (.*)$/),i=r.indexOf(' ; '),f=i<0?r:r.slice(0,i),note=i<0?'':r.slice(i+3);if(!sub)par=n;
 const one=s=>{s=s.trim();if(s=='!')return{k:'run'};if(s=='-')return{k:'head'};if(s[0]=='?')return{k:'show',v:s.slice(1)};
  const q=s.match(/^(-?[\d.]+)\.\.(-?[\d.]+?)([^\d*\/.][^*\/]*)?(?:\/([\d.]+))?\*(-?[\d.]+)$/);if(q)return{k:'num',a:+q[1],b:+q[2],u:(q[3]||'').split('~')[0],z:(q[3]||'').split('~')[1],s:+(q[4]||1),d:+q[5],dp:Math.max(...[q[1],q[4]||'',q[5]].map(x=>(x.split('.')[1]||'').length))};
  const o=s.split('|'),d=o.findIndex(x=>x[0]=='*');return{k:'opt',o:o.map(x=>x.replace(/^\*/,'')),d}};
 const ip=f=='ip';MENU[m].at(-1).items.push({n,sub:!!sub,full:sub?par+' '+n:n,note,ip,f:ip?[0,1,2,3].map(()=>one('0..255*0')):f.split(' & ').map(one)})}}
const numText=(f,v)=>f.z&&!v?f.z:v.toFixed(f.dp)+f.u;
const optText=x=>x.ip?'network address (factory 0.0.0.0)':x.f.filter(f=>f.k!='head'&&(f.k!='show'||f.v||x.f.length==1)).map(f=>f.k=='run'?'press to run':f.k=='show'?(f.v&&x.f.length>1?f.v:'display only'):f.k=='num'?`${f.z?f.z+', '+(f.a+1):f.a} to ${f.b}${f.u} (factory ${numText(f,f.d)})`:f.o.join(', ')+(f.d>=0?` (factory ${f.o[f.d]})`:'')).join('; ');

/* Status screens exactly as drawn in the manual: 24 letters by 12 lines. [manual page, name, what it tells you, lines] */
const STATUS=[[17, "Camera settings 1", "Gain, shutter speed, shutter on or off, ND filter, lens opening, lens extender (EX), digital extender (D.EX) and colour filter (CC). Messages from the automatic setup appear in the empty area. Without a camera each item shows a dash.",{0:" 6dB      1/2000    OFF",11:"ND:1 F:4.7 EX  D.EX CC:B"}],
[17, "Camera settings 2", "WHT is white balance, BLK black balance, BLK γ black gamma, FLR flare and DTL the detail level.",{0:" 6dB      1/2000    OFF",2:"WHT  R:  0    BLK  R:  0",3:"     G:  0         G:  0",4:"     B:  0         B:  0",5:"                   M:0.0",7:"BLK γ         FLR  R:  0",8:" :  0              G:  0",9:"DTL                B:  0",10:" :  0              M:  0",11:"ND:1 F:4.7 EX"}],
[18, "Camera settings 3", "Settings of the SD picture. SD Matrix is the colour matrix and SD Detail the sharpness of the down converter.",{2:"SD Matrix: ON",3:"CC Reduction: ON",4:" Coring: 0 Level : 35",5:"SD Detail: ON",6:" Level : 0 Comb  :  0",7:" Limit : 0 Lim-w :  0",8:" Crisp : 0 Lim-b :  0",9:" LDKnee: 0 LDGain:  0",10:" Ratio : 0",11:" Freq  : 0",0:" EC   0 H:A V:A γ: 0"}],
[18, "System status", "Reference signal and whether it is locked, the camera and its format, the output formats and the return formats.",{0:"*System Status*     1/17",2:"Ref:HD       Lock",3:"Camera :HDC1700(HB)",4:" 1080/59.94I",5:"HD Main:1080/59.94I",6:"HD Conv:-------------",7:"SD Conv:525/59.94I",8:"RET1:1080/59.94I(PsF)",9:"RET2:1080/59.94I(PsF)",10:"RET3:1080/59.94I(PsF)",11:"RET4:1080/59.94I(PsF)"}],
[18, "CCU hardware", "Name and test result of each board, in slots A to C and 1 to 3.",{0:"                    2/17",6:"** Diagnosis **",7:"A:AT   :OK   1:",8:"B:AVP  :OK   2:DRX   OK",9:"C:DTX  :OK   3:RC    OK"}],
[18, "System check 1", "Light level at the camera and at this unit, the fan, the time since power-on, the power supply, the cable length and the serial number.",{0:"*System Diag 1/3*   3/17",2:"Optical Condition",3:" CAMERA        OK",4:" CCU           OK",6:" Fan Power     OK",7:" Timer         56H",8:" CCU Power     AC  OK",9:" Fiber Cable   ~100m",11:"SerialNo 00002002"}],
[18, "System check 2", "Cable, data and power of the camera, and of the device on the RCP/CNU connector.",{0:"*System Diag 2/3*   4/17",2:"  CAMERA  Cable Connect",3:"          Data  OK",4:"          Power OK",5:"  RCP/CNU Cable Connect",6:"          Data  OK",7:"          Power OK"}],
[19, "System check 3", "Intercom choice of this unit, the intercom microphones of the camera, and the gain of the camera microphones.",{0:"*System Diag 3/3*   5/17",2:"Intercom",3:"  CCU     System",5:"Intercom MIC",6:"  CAMERA  ENG    ON",7:"          PROD  OFF",9:"CAM MIC Gain    Local",10:"          CH1   60dB",11:"          CH2   60dB"}],
[19, "Network check 1", "MAC address, connection speed and whether the LAN connection works.",{0:"*Network Diag 1/3*  6/17",2:"MacAddress 00014A-xxxxxx",3:"Auto Negotiation:  ON",4:"Auto MDIX       :  ON",5:"Connect Speed   :  100M",6:"Duplex Mode     :  FULL",7:"MDI/MDIX Select :  MDIX",9:"Link Status     :OK"}],
[19, "Network check 2", "Communication mode, CCU number and the address of the master device.",{0:"*Network Diag 2/3*  7/17",2:"CNS Mode  : MCS",4:"CCU No.   : (1)",5:"Master IP Address",6:"     192.168.  0.100"}],
[19, "Network check 3", "Network address, subnet mask and gateway of this unit.",{0:"*Network Diag 3/3*  8/17",3:"IP Addr :192.168.  0.101",4:"NetMask :255.255.255.  0",5:"Def GW  :192.168.  0.254"}],
[19, "AT board", "System frequency, camera format, reference signal, HD-SD delay and the power of the AT and VIF boards.",{0:"*AT Diag*           9/17",2:"System Frequency:1.001",3:"CAM Format Setting",4:"       1080/59.94I",6:"Reference   :HD Remote",7:"Line Delay  :Line(90H)",8:"Power Supply:OK",9:"PLD Version :4.00 Done",11:"VIF Power   :OK"}],
[19, "AVP board", "Power and version of the AVP board, and power of the ADO board.",{0:"*AVP Diag*         10/17",7:"Front Power:OK",9:"PLD Version:1.00  Done",11:"ADO Power  :OK"}],
[20, "DTX board", "Return delay, the return channel in use, and power and version of the boards.",{0:"*DTX Diag*         11/17",3:"Return Delay  :F/S",5:"Active Ret CH :2CH",7:"Front Power:OK",9:"PLD Version:1.00  Done",11:"Rear:SDI     Power:OK"}],
[20, "Slot 1", "The boards in slot 1. In the manual's example the slot is empty.",{0:"*Slot1 Diag*       12/17",7:"Front:None",11:"Rear :--------"}],
[20, "Slot 2", "Output formats of slot 2, the colour bars, and the names and power of the front and rear boards.",{0:"*Slot2 Diag*       13/17",2:"1&2: 1080/59.94I",3:"3&4:M1080/59.94I",4:"HD CB:BAR 16:9(100%)",5:"SD CB:SMPTE",7:"Front:RC       Power:OK",9:"PLD Version:1.00  Done",11:"Rear :HIF      Power:OK"}],
[20, "Slot 3", "The boards in slot 3. What you see depends on the board.",{0:"*Slot3 Diag*       14/17",7:"Front:None     Power:OK",9:"PLD Version:1.00  Done",11:"Rear :HIF      Power:OK"}],
[20, "SDP board", "Power and version of the SDP board.",{0:"*SDP Diag*         15/17",7:"Power:OK",9:"PLD Version:1.00  Done"}],
[20, "Camera hardware", "Test result of the camera.",{0:"*CAMERA Diag*      16/17",2:"      ALL BOARD OK"}],
[21, "ROM versions", "Software version of the camera and of this unit.",{0:"*ROM Version*      17/17",2:"CAMERA HDC1700",3:"       1.00    11.12.20",4:"CCU    HDCU1700",5:"       1.00    11.12.20"}],
[20, "Slot 1 with an HKCU2040", "What slot 1 shows when the 4K/HDR board is installed: the 4K output formats, the state of each SDI output, and the boards.",{0:"*Slot1 Diag*       12/20",2:"1&2: 4K/59.94P(12G)",3:"3&4: 4K/59.94P(12G)",4:"HD CB:BAR 16:9(100%)",5:"SDI Out  1   2   3   4",6:" Status: OK  OK  OK  OK",7:"Front:DPR      Power:OK",9:"PLD Version:1.00  Done",10:"            2.00",11:"Rear :DIF      Power:OK"}]];
