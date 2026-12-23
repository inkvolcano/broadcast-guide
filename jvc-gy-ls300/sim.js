/* Working menu of the JVC GY-LS300. How the menu moves: manual pages 93 to 95, 125 and 126. Camera behaviour: pages 44 to 74, plus JVC's update notices of 2015 and 2017. Display: pages 34, 35, 129 to 134 and 137. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://manuals.jvckenwood.com/download/files/B5A-0582-00.pdf#page=',N15='https://manuals.jvckenwood.com/download/files/B5A-1100-00.pdf#page=',N17='https://manuals.jvckenwood.com/download/files/B5A-1634-10.pdf#page=';
/* the tree for this model. Every item keeps its own value. */
const prep=(l,path)=>l.map(i=>{const p=[...path,bare(i.n)],o=i.o?i.o.split('|'):null,d=!o?-1:o.length==1?0:o.findIndex(x=>x[0]=='*'); /* -1: the manual gives no factory setting, so the value stays empty */
 const x={...i,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p):null;return x});
const TREE=prep(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}},flip=p=>setV(p,V(p)=='On'?'Off':'On');
const CF='Camera Function>',US=CF+'User Switch Set>',LV='LCD/VF>',AS=LV+'Shooting Assist>',MK=LV+'Marker Settings>Marker',DS=LV+'Display Settings>',CP='Camera Process>',WB=CP+'White Balance>',RS='System>Record Set>',RF=RS+'Record Format>',VO='A/V Set>Video Set>'+'HDMI/SDI Out',PA=CF+'PRESET AUTO>';
/* camera state that is not a menu setting */
const cam={on:true,auto:'FULL',irisA:true,shutA:true,focusA:true,lockF:false,F:1.6,shi:7,gsw:'L',wsw:'PRST',alt:false,memA:'',memB:'',nd:'1/16',ae:0,sel:'',lock:false,rec:false,rev:false,exp:false,oplock:false,disp:2,slot:'A',lux:false,vol:8,volT:0,zoom:50,zoomT:0,accuT:0,st:-1,ct:null,tcp:null,tc:0};
const STEP=['1/7.5','1/15','1/30','1/60','1/100','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],FN=[1.2,1.4,1.6,1.8,2,2.8,4,5.6,8,11];cam.shi=4;
const fav=[];
/* m: open menu. stack holds the way back. */
let m=null;
const rootList=()=>({title:'Main Menu',list:TREE,cur:0,top:0}),favList=()=>({title:'Favorites Menu',fav:true,list:[...fav.map(i=>({ref:i,n:i.n})),{n:'Edit Favorites',edit:1}],cur:0,top:0});
const real=i=>i.ref||i,has=i=>!!i.s&&!i.opts,here=()=>m&&m.stack.at(-1);
const sysF=()=>V(RF+'System'),x4K=()=>/^4K/.test(sysF());
/* AUTO MODE at FULL makes everything automatic, at PRESET whatever PRESET AUTO says. J-Log1 switches all of it to manual (notice of 2015). */
const jlog=()=>V(CP+'Gamma')=='J-Log1',A=()=>cam.auto=='FULL'&&!jlog(),P=n=>!jlog()&&(cam.auto=='FULL'||cam.auto=='PRESET'&&V(PA+n)!='SW Set');
const agc=()=>P('Gain')||!jlog()&&V(CF+'GAIN '+cam.gsw)=='AGC',irA=()=>P('Iris Control')||!jlog()&&cam.irisA,shA=()=>P('Shutter')||!jlog()&&cam.shutA,faw=()=>P('White Balance')||!jlog()&&V(CF+'FAW')==cam.wsw,anyAE=()=>irA()||shA()||agc();
const isoOf=d=>'ISO'+{0:400,6:800,12:1600,18:3200,24:6400}[d],ISOS='AGC,ISO6400,ISO5000,ISO4000,ISO3200,ISO2500,ISO2000,ISO1600,ISO1250,ISO1000,ISO800,ISO640,ISO500,ISO400'.split(','),dbOf=v=>/ISO/.test(v)?6*Math.log2(v.slice(3)/400):parseFloat(v);
/* Display Settings, Gain changes the choices of GAIN L, M and H, page 98 */
function gainList(){const iso=V(DS+'Gain')=='ISO';for(const [q,f] of [['L',0],['M',6],['H',12]]){const i=ALL[CF+'GAIN '+q];i.db??=i.opts;if(iso==(i.opts!=i.db))continue;const v=i.opts[i.v];i.opts=iso?ISOS:i.db;const n=v=='AGC'?0:iso?ISOS.indexOf(isoOf(parseFloat(v))):i.db.indexOf(dbOf(v)+'dB');i.d=i.opts.indexOf(iso?isoOf(f):f+'dB');i.v=n<0?i.d:n}}
const grey=i=>{const p=i.path||'',s=sysF(),wdr=V(CP+'WDR')!='Off',grid=V(MK+'>Grid Marker')=='On',fr=V(RF+'A Frame Rate'),is=(...l)=>l.includes(p);
 if(cam.rec&&/^(TC\/UB|System>Record Set>Record Format|System>Media|System>Reset All)/.test(p))return 'Not available while recording.';
 if(jlog()&&(is(CF+'Smooth Trans',CF+'FAW')||p.startsWith(US+'Face Detect')))return 'Cannot be selected with J-Log1.';
 if(jlog()&&p.startsWith(CP)&&!/^Camera Process>(White Balance|Gamma$|Gamma>)/.test(p))return 'With J-Log1 only White Balance can be selected here.';
 if(p==LV+'LCD/VF 1D-LUT'&&!jlog())return 'Only with Gamma at J-Log1.';
 if(is(US+'Ease In',US+'Ease Out')&&V(CF+'Zoom Control')=='Power Zoom')return 'Not available with Zoom Control at Power Zoom.';
 if(s=='High-Speed'&&(is(CF+'Flicker Correction',CF+'Shading',CP+'WDR')||p.startsWith(US+'Face Detect')))return 'Not available in High-Speed.';
 if(p==RS+'Variable Scan Mapping'&&s=='High-Speed')return 'Fixed at 46% in High-Speed.';
 if(s=='4K EXT'&&is(VO,VO+'>Resolution'))return 'Fixed at '+(p==VO?'HDMI':'2160/60p or 2160/50p')+' in 4K EXT.';
 if(p==RF+'Network Function'&&s!='4K')return 'Only in 4K.';
 if(/^System>Network/.test(p)&&/C4K|EXT|High/.test(s))return 'The network cannot be used in '+s+'.';
 if(/^System>Network/.test(p)&&s=='4K'&&V(RF+'Network Function')!='Enable')return 'In 4K the network works only with Network Function at Enable.';
 if(wdr&&(p.startsWith(CP+'Black Toe')||p.startsWith(CP+'Knee')||p.startsWith(CP+'Gamma')))return 'Not available while WDR is on.';
 if(p==CP+'White Clip'&&wdr)return 'Fixed at 108% while WDR is on.';
 if(p==WB+'AWB Paint'&&cam.wsw=='PRST')return 'Only with the WHT BAL switch on A or B.';
 if(p=='TC/UB>UB Mode>Preset'&&V('TC/UB>UB Mode')!='Preset')return 'Only when UB Mode is Preset.';
 if(p=='TC/UB>Drop Frame'&&/50|24|25/.test(fr||''))return 'Only for 60p, 60i and 30p.';
 if(p=='TC/UB>Drop Frame'&&V('TC/UB>TC Generator')=='Regen')return 'Fixed at Regen.';
 if(grid&&is(MK+'>Aspect Ratio',MK+'>Aspect Marker',MK+'>Safety Zone'))return 'Does nothing while Grid Marker is on.';
 if(p==DS+'Shutter'&&!/^2[45]p/.test(fr||''))return 'DEG is possible only at 24p and 25p.';
 if(p==RF+'A Format'&&/4K|C2K|High/.test(s))return 'AVCHD is only for HD, SD and HD+Web.';
 if(is(RF+'B Format',RF+'B Resolution',RF+'B Bit Rate',RF+'B Frame Rate')&&s!='HD+Web')return 'Only with HD+Web.';
 if(p==RF+'SD Aspect'&&s!='SD')return 'Only when System is SD.';
 if(p==RS+'Time Stamp'&&/4K|C2K|High/.test(s))return 'Cannot be used in 4K, C4K, C2K and High-Speed.';
 if(p==RS+'Rec Mode'&&/Web|High/.test(s))return 'Fixed at Normal in HD+Web and High-Speed.';
 if(p==RS+'Slot Mode'&&s=='HD+Web')return 'Cannot be selected in HD+Web.';
 if(p==RS+'Slot Mode>Backup Rec'&&V(RS+'Slot Mode')!='Backup')return 'Only when Slot Mode is Backup.';
 if(/Live Streaming Set>Live Streaming$/.test(p)){if(/C2K|Web/.test(s)||/^24p/.test(fr||''))return 'Not available in C2K and HD+Web, or at 24p.';if(V('System>Network')!='On')return 'Switch Network on first.'}
 return ''};
const shown=i=>{const r=real(i);if(i.edit||has(r)||r.a||!r.opts)return r.s||i.edit||r.a=='text'?'':r.a=='info'?'':'';return r.opts[r.v]??''};
/* a setting with its own sub-items opens a list that starts with the setting itself */
const kids=i=>i.opts?[{...i,s:null,self:i},...i.s]:i.s;
const self=i=>i.self||real(i);

/* ---------- picture ---------- */
/* how much lighter or darker the drawn picture gets, in stops. Zero is the set of values in the figures: F1.6, 1/100, 18dB, ND 1/16. */
function exposure(){const w=anyAE(),g=cam.lux?+V(US+'Lolux').slice(0,2):V(CF+'GAIN '+cam.gsw)=='AGC'?0:dbOf(V(CF+'GAIN '+cam.gsw));
 return w?cam.ae/3:{OFF:4,'1/4':2,'1/16':0,'1/64':-2}[cam.nd]+2*Math.log2(1.6/cam.F)+(g-18)/6+Math.log2(100/STEP[cam.shi].slice(2))}
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)};
const DATE={MDY2:'Jan 24,2015',MDY1:'01-24-2015',DMY2:'24 Jan 2015',DMY1:'24-01-2015',YMD:'2015-01-24'};
/* status screens, pages 35 and 137. Only the lines and values the figures show or the menu holds. */
const STAT=[
 ['Camera 1',()=>[['Zebra',(V(AS+'Zebra>Bottom')||'')+'-'+(V(AS+'Zebra>Top')||'')],['Marker Aspect',V(MK+'>Aspect Ratio')],['Safety Zone',V(MK+'>Safety Zone')],['A Format',V(RF+'A Format')||''],['',fmt().join(' ').trim()],['B Format',sysF()=='HD+Web'?V(RF+'B Format'):V(RF+'A Format')||'']]],
 ['Camera 2',()=>['FAW','GAIN L','GAIN M','GAIN H','Handle Zoom Speed L','Handle Zoom Speed M','Handle Zoom Speed H'].map(n=>[n,V(CF+n)]),'Camera Function'],
 ['USER Switch Set',()=>[1,2,3,4,5,6,7].map(n=>['USER'+n,V(US+'USER'+n)]),'Camera Function>User Switch Set'],
 ['Audio',()=>[],'A/V Set>Audio Set'],
 ['Video',()=>[['HDMI/SDI Out',V(VO)],['  Resolution',V(VO+'>Resolution')||''],['  HDMI Color',V(VO+'>HDMI Color')],['  HDMI Enhance',V(VO+'>HDMI Enhance')],['  Rec Trigger',V(VO+'>Rec Trigger')],['SD Aspect',V('A/V Set>Video Set>SD Aspect')],['SD Set Up',V('A/V Set>Video Set>SD Set Up')]],'A/V Set>Video Set'],
 ['Planning Metadata',()=>[['Title1',''],['Title2',''],['Description',''],['Creator','']]],
 ['Network',()=>[['Type',''],['SSID',''],['Security Type',''],['Passphrase',''],['IP Address',''],['MAC Address','']],'System>Network']];
function fmt(){const y=sysF(),r=/^4K/.test(y)?'3840x2160':y=='C4K'?'4096x2160':y=='C2K'?'2048x1080':y=='SD'?'':y=='High-Speed'?'1920x1080':V(RF+'A Resolution')||'';return [r,((V(RF+'A Frame Rate')||'')+'  '+(V(RF+'A Bit Rate')||'')).trim()]}
const LIVE='System>Network>Settings>Live Streaming Set>Live Streaming',MODE={'Pre Rec':'P','Clip Continuous':'C','Interval Rec':'I','Frame Rec':'F'};
function view(){
 const t=n=>String(n).padStart(2,'0'),fr=cam.tc%60,sc=Math.floor(cam.tc/60),aut=on=>on?(cam.lock&&/^AE/.test(V(US+'AE/FAW Lock'))?'L':'A'):'',iso=V(DS+'Gain')=='ISO',drop=V('TC/UB>Drop Frame')=='Drop',T=now(),z=V(DS+'Zoom'),fu=V(DS+'Focus'),tcm=V(DS+'TC/UB'),fa=V(AS+'Focus Assist')=='On',d0=cam.tc0||[0,0,0,0];
 const mk=V(MK)=='On',wbt=cam.wsw=='PRST'?V(WB+(cam.alt?'Alternative Temp.':'Preset Temp.')):cam.wsw=='A'?cam.memA:cam.memB,ind=V(DS+'WB Indicator')=='On';
 const o={off:!cam.on,bars:V(CF+'Bars')=='On'&&!(cam.auto=='PRESET'&&V(PA+'Bars')=='Off'),ev:exposure(),zebra:V(AS+'Zebra')=='On',assist:fa?{Blue:'#3f7dff',Red:'#ff3a3a',Green:'#38e05a'}[V(AS+'Focus Assist>Color')]:null,accu:cam.accuT>T,
  marker:mk?{grid:V(MK+'>Grid Marker')=='On',safe:parseFloat(V(MK+'>Safety Zone'))||0,centre:V(MK+'>Center Mark')=='On',ar:V(MK+'>Aspect Ratio'),am:V(MK+'>Aspect Marker')}:null,
  expand:cam.exp,rec:cam.rec,review:cam.rev,mode:MODE[V(RS+'Rec Mode')]||'',live:V(LIVE)=='On',disp:cam.disp,ub:tcm=='UB',tc:tcm=='Off'?'':tcm=='UB'?'':`${t(d0[0])}:${t(d0[1])}:${t((d0[2]+sc)%60)}${drop?'.':':'}${t(Math.min(59,fr))}`,
  battery:V(DS+'Battery')=='Off'?null:V(DS+'Battery')=='Time'?'282min':'',media:V(DS+'Media Remain')=='On',slot:cam.slot,slotMode:V(DS+'Media Remain')=='On'?({Dual:'DUAL',Backup:'BACKUP'}[V(RS+'Slot Mode')]||''):'',backup:V(RS+'Slot Mode>Backup Rec')=='REC',
  zoom:/Off|Focal/.test(z)?null:z=='Number'?{n:Math.round(cam.zoom*.99)}:cam.zoomT>T?{v:cam.zoom/100}:null,date:V(DS+'Date/Time')=='On'&&V(RS+'Time Stamp')!='On'?[DATE[V(DS+'Date Style')]||'',V(DS+'Time Style')=='24hour'?'12:34:56':'12:34:56AM']:null,
  fmt:V(DS+'Record Format')=='On'?fmt():null,mf:!cam.focusA,focus:!cam.focusA&&fu=='Feet'?'5.6ft':'',nd:V(DS+'ND Filter')=='Off'||cam.nd=='OFF'?'':'ND '+cam.nd,
  ae:anyAE()?'AE'+(cam.ae>0?'+'+cam.ae:cam.ae<0?cam.ae:'±0'):'',sel:cam.sel,gain:cam.lux&&!A()?'LUX'+V(US+'Lolux').slice(0,2):agc()?(iso?'ISO3200':'18dB'):V(CF+'GAIN '+cam.gsw),gA:cam.lux&&!A()?'':aut(agc()),iris:'F'+(irA()?1.6:cam.F),iA:aut(irA()),shut:V(DS+'Shutter')=='DEG'?'':shA()?'1/100':STEP[cam.shi],sA:aut(shA()),
  wb:faw()?'<FAW>':(ind?`${cam.wsw=='PRST'?'P':cam.wsw}<●${wbt}>`:`${cam.wsw=='PRST'?'P':cam.wsw}<${wbt}>`),wA:faw()?(cam.lock&&/FAW/.test(V(US+'AE/FAW Lock'))?'L':'A'):'',awb:cam.awb,blink:cam.blink,ois:V(CF+'OIS')=='On'?1:0,oplock:cam.oplock,trig:V(VO+'>Rec Trigger')!='Off'?(cam.rec?'REC':'STBY'):'',meter:V(DS+'Audio Meter')=='On',vol:cam.volT>T?cam.vol:null,
  tcp:cam.tcp&&{...cam.tcp,drop},ct:cam.ct&&{opts:cam.ct.opts,i:cam.ct.i,more:cam.ct.more},mono:V(CP+'Color Gain')=='Off',sat:+V(CP+'Color Gain')||0};
 if(sysF()=='4K EXT'){o.media=false;o.slotMode=''}
 if(cam.st>=0){const q=STAT[cam.st];o.status={t:q[0],rows:q[1]()}}
 if(m&&cam.on){const h=here(),list=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-5);o.menu={title:h.title,fav:h.fav,edit:h.editing,n:list.length,top:h.top,cur:h.cur-h.top,rows:m.format?[]:list.slice(h.top,h.top+6).map(i=>{const r=self(i);return [(h.marks?.has(i)?'✗ ':'')+i.n,h.editing?'':shown(i),!!(r.path&&grey(r))]}),format:!!m.format,
   guide:m.ask?[['●','Set']]:m.pop?[['●','Set'],['◀','Cancel']]:h.editing?[['USER3','Exit'],['USER4','Delete'],['●','Move']]:h.fav?[['DISPLAY','Main']]:[['DISPLAY','Favorites'],['USER3','Add',fav.includes(self(list[h.cur]))||fav.length>=20]],pop:m.pop&&{opts:m.pop.opts,i:m.pop.i,old:m.pop.old},ask:m.ask}}
 return o}
const g=cv.getContext('2d');
function draw(){const st=view();drawScreen(g,800,450,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
let sayT='';const say=t=>{sayT=t};

/* ---------- explanation under the screen ---------- */
let last='',note='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'';const pg=p=>[p].flat().map(p=>/^N/.test(p)?` <a href="${(p[2]=='5'?N15:N17)+p.slice(4)}" target="_blank" rel="noopener">JVC's update notice of 20${p.slice(1,3)}, page ${p.slice(4)}</a>`:` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join(', ');
 if(cam.st>=0){const q=STAT[cam.st];h=`<b>Status › ${q[0]}</b><p>${q[0]=='Audio'?'On the camera this screen shows the inputs, the channels and the level meters. It is explained here, not copied.':/Planning/.test(q[0])?'Shows the clip data loaded over the network. Nothing is loaded in this example.':q[0]=='Network'?'Shows how the camera is connected. There is no connection in this example, so the lines are empty.':'Shows the present settings. A line stays empty when the manual does not state a factory setting.'} Left and right go to the next screen.${q[2]?' MENU/THUMB opens the matching menu.':''}</p><p>${pg(137)}</p>`}
 else if(cam.ct)h=`<b>Colour temperature</b><p>Up and down choose a value, right shows all values from 2300K to 15000K, Set confirms.</p><p>${pg(62)}</p>`;
 else if(cam.tcp)h=`<b>TC Preset</b><p>Left and right choose a pair of digits, up and down change it. Set confirms, C.REVIEW/4 puts it at zero, CANCEL/STOP leaves it unchanged.</p><p>${pg(70)}</p>`;
 else if(!m){h=note||`<b>${cam.on?'Shooting':'Camera off'}</b><p>${cam.on?'Press MENU/THUMB to open the menu, or try the buttons and switches. The layout and the readings come from the figures in the manual. They are examples, not live values, and a reading the manual does not give stays empty. The picture is our own drawing.':'Turn POWER to ON to start.'}</p><p>${pg(cam.on?129:31)}</p>`}
 else{const i=here().list[here().cur],r=i&&self(i);if(i?.slot)h=`<b>System › Media › Format Media › Slot ${i.slot}</b><p>Choose the card to erase. Everything on it is deleted.</p><p>${pg(41)}</p>`;else if(!i||i.edit)h=`<b>${here().fav?'Favorites Menu':''}</b><p>${fav.length?'Your own menu, up to 20 items. Edit Favorites changes the order or removes items.':'Your own menu is still empty. In the Main Menu, select a setting and press LOLUX/3 to add it.'}</p><p>${pg(125)}</p>`;
  else{const gr=grey(r);h=`<b>${r.path.split('>').join(' › ')}</b><p>${r.what}</p>${gr?`<p>${gr}</p>`:r.w?`<p>${r.w}</p>`:''}${r.opts?.length>1&&r.d>=0?`<p>Factory setting: ${r.opts[r.d]}</p>`:r.opts?.length>1&&r.v<0&&!/does not/.test(r.w||'')&&r.n!='Setup File'?'<p>The manual does not state a factory setting, so nothing is filled in.</p>':''}<p>${pg(r.p)}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=last){$('tip').innerHTML=h;last=h}}

/* ---------- switches ---------- */
const SW=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['AUTO MODE',['FULL','PRESET','OFF'],()=>cam.auto,'automode'],['IRIS A/M',['Auto','Manual'],()=>irA()?'Auto':'Manual','irissw'],['SHUTTER',['Auto','Manual'],()=>shA()?'Auto':'Manual','shutsw'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['WHT BAL',['B','A','PRST'],()=>cam.wsw,'wbsw'],['ND FILTER',['OFF','1/4','1/16','1/64'],()=>cam.nd,'nd'],['AF/MF',['Auto','Manual'],()=>cam.focusA?'Auto':'Manual','focus']];
$('sws').innerHTML=SW.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SW.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- actions ---------- */
const open=()=>{m={stack:[lastFav?favList():rootList()]}};let lastFav=false;
const enter=i=>{const r=self(i);if(i.slot){m.format=1;m.ask={opts:['Format','Cancel'],i:1};m.do=()=>say('On the camera, the card would now be erased. Pages 41 and 42 show the progress screens.');return}if(i.edit){if(!fav.length){say('No items yet');return}const h={title:'Edit Favorites',editing:true,list:fav.map(x=>({ref:x,n:x.n})),cur:0,top:0,marks:new Set};m.stack.push(h);return}
 const gr=r.path&&grey(r);if(gr&&!i.s){say(gr);return}
 if((i.s||(i.ref&&r.s))&&!i.self){m.stack.push({title:bare(r.n),list:kids(r),cur:0,top:0,of:r});return}
 if(/Temp\.$/.test(r.path||'')){m=null;ctOpen(r);return}if(r.path=='TC/UB>TC Preset'){tcOpen();return}
 if(r.opts){m.pop={opts:r.opts,i:Math.max(0,r.v),old:r.v,item:r};return}
 if(r.a=='reset'){const scope=r.path=='System>Reset All'?'':r.up.path+'>';for(const p in ALL)if(p.startsWith(scope)&&ALL[p].opts)ALL[p].v=ALL[p].d;gainList();say('Settings are back at the factory values the manual marks. It does not show what the camera displays at this point.');return}
 if(r.path=='System>Media>Format Media'){m.stack.push({title:'Format Media',list:['A','B'].map(q=>({n:'Format Slot '+q,slot:q,s:0})),cur:0,top:0,of:r});return}
 if(r.a=='text'){say('On the camera this opens a screen of its own. It is explained here, not copied.');return}
 say('For information only.')};
const close=()=>{m=null};
/* colour temperature list with its short and long form, page 62 */
const LONG=Array.from({length:128},(_,i)=>15000-i*100+'K');
function ctOpen(it){const v=V(it.path);it.short??=it.opts;const more=!it.short.includes(v);cam.ct={it,more,opts:more?LONG:it.short,i:0};cam.ct.i=cam.ct.opts.indexOf(v)}
function tcOpen(){if(V('TC/UB>TC Generator')=='Regen'){say('Not possible while TC Generator is Regen');return}m=null;cam.tcp={v:[...(cam.tc0||[0,0,0,0])],i:0}}
/* what a user button does, page 99 */
const need=t=>say(t+'. This is explained here, not acted out.');
function user(f){switch(f){
 case 'Zebra':flip(AS+'Zebra');break;case 'Marker':flip(MK);break;case 'Bars':flip(CF+'Bars');break;case 'OIS':flip(CF+'OIS');break;
 case 'Histogram':flip(DS+'Histogram');break;
 case 'Focus Assist':flip(AS+'Focus Assist');break;
 case 'LCD Backlight':{const i=ALL[LV+'LCD Backlight'];i.v=(i.v+2)%3;say('LCD Backlight '+i.opts[i.v]);break}
 case 'Lolux':cam.lux=!cam.lux;break;
 case 'AE/FAW Lock':if(!anyAE()&&!faw()){say('Works only with an automatic setting');break}cam.lock=!cam.lock;break;
 case 'Face Detect':if(!cam.focusA)say('Works only with automatic focus');else need('The camera now follows a face');break;
 case 'Clip Review':if(cam.rec){say('Works only in standby');break}cam.rev=!cam.rev;if(cam.rev&&V(US+'Clip Review')!='Clip')setTimeout(()=>{cam.rev=false;draw()},5000);break;
 case 'White Balance':if(cam.wsw=='PRST'&&!faw())ctOpen(ALL[WB+(cam.alt?'Alternative Temp.':'Preset Temp.')]);else need('Opens the paint adjustment screen');break;
 case 'TC Preset':tcOpen();break;
 case 'AWB':if(faw()){say('White balance is automatic');break}if(cam.wsw=='PRST')cam.alt=!cam.alt;else{const w=cam.wsw;cam.awb=w;let n=0;const iv=setInterval(()=>{cam.blink=!cam.blink;if(++n>5){clearInterval(iv);cam.awb='';cam.blink=false;cam['mem'+w]='15000K'}draw()},300)}break;
 case 'Rec':rec();break;
 case 'Push AF/AF Lock':if(cam.focusA){cam.lockF=!cam.lockF;say(cam.lockF?'Focus is locked':'Focus is released')}else say('The camera focused once and is back in manual');break;
 case 'One Push Iris':if(irA())say('Iris is already automatic');else cam.F=1.6;break;
 case 'Expanded Focus':if(sysF()=='SD'){say('Not available in SD');break}cam.exp=!cam.exp;if(cam.exp&&V(US+'Expanded Focus')=='Limited Time')setTimeout(()=>{cam.exp=false;draw()},3000);break;
 case 'Live Streaming':{const g=grey(ALL[LIVE]);if(g)say(g);else flip(LIVE);break}
 case 'Backup Trig':if(V(RS+'Slot Mode')!='Backup')say('Works only when Slot Mode is Backup');else setV(RS+'Slot Mode>Backup Rec',V(RS+'Slot Mode>Backup Rec')=='REC'?'STBY':'REC');break;
 case 'Variable Gain':need('With Iris Dial at Selectable, the dial now changes the gain in small steps (update notice of 2017)');break;case 'Spot Meter':need('Marks a spot in the picture and shows its brightness in percent (update notice of 2015)');break;
 case 'OK Mark':need('Marks the last clip as good');break;case 'Clip Cutter Trig':need('Splits the clip');break;case 'Load Picture File':need('Loads a stored picture file');break;
 case 'None':case undefined:say('No function is assigned to this button');break;
 default:if(/^Preset Zoom/.test(f))need('Goes to a stored zoom position');else say(f)}}
function rec(){if(!cam.rec&&sysF()=='4K EXT'){say('Recording to the SD card is not possible in 4K EXT');return}if(!cam.rec&&sysF()=='4K'&&V(LIVE)=='On'&&!grey(ALL['System>Network'])){say('Recording is not possible during live streaming in 4K');return}cam.rec=!cam.rec;cam.rev=false;cam.accuT=0;if(cam.rec){m=null;cam.tcp=cam.ct=null;cam.st=-1;cam.t0=now()-cam.tc*1000/60}}
const KEY={up:'▲',right:'▶',down:'▼',left:'◀'};
function act(a){sayT='';
 const [c,v]=a.split(/:(.*)/);
 if(!cam.on&&c!='power')return;
 note='';const h=here(),fixed=n=>jlog()?(say('J-Log1 needs manual setting'),true):P(n)&&(say('Automatic because of the AUTO MODE switch at '+cam.auto),true);
 if(cam.oplock&&!/^(power|nd|rec|oplock|tele|wide|irisopen|irisclose|close)$/.test(c)&&!(c=='user'&&V(US+'USER'+v)=='Rec')){say('The operation lock is on. Hold CANCEL/STOP for 5 seconds to switch it off');draw();return}
 if(!/^(vol|aelevel|shutter|iris(open|close))/.test(c))cam.sel='';
 if(cam.st>=0&&/^(left|right|up|down|set|menu|status|cancel|display|user|rec)$/.test(c)){
  if(c=='left'||c=='right'){cam.st=(cam.st+(c=='left'?-1:1)+STAT.length)%STAT.length;draw();return}
  if(c=='menu'){const q=STAT[cam.st][2];cam.st=-1;if(q){go(q);enter(here().list[here().cur])}else say('Camera 1 and Planning Metadata have no menu of their own');draw();return}
  if(c=='status'||c=='display'||c=='rec')cam.st=-1;if(c!='rec'){draw();return}}
 if(cam.ct&&/^(left|right|up|down|set|cancel|menu)$/.test(c)){const q=cam.ct;
  if(c=='up'||c=='down')q.i=Math.max(0,Math.min(q.opts.length-1,q.i+(c=='up'?-1:1)));
  else if(c=='right'){const k=q.opts[q.i];q.more=!q.more;q.opts=q.more?LONG:q.it.short;q.i=q.opts.indexOf(k);if(q.i<0){const n=parseInt(k);q.i=q.opts.reduce((b,x,i)=>Math.abs(parseInt(x)-n)<Math.abs(parseInt(q.opts[b])-n)?i:b,0)}}
  else{if(c=='set'){const k=q.opts[q.i];q.it.opts=q.it.short.includes(k)?q.it.short:[k,...q.it.short];q.it.v=q.it.opts.indexOf(k);q.it.d=q.it.opts.indexOf(/Alt/.test(q.it.n)?'5600K':'3200K')}cam.ct=null;if(c!='menu')go(q.it.path)}
  draw();return}
 if(cam.tcp&&/^(left|right|up|down|set|cancel|menu|user)$/.test(c)){const q=cam.tcp,max=[23,59,59,29];
  if(c=='left'||c=='right')q.i=(q.i+(c=='left'?3:1))%4;else if(c=='up'||c=='down')q.v[q.i]=(q.v[q.i]+(c=='up'?1:max[q.i]))%(max[q.i]+1);
  else if(c=='user'){if(v=='4'){q.v=[0,0,0,0];q.i=0}}else{if(c=='set'){cam.tc0=q.v;cam.tc=0;cam.t0=now()}cam.tcp=null}draw();return}
 switch(c){
 case 'power':cam.on=v=='ON';if(!cam.on){m=null;cam.rec=cam.rev=cam.oplock=false;cam.tcp=cam.ct=null;cam.st=-1}break;
 case 'close':close();cam.exp=false;cam.st=-1;cam.tcp=cam.ct=null;break;
 case 'oplock':if(m){say('Close the menu first');break}cam.oplock=!cam.oplock;say(cam.oplock?'Operation lock on. REC, POWER, ND FILTER, the iris dial, the zoom levers and the audio switches still work':'Operation lock off');break;
 case 'menu':if(m)close();else open();break;
 case 'menuhold':case 'display':if(m){if(!m.pop&&!m.ask){lastFav=!m.stack[0].fav;m={stack:[lastFav?favList():rootList()]}}}else if(c=='display')cam.disp=(cam.disp+1)%3;break;
 case 'status':if(m)say('Shows a short help text for some items');else cam.st=0;break;
 case 'cancel':if(!m){cam.exp=cam.rev=false}else if(m.pop)m.pop=null;else if(m.ask){m.ask=m.more=null;m.format=0}else back();break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(!m){if(cam.exp)break;user(V(US+'LCD KEY'+KEY[c]));break}
  if(m.ask){m.ask.i=Math.max(0,Math.min(m.ask.opts.length-1,m.ask.i+d));break}if(m.pop){m.pop.i=(m.pop.i+d+m.pop.opts.length)%m.pop.opts.length;break}
  if(h.move){const j=h.cur+d;if(j>=0&&j<h.list.length){const t=h.list[h.cur];h.list[h.cur]=h.list[j];h.list[j]=t;h.cur=j}break}h.cur=(h.cur+d+h.list.length)%h.list.length;break}
 case 'left':case 'right':if(!m){if(cam.exp)break;user(V(US+'LCD KEY'+KEY[c]));break}
  if(m.ask)break;if(m.pop){if(c=='left')m.pop=null;break}if(c=='left')back();else if(h.editing)h.move=!h.move;else enter(h.list[h.cur]);break;
 case 'set':if(!m)break;
  if(m.ask){const f=m.ask.i==0?m.do:m.more?.[m.ask.i];m.ask=m.more=null;m.format=0;f?.();break}if(m.pop){const q=m.pop.item,nv=q.opts[m.pop.i];if(nv=='J-Log1'&&(/SD|Web/.test(sysF())||sysF()=='HD'&&V(RF+'A Resolution')=='1280x720'))say('J-Log1 cannot be selected in SD, HD+Web or 1280x720');else q.v=m.pop.i;if(q.path==DS+'Gain')gainList();m.pop=null;break}if(h.editing){h.move=!h.move;break}enter(h.list[h.cur]);break;
 case 'user':if(!m){user(V(US+'USER'+v));break}if(m.pop||m.ask)break;
  if(v=='3'){if(h.editing){m.ask={opts:['Save & Exit','Exit without Saving','Cancel'],i:0};m.do=()=>{const l=h.list.filter(i=>!h.marks.has(i)).map(i=>i.ref);fav.splice(0,99,...l);m={stack:[favList()]}};m.more={1:()=>{m={stack:[favList()]}}};break}
   if(!h.fav){const r=self(h.list[h.cur]);if(fav.includes(r))say('Already in Favorites');else if(fav.length>=20)say('Favorites is full (20 items)');else if(!r.path)say('This line cannot be added.');else{m.ask={t:'Add to Favorites Menu?',sub:bare(r.n),opts:['Add','Cancel'],i:0};m.do=()=>{fav.push(r);say('Added to Favorites')}}}}
  else if(v=='4'&&h.editing){const i=h.list[h.cur];h.marks.has(i)?h.marks.delete(i):h.marks.add(i)}
  else if(v=='7')rec();break;
 case 'rec':rec();break;
 case 'automode':cam.auto=v||{FULL:'PRESET',PRESET:'OFF',OFF:'FULL'}[cam.auto];cam.lock=false;if(jlog())say('J-Log1 keeps iris, gain, shutter and white balance manual');break;
 case 'nd':cam.nd=v;break;
 case 'slot':if(cam.rec)say('Disabled while recording');else cam.slot=cam.slot=='A'?'B':'A';break;
 case 'gainsw':cam.gsw=v;if(P('Gain'))say('Gain is automatic because of the AUTO MODE switch at '+cam.auto);break;
 case 'wbsw':cam.wsw=v;if(P('White Balance'))say('White balance is automatic because of the AUTO MODE switch at '+cam.auto);break;
 case 'iris':if(!fixed('Iris Control'))cam.irisA=!cam.irisA;break;case 'irissw':if(!fixed('Iris Control'))cam.irisA=v=='Auto';break;
 case 'irisopen':case 'irisclose':{const dl=V(CF+'Iris Dial'),w=dl=='Selectable'?{AE:'AE Level',SH:'Shutter'}[cam.sel]||'Iris':dl,d=c=='irisopen'?1:-1;
  if(w=='AE Level'){if(anyAE())cam.ae=Math.max(-6,Math.min(6,cam.ae+d));else say('Needs automatic iris, gain or shutter');break}if(w=='Shutter'){if(shA())say('Hold SHUTTER for manual first');else cam.shi=Math.max(0,Math.min(STEP.length-1,cam.shi-d));break}if(w=='Variable Gain'){need('The dial changes the gain in small steps');break}
  if(irA())say('Press IRIS A/M for manual first');else{const i=FN.indexOf(cam.F);cam.F=FN[Math.max(0,Math.min(FN.length-1,i-d))]}break}
 case 'shutter':if(shA())say('Hold SHUTTER for manual first');else cam.sel=cam.sel=='SH'?'':'SH';break;
 case 'shutterhold':if(!fixed('Shutter'))cam.shutA=!cam.shutA;break;case 'shutsw':if(!fixed('Shutter'))cam.shutA=v=='Auto';break;
 case 'aelevel':if(!anyAE())say('Needs automatic iris, gain or shutter');else cam.sel=cam.sel=='AE'?'':'AE';break;
 case 'aehold':cam.ae=0;break;
 case 'volup':case 'voldown':{const d=c=='volup'?1:-1;if(cam.sel=='AE')cam.ae=Math.max(-6,Math.min(6,cam.ae+d));else if(cam.sel=='SH')cam.shi=Math.max(0,Math.min(STEP.length-1,cam.shi+d));else{cam.vol=Math.max(0,Math.min(15,cam.vol+d));later('volT',3000)}break}
 case 'tele':case 'wide':cam.zoom=Math.max(0,Math.min(100,cam.zoom+(c=='tele'?10:-10)));later('zoomT',3000);break;
 case 'focus':cam.focusA=v?v=='Auto':!cam.focusA;cam.lockF=false;break;
 case 'mode':need('Hold MODE to go to Media mode and see the recorded clips (page 84)');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.tc=Math.floor((now()-cam.t0)*60/1000);draw()},500)}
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
