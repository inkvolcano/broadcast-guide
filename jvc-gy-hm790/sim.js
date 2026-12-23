/* Working menu of the JVC GY-HM790, GY-HM750 and GY-HM700. How the menu moves: GY-HM790 instructions pages 70, 71, 98 and 99. Camera behaviour: pages 37 to 60. Display: pages 18, 102 to 107 and 110. */
{
const $=i=>document.getElementById(i),cv=$('c'),M=/m=(\w+)/.exec(location.hash)?.[1]||'790';
const PDF='https://manuals.jvckenwood.com/download/files/'+{790:'LST1108-001A',750:'LST1190-001A',700:'LST0904-001B'}[M]+'.pdf#page=';
/* the tree for this model. Every item keeps its own value. */
const prep=(l,path)=>l.filter(i=>!i.m||i.m.includes(M)).map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,d=!o?-1:o.findIndex(x=>x[0]=='*');
 const x={...i,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p):null;return x});
const TREE=prep(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}},flip=p=>setV(p,V(p)=='On'?'Off':'On');
const CF='Camera Function>',SW=CF+'Switch Set>',FA=CF+'FULL AUTO>',LV='LCD/VF>',AS=LV+'Shooting Assist>',MK=LV+'Marker Setting>',DS=LV+'Status Display>',CP='Camera Process>',WB=CP+'White Balance>',RF='Record Set>Record Format>',RM='Record Set>Rec Mode>',AO='A/V Out>',OT='Others>',DT=CP+'Detail Adjust>',NT=CP+'Detail Adjust>Skin Color Adjust';
/* camera state that is not a menu setting. Values start as in the figures of the manual where the menu does not hold them. */
const cam={on:true,full:false,irisA:false,shOn:false,F:5.6,shi:0,gsw:'L',wsw:'PRESET',alt:false,memA:'',memB:'',nd:'OFF',rec:false,pause:false,rev:false,st:1,big:false,assist:false,accuT:0,zebra:false,skin:false,spot:0,mx:400,my:225,slot:'A',tcd:'TC',gen:'FREE',tc:0,tc0:null,ub:null,tcp:null,event:'',evT:0,awb:'',blink:false,lockR:false,ok:false,lcdoff:false};
const FN=[1.6,2,2.8,4,5.6,8,11,16];
const fav=[];
/* the record format in use. The menu only changes it when you choose [Set]. */
let live={};
const RL={'1280x720':['60p (HQ)','60p (SP)','30p (HQ)','30p (SP)','50p (HQ)','50p (SP)','25p (HQ)','25p (SP)','24p (HQ)','24p (SP)'],'1440x1080Q':['60i (HQ)','60i (SP)','50i (HQ)','50i (SP)'],'1440x1080M':M=='750'?['60i (HQ)','60i (SP)','50i (HQ)','50i (SP)']:['60i (SP)','50i (SP)'],'1920x1080':['60i (HQ)','30p (HQ)','50i (HQ)','25p (HQ)','24p (HQ)']};
const isSD=()=>/^SD/.test(V(RF+'System Definition')||'');
function formats(){const ff=ALL[RF+'File Format'],sd=isSD(),o=sd?['QuickTime','AVI']:['QuickTime','MP4'];if(ff.opts.join()!=o.join()){ff.opts=o;ff.v=0}
 const r=ALL[RF+'Frame & Bit Rate'],res=V(RF+'Camera Resolution'),l=sd?['60i']:RL[res]||RL[res+(V(RF+'File Format')=='MP4'?'M':'Q')];if(r.opts.join()!=l.join()){const k=r.opts[r.v];r.opts=l;r.v=Math.max(0,l.indexOf(k))}
 const f=ALL[RM+'Frame Rate'],rate=/^(30|25|24)p \(HQ\)/.exec(live.rate||'')?.[1],n=rate=='25'?['50','40','25','20','15','12.5','10']:['60','48','40','30','24','20','15','12','10'];if(f.base!=rate){f.base=rate;f.opts=n;f.v=f.d=n.indexOf(rate||'30')}}
const apply=()=>{formats();live={sd:isSD(),file:V(RF+'File Format'),res:isSD()?'720x480':V(RF+'Camera Resolution'),rate:V(RF+'Frame & Bit Rate')};formats();cam.shi=0;if(V(RM+'Rec Mode')=='Variable Frame'&&!vfrOK())setV(RM+'Rec Mode','Normal')};
const vfrOK=()=>live.res=='1280x720'&&/^(30|25|24)p \(HQ\)/.test(live.rate),vfr=()=>V(RM+'Rec Mode')=='Variable Frame';
/* shutter steps, table on page 41 */
const steps=()=>{const r=live.rate;return /^(50|25)/.test(r)?['1/50','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000',null,'1/6.25','1/12.5','1/25']:/^24/.test(r)?['1/48','1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000',null,'1/6','1/12','1/24']:['1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000',null,'1/7.5','1/15','1/30']};
const ladder=()=>{const s=steps(),n=s.indexOf(null);return {l:[...s.slice(n+1),...s.slice(0,n)],std:s.length-n-1}},shut=()=>{const q=ladder();return q.l[Math.max(0,Math.min(q.l.length-1,q.std+cam.shi))]};
apply();
/* m: open menu. stack holds the way back. */
let m=null,lastFav=false;
const last=t=>({n:t,back:t=='Back'?1:0,exit:t=='Exit'?1:0}),rootList=()=>({title:'Main Menu',list:[...TREE,last('Exit')],cur:0,top:0}),favList=()=>({title:'Favorites Menu',fav:true,list:[...fav.map(i=>({ref:i,n:i.n})),{n:'Edit Favorites',edit:1},last('Exit')],cur:0,top:0});
const real=i=>i.ref||i,here=()=>m&&m.stack.at(-1),kids=i=>[...i.s,...(i.path=='Record Set>Record Format'?[{n:'[Set]',setf:1}]:[]),last('Back')];
const title=i=>({'Detail Adjust':'Detail','Shading Adjust':'Shading Mode','Color Matrix Adjust':'Color Matrix'}[i.id]||bare(i.n));
const fa=k=>cam.full&&V(FA+k)!='SW Set',agc=()=>fa('Gain')||V(SW+'GAIN '+cam.gsw)=='ALC',faw=()=>fa('White Balance')||V(SW+'FAW')==cam.wsw,irA=()=>cam.full?V(FA+'Iris Control')=='Auto'||cam.irisA:cam.irisA,shA=()=>fa('Shutter')||cam.shOn&&V(CF+'Shutter')=='EEI',anyAE=()=>irA()||shA()||agc(),bars=()=>V(CF+'Bars')=='On'&&!(cam.full&&V(FA+'Bars')=='Off');
const wbt=()=>cam.wsw=='PRESET'?V(WB+(cam.alt?'Alternative Temp.':'Preset Temp.')):cam.wsw=='A'?cam.memA:cam.memB;
const grey=i=>{const p=i.path||'',is=(...l)=>l.includes(p);
 if(cam.rec&&/^(Record Set|TC\/UB|Media|Setup File Manage|Others>Reset All|Others>1394 Rec)/.test(p))return 'Not available while recording.';
 if(isSD()&&is(RF+'Camera Resolution',RF+'Frame & Bit Rate'))return 'Fixed in SD: 720 x 480 at 60i on the U model, or 720 x 576 at 50i on the E model.';
 if(!isSD()&&p==RF+'Aspect Ratio')return 'Fixed at 16:9 in HD.';
 if(p==RM+'Frame Rate'&&!vfr())return 'Only with Rec Mode at Variable Frame.';
 if(p==CF+'AE LEVEL'&&0)return '';
 if(p==SW+'SPOT METER'&&V(SW+'SKIN A./SPOT M.')!='Spot Meter')return 'Only with SKIN A./SPOT M. at Spot Meter.';
 if(p==SW+'Clip Review'&&!['LENS RET','USER1','USER2','USER3'].some(k=>V(SW+k)=='Clip Review'))return 'Only when a button has the job Clip Review.';
 if(p==CP+'Detail Adjust'&&V(CP+'Detail')=='Off')return 'Not while Detail is Off.';
 if(p==DT+'V Frequency'&&live.res!='1280x720')return 'Only at 1280x720.';
 if(p==DT+'Level'&&V(DT+'Skin Detect')!='On')return 'Only with Skin Detect on.';
 if(p==CP+'Stretch Level'&&V(CP+'Black Toe')!='Stretch')return 'Only when Black Toe is Stretch.';
 if(p==CP+'Compress Level'&&V(CP+'Black Toe')!='Compress')return 'Only when Black Toe is Compress.';
 if(p==CP+'Point Level'&&V(CP+'Black Toe')=='Normal')return 'Not while Black Toe is Normal.';
 if(p==CP+'Knee Level'&&V(CP+'Knee')!='Manual')return 'Only when Knee is Manual.';
 if(p==CP+'Sensitivity'&&V(CP+'Knee')!='Auto')return 'Only when Knee is Auto.';
 if(p.startsWith(CP+'Gamma ')&&V(CP+'Gamma')=='Off')return 'Not while Gamma is Off.';
 if(p.startsWith(WB+'White Paint')&&cam.wsw=='PRESET')return 'Only with the WHT.BAL switch on A or B.';
 if(p==WB+'Shading Adjust'&&V(WB+'Shading Mode')!='Manual')return 'Only when Shading Mode is Manual.';
 if(p==CP+'Color Matrix Adjust'&&V(CP+'Color Matrix')=='Off')return 'Not while Color Matrix is Off.';
 if(/^TC\/UB>(TC|UB) Preset$/.test(p)&&cam.gen=='REGEN')return 'Not while the TC GENE. switch is on REGEN.';
 if(/^TC\/UB>(TC Preset|UB Preset|Drop Frame)$/.test(p)&&V('TC/UB>TCG Source')=='External')return 'Not while TCG Source is External.';
 if(p=='TC/UB>Drop Frame'&&!/^(60|30)/.test(live.rate))return 'Only at 60p, 60i and 30p.';
 if(is(AS+'Top 2',AS+'Bottom 2')&&V(AS+'Zebra')=='1 Pattern')return 'Only with 2 Patterns.';
 if(p==MK+'Aspect Marker'&&/^16:9/.test(V(MK+'Aspect Ratio')))return 'Fixed at Off for 16:9.';
 if(p==DS+'Shutter Disp.'&&!/^2[45]p/.test(live.rate))return 'DEG is possible only at 24p and 25p.';
 if(p==AO+'Set Up'&&/^(50|25)/.test(live.rate))return 'Not at 50p, 50i and 25p.';
 if(p==OT+'Genlock Adjust>Analog HD H Phase'&&live.sd)return 'Not in SD.';
 if(p==OT+'Genlock Adjust>SD-SDI H Phase'&&V(AO+'HD/SD-SDI Out')!='SD-SDI')return 'Only with HD/SD-SDI Out at SD-SDI.';
 if(p==OT+'Genlock Adjust>HD-SDI H Phase'&&V(AO+'HD/SD-SDI Out')!='HD-SDI')return 'Only with HD/SD-SDI Out at HD-SDI.';
 return ''};
const shown=i=>{const r=real(i);if(i.edit||i.back||i.exit||i.setf||i.slot||r.s)return '';if(r.path=='TC/UB>TC Preset')return cam.gen=='REGEN'?'Regeneration':(cam.tc0||[0,0,0,0]).map(t2).join(':').replace(/:(\d+)$/,(drop()?'.':':')+'$1');if(r.path=='TC/UB>UB Preset')return cam.gen=='REGEN'?'Regeneration':ubt();return r.opts?r.opts[r.v]??'':''};
const t2=n=>String(n).padStart(2,'0'),drop=()=>V('TC/UB>Drop Frame')=='Drop'&&/^(60|30)/.test(live.rate),ubt=()=>(cam.ub||[10,11,12,13,14,15,0,0]).map(n=>n.toString(16).toUpperCase()).join('').replace(/(..)(?=.)/g,'$1 ');

/* ---------- picture ---------- */
/* how much lighter or darker the drawn picture gets, in stops, counted from F5.6, shutter off, 0dB and no ND filter */
function exposure(){const g=parseFloat(V(SW+'GAIN '+cam.gsw))||0,ae=V(CF+'AE LEVEL');
 return anyAE()?(+ae||0)*.6:{OFF:0,'1/4':-2,'1/16':-4}[cam.nd]+2*Math.log2(5.6/cam.F)+g/6+(cam.shOn&&V(CF+'Shutter')=='Step'?Math.log2(parseFloat(ladder().l[ladder().std].slice(2))/parseFloat(shut().slice(2))):0)}
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},event=t=>{cam.event=t;later('evT',3000)};
const rate=()=>(live.rate||'').replace(/ \((\w+)\)/,' $1');
const modeText=()=>{const s={'Pre Rec':'P','Clip Continuous':'C'}[V(RM+'Rec Mode')]||'';return !cam.on?'POFF':cam.rev?'REVIEW':(cam.rec?'REC':'STBY')+s};
const CAMINFO=()=>[['SETUP FILE','SCENE'],['','[ SCENE ]'],['ZEBRA1',V(AS+'Bottom 1')+'~'+V(AS+'Top 1')],['ZEBRA2',V(AS+'Zebra')=='1 Pattern'?'---':V(AS+'Bottom 2')+'~'+V(AS+'Top 2')],['AUDIO',[['CH1'],['M',1],['  CH2'],['M',1]]],['FORMAT',live.file],['MEDIA',[['A',cam.slot=='A'?2:1],['125min']]],['',[['B',cam.slot=='B'?2:1],['123min']]]];
const fnName=v=>(v||'').toUpperCase(),SWASSIGN=()=>[['FAW',fnName(V(SW+'FAW'))],['GAIN [ L / M / H ]',['L','M','H'].map(k=>V(SW+'GAIN '+k)).join(' / ')],...[1,2,3].map(n=>['USER '+n,fnName(V(SW+'USER'+n))]),['RET',fnName(V(SW+'LENS RET'))],['SKIN/SPOT',fnName(V(SW+'SKIN A./SPOT M.'))],['AE LEVEL',V(SW+'AE LEVEL')=='Disable'?'DISABLE':V(SW+'AE LEVEL')]];
const DATE=()=>{const s={MDY:'Jan 2. 2009',DMY:'2. Jan 2009',YMD:'2009 Jan 2.'}[V(DS+'Date Style')];return s+' '+(V(DS+'Time Style')=='24hour'?'01:23:45':'01:23:45AM')};
function view(){
 const T=now(),fr=cam.tc%60,sc=Math.floor(cam.tc/60),d0=cam.tc0||[0,0,0,0],on=k=>V(DS+k)=='On',ub=cam.tcd=='UB',st=cam.st,mk=/^16:9/.test(V(MK+'Aspect Ratio'))?'Off':V(MK+'Aspect Marker'),sm=V(CF+'Shutter'),ic=V(DS+'F.No/Iris Indicator'),g=V(SW+'GAIN '+cam.gsw),fm=V(MK+'Safety Zone'),bt=V(CP+'Black Toe'),cg=V(CP+'Color Gain'),ae=V(CF+'AE LEVEL'),sp=V(SW+'SPOT METER'),tt=wbt();
 const mx=['MAX 123%',618,225,'g'],mn=['MIN 45%',300,390,'y'],bi=V(DS+'Battery Info'),ii=irA();
 const o={off:!cam.on,st,big:cam.big&&V(LV+'LCD + VF')=='On',vfoff:V(LV+'LCD + VF')=='Off'||cam.vfonly===false,lcdoff:cam.lcdoff,vfbw:/^B/.test(V(LV+'VF Display')),bars:bars(),ev:exposure(),zebra:cam.zebra&&!bars()?V(AS+'Zebra')=='2 Patterns'?2:1:0,assist:cam.assist?{Blue:'#3f7dff',Red:'#ff3a3a',Green:'#38e05a'}[V(AS+'Color')]:null,skin:cam.skin,
  marker:!cam.rev?{safe:parseFloat(fm)||0,centre:V(MK+'Center Mark')=='On',ar:V(MK+'Aspect Ratio').replace('16:9 (+4:3)','16:9'),am:mk}:null,
  rec:cam.rec,pause:cam.pause,modeText:modeText(),slot:cam.slot,media:on('Media Remain'),meter:on('Audio Meter')?vfr()?'x':1:0,battery:bi=='Voltage'?'12.3V':bi=='Time'?'200min':'30%',ok:cam.ok&&cam.rec,
  fmt:on('Video Format')?[live.res,rate()]:null,vfr:vfr()?V(RM+'Frame Rate')+'/'+parseInt(live.rate)+' fps':'',ub,drop:drop(),genText:V('TC/UB>TCG Source')=='External'?'EXT':{FREE:'FREE',REC:'RECR',REGEN:'REGN'}[cam.gen],
  tc:on('TC/UB')?ub?ubt():`${t2(d0[0])}:${t2(d0[1])}:${t2((d0[2]+sc)%60)}${drop()?'.':':'}${t2(Math.min(59,fr)%30)}`:'',
  spot:cam.spot&&!m?{'Max&Min':[mx,mn],Max:[mx],Min:[mn],Manual:[['',cam.mx,cam.my,cam.spot==3?'r':'g']]}[sp]:null,
  fn:cam.accuT>T?'ACCU-FOCUS':cam.assist?'FOCUS':cam.skin?'SKIN AREA':'',sdtl:V(DT+'Skin Detect')=='On'||cam.skin,black:bt=='Stretch'?'B +'+V(CP+'Stretch Level').slice(-1):bt=='Compress'?'B -'+V(CP+'Compress Level').slice(-1):'',
  wb:faw()?'FAW':(cam.wsw=='PRESET'?'P':cam.wsw)+'<'+(tt||'')+'>',nd:on('Filter')?cam.nd=='OFF'?'':'ND'+cam.nd:'',
  shut:fa('Shutter')||fa('Gain')?'FAS':!cam.shOn?'':sm=='EEI'?'EEI':sm=='Variable'?'':V(DS+'Shutter Disp.')=='DEG'&&/^2[45]/.test(live.rate)?Math.round(360*parseInt(live.rate)/parseFloat(shut().slice(2)))+'°':shut(),
  gain:fa('Gain')?'':g=='0dB'?'':g,ae:anyAE()&&ae!='Normal'?'AE'+ae:'',iris:ic=='Off'?'':ii?'':'F'+cam.F,irisMark:'',
  event:cam.evT>T?cam.event:'',awb:cam.awb,mono:cg=='Off',sat:cg=='Min'?-10:cg=='Max'?0:+cg||0,tcp:cam.tcp&&{...cam.tcp,drop:drop()}};
 if(st==2){o.rows=CAMINFO();o.date=DATE()}if(st==3){o.rows=SWASSIGN();o.date=DATE()}
 if(m&&cam.on){const h=here(),list=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-9,0);const r=self(list[h.cur]),addOK=r.path&&!h.fav&&!fav.includes(r)&&fav.length<20;
  o.menu={title:h.editing?'Favorites Menu Edit':h.title,fav:h.fav,edit:h.editing,n:list.length,top:h.top,cur:h.cur-h.top,rows:m.format?[]:list.slice(h.top,h.top+10).map(i=>{const r=real(i),gr=r.path&&!!grey(r);return [i.ref&&r.id?r.id+(r.s?'...':''):i.n,h.editing?'':shown(i),gr,!h.fav&&!h.editing&&r.d_,h.editing?h.marks.has(i):undefined,i.slot]}),format:m.format,msg:m.msg,
   guide:m.msg?[]:m.format||m.ask?[['▲▼','Select'],['●','Set']]:cam.tcp?[['USER2','Reset'],['◀▶','Select'],['▲▼','Adjust'],['●','Set']]:m.pop?[['▲▼','Adjust'],['●','Set'],['◀','Cancel']]:h.editing?[['USER1','Exit'],['USER2','✗ Delete Mark'],['▲▼','Select'],['●','Move']]:h.format?[['▲▼','Select'],['●▶','Enter'],['◀','Back']]:[['STATUS',h.fav?'Main':'Favorites'],['USER1','Add',!addOK],['▲▼','Select'],['●▶','Enter'],...(m.stack.length>1?[['◀','Back']]:[])],pop:m.pop&&{opts:m.pop.opts,i:m.pop.i,old:m.pop.old},ask:m.ask}}
 return o}
const self=i=>real(i);
/* d is used for the factory value here, so the mark for an indented line moves to d_ */
(function mark(l,src){l.forEach((i,n)=>{const s=src.filter(x=>!x.m||x.m.includes(M))[n];i.d_=!!s.d;if(i.s)mark(i.s,s.s)})})(TREE,MENU);
const g=cv.getContext('2d');
function draw(){formats();const st=view(),lcd={...st};drawScreen(g,800,450,lcd);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
let sayT='';const say=t=>{sayT=t};

/* ---------- explanation under the screen ---------- */
let lastTip='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'';const pg=(p,n='')=>[...new Set([p].flat().map(q=>pageOf(q,M,n)))].map(p=>` <a href="${PDF+(p+4)}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
 if(cam.tcp)h=`<b>${cam.tcp.ub?'UB Preset':'TC Preset'}</b><p>Left and right choose a digit, up and down change it. Set confirms, USER2 puts everything at zero, CANCEL leaves it unchanged.</p><p>${pg(cam.tcp.ub?[50,51]:[50])}</p>`;
 else if(!m){const S=[['Shooting, status 0','Only what matters while you shoot.'],['Shooting, status 1','Everything: format, cards, battery, sound level and time code.'],['Status 2, camera information','The file, zebra, sound and card settings.'],['Status 3, switch assignment','Which job each button and switch has.'],['Shooting, status 4','Only warnings and the spot meter.']][cam.st];
  h=`<b>${!cam.on?'Camera off':cam.big?'Enlarged status on the monitor':S[0]}</b><p>${!cam.on?'Turn POWER to ON to start.':(cam.big?'Large readings on the monitor. The viewfinder keeps the picture.':S[1])+' STATUS goes to the next screen, MENU opens the menu. The readings are the examples printed in the manual, not live values. The picture is our own drawing.'}</p><p>${pg(!cam.on?12:cam.big?[19,110]:cam.st==1?[18,104]:cam.st==2?106:cam.st>2?107:[18,102])}</p>`}
 else{const hh=here(),i=hh.list[hh.cur],r=self(i);
  if(m.format)h=`<b>Media › Format Media › Slot ${m.format}</b><p>Format erases everything on the card. The amounts are the ones in the manual's figure.</p><p>${pg(33)}</p>`;
  else if(i.slot)h=`<b>Media › Format Media › Slot ${i.slot}</b><p>Choose the card to erase.</p><p>${pg(33)}</p>`;
  else if(i.back)h=`<b>Back</b><p>Returns to the list before this one.</p><p>${pg(70)}</p>`;else if(i.exit)h=`<b>Exit</b><p>Closes the menu.</p><p>${pg(74)}</p>`;
  else if(i.setf)h=`<b>[Set]</b><p>Switches the camera to the format you chose above. "Please Wait" shows while it changes.</p><p>${pg(75)}</p>`;
  else if(i.edit||hh.editing)h=`<b>Edit Favorites</b><p>${hh.editing?'USER2 marks a line to delete it. Set picks a line up, so that up and down move it. USER1 leaves this screen.':fav.length?'Changes the order or removes items.':'Your own menu is still empty. In the Main Menu, select a setting and press USER1 to add it.'}</p><p>${pg([98,99])}</p>`;
  else{const gr=grey(r);h=`<b>${r.path.split('>').join(' › ')}</b><p>${r.what}</p>${gr?`<p>${gr}</p>`:r.w?`<p>${r.w}</p>`:''}${r.opts?.length>1&&r.d>=0&&!/Frame (&|Rate)/.test(r.n)?`<p>Factory setting: ${r.o.split('|')[r.d].slice(1)}</p>`:''}<p>${pg(r.p,bare(r.n))}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=lastTip){$('tip').innerHTML=h;lastTip=h}}

/* ---------- switches ---------- */
const SWS=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['FULL AUTO',['ON','OFF'],()=>cam.full?'ON':'OFF','full'],['Iris switch (lens)',['A','M'],()=>cam.irisA?'A':'M','irissw'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['WHT.BAL',['B','A','PRESET'],()=>cam.wsw,'wbsw'],['ND FILTER',['1/16','1/4','OFF'],()=>cam.nd,'nd'],['TC DISPLAY',['TC','UB'],()=>cam.tcd,'tcd'],['TC GENE.',['FREE','REC','REGEN'],()=>cam.gen,'gen'],['REC lock (handle)',['Lock','Off'],()=>cam.lockR?'Lock':'Off','lock']];
$('sws').innerHTML=SWS.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SWS.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- actions ---------- */
const open=()=>{m={stack:[lastFav?favList():rootList()]}},close=()=>{m=null;cam.tcp=null},back=()=>{if(m.stack.length>1)m.stack.pop();else close()};
const flash=t=>{m.msg=t;const q=m;setTimeout(()=>{if(q){q.msg=null;draw()}},1000)};
const enter=i=>{const r=self(i);if(i.back){back();return}if(i.exit){close();return}
 if(i.setf){apply();flash('Please Wait');return}
 if(i.slot){m.format=i.slot;m.ask={opts:['Format','Cancel'],i:1};m.do=()=>{m.format=null;flash('Complete')};return}
 if(i.edit){if(!fav.length){say('No items yet');return}m.stack.push({title:'Favorites Menu Edit',editing:true,list:fav.map(x=>({ref:x,n:x.n})),cur:0,top:0,marks:new Set});return}
 const gr=r.path&&grey(r);if(gr){say(gr);return}
 if(r.s){m.stack.push({title:title(r),list:kids(r),cur:0,top:0,of:r});return}
 if(r.path=='TC/UB>TC Preset'){cam.tcp={v:[...(cam.tc0||[0,0,0,0])],i:0};return}
 if(r.path=='TC/UB>UB Preset'){cam.tcp={ub:1,v:[...(cam.ub||[10,11,12,13,14,15,0,0])],i:0};return}
 if(r.opts){m.pop={opts:r.opts,i:Math.max(0,r.v),old:r.v,item:r};return}
 if(r.a=='card'){m.stack.push({title:'Format Media',format:1,list:[...['A','B'].map(q=>({n:'Format Slot '+q,slot:q})),last('Back')],cur:0,top:0,of:r});return}
 if(r.ask){m.ask={t:bare(r.n),opts:r.ask,i:1};m.do=()=>{if(r.a=='reset'){const all=r.path=='Others>Reset All',sc=all?'':r.up.path+'>';for(const p in ALL)if(p.startsWith(sc)&&ALL[p].opts&&!/Time Zone$|Frame Rate$/.test(p)){const q=ALL[p];if(p==RF+'Frame & Bit Rate'){q.opts=RL['1920x1080']}if(p==RF+'File Format')q.opts=['QuickTime','MP4'];q.v=q.d}apply()}flash('Complete')};return}
 if(r.a=='file'){say('On the camera you now choose Scene File or Picture File, and a place in the camera (CAM1 to CAM4) or on a card (EXT1 to EXT8). It is explained here, not acted out.');return}
 if(r.a=='none'){say('This example card does not need it.');return}
 if(r.a=='text'){say('On the camera this opens a screen of its own. It is explained here, not copied.');return}
 say('For information only.')};
const need=t=>say(t+'. This is explained here, not acted out.');
/* what a user button does, page 79 */
function user(f){let q;switch(f){
 case 'Bars':if(cam.full&&V(FA+'Bars')=='Off'){say('Full Auto keeps the colour bars off');break}flip(CF+'Bars');break;
 case 'Load File':need('Opens the list of stored files');break;
 case 'Preset Temp.':q=ALL[WB+'Preset Temp.'];q.v=1-q.v;break;
 case 'Clip Review':if(cam.rec||cam.pause){say('Works only in standby');break}cam.rev=!cam.rev;if(cam.rev&&V(SW+'Clip Review')!='CLIP')setTimeout(()=>{cam.rev=false;draw()},5000);break;
 case 'Focus Assist':focus();break;
 case 'OK Mark':if(!cam.rec){say('Works while you record');break}cam.ok=!cam.ok;event(cam.ok?'OK MARK ADDED':'OK MARK DELETED');break;
 case 'Return':need('Shows the picture that comes in from another device, as long as you hold the button');break;
 case 'None':case undefined:say('No function is assigned to this button');break;
 default:if(q=/^B\.(Stretch|Compress)(\d)/.exec(f)){const k=q[1],l='Level '+q[2],on=V(CP+'Black Toe')==k&&V(CP+k+' Level')==l;if(on){setV(CP+'Black Toe','Normal');event('BLACK NORMAL')}else{setV(CP+'Black Toe',k);setV(CP+k+' Level',l);event('BLACK '+k.toUpperCase()+' '+q[2])}}}}
function focus(){cam.assist=!cam.assist;event('FOCUS ASSIST '+(cam.assist?'ON':'OFF'));if(cam.assist&&V(AS+'Focus Assist')=='ACCU-Focus'&&!cam.rec)later('accuT',10000);else cam.accuT=0}
function rec(from){if(from=='top'&&cam.lockR){event('REC SWITCH LOCKED');return}if(cam.tcp)cam.tcp=null;const cc=V(RM+'Rec Mode')=='Clip Continuous';cam.rec=!cam.rec;cam.pause=!cam.rec&&cc;cam.rev=false;cam.accuT=0;if(cam.rec){m=null;cam.ok=false;cam.t0=now()-cam.tc*1000/60}}
function act(a){sayT='';
 let [c,v]=a.split(/:(.*)/);
 if(!cam.on&&c!='power'){draw();return}
 if(m?.msg){m.msg=null}
 const h=here();
 if(cam.tcp&&/^(left|right|up|down|set|cancel|menu|user)$/.test(c)){const q=cam.tcp,max=q.ub?Array(8).fill(15):[23,59,59,29],n=q.v.length;
  if(c=='left'||c=='right')q.i=(q.i+(c=='left'?n-1:1))%n;else if(c=='up'||c=='down')q.v[q.i]=(q.v[q.i]+(c=='up'?1:max[q.i]))%(max[q.i]+1);
  else if(c=='user'){if(v=='2'){q.v=q.v.map(()=>0);q.i=0}}else{if(c=='set'){if(q.ub)cam.ub=q.v;else{cam.tc0=q.v;cam.tc=0;cam.t0=now()}}cam.tcp=null}draw();return}
 const move=cam.spot==3&&!m;
 switch(c){
 case 'power':cam.on=v=='ON';if(!cam.on){close();cam.rec=cam.pause=cam.rev=cam.assist=cam.skin=false;cam.spot=0;cam.big=false;setV(CF+'Bars','Off')}break;
 case 'close':close();cam.big=false;break;
 case 'menu':if(m)close();else{cam.big=false;open()}break;
 case 'status':if(m){if(!m.pop&&!m.ask&&!m.format&&!h.editing){lastFav=!m.stack[0].fav;m={stack:[lastFav?favList():rootList()]}}}else if(cam.big)say('The enlarged display has one screen. DISPLAY leaves it');else cam.st=(cam.st+1)%5;break;
 case 'display':if(m)break;if(V(LV+'LCD + VF')!='On'){say('The enlarged display needs LCD + VF at On');break}cam.big=!cam.big;break;
 case 'displayhold':if(V(LV+'LCD + VF')=='On'){cam.lcdoff=!cam.lcdoff;say(cam.lcdoff?'The monitor is off. The viewfinder stays on':'The monitor is on again')}else say('The picture moves between the monitor and the viewfinder');break;
 case 'tcdirect':if(m)say('Close the menu first');else if(cam.gen=='REGEN')say('Not possible while TC GENE. is on REGEN');else if(V('TC/UB>TCG Source')=='External')say('Not possible while TCG Source is External');else if(cam.tcd!='TC')say('Set TC DISPLAY to TC first');else cam.tcp={v:[...(cam.tc0||[0,0,0,0])],i:0};break;
 case 'cancel':if(!m){if(cam.rev)cam.rev=false;else if(cam.pause){cam.pause=false;say('The clip is closed')}}else if(m.pop)m.pop=null;else if(m.ask){m.ask=m.more=null;m.format=null}else back();break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(move){cam.my=Math.max(30,Math.min(420,cam.my+d*30));break}if(!m){
   if(shA())say('The shutter is automatic');else if(!cam.shOn)say('Press Set first to switch the shutter on');else if(V(CF+'Shutter')=='Variable')need('The shutter now moves in fine steps');else{const q=ladder();cam.shi=Math.max(-q.std,Math.min(q.l.length-1-q.std,cam.shi-d));event('SHUTTER '+shut())}break}
  if(m.ask){m.ask.i=Math.max(0,Math.min(m.ask.opts.length-1,m.ask.i+d));break}if(m.pop){m.pop.i=(m.pop.i+d+m.pop.opts.length)%m.pop.opts.length;break}
  if(h.move){const j=h.cur+d;if(j>=0&&j<h.list.length){const t=h.list[h.cur];h.list[h.cur]=h.list[j];h.list[j]=t;h.cur=j}break}h.cur=(h.cur+d+h.list.length)%h.list.length;break}
 case 'left':case 'right':if(move){cam.mx=Math.max(40,Math.min(760,cam.mx+(c=='left'?-40:40)));break}if(!m){const w=V(SW+'AE LEVEL'),i=w=='AE LEVEL/VFR'&&vfr()?ALL[RM+'Frame Rate']:ALL[CF+'AE LEVEL'];
   if(w=='Disable'){say('AE LEVEL under Switch Set is at Disable');break}if(cam.rec&&i.n=='Frame Rate'){say('Not while recording');break}i.v=Math.max(0,Math.min(i.opts.length-1,i.v+(c=='left'?1:-1)));event(i.n=='Frame Rate'?'FRAME RATE '+i.opts[i.v]+'/'+parseInt(live.rate)+' fps':'AE LEVEL '+i.opts[i.v].toUpperCase());if(i.n!='Frame Rate'&&!anyAE())say('It works only when iris, gain or shutter is automatic');break}
  if(m.ask)break;if(m.pop){if(c=='left')m.pop=null;break}if(c=='left'){if(!h.editing)back()}else if(h.editing)h.move=!h.move;else enter(h.list[h.cur]);break;
 case 'set':if(move){cam.spot=1;break}if(!m){if(fa('Shutter')){say('The shutter is automatic while FULL AUTO is on');break}cam.shOn=!cam.shOn;cam.shi=0;event(cam.shOn?V(CF+'Shutter')=='Step'?'SHUTTER '+shut():'':'SHUTTER OFF '+shut());break}
  if(m.ask){const f=m.ask.i==0?m.do:m.more?.[m.ask.i];m.ask=m.more=null;const q=m.format;f?.();if(q&&m)m.format=null;break}
  if(m.pop){m.pop.item.v=m.pop.i;const p=m.pop.item.path;m.pop=null;const lim=(a,b,up)=>{const A=ALL[AS+a],B=ALL[AS+b],n=x=>x=='Over'?105:parseInt(x);if(n(A.opts[A.v])<=n(B.opts[B.v])){if(up)B.v=Math.min(B.opts.length-1,B.opts.indexOf(n(A.opts[A.v])-5+'%'));else A.v=n(B.opts[B.v])>=100?0:A.opts.indexOf(n(B.opts[B.v])+5+'%')}};
   if(/Top 1$/.test(p))lim('Top 1','Bottom 1',1);if(/Bottom 1$/.test(p))lim('Top 1','Bottom 1');if(/Top 2$/.test(p))lim('Top 2','Bottom 2',1);if(/Bottom 2$/.test(p))lim('Top 2','Bottom 2');
   if(p==RM+'Rec Mode'&&vfr()&&!vfrOK()){ALL[p].v=0;say('Variable Frame needs 1280x720 with 30p (HQ), 25p (HQ) or 24p (HQ)')}if(p.startsWith(RF))say('Choose [Set] at the bottom to use the new format');if(p==SW+'SKIN A./SPOT M.'){cam.spot=0;cam.skin=false}break}
  if(h.editing){h.move=!h.move;break}enter(h.list[h.cur]);break;
 case 'user':if(!m){user(V(SW+'USER'+v));break}if(m.pop||m.ask)break;
  if(v=='1'){if(h.editing){h.move=false;m.ask={t:'Exit Edit',opts:['Save & Exit','Exit without Saving','Cancel'],i:0};m.do=()=>{const l=h.list.filter(i=>!h.marks.has(i)).map(i=>i.ref);fav.splice(0,99,...l);m={stack:[favList()]}};m.more={1:()=>{m={stack:[favList()]}}};break}
   if(!h.fav){const r=self(h.list[h.cur]);if(fav.includes(r))say('Already in Favorites');else if(fav.length>=20)say('Favorites is full (20 items)');else if(!r.path)say('This line cannot be added.');else{m.ask={sub:r.id||bare(r.n),opts:['Add','Cancel'],i:0};m.do=()=>{fav.push(r);say('Added to Favorites')}}}}
  else if(v=='2'&&h.editing){const i=h.list[h.cur];h.marks.has(i)?h.marks.delete(i):h.marks.add(i)}break;
 case 'ret':if(m)close();user(V(SW+'LENS RET'));break;
 case 'assist':close();focus();break;
 case 'rec':rec(v);break;
 case 'zebra':cam.zebra=v?v=='ON':!cam.zebra;event('ZEBRA '+(cam.zebra?'ON':'OFF'));break;
 case 'skin':close();if(V(SW+'SKIN A./SPOT M.')=='Skin Area')cam.skin=!cam.skin;else{const man=V(SW+'SPOT METER')=='Manual';cam.spot=man?[2,0,3,2][[0,1,2,3].indexOf(cam.spot)]:(cam.spot+1)%3;if(man&&!cam.spot&&!cam.sel0)cam.sel0=1;else if(man&&cam.spot==2&&cam.sel0==1){cam.spot=3;cam.sel0=0}event('SPOT METER '+(man?['OFF','FIXED','FIXED','SELECT']:['OFF','ON','FIXED'])[cam.spot])}break;
 case 'awb':close();if(faw()){say('White balance is automatic (FAW)');break}if(cam.wsw=='PRESET'){if(M=='700'){say('On PRESET the menu item Preset Temp. sets 3200K or 5600K');break}cam.alt=!cam.alt;event('WHITE BAL PRESET <'+wbt()+'>')}else{const w=cam.wsw;cam.awb=w;event('AUTO WHITE '+w+' OPERATION');setTimeout(()=>{cam.awb='';cam['mem'+w]='3200K';if(V(WB+'Clear Paint After AWB')=='On')for(const k of ['R','B']){const q=ALL[WB+'White Paint '+k];q.v=q.d}event('AUTO WHITE '+w+' OK <3200K>');draw()},1500)}break;
 case 'full':cam.full=v?v=='ON':!cam.full;event('FULL AUTO '+(cam.full?'ON':'OFF'));break;
 case 'nd':cam.nd=v;event('FILTER '+(v=='OFF'?'OFF':v+'ND'));break;
 case 'slot':if(cam.rec||cam.pause)say('Not while recording');else{cam.slot=cam.slot=='A'?'B':'A';event('SLOT SWITCHED '+cam.slot)}break;
 case 'lock':cam.lockR=v=='Lock';event('REC SWITCH '+(cam.lockR?'LOCKED':'UNLOCKED'));break;
 case 'gainsw':cam.gsw=v;if(fa('Gain'))say('The switch does nothing while FULL AUTO is on');else event('GAIN '+V(SW+'GAIN '+v));break;
 case 'wbsw':cam.wsw=v;if(fa('White Balance'))say('The switch does nothing while FULL AUTO is on');else event('WHITE BAL '+(faw()?'FAW':v+(wbt()?' <'+wbt()+'>':'')));break;
 case 'irissw':cam.irisA=v?v=='A':!cam.irisA;break;
 case 'irisbtn':if(irA())say('Iris is already automatic');else{cam.F=5.6;say('The iris is automatic as long as you hold the button')}break;
 case 'irisopen':case 'irisclose':if(irA())say('Set the iris switch on the lens to M first');else{const i=FN.indexOf(cam.F);cam.F=FN[Math.max(0,Math.min(FN.length-1,i+(c=='irisopen'?-1:1)))];if(V(DS+'F.No/Iris Indicator')=='Off')say('The iris moved to F'+cam.F+'. Switch on F.No/Iris Indicator to see it on the screen')}break;
 case 'tcd':cam.tcd=v;break;case 'gen':cam.gen=v;break;
 case 'mode':need('Goes to Media mode, where you see the recorded clips');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.tc=Math.floor((now()-cam.t0)*60/1000);draw()},500)}
let tick=0;
/* jump to a setting: walk down its path and put the cursor on it */
function go(path){if(!cam.on)cam.on=true;cam.tcp=null;cam.big=false;const it=ALL[path];if(!it){m=null;draw();return}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);m={stack:[rootList()]};lastFav=false;
 chain.forEach((c,n)=>{const h=here();h.cur=Math.max(0,h.list.indexOf(c));if(n<chain.length-1)m.stack.push({title:title(c),list:kids(c),cur:0,top:0,of:c})});draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*450;if(!m||m.pop||m.ask){act(m||cam.tcp?'set':'menu');return}const n=Math.floor((y-35)/37.4),h=here();if(x>100&&x<700&&n>=0&&n<10&&h.top+n<h.list.length){if(h.top+n==h.cur)act('set');else{h.cur=h.top+n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',Escape:'cancel',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
