/* Panasonic AG-CX370 menu, part 2 (manual p. 95-112). Notation: see menus1.js. */
(()=>{
const V90='Use a memory card of Video Speed Class V90 or faster, otherwise recording may stop.',COMB='Page 230 lists which recording functions cannot be combined.';
const MEM='Can only be set with CONNECTION INFO. at MEMORY.',SW2='A connection file loaded from the SD card also fills in this line.',PORT='The number must differ from the other port numbers in the menu.',ED='ENABLE, DISABLE';
const V4=(w)=>`- IPv4 SETTING|IP version 4 addresses.
DHCP|${w=='LAN'?'OFF uses fixed addresses, CLIENT asks a server for one and SERVER makes the camera hand them out.|OFF, CLIENT, SERVER|OFF|With CLIENT, the camera takes an address from 192.168.0.10 to 192.168.0.255 by itself if none arrives within a minute.':'OFF uses fixed addresses. CLIENT is for TYPE at INFRA, SERVER is for TYPE at DIRECT.|OFF, CLIENT, SERVER|OFF'}
IP ADDRESS|The address of the camera.||192.168.0.1|Cannot be set with DHCP at CLIENT.
SUBNET MASK|The subnet mask.||255.255.255.0|Cannot be set with DHCP at CLIENT.
DEFAULT GATEWAY|The default gateway.||192.168.0.254|Cannot be set with DHCP at CLIENT.${w=='LAN'?'':' Set 0.0.0.0 if you do not use a gateway. Not used with TYPE at DIRECT.'}${w=='LAN'?'':'\n@107'}
PRIMARY DNS|The first DNS server.||0.0.0.0${w=='LAN'?'':'|Not used with TYPE at DIRECT.'}
SECONDARY DNS|The second DNS server.||0.0.0.0${w=='LAN'?'':'|Not used with TYPE at DIRECT.'}
- .`;
window.CX_TXT[1]=String.raw`
@95
# RECORDING|How clips are recorded.
## .
FORMAT MEDIA|Formats the memory card in a slot. Everything on the card is lost for good, so check it first.|SLOT1, SLOT2|
## CLIP NAME|The names of MOV clips.
CAM INDEX|One capital letter for this camera in the clip name. It is also stored on the card.|A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z|A
NEXT CARD COUNT|The card number in the clip name. It goes up by one after each newly formatted or new card, and starts again at 001 after 999.|001…999|001
## .
FILE SPLIT|How P2 clips are cut into files: one file, parts of 4 GB, or parts of about 128 seconds.|ONE FILE, SPLIT, SHORT SPLIT|SPLIT|A microP2 card of 32 GB or less always gets parts of 4 GB. ONE FILE does not work with AVC-Intra 200, 100 and 50, SHORT SPLIT does not work during interval recording.
2 SLOTS FUNC.|Use of the two card slots: one after the other, both at once, or background recording.|OFF, RELAY REC, SIMUL REC, BACKGR REC|RELAY REC|${V90} ${COMB}
@96
PRE REC|Also records the last seconds before you press REC: about 3, 5 or 10 seconds, depending on the recording format.|oo|OFF|${V90} ${COMB}
## PROXY SETTING|Small copies of the clips.
PROXY REC|Records a proxy next to the main clip.|oo|OFF|${V90} ${COMB}
PROXY V-Log|In V-Log, V-Log records the proxy in the same colours and V-709 in normal looking colours.|V-Log, V-709|V-Log|Works only with V-Log and PROXY REC on.
PROXY HDR|Standard or high dynamic range in the proxy.|SDR, HDR|HDR|Works only with GAMMA MODE SEL at HLG and PROXY REC on.
@97
## REC FUNCTION|Interval recording.
REC MODE|INTERVAL records one frame at a time, with a fixed time in between.|NORMAL, INTERVAL|NORMAL|${COMB}
REC MODE HOLD|ON remembers REC MODE after you switch off. OFF always starts with NORMAL.|oo|OFF
INTERVAL TIME|Time between two frames.|1s, 2s, 5s, 10s, 30s, 1min, 5min, 10min|5min
## TC/UB|Time code and user bits.
TC PRESET|The start value of the time code. You set hour, minute, second and frame.||00:00:00:00|The factory setting is 00 for each part.
UB PRESET|The user bits. Each digit pair runs from 00 to FF.||00|Works only with UB MODE at USER.
FREE/REC RUN|FREE RUN always counts, REC RUN counts only while recording.|FREE RUN, REC RUN|REC RUN|Fixed at REC RUN with VFR, SUPER SLOW or interval recording, and at FREE RUN with PRE REC or background recording.
DF/NDF|Drop frame or non-drop frame time code.|DF, NDF|DF|Only for 59.94i, 59.94p and 29.97p. Fixed at NDF during interval recording.
@98
UB MODE|What the user bits hold: frame rate data, your own value, the time, the date, the time code or the clip name.|FRAME RATE, USER, TIME, DATE, TC, CLIP NAME|USER|CLIP NAME works only with FILE FORMAT at MOV.
TC IN/OUT SEL|Makes the TC IN/OUT connector an input or an output.|TC IN, TC OUT|TC IN
TC OUT REF|RECORDING sends the time code without delay, for a second camera. SDI OUT matches it to the SDI picture.|RECORDING, SDI OUT|RECORDING
## .
REC COUNTER|TOTAL counts on until you press RESET. CLIP starts again with each recording.|TOTAL, CLIP|TOTAL
TIME STAMP|Records the date or time into the picture itself.|OFF, DATE, TIME, DATE&TIME|OFF|Stays OFF while COLOR SETTING is V-Log.
ROTATION INFO|Stores in the clip whether the camera was held upright when recording started.|oo|OFF|Only for MOV clips. The camera counts as upright from an angle of about 45°.
@99
## REC META DATA|Data that is stored with the clips.
LOAD|Loads a metadata file from the memory card.
RECORD|Adds the loaded metadata to each recording.|oo|OFF
USER CLIP NAME|What goes into the user clip name. TYPE1 uses the loaded text, TYPE2 adds a counter. With RECORD off, TYPE1 uses the global clip ID and TYPE2 the clip name.|TYPE1, TYPE2|TYPE1
CARD SERIAL|Adds the serial number and type of the card as a note.|oo|OFF
INITIALIZE|Deletes all loaded metadata.
PROPERTY|Shows the loaded metadata, and lets you change it.
# NETWORK|Network, remote control, upload and streaming.
## .
DEVICE SEL|The way the camera connects: cable, wireless, or a phone over USB. The camera may restart.|LAN, WLAN, USB TETHERING, OFF|OFF|WLAN with TYPE at DIRECT needs an ENCRYPT KEY.
NETWORK FUNC|What the camera uses the network for.|STREAMING, STREAMING(4K), NDI HX2, OFF|OFF|With STREAMING(4K) and NDI HX2 you cannot record or open the thumbnail screen.
## IP REMOTE|Control by a remote camera controller or the CX ROP app.
ENABLE/DISABLE|Allows remote control. ENABLE(HOLD) keeps the connection when the controller switches to another camera.|ENABLE, ENABLE(HOLD), DISABLE|DISABLE|The menu closes when you choose DISABLE while a controller is connected.
@100
- CAMERA CONTROL|Ports for remote control.
CX ROP PORT|Port for the CX ROP app, from 1 to 65534.||49152|${PORT}
REMOTE CONTROL PORT|Port for a remote controller, from 1 to 65534.||49154|${PORT}
- .
USER ACCOUNT|Adds a user for the network functions, at most ten. The name has up to 31 characters.|||The password has 8 to 15 characters, with at least three of these: capitals, small letters, numbers and symbols.
ACCOUNT LIST|Shows the users. To delete one, hold RESET on the camera while you choose SET.
## TALLY CONTROL|Tally over the network with the TSL 5.0 protocol.
INDEX NO.|The tally number of this camera, from 1 to 65534.||1
PORT|The port for tally control, from 1 to 65535.||62000|${PORT}
## UPLOAD|Sends P2 and MOV clips to an FTP server. Not while shooting, and not for AVCHD clips.
ENABLE/DISABLE|Switches uploading on or off.|${ED}|DISABLE|Fixed at DISABLE with NDI HX2 or streaming, with WLAN at DIRECT and with IPv6 on.
CONNECTION INFO.|Takes the server data from the camera menu or from a file on the SD card.|MEMORY, SD CARD|MEMORY
DATA TYPE|Shows the type of connection data. You cannot change it.||--
@101
SERVER URL|Address and folder of the FTP server, at most 400 characters.|||${MEM} ${SW2}
LOGIN USER|User name for the server, at most 31 characters. This user needs the right to create, overwrite and delete files.|||${MEM} ${SW2}
LOGIN PASSWORD|Password for the server, at most 15 characters.|||${MEM} ${SW2}
SSH|Uploads over a secure connection (sftp).|${ED}|ENABLE|${MEM} DISABLE sends everything unencrypted. ${SW2}
ACCESS PORT|The port of the server, from 1 to 65535.||22|${MEM} ${SW2}
LOAD (SD CARD)|Loads a connection file made with the P2 Network Setting software.|yn||${MEM} The SD card must be in slot 1.
@102
CLEAR (MEMORY)|Empties the server settings in the menu.|yn|
AUTO UPLOAD|Uploads each clip by itself after recording: only the proxy, or the main clip and the proxy.|REC CLIP(PROXY), REC CLIP, DISABLE|DISABLE|${V90}
REPLACE FILE|When a file with the same name is on the server, ON overwrites it and OFF stops the upload.|oo|OFF
DELETE UPLOAD LIST|Deletes the list of clips that wait to be uploaded.|yn|
## STREAMING|Live streaming.
STREAMING PROTOCOL|The way the stream is sent.|RTMP(S), RTSP, SRT CLIENT, SRT LISTENER|RTSP
STREAMING FORMAT|Size, frame rate and bit rate of the stream.|||The choice depends on other settings. See page 208 of the manual.
CONNECTION INFO.|Takes the destination from the camera memory or from the memory card.|MEMORY, SD CARD|MEMORY
DATA TYPE|Shows the type of streaming data. You cannot change it.||GENERAL
RTMP(S) RECEIVER URL|The destination, in the form rtmp:// or rtmps://, then server, port, path and stream key.
@103
- RTSP SETTING|Settings for RTSP.
PORT|The port that waits for RTSP commands.||554|${PORT}
MULTICAST|Sends one stream to several receivers.|${ED}|DISABLE
MULTICAST ADDRESS|The address for multicast.||239.192.0.20
MULTICAST PORT|The port for multicast.||37004
TTL/HOP LIMIT|How many network steps the stream may take.|1…254|16
- SRT SETTING|Settings for SRT.
DEST URL|The destination in client mode.
STREAM ID|The stream ID in client mode.
PORT|The port that waits in listener mode.||2020|${PORT}
TTL/HOP LIMIT|How many network steps the stream may take.|1…255|254
LATENCY|Time in milliseconds between sending and playing.||120
ENCRYPTION|Encrypts the stream with a key of 128, 192 or 256 bits.|OFF, AES128, AES192, AES256|OFF
PASSPHRASE|The phrase that the receiver needs to decrypt the stream.
- .
LOAD (SD CARD)|Loads streaming settings from the memory card.|yn||Works only with CONNECTION INFO. at MEMORY.
SAVE (SD CARD)|Saves the destination to the memory card in encrypted form.|yn|
CLEAR (MEMORY)|Empties the streaming settings in the menu.|yn|
START|Starts the stream.|oo|OFF
## NDI HX2|Video over the network with NDI HX2.
SOURCE NAME|The name that receivers see.||AG‑CX370_|After the underscore comes the serial number of the camera.
PROTOCOL|How the camera sends to a single receiver.|TCP, UDP|TCP
@104
STREAMING FORMAT|Size, frame rate and bit rate.|1920×1080‑30fps 14M, 1920×1080‑30fps 10M, 1920×1080‑30fps 6M, 1280×720‑30fps 8M, 1280×720‑30fps 4M, 1280×720‑30fps 2M|1920×1080‑30fps 10M|These are the choices for 1080/59.94i and 29.97p. Other recording formats have their own list. Cannot be set with AVCHD, UHD or 1080/23.98p.
MULTICAST|Sends one stream to several receivers.|${ED}|DISABLE
MULTICAST ADDRESS|The address for multicast.||239.192.0.20
SUBNET MASK|The subnet mask for multicast.||255.255.255.0|Works only with MULTICAST at ENABLE.
TTL/HOP LIMIT|How many network steps the stream may take.|1…254|16
GROUP|Uses an NDI group.|${ED}|DISABLE
GROUP NAME|The name of the NDI group.|||Works only with GROUP at ENABLE.
DISCOVERY SERVER|Uses an NDI discovery server.|${ED}|DISABLE
DISCOVERY SERVER ADDRESS|The address of the discovery server.||0.0.0.0|Works only with DISCOVERY SERVER at ENABLE.
## LAN PROPERTY|The wired network.
@105
MAC ADDRESS|Shows the hardware address of the wired network. You cannot change it.
${V4('LAN')}
- IPv6 SETTING|IP version 6 addresses.
ENABLE/DISABLE|Uses IP version 6.|${ED}|DISABLE
DHCP|CLIENT asks a server for an address.|OFF, CLIENT|OFF
IP ADDRESS|The address of the camera.||::
PREFIX LENGTH|The length of the subnet prefix.||64
DEFAULT GATEWAY|The default gateway.||::
PRIMARY DNS|The first DNS server.||::
SECONDARY DNS|The second DNS server.||::
## WLAN PROPERTY|The wireless network. Needs the optional wireless module.
MAC ADDRESS|Shows the hardware address of the wireless network. You cannot change it.
TYPE|DIRECT connects straight to a tablet or phone. INFRA uses an access point, picked from a list or typed in.|DIRECT, INFRA(SELECT), INFRA(MANUAL)|DIRECT|DIRECT works only after you set an ENCRYPT KEY.
@106
SSID|The network name of the camera, at most 32 characters.||AG‑CX370
BAND|The frequency band with TYPE at DIRECT.|2.4GHz, 5GHz|2.4GHz
CHANNEL(2.4GHz)|The channel with TYPE at DIRECT and BAND at 2.4GHz.|AUTO, CH1, CH6, CH11|AUTO
CHANNEL(5GHz)|The channel with TYPE at DIRECT and BAND at 5GHz.|AUTO, CH36, CH40, CH44, CH48, CH100, CH104, CH108, CH112, CH116, CH132, CH136, CH140, CH149, CH153, CH157, CH161, CH165|AUTO|Some wireless modules offer fewer channels.
ENCRYPTION|The encryption with TYPE at INFRA.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES|Fixed at WPA2-AES with TYPE at DIRECT. The manual advises against WPA-TKIP and NONE.
ENCRYPT KEY|The network key: 8 to 63 characters, or 64 hexadecimal digits.
${V4('WLAN')}
## INFORMATION|State of the network.
STATUS|Shows the state of the network functions.
## UTILITY|Network tools.
NETWORK INITIALIZE|Puts all network settings back to the factory settings.
NET CHECKER|Tests the network connection.
EASY IP SETTING|How long the camera can be found and set up with the EasyIP software.|DISABLE, 20 MIN., UNLIMITED|DISABLE|Fixed at UNLIMITED with USB TETHERING or NDI HX2.
EASY IP PLAIN TEXT USAGE|ENABLE sends EasyIP data without encryption.|${ED}|DISABLE|Can be set only with EASY IP SETTING at DISABLE.
EASY IP CAMERA TITLE|The camera name in Media Production Suite, the CX ROP app and NDI HX2 switchers. At most 15 characters.||AG‑CX370
# SYSTEM|Recording format and basic picture settings.
## .
FREQUENCY|The system frequency. The camera restarts after a change.|59.94Hz, 50.00Hz|59.94Hz|In AREA 4 the factory setting is 50.00Hz.
FILE FORMAT|P2 records MXF files, MOV records MOV files and AVCHD records MTS files.|P2, MOV, AVCHD|MOV
@108
REC FORMAT|Picture size, frame rate and codec.|2160-59.94p/420LongGOP 150M, 2160-59.94p/HEVC LongGOP 200M, 2160-59.94p/HEVC LongGOP 100M, 2160-29.97p/420LongGOP 100M, 2160-29.97p/HEVC LongGOP 150M, 2160-29.97p/422LongGOP 150M, 2160-29.97p/422ALL-I 400M, 2160-23.98p/420LongGOP 100M, 2160-23.98p/HEVC LongGOP 150M, 2160-23.98p/422LongGOP 150M, 2160-23.98p/422ALL-I 400M, 1080-59.94p/422LongGOP 100M, 1080-59.94p/422ALL-I 200M, 1080-59.94i/422LongGOP 50M, 1080-59.94i/422ALL-I 100M, 1080-29.97p/422LongGOP 50M, 1080-29.97p/422ALL-I 100M, 1080-23.98p/422LongGOP 50M, 1080-23.98p/422ALL-I 100M|1080-59.94i/422ALL-I 100M|These are the choices for 59.94 Hz and MOV. P2, AVCHD and 50 Hz have their own lists on page 108.
AUDIO SAMPLE RES.|Bits per audio sample with AVC-Intra 100 and 50. Other formats have a fixed value.|16BIT, 24BIT|16BIT
SUPER SLOW|Super slow motion recording.|oo|OFF|Works only with MOV in 1920×1080, and not with 59.94i or 50.00i.
SHOOTING MODE|HIGH SENS. is for dark places.|NORMAL, HIGH SENS.|NORMAL|Stays at NORMAL while GAIN/ISO MODE is ISO.
@109
COLOR SETTING|NORMAL lets you adjust the picture in the camera. V-Log keeps a wide exposure range for colour grading afterwards.|NORMAL, V-Log|NORMAL
# OTHERS|Files, colour bars, lamps, clock, information and reset.
## FILE|Saves and loads settings.
- SCENE FILE(SD CARD)|Scene files on the memory card.
LOAD|Loads a scene file from the card: all six, or one.
SAVE|Overwrites a scene file on the card with the current settings.
SAVE AS|Saves the current settings as a new scene file. You enter the name.
- SETUP FILE(SD CARD)|Setup files on the memory card.
LOAD|Loads a setup file from the card.|||The camera restarts after loading (page 126).
SAVE|Overwrites a setup file on the card with the current settings.
SAVE AS|Saves the current settings as a new setup file. You enter the name.
- SETUP FILE(MEMORY)|The setup file in the camera memory.
LOAD|Loads the setup file from the camera memory.|||The camera restarts after loading (page 126).
SAVE|Saves the current settings in the camera memory.
INITIALIZE|Puts the menus of the setup file back to the factory settings.
- .
SLOT FOR LOAD/SAVE|The card slot for scene files, setup files and streaming settings.|SLOT1, SLOT2|SLOT1
## COLOR BARS|Test picture and tone.
COLOR BARS TYPE|SMPTE bars or full bars.|SMPTE, FULL|SMPTE
TEST TONE|Sends a 1 kHz tone together with the bars.|oo|ON
@110
## LED|Lamps on the camera.
TALLY LED|Which tally lamps may light.|FRONT, REAR, BOTH, OFF|BOTH
REC TALLY|Lights the tally lamps while the camera records.|oo|ON
ACCESS LED|Lights the card access lamps.|oo|ON
## GENLOCK|Synchronising with other cameras.
GENLOCK|INT uses the clock of the camera, GL IN follows the signal on the GENLOCK IN connector.|INT, GL IN|INT
H PHASE COARSE|Coarse setting of the horizontal phase.|−100…100|0
H PHASE FINE|Fine setting of the horizontal phase.|−100…100|0
## CLOCK|Date and time.
CLOCK SETTING|Sets year (2024 to 2037), month, day, hour and minute.
TIME ZONE|The time zone, in steps of 30 minutes from −12:00 to +12:30, and also +12:45 and +13:00.||+0:00
DATE FORMAT|The order of year, month and day.|Y-M-D, M-D-Y, D-M-Y|M-D-Y|This is the factory setting in AREA 3. It is Y-M-D in AREA 1, 2 and 5, and D-M-Y in AREA 4.
@111
## USB DEVICE|Connection to a computer.
CARD READER MODE|Makes the camera a card reader for the computer. SET or the multidial ends it.|yn|
SERVICE MODE|Service mode, which also lets a computer read the software licences. SET or the multidial ends it.|yn|
## INFORMATION|Data of the camera.
- VERSION|Model, serial number and version.
MODEL|Shows the model name.
SERIAL NO.|Shows the serial number.
NETWORK ID(MAC ADDRESS)|Shows the hardware address of the LAN connector.
VERSION|Shows the version of the camera software.
- OPERATION TIME|Hours of use.
TOTAL OPERATION|Shows the total hours of use.
- .
UPDATE|Installs new camera software from a memory card in slot 1.|yn|
## .
LANGUAGE|The language of the menu.|English, Español, Français|English|These are the choices in AREA 3 and 4. AREA 1 has Japanese and English, AREA 5 has traditional Chinese and English. In AREA 2 this line is missing.
MENU INITIALIZE|Puts the menu back to the factory settings and restarts the camera. The user accounts stay.|yn|
@112
# OPTION|A separate menu. Hold EXIT and press MENU to open it.
## .
AREA SETTINGS|The region where you use the camera. 1 is Japan, 2 South Korea, 3 North, Central and South America, 4 the rest of Asia and Oceania, 5 Taiwan.|AREA 1, AREA 2, AREA 3, AREA 4, AREA 5||The manual gives no factory setting here.
`;
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it ---- */
const M=[];let p=67,m,s;
for(const raw of window.CX_TXT.join('\n').split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='yn'?'YES, NO':o;
 s.items.push({n,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
window.CX_MENUS=M;
})();
