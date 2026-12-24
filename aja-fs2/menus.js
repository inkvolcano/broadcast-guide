// Every front panel menu of the AJA FS2, in our own words. Manual v3.0r1, p. 40 to 82 and 102 to 103.
// g: menu group. o: choices (a list or a function), d: default; no d = the manual gives none. r: [min, max, step], u: unit. t: ip, name, preset, factory, view.
// on: shown only when this is true (Hidden Menus), s: what to switch on for it. mem, afv, fm, tm, cv: kept separately per input, frame rate, output format or conversion.
const FS_NAME='FS2',FS_SYS=['STATUS','REMOTE','CONFIG','PRESET','SYSTEM','OUTPUT'],FS_VID=['VIDEO','AUDIO'],FS_AUD=[];
const FS_BTNS=[['STATUS','STATUS'],['CONFIG','CONFIG'],['SYSTEM','SYSTEM'],['VIDEO1','VIDEO 1','VIDEO','VID1'],['VIDEO2','VIDEO 2','VIDEO','VID2'],['REMOTE','REMOTE'],['REG','REG','PRESET'],['OUTPUT','OUTPUT'],['AUDIO1','AUDIO 1','AUDIO','VID1'],['AUDIO2','AUDIO 2','AUDIO','VID2']].map(([k,t,g,c])=>({k,t,g:g||k,c}));
const OFFON=['Off','On'],ALARM=['Normal','Suppress'],PROC=['Processor1','Processor2'],PAIR=['1/2','3/4','5/6','7/8','9/10','11/12','13/14','15/16'],N16=Array.from({length:16},(_,i)=>i+1);
const FAM=['59.94/23.98','50/25','60/24'],RATES=[['23.98','29.97','59.94'],['25','50'],['24','30','60']];
// output formats: p. 59, with the rates of the specifications (p. 104)
const fsFormats=fam=>{const R=RATES[FAM.indexOf(fam)],lo=R.filter(r=>+r<=30),hi=R.filter(r=>+r>=50);return ['Follow INPUT','Follow REF',...(fam=='50/25'?['625i50']:fam=='59.94/23.98'?['525i59.94']:[]),...hi.map(r=>'720p'+r),...hi.map(r=>'1080i'+r),...lo.map(r=>'1080PsF'+r),...R.map(r=>'1080p'+r),...R.map(r=>'2K1080p'+r)]};
const GPA=['Freeze','SDI1 In','SDI2 In','SDI DLink','Fiber1 In','Fiber2 In','Fbr DLink','HDMI In','Cmpst In','Cmpnt In','ARC Off','ARC LTBX','ARC H CP','ARC PLBX','ARC V CP','ARC 14x9','DC Crop','DC ANA','DC 14x9','DC Auto AFD','DC LTBX','UC 4x3 PB','UC 14x9 PB','UC FLSCR','UC LB FUL'];
const GPACTS=['No Action',...Array.from({length:10},(_,i)=>'PRESET '+(i+1)),...[...GPA,'UC WDZM'].map(a=>'Vid1 '+a),...[...GPA,'UC CSTM'].map(a=>'Vid2 '+a)];
const DOLIN=['AES','SDI 1','SDI 2','Fiber 1','Fiber 2'].flatMap(s=>PAIR.map(q=>`${s} Ch${q}`));
const MAPCH=[...N16.map(i=>'AES Ch '+i),...N16.slice(0,8).map(i=>'Analog Ch '+i),...['SDI 1','SDI 2','Fiber 1','Fiber 2'].flatMap(s=>N16.map(i=>`${s} Ch ${i}`)),...N16.slice(0,8).map(i=>'HDMI Ch'+i),...N16.slice(0,8).map(i=>'Dolby Ch'+i),'Dolby Aux1','Dolby Aux2','Mute'];
const MAPST=[...PAIR.map(q=>'AES Ch'+q),...PAIR.slice(0,4).map(q=>'Analog Ch'+q),...['SDI 1','SDI 2','Fiber 1','Fiber 2'].flatMap(s=>PAIR.map(q=>`${s} Ch${q}`)),...PAIR.slice(0,4).map(q=>'HDMI Ch'+q),...['1/Ch2','3/Ch4','5/Ch6','7/Ch8'].map(q=>'Dolby Ch'+q),'Dolby Aux','Mute'];
// Downconvert Mode is Auto AFD and the unit is converting HD to SD: size and region menus are hidden (p. 62)
const afdOn=(S,c)=>S.get('VIDEO','7',c)=='Auto AFD'&&!!S.inFmt(c)&&!S.sd(S.inFmt(c))&&S.sd(S.outFmt(c));
// the Dolby Framer sets the delay of its own pair
const frm=(S,c,i)=>S.get('AUDIO','9.0',c)!='Off'&&S.get('AUDIO','9.1',c)=='Ch '+PAIR[i];
const V=(id,n,p,q)=>({g:'VIDEO',id,n,p,...q}),A=(id,n,p,q)=>({g:'AUDIO',id,n,p,...q}),YB=(S,c)=>S.get('VIDEO','16.0',c)!='Off';
const FS_PARAMS=[
 // ---- REMOTE
 {g:'REMOTE',id:'1',n:'Remote Control',p:42,o:['Local + Remote','Local Only','Remote Only'],d:'Local + Remote',w:'Who may change settings: the front panel, the web page or a remote panel, or both. The Remote light shows it: amber, green or red.',x:'After Remote Only, this is the only setting you can still change on the front panel.'},
 {g:'REMOTE',id:'1.1',n:'Authentication',p:43,o:['Disabled','Login'],d:'Disabled',w:'Asks for a password on the web page.',x:'AJA says it gives only minimal protection.'},
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'2.'+i,n:`GPI IN ${i} Response`,fam:'gpi',p:[43,44],o:GPACTS,d:'No Action',w:`What happens when contact input ${i} closes: load a preset, freeze, choose an input or change the picture shape. An input or a freeze lasts until the contact opens.`,x:'A preset can change this setting too. Set it before you store the preset.'})),
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'3.'+i,n:`GPI ${i} OUT`,fam:'gpo',p:44,o:['No Action','Alarm','No Video 1','No Video 2','No Ref'],d:'No Action',w:`When contact output ${i} gives a signal: at an alarm, without input video, or without reference.`})),
 // ---- CONFIG
 {g:'CONFIG',id:'1',n:'System Name',p:[44,45],t:'name',len:20,d:'aja-fs2',w:'Name of this unit on the network, up to 20 characters. Letters, digits, hyphen, period and space.'},
 {g:'CONFIG',id:'2.1',n:'IP Config',p:45,o:['DHCP','Static Addr'],d:'DHCP',w:'Get a network address automatically, or set it yourself. If there is no DHCP server, the unit uses its fixed address.'},
 {g:'CONFIG',id:'2.2',n:'IP Address',p:[39,45],t:'ip',d:'192.168.0.2',w:'Network address. You can change it when IP Config is Static Addr.'},
 {g:'CONFIG',id:'2.3',n:'Subnet Mask',p:45,t:'ip',d:'255.255.255.0',w:'Subnet mask for the fixed address.'},
 {g:'CONFIG',id:'2.4',n:'Default Gateway',p:[45,46],t:'ip',d:'192.168.0.1',w:'Address of the router. Without the right one, the web page cannot list other FS2 units.'},
 {g:'CONFIG',id:'3',n:'MAC Address',p:46,t:'view',w:'Shows the hardware address. You cannot change it.'},
 {g:'CONFIG',id:'4.0',n:'SNMP Enable',p:102,o:['Disable','Enable 1','Enable Both'],d:'Disable',w:'Sends alarm messages to a network monitoring system, at one or two addresses.'},
 ...[1,2].flatMap(i=>[{g:'CONFIG',id:'4.'+(i*2-1),n:'SNMP Trap Destination '+i,fam:'snmp',p:i==1?102:103,t:'ip',d:'192.168.0.3',on:S=>S.get('CONFIG','4.0')!='Disable',s:[['4.0','Enable Both']],w:'Address that receives the alarm messages.'},{g:'CONFIG',id:'4.'+i*2,n:'SNMP Trap Port '+i,fam:'snmpp',p:i==1?102:103,r:[1,65535,1],nr:1,d:162,on:S=>S.get('CONFIG','4.0')!='Disable',s:[['4.0','Enable Both']],w:'UDP port for the alarm messages. A change works at once. The manual gives no range; 1 to 65535 are the usual limits of a port number.'}]),
 {g:'CONFIG',id:'5',n:'Power Supply Alarm',dn:'Pwr Supply Alarm',p:[38,46],o:ALARM,d:'Normal',w:'Suppress it when you use only one power cord.'},
 ...[1,2].map(i=>({g:'CONFIG',id:'6.'+i,n:`Vid${i} Format Alarm`,fam:'vfa',p:47,o:ALARM,d:'Normal',w:'Alarm when the input of this processor does not fit its output format. Light FMT ERR goes on anyway.'})),
 {g:'CONFIG',id:'7',n:'Reference Alarm',p:47,o:ALARM,d:'Normal',w:'Alarm when the reference is missing or does not fit.'},
 {g:'CONFIG',id:'8',n:'Hidden Menus',p:47,o:['Hide Inactive','Show All'],d:'Hide Inactive',w:'Hides the menus that are not in use, or shows them all.'},
 {g:'CONFIG',id:'9',n:'Screen Saver',p:47,o:['On (AJA Logo)','Off','System Name'],d:'On (AJA Logo)',w:'What the display shows as screen saver.'},
 {g:'CONFIG',id:'10',n:'Display Intensity',p:47,r:[1,8,1],d:6,w:'Brightness of the display and the lights. 1 is dim, 8 is brightest.'},
 {g:'CONFIG',id:'11',n:'Fan Speed',p:48,r:[1,10,1],d:10,w:'Speed and noise of the fans. 1 is slow, 10 is fast. The unit can go faster by itself when it gets very hot.'},
 {g:'CONFIG',id:'12',n:'Serial Number',p:48,t:'view',w:'Shows the serial number.'},
 {g:'CONFIG',id:'13',n:'Software Version',p:48,t:'view',w:'Shows the software version.'},
 {g:'CONFIG',id:'14',n:'Reboot',p:48,t:'view',boot:1,w:'Restarts the unit: press and hold both knobs at the same time.',x:'A restart takes a couple of minutes.'},
 // ---- PRESET, button REG
 {g:'PRESET',id:'1',n:'Factory Preset',p:48,t:'factory',w:'Loads the factory values: push ADJUST. Network settings, user preferences and stored presets stay.'},
 ...Array.from({length:40},(_,i)=>({g:'PRESET',id:'1.'+(i+1),n:'Preset #'+(i+1),fam:'pre',p:[48,49],t:'preset',o:['Recall','Edit Name','Store'],w:'Turn ADJUST to Recall, Edit Name or Store, then push it. There are 40 presets.',x:'Loading a preset replaces your settings at once.'})),
 // ---- SYSTEM
 {g:'SYSTEM',id:'1',n:'Component In Format',p:49,o:['SMPTE YPbPr','Beta YPbPr','Composite (Y)'],d:'SMPTE YPbPr',w:'Type of signal on the Component inputs. Composite (Y) makes the Y/G connector a second composite input.'},
 {g:'SYSTEM',id:'2',n:'Component Out Format',p:50,o:['SMPTE YPbPr','Beta YPbPr','RGB','Composite (Y)'],d:'SMPTE YPbPr',w:'Type of signal on the Component outputs. Composite (Y) makes the Y/G connector a second composite output.'},
 {g:'SYSTEM',id:'3',n:'Analog Audio Std',p:50,o:['+24 dBu','+18 dBu','+15 dBu','+12 dBu'],d:'+24 dBu',w:'Analog sound level that equals digital full scale (0 dBFS), for inputs and outputs.'},
 ...[['4','SDI1',50],['6','Fiber1',51]].map(([id,s,p])=>({g:'SYSTEM',id,n:s+' 3G Detect',p,o:['Auto Detect','1080p50/60','Dual Stream'],d:'Auto Detect',w:'How a 3G signal on this input is read: one 1080p50/60 picture, or two separate HD pictures in one cable. Auto uses the ID inside the signal.',ord:+id})),
 ...[['5','SDI2','SDI1',51],['7','Fiber2','Fiber1',52]].map(([id,s,f,p])=>({g:'SYSTEM',id,n:s+' Input Protect',p,o:['Normal','Dual Stream'],d:'Normal',w:`Normal keeps ${s} for its own connector. Dual Stream lets the second picture from ${f} take its place.`,ord:+id})),
 {g:'SYSTEM',id:'8',n:'Genlock Source',p:52,o:['Reference','Vid1 Input','Vid2 Input','Free run'],d:'Reference',w:'What the outputs are locked to: the Ref connector, a video input, or the clock of the unit itself.',x:'A computer signal on HDMI cannot be the reference.'},
 {g:'SYSTEM',id:'9',n:'Frame Rates',p:52,o:FAM,d:'59.94/23.98',w:'Frame rate family of the outputs. Each family remembers its own Output Format.'},
 {g:'SYSTEM',id:'10',n:'NTSC Standard',p:52,o:['NTSC','NTSC Japan','PAL M'],d:'NTSC',w:'NTSC for North America or Japan, or PAL-M for Brazil. It counts for input and output.',x:'Works only with Frame Rates 59.94/23.98.'},
 {g:'SYSTEM',id:'11',n:'Composite Downconv',p:53,o:['Crop','Anamorphic','14x9','Auto AFD','Letterbox'],d:'Crop',w:'How an HD picture is fitted on the Composite output, which is always SD.',x:'This adds one frame of delay on that output.'},
 {g:'SYSTEM',id:'12',n:'HDMI RGB Range',p:53,o:['Full','SMPTE'],d:'Full',w:'Range of the HDMI output: 0 to 255, or 16 to 235.'},
 {g:'SYSTEM',id:'14.0',n:'AES/EBU SRC Mode',p:53,o:['Auto','Manual'],d:'Auto',w:'Sample rate conversion of the AES inputs. Auto converts normal sound and leaves compressed sound alone. Manual opens a menu for each pair.'},
 ...PAIR.map((q,i)=>({g:'SYSTEM',id:'14.'+(i+1),n:'AES/EBU SRC '+q,fam:'src',p:54,on:S=>S.get('SYSTEM','14.0')=='Manual',s:[['14.0','Manual']],o:['On','Bypass'],d:'On',w:'Sample rate conversion for this pair of channels. Bypass leaves compressed sound, such as Dolby, untouched.'})),
 {g:'SYSTEM',id:'15',n:'Dolby Decoder Input',p:54,o:DOLIN,w:'Which pair of channels goes to the Dolby decoder.',x:'Needs the optional Dolby card.'},
 {g:'SYSTEM',id:'16',n:'Dolby Decoder Mode',p:55,o:['Auto','Dolby E','Dolby D'],d:'Auto',w:'Which Dolby types are decoded. Auto also passes normal sound. The other two are silent when they find something else.',x:'Needs the optional Dolby card.'},
 {g:'SYSTEM',id:'17',n:'Dolby Decoder Aux Out',p:55,o:[1,2,3,4,5,6,7,8].map(i=>'Program '+i),d:'Program 1',w:'Which Dolby program is mixed to the extra stereo output.',x:'Needs the optional Dolby card.'},
 {g:'SYSTEM',id:'18',n:'Dolby Decoder Aux Mode',p:55,o:['Lt/Rt','Lo/Ro','Mono','Mute'],w:'How that mix is made: stereo with the rear channels, stereo from the front channels, mono, or silence.',x:'Needs the optional Dolby card.'},
 // ---- OUTPUT
 ...[['1.1','SDI1',56],['1.2','SDI2',56],['2.1','Fiber1',56],['2.2','Fiber2',56]].map(([id,s,p])=>({g:'OUTPUT',id,n:s+' Video Out',p,o:[...PROC,'Proc1+Proc2'],d:'Processor'+id[2],w:'Which video processor goes to this output. Proc1+Proc2 sends both pictures in one cable.',x:'Proc1+Proc2 needs the same HD format on both processors, and not 1080p50/60.'})),
 {g:'OUTPUT',id:'3',n:'HDMI Video Out',p:57,o:PROC,d:'Processor1',w:'Which video processor goes to the HDMI output.'},
 {g:'OUTPUT',id:'4',n:'Component Out',p:57,o:PROC,d:'Processor1',w:'Which video processor goes to the Component output.'},
 {g:'OUTPUT',id:'5',n:'Composite Out',p:57,o:PROC,d:'Processor1',w:'Which video processor goes to the Composite output. An HD picture is made SD for it.'},
 {g:'OUTPUT',id:'6',n:'HDMI Audio Out',p:57,o:['Channels 1-8','Channels 9-16'],d:'Channels 1-8',w:'Which sound channels go along on HDMI.'},
 {g:'OUTPUT',id:'7',n:'AES/EBU Audio Out',p:57,o:PROC,d:'Processor1',w:'Which audio processor goes to the AES output.'},
 {g:'OUTPUT',id:'8',n:'Analog Audio Out',p:57,o:['Audio1 Ch1-8','Audio1 Ch9-16','Audio2 Ch1-8','Audio2 Ch9-16'],d:'Audio1 Ch1-8',w:'Which eight channels go to the analog output.'},
 ...[['9.1','SDI1',1],['9.2','SDI2'],['10.1','Fiber1',1],['10.2','Fiber2']].map(([id,s,d])=>({g:'OUTPUT',id,n:s+' 3G Config',p:58,o:['3 Gb-Level A','3 Gb-Level B',...(d?['1.5 Gb Dual Link']:[])],d:'3 Gb-Level A',w:'How 1080p50/60 is sent: in one cable, as level A or B'+(d?', or over two cables.':'.'),...(d?{}:{x:'Ignored when the first output is set to Dual Link.'})})),
 // ---- VIDEO 1 and VIDEO 2
 V('1','Video Input',59,{o:['SDI1','SDI2','SDI DualLink','Fiber1','Fiber2','Fiber DualLink','HDMI','Composite','Component'],d:'SDI1',w:'Which input this video processor uses. Each input remembers its own Proc Amp and Color Corrector values.'}),
 V('2','Output Format',59,{fm:1,o:S=>fsFormats(S.fam()),d:'Follow INPUT',w:'Size and frame rate of the output. You see only the formats that fit Frame Rates.'}),
 V('3','Video Output Mode',60,{o:['Normal','Test Pattern'],d:'Normal',w:'Sends normal video or a test picture. Choose the picture in 21.'}),
 V('4','Background Fill',60,{o:(S,c)=>['Black',c=='VID2'?'Video 1':'Video 2','Matte'],d:'Black',w:'What fills the part of the screen that the picture leaves empty. It can be the other video processor.'}),
 V('5','Loss of Input',60,{o:['Black','Freeze'],d:'Black',w:'What goes out when the input signal disappears: black, or the last good picture.'}),
 V('6','Upconvert Mode',[60,61],{o:['4x3 Pillar','14x9 Pillar','Full Screen','LB to Full','Wide Zoom'],d:'14x9 Pillar',w:'How an SD picture fills an HD screen: with bars at the sides, stretched or zoomed.'}),
 V('7','Downconvert Mode',[61,62,63],{o:['Crop','Anamorphic','14:9','Auto AFD','Letterbox'],d:'Crop',w:'How an HD picture fits an SD screen: cut off, squeezed or with bars. Auto AFD follows a code in the input signal.'}),
 V('8','SD Aspect Ratio Convert',[63,64],{o:['Off','Letterbox','H Crop','Pillarbox','V Crop','14:9'],d:'Off',w:'Changes the picture shape from SD to SD. It has no effect with other formats.'}),
 V('9','Sidebar Edge',[64,65],{r:[0,128,1],d:0,w:'Makes the side bars wider and the picture in the middle narrower.'}),
 ...[['Luma',[0,100,1],50,'%','Brightness of the matte colour.'],['Chroma',[0,100,1],50,'%','Strength of the matte colour.'],['Hue',[0,359,1],0,'deg','Colour of the matte. 0 is red.']].map(([n,r,d,u,w],i)=>V('10.'+(i+1),'Matte '+n,65,{ns:1,r,d,u,w,wrap:i==2})),
 V('11.0','Proc Amp (YUV)',[38,65],{dn:'ProcAmp',o:OFFON,d:'Off',w:'Switches on the controls for gain, black, hue and saturation.'}),
 ...[['Gain',[0,1.5,.01],1,'',2,'Brightness of the whole picture. 0 is black, 1 is normal.'],['Black',[-20,20,.5],0,'IRE',1,'Black level.'],['Hue',[-179,180,1],0,'deg',0,'Turns all colours around the colour wheel.'],['Sat',[0,1.5,.01],1,'',2,'Strength of the colours. 0 is black and white, 1 is normal.']].map(([n,r,d,u,f,w],i)=>V('11.'+(i+1),'Proc Amp '+n,[38,39,66],{dn:'ProcAmp '+n,mem:1,on:(S,c)=>S.get('VIDEO','11.0',c)=='On',s:[['11.0','On']],r,d,u,f,w:w+' Each input remembers its own value.'})),
 V('12.0','Color Corrector (RGB)',66,{mem:1,o:OFFON,d:'Off',w:'Switches on separate gain, black and gamma for red, green and blue. Each input remembers its own values.'}),
 ...['Red','Green','Blue'].flatMap((c,i)=>[['Gain',[0,1.5,.01],1,'',2],['Black Level',[-20,20,.5],0,'IRE',1],['Gamma',[-1,1,.01],0,'',2]].map(([n,r,d,u,f],j)=>V('12.'+(i*3+j+1),`Color ${c} ${n}`,i||j?67:66,{fam:'cc'+j,wf:['Strength of red, green or blue.','Black level of red, green or blue.','Mid tones of red, green or blue.'][j],mem:1,on:(S,q)=>S.get('VIDEO','12.0',q)=='On',s:[['12.0','On']],r,d,u,f,w:['Strength of this colour.','Black level of this colour.','Mid tones of this colour.'][j]}))),
 V('13.0','Custom Size/Pos',67,{on:(S,c)=>!afdOn(S,c),o:OFFON,d:'Off',w:'Switches on your own size, position and crop. Each conversion mode remembers its own values.'}),
 ...[['Custom Size',[10,200,1],100,'%',0,'Size of the picture.'],['Custom Aspect',[-.5,.5,.001],0,'',3,'Makes the picture wider or narrower.'],['Custom H Position',[-100,100,1],0,'%',0,'Moves the picture left or right.'],['Custom V Position',[-100,100,1],0,'%',0,'Moves the picture up or down.'],...['Left','Right','Top','Bottom'].map(s=>[`Custom ${s} Crop`,[10,100,.1],100,'%',1,'Cuts off this side of the picture. 100% cuts nothing.'])].map(([n,r,d,u,f,w],i)=>V('13.'+(i+1),n,68,{fam:i>3?'crop':0,ns:1,cv:1,on:(S,c)=>!afdOn(S,c)&&S.get('VIDEO','13.0',c)=='On',s:[['13.0','On']],r,d,u,f,w})),
 V('14.0','Region of Interest',69,{on:(S,c)=>!afdOn(S,c),o:['Off','Setup','On Square','On Full'],d:'Off',w:'Uses only a part of the input picture. Setup shows the edges while you set them.',x:'On Full can distort the picture. The Custom Crop settings do not work with it.'}),
 ...['Left','Right','Top','Bottom'].map((s,i)=>V('14.'+(i+1),'ROI '+s,i<3?69:70,{fam:'roi',on:(S,c)=>!afdOn(S,c)&&S.get('VIDEO','14.0',c)!='Off',s:[['14.0','Setup']],r:[10,100,.1],d:100,u:'%',f:1,w:'This edge of the part you use.'})),
 V('15.1','Output Timing H',70,{tm:1,r:S=>[0,fsTiming(S)?.[0]??0,1],d:0,wrap:1,w:'Moves the output sideways against the reference, in pixels. Each output format remembers its own value. The FS2 manual gives no largest value. This copy stops where AJA’s FS4 manual does (v3.1r1, p. 87).'}),
 V('15.2','Output Timing V',70,{tm:1,r:S=>{const v=fsTiming(S)?.[1]??0;return [-v,v,1]},d:0,wrap:1,w:'Moves the output up or down against the reference, in lines, by half a frame at most. The FS2 manual gives no largest value. This copy stops where AJA’s FS4 manual does (v3.1r1, p. 87).'}),
 V('15.4','Extra Frame Delay',70,{r:[0,6,1],d:0,wrap:1,w:'Delays the output by whole frames.'}),
 V('16.0','Video Legalizer',71,{o:['Off','YUV','RGB'],d:'Off',w:'Clips signal levels that are too high or too low for broadcast.'}),
 V('16.1','Legalizer White Clip',71,{on:YB,s:[['16.0','YUV']],r:[80,120,.5],d:100,u:'IRE',f:1,w:'Highest white level.'}),
 V('16.2','Legalizer Black Clip',71,{on:YB,s:[['16.0','YUV']],r:[-10,20,.5],d:0,u:'IRE',f:1,w:'Lowest black level.'}),
 V('16.3','Legalizer Chroma Clip',71,{on:(S,c)=>S.get('VIDEO','16.0',c)=='YUV',s:[['16.0','YUV']],r:[60,140,.5],d:100,u:'%',f:1,w:'Highest colour level. Only with YUV.'}),
 V('17.1','AFD Out',72,{o:['Off','Auto','>16:9','Full Frame','Pillarbox','Letterbox','14:9','4:3 Alt 14:9','16:9 Alt 14:9','16:9 Alt 4:3'],d:'Off',w:'Adds a code to the HD output that tells other equipment how the picture fills the frame. Your own picture does not change.'}),
 V('17.2','AFD VANC Output Lines',72,{r:[9,42,1],d:10,w:'On which video line that code is placed.'}),
 V('17.3','Downcvt AFD Dflt',73,{o:['Hold Last','Crop','Anamorphic','14:9','Letterbox'],d:'Hold Last',w:'What to do when Downconvert Mode is Auto AFD but the input has no code.'}),
 V('18','Caption Xlator',73,{o:OFFON,d:'Off',w:'Translates closed captions between SD and HD when the unit converts the picture.'}),
 V('19','Input Scan Format',74,{o:['Auto','Progressive','Interlaced'],d:'Auto',w:'Tells the unit if the source is progressive or interlaced. Normally only needed when a 1080PsF25 source is read as interlaced.'}),
 V('20','SD Line 21 Blanking',[74,75],{o:['Blank','Pass','Auto blank'],d:'Blank',w:'Whether the SD caption line is removed from the picture before converting. Auto blank does it only when there are captions.'}),
 V('21','Test Pattern Video',75,{o:['75% Bars','Ramp','Multiburst','Flat Field','Black','100% Bars'],d:'75% Bars',w:'Which test picture. Switch it on with 3 Video Output Mode.'}),
 V('22','Freeze Output',75,{o:OFFON,d:'Off',w:'Holds the current picture on the output for as long as it is on.'}),
 // ---- AUDIO 1 and AUDIO 2
 A('1.0','Audio Input',76,{afv:1,o:['AES/EBU','Analog','Embed SDI1','Embed SDI2','Embed Fiber1','Embed Fiber2','HDMI','Dolby Decode','Mute','Channel Map','Stereo Map'],d:'AES/EBU',w:'Which sound this audio processor uses. The two Map choices let you pick a source for each channel or pair.',x:'Analog and HDMI have eight channels. Channels 9 to 16 are then silent.'}),
 ...N16.map(i=>A('1.'+i,'Audio Map Ch'+i,77,{fam:'map',afv:1,on:(S,c)=>S.get('AUDIO','1.0',c)=='Channel Map',s:[['1.0','Channel Map']],o:MAPCH,d:'AES Ch '+i,w:'Which sound goes to this channel.'})),
 ...PAIR.map((q,i)=>A('1.'+(17+i),'Audio Map Ch '+q,77,{fam:'maps',afv:1,on:(S,c)=>S.get('AUDIO','1.0',c)=='Stereo Map',s:[['1.0','Stereo Map']],o:MAPST,d:'AES Ch'+q,w:'Which sound goes to this pair of channels.'})),
 A('2','Embedded Audio Out',78,{o:['On','Mute','Off'],d:'On',w:'Puts the sound in the video output, puts silence in it, or leaves it out.',x:'Not possible with 2K1080p at 29.97 or 30, and at 59.94 or 60 only with 3 Gb Level A.'}),
 A('3','Audio Follow Video',78,{o:OFFON,d:'Off',w:'Remembers the sound settings for each video input and brings them back when you choose that input.',x:'Switching it on replaces your current sound settings. Switching it off does not bring them back.'}),
 A('4','Audio Signal Gen',78,{o:['Off','400 Hz','1kHz'],d:'Off',w:'Sends a test tone.'}),
 A('6.0','Audio Delay',79,{dn:'Audio Delay (mS)',afv:1,on:(S,c)=>/^(AES|Analog|Embed|HDMI)/.test(S.get('AUDIO','1.0',c)),s:[['1.0','AES/EBU']],r:[-768,12288,1],smp:1,d:0,w:'Delay of the sound, to match the picture.'}),
 ...N16.map((i,n)=>A('6.'+i,`Audio Delay Ch${i}`,79,{dn:`Audio Delay Ch${i} (mS)`,fam:'dl',afv:1,on:(S,c)=>S.get('AUDIO','1.0',c)=='Channel Map'&&!frm(S,c,n>>1),s:[['1.0','Channel Map']],r:[-768,12288,1],smp:1,d:0,w:'Delay of this channel. Only with Channel Map.'})),
 ...PAIR.map((q,i)=>A('6.'+(17+i),`Audio Delay Ch${q}`,79,{dn:`Audio Delay Ch${q} (mS)`,fam:'dls',afv:1,on:(S,c)=>S.get('AUDIO','1.0',c)=='Stereo Map'&&!frm(S,c,i),s:[['1.0','Stereo Map']],r:[-768,12288,1],smp:1,d:0,w:'Delay of this pair of channels. Only with Stereo Map.'})),
 A('7.0','Audio Out Levels',80,{afv:1,o:['Unity','Adjust'],d:'Unity',w:'Unity leaves all channels at normal level. Adjust opens a menu for each channel.'}),
 ...N16.map(i=>A('7.'+i,'Audio Level Ch'+i,80,{fam:'lv',afv:1,on:(S,c)=>S.get('AUDIO','7.0',c)=='Adjust',s:[['7.0','Adjust']],r:[-18,18,.5],d:0,u:'dB',f:1,w:'Level of this channel.'})),
 A('8.0','Audio Output Phase',80,{afv:1,o:['Unity','Adjust'],d:'Unity',w:'Unity leaves the phase normal. Adjust opens a menu for each channel.'}),
 ...N16.map(i=>A('8.'+i,'Audio Phase Ch'+i,80,{fam:'ph',afv:1,on:(S,c)=>S.get('AUDIO','8.0',c)=='Adjust',s:[['8.0','Adjust']],o:['Normal','Invert'],d:'Normal',w:'Turns the phase of this channel around, for cables that are wired the wrong way.'})),
 A('9.0','Dolby Framer Sync',81,{o:['Off','On','Offset'],d:'Off',w:'Lines up a Dolby E signal with the picture. Offset adds a delay you choose.',x:'Works only with Stereo Map, or with a single source that can carry Dolby E.'}),
 A('9.1','Dolby Framer Input',81,{on:(S,c)=>S.get('AUDIO','9.0',c)!='Off',s:[['9.0','On']],o:PAIR.map(q=>'Ch '+q),d:'Ch 1/2',w:'Which pair of channels carries the Dolby E signal.'}),
 A('9.2','Dolby Framer Offset (Frames)',81,{on:(S,c)=>S.get('AUDIO','9.0',c)=='Offset',s:[['9.0','Offset']],r:[0,6,1],w:'Coarse delay of the Dolby E sound, in frames.'}),
 A('9.3','Dolby Framer Offset (Samples)',82,{on:(S,c)=>S.get('AUDIO','9.0',c)=='Offset',s:[['9.0','Offset']],r:[-768,768,1],w:'Fine delay of the Dolby E sound, in samples.'})
];
// menus in the order of their numbers
{const O=['REMOTE','CONFIG','PRESET','SYSTEM','OUTPUT','VIDEO','AUDIO'],n=p=>p.id.split('.').map(Number);FS_PARAMS.sort((a,b)=>O.indexOf(a.g)-O.indexOf(b.g)||n(a)[0]-n(b)[0]||(n(a)[1]||0)-(n(b)[1]||0))}
// largest H and V timing. The FS2 manual gives no numbers ("varies, depending on the format"); these are from the FS4 manual v3.1r1, p. 87
const fsTiming=S=>{const m=/^(525|625|720|1080|2K1080)(p|PsF|i)([\d.]+)$/.exec(S.outFmt(S.ch)||'');if(!m)return null;const R=+m[3];if(m[1]=='525')return [857,262];if(m[1]=='625')return [863,312];if(m[1]=='720')return R==50?[1979,375]:[1649,375];return [R<24.5?2749:R==25||R==50?2639:2199,562]};
