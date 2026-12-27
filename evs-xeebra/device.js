/* EVS Xeebra, a video review system for referees. Facts: Xeebra user manual 3.5 (EVS, May 2026). Page numbers are the printed ones; the PDF page is 10 higher.
   Models: the Beplay remote in 3D, and three drawings of the program, cut into areas. */
{
const D='https://download.evs.com/documentation';
const RG={
 main:[['homeb',56,6,48,48],['tcf',514,4,232,32],['tiles',0,119,1279,480],['flag',8,127,46,46],['mbtn',1221,512,54,100],['ibtn',1221,614,54,48],['elb',1221,664,54,50],['gearb',4,662,52,52],['osda',57,662,99,52],['castb',160,662,50,52],['bbb',212,662,50,52],['over',1064,601,152,117]],
 offs:[['caro',2,0,236,672],['zwin',252,12,154,194],['camn',648,4,224,36],['oline',620,110,190,540],['mwire',0,676,194,44],['mvol',194,676,118,44],['mchro',317,676,112,44],['mline',429,676,230,44],['mtri',659,676,120,44],['mzoom',779,676,82,44],['mdist',861,676,112,44],['msave',1010,676,268,44]],
 xlst:[['xtabs',8,86,152,38],['xsea',746,86,262,34],['xlist',0,160,1016,312],['xdet',1024,46,252,440],['xset',1212,0,50,40],['xaut',4,680,526,40],['xjob',660,680,270,40],['xspd',1130,680,146,40]]
};
const c=(id,g,n,m,what,p,x={})=>({id,g,n,label:x.label||'',m,what,p,...x}),L=(t,s)=>[[t,'go:'+s]],B=['bp'],C=['main'],O=['offs'],X=['xlst'];
const LAMP='Lamp: green is available, red is done or active, flashing red is the next step, off is not available.';
Guide({
 title:'EVS Xeebra',maker:'EVS',example:'offside',
 intro:'A video review system for referees, used for the VAR in football and for other sports. It records up to 16 cameras and plays them back at the same time. The operator works on a touch screen, a keyboard, or the Beplay remote. Turn the remote and tap a button, or choose a screen of the program. Below is a practice copy of the program.',
 manual:{url:D,name:'Xeebra 3.5 User Manual (EVS), in the EVS Download Center',date:'version 3.5, May 2026',word:'Manual',page:()=>D,note:'The manual is in the EVS Download Center. You need a free EVS account to open it. Page numbers are the ones printed in the manual.'},
 models:[{id:'bp',n:'Beplay remote'},{id:'main',n:'Main screen'},{id:'offs',n:'Offside Line mode'},{id:'xlst',n:'Xeebra Export'}],
 dist:22,center:[0,0,0],floor:-6.4,
 views:{three:{n:'Angle',az:-22,el:12,d:20.5,t:[0,0,0]},front:{n:'Front',az:0,el:4,d:19.5,t:[0,0,0]},left:{n:'Close',az:0,el:4,d:13.5,t:[0,1,0]},right:{n:'Right side',az:68,el:12,d:20.5,t:[0,0,0]}},
 groups:[{id:'cam',n:'Camera and mode keys',zoom:10},{id:'ev',n:'Event keys',zoom:9},{id:'pb',n:'Playback keys',zoom:9},{id:'dialg',n:'Jog dial',zoom:10},{id:'lay',n:'Layout keys',zoom:9},{id:'body',n:'Housing',zoom:17},{id:'scr',n:'Main screen',zoom:10},{id:'off',n:'Offside Line mode',zoom:10},{id:'exp',n:'Xeebra Export',zoom:10}],
 controls:[
 c('fk','cam','F1 to F8',B,'Selects camera 1 to 8. Press again to deselect it. With Shift: camera 9 to 16.',[242,245],{label:'F1 to F8',use:'The keys can also type a text for the name of an event. You turn that on in the settings, tab Shortcuts. '+LAMP,k:'choose camera angle select function keys',try:L('Try it on the mosaic','main')}),
 c('shift','cam','SHIFT',B,'Gives other keys a second function. Press it short for one action. Press it long to keep it on, and press it again to stop.',[244,245],{use:'Lamp: green is on for one action, flashing red is on until you press it again.',k:'second function'}),
 c('back','cam','BACK',B,'Goes back to the layout before this one on the main screen. With Shift: on the second screen.',[244,101],{k:'undo previous layout return'}),
 c('mark','ev','Mark',B,'Marks this moment as an event with one timecode. With Shift: marks what happens live right now.',[163,166,244],{use:LAMP,k:'bookmark event foul moment',try:L('See Event creation','evc')}),
 c('del','ev','Delete Event',B,'Deletes the event. With Shift: shows the second screen on the output monitor, or hides it again.',[194,244],{k:'remove privacy mode cast output'}),
 c('in','ev','IN',B,'Marks the start of an event.',[164],{k:'start clip mark in point'}),
 c('out','ev','OUT',B,'Marks the end of an event.',[165],{k:'end clip mark out point'}),
 c('save','ev','Save',B,'Saves the event. In Offside Line mode it also leaves that mode.',[113,163],{k:'store confirm'}),
 c('play','pb','Play/Pause',B,'Starts or stops the playback. With Shift: plays at 33%.',[93,243],{label:'Play/Pause',k:'start stop slow motion replay'}),
 c('last','pb','Last Event',B,'Goes to the event just before this moment. With Shift: keeps the cameras that you selected.',[179,180,243],{k:'previous event jump'}),
 c('prev','pb','Prev Cam',B,'Shows the previous camera. With Shift: plays the event in a loop, or stops the loop.',[243,244],{k:'camera angle loop repeat'}),
 c('next','pb','Next Cam',B,'Shows the next camera.',[243],{k:'camera angle switch'}),
 c('live','pb','Live',B,'Goes back to live and to the home layout. With Shift: live, but with the cameras that you selected.',[89,243],{k:'now real time'}),
 c('ev','dialg','EVENTS',B,'After this key, the jog dial goes from event to event.',[179,242],{k:'browse events jog'}),
 c('slo','dialg','SLOMO',B,'After this key, the jog dial sets the speed of the slow motion, from 0 to 100%.',[94,242],{k:'slow motion speed',use:'With cameras for super slow motion, you see all their fields.'}),
 c('jog','dialg','JOG',B,'After this key, the jog dial goes through the pictures one by one. With Shift: Fast Jog, up to 256 times normal speed.',[91,92,242],{k:'frame by frame step fast jog'}),
 c('dial','dialg','Jog dial',B,'Turn it to go through the pictures. In Offside Line mode it moves the line to the left or right.',[91,124,243],{label:'Jog dial',k:'wheel frame search browse offside line move'}),
 c('home','lay','Home',B,'Goes back to the home layout of the mosaic.',[102,243],{k:'start all cameras'}),
 c('npm','lay','Next Preset Main',B,'Loads the next preset on the main screen.',[105,243],{k:'layout preset'}),
 c('np2','lay','Next Preset 2nd',B,'Loads the next preset on the second screen.',[105,243],{k:'layout preset secondary'}),
 c('take','lay','Take',B,'Puts the selected cameras on the second screen. With Shift: on the main screen.',[100,243,244],{k:'show large full screen send second screen'}),
 c('body','body','Beplay remote',B,'The remote for the Xeebra Client. It connects to the client computer with USB.',[5,242,249],{pos:[['Size','252 x 183.6 mm, 88.42 mm at the highest point'],['Weight','2.28 kg'],['Power','70 W, 240 VAC']],use:'You can give the white keys another function in the file remoteConfig.json. It beeps when an action is not possible.',gaps:'The manual does not show the sides, the back or the connectors.',k:'size weight dimensions usb power customize buttons'}),
 c('homeb','scr','Home button',C,'Goes back to the home layout.',102,{k:'start'}),
 c('tcf','scr','Timecode field',C,'Shows the time of the pictures, and if you see live or a replay. Double-tap it to go to an exact time.',[89,93],{label:'Timecode',k:'time go to live delay',try:L('Type a timecode','tcd')}),
 c('tiles','scr','Mosaic',C,'All cameras next to each other. Tap a tile to select it.',[69,106],{label:'Mosaic',k:'cameras multiviewer tiles select',try:L('Try it','main')}),
 c('flag','scr','Flag button',C,'Shows that this is an offside line camera. Tap it to start Offside Line mode.',111,{label:'Offside flag',k:'offside var line'}),
 c('over','scr','Overlay camera',C,'One more camera in a small tile.',[81,258],{k:'small picture'}),
 c('mbtn','scr','Bookmark buttons',C,'The upper one marks a live event. The lower one marks the moment that you see.',[163,166],{label:'Bookmarks',k:'mark event live',try:L('See Event creation','evc')}),
 c('ibtn','scr','In and out button',C,'Marks the start of an event with a start and an end.',164,{label:'In and out',k:'clip'}),
 c('elb','scr','Events button',C,'Shows the list of all marked events.',170,{label:'Events',k:'list',try:L('See the Events list','evl')}),
 c('gearb','scr','Gear button',C,'Opens the layout configuration. From there you go to the settings.',[70,196],{label:'Gear',k:'settings setup exit',try:L('See Layout Configuration','conf')}),
 c('osda','scr','OSD and audio buttons',C,'Hide the texts on the second screen, or choose the sound of a replay. You only see them if they are on in the layout configuration.',[184,185],{label:'OSD, audio',k:'sound headphones hide text'}),
 c('castb','scr','Cast button',C,'Shows the second screen on the output monitor. While you cast, both screens have a red border.',[194,195],{label:'Cast',k:'privacy output stadium monitor playout'}),
 c('bbb','scr','Browse Bar button',C,'Opens a bar with playback buttons for the touch screen.',[82,83],{label:'Browse Bar',k:'play pause rewind touch'}),
 c('caro','off','Camera Carousel',O,'The other offside cameras. Tap one to work on that picture.',[111,112],{label:'Camera Carousel',k:'angle'}),
 c('zwin','off','Zoom window',O,'Shows the player at the line, much larger.',[118,129],{k:'magnifier'}),
 c('camn','off','Camera name',O,'The camera that you see. The arrows go to the next one.',[118,262],{k:'angle switch'}),
 c('oline','off','Offside line',O,'With one line: blue at the defender, and the offside zone is orange. With two lines: blue for the defender and red for the attacker.',[121,122,124],{label:'Offside line',use:'Move it with the jog dial or the arrow keys. An arrow key alone is 1 pixel, with Shift 10 pixels, with Ctrl 1 cm, and with both 10 cm.',k:'move var offside'}),
 c('mwire','off','Wireframe and Offside',O,'Two menus: first calibrate the pitch, then place the line.',[114,146],{label:'Wireframe, Offside',k:'calibration pitch',try:L('See Wireframe','wire')}),
 c('mvol','off','Assisted VOL',O,'The software finds the players and helps to place the line at the right body part.',[114,128],{k:'automatic skeleton ai virtual offside line'}),
 c('mchro','off','Chroma Key',O,'Puts the colored area behind the players.',[116,117],{k:'color shade'}),
 c('mline','off','Single, Double, Defense and Attack Line',O,'One or two lines, and which of them moves.',[114,122,123],{label:'Line buttons',k:'two lines defender attacker',try:L('Try it','offs')}),
 c('mtri','off','Triangulation',O,'Finds a point above the grass, such as a head or a knee, with two cameras.',[126,127],{k:'3d height body part'}),
 c('mzoom','off','Zoom',O,'Makes the player at the line larger.',[114,118],{k:'bigger'}),
 c('mdist','off','Distance',O,'The distance between the two lines. Green is not offside, red is offside, blue is no answer from this angle.',114,{k:'mm decision result'}),
 c('msave','off','Event, Help, Cancel and Save',O,'Name the event, turn tooltips on, stop, or save.',[114,115],{label:'Event, Save',k:'store exit name'}),
 c('xtabs','exp','Events and Monitoring',X,'Events is the list to choose from. Monitoring shows how far the exports are.',[222,225,232],{label:'Tabs',k:'progress jobs',try:L('See Monitoring','xjobs')}),
 c('xsea','exp','Search',X,'Finds events by words.',[227,230],{k:'find filter'}),
 c('xlist','exp','Events list',X,'All events that you can export. The button at the end of a row exports that event.',[225,226],{k:'select export save usb',try:L('Try it','xlst')}),
 c('xdet','exp','Event Details',X,'More about the selected event, with its cameras.',226,{k:'information cameras'}),
 c('xset','exp','Export settings',X,'Opens the settings: servers, folder, type and quality of the files.',[214,217],{label:'Settings',k:'configuration folder',try:L('See Export Configuration','xcfg')}),
 c('xaut','exp','Auto Export',X,'Exports new events by itself as soon as they fit the rule.',[217,229,230],{k:'automatic filter rule'}),
 c('xjob','exp','All status',X,'How many jobs wait, run, are ready, or went wrong.',232,{k:'count progress'}),
 c('xspd','exp','Full Speed',X,'OFF exports two files at a time in real time. AUTO exports eight at a time at full speed.',216,{k:'faster export'})
 ],
 tasks:[
  {n:'Mark a moment as an event',say:'bookmark a foul, save this moment, markeren, overtreding opslaan',steps:['Go to the moment with the jog dial.','Press Mark on the Beplay, P on the keyboard, or tap the bookmark at the bottom right.','Type a name, or keep the number.','Press Save on the Beplay, Enter on the keyboard, or tap Save.'],c:['mark','save'],go:'evc',p:[163]},
  {n:'Mark an event with a start and an end',say:'clip, in and out point, begin en einde',steps:['Go to the start and press IN (keyboard: I).','Go to the end and press OUT (keyboard: O).','Change them with + and - if they are not exact.','Press Save.'],c:['in','out','save'],go:'evc',p:[164,165]},
  {n:'Mark something live while you review a replay',say:'live event, mark now, live markeren',steps:['Press Shift + Mark on the Beplay, or M on the keyboard.','An orange message shows the new live event.','Look at it later in the Events list.'],c:['shift','mark','mbtn'],go:'main',p:[166]},
  {n:'Find an event back',say:'search event, open event, zoeken',steps:['Tap the Events button at the bottom right, or press U.','Type words in Search, or choose a type.','Tap the event. All cameras go to that moment.','On the Beplay you can press Last Event, or EVENTS and turn the dial.'],c:['elb','last','ev'],go:'evl',p:[170,173,177,179]},
  {n:'Rename or delete an event',say:'change name, remove event, verwijderen, naam wijzigen',steps:['Open the Events list.','Tap the pencil in its title bar.','Type another name and tap outside the field, or tap the bin.','You can only change events of your own client.'],c:['del','elb'],go:'evl',p:[174,175]},
  {n:'Keep an event from being recorded over',say:'protect, lock, storage, beveiligen, bewaren',steps:['Open the Events list and tap the padlock of the event. Blue means protected.','To protect every new In/Out event, open Settings, Event / Loop, and turn Event Protection on.'],c:['elb'],go:'seve',p:[171,172,201]},
  {n:'Play an event in a loop',say:'repeat, again and again, herhalen',steps:['Tap the loop button of the event in the list, press H, or press Shift + Prev Cam.','Do the same again to stop.','For an event with one timecode, set how many seconds it plays in Settings, Event / Loop.'],c:['shift','prev'],go:'evl',p:[180,201,244]},
  {n:'Go back to live',say:'live, now, real time, terug naar live',steps:['Press Live on the Beplay, or End on the keyboard.','To keep your cameras, press Shift + Live.'],c:['live'],go:'main',p:[89]},
  {n:'Play in slow motion',say:'slomo, slow, vertraagd, langzaam',steps:['Press SLOMO and turn the jog dial.','Or press Shift + Play for 33%.','On the keyboard: 1 is 16%, 2 is 25%, 3 is 33%, 4 is 50%.'],c:['slo','dial','play'],go:'main',p:[94,243,259]},
  {n:'Go through the pictures one by one',say:'frame by frame, jog, step, beeld voor beeld',steps:['Press JOG and turn the jog dial.','On the keyboard: left and right arrow. With Shift you go 10 fields.','For very fast, press Shift + JOG.'],c:['jog','dial'],go:'main',p:[91,92,258]},
  {n:'Go to an exact timecode',say:'time, jump, tijdcode invoeren',steps:['Double-tap the timecode field at the top.','Type the hours, minutes, seconds and frames.','Tap Go To.'],c:['tcf'],go:'tcd',p:[93]},
  {n:'Show cameras large or on the second screen',say:'full screen, side by side, take, groot beeld, tweede scherm',steps:['Select the cameras with F1 to F8, or tap them.','Press Take for the second screen, or Shift + Take for the main screen.','Press BACK to go back, or Home for all cameras.'],c:['fk','take','back','home'],go:'main',p:[100,101,102]},
  {n:'Zoom in on a picture',say:'bigger, magnify, inzoomen, vergroten',steps:['Show one camera full screen, or two side by side.','Turn the mouse wheel, or move two fingers apart on the touch screen.','Press BACK to undo the zoom.'],c:['take','back'],p:[95,96,102]},
  {n:'Check for offside',say:'offside line, VAR, VOL, buitenspel',steps:['Select an offside camera. It has a flag.','Go to the picture where the ball leaves the foot, and tap the flag.','Check that the blue lines lie on the lines of the pitch.','Choose Double Line. Put the blue line at the defender and the red line at the attacker.','For a head, knee or shoulder, use Triangulation or Assisted VOL.','Look at the distance button: green is not offside, red is offside. Tap Save.'],c:['flag','oline','mline','mdist','msave'],go:'offs',p:[111,114,120,122,126]},
  {n:'Move the offside line very exactly',say:'one pixel, one cm, fine adjust, lijn verschuiven',steps:['Choose Defense Line or Attack Line.','Left and right arrow: 1 pixel. With Shift: 10 pixels.','With Ctrl: 1 cm. With Shift + Ctrl: 10 cm.','Or turn the jog dial.'],c:['mline','oline','dial'],go:'offs',p:[123,124]},
  {n:'Fix the pitch detection',say:'calibration, red lines, wireframe, kalibreren, lijnen kloppen niet',steps:['Tap Wireframe.','Tap Run Auto-Detection. If the lines stay wrong, drag the points onto the lines of the pitch.','Correct curved lines with Distortion.','If you see no crossing of lines, use Landmark or Additional Line.'],c:['mwire'],go:'wire',p:[146,151,152,157]},
  {n:'Change how many cameras you see',say:'layout, grid, 2x2, 4x4, mosaic, indeling',steps:['Tap the gear at the bottom left.','Choose 1, 2x2, 3x3 or 4x4.','Tap Save.'],c:['gearb','tiles'],go:'conf',p:[70,71]},
  {n:'Put another camera in a tile',say:'assign camera, swap, camera wisselen',steps:['Tap the gear, and tap the camera button of the tile.','Tap a camera in the list.','Turn Multiple assignation on to do more tiles.','Tap Save.'],c:['gearb','tiles'],go:'cams',p:[75,77]},
  {n:'Save a layout as a preset',say:'store layout, voorkeuze, indeling bewaren',steps:['Tap the gear and turn Presets on.','Tap + in the Presets bar and give it a name.','Load it with a tap, or with Next Preset on the Beplay.'],c:['npm','np2','gearb'],go:'conf',p:[84,85,105]},
  {n:'Line up cameras that are not in sync',say:'offset, delay, late camera, sync, beeld loopt achter',steps:['Tap the gear, and then the offset button at the bottom right. The pictures freeze.','Tap + or - on a camera until all show the same moment, from 0 to 120 frames.','Tap the check mark. This does not work with IP cameras.'],c:['gearb'],go:'ofst',p:[79]},
  {n:'Show the review in the stadium or on TV',say:'cast, output, privacy mode, playout, uitzenden',steps:['Open Settings, Playout Options. Choose the server and tap Take Playout.','Press Shift + Delete Event, press C, or tap the cast button.','A red border shows that others can see your second screen.','Do the same again to hide it.'],c:['castb','del'],go:'spla',p:[187,191,194,195]},
  {n:'Export events as video files',say:'save to usb, mp4, copy clip, exporteren',steps:['Open Xeebra Export on the desktop.','Tap the gear and choose the folder, the cameras and the format. Use a USB disk or a shared folder.','Tick the events and export them.','Look at the Monitoring tab until they are green.'],c:['xlist','xset','xtabs'],go:'xlst',p:[211,217,226,232]},
  {n:'Make exports faster',say:'full speed, slow export, sneller',steps:['Set Full Speed to AUTO in Xeebra Export.','During a production the speed is still limited.','A format with 25 or 30 frames per second is also faster.'],c:['xspd'],go:'xlst',p:[216,222]},
  {n:'Use the F keys for names of events',say:'shortcut text, predefined label, sneltoets',steps:['Open Settings, Shortcuts.','Tick Enabled at the top right.','Type a text for each key. Now the F keys no longer select cameras.'],c:['fk'],go:'ssho',p:[198,199]},
  {n:'Check why a server or camera has a problem',say:'health, network, storage full, storing, warning',steps:['Tap the warning on the main screen, or open Settings, Health Monitoring.','Look at each server: its state and the space that is left.','For EVS support, press Ctrl + Shift + S. That makes a log file.'],c:['gearb'],go:'shea',p:[90,207,264]}
 ],
 menus:{title:'Try the Xeebra Client',frame:'menu.html',intro:'A click-through copy of the program: mark events, change the layout, draw an offside line, go through the settings, and see Xeebra Export. The match pictures are left out. Nothing here changes a real system.',tabs:CEF.tabs()},
 gaps:['The servers (XR-NEO) and their connections, and the installation. They have manuals of their own.','The sides, the back and the connectors of the Beplay remote. The manual only shows it from above.','The ShuttlePRO v2, a small controller of another maker that also works with Xeebra. The manual lists its keys on page 269.','The arrow button at the bottom right of the main screen. The manual shows it without a text.','The Audio Panel, the About tab, the Event menu for offside events and the windows for a new pitch are told in words, not drawn.','The names of all export formats.','Deblur, a function that makes a paused picture sharper with AI, is in the manual but not in the practice copy.'],
 unsure:['The shape of the Beplay remote seen from the side. The manual gives its size and its highest point, but no side view. The slope is our estimate.','How far the keys and the jog dial of the Beplay stick out.','The place of the cast and Browse Bar buttons when the OSD and audio buttons are also there. The manual never shows them all together.','The colors, which were read from the pictures.'],
 modelNote:'The Beplay remote is tilted up here, so that you can see its keys. It lies flat on a desk. Its size and the place of every key follow the manual. The other models are flat drawings of the program windows. The EVS logo and the match pictures are left out.',
 build:(k,m)=>{if(m=='bp'){const r=BEPLAY(k);r.root.position.set(0,.1,-2.4);r.root.scale.setScalar(.9);r.root.rotation.x=1.05;return r}
  const W=1280,H=720,s=15.5/W,h=H*s,g=k.face(null,'left',0,0,0),im=new Image;let ok=0;
  const pic=(x,y,w,q,px)=>k.screen(w*s,q*s,Math.max(64,Math.round(w*px)),(c,cw,ch)=>{c.fillStyle='#0b0c0e';c.fillRect(0,0,cw,ch);if(ok)c.drawImage(im,x*2,y*2,w*2,q*2,0,0,cw,ch)});
  k.put(g,k.rbox(W*s+.3,h+.3,.18,.08,'#15181a'),0,0,-.2);k.put(g,pic(0,0,W,H,1.2),0,0,.001);
  for(const [id,x,y,w,q] of RG[m]){const f=id=='flag'?.03:0,p=k.group(g,(x+w/2-W/2)*s,h/2-(y+q/2)*s,.004+f);p.add(k.box(w*s+.05,q*s+.05,.05,'#50585c'));k.put(p,pic(x,y,w,q,2),0,0,.027);k.part(id,p,{press:0})}
  im.onload=()=>{ok=1;k.screens.forEach(r=>r());dispatchEvent(new Event('resize'))};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(CEF.svg(m,2,m=='offs'?{dbl:'1'}:{}))}
});
}
