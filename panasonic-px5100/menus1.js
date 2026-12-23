/* Panasonic AJ-PX5100 menu, part 1 (manual p. 155-177). Names, options and factory settings follow the operating instructions DVQP1798XA; explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = group inside it ("## ." = back to lines in the menu itself), - = a level deeper, "- ." = back up, @ = manual page.
   "oo" = ON, OFF.  "ed" = ENABLE, DISABLE. */
(()=>{
const lp=(a,f)=>a.map(f).join('\n');
const show=(n,w,d='ON',x='')=>`${n}|Shows or hides ${w}.|oo|${d}|${x}`;
const REM=' With a remote control unit or extension control unit connected, the menu only shows the value.';
const AX=[['R','red'],['R-R-Mg','the step between red and red-magenta'],['R-Mg','the range between red and magenta'],['Mg','magenta'],['Mg-B','the range between magenta and blue'],['B','blue'],['B-Cy','the range between blue and cyan'],['Cy','cyan'],['Cy-G','the range between cyan and green'],['G','green'],['G-Yl','the range between green and yellow'],['Yl','yellow'],['Yl-Yl-R','the step between yellow and yellow-red'],['Yl-R','the range between yellow and red'],['Yl-R-R','the step between yellow-red and red']];
const SAT=[34,22,20,6,5,0,'−3','−5',0,6,'−2',14,25,28,43],PH=[0,10,5,3,4,0,0,12,15,10,10,6,22,7,13];
const GAINS='−6dB, −3dB, 0dB, 3dB, 6dB, 9dB, 12dB, 15dB, 18dB, 21dB, 24dB, 27dB, 30dB';
const LMH=(n,k,g,h,v,c,m)=>`## ${n} SETTING|What the camera does with the GAIN switch at ${k}.
[S] MASTER GAIN|The gain that belongs to this switch position.|${GAINS}|${g}|−6dB needs HIGH SENS. at SHOOTING MODE in [S] CAMERA SETTING.
H.DTL LEVEL|Strength of the sharpening from left to right.|0…63|${h}
V.DTL LEVEL|Strength of the sharpening from top to bottom.|0…31|${v}
DTL CORING|Keeps noise out of the sharpening.|0…60|${c}
H.DTL FREQ.|How fine the detail is that gets sharpened from left to right.|0…31|18
LEVEL DEPEND.|Less sharpening in the dark parts. With a high value also in the bright parts.|0…5|1
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|${m}
BLACK GAMMA|The curve in the dark parts. Minus presses them together, plus opens them up.|−8, −7, −6, −5, −4, −3, −2, −1, OFF, 1, 2, 3, 4, 5, 6, 7, 8|OFF
B. GAMMA RANGE|Up to which level BLACK GAMMA works: about 20% (1), 30% (2) or 40% (3).|1, 2, 3|1
[S] MATRIX TABLE|The colour table for the linear matrix at this switch position.|A, B, OFF|A
[S] COLOR CORRECT|The correction of 15 separate colours at this switch position.|oo|ON`;
const T50='1/60, 1/120, 1/250, 1/500, 1/1000, 1/2000, HALF, 180.0deg, 172.8deg, 144.0deg, 120.0deg, 90.0deg, 45.0deg',T60=T50.replace('1/60','1/100');
const SPD=['1/100','1/120','1/250','1/500','1/1000','1/2000'];
const sel=i=>`POSITION${i} SEL|The speed that belongs to POSITION${i}.|${T60}|${SPD[i-1]}|The list is for 59.94 Hz. At 50 Hz it has 1/60 in place of 1/100${i==1?', and that is then the factory setting':''}.`;
const UF='INHIBIT, S.GAIN, DS.GAIN, S.IRIS, I.OVR, S.BLK, B.GAMMA, D.ZOOM, ATW, ATW LOCK, Y GET, DRS, ASSIST, C.TEMP, FBC, WFM, AUD CH1/3, AUD CH2/4, REC SW, RET SW, PRE REC, SLOT SEL, USB MODE, PLAYLIST, EVF CLR, REC MEDIA, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD SETUP DATA, VF/LCD HLG';
const U34=x=>`INHIBIT, Y GET, ASSIST, REC SW, RET SW, PRE REC, SLOT SEL, USB MODE, PLAYLIST, ${x}, REC DURING UPLOAD, UPLOAD LIST, STREAMING START, LOAD SETUP DATA`;
const user=(n,b,o,d)=>`${n}|The function of the ${b} button.|${o}|${d}|The meaning of each function is on page 68. A second choice sets how long to press: NORMAL (at once, the factory setting) or 1sec.`;
const led=(n,w,d)=>`${n}|Lights the ! lamp of the viewfinder ${w}.|oo|${d}|Only with a viewfinder that has the ! lamp.`;
const mark=`CENTER MARK|The mark in the centre: 1 large cross, 2 large with an open centre, 3 small cross, 4 small with an open centre.|1, 2, 3, 4, OFF|1
SAFETY MARK|The shape of the safety zone: 1 a box, 2 only the corners.|1, 2, OFF|2
SAFETY AREA|The size of the safety zone.|80%…100%|90%
FRAME MARK|Shows a frame for another picture shape.|oo|OFF
FRAME SIG|The shape of that frame. VISTA is 16:8.65 and CNSCO is 16:6.81.|4:3, 13:9, 14:9, VISTA, CNSCO|4:3`;
const box=(w)=>`USER BOX|Shows a box of your own ${w}.|oo|OFF
USER BOX WIDTH|The width of the box.|1…100|13
USER BOX HEIGHT|The height of the box.|1…100|13
USER BOX H POS|The place of its centre from left to right.|−50…50|0
USER BOX V POS|The place of its centre from top to bottom.|−50…50|0`;
window.PX5_KIT={mark,box,show};
(window.PX5_TXT=window.PX5_TXT||[]).push(`
@155
# PAINT|Fine adjustment of the picture, meant for use with a waveform monitor and by video engineers. Not available while the thumbnail screen is open.
## RB GAIN CONTROL|The red and blue gain at each position of the WHITE BAL switch.
R GAIN AWB PRE|Red gain at WHITE BAL PRST.|−200…200|0|${REM}
B GAIN AWB PRE|Blue gain at WHITE BAL PRST.|−200…200|0|${REM}
R GAIN AWB A|Red gain at WHITE BAL A.|−200…200|0|${REM}
B GAIN AWB A|Blue gain at WHITE BAL A.|−200…200|0|${REM}
R GAIN AWB B|Red gain at WHITE BAL B.|−200…200|0|${REM}
B GAIN AWB B|Blue gain at WHITE BAL B.|−200…200|0|${REM}
AWB A GAIN OFFSET|After an automatic white balance at A: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
AWB B GAIN OFFSET|After an automatic white balance at B: ON keeps your red and blue gain, OFF puts them back to 0.|oo|OFF
## RGB BLACK CONTROL|Black level and flare.
MASTER PED|The black level of the whole picture.|−200…200|16|${REM}
${lp([['R','red'],['G','green'],['B','blue']],([a,b])=>`${a} PEDESTAL|The black level of ${b}.|−100…100|0|${REM}`)}
PEDESTAL OFFSET|After an automatic black balance: ON keeps your red, green and blue black levels, OFF puts them back to 0.|oo|OFF
${lp([['R','red'],['G','green'],['B','blue']],([a,b])=>`${a=='B'?'@156\n':''}${a} FLARE|Corrects stray light in ${b}. It is added to the value of LENS FILE ADJ. in the MAINTENANCE menu.|−100…100|0|${REM}`)}
## MATRIX|The linear matrix, which sets how the three colours mix.
${lp(['L','M','H'],g=>`[S] ${g} MATRIX TABLE|The colour table with the GAIN switch at ${g}.|A, B, OFF|A`)}
[S] MATRIX TABLE|The table that the six lines below change.|A, B|A
${lp([['R-G','red and green',30,24],['R-B','red and blue','−5',10],['G-R','green and red','−1',4],['G-B','green and blue',3,12],['B-R','blue and red','−1',5],['B-G','blue and green',2,20]],([n,w,a,b])=>`MATRIX ${n}|The matrix between ${w}.|−63…63|${a}|This is the factory setting of table A. In table B it is ${b}.`)}
@157
## COLOR CORRECTION|Changes 15 separate colours: how strong they are (SAT) and their hue (PHASE).
${lp(['L','M','H'],g=>`[S] ${g} COLOR CORRECT|The correction of 15 colours with the GAIN switch at ${g}.|oo|ON`)}
${lp(AX,([n,w],i)=>`${n} (SAT)|How strong ${w} is.|−63…63|${SAT[i]}`).replace(/undefined/g,'')}
${AX.map(([n,w],i)=>`${n=='B-Cy'?'@158\n':''}${n} (PHASE)|The hue of ${w}.|−63…63|${PH[i]}`).join('\n')}
${LMH('LOW','L','0dB',12,15,1,'0.45')}
@159
${LMH('MID','M','6dB',8,12,8,'0.45')}
@160
${LMH('HIGH','H','12dB',6,10,12,'0.55')}
## ADDITIONAL DTL|More settings for the sharpening.
KNEE APE LVL|Sharpening in the bright parts.|OFF, 1, 2, 3, 4, 5|2
DTL GAIN(+)|Strength of the bright side of the outlines.|−31…31|0
DTL GAIN(−)|Strength of the dark side of the outlines.|−31…31|0
DTL CLIP|The level where the sharpening signal is cut off.|0…63|0
DTL SOURCE|From which mix of red, green and blue the sharpening is made.|(R+G)/2, (G+B)/2, (2G+R+B)/4, (3G+R)/4, R, G|(R+G)/2
MASTER DTL|The sharpening as a whole.|−31…31|0
@161
## SKIN TONE DTL|Sharpening for skin on its own, so that skin looks smoother.
[S] SKIN TONE DTL|Which of the three skin tone tables are used.|A, B, C, AB, AC, BC, ABC, OFF|OFF
[S] ZEBRA VF|Marks the skin area with stripes in the viewfinder, while this group is open.|oo|OFF
[S] ZEBRA SDI OUT1|Marks the skin area with stripes at SDI OUT1, while this group is open.|oo|OFF
[S] ZEBRA MONI|Marks the skin area with stripes at SDI OUT2, HDMI OUT and VIDEO OUT, while this group is open.|oo|OFF
DETECT TABLE|The table that you fill or change.|A, B, C|A
SKIN TONE GET|Reads the colour near the centre mark into the table chosen at DETECT TABLE.
SKIN DTL EFFECT|How strongly the skin tone sharpening works.|0…63|16
I CENTER|The middle of the skin area on the I axis.|0…255|35
I WIDTH|The width of the skin area along the I axis.|0…255|55
Q WIDTH|The width of the skin area along the Q axis.|0…90|10
Q PHASE|Turns the skin area, measured from the Q axis.|−180…179|0
@162
## KNEE/LEVEL|How bright parts, black and white are kept within limits.
MASTER PED|The black level of the whole picture.|−200…200|16
[S] MANUAL KNEE|Uses KNEE MASTER POINT and SLOPE when the AUTO KNEE switch is at OFF.|oo|ON
KNEE MASTER POINT|The level where the bright parts start to be pressed together, in steps of 0.5%.|70.0%…107.0% (0.5 step)|93.0%|Does nothing with FILM-REC or VIDEO-REC at GAMMA MODE SEL.
KNEE MASTER SLOPE|How strongly they are pressed together.|0…99|85|Does nothing with FILM-REC or VIDEO-REC at GAMMA MODE SEL.
[S] WHITE CLIP|Limits white to the level below.|oo|ON
WHITE CLIP LVL|The highest level of white.|90%…109%|109%
A.KNEE POINT|The point of the automatic knee, with the OUTPUT switch at CAM and AUTO KNEE at ON.|80%…107%|90%
A.KNEE LVL|The level that the automatic knee aims for.|100…109|107
A.KNEE RESPONSE|The speed of the automatic knee. A low number is faster.|1…8|4
CHROMA LEVEL|How strong all colours are. OFF gives a picture without colour.|OFF, −99%…40%|0%
DRS MODE|How DRS treats the colour in bright parts: natural (MODE1) or more vivid (MODE2).|MODE1, MODE2|MODE1
DRS EFFECT DEPTH|How strongly DRS presses the bright parts together.|1, 2, 3|1
[S] HI-COLOR SW|Gives strong colours more room.|oo|ON
HI-COLOR LVL|How much room HI-COLOR gives.|1…32|32
@163
## GAMMA|The brightness curve of the picture.
MASTER GAMMA|The gamma, in steps of 0.01.|0.30…0.75|0.45
R GAMMA|The gamma of red.|−15…15|0
B GAMMA|The gamma of blue.|−15…15|0
GAMMA MODE SEL|The shape of the curve. SD lifts dark parts more than HD. FILMLIKE1 to 3 keep more and more of the highlights. FILM-REC and VIDEO-REC are cine curves, HLG is for high dynamic range.|HD, SD, FILMLIKE1, FILMLIKE2, FILMLIKE3, FILM-REC, VIDEO-REC, HLG|HD|FILM-REC, VIDEO-REC and HLG switch off the auto knee. For FILMLIKE3 the manual advises MANUAL KNEE ON, KNEE MASTER POINT 85.0% and SLOPE 50.
F-REC DYNAMIC LVL|The dynamic range with FILM-REC.|200%, 300%, 400%, 500%, 600%|600%|Only works with FILM-REC.
F-REC BLACK STR LVL|How far black is opened up with FILM-REC.|0%…30%|0%|Only works with FILM-REC.
V-REC KNEE SLOPE|The knee slope with VIDEO-REC.|150%, 200%, 250%, 300%, 350%, 400%, 450%, 500%|500%|Only works with VIDEO-REC.
V-REC KNEE POINT|The knee point with VIDEO-REC.|30%…107%|30%|Only works with VIDEO-REC.
@164
## [S] CAMERA SETTING|Main switches of the picture processing.
SHOOTING MODE|NORMAL for normal light, HIGH SENS. for dark places. The viewfinder then shows H.SENS.|NORMAL, HIGH SENS.|NORMAL|Going back to NORMAL changes a master gain of −6dB to −3dB.
DETAIL|All sharpening on or off.|oo|ON
2D LPF|A filter against false colours in fine patterns.|oo|OFF|Only shown at 480/59.94i and 576/50i.
GAMMA|Gamma correction on or off.|oo|ON
TEST SAW|A test signal.|oo|OFF
FLARE|Flare correction on or off.|oo|ON
H-F COMPE.|Aperture correction on or off.|oo|ON
# VF|What the viewfinder shows. Not available while the thumbnail screen is open.
## VF DISPLAY|Picture, text and zebra in the viewfinder.
VF/LCD CHAR|Text over the picture on both screens, only on the LCD monitor (VF-OFF) or only in the viewfinder (LCD-OFF).|ON, VF-OFF, LCD-OFF|ON
VF MODE|During playback the viewfinder shows the clip (MEM) or still the camera (CAM).|MEM, CAM|MEM|Only with CAM at REC SIGNAL in the SYSTEM menu.
VF COLOR|The viewfinder picture in colour or in black and white.|oo|ON|Clips, thumbnails and menus stay in colour.
DISP CONDITION|Status always on the screen (NORMAL), or only after a push to MCK/MCL (HOLD).|NORMAL, HOLD|NORMAL
DISP MODE|How many messages the camera shows in the middle of the viewfinder. The table is on page 113.|1, 2, 3|3
@165
VF OUT|The signal for the viewfinder: brightness (Y), the strongest of the three colours (NAM), or only red, green or blue.|Y, NAM, R, G, B|Y
VF DTL|Extra sharpening in the viewfinder only.|0…10|5
ZEBRA1 DETECT|The level where zebra 1 starts.|0%…109%|70%
ZEBRA2 DETECT|The level where zebra 2 starts.|0%…109%|85%
ZEBRA2|Zebra 2 on, off, or as a spot: zebra 1 then only marks the band between both levels.|ON, SPOT, OFF|SPOT
LOW LIGHT LVL|How dark it must be before LOW LIGHT appears.|OFF, 10%, 15%, 20%, 25%, 30%, 35%|35%
RC MENU DISP.|Shows the menu in the viewfinder while a remote or extension control unit is connected.|oo|ON
MARKER/CHAR LVL|The brightness of markers and text.|50%, 60%, 70%, 80%, 90%, 100%|50%
SYNCHRO SCAN DISP|Shows synchro scan in seconds or in degrees.|sec, deg|sec
## VF MARKER|Lines over the viewfinder picture. The MKR switch goes through marker A, marker B and none.
TABLE|Which of the two sets the lines below belong to.|A, B|A
${mark.replace('SAFETY AREA','@166\nSAFETY AREA')}
FRAME LVL|How bright the picture stays outside the frame. 0 is black, 15 is as bright as inside.|0…15|15
## VF USER BOX|A box that you can put anywhere in the viewfinder.
${box('in the viewfinder')}
## VF INDICATOR|Which information stands in the viewfinder.
${show('EXTENDER','the lens extender')}
${show('SHUTTER','the shutter speed')}
${show('FILTER','the filter number')}
${show('WHITE','the white balance memory')}
${show('GAIN','the gain')}
IRIS|The aperture, with (S+IRIS) or without (IRIS) the state of super iris and super black, or only that state (S).|IRIS, S+IRIS, S, OFF|S+IRIS
CAMERA ID|Records the camera ID when colour bars are recorded.|BAR, OFF|BAR
ID POSITION|The corner for the camera ID.|UPPER R, UPPER L, LOWER R, LOWER L|UPPER L|Not with CAMERA ID at OFF.
@167
DATE/TIME|Shows date and time together with the camera ID.|oo|OFF|Not with CAMERA ID at OFF.
ZOOM/FOCUS|Zoom and focus as a number from 0 to 99, or in millimetres with metres or feet.|NUMBER, mm/m, mm/feet, OFF|NUMBER|mm/m and mm/feet need a serial lens.
${show('SYSTEM MODE','the system mode','OFF')}
${show('REC FORMAT','the recording format')}
${show('CAMERA MODE','the camera mode')}
${show('COLOR TEMP','the colour temperature')}
${show('CAC','the correction of colour fringes')}
${show('GAMMA MODE','the gamma curve')}
${show('DRS','that DRS works')}
${show('FBC','that flash band compensation works')}
FBC WARNING DISP|The warning for flash bands: when compensation is off, when the shutter is used with it, or both.|BOTH, 1[FBC OFF], 2[SHUTTER], OFF|OFF
${show('SHOOTING MODE','H.SENS. while SHOOTING MODE is HIGH SENS.')}
${show('FOCUS BAR','a bar that grows as the picture gets sharper','OFF')}
${show('P2CARD REMAIN','the space left on the P2 card')}
${show('REC MEDIA','which kind of card is chosen, P2 or microP2')}
${show('BATTERY','the battery voltage')}
${show('AUDIO LVL','the audio meter')}
${show('TC ON COLOR BAR','the time code over colour bars','OFF')}
TC|Which time code is shown: of the recording (TCG), of the clip (TCR), or both in turn.|TCG, TCR, TCG/TCR, OFF|OFF
@168
${show('SYSTEM INFO','system information and warnings')}
COMPRESSION|Shows COMP while COMPRESSION MODE is DARK.|oo|ON|Only at 720P with DVCPRO HD.
SAVE LED|Lets the SAVE lamp of the viewfinder flash when the P2 card is almost full.|P2CARD, OFF|OFF|Only with a viewfinder that has the SAVE lamp.
${show('REC STATUS','REC while the camera records','OFF','With CHAR at REC TALLY it is always shown.')}
${show('PROXY DISP','information about the proxy recording','OFF','Errors are always shown. The same setting is in DUAL CODEC SETUP.')}
${show('P-REC/i-REC','the state of interval, one-clip and pre-recording')}
${show('SDI REC STAT','the state of the recording control over HD SDI')}
${show('4G/LTE','the 4G/LTE connection')}
${show('BONDING DEV.','the state of a bonding device')}
${show('REC DURING UPLOAD','the state of recording during upload')}
${show('STREAMING','the state of the stream')}
${show('EXTERNAL GPS','the position from another device')}
## MODE CHECK IND|Which screens the MCK/MCL switch goes through.
STATUS|The STATUS screen.|oo|ON
!LED|The screen that tells why the ! lamp is lit.|oo|ON
FUNCTION|The FUNCTION screen.|oo|ON
@169
AUDIO|The AUDIO screen.|oo|ON
CAC|The CAC screen.|oo|ON
USER SW STATUS|The screen with the functions of the USER buttons.|oo|ON
P.ON IND|The status screen right after switching on.|oo|ON|Not shown when STATUS is OFF.
## !LED|What makes the ! lamp of the viewfinder light.
${led('GAIN(0dB)','when the gain is not 0 dB','ON')}
${led('DS.GAIN','when digital super gain works','OFF')}
${led('SHUTTER','when the electronic shutter works','ON')}
${led('WHITE PRESET','with WHITE BAL at PRST','OFF')}
${led('EXTENDER','when the lens extender is in','ON')}
${led('B.GAMMA','when black gamma works','OFF')}
${led('MATRIX','when a matrix table is chosen','OFF')}
${led('COLOR CORRECTION','when the correction of 15 colours is on','OFF')}
${led('FILTER','with any filter other than A and 1','OFF')}
${led('ATW','when auto tracking white balance works','OFF')}
# CAMERA|Settings for the scene, the switches and the buttons. Not available while the thumbnail screen is open.
## CAMERA ID|Three lines of text that are recorded with the colour bars.
${lp([1,2,3],i=>`ID${i}|Line ${i}, up to 10 characters.`)}
@170
## SHUTTER SPEED|Which speeds the SHUTTER switch goes through.
SYNCHRO SCAN|Synchro scan, for computer screens.|oo|ON
${lp([1,2,3,4,5,6],i=>`POSITION${i}|Speed number ${i}, chosen in SHUTTER SELECT.|oo|ON`)}
## SHUTTER SELECT|The speed of each position.
${lp([1,2,3,4,5],sel)}
@171
${sel(6)}
## USER SW|What the user buttons do.
${user('USER MAIN','USER MAIN',UF,'SLOT SEL')}
${user('USER1','USER1',UF,'S.GAIN')}
${user('USER2','USER2',UF,'DS.GAIN')}
${user('SHOT MARK (U3)','SHOT MARKER',U34('SHOT MARK'),'SHOT MARK')}
${user('TEXT MEMO (U4)','TEXT MEMO',U34('TEXT MEMO'),'TEXT MEMO')}
${user('USER5','USER5',UF,'INHIBIT')}
@172
## SW MODE|How switches and helping functions behave.
RET SW|What the RET button on the lens does. REC CHECK plays the last seconds. CAM RET shows the signal at SDI IN while you press.|INHIBIT, REC CHECK, CAM RET, ASSIST, D.ZOOM, EVF CLR, TEXT MEMO, SHOT MARK|REC CHECK
S.BLK LVL|How far super black lowers the black level.|−30, −20, −10, OFF|−10
AUTO KNEE SW|What the ON position of the AUTO KNEE switch starts: DRS, the auto knee (ON) or nothing (OFF).|DRS, ON, OFF|ON
SHD,ABB SW CTL|Also adjusts the black shading when you hold the AUTO W/B BAL switch at ABB for two seconds or longer.|oo|OFF
COLOR BARS|The type of colour bars.|SMPTE, FULL BARS, SPLIT, ARIB|SMPTE
FOCUS ASSIST|The help for focusing: enlarge the centre (EXPAND) or red outlines (IN RED).|EXPAND, IN RED|EXPAND
EXPAND MODE|When the enlarged picture ends: after 10 seconds, after another press, or at the start of recording.|10SEC, HOLD, UNTIL REC|10SEC
WFM|What a button with WFM shows: the waveform, the vector, or each in turn.|WAVE, VECTOR, WAVE/VECTOR|WAVE
WFM DISP|On which screen it appears.|VF, LCD, VF/LCD|VF/LCD
S.GAIN OFF|How super gain ends: also with the GAIN switch (L/M/H), or only with its own button.|L/M/H, S.GAIN|L/M/H
DS.GAIN OFF|How digital super gain ends: also with the GAIN switch (L/M/H), or only with its own button.|L/M/H, DS.GAIN|DS.GAIN
D.ZOOM x2|Two times in the digital zoom of a USER button.|oo|ON
@173
D.ZOOM x3|Three times in the digital zoom of a USER button.|oo|ON
D.ZOOM x4|Four times in the digital zoom of a USER button.|oo|ON
FBC(SHUTTER ON)|Allows flash band compensation while the SHUTTER switch is at ON.|ed|DISABLE
RC CHECK SW|What the REC CHK button of the extension control unit does.|REC CHECK, PLAY|REC CHECK
## WHITE BALANCE MODE|How the white balance works.
FILTER INH|ON: two white balance memories for all filters. OFF: two for each CC filter, eight in all.|oo|ON
SHOCKLESS AWB|How slowly the picture changes when you move the WHITE BAL switch: about 1 (FAST), 2 (NORMAL), 3, 10 or 20 seconds, or at once (OFF).|FAST, NORMAL, SLOW1, SLOW2, SLOW3, OFF|NORMAL
AWB AREA|The part of the picture that the automatic white balance looks at.|25%, 50%, 90%|25%
AWB B|Position B as a memory, or as auto tracking white balance.|MEM, ATW|MEM
ATW SPEED|How fast auto tracking white balance follows.|NORMAL, SLOW, FAST|NORMAL
TEMP PRE SEL SW|Lets you choose the preset freely, or only 3200K and 5600K.|VAR, 3.2K/5.6K|VAR
COLOR TEMP PRE|The colour temperature at PRST. With VAR it goes from below 2300K to above 15000K.|3200K, 5600K|3200K|The manual does not list the steps in between, so this copy has the two fixed values.
AWB A TEMP|The colour temperature of memory A, from below 2300K to above 15000K.||3200K
AWB B TEMP|The colour temperature of memory B, from below 2300K to above 15000K.||3200K
@174
## USER SW GAIN|Which gains the S.GAIN and DS.GAIN buttons go through. You can tick more than one.
S.GAIN|Super gain: 30dB, 36dB and 42dB, each on or off.||30dB, 36dB, 42dB
DS.GAIN|Digital super gain, on top of the gain: 6dB, 10dB, 12dB, 15dB, 20dB, 24dB, 28dB and 34dB, each on or off. The shutter is off while it works.||6dB to 20dB
## LENS/IRIS|Automatic aperture.
A.IRIS LEVEL|The brightness that the automatic aperture aims for.|0…100|50
A.IRIS PEAK/AVE|A high value looks at the brightest parts, a low value at the average.|0…100|30
A.IRIS WINDOW|Where it measures: near the centre, near the bottom, or a spot in the centre.|NORM1, NORM2, CENTER|NORM1
S.IRIS LEVEL|The brightness that super iris aims for, for a subject against the light.|0…100|70
IRIS GAIN|Sets the strength of the aperture control on the camera or on the lens.|CAM, LENS|LENS|With older lenses that have an extender, keep it at LENS.
IRIS GAIN VALUE|The strength when CAM is chosen.|1…20|10
## AGC|Automatic gain.
AGC|Lets the camera set the gain.|oo|OFF
AGC LIMIT|The highest gain it may use.|3dB, 6dB, 12dB, 18dB|12dB
AGC POINT|The aperture where automatic gain takes over from the automatic aperture.|F5.6, F4.0, F2.8|F2.8
# CLIP|Work on clips: play, copy, delete, and their data. Only available while the thumbnail screen is open.
## PROPERTY|Information about clips and cards.
CLIP PROPERTY|Shows the details of a clip. Some can be corrected.
CARD STATUS|Shows the state of the cards in the slots.
CPS PASSWORD|The password for encrypted microP2 cards: load it from an SD card, type it, or delete it.|LOAD, SET, DELETE
SD CARD|Shows information about the SD memory card.
@175
REMAIN SETUP|Shows the space that is left, or the space that is used.|REMAIN, USED|REMAIN
FREE CAP. OF PARTITION|Shows the free space in a partition.|||Only with the thumbnails of a TYPE S storage device.
## .
REPOSITION|Which clips the thumbnail screen shows. NG CLIPS are the damaged ones.|ALL CLIP, SAME FORMAT CLIPS, SELECTED CLIPS, MARKED CLIPS, TEXT MEMO CLIPS, SLOT CLIPS, NG CLIPS|ALL CLIP
DELETE|Deletes the selected clips.|||A deleted clip cannot be brought back, also not when you stop halfway.
FORMAT|Erases a card.|SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD||Everything on the card is lost.
FORMAT(STORAGE)|Erases a storage device at the USB3.0 connector.|TYPE S, FAT||Only in USB storage mode. Everything on it is lost.
COPY|Copies the selected clips.|SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD, STORAGE, FTP, FTP(PROXY)||Do not switch off or take out the card while copying.
EXPORT|Writes whole cards to a storage device, or the SD card to an FTP server.|ALL SLOT, SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD
IMPORT|Writes whole cards back from a storage device or FTP server.|SLOT 1, SLOT 2, SLOT 3, SLOT 4, SD CARD||Only shown in the storage or FTP explorer.
REPAIR|Tries to repair a damaged clip with a yellow sign.
@176
RE-CONNECT|Joins the parts of a clip that was recorded over more than one card.
EXCH. THUMBNAIL|Uses the picture at a text memo as the thumbnail.
EXPLORE|Opens the information screen of a storage device or FTP server.|STORAGE, FTP
AUTHENTICATE|Asks for the CPS password of a card that is marked AUTH NG CARD.
CHANGE PARTITION NAME|Gives a partition of the storage device another name.|||Only for TYPE S, in the storage explorer.
DELETE LAST PARTITION|Deletes the last partition of the storage device.|||Only in the storage explorer.
DELETE FOLDER|Deletes folders on a FAT storage device.|||Only in the storage explorer.
## THUMBNAIL SETUP|How the thumbnail screen looks.
INDICATOR|Which signs stand with a clip: shot mark (MARKER), TEXT MEMO, WIDE and PROXY, or none (ALL HIDE).||all four|Signs for damaged, unknown and incomplete clips always show.
DATA DISPLAY|What stands at the time of each clip.|TC, UB, TIME, DATE, DATE TIME, CLIP NAME, USER CLIP NAME, SLOT, THUMBNAIL TC|TC
THUMBNAIL SIZE|Small with details (4 × 3), medium (4 × 3) or large (3 × 2).|SMALL, MEDIUM, LARGE|MEDIUM
@177
PB POSITION|Where playback starts: where it stopped, at the thumbnail, or at the start of the clip.|RESUME, THUMBNAIL TC, START TC|START TC
PROPERTY DISP.|Which details stand next to a small thumbnail, up to six of the 28 in the list on page 177.||USER CLIP NAME, START TC, REC DATE, NUM. OF AUDIO CH, AUDIO BIT
INFORMATION SEL.|Shows information about the clips or about a bonding device.|THUMBNAIL INFO., BONDING DEV. INFO.|THUMBNAIL INFO.
THUMBNAIL INFO.|The number of selected clips, their length, or the length of all clips shown.|NUM. OF CLIPS, DUR. OF SEL CLIPS, TOTAL DURATION|NUM. OF CLIPS
TEXT MEMO IND|Shows the text memo sign on all clips, or not on clips that only carry the card number as a memo.|ALL, HIDE CARD SERIAL|ALL
## STORAGE COPY SETUP|Writing to a storage device.
VERIFY|Checks the data after writing.|oo|ON|Only for TYPE S.
`);
})();
