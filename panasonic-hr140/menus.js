/* Panasonic AW-HR140 camera menu: screens, options and factory settings from the operating instructions, pages 38 to 57, in our own words.
   Start values are those of the 59.94 Hz models (AW-HR140PJ). */
window.PTZ_MENU=(()=>{
const m=x=>String(x).replace('-','−'),R=(a,b,s=1,u='',plus=0,dec=0)=>Array.from({length:Math.round((b-a)/s)+1},(_,i)=>{const v=a+i*s;return m((plus&&v>0?'+':'')+v.toFixed(dec))+u});
const I=(n,v,d,what,o={})=>({n,v,d,what,...o}),OO=['Off','On'],ED=['Disable','Enable'],to=(n,t,what,o={})=>({n,to:t,what,...o}),S={},add=(id,up,lv,mark,p,items,o={})=>{let g='';/* group headings are lines of their own, as on the camera */
 S[id]={up,lv,mark,p,...o,items:items.flatMap(x=>{const h=x.g&&x.g!=g?[{n:x.g,head:1,what:'A heading. The settings are on the lines below it.'}]:[];g=x.g||'';return [...h,x]})}};
const is=(n,...v)=>g=>v.includes(g(n)),F50=g=>g('Frequency')=='50Hz';

add('Top Menu',null,1,'*',38,[
 to('Camera','Camera','Everything about the picture: scene files, exposure, colour, detail and matrix.'),
 to('System','System','Genlock phase, output format, and how the camera is mounted, moves and responds.'),
 to('Maintenance','Maintenance','Versions, IP address, reset and hour meter.')]);

/* ---------------- Camera ---------------- */
add('Camera','Top Menu',2,'*',39,[
 I('Scene',['Scene1','Scene2','Scene3','Scene4'],'Scene1','Chooses one of four sets of picture settings. Lines on screens marked with * are kept for each scene.',{k:'scene file shooting mode'}),
 to('Brightness','Brightness 1/2','Opens the exposure settings: iris, shutter, gain, ND.',{in:1}),to('Picture','Picture 1/4','Opens the picture settings: white balance, black level, detail, gamma, knee, noise and haze reduction.',{in:1}),to('Matrix','Matrix 1/5','Opens the colour matrix.',{in:1}),to('Intelligent','Intelligent','Opens the function that corrects brightness and colour by itself when the light outdoors changes.',{in:1,k:'automatic outdoor weather'})]);
const SH={a:['1/100','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],b:['1/60','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000']},shut=g=>{const f=g('Format');return /29\.97p$/.test(f)?['1/30',...SH.b]:/23\.98p$/.test(f)?['1/24',...SH.b]:/25p$/.test(f)?['1/25',...SH.b]:F50(g)?SH.b:SH.a};
const low=g=>/29\.97|23\.98|\/25/.test(g('Format')),mix=g=>['18dB','24dB'].includes(g.raw('Frame Mix'))&&!low(g);
add('Brightness 1/2','Camera',3,'*',39,[
 I('Picture Level',R(-50,50),'0','The brightness that the automatic exposure aims for. It counts when iris or gain is on Auto, or the shutter is on ELC.',{k:'exposure brighter darker'}),
 I('Iris Mode',g=>mix(g)?['Manual']:['Manual','Auto'],'Auto','Automatic iris follows Picture Level. With Manual you set the iris yourself.',{k:'aperture',opts:'Manual, Auto',warn:'Auto cannot be chosen while Frame Mix is on 18dB or 24dB.'}),
 I('Shutter Mode',['Off','Step','Synchro','ELC'],'Off','Off, fixed steps, a finely adjustable frequency for screens, or ELC, where the electronic shutter controls the exposure.',{k:'shutter speed',p:[39,40],warn:'In 29.97p, 23.98p and 25p formats, Off means a shutter of 1/50.'}),
 I('Step/Synchro',g=>g('Shutter Mode')=='Synchro'?F50(g)?['50.15Hz','535.71Hz']:['60.15Hz','642.21Hz']:shut(g),g=>g('Shutter Mode')=='Synchro'?F50(g)?'50.15Hz':'60.15Hz':F50(g)?'1/120':'1/100','The shutter speed for the chosen mode. A faster shutter freezes movement but makes the picture darker. With Synchro you match the frequency of a screen in shot.',{in:1,p:[39,40,54],k:'flicker monitor shutter speed',if:['Works only when Shutter Mode is Step or Synchro.',is('Shutter Mode','Step','Synchro')],opts:'Step: 1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/10000. The 50Hz formats have 1/60 in place of 1/100. 29.97p has 1/30 and 1/60, 23.98p 1/24 and 1/60, 25p 1/25 and 1/60. Synchro: 60.15Hz to 642.21Hz, or 50.15Hz to 535.71Hz with 50Hz, in 255 steps. The manual does not list the steps, so the practice menu has only the two ends',dt:'1/100 or 60.15Hz (59.94Hz models), 1/120 or 50.15Hz (50Hz models)'}),
 I('Gain',g=>[...(mix(g)?[]:['Auto']),...R(0,g('Super Gain')=='On'?42:36,1,'dB')],'0dB','Brightens the picture electronically. More gain also means more noise.',{k:'iso agc sensitivity',p:40,opts:'Auto, 0dB to 36dB. Up to 42dB with Super Gain on',warn:'Auto cannot be chosen while Frame Mix is on 18dB or 24dB.'}),
 I('Super Gain',OO,'Off','Extra sensitivity: Gain can then go up to 42dB instead of 36dB.',{k:'low light dark',p:40}),
 I('AGC Max Gain',['6dB','12dB','18dB'],'18dB','The most gain that Auto may add.',{p:40,if:['Works only when Gain is Auto.',is('Gain','Auto')],keep:1}),
 I('Frame Mix',g=>['Iris Mode','Gain','Focus Mode'].some(n=>g.raw(n)=='Auto')?['Off','6dB','12dB']:['Off','6dB','12dB','18dB','24dB'],'Off','Adds frames together for a brighter picture in the dark. The picture then looks as if frames are missing.',{k:'low light',p:40,opts:'Off, 6dB, 12dB, 18dB, 24dB',if:['Not available in 29.97p, 23.98p, 29.97PsF, 23.98PsF, 25p and 25PsF.',g=>!low(g)],warn:'For 18dB and 24dB, first set Iris Mode and Focus Mode to Manual and Gain to a fixed value. While the intelligent function is on, this line has no effect. Fluorescent and mercury lamps can cause changing brightness, colours and stripes. For those the manual advises a shutter of 1/100 with 50 Hz mains, and Off with 60 Hz mains.'}),
 I('ND Filter',['Through','1/8','1/64'],'Through','Puts a grey filter in the lens. Through is no filter.',{p:40,if:['Cannot be changed in night mode or while the intelligent function is on.',g=>g('Day/Night')=='Day'&&g('Intelligent|Intelligent')=='Off'],keep:1,warn:'The filter moves when you confirm the setting.'})],{scene:1});
add('Brightness 2/2','Camera',3,'*',40,[
 I('Day/Night',['Day','Night'],'Day','Night shoots with infrared light. The picture is then black and white.',{k:'infrared night vision',warn:'In night mode the iris opens fully, and white balance, the ND filter and the pedestal cannot be adjusted. The intelligent function does not work then.'})],{scene:1});
const NI=['Cannot be adjusted in night mode.',is('Day/Night','Day')],AB=['Works only when White Balance Mode is AWB A, AWB B or VAR, and not in night mode.',g=>is('White Balance Mode','AWB A','AWB B','VAR')(g)&&g('Day/Night')=='Day'];
const K='2000/2010/2020/2040/2050/2070/2080/2090/2110/2120/2140/2150/2170/2180/2200/2210/2230/2240/2260/2280/2300/2310/2330/2340/2360/2380/2400/2420/2440/2460/2480/2500/2520/2540/2560/2600/2620/2640/2680/2700/2720/2740/2780/2800/2820/2850/2870/2920/2950/2970/3000/3020/3070/3100/3120/3150/3200/3250/3270/3330/3360/3420/3450/3510/3570/3600/3660/3720/3780/3840/3870/3930/3990/4050/4110/4170/4240/4320/4360/4440/4520/4600/4680/4760/4840/4920/5000/5100/5200/5300/5400/5500/5600/5750/5850/6000/6150/6300/6450/6650/6800/7000/7150/7400/7600/7800/8100/8300/8600/8900/9200/9600/10000/10500/11000/11500/12000/12500/13000/14000/15000'.split('/').map(x=>x+'K');
add('Picture 1/4','Camera',3,'*',41,[
 I('Chroma Level',['OFF',...R(-99,40,1,'%')],'0%','How strong the colours are.',{k:'saturation colour',opts:'OFF, −99% to 40%'}),
 I('White Balance Mode',['ATW','AWB A','AWB B','3200K','5600K','VAR'],'AWB A','How the camera finds white: continuously by itself (ATW), from one of two stored measurements (AWB A and B), fixed for halogen (3200K) or daylight (5600K), or a colour temperature you choose (VAR).',{k:'awb colour temperature',if:NI,keep:1}),
 I('Color Temperature',K,'3200K','The colour temperature for VAR.',{in:1,p:[41,54],k:'kelvin',if:['Works only when White Balance Mode is VAR.',is('White Balance Mode','VAR')],keep:1,opts:'2000K to 15000K. The steps get larger as the value goes up; page 54 lists them all'}),
 I('R Gain',R(-150,150),'0','More or less red in the bright parts.',{in:1,if:AB,keep:1}),I('B Gain',R(-150,150),'0','More or less blue in the bright parts.',{in:1,if:AB,keep:1}),
 I('Pedestal',R(-150,150),'0','The black level. A lower value makes dark parts darker, a higher value makes them lighter.',{k:'black level master pedestal',if:NI,keep:1}),
 I('R Pedestal',R(-100,100),'0','The black level of red.',{in:1,if:NI,keep:1}),I('B Pedestal',R(-100,100),'0','The black level of blue.',{in:1,if:NI,keep:1})],{scene:1});
const HZ={if:['Cannot be changed while Haze Reduction is On.',g=>g('Haze Reduction')=='Off'],keep:1};
add('Picture 2/4','Camera',3,'*',41,[
 I('Detail',OO,'On','Turns the sharpening of edges on or off.',{k:'sharpness',...HZ}),
 I('Master Detail',R(0,62),'31','How strong the sharpening is.',{in:1}),I('V Detail Level',R(-7,7),'0','The sharpening in the vertical direction.',{in:1}),
 I('Detail Band',R(-7,7),'0','Which details are lifted. A higher value works on finer detail.',{in:1}),I('Noise Suppress',R(0,60),'1','Reduces the noise that sharpening brings out. A higher value reduces more.',{in:1}),
 I('FleshTone NoiseSUP.',R(0,31),'16','Makes skin look smoother. A higher value has more effect.',{in:1,k:'skin'}),
 I('Gamma Type',['HD','FILMLIKE1','FILMLIKE2','FILMLIKE3'],'HD','The brightness curve. HD is the video curve for high definition, and FILMLIKE1 to 3 keep more and more gradation in the bright parts.',{k:'gamma curve'}),
 I('Gamma',R(.3,.75,.01,'',0,2),'0.45','How the dark parts are drawn. A lower value gives more contrast, a higher value lifts the dark parts.',{...HZ}),
 I('DRS',['Off','Low','Mid','High'],'Off','Evens out pictures with very bright and very dark parts.',{k:'dynamic range',...HZ,warn:'While DRS is on, the knee settings do nothing.'})],{scene:1});
add('Picture 3/4','Camera',3,'*',42,[
 I('Knee Mode',['Off','Auto','Manual'],'Auto','Compresses the highlights so they keep detail. The camera does it by itself with Auto, or you set it with Manual.',{k:'highlights',if:['Does nothing while DRS is on, and cannot be changed while Haze Reduction is On.',g=>g('DRS')=='Off'&&g('Haze Reduction')=='Off'],keep:1}),
 I('Knee Point',R(70,107,.5,'%',0,1),'93.0%','The level where the compression starts.',{in:1,if:['Works only when Knee Mode is Manual and DRS is Off.',g=>g('Knee Mode')=='Manual'&&g('DRS')=='Off'],keep:1}),
 I('Knee Slope',R(0,99),'85','How steep the compression is.',{in:1,p:[42,55],if:['Works only when Knee Mode is Manual and DRS is Off.',g=>g('Knee Mode')=='Manual'&&g('DRS')=='Off'],keep:1}),
 I('White Clip',OO,'On','Cuts off everything above a level that you set.'),
 I('White Clip Level',R(90,109,1,'%'),'109%','The level of the cut.',{in:1,if:['Works only when White Clip is On.',is('White Clip','On')],keep:1,warn:'With Knee Mode on Auto, the knee changes along with it.'}),
 I('DNR',['Off','Low','High'],'Off','Reduces noise in dark pictures. Moving things can leave a trail.',{k:'digital noise reduction',...HZ})],{scene:1});
add('Picture 4/4','Camera',3,'*',42,[
 I('ATW Speed',['Normal','Slow','Fast'],'Normal','How quickly the automatic white balance ATW follows the light.',{k:'auto tracking white'}),
 I('ATW Width',R(1,5),'5','The range of colour temperatures that ATW follows. A higher value is a wider range.',{k:'auto tracking white'}),
 I('Haze Reduction',OO,'Off','Makes a picture that is dull from haze clearer.',{k:'fog mist smoke haze contrast',warn:'While it is On, Detail, Gamma, DRS, Knee Mode and DNR cannot be changed.'}),
 I('Haze Reduction Level',R(1,3),'1','How strong the haze reduction is.',{k:'fog mist'})],{scene:1});
const sg=v=>m((v>0?'+':'')+v),TY=['Normal','EBU','NTSC'],mx=(n,a,what,o)=>I(n,R(-63,63,1,'',1),sg(a[3]),what,{...o,fix:g=>{const i=TY.indexOf(g('Matrix Type'));return i<0?null:sg(a[i])},fixNote:'This value belongs to the chosen matrix. Set Matrix Type to User to change it.',warn:'Can be changed only when Matrix Type is User.',dt:`Normal ${sg(a[0])}, EBU ${sg(a[1])}, NTSC ${sg(a[2])}, User ${sg(a[3])}`,k:'colour correction'});
add('Matrix 1/5','Camera',3,'*',43,[I('Matrix Type',['Normal','EBU','NTSC','User'],'Normal','Loads a ready-made colour matrix, or opens your own with User.',{k:'colour match cameras'})],{scene:1});
add('Matrix 2/5','Camera',3,'*',43,[['R-G',[2,-4,-39,-6]],['R-B',[0,-6,-12,3]],['G-R',[0,-4,-4,-6]],['G-B',[8,-2,-6,5]],['B-R',[-6,-4,-6,-12]],['B-G',[0,-6,-8,-6]]].map(([n,a])=>mx(n,a,`Moves the colours along the ${n} axis.`)),{head:'[Linear Matrix]',scene:1});
const CC=(id,p,h,l)=>add(id,'Camera',3,'*',p,l.flatMap(([n,c,a,b])=>[mx(n+' Saturation',a,`How strong ${c} is.`,{row:n,col:0,p:[p,55]}),mx(n+' Phase',b,`The hue of ${c}.`,{row:n,col:1,p:[p,55]})]),{head:h,scene:1});
CC('Matrix 3/5',44,'[Color Correction 1/3]',[['B_Mg','the colour between blue and magenta',[-27,-21,-7,-14],[19,4,-38,-5]],['Mg','magenta',[-19,0,0,-9],[10,0,0,-9]],['Mg_R','the colour between magenta and red',[-63,-63,-8,-29],[-4,13,13,0]],['Mg_R_R','the colour of one part magenta and three parts red',[-48,-13,-62,-34],[-27,63,0,0]],['R','red',[-9,-63,-37,-18],[-4,0,4,-4]],['R_R_Yl','the colour of three parts red and one part yellow',[62,-32,12,24],[23,38,63,-16]]]);
CC('Matrix 4/5',44,'[Color Correction 2/3]',[['R_Yl','the colour between red and yellow',[63,18,-63,17],[44,35,9,-13]],['R_Yl_Yl','the colour of one part red and three parts yellow',[44,0,0,9],[0,0,17,-8]],['Yl','yellow',[63,63,14,19],[29,4,-7,-2]],['Yl_G','the colour between yellow and green',[17,9,0,16],[20,22,16,-2]],['G','green',[4,12,56,-2],[26,4,13,-4]],['G_Cy','the colour between green and cyan',[0,0,0,0],[0,0,0,-9]]]);
CC('Matrix 5/5',45,'[Color Correction 3/3]',[['Cy','cyan',[-21,18,-28,-9],[8,24,33,5]],['Cy_B','the colour between cyan and blue',[-15,-17,-63,-12],[49,61,63,5]],['B','blue',[-12,-8,-17,-19],[3,7,-8,0]]]);

add('Intelligent','Camera',3,'*',45,[
 I('Intelligent',['Off','On','Lock'],'Off','Corrects brightness and colour by itself when the light outdoors changes. On sets exposure and white balance all the time. Lock holds them as they are at that moment.',{k:'automatic exposure weather outdoor',if:['Does not work in night mode.',is('Day/Night','Day')],keep:1,warn:'While it is on, Shutter Mode, Gain, Frame Mix, ND Filter and, with AE+ATW, White Balance Mode have no effect. With Lock, Picture Level cannot be adjusted. Night mode cannot be chosen while it works.'}),
 I('Intelligent Mode',['AE','AE+ATW'],'AE+ATW','AE controls the exposure: gain with Frame Mix, shutter and ND filter when the iris alone is not enough. AE+ATW also controls the white balance.'),
 I('ND Filter Select',['Through','1/8','1/64','Auto'],'Auto','The ND filter during automatic exposure: none, one of the two filters, or changed by the camera itself.',{warn:'A camera controller cannot operate the filter while automatic exposure works.'}),
 I('AGC Mode',['Normal','Sports','SN'],'Normal','The most gain that the function may add: Normal up to 18 dB, Sports up to 30 dB without Frame Mix, SN up to 42 dB with Frame Mix.',{k:'snow night sports',warn:'In 29.97p, 23.98p, 25p and the PsF formats, SN works like Sports.'})],{scene:1});

/* ---------------- System ---------------- */
add('System','Top Menu',2,'#',46,[to('Genlock','Genlock','Lines the picture up with an external sync signal.',{k:'sync'}),to('Output','Output','The video format and frequency.'),to('Others','Others 1/5','Mounting, movement, presets, focus, zoom, audio, and the housing with fan, heater, wiper and washer.')]);
add('Genlock','System',3,'#',46,[
 I('Horizontal Phase',g=>R(-206,49),'0','Shifts the picture in time until it lines up with the other cameras.',{k:'genlock phase',opts:'−206 to +49'}),
 I('Horizontal Phase Step',R(1,10),'1','How far one press moves Horizontal Phase.')]);
const FM={'59.94Hz':['1080/59.94p','1080/29.97p','1080/23.98p','1080/59.94i','1080/29.97PsF','1080/23.98PsF','720/59.94p'],'50Hz':['1080/50p','1080/25p','1080/50i','1080/25PsF','720/50p']},
 AB5={'1080/59.94p':'1080/50p','1080/29.97p':'1080/25p','1080/23.98p':'1080/25p','1080/59.94i':'1080/50i','1080/29.97PsF':'1080/25PsF','1080/23.98PsF':'1080/25PsF','720/59.94p':'720/50p'},BA={'1080/50p':'1080/59.94p','1080/25p':'1080/29.97p','1080/50i':'1080/59.94i','1080/25PsF':'1080/29.97PsF','720/50p':'720/59.94p'};
add('Output','System',3,'#',47,[
 I('Format',g=>FM[g('Frequency')],g=>F50(g)?'1080/50i':'1080/59.94i','The video format on both SDI outputs.',{p:47,k:'resolution hd interlaced progressive',opts:Object.entries(FM).map(([a,b])=>a+': '+b.join(', ')).join('. '),dt:'1080/59.94i or 1080/50i, depending on the model',warn:'Without a Yes within 10 seconds, the old format comes back. A sync signal must fit the new format.',ask:v=>({t:'Format',x:['Do you want to set','Format('+v+')?'],o:['CANCEL','O.K.'],then:{t:'Format',x:['Are you O.K.?'],o:['No','Yes']}})}),
 I('Frequency',['59.94Hz','50Hz'],'59.94Hz','The frame frequency. The format changes along with it to the matching one.',{p:[47,48],k:'50hz 60hz pal ntsc',dt:'59.94Hz, or 50Hz on the AW-HR140EJ',warn:'Check first that your monitor can show the new frequency.',ask:v=>({t:'Frequency',x:['Do you want to set','Frequency('+v+')?'],o:['CANCEL','O.K.']}),after:(V,g)=>{const f=V.get('Output|Format')||(F50(g)?'1080/59.94i':'1080/50i');V.set('Output|Format',(F50(g)?AB5:BA)[f]||f)}}),
 I('3G SDI Out',['Level A','Level B'],'Level A','How the 3G signal is put on SDI. Choose the one that the receiving device can read.',{k:'3g level a level b mapping',if:['Can be changed only when Format is 1080/59.94p or 1080/50p.',is('Format','1080/59.94p','1080/50p')],keep:1,ask:v=>({t:'3G SDI Out',x:['Do you want to set','3G SDI Out('+v+')?'],o:['CANCEL','O.K.'],then:{t:'3G SDI Out',x:['Are you O.K.?'],o:['No','Yes']}})})]);
add('Others 1/5','System',3,'#',48,[
 I('Install Position',['Desktop','Hanging'],'Desktop','Hanging turns the picture and the directions of the controls around for a camera that hangs upside down.',{k:'ceiling upside down flip suspended',warn:'Choose Hanging for a hanging camera. With the wrong setting the camera can hit the end of its range and fail. Changing the range also means moving two pins inside, which the installation instructions explain.'}),
 I('Smart Picture Flip',['Off','Auto'],'Off','Auto turns the picture upright when the camera tilts past the angle on the next line.',{k:'flip'}),
 I('Flip Detect Angle',R(60,120,1,'deg'),'90deg','The tilt angle at which the picture turns around.',{p:48,if:['Works only when Smart Picture Flip is Auto.',is('Smart Picture Flip','Auto')]}),
 I('Preset Speed Table',['Slow','Fast'],'Fast','The range of speeds that the values of Preset Speed use.'),
 I('Preset Speed',R(1,30),'20','How fast the camera moves to a preset.',{warn:'With a high value the picture may sway when the movement stops.'}),
 I('Preset Scope',['Mode A','Mode B','Mode C'],'Mode A','What a preset brings back. All modes recall pan, tilt, zoom and focus. Mode B adds iris. Mode A adds iris, gain and white balance.'),
 I('Preset D-Extender',OO,'Off','On also recalls the digital extender setting.'),
 I('Preset Zoom Mode',['Mode A','Mode B'],'Mode A','Mode A zooms along with the pan and tilt movement. Mode B zooms faster than the camera pans and tilts.')]);
add('Others 2/5','System',3,'#',49,[
 I('Freeze During Preset',OO,'Off','On holds a still picture while the camera moves to a preset.',{k:'still hide move'}),
 I('Speed With Zoom POS.',OO,'On','Makes pan and tilt slower when you are zoomed in. It has no effect on presets.'),
 I('Focus Mode',g=>mix(g)?['Manual']:['Auto','Manual'],'Auto','Automatic focus or focus by hand.',{k:'autofocus',opts:'Auto, Manual',warn:'Auto cannot be chosen while Frame Mix is on 18dB or 24dB.'}),
 I('Focus ADJ With PTZ.',OO,'Off','Corrects the focus when it drifts while you pan, tilt or zoom.',{in:1,if:['Works only when Focus Mode is Manual.',is('Focus Mode','Manual')]}),
 I('Digital Zoom',ED,'Disable','Lets the zoom go on digitally past the end of the optical zoom. The zoom stops for a moment at the change; zoom again to go on.',{warn:'Digital zoom is off while colour bars are shown.'}),
 I('Max Digital Zoom',[2,3,4,5,6,7,8,9,10].map(x=>'x'+x),'x10','The largest digital zoom.',{in:1,if:['Works only when Digital Zoom is Enable.',is('Digital Zoom','Enable')]}),
 I('Digital Extender',OO,'Off','On enlarges the picture digitally by 1.4 times.',{in:1}),
 I('IS',['Off','OIS','Dynamic I.S. System'],'Off','Image stabiliser. OIS works in the lens. Dynamic I.S. System also uses the pan and tilt motors.',{k:'stabiliser shake wind d.i.s.s. ois',warn:'The optical stabiliser corrects less while the camera pans or tilts.'})]);
add('Others 3/5','System',3,'#',49,[
 ...['SDI Out','IP'].map(n=>I(n,OO,'On',`Whether the camera menu and status messages show on ${{'SDI Out':'SDI OUT 1/PM',IP:'the network picture'}[n]}.`,{g:'OSD Mix',in:1,k:'menu not visible osd',warn:'With Off, the menu can still be shown for about 2 minutes after power on.'})),
 I('OSD Off With Tally',OO,'Off','On hides the menu and other messages while the camera gets tally by command or contact.'),
 I('OSD Status',OO,'Off','Shows messages while white or black balance is measured.'),
 I('DC Out',OO,'On','Turns the power output of the camera on the EXT connector on or off.',{k:'12v washer power',p:[49,15]})]);
const LL=['+4dB','0dB','−20dB'],VOL=R(-40,12,1,'dB',1);
add('Others 4/5','System',3,'#',50,[
 I('Audio',OO,'Off','Turns the sound input on.',{k:'sound microphone'}),
 I('Line Level CH1/CH3',LL,'0dB','The input level for channels 1 and 3.'),I('Line Level CH2/CH4',LL,'0dB','The input level for channels 2 and 4.'),
 ...[1,2,3,4].map(i=>I('Output VOL. CH'+i,VOL,'0dB',`The volume of channel ${i} on the output.`,{k:'audio volume',opts:'−40dB to +12dB. The manual does not give the size of a step, the practice menu uses 1 dB'})),
 I('Head Room',['FS-12dB','FS-18dB','FS-20dB'],'FS-20dB','How far the normal level stays below full scale.'),
 I('Line CH Select',['All','CH1/CH2','CH3/CH4','None'],'All','The channels that carry the line inputs.',{warn:'Sound in the network stream does not follow this line: there, CH1 and CH2 are always on.'})]);
add('Others 5/5','System',3,'#',50,[
 I('Fan',['Auto','On'],'Auto','The cooling fan: automatic or always on.',{g:'Housing',in:1,dt:'Auto on the menu picture on page 50. The table on page 56 says On',p:[50,56],warn:'When it is very cold, the camera can still stop the fan.'}),
 I('Heater',['Auto','On'],'Auto','The heater: automatic or always on.',{g:'Housing',in:1,k:'cold winter frost',warn:'When it is hot, the camera can still stop the heater.'}),
 I('Defroster',['Auto','On'],'Auto','Keeps the front glass clear: automatic or always on.',{g:'Housing',in:1,k:'fog condensation ice glass window',warn:'When it is hot, the camera can still stop the defroster.'}),
 I('Wiper',['Off','Fast','Slow'],'Off','Moves the wiper over the front glass.',{g:'Housing',in:1,k:'rain drops clean lens'}),
 I('Washer',['No','Yes'],'No','Yes turns the head to the washer nozzle, sprays for a fixed time, wipes, and turns back. The washer unit is not part of the camera.',{g:'Housing',in:1,k:'clean dirt spray rain',warn:'If a movement limit is set in front of the washer position, the washer does not work.'}),
 I('Model Select',['SEVIHD1','SBRC300','SBRCZ330',...R(1,7).map(x=>'Reserved'+x)],'SEVIHD1','The protocol model for standard serial control.',{g:'Protocol',in:1,p:51,k:'visca serial',warn:'The camera shows this line only when the MODE switch at the rear is in position 2 or 3. Do not choose Reserved1 to Reserved7.'})]);

/* ---------------- Maintenance ---------------- */
const nfo=(n,info,what,o={})=>({n,info,what,...o}),vs=(n,w,g)=>nfo(n,'V01.00',w,{g,in:1,opts:'Shows a version number. V01.00 is the example in the manual'});
add('Maintenance','Top Menu',2,'#',51,[to('Firmware Version','Firmware VER 1/2','Shows the software versions.',{k:'update'}),to('IP Network','IP Network','Shows the IP address.',{k:'network address'}),to('Initialize','Initialize','Puts settings back to the factory values.',{k:'reset factory'}),to('Hour Meter','Hour Meter','Shows how long the camera, fans and wiper have worked.',{k:'operating time hours wiper rubber'})]);
add('Firmware VER 1/2','Maintenance',3,'#',51,[vs('Interface','Software of the connections.','CPU Software'),vs('Camera Main','Camera software.','CPU Software'),vs('Servo','Software of the motors.','CPU Software'),vs('Network','Network software.','CPU Software'),vs('Interface ','Data memory of the connections.','EEPROM')]);
add('Firmware VER 2/2','Maintenance',3,'#',51,[vs('Lens','Logic chip for the lens.','FPGA'),vs('AVIO','Logic chip for AVIO.','FPGA'),vs('Com','Logic chip for communication.','FPGA')]);
const ro='You can only read this here. Change it on the web page (page 86) or with the Easy IP Setup Software (page 21).';
add('IP Network','Maintenance',3,'#',52,[nfo('IP Address','192.168.0.10','The network address of the camera.',{below:1,warn:ro,opts:'Factory setting: 192.168.0.10'}),nfo('Subnet Mask','255.255.255.0','The subnet mask of the camera.',{below:1,warn:ro,opts:'Factory setting: 255.255.255.0'}),nfo('Default Gateway','192.168.0.1','The gateway of the camera.',{below:1,warn:ro,opts:'Factory setting: 192.168.0.1'})]);
const keepF=['Output|Frequency','Output|Format','Others 1/5|Install Position'];
const hm=(n,w)=>nfo(n,'xxxxxxxx',w,{opts:'An 8-digit number'});
add('Hour Meter','Maintenance',3,'#',53,[hm('Operation','The total time that the camera has had power.'),hm('Fan1','The total time that the fan in the head has run.'),hm('Fan2','The total time that the fan in the pan and tilt part has run.'),hm('Wiper1','How often the wiper has moved since the camera left the factory.'),hm('Wiper2','How often the wiper has moved since its rubber was replaced.')],{warn:''});
add('Initialize','Maintenance',3,'#',52,[{n:'Menu settings',p:52,opts:'CANCEL, O.K.',k:'reset factory default',what:'Puts the camera menu back to the factory settings. Frequency, Format, Install Position, the network settings and the white and black balance results stay as they are. Switch the camera to standby and on again afterwards.',do:x=>x.ask({t:'Initialize',m:'###',x:['Do you want to initialize','Menu settings?'],o:['CANCEL','O.K.'],f:i=>{if(i){for(const k of [...x.V.keys()])if(!keepF.includes(k))x.V.delete(k);x.say('Menu settings initialized')}else x.say('Menu settings unchanged')}})}]);
for(const id of ['Firmware VER 1/2','Firmware VER 2/2','IP Network','Initialize','Hour Meter'])S[id].ret=1;/* the cursor starts on Return */
return {key:'M',noRemote:1,ct:'Picture 1/4|Color Temperature',note:'The screens follow the pictures on pages 38 to 53 of the manual. The room behind the menu is our own illustration, not a camera image. The camera has no wireless remote: a controller such as the AW-RP50 or AW-RP120 works the menu, and its keys look different.',screens:S,series:[['Brightness 1/2','Brightness 2/2'],[1,2,3,4].map(i=>`Picture ${i}/4`),[1,2,3,4,5].map(i=>`Matrix ${i}/5`),[1,2,3,4,5].map(i=>`Others ${i}/5`),['Firmware VER 1/2','Firmware VER 2/2']]}
})();
