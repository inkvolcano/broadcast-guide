/* Panasonic AK-UCX100 camera menu, part 1 (manual p. 49-71). Names, options and factory settings follow the operating instructions DPQP1605VA; explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = screen inside it, - = heading, @ = manual page.
   "oo" = OFF, ON.  "no" = ON, OFF.  "save" = the SET EXECUTE line. */
window.UCX_TXT=[`
# BASIC CONFIG|The basic set-up of the camera system.
@49
FREQUENCY|The system frequency. The camera restarts after a change.|59.94Hz, 50Hz|59.94Hz|You cannot choose it straight after switching on, because the camera is still starting.
FORMAT|Picture size and frame rate of the system.|2160/120fps, 2160/59.94p, 2160/29.97p, 2160/23.98p, 1080/240fps, 1080/180fps, 1080/120fps, 1080/59.94p, 1080/29.97p, 1080/23.98p, 2160/100fps, 2160/50p, 2160/25p, 1080/200fps, 1080/150fps, 1080/100fps, 1080/50p, 1080/25p|2160/59.94p|High-speed formats need OPT MODE at CCU CONNECT.
FPS SW|Lets the sensor run at its own frame rate, set with FPS.|oo|OFF|Only with FORMAT at 2160/59.94p or 1080/59.94p.
FPS|The sensor’s frame rate while FPS SW is on.|60, 30, 24|60
OPT MODE|What the fibre connection is used for: a camera control unit, or ST2110 over IP.|CCU CONNECT, ST2110, ST2110 JPEG XS|CCU CONNECT
SFP FEC|Error correction on the fibre modules.|25G-FEC, 25G|25G-FEC
LAN(RJ45) MODE|What the LAN connector is used for.|TRUNK, IP CONTROL|IP CONTROL|TRUNK is not available while OPT MODE is ST2110 or ST2110 JPEG XS.
V-LOG|Records a flat picture with a wide range of tones, to be graded afterwards. OFF keeps the usual studio adjustments.|oo|OFF|Not available while HDR is on.
V-LOG PAINT SW|Lets you use the PAINT menu while V-LOG is on.|oo|OFF|Even when on, the gamma, DRS and preset matrix settings stay locked.
HDR|High dynamic range on or off.|oo|OFF|Not available while V-LOG is on.
GAMUT|The range of colours while HDR is on.|NORMAL, WIDE_G2|NORMAL
SHOOTING MODE|Normal shooting, or a mode for low light.|NORMAL, LOW LIGHT|NORMAL
@50
SCAN MODE|How the sensor is read out. LOW SKEW reads faster, so moving things lean less.|NORMAL, LOW SKEW|NORMAL|LOW SKEW gives more noise. Not available in the 100 fps and faster formats.
COLOR BAR TYPE|The colour bars that the camera sends.|TYPE1:SMPTE, TYPE2:FULL, TYPE3:ARIB(FHD), TYPE4:ARIB(UHD), TYPE5:ARIB(2020/HLG)|TYPE1:SMPTE
## TALLY|The tally lamps.
CALL TALLY|Which tally lamps light when someone calls you.|OFF, R, T, R&T|OFF
TALLY GUARD|Blocks or allows automatic white and black balance while the tally is lit. The manual only says that it switches this on or off.|oo|OFF
- TSL5.0
INDEX NO.|The index number for tally control over TSL protocol 5.0.|1…65534|1
PORT|The port number for this tally control.|1…65535|62000
## SYNC SIGNAL|Locks the camera to a reference signal.
REF SIGNAL|Where the reference signal comes from.|BBS/TRI-LEVEL SYNC, PTP|BBS/TRI-LEVEL SYNC|Fixed to BBS/TRI-LEVEL SYNC with a CCU, or while MOIP MODE is off.
IN/OUT SEL|Makes G/L IN/REF OUT an input for genlock or an output for reference.|GENLOCK IN, REF OUT|GENLOCK IN
- GEN-LOCK IN
H PHASE-COARSE|Rough horizontal timing against the genlock signal.|−100…+100|0
H PHASE-FINE|Fine horizontal timing against the genlock signal.|−100…+100|0
- REF OUT
V PHASE-COARSE|Rough vertical timing of the reference output.|0…24|0
V PHASE-FINE|Fine vertical timing of the reference output.|0…24|0
H PHASE-COARSE|Rough horizontal timing of the reference output.|0…143|0
H PHASE-FINE|Fine horizontal timing of the reference output.|0…5|0
- PTP
CLOCK TYPE|The PTP clock type.|BC, E2E TC, P2P TC|BC
DOMAIN|The PTP domain number.|0…127|127
GMID|Shows the ID of the grandmaster clock that the PTP server reports.|||Display only.
@51
## .
CAMERA NUMBER|The number of this camera.|1…99|1|With a CCU, the number stored in the CCU is used.
## BAR ID|Text over the colour bars.
BAR ID|Shows the camera ID on the colour bars.|oo|OFF
BRIGHTNESS|How bright the text is.|0%…100%|100%
ID1 POSITION V|Vertical start position of ID1.|0…5|0
ID1 POSITION H|Horizontal start position of ID1.|0…15|0
ID1|The first text, up to 16 characters.|||Two # signs are replaced by the camera number.
ID2 POSITION V|Vertical start position of ID2.|0…5|1
ID2 POSITION H|Horizontal start position of ID2.|0…15|0
ID2|The second text, up to 16 characters.|||Two # signs are replaced by the camera number.
OFFSET V|Moves the text area down, in pixels.|0…89|0
OFFSET H|Moves the text area sideways, in pixels.|0…79|0
# NETWORK|Network settings for every connector.
## LAN|Address of the LAN connector.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address.||192.168.0.30
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.0.1
MAC ADDRESS|Shows the MAC address.
save
## SFP28 PRIMARY|Address of the SFP 1 connector.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address.||192.168.1.30
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.1.1
MAC ADDRESS|Shows the MAC address.
save
@52
## SFP28 SECONDARY|Address of the SFP 2 connector.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address.||192.168.2.30
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.2.1
MAC ADDRESS|Shows the MAC address.
save
## USB|Network address of the USB 3.0 HOST connector.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address.||192.168.3.30
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.3.1
save
## COMMON SETTING|Settings shared by all network connections.
DNS|How the address of the DNS server is found.|MANUAL, AUTO|MANUAL
PRIMARY|Shows the first DNS address.|||Change it on the web screen.
SECONDARY|Shows the second DNS address.|||Change it on the web screen.
DOMAIN|Shows the domain that the DHCP server gave.
HTTP PORT|The port for HTTP.|1…65535|80|Some numbers are used by the camera and cannot be chosen. The manual lists them.
HTTPS PORT|The port for HTTPS.|1…65535|443|Some numbers are used by the camera and cannot be chosen. The manual lists them.
WEB CONNECTION|How a browser connects to the camera.|HTTP, HTTPS|HTTP
ROP PORT|The port for a remote operation panel: 49152, or 49200 to 49299.||49152
ROP AUTH MODE|The method for checking users.|SHA2&MD5, SHA2|SHA2&MD5
save
- NTP
SYNCHRONIZATION WITH NTP|Sets the clock from a time server.|no|OFF
NTP SERVER ADDRESS SETTING|How the address of the time server is found.|AUTO, MANUAL|MANUAL
NTP SERVER ADDRESS|The address of the time server when you set it by hand, up to 128 characters.
@53
NTP PORT|The port of the time server.|1…65535|123|Some numbers are used by the camera and cannot be chosen. The manual lists them.
TIME ADJUSTMENT INTERVAL|How often the clock is checked.|1h…24h|1h
save
- NMOS
NMOS|Lets an NMOS system find and control the camera.|no|OFF|Fixed to OFF with a CCU or while MOIP MODE is off.
STATUS|Shows the state of the NMOS connection.
PORT(IS-04)|The port for the IS-04 Node API.|1024…65535|50040
PORT(IS-05)|The port for the IS-05 Connection API.|1024…65535|50050
RDS IP ADDR|Shows the registry address that was found.
RDS PORT|Shows the registry port that was found.
LABEL SETTING|Makes the label automatically, or lets you type it.|AUTO, MANUAL|AUTO
LABEL PREFIX|The start of the names on the NMOS system, up to 16 characters.||UCX100_****|The stars are the last four digits of the MAC address.
save
DISCOVERY|How the registry is found.|Auto, mDNS, uniDNS, Manual|Auto
RDS IP ADDR MANUAL|The registry address when you enter it by hand.||192.168.0.130
RDS PORT MANUAL|The registry port when you enter it by hand.|1024…65535|8010
save
# OUTPUT|What the SDI connectors send.
## SDI OUT1|The SDI OUT 1 connector.
OUTPUT SELECT|Sends the camera picture or the HD prompter picture.|CAM, HD PROMPT|CAM
FORMAT SELECT|The signal format.|2160p, 1080p, 1080i|2160p|2160p only works with CAM. With a CCU, HD PROMPT is fixed to 1080i.
HDR OUTPUT SELECT|The signal while HDR is on.|SDR(709), HDR(709), HDR(2020)|HDR(2020)|Only for CAM. HDR(2020) needs GAMUT at WIDE_G2.
@54
V-LOG OUTPUT SELECT|The signal while V-LOG is on.|V-LOG, V-709, BC709|V-LOG|Only for CAM.
OUTPUT ITEM|Which text appears in the picture: only the menu, or everything that the viewfinder shows.|MENU ONLY, STATUS|MENU ONLY
CHAR|Puts text in the picture of this output.|oo|OFF
## SDI OUT2|The SDI OUT 2 connector.
OUTPUT SELECT|Sends the camera picture, the viewfinder picture or a return picture.|CAM, VF, RET, RET1, RET2, RET3, RET4|VF
FORMAT SELECT|The signal format.|2160p, 1080p, 1080i|1080i|2160p needs CAM and a CCU. VF is fixed to 1080i.
HDR OUTPUT SELECT|The signal while HDR is on.|SDR(709), HDR(709), HDR(2020)|HDR(709)|Only for CAM or VF. HDR(2020) needs GAMUT at WIDE_G2.
V-LOG OUTPUT SELECT|The signal while V-LOG is on.|V-LOG, V-709, BC709|V-709|Only for CAM or VF.
OUTPUT ITEM|Which text appears in the picture: only the menu, or everything that the viewfinder shows.|MENU ONLY, STATUS|MENU ONLY
CHAR|Puts text in the picture of this output.|oo|ON
## .
BACK LIGHT|How bright the lamp of the back panel is.|1…70|20
# RETURN|Return pictures from the control room.
## .
RETURN MODE|How the RET button works.|NORM, TOGGLE, BOX|NORM|The manual does not explain the three choices.
## RETURN SELECT|The picture for return C.
RETURN C|The return picture that is used as return C.|RETURN1, RETURN2, RETURN3, RETURN4|RETURN1
## .
RETURN1 ID|Name of return picture 1, up to 5 characters.||RET.1
RETURN2 ID|Name of return picture 2, up to 5 characters.||RET.2
RETURN3 ID|Name of return picture 3, up to 5 characters.||RET.3
RETURN4 ID|Name of return picture 4, up to 5 characters.||RET.4
@55
# AUDIO|Microphone and line inputs.
## INPUT1 SETTING|The MIC 1 connector.
MIC GAIN|Gain for a microphone on MIC 1.|60dB, 40dB, 20dB|60dB
LINE LEVEL|Input level for a line signal on MIC 1.|0dB, +4dB|0dB
MIC AMP|Adjusts the input level of MIC 1.|−20dB…+20dB|0dB
## INPUT2 SETTING|The MIC 2 connector.
MIC GAIN|Gain for a microphone on MIC 2.|60dB, 40dB, 20dB|60dB
LINE LEVEL|Input level for a line signal on MIC 2.|0dB, +4dB|0dB
MIC AMP|Adjusts the input level of MIC 2.|−20dB…+20dB|0dB
MIC INPUT SELECT|The input signal for MIC 2.|FRONT MIC, OFF|OFF|Only with the PGM option.
## .
FRONT MIC POWER|48 V power for a microphone on the front MIC connector.|no|OFF|Only with the PGM option.
## ST2110 AUDIO FORMAT|Audio formats for ST2110. Not available with a CCU or while MOIP MODE is off.
MIC1 TX|Output format for microphone 1.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
MIC2 TX|Output format for microphone 2.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
MIX TX|Output format for the mix.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
TRUNK TX|Output format for the trunk.||1ms/8ch|Fixed.
PGM1 RX|Input format for programme 1.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
PGM2 RX|Input format for programme 2.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
PROMPTER RX|Input format for the prompter.||1ms/8ch|Fixed.
INCOM1 TX (ENG)|Output format for intercom 1.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
INCOM2 TX (PROD)|Output format for intercom 2.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
INCOM1 RX (ENG)|Input format for intercom 1.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
INCOM2 RX (PROD)|Input format for intercom 2.|1ms/8ch, 0.125ms/8ch, 0.125ms/64ch|1ms/8ch
`,...(()=>{
/* the screens for intercom 1 and 2 are alike, so they are made once */
const ic=(n,o,pA,pB,pC)=>`
@${pA}
## INTERCOM${n}|Headset ${n}.${n==2?' Not shown when Clear-Com is connected.':''}
- INCOM${n} TALK SETTING
MIC TYPE|Type of headset microphone: dynamic, condenser or carbon.|DYN, ECM, CBN|DYN
MIC POWER|Power for the headset microphone.|oo|OFF
MIC GAIN|Volume of the headset microphone.|−12dB…${n==2?'+':''}12dB|0dB
SIDE TONE|How loud you hear your own voice.|=side|−6dB
INCOM${n} TO CCU|Sends your voice to the CCU.|oo|ON
- INCOM${n} RECEIVE SETTING
OUTPUT GAIN|Normal or boosted sound in the headset.|NORMAL, BOOST|NORMAL
OUTPUT CH|Which channel goes to which side of the output.|CH1/CH2, CH2/CH1|CH1/CH2
- INCOM${n} RECEIVE CH1 SETTING
ENG MIX|Adds engineering to channel 1: always, or as the PROD/BOTH/ENG switch says.|SWITCH, ON|SWITCH
PROD MIX|Adds production to channel 1: always, or as the PROD/BOTH/ENG switch says.|SWITCH, ON|SWITCH
PGM1 MIX|Adds programme 1 to channel 1.|oo|ON
PGM2 MIX|Adds programme 2 to channel 1.|oo|ON
CRANE INCOM MIX|Adds the crane intercom to channel 1.|oo|OFF
INCOM${o} MIX|Adds intercom ${o} to channel 1.|oo|OFF${n==1?'|With the Clear-Com option this line is CLEAR COM MIX.':''}
@${pB}
- INCOM${n} RECEIVE CH2 SETTING
ENG MIX|Adds engineering to channel 2.|oo|OFF
PROD MIX|Adds production to channel 2.|oo|OFF
PGM1 MIX|Adds programme 1 to channel 2.|oo|ON
PGM2 MIX|Adds programme 2 to channel 2.|oo|ON
CRANE INCOM MIX|Adds the crane intercom to channel 2.|oo|OFF
INCOM${o} MIX|Adds intercom ${o} to channel 2.|oo|OFF${n==1?'|With the Clear-Com option this line is CLEAR COM MIX.':''}
TALK SW SEL|Who hears you while the PROD/BOTH/ENG switch of intercom ${n} is at BOTH.|PROD, BOTH, ENG|BOTH`;
return ['# INTERCOM|Headsets, crane intercom, Clear-Com and earphones.'+ic(1,2,56,56)+ic(2,1,57,58)]})(),`
## CRANE INTERCOM|Intercom of a crane, connected to EXT I/O.
- CRANE INCOM SETTING
INPUT LEVEL|Input volume of the crane intercom.|−36dB…+12dB|0dB
OUTPUT LEVEL|Output volume of the crane intercom.|−36dB…+12dB|0dB
SIDE TONE|Side tone volume of the crane intercom.|=side|−6dB
ENG/PROD|The line that the crane intercom is on.|ENG, PROD, BOTH|ENG
CRANE TO CCU|Sends the crane intercom to the CCU.|oo|OFF
- CRANE INCOM OUTPUT SETTING
PGM1 MIX|Adds programme 1 to the crane intercom.|oo|ON
PGM2 MIX|Adds programme 2 to the crane intercom.|oo|ON
INCOM1 MIX|Adds intercom 1 to the crane intercom.|oo|OFF
INCOM2 MIX|Adds intercom 2 to the crane intercom.|oo|OFF|With the Clear-Com option this line is CLEAR COM MIX.
## CLEAR COM|The Clear-Com option. Not shown when intercom 2 is connected.
- CLEAR COM SETTING
INPUT LEVEL|Input volume of Clear-Com.|−36dB…+12dB|0dB
CANCEL LEVEL|Level of the signal that cancels your own voice between input and output.|−20.0dB…+20.0dB(0.5 step)|0.0dB
SIDE TONE|Side tone volume of Clear-Com.|=side|−6dB
CLEAR COM TO CCU|Sends Clear-Com to the CCU.|oo|ON
- CLEAR COM OUTPUT SETTING
@59
PGM1 MIX|Adds programme 1 to Clear-Com.|oo|ON
PGM2 MIX|Adds programme 2 to Clear-Com.|oo|ON
INCOM1 MIX|Adds intercom 1 to Clear-Com.|oo|OFF
CRANE INCOM MIX|Adds the crane intercom to Clear-Com.|oo|OFF
## EARPHONES SETTING|Sound on the EARPHONE connector.
LCH OUTPUT|What you hear in the left earphone.|INCOM1(CH1), INCOM2(CH1), INCOM1/2 MIX(CH1), PGM1, PGM2, PGM1/PGM2 MIX, MIC1, OFF|INCOM1(CH1)|With the Clear-Com option, CLEAR COM takes the place of INCOM2.
RCH OUTPUT|What you hear in the right earphone.|INCOM1(CH2), INCOM2(CH2), INCOM1/2 MIX(CH2), PGM1, PGM2, PGM1/PGM2 MIX, MIC2, OFF|INCOM1(CH2)|With the Clear-Com option, CLEAR COM takes the place of INCOM2.
LCH MONITOR LEVEL|Volume of the left earphone.|−40dB…+12dB|0dB
RCH MONITOR LEVEL|Volume of the right earphone.|−40dB…+12dB|0dB
## PGM OUTPUT|The PGM OUT connector. Only with the PGM option.
PGM OUTPUT SELECT|What PGM OUT sends.|PGM1, PGM2, PGM1/PGM2, ENG, PROD, ENG/PROD, CRANE|PGM1
PGM OUTPUT LEVEL|Output level of PGM OUT.|−36dB…+12dB|0dB
## LEVEL/PGM1/PGM2 VR SETTING|What the PGM dials on the back control.
INTERCOM1 PGM1 VR|What the PGM1 dial of intercom 1 controls.|ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM2|PGM1|With the Clear-Com option, CLEAR COM takes the place of INCOM2.
INTERCOM1 PGM2 VR|What the PGM2 dial of intercom 1 controls.|ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM2|PGM2|With the Clear-Com option, CLEAR COM takes the place of INCOM2.
INTERCOM2 PGM1 VR|What the PGM1 dial of intercom 2 controls.|ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM1|PGM1
INTERCOM2 PGM2 VR|What the PGM2 dial of intercom 2 controls.|ENG, PROD, ENG/PROD, PGM1, PGM2, PGM1/PGM2, CRANE, INCOM1|PGM2
VR MIN MODE|What a dial does at its lowest position: silence, or the lowest level.|MUTE, MIN GAIN|MUTE
B/U INTERCOM LEVEL|What the intercom level dial of the Build-up Unit controls.|OFF, INCOM1, INCOM2, INCOM1/INCOM2|OFF|With the Clear-Com option, CLEAR COM takes the place of INCOM2.
## OPT INTERCOM INPUT SETTING|Levels of the sound that the CCU sends to the camera.
OPT ENG INPUT LEVEL|Level of engineering from the CCU.|−36dB…+12dB|0dB
OPT PROD INPUT LEVEL|Level of production from the CCU.|−36dB…+12dB|0dB
OPT PGM1 INPUT LEVEL|Level of programme 1 from the CCU.|−36dB…+12dB|0dB
OPT PGM2 INPUT LEVEL|Level of programme 2 from the CCU.|−36dB…+12dB|0dB
@60
# IP SIGNAL|Pictures and sound over the network.
## .
START/STOP|Starts or stops streaming.|START, STOP|STOP
## STREAMING COMMON|The kind of stream.
STREAMING MODE|The kind of stream that the camera sends.|H.264, H.264(UHD), H.265, H.265(UHD), JPEG(UHD), RTMP, RTMP(UHD), SRT(H.264), SRT(H.264 UHD), SRT(H.265), SRT(H.265 UHD), NDI High Bandwidth, MPEG2-TX over UDP|H.264|UHD modes need a UHD FORMAT. Not available in high-speed formats or with SCAN MODE at LOW SKEW. The screens below change with this choice.
save
TIMECODE OVERLAY|Puts the timecode on the stream.|ENABLE, DISABLE|DISABLE
HDR/V-LOG MODE|The picture signal of the stream. The factory setting is SDR/709 with HDR on and V709 with V-LOG on.|V-LOG, V709, BC709, SDR/709, HDR/709, HDR/2020|
OUTPUT ITEM|Which text appears in the picture: only the menu, or everything that the viewfinder shows.|MENU ONLY, STATUS|MENU ONLY
CHAR|Puts text in the picture of the stream.|oo|ON`,
...(()=>{
const jp=(n,p,s,d)=>`
@${p}
## JPEG(${n})|JPEG pictures, stream ${n}.${n>1?' Not available with JPEG(UHD) or NDI.':''}
JPEG TRANSMISSION|Sends this JPEG stream.|no|ON
IMAGE CAPTURE SIZE|The picture size.|${s}|${d}${n==1?'|3840 x 2160 needs STREAMING MODE at JPEG(UHD).':''}
REFRESH INTERVAL|How many pictures per second. These are the choices at 59.94 Hz. At 50 Hz they are 1, 5, 12.5 and 25 fps, and at 23.98 Hz 1, 4, 12 and 24 fps.|1fps, 5fps, 15fps, 30fps|30fps${n==1?'|With JPEG(UHD) only the two slowest can be chosen.':''}
IMAGE QUALITY|The picture quality.|FINE, NORMAL|FINE
save`;
const net=(n,m)=>`
TRANSMISSION TYPE|Sends to one receiver, with automatic or manual ports, or to many at once.|UNICAST (AUTO), UNICAST (MANUAL), MULTICAST|UNICAST (AUTO)
UNICAST PORT(IMAGE)|The port for the picture when sending to one receiver.|1024…50000|320${n}4
UNICAST PORT(AUDIO)|The port for the sound when sending to one receiver.|1024…50000|330${n}4
MULTICAST ADDRESS|The address for sending to many receivers, from 224.0.0.0 to 239.255.255.255.||239.192.0.2${n}
MULTICAST PORT|The port for sending to many receivers.|1024…50000|37004${m?'\n@'+m:''}
MULTICAST TTL/HOP LIMIT|How many network hops the stream may take.|1…254|16
save`;
const S1='3840 x 2160, 1920 x 1080, 1280 x 720',S2='1920 x 1080, 1280 x 720, 640 x 360',B2='24576(24Mbps), 20480(20Mbps), 14336(14Mbps), 10240(10Mbps), 8192(8Mbps), 4096(4Mbps), 2048(2Mbps)',B8='76800(75Mbps), 51200(50Mbps), 25600(25Mbps), 24576(24Mbps), 20480(20Mbps), 14336(14Mbps), 12800(12.5Mbps), 10240(10Mbps), 8192(8Mbps), 4096(4Mbps), 2048(2Mbps)',B3='14336(14Mbps), 10240(10Mbps), 8192(8Mbps), 4096(4Mbps), 2048(2Mbps)';
const h=(c,n,p,o,m)=>`
@${p}
## ${c}(${n})|${c} video, stream ${n}.
${c} TRANSMISSION|Sends this stream.|no|ON${n==1?`
BIT DEPTH|Bits per colour.|10bit, 8bit|10bit`:''}${c=='H.264'?`
PROFILE TYPE|The H.264 profile.|HIGH, MAIN, BASELINE|HIGH${n==1?'|Only HIGH with 10bit or 3840 x 2160.':''}`:''}
IMAGE CAPTURE SIZE|The picture size.|${o.s}|${o.d}${n==1?`|3840 x 2160 needs STREAMING MODE at ${c}(UHD).`:''}${o.p2?'\n@'+o.p2:''}
CBR/VBR|A constant or a variable bit rate.|CBR, VBR|VBR
FRAME RATE|Frames per second. These are the choices at 59.94 Hz. At 50 Hz they are 25 and 50 fps, and at 23.98 Hz 24 fps.|30fps, 60fps|30fps
MAX BIT RATE|The highest bit rate for each receiver.|${o.b}|${o.bd}${o.bn?'|'+o.bn:''}
save${o.p3?'\n@'+o.p3:''}${net(n-1,m)}`;
return [jp(1,60,'3840 x 2160, 1920 x 1080, 1280 x 720, 640 x 360, 320 x 180','1280 x 720')+jp(2,60,'640 x 360, 320 x 180','640 x 360')+jp(3,61,'640 x 360, 320 x 180','320 x 180')
+h('H.264',1,61,{s:S1,d:'1920 x 1080',b:B8,bd:'14336(14Mbps)',bn:'These are the choices with 8bit. With 10bit they run from 6144 (6 Mbps) to 112640 (110 Mbps).'},62)+h('H.264',2,62,{s:S2,d:'1280 x 720',b:B2,bd:'8192(8Mbps)'})+h('H.264',3,62,{s:'1280 x 720, 640 x 360',d:'640 x 360',b:B3,bd:'4096(4Mbps)',p3:63})
+h('H.265',1,63,{s:S1,d:'1920 x 1080',b:B8,bd:'14336(14Mbps)'})+h('H.265',2,63,{s:S2,d:'1280 x 720',b:B2,bd:'8192(8Mbps)',p2:64})]})(),`
@64
## RTMP|Streaming to an RTMP server.
RTMP TRANSMISSION|Sends the RTMP stream.|no|ON
BIT DEPTH|As in H.264(1).
PROFILE TYPE|As in H.264(1).
IMAGE CAPTURE SIZE|As in H.264(1).
CBR/VBR|As in H.264(1).
FRAME RATE|As in H.264(1).
MAX BIT RATE|As in H.264(1).
URL TYPE|How you enter the server: the manual ties the separate stream key to TYPE2.|TYPE1, TYPE2|TYPE1
SERVER URL|The address of the RTMP server.
STREAMING KEY|The stream key from the server.|||Only with URL TYPE at TYPE2.
save
## SRT|Streaming with SRT.
SRT TRANSMISSION|Sends the SRT stream.|no|ON
BIT DEPTH|As in H.264(1) or H.265(1).
PROFILE TYPE|As in H.264(1).
IMAGE CAPTURE SIZE|As in H.264(1) or H.265(1).
CBR/VBR|As in H.264(1) or H.265(1).
@65
FRAME RATE|As in H.264(1) or H.265(1).
MAX BIT RATE|As in H.264(1) or H.265(1).
save
MODE|The camera calls the receiver, or waits for the receiver to call.|CLIENT(CALLER), LISTENER|LISTENER
DESTINATION URL|The address of the receiver when the camera calls.||192.168.0.3
DESTINATION PORT|The port of the receiver when the camera calls.|1…65535|7002
STREAM ID|The stream name that the camera gives when it calls.||#!::m=publish,r=PanasonicStream
CLIENT(CALLER)|The port on which the camera waits as LISTENER.||2020
TTL/HOP LIMIT|How many network hops the stream may take.|1…254|16
LATENCY|The delay between sending and playing, in milliseconds.|0…65535|120
ENCRYPTION|Encrypts the stream.|OFF, AES-128, AES-256|OFF
PASSPHRASE|The phrase that opens the encrypted stream.
save
## NDI HIGH BANDWIDTH|Streaming with NDI.
FORMAT SELECT|The format of the NDI stream. The manual does not list the choices.
SOURCE NAME|The name that NDI devices see, up to 32 characters.||NDI_Device-[Serial No]
PROTOCOL|The method for sending to one receiver.|TCP, UDP, RUDP|RUDP
MULTICAST TRANSMIT|Sends to many receivers at once.|no|OFF
ADDRESS|The address for sending to many receivers.||239.192.0.30
SUBNET|The subnet mask.||255.255.255.255
TTL/HOP LIMIT|How many network hops the stream may take.|1…254|16
save
GROUP|Uses NDI groups.|ENABLE, DISABLE|DISABLE
NAME|The name of the NDI group, up to 63 characters.
USE DISCOVERY SERVER|Uses an NDI discovery server.|ENABLE, DISABLE|DISABLE
SERVER ADDRESS|The address of the discovery server.
save
## MPEG2-TS OVER UDP|Streaming as MPEG2-TS over UDP.
TS TRANSMISSION|Sends the MPEG2-TS stream.|no|ON
@66
BIT DEPTH|As in H.264(1).
PROFILE TYPE|As in H.264(1).
IMAGE CAPTURE SIZE|As in H.264(1).
CBR/VBR|As in H.264(1).
FRAME RATE|As in H.264(1).
MAX BIT RATE|As in H.264(1).
save
TRANSMISSION TYPE|Sends to one receiver or to many at once.|UNICAST, MULTICAST|UNICAST
UNICAST ADDRESS|The address of the receiver.||192.168.0.3
UNICAST PORT|The port of the receiver.|1024…50000|7002
MULTICAST ADDRESS|The address for sending to many receivers.||239.192.0.20
MULTICAST PORT|The port for sending to many receivers.|1024…50000|32004
MULTICAST TTL/HOP LIMIT|How many network hops the stream may take.|1…254|16
PUSH UDP|Starts this stream by itself when the camera starts.|ENABLE, DISABLE|ENABLE
save
## ST2110 COMMON|Video and audio over ST2110. Not available with a CCU.
MOIP MODE|Switches ST2110 input and output on or off.|oo|OFF
ST2110 PORT|The port that the camera sends from.||49330|10670 cannot be used.
- MAIN VIDEO TX
FORMAT|Format of the main picture, uncompressed. The manual does not list the choices.
- MAIN JPEG XS VIDEO TX
FORMAT|Format of the main picture, compressed with JPEG XS. The manual does not list the choices.
COMPRESSION RATIO|How strongly the picture is compressed. These are the choices at 2160p. At 1080p they are 4:1, 6:1, 10:1 and 15:1.|5:1, 8:1, 12:1, 20:1|5:1
PAYLOAD TYPE|The payload type for JPEG XS.|96…127|101
- SUB VIDEO TX
FORMAT|Format of the second picture. It shows the same as CAM on SDI OUT 2.|||Limited to 1080i while TRUNK MODE is UP TO UHD at 2160/59.94p or 2160/50p.
- TRUNK VIDEO TX
@67
TRUNK MODE|Whether the trunk carries UHD or only HD.|UP TO UHD, HD|HD|UP TO UHD needs OPT MODE at ST2110 or ST2110 JPEG XS.
FORMAT|Format of the trunk picture. The manual does not list the choices.
- RET VIDEO RX
FORMAT|Format of the return picture. The manual does not list the choices.
- PROMPTER VIDEO RX
FORMAT|Format of the prompter picture. The manual does not list the choices.
`,...(()=>{
const A='The IP address to send to.',P='The port to send to.|1024…65535',R='The multicast address of the stream to receive.',Q='The port of the stream to receive.|1024…65535',S='The IP address of the device that sends the stream.';
const tx=[['MAIN VIDEO TX','0.1',101],['MAIN JPEG XS VIDEO TX','0.2',102],['SUB VIDEO TX','0.3',103],['TRUNK VIDEO TX','0.4',104],0,['MIC1 AUDIO TX','20.2',122],['MIC2 AUDIO TX','20.3',123],['MIX AUDIO TX','20.6',126,68],0,['TRUNK AUDIO TX','20.1',121],['INCOM1 AUDIO TX (ENG)','20.4',124],['INCOM2 AUDIO TX (PROD)','20.5',125],0];
const rx=[['RET1 VIDEO RX','30.1',131],['RET2 VIDEO RX','30.2',132],0,['RET3 VIDEO RX','30.3',133],['RET4 VIDEO RX','30.4',134,69],0,['PROMPTER VIDEO RX','40.1',141],['PGM1 AUDIO RX','90.2',192],0,['PGM2 AUDIO RX','90.3',193],['PROMPTER AUDIO RX','90.1',191],0,['INCOM1 AUDIO RX (ENG)','90.4',194],['INCOM2 AUDIO RX (PROD)','90.5',195,70],0];
const mk=(l,r,k)=>l.map(x=>{if(!x)return 'save';const [n,a,p,g]=x,sec=k==2;return `- ${n}${!sec&&g&&!r?'':''}
DEST ADDR|${r?R:A}||230.${k}.${a}|0.0.0.0, addresses that start with 127, and 224.0.0.0 to 224.0.1.255 cannot be used.${!sec&&g?'\n@'+g:''}
DEST PORT|${r?Q:P}|${49000+p+(sec?100:0)}|10670 cannot be used.${r?`\nSRC ADDR|${S}||0.0.0.0`:''}`}).join('\n');
return [`@67
## ST2110 PRIMARY TX|Where the camera sends its ST2110 streams, first network.
${mk(tx,0,1)}
@68
## ST2110 PRIMARY RX|The ST2110 streams that the camera receives, first network.
${mk(rx,1,1)}
@70
## ST2110 SECONDARY TX|Where the camera sends its ST2110 streams, second network.
${mk(tx,0,2)}
@71
## ST2110 SECONDARY RX|The ST2110 streams that the camera receives, second network.
${mk(rx,1,2)}`]})()];
