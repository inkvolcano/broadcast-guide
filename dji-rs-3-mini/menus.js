/* The touchscreen and the buttons of the RS 3 Mini. All of it from the user manual v1.0; p = page.
 scr = the page of the screen; other = the manual describes the screen in words only; btn = a button.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',title:'Touchscreen',tabs:[
{n:'Home',c:'screen',scr:'home',what:'The first page. Swipe down for the control center and up for the gimbal settings.',items:[
 {id:'status',n:'Status bar',at:'Home, top',p:19,what:'Shows the user profile, the connection with the camera and the battery level of the gimbal.',opts:'M1, M2 or M3: the user profile. Camera: a camera control cable is connected. Camera with Bluetooth sign: connected by Bluetooth. Running figure: Sport Mode is on. Number with battery: battery level',k:'icons battery m1 m2 m3'},
 {id:'cal',n:'Auto Tune',at:'Home',p:[17,19],what:'Tunes the motors to the weight of your camera. Do this after balancing. Put the gimbal on a steady flat surface and do not move it. Shaking and sounds are normal. The page shows three values, one per axis, and you can also change them yourself.',opts:'Value too high: the gimbal may shake. Value too low: the gimbal works less well',k:'calibration motor stiffness vibration'},
 {id:'balance',n:'Balance Status',at:'Home',p:19,what:'Shows by color if the camera is in balance. For the pan axis, tilt the gimbal 15° to the left or right and look at the color. For the tilt axis, point the lens up with the joystick and look again.',opts:'Green: balanced. Yellow: slightly out of balance. Red: far out of balance, balance that axis again',k:'unbalanced color'},
 {id:'mode',n:'Follow Mode',at:'Home',p:[20,21],what:'Chooses which axes follow the grip. The manual draws this tile with PF.',v:['PF','PTF','FPV','Custom','3D Roll 360'],exp:{PF:'Pan follow. Only the pan axis follows the grip. For walk-through shots, arc shots or moving from left to right.',PTF:'Pan and tilt follow. For moving up and down or on a slant.',FPV:'Pan, tilt and roll follow. For rotating the camera or shooting from low down.',Custom:'You choose per axis if it follows. With all three axes off, the gimbal is in Lock mode.','3D Roll 360':'The tilt axis turns 90° and the lens points up. Push the joystick left or right to turn the camera through 360°. Push it twice quickly and it keeps turning by itself. Press the trigger two or three times to stop.'},k:'pan tilt roll lock custom vortex'},
 {id:'speed',n:'Follow Speed',at:'Home',p:21,what:'Sets how fast the gimbal follows the grip.',v:['Fast','Medium','Slow','Custom'],k:'quick sensitivity'}]},
{n:'Control center',c:'screen',scr:'cc',what:'Swipe down from the home page.',items:[
 {id:'lock',n:'Screen lock',at:'Control center',p:22,what:'Locks the touchscreen, so that you do not change something by accident. Slide up to unlock it.',k:'child touch block'},
 {id:'bt',n:'Bluetooth',at:'Control center',p:[17,22],what:'Connects the gimbal to the camera. Choose the camera and tap Connect. The icon turns blue when it works. The gimbal connects to one camera at a time.',k:'pair camera wireless'},
 {id:'silent',n:'Silent mode',at:'Control center',p:22,what:'Turns the sounds and the alert tone off. The sounds of the motors and the axis locks stay.',k:'beep mute sound'},
 {id:'set',n:'Settings',at:'Control center',p:23,what:'Opens the settings of the gimbal.',list:2,k:'system nut'}]},
{n:'Settings',c:'screen',scr:'other',what:'Open these with the nut icon in the control center.',items:[
 {id:'s-selfie',n:'Disable Selfie',at:'Settings',p:23,what:'When this is on, pressing the trigger three times does not turn the camera to you. So you do not spoil a recording by accident.',v:['On','Off'],k:'180'},
 {id:'s-orbit',n:'Orbit Follow',at:'Settings',p:23,what:'Smoother movement when you shoot in an arc.',v:['On','Off'],k:'arc circle'},
 {id:'s-push',n:'Push Mode',at:'Settings',p:23,what:'Lets you turn the tilt and pan axis by hand.',v:['On','Off'],k:'manual hand'},
 {id:'s-horiz',n:'Horizontal Calibration',at:'Settings',p:23,what:'Use this when the camera is not level while the gimbal stands still. If it does not help, use Tune Manually.',k:'horizon level tilted'},
 {id:'s-check',n:'Gimbal Auto Check',at:'Settings',p:23,what:'The gimbal checks itself and shows the state of its hardware.',k:'error test fault'},
 {id:'s-reset',n:'Restore Parameters',at:'Settings',p:23,what:'Puts the settings and the Bluetooth password back to the default.',k:'reset default factory'},
 {id:'s-lang',n:'Language',at:'Settings',p:[16,23],what:'Chooses the language of the screen. You also choose it when you turn the gimbal on for the first time.',v:['Chinese (Simplified)','English','Chinese (Traditional)','Japanese','Korean','French','German','Brazilian Portuguese','Spanish','Thai','Russian'],k:'taal'},
 {id:'s-info',n:'Device Info',at:'Settings',p:23,what:'Shows the serial number, the name and the password of the gimbal.',k:'sn password'},
 {id:'s-fw',n:'Firmware Version',at:'Settings',p:23,what:'Shows the firmware version. You update with the Ronin app.',k:'update software'},
 {id:'s-comp',n:'Compliance Info',at:'Settings',p:23,what:'Shows the compliance information.',k:'certification'}]},
{n:'Gimbal settings',c:'screen',scr:'gs',what:'Swipe up from the home page.',items:[
 {id:'jspeed',n:'Joystick Speed',at:'Gimbal settings',p:21,what:'How fast the joystick turns the gimbal. For your own value, tap the icon at the top right of that page. A larger value is faster.',v:['Fast','Medium','Slow','Custom']},
 {id:'jsmooth',n:'Joystick Smoothness',at:'Gimbal settings',p:21,what:'The lower the value, the more directly the gimbal reacts.'},
 {id:'dialf',n:'Dial Functions',at:'Gimbal settings',p:[18,21],what:'Chooses what the front dial does.',v:['Focus/zoom','ISO','Aperture','Shutter speed','Roll axis','Pan axis','Tilt axis'],def:'Focus/zoom',k:'focus front dial iris'},
 {id:'dials',n:'Dial Speed',at:'Gimbal settings',p:21,what:'Sets how fast and how smoothly the front dial works. A larger smoothness value is smoother. Reverse Dial turns the direction round. The picture in the manual shows 30.',k:'reverse direction'}]},
{n:'Buttons',c:'power',scr:'btn',what:'What the buttons on the gimbal do.',items:[
 {id:'b-on',n:'Power button: press and hold',at:'Gimbal',p:[16,18],what:'Turns the gimbal on or off. The drawing on page 16 says two seconds.'},
 {id:'b-lvl',n:'Power button: press, gimbal off',at:'Gimbal off',p:[5,18],what:'Shows the battery level on the screen.'},
 {id:'b-sleep',n:'Power button: press once or twice',at:'Gimbal on',p:18,what:'Sleep mode on or off.'},
 {id:'b-m',n:'M button: press once',at:'Gimbal on',p:[18,19,20],what:'Chooses a user profile, M1, M2 or M3. Page 20 says that it switches the follow mode.'},
 {id:'b-sport',n:'M button: press and hold',at:'Gimbal on',p:18,what:'Sport Mode. The gimbal follows much faster, for sudden and fast movement.'},
 {id:'b-sport2',n:'M button: hold, and press the trigger twice',at:'Gimbal on',p:18,what:'Keeps Sport Mode on. Do it again to leave Sport Mode.'},
 {id:'b-cal',n:'M button and trigger: hold both',at:'Gimbal on',p:18,what:'Starts Auto Tune.'},
 {id:'b-rec',n:'Camera control button',at:'Camera connected',p:18,what:'Press halfway for autofocus, press once to start or stop recording, and hold to take a photo.'},
 {id:'b-t0',n:'Trigger: press and hold',at:'Gimbal on',p:18,what:'Lock mode. The gimbal does not follow the grip. Tap the touchscreen while you hold it to stay in Lock mode. Then you can let go.'},
 {id:'b-t2',n:'Trigger: press twice',at:'Gimbal on',p:18,what:'Turns the camera back to the center.'},
 {id:'b-t3',n:'Trigger: press three times',at:'Gimbal on',p:18,what:'Turns the gimbal 180°, so that the camera points at you.'}]}]};
