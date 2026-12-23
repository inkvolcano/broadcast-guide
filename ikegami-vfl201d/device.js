/* Ikegami VFL201D viewfinder. p = printed page E-n; PDF page = n + 8. */
{
const c=(id,g,n,p,what,o={})=>({id,g,n,p:[].concat(p),what,m:g=='in'?['in']:['vf'],...o}),tr=[['Turn left','left'],['Turn right','right'],['Press','press'],['Hold','hold']];
const B='From page 24 of the UHK-430 manual, linked below.';
const C=[
c('peak','panel','PEAKING knob',2,'Makes edges in the viewfinder sharper, to help with focusing.',{label:'PEAKING'}),
c('contr','panel','CONTRAST knob',2,'Sets the contrast of the viewfinder.',{label:'CONTRAST',go:'0:1'}),
c('bri','panel','BRIGHT knob',2,'Sets the brightness of the viewfinder.',{label:'BRIGHT',go:'0:2'}),
c('vf1','panel','Switch F1',[2,8,23],'Works a function that you choose in the menu.',{label:'F1',spec:[['From the factory','MONO: color or black and white']],use:'While you draw a marker it changes between size and position.',try:[['Press','f1']]}),
c('vf2','panel','Switch F2',[2,8,23],'Works a function that you choose in the menu.',{label:'F2',spec:[['From the factory','USRMRK: user markers on and off']],use:'While you draw a marker it changes between horizontal and vertical.',try:[['Press','f2']]}),
c('vf3','panel','Switch F3',[2,8,23],'Works a function that you choose in the menu.',{label:'F3',spec:[['From the factory','TALLY: front tally light: off, low, high']],use:'While you draw a marker it changes the step between 1 and 10 pixels.',try:[['Press','f3']]}),
c('vfmenu','panel','MENU knob',[2,8,18,19],'Works the menu. Turn it and press it.',{label:'MENU',use:'Turn it to the right to open the menu of the viewfinder. Hold it for a few seconds to open the menu of the camera.',try:tr}),
c('guard','panel','Protection bar',2,'Protects the switches and knobs against knocks.'),
c('eyecup','eye','Eyepiece',[2,3],'Look in here. It has a lens that you can set to your eye.'),
c('eyering','eye','Eyepiece positioning ring',2,'Turn it to move the eyecup forward or back.'),
c('diop','eye','Diopter lever',2,'Makes the picture sharp for your eye.'),
c('eyerel','eye','Eyepiece release lever',[2,4],'Releases the eyepiece.',{use:'Push the lever and turn the eyepiece to the left. To put it back, line up the two marks and turn it to the right until it clicks.',warn:'Keep dust out while it is off.'}),
c('ftally','tal','Front tally light',2,'Lights on a signal from the camera.',{use:'You can turn it off in the menu.'}),
c('vrtally','tal','Rear tally light',3,'Lights on a signal from the camera.',{use:'It has a cover that blocks the light.'}),
c('rail','mount','Attachment to the camera',[3,3],'Slides into the viewfinder mount of the camera.'),
c('mich','mount','Holes for a microphone',[2,4],'Screw holes for the holder of a microphone.',{spec:[['Holders','XM-164, XM-174A, XM-254']],use:'Fix the offset plate with two M4 screws, and the holder on the plate with two more.'}),
c('vfcable','mount','Viewfinder cable',3,'Connects the viewfinder to the camera.',{spec:[['Cameras','UNICAM XE series'],['Signal','Digital, LVDS'],['Power','12 V DC, 4.0 W']]}),
c('vfplug','mount','Plug of the cable',3,'Goes into the viewfinder connector of the camera.',{warn:'Mind the direction of the plug.'}),
c('hole14','mount','1/4 inch hole',[],'For fixing accessories.',{use:'This manual does not mention it. See pages 22 and 23 of the UHK-430 manual, linked below.'}),
c('lcd','in','Screen',25,'Shows the picture of the camera and the menu.',{spec:[['Pixels','960 × 540'],['Size','44.6 × 25.1 mm (2 inch)'],['Brightness','220 cd/m²'],['Contrast','200:1']],go:'0:0'}),
c('gt','in','G TALLY light',[],'Lights on a green tally signal.',{use:B}),
c('rt','in','R TALLY light',[],'Lights on a red tally signal.',{use:B}),
c('l3','in','Light, top right',[],'Drawn in the UHK-430 manual without a name.',{use:B}),
c('ex','in','! light',6,'Lights when a camera setting is not at its standard value.',{label:'!',pos:[['AWB switch','OFF'],['KNEE MODE','MANUAL'],['SKIN DTL','ON'],['SHUTT/SUP-V','ON'],['Backlight correction','Other than OFF']],use:B}),
c('l5','in','Light, bottom middle',[],'Drawn in the UHK-430 manual without a name.',{use:B}),
c('ext','in','EXT light',6,'Lights while the extender of the lens is in use.',{label:'EXT',use:B}),
];
const D=['vfmenu'],t=(n,say,steps,c,p,go)=>({n,say,steps,c:[].concat(c),p:[].concat(p),go});
const S=(page,row,...m)=>['Turn MENU to the right to open the menu.',`Press, turn to the page ${page} and press.`,`Turn to ${row} and press.`,...m],K=(row,...m)=>['Hold MENU for a few seconds to open the menu of the camera.',`Go to ${row}.`,...m],V='Turn to change it and press.';
Guide({
title:'Ikegami VFL201D',maker:'Ikegami',example:'marker',
intro:'2-inch color viewfinder for UNICAM XE cameras, with a digital connection to the camera.',
manual:{url:VFM.url,name:'VFL201D operation manual, Ver. 2',date:'August 2017',size:'38 pages',offset:8,note:'Page 5 here is printed as E-5.'},sources:[{n:'UHK-430 and CCU-430 manual (names the lights and the 1/4 inch hole)',url:'https://www.ikegami.com/dl/_en/3e524044280b268fc2afb2f1edeb9ded'}],
models:[{id:'vf',n:'Viewfinder'},{id:'in',n:'Inside the eyepiece',over:{views:{ins:{n:'Front',az:0,el:3,d:20,t:[0,0,0]},ina:{n:'Angle',az:-30,el:18,d:20,t:[0,0,0]}},floor:-4.6}}],
views:{start:{n:'Overview',az:-42,el:20,d:20,t:[0,-.4,0]},panel:{n:'Control panel',az:-90,el:4,d:10,t:[-2.6,0,-2.3]},mir:{n:'Eyepiece side',az:28,el:14,d:19,t:[0,-.3,0]},rear:{n:'Camera side',az:112,el:8,d:19,t:[0,-.3,0]},top:{n:'Top',az:-90,el:88,d:20,t:[1.2,0,0]},cab:{n:'Cable',az:160,el:18,d:15,t:[2,-.3,-4]}},
floor:-2.6,
groups:[{id:'panel',n:'Control panel',zoom:7,m:['vf']},{id:'eye',n:'Eyepiece',zoom:10,m:['vf']},{id:'tal',n:'Tally lights',zoom:9,m:['vf']},{id:'mount',n:'Mount, cable and microphone',zoom:11,m:['vf']},{id:'in',n:'Inside the eyepiece',zoom:8,m:['in']}],
controls:C,
menus:{frame:'menu.html',title:'Menu',intro:'The manual pictures all three pages of the menu and the screen for drawing a marker. They work here, in black and white as printed. More settings are in the menu of the camera. The manual gives those as tables without pictures, so they are plain lists here.',tabs:[...VF_TABS(VFM),...VFD_CAM]},
tasks:[
t('Open and close the menu','settings, menu, instellingen',['Turn MENU to the right to open the menu of the viewfinder.','Hold MENU, or turn to EXIT and press, to close it.','To open the menu of the camera, hold MENU for a few seconds.'],D,[8,18,19],'0'),
t('Make the picture sharp for my eye','diopter, blurry, onscherp',['Move the diopter lever until the picture is sharp.','Turn the ring of the eyepiece to move the eyecup.'],['diop','eyering'],2),
t('Make focusing easier','peaking, focus assist, scherpstellen',['Turn up PEAKING.','In the menu of the camera you can also set width, strength and color of the edges.'],['peak',...D],[2,11,12]),
t('Enlarge the picture to check focus','magnify, zoom, video mag, 2x',K('ASSIGN F1, F2 or F3','Choose MAG.','Press that switch to enlarge the center of the picture.'),['vf1','vf2','vf3',...D],[8,9]),
t('Make the picture brighter or darker','brightness, contrast, too dark, helderheid',['Turn BRIGHT or CONTRAST.'],['bri','contr'],2),
t('Lock brightness and contrast','preset, fixed, knobs off',S('SETTING','VOLUME PRESET','Choose ON and press.','Set CONTRAST and BRIGHT below it.'),D,20,'0:0'),
t('Give F1, F2 or F3 another function','assign, function switch, user button',K('ASSIGN F1, F2 or F3','Choose the function.'),['vf1','vf2','vf3',...D],8),
t('See the picture in black and white','mono, color, zwart-wit',['Press F1. It has this function at first.'],'vf1',2),
t('Turn the front tally light off or on','red light, tally, rood lampje',['Press F3. It has this function at first.','Or set FRONT TALLY in the menu of the camera.'],['vf3','ftally'],[2,10]),
t('Show a safe area or other marker','marker, grid, cross, 4:3, aspect, center',K('MARKER ON/OFF','Choose ON.','Choose the kind with MARKER SELECT.'),D,[13,14]),
t('Draw my own marker','user marker, box, logo position, scene',S('USER MARKER','one of MRK1 to MRK6','Press through ON/OFF and color to DRAW-MARKER and press.','Change size and position with MENU. F1, F2 and F3 are shortcuts.','Set USER MARKER to ON, or press F2.'),['vf1','vf2','vf3',...D],[21,22,23],'1:5'),
t('Turn the picture upside down','reverse scan, rotate, 180 degrees',S('SETTING','REVERSE SCAN','Choose ON and press.'),D,20,'0:5'),
t('Start without a connection to the camera','connection failure, limited mode, detecting, does not start',['When CONNECTION FAILURE! shows, choose RETRY CONNECTION.','If it fails again, choose START-UP IN LIMITED MODE. The camera menu, the EXT and ! lights, the zoom and focus indicators and ZOOMUP PEAKING do not work then.'],D,[5,6]),
t('See what the lights in the eyepiece mean','led, red light, green light, exclamation mark, extender',['G TALLY and R TALLY: a green or red tally signal.','EXT: the extender of the lens is in use.','!: a camera setting is not at its standard value.'],['gt','rt','ex','ext'],[]),
t('Mount the viewfinder on the camera','attach, install, monteren',['Put the camera on a stable place.','Line up the slide rail with the mount of the camera. Slide it on while you push in the lock pin.','Turn the fixing knob of the mount to the right.','Plug in the cable. Mind the direction of the plug.'],['rail','vfcable','vfplug'],3),
t('Take the eyepiece off','clean inside, remove eyecup, schoonmaken',['Push the release lever and turn the eyepiece to the left.','To put it back, line up the two marks and turn to the right until it clicks.'],['eyerel','eyecup'],4),
t('Go back to the factory settings','reset, default, fabrieksinstellingen',S('INFO/UPDATE','LOAD FACTORY'),D,24,'2:4')
],
unsure:['The length of the cable. The drawing leaves out a piece, so the model shows only a short cable.','The shape of the plug from the side. The drawing shows it only from above.','The back of the frame around the screen, and how deep the screen lies in it.'],
gaps:['This manual does not show the lights inside the eyepiece. They come from the manual of the UHK-430, a camera that uses this viewfinder. That manual prints no colors for the lights, so four of them are gray here.','The manual does not say how you get to OK and CANCEL while you draw a marker. In the copy they come after the last position.','The manual does not give the first color of the user markers.','The start screens on pages E-5 and E-6 are described in a task and not drawn.','The manual prints the size of the main unit as 215 × 72 × 156 mm, its drawing gives 224 mm for the length. The model follows the drawing. The badge is left blank, as in this manual; the UHK-430 manual draws the letters XE on it. The name of the maker is written in plain letters.','The exterior drawing shows a shorter slide rail than the picture of the back on page E-3. The model has the long one.'],
build(k,m){VF_BODY(k,m)}
});
}
