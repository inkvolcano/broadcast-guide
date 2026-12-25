/* The touchscreen and the buttons of the RS 4. All of it from the user manual v1.0; p = page.
 scr = the page of the screen; other = the manual describes the screen in words only; btn = a button.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',title:'Touchscreen',tabs:[
{n:'Home',c:'screen',scr:'home',what:'The first page. Swipe down for the control center, up for the gimbal settings, left for the create screen.',items:[
 {id:'status',n:'Status bar',at:'Home, top',p:28,what:'Shows the connection of the gimbal and the battery level.'},
 {id:'cal',n:'Auto Tune',at:'Home',p:[24,28],what:'Tunes the motors to your camera. It shows three values, one for the stiffness of each axis. Tap Start Calibration. Do this when the balance icon turns red after you change the lens, the camera or the focal length, or when the gimbal shakes for no reason. Put the gimbal on a steady flat surface and do not move it. Shaking and sounds are normal.',opts:'Gimbal not stable enough: raise the stiffness. Gimbal starts to shake: lower the stiffness',k:'auto calibration motor strength vibration'},
 {id:'mode',n:'Gimbal Follow Mode',at:'Home',p:[28,33,34],what:'Chooses which axes follow the grip. You switch between PF, PTF and FPV with the switch on the side. On the screen you can change FPV to 3D Roll 360 or Custom. The manual draws this tile with Roll.',v:['PF','PTF','FPV','Custom','3D Roll 360'],exp:{PF:'Pan follow. Only the pan axis follows the grip. For walk-through shots, arc shots or moving from left to right.',PTF:'Pan and tilt follow. For moving on a slant.',FPV:'Pan, tilt and roll follow. For rotating the camera.',Custom:'You choose per axis if it follows. For smooth tracking shots and quick reactions. With all three axes off, the gimbal is in Lock mode. DJI advises that for filming from a vehicle.','3D Roll 360':'The tilt axis turns up 90° and the lens points straight up. Then the joystick turns the pan axis through 360°.'},k:'pan tilt roll lock custom'},
 {id:'speed',n:'Follow Speed',at:'Home',p:29,what:'Sets how fast the gimbal follows. For Custom, tap the icon at the top right of the screen. The manual draws this tile with Fast.',v:['Fast','Medium','Slow','Custom'],k:'slow medium quick'},
 {id:'balance',n:'Balance Status',at:'Home',p:28,what:'Shows if the camera is in balance. Tilt the gimbal 15° to the left or right to check it.',opts:'Green or gray: balanced. Yellow: slightly out of balance. Red: badly out of balance. Balance that axis again',k:'unbalanced color'}]},
{n:'Control center',c:'screen',scr:'cc',what:'Swipe down from the home page.',items:[
 {id:'disp',n:'Display',at:'Control center',p:29,what:'Sets the auto-lock, the brightness while locked, and the rotation. With rotation on, the screen turns 180°.',k:'brightness flip rotate'},
 {id:'bt',n:'Bluetooth',at:'Control center',p:[24,29],what:'Tap Connect to pair the gimbal with the camera. Some cameras, such as the BMPCC series, ask for a password. The icon turns blue when the camera is connected. The gimbal can connect to one camera at a time.',k:'pair camera wireless'},
 {id:'fmend',n:'Focus Motor Endpoints',at:'Control center',p:29,what:'Here you calibrate the focus motor. You can also set the endpoints by hand, or turn them off.',k:'calibrate follow focus'},
 {id:'set',n:'System Settings',at:'Control center',p:30,what:'Opens the system settings.',list:3,k:'system'}]},
{n:'Lock screen',c:'screen',scr:'lock',what:'The screen locks when you do not touch it for a while. Swipe up to unlock it.',items:[
 {id:'lockscr',n:'Lock screen',at:'Screen locked',p:29,what:'Shows the follow mode, and what the joystick does and how it moves. The picture in the manual shows FPV. You set the time in Display.',k:'locked unlock timeout'}]},
{n:'System settings',c:'screen',scr:'other',what:'Open these with the nut icon in the control center.',items:[
 {id:'s-selfie',n:'Disable Selfie',at:'System settings',p:30,what:'Prevents that you turn the camera to yourself by accident and spoil a recording.',v:['On','Off'],k:'180'},
 {id:'s-orbit',n:'Orbit Follow',at:'System settings',p:30,what:'Smoother movement when you shoot in an arc.',v:['On','Off'],k:'arc circle'},
 {id:'s-lock',n:'Auto Lock',at:'System settings',p:30,what:'Chooses if the axes lock by themselves, and how they move when you turn the gimbal on or off or use sleep mode.',k:'axis fold'},
 {id:'s-silent',n:'Silent Mode',at:'System settings',p:30,what:'Turns the sounds off. You still hear the automatic calibration and the axis locks.',v:['On','Off'],k:'beep mute'},
 {id:'s-push',n:'Push Mode',at:'System settings',p:30,what:'Lets you turn the tilt and pan axis by hand.',v:['On','Off'],k:'manual hand'},
 {id:'s-horiz',n:'Horiz Calibration',at:'System settings',p:30,what:'Use this when the camera is not level or when an axis drifts. Try the horizontal or the manual calibration. Still not level: do the manual calibration again.',k:'horizon level tilted drift'},
 {id:'s-check',n:'Gimbal Auto Check',at:'System settings',p:30,what:'Checks the hardware of the gimbal. If there is an error, tap it for details and solutions.',k:'error test fault'},
 {id:'s-reset',n:'Restore Parameters',at:'System settings',p:30,what:'Resets the joystick mode, the follow mode, the button function and the Bluetooth password.',k:'reset default factory'},
 {id:'s-lang',n:'Language',at:'System settings',p:[30,52],what:'Eleven languages.',opts:'English. Simplified Chinese. Traditional Chinese. German. French. Korean. Japanese. Spanish. Portuguese (Brazil). Russian. Thai',k:'taal'},
 {id:'s-info',n:'Device Info',at:'System settings',p:30,what:'Shows the serial number, the name and the password of the gimbal.',k:'serial number password'},
 {id:'s-fw',n:'Firmware Version',at:'System settings',p:30,what:'Shows the firmware version of the gimbal and the accessories. You update with the Ronin app.',k:'update software'},
 {id:'s-comp',n:'Compliance Info',at:'System settings',p:30,what:'Shows the approvals of the gimbal.'}]},
{n:'Gimbal settings',c:'screen',scr:'gs',what:'Swipe up from the home page. There are two pages.',items:[
 {id:'jspeed',n:'Joystick Speed',at:'Gimbal settings, page 1',p:31,what:'How fast the joystick turns the gimbal. For Custom, tap the icon at the top right. The picture in the manual shows Med.',v:['Fast','Medium','Slow','Custom']},
 {id:'jsmooth',n:'Joystick Smoothness',at:'Gimbal settings, page 1',p:31,what:'How directly the gimbal reacts to the joystick. The lower the value, the more directly. The picture in the manual shows Med.'},
 {id:'dialf',n:'Dial Functions',at:'Gimbal settings, page 1',p:[26,31],what:'Chooses what the front dial does.',v:['Focus motor','Bluetooth (cable-driven) focus','ISO','Aperture','Shutter speed','Roll axis','Pan axis','Tilt axis'],def:'Focus motor',k:'focus front dial'},
 {id:'dials',n:'Dial Settings',at:'Gimbal settings, page 1',p:31,what:'Sets how fast the front dial reacts, and can turn its direction around.',k:'reverse speed'},
 {id:'mbtn',n:'M Button',at:'Gimbal settings, page 2',scr:'gs2',p:[25,31],what:'Chooses what one press on the M button does. The C1/Fn1 choice works on the Sony A7S3, A7M3 and ZV-1 and the Nikon Z50 and Z6II, with the camera connected by Bluetooth. Set the C1 or Fn1 button in the camera too.',v:['Take a photo','C1/Fn1 Button Mapping'],def:'Take a photo',k:'custom c1 fn1'},
 {id:'torque',n:'Focus Motor Torque',at:'Gimbal settings, page 2',scr:'gs2',p:31,what:'How strongly the focus motor turns the lens. The picture in the manual shows Med.',v:['High','Medium','Low'],k:'follow focus strength'},
 {id:'trigh',n:'Press & Hold Trigger',at:'Gimbal settings, page 2',scr:'gs2',p:[26,31],what:'Chooses what the trigger does while you hold it.',v:['Lock mode','FPV mode'],def:'Lock mode'}]},
{n:'Create screen',c:'screen',scr:'create',what:'Swipe left from the home page.',items:[
 {id:'c-tl',n:'Timelapse',at:'Create',p:32,what:'The gimbal takes a photo at a set interval and stops by itself. You set the duration, the interval and the frame rate. With Motionlapse the camera moves between up to five waypoints.',k:'motionlapse interval'},
 {id:'c-tr',n:'Track',at:'Create',p:32,what:'Films a move past up to 10 waypoints. Move the gimbal by hand or with the joystick and tap + for each one. Duration is the time to the next waypoint. Stay time is how long the gimbal waits there.',k:'waypoint move'},
 {id:'c-pa',n:'Panorama',at:'Create',p:32,what:'Takes a series of photos that you join on a computer. The time between photos must be one second longer than the shutter time.',v:['3x3','180°','720 VR','Custom'],exp:{'3x3':'Takes the photos in the set range.','180°':'Takes the photos in the set range.','720 VR':'Set the sensor type, focal length, overlap and interval.',Custom:'Set the range, sensor type, focal length, overlap and interval.'},k:'stitch vr'}]},
{n:'Buttons',c:'power',scr:'btn',what:'What the buttons on the gimbal do.',items:[
 {id:'b-on',n:'Power button: press and hold',at:'Gimbal',p:[24,25],what:'Turns the gimbal on or off. Page 24 says two seconds.'},
 {id:'b-sleep',n:'Power button: press once',at:'Gimbal on',p:25,what:'Sleep mode on or off. The three axes lock by themselves.'},
 {id:'b-m',n:'M button: press once',at:'Gimbal on',p:25,what:'Takes a photo. You can choose another function on the screen.'},
 {id:'b-sport',n:'M button: press and hold',at:'Gimbal on',p:25,what:'Sport Mode. The gimbal follows much faster, for sudden and fast movement.'},
 {id:'b-sport2',n:'M button: hold, and press the trigger twice',at:'Gimbal on',p:25,what:'Keeps Sport Mode on. Do it again to leave Sport Mode.'},
 {id:'b-cal',n:'M button and trigger: hold both',at:'Gimbal on',p:24,what:'Starts the automatic calibration of the motors.'},
 {id:'b-rec',n:'Camera control button',at:'Camera connected',p:25,what:'Press halfway for autofocus, press once to start or stop recording, and hold to take a photo.'},
 {id:'b-t0',n:'Trigger: press and hold',at:'Gimbal on',p:26,what:'Lock mode. The gimbal does not react to the grip. On the screen you can change this to FPV mode.'},
 {id:'b-t2',n:'Trigger: press twice',at:'Gimbal on',p:26,what:'Turns the camera back to the center.'},
 {id:'b-t3',n:'Trigger: press three times',at:'Gimbal on',p:26,what:'Turns the gimbal 180°, so that the camera points at you.'}]}]};
