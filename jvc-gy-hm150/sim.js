/* Working menu of the JVC GY-HM150. How the menu moves: instructions pages 58, 59 and 76 to 79. Camera behaviour: pages 25 to 47. Display: pages 23, 24 and 80 to 84. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://manuals.jvckenwood.com/download/files/LST1229-001A-M.pdf#page=';
/* every item keeps its own value */
const prep=(l,path)=>l.map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,d=!o?-1:o.findIndex(x=>x[0]=='*');
 const x={...i,d_:!!i.d,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p):null;return x});
const TREE=prep(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}},flip=p=>setV(p,V(p)=='On'?'Off':'On');
const RS='Record Set>',RF=RS+'Record Format>',CF='Camera Function>',SW=CF+'Switch Set>',CP='Camera Process>',LV='LCD/VF>',AS=LV+'Shooting Assist>',MK=LV+'Marker Setting>',DS=LV+'Status Display>',AO='A/V Out>',OT='Others>';
/* camera state that is not a menu setting. It starts with the readings in the figures on page 23. */
const cam={on:true,full:false,irisA:false,fi:0,shA:false,shi:0,adj:'',aeOn:false,ae:0,lock:false,gsw:'H',wsw:'B',nd:'OFF',af:true,ring:'FOCUS',ois:true,lolux:false,prog:'Off',pop:null,area:3,areaSet:false,areaLock:false,rec:false,bk:false,pause:false,rev:false,st:1,slot:'A',tc0:[0,0,41,15],ub:null,tc:0,tcp:null,event:'',evT:0,modeT:0,awb:false,ok:false,vol:8,volT:0,zoom:1,zoomT:0};
const FN=['1.8','2.0','2.2','2.5','2.8','3.2','3.5','4.0','4.5','5.0','5.6','6.3','7.1','8.0'],PROG=['Off','Portrait','Sports','Snow','Spotlight','Twilight'],PT={Portrait:'PORT',Sports:'SPORT',Snow:'SNOW',Spotlight:'SPOT.L',Twilight:'TWIL.'};
const fav=[];
/* the record format in use. The menu only changes it when you choose [Set]. */
let live={};
const RL={'1280x720':['60p (HQ)','60p (SP)','30p (HQ)','30p (SP)','50p (HQ)','50p (SP)','25p (HQ)','25p (SP)','24p (HQ)','24p (SP)'],'1440x1080':['60i (HQ)','60i (SP)','50i (HQ)','50i (SP)'],'1920x1080':['60i (HQ)','30p (HQ)','50i (HQ)','25p (HQ)','24p (HQ)']};
const isSD=()=>/^SD/.test(V(RF+'System Definition'));
function formats(){const ff=ALL[RF+'File Format'],sd=isSD(),o=sd?['QuickTime','AVI']:['QuickTime','MP4'];if(ff.opts.join()!=o.join()){ff.opts=o;ff.v=0}
 const r=ALL[RF+'Frame & Bit Rate'],l=sd?['60i']:RL[V(RF+'Camera Resolution')];if(r.opts.join()!=l.join()){const k=r.opts[r.v];r.opts=l;r.v=Math.max(0,l.indexOf(k))}
 const eu=/^(50|25)/.test(live.rate||''),h=ALL[AO+'HDMI Output'],c=ALL[AO+'Component Output'],hl=eu?['576i','576p','Auto']:['480i','480p','Auto'];if(h.opts[0]!=hl[0])h.opts=hl;c.opts=[eu?'576i':'480i','720p','1080i']}
const apply=()=>{formats();const was=live.rate;live={sd:isSD(),file:V(RF+'File Format'),res:isSD()?'720x480':V(RF+'Camera Resolution'),rate:V(RF+'Frame & Bit Rate'),ar:V(RF+'Aspect Ratio')};if(live.sd)setV(CF+'Bars','Off');if(was!=live.rate)cam.shi=0;formats()};
/* shutter steps, list on page 35. cam.shi counts from the frame rate. */
const steps=()=>{const r=live.rate;return /^(50|25)/.test(r)?[['1/3.13','1/6.25','1/12.5','1/25','1/50','1/80','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],4]:/^24/.test(r)?[['1/3','1/6','1/12','1/24','1/48','1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],4]:[['1/3.75','1/7.5','1/15','1/30','1/60','1/80','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],4]};
const shut=()=>{const [l,n]=steps();return l[Math.max(0,Math.min(l.length-1,n+cam.shi))]};
apply();
/* m: open menu. stack holds the way back. */
let m=null,lastFav=false;
const last=t=>({n:t,back:t=='Back'?1:0,exit:t=='Exit'?1:0}),rootList=()=>({title:'Main Menu',list:[...TREE,last('Exit')],cur:0,top:0}),favList=()=>({title:'Favorites Menu',fav:true,list:[...fav.map(i=>({ref:i,n:i.n})),{n:'Edit Favorites',edit:1},last('Exit')],cur:0,top:0});
const real=i=>i.ref||i,here=()=>m&&m.stack.at(-1),kids=i=>[...i.s,...(i.path=='Record Set>Record Format'?[{n:'[Set]',setf:1}]:[]),last('Back')];
const agc=()=>cam.full||V(SW+'GAIN '+cam.gsw)=='AGC',faw=()=>cam.full||V(SW+'FAW')==(cam.wsw=='PRST'?'PRESET':cam.wsw),irA=()=>cam.full||cam.irisA,shA=()=>cam.full||cam.shA,anyAE=()=>irA()||shA()||agc(),bars=()=>V(CF+'Bars')=='On';
const BTN=['USER1','USER2','LOLUX/3','C.REVIEW/4','ZEBRA/5','REC/6'];
const grey=i=>{const p=i.path||'',is=(...l)=>l.includes(p),rm=V(RS+'Rec Mode'),sm=V(RS+'Slot Mode');
 if(cam.rec||cam.pause||cam.bk){if(/^(Record Set|TC\/UB|Setup File Manage)/.test(p)&&!(cam.bk&&/^Record Set(>Backup Rec)?$/.test(p))||p==OT+'Reset All')return 'Not available while recording.'}
 if(isSD()&&is(RF+'Camera Resolution',RF+'Frame & Bit Rate'))return 'Fixed in SD: 720 x 480 at 60i on the U model, or 720 x 576 at 50i on the E model.';
 if(!isSD()&&p==RF+'Aspect Ratio')return 'Fixed at 16:9 in HD.';
 if(p==RS+'Rec Mode'&&sm=='Backup')return 'Fixed at Normal while Slot Mode is Backup.';
 if(p==RS+'Rec Frames'&&!/Frame|Interval/.test(rm))return 'Only with Rec Mode at Frame Rec or Interval Rec.';
 if(p==RS+'Rec Interval'&&rm!='Interval Rec')return 'Only with Rec Mode at Interval Rec.';
 if(p==RS+'Backup Rec'&&sm!='Backup')return 'Only with Slot Mode at Backup.';
 if(p==CF+'Bars'&&cam.full)return 'Fixed at Off in the Full Auto mode.';
 if(p==CF+'Bars'&&live.sd)return 'Fixed at Off in SD.';
 if(p==CF+'AE Area'&&cam.full)return 'Not in the Full Auto mode.';
 if(p==SW+'Clip Review part'&&!BTN.some(k=>V(SW+k)=='Clip Review'))return 'Only when a button has the job Clip Review.';
 if(p==CP+'Knee Level'&&V(CP+'Knee')!='Manual')return 'Only when Knee is Manual.';
 if(p==CP+'Gamma Level'&&V(CP+'Gamma')=='Off')return 'Not while Gamma is Off.';
 if(p==CP+'Preset Temp.'&&(cam.full||cam.wsw!='PRST'))return 'Only in the Manual mode with the WHT.BAL switch on PRST.';
 if(/White Paint/.test(p)&&(cam.full||cam.wsw=='PRST'||faw()))return 'Only in the Manual mode with the WHT.BAL switch on A or B, without FAW.';
 if(/^TC\/UB>(TC|UB) Preset$/.test(p)&&V('TC/UB>TC Generator')=='Regen')return 'Not with TC Generator at Regen.';
 if(p=='TC/UB>Drop Frame'&&!/^(60|30)/.test(live.rate))return 'Only at 60p, 60i and 30p.';
 if(p==MK+'Aspect Ratio'&&live.sd&&live.ar=='4:3')return 'Fixed at 4:3 when you record SD in 4:3.';
 if(p==AO+'Video Output'&&live.sd)return 'Not in SD.';
 return ''};
const t2=n=>String(n).padStart(2,'0'),drop=()=>V('TC/UB>Drop Frame')=='Drop'&&/^(60|30)/.test(live.rate),ubt=()=>(cam.ub||[15,15,14,14,13,13,2,0]).map(n=>n.toString(16).toUpperCase()).join('').replace(/(..)(?=.)/g,'$1 '),regen=()=>V('TC/UB>TC Generator')=='Regen';
const shown=i=>{const r=real(i);if(i.edit||i.back||i.exit||i.setf||i.slot||r.s)return '';if(r.path=='TC/UB>TC Preset')return regen()?'<Regen>':cam.tc0.map(t2).join(':').replace(/:(\d+)$/,(drop()?'.':':')+'$1');if(r.path=='TC/UB>UB Preset')return regen()?'<Regen>':ubt();if(r.path==RF+'Camera Resolution'&&isSD())return '720 x 480';return r.opts?r.opts[r.v]??'':''};

/* ---------- picture ---------- */
/* how much lighter or darker the drawn picture gets, in stops, counted from the readings in the figures: F1.8, 1/60, 18dB, no ND filter */
function exposure(){const g=parseFloat(V(SW+'GAIN '+cam.gsw))||0;if(cam.lolux)return .5;
 return anyAE()?(cam.aeOn?cam.ae:0)*.4:(cam.nd=='ON'?-3.3:0)+2*Math.log2(1.8/FN[cam.fi])+(g-18)/6+Math.log2(60/parseFloat(shut().slice(2)))+(cam.aeOn?cam.ae*.4:0)}
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},event=t=>{cam.event=t;later('evT',3000)};
const SFX={'Pre Rec':'P','Clip Continuous':'C','Frame Rec':'F','Interval Rec':'I'};
const DATE=()=>{const s={MDY:'06/24/2011',DMY:'24/06/2011',YMD:'2011/06/24'}[V(DS+'Date Style')];return s+' '+(V(DS+'Time Style')=='24hour'?'22:27:12':'10:27:12PM')};
const U=v=>(v||'').toUpperCase();
const fmtRate=()=>live.sd?live.rate:(live.rate||'').replace(/ \((\w+)\)/,' $1');
function view(){
 const T=now(),fr=cam.tc%60,sc=Math.floor(cam.tc/60),d0=cam.tc0,on=k=>V(DS+k)=='On',ub=V(DS+'TC/UB')=='UB',st=cam.st,cg=V(CP+'Color Gain'),dual=V(RS+'Slot Mode')=='Dual',rm=V(RS+'Rec Mode'),td=V(DS+'Time Display'),h24=V(DS+'Time Style')=='24hour';
 const gA=agc(),g=V(SW+'GAIN '+cam.gsw),sfx=SFX[rm]||'';
 const o={off:!cam.on,st,full:cam.full,bars:bars(),ev:exposure(),zebra:V(AS+'Zebra')=='On'&&!bars()?1:0,assist:V(AS+'Focus Assist')=='On'?{Blue:'#3f7dff',Red:'#ff3a3a',Green:'#38e05a'}[V(AS+'Color')]:null,
  marker:!cam.rev?{safe:parseFloat(V(MK+'Safety Zone'))||0,centre:V(MK+'Center Mark')=='On',ar:live.sd&&live.ar=='4:3'?'4:3':V(MK+'Aspect Ratio'),am:V(MK+'Aspect Marker')=='On'}:null,
  modeText:cam.rev?'REVIEW':(cam.rec?'REC':'STBY')+sfx,modeC:cam.rec||cam.pause&&rm=='Interval Rec'?'r':cam.pause?'y':'',rec:cam.rec||cam.bk,recA:cam.rec&&(cam.slot=='A'||dual||V(RS+'Slot Mode')=='Backup'),recB:cam.bk||cam.rec&&(cam.slot=='B'&&V(RS+'Slot Mode')!='Backup'||dual),
  slot:cam.slot,slotMode:{Dual:'DUAL',Backup:'BACKUP'}[V(RS+'Slot Mode')]||'',bk:cam.bk,media:on('Media Remain'),meter:on('Audio Meter')?1:0,ok:cam.ok&&cam.rec,
  fmt:on('Video Format')?[live.res,fmtRate()]:null,ub,drop:drop(),tc:V(DS+'TC/UB')=='Off'?'':ub?ubt():`${t2(d0[0])}:${t2(d0[1]+Math.floor((d0[2]+sc)/60))}:${t2((d0[2]+sc)%60)}${drop()?'.':':'}${t2((d0[3]+(cam.rec?Math.floor(fr/2):0))%30)}`,
  time:td=='Off'?'':td=='HH:MM'?h24?'00:34':'12:34AM':h24?'00:34:56':'12:34:56AM',nd:cam.nd=='ON'&&on('Filter')?'ND':'',
  af:cam.af?'AF':'MF',macro:V(CF+'Tele Macro')=='On'&&cam.prog!='Twilight',wb:faw()?'FAW':cam.wsw=='PRST'?'P<'+V(CP+'Preset Temp.')+'>':'WB '+cam.wsw,awb:cam.awb,prog:PT[cam.prog]||'',prog_:cam.pop&&!m?{opts:PROG,i:cam.pop.i,old:PROG.indexOf(cam.prog)}:null,oisoff:!cam.ois,
  iris:irA()?'':'F'+FN[cam.fi],shut:shA()?'':shut(),shsel:cam.adj=='sh',gain:gA?'':g,lolux:cam.lolux,ae:cam.aeOn?'AE'+(cam.ae>0?'+'+cam.ae:cam.ae||'±0'):'',aesel:cam.adj=='ae',lock:cam.lock||cam.areaLock,area:cam.areaSet&&!m?{set:1,i:cam.area}:!cam.full&&cam.area<3&&st<2?{i:cam.area,lock:cam.areaLock}:null,
  zoom:cam.zoomT>T?cam.zoom:null,vol:cam.volT>T?cam.vol:null,event:cam.evT>T?cam.event:'',mono:cg=='Off',sat:cg=='Min'?-10:cg=='Max'?0:Math.min(0,(+cg||0)*2),tcp:cam.tcp&&{...cam.tcp,drop:drop()}};
 if(st==2){const l=V(AS+'Bottom')+'-'+V(AS+'Top');o.rows=[['SCENE FILE','○NO LOAD'],['ZEBRA',l],['FORMAT',U(live.file)]];o.date=DATE()}
 if(st==3){o.rows=[['FAW',U(V(SW+'FAW'))],['GAIN[L/M/H]',['L','M','H'].map(k=>V(SW+'GAIN '+k)).join('/')],['ZOOM SPEED',U(V(SW+'Zoom Speed'))],...BTN.map(k=>[k,U(V(SW+k))])];o.date=DATE()}
 if(m&&cam.on){const h=here(),list=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-9,0);const r=real(list[h.cur]),addOK=r.path&&!h.fav&&!fav.includes(r)&&fav.length<20;
  o.menu={title:h.editing?'Favorites Menu Edit':h.title,fav:h.fav,edit:h.editing,n:list.length,top:h.top,cur:h.cur-h.top,rows:m.format?[]:list.slice(h.top,h.top+10).map(i=>{const r=real(i),gr=r.path&&!!grey(r);return [i.n,h.editing?'':shown(i),gr,!h.fav&&!h.editing&&r.d_,h.editing?h.marks.has(i):undefined,i.slot]}),format:m.format,msg:m.msg,bar:m.bar,
   guide:m.msg?[]:m.format||m.ask||m.pop||h.format?[['●Set',0,1]]:cam.tcp?[['USER2: Reset'],['●Set',0,1]]:h.editing?[['USER1: Exit'],['USER2: ✗Delete Mark'],['●Move',0,1]]:h.fav?[['DISPLAY: Main']]:[['DISPLAY: Favorites'],['USER1: Add',!addOK]],pop:m.pop&&{opts:m.pop.opts,i:m.pop.i,old:m.pop.old},ask:m.ask}}
 return o}
const g=cv.getContext('2d');
function draw(){formats();const st=view();drawScreen(g,800,450,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
let sayT='';const say=t=>{sayT=t};

/* ---------- explanation under the screen ---------- */
let lastTip='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'';const pg=p=>[p].flat().map(p=>` <a href="${PDF+(p+4)}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
 if(cam.tcp)h=`<b>${cam.tcp.ub?'UB Preset':'TC Preset'}</b><p>Push the lever left or right to choose a digit, up or down to change it. Press it to confirm. USER2 puts everything at zero.</p><p>${pg(40)}</p>`;
 else if(cam.pop)h=`<b>Program AE</b><p>${{Off:'Switches Program AE off.',Portrait:'Blurs the background so the subject stands out.',Sports:'Shows fast movement clearly in every frame.',Snow:'Keeps the subject from getting too dark, for example in snow on a sunny day.',Spotlight:'Keeps a person under a bright light from getting too bright.',Twilight:'Makes evening scenes look natural. Gain goes to 0dB and white balance to 5600K.'}[PROG[cam.pop.i]]} Up and down choose, pressing the lever confirms.</p><p>${pg([30,34,35])}</p>`;
 else if(cam.areaSet)h=`<b>AE Area</b><p>Up or down picks the whole screen or the centre frame. Left or right moves to another frame. Press the lever to confirm, or hold it to lock the brightness.</p><p>${pg(36)}</p>`;
 else if(!m){const S=[['Shooting, STATUS 0','Only what matters while you shoot.',[23,80]],['Shooting, STATUS 1','Everything: format, cards, sound level and time code.',[23,82]],['STATUS 2, camera information','Scene file, zebra range, file format and date.',[23,83]],['STATUS 3, switch assignment','Which job each switch and button has.',[23,84]],['Shooting, STATUS 4','Only messages and warnings.',[23,84]]][cam.st];
  h=`<b>${!cam.on?'Camera off':S[0]}</b><p>${!cam.on?'Set the switch to STANDBY/ON to start.':S[1]+' DISPLAY goes to the next screen, MENU/THUMB opens the menu. The readings are the examples printed in the manual, not live values. The picture is our own drawing.'}</p><p>${pg(!cam.on?17:S[2])}</p>`}
 else{const hh=here(),i=hh.list[hh.cur],r=real(i);
  if(m.format)h=`<b>Media › Format Media › Slot ${m.format}</b><p>Format erases everything on the card. The amounts are the ones in the manual's figure.</p><p>${pg(21)}</p>`;
  else if(i.slot)h=`<b>Media › Format Media › Slot ${i.slot}</b><p>Choose the card to erase.</p><p>${pg(21)}</p>`;
  else if(i.back)h=`<b>Back</b><p>Returns to the list before this one.</p><p>${pg(58)}</p>`;else if(i.exit)h=`<b>Exit</b><p>Closes the menu.</p><p>${pg(62)}</p>`;
  else if(i.setf)h=`<b>[Set]</b><p>Switches the camera to the format you chose above. "Please Wait" shows while it changes.</p><p>${pg([27,63])}</p>`;
  else if(i.edit||hh.editing)h=`<b>Edit Favorites</b><p>${hh.editing?'USER2 marks a line to delete it. Pressing the lever picks a line up, so that up and down move it. USER1 leaves this screen.':fav.length?'Changes the order or removes items.':'Your own menu is still empty. In the Main Menu, select a setting and press USER1 to add it.'}</p><p>${pg([76,77,78])}</p>`;
  else{const gr=grey(r);h=`<b>${r.path.split('>').join(' › ')}</b><p>${r.what}</p>${gr?`<p>${gr}</p>`:r.w?`<p>${r.w}</p>`:''}${r.o&&!/Frame &/.test(r.n)?`<p>Factory setting: ${r.o.split('|')[r.d].slice(1)}</p>`:''}<p>${pg(r.p)}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=lastTip){$('tip').innerHTML=h;lastTip=h}}

/* ---------- switches ---------- */
const SWS=[['STANDBY/ON OFF',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['WHT.BAL',['B','A','PRST'],()=>cam.wsw,'wbsw'],['ND FILTER',['ON','OFF'],()=>cam.nd,'nd'],['Ring switch',['FOCUS','ZOOM'],()=>cam.ring,'ring']];
$('sws').innerHTML=SWS.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SWS.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- actions ---------- */
const open=()=>{setV(CF+'Bars','Off');cam.adj='';cam.pop=null;cam.areaSet=false;m={stack:[lastFav?favList():rootList()]}},close=()=>{m=null;cam.tcp=null;cam.pop=null;cam.areaSet=false},back=()=>{if(m.stack.length>1)m.stack.pop();else close()};
const flash=(t,bar,then)=>{m.msg=t;m.bar=bar;const q=m;setTimeout(()=>{q.msg=null;q.bar=0;then?.();draw()},1000)};
const enter=i=>{const r=real(i);if(i.back){back();return}if(i.exit){close();return}
 if(i.setf){apply();flash('Please Wait');return}
 if(i.slot){m.format=i.slot;m.ask={opts:['Format','Cancel'],i:1};m.do=()=>{const s=m.format;m.format=null;flash('Formatting '+s+'..',1,()=>flash('Complete'))};return}
 if(i.edit){if(!fav.length){say('No items yet');return}m.stack.push({title:'Favorites Menu Edit',editing:true,list:fav.map(x=>({ref:x,n:x.n})),cur:0,top:0,marks:new Set});return}
 const gr=r.path&&grey(r);if(gr){say(gr);return}
 if(r.s){m.stack.push({title:bare(r.n),list:kids(r),cur:0,top:0,of:r});return}
 if(r.a=='tc'){cam.tcp={v:[...cam.tc0],i:0};return}if(r.a=='ub'){cam.tcp={ub:1,v:[...(cam.ub||[15,15,14,14,13,13,2,0])],i:0};return}
 if(r.a=='area'){m=null;area();return}
 if(r.opts){m.pop={opts:r.opts,i:Math.max(0,r.v),old:r.v,item:r};return}
 if(r.a=='card'){m.stack.push({title:'Format Media',format:1,list:[...['A','B'].map(q=>({n:'Format Slot '+q,slot:q})),last('Back')],cur:0,top:0,of:r});return}
 if(r.ask){m.ask={t:bare(r.n),opts:r.ask,i:1};m.do=()=>{if(r.a=='reset'){for(const p in ALL)if(ALL[p].opts&&!/Time Zone$/.test(p)){const q=ALL[p];if(p==RF+'Frame & Bit Rate')q.opts=RL['1920x1080'];if(p==RF+'File Format')q.opts=['QuickTime','MP4'];q.v=q.d}apply();flash('Resetting...')}};return}
 if(r.a=='file'){say('On the camera you now choose one of the file places on a card. It is explained here, not acted out.');return}
 if(r.a=='none'){say('This example card does not need it.');return}
 if(r.a=='text'){say('On the camera this opens a screen of its own. It is explained here, not copied.');return}
 say('For information only.')};
const need=t=>say(t+'. This is explained here, not acted out.');
const area=()=>{cam.areaSet=true;cam.areaLock=false;if(cam.st>1)cam.st=1};
function backup(){if(V(RS+'Slot Mode')!='Backup'){say('Set Slot Mode to Backup first');return}cam.bk=!cam.bk;setV(RS+'Backup Rec',cam.bk?'REC':'STBY')}
/* what a user button does, page 66 */
function user(k){const f=V(SW+k);switch(f){
 case 'Bars':if(cam.full){say('Full Auto keeps the colour bars off');break}if(live.sd){say('Not in SD');break}flip(CF+'Bars');break;
 case 'Load File':need('Opens the list of stored files');break;
 case 'AE Area':if(cam.full)say('Not in the Full Auto mode');else area();break;
 case 'Clip Review':if(cam.rec||cam.pause||cam.bk){say('Works only in standby');break}cam.rev=!cam.rev;if(cam.rev&&V(SW+'Clip Review part')!='CLIP')setTimeout(()=>{cam.rev=false;draw()},5000);break;
 case 'Focus Assist':flip(AS+'Focus Assist');break;case 'Zebra':flip(AS+'Zebra');break;
 case 'Tele Macro':if(cam.prog=='Twilight')say('Always off with Program AE at Twilight');else flip(CF+'Tele Macro');break;
 case 'Lolux':cam.lolux=!cam.lolux;cam.adj='';break;
 case 'TC/UB':if(cam.rec||cam.pause||cam.bk){say('Not available while recording.');break}go('TC/UB>TC Generator');return;
 case 'OK Mark':if(!cam.rec){say('Works while you record');break}cam.ok=!cam.ok;event(cam.ok?'OK MARK ADDED':'OK MARK DELETED');break;
 case 'Clip Cutter Trig':if(!cam.rec)say('Works while you record');else if(V(RS+'Slot Mode')=='Backup'||!/Normal|Pre/.test(V(RS+'Rec Mode')))say('Only with Rec Mode at Normal or Pre Rec, and not with Slot Mode at Backup');else event('CLIP CUT');break;
 case 'Backup Trig':backup();break;
 case 'Rec Stop':if(cam.rec||cam.pause||cam.bk){cam.rec=cam.pause=false;if(cam.bk)backup()}else say('Works while you record');break;
 case 'Rec':rec();break;
 default:say('No function is assigned to this button')}}
function rec(){if(cam.tcp)cam.tcp=null;const rm=V(RS+'Rec Mode');cam.rev=false;if(rm=='Frame Rec'){cam.rec=true;m=null;setTimeout(()=>{if(cam.rec){cam.rec=false;cam.pause=true;draw()}},700)}
 else{cam.rec=!cam.rec;cam.pause=!cam.rec&&rm=='Clip Continuous'}
 if(cam.rec){m=null;cam.areaSet=false;cam.pop=null;cam.ok=false;cam.t0=now()-cam.tc*1000/60}}
const zoomBy=d=>{cam.zoom=Math.max(1,Math.min(10,cam.zoom+d));later('zoomT',3000)};
function act(a){sayT='';
 let [c,v]=a.split(/:(.*)/);
 if(!cam.on&&c!='power'){draw();return}
 if(m?.msg)m.msg=null;
 const h=here();
 if(cam.tcp&&/^(left|right|up|down|set|menu|user)$/.test(c)){const q=cam.tcp,max=q.ub?Array(8).fill(15):[23,59,59,29],n=q.v.length;
  if(c=='left'||c=='right')q.i=(q.i+(c=='left'?n-1:1))%n;else if(c=='up'||c=='down')q.v[q.i]=(q.v[q.i]+(c=='up'?1:max[q.i]))%(max[q.i]+1);
  else if(c=='user'){if(v=='USER2'){q.v=q.v.map(()=>0);q.i=0}}else{if(c=='set'){if(q.ub)cam.ub=q.v;else{cam.tc0=q.v;cam.tc=0;cam.t0=now()}}else m=null;cam.tcp=null}draw();return}
 if(cam.pop&&/^(left|right|up|down|set)$/.test(c)){if(c=='up'||c=='down')cam.pop.i=Math.max(0,Math.min(5,cam.pop.i+(c=='up'?-1:1)));else if(c=='set'){cam.prog=PROG[cam.pop.i];cam.pop=null;if(cam.prog=='Twilight')say('Gain is now 0dB and white balance 5600K, whatever the switches say')}draw();return}
 if(cam.areaSet&&/^(left|right|up|down|set)$/.test(c)){if(c=='set')cam.areaSet=false;else if(c=='up'||c=='down')cam.area=cam.area<3?3:1;else cam.area=cam.area==3?(c=='left'?0:2):Math.max(0,Math.min(2,cam.area+(c=='left'?-1:1)));draw();return}
 if(cam.pop||cam.areaSet){cam.pop=null;cam.areaSet=false}
 switch(c){
 case 'power':cam.on=v=='ON';if(!cam.on){close();cam.rec=cam.pause=cam.rev=cam.bk=false;setV(RS+'Backup Rec','STBY');setV(CF+'Bars','Off')}break;
 case 'close':close();cam.adj='';break;
 case 'menu':if(m)close();else open();break;
 case 'display':if(m){if(!m.pop&&!m.ask&&!m.format&&!h.editing){lastFav=!m.stack[0].fav;m={stack:[lastFav?favList():rootList()]}}}else cam.st=(cam.st+1)%5;break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(!m){zoomBy(-d);break}
  if(m.ask){m.ask.i=Math.max(0,Math.min(m.ask.opts.length-1,m.ask.i+d));break}if(m.pop){m.pop.i=(m.pop.i+d+m.pop.opts.length)%m.pop.opts.length;break}
  if(h.move){const j=h.cur+d;if(j>=0&&j<h.list.length){const t=h.list[h.cur];h.list[h.cur]=h.list[j];h.list[j]=t;h.cur=j}break}h.cur=(h.cur+d+h.list.length)%h.list.length;break}
 case 'left':case 'right':if(!m){if(c=='right')cam.pop={i:PROG.indexOf(cam.prog)};break}
  if(m.ask)break;if(m.pop){if(c=='left')m.pop=null;break}if(c=='left'){if(!h.editing)back()}else if(h.editing)h.move=!h.move;else enter(h.list[h.cur]);break;
 case 'set':if(!m)break;
  if(m.ask){const f=m.ask.i==0?m.do:m.more?.[m.ask.i];m.ask=m.more=null;const q=m.format;f?.();if(q&&m)m.format=null;break}
  if(m.pop){const it=m.pop.item;it.v=m.pop.i;const p=it.path;m.pop=null;const A=ALL[AS+'Top'],B=ALL[AS+'Bottom'],n=x=>x=='Over'?105:parseInt(x);
   if(n(A.opts[A.v])<=n(B.opts[B.v])){if(p==AS+'Top')B.v=Math.max(0,B.opts.indexOf(n(A.opts[A.v])-5+'%'));else if(p==AS+'Bottom')A.v=n(B.opts[B.v])>=100?0:A.opts.indexOf(n(B.opts[B.v])+5+'%')}
   if(p.startsWith(RF))say('Choose [Set] at the bottom to use the new format');if(p==RS+'Slot Mode'&&V(p)=='Backup')if(V(RS+'Rec Mode')!='Normal'){it.v=0;say('Backup needs Rec Mode at Normal')}
   if(p==RS+'Backup Rec')cam.bk=V(p)=='REC';if(p==CF+'Bars'&&V(p)=='On')close();if(p==CF+'Tele Macro'&&cam.prog=='Twilight'){setV(p,'Off');say('Always off with Program AE at Twilight')}break}
  if(h.editing){h.move=!h.move;break}enter(h.list[h.cur]);break;
 case 'hold':if(!m&&!cam.full&&cam.area<3){cam.areaLock=!cam.areaLock;say(cam.areaLock?'The brightness of the frame is locked':'')}else say('Holding the lever locks the brightness of an AE Area frame. Choose a frame first');break;
 case 'user':if(m&&/^USER/.test(v)){if(m.pop||m.ask)break;
   if(v=='USER1'){if(h.editing){h.move=false;m.ask={t:'Exit Edit',opts:['Save & Exit','Exit without Saving','Cancel'],i:0};m.do=()=>{const l=h.list.filter(i=>!h.marks.has(i)).map(i=>i.ref);fav.splice(0,99,...l);m={stack:[favList()]}};m.more={1:()=>{m={stack:[favList()]}}};break}
    if(!h.fav){const r=real(h.list[h.cur]);if(fav.includes(r))say('Already in Favorites');else if(fav.length>=20)say('Favorites is full (20 items)');else if(!r.path)say('This line cannot be added.');else{m.ask={t:'Add the Item to Favorites?',sub:r.n,opts:['Add','Cancel'],i:0};m.do=()=>{fav.push(r);say('Added to Favorites')}}}}
   else if(h.editing){const i=h.list[h.cur];h.marks.has(i)?h.marks.delete(i):h.marks.add(i)}break}
  if(cam.rev&&V(SW+v)!='Clip Review'&&V(SW+v)!='Rec'){say('During clip review only REC and the clip review button work');break}
  if(m)m=null;user(v);break;
 case 'rec':rec();break;
 case 'full':{const shownNow=cam.modeT>now();if(shownNow||v){cam.full=v?v=='ON':!cam.full;if(cam.full){setV(CF+'Bars','Off');cam.adj=''}cam.lock=false}cam.modeT=now()+3000;event(cam.full?'A AUTO':'M MANUAL');if(!shownNow&&!v)say('Press again within 3 seconds to change the mode');break}
 case 'afmf':cam.af=!cam.af;break;
 case 'ois':cam.ois=!cam.ois;break;
 case 'ring':cam.ring=v||(cam.ring=='FOCUS'?'ZOOM':'FOCUS');break;
 case 'ringturn':if(cam.ring=='ZOOM')zoomBy(+v);else say(cam.af?'Press AF/MF for manual focus first':'The ring now focuses');break;
 case 'tele':zoomBy(1);break;case 'wide':zoomBy(-1);break;
 case 'nd':cam.nd=v;if(V(DS+'Filter')!='On')say('To see ND on the screen, set Filter under LCD/VF, Status Display to On');break;
 case 'slot':if(cam.rec||cam.pause||cam.bk)say('Not while recording');else{cam.slot=cam.slot=='A'?'B':'A';event('SLOT SWITCHED '+cam.slot)}break;
 case 'gainsw':cam.gsw=v;if(cam.full)say('The switch does nothing in the Full Auto mode');else if(cam.lolux)say('Gain cannot be set in Lolux mode');break;
 case 'wbsw':cam.wsw=v;if(cam.full)say('The switch does nothing in the Full Auto mode');break;
 case 'awb':if(m)close();if(faw()){say('White balance is automatic (FAW)');break}if(cam.wsw=='PRST'){say('Set the WHT.BAL switch to A or B first');break}{const w=cam.wsw;cam.awb=true;event('AUTO WHITE '+w+'\nOPERATION');for(const k of ['R','B']){const q=ALL[CP+'White Paint '+k];q.v=q.d}setTimeout(()=>{cam.awb=false;event('AUTO WHITE '+w+'\nOK');draw()},1500)}break;
 case 'iris':if(cam.full){say('Set the Manual mode with FULL AUTO first');break}cam.irisA=v?v=='A':!cam.irisA;break;
 case 'irisopen':case 'irisclose':if(irA())say('Set the iris to manual with IRIS A/M first');else cam.fi=Math.max(0,Math.min(FN.length-1,cam.fi+(c=='irisopen'?-1:1)));break;
 case 'shutter':if(cam.full){say('Set the Manual mode with FULL AUTO first');break}if(cam.lolux){say('The shutter cannot be set in Lolux mode');break}if(cam.shA){cam.shA=false;cam.adj='sh'}else if(cam.adj=='sh'){cam.shA=true;cam.adj=''}else cam.adj='sh';break;
 case 'ae':if(cam.aeOn){cam.aeOn=false;cam.lock=false;cam.adj=''}else{cam.aeOn=true;cam.adj='ae'}break;
 case 'adjup':case 'adjdown':{const d=c=='adjup'?1:-1;if(cam.adj=='sh'){const [l,n]=steps();cam.shi=Math.max(-n,Math.min(l.length-1-n,cam.shi+d))}else if(cam.adj=='ae')cam.ae=Math.max(-6,Math.min(6,cam.ae+d));else{cam.vol=Math.max(0,Math.min(15,cam.vol+d));later('volT',3000)}break}
 case 'adjset':if(cam.adj)cam.adj='';else say('Nothing to confirm. Press SHUTTER or AE± first');break;
 case 'adjhold':if(cam.aeOn){cam.adj='';cam.lock=!cam.lock}else say('Press AE± first');break;
 case 'mode':need('Holding the switch at CAM/MEDIA for 1 second or longer goes to Media mode, where you see the recorded clips');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.tc=Math.floor((now()-cam.t0)*60/1000);draw()},500)}
let tick=0;
/* jump to a setting: walk down its path and put the cursor on it */
function go(path){if(!cam.on)cam.on=true;cam.tcp=null;const it=ALL[path];if(!it){m=null;draw();return}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);lastFav=false;open();
 chain.forEach((c,n)=>{const h=here();h.cur=Math.max(0,h.list.indexOf(c));if(n<chain.length-1)m.stack.push({title:bare(c.n),list:kids(c),cur:0,top:0,of:c})});draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*450;if(!m||m.pop||m.ask||cam.tcp){act(m||cam.pop||cam.areaSet?'set':'menu');return}const n=Math.floor((y-35)/37.4),h=here();if(x>100&&x<700&&n>=0&&n<10&&h.top+n<h.list.length){if(h.top+n==h.cur)act('set');else{h.cur=h.top+n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',Escape:m?'left':'close',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
