/* The screen of the DJI Force Pro, from the user guide v1.0, pages 6 to 9. p = page, scr = the page of the screen, v = choices the manual names. */
const MENUS={frame:'menu.html',title:'Screen of the Force Pro',tabs:[
{n:'Main page',c:'screen',scr:'main',what:'What you see after you turn it on. Values are the ones in the picture in the manual, with a Ronin 2.',items:[
 {id:'gps',n:'GPS signal',at:'Main page',scr:'main',p:6,what:'The strength of the GPS signal.'},
 {id:'mmode',n:'Mounting Mode',at:'Main page',scr:'main',p:6,what:'How the gimbal is mounted, if the gimbal supports it. Change it with the button at the top left of the screen.',v:['Handheld','Car Mount','Aerial','Tripod']},
 {id:'plock',n:'Pan lock',at:'Main page',scr:'main',p:6,what:'The pan motor does not follow.'},
 {id:'mpause',n:'Motor pause',at:'Main page',scr:'main',p:6,what:'The motors of the gimbal are off.'},
 {id:'fmode',n:'Follow Mode',at:'Main page',scr:'main',p:6,what:'How the gimbal follows. Change it with the button at the top right of the screen. Choose Free when you use the Force Pro.',v:['Free','Follow','FPV','Recenter']},
 {id:'gbat',n:'Batteries of the Ronin 2',at:'Main page',scr:'main',p:6,what:'How many batteries the Ronin 2 uses now, one or two, and how full they are.'},
 {id:'sig',n:'Signal',at:'Main page',scr:'main',p:6,what:'The strength of the signal of the remote controller.'},
 {id:'cnote',n:'Compass notice',at:'Main page',scr:'main',p:6,what:'The compass needs a calibration.',k:'calibration'},
 {id:'fbat',n:'Battery of the Force Pro',at:'Main page',scr:'main',p:6,what:'How full the battery of the Force Pro is.'},
 {id:'axes',n:'Speed of the axes',at:'Main page',scr:'main',p:6,what:'The speed that you set with the three knobs. 65 gives 1:1.',k:'roll pan tilt'}]},
{n:'Force',c:'back',scr:'fb',what:'The settings of the Force Pro itself.',items:[
 {id:'f-basic',n:'Deadband and Smoothing',at:'Force, Basic',scr:'fb',p:7,what:'Set for each axis separately. Deadband changes how sensitively the gimbal reacts. Smoothing makes the movement softer and slower.',k:'pan tilt roll'},
 {id:'f-end',n:'Endpoints',at:'Force, Basic',scr:'fb',p:7,what:'How far an axis may turn, for example left and right for pan. The default for pan is 180°. That means no end: the gimbal can turn round and round.',k:'limit left right'},
 {id:'f-key',n:'Customize C1 and C2',at:'Force, Custom',scr:'fc',p:7,what:'The function of the two buttons. The manual names these: Pause, Recenter, Ronin 2 Pause and Control mode. Its picture shows Motor Kill and Mode.',k:'custom button'},
 {id:'f-sw',n:'Switch',at:'Force, Custom',scr:'fc',p:7,what:'The picture shows Ronin. The manual does not explain it. The release notes of 2021 use it to choose the Ronin 4D.',k:'gimbal ronin'},
 {id:'f-ctl',n:'Control mode',at:'Force, Custom',scr:'fc',p:7,what:'How your movement becomes a movement of the gimbal.',v:['Speed','Position'],opts:'Speed: the speed knob changes the ratio, Smoothing and Deadband work. Position: always 1:1, only the speed knob has an effect, on how sensitively the gimbal reacts'},
 {id:'f-rest',n:'Restore Force Setup',at:'Force, Custom',scr:'fc',p:7,what:'Puts the Force Pro back to its default settings.',k:'reset factory'},
 {id:'f-log',n:'Access Log File',at:'Force, More',scr:'fm',p:7,what:'The Force Pro keeps a log of its work. Open it only when DJI Support asks for it.'},
 {id:'f-comp',n:'Compass',at:'Force, More',scr:'fm',p:7,what:'If the compass gives errors: choose Calibrate and follow the screen.',k:'calibrate'},
 {id:'f-lang',n:'Language',at:'Force, More',scr:'fm',p:7,what:'The language of the screen.',v:['English','Chinese']},
 {id:'f-ab',n:'About',at:'Force, More',scr:'fm',p:7,what:'The serial number and the version of the firmware.',k:'serial version'}]},
{n:'Motor',c:'toggle',scr:'mb',what:'Settings of the motors of the gimbal.',items:[
 {id:'mo-basic',n:'Stiffness',at:'Motor, Basic',scr:'mb',p:8,what:'For pan, tilt and roll separately. Strength, Filter and Control can be set in the same way. The guide of the Ronin 2 explains them.',k:'strength filter control'},
 {id:'mo-read',n:'Power, Atti Err and Atti',at:'Motor, Basic',scr:'mb',p:8,what:'Three values for each axis. The manual does not explain them.'},
 {id:'mo-auto',n:'Auto tune',at:'Motor, Basic',scr:'mb',p:8,what:'Lets the gimbal find the values for the motors.'},
 {id:'mo-pos',n:'Set power-on position',at:'Motor, More',scr:'mm',p:8,what:'Sets the position of the gimbal at power-on.'},
 {id:'mo-trim',n:'Gimbal Trim',at:'Motor, More',scr:'mm',p:8,what:'Small corrections of the pan and the tilt axis.'},
 {id:'mo-bal',n:'Balance test',at:'Motor, More',scr:'mm',p:8,what:'Tests the balance of the three axes.'}]},
{n:'SmoothTrack',c:'toggle',scr:'st',what:'How the gimbal follows softly. Each axis has its own page.',items:[
 {id:'st-on',n:'SmoothTrack',at:'SmoothTrack, Pan',scr:'st',p:8,what:'On or off for this axis.',v:['ON','OFF']},
 {id:'st-push',n:'Push Pan',at:'SmoothTrack, Pan',scr:'st',p:8,what:'The picture shows it off. The manual does not explain it here.'},
 {id:'st-val',n:'Speed, Deadband, Accel',at:'SmoothTrack, Pan',scr:'st',p:8,what:'Three values for each axis.',k:'acceleration'}]},
{n:'Monitor',c:'toggle',scr:'mon',what:'Live information about the gimbal.',items:[
 {id:'mn-mot',n:'Motor',at:'Monitor',scr:'mon',p:[8, 9],what:'The power, angle and temperature of the motors. The picture shows the angle.',k:'power angle temperature'},
 {id:'mn-dev',n:'Device',at:'Monitor',scr:'no',p:9,what:'Shows if the connection with other devices works.'},
 {id:'mn-log',n:'Log',at:'Monitor',scr:'no',p:9,what:'Shows what is not normal in the state of the gimbal.',k:'errors'}]},
{n:'Settings',c:'toggle',scr:'sg',what:'Settings of the gimbal system.',items:[
 {id:'cal',n:'Calibrate System',at:'Settings, General',scr:'sg',p:9,what:'Calibrates the system. The manual gives no steps.'},
 {id:'bind',n:'Bind Remote',at:'Settings, General',scr:'sg',p:[6, 9],what:'Links the Force Pro without a cable. On p. 6 the manual calls it Linking. Start it, then hold the link button on the receiver for two seconds.',k:'pair link'},
 {id:'freq',n:'Remote Freq.',at:'Settings, General',scr:'sg',p:9,what:'The radio band of the connection. The picture shows 2.4Hz; the band is 2.4 GHz.',k:'frequency'},
 {id:'axm',n:'Axis Mode',at:'Settings, General',scr:'sg',p:9,what:'The working mode of the gimbal. The picture shows 3-axis.'},
 {id:'prof',n:'Profile',at:'Settings, More',scr:'no',p:9,what:'Saves your settings of the motors, or puts the defaults back.'}]},
{n:'Camera',c:'toggle',scr:'no',what:'For the camera on the gimbal, when a camera control cable is connected.',items:[
 {id:'camp',n:'Camera page',at:'Camera',scr:'no',p:9,what:'Starts and stops recording, and other settings that the camera supports. The release notes of 2019 name these for RED cameras: ISO, shutter angle, aperture, frame rate and white balance.',k:'record red iso'}]}]};
