/* Practice copy of the BT-LH1710 and BT-LH1760: buttons, knobs, menus and what the screen shows, as described on pages 9 to 34. */
(()=>{
const $=s=>document.querySelector(s),M=LH17_MENUS,KN=LH17_KNOBS,INP=['VIDEO','SDI1','SDI2','YPBPR/RGB','DVI-D'],PP=['CENTER','LEFT TOP','RIGHT TOP','RIGHT BOTTOM','LEFT BOTTOM'],mi=id=>M.findIndex(m=>m.id==id),cp=x=>JSON.parse(JSON.stringify(x)),key=(m,f)=>m.id+'.'+(f.key||f.n);
const factory=()=>{const V={uct:0};for(const m of M)for(const f of m.f)if((f.o||f.r)&&f.d!=null&&m.id!='WHITE BALANCE')V[key(m,f)]=f.d;for(const v of [1,2,3])V['WB'+v]=wb('D65',0);return V},wb=(c,u)=>({ct:c,u,L:['----','----','----',0,0,0]}),facK=()=>Object.fromEntries(Object.entries(KN).map(([n,q])=>[n,q[2]]));
const s={on:true,inp:'SDI1',V:factory(),K:facK(),vol:0,slots:{},kn:null,m:null,ask:null,stat:true,fnShow:0,fs:'',hv:0,blue:0,subw:'',pp:0,ppos:0,tr:0,tg:0,var:1,msg:['SDI1','The picture is plain grey here, as in the manual. Press MENU, a FUNCTION button or a knob.']};
const v=(m,n)=>s.V[m+'.'+n],set=(m,n,x)=>s.V[m+'.'+n]=x,say=(a,b)=>s.msg=[a,b||''];let tS,tF,tK;
const status=()=>{s.stat=true;clearTimeout(tS);tS=setTimeout(()=>{s.stat=false;draw()},3000)},knobT=()=>{clearTimeout(tK);tK=setTimeout(()=>{s.kn=null;draw()},10000)},fnT=()=>{clearTimeout(tF);tF=setTimeout(()=>{s.fnShow=0;s.fs='';draw()},2000)};
const lock=()=>v('CONTROL','CONTROL')=='REMOTE',sdi=()=>/SDI/.test(s.inp),rgb=()=>v('INPUT SELECT','YPBPR/RGB'),yp=()=>s.inp=='YPBPR/RGB'&&rgb()=='YPBPR',pc=()=>s.inp=='YPBPR/RGB'&&rgb()=='RGB-COMP.'||s.inp=='DVI-D'&&v('INPUT SELECT','DVI-D')=='DVI-COMP.';
const inName=()=>s.inp=='YPBPR/RGB'?rgb():s.inp=='DVI-D'?v('INPUT SELECT','DVI-D'):s.inp;
/* ---- menu pages ---- */
const MAIN=M.filter(m=>!m.from).map(m=>m.id),W=()=>s.V['WB'+s.var],back=()=>v('SYSTEM CONFIG','CONT./BACK.')=='BACKLIGHT';
const vals=(m,f,i)=>{if(m.id=='WHITE BALANCE'){if(f.n=='COLOR TEMP.')return W().ct=='USER'?'USER'+W().u:W().ct;return f.act?'':W().L[i-1]}if(f.sub)return '▼';if(f.act)return '';if(f.show)return f.d;if(f.n=='BACKLIGHT')return back()?'--':s.K.BACKLIGHT;const x=s.V[key(m,f)];return x=='USER'?'USER'+s.V.uct:x};
const page=()=>{const m=s.m;if(m.pg<0)return {t:'MAIN MENU',cur:m.i,rows:MAIN.map(n=>({n,v:'▼',dim:lock()&&n!='CONTROL'}))};const q=M[m.pg];return {t:q.id=='WHITE BALANCE'?'WHITE BALANCE VAR'+s.var:q.id,cur:m.i,edit:m.edit?(m.edit.num!=null?'b':'g'):0,rows:q.f.map((f,i)=>({n:f.n,s:f.s,dim:f.n=='LOCAL ENABLE'&&!lock()||f.sub&&rgb()!='RGB-COMP.',v:i==m.i&&m.edit?(m.edit.num!=null?'USER'+m.edit.num:m.edit.x):vals(q,f,i)}))}};
const open=(pg,i=0,b)=>{s.m={pg,i,back:b||s.m&&{pg:s.m.pg,i:s.m.i,back:s.m.back}};s.kn=null;tell()},tell=()=>{const m=s.m;if(!m)return;if(m.pg<0)say(MAIN[m.i],M[mi(MAIN[m.i])].w);else say(M[m.pg].id+': '+M[m.pg].f[m.i].n,M[m.pg].f[m.i].w)};
const enter=()=>{const m=s.m;if(m.pg<0){if(lock()&&MAIN[m.i]!='CONTROL'){say('Locked','Only the CONTROL page works while the front is locked.');return}open(mi(MAIN[m.i]));return}
 const q=M[m.pg],f=q.f[m.i],isW=q.id=='WHITE BALANCE';
 if(m.edit){const e=m.edit;if(e.x=='USER'&&e.num==null){e.num=isW?W().u:s.V.uct;say('USER','Choose 0 to 63 with ∨ and ∧ and press ENTER.');return}
  m.edit=null;if(isW){if(f.r){W().L[m.i-1]=e.x;return}const c=W();if(e.x!=c.ct||e.num!=null&&e.num!=c.u)s.ask={t:'COLOR TEMP.',l:e.x=='USER'?'USER'+e.num:e.x,cur:1,yes:()=>{s.V['WB'+s.var]=wb(e.x,e.num??c.u);say('Colour temperature changed','Gains and biases are back at the values for it.')}};return}
  if(f.n=='BACKLIGHT'){s.K.BACKLIGHT=e.x;return}if(e.num!=null)s.V.uct=e.num;
  if(f.ask){s.ask={t:f.n,l:e.x,cur:1,yes:()=>{if(f.n=='SETUP SAVE'){s.slots[e.x]=cp({V:s.V,K:s.K});set(q.id,f.n,e.x);say('Stored in '+e.x,'SETUP LOAD brings these settings back.')}else{load(e.x);set(q.id,f.n,e.x);say('Loaded '+e.x,e.x=='FACTORY'||s.slots[e.x]?'':'Nothing was stored there yet, so it holds the factory settings.')}}};return}
  set(q.id,key(q,f).slice(q.id.length+1),e.x);if(f.n=='COLOR TEMP.'&&/VAR/.test(e.x)){s.var=+e.x[3];open(mi('WHITE BALANCE'));return}
  if(q.id=='INPUT SELECT'){if(pc())s.subw='',s.hv=0,s.pp=0;if(!sdi()&&!yp())s.pp=0}
  if(f.n=='WFM/VECTOR'&&e.x=='VECTOR'&&!sdi())say('VECTOR','The vectorscope appears with an SDI input only.');if(f.n=='LEVEL METER'&&!sdi())say('LEVEL METER','The meter appears with an SDI input only.');status();return}
 if(f.sub){if(rgb()!='RGB-COMP.'){say('COMP.','First set YPBPR/RGB to RGB-COMP.');return}open(mi(f.sub));return}
 if(f.act){if(isW){s.V['WB'+s.var]=wb(W().ct,W().u);say('RESET','Gains and biases are back.');return}s.ask={t:f.n,l:'',cur:1,yes:()=>{if(f.n=='AUTOSETUP')auto();else{for(const g of M[mi('COMP.')].f)if(g.r)set('COMP.',g.n,g.d);say('RESET','Position, phase and clock are back at the factory values.')}}};return}
 if(f.show)return;if(f.n=='LOCAL ENABLE'&&!lock()){say('LOCAL ENABLE','It can be set only when CONTROL is REMOTE.');return}if(f.n=='BACKLIGHT'&&back()){say('BACKLIGHT','The knob on the front has this job now. Set CONT./BACK. to CONTRAST to set it here.');return}
 let x=isW?(f.r?W().L[m.i-1]:W().ct):f.n=='BACKLIGHT'?s.K.BACKLIGHT:s.V[key(q,f)];if(x=='----'){x=512;say(f.n,'The real monitor starts at its own factory value. This copy starts in the middle, at 512.')}m.edit={x}};
const auto=()=>{if(s.inp!='YPBPR/RGB'||rgb()!='RGB-COMP.')return 'NOT RGB-COMP. CH';s.ask={t:'AUTOSETUP',run:'COMPLETE'};say('AUTOSETUP','The computer picture is adjusted. The real monitor says INCOMPLETE if it could not do it.');return 'COMPLETE'};
const move=d=>{if(s.ask){if(!s.ask.run)s.ask.cur=d>0?1:0;return}const m=s.m;if(m.edit){const e=m.edit;if(e.num!=null){e.num=Math.max(0,Math.min(63,e.num-d));return}const f=M[m.pg].f[m.i];if(f.r){e.x=Math.max(f.r[0],Math.min(f.r[1],e.x-d));return}e.x=f.o[Math.max(0,Math.min(f.o.length-1,f.o.indexOf(e.x)+d))];return}
 const n=m.pg<0?MAIN.length:M[m.pg].f.length;m.i=Math.max(0,Math.min(n-1,m.i+d));tell()};
const menu=()=>{if(s.ask){s.ask=null;return}if(!s.m){s.kn=null;s.fnShow=0;s.fs='';s.m={pg:-1,i:0};tell();return}if(s.m.edit){s.m.edit=null;return}if(s.m.pg<0||!s.m.back){s.m=null;status();say('Menu closed')}else{s.m=s.m.back;tell()}};
const load=u=>{const q=u=='FACTORY'?null:s.slots[u];const c=Object.fromEntries(Object.entries(s.V).filter(([k])=>/^COMP\.\.(H|V|P|C)/.test(k)));s.V=Object.assign(q?cp(q.V):factory(),c);s.K=q?cp(q.K):facK()};
/* ---- FUNCTION buttons, pages 23 to 28 ---- */
const cyc=(m,n,L)=>{const x=L[(L.indexOf(v(m,n))+1)%L.length];set(m,n,x);return x},fnName=i=>v('FUNCTION','FUNCTION'+(i+1)),wfm=()=>v('DISPLAY SETUP','WFM/VECTOR'),scoped=()=>wfm()=='WFM'&&(s.inp=='VIDEO'||sdi()||yp())||wfm()=='VECTOR'&&sdi();
const bad=n=>({'HV DELAY':s.subw||wfm()=='WFM'||s.pp||pc(),'GAMMA SELECT':pc(),'SD ASPECT':s.inp!='VIDEO'||s.subw=='STILL',SCAN:s.subw||s.pp,'SUB WINDOW':pc(),'WFM/VECTOR':s.subw||s.pp||s.inp=='DVI-D'||s.inp=='YPBPR/RGB'&&!yp(),MARKER:pc(),'PIXEL TO PIXEL':!sdi()&&!yp()||s.subw,'LEVEL METER':!sdi(),'TIME CODE':!sdi()}[n]);
const doFn=n=>{if(n=='UNDEF')return '';if(bad(n))return 'INVALID FUNCTION';switch(n){
 case 'HV DELAY':s.hv=(s.hv+1)%4;return ['DELAY OFF','V DELAY','H DELAY','HV DELAY'][s.hv];
 case 'AUTOSETUP':{const r=auto();s.ask=null;return r}
 case 'BLUE ONLY':s.blue=!s.blue;return 'BLUE ONLY '+(s.blue?'ON':'OFF');
 case 'GAMMA SELECT':return 'GAMMA '+cyc('VIDEO CONFIG','GAMMA SELECT',['STANDARD','FILM','STDIO/PST']);
 case 'SD ASPECT':return cyc('VIDEO CONFIG','SD ASPECT',['4:3','16:9']);
 case 'SCAN':return cyc('VIDEO CONFIG','SCAN',['NORMAL','UNDER'])+' SCAN';
 case 'SUB WINDOW':s.subw=!s.subw?v('SYSTEM CONFIG','SUB WINDOW'):s.subw=='STILL'?'':'STILL';return s.subw||'SINGLE';
 case 'WFM/VECTOR':{const x=cyc('DISPLAY SETUP','WFM/VECTOR',sdi()?['OFF','WFM','VECTOR']:['OFF','WFM']);return x=='OFF'?'WFM/VECTOR OFF':x=='WFM'?'WFM ON':'VECTOR '+v('DISPLAY SETUP','VECTOR MODE')}
 case 'MARKER':{if(cyc('MARKER','MARKER',['OFF','ON'])=='OFF')return 'MARKER OFF';const a=v('MARKER','16:9'),b=v('MARKER','4:3');return a!='OFF'&&b=='OFF'?a+' MARKER':b!='OFF'&&a=='OFF'?b+' MARKER':'MARKER ON'}
 case 'PIXEL TO PIXEL':s.pp=s.pp?0:1;status();return s.pp?PP[s.ppos]:'PIXEL TO PIXEL OFF';
 case 'PIXEL POSITION':if(!s.pp)return 'PIXEL TO PIXEL OFF';s.ppos=(s.ppos+1)%5;return PP[s.ppos];
 case 'LEVEL METER':return 'METER '+(cyc('AUDIO','LEVEL METER',['OFF','ON'])=='ON'?v('AUDIO','CH SELECT'):'OFF');
 case 'CROSS HATCH':return 'CROSS HATCH '+cyc('MARKER','CROSS HATCH',['OFF','LOW','HIGH']);case 'MONO':return 'MONO '+cyc('VIDEO CONFIG','MONO',['OFF','ON']);
 case 'TIME CODE':return cyc('DISPLAY SETUP','TIME CODE',['OFF','ON'])=='ON'?v('DISPLAY SETUP','TC MODE'):'TC OFF';
 case 'CLOSED CAPTION':return cyc('DISPLAY SETUP','CLOSED CAPTION',['OFF','ON'])=='ON'?v('DISPLAY SETUP','CC MODE'):'CC OFF'}return ''};
const WF={'HV DELAY':'Shows the blanking of the picture. This copy shows only the name, because the manual has no picture of it.',AUTOSETUP:'Adjusts a computer picture on the RGB sockets by itself.','BLUE ONLY':'Shows only blue, to set chroma and phase with colour bars.','SUB WINDOW':'Compares a frozen picture (left) with the live one.','PIXEL TO PIXEL':'Shows each pixel of a 1080 signal at its real size.','PIXEL POSITION':'Chooses the part of the picture for PIXEL TO PIXEL.','LEVEL METER':'Sound level at the top of the picture.',MARKER:'Shows or hides the marker chosen in the MARKER menu.','WFM/VECTOR':'Waveform, then the vectorscope with SDI, then off. The real trace depends on your picture.','TIME CODE':'Shows the time code of an HD-SDI signal.','CLOSED CAPTION':'Subtitles of an NTSC signal on VIDEO.','CROSS HATCH':'Dim grid, bright grid, off.'};
const NEED={'PIXEL TO PIXEL':'It needs a 1080 signal on SDI1, SDI2 or YPBPR, and no split screen.','LEVEL METER':'It needs SDI1 or SDI2.','TIME CODE':'It needs an HD-SDI signal.','SD ASPECT':'It works with an SD signal only: press VIDEO.',MARKER:'It does not work with a computer picture.'};
const fn=i=>{if(lock()){say('Locked','The FUNCTION buttons do not work while CONTROL is on REMOTE.');return}const n=fnName(i),d=v('FUNCTION','FUNCTION DISPLAY');s.kn=null;
 if(d=='ON2'&&!s.fnShow){s.fnShow=1;s.fs='';say('FUNCTION'+(i+1)+': '+n,'The first press shows the names. Press again within 2 seconds to do the job.')}else{s.fnShow=d=='OFF'?0:1;s.fs=doFn(n);say('FUNCTION'+(i+1)+': '+n,s.fs=='INVALID FUNCTION'?'Not possible now. '+(NEED[n]||'Leave the split screen, the scope or PIXEL TO PIXEL first, or choose another input.'):s.fs=='NOT RGB-COMP. CH'?'It works with a computer on the RGB sockets: set YPBPR/RGB to RGB-COMP.':WF[n]||'')}fnT()};
/* ---- knobs ---- */
const kname=i=>['PHASE','CHROMA','BRIGHT',back()?'BACKLIGHT':'CONTRAST'][i],WK={PHASE:'Hue of the colours.',CHROMA:'Strength of the colours.',BRIGHT:'Brightness of the dark parts.',CONTRAST:'Contrast.',BACKLIGHT:'Brightness of the lamp behind the picture.'};
const knob=(i,d)=>{if(i==4){if(!d){say('VOLUME','This knob only turns.');return}s.vol=Math.max(0,Math.min(100,s.vol+d*3));say('VOLUME','Loudness of the speakers and headphones. The screen does not show it.');return}
 if(s.m||s.ask){say('Knobs','Close the menu first.');return}if(lock()){say('Locked','The picture knobs do not work while CONTROL is on REMOTE.');return}s.fnShow=0;s.fs='';const n=kname(i),q=KN[n];
 if(i<2&&(pc()||v('VIDEO CONFIG','MONO')=='ON')){say(n,'It does not work with a computer picture or with MONO on.');return}if(i==2&&s.hv){say(n,'It does not work during HV DELAY.');return}
 if(!d&&s.kn?.n==n){s.kn=null;say(n,'Saved.');return}s.kn={n};knobT();if(d)s.K[n]=Math.max(q[0],Math.min(q[1],s.K[n]+d));say(n,WK[n]+` ${q[0]} to ${q[1]}, factory value ${q[2]}. Press the knob again to save. It also saves after 10 seconds.`)};
const input=n=>{if(lock()&&v('CONTROL','LOCAL ENABLE')!='INPUT'){say('Locked','INPUT SELECT does not work while CONTROL is on REMOTE.');return}if(s.m||s.ask){s.m=s.ask=null}s.inp=n;s.kn=null;if(!sdi()&&!yp())s.pp=0;if(pc())s.subw='',s.hv=0;status();say(n,{VIDEO:'Composite video on the VIDEO sockets.',SDI1:'HD or SD on SDI IN 1.',SDI2:'HD or SD on SDI IN 2.','YPBPR/RGB':'The four component sockets. The INPUT SELECT menu chooses YPBPR, RGB video or a computer.','DVI-D':'The DVI-D socket. The INPUT SELECT menu chooses video or a computer.'}[n])};
const power=()=>{s.on=!s.on;s.m=s.ask=s.kn=null;s.fnShow=0;s.fs='';if(!s.on){s.hv=0;s.blue=0;s.subw='';s.pp=0;say('Off')}else{const p=v('SYSTEM CONFIG','POWER ON SETUP');if(p!='LAST')load(p);status();say('On','The settings follow POWER ON SETUP.')}};
const act=a=>{if(a=='pw'){power();return}if(a=='on'){if(!s.on)power();return}if(/^t[rg]/.test(a)){const q=a.slice(0,2);s[q]=a[2]=='1'?1:a[2]=='0'?0:s[q]?0:1;say('Tally',s.tr&&s.tg?'Red and green together give orange.':'A contact on the GPI socket switches the lamp.');return}
 if(!s.on){say('The monitor is off','Press POWER.');return}
 if(a=='x'){s.m=s.ask=s.kn=null;s.fnShow=0;s.fs='';s.subw='';s.pp=0;s.hv=0;s.blue=0}else if(a=='menu')menu();else if(a.startsWith('i:'))input(a.slice(2));
 else if(/^f\d/.test(a)){const i=+a[1]-1;if(i<3&&s.ask){if(i==2){const q=s.ask;s.ask=null;if(!q.run&&!q.cur)q.yes()}else move(i?-1:1)}else if(s.m){if(i<3)i==2?enter():move(i?-1:1)}else fn(i)}
 else if(a.startsWith('F:')){s.m=s.ask=s.kn=null;set('FUNCTION','FUNCTION1',a.slice(2));s.fnShow=1;fn(0)}
 else if(a[0]=='k'){const [,i,o,n]=/k(\d)([+-]?)(\d*)/.exec(a);knob(+i-1,o?(o=='+'?1:-1)*(+n||1):0)}
 else if(a[0]=='='){const [m,n,x]=a.slice(1).split('~');set(m,n,x)}};
function go(q){const [m,a,b]=String(q).split('|');if(!s.on)power();if(m=='m'){if(lock()&&M[+a].id!='CONTROL')set('CONTROL','CONTROL','LOCAL');s.ask=s.kn=null;s.fnShow=0;s.fs='';const P=M[+a],fr=P.from;s.m={pg:-1,i:Math.max(0,MAIN.indexOf(fr||P.id))};if(fr){open(mi(fr),M[mi(fr)].f.findIndex(f=>f.n==(P.id=='COMP.'?'COMP.':'COLOR TEMP.')));if(P.id=='COMP.'){set('INPUT SELECT','YPBPR/RGB','RGB-COMP.');s.inp='YPBPR/RGB'}else{s.var=1;set('VIDEO CONFIG','COLOR TEMP.','VAR1')}}open(+a,+b||0)}else if(m=='act')a.split(',').forEach(act)}
const view=()=>{const X=n=>v('MARKER',n),D={on:s.on,inp:inName(),fmt:sdi()||yp()?'1080/59.94I':'',hatch:X('CROSS HATCH')=='OFF'?'':X('CROSS HATCH'),blue:!!s.blue,subw:s.subw,full:v('SYSTEM CONFIG','SUB WINDOW'),pp:!!s.pp,film:v('VIDEO CONFIG','GAMMA SELECT')=='FILM'&&!pc(),lock:lock(),sd43:s.inp=='VIDEO'&&v('VIDEO CONFIG','SD ASPECT')=='4:3'};
 const sd=v('SYSTEM CONFIG','STATUS DISPLAY');D.stat=sd=='CONTINUE'||sd!='OFF'&&s.stat;const u=x=>x=='OFF'?'':x;
 if(X('MARKER')=='ON'&&!s.pp&&!pc())D.mark={a:u(X('16:9')),b:u(X('4:3')),c:X('CENTER')=='ON',back:X('BACK'),type:X('MARKER TYPE')};
 if(scoped()&&!s.pp){D.scope=wfm();D.pos=v('DISPLAY SETUP','POSITION');D.vm=v('DISPLAY SETUP','VECTOR MODE')}
 if(v('AUDIO','LEVEL METER')=='ON'&&sdi()&&v('AUDIO','INPUT SELECT')=='AUTO')D.meter={n:parseInt(v('AUDIO','CH SELECT')),point:v('AUDIO','0 dB POINT')=='ON',info:v('AUDIO','CH INFO.')=='ON'};
 if(v('DISPLAY SETUP','TIME CODE')=='ON'&&sdi()){const q=v('DISPLAY SETUP','TC MODE');D.tc=q+(/UB/.test(q)?' 01 02 10 02':' 01:02:10:02')}
 if(v('DISPLAY SETUP','CLOSED CAPTION')=='ON'&&s.inp=='VIDEO'&&v('INPUT SELECT','VIDEO')!='PAL'&&!s.hv)D.cc=v('DISPLAY SETUP','CC MODE');
 if(s.kn){const q=KN[s.kn.n];D.kn={n:s.kn.n,a:q[0],b:q[1],v:s.K[s.kn.n]}}
 if(s.fnShow||s.fs)D.fn={names:s.fnShow?[0,1,2,3,4].map(fnName):[],st:s.fs};
 if(s.ask)D.ask={t:s.ask.t,l:s.ask.l,cur:s.ask.cur,run:s.ask.run};else if(s.m){const e=s.m.edit,q=s.m.pg>=0&&M[s.m.pg],f=q&&q.f[s.m.i];if(e&&f&&(/SHARPNESS [HV]/.test(f.n)||q.id=='WHITE BALANCE'&&f.r)){D.line=f.n+'   '+e.x;D.cc=D.kn=0}else D.menu=page();if(D.menu)D.tc=D.meter=D.cc=0}return D};
const leds=()=>[0,1,2,3].map(i=>s.on&&(i<3?s.K[kname(i)]!=KN[kname(i)][2]:s.K.CONTRAST!=50||s.K.BACKLIGHT!=60)),B=(a,t,o='')=>`<button data-a="${a}" ${o}>${t}</button>`;
function draw(){const D=view(),g=$('#c').getContext('2d');LH17_DRAW(g,1280,768,D);const L=leds(),ta=!s.on?'':s.tr&&s.tg?'a':s.tr?'r':s.tg?'g':'',led=(on,c='')=>`<i class="led ${c} ${on?'on':''}"></i>`;$('#t').className=ta;const act=document.activeElement?.dataset?.a;
 $('#i').innerHTML=B('pw',led(s.on,'gr')+'POWER')+INP.map(n=>B('i:'+n,led(s.on&&s.inp==n,'gr')+n.replace('YPBPR','YP<sub>B</sub>P<sub>R</sub>'))).join('');
 $('#f').innerHTML=B('menu','MENU')+B('f1','∨<small>1</small>')+B('f2','∧<small>2</small>')+B('f3','ENTER<small>3</small>')+B('f4','4',`aria-label="FUNCTION 4"`)+B('f5','5',`aria-label="FUNCTION 5"`);
 $('#k').innerHTML=['PHASE','CHROMA','BRIGHT','CONT/B.LIGHT','VOLUME'].map((n,i)=>`<div>${i<4?B('k'+(i+1),led(L[i])+`Press<small>${n}</small>`):`<span class="vol">${n}</span>`}${B('k'+(i+1)+'-','−',`aria-label="Turn ${n} left"`)}${B('k'+(i+1)+'+','+',`aria-label="Turn ${n} right"`)}</div>`).join('');
 $('#x').innerHTML=B('tr','Red tally',`aria-pressed="${!!s.tr}"`)+B('tg','Green tally',`aria-pressed="${!!s.tg}"`)+B('x','Clear the screen');$('#s').innerHTML=`<b>${s.msg[0]}</b>${s.msg[1]}`;if(act)document.querySelector(`[data-a="${act}"]`)?.focus({preventScroll:true});
 const h=document.documentElement.offsetHeight;try{parent.postMessage({sim:{h,state:cp({D,L,ta,inp:INP.indexOf(s.inp),on:s.on})}},'*')}catch(e){}}
let Rp,T0,used=0;const end=()=>{clearInterval(Rp);clearTimeout(T0)};
addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a;used=0;end();if(a&&(/^k\d[+-]/.test(a)||s.m&&/^f[12]/.test(a)))T0=setTimeout(()=>{used=1;Rp=setInterval(()=>{act(a);draw()},70)},420)});for(const t of ['pointerup','pointercancel'])addEventListener(t,end);
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(used){used=0;return}act(b.dataset.a);draw()});addEventListener('contextmenu',e=>e.target.closest('[data-a]')&&e.preventDefault());
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act){g.act.split(',').forEach(act);draw()}if(g?.go){go(g.go);draw()}});addEventListener('resize',()=>draw());
window.__sim={s,act,go,view,draw,M};status();draw();document.fonts?.ready.then(()=>draw());
})();
