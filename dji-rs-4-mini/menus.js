/* The touchscreen and the buttons of the RS 4 Mini. All of it from the user manual v1.0; p = page.
 scr = the page of the screen; other = the manual describes the screen in words only; btn = a button.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',title:'Touchscreen',tabs:[
{n:'Home',c:'screen',scr:'home',what:'The first page. Swipe down for the control center, up for the gimbal settings and right for ActiveTrack.',items:[
 {id:'status',n:'Status bar',at:'Home, top',p:18,what:'Shows the connection of the gimbal and the battery level.'},
 {id:'cal',n:'Auto Tune',at:'Home',p:[14,18,19],what:'Tunes the motors to your camera. Do this when the balance icon turns red after you change the lens, the camera or the focal length, or when the gimbal shakes for no reason. Put the gimbal on a steady flat surface and do not move it. Shaking and sounds are normal.',opts:'Gimbal not stable enough: raise the motor strength. Gimbal starts to shake: lower the stiffness',k:'auto calibration motor strength vibration'},
 {id:'mode',n:'Gimbal Follow Mode',at:'Home',p:[18,21,22],what:'Chooses which axes follow the grip. The manual draws this tile with PF.',v:['PF','PTF','FPV','Custom','3D Roll 360'],exp:{PF:'Pan follow. Only the pan axis follows the grip. For walk-through shots, arc shots or moving from left to right.',PTF:'Pan and tilt follow. For moving on a slant.',FPV:'Pan, tilt and roll follow. For rotating the camera.',Custom:'You choose per axis if it follows. For smooth tracking shots and quick reactions. With all three axes off, the gimbal is in Lock mode.','3D Roll 360':'The tilt axis turns up 90° and the lens points straight up. Then the joystick turns the pan axis through 360°.'},k:'pan tilt roll lock custom'},
 {id:'speed',n:'Follow Speed/Sensitivity',at:'Home',p:[18,19],what:'Sets how fast and how directly the gimbal follows. The manual draws this tile with Smooth.',v:['Slow','Medium','Fast','Custom','Smooth','Responsive'],exp:{Smooth:'Follows like the earlier Ronin gimbals, with a gentle start and stop.',Responsive:'Reacts faster to your hand when you start and stop.'},k:'slow medium quick'},
 {id:'balance',n:'Balance Status',at:'Home',p:[18,19],what:'Shows by color if the camera is in balance. Red means that you should do the automatic calibration. The manual draws the icon in green.',k:'unbalanced color'}]},
{n:'Control center',c:'screen',scr:'cc',what:'Swipe down from the home page. The manual shows the icons and names what they are for.',items:[
 {id:'disp',n:'Lock screen settings',at:'Control center',p:19,what:'Opens the settings of the lock screen. The manual does not list them.',k:'display lock timeout'},
 {id:'bt',n:'Bluetooth',at:'Control center',p:[14,19],what:'Connects the gimbal to the camera by Bluetooth. The manual refers to a video for the steps.',k:'pair camera wireless'},
 {id:'silent',n:'Silent mode',at:'Control center',p:19,what:'Turns the sounds of the gimbal on or off.',k:'beep mute sound'},
 {id:'set',n:'System Settings',at:'Control center',p:19,what:'Opens the system settings.',list:2,k:'system nut'}]},
{n:'System settings',c:'screen',scr:'other',what:'Open these with the nut icon in the control center.',items:[
 {id:'s-selfie',n:'Disable Selfie',at:'System settings',p:19,what:'Prevents that you turn the camera to yourself by accident and spoil a recording.',v:['On','Off'],k:'180'},
 {id:'s-orbit',n:'Orbit Follow',at:'System settings',p:19,what:'Smoother movement when you shoot in an arc.',v:['On','Off'],k:'arc circle'},
 {id:'s-push',n:'Push Mode',at:'System settings',p:19,what:'Lets you turn the tilt and pan axis by hand.',v:['On','Off'],k:'manual hand'},
 {id:'s-horiz',n:'Horiz Calibration',at:'System settings',p:19,what:'Use this when the camera is not level or when an axis drifts.',v:['Horizontal calibration','Manual calibration'],k:'horizon level tilted drift'},
 {id:'s-off',n:'Auto Off',at:'System settings',p:19,what:'Turns the gimbal off after it has been locked and unused for 10 minutes.',v:['On','Off'],k:'power timeout'},
 {id:'s-lock',n:'Auto lock',at:'System settings',p:[16,19],what:'Settings for the axis locks that work by themselves.',k:'axis fold'},
 {id:'s-check',n:'Gimbal auto check',at:'System settings',p:19,what:'The gimbal checks itself.',k:'error test fault'},
 {id:'s-reset',n:'Parameter restoration',at:'System settings',p:19,what:'Puts the settings back.',k:'reset default factory restore'},
 {id:'s-lang',n:'Language',at:'When you turn it on for the first time',p:13,what:'You choose the language when you activate the gimbal. The eleven languages are on DJI\'s page with specifications.',opts:'English. Simplified Chinese. Traditional Chinese. German. French. Korean. Japanese. Spanish. Portuguese (Brazil). Russian. Thai',k:'taal'}]},
{n:'Gimbal settings',c:'screen',scr:'gs',what:'Swipe up from the home page. There are two pages.',items:[
 {id:'jspeed',n:'Joystick Speed',at:'Gimbal settings, page 1',p:20,what:'How fast the joystick turns the gimbal. The picture in the manual shows Med.'},
 {id:'jsmooth',n:'Joystick Smoothness',at:'Gimbal settings, page 1',p:20,what:'The lower the value, the more directly the gimbal reacts. The picture in the manual shows Med.'},
 {id:'dialf',n:'Dial Functions',at:'Gimbal settings, page 1',p:[17,20],what:'Chooses what the front dial does. It works the focus by default. The manual does not list the other choices.',k:'focus front dial'},
 {id:'dials',n:'Dial Settings',at:'Gimbal settings, page 1',p:20,what:'The manual draws this tile, but does not explain it.'},
 {id:'mbtn',n:'M Button',at:'Gimbal settings, page 2',scr:'gs2',p:[16,20],what:'Chooses what one press on the M button does. The C1/Fn1 choice works on the Sony A7S3, A7M3 and ZV-1 and the Nikon Z50 and Z6II, with the camera connected by Bluetooth. Set the C1 or Fn1 button in the camera too.',v:['Take a photo','C1/Fn1 Button Mapping'],def:'Take a photo',k:'custom c1 fn1'},
 {id:'trigh',n:'Press & Hold Trigger',at:'Gimbal settings, page 2',scr:'gs2',p:[17,20],what:'Chooses what the trigger does while you hold it.',v:['Lock mode','FPV mode'],def:'Lock mode'}]},
{n:'ActiveTrack',c:'module',scr:'at',what:'Swipe right from the home page, with the Intelligent Tracking Module on the gimbal. The touchscreen does not show the picture of the tracking camera.',items:[
 {id:'t-comp',n:'Composition',at:'ActiveTrack Settings',p:21,what:'What happens with the picture when tracking starts.',v:['Center Tracking Subject','Keep Current Framing'],exp:{'Center Tracking Subject':'Puts the subject in the middle of the ActiveTrack view. Use the joystick if it is not in the middle of the camera picture.','Keep Current Framing':'Keeps the picture as it is.'}},
 {id:'t-speed',n:'ActiveTrack Speed',at:'ActiveTrack Settings',p:21,what:'How fast the gimbal follows the subject.',v:['Slow','Medium','Fast'],exp:{Slow:'Smooth tracking, for live streaming.',Medium:'For moving along with the subject.',Fast:'For circling close by, or a lot of movement.'}},
 {id:'t-ring',n:'Ring Light',at:'ActiveTrack Settings',p:20,what:'Switch for the light around the tracking lens. The picture in the manual shows it on.',v:['On','Off']},
 {id:'t-gest',n:'Gesture Settings',at:'ActiveTrack Settings',p:[20,27,28],what:'Settings for the hand signs. One sign starts and stops tracking, one changes the composition, and one starts a countdown for a photo or recording. Stand 1 to 3 m from the lens. The signs are small pictures on page 27 and 28.',k:'hand sign'},
 {id:'v-in',n:'No Video Input',at:'Without the tracking module',scr:'novid',p:20,what:'You see this when you swipe right and there is no tracking module on the gimbal. The text of the manual calls it No Signal Input.',k:'no signal'}]},
{n:'Buttons',c:'power',scr:'btn',what:'What the buttons on the gimbal do.',items:[
 {id:'b-on',n:'Power button: press and hold',at:'Gimbal',p:[13,16],what:'Turns the gimbal on or off. The drawing on page 13 says two seconds.'},
 {id:'b-lvl',n:'Power button: press, gimbal off',at:'Gimbal off',p:8,what:'Shows the battery level on the screen.'},
 {id:'b-sleep',n:'Power button: press once',at:'Gimbal on',p:16,what:'Sleep mode on or off. The three axes lock by themselves.'},
 {id:'b-m',n:'M button: press once',at:'Gimbal on',p:16,what:'Takes a photo. You can choose another function on the screen.'},
 {id:'b-sport',n:'M button: press and hold',at:'Gimbal on',p:16,what:'Sport Mode. The gimbal follows much faster, for sudden and fast movement.'},
 {id:'b-sport2',n:'M button: hold, and press the trigger twice',at:'Gimbal on',p:16,what:'Keeps Sport Mode on. Do it again to leave Sport Mode.'},
 {id:'b-cal',n:'M button and trigger: hold both',at:'Gimbal on',p:14,what:'Starts the automatic calibration of the motors.'},
 {id:'b-rec',n:'Camera control button',at:'Camera connected',p:16,what:'Press halfway for autofocus, press once to start or stop recording, and hold to take a photo.'},
 {id:'b-t0',n:'Trigger: press and hold',at:'Gimbal on',p:17,what:'Lock mode. The gimbal does not react to the grip. On the screen you can change this to FPV mode.'},
 {id:'b-t1',n:'Trigger: press once',at:'With the tracking module',p:26,what:'Starts or stops ActiveTrack. It also wakes the module up.'},
 {id:'b-t2',n:'Trigger: press twice',at:'Gimbal on',p:[17,26],what:'Turns the camera back to the center. It also stops ActiveTrack.'},
 {id:'b-t3',n:'Trigger: press three times',at:'Gimbal on',p:17,what:'Turns the gimbal 180°, so that the camera points at you.'}]},
{n:'Lights',c:'ringlight',scr:'btn',what:'The lights of the tracking module.',items:[
 {id:'l-ring',n:'Ring light and status indicator',at:'Tracking module',p:25,what:'Both lights show the same.',opts:'Solid red: ActiveTrack off (sleep mode), or the subject is lost. Solid green: tracking. Blinks green: subject lost for a moment. Solid yellow: you are changing the composition. Blinks yellow: countdown for a photo or recording, 3 seconds'},
 {id:'l-fw',n:'Status indicator during an update',at:'Tracking module',p:29,what:'It blinks red and green in turn. Do not unplug the module then. Solid red means that the update is done.'}]}]};
