/* The DJI Assistant app for the Ronin-M, from the user manual v1.4, pages 16 to 21. p = page, scr = the page of the app, v = choices the manual names. */
const MENUS={frame:'menu.html',title:'DJI Assistant app',tabs:[
{n:'Wizard',c:'led',scr:'wiz',what:'The settings you use most, on one page. Values are the ones in the pictures in the manual.',items:[
 {id:'wiz',n:'Wizard page',at:'Gimbal, Wizard',p:[16,17],what:'Has Auto Tune Stability, Live Data, Briefcase Mode, SmoothTrack and the speed of the sticks.'},
 {id:'atune',n:'Auto Tune Stability',at:'Wizard, or Gimbal, Motor',p:[16,18,24],what:'Sets the stiffness of each motor by itself, for the camera that is on the gimbal. Do it again after each change of lens or accessory.',k:'calibrate'},
 {id:'live',n:'Live Data',at:'Wizard, or Gimbal, Motor',p:17,what:'Power and angle of each motor. Power close to 0 is good. More than 10 often means bad balance. Angle is measured from the center.'},
 {id:'ctlspd',n:'Control Speed Adjustment',at:'Wizard',p:17,what:'The highest speed of pan and tilt, when a stick is pushed all the way.'}]},
{n:'Gimbal',c:'tiltm',scr:'gim',what:'Two pages: Motor and SmoothTrack.',items:[
 {id:'g-mot',n:'Motor',at:'Gimbal',scr:'gim',to:'mot',p:18,what:'How strongly the motors work.'},
 {id:'stiff',n:'Stiffness',at:'Gimbal, Motor',scr:'mot',p:[18,33],what:'How much power the motors use to hold the camera. As high as possible without vibration. An axis vibrates: lower it.',k:'shaking vibration'},
 {id:'trim',n:'Trim',at:'Gimbal, Motor',scr:'mot',p:[18,24],what:'A correction for each axis. The manual names it, but does not explain it.',k:'level horizon'},
 {id:'g-st',n:'SmoothTrack',at:'Gimbal',scr:'gim',to:'smt',p:17,what:'How the camera follows the handle bar.'},
 {id:'stmode',n:'SmoothTrack Mode',at:'Gimbal, SmoothTrack',scr:'smt',p:17,what:'The camera follows the handle bar smoothly. On or off for each axis: pan, tilt and roll.',k:'follow'},
 {id:'stadj',n:'SmoothTrack Adjustments',at:'Gimbal, SmoothTrack',scr:'smt',p:17,what:'Three values for each axis.',opts:'Speed: how fast the camera follows. Deadband: how much you can move before the camera follows. Accel: the manual does not explain it',k:'speed deadband acceleration'},
 {id:'sttest',n:'Test Speed',at:'Gimbal, SmoothTrack',scr:'smt',p:17,what:'Moves the camera to show the speed. Keep the space around the camera free.'}]},
{n:'Control',c:'rcright',scr:'ctl',what:'The remote control and the Thumb Controller.',items:[
 {id:'c-dead',n:'Deadband',at:'Control',scr:'ctl',to:'dead',p:18,what:'How far you must move a stick before the gimbal moves. Separate for the Thumb Controller and the remote operator.'},
 {id:'c-max',n:'Maximum Speed',at:'Control',scr:'ctl',to:'max',p:18,what:'The highest speed of the sticks. The first half of the stick reacts slowly, the last half faster.'},
 {id:'c-smo',n:'Smoothing',at:'Control',scr:'ctl',to:'smo',p:19,what:'How softly the camera stops when you let go of the stick. At 0 it stops at once.'},
 {id:'c-end',n:'Endpoint',at:'Control',scr:'ctl',to:'end',p:19,what:'How far the camera can turn to the left, right, up and down. 0 for pan means no end: it can turn round and round.',k:'limit range'},
 {id:'endt',n:'Test Endpoints',at:'Control, Endpoint',scr:'end',p:19,what:'Moves the camera to its endpoints. Keep the space around the camera free. With pan at 0, the pan axis does not move.'},
 {id:'c-chan',n:'Channels',at:'Control',scr:'ctl',to:'chan',p:[19,20],what:'Shows how the sticks move.'},
 {id:'chan',n:'Stick functions',at:'Control, Channels',scr:'chan',p:[19,20],what:'Choose which stick moves pan, tilt and roll. Each one can also be reversed (REV).',k:'reverse invert stick'},
 {id:'c-set',n:'Settings',at:'Control',scr:'ctl',to:'set',p:[19,20],what:'Priority and speeds.'},
 {id:'prio',n:'Controller Priority',at:'Control, Settings',scr:'set',p:19,what:'Which controller wins when both send at the same time.',v:['Remote Operator','Thumb Controller']},
 {id:'ptspd',n:'Pan/Tilt Remote Speed Adjustment',at:'Control, Settings',scr:'set',p:19,what:'One speed for pan and tilt together, or two separate ones.',v:['Combined','Independent']},
 {id:'speedpre',n:'Speed Toggle Presets',at:'Control, Settings',scr:'set',p:[19,20,30],what:'The SmoothTrack speeds of the FUNCTION switch: Fast, Normal and Slow. While the remote control is on, these are used in place of the SmoothTrack settings of the app.',k:'function switch'}]},
{n:'Viewer',c:'panm',scr:'view',what:'Live values of the gimbal.',items:[
 {id:'vdat',n:'Power and Angle',at:'Viewer',p:20,what:'Power and angle of each axis, as numbers and as a graph.',v:['Power','Angle']},
 {id:'vbat',n:'Voltage, Temperature, Time',at:'Viewer',p:20,what:'The voltage of the battery, the temperature of the electronics and how long the gimbal is on.'}]},
{n:'More',c:'batt',scr:'more',what:'Modes, calibration and default settings.',items:[
 {id:'brief',n:'Briefcase Mode',at:'More, or Wizard',p:[17,21],what:'On: tilt the gimbal 90° on the roll axis and it becomes slim, close to your body. Off: the roll axis follows when you tilt the gimbal far.',v:['On','Off']},
 {id:'mkill',n:'Motor Kill',at:'More',p:21,what:'Motors off while the gimbal stays on. Put the gimbal in its normal position before you turn the motors on again.',v:['On','Off']},
 {id:'rollc',n:'Roll Control',at:'More',p:21,what:'Off: the remote control and the Thumb Controller cannot move the roll axis.',v:['On','Off']},
 {id:'irec',n:'Internal Receiver',at:'More',p:21,what:'Off: the remote control and the Thumb Controller cannot move the gimbal. Only devices on the D-BUS or Lightbridge port can.',v:['On','Off'],k:'external receiver'},
 {id:'silent',n:'Silent Mode',at:'More',p:[21,24],what:'Less motor noise, for a quiet room. Sudden movements are then less steady. Otherwise leave it off.',v:['On','Off'],k:'noise quiet'},
 {id:'ccal',n:'Calibrate Center',at:'More',p:21,what:'When the pan axis is not at its center. Point the camera straight ahead with the remote control, tap this and tap Center to confirm. Then turn the gimbal off and on.',k:'pan center'},
 {id:'cal',n:'Calibrate System',at:'More',p:21,what:'Only when an axis drifts. Put the gimbal on the tuning stand, completely still. Do not pick it up until it is done.',k:'drift'},
 {id:'acct',n:'Accounts',at:'More',p:20,what:'The e-mail address you registered with.'},
 {id:'reset',n:'Restore Default Settings',at:'More',p:21,what:'Sets everything in the app back to the factory settings.',k:'factory reset'}]}]};
