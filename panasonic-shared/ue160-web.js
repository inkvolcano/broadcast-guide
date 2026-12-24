/* Black web page of the AW-UE160, AK-UCX100 and AK-UBX100, drawn after the pictures in their manuals. All values are the ones in those pictures.
   Load ptz-web.js and the menu data of the guide first. UE160_WEB(M): M is 'ue160', 'ucx100' or 'ubx100'; P(a,b,c) picks the value (or manual page) for that camera.
   Settings that the camera menu has too take their explanation and range from that menu data (find). */
window.UE160_WEB=M=>{
const at=['ue160','ucx100','ubx100'].indexOf(M),P=(...a)=>a[at],[ue,cx,bx]=[0,1,2].map(i=>i==at),st=!ue,K=PTZ_KIT,{SET,OF,ON,k}=K,name=P('AW-UE160','AK-UCX100','AK-UBX100'),pg=[],miss=[];
const add=(id,n,side,gt,p,rows,x={})=>pg.push({id,n,side,gt,p,rows,...x});
/* ---- the camera menu as a flat list ---- */
const no=s=>String(s).toLowerCase().replace(/[−–]/g,'-').replace(/[^a-z0-9+()_-]/g,''),MI=[];
if(ue)for(const t of UE160_MENU)for(const i of t.items)MI.push({g:no(i.at||t.n),n:no(i.n),i});
else for(const m of cx?UCX_MENUS:UBX_MENUS)for(const s of m.scr){let h='';for(const i of s.items)if(i.h!=null)h=i.h;else MI.push({g:no((s.n||m.n)+h),n:no(i.n),i})}
const find=(g,n)=>{const a=MI.filter(x=>x.n==no(n));return a.find(x=>x.g==no(g))||a.find(x=>x.g.startsWith(no(g)))||a.find(x=>x.g.includes(no(g)))};
/* row from the menu data: cell z<=5> gets its range from the menu */
const R=(g,label,cell,x={})=>{const{mn,...y}=x,f=find(g,mn||label);if(!f&&!y.w)miss.push(M+': '+g+' / '+(mn||label));const i=f?.i||{},o=String(i.opts||'');
 cell=cell.replace(/z(!?)<=([^>]*)>/,(_,b,v)=>{const N=s=>s.replace('−','-').replace('+',''),q=N(o.replace(/−/g,'-')).match(/(-?[\d.]+)[^\d\s…]*\s?(?:…|to )\s?\+?(-?[\d.]+)/)||i.v?.r&&[0,...i.v.r];if(!q&&!y.r){miss.push(M+': range '+g+' / '+label+' '+o);return`z${b}<0..10=${v}~5>`}const[a,c]=y.r||[q[1],q[2]];return`z${b}<${a}..${c}=${v}${y.at!=null?'~'+y.at:''}>`});
 delete y.r;delete y.at;const w=y.w||i.what;return[label,cell,{...y,w:w||'',o:y.o??(o.replace(/\.? ?Factory setting: .*$/,'')||undefined),...(y.f?{}:/Factory setting: /.test(o)?{f:o.replace(/^.*Factory setting: /,'')}:i.def!=null&&i.def!==''?{f:i.def}:{}),...(y.warn||i.warn?{warn:y.warn||i.warn}:{})}]};
/* short notation: # heading | . heading inside the box | - gap | ^group in the camera menu | >name = slider value | name : a,*b | != and !: are greyed out | @name in the menu */
const L=(t,grp='')=>t.trim().split('\n').flatMap(l=>{l=l.trim();if(!l)return[];if(l[0]=='^'){grp=l.slice(1);return[]}if(l=='-')return[['-']];if(l[0]=='#')return[['#',l.slice(1).trim()]];if(l[0]=='.')return[['#',l.slice(1).trim(),'','in']];
 const s=l.match(/^>*/)[0].length,q=/^>*\s*(.*?)\s+(!?)([:=])\s*(.*?)(?:\s+@(.*))?$/.exec(l);if(!q)throw Error('line '+l);const[,n,g,c,v,mn]=q,x={};if(s)x.s=s;if(g)x.d=1;if(mn)x.mn=mn;
 let cell;if(c=='='){const[a,b]=v.split('~');cell=`z${g}<=${a}>`;if(b!=null){const z=b.split(',');x.at=z[0];if(z[1])x.r=[z[1],z[2]]}}else cell=`r${g}<${({0:'*Off,On',1:'Off,*On',o0:'*OFF,ON',o1:'OFF,*ON'}[v]||v).split(',').join('|')}>`;return[R(grp,n,cell,x)]});
const f94='1080/59.94p',f4='2160/59.94p',G=(a,r,x={})=>[a,...r].filter(Boolean);
/* ---- Live ---- */
const lp=P(116,114,76),bars='pic bars',lock=k('Lock(WEB)','','Lock(WEB)');
const swi=o=>`<div class="pr"><button data-g="live" class="${o?'':'lit'}">Stream Menu</button><button data-g="live2" class="${o?'lit':''}">Other Menu</button></div>`;
const cp=[116,117,118,119],live=ue?[['Main area','The picture of the camera. Click in it to bring that spot to the middle.',118],['Compression','Shows the H.264 or the JPEG pictures of the camera.',117],['Stream','Chooses which of the streams you see.',117],['Lock(WEB)','Blocks the controls on this page, so that nobody changes something by accident. The button turns red.',117],['Speed','Speed for pan, tilt and zoom.',118],['Pan/Tilt pad','Moves the camera.',118],['Zoom T / W','T zooms in, W zooms out.',118],['Focus Far / Near','Focus further away or closer, with manual focus.',119],['Focus Auto','Switches between automatic and manual focus. Red means automatic.',119],['Presets','Click a picture to move to that preset.',119],['Preset pages','Shows the next nine presets.',119],['Home','Moves to the home position.',119],['A.Iris Win','Shows the frame in which the automatic iris measures, so that you can drag it. It needs WINDOW SELECT at 5.',122],['Iris','Opens or closes the iris, with manual iris.',120],['Iris Auto','Switches between automatic and manual iris. Red means automatic.',120],['Gain','More or less gain.',120],['WB','Chooses the white balance mode.',120],['AWB','Measures the white balance.',120],['ABB','Measures the black balance.',120],['Shutter','Chooses the shutter.',120],['ND','Chooses the neutral density filter.',120],['Scene/User','Opens the list with which you switch to another scene or user file.',120],['Streaming start','Starts sending with SRT, MPEG2-TS or RTMP, for the ways that the camera starts itself.',121],['Snapshot','Takes a still picture and opens it in a new window.',121]]
:[['Main area','The picture of the camera. A red, green or yellow line on it shows the tally.',lp+2-bx],['Sync','Green when the camera runs in step with an outside sync signal.',lp+1],['Live indicator','Shows that the camera is sending a stream. JPEG and ST2110 do not count.',lp+1],...(cx?[['Web Ctrl','Frees the controls of this page, which are locked by itself: the Live controls, and pages such as Paint and Lens.',116]]:[]),['Compression','Shows the JPEG pictures of the camera.',lp],['Stream','Chooses JPEG(1), JPEG(2) or JPEG(3).',lp],['Screen Touch Mode','What a click in the picture does. In the picture it is Off.',lp],['Lock(WEB)','Blocks iris, gain, shutter and the like on this page, so that nobody changes something by accident. It turns red.',lp+1],['D-Ext.','Digital zoom: off, 1.4 times or 2.0 times.',lp+2-bx],['Iris','Opens (+) or closes (−) the iris. It does nothing while the iris is automatic.',lp+2-bx],['Iris Auto','Switches between automatic and manual iris.',lp+2-bx],['AWB','Measures the white balance.',lp+3-bx],['ABB','Measures the black balance.',lp+3-bx],...(cx?[['Focus Auto','Switches between automatic and manual focus.',116],['OneAF','Focuses once by itself. With automatic focus it focuses again.',116]]:[]),['Gain','More or less gain.',lp+3-bx],['Shutter','Chooses the shutter mode.',lp+3-bx],['Shutter ON/OFF','Switches the shutter on or off.',lp+3-bx],['ND','Chooses the neutral density filter.',lp+3-bx],...(cx?[['FX','Chooses the effect filter.',117],['REMO','Red in the picture, where the filters are under remote control.',117],['Audio level meter','The sound level of channels 1 and 2.',117]]:[]),['Scene/User','Opens the list with which you switch to another scene or user file.',lp+3-bx],['Streaming start',cx?'Starts sending with SRT, MPEG2-TS or RTMP to the receiver that you set.':'Starts sending with SRT to the receiver that you set.',lp+3-bx],['Snapshot','Takes a still picture and opens it in a new window.',lp+3-bx]];
const v={iris:'------',gain:'0dB',wb:'AWB A',sh:'Off',nd:'Through'},tail=(t)=>`<div class="rr">${k('+ '+P('SceneOff','SceneOff','Scene1'),'','Scene/User')}</div><div class="rr"><span>${t}</span>${k('start','','Streaming start')}${k('Snapshot')}</div>`,srt=P('SRT/MPEG-TS/RTMP','SRT/MPEG2-TS/RTMP','SRT');
const ext=`${k('×1.0')}${k('O.T.AF')}${k('D-Ext.(x1.4)')}${k('Touch AF')}${k('D-Ext.(x2.0)')}${k('Focus Guide')}${k('D-Zoom')}${k('A.Iris Win','rd')}`,extI=[['×1.0','Goes back to 1.0 times zoom.'],['D-Ext.(x1.4)','Fixed digital zoom of 1.4 times.'],['D-Ext.(x2.0)','Fixed digital zoom of 2.0 times.'],['D-Zoom','Switches the digital zoom on.'],['O.T.AF','Focuses once by itself, with manual focus.'],['Touch AF','Then click a spot in the picture to focus there.'],['Focus Guide','Shows a help for focusing by hand.']];
const ctl=ue?`<div class="cp">${K.ptz()}<div style="grid-column:1/-1" class="rr">${ext}</div></div><div class="cp"><div style="grid-column:1/-1"><h5>Preset</h5>${K.presets()}</div></div><div class="cp">${K.img(v)}</div>${tail(srt)}`
:`<div class="cp">${K.ud('D-Ext.','OFF')}<div><h5>Iris</h5><div class="rr">${k('+','','Iris')}</div><p>${P('','F3.5','F1.8')}</p><div class="rr">${k('−','','Iris')}${k('Auto','','Iris Auto')}</div></div><div><h5>WB</h5><div class="rr">${k('AWB')}${k('ABB')}</div></div>${cx?`<div><h5>Focus</h5><div class="rr">${k('Auto','','Focus Auto')}${k('OneAF')}</div></div>`:''}</div><div class="cp">${K.ud('Gain','0dB')}${K.ud('Shutter','1 / 100',`<div class="rr">${k('ON/OFF',cx?'rd':'','Shutter ON/OFF')}</div>`)}${K.ud('ND',cx?'CLEAR':'1/4')}${cx?K.ud('FX','CLEAR',`<div class="rr">${k('REMO','rd')}</div>`):''}</div>${cx?`<div class="cp"><div style="grid-column:1/-1"><h5>Audio level meter</h5><div class="rr">${k('CH1','','Audio level meter')}${k('CH2','','Audio level meter')}</div></div></div>`:''}${tail(srt)}`;
const head=st?`<div class="rr">${k('Sync',cx?'gn':'of')}${k('Live','of','Live indicator')}${cx?k('Web Ctrl','rd'):''}</div>`:'';
const comp=ue?`${k('H.264','','Compression')}${k('JPEG','lit','Compression')}`:k('JPEG','lit','Compression');
pg.push({id:'live',n:'Live',group:'Live',p:lp,html:head+k('',bars,'Main area')+ctl,left:swi(0)+`<h4>Compression</h4><div class="pr">${comp}</div><h4>Stream</h4><div class="pr">${[1,2,3].map(n=>k(n,n==1?'lit':'','Stream')).join('')}</div>${st?`<h4>Screen Touch Mode</h4>${k('Off ▾','','Screen Touch Mode')}`:''}${lock}`,items:[...live,...(ue?extI.map(a=>[...a,118]):[])]});
pg.push({id:'live2',n:'Live, Other Menu',group:'Live',p:P(116,115,77),html:head+k('',bars,'Main area')+ctl,left:swi(1)+`<h4>OSD Menu</h4><div class="pr">${k('ON','','OSD Menu ON/OFF')}${k('OFF','','OSD Menu ON/OFF')}</div><div class="pad"><i></i>${k('▲','','OSD arrows and OK')}<i></i>${k('◀','','OSD arrows and OK')}${k('OK','','OSD arrows and OK')}${k('▶','','OSD arrows and OK')}<i></i>${k('▼','','OSD arrows and OK')}<i></i></div>${k('Cancel','','OSD Cancel')}<h4>Color Bar</h4><div class="pr">${k('ON','','Color bar')}${k('OFF','','Color bar')}</div>${k(ue?'Bars Type ▾':'Bars Type: SMPTE ▾','','Bars Type')}${lock}`,items:[...live.filter(i=>!/^(Compression|Stream$|Screen)/.test(i[0])),...(ue?extI.map(a=>[...a,118]):[]),['OSD Menu ON/OFF','Shows or hides the camera menu.',P(117,115,77)],['OSD arrows and OK','Move through the camera menu and confirm. A value that flashes is being changed.',P(117,115,77)],['OSD Cancel','Leaves the change and puts the old value back.',P(117,115,77)],['Color bar','Switches the colour bars on or off.',P(117,115,77)],['Bars Type',ue?'Kind of colour bars, Type1 to Type5.':'Kind of colour bars: SMPTE, FULL, ARIB FHD, ARIB UHD or ARIB 2020/HLG. Only while the bars are on.',P(117,115,77)]]});
if(ue){const pt=t=>`<div class="rr">${[['PTZ','panel1'],['Preset','panel2'],['Paint','panel3']].map(([n,g])=>`<button data-g="${g}" class="${n==t?'lit':''}">${n}</button>`).join('')}</div>`,pn=(id,n,p,h,f,x=[])=>pg.push({id,n:'Touch panel, '+n,group:'Live',p,back:'live',pop:1,h:'Camera Controller',html:`<div class="ph">${pt(n)}${h}<div class="rr"><span>${srt}</span>${k('start','','Streaming start')}${k('Snapshot')}</div></div>`,items:[...live.filter(i=>f.test(i[0])),...x]});
pn('panel1','PTZ',208,`<div class="cp">${K.ptz()}<div style="grid-column:1/-1" class="rr">${ext}</div></div>`,/Speed|pad|Zoom|Focus|A.Iris|start|Snap/,extI);
pn('panel2','Preset',209,`${K.presets()}<div class="rr">${k('SET')}${k('DEL')}</div>`,/Preset|Home|start|Snap/,[['SET','Then click a number to store the present position there.'],['DEL','Then click a number to erase that preset.']]);
pn('panel3','Paint',209,`<div class="cp">${K.img(v)}<div style="grid-column:1/-1"><h5>SCENE/USER LOAD</h5><div class="rr">${k('SceneOff ▾','','SCENE/USER LOAD')}${k('Current Setting ▾','','SCENE/USER LOAD')}${k('Execute')}</div></div></div>`,/^Iris|Gain|WB|ABB|Shutter|ND|start|Snap/,[['SCENE/USER LOAD','Choose the scene or user file to load, and where it goes.'],['Execute','Loads that file.']]);
pg.push({id:'mob',n:'On a phone or tablet',group:'Live',p:210,back:'live',pop:1,h:'Live',html:`<div class="ph"><div class="rr"><button data-g="mobm">☰ Menu</button></div>${k('',bars,'Main area')}<div class="cp"><div><h5>Zoom</h5><div class="rr">${k('T','','Zoom T / W')}${k('W','','Zoom T / W')}</div>${k('x1.0','','×1.0')}</div><div><h5>P/T Speed</h5><div class="pad">${K.PAD}</div></div><div><h5>Iris</h5>${k('Auto','rd','Iris Auto')}<h5>Focus</h5>${k('Auto','rd','Focus Auto')}</div></div><div class="rr">${k('Home')}${[1,2,3,4,5,6,7,8,9].map(n=>k(n,'','Presets')).join('')}</div>${k('PC Screen')}</div>`,items:[...live.filter(i=>/Main|pad|Zoom|Iris Auto|Focus Auto|Presets|Home/.test(i[0])).map(a=>[a[0],a[1]]),['×1.0','Goes back to 1.0 times zoom.'],['PC Screen','Opens the page as it is on a computer.']]});
pg.push({id:'mobm',n:'On a phone or tablet, menu',group:'Live',p:211,back:'mob',pop:1,h:'< Live',rows:[['Power','r<*Power ON|Standby>',{w:'Switches the camera on or to standby.'}],['Compression','r<*JPEG>',{w:'A phone always gets JPEG pictures.'}],['Streaming','r<*1|2|3>',{w:'Which JPEG stream you see.'}],['Zoom','r<*OFF|D-Ext.x1.4|D-Ext.x2.0|D-Zoom>',{w:'Digital zoom.'}],['Stream(SRT/RTMP)','b<Execute>',{w:'Starts or stops the stream.'}],['Lock(WEB)','r<*OFF|ON>',{w:'Blocks the controls on this page.'}],['Color Bar','r<OFF|*ON>',{w:'Switches the colour bars on or off.'}],['Bar Type','r<Type 1|*Type 2>',{w:'Kind of colour bars.'}]]})}
/* ---- System ---- */
const S='System',BC='Basic Config';
add('status','Setting status','Setting status',S,P(123,118,80),[['#','Setting status'],['tbl',null,[['Model no.',P('made unreadable in the picture','AK-UCX100KGS','AK-UBX100GJ')],['Firmware Version',P('V00.24','V00.34-000-00.00','V01.18-000-00.00')],['System Frequency','59.94Hz'],['System Format',P(f4,'2160/29.97p',f4)],['Streaming mode',P('H.264','H.264','NDI High Bandwidth')]]]]);
const bp=P([125,126,126,126,126,126,127,127,127,127,128,128,129],[120,120,121,121,121,121,121,0,122,122,122,122,123],[82,82,83,83,83,83,83,0,84,84,84,84,85]),B=(i,h,t,x)=>[['#',h],...t.map(r=>[r[0],r[1],{...r[2],p:bp[i]}])];
const bl=[['Status, format and mode','sys'],['Bars, tally, sync','sys2'],['BAR ID',st?'sys3':'sys3'],...(ue?[['Auto Framing','frame']]:[])];
add('sys',BC,BC,S,bp[0],[['#','Setting status'],['tbl',null,[['Frequency','59.94Hz'],['Format',f4]]],
 ...B(0,'Frequency',[R(BC,'Frequency',ue?'r<*59.94Hz|50Hz|24Hz|23.98Hz|60Hz>':'r<*59.94Hz|50Hz>')]),SET,
 ...B(1,'Format',[R(BC,'Format',`s<${ue?f4:'2160/29.97p'}>`),R(BC,'FPS SW','r!<*Off|On>',{d:1}),R(BC,'FPS',ue?'r!<*50|25>':'r!<*60|30|24>',{d:1})]),SET,
 ...B(2,P('SFP+ Mode','Opt Mode','Opt Mode'),[R(BC,P('Mode','Opt Mode','Opt Mode'),P('r<*12G Output|ST2110|ST2110 JPEG-XS>','r<*CCU CONNECT|ST2110|ST2110 JPEG XS>','r<*ST2110_25G|ST2110_10G|SDI IO/LAN_1G|ST2110 JPEG XS>'),ue?{mn:'SFP+ MODE'}:{})]),
 ...B(3,'V-LOG',[R(BC,'V-LOG',OF),R(BC,'V-LOG PAINT SW',ue?ON:'r!<*Off|On>',ue?{}:{d:1})]),...(ue?[SET]:[]),...B(4,'HDR',[R(BC,'HDR',OF)]),...(ue?[SET]:[]),
 ...B(6,'GAMUT',[R(BC,'GAMUT',ue?'r<NORMAL|*WIDE_G2>':'r!<*NORMAL|WIDE_G2>',ue?{}:{d:1})]),...B(6,'SHOOTING MODE',[R(BC,'SHOOTING MODE','r<*Normal|Low Light>')]),
 ...(ue?B(7,'SERIAL CONNECTION',[R('SERIAL CONNECTION','BAUD RATE','r<9600bps|38400bps|*115200bps>')]):[])],{links:bl});
add('sys2',BC+', bars, tally, sync',BC,S,bp[9],[...(ue?B(8,'BAR',[R('Colour bars','BAR',OF),R('Colour bars','Color Bar Type','r<*Type1|Type2|Type3|Type4|Type5>'),R('Colour bars','Tone',OF)]):B(8,'BAR',[['Bar','r!<Off|*On>',{d:1,w:'Switches the colour bars on.'}],['Color Bar Type','r!<TYPE1:SMPTE|*TYPE2:FULL|TYPE3:ARIB(FHD)|TYPE4:ARIB(UHD)|TYPE5:ARIB(2020/HLG)>',{s:1,d:1,w:'Kind of colour bars.'}]])),
 ...(ue?[...B(10,'TALLY',[R('TALLY','Tally','r<Disable|*Enable>'),R('TALLY','Tally Brightness','r<*Low|Mid|High>')]),['#','Tally LED Limit','','in'],...['R','G','Y'].map(c=>R('TALLYLEDLIMIT',c,'r<*Unlimit|Limit>',{s:1,p:128,i:'Tally LED Limit, '+c})),['#','','','in'],R('TALLY','Tally Guard',OF,{p:128}),['#','External Output','','in'],R('EXTERNAL OUTPUT','Output1','r<*Off|R-Tally|G-Tally|Y-Tally>',{s:1,p:128}),R('EXTERNAL OUTPUT','Output2','r<*Off|R-Tally|G-Tally|Y-Tally>',{s:1,p:128})].map(r=>r[0]=='#'&&r[3]=='in'&&!r[1]?['-']:r)
 :B(9,'TALLY',cx?[R('TALLY','Tally Guard',OF)]:[...['Front Tally','Back Tally'].map(n=>R('TALLY',n,'r<*ENABLE|DISABLE>')),...['Front Tally Brightness','Back Tally Brightness'].map(n=>R('TALLY',n,'r<*LOW|HIGH>')),R('TALLY','Tally Guard',OF)])),
 ...B(11,'SYNC SIGNAL',[R('SYNC SIGNAL','REF SIGNAL',bx?'r<*BBS/TRI-LEVEL SYNC|PTP|OPT SDI IN>':'r<*BBS/TRI-LEVEL SYNC|PTP>')]),['#','GENLOCK','','in'],...['H PHASE-COARSE','H PHASE-FINE'].map(n=>R('SYNC SIGNAL',n,'z<=0>',{s:1,p:bp[11]}))],{links:bl});
add('sys3',BC+', BAR ID',BC,S,bp[12],[...L(`# BAR ID
BAR ID : 0
BRIGHTNESS = 100%
ID1 POSITION V = 0
ID1 POSITION H = 0`,'BAR ID'),R('BAR ID','ID1','t<>'),...L(`ID2 POSITION V = 0
ID2 POSITION H = 0`,'BAR ID'),R('BAR ID','ID2','t<>'),...L(`OFFSET V = 0
OFFSET H = 0`,'BAR ID'),...(st?[['#','CAMERA NUMBER'],R('','CAMERA NUMBER',`t<${cx?5:1}:150>`),SET]:[])],{links:bl});
if(ue){add('frame',BC+', Auto Framing',BC,S,130,[['#','Auto Framing'],R('AUTO FRAMING','Auto Framing Active','r<*Disable|Enable>'),R('AUTO FRAMING','Framing Start','b<Start>',{o:''}),R('AUTO FRAMING','Framing Stop','b<Stop>',{o:''}),R('AUTO FRAMING','Framing On At Boot','r<*Disable|Enable>')],{links:bl});
const ac=x=>[['Rise S-Curve',15],['Fall S-Curve',15],['Rise Acceleration',128],['Fall Acceleration',128]].map(([n,z])=>R(x,n,`z!<=${z}>`,{s:1,d:1}));
add('pt','Pan/Tilt','Pan/Tilt',S,130,[['#','Pan/Tilt'],R('PAN/TILT','Install Position','r<*Desktop|Hanging>'),['#','Smart Picture Flip','','in'],R('PAN/TILT','Mode','r<*Off|Auto>',{s:1,mn:'SMART PICTURE FLIP',i:'Smart Picture Flip Mode'}),R('PAN/TILT','Flip Detect Angle','z!<=90>',{s:1,d:1}),R('PAN/TILT','P/T Speed Mode','r<*Normal(60deg/s)|Fast1(90deg/s)|Fast2(180deg/s)>',{p:131}),['#','P/T Acceleration Setting','','in'],R('ACCELERATION','P/T Acceleration','r<Manual|*Auto>',{p:131}),...ac('P/T ACCELERATION').map(r=>[r[0],r[1],{...r[2],p:131}]),['-'],R('ZOOM POSITION','Speed With Zoom Position',ON,{p:131}),R('ZOOM POSITION','Mode','r<*Legacy|Linear>',{s:1,p:131,i:'Speed With Zoom Position Mode'}),...L(`Focus Adjust With PTZ. : 0
Privacy Mode : 0
Power On Position : None,*Standby,Home,Preset`,'Other').map(r=>[r[0],r[1],{...r[2],p:131}]),R('Other','Preset Number','s<Preset001>',{p:131}),SET])}
add('date','Date & Time','Date&Time',S,P(132,124,86),[['#','Date&Time'],['g','Auto'],['PC Synchronization','b<Execute>'],['NTP','b<NTP »@ntp>',{w:'Opens the page where you set a clock server.'}],['g','Manual'],['Date/Time',`s<${ue?2023:2024}> s<JAN> s<01>\ns<00> : s<00> : s<00>`,{o:'',w:'Year, month, day and time, set by hand in 24 hours.'}],...(ue?[['Time Zone','s<(GMT) Greenwich Mean Time : Dublin, Edinburgh, Lisbon, London>',{o:''}]]:[]),['/g'],SET]);
add('lpage','Live page','Live page',S,P(132,124,86),[['#','Live page'],['Camera title',`t<${P('','AK-UCX100','AK-UCX100')}>`,{o:'0 to 20 characters',w:'The name that the Live page shows.'+(ue?' The picture has it made unreadable.':bx?' The manual uses the picture of the AK-UCX100 here.':'')}],...(ue?[['Automatic installation of viewer software',ON],['Smoother live video display on the browser(buffering)',ON]]:[]),SET]);
/* ---- Signals ---- */
const SG='Signals',hdr='SDR(709)|HDR(709)|HDR(2020)',pk=(s,n)=>s.split('|').map((x,i)=>(i==n?'*':'')+x).join('|');
const outp=(g,h,a)=>[['#',h],...a.map(([n,c,d,mn])=>R(g,n,c,{i:h+', '+n,...(d?{d:1}:{}),...(mn?{mn}:{})}))],vlg='V-LOG|V-709'+(cx||bx?'|BC709':''),oi=n=>`r<${pk('Menu Only|Status',n)}>`;
add('out','Output','Output',SG,P(133,125,87),ue?[
...outp('12G SDI OUT','12G SDI Out/SFP+',[['Format Select',`s<${f4}>`],['Output Item',oi(0)],['HDR OUTPUT SELECT',`r!<${pk(hdr,1)}>`,1],['V-LOG OUTPUT SELECT',`r!<${pk(vlg,0)}>`,1],['CHAR',ON],['3G SDI','r!<*LEVEL-A|LEVEL-B>',1]]),
...outp('3G SDI OUT1','3G SDI Out1',[['Format Select',`s<${f94}>`],['HDR OUTPUT SELECT',`r!<${pk(hdr,1)}>`,1],['V-LOG OUTPUT SELECT',`r!<${pk(vlg,0)}>`,1],['Output Item',oi(0)],['CHAR',ON],['3G SDI','r<*LEVEL-A|LEVEL-B>']]),
...outp('3G SDI OUT2','3G SDI Out2/PM',[['Format Select',`s<${f94}>`],['OUTPUT SELECT','r!<*CAM|RETURN>',1],['HDR OUTPUT SELECT',`r!<${pk(hdr,1)}>`,1],['V-LOG OUTPUT SELECT',`r!<${pk(vlg,0)}>`,1],['Output Item',oi(0)],['CHAR',ON],['3G SDI','r<*LEVEL-A|LEVEL-B>']]),
...outp('HDMI','HDMI',[['Format Select',`s<${f4}>`],['HDR OUTPUT SELECT',`r!<${pk(hdr,0)}>`,1],['V-LOG OUTPUT SELECT',`r!<${pk(vlg,0)}>`,1],['Video Sampling','r<*4:2:2/10bit|4:2:0/8bit>'],['CHAR',ON]]).map(r=>r[2]&&r[0]!='#'?[r[0],r[1],{...r[2],p:136}]:r)]
:cx?[...outp('SDI OUT1','SDI OUT1',[['Output Select','r<*CAM|HD PROMPT>'],['Format Select','s<2160p>'],['HDR OUTPUT SELECT',`r!<${pk(hdr,1)}>`,1],['V-LOG OUTPUT SELECT','r!<*V-LOG|V-709>',1],['Output Item',oi(1)],['CHAR',OF]]),...outp('SDI OUT2','SDI OUT2',[['Output Select','r<*CAM|VF|RET|RET1|RET2|RET3|RET4>'],['Format Select','s<1080p>'],['HDR OUTPUT SELECT',`r!<${pk(hdr,1)}>`,1],['V-LOG OUTPUT SELECT','r!<V-LOG|*V-709>',1],['Output Item',oi(0)],['CHAR',ON]]),['=','A second picture on this page shows BC709 as a third choice for V-LOG OUTPUT SELECT.','#bdbdbd']]
:[...outp('12G SDI OUT1','12G SDI OUT1',[['Output Select','r!<*CAM>',1],['Format Select','s<2160p>'],['HDR OUTPUT SELECT',`r!<${pk(hdr,0)}>`,1],['V-LOG OUTPUT SELECT',`r!<${pk(vlg,0)}>`,1],['Output Item',oi(1)],['CHAR',OF]]),...outp('12G SDI OUT2','12G SDI OUT2',[['Output Select','r!<*CAM>',1],['Format Select','s<1080p>'],['HDR OUTPUT SELECT',`r!<${pk(hdr,0)}>`,1],['V-LOG OUTPUT SELECT',`r!<${pk(vlg,0)}>`,1],['Output Item',oi(1)],['CHAR',ON]]),...outp('HD SDI OUT','HD SDI OUT',[['Output Select','r!<*MONI>',1],['Format Select','s<1080p>'],['HDR OUTPUT SELECT','r!<*SDR(709)>',1],['V-LOG OUTPUT SELECT','r!<*V-709|BC709>',1],['Output Item','r!<*Status>',1],['CHAR','r!<On>',1]])]);
add('ret','Return','Return',SG,P(136,126,88),bx?[['#','Return'],['#','OPT SDI IN','','in'],['Format Select',`s<${f94}>`,{s:1,o:'',w:'The format of the picture that comes in on the optical SDI input.'}],SET]:[['#','Return'],...(cx?[R('RETURN','RETURN MODE','r<*NORM|TOGGLE|BOX>'),['#','RETURN SELECT','','in'],R('RETURN SELECT','RETURN C','r<*RETURN1|RETURN2|RETURN3|RETURN4>',{s:1}),['-']]:[]),...(cx?[1,2,3,4]:[1]).map(n=>R('RETURN',`RETURN${n} ID`,`t<RET.${n}:150>`)),SET]);
if(ue)add('ips','IP Signal','IP Signal',SG,137,[['#','IP SIGNAL'],['#','High bandwidth NDI','','in'],R('HIGH BANDWIDTH NDI','FORMAT',f4,{s:1,mn:'FORMAT SELECT',i:'High bandwidth NDI, FORMAT'}),R('HIGH BANDWIDTH NDI','HDR/V-log Mode','s!<SDR/709>',{s:1,d:1}),['#','IP(H.264/H.265 NDI|HX V2)','','in'],R('IP(H.264','Output Item',oi(0),{s:1}),R('IP(H.264','CHAR',ON,{s:1})]);
/* ---- Video over IP ---- */
const A='Image/Audio',V='Video over IP',vl=[['Setting status','vip'],['Streaming mode','smode'],['Initial display','init'],[ue?'Timecode':'Common','tc'],['JPEG(1)','jpg'],...(bx?[]:[['H.264(1)','h264'],['H.265(1)','h265'],['RTMP','rtmp']]),['SRT','srt'],...(bx?[]:[['MPEG2-TS','ts']]),...(ue?[['NDI|HX V2','ndi'],['Embedded Bridge','bridge'],['High bandwidth NDI','hbndi']]:[['NDI High Bandwidth','hbndi']])],vip=(id,n,p,rows)=>add(id,n,V,V,p,rows,{links:vl});
const jt=(a)=>['tbl',['JPEG','Transmission','Image capture size','Refresh interval','Image quality'],a],ht=(h,a)=>['tbl',[h,'Transmission','Image capture size','Frame rate','Max bit rate'],a];
vip('vip','Video over IP',P(138,126,88),[['#','Setting status'],['tbl',['Streaming mode','Initial display setting'],[[P('H.264','H.264','SRT(H264)'),P('H.264(1)','JPEG(1)','JPEG(1)')]]],
 jt([['JPEG(1)','On','1280×720',P('15fps','30fps','30fps'),'Fine'],['JPEG(2)',P('On','Off','On'),'640×360',P('5fps','30fps','30fps'),'Fine'],['JPEG(3)',P('On','Off','On'),'320×180','30fps','Fine']]),
 ue?ht('H.264',[['H.264(1)','On','1920×1080','30fps','14336 - 6144kbps'],['H.264(2)','On','1280×720','30fps','8192 - 4096kbps'],['H.264(3)','On','640×360','30fps','4096 - 1024kbps']]):cx?ht('H.264',[['H.264(1)','Off','1920×1080','60fps','36864kbps'],['H.264(2)','Off','1920×1080','60fps','24576kbps'],['H.264(3)','Off','1280×720','60fps','14336kbps']]):ht('Streaming format',[['','On','1920×1080','30fps','21504kbps']]),
 ...(ue?[['tbl',['Embedded bridge','IP address','Port'],[['Enable','192.168.0.1','5990']]]]:[])]);
const modes=P('H.264(UHD), H.264, H.265(UHD), H.265, JPEG(UHD), RTMP, RTMP(UHD), SRT(H.264), SRT(H.264 UHD), SRT(H.265), SRT(H.265 UHD), NDI|HX V2, NDI|HX V2(UHD), MPEG2-TS over UDP, High bandwidth NDI','H.264(UHD), H.264, H.265(UHD), H.265, JPEG(UHD), RTMP, RTMP(UHD), SRT(H.264), SRT(H.264 UHD), SRT(H.265), SRT(H.265 UHD), MPEG2-TS over UDP, NDI High Bandwidth','SRT(H.264), SRT(H.264 UHD), SRT(H.265), SRT(H.265 UHD), NDI High Bandwidth');
vip('smode','Streaming mode',P(138,127,89),[['#','Streaming mode'],['Mode',`s<${P('H.264','H.264','SRT(H264)')}>`,{i:'Streaming mode',w:'Chooses how the camera sends its picture over the network. The pages for the other ways then do not work.',o:modes,...(bx?{}:{f:'H.264'})}],SET]);
vip('init','Initial display setting',P(139,127,89),[['#','Initial display setting'],['Stream',ue?'s<*H.264(1)|H.264(2)|H.264(3)|JPEG(1)|JPEG(2)|JPEG(3)>':'s<*JPEG(1)|JPEG(2)|JPEG(3)>',{w:'The picture that appears first when the Live page opens.'}],SET]);
vip('tc',ue?'Timecode overlay':'Common',P(139,127,89),ue?[['#','Timecode overlay'],['Timecode overlay','r<Enable|*Disable>',{warn:'It needs a clock server (NTP).'}],SET,['NTP','b<NTP »@ntp>',{w:'Opens the page where you set a clock server.'}]]:[['#','Common'],['Timecode overlay','r!<*Enable|Disable>',{d:1,warn:'It needs a clock server (NTP).'}],['NTP','NTP >>',{d:1,w:'Opens the page where you set a clock server.'}],R('STREAMING COMMON','Output Item',oi(0)),R('STREAMING COMMON','Char','r<OFF|*ON>'),R('STREAMING COMMON','HDR/V-log Mode','s<SDR/709>'),SET]);
vip('jpg','JPEG(1)',P(139,128,90),[['#','JPEG(1)'],['JPEG transmission','r<*On|Off>',{f:'On',w:'Sends this JPEG picture or not.'}],['Image capture size','s<1920×1080|*1280×720|640×360|320×180>',{f:'JPEG(1) 1280×720, JPEG(2) 640×360, JPEG(3) 320×180',o:st&&cx?'JPEG(1): 3840×2160, 1920×1080, 1280×720, 640×360, 320×180; JPEG(2) and JPEG(3): 640×360, 320×180':'JPEG(1): 1920×1080, 1280×720, 640×360, 320×180; JPEG(2) and JPEG(3): 640×360, 320×180'.replace(ue?/^.*$/:/$^/,'1920×1080, 1280×720, 640×360, 320×180')}],['Refresh interval','s<30fps>',{o:'at 59.94 Hz: 1fps, 5fps, 15fps, 30fps; at 50 Hz: 1fps, 5fps, 12.5fps, 25fps'}],['Image quality','r<*Fine|Normal>',{f:'Fine',w:'The quality of the JPEG picture.'}],SET]);
const T_='Transmission type',ports=[[T_,'s<Unicast port(AUTO)>',{o:'Unicast port(AUTO), Unicast port(MANUAL), Multicast port'}],['Unicast port(Image)','t!<32004:70> (1024 - 50000)',{s:1,d:1,o:'1024 to 50000'}],['Unicast port(Audio)','t!<33004:70> (1024 - 50000)',{s:1,d:1,o:'1024 to 50000'}],['Multicast address','t!<239.192.0.20:150>',{d:1}],['Multicast port','t!<37004:70> (1024 - 50000)',{d:1,o:'1024 to 50000'}],['Multicast TTL/HOPLimit','t!<16:70> (1 - 254)',{d:1,o:'1 to 254'}],SET];
const bd=['Bit depth','r<*10bit|8bit>',{w:'10 bit gives smoother colours, but not every receiver can show it.'}],pt=g=>['Profile type',`r${g||''}<*High|Main|Baseline>`,g?{d:1}:{}],cbr=(x,o)=>['CBR/VBR',`s<${x}>`,{o:'CBR, VBR',w:'CBR keeps the bit rate the same all the time. VBR lets it follow the picture.'}],mb=x=>['Max bit rate(per client)',`Max s<${x}>`,{o:'',w:'The highest bit rate for each viewer.'}];
const fps=n=>['Frame rate',`s<${n}fps>`,{w:'Pictures per second in the stream.',o:st?'30fps, 60fps':undefined}],sz=['Image capture size','s<1920×1080>',{w:'Size of the picture in the stream.'}];
if(!bx){vip('h264','H.264(1)',P(140,129),[['#','H.264(1)'],['H.264 transmission','r<*On|Off>'],...(cx?[bd]:[['Internet mode(Over HTTP)','r<On|*Off>']]),pt(),sz,cbr('VBR'),fps(P(30,60)),mb(P('14336(14Mbps)','36864(36Mbps)')),...ports]);
vip('h265','H.265(1)',P(142,131),[['#','H.265(1)'],['H.265 transmission','r<*On|Off>',{warn:'The Live page cannot show 4K in H.265. Use another player.'}],...(cx?[bd]:[]),sz,cbr('VBR'),fps(P(30,60)),mb(P('14336(14Mbps)','24576(24Mbps)')),...ports])}
const sf=(t,p,g)=>[['#','Streaming format'],[t+' transmission','r<*On|Off>'],...(st?[bd]:[]),pt(g),sz,cbr(ue?'CBR':'VBR'),fps(P(30,60,60)),mb(P('14336(14Mbps)','36864(36Mbps)','36864(36Mbps)')),SET].map(r=>r[0]=='#'||!r[0]?r:[r[0],r[1],{...r[2],p}]);
if(!bx)vip('rtmp','RTMP',P(143,132),[['#','Server setup'],['URL type','r<Type1|*Type2>'],['Server URL','t<>'],['Stream key','t<>'],SET,...sf('RTMP',P(144,132))]);
vip('srt','SRT',P(144,133,90),[['#','Common setup'],...(ue?[['Mode','r<*Client(Caller)|Listener>',{f:'Listener',w:'Client(Caller): the camera calls the receiver. Listener: the camera waits for the receiver.'}],['Destination IP address(IPv4)','t<:150>'],['Destination port','t<0:70> (1024 - 50000)',{o:'1024 to 50000'}],['Stream ID','t<:170>b<InsertTemplate>'],['Client(Caller) port','t!<2020:70> (1-65535)',{d:1}]]:[['Mode','r<Client(Caller)|*Listener>',{w:'Client(Caller): the camera calls the receiver. Listener: the camera waits for the receiver.'}],['Destination URI','t!<192.168.0.3:150>',{d:1,w:'Address of the receiver, for Client(Caller).'}],['Destination port','t!<7002:70> (1-65535)',{d:1,o:'1 to 65535'}],['Stream ID','t!<#!::m=publish,r=PanasonicStream:200>b<InsertTemplate>',{d:1}],['Client(Caller) port','t<2020:70> (1-65535)']]),['TTL/HOP Limit','t<16:70> (1 - 254)'],['Latency','t<120:70>'],['Encryption','r<*Off|AES-128|AES-256>'],['Passphrase','t<>',{s:1}],SET,...sf('SRT',P(145,134,91),bx?'!':'')]);
if(!bx)vip('ts','MPEG2-TS over UDP',P(145,134),[['#','Common setup'],[T_,'s<*Unicast|Multicast>',{w:'Unicast sends to one receiver, Multicast to a group.'}],...(ue?[['Unicast address(IPv4)','t<:150>',{s:1}],['Unicast Port','t<0:70> (1024 - 50000)',{s:1}],['Multicast address(IPv4)','t<:150>',{s:1}],['Multicast Port','t!<0:70> (1024 - 50000)',{s:1,d:1}],['Multicast TTL/HOPLimit','t!<0:70> (1 - 254)',{s:1,d:1}]]:[['Unicast address(IPv4)','t<192.168.0.3:150>',{s:1}],['Unicast Port','t<7002:70> (1024 - 50000)',{s:1}],['Multicast address(IPv4)','t!<239.192.0.20:150>',{s:1,d:1}],['Multicast Port','t!<32004:70> (1024 - 50000)',{s:1,d:1}],['Multicast TTL/HOPLimit','t!<16:70> (1 - 254)',{s:1,d:1}]]),['Push UDP','r<*Enable|Disable>'],SET,...sf('Ts',P(146,135))]);
const ndi=hx=>[['#',hx?'Common setup':P('High bandwidth NDI','NDI High Bandwidth','NDI High Bandwidth')],...(hx?[]:[['Format','s<2160/59.94P>',{o:'',w:'Format of the NDI picture.'}]]),['Source name',`t<${hx?'NDI_HX_Device-987654321':P('NDI_Device-987654321','NDI_Device-G4ES20012','NDI_Device-G4ES20012')}:210>`],['Protocol','r<TCP|UDP|*RUDP>',{f:'RUDP',w:'How NDI sends its packets when it sends to one receiver.'}],['Multicast Transmit','r<On|*Off>'],['Address(IPv4)','t!<239.192.0.30:150>',{s:1,d:1}],['Subnet(IPv4)','t!<255.255.255.255:150>',{s:1,d:1}],['TTL/HOP Limit','t!<16:70> (1 - 254)',{s:1,d:1}],['Group','r<Enable|*Disable>'],['Name','t<>',{s:1,i:'Group, Name',w:'Name of that NDI group.'}],['Use discovery server','r<Enable|*Disable>'],['Server address(IPv4)',st?'t!<0.0.0.0:150>':'t<>',{s:1,...(st?{d:1}:{})}],SET];
if(ue){vip('ndi','NDI|HX V2',146,[...ndi(1),['#','Streaming format'],...[sz,cbr('VBR'),fps(60),mb('10240(10Mbps)')].map(r=>[r[0],r[1],{...r[2],p:147}]),SET]);
vip('bridge','NDI|HX V2, Embedded Bridge',147,[['#','Embedded Bridge'],['Embedded bridge','r<Enable|*Disable>',{w:'Connects the camera to an NDI Bridge at another place.'}],['Bridge id','t!<NDI_Bridge-123456789:190>',{d:1,w:'Name of this bridge.'}],['IP address','t!<192.168.0.1:150>',{d:1,w:'Address of the bridge at the other side.'}],['Port','t!<5990:70>',{d:1,w:'Port of the bridge at the other side.'}],['Encryption key','t!<>',{d:1,w:'The key that both sides need.'}],SET])}
vip('hbndi',P('High bandwidth NDI','NDI High Bandwidth','NDI High Bandwidth'),P(148,135,92),ndi(0));
/* ---- Media over IP ---- */
const MO='Media over IP',ml=[['Setting status','moip'],['ST2110','st'],['ST2110 TX','tx'],['ST2110 RX','rx'],['JPEG XS TX','xtx'],...(ue?[['JPEG XS RX','xrx']]:[]),['PTP','ptp'],['NMOS','nmos']],mo=(id,n,p,rows)=>add(id,n,MO,MO,p,rows,{links:ml}),r65='(1024～65535)',no0='The manual lists some addresses that cannot be used, such as 0.0.0.0.';
const D_=['DEST ADDR [PRI]','DEST PORT [PRI]','DEST ADDR [SEC]','DEST PORT [SEC]','Format'],E_=s=>[`DEST ADDR [${s}]`,`SRC ADDR [${s}]`,`DEST PORT [${s}]`,`Status [${s}]`,`Bit Rate [${s}]`,`Format [${s}]`,`Frame Rate [${s}]`],nn='----------',tb=(n,h,...r)=>['tbl',[n,...h],r];
const rxs=(n,a,o,u='Gbps')=>[tb(n,E_('PRI').slice(0,u=='Gbps'?7:5),['enable','230.1.'+a,'0.0.0.0',o,'No signal','0.00'+u,...(u=='Gbps'?[nn,nn]:[])]),tb('',E_('SEC').slice(0,u=='Gbps'?7:5),['','230.2.'+a,'0.0.0.0',o+100,'No signal','0.00'+u,...(u=='Gbps'?[nn,nn]:[])])];
mo('moip',MO,P(149,136,93),[['#','Setting status'],...(ue?[tb('ST2110',['Port','JPEG-XS'],['Enable',49330,'On']),tb('JPEG-XS video TX',['','Address','Port','Format','Compression'],['Enable','MAIN','239.6.0.1',49361,f4,'5:1']),['tbl',['','Status','Address','Port','Format'],[['Input1 audio TX','Disable','239.2.0.1',49321,'1ms/8ch'],['Input2 audio TX','Disable','239.2.0.2',49322,'1ms/8ch']]],tb('JPEG-XS video RX',['Address','Source','Port','Format'],['Enable','239.7.0.1','0.0.0.0',49371,f94]),tb('PTP',['Domain','Grandmaster ID'],['not used',127,'--------']),tb('NMOS',['Status','IS-04 Port','IS-05 Port'],['On','UNREGISTERED',50040,50050]),['=','NMOS Master Enable: all Disable.']]
:[tb('ST2110',['Port'],['Enable',49330]),...(cx?[tb('Main video TX',D_,['Enable','230.1.0.99',49109,'231.2.0.99',49109,f4]),tb('Sub video TX',D_,['Enable','230.1.0.3',49103,'231.2.0.3',49203,f94]),tb('TRUNK video TX',D_,['Disable','230.1.0.4',49104,'230.2.0.4',49204,nn]),...[['Mic1 audio TX',2,49122],['Mic2 audio TX',3,49123],['Mix audio TX',6,49126],['TRUNK audio TX',1,49121],['Incom1 audio TX (ENG)',4,49124],['Incom2 audio TX (PROD)',5,49125]].map(([n,a,o])=>tb(n,D_,[a==1?'Disable':'Enable','230.1.20.'+a,o,(a==1?'230':'231')+'.2.20.'+a,o+100,'1ms/8ch'])),...[1,2,3,4].flatMap(n=>rxs(`Return${n} video RX`,'30.'+n,49130+n)),...rxs('PROMPTER video RX','40.1',49141),...[['PGM1 audio RX',2],['PGM2 audio RX',3],['PROMPTER audio RX',1],['Incom1 audio RX (ENG)',4],['Incom2 audio RX (PROD)',5]].flatMap(([n,a])=>rxs(n,'90.'+a,49190+a,'Mbps'))]
:[tb('Main video TX',D_,['Enable','230.1.0.1',49101,'230.2.0.1',49201,f4]),tb('Moni video TX',D_,['Enable','230.1.0.3',49103,'230.2.0.3',49203,'1080/59.94i']),...rxs('Return video','30.1',49131)]),
 tb('PTP',['Status','Domain','Clock type','PTP Grandmaster ID'],['','not used',127,'BC',nn]),tb('NMOS',['Status','IS-04 Port','IS-05 Port','RDS IP Address','RDS Port'],[cx?'Off':'On','UNREGISTERED',50040,50050,nn,nn]),
 ...(cx?[['=','NMOS Master Enable: TRUNK video TX and TRUNK audio TX Disable, all others On.']]:[tb('NMOS Master Enable',['Main video TX','Main JPEG XS video TX','Moni video TX','Return video RX'],['','On','Disable','On','On'])])])]);
mo('st','ST2110',P(149,137,94),[['#','ST2110'],['ST2110','r<*On|Off>',{f:'Off',w:'Sends and receives picture and sound as SMPTE ST2110 through the '+P('SFP+ socket.','optical sockets.','SFP sockets.'),...(ue?{warn:'It needs the AW-SFU60 software key, and SFP+ Mode must not be 12G Output.'}:{})}],['ST2110 port',`t<49330:150> ${r65}`,{f:'49330',o:'1024 to 65535',w:'The port that the camera uses when it sends ST2110.',warn:'10670 is not possible.'}],SET]);
/* one stream: fields for one or two networks */
const nm=n=>n.replace(/^(\w+) (video|audio)$/,(_,a,b)=>a+' '+b),dst=(h,a,o,x={})=>[['#',h,'','in'],...(x.pre||[]),...(x.fmt!=null?[['Format',x.fmt.startsWith('=')?x.fmt.slice(1):`s${x.fd?'!':''}<${x.fmt}>`,{s:1,i:h+', Format',o:'',w:`The format of this stream.`,...(x.fd?{d:1}:{})}]]:[]),...(x.hv?[['HDR/V-Log Mode',x.hv,{s:1,i:h+', HDR/V-Log Mode',w:'The kind of picture in this stream.'}]]:[]),
 ...(ue?[['Destination Address',`t<${a}:150>`,{s:1,i:h+', Destination Address',f:a,w:x.rx?'The multicast address on which this stream arrives.':'The address to which this stream goes.',warn:no0}],...(x.rx?[['Source Address','t<0.0.0.0:150>',{s:1,i:h+', Source Address',f:'0.0.0.0',w:'The address of the sender. With 0.0.0.0 the camera takes it from any sender.'}]]:[]),['Destination Port',`t<${o}:80> ${r65}`,{s:1,i:h+', Destination Port',f:String(o),o:'1024 to 65535',w:'The port of this stream.'}]]
 :['PRI','SEC'].flatMap((s,j)=>{const b=j&&!x.same?a.replace('230.1','230.2'):a,q=j&&!x.same?o+100:o,fb=j?a.replace('230.1','230.2'):a,fq=j?o+100:o,net=j?'the second network':'the first network';return[[`DEST ADDR [${s}]`,`t<${b}:150>`,{s:1,i:`${h}, DEST ADDR [${s}]`,f:fb,w:(x.rx?'The multicast address on which this stream arrives, on ':'The address to which this stream goes, on ')+net+'.',warn:no0}],...(x.rx?[[`SRC ADDR [${s}]`,'t<0.0.0.0:150>',{s:1,i:`${h}, SRC ADDR [${s}]`,f:'0.0.0.0',w:`The address of the sender, on ${net}. With 0.0.0.0 the camera takes it from any sender.`}]]:[]),[`DEST PORT [${s}]`,`t<${q}:80> ${r65}`,{s:1,i:`${h}, DEST PORT [${s}]`,f:String(fq),o:'1024 to 65535',w:`The port of this stream, on ${net}.`}]]}))];
mo('tx','ST2110 TX',P(150,138,94),[['#','ST2110 TX'],...(ue?[...dst('Main video','239.1.0.1',49311,{fmt:f94}),...dst('Crop video','239.1.0.2',49312,{fmt:'',fd:1}),...dst('Monitor video','239.1.0.3',49313,{fmt:f94}),...dst('Input1 audio','239.2.0.1',49321),...dst('Input2 audio','239.2.0.2',49322)]
:cx?[...dst('Main video','230.1.0.1',49101,{fmt:f4}),...dst('Sub video','230.1.0.3',49103,{fmt:f94}),...dst('TRUNK video','230.1.0.4',49104,{fmt:'='+f94,pre:[['TRUNK Mode','r<UP TO UHD|*HD>',{s:1,f:'HD',w:'HD: only a 1080p trunk signal can go out. UP TO UHD: a 2160p trunk signal can go out as 2160p, 1080p or 1080i.',warn:'UP TO UHD needs Opt Mode at ST2110 or ST2110 JPEG XS.'}]]}),...dst('TRUNK audio','230.1.20.1',49121),...dst('Mic1 audio','230.1.20.2',49122),...dst('Mic2 audio','230.1.20.3',49123),...dst('Incom1 audio','230.1.20.4',49124),...dst('Incom2 audio','230.1.20.5',49125)]
:[...dst('Main video','230.1.0.1',49101,{fmt:f94,hv:'SDR/709'}),...dst('Moni video','230.1.0.3',49103,{fmt:'='+f94,hv:'----'})]),SET,...(cx?[['=','The pictures leave out the part with Mix audio. It has the same lines.','#bdbdbd']]:[])]);
mo('rx','ST2110 RX',P(151,139,95),[['#','ST2110 RX'],...(ue?dst('Return video','239.3.0.1',49331,{rx:1,fmt:'',fd:1}):[['#','Return video Format','','in'],['Format',`s<${f94}>`,{s:1,o:'',i:'Return video Format',w:'The format of the return picture that comes in.'}],...(cx?[...[1,2].flatMap(n=>dst(`Return${n} video`,'230.1.30.'+n,49130+n,{rx:1,same:1})),...[['Incom1 audio',4],['Incom2 audio',5]].flatMap(([h,n])=>dst(h,'230.1.90.'+n,49190+n,{rx:1,same:1}))]:dst('Return video','230.1.30.1',49131,{rx:1}))]),SET,...(cx?[['=','The page also has Return3, Return4, Prompter, PGM1 and PGM2. The pictures show them only in part.','#bdbdbd']]:[])]);
const pay=['Payload type','t<101:80> (96~127)',{s:1,f:'101',o:'96 to 127',w:'The number that marks this kind of data in the stream. The receiver needs the same number.'}],cr=x=>['Compression Ratio',`s<${x}>`,{s:1,f:'5:1',o:'with 2160: 5:1, 8:1, 12:1, 20:1; with 1080: 4:1, 6:1, 10:1, 15:1',w:'How strongly the picture is made smaller.'}];
const xt=dst(P('JPEG XS TX','Main JPEG XS video TX','Main JPEG XS video TX'),P('239.6.0.1','230.1.0.2','230.1.0.2'),P(49361,49102,49102),{fmt:P(f94,f4,f4)});xt.splice(2,0,cr(P('4:1','5:1','5:1')),pay,...(bx?[['HDR/V-Log Mode','----',{s:1,w:'The kind of picture in this stream.'}]]:[]));if(ue)xt.splice(1,0,['Video Select','s<*MAIN|CROP>',{s:1,f:'MAIN',w:'Sends the whole picture or the crop. Not both at once.'}]);
mo('xtx','JPEG XS TX',P(151,140,95),[['#','JPEG XS TX'],...xt.map(r=>r[0]=='#'?r:[r[0],r[1],{...r[2],i:'JPEG XS TX, '+r[0]}]),SET]);
if(ue){const xr=dst('JPEG XS RX','239.7.0.1',49371,{rx:1,fmt:f94});xr.splice(2,0,pay);mo('xrx','JPEG XS RX',152,[['#','JPEG XS RX'],...xr.map(r=>r[0]=='#'?r:[r[0],r[1],{...r[2],i:'JPEG XS RX, '+r[0]}]),SET])}
mo('ptp','PTP',P(152,141,96),[['#','PTP'],['Domain','t!<127:120>',{d:1,f:'127',w:'The PTP domain. It must be the same as at the PTP clock of the network.',warn:'Only when the sync signal is PTP.'}],...(st?[['Clock type','r<*BC|E2E TC|P2P TC>',{f:'BC',w:'The kind of PTP clock.'}]]:[]),['Sync signal','b<Sync signal »@sys2>',{w:'Opens the page where you choose the sync signal.'}],...(st?[SET]:[])]);
const nd=ue?{d:1}:{},q_=ue?'!':'';
mo('nmos','NMOS',P(153,141,96),[['#','NMOS'],['NMOS control',ue?'r<On|*Off>':'r<*On|Off>',{f:'Off',w:'Lets a network controller (NMOS) find the ST2110 streams and connect them.',...(ue?{warn:'It needs the AW-SFU60 software key.'}:{})}],['Status',`${ue?'UN':''}REGISTERED b<Rediscovery>`,{w:'UNREGISTERED: no connection. REGISTERING: looking for the server. REGISTERED: connected to the server. P2P MODE: connected directly. Rediscovery looks again.'}],['IS-04 Port',`t<50040:80> ${r65}`,{f:'50040',o:'1024 to 65535',w:'Port for finding devices (IS-04).'}],['IS-05 Port',`t<50050:80> ${r65}`,{f:'50050',o:'1024 to 65535',w:'Port for connecting streams (IS-05).'}],['Label setting','r<*Auto|Manual>',{f:'Auto',w:'Auto gives a fixed name, Manual lets you type one.'}],['Label prefix',`t!<${ue?'UE160_0000':'UCX100_38FC'}:150>`,{d:1,w:'The name in the NMOS controller.'}],['Discovery',`r${q_}<${ue?'*Auto|mDNS':'Auto|*mDNS'}|uniDNS|Manual>`,{...nd,f:'Auto',w:'How the camera finds the server (RDS). Auto tries uniDNS and then mDNS. With Manual you type the address.'}],['#','RDS Address','','in'],['address',`t!<${ue?'192.168.0.30':'192.168.0.130'}:150>`,{s:1,d:1,f:'192.168.0.130',w:'Address of the server, with Manual.'}],['port',`t!<8010:80> ${r65}`,{s:1,d:1,f:'8010',w:'Port of the server, with Manual.'}],SET]);
/* ---- Audio ---- */
if(!bx){const af=['1ms/8ch','0.125ms/8ch',...(cx?['0.125ms/64ch']:[])],fm=(n,mn,o)=>R('ST2110 AUDIO FORMAT',n,`r<*${(o||af).join('|')}>`,{mn});
add('aud','Audio','Audio',A,P(154,142),[['#','Setting status'],...(ue?[tb('Audio',['Input Select','Mic Gain','Line Level'],['Off, Input1','LINE','60dB','0dB'],['Input2','LINE','60dB','0dB']),['=','Output: CH1 INPUT1, CH2 INPUT2, both 0dB, FS-12dB. ST2110: 0.125ms/8ch for both inputs.']]:[['tbl',['','Mic Gain','Line Level'],[['Input1 Setting','60dB','0dB'],['Input2 Setting','60dB','0dB']]],['=','ST2110: 1ms/8ch for every sound stream.']]),['tbl',['Audio over IP','Audio bit rate'],[['On','128kbps']]],
 ['#','Audio'],...(ue?[R('AUDIO','Audio','r<On|*Off>')]:[]),...[1,2].flatMap(n=>[['#','Input Setting '+n,'','in'],...(ue?[R(`INPUT${n}`,'Input Select','r<*Line|Mic|Mic+48V>',{s:1,i:`Input ${n}, Input Select`})]:[]),R(`INPUT${n}`,'Mic Gain',ue?'r!<*60dB|40dB>':'r<*60dB|40dB|20dB>',{s:1,...nd,i:`Input ${n}, Mic Gain`}),R(`INPUT${n}`,'Line Level','r<+4dB|*0dB>',{s:1,i:`Input ${n}, Line Level`})]),
 ...(ue?[['#','Output Setting','','in'],...L(`>CH Select : *Input1/Input2,Input1,Input2
>SDI Out 4CH : *Off(2CH),In1/In2/In1/In2,In1/In1/In2/In2
>CH1 Volume Level = 0dB
>CH2 Volume Level = 0dB
>Head Room : *FS-12dB,FS-18dB,FS-20dB`,'OUTPUT SETTING').map(r=>[r[0],r[1],{...r[2],p:155}]),SET]:[]),
 ['#','Audio over IP'],['Audio transmission','r<Off|*On>',{f:'On',p:P(155,143)}],['Audio bit rate','s<64kbps|96kbps|*128kbps|256kbps>',{f:'128kbps',p:P(155,143),w:'More bits per second give better sound.'}],SET,
 ['#','Audio over ST2110'],...(ue?[fm('Input1 audio TX','INPUT1'),fm('Input2 audio TX','INPUT2')]:[['Mic1 audio TX','MIC1 TX'],['Mic2 audio TX','MIC2 TX'],['Mix audio TX','MIX TX'],['TRUNK audio TX','TRUNK TX',1],['Incom1 audio TX (ENG)','INCOM1 TX (ENG)'],['Incom2 audio TX (PROD)','INCOM2 TX (PROD)'],['PGM1 audio RX','PGM1 RX'],['PGM2 audio RX','PGM2 RX'],['PROMPTER audio RX','PROMPTER RX',1],['Incom1 audio RX (ENG)','INCOM1 RX (ENG)'],['Incom2 audio RX (PROD)','INCOM2 RX (PROD)']].map(([n,m,o])=>fm(n,m,o&&['1ms/8ch']))).map(r=>[r[0],r[1],{...r[2],p:P(155,144)}])])}
/* ---- Paint ---- */
const PT=[['Brightness','bri'],['Picture','pic'],['Matrix','mat'],['GAMMA/KNEE','gam'],['DETAIL','det']],pp=P([156,158,163,165,167],[145,147,151,153,155],[98,99,103,105,107]),sr=[['#','Paint'],['SCENE','s<LOAD> s<SceneOff> s<Current Setting> b<SET>',{o:'',p:P(156,144,97),w:'Loads or stores a scene file: what to do, from where and to where.'}],['USER','s<LOAD> s<User1> s<Current Setting> b<SET>',{o:'',p:P(156,144,97),w:'Loads or stores a user file: what to do, from where and to where.'}]];
const paint=(i,t)=>add(PT[i][1],'Paint, '+PT[i][0],'Paint','Paint',pp[i],[...sr,...L(t)],{tabs:PT,tab:PT[i][0]});
paint(0,ue?`# GAIN SETTING
^GAIN SETTING
GAIN = 0
AGC : 0
AGC MAX GAIN : 6dB,*12dB
FRAME MIX SW : 0
>FRAME MIX !: *6dB,12dB,18dB,24dB
DAY/NIGHT : *DAY,NIGHT
# IRIS
^IRIS
AUTO IRIS : 1
WINDOW SELECT = 1~1,1,5
PICTURE LEVEL = 0
PEAK RATIO = 30
AUTO IRIS CLOSE LIMIT : *NORMAL,F8,F7,F5.6
IRIS SPEED = 2~2,1,3
# SHUTTER SPEED
^SHUTTER SPEED
SHUTTER SW : 0
>SHUTTER MODE !: *STEP,SYNCHRO
>SHUTTER SPEED != 1/100~3,0,10
>SYNCHRO SCAN != 60~0,0,10
AUTO SHUTTER !: 0
>AUTO SHUTTER LIMIT !: *1/100,1/120,1/250`:`# GAIN SETTING
^GAIN SETTING
GAIN/ISO MODE : *dB,ISO
>GAIN/ISO = ${cx?0:6} @${cx?'LOW GAIN':'GAIN'}
${bx?`AGC : 1
AGC MAX GAIN : 6dB,*12dB,18dB`:''}
# IRIS
^IRIS
AUTO IRIS : 1
WINDOW SELECT = 1~1,1,5
IRIS LEVEL = 50
PEAK RATIO = 30
IRIS SPEED = 15
# SHUTTER SPEED
^SHUTTER SPEED
SHUTTER SW : 0
SHUTTER DISP : *sec,deg
>SHUTTER MODE ${cx?'!':''}: *STEP,SYNCHRO
>SHUTTER SPEED ${cx?'!':''}= 1/100~3,0,10
>SYNCHRO SCAN ${cx?'!':''}= 60~0,0,10`);
const ten=(h,c,b='')=>`. ${h}\n${b?'^'+b+'\n':''}`+c;
paint(1,(ue?`# W/B BAL SETTING
^W/B BAL SETTING
ATW : 0
WHITE BALANCE MODE : *AWB A,AWB B,3200K,5600K,VAR
W.BAL VAR = 3200K
ATW Speed : *Normal,Slow,Fast
ATW TARGET R != 0
ATW TARGET B != 0`:`# W/B BAL SETTING
^W/B BAL SETTING${bx?`
ATW : 0
ATW Speed !: *Normal,Slow,Fast
ATW TARGET R != 0
ATW TARGET B != 0`:''}`)+`
SHOCKLESS WB SW : 0
SHOCKLESS WB SPEED = 4
# PEDESTAL
^PEDESTAL
MASTER PEDESTAL = 0
R PEDESTAL = 0
G PEDESTAL = 0
B PEDESTAL = 0
PEDESTAL OFFSET : 0
# CHROMA
^CHROMA
CHROMA LEVEL SWITCH : 0 @${ue?'CHROMA LEVEL SW':'CHROMA LEVEL SWITCH'}
CHROMA LEVEL ${ue?'':'!'}= 0%
# COLOR TEMP SETTING / V-LOG COLOR TEMP SETTING
^COLOR TEMP SETTING${bx?`COLOR TEMP
COLOR TEMP = 3200K
>R GAIN = 0
>B GAIN = 0
>G AXIS = 0`:(ue?['ACH','BCH']:['ACH']).map(c=>`
COLOR TEMP ${c} = 3200K
>R GAIN ${c} = 0
>B GAIN ${c} = 0
>G AXIS ${c} = 0`).join('')}
# RGB GAIN CONTROL SETTING
^RGB GAIN CONTROL SETTING
G GAIN REL CONTROL SWITCH : 0 @G GAIN REL CONTROL SW
. RGB GAIN PRESET
^RGB GAIN CONTROL SETTINGRGB GAIN PRESET
>R GAIN ${ue?'!':''}= 0
>G GAIN ${ue?'!':''}= 0
>B GAIN ${ue?'!':''}= 0
. ${bx?'RGB GAIN':'RGB GAIN ACH/BCH'}
^RGB GAIN CONTROL SETTINGRGB GAIN${bx?`
>R GAIN = 0
>G GAIN = 0
>B GAIN = 0
>GAIN OFFSET : 0`:' ACH/BCH'+(ue?['ACH','BCH']:['ACH']).map(c=>`
>R GAIN ${c} = 0
>G GAIN ${c} = 0
>B GAIN ${c} = 0
>GAIN OFFSET ${c} : 0`).join('')}
# FLARE
^FLARE
FLARE : 1
>MASTER FLARE = 0
>R FLARE = 0
>G FLARE = 0
>B FLARE = 0
# DNR / V-LOG DNR
^DNR
DNR SW : 1 @DNR
>DNR LEVEL = 3
# HDR PAINT
^HDR PAINT
HLG MODE !: *FIX,VAR
SDR CONVERT MODE !: *FIX,VAR
. GAMMA/BLACK GAMMA
^HDR PAINTGAMMA/BLACK GAMMA
>BLACK GAMMA SW !: 0 @BLACK GAMMA
>MASTER BLACK GAMMA != 0
>R BLACK GAMMA != 0
>B BLACK GAMMA != 0
. KNEE
^HDR PAINTKNEE
>KNEE SW !: 0 @KNEE
>KNEE POINT != 100
>KNEE SLOPE != 0
. SDR CONVERT
^HDR PAINTSDR CONVERT
>GAIN != ${bx?-10:-6}db~${bx?-10:-6},-12,0
>POINT != 100
>SLOPE != 0
>BLACK OFFSET != 0`);
const CC=[['R','red'],['R_YE','red to yellow'],['YE','yellow'],['YE_G','yellow to green'],['G','green'],['G_CY','green to cyan'],['CY','cyan'],['CY_B','cyan to blue'],['B','blue'],['B_MG','blue to magenta'],['Mg','magenta'],['Mg_R','magenta to red']],LM=find('LINEAR MATRIX','MATRIX (R-G)_N')?.i,CR=find('COLOR CORRECTION','R SAT')?.i;
paint(2,`# Matrix
^LINEAR MATRIX
PRESET MATRIX : ${P('*NORMAL,CINEMA1,CINEMA2,USER,HD','NORMAL,*STD1,STD2,CINEMA1,CINEMA2,EBU,USER,HD','NORMAL,*STD1,STD2,CINEMA1,CINEMA2,USER,HD')}
MATRIX : o0
LINEAR MATRIX : o0
>LINEAR TABLE : *A,B
COLOR CORRECT : o0
>COLOR CORRECT : *A,B @COLOR CORRECT TABLE`);
const mt=pg.at(-1);mt.rows[mt.rows.length-1][2].i='COLOR CORRECT TABLE';mt.rows.push(['#','LINEAR MATRIX','NEGATIVE, POSITIVE'],...['R-G','R-B','G-R','G-B','B-R','B-G'].map(n=>{const[a]=[R('LINEAR MATRIX',n,'z!<=0>',{mn:`MATRIX (${n})_N`})];return[n,a[1]+a[1],{d:1,o:a[2].o,w:`Moves the colour along the ${n} axis. The first slider is for the negative side, the second for the positive side.`}]}),
['#','COLOR CORRECTION','Phase, Saturation'],...CC.map(([n,w])=>{const m=n.toUpperCase(),a=R('COLOR CORRECTION',n,'z<=0>',{mn:m+(m=='MG'?'_PHASE':' PHASE')}),b=R('COLOR CORRECTION',n,n=='Mg_R'?'z<=5>':'z<=0>',{mn:m+(m=='MG'?'_SAT':' SAT')});return[n,a[1]+b[1],{p:P(164,152,104),o:a[2].o,w:`The colour ${w}. The first slider turns the hue, the second makes the colour weaker or stronger.`}]}));
paint(3,`# GAMMA/BLACK GAMMA
^GAMMA/BLACK GAMMA
GAMMA : o1
>GAMMA MODE SELECT : *HD,NORMAL,CINEMA1,CINEMA2
>MASTER GAMMA = 0.45
>R GAMMA = 0
>B GAMMA = 0
>BLACK GAMMA : o0
>MASTER BLACK GAMMA ${st?'!':''}= 0
>R BLACK GAMMA ${st?'!':''}= 0
>B BLACK GAMMA ${st?'!':''}= 0
>BLACK GAMMA RANGE ${st?'!':''}= 1~1,1,3
>INITIAL GAMMA : 4.0,*4.5,5.0
# KNEE
^KNEE
KNEE : o1
${cx?'':`>KNEE MODE : ${ue?'MANUAL,*AUTO':'*MANUAL,AUTO'}`}
>KNEE MASTER POINT ${ue?'!':''}= 95%
>KNEE R POINT ${ue?'!= 25%':'= 0%'}
>KNEE B POINT ${ue?'!= 25%':'= 0%'}
>KNEE MASTER SLOPE ${ue?'!':''}= 130
>KNEE R SLOPE ${ue?'!= 80':'= 0'}
>KNEE B SLOPE ${ue?'!= 80':'= 0'}
${cx?'':`>AUTO KNEE RESPONSE ${bx?'!':''}= 4`}
# WHITE CLIP
^WHITE CLIP
WHITE CLIP : o1
>MASTER WHITE CLIP LEVEL = 109%
>R WHITE CLIP LEVEL = 0%
>B WHITE CLIP LEVEL = 0%
>HI COLOR : o0 @HI-COLOR
>HI COLOR LEVEL = 32 @HI-COLOR LEVEL
# DRS
^DRS
DRS : o0
>EFFECT DEPTH = 5`);
const ds=s=>`>KNEE APERTURE LEVEL = 0
>DETAIL KNEE = 0
>LEVEL DEPENDENT SWITCH : 0 @LEVEL DEPENDENT SW
>LEVEL DEPENDENT = 8
>DARK DETAIL SWITCH : 0 @${s&&st?'DARK DETAIL SWITCH':'DARK DETAIL SW'}
>DARK DETAIL = ${s?2:3}`,mm=ue?'–':'−',ab='A,B,C,A+B,A+C,B+C,*A+B+C',sk=(g,c)=>`^${g}
SKIN TONE DETAIL : 0
>MEMORY SELECT : *A,B,C
>ZEBRA : 0
>ZEBRA EFFECT MEMORY : ${ab}
>SKIN TONE EFFECT MEMORY : ${ab}
>SKIN TONE CRISP = ${c}
>I CENTER = 65
>I WIDTH = 63
>Q WIDTH = 32
>Q PHASE = 90`,dg=ue?'DOWNCON SETTING, ':'DOWNCON SETTING';
paint(4,`# DETAIL SETTING
^DETAIL SETTING
DETAIL : 1
>MASTER DETAIL = 0
>PEAK FREQUENCE = 6 @PEAK FREQUENCY
>CRISP = 0
>GAIN (+) = 31 @DETAIL GAIN(+)
>GAIN (-) = 31 @DETAIL GAIN(${mm})
>CLIP (+) = 0 @DETAIL CLIP(+)
>CLIP (-) = 0 @DETAIL CLIP(${mm})
${ds(0)}
# DOWNCON SETTING
. CHROMA
^${dg}CHROMA
>CHROMA LEVEL SWITCH : 0 @CHROMA LEVEL SW
>CHROMA LEVEL = 0%
. DETAIL SETTING
^${dg}DETAIL SETTING
DETAIL : 1
>MASTER DETAIL = 0
>H DETAIL LEVEL = 7
>V DETAIL LEVEL = 7
>PEAK FREQUENCY = 22.4~22.4,12.4,37.1
>V DETAIL FREQUENCY = 10
>CRISP = 10
>CLIP (+) = 0 @DETAIL CLIP(+)
>CLIP (-) = 0 @DETAIL CLIP(${mm})
${ds(1)}
. SKIN TONE DETAIL
${sk(dg+'SKIN TONE DETAIL SETTING',8)}
# SKIN TONE DETAIL SETTING
${sk('SKIN TONE DETAIL SETTING',63)}`);
/* ---- Monitor Display, Lens, Focus, Crop, Preset ---- */
add('mon','Monitor Display','Monitor Display',A,P(170,158,111),[['#','Monitor Display'],...(ue?[['#','WFM','','in'],R('WFM','Mode','r<*Off|On(Y)|On(Y/Pb/Pr)>',{s:1,i:'WFM, Mode'}),R('WFM','Position','r<*UR|BR|UL|BL>',{s:1,i:'WFM, Position'})]:[]),['#','Status Indicator','','in'],...(bx?[]:[R('STATUS INDICATOR','RETURN SELECT',OF,{s:1})]),R('STATUS INDICATOR','STATUS(AUTO)',bx?ON:OF,{s:1}),...(ue?[R('STATUS INDICATOR','LEVEL GAUGE',OF,{s:1})]:[])]);
add('lens','Lens','Lens',A,P(171,159,111),[['#','Lens'],...(ue?[...L(`^LENS
Focus Mode : Manual,*Auto
>Face Detect AF : 0
>Target Marker !: 0`),R('LENS','Lost State Timeout','z!<=5s>',{s:1,d:1,r:[3,30]}),...L(`>AF Sensitivity : *NORMAL,STABLE
Zoom Mode : *Opt.Zoom,i.Zoom,D.Zoom`,'LENS'),R('LENS','Max Digital Zoom','z!<=x10>',{s:1,d:1,r:[2,10],at:10}),R('LENS','Digital Extender','r<*Off|x1.4|x2.0>',{p:172}),R('LENS','O.I.S. Mode','r<*Off|O.I.S.(STABLE)|O.I.S.(PAN/TILT)|Hybrid(STABLE)|Hybrid(PAN/TILT)>',{p:172}),R('LENS','ND Filter','r<*Through|1/4|1/16|1/64>',{p:172})]
:[R('LENS','Digital Extender','r<*Off|x1.4|x2.0>'),...(cx?[['ND/FX Filter Control','r<LOCAL|*REMOTE>',{f:'LOCAL',w:'Whether the two filter wheels are turned at the camera or from a distance.'}],['ND Filter','r<*CLEAR|1/2|1/4|1/16|1/64>',{f:'CLEAR',w:'Less light on the sensor: a half, a quarter, a sixteenth or a sixty-fourth.'}],['FX Filter','r<*CLEAR|CLEAR(OP)|CROSS|DF0|CAP>',{f:'CLEAR',w:'CROSS gives star rays, DF0 a soft picture, CAP closes the light off. CLEAR and CLEAR(OP) have no effect filter.'}]]:[R('LENS','ND Filter','r<THROUGH|*1/4|1/16|1/64>')])]),SET]);
if(st)add('focus','Focus Setting',cx?'Lens':'Focus Setting',A,P(0,159,111),[['#','Focus Setting'],...L(`^FOCUS SETTING
Focus Mode : *Manual,Auto
Focus Demand Mode : *Direct,Seamless,Interlock
AF Area Marker : ${cx?'*Off,VF Only,VF+CCU/ST2110':'*Off,Moni Only'}
>Frame Color : ${cx?'*White,Red,Green,Blue':'White,Red,Green,*Blue'}
>Frame Width : *Normal,Bold`),['AF Preset Enable',cx?'c<*Preset1|Preset2|*Preset3|*Preset4|*Preset5>':'c<*Preset1|*Preset2|*Preset3|*Preset4|*Preset5>',{o:'Preset1 to Preset5',f:cx?'Preset1 and Preset2 on':undefined,p:P(0,160,111),w:'Which of the five focus presets can be used.'}],...L(`AF Preset Select : ${cx?'Preset1,Preset2,Preset3,*Preset4,Preset5':'*Preset1,Preset2,Preset3,Preset4,Preset5'}
>AF Speed = ${cx?8:3}
>AF Area Size ${cx?'!':''}: *Small,Mid,Large
>AF Area Position ${cx?'!':''}: UP.Left,UP.Center,UP.Right,Left,*Center,Right,BTM.Left,BTM.Center,BTM.Right`,'FOCUS SETTING').map(r=>[r[0],r[1],{...r[2],...(cx?{p:160}:{})}])]);
if(ue){add('crop','UHD Crop','UHD Crop',A,172,[['#','Adjust'],R('CROP','Crop Output Select','r<*Yellow|Green|Magenta>',{mn:'CROP OUT'}),R('CROP','Crop Adjust','r<*Yellow|Green|Magenta>',{p:174}),R('CROP','Crop Marker','c<*Yellow|*Green|*Magenta>'),['Control pad','b<◀>b<▲>b<▼>b<▶>',{i:'Adjust, Control pad',w:'Moves the crop frame that you adjust.'}],['Speed','b!<Fast>b!<Slow>',{d:1,i:'Adjust, Speed',w:'Speed for moving the crop frame.'}],['Zoom','b!<T>b!<W>',{d:1,i:'Adjust, Zoom',w:'Size of the crop frame, when Crop Zoom is ON.'}],R('CROP','H','t<960:80>',{mn:'CROP H POSITION',p:174,f:'960'}),R('CROP','V','t<540:80>',{mn:'CROP V POSITION',p:174,f:'540'}),
 ['#','Crop Output PTZ'],['Speed','b<Fast>b<Slow>',{i:'Crop Output PTZ, Speed',w:'Speed of the camera movement.'}],['Control pad','b<◀>b<▲>b<▼>b<▶>',{i:'Crop Output PTZ, Control pad',w:'Pans and tilts the camera.'}],['Zoom','b<T> 0 b<W>\nb<×1.0>b<D-Ext.(x1.4)>b<D-Ext.(x2.0)>b<D-Zoom>',{i:'Crop Output PTZ, Zoom',w:'Zooms the camera.'}],['Focus','b!<Far> ------ b!<Near>b<Auto>b!<O.T.AF>',{i:'Crop Output PTZ, Focus'}],['-'],R('CROP','Crop Mode','r<Off|Crop(720)|*Crop(1080)>',{mn:'UHD CROP'}),R('CROP','Crop AF','r<*OFF|ON>'),R('CROP','Crop Zoom','r<*OFF|ON>'),R('CROP','3G SDI1 OUT','r<*Crop|FULL>'),R('CROP','NDI OUT','r<*Crop|FULL>'),R('CROP','IP OUT1(H.264/H.265)','r<*Crop|FULL>',{mn:'IP(H.264/H.265) OUT1'}),R('CROP','IP OUT2(H.264/H.265)','r<*Crop|FULL>',{mn:'IP(H.264/H.265) OUT2'})]);
const q='PRESET',z=175;
add('pre','Preset position','Preset position',A,174,[['#','Preset','*setting data which changed are reflected immediately'],['Preset thumbnails',[1,2,3,4,5,6,7,8,9].map(n=>`b<${n} Preset00${n}>`).join(''),{o:'Preset001 to Preset100'}],['Page and Home','s<*1|2|3|4|5|6|7|8|9|10|11|12> b<Home>',{o:''}],['SET / DEL','b<SET>b<DEL>'],['JPEG Image Save','s<PICT001> b<Save>b!<Load>b!<DEL>',{o:''}],['#','Limitation Setting'],...['Tilt Up','Tilt Down','Pan Left','Pan Right'].map(n=>[n,'Release b<Set>',{w:'Stores the present position as the limit for this side. Press again to release it.'}]),
 ['#','Pan/Tilt Lens Control'],['Speed','b<Fast>b<Slow>',{w:'Speed for pan, tilt and zoom.'}],['Control pad','b<◀>b<▲>b<▼>b<▶>',{w:'Pans and tilts the camera.'}],['Zoom','b<T> 0 b<W>\nb<×1.0>b!<D-Ext.(x1.4)>b!<D-Ext.(x2.0)>b!<D-Zoom>'],['Focus','b!<Far> ------ b!<Near>b<Auto>b!<O.T.AF>'],['Iris','b!<+> ------ b!<−>b<Auto>',{w:'Opens or closes the iris, or makes it automatic.'}],['Gain','b<▲> 0dB b<▼>',{w:'More or less gain.'}],
 ['#','Preset Setting'],...L(`^PRESET
Preset Smart Comp : Off,*Target Sync,w/ Wide Capture
^Speed
Preset Speed Unit : *Speed Table,Time
>Preset Speed Table : Slow,*Fast
>Preset Speed = 20
^PRESET ACCELERATION SETTING
Preset Acceleration : Manual,*Auto
>Rise S-Curve != 15
>Fall S-Curve != 15
>Rise Acceleration != 128
>Fall Acceleration != 128
>Rise Ramp Time != 0.1S~0.1,0.1,10
>Fall Ramp Time != 0.1S~0.1,0.1,10
^What a preset recalls
Preset Scope : *Mode A,Mode B,Mode C
Preset Digital Extender : 0
Preset Crop : 0
Preset Thumbnail Update : 1
Preset Name : *Reset,Hold
Preset Iris : 0
Preset Shutter : 0
Preset Zoom Mode : *Mode A,Mode B
Freeze During Preset : 0`)])}
/* ---- Linkage ---- */
const LK='Linkage',ip2=P(181,161,113);
add('trk','Tracking Data Output','Tracking Data Output',LK,P(179,160,112),[['#','Setting status'],['tbl',['Connection type',...(ue?['Serial']:[]),'IP(UDP)'],[['',...(ue?['Off']:[]),'Off']]],['tbl',['IP out','IP address','Port'],[1,2,3,4].map(n=>[n+'.','192.168.0.11'+n,'111'+n])],['#','Connection type'],['Camera ID',`t<255:80>${st?' (0-255)':''}`,{o:'0 to 255',f:'255'}],SET,...(ue?[['Serial','r<On|*Off>',{f:'Off'}]]:[]),['IP(UDP)','r<On|*Off>',{f:'Off',p:P(180,160,112),warn:'With this on, the network picture can arrive later or miss frames.'}],...(ue?[['Invert Pan/Tilt Axis','r<On|*Off>',{f:'Off',p:180}]]:[]),
 ['#','IP out'],['Output client select','c<Client 1|Client 2|Client 3|Client 4>',{p:P(180,161,113),f:'all off'}],...[1,2,3,4].flatMap(n=>[['#','Client '+n,'','in'],['IP address(IPv4)',`t<192.168.0.11${n}:150>`,{s:1,p:P(180,161,113),f:'192.168.0.11'+n,i:`Client ${n}, IP address(IPv4)`,w:'Address of this receiver.'}],['Port',`t<111${n}:70> (1 - 65535)`,{s:1,p:ip2,f:'111'+n,i:`Client ${n}, Port`,w:'Port of this receiver.'}]]),SET]);
if(ue){add('cloud','Cloud Server','Kairos Cloud',LK,181,[['#','Cloud Server'],['Mode','r<*Off|On>',{f:'Off',w:'Connects the camera to a cloud server.'}],['Cloud URL','t<>',{o:'up to 512 characters'}],['User ID','t<>'],['Password','t<>',{w:'Password for the cloud server.'}],['Recommended Cloud Server Platform Setting','c<*>',{o:''}],SET]);
add('csp','CSP Control','CSP Control',LK,182,[['#','Cyclic Synchronous Position Control'],['Mode','r<*Off|On>',{i:'CSP Mode',w:'For very exact movement by a computer. The camera asks for a new position at fixed times.',warn:'Normal pan, tilt, zoom and focus control does not work while this is on. It goes back to Off in standby.'}],['Destination IP Address','t<192.168.0.115:150>',{f:'192.168.0.115',w:'Address of the computer that controls the camera.'}],['Destination Port','t<1115:80>',{f:'1115',w:'Port of that computer.'}],['Source Port','t<1116:80>',{f:'1116',w:'Port on which the camera receives the commands.'}],['Cycle time','t<16:80>',{f:'16',o:'16 to 255 milliseconds',w:'Time between two commands.'}],SET])}
/* ---- users ---- */
const U=ue?'User mng.':'Access mng.',up=P(185,162,114),red=['=','Current "User auth." setting have possibility include vulnerability parameter.','#ff6a5f'];
add('user','User auth.','User auth.',U,up,[['#','Setting status'],['tbl',['User auth.','Authentication'],[['Off','Digest']]],...(st?[red]:[]),['tbl',['','User name','Access level'],[['1.','admin','Administrator']]],['#','Mode'],['User auth.','r<On|*Off>',{w:'On asks for a name and password for the Live page too. The Setup pages always ask for them.'}],['Authentication',ue?'r<Basic|*Digest>':'r<Basic|*Digest(MD5/SHA2)|Digest(SHA2)>'],['Wait time mode','r<*Mode1|Mode2>',{w:'How long you must wait after a wrong password. Mode1 waits longer and is safer. Mode2 waits shorter.'}],red,SET,['#','Add user.'],['User name','t<>',{o:'1 to 32 characters',w:'Name of the new user.'}],['Password','t<>',{o:'4 to 32 characters',w:'Password of the new user.'}],['Retype password','t<>',{w:'Type the same password again.'}],['Access level','r<*1.Administrator|2.Camera control>'],SET,['#','Delete user.'],['1. admin','Administrator b<Delete>',{i:'Delete user',w:'Removes this user.'}]]);
add('host','Host auth.','Host auth.',U,P(186,163,115),[['#','Setting status'],['tbl',['Host auth.','Host IP address','Access level'],[['Off','','']]],['#','Mode'],['Host auth.','r<On|*Off>',{f:'Off'}],SET,['#','Add host.'],['IP address','t<:150>',{w:'Address of a computer that may connect. With a slash and a number, such as 192.168.0.1/24, you allow a whole subnet.'}],['Access level','r<1.Administrator|*2.Camera control>',{f:'2.Camera control'}],SET,['#','Delete host.'],['1. 192.168.0.20','Administrator b<Delete>',{i:'Delete host',w:'Removes this computer from the list.'}],['2. 192.168.0.30','Camera control b<Delete>',{no:1,i:'Delete host',w:'Removes this computer from the list.'}]]);
if(st)add('rop','Rop','Rop',U,P(0,164,116),[['#','Setting status'],['tbl',['Authentication'],[['SHA2 & MD5']]],['=','User name: empty in the picture.'],['#','Mode'],['Rop auth.','r<*SHA2 & MD5|SHA2>',{f:'SHA2 & MD5',w:'How a remote operation panel (ROP) logs in. SHA2 alone is safer, but the panel must support it.'}],SET,['#','Add user.'],['User name','t<>',{o:'1 to 8 characters',i:'Rop, User name',w:'Name for a remote operation panel.'}],['Password','t<>',{o:'1 to 31 characters',i:'Rop, Password',w:'Password for that panel.'}],['Retype password','t<>',{i:'Rop, Retype password',w:'Type the same password again.'}],['Access level','r<*1.Administrator|2.Camera control>',{i:'Rop, Access level',w:'The picture shows this line, but the manual does not explain it for panels.'}],SET,['#','Delete user.'],['1. admin','b<Delete>',{i:'Rop, Delete user',w:'Removes this account.'}],['#','Common'],['Rop port','t<49152:120> (49152, 49200~49299)',{f:'49152',o:'49152, 49200 to 49299',w:'Port on which the camera listens to a remote operation panel.'}],SET]);
/* ---- network ---- */
const N='Network',np=P([187,187,188,188,189,189],[165,165,166,166,168,169],[117,117,118,118,0,120]),nl=[['Setting status','net'],['LAN','lan'],...(ue?[['SFP+','sfp']]:[['SFP28 primary','sfp'],['SFP28 secondary','sfp2']]),...(bx?[]:[['USB','usb']]),['DNS, Domain, Common','dns']],ne=(id,n,p,rows)=>add(id,n,N,N,p,rows,{links:nl}),fa=(ip,h)=>[['DHCP','r<On|*Off>',{s:1,i:h+', DHCP',f:'Off',w:'On lets the network hand out the address. Automatic addressing by a control panel (AUTO IP) then does not work.'}],['IP address(IPv4)',`i<${ip}>`,{s:1,i:h+', IP address(IPv4)',w:'The address of this connection. It must be unique on the network.',warn:'Every connection needs its own subnet.'}],['Subnet mask','i<255.255.255.0>',{s:1,i:h+', Subnet mask',f:'255.255.255.0',w:'Tells which addresses are on the same network.'}],['Default gateway',`i<${ip.replace(/\.\d+$/,'.1')}>`,{s:1,i:h+', Default gateway',w:'The router of this network.'}]],met=(h,v,d)=>['Metric',`t${d?'!':''}<${v}:80> (100~110)`,{i:h+', Metric',f:String(v),o:'100 to 110',w:'The connection with the lowest number goes first.',warn:'Give every connection another number.',...(d?{d:1}:{})}],v6=h=>[['#','IPv6 network','','in'],['Manual','r<On|*Off>',{s:1,i:h+', IPv6 Manual',f:'Off',w:'On lets you type an IPv6 address yourself.'}],['IP address(IPv6)','t<>',{s:1,i:h+', IP address(IPv6)',w:'The IPv6 address, with Manual on.'}],['Default gateway','t<>',{s:1,i:h+', IPv6 Default gateway',w:'The router for IPv6.'}],['DHCPv6','r<On|*Off>',{s:1,i:h+', DHCPv6',f:'Off',w:'Lets the network hand out the IPv6 address.'}]];
const un=['undefined','undefined','undefined'];
ne('net',N,np[0],[['#','Setting status'],['tbl',['','IP address(IPv4)','Subnet mask','Default gateway'],ue?[['LAN','192.168.0.10','255.255.255.0','192.168.0.1'],['SFP+','192.168.1.10','255.255.255.0','192.168.1.1'],['USB','0.0.0.0','0.0.0.0','0.0.0.0']]:[['LAN','192.168.0.209','255.255.255.0','192.168.0.1'],['SFP28 primary',...un],['SFP28 secondary',...un],['USB','0.0.0.0','0.0.0.0','0.0.0.0']]],...(st?[['=','The word undefined is printed like this in the picture, taken with nothing on these sockets. VLAN Media, VLAN Control, IPv6 and DNS are empty there.','#bdbdbd']]:[])]);
ne('lan','Network, LAN',np[1],[['#','LAN'],['#','IPv4 network','','in'],...fa(P('192.168.0.10','192.168.0.209','192.168.0.209'),'LAN'),...v6('LAN'),['-'],met('LAN',100),SET]);
const vl_=(h,t,ip,m,c,mi)=>[['#',t],['#','IPv4 network','','in'],...fa(ip,h),['-'],met(h,m),['VLAN ID (Control)',`t!<${c}:80> (1~4094)`,{d:1,f:String(c),o:'1 to 4094',i:h+', VLAN ID (Control)',w:'Number of the virtual network for control.'}],['#','IPv4 network (VLAN Media)','','in'],...fa('192.168.'+(c==10?100:101)+'.30',h+', VLAN Media').map(r=>[r[0],r[1].replace(/^([ri])</,'$1!<'),{...r[2],d:1}]),['-'],met(h+', VLAN Media',mi,1),['VLAN ID (Media)',`t!<${c==10?30:40}:80> (1~4094)`,{d:1,f:String(c==10?30:40),o:'1 to 4094',i:h+', VLAN ID (Media)',w:'Number of the virtual network for picture and sound.'}],['VLAN Tag','r<On|*Off>',{f:'Off',i:h+', VLAN Tag',w:'On puts control and media on one connection as two virtual networks.'}],SET];
if(ue)ne('sfp','Network, SFP+',188,[['#','SFP+'],['#','IPv4 network','','in'],...fa('192.168.1.10','SFP+'),['-'],met('SFP+',103),SET]);
else{const t=P('','SFP28','SFP'),y=P(0,30,40);ne('sfp',`Network, ${t} Primary`,np[2],vl_(t+' Primary',t+' Primary','192.168.1.'+y,103,10,107));ne('sfp2',`Network, ${t} Secondary`,np[2],vl_(t+' Secondary',t+' Secondary','192.168.2.'+y,106,20,108))}
if(!bx)ne('usb','Network, USB',P(188,168),[['#','USB'],['#','IPv4 network','','in'],...fa(P('192.168.2.10','192.168.3.30'),'USB'),...v6('USB'),['-'],met('USB',P(100,109)),SET].map(r=>ue&&r[2]?.f=='100'?[r[0],r[1],{...r[2],f:'109'}]:r));
ne('dns','Network, DNS, Domain, Common',np[5],[['#','DNS'],['DNS','r<Auto|*Manual>',{f:'Manual'}],['Primary server address','t<>',{s:1}],['Secondary server address','t<>',{s:1}],SET,['#','Domain'],['Domain','t<>',{w:'The network domain that the camera belongs to.'}],SET,['#','Common'],['HTTP port','t<80:70> (1-65535)',{f:'80'}],['Max RTP packet size','r<*Unlimited-1500byte|Limited-1280byte>'],['HTTP max segment size(MSS)','s<Unlimited(1460byte)>',{o:''}],['Easy IP Setup accommodate period','r<*20min|Unlimited>'],SET]);
const ap=P([190,191,193,193,194,194,195,195,196],[170,0,172,172,173,173,173,174,175],[121,0,0,123,123,124,124,124,125]),al=[['NTP','ntp'],...(ue?[['UPnP','upnp']]:[]),['HTTPS','https'],...(bx?[]:[['RTSP','rtsp']]),['SNMP','snmp'],['TSL5.0','tsl'],['Referrer check','ref'],['mDNS','mdns'],['802.1X','x1'],['Easy IP Setup','eip']],adv=(id,n,i,rows)=>add(id,'Advanced, '+n,'Advanced',N,ap[i],rows,{links:al});
adv('ntp','NTP',0,[['#','NTP'],['Synchronization with NTP','r<On|*Off>',{f:'Off'}],['NTP server address setting','s!<Auto|*Manual>',{d:1,f:'Manual'}],['NTP server address','t!<>',{d:1}],['NTP port','t!<123:70> (1-65535)',{d:1,f:'123'}],['Time adjustment interval','s!<1h>',{d:1,f:'1h',o:'1h to 24h'}],SET]);
if(ue)adv('upnp','UPnP',1,[['#','UPnP'],['Auto port forwarding','r<On|*Off>',{f:'Off'}],SET]);
pg.push(...K.https({links:al,p:P([191,198,198,199,199,200],[170,177,177,178,178,179],[121,127,127,128,128,129])}));
const ru=(h,n)=>[`RTSP request URL H.${h}(${n})`,`t<MediaInput/h${h}/stream_${n}>`,{w:`The last part of the address with which a player opens H.${h}(${n}).`,f:`MediaInput/h${h}/stream_${n}`}];
if(!bx)adv('rtsp','RTSP',2,[['#','RTSP'],['RTSP port','t<554:150> (1-65535)',{f:'554'}],...[1,2,3].map(n=>ru(264,n)),ru(265,1),ru(265,2),SET]);
adv('snmp','SNMP',3,[['#','SNMP'],['SNMP','r<On|*Off>',{f:'Off'}],['SNMP version','SNMPv3'],['User name','t<>',{o:'0 to 32 characters',w:'Name for SNMP. The network manager needs the same name.'}],['Authentication',ue?'r!<*MD5|SHA1>':'r!<MD5|*SHA1|SHA256|SHA384|SHA512>',{d:1,f:'SHA1',w:'How SNMP checks the password.'}],['Encryption method',ue?'r!<*DES|AES>':'r!<DES|*AES-128>',{d:1,...(ue?{f:'AES'}:{})}],['Password','t<>',{...(ue?{o:'8 to 16 characters with MD5, 8 to 20 with SHA1'}:{}),w:'Password for SNMP. The network manager needs the same password.'}],['System name','t<>',{o:'0 to 32 characters'}],['Location','t<>',{o:'0 to 32 characters'}],['Contact','t<>',{o:'0 to 255 characters'}],SET]);
adv('tsl','TSL5.0',4,[['#','TSL5.0'],['Index number','t<1:150>',{f:'1',o:'1 to 65534'}],['TSL5.0 port','t<62000:150>',{f:'62000',o:'1 to 65535'}],SET]);
adv('ref','Referrer check',5,[['#','Referrer check'],['Referrer check','r<*Enable|Disable>',{f:'Enable'}],SET]);
adv('mdns','mDNS',6,[['#','mDNS'],['Host name','t<panasonic-ptz>',{o:'up to 63 characters'}],SET]);
const cb='b!<Confirm>b!<Delete>',ci='t!<:110>b!<Select>b!<Execute>',xs=(i,w)=>({s:1,d:1,i,w});
adv('x1','802.1X',7,[['#','802.1x'],['802.1x','r<On|*Off>',{f:'Off',w:'Lets the camera log in to a protected network (IEEE 802.1X). Set the clock first.'+(ue?' The AW-RP150 and AW-RP60 controllers cannot reach the camera then.':'')}],['EAP authentication method','r!<*TLS|PEAP>',{d:1,f:'TLS',w:'The way of logging in. It must be one that the network accepts.'}],['#','TLS','','in'],['Client certificate type','r!<*PEM|PKCS#12>',{s:1,d:1,w:'The kind of certificate file that the camera uses to log in.'}],['Private Key password usage','r!<Enable|*Disable>',{s:1,d:1,w:'Enable when the certificate has a private key with a password.'}],['Private Key password','t!<>',{s:2,d:1,w:'Password of that private key.'}],['TLS User name','t!<>',{s:1,d:1,w:'User name for the network, with TLS.'}],['Client certificate install',ci,{s:1,d:1,w:'Puts the certificate file in the camera.'}],['Information',cb,xs('Client certificate, Information','Shows or deletes that certificate.')],['#','PEAP','','in'],['User name','t!<>',xs('PEAP, User name','User name for the network, with PEAP.')],['Password','t!<>',xs('PEAP, Password','Password for that user name.')],['-'],['CA Certificate install',ci,{d:1,w:'Puts the certificate of the authority in the camera.'}],['Information',cb,{d:1,i:'CA Certificate, Information',w:'Shows or deletes that certificate.'}],SET]);
adv('eip','Easy IP Setup Tool Plus',8,[['#','Easy IP Setup Tool Plus'],['Plain text usage','r<Enable|*Disable>',{f:'Disable'}],SET]);
/* ---- maintenance ---- */
const MT='Maintenance',mp=P(205,184,133),ip=P(206,184,133);
add('log','System log','System log',MT,P(204,183,132),[['#','System log'],['System log','s<*Event log|Error log1|Error log2> b<Execute>'],['tbl',['No.','Date & Time','Event code','Description'],[['1','JAN/02/2020 23:40','W1314','<Stream> Mjpeg ch1 Stop. 210.160.8.66']]],['=','The picture in the manual has more lines.','#bdbdbd']]);
add('maint','Maintenance','Maintenance',MT,mp,[['#','Maintenance'],...(ue?[['Fan1','r<Auto|Low|Mid|*High>'],['Fan2','r<Auto|Low|Mid|*High>'],['Wireless Control','r<*Enable|Disable>'],['Wireless ID','r<*CAM1|CAM2|CAM3|CAM4>',{w:'The camera button of the wireless remote control that this camera listens to.'}],['Status Lamp','r<Disable|*Enable>',{w:'Disable keeps the status lamp dark while the camera works.'}]]:[['Fan1','r<*Normal|Powerful>',{w:'How hard the cooling fan works.'}]]),['Reset to the default (Except the network settings)','b<Execute>'],['Reboot','b<Execute>',{w:'Restarts the camera without changing settings.'}]]);
add('info','Product info.','Product info.',MT,ip,[['#','Product info.'],['Model no.',P('made unreadable in the picture','AK-UCX100KGS','AK-UBX100GJ')],['MAC address(LAN)',P('xx-xx-xx-xx-xx-xx','00-80-45-2F-38-FB','00-80-45-2F-3B-82'),{w:'The fixed hardware address of the LAN connector.'}],...(ue?[['MAC address(SFP+)','xx-xx-xx-xx-xx-xx',{w:'The fixed hardware address of the SFP+ socket.'}]]:[[P('','MAC address(SFP28 PRI)','MAC address(SFP PRI)'),P('','00-80-45-2F-38-FC','00-80-45-2F-3B-83'),{w:'The fixed hardware address of the first optical socket.'}],[P('','MAC address(SFP28 SEC)','MAC address(SFP SEC)'),P('','','00-80-45-2F-3B-84'),{w:'The fixed hardware address of the second optical socket.'}]]),...(ue?[]:[['Serial no.',P('','G4ES20011','UBXES1-07')]]),['Firmware version',P('V00.30','V00.37-000-00.00','V00.19-000-00.00')],['Activation',P('NDI, NDI|HX, MoIP Activated','NDI','NDI, MoIP Activated')],['Operation time',P('361h','63h','273h')],['Viewer software installation counter','0'],['OSS license display','b<View>'],['Firmware file','t<:150>b<Select>b!<Execute>']]);
add('back','Backup','Backup',MT,P(207,185,134),[['#','Backup'],['#','Download','','in'],['Config data type','s<Camera(CURRENT)>',{s:1,w:'What to save.'}],['Download','b<Download>',{s:1}],['#','Upload','','in'],['Config data type','s<Camera(CURRENT)>',{s:1,i:'Upload, Config data type',w:'What the file holds that you want to load.'}],...(ue?[['Scene update','r!<*On|Off>',{s:1,d:1,w:'Whether loading a file also changes the scene.'}]]:[]),['Config data','t<:130>b<Select>',{s:1}],['Upload','b!<Upload>',{s:1,d:1}]]);
pg.push(...K.admin(P(113,111,73)));
/* the slider of SYNCHRO SCAN: ends from the manual, its steps are not given */
for(const P of pg)for(const r of P.rows||[])if(r[0]=='SYNCHRO SCAN'&&/z!?</.test(r[1]))r[2].o='at 59.94p and 59.94i: 60.0Hz to 7200Hz; the start depends on the format';
window.UE160_MISS=miss;
return{name,label:'Web page',theme:'k',start:'live',live:'live',css:K.css,top:q=>{const h=K.top({name})(q);return ue?h:h.replace(/<button data-off.*?<\/button>/,'')},side:K.side,note:`This is our own drawing of the web page of the ${name}, after the pictures in the manual. All values are the ones printed there, not readings from a camera.`,txt:{...K.T,'Easy IP Setup accommodate period':K.T['Easy IP Setup accommodate period']||'How long the setup program can change the network settings after the camera has started.'},sets:{admin:K.ADMIN},pages:pg,
menu:[['Setting status','status'],[S],[BC,'sys'],...(ue?[['Pan/Tilt','pt']]:[]),['Date&Time','date'],['Live page','lpage'],[SG],['Output','out'],['Return','ret'],...(ue?[['IP Signal','ips']]:[]),[bx?'Image':A],[V,'vip'],[MO,'moip'],...(bx?[]:[['Audio','aud']]),['Paint','bri'],['Monitor Display','mon'],['Lens','lens'],...(bx?[['Focus Setting','focus']]:[]),...(ue?[['UHD Crop','crop'],['Preset position','pre']]:[]),[LK],['Tracking Data Output','trk'],...(ue?[['Kairos Cloud','cloud'],['CSP Control','csp']]:[]),[U],['User auth.','user'],['Host auth.','host'],...(st?[['Rop','rop']]:[]),[N],['Network','net'],['Advanced','ntp'],[MT],['System log','log'],['Maintenance','maint'],['Product info.','info'],['Backup','back']],
intro:{live:'The page that opens first: the picture and the controls of the camera'+(ue?', also as shown on a touch panel or a phone.':'.'),system:'Status, frequency, format, tally, sync, clock and the Live page. Mostly the same settings as the camera menu.',signals:'What each output carries, and the return pictures.','video over ip':'How the camera sends its picture over the network.','media over ip':'Picture and sound as SMPTE ST2110, with JPEG XS, PTP and NMOS.','image/audio':ue?'Sound, displays, lens, crop and presets.':'Sound, displays, lens and focus.',paint:'Exposure, colour, matrix, gamma, knee and detail, and the scene and user files.',linkage:ue?'Tracking data, the cloud server and exact position control.':'Tracking data for graphics systems.','user mng.':'User accounts and which computers may connect.','access mng.':'Accounts for people, computers and remote operation panels.',network:'Addresses, clock server, HTTPS and other network functions.',maintenance:'Log, versions, firmware update, reset and backup.','first account':'The first time that you open the page, you make an administrator account.'}}};
