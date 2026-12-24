/* Panasonic AW-UE5 and AW-UE4: the camera menu of both cameras.
   AW-UE5: pages 32 to 54 of the Operating Instructions DPQP1828ZA. AW-UE4: pages 35 to 50 of DVQP2109PA.
   Names, order, choices and factory settings follow the manuals. The explanations are in our own words.
   Line: n name, in(dent), v choices, d factory setting, p page, what, head (title only), info (shows a value only), pg starts a new page of the list,
   dim: greyed when this is false, why: the reason in words, bar: a choice that cannot be picked. */
window.UE5_MENU=u4=>{
const P=(a,b)=>u4?b:a,OO=['Off','On'],DE=['Disable','Enable'],rg=(a,b,s=1)=>Array.from({length:(b-a)/s+1},(_,i)=>String(a+i*s)),
 sc=(...m)=>g=>m.includes(g('Scene')),FA='Full Auto',SP=u4?'Shutter priority':'Shutter Priority',f50=g=>g('Frequency')=='50Hz',hz=g=>f50(g)?0:g('Frequency')=='60Hz'?2:1,
 F=u4?[['2160/25p','1080/50p','1080/25p','720/50p'],['2160/29.97p','1080/59.94p','1080/29.97p','720/59.94p'],['2160/30p','1080/60p','1080/30p','720/60p']]
  :[['2160/50p','2160/25p','1080/50p','1080/25p','720/50p'],['2160/59.94p','2160/29.97p','1080/59.94p','1080/29.97p','720/59.94p'],['2160/60p','2160/30p','1080/60p','1080/30p','720/60p']],
 AI='Works only with Functionality on Enable.';
const PRI=u4?{n:'Priority Mode',v:g=>({PoE:['HDMI(4K)','USB(4K)','IP(4K)','HDMI/USB','IP','USB(Zoom)','USB(Teams)'],'USB, computer':['USB(4K)','USB','USB(Zoom)','USB(Teams)'],'USB, AC adapter':['HDMI(4K)','IP(4K)','HDMI','IP']})[g.power()],d:g=>g.power()=='USB, computer'?'USB(Teams)':'IP',p:[24,25,26,27,42,43,49],k:'4k uhd webcam stream h.264 rtsp zoom teams meeting',
  opts:'On PoE: HDMI(4K), USB(4K), IP(4K), HDMI/USB, IP, USB(Zoom), USB(Teams). On power from a computer: USB(4K), USB, USB(Zoom), USB(Teams). On an AC adapter: HDMI(4K), IP(4K), HDMI, IP. Factory setting: IP, or USB(Teams) on power from a computer.',
  what:'Which output comes first. The 4K choices give 4K on that one output. HDMI/USB gives HD on HDMI and a webcam. USB(Zoom) and USB(Teams) keep the delay of the webcam short, but switch off its sound, HDMI and the live picture on the web page. What you can choose depends on how the camera gets its power.'}
 :{n:'Priority Mode',v:['4K High Frame Rate','ePTZ/AI'],d:'ePTZ/AI',p:[23,24,41,53],k:'4k 60p uhd digital zoom artificial intelligence mode',what:'4K High Frame Rate gives 4K at up to 60 frames per second, but switches off all AI functions and digital pan, tilt and zoom. ePTZ/AI has those functions, and 4K at up to 30 frames per second.'};
const okF=u4?(g,v)=>F[hz(g)].includes(v)&&(/4K/.test(g('Priority Mode'))?/^2160/.test(v):g('Priority Mode')=='IP'?v==F[hz(g)][2]:!/^2160/.test(v)):(g,v)=>/^2160\/(50|59.94|60)p/.test(v)==(g('Priority Mode')!='ePTZ/AI');
const FMT={n:'Format',v:g=>u4?[].concat(...F):F[hz(g)],bar:(v,g)=>!okF(g,v),d:g=>{const a=F[hz(g)];return u4?a[/4K/.test(g('Priority Mode'))?0:2]:a[g('Priority Mode')=='ePTZ/AI'?3:0]},p:P([23,24,41,53],[25,27,44,49]),k:'resolution 1080p 720p 2160 4k output size',
 ask:u4?v=>['Format',`format ${v} ?`,2]:0,opts:P('At 59.94 Hz: 2160/59.94p, 2160/29.97p, 1080/59.94p, 1080/29.97p, 720/59.94p. At 50 Hz and 60 Hz the same sizes with 50p and 25p, or 60p and 30p. Factory setting: 1080/29.97p (1080/25p or 1080/30p at 50 or 60 Hz).','At 59.94 Hz: 2160/29.97p, 1080/59.94p, 1080/29.97p, 720/59.94p. At 50 Hz and 60 Hz the same sizes with 50p and 25p, or 60p and 30p. Factory setting: 1080/29.97p (1080/25p or 1080/30p at 50 or 60 Hz).'),
 what:'The size and frame rate of the picture. What you can choose depends on Frequency and Priority Mode.'};
const SH=[['1/1','1/2','1/5','1/10','1/20','1/25','1/50','1/100','1/250','1/500'],['1/1','1/2','1/5','1/10','1/20','1/30','1/60','1/120','1/240','1/480']].map(a=>[...a,'1/1000','1/2000','1/4000','1/8000','1/16000']);
const CAMERA=[
 {n:'Scene',v:[FA,SP,'Manual'],d:FA,p:P([34,53],[38,49]),k:'mode exposure automatic manual',what:'How the camera sets the brightness. Full Auto does everything. In Shutter Priority you choose the shutter speed. In Manual you choose the shutter speed and the gain.'},
 {n:'Brightness',head:1,p:P(35,39)},
 {n:'Picture Level',in:1,v:rg(-4,4),d:'0',dim:sc(FA,SP),why:'Not available with Scene on Manual.',p:P([35,53],[39,49]),k:'exposure brighter darker target',what:'How bright the automatic exposure makes the picture.'},
 {n:P('AGC Max. Gain','AGC MaxGain'),in:1,v:['24dB','30dB','36dB','42dB'],d:'24dB',dim:sc(FA,SP),why:'Not available with Scene on Manual.',p:P([35,53],[39,49]),k:'automatic gain limit noise low light',what:'The most gain the camera may add by itself.'},
 {n:'Slow Shutter',in:1,v:OO,d:'Off',dim:sc(FA),why:'Works only with Scene on Full Auto.',p:P([35,53],[39,49]),k:'low light dark',what:'Lets the automatic exposure use slow shutter times.'},
 {n:'Shutter Speed',in:1,v:g=>SH[f50(g)?0:1],d:g=>f50(g)?'1/50':'1/60',dim:sc(SP,'Manual'),why:'Not available with Scene on Full Auto.',p:P([36,53],[39,49]),k:'exposure time motion blur',opts:'1/1 to 1/16000. Factory setting: 1/60, or 1/50 at 50 Hz.',what:'The exposure time. A fast shutter keeps moving things sharp, but makes the picture darker.'},
 {n:'Gain',in:1,v:rg(0,42,3).map(x=>x+'dB'),d:'0dB',dim:sc('Manual'),why:'Works only with Scene on Manual.',p:P([36,53],[40,49]),k:'iso noise brighter',opts:'0 to 42 dB in steps of 3. Factory setting: 0dB.',what:'Makes the picture brighter in the dark. More gain means more noise.'},
 {n:'Picture',head:1,p:P(36,40)},
 {n:'Chroma Level',in:1,v:rg(0,10),d:'5',p:P([36,53],[40,49]),k:'saturation colour color',what:'The strength of the colours.'},
 {n:'White Balance Mode',in:1,v:['ATW','AWB A','AWB B','3200K','5600K'],d:'ATW',p:P([30,31,37,53],[40,49]),k:'wb colour orange blue',what:'How the camera finds white. ATW follows the light by itself. AWB A and AWB B use a stored measurement. 3200K suits halogen lamps, 5600K suits sunlight and fluorescent light.'},
 {n:'Detail',pg:1,in:1,v:rg(0,3),d:'2',p:P([37,53],[40,49]),k:'sharpness',what:'The sharpness of the picture.'},
 {n:'Contrast',in:1,v:rg(0,4),d:'2',p:P([37,53],[41,49]),what:'The difference between light and dark.'},
 {n:'DRS',in:1,v:OO,d:'Off',p:P([38,53],[41,49]),k:'dynamic range stretch',what:'Evens out a picture with very light and very dark parts. It can add noise.'},
 {n:P('Back Light COMP.','Back Light COMP.'),in:1,v:OO,d:'Off',dim:sc(FA,SP),why:'Not available with Scene on Manual.',p:P([38,53],[41,49]),k:'backlight window dark face',what:'Makes a subject brighter when the light is behind it.'},
 {n:'DNR',in:1,v:['Off','Low','High'],d:'Low',p:P([38,53],[41,49]),k:'noise reduction ghost',what:'Removes noise. It can leave a trail behind things that move.'},
 ...(u4?[]:[{n:'Lens',head:1,p:39},{n:'Max Digital Zoom',in:1,v:['3x','5x'],d:'3x',p:[39,53],k:'zoom closer limit',what:'How far the digital zoom may go. The picture gets coarser as you zoom in.'}]),
 {n:'LDC',in:1,v:OO,d:'Off',p:P([39,53],[41,49]),k:'lens distortion correction bent lines wide',what:'Corrects bent lines at the edge of the picture. That part of the picture is stretched.'},
 ...(u4?[]:[{n:'Power On Position',in:1,v:['Standby','Home','Preset'],d:'Standby',p:[39,53],k:'start position',what:'The digital pan, tilt and zoom position at power on. Standby is where it was when the camera last went to standby. Home is the middle and fully wide. Preset is the preset you choose in the next line.'},
  {n:'P. ON Preset No.',in:1,num:[1,100],v:rg(1,100).map(x=>'Preset'+x),d:'Preset1',p:[40,53],k:'start preset number',opts:'1 to 100. Factory setting: Preset 1.',what:'The preset for Power On Position. If nothing is stored under the number, the camera does the same as with Standby.'}])];
const SYSTEM=[PRI,
 {n:'Frequency',v:['50Hz','59.94Hz','60Hz'],d:'59.94Hz',ask:u4?v=>['Frequency',`Frequency (${v}) ?`]:0,p:P([41,53],[43,49]),k:'pal ntsc 50 60 hz',what:'The frame frequency. Check first that your monitor supports it, or the picture can disappear.'},
 FMT,
 ...(u4?[{n:'USB Auto Active',v:OO,d:'On',p:[44,50],k:'webcam teams computer',what:'When a computer is on the USB port, the camera goes back to the Priority Mode it last used with USB. This happens at power on, when it wakes from standby, or when you plug in the cable.'}]:[]),
 {n:'Install Position',v:['Desktop','Hanging'],d:'Desktop',p:P([42,53],[45,50]),k:'ceiling flip upside down rotate',what:P('Choose Hanging when the camera is upside down. The picture is flipped top to bottom. To flip it left to right too, switch Mirror on.','Choose Hanging when the camera is upside down. The picture and the pan and tilt directions are reversed.')},
 {n:'Mirror',v:OO,d:'Off',p:P([42,53],[45,50]),k:'flip left right',what:'Flips the picture left to right.'},
 ...(u4?[{n:'Digital Zoom',v:OO,d:'Off',p:[45,50],k:'zoom closer eptz',what:'Switches the digital zoom on. The picture gets coarser as you zoom in.'}]:[]),
 {n:'Tally',v:DE,d:'Enable',p:P([42,54],[45,50]),k:'on air red lamp',what:'Lets a tally command light the tally lamp.'},
 ...(u4?[]:[{n:'OSD Off during R-Tally',v:OO,d:'Off',p:[43,54],k:'hide menu on air',what:'Hides the menu and other text while the camera gets a red tally command.'},
  {n:'Framing Tally Color',v:['Yellow','Amber'],d:'Yellow',p:[43,54],k:'lamp ai group framing colour',what:'The lamp colour that shows the group framing. Steady means framing. Blinking means that it started but finds nobody.'}]),
 {n:'Wireless ID',pg:!u4,v:P(['CAM1','CAM2','CAM3','CAM4'],['1','2','3','4']),d:P('CAM1','1'),p:P([43,54],[46,50]),k:'remote control number',what:'The number of this camera on the wireless remote, buttons CAMERA 1 to 4.'},
 ...(u4?[{n:'OSD off with Tally',v:OO,d:'Off',p:[46,50],k:'hide menu on air',what:'Hides the menu and other text while the camera gets a red tally command.'}]:[]),
 {n:P('Color Bars','ColorBar'),pg:u4,v:OO,d:'Off',p:P([44,54],[46,50]),k:'test pattern smpte',what:'Shows colour bars instead of the camera picture. Only HDMI has them, not the network or USB.'},
 {n:'Mic',v:OO,d:'On',p:P([44,54],[46,50]),k:'microphone sound audio',what:'Switches the built-in microphones on or off.'}];
const pf=(o,a)=>({n:o+' Preset Frame',in:1,v:OO,d:'Off',p:[47,48,54,88],k:'ai shot',...a,what:'Uses your stored frame while the target is inside it. Outside all stored frames the camera uses group framing. Set the frame up on the AI page of the web page first.'}),
 out=(n,p,w)=>({n,in:1,v:['Framing','Full'],d:'Framing',p:[p,54],k:'output ai',what:`What goes to ${w}: the framed picture, or the full view at 1x zoom.`});
const AIM=[{n:'Basic Config',head:1,p:45},
 {n:'Functionality',in:1,v:DE,d:'Disable',p:[45,54],k:'ai on artificial intelligence',what:'Switches the AI functions on or off.'},
 {n:'Group Framing',head:1,p:45},
 {n:'Auto Start',in:1,v:DE,d:'Enable',p:[45,54],k:'ai start',what:'Starts the framing by itself. With Functionality on Enable, it starts as soon as the camera is on.'},
 {n:'Framing Control',in:1,v:['Start','Stop'],d:'Start',p:[45,54],warn:'Functionality must be on Enable. With Auto Start on Enable you cannot start framing here.',k:'ai start stop',what:'Starts or stops the group framing by hand.'},
 {n:'Framing Status',in:1,info:'Not Framing',p:[46,54],opts:'Shown only: Not Framing, Framing, Lost, Subject Near Edge, Preset Framing',k:'ai state',what:'What the framing does now. Lost means that nobody is found. Subject Near Edge means that framing cannot start because the person is too close to the edge.'},
 {n:'Number of detected',in:1,info:'0',p:[46,54],opts:'Shown only: 0 to 20',k:'people count ai',what:'How many people the camera sees.'},
 {n:'Home Position',in:1,v:['Wide','None','Preset1','Preset2','Preset3'],d:'Wide',p:[46,54],k:'lost target ai',what:'What the camera does when it has lost the target for a while. Wide goes back to 1x zoom, None stays, Preset goes to that stored position.'},
 {n:'Framing Sensitivity',in:1,v:rg(-2,2),d:'0',p:[47,54],k:'ai speed react',what:'How strongly the framing reacts to movement. −2 is the calmest, 2 the most sensitive.'},
 pf('1st'),pf('2nd',{pg:1}),pf('3rd'),
 {n:'Max Zoom',in:1,v:['3x','5x'],d:'3x',p:[48,54],warn:'You can change it only while Framing Status is Not Framing.',k:'zoom limit ai',what:'How far the framing may zoom in.'},
 {n:'Output',head:1,p:48},out('USB',48,'the computer on USB'),out('HDMI',49,'HDMI'),out('IP Streaming',49,'the network stream'),out('Web',49,'the web page of the camera')];
const ip=(n,info,p,what)=>({n,in:1,info,p:[p,P(54,50)],k:'network lan address',opts:'Shown only. Factory setting: '+info,what:what+' You can only read it here. Change it on the web page or with the Easy IP Setup software.'});
const MAINTENANCE=[{n:'Language',v:['English','日本語','簡中'],d:'English',p:P([50,54],[47,50]),what:'The language of the menu: English, Japanese or Simplified Chinese. The practice menu stays in English.'},
 {n:'FW Version',info:P('V01.13',''),p:P([50,54],[47,50]),opts:'Shown only',k:'firmware software version',what:'The version of the software in the camera.'},
 {n:'IP Network',head:1,p:P(50,47)},
 ip('IP Address','192.168.0.10',P(50,47),'The network address of the camera.'),ip('Subnet Mask','255.255.255.0',P(51,48),'The subnet mask.'),ip('Default Gateway','192.168.0.1',P(51,48),'The address of the router.'),
 {n:'MAC Address',in:1,info:'',p:P([51,54],[48,50]),opts:'Shown only',k:'network lan',what:'The fixed hardware address of the camera. It is different for every camera, so it is empty here.'},
 {n:'Initialize',v:['Execute','Cancel'],run:1,p:P([52,54],[48,50]),k:'factory reset default',opts:'Execute or Cancel',what:'Puts the camera back to the factory settings.'}];
return [{n:'CAMERA',p:P(34,37),what:'Scene, brightness and picture'+(u4?'.':', digital zoom and start position.'),l:CAMERA},{n:'SYSTEM',p:P(41,42),what:'Outputs, mounting, tally, remote number and microphones.',l:SYSTEM},
 ...(u4?[]:[{n:'AI',p:45,what:'Group framing: the camera frames the people by itself.',l:AIM}]),{n:'MAINTENANCE',p:P(50,47),what:'Language, version, network addresses and reset.',l:MAINTENANCE}]};
/* the list next to the practice menu */
window.UE5_TABS=u4=>UE5_MENU(u4).map(t=>({n:t.n=='AI'?'AI':t.n[0]+t.n.slice(1).toLowerCase(),p:t.p,what:t.what,items:t.l.filter(x=>!x.head).map(x=>({n:x.n,at:x.in?(i=>t.l.slice(0,i).reverse().find(y=>y.head)?.n)(t.l.indexOf(x)):'',what:x.what,p:x.p,k:x.k,go:t.n+'|'+x.n,warn:x.why||x.warn,opts:x.opts||x.v.join(', ')+'. Factory setting: '+x.d+'.'}))}));
