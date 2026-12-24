// Every front panel menu of the AJA FS4, in our own words. Manual v3.1r1, p. 47 to 96 and 118 to 119.
// g: button group. m: 4 or 1 = only in Four or Single Channel Mode. o: choices (a list or a function), d: default value; no d = the manual gives none.
// r: [min, max, step], u: unit. t: ip, name, take, preset, factory, view. on: shown only when this is true. pm: kept separately for each mode.
const FS_NAME='FS4',FS_SYS=['STATUS','VIDEO','AUDIO','REMOTE','CONFIG','PRESET'],FS_VID=['INPUT','FORMAT','TIMING','ANC','SCALE','TSTGEN','COLOR','KEYER','FREEZE'],FS_AUD=['LEVEL','DELAY','MAP'];
const N8=[1,2,3,4,5,6,7,8],OFFON=['Off','On'],AUTO3=['Auto','On','Off'],ALARM=['Normal','Suppress'];
const FAM=['59/29/23','50/25','60/30/24'],RATES=[['23.98','29.97','59.94'],['25','50'],['24','30','60']];
// output formats of the specifications (p. 120), limited to the chosen frame rate family and mode
const fsFormats=(mode,fam)=>{const o=[],R=RATES[FAM.indexOf(fam)],low=R.filter(r=>+r<=30),hi=R.filter(r=>+r>=50),add=(n,l)=>l.forEach(r=>o.push(n+' '+r));
 if(mode==1){add('4096x2160p',R);add('4096x2160PsF',low);add('3840x2160p',R);add('3840x2160PsF',low)}
 add('2048x1080p',R);add('1920x1080p',R);add('1920x1080PsF',low);add('1920x1080i',hi);add('1280x720p',hi);if(fam=='50/25')o.push('625i 50');if(fam=='59/29/23')o.push('525i 59.94');return o};
const fsMon=fam=>{const R=RATES[FAM.indexOf(fam)],l=R.filter(r=>+r<=30),h=R.filter(r=>+r>=50);return [...R.map(r=>'2048x1080p '+r),...R.map(r=>'1920x1080p '+r),...l.map(r=>'1920x1080PsF '+r),...h.map(r=>'1920x1080i '+r),...h.map(r=>'1280x720p '+r),...(fam=='50/25'?['625i 50']:fam=='59/29/23'?['525i 59.94']:[])]};
const gpiActs=m=>{const o=['No Action',...Array.from({length:10},(_,i)=>'PRESET '+(i+1))];for(const v of m==4?['V1','V2','V3','V4']:['Vid'])o.push(...['Freeze','SDI1 In','SDI2 In','SDI1.2 D','SDI3 In','SDI4 In','SDI3.4 D',...(m==1?['SDI1-4 Q']:[]),'SDI5 In','SDI6 In','SDI5.6 D','SDI7 In','SDI8 In','SDI7.8 D',...(m==1?['SDI5-8 Q']:[]),'ARC Off','ARC LTBX','ARC H CP','ARC PLBX','ARC V CP','ARC 14X9','DC Crop','DC ANA','DC 14X9','DC AuAFD','DC LTBX','UC 4X3PB','UC14X9PB','UCFLSCR','UC LBFUL','UC WDZM','UC CSTM'].map(a=>v+' '+a));return o};
const AIN=m=>['SDI1','SDI2','SDI3','SDI4','SDI5','SDI6','SDI7','SDI8'],MIXSRC=['SDI 1','SDI 2','SDI 3','SDI 4','SDI 5','SDI 6','SDI 7','SDI 8','Sig Gen 1KHz','Sig Gen 400Hz','Map'];
const chans=m=>[...N8.flatMap(s=>Array.from({length:16},(_,i)=>`SDI${s} Ch ${i+1}`)),...Array.from({length:16},(_,i)=>'AES Ch '+(i+1)),...Array.from({length:64},(_,i)=>'MADI BNC '+(i+1)),...Array.from({length:64},(_,i)=>'MADI Fiber '+(i+1))];
const gens=['Sig Gen 1kHz','Sig Gen 400Hz'];
const mix=(b,m)=>{const M=`${b}.0`,is=(S,...v)=>v.includes(S.get('AUDIO',M)),any=S=>is(S,'5.1 Channel','7.1 Channel'),n=b-2,q={g:'AUDIO',m};return [
 {...q,id:M,n:`Mix Down ${n} Mode`,p:b==3?61:62,o:['Off','5.1 Channel','7.1 Channel'],d:'Off',w:`Mixes surround sound down to stereo with mixer ${n}. When it is on, more menus follow for the source and the levels.`+(b==4?' Same menus as Mix Down 1.':'')},
 {...q,id:b+'.1',n:'Mix Down Input',p:61,on:any,o:MIXSRC,d:'SDI 1',w:'Which source goes into the mixer. Map lets you choose a source for each mixer input.'},
 ...['LF','RF','CTR','LR','RR','LS','RS'].map((c,i)=>({...q,id:`${b}.${i+2}`,n:`Mix Down Input Mapping ${c}`,fam:b+'map',p:61,on:S=>any(S)&&S.get('AUDIO',b+'.1')=='Map'&&(i<5||is(S,'7.1 Channel')),o:S=>['Off',...chans(S.mode),...gens],d:'Off',w:'Which audio channel goes to this mixer input. Only after Mix Down Input is set to Map.'})),
 ...['LF','RF','CTR','LR','RR','LS','RS'].map((c,i)=>({...q,id:`${b}.${i+9}`,n:`${c} Level`,fam:b+'lev',p:[61,62],on:S=>any(S)&&(i<5||is(S,'7.1 Channel')),r:[-18,18,.5],u:'dB',f:1,d:i<2?0:-3,w:'How loud this surround channel is in the stereo mix.'})),
 ...['Lft','Rt'].map((c,i)=>({...q,id:`${b}.${i+16}`,n:`Mix Down Output ${c} Level`,fam:b+'out',p:62,on:any,r:[-18,18,.5],u:'dB',f:1,d:0,w:'Level of the stereo mix.'}))]};
const FS_PARAMS=[
 // ---- REMOTE
 {g:'REMOTE',id:'1',n:'Remote Control',p:[50,51],o:['Local + Remote','Local Only','Remote Only'],d:'Local + Remote',w:'Who may change settings: the front panel, the web page, or both. The REMOTE light shows it: purple, blue or red.',x:'After Remote Only, this is the only setting you can still change on the front panel.'},
 {g:'REMOTE',id:'1.1',n:'Authentication',p:51,o:['Disabled','Login'],d:'Disabled',w:'Asks for a password on the web page. AJA says it gives only minimal protection.'},
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'2.'+i,n:`GPI IN ${i} Response`,fam:'gpi',p:[51,52],pm:1,o:S=>gpiActs(S.mode),d:'No Action',w:`What happens when contact input ${i} closes: load a preset, freeze, choose an input or change the picture shape. V1 to V4 is the video channel it acts on.`,x:'A preset replaces all settings at once, also this one.'})),
 ...[1,2,3,4].map(i=>({g:'REMOTE',id:'3.'+i,n:`GPI ${i} OUT`,fam:'gpo',p:53,pm:1,o:['No Action','Alarm','No Video','No Ref'],d:'No Action',w:`When contact output ${i} gives a signal: at an alarm, without input video, or without reference.`})),
 // ---- VIDEO (system)
 {g:'VIDEO',id:'1',n:'Output Frame Rate',p:53,o:FAM,d:'59/29/23',w:'Frame rate family of all outputs. Each family remembers its own Output Format.',x:'The unit cannot convert from one family to another.'},
 {g:'VIDEO',id:'2',n:'Genlock Source',p:53,o:['Reference','Free run Input',...N8.map(i=>'SDI'+i)],d:'Reference',w:'What the outputs are locked to: the Ref connector, an SDI input, or the clock of the unit itself.'},
 {g:'VIDEO',id:'3.1',n:'HDMI Mon 2K Crop',p:53,o:['Off','Crop'],d:'Off',w:'Cuts a 2K picture to 1920 wide on the HDMI monitor output. The SDI monitor output does not change.'},
 {g:'VIDEO',id:'3.2',n:'HDMI RGB Range',p:54,o:['Full','SMPTE'],d:'Full',w:'Range of the HDMI monitor output: 0 to 255, or 16 to 235.'},
 {g:'VIDEO',id:'3.3',n:'Monitor Map',m:4,p:54,o:['VID1 Output','VID2 Output','VID3 Output','VID4 Output'],d:'VID1 Output',w:'Which video channel you see on the monitor outputs.'},
 ...N8.map(i=>i%2?{g:'VIDEO',id:'4.'+i,n:`SDI${i} 3G Detect`,fam:'3g',p:i==1?54:55,o:['Auto Detect','1080p50/60','Dual Stream'],d:'Auto Detect',w:'How a 3G signal on this input is read: one 1080p50/60 picture, or two separate HD pictures in one cable. Auto uses the ID inside the signal.'}:{g:'VIDEO',id:'4.'+i,n:`SDI${i} Input Protect`,fam:'3gp',p:55,o:['Normal','Dual Stream'],d:'Normal',w:`Normal keeps SDI ${i} for its own connector. Dual Stream lets the second picture from SDI ${i-1} take its place.`}),
 // ---- CONFIG
 {g:'CONFIG',id:'1',n:'System Name',p:[55,56],t:'name',len:20,d:'aja-FS4',w:'Name of this unit on the network, up to 20 characters. Letters, digits, hyphen, period and space.'},
 {g:'CONFIG',id:'2',n:'Operation Mode',p:[43,56],t:'take',o:['HD/SD','4K/UHD'],ask:'Change Mode?',w:'HD/SD gives four separate channels. 4K/UHD gives one channel that also does 4K. The unit restarts after the change.',x:'A restart takes up to 90 seconds.'},
 {g:'CONFIG',id:'3.1',n:'IP Config',p:56,o:['DHCP','Static Addr'],d:'DHCP',w:'Get a network address automatically, or set it yourself. If there is no DHCP server, the unit uses its fixed address.'},
 {g:'CONFIG',id:'3.2',n:'IP Address',p:[56,57],t:'ip',d:'192.168.0.2',w:'Network address. You can change it when IP Config is Static Addr.'},
 {g:'CONFIG',id:'3.3',n:'Subnet Mask',p:57,t:'ip',d:'255.255.255.0',w:'Subnet mask for the fixed address.'},
 {g:'CONFIG',id:'3.4',n:'Default Gateway',p:57,t:'ip',d:'192.168.0.1',w:'Address of the router. Without the right one, the web page cannot list other FS units.'},
 {g:'CONFIG',id:'3.5',n:'MAC Address',p:57,t:'view',w:'Shows the hardware address. You cannot change it.'},
 {g:'CONFIG',id:'4.0',n:'SNMP Enable',p:[57,119],o:['Disabled','Enable 1','Enable Both'],d:'Disabled',w:'Sends alarm messages to a network monitoring system, at one or two addresses.'},
 ...[1,2].flatMap(i=>[{g:'CONFIG',id:'4.'+(i*2-1),n:'SNMP Trap Destination '+i,fam:'snmp',p:119,t:'ip',d:'192.168.0.3',on:S=>S.get('CONFIG','4.0')!='Disabled',w:'Address that receives the alarm messages.'},{g:'CONFIG',id:'4.'+i*2,n:'SNMP Trap Port '+i,fam:'snmpp',p:119,r:[1,65535,1],nr:1,d:162,on:S=>S.get('CONFIG','4.0')!='Disabled',w:'UDP port for the alarm messages. A change works at once. The manual gives no range; 1 to 65535 are the usual limits of a port number.'}]),
 ...[1,2].map(i=>({g:'CONFIG',id:'5.'+i,n:`Power Supply ${i} Alarm`,fam:'psa',p:58,o:ALARM,d:'Normal',w:'Suppress it when you use only one power cord. The light of that supply then stays off instead of red.'})),
 {g:'CONFIG',id:'6',n:'Vid Format Alarm',m:1,p:58,o:ALARM,d:'Normal',w:'Red light when the input does not fit the chosen output format.'},
 ...[1,2,3,4].map(i=>({g:'CONFIG',id:'6.'+i,n:`Vid${i} Format Alarm`,fam:'vfa',m:4,p:58,o:ALARM,d:'Normal',w:`Red light at VID ${i} when its input does not fit the chosen output format.`})),
 {g:'CONFIG',id:'7',n:'Reference Alarm',p:58,o:ALARM,d:'Normal',w:'Red REF light when the reference is missing or does not fit.'},
 {g:'CONFIG',id:'9',n:'Screen Saver',p:58,o:['On (AJA Logo)','Off','System Name'],d:'On (AJA Logo)',w:'What the display shows as screen saver.'},
 {g:'CONFIG',id:'10',n:'Display Intensity',p:59,r:[1,8,1],d:6,w:'Brightness of the display and the lights. 1 is dim, 8 is brightest.'},
 {g:'CONFIG',id:'11',n:'Fan Speed',p:59,r:[1,10,1],d:10,w:'Speed of the fans. 1 is slow, 10 is fast. Keep it high unless the noise is a problem.',x:'In a room of 40 °C use 5 or higher.'},
 {g:'CONFIG',id:'12',n:'Serial Number',p:59,t:'view',w:'Shows the serial number, for when you contact AJA.'},
 {g:'CONFIG',id:'13',n:'Software Version',p:59,t:'view',w:'Shows the software version.'},
 {g:'CONFIG',id:'14',n:'Reboot',p:59,t:'view',boot:1,w:'Restarts the unit: press and hold both knobs at the same time.',x:'A restart takes up to 90 seconds.'},
 // ---- AUDIO (system)
 {g:'AUDIO',id:'1',n:'MADI Output Mode',p:59,o:['64ch','56ch'],d:'64ch',w:'Number of channels on both MADI outputs. In 56ch mode, channels 57 to 64 are not sent.'},
 ...N8.map(i=>({g:'AUDIO',id:'2.'+i,n:`SDI ${i} SRC Mode`,fam:'src',p:60,o:AUTO3,d:'Auto',w:'Sample rate conversion for the sound in this SDI input. Auto converts normal sound and leaves compressed sound alone.'})),
 ...[['2.9','AES SRC Mode'],['2.10','MADI BNC SRC Mode'],['2.11','MADI Fiber SRC Mode']].map(([id,n])=>({g:'AUDIO',id,n,p:60,o:AUTO3,d:'Auto',w:'Sample rate conversion for this input. Auto converts normal sound and leaves compressed sound alone.'})),
 ...mix(3),...mix(4,4),
 {g:'AUDIO',id:'7',n:'Mix Down Reset',p:63,t:'take',o:S=>S.mode==4?['Mix Down 1','Mix Down 2']:['Mix Down 1'],ask:'Are you sure',w:'Sets the levels of a mixer back to the factory values.'},
 {g:'AUDIO',id:'8',n:'Global Audio Output',p:63,o:S=>['Off',...(S.mode==4?AIN():['SDI1']),'AES.EBU','MADI BNC','MADI Fiber','Sig Gen 1KHz','Sig Gen 400Hz','Mute','Mix Down 1 L:R',...(S.mode==4?['Mix Down 2 L:R']:[])],d:'Off',w:'Sends one source to every audio output at once. Off lets each output have its own source.'},
 {g:'AUDIO',id:'9',n:'Reset Mapped Output',p:63,t:'take',o:S=>['Choose a Map',...(S.mode==4?AIN():['SDI1']),'AES.EBU','MADI BNC','MADI Fiber','All'],w:'Sets the routing of one output, or of all, back to the factory routing.'},
 // ---- PRESET
 {g:'PRESET',id:'1',n:'Factory Preset',p:64,t:'factory',w:'Sets almost everything back to factory values: hold ADJUST for 4 seconds. Network settings, user preferences and stored presets stay.'},
 ...Array.from({length:40},(_,i)=>({g:'PRESET',id:'1.'+(i+1),n:'Preset #'+(i+1),fam:'pre',p:64,pm:1,t:'preset',o:['Recall','Edit Name','Store'],w:'Turn ADJUST to Recall, Edit Name or Store, then push it. There are 40 presets for each mode.',x:'In Four Channel Mode a preset holds all four channels. Loading one changes all of them.'})),
 // ---- INPUT
 {g:'INPUT',id:'1',n:'Input',p:65,o:S=>S.mode==4?[...N8.map(i=>'SDI'+i),'1/2 DualLink','3/4 DualLink','5/6 DualLink','7/8 DualLink']:[...N8.map(i=>'SDI'+i),'1/2 DualLink','3/4 DualLink','5/6 DualLink','7/8 DualLink','1-4 Quad Link','5-8 Quad Link'],d:(S,c)=>S.mode==4?'SDI'+c[3]:'1-4 Quad Link',w:'Which SDI input this video channel uses. Inputs 5 to 8 need SFP modules.'},
 {g:'INPUT',id:'2',n:'Loss of Input',p:66,o:['Black','Freeze'],d:'Black',w:'What goes out when the input signal disappears: black, or the last good picture.'},
 {g:'INPUT',id:'3',n:'Reverse Telecine',p:66,o:['Off','Auto'],d:'Off',w:'Takes out the extra fields from film material with 3:2 pulldown. Leave it off for other material.'},
 {g:'INPUT',id:'4',n:'Input Scan Format',p:67,o:['Auto','Progressive','Interlaced'],d:'Auto',w:'Tells the unit if the source is progressive or interlaced. Normally only needed when a 1080PsF25 source is read as interlaced.'},
 {g:'INPUT',id:'5',n:'Input Image Mapping',m:1,p:67,o:['Auto','Quadrant','2SI'],d:'Auto',w:'How a 4K picture is divided over the cables: four quarters, or interleaved samples.'},
 // ---- ANC
 {g:'ANC',id:'1.1',n:'AFD Out',p:[67,68],o:['Off','Auto','>16:9','Full Frame','Pillarbox','Letterbox','14:9','4:3 Alt 14:9','16:9 Alt 14:9','16:9 Alt 4:3'],d:'Off',w:'Adds a code to the output that tells other equipment how the picture fills the frame. Your own picture does not change.'},
 {g:'ANC',id:'1.2',n:'AFD Output Lines',p:68,r:[9,42,1],d:10,w:'On which video line that code is placed.'},
 {g:'ANC',id:'1.3',n:'Down Convert AFD dfl',p:68,o:['Hold Last','Crop','Anamorphic','14x9','Letterbox'],d:'Hold Last',w:'What to do when Down Convert Mode is Auto AFD but the input has no code.'},
 {g:'ANC',id:'2',n:'Caption Xlator',p:[68,69],o:OFFON,d:'Off',w:'Translates SD closed captions to HD captions.'},
 {g:'ANC',id:'3',n:'SD Line 21 Blanking',p:69,o:['Blank','Pass','Auto Blank'],w:'Whether the SD caption line is removed from the picture. Auto Blank does it only when there are captions.'},
 {g:'ANC',id:'4',n:'Override VPID',p:70,o:OFFON,d:'Off',w:'Lets you change the ID in the output signal that names its colours and its dynamic range.'},
 {g:'ANC',id:'4.1',n:'Colorimetry',p:70,on:(S,c)=>S.get('ANC','4',c)=='On',o:['Auto','BT.709','BT.2020'],d:'Auto',w:'Colour space written in the ID.'},
 {g:'ANC',id:'4.2',n:'Transfer Characteristic',p:70,on:(S,c)=>S.get('ANC','4',c)=='On',o:['Auto','SDR','HLG','PQ'],d:'Auto',w:'Dynamic range type written in the ID.'},
 {g:'ANC',id:'5',n:'SDI Mon Override VPID',m:1,enh:1,p:70,o:OFFON,d:'Off',w:'The same for the SDI monitor output, when input and output are both 4K or UltraHD.'},
 {g:'ANC',id:'6',n:'Timecode Xlator',p:70,o:OFFON,d:'Off',w:'Keeps timecode when the unit converts, and adapts it to the new format. When off, timecode is lost during a conversion.'},
 // ---- COLOR
 {g:'COLOR',id:'1.0',n:'Proc Amp Enable',p:71,mem:1,o:OFFON,d:'Off',w:'Switches on the controls for gain, black, hue and saturation. Each input remembers its own values.'},
 ...[['Gain',[0,1.5,.01],1,'',2,'Brightness of the whole picture. 0 is black, 1 is normal.'],['Black',[-20,20,.5],0,'IRE',1,'Black level.'],['Hue',[-179,180,1],0,'deg',0,'Turns all colours around the colour wheel.'],['Sat',[0,1.5,.01],1,'',2,'Strength of the colours. 0 is black and white, 1 is normal.']].map(([n,r,d,u,f,w],i)=>({g:'COLOR',id:'1.'+(i+1),n:'Proc Amp '+n,p:71,mem:1,on:(S,c)=>S.get('COLOR','1.0',c)=='On',r,d,u,f,w})),
 {g:'COLOR',id:'2.0',n:'Color Corrector (RGB)',p:72,mem:1,o:OFFON,d:'Off',w:'Switches on separate gain, black and gamma for red, green and blue. Each input remembers its own values.'},
 ...['Red','Green','Blue'].flatMap((c,i)=>[['Gain',[0,1.5,.01],1,'',2],['Black Level',[-20,20,.5],0,'IRE',1],['Gamma',[-1,1,.01],0,'',2]].map(([n,r,d,u,f],j)=>({g:'COLOR',id:'2.'+(i*3+j+1),n:`CC ${c} ${n}`,fam:'cc'+j,p:72,mem:1,on:(S,q)=>S.get('COLOR','2.0',q)=='On',r,d,u,f,w:['Strength of this colour.','Black level of this colour.','Mid tones of this colour.'][j]}))),
 {g:'COLOR',id:'16.0',n:'Video Legalizer',p:72,o:['Off','YUV','RGB'],d:'Off',w:'Clips signal levels that are too high or too low for broadcast.'},
 {g:'COLOR',id:'16.1',n:'Legalizer White Clip',p:73,on:(S,c)=>S.get('COLOR','16.0',c)=='YUV',r:[80,120,.5],d:100,u:'IRE',f:1,w:'Highest white level.'},
 {g:'COLOR',id:'16.2',n:'Legalizer Black Clip',p:73,on:(S,c)=>S.get('COLOR','16.0',c)=='YUV',r:[-10,20,.5],d:0,u:'IRE',f:1,w:'Lowest black level.'},
 {g:'COLOR',id:'16.3',n:'Legalizer Chroma Clip',p:73,on:(S,c)=>S.get('COLOR','16.0',c)=='YUV',r:[60,140,.5],d:100,u:'%',f:1,w:'Highest colour level.'},
 // ---- FORMAT
 {g:'FORMAT',id:'1',n:'Output Format',dn:'Vid Output Format',p:73,fm:1,o:S=>['Follow Input','Follow Ref',...fsFormats(S.mode,S.get('VIDEO','1'))],d:'Follow Input',w:'Size and frame rate of the output. You see only the formats that fit Output Frame Rate.'},
 {g:'FORMAT',id:'1.1',n:'SDI Monitor Format',m:1,enh:1,p:74,o:S=>['Follow',...fsMon(S.get('VIDEO','1'))],d:'Follow',w:'Gives the SDI monitor output its own, smaller format. Only when input and output are both 4K or UltraHD.'},
 {g:'FORMAT',id:'3.0',n:c=>'Link Cfg SDI'+c[3],nn:'Link Config SDI1, 2, 3, 4',m:4,p:74,o:['Sngl Link LvlA','Dual Link','Sngl Link LvlB'],d:'Sngl Link LvlA',w:'How 1080p50/60 is sent: in one cable, as level A or B, or over two cables.'},
 {g:'FORMAT',id:'3.1',n:c=>'Level B SDI'+c[3],nn:'Level B SDI1, 2, 3, 4',m:4,p:75,on:(S,c)=>S.get('FORMAT','3.0',c)=='Sngl Link LvlB',o:(S,c)=>['Vid'+c[3],+c[3]<3?'Vid1 + Vid 2':'Vid3 + Vid 4'],d:(S,c)=>'Vid'+c[3],w:'With level B, one cable can carry two channels.'},
 {g:'FORMAT',id:'3.0',k:'q',n:'Link Config SDI1-4',m:1,p:75,o:['QuadLnk Lvl A','QuadLnk LvlB','Sngl Lnk LvlA','Dual Link','Sngl Lnk LvlB'],d:'QuadLnk Lvl A',w:'How the BNC outputs carry the signal: over four, two or one cable.'},
 {g:'FORMAT',id:'4.0',n:'Link Config SDI5-8',m:1,p:75,o:['QuadLnk Lvl A','QuadLnk Lvl B','Sngl Lnk LvlA','Dual Link','Sngl Lnk LvlB'],d:'QuadLnk Lvl A',w:'The same for the SFP outputs. Single link level A can also be 6G or 12G here.'},
 {g:'FORMAT',id:'5',n:'Output Image Mapping',m:1,p:76,o:['Quadrant','2SI'],d:'Quadrant',w:'How a 4K output is divided over the cables. The 2SI light goes on with 2SI.'},
 {g:'FORMAT',id:'6',n:'SD Aspect Ratio',p:76,o:['Off','Letterbox','H Crop','Pillarbox','V Crop','14x9'],d:'Off',w:'Changes the picture shape from SD to SD. It has no effect with other formats.'},
 {g:'FORMAT',id:'7',n:'Upconvert Mode',p:77,o:['4x3 Pillar','14x9 Pillar','Full Screen','LB to Full','Wide Zoom'],d:'4x3 Pillar',w:'How a narrow picture fills a wide one, such as SD to HD: with bars at the sides, stretched or zoomed.'},
 {g:'FORMAT',id:'8',n:'Down Convert Mode',p:78,o:['Crop','Anamorphic','14:9','Auto AFD','Letterbox'],d:'Crop',w:'How a wide picture fits a narrow one, such as HD to SD: cut off, squeezed or with bars.'},
 // ---- SCALE
 {g:'SCALE',id:'1.0',n:'Custom Size/Pos',p:79,o:OFFON,d:'Off',w:'Switches on your own size, position and crop.',x:'Not in Single Channel Mode when input and output are both 4K or UltraHD.'},
 ...[['Custom Size',79,[10,200,1],100,'%',0,'Size of the picture.'],['Custom Aspect',79,[-.5,.5,.001],0,'',3,'Makes the picture wider or narrower.'],['Custom H Position',80,[-100,100,1],0,'%',0,'Moves the picture left or right.'],['Custom V Position',80,[-100,100,1],0,'%',0,'Moves the picture up or down.'],...['Left','Right','Top','Bottom'].map(s=>[`Custom ${s} Crop`,80,[10,100,.1],100,'%',1,'Cuts off this side of the picture. 100% cuts nothing.'])].map(([n,p,r,d,u,f,w],i)=>({g:'SCALE',id:'1.'+(i+1),n,fam:i>3?'crop':0,p,ns:1,on:(S,c)=>S.get('SCALE','1.0',c)=='On',r,d,u,f,w})),
 {g:'SCALE',id:'2.0',n:'Region of Interest',p:[80,81],o:['Off','Setup','On Square','On Full'],d:'Off',w:'Uses only a part of the input picture. Setup shows the edges while you set them.',x:'On Full can distort the picture.'},
 ...['Left','Right','Top','Bottom'].map((s,i)=>({g:'SCALE',id:'2.'+(i+1),n:'ROI '+s,fam:'roi',p:81,on:(S,c)=>S.get('SCALE','2.0',c)!='Off',r:[10,100,.1],d:100,u:'%',f:1,w:'This edge of the part you use.'})),
 {g:'SCALE',id:'3.0',n:'1080i Output Filter',p:81,o:OFFON,d:'Off',w:'Softens fine detail in a 1080i output, against flicker with fast motion.'},
 {g:'SCALE',id:'3.1',ns:1,n:'1080i Output Filter Adj',p:82,on:(S,c)=>S.get('SCALE','3.0',c)=='On',r:[0,100,1],d:0,w:'Strength of that filter.'},
 {g:'SCALE',id:'4.0',n:'Deinterlacer',p:82,o:['Max','Min'],d:'Max',w:'Motion handling for interlaced video. Try Min if fast motion looks wrong.'},
 // ---- KEYER
 {g:'KEYER',id:'1',n:'Background Fill',p:82,o:S=>['Black','Matte',...(S.mode==4?['Vid 1','Vid 2','Vid 3','Vid 4']:[])],d:'Black',w:'What fills the part of the screen that the picture leaves empty, such as the bars at the sides.'},
 {g:'KEYER',id:'2',n:'Sidebar Edge',p:82,r:[0,128,1],d:0,w:'Makes the side bars wider and the picture in the middle narrower.'},
 ...[['Luma',[0,100,1],50,'%','Brightness of the matte colour.'],['Chroma',[0,100,1],50,'%','Strength of the matte colour.'],['Hue',[0,359,1],0,'deg','Colour of the matte. 0 is red.']].map(([n,r,d,u,w],i)=>({g:'KEYER',id:'3.'+(i+1),n:'Matte '+n,p:83,ns:1,r,d,u,w,wrap:i==2})),
 // ---- TIMING
 {g:'TIMING',id:'1',n:'Maintain A/V Sync',p:[83,84,85],o:OFFON,d:'Off',w:'Moves the sound along when you change the video timing.',x:'Switching it on does not change the delay you already have.'},
 {g:'TIMING',id:'2',n:'Output Timing H',p:[86,87],tm:1,hv:0,r:S=>[0,fsTiming(S)?.[0]??0,1],d:0,wrap:1,w:'Moves the output sideways against the reference, in pixels. Each output format remembers its own value.'},
 {g:'TIMING',id:'3',n:'Output Timing V',p:[86,87],tm:1,hv:1,r:S=>{const v=fsTiming(S)?.[1]??0;return [-v,v,1]},d:0,wrap:1,w:'Moves the output up or down against the reference, in lines.'},
 {g:'TIMING',id:'4',n:'Frame Delay',p:88,r:[0,20,1],d:0,w:'Delays the output by whole frames, on top of the normal delay of the unit.'},
 {g:'TIMING',id:'5',n:'Ch to Ch HFR Sync',p:88,o:OFFON,d:'Off',w:'Keeps channels exactly together at 50, 59.94 and 60 frames per second, such as key and fill.',x:'Needs an interlaced reference signal.'},
 // ---- TSTGEN, FREEZE
 {g:'TSTGEN',id:'1',n:'Test Pattern Gen',p:88,o:OFFON,d:'Off',w:'Sends a test picture to the output of this channel.'},
 {g:'TSTGEN',id:'2',n:'Test Pattern',p:89,o:['SDR Bars 75%','SDR Bars 100%','Black','Flat Field','HDR Bars PQ Narrow Range','HDR Bars PQ Full Range','HDR Bars HLG Narrow Range'],w:'Which test picture. The HDR bars work only with 4Kp, UltraHDp, 2Kp and 1080p.'},
 {g:'FREEZE',id:'1',n:'Freeze Output',p:89,o:OFFON,d:'Off',w:'Holds the current picture on the output for as long as it is on.'},
 // ---- sound
 ...[['EMBED',N8.map(i=>['SDI'+i,16,i])],['AES',[['AES',16,1],['MADI BNC',64,2],['MADIFIB',64,3]]]].flatMap(([a,L])=>{const off=L.length;return [
  ...L.flatMap(([n,c,i])=>[{g:'LEVEL',a,id:i+'.0',n:n+' Level',fam:a+'lm',p:a=='EMBED'?[90,91]:91,o:['Unity','Adjust'],d:'Unity',w:'Unity leaves all channels of this input at normal level. Adjust opens a menu for each channel.'},...Array.from({length:c},(_,j)=>({g:'LEVEL',a,id:`${i}.${j+1}`,n:`${n} Level Ch ${j+1}`,fam:a+'l',p:a=='EMBED'?[90,91]:91,on:S=>S.get('LEVEL',i+'.0',a)=='Adjust',r:[-18,18,.5],d:0,u:'dB',f:1,w:'Level of this channel.'}))]),
  ...L.flatMap(([n,c,i])=>[{g:'LEVEL',a,id:(i+off)+'.0',n:n+' Phase',fam:a+'pm',p:a=='EMBED'?91:92,o:['Unity','Adjust'],d:'Unity',w:'Unity leaves the phase normal. Adjust opens a menu for each channel.'},...Array.from({length:c},(_,j)=>({g:'LEVEL',a,id:`${i+off}.${j+1}`,n:`${n} Phase Ch ${j+1}`,fam:a+'p',p:a=='EMBED'?91:92,on:S=>S.get('LEVEL',(i+off)+'.0',a)=='Adjust',o:['Normal','Invert'],d:'Normal',w:'Turns the phase of this channel around.'}))]),
  ...L.flatMap(([n,c,i])=>[{g:'DELAY',a,id:i+'.0',n:n+' Delay',fam:a+'dm',p:a=='EMBED'?92:93,o:['Global','Channel Pair'],d:'Global',w:'One delay for the whole input, or a delay for each pair of channels.'},{g:'DELAY',a,id:i+'.1',k:'g',n:n+' Delay Global',fam:a+'dg',p:93,on:S=>S.get('DELAY',i+'.0',a)=='Global',r:[-768,48000,1],smp:1,d:0,w:'Delay of all channels of this input. 48 samples are 1 millisecond.'},...Array.from({length:c/2},(_,j)=>({g:'DELAY',a,id:`${i}.${j+1}`,n:`${n} Delay Ch ${j*2+1}/${j*2+2}`,fam:a+'d',p:93,on:S=>S.get('DELAY',i+'.0',a)=='Channel Pair',r:[-768,48000,1],smp:1,d:0,w:'Delay of this pair of channels.'}))])]}),
 ...[1,2,3,4].flatMap(i=>[{g:'MAP',a:'EMBED',id:i+'.0',n:i==1?'Vid 1 Audio Out':`SDI${i} Audio Out`,m:i>1?4:0,fam:'mapm',p:[94,95],pm:1,on:S=>S.get('AUDIO','8')=='Off',o:S=>[...N8.map(q=>`SDI${q} Input`),'AES/EBU In','MADI BNC In','MADI Fiber In','Mix Down 1 L:R',...(S.mode==4?['Mix Down 2 L:R']:[]),'Sig Gen 1KHz','Sig Gen 400Hz','Mute','Map'],d:`SDI${i} Input`,w:'Which sound goes into this video output. Map lets you choose a source for each of the 16 channels.'},...Array.from({length:16},(_,j)=>({g:'MAP',a:'EMBED',id:`${i}.${j+1}`,n:`SDI${i} Output Ch ${j+1}`,m:i>1?4:0,fam:'map',p:94,pm:1,on:S=>S.get('AUDIO','8')=='Off'&&S.get('MAP',i+'.0','EMBED')=='Map',o:S=>[...chans(),'Mix Down 1 L','Mix Down 1 R',...(S.mode==4?['Mix Down 2 L','Mix Down 2 R']:[]),...gens,'Mute'],w:'Source for this channel of the output.'}))])
];
// output timing ranges, p. 87: [largest H, largest V], by output format
const fsTiming=S=>{const f=S.outFmt(S.ch),m=/^(\S+?)(p|PsF|i) ([\d.]+)$/.exec(f||'');if(!m)return null;const [,size,scan,r]=m,R=+r;if(size=='525')return [857,262];if(size=='625')return [863,312];if(size=='1280x720')return R==50?[1979,375]:[1649,375];return [R<24.5?2749:R==25||R==50?2639:2199,562]};
