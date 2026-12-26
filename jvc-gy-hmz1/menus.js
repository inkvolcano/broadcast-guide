/* JVC GY-HMZ1 menu tree. Used by device.js (reference list) and menu.html (working menu).
   Texts from JVC's instructions LYT2384-002A, pages 32 to 120 (PDF page = printed page).
   I(name, page, what it does, 'A|*B' options (* = factory setting, only where the manual names one), {w:note, m:modes, man, d:'2D'/'3D', a:'action'})
   man: only in the menu in Manual mode. d: only in 2D or 3D mode. */
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const FO=['FOCUS',36,'Lets you focus by hand, for example in the dark or when the automatic focus hunts.','AUTO|MANUAL',{man:1}],
 COMMONREC=still=>[
 I('SCENE SELECT',35,'Fits the picture to the scene. NIGHTALIVE brightens a dark scene by itself, NIGHT keeps a night scene natural, PORTRAIT makes a person stand out, SPORTS shows fast movement clearly, SNOW keeps bright snow from looking too dark, SPOTLIGHT keeps a person in strong light from looking too bright.','OFF|NIGHTALIVE|NIGHT|PORTRAIT|SPORTS|SNOW|SPOTLIGHT',{man:1}),
 I(...FO),
 I('FOCUS ASSIST',37,'Colours the outlines of what is in focus while the picture turns black and white, so that you can focus precisely.','',{man:1,a:'fa'}),
 I('FOCUS ASSIST COLOR',still?100:89,'The colour of the outlines that FOCUS ASSIST shows.','RED|GREEN|BLUE',{man:1}),
 I('BRIGHTNESS ADJUST',38,'Makes the picture brighter or darker. '+(still?'The range is -2.0 to +2.0.':'The range is -6 to +6.'),'AUTO|MANUAL',{man:1}),
 I('SHUTTER SPEED',39,'A fast shutter freezes quick movement, a slow one shows movement. '+(still?'From 1/2 to 1/500.':'From 1/2 to 1/4000.'),'AUTO|MANUAL',{man:1}),
 I('APERTURE PRIORITY',40,'Sets the iris by hand from F1.2 to F5.6. A small F-number blurs the background.','AUTO|MANUAL',{man:1}),
 I('WHITE BALANCE',41,'Fits the colours to the light. 5200K is for sunlight, 6000K for a cloudy day, 3200K for video lights, MARINE for under water. MWB measures a white sheet of paper.','AUTO|MWB|5200K|6000K|3200K|MARINE:BLUE|MARINE:GREEN',{man:1}),
 I('BACKLIGHT COMP.',42,'Makes a subject brighter that looks dark because the light is behind it.','OFF|ON',{man:1}),
 ...(still?[]:[I('ZEBRA',42,'Shows stripes on bright parts of the picture. 70-80% marks a level of 70 to 80 percent, OVER100% marks parts that are overexposed.','OFF|70-80%|OVER100%',{man:1})]),
 I('TELE MACRO',43,'Close-ups at the T end of the zoom, from about 40 cm. At the W end the camera can go as near as about 5 cm.','OFF|ON',{man:1,d:'2D'})];
const TP=['TOUCH PRIORITY AE/AF',47,'Sets focus and brightness by a face, a colour or the place that you tap.','OFF|FACE TRACKING|COLOR TRACKING|AREA SELECT'],
 GR=p=>I('GRID',p,'Shows a grid to check whether the picture is level.','OFF|ON');
const MENU=[
I('VIDEO',[85,86],'Settings for recording video.','',{m:'v',s:[...COMMONREC(0),
 I('CINEMA',90,'Gives the picture a look like that of a film.','OFF|ON'),
 I(...TP),
 I('DIS',46,'Reduces camera shake. ON (AIS) works better when you film at the wide end while you walk.','OFF|ON|ON (AIS)'),
 I('GAIN UP',90,'Makes a dark scene brighter by itself. AUTO SLOW-SHUTTER also slows the shutter down.','OFF|ON|AUTO SLOW-SHUTTER'),
 I('WIND CUT',91,'Reduces the noise of the wind.','OFF|ON'),
 GR(91),
 I('TIME-LAPSE RECORDING',[50,51],'Takes one frame at each interval, so that a slow change plays back in a short time.','OFF|1SEC INTERVAL|10SEC INTERVAL|80SEC INTERVAL'),
 I('SYSTEM SELECT',92,'The frame rate of the recording.','60i (or 50i)|24p',{w:'Works only in 3D with MP4(MVC). In 24p you cannot change to 2D or to still images.'}),
 I('3D VIDEO REC FORMAT',[24,92],'How 3D is recorded. MP4(MVC) stores a full HD picture for each eye. AVCHD puts the two pictures side by side in one HD picture.','AVCHD|*MP4(MVC)',{d:'3D',w:'Files in MP4(MVC) play only on this camera, unless you convert them.'}),
 I('VIDEO QUALITY',93,'Higher quality takes more space. The choices follow the mode: THR and TSR for 3D in MP4(MVC), TXP and TSP for 3D in AVCHD, UXP to EP for 2D.','THR|TSR|TXP|TSP|UXP|XP|SP|EP'),
 I('ZOOM',94,'The largest zoom. Digital zoom makes the picture grainy.','10x/OPTICAL|40x/DIGITAL|200x/DIGITAL',{d:'2D'}),
 I('x.v.Color',95,'Records more colours, for a TV that supports it.','OFF|ON',{d:'2D'}),
 I('USER BUTTON SETTING',44,'Chooses what the USER button does.','NIGHTALIVE|TOUCH PRIORITY AE/AF|FOCUS|BRIGHTNESS ADJUST|SHUTTER SPEED|APERTURE PRIORITY|BACKLIGHT COMP.|WHITE BALANCE|FOCUS ASSIST|DIS'),
 I('3D SOUND',95,'Records sound with a 3D effect.','OFF|ON'),
 I('MIC LEVEL',96,'Shows the input level of the microphone on the screen.','OFF|ON'),
 I('MIC LEVEL SETTING',96,'Sets the level of the microphone.','+2|+1|0|-1|-2'),
 I('HEADPHONE VOL. ADJ.',97,'Sets the volume of the headphones.','')]}),
I('IMAGE',[85,98],'Settings for still images.','',{m:'s',s:[...COMMONREC(1),
 I(...TP),
 I('SMILE SHOT',48,'Takes a picture by itself when someone smiles.','OFF|ON'),
 I('SMILE LEVEL',49,'Shows how much a person smiles, from 0 to 100 percent.','OFF|ON',{w:'Only with TOUCH PRIORITY AE/AF at FACE TRACKING.'}),
 I('SELF-TIMER',[52,53],'Waits before it takes the picture. FACE DETECTION takes it three seconds after another person comes into the frame.','OFF|2SEC|10SEC|FACE DETECTION'),
 I('GAIN UP',101,'Makes a dark scene brighter by itself.','OFF|ON'),
 GR(102),
 I('SHUTTER MODE',102,'One picture for each press, or pictures one after another while you hold the button.','RECORD ONE SHOT|CONTINUOUS SHOOTING'),
 I('CONT. SHOOTING SPEED',103,'How fast continuous shooting is.','HIGH SPEED|LOW SPEED'),
 I('IMAGE SIZE',104,'The number of pixels of a 2D still image.','2304X1296(2.9M)|1920X1080(2M)|1728X1296(2.2M)|640X480(0.3M)',{d:'2D'}),
 I('USER BUTTON SETTING',44,'Chooses what the USER button does.','NIGHTALIVE|TOUCH PRIORITY AE/AF|FOCUS|BRIGHTNESS ADJUST|SHUTTER SPEED|APERTURE PRIORITY|BACKLIGHT COMP.|WHITE BALANCE|FOCUS ASSIST|SELF-TIMER')]}),
I('VIDEO PLAYBACK',105,'Settings while you play back video. The title on the screen is VIDEO.','',{m:'p',s:[
 I('SEARCH DATE',[64,105],'Finds video by the day that it was recorded.',''),
 I('PROTECT/CANCEL',[72,73,105],'Protects files against deleting, or takes that protection away.',''),
 I('COPY',[77,105],'Copies files between the built-in memory and the SD card.',''),
 I('MOVE',[78,105],'Moves files between the built-in memory and the SD card.',''),
 I('PLAYBACK OTHER FILE',[59,105],'Plays video whose management information is damaged.','')]}),
I('IMAGE PLAYBACK',106,'Settings while you look at still images. The title on the screen is IMAGE.','',{m:'q',s:[
 I('SEARCH DATE',[64,106],'Finds still images by the day that they were taken.',''),
 I('PROTECT/CANCEL',[72,73,106],'Protects files against deleting, or takes that protection away.',''),
 I('COPY',[77,106],'Copies files between the built-in memory and the SD card.',''),
 I('MOVE',[78,106],'Moves files between the built-in memory and the SD card.','')]}),
I('COMMON',[85,107],'Settings that hold in every mode. Reach them with the gear in any menu.','',{s:[
 I('CLOCK ADJUST',[14,107],'Sets the date and the time, or the local time when you travel.',''),
 I('DATE DISPLAY STYLE',109,'The order of year, month and day, and a 12 or 24 hour clock.',''),
 I('LANGUAGE',[16,109],'The language of the screens.',''),
 I('MONITOR BRIGHTNESS',110,'How bright the LCD monitor is. 4 suits bright surroundings, 1 saves battery power, AUTO changes it by itself.','4|3|2|1|AUTO'),
 I('REC MEDIA FOR VIDEO',111,'Where video is recorded.','BUILT-IN MEMORY|SD CARD'),
 I('REC MEDIA FOR IMAGE',111,'Where still images are recorded.','BUILT-IN MEMORY|SD CARD'),
 I('OPERATION SOUND',112,'The sound that the camera makes when you use it.','OFF|ON'),
 I('AUTO POWER OFF',112,'Switches the camera off after 5 minutes without use, to save the battery.','OFF|ON'),
 I('QUICK RESTART',113,'The camera starts at once when you open the monitor again within 5 minutes.','OFF|ON'),
 I('REMOTE',113,'Lets the remote control work the camera, or not.','OFF|ON'),
 I('TOUCH SCREEN ADJUST',114,'Corrects the place where the screen feels your finger.',''),
 I('3D DISPLAY WARNING',[65,115],'Shows a message every 30 minutes while you watch 3D.','OFF|ON',{d:'3D'}),
 I('VIDEO OUTPUT',115,'The shape of the TV on the AV connector. 4:3 for an old TV, 16:9 for a wide one.','4:3|16:9',{d:'2D'}),
 I('HDMI OUTPUT',116,'What the HDMI connector sends out in 3D mode. SIDE-BY-SIDE OUTPUT always puts both pictures next to each other. CERTAIN TV TYPES does so only when the TV takes 1080i. 2D OUTPUT sends one picture.','AUTO|SIDE-BY-SIDE OUTPUT|CERTAIN TV TYPES|2D OUTPUT',{w:'In 2D mode the choices are AUTO and 480p (or 576p). SIDE-BY-SIDE OUTPUT and CERTAIN TV TYPES cannot be chosen in 24p.'}),
 I('HDMI CONTROL',117,'Links the camera with a TV that supports HDMI-CEC.','OFF|ON'),
 I('AUTO FINALIZE',118,'Finishes a disc by itself after copying, so that it plays on other devices.','OFF|ON'),
 I('FACTORY PRESET',118,'Puts all settings back to the factory values.',''),
 I('UPDATE',118,'Brings the software of the camera up to date.',''),
 I('FORMAT BUILT-IN MEM.',119,'Deletes everything in the built-in memory.','',{w:'The files cannot be brought back.'}),
 I('FORMAT SD CARD',120,'Deletes everything on the SD card.','',{w:'The files cannot be brought back.'}),
 I('ERASE ALL DATA',120,'Wipes the built-in memory so that the data is hard to recover. Use it before you give the camera away.','',{w:'The files cannot be brought back.'})]})
];
const key=i=>i.n;
const optText=o=>o.split('|').map(v=>v.startsWith('*')?v.slice(1)+' (factory)':v).join(', ');
function menuTabs(){return MENU.map(i=>({n:i.n,what:i.what,p:i.p,items:i.s.map(j=>({n:j.n,what:(j.d?'Only in '+j.d+' mode. ':'')+(j.man?'Only in Manual mode. ':'')+j.what,p:j.p,warn:j.w,opts:j.o?optText(j.o):'',go:i.n+'>'+j.n}))}))}
