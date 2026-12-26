/* The screen of the DJI Master Wheels, from the user guide v1.0, pages 13 to 15. p = page, scr = the page of the screen, v = choices the manual names. */
const MENUS={frame:'menu.html',title:'Screen of the Master Wheels',tabs:[
{n:'Main page',c:'screen',scr:'main',what:'What you see after you turn it on. Values are the ones in the picture in the manual.',items:[
 {id:'main',n:'Top line',at:'Main page',p:13,what:'From left to right: GPS signal, Mounting Mode, Follow Mode, and the number and level of the batteries of the Ronin 2. The manual does not explain the other two icons.'},
 {id:'mmode',n:'Mounting Mode',at:'Main page',scr:'main',p:13,what:'How the gimbal is mounted. Change it with the button at the top left of the screen.',v:['Handheld','Car Mount','Aerial','Tripod']},
 {id:'fmode',n:'Follow Mode',at:'Main page',scr:'main',p:13,what:'How the gimbal follows. Change it with the button at the top right of the screen.',v:['Free','Follow','FPV','Recenter']},
 {id:'m-sig',n:'Signal and battery',at:'Main page',scr:'main',p:13,what:'The second line: the strength of the signal of the remote controller, and the battery level of the Master Wheels.'},
 {id:'m-max',n:'Max Speed',at:'Main page',scr:'main',p:13,what:'The highest speed of each channel. You set it with the SPEED knob of each module.',k:'ch1 ch2 ch3'},
 {id:'m-smo',n:'Smoothing',at:'Main page',scr:'main',p:13,what:'The smoothing of each channel. You set it with the SMOOTH knob of each module.'},
 {id:'m-spd',n:'Speed',at:'Main page',scr:'main',p:13,what:'The speed of each axis at this moment.'}]},
{n:'Settings',c:'pback',scr:'set',what:'The settings of the Master Wheels. Open them with the Back button.',items:[
 {id:'set-basic',n:'Basic',at:'Settings',p:14,what:'Deadband, Max Speed, Smoothing and the endpoints, separately for pan, tilt and roll. The manual pictures the pan axis.'},
 {id:'endp',n:'Endpoints',at:'Settings, Basic',scr:'set',p:14,what:'How far an axis may turn, for example left and right for pan. The default for pan is 180°. That means no end: the gimbal can turn round and round.',k:'limit left right'},
 {id:'set-more',n:'More',at:'Settings',scr:'no',p:14,what:'The language (English or Chinese), the serial number and the version of the firmware.',k:'language version'}]},
{n:'Custom',c:'c1',scr:'cus',what:'What the C buttons and the wheels do.',items:[
 {id:'key',n:'Key',at:'Custom',p:14,what:'The function of the buttons C1, C2 and C3. The manual shows Null and Gimbal as examples and has no full list.'},
 {id:'chan',n:'Channel',at:'Custom',scr:'no',p:14,what:'Which module moves pan, tilt and roll. The modules can sit at any place on the base.',k:'assign axis'}]},
{n:'Gimbal',c:'ptog',scr:'no',what:'The settings of the gimbal itself. Open them with the Toggle button. The Ronin 2 manual explains them.',items:[
 {id:'g-mot',n:'Motor',at:'Gimbal settings',p:14,what:'Auto Tune, Stiffness, Strength, Filter and Control for each axis. Also the position at power on, a fine correction of pan or tilt, and a balance test.'},
 {id:'g-st',n:'SmoothTrack',at:'Gimbal settings',p:14,what:'How each axis follows. Pan, tilt and roll have their own settings.'},
 {id:'g-mon',n:'Monitor',at:'Gimbal settings',p:14,what:'Power, angle and temperature of the motors, and a log with problems of the gimbal.'},
 {id:'g-sys',n:'System Settings',at:'Gimbal settings',p:14,what:'Calibration, pairing, the Wi-Fi band and the working mode of the gimbal. You can save your motor settings or go back to the default ones.',k:'calibrate pair reset'},
 {id:'g-cam',n:'Camera',at:'Gimbal settings',p:15,what:'Recording and other camera settings, when a camera control cable is connected.'}]}]};
