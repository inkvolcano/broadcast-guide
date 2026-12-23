/* Panasonic AW-HE145 camera menu: screens, options and factory settings from the operating instructions, pages 43 to 76, in our own words.
   Start values are those of the 59.94 Hz models (AW-HE145WP, KP). */
window.PTZ_MENU=(()=>{
const m=x=>String(x).replace('-','−'),R=(a,b,s=1,u='',plus=0,dec=0)=>Array.from({length:Math.round((b-a)/s)+1},(_,i)=>{const v=a+i*s;return m((plus&&v>0?'+':'')+v.toFixed(dec))+u});
const I=(n,v,d,what,o={})=>({n,v,d,what,...o}),OO=['Off','On'],to=(n,t,what,o={})=>({n,to:t,what,...o}),S={},add=(id,up,lv,mark,p,items,o={})=>{let g='';/* group headings are lines of their own, as on the camera */
 S[id]={up,lv,mark,p,...o,items:items.flatMap(x=>{const h=x.g&&x.g!=g?[{n:x.g,head:1,what:'A heading. The settings are on the lines below it.'}]:[];g=x.g||'';return [...h,x]})}};
const is=(n,...v)=>g=>v.includes(g(n));

add('Top Menu',null,1,'*',43,[
 to('Camera','Camera','Everything about the picture: scene files, exposure, colour, detail and lens.',{p:43}),
 to('System','System 1/2','Frame rate, format, genlock phase, tracking data, remote control and fans.',{p:43}),
 to('Output','Output 1/5','What comes out of SDI, HDMI and the network, audio, colour bars, tally and lamps.',{p:43}),
 to('Pan/Tilt','Pan/Tilt','Mounting direction and how the head moves.',{p:43}),
 to('Preset','Preset 1/2','How the camera moves to a stored position and what it recalls.',{p:43}),
 to('Maintenance','Maintenance','Versions, IP address, reset, hour meter and error status.',{p:43})]);

/* ---------------- Camera ---------------- */
add('Camera','Top Menu',2,'*',44,[
 I('Scene',['Scene1','Scene2','Scene3','Scene4'],'Scene1','Picks one of four scene files. Each keeps its own brightness, picture and matrix settings, so you can prepare looks for different situations.',{k:'shooting mode look file',warn:'Choose the scene first and adjust afterwards. White balance results are stored per scene.',p:[31,44]}),
 to('Brightness','Brightness 1/2','Opens the exposure settings: iris, shutter, gain, ND.',{in:1}),to('Picture','Picture 1/8','Opens the picture settings: white balance, black level, detail, gamma, knee, noise reduction.',{in:1}),to('Matrix','Matrix 1/5','Opens the colour matrix.',{in:1}),to('Lens','Lens','Opens focus, zoom and stabiliser settings.')],{scene:1});
const sys=g=>g('System 1/2|Format'),SH={a:['1/60','1/100','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/8000','1/10000']},shut=g=>{const f=sys(g),s=/2(9\.97|5)|23\.98|24p/.test(f);return /29\.97/.test(f)?['1/30',...SH.a]:/23\.98|24p/.test(f)?['1/24','1/48',...SH.a]:/25p|25PsF/.test(f)?['1/25','1/50',...SH.a]:SH.a};
const syn=g=>{const f=sys(g),b=/29\.97/.test(f)?'30.0Hz':/23\.98|24p/.test(f)?'24.0Hz':/25p|25PsF/.test(f)?'25.0Hz':/50/.test(f)?'50.0Hz':'60.0Hz';return [b,'7200Hz']};
add('Brightness 1/2','Camera',3,'*',44,[
 I('Picture Level',R(-50,50,1,'',1),'0','The brightness the automatic exposure aims for. Raise it for a brighter picture, lower it for a darker one.',{k:'exposure brighter darker',warn:'Only works while something is automatic: iris on Auto, shutter on ELC or gain on Auto.'}),
 I('Iris Mode',['Manual','Auto'],'Auto','Auto adjusts the iris to reach the picture level. Manual leaves the iris to you.',{k:'aperture exposure'}),
 I('Auto Iris Speed',['Slow','Normal','Fast'],'Normal','How quickly the automatic iris reacts to a change of light.'),
 I('Auto Iris Window',['Normal1','Normal2','Center'],'Normal1','Which part of the picture the automatic iris measures. Normal1 leans to the middle, Normal2 to the bottom, Center is a spot in the middle.'),
 I('Auto Iris Close Limit',['Normal','F8','F7','F5.6'],'Normal','How far the automatic iris may close. Normal goes to about F9.',{k:'aperture'}),
 I('Shutter Mode',['Off','Step','Synchro','ELC'],'Off','Off, fixed steps, a finely adjustable frequency for screens, or ELC, where the electronic shutter controls the exposure.',{k:'shutter speed',p:45,warn:'In 29.97p, 25p, 24p and 23.98p formats, Off means a shutter of 1/50.'}),
 I('Step/Synchro',g=>g('Shutter Mode')=='Synchro'?syn(g):shut(g),g=>{const f=/50Hz/.test(g('Frequency'));return g('Shutter Mode')=='Synchro'?(f?'50.0Hz':'60.0Hz'):f?'1/120':'1/100'},'The shutter speed for the chosen mode. A faster shutter freezes movement but makes the picture darker. With Synchro you match the frequency of a screen in shot, which reduces the lines it shows.',{in:1,p:[35,45],k:'flicker monitor shutter speed',if:['Works only when Shutter Mode is Step or Synchro.',is('Shutter Mode','Step','Synchro')],opts:'Step: 1/60, 1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/8000, 1/10000. 29.97p adds 1/30, 25p adds 1/25 and 1/50, 24p and 23.98p add 1/24 and 1/48. Synchro: 60.0, 50.0, 30.0, 25.0 or 24.0 Hz, depending on the format, up to 7200 Hz. The manual gives no step for Synchro, so the practice menu has only the two ends',dt:'1/100 or 60.0Hz (59.94Hz models), 1/120 or 50.0Hz (50Hz models)'}),
 I('ELC Limit',['1/100','1/120','1/250'],'1/250','The fastest shutter that ELC may use.',{in:1,p:45,if:['Works only when Shutter Mode is ELC.',is('Shutter Mode','ELC')],keep:1,warn:'Under fluorescent or mercury lamps, ELC can cause pulsing brightness, colour changes and moving stripes.'})],{scene:1});
add('Brightness 2/2','Camera',3,'*',45,[
 I('Gain',g=>['Auto',...R(-3,g('Super Gain')=='On'?42:36,1,'dB')],'0dB','Electronic amplification of the picture. Raise it in dark places, lower it in bright ones. Auto follows the light.',{k:'sensitivity iso noise dark',warn:'More gain gives more noise.',opts:'Auto, −3dB to 36dB, or up to 42dB with Super Gain on'}),
 I('Super Gain',OO,'Off','Allows gain above 36 dB, up to 42 dB.',{in:1}),
 I('AGC Max Gain',['6dB','12dB','18dB'],'18dB','The most gain that Auto may add.',{in:1}),
 I('Frame Mix',['Off','6dB','12dB','18dB','24dB'],'Off','Brightens the picture by adding frames together on the sensor. Movement then looks as if frames are missing.',{if:['Works only when Shutter Mode is Off, and not in 29.97p, 25p, 24p and 23.98p formats.',g=>g('Shutter Mode')=='Off'&&!/(29\.97|25|24|23\.98)(p|PsF)/.test(sys(g))],keep:1}),
 I('ND Filter',['Through','1/4','1/16','1/64'],'Through','The neutral density filter in the lens. It cuts the light to a quarter, a sixteenth or a sixty-fourth, or not at all with Through.',{k:'neutral density bright sun',p:46,warn:'Cannot be changed in night mode.'}),
 I('Day/Night',['Day','Night'],'Day','Night shoots with infrared light. The picture is black and white and the iris is held open.',{k:'infrared black white',p:46,warn:'White balance and the ND filter cannot be used in night mode, and pedestal does not work properly.'})],{scene:1});
const AB=['Works only when White Balance Mode is AWB A or AWB B.',is('White Balance Mode','AWB A','AWB B')],ABV=['Works only when White Balance Mode is AWB A, AWB B or VAR.',is('White Balance Mode','AWB A','AWB B','VAR')],AT=['Works only when White Balance Mode is ATW.',is('White Balance Mode','ATW')],K=['2000K','3200K','15000K'];/* only the values the manual names: it gives no step */const ST='The manual gives the range but no step size, so the practice menu offers only 2000K, 3200K and 15000K.';
add('Picture 1/8','Camera',3,'*',46,[
 I('White Balance Mode',['ATW','AWB A','AWB B','3200K','5600K','VAR'],'AWB A','ATW keeps correcting by itself. AWB A and B are two memories for a measured white. 3200K suits halogen, 5600K suits daylight or fluorescent light, VAR lets you type a colour temperature.',{k:'white balance colour',p:[37,46],warn:'To measure white, fill the picture with something white that is not shiny and press SET on the remote.'}),
 I('Color Temperature',g=>K,'3200K','The colour temperature for VAR.',{in:1,if:['Works only when White Balance Mode is VAR.',is('White Balance Mode','VAR')],keep:1,opts:'2000K to 15000K',warn:'The manual calls the value a reference, not an exact measurement (page 38). '+ST}),
 I('R Gain',R(-200,200,1,'',1),'0','Adds or removes red on top of the white balance.',{in:1,if:ABV,keep:1}),I('B Gain',R(-200,200,1,'',1),'0','Adds or removes blue on top of the white balance.',{in:1,if:ABV,keep:1}),
 to('Color TEMP. Setting','Color TEMP. Setting','Opens finer settings for AWB A and AWB B.',{in:1,if:AB,keep:1}),
 I('AWB Gain Offset',OO,'Off','What happens to your R Gain and B Gain when you measure a new white. Off sets them back to 0, On keeps them.',{in:1}),
 I('ATW Speed',['Normal','Slow','Fast'],'Normal','How quickly automatic tracking follows a change of light.',{in:1,if:AT,keep:1,p:47}),
 I('ATW Target R',R(-10,10,1,'',1),'0','Shifts the red level that automatic tracking settles on.',{in:1,if:AT,keep:1,p:47}),I('ATW Target B',R(-10,10,1,'',1),'0','Shifts the blue level that automatic tracking settles on.',{in:1,if:AT,keep:1,p:47})],{scene:1});
add('Color TEMP. Setting','Picture 1/8',4,'*',47,[
 {n:'White Balance Mode',info:g=>g('Picture 1/8|White Balance Mode'),what:'Shows the mode chosen on Picture 1/8. You cannot change it here.'},
 I('Color Temperature',K,'3200K','Shifts the colour temperature of AWB A or AWB B by changing red and blue together.',{in:1,if:AB,keep:1,opts:'2000K to 15000K',warn:ST}),
 I('R Gain',R(-400,400,1,'',1),'0','Moves the colours along the red axis.',{in:1,if:AB,keep:1}),I('B Gain',R(-400,400,1,'',1),'0','Moves the colours along the blue axis.',{in:1,if:AB,keep:1}),I('G Axis',R(-400,400,1,'',1),'0','Moves the colours along the green axis by changing red and blue.',{in:1,if:AB,keep:1})],{scene:1});
add('Picture 2/8','Camera',3,'*',48,[
 I('Chroma Level',['Off',...R(-99,99,1,'%')],'0%','How strong the colours are.',{k:'saturation colour'}),I('Chroma Phase',R(-31,31,1,'',1),'0','Fine adjustment of the hue of all colours.',{k:'hue'}),
 I('Master Pedestal',R(-200,200,1,'',1),'0','The black level. Lower makes dark parts darker, higher makes them lighter.',{k:'black level pedestal',p:[40,48]}),
 I('R Pedestal',R(-100,100,1,'',1),'0','Black level of red only.',{in:1}),I('G Pedestal',R(-100,100,1,'',1),'0','Black level of green only.',{in:1}),I('B Pedestal',R(-100,100,1,'',1),'0','Black level of blue only.',{in:1}),
 I('Pedestal Offset',OO,'Off','What happens to the red, green and blue pedestal after an automatic black balance. Off sets them to 0, On keeps them.',{in:1})],{scene:1});
const DT=['Works only when Detail is On.',is('Detail','On')];
add('Picture 3/8','Camera',3,'*',48,[
 I('Detail',OO,'On','Switches edge sharpening on or off.',{k:'sharpness'}),I('Master Detail',R(-31,31,1,'',1),'0','The overall amount of sharpening.',{in:1,if:DT,keep:1,k:'sharpness'}),
 I('Detail Coring',R(0,60),'15','Leaves out small signals, such as noise, so they are not sharpened.',{in:1,if:DT,keep:1}),I('V Detail Level',R(-7,7,1,'',1),'0','Sharpening in the vertical direction.',{in:1,if:DT,keep:1}),
 I('Detail Frequency',R(-7,7,1,'',1),'0','Which size of detail is sharpened. −7 is low frequency, +7 is high frequency for finer subjects.',{in:1,if:DT,keep:1}),
 I('Level Depend.',R(-7,7,1,'',1),'0','Holds back the sharpening of one part of the brightness range. The higher the value, the more the detail in bright parts is compressed.',{in:1,if:DT,keep:1}),
 I('Knee Aperture Level',R(0,5),'2','Sharpening in very bright parts.',{in:1,if:DT,keep:1}),I('Detail Gain(+)',R(-31,31,1,'',1),'0','Sharpening on the bright side of edges.',{in:1,if:DT,keep:1}),I('Detail Gain(−)',R(-31,31,1,'',1),'0','Sharpening on the dark side of edges.',{in:1,if:DT,keep:1})],{scene:1});
add('Picture 4/8','Camera',3,'*',49,[
 I('Skin Detail',OO,'Off','Smooths skin.',{if:DT,keep:1,k:'face skin smooth'}),I('Skin Detail Effect',R(0,31),'16','How smooth skin becomes. Higher is smoother.',{in:1,keep:1,if:['Works only when Detail and Skin Detail are both On.',g=>g('Detail')=='On'&&g('Skin Detail')=='On']})],{scene:1});
const DC=['Works only in a 2160 format and when DownCon Detail is On.',g=>/^2160/.test(sys(g))&&g('DownCon Detail')=='On'],dc=(n,v,d,w,p=49)=>I('DC. '+n,v,d,w,{in:1,if:DC,keep:1,p});
add('Picture 5/8','Camera',3,'*',49,[
 I('DownCon Detail',OO,'On','Sharpens the edges of the HD picture that the camera makes from a 4K picture.',{k:'sharpness hd down conversion',if:['Works only in a 2160 format.',g=>/^2160/.test(sys(g))],keep:1}),
 dc('Master Detail',R(-31,31,1,'',1),'−20','The overall amount of sharpening of the HD picture.'),dc('Detail Coring',R(0,60),'15','Leaves out small signals, such as noise, so they are not sharpened.'),dc('V Detail Level',R(-7,7,1,'',1),'+7','Sharpening in the vertical direction.'),
 dc('Detail Frequency',R(-2,2,1,'',1),'0','Which size of detail is sharpened. −2 is low frequency, +2 is high frequency for finer subjects.'),dc('Level Depend.',R(-7,7,1,'',1),'0','The higher the value, the more the detail in bright parts is compressed.',50),dc('Knee Aperture Level',R(0,5),'2','Sharpening in very bright parts.',50)],{scene:1});
const GM=(...n)=>['Works only when Gamma Mode is '+n.join(' or ')+'.',is('Gamma Mode',...n)],NH=['Not available when Gamma Mode is HLG.',g=>g('Gamma Mode')!='HLG'];
add('Picture 6/8','Camera',3,'*',50,[
 I('Gamma Mode',['HD','FILMLIKE1','FILMLIKE2','FILMLIKE3','FILM REC','VIDEO REC','HLG'],'HD','The type of gamma curve. HD is standard video. FILMLIKE1 to 3 keep more and more gradation in the highlights. FILM REC and VIDEO REC are the cinema curves, HLG is for HDR.',{k:'curve look hdr hlg log',warn:'Streaming stops for a moment when you change to or from HLG.'}),
 I('Gamma',R(.3,.75,.01,'',0,2),'0.45','Shape of the curve in the darker tones. Lower gives sharper contrast, higher gives brighter shadows and softer contrast.',{in:1,if:NH,keep:1}),
 I('F-REC Dynamic Level',['200%','300%','400%','500%','600%'],'500%','The dynamic range of FILM REC.',{in:1,if:GM('FILM REC'),keep:1}),I('F-REC Black STR. Level',R(0,30,1,'%'),'0%','The black stretch of FILM REC.',{in:1,if:GM('FILM REC'),keep:1}),
 I('V-REC Knee Slope',R(150,500,50,'%'),'150%','The slope of the knee in VIDEO REC.',{in:1,if:GM('VIDEO REC'),keep:1}),I('V-REC Knee Point',R(30,107,1,'%'),'30%','The level where the knee of VIDEO REC starts.',{in:1,if:GM('VIDEO REC'),keep:1}),
 I('Black Gamma',R(-8,8,1,'',1),'0','Bends the curve in the dark parts only. Negative values compress them, positive values open them up.',{in:1,k:'shadows',p:51}),I('Black Gamma Range',['1','2','3'],'1','How far up the black gamma works: 1 is about 20%, 2 about 30%, 3 about 40%.',{in:1,p:51}),
 I('DRS',['Off','Low','Mid','High'],'Off','Corrects scenes with very bright and very dark parts together.',{k:'dynamic range contrast',p:51,if:NH,keep:1,warn:'While DRS is on, the knee settings do not work.'})],{scene:1});
const KM=['Works only when Knee Mode is Manual, DRS is off and Gamma Mode is not HLG.',g=>g('Knee Mode')=='Manual'&&g('DRS')=='Off'&&g('Gamma Mode')!='HLG'],KN=['Works only when DRS is off and Gamma Mode is not HLG.',g=>g('DRS')=='Off'&&g('Gamma Mode')!='HLG'];
add('Picture 7/8','Camera',3,'*',51,[
 I('Knee Mode',['Off','Auto','Manual'],'Auto','Compresses highlights so they do not burn out. Auto sets the knee itself, Manual uses the point and slope below.',{k:'highlights',if:KN,keep:1}),
 I('Auto Knee Response',R(1,8),'4','How quickly the automatic knee reacts. A lower number is faster.',{in:1,if:KN,keep:1}),I('Knee Point',R(70,107,.5,'%',0,1),'93.0%','The level where the compression starts.',{in:1,if:KM,keep:1}),I('Knee Slope',R(0,99),'99','How steep the compressed part is.',{in:1,if:KM,keep:1}),
 I('HLG Knee',OO,'Off','Switches the knee for HLG on or off.',{if:GM('HLG'),keep:1,k:'hdr highlights'}),I('HLG Knee Point',R(55,100,1,'%'),'55%','The level where the HLG knee starts.',{in:1,if:GM('HLG'),keep:1}),I('HLG Knee Slope',R(0,100),'10','How steep the HLG knee is.',{in:1,if:GM('HLG'),keep:1})],{scene:1});
add('Picture 8/8','Camera',3,'*',52,[
 I('White Clip',OO,'On','Cuts the signal at a maximum level.',{if:NH,keep:1}),I('White Clip Level',R(90,109,1,'%'),'109%','The maximum level.',{in:1,if:['Works only when White Clip is On and Gamma Mode is not HLG.',g=>g('White Clip')=='On'&&g('Gamma Mode')!='HLG'],keep:1,warn:'With Knee Mode on Auto, changing this also changes the knee.'}),
 I('DNR',['Off','Low','High'],'Low','Digital noise reduction for a clean picture in low light.',{k:'noise grain',warn:'It can leave more of a trail behind movement.'})],{scene:1});
const MT=['Can be changed only when Matrix Type is User.',is('Matrix Type','User')],TY=['Normal','EBU','NTSC'],mx=(n,a,what,o)=>I(n,R(-63,63,1,'',1),'0',what,{...o,fix:g=>{const i=TY.indexOf(g('Matrix Type'));return i<0?null:m((a[i]>0?'+':'')+a[i])},fixNote:'This value belongs to the chosen matrix. Set Matrix Type to User to change it.',warn:MT[0],dt:`Normal ${m(a[0])}, EBU ${m(a[1])}, NTSC ${m(a[2])}, User 0`,k:'colour correction'});
add('Matrix 1/5','Camera',3,'*',52,[
 I('Matrix Type',['Normal','EBU','NTSC','User'],'Normal','Loads a ready-made colour matrix, or opens your own with User.',{k:'colour match cameras'}),I('Adaptive Matrix',OO,'Off','Lets the camera hold back the linear matrix when the shooting conditions call for it.')],{scene:1});
add('Matrix 2/5','Camera',3,'*',53,[['R-G',[0,3,-21]],['R-B',[0,3,-18]],['G-R',[16,4,21]],['G-B',[19,12,20]],['B-R',[0,-16,-15]],['B-G',[18,16,14]]].map(([n,a])=>mx(n,a,`Moves the colours along the ${n} axis.`)),{head:'[Linear Matrix]',scene:1});
const CC=(id,p,h,l)=>add(id,'Camera',3,'*',p,l.flatMap(([n,c,a,b])=>[mx(n+' Saturation',a,`How strong ${c} is.`,{row:n,col:0}),mx(n+' Phase',b,`The hue of ${c}.`,{row:n,col:1})]),{head:h,scene:1});
CC('Matrix 3/5',53,'[Color Correction 1/3]',[['B_Mg','the colour between blue and magenta',[15,0,0],[6,0,0]],['Mg','magenta',[13,0,0],[10,0,0]],['Mg_R','the colour between magenta and red',[4,3,0],[10,0,-9]],['Mg_R_R','the colour of one part magenta and three parts red',[2,-3,-5],[6,-7,-19]],['R','red',[0,-7,8],[1,-4,-9]],['R_R_Yl','the colour of three parts red and one part yellow',[4,7,13],[6,1,0]]]);
CC('Matrix 4/5',54,'[Color Correction 2/3]',[['R_Yl','the colour between red and yellow',[5,5,20],[11,2,6]],['R_Yl_Yl','the colour of one part red and three parts yellow',[10,12,22],[3,0,6]],['Yl','yellow',[8,12,24],[0,0,6]],['Yl_Yl_G','the colour of three parts yellow and one part green',[3,9,8],[2,0,4]],['Yl_G','the colour between yellow and green',[18,16,15],[8,6,7]],['G','green',[20,13,11],[16,0,6]]]);
CC('Matrix 5/5',54,'[Color Correction 3/3]',[['G_Cy','the colour between green and cyan',[15,14,16],[8,6,8]],['Cy','cyan',[9,7,0],[8,14,17]],['Cy_B','the colour between cyan and blue',[1,0,0],[11,0,18]],['B','blue',[5,0,0],[-10,0,5]]]);
add('Lens','Camera',3,'#',55,[
 I('Focus Mode',['Manual','Auto'],'Auto','Auto keeps the picture in focus all the time. Manual leaves focus to you.',{k:'autofocus sharp blurred'}),
 I('Zoom Mode',['Opt.Zoom','i.Zoom','D.Zoom'],'Opt.Zoom','Optical zoom up to 20 times, i.Zoom up to 32 times with little loss, or digital zoom, which makes the picture coarser.',{k:'zoom further closer'}),
 I('Max Digital Zoom',R(2,10).map(x=>'x'+x),'x10','The largest digital zoom.',{in:1,if:['Works only when Zoom Mode is D.Zoom.',is('Zoom Mode','D.Zoom')],keep:1}),
 I('Digital Extender',['Off','x1.4','x2.0'],'Off','Enlarges the picture by a fixed 1.4 or 2 times.',{if:['Works only when Zoom Mode is Opt.Zoom.',is('Zoom Mode','Opt.Zoom')],keep:1}),
 I('OIS',OO,'Off','Steadies the picture by moving the lens.',{k:'stabiliser shake wobble',warn:'It corrects less while the head pans or tilts.'})]);

/* ---------------- System ---------------- */
const FM={'59.94Hz':['2160/29.97p','1080/59.94p','1080/59.94i','1080/29.97p','1080/29.97PsF','1080/23.98p(59.94i)','720/59.94p'],'50Hz':['2160/25p','1080/50p','1080/50i','1080/25p','1080/25PsF','720/50p'],'24Hz':['2160/24p','1080/24p'],'23.98Hz':['2160/23.98p','1080/23.98p','1080/23.98PsF']};
add('System 1/2','Top Menu',2,'#',55,[
 I('Frequency',Object.keys(FM),'59.94Hz','The frame rate family of the camera.',{p:[55,58],k:'frame rate 50 60 hz',dt:'59.94Hz (WP, KP models), 50Hz (WE, KE models)',warn:'The camera restarts. Check first that your monitor can show the new frequency.',ask:v=>({t:'Frequency',x:['Do you want to set Frequency?','( '+v+' )'],o:['CANCEL','O.K.'],done:'The real camera now restarts.'})}),
 I('Format',g=>FM[g('Frequency')],g=>/^2/.test(g('Frequency'))?FM[g('Frequency')][0]:FM[g('Frequency')][1],'The resolution and scanning the camera works in. SDI, HDMI and the network follow it.',{p:[55,58,74],k:'resolution 4k uhd hd interlaced progressive',opts:Object.entries(FM).map(([a,b])=>a+': '+b.join(', ')).join('. '),dt:'1080/59.94p or 1080/50p, depending on the model',warn:'Streaming stops and the output formats go back to their standard values. Without a Yes within 10 seconds, the old format comes back. The 2160 formats are in the table on page 74, but not in the text on page 55.',ask:v=>({t:'Format',x:['Do you want to set','Format('+v+')?'],o:['CANCEL','O.K.'],then:{t:'Format',x:['Are you O.K.?'],o:['No','Yes']}})}),
 I('Shooting Mode',['Normal','High Sens.'],'Normal','High Sens. makes the camera more sensitive for dark places.',{k:'low light dark sensitivity'}),
 I('Horizontal Phase',R(-206,49,1,'',1),'0','Shifts the picture timing until it lines up with the sync signal on G/L IN.',{g:'Genlock',in:1,p:[41,55],k:'genlock sync timing'})]);
const FN=(n,w)=>I(n,['Auto','Low','Mid','High'],'High','Speed of the cooling fan near '+w+'.',{p:57,k:'noise cooling',warn:'The camera can stop the fan when cold, or run it on High when hot, whatever you set here.'});
add('System 2/2','Top Menu',2,'#',56,[
 I('Serial',OO,'Off','Sends pan, tilt, zoom and other data in the free-d protocol through RS-422, for virtual studios.',{g:'Tracking Data Output',in:1,p:[56,59],k:'free-d freed virtual studio augmented reality',warn:'A controller such as the AW-RP150 can then no longer be connected over the serial line.'}),
 I('IP',OO,'Off','Sends the same tracking data over the network, to up to four addresses that you set on the web page.',{g:'Tracking Data Output',in:1,p:[56,60],k:'free-d freed virtual studio udp',warn:'Streaming over IP can lag or drop frames while this is on. Panasonic advises Off when you stream.'}),
 I('Invert Pan/Tilt Axis',OO,'Off','Turns the pan and tilt values around in the tracking data.',{g:'Tracking Data Output',in:1}),
 I('Camera ID',Array.from({length:256},(_,i)=>'0x'+i.toString(16).toUpperCase().padStart(2,'0')),'0xFF','The number of this camera in the tracking data.',{g:'Tracking Data Output',in:1}),
 I('Wireless Control',['Enable','Disable'],'Enable','Allows or blocks the infrared remote control.',{p:57,k:'infrared remote',warn:'If you switch the camera on with the remote, the remote works whatever you set here.'}),FN('Fan1','the lens'),FN('Fan2','the pan-tilt head')]);

/* ---------------- Output ---------------- */
const o3=g=>{const f=sys(g);return /^2160/.test(f)?(l=>/24p/.test(l)?[l]:[l,l.replace('p','PsF')])('1080/'+f.slice(5)):/^1080\/(59\.94|50)p$/.test(f)?[f,f.replace('p','i')]:[f]},oh=g=>{const f=sys(g);return /PsF/.test(f)?[f.replace('PsF','p')]:/\(59\.94i\)/.test(f)?['1080/23.98p(59.94p)']:/^2160/.test(f)?[f,'1080/'+f.slice(5)]:[f]};
const HO=(n,g1,x)=>I(n,['SDR','HDR(2020)','HDR(709)'],'HDR(2020)','What this output sends when the camera works in HLG: a standard picture, or HDR with BT.2020 or BT.709 colours.',{g:g1,in:1,k:'hdr hlg',if:['Can be changed only when Gamma Mode is HLG.',is('Gamma Mode','HLG')],keep:1});
add('Output 1/5','Top Menu',2,'#',61,[
 I('Format',o3,g=>o3(g)[0],'The format on 3G SDI OUT. It is never more than 1080.',{g:'3G SDI',in:1,p:[61,75],opts:'2160 system formats: 1080 in the same rate, as p or PsF (24p only as p). 1080/59.94p and 1080/50p: p or i. Others: the same format',dt:'1080/59.94p or 1080/50p'}),
 HO('HDR Output Select','3G SDI'),
 I('3G SDI Out',['LevelA','LevelB'],'LevelA','Which kind of 3G signal the camera sends for 1080 at 50p or 59.94p.',{g:'3G SDI',in:1,keep:1,if:['Can be changed only when this format is 1080/59.94p or 1080/50p.',g=>/^1080\/(59\.94|50)p$/.test(g('Output 1/5|Format'))]}),
 I('Format ',oh,g=>oh(g)[0],'The format on HDMI. It follows the system format. PsF formats come out as p.',{g:'HDMI',in:1,p:[61,75],opts:'2160 system formats: the same 2160 format or its 1080 version. PsF becomes p, 1080/23.98p over 59.94i becomes over 59.94p. Others: the same format',dt:'1080/59.94p or 1080/50p'}),
 HO('HDR Output Select ','HDMI'),
 {n:'Video Sampling',info:'4:2:2/10bit',g:'HDMI',in:1,what:'The colour sampling on HDMI. It is fixed.',opts:'4:2:2/10bit'}]);
const AU=['Works only when Audio is On.',is('Audio','On')],CB=['Works only when Bar is Colorbar.',is('Bar','Colorbar')];
add('Output 2/5','Top Menu',2,'#',62,[
 I('Bar',['Camera','Colorbar'],'Camera','Shows the camera picture or colour bars.',{k:'test colour bars',warn:'The bars are always SDR, also on an output set to HDR.'}),I('Color Bar Type',['Type1','Type2'],'Type2','Which of the two bar patterns is shown. The manual pictures both.',{in:1,if:CB,keep:1}),
 I('Tone',['Off','Low','Normal'],'Normal','The 1 kHz test tone that goes with the colour bars.',{in:1,if:CB,keep:1,k:'1 khz test tone'}),
 I('Audio',OO,'Off','Switches the audio input on.',{k:'sound microphone'}),I('Input Type',['Mic','Line'],'Line','What is connected to AUDIO IN: a microphone or a line signal.',{in:1,if:AU,keep:1}),
 I('Volume Level',R(-36,12,3,'dB',1),'0dB','The audio level.',{in:1,if:AU,keep:1,k:'sound louder',p:[62,75]}),I('Plugin Power',OO,'Off','Powers a plug-in power microphone.',{in:1,keep:1,if:['Works only when Audio is On and Input Type is Mic.',g=>g('Audio')=='On'&&g('Input Type')=='Mic']})]);
const OSD=(n,w)=>I(n,OO,'On',`Shows or hides menus and status on ${w}.`,{g:'OSD Mix',in:1,k:'overlay menu on screen',warn:'When it is off, the menu can still be shown for about a minute after power on.'});
add('Output 3/5','Top Menu',2,'#',62,[OSD('3G SDI','3G SDI OUT'),OSD('HDMI','HDMI'),OSD('IP','the network picture')]);
add('Output 4/5','Top Menu',2,'#',63,[
 I('OSD Off With R-Tally',OO,'Off','Hides the menu and status while the camera has red tally, and shows the menu again when the tally ends.',{k:'on air tally overlay'}),I('OSD Status',OO,'Off','Shows messages about white and black balance and errors on the picture.'),
 I('Tally',['Enable','Disable'],'Enable','Lets the tally signal switch the tally lamp.',{k:'red light on air'}),I('R',['Limit','Unlimit'],'Unlimit','Limit keeps the red tally lamp on the camera dark. Controllers still show tally.',{g:'Tally LED Limit',in:1}),I('G',['Limit','Unlimit'],'Unlimit','Limit keeps the green tally lamp on the camera dark. Controllers still show tally.',{g:'Tally LED Limit',in:1}),
 I('Tally Brightness',['Low','Mid','High'],'Low','How bright the tally lamp is.')]);
add('Output 5/5','Top Menu',2,'#',63,[
 I('Status Lamp',['Enable','Disable'],'Enable','Disable keeps the lamp on the front dark while the camera works.',{warn:'It can still light during start-up, a firmware update or a fault.'}),
 I('Output1',['Off','R-Tally','G-Tally'],'Off','What contact output 1 on the RS-422 connector passes on: nothing, red tally or green tally.',{g:'External Output',in:1,p:[16,63]}),I('Output2',['Off','R-Tally','G-Tally'],'Off','What contact output 2 on the RS-422 connector passes on.',{g:'External Output',in:1,p:[16,63]})]);

/* ---------------- Pan/Tilt ---------------- */
add('Pan/Tilt','Top Menu',2,'#',64,[
 I('Install Position',['Desktop','Hanging'],'Desktop','Tells the camera whether it stands or hangs. Hanging turns the picture and the pan and tilt directions around.',{k:'ceiling upside down flip'}),
 I('Smart Picture Flip',['Off','Auto'],'Off','Auto turns the picture the right way up when the head tilts past a certain angle.',{k:'upside down'}),I('Flip Detect Angle',R(60,120,1,'deg'),'90deg','The tilt angle at which the picture flips.',{in:1,if:['Works only when Smart Picture Flip is Auto.',is('Smart Picture Flip','Auto')],keep:1}),
 I('P/T Speed Mode',['Normal(60deg/s)','Fast(180deg/s)','Quick(60deg/s)'],'Normal(60deg/s)','The highest pan and tilt speed. Quick has the same top speed as Normal but gets there and stops sooner.',{k:'faster move',warn:'Fast can make more noise. Preset moves stay at the speed of Normal.'}),
 I('Speed With Zoom Position',OO,'On','Slows pan and tilt down as you zoom in, so tight shots stay easy to control. Presets are not affected.',{k:'slow joystick zoomed'}),
 I('Focus Adjust With PTZ.',OO,'Off','Corrects a manual focus that would go soft while the head moves or zooms.',{if:['Works only when Focus Mode is Manual.',is('Focus Mode','Manual')],keep:1,k:'soft blurred zoom focus'}),
 I('Power On Position',['None','Standby','Home','Preset'],'None','Where the camera points after power on. None keeps the last direction with the zoom wide, Standby goes to where it was at standby, Home points straight ahead with the zoom wide, Preset goes to a preset.',{k:'start position'}),
 I('Preset Number',R(1,100).map(x=>x.padStart(3,'0')),'001','The preset for power on.',{in:1,if:['Works only when Power On Position is Preset.',is('Power On Position','Preset')],keep:1,warn:'If that preset is empty, the camera acts as with None.'})]);

/* ---------------- Preset ---------------- */
const tab=is('Preset Speed Unit','Speed Table'),tim=is('Preset Speed Unit','Time');
add('Preset 1/2','Top Menu',2,'#',65,[
 I('Preset Speed Unit',['Speed Table','Time'],'Speed Table','Whether you set recall moves by speed or by duration.'),I('Preset Speed Table',['Slow','Fast'],'Fast','The speed range behind the values 1 to 30.',{if:['Works only when Preset Speed Unit is Speed Table.',tab],keep:1}),
 I('Preset Speed',g=>tim(g)?R(1,99,1,'s'):R(1,30),g=>tim(g)?'20s':'20','How fast, or in how many seconds, the camera moves to a preset.',{k:'faster slower recall',opts:'1 to 30, or 1s to 99s when Preset Speed Unit is Time',dt:'20 or 20s',warn:'High speeds can make the picture sway when the head stops.'}),
 I('Preset Acceleration',['Manual','Auto'],'Auto','Auto handles the start and stop of a recall itself. Manual uses the setting below.',{if:['Works only when Preset Speed Unit is Speed Table.',tab],keep:1}),
 I('Acceleration',R(1,6),'3','How quickly the head speeds up and slows down. Higher is quicker.',{in:1,if:['Works only when Preset Speed Unit is Speed Table and Preset Acceleration is Manual.',g=>tab(g)&&g('Preset Acceleration')=='Manual'],keep:1}),
 I('Preset Scope',['Mode A','Mode B','Mode C'],'Mode A','What a preset brings back. All modes recall pan, tilt, zoom and focus. Mode B adds iris. Mode A adds iris, gain and white balance.'),
 I('Preset Digital Extender',OO,'Off','On also recalls the digital extender setting.')]);
add('Preset 2/2','Top Menu',2,'#',66,[
 I('Preset Thumbnail Update',OO,'On','On stores a small still picture with each preset. Off keeps the earlier still.',{warn:'If OSD Mix is on for IP, the menu ends up in the still too.'}),
 I('Preset Name',['Reset','Hold'],'Reset','When you store over a preset, Reset puts the name back to Preset and its number, Hold keeps your name.',{warn:'You type names on the web page: letters, digits, underscore and space.'}),
 I('Preset Iris',OO,'Off','On also recalls Picture Level, Iris Mode, Auto Iris Speed, Auto Iris Window and Auto Iris Close Limit.',{if:['Works only when Preset Scope is Mode A or Mode B.',is('Preset Scope','Mode A','Mode B')],keep:1}),
 I('Preset Zoom Mode',['Mode A','Mode B'],'Mode A','Mode A zooms along with the move. Mode B finishes the zoom sooner.'),
 I('Freeze During Preset',OO,'Off','On holds a still picture on the outputs while the camera moves to a preset.',{k:'still hide move'})]);

/* ---------------- Maintenance ---------------- */
const nfo=(n,info,what,o={})=>({n,info,what,...o}),ver='V01.00',vs=(n,w,g,p)=>nfo(n,ver,w,{g,in:g?1:0,p,opts:'Shows a version number. V01.00 is the example in the manual'});
add('Maintenance','Top Menu',2,'#',67,[to('Firmware Version','Firmware Version 1/2','Shows the software versions.',{k:'update'}),to('IP Network','IP Network','Shows and sets the IP address.',{k:'network address'}),to('Initialize','Initialize','Puts settings back to the factory values.',{k:'reset factory'}),to('Hour Meter','Hour Meter','Shows how long the camera and the fans have run.'),to('HDMI Status','HDMI Status','Shows what is connected to HDMI.'),to('Error Status','Error Status','Shows whether the camera has found a fault.')]);
add('Firmware Version 1/2','Maintenance',3,'#',67,[vs('System Version','The version of the whole camera.'),vs('Main/Network','Main and network software.','CPU Software'),vs('Camera','Camera software.','CPU Software'),vs('Lens','Lens software.','CPU Software'),vs('Servo','Software of the motors.','CPU Software'),vs('Interface','Software of the connections.','CPU Software')]);
add('Firmware Version 2/2','Maintenance',3,'#',68,[vs('Main/Network','Main and network data memory.','EEPROM'),vs('Interface','Data memory of the connections.','EEPROM'),vs('COM','Communication.','FPGA'),vs('AVIO','Picture processing.','FPGA')]);
const dh='Cannot be changed while DHCP is on. Switch DHCP off on the web page (page 119).';
add('IP Network','Maintenance',3,'#',68,[nfo('IP Address','192.168.0.10','The network address of the camera. This practice menu shows the factory address and does not edit it.',{below:1,warn:dh,opts:'Factory setting: 192.168.0.10'}),nfo('Subnet Mask','255.255.255.0','The subnet mask of the camera.',{below:1,warn:dh,opts:'Factory setting: 255.255.255.0'}),nfo('Default Gateway','192.168.0.1','The gateway of the camera.',{below:1,warn:dh,opts:'Factory setting: 192.168.0.1'}),
 {n:'Set Execute',what:'Applies the three addresses above. Until then nothing changes.',do:x=>x.say('The camera now uses the addresses above.')}]);
const keepF=['System 1/2|Frequency','System 1/2|Format'];
add('Initialize','Maintenance',3,'#',69,[{n:'Menu settings',p:69,opts:'CANCEL, O.K.',k:'reset factory default',what:'Puts the camera menu back to the factory settings. Frequency, Format, the network settings and the white and black balance results stay as they are.',do:x=>x.ask({t:'Initialize',m:'###',x:['Do you want to initialize','Menu settings?'],o:['CANCEL','O.K.'],f:i=>{if(i){for(const k of [...x.V.keys()])if(!keepF.includes(k))x.V.delete(k);x.say('Menu settings initialized')}else x.say('Menu settings unchanged')}})}]);
add('Hour Meter','Maintenance',3,'#',69,[nfo('Operation','00000000','Hours that the camera has had power, in eight digits.'),nfo('Fan1','00000000','Hours that the fan near the lens has run.'),nfo('Fan2','00000000','Hours that the fan near the pan-tilt head has run.')]);
add('HDMI Status','Maintenance',3,'#',70,[nfo('Connect','HDMI','Whether the connection is HDMI or DVI.',{opts:'HDMI, DVI'}),nfo('Format',g=>g('Output 1/5|Format '),'The format that goes out of HDMI.'),nfo('Video Sampling','YPbPr 4:2:2/10bit','The colour sampling that is really sent. The connected monitor can force another one.',{opts:'---, RGB 8bit, YPbPr 4:2:2/10bit'}),nfo('HDR Output','HLG(2020)','Whether HDR goes out of HDMI. This is the example in the manual.',{opts:'---, SDR(709), HLG(2020), HLG(709)'}),nfo('Monitor','Available','Whether the connected monitor supports the signal. The Unsupport messages name what it cannot show.',{opts:'---, Available, Unsupport UHD, Unsupport HLG/2020, Unsupport HLG, Unsupport 2020, Unsupport Format'})]);
add('Error Status','Maintenance',3,'#',71,[nfo('Lens','No Error','Fault in the lens.',{opts:'No Error, Error'}),nfo('Pan/Tilt','No Error','Fault in the pan and tilt drive.',{opts:'No Error, Error'}),nfo('Fan','No Error','Fault in the fan.',{opts:'No Error, Error'}),nfo('Temperature','No Error','Whether the camera is too hot, or its temperature sensor may be broken.',{opts:'No Error, High Temperature, Sensor Error',warn:'Faults are also reported to a connected controller, such as the AW-RP150 or AW-RP60.'})]);
for(const id of ['Firmware Version 1/2','Firmware Version 2/2','IP Network','Initialize','Hour Meter','HDMI Status','Error Status'])S[id].ret=1;/* the cursor starts on Return */
return {note:'The screens follow the pictures on pages 43 to 71 of the manual. The room behind the menu is our own illustration, not a camera image. The keys are those of the wireless remote control, not its layout.',screens:S,series:[['Brightness 1/2','Brightness 2/2'],[1,2,3,4,5,6,7,8].map(i=>`Picture ${i}/8`),[1,2,3,4,5].map(i=>`Matrix ${i}/5`),['System 1/2','System 2/2'],[1,2,3,4,5].map(i=>`Output ${i}/5`),['Preset 1/2','Preset 2/2'],['Firmware Version 1/2','Firmware Version 2/2']]}
})();
