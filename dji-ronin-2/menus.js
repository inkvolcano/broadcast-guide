/* The touch panel and its buttons on the Ronin 2. All of it from the user manual v1.2; p = page. scr = the page of the panel; other = the manual describes it in words only; btn = a button.
 v = choices the manual names. def = the default, only where the manual gives it. */
const MENUS={frame:'menu.html',title:'Touch panel',tabs:[
{n:'Motor',c:'screen',scr:'mb',what:'How strongly the motors work. The values are the ones in the picture in the manual.',items:[
 {id:'t-basic',n:'Motor, Basic',at:'Motor',p:23,what:'The page with the stiffness and Auto Tune. DJI recommends to start with Auto Tune.'},
 {id:'autotune',n:'Auto Tune',at:'Motor, Basic',p:23,to:'tl',what:'Sets the motors for the weight of your camera. First you choose a level. DJI recommends 60% for handheld, and 80% for Car Mount and Aerial.',k:'calibrate stiffness'},
 {id:'tunelev',n:'Tuning Level',at:'Motor, Basic, Auto Tune',scr:'tl',p:23,what:'The part of the greatest stiffness that Auto Tune uses. Example from the manual: with 8 kg, 100% is a stiffness of 50, so 60% is 30.',v:['100','90','80','70','60','50','40','30','20']},
 {id:'stiff',n:'Stiffness',at:'Motor, Basic',p:24,what:'How hard the motors work on each axis. An axis shakes: lower it, and leave some margin. Choose the mounting mode first. Reference for pan, tilt and roll:',opts:'No camera: 10, 6, 10. Up to 2 kg: 25, 20, 20. 2 to 4 kg: 35, 30, 30. 4 to 6 kg: 40, 40, 35. 6 to 8 kg: 45, 45, 40. 8 to 10 kg: 50, 50, 40. 10 to 12 kg: 55, 55, 45. 12 to 13.6 kg: 60, 55, 45',k:'vibration shaking'},
 {id:'power',n:'Power',at:'Motor, Basic',p:[23,26],what:'The power each motor uses. Close to 0 is good. More than 10 often means that the camera is not in balance.'},
 {id:'attierr',n:'Atti Err',at:'Motor, Basic',p:[23,24],what:'The attitude error: how far each axis is off. More than 1 is unusual. You can make it smaller with Strength.',k:'attitude error'},
 {id:'atti',n:'Atti',at:'Motor, Basic',p:23,what:'The manual shows this row, but does not explain it.',k:'attitude'},
 {id:'strength',n:'Strength',at:'Motor',scr:'other',p:24,what:'How fast the gimbal reacts to a change. DJI recommends to leave it alone. Too much makes the gimbal shaky.',def:'10 for all axes',k:'attitude error'},
 {id:'filter',n:'Filter',at:'Motor',scr:'other',p:24,what:'Lower it when the motors tremble fast and your hands go numb. Reference for pan, tilt and roll:',opts:'Up to 4 kg: 30, 45, 45. 4 to 6 kg: 30, 40, 40. 6 to 10 kg: 25, 35, 35. 10 to 12 kg: 20, 30, 30. 12 to 13.6 kg: 20, 25, 25',k:'vibration high frequency'},
 {id:'control',n:'Control',at:'Motor',scr:'other',p:24,what:'Raise it against slow shaking that you can see. When the shaking stays, lower it. DJI recommends to leave it alone.',def:'26 for pan, 28 for tilt and roll',k:'vibration low frequency'}]},
{n:'Motor, More',c:'screen',scr:'mm',what:'The second tab of the Motor page.',items:[
 {id:'ponpos',n:'Set power-on position',at:'Motor, More',p:25,what:'Saves the pan position in which the gimbal starts. Turn the camera to that position and press OK.',k:'start position'},
 {id:'trim',n:'Gimbal Trim',at:'Motor, More',p:25,what:'Small correction of the pan or tilt axis.',def:'0',k:'offset center'},
 {id:'baltest',n:'Balance test',at:'Motor, More',p:25,what:'The three axes turn by themselves to check the balance. Keep the space around the gimbal free. Do not use it in Recenter mode.',k:'balance check'}]},
{n:'SmoothTrack',c:'screen',scr:'st',what:'How the camera follows the grip in Follow mode. Each axis has its own settings.',items:[
 {id:'s-axis',n:'Pan, Tilt, Roll',at:'SmoothTrack',p:25,what:'Choose the axis you want to set.',v:['Pan','Tilt','Roll']},
 {id:'s-on',n:'SmoothTrack on or off',at:'SmoothTrack',p:25,what:'Chooses if this axis follows the grip.',v:['ON','OFF'],k:'follow'},
 {id:'s-push',n:'Push Pan, Push Tilt',at:'SmoothTrack',p:25,what:'Lets you turn the pan and tilt axis by hand while the gimbal is on.',v:['ON','OFF'],k:'by hand manual'},
 {id:'s-speed',n:'Speed',at:'SmoothTrack',p:25,what:'How fast the camera follows. The picture in the manual shows 20.'},
 {id:'s-dead',n:'Deadband',at:'SmoothTrack',p:25,what:'How far you can move the grip before the camera follows. The picture in the manual shows 5.'},
 {id:'s-acc',n:'Accel',at:'SmoothTrack',p:25,what:'How closely the camera follows the movement. The picture in the manual shows 20.',k:'acceleration'}]},
{n:'Monitor',c:'screen',scr:'mo',what:'Shows how the gimbal is doing.',items:[
 {id:'m-motor',n:'Monitor, Motor',at:'Monitor',p:26,what:'Shows the power, angle and temperature of the motors. The picture in the manual shows the angle.',v:['Power','Angle','Temperature'],k:'graph'},
 {id:'m-dev',n:'Monitor, Device',at:'Monitor',scr:'other',p:26,what:'Shows if other devices are connected, such as the remote controller, GPS, flight controller and DJI Focus.'},
 {id:'m-log',n:'Monitor, Log',at:'Monitor',scr:'other',p:26,what:'Shows messages when something is wrong with the gimbal.',k:'error warning'}]},
{n:'Remote, Motion',c:'rc',scr:'rm',what:'How the gimbal reacts to the remote controller. Pan, tilt and roll have their own settings.',items:[
 {id:'r-dead',n:'Deadband',at:'Remote, Motion',p:26,what:'The higher it is, the further you have to push the joystick before the camera moves. The picture in the manual shows 10.'},
 {id:'r-max',n:'Max Speed',at:'Remote, Motion',p:26,what:'The highest speed with the remote controller. The picture in the manual shows 50.'},
 {id:'r-smooth',n:'Smoothing',at:'Remote, Motion',p:26,what:'The higher it is, the softer the camera stops. With 0 it stops at once. The picture in the manual shows 15.'},
 {id:'r-end',n:'Endpoint, left and right',at:'Remote, Motion',p:27,what:'Limits how far the camera turns.',def:'180° for pan, which means no limit',k:'range limit'},
 {id:'r-test',n:'Test Endpoint',at:'Remote, Motion',p:27,what:'Turns the camera to the end points of pan and tilt. Keep the space around the camera free.'}]},
{n:'Remote, Channel',c:'rc',scr:'rc',what:'Which part of the remote controller moves which axis.',items:[
 {id:'r-ch',n:'Channels',at:'Remote, Channel',p:[26,27],what:'You can give pan, tilt and roll another channel, and turn the direction of each axis around. The bars show what the remote controller sends. In the manual channel 1 is roll, 2 is tilt and 3 is pan.',v:['Nor','Rev'],exp:{Nor:'The normal direction.',Rev:'The other way round.'},k:'reverse invert joystick'},
 {id:'r-spd',n:'Remote, Speed',at:'Remote, Speed',scr:'other',p:26,what:'One picture in the manual shows this tab. There is no explanation.'}]},
{n:'Settings',c:'screen',scr:'se',what:'Settings of the whole gimbal.',items:[
 {id:'g-cal',n:'Calibrate System',at:'Settings, General',p:27,what:'Use it only when an axis drifts. Put the gimbal on its grip, completely still. The camera must be able to point straight down. Wait until it is done.',k:'imu drift'},
 {id:'g-bind',n:'Bind Remote',at:'Settings, General',p:[27,34],what:'Connects a new remote controller. After you choose it, press C1, C2 and the record button together within 30 seconds, until you hear a long beep.',k:'pair connect'},
 {id:'g-freq',n:'Remote Freq.',at:'Settings, General',p:27,what:'The band of the remote controller. Change it when there is a lot of interference.',v:['2.4 GHz','5.8 GHz'],k:'frequency wifi'},
 {id:'g-spk',n:'Speaker',at:'Settings, General',p:27,what:'The beeps when you turn the gimbal on or off, and when something is wrong.',v:['ON','OFF'],k:'sound mute'},
 {id:'g-axis',n:'Axis Mode',at:'Settings, General',p:[27,36],what:'Pan Lock is for a Steadicam: the pan motor is off.',v:['3-axis','Pan Lock'],def:'3-axis',k:'steadicam pan lock'},
 {id:'g-prof',n:'Settings, Profile',at:'Settings, Profile',scr:'other',p:27,what:'Saves your motor settings, or goes back to the default settings.',k:'preset save reset'},
 {id:'g-more',n:'Settings, More',at:'Settings, More',scr:'other',p:28,what:'The other settings.',opts:'Access Log File: only when DJI Support asks for it. Password: shows the Bluetooth password, and you can change it. Joint Angle Calibration: when the gimbal does not hold its position, does not recenter, or drifts in Tripod mode. Pause the motors and lock the axes first. Language: English or Chinese. About: serial number and firmware version',k:'language password log about'},
 {id:'g-cam',n:'Camera page',at:'Camera',scr:'other',p:28,what:'Controls recording and other settings of the camera, when a camera control cable is connected.',k:'record'}]},
{n:'Top bar',c:'screen',scr:'mb',what:'The icons at the top of every page.',items:[
 {id:'top',n:'Icons, from left to right',at:'Top bar',p:[22,23],what:'They show the status of the gimbal.',opts:'Bluetooth: the Ronin 2 app is connected. Bars: signal of the remote controller. Satellite: GPS signal. Gimbal in a frame: the mounting mode. Crossed out: the motors are off. Lock with a ring: Pan Lock mode. Circle: the follow mode. Battery: how many batteries work, and the battery level',k:'status symbols battery bluetooth gps'}]},
{n:'Buttons',c:'panel',scr:'btn',what:'The buttons beside the touch panel.',items:[
 {id:'b-mount',n:'Mounting mode button',at:'Beside the touch panel',p:21,what:'Chooses how the gimbal is mounted.',v:['Handheld','Car Mount','Aerial','Tripod'],exp:{Handheld:'In the hand.','Car Mount':'On a car. Uses GPS and holds the camera more firmly.',Aerial:'On an aircraft with a DJI A3 flight controller.',Tripod:'Still shots or a cable cam.'}},
 {id:'b-follow',n:'Follow mode button',at:'Beside the touch panel',p:[21,22],what:'Chooses if the camera follows the grip.',v:['Free','Follow','FPV','Recenter'],exp:{Free:'The camera stays where it points.',Follow:'The chosen axes follow the grip, with your SmoothTrack settings.',FPV:'Follows all movement of the grip, roll too.',Recenter:'The pan axis turns back to the front.'}},
 {id:'b-back',n:'Back button',at:'Beside the touch panel',p:22,what:'Goes back to the previous menu. The manual has no picture of that menu. Use the list in this guide to open a page.'},
 {id:'b-tog',n:'Toggle button',at:'Beside the touch panel',p:22,what:'Goes to the next tab of the page.'},
 {id:'b-jog',n:'Jog wheel',at:'Beside the touch panel',p:22,what:'Turn it to choose an option.'},
 {id:'b-ok',n:'OK button',at:'Beside the touch panel',p:22,what:'Confirms the option.'},
 {id:'b-lock',n:'Lock button',at:'Beside the touch panel',p:22,what:'Locks the touch panel, so nobody changes a setting by accident.'},
 {id:'b-pause',n:'Motor pause button',at:'Beside the touch panel',p:22,what:'Turns the motors off while the gimbal stays on.'}]}]};
