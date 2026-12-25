/* Touchscreens and buttons of the DJI Focus Pro. From the user manual v1.0; p = page. src = where a page or fact comes from when it is not the manual.
 u = unit whose screen is shown (g grip, u hand unit); scr = page in ui.js; other = the manual describes the page in words only; v = choices that are named. */
const RN='Release notes of 26 September 2024',WB='The screen is from DJI\'s product page';
const MENUS={frame:'menu.html',title:'Touchscreens and buttons',tabs:[
{n:'Grip: home',c:'screen',u:'g',scr:'home',what:'The home screen of the grip. Swipe down for the Control Center, up for the settings and right for the picture of the LiDAR.',items:[
 {id:'g-bat',n:'Battery level',at:'Top right',p:10,what:'How full the battery of the grip is.',k:'power accu'},
 {id:'g-mode',n:'Focus mode',at:'Large, left',p:10,what:'The focus mode that is in use: AF, AMF or MF. You change it with the M button.',k:'af mf amf autofocus manual'},
 {id:'g-lens',n:'Focal length',at:'Large, right',p:10,what:'The focal length of the lens profile that is in use.',k:'lens mm'},
 {id:'g-pos',n:'Motor position',at:'Bottom',p:10,what:'Where the motor stands between the closest distance (Mod) and infinity (Inf).',k:'focus scale percent infinity'}]},
{n:'Grip: Control Center',c:'screen',u:'g',scr:'cc',what:'Swipe down from the top of the home screen.',items:[
 {id:'c-lock',n:'Screen lock',at:'Control Center',p:11,what:'Locks the touchscreen, so that you do not change something by accident. Swipe up to unlock it.',k:'lock touch'},
 {id:'c-bt',n:'Bluetooth',at:'Control Center',p:11,what:'Connects a camera with Bluetooth. The icon turns blue when it is connected. The grip connects to one camera at a time. A Blackmagic BMPCC camera needs a password.',k:'camera wireless pair'},
 {id:'c-mot',n:'Focus motor',at:'Control Center',p:[11,20],what:'Calibrates the motor: tap Focus Motor Calibration and Confirm. You can also set the end points by hand or cancel them.',k:'calibration endpoints'},
 {id:'c-set',n:'Settings',at:'Control Center',p:11,what:'General settings of the grip.',opts:'Startup Auto-Tune: calibrates the motor each time you turn the grip on. Restore Parameters: resets the settings and the Bluetooth password. Languages. Device Information: serial number, name and password. Firmware Version. Compliance Info',k:'language reset password firmware serial auto-tune'}]},
{n:'Grip: settings',c:'screen',u:'g',scr:'gs',what:'Swipe up from the bottom of the home screen.',items:[
 {id:'s-dial',n:'Dial Function',at:'Settings',p:12,scr:'dfun',src:WB,what:'What the front dial controls.',v:['Focus','Zoom'],exp:{Focus:'The dial controls the F motor.',Zoom:'The dial controls the Z motor.'},k:'front dial focus zoom'},
 {id:'s-dset',n:'Dial Settings',at:'Settings',p:12,scr:'dset',src:WB,what:'Speed, damping and direction of the front dial.',k:'dial speed damping reverse'},
 {id:'s-spd',n:'Dial Speed',at:'Dial Settings',p:12,scr:'dset',src:WB,num:'dspd',what:'How fast the motor follows the dial, from 1 to 100.',k:'fast slow sensitivity'},
 {id:'s-dmp',n:'Dial Damping',at:'Dial Settings',p:12,scr:'dset',src:WB,num:'ddmp',what:'How heavy the dial turns, from 1 to 100. A higher number gives more resistance.',k:'resistance heavy light'},
 {id:'s-rev',n:'Reverse',at:'Dial Settings',p:12,scr:'dset',src:WB,what:'Turns the direction of the motor around.',v:['On','Off'],k:'invert direction'},
 {id:'s-m',n:'M Function',at:'Settings',p:12,scr:'gs',what:'What the M button does.',v:['AF/MF','AMF/MF','C1/Fn1'],exp:{'AF/MF':'M changes between autofocus and manual focus.','AMF/MF':'M changes between AMF and manual focus.','C1/Fn1':'M works like the C1 or Fn1 button of a Sony A7S3, A7M3 or ZV-1, or a Nikon Z50 or Z6II. This needs Bluetooth, and you also set that button on the camera.'},k:'m button mode custom c1 fn1 sony nikon'},
 {id:'s-torq',n:'Focus Motor Torque',at:'Settings',p:12,scr:'torq',src:WB,what:'How strong the motor turns the ring of the lens.',v:['High','Med','Low'],k:'force power stiff lens'}]},
{n:'Grip: LiDAR picture',c:'screen',u:'g',scr:'view',what:'Swipe right on the home screen. You see the picture of the LiDAR. Without a LiDAR the screen says No Signal Input.',items:[
 {id:'v-frame',n:'Focus frame',at:'Picture',p:26,what:'Shows where the LiDAR focuses. Press the trigger to lock a subject.',opts:'White: this subject has the focus. Gray: recognized, but not in focus. Yellow: locked',k:'box subject person car white gray yellow'},
 {id:'v-area',n:'Focus area',at:'Bottom left',p:26,what:'Where the LiDAR looks for a subject.',v:['Wide','Flex Spot'],exp:{Wide:'The LiDAR recognizes up to five people or cars and takes the one closest to the center. Without people or cars it focuses on the center.','Flex Spot':'The LiDAR focuses on what is in the frame. Tap the picture or drag a box to choose something else.'},k:'wide flex spot subject'},
 {id:'v-zoom',n:'Enlarge',at:'Bottom center',p:27,what:'Makes the picture larger or smaller. It normally shows as much as a 30 mm lens.',opts:'Normal: focus from 0.5 to 10 m. Enlarged: focus from 0.5 to 20 m',k:'zoom plus minus distance range'},
 {id:'v-set',n:'LiDAR Settings button',at:'Bottom right',p:23,what:'Opens the settings of the LiDAR: lens profile, installation distance and AF tracking sensitivity.',to:'lset',k:'settings sliders'},
 {id:'l-prof',n:'Lens Profile',at:'LiDAR Settings',p:23,scr:'lset',what:'Tap plus to add a lens, enter the focal length and tap Confirm. The motor then finds the range of the lens. To delete a lens, tap the arrow beside it and then Delete.',to:'near',k:'lens calibration add delete'},
 {id:'l-near',n:'Lens calibration with the focus card',at:'Lens Profile',p:23,scr:'near',what:'Put the focus card on a wall and the camera 0.5 to 1.5 m away. Turn the dial until the peak is highest. Then do the same at 4 to 5 m and tap Confirm.',v:['Too far or too close','Distance is right'],exp:{'Too far or too close':'The pointer is outside the range, so the bar at the bottom stays dark.','Distance is right':'The pointer is in the range and the bar is white. Now turn the dial for the highest peak.'},k:'focus card peak distance'},
 {id:'l-dist',n:'Installation Distance',at:'LiDAR Settings',p:23,scr:'lset',what:'The distance from the image sensor of the camera to the glass of the LiDAR. Measure it with the scale on the focus card.',k:'offset measure mm'},
 {id:'l-sens',n:'AF Tracking Sensitivity',at:'LiDAR Settings',p:26,scr:'lset',what:'How fast the autofocus follows, from 1 to 5. A higher number is faster.',k:'speed autofocus'},
 {id:'v-none',n:'No Signal Input',at:'Picture',p:13,scr:'nosig',what:'You see this when no LiDAR is connected. Connect the data port of the LiDAR to the LiDAR port of the grip.',k:'no picture black cable'}]},
{n:'Hand unit: home',c:'hscr',u:'u',scr:'home',what:'The home screen of the hand unit. Turn the practice knob below it to move the motor.',items:[
 {id:'h-pos',n:'Motor position',at:'Center',p:16,knob:1,what:'Where the motor stands between the closest distance (Mod) and infinity (Inf). The focus knob moves it.',k:'focus scale percent knob'},
 {id:'h-ab',n:'A and B points',at:'Under the scale',p:[14,16],knob:1,ab:1,what:'Two green marks show the end points that you set with the A/B button.',k:'endpoints limits rack'},
 {id:'h-bat',n:'Battery voltage',at:'Top right',p:16,what:'The voltage of the NP-F550 battery.',k:'power accu volt'},
 {id:'h-bt',n:'Bluetooth',at:'Right',p:16,what:'Shows if a camera is connected with Bluetooth.',k:'camera wireless'},
 {id:'h-mode',n:'Focus mode of the hand unit',at:'Bottom right',p:16,what:'The focus mode in use: AF, MF or AMF.',k:'af mf amf'},
 {id:'h-dist',n:'LiDAR distance',at:'Home',p:16,scr:'other',src:RN,what:'With the firmware of September 2024 the hand unit also shows the distance that the LiDAR measures. The manual does not show this screen yet.',k:'meters distance range'}]},
{n:'Hand unit: settings',c:'hscr',u:'u',scr:'other',what:'Swipe down on the home screen of the hand unit. The manual gives these settings as a list.',items:[
 {id:'u-bt',n:'Bluetooth',at:'Settings',p:16,what:'Connects a camera that you can start with Bluetooth.',k:'camera record'},
 {id:'u-cal',n:'Focus Motor Calibration',at:'Settings',p:16,what:'Calibrates the motor.',k:'calibrate endpoints'},
 {id:'u-link',n:'Link Motor',at:'Settings',p:[16,29],what:'Links the hand unit with the motor. You can also hold the M button for two seconds and then the button on the motor.',k:'pair connect'},
 {id:'u-torq',n:'Focus Motor Torque',at:'Settings',p:16,what:'How strong the motor turns.',v:['High','Medium','Low'],k:'force'},
 {id:'u-stiff',n:'Focus Knob Stiffness',at:'Settings',p:16,what:'How heavy the focus knob turns, from 1 to 100.',k:'damping resistance'},
 {id:'h-inv',n:'Invert Function Buttons Direction',at:'Settings',p:16,scr:'inv',src:WB,what:'Turns the direction around for the focus, the iris and the zoom, each on its own.',k:'reverse direction'},
 {id:'u-m',n:'M Button',at:'Settings',p:16,what:'What the M button of the hand unit does.',v:['AF/MF','AMF/MF'],k:'mode'},
 {id:'u-light',n:'Backlight',at:'Settings',p:16,what:'The light in the hand unit.',v:['On','Off'],k:'illumination dark'},
 {id:'u-gen',n:'General Settings',at:'Settings',p:16,what:'Other settings of the hand unit.',opts:'Startup Auto-Tune: calibrates the motor each time you turn the hand unit on. Language: Chinese or English. Reset: resets the settings, and the Bluetooth password becomes 12345678. Device Info: serial number, name and password. Firmware Version: of the hand unit and the motor. Compliance Info',k:'language reset password firmware'},
 {id:'u-end',n:'Endpoint protection',at:'Settings',p:16,src:RN,what:'Newer than the manual. Turn it off for a lens that has infinity at the very end of the ring, such as the Zeiss CP, UP and MP. The motor can then reach that end.',k:'endpoints infinity zeiss calibration'},
 {id:'u-del',n:'Delete a lens profile',at:'Settings',p:16,src:RN,what:'Newer than the manual. Delete the profile when the motor holds a wrong one and the hand unit cannot reach the whole range of the lens.',k:'remove lens range'}]},
{n:'Buttons',c:'mbtn',u:'g',scr:'home',what:'What happens when you press the buttons of the four units.',items:[
 {id:'b-gm',n:'Grip: press M',at:'Grip',p:[8,20],press:'g',what:'Changes the focus mode. Press M and the trigger together to calibrate the motor.',k:'af mf amf mode'},
 {id:'b-gc',n:'Grip: camera control button',at:'Grip',p:8,what:'Works the shutter of the camera. This needs Bluetooth or a camera control cable.',k:'record shutter'},
 {id:'b-gt',n:'Grip: press the trigger',at:'Grip',p:[9,26],scr:'view',what:'Locks the subject. Its frame turns yellow. In Flex Spot you first draw a frame around the subject.',k:'lock track'},
 {id:'b-gp',n:'Grip: power button',at:'Grip',p:9,what:'Hold it to turn the grip on or off. Press it once to put the LiDAR to sleep.',v:['Hold: on or off'],pw:1,k:'on off sleep'},
 {id:'b-mf',n:'Motor: function button',at:'Motor',p:6,what:'One button for three things.',opts:'Press once: next channel, F, I or Z. Hold: link with the hand unit. Press twice: start or stop the calibration',k:'channel link calibrate'},
 {id:'b-lf',n:'LiDAR: Fn button',at:'LiDAR',p:7,what:'One button for three things.',opts:'Press once: next lens profile. Press twice: calibrate the motor. Hold: sleep. Press once to wake the LiDAR up',k:'lens profile sleep'},
 {id:'b-la',n:'LiDAR: AF/MF button',at:'LiDAR',p:7,what:'Changes between autofocus and manual focus.',k:'mode'},
 {id:'b-hm',n:'Hand unit: press M',at:'Hand unit',p:14,u:'u',press:'u',what:'Changes the focus mode. Hold it to link with the motor. Hold it with the trigger to calibrate the motor.',k:'af mf amf link'},
 {id:'b-hr',n:'Hand unit: REC button',at:'Hand unit',p:14,u:'u',what:'Hold it to turn the hand unit on or off. Press it once to start or stop the recording.',k:'record power'},
 {id:'b-ht',n:'Hand unit: trigger',at:'Hand unit',p:14,u:'u',what:'Locks the subject, and unlocks it when you press again. This needs the LiDAR. Hold it and turn the knob to change the resistance of the knob.',k:'lock damping'},
 {id:'b-hz',n:'Hand unit: zoom stick',at:'Hand unit',p:14,u:'u',what:'Push or pull it to control the zoom motor.',k:'zoom'},
 {id:'b-hi',n:'Hand unit: iris slider',at:'Hand unit',p:14,u:'u',what:'Slide it to control the iris motor.',k:'aperture'}]}]};
