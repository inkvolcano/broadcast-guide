/* AW-UE50, AW-UE40, AW-UE30: the wireless remote control and the web page, as extra tabs. Pages of the operating instructions. */
window.UE50_MORE=[
{n:'Remote AW-RM50AG',p:25,what:'The buttons of the optional wireless remote control. It operates up to four cameras.',items:[
 ['ON/STANDBY','Hold for 2 seconds to switch between on and standby.',25],['MENU','Hold for 2 seconds to open or close the camera menu. A short press cancels a change.',25],['CAMERA 1 to 4','Choose the camera. The numbers match Wireless ID in the menu.',[25,27]],
 ['SET','A short press measures white, holding it for 2 seconds measures black. Works with AWB A or AWB B.',25,'awb abb'],['MODE','Switches between the camera picture and colour bars. With audio on, the bars come with a 1 kHz test tone.',25,'bars'],['GAIN OFF, LOW, HI, AUTO','Gain off, 9 dB, 18 dB or automatic.',25],
 ['1 to 12','Recall presets 1 to 12. Presets from 13 up need a controller or the web page.',25],['PRESET/LIMIT','Hold it and press a number to store a preset. Also used for the movement limits.',25],['Arrows and 〇','Pan and tilt the camera, or operate the menu when it is open.',25],
 ['FOCUS F, N','Focus far or near, when focus is on manual.',26],['FOCUS AUTO, MANU','Automatic or manual focus.',26],['OPT ON, OFF','Held for 2 seconds, it switches Auto Tracking Mode on or off.',26,'tracking'],['HOME','Hold for 2 seconds to return pan and tilt to the reference position.',26],
 ['ZOOM T, W','Zoom in or out.',26],['FAST, SLOW','Speed of pan, tilt, zoom and focus. Hold the button for an even faster or slower speed, tap it to go back to the normal fast or slow speed.',26],['IRIS AUTO, MANU','Automatic or manual iris.',26],['IRIS +, −','Open or close the iris, when it is on manual.',26]
]},
{n:'Web page',p:78,what:'The camera has its own web page for control, streaming and network settings. These are its main screens.',items:[
 ['Live','Shows the picture and has the power, pan, tilt, zoom, focus, scene and preset controls.',[79,80,81,82,83],'browser control'],
 ['Auto Tracking','The settings for following a person automatically.',84,'track follow'],
 ['Setup, System','Frequency, format, USB, outputs, and pan and tilt settings. Mostly the same settings as the camera menu.',[87,88,89,91]],['Setup, Date & Time','Clock and time settings.',92],['Setup, Live page','How the live screen is shown.',93],
 ['Setup, Video over IP','Streaming mode and the settings for JPEG, H.264, H.265, RTMP, SRT, MPEG2-TS and, on the UE50 and UE40, NDI HX.',[93,94,95,97,98,99,100,101],'stream ndi srt rtmp'],['Setup, Audio','Audio input and network audio.',[102,103]],['Setup, Image adjust','Brightness, picture and matrix.',[103,104,105,107]],['Setup, Lens','The lens settings.',108],
 ['Setup, Preset position','Presets, movement limits and preset behaviour.',[110,111]],['Setup, Cloud Server','Connection to a cloud server.',113],['Setup, User management','User accounts and which computers may connect.',[113,114],'password'],
 ['Setup, Network','IPv4, IPv6 and the settings both share.',[115,116],'ip dhcp'],['Setup, Network, Advanced','NTP, UPnP, HTTPS, RTSP, SNMP, TSL 5.0, mDNS and 802.1X.',[118,119,120,121,122]],
 ['On a phone or tablet','A version of the page made for small screens: camera control, full screen and touch operation. Swipe to change.',[136,137],'mobile'],
 ['Setup, Maintenance','System log, product information, reset, firmware update and backup.',[130,131,132,133],'firmware update log reset']
]}].map(t=>({...t,items:t.items.map(([n,what,p,k])=>({n,what,p,k}))}));
