/* Camera menu shared by the Panasonic AW-UE70, AW-HE42 and AW-HE40: screens, options and factory settings from their operating instructions, in our own words.
   HE42('ue70'), HE42('he42'), HE42('he40h') with HDMI, HE42('he40s') with SDI. P(a,b,c): page in the AW-UE70 (SQT1079), AW-HE42 (DVQP1997YA) and AW-HE40 (SQW0456) manual.
   Start values are those of the 59.94 Hz models. */
window.HE42=(M='ue70')=>{
const UE=M=='ue70',H4=M=='he42',E0=/^he40/.test(M),SD=M=='he40s',P=(a,b,c)=>UE?a:H4?b:c,only=(c,...x)=>c?x:[];
const m=x=>String(x).replace('-','−'),R=(a,b,s=1,u='',plus=0)=>Array.from({length:Math.round((b-a)/s)+1},(_,i)=>{const v=a+i*s;return m((plus&&v>0?'+':'')+v)+u});
const I=(n,v,d,what,o={})=>({n,v,d,what,...o}),OO=['Off','On'],LH=['Off','Low','High'],DE=['Disable','Enable'],to=(n,t,what,o={})=>({n,to:t,what,...o}),S={},add=(id,up,lv,mark,p,items,o={})=>{let g='';
 S[id]={up,lv,mark,p,...o,items:items.flatMap(x=>{const h=x.g&&x.g!=g?[{n:x.g,head:1,what:'A heading. The settings are on the lines below it.'}]:[];g=x.g||'';return [...h,x]})}};
const is=(n,...v)=>g=>v.includes(g(n)),F50=is('Frequency','50Hz'),full=is('Scene','Full Auto'),hdr=g=>!full(g)&&g('HDR')!='Off',eds=g=>H4&&!full(g)&&g('E.DRS')!='Off',K4=g=>/4K/.test(g('Priority Mode')),ndi=is('Priority Mode','NDI|HX');
/* lines that HDR (and E.DRS on the AW-HE42) lock */
const lock=(it,e)=>{const own=it.if;return {...it,keep:g=>!own||own[1](g)||it.keep,if:[(own?own[0]+' ':'')+`Cannot be changed while HDR${e&&H4?' or E.DRS':''} is on.`,g=>!hdr(g)&&!(e&&eds(g))&&(!own||own[1](g))]}};
const FAo={hide:g=>!full(g),reveal:V=>V.set('Camera|Scene','Full Auto')},MAo={hide:full,reveal:V=>V.set('Camera|Scene','Manual1')};

add('Top Menu',null,1,'*',P(35,45,35),[
 to('Camera','Camera','Everything about the picture: scene, exposure, white balance, colour and detail.',{val:g=>'Scene: '+g('Scene')}),
 to('System','System',(E0?'Format':'Sync, format')+', priority of the outputs, mounting, zoom, tally, remote control and sound.'),
 to('Maintenance','Maintenance','Version, IP address and reset.')]);

/* ---------------- Camera ---------------- */
const CL=I('Contrast Level',R(-10,10,1,'',1),'0','The brightness that the automatic exposure aims for.',{in:1,p:P([36,37],[46,47],[36,37]),k:'exposure brighter darker picture level',warn:'Has no effect while HDR is on.'}),
 ND=lock(I('ND Filter',g=>full(g)?g('Day/Night')=='Auto'?['Auto','Through']:['Auto','Through','1/4','1/16','1/64']:['Through','1/4','1/16','1/64'],'Through','A grey filter in the lens for bright light. Through is no filter. In Full Auto the camera can also choose by itself.',{in:1,p:P([36,38],[46,48]),k:'neutral density bright sun',opts:'Through, 1/4, 1/16, 1/64. In Full Auto also Auto',if:['Set to Through in night mode.',g=>g('Day/Night')!='Night'],keep:1,fix:g=>g('Day/Night')=='Night'?'Through':null,fixNote:'Night mode keeps this on Through.',warn:'With Auto the picture brightness jumps for a moment when the filter changes.'})),
 DN=lock(I('Day/Night',['Day','Night','Auto'],'Day','Night shoots with infrared light, in black and white and with the iris open. Auto switches between day and night by itself.',{in:1,p:P([36,39],[46,49],[36,38]),k:'infrared low light dark',warn:'White balance does not work in night mode, and a manual focus can shift when the mode changes.'}),1),
 NL=lock(I('Night-Day Level',['Low','Mid','High'],'Mid','The light level at which Auto goes back from night to day.',{in:2,p:P([36,39],[46,49],[36,38]),if:['Works only when Day/Night is Auto.',is('Day/Night','Auto')]}),1);
add('Camera','Top Menu',2,'*',P(36,46,36),[
 I('Scene',['Full Auto','Manual1','Manual2','Manual3'],'Full Auto','Full Auto adjusts the exposure by itself and leaves you a few lines. Manual1 to Manual3 are three sets of settings of your own, with all the picture settings.',{k:'shooting mode automatic manual scene file',warn:'Choose Manual1, 2 or 3 to reach Contrast, Picture and Matrix.',p:P([9,10,36,37],[31,32,46,47],[9,10,36])}),
 ...[{...CL,same:'Contrast 1/2|Contrast Level'},...only(UE||H4,I('Auto Slow Shutter',OO,'Off','Lets the automatic exposure use a slow shutter in the dark.',{in:1,p:P(36,46),k:'low light',dt:'The menu picture shows Off'}),{...ND,same:'Contrast 2/2|ND Filter'}),{...DN,same:'Contrast 2/2|Day/Night'},{...NL,same:'Contrast 2/2|Night-Day Level'}].map(x=>({...x,...FAo,k:(x.k||'')+' full auto'})),
 to('Contrast','Contrast 1/2','Opens the exposure settings: '+(E0?'shutter, gain and night mode.':'shutter, gain, ND filter and night mode.'),{in:1,...MAo}),to('Picture','Picture 1/3','Opens white balance, black level, detail, gamma and noise reduction.',{in:1,...MAo}),to('Matrix','Matrix 1/3','Opens the colour matrix.',{in:1,...MAo})],{scene:1});
const man=['Works only when Contrast Mode is Manual.',is('Contrast Mode','Manual')],GA=[I('Gain',['Auto',...R(0,48,3,'dB')],'Auto','Brightens the picture electronically. More gain also means more noise. Auto follows the light.',{k:'iso noise dark sensitivity',opts:'Auto, or 0dB to 48dB in steps of 3',p:P(38,48,37)}),
 I('AGC Max Gain',R(6,48,6,'dB'),'24dB','The most gain that Auto may add.',{in:1,p:P(38,48,37),if:['Works only when Gain is Auto.',is('Gain','Auto')],keep:1})];
add('Contrast 1/2','Camera',3,'*',P(37,47,37),[
 I('Contrast Mode',['Auto','Manual'],'Auto','Auto lets the camera set iris, shutter and frame addition. With Manual you set them yourself.',{k:'exposure automatic iris'}),
 {...CL,p:P(37,47,37),if:['Works only when Contrast Mode is Auto.',is('Contrast Mode','Auto')],keep:1},
 ...only(!E0,lock(I('Auto Shutter Limit',g=>F50(g)?['Off','1/50','1/100','1/125','1/250']:['Off','1/60','1/100','1/120','1/250'],'Off','The fastest shutter that the automatic exposure may use.',{in:1,if:['Works only when Contrast Mode is Auto.',is('Contrast Mode','Auto')],keep:1,warn:'With a limit, bright subjects can become too light. Use the ND filter then.'}))),
 I('Shutter Mode',['Off','Step','Synchro'],'Off','Fixed exposure times with Step, or a finely adjustable frequency for screens with Synchro.',{in:1,if:man,k:'shutter speed flicker'}),
 I('Step/Synchro',g=>g('Shutter Mode')=='Synchro'?F50(g)?['50.00Hz','570.12Hz']:['59.94Hz','660.09Hz']:[F50(g)?'1/120':'1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],g=>g('Shutter Mode')=='Synchro'?F50(g)?'50.00Hz':'59.94Hz':F50(g)?'1/120':'1/100','The exposure time, or the frequency for Synchro. A short time keeps movement sharp but makes the picture darker.',{in:1,p:P([38,54],[48,64],[37,52]),k:'shutter speed flicker monitor',if:['Works only when Contrast Mode is Manual and Shutter Mode is Step or Synchro.',g=>g('Contrast Mode')=='Manual'&&g('Shutter Mode')!='Off'],opts:'Step: 1/100 (1/120 at 50 Hz), 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/10000. Synchro: 59.94Hz to 660.09Hz, or 50.00Hz to 570.12Hz at 50 Hz, in 255 steps. The manual does not list the steps, so the practice menu has only the two ends',dt:'1/100 or 59.94Hz, at 50 Hz 1/120 or 50.00Hz'}),
 I('Frame Mix',['Auto','Off','6dB','12dB','18dB','24dB'],'Auto','Adds frames together for a brighter picture in the dark. Movement then looks as if frames are missing.',{in:1,p:P(38,48,37),if:['Works only when Contrast Mode is Manual and Shutter Mode is Off.',g=>g('Contrast Mode')=='Manual'&&g('Shutter Mode')=='Off'],k:'frame addition low light'}),
 I('Auto F.Mix Max Gain',['0dB','6dB','12dB','18dB'],'0dB','The most that automatic frame addition may add.',{in:1,p:P(38,48,37),if:['Works only when Contrast Mode or Frame Mix is Auto.',g=>g('Contrast Mode')=='Auto'||g('Frame Mix')=='Auto'],keep:1}),...only(E0,...GA)],{scene:1});
add('Contrast 2/2','Camera',3,'*',P(38,48,38),[...only(!E0,...GA,{...ND,in:0}),{...DN,in:0},{...NL,in:1}],{scene:1});
const NI=['Does not work in night mode.',g=>g('Day/Night')!='Night'],AB=['Works only when White Balance Mode is AWB A, AWB B or VAR.',is('White Balance Mode','AWB A','AWB B','VAR')];
const SC=g=>({Manual2:'AWB A',Manual3:'AWB B'})[g('Scene')]||'ATW';
add('Picture 1/3','Camera',3,'*',P(40,50,39),[
 I('Chroma Level',R(-3,3,1,'',1),'+2','The strength of the colours.',{k:'saturation colour'}),
 I('White Balance Mode',['ATW','AWB A','AWB B','3200K','5600K','VAR'],SC,'How the camera finds white. ATW follows the light by itself. AWB A and B use a stored measurement. 3200K suits halogen lamps, 5600K daylight. With VAR you choose a colour temperature.',{k:'awb colour orange blue',dt:'Manual1 ATW, Manual2 AWB A, Manual3 AWB B',if:NI,keep:1,p:P([17,40,54],[39,50,64],[17,39,52])}),
 I('Color Temperature',R(2400,9900,100,'K'),'3200K','The colour temperature for VAR.',{in:1,k:'kelvin',if:['Works only when White Balance Mode is VAR.',is('White Balance Mode','VAR')],opts:'2400K to 9900K in steps of about 100K',warn:'The manual says about 100K per step; the practice menu uses exactly 100K.'}),
 ...['R','B'].map(c=>I(c+' Gain',R(-30,30,1,'',1),'0',`More or less ${c=='R'?'red':'blue'}.`,{in:1,if:AB,keep:1,k:'tint paint',warn:'Goes back to 0 when you measure white.'})),
 lock(I('Pedestal',R(-10,10,1,'',1),'0','The black level. Minus makes dark parts darker, plus makes them lighter.',{k:'blacks master black',p:P([21,40],[43,50],[21,39])}))],{scene:1});
const dl=g=>+g.raw('Detail Level L'),dh=g=>+g.raw('Detail Level H');
const GT=lock(I('Gamma Type',['Off','Normal','Cinema'],'Normal','The brightness curve. Cinema looks like film.',{p:P(41,52,40),k:'gamma curve film'}),1),GL=I('Gamma Level',['Low','Mid','High'],'Mid','The strength of the gamma. Low is calm with more contrast in the dark parts, High lifts the dark parts and looks softer.',{in:1,p:P(41,52,40),if:['Works only when Gamma Type is Normal.',is('Gamma Type','Normal')]});
add('Picture 2/3','Camera',3,'*',P(41,51,40),[
 I('Detail',LH,'Low','The sharpness of the edges.',{k:'sharp'}),
 I('Detail Level H',g=>R(dl(g)+1,18),'18','The sharpness that Detail on High uses. It stays above Detail Level L.',{in:1,opts:'Detail Level L plus 1, up to 18'}),
 I('Detail Level L',g=>R(1,dh(g)-1),'9','The sharpness that Detail on Low uses. It stays below Detail Level H.',{in:1,opts:'1 up to Detail Level H minus 1'}),
 I('Flesh Tone Mode',LH,'Off','Makes skin look smoother.',{k:'skin face'}),
 I('HDR',g=>K4(g)||ndi(g)||(H4&&g.raw('E.DRS')!='Off')?['Off']:LH,'Off','Shows both the light and the dark parts of a scene with very high contrast.',{k:'high dynamic range window',opts:'Off, Low, High',warn:'The picture goes black for a moment and the sound stops when you change it. Video is 4 frames later, and movement can look distorted. It cannot be used while the camera works as a USB webcam.'+P(' It stays Off with a 4K Priority Mode.',' It stays Off with Priority Mode on NDI|HX.','')}),
 lock(I('DRS',LH,'Off','Evens out a picture with very light and very dark parts. It can add noise.',{k:'dynamic range stretch'}),1),
 ...(H4?[I('E.DRS',g=>ndi(g)||g.raw('HDR')!='Off'||g.raw('DRS')!='Off'?['Off']:LH,'Off','A stronger version of DRS. The camera then sets the brightness by itself; correct it with Contrast Level.',{p:[51,52],k:'dynamic range',opts:'Off, Low, High',warn:'Only one of HDR, DRS and E.DRS can be on. It stays Off with Priority Mode on NDI|HX.'})]:[GT,GL])],{scene:1});
add('Picture 3/3','Camera',3,'*',P(42,52,41),[...(H4?[GT,GL]:[]),
 lock(I('Back Light COMP.',OO,'Off','Makes a subject brighter when the light is behind it.',{k:'backlight window silhouette',if:['Set to Off when Day/Night is Auto.',g=>g('Day/Night')!='Auto'],keep:1,warn:'Works while Contrast Mode, Gain or Frame Mix is Auto.'}),1),
 I('DNR',LH,'Low','Removes noise. It can leave a trail behind things that move.',{k:'noise reduction ghost'})],{scene:1});
const mxp=P(43,53,42),MT=I('Matrix Type',['Normal','EBU','NTSC','User'],'Normal','Loads a ready-made colour matrix, or opens your own with User.',{k:'colour match cameras'});
[['B','blue'],['B_B_Mg','two parts blue and one part magenta'],['B_Mg_Mg','one part blue and two parts magenta'],['Mg','magenta'],['Mg_R','between magenta and red'],['R','red'],['R_R_Yl','two parts red and one part yellow'],['R_Yl_Yl','one part red and two parts yellow'],['Yl','yellow'],['Yl_Yl_G','two parts yellow and one part green'],['Yl_G_G','one part yellow and two parts green'],['G','green'],['G_Cy','between green and cyan'],['Cy','cyan'],['Cy_Cy_B','two parts cyan and one part blue'],['Cy_B_B','one part cyan and two parts blue']].reduce((a,x,i)=>{(a[Math.floor(i/6)]??=[]).push(x);return a},[]).forEach((l,i)=>add(`Matrix ${i+1}/3`,'Camera',3,'*',mxp,[i?{...MT,same:'Matrix 1/3|Matrix Type'}:MT,
 ...l.flatMap(([n,c])=>['Saturation','Phase'].map((k,j)=>I(n+' '+k,j?R(-63,63,1,'',1):R(-31,31,1,'',1),'0',(j?'The hue of this colour: ':'The strength of this colour: ')+c+'.',{row:n,col:j,if:['Works only when Matrix Type is User.',is('Matrix Type','User')],k:'colour correction'})))],{scene:1}));

/* ---------------- System ---------------- */
add('System','Top Menu',2,'#',P(44,54,43),[...only(!E0,to('Genlock','Genlock','Lines the picture up with an external sync signal.',{k:'sync'})),to('Output','Output','Video format, frequency and which output comes first.'),to('Others','Others 1/4','Mounting, movement, presets, focus, zoom, tally, remote control and sound.')]);
if(!E0)add('Genlock','System',3,'#',P(44,54),[
 I('Horizontal Phase',R(-206,49),'0','Shifts the picture in time until it lines up with the other cameras.',{k:'genlock',warn:'When a sync signal is plugged in, recording, network video and the outputs stop for a moment.',opts:'−206 to +49'}),
 I('Horizontal Phase Step',R(1,10),'1','How far one press moves Horizontal Phase.')]);
const F=[['1080/59.94p','1080/59.94i','1080/29.97PsF','1080/29.97p','720/59.94p'],['1080/50p','1080/50i','1080/25PsF','1080/25p','720/50p']],K=['2160/29.97p','2160/25p'],fl=g=>F[+F50(g)],swap=v=>{for(const i of [0,1]){const j=[...F[i],K[i]].indexOf(v);if(j>=0)return [...F[1-i],K[1-i]][j]}return v};
const ask=v=>({t:'Format',x:['Do you want to set Format?','('+v+')'],o:['CANCEL','O.K.'],then:{t:'Format',x:['Are you O.K.?'],o:['No','Yes']}}),fw='Without a Yes within '+P('30','30','10')+' seconds, the old format comes back.',fp=P([45,47,55],[55,57,65],[44,45,53]),ty=l=>`59.94 Hz: ${l(0)}. 50 Hz: ${l(1)}`;
const pm=P(['IP','SD card','USB','IP(4K)','SD card(4K)','USB(4K)','HDMI(4K)'],['IP','SD card','USB','NDI|HX'],['IP','SD card','USB']),ho=g=>UE&&g('Priority Mode')=='HDMI(4K)';
add('Output','System',3,'#',P(45,55,44),[
 ...(E0?[I('Format',g=>SD?fl(g).slice(1):['Auto',...fl(g)],g=>SD?F[+F50(g)][1]:'Auto',SD?'The video format on SDI OUT.':'The video format on HDMI. Auto lets the monitor decide.',{p:fp,ask,warn:fw+(SD?'':' If the picture looks wrong with Auto, choose a fixed format.'),opts:ty(i=>(SD?F[i].slice(1):['Auto',...F[i]]).join(', ')),dt:SD?'1080/59.94i, or 1080/50i on the 50 Hz models':'Auto',k:'resolution 1080 720'})]
 :[I('HDMI',g=>['Auto',...(ho(g)?[K[+F50(g)]]:[]),...fl(g)],'Auto','The video format on HDMI. Auto lets the monitor decide.',{g:'Format',in:1,p:fp,ask,k:'resolution 1080 720 4k',warn:fw+(UE?' 2160 needs Priority Mode on HDMI(4K).':'')+' SDI follows the same format'+(UE?', except in HDMI(4K).':'.'),opts:ty(i=>['Auto',...(UE?[K[i]]:[]),...F[i]].join(', ')),dt:'Auto',after:(V,g)=>{const v=g('Output|HDMI');if(!ho(g)&&v!='Auto')V.set('Output|SDI',v)}}),
  I('SDI',fl,g=>F[+F50(g)][1],'The video format on SDI OUT.',{g:'Format',in:1,p:fp,ask,k:'resolution 1080 720',warn:fw+' HDMI follows the same format'+(UE?', except in HDMI(4K).':'.'),opts:ty(i=>F[i].join(', ')),dt:'1080/59.94i, or 1080/50i on the 50 Hz models',after:(V,g)=>{if(!ho(g))V.set('Output|HDMI',g('Output|SDI'))}})]),
 I('Frequency',['59.94Hz','50Hz'],'59.94Hz','The frame frequency. The format changes along with it, and the camera restarts.',{p:P([45,47],[55,57],[44,45]),k:'50hz 60hz pal ntsc',dt:'59.94Hz, or 50Hz on models with E at the end of the name',warn:'Check first that your monitor can show the new frequency. Restart the other equipment too.',ask:v=>({t:'Frequency',x:['Do you want to set Frequency?','('+v+')'],o:['CANCEL','O.K.'],done:'Frequency set. ('+v+')'}),after:V=>{for(const k of ['Output|Format','Output|HDMI','Output|SDI'])if(V.has(k))V.set(k,swap(V.get(k)))}}),
 I('Priority Mode',pm,'IP','Which job comes first. IP streams over the network, SD card records in the camera, USB makes it a webcam.'+P(' The 4K choices do the same in 4K on that one output, and HDMI(4K) sends 4K over HDMI.',' NDI|HX sends video to NDI software and equipment.',''),{p:P([8,46],[30,56],[8,44]),k:'webcam stream h.264 record 4k ndi',warn:'The job that is running stops when you change this. IP, SD card'+P(', their 4K versions',' and NDI|HX','')+' also need settings on the web page.'+P(' In USB(4K) the frame rate is 5 per second.','',''),ask:v=>({t:'Priority Mode',x:['Are you O.K.?'],o:['No','Yes']})})]);
add('Others 1/4','System',3,'#',P(48,58,46),[
 I('Install Position',['Desktop','Hanging'],'Desktop','Choose Hanging for a camera on a ceiling. The picture and the pan and tilt directions turn around.',{k:'ceiling upside down flip'}),
 I('Preset Speed Table',['Slow','Fast'],'Fast','The range of speeds that Preset Speed uses.'),
 I('Preset Speed',R(1,30),'10','How fast the camera moves to a preset.',{warn:'With a high value the picture can shake when the movement stops.'}),
 I('Preset Scope',['Mode A','Mode B','Mode C'],'Mode A','What a preset brings back. All modes: pan, tilt, zoom and focus. Mode B adds iris. Mode A adds iris, gain and white balance.',{k:'recall memory'}),
 lock(I('Freeze During Preset',OO,'Off','Holds a still picture while the camera moves to a preset.',{k:'still hide move',warn:'The move can start a moment later.'})),
 I('Speed With Zoom POS.',OO,'On','Makes pan and tilt slower when you are zoomed in. It has no effect on presets.'),
 I('Focus Mode',['Auto','Manual'],'Auto','Automatic focus or focus by hand.',{k:'autofocus blurry sharp',p:P([14,48],[36,58],[14,46])}),
 I('Focus ADJ With PTZ.',OO,'Off','Corrects a manual focus while you pan, tilt or zoom.',{in:1,if:['Works only when Focus Mode is Manual.',is('Focus Mode','Manual')]})]);
const MX=n=>Array.from({length:n-1},(_,i)=>(E0?'x':'×')+(i+2));
add('Others 2/4','System',3,'#',P(49,59,47),[
 I('Zoom Mode',['Opt.Zoom','i.Zoom','D.Zoom',...only(E0,'D.Extender')],'i.Zoom',E0?'Opt.Zoom is optical only, up to 30 times. i.Zoom goes to 40 times with little loss. D.Zoom adds digital zoom, which is coarser. D.Extender keeps a fixed digital enlargement while you zoom.':'Opt.Zoom is optical only, up to 20 times. i.Zoom goes to 30 times with little loss'+(UE?', or 22 times in a 4K mode':'')+'. D.Zoom adds digital zoom, which is coarser.',{k:'closer'}),
 I('Max Digital Zoom',MX(E0?16:12),E0?'x16':'×12','How far the digital zoom may go.',{in:1,if:['Works only when Zoom Mode is D.Zoom.',is('Zoom Mode','D.Zoom')]}),
 ...(E0?[lock(I('Image Stabilizer',OO,'Off','Steadies the picture digitally.',{k:'stabiliser shake',warn:'The view gets narrower and the picture is 1 frame later. It does not work while Frame Mix is active, and less well in the dark.'}))]:
 [I('D. Extender',OO,'Off','Enlarges the picture digitally by the factor on the next line.'+(UE?' Handy in 4K to check the focus.':' Handy to check the focus.'),{k:'digital extender'}),I('D. Extender Magnification',['×1.4','×2.0','×4.0','×6.0','×8.0'],'×1.4','The factor of the digital extender.',{in:1}),
  I('OIS',g=>K4(g)||hdr(g)?['Off','Mode1']:['Off','Mode1','Mode2'],'Off','Steadies the picture. Mode1 is optical. Mode2 adds electronic correction, which is stronger but gives a narrower view and a small delay.',{k:'stabiliser shake',opts:'Off, Mode1, Mode2',warn:'Mode2 is not available with HDR on'+(UE?' or with a 4K Priority Mode':'')+'. You cannot change this while the SD card records.'})]),
 I('Tally',DE,'Enable','Lets a tally signal light the tally lamp.',{k:'on air red lamp'}),
 I('IR Control',DE,'Enable','Whether the wireless remote control works.',{p:P(50,60,47),k:'infrared remote',warn:'The change works after standby and power on. Locked yourself out? Unplug the power and the network cable, plug them in again and switch the camera on with the wireless remote.'}),
 I('IR ID',['CAM1','CAM2','CAM3','CAM4'],'CAM1','The number of this camera on the wireless remote, buttons CAM1 to CAM4.',{p:P(50,60,47),k:'remote number'})]);
add('Others 3/4','System',3,'#',P(50,60,48),[
 I('CAM/BAR',['Camera','Colorbar'],'Camera','Shows colour bars instead of the camera picture.',{k:'test pattern bars',warn:'With Audio on, a test tone of 1 kHz sounds as well.'}),
 I('Bars Type',['Type1','Type2'],'Type2','Which of the two bar patterns is shown.'),
 I('OSD Off With Tally',OO,'Off','Hides the menu while the camera gets tally.',{k:'hide menu on air'}),
 I('OSD Status',OO,'Off','Shows messages while white balance is measured.')]);
const au=['Works only when Audio is On.',is('Audio','On')];
add('Others 4/4','System',3,'#',P(51,61,49),[
 I('Audio',OO,'Off','Switches the sound from AUDIO IN on.',{k:'sound microphone'}),
 I('Input Volume',['Mic High','Mic Middle','Mic Low','Line High','Line Middle','Line Low'],'Line Middle','Microphone or line, with three volumes each.',{in:1,if:au}),
 I('Plugin Power',OO,'Off','Feeds a microphone that needs plug-in power.',{in:1,if:au}),
 I('ALC',OO,'On','Sets the sound level by itself.',{in:1,k:'agc automatic level'}),
 I('Equalizer',['Off','Low Cut','Speech Enhancement'],'Off','Low Cut takes away low noise, such as an air conditioner. Speech Enhancement makes voices clearer.',{in:1,k:'eq hum voice'}),
 I('USB Vol. Control',DE,'Enable','Lets a program on the computer change the volume when the camera is a webcam.',{in:1,k:'webcam volume',warn:'If the sound is not steady with some programs, choose Disable.'}),
 I('Model Select',['SEVIHD1','SBRC300','SBRCZ330',...R(1,7).map(x=>'Reserved'+x)],'SEVIHD1','The camera model that is imitated for standard serial control.',{g:'Protocol',in:1,k:'visca serial rs-232c',warn:'Do not choose Reserved1 to Reserved7.'})]);

/* ---------------- Maintenance ---------------- */
const nfo=(n,info,what,o={})=>({n,info,what,...o});
add('Maintenance','Top Menu',2,'#',P(52,62,50),[to('Firmware Version','Firmware Version','Shows the software version.',{k:'update'}),to('IP Network','IP Network','Shows the network addresses.',{k:'network address'}),to('Initialize','Initialize','Puts the menu back to the factory settings.',{k:'reset factory'})]);
add('Firmware Version','Maintenance',3,'#',P(52,62,50),[nfo('Version','Ver.1.0','The software version of the camera.',{opts:'Shown only. Ver.1.0 is the example in the manual'})]);
const ro='You can only read this here. Change it on the web page or with the Easy IP Setup software.',np=P([53,93],[63,103],[51,89]);
add('IP Network','Maintenance',3,'#',P(53,63,51),[['IP Address','192. 168.   0.  10','192.168.0.10','The network address of the camera.'],['Subnet Mask','255. 255. 255.   0','255.255.255.0','The subnet mask of the camera.'],['Default Gateway','192. 168.   0.   1','192.168.0.1','The address of the router.']].map(([n,i,d,w])=>nfo(n,i,w,{below:1,warn:ro,p:np,opts:'Factory setting: '+d})));
const keepF=['Output|Frequency','Output|Format','Output|HDMI','Output|SDI','Output|Priority Mode'];
add('Initialize','Maintenance',3,'#',P(53,63,51),[{n:'Initialize Menu settings',p:P(53,63,51),opts:'CANCEL, O.K.',k:'reset factory default',what:'Puts the camera menu back to the factory settings. Format, Frequency, Priority Mode and the network settings stay as they are.',do:x=>x.ask({t:'Initialize',m:'###',x:['Do you want to initialize','Menu settings?'],o:['CANCEL','O.K.'],f:i=>{if(i){for(const k of [...x.V.keys()])if(!keepF.includes(k))x.V.delete(k);x.say('Menu settings initialized.')}else x.say('Menu settings unchanged.')}})}]);
for(const id of ['Firmware Version','IP Network'])S[id].ret=1;/* only Return can be chosen */
const pl=s=>parseFloat(String(s).replace('−','-').replace('+',''))||0;
return {key:'〇',scene0:'Full Auto',two:['[ Saturation ]','[ Phase ]'],note:'The screens follow the pictures in the manual. The room behind the menu is our own illustration, not a camera image. The keys are those of the wireless remote control, not its layout.',screens:S,series:[['Contrast 1/2','Contrast 2/2'],[1,2,3].map(i=>`Picture ${i}/3`),[1,2,3].map(i=>`Matrix ${i}/3`),[1,2,3,4].map(i=>`Others ${i}/4`)],
 look:g=>{const f=full(g),mn=!f&&g('Contrast Mode')=='Manual';let b=mn?1:1+pl(g('Contrast 1/2|Contrast Level'))/22;if(!f){if(g('Gain')!='Auto')b*=1+pl(g('Gain'))/30;if(mn&&g('Shutter Mode')=='Step')b*=.8;if(!E0&&mn&&g('Contrast 2/2|ND Filter')!='Through')b*=.6}
  const n=g('Contrast 2/2|Day/Night')=='Night',k=!f&&g('White Balance Mode')=='VAR'?Math.log2(pl(g('Color Temperature'))/5600):0,ch=f?0:pl(g('Chroma Level'))-2;
  return {bars:g('CAM/BAR')=='Colorbar',css:`brightness(${Math.max(.15,Math.min(3,b))}) saturate(${n?0:1+ch/8})${k?` sepia(${Math.min(.5,Math.abs(k)*.3)}) hue-rotate(${k<0?170:0}deg)`:''}`}}}};
