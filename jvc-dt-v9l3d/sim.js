/* Working copy of the menus and buttons. Rules from LCT2529-001A-H, pages 6 to 15. */
{
const $=i=>document.getElementById(i),cv=$('c'),NAME='DT-V9L3D',PH=480;
cv.width=1200;cv.height=PH*1.5;cv.style.aspectRatio='800/'+PH;const g=cv.getContext('2d');
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,key(i)].join('>')};if(c.free)c.val=0;else if(c.o){c.v=c.o.indexOf(c.d);if(c.v<0)throw Error('bad start '+c.path)}c.v0=c.free?c.val:c.v;if(i.s)c.s=copy(i.s,[...path,key(i)]);return c});
const TREE=copy(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const MM='MAIN MENU>',SU='SET-UP MENU>',MK=MM+'MARKER>',AU=MM+'AUDIO SETTING>',WF=MM+'WAVE FORM SETTING>',FS=SU+'FUNCTION SETTING>',RS=SU+'REMOTE SETTING>',IN=SU+'INFORMATION>',WB=SU+'WHITE BALANCE SET.>';
const V=p=>{const i=ALL[p];return i&&i.v!=null?i.o[i.v]:null},set=(p,v)=>{const i=ALL[p];if(i&&i.o){const n=i.o.indexOf(v);if(n>=0)i.v=n}};
/* example signals: SDI 1 as in the information figure and component as in the status figure (page 7). The others are formats from the table on page 9. */
const isC=()=>V(MM+'VIDEO/COMPO. SEL.')=='COMPO.',SIG={SDI1:{n:'SDI 1',f:['1080/60i']},SDI2:{n:'SDI 2',f:['720/59.94p']},VIDEO:{n:'VIDEO/COMPO.',get f(){return isC()?['1080/60i','COMPO.']:['NTSC','VIDEO']}}};
const four=()=>cam.inp=='VIDEO'&&!isC()&&V(MM+'ASPECT')!='16:9',sdi=()=>/SDI/.test(cam.inp);
const cam={on:true,inp:'SDI1',sync:true,mute:false,marker:false,dyn:false,wfm:false,chk:0,status:0,msg:'',tally:0,k:{phase:0,chroma:0,bright:0,contrast:0},names:{SDI1:'CAMERA-1'},ch:{SDI1:[12,4],SDI2:[12,4]}};
let m=null,ch=null,ask=null,sm=null,au=null,say='',tim=0,mt=0;const CHK=['','M','R','G','B'];
const flash=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(mt);mt=setTimeout(()=>{cam.msg='';draw()},2500)};
const stat=()=>{if(V(IN+'STATUS DISPLAY')=='OFF')return;cam.status=1;clearTimeout(tim);tim=setTimeout(()=>{cam.status=0;draw()},3000)};
/* page 7: the channels in the order of the manual */
const CH=[...rng(1,12).map(String),...rng(1,11,2).map(i=>i+'+'+(i+1)),'1G','2G','3G','1G+2G','1-3G'],chans=()=>CH;
/* rows that depend on the input or on another setting */
const HID={DY:()=>cam.dyn,FA:()=>V(MM+'FOCUS ASSIST')=='ON',CR:()=>V(MM+'COLOR RANGE MODE')=='ON'},vis=i=>!(i.hide&&HID[i.hide]());
const grey=i=>{if(i.pin&&V(RS+'TYPE SEL.')!='SET')return 'Set TYPE SEL. to SET first';return ''};
const here=()=>m.stack.at(-1),rows=h=>h.l.filter(vis),fmtW=i=>i.val<=-128?'MIN':i.val>=127?'MAX':n3(i.val);
const lim=()=>[-128,127];
const val=i=>{if(i.fig)return i.zero?'00000H':i.fig;if(i.free)return fmtW(i);return i.o?i.o[i.v]:null};
const barOf=i=>{if(i.free){const [a,b]=lim(i);return i.val==null?.5:(i.val-a)/(b-a)}return i.o&&i.o.length>6&&!i.pin?(i.v==null?.5:i.v/(i.o.length-1)):null};
const open=(l,title,of)=>{m=m||{stack:[]};m.stack.push({l,title,of,cur:0})};
function view(){const s=SIG[cam.inp],v={off:!cam.on,sync:cam.sync};if(!cam.on)return v;const ns=V(MM+'SYNC FUNCTION>NO SYNC ACTION');if(!cam.sync){if(ns=='GRAY B.')v.gray=1;if(ns=='P.SAVE')v.black=1}
 v.four=four();v.sd=cam.inp=='VIDEO'&&!isC();v.mono=CHK[cam.chk]=='M';v.check=v.mono?'':CHK[cam.chk];const K=cam.k;v.sat=1+K.chroma/10;v.hue=K.phase/12;v.bri=K.bright*6+(cam.dyn?14:0);v.con=1+K.contrast/14;
 v.lineHigh=V(MK+'LINE BRIGHTNESS')!='LOW';const a=V(MK+'AREA MARKER'),sf=V(MK+'SAFETY MARKER');v.areaAsp=V(MK+'MARKER ASPECT');if(cam.marker&&!v.four&&a!='OFF')v.area=a;if(cam.marker&&sf!='OFF'){v.safety=sf;v.safeSize=parseInt(V(MK+'SAFETY AREA'))}
 v.frame=V(MK+'FRAME')=='ON'&&!v.four;v.center=V(MK+'CENTER MARKER')=='ON';
 if(cam.wfm)v.wave={pos:V(WF+'POSITION'),gain:+V(WF+'GAIN'),over:V(WF+'WAVE OVER LEVEL>MARKING')=='ON'?+V(WF+'WAVE OVER LEVEL>LEVEL'):0};
 const am=V(AU+'LEVEL METER ch');if(am!='OFF'&&sdi())v.meter={ch:rng(1,parseInt(am)),vert:V(AU+'BAR POSITION')=='VERT.',div:V(AU+'CH ARRANGE')=='DIVIDE',white:{'W.100':'#f4f6f5','W.50':'#8b9090'}[V(AU+'BAR TYPE')]||'',high:V(AU+'BAR BRIGHTNESS')=='HIGH',ref:parseInt(V(AU+'REFERENCE LEVEL')),over:parseInt(V(AU+'OVER LEVEL'))};
 const sd=V(IN+'STATUS DISPLAY');v.info={src:V(IN+'SOURCE ID')=='ON'?cam.names[cam.inp]||'':'',crc:V(IN+'CRC ERROR')=='ON'&&sdi(),err:cam.crc,tc:V(MM+'TIME CODE')=='ON'&&sdi()?(cam.sync?'12:34:56:01':'- -:- -:- -:- -'):'',fmt:sd=='ON'&&cam.sync?s.f[0]:'',big:sd!='ON'};
 if(cam.status||!cam.sync&&!m)v.status=cam.sync?[...s.f,...(cam.mute?['MUTING ON']:[])]:['NO SYNC'];if(v.status)v.info=null;
 v.msg=cam.msg;if(au!=null&&sdi()){const c=chans(),q=cam.ch[cam.inp];v.audio={cur:au,l:c[Math.min(q[0],c.length-1)],r:c[Math.min(q[1],c.length-1)]};delete v.info;delete v.status}
 if(sm){const i=sm.l[sm.i],p=V(FS+'sub menu POSI.')||'LOWER1';v.sub={n:i.n,ic:i.ic,v:val(i),bar:/2/.test(p)?null:barOf(i),up:/UPPER/.test(p)};delete v.info;delete v.status}
 else if(m){const h=here();let l=rows(h),of='',cur=h.cur;if(h.of.pages){const P=h.of.pages,n=Math.floor(cur/P);of=(n+1)+'/'+Math.ceil(l.length/P);l=l.slice(n*P,n*P+P);cur-=n*P}const c=rows(h)[h.cur];
  v.menu={title:ask?(ask.one?'reset':ask.n):ch?'CHARACTER SET.':h.title,of:ask||ch?'':of,cur:cur,rows:ask||ch?[]:l.map(i=>({n:i.n,ic:i.ic||(i.a=='sub'?'sub':i.a=='reset'&&!i.one?'reset':''),v:i.s?null:val(i),grey:!!grey(i)})),icons:l.some(i=>i.ic||i.a=='sub'||i.a=='reset'),min:Math.max(h.of.pages||0,l.length,6),bar:null,ask:!!ask,chars:ch,guide:['ENTER:']};delete v.info;delete v.status}
 return v}
const tallyCol=()=>V(FS+'TALLY SELECT')=='RED'?'#e23b3b':'#38b24a',fmtI=()=>V(FS+'FORMAT INDICATOR')=='ON',tl=()=>!cam.on?'':fmtI()?(cam.sync?(cam.inp=='VIDEO'&&!isC()?'#f0902c':'#38b24a'):''):cam.tally?tallyCol():'';
function lamps(){const L={};if(!cam.on)return L;L['in'+cam.inp]=1;L.check=!!cam.chk;L.dynamic=cam.dyn;L.marker=cam.marker;L.wfm=cam.wfm;return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URL0}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';const one=i=>{const o=optT(i),gr=grey(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}${gr?`<p><mark>${esc(gr)}.</mark></p>`:''}<p>${pg(i.p)}</p>`};
 if(sm)h=one(sm.l[sm.i])+'<p>Up and down go to the next setting. MENU goes back to the menu.</p>';else if(ask)h=`<b>${esc(ask.n)}</b><p>The right arrow resets. MENU goes back without a change.</p><p>${pg(ask.p)}</p>`;
 else if(ch)h=`<b>CHARACTER SET.</b><p>Up and down change the character. Right goes to the next one. MENU stores the name for ${SIG[cam.inp].n}.</p><p>${pg(15)}</p>`;else if(m)h=one(rows(here())[here().cur]);
 else if(au!=null)h=`<b>Audio channels</b><p>Up and down pick OUT1 with the speaker, or OUT2. Left and right pick the channel.</p><p>${pg(7)}</p>`;
 else h=`<b>${cam.on?SIG[cam.inp].n:'Standby'}</b><p>${cam.on?'Press MENU for the MAIN MENU, or Set-Up for the SET-UP MENU.':'Press the power button to switch the monitor on.'}</p>`;{const v=view();$('mx').hidden=!(!v.off&&!v.black&&v.meter&&v.sync&&!v.status&&!v.audio)}$('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){const st=view();drawScreen(g,1200,PH*1.5,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));$('sync').setAttribute('aria-pressed',!cam.sync);$('crc').setAttribute('aria-pressed',!!cam.crc);$('tal').setAttribute('aria-pressed',!!cam.tally);
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:cam.on,save:cam.on&&st.black,tally:tl()}}},'*')}
const adj=(i,d)=>{const why=grey(i);if(why){say=why;return}if(i.fix||i.a){return}
 if(i.free){if(i.val!=null){const [a,b]=lim(i);i.val=Math.max(a,Math.min(b,i.val+d))}else say='The picture changes. This manual does not show the value';return}
 if(!i.o)return;const num=i.o.length>6&&!i.pin;if(i.v==null)i.v=d>0?0:i.o.length-1;else if(num)i.v=Math.max(0,Math.min(i.o.length-1,i.v+d));else i.v=(i.v+d+i.o.length)%i.o.length;
 if(i.pin&&i.v){const used=[1,2,3,4,5].map(n=>RS+'PIN'+n).filter(p=>p!=i.path).map(V);let n=0;while(i.v&&used.includes(i.o[i.v])&&n++<40)i.v=(i.v+d+i.o.length)%i.o.length}
 const n=m&&rows(here());if(n&&!sm)here().cur=Math.max(0,n.indexOf(i))};
const doReset=i=>{if(i.one){i.zero=1;say='The hours of use are back to 0';return}const all=i.path==SU+'all reset',base=all?'':i.up.path+'>';for(const p in ALL)if(p.startsWith(base)){const q=ALL[p];if(base==WB&&!q.free)continue;if(q.free)q.val=q.v0;else if(q.o)q.v=q.v0}
 if(all){cam.names={SDI1:'CAMERA-1'};cam.marker=cam.wfm=false;m=null;stat();say='All settings are back to their defaults. On mains power the real monitor goes to standby and comes back on'}else say=(base==WB?'The drive levels are':`${i.up.n} is`)+' back to the default'};
const doIt=i=>{const why=grey(i);if(why){say=why;return}switch(i.a){case 'reset':ask=i;break;case 'sub':sm={l:rows(here()).filter(q=>!q.a&&!q.s),i:0};break;case 'chars':ch={t:(cam.names[cam.inp]||'').padEnd(10).split(''),i:0};break;default:adj(i,1)}};
/* order of the characters as printed under CHARACTER SET., page 15 */
const CHARS=' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&()*+,-./:<>_';
const vol=d=>{const u=cam.mute;cam.mute=false;say='The volume changes'+(d>0?' to louder':' to softer')+(u?', and muting ends':'')};
const store=()=>{cam.names[cam.inp]=ch.t.join('').trimEnd();ch=null},close=()=>{if(ch)store();m=ask=sm=au=null};
const locked=()=>V(SU+'CONTROL LOCK')=='ON';
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined;say='';
 if(c=='power'){cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat();draw();return}
 if(c=='close'){if(!cam.on)cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');set(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){if(fmtI()&&v!=='0')say='FORMAT INDICATOR is ON, so the lamp shows the type of signal and not the tally';cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;stat();draw();return}
 if(!cam.on){say='The monitor is on standby';draw();return}
 if(c=='setup'){close();open(ALL['SET-UP MENU'].s,'SET-UP MENU',ALL['SET-UP MENU']);draw();return}
 const inLock=m&&m.stack[0].of==ALL['SET-UP MENU']&&locked();if(locked()&&!inLock){flash('Control lock on!','The front panel is locked. Open the SET-UP MENU and set CONTROL LOCK to OFF');draw();return}
 const NE=t=>flash('NO EFFECT',t);
 switch(c){
 case 'menu':if(ask)ask=null;else if(sm)sm=null;else if(ch)store();else if(au!=null)au=null;else if(m){m.stack.pop();if(!m.stack.length)m=null}else open(ALL['MAIN MENU'].s,'MAIN MENU',ALL['MAIN MENU']);break;
 case 'up':case 'down':{const d=c=='up'?-1:1;if(ask)break;if(sm){sm.i=(sm.i+d+sm.l.length)%sm.l.length;break}if(ch){const i=CHARS.indexOf(ch.t[ch.i]);ch.t[ch.i]=CHARS[(i-d+CHARS.length)%CHARS.length];break}
  if(m){const h=here(),n=rows(h).length;h.cur=(h.cur+d+n)%n}else if(au!=null)au=1-au;
  else if(c=='up'){cam.mute=!cam.mute;stat();say=cam.mute?'The sound is off':'The sound is on again'}else say='Without a menu the down arrow has no job of its own. Hold it and press the left arrow for the SET-UP MENU';break}
 case 'left':case 'right':{const d=c=='left'?-1:1;if(ask){if(d>0){const i=ask;ask=null;doReset(i)}break}if(sm){adj(sm.l[sm.i],d);break}if(ch){ch.i=Math.max(0,Math.min(9,ch.i+d));break}
  if(m){const i=rows(here())[here().cur];if(i.s){if(d>0)open(i.s,i.title||i.n,i)}else if(i.a){if(d>0)doIt(i)}else adj(i,d)}
  else if(!sdi())vol(d);else if(au==null)au=0;else{const n=chans().length,q=cam.ch[cam.inp];q[au]=(Math.min(q[au],n-1)+d+n)%n}break}
 case 'in':close();if(cam.inp!=v)cam.inp=v;stat();break;
 case 'check':cam.chk=v!=null?+v:(cam.chk+1)%5;break;
 case 'dynamic':cam.dyn=v?v=='ON':!cam.dyn;if(cam.dyn)say='BACK LIGHT and PICTURE SUB ADJ. do not show in the menu while DYNAMIC is on';if(m){here().cur=Math.min(here().cur,rows(here()).length-1);if(cam.dyn&&m.stack.some(h=>h.of.hide=='DY'))close()}break;
 case 'marker':cam.marker=v?v=='ON':!cam.marker;if(cam.marker&&V(MK+'AREA MARKER')=='OFF'&&V(MK+'SAFETY MARKER')=='OFF')say='Both markers are OFF in the MARKER menu, so nothing shows. Pick a style there first';else if(cam.marker&&four()&&V(MK+'SAFETY MARKER')=='OFF')say='The area marker needs a 16:9 picture';break;
 case 'wfm':cam.wfm=v?v=='ON':!cam.wfm;break;
 case 'crc':cam.crc=!cam.crc;break;
 case 'knob':{const [k,d]=v.split(':'),n=d=='+'?1:-1;cam.k[k]=Math.max(-5,Math.min(5,cam.k[k]+n));break}
 }draw()}
function go(path){if(!cam.on)cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}for(let i=it;i;i=i.up)if(!vis(i)){if(i.hide=='DY')cam.dyn=false;if(i.hide=='FA')set(MM+'FOCUS ASSIST','OFF');if(i.hide=='CR')set(MM+'COLOR RANGE MODE','OFF')}
 if(/^aud/.test(it.a||'')||it.path=='Without a menu'){if(!sdi())cam.inp='SDI1';au=it.a=='aud1'?1:0;draw();return}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);for(let n=1;n<chain.length;n++){const u=chain[n-1];open(u.s,u.title||u.n,u);here().cur=rows(here()).indexOf(chain[n])}if(!m)open(it.s,it.n,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(!m){act(cam.on?'menu':'power:ON');return}if(ch||ask||sm){act('right');return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*PH,h=here(),V0=view().menu,n=V0.rows.length,hh=Math.max(230,V0.min*27+96),y0=Math.max(6,(PH-hh)/2),i=Math.floor((y-y0-42)/27);if(x>140&&x<660&&i>=0&&i<n){const k=h.cur-V0.cur+i;if(k==h.cur)act('right');else{h.cur=k;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('400 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
