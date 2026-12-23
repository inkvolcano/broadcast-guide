/* Panasonic AJ-CX4000 menu, part 2 (manual p. 98-112). Notation: see menus1.js. */
(()=>{
const COMB='Page 232 lists which recording functions cannot be combined.',NOCL='Cannot be set with DHCP at CLIENT.',ED='ENABLE, DISABLE';
const V4=w=>{const L=w=='LAN';return `- IPv4 SETTING|IP version 4 addresses.
DHCP|${L?'OFF uses fixed addresses, CLIENT asks a server for one and SERVER makes the camera hand them out.':'OFF uses fixed addresses. CLIENT is for TYPE at INFRA, SERVER is for TYPE at DIRECT.'}|OFF, CLIENT, SERVER|OFF${L?'|With CLIENT, the camera takes an address from 192.168.0.10 to 192.168.0.255 by itself if none arrives within a minute.':''}
IP ADDRESS|The address of the camera.||192.168.0.1|${NOCL}
SUBNET MASK|The subnet mask.||255.255.255.0|${NOCL}
${L?'@105\n':''}DEFAULT GATEWAY|The default gateway.||192.168.0.254|${NOCL}${L?'':' Set 0.0.0.0 if you do not use a gateway. Not used with TYPE at DIRECT.'}
PRIMARY DNS|The first DNS server.||0.0.0.0${L?'':'|Not used with TYPE at DIRECT.'}
SECONDARY DNS|The second DNS server.||0.0.0.0${L?'':'|Not used with TYPE at DIRECT.'}`};
const VOLT=(w,x='')=>`FULL VOLT|The voltage that counts as full for ${w}.${x}|13.0V…17.0V (0.1 step)|15.5V
NEAR END VOLT|The voltage that counts as almost empty for ${w}.${x}|11.1V…15.0V (0.1 step)|13.2V
END VOLT|The voltage that counts as empty for ${w}.${x}|11.0V…14.9V (0.1 step)|12.5V`;
window.CX4_TXT[1]=String.raw`
@98
# RECORDING|How clips are recorded.
## .
FORMAT MEDIA|Formats the memory card in a slot. Everything on the card is lost for good, so check it first.|SLOT1, SLOT2, SLOT3|
## CLIP NAME|The names of MOV clips.
CAM INDEX|One capital letter for this camera in the clip name. It is also stored on the card.|A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z|A
NEXT CARD COUNT|The card number in the clip name. It goes up by one after each newly formatted or new card, and starts again at 001 after 999.|001…999|001
## .
REC MEDIA|The card type for recording: the expressP2 card in slot 1, or microP2 and SD cards in slots 2 and 3.|expressP2, microP2/SD|microP2/SD|The camera does not record on a card of the other type.
FILE SPLIT|How P2 clips are cut into files: one file, parts of 4 GB, or parts of about 128 seconds.|ONE FILE, SPLIT, SHORT SPLIT|SPLIT|A microP2 card of 32 GB or less always gets parts of 4 GB. ONE FILE does not work with AVC-Intra 200, 100 and 50, SHORT SPLIT does not work during interval recording and stops after about 3.5 hours.
2 SLOTS FUNC.|Use of card slots 2 and 3: one after the other, or both at once.|OFF, RELAY REC, SIMUL REC|RELAY REC|${COMB}
PRE REC|Also keeps the seconds before you press REC.|oo|OFF|About 3 seconds in P2 and in the 4K ALL-I formats, about 5 seconds in the other 4K formats, about 10 seconds otherwise. ${COMB}
@99
## PROXY SETTING|A small copy of each clip.
PROXY REC|Records the small copy.|oo|OFF|${COMB}
PROXY V-Log|In V-Log: the colours of the copy.|V-Log, V-709|V-Log|Cannot be set while COLOR SETTING is NORMAL or PROXY REC is OFF.
PROXY HDR|Standard or high dynamic range for the copy.|SDR, HDR|HDR|Works only with GAMMA MODE SEL at HLG and PROXY REC ON.
## REC FUNCTION|Interval recording.
REC MODE|INTERVAL records one frame at a time, with a pause in between.|NORMAL, INTERVAL|NORMAL|${COMB}
REC MODE HOLD|Keeps the REC MODE when you switch the camera off. With OFF it starts at NORMAL.|oo|OFF
@100
INTERVAL TIME|The pause between two frames.|1s, 2s, 5s, 10s, 30s, 1min, 5min, 10min|5min
## TC/UB|Time code and user bits.
DF/NDF|Drop frame or non-drop frame counting.|DF, NDF|DF|Only for 59.94i, 59.94p and 29.97p. Stays at NDF during interval recording.
UB MODE|What the user bits hold.|FRAME RATE, USER, TIME, DATE, TC, CLIP NAME|USER|CLIP NAME works only while FILE FORMAT is MOV.
TC IN/OUT SEL|Makes the TC IN/OUT connector an input or an output.|TC IN, TC OUT|TC IN
TC OUT REF|Timing of the time code output: the same as the recording, or matched to the picture at SDI OUT1.|RECORDING, SDI OUT1|RECORDING|Use RECORDING when two cameras record together and this one gives the time code.
## .
REC COUNTER|TOTAL counts on until you press RESET. CLIP starts at zero for every recording.|TOTAL, CLIP|TOTAL
## REC META DATA|Information that is stored with each clip.
LOAD|Loads a file with information from the memory card.
RECORD|Adds the loaded information to the recording.|oo|OFF
USER CLIP NAME|The clip name that is stored: TYPE1 is the loaded name, TYPE2 the loaded name and a counter.|TYPE1, TYPE2|TYPE1|With RECORD OFF, TYPE1 is the same as GLOBAL CLIP ID and TYPE2 the same as CLIP NAME.
@101
CARD SERIAL|Adds a note with the serial number or type of the card.|oo|OFF
INITIALIZE|Deletes all loaded information.
PROPERTY|Shows the loaded information and lets you change it.
# NETWORK|Network, remote control and streaming.
## .
DEVICE SEL|How the camera connects: by cable, by wireless module, or through a phone or tablet on USB.|LAN, WLAN, USB TETHERING, OFF|OFF|The camera may restart after a change.
NETWORK FUNC|What the network is used for.|STREAMING, STREAMING(4K), NDI¦HX, OFF|OFF|No recording and no thumbnails with STREAMING(4K) or NDI¦HX.
## IP REMOTE|Remote control through the network, for example with the CX ROP app.
ENABLE/DISABLE|Allows remote control. ENABLE(HOLD) keeps the connection until you choose DISABLE or switch the camera off.|ENABLE, ENABLE(HOLD), DISABLE|DISABLE|Use ENABLE(HOLD) for the protocol of remote cameras, which uses port 80. The menu closes when you choose DISABLE while a remote control is connected.
CX ROP PORT|The port for the CX ROP app.||49152
REMOTE CONTROL PORT|The port for a remote control panel.||49154
@102
## .
USER ACCOUNT|Makes a new account for the network functions. At most ten. The name has at most 31 characters, the password 8 to 15.
ACCOUNT LIST|Shows the accounts and lets you delete one.
## UPLOAD|Sends clips to a server through a cloud service.
ENABLE/DISABLE|Switches the upload function.|${ED}|DISABLE
CONNECTION INFO.|Where the camera finds the connection data.|MEMORY, SD CARD|MEMORY|For MEMORY, first load the data from the SD card with LOAD (SD CARD).
DATA TYPE|Shows the kind of connection data: none (--) or CLOUD. You cannot change it.||--
LOAD (SD CARD)|Copies the connection file from the SD card to the camera memory.
CLEAR (MEMORY)|Clears the connection data from the camera memory.
## STREAMING|Live streaming.
STREAMING PROTOCOL|The streaming method.|RTMP(S), RTSP, SRT CLIENT, SRT LISTENER|RTSP
STREAMING FORMAT|Size, frame rate and bit rate of the stream.|||The choice depends on other settings. See pages 215 and 216 of the manual.
CONNECTION INFO.|Where the camera finds the address of the receiver.|MEMORY, SD CARD|MEMORY
DATA TYPE|Shows the kind of data: GENERAL or CLOUD. You cannot change it.
@103
RTMP(S) RECEIVER URL|The address of the receiver. It starts with rtmp:// or rtmps:// and contains the server, port, path and stream key.
- RTSP SETTING|Settings for RTSP.
LISTEN PORT|The port on which the camera waits for commands.||554
MULTICAST|Sends one stream to several receivers.|${ED}|DISABLE
MULTICAST ADDRESS|The address for multicast.||239.192.0.20
MULTICAST PORT|The port for multicast.||37004
TTL/HOP LIMIT|How many network steps a multicast packet may pass.|1…254|16
- SRT SETTING|Settings for SRT.
DEST URL|The address of the receiver, for SRT CLIENT.
STREAM ID|The stream name, for SRT CLIENT.
LISTEN PORT|The port on which the camera waits, for SRT LISTENER.||2020
TTL/HOP LIMIT|How many network steps a packet may pass.|1…255|254
LATENCY|The delay in milliseconds between sending and playing.||120
ENCRYPTION|Encrypts the stream.|OFF, AES128, AES192, AES256|OFF|Shows -- while DATA TYPE is CLOUD.
PASSPHRASE|The phrase that opens the encrypted stream.
- .
LOAD (SD CARD)|Loads the settings from the memory card.|yn||Belongs with CONNECTION INFO. at MEMORY.
SAVE (SD CARD)|Saves the address of the receiver on the memory card, encrypted.|yn|
CLEAR (MEMORY)|Clears the streaming settings, also those from a cloud service.|yn|
START|Starts and stops the stream.|oo|OFF
## NDI¦HX|Video over the network with NDI.
ACTIVATION|Shows whether NDI is active. You cannot change it.
@104
STREAMING FORMAT|Size, frame rate and bit rate.|1920×1080-25fps 14M, 1920×1080-25fps 10M, 1920×1080-25fps 6M, 1280×720-25fps 8M, 1280×720-25fps 4M, 1280×720-25fps 2M|1920×1080-25fps 10M|These are the choices for 1080/50i and 25p. Other recording formats have their own list. Cannot be set with UHD or 1080/23.98p.
MULTICAST|Sends one stream to several receivers.|${ED}|DISABLE
MULTICAST ADDRESS|The address for multicast.||239.192.0.20
MULTICAST PORT|The port for multicast.||37004
TTL/HOP LIMIT|How many network steps a multicast packet may pass.|1…254|16
CLEAR ACTIVATION|Clears the licence information.|yn|
## LAN PROPERTY|The LAN connector.
MAC ADDRESS|Shows the hardware address. You cannot change it.
${V4('LAN')}
- IPv6 SETTING|IP version 6 addresses.
ENABLE/DISABLE|Switches IPv6.|${ED}|DISABLE
DHCP|CLIENT asks a server for the addresses.|OFF, CLIENT|OFF
IP ADDRESS|The address of the camera.||::
PREFIX LENGTH|The length of the network part of the address.||64
DEFAULT GATEWAY|The default gateway.||::
PRIMARY DNS|The first DNS server.||::
SECONDARY DNS|The second DNS server.||::
## WLAN PROPERTY|The wireless module, which is an option.
MAC ADDRESS|Shows the hardware address. You cannot change it.
TYPE|Connects straight to a tablet, or to an access point that you pick from a list or type in.|DIRECT, INFRA(SELECT), INFRA(MANUAL)|DIRECT
SSID|The network name. At most 32 characters.||AJ-CX4000
BAND|The wireless band for DIRECT.|2.4GHz, 5GHz|2.4GHz
CHANNEL(2.4GHz)|The channel for DIRECT at 2.4GHz.|AUTO, CH1, CH6, CH11|AUTO|Some wireless modules do not have every channel.
CHANNEL(5GHz)|The channel for DIRECT at 5GHz.|AUTO, CH36, CH40, CH44, CH48, CH100, CH104, CH108, CH112, CH116, CH132, CH136, CH140, CH149, CH153, CH157, CH161, CH165|AUTO|Some wireless modules do not have every channel.
@106
ENCRYPTION|The security of the wireless network, for INFRA.|WPA-TKIP, WPA-AES, WPA2-TKIP, WPA2-AES, NONE|WPA2-AES|Stays at WPA2-AES with TYPE at DIRECT.
ENCRYPT KEY|The wireless password: 8 to 63 characters, or 64 hexadecimal digits.||01234567890123456789abcdef|This key is printed in the manual, so change it.
${V4('WLAN')}
## INFORMATION|Network status.
STATUS|Shows the status of the network functions.
## UTILITY|Network tools.
NETWORK INITIALIZE|Puts all network settings back to the factory settings.
NET CHECKER|Checks the network connection.
EASY IP SETTING|How long the camera can be found by the EASY IP Setup Software.|DISABLE, 20 MIN., UNLIMITED|DISABLE|Stays at UNLIMITED with NDI or USB tethering.
EASY IP CAMERA TITLE|The name of this camera in the EASY IP Setup Software, in NDI switchers and in the CX ROP app. At most 15 characters.||AJ-CX4000
@107
# SYSTEM|Recording format and basic picture settings.
## .
FREQUENCY|The system frequency. The camera restarts after a change.|59.94Hz, 50.00Hz|50.00Hz|In AREA 1 and 2 the factory setting is 59.94Hz.
FILE FORMAT|P2 records MXF files, MOV records MOV files.|P2, MOV|MOV
REC FORMAT|Picture size, frame rate and codec.|2160-50.00p/420LongGOP 150M, 2160-50.00p/HEVC LongGOP 200M, 2160-50.00p/HEVC LongGOP 100M, 2160-25.00p/420LongGOP 100M, 2160-25.00p/HEVC LongGOP 150M, 2160-25.00p/422LongGOP 150M, 2160-25.00p/422ALL-I 400M, 1080-50.00p/422LongGOP 100M, 1080-50.00p/422ALL-I 200M, 1080-50.00i/422LongGOP 50M, 1080-50.00i/422ALL-I 100M, 1080-25.00p/422LongGOP 50M, 1080-25.00p/422ALL-I 100M||These are the choices for 50.00 Hz and MOV. P2 and 59.94 Hz have their own lists on page 107, which gives no factory setting. The third choice is printed there as 2160-59.94p. Page 99 has it as 2160-50.00p.
AUDIO SAMPLE RES.|Bits per audio sample with AVC-Intra 100 and 50. Other formats have a fixed value.|16BIT, 24BIT|16BIT
SHOOTING MODE|HIGH SENS. is for dark places.|NORMAL, HIGH SENS.|NORMAL|Stays at NORMAL while GAIN/ISO MODE is ISO.
COLOR SETTING|NORMAL lets you adjust the picture in the camera. V-Log keeps a wide exposure range for colour grading afterwards.|NORMAL, V-Log|NORMAL
@108
# OTHERS|Files, battery, colour bars, lamps, clock, information and reset.
## FILE|Saves and loads settings.
- SCENE FILE(SD CARD)|Scene files on a memory card.
LOAD|Loads one scene file, or all six, from the card.
SAVE|Writes the current scene file over a file on the card.
SAVE AS|Saves the current scene file on the card under a new name.
- SETUP FILE(SD CARD)|All settings together, on a memory card.
LOAD|Loads a setup file from the card.
SAVE|Writes the current settings over a file on the card.
SAVE AS|Saves the current settings on the card under a new name.
- SETUP FILE(MEMORY)|All settings together, in the camera.
LOAD|Loads the settings from the camera memory.
SAVE|Saves the settings in the camera memory.
- CAC FILE(SD CARD)|Lens correction files on a memory card.
LOAD|Loads a correction file from the card into the number that you choose.
DELETE|Deletes a correction file from the card.
- LENS FILE(SD CARD)|Lens files on a memory card, in sets of eight.
LOAD|Loads a set of eight lens files into the camera.
SAVE|Writes the set in the camera over a file on the card.
SAVE AS|Saves the set in the camera on the card under a new name.
- LENS FILE(MEMORY)|Lens files in the camera.
LOAD|Loads a lens file and uses it.
SAVE|Saves the current lens settings as a lens file with a name and number.
CLEAR ALL FILE|Clears all lens files.
- .
SLOT FOR LOAD/SAVE|The card slot for all these files.|SLOT2, SLOT3|SLOT2
## BATTERY|Power supply and battery.
DC IN SOURCE|What is connected to the DC IN connector.|DC POWER SUPPLY, BATTERY|DC POWER SUPPLY
@109
- DC IN BATTERY|A battery on the DC IN connector.
${VOLT('a battery on DC IN')}
- ONBOARD BATTERY|The battery on the back of the camera.
BATTERY SEL|The type of battery.|DIONIC, HYTRON/TITON, ENDURA, PAG, other|DIONIC|With other, the camera goes by the voltage.
${VOLT('the battery on the camera',' Used when the battery does not send its charge.')}
NEAR END INFO|The percentage that counts as almost empty, for a battery that sends its charge.|4%, 5%, 6%, 7%, 8%, 9%, 10%, 12%, 14%, 16%, 18%, 20%|5%
END INFO|The percentage that counts as empty, for a battery that sends its charge.|1%…10% (1% step)|1%
## GENLOCK|Running in step with other equipment.
GENLOCK|Uses the camera's own timing, or the signal at the GENLOCK IN connector.|INT, GL IN|INT
H PHASE COARSE|Large horizontal timing steps.|−100…100|0
H PHASE FINE|Small horizontal timing steps.|−100…100|0
@110
## COLOR BARS|The test picture and test tone.
COLOR BARS TYPE|The type of colour bars.|SMPTE, FULL|SMPTE
TEST TONE|A 1 kHz tone with the colour bars.|oo|ON|Its level follows HEAD ROOM in the AUDIO menu.
## LED|Lamps on the camera.
REC TALLY|How the camera shows that it records: the red lamps, a green lamp in the viewfinder, or the word REC on the screens.|RED, GREEN, CHAR|RED|With GREEN and CHAR, the front tally lamp of the viewfinder and the two tally lamps at the back stay dark.
ACCESS LED|The lamps at the card slots.|oo|ON
LAN LED|The lamp at the LAN connector.|oo|ON
STREAMING LED|The STREAMING lamp.|oo|ON
## CLOCK|Date and time.
CLOCK SETTING|Sets year (2019 to 2037), month, day, hour and minute.
TIME ZONE|The difference with world time. The clock moves along when you change it.||+0:00|From −12:00 to +12:30 in steps of 30 minutes, then +12:45 and +13:00.
@111
DATE FORMAT|The order of year, month and day.|Y-M-D, M-D-Y, D-M-Y|D-M-Y|In AREA 1 the factory setting is Y-M-D, in AREA 2 M-D-Y.
## .
GPS|Stores the place of the recording with each clip.|oo|ON
## USB DEVICE|The camera on a computer.
CARD READER MODE|Lets a computer read the memory cards through the USB DEVICE connector.|yn||On a battery, the LCD monitor goes dark after five to ten seconds. Touch it to light it up. Pressing the jog dial button or SET ends the mode.
SERVICE MODE|A mode for service. The computer also gets a file with the software licences.|yn|
## INFORMATION|About this camera.
- VERSION|Names and numbers of this camera.
MODEL|Shows the name of the camera.
SERIAL NO.|Shows the serial number.
NETWORK ID(MAC ADDRESS)|Shows the hardware address of the LAN connector.
VERSION|Shows the version of the camera software.
- OPERATION TIME|Hours of use.
TOTAL OPERATION|Shows the total hours of use.
- .
UPDATE|Installs new camera software from a memory card in slot 2.|yn|
## .
LANGUAGE|The language of the menu.|English, Français, Deutsch, Español, Italiano|English|These are the choices in AREA 3. AREA 1 has Japanese and English, AREA 2 and 4 have English, French and Spanish.
@112
MENU INITIALIZE|Puts most of the menu back to the factory settings and restarts the camera.
# OPTION|A separate menu. Hold SHIFT and press MENU to open it.
## .
AREA SETTINGS|The region where you use the camera. 1 is Japan, Taiwan and South Korea, 2 North, Central and South America, 3 Europe, 4 the rest of Asia, Oceania and India.|AREA 1, AREA 2, AREA 3, AREA 4||The camera asks for it at the first start.
BLACK SHADING ADJ.|An adjustment that some software versions need. If the line is missing, you do not need it.
`;
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p}|{h,what}]}]}] ; {h} opens a deeper level, {h:''} closes it ---- */
const M=[];let p=62,m,s;
for(const raw of window.CX4_TXT.join('\n').split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(l.startsWith('- ')){const [n,w]=l.slice(2).split('|');s.items.push({h:n=='.'?'':n,what:w||'',p});continue}
 let [n,what,o='',d,warn]=l.split('|');o=o=='oo'?'ON, OFF':o=='yn'?'YES, NO':o;
 s.items.push({n,what,opts:o,def:d||'',warn:(warn||'').trim(),p})}
/* ¦ stands for the upright line in the name NDI|HX */
const U=x=>x.replace(/¦/g,'|');for(const m of M)for(const g of m.scr){g.n=U(g.n);for(const i of g.items)if(i.n)Object.assign(i,{opts:U(i.opts),warn:U(i.warn)})}
window.CX4_MENUS=M;
})();
