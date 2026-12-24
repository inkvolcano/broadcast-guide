// Every front panel menu of the AJA FS3, in our own words. Manual v1.1r1, p. 36 to 70 and 86 to 90.
// g: menu group. o: choices (a list or a function), d: default; no d = the manual gives none. r: [min, max, step], u: unit. t: ip, name, preset, factory, take, view.
// on: shown only when this is true (Hidden Menus), s: what to switch on for it. mem, fm, tm, cv: kept separately per input, frame rate, output format or conversion. k: tells two menus with the same number apart.
const FS_NAME='FS3',FS_SYS=['STATUS','REMOTE','CONFIG','PRESET','SYSTEM','VIDEO','AUDIO'],FS_VID=[],FS_AUD=[];
// the place under SYSTEM is empty on the panel
const FS_BTNS=[['STATUS','STATUS'],['CONFIG','CONFIG'],['SYSTEM','SYSTEM'],['VIDEO','VIDEO PROC'],['REMOTE','REMOTE'],['PRESET','PRESET'],0,['AUDIO','AUDIO PROC']].map(b=>b&&({k:b[0],t:b[1],g:b[0]}));
const OFFON=['Off','On'],ALARM=['Normal','Suppress'],N16=Array.from({length:16},(_,i)=>i+1);
const FAM=['59.94/23.98','50/25','24'];
// output formats: p. 47, with the rates of the specifications (p. 90)
const fsFormats=fam=>{const [sd,hi,all,lo]={'59.94/23.98':[['525i59.94'],['59.94'],['23.98','29.97','59.94'],['23.98','29.97']],'50/25':[['625i50'],['50'],['25','50'],['25']],'24':[[],[],['24'],['24']]}[fam];return ['Follow INPUT','Follow REF',...sd,...hi.map(r=>'720p'+r),...hi.map(r=>'1080i'+r),...lo.map(r=>'1080PsF'+r),...['1080p','2K1080p','UHD','4K1080p'].flatMap(n=>all.map(r=>n+r))]};
// largest H and V timing, table 4 on p. 48 and 49
const fsTiming=S=>{const m=/^(525i|625i|720p|1080i|1080PsF|1080p|2K1080p|UHD|4K1080p)([\d.]+)$/.exec(S.outFmt('VID1')||'');if(!m)return null;const R=+m[2];if(m[1]=='525i')return [857,262];if(m[1]=='625i')return [863,312];if(m[1]=='720p')return [R==50?1979:1649,375];return [R<24.5?2749:R==25||R==50?2639:2199,562]};
// contact actions, p. 39
const GPACTS=['No Action',...Array.from({length:10},(_,i)=>'PRESET '+(i+1)),'Freeze','SDI1 In','SDI2 In','SDI 1-2 DLink','Fiber1 In','Fiber2 In','Fbr 1-2 DLink','ARC Off','ARC LTBX','ARC H CP','ARC PLBX','ARC V CP','ARC 14x9','UC 4x3 PB','UC 14x9 PB','UC FLSCR','UC LB FUL','UC WDZM'];
// sound: menu name, name in the channel menus
const SND=[['SDI1','SDI 1'],['SDI2','SDI 2'],['Fiber1','Fiber 1'],['Fiber2','Fiber 2']];
const TONES=['Sig Gen 1KHz','Sig Gen 400Hz'],MAPCH=SND.flatMap(([a])=>N16.map(i=>`${a} Ch${i}`)),MAPO=[...MAPCH,'Mix Down L','Mix Down R',...TONES,'Mute'],MAPI=['Off',...MAPCH,...TONES],SRC=SND.map(a=>a[0]);
const afdOn=S=>S.get('VIDEO','24')=='Auto AFD'&&!!S.inFmt('VID1')&&!S.sd(S.inFmt('VID1'))&&S.sd(S.outFmt('VID1'));
const V=(id,n,p,q)=>({g:'VIDEO',id,n,p,...q}),Y=(id,n,p,q)=>({g:'SYSTEM',id,n,p,...q}),A=(id,n,p,q)=>({g:'AUDIO',id,n,p,...q}),YB=S=>S.get('VIDEO','16.0')!='Off',two=f=>[1,2].map(f);
const freeA=S=>S.get('AUDIO','21')=='Off',mixOn=S=>S.get('AUDIO','13.0')!='Off',seven=S=>S.get('AUDIO','13.0')=='7.1 Channel';
const FS_PARAMS=[
 // ---- REMOTE
 {g:'REMOTE',id:'1',n:'Remote Control',p:[37,38],o:['Local + Remote','Local Only','Remote Only'],d:'Local + Remote',w:'Who may change settings: the front panel, the web page or a remote panel, or both. The Remote light shows it: amber, green or red.',x:'You can always change this one on the front panel.'},
 {g:'REMOTE',id:'1.1',n:'Authentication',p:38,o:['Disabled','Login'],d:'Disabled',w:'Asks for a password on the web page. The first password is password; you change it on the web page.',x:'AJA says it gives only minimal protection.'},
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'2.'+i,n:`GPI IN ${i} Response`,fam:'gpi',p:[38,39],o:GPACTS,d:'No Action',w:`What happens when contact input ${i} closes: load a preset, freeze, choose an input or change the picture shape. An input or a freeze lasts until the contact opens.`,x:'A preset can change this setting too. Set it before you store the preset.'})),
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'3.'+i,n:`GPI ${i} OUT`,fam:'gpo',p:39,o:['No Action','Alarm','No Video','No Ref'],d:'No Action',w:`When contact output ${i} gives a signal: at an alarm, without input video, or without reference.`})),
 // ---- CONFIG
 {g:'CONFIG',id:'1',n:'System Name',p:40,t:'name',len:20,d:'aja-fs3',w:'Name of this unit on the network and in the screen saver, up to 20 characters. Letters, digits, hyphen, period and space.'},
 {g:'CONFIG',id:'2.1',n:'IP Config',p:40,o:['DHCP','Static Addr'],d:'DHCP',w:'Get a network address automatically, or set it yourself. If there is no DHCP server, the unit uses its fixed address.'},
 {g:'CONFIG',id:'2.2',n:'IP Address',p:[35,40],t:'ip',d:'192.168.0.2',w:'Network address. You can change it when IP Config is Static Addr.'},
 {g:'CONFIG',id:'2.3',n:'Subnet Mask',p:41,t:'ip',d:'255.255.255.0',w:'Subnet mask for the fixed address.'},
 {g:'CONFIG',id:'2.4',n:'Default Gateway',p:41,t:'ip',d:'192.168.0.1',w:'Address of the router. Without the right one, the web page cannot list other FS units.'},
 {g:'CONFIG',id:'3',n:'MAC Address',p:41,t:'view',w:'Shows the hardware address. You cannot change it.'},
 {g:'CONFIG',id:'4.0',n:'SNMP Enable',p:87,o:['Disabled','Enable 1','Enable Both'],d:'Disabled',w:'Sends alarm messages to a network monitoring system, at one or two addresses.'},
 ...two(i=>[{g:'CONFIG',id:'4.'+(i*2-1),n:'SNMP Trap Destination '+i,fam:'snmp',p:i==1?87:88,t:'ip',d:'192.168.0.3',on:S=>S.get('CONFIG','4.0')!='Disabled',s:[['4.0','Enable Both']],w:'Address that receives the alarm messages.'},{g:'CONFIG',id:'4.'+i*2,n:'SNMP Trap Port '+i,fam:'snmpp',p:88,r:[1,65535,1],nr:1,d:162,on:S=>S.get('CONFIG','4.0')!='Disabled',s:[['4.0','Enable Both']],w:'UDP port for the alarm messages. A change works at once. The manual gives no range; 1 to 65535 are the usual limits of a port number.'}]).flat(),
 {g:'CONFIG',id:'5',n:'Power Supply Alarm',p:[34,41,42],o:ALARM,d:'Normal',w:'Suppress it when you use only one power cord.'},
 {g:'CONFIG',id:'6',n:'Video Format Alarm',p:42,o:ALARM,d:'Normal',w:'Alarm when the input does not fit the output format. Light FMT ERR goes on anyway.'},
 {g:'CONFIG',id:'7',n:'Reference Alarm',p:42,o:ALARM,d:'Normal',w:'Alarm when the reference is missing or does not fit.'},
 {g:'CONFIG',id:'8',n:'Hidden Menus',p:42,o:['Hide Inactive','Show All'],d:'Hide Inactive',w:'Hides the menus that are not in use, or shows them all.'},
 {g:'CONFIG',id:'9',n:'Screen Saver',p:42,o:['On (AJA Logo)','Off','System Name'],d:'On (AJA Logo)',w:'What the display shows as screen saver.'},
 {g:'CONFIG',id:'10',n:'Display Intensity',p:42,r:[1,8,1],d:6,w:'Brightness of the display and the lights. 1 is dim, 8 is brightest.'},
 {g:'CONFIG',id:'11',n:'Fan Speed',p:43,r:[1,10,1],d:10,w:'Speed and noise of the fans. 1 is slow, 10 is fast. The unit can go faster by itself when it gets very hot.'},
 {g:'CONFIG',id:'12',n:'Serial Number',p:43,t:'view',w:'Shows the serial number.'},
 {g:'CONFIG',id:'13',n:'Software Version',p:43,t:'view',w:'Shows the software version.'},
 {g:'CONFIG',id:'14',n:'Reboot',p:43,t:'view',boot:1,w:'Restarts the unit: press and hold both knobs at the same time.',x:'A restart takes a couple of minutes.'},
 // ---- PRESET
 {g:'PRESET',id:'1',n:'Factory Preset',p:43,t:'factory',w:'Loads the factory values: push ADJUST. Network settings, user preferences and stored presets stay.'},
 ...Array.from({length:40},(_,i)=>({g:'PRESET',id:'1.'+(i+1),n:'Preset #'+(i+1),fam:'pre',p:[43,44],t:'preset',o:['Recall','Edit Name','Store'],w:'Turn ADJUST to Recall, Edit Name or Store, then push it. There are 40 presets.',x:'Loading a preset replaces your settings at once.'})),
 // ---- SYSTEM
 ...[['1','SDI1',44],['3','Fiber1',45]].map(([id,s,p])=>Y(id,s+' 3G Detect',p,{o:['Auto Detect','1080p50/60','Dual Stream'],d:'Auto Detect',w:'How a 3G signal on this input is read: one 1080p50/60 picture, or two separate pictures in one cable. Auto uses the ID inside the signal.'})),
 ...[['2','SDI2','SDI1'],['4','Fiber2','Fiber1']].map(([id,s,f])=>Y(id,s+' Input Protect',45,{o:['Normal','Dual Stream'],d:'Normal',w:`Normal keeps ${s} for its own connector. Dual Stream lets the second picture from ${f} take its place.`})),
 Y('5','Genlock Source',46,{o:['Reference','Input','Free run'],d:'Reference',w:'What the outputs are locked to: the Ref connector, the video input, or the clock of the unit itself.'}),
 Y('6','Output Frame Rates',46,{o:FAM,d:'59.94/23.98',w:'Frame rate family of the outputs. Each family remembers its own Video Output Format.',x:'The FS3 cannot convert from one family to another.'}),
 // ---- VIDEO PROC
 V('1','Input',46,{o:['SDI1','SDI2','SDI DualLink','Fiber1','Fiber2','Fiber DualLink'],d:'SDI1',w:'Which input the unit uses. Each input remembers its own Proc Amp and Color Corrector values. DualLink is one 1080p50/59.94 picture over two cables.'}),
 V('2','Video Output Format',47,{fm:1,o:S=>fsFormats(S.fam()),d:'Follow INPUT',w:'Size and frame rate of all outputs. UHD and 4K1080p are the 4K formats. You see only the formats that fit Output Frame Rates.'}),
 V('3','Output Scan Format',47,{o:['Quadrant','Interleave'],d:'Quadrant',w:'How a 4K picture is divided over the cables: in four quarters, or two samples in turn (2SI). With Interleave, light 2SI goes on.'}),
 V('4','Output Mode',47,{o:['Normal','Test Pattern'],d:'Normal',w:'Sends normal video or a test picture. Choose the picture in 21.'}),
 V('5','Loss of Input',48,{o:['Black','Freeze'],d:'Black',w:'What goes out when the input signal disappears: black, or the last good picture.'}),
 V('6.1','Output Timing H',[48,49],{tm:1,r:S=>[0,fsTiming(S)?.[0]??0,1],d:0,wrap:1,w:'Moves the output sideways against the reference, in pixels. Each output format remembers its own value.'}),
 V('6.2','Output Timing V',[48,49],{tm:1,r:S=>{const v=fsTiming(S)?.[1]??0;return [-v,v,1]},d:0,wrap:1,w:'Moves the output up or down against the reference, in lines, by half a frame at most.'}),
 V('6.3','Frame Delay',49,{r:[0,6,1],d:0,wrap:1,w:'Delays the output by whole frames, on top of the normal delay of the unit.'}),
 V('7','Background Fill',49,{o:['Black','Matte'],d:'Black',w:'What fills the part of the screen that the picture leaves empty.'}),
 V('8','Upconvert Mode',50,{o:['4x3 Pillar','14x9 Pillar','Full Screen','LB to Full','Wide Zoom'],d:'4x3 Pillar',w:'How an SD picture fills a wide screen: with bars at the sides, stretched or zoomed.'}),
 V('9','Sidebar Edge',50,{r:[0,128,1],d:0,w:'Makes the side bars wider and the picture in the middle narrower.'}),
 V('10.1','Cfg Hi Frm Rate Out',51,{o:['3G Lvl A','3G Lvl B-DL'],d:'3G Lvl A',w:'How 4K at 50 or 59.94 frames is sent: four cables of 3G, as level A or level B.'}),
 V('10.2','Cfg Lo Frm Rate Out',51,{o:['Quad 1.5G','Dual 3G'],d:'Quad 1.5G',w:'How 4K at 23.98 to 29.97 frames is sent: four cables of 1.5G, or two cables of 3G.',x:'With Dual 3G each picture needs two connectors, so you get six copies instead of three.'}),
 ...[['Luma',[0,100,1],50,'%','Brightness of the matte colour.',51],['Chroma',[0,100,1],50,'%','Strength of the matte colour.',51],['Hue',[0,359,1],0,'deg','Colour of the matte. 0 is red.',52]].map(([n,r,d,u,w,p],i)=>V('11.'+(i+1),'Matte '+n,p,{ns:1,r,d,u,w,wrap:i==2})),
 V('12.0','Proc Amp (YUV)',[35,52],{dn:'ProcAmp',o:OFFON,d:'Off',w:'Switches on the controls for gain, black, hue and saturation.'}),
 ...[['Gain',[0,1.5,.01],1,'',2,'Brightness of the whole picture. 0 is black, 1 is normal.'],['Black',[-20,20,.5],0,'IRE',1,'Black level.'],['Hue',[-179,180,1],0,'deg',0,'Turns all colours around the colour wheel.'],['Sat',[0,1.5,.01],1,'',2,'Strength of the colours. 0 is black and white, 1 is normal.']].map(([n,r,d,u,f,w],i)=>V('12.'+(i+1),'Proc Amp '+n,[35,52],{dn:'ProcAmp '+n,mem:1,on:S=>S.get('VIDEO','12.0')=='On',s:[['12.0','On']],r,d,u,f,w:w+' Each input remembers its own value.'})),
 V('13.0','Color Corrector (RGB)',53,{mem:1,o:OFFON,d:'Off',w:'Switches on separate gain, black and gamma for red, green and blue. Each input remembers its own values.'}),
 ...['Red','Green','Blue'].flatMap((c,i)=>[['Gain',[0,1.5,.01],1,'',2],['Black Level',[-20,20,.5],0,'IRE',1],['Gamma',[-1,1,.01],0,'',2]].map(([n,r,d,u,f],j)=>V('13.'+(i*3+j+1),`Color ${c} ${n}`,53,{mem:1,on:S=>S.get('VIDEO','13.0')=='On',s:[['13.0','On']],r,d,u,f,w:['Strength of this colour.','Black level of this colour.','Mid tones of this colour.'][j]}))),
 V('14.0','Custom Size/Pos',[53,54],{on:S=>!afdOn(S),o:OFFON,d:'Off',w:'Switches on your own size, position and crop. Each conversion mode remembers its own values.'}),
 ...[['Custom Size',[10,200,1],100,'%',0,'Size of the picture.'],['Custom Aspect',[-.5,.5,.001],0,'',3,'Makes the picture wider or narrower.'],['Custom H Position',[-100,100,1],0,'%',0,'Moves the picture left or right.'],['Custom V Position',[-100,100,1],0,'%',0,'Moves the picture up or down.'],...['Left','Right','Top','Bottom'].map(s=>[`Custom ${s} Crop`,[10,100,.1],100,'%',1,'Cuts off this side of the picture. 100% cuts nothing.'])].map(([n,r,d,u,f,w],i)=>V('14.'+(i+1),n,i>5?55:54,{fam:i>3?'crop':0,ns:1,cv:1,on:S=>!afdOn(S)&&S.get('VIDEO','14.0')=='On',s:[['14.0','On']],r,d,u,f,w})),
 V('15.0','Region of Interest',55,{on:S=>!afdOn(S),o:['Off','Setup','On Square','On Full'],d:'Off',w:'Uses only a part of the input picture. Setup shows the edges while you set them.',x:'On Full can distort the picture. The Custom Crop settings do not work with it.'}),
 ...['Left','Right','Top','Bottom'].map((s,i)=>V('15.'+(i+1),'ROI '+s,i?56:55,{fam:'roi',on:S=>!afdOn(S)&&S.get('VIDEO','15.0')!='Off',s:[['15.0','Setup']],r:[10,100,.1],d:100,u:'%',f:1,w:'This edge of the part you use.'})),
 V('16.0','Video Legalizer',56,{o:['Off','YUV','RGB'],d:'Off',w:'Clips signal levels that are too high or too low for broadcast.'}),
 V('16.1','Legalizer White Clip',56,{on:YB,s:[['16.0','YUV']],r:[80,120,.5],d:100,u:'IRE',f:1,w:'Highest white level.'}),
 V('16.2','Legalizer Black Clip',56,{on:YB,s:[['16.0','YUV']],r:[-10,20,.5],d:0,u:'IRE',f:1,w:'Lowest black level.'}),
 V('16.3','Legalizer Chroma Clip',56,{on:S=>S.get('VIDEO','16.0')=='YUV',s:[['16.0','YUV']],r:[60,140,.5],d:100,u:'%',f:1,w:'Highest colour level. Only with YUV.'}),
 V('17.1','AFD Out',57,{o:['OFF','Auto','>16:9','Full Frame','Pillarbox','Letterbox','14:9','4:3 Alt 14:9','16:9 Alt 14:9','16:9 Alt 4:3'],d:'OFF',w:'Adds a code to the output that tells other equipment how the picture fills the frame. Your own picture does not change.'}),
 V('17.2','AFD VANC Output Lines',57,{r:[9,42,1],d:10,w:'On which video line that code is placed.'}),
 V('18','Caption Xlator',[57,58],{o:['On','Off'],d:'Off',w:'Translates SD closed captions to HD when the unit converts the picture.'}),
 V('19','Input Scan Format',58,{o:['Auto','Progressive','Interlaced'],d:'Auto',w:'Tells the unit if the source is progressive or interlaced. Normally only needed when a 1080PsF25 source is read as interlaced.'}),
 V('20','SD Line 21 Blanking',[58,59],{o:['Blank','Pass','Auto blank'],d:'Blank',w:'Whether the SD caption line is removed from the picture before converting. Auto blank does it only when there are captions.'}),
 V('21','Test Pattern',59,{o:['75% Bars','Ramp','Flat Field','Black','100% Bars'],d:'75% Bars',w:'Which test picture. Switch it on with 4 Output Mode.'}),
 V('22','Freeze Output',59,{o:OFFON,d:'Off',w:'Holds the current picture on all outputs for as long as it is on.'}),
 V('23','Reverse Telecine',60,{o:['Off','Auto'],d:'Off',w:'Turns interlaced video that was made from film back into 23.98 progressive frames, without the repeated fields.',x:'Only for a 525i59.94 or 1080i59.94 input and a p23.98 or PsF23.98 output.'}),
 V('24','Downconvert Mode',[60,61,62],{o:['Crop','Anamorphic','14:9','Auto AFD','Letterbox'],d:'Crop',w:'How an HD picture fits an SD screen: cut off, squeezed or with bars. Auto AFD follows a code in the input signal.'}),
 V('25','SD Aspect Ratio Convert',[62,63],{o:['Off','Letterbox','H Crop','Pillarbox','V Crop','14:9'],d:'Off',w:'Changes the picture shape from SD to SD. It has no effect with other formats.'}),
 // ---- AUDIO PROC: level, phase and delay for each sound input
 ...SND.flatMap(([a,s],q)=>{const L=q*3+1,pg=p=>q?[p,65]:p,adj=i=>({on:S=>S.get('AUDIO',i+'.0')=='Adjust',s:[[i+'.0','Adjust']]});return [
  A(L+'.0',a+' Level',pg(63),{o:['Unity','Adjust'],d:'Unity',w:'Unity leaves all 16 channels of this input at normal level. Adjust opens a menu for each channel.'}),
  ...N16.map(i=>A(`${L}.${i}`,s+' Channel Levels',pg(64),{fam:'lv'+q,...adj(L),r:[-18,18,.5],d:0,u:'dB',f:1,w:`Level of channel ${i}.`,wf:'Level of one channel.'})),
  A(L+1+'.0',a+' Phase',pg(64),{o:['Unity','Adjust'],d:'Unity',w:'Unity leaves the phase normal. Adjust opens a menu for each channel.'}),
  ...N16.map(i=>A(`${L+1}.${i}`,s+' Channel Phase',pg(64),{fam:'ph'+q,...adj(L+1),o:['Normal','Invert'],d:'Normal',w:`Turns the phase of channel ${i} around.`,wf:'Turns the phase of one channel around.'})),
  A(L+2+'.0',a+' Delay',pg(64),{o:['Global','Channel Pair'],d:'Global',w:'One delay for the whole input, or one for each pair of channels.'}),
  A(L+2+'.1',s+' Delay Global',65,{k:'g',on:S=>S.get('AUDIO',L+2+'.0')=='Global',s:[[L+2+'.0','Global']],r:[-768,12288,1],smp:1,d:0,w:'Delay of all channels of this input, to match the picture.'}),
  ...N16.slice(0,8).map(i=>A(`${L+2}.${i}`,s+' Channel Pair Delay',65,{fam:'dl'+q,on:S=>S.get('AUDIO',L+2+'.0')=='Channel Pair',s:[[L+2+'.0','Channel Pair']],r:[-768,12288,1],smp:1,w:`Delay of channels ${i*2-1} and ${i*2}.`,wf:'Delay of one pair of channels.'}))]}),
 // surround to stereo
 A('13.0','Mix Down Mode',[65,66],{o:['Off','5.1 Channel','7.1 Channel'],d:'Off',w:'Mixes surround sound down to stereo. When it is on, more menus follow for the source and the levels.'}),
 A('13.1','Mix Down Input',66,{on:mixOn,s:[['13.0','7.1 Channel']],o:['SDI 1','SDI 2','Fiber 1','Fiber 2',...TONES,'Map'],d:'SDI 1',w:'Which source goes into the mixer. Map lets you choose a source for each mixer input.'}),
 ...['LF','RF','CTR','LR','RR','LS','RS'].map((c,i)=>A('13.'+(i+2),`Mix Down Input Mapping ${c}`,67,{fam:'mm',on:S=>mixOn(S)&&S.get('AUDIO','13.1')=='Map'&&(i<5||seven(S)),s:[['13.0','7.1 Channel'],['13.1','Map']],o:MAPI,d:'Off',w:'Which sound channel goes to this mixer input. Only with Map.'})),
 ...['LF','RF','CTR','LR','RR','LS','RS'].map((c,i)=>A('13.'+(i+9),`Mix Down Input Level ${c}`,67,{fam:'ml',on:S=>mixOn(S)&&(i<5||seven(S)),s:[['13.0','7.1 Channel']],r:[-18,18,.5],d:i<2?0:-3,u:'dB',f:1,w:'How loud this channel is in the stereo mix.'})),
 ...['Lft','Rt'].map((c,i)=>A('13.'+(i+16),`Mix Down Output ${c} Level`,67,{fam:'mo',on:mixOn,s:[['13.0','7.1 Channel']],r:[-18,18,.5],d:0,u:'dB',f:1,w:'Level of the stereo mix.'})),
 A('15','Mix Down Reset',67,{t:'take',o:['Choose Mixer','MIX DOWN'],w:'Sets the levels of the mixer back to the factory values: turn ADJUST, push it, and push it again.'}),
 A('16','Embedded Audio Out',67,{o:['On','Mute','Off'],w:'Puts the sound in the SDI and Fiber outputs, puts silence in them, or leaves it out.'}),
 // sound outputs: four groups of 16 channels
 ...[1,2,3,4].flatMap(q=>{const i=16+q;return [A(i+'.0',`SDI${q} Audio Output`,q==1?[67,68,69]:[69,70],{on:freeA,s:[['21','Off']],o:[...SRC,'Mix Down L:R',...TONES,'Mute','Map'],d:SRC[q-1],w:`Which sound goes to sound group SDI${q}, 16 channels. Map lets you choose a source for each channel.`,x:'SDI1 to SDI4 are sound groups inside the output signal, not the connectors on the back.'}),
  ...N16.map(j=>A(`${i}.${j}`,`SDI${q} Output Ch ${j}`,69,{fam:'map'+q,on:S=>freeA(S)&&S.get('AUDIO',i+'.0')=='Map',s:[['21','Off'],[i+'.0','Map']],o:MAPO,d:`${SRC[q-1]} Ch${j}`,w:'Source for this channel of the output.'}))]}),
 A('21','Global Audio Output',70,{o:['Off',...SRC,...TONES,'Mute','Mix Down L:R'],d:'Off',w:'Sends one source to every sound output at once. Off lets each output have its own source.',x:'When it is on, menus 17 to 20 are hidden.'}),
 A('22','Reset Mapped Output',70,{t:'take',o:['Choose a Map',...SRC,'All'],w:'Sets the channel map of an output back to the factory routing. Turn ADJUST to an output, then push it.'})
];
// menus in the order of their numbers
{const n=p=>p.id.split('.').map(Number);FS_PARAMS.sort((a,b)=>FS_SYS.indexOf(a.g)-FS_SYS.indexOf(b.g)||n(a)[0]-n(b)[0]||(n(a)[1]||0)-(n(b)[1]||0))}
