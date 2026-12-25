/* Panasonic AW-HE120 camera menu: screens, options and factory settings from the operating instructions (Operations and Settings, pages 37 to 54), in our own words.
   Start values are those of the 59.94 Hz models (AW-HE120WP, KP). */
window.PTZ_MENU=(()=>{
const m=x=>String(x).replace('-','−'),R=(a,b,s=1,u='',plus=0)=>Array.from({length:Math.max(0,Math.round((b-a)/s)+1)},(_,i)=>{const v=a+i*s;return m((plus&&v>0?'+':'')+v)+u});
const I=(n,v,d,what,o={})=>({n,v,d,what,...o}),OO=['Off','On'],ED=['Disable','Enable'],to=(n,t,what,o={})=>({n,to:t,what,...o}),S={},add=(id,up,lv,mark,p,items,o={})=>{let g='';/* group headings are lines of their own, as on the camera */
 S[id]={up,lv,mark,p,...o,items:items.flatMap(x=>{const h=x.g&&x.g!=g?[{n:x.g,head:1,what:'A heading. The settings are on the lines below it.'}]:[];g=x.g||'';return [...h,x]})}};
const is=(n,...v)=>g=>v.includes(g(n)),F50=g=>g('Frequency')=='50Hz',num=s=>+String(s).replace('−','-');

add('Top Menu',null,1,'*',37,[
 to('Camera','Camera','Everything about the picture: scene files, exposure, colour, detail and matrix.',{val:g=>'Scene: '+g('Scene')}),
 to('System','System','Genlock phase, output format, and how the camera is mounted, moves and responds.'),
 to('Maintenance','Maintenance','Versions, IP address and reset.')]);

/* ---------------- Camera ---------------- */
add('Camera','Top Menu',2,'*',38,[
 I('Scene',['Scene1','Scene2','Scene3','Scene4'],'Scene1','Chooses one of four sets of picture settings. Screens marked with * are kept for each scene, screens marked with # once for the whole camera.',{k:'scene file shooting mode'}),
 to('Brightness','Brightness','Opens the exposure settings: iris, shutter, gain, ND.',{in:1}),to('Picture','Picture 1/3','Opens the picture settings: white balance, black level, detail, gamma, noise reduction.',{in:1}),to('Matrix','Matrix 1/4','Opens the colour matrix.',{in:1})]);
const ST=['1/250','1/500','1/1000','1/2000','1/4000','1/10000'],shut=g=>[F50(g)?'1/120':'1/100',...ST];
add('Brightness','Camera',3,'*',38,[
 I('Picture Level',R(-10,10),'0','The brightness that the automatic exposure aims for. It counts when iris or gain is on Auto, or the shutter is on ELC.',{k:'exposure brighter darker'}),
 I('Iris Mode',['Manual','Auto'],'Auto','Automatic iris follows Picture Level. With Manual you set the iris yourself.',{k:'aperture'}),
 I('Shutter Mode',['Off','Step','Synchro','ELC'],'Off','Off, fixed steps, a finely adjustable frequency for screens, or ELC, where the electronic shutter controls the exposure.',{k:'shutter speed'}),
 I('Step/Synchro',g=>g('Shutter Mode')=='Synchro'?F50(g)?['50.19Hz','537.13Hz']:['60.17Hz','644.26Hz']:shut(g),g=>null,'The shutter speed for the chosen mode. A faster shutter freezes movement but makes the picture darker. With Synchro you match the frequency of a screen in shot.',{in:1,p:[39,17,53],k:'flicker monitor shutter speed',if:['Works only when Shutter Mode is Step or Synchro.',is('Shutter Mode','Step','Synchro')],opts:'Step: 1/100, 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/10000; with 50Hz 1/120 in place of 1/100. Synchro: 60.17Hz to 644.26Hz, or 50.19Hz to 537.13Hz with 50Hz, in 255 steps. The manual does not list the steps, so the practice menu has only the two ends',dt:'---- (the menu shows no value while Shutter Mode is Off)'}),
 I('Gain',['Auto',...R(0,18,1,'dB')],'0dB','Brightens the picture electronically. More gain also means more noise.',{k:'iso agc sensitivity',p:39,opts:'Auto, 0dB to 18dB'}),
 I('AGC Max Gain',['6dB','12dB','18dB'],'18dB','The most gain that Auto may add.',{in:1,p:39,if:['Has an effect only when Gain is Auto.',is('Gain','Auto')],keep:1}),
 I('Frame Mix',['Off','6dB','12dB','18dB','24dB'],'Off','Adds frames together for a brighter picture in the dark. The picture then looks as if frames are missing.',{k:'low light',p:39,if:['Not available in 1080/59.94i and 1080/50i, and not while Digital Zoom is Enable.',g=>!/^1080\/(59\.94|50)i$/.test(g('Format'))&&g('Digital Zoom')!='Enable'],dt:'---- in the factory format 1080/59.94i or 1080/50i',warn:'With any value but Off, DRS does not work. Fluorescent and mercury lamps can cause changing brightness, colours and stripes. For those the manual advises a shutter of 1/100 with 50 Hz mains, and Off with 60 Hz mains.'}),
 I('ND Filter',['Through','1/4','1/16','1/64'],'Through','Puts a grey filter in the lens. Through is no filter.',{p:39,warn:'The filter moves when you confirm the setting.'})],{scene:1});
const AB=['Has an effect only when White Balance Mode is AWB A or AWB B.',is('White Balance Mode','AWB A','AWB B')];
add('Picture 1/3','Camera',3,'*',40,[
 I('Chroma Level',R(-3,3,1,'',1),'+2','How strong the colours are.',{k:'saturation colour'}),
 I('White Balance Mode',['ATW','AWB A','AWB B','3200K','5600K'],'AWB A','How the camera finds white: continuously by itself (ATW), from one of two stored measurements (AWB A and B), or fixed for halogen light (3200K) or daylight (5600K).',{k:'awb colour temperature'}),
 I('R Gain',R(-150,150),'0','More or less red in the bright parts.',{in:1,if:AB,keep:1}),I('B Gain',R(-150,150),'0','More or less blue in the bright parts.',{in:1,if:AB,keep:1}),
 I('Pedestal',R(-150,150),'0','The black level. A lower value makes dark parts darker, a higher value makes them lighter.',{k:'black level master pedestal',p:[40,26]}),
 I('R Pedestal[#]',R(-150,150),'0','The black level of red. One value for all scenes.',{in:1,per:'Subnet Mask'}),I('B Pedestal[#]',R(-150,150),'0','The black level of blue. One value for all scenes.',{in:1,per:'Subnet Mask'})],{scene:1});/* per a value that never changes = kept once for all scenes */
const det=(n,o,mx,d,lvl,what)=>I(n,g=>lvl=='High'?R(num(g.raw(o))+1,mx):R(1,num(g.raw(o))-1),d,what,{in:1,if:[`Has an effect only when Detail is ${lvl}.`,is('Detail',lvl)],keep:1,opts:lvl=='High'?`One above ${o}, up to ${mx}`:`1, up to one below ${o}`,k:'sharpness'});
add('Picture 2/3','Camera',3,'*',41,[
 I('Detail',['Off','Low','High'],'Low','Sharpens the edges in the picture. High sharpens more.',{k:'sharpness'}),
 det('H Detail Level H','H Detail Level L',63,'20','High','Horizontal sharpening for Detail on High.'),det('V Detail Level H','V Detail Level L',31,'15','High','Vertical sharpening for Detail on High.'),
 det('H Detail Level L','H Detail Level H',0,'8','Low','Horizontal sharpening for Detail on Low.'),det('V Detail Level L','V Detail Level H',0,'10','Low','Vertical sharpening for Detail on Low.'),
 I('Detail Band',R(1,5),'3','Which details are lifted. A higher value works on finer detail.',{in:1}),I('Noise Suppress',R(0,7),'3','Reduces the noise that sharpening brings out. A higher value reduces more.',{in:1}),
 I('FleshTone NoiseSUP.',['Off','Low','High'],'Off','Makes skin look smoother. High has more effect.',{in:1,k:'skin'})],{scene:1});
add('Picture 3/3','Camera',3,'*',42,[
 I('Gamma Type',['Off','Normal','Cinema'],'Normal','The brightness curve. Normal is for daily use, Cinema gives a film-like picture.',{k:'gamma curve'}),
 I('Gamma Level',['Low','Mid','High'],'Mid','How the dark parts are drawn. Low is calmer with more contrast, High opens up the dark parts with less contrast.',{in:1,if:['Has an effect only when Gamma Type is Normal.',is('Gamma Type','Normal')],keep:1}),
 I('DRS',['Off','Low','Mid','High'],'Off','Evens out pictures with very bright and very dark parts.',{in:1,k:'dynamic range',if:['Works only when Gamma Type is Normal and Frame Mix is Off.',g=>g('Gamma Type')=='Normal'&&(g('Frame Mix')=='Off'||/^1080\/(59\.94|50)i$/.test(g('Format')))],keep:1,warn:'While DRS is on, digital zoom does not work. Some pictures show more noise.'}),
 I('DNR',['Off','Low','High'],'Off','Reduces noise in dark pictures. Moving things can leave a trail.',{k:'digital noise reduction'})],{scene:1});
const sg=v=>m((v>0?'+':'')+v),TY=['Normal','EBU','NTSC'],mx=(n,a,r,what,o)=>I(n,R(-r,r,1,'',1),sg(a[3]),what,{...o,fix:g=>{const i=TY.indexOf(g('Matrix Type'));return i<0?null:sg(a[i])},fixNote:'This value belongs to the chosen matrix. Set Matrix Type to User to change it.',warn:'Can be changed only when Matrix Type is User.',dt:`Normal ${sg(a[0])}, EBU ${sg(a[1])}, NTSC ${sg(a[2])}, User ${sg(a[3])}`,k:'colour correction'});
add('Matrix 1/4','Camera',3,'*',42,[I('Matrix Type',['Normal','EBU','NTSC','User'],'Normal','Loads a ready-made colour matrix, or opens your own with User.',{k:'colour match cameras'})],{scene:1});
add('Matrix 2/4','Camera',3,'*',43,[['R-G',[1,-2,-7,0]],['R-B',[0,-3,-5,0]],['G-R',[0,-2,-1,0]],['G-B',[4,-1,-2,0]],['B-R',[-3,-2,-2,0]],['B-G',[0,-3,-3,0]]].map(([n,a])=>mx(n,a,31,`Moves the colours along the ${n} axis.`,{p:[43,53]})),{head:'[Linear Matrix]',scene:1});
const CC=(id,p,q,h,l)=>add(id,'Camera',3,'*',p,l.flatMap(([n,c,a,b])=>[mx(n+' Saturation',a,127,`How strong ${c} is.`,{row:n,col:0,p:[p,q]}),mx(n+' Phase',b,127,`The hue of ${c}.`,{row:n,col:1,p:[p,q]})]),{head:h,scene:1});
CC('Matrix 3/4',43,53,'[Color Correction 1/2]',[['B_Mg','the colour between blue and magenta',[-55,-43,23,0],[39,8,0,0]],['Mg','magenta',[-38,0,0,0],[20,0,0,0]],['Mg_R','the colour between magenta and red',[-64,-8,-16,0],[-8,25,26,0]],['R','red',[-2,-6,-32,0],[-8,3,-3,0]],['R_Yl','the colour between red and yellow',[80,37,-18,0],[42,49,24,0]],['Yl','yellow',[52,127,74,0],[7,8,6,0]]]);
CC('Matrix 4/4',44,54,'[Color Correction 2/2]',[['Yl_G','the colour between yellow and green',[-5,19,0,0],[40,43,32,0]],['G','green',[-31,24,45,0],[19,7,27,0]],['G_Cy','the colour between green and cyan',[0,0,0,0],[0,0,0,0]],['Cy','cyan',[-42,36,-56,0],[17,48,66,0]],['Cy_B','the colour between cyan and blue',[-32,40,-63,0],[38,61,55,0]],['B','blue',[-32,32,-6,0],[8,14,-4,0]]]);

/* ---------------- System ---------------- */
add('System','Top Menu',2,'#',45,[to('Genlock','Genlock','Lines the picture up with an external sync signal.',{k:'sync'}),to('Output','Output','The video format, colour signal and frequency.'),to('Other','Other 1/3','Mounting, movement, presets, focus, zoom, tally, remote and menu display.')]);
add('Genlock','System',3,'#',45,[
 I('Horizontal Phase',g=>R(-206,49),'0','Shifts the picture in time until it lines up with the other cameras.',{k:'genlock phase',p:[45,28],warn:'HD and SD cannot be shifted separately, and the chroma phase of VIDEO OUT cannot be adjusted.',opts:'−206 to +49'}),
 I('Horizontal Phase Step',R(1,10),'1','How far one press moves Horizontal Phase.')]);
const FM={'59.94Hz':['1080/59.94p(i)','1080/59.94i','720/59.94p','480/59.94p(i)','480/59.94i'],'50Hz':['1080/50p(i)','1080/50i','720/50p','576/50p(i)','576/50i']},set2=(t,x)=>({t,x,o:['CANCEL','O.K.'],then:{t,x:['Are you O.K.?'],o:['No','Yes']}});
add('Output','System',3,'#',46,[
 I('Format',g=>FM[g('Frequency')],g=>F50(g)?'1080/50i':'1080/59.94i','The video format on the outputs. In a format with p(i), HDMI is progressive while SDI and the analogue component output are interlaced.',{p:[46,47],k:'resolution hd interlaced progressive',opts:Object.entries(FM).map(([a,b])=>a+': '+b.join(', ')).join('. '),dt:'1080/59.94i or 1080/50i, depending on the model',warn:'Without a Yes within 10 seconds, the old format comes back. A sync signal must fit the new format. In 1080 with p(i), the interlaced signal is less sharp than in 1080 with i (Basics, page 49).',ask:v=>set2('Format',['Do you want to set','Format('+v+')?'])}),
 I('Down CONV. Mode',['Squeeze','SideCut','LetterBox'],'Squeeze','How a wide picture becomes a standard definition one: squeezed for a 16:9 monitor, or for a 4:3 monitor with the sides cut off (SideCut) or black bars above and below (LetterBox).',{k:'4:3 16:9 aspect',warn:'The mode changes when you confirm it. While colour bars are shown it is always Squeeze.'}),
 I('HDMI Color',['RGB-NOR','RGB-ENH','YCbCr422','YCbCr444'],'YCbCr422','The colour signal on HDMI. For an HDMI monitor, use YCbCr422. RGB-NOR uses levels 16 to 235, RGB-ENH 0 to 255.',{k:'rgb dvi black levels',warn:'If blacks look too light with RGB-NOR, use RGB-ENH. If dark detail is lost with RGB-ENH, use RGB-NOR. If the monitor does not support the setting, the camera can change it by itself; the menu does not show that.'}),
 I('Component',['YPbPr','RGB'],'YPbPr','The kind of signal on the analogue output, HD/SD ANALOG OUT.',{k:'analog vga rgb'}),
 I('Frequency',['59.94Hz','50Hz'],'59.94Hz','The frame frequency. The format changes along with it to the matching one.',{p:[46,48],k:'50hz 60hz pal ntsc',dt:'59.94Hz (AW-HE120WP, KP), 50Hz (AW-HE120WE, KE)',warn:'Without a Yes within 10 seconds, the old frequency comes back.',ask:v=>set2('Frequency',['Do you want to set','Frequency('+v+')?']),after:(V,g)=>{const nw=g('Frequency'),old=nw=='50Hz'?'59.94Hz':'50Hz',i=FM[old].indexOf(V.get('Output|Format')??(old=='50Hz'?'1080/50i':'1080/59.94i'));V.set('Output|Format',FM[nw][Math.max(0,i)])}}),
 I('Color Bars Setup',OO,'Off','The setup level of the colour bars on VIDEO OUT. Off is 0.0 IRE, On is 7.5 IRE.',{p:47,if:['Works only when Frequency is 59.94Hz.',is('Frequency','59.94Hz')],keep:1})]);
add('Other 1/3','System',3,'#',48,[
 I('Install Position',['Desktop','Hanging'],'Desktop','Hanging turns the picture and the directions of the controls around for a camera on a ceiling.',{k:'ceiling upside down flip'}),
 I('Smart Picture Flip',['Off','Auto'],'Off','Auto turns the picture upright when the camera tilts past the angle on the next line.',{k:'flip'}),
 I('Flip Detect Angle',R(60,120,1,'deg'),'90deg','The tilt angle at which the picture turns around.',{in:1,p:[48,71],if:['Works only when Smart Picture Flip is Auto.',is('Smart Picture Flip','Auto')],opts:'60° to 120°',dt:'---- (the web page on page 71 shows 90deg)'}),
 I('Preset Speed',R(1,30),'20','How fast the camera moves to a preset.',{warn:'With a high value the picture may shake when the movement stops. With an AW-RP655 controller, its own DIAGONAL SPEED setting is used.'}),
 I('Preset Scope',['Mode A','Mode B','Mode C'],'Mode A','What a preset brings back. All modes recall pan, tilt, zoom and focus. Mode B adds iris. Mode A adds iris, gain and white balance.',{p:49}),
 I('Speed With Zoom POS.',OO,'On','Makes pan and tilt slower when you are zoomed in. It has no effect on presets.',{p:49})]);
add('Other 2/3','System',3,'#',49,[
 I('Focus Mode',['Auto','Manual'],'Auto','Automatic focus or focus by hand.',{k:'autofocus'}),
 I('Focus ADJ With PTZ.',OO,'On','Corrects the focus when it drifts while you pan, tilt or zoom.',{in:1,p:[49,15],if:['Works only when Focus Mode is Manual.',is('Focus Mode','Manual')],dt:'On (page 15)'}),
 I('Digital Zoom',ED,'Disable','Lets the zoom go on digitally past the end of the optical zoom. The zoom stops for a moment at the change; zoom again to go on.',{if:['Does not work while DRS is on.',is('DRS','Off')],keep:1,warn:'With Enable, Frame Mix does not work. Digital zoom is off while colour bars are shown.'}),
 I('Max Digital Zoom',[2,3,4,5,6,7,8,9,10].map(x=>'x'+x),'x10','The largest digital zoom.',{in:1,p:[50,71],if:['Works only when Digital Zoom is Enable.',is('Digital Zoom','Enable')],dt:'---- (the web page on page 71 shows x10)'}),
 I('Tally Enable',ED,'Enable','Lets a tally signal light the tally lamp.',{k:'on air light',p:50}),
 I('Wireless Control',ED,'Enable','Whether the wireless remote control works.',{k:'infrared remote',p:50,warn:'A change takes effect after standby and power on. If you locked yourself out, unplug the camera, plug it in again and switch it on with the wireless remote; that makes the remote work again.'})]);
add('Other 3/3','System',3,'#',50,[
 ...[['SDI Out','HD/SD SDI OUT'],['HDMI Out','HDMI'],['Component Out','HD/SD ANALOG OUT'],['Video Out','VIDEO OUT']].map(([n,w])=>I(n,OO,'On',`Whether the camera menu and status messages show on ${w}.`,{g:'OSD Mix',in:1,k:'menu not visible osd',warn:'With Off, the menu can still be shown for one minute after power on.'})),
 I('OSD Off With Tally',OO,'Off','On hides the menu and other messages while the camera gets tally.'),
 I('OSD Status',OO,'Off','Shows messages while white or black balance is measured.')]);

/* ---------------- Maintenance ---------------- */
const nfo=(n,info,what,o={})=>({n,info,what,...o}),vs=(n,w,g)=>nfo(n,'V01.00',w,{g,in:1,opts:'Shows a version number. V01.00 is the example in the manual'});
add('Maintenance','Top Menu',2,'#',51,[to('Firmware Version','Firmware VER 1/2','Shows the software versions.',{k:'update'}),to('IP Network','IP Network','Shows the IP address.',{k:'network address'}),to('Initialize','Initialize','Puts settings back to the factory values.',{k:'reset factory',p:[51,52]})]);
add('Firmware VER 1/2','Maintenance',3,'#',51,[vs('Interface','Software of the connections.','CPU Software'),vs('Camera Main','Camera software.','CPU Software'),vs('Servo','Software of the motors.','CPU Software'),vs('Network','Network software.','CPU Software'),vs('Interface ','Data memory of the connections.','EEPROM'),vs('Camera Main ','Data memory of the camera.','EEPROM')]);
add('Firmware VER 2/2','Maintenance',3,'#',51,[vs('Frontend','Logic chip of the front end.','FPGA'),vs('Backend','Logic chip of the back end.','FPGA'),vs('Lens','Logic chip for the lens.','FPGA')]);
const ro='You can only read this here. Change it on the web page (page 78) or with the Easy IP Setup Software (Basics, page 40).';
add('IP Network','Maintenance',3,'#',52,[nfo('IP Address','192.168.0.10','The network address of the camera.',{below:1,warn:ro,opts:'Factory setting: 192.168.0.10'}),nfo('Subnet Mask','255.255.255.0','The subnet mask of the camera.',{below:1,warn:ro,opts:'Factory setting: 255.255.255.0'}),nfo('Default Gateway','192.168.0.1','The gateway of the camera.',{below:1,warn:ro,opts:'Factory setting: 192.168.0.1'})]);
const keepF=['Output|Frequency','Output|Format'];
add('Initialize','Maintenance',3,'#',52,[{n:'Menu settings',p:52,opts:'CANCEL, O.K.',k:'reset factory default',what:'Puts the camera menu back to the factory settings. Frequency, Format, the network settings and the white and black balance results stay as they are. Switch the camera to standby and on again afterwards.',do:x=>x.ask({t:'Initialize',m:'###',x:['Do you want to initialize','Menu settings?'],o:['CANCEL','O.K.'],f:i=>{if(i){for(const k of [...x.V.keys()])if(!keepF.includes(k))x.V.delete(k);x.say('Menu settings initialized')}else x.say('Menu settings unchanged')}})}]);
for(const id of ['Firmware VER 1/2','Firmware VER 2/2','IP Network','Initialize'])S[id].ret=1;/* the cursor starts on Return */
/* the drawing behind the menu follows the main settings roughly */
const look=g=>{let b=1+num(g('Picture Level'))/20;if(g('Gain')!='Auto')b*=1+parseInt(g('Gain'))/18;if(g('Iris Mode')=='Manual')b*={'Through':1,'1/4':.7,'1/16':.45,'1/64':.25}[g('ND Filter')];return {css:`brightness(${Math.max(.2,Math.min(2.6,b)).toFixed(2)}) saturate(${(1+(num(g('Chroma Level').replace('+',''))-2)*.2).toFixed(2)})`}};
return {key:'M',look,note:'The screens follow the pictures on pages 37 to 52 of the manual. The room behind the menu is our own illustration, not a camera image, and it reacts only roughly to brightness and colour. The keys are those of the wireless remote control, not its layout.',screens:S,series:[[1,2,3].map(i=>`Picture ${i}/3`),[1,2,3,4].map(i=>`Matrix ${i}/4`),[1,2,3].map(i=>`Other ${i}/3`),['Firmware VER 1/2','Firmware VER 2/2']]}
})();
