/* Panasonic VariCam LT, setting menu, part 2 (pages 151 to 164). The notation is explained in menus1.js. */
{const oo=(l,d='ON')=>l.map(([n,w])=>`${n}|Shows or hides ${w}.|oo|${d}`).join('\n');
const NO=['','','','',''],CH=[1,2,3,4],BURN='NONE, CUSTOM BURN DATA1, CUSTOM BURN DATA2, CUSTOM BURN DATA3, CAM INDEX, REEL COUNT, CLIP NAME, USER CLIP NAME (TYPE3), SHOOT DATE, SENSOR FPS, SHUTTER, EI, COLOR TEMP';
const ASP='1.33:1, 1.44:1, 1.56:1, 1.78:1, 1.85:1, 2.00:1, 2.201:1, 2.35:1, 2.39:1, CUSTOM',COL='WHITE, BLACK, RED, GREEN, BLUE, YELLOW',INP='LINE, MIC',ML='−40dB, −50dB, −60dB';
const IND1=[['SYSTEM PIXEL','the picture size'],['REC FORMAT','the recording format'],['REC MODE','the state of interval recording and pre-recording'],['VFR','the state of variable frame rate'],['FPS','the frame rate'],['SHUTTER','the shutter speed'],['EI','the sensitivity'],['WHITE','the colour temperature'],['IRIS','the iris value'],['FOCUS','the focus distance'],['ZOOM','the zoom value'],['FILTER','the optical filter in use'],['EXTENDER','the lens extender'],['Y GET','the brightness measured by Y GET']];
const TC=`TC|Shows the time code, user bits or duration counter.|TCG/TCR, TCG, OFF|TCG/TCR`;
const IND2=[['P2 CARD REMAIN','the space left on the P2 card'],['BATTERY REMAIN','the battery charge'],['GPS','the state of the GPS reception']];
const T3='USER CLIP NAME (TYPE3)|Shows or hides the user clip name when USER CLIP NAME is TYPE3.|oo|OFF\nAUDIO LEVEL METER|Shows or hides the audio level meter.|oo|OFF\nREMOTE CTRL|Shows or hides the state of control by the ROP app.|oo|ON';
const CEN='CENTER MARKER|Marks the centre with a cross (odd numbers) or an open centre (even numbers): 1 and 2 large, 3 and 4 medium, 5 and 6 small, 7 a very small cross.|1, 2, 3, 4, 5, 6, 7, OFF|1\nSAFETY MARKER|Frame of the safety zone: 1 is a box, 2 is corners only.|1, 2, OFF|OFF\nSAFETY AREA|Size of the safety zone.|80%…100% (1 step)|90%\nFRAME MARK|Turns the frame marker on or off.|oo|OFF';
const SIG=`FRAME SIG|Shape of the frame marker.|${ASP}|2.39:1\n- CUSTOM ASPECT|Shape when FRAME SIG is CUSTOM.|0.01:1…2.99:1|2.39:1`,FC=`FRAME COLOR|Colour of the frame marker.|${COL}|WHITE`,FL='FRAME LEVEL|Level of the picture outside the frame marker.|0%…100% (10 step)|100%';
const BOX=p=>`USER BOX|Shows or hides your own box in the picture.|oo|OFF${p==1?'\n@159':''}
USER BOX WIDTH|Width of the box.|1…100|13
USER BOX HEIGHT|Height of the box.|1…100|13${p==2?'\n@161':''}
USER BOX H POS|Position of the box from left to right, counted from the centre.|−50…50|0
USER BOX V POS|Position of the box up and down, counted from the centre.|−50…50|0`;
const net=(d,w)=>`IP ADDRESS|IP address when DHCP is DISABLE.||192.168.0.1
SUBNET MASK|Subnet mask when DHCP is DISABLE.||255.255.255.0
DEFAULT GATEWAY|Gateway when DHCP is DISABLE${w}.||192.168.0.254
PRIMARY DNS|First DNS server when DHCP is DISABLE${d}.||0.0.0.0
SECONDARY DNS|Second DNS server when DHCP is DISABLE${d}.||0.0.0.0`;
const port=(n,d)=>`${n}|Control port. Normally you leave it as it is.||${d}|The four control ports must differ. A change works after a restart.`;
window.VLT_TXT.push(`
@151
# REC SETTINGS|Recording: file names, special recording functions, time code, metadata and what is drawn into the sub recording.
#= FILE NAME STYLE|Way the files are named: camera index and reel number (CINE), or the P2 way.|CINE, P2|CINE|With CINE, USER CLIP NAME is always TYPE3.
## REC FUNCTION|Special ways of recording.
REC MODE|Normal, interval (short recordings at a fixed interval) or one-shot (a fixed length at each press of REC).|NORMAL, INTERVAL, ONE SHOT|NORMAL|Always NORMAL while VFR SW is ON.
REC TIME|Length of one one-shot recording, from 00s01f to 59s23f.||00s01f|The last frame number depends on the frequency.
INTERVAL TIME|Time between recordings in interval recording, from 0h00min00s02f to 1h00min00s00f.||0h05min00s00f
START DELAY|Wait before an interval or one-shot recording starts.|0s…10s|0s
PRE REC MODE|Also records the few seconds before you press REC.|oo|OFF|Always OFF with INTERVAL or ONE SHOT.
## TC|Time code and user bits.
SET TC|Start value of the time code: hours, minutes, seconds and frames.||00
SET UB|User bits, each pair from 00 to FF.||00|Only when UB MODE is USER.
TC/UB/Dur.|Shows the time code, the user bits or the duration.|TC, UB, Dur.|TC|The duration is not shown during playback.
FREE/REC RUN|The time code always runs, or only while recording.|FREE RUN, REC RUN|FREE RUN|Always REC RUN while VFR SW is ON.
@152
DF/NDF|Drop frame or non-drop frame counting.|DF, NDF|NDF|Only with 59.94i, 59.94p and 29.97p.
UB MODE|What the user bits hold: frame rate information, your own value, the user bits from TC IN/OUT, the time, the date, or the camera index and reel number.|FRAME RATE, USER, EXT INPUT, TIME, DATE, USER CLIP NAME (TYPE3)|USER CLIP NAME (TYPE3)
TC IN/OUT SEL|Uses the TC IN/OUT connector as input or as output.|TC IN, TC OUT|TC IN
TC OUT|Time code that is sent out: always that of the generator, or that of the clip during playback.|TCG, TCG/TCR|TCG
TC OUT REF|Which signal the time code output keeps step with.|RECORDING, SDI OUT|RECORDING
## REC META DATA|Extra information stored with a clip.
LOAD|Loads a metadata file from the SD card.
RECORD|Adds the loaded metadata to the recordings.|oo|OFF
USER CLIP NAME|What goes into the user clip name. TYPE3 is the camera index and reel number. With RECORD on, TYPE1 is the loaded text and TYPE2 adds a counter. With RECORD off, TYPE1 is the global clip ID and TYPE2 the clip name.|TYPE1, TYPE2, TYPE3|TYPE3
CAM INDEX|Camera letter for TYPE3.|A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z|A
NEXT REEL COUNT|Reel number for TYPE3.|001…999|001|A card that already has a reel number keeps it.
COUNTER RESET|Sets the counter of TYPE2 back.
PROPERTY|Shows the loaded metadata. You cannot change it here.
## REC BEEP SOUND|Beep when recording starts or stops.
MODE|When the beep sounds.|OFF, START, STOP, START & STOP|OFF|With START & STOP, the beep at the stop is 1.5 times as long.
VOLUME|Volume of the beep.|HIGH, MEDIUM, LOW|MEDIUM
#= DAILIES PREVIEW|Shows the water mark, frame mark and window burn over the camera picture for five seconds.
#= WINDOW BURN SW|Draws text into the recording of the sub recorder.|oo|OFF
## WINDOW BURN SETTINGS|What text goes where.
UPPER LEFT|Text at the top left.|${BURN}|NONE
UPPER CENTER|Text at the top centre.|${BURN}|NONE
@153
UPPER RIGHT|Text at the top right.|${BURN}|NONE
LOWER LEFT|Text at the bottom left.|${BURN}|NONE
LOWER CENTER|Text at the bottom centre.|${BURN}|NONE
LOWER RIGHT|Text at the bottom right. Only this place can show the time code.|${BURN}, TC|NONE
${G3().map(i=>`CUSTOM BURN DATA${i}|Your own text number ${i}, up to 20 characters. Empty from the factory.`).join('\n')}
#= WATER MARK SW|Draws a see-through text into the recording of the sub recorder.|oo|OFF
## WATER MARK SETTINGS|Text and place of the water mark.
MARK POSITION|Place of the water mark.|UPPER LEFT, UPPER CENTER, UPPER RIGHT, CENTER LEFT, CENTER, CENTER RIGHT, LOWER LEFT, LOWER CENTER, LOWER RIGHT|CENTER
MARK LEVEL|How see-through the water mark is. 0% is solid.|0%, 25%, 50%, 75%|0%
CHAR EDIT|Text of the water mark, up to 32 characters. Empty from the factory.
CHAR SIZE|Size of the text.|SMALL, LARGE|LARGE
#= FRAME MARK SW|Draws a frame mark into the recording of the sub recorder.|oo|OFF
## FRAME MARK SETTINGS|Shape of the frame mark.
FRAME ASPECT|Shape of the frame mark.|${ASP}|2.39:1
- CUSTOM ASPECT|Shape when FRAME ASPECT is CUSTOM.|0.01:1…2.99:1|2.39:1
FRAME LEVEL|How see-through the area outside the frame is. 0% is solid black.|0%, 25%, 50%, 75%|0%

# AUDIO SETTINGS|Sound inputs, levels and monitoring.
#= AUDIO RECORD|Records and sends out the sound of the camera.|oo|ON
## AUDIO INPUT|What is connected and which input goes to which channel.
INPUT 3 LINE/MIC SEL|Line signal or microphone on INPUT 3.|${INP}|LINE
INPUT 4 LINE/MIC SEL|Line signal or microphone on INPUT 4.|${INP}|LINE
@154
INPUT 1/2 MIC POWER|Power for a microphone on INPUT 1/2 (phantom power).|oo|OFF
INPUT 1/2 MIC LEVEL|Level of the microphone on INPUT 1/2.|${ML}|−40dB
INPUT3 MIC POWER|Power for a microphone on INPUT 3 (phantom power).|oo|OFF
INPUT4 MIC POWER|Power for a microphone on INPUT 4 (phantom power).|oo|OFF
INPUT3 MIC LEVEL|Level of the microphone on INPUT 3.|${ML}|−60dB
INPUT4 MIC LEVEL|Level of the microphone on INPUT 4.|${ML}|−60dB
INPUT3/4 LINE LEVEL|Line level on INPUT 3 and INPUT 4.|4dB, 0dB, −3dB|4dB
${CH.map(c=>`CH${c} IN SEL|Input that is recorded on audio channel ${c}.|${c%2?'INPUT1, INPUT3':'INPUT2, INPUT4'}|${c%2?'INPUT3':'INPUT4'}`).join('\n')}
${CH.map(c=>`CH${c} MIC LOWCUT|Takes low rumble out of audio channel ${c}.|oo|OFF`).join('\n')}
TEST TONE|Sends a 1 kHz tone while the colour bars are shown. HEADROOM sets its level.|oo|ON
## AUDIO LEVEL|Recording levels.
${CH.map(c=>`CH${c} LEVEL|Level of audio channel ${c} automatic or by hand.|AUTO, MANUAL|AUTO`).join('\n')}
CH1 VOL|Recording level of audio channel 1.|0…100|70|Only when CH1 LEVEL is MANUAL.
@155
${CH.slice(1).map(c=>`CH${c} VOL|Recording level of audio channel ${c}.|0…100|70|Only when CH${c} LEVEL is MANUAL.`).join('\n')}
${CH.map(c=>`CH${c} LIMITER|Holds back loud peaks on audio channel ${c}.|oo|OFF|Only when CH${c} LEVEL is MANUAL.`).join('\n')}
HEADROOM|Room above the standard level.|18dB, 20dB|20dB
## AUDIO OUTPUT|Headphones and warning sound.
MONITOR CH|Channels you hear on PHONES. The level meters and the volume control follow this choice.|CH1/2, CH3/4|CH1/2
MONITOR SEL|One channel, stereo or a mix on PHONES.|MONO CH1, MONO CH2, STEREO CH1/2, MIX CH1/2, MONO CH3, MONO CH4, STEREO CH3/4, MIX CH3/4|STEREO CH1/2|The choices follow MONITOR CH.
MONITOR DELAY|Delays the sound on PHONES so that it matches the picture on a monitor.|oo|OFF
MONITOR VOL|Volume of PHONES.|0…100|70
ALARM|Volume of the warning sound on PHONES.|HIGH, MEDIUM, LOW, OFF|MEDIUM

# OUTPUT SETTINGS|What the video outputs carry and show.
## SDI OUT|The SDI OUT 1 and SDI OUT 2 connectors.
RAW OUTPUT|RAW over both outputs together, or over one.|DUAL, SINGLE|DUAL|SINGLE needs 29.97p or lower, SDI RAW on 4K/10bit or UHD/10bit, and MAIN CODEC on AVC-Intra4K 422.
SDI REC REMOTE|Starts and stops an outside recorder on the SDI outputs together with the camera.|oo|OFF|Works on SDI OUT 2 only when SDI OUT 2 SIGNAL SEL is SDI OUT 1.
@156
SDI OUT FORMAT|Signal on the SDI outputs, always 1920×1080. You can only choose with 50.00p and 59.94p; with other frequencies it follows the frequency.|23.98PsF, 24.00PsF, 25.00PsF, 29.97PsF, 50.00p, 50.00i, 59.94p, 59.94i|23.98PsF
3G-SDI OUT|3G-SDI method: Level A or Level B (DL).|LEVEL-A, LEVEL-B|LEVEL-B
SDI OUT 2 SIGNAL SEL|SDI OUT 2 carries the same as SDI OUT 1 or as VF SDI.|SDI OUT 1, VF SDI|SDI OUT 1
SDI OUT 1 CLEAN VIEW|Leaves markers and texts off SDI OUT 1.|oo|OFF
SDI OUT 2 CLEAN VIEW|Leaves markers and texts off SDI OUT 2.|oo|OFF
MENU DISP|Shows the menu on the SDI outputs.|oo|OFF
PLAY DISP & CTRL|Shows the PLAY screen on the SDI outputs and lets the AK-HRP200G panel control playback.|oo|OFF
PROCESSED RAW SW|Puts the shading into the RAW signal.|oo|OFF|Not when MAIN COLOR is V-Log.
## VF SDI OUT|The VF SDI connector for the viewfinder.
VF SDI OUT FORMAT|Signal on VF SDI, always 1920×1080. The choices depend on FREQUENCY and MAIN CODEC.|23.98PsF, 24.00PsF, 25.00PsF, 29.97PsF, 50.00p, 50.00i, 59.94p, 59.94i, 60.00p, 60.00i|59.94p
3G-SDI OUT|3G-SDI method: Level A or Level B (DL).|LEVEL-A, LEVEL-B|LEVEL-B
VF SDI CLEAN VIEW|Leaves markers and texts off VF SDI.|oo|OFF
SURROUND VIEW SW|Shows a bit of the picture outside the recorded area in the viewfinder.|oo|OFF
@157
SURROUND VIEW AREA|Which area is used for the surround view.|UPPER (NORMAL), LOWER|UPPER (NORMAL)|With LOWER the recorded picture moves about 396 µm up from the centre of the lens. Mind this with a zoom lens.
SURROUND VIEW LINE SW|Draws a line around the recorded area.|oo|ON
SURROUND VIEW COLOR|Colour of that line.|${COL}|WHITE
SURROUND VIEW LEVEL|How much the area outside is dimmed.|OFF, 75%, 50%, 25%|OFF
MENU DISP|ON: the menu shows on VF SDI, whichever MENU button you press. OFF: only with the MENU button on the side of the camera.|oo|OFF
## SDI OUT INDICATOR|Information over the picture on SDI OUT 1 and 2.
SDI OUT 1 SW|Shows the chosen items on SDI OUT 1 (ON) or hides them all (OFF).|oo|ON
SDI OUT 2 SW|Shows the chosen items on SDI OUT 2 (ON) or hides them all (OFF).|oo|ON
${oo(IND1)}
@158
${TC}
${oo(IND2)}
${oo([['CLIP NAME','the clip name']])}
${T3}
## SDI OUT MARKER|Marker lines on SDI OUT 1 and 2.
SDI OUT 1 SW|Shows the markers on SDI OUT 1.|oo|OFF
SDI OUT 2 SW|Shows the markers on SDI OUT 2.|oo|OFF
PB MARKER SW|Also shows the markers during playback.|oo|OFF
MARKER & CHAR LEVEL|Brightness of the markers and texts.|50%…100% (10 step)|70%
${CEN}
${FC}
${SIG}
${FL}
${BOX(1)}
## VF SDI INDICATOR|Information over the picture on VF SDI and on the control panel.
VF SDI SW|Shows the chosen items on VF SDI and the control panel (ON) or hides them all (OFF).|oo|ON
${oo(IND1)}
${TC}
${oo(IND2)}
@160
REC TALLY|How recording is shown: a red lamp, a green lamp or the text REC.|RED, GREEN, CHAR|RED|Always red while an outside recorder records with SDI REC REMOTE or SDI RAW.
${oo([['CLIP NAME','the clip name']],'OFF')}
${T3}
## VF SDI MARKER|Marker lines on VF SDI and on the control panel.
VF SDI SW|Shows the markers on VF SDI and the control panel.|oo|ON
PB MARKER SW|Also shows the markers during playback.|oo|OFF
MARKER & CHAR LVL|Brightness of the markers and texts.|50%, 60%, 70%|50%
${CEN}
${SIG}
${FC}
${FL}
${BOX(2)}
## VF SDI FOCUS ASSIST|Aids for focusing on VF SDI.
EXPAND MODE|Enlarged view goes off after ten seconds, stays on, or stays until you record.|10SEC, HOLD, UNTIL REC|10SEC
EXPAND1 SW|Turns enlarged view 1 on or off.|oo|OFF
- POS1|Place in the picture that is enlarged.|0…8|4
- VALUE1|Enlargement.|x2, x3, x4|x2
EXPAND2 SW|Turns enlarged view 2 on or off.|oo|OFF
- POS2|Place in the picture that is enlarged.|0…8|4
- VALUE2|Enlargement.|x2, x3, x4|x2
FOCUS IN COLOR SW|Colours the sharp edges (peaking).|oo|OFF
- PEAKING VALUE|Strength of the peaking.|LOW, MID, HIGH|MID
- COLOR SEL|Colour of the peaking.|RED, GREEN, WHITE|RED
- MONO|Makes the picture black and white while the peaking shows.|oo|OFF|The picture is also black and white when MONO SW is ON.
FOCUS SQUARES SW|Shows squares that tell how sharp each part is.|oo|OFF
MONO SW|Makes the picture black and white.|oo|OFF|The picture is also black and white when "- MONO" is ON.
FOCUS DISP|Unit of the focus distance.|Meter, Feet|Feet
## OPEN IRIS FOCUS ASSIST|Opens the iris for a moment to make focusing easier.
OPEN IRIS FOCUS SW|Turns this function on or off.|oo|OFF
VALUE|How long the iris stays open.|10SEC, 30SEC|10SEC
## VF SDI EI ASSIST|Aids for the exposure on VF SDI.
ZEBRA SW|Shows zebra stripes on bright parts.|oo|OFF
- ZEBRA1 DETECT|Level for zebra pattern 1.|0%…109%|80%
- ZEBRA2 DETECT|Level for zebra pattern 2.|0%…109%|100%
- ZEBRA2|Turns zebra pattern 2 on or off, or sets it to SPOT.|ON, SPOT, OFF|OFF
@162
WFM SW|Shows the waveform monitor. A dotted line marks the saturation level.|oo|OFF|The waveform does not include the CDL or 3D LUT.
- TYPE|Waveform of the brightness only, or of brightness and the three colours.|Y, YGBR|Y
- TRANSPARENCE|How see-through the waveform is.|0%, 25%, 50%, 75%|50%
Y GET SW|Measures the brightness of a spot in the picture.|oo|OFF|The user box does not work while this is ON.
- UNIT|Shows the measurement in stops or in percent.|STOP, %|STOP|Always % with HLG, BC GAMMA, VIDEO45 and VIDEO50.
- AREA SIZE|Size of the measured spot.|S, M, L|M
EXPOSURE MAP SW|Shows the exposure as colours.|oo|OFF
EXPOSURE MAP SEL|Kind of exposure map.|FALSE, EL ZONE|FALSE|Always FALSE with HLG, BC GAMMA, VIDEO45 and VIDEO50.
#= SMOOTH MODE|Makes the picture in the viewfinder smoother, for example at 24P.|oo|OFF
## TEST SIG|Colour bars.
TEST SIG SEL|Sends colour bars instead of the camera picture.|OFF, BARS|OFF|Does not work with the CROP picture sizes.
COLOR BARS TYPE|SMPTE bars or full colour bars.|SMPTE, FULL|SMPTE

# FILE|Settings files on the SD card.
## SCENE FILE|Scene files on the SD card.
LOAD(SD CARD)|Loads a scene file from the SD card into the camera.
SAVE(SD CARD)|Writes the current settings over a scene file on the SD card.
SAVE AS(SD CARD)|Saves the current settings as a new scene file, with a file name and a title.
## SETUP FILE|Setup files on the SD card.
LOAD(SD CARD)|Loads a setup file from the SD card into the camera.
SAVE(SD CARD)|Writes the current settings over a setup file on the SD card.
SAVE AS(SD CARD)|Saves the current settings as a new setup file, with a file name and a title.

# PERIPHERAL|GPS and network.
#= GPS|Receives the position, stores it with the clip and sends it over SDI OUT.|oo|OFF
@163
#= NETWORK SEL|Network connection: cable, wireless or 4G/LTE.|LAN, WLAN, 4G/LTE, OFF|OFF
## NETWORK FUNC|Who may connect.
USER ACCOUNT|User account for the network functions.
ACCOUNT LIST|Shows the accounts. Here you also add and delete them.
## FTP CLIENT SERVICE|Sending proxy clips to a server.
${port('TCP CTRL PORT1','49152')}
${port('TCP CTRL PORT2','59152')}
${port('UDP CTRL PORT1','49153')}
${port('UDP CTRL PORT2','49154')}
SERVER URL|Name or address of the server for the proxy files, with a folder after a slash if you want.
LOGIN USER|User name for the server.
LOGIN PASSWORD|Password for the server. The menu shows it as stars.
SSH|Sends the files with SSH.|ENABLE, DISABLE|DISABLE
SSH PORT|Port for SSH. It must be the same as on the server.||22
## LAN PROPERTY|Network settings for the LAN connector.
MAC ADDRESS|Shows the MAC address of the LAN connector. It cannot be changed.
DHCP|Gets the network settings automatically.|ENABLE, DISABLE|ENABLE|Not together with DHCP SERVER.
${net('','')}
DHCP SERVER|Lets the camera give out addresses over the cable.|ENABLE, DISABLE|DISABLE|Not together with DHCP.
## WIRELESS PROPERTY|Settings of the wireless network.
MAC ADDRESS|Shows the MAC address of the wireless network. It cannot be changed.
TYPE|Connects a phone, tablet or computer straight to the camera (DIRECT), or connects the camera to an access point (INFRA).|DIRECT, INFRA|DIRECT
SSID INPUT MODE|Picks the access point from a list or lets you type its name.|SELECT, MANUAL|SELECT|Only with INFRA.
SSID|Shows the network name.||AU-V35LT1
@164
BAND|Radio band.|2.4GHz, 5GHz|2.4GHz
CHANNEL(2.4GHz)|Channel with DIRECT on 2.4 GHz.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL(5GHz)|Channel with DIRECT on 5 GHz.|AUTO, CH36, CH40, CH44, CH48, CH100, CH104, CH108, CH112, CH116, CH132, CH136, CH140, CH149, CH153, CH157, CH161, CH165|AUTO|The channels depend on the wireless module.
ENCRYPTION|Encryption method.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES
ENCRYPT KEY|Key: 8 to 63 characters, or 64 hexadecimal digits.||01234567890123456789abcdef
DHCP|Gets the network settings automatically with INFRA.|ENABLE, DISABLE|ENABLE
${net(', or when DHCP finds none','')}
DHCP SERVER|Lets the camera give out addresses with DIRECT.|ENABLE, DISABLE|ENABLE
## 4G/LTE PROPERTY|Settings from your mobile provider.
APN|Access point name.
USER ID|User name.
PASSWORD|Password.
DIAL NO.|Phone number to dial.
## NETWORK TOOLS|Checks and reset.
LOG DISPLAY|Shows the log of the connection.
STATUS DISPLAY|Shows the state of the network.
INITIALIZE|Sets the network back to the factory settings.
PING|Checks the connection to the server in SERVER URL.
`);
function G3(){return [1,2,3]}
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,one,items:[{n,what,opts,def,warn,p}]}]}] ; one = the line is set on the spot ---- */
const M=[];let p=136,m,s;
const item=l=>{let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='yn'?'YES, NO':o=='ex'?'EXECUTE, CANCEL':o;return {n,what,opts:o,def:d||'',warn:(warn||'').trim(),p}};
for(const raw of window.VLT_TXT.join('\n').split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('#= ')){const it=item(l.slice(3));m.scr.push({n:it.n,what:it.what,p,one:true,items:[it]});continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n,what:w||'',p,items:[]});continue}
 s.items.push(item(l))}
window.VLT_MENUS=M;
}
