/* Working menu of the JVC GY-HM660 and GY-HM620. How the menu moves: manual pages 94 to 96 and 127 to 129. Camera behaviour: pages 36 to 84. Display: pages 34, 35 and 131 to 139. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://manuals.jvckenwood.com/download/files/B5A-1277-00.pdf#page=',NOTE='https://manuals.jvckenwood.com/download/files/B5A-1667-00.pdf#page=',M=/m=(\w+)/.exec(location.hash)?.[1]||'660';
/* the tree for this model. Every item keeps its own value. */
const prep=(l,path,mm)=>l.filter(i=>(i.m||mm||[M]).includes(M)).map(i=>{const p=[...path,bare(i.n)],o=i.o?i.o.split('|').filter(x=>M!='620'||i.p!=100||!/Streaming/.test(x)):null,d=!o?-1:o.length==1?0:o.findIndex(x=>x[0]=='*'); /* -1: the manual gives no factory setting, so the value stays empty */
 const x={...i,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p,i.m||mm):null;return x});
const TREE=prep(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}},flip=p=>setV(p,V(p)=='On'?'Off':'On');
const CF='Camera Function>',US=CF+'User Switch Set>',LV='LCD/VF>',AS=LV+'Shooting Assist>',MK=LV+'Marker Settings>Marker',DS=LV+'Display Settings>',CP='Camera Process>',WB=CP+'White Balance>',RS='System>Record Set>',RF=RS+'Record Format>',VO='A/V Set>Video Set>HDMI/SDI Out',NW='System>Network',Q=M=='660'?'A ':'',TG='TC/UB>TC Generator';
ALL[RS+'Slot Mode>Backup Rec'].v=1;
/* camera state that is not a menu setting */
const cam={on:true,full:false,irisA:false,gainA:false,shutA:false,wbA:false,shOn:true,focusA:false,F:1.6,shi:4,gsw:'L',wsw:'PRESET',alt:false,memA:'',memB:'',nd:'1/64',sel:'',selT:0,lock:false,oplock:false,rec:false,rev:false,exp:false,disp:2,slot:'A',lux:false,zoom:50,zoomT:0,accuT:0,st:-1,ct:null,tcp:null,tc:0,ch:['MANUAL','MANUAL'],vol:0,volT:0,spot:0,br:0,pk:0,ind:null,indT:0};
const STEP=['1/7.5','1/15','1/30','1/60','1/100','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],FN=[1.6,1.8,2,2.8,4,5.6,8,11,16];
const fav=[];
/* m: open menu. stack holds the way back. */
let m=null;
const rootList=()=>({title:'Main Menu',list:TREE,cur:0,top:0}),favList=()=>({title:'Favorites Menu',fav:true,list:[...fav.map(i=>({ref:i,n:i.n})),{n:'Edit Favorites',edit:1}],cur:0,top:0});
const real=i=>i.ref||i,has=i=>!!i.s&&!i.opts,here=()=>m&&m.stack.at(-1);
const sysF=()=>V(RF+'System'),agc=()=>cam.full||cam.gainA,faw=()=>cam.full||cam.wbA,irA=()=>cam.full||cam.irisA,shA=()=>cam.full||cam.shutA,anyAE=()=>irA()||shA()||agc(),bars=()=>V(CF+'Bars')=='On',net=()=>M=='660'&&V(NW)!='Off',special=()=>/Interval|Frame/.test(V(RS+'Rec Mode'));
const grey=i=>{const p=i.path||'',s=sysF(),wdr=V(CP+'WDR')!='Off',grid=V(MK+'>Grid Marker')=='On',fr=V(RF+Q+'Frame & Bit Rate'),is=(...l)=>l.includes(p),sd=s=='SD',two=/\+/.test(s),SL='System>Network>Settings>Live Streaming Set>';
 if(cam.rec&&/^(TC\/UB|System>Record Set>Record Format|System>Media|System>Reset All)/.test(p))return 'Not available while recording.';
 if(p==CF+'Flash Band Correction'&&(net()||shA()||cam.shOn||V(RS+'Rec Mode')=='Variable Frame'||/^24/.test(fr)))return 'Works only with the shutter off and the network off, and not with Variable Frame or at 24p.';
 if(p==CF+'AE Level'&&!anyAE())return 'Needs automatic gain, shutter or iris.';
 if(p==CF+'AF Assist'&&!cam.focusA)return 'Works only with the FOCUS switch on AUTO.';
 if(p==US+'Clip Review'&&!Object.keys(ALL).some(k=>/User Switch Set>(USER|LCD KEY)/.test(k)&&V(k)=='Clip Review'))return 'Only when a user button is set to Clip Review.';
 if(p.startsWith(CP+'Detail>Adjust')){if(V(CP+'Detail')=='Off')return 'Not available while Detail is Off.';if(sd&&/Balance$|Frequency$/.test(p))return 'Fixed in SD.'}
 if(wdr&&(p.startsWith(CP+'Black Toe')||p.startsWith(CP+'Knee')||p.startsWith(CP+'Gamma')))return 'Not available while WDR is on.';
 if(p==CP+'White Clip'&&wdr)return 'Fixed at 108% while WDR is on.';
 if(p==CP+'Black Toe>Stretch Level'&&V(CP+'Black Toe')!='Stretch')return 'Only when Black Toe is Stretch.';
 if(p==CP+'Black Toe>Compress Level'&&V(CP+'Black Toe')!='Compress')return 'Only when Black Toe is Compress.';
 if(p==CP+'Knee>Sensitivity'&&V(CP+'Knee')=='Manual')return 'Only when Knee is Auto.';
 if(p==CP+'Knee>Level'&&V(CP+'Knee')!='Manual')return 'Only when Knee is Manual.';
 if(p==CP+'Color Matrix>Adjust'&&V(CP+'Color Matrix')=='Off')return 'Not while Color Matrix is Off.';
 if(p==WB+'AWB Paint'&&(cam.wsw=='PRESET'||faw()))return 'Only with the WHT BAL switch on A or B, and not in automatic white balance.';
 if(/^TC\/UB>(TC Preset|UB Mode>Preset)$/.test(p)&&V(TG)=='Regen')return 'Not while TC Generator is on Regen.';
 if(p=='TC/UB>UB Mode>Preset'&&V('TC/UB>UB Mode')!='Preset')return 'Not when UB Mode is Date or Time.';
 if(p=='TC/UB>Drop Frame'&&/^(50|24|25)/.test(fr))return 'Only for 60p, 60i and 30p.';
 if(grid&&is(MK+'>Aspect Ratio',MK+'>Aspect Marker',MK+'>Safety Zone'))return 'Not while Grid Marker is on.';
 if(p==MK+'>Aspect Marker'&&/^16:9/.test(V(MK+'>Aspect Ratio')))return 'Fixed at Off for 16:9.';
 if(p==DS+'Shutter'&&!/^2[45]p/.test(fr))return 'DEG is possible only at 24p and 25p.';
 if(p==LV+'LCD + VF'&&net())return 'Fixed at Off while the network is on.';
 if(/HDMI (Color|Enhance|TC)$/.test(p)&&!/HDMI/.test(V(VO)))return 'Only when HDMI is on.';
 if(/Rec Trigger$/.test(p)&&(V(VO)=='Off'||special()))return 'Fixed at Off with HDMI/SDI Out off, and with Interval Rec, Frame Rec and Variable Frame.';
 if(/Audio Set>Equalizer$/.test(p)&&(V(AU+'INPUT1/2 Wind Cut')!='Off'||V(AU+'Int. Mic Wind Cut')!='Off'))return 'Only when both Wind Cut settings are Off.';
 if(p==AU+'AGC Mode'&&!(aut(0)&&aut(1)))return 'Needs both channels on AUTO.';
 if(p==AU+'XLR Manual Level'&&(aut(0)||aut(1)))return 'Needs both channels on MANUAL.';
 if(is(RF+'A Format',RF+'Format')&&sd)return 'Fixed at QuickTime(H.264) in SD.';
 if(is(RF+Q+'Resolution',RF+Q+'Frame & Bit Rate')&&sd)return 'Fixed in SD: 720x480 at 60i, or 720x576 at 50i on the E model.';
 if(p==RF+Q+'Resolution'&&V(RF+Q+'Format')=='QuickTime(H.264)')return 'Fixed at 1920x1080 in QuickTime(H.264).';
 if(p.startsWith(RF+'B ')&&s!='HD+Web')return 'Only with HD+Web.';
 if(p==RF+'SD Aspect'&&!/SD/.test(s))return 'Only when System is SD or HD+SD.';
 if(p==RS+'Rec Mode'&&(two||V(RS+'Slot Mode')=='Backup'))return 'Fixed at Normal with this System or Slot Mode.';
 if(p==RS+'Slot Mode'&&two)return 'Cannot be selected with HD+SD and HD+Web.';
 if(p==RS+'Slot Mode>Backup Rec'&&V(RS+'Slot Mode')!='Backup')return 'Only when Slot Mode is Backup.';
 if((p==NW+'>Import Metadata'||p.startsWith(NW+'>Settings'))&&!net())return 'Not while Network is Off.';
 if(p==SL+'Live Streaming'&&(two||/^24/.test(fr)))return 'Not in HD+SD, HD+Web and at 24p.';
 if(/PASV Mode$/.test(p)&&/SFTP|ZIXI/.test(V(p.replace('PASV Mode','Protocol'))))return 'Not available with SFTP or ZIXI.';
 if(/FEC Matrix$/.test(p)&&V(p.replace('FEC Matrix','SMPTE 2022-1 FEC'))!='On')return 'Only when SMPTE 2022-1 FEC is On.';
 if(/PCR Jitter$/.test(p)&&V(p.replace('PCR Jitter','Type'))!='MPEG2-TS/UDP')return 'Only with MPEG2-TS/UDP.';
 if(/Adaptive Bit Rate$/.test(p)&&(V(p.replace('Adaptive Bit Rate','Type'))!='ZIXI'||/^Min/.test(V(p.replace('Adaptive Bit Rate','Latency')))))return 'Only with ZIXI, and Latency not on Minimun(ZIXI Off).';
 return ''};
const AU='A/V Set>Audio Set>',aut=n=>cam.full&&V(AU+'Audio On FULL AUTO')=='Auto'||cam.ch[n]=='AUTO';
const shown=i=>{const r=real(i);if(i.edit||has(r)||r.a||!r.opts)return r.s||i.edit||r.a=='text'?'':r.a=='info'?'':'';return r.opts[r.v]??''};
/* a setting with its own sub-items opens a list that starts with the setting itself */
const kids=i=>i.opts?[{...i,s:null,self:i},...i.s]:i.s;
const self=i=>i.self||real(i);

/* ---------- picture ---------- */
/* how much lighter or darker the drawn picture gets, in stops. Zero is the set of values in the figures: F1.6, 1/100, 0dB, ND 1/64. */
function exposure(){const w=anyAE(),g=cam.lux?+V(US+'Lolux').slice(0,2):parseFloat(V(CF+'GAIN '+cam.gsw));
 return w?(+V(CF+'AE Level')||0)/3:{OFF:6,'1/4':4,'1/16':2,'1/64':0}[cam.nd]+2*Math.log2(1.6/cam.F)+g/6+Math.log2(100/(cam.shOn&&V(CF+'Shutter')=='Step'?STEP[cam.shi].slice(2):60))}
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)};
const DATE={MDY2:'Jan 12,2016',MDY1:'01-12-2016',DMY2:'12 Jan 2016',DMY1:'12-01-2016',YMD:'2016-01-12'};
/* status screens, pages 35 and 139. Only the lines the figures show, with the settings of this menu. */
const pct=(a,b)=>(V(b)||'')+'-'+(V(a)||'');
const slotF=q=>{const s=sysF();if(s=='SD'||q=='B'&&s=='HD+SD')return ['QuickTime(H.264)','720x480  60i  '+V(RF+'SD Aspect')];if(q=='B'&&s=='HD+Web')return [V(RF+'B Format')||'',[V(RF+'B Format')=='AVCHD'?'1440x1080':V(RF+'B Resolution'),V(RF+'B Frame & Bit Rate')].filter(Boolean).join('  ')];return [V(RF+Q+'Format'),V(RF+Q+'Resolution')+'  '+V(RF+Q+'Frame & Bit Rate')]};
const STAT=[
 ['Camera 1',()=>{const a=slotF('A'),b=slotF('B');return [['Zebra',pct(AS+'Zebra>Top',AS+'Zebra>Bottom')],['Marker Aspect',V(MK+'>Aspect Ratio')],['Safety Zone',V(MK+'>Safety Zone')],['A Format',a[0]],['',a[1]],['B Format',b[0]],['',b[1]]]}],
 ['Camera 2',()=>['Shooting Mode','GAIN L','GAIN M','GAIN H','AE LEVEL SW','Handle Zoom Speed','AF Assist'].map(n=>[n,V((n=='Shooting Mode'?CP:CF)+n)])],
 ['USER Switch Set',()=>[1,2,3,4,5,6,7].map(n=>['USER'+n,V(US+'USER'+n)]),'Camera Function>User Switch Set'],
 ['Audio',()=>[],'A/V Set>Audio Set'],
 ['Audio Level',()=>[['Limiter',V(AU+'Limiter')],['XLR Manual Level',V(AU+'XLR Manual Level')],['Monitor','']],'A/V Set>Audio Set'],
 ['Video',()=>[['HDMI/SDI Out',V(VO)],...['Resolution','HDMI Color','HDMI Enhance'].map(n=>['  '+n,V(VO+'>'+n)]),['SD Aspect',V('A/V Set>Video Set>SD Aspect')],['SD Set Up',V('A/V Set>Video Set>SD Set Up')]],'A/V Set>Video Set'],
 ['Planning Metadata',()=>[['Title1',''],['Title2',''],['Description',''],['Creator','']]],
 ...(M=='660'?[['Network',()=>[['Type',''],['SSID',''],['Security Type',''],['Passphrase',''],['IP Address',''],['MAC Address',''],['Live Streaming',V(LIVE)]],'System>Network']]:[])];
function fmt(){if(sysF()=='SD')return ['720x480','60i'];return [V(RF+Q+'Resolution')||'',(V(RF+Q+'Frame & Bit Rate')||'').replace('(','   ').replace(')','')]}
const LIVE='System>Network>Settings>Live Streaming Set>Live Streaming',MODE={'Pre Rec':'P','Clip Continuous':'C','Interval Rec':'I','Frame Rec':'F'};
function view(){
 const t=n=>String(n).padStart(2,'0'),fr=cam.tc%60,sc=Math.floor(cam.tc/60),drop=V('TC/UB>Drop Frame')=='Drop',T=now(),z=V(DS+'Zoom'),fu=V(DS+'Focus'),fa1=V(AS+'Focus Assist')=='On',d0=cam.tc0||[0,0,0,0],ub=V(DS+'TC/UB')=='UB',sh=V(CF+'Shutter');
 const mk=V(MK)=='On',wbt=cam.wsw=='PRESET'?V(WB+(cam.alt?'Alternative Temp.':'Preset Temp.')):cam.wsw=='A'?cam.memA:cam.memB,ael=cam.lock,lk=a=>a?(ael?'L':'A'):'',mt=V(DS+'Audio Meter');
 const o={off:!cam.on,bars:bars(),ev:exposure(),zebra:V(AS+'Zebra')=='On'?1:0,assist:fa1?{Blue:'#3f7dff',Red:'#ff3a3a',Green:'#38e05a'}[V(AS+'Focus Assist>Color')]:null,accu:cam.accuT>T,
  marker:mk?{grid:V(MK+'>Grid Marker')=='On',safe:parseFloat(V(MK+'>Safety Zone'))||0,centre:V(MK+'>Center Mark')=='On',ar:V(MK+'>Aspect Ratio').replace(/^2.35:1$/,'2.35:1 Center'),am:V(MK+'>Aspect Marker')}:null,
  expand:cam.exp,rec:cam.rec,review:cam.rev,mode:MODE[V(RS+'Rec Mode')]||'',live:V(LIVE)=='On',disp:cam.disp,ub,tc:V(DS+'TC/UB')=='Off'?'':ub?'FF EE DD 20':`${t(d0[0])}:${t(d0[1])}:${t((d0[2]+sc)%60)}${drop?'.':':'}${t(Math.min(59,fr))}`,
  battery:V(DS+'Battery')=='Off'?null:V(DS+'Battery')=='Time'?'282min':'',media:V(DS+'Media Remain')=='On',slot:cam.slot,slotMode:V(DS+'Media Remain')=='On'?({Dual:'DUAL',Backup:'BACKUP'}[V(RS+'Slot Mode')]||''):'',backup:V(RS+'Slot Mode>Backup Rec')=='REC',
  zoom:z=='Off'?null:z=='Number'?{n:Math.round(cam.zoom*.99)}:cam.zoomT>T?{v:cam.zoom/100}:null,date:V(DS+'Date/Time')=='On'&&V(RS+'Time Stamp')!='On'?[DATE[V(DS+'Date Style')]||'',V(DS+'Time Style')=='24hour'?'12:34:56':'12:34:56AM']:null,
  fmt:V(DS+'Record Format')=='On'?fmt():null,vfr:V(RS+'Rec Mode')=='Variable Frame'?'12.5/30fps':'',af:cam.focusA&&fu!='Off',mf:!cam.focusA&&fu!='Off',focus:!cam.focusA&&fu=='Feet'?'5.6ft':'',nd:V(DS+'ND Filter')=='Off'||cam.nd=='OFF'?'':'ND '+cam.nd,
  spot:cam.spot?{'Max & Min':[['MAX 123%',618,225,'g'],['MIN 45%',300,390,'y']],Max:[['MAX 123%',618,225,'g']],Min:[['MIN 45%',300,390,'y']],Manual:[['',400,225,'g']]}[V(US+'Spot Meter')]:null,vol:cam.volT>T?cam.vol:null,lockIcon:cam.oplock,mA:[aut(0),aut(1)],
  ae:anyAE()&&V(CF+'AE Level')!='0'?'AE'+V(CF+'AE Level'):'',sel:cam.selT>T?cam.sel:'',gain:cam.lux&&!cam.full?'LUX'+V(US+'Lolux').slice(0,2):agc()?'0dB':V(CF+'GAIN '+cam.gsw),gainA:lk(agc()&&!cam.lux),iris:irA()?'F1.6':'F'+cam.F,irisA:lk(irA()),
  shut:shA()?'1/100':!cam.shOn||V(DS+'Shutter')=='DEG'?'':sh=='Variable'?'1/60.00':STEP[cam.shi],shutA:lk(shA()),
  wb:faw()?'<FAW>':(cam.wsw=='PRESET'?'P':cam.wsw)+'<'+(wbt||'')+'>',wbA:faw()?(ael&&V(US+'AE Lock')=='AE/WB'?'L':'A'):'',awb:cam.awb,blink:cam.blink,ois:V(CF+'OIS')=='On'?V(CF+'OIS>Level')=='High'?2:1:0,meter:mt=='Off'?0:special()?-1:2,ind:cam.indT>T?cam.ind:null,
  tcp:cam.tcp&&{...cam.tcp,drop},ct:cam.ct&&{opts:cam.ct.opts,i:cam.ct.i,more:cam.ct.more},mono:V(CP+'Color Gain')=='Off',sat:+V(CP+'Color Gain')||0,lcdoff:false};
 if(cam.st>=0){const q=STAT[cam.st];o.status={t:q[0],rows:q[1]()}}
 if(m&&cam.on){const h=here(),list=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-5);o.menu={title:h.title,fav:h.fav,edit:h.editing,n:list.length,top:h.top,cur:h.cur-h.top,rows:m.format?[]:list.slice(h.top,h.top+6).map(i=>{const r=self(i);return [(h.marks?.has(i)?'✗ ':'')+i.n,h.editing?'':shown(i),!!(r.path&&grey(r))]}),format:!!m.format,
   guide:m.ask?[['●','Set']]:m.pop?[['●','Set'],['◀','Cancel']]:h.editing?[['USER1','Exit'],['USER2','Delete'],['●','Move']]:h.fav?[['DISPLAY','Main']]:[['DISPLAY','Favorites'],['USER1','Add',fav.includes(self(list[h.cur]))||fav.length>=20]],pop:m.pop&&{opts:m.pop.opts,i:m.pop.i,old:m.pop.old},ask:m.ask}}
 return o}
const g=cv.getContext('2d');
function draw(){const st=view();drawScreen(g,800,450,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
let sayT='';const say=t=>{sayT=t};

/* ---------- explanation under the screen ---------- */
let last='',note='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'';const pg=p=>[p].flat().map(p=>/^N/.test(p)?` <a href="${NOTE+p.slice(1)}" target="_blank" rel="noopener">Update notice 2016, page ${p.slice(1)}</a>`:` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
 if(cam.st>=0){const q=STAT[cam.st];h=`<b>Status › ${q[0]}</b><p>${q[0]=='Audio'?'On the camera this screen shows in a drawing which input goes to which channel, with wind cut and microphone level. It is explained here, not copied.':q[0]=='Audio Level'?'Shows the sound settings. On the camera there is also a level meter below them.':/Planning/.test(q[0])?'Shows the clip data loaded over the network. Nothing is loaded in this example.':q[0]=='Network'?'Shows how the camera is connected. There is no connection in this example, so the lines are empty.':'Shows the present settings. A line stays empty when the manual does not give a value.'} Left and right go to the next screen.${q[2]?' MENU/THUMB opens the matching menu.':''}</p><p>${pg([35,139])}</p>`}
 else if(cam.ct)h=`<b>Colour temperature</b><p>Up and down choose a value, right shows all values from 2300K to 15000K, Set confirms.</p><p>${pg(59)}</p>`;
 else if(cam.tcp)h=`<b>TC Preset</b><p>Left and right choose a pair of digits, up and down change it. Set confirms, OIS/2 puts it at zero, CANCEL leaves it unchanged.</p><p>${pg(68)}</p>`;
 else if(!m){h=`<b>${cam.on?'Shooting':'Camera off'}</b><p>${cam.on?'Press MENU/THUMB to open the menu, or try the buttons and switches. The layout and the readings come from the figures in the manual. They are examples, not live values, and a reading the manual does not give stays empty. The picture is our own drawing.':'Turn POWER to ON to start.'}</p><p>${pg(cam.on?[34,131]:31)}</p>`}
 else{const i=here().list[here().cur],r=i&&self(i);if(i?.slot)h=`<b>System › Media › Format Media › Slot ${i.slot}</b><p>Choose the card to erase. Everything on it is deleted.</p><p>${pg(41)}</p>`;else if(!i||i.edit)h=`<b>${here().fav?'Favorites Menu':''}</b><p>${fav.length?'Your own menu, up to 20 items. Edit Favorites changes the order or removes items.':'Your own menu is still empty. In the Main Menu, select a setting and press FOCUS ASSIST/1 to add it.'}</p><p>${pg([127,128])}</p>`;
  else{const gr=grey(r);h=`<b>${r.path.split('>').join(' › ')}</b><p>${r.what}</p>${gr?`<p>${gr}</p>`:r.w?`<p>${r.w}</p>`:''}${r.opts?.length>1&&r.d>=0?`<p>Factory setting: ${r.opts[r.d]}</p>`:r.opts?.length>1&&!/does not (mark|state)/.test(r.w||'')?'<p>The manual does not mark a factory setting.</p>':''}<p>${pg(r.p)}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=last){$('tip').innerHTML=h;last=h}}

/* ---------- switches ---------- */
const SW=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['FULL AUTO',['ON','OFF'],()=>cam.full?'ON':'OFF','full'],['FOCUS',['AUTO','MANU','∞'],()=>cam.focusA?'AUTO':'MANU','focus'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['WHT BAL',['B','A','PRESET'],()=>cam.wsw,'wbsw'],['ND FILTER',['OFF','1/4','1/16','1/64'],()=>cam.nd,'nd'],['CH1',['AUTO','MANUAL'],()=>cam.ch[0],'ch1'],['CH2',['AUTO','MANUAL'],()=>cam.ch[1],'ch2']];
$('sws').innerHTML=SW.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SW.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- actions ---------- */
const open=()=>{m={stack:[lastFav?favList():rootList()]}};let lastFav=false;
const enter=i=>{const r=self(i);if(i.slot){m.format=1;m.ask={opts:['Format','Cancel'],i:1};m.do=()=>say('On the camera, the card would now be erased. Page 41 shows the progress screen.');return}if(i.edit){if(!fav.length){say('No items yet');return}const h={title:'Edit Favorites',editing:true,list:fav.map(x=>({ref:x,n:x.n})),cur:0,top:0,marks:new Set};m.stack.push(h);return}
 const gr=r.path&&grey(r);if(gr&&!i.s){say(gr);return}
 if((i.s||(i.ref&&r.s))&&!i.self){m.stack.push({title:bare(r.n),list:kids(r),cur:0,top:0,of:r});return}
 if(/Temp\.$/.test(r.path||'')){m=null;ctOpen(r);return}if(r.path=='TC/UB>TC Preset'){tcOpen();return}
 if(r.opts){m.pop={opts:r.opts,i:Math.max(0,r.v),old:r.v,item:r};return}
 if(r.a=='reset'){const scope=r.path=='System>Reset All'?'':r.up.path+'>';for(const p in ALL)if(p.startsWith(scope)&&ALL[p].opts)ALL[p].v=ALL[p].d;say('Settings are back at the factory values the manual marks. It does not show what the camera displays at this point.');return}
 if(r.path=='System>Media>Format Media'){m.stack.push({title:'Format Media',list:['A','B'].map(q=>({n:'Format Slot '+q,slot:q,s:0})),cur:0,top:0,of:r});return}
 if(r.a=='text'){say('On the camera this opens a screen of its own. It is explained here, not copied.');return}
 say('For information only.')};
const close=()=>{m=null};
/* colour temperature list with its short and long form, page 59 */
const LONG=Array.from({length:128},(_,i)=>15000-i*100+'K');
function ctOpen(it){const v=V(it.path);it.short??=it.opts;const more=!it.short.includes(v);cam.ct={it,more,opts:more?LONG:it.short,i:0};cam.ct.i=cam.ct.opts.indexOf(v)}
function tcOpen(){if(V(TG)=='Regen'){say('Not possible while TC Generator is on Regen');return}m=null;cam.tcp={v:[...(cam.tc0||[0,0,0,0])],i:0}}
/* what a user button does, page 100 */
const need=t=>say(t+'. This is explained here, not acted out.');
function user(f,b){switch(f){
 case 'Zebra':flip(AS+'Zebra');break;case 'Marker':flip(MK);break;case 'Bars':flip(CF+'Bars');break;case 'OIS':flip(CF+'OIS');if(V(CF+'OIS')=='Off')say('Image stabiliser off');break;
 case 'Flash Band':{const g=grey(ALL[CF+'Flash Band Correction']);if(g)say(g);else{flip(CF+'Flash Band Correction');say('Flash Band Correction '+V(CF+'Flash Band Correction'))}break}
 case 'Focus Assist':flip(AS+'Focus Assist');if(V(AS+'Focus Assist')=='On'&&V(AS+'Focus Assist>Type')=='ACCU-Focus'&&!cam.rec)later('accuT',10000);else cam.accuT=0;break;
 case 'Spot Meter':if(V(US+'Spot Meter')=='Manual')say('With Manual you move the frame with the cross-shaped button');cam.spot=cam.spot?0:1;break;
 case 'LCD Backlight':{const i=ALL[LV+'LCD Backlight'];i.v=(i.v+1)%3;say('LCD Backlight '+i.opts[i.v]);break}
 case 'Lolux':cam.lux=!cam.lux;break;
 case 'AE Lock':if(!anyAE()&&!(faw()&&V(US+'AE Lock')=='AE/WB')){say('Works only with automatic iris, gain or shutter');break}cam.lock=!cam.lock;break;
 case 'Face Detect':if(!cam.focusA&&!anyAE())say('Works only with automatic focus or exposure');else need('The camera now follows a face');break;
 case 'Clip Review':if(cam.rec){say('Works only in standby');break}cam.rev=!cam.rev;if(cam.rev&&V(US+'Clip Review')!='Clip')setTimeout(()=>{cam.rev=false;draw()},5000);break;
 case 'White Balance':if(cam.wsw=='PRESET'&&!faw())ctOpen(ALL[WB+(cam.alt?'Alternative Temp.':'Preset Temp.')]);else{const q=faw()?'FAW Paint':'AWB Paint';go(WB+q+'>R');say('The button opens the '+q+' settings')};break;
 case 'AWB':if(faw()){say('White balance is automatic');break}if(cam.wsw=='PRESET')cam.alt=!cam.alt;else{const w=cam.wsw;cam.awb=w;let n=0;const iv=setInterval(()=>{cam.blink=!cam.blink;if(++n>5){clearInterval(iv);cam.awb='';cam.blink=false;cam['mem'+w]='3700K'}draw()},300)}break;
 case 'Rec':rec();break;
 case 'One Push Focus':say(cam.focusA?'Works in manual focus':'The camera focused once on the centre and is back in manual');break;
 case 'One Push Iris':if(irA())say('Iris is already automatic');else cam.F=1.6;break;
 case 'Expanded Focus':cam.exp=!cam.exp;if(cam.exp&&V(US+'Expanded Focus')=='Limited Time')setTimeout(()=>{cam.exp=false;draw()},3000);break;
 case 'Live Streaming':{const g=grey(ALL[LIVE]);if(g)say(g);else flip(LIVE);break}
 case 'Backup Trig':if(V(RS+'Slot Mode')!='Backup')say('Works only when Slot Mode is Backup');else setV(RS+'Slot Mode>Backup Rec',V(RS+'Slot Mode>Backup Rec')=='REC'?'STBY':'REC');break;
 case 'IFB Streaming':{const p='System>Network>Settings>IFB Set>',g=grey(ALL[p+'IFB Streaming']);if(g)say(g);else if(V(p+'IFB Function')!='Enable')say('Set IFB Function to Enable first');else{setV(p+'IFB Streaming',V(p+'IFB Streaming')=='Start'?'Stop':'Start');say('IFB Streaming: '+V(p+'IFB Streaming'))}break}
 case 'OK Mark':need('Marks the last clip as good');break;case 'Clip Cutter Trig':need('Splits the clip');break;case 'Load Picture File':need('Opens the screen to load a stored picture file (page 144)');break;
 case 'None':case undefined:say('No function is assigned to this button');break;
 default:if(/^Preset Zoom/.test(f))need('Goes to a stored zoom position');else say(f)}}
function rec(){cam.rec=!cam.rec;cam.rev=false;cam.accuT=0;if(cam.rec){m=null;cam.tcp=cam.ct=null;cam.st=-1;cam.t0=now()-cam.tc*1000/60}}
const KEY={'▲':'up','▼':'down','◀':'left','▶':'right'};
function act(a){sayT='';
 let [c,v]=a.split(/:(.*)/);
 if(!cam.on&&c!='power')return;
 if(cam.oplock&&!/^(power|nd|rec|oplock|tele|wide|irisopen|irisclose|close|ch[12]|vol|lcdb|lcdp|display|status|front)$/.test(c)){say('The operation lock is on. Hold CANCEL for 5 seconds to switch it off');draw();return}
 if(c=='lcd'){if(m||cam.ct||cam.tcp||cam.st>=0){c=KEY[v]}else{user(V(US+'LCD KEY'+v));draw();return}}
 if(c=='lcdset'){if(!(m||cam.ct||cam.tcp)){say('Confirms a choice in the menu');draw();return}c='set'}
 if(c=='front'){const f=V(US+'Front REC');if(f=='REC')c='rec';else{if(f=='AWB')user('AWB');else say('This button is set to None');draw();return}}
 const h=here(),ns=t=>cam.full&&(say(t||'Fixed while FULL AUTO is on'),true);
 if(cam.st>=0&&/^(left|right|up|down|set|menu|status|cancel|display|user|rec)$/.test(c)){
  if(c=='left'||c=='right'){cam.st=(cam.st+(c=='left'?-1:1)+STAT.length)%STAT.length;draw();return}
  if(c=='menu'){const q=STAT[cam.st][2];cam.st=-1;if(q){go(q);enter(here().list[here().cur])}else say('This screen has no menu of its own');draw();return}
  if(c=='status'||c=='display'||c=='rec')cam.st=-1;if(c!='rec'){draw();return}}
 if(cam.ct&&/^(left|right|up|down|set|cancel|menu)$/.test(c)){const q=cam.ct;
  if(c=='up'||c=='down')q.i=Math.max(0,Math.min(q.opts.length-1,q.i+(c=='up'?-1:1)));
  else if(c=='right'){const k=q.opts[q.i];q.more=!q.more;q.opts=q.more?LONG:q.it.short;q.i=q.opts.indexOf(k);if(q.i<0){const n=parseInt(k);q.i=q.opts.reduce((b,x,i)=>Math.abs(parseInt(x)-n)<Math.abs(parseInt(q.opts[b])-n)?i:b,0)}}
  else{if(c=='set'){const k=q.opts[q.i];q.it.opts=q.it.short.includes(k)?q.it.short:[k,...q.it.short];q.it.v=q.it.opts.indexOf(k);q.it.d=q.it.opts.indexOf(/Alt/.test(q.it.n)?'5600K':'3200K')}cam.ct=null;if(c!='menu')go(q.it.path)}
  draw();return}
 if(cam.tcp&&/^(left|right|up|down|set|cancel|menu|user)$/.test(c)){const q=cam.tcp,max=[23,59,59,29];
  if(c=='left'||c=='right')q.i=(q.i+(c=='left'?3:1))%4;else if(c=='up'||c=='down')q.v[q.i]=(q.v[q.i]+(c=='up'?1:max[q.i]))%(max[q.i]+1);
  else if(c=='user'){if(v=='2'){q.v=[0,0,0,0];q.i=0}}else{if(c=='set'){cam.tc0=q.v;cam.tc=0;cam.t0=now()}cam.tcp=null}draw();return}
 switch(c){
 case 'power':cam.on=v=='ON';if(!cam.on){m=null;cam.rec=cam.rev=cam.oplock=false;cam.tcp=cam.ct=null;cam.st=-1;setV(CF+'Bars','Off');setV(LIVE,'Off')}break;
 case 'close':m=null;cam.exp=false;cam.st=-1;cam.tcp=cam.ct=null;break;
 case 'menu':if(m)close();else open();break;
 case 'menuhold':case 'display':if(m){if(!m.pop&&!m.ask){lastFav=!m.stack[0].fav;m={stack:[lastFav?favList():rootList()]}}}else if(c=='display')cam.disp=(cam.disp+1)%3;break;
 case 'oplock':if(m){say('Close the menu first');break}cam.oplock=!cam.oplock;say(cam.oplock?'Operation lock on. Only REC, POWER, the ND filter, the lens rings, the zoom levers and the switches behind the monitor still work':'Operation lock off');break;
 case 'tcdirect':if(m){say('Close the menu first');break}tcOpen();break;
 case 'status':if(!m)cam.st=0;break;
 case 'cancel':if(!m){cam.exp=cam.rev=false}else if(m.pop)m.pop=null;else if(m.ask){m.ask=m.more=null;m.format=0}else back();break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(!m){
   if(shd());else if(shA())say('The shutter is automatic');else if(!cam.shOn)say('Press Set first to switch the shutter on');else if(V(CF+'Shutter')=='Variable')say('On the camera the shutter now moves in fine steps (page 56)');else{cam.shi=Math.max(0,Math.min(STEP.length-1,cam.shi-d));cam.sel='SH';later('selT',3000)}break}
  if(m.ask){m.ask.i=Math.max(0,Math.min(m.ask.opts.length-1,m.ask.i+d));break}if(m.pop){m.pop.i=(m.pop.i+d+m.pop.opts.length)%m.pop.opts.length;break}
  if(h.move){const j=h.cur+d;if(j>=0&&j<h.list.length){const t=h.list[h.cur];h.list[h.cur]=h.list[j];h.list[j]=t;h.cur=j}break}h.cur=(h.cur+d+h.list.length)%h.list.length;break}
 case 'left':case 'right':if(!m){const w=V(CF+'AE LEVEL SW');
   if(w=='Disable')say('AE LEVEL SW is set to Disable');else if(w=='AE LEVEL/VFR'&&V(RS+'Rec Mode')=='Variable Frame')need('Sets the number of frames for Variable Frame Rec');else if(!anyAE())say('Needs automatic iris, gain or shutter');else{const i=ALL[CF+'AE Level'],n=i.v+(c=='left'?1:-1);i.v=Math.max(0,Math.min(i.opts.length-1,n));cam.sel='AE';later('selT',3000);if(i.opts[i.v]=='0')say('AE Level 0')}break}
  if(m.ask)break;if(m.pop){if(c=='left')m.pop=null;break}if(c=='left')back();else if(h.editing)h.move=!h.move;else enter(h.list[h.cur]);break;
 case 'set':if(!m){if(ns())break;if(cam.shutA){say('The shutter is automatic. Press SHUTTER first');break}if(shd())break;cam.shOn=!cam.shOn;if(!cam.shOn)say('Shutter off');break}
  if(m.ask){const f=m.ask.i==0?m.do:m.more?.[m.ask.i];m.ask=m.more=null;m.format=0;f?.();break}if(m.pop){m.pop.item.v=m.pop.i;m.pop=null;break}if(h.editing){h.move=!h.move;break}enter(h.list[h.cur]);break;
 case 'user':if(!m){user(V(US+'USER'+v));break}if(m.pop||m.ask)break;
  if(v=='1'){if(h.editing){m.ask={opts:['Save & Exit','Exit without Saving','Cancel'],i:0};m.do=()=>{const l=h.list.filter(i=>!h.marks.has(i)).map(i=>i.ref);fav.splice(0,99,...l);m={stack:[favList()]}};m.more={1:()=>{m={stack:[favList()]}}};break}
   if(!h.fav){const r=self(h.list[h.cur]);if(fav.includes(r))say('Already in Favorites');else if(fav.length>=20)say('Favorites is full (20 items)');else if(!r.path)say('This line cannot be added.');else{m.ask={t:'Add to Favorites Menu?',sub:bare(r.n),opts:['Add','Cancel'],i:0};m.do=()=>{fav.push(r);say('Added to Favorites')}}}}
  else if(v=='2'&&h.editing){const i=h.list[h.cur];h.marks.has(i)?h.marks.delete(i):h.marks.add(i)}break;
 case 'rec':rec();break;
 case 'full':cam.full=v?v=='ON':!cam.full;cam.lock=false;break;
 case 'nd':cam.nd=v;break;
 case 'slot':if(cam.rec)say('Disabled while recording');else cam.slot=cam.slot=='A'?'B':'A';break;
 case 'gainsw':cam.gsw=v;if(agc())say('The gain is automatic, so the switch does nothing now');break;
 case 'wbsw':cam.wsw=v;if(faw())say('White balance is automatic, so the switch does nothing now');break;
 case 'irisauto':if(ns())break;cam.irisA=!cam.irisA;say(cam.irisA?'Automatic iris':'Manual iris');break;
 case 'irispush':if(irA())say('Iris is already automatic');else{cam.F=1.6;say('The camera sets the iris once. While you hold the button, the iris stays automatic')}break;
 case 'gainbtn':if(ns())break;cam.gainA=!cam.gainA;say(cam.gainA?'Automatic gain':'Manual gain');break;
 case 'shutbtn':if(ns()||shd())break;cam.shutA=!cam.shutA;say(cam.shutA?'Automatic shutter':'Manual shutter');break;
 case 'wbbtn':if(ns())break;cam.wbA=!cam.wbA;say(cam.wbA?'Full-time automatic white balance':'Manual white balance');break;
 case 'awb':user('AWB');break;
 case 'afpush':say(cam.focusA?'Works in manual focus':'The camera focuses once on the centre. While you hold the button, autofocus keeps working');break;
 case 'irisopen':case 'irisclose':if(irA())say('The iris is automatic. Press IRIS first');else{const i=FN.indexOf(cam.F);cam.F=FN[Math.max(0,Math.min(FN.length-1,i+(c=='irisopen'?-1:1)))]}break;
 case 'tele':case 'wide':cam.zoom=Math.max(0,Math.min(100,cam.zoom+(c=='tele'?10:-10)));later('zoomT',3000);break;
 case 'focus':if(v=='∞'){cam.focusA=false;say('The lens focuses on far away. The switch springs back to MANU')}else cam.focusA=v?v=='AUTO':!cam.focusA;break;
 case 'ch1':case 'ch2':{const n=+c[2]-1;cam.ch[n]=v||(cam.ch[n]=='AUTO'?'MANUAL':'AUTO');if(cam.full&&V(AU+'Audio On FULL AUTO')=='Auto')say('FULL AUTO keeps the sound level automatic');break}
 case 'vol':cam.vol=Math.max(0,Math.min(15,cam.vol+(v=='+'?1:-1)));later('volT',3000);break;
 case 'lcdb':cam.br=Math.max(-10,Math.min(10,cam.br+(v=='+'?1:-1)));cam.ind=['LCD BRIGHT',cam.br];later('indT',3000);break;
 case 'lcdp':cam.pk=Math.max(-10,Math.min(10,cam.pk+(v=='+'?1:-1)));cam.ind=['PEAKING',cam.pk];later('indT',3000);break;
 case 'mode':need('Goes to Media mode, where you see the recorded clips (page 86)');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.tc=Math.floor((now()-cam.t0)*60/1000);draw()},500)}
let tick=0;
const shd=()=>V(CF+'SHUTTER SW')=='Disable'&&(say('SHUTTER SW is set to Disable'),true);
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
