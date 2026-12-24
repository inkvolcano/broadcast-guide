/* Working copy of the menus and buttons of the JVC DT-3D24G1. The rules come from JVC's instructions; the comments give the pages. */
{
const $=i=>document.getElementById(i),cv=$('c'),NAME='DT-3D24G1',PH=500;
cv.width=1200;cv.height=PH*1.5;cv.style.aspectRatio='800/'+PH;const g=cv.getContext('2d');
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,key(i)].join('>')};if(c.o){c.v=c.d==null?null:c.o.indexOf(c.d);if(c.v<0)throw Error('bad start '+c.path)}c.v0=c.v;if(i.s)c.s=copy(i.s,[...path,key(i)]);return c});
const TREE=copy(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const MM='MAIN MENU>',SU='SET-UP MENU>',CA='CAMERA ASSIST MENU>',MK=MM+'MARKER>',D3=MM+'3D SETTING>',AU=MM+'AUDIO SETTING>',LM=AU+'LEVEL METER SETTING>',SC=MM+'SCOPE SETTING>',FS=SU+'FUNCTION SETTING>',RS=SU+'REMOTE SETTING>',IN=SU+'INFORMATION>',WB=SU+'WHITE BALANCE SET.>';
const V=p=>{const i=ALL[p];return i&&i.v!=null?i.o[i.v]:null},set=(p,v)=>{const i=ALL[p];if(i&&i.o){const n=i.o.indexOf(v);if(n>=0)i.v=n}};
/* example signals: the left camera on SDI 1/L and the right one on SDI 2/R, in the format of the figure on page 10, and a side-by-side 3D picture on DVI. Both formats are in the tables on pages 33 and 34. */
const SIG={SDI1:{n:'SDI 1/L',f:'1080/60i',e:'L'},SDI2:{n:'SDI 2/R',f:'1080/60i',e:'R'},DVI:{n:'DVI',f:'1080/60p'}};
const CUR0=()=>({A:{L:272,R:185,H:.38},B:{L:933,R:1027,H:.11}});/* the distances of 87 and 94 pixels are those in the figure on page 16 */
const cam={on:true,inp:'SDI1',sync:true,mute:false,mono:false,scope:0,mark:false,chk:0,tc:false,one:false,status:0,msg:'',tally:0,k:{chroma:0,bright:0,contrast:0},names:{SDI1:'CAMERA-1'},ch:{SDI1:[0,1],SDI2:[0,1]},d3:false,mix:false,fmt:1,cur:0,grp:0,sel:0,lines:CUR0(),grid:100,win:false,assist:'',sp:.5,sh:.6,ssel:0,x:0,ind:'L',seq:'L'};
let m=null,ch=null,sm=null,au=null,say='',tim=0,mt=0,seqT=0;const CHK=['','R','G','B'],sdi=()=>cam.inp!='DVI';
const flash=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(mt);mt=setTimeout(()=>{cam.msg='';draw()},2500)};
const stat=()=>{if(V(IN+'STATUS DISPLAY')=='OFF')return;cam.status=1;clearTimeout(tim);tim=setTimeout(()=>{cam.status=0;draw()},3000)};
/* page 21: the channels that each group offers */
const chans=()=>{const G={'1G':[1,1],'2G':[2,2],'3G':[3,3],'1-2G':[1,2],'1-3G':[1,3]}[V(AU+'E.AUDIO GROUP')||'1-3G'],a=(G[0]-1)*4+1,b=G[1]*4,l=[];for(let i=a;i<=b;i++)l.push(''+i);for(let i=a;i<b;i+=2)l.push(i+'+'+(i+1));for(let i=a;i<b;i+=4)l.push(i+' - '+(i+3));if(b-a>4){l.push('1 - 8');if(b>=12)l.push('1 - 12')}return l};
/* page 22: some scope settings are not on the menu in MIX mode or with camera assist on */
const vis=i=>!(i.nomix&&(cam.mix||cam.assist)),grey=i=>i.pin&&V(RS+'PARALLEL TYPE')!='SET'?'Set PARALLEL TYPE to SET first':'';
const here=()=>m.stack.at(-1),rows=h=>h.l.filter(vis);
const val=i=>i.a=='model'?NAME:i.free||i.a=='info'?'':i.o?(i.v==null?'':i.o[i.v]):null;
const barOf=i=>i.free?.5:i.o&&i.o.length>9&&!i.pin?(i.v==null?.5:i.v/(i.o.length-1)):null;
const open=(l,title,of)=>{m=m||{stack:[]};m.stack.push({l,title,of,cur:0})},isCA=()=>m&&m.stack[0].of==ALL['CAMERA ASSIST MENU'];
/* the image of one camera, after LR SWAP and RIG SETTING (pages 14 and 15) */
const eyeOf=e=>{const s=V(CA+'LR SWAP')=='ON'?(e=='L'?'R':'L'):e,r=V(CA+'RIG SETTING');return {s,f:r!='OFF'&&r[0]==s?({H:'h',V:'v',R:'r'}[r[2]]):''}};
const fmt=()=>V(D3+(sdi()?'SDI':'DVI')+' FORMAT '+cam.fmt);
function pic(){const L=eyeOf('L'),R=eyeOf('R'),dim=V(D3+'L. INTENSITY')=='LOW',A=cam.assist;
 if(A=='split')return {t:'split',a:L,b:R,v:cam.sp,h:cam.sh,dim};if(A=='seq')return {t:'one',a:cam.seq=='L'?L:R,h:cam.sh,mark:cam.seq,dim};if(A=='ind')return {t:'one',a:cam.ind=='L'?L:R,h:cam.sh,mark:cam.ind,dim};if(A=='shift'||A=='ana')return {t:A,a:L,b:R,x:cam.x};
 if(cam.mix)return cam.d3?{t:'3d',a:L,b:R}:{t:'sbs',a:L,b:R};
 const l={s:'L',f:''},r={s:'R',f:''};if(cam.inp=='DVI'){const f=fmt();if(cam.d3&&/SbS-HD/.test(f||'')){const [a,b]=f=='SbS-HD-RL'?[r,l]:[l,r],s=V(D3+'SINGLE IMAGE');return s=='LEFT'?{t:'one',a}:s=='RIGHT'?{t:'one',a:b}:{t:'3d',a,b}}return {t:'sbs',a:l,b:r}}
 return {t:'one',a:{s:SIG[cam.inp].e,f:''}}}
const tallyCol=()=>V(FS+'TALLY SELECT')=='RED'?'#e23b3b':'#38b24a';
/* page 17: green and magenta, and red and orange beyond the limits */
const lineCol=(n,G)=>{const p=(G.L-G.R)/19.2,far=parseFloat(V(D3+'FAR LIMIT')||'-99'),near=parseFloat(V(D3+'NEAR LIMIT')||'99'),o=p<far||p>near;return n=='A'?(o?'#ff4b4b':'#4be36a'):(o?'#ff9d2e':'#ff5fe0')};
const groups=()=>[['A'],['B'],['A','B']][cam.grp],SEL=['L','R','H','LR'];
function view(){const s=SIG[cam.inp],v={off:!cam.on,sync:cam.sync};if(!cam.on)return v;const ns=V(MM+'SYNC FUNCTION>NO SYNC ACTION');if(!cam.sync){if(ns=='GRAY B.')v.gray=1;if(ns=='P.SAVE'||ns=='STANDBY')v.black=1}
 v.pic=pic();v.mono=cam.mono;v.check=CHK[cam.chk];const K=cam.k;v.sat=1+K.chroma/10;v.bri=K.bright*6;v.con=1+K.contrast/14;
 v.lineHigh=V(MK+'LINE BRIGHTNESS')!='LOW';const a=V(MK+'AREA MARKER'),sf=V(MK+'SAFETY MARKER'),ok=!cam.one&&!cam.d3&&!cam.mix&&!cam.assist;v.areaAsp=V(MK+'MARKER ASPECT')||'4:3';if(cam.mark&&ok){if(a!='OFF')v.area=a;if(sf!='OFF'){v.safety=sf;v.safeSize=parseInt(V(MK+'SAFETY AREA'))}}
 if(ok){v.frame=V(MK+'FRAME')=='ON';v.center=V(MK+'CENTER MARKER')=='ON'}
 const low=V(IN+'POSITION')=='LOWER',cur=cam.d3&&cam.cur&&!cam.assist;
 if(cur){const dim=V(D3+'L. INTENSITY')=='LOW';if(cam.cur==2)v.cur={t:'grid',w:cam.grid,win:cam.win,dim,low};else{const G=groups();v.cur={t:'cur',dim,low,g:G.map((n,i)=>({n,...cam.lines[n],col:lineCol(n,cam.lines[n]),sel:Math.floor(cam.sel/4)==i?SEL[cam.sel%4]:''}))}}}
 if(cam.scope&&!cur&&cam.assist!='shift'&&cam.assist!='ana'){const S=cam.scope,both=cam.mix||cam.assist,t=S%2?'Wave':'Vector',e=both?[eyeOf('L'),eyeOf('R')]:[{s:s.e||'L',f:''}];v.scope={t,a:e[0],b:e[1],diff:both&&S>2,pos:V(SC+'POSITION')||'1',big:!both&&V(SC+'SIZE')=='LARGE',clear:!both&&V(SC+'TRANSPARENT')=='ON',lab:'YPBPR',wave:V(SC+'WAVE DISPLAY'),gain:+(V(SC+'GAIN')||0),over:!both&&V(SC+'WAVE OVER LEVEL>MARKING')=='ON'?+(V(SC+'WAVE OVER LEVEL>LEVEL')||100):0}}
 const am=V(LM+'LEVEL METER ch');if(am&&am!='OFF'&&sdi()&&!cur){const c=[];for(let i=1;i<=12;i++)c.push(i);v.meter={ch:c,half:6,div:am=='DIVIDE',low,white:V(LM+'BAR TYPE')=='W.100',ref:parseInt(V(LM+'REFERENCE LEVEL')||'-20'),over:parseInt(V(LM+'OVER LEVEL')||'-10')}}
 const sd=V(IN+'STATUS DISPLAY'),id=V(IN+'SOURCE ID'),two=cam.assist?cam.assist!='shift':isCA()||cam.mix&&!cam.d3,T1='12:34:56:01';
 v.info={low,src:/ON|AUTO/.test(id||'')?cam.names[cam.inp]||'':'',srcCol:id=='AUTO'&&cam.tally?tallyCol():null,crc:V(IN+'CRC ERROR')=='ON'&&sdi(),tc:cam.tc&&sdi()&&!two?(cam.sync?T1:'- -:- -:- -:- -'):'',tcs:cam.tc&&sdi()&&two&&cam.sync&&cam.assist!='ana'?['TC1 12:34:56:01','TC2 12:34:56:03','DIF 00:00:00:02']:null,fmt:sd=='ON'&&cam.sync?s.f:'',big:sd!='ON'};
 const conv=cam.d3&&!cam.mix?fmt():'',fm=V(SU+'SDI FORMAT');if(cam.status||!cam.sync&&!m)v.status=cam.sync?[s.f+(sdi()&&fm!='AUTO'?' M':''),...(sdi()&&!cam.mix&&V(MM+'SDI DUAL LINK')=='ON'?['DUAL LINK'+(conv?'   '+conv:'')]:conv?[conv]:[]),...(cam.mute?['MUTING ON']:[]),...(V(D3+'FRAME SYNC.')=='ON'?['FRAME SYNC.']:[])]:['NO SYNC'];if(v.status)v.info=null;if(cur)v.info=v.status=null;
 v.msg=cam.msg;if(au!=null&&sdi()){const c=chans(),q=cam.ch[cam.mix?'SDI1':cam.inp];v.audio={cur:au,l:c[Math.min(q[0],c.length-1)],r:c[Math.min(q[1],c.length-1)]};delete v.info;delete v.status}
 if(sm){const i=sm.l[sm.i],p=V(FS+'sub menu POSI.')||'LOWER1';v.sub={n:i.n,ic:i.ic,v:val(i),bar:/2/.test(p)?null:barOf(i),up:/UPPER/.test(p)};delete v.info;delete v.status}
 else if(m&&!cam.assist){const h=here();let l=rows(h),of='',cur=h.cur;if(h.of.pages){const P=h.of.pages,n=Math.floor(cur/P);of=(n+1)+' / '+Math.ceil(l.length/P);l=l.slice(n*P,n*P+P);cur-=n*P}
  v.menu={title:ch?'CHARACTER SET.':h.title,of:ch?'':of,cur,rows:ch?[]:l.map(i=>({n:i.n,ic:i.ic||(i.a=='sub'?'sub':i.a=='reset'?'reset':''),v:i.s||i.a=='view'?null:val(i),grey:!!grey(i)})),icons:l.some(i=>i.ic||i.a=='sub'||i.a=='reset'),min:Math.max(h.of.pages||0,l.length,6),chars:ch,guide:[isCA()?'ADJUST:':'ENTER:']};if(!isCA())delete v.info;delete v.status}
 return v}
function lamps(){const L={};if(!cam.on)return L;L['in'+cam.inp]=1;if(cam.mix||sdi()&&V(MM+'SDI DUAL LINK')=='ON')L.inSDI1=L.inSDI2=1;L.color=cam.mono;L.scope=!!cam.scope;L.mark=cam.mark;L.check=!!cam.chk;L.tc=cam.tc;L.one=cam.one;L.cursor=!!cam.cur;L.d3=cam.d3;L.mix=cam.mix;L.assist=!!isCA();return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=t=>[t].flat().map(x=>`<a href="${URL0}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';const one=i=>{const o=optT(i),gr=grey(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}${gr?`<p><mark>${esc(gr)}.</mark></p>`:''}${!i.fix&&(i.o&&i.v==null||i.free)?'<p>Empty, because the manual does not show the value.</p>':''}<p>${pg(i.p)}</p>`};
 if(sm)h=one(sm.l[sm.i])+'<p>Up and down go to the next setting. MENU goes back to the menu.</p>';
 else if(ch)h=`<b>CHARACTER SET.</b><p>Up and down change the character. Right goes to the next one. MENU stores the name for ${SIG[cam.inp].n}.</p><p>${pg(24)}</p>`;
 else if(cam.assist)h=one(MENU[2].s.find(i=>i.v3==cam.assist))+'<p>MENU goes back to the list. CAMERA ASSIST closes everything.</p>';else if(m)h=one(rows(here())[here().cur]);
 else if(au!=null)h=`<b>Audio channels</b><p>Up and down pick the left or the right speaker. Left and right pick the channel. The choice depends on E.AUDIO GROUP in the menu.</p><p>${pg(10)}</p>`;
 else if(cam.on&&cam.d3&&cam.cur==1)h=`<b>3D cursor</b><p>The numbers show how far the L and R lines are apart. Plus is in front of the screen, minus is behind it. PUSH SEL. picks a line, POSITION moves it, and SELECT changes between group A, B and both.</p><p>${pg([16,17])}</p>`;
 else if(cam.on&&cam.d3&&cam.cur==2)h=`<b>Grid</b><p>POSITION makes the squares larger or smaller. SELECT opens a window in the middle. Hold PUSH SEL. for 100 pixels again.</p><p>${pg(17)}</p>`;
 else if(cam.on&&(cam.mix||cam.d3))h=`<b>${cam.mix?'MIX mode':SIG[cam.inp].n}${cam.d3?', 3D on':''}</b><p>${cam.d3?(cam.mix||pic().t=='3d'?'Both images lie over each other. With the 3D glasses each eye sees its own one.':cam.inp=='DVI'?'The picture stays side by side. Pick SbS-HD-LR for this example, in MAIN MENU, 3D SETTING, DVI FORMAT '+cam.fmt+'.':'This example signal has one image, so there is nothing to see in 3D. Press MIX to add the other camera.'):'The left image from SDI 1/L and the right one from SDI 2/R, side by side. Press 3D to see them in 3D.'}</p><p>${pg(13)}</p>`;
 else h=`<b>${cam.on?SIG[cam.inp].n:'Standby'}</b><p>${cam.on?{SDI1:'The left camera. ',SDI2:'The right camera. ',DVI:'A side-by-side 3D picture. Press 3D. '}[cam.inp]+'Press MENU for the MAIN MENU, or Set-Up for the SET-UP MENU.':'Press the power button to switch the monitor on.'}</p>`;{const v=view();$('mx').hidden=!(!v.off&&!v.black&&v.meter&&v.sync&&!v.status&&!v.audio)}$('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){const st=view();drawScreen(g,1200,PH*1.5,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));$('sync').setAttribute('aria-pressed',!cam.sync);$('tal').setAttribute('aria-pressed',!!cam.tally);
 if(cam.on&&cam.assist=='seq'&&!seqT)seqT=setInterval(()=>{cam.seq=cam.seq=='L'?'R':'L';draw()},500);if((!cam.on||cam.assist!='seq')&&seqT){clearInterval(seqT);seqT=0}
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:cam.on,save:cam.on&&st.black,tally:cam.on&&cam.tally?tallyCol():''}}},'*')}
const adj=(i,d)=>{const why=grey(i);if(why){say=why;return}if(i.fix||i.a){if(i.a=='info')say='The manual gives no example value';return}
 if(i.free){say='The picture changes. The manual does not show the value';return}if(!i.o)return;const num=i.o.length>9&&!i.pin;
 if(i.v==null)i.v=d>0?0:i.o.length-1;else if(num)i.v=Math.max(0,Math.min(i.o.length-1,i.v+d));else i.v=(i.v+d+i.o.length)%i.o.length;
 if(i.pin&&i.v){const used=[1,2,3,4,5].map(n=>RS+'PIN'+n).filter(p=>p!=i.path).map(V);let n=0;while(i.v&&used.includes(i.o[i.v])&&n++<40)i.v=(i.v+d+i.o.length)%i.o.length}
 if(i.path==AU+'BALANCE'&&cam.mute){cam.mute=false;say='Muting is off again'}if(i.path==MM+'ASPECT')say='The manual does not say which signals this changes. The example signals are 16:9 and stay so here'};
const doReset=i=>{const all=i.path==SU+'all reset',base=all?'':i.up.path+'>';for(const p in ALL)if(p.startsWith(base)&&!(base==WB&&!ALL[p].free))ALL[p].v=ALL[p].v0;
 if(all){Object.assign(cam,{names:{SDI1:'CAMERA-1'},lines:CUR0(),grid:100});m=null;stat();say='All settings are back to their defaults. The real monitor goes to standby and comes back on. On DC power it stays in standby'}else say=(base==WB?'The drive levels and cutoff points are':`${i.up.n} is`)+' back to the default'};
const doIt=i=>{const why=grey(i);if(why){say=why;return}switch(i.a){case 'reset':doReset(i);break;case 'sub':sm={l:rows(here()).filter(q=>!q.a&&!q.s),i:0};break;case 'chars':ch={t:(cam.names[cam.inp]||'').padEnd(10).split(''),i:0};break;case 'view':cam.assist=i.v3;cam.ssel=0;cam.seq=cam.ind='L';break;default:adj(i,1)}};
/* order of the characters as printed under CHARACTER SET., page 24 */
const CHARS=' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&()*+,-./:<>_';
const store=()=>{cam.names[cam.inp]=ch.t.join('').trimEnd();ch=null},close=()=>{if(ch)store();m=sm=au=null;cam.assist=''};
const locked=k=>{const l=V(SU+'CONTROL LOCK');return l=='ALL LOCK'||k&&l=='VOL.LOCK'},cl=(v,a,b)=>Math.max(a,Math.min(b,v));
/* POSITION knob and PUSH SEL. button, pages 8, 15 and 17 */
function position(d){const A=cam.assist;if(A=='shift'||A=='ana'){cam.x=cl(cam.x+d*5,-200,200);return}if(A){if(A=='split'&&!cam.ssel)cam.sp=cl(cam.sp+d*.05,0,1);else cam.sh=cl(cam.sh-d*.05,0,1);return}
 if(cam.d3&&cam.cur==2){cam.grid=cl(cam.grid+d*10,40,400);return}if(cam.d3&&cam.cur==1){const G=cam.lines[groups()[Math.floor(cam.sel/4)]],s=SEL[cam.sel%4];if(s=='H')G.H=cl(G.H-d*.04,0,1);for(const k of s=='H'?[]:s)G[k]=cl(G[k]+d*20,0,1919);return}say='POSITION works with the 3D cursor and the camera assist functions'}
function push(){if(cam.assist=='split'){cam.ssel=1-cam.ssel;say='POSITION now moves the '+(cam.ssel?'horizontal':'vertical')+' line'}else if(cam.d3&&cam.cur==1&&!cam.assist)cam.sel=(cam.sel+1)%(groups().length*4);else say='PUSH SEL. picks a line in SPLIT and with the 3D cursor'}
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined;say='';
 if(c=='power'){cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat();draw();return}
 if(c=='close'){if(!cam.on)cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');set(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;stat();draw();return}
 if(!cam.on){say='The monitor is on standby';draw();return}
 if(c=='setup'){close();open(ALL['SET-UP MENU'].s,'SET-UP MENU',ALL['SET-UP MENU']);draw();return}
 const inLock=m&&m.stack[0].of==ALL['SET-UP MENU']&&V(SU+'CONTROL LOCK')=='ALL LOCK';if(locked(c=='knob'&&!/position/.test(v))&&!inLock){flash('Control lock on!','The front panel is locked. Open the SET-UP MENU and set CONTROL LOCK to OFF');draw();return}
 const NE=t=>flash('NO EFFECT',t),on=k=>v?v=='ON':!cam[k];
 switch(c){
 case 'menu':if(sm)sm=null;else if(ch)store();else if(au!=null)au=null;else if(cam.assist)cam.assist='';else if(m){m.stack.pop();if(!m.stack.length)m=null}else open(ALL['MAIN MENU'].s,'MAIN MENU',ALL['MAIN MENU']);break;
 case 'assist':if(v=='OFF'){if(isCA())close();break}if(isCA()){close();break}if(!sdi())NE('CAMERA ASSIST needs an SDI input');else{close();cam.mark=false;open(ALL['CAMERA ASSIST MENU'].s,'CAMERA ASSIST MENU',ALL['CAMERA ASSIST MENU'])}break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(cam.assist)break;if(sm){sm.i=(sm.i+d+sm.l.length)%sm.l.length;break}if(ch){const i=CHARS.indexOf(ch.t[ch.i]);ch.t[ch.i]=CHARS[(i-d+CHARS.length)%CHARS.length];break}
  if(m){const h=here(),n=rows(h).length;h.cur=(h.cur+d+n)%n}else if(au!=null)au=1-au;
  else if(c=='up'){cam.mute=!cam.mute;stat();say=cam.mute?'The sound is off':'The sound is on again'}else say='Without a menu the down arrow has no job of its own. Hold it and press the left arrow for the SET-UP MENU';break}
 case 'left':case 'right':{const d=c=='left'?-1:1;if(cam.assist)break;if(sm){adj(sm.l[sm.i],d);break}if(ch){ch.i=cl(ch.i+d,0,9);break}
  if(m){const i=rows(here())[here().cur];if(i.s){if(d>0)open(i.s,i.n,i)}else if(i.a){if(d>0)doIt(i)}else adj(i,d)}
  else if(!sdi())NE('Picking the audio channel needs an SDI input');else if(au==null)au=0;else{const n=chans().length,q=cam.ch[cam.mix?'SDI1':cam.inp];q[au]=(Math.min(q[au],n-1)+d+n)%n}break}
 case 'in':close();if(cam.inp!=v){cam.inp=v;Object.assign(cam,{mark:false,mono:false,one:false,chk:0,mix:false,d3:false,cur:0,scope:0,fmt:1})}stat();break;
 case 'color':cam.mono=on('mono');break;case 'check':cam.chk=v!=null?+v:(cam.chk+1)%4;break;
 case 'scope':cam.scope=v!=null?+v:(cam.scope+1)%(cam.mix||cam.assist?5:3);if(cam.scope&&cam.d3&&cam.cur)say='The scopes do not show with the 3D cursor';if(cam.scope&&(cam.assist=='shift'||cam.assist=='ana'))say='The scopes do not show here';break;
 case 'mark':if(cam.d3||cam.mix)NE('The markers need 3D and MIX to be off');else if(cam.one)NE('Markers do not show in 1:1');else{cam.mark=on('mark');if(cam.mark&&V(MK+'AREA MARKER')=='OFF'&&V(MK+'SAFETY MARKER')=='OFF')say='Nothing shows yet. Pick a style for AREA MARKER or SAFETY MARKER in the MARKER menu'}break;
 case 'one':cam.one=on('one');say=cam.one?'The picture shows in its own resolution. The example picture is as wide as the panel, so it looks the same':'';break;
 case 'cursor':if(!cam.d3)NE('The 3D cursor needs 3D on');else{cam.cur=v!=null?+v:(cam.cur+1)%3;cam.sel=0}break;
 case 'd3':cam.d3=on('d3');if(!cam.d3)cam.cur=0;else cam.mark=false;if(!cam.mix)stat();break;
 case 'mix':if(!sdi())NE('MIX needs the two SDI inputs');else{close();cam.mix=on('mix');if(cam.mix)cam.mark=false;cam.scope=0;cam.cur=cam.d3?cam.cur:0}break;
 case 'select':if(cam.assist=='ind')cam.ind=cam.ind=='L'?'R':'L';else if(cam.d3&&cam.cur==1){cam.grp=(cam.grp+1)%3;cam.sel=0}else if(cam.d3&&cam.cur==2)cam.win=!cam.win;else if(cam.d3&&!cam.mix){cam.fmt=3-cam.fmt;stat();say='3D format '+cam.fmt+' of the menu: '+(fmt()||'not set yet')}else say='SELECT works in 3D mode, with the 3D cursor and in INDIVIDUAL';break;
 case 'push':push();break;
 case 'pushhold':if(cam.assist)Object.assign(cam,{sp:.5,sh:.6,x:0});else if(cam.d3&&cam.cur==2)cam.grid=100;else if(cam.d3&&cam.cur==1)cam.lines=CUR0();say='The lines and the right image are back in place';break;
 case 'tc':cam.tc=on('tc');if(cam.tc&&!sdi())say='The time code comes from an SDI signal';break;
 case 'knob':{const [k,d]=v.split(':'),n=d=='+'?1:-1;if(k=='position'){position(n);break}if(k=='volume'){cam.mute=false;say='The volume changes'+(n>0?' to louder':' to softer');break}cam.k[k]=cl(cam.k[k]+n,-5,5);break}
 }draw()}
function go(path){if(!cam.on)cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}if(/^CAMERA/.test(path)&&!sdi())cam.inp='SDI1';if(!vis(it)||it.up&&!vis(it.up))cam.mix=false;
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);for(let n=1;n<chain.length;n++){const u=chain[n-1];open(u.s,u.n,u);here().cur=rows(here()).indexOf(chain[n])}if(!m)open(it.s,it.n,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(!m){act(cam.on?'menu':'power:ON');return}if(cam.assist){act('menu');return}if(ch||sm){act('right');return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*PH,h=here(),V0=view().menu,n=V0.rows.length,hh=Math.max(230,V0.min*27+96),y0=Math.max(6,(PH-hh)/2),i=Math.floor((y-y0-42)/27);if(x>140&&x<660&&i>=0&&i<n){const k=h.cur-V0.cur+i;if(k==h.cur)act('right');else{h.cur=k;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('400 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
