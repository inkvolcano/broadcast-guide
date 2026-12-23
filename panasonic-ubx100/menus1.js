/* Panasonic AK-UBX100 camera menu, part 1 (manual p. 32-42). Names, options and factory settings follow the operating instructions DPQP1726XA; explanations are in our own words.
   One line per setting:  NAME | what it does | options | factory setting | note.   # = menu, ## = screen inside it, - = heading, @ = manual page.
   "oo" = OFF, ON.  "no" = ON, OFF.  "ed" = ENABLE, DISABLE.  "save" = the SET EXECUTE line. */
window.UBX_TXT=[`
# BASIC CONFIG|The basic set-up of the camera system.
@32
FREQUENCY|The system frequency.|59.94Hz, 50Hz|59.94Hz|You cannot choose it straight after switching on, because the camera is still starting.
FORMAT|Picture size and frame rate of the system.|2160/59.94p, 2160/29.97p, 2160/23.98p, 1080/59.94p, 1080/29.97p, 1080/23.98p, 2160/50p, 2160/25p, 1080/50p, 1080/25p|2160/59.94p
FPS SW|Lets the sensor run at its own frame rate, set with FPS.|oo|OFF|Only with FORMAT at 2160/59.94p or 1080/59.94p.
FPS|The sensor’s frame rate while FPS SW is on.|60, 30, 24|60
OPT MODE|What the two SFP slots are used for: ST2110 over IP, or SDI with a LAN connection.|ST2110_25G, ST2110_10G, SDI IO/LAN_1G, ST2110 JPEG XS|ST2110_25G|Other pages of the manual write the third choice as SDI IO/1GbE.
SFP FEC|Error correction on the SFP modules.|25G-FEC, 25G|25G-FEC
V-LOG|A flat picture with a wide range of tones, to be graded afterwards. OFF keeps the usual studio adjustments.|oo|OFF|Not available while HDR is on.
V-LOG PAINT SW|Lets you use the PAINT menu while V-LOG is on.|oo|OFF|Even when on, the gamma, DRS and preset matrix settings stay locked.
HDR|High dynamic range on or off.|oo|OFF|Not available while V-LOG is on.
GAMUT|The range of colours while HDR is on.|NORMAL, WIDE_G2|NORMAL
SHOOTING MODE|Normal shooting, or a mode for low light.|NORMAL, LOW LIGHT|NORMAL
@33
## COLOR BAR SETTING|Colour bars.
COLOR BAR SW|Sends colour bars. The manual gives no choices or factory setting for this line.
COLOR BAR TYPE|The kind of colour bars: 1 is SMPTE, 2 is FULL, 3 is ARIB (FHD), 4 is ARIB (UHD), 5 is ARIB (BT.2020/HLG).|TYPE1, TYPE2, TYPE3, TYPE4, TYPE5|TYPE1|On H.264, H.265 and M-JPEG streams the bars do not follow SMPTE.
## TALLY|The tally lamps.
FRONT TALLY|Uses the front tally lamp or not.|ed|ENABLE
BACK TALLY|Uses the back tally lamp or not.|ed|ENABLE
FRONT TALLY BRIGHTNESS|How bright the front tally is.|LOW, HIGH|LOW
BACK TALLY BRIGHTNESS|How bright the back tally is.|LOW, HIGH|LOW
TALLY GUARD|Blocks or allows automatic white and black balance while the tally is lit. The manual only says that it switches this on or off.|oo|OFF
- TSL5.0
INDEX NO.|The index number for tally control over TSL protocol 5.0.|1…65534|1
PORT|The port number for this tally control.|1…65535|62000
## SYNC SIGNAL|Locks the camera to a reference signal.
REF SIGNAL|Where the reference signal comes from.|BBS/TRI-LEVEL SYNC, PTP, OPT SDI IN|BBS/TRI-LEVEL SYNC|PTP needs OPT MODE at ST2110_25G or ST2110_10G. OPT SDI IN needs the SDI choice of OPT MODE.
- GEN-LOCK
IN/ OUT SEL|Makes the G/L IN connector an input for genlock or an output for reference.|GENLOCK IN, REF OUT|GENLOCK IN
H PHASE-COARSE|Rough horizontal timing.|−100…+100|0
H PHASE-FINE|Fine horizontal timing.|−100…+100|0
- PTP
CLOCK TYPE|The PTP clock type.|BC, E2E TC, P2P TC|BC
DOMAIN|The PTP domain number.|0…127|127
GMID|Shows the ID of the grandmaster clock that the PTP server reports.|||Display only.
## .
CAMERA NUMBER|The number of this camera.|1…99|1
## BAR ID|Text over the colour bars.
BAR ID|Shows the camera ID on the colour bars.|oo|OFF
BRIGHTNESS|How bright the text is.|0%…100%|100%
ID1 POSITION V|Vertical start position of ID1.|0…5|0
@34
ID1 POSITION H|Horizontal start position of ID1.|0…15|0
ID1|The first text, up to 16 characters.
ID2 POSITION V|Vertical start position of ID2.|0…5|1
ID2 POSITION H|Horizontal start position of ID2.|0…15|0
ID2|The second text, up to 16 characters.
OFFSET V|Moves the text area down, in pixels.|0…89|0
OFFSET H|Moves the text area sideways, in pixels.|0…79|0
# NETWORK|Network settings for every connector.
## LAN|Address of the LAN connector.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address.||192.168.0.40
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.0.1
MAC ADDRESS|Shows the MAC address.
save
## SFP PRIMARY|Address of the SFP 1 slot.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address.||192.168.1.40
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.1.1
MAC ADDRESS|Shows the MAC address.
save
## SFP SECONDARY|Address of the SFP 2 slot.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address.||192.168.2.40
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.2.1
MAC ADDRESS|Shows the MAC address.
save
## COMMON SETTING|Settings shared by all network connections.
DNS|How the address of the DNS server is found.|MANUAL, AUTO|MANUAL
PRIMARY|Shows the first DNS address.|||Change it on the web screen.
@35
SECONDARY|Shows the second DNS address.|||Change it on the web screen.
DOMAIN|Shows the domain that the DHCP server gave.|||Change it on the web screen.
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
NTP PORT|The port of the time server.|1…65535|123|Some numbers are used by the camera and cannot be chosen. The manual lists them.
TIME ADJUSTMENT INTERVAL|How often the clock is checked.|1h…24h|1h
save
- NMOS
NMOS|Lets an NMOS system find and control the camera.|no|OFF|Fixed to OFF while MOIP MODE is off.
STATUS|Shows the state of the NMOS connection.
PORT(IS-04)|The port for the IS-04 Node API.|1024…65535|50040
PORT(IS-05)|The port for the IS-05 Connection API.|1024…65535|50050
RDS IP ADDR|Shows the registry address that was found.
RDS PORT|Shows the registry port that was found.
LABEL SETTING|Makes the label automatically, or lets you type it.|AUTO, MANUAL|AUTO
LABEL PREFIX|The start of the names on the NMOS system, up to 16 characters.||UBX100_****|The stars are the last four digits of the MAC address.
@36
save
DISCOVERY|How the registry is found.|Auto, mDNS, uniDNS, Manual|Auto
RDS IP ADDR MANUAL|The registry address when you enter it by hand.||192.168.0.130
RDS PORT MANUAL|The registry port when you enter it by hand.|1024…65535|8010
save
# OUTPUT|What the SDI connectors send.
## 12G SDI OUT1/SFP SDI OUT|The 12G SDI OUT 1 connector. With OPT MODE at the SDI choice these settings also work for the SDI output of SFP slot 1.
OUTPUT SELECT|Shows what the output sends: the camera picture.||CAM|Only a status line.
FORMAT SELECT|The signal format.|2160p, 1080p, 1080i|2160p
HDR OUTPUT SELECT|The signal while HDR is on.|SDR(709), HDR(709), HDR(2020)|HDR(2020)|HDR(2020) needs GAMUT at WIDE_G2.
V-LOG OUTPUT SELECT|The signal while V-LOG is on.|V-LOG, V-709, BC709|V-LOG
OUTPUT ITEM|Which text appears in the picture: only the menu, or the menu and the status display.|MENU ONLY, STATUS|MENU ONLY
CHAR|Puts text in the picture of this output.|oo|OFF
## 12G SDI OUT2|The 12G SDI OUT 2 connector.
OUTPUT SELECT|Shows what the output sends: the camera picture.||CAM|Only a status line.
FORMAT SELECT|The signal format.|2160p, 1080p, 1080i|2160p
HDR OUTPUT SELECT|The signal while HDR is on.|SDR(709), HDR(709), HDR(2020)|HDR(2020)|HDR(2020) needs GAMUT at WIDE_G2.
V-LOG OUTPUT SELECT|The signal while V-LOG is on.|V-LOG, V-709, BC709|V-LOG
OUTPUT ITEM|Which text appears in the picture: only the menu, or the menu and the status display.|MENU ONLY, STATUS|MENU ONLY
CHAR|Puts text in the picture of this output.|oo|OFF
## HD SDI OUT|The HD SDI OUT connector, for a monitor.
OUTPUT SELECT|Shows what the output sends: the monitor picture.||MONI|Only a status line.
FORMAT SELECT|The signal format.|1080p, 1080i|1080i
HDR OUTPUT SELECT|Shows the signal while HDR is on.||SDR(709)|Only a status line.
V-LOG OUTPUT SELECT|The signal while V-LOG is on.|V-709, BC709|V-709
OUTPUT ITEM|Shows which text appears: the menu and the status display.||STATUS|Only a status line.
@37
CHAR|Shows that text is always in the picture of this output.||ON|Only a status line.
# RETURN|The return picture.
## RETURN|The return picture that comes in through SFP slot 1.
- OPT SDI IN
FORMAT SELECT|The format of the video that goes into SFP slot 1. The manual does not list the choices.|||Only with OPT MODE at the SDI choice.
# IP SIGNAL|Pictures over the network.
## .
START/STOP|Starts or stops streaming.|START, STOP|STOP
## STREAMING COMMON|The kind of stream.
STREAMING MODE|The kind of stream that the camera sends.|SRT(H.264), SRT(H.264 UHD), SRT(H.265), SRT(H.265 UHD), NDI High Bandwidth|SRT(H.264)|UHD modes need a UHD FORMAT. NDI is not available with OPT MODE at ST2110 JPEG XS. The manual says that both UHD modes are planned for the future.
save
TIMECODE OVERLAY|Puts the timecode on the stream.|ed|DISABLE
HDR/V-LOG MODE|The picture signal of the stream. The factory setting is SDR/709 with HDR on and V-709 with V-LOG on.|V-LOG, V-709, BC709, SDR/709, HDR/709, HDR/2020|
OUTPUT ITEM|Which text appears in the picture: only the menu, or the menu and the status display.|MENU ONLY, STATUS|MENU ONLY
CHAR|Puts text in the picture of the stream.|oo|ON`,
...[[1,'1920 x 1080, 1280 x 720, 640 x 360, 320 x 180','1280 x 720'],[2,'640 x 360, 320 x 180','640 x 360'],[3,'640 x 360, 320 x 180','320 x 180']].map(([n,s,d])=>`
@${n==3?38:37}
## JPEG(${n})|JPEG pictures, stream ${n}.${n>1?' Not available with NDI.':''}
JPEG TRANSMISSION|Sends this JPEG stream.|no|ON
IMAGE CAPTURE SIZE|The picture size.|${s}|${d}${n==2?'\n@38':''}
REFRESH INTERVAL|How many pictures per second. These are the choices at 59.94 Hz. At 50 Hz they are 1, 5, 12.5 and 25 fps, and at 23.98 Hz 1, 4, 12 and 24 fps.|1fps, 5fps, 15fps, 30fps|30fps
IMAGE QUALITY|The picture quality.|FINE, NORMAL|FINE
save`),`
@38
## SRT|Streaming with SRT.
SRT TRANSMISSION|Sends the SRT stream.|no|ON
BIT DEPTH|Bits per colour.|10bit, 8bit|10bit
PROFILE TYPE|The H.264 profile.|HIGH, MAIN, BASELINE|HIGH|Not with H.265. Only HIGH with 10bit or 3840 x 2160.
IMAGE CAPTURE SIZE|The picture size.|1920 x 1080, 1280 x 720|1920 x 1080|The UHD modes use 3840 x 2160.
CBR/VBR|A constant or a variable bit rate.|CBR, VBR|VBR
FRAME RATE|Frames per second. These are the choices at 59.94 Hz. At 50 Hz they are 25 and 50 fps, and at 23.98 Hz 24 fps.|30fps, 60fps|60fps
@39
MAX BIT RATE|The highest bit rate for each receiver. These are the choices for H.264 at 1920 x 1080 with 10bit and 60 or 50 fps. Other combinations have their own list, from 8 to 110 Mbps.|36864(36Mbps), 30720(30Mbps), 21504(21Mbps), 15360(15Mbps), 12288(12Mbps)|36864(36Mbps)
save
MODE|The camera calls the receiver, or waits for the receiver to call.|CLIENT(CALLER), LISTENER|LISTENER
@40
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
ADDRESS|The address for sending to many receivers, from 224.0.0.0 to 239.255.255.255.||239.192.0.30
SUBNET|The subnet mask.||255.255.255.255
TTL/HOP LIMIT|How many network hops the stream may take.|1…254|16
save
GROUP|Uses NDI groups.|ed|DISABLE
NAME|The name of the NDI group, up to 63 characters.
USE DISCOVERY SERVER|Uses an NDI discovery server.|ed|DISABLE
SERVER ADDRESS|The address of the discovery server.
save
## ST2110 COMMON|Video over ST2110.
MOIP MODE|Switches ST2110 input and output on or off.|oo|OFF
ST2110 PORT|The port that the camera sends from.||49330|10670 cannot be used.
- MAIN VIDEO TX
FORMAT|Format of the main picture, uncompressed. The manual does not list the choices here.
HDR/V-LOG MODE|Shows the signal of the main picture.|||Display only.
- MAIN JPEG XS VIDEO TX
@41
FORMAT|Format of the main picture, compressed with JPEG XS. The manual does not list the choices here.
COMPRESSION RATIO|How strongly the picture is compressed. These are the choices at 2160p. At 1080p they are 4:1, 6:1, 10:1 and 15:1.|5:1, 8:1, 12:1, 20:1|5:1
PAYLOAD TYPE|The payload type for JPEG XS.|96…127|101
HDR/V-LOG MODE|Shows the signal of the compressed main picture.|||Display only.
- MONI VIDEO TX
FORMAT|Shows the format of the monitor picture. It is the same as on HD SDI OUT.|||Display only.
HDR/V-LOG MODE|Shows the signal of the monitor picture.|||Display only.
- RET VIDEO RX
FORMAT|Format of the return picture. The manual does not list the choices.`,
...[[1,'PRIMARY','first'],[2,'SECONDARY','second']].map(([k,w,q])=>`
@${k==1?41:42}
## ST2110 ${w} TX|Where the camera sends its ST2110 streams, ${q} network.
${[['MAIN VIDEO TX',1],['MAIN JPEG XS VIDEO TX',2],['MONI VIDEO TX',3]].map(([n,i])=>`- ${n}
DEST ADDR|The IP address to send to.||230.${k}.0.${i}|0.0.0.0, addresses that start with 127, and 224.0.0.0 to 224.0.1.255 cannot be used.
DEST PORT|The port to send to.|1024…65535|${49000+100*k+i}|10670 cannot be used.`).join('\n')}
save
## ST2110 ${w} RX|The ST2110 stream that the camera receives, ${q} network.
- RET VIDEO RX
DEST ADDR|The multicast address of the stream to receive.||230.${k}.30.1|0.0.0.0, addresses that start with 127, and 224.0.0.0 to 224.0.1.255 cannot be used.
DEST PORT|The port of the stream to receive.|1024…65535|${49031+100*k}|10670 cannot be used.
SRC ADDR|The IP address of the device that sends the stream.||0.0.0.0`)];
