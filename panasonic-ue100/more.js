/* AW-UE100: the wireless remote control, how-to steps and the web page, as extra tabs. Pages of the operating instructions. */
window.UE100_MORE=[
{n:'How to',p:34,what:'The basic jobs, step by step, with the wireless remote control.',items:[
 ['Turn the camera on','Give it power, press the CAM button of the camera, then hold ON/STANDBY for 2 seconds. The lamp turns green. Starting takes up to 30 seconds.',35,'power start'],
 ['Turn the camera off','Press the CAM button, then hold ON/STANDBY for 2 seconds. The lamp turns orange for standby. There is no power switch, so cut the power at the adaptor or PoE++ supply.',35,'power standby'],
 ['Open and use the menu','Hold MENU for 2 seconds. Move with the arrows, press 〇 to open a line or make its value blink, change it with the arrows and confirm with 〇. A short press on MENU cancels. Hold MENU again to leave.',48,'osd'],
 ['Set white balance','Set White Balance Mode to AWB A or AWB B, fill the picture with something white that is not shiny, and press SET for less than 2 seconds.',[43,44],'awb colour wrong'],
 ['Set black balance','With AWB A or AWB B chosen, hold SET for 2 seconds. The lens closes and the picture goes black for a moment.',45,'abb'],
 ['Store a preset','Frame the shot, then hold PRESET/LIMIT and press 1 to 12. An old preset on that number is replaced. A controller or the web page can store up to 100.',42,'save position'],
 ['Recall a preset','Press the number button. Focus and iris are recalled only when they are on manual.',42,'position recall'],
 ['Focus by hand','Press M/FOCUS, then F for far or N for near. A/FOCUS goes back to automatic.',41,'manual focus'],
 ['Set the iris by hand','Press M/IRIS, then IRIS + to open or IRIS − to close. A/IRIS goes back to automatic.',41,'exposure manual'],
 ['Set the gain','Press OFF, LOW for 9 dB or HI for 18 dB. AUTO goes back to automatic.',41,'lower gain noise'],
 ['Limit how far the camera moves','Turn the camera to the limit. Tap MENU briefly, then hold PRESET and press the arrow for that side for 2 seconds. The tally lamp blinks once. The same steps release it, with two blinks.',167,'limiter stop'],
 ['Set the network address','Use the Easy IP Setup Software or EasyIP Setup Tool Plus from the Panasonic site to find the camera and enter its address. After about 20 minutes from power on, the Easy IP Setup Software cannot change it any more.',31,'ip address network'],
 ['Set the first user account','Open the camera in a browser and enter a user name and password. Controllers cannot operate the camera over the network before that.',32,'login password'],
 ['Reset a forgotten password','Use the service switches as described under Initialization 1.',[19,32],'login']
]},
{n:'Remote AW-RM50G',p:28,what:'The buttons of the optional wireless remote control. It operates up to four cameras.',items:[
 ['ON/STANDBY','Hold for 2 seconds to switch between on and standby.',28],['MENU','Hold for 2 seconds to open or close the menu. A short press cancels a change.',28],['CAM1 to CAM4','Choose the camera. The numbers match the IR ID switches.',28],
 ['SET','A short press measures white, holding it for 2 seconds measures black. Works with AWB A or AWB B.',28,'awb abb'],['MODE','Switches between the camera picture and colour bars.',28,'bars'],['GAIN OFF, LOW, HI, AUTO','Gain off, 9 dB, 18 dB or automatic.',28],
 ['1 to 12','Recall presets 1 to 12.',28],['PRESET/LIMIT','Hold it and press a number to store a preset. Also used for the movement limits.',28],['Arrows and 〇','Pan and tilt the camera, or operate the menu when it is open.',29],
 ['FOCUS F, N','Focus far or near, when focus is on manual.',29],['A/FOCUS, M/FOCUS','Automatic or manual focus.',29],['OPT ON, OFF','Night mode on or off.',29,'infrared'],['HOME','Hold for 2 seconds to point the camera straight ahead.',29],
 ['ZOOM T, W','Zoom in or out.',29],['FAST, SLOW','Speed of pan, tilt, zoom and focus. Hold the button for an even faster or slower speed, tap for the normal one.',29],['A/IRIS, M/IRIS','Automatic or manual iris.',29],['IRIS +, −','Open or close the iris, when it is on manual.',29]
]},
{n:'Web page',p:97,what:'The camera has its own web page for control, streaming and network settings. These are its main screens.',items:[
 ['Live','Shows the picture and has the pan, tilt, zoom, focus, iris, gain, white balance and preset controls.',[97,98,99,100,101],'browser control'],
 ['Setup, System','Frame rate, format, genlock, fan, outputs, and pan and tilt settings. Mostly the same settings as the camera menu.',[104,105]],['Setup, Date & Time','Clock, time server and time zone.',111],['Setup, Live page','Camera title and how the live picture is shown.',111],
 ['Setup, Video over IP','Streaming mode and the settings for H.264, H.265, JPEG, NDI, SRT, RTMP and MPEG2-TS.',112,'stream ndi srt rtmp'],['Setup, Audio','Audio input and network audio.',123],['Setup, Image adjust','Exposure, colour, detail and matrix.',124],['Setup, Lens','Focus, zoom and stabiliser.',131],['Setup, UHD Crop','Crop frames and outputs.',132],
 ['Setup, Tracking Data Output','Where free-d tracking data is sent.',139,'virtual studio'],['Setup, Cloud Server','Connection to a cloud server.',140],['Setup, User management','User accounts and which computers may connect.',[141,142],'password'],['Setup, Network','Address, DHCP and other network settings.',[143,146],'ip dhcp'],
 ['Setup, Maintenance','System log and product information, including the firmware version.',[158,159],'firmware update log']
]}].map(t=>({...t,items:t.items.map(([n,what,p,k])=>({n,what,p,k}))}));
/* jobs for the search by task */
window.UE100_TASKS=[
 {n:'Set the white balance automatically',say:'awb, white card, colours look wrong, witbalans, too orange, too blue',steps:['In the menu, open Camera, Picture and set White Balance Mode to AWB A or AWB B.','Fill the picture with something white that does not shine.','Press SET on the wireless remote for less than 2 seconds. The result is stored in A or B.'],go:'Picture 1/6|White Balance Mode',p:[43,44]},
 {n:'Set the black balance',say:'abb, zwartbalans',steps:['Set White Balance Mode to AWB A or AWB B.','Hold SET on the wireless remote for 2 seconds.','The lens closes, so the picture goes black for a moment.'],go:'Picture 1/6|White Balance Mode',p:45},
 {n:'Lower the gain',say:'less gain, less noise, too bright, gain lager',steps:['Press OFF or LOW under GAIN on the wireless remote. LOW is 9 dB and HI is 18 dB.','For finer control, set Gain in the camera menu. A lower number makes the picture darker.','Press AUTO under GAIN to let the camera set it again.'],go:'Brightness 2/2|Gain',p:[28,41,51]},
 {n:'Open or close the iris by hand',say:'manual iris, aperture, brighter, darker, diafragma',steps:['Press M/IRIS on the wireless remote.','Press IRIS + to open the iris or IRIS − to close it.','Press A/IRIS to go back to automatic.'],go:'Brightness 1/2|Iris Mode',c:['lens'],p:[29,41]},
 {n:'Focus by hand',say:'manual focus, picture is blurry, scherpstellen',steps:['Press M/FOCUS on the wireless remote.','Press F to focus further away or N to focus nearer.','Press A/FOCUS to go back to automatic.'],go:'Lens|Focus Mode',c:['lens'],p:[29,41]},
 {n:'Store and recall a camera position',say:'preset, save position, positie opslaan',steps:['Aim, zoom and adjust the picture.','Hold PRESET/LIMIT on the wireless remote and press a number from 1 to 12. This replaces what was stored there.','Press only the number to go back to that position.'],go:'Preset 1/2|Preset Scope',p:42},
 {n:'Reduce flicker from a screen in the picture',say:'lines on monitor, led wall, flikkeren',steps:['In the camera menu, open Camera, Brightness.','Set Shutter Mode to Synchro.','Adjust Step/Synchro to the frequency of the screen.'],go:'Brightness 1/2|Shutter Mode',p:[41,51]},
 {n:'Switch the camera on or to standby',say:'power on, turn off, aanzetten, uitzetten',steps:['Give the camera power. It has no power switch.','Press its CAM button on the wireless remote.','Hold ON/STANDBY for 2 seconds. The lamp turns green for on or orange for standby. Starting takes up to 30 seconds.'],c:['lamp'],p:35},
 {n:'Reset a forgotten password',say:'lost password, reset user, wachtwoord vergeten',steps:['Turn the power off.','Put both IR ID switches down. Set service switch SW1 to ON and leave SW2, SW3 and SW4 on OFF.','Turn the power on and wait until the lamp blinks green.','Put SW1 back to OFF, put the IR ID switches back to your own number and restart. All stored users and allowed addresses are gone.'],c:['service','irid'],p:[19,32]},
 {n:'Limit how far the camera can turn',say:'limiter, movement range, stop, begrenzen',steps:['Move the camera to the furthest point you allow.','Tap MENU on the wireless remote briefly.','Hold PRESET/LIMIT and the arrow for that side for 2 seconds. The tally lamp blinks once.','Do the same again to release the limit. The lamp then blinks twice.'],c:['pan','tally'],p:167}
];
