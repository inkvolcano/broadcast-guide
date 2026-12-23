/* JVC RM-LP100 guide. Every explanation comes from the instructions B5A-1936-00 (printed page = PDF page) and JVC's firmware notes. */
{
const D='https://manuals.jvckenwood.com/download/files/',PDF=D+'B5A-1936-00.pdf',PH='https://www.adorama.com/images/Large/';
const knob='WB R/B, AE LEVEL, SPEED, SHUTTER, GAIN, IRIS, FOCUS, DETAIL',user='EXPOSURE, WHITE BALANCE, AWB TRIGGER, FOCUS (AUTO/MANU), STREAMING, REC';
const pick='Tap its tile on the touch screen, pick a function and tap ENTER.';
const controls=[
{id:'f1',n:'F1 knob',label:'F1',g:'top',what:'Turns a camera setting up or down. You choose which one.',spec:[['Factory setting','AE LEVEL'],['Can do',knob]],use:pick,p:[8,9,12],k:'brightness gain shutter iris assign function',go:'assign:0'},
{id:'f2',n:'F2 knob',label:'F2',g:'top',what:'A second knob that you can give a function.',spec:[['Factory setting','SPEED'],['Can do',knob]],use:pick,p:[8,9,12],k:'pan tilt speed assign function',go:'assign:1'},
{id:'user1',n:'USER1 button',label:'USER1',g:'top',what:'Switches a camera function. You choose which one.',spec:[['Factory setting','EXPOSURE'],['Can do',user]],use:'Tap USER1 on the touch screen, pick a function and tap ENTER.',p:[8,9,12],k:'exposure record rec stream assign',go:'assign:3'},
{id:'user2',n:'USER2 button',label:'USER2',g:'top',what:'A second button that you can give a function. It also closes the adjustment of the touch panel.',spec:[['Factory setting','FOCUS'],['Can do',user]],p:[8,9,12,18],k:'focus auto manual record rec stream assign',go:'assign:4'},
{id:'zoom',n:'Zoom lever',label:'W T',g:'top',what:'Zooms the camera. Push further to zoom faster.',pos:[['T','Zoom in, the subject gets larger'],['W','Zoom out, the subject gets smaller']],p:[8,11],k:'zoom in out tele wide closer'},
{id:'panel',n:'Operation panel',g:'top',what:'The touch screen. You pick cameras and positions here, and change what the knobs and buttons do.',use:'Try the working copy below. This screen follows it.',warn:'Do not press it with a sharp object.',p:[7,8,9],k:'touchscreen display lcd menu screen',go:'home'},
{id:'lever',n:'Control lever (F3)',label:'F3',g:'top',what:'Moves the camera. Tilt it further to move faster. Turning the knob does the function that you gave to F3.',pos:[['Left or right','Pan'],['Up or down','Tilt'],['Turn','F3 function: NONE (factory), ZOOM, IRIS or FOCUS']],use:'If the camera does not move, check PT ACTIVE on the touch screen.',warn:'Do not lift the controller by the lever.',p:[7,8,9,11,12],k:'joystick pan tilt move',go:'assign:2'},
{id:'focus',n:'Focus knob and push auto button',g:'top',what:'Focuses by hand. Press it to focus once automatically.',pos:[['Counterclockwise','Focus on near objects'],['Clockwise','Focus on distant objects'],['Press','Focus once automatically']],use:'Set FOCUS to MANUAL first, with USER1 or USER2.',p:[8,11],k:'sharp blurry autofocus one push',go:'assign:4'},
{id:'alarm',n:'ALARM lamp',label:'ALARM',g:'top',what:'Lights red when an alarm is active. It also lights for about 10 seconds while the controller starts.',p:[8,10],k:'red light error warning'},
{id:'power',n:'POWER lamp',label:'POWER',g:'top',what:'Lights green while the power is on.',p:[8,10],k:'green light on'},
{id:'switch',n:'Power switch',label:'POWER',g:'rear',what:'Turns the controller on and off.',use:'After about 10 seconds the home screen appears. If the screen does not react, switch off and on again.',p:[8,10,22],k:'on off start restart frozen'},
{id:'clamp',n:'Wire clamp',g:'rear',what:'Holds the cable of the AC adapter, so it cannot slip out. It comes with the controller and is fixed with an M3 screw.',p:[6,8],k:'cable holder strain relief'},
{id:'dc',n:'DC 12V terminal',label:'DC 12V',g:'rear',what:'For the AC adapter that comes with the controller.',spec:[['Power','12 V DC, 0.6 A']],p:[8,23],k:'power supply adapter'},
{id:'lan',n:'LAN terminal',label:'LAN',g:'rear',what:'Connects to the network with the cameras, through a hub. Up to 100 cameras can be connected.',spec:[['Type','10BASE-T or 100BASE-TX'],['Factory address','192.168.0.2']],p:[8,20,22,23],k:'ethernet network ip rj45',go:'controller'},
{id:'service',n:'SERVICE terminal',label:'SERVICE',g:'rear',what:'For servicing, and for a USB stick with the settings of the controller.',use:'Format the stick as FAT32 or FAT16 first. Then use Import or Export in SETTINGS, Function.',p:[8,15],k:'usb stick backup save settings',go:'function'},
{id:'tally',n:'TALLY terminal',label:'TALLY',g:'rear',what:'Takes tally signals in and sends them out for cameras 1 to 5 of camera group 1.',spec:[['Connector','D-sub, 9 pins'],['Pins 1, 2, 3','INPUT-1, 2, 3'],['Pin 4','INPUT-4 or OUTPUT-5'],['Pin 5','INPUT-5 or OUTPUT-4'],['Pin 6','GND'],['Pins 7, 8, 9','OUTPUT-1, 2, 3'],['Input','A contact that closes to GND'],['Output','At most 24 V DC and 50 mA']],warn:'Turn the power off before you plug in or unplug this connector.',p:[8,21,23],k:'red light on air gpio'},
{id:'setting',n:'SETTING switches',label:'SETTING 1 to 8',g:'rear',what:'Switches 1 to 4 decide what tally pins 4 and 5 do. Switches 5 to 8 are for servicing only.',pos:[['1 to ON','Pin 4 is INPUT-4'],['4 to ON','Pin 4 is OUTPUT-5'],['2 to ON','Pin 5 is INPUT-5'],['3 to ON','Pin 5 is OUTPUT-4']],use:'Down is ON.',p:[8,21],k:'dip switch tally input output'},
{id:'serial',n:'SERIAL terminal',label:'SERIAL',g:'rear',what:'Not used.',p:[8],k:'rs-232 rs-422 rj45'},
{id:'rating',n:'Rating label',g:'under',what:'Shows the electrical data of the controller.',p:[4,8]},
{id:'mac',n:'MAC address label',g:'under',what:'Shows the network hardware address of the controller. The CONTROLLER screen shows it too.',p:[8,18],k:'network address',go:'controller'}
];
Guide({
 title:'JVC RM-LP100',maker:'JVC',intro:'Desktop controller with a touch screen and a lever for JVC remote cameras, up to 100 in one network.',example:'store a position',
 manual:{url:PDF,name:'JVC RM-LP100 instructions (PDF)',date:'B5A-1936-00, 24 pages',page:p=>PDF+'#page='+p,note:'The PDF comes from JVC.'},
 sources:[{n:'Firmware V0310 notes: which cameras work, and what works with each (B5A-4361-00)',url:D+'B5A-4361-00.pdf'},{n:'Firmware V0323 notes: tracking (B5A-4601-00)',url:D+'B5A-4601-00.pdf'},{n:'Product photo, front (shape, colours and print only)',url:PH+'jvrmlp100.jpg'},{n:'Product photo, rear (shape, colours and print only)',url:PH+'jvrmlp100_1.jpg'}],
 modelNote:'The model is built from the dimension drawing on page 23 of the manual (350 x 177 x 62 mm, 110 mm with the lever). The controls follow the drawings on page 8.',
 dist:21,center:[0,0,0],floor:-1.5,
 views:{
  start:{n:'Three-quarter',az:-24,el:36,d:21,t:[0,-.2,0]},top:{n:'Top',az:0,el:80,d:20,t:[0,0,0]},front:{n:'Front',az:0,el:8,d:20,t:[0,.4,0]},side:{n:'Side',az:90,el:0,d:13,t:[0,.4,0]},left:{n:'Knobs',az:-8,el:55,d:7.5,t:[-4.3,.4,.3]},right:{n:'Lever',az:14,el:42,d:8.5,t:[4,.6,.2]},rear:{n:'Rear',az:180,el:6,d:20,t:[0,.2,0]},ports:{n:'Connectors',az:180,el:6,d:8,t:[-.4,-.6,-2.9]},bottom:{n:'Underside',az:0,el:-80,d:20,t:[0,0,0]}},
 extras:[{id:'clamp',n:'Wire clamp',on:true}],
 groups:[{id:'top',n:'Controls',zoom:6},{id:'rear',n:'Rear panel',zoom:5},{id:'under',n:'Underside',zoom:9}],
 controls,
 menus:{frame:'menu.html',title:'Touch screen',intro:'A working copy of the touch screen. It follows the pictures in the manual. Every setting below opens its screen.',tabs:menuTabs()},
 tasks:[
  {n:'Connect the cameras to the controller',say:'register camera, add camera, find camera, camera toevoegen, network setup',steps:['Tap SETTINGS on the home screen.','Tap Network.','Tap CAMERA REGISTRATION.','Tap AUTO.','When it shows Completed, tap CLOSE.'],c:['panel','lan'],go:'camreg',p:[10,20]},
  {n:'Pick a camera',say:'select camera, switch camera, change camera, camera kiezen',steps:['Tap the CAM Group tab and tap the number of the group.','Tap the number of the camera.'],c:['panel'],go:'tab:CAM Group',p:[11]},
  {n:'Store a camera position',say:'save preset, store preset, preset opslaan, positie opslaan',steps:['Tap STORE on the home screen.','Tap the Position Group tab and tap a group number.','Tap the Position tab.','Tap the number and tap ENTER.'],c:['panel'],go:'mode:STORE',p:[12]},
  {n:'Go to a stored position',say:'recall preset, call preset, preset oproepen',steps:['Tap the Position Group tab and tap a group number.','Tap the Position tab and tap the number.'],c:['panel'],go:'mode:VIEW',p:[12]},
  {n:'Delete a stored position',say:'erase preset, remove preset, preset wissen',steps:['Tap DELETE on the home screen.','Tap the Position Group tab and tap a group number.','Tap the Position tab.','Tap the number and tap ENTER.'],c:['panel'],go:'mode:DELETE',p:[12]},
  {n:'Change what a knob or button does',say:'assign function, customize knob, F1, F2, USER1, knop instellen',steps:['Tap the tile of the knob or button on the touch screen.','Tap a function.','Tap ENTER.'],c:['f1','f2','lever','user1','user2'],go:'assign:0',p:[12]},
  {n:'Set the gain by hand',say:'lower gain, raise gain, less gain, more gain, gain verlagen',steps:['Tap USER1 on the touch screen, pick EXPOSURE and tap ENTER.','Tap USER1 until it shows MANUAL.','Tap F1, pick GAIN and tap ENTER.','Turn the F1 knob.'],c:['f1','user1'],go:'set:EXPOSURE',p:[12,14]},
  {n:'Set the iris by hand',say:'open iris, close iris, aperture, diafragma',steps:['Tap USER1 on the touch screen, pick EXPOSURE and tap ENTER.','Tap USER1 until it shows IRIS or MANUAL.','Tap F1, pick IRIS and tap ENTER.','Turn the F1 knob.'],c:['f1','user1'],go:'assign:0',p:[13]},
  {n:'Set the white balance',say:'awb, colour, witbalans, color temperature',steps:['Tap USER1 on the touch screen, pick WHITE BALANCE and tap ENTER.','Tap USER1 until it shows the mode you want.','With AWB, tap AWB TRIGGER to measure it.','With MANUAL, turn F1 for red and F2 for blue.'],c:['user1','user2','f1','f2'],go:'set:WHITE BALANCE',p:[13]},
  {n:'Record on the camera',say:'start recording, stop recording, opnemen',steps:['Tap USER1 on the touch screen, pick REC and tap ENTER.','Tap USER1 to start recording.','Tap USER1 again to stop.'],c:['user1'],go:'assign:3',p:[11]},
  {n:'Go back to the factory settings',say:'reset, default, fabrieksinstellingen',steps:['Tap SETTINGS, then Function.','Tap Default Setting, so it turns yellow.','Tap ENTER.','Switch the power off.'],c:['panel','switch'],go:'function',p:[15]}],
 start:{n:'Pick a part',what:'Drag to turn the controller. Tap a knob, button, lever or connector to read what it does.'},
 unsure:['The print beside the focus knob. The lever and the knob hide it in the photos, so it is left out.','The shape of the rubber boot under the lever, below its first rings.','The colour and text of the two labels on the underside. They are left blank.','The inside of the connectors.'],
 gaps:[
  'The manual was written for the KY-PZ100 camera. Which functions work with other cameras is in the firmware notes, listed under Sources.',
  'The manual shows no camera values on the tiles for the knobs and buttons, such as a gain in dB. The working copy leaves them blank.',
  'The manual shows only one value for Touch Screen Volume, Brightness and Power Save, so the arrows there do not change anything.',
  'The screens for AUTO registration and Open Source License are not shown in the manual, so they are only described.',
  'What sets off the ALARM lamp, other than starting up, is not in the manual.',
  'The small slot between SERVICE and TALLY has no print and is not in the manual.',
  'The maker\'s logo and the waste bin mark are left out.'],
 build:k=>buildDesk(k)
});
}
