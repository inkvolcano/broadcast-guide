/* Working menu of the JVC GY-DV300. How the menu moves: JVC's instructions LWT0017-001C, pages 88 and 89. Clock: 41 and 42. Time code: 45 and 46.
   Buttons and switches: pages 12 to 21. Screens and messages: 22 to 31. White balance: 66 and 67. Iris: 68 and 69. Shutter: 70 and 71. Gain: 72 to 74. Playback: 80 to 82. */
{
const $=i=>document.getElementById(i),cv=$('c');
const PDF='https://manuals.jvckenwood.com/download/files/LWT0017-001C.pdf#page=';
const cam={on:true,pos:'A',tape:true,mode:'STBY',bars:false,nd:false,mf:false,comp:0,compT:0,F:5.6,close:false,gain:0,lolux:false,sh:0,wb:1,tw:'',twT:0,zoom:1,zoomT:0,vol:5,ear:false,mon:'MIX',event:'',evT:0,awb:null,black:false,tcg:[0,0,0,0],clk:[1,23],date:[1,1,1],n:0,t0:0};
const isB=()=>cam.pos=='B'?1:0,VT=()=>cam.pos=='VTR';
const prep=(l,path,up,b)=>l.map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,B=i.b||b,x={...i,up,path:p.join('>'),opts:o?.map(v=>v.replace(/^[*~]/,''))},da=o?Math.max(0,o.findIndex(v=>v[0]=='*')):-1,q=o?o.findIndex(v=>v[0]=='~'):-1;x.d0=[da,q<0?da:q];x.vs=[...x.d0];
 Object.defineProperty(x,'v',{get:()=>x.vs[B?isB():0],set:n=>{x.vs[B?isB():0]=n}});x.bank=B;x.s=i.s?prep(i.s,p,x,B):null;return x});
const TREE=prep(MENU,[],null),ALL={};(function walk(l){for(const i of l){ALL[i.path]=i;if(i.s)walk(i.s)}})(TREE);
const V=p=>{const i=ALL[p];return i?.opts?.[i.v]},setV=(p,v)=>{const i=ALL[p],n=i?.opts?.indexOf(v);if(n>=0){i.v=n;return true}};
const SY='SYSTEM SET>',DS='DISPLAY SET>',CA='CAMERA SET>',OP='OPERATION>',CT='CLOCK/TC>';
const FN=['1.6','2','2.8','4','5.6','8','11','16','CLOSE'],SH=['NORMAL','1/100','1/250','1/500','1/1000','1/2000'];cam.fi=4;
const manual=()=>V('MODE')=='MANUAL',ae=()=>!manual()||V(OP+'AE')=='ON',irisM=()=>!ae()&&V(OP+'IRIS')=='MANUAL',wbM=()=>manual()&&V(OP+'WHITE BALANCE')=='PUSH AUTO',variable=()=>V(OP+'SHUTTER')=='VARIABLE';
const td=()=>V(DS+'TIME/DATE'),letter=()=>V(SY+'ASPECT')=='LETTER'&&td()!='DISP+REC';
const sign=n=>n>0?'+'+n:n<0?'–'+-n:'±0',gTxt=()=>(cam.gain<0?'–'+-cam.gain:cam.gain)+'dB',wbTxt=()=>cam.wb?'MEMORY '+cam.wb:'PRESET',shTxt=()=>variable()?'V.SHUTTER 1/60.1':'SHUTTER '+SH[cam.sh];
/* why a line cannot be set. show: what stands there */
const NO='– – –';
function fix(i){const p=i.path;
 if(p==SY+'+48V MIC1'&&V(SY+'MIC1 INPUT SEL')=='INT')return {show:NO,why:'Only while MIC1 INPUT SEL is at XLR.'};
 if(p==SY+'ASPECT'&&td()=='DISP+REC')return {show:NO,why:'Fixed at 4:3 while TIME/DATE is at DISP+REC.'};
 if(p==CA+'COLOR MATRIX'&&V(CA+'GAMMA')=='CINEMA')return {show:NO,why:'Not while GAMMA is at CINEMA.'};
 if((p==OP+'IRIS'||p==OP+'SHUTTER')&&V(OP+'AE')=='ON')return {show:NO,why:'Only while AE is OFF.'};
 return null}

/* ---------- pages of the menu ---------- */
let m=null; /* {of: open section or null, pg, cur, ed} */
const lay=of=>VT()&&VTR[key(of)]||PAGES[key(of)];
const kids=(of,pg)=>{const L=lay(of);return L?L.l[pg].split(',').map(k=>of.s.find(i=>key(i)==k)):of.s};
const two=n=>String(n).padStart(2,'0');
/* lines made of digits: value groups, separators, highest value */
const ord=()=>({'YY/MM/DD':[2,0,1],'MM/DD/YY':[0,1,2],'DD/MM/YY':[1,0,2]})[V(CT+'DATE STYLE')];
const DIG={tc:()=>({a:cam.tcg,sep:[':',':',':'],max:[23,59,59,29]}),date:()=>{const o=ord();return {a:o.map(k=>cam.date[k]),sep:['/','/'],max:o.map(k=>[12,31,99][k]),min:o.map(k=>[1,1,0][k]),put:a=>{o.forEach((k,j)=>cam.date[k]=a[j])}}},time:()=>({a:cam.clk,sep:[':'],max:[23,59]})};
const label=i=>i.path=='CAMERA SET'?`CAMERA SET[CAM-${cam.pos}]..`:i.path=='OPERATION'?`OPERATION [CAM-${cam.pos}]..`:i.a=='date'?`DATE(${V(CT+'DATE STYLE')})`:i.n+(i.s?'..':'');
const show=(i,v)=>VT()&&i.path==DS+'TIME/DATE'&&v=='DISP+REC'?'OFF(D+R)':v;
function rows(){const of=m.of,out=[],ed=m.ed,line=i=>{const f=fix(i),r={i,t:label(i),y:out.length+1};if(f)r.fx=f;
  if(DIG[i.a]){const q=DIG[i.a]();r.v='x';r.dig=(ed?.a&&ed.it==i?ed.a:q.a).map(two);r.sep=q.sep}else if(i.a=='info'){r.v=i.val;r.no=1}else if(!i.s)r.v=f?.show??(i.a=='do'?'CANCEL':show(i,V(i.path)));
  if(ed&&ed.it==i){if(ed.k=='val'){r.v=show(i,ed.v);r.ed=1}if(ed.k=='dig')r.di=ed.i}out.push(r)};
 if(!of){TREE.forEach(i=>{if(VT()?i.cam:i.vtr)return;if(i.path=='OPERATION'&&!manual())return;line(i)});out.push({exit:1,t:'EXIT',y:out.length+1});return out}
 const L=lay(of),back=y=>out.push({back:1,t:'PAGE BACK',y:y||out.length+1}),k=key(of);
 for(const i of kids(of,m.pg)){if(i.a=='info')back();line(i)}
 if(k=='VTR SET')return out;if(k=='TC PRESET'){out[0].y=1.65;out[0].x=6.2;out[1].y=3.2;back(7);return out}if(k=='CLOCK ADJUST'){back(7);return out}
 if(L&&m.pg<L.l.length-1)out.push({next:1,t:'NEXT PAGE',y:out.length+1});back();return out}
const can=r=>r&&!r.no&&!r.fx,title=()=>{const of=m.of;if(!of)return 'MENU';const L=lay(of);if(L)return L.t[m.pg];const k=key(of);return k=='CAMERA SET'?`CAMERA[${cam.pos}]`:k=='OPERATION'?`OPERATION[${cam.pos}]`:k=='VTR SET'?'VTR':k};
const open=(of,pg,at)=>{m={of,pg:pg||0,cur:0,ed:null};const r=rows();m.cur=at?Math.max(0,r.findIndex(x=>x.i==at)):Math.max(0,r.findIndex(can))};
const goBack=()=>{const of=m.of;if(m.pg)open(of,m.pg-1);else open(of.up,0,of)};
const move=d=>{const r=rows();for(let n=m.cur+d;n>=0&&n<r.length;n+=d)if(can(r[n])){m.cur=n;return}};

/* ---------- messages ---------- */
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},event=t=>{cam.event=t;later('evT',3000)};
let sayT='',msgN=0;const say=t=>{sayT=t};
const rest=()=>{cam.awb=null;cam.black=false;cam.bars=false;cam.tw='';cam.evT=0;cam.mode=!cam.tape?NO:VT()?'STOP':'STBY'};
function run(i){if(i.path=='MENU ALL RESET'){for(const q of Object.values(ALL))q.vs=[...q.d0];const my=++msgN;m=null;cam.on=false;setTimeout(()=>{if(my==msgN){cam.on=true;rest();draw()}},1500)}
 if(i.path==CT+'TC PRESET>CLEAR'){cam.tcg=[0,0,0,0];cam.n=0;cam.t0=now()}}

/* ---------- pressing and turning the dial ---------- */
function press(){const r=rows()[m.cur],ed=m.ed;
 if(ed){const i=ed.it;m.ed=null;
  if(ed.k=='val'){if(i.a=='do'){if(ed.v=='EXECUTE')run(i)}else setV(i.path,ed.v);return}
  if(ed.i<ed.a.length-1){ed.i++;m.ed=ed;return}
  if(i.a=='date')DIG.date().put(ed.a);else if(i.a=='time')cam.clk=ed.a;else{cam.tcg=ed.a;cam.n=0;cam.t0=now()}return}
 if(!r)return;if(r.exit){m=null;return}if(r.back){goBack();return}if(r.next){open(m.of,m.pg+1);return}
 if(r.fx){say(r.fx.why);return}if(r.no)return;const i=r.i;
 if(i.s)open(i);else if(DIG[i.a])m.ed={k:'dig',it:i,i:0,a:[...DIG[i.a]().a]};else m.ed={k:'val',it:i,v:i.a=='do'?'CANCEL':V(i.path)}}
function turn(d){const ed=m.ed;if(!ed){move(-d);return}const i=ed.it;
 if(ed.k=='val'){const l=i.opts,num=l.length>8;let n=l.indexOf(ed.v)+d;n=num?Math.max(0,Math.min(l.length-1,n)):(n+l.length)%l.length;ed.v=l[n];if(i.a!='do')i.v=n;return}
 const q=DIG[i.a](),lo=q.min?.[ed.i]||0,n=q.max[ed.i]-lo+1;ed.a[ed.i]=lo+(ed.a[ed.i]-lo+d+n)%n}

/* ---------- picture ---------- */
function exposure(){let e=0;if(irisM())e+=cam.fi==8?-9:2*Math.log2(5.6/FN[cam.fi]);else e+=cam.comp;if(cam.lolux)e+=4;else if(!ae())e+=cam.gain/6;if(!ae()&&!variable()&&cam.sh)e-=Math.log2(SH[cam.sh].slice(2)/60);if(cam.nd)e-=irisM()?3:0;return e}
const dateTxt=()=>DIG.date().a.map(two).join('/');
const timeTxt=()=>{const [h,n]=cam.clk,z=V(CT+'SEC DISPLAY')=='ON'?':45':'';return V(CT+'TIME STYLE')=='24HOUR'?two(h)+':'+two(n)+z:(h<12?'AM':'PM')+two(h%12||12)+':'+two(n)+z};
const moving=()=>cam.on&&/^(REC|PLAY)$/.test(cam.mode);
function tcTxt(){const [h,mi,s,fr]=cam.tcg;let q=((h*60+mi)*60+s)*30+fr+Math.floor(cam.n);const F=q%30;q=Math.floor(q/30);return `${two(Math.floor(q/3600)%24)}:${two(Math.floor(q/60)%60)}:${two(q%60)}:${two(F)}`}
const bl=()=>Math.floor(now()/400)%2==1;
function view(){const T=now(),vt=VT(),on=k=>V(DS+k)=='ON',md=cam.mode,mov=/PLAY|STL|FWD|REV/.test(md),pb=vt||mov,t=td(),dsp=t=='DISPLAY'||t=='DISP+REC'&&!vt,st=V(DS+'DISP STYLE'),im=irisM(),A=ae();
 const o={off:!cam.on,vtr:vt,mode:md,tc:on('TIME CODE')?tcTxt():'',sp:V(SY+'REC MODE'),remain:on('TAPE REMAIN')&&cam.tape?'20':'',batt:3,meter:on('AUDIO LEVEL')&&(!vt||mov),khz:!vt||mov?V(SY+'AUDIO MODE'):'',date:dsp&&st!='TIME'?dateTxt():'',time:dsp&&st!='DATE'?timeTxt():'',
  event:cam.evT>T&&!cam.awb?cam.event:'',awb:cam.awb,bl:bl(),black:vt&&!mov||cam.black,rec:md=='REC'&&V(SY+'TALLY')=='ON',vol:cam.vol,zoom:cam.zoom,dark:false};
 if(!vt)Object.assign(o,{bars:cam.bars&&!mov,wide:letter()&&!mov,ev:mov||cam.bars?0:exposure(),zebra:V(DS+'ZEBRA')!='OFF'&&!mov,centre:on('CENTER MARK'),zooming:cam.zoomT>T,ois:manual()?V(OP+'OIS')=='ON':true,mf:cam.mf?'MF':'',sh:!A&&(variable()||cam.sh)?'S':'',gn:A?'':cam.lolux?'L':cam.gain?gTxt():'',wb:wbM()?'WB'+(cam.wb||'P'):'',am:manual()?'M':'A',nd:cam.nd,
  iris:im?cam.fi==8?'CLOSE':'F'+FN[cam.fi]:'',comp:im?'M':cam.compT>T||cam.comp?sign(cam.comp):'',fade:V(SY+'FADER')=='BLACK'});
 if(m&&cam.on)o.menu={title:title(),rows:rows().map((r,n)=>{const q={t:r.t,y:r.y,x:r.x,cur:n==m.cur};if(r.v!=null){q.v=r.v;if(r.dig){q.dig=r.dig;q.sep=r.sep;q.i=r.di}q.ed=r.ed}return q})};
 return o}

const g=cv.getContext('2d');let tick=0;
function draw(){const st=view();drawScreen(g,640,480,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*');const run=moving()||cam.on&&m?.ed;if(run&&!tick)tick=setInterval(()=>{if(moving())cam.n=(now()-cam.t0)*30/1000;draw()},400);if(!run&&tick){clearInterval(tick);tick=0}}

/* ---------- explanation under the screen ---------- */
let lastTip='';
function tip(){let h='';const add=sayT?`<p><mark>${sayT}</mark></p>`:'',pg=p=>[p].flat().map(p=>` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
 if(!cam.on)h=`<b>Camera off</b><p>Set POWER to ON to start.</p><p>${pg([14,37])}</p>`;
 else if(!m)h=VT()?`<b>VTR mode</b><p>For playing tapes and recording from the DV connector. Press BAR to play. Hold MENU for the menu of this mode. The level bars, tape time, volume and date are examples.</p><p>${pg([27,80])}</p>`:`<b>Camera mode CAM-${cam.pos}, ${manual()?'manual':'automatic'}</b><p>Hold MENU to open the menu. ${manual()?'M on the screen means manual shooting.':'A on the screen means automatic shooting. Set MODE to MANUAL in the menu for the gain, shutter and white balance buttons.'} Tape time, battery, level bars and date are examples. The picture is our own drawing.</p><p>${pg([23,24,25])}</p>`;
 else{const r=rows()[m.cur]||{},i=r.i;
  if(r.exit)h=`<b>EXIT</b><p>Closes the menu.</p><p>${pg(90)}</p>`;else if(r.back)h=`<b>PAGE BACK</b><p>Goes back one page.</p><p>${pg(89)}</p>`;else if(r.next)h=`<b>NEXT PAGE</b><p>Goes to the second page of this menu.</p><p>${pg(pagesOf(m.of))}</p>`;
  else if(i){const f=fix(i);h=`<b>${i.path.replace(/>/g,' › ')}${i.bank?` (CAM-${cam.pos})`:''}</b><p>${i.what}</p>${f?`<p>${f.why}</p>`:i.w?`<p>${i.w}</p>`:''}${i.opts&&i.a!='do'?`<p>Factory setting: ${i.opts[i.d0[i.bank?isB():0]]}</p>`:''}<p>${pg(pagesOf(i))}</p>`}}
 h=h.replace('</b>','</b>'+add);if(h!=lastTip){$('tip').innerHTML=h;lastTip=h}}

/* ---------- switches ---------- */
const SWS=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['MODE',['CAM-A','CAM-B','VTR'],()=>VT()?'VTR':'CAM-'+cam.pos,'mode'],['ND FILTER',['ON','OFF'],()=>cam.nd?'ON':'OFF','nd'],['FOCUS',['AUTO','MANU'],()=>cam.mf?'MANU':'AUTO','focus'],['MONITOR',['CH-1','MIX','CH-2'],()=>cam.mon,'mon']];
$('sws').innerHTML=SWS.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SWS.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- buttons ---------- */
const mov=()=>/PLAY|STL|FWD|REV/.test(cam.mode);
const start=()=>{cam.mode='REC';cam.t0=now()-cam.n*1000/30;fade()},fade=()=>{if(V(SY+'FADER')!='BLACK')return;cam.black=true;setTimeout(()=>{cam.black=false;draw()},700)};
function trigger(){if(!cam.tape){event('NO TAPE');return}if(m){say('Close the menu first');return}if(VT()){event('1394 INHIBIT');say('In VTR mode this button records what comes in on the DV connector. Nothing is connected here');return}
 if(cam.mode=='REC'){cam.mode='STBY';fade()}else if(cam.mode=='STBY')start()}
const manualOnly=k=>{if(VT())say('Works in camera mode');else if(ae())say(manual()?`${k} works while AE is OFF in the OPERATION menu`:`${k} works when MODE is at MANUAL and AE is OFF`);else return true};
function tw(k,t){cam.tw=k;later('twT',3000);event(t)}
function key4(k){const md=cam.mode,vt=VT();if(m){say('Close the menu first');return}
 if(k=='bar'&&!vt){cam.bars=!cam.bars;return}
 if(k=='aw'&&!vt){if(!wbM()){say('Works when MODE is at MANUAL and WHITE BALANCE is at PUSH AUTO');return}tw('wb',wbTxt());say(cam.wb?'Turn the dial to pick a memory. Then hold AW on something white':'PRESET is fixed at 3200 K. Turn the dial to pick a memory');return}
 if(!cam.tape){event('NO TAPE');return}
 if(!vt){if(md=='REC'){say('Stop recording first');return}cam.mode=k=='fwd'?'ED.FWD':'ED.REV';say('It plays at normal speed as long as you hold the button. Then the camera waits at that spot');const my=++msgN;setTimeout(()=>{if(my==msgN&&/^ED/.test(cam.mode)){cam.mode='STBY';draw()}},2200);return}
 if(k=='aw'){cam.mode='STOP';return}
 if(k=='bar'){if(md=='PLAY'){cam.mode='STL';say('Still picture. The manual does not show what the screen writes here')}else{cam.mode='PLAY';cam.t0=now()-cam.n*1000/30}return}
 cam.mode=mov()?k=='fwd'?'FWD':'REV':k=='fwd'?'FF':'REW'}
function awb(){if(VT()||m||!wbM()){say(m?'Close the menu first':'Works when MODE is at MANUAL and WHITE BALANCE is at PUSH AUTO');return}if(!cam.wb){say('PRESET is fixed at 3200 K. Pick memory 1, 2 or 3 first');return}if(cam.bars){say('Switch off the colour bars first');return}
 cam.tw='';cam.awb=['AUTO WHITE','OPERATION'];setTimeout(()=>{if(!cam.awb)return;cam.awb=['AUTO WHITE','OK'];draw();setTimeout(()=>{cam.awb=null;draw()},3000)},1500)}
function dial(d){if(m){turn(d);return}if(cam.twT<now())cam.tw='';
 if(cam.tw=='gain'){cam.gain=Math.max(-3,Math.min(18,cam.gain+d));tw('gain','GAIN '+gTxt())}
 else if(cam.tw=='sh'){if(variable())say('It moves in very fine steps, up to 1/2084.6. That is not acted out here');else cam.sh=Math.max(0,Math.min(SH.length-1,cam.sh+d));tw('sh',shTxt())}
 else if(cam.tw=='wb'){cam.wb=(cam.wb+d+4)%4;tw('wb',wbTxt())}
 else say('Press GAIN, SHUTTER or AW first. Then turn the dial within 3 seconds')}
function act(a){sayT='';const [c,v]=a.split(/:(.*)/);if(!cam.on&&c!='power'){draw();return}
 switch(c){
 case 'power':msgN++;if(v=='OFF'&&cam.mode=='REC')say('Do not switch off while you record. Stop first');cam.on=v?v=='ON':!cam.on;m=null;if(!cam.on){cam.tcg=[0,0,0,0];cam.n=0}rest();break;
 case 'close':m=null;break;
 case 'menu':if(m)m=null;else if(cam.mode=='REC')say('The menu does not work during a recording');else{cam.awb=null;cam.tw='';cam.evT=0;if(/^ED/.test(cam.mode)){msgN++;cam.mode='STBY'}open(null)}break;
 case 'up':dial(1);break;case 'down':dial(-1);break;
 case 'press':if(m)press();else if(cam.tw=='gain'&&cam.twT>now()){cam.gain=0;tw('gain','GAIN 0dB')}else say('Press it in the menu to choose, or while the gain shows to go back to 0 dB');break;
 case 'trig':trigger();break;
 case 'gain':if(m)say('Close the menu first');else if(manualOnly('GAIN')){if(cam.lolux)say('LOLUX is on. Hold GAIN to switch it off');else tw('gain','GAIN '+gTxt())}break;
 case 'lolux':if(m||VT()){say(m?'Close the menu first':'Works in camera mode');break}cam.lolux=!cam.lolux;cam.tw='';if(cam.lolux)event('LOLUX');else cam.evT=0;break;
 case 'shutter':if(m)say('Close the menu first');else if(manualOnly('SHUTTER'))tw('sh',shTxt());break;
 case 'key':key4(v);break;case 'awb':awb();break;
 case 'blank':if(!VT()||cam.mode!='STOP'){say('Works in VTR mode while the tape is stopped');break}cam.mode='BSRH';{const my=++msgN;setTimeout(()=>{if(my==msgN&&cam.mode=='BSRH'){cam.mode='STOP';draw()}},2500)}break;
 case 'iris':if(VT()){say('Works in camera mode');break}{const d=v=='+'?1:-1;if(irisM())cam.fi=Math.max(0,Math.min(8,cam.fi-d));else{cam.comp=Math.max(-3,Math.min(3,cam.comp+d));later('compT',3000)}}break;
 case 'irispush':say(irisM()?'The iris is automatic as long as you hold the button':'It only works with the iris by hand');break;
 case 'focuspush':say(cam.mf?'The focus is automatic as long as you hold the button':'It only works with FOCUS at MANU');break;
 case 'nd':cam.nd=v?v=='ON':!cam.nd;if(cam.mode=='REC')say('Do not move this switch during a recording');break;
 case 'focus':cam.mf=v?v=='MANU':!cam.mf;break;
 case 'mon':cam.mon=v;break;
 case 'mode':if(cam.mode=='REC'){say('Stop recording first');break}msgN++;m=null;cam.pos=v=='VTR'?'VTR':v.slice(-1);cam.lolux=false;rest();break;
 case 'zoom':if(VT()){cam.vol=Math.max(0,Math.min(10,cam.vol+(v=='T'?1:-1)));break}cam.zoom=Math.max(1,Math.min(14,cam.zoom+(v=='T'?1:-1)));later('zoomT',2000);break;
 case 'eject':if(cam.mode=='REC'){say('Do not slide EJECT during a recording. The tape comes out');break}{const my=++msgN;m=null;if(cam.tape){cam.mode='EJECT';say('The cassette comes out. Slide EJECT again to put a cassette in');setTimeout(()=>{if(my==msgN){cam.tape=false;rest();draw()}},1200)}else{cam.tape=true;rest();say('A cassette is in. The real camera needs about 11 seconds before it is ready')}}break;
 }
 draw()}
/* jump to a setting: open its page and put the cursor on it */
function go(path){sayT='';cam.on=true;msgN++;const it=ALL[path];if(cam.mode=='REC'||/^ED/.test(cam.mode)||cam.mode=='EJECT')cam.mode='STBY';cam.awb=null;if(!it){m=null;draw();return}
 const top=ALL[path.split('>')[0]],T=(p,v)=>{if(cam.pos!=p){cam.pos=p;rest()}};
 if(top.vtr)T('VTR');else if((top.cam||it.cam||top.path=='SYSTEM SET'&&!VTR['SYSTEM SET'].l[0].split(',').includes(key(it)))&&VT())T('A');
 if(top.path=='OPERATION'&&!manual()){setV('MODE','MANUAL');say('MODE is set to MANUAL here, because this menu only exists there')}
 const of=it.up,L=of&&lay(of);open(of,L?Math.max(0,L.l.findIndex(l=>l.split(',').includes(key(it)))):0,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*480;if(!m){act('menu');return}if(m.ed){act('press');return}const k=(y-66)/33.2,n=rows().findIndex(q=>Math.abs(q.y-k)<.55),q=rows()[n];if(q&&!q.no){if(n==m.cur)act('press');else{sayT='';m.cur=n;draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',Enter:'press',Escape:'close',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
