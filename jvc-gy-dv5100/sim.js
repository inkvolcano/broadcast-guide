/* Working menu of the JVC GY-DV5100. How the menu moves: JVC's instructions LWT0230-001A-H, page 72. Files: 73. Clock: 44. Time code: 69. Header: 58 and 59.
   Buttons and switches: pages 10 to 20. Status screens and messages: 21 to 28. White balance: 50. Playback: 61 to 63. Shutter: 90. FULL AUTO: 93. */
{
const $=i=>document.getElementById(i),cv=$('c');
const PDF='https://manuals.jvckenwood.com/download/files/LWT0230-001A-H.pdf#page=';
const prep=(l,path,up)=>l.map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,x={...i,up,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),d0:o?Math.max(0,o.findIndex(v=>v[0]=='*')):-1};x.v=x.d0;x.s=i.s?prep(i.s,p,x):null;return x});
const TREE=prep(MENU,[],null),ALL={};(function walk(l){for(const i of l){ALL[i.path]=i;if(i.s)walk(i.s)}})(TREE);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}};
const CO='CAMERA OPERATION>',CP='CAMERA PROCESS>',AP=CP+'ADVANCED PROCESS>',SK=AP+'SKIN COLOR ADJUST>',AU='AUDIO/VIDEO>',LV='LCD/VF>',TC='TC/UB/CLOCK>',TD=TC+'TIME/DATE>',HR=TC+'HEADER REC>',OT='OTHERS>',FM='FILE MANAGE>';
const cam={on:true,vtr:false,tape:true,mode:'STBY',full:false,zebra:false,skin:false,accu:false,lolux:false,out:'OFF',iris:'NORMAL',blk:'NORMAL',irisA:true,F:5.6,gsw:'L',wsw:'PRST',nd:'1',shOn:false,shi:7,shT:0,tcd:'TC',gen:'FREE',tcg:[0,0,0,0],ub:[0,0,0,0,0,0,0,0],htc:[0,0,0,0],hub:[0,0,0,0,0,0,0,0],clk:[1,23],date:[1,2,3],st:1,disp:0,lcdoff:false,event:'',evT:0,awb:null,bright:0,brT:0,asel:{1:'AUTO',2:'AUTO'},memA:'',memB:'',n:0,t0:0};
const FN=[2,2.8,4,5.6,8,11,16],SH=['1/7.5','1/15','1/30','1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'];
const drop=()=>V(TC+'DROP/NON DROP')=='DROP',variable=()=>V(CO+'SHUTTER')=='VARIABLE',shTxt=()=>variable()?'V. SHUTTER 1/60.1':'SHUTTER '+SH[cam.shi];
const gain=()=>cam.lolux?'LOLUX':cam.full?'ALC':V(CO+'GAIN '+cam.gsw),faw=()=>cam.full||V(CO+'FAW')==({PRST:'PRESET'}[cam.wsw]||cam.wsw),bars=()=>cam.out=='BARS'&&!cam.full&&!cam.vtr;
const dateRec=()=>V(TD+'DISPLAY')=='ON'&&V(TD+'DATE REC')!='OFF',letter=()=>V(CO+'ASPECT RATIO')=='LETTER'&&!dateRec(),squeeze=()=>V(CO+'ASPECT RATIO')=='SQUEEZE';
/* why a line is fixed or skipped. show: what stands there */
const NO='- - -';
function fix(i){const p=i.path,is=(...l)=>l.includes(p);
 if(cam.mode=='REC'&&p==TD+'DATE REC'&&V(TD+'DISPLAY')=='ON')return {why:'Not while you record.'};
 
 if(is(CP+'DETAIL',CP+'DTL.V/H BALANCE',CP+'DTL.FREQUENCY',AP+'FLARE<MASTER>',AP+'FLARE<R>',AP+'FLARE<B>')&&cam.lolux)return {show:'FIX',why:'Fixed while LOLUX is on.'};
 if(is(AP+'COLOR MATRIX',AP+'GAMMA')&&V(AP+'CINE MODE')=='ON')return {show:'FIX',why:'Fixed while CINE MODE is ON.'};
 if(p==SK+'SKIN COLOR RANGE'&&V(SK+'SKIN COLOR DET.')!='EXECUTE')return {why:'Only while SKIN COLOR DET. is at EXECUTE.'};
 if(p==AU+'AUDIO SELECT'&&!cam.vtr)return {why:'You can only set it in VTR mode.'};
 if(p==LV+'CENTER MARK'&&V(LV+'SAFETY ZONE')=='OFF')return {show:NO,why:'Only while SAFETY ZONE is on.'};
 if(/TIME\/DATE>(DISPLAY |DATE|TIME STYLE|SEC)/.test(p)&&V(TD+'DISPLAY')=='OFF')return {show:NO,why:'Only while DISPLAY is ON.'};
 return null}

/* ---------- pages of the menu ---------- */
let m=null; /* {of: open section or null, pg, cur, ed} */
const lay=of=>cam.vtr&&VTR[key(of)]||PAGES[key(of)];
const kids=(of,pg)=>{const L=lay(of);return L?L.l[pg].split(',').map(k=>k&&of.s.find(i=>key(i)==k)):of.s};
const two=n=>String(n).padStart(2,'0'),hex=n=>n.toString(16).toUpperCase();
/* lines made of digits: value groups, separators, highest value */
const DIG={tc:()=>({a:cam.tcg,k:'tcg',f:two,sep:[':',':',drop()?'.':':'],max:[23,59,59,29]}),ub:()=>({a:cam.ub,k:'ub',f:hex,sep:['',' ','',' ','',' ',''],max:Array(8).fill(15)}),htc:()=>({...DIG.tc(),a:cam.htc,k:'htc'}),hub:()=>({...DIG.ub(),a:cam.hub,k:'hub'}),date:()=>({a:cam.date,f:two,sep:['/','/'],max:[12,31,99],min:[1,1,0]}),time:()=>({a:cam.clk,f:two,sep:[':'],max:[23,59]})};
function rows(){const of=m.of,out=[],ed=m.ed,line=i=>{const f=fix(i),r={i,t:(i.sc||i.n)+(i.s?'..':'')};if(f)r.fx=f;
  if(DIG[i.a]){const q=DIG[i.a]();r.v='x';r.dig=(ed?.a&&ed.it==i?ed.a:q.a).map(q.f);r.sep=q.sep}else if(i.a=='info'){r.v=i.val;r.no=1}else if(!i.s)r.v=f?.show??(i.a=='do'?'CANCEL':V(i.path));
  if(ed&&ed.it==i){if(ed.k=='val'){r.v=ed.v;r.ed=1}if(ed.k=='dig')r.di=ed.i}
  out.push(r);if(/tc$|ub$/.test(i.a||'')){const e=ed&&ed.it==i&&ed.k=='ex';out.push({ex:i,t:'',v:e?ed.x:'EXECUTE',ed:e,no:1})}};
 if(!of){TREE.forEach(i=>{if(!(cam.vtr&&i.cam))line(i)});out.push({exit:1,t:'EXIT'});return out}
 const L=lay(of),back={back:1,t:'PAGE BACK'};let done=0;
 for(const i of kids(of,m.pg)){if(!i){done=1;out.push(back,null)}else line(i)}
 if(L&&m.pg<L.l.length-1)out.push({next:1,t:'NEXT PAGE'});if(!done)out.push(back);return out}
const can=r=>r&&!r.no&&!r.fx,title=()=>`--- ${m.of?lay(m.of)?.t[m.pg]||key(m.of):'MENU'} ---`;
const open=(of,pg,at)=>{m={of,pg:pg||0,cur:0,ed:null};const r=rows();m.cur=at?Math.max(0,r.findIndex(x=>x&&x.i==at)):Math.max(0,r.findIndex(can))};
const goBack=()=>{const of=m.of;if(m.pg)open(of,m.pg-1);else open(of.up,0,of)};
const move=d=>{const r=rows();for(let n=m.cur+d;n>=0&&n<r.length;n+=d)if(can(r[n])){m.cur=n;return}};

/* ---------- messages ---------- */
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},event=t=>{cam.event=t;later('evT',3000)};
let sayT='',msgN=0;const say=t=>{sayT=t};
const FILES={A:null,B:null};
const snap=()=>Object.fromEntries(Object.values(ALL).filter(i=>i.opts&&!i.path.startsWith(FM)).map(i=>[i.path,i.v]));
const load=v=>{for(const i of Object.values(ALL))if(i.opts&&!i.path.startsWith(FM))i.v=v?v[i.path]:i.d0};
const rest=()=>{cam.shOn=false;cam.head=0;Object.assign(cam,{vtr:false,skin:false,accu:false,awb:null,mode:cam.tape?'STBY':'---'})};
const reboot=()=>{const my=++msgN;m=null;cam.on=false;rest();setTimeout(()=>{if(my==msgN){cam.on=true;draw()}},1500)};
function run(i){const n=i.path;
 if(n=='MENU ALL RESET'){load(null);reboot()}
 
 if(n==FM+'LOAD'){load(FILES[V(FM+'LOAD FILE')]);reboot()}if(n==FM+'STORE'){const f=V(FM+'STORE FILE');FILES[f]=snap();say('Your settings are now in file '+f)}
 if(n==FM+'RESET'){const f=V(FM+'RESET FILE');if(f=='CURRENT')load(null);else FILES[f]=null;reboot()}}

/* ---------- pressing and turning the dial ---------- */
function press(){const r=rows()[m.cur],ed=m.ed;
 if(ed){const i=ed.it;m.ed=null;
  if(ed.k=='val'){if(i.a=='do'){if(ed.v=='EXECUTE')run(i)}else setV(i.path,ed.v);return}
  if(ed.k=='dig'){if(ed.i<ed.a.length-1){ed.i++;m.ed=ed;return}if(i.a=='date')cam.date=ed.a;else if(i.a=='time')cam.clk=ed.a;else{ed.k='ex';ed.x='EXECUTE';m.ed=ed}return}
  if(ed.x!='CANCEL'){const q=DIG[i.a](),a=ed.x=='EXECUTE'?ed.a:q.a.map(()=>0);if(/ub$/.test(i.a)&&a.every(x=>x==15)){say("You cannot set all digits of the user's bits to F");return}cam[q.k]=a;if(i.a=='tc'){cam.n=0;cam.t0=now()}}return}
 if(!r)return;if(r.exit){m=null;return}if(r.back){goBack();return}if(r.next){open(m.of,m.pg+1);return}
 if(r.fx){say(r.fx.why);return}if(r.no)return;const i=r.i;
 if(i.s)open(i);else if(DIG[i.a])m.ed={k:'dig',it:i,i:0,a:[...DIG[i.a]().a]};else m.ed={k:'val',it:i,v:i.a=='do'?'CANCEL':V(i.path)}}
function turn(d){const ed=m.ed;if(!ed){move(-d);return}const cyc=(l,v)=>l[(l.indexOf(v)+d+l.length)%l.length],i=ed.it;
 if(ed.k=='val'){const l=i.opts,num=l.includes('NORMAL')&&l.length>5||l[0]=='–3dB'||l[0]=='0SEC';let n=l.indexOf(ed.v)+d;n=num?Math.max(0,Math.min(l.length-1,n)):(n+l.length)%l.length;ed.v=l[n];if(i.a!='do'&&!i.f)i.v=n;return}
 if(ed.k=='dig'){const q=DIG[i.a](),lo=q.min?.[ed.i]||0,n=q.max[ed.i]-lo+1;ed.a[ed.i]=lo+(ed.a[ed.i]-lo+d+n)%n;return}
 ed.x=cyc(['EXECUTE','CANCEL','ZERO PRESET'],ed.x)}

/* ---------- picture ---------- */
function exposure(){const g=gain(),A=cam.irisA||cam.full,s={LOW:.6,MIDDLE:1,HIGH:1.4}[V(CO+'SPOT L/BACK L')],lv={'BACK L':1,NORMAL:0,'SPOT L':-1}[cam.iris]*s;
 if(cam.accu)return 3;if(A&&!cam.lolux)return lv;return (A?lv:2*Math.log2(5.6/cam.F))+(cam.lolux?A?0:4:(parseFloat(g.replace('–','-'))||0)/6)+(cam.shOn&&!cam.full?Math.log2(60/parseFloat(SH[cam.shi].slice(2))):0)}
const dateTxt=()=>{const [a,b,c]=cam.date.map(two);return {'YY/MM/DD':`${c}/${a}/${b}`,'MM/DD/YY':`${a}/${b}/${c}`,'DD/MM/YY':`${b}/${a}/${c}`}[V(TD+'DATE STYLE')]};
const timeTxt=()=>{const [h,n]=cam.clk,z=V(TD+'SEC DISPLAY')=='ON'?':45':'';return V(TD+'TIME STYLE')=='24HOUR'?two(h)+':'+two(n)+z:(h<12?'AM':'PM')+two(h%12||12)+':'+two(n)+z};
const moving=()=>cam.on&&(cam.mode=='REC'||cam.mode=='PLAY');
function tcTxt(){const [h,mi,s,fr]=cam.tcg;let q=((h*60+mi)*60+s)*30+fr+Math.floor(cam.n);const F=q%30;q=Math.floor(q/30);return `${two(Math.floor(q/3600)%24)}:${two(Math.floor(q/60)%60)}:${two(q%60)}${drop()?'.':':'}${two(F)}`}
const ubTxt=()=>cam.ub.map(hex).join('').replace(/(..)(?=.)/g,'$1 '),bl=()=>Math.floor(now()/400)%2==1;
function view(){const T=now(),on=k=>V(LV+k)=='ON',g=gain(),ub=cam.tcd=='UB',mode=cam.mode,mov=/PLAY|STL|FWD|REV|SLOW/.test(mode),play=cam.vtr||mov,ii=V(LV+'F.NO/IRIS IND.'),b=V(LV+'SAFETY ZONE'),auto=cam.irisA||cam.full;
 const dm=V(TD+'DISPLAY MODE'),dsp=V(TD+'DISPLAY')=='ON'&&(cam.vtr?V(TD+'DATE REC')=='OFF':dm=='BARS+CAM'||(dm=='BARS')==bars()),ds=V(TD+'DISPLAY STYLE'),full=cam.vtr||cam.st==1;
 const o={off:!cam.on,vtr:cam.vtr,st:cam.st,big:cam.disp==2,plain:cam.disp==1,lcdoff:cam.lcdoff,wide:!play&&letter(),squeeze:!play&&squeeze(),head:cam.head||0,black:cam.vtr&&!mov,bars:bars()&&!play,ev:play?0:exposure(),zebra:cam.zebra&&!play,skin:cam.skin&&!play&&!bars(),
  zone:!play&&b!='OFF'?b:null,centre:V(LV+'CENTER MARK')=='ON',mode:full?mode:'',date:dsp&&ds!='TIME'&&(cam.vtr||cam.st!=2||1)?dateTxt():'',time:dsp&&ds!='DATE'?timeTxt():'',bright:cam.brT>T?(cam.bright>0?'+':'')+String(cam.bright).replace('-','–'):null,
  tc:on('TC/UB')?ub?ubTxt():tcTxt():'',tcv:ub?ubTxt():tcTxt(),ub,drop:drop(),gen:cam.gen,remain:on('TAPE REMAIN')&&cam.tape?'20min':'',tape:cam.tape,meter:on('AUDIO'),khz:V(AU+'AUDIO MODE'),batt:{VOLTAGE:'12.2V',TIME:'60min','CAPA%':'100%'}[V(LV+'BATTERY INFO')],ref12:V(AU+'AUDIO REF.LEVEL')=='–12dB',
  nd:on('FILTER')?'FIL'+cam.nd:'',iris:ii=='OFF'?'':'F'+(cam.accu?2:cam.F),imark:ii=='F.NO+IND.'?auto?{'BACK L':'u',NORMAL:'n','SPOT L':'d'}[cam.iris]:cam.F<5.6?'u':cam.F>5.6?'d':'n':'',
  fn:cam.accu?'ACCU-FOCUS':cam.skin?'SKIN AREA':'',auto:cam.full?'FAS':g=='ALC'?'ALC':cam.shOn?'S':'',gain:g=='LOLUX'?'LUX':g=='ALC'||g=='0dB'?'':g,faw:faw()?'FAW':'',ae:cam.iris!='NORMAL'?'I':'',sd:V(CP+'SKIN DTL.DETECT')=='ON'?'SD':'',blk:cam.blk!='NORMAL'?'B':'',
  event:cam.evT>T&&!cam.awb&&(cam.st!=2||cam.vtr)?cam.event:mode=='BSRH'?'BLANK SEARCH':'',awb:cam.awb,bl:bl(),full:cam.full,lolux:cam.lolux,rec:mode=='REC'};
 if(cam.mode=='REC'&&cam.st==2&&!cam.vtr)o.mode='REC';if(cam.st==2&&!cam.vtr)o.mode=mode;
 if(cam.disp==2)o.mode=mode;
 if(play)for(const k of ['fn','auto','gain','faw','ae','sd','blk'])o[k]='';
 if(cam.st==2&&!cam.vtr){const as=k=>cam.asel[k]=='AUTO'||cam.full?'A':'M',G=k=>V(CO+'GAIN '+k).replace('dB','');
  o.rows=[['FULL AUTO',cam.full?'ON':'OFF'],['GAIN',`${g}(L:${G('L')} M:${G('M')} H:${G('H')})`],['SHUTTER',g=='ALC'?'EEI':!cam.shOn?'OFF':variable()?'V.SCAN 1/60.1':SH[cam.shi]],['WHITE BAL',faw()?'FAW':cam.wsw=='PRST'?'PRESET':cam.wsw],['IRIS LVL.',cam.iris],['FILTER',{1:'3200K',2:'5600K+1/8ND',3:'5600K',4:'5600K+1/64ND'}[cam.nd]],['ZEBRA',V(LV+'ZEBRA')],['REMAIN',cam.tape?'20min(MiniDV)':''],['AUDIO',`${o.khz}(CH1 ${as(1)} CH2 ${as(2)})`]]}
 if(m&&cam.on)o.menu={title:title(),x:m.of?lay(m.of)?.x||COL[key(m.of)]:17,box:m.of&&key(m.of)=='SKIN COLOR ADJUST'?1:0,rows:rows().map((r,n)=>{if(!r)return null;const q={t:r.t,d:0,cur:n==m.cur};if(r.v!=null){q.v=r.v;if(r.dig){q.dig=r.dig;q.sep=r.sep;q.i=r.di}q.ed=r.ed}return q})};
 return o}

const g=cv.getContext('2d');let tick=0;
function draw(){const st=view();drawScreen(g,640,480,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*');const run=moving()||cam.on&&(m?.ed||cam.head);if(run&&!tick)tick=setInterval(()=>{if(moving())cam.n=(now()-cam.t0)*30/1000;draw()},400);if(!run&&tick){clearInterval(tick);tick=0}}

/* ---------- explanation under the screen ---------- */
let lastTip='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'',pg=p=>[p].flat().map(p=>` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
 const S=[['Status 0','What differs from normal, and the date.'],['Status 1','Also the battery and the tape, and if you switch them on: time code, sound level, iris and filter.'],['Status 2','The settings of the camera.'],['Status 3','Only the date and time, and messages.']][cam.st];
 if(!cam.on)h=`<b>Camera off</b><p>Set POWER to ON to start.</p><p>${pg([13,39])}</p>`;
 else if(!m)h=cam.lcdoff?`<b>Monitor off</b><p>Hold DISPLAY to switch it on again.</p><p>${pg(42)}</p>`:cam.disp==2?`<b>Large readings on the monitor</b><p>The viewfinder keeps the picture. DISPLAY goes to the next view. The level bars are an example.</p><p>${pg(26)}</p>`:cam.vtr?`<b>VTR mode</b><p>For playing tapes and recording from the DV connector. Press PLAY to start. Hold STATUS for the shorter menu of this mode.</p><p>${pg([24,61])}</p>`:`<b>${S[0]}</b><p>${S[1]} STATUS goes to the next screen. Hold STATUS for the menu. Tape time, battery and level bars are examples from the manual. The picture is our own drawing.</p><p>${pg([21,cam.st==1?23:cam.st>1?24:22])}</p>`;
 else{const r=rows()[m.cur]||{},i=r.i;
  if(r.exit)h=`<b>EXIT</b><p>Closes the menu.</p><p>${pg(74)}</p>`;else if(r.back)h=`<b>PAGE BACK</b><p>Goes back one page.</p><p>${pg(72)}</p>`;else if(r.next)h=`<b>NEXT PAGE</b><p>Goes to the second page of this menu.</p><p>${pg(pagesOf(m.of))}</p>`;
  else if(i){const f=fix(i);h=`<b>${i.path.replace(/<(.)>/g,'&lt;$1&gt;').replace(/>/g,' › ')}</b><p>${i.what}</p>${f?`<p>${f.why}</p>`:i.w?`<p>${i.w}</p>`:''}${i.opts&&!i.f&&!i.a?`<p>Initial setting: ${i.opts[i.d0]}</p>`:''}<p>${pg(pagesOf(i))}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=lastTip){$('tip').innerHTML=h;lastTip=h}}

/* ---------- switches ---------- */
const SWS=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['FULL AUTO',['ON','OFF'],()=>cam.full?'ON':'OFF','full'],['LOLUX',['ON','OFF'],()=>cam.lolux?'ON':'OFF','lolux'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['OUTPUT',['BARS','CAM, AUTO KNEE OFF','CAM, AUTO KNEE ON'],()=>({BARS:'BARS',OFF:'CAM, AUTO KNEE OFF',ON:'CAM, AUTO KNEE ON'})[cam.out],'out'],['WHT.BAL',['B','A','PRST'],()=>cam.wsw,'wbsw'],['AUTO IRIS',['BACK L','NORMAL','SPOT L'],()=>cam.iris,'autoiris'],['BLACK',['STRETCH','NORMAL','COMPRESS'],()=>cam.blk,'black'],['FILTER',['1','2','3','4'],()=>cam.nd,'nd'],['ZEBRA',['ON','OFF'],()=>cam.zebra?'ON':'OFF','zebra'],['Lens iris',['A','M'],()=>cam.irisA?'A':'M','irissw'],['COUNTER',['TC','UB'],()=>cam.tcd,'tcd'],['TC GENE.',['PRST FREE','PRST REC','REGEN'],()=>({FREE:'PRST FREE',RECR:'PRST REC',REGN:'REGEN'})[cam.gen],'gen'],['AUDIO SELECT CH-1',['AUTO','MANUAL'],()=>cam.asel[1],'asel1'],['AUDIO SELECT CH-2',['AUTO','MANUAL'],()=>cam.asel[2],'asel2']];
$('sws').innerHTML=SWS.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SWS.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- buttons ---------- */
const start=()=>{cam.mode='REC';cam.t0=now()-cam.n*1000/30;if(V(OT+'DV REC TRIGGER')=='ON')say('With DV REC TRIGGER at ON, a recorder on the DV connector starts too')};
function header(){if(cam.vtr){say('HEADER REC works in camera mode');return}if(!cam.tape){event('NO TAPE');return}if(V(HR+'START KEY')!='STOP+VTR'){say('Set START KEY in the HEADER REC menu to STOP+VTR first');return}
 if(cam.mode!='STBY'&&cam.mode!='STOP'){say('Stop the tape first');return}m=null;const my=++msgN,on=(h,ms,f)=>{cam.head=h;draw();setTimeout(()=>{if(my==msgN&&cam.head)f()},ms)};cam.mode='REC';const N=k=>parseInt(V(HR+k)),end=()=>{cam.head=0;cam.mode='STBY';if(cam.gen!='FREE'){cam.tcg=[...cam.htc];cam.n=0}say('The header is on the tape and the camera waits for your first scene');draw()},blk=()=>N('BLACK TIME')?on(2,3000,end):end();
 say('The tape goes back to its start, and the header is recorded. Here it takes a few seconds');if(N('BARS TIME'))on(1,3000,blk);else blk()}
function slow(k){if(!cam.tape){event('NO TAPE');return}if(cam.mode=='REC'){say('Press the VTR button to end the recording');return}const s=k=='+'?'+':'–',l=['SLOW'+s+1,'SLOW'+s+2,'SLOW'+s+3,k=='+'?'FWD':'REV'],n=l.indexOf(cam.mode);cam.mode=l[(n+1)%4];say(['A tenth of normal speed','A fifth of normal speed','Half of normal speed','Normal speed'][(n+1)%4]+(k=='+'?'':', backwards')+'. PLAY goes back to normal play')}
function trigger(){if(cam.head){msgN++;cam.head=0;cam.mode='STBY';say('The header is stopped');return}if(!cam.tape){event('NO TAPE');return}if(cam.vtr){event('NO DV SIGNAL');say('In VTR mode this button records what comes in on the DV connector');return}
 if(cam.mode=='REC')cam.mode='STBY';else if(cam.mode=='STBY'||cam.mode=='STOP')start();else say('Press STOP first')}
function dial(){if(cam.vtr||gain()=='ALC'){say(cam.vtr?'Works in camera mode':'The shutter is automatic while the gain is at ALC');return false}return true}
function vtr(k){const md=cam.mode;if(cam.head){if(k=='stop'){msgN++;cam.head=0;cam.mode='STBY';say('The header is stopped')}return}if(!cam.tape){event('NO TAPE');return}if(md=='REC'){say('Press the VTR button to end the recording');return}
 if(k=='stop'){cam.mode='STOP';return}if(!cam.vtr&&md=='STBY'){say('In camera mode press STOP first. The screen then shows STOP');return}
 const mov=/PLAY|STL|FWD|REV|SLOW/.test(md);
 if(k=='play'){cam.mode='PLAY';cam.t0=now()-cam.n*1000/30;return}
 if(k=='still'){cam.mode='STL';return}
 if(k=='blank'){if(md!='STOP'&&md!='STL'){say('Press STOP or STILL first');return}cam.mode='BSRH';const my=++msgN;setTimeout(()=>{if(cam.mode=='BSRH'&&my==msgN){cam.mode=cam.vtr?'STL':'STBY';draw()}},2500);return}
 const w=k=='ff'?'FWD':'REV',n=new RegExp(w+'(\\d)').exec(md);cam.mode=mov?w+(n?n[1]%3+1:1):k=='ff'?'FF':'REW'}
function search(k){if(cam.vtr){slow(k);return}if(cam.mode!='STBY'){say('Edit search works in camera mode, while the tape is in standby (STBY)');return}cam.mode=k=='+'?'ED.FWD':'ED.REV';cam.st=1;say('It plays as long as you hold the button');const my=++msgN;setTimeout(()=>{if(my==msgN&&/^ED/.test(cam.mode)){cam.mode='STBY';draw()}},2200)}
function awb(){if(cam.vtr||cam.full||cam.wsw=='PRST'||faw()||bars()){say(cam.wsw=='PRST'&&!cam.full&&!cam.vtr?'Set WHT.BAL to A or B first':'Not in FULL AUTO, FAW, colour bars or VTR mode');return}
 const k=cam.wsw;cam.awb=['AUTO WHITE '+k,'OPERATION'];setTimeout(()=>{if(!cam.awb)return;cam['mem'+k]='3200K';cam.awb=['AUTO WHITE '+k,'OK <3200K>'];draw();setTimeout(()=>{cam.awb=null;draw()},5000)},1500)}
function act(a){sayT='';const [c,v]=a.split(/:(.*)/),yes=(o)=>v?v=='ON':!o;if(!cam.on&&c!='power'){draw();return}
 switch(c){
 case 'power':msgN++;if(v=='OFF'&&cam.mode=='REC')say('Never switch off during a recording. The tape can be damaged');cam.on=yes(cam.on);if(!cam.on)m=null;rest();break;
 case 'close':m=null;if(cam.disp==2)cam.disp=0;break;
 case 'status':if(m)m=null;else if(cam.vtr)say('In VTR mode there is one status screen');else cam.st=(cam.st+1)%4;break;
 case 'menu':if(cam.head){say('Not while the header is recorded');break}if(m)m=null;else open(null);break;
 case 'up':case 'down':{const d=c=='up'?1:-1;if(m)turn(d);else if(dial()){if(!cam.shOn)event('SHUTTER OFF'),say('Press the dial to switch the shutter on');else{if(variable())say('With VARIABLE the speed changes in very small steps. That is not acted out here');else if(cam.shT>now())cam.shi=Math.max(0,Math.min(SH.length-1,cam.shi+d));later('shT',3000);event(shTxt())}}break}
 case 'press':if(m)press();else if(dial()){cam.shOn=!cam.shOn;event(cam.shOn?shTxt():'SHUTTER OFF')}break;
 case 'trig':trigger();break;
 case 'header':header();break;
 case 'ret':if(cam.mode=='STOP'&&!cam.vtr)cam.mode='STBY';else say(cam.mode=='STBY'?'In standby, RET plays the last 2 seconds of the recording so that you can check it':'Shows the return picture as long as you hold it');break;
 case 'mode':if(cam.mode=='REC'||cam.head){say('Stop recording first');break}m=null;cam.vtr=!cam.vtr;cam.skin=false;cam.mode=!cam.tape?'---':cam.vtr?'STOP':'STBY';break;
 case 'display':if(cam.lcdoff){say('Hold DISPLAY to switch the monitor on');break}if(!m)cam.disp=(cam.disp+1)%3;break;
 case 'displayhold':cam.lcdoff=!cam.lcdoff;break;
 case 'bright':cam.bright=v=='0'?0:Math.max(-5,Math.min(5,cam.bright+(v=='+'?1:-1)));later('brT',3000);break;
 case 'eject':if(cam.mode=='REC'){say('Stop recording first');break}cam.tape=!cam.tape;cam.mode=cam.tape?cam.vtr?'STOP':'STBY':'---';say(cam.tape?'A cassette is in':'The cassette comes out. Press again to put a cassette in');break;
 case 'vtr':vtr(v);break;case 'search':search(v);break;case 'awb':awb();break;
 case 'accu':if(cam.vtr)say('Works in camera mode');else if(cam.lolux)say('It does not work with LOLUX');else{cam.accu=true;say('The iris opens for about 10 seconds. Focus now');const my=now();cam.acT=my;setTimeout(()=>{if(cam.acT==my){cam.accu=false;draw()}},6000)}break;
 case 'zebra':cam.zebra=yes(cam.zebra);event('ZEBRA '+(cam.zebra?'ON':'OFF'));break;
 case 'skin':cam.skin=!cam.skin;if(cam.skin){cam.zebra=false;say('It shows as long as you hold the switch. Press again to let go')}break;
 case 'full':cam.full=yes(cam.full);event('FULL AUTO '+(cam.full?'ON':'OFF'));break;
 case 'lolux':cam.lolux=yes(cam.lolux);if(cam.lolux)cam.accu=false;event('LOLUX '+(cam.lolux?'ON':'OFF'));break;
 case 'gainsw':cam.gsw=v;if(cam.lolux)say('LOLUX goes before this switch');else if(cam.full)say('In FULL AUTO the gain is automatic');else event('GAIN '+gain().replace('dB',' dB'));break;
 case 'out':{const q=/BARS/.test(v)?'BARS':/ON$/.test(v)?'ON':'OFF',was=cam.out;cam.out=q;if(cam.full&&q=='BARS')say('Colour bars do not appear in FULL AUTO');else if(q!='BARS'&&q!=was)event('AUTO KNEE '+q);break}
 case 'wbsw':cam.wsw=v;if(cam.full)say('In FULL AUTO the white balance is automatic');else if(v=='PRST')say('PRST is fixed at 3200K');else event(`WHITE BAL ${v}${cam['mem'+v]?` <${cam['mem'+v]}>`:''}`);break;
 case 'autoiris':cam.iris=v;break;case 'black':cam.blk=v;break;case 'nd':cam.nd=v;break;
 case 'irissw':cam.irisA=v?v=='A':!cam.irisA;break;
 case 'irisbtn':if(cam.irisA||cam.full)say('The iris is already automatic');else{cam.F=5.6;say('The iris is automatic as long as you hold the button')}break;
 case 'irisopen':case 'irisclose':if(cam.irisA||cam.full){say(cam.full?'In FULL AUTO the iris is automatic':'Set the iris switch on the lens to M first');break}cam.F=FN[Math.max(0,Math.min(FN.length-1,FN.indexOf(cam.F)+(c=='irisopen'?-1:1)))];if(V(LV+'F.NO/IRIS IND.')=='OFF')say('The iris moved to F'+cam.F+'. Switch on F.NO/IRIS IND. to see it in status 1');break;
 case 'tcd':cam.tcd=v;break;case 'gen':cam.gen={R:'REGN'}[v[0]]||(/REC/.test(v)?'RECR':'FREE');break;case 'asel1':cam.asel[1]=v;break;case 'asel2':cam.asel[2]=v;break;
 }
 draw()}
/* jump to a setting: open its page and put the cursor on it */
function go(path){sayT='';if(cam.head){cam.head=0;cam.mode='STBY'}cam.on=true;msgN++;const it=ALL[path];if(!it){m=null;draw();return}
 if(path==AU+'AUDIO SELECT'&&!cam.vtr&&cam.mode!='REC'){cam.vtr=true;cam.mode=cam.tape?'STOP':'---'}
 if(/^CAMERA|^LCD\/VF>(ZEBRA|F\.NO|FILTER|SAFETY|CENTER)/.test(path)&&cam.vtr){cam.vtr=false;cam.mode=cam.tape?'STBY':'---'}
 const of=it.up,L=of&&lay(of);open(of,L?Math.max(0,L.l.findIndex(l=>l.split(',').includes(key(it)))):0,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*480;if(!m){act('menu');return}if(m.ed){act('press');return}const n=Math.round((y-27)/38.45)-(m.of&&key(m.of)=='SKIN COLOR ADJUST'?8:1),q=rows()[n];if(q&&!q.no){if(n==m.cur)act('press');else{sayT='';m.cur=n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',Enter:'press',Escape:'close',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
