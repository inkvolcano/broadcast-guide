/* Working copy of the menus and buttons. Rules from JVC's instructions; the comments give the DT-V17G1 pages. */
{
const $=i=>document.getElementById(i),cv=$('c'),M=(/m=(\w+)/.exec(location.hash)||[])[1]||'24',NAME=NAMES[M],B=BIG.includes(M),N=NEW.includes(M),PH=B?500:450;
cv.width=1200;cv.height=PH*1.5;cv.style.aspectRatio='800/'+PH;const g=cv.getContext('2d');
const copy=(l,path)=>l.filter(i=>shown(i,M)).map(i=>{const c={...i,path:[...path,key(i)].join('>')};c.o=vals(i,M);c.w=note(i,M);c.what=val1(i.what,M);if(c.free)c.val=N?null:0;else if(c.o){const d=start(i,M);c.v=d==null?null:c.o.indexOf(d);if(c.v<0)throw Error('bad start '+c.path)}c.v0=c.free?c.val:c.v;if(i.s)c.s=copy(i.s,[...path,key(i)]);return c});
const TREE=copy(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const MM='MAIN MENU>',SU='SET-UP MENU>',MK=MM+'MARKER>',AU=MM+'AUDIO SETTING>',LM=AU+'LEVEL METER SETTING>',SC=MM+'SCOPE SETTING>',FS=SU+'FUNCTION SETTING>',RS=SU+'REMOTE SETTING>',IN=SU+'INFORMATION>',WB=SU+'WHITE BALANCE SET.>',CC=MM+'CLOSED CAPTION>',LS=FS+'LCD SAVER>';
const V=p=>{const i=ALL[p];return i&&i.v!=null?i.o[i.v]:null},set=(p,v)=>{const i=ALL[p];if(i&&i.o){const n=i.o.indexOf(v);if(n>=0)i.v=n}};
/* example signals: SDI 1 as in the information figure and SDI 2 as in the status figure (page 7). The others are formats from the table of signals. */
const RGB2=M!='21'&&M!='15',SIG={SDI1:{n:'SDI 1',f:['1080/60i']},SDI2:{n:'SDI 2',f:['1080/59.94i','3G  A-2',M=='21'?'MS1YCbCr':M=='15'?'4:4:4 YCbCr 10bit':'4:4:4 RGB 10bit'],rgb:RGB2},DVI:{n:'DVI',f:['1080/60p']},COMPO:{n:B?'COMPO./RGB':'COMPO.',f:['1080/60i']},VIDEO:{n:B?'VIDEO 1':'VIDEO',f:['NTSC'],four:1},VIDEO2:{n:'VIDEO 2',f:['PAL'],four:1}};
const isRGB=()=>SIG[cam.inp].rgb||B&&cam.inp=='COMPO'&&V(MM+'COMPO./RGB SEL.')=='RGB',sdi=()=>/SDI/.test(cam.inp);
const cam={on:true,inp:'SDI1',sync:true,mute:false,mono:false,scope:0,area:false,safe:false,chk:0,tc:false,one:false,wide:false,status:0,msg:'',tally:0,k:{phase:0,chroma:0,bright:0,contrast:0},names:{SDI1:'CAMERA-1'},saver:false,ch:{SDI1:[0,1],SDI2:[0,1]}};
let m=null,ch=null,ask=null,sm=null,au=null,say='',tim=0,mt=0;const SCOPES=['','Wave','Vector'],CHK=['','R','G','B'];
const flash=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(mt);mt=setTimeout(()=>{cam.msg='';draw()},2500)};
const stat=()=>{if(V(IN+'STATUS DISPLAY')=='OFF')return;cam.status=1;clearTimeout(tim);tim=setTimeout(()=>{cam.status=0;draw()},3000)};
/* page 14: the channels that each group offers */
const chans=()=>{const G={'1G':[1,1],'2G':[2,2],'3G':[3,3],'4G':[4,4],'1-2G':[1,2],'1-3G':[1,3],'1-4G':[1,4]}[V(AU+'E.AUDIO GROUP')||'1-4G'],a=(G[0]-1)*4+1,b=G[1]*4,l=[];for(let i=a;i<=b;i++)l.push(''+i);for(let i=a;i<b;i+=2)l.push(i+'+'+(i+1));for(let i=a;i<b;i+=4)l.push(i+' - '+(i+3));if(b-a>4){if(a==1&&b>=8)l.push('1 - 8');if(b>=12)l.push('1 - 12');if(b==16)l.push('1 - 16')}return l};
/* rows that depend on the input or on another setting */
const vis=i=>{if(i.sdi)return sdi();const f8=sdi()&&V(CC+'DATA FORMAT')=='708';if(i.is708)return f8;if(i.no708)return !f8;if(i.wide&&V(FS+'COLOR GAMUT')=='WIDE')return false;if(i.path==LS+'CANCEL')return cam.saver;return true};
const grey=i=>{if(i.pin&&V(RS+'PARALLEL TYPE')!='SET')return 'Set PARALLEL TYPE to SET first';return ''};
const here=()=>m.stack.at(-1),rows=h=>h.l.filter(vis),fmtW=i=>i.val==null?'':!N&&/DRIVE|CUT/.test(i.n)?(i.val<=-128?'MIN':i.val>=127?'MAX':n3(i.val)):n3(i.val),n3=v=>(v<0?'-':v>0?'+':'')+String(Math.abs(v)).padStart(3,'0');
const lim=i=>/DRIVE/.test(i.n)&&M=='21'?[-255,0]:/CUT/.test(i.n)&&M=='21'?[-228,227]:/DRIVE|CUT/.test(i.n)?[-128,127]:[-50,50];
const val=i=>{if(i.path==LS+'STATUS')return cam.saver?'READY':'OFF';if(i.a=='model')return NAME;if(i.free)return fmtW(i);return i.o?(i.v==null?'':i.o[i.v]):i.a=='info'?'':null};
const barOf=i=>{if(i.free){const [a,b]=lim(i);return i.val==null?.5:(i.val-a)/(b-a)}return i.o&&i.o.length>9&&!i.pin?(i.v==null?.5:i.v/(i.o.length-1)):null};
const open=(l,title,of)=>{m=m||{stack:[]};m.stack.push({l,title,of,cur:0})};
function view(){const s=SIG[cam.inp],v={off:!cam.on,sync:cam.sync};if(!cam.on)return v;const ns=V(MM+'SYNC FUNCTION>NO SYNC ACTION');if(!cam.sync){if(ns=='GRAY B.')v.gray=1;if(ns=='P.SAVE')v.black=1}
 v.four=s.four&&!cam.wide;v.tall=V(FS+'SD4:3 LARGE')=='ON';v.squeeze=0;v.mono=cam.mono;v.check=CHK[cam.chk];const K=cam.k;v.sat=1+K.chroma/10;v.hue=K.phase/12;v.bri=K.bright*6;v.con=1+K.contrast/14;
 v.lineHigh=V(MK+'LINE BRIGHTNESS')!='LOW';const a=V(MK+'AREA MARKER'),sf=V(MK+'SAFETY MARKER'),ok=!cam.one&&!(v.four&&v.tall);v.areaAsp=V(MK+'MARKER ASPECT')||'4:3';if(cam.area&&!v.four&&a!='OFF'&&ok)v.area=a;if(cam.safe&&sf!='OFF'&&ok){v.safety=sf;v.safeSize=parseInt(V(MK+'SAFETY AREA'))}
 if(ok){v.frame=V(MK+'FRAME')=='ON'&&!v.four;v.center=V(MK+'CENTER MARKER')=='ON'}
 if(cam.scope)v.scope={t:SCOPES[cam.scope],pos:V(SC+'POSITION')||'1',big:V(SC+'SIZE')=='LARGE',clear:V(SC+'TRANSPARENT')=='ON',lab:s.four?'YCbCr':'YPbPr',wave:isRGB()?({Y:'G',Pb:'R',Pr:'B'}[V(SC+'WAVE DISPLAY')]||'G'):V(SC+'WAVE DISPLAY'),gain:+(V(SC+'GAIN')||0),over:V(SC+'WAVE OVER LEVEL>MARKING')=='ON'?+(V(SC+'WAVE OVER LEVEL>LEVEL')||100):0};
 const low=V(IN+'POSITION')=='LOWER',am=V(LM+'LEVEL METER ch');if(am&&am!='OFF'&&sdi()){const G={'1G':[1,4],'2G':[5,8],'1-2G':[1,8],'3G':[9,12],'4G':[13,16],'1-3G':[1,12],'1-4G':[1,16]}[V(AU+'E.AUDIO GROUP')||'1-4G'],c=[];for(let i=N?G[0]:1;i<=(N?G[1]:12);i++)c.push(i);v.meter={ch:c,half:N?8:6,div:am=='DIVIDE',low,white:V(LM+'BAR TYPE')=='W.100',ref:parseInt(V(LM+'REFERENCE LEVEL')||'-20'),over:parseInt(V(LM+'OVER LEVEL')||'-10')}}
 const sd=V(IN+'STATUS DISPLAY'),id=V(IN+'SOURCE ID');v.info={low,src:/ON|AUTO/.test(id||'')?cam.names[cam.inp]||'':'',srcCol:id=='AUTO'&&cam.tally?tallyCol():null,crc:V(IN+'CRC ERROR')=='ON'&&sdi(),tc:cam.tc&&sdi()?(cam.sync?'12:34:56:01':'- -:- -:- -:- -'):'',fmt:sd=='ON'&&cam.sync?s.f[0]:'',big:sd!='ON'};
 const fm=V(SU+'SDI FORMAT');if(cam.status||!cam.sync&&!m)v.status=cam.sync?[...s.f.map((f,i)=>i==1&&V(MM+'SDI DUAL LINK')=='ON'?'DUAL LINK':f+(i==2&&fm&&fm!='AUTO'?' M':'')),...(cam.mute?['MUTING ON']:[])]:['NO SYNC'];if(v.status)v.info=null;
 v.msg=cam.msg;if(au!=null&&sdi()){const c=chans(),q=cam.ch[cam.inp];v.audio={cur:au,l:c[Math.min(q[0],c.length-1)],r:c[Math.min(q[1],c.length-1)]};delete v.info;delete v.status}
 if(sm){const i=sm.l[sm.i],p=V(FS+'sub menu POSI.')||'LOWER1';v.sub={n:i.n,ic:i.ic,v:val(i),bar:/2/.test(p)?null:barOf(i),up:/UPPER/.test(p)};delete v.info;delete v.status}
 else if(m){const h=here();let l=rows(h),of='',cur=h.cur;if(h.of.pages){const P=h.of.pages,n=Math.floor(cur/P);of=(n+1)+' / '+Math.ceil(l.length/P);l=l.slice(n*P,n*P+P);cur-=n*P}const c=rows(h)[h.cur];
  v.menu={title:ask?ask.n:ch?'CHARACTER SET.':h.title,of:ask||ch?'':of,cur:cur,rows:ask||ch?[]:l.map(i=>({n:i.n,ic:i.ic||(i.a=='sub'?'sub':i.a=='reset'?'reset':''),v:i.s?null:val(i),grey:!!grey(i)})),icons:l.some(i=>i.ic||i.a=='sub'||i.a=='reset'),min:Math.max(h.of.pages||0,l.length+(h.of.path+'>'==AU?3:0),6),bar:!ask&&!ch&&c&&c.path==AU+'BALANCE'?barOf(c):null,ask:!!ask,chars:ch,guide:['ENTER:']};delete v.info;delete v.status}
 return v}
const tallyCol=()=>V(FS+'TALLY SELECT')=='RED'?'#e23b3b':'#38b24a';
function lamps(){const L={};if(!cam.on)return L;L['in'+cam.inp]=1;if(V(MM+'SDI DUAL LINK')=='ON'&&sdi())L.inSDI1=L.inSDI2=1;L.color=cam.mono;L.scope=!!cam.scope;L.area=cam.area;L.safe=cam.safe;L.check=!!cam.chk;L.tc=cam.tc;L.one=cam.one;L.wide=cam.wide;return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=t=>pagesOf(t,M).map(x=>`<a href="${urlOf(M)}#page=${x+offOf(M)}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';const one=i=>{const o=optT(i,M),gr=grey(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}${gr?`<p><mark>${esc(gr)}.</mark></p>`:''}${N&&!i.fix&&(i.o&&i.v==null||i.free&&i.val==null)?'<p>Empty, because this manual does not show the value.</p>':''}<p>${pg(i.t)}</p>`};
 if(sm)h=one(sm.l[sm.i])+'<p>Up and down go to the next setting. MENU goes back to the menu.</p>';else if(ask)h=`<b>${esc(ask.n)}</b><p>The right arrow resets. MENU goes back without a change.</p><p>${pg(ask.t)}</p>`;
 else if(ch)h=`<b>CHARACTER SET.</b><p>Up and down change the character. Right goes to the next one. MENU stores the name for ${SIG[cam.inp].n}.</p><p>${pg('inf')}</p>`;else if(m)h=one(rows(here())[here().cur]);
 else if(au!=null)h=`<b>Audio channels</b><p>Up and down pick the left or the right speaker. Left and right pick the channel. The choice depends on E.AUDIO GROUP in the menu.</p><p>${pg('aud')}</p>`;
 else h=`<b>${cam.on?SIG[cam.inp].n:'Standby'}</b><p>${cam.on?'Press MENU for the MAIN MENU, or Set-Up for the SET-UP MENU.':'Press the power button to switch the monitor on.'}</p>`;{const v=view();$('mx').hidden=!(!v.off&&!v.black&&v.meter&&v.sync&&!v.status&&!v.audio)}$('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){const st=view();drawScreen(g,1200,PH*1.5,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));$('sync').setAttribute('aria-pressed',!cam.sync);$('tal').setAttribute('aria-pressed',!!cam.tally);
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:cam.on,save:cam.on&&st.black,tally:cam.on&&cam.tally?tallyCol():''}}},'*')}
const adj=(i,d)=>{const why=grey(i);if(why){say=why;return}if(i.fix||i.a){if(i.a=='info')say='The manual gives no example value';return}
 if(i.free){if(i.val!=null){const [a,b]=lim(i);i.val=Math.max(a,Math.min(b,i.val+d))}else say='The picture changes. This manual does not show the value';return}
 if(!i.o)return;const num=i.o.length>9&&!i.pin;if(i.v==null)i.v=d>0?0:i.o.length-1;else if(num)i.v=Math.max(0,Math.min(i.o.length-1,i.v+d));else i.v=(i.v+d+i.o.length)%i.o.length;
 if(i.pin&&i.v){const used=[1,2,3,4,5].map(n=>RS+'PIN'+n).filter(p=>p!=i.path).map(V);let n=0;while(i.v&&used.includes(i.o[i.v])&&n++<40)i.v=(i.v+d+i.o.length)%i.o.length}
 if(i.path==AU+'BALANCE'&&cam.mute){cam.mute=false;say='Muting is off again'}
 if(i.path==CC+'CLOSED CAPTION'&&V(i.path)=='ON')say='The manual does not show captions on the picture, so they are not drawn';
 if(i.path==MM+'SDI DUAL LINK')cam.status=0;const n=m&&rows(here());if(n&&!sm)here().cur=Math.max(0,n.indexOf(i))};
const doReset=i=>{const all=i.path==SU+'all reset',base=all?'':i.up.path+'>';for(const p in ALL)if(p.startsWith(base)){const q=ALL[p];if(base==WB&&!q.free)continue;if(q.free)q.val=q.v0;else q.v=q.v0}
 if(all){cam.saver=false;cam.names={SDI1:'CAMERA-1'};m=null;stat();say='All settings are back to their defaults. The real monitor goes to standby and comes back on'+(DCM.includes(M)?'. On DC power it stays in standby':'')}else say=(base==WB?'The drive levels and cutoff points are':`${i.up.n} is`)+' back to the default'};
const doIt=i=>{const why=grey(i);if(why){say=why;return}switch(i.a){case 'reset':ask=i;break;case 'sub':sm={l:rows(here()).filter(q=>!q.a&&!q.s),i:0};break;case 'exec':cam.saver=true;say='The saver is ready. Any use of the monitor may stop it';break;case 'cancel':cam.saver=false;say='The saver has stopped';here().cur=0;break;case 'chars':ch={t:(cam.names[cam.inp]||'').padEnd(10).split(''),i:0};break;default:adj(i,1)}};
/* order of the characters as printed under CHARACTER SET., page 19 */
const CHARS=' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&()*+,-./:<>_';
const store=()=>{cam.names[cam.inp]=ch.t.join('').trimEnd();ch=null},close=()=>{if(ch)store();m=ask=sm=au=null};
const locked=k=>{const l=V(SU+'CONTROL LOCK');return l=='ALL LOCK'||k&&l=='VOL.LOCK'};
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined;say='';
 if(c=='power'){cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat();draw();return}
 if(c=='close'){if(!cam.on)cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');set(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;stat();draw();return}
 if(!cam.on){say='The monitor is on standby';draw();return}
 if(c=='setup'){close();open(ALL['SET-UP MENU'].s,'SET-UP MENU',ALL['SET-UP MENU']);draw();return}
 const inLock=m&&m.stack[0].of==ALL['SET-UP MENU']&&V(SU+'CONTROL LOCK')=='ALL LOCK';if(locked(c=='knob')&&!inLock){flash('Control lock on!','The front panel is locked. Open the SET-UP MENU and set CONTROL LOCK to OFF');draw();return}
 const NE=t=>flash('NO EFFECT',t),four=SIG[cam.inp].four&&!cam.wide;
 switch(c){
 case 'menu':if(ask)ask=null;else if(sm)sm=null;else if(ch)store();else if(au!=null)au=null;else if(m){m.stack.pop();if(!m.stack.length)m=null}else open(ALL['MAIN MENU'].s,'MAIN MENU',ALL['MAIN MENU']);break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(ask)break;if(sm){sm.i=(sm.i+d+sm.l.length)%sm.l.length;break}if(ch){const i=CHARS.indexOf(ch.t[ch.i]);ch.t[ch.i]=CHARS[(i-d+CHARS.length)%CHARS.length];break}
  if(m){const h=here(),n=rows(h).length;h.cur=(h.cur+d+n)%n}else if(au!=null)au=1-au;
  else if(c=='up'){cam.mute=!cam.mute;stat();say=cam.mute?'The sound is off':'The sound is on again'}else say='Without a menu the down arrow has no job of its own. Hold it and press the left arrow for the SET-UP MENU';break}
 case 'left':case 'right':{const d=c=='left'?-1:1;if(ask){if(d>0){const i=ask;ask=null;doReset(i)}break}if(sm){adj(sm.l[sm.i],d);break}if(ch){ch.i=Math.max(0,Math.min(9,ch.i+d));break}
  if(m){const i=rows(here())[here().cur];if(i.s){if(d>0)open(i.s,i.title||i.n,i)}else if(i.a){if(d>0)doIt(i)}else adj(i,d)}
  else if(!sdi())NE('Picking the audio channel needs an SDI input');else if(au==null)au=0;else{const n=chans().length,q=cam.ch[cam.inp];q[au]=(Math.min(q[au],n-1)+d+n)%n}break}
 case 'in':close();if(cam.inp!=v){cam.inp=v;cam.area=cam.safe=cam.mono=cam.one=cam.wide=false;cam.chk=0}stat();break;
 case 'color':isRGB()?NE('COLOR OFF does not work with an RGB signal'):cam.mono=v?v=='ON':!cam.mono;break;
 case 'check':isRGB()?NE('SCREENS CHECK does not work with an RGB signal'):cam.chk=v!=null?+v:(cam.chk+1)%4;break;
 case 'scope':cam.scope=v!=null?+v:(cam.scope+1)%3;if(cam.scope==2&&isRGB()){cam.scope=0;say='The vectorscope does not show with an RGB signal'}break;
 case 'area':if(four)NE('The area marker needs a 16:9 picture');else if(cam.one)NE('Markers do not show in 1:1');else if(V(MK+'AREA MARKER')=='OFF')NE('Pick a style in the MARKER menu first, under AREA MARKER');else cam.area=v?v=='ON':!cam.area;break;
 case 'safe':if(cam.one)NE('Markers do not show in 1:1');else if(V(MK+'SAFETY MARKER')=='OFF')NE('Pick a style in the MARKER menu first, under SAFETY MARKER');else cam.safe=v?v=='ON':!cam.safe;break;
 case 'one':cam.one=v?v=='ON':!cam.one;say=cam.one?'The picture shows in its own resolution. The example picture looks the same':'';break;
 case 'wide':if(cam.one)NE('ASPECT does not work in 1:1');else if(!SIG[cam.inp].four)NE('This example signal is already 16:9. Try VIDEO');else cam.wide=!cam.wide;break;
 case 'tc':cam.tc=!cam.tc;if(cam.tc&&!sdi())say='The time code comes from an SDI signal';break;
 case 'knob':{const [k,d]=v.split(':'),n=d=='+'?1:-1;if(k=='volume'){cam.mute=false;say='The volume changes'+(n>0?' to louder':' to softer');break}if(/phase|chroma/.test(k)&&isRGB()){NE('PHASE and CHROMA can not be changed for some signals');break}if(k=='phase'&&V(FS+'COMPONENT PHASE')=='DISABLE'&&cam.inp!='VIDEO'){NE('With COMPONENT PHASE at DISABLE, PHASE works only for an NTSC signal');break}cam.k[k]=Math.max(-5,Math.min(5,cam.k[k]+n));break}
 }draw()}
function go(path){if(!cam.on)cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}if(!vis(it)){if(it.sdi&&!sdi())cam.inp='SDI1';if(it.is708){cam.inp='SDI1';set(CC+'DATA FORMAT','708')}if(it.no708)set(CC+'DATA FORMAT','608ANC');if(it.wide)set(FS+'COLOR GAMUT','ITU-709');if(it.path==LS+'CANCEL')cam.saver=true}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);for(let n=1;n<chain.length;n++){const u=chain[n-1];open(u.s,u.title||u.n,u);here().cur=rows(here()).indexOf(chain[n])}if(!m)open(it.s,it.n,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(!m){act(cam.on?'menu':'power:ON');return}if(ch||ask||sm){act('right');return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*PH,h=here(),V0=view().menu,n=V0.rows.length,hh=Math.max(230,V0.min*27+96),y0=Math.max(6,(PH-hh)/2),i=Math.floor((y-y0-42)/27);if(x>140&&x<660&&i>=0&&i<n){const k=h.cur-V0.cur+i;if(k==h.cur)act('right');else{h.cur=k;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.querySelectorAll('[data-big]').forEach(b=>b.hidden=!B);document.querySelectorAll('[data-big1]').forEach(b=>{if(B)b.textContent=b.dataset.big1});document.fonts?.load?.('400 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
