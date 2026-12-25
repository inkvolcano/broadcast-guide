/* Camera menu of the AW-HE2, from "Operating Instructions, Operations and Settings" (VQT4N23) pages 9 to 11, 15 to 25 and 31 to 44.
   s = value at the start of the practice copy: read from the pictures of the menu (p. 9) or of the web page (p. 34, 42, Basics p. 41). The manual does not call these factory settings. */
window.PTZ_MENU=(()=>{const OO=['ON','OFF'],L='−5 to +5';
return{series:[],screens:{
'Top Menu':{items:[{n:'CAMERA',to:'CAMERA',p:9,what:'Picture settings: brightness, colour, white balance and the small picture in the picture.'},{n:'SYSTEM',to:'SYSTEM',p:34,what:'Video format, digital zoom, tally and messages on the screen.'},{n:'MAINTENANCE',to:'MAINTENANCE',p:41,what:'Firmware, reset, guide lines and the hour meter.'}]},
CAMERA:{up:'Top Menu',p:9,items:[
 {n:'CONTRAST LEVEL',lv:1,s:0,opts:L,p:[31,19],what:'Sets the contrast.',warn:'Not while the brightness is set by hand.',k:'brightness exposure'},
 {n:'CHROMA LEVEL',lv:1,s:0,opts:L,p:32,what:'Sets how strong the colours are.',k:'saturation colour'},
 {n:'AWB MODE',v:['ATW','Sunny','Cloudy','Indoor 1','Indoor 2','AWB A','AWB B'],s:'ATW',p:[15,17],what:'White balance. ATW follows the light by itself. Sunny and Cloudy are for daylight, Indoor 1 for incandescent and studio lamps, Indoor 2 for coloured fluorescent and sodium lamps. AWB A and AWB B use a value that you measured.',opts:'ATW, sunny (icon), cloudy (icon), indoor 1 (icon), indoor 2 (icon), AWB A, AWB B',k:'white balance witbalans atw 3200 5600'},
 {n:'FLESH TONE MODE',v:OO,s:'OFF',p:32,what:'Makes skin look smoother.',k:'skin detail'},
 {n:'DRS',v:OO,s:'OFF',p:32,what:'Dynamic range stretch: holds back very light parts, so they keep their detail.',warn:'With extremely dark or light parts, or too little light, you may not see much effect.',k:'dynamic range highlights'},
 {n:'BACKLIGHT COMPENS.',v:OO,s:'OFF',p:[33,19],what:'Makes the picture brighter when the light comes from behind your subject.',warn:'Not while the brightness is set by hand.',k:'back light window'},
 {n:'PinP DISPLAY',v:OO,s:'OFF',p:21,what:'Shows a cut-out of the picture as a small picture in the main one. On a 1920 × 1080 monitor it is 640 × 360 pixels.',warn:'Movement on the monitor can look less smooth while it is on.',k:'picture in picture'},
 {n:'PinP POSITION',v:['Upper Right','Lower Right','Upper Left','Lower Left'],s:'Upper Right',p:25,what:'The corner in which the small picture stands.',k:'picture in picture'}]},
SYSTEM:{up:'Top Menu',p:34,items:[
 {n:'FORMAT',v:['1080p','1080i','720p','480p'],s:'1080p',p:34,what:'The format on the HDMI output. The last one is 576p when the system frequency is 50 Hz.',opts:'1080p, 1080i, 720p, 480p (576p at 50 Hz)',k:'resolution hdmi'},
 {n:'DOWN CONV. MODE',v:['Squeeze','SideCut','LetterBox'],s:'Squeeze',p:35,what:'How the wide picture fits the SD format. Squeeze is for a 16:9 monitor. On a 4:3 monitor, SideCut cuts off the sides and LetterBox adds black bars at the top and bottom.',warn:'Works only with 480p or 576p. While the camera menu is on the screen, SideCut looks like LetterBox.',k:'aspect 4:3'},
 {n:'SYSTEM FREQ',v:['59.94Hz','50Hz'],s:'59.94Hz',ask:'The camera restarts. Go on?',p:35,what:'The frequency of the camera. It decides which formats you get.',warn:'The camera asks if it may restart. Choose YES.',opts:'59.94 Hz (NTSC), 50 Hz (PAL)',k:'50 60 pal ntsc'},
 {n:'D.ZOOM',v:OO,s:'OFF',p:36,what:'Allows the digital zoom, up to 4 times. Without it the zoom stops at about 2 times (i.Zoom), which keeps HD quality.',warn:'The further you zoom digitally, the poorer the picture.',k:'digital zoom'},
 {n:'TALLY',v:OO,s:'ON',p:36,what:'Lets a tally signal light the tally lamp.',k:'on air red light'},
 {n:'OSD STATUS',v:OO,s:'ON',p:36,what:'Shows messages such as AWB OK after a white balance measurement.',k:'message'},
 {n:'OSD OFF WITH TALLY',v:OO,p:44,what:'ON hides the menu and the white balance messages while the camera has tally. Only in this menu, not on the web page.',warn:'The manual does not show how it is set at first, so this copy shows a dash.',k:'hide menu on air'},
 {n:'IMAGE RESOLUTION',v:['640x360','320x180'],s:'640x360',p:44,what:'Size of the camera picture on the web page.',warn:'If another device shows this picture in its own web page, the picture here becomes 320 × 180 at 10 pictures per second.',k:'web page picture size'}]},
MAINTENANCE:{up:'Top Menu',p:41,items:[
 {n:'FIRMWARE VERSION',info:'The manual gives no version number, so this copy shows none.',p:41,what:'Shows the version of the firmware.',k:'software version'},
 {n:'INITIAL SET',ask:'Restore the default settings?',p:42,what:'Puts the settings back to the defaults. The network, the users and the system frequency stay as they are.',warn:'The camera asks first. Choose YES to go on.',opts:'YES, NO',k:'factory reset default'},
 {n:'GUIDE LINES',v:OO,s:'OFF',p:43,what:'Shows guide lines over the picture.',k:'grid'},
 {n:'OPERATION TIME',info:'00039h, the number in the picture of the web page.',p:43,what:'Shows how long the camera has run.',k:'hours'},
 {n:'UPDATE',info:'Put the card with the update file in the microSD slot first, then follow the camera on the screen. Do not switch it off or use it until it is ready.',p:44,what:'Updates the firmware from a microSD card.',warn:'Contact your dealer first; that is where the firmware comes from.',k:'firmware microsd'}]}}}})();
