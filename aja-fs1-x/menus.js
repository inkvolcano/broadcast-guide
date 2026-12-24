// Every front panel menu of the AJA FS1-X, in our own words. Manual v1.1r4, p. 48 to 90 and 109 to 111.
// g: menu group. o: choices (a list or a function), d: default; no d = the manual gives none. r: [min, max, step], u: unit. t: ip, name, preset, factory, take, view.
// on: shown only when this is true (Hidden Menus), s: what to switch on for it. mem, fm, tm, cv: kept separately per input, frame rate, output format or conversion. k: tells two menus with the same number apart.
const FS_NAME='FS1-X',FS_SYS=['STATUS','REMOTE','CONFIG','PRESET','SYSTEM','VIDEO','VOUT','AUDIO','AOUT'],FS_VID=[],FS_AUD=[];
// the place under SYSTEM is empty on the panel
const FS_BTNS=[['STATUS','STATUS'],['CONFIG','CONFIG'],['SYSTEM','SYSTEM'],['VIDEO','VIDEO PROC'],['AUDIO','AUDIO PROC'],['REMOTE','REMOTE'],['PRESET','PRESET'],0,['VOUT','VIDEO OUTPUT'],['AOUT','AUDIO OUTPUT']].map(b=>b&&({k:b[0],t:b[1],g:b[0]}));
const OFFON=['Off','On'],ALARM=['Normal','Suppress'],VIDS=['Vid 1','Vid 2'],N16=Array.from({length:16},(_,i)=>i+1),PAIR=N16.slice(0,8).map(i=>`${i*2-1}/${i*2}`);
const FAM=['59.94/23.98','50/25','24'];
// output formats: p. 65, with the rates of the specifications (p. 112)
const fsFormats=fam=>{const [sd,hi,all,lo]={'59.94/23.98':[['525i59.94'],['59.94'],['23.98','29.97','59.94'],['23.98','29.97']],'50/25':[['625i50'],['50'],['25','50'],['25']],'24':[[],[],['24'],['24']]}[fam];return ['Follow INPUT','Follow REF',...sd,...hi.map(r=>'720p'+r),...hi.map(r=>'1080i'+r),...lo.map(r=>'1080PsF'+r),...all.map(r=>'1080p'+r),...all.map(r=>'2K1080p'+r)]};
// largest H and V timing, table 6 on p. 66
const fsTiming=(S,c)=>{const m=/^(525|625|720|1080|2K1080)(p|PsF|i)([\d.]+)$/.exec(S.outFmt(c)||'');if(!m)return null;const R=+m[3];if(m[1]=='525')return [857,262];if(m[1]=='625')return [863,312];if(m[1]=='720')return R==50?[1979,375]:[1649,375];return [R<24.5?2749:R==25||R==50?2639:2199,562]};
const GIN=['Freeze','SDI1 In','SDI2 In','SDI DLink','Fiber1 In','Fiber2 In','Fbr DLink','HDMI In','Cmpst In','Cmpnt In'],GCV=['ARC Off','ARC LTBX','ARC H CP','ARC PLBX','ARC V CP','ARC 14x9','DC Crop','DC ANA','DC 14x9','DC Auto AFD','DC LTBX','DC Custom','UC 4x3 PB','UC 14x9 PB','UC FLSCR','UC LB FUL','UC WDZM','UC Custom'];
const GPACTS=['No Action',...Array.from({length:10},(_,i)=>'PRESET '+(i+1)),...[...GIN,...GCV].map(a=>'Vid1 '+a),...GIN.map(a=>'Vid2 '+a)];
// sound: menu name, output name, channels
const SND=[['SDI1','SDI 1','SDI1',16],['SDI2','SDI 2','SDI2',16],['Fiber1','Fiber 1','Fiber1',16],['Fiber2','Fiber 2','Fiber2',16],['AES','AES','AES/EBU',16],['MADI BNC','MADI BNC','MADI BNC',64],['MADI Fiber','MADI Fiber','MADI Fiber',64],['HDMI','HDMI','HDMI',8],['Analog','Analog','Analog',8]];
const TONES=['Sig Gen 1KHz','Sig Gen 400Hz'],MAPCH=[...SND.flatMap(([a,,,n])=>Array.from({length:n},(_,i)=>`${a} Ch${i+1}`))],MAPO=[...MAPCH,'Mix Down Ch1','Mix Down Ch2',...TONES,'Mute'],MAPI=['Off',...MAPCH,...TONES];
const afdOn=S=>S.get('VIDEO','8')=='Auto AFD'&&!!S.inFmt('VID1')&&!S.sd(S.inFmt('VID1'))&&S.sd(S.outFmt('VID1'));
const V=(id,n,p,q)=>({g:'VIDEO',id,n,p,...q}),Y=(id,n,p,q)=>({g:'SYSTEM',id,n,p,...q}),YB=S=>S.get('VIDEO','16.0')!='Off',two=(f)=>[1,2].map(f);
const FS_PARAMS=[
 // ---- REMOTE
 {g:'REMOTE',id:'1',n:'Remote Control',p:51,o:['Local + Remote','Local Only','Remote Only'],d:'Local + Remote',w:'Who may change settings: the front panel, the web page or a remote panel, or both. The Remote light shows it: amber, green or red.',x:'You can change this only on the front panel.'},
 {g:'REMOTE',id:'1.1',n:'Authentication',p:[51,52],o:['Disabled','Login'],d:'Disabled',w:'Asks for a password on the web page.',x:'AJA says it gives only minimal protection.'},
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'2.'+i,n:`GPI IN ${i} Response`,fam:'gpi',p:[52,53,54],o:GPACTS,d:'No Action',w:`What happens when contact input ${i} closes: load a preset, freeze, choose an input or change the picture shape. An input or a freeze lasts until the contact opens.`,x:'A preset can change this setting too. Set it before you store the preset.'})),
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'3.'+i,n:`GPI ${i} OUT`,fam:'gpo',p:54,o:['No Action','Alarm','No Video 1','No Video 2','No Ref'],d:'No Action',w:`When contact output ${i} gives a signal: at an alarm, without input video, or without reference.`})),
 // ---- CONFIG
 {g:'CONFIG',id:'1',n:'System Name',p:54,t:'name',len:20,d:'aja-fs1-x',w:'Name of this unit on the network, up to 20 characters. Letters, digits, hyphen, period and space.'},
 {g:'CONFIG',id:'2.1',n:'IP Config',p:55,o:['DHCP','Static Addr'],d:'DHCP',w:'Get a network address automatically, or set it yourself. If there is no DHCP server, the unit uses its fixed address.'},
 {g:'CONFIG',id:'2.2',n:'IP Address',p:[47,55],t:'ip',d:'192.168.0.2',w:'Network address. You can change it when IP Config is Static Addr.'},
 {g:'CONFIG',id:'2.3',n:'Subnet Mask',p:55,t:'ip',d:'255.255.255.0',w:'Subnet mask for the fixed address.'},
 {g:'CONFIG',id:'2.4',n:'Default Gateway',p:55,t:'ip',d:'192.168.0.1',w:'Address of the router. Without the right one, the web page cannot list other FS1-X units.'},
 {g:'CONFIG',id:'3',n:'MAC Address',p:56,t:'view',w:'Shows the hardware address. You cannot change it.'},
 {g:'CONFIG',id:'4.0',n:'SNMP Enable',p:111,o:['Disabled','Enable 1','Enable Both'],d:'Disabled',w:'Sends alarm messages to a network monitoring system, at one or two addresses.'},
 ...two(i=>[{g:'CONFIG',id:'4.'+(i*2-1),n:'SNMP Trap Destination '+i,fam:'snmp',p:111,t:'ip',d:'192.168.0.3',on:S=>S.get('CONFIG','4.0')!='Disabled',s:[['4.0','Enable Both']],w:'Address that receives the alarm messages.'},{g:'CONFIG',id:'4.'+i*2,n:'SNMP Trap Port '+i,fam:'snmpp',p:111,r:[1,65535,1],nr:1,d:162,on:S=>S.get('CONFIG','4.0')!='Disabled',s:[['4.0','Enable Both']],w:'UDP port for the alarm messages. A change works at once. The manual gives no range; 1 to 65535 are the usual limits of a port number.'}]).flat(),
 {g:'CONFIG',id:'5',n:'Power Supply Alarm',p:[46,56],o:ALARM,d:'Normal',w:'Suppress it when you use only one power cord.'},
 ...two(i=>({g:'CONFIG',id:'6.'+i,n:`Vid${i} Format Alarm`,fam:'vfa',p:56,o:ALARM,d:'Normal',w:'Alarm when the input of this processor does not fit its output format. Light FMT ERR goes on anyway.'})),
 {g:'CONFIG',id:'7',n:'Reference Alarm',p:57,o:ALARM,d:'Normal',w:'Alarm when the reference is missing or does not fit.'},
 {g:'CONFIG',id:'8',n:'Hidden Menus',p:57,o:['Hide Inactive','Show All'],d:'Hide Inactive',w:'Hides the menus that are not in use, or shows them all.'},
 {g:'CONFIG',id:'9',n:'Screen Saver',p:57,o:['On (AJA Logo)','System Name'],d:'On (AJA Logo)',w:'What the display shows as screen saver.'},
 {g:'CONFIG',id:'10',n:'Display Intensity',p:57,r:[1,8,1],d:6,w:'Brightness of the display and the lights. 1 is dim, 8 is brightest.'},
 {g:'CONFIG',id:'11',n:'Fan Speed',p:57,r:[1,10,1],d:10,w:'Speed and noise of the fans. 1 is slow, 10 is fast. The unit can go faster by itself when it gets very hot.'},
 {g:'CONFIG',id:'12',n:'Serial Number',p:57,t:'view',w:'Shows the serial number.'},
 {g:'CONFIG',id:'13',n:'Software Version',p:57,t:'view',w:'Shows the software version.'},
 {g:'CONFIG',id:'14',n:'Reboot',p:57,t:'view',boot:1,w:'Restarts the unit: press and hold both knobs at the same time.',x:'A restart takes a couple of minutes.'},
 // ---- PRESET
 {g:'PRESET',id:'1',n:'Factory Preset',p:58,t:'factory',w:'Loads the factory values: push ADJUST. Network settings, user preferences and stored presets stay.'},
 ...Array.from({length:40},(_,i)=>({g:'PRESET',id:'1.'+(i+1),n:'Preset #'+(i+1),fam:'pre',p:58,t:'preset',o:['Recall','Edit Name','Store'],w:'Turn ADJUST to Recall, Edit Name or Store, then push it. There are 40 presets.',x:'Loading a preset replaces your settings at once.'})),
 // ---- SYSTEM
 Y('1','Analog In Format',59,{o:['SMPTE YPbPr','Beta YPbPr','Composite'],d:'SMPTE YPbPr',w:'Which analog input is used, and its type of signal. The two YPbPr choices use the three Component connectors, Composite uses the Composite connector.',x:'You cannot use Component and Composite at the same time.'}),
 Y('2','Component Out Format',59,{o:['SMPTE YPbPr','Beta YPbPr','RGB'],d:'SMPTE YPbPr',w:'Type of signal on the Component outputs.'}),
 Y('3','Analog Audio Std',59,{o:['+24 dBu','+18 dBu','+15 dBu','+12 dBu'],d:'+24 dBu',w:'Analog sound level that equals digital full scale (0 dBFS), for inputs and outputs.'}),
 ...[['4','SDI1',[59,60]],['6','Fiber1',61]].map(([id,s,p])=>Y(id,s+' 3G Detect',p,{o:['Auto Detect','1080p50/60','Dual Stream'],d:'Auto Detect',w:'How a 3G signal on this input is read: one 1080p50/60 picture, or two separate HD pictures in one cable. Auto uses the ID inside the signal.'})),
 ...[['5','SDI2','SDI1',[60,61]],['7','Fiber2','Fiber1',61]].map(([id,s,f,p])=>Y(id,s+' Input Protect',p,{o:['Normal','Dual Stream'],d:'Normal',w:`Normal keeps ${s} for its own connector. Dual Stream lets the second picture from ${f} take its place.`})),
 Y('8','Genlock Source',61,{o:['Reference','Vid 1 Input','Free run'],d:'Reference',w:'What the outputs are locked to: the Ref connector, the input of processor 1, or the clock of the unit itself.',x:'A computer signal on HDMI cannot be the reference.'}),
 Y('9','Output Frame Rates',61,{o:FAM,d:'59.94/23.98',w:'Frame rate family of the outputs. Each family remembers its own Output Format.'}),
 Y('10','FRC Enable',[42,61,62],{frc:1,on:S=>S.sig.frc,o:['Enable','Disable'],d:'Enable',w:'Frame Rate Converter, for smooth conversion between frame rate families. Enable uses processor 1 only. Disable gives you both processors, and frames are dropped or repeated instead.',x:'Only in units with this factory option. AJA no longer sells it.'}),
 Y('11','NTSC Standard',62,{o:['NTSC','NTSC Japan','PAL M'],d:'NTSC',w:'NTSC for North America or Japan, or PAL-M for Brazil. It counts for input and output.',x:'Works only with Output Frame Rates 59.94/23.98.'}),
 Y('12','Composite Downconv',62,{o:['Crop','Anamorphic','14x9','Auto AFD','Letterbox'],d:'Crop',w:'How an HD picture is fitted on the Composite output, which is always SD.',x:'This adds one frame of delay on that output.'}),
 Y('13','HDMI RGB Range',[62,63],{o:['Full','SMPTE'],d:'Full',w:'Range of the HDMI output: 0 to 255, or 16 to 235.'}),
 Y('14.0','AES/EBU SRC Mode',63,{o:['Auto','Manual'],d:'Auto',w:'Sample rate conversion of the AES inputs. Auto converts normal sound and leaves compressed sound alone. Manual opens a menu for each pair.'}),
 ...PAIR.map((q,i)=>Y('14.'+(i+1),'AES/EBU SRC '+q,63,{fam:'src',on:S=>S.get('SYSTEM','14.0')=='Manual',s:[['14.0','Manual']],o:['On','Bypass'],d:'On',w:'Sample rate conversion for this pair of channels. Bypass leaves compressed sound, such as Dolby, untouched.'})),
 ...[['BNC',''],['Fiber','f']].map(([n,k])=>Y('15.1',`MADI ${n} Out`,64,{k,o:['64ch','56ch'],d:'64ch',w:'Number of sound channels on this MADI output. With 56, channels 57 to 64 are dropped.',...(k?{x:'The manual prints number 15.1 for both MADI menus.'}:{})})),
 // ---- VIDEO PROC
 ...two(i=>V('1.'+i,`Video ${i} Input`,i==1?64:65,{o:['SDI1','SDI2','SDI DualLink','Fiber1','Fiber2','Fiber DualLink','HDMI','Analog'],d:'SDI1',w:`Which input video processor ${i} uses.`+(i==1?' Each input remembers its own Proc Amp and Color Corrector values.':' It can be the same input as processor 1.')})),
 V('2','Output Format',65,{fm:1,o:S=>fsFormats(S.fam()),d:'Follow INPUT',w:'Size and frame rate of the output of processor 1. You see only the formats that fit Output Frame Rates.',x:'Processor 2 always sends out the format of its own input.'}),
 V('3','Video 1 Output Mode',65,{o:['Normal','Test Pattern'],d:'Normal',w:'Sends normal video or a test picture. Choose the picture in 21.'}),
 ...two(i=>V('4.'+i,`Video ${i} Loss of Input`,65,{fam:'loss',o:['Black','Freeze'],d:'Black',w:'What goes out when the input signal disappears: black, or the last good picture.'})),
 ...two(i=>[V('5.'+(i*3-2),`Video ${i} Output Timing H`,i==1?66:67,{fam:'th',tm:i,r:S=>[0,fsTiming(S,'VID'+i)?.[0]??0,1],d:0,wrap:1,w:'Moves the output sideways against the reference, in pixels. Each output format remembers its own value.'}),V('5.'+(i*3-1),`Video ${i} Output Timing V`,67,{fam:'tv',tm:i,r:S=>{const v=fsTiming(S,'VID'+i)?.[1]??0;return [-v,v,1]},d:0,wrap:1,w:'Moves the output up or down against the reference, in lines, by half a frame at most.'}),V('5.'+i*3,`Video ${i} Frame Delay`,67,{fam:'td',r:[0,6,1],d:0,wrap:1,w:'Delays the output by whole frames.'})]).flat(),
 V('6','Background Fill',67,{o:S=>['Black',...(S.oneCh()?[]:['Video 2']),'Matte'],d:'Black',w:'What fills the part of the screen that the picture leaves empty.',x:'Video 2 is there only when the unit works with two processors.'}),
 V('7','Upconvert Mode',68,{o:['4x3 Pillar','14x9 Pillar','Full Screen','LB to Full','Wide Zoom'],d:'4x3 Pillar',w:'How an SD picture fills an HD screen: with bars at the sides, stretched or zoomed.'}),
 V('8','Downconvert Mode',[69,70],{o:['Crop','Anamorphic','14:9','Auto AFD','Letterbox'],d:'Crop',w:'How an HD picture fits an SD screen: cut off, squeezed or with bars. Auto AFD follows a code in the input signal.'}),
 V('9','SD Aspect Ratio Convert',[70,71],{o:['Off','Letterbox','H Crop','Pillarbox','V Crop','14:9'],d:'Off',w:'Changes the picture shape from SD to SD. It has no effect with other formats.'}),
 V('10','Sidebar Edge',71,{r:[0,128,1],d:0,w:'Makes the side bars wider and the picture in the middle narrower.'}),
 ...[['Luma',[0,100,1],50,'%','Brightness of the matte colour.'],['Chroma',[0,100,1],50,'%','Strength of the matte colour.'],['Hue',[0,359,1],0,'deg','Colour of the matte. 0 is red.']].map(([n,r,d,u,w],i)=>V('11.'+(i+1),'Matte '+n,72,{ns:1,r,d,u,w,wrap:i==2})),
 V('12.0','Proc Amp (YUV)',[46,72],{dn:'ProcAmp',o:OFFON,d:'Off',w:'Switches on the controls for gain, black, hue and saturation.'}),
 ...[['Gain',[0,1.5,.01],1,'',2,'Brightness of the whole picture. 0 is black, 1 is normal.'],['Black',[-20,20,.5],0,'IRE',1,'Black level.'],['Hue',[-179,180,1],0,'deg',0,'Turns all colours around the colour wheel.'],['Sat',[0,1.5,.01],1,'',2,'Strength of the colours. 0 is black and white, 1 is normal.']].map(([n,r,d,u,f,w],i)=>V('12.'+(i+1),'Proc Amp '+n,i==3?73:[46,72],{dn:'ProcAmp '+n,mem:1,on:S=>S.get('VIDEO','12.0')=='On',s:[['12.0','On']],r,d,u,f,w:w+' Each input remembers its own value.'})),
 V('13.0','Color Corrector (RGB)',73,{mem:1,o:OFFON,d:'Off',w:'Switches on separate gain, black and gamma for red, green and blue. Each input remembers its own values.'}),
 ...['Red','Green','Blue'].flatMap((c,i)=>[['Gain',[0,1.5,.01],1,'',2],['Black Level',[-20,20,.5],0,'IRE',1],['Gamma',[-1,1,.01],0,'',2]].map(([n,r,d,u,f],j)=>V('13.'+(i*3+j+1),`Color ${c} ${n}`,73,{mem:1,on:S=>S.get('VIDEO','13.0')=='On',s:[['13.0','On']],r,d,u,f,w:['Strength of this colour.','Black level of this colour.','Mid tones of this colour.'][j]}))),
 V('14.0','Custom Size/Pos',[73,74],{on:S=>!afdOn(S),o:OFFON,d:'Off',w:'Switches on your own size, position and crop. Each conversion mode remembers its own values.'}),
 ...[['Custom Size',[10,200,1],100,'%',0,'Size of the picture.'],['Custom Aspect',[-.5,.5,.001],0,'',3,'Makes the picture wider or narrower.'],['Custom H Position',[-100,100,1],0,'%',0,'Moves the picture left or right.'],['Custom V Position',[-100,100,1],0,'%',0,'Moves the picture up or down.'],...['Left','Right','Top','Bottom'].map(s=>[`Custom ${s} Crop`,[10,100,.1],100,'%',1,'Cuts off this side of the picture. 100% cuts nothing.'])].map(([n,r,d,u,f,w],i)=>V('14.'+(i+1),n,74,{fam:i>3?'crop':0,ns:1,cv:1,on:S=>!afdOn(S)&&S.get('VIDEO','14.0')=='On',s:[['14.0','On']],r,d,u,f,w})),
 V('15.0','Region of Interest',75,{on:S=>!afdOn(S),o:['Off','Setup','On Square','On Full'],d:'Off',w:'Uses only a part of the input picture. Setup shows the edges while you set them.',x:'On Full can distort the picture. The Custom Crop settings do not work with it.'}),
 ...['Left','Right','Top','Bottom'].map((s,i)=>V('15.'+(i+1),'ROI '+s,75,{fam:'roi',on:S=>!afdOn(S)&&S.get('VIDEO','15.0')!='Off',s:[['15.0','Setup']],r:[10,100,.1],d:100,u:'%',f:1,w:'This edge of the part you use.'})),
 V('16.0','Video Legalizer',76,{o:['Off','YUV','RGB'],d:'Off',w:'Clips signal levels that are too high or too low for broadcast.'}),
 V('16.1','Legalizer White Clip',76,{on:YB,s:[['16.0','YUV']],r:[80,120,.5],d:100,u:'IRE',f:1,w:'Highest white level.'}),
 V('16.2','Legalizer Black Clip',76,{on:YB,s:[['16.0','YUV']],r:[-10,20,.5],d:0,u:'IRE',f:1,w:'Lowest black level.'}),
 V('16.3','Legalizer Chroma Clip',76,{on:S=>S.get('VIDEO','16.0')=='YUV',s:[['16.0','YUV']],r:[60,140,.5],d:100,u:'%',f:1,w:'Highest colour level. Only with YUV.'}),
 V('17.1','AFD Out',77,{o:['OFF','Auto','>16:9','Full Frame','Pillarbox','Letterbox','14:9','4:3 Alt 14:9','16:9 Alt 14:9','16:9 Alt 4:3'],d:'OFF',w:'Adds a code to the HD output that tells other equipment how the picture fills the frame. Your own picture does not change.'}),
 V('17.2','AFD VANC Output Lines',77,{r:[9,42,1],d:10,w:'On which video line that code is placed.'}),
 V('17.3','Downcvt AFD Dflt',78,{o:['Hold Last','Crop','Anamorphic','14:9','Letterbox'],d:'Hold Last',w:'What to do when Downconvert Mode is Auto AFD but the input has no code.'}),
 V('18','Caption Xlator',[78,79],{o:['On','Off'],d:'Off',w:'Translates closed captions between SD and HD when the unit converts the picture.'}),
 ...two(i=>V('19.'+i,`Video ${i} Input Scan Format`,79,{fam:'scan',o:['Auto','Progressive','Interlaced'],d:'Auto',w:'Tells the unit if the source is progressive or interlaced. Normally only needed when a 1080PsF25 source is read as interlaced.'})),
 V('20','SD Line 21 Blanking',[79,80],{o:['Blank','Pass','Auto blank'],d:'Blank',w:'Whether the SD caption line is removed from the picture before converting. Auto blank does it only when there are captions.'}),
 V('21','Video 1 Test Pattern',80,{o:['75% Bars','Ramp','Multiburst','Flat Field','Black','100% Bars'],d:'75% Bars',w:'Which test picture. Switch it on with 3 Video 1 Output Mode.'}),
 ...two(i=>V('22.'+i,`Video ${i} Freeze Output`,80,{fam:'frz',o:OFFON,d:'Off',w:'Holds the current picture on the output for as long as it is on.'})),
 V('23','Reverse Telecine',[80,81],{o:['Off','Auto'],d:'Off',w:'Turns interlaced video that was made from film back into 23.98 progressive frames, without the repeated fields.',x:'Only for a 525i59.94 or 1080i59.94 input and a 23.98 output, and with the FRC off or not installed.'}),
 // ---- VIDEO OUTPUT
 ...[['1.1','SDI1',81],['1.2','SDI2',81],['2.1','Fiber1',82],['2.2','Fiber2',82]].map(([id,s,p])=>({g:'VOUT',id,n:s+' Video Out',p,o:VIDS,d:'Vid '+id[2],w:'Which video processor goes to this output.'})),
 {g:'VOUT',id:'3',n:'HDMI Video Out',p:82,o:VIDS,d:'Vid 1',w:'Which video processor goes to the HDMI output.'},
 {g:'VOUT',id:'4',n:'Analog',p:82,o:VIDS,d:'Vid 1',w:'Which video processor goes to the Component and Composite outputs. Composite always gives SD.'},
 ...[['5.1','SDI1',82,1],['5.2','SDI2',82],['6.1','Fiber1',83,1],['6.2','Fiber2',83]].map(([id,s,p,d])=>({g:'VOUT',id,n:s+' 3G Config',p,o:['3 Gb-Level A','3 Gb-Level B',...(d?['1.5 Gb Dual Link']:[])],d:'3 Gb-Level A',w:'How 1080p50/59.94 is sent: in one cable, as level A or B'+(d?', or over two cables.':'.'),...(d?{}:{x:'Ignored when the first output is set to Dual Link.'})})),
 // ---- AUDIO PROC: level, phase and delay for each sound input
 ...SND.flatMap(([a,s,,n],q)=>{const L=q*3+1,p=q?q<7?85:86:0,N=Array.from({length:n},(_,i)=>i+1),A=(id,n,p,o)=>({g:'AUDIO',id,n,p,...o}),adj=i=>({on:S=>S.get('AUDIO',i+'.0')=='Adjust',s:[[i+'.0','Adjust']]});return [
  A(L+'.0',a+' Level',p?[83,p]:83,{o:['Unity','Adjust'],d:'Unity',w:`Unity leaves all ${n} channels of this input at normal level. Adjust opens a menu for each channel.`}),
  ...N.map(i=>A(`${L}.${i}`,s+' Channel Levels',p?[83,p]:83,{fam:'lv'+q,...adj(L),r:[-18,18,.5],d:0,u:'dB',f:1,w:`Level of channel ${i}.`,wf:'Level of one channel.'})),
  A(L+1+'.0',a+' Phase',p?[84,p]:84,{o:['Unity','Adjust'],d:'Unity',w:'Unity leaves the phase normal. Adjust opens a menu for each channel.'}),
  ...N.map(i=>A(`${L+1}.${i}`,s+' Channel Phase',p?[84,p]:84,{fam:'ph'+q,...adj(L+1),o:['Normal','Invert'],d:'Normal',w:`Turns the phase of channel ${i} around.`,wf:'Turns the phase of one channel around.'})),
  A(L+2+'.0',a+' Delay',p?[84,p]:84,{o:['Global','Channel Pair'],d:'Global',w:'One delay for the whole input, or one for each pair of channels.'}),
  A(L+2+'.1',s+' Delay Global',p?[84,p]:84,{k:'g',on:S=>S.get('AUDIO',L+2+'.0')=='Global',s:[[L+2+'.0','Global']],r:[-768,12288,1],smp:1,d:0,w:'Delay of all channels of this input, to match the picture.'}),
  ...N.slice(0,n/2).map(i=>A(`${L+2}.${i}`,s+' Channel Pair Delay',85,{fam:'dl'+q,on:S=>S.get('AUDIO',L+2+'.0')=='Channel Pair',s:[[L+2+'.0','Channel Pair']],r:[-768,12288,1],smp:1,...(q?{}:{}),w:`Delay of channels ${i*2-1} and ${i*2}.`,wf:'Delay of one pair of channels.'}))]}),
 // two mixers, surround to stereo
 ...[28,29].flatMap((b,m)=>{const M=`Mix Down ${m+1}`,on=S=>S.get('AUDIO',b+'.0')!='Off',A=(id,n,p,o)=>({g:'AUDIO',id:b+'.'+id,n,p,on,s:[[b+'.0','7.1 Channel']],...o}),pg=p=>m?[p,87]:p;return [
  {g:'AUDIO',id:b+'.0',n:M+' Mode',p:m?[86,87]:86,o:['Off','5.1 Channel','7.1 Channel'],d:'Off',w:'Mixes surround sound down to stereo. When it is on, more menus follow for the source and the levels.'},
  A('1',M+' Input',87,{o:['SDI 1','SDI 2','Fiber 1','Fiber 2','AES/EBU','MADI BNC','MADI Fiber','HDMI','Analog',...TONES,'Map'],d:'SDI 1',w:'Which source goes into the mixer. Map lets you choose a source for each mixer input.'}),
  ...['LF','RF','CTR','LR','RR','LS','RS'].map((c,i)=>A(i+2,`${M} Input Mapping ${c}`,87,{fam:'mm'+b,on:S=>on(S)&&S.get('AUDIO',b+'.1')=='Map'&&(i<5||S.get('AUDIO',b+'.0')=='7.1 Channel'),s:[[b+'.0','7.1 Channel'],[b+'.1','Map']],o:MAPI,d:'Off',w:'Which sound channel goes to this mixer input. Only with Map.'})),
  ...['LF','RF','CTR','LR','RR','LS','RS'].map((c,i)=>A(i+9,`${M} Input Level ${c}`,87,{fam:'ml'+b,on:S=>on(S)&&(i<5||S.get('AUDIO',b+'.0')=='7.1 Channel'),r:[-18,18,.5],d:i<2?0:-3,u:'dB',f:1,w:'How loud this channel is in the stereo mix.'})),
  ...['Lft','Rt'].map((c,i)=>A(i+16,`${M} Output ${c} Level`,87,{fam:'mo'+b,r:[-18,18,.5],d:0,u:'dB',f:1,w:'Level of the stereo mix.'}))]}),
 {g:'AUDIO',id:'30.0',n:'Mix Down Reset',p:88,t:'take',o:['Mix Down 1','Mix Down 2'],w:'Sets the levels of a mixer back to the factory values.'},
 {g:'AUDIO',id:'34',n:'Embedded Audio Out',p:88,o:['On','Mute','Off'],w:'Puts the sound in the SDI and Fiber outputs, puts silence in them, or leaves it out. It counts for both video processors.'},
 // ---- AUDIO OUTPUT
 ...SND.flatMap(([a,,s,n],q)=>{const free=S=>S.get('AOUT','11')=='Off',i=q+1;return [{g:'AOUT',id:i+'.0',n:s+' Audio Out',p:q?q<7?[88,89]:[88,90]:88,on:free,s:[['11','Off']],o:[...SND.map(x=>x[2]),...TONES,'Mute','Map','Mix Down 1 L:R','Mix Down 2 L:R'],d:s,w:'Which sound goes to this output. Map lets you choose a source for each channel.'},
  ...Array.from({length:n},(_,j)=>({g:'AOUT',id:`${i}.${j+1}`,n:`${s} Output Ch ${j+1}`,...(`${i}.${j+1} ${s} Output Ch ${j+1}`.length>23?{dn:`Output Ch ${j+1}`}:{}),fam:'map'+q,p:89,on:S=>free(S)&&S.get('AOUT',i+'.0')=='Map',s:[['11','Off'],[i+'.0','Map']],o:MAPO,d:`${a} Ch${j+1}`,w:'Source for this channel of the output.'}))]}),
 {g:'AOUT',id:'11',n:'Global Output',p:90,o:['Off',...SND.map(x=>x[2]),...TONES,'Mute','Mix Down 1 L:R','Mix Down 2 L:R'],d:'Off',w:'Sends one source to every sound output at once. Off lets each output have its own source.',x:'When it is on, the other AUDIO OUTPUT menus are hidden.'},
 {g:'AOUT',id:'12',n:'Reset Mapped Output',p:90,t:'take',o:['Choose a Map',...SND.map(x=>x[2]),'All'],on:S=>S.get('AOUT','11')=='Off',s:[['11','Off']],w:'Sets the map of an output back to the factory routing. Turn ADJUST to an output, then push it.'}
];
// menus in the order of their numbers
{const n=p=>p.id.split('.').map(Number);FS_PARAMS.sort((a,b)=>FS_SYS.indexOf(a.g)-FS_SYS.indexOf(b.g)||n(a)[0]-n(b)[0]||(n(a)[1]||0)-(n(b)[1]||0))}
