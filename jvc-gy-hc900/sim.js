/* Working menu of the JVC GY-HC900. How the menu moves: manual pages 107, 108, 166 to 169. Camera behaviour: pages 40 to 46, 54, 60 to 68 and 75 to 87.
   Display: pages 170 to 175. Status screens: pages 41 and 179 to 181. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://manuals.jvckenwood.com/download/files/B5A-2755-10.pdf#page=',M=/m=(\w+)/.exec(location.hash)?.[1]||'chu';
/* the tree for this model. Every item keeps its own value. */
const prep=(l,path,mm)=>l.filter(i=>(i.m||mm||[M]).includes(M)).map(i=>{const p=[...path,bare(i.n)],o=i.o?i.o.split('|'):null,d=!o?-1:o.length==1?0:o.findIndex(x=>x[0]=='*'); /* -1: the manual gives no factory setting, so the value stays empty */
 const x={...i,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p,i.m||mm):null;return x});
const TREE=prep(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}},flip=p=>setV(p,V(p)=='On'?'Off':'On');
const CF='Camera Function>',US=CF+'User Switch Set>',LV='LCD/VF>',AS=LV+'Shooting Assist>',MK=LV+'Marker Settings>Marker',DT=LV+'Display Type>',DO=LV+'Display On/Off>',CP='Camera Process>',WB=CP+'White Balance>',RS='System>Record Set>',RF=RS+'Record Format>',VS='A/V Set>Video Set>',LIVE='Network>Live Streaming>Live Streaming';
/* camera state that is not a menu setting */
const cam={on:true,full:false,irisA:true,F:2.8,shOn:true,shi:0,vari:false,vs:60,gsw:'L',wsw:'PRST',alt:false,memA:'',memB:'',nd:'1/64',sel:'',lock:false,keys:false,rec:false,rev:false,exp:false,disp:1,vf:true,out:'CAM/AUTO KNEE ON',lux:false,spot:false,slot:'A',tcd:'TC',gen:'R-RUN',zoom:50,zoomT:0,accuT:0,st:-1,ct:null,tcp:null,tc:0,src:['FRONT','FRONT','FRONT','FRONT'],aud:'AUTO',bl:1,ok:false};
const STEP={60:['1/60','1/100','1/120','1/250','1/500','1/1000','1/2000'],50:['1/50','1/60','1/100','1/120','1/250','1/500','1/1000','1/2000']},SLOW={60:['1/30','1/15','1/7.5','1/3.75'],50:['1/25','1/12.5','1/6.25','1/3.125']},FN=[1.4,2,2.8,4,5.6,8,11,16];
const fav=[];
/* m: open menu. stack holds the way back. */
let m=null;
const rootList=()=>({title:'Main Menu',list:TREE,cur:0,top:0}),favList=()=>({title:'Favorites Menu',fav:true,list:[...fav.map(i=>({ref:i,n:i.n})),{n:'Edit Favorites',edit:1}],cur:0,top:0});
const real=i=>i.ref||i,has=i=>!!i.s&&!i.opts,here=()=>m&&m.stack.at(-1);
const jl=()=>/J-Log1|HLG/.test(V(CP+'Color Space')),hz=()=>/^(50|25)/.test(V(RF+'A Frame Rate')||'')?50:60,slow=()=>V(CF+'Shutter')=='Slow',steps=()=>(slow()?SLOW:STEP)[hz()];
const FA=n=>cam.full&&V(CF+'Full Auto>'+n)!='SW Set',agc=()=>FA('Gain')||V(CF+'GAIN '+cam.gsw)=='AGC',irisA=()=>FA('Iris Control')||cam.irisA,shutA=()=>FA('Shutter')||V(CF+'Shutter')=='EEI',faw=()=>FA('White Balance')||V(CF+'FAW')==cam.wsw,anyAE=()=>!jl()&&(agc()||irisA()||shutA());
const grey=i=>{const p=i.path||'',sys=V(RF+'System'),cs=V(CP+'Color Space'),fr=V(RF+'A Frame Rate')||'',is=(...l)=>l.includes(p);
 if(cam.rec&&/^(TC\/UB|System>Record Set|System>Media|System>Reset All)/.test(p))return 'Not available while recording.';
 if(p==CF+'Pixel Mapping'&&sys=='High-Speed')return 'Not available in High-Speed.';
 if(p==CF+'AE Level'&&jl())return 'Not available with J-Log1 or HLG.';
 if(p==CP+'Color Space>Colorimetry'&&!/HLG|ITU2020/.test(cs))return 'Only for HLG and ITU2020.';
 if(p.startsWith(CP+'Gamma')&&jl())return 'Not available with J-Log1 or HLG.';
 if(p.startsWith(CP+'Black Toe')&&jl())return 'Not available with J-Log1 or HLG.';
 if(p==CP+'Black Toe>Stretch Level'&&V(CP+'Black Toe')!='Stretch')return 'Only shown when Black Toe is Stretch.';
 if(p==CP+'Black Toe>Compress Level'&&V(CP+'Black Toe')!='Compress')return 'Only shown when Black Toe is Compress.';
 if(is(AS+'Zebra>Top 2',AS+'Zebra>Bottom 2')&&V(AS+'Zebra')!='2 Patterns')return 'Only with 2 Patterns.';
 if(p==AS+'Zebra>Detect'&&!(jl()&&V(LV+'Convert to ITU709')!='Off'))return 'Only with J-Log1 or HLG while Convert to ITU709 is on.';
 if(V(MK+'>Grid Marker')=='On'&&is(MK+'>Aspect Ratio',MK+'>Aspect Marker',MK+'>Safety Zone'))return 'Does nothing while Grid Marker is on.';
 if(p==MK+'>Aspect Marker'&&/^16:9/.test(V(MK+'>Aspect Ratio')))return 'Fixed at Off while Aspect Ratio is 16:9 or 16:9(+4:3).';
 if(p==DT+'Shutter'&&!/^25p/.test(fr))return 'DEG is possible only at 25p.';
 if(p=='TC/UB>UB Mode>Preset'&&V('TC/UB>UB Mode')!='Preset')return 'Only when UB Mode is Preset.';
 if(p=='TC/UB>TC Preset'&&cam.gen=='REGEN')return 'Not available with the TC GEN switch at REGEN.';
 if(p==RS+'Rec Mode'&&/Web|High/.test(sys))return 'Fixed at Normal in this format.';
 if(p==RS+'Slot Mode'&&sys=='HD+Web')return 'Cannot be selected in HD+Web.';
 return ''};
const shown=i=>{const r=real(i);if(i.edit||has(r)||r.a||!r.opts)return r.s||i.edit||r.a=='text'?'':r.a=='info'?'':'';return r.opts[r.v]??''};
/* a setting with its own sub-items opens a list that starts with the setting itself */
const kids=i=>i.opts?[{...i,s:null,self:i},...i.s]:i.s;
const self=i=>i.self||real(i);


/* ---------- picture ---------- */
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},iso=()=>V(DT+'Gain')=='ISO';
/* how much lighter or darker the drawn picture gets, in stops. Zero is F2.8, 1/60, 0dB and ND 1/64, the figure on page 170. */
const secs=s=>1/+s.slice(2),shTxt=()=>!cam.shOn||cam.lux?'1/'+hz():cam.vari?'1/'+cam.vs.toFixed(2):steps()[Math.min(cam.shi,steps().length-1)];
function exposure(){const t=cam.lux?V(US+'Lolux'):V(CF+'GAIN '+cam.gsw),st=/ISO/.test(t)?Math.log2(+t.slice(3)/800):(parseFloat(t)||0)/6;
 return anyAE()?+V(CF+'AE Level')/3:{CLEAR:6,'1/4':4,'1/16':2,'1/64':0}[cam.nd]+2*Math.log2(2.8/cam.F)+st+Math.log2(secs(shTxt())*60)}
/* gain settings have one list in dB and one in ISO (pages 112 and 115) */
function gainList(){const I=iso(),L=[[CF+'GAIN L','AGC|ISO25600|ISO20000|ISO16000|ISO12800|ISO10000|ISO8000|ISO6400|ISO5000|ISO4000|ISO3200|ISO2500|ISO2000|ISO1600|ISO1250|ISO1000|ISO800|ISO640|ISO500|ISO400','ISO800'],[CF+'GAIN M','','ISO1600'],[CF+'GAIN H','','ISO3200'],[CF+'AGC Limit','ISO25600|ISO12800|ISO6400|ISO3200|ISO1600','ISO6400'],[US+'Lolux','ISO102400|ISO51200|ISO25600|ISO12800','ISO51200']];
 for(const [p,o,z] of L){const i=ALL[p];if(I==/ISO/.test(i.opts.at(-1)))continue;i.db??=[i.opts,i.d];if(I){i.opts=(o||L[0][1]).split('|');i.v=i.d=i.opts.indexOf(z)}else{i.opts=i.db[0];i.v=i.d=i.db[1]}}}
const DEV=n=>({FRONT:V('A/V Set>Audio Set>Front Mic Select')=='Mono'?'FR1+2':'FRONT'+(n%2+1),REAR:'REAR'+(n%2+1),WIRELESS:'WL'+(n%2+1)}[cam.src[n]]);
const ref=n=>{const s=cam.src[n],k=n%2+1;return s=='WIRELESS'?'':s=='FRONT'?V(`A/V Set>Audio Set>Front Mic ${k} Ref.`):''};
const dots=(a,b)=>a+'–'+b;
/* status screens, pages 179 to 181. Only the lines the figures show; a value nothing states stays empty. */
const STAT=[
 ['USER Switch Set',()=>[0,1,2,3,4,5,6].map(n=>['USER'+n,V(US+'USER'+n)]),US.slice(0,-1)],
 ['Camera',()=>[['Chroma Aberration',V(CF+'Chroma Aberration')=='Off'?'Off':''],['FAW',V(CF+'FAW')],['GAIN L',V(CF+'GAIN L')],['GAIN M',V(CF+'GAIN M')],['GAIN H',V(CF+'GAIN H')],['Colorimetry',V(CP+'Color Space')=='ITU709'?'ITU709':V(CP+'Color Space>Colorimetry')],['White Balance',faw()?'':cam.wsw=='PRST'?'':'AWB '+cam.wsw]]],
 ['LCD/VF',()=>[['Zebra 1',dots(V(AS+'Zebra>Bottom 1'),V(AS+'Zebra>Top 1'))],['Zebra 2',dots(V(AS+'Zebra>Bottom 2'),V(AS+'Zebra>Top 2'))],['Marker Aspect',V(MK+'>Aspect Ratio')],['Safety Zone',V(MK+'>Safety Zone')]],'LCD/VF'],
 ['Record Format',()=>{const f=[(V(RF+'A Format')||'').replace('(',' ('),[(V(RF+'A Resolution')||'').replace('x','×'),V(RF+'A Frame Rate'),(V(RF+'A Bit Rate')||'').split(' ')[0]].filter(Boolean).join(' '),(V(RF+'A Audio')||'').replace(/(\dCH) (\d+) bit/,'$2bit $1')],B=V(RF+'System')!='HD+Web';return [['AFormat',f[0],'-'],['',f[1],'-'],['',f[2]],['BFormat',B?f[0]:'','-'],['',B?f[1]:'','-'],['',B?f[2]:'']]},RF.slice(0,-1)],
 ['Audio Input',()=>[0,1,2,3].map(n=>['CH'+(n+1)+'  '+DEV(n).replace('WL','WIRELESS'),ref(n)]),'A/V Set>Audio Set'],
 ['Audio Output',()=>[['AUDIO OUT  CH1',''],['AUDIO OUT  CH2',''],['AUDIO OUT level',V('A/V Set>Audio Set>AUDIO OUT Ref.')],['PHONE  L',''],['PHONE  R',''],['Speaker','']],'A/V Set>Audio Set'],
 ['Video',()=>[['SDI OUT1',V(VS+'SDI OUT1'),'-'],['  Resolution',V(VS+'SDI OUT1>Resolution')],['SDI OUT2',V(VS+'SDI OUT2'),'-'],['  Resolution',V(VS+'SDI OUT2>Resolution')],['SDI Rec Trigger',V(VS+'SDI Rec Trigger')],['HDMI OUT',V(VS+'HDMI OUT'),'-'],['  Resolution',V(VS+'HDMI OUT>Resolution')]],'A/V Set>Video Set'],
 ['Power',()=>[['System','40 W','-'],['',.32,'bar'],['Connected Devices','4 W','-'],['',.05,'bar'],['  Wireless Slot','','-'],['  Expansion Unit','','-'],['  LIGHT','']]],
 ['Planning Metadata',()=>[['Title1',''],['Title2',''],['Description',''],['Creator','']],RS+'Clear Planning Metadata'],
 ['Network',()=>[['Web Username','','-'],['','jvc'],['Web Password','','-'],['','']],'Network>Web'],
 ['LAN',()=>['Link','DHCP','IP Address','MAC Address','Hostname'].map(n=>[n,'']),'Network>Connection Setup'],
 [M=='chu'?'USB/Int. WLAN':'USB',()=>['Interface','Status','Type','SSID','Security Type','Passphrase','DHCP'].map(n=>[n,'']),'Network>Connection Setup'],
 ['Streaming',()=>[['Live Streaming','','-'],['',V(LIVE)=='On'?'In Progress':'Off'],['  Type',V('Network>Live Streaming>Server>Streaming Server>Type'),'-']],'Network>Live Streaming'],
 ['Upload',()=>[['Upload',V('Network>Upload Settings>Upload'),'-'],['Server',V('Network>Upload Settings>Auto Upload>Server')]],'Network>Upload Settings']];
const MODE={'Pre Rec':'P','Clip Continuous':' C','Interval Rec':' I','Frame Rec':' F'};
function view(){
 const t=n=>String(n).padStart(2,'0'),A=cam.full,sc=Math.floor(cam.tc/60),T=now(),D=n=>V(DO+n)!='Off',fr0=V(RF+'A Frame Rate')||'30p',sys=V(RF+'System'),fa=V(AS+'Focus Assist')=='On',d0=cam.tc0||[0,0,0,0],ln=/AE/.test(V(US+'AE Lock').replace('/FAW',''))||V(US+'AE Lock')=='AE/FAW',lf=/FAW/.test(V(US+'AE Lock')),L=a=>a?(cam.lock&&ln?'L':'A'):'';
 const wbt=cam.wsw=='PRST'?V(WB+(cam.alt?'Alternative Temp.':'Preset Temp.')):cam.wsw=='A'?cam.memA:cam.memB,toe=V(CP+'Black Toe'),z=V(DT+'Zoom'),live=V(LIVE)=='On',mode=MODE[V(RS+'Rec Mode')]||'';
 const o={off:!cam.on,vfoff:!cam.vf,bl:cam.bl,bars:/BARS/.test(cam.out),ev:exposure(),zebra:cam.zeb,assist:fa?{Blue:'#3f7dff',Red:'#ff3a3a',Green:'#38e05a'}[V(AS+'Focus Assist>Color')]:null,accu:cam.accuT>T,
  marker:V(MK)=='On'?{grid:V(MK+'>Grid Marker')=='On',safe:parseFloat(V(MK+'>Safety Zone'))||0,centre:V(MK+'>Center Mark')=='On',ar:V(MK+'>Aspect Ratio'),am:V(MK+'>Aspect Marker')}:null,
  expand:cam.exp,rec:cam.rec,review:cam.rev,mode,live:live&&D('Live Streaming'),disp:cam.tcp?2:cam.disp,ub:cam.tcd=='UB',tc:`${t(d0[0])}:${t(d0[1])}:${t((d0[2]+sc)%60)}:${t(Math.min(59,cam.tc%60))}`,drop:V('TC/UB>Drop Frame')=='Drop',gen:cam.gen,
  d:{bat:D('Battery'),media:D('Media Remain'),ok:D('OK Mark'),vfmt:D('Video Format'),status:D('Media Status'),tc:D('TC/UB'),time:D('Time')&&V(RS+'Time Stamp')!='On',fa:D('Focus Assist'),zeb:D('Zebra'),nd:D('ND Filter'),iris:D('Iris'),shut:D('Shutter'),gain:D('Gain'),wb:D('White Balance'),ae:D('AE Level'),meter:D('Audio Meter'),lock:D('Operation Lock')},
  battery:V(DT+'Battery')=='Time'?'282min':'',slot:cam.slot,ok:cam.ok,input:/SDI In/.test(sys)&&D('SDI IN')?'SDI IN':'',fmt:(sys=='SD'?'':'1080/')+fr0,trig:D('Rec Trigger')&&(V(VS+'SDI Rec Trigger')!='Off'||V(VS+'HDMI OUT>Rec Trigger')=='On'),
  zoomN:z=='Number'&&D('Zoom')?t(Math.round(cam.zoom*.99)):null,zoom:z!='Number'&&D('Zoom')&&cam.zoomT>T?cam.zoom/100:null,focus:V(DT+'Focus')=='Feet'&&D('Focus')?'5.6ft':'',oplock:cam.keys,
  cs:D('Color Space')?V(CP+'Color Space'):'',toe:toe=='Normal'||!D('Black Toe')?'':toe.toUpperCase(),skin:V(CP+'Detail>Adjust>Skin Detail')=='On'&&D('Skin Detail'),nd:cam.nd=='CLEAR'?'':'ND'+cam.nd,
  irisA:L(irisA()),iris:'F'+(irisA()?2.8:cam.F),shutA:L(shutA()),shut:cam.shOn&&!cam.lux||shutA()?(shutA()?'1/60':V(DT+'Shutter')=='DEG'&&!grey(ALL[DT+'Shutter'])?'':shTxt()):'[OFF]',ae:anyAE()?'AE'+(V(CF+'AE Level')=='0'?'±0':V(CF+'AE Level')):'',sel:cam.sel,gainA:cam.lux?'':L(agc()),lux:cam.lux,gain:cam.lux?V(US+'Lolux'):agc()?(iso()?'ISO102400':''):V(CF+'GAIN '+cam.gsw),
  wbA:faw()?(cam.lock&&lf?'L':'A'):'',wb:[cam.wsw=='PRST'?'P':cam.wsw,wbt],awb:cam.awb,blink:cam.blink,spot:cam.spot?V(US+'Spot Meter'):'',audA:FA('Audio')||cam.aud=='AUTO',src:[0,1,2,3].map(DEV),
  big:[sys=='SD'?'':'1080/'+fr0,(V(RF+'A Bit Rate')||'').split(' ')[0]].join(' '),slotMode:{Dual:'DUAL','Backup B':'BACKUP','Backup EXT':'BACKUP'}[V(RS+'Slot Mode')]||'',
  tcp:cam.tcp,ct:cam.ct&&{opts:cam.ct.opts,i:cam.ct.i,more:cam.ct.more},mono:V(CP+'Color Gain')=='Off',sat:+V(CP+'Color Gain')||0};
 if(cam.st>=0){const q=STAT[cam.st];o.status={t:q[0],rows:q[1](),i:cam.st,n:STAT.length}}
 if(m&&cam.on){const h=here(),list=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-5);o.menu={title:h.title,fav:h.fav,edit:h.editing,n:list.length,top:h.top,cur:h.cur-h.top,rows:m.format?[]:list.slice(h.top,h.top+6).map(i=>{const r=self(i);return [(h.marks?.has(i)?'✗ ':'')+i.n,h.editing?'':shown(i),!!(r.path&&grey(r))]}),format:!!m.format,
   guide:m.ask?[['●','Set']]:m.pop?[['●','Set'],['◀','Cancel']]:h.editing?[['USER1','Exit'],['USER2','Delete'],['●','Move']]:h.fav?[['DISPLAY','Main']]:[['DISPLAY','Favorites'],['USER1','Add',fav.includes(self(list[h.cur]))||fav.length>=20]],pop:m.pop&&{opts:m.pop.opts,i:m.pop.i,old:m.pop.old},ask:m.ask}}
 return o}
const g=cv.getContext('2d');
function draw(){const st=view();drawScreen(g,800,450,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
let sayT='';const say=t=>{sayT=t};

/* ---------- explanation under the screen ---------- */
let last='',note='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'';const pg=p=>` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`;
 if(cam.st>=0){const q=STAT[cam.st],N=q[0];h=`<b>Status › ${N}</b><p>${N=='Power'?'Shows how much power the whole camera and the connected devices use. The numbers are the ones in the manual\u2019s picture. If System goes over the rating, the camera cuts the power to LIGHT and both DC OUT terminals.':/Planning/.test(N)?'Shows the clip data loaded over the network. Nothing is loaded in this example.':/^(LAN|USB)/.test(N)?'Shows how the camera is connected. There is no connection in this example, so the lines are empty.':N=='Network'?'Shows the name and password for the camera\u2019s web page. The manual hides the password in its picture.':N=='Upload'?'On the camera this screen also shows a progress bar during an upload.':'Shows the present settings. A line stays empty when the manual does not state a factory setting.'} Left and right go to the next screen.${q[2]?' MENU/THUMB opens the matching menu.':' This screen has no menu of its own.'}</p><p>${pg([179,179,179,179,179,179,180,180,180,180,180,181,181,181][cam.st])}</p>`}
 else if(cam.ct)h=`<b>Colour temperature</b><p>Up and down choose a value, right shows all values from 2300K to 15000K, Set confirms.</p><p>${pg(66)}</p>`;
 else if(cam.tcp)h=`<b>TC Preset</b><p>Left and right choose a pair of digits, up and down change it. Set confirms, CANCEL/RESET puts it at zero, TC PRESET leaves it unchanged.</p><p>${pg(78)}</p>`;
 else if(!m){h=note||`<b>${cam.on?'Shooting':'Camera off'}</b><p>${cam.on?'Press MENU/THUMB to open the menu, or try the buttons and switches. The layout and the readings come from the figures in the manual. They are examples, not live values, and a reading the manual does not give stays empty. The picture is our own drawing.':'Turn POWER to ON to start.'}</p><p>${pg(cam.on?170:35)}</p>`}
 else{const i=here().list[here().cur],r=i&&self(i);if(i?.slot)h=`<b>System › Media › Format Media › Slot ${i.slot}</b><p>Choose the card to erase. Everything on it is deleted.</p><p>${pg(51)}</p>`;else if(!i||i.edit)h=`<b>${here().fav?'Favorites Menu':''}</b><p>${fav.length?'Your own menu, up to 20 items. Edit Favorites changes the order or removes items.':'Your own menu is still empty. In the Main Menu, select a setting and press USER1 to add it.'}</p><p>${pg(here().fav||here().editing?167:166)}</p>`;
  else{const gr=grey(r);h=`<b>${r.path.split('>').join(' › ')}</b><p>${r.what}</p>${gr?`<p>${gr}</p>`:r.w?`<p>${r.w}</p>`:''}${r.opts?.length>1&&r.d>=0?`<p>Factory setting: ${r.opts[r.d]}</p>`:r.opts?.length>1&&r.v<0&&!/does not/.test(r.w||'')&&r.n!='Setup File'?'<p>The manual does not state a factory setting, so nothing is filled in.</p>':''}<p>${pg(r.p)}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=last){$('tip').innerHTML=h;last=h}}

/* ---------- switches ---------- */
const SW=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['Lens IRIS',['A','M'],()=>cam.irisA?'A':'M','irissw'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['WHT.BAL',['B','A','PRST'],()=>cam.wsw,'wbsw'],['ND FILTER',['CLEAR','1/4','1/16','1/64'],()=>cam.nd,'nd'],['OUTPUT',['CAM/AUTO KNEE ON','CAM/AUTO KNEE OFF','BARS'],()=>cam.out,'output'],['TC DISPLAY',['TC','UB'],()=>cam.tcd,'tcd'],['TC GEN',['F-RUN','R-RUN','REGEN'],()=>cam.gen,'tcgen']];
if(M=='chu')SW.push(['Viewfinder ZEBRA',['ON','OFF'],()=>cam.zeb?'ON':'OFF','zebra']);
$('sws').innerHTML=SW.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SW.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- actions ---------- */
const open=()=>{m={stack:[lastFav?favList():rootList()]}};let lastFav=false;
const enter=i=>{const r=self(i);if(i.slot){m.format=1;m.ask={opts:['Format','Cancel'],i:1};m.do=()=>say('On the camera, the card would now be erased. Page 51 shows the progress screens.');return}if(i.edit){if(!fav.length){say('No items yet');return}const h={title:'Edit Favorites',editing:true,list:fav.map(x=>({ref:x,n:x.n})),cur:0,top:0,marks:new Set};m.stack.push(h);return}
 const gr=r.path&&grey(r);if(gr&&!i.s){say(gr);return}
 if((i.s||(i.ref&&r.s))&&!i.self){m.stack.push({title:bare(r.n),list:kids(r),cur:0,top:0,of:r});return}
 if(/Temp\.$/.test(r.path||'')){m=null;ctOpen(r);return}
 if(r.opts){m.pop={opts:r.opts,i:Math.max(0,r.v),old:r.v,item:r};return}
 if(r.a=='reset'){const scope=r.path=='System>Reset All'?'':r.up.path+'>';for(const p in ALL)if(p.startsWith(scope)&&ALL[p].opts)ALL[p].v=ALL[p].d;gainList();say('Settings are back at the factory values the manual marks. It does not show what the camera displays at this point.');return}
 if(r.path=='System>Media>Format Media'){m.stack.push({title:'Format Media',list:['A','B'].map(q=>({n:'Format Slot '+q,slot:q,s:0})),cur:0,top:0,of:r});return}
 if(r.a=='text'){say('On the camera this opens a screen of its own. It is explained here, not copied.');return}
 say('For information only.')};
const close=()=>{m=null};
/* colour temperature list with its short and long form, page 66 */
const LONG=Array.from({length:128},(_,i)=>15000-i*100+'K');
function ctOpen(it){const v=V(it.path);it.short??=it.opts;const more=!it.short.includes(v);cam.ct={it,more,opts:more?LONG:it.short,i:0};cam.ct.i=cam.ct.opts.indexOf(v)}
function tcOpen(){if(m){say('Close the menu first');return}if(cam.gen=='REGEN'){say('Not possible with the TC GEN switch at REGEN');return}if(cam.tcd=='UB'&&V('TC/UB>UB Mode')!='Preset'){say('User\u2019s bit can be set only when UB Mode is Preset');return}if(cam.tcd=='UB'){need('The user\u2019s bit is set the same way');return}cam.st=-1;cam.sel='';cam.tcp={v:[...(cam.tc0||[0,0,0,0])],i:0}}
/* what a user button does, pages 113 to 117 */
const need=t=>say(t+'. This is explained here, not acted out.');
const aeOn=()=>{if(!anyAE()){say('Works only while iris, gain or shutter is automatic');return}cam.sel=cam.sel=='AE'?'':'AE';if(cam.sel)say('Up and down change the target level')};
function user(f,own){switch(f){
 case 'VF Display':cam.vf=!cam.vf;say(cam.vf?'Viewfinder readings on':'Viewfinder readings off');break;
 case 'Cancel':act('cancel');break;case 'Status':cam.st=0;break;
 case 'Slot Select':act('slot');break;
 case 'Zebra':if(M=='chu')say('With the viewfinder connected, only its ZEBRA switch works');else cam.zeb=!cam.zeb;break;
 case 'Marker':flip(MK);break;
 case 'Focus Assist':case 'Focus Assist +':flip(AS+'Focus Assist');if(V(AS+'Focus Assist')=='On'&&V(AS+'Focus Assist>Type')=='ACCU-Focus'&&!cam.rec)later('accuT',10000);else cam.accuT=0;if(/\+/.test(f))cam.exp=V(AS+'Focus Assist')=='On';break;
 case 'Expanded Focus':if(V(RF+'System')=='SD'){say('Not available in SD');break}cam.exp=!cam.exp;if(cam.exp&&V(US+'Expanded Focus')!='Toggle')setTimeout(()=>{cam.exp=false;draw()},3000);break;
 case 'LCD Backlight':act('blight');break;
 case 'Spot Meter':cam.spot=!cam.spot;if(cam.spot)say('The percentages are the ones in the manual\u2019s picture');break;
 case 'Lolux':cam.lux=!cam.lux;break;
 case 'FULL AUTO':cam.full=!cam.full;cam.lock=false;break;
 case 'AE Level':aeOn();break;
 case 'AE Lock':if(!anyAE()&&!faw()){say('Works only with an automatic setting');break}cam.lock=!cam.lock;break;
 case 'AWB':act('awb');break;
 case 'White Balance':if(cam.wsw=='PRST'&&!faw())ctOpen(ALL[WB+(cam.alt?'Alternative Temp.':'Preset Temp.')]);else need('Opens the paint adjustment screen');break;
 case 'Black Compress':case 'Black Stretch':{const w=f.slice(6);if(jl())say('Not available with J-Log1 or HLG');else setV(CP+'Black Toe',V(CP+'Black Toe')==w?'Normal':w);break}
 case 'Skin Detail':flip(CP+'Detail>Adjust>Skin Detail');break;case 'Skin Area':flip(CP+'Detail>Adjust>Skin Area');break;case 'Skin Detail +':flip(CP+'Detail>Adjust>Skin Detail');flip(CP+'Detail>Adjust>Skin Area');break;
 case 'Clip Review':if(cam.rec||V(LIVE)=='On'){say('Not available while recording or streaming');break}cam.rev=!cam.rev;if(cam.rev&&V(US+'Clip Review')!='Clip')setTimeout(()=>{cam.rev=false;draw()},5000);break;
 case 'OK Mark':cam.ok=!cam.ok;break;case 'Rec':rec();break;
 case 'Live Streaming':flip(LIVE);break;case 'Auto Upload':flip('Network>Upload Settings>Auto Upload');break;
 case 'Backup Trig':if(!/Backup/.test(V(RS+'Slot Mode')))say('Works only when Slot Mode is a Backup choice');else setV(RS+'Slot Mode>Backup Rec',V(RS+'Slot Mode>Backup Rec')=='REC'?'STBY':'REC');break;
 case 'Zoom Tele':act('tele');break;case 'Zoom Wide':act('wide');break;
 case 'Video Signal Monitor':need('Shows the vectorscope, waveform or histogram');break;case 'Return Video':need('Shows the return picture');break;case 'Return over IP':need('Starts or stops the return picture over the network');break;
 case 'Load Picture File':need('Loads a stored picture file');break;case 'Clip Cutter Trig':need('Splits the clip');break;case 'Variable Gain':need('Changes the gain without steps');break;
 case 'None':say('No function is assigned to this button');break;
 default:say(f?f:'The manual does not state what this button does from the factory. Choose a function in User Switch Set.')}}
function rec(){cam.rec=!cam.rec;cam.rev=false;cam.accuT=0;if(cam.rec){m=null;cam.tcp=cam.ct=null;cam.st=-1;cam.t0=now()-cam.tc*1000/60}}
const NUM={up:'USER9 ▲',down:'USER10 ▼',left:'USER11 ◀',right:'USER12 ▶'};
/* what still works during the operation lock, page 54 */
const FREE=/^(power|nd|rec|tcpre|tcgen|lockhold|close|iris|vfsw|left|right|up|down|set)/;
function act(a){sayT='';
 const [c,v]=a.split(/:(.*)/);
 if(!cam.on&&c!='power')return;
 if(cam.keys&&!cam.tcp&&(!FREE.test(c)||/^(left|right|up|down|set)$/.test(c))){say('Operation lock is on. Hold CANCEL/RESET for 5 seconds to release it');draw();return}
 note='';const h=here();
 if(cam.rev&&!/^(cancel|rec|power|close)$/.test(c)){say('During Clip Review only CANCEL/RESET and REC work');draw();return}
 if(cam.st>=0&&/^(left|right|up|down|set|fset|menu|cancel|display|user|rec)$/.test(c)){
  if(c=='left'||c=='right'){cam.st=(cam.st+(c=='left'?-1:1)+STAT.length)%STAT.length;draw();return}
  if(c=='menu'){const q=STAT[cam.st][2];if(q){cam.st=-1;go(q);enter(here().list[here().cur])}else say('This screen has no menu of its own');draw();return}
  if(c=='up'||c=='down'){draw();return}
  cam.st=-1;if(c!='rec'){draw();return}}
 if(cam.ct&&/^(left|right|up|down|set|fset|cancel|menu)$/.test(c)){const q=cam.ct;
  if(c=='up'||c=='down')q.i=Math.max(0,Math.min(q.opts.length-1,q.i+(c=='up'?-1:1)));
  else if(c=='right'){const k=q.opts[q.i];q.more=!q.more;q.opts=q.more?LONG:q.it.short;q.i=q.opts.indexOf(k);if(q.i<0){const n=parseInt(k);q.i=q.opts.reduce((b,x,i)=>Math.abs(parseInt(x)-n)<Math.abs(parseInt(q.opts[b])-n)?i:b,0)}}
  else{if(c=='set'||c=='fset'){const k=q.opts[q.i];q.it.opts=q.it.short.includes(k)?q.it.short:[k,...q.it.short];q.it.v=q.it.opts.indexOf(k);q.it.d=q.it.opts.indexOf(/Alt/.test(q.it.n)?'5600K':'3200K')}cam.ct=null;if(c!='menu')go(q.it.path)}
  draw();return}
 if(cam.tcp&&/^(left|right|up|down|set|fset|cancel|tcpre|menu|user|display)$/.test(c)){const q=cam.tcp,max=[23,59,59,29];
  if(c=='left'||c=='right')q.i=(q.i+(c=='left'?3:1))%4;else if(c=='up'||c=='down')q.v[q.i]=(q.v[q.i]+(c=='up'?1:max[q.i]))%(max[q.i]+1);
  else if(c=='cancel'){q.v[q.i]=0;q.i=Math.max(0,q.i-1)}else if(c=='set'||c=='fset'){cam.tc0=q.v;cam.tc=0;cam.t0=now();cam.tcp=null}else if(c=='tcpre')cam.tcp=null;else say('User buttons are off while you set the time code');draw();return}
 if(!m&&cam.sel&&/^(left|right|up|down)$/.test(c)){
  if(cam.sel=='AE'){if(c=='up'||c=='down'){const i=ALL[CF+'AE Level'];i.v=Math.max(0,Math.min(i.opts.length-1,i.v+(c=='up'?-1:1)))}}
  else if(c=='left'||c=='right'){if(!slow()){cam.vari=c=='right';if(cam.vari)cam.vs=hz()}}
  else shStep(c=='up'?1:-1);draw();return}
 if(!/^(shutsel|user|fset)$/.test(c)||m)cam.sel='';
 switch(c){
 case 'power':cam.on=v?v=='ON':!cam.on;if(!cam.on){m=null;cam.rec=cam.rev=cam.keys=false;cam.tcp=cam.ct=null;cam.st=-1}break;
 case 'close':close();cam.exp=false;cam.st=-1;cam.tcp=cam.ct=null;break;
 case 'menu':if(m)close();else open();break;
 case 'menuhold':case 'display':if(m){if(!m.pop&&!m.ask){lastFav=!m.stack[0].fav;m={stack:[lastFav?favList():rootList()]}}}else if(c=='display')cam.disp=(cam.disp+1)%3;break;
 case 'cancel':if(!m){cam.exp=cam.rev=false}else if(m.pop)m.pop=null;else if(m.ask){m.ask=m.more=null;m.format=0}else back();break;
 case 'lockhold':if(m||cam.st>=0)break;cam.keys=!cam.keys;break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(!m){if(cam.exp)break;user(V(US+NUM[c]));break}
  if(m.ask){m.ask.i=Math.max(0,Math.min(m.ask.opts.length-1,m.ask.i+d));break}if(m.pop){m.pop.i=(m.pop.i+d+m.pop.opts.length)%m.pop.opts.length;break}
  if(h.move){const j=h.cur+d;if(j>=0&&j<h.list.length){const t=h.list[h.cur];h.list[h.cur]=h.list[j];h.list[j]=t;h.cur=j}break}h.cur=(h.cur+d+h.list.length)%h.list.length;break}
 case 'left':case 'right':if(!m){if(cam.exp)break;user(V(US+NUM[c]));break}
  if(m.ask)break;if(m.pop){if(c=='left')m.pop=null;break}if(c=='left')back();else if(h.editing)h.move=!h.move;else enter(h.list[h.cur]);break;
 case 'set':case 'fset':if(!m){if(cam.exp){say('Holding Set puts the magnified area back in place');break}user(c=='set'?'Status':V(US+'USER13 ●'));break}
  if(m.ask){const f=m.ask.i==0?m.do:m.more?.[m.ask.i];m.ask=m.more=null;m.format=0;f?.();break}if(m.pop){const it=m.pop.item;if(/Setup File/.test(it.n))say('This step is explained here, not acted out.');else it.v=m.pop.i;m.pop=null;gainList();break}if(h.editing){h.move=!h.move;break}enter(h.list[h.cur]);break;
 case 'user':if(!m){user(V(US+'USER'+v));break}if(m.pop||m.ask)break;
  if(v=='1'){if(h.editing){m.ask={opts:['Save & Exit','Exit without Saving','Cancel'],i:0};m.do=()=>{const l=h.list.filter(i=>!h.marks.has(i)).map(i=>i.ref);fav.splice(0,99,...l);m={stack:[favList()]}};m.more={1:()=>{m={stack:[favList()]}}};break}
   if(!h.fav){const r=self(h.list[h.cur]);if(fav.includes(r))say('Already in Favorites');else if(fav.length>=20)say('Favorites is full (20 items)');else if(!r.path)say('This line cannot be added.');else{m.ask={t:'Add to Favorites Menu?',sub:bare(r.n),opts:['Add','Cancel'],i:0};m.do=()=>{fav.push(r);say('Added to Favorites')}}}}
  else if(v=='2'&&h.editing){const i=h.list[h.cur];h.marks.has(i)?h.marks.delete(i):h.marks.add(i)}
  else if(V(US+'USER'+v)=='Rec')rec();break;
 case 'rec':rec();break;
 case 'nd':cam.nd=v;break;case 'gainsw':cam.gsw=v;if(FA('Gain'))say('Gain stays automatic while Full Auto is on');break;case 'wbsw':cam.wsw=v;if(FA('White Balance'))say('White balance stays automatic while Full Auto is on');break;
 case 'output':cam.out=v;break;case 'tcd':cam.tcd=v;break;case 'tcgen':cam.gen=v;break;case 'zebra':cam.zeb=v=='ON';break;
 case 'tcpre':tcOpen();break;
 case 'irissw':cam.irisA=v?v=='A':!cam.irisA;break;
 case 'irisopen':case 'irisclose':if(irisA())say('Set the IRIS switch on the lens to M first');else{const i=FN.indexOf(cam.F);cam.F=FN[Math.max(0,Math.min(FN.length-1,i+(c=='irisopen'?-1:1)))]}break;
 case 'shutoff':if(shutA())say('The shutter is automatic');else{cam.shOn=!cam.shOn}break;
 case 'shutsel':if(m)break;if(shutA()){say('The shutter is automatic');break}cam.shOn=true;if(cam.sel=='SH')shStep(1,1);else cam.sel='SH';break;
 case 'awb':if(m)break;if(faw()){say('White balance is automatic');break}if(cam.wsw=='PRST')cam.alt=!cam.alt;else{const w=cam.wsw;cam.awb=w;let n=0;const iv=setInterval(()=>{cam.blink=!cam.blink;if(++n>5){clearInterval(iv);cam.awb='';cam.blink=false;cam['mem'+w]='5600K'}draw()},300)}break;
 case 'slot':if(cam.rec)say('Not possible while recording');else cam.slot=cam.slot=='A'?'B':'A';break;
 case 'src':{const [n,x]=v.split('=');cam.src[n-1]=x;break}case 'aud':cam.aud=v;break;
 case 'blight':cam.bl=(cam.bl+1)%4;say('LCD backlight: '+['Dark','Normal','Bright','Off'][cam.bl]);break;
 case 'tele':case 'wide':cam.zoom=Math.max(0,Math.min(100,cam.zoom+(c=='tele'?10:-10)));later('zoomT',3000);break;
 case 'mode':need('Goes to Media mode, where you see the recorded clips (page 97)');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.tc=Math.floor((now()-cam.t0)*60/1000);draw()},500)}
/* one step of shutter speed. SEL runs round, through variable scan (page 63) */
function shStep(d,wrap){const l=steps();if(cam.vari&&!slow()){if(wrap){cam.vari=false;cam.shi=0}else{const n=hz()/2;cam.vs=Math.max(n,Math.min(9873,+(cam.vs*(d>0?1.02:1/1.02)).toFixed(2)))}return}
 let i=cam.shi+d;if(wrap&&i>=l.length){if(!slow()){cam.vari=true;cam.vs=hz()}i=0}cam.shi=Math.max(0,Math.min(l.length-1,i))}
let tick=0;
const back=()=>{if(m.stack.length>1)m.stack.pop();else close()};
/* jump to a setting: walk down its path and put the cursor on it */
function go(path){if(!cam.on)cam.on=true;cam.st=-1;cam.ct=cam.tcp=null;const it=ALL[path];if(!it){m=null;draw();return}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);m={stack:[rootList()]};lastFav=false;
 chain.forEach((c,n)=>{const h=here();h.cur=Math.max(0,h.list.findIndex(x=>(x.self||x)==c));if(n<chain.length-1)m.stack.push({title:bare(c.n),list:kids(c),cur:0,top:0,of:c})});
 if(it.s&&it.opts){m.stack.push({title:bare(it.n),list:kids(it),cur:0,top:0,of:it})}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*450;if(!m||m.pop||m.ask){act(m||cam.ct||cam.tcp?'set':'menu');return}const n=Math.floor((y/.9375-54)/61),h=here();if(x>100&&x<700&&n>=0&&n<6&&h.top+n<h.list.length){if(h.top+n==h.cur)act('set');else{h.cur=h.top+n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',Escape:'cancel',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
