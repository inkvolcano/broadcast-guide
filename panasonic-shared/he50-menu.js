/* Camera menu shared by the Panasonic AW-HE60 and AW-HE50: screens, options and factory settings from their operating instructions, in our own words.
   HE50('he60h'), HE50('he60s'), HE50('he50h'), HE50('he50s'): h has HDMI, s has SDI and genlock. P(a,b): page in the AW-HE60 (PGQX1222VAA) and AW-HE50 (3TR006787BAA) manual.
   Start values are those of the 59.94 Hz models. */
window.HE50=(M='he60h')=>{
const N6=/^he60/.test(M),SD=/s$/.test(M),P=(a,b)=>N6?a:b,only=(c,...x)=>c?x:[];
const m=x=>String(x).replace('-','−'),R=(a,b,s=1,u='',plus=0)=>Array.from({length:Math.round((b-a)/s)+1},(_,i)=>{const v=a+i*s;return m((plus&&v>0?'+':'')+v)+u});
const I=(n,v,d,what,o={})=>({n,v,d,what,...o}),OO=['Off','On'],LH=['Off','Low','High'],DE=['Disable','Enable'],to=(n,t,what,o={})=>({n,to:t,what,...o}),nfo=(n,info,what,o={})=>({n,info,what,...o}),S={},add=(id,up,lv,mark,p,items,o={})=>{let g='';
 S[id]={up,lv,mark,p,...o,items:items.flatMap(x=>{const h=x.g&&x.g!=g?[{n:x.g,head:1,what:'A heading. The settings are on the lines below it.'}]:[];g=x.g||'';return [...h,x]})}};
const is=(n,...v)=>g=>v.includes(g(n)),full=is('Scene','FullAuto'),FAo={hide:g=>!full(g),reveal:V=>V.set('Camera|Scene','FullAuto')},MAo={hide:full,reveal:V=>V.set('Camera|Scene','Manual1')};

add('Top Menu',null,1,'*',P(40,38),[
 to('Camera','Camera','Everything about the picture: scene, exposure, white balance, colour and detail.',{val:g=>'Scene: '+g('Scene')}),
 to('System','System',(SD?'Genlock, ':'')+'video format, mounting, presets, zoom, focus, tally and remote control.'),
 to('Maintenance','Maintenance',N6?'Software versions, network address and reset.':'Software versions and reset.')]);

/* ---------------- Camera ---------------- */
const CL=I('Contrast Level',R(-5,5,1,'',1),'0','The brightness that the automatic exposure aims for.',{k:'exposure brighter darker picture level'}),
 DN=I('Day/Night',['Day','Night'],'Day','Night makes use of infrared light, for scenes with very little light. The picture is then black and white and the iris stays open.',{p:P(44),k:'infrared low light dark',warn:'White balance cannot be measured in night mode.'});
add('Camera','Top Menu',2,'*',P(41,39),[
 I('Scene',['FullAuto','Manual1','Manual2','Manual3'],'FullAuto','FullAuto adjusts the picture by itself and leaves you '+(N6?'two lines':'one line')+'. Manual1 to Manual3 are three sets of settings of your own.',{k:'shooting mode automatic manual scene file',warn:'Choose Manual1, 2 or 3 to reach Contrast'+(N6?', Picture and Color Matrix.':' and Picture.'),p:P(41,39)}),
 {...CL,same:'Contrast|Contrast Level',...FAo},...only(N6,{...DN,same:'Picture 2/2|Day/Night',...FAo}),
 to('Contrast','Contrast','Opens the exposure settings: shutter, frame addition and gain.',MAo),to('Picture','Picture 1/2','Opens white balance, detail, black level, gamma and noise reduction.',MAo),
 ...only(N6,to('Color Matrix','Color Matrix 1/3','Opens the colour matrix with 16 axes.',MAo))],{scene:1});
const man=['Works only when Contrast Mode is Manual.',is('Contrast Mode','Manual')];
add('Contrast','Camera',3,'*',P(42,40),[
 I('Contrast Mode',['Auto','Manual'],'Auto','Auto lets the camera set iris, shutter and frame addition. With Manual you set them yourself.',{k:'exposure automatic iris'}),
 {...CL,if:['Works only when Contrast Mode is Auto.',is('Contrast Mode','Auto')],keep:1},
 I('Shutter Mode',['Off','Step','Synchro'],'Off','Fixed exposure times with Step, or a finely adjustable frequency for screens with Synchro.',{if:man,k:'shutter speed flicker'}),
 I('Step/Synchro',g=>g('Shutter Mode')=='Synchro'?['60.24Hz','646.21Hz']:['1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],g=>g('Shutter Mode')=='Synchro'?'60.24Hz':'1/100','The exposure time, or the frequency for Synchro. A short time keeps movement sharp but makes the picture darker.',{k:'shutter speed flicker monitor',if:['Works only when Contrast Mode is Manual and Shutter Mode is Step or Synchro.',g=>g('Contrast Mode')=='Manual'&&g('Shutter Mode')!='Off'],
  opts:'Step: 1/100'+(N6?' (1/120 at 50 Hz)':'')+', 1/250, 1/500, 1/1000, 1/2000, 1/4000, 1/10000. Synchro: 60.24Hz to 646.21Hz'+(N6?', or 50.20Hz to 538.51Hz at 50 Hz':'')+', in 255 steps. The manual does not list the steps, so the practice menu has only the two ends'}),
 I('Frame Mix',['Auto','Off','6dB','12dB','18dB'],'Off','Adds frames together for a brighter picture in the dark. Movement then looks as if frames are missing.',{if:['Works only when Contrast Mode is Manual and Shutter Mode is Off.',g=>g('Contrast Mode')=='Manual'&&g('Shutter Mode')=='Off'],k:'frame addition low light',dt:'Not given in the manual. It shows a dash while Contrast Mode is Auto'}),
 I('AutoF.Mix Max Gain',['0dB','6dB','12dB','18dB'],'0dB','The most that automatic frame addition may add.',{if:['Works only when Contrast Mode or Frame Mix is Auto.',g=>g('Contrast Mode')=='Auto'||g('Frame Mix')=='Auto'],keep:1}),
 I('Gain',['Auto',...R(0,18,3,'dB')],'Auto','Brightens the picture electronically. More gain also means more noise. Auto follows the light.',{k:'iso noise dark sensitivity'}),
 I('AGC Max Gain',['6dB','12dB','18dB'],'18dB','The most gain that Auto may add.',{if:['Works only when Gain is Auto.',is('Gain','Auto')],keep:1})],{scene:1});
const NI=['Does not work in night mode.',g=>!N6||g('Day/Night')!='Night'],AB=['Works only when AWB Mode is AWB A or AWB B.',is('AWB Mode','AWB A','AWB B')],dl=g=>+g.raw('Detail Level L'),dh=g=>+g.raw('Detail Level H'),
 DNR=I('DNR',LH,'High','Removes noise. It can leave a trail behind things that move.',{k:'noise reduction ghost'}),MX=N6?['Normal','EBU','NTSC','User']:['Normal','EBU','NTSC'];
add('Picture 1/2','Camera',3,'*',P(43,41),[
 I('Chroma Level',R(-3,3,1,'',1),'0','The strength of the colours.',{k:'saturation colour'}),
 I('AWB Mode',['ATW','AWB A','AWB B'],'AWB A','How the camera finds white. ATW follows the light by itself. AWB A and AWB B are two memories for a measurement.',{k:'awb white balance colour orange blue',if:NI,keep:1,warn:'A preset stored from the AW-RP655 panel also brings back this choice.'}),
 ...only(N6,...['R','B'].map(c=>I(c+' Gain',R(-30,30,1,'',1),'0',`More or less ${c=='R'?'red':'blue'}, to fine-tune the white balance.`,{if:AB,k:'tint paint white balance',warn:'Goes back to 0 when you measure white, and when you recall a preset with Preset Scope on Mode A.'}))),
 I('Detail',LH,'High','The sharpness of the edges.',{k:'sharp'}),
 ...only(N6,I('Detail Level H',g=>R(dl(g)+1,18),'18','The sharpness that Detail on High uses. It stays above Detail Level L.',{opts:'Detail Level L plus 1, up to 18'}),
  I('Detail Level L',g=>R(1,dh(g)-1),'12','The sharpness that Detail on Low uses. It stays below Detail Level H.',{opts:'1 up to Detail Level H minus 1'})),
 I('Flesh Tone Mode',LH,'Off','Makes skin look smoother.',{k:'skin face'}),
 ...only(!N6,I('Color Matrix',MX,'EBU','Loads a ready-made colour matrix.',{k:'colour match cameras'}),DNR)],{scene:1});
add('Picture 2/2','Camera',3,'*',P(44,42),[...only(N6,DNR),
 I('Pedestal',R(-10,10,1,'',1),'0','The black level. Minus makes dark parts darker, plus makes them lighter.',{k:'blacks master black',p:P(44,42)}),
 I('DRS',LH,'Off','Evens out a picture with very light and very dark parts. It can add noise.',{k:'dynamic range stretch'}),
 I('Gamma Type',['Off','Normal','Cinema'],'Normal','The brightness curve. Cinema looks like film.',{k:'gamma curve film',warn:'Has an effect only while DRS is Off.'}),
 I('Gamma Level',['Low','Mid','High'],'Mid','The strength of the gamma. Low is calm with more contrast in the dark parts, High lifts the dark parts and looks softer.',{warn:'Has an effect only while DRS is Off and Gamma Type is Normal.'}),
 I('Back Light COMP.',OO,'Off','Makes a subject brighter when the light is behind it.',{k:'backlight window silhouette',warn:'Works while Contrast Mode, Gain or Frame Mix is Auto.'}),
 ...only(N6,DN)],{scene:1});
if(N6){const MT=I('Matrix Select',MX,'EBU','Loads a ready-made colour matrix, or opens your own with User.',{k:'colour match cameras color matrix'});
 [[1,6],[7,12],[13,16]].forEach(([a,b],i)=>add(`Color Matrix ${i+1}/3`,'Camera',3,'*',45,[i?{...MT,same:'Color Matrix 1/3|Matrix Select'}:MT,
  ...R(a,b).flatMap(x=>{const n='Axis'+x.padStart(2,'0');return ['Saturation','Phase'].map((k,j)=>I(n+' '+k,R(-127,127,1,'',1),'0',(j?'The hue':'The strength')+` of the colours at ${(x-1)*22.5}° on the colour circle.`,{row:n,col:j,if:['Works only when Matrix Select is User.',is('Matrix Select','User')],k:'colour correction 16-axis'}))})],{scene:1}))}

/* ---------------- System ---------------- */
add('System','Top Menu',2,'#',P(46,42),[
 ...only(SD,to('Genlock','Genlock','Lines the picture up with an external sync signal.',{k:'sync'})),...only(!SD,nfo('Genlock','','Only the model with SDI has genlock. On this model the line cannot be chosen.',{k:'sync'})),
 to('Output','Output','Video format, 4:3 conversion'+(SD?'.':' and the colour of HDMI.')),to('Other','Other 1/2','Mounting, presets, zoom, focus, tally and remote control.')]);
if(SD)add('Genlock','System',3,'#',P(46,43),[
 I('Horizontal Phase',R(-206,49),'0','Shifts the picture in time until it lines up with the other cameras.',{k:'genlock',p:P(29,27),opts:'−206 to +49'}),
 I('Coarse',['0°','90°','315°'],'90°','Turns the colour phase of a composite signal in large steps.',{g:'Subcarrier Phase',in:2,p:P(30,28),k:'colour phase vbs composite',opts:'0° to 315°. The manual does not list the steps, so the practice menu has the two ends and the factory setting'}),
 I('Fine',R(-127,127),'0','Turns the colour phase of a composite signal in small steps.',{g:'Subcarrier Phase',in:2,p:P(30,28),k:'colour phase vbs composite',opts:'−127 to +127'}),
 I('H Phase.SC Fine Step',R(1,10),'1','How far one press moves Horizontal Phase and Fine.')]);
const fm=N6?(SD?['1080/59.94i','720/59.94p','480/59.94i','1080/29.97PsF']:['1080/59.94p','1080/59.94i','720/59.94p','480/59.94p','480/59.94i','1080/29.97PsF']):['1080i','720p','480i'];
add('Output','System',3,'#',P(47,43),[
 I('Format',fm,N6?'1080/59.94i':'1080i','The video format of the outputs.',{p:P(48,45),k:'resolution 1080 720 480',opts:N6?'59.94 Hz: '+fm.join(', ')+'. 50 Hz: '+(SD?'1080/50i, 720/50p, 576/50i, 1080/25PsF':'1080/50p, 1080/50i, 720/50p, 576/50p, 576/50i, 1080/25PsF'):fm.join(', '),dt:N6?'1080/59.94i, or 1080/50i at 50 Hz':'1080i',
  warn:N6?'With network video on, or when you change to or from 480/59.94i or 576/50i, a second question appears and the camera restarts.'+' You choose between 59.94 Hz and 50 Hz on the web page (page 80).':'Some monitors do not show the message that confirms the change.',
  ask:v=>({t:'Format',x:['Do you want to',N6?`set Format( ${v} )?`:`set Format(${v})?`],o:['CANCEL','O.K.'],...(N6?{then:{t:'Attention',x:[`Format( ${v} )`,'If you select O.K.','The camera will reboot.'],o:['CANCEL','O.K.']}}:{done:`Format(${v}) Set`})})}),
 I('Down CONV. Mode',['Squeeze','SideCut','LetterBox'],N6?'LetterBox':'Squeeze','How a wide picture fits a 4:3 screen. Squeeze presses it together, SideCut cuts off the sides, LetterBox adds black bars above and below.',{k:'down conversion 4:3 aspect composite',warn:'Colour bars always use Squeeze. With the other two choices, the picture '+(N6?'breaks up for several dozen seconds':'disappears for a few seconds')+' when you switch the bars on or off.'}),
 ...(SD?[]:[I('HDMI Color',['RGB-NOR','RGB-ENH','YCbCr422','YCbCr444'],'YCbCr422','The colour signal on HDMI. YCbCr422 suits an HDMI monitor. RGB is for a DVI monitor behind an adapter: RGB-NOR uses levels 16 to 235, RGB-ENH 0 to 255.',{p:P(47,44),k:'hdmi rgb black levels dvi',warn:'If black looks grey with RGB-NOR, use RGB-ENH. If dark detail disappears with RGB-ENH, use RGB-NOR. The camera can choose another setting by itself when the monitor does not support yours; the menu does not show that.'})])]);
add('Other 1/2','System',3,'#',P(49,46),[
 I('Install Position',['Desktop','Hanging'],'Desktop','Choose Hanging for a camera on a ceiling. The picture and the pan and tilt directions turn around.',{k:'ceiling upside down flip'}),
 I('Preset Speed',R(1,30),'10','How fast the camera moves to a preset.',{warn:'With a high value the picture can shake when the movement stops. With an AW-RP655 panel, the speed set on the panel counts.'}),
 I('Preset Scope',['Mode A','Mode B','Mode C'],'Mode A','What a preset brings back. All modes: pan, tilt, zoom and focus. Mode B adds iris. Mode A adds iris, gain and white balance.',{k:'recall memory'}),
 I('Digital Zoom',DE,'Disable','Lets the zoom go on digitally, up to 10 times more, after the optical 18 times.',{k:'closer',warn:'The zoom stops for a moment where optical goes over into digital. It switches off while colour bars are shown.'}),
 I('Speed With Zoom POS.',OO,'On','Makes pan and tilt slower when you are zoomed in. It has no effect on presets.'),
 I('Focus Mode',['Auto','Manual'],'Auto','Automatic focus or focus by hand.',{k:'autofocus blurry sharp'}),
 I('Focus ADJ With PTZ.',OO,'On','Corrects a manual focus while you pan, tilt or zoom.',{p:P(16,46),if:['Works only when Focus Mode is Manual.',is('Focus Mode','Manual')],dt:N6?'On (page 16)':'Shown as a dash in the table'})]);
add('Other 2/2','System',3,'#',P(50,47),[
 I('Tally Enable',DE,'Enable','Lets a tally signal light the tally lamps.',{k:'on air red lamp'}),
 ...only(N6,I(SD?'SDI /COMP':'HDMI/COMP',['Off','On','Off ByBrowser'],'Off ByBrowser',`Whether the menu shows in the picture on ${SD?'SDI':'HDMI'} and the component output. Off ByBrowser hides it there while you use the menu from the web page.`,{g:'OSD Mix',in:2,k:'on-screen display menu overlay hide',warn:'For one minute after the power comes on, the menu shows anyway.'}),
  I('Browser/Video',OO,'On','Whether the menu shows in the network picture and on VIDEO OUT.',{g:'OSD Mix',in:2,k:'on-screen display menu overlay hide'})),
 I('OSD Off With Tally',OO,'Off','Hides the menu while the camera gets tally.',{k:'hide menu on air'}),
 I('OSD Status',OO,'Off','Shows messages while white balance is measured.'),
 I('Wireless Control',DE,'Enable','Whether the wireless remote control works.',{k:'infrared remote',warn:'The change works after standby and power on. Locked yourself out? Switch everything off, unplug the power of the camera, plug it in again and switch the camera on with the wireless remote. It then listens to the remote, and you can change this line.'})]);

/* ---------------- Maintenance ---------------- */
add('Maintenance','Top Menu',2,'#',P(51,48),[to('Firmware Version','Firmware Version','Shows the versions of the software in the camera.',{k:'update'}),...only(N6,to('IP Network','IP Network','Shows the network addresses.',{k:'network address'})),to('Initialize','Initialize','Puts the menu back to the factory settings.',{k:'reset factory'})]);
add('Firmware Version','Maintenance',3,'#',P(51,48),[['CPU Software','Camera Main','the camera part'],['CPU Software','Pan/Tilt','the pan and tilt part'],['CPU Software','Network','the network part'],['PLD','Camera','the logic chip of the camera part'],['PLD','Output','the logic chip of the output part'],...only(N6,['','EEPROM','the memory chip'])].map(([g,n,w])=>nfo(n,'V01.00',`The version in ${w}.`,{...(g?{g,in:2}:{}),opts:'Shown only. V01.00 is the example in the manual'})));
if(N6)add('IP Network','Maintenance',3,'#',52,[['IP Address','192.168.  0. 10','192.168.0.10','The network address of the camera.'],['Subnet Mask','255.255.255.  0','255.255.255.0','The subnet mask of the camera.'],['Default Gateway','192.168.  0.  1','192.168.0.1','The address of the router.']].map(([n,i,d,w])=>nfo(n,i,w,{below:1,warn:'You can only read this here. Change it on the web page (page 88) or with the Easy IP Setup software.',opts:'Factory setting: '+d})));
add('Initialize','Maintenance',3,'#',P(52,49),[{n:'Initialize Menu settings',opts:'CANCEL, O.K.',k:'reset factory default',what:'Puts the camera menu back to the factory settings. The video format and the network settings stay as they are.',do:x=>x.ask({t:'Initialize',m:'###',x:['Do you want to initialize','Menu settings?'],o:['CANCEL','O.K.'],f:i=>{if(i){for(const k of [...x.V.keys()])if(k!='Output|Format')x.V.delete(k);x.say('Menu settings initialized')}else x.say('Menu settings unchanged')}})}]);
for(const id of ['Firmware Version','IP Network'])if(S[id])S[id].ret=1;/* only Return can be chosen */
const pl=s=>parseFloat(String(s).replace('−','-').replace('+',''))||0;
return {key:'〇',scene0:'FullAuto',two:['[Saturation]','[Phase]'],note:'The screens follow the pictures in the manual. The room behind the menu is our own illustration, not a camera image. The keys are those of the wireless remote control, not its layout.',screens:S,series:[[1,2].map(i=>`Picture ${i}/2`),...(N6?[[1,2,3].map(i=>`Color Matrix ${i}/3`)]:[]),[1,2].map(i=>`Other ${i}/2`)],
 look:g=>{const f=full(g),mn=!f&&g('Contrast Mode')=='Manual';let b=mn?1:1+pl(g('Contrast|Contrast Level'))/11;if(!f&&g('Gain')!='Auto')b*=1+pl(g('Gain'))/30;if(mn&&g('Shutter Mode')=='Step')b*=.8;return {bars:0,css:`brightness(${Math.max(.15,Math.min(3,b))}) saturate(${N6&&g('Picture 2/2|Day/Night')=='Night'?0:1+(f?0:pl(g('Chroma Level')))/8})`}}}};
