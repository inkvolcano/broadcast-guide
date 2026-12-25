/* The touchscreen, the buttons and the lights of the RS 5. All of it from the user manual v1.0; p = page.
 scr = the page of the screen (home, cc, gs, gs2); other = the manual describes the screen in words only; btn = a button or light.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',title:'Touchscreen',tabs:[
{n:'Home',c:'screen',scr:'home',what:'The first page. Swipe down for the control center, up for the gimbal settings, left for the create screen and right for ActiveTrack.',items:[
 {id:'status',n:'Status bar',at:'Home, top',p:18,what:'Shows the connection of the gimbal and the battery level.'},
 {id:'cal',n:'Auto Calibration',at:'Home',p:[14,18],what:'Tunes the motors to your camera. It shows three values, one for the stiffness of each axis. Do this after you change the lens, the camera or the focal length, or when the gimbal shakes for no reason. Put the gimbal on a steady flat surface and do not move it. Shaking and sounds are normal.',opts:'Gimbal not stable enough: raise the stiffness. Gimbal starts to shake: lower the stiffness',k:'auto tune motor strength vibration'},
 {id:'mode',n:'Follow Mode',at:'Home',p:[18,21,22],what:'Chooses which axes follow the grip. The manual draws this tile in PF. You switch between PF, PTF and FPV with the switch on the side. On the screen you can change FPV to 3D Roll 360 or Custom.',v:['PF','PTF','FPV','Custom','3D Roll 360'],exp:{PF:'Pan follow. Only the pan axis follows the grip. For walking shots, arc shots or moving from left to right.',PTF:'Pan and tilt follow. For moving on a slant.',FPV:'Pan, tilt and roll follow. For rotating the camera.',Custom:'You choose per axis if it follows. With all three axes off, the gimbal is in Lock mode.','3D Roll 360':'The tilt axis turns up 90° and the lens points straight up. Then the joystick turns the pan axis through 360°.'},k:'pan tilt roll lock custom'},
 {id:'speed',n:'Follow Speed/Sensitivity',at:'Home',p:18,what:'Sets how fast the gimbal follows, and how it reacts when you start and stop. The manual draws this tile in Smooth. The speeds are Slow, Medium, Fast and Custom.',v:['Smooth','Responsive'],exp:{Smooth:'Natural transitions, with smooth starts and stops.',Responsive:'Reacts more quickly to your hand when you start and stop.'},opts:'Speeds: Slow, Medium, Fast, Custom',k:'slow medium fast quick'},
 {id:'zind',n:'Z-axis indicator',at:'Home, on the right',p:[18,19],what:'Shows live how much the gimbal shakes up and down. You can turn it off in the settings.',k:'steps walking vertical bounce'},
 {id:'balance',n:'Balance Status',at:'Home',p:19,what:'Shows if the camera is in balance. Tilt the gimbal 15° to the left or right to check it.',opts:'Green or gray: balanced. Yellow: slightly out of balance. Red: badly out of balance. Balance that axis again',k:'unbalanced color'}]},
{n:'Control center',c:'screen',scr:'cc',what:'Swipe down from the home page.',items:[
 {id:'disp',n:'Display',at:'Control center',p:19,what:'Sets the auto-lock, the brightness while locked, and the rotation. With rotation on, the screen turns 180°.',k:'brightness flip rotate'},
 {id:'bt',n:'Bluetooth',at:'Control center',p:20,what:'Tap Connect to pair the gimbal with the camera. It can connect to one camera at a time.',k:'pair camera wireless'},
 {id:'fmend',n:'Focus Motor Endpoints',at:'Control center',p:19,what:'Here you calibrate the focus motor.',k:'calibrate follow focus'},
 {id:'set',n:'Settings',at:'Control center',p:19,what:'Opens the system settings.',list:2,k:'system'}]},
{n:'System settings',c:'screen',scr:'other',what:'Open these with the nut icon in the control center.',items:[
 {id:'s-check',n:'Gimbal auto check, auto lock, parameter restoration',at:'Settings',p:19,what:'The manual names these three without more detail. With auto lock you set the automatic axis locks.',k:'reset default'},
 {id:'s-z',n:'Z-axis Indicator',at:'Settings',p:19,what:'Shows or hides the bar on the home page.',v:['On','Off'],def:'On'},
 {id:'s-push',n:'Push Mode',at:'Settings',p:19,what:'Lets you turn the tilt and pan axis by hand.',v:['On','Off'],k:'manual hand'},
 {id:'s-orbit',n:'Orbit Follow',at:'Settings',p:19,what:'Smoother movement when you walk in an arc around the subject.',v:['On','Off'],k:'arc circle'},
 {id:'s-horiz',n:'Horiz Calibration',at:'Settings',p:20,what:'Use this when the camera is not level or when an axis drifts. You can do it automatically or by hand.',k:'horizon level tilted drift'},
 {id:'s-port',n:'Camera Control Port Settings',at:'Settings',p:20,what:'When on, the camera control port (USB-C) controls the camera.',v:['On','Off']},
 {id:'s-selfie',n:'Disable Selfie',at:'Settings',p:20,what:'Prevents that you turn the camera to yourself by accident with the trigger.',v:['On','Off'],k:'180'},
 {id:'s-off',n:'Auto Off',at:'Settings',p:20,what:'The gimbal turns itself off after 10 minutes locked and not used.',v:['On','Off'],k:'power sleep'}]},
{n:'Gimbal settings',c:'screen',scr:'gs',what:'Swipe up from the home page. There are two pages.',items:[
 {id:'jspeed',n:'Joystick Speed',at:'Gimbal settings, page 1',p:20,what:'How fast the joystick turns the gimbal. The picture in the manual shows Med.'},
 {id:'jsmooth',n:'Joystick Smoothness',at:'Gimbal settings, page 1',p:20,what:'How softly the movement of the joystick starts and stops. The manual gives the name only. Its picture shows Med.'},
 {id:'dialf',n:'Dial Functions',at:'Gimbal settings, page 1',p:[16,20,31],what:'Chooses what the front dial does. By default it turns the focus. The picture shows the focus motor.',def:'focus',k:'focus zoom front dial'},
 {id:'dials',n:'Dial Settings',at:'Gimbal settings, page 1',p:20,what:'More settings for the front dial. The manual does not describe them.'},
 {id:'mbtn',n:'M Button',at:'Gimbal settings, page 2',scr:'gs2',p:[15,20],what:'Chooses what one press on the M button does. By default it takes a photo. C1 works on the Sony A7S3, A7M3 and ZV-1. Wireless Remote Fn1 works on the Nikon Z50 and Z6II.',opts:'Take a photo. C1/Fn1 Button Mapping. Lock/Unlock Screen',def:'take a photo',k:'custom c1 fn1'},
 {id:'torque',n:'Focus Motor Torque',at:'Gimbal settings, page 2',scr:'gs2',p:20,what:'How strongly the focus motor turns the lens. The picture in the manual shows Med.',k:'follow focus strength'},
 {id:'trigh',n:'Press & Hold Trigger',at:'Gimbal settings, page 2',scr:'gs2',p:[16,20],what:'Chooses what the trigger does while you hold it.',v:['Lock mode','FPV mode'],def:'Lock mode'}]},
{n:'Create screen',c:'screen',scr:'other',what:'Swipe left from the home page.',items:[
 {id:'c-tl',n:'Timelapse',at:'Create',p:20,what:'The manual only gives the name.'},{id:'c-tr',n:'Track',at:'Create',p:20,what:'The manual only gives the name.'},{id:'c-pa',n:'Panorama',at:'Create',p:20,what:'The manual only gives the name.'}]},
{n:'ActiveTrack',c:'module',scr:'other',what:'Swipe right from the home page, with the Enhanced Intelligent Tracking Module on the gimbal.',items:[
 {id:'t-start',n:'Choose a subject on the screen',at:'ActiveTrack view',p:31,what:'Subjects get a gray box. Tap a box to track that subject, or drag a box around something yourself. With Dial Functions on Focus Motor and no focus motor connected, the front dial goes from one subject to the next.',k:'follow face person'},
 {id:'t-comp',n:'Composition',at:'ActiveTrack settings',p:[27,28],what:'What happens with the picture when tracking starts.',v:['Keep Current Framing','Center Tracking Subject'],exp:{'Keep Current Framing':'Keeps the picture as it is. You can change it with the joystick during tracking.','Center Tracking Subject':'Puts the subject in the middle of the ActiveTrack view. Use the joystick if it is not in the middle of the camera picture.'}},
 {id:'t-speed',n:'ActiveTrack Speed',at:'ActiveTrack settings',p:28,what:'How fast the gimbal follows the subject.',v:['Slow','Medium','Fast'],exp:{Slow:'Smooth tracking, for live streaming.',Medium:'For moving along with the subject.',Fast:'For circling close by, or a lot of movement.'}},
 {id:'t-cal',n:'Image Calibration',at:'ActiveTrack settings',p:28,what:'Use this when the middle of the ActiveTrack view is not the middle of the camera picture. Move the joystick left or right until they match.'},
 {id:'t-gest',n:'Gestures',at:'In front of the module',p:[29,30],what:'One gesture starts and stops tracking, one changes the composition, and one starts a countdown for a photo or recording. Stand 1 to 3 m from the lens. The manual shows the gestures as small pictures. You can change them in the ActiveTrack settings.',k:'hand sign'}]},
{n:'Buttons',c:'power',scr:'btn',what:'What the buttons on the gimbal do.',items:[
 {id:'b-on',n:'Power button: press and hold',at:'Gimbal',p:[13,15],what:'Turns the gimbal on or off. The drawing on page 13 shows 2 seconds.'},
 {id:'b-sleep',n:'Power button: press once',at:'Gimbal on',p:15,what:'Sleep mode on or off. The three axes lock by themselves.'},
 {id:'b-m',n:'M button: press once',at:'Gimbal on',p:15,what:'Takes a photo. You can choose another function on the screen.'},
 {id:'b-sport',n:'M button: press and hold',at:'Gimbal on',p:15,what:'Sport Mode until you let go. The gimbal follows much faster, for sudden and fast movement.'},
 {id:'b-sport2',n:'M button: hold, and press the trigger twice',at:'Gimbal on',p:15,what:'Keeps Sport Mode on. Do it again to leave Sport Mode.'},
 {id:'b-cal',n:'M button and trigger: hold both',at:'Gimbal on',p:14,what:'Starts the automatic calibration of the motors.'},
 {id:'b-rec',n:'Camera control button',at:'Camera connected',p:15,what:'Press halfway for autofocus, press once to start or stop recording, and hold to take a photo.'},
 {id:'b-t0',n:'Trigger: press and hold',at:'Gimbal on',p:16,what:'Lock mode until you let go. The gimbal does not react to the grip. On the screen you can change this to FPV mode.'},
 {id:'b-t2',n:'Trigger: press twice',at:'Gimbal on',p:16,what:'Turns the camera back to the center.'},
 {id:'b-t3',n:'Trigger: press three times',at:'Gimbal on',p:16,what:'Turns the gimbal 180°, so that the camera points at you.'},
 {id:'b-t1',n:'Trigger: press once',at:'With the tracking module',p:29,what:'Starts or stops ActiveTrack.'}]},
{n:'Lights',c:'ringled',scr:'btn',what:'The ring light and the status indicator of the tracking module show the same.',items:[
 {id:'l-ring',n:'Lights of the tracking module',at:'Tracking module',p:[26,27,30],what:'Shows what ActiveTrack is doing.',opts:'Solid red: ActiveTrack off (sleep mode), or the subject is lost. Solid green: tracking. Blinks green: subject lost for a moment. Solid yellow: you are changing the composition. Blinks yellow: countdown for a photo or recording, 3 seconds'},
 {id:'l-fw',n:'Status indicator during an update',at:'Tracking module',p:32,what:'During a firmware update it blinks red and green in turn. Solid red means that the update is done.'}]}]};
