/* The touchscreen and the buttons of the RS 2. All of it from the user manual v1.0; p = page. scr = the page of the screen; other = the manual describes it in words only; btn = a button.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',title:'Touchscreen',tabs:[
{n:'Home',c:'screen',scr:'home',what:'The first page. Swipe up for the joystick and front dial, down for image transmission, left for the system settings and right for the create screen.',items:[
 {id:'status',n:'Battery level',at:'Home, top right',p:16,what:'Shows how full the battery of the gimbal is. The icon changes when a normal or a quick charger is connected. The picture in the manual shows 100.'},
 {id:'cam',n:'Camera status',at:'Home, top left',p:16,what:'You see this icon when a camera control cable is connected.',k:'connected'},
 {id:'prof',n:'User profile',at:'Home, top left',p:[16,20,28],what:'Shows the user profile in use. You can save three. Change with one press on the M button. You set them in the Ronin app: follow mode, speed, deadband and push.',opts:'M1. M2. M3',k:'m1 m2 m3 preset'},
 {id:'cal',n:'Auto Tune',at:'Home',p:[16,27],what:'Tunes the motors to the weight of your camera. Do this after balancing, and every time you change the camera or the lens. Put the gimbal on a steady surface with the three axes unlocked. It takes about 15 to 30 seconds. With the lens-fastening strap on, you can turn on SuperSmooth first.',opts:'Stiffness too high: the gimbal may shake. Stiffness too low: it works less well',k:'auto calibration motor strength vibration supersmooth'},
 {id:'balance',n:'Balance Status',at:'Home',p:16,what:'Tap it to see if the camera is in balance.',k:'unbalanced'},
 {id:'mode',n:'Follow Mode',at:'Home',p:[17,20,30],what:'Chooses which axes follow the grip. The manual draws this tile with PTF.',v:['PF','PTF','FPV','3D Roll 360','Portrait','Custom'],exp:{PF:'Pan follow. Only the pan axis follows the grip.',PTF:'Pan and tilt follow.',FPV:'Pan, tilt and roll follow.','3D Roll 360':'Turns the camera round and round while you film. Works in flashlight mode, with the grip at any angle. Push the joystick left or right twice quickly and it goes on by itself.',Portrait:'For vertical pictures.',Custom:'You choose per axis if it follows.'},k:'pan tilt roll custom portrait vertical'},
 {id:'speed',n:'Follow Speed',at:'Home',p:17,what:'Sets how fast the gimbal follows. The manual draws this tile with Fast.',v:['Fast','Medium','Slow','Custom'],k:'slow medium quick'}]},
{n:'Joystick and dial',c:'screen',scr:'gs',what:'Swipe up from the home page.',items:[
 {id:'jspeed',n:'Joystick Speed',at:'Joystick and front dial settings',p:17,what:'How fast the joystick turns the gimbal.',v:['Fast','Medium','Slow','Custom']},
 {id:'jsmooth',n:'Joystick Smoothness',at:'Joystick and front dial settings',p:17,what:'How directly the gimbal reacts. The lower the value, the more directly. The picture in the manual shows High.'},
 {id:'dialf',n:'Dial Functions',at:'Joystick and front dial settings',p:[17,19],what:'Chooses what the front dial does.',v:['Focus motor','Focus','ISO','Aperture','Roll axis'],def:'Focus',k:'focus front dial'},
 {id:'dials',n:'Dial Speed',at:'Joystick and front dial settings',p:17,what:'Sets how fast the front dial reacts. The picture in the manual shows 30.',k:'speed'}]},
{n:'Image transmission',c:'cport',scr:'video',what:'Swipe down from the home page. This works after you mount the DJI Ronin RavenEye Image Transmission System.',items:[
 {id:'v-at',n:'ActiveTrack',at:'Image transmission screen',p:[17,30],what:'Keeps a subject in the middle of the picture. Choose the subject, then press the trigger once. Set the speed with the bar at the bottom of the screen.',opts:'Speed too high: the subject may be lost. Speed too low: the picture may be less steady. With a 24 mm lens, DJI recommends a speed of 20 (tested with a Sony α7 III). Wider lens: higher speed. Longer lens: lower speed',k:'tracking follow raveneye'}]},
{n:'System settings',c:'screen',scr:'sys',what:'Swipe left from the home page. The manual draws the first three lines.',items:[
 {id:'silent',n:'Silent Mode',at:'System settings',p:18,what:'Turns the sounds off, also the warning tone. The manual draws it on.',v:['On','Off'],k:'beep mute'},
 {id:'s-push',n:'Push Mode',at:'System settings',p:18,what:'Lets you turn the tilt and pan axis by hand.',k:'manual hand'},
 {id:'s-selfie',n:'Disable Selfie',at:'System settings',p:18,what:'Prevents that you turn the camera to yourself by accident and spoil a recording. Three presses on the trigger then do nothing. The manual draws it on.',v:['On','Off'],k:'180'},
 {id:'s-horiz',n:'Horiz Calibration',at:'System settings, more',scr:'other',p:18,what:'Use this when the camera is not level while the gimbal is steady. Still not level: use Tune Manually.',k:'horizon level tilted drift'},
 {id:'s-check',n:'Gimbal Auto Check',at:'System settings, more',scr:'other',p:18,what:'Checks the gimbal and shows its status.',k:'error test fault'},
 {id:'s-reset',n:'Restore Parameters',at:'System settings, more',scr:'other',p:18,what:'Sets the gimbal settings and the Bluetooth password back to the default.',k:'reset default factory'},
 {id:'s-lang',n:'Language',at:'System settings, more',scr:'other',p:18,what:'Eleven languages.',opts:'English. Simplified Chinese. Traditional Chinese. German. French. Korean. Japanese. Spanish. Brazilian Portuguese. Russian. Thai',k:'taal'},
 {id:'s-info',n:'Device Info',at:'System settings, more',scr:'other',p:18,what:'Shows information about the gimbal (IMU, GCU) and Bluetooth.'}]},
{n:'Create screen',c:'screen',scr:'create',what:'Swipe right from the home page.',items:[
 {id:'c-tl',n:'Timelapse',at:'Create',p:18,what:'The gimbal takes a photo at a set interval and stops by itself. You set the duration, the interval and the frame rate. With Motionlapse the camera moves between up to five waypoints.',k:'motionlapse interval'},
 {id:'c-tr',n:'Track',at:'Create',p:[18,19],what:'Films a move past up to 10 waypoints. Move the gimbal by hand or with the joystick and tap + for each one. Duration is the time to the next waypoint. Stay time is how long the gimbal waits there.',k:'waypoint move'},
 {id:'c-pa',n:'Panorama',at:'Create',p:19,what:'Takes a series of photos that you join on a computer. The time between photos must be one second longer than the shutter time.',v:['3x3','180°','Custom'],exp:{'3x3':'Takes the photos in the set range.','180°':'Takes the photos in the set range.',Custom:'Set the range, sensor type, focal length, overlap and interval.'},k:'stitch'},
 {id:'c-tt',n:'Time Tunnel',at:'Create',p:19,what:'A timelapse while the camera turns in 3D Roll 360. Set the interval, duration, frame rate, start angle and number of turns. Tap Start to begin. Tap Preview to see the progress.',k:'timelapse rotate roll 360'}]},
{n:'Buttons',c:'power',scr:'btn',what:'What the buttons on the gimbal do.',items:[
 {id:'b-on',n:'Power button: press and hold',at:'Gimbal',p:19,what:'Turns the gimbal on or off.'},
 {id:'b-lock',n:'Power button: press once',at:'Gimbal on',p:19,what:'Locks or unlocks the touchscreen.'},
 {id:'b-sleep',n:'Power button: press twice',at:'Gimbal on',p:[19,20],what:'Sleep mode on or off. The motors stop, the gimbal stays on.'},
 {id:'b-m',n:'M button: press once',at:'Gimbal on',p:20,what:'Chooses a user profile.'},
 {id:'b-m2',n:'M button: press twice quickly',at:'Gimbal on',p:20,what:'Portrait mode.'},
 {id:'b-m3',n:'M button: press three times',at:'Gimbal on',p:[20,31],what:'3D Roll 360 on or off. Push the joystick left or right twice to keep turning. Press the trigger twice or three times to stop.'},
 {id:'b-sport',n:'M button: press and hold',at:'Gimbal on',p:20,what:'Sport mode.'},
 {id:'b-sport2',n:'M button: hold, and press the trigger twice',at:'Gimbal on',p:20,what:'Keeps Sport mode on. Do it again to leave Sport mode.'},
 {id:'b-cal',n:'M button and trigger: hold both',at:'Gimbal on',p:[20,27],what:'Starts Auto Tune. Page 27 says to hold them for four seconds.'},
 {id:'b-rec',n:'Camera control button',at:'Camera connected by cable',p:19,what:'Press halfway for autofocus, press once to start or stop recording, and hold to take a photo.'},
 {id:'b-t0',n:'Trigger: press and hold',at:'Gimbal on',p:19,what:'Lock mode.'},
 {id:'b-t1',n:'Trigger: press once',at:'RavenEye connected',p:19,what:'Starts ActiveTrack.',k:'tracking'},
 {id:'b-t2',n:'Trigger: press twice',at:'Gimbal on',p:19,what:'Turns the camera back to the center.'},
 {id:'b-t3',n:'Trigger: press three times',at:'Gimbal on',p:19,what:'Turns the gimbal 180°, so that the camera points at you.'}]}]};
