/* Working menu of the JVC GY-HD250/HD251 and GY-HD200/HD201. How the menu moves: GY-HD250/251 instructions page 75. Formats: 54 and 77. Files: 100 to 102.
   Buttons and switches: pages 13 to 19. Status screens and messages: 22 to 30. Playback: 62. It follows the American (U) model. */
{
const $=i=>document.getElementById(i),cv=$('c'),M=/m=(\w+)/.exec(location.hash)?.[1]||'250';
const PDF='https://manuals.jvckenwood.com/download/files/'+{250:'LST0440-001B-H',200:'LST0512-001B'}[M]+'.pdf#page=';
const prep=(l,path,up)=>own(l,M).map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,x={...i,up,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),d0:o?Math.max(0,o.findIndex(v=>v[0]=='*')):-1};x.v=x.d0;x.fac=x.opts;x.s=i.s?prep(i.s,p,x):null;return x});
const TREE=prep(MENU,[],null),ALL={};(function walk(l){for(const i of l){if(i.a!='label')ALL[i.path]=i;if(i.s)walk(i.s)}})(TREE);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}};
const VF='VIDEO FORMAT>',CO='CAMERA OPERATION>',CP='CAMERA PROCESS>',AP=CP+'ADVANCED PROCESS>',WB=AP+'WHITE BALANCE>',SW='SWITCH MODE>',AU='AUDIO/MIC>',LV='LCD/VF>',TC='TC/UB/CLOCK>',HR=TC+'HEADER REC>',TD=TC+'TIME DATE>',OT='OTHERS>',FM='FILE MANAGE>';
const cam={on:true,vtr:false,tape:true,mode:'STBY',full:false,zebra:false,skin:false,assist:false,irisA:false,F:5.6,gsw:'L',wsw:'PRST',nd:'OFF',shOn:false,shi:0,shT:0,tcd:'TC',gen:'FREE',tcg:[0,0,0,0],ub:[0,0,0,0,0,0,0,0],hTC:[0,0,0,0],hUB:[0,0,0,0,0,0,0,0],clk:[1,23],date:[1,2,3],st:0,disp:0,lcdoff:false,lock:false,tcp:null,event:'',evT:0,awb:null,msgs:null,bright:0,brT:0,asel:{1:'AUTO',2:'AUTO'},memA:'',memB:'',n:0,t0:0,yT:0};
const FN=[2,2.8,4,5.6,8,11,16];
const RATE={'60/30':['DV-60I','HDV-HD60P','HDV-HD30P'],'50/25':['HDV-HD50P','HDV-HD25P'],'24':['DV-24P','DV-24PA','HDV-HD24P']};
const rate=()=>V(VF+'FRAME RATE'),rec=()=>V(VF+'REC'),hdv=()=>rec().startsWith('HDV'),fps=()=>+/HD?(\d+)|DV-(\d+)/.exec(rec()).slice(1).find(Boolean)||60,ext=()=>V(TC+'TCG SOURCE')=='EXTERNAL',drop=()=>rate()=='60/30'&&V(TC+'DROP FRAME')=='DROP';
function setRate(r){setV(VF+'FRAME RATE',r);const i=ALL[VF+'REC'];i.opts=RATE[r];i.v=Math.max(0,i.opts.findIndex(x=>/HDV/.test(x)));const h=ALL[VF+'HDV PB OUTPUT'],k=h.v;h.opts=['NATIVE','720P','1080I',r=='50/25'?'PAL':'NTSC'];h.v=k;cam.shi=0}
/* shutter steps, table on page 86 */
const steps=()=>{const f=fps();return f==50||f==25?{l:['1/6.25','1/12.5','1/25','1/50','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],b:3}:f==24?{l:['1/6','1/12','1/24','1/48','1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],b:3}:{l:['1/7.5','1/15','1/30','1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'],b:3}};
const shut=()=>{const q=steps();return q.l[Math.max(0,Math.min(q.l.length-1,q.b+cam.shi))]},shTxt=t=>{const f=fps();return V(LV+'SHUTTER DISP.')=='DEG'&&(f==24||f==25)&&+t.slice(2)>=f?(360*f/t.slice(2)).toFixed(1)+'°':t};
const gain=()=>cam.full?'ALC':V(SW+'GAIN '+cam.gsw),faw=()=>cam.full||V(SW+'FAW')==({PRST:'PRESET'}[cam.wsw]||cam.wsw),wbt=()=>cam.wsw=='PRST'?V(CO+'PRESET TEMP.'):cam['mem'+cam.wsw],bars=()=>V(CO+'BARS')=='ON'&&!cam.full;
/* why a line is fixed or skipped. show: what stands there */
const NO='-----';
function fix(i){const p=i.path;if(!p)return null;const is=(...l)=>l.includes(p),f=fps(),C=V(AP+'CINEMA')=='ON';
 if(cam.mode=='REC'&&/^(VIDEO FORMAT|AUDIO\/MIC|TC\/UB\/CLOCK|FILE MANAGE|OTHERS>(1394|BACK|MENU))/.test(p))return {why:'Not while you record.'};
 if(cam.vtr&&p==VF+'FRAME RATE')return {why:'Not in VTR mode.'};
 if(p==VF+'1080I CAMERA'&&rate()=='24')return {show:'OFF',why:'Fixed at OFF at FRAME RATE 24.'};
 if(p==VF+'REC'&&V(VF+'1080I CAMERA')=='ON')return {why:'Not while 1080I CAMERA is on.'};
 if(p==VF+'ASPECT'&&hdv())return {show:'[16:9]',why:'Fixed at 16:9 in HDV.'};
 if(p==LV+'CENTER MARK'&&V(LV+'SAFETY ZONE')=='OFF')return {show:NO,why:'Only while SAFETY ZONE is on.'};
 if(is(CP+'V/H BALANCE',CP+'H FREQUENCY',CP+'V FREQUENCY',CP+'SKIN DETECT',CP+'SKIN DETECT LEVEL')&&V(CP+'DETAIL')=='OFF')return {show:NO,why:'Not while DETAIL is OFF.'};
 if(p==CP+'V FREQUENCY'&&rec()=='DV-60I')return {show:NO,why:'Not when REC is DV-60I.'};
 if(p==CP+'SKIN DETECT LEVEL'&&V(CP+'SKIN DETECT')=='OFF')return {why:'Only while SKIN DETECT is ON.'};
 if(p==CP+'KNEE LEVEL'&&V(CP+'KNEE')=='AUTO')return {show:NO,why:'Only when KNEE is MANUAL.'};
 if(is(AP+'COLOR MATRIX',AP+'GAMMA')&&C)return {show:'[CINE]',why:'Fixed while CINEMA is ON.'};
 if(p==AP+'COLOR MATRIX ADJUST'&&V(AP+'COLOR MATRIX')=='OFF')return {why:'Not while COLOR MATRIX is OFF.'};
 if(p==AP+'GAMMA LEVEL'&&V(AP+'GAMMA')=='OFF')return {show:NO,why:'Not while GAMMA is OFF.'};
 if(p.startsWith(WB+'WHITE PAINT')&&cam.wsw=='PRST')return {show:NO,why:'Only with the WHT.BAL switch at A or B.'};
 if(p.startsWith(WB+'LEVEL')&&V(WB+'SHADING')=='PRESET')return {show:NO,why:'Only when SHADING is MANUAL.'};
 if(p==AU+'AUDIO MODE'&&hdv())return {show:'[48K]',why:'Fixed at 48K in HDV.'};
 if(p==AU+'PB AUDIO CH[DV]'&&!cam.vtr)return {why:'You can only set it in VTR mode.'};
 if(p==LV+'SHUTTER DISP.'&&f!=24&&f!=25)return {show:'[SEC]',why:'Degrees are possible at 24p and 25p only.'};
 if(is(TC+'TC PRESET',TC+'UB PRESET',TC+'HEADER REC')&&ext())return {why:'Not while TCG SOURCE is EXTERNAL.'};
 if(p==TC+'UB PRESET'&&rate()=='50/25'&&V(TC+'UB REC')=='OFF')return {show:'--------',why:'Not while UB REC is OFF.'};
 if(p==TC+'DROP FRAME'&&rate()=='24')return {show:'[NON DROP]',why:'Fixed at NON DROP at FRAME RATE 24.'};
 if(/TIME DATE>(DISPLAY |DATE|TIME STYLE|SEC)/.test(p)&&V(TD+'DISPLAY')=='OFF')return {show:NO,why:'Only while DISPLAY is ON.'};
 return null}
/* choices that count at this moment */
const allow=(i,v)=>i.path!=LV+'SAFETY ZONE'||!(v=='16:9+4:3'&&!hdv()||/^2\.35/.test(v)&&!hdv()&&fps()>25);

/* ---------- pages of the menu ---------- */
let m=null; /* {of: open section or null, pg, cur, ed} */
const lay=of=>cam.vtr&&VTR[key(of)]||PAGES[M][key(of)];
const hidden=i=>i.path==VF+'SET UP'&&rate()=='50/25'||i.path==TC+'DROP FRAME'&&rate()=='50/25'||i.path==TC+'UB REC'&&rate()!='50/25';
const kids=(of,pg)=>{const L=lay(of);if(!L)return of.s;return L.l[pg].split(',').map(k=>{if(!k)return '';const [n,o]=k.split('@');return o&&o!=M?null:of.s.find(i=>key(i)==n)}).filter(i=>i!=null)};
const two=n=>String(n).padStart(2,'0'),hex=n=>n.toString(16).toUpperCase();
const FILES={};['CAM1','CAM2','CAM3','CAM4'].forEach(f=>FILES[f]={n:'SCENE',v:null});let sub='SCENE';
const fname=f=>/^(CAM|EXT)/.test(f)?`${f}[${(FILES[f]?.n??'').padEnd(8)}]`:f;
/* lines made of digits: value groups, separators, highest value */
const DIG={tc:i=>{const h=i.path.startsWith(HR);return {a:h?cam.hTC:cam.tcg,f:two,sep:[':',':',drop()&&!h?'.':':'],max:[23,59,59,(rate()=='50/25'?25:rate()=='24'?24:30)-1]}},ub:i=>({a:i.path.startsWith(HR)?cam.hUB:cam.ub,f:hex,sep:['',' ','',' ','',' ',''],max:Array(8).fill(15)}),date:()=>({a:cam.date,f:two,sep:['/','/'],max:[12,31,99],min:[1,1,0]}),time:()=>({a:cam.clk,f:two,sep:[':'],max:[23,59]}),name:()=>null};
const CH='ABCDEFGHIJKLMNOPQRSTUVWXYZ-1234567890 ';
function rows(){const of=m.of,out=[],ed=m.ed;
 if(!of){TREE.forEach(i=>{if(!(cam.vtr&&i.cam))out.push({i,t:(cam.vtr&&i.vn||i.n)+'..'})});out.push({exit:1,t:'EXIT'});return out}
 if(m.rate){out.push({i:of,t:'FRAME RATE',v:m.rate.v},{ex:of,t:'',v:m.rate.x});return out}
 const L=lay(of),n=L?L.l.length:1,back={back:1,t:'PAGE BACK'};let tail=[],done=0;
 for(const i of kids(of,m.pg)){if(i===''){if(!done){done=1;out.push(back)}out.push(null);continue}if(hidden(i))continue;
  const f=fix(i),r={i,t:i.n+(i.s?'..':''),d:i.d||0};if(f)r.fx=f;
  if(i.s||i.a=='label'){if(i.a=='label')r.no=1}else if(DIG[i.a]){if(f?.show)r.v=f.show;else if(i.a=='name'){r.v='x';r.dig=['[',...sub.padEnd(8),']'];r.sep=[];r.i2=1}else{const q=DIG[i.a](i);r.v='x';r.dig=(ed?.a&&ed.it==i?ed.a:q.a).map(q.f);r.sep=q.sep}}
  else if(i.a=='info'){r.v=i.val;r.no=1}
  else r.v=f?.show??(i.f?fname(V(i.path)):i.a=='file'&&i.n=='STORE'&&V(i.path)=='OVERWRITE'&&!FILES[V(FM+'STORE FILE>STORE SELECT')]?'EXECUTE':V(i.path)+(i.fig?'':''));
  if(ed&&ed.it==i){if(ed.k=='val')r.v=i.f?fname(ed.v):ed.v;if(ed.k=='dig')r.di=ed.i+(i.a=='name'?1:0);if(ed.k=='val')r.ed=1}
  out.push(r);
  if(i.r&&i.path!=VF+'FRAME RATE'||i.a=='tc'||i.a=='ub')out.push({ex:i,t:'',v:ed&&ed.it==i&&ed.k=='ex'?ed.x:'EXECUTE',ed:ed&&ed.it==i&&ed.k=='ex',no:1})}
 if(m.pg<n-1)out.push({next:1,t:'NEXT PAGE'});if(!done)out.push(back);return out}
const can=r=>r&&!r.no&&!(r.fx);
const title=()=>{const of=m.of;if(!of)return '--- MENU ---';const L=lay(of),t=m.rate?'VIDEO FORMAT':L?L.t[m.pg]:key(of),q=t.length>16||key(of)=='ADVANCED PROCESS'?'--':'---';return `${q} ${t} ${q}`};
const open=(of,pg,at)=>{m={of,pg:pg||0,cur:0,ed:null};const r=rows();m.cur=at?r.findIndex(x=>x&&x.i==at):Math.max(0,r.findIndex(can))};
const goBack=()=>{const of=m.of;if(!of){m=null;return}if(m.pg){const p=m.pg-1;open(of,p);return}const up=of.up;let pg=0;if(up){const L=lay(up);if(L)pg=Math.max(0,L.l.findIndex(l=>l.split(',').includes(key(of))))}open(up,pg,of)};
const move=d=>{const r=rows();for(let n=m.cur+d;n>=0&&n<r.length;n+=d)if(can(r[n])){m.cur=n;return}};

/* ---------- messages ---------- */
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},event=t=>{cam.event=t;later('evT',3000)};
let sayT='';const say=t=>{sayT=t};let msgN=0;
const show=(list,end)=>{const my=++msgN,step=()=>{if(my!=msgN)return;const q=list.shift();if(!q){cam.msgs=null;end&&end();draw();return}cam.msgs=q;draw();setTimeout(step,1300)};step()};
const work=(t,end)=>show([{t,l:[['EXECUTE',5]]},{t,l:[['COMPLETE',5]]}],end);
const snap=()=>Object.fromEntries(Object.values(ALL).filter(i=>i.opts&&!i.path.startsWith(FM)).map(i=>[i.path,V(i.path)]));
const factory=()=>{for(const i of Object.values(ALL))if(i.opts&&!i.path.startsWith(FM)){i.opts=i.fac;i.v=i.d0}setRate('60/30')};
const reboot=end=>show([{l:[['REBOOT!',5],['SYSTEM CHANGE',6]]}],()=>{m=null;cam.vtr=false;if(cam.tape)cam.mode='STBY';end&&end()});
const load=v=>{const r0=rate();if(!v)factory();else{setRate(v[VF+'FRAME RATE']);for(const p in v)setV(p,v[p])}if(rate()!=r0)reboot()};

/* ---------- pressing the dial ---------- */
function press(){const r=rows()[m.cur],ed=m.ed;
 if(m.rate){const q=m.rate;if(ed.k=='val'){m.ed={k:'ex',it:m.of};m.cur=1}else{const x=q.x,v=q.v,of=m.of;if(x=='EXECUTE'&&v!=rate()){setRate(v);reboot()}else open(of,0,ALL[VF+'FRAME RATE'])}return}
 if(ed){const i=ed.it;
  if(ed.k=='val'){if(i.a=='rec'){ed.k='ex';ed.x='EXECUTE';return}
   if(i.a=='file'){m.ed=null;file(i,ed.v);return}if(i.a=='reset'){m.ed=null;if(ed.v=='EXECUTE'){const r0=rate();work('MENU ALL RESET',()=>{factory();if(r0!=rate())reboot()})}return}
   setV(i.path,ed.v);m.ed=null;return}
  if(ed.k=='dig'){if(ed.i<ed.a.length-1){ed.i++;return}if(i.a=='name'){sub=ed.a.join('');m.ed=null;return}
   if(i.a=='date'){cam.date=ed.a;m.ed=null;return}if(i.a=='time'){cam.clk=ed.a;m.ed=null;return}ed.k='ex';ed.x='EXECUTE';return}
  if(ed.k=='ex'){if(i.a=='rec'){if(ed.x=='EXECUTE'){setV(i.path,ed.v);cam.shi=0}}else{const q=DIG[i.a](i);if(ed.x!='CANCEL'){const a=ed.x=='ZERO PRESET'?ed.a.map(()=>0):ed.a;if(i.a=='ub'&&a.every(x=>x==15))say("Not all digits of the user's bits may be F");else{q.a.splice(0,q.a.length,...a);if(i.path==TC+'TC PRESET'){cam.n=0;cam.t0=now()}}}}m.ed=null;return}}
 if(!r)return;if(r.exit){m=null;return}if(r.back){goBack();return}if(r.next){open(m.of,m.pg+1);return}
 if(r.fx){say(r.fx.why);return}if(r.no){return}const i=r.i;
 if(i.s){open(i);return}
 if(i.a=='rate'){const of=m.of;m={of,pg:0,cur:0,rate:{v:rate(),x:'EXECUTE'},ed:{k:'val',it:of}};return}
 if(i.t){i.v=1-i.v;return}
 if(i.a=='name'){m.ed={k:'dig',it:i,i:0,a:[...sub.padEnd(8)]};return}
 if(DIG[i.a]){m.ed={k:'dig',it:i,i:0,a:[...DIG[i.a](i).a]};return}
 if(i.a=='file'){const e=i.n=='STORE'&&!FILES[V(FM+'STORE FILE>STORE SELECT')];m.ed={k:'val',it:i,v:e?'EXECUTE':i.n.startsWith('FORMAT')?'CANCEL':i.opts[0]};return}
 if(i.opts)m.ed={k:'val',it:i,v:V(i.path)}}
function turn(d){const ed=m.ed;if(!ed){move(-d);return}const cyc=(l,v)=>l[(l.indexOf(v)+d+l.length)%l.length],i=ed.it;
 if(m.rate){if(ed.k=='val')m.rate.v=cyc(['24','50/25','60/30'],m.rate.v);else m.rate.x=cyc(['EXECUTE','CANCEL'],m.rate.x);return}
 if(ed.k=='val'){if(i.a=='file'){const e=i.n=='STORE'&&!FILES[V(FM+'STORE FILE>STORE SELECT')]?'EXECUTE':i.opts.find(x=>x!='CANCEL');ed.v=ed.v=='CANCEL'?e:'CANCEL';return}
  const l=i.opts,num=l.length>15||/^(MIN|–|\d+%|\d+dB|OFF\|MIN|LEVEL1|H-MIN|NARROW)/.test(l.join('|'));let n=l.indexOf(ed.v);do{n+=d;if(num)n=Math.max(0,Math.min(l.length-1,n));else n=(n+l.length)%l.length}while(!allow(i,l[n]));ed.v=l[n];if(i.a!='rec'&&!i.f)i.v=n;return}
 if(ed.k=='dig'){if(i.a=='name'){ed.a[ed.i]=cyc([...CH],ed.a[ed.i]);return}const q=DIG[i.a](i),lo=q.min?.[ed.i]||0,n=q.max[ed.i]-lo+1;ed.a[ed.i]=lo+(ed.a[ed.i]-lo+d+n)%n;return}
 if(ed.k=='ex')ed.x=cyc(i.a=='rec'?['EXECUTE','CANCEL']:['EXECUTE','ZERO PRESET','CANCEL'],ed.x)}
function file(i,v){if(v=='CANCEL')return;
 if(i.n=='LOAD'){const f=V(FM+'LOAD FILE>LOAD SELECT');if(!/^(CAM|EXT)/.test(f)){say('The manual does not list the settings in this file, so it is not loaded here.');return}if(!FILES[f]){say('Nothing is stored there on this example card.');return}work('LOAD FILE',()=>load(FILES[f].v))}
 if(i.n=='STORE'){const f=V(FM+'STORE FILE>STORE SELECT');work('STORE FILE',()=>{FILES[f]={n:sub,v:snap()}})}
 if(i.n=='RESET'){const f=V(FM+'RESET FILE>RESET SELECT');work('RESET FILE',()=>{if(f=='CURRENT')load(null);else FILES[f]={n:'SCENE',v:null}})}
 if(i.n=='FORMAT SD CARD')work('FORMAT SD CARD',()=>{for(const f in FILES)if(f.startsWith('EXT'))delete FILES[f]})}

/* ---------- picture ---------- */
function exposure(){const ae={NORMAL:0,'1':1,'2':2,'3':3,'–1':-1,'–2':-2,'–3':-3}[V(CO+'AE LEVEL')],auto=cam.full||cam.irisA||gain()=='ALC';if(auto)return ae*.6;const q=steps();return {OFF:0,1:-2,2:-4}[cam.nd]+2*Math.log2(5.6/cam.F)+(parseFloat(gain())||0)/6+(cam.shOn?Math.log2(parseFloat(q.l[q.b].slice(2))/parseFloat(shut().slice(2))):0)}
const dateTxt=()=>{const [a,b,c]=cam.date.map(two);return {'YY/MM/DD':`${c}/${a}/${b}`,'MM/DD/YY':`${a}/${b}/${c}`,'DD/MM/YY':`${b}/${a}/${c}`}[V(TD+'DATE STYLE')]};
const timeTxt=()=>{let [h,n]=cam.clk;const s=V(TD+'TIME SHIFT');if(s!='OFF')h=(h+48+parseInt(s.replace('–','-')))%24;const z=V(TD+'SEC DISPLAY')=='ON'?':45':'';return V(TD+'TIME STYLE')=='24 HOUR'?two(h)+':'+two(n)+z:(h<12?'AM':'PM')+two(h%12||12)+':'+two(n)+z};
function tcTxt(){const f=rate()=='50/25'?25:rate()=='24'?24:30,run=cam.mode=='REC'||cam.mode=='PLAY'?cam.n:0,[h,mi,s,fr]=cam.tcg;let q=((h*60+mi)*60+s)*f+fr+Math.floor(run);const F=q%f;q=Math.floor(q/f);return `${two(Math.floor(q/3600)%24)}:${two(Math.floor(q/60)%60)}:${two(q%60)}${drop()?'.':':'}${two(F)}`}
const ubTxt=()=>cam.ub.map(hex).join('').replace(/(..)(?=.)/g,'$1 ');
const bl=()=>Math.floor(now()/400)%2==1;
function view(){const T=now(),on=k=>V(LV+k)=='ON',H=hdv(),g=gain(),ub=cam.tcd=='UB',play=cam.vtr||!['STBY','REC','---'].includes(cam.mode)&&/PLAY|STL|FWD|REV/.test(cam.mode),bk=V(CP+'BLACK'),mode=cam.mode,cg=V(AP+'COLOR GAIN'),ii=V(LV+'F.NO/IRIS IND.'),br=V(LV+'BATTERY INFO.'),b=V(LV+'SAFETY ZONE');
 const dm=V(TD+'DISPLAY MODE'),dsp=V(TD+'DISPLAY')=='ON'&&(dm=='BARS+CAM'||(dm=='BARS')==bars()),ds=V(TD+'DISPLAY STYLE'),s1080=V(VF+'1080I CAMERA')=='ON';
 const o={off:!cam.on,vtr:cam.vtr,st:cam.st,big:cam.disp==1&&on('LCD+VF'),plain:cam.disp==2&&V(LV+'LCD+VF')=='ON',lcdoff:cam.lcdoff,vfoff:!on('LCD+VF')&&!cam.lcdoff,hdv:H,wide:!H&&V(VF+'ASPECT')=='16:9',black:cam.vtr&&!/PLAY|STL|FWD|REV/.test(mode),
  bars:bars()&&!play,ev:play?0:exposure(),zebra:cam.zebra&&!play,skin:cam.skin&&!play&&!bars(),assist:cam.assist&&!play?{BLUE:'#3f7dff',RED:'#ff3a3a',GREEN:'#38e05a'}[V(LV+'COLOR')]:null,mono:V(LV+'BLACK&WHITE')=='B&W'||cg=='OFF'&&!play,sat:play?0:cg=='MIN'?-10:cg=='MAX'?0:+cg.replace('–','-')||0,
  zone:!play&&b!='OFF'?b:null,centre:V(LV+'CENTER MARK')=='ON',mode,date:dsp&&ds!='TIME'?dateTxt():'',time:dsp&&ds!='DATE'?timeTxt():'',bright:cam.brT>T?(cam.bright>0?'+':'')+String(cam.bright).replace('-','–'):null,
  fmt:on('VIDEO FORMAT')?s1080&&!cam.vtr?'':rec():'',tc:on('TC/UB')?ub?ubTxt():tcTxt():'',tcv:ub?ubTxt():tcTxt(),ub,drop:drop(),gen:ext()?'EXT':{FREE:'FREE',REC:'RECR',REGEN:'REGN'}[cam.gen],lock:ext(),remain:on('TAPE REMAIN')&&cam.tape?'60min':'',tape:cam.tape,
  meter:on('AUDIO'),khz:H?'48K':V(AU+'AUDIO MODE'),alock:true,batt:br=='VOLTAGE'?'12.2V':'',ref12:V(AU+'AUDIO REF.LEVEL')=='–12dB',nd:on('FILTER')&&cam.nd!='OFF'?'ND'+cam.nd:'',iris:ii=='OFF'?'':'F'+cam.F,imark:ii=='F.NO+IND.'?cam.F<5.6?'u':cam.F>5.6?'d':'o':'',
  fn:cam.assist?'FOCUS':cam.skin?'SKIN AREA':'',auto:cam.full?'FAS':g=='ALC'?'ALC':cam.shOn&&cam.shi?'S':'',gain:cam.full||g=='ALC'||g=='0dB'?'':g,faw:faw()?'FAW':'',ae:V(CO+'AE LEVEL')!='NORMAL'?'I':'',sd:V(CP+'SKIN DETECT')=='ON'||cam.skin?'SD':'',blk:bk!='NORMAL'?'B':'',
  event:cam.evT>T?cam.event:'',awb:cam.awb,bl:bl(),mirror:V(LV+'LCD MIRROR MODE')=='MIRROR'};
 if(play){for(const k of ['fn','auto','gain','faw','ae','sd','blk'])o[k]='';o.st=o.vtr?1:o.st}
 if(cam.st==2)o.rows=[['FILE',fname('CAM1')],['FULL AUTO',cam.full?'ON':'OFF'],['GAIN',`${g}(L:${['L','M','H'].map((k,n)=>['','M:','H:'][n]+V(SW+'GAIN '+k).replace('dB','')).join('')})`],['SHUTTER',cam.full||g=='ALC'?'EEI':cam.shOn?V(SW+'SHUTTER')=='STEP'?shTxt(shut()):'VARIABLE':'OFF'],['WHT.BAL',faw()?'FAW':(cam.wsw=='PRST'?'PRESET':cam.wsw)+'['+(wbt()||'')+']'],['AE LEVEL',ev1(V(CO+'AE LEVEL'))],['FILTER',{OFF:'OFF',1:'ND1 [1/4ND]',2:'ND2 [1/16ND]'}[cam.nd]],['ZEBRA',V(LV+'ZEBRA')],['REMAIN','60min'],['AUDIO',o.khz.toLowerCase()+`(CH1${cam.asel[1][0]=='A'||cam.full?'A':'M'} CH2${cam.asel[2][0]=='A'||cam.full?'A':'M'})`]];
 if(cam.st==3)o.rows=[...[1,2,3].map(n=>['USER'+n,V(SW+'USER'+n)]),['LENS RET',V(SW+'LENS RET')]];
 if(cam.on&&cam.msgs){o.msgs=cam.msgs.l;o.mtitle=cam.msgs.t}
 if(cam.tcp){o.tcp=cam.tcp;o.big=true}
 if(m&&cam.on){const L=m.of&&lay(m.of);o.menu={title:title(),x:m.of?m.rate?18:L?.x||COL[key(m.of)]:17,box:m.of&&key(m.of)=='SKIN COLOR ADJUST'?1:0,note:m.rate?'CHANGE THE SYSTEM':'',rows:rows().map((r,n)=>{if(!r)return null;const q={t:r.t,d:r.d||0,cur:n==m.cur||r.ed&&!r.i};if(r.v!=null){q.v=r.v;if(r.dig){q.dig=r.dig;q.sep=r.sep;q.i=r.di}q.ed=r.ed||m.rate&&(n==(m.ed.k=='val'?0:1))}if(m.ed?.k=='ex'&&!m.rate&&r.i==m.ed.it)q.cur=false;return q})}}
 return o}
const ev1=v=>/^[123]$/.test(v)?'+'+v:v;

const g=cv.getContext('2d');
function draw(){const st=view();drawScreen(g,640,480,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*');const run=cam.on&&(cam.mode=='REC'||cam.mode=='PLAY'||m?.ed||cam.tcp);if(run&&!tick)tick=setInterval(()=>{if(cam.mode=='REC'||cam.mode=='PLAY')cam.n=(now()-cam.t0)*30/1000;draw()},400);if(!run&&tick){clearInterval(tick);tick=0}}
let tick=0;

/* ---------- explanation under the screen ---------- */
let lastTip='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'',pg=p=>[p].flat().map(q=>pageOf(q,M)).map(p=>` <a href="${PDF+(p+4)}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
 const S=[['Status 0','Only what differs from normal.'],['Status 1','Also the format, time code, tape, sound and battery.'],['Status 2','The settings of the camera.'],['Status 3','The jobs of the USER buttons and the RET button.'],['Status 4','Only the tape mode, the date and time, and messages.']][cam.st];
 if(!cam.on)h=`<b>Camera off</b><p>Set POWER to ON to start.</p><p>${pg(15)}</p>`;
 else if(cam.tcp)h=`<b>Time code preset without the menu</b><p>Turn the dial to change the blinking digits and press it for the next ones. USER2 puts all digits at 0. USER3 stores them.</p><p>${pg(46)}</p>`;
 else if(!m)h=cam.disp==1&&V(LV+'LCD+VF')=='ON'?`<b>Large readings on the monitor</b><p>The viewfinder keeps the picture. DISPLAY goes to the next view.</p><p>${pg(29)}</p>`:cam.vtr?`<b>VTR mode</b><p>For playing tapes. Press PLAY/STILL to start. Hold STATUS for the shorter menu of this mode.</p><p>${pg([28,62])}</p>`:`<b>${S[0]}</b><p>${S[1]} STATUS goes to the next screen. Hold STATUS for the menu. Readings such as the tape time are examples from the manual. The picture is our own drawing.</p><p>${pg(cam.st==0?[23,24]:cam.st==1?[25,26]:27)}</p>`;
 else{const r=rows()[m.cur]||{};const i=m.rate?ALL[VF+'FRAME RATE']:r.i||r.ex;
  if(r.exit)h=`<b>EXIT</b><p>Closes the menu.</p><p>${pg(76)}</p>`;else if(r.back)h=`<b>PAGE BACK</b><p>Goes back one page.</p><p>${pg(75)}</p>`;else if(r.next)h=`<b>NEXT PAGE</b><p>Goes to the next page of this menu.</p><p>${pg(75)}</p>`;
  else if(i){const f=fix(i),P=pagesOf(i,M).map(p=>` <a href="${PDF+(p+4)}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');h=`<b>${i.path.split('>').join(' › ')}</b><p>${i.what}</p>${f?`<p>${f.why}</p>`:i.w?`<p>${i.w}</p>`:''}${i.opts?.length>1&&!i.f&&!/^(file|reset|rec)$/.test(i.a)?`<p>Factory setting: ${i.o.split('|').find(x=>x[0]=='*').slice(1)}</p>`:''}<p>${P}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=lastTip){$('tip').innerHTML=h;lastTip=h}}

/* ---------- switches ---------- */
const SWS=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['FULL AUTO',['ON','OFF'],()=>cam.full?'ON':'OFF','full'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['WHT.BAL',['B','A','PRST'],()=>cam.wsw,'wbsw'],['ND FILTER',['2','1','OFF'],()=>cam.nd,'nd'],['ZEBRA',['ON','OFF'],()=>cam.zebra?'ON':'OFF','zebra'],['Lens IRIS',['A','M'],()=>cam.irisA?'A':'M','irissw'],['TC DISPLAY',['TC','UB'],()=>cam.tcd,'tcd'],['TC GENE.',['FREE','REC','REGEN'],()=>cam.gen,'gen'],['AUDIO SELECT CH-1',['AUTO','MANU'],()=>cam.asel[1],'asel1'],['AUDIO SELECT CH-2',['AUTO','MANU'],()=>cam.asel[2],'asel2'],['REC LOCK',['Lock','Off'],()=>cam.lock?'Lock':'Off','lock']];
$('sws').innerHTML=SWS.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SWS.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- buttons ---------- */
function recBtn(from){if(from=='top'&&cam.lock){event('REC SWITCH LOCKED');return}if(!cam.tape){event('NO TAPE');return}if(cam.vtr){say('Press CAM/VTR first to go back to camera mode');return}
 if(from=='side'&&V(OT+'1394 REC TRIG.')=='SPLIT'){say('With SPLIT this button starts only the recorder on the IEEE1394 connector');return}
 if(V(VF+'1080I CAMERA')=='ON'){event('1080I REC INVALID');return}cam.tcp=null;if(cam.mode=='REC'){cam.mode='STBY'}else if(cam.mode=='STBY'||cam.mode=='STOP'){if(m?.of&&/^(VIDEO|AUDIO|TC|FILE)/.test(m.of.path))m=null;cam.mode='REC';cam.t0=now()-cam.n*1000/30}}
function focus(){cam.assist=!cam.assist;event('FOCUS ASSIST '+(cam.assist?'ON':'OFF'));if(cam.assist&&V(LV+'FOCUS ASSIST')=='ACCU-FOCUS')say('ACCU-FOCUS also makes the depth of field smaller for about 10 seconds')}
function user(n){const f=V(SW+'USER'+n);let q;
 if(cam.vtr){say('The USER buttons work in camera mode only');return}
 if(f=='BARS'){if(cam.full)say('Not in FULL AUTO');else ALL[CO+'BARS'].v^=1}else if(f=='PRESET TEMP'){ALL[CO+'PRESET TEMP.'].v^=1;if(cam.wsw=='PRST')event('WHITE BAL PRST ['+V(CO+'PRESET TEMP.')+']')}
 else if(f.startsWith('AE')){const i=ALL[CO+'AE LEVEL'];i.v=Math.max(0,Math.min(6,i.v+(f.endsWith('+')?1:-1)));event('AE LEVEL '+ev1(V(i.path)))}
 else if(f=='RET')say('Shows the return picture as long as you hold the button');else if(f=='LOAD FILE')open(ALL[FM+'LOAD FILE']);
 else if(q=/^B\.(STRETCH|COMPRESS)(\d)/.exec(f)){const on=V(CP+'BLACK')==q[1]&&V(CP+q[1]+' LEVEL')=='LEVEL'+q[2];setV(CP+'BLACK',on?'NORMAL':q[1]);setV(CP+q[1]+' LEVEL','LEVEL'+q[2]);event(on?'BLACK NORMAL':'BLACK '+q[1]+' '+q[2])}
 else say('No job is given to this button yet. Pick one under SWITCH MODE')}
function dial(d){if(cam.vtr)return;if(cam.full){say('The shutter is automatic in FULL AUTO');return}if(V(SW+'SHUTTER')=='VARIABLE'){say('With VARIABLE the speed changes in very small steps. That is not acted out here.');return}
 const q=steps();if(cam.shT>now()){cam.shi=Math.max(-q.b,Math.min(q.l.length-1-q.b,cam.shi+d));cam.shOn=true}later('shT',3000);event(cam.shOn?'SHUTTER '+shTxt(shut()):`SHUTTER OFF [${q.l[q.b]}]`)}
function vtr(k){if(!cam.tape){event('NO TAPE');return}if(cam.mode=='REC'){if(k=='stop')say('REC ends the recording');return}const md=cam.mode;
 if(k=='stop'){cam.mode=!cam.vtr&&md=='STOP'?'STBY':'STOP';if(cam.vtr)cam.mode='STOP';cam.assist=false;return}
 if(!cam.vtr&&md=='STBY'){say('In camera mode press STOP first');return}
 if(k=='play'){cam.mode=md=='PLAY'?'STL':'PLAY';if(cam.mode=='PLAY')cam.t0=now()-cam.n*1000/30;return}
 const n=/^(FWD|REV)(\d)/.exec(md),w=k=='ff'?'FWD':'REV';if(/PLAY|STL|FWD|REV/.test(md))cam.mode=w+(n&&n[1]==w?n[2]%3+1:1);else if(!cam.vtr)event('SWITCH TO VTR MODE');else cam.mode=k=='ff'?'FF':'REW'}
function act(a){sayT='';const [c,v]=a.split(/:(.*)/);if(!cam.on&&c!='power'){draw();return}if(cam.msgs&&c!='power'){draw();return}
 const P=cam.tcp;if(P&&/^(up|down|press|user|status)$/.test(c)){const ub=cam.tcd=='UB',max=ub?Array(8).fill(15):[23,59,59,29],n=P.v.length;if(c=='up'||c=='down')P.v[P.i]=(P.v[P.i]+(c=='up'?1:max[P.i]))%(max[P.i]+1);else if(c=='press')P.i=(P.i+1)%n;else if(v=='2'){P.v=P.v.map(()=>0);P.i=0}else if(v=='3'){if(ub)cam.ub=P.v;else{cam.tcg=P.v;cam.n=0}cam.tcp=null}draw();return}
 if(P&&/^(tcd|mode|vtr|rec|tcdirect)$/.test(c))cam.tcp=null;
 switch(c){
 case 'power':cam.on=v=='ON';if(!cam.on){m=null;msgN++;Object.assign(cam,{msgs:null,tcp:null,vtr:false,assist:false,skin:false,awb:null,mode:cam.tape?'STBY':'---'});setV(CO+'BARS','OFF')}break;
 case 'close':m=null;cam.tcp=null;if(cam.disp==1)cam.disp=0;break;
 case 'status':if(m)m=null;else if(cam.vtr)say('In VTR mode there is one status screen');else cam.st=(cam.st+1)%5;break;
 case 'menu':if(m)m=null;else open(null);break;
 case 'up':case 'down':{const d=c=='up'?1:-1;if(m)turn(d);else dial(d);break}
 case 'press':if(m)press();else if(cam.vtr||cam.full)say(cam.vtr?'Works in camera mode':'The shutter is automatic in FULL AUTO');else{cam.shOn=!cam.shOn;event(cam.shOn?'SHUTTER '+shTxt(shut()):`SHUTTER OFF [${steps().l[steps().b]}]`)}break;
 case 'user':if(m){if(v=='1')turn(1);else if(v=='2')turn(-1);else press()}else user(v);break;
 case 'tcdirect':if(m||cam.mode=='REC'||ext()||cam.gen=='REGEN'||V(TC+'TC DUPLI.')=='ON'){say('Not possible now: close the menu, stop recording, and check that TC GENE. is not at REGEN'+(M=='250'?', TCG SOURCE is INTERNAL':'')+' and TC DUPLI. is OFF');break}cam.tcp={v:[...(cam.tcd=='UB'?cam.ub:cam.tcg)],i:0};break;
 case 'tczero':if(m)break;cam.tcg=[0,0,0,0];cam.n=0;event('TC ZERO PRESET');break;
 case 'assist':if(!cam.vtr)focus();else say('Works in camera mode');break;
 case 'ret':if(V(SW+'LENS RET')=='FOCUS ASSIST')focus();else say(cam.mode=='STBY'&&!cam.vtr?'In standby, RET plays the last seconds of the recording so that you can check it':'Shows the return picture as long as you hold it');break;
 case 'mode':if(cam.mode=='REC'){say('Stop recording first');break}m=null;cam.vtr=!cam.vtr;cam.assist=cam.skin=false;cam.mode=!cam.tape?'---':cam.vtr?'STOP':'STBY';break;
 case 'display':if(V(LV+'LCD+VF')!='ON'){say('Works only when LCD+VF is ON in the menu');break}if(!m)cam.disp=(cam.disp+2)%3;break;
 case 'displayhold':cam.lcdoff=!cam.lcdoff;say(cam.lcdoff?'The monitor is off. Hold DISPLAY again to switch it on':'The monitor is on');break;
 case 'rec':recBtn(v);break;
 case 'lock':cam.lock=v?v=='Lock':!cam.lock;event('REC SWITCH '+(cam.lock?'LOCKED':'UNLOCKED'));break;
 case 'eject':if(cam.mode=='REC'){say('The cassette cover does not open while you record');break}cam.tape=!cam.tape;cam.mode=cam.tape?cam.vtr?'STOP':'STBY':'---';say(cam.tape?'A cassette is in':'The cassette cover opens. Press again to put a cassette in');break;
 case 'vtr':vtr(v);break;
 case 'zebra':cam.zebra=v?v=='ON':!cam.zebra;event('ZEBRA '+(cam.zebra?'ON':'OFF'));break;
 case 'skin':cam.skin=!cam.skin;if(cam.skin){cam.zebra=false;say('It shows as long as you hold the switch. Press again to let go')}break;
 case 'awb':if(cam.vtr||cam.wsw=='PRST'||cam.full||faw()||bars()){say(cam.wsw=='PRST'?'Set WHT.BAL to A or B first':'Not in FULL AUTO, FAW, colour bars or VTR mode');break}{const k=cam.wsw;cam.awb=['AUTO WHITE '+k,'OPERATION'];setTimeout(()=>{cam['mem'+k]='3200K';setV(WB+'WHITE PAINT<R>','NORMAL');setV(WB+'WHITE PAINT<B>','NORMAL');cam.awb=['AUTO WHITE '+k,'OK','3200K'];draw();setTimeout(()=>{cam.awb=null;draw()},3500)},1500)}break;
 case 'full':cam.full=v?v=='ON':!cam.full;event('FULL AUTO '+(cam.full?'ON':'OFF'));break;
 case 'gainsw':cam.gsw=v;if(cam.full)say('In FULL AUTO the gain is automatic');else event('GAIN '+gain().replace('dB',' dB'));break;
 case 'wbsw':cam.wsw=v;if(cam.full)say('In FULL AUTO the white balance is automatic');else event('WHITE BAL '+v+(faw()?' [FAW]':wbt()?' ['+wbt()+']':''));break;
 case 'nd':cam.nd=v;event({OFF:'FILTER OFF',1:'FILTER ND 1 [1/4ND]',2:'FILTER ND 2 [1/16ND]'}[v]);break;
 case 'irissw':cam.irisA=v?v=='A':!cam.irisA;break;
 case 'irisbtn':if(cam.irisA||cam.full)say('The iris is already automatic');else{cam.F=5.6;say('The iris is automatic as long as you hold the button')}break;
 case 'irisopen':case 'irisclose':if(cam.irisA){say('Set the IRIS switch on the lens to M first');break}{const i=FN.indexOf(cam.F);cam.F=FN[Math.max(0,Math.min(FN.length-1,i+(c=='irisopen'?-1:1)))];if(V(LV+'F.NO/IRIS IND.')=='OFF')say('The iris moved to F'+cam.F+'. Switch on F.NO/IRIS IND. to see it in status 1')}break;
 case 'tcd':cam.tcd=v;break;case 'gen':cam.gen=v;break;case 'asel1':cam.asel[1]=v;break;case 'asel2':cam.asel[2]=v;break;
 case 'bright':cam.bright=v=='0'?0:Math.max(-5,Math.min(5,cam.bright+(v=='+'?1:-1)));later('brT',3000);break;
 }
 draw()}
/* jump to a setting: open its page and put the cursor on it */
function go(path){sayT='';cam.on=true;cam.msgs=null;msgN++;cam.tcp=null;const it=ALL[path];if(!it){m=null;draw();return}
 const inV=/PB AUDIO CH/.test(path);if(inV!=cam.vtr&&(inV||cam.mode!='REC')){cam.vtr=inV;cam.mode=cam.tape?inV?'STOP':'STBY':'---'}
 if(hidden(it))setRate(/UB REC/.test(path)?'50/25':'60/30');
 const of=it.up,L=of&&lay(of);open(of,L?Math.max(0,L.l.findIndex(l=>l.split(',').includes(key(it)))):0,it);if(m.cur<0)m.cur=0;draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*480;if(!m){act('menu');return}if(m.ed||cam.msgs){act('press');return}const n=Math.round((y-27)/38.45)-(key(m.of||{n:''})=='SKIN COLOR ADJUST'?8:1),q=rows()[n];if(q&&!q.no){if(n==m.cur)act('press');else{sayT='';m.cur=n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',Enter:'press',Escape:'status',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
