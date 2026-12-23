/* Ikegami ASP-100 auto set-up probe. Pages are PDF pages. */
{
const c=(id,g,n,p,what,o={})=>({id,g,n,p:[].concat(p),what,...o}),t=(n,say,steps,ctl,p,o={})=>({n,say,steps,c:ctl,p:[].concat(p),...o}),OPEN='Press PRESET on the monitor, go to 7. AUTO WHITE BALANCE and press ENT.';
const controls=[
c('probe','p','Probe',[5,6],'Measures the light of the monitor. You hold it with its flat side on the screen.',{use:'Page 6 pictures it with the cable at the top, page 3 with the cable at the bottom.'}),
c('line','p','Red line',[6,7],'Shows where the probe measures. The measuring point is the middle of this line.',{use:'Put the middle of the line on the point of the screen that you want to measure.'}),
c('face','p','Flat side',5,'This side goes on the screen. For calibration it lies on a table, so that no light gets in.',{use:'The manual does not draw this side, so the sensor is not on the model.'}),
c('cable','c','Cable',[5,6],'Joins the probe to the USB plug.'),
c('usb','c','USB plug',5,'Goes into the USB connector of the monitor.',{use:'Run CALIBRATION each time after you connect it.',go:'a.0'})
];
const tasks=[
t('Connect the probe','usb, plug in, aansluiten',['Put the USB plug into the USB connector of the monitor.','Then run the calibration before you use the probe.'],['usb'],5,{go:'a.0'}),
t('Calibrate the probe','calibration, darken the sensor, zero, ijken',[OPEN,'Choose 1. CALIBRATION and press ENT.','Lay the flat side on a table, so that no light gets in. Press ENT. It takes about 30 seconds.','COMPLETE shows. Press ESC.'],['face','usb'],5,{go:'a.0'}),
t('Set the white of the monitor','auto white balance, awb, 6500k, 9300k, color temperature, witbalans, colours are wrong',['Press PRESET and choose the file to adjust under 1. SELECT FILE.','Open 7. AUTO WHITE BALANCE and choose AWB (6500K) or AWB (9300K).','Put the middle of the red line on the measuring point and press ENT. It takes 2 to 3 minutes.','COMPLETE shows. ENT saves, ESC throws the result away.'],['line','probe'],[2,6],{go:'a.1'}),
t('Choose where the result is stored','file, memory, d65, d93, preset, geheugen',['Press PRESET.','Choose 1. SELECT FILE and press ENT.','Choose D65, D93 or FILE1 to FILE8 with ▲ and ▼, and press ENT.'],[],2,{go:'p.0'}),
t('Use your own white point','user1, user2, x y, chromaticity, custom',[OPEN,'Choose 6. USER DATA EDIT, then USER1 or USER2. Press ENT.','Change x and y with ▲ and ▼ and press ENT.','Choose 3. DATA SAVE, press ENT, and ENT again to save.','Go back and run AWB (USER1) or AWB (USER2).'],['line'],[4,7],{go:'a.5'}),
t('Measure color and brightness','luminance, chromaticity, nits, cd/m2, meten, compare monitors',[OPEN,'Choose 7. MEASUREMENT.','Set the test signal to WINDOW, put the probe there and press ENT.','Read x, y and L. ESC ends it.'],['probe','line'],3,{go:'a.6'}),
t('Measure a monitor of another make','other brand, not ikegami, wrong reading',['You can read values, but do not trust them for adjusting.','The probe is matched to each Ikegami monitor. Other LCD screens have another spectrum, so the result is not right.'],['probe'],3),
t('Stop an adjustment','cancel, abort, stoppen',['Press ESC while it runs. You go back to the menu.'],[],[6,7],{go:'a.1'})
];
Guide({title:'Ikegami ASP-100',maker:'Ikegami',
intro:'Probe that sets the white of an Ikegami HLM monitor by itself, and measures its colour and brightness. Turn it, pick a part, or try the menu.',
example:'line',dist:9,center:[.8,.4,.3],floor:-1.7,controls,tasks,
manual:{url:ASP_MANUAL,name:'ASP-100 Operation Manual (PDF)',date:'no date',size:'0.3 MB',offset:0,note:'Pages are the PDF pages. They are not in the order of the numbers printed on them: PDF page 2 has 1, 3 has 6, 4 has 5, 5 has 2, 6 has 3, 7 has 4.'},
sources:[],
views:{start:{n:'Overview',az:-24,el:16,d:9.4,t:[.9,.75,.2]},front:{n:'Front',az:0,el:0,d:9,t:[.9,.75,0]},side:{n:'Side',az:-90,el:0,d:7,t:[0,.6,.4]},back:{n:'Flat side',az:180,el:4,d:8,t:[.6,.7,0]},plug:{n:'USB plug',az:-20,el:12,d:4.4,t:[2.4,-.4,.3]}},
groups:[{id:'p',n:'Probe',zoom:7},{id:'c',n:'Cable',zoom:7}],
menus:{title:'Menu on the monitor',intro:'A working copy of the screens in the manual. They show on the monitor, and you work them with the keys of the monitor.',frame:'menu.html',tabs:ASP_TABS},
unsure:['The real size. The manual gives none, so only the shape is right.','The colour. The drawings show a white probe with a red line and a black cable.','The flat side with the sensor, which the manual does not show.','The length of the cable. It is drawn short here.'],
gaps:['No photo or specifications from the maker were found.','The shape follows the drawing from the front on page 6 and from the side on page 5.','The pictured menu is that of an HLM monitor. Page 3 names the HLM-1750WR as an example.','The manual gives no x and y for 9300 K. The menu leaves them open.','Page 4 prints a question mark on the key that goes from x to y. The model calls it Next value.','Pages 5 to 7 write USER DATA EDUT, page 4 writes USER DATA EDIT.','Page 4 names both users USER1 in its pictures. The second one is USER2 in the text and the menu.'],
build:ASP_BODY});
}
