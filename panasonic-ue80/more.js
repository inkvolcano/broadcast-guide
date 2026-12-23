/* AW-UE80: the wireless remote control and the web page, as extra tabs. Pages of the operating instructions. */
window.UE80_MORE=[
{n:'Remote AW-RM50AG',p:24,what:'The buttons of the optional wireless remote control. It operates up to four cameras.',items:[
 ['ON/STANDBY','Hold for 2 seconds to switch between on and standby.',24],['MENU','Hold for 2 seconds to open or close the camera menu. A short press cancels a change.',24],['CAMERA 1 to 4','Choose the camera. The numbers match the IR ID switches.',[24,26]],
 ['SET','A short press measures white, holding it for 2 seconds measures black. Works with AWB A or AWB B.',24,'awb abb'],['MODE','Switches between the camera picture and colour bars. With audio on, the bars come with a 1 kHz test tone.',24,'bars'],['GAIN OFF, LOW, HI, AUTO','Gain off, 9 dB, 18 dB or automatic.',24],
 ['1 to 12','Recall presets 1 to 12. Presets from 13 up need a controller or the web page.',24],['PRESET/LIMIT','Hold it and press a number to store a preset. Also used for the movement limits.',24],['Arrows and 〇','Pan and tilt the camera, or operate the menu when it is open.',24],
 ['FOCUS F, N','Focus far or near, when focus is on manual.',25],['FOCUS AUTO, MANU','Automatic or manual focus.',25],['OPT ON, OFF','Night mode on or off. Held for 2 seconds, it switches Auto Tracking Mode.',25,'infrared tracking'],['HOME','Hold for 2 seconds to return pan and tilt to the reference position.',25],
 ['ZOOM T, W','Zoom in or out.',25],['FAST, SLOW','Speed of pan, tilt, zoom and focus. Hold the button for an even faster or slower speed, tap it to go back to the normal fast or slow speed.',25],['IRIS AUTO, MANU','Automatic or manual iris.',25],['IRIS +, −','Open or close the iris, when it is on manual.',25]
]},
{n:'Web page',p:87,what:'The camera has its own web page for control, streaming and network settings. These are its main screens.',items:[
 ['Live','Shows the picture and has the power, pan, tilt, zoom, focus, scene and preset controls.',[90,91,92,93,94],'browser control'],
 ['Auto Tracking','The settings for following a person automatically.',95,'track follow'],
 ['Setup, System','Frequency, format, genlock, fan, outputs, and pan and tilt settings. Mostly the same settings as the camera menu.',[98,99,100,102]],['Setup, Date & Time','Clock and time settings.',104],['Setup, Live page','How the live screen is shown.',104],
 ['Setup, Video over IP','Streaming mode and the settings for JPEG, H.264, H.265, RTMP, SRT, MPEG2-TS and NDI.',[105,107,109,110,111,112,113,114],'stream ndi srt rtmp'],['Setup, Audio','Audio input and network audio.',[115,116]],['Setup, Image adjust','Brightness, picture and matrix.',[116,117,119,122]],['Setup, Lens','The lens settings.',123],
 ['Setup, Preset position','Presets, movement limits and preset behaviour.',[124,125,126]],['Setup, Tracking Data Output','Where tracking data is sent, for example for a virtual studio.',[129,130],'virtual studio'],['Setup, Cloud Server','Connection to a cloud server.',130],['Setup, User management','User accounts and which computers may connect.',[131,132],'password'],
 ['Setup, Network','IPv4, IPv6 and the settings both share.',[133,134],'ip dhcp'],['Setup, Network, Advanced','NTP, UPnP, HTTPS, RTSP, SNMP, TSL 5.0, mDNS and 802.1X.',[136,137,138,139,140,141]],
 ['Setup, Maintenance','System log, product information, reset, firmware update and backup.',[149,150,151,152],'firmware update log reset']
]}].map(t=>({...t,items:t.items.map(([n,what,p,k])=>({n,what,p,k}))}));
