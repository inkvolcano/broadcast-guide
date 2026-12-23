/* Builds the guides of the discontinued Unicam cameras: HDK-55, HDK-79GX, HDK-97C, HDK-95C, HDK-65C.
   Run: node build-older-cams.js [55 79GX ...]. It writes index.html, device.js, menus.js, menu.html, site.json (and quirks.js only when missing) into ../ikegami-hdk<name>/.
   Starting point are the finished HDK-73 (FA-55) and HDK-99 (FA-97A) guides, because the cameras share the body and most controls. Everything that differs in a camera's own manual is set here:
   values, options, menu tables and page numbers. Change facts here, not in the written files.
   M.pg: page in the HDK-99 manual -> page with the same text in this manual (compared by text, connector and menu pages looked up one by one). */
const fs=require('fs'),vm=require('vm'),path=require('path'),R=path.join(__dirname,'..');
const load=d=>{let g;const w={Guide:x=>g=x,console};w.window=w;w.CAM_MENUS=0;vm.createContext(w);for(const f of['menus.js','device.js'])vm.runInContext(fs.readFileSync(`${R}/${d}/${f}`,'utf8'),w);return {g,m:w.CAM_MENUS}};
const B73=load('ikegami-hdk73'),B99=load('ikegami-hdk99');
const OO='ON|OFF',H='-100..+100',T='OFF|ON-0.3s|ON-0.5s|ON-0.7s|ON-1.0s|ON-1.5s|ON-2.0s',ED='ENABLE|DISABLE',CAL='OFF|CAL100%|CAL200%|CAL300%|CAL400%|CAL600%';
const span=(a,b,d)=>Object.fromEntries(Array.from({length:b-a+1},(_,i)=>[a+i,a+i+d]));
const P97={...span(12,84,0),105:98,106:99,108:101,115:107,116:108,120:112,131:121,132:122,133:123,134:124,135:125,136:126,137:128,138:129,139:130,140:131,141:132,142:133};
const C97={fam:'97',fa:'FA-97',n:3,pg:P97,gainp:87,cable:'3000 m with the CCU-970',filt:{A:'CROSS (star effect filter)',B:'3200K',C:'4300K',D:'6300K',E:'8000K'},nd:{1:'CAP, no light',2:'100% of the light',3:'25%',4:'6.2%',5:'1.6%'},filtp:[15,30],
 gain:['+3dB','+6dB','M can be -3 to +9 dB and H +3 to +12 dB. +12 dB and more is an option.'],
 pages:{m3:93,lens:93,card:99,load:101,pre:107},simple:['VF DISPLAY','VF DTL','RETURN SELECT MODE','FILTER SERVO MODE','COLOR VF MODE','INFORMATION'],top:['VF DISPLAY','VF DTL','MIC GAIN CONTROL','RETURN SELECT MODE','FILTER SERVO MODE','VF MODE','SW FUNCTION','INFORMATION'],
 top3:['SCAN FORMAT SELECT','CPU SYSTEM CONTROL','AUTO IRIS SET','AUTO SETUP MODE','LENS SELECT','LEVEL ADJUST','PROCESS MODE','CUSTOM GAMMA DATA','PRESET FILE LOAD'],sensor:'three 2/3-inch CMOS sensors'};
const MODELS={
'55':{fam:'73',fa:'FA-55',n:3,hash:'c2e719969b668e4a065263b020a31ce9',ed:'1206',size:'5.1 MB',prod:1031,
 pg:{...span(12,65,0),...span(66,84,-2),66:66,67:67,105:95,106:96,108:97,115:103,116:104,120:109,131:119,132:120,133:121,134:122,135:123,136:124,137:126,138:127,139:128,140:129,141:130,142:131},gainp:85,cable:'2000 m with the BSF-55',sensor:'three 2/3-inch CCD sensors',
 filt:{A:'3200K',B:'4300K',C:'6300K',D:'8000K'},nd:{1:'100% of the light',2:'25%',3:'6.2%',4:'1.6%'},filtp:[15,30],gain:['-3dB','+6dB','M can be -6 to +12 dB and H -3 to +18 dB.'],
 pages:{m3:90,lens:90,card:96,load:97,pre:103},x08:1,top:['VF DISPLAY','VF DTL','VF MODE','FOCUS ASSIST','MIC GAIN CONTROL','RETURN SELECT MODE','FILTER SERVO MODE','SW FUNCTION','INFORMATION'],
 top3:['SCAN FORMAT SELECT','CPU SYSTEM CONTROL','AUTO IRIS SET','AWB/ABB MODE','LENS SELECT','LEVEL ADJUST','PROCESS MODE','PRESET FILE LOAD','MENU MODE']},
'79GX':{fam:'73',fa:'FA-55',n:4,hash:'dbf02479a750636e8ea9554523378abf',ed:'1301',size:'5.9 MB',prod:1024,
 pg:{...span(12,78,0),...span(79,84,2),105:100,106:101,108:103,115:109,116:110,120:114,131:123,132:124,133:125,134:126,135:127,136:128,137:130,138:131,139:132,140:133,141:134,142:135},gainp:89,cable:'2000 m with the BSF-55',sensor:'three 2/3-inch CCD sensors',
 filt:{A:'3200K',B:'4300K',C:'5600K',D:'6300K',E:'8000K'},nd:{1:'100% of the light',2:'25%',3:'6.2%',4:'1.6%',5:'CAP, no light'},filtp:[15,30],gain:['-3dB','+6dB','M can be -6 to +12 dB and H -3 to +18 dB.'],
 pages:{m3:95,lens:95,card:101,load:103,pre:109},x08:1,top:['VF DISPLAY','VF DTL','VF MODE','FOCUS ASSIST','MIC GAIN CONTROL','RETURN SELECT MODE','FILTER SERVO MODE','SW FUNCTION','INFORMATION'],
 top3:['SCAN FORMAT SELECT','CPU SYSTEM CONTROL','AUTO IRIS SET','AWB/ABB MODE','LENS SELECT','LEVEL ADJUST','PROCESS MODE','PRESET FILE LOAD','MENU MODE']},
'97C':{...C97,hash:'b66170aa978cd361c3c65bc035f8cb29',ed:'1303',size:'6.7 MB',prod:1014,x08:1},
'95C':{...C97,hash:'6dd63dd55d4f34f55399f178c65cac44',ed:'1407',size:'6.5 MB',prod:1015},
'65C':{...C97,hash:'4847260ea790708ab47a357ed26a754f',ed:'1501',size:'6.9 MB',prod:1030}};

/* ---- menus ---- */
function menus(v,M){
 const old=v=='55'||v=='79GX',src=n=>JSON.parse(JSON.stringify(B73.m.flatMap(p=>p.groups).find(g=>g.n==n))),bs=old?'base station':'CCU';
 /* group from the HDK-73 table, its page set, and items replaced (name -> [new row]), removed or added */
 const G=(n,p,ch={},o={})=>{const g=src(n);g.p=p;g.items=g.items.filter(x=>ch[x[0]]!==null).map(x=>{const y=ch[x[0]]?[x[0],...ch[x[0]]]:x.slice();if(y[3]===undefined)y[3]=x[3];y.length=4;return y});return Object.assign(g,o,{p})};
 const X=(n,p,what,items)=>({n,p,what,items}),add=(g,i,...r)=>(g.items.splice(i<0?g.items.length:i,0,...r),g);
 const pm=old?{'55':{a:83,b:84,i:85,v:85,f:86,s:86,r:87,l:87,q:88,c:88,z:88},'79GX':{a:87,b:88,i:89,v:89,f:90,s:90,r:91,l:91,q:92,c:93,z:93}}[v]:{a:85,b:86,i:86,v:87,f:87,s:88,r:89,l:90,q:90,c:91,z:91,t:v=='97C'?86:85};
 const num=p=>`MENU (${p}/${M.n})`;
 const m1=[G('VF DISPLAY',pm.a,{'CENTER MARKER':['ON',OO,'Shows a marker in the middle of the picture.'],'SIDE MASK':['OFF','OFF|ON-4:3|ON-13:9|ON-16:9']}),
  G('VF DTL',old?pm.a:pm.t,{'V FILTER':null,...(old?{}:{'NOISE SUP':['0','0..10']})})];
 if(!old){m1[1].items.find(x=>x[0]=='VF DTL')[2]='1..100'}
 if(old)m1.push(G('VF MODE',pm.a),G('FOCUS ASSIST',pm.b,{'AREA ON/OFF SW':['NONE','LENS VTR|NONE'],' AREA SIZE':['15','1..100','Size of the area; 100 is the whole screen.'],' AREA LEVEL':['60%','25..100%','Picture level in the area.'],' AREA COLOR':['MONO','MONO|COLOR|NEGA','Black and white, colour or negative.'],' EDGE COLOR':['MONO','MONO|CYAN|MAGENTA|YELLOW|GREEN|RED|BLUE','Colour of the edges.']}));
 m1.push(G('MIC GAIN CONTROL',old?pm.b:pm.t),G('RETURN SELECT MODE',pm.b,old?{'VTR SW SEL':['RET-2','RET-2|MIC','Job of the VTR button on the lens. It is fixed to FOCUS ASST when that button is the focus assist trigger.']}:{'VTR SW SEL':['RET-2','RET-2|MIC','Job of the VTR button on the lens.']}),G('FILTER SERVO MODE',pm.b));
 if(!old)m1.push(X(v?'VF MODE':'',86,'Type of viewfinder. The simple menu calls it COLOR VF MODE.',[['COLOR VF','AUTO','AUTO|ON','AUTO recognises a colour viewfinder. ON always sends it a colour signal.'],['FRONT TALLY','ENABLE',ED,'Lets the front tally lamp work.']]));
 m1.push(G('SW FUNCTION',pm.b),old?G('INFORMATION',pm.i,{'VERSION':['---','','Shows the software and hardware versions: MPU ROM, D.PROC (PRE), D.PROC (POST), OPT-PULSE, DRIVE PULSE, MPU and SDI-TRX.']}):
  X('INFORMATION',86,'Read-only information.',[['MPU MODULE SW','---','','Shows the switch settings on the processor board.'],['WORKING TIME','---','','Shows the total running time of the camera.'],['SUB TIME','---','RESET','Shows running time that you can set back to zero.'],['ROM NO.','---','','Shows the software version of the processor board.'],['CHECK SUM','---','','Shows the check number of the software.']]));
 const m2=[old?add(G('VIDEO OUTPUT MODE',pm.v,{'MON SDI OUT':['VF','VF|MAIN|RETURN','Picture on MON SDI: same as the viewfinder, main picture or return.']}),-1,['VBS SET UP','0%','0%|7.5%','Black level step on the down-converted output. Always 0 in 1080i at 50 Hz.']):
   X('VIDEO OUTPUT MODE',87,'What each video connector sends out.',[['SDI OUT','CAM','CAM|HD Q-TV|CAM(1.5G)','Picture on HD SDI OUT: the camera, or the HD teleprompter picture from the CCU. CAM(1.5G) is only for 1080p at 59.94 or 50.'],['VF SELECT','Y','Y|R|G|B|R+G+B|R/G/B','Which part of the picture the viewfinder gets. R/G/B needs a colour viewfinder.'],['MONITOR OUT','MONI','MON|SYNC','Signal on the analog monitor output: monitor picture or tri-level sync.'],['MONI SDI OUT','MONI','MONI|VF|RETURN|HD Q-TV','Picture on MON SDI: monitor, viewfinder, or the return or HD teleprompter picture from the CCU.']]),
  old?G('MID/HIGH GAIN MODE',pm.v,{'MID GAIN':['-3dB','-6..+12dB','Gain in position M.'],'HIGH GAIN':['+6dB','-3..+18dB','Gain in position H.']}):G('MID/HIGH GAIN MODE',87,{'MID GAIN':['+3dB','-3..+9dB','Gain in position M. It must be lower than HIGH GAIN.'],'HIGH GAIN':['+6dB','+3..+12dB','Gain in position H. It must be higher than MID GAIN.']}),
  G('BATTERY WARNING',pm.v),G('BARS MODE',pm.v),
  old?G('FAN CONTROL',pm.f,{'VF CONT':['---','','Shows the speed of the viewfinder control fan.']}):X('FAN CONTROL',87,'Cooling fans.',[['FAN CONT MODE','AUTO','AUTO|SLOW|MANUAL|FAST','AUTO follows the temperature. SLOW runs very slowly for 5 minutes, then goes back to AUTO. MANUAL lets you set each fan. FAST runs at full speed.'],...['HEAD TOP','HEAD SIDE','ADAPTOR'].map(s=>[s,'---','SSLOW|SLOW|NOR|FAST',`Speed of the ${s} fan.`]),['FAN CONDITION','---','','Shows OK for each fan, or NG when it has stopped.']]),
  G('H PHASE CONTROL',pm.f,{'H PHASE':['0.0',H,'Shifts the horizontal timing. Only when the camera works on its own.']}),G('TIME SETTING',pm.f),G('MEMORY CARD',old?pm.f:88)];
 const iris=G('AUTO IRIS SET',pm.r),lens=G('LENS SELECT',pm.l,{'(LENS NAME)':['(---------)','','Shows the name read from a serial lens.'],'EXTENDER':['OFF','','Shows the state of the lens extender: ON-1, ON-2, ON-3, x0.8 CONV or OFF.']});
 if(old){const i=lens.items.findIndex(x=>/x0.8/.test(x[0]));add(lens,i+1,['X0.8 CONV CONT','OFF',OO,'Turn it on to control the 0.8x converter inside the lens. Leave it off when you do not use one.'])}
 const proc=G('PROCESS MODE',pm.q,{'ADVANCED MATRIX':null,'NR MODE':null,...(v=='55'?{'GAMMA TYPE':null}:{}),...(old?{}:{'SMOOTH STEP GAIN':null,'SMOOTH STEP ECC':null}),'HI-LIGHT DTL':['ON',OO],' GAIN':['0.0','1..100'],'SMOOTH KNEE':['TYPE-1','TYPE1|TYPE2|TYPE3|OFF']});
 if(v=='79GX')add(proc,-1,['LINE MIX','OFF',OO,'Works only in 1080P29SF and 1080P25SF. It can lower the vertical resolution.']);
 const cpu=G('CPU SYSTEM CONTROL',pm.s,{'SEMI REMOTE MODE':['OFF',OO,`ON lets you use the gain, white balance, output and SHUTT/SUP-V switches on the camera while a control panel is connected. The panel then cannot control them.`]});
 const awb=old?add(G('AWB/ABB MODE',pm.r,{'AWB WITH A.IRIS':['OFF',OO,'Uses auto iris during white balance. Only when the camera works on its own.']}),3,['ABS MODE','NORMAL','NORMAL|APS|P ONLY','How automatic black shading works: NORMAL, NORMAL plus peak shading (APS), or P ONLY. The manual describes P ONLY as black shading without peak shading.']):
  X('AUTO SETUP MODE',89,'Automatic adjustment of the camera.',[['AUTO SETUP','LEVEL','FULL|LEVEL|F.QUICK|QUICK','FULL adjusts and resets the camera, mainly for maintenance. LEVEL adjusts the video level. F.QUICK and QUICK need no chart.'],['FULL AUTO REF','INT','EXT|INT','Whether FULL uses your own reference (EXT) or the factory reference (INT).'],['AWB WITH A.IRIS','OFF',OO,'Turns automatic iris on during white balance.'],['AWB REFERENCE','ON',OO,'ON aims at your stored setting. OFF matches red and blue to green.'],['ABS MODE FPN','NORMAL','NORMAL|APS|P ONLY','Automatic black shading: black balance and shading, the same plus peak shading (APS), or black balance and peak shading (P ONLY).'],['CHART SEARCH','ENABLE',ED,'Finds the auto setup chart by itself.'],['REFERENCE SET','ABB','FULL|AWB|ABB','Stores a new reference for auto setup, white balance or black level.']]);
 if(old)add(awb,-1,['AUTO BLACK SHADING','---','SET→START','Starts automatic black shading in the way set by ABS MODE.']);
 const scan=v=='55'?G('SCAN FORMAT SELECT',pm.s,{'SCAN MODE':['---','1080I59|1080I50',`Format of the camera. On a base station it follows the base station. The factory setting depends on the country.`]}):v=='79GX'?G('SCAN FORMAT SELECT',pm.s,{'SCAN MODE':['---','1080I59|1080I50|1080P29SF|1080P25SF','Format of the camera. On a base station it follows the base station. The factory setting depends on the country.']}):
  X('SCAN FORMAT SELECT',88,'Picture format when the camera works on its own. With a CCU, the CCU sets it. The factory settings depend on the country.',[['CURRENT','---','','The format in use now.'],['BASE FREQ','---','59.94Hz|50Hz','Base frequency.'],['IMAGE SIZE','---',v=='65C'?'1080I|1080P|720P':'1080I|1080P','Picture size and scanning.'],['FIELD FREQ','---',v=='65C'?'59.94|50|23.98PD|29.97SF|25SF':'59.94|50',v=='65C'?'Picture rate. 23.98PD, 29.97SF and 25SF are for 1080P.':'Picture rate.'],['SUBSAMPLING','---',v=='65C'?'YPbPr422-10bit':'RGB444-12BIT|RGB444-10BIT|YPbPr422-10BIT','How colour is sent.'],['CHANGE FORMAT','READY','READY|EXECUTE|CANCEL','EXECUTE restarts the camera in the chosen format.']]);
 const m3=[scan,cpu,iris,awb,lens,G('LEVEL ADJUST',pm.q),proc];
 if(v!='55'){const spd='The table lists 1/100 to 1/2000 for PRESET and 1/63.4 to 1/1983 for VARIABLE. Page 76 gives 1/60.2 to 1/2040 at 59.94 Hz and 1/50.2 to 1/2000 at 50 Hz.';
  const c=G('CUSTOM GAMMA DATA',pm.c,{'SELECT':['NORMAL','NORMAL|CINE1|CINE2|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5','Curve to edit.'],'SHUTTER SPEED':['1/100','',spd]});c.what='Makes your own gamma curves (easy mode). The manual lists SHUTTER here too.';
  if(!old){const i=c.items.findIndex(x=>x[0]=='SHUTTER');add(c,i,['FLEXIBLE: DEFAULT RESET','READY','CANCEL|EXECUTE','Goes back to the original custom curve.'],['FLEXIBLE: SELECT','NORMAL','NORMAL|CUSTOM1|CUSTOM2|CUSTOM3|CUSTOM4|CUSTOM5','Flexible mode changes a curve you already made. This picks the curve.'],['FLEXIBLE: POINT','100%','15..440%','Input level where the change is centred.'],['FLEXIBLE: WIDTH','60%','20..100%','Width of the range that changes.'],['FLEXIBLE: LEVEL','0','-100..100','How much that range changes.'],['FLEXIBLE: CAL','OFF',CAL,'Test signal for checking the curve.'])}
  m3.push(c)}
 m3.push(G('PRESET FILE LOAD',pm.z));
 const eng=X('MENU MODE',pm.z,'Opens the engineer pages. The manual does not list what is on them.',[['ENGINEER MENU','OFF','OFF|ON','Shows the engineer menu. Goes back to OFF when the camera is switched off.']]);
 if(v=='55')m3.push(eng);
 const out=[{n:num(1),groups:m1},{n:num(2),groups:m2},{n:num(3),groups:m3}];
 if(v=='79GX')out.push({n:num(4),groups:[X('DIGITAL EXTENDER MODE',93,'Enlarges the picture electronically.',[['DIGITAL EXTENDER','OFF',OO,'Turns the digital extender on.'],['MAGNIFICATION','x1.5','x1.5|x2|x3|x4','How much the picture is enlarged.'],['HEAD SW CONTROL','ENABLE',ED,'Lets the rotary switch on the camera control the digital extender.'],['PUSH SET SW','ON/OFF','ON/OFF|MAG','What that switch does: only on and off, or also the magnification.']]),eng]});
 const fix=s=>typeof s=='string'?s.replace(/base station/g,bs):s;
 for(const p of out)for(const g of p.groups){g.what=fix(g.what);for(const x of g.items)x[3]=fix(x[3])}
 return out}

/* ---- controls and tasks ---- */
function device(v,M,CM){
 const old=M.fam=='73',B=old?B73:B99,g=JSON.parse(JSON.stringify(B.g)),p99=Object.fromEntries(B99.g.controls.map(c=>[c.id,c.p])),miss=[];
 const mp=p=>{const l=[].concat(p).map(n=>{if(!(n in M.pg)&&n!=88)miss.push(n);return n==88?M.gainp:M.pg[n]}).filter(Boolean);return l.length>1?[...new Set(l)]:l[0]};
 const find=(grp,it)=>{for(let i=0;i<CM.length;i++)for(let j=0;j<CM[i].groups.length;j++){const G=CM[i].groups[j];if(G.n!=grp)continue;const l=it?G.items.findIndex(x=>x[0].trim()==it):0;if(l>=0)return `${i}-${j}-${l}`}miss.push('go '+grp+'/'+it)};
 const bs=s=>old?s:s.replace(/base station/g,'CCU'),mt=s=>s.replace(/MENU \((\d)\/4\)/g,(_,n)=>n=='4'?`MENU (${M.n}/${M.n})`:`MENU (${n}/${M.n})`);
 const deep=o=>typeof o=='string'?mt(bs(o)):Array.isArray(o)?o.map(deep):o&&typeof o=='object'?Object.fromEntries(Object.entries(o).map(([k,x])=>[k,k=='p'||k=='go'?x:deep(x)])):o;
 let C=g.controls.map(c=>{c=deep(c);c.p=mp(p99[c.id]??22);if(c.est===undefined)delete c.est;return c}).filter(c=>c.id!='fkeys'&&c.id!='vfmenu');
 const AW=v=='55'?[66,67,68]:[68,70,71];
 const set=(id,o)=>{const c=C.find(x=>x.id==id);if(!c)throw id;Object.assign(c,o)},L=o=>Object.entries(o);
 set('ccf',{p:M.filtp,pos:L(M.filt),what:old?'Selects the electric colour conversion (ECC) filter that suits the light.':'Selects the colour conversion filter that suits the light.'});set('ndf',{p:M.filtp,pos:L(M.nd)});
 set('powerled',{what:'Shows green when the camera is on and red in standby.'});
 if(old)set('power',{pos:[['BS/CCU','Power from the base station or CCU over the camera cable'],['OFF','Camera is off'],['EXT','Power from an external AC adapter']]});
 set('shutt',{spec:[['Preset speeds','1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000'],['Variable, 59.94 Hz','1/60.2 to 1/2040'],['Variable, 50 Hz','1/50.2 to 1/2000']],...(v=='79GX'?{spec:[['Preset speeds','1 s, 1/2, 1/3, 1/4, 1/5, 1/6, 1/8, 1/10, 1/15, 1/100, 1/120, 1/250, 1/500, 1/1000, 1/2000'],['Variable, 59.94 Hz','1/60.2 to 1/2040'],['Variable, 50 Hz','1/50.2 to 1/2000']]}:{})});
 const shutUse=C.find(c=>c.id=='shutt');shutUse.warn=`A faster shutter or Super-V makes the camera less sensitive. On a ${old?'base station':'CCU'} you set the shutter from the control panel.`;
 const awb=C.find(c=>c.id=='awb');awb.pos=[['AWB','Automatic white balance'],['ABB','Automatic black balance; the iris closes by itself'],['Hold at ABB','Black shading follows when the black balance is done']];awb.p=[15,...AW];set('awbsel',{p:[16,AW[0]]});
 set('gain',{p:mp([16,79,88]),pos:[['0','Normal, 0 dB'],['M',`MID GAIN from the menu, ${M.gain[0].replace('dB',' dB')} from the factory`],['H',`HIGH GAIN from the menu, ${M.gain[1].replace('dB',' dB')} from the factory`]],use:M.gain[2],go:find('MID/HIGH GAIN MODE','MID GAIN')});
 set('camconn',{spec:[['Contacts (SMPTE type)','2 optical, 2 control, 2 power'],['Other version','OPS series connector'],['Longest cable',M.cable]]});C.find(c=>c.id=='camconn').p=[18,mp(134),52];
 set('card',{go:find('MEMORY CARD')});set('sdi',{go:find('VIDEO OUTPUT MODE','SDI OUT')});set('monsdi',{go:find('VIDEO OUTPUT MODE',old?'MON SDI OUT':'MONI SDI OUT')});if(old)set('aux',{p:23,go:find('VIDEO OUTPUT MODE','AUX ANA OUT')});
 delete C.find(c=>c.id=='ear').use;delete C.find(c=>c.id=='ear').go;C.find(c=>c.id=='ear').use='The manual says it carries sound when you play back a recorder.';
 set('exp',{what:'Connects system expansion equipment such as the SE-H700.'});
 set('dcout',{spec:[['Output',old?'12 V, 0.5 A':'12 V, 1.0 A at most'],['Connector','3-pin; A +12 V, B return, C not used']]});
 set('tallysw',{pos:[['ON','Lights work. The switch is marked ACT'],['OFF','Lights stay off']]});
 set('fvr',{pos:[['INCOM-1','Side controls work for headset 1. Marked INC1 FRONT'],['OFF','Side controls are off; use the rear knobs. Marked REAR'],['INCOM-2','Side controls work for headset 2. Marked INC2 FRONT']]});
 for(const id of['icmic','icpgm','icphone']){const c=C.find(x=>x.id==id);c.use='Works only when INCOM FRONT VR SELECT on the rear is set to INCOM-1 or INCOM-2.'}
 set('ic1',{label:'INCOM 1'});set('ic2',{label:'INCOM 2'});if(!old){set('ic1',{p:[23,46,125,126]})}
 for(const id of['ic1','ic2']){const c=C.find(x=>x.id==id);c.p=[id=='ic2'?22:old?24:23,46,mp(135),mp(136)]}
 set('mic1p',{p:[23,58]});set('mic2p',{p:[23,58]});set('monsdi',{p:[24,51]});
 set('vfb',{p:[14,25,27,28],use:'The model shown in the manual is the VF421HD, with a 2-inch black and white screen. Lights inside show tally, low battery (BATT), a non-standard setting (!) and the lens extender (EXT).'});
 set('peak',{p:26});set('contr',{p:26});set('bri',{p:26});
 const i=C.findIndex(c=>c.id=='bri');
 C.splice(i+1,0,{id:'zebsw',g:'vf',n:'ZEBRA switch',p:[26,27],what:'Shows stripes in the viewfinder where the picture is brighter than the level set in the menu.',label:'ZEBRA',pos:[['ON','Zebra pattern shows'],['OFF','No zebra pattern']],go:find('VF DISPLAY','ZEBRA1 DETECT')},
  {id:'tallyv',g:'vf',n:'TALLY switch',p:26,what:'Sets how bright the front tally lamp is.',label:'TALLY',pos:[['HIGH','Bright'],['OFF','Always off'],['LOW','Dim']]});
 set('ftally',{what:'Lights when the camera gets a red tally signal: on air or recording. It stays off when the TALLY switch is OFF.'});
 if(!old){const j=C.findIndex(c=>c.id=='aux');if(j>=0)C.splice(j,1)}
 const W=B73.g.tasks.map(t=>deep(JSON.parse(JSON.stringify(t)))),p9=n=>B99.g.tasks.find(t=>t.n==n)?.p;
 for(const t of W){t.p=[].concat(mp(p9(t.n)));if(t.c)t.c=t.c.filter(c=>C.some(x=>x.id==c));
  if(t.go){const [a,b,l]=t.go.split('-').map(Number),o=B73.m[a].groups[b];t.go=find(o.n,o.items[l][0].trim())}}
 const tk=n=>W.find(t=>t.n==n);tk('Change the gain').go=find('MID/HIGH GAIN MODE','MID GAIN');
 tk('Set the white balance automatically').p=AW[0]==66?[66]:[68,69];tk('Set the black balance automatically').p=[AW[1]];
 W.splice(3,0,{n:'Correct uneven blacks (black shading)',say:'black shading, uneven black, abb',steps:['Set the AWB/ABB switch to ABB and hold it there. The iris closes and black balance runs first.','Let go when the viewfinder shows A.BLK SHADE BLACK SHADE.','Check that the viewfinder says OK.'],c:['awb'],p:[AW[2]]});
 if(!old)W.splice(4,0,{n:'Set the picture levels automatically',say:'auto setup, level setup, daily setup, chart',steps:['Shoot the auto setup chart. It must be straight in the picture and evenly lit.','Set the CC FILTER and ND FILTER to suit the light. Press FILTER HEAD first if the camera has no control of the filters.','Choose LEVEL in MENU (3/3), AUTO SETUP MODE, AUTO SETUP. FULL is for after maintenance.','Check that the viewfinder shows OK beside Judgement.'],c:['ccf','ndf','filthead'],go:find('AUTO SETUP MODE','AUTO SETUP'),p:[65,67]});
 const sh=tk('Make the viewfinder sharp');sh.p=[26,62];
 W.push({n:'Show zebra stripes',say:'zebra, overexposed, too bright, exposure warning, belichting',steps:['Set the ZEBRA switch on the viewfinder to ON.',`Set the levels with ZEBRA1 DETECT and ZEBRA2 DETECT in ${CM[0].n}, VF DISPLAY.`],c:['zebsw'],go:find('VF DISPLAY','ZEBRA1 DETECT'),p:[26,CM[0].groups[0].p]},
  {n:'Dim the front tally lamp',say:'red light, tally off, on air light',steps:['Set the TALLY switch on the viewfinder to LOW, or to OFF to keep the lamp dark.'],c:['tallyv','ftally'],p:[26]},
  {n:'Fit a lens',say:'mount lens, attach lens, objectief plaatsen',steps:['Put the camera on a tripod or a flat, stable surface.','Push the lens lock lever up and take off the cap.','Line up the pin of the lens with the notch in the mount and slide the lens in level. Support it with your hand.','Push the lever down to lock the lens. Check that there is no play.','Push the lens cable into the LENS connector until it locks and hold the slack in the clamps.'],c:['mount','lenslock','lensconn','fclamp'],p:[41]},
  {n:'Put the camera on a tripod',say:'mount tripod, statief',steps:['Lock the legs, tilt and pan of the tripod.','Put the rear wedge of the camera in the groove of the mount plate and move the camera back slightly.','Put the front wedge in and turn the lock lever until it clicks.','Check that the camera does not wobble.'],p:[39,40]},
  {n:'Take the camera off the tripod',say:'remove from tripod, statief',steps:['Hold the camera by its handle.','Press the red button on the lock lever of the mount plate.','Lift the camera off the plate.'],c:['hand'],p:[40]},
  {n:'Connect a headset',say:'intercom, talk to the control room, koptelefoon',steps:['Turn the intercom volume down.','Plug the headset into INTERCOM-1 on the rear.','Set the INTERCOM-1 MIC switch to ON.','Turn the volume up slowly to a comfortable level.'],c:['ic1','ic1mic','ic1vol'],p:[46]},
  {n:'Get power back after an overload',say:'no power, dead camera, breaker, geen stroom',steps:['Set the POWER switch to OFF.','Push in the breaker on the far side of the camera.'],c:['breaker','power'],p:[mp(120)]});
 if(v=='79GX')W.push({n:'Change the effect filter',say:'effect filter, star filter, cross',steps:['Close the menu.','Hold the SET button on the front until the effect filter text flashes in the viewfinder.','While it flashes, turn the rotary switch to the position you want and press SET.'],c:['set','rotary'],p:[79]},
  {n:'Enlarge the picture electronically',say:'digital extender, digital zoom, closer',steps:['Choose DIGITAL EXTENDER MODE in MENU (4/4).','Set MAGNIFICATION and turn DIGITAL EXTENDER on.'],go:find('DIGITAL EXTENDER MODE','DIGITAL EXTENDER'),p:[93]});
 const url='https://www.ikegami.com/dl/_en/'+M.hash,name='HDK-'+v,menuP=[M.pages.m3>92?mp(82):mp(82),mp(83),mp(84)];
 const out={title:'Ikegami '+name,maker:'Ikegami',intro:`Studio and field HD camera with ${M.sensor} and the ${M.fa} fiber adapter. No longer made. Turn it, pick a control, read what it does.`,example:'intercom',door:{open:'Open switch cover',close:'Close switch cover'},
 manual:{url,name:`${name} (${M.fa}) Operation Manual (PDF)`,date:`edition ${M.ed}, version 1`,...(M.size?{size:M.size}:{}),offset:16,note:'Page links open the PDF on the maker\'s site.'},
 sources:[{n:`Ikegami ${name} product page (discontinued model)`,url:`https://www.ikegami.com/product/detail/${M.prod}/`}],
 dist:g.dist,center:g.center,floor:g.floor,views:g.views,groups:g.groups,controls:C};
 const rest={tasks:W,unsure:[...(M.unsure||[]),...B73.g.unsure.filter(s=>!/rear tally/i.test(s))],
 gaps:['The viewfinder is the VF421HD, drawn from the top, side and front views on page 25.','The manual calls the operator side the "right view" and the other side the "left view", because it looks at the camera from the front.',
  `The menu copy draws only screens the manual pictures: the simple menu, MENU (1/${M.n}), MENU (3/${M.n}), VF DISPLAY, LENS SELECT, MEMORY CARD, SAVE FILE, LOAD FILE and PRESET FILE LOAD. Everything else is a list.`,
  old?`The manual pictures MENU (3/${M.n}) twice: on page ${M.pages.m3} with AWB/ABB MODE, on page ${M.pages.pre} with AUTO SETUP MODE. This page follows page ${M.pages.m3}, which matches the menu tables.`:`The manual pictures MENU (3/3) twice: with CUSTOM GAMMA DATA on page ${M.pages.m3} and without it on page ${M.pages.pre}. This page follows page ${M.pages.m3}.`,
  old?'The ENGINEER menu is named in the manual but not listed.':'The HD TRUNK IN and Q-TV2 connectors (page 24) are options. The manual drawing shows a closed plate in their place, so the model does too.',
  ...(v=='97C'?['LENS SELECT shows X0.8 CONV CONT in the picture on page 93, but the menu table does not explain it.']:[]),
  `This page covers the ${name} head with the ${M.fa} adapter and the VF421HD viewfinder. The ${old?'base station':'CCU'} and control panels have their own manuals.`,
  'The 3D model is built in millimetres from the dimension drawings in the manual and laid over them to check the front and both sides.','The rear view is matched to the controls picture, not to a dimension drawing.',
  'The intercom sockets are drawn as the 5-pin version; other versions exist. The camera connector is drawn as the SMPTE type.','Maker logos are left off the model on purpose.']};
 if(miss.length)console.log(v,'CHECK pages or links:',[...new Set(miss)].join(', '));
 return {out,rest,menuP}}

const J=x=>JSON.stringify(x),rows=a=>'[\n'+a.map(x=>J(x)).join(',\n')+']';
const pick=process.argv.slice(2);
for(const [v,M] of Object.entries(MODELS)){if(pick.length&&!pick.includes(v))continue;
 const d=`${R}/ikegami-hdk${v.toLowerCase()}`,CM=menus(v,M),{out,rest,menuP}=device(v,M,CM),W=(f,s)=>fs.writeFileSync(`${d}/${f}`,s),note=`/* Ikegami HDK-${v}. Written by ikegami-shared/build-older-cams.js: change it there. p = printed page numbers; PDF page = printed page + 16. */\n`;
 fs.mkdirSync(d+'/check',{recursive:true});
 const {controls,...o}=out;
 W('device.js',note+`{let DOOR=()=>{};\nGuide({\n${Object.entries(o).map(([k,x])=>k=='door'?`door:{...${J(x)},set:t=>DOOR(t)}`:`${k}:${Array.isArray(x)&&k!='center'?rows(x):J(x)}`).join(',\n')},\ncontrols:${rows(controls)},\nmenus:{title:'Menus',frame:'menu.html',intro:'The manual pictures some of the menu screens, and those work here. It lists all other settings in tables without showing their screens, so those are plain lists here.',\n tabs:CAM_MENUS.map((P,i)=>({n:P.n,p:${J(menuP)},what:i?'':${J(M.simple?'The simple menu shows some of the items on this page.':'The simple menu has this page only.')},items:P.groups.flatMap((G,j)=>G.items.map((x,l)=>({n:x[0].trim(),at:G.n,what:x[3],opts:(x[2]||'').replace(/(\\d)\\.\\.([+-]?\\d)/g,'$1 to $2').replace(/\\/(0\\.\\d)$/,' in steps of $1').replaceAll('|',', ')+(x[1]!='---'&&x[2]?\`. Initial setting: \${x[1]}\`:''),p:x[4]||G.p,go:\`\${i}-\${j}-\${l}\`})))}))},\n${Object.entries(rest).map(([k,x])=>`${k}:${rows(x)}`).join(',\n')},\nbuild(k){DOOR=UnicamBody(k,${J(v)})}\n});}\n`);
 W('menus.js',note+`window.CAM_MENU_URL=${J(o.manual.url)};\nwindow.CAM_CFG=${J({n:M.n,page:menuP[0],pages:M.pages,top:M.top,top3:M.top3,simple:M.simple,x08:M.x08})};\nwindow.CAM_MENUS=[\n${CM.map(p=>`{n:${J(p.n)},groups:[\n${p.groups.map(x=>' '+J(x)).join(',\n')}]}`).join(',\n')}];\n`);
 const h=fs.readFileSync(`${R}/ikegami-hdk73/menu.html`,'utf8');W('menu.html',h.slice(0,h.lastIndexOf('<script>'))+'<script src="../ikegami-shared/cam-menu.js"></script></body></html>\n');
 W('index.html',fs.readFileSync(`${R}/ikegami-hdk73/index.html`,'utf8').replaceAll('HDK-73','HDK-'+v));
 W('site.json',JSON.stringify({name:'Ikegami HDK-'+v,maker:'Ikegami',type:'camera'},null,1)+'\n');
 if(!fs.existsSync(d+'/quirks.js'))W('quirks.js',"/* From forums and support pages, not from the manual. Format: CONVENTIONS.md, \"Known quirks\". */\nQuirks({none:'Not researched yet for this device.',items:[]});\n");
 console.log(v,controls.length,'controls',rest.tasks.length,'tasks',CM.map(p=>p.groups.reduce((n,x)=>n+x.items.length,0)).join('+'),'settings')}
