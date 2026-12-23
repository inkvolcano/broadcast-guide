/* Panasonic AW-UE20 and AW-HE20: the camera menu, from pages 39 to 68 of the operations manuals (DVQP2657TA and DVQP2730VA).
   Names, order, choices and factory settings follow the manual. The explanations are in our own words.
   Line: n name, in(dent), v choices, d factory setting, p page, what, head (title only), info (shows a value only), scene (kept per scene).
   dash: the line shows as ---- when this is false. dim: the line is greyed when this is false. why: the reason in words. */
window.UE20_MENU=he=>{
const OO=['Off','On'],rg=(a,b,s=1)=>Array.from({length:(b-a)/s+1},(_,i)=>String(a+i*s)),dB=l=>l.map(x=>x+'dB'),
 auto=g=>g('Scene')=='Full Auto',man=g=>!auto(g),f50=g=>g('Frequency')=='50Hz',hz=g=>f50(g)?0:g('Frequency')=='60Hz'?2:1;
const STEP=[['1/1','1/2','1/3','1/6','1/12','1/25','1/50','1/100','1/250','1/500'],['1/1','1/2','1/3','1/7','1/15','1/30','1/60','1/120','1/240','1/480']].map(a=>[...a,'1/1000','1/2000','1/4000','1/8000','1/16000']);
const FMT=[['2160/25p','1080/50p','1080/25p','1080/50i','720/50p'],['2160/29.97p','1080/59.94p','1080/29.97p','1080/59.94i','720/59.94p'],['2160/30p','1080/60p','1080/30p','1080/60i','720/60p']];
/* which formats go with a priority mode: table on pages 37 and 38 */
const okF=(g,v)=>{const a=FMT[hz(g)],i=a.indexOf(v),m=g('Priority Mode');return i<0?false:/4K/.test(m)?i==0:m=='IP'?i==2:i>0};
const SC='Works only with Scene on Scene1 or Scene2.',ST='Works only with Serial Com. Protocol on Standard.',AU='Works only with Audio on On.';
const CAMERA=[
 {n:'Scene',v:['Full Auto','Scene1','Scene2'],d:'Full Auto',p:[49,66],what:'Full Auto lets the camera set the brightness. You can still change Picture Level, AGC MaxGain and Slow Shutter. Scene1 and Scene2 are two sets of settings you make yourself.',k:'mode manual automatic exposure'},
 {n:'Brightness',head:1,p:49},
 {n:'Picture Level',in:1,scene:1,v:rg(-4,4),d:'0',p:[49,66],what:'How bright the picture should be. The automatic iris works towards this level.',k:'exposure target darker lighter'},
 {n:'AGC MaxGain',in:1,scene:1,v:dB([24,30,36,42]),d:'24dB',p:[49,66],what:'The most gain the camera may add by itself.',k:'noise limit gain'},
 {n:'Slow Shutter',in:1,scene:1,v:OO,d:'Off',p:[50,66],dim:auto,why:'Works only with Scene on Full Auto.',what:'Lets the camera use long exposure times in the dark.',k:'low light'},
 {n:'Iris Mode',in:1,scene:1,v:['Auto','Manual'],d:'Auto',p:[50,66],dim:man,why:SC,what:'Automatic or manual iris. You turn a manual iris with a controller, the wireless remote or the web page.',k:'aperture diaphragm'},
 {n:'Shutter Mode',in:1,scene:1,v:['Off','Step','Synchro'],d:'Off',p:[50,66],dim:man,why:SC,what:'Step gives fixed exposure times. Synchro lets you match the frequency of a screen in the picture. Frame Mix works only with this on Off.',k:'shutter speed flicker'},
 {n:'Step',in:2,scene:1,v:g=>STEP[f50(g)?0:1],d:g=>f50(g)?'1/50':'1/60',p:[50,66],dash:g=>man(g)&&g('Shutter Mode')=='Step',why:'Works only with Shutter Mode on Step.',what:'The exposure time. A short time keeps fast movement sharp, but makes the picture darker.',opts:'1/1 to 1/16000. Factory setting: 1/60, or 1/50 at 50 Hz.',k:'shutter speed'},
 {n:'Synchro',in:2,scene:1,v:g=>f50(g)?['50.0Hz','570.1Hz']:['60.0Hz','660.0Hz'],d:g=>f50(g)?'50.0Hz':'60.0Hz',p:[50,66],dash:g=>man(g)&&g('Shutter Mode')=='Synchro',why:'Works only with Shutter Mode on Synchro.',what:'The exposure time as a frequency, in up to 255 steps. The manual prints only the lowest and highest value, so the practice menu has only those two.',opts:'60.0 to 660.0 Hz, or 50.0 to 570.1 Hz at 50 Hz. Factory setting: 60.0 Hz or 50.0 Hz.',k:'flicker screen led wall lines'},
 {n:'Gain',in:1,scene:1,v:['Auto',...dB(rg(0,42,3))],d:'0dB',p:[51,66],dim:man,why:SC,what:'Makes the picture brighter in the dark. More gain means more noise. Auto lets the camera choose, up to AGC MaxGain.',opts:'Auto, or 0 to 42 dB in steps of 3. Factory setting: 0dB.',k:'iso noise brighter'},
 {n:'AGC MaxGain ',in:2,scene:1,as:'AGC MaxGain (Scene1, Scene2)',v:dB([24,30,36,42]),d:'24dB',p:[49,66],dim:g=>man(g)&&g('Gain')=='Auto',why:'Works only with Scene on Scene1 or Scene2 and Gain on Auto.',what:'The most gain the camera may add when Gain is on Auto.',k:'noise limit'},
 {n:'Frame Mix',in:1,scene:1,v:['Auto','Off',...dB([6,12,18,24])],d:'Off',p:[51,66],dim:g=>man(g)&&g('Shutter Mode')=='Off',why:'Works only with Scene on Scene1 or Scene2 and Shutter Mode on Off.',what:'Adds frames together for a brighter picture. Movement can look as if frames are missing.',k:'frame accumulation low light stutter'},
 {n:'Auto F.Mix Max Gain',in:2,scene:1,v:dB([0,6,12,18]),d:'0dB',p:[51,66],dim:g=>man(g)&&g('Shutter Mode')=='Off'&&g('Frame Mix')=='Auto',why:'Works only with Frame Mix on Auto.',what:'The most that Frame Mix may add by itself.'},
 {n:'Picture',head:1,p:51},
 {n:'Chroma Level',in:1,v:rg(0,10),d:'5',p:[51,66],what:'The strength of the colours.',k:'saturation colour'},
 {n:'White Balance Mode',in:1,v:['ATW','AWB A','AWB B','3200K','5600K'],d:'ATW',p:[52,66],what:'How the camera finds white. ATW follows the light by itself. AWB A and B use a stored measurement. 3200K suits halogen lamps, 5600K suits sunlight.',k:'wb colour orange blue'},
 ...['R','B'].map(c=>({n:c+' Gain',in:2,v:rg(-30,30),d:'0',p:[52,66],dash:g=>/AWB/.test(g('White Balance Mode')),why:'Works only with White Balance Mode on AWB A or AWB B.',what:`Adds or removes some ${c=='R'?'red':'blue'}.`,k:'colour tint paint'})),
 {n:'Pedestal',in:1,v:rg(-10,10),d:'0',p:[52,66],what:'The black level. Minus makes the dark parts darker, plus makes them lighter.',k:'blacks master black'},
 {n:'Detail',in:1,v:rg(0,3),d:'2',p:[53,66],what:'The sharpness of the edges in the picture.',k:'sharp'},
 {n:'Contrast',in:1,v:rg(0,4),d:'2',p:[53,66],what:'The difference between light and dark.'},
 {n:'DRS',in:1,v:OO,d:'Off',p:[53,66],what:'Helps when the picture has very light and very dark parts. It can add noise.',k:'dynamic range stretch hdr'},
 {n:'Back Light COMP.',in:1,v:OO,d:'Off',p:[53,66],what:'Makes a subject brighter when the light is behind it.',k:'backlight window dark face'},
 {n:'DNR',in:1,v:['Off','Low','High'],d:'Low',p:[53,66],what:'Removes noise. It can leave a trail behind things that move.',k:'noise reduction ghost'}];
const USBA={n:'USB Auto Active',v:OO,d:'On',p:[56,67],what:'When a computer is on the USB port, the camera goes back to the Priority Mode it used last time with USB. This happens at power on, when it wakes from standby, or when you plug in the cable.',k:'usb webcam teams zoom'};
const SYSTEM=[
 he?{n:'Priority Mode',v:['----','---- ','----  ','HDMI/USB','IP','USB(Video Conference)'],bar:v=>/^-/.test(v)||/^USB/.test(v),d:'HDMI/USB',p:[37,54,67],opts:'HDMI/USB, IP or USB (Video Conference). Factory setting: HDMI/USB.',what:'Which output comes first. HDMI/USB gives HDMI, SDI and a webcam. IP gives HDMI, SDI and H.264 or H.265 over the network. USB (Video Conference) gives only USB, without sound, and wakes the camera when a meeting starts.',k:'webcam stream h.264 rtsp teams zoom'}
  :{n:'Priority Mode',v:['HDMI(4K)','USB(4K)','IP(4K)','HDMI/USB','IP','USB(Zoom)','USB(Teams)'],bar:v=>/Zoom|Teams/.test(v),d:'HDMI/USB',p:[37,38,54,67],what:'Which output comes first. The 4K choices give 4K on that one output only. HDMI/USB gives HD on HDMI and SDI plus a webcam. IP gives HD on HDMI and SDI plus H.264 or H.265 over the network. USB(Zoom) and USB(Teams) give only USB, without sound.',k:'4k uhd webcam stream h.264 rtsp video meeting'},
 {n:'Frequency',v:['50Hz','59.94Hz','60Hz'],d:'59.94Hz',p:[55,67],ask:v=>['Frequency',`Frequency (${v}) ?`],what:'The frame frequency. Your monitor must support it. The camera restarts after a change.',opts:'50Hz, 59.94Hz, 60Hz. Factory setting: 59.94Hz (50Hz for models with E in the name).',k:'pal ntsc 50 60'},
 {n:'Format',v:g=>[].concat(...FMT.map((a,i)=>[he||g('Priority Mode')=='HDMI/USB'?'----'+' '.repeat(i):a[0],...a.slice(1)])),bar:(v,g)=>!okF(g,v),d:g=>{const a=FMT[hz(g)],m=g('Priority Mode');return /4K/.test(m)?a[0]:m=='IP'?a[2]:a[1]},ask:v=>['Format',`format ${v} ?`],p:[56,67],what:'The size and frame rate of the picture on HDMI and SDI.'+(he?'':' SDI never gives 2160.')+' You can choose only what fits Frequency and Priority Mode.',opts:(he?'':'2160/25p, 29.97p, 30p (HDMI only). ')+'1080/50p, 25p, 50i. 1080/59.94p, 29.97p, 59.94i. 1080/60p, 30p, 60i. 720/50p, 59.94p, 60p. Factory setting: 1080/59.94p (1080/50p at 50 Hz).',k:'resolution 1080 720 2160 output'},
 ...(he?[]:[USBA]),
 {n:'Install Position',v:['Desktop','Hanging'],d:'Desktop',p:[57,67],what:'Choose Hanging when the camera is upside down. The picture turns over and the pan and tilt directions change with it.',k:'ceiling flip upside down'},
 {n:'Preset Speed Table',v:['Slow','Fast'],d:'Fast',p:[57,67],what:'Two sets of speeds for moving to a stored position. Preset Speed picks one from the set.'},
 {n:'Preset Speed',v:rg(1,30),d:'14',p:[57,67],what:'How fast the camera moves to a stored position. A high number is louder and the picture can shake at the stop.',opts:'1 to 30. Factory setting: 14.'},
 {n:'Preset Scope',v:['Mode A','Mode B','Mode C'],d:'Mode A',p:[57,67],what:'What comes back with a stored position. All modes: pan, tilt, zoom and focus. Mode B adds iris. Mode A adds iris, gain and white balance.',k:'recall memory'},
 {n:'P/T Speed Mode',v:['Slow','Fast'],d:'Slow',p:58,what:'The speed when you move the camera by hand control. Slow is quieter.',k:'pan tilt speed noise'},
 {n:'Speed With Zoom Position',v:OO,d:'On',p:[58,67],what:'Makes pan and tilt slower when you are zoomed in. It has no effect on moves to a stored position.'},
 {n:'Focus Mode',v:['Manual','Auto'],d:'Auto',p:[58,67],what:'Automatic or manual focus.',k:'autofocus sharp blurry'},
 {n:'Focus Adjust With PTZ',v:OO,d:'Off',p:[58,67],dash:g=>g('Focus Mode')=='Manual',why:'Works only with Focus Mode on Manual.',what:'Corrects the focus while you pan, tilt or zoom.'},
 {n:'Zoom Mode',v:['Opt.Zoom','i.Zoom','D.Zoom'],d:'Opt.Zoom',p:[59,67],what:'Opt.Zoom is optical only, up to 12 times. i.Zoom goes to 15.96 times with little loss. D.Zoom adds digital zoom, which makes the picture coarser.',k:'closer'},
 {n:'Max Digital Zoom',in:1,v:['x2','x3','x4'],d:'x4',p:[59,67],dash:g=>g('Zoom Mode')=='D.Zoom',why:'Works only with Zoom Mode on D.Zoom.',what:'How far the digital zoom may go.'},
 {n:'Digital Extender',v:['Off','x1.4','x2.0'],d:'Off',p:[59,67,93],dash:g=>g('Zoom Mode')=='Opt.Zoom',why:'Works only with Zoom Mode on Opt.Zoom.',what:'Enlarges the picture digitally by a fixed 1.4 or 2 times.'},
 {n:'Tally',v:['Disable','Enable'],d:'Enable',p:[59,67],what:'Lets a tally command light the tally lamp.',k:'on air red lamp'},
 {n:'Status Lamp',v:['Disable','Enable'],d:'Enable',p:[60,67],what:'Disable keeps the status lamp off during use. It can still light at start-up, during an update or when something is wrong.',k:'power led off'},
 {n:'Wireless ID',v:['1','2','3','4'],d:'1',p:[60,67],what:'The number of this camera on the wireless remote, buttons CAMERA 1 to 4.',k:'remote control'},
 {n:'OSD off with Tally',v:OO,d:'Off',p:[60,67],what:'Hides the menu and other text while the camera gets a red tally command.',k:'hide menu on air'},
 {n:'Color Bar',v:OO,d:'Off',p:[60,67],what:'Shows colour bars instead of the camera picture. Only HDMI and SDI have them, not the network or USB.',k:'test pattern smpte'},
 {n:'Audio',v:OO,d:'Off',p:[61,67],what:'Switches the sound from the audio input on.',k:'microphone sound mic'},
 {n:'Input Type',in:1,v:['Mic','Line'],d:'Line',p:[61,67],dash:g=>g('Audio')=='On',why:AU,what:'Choose Mic for a microphone or Line for a line source, such as a mixer.'},
 {n:'Volume Level',in:1,v:dB(rg(-36,12,3)),d:'0dB',p:[61,67],dash:g=>g('Audio')=='On',why:AU,what:'The level of the sound.',opts:'−36 to +12 dB in steps of 3. Factory setting: 0dB.',k:'audio level gain'},
 {n:'Plugin Power',in:1,v:OO,d:'Off',p:[61,67],dash:g=>g('Audio')=='On'&&g('Input Type')=='Mic',why:'Works only with Audio on On and Input Type on Mic.',what:'Feeds a microphone that needs plug-in power.',k:'bias electret'},
 {n:'Serial Com. Protocol',v:['Panasonic','Standard'],d:'Panasonic',p:[61,67],what:'The language spoken on the serial connectors.',k:'rs-422 rs422 controller visca'},
 {n:'Connector Select',in:1,v:['RS422','RS232C'],d:'RS422',p:[62,67],dash:g=>g('Serial Com. Protocol')=='Standard',why:ST,what:'Which serial connector is used.'},
 {n:'Baud Rate',in:1,v:['9600bps','38400bps'],d:'9600bps',p:[62,67],dash:g=>g('Serial Com. Protocol')=='Standard',why:ST,what:'The speed of the serial connection. Use the same speed on the controller.'},
 {n:'Camera Address',in:1,v:['Auto',...rg(1,7)],d:'Auto',p:[62,67],dash:g=>g('Serial Com. Protocol')=='Standard'&&g('Connector Select')=='RS232C',why:'Works only with Serial Com. Protocol on Standard and Connector Select on RS232C.',what:'The number of this camera in a chain. Auto numbers the cameras in the order they are connected.',k:'daisy chain'}];
const MAINTENANCE=[
 {n:'Language',v:['English','日本語','簡中'],d:'English',p:[63,68],what:'The language of the menu: English, Japanese or Simplified Chinese. The practice menu stays in English.'},
 {n:'Firmware Version',head:1,p:63},
 ...[['Main','T0.18',63,'The version of the main software.'],['Power','0A',63,'The version of the power software.'],['Servo','A0.13',64,'The version of the software that moves the camera.']].map(([n,info,p,what])=>({n,in:1,info,p,what,k:'software version',opts:'Shown only'})),
 {n:'IP Network',head:1,p:64},
 ...[['IP Address','192.168.0.10','The network address of the camera.'],['Subnet Mask','255.255.255.0','The subnet mask.'],['Default Gateway','192.168.0.1','The address of the router.']].map(([n,info,what])=>({n,in:1,info,p:[64,68],what:what+' You can only read it here. Change it on the web page or with the Easy IP Setup software.',opts:'Shown only. Factory setting: '+info,k:'network lan'})),
 {n:'MAC Address',in:1,info:'',p:[64,68],what:'The fixed hardware address of the camera. It is different for every camera, so it is empty here.',opts:'Shown only',k:'network lan'},
 {n:'Initialize',v:['Execute','Cancel'],run:1,p:[65,68],what:'Puts the menu back to the factory settings. Priority Mode, Frequency and Format stay as they are.',opts:'Execute or Cancel',k:'factory reset default'}];
return [{n:'CAMERA',p:49,what:'Scene, brightness and picture.',l:CAMERA},{n:'SYSTEM',p:54,what:'Outputs, pan and tilt, lens, lamps, sound and serial control.',l:SYSTEM},{n:'MAINTENANCE',p:63,what:'Language, versions, network addresses and reset.',l:MAINTENANCE}]};
/* the list next to the practice menu */
window.UE20_TABS=he=>UE20_MENU(he).map(t=>({n:t.n[0]+t.n.slice(1).toLowerCase(),p:t.p,what:t.what,items:t.l.filter(x=>!x.head).map(x=>({n:x.as||x.n,at:(i=>t.l.slice(0,i).reverse().find(y=>y.head||(x.in&&!y.in)))(t.l.indexOf(x))?.[x.in?'n':'']||'',what:x.what,p:x.p,k:x.k,go:t.n+'|'+x.n,warn:x.why,opts:x.opts||(x.v.length>12?x.v[0]+' to '+x.v.at(-1):x.v.join(', '))+'. Factory setting: '+x.d+'.'}))}));
