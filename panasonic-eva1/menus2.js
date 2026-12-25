/* Panasonic AU-EVA1 menu, part 2 (pages 88 to 106). The notation is explained in menus1.js. */
{const RAW='Cannot be set while SDI RAW is on.',HL='Can only be set when MAIN is a scene file with the HLG gamma.',iv='Cannot be set during interval recording.';
const ind=o=>`CLIP NAME|Name of the clip, first eight characters.|oo|ON
PIXEL/FREQ|Picture size and system frequency. With SDI RAW on, it shows those of the RAW output.|oo|ON
MAIN COLOR|Colour setting of the recording.|oo|ON
REC FORMAT|Codec of the recording, or SDI RAW.|oo|ON
SLOT1/2 STATUS|Card slots and the recording time that is left.|oo|ON
2 SLOTS FUNC.|Relay or simultaneous recording.|oo|ON
TC|Time code, user bits or duration.|oo|ON
BATTERY REMAIN|State of the power supply.|oo|ON
${o[0]}REC MODE|State of interval recording.|oo|ON
${o[1]}REC REMOTE|State of the recorder control over SDI OUT and HDMI.|oo|ON
AUDIO LEVEL METER|Audio level meter.|oo|ON
FPS|The FPS setting.|oo|ON
SHUTTER|Shutter speed.|oo|ON
EI|Sensitivity.|oo|ON
WHITE|Colour temperature.|oo|ON
IRIS/ZOOM|Iris and zoom value of the lens.|oo|ON
FOCUS|Focus distance in feet and inches or in metres.|feet, m, OFF|feet
ND FILTER|The ND filter in use.|oo|ON
E.I.S./D.ZOOM|Image stabilisation or digital zoom.|oo|ON
${o[2]}WLAN|State of the wireless connection.|oo|ON
${o[3]}IR SHOOTING|Infrared recording.|oo|ON
SPOT METER|Spot meter.|oo|ON
PLAYBACK STATUS|State of playback.|oo|ON`;
const mark=(w,p='')=>`CENTER MARKER|Marks the centre: 1 large cross, 2 large with an open centre, 3 small cross, 4 small with an open centre.|1, 2, 3, 4, OFF|1
SAFETY MARKER|Frame of the safety zone: 1 is a box, 2 is corners only.|1, 2, OFF|OFF
SAFETY AREA|Size of the safety zone.|71.6%, 80%, 90%, 95%|90%
FRAME MARKER|Shape of the frame marker.|1.33:1, 1.44:1, 1.56:1, 1.78:1, 1.85:1, 2.00:1, 2.201:1, 2.35:1, 2.39:1, OFF|OFF
FRAME COLOR|Colour of the frame marker.|WHITE, BLACK, RED, GREEN, BLUE, YELLOW|WHITE
${p}PLAYBACK MARKER|Shows the markers during playback ${w}.|oo|OFF`;
window.EVA_TXT.push(`
@88
# REC SETTINGS|Recording functions.
## CARDS/MEDIA|The memory cards.
FORMAT MEDIA|Formats the card in the slot that you choose.|SLOT1, SLOT2||Formatting erases the card for good.
## CLIP NAME|Names of MOV clips.
CAM INDEX|The letter of this camera in the clip name.|A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z|A|Not used in the file name in AVCHD.
NEXT REEL COUNT|The reel number for the next card. It goes up by one after it is stored on a card.|001…999|001|Not used in the file name in AVCHD.
## .
2 SLOTS FUNC.|RELAY REC goes on to the second card when the first is full. SIMUL REC records on both cards.|OFF, RELAY REC, SIMUL REC|RELAY REC
@89
PRE REC|Also records the seconds before you press REC: about 3 seconds in 422ALL-I 400M, about 10 seconds in 2K, FHD and 720, otherwise about 5 seconds.|oo|OFF
## REC FUNCTION|Interval recording.
REC MODE|INTERVAL records one frame at a time, again and again.|NORMAL, INTERVAL|NORMAL
INTERVAL TIME|The time between two frames.|1s, 2s, 5s, 10s, 30s, 1min, 5min, 10min|5min
## TC|Time code and user bits.
SET TC|Sets hour, minute, second and frame of the time code.||00:00:00:00
SET UB|Sets the user bits, from 00 to FF in each position. Works when UB MODE is USER.
TC/UB/Dur.|Shows the time code, the user bits or the duration of the clip.|TC, UB, Dur.|TC
FREE/REC RUN|FREE RUN always counts. REC RUN counts only while recording.|FREE RUN, REC RUN|FREE RUN|Fixed to REC RUN with VFR or interval recording, and to FREE RUN with PRE REC.
@90
DF/NDF|Drop frame or non-drop frame counting. Works at 59.94i, 59.94p and 29.97p.|DF, NDF|NDF|Fixed to NDF during interval recording.
UB MODE|What the user bits hold.|FRAME RATE, USER, TIME, DATE, CLIP NAME|USER
TC IN/OUT SEL|Makes the TC IN/OUT connector an input or an output.|TC IN, TC OUT|TC IN
TC OUT REF|RECORDING sends the time code of the recording without delay. SDI OUT keeps it in step with the picture on SDI OUT.|RECORDING, SDI OUT|RECORDING
# AUDIO SETTINGS|Sound in and out.
## AUDIO CH SETTINGS|The two recording channels.
CH1 IN SELECT|What channel 1 records: the left built-in microphone or AUDIO INPUT 1.|INT(L), INPUT1|INT(L)
CH2 IN SELECT|What channel 2 records: the right built-in microphone, AUDIO INPUT 1 or AUDIO INPUT 2.|INT(R), INPUT1, INPUT2|INT(R)
CH1 MIC LOWCUT|Low-cut filter of channel 1, against wind noise.|oo|OFF
@91
CH2 MIC LOWCUT|Low-cut filter of channel 2, against wind noise.|oo|OFF
CH1 LIMITER|Limiter of channel 1. Works with the CH1 switch at MANU.|oo|OFF
CH2 LIMITER|Limiter of channel 2. Works with the CH2 switch at MANU.|oo|OFF
HEAD ROOM|The headroom above the reference level.|18dB, 20dB|20dB|The factory setting is 18 dB in AREA 3.
## AUDIO INPUT|The two XLR connectors.
INPUT1 LINE/MIC SEL|LINE for an audio device, MIC for a microphone.|LINE, MIC|LINE
INPUT2 LINE/MIC SEL|LINE for an audio device, MIC for a microphone.|LINE, MIC|LINE
INPUT1 MIC POWER|Phantom power on AUDIO INPUT 1.|oo|OFF
INPUT2 MIC POWER|Phantom power on AUDIO INPUT 2.|oo|OFF
INPUT1 MIC LEVEL|Input level for a microphone on AUDIO INPUT 1.|−40dB, −50dB, −60dB|−60dB|Works with INPUT1 LINE/MIC SEL at MIC.
INPUT2 MIC LEVEL|Input level for a microphone on AUDIO INPUT 2.|−40dB, −50dB, −60dB|−60dB|Works with INPUT2 LINE/MIC SEL at MIC.
INPUT1 LINE LEVEL|Input level for an audio device on AUDIO INPUT 1.|4dB, 0dB|4dB|Works with INPUT1 LINE/MIC SEL at LINE.
@92
INPUT2 LINE LEVEL|Input level for an audio device on AUDIO INPUT 2.|4dB, 0dB|4dB|Works with INPUT2 LINE/MIC SEL at LINE.
## AUDIO OUTPUT|The headphone connector.
MONITOR OUT|Which channels you hear: one of them, both in stereo, or a mono mix.|CH1, CH2, STEREO, MIX|STEREO
MONITOR DELAY|LIVE is without delay. RECORDING keeps the sound in step with the LCD monitor.|LIVE, RECORDING|LIVE
MONITOR VOL|Volume of the headphones.|0…100|70
## REC BEEP SOUND|A beep at the start or end of a recording.
MODE|When the camera beeps.|OFF, START, STOP, START&STOP|OFF
VOLUME|Volume of the beep.|HIGH, MED, LOW|MED
## ALARM|Warning sounds.
BATTERY END|Alarm when the battery is empty.|HIGH, MED, LOW, OFF|MED
MEDIA END|Alarm when the card is full.|HIGH, MED, LOW, OFF|MED
@93
# OUTPUT SETTINGS|Pictures and displays on SDI OUT, HDMI and the LCD monitor.
## SDI OUT|The SDI OUT connector.
OUTPUT SW|Switches SDI OUT on.|oo|ON|Fixed to ON while SDI RAW is on.
SIGNAL SEL|SDI sends the format of OUT FORMAT. The LCD choices send what the LCD monitor shows.|SDI, LCD(1080p), LCD(1080i)|SDI|Fixed to SDI while SDI RAW is on.
OUT FORMAT|The format on SDI OUT. The choices depend on FREQUENCY and MAIN PIXEL.|4096×2160p, 3840×2160p, 1920×1080p, 1920×1080i, 1920×1080PsF, 1280×720p|1920×1080PsF|${RAW}
3G-SDI OUT|The type of 3G SDI signal.|LEVEL-A, LEVEL-B|LEVEL-B|${RAW}
SDI REC REMOTE|Starts and stops a recorder on SDI OUT together with the camera.|oo|OFF|${RAW} ${iv}
INDICATOR DISP|Shows the items of SDI/HDMI INDICATOR on SDI OUT.|oo|ON|${RAW} Not shown while the menu is open.
@94
MARKER DISP|Shows the markers of SDI/HDMI MARKER on SDI OUT.|oo|OFF|${RAW}
MENU DISP|Shows the menu on SDI OUT.|oo|ON|${RAW} The menu always shows on the thumbnail screen.
SDI OUT HDR|Standard or high dynamic range on SDI OUT.|SDR, HDR|HDR|${RAW} ${HL}
## HDMI OUT|The HDMI connector.
SIGNAL SEL|HDMI sends the format of OUT FORMAT. LCD(1080p) sends what the LCD monitor shows, without the focus squares and the waveform.|HDMI, LCD(1080p)|HDMI
OUT FORMAT|The format on HDMI. The choices depend on FREQUENCY and MAIN PIXEL.|4096×2160p, 4096×2160p(420/8bit), 3840×2160p, 3840×2160p(420/8bit), 1920×1080p, 1920×1080i, 1280×720p, 720×480p, 720×576p|1920×1080p|Fixed to 1920×1080p while SDI RAW is on and SIGNAL SEL is HDMI.
@95
HDMI TC OUT|Sends the time code over HDMI.|oo|OFF|${RAW} Cannot be set with SIGNAL SEL at LCD(1080p).
HDMI REC REMOTE|Starts and stops a recorder on HDMI together with the camera. Needs HDMI TC OUT.|oo|OFF|${RAW} ${iv}
INDICATOR DISP|Shows the items of SDI/HDMI INDICATOR on HDMI.|oo|ON|Not shown while the menu is open.
MARKER DISP|Shows the markers of SDI/HDMI MARKER on HDMI.|oo|OFF
MENU DISP|Shows the menu on HDMI.|oo|ON|The menu always shows on the thumbnail screen.
HDMI OUT HDR|Standard or high dynamic range on HDMI.|SDR, HDR|HDR|${RAW} ${HL} Fixed to SDR at 720×480p and 720×576p.
## .
LCD HDR|Standard or high dynamic range on the LCD monitor.|SDR, HDR|HDR|${RAW} ${HL}
@96
## SDI/HDMI INDICATOR|What shows in the picture on SDI OUT and HDMI, when INDICATOR DISP is ON there.
${ind(['@97\n','','@98\n',''])}
## SDI/HDMI MARKER|Markers on SDI OUT and HDMI, when MARKER DISP is ON there.
${mark('on SDI OUT and HDMI')}
@99
## LCD INDICATOR|What shows in the picture on the LCD monitor.
${ind(['','@100\n','','@101\n'])}
## LCD MARKER|Markers on the LCD monitor.
${mark('on the LCD monitor')}
## LCD FOCUS ASSIST|Help with focusing, on the LCD monitor only.
EXPAND MODE|When the enlarged picture ends: after ten seconds, when you press the USER button again, or when recording starts.|10SEC, HOLD, UNTIL REC|10SEC
@102
EXPAND VALUE|How much the picture is enlarged.|×2, ×3, ×4|×2
PEAK./SQUARES MODE|PEAKING draws a line around sharp edges. SQUARES shows a square that grows as the focus gets better. The third choice steps through both.|PEAKING, SQUARES, PEAK./SQUARES|SQUARES
PEAKING LEVEL|Strength of the peaking.|LOW, MID, HIGH|MID
PEAKING COLOR|Colour of the peaking.|RED, GREEN, WHITE|RED
BLACK & WHITE|Shows the picture in black and white, always or only while peaking or the squares are on.|ON, OFF, DURING PEAK./SQUARES|OFF
OPEN IRIS MODE|How long the open iris focus help stays on.|10SEC, 30SEC|10SEC|It always ends when recording starts.
## LCD EI ASSIST|Help with exposure, on the LCD monitor.
ZEBRA|Shows stripes on bright parts.|oo|OFF
ZEBRA1 DETECT|Level of zebra 1.|0%…109%|80%
ZEBRA2 DETECT|Level of zebra 2.|0%…109%|100%
ZEBRA2|Switches zebra 2 on, or to SPOT.|ON, SPOT, OFF|OFF
@103
WFM MODE|What the WFM button shows: the waveform, the vector display, or one after the other.|WAVE, VECTOR, WAVE/VECTOR|WAVE
WFM TRANSPARENCE|How transparent the waveform display is.|0%, 25%, 50%|25%
SPOT METER UNIT|Unit of the spot meter.|STOP, %|STOP|Fixed to % unless the main colour is V-Log.
SPOT METER SIZE|Size of the area that the spot meter measures.|S, M, L|M
## LCD LEVEL GAUGE|Shows if the camera is level.
LEVEL GAUGE|Shows the level gauge.|oo|ON
LEVEL GAUGE RESET|Undoes the reference that you set with the LEVEL GAUGE SET function of a USER button.|yn|
## COLOR BARS|Test picture and tone.
COLOR BARS TYPE|SMPTE bars or full bars.|SMPTE, FULL|SMPTE
TEST TONE|Sends a 1 kHz tone together with the bars.|oo|ON
# FILE|Saves and loads settings on a card.
## SCENE FILE|Picture settings.
LOAD|Loads all scene files or one of them from the card.
SAVE|Writes the present scene file over a file on the card.
@104
SAVE AS|Saves the present scene file on the card as a new file. You type the name.
## SETUP FILE|All settings.
LOAD|Loads a setup file from the card.
SAVE|Writes the present settings over a setup file on the card.
SAVE AS|Saves the present settings on the card as a new setup file. You type the name.
## .
SLOT FOR SCENE/SETUP FILE|The card slot for scene files and setup files.|SLOT1, SLOT2|SLOT1
# NETWORK SETTINGS|Wireless network. It needs an optional wireless module on USB2.0 HOST.
## .
NETWORK SEL|Switches the wireless network on.|WLAN, OFF|OFF
## NETWORK FUNC|Access to the camera.
- USER ACCOUNT|The account for a connection.
ADD|Registers a user account. Without one, the user name is guest and the password is auguest.
DELETE|Removes the registered user account.
## NETWORK PROPERTY|Settings of the connection.
MAC ADDRESS|Shows the hardware address of the wireless module.
TYPE|DIRECT connects straight to a tablet or similar device. The INFRA choices use an access point, picked from a list or typed by hand.|DIRECT, INFRA(SELECT), INFRA(MANUAL)|DIRECT
SSID|The network name.||AU-EVA1
BAND|The band for DIRECT.|2.4GHz, 5GHz|2.4GHz
CHANNEL(2.4GHz)|The channel for DIRECT at 2.4 GHz.|AUTO, CH1, CH6, CH11|AUTO
@105
CHANNEL(5GHz)|The channel for DIRECT at 5 GHz.|AUTO, CH36, CH40, CH44, CH48, CH100, CH104, CH108, CH112, CH116, CH132, CH136, CH140, CH149, CH153, CH157, CH161, CH165|AUTO|Some channels may be missing, depending on the wireless module.
ENCRYPTION|The encryption for the INFRA choices.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES
ENCRYPT KEY|The key: 8 to 63 characters, or a hexadecimal number of 64 digits.||01234567890123456789abcdef
DHCP|CLIENT gets an address from the network. SERVER makes the camera give out addresses with DIRECT.|OFF, CLIENT, SERVER|SERVER
IP ADDRESS|The address of the camera when DHCP is OFF or SERVER.||192.168.0.1
SUBNET MASK|The subnet mask when DHCP is OFF or SERVER.||255.255.255.0
DEFAULT GATEWAY|The gateway when DHCP is OFF or SERVER. 0.0.0.0 means none.||192.168.0.254|Has no effect with DIRECT.
PRIMARY DNS|The first DNS server for the INFRA choices with DHCP OFF.||0.0.0.0|Has no effect with DIRECT.
SECONDARY DNS|The second DNS server for the INFRA choices with DHCP OFF.||0.0.0.0|Has no effect with DIRECT.
- CONNECTION HISTORY|The last 20 access points.
SELECT|Connects again to an access point from the list.
@106
DELETE|Removes an access point from the list.
## NETWORK TOOLS|Reset.
INITIALIZE|Puts the network settings back to the factory settings.
# OPTION|A separate menu. Hold EXIT and press MENU to open it.
## .
AREA SETTINGS|The region where you use the camera. 1 is Japan, Taiwan and South Korea, 2 is North, Central and South America, 3 is the rest of Asia, Oceania and India.|AREA 1, AREA 2, AREA 3||The manual gives no factory setting here.
`);
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it ---- */
const M=[];let p=74,m,s;
for(const raw of window.EVA_TXT.join('\n').split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='yn'?'YES, NO':o;const view=o[0]=='~';if(view)o=o.slice(1);
 s.items.push({n,what,opts:o,view,def:d||'',warn:(warn||'').trim(),p})}
window.EVA_MENUS=M;
}
