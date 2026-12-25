/* Working menus of the JVC GY-DV550. How they move: JVC's instructions SC96999-002, camera menu page 77, files 82 and 85, VCR setup menu 73, hour meter 102.
   Buttons and switches: pages 10 to 20. Side display: 16 and 24. Viewfinder: 27 to 31. White balance: 47. Clock and time code: 43 and 63. Playback: 60 and 61. Scene finder: 66 to 69. */
{
const $=i=>document.getElementById(i),cv=$('c'),cd=$('d');
const PDF='https://manuals.jvckenwood.com/download/files/SC96999-002.pdf#page=';
const prep=(l,path,up)=>l.map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,x={...i,up,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),d0:o?Math.max(0,o.findIndex(v=>v[0]=='*')):-1};x.v=x.d0;x.s=i.s?prep(i.s,p,x):null;return x});
const TREE=prep(CAMS,[],null),VT=prep(VCRS,['VCR'],null),ALL={};(function walk(l){for(const i of l){ALL[i.path]=i;if(i.s)walk(i.s)}})([...TREE,...VT]);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0)i.v=n},vv=n=>V('VCR>'+n[0]+'00>'+n);
const VF='VF DISPLAY MENU>',OP='OPERATION MENU>',PR='PROCESS MENU>',AP=PR+'ADVANCED PROCESS>',SK=AP+'SKIN COLOR ADJUST>',FM='FILE MANAGE>',TD='TIME DATE MENU>',SF='SCENE FILE';
const FN=['OPEN','F2','F2.8','F4','F5.6','F8','F11','F16','CLOSE'],SH=['OFF','1/100','1/250','1/500','1/1000','1/2000'];
const cam={op:true,pw:'DC IN/BATT',tape:true,mode:'STBY',vtrsw:'STBY',full:false,lolux:false,zebra:false,skin:false,accu:false,out:'OFF',iris:'NORMAL',blk:'NORMAL',irisA:true,F:4,gsw:'L',wsw:'PRST',nd:'1',shi:0,shT:0,st:1,event:'',evT:0,alarm:'',alT:0,awb:null,cnt:'TC',gen:'FREE',light:false,vsel:'INT',vin:'CAM',asel:{1:'AUTO',2:'AUTO'},n:0,t0:0,ctl:0,tc:[0,0,0,0,0,0,0,0],ub:[0,0,0,0,0,0,0,0],clk:[1,0,3,0,0,0],date:[1,2,2,0,2,0,0,0],hold:null,sc:0,mk:false,memA:'',memB:''};
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},event=t=>{cam.event=t;later('evT',2000)},alarm=t=>{cam.alarm=t;later('alT',4000)};
let sayT='',msgN=0;const say=t=>{sayT=t};
const variable=()=>V(OP+'SHUTTER')=='VARIABLE',on=()=>cam.op&&cam.pw!='OFF',aux=()=>cam.vin=='AUX',dv=()=>vv('126')=='IEEE1394',moving=()=>/REC|PLAY|FWD|REV|^FF|REW/.test(cam.mode),play=()=>/PLAY|STL|FWD|REV/.test(cam.mode);
const gain=()=>cam.lolux?'LOLUX':cam.full?'ALC':V(OP+'GAIN '+cam.gsw),faw=()=>cam.full||V(OP+'FAW')==({PRST:'PRESET'}[cam.wsw]||cam.wsw),bars=()=>cam.out=='BARS'&&!cam.full,shTxt=()=>'SHUTTER '+(variable()?'1/60.1':SH[cam.shi]);
const ssf=()=>vv('398')!='OFF',drop=()=>vv('416')=='DROP',clock=()=>vv('516')=='CLOCK';

/* ---------- camera menu ---------- */
let m=null,v=null; /* m: {of, cur, ed, msg}; v: {at, of, it, tmp, hour} */
const NO='- - -';
function fix(i){const p=i.path,is=(...l)=>l.includes(p);
 if(i.x)return {show:NO,why:'No sync signal is connected in this copy, so the line shows - - - and cannot be changed.'};
 if(cam.lolux&&is(PR+'DTL.V/H BAL',PR+'DTL.FREQUENCY',AP+'COLOR MATRIX',AP+'GAMMA')||p==AP+'GAMMA'&&gain()=='18dB')return {show:'FIX',why:cam.lolux?'Fixed while LOLUX is on.':'Fixed while the gain is 18 dB.'};
 if(p==VF+'CENTER MARK'&&V(VF+'SAFETY ZONE')=='OFF')return {show:NO,why:'Only while SAFETY ZONE is on.'};
 if(i.d&&V(TD+'DISPLAY')=='OFF')return {show:NO,why:'Only while DISPLAY is ON.'};
 if(p==SK+'SKIN COLOR RANGE'&&V(SK+'SKIN COLOR DET.')!='EXECUTE')return {why:'Only while SKIN COLOR DET. is at EXECUTE.'};
 return null}
const rows=()=>{const out=(m.of?m.of.s:TREE).map(i=>{const f=fix(i),ed=m.ed&&m.ed.it==i;return {i,fx:f,t:i.n+(i.s?'..':''),v:i.s||i.a?null:ed?m.ed.v:f?.show??V(i.path),ed:ed}});out.push(m.of?{back:1,t:'PAGE BACK'}:{exit:1,t:'EXIT'});return out};
const open=(of,at)=>{v=null;m={of,cur:0,ed:null,msg:''};const r=rows();m.cur=at?Math.max(0,r.findIndex(x=>x.i==at)):Math.max(0,r.findIndex(x=>!x.fx))};
/* scene files. A and B keep changes only after STORE; SETUP and TIME DATE are outside the files */
const own=i=>i.opts&&!/^(VCR|SCENE|FILE|SETUP|TIME)/.test(i.path),snap=()=>Object.fromEntries(Object.values(ALL).filter(own).map(i=>[i.path,i.v])),fact=()=>Object.fromEntries(Object.values(ALL).filter(own).map(i=>[i.path,i.d0]));
const FILES={A:fact(),B:fact(),OFF:fact()},load=f=>{for(const p in FILES[f])ALL[p].v=FILES[f][p]};
const changed=()=>{if(V(SF)=='OFF')FILES.OFF=snap()};
function press(){const r=rows()[m.cur],ed=m.ed;
 if(ed){m.ed=null;const i=ed.it;if(i.path==SF){if(ed.v!=V(SF)){setV(SF,ed.v);load(ed.v);say('File '+ed.v+' is in use')}return}setV(i.path,ed.v);changed();if(i.path==SK+'SKIN COLOR DET.'&&ed.v=='STOP')say('The camera now knows this colour');return}
 if(!r)return;if(r.exit){m=null;return}if(r.back){const of=m.of;open(of.up,of);return}if(r.fx){say(r.fx.why);return}const i=r.i;
 if(i.s){open(i);return}
 if(i.a){const q=i.a=='store'?'STORE OK?':'RESET OK?';if(m.msg!=q){m.msg=q;return}m.msg='';if(i.a=='store'){const f=V(FM+'STORE FILE');FILES[f]=snap();say('Your settings are now in file '+f)}else{const f=V(FM+'RESET FILE');for(const k of f=='ALL'?['A','B','OFF']:[f])FILES[k]=fact();if(f=='ALL'||f==V(SF))load(V(SF));say(f=='ALL'?'All files are back to the factory settings':'File '+f+' is back to the factory settings')}return}
 m.ed={it:i,v:V(i.path)}}
function turn(d){m.msg='';const ed=m.ed;if(!ed){const r=rows();m.cur=Math.max(0,Math.min(r.length-1,m.cur-d));return}const l=ed.it.opts;let n=l.indexOf(ed.v)+d;n=l.length>5?Math.max(0,Math.min(l.length-1,n)):(n+l.length)%l.length;ed.v=l[n];if(!ed.it.f&&ed.it.path!=SF)ed.it.v=n}

/* ---------- VCR setup menu ---------- */
const locked=i=>/REC/.test(cam.mode)&&['126','398'].includes(i.no)?'You cannot change it while you record.':['126','245'].includes(i.no)&&cam.tape&&cam.mode!='STOP'?'Press STOP on top first, or take the cassette out.':i.no=='257'&&v?.tmp['VCR>100>126']==1?'Not while INPUT SELECT is at IEEE1394.':i.no=='398'&&cam.mode=='SAVE'?'Not in SAVE mode.':'';
const vopen=()=>{m=null;cam.hold=null;v={at:0,of:null,it:0,tmp:Object.fromEntries(Object.values(ALL).filter(i=>i.c).map(i=>[i.path,i.v])),hour:false}};
function vkey(k){
 if(k=='menu'){if(!v)vopen();else if(v.set)v=null;else if(v.hour||v.of){v.hour=false;v.of=null}else{v=null;say('The menu closes without saving')}return}
 if(!v||v.set)return;
 if(k=='hold'){if(v.of||v.hour){v.of=null;v.hour=false}else v.at=(v.at+1)%VT.length;return}
 if(k=='shift'){if(v.of)v.it=(v.it+1)%v.of.s.length;else say('Press SELECT first to open the group');return}
 if(k=='advance'){if(v.hour)return;if(!v.of){const o=VT[v.at];if(o.info)v.hour=true;else{v.of=o;v.it=0}return}const i=v.of.s[v.it],w=locked(i);if(w){say(w);return}v.tmp[i.path]=(v.tmp[i.path]+1)%i.opts.length;return}
 if(k=='preset'){if(v.hour){v=null;return}for(const p in v.tmp)ALL[p].v=v.tmp[p];v={set:1};if(ssf())say('With SSF MODE on, the time code runs on from the tape (REGEN)');const my=++msgN;setTimeout(()=>{if(v?.set&&my==msgN){v=null;draw()}},1800)}}

/* ---------- time code, user's bits and clock ---------- */
const two=n=>String(n).padStart(2,'0'),FD=30;
const frames=()=>{const [a,b,c,d,e,f,g,h]=cam.tc;return ((a*10+b)*3600+(c*10+d)*60+e*10+f)*FD+g*10+h+Math.floor(cam.n)};
const tcS=()=>{let q=frames();const f=q%FD;q=Math.floor(q/FD);return two(Math.floor(q/3600)%24)+two(Math.floor(q/60)%60)+two(q%60)+two(f)};
const ctS=()=>{const neg=cam.ctl<0;let q=Math.floor(Math.abs(cam.ctl));const f=q%FD;q=Math.floor(q/FD);return (neg?'-':' ')+Math.floor(q/3600)%10+two(Math.floor(q/60)%60)+two(q%60)+two(f)};
const hexS=()=>cam.ub.map(x=>x.toString(16).toUpperCase()).join('');
const what=()=>cam.cnt=='CTL'?'ctl':clock()?cam.cnt=='TC'?'clk':'date':cam.cnt=='TC'?'tc':'ub';
const MAXD={tc:[2,9,5,9,5,9,2,9],ub:Array(8).fill(15),clk:[2,9,5,9,5,9],date:[1,9,3,9,2,9,9,9]};
const okay=(w,a)=>{const n=i=>a[i]*10+a[i+1];return w=='tc'||w=='clk'?n(0)<24:w=='date'?n(0)>0&&n(0)<13&&n(2)>0&&n(2)<32:!a.every(x=>x==15)};
function tkey(k){const w=what();
 if(k=='hold'){if(cam.hold){cam.hold=null;return}if(w=='ctl'){say('Set the COUNTER switch to TC or UB first');return}cam.hold={w,i:0,a:w=='tc'?[...tcS()].map(Number):[...cam[w]]};return}
 if(!cam.hold){say('Press HOLD first');return}const h=cam.hold;
 if(k=='shift'){h.i=(h.i+1)%h.a.length;return}if(k=='advance'){h.a[h.i]=(h.a[h.i]+1)%(MAXD[h.w][h.i]+1);return}
 if(k=='reset'){h.a=h.a.map(()=>0);return}
 if(!okay(h.w,h.a)){say(h.w=='ub'?"Do not set all digits of the user's bits to F":'This value does not exist. Correct it first');return}
 if(h.w=='tc'){cam.tc=h.a;cam.n=0;cam.t0=now()}else cam[h.w]=h.a;cam.hold=null}

/* ---------- pictures ---------- */
const bl=()=>Math.floor(now()/400)%2==1;
function exposure(){const g=gain(),A=cam.irisA||cam.full,s={LOW:.6,MIDDLE:1,HIGH:1.4}[V(OP+'SPOT L/BACK L')],lv={'BACK L':1,NORMAL:0,'SPOT L':-1}[cam.iris]*s;if(cam.accu)return 3;if(A&&!cam.lolux)return lv;return A?lv:2*Math.log2([1.4,2,2.8,4,5.6,8,11,16,64].reduce((a,x,i)=>i==cam.F?5.6/x:a,1))+(cam.lolux?5:(parseFloat(g.replace('–','-'))||0)/6)-(cam.shi&&!cam.full?Math.log2(+SH[cam.shi].slice(2)/60):0)}
const D=()=>cam.date.join(''),dateTxt=()=>{const a=D(),mm=a.slice(0,2),dd=a.slice(2,4),y=a.slice(4);return {'YY/MM/DD':`${y}/${mm}/${dd}`,'MM/DD/YY':`${mm}/${dd}/${y}`,'DD/MM/YY':`${dd}/${mm}/${y}`}[V(TD+'DATE STYLE')]};
const timeTxt=()=>{const a=cam.clk.join(''),h=+a.slice(0,2),z=':'+a.slice(2,4)+(V(TD+'SEC DISPLAY')=='ON'?':'+a.slice(4):'');return V(TD+'TIME STYLE')=='24HOUR'?two(h)+z:two(h%12||12)+z+(h<12?' AM':' PM')};
function counter(){const h=cam.hold,w=h?h.w:what(),d={lv:cam.tape||on()?[9,8]:[0,0],k48:vv('245')=='48K',k32:vv('245')=='32K',lock:1,sp:1,tape:cam.tape,remain:cam.tape?'030':'',batt:1,bars:7,hold:!!h,blink:h?h.i:null,pb:play(),ndf:!drop()&&w!='ctl'&&!clock(),df:drop()&&w!='ctl'&&!clock(),fwd:/REC|PLAY|FWD|^FF/.test(cam.mode),rev:/REV|REW/.test(cam.mode)};
 if(v){d.menu=1;d.ndf=d.df=0;d.blink=null;d.txt=v.set?'dATA SEt':v.hour?'dH000200':v.of?(()=>{const i=v.of.s[v.it];return i.sg.padEnd(6)+i.c[v.tmp[i.path]]})():{200:' AUdio  ',HM:'Hour    '}[VT[v.at].no]||'';return d}
 if(cam.mode=='INH'){d.txt='rEC InH ';return d}
 const a=h?h.a.map(x=>x.toString(16).toUpperCase()).join(''):{ctl:ctS,tc:tcS,ub:hexS,clk:()=>cam.clk.join(''),date:D}[w]();d.txt=a.padEnd(8);
 if(w=='ctl'||w=='tc'){d.colon=[0,1,2];d.unit='HMSF'}if(w=='clk'){d.colon=[0,1];d.unit='HMS'}return d}
function view(){const T=now(),g=gain(),b=V(VF+'SAFETY ZONE'),P=play(),X=aux()||dv(),o={off:!on(),st:P?-1:X&&cam.st==2?0:cam.st,black:X&&!P,bars:bars()&&!P,wide:V(OP+'ASPECT RATIO')=='LETTER'&&!P&&!X,ev:P||X?0:exposure(),zebra:cam.zebra&&!P&&!X,skin:cam.skin&&!P&&!bars()&&!X,zone:b!='OFF'?b:null,centre:V(VF+'CENTER MARK')=='ON',bl:bl(),light:cam.light,rec:cam.mode=='REC',mode:cam.mode=='INH'?'STOP':/^F(F|WD)/.test(cam.mode)?'FF':/^RE[VW]/.test(cam.mode)?'REW':cam.mode,full:cam.full,op:cam.mode=='SAVE'?'o':'g'};
 if(!P){const dm=V(TD+'DISPLAY MODE'),ds=V(TD+'DISP STYLE');if(V(TD+'DISPLAY')=='ON'&&(dm=='BARS+CAM'||(dm=='BAR')==bars())){o.date=ds!='TIME'?dateTxt():'';o.time=ds!='DATE'?timeTxt():''}
  o.shut=cam.shT>T&&!m&&!v?shTxt():'';
  o.fn=aux()?'AUX':dv()?'IEEE 1394':cam.accu?'ACCU-FOCUS':cam.skin?'SKIN AREA':cam.full?'FAS':g=='ALC'?'ALC':cam.shi||variable()?'S':'';o.fnb=(cam.accu||cam.skin)&&!X;
  if(!X){o.gain=g=='LOLUX'?'L':g=='ALC'||g=='0dB'?'':'G';o.faw=faw()&&!cam.full?'F':'';o.ae=cam.iris!='NORMAL'?'I':'';o.sd=V(PR+'SKIN DTL DETECT')=='ON'?'SD':'';o.blk=cam.blk!='NORMAL'?'B':'';o.event=cam.evT>T?cam.event:'';o.awb=cam.awb;
   o.sel=cam.vsel;o.rec2=cam.mode=='REC'&&cam.vsel!='INT'?'REC2':'';const f=V(VF+'F.NO/FILTER');o.iris=f=='F.NO'?cam.accu?'OPEN':FN[cam.F]:f=='FILTER'?'FIL'+cam.nd:''}else o.sel='INT';
  o.meter=V(VF+'AUDIO DISPLAY')=='ON';o.remain=V(VF+'REC TIME')=='TC'?tcS().replace(/(..)(?=.)/g,'$1:'):cam.tape?'< 30':'';o.batt='12.4V';o.alarm2=cam.alT>T?cam.alarm:'';o.ssf=ssf()?(vv('398')=='CUE MODE'?'C:':'M:')+String(cam.sc).padStart(3,'0'):'';
  o.rows=[['SCENE FILE',V(SF)],['WHITE BAL',faw()?'FAW':cam.wsw=='PRST'?'PRESET':cam.wsw],['FILTER',{1:'3.2K',2:'5.6K+1/8ND',3:'5.6K+1/64ND'}[cam.nd]],['SHUTTER',g=='ALC'?'EEI':variable()?'1/60.1':SH[cam.shi]],['GAIN',g.replace('–','-')],['IRIS LEVEL',cam.iris],['IRIS DETECT','NORMAL'],['FULL AUTO',cam.full?'ON':'OFF'],['REC TIME',o.remain.replace(' ','')]]}
 if(on()){if(m){const tt=m.of?m.of.t:'CAMERA MENU',sk=tt=='SKIN COLOR ADJUST';o.menu={title:sk?`-- ${tt} --`:`--- ${tt} ---`,box:sk?1:0,sub:m.of&&!m.of.g&&!sk?'SCENE FILE '+V(SF):'',msg:m.msg,rows:rows().map((r,n)=>({t:r.t,v:r.v,ed:r.ed,cur:n==m.cur}))}}
  if(v)o.vmenu=v.set?{set:1}:v.hour?{hour:1}:v.of?{at:v.it,items:v.of.s.map(i=>[i.no,i.nm,i.opts[v.tmp[i.path]].replace('–','-')])}:{at:v.at,groups:VT.map(i=>[i.no,i.nm])};o.dsp=counter()}
 return o}

const g=cv.getContext('2d'),gd=cd.getContext('2d');let tick=0,last=0;
function draw(){const s=view();drawScreen(g,640,480,s);drawCounter(gd,1000,520,s);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(s))}}},'*');const run=on()&&(moving()||m?.ed||v&&!v.set||cam.hold||cam.awb?.[2]||cam.accu||cam.skin);
 if(run&&!tick){last=now();tick=setInterval(()=>{const d=(now()-last)*FD/1000;last=now();const k={REC:1,PLAY:1,FWD:10,REV:-10,FF:17,REW:-17}[cam.mode]||0;cam.ctl+=d*k;if(cam.mode=='REC'||cam.gen=='FREE'&&!ssf()&&!play())cam.n+=d;draw()},400)}if(!run&&tick){clearInterval(tick);tick=0}}

/* ---------- explanation under the screen ---------- */
let lastTip='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'',pg=p=>[p].flat().map(p=>` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
 const S=[['Status 0','Only what differs from normal. An empty screen means that everything is at its normal position.'],['Status 1','Also the state of the tape, the recorder in use, the tape time and the battery voltage. The VF DISPLAY MENU adds the iris or filter and the level bars.'],['Status 2','A list of the camera settings. The manual does not explain the line IRIS DETECT.']][cam.st];
 if(!on())h=`<b>Camera off</b><p>Set POWER to DC IN/BATT and then OPERATE to ON.</p><p>${pg(41)}</p>`;
 else if(v){const i=v.of?v.of.s[v.it]:VT[v.at];
  if(v.set)h=`<b>DATA SET</b><p>The settings are saved.</p><p>${pg(73)}</p>`;
  else if(v.hour)h=`<b>Hour meter</b><p>The hours that the head drum has run. 200 hours is the example in the manual. PRESET (DATA SET) goes back to the normal picture, MENU to the groups.</p><p>${pg(102)}</p>`;
  else if(v.of){const w=locked(i);h=`<b>VCR setup menu › ${v.of.n} › ${i.n}</b><p>${i.what}</p>${i.w?`<p>${i.w}</p>`:''}${w?`<p>${w}</p>`:''}<p>Factory setting: ${i.opts[i.d0]}. ADVANCE (SELECT) changes it, SHIFT (ITEM) goes to the next item, PRESET (DATA SET) saves.</p><p>${pg(pagesOf(i))}</p>`}
  else h=`<b>VCR setup menu › ${i.n}</b><p>${i.what}</p><p>HOLD (GROUP) goes to the next group, ADVANCE (SELECT) opens it.${/200|HM/.test(i.no)?'':' The manual does not picture how the side display writes this group name, so the figures stay empty here.'}</p><p>${pg(i.info?102:[72,73])}</p>`}
 else if(m){const r=rows()[m.cur]||{},i=r.i;
  if(r.exit)h=`<b>EXIT</b><p>Closes the menu.</p><p>${pg(77)}</p>`;else if(r.back)h=`<b>PAGE BACK</b><p>Goes back one page.</p><p>${pg(77)}</p>`;
  else{const f=fix(i);h=`<b>${i.path.replace(/>/g,' › ')}</b><p>${i.what}</p>${f?`<p>${f.why}</p>`:i.w?`<p>${i.w}</p>`:''}${i.opts&&!i.f&&i.path!=SF?`<p>Initial setting: ${i.opts[i.d0]}</p>`:''}${i.a?`<p>${i.ot}.</p>`:''}<p>${pg(pagesOf(i))}</p>`}}
 else if(cam.hold)h=`<b>Setting the ${{tc:'time code',ub:"user's bits",clk:'time',date:'date'}[cam.hold.w]}</b><p>ADVANCE raises the blinking figure, SHIFT goes to the next one, PRESET saves. RESET puts all figures at zero. HOLD stops without saving.</p><p>${pg(/tc|ub/.test(cam.hold.w)?63:43)}</p>`;
 else if(play())h=`<b>Playback</b><p>The viewfinder shows the tape without texts. The picture here is only a drawing. FF and REW search at about 10 times normal speed.</p><p>${pg([27,60,61])}</p>`;
 else if(aux()||dv())h=`<b>${aux()?'External video':'Video from the DV connector'}</b><p>The camera now records what comes in on ${aux()?'GENLOCK/AUX IN':'the DV connector'}. This copy has no signal there, so the picture stays black. There is no status 2 and there are no camera readings.</p><p>${pg(aux()?57:[28,70])}</p>`;
 else h=`<b>${S[0]}</b><p>${S[1]} STATUS goes to the next screen. Hold STATUS for the camera menu, or press MENU for the VCR setup menu. Tape time, voltage and level bars are examples. The picture is our own drawing.</p><p>${pg([27,28+(cam.st?1:0)])}</p>`;
 h=h.replace('</b>','</b>'+add);if(h!=lastTip){$('tip').innerHTML=h;lastTip=h}}

/* ---------- switches ---------- */
const SWS=[['POWER (rear)',['RM','OFF','DC IN/BATT'],()=>cam.pw,'pw'],['OPERATE',['ON','OFF'],()=>cam.op?'ON':'OFF','power'],['VTR',['STBY','SAVE'],()=>cam.vtrsw,'vtrsw'],['FULL AUTO',['ON','OFF'],()=>cam.full?'ON':'OFF','full'],['LOLUX',['ON','OFF'],()=>cam.lolux?'ON':'OFF','lolux'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['OUTPUT',['CAM, AUTO KNEE ON','CAM, AUTO KNEE OFF','BARS'],()=>({BARS:'BARS',OFF:'CAM, AUTO KNEE OFF',ON:'CAM, AUTO KNEE ON'})[cam.out],'out'],['WHT.BAL',['B','A','PRST'],()=>cam.wsw,'wbsw'],['AUTO IRIS',['BACK L','NORMAL','SPOT L'],()=>cam.iris,'autoiris'],['BLACK',['STRETCH','NORMAL','COMPRESS'],()=>cam.blk,'black'],['FILTER',['1','2','3'],()=>cam.nd,'nd'],['ZEBRA',['ON','OFF'],()=>cam.zebra?'ON':'OFF','zebra'],['Lens iris',['A','M'],()=>cam.irisA?'A':'M','irissw'],['COUNTER',['CTL','TC','UB'],()=>cam.cnt,'cnt'],['LIGHT',['ON','OFF'],()=>cam.light?'ON':'OFF','light'],['TC GENE.',['REC','FREE','REGEN'],()=>cam.gen,'gen'],['VTR SELECT',['INT','PARA','EXT'],()=>cam.vsel,'vsel'],['VTR INPUT',['CAM','AUX'],()=>cam.vin,'vin'],['AUDIO SELECT CH-1',['AUTO','MANUAL'],()=>cam.asel[1],'asel1'],['AUDIO SELECT CH-2',['AUTO','MANUAL'],()=>cam.asel[2],'asel2']];
$('sws').innerHTML=SWS.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SWS.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((x,j)=>b[j].setAttribute('aria-pressed',f()==x))});

/* ---------- buttons ---------- */
const idle=()=>cam.vtrsw=='SAVE'&&!ssf()?'SAVE':'STBY';
function trigger(){if(!cam.tape){alarm('NO TAPE');return}if(cam.mode=='REC'){cam.mode=idle();if(cam.mk){cam.mk=false;cam.sc++}else if(vv('398')=='CUE MODE')cam.sc++;return}if(/STBY|SAVE|STOP/.test(cam.mode)){if(cam.mode=='SAVE')say('From SAVE the recording starts a few seconds later than from STBY');cam.mode='REC';cam.st=cam.st||0}else say('Press STOP first')}
function vtr(k){const md=cam.mode;if(k=='log'){say('LOG works together with another button: with REW it writes the scene data to the tape, with RESET it clears them, with CONTINUE the tape goes to the end of the last scene');return}
 if(!cam.tape){alarm('NO TAPE');return}if(md=='REC'){if(k=='stop')cam.mode='STOP';else say('While you record, only STOP and EJECT work here');return}
 if(k=='stop'){cam.mode='STOP';return}if(k=='play'){if(md=='STBY'||md=='SAVE'){say('Press STOP first to leave recording standby');return}cam.mode='PLAY';return}
 if(k=='still'){if(md=='STBY'||md=='SAVE')say('Press STOP first to leave recording standby');else cam.mode='STL';return}
 cam.mode=play()?k=='ff'?'FWD':'REV':/STBY|SAVE/.test(md)?(say('Press STOP first to leave recording standby'),md):k=='ff'?'FF':'REW'}
function awb(){if(faw()||cam.wsw=='PRST'||bars()){say(cam.wsw=='PRST'&&!faw()?'Set WHT.BAL to A or B first':'Not in FULL AUTO, FAW or colour bars');return}
 const k=cam.wsw;cam.awb=['AUTO WHITE '+k,'OPERATION'];setTimeout(()=>{if(!cam.awb)return;cam['mem'+k]='3200K';cam.awb=['AUTO WHITE '+k,'OK <3200K>'];draw();setTimeout(()=>{cam.awb=null;draw()},5000)},1500)}
function act(a){sayT='';const [c,x]=a.split(/:(.*)/),yes=o=>x?x=='ON':!o,X=aux()||dv();if(!on()&&!/^(power|pw|close)$/.test(c)){draw();return}
 switch(c){
 case 'power':if(x=='OFF'&&cam.mode=='REC')say('Never switch off during a recording. The tape can be damaged');cam.op=yes(cam.op);m=v=cam.awb=cam.hold=null;cam.accu=cam.skin=false;cam.mode=cam.tape?idle():'STOP';if(cam.op&&cam.pw=='OFF')say('Set the POWER switch on the rear unit first');break;
 case 'pw':if(x=='OFF'&&cam.tape&&cam.op)say('Switch OPERATE to OFF first when a tape is in');if(x=='RM')say('RM takes the power from a camera control unit on the VTR/RM connector. This copy acts as if one is connected');cam.pw=x;m=v=null;break;
 case 'close':m=v=null;cam.hold=null;break;
 case 'status':if(m)m=null;else if(v)say('Press MENU to leave the VCR setup menu');else cam.st=(cam.st+1)%(X?2:3);break;
 case 'menu':if(m)m=null;else open(null);break;
 case 'vmenu':vkey('menu');break;
 case 'hold':case 'shift':case 'advance':case 'preset':v?vkey(c):tkey(c);break;
 case 'reset':if(cam.hold)tkey('reset');else if(cam.cnt=='CTL')cam.ctl=0;else say('RESET sets the CTL counter to zero. Set the COUNTER switch to CTL to see it');break;
 case 'continue':say('CONTINUE only works together with LOG, in stop: the tape goes to the end of the last stored scene');break;
 case 'up':case 'down':if(m)turn(c=='up'?1:-1);else if(cam.shT>now()){if(variable())say('With VARIABLE the speed changes in very small steps. That is not acted out here');else cam.shi=Math.max(0,Math.min(SH.length-1,cam.shi+(c=='up'?-1:1)));later('shT',5000)}else say('Press the dial first. The shutter speed then shows for about 5 seconds, and you can turn to change it');break;
 case 'press':if(m)press();else if(v)say('Press MENU to leave the VCR setup menu');else if(gain()=='ALC'||X)say('The shutter works by itself while the gain is at ALC');else{if(cam.shT>now()){cam.shi=0;say('A second press goes back to the factory setting')}later('shT',5000)}break;
 case 'trig':m=v=null;trigger();break;
 case 'ret':if(/STBY|SAVE|STOP/.test(cam.mode)&&cam.tape&&!X){const b=cam.mode;cam.mode='PLAY';say('Plays about the last 7 seconds of the recording, so that you can check it');const my=++msgN;setTimeout(()=>{if(my==msgN&&cam.mode=='PLAY'){cam.mode=b=='SAVE'?'SAVE':'STBY';sayT='';draw()}},3000)}else say(X?'Not while you record external video':'Works in recording standby or stop');break;
 case 'eject':if(cam.mode=='REC'){say('Stop recording first');break}cam.tape=!cam.tape;cam.mode=cam.tape?idle():'STOP';say(cam.tape?'A cassette is in. The camera goes to recording standby':'The cassette comes out. Press again to put a cassette in');break;
 case 'vtr':msgN++;vtr(x);break;case 'awb':X?say('Not with external video'):awb();break;
 case 'vtrsw':cam.vtrsw=x;if(ssf()&&x=='SAVE')say('With SSF MODE on, this switch does not start the SAVE mode');if(/STBY|SAVE/.test(cam.mode))cam.mode=idle();event('VTR '+x);break;
 case 'accu':if(cam.lolux)say('It does not work with LOLUX');else{cam.accu=true;say('The iris opens for about 10 seconds. Focus now');const my=now();cam.acT=my;setTimeout(()=>{if(cam.acT==my){cam.accu=false;draw()}},6000)}break;
 case 'zebra':cam.zebra=yes(cam.zebra);event('ZEBRA '+(cam.zebra?'ON':'OFF'));break;
 case 'skin':cam.skin=!cam.skin;if(cam.skin)say('It shows as long as you hold the switch. Press again to let go');break;
 case 'take':if(!ssf())say('Set item 398 SSF MODE of the VCR setup menu to CUE MODE or MARK MODE first');else if(cam.mode!='REC')say('It works while you record');else if(vv('398')=='CUE MODE')say('This point is stored. Leave at least 5 seconds before the next one');else{cam.mk=!cam.mk;if(!cam.mk)cam.sc++;say(cam.mk?'The start of the scene is stored. Press again at the end':'The end of the scene is stored')}break;
 case 'ng':if(vv('398')!='MARK MODE')say('NG only works in MARK mode, item 398 of the VCR setup menu');else{if(cam.mk)cam.mk=false;else cam.sc=Math.max(0,cam.sc-1);say('The last scene mark is deleted. The camera itself gives no confirmation')}break;
 case 'full':cam.full=yes(cam.full);event('FULL AUTO '+(cam.full?'ON':'OFF'));break;
 case 'lolux':cam.lolux=yes(cam.lolux);if(cam.lolux)cam.accu=false;event('LOLUX '+(cam.lolux?'ON':'OFF'));break;
 case 'gainsw':cam.gsw=x;if(cam.lolux)say('LOLUX goes before this switch');else if(cam.full)say('In FULL AUTO the gain is automatic');else event('GAIN '+gain().replace('dB',' dB').replace('–','-'));break;
 case 'out':{const q=/BARS/.test(x)?'BARS':/ON$/.test(x)?'ON':'OFF',was=cam.out;cam.out=q;if(cam.full&&q=='BARS')say('In FULL AUTO the camera picture stays');else if((q=='ON')!=(was=='ON'))event('AUTO KNEE '+(q=='ON'?'ON':'OFF'));break}
 case 'wbsw':cam.wsw=x;if(cam.full)say('In FULL AUTO the white balance is automatic');else event('WHITE BAL '+(faw()?'FAW':x=='PRST'?'PRESET':x));break;
 case 'autoiris':cam.iris=x;event('IRIS '+x);break;case 'black':cam.blk=x;event('BLACK '+x);break;case 'nd':cam.nd=x;event('FILTER '+{1:'3.2K',2:'5.6K+1/8ND',3:'5.6K+1/64ND'}[x]);break;
 case 'irissw':cam.irisA=x?x=='A':!cam.irisA;break;
 case 'irisbtn':if(cam.irisA||cam.full)say('The iris is already automatic');else{cam.F=4;say('The iris is automatic as long as you hold the button')}break;
 case 'irisopen':case 'irisclose':if(cam.irisA||cam.full){say(cam.full?'In FULL AUTO the iris is automatic':'Set the iris switch on the lens to M first');break}cam.F=Math.max(0,Math.min(FN.length-1,cam.F+(c=='irisopen'?-1:1)));if(V(VF+'F.NO/FILTER')!='F.NO')say('The iris is now at '+FN[cam.F]+'. Set F.NO/FILTER to F.NO to see it in status 1');break;
 case 'cnt':cam.cnt=x;cam.hold=null;break;case 'light':cam.light=yes(cam.light);break;case 'gen':cam.gen=x;break;case 'vsel':cam.vsel=x;break;
 case 'vin':if(cam.mode=='REC')say('Do not change this switch while you record');else cam.vin=x;break;case 'asel1':cam.asel[1]=x;break;case 'asel2':cam.asel[2]=x;break;
 }
 draw()}
/* jump to a setting: open its page and put the cursor on it */
function go(path){sayT='';cam.op=true;if(cam.pw=='OFF')cam.pw='DC IN/BATT';msgN++;if(play())cam.mode='STOP';const it=ALL[path];
 if(!it){m=v=null;if(/^VCR/.test(path))vopen();draw();return}
 if(path.startsWith('VCR')){vopen();const of=it.up||it;v.at=VT.indexOf(of);if(it.up){v.of=of;v.it=of.s.indexOf(it)}else if(it.info)v.hour=true}else open(it.up,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(v)return;const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*480;if(!m){act('menu');return}if(m.ed){act('press');return}const o=view().menu;if(!o)return;const n=Math.round((y-(o.box?326:o.sub?118:84))/34);if(rows()[n]){if(n==m.cur)act('press');else{sayT='';m.msg='';m.cur=n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',Enter:'press',Escape:'close',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m},get v(){return v}};
}
