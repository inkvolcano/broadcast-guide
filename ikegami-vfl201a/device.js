/* Ikegami VFL201A viewfinder. p = printed page E-n; PDF page = n + 10. */
{
const c=(id,g,n,p,what,o={})=>({id,g,n,p:[].concat(p),what,m:g=='in'?['in']:['vf'],...o}),tr=[['Turn left','left'],['Turn right','right'],['Press','press'],['Hold','hold']];

const C=[
c('peak','panel','PEAKING knob',2,'Makes edges in the viewfinder sharper, to help with focusing.',{label:'PEAKING',go:'3:0'}),
c('contr','panel','CONTRAST knob',2,'Sets the contrast of the viewfinder.',{label:'CONTRAST',go:'1:1'}),
c('bri','panel','BRIGHT knob',2,'Sets the brightness of the viewfinder.',{label:'BRIGHT',go:'1:2'}),
c('vf1','panel','Switch F1',[2,10,22],'Works a function that you choose in the menu.',{label:'F1',spec:[['From the factory','USRMRK: user markers on and off']],use:'While you draw a marker it changes between size and position.',try:[['Press','f1']],go:'0:2'}),
c('vf2','panel','Switch F2',[2,10,22],'Works a function that you choose in the menu.',{label:'F2',spec:[['From the factory','TALLY: front tally light: off, low, high']],use:'While you draw a marker it changes between horizontal and vertical.',try:[['Press','f2']],go:'0:3'}),
c('vf3','panel','Switch F3',[2,10,22],'Works a function that you choose in the menu.',{label:'F3',spec:[['From the factory','MONO: color or black and white']],use:'While you draw a marker it changes the step between 1 and 10 pixels.',try:[['Press','f3']],go:'0:4'}),
c('vfmenu','panel','MENU knob',[2,8,9,24],'Works the menu. Turn it and press it.',{label:'MENU',use:'Hold it to open or close the menu. If you hold it for about two seconds, the switches F1 to F3 turn off or on.',try:tr}),
c('guard','panel','Protection bar',2,'Protects the switches and knobs against knocks.'),
c('eyecup','eye','Eyepiece',[2,3],'Look in here. It has a lens that you can set to your eye.',{warn:'Do not point it at the sun. The light can burn the screen (page iv).'}),
c('eyering','eye','Eyepiece positioning ring',2,'Turn it to move the eyecup forward or back.'),
c('diop','eye','Diopter lever',2,'Makes the picture sharp for your eye.'),
c('eyerel','eye','Eyepiece release lever',[2,5],'Releases the eyepiece.',{use:'Push the lever and turn the eyepiece to the left. To put it back, line up the two marks and turn it to the right until it clicks.',warn:'Keep dust out while it is off.'}),
c('ftally','tal','Front tally light',2,'Lights on a signal from the camera.',{use:'You can turn it off in the menu.',go:'0:7'}),
c('vrtally','tal','Rear tally light',3,'Lights on a signal from the camera.',{use:'It has a cover that blocks the light.'}),
c('rail','mount','Attachment to the camera',[3,4],'Slides into the viewfinder mount of the camera.'),
c('mich','mount','Holes for a microphone',[2,4],'Screw holes for the holder of a microphone.',{spec:[['Holders','XM-164, XM-174A, XM-254']],use:'Fix the offset plate with two M4 screws, and the holder on the plate with two more.'}),
c('vfcable','mount','Viewfinder cable',3,'Connects the viewfinder to the camera.',{spec:[['Cameras','UNICAM HD series'],['Signal','Analog RGB or YPbPr'],['Power','12 V DC, 4.1 W']]}),
c('vfplug','mount','Plug of the cable',4,'Goes into the viewfinder connector of the camera.',{warn:'Mind the direction of the plug.'}),
c('lcd','in','Screen',[1,26],'Shows the picture of the camera and the menu.',{spec:[['Pixels','960 × 540'],['Size','44.6 × 25.1 mm (2 inch)'],['Brightness','220 cd/m²'],['Contrast','200:1']],go:'0:0'}),
c('gt','in','G TALLY light',3,'Lights green on a green tally signal from the camera.'),
c('rt','in','R TALLY light, top',3,'Lights red on a red tally signal from the camera.'),
c('batt','in','BATT light',3,'Lights orange on a battery warning from the camera.',{label:'BATT'}),
c('ex','in','[ ! ] light',[3,11],'Lights orange on a signal from the camera.',{label:'!',pos:[['Blinks','The screen saver or the screen-off function is on']],use:'The manual of the camera says when it lights.'}),
c('rb','in','R TALLY light, bottom',3,'Lights red on a red tally signal from the camera.'),
c('ext','in','EXT light',3,'Lights orange while the extender of the lens is in use.',{label:'EXT'}),
];
const D=['vfmenu'],t=(n,say,steps,c,p,go)=>({n,say,steps,c:[].concat(c),p:[].concat(p),go});
const S=(page,row,...m)=>['Hold MENU to open the menu.',`Turn to the page ${page} and press.`,`Turn to ${row} and press.`,...m],V='Turn to change it and press.';
Guide({
title:'Ikegami VFL201A',maker:'Ikegami',example:'marker',
intro:'2-inch color viewfinder for UNICAM HD cameras such as the HDK-99, with an analog input.',
manual:{url:VFM.url,name:'VFL201A operation manual',date:'September 2018',size:'42 pages',offset:10,note:'Page 5 here is printed as E-5.'},sources:[],
models:[{id:'vf',n:'Viewfinder'},{id:'in',n:'Inside the eyepiece',over:{views:{ins:{n:'Front',az:0,el:3,d:20,t:[0,0,0]},ina:{n:'Angle',az:-30,el:18,d:20,t:[0,0,0]}},floor:-4.6}}],
views:{start:{n:'Overview',az:-42,el:20,d:20,t:[0,-.4,0]},panel:{n:'Control panel',az:-90,el:4,d:10,t:[-2.6,0,-2.3]},mir:{n:'Eyepiece side',az:28,el:14,d:19,t:[0,-.3,0]},rear:{n:'Camera side',az:112,el:8,d:19,t:[0,-.3,0]},top:{n:'Top',az:-90,el:88,d:20,t:[1.2,0,0]},cab:{n:'Cable',az:160,el:18,d:15,t:[2,-.3,-4]}},
floor:-2.6,
groups:[{id:'panel',n:'Control panel',zoom:7,m:['vf']},{id:'eye',n:'Eyepiece',zoom:10,m:['vf']},{id:'tal',n:'Tally lights',zoom:9,m:['vf']},{id:'mount',n:'Mount, cable and microphone',zoom:11,m:['vf']},{id:'in',n:'Inside the eyepiece',zoom:8,m:['in']}],
controls:C,
menus:{frame:'menu.html',title:'Menu',intro:'The manual pictures all seven pages of the menu and the screen for drawing a marker. They work here, in black and white as printed.',tabs:VF_TABS(VFM)},
tasks:[
t('Open and close the menu','settings, menu, instellingen',['Hold MENU to open it.','Hold MENU again, or turn to EXIT and press, to close it.'],D,[8,9],'0'),
t('Make the picture sharp for my eye','diopter, blurry, onscherp',['Move the diopter lever until the picture is sharp.','Turn the ring of the eyepiece to move the eyecup.'],['diop','eyering'],2),
t('Make focusing easier','peaking, focus assist, scherpstellen',['Turn up PEAKING.','In the menu, on the page PEAKING, you can also set width, strength and color of the edges.'],['peak',...D],[2,16,17],'3:0'),
t('Color the edges for focusing','color peaking, red peaking, focus color',S('PEAKING','COLOR PEAKING',V),D,17,'3:5'),
t('Enlarge the picture to check focus','magnify, zoom, video mag, 2x',['Give the function MAG. to F1, F2 or F3 on the page TOP MENU.','Press that switch.','Choose place, size and time on the page VIDEO SETTING.'],['vf1','vf2','vf3',...D],14,'2:4'),
t('Make the picture brighter or darker','brightness, contrast, too dark, helderheid',['Turn BRIGHT or CONTRAST.'],['bri','contr'],2),
t('Lock brightness and contrast','preset, fixed, knobs off',S('VF SETTING','VOLUME PRESET','Choose ON and press.','Set CONTRAST and BRIGHT below it.'),D,12,'1:0'),
t('Give F1, F2 or F3 another function','assign, function switch, user button',S('TOP MENU','ASSIGN F1, F2 or F3',V),['vf1','vf2','vf3',...D],10,'0:2'),
t('Turn the switches F1 to F3 off or on','lock, func disable, switches do not work',['Hold MENU for about two seconds.','Or set FUNC DISABLE on the page TOP MENU.'],['vf1','vf2','vf3',...D],[10,24],'0:0'),
t('See the picture in black and white','mono, color, zwart-wit',['Press F3. It has this function at first.','Or set COLOR/MONO on the page VIDEO SETTING.'],['vf3',...D],[2,13],'2:0'),
t('Turn the front tally light off or on','red light, tally, rood lampje',['Press F2. It has this function at first.','Or set FRONT TALLY on the page TOP MENU.'],['vf2','ftally'],[2,11],'0:7'),
t('Turn on zebra','overexposed, stripes, highlights',S('VIDEO SETTING','ZEBRA','Choose ON and press.'),D,14,'2:3'),
t('Show a safe area or other marker','marker, grid, cross, 4:3, aspect, center',S('MARKER','MARKER ON/OFF','Choose ON and press.','Choose the kind with MARKER SELECT.'),D,[18,19],'4:0'),
t('Draw my own marker','user marker, box, logo position, scene',S('USER MARKER','one of MRK1 to MRK6','Press through ON/OFF and color to DRAW-MARKER and press.','Change size and position with MENU. F1, F2 and F3 are shortcuts.','Set USER MARKER to ON, or press F1.'),['vf1','vf2','vf3',...D],[20,21,22],'5:5'),
t('Turn the picture upside down','reverse scan, rotate, 180 degrees',S('VF SETTING','REVERSE SCAN','Choose ON and press.'),D,12,'1:5'),
t('Spare the screen','screen saver, burn-in, screen off, inbranden',S('TOP MENU','SCREEN SAVER','Choose ON and press.','Choose the time with TIMER.'),D,11,'0:8'),
t('See what the lights in the eyepiece mean','led, red light, green light, exclamation mark, extender',['G TALLY and R TALLY: a green or red tally signal.','EXT: the extender of the lens is in use.','!: a signal from the camera. It blinks while the screen saver is on.','BATT: a battery warning from the camera.'],['gt','rt','ex','ext','batt','rb'],3),
t('Mount the viewfinder on the camera','attach, install, monteren',['Put the camera on a stable place.','Line up the slide rail with the mount of the camera. Slide it on while you push in the lock pin.','Turn the fixing knob of the mount to the right.','Plug in the cable. Mind the direction of the plug.'],['rail','vfcable','vfplug'],4),
t('Take the eyepiece off','clean inside, remove eyecup, schoonmaken',['Push the release lever and turn the eyepiece to the left.','To put it back, line up the two marks and turn to the right until it clicks.'],['eyerel','eyecup'],5),
t('Go back to the factory settings','reset, default, fabrieksinstellingen',S('INFORMATION','LOAD FACTORY'),D,23,'6:4')
],
unsure:['The length of the cable. The drawing leaves out a piece, so the model shows only a short cable.','The shape of the plug from the side. The drawing shows it only from above.','The back of the frame around the screen, and how deep the screen lies in it.'],
gaps:['Text and pictures in the manual differ in two places: the factory value of FRONT TALLY is OFF in the text and LOW in the picture, and of NOISE SUP it is 5 in the text and 0 in the picture. The copy starts with the pictures.','The manual opens the menu with a long press on page E-8, and with a normal press on page E-24. The copy uses the long press.','The manual does not say how you get to OK and CANCEL while you draw a marker. In the copy they come after the last position.','The manual does not give the first color of the user markers.','The manual prints the size of the main unit as 225 × 76 × 155 mm. The badge and the name of the maker are written in plain letters.','The exterior drawing shows a shorter slide rail than the picture of the back in the VFL201D manual. The model has the long one.'],
build(k,m){VF_BODY(k,m)}
});
}
