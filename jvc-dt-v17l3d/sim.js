/* Working copy of the menus and buttons. Rules from LCT2457-001A, pages 6 to 17. */
{
const $=i=>document.getElementById(i),cv=$('c'),NAME='DT-V17L3D',PH=500;
cv.width=1200;cv.height=PH*1.5;cv.style.aspectRatio='800/'+PH;const g=cv.getContext('2d');
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,key(i)].join('>')};if(c.free)c.val=0;else if(c.o){c.v=c.o.indexOf(c.d);if(c.v<0)throw Error('bad start '+c.path)}c.v0=c.free?c.val:c.v;if(i.s)c.s=copy(i.s,[...path,key(i)]);return c});
const TREE=copy(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const MM='MAIN MENU>',SU='SET-UP MENU>',MK=MM+'MARKER>',AU=MM+'AUDIO SETTING>',LM=AU+'LEVEL METER SETTING>',WF=MM+'WAVE FORM SETTING>',FS=SU+'FUNCTION SETTING>',RS=SU+'REMOTE SETTING>',IN=SU+'INFORMATION>',WB=SU+'WHITE BALANCE SET.>';
const V=p=>{const i=ALL[p];return i&&i.v!=null?i.o[i.v]:null},set=(p,v)=>{const i=ALL[p];if(i&&i.o){const n=i.o.indexOf(v);if(n>=0)i.v=n}};
/* example signals: SDI 1 as in the information figure and DVI as in the status figure (page 7). The others are formats from the table on page 9. */
const SIG={SDI1:{n:'SDI 1',f:['1080/60i']},SDI2:{n:'SDI 2',f:['720/60p']},DVI:{n:'DVI',f:['1080/60i','COMPO.']},COMPO:{n:'COMPO.',f:['720/50p']},VIDEO:{n:'VIDEO',f:['NTSC'],sd:1}};
const four=()=>SIG[cam.inp].sd&&!cam.asp,sdi=()=>/SDI/.test(cam.inp);
const cam={on:true,inp:'SDI1',sync:true,mute:false,mono:false,area:false,safe:false,tc:false,one:false,asp:false,wfm:false,chk:0,status:0,msg:'',tally:0,k:{phase:0,chroma:0,bright:0,contrast:0},names:{SDI1:'CAMERA-1'},ch:{SDI1:[0,1],SDI2:[0,1]}};
let m=null,ch=null,ask=null,sm=null,au=null,say='',tim=0,mt=0;const CHK=['','R','G','B'];
const flash=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(mt);mt=setTimeout(()=>{cam.msg='';draw()},2500)};
const stat=()=>{if(V(IN+'STATUS DISPLAY')=='OFF')return;cam.status=1;clearTimeout(tim);tim=setTimeout(()=>{cam.status=0;draw()},3000)};
/* page 12: the channels that each group offers */
const chans=()=>{const G={'1G':[1,1],'2G':[2,2],'3G':[3,3],'1-2G':[1,2],'1-3G':[1,3]}[V(AU+'E.AUDIO GROUP')],a=(G[0]-1)*4+1,b=G[1]*4,l=[];for(let i=a;i<=b;i++)l.push(''+i);for(let i=a;i<b;i+=2)l.push(i+'+'+(i+1));for(let i=a;i<b;i+=4)l.push(i+' - '+(i+3));if(b-a>4){l.push('1 - 8');if(b>=12)l.push('1 - 12')}return l};
/* rows that depend on the input or on another setting */
const vis=i=>!(i.hide=='ONE'&&cam.one);
const grey=i=>{if(i.pin&&V(RS+'PARALLEL TYPE')!='SET')return 'Set PARALLEL TYPE to SET first';return ''};
const here=()=>m.stack.at(-1),rows=h=>h.l.filter(vis),fmtW=i=>/SIZE|POSITION/.test(i.n)?n3(i.val):i.val<=-128?'MIN':i.val>=127?'MAX':n3(i.val);
const lim=i=>/SIZE|POSITION/.test(i.n)?[-50,50]:[-128,127];
const val=i=>{if(i.fig)return i.zero?'00000H':i.fig;if(i.free)return fmtW(i);return i.o?i.o[i.v]:null};
const barOf=i=>{if(i.free){const [a,b]=lim(i);return i.val==null?.5:(i.val-a)/(b-a)}return i.o&&i.o.length>6&&!i.pin?(i.v==null?.5:i.v/(i.o.length-1)):null};
const open=(l,title,of)=>{m=m||{stack:[]};m.stack.push({l,title,of,cur:0})};
function view(){const s=SIG[cam.inp],v={off:!cam.on,sync:cam.sync};if(!cam.on)return v;const ns=V(MM+'SYNC FUNCTION>NO SYNC ACTION');if(!cam.sync){if(ns=='GRAY B.')v.gray=1;if(ns=='P.SAVE')v.black=1}
 v.four=four();v.tall=V(FS+'SD4:3 LARGE')=='ON';v.mono=cam.mono;v.check=CHK[cam.chk];const K=cam.k;v.sat=1+K.chroma/10;v.hue=K.phase/12;v.bri=K.bright*6;v.con=1+K.contrast/14;
 v.lineHigh=V(MK+'LINE BRIGHTNESS')!='LOW';const a=V(MK+'AREA MARKER'),sf=V(MK+'SAFETY MARKER'),ok=!cam.one;v.areaAsp=V(MK+'MARKER ASPECT');if(cam.area&&!v.four&&a!='OFF'&&ok)v.area=a;if(cam.safe&&sf!='OFF'&&ok){v.safety=sf;v.safeSize=parseInt(V(MK+'SAFETY AREA'))}
 if(ok){v.frame=V(MK+'FRAME')=='ON'&&!v.four;v.center=V(MK+'CENTER MARKER')=='ON'}
 if(cam.wfm)v.wave={pos:V(WF+'POSITION'),gain:+V(WF+'GAIN'),over:V(WF+'WAVE OVER LEVEL>MARKING')=='ON'?+V(WF+'WAVE OVER LEVEL>LEVEL'):0};
 const low=V(IN+'POSITION')=='LOWER',am=V(LM+'LEVEL METER ch');if(am!='OFF'&&sdi())v.meter={ch:rng(1,12),div:am=='DIVIDE',low,white:V(LM+'BAR TYPE')=='W.100'?'#f4f6f5':'',high:V(LM+'BAR BRIGHTNESS')=='HIGH',ref:parseInt(V(LM+'REFERENCE LEVEL')),over:parseInt(V(LM+'OVER LEVEL'))};
 const sd=V(IN+'STATUS DISPLAY');v.info={low,src:V(IN+'SOURCE ID')=='ON'?cam.names[cam.inp]||'':'',crc:V(IN+'CRC ERROR')=='ON'&&sdi(),err:cam.crc,tc:cam.tc&&sdi()?(cam.sync?'12:34:56:01':'- -:- -:- -:- -'):'',fmt:sd=='ON'&&cam.sync?s.f[0]:'',big:sd!='ON'};
 if(cam.status||!cam.sync&&!m)v.status=cam.sync?[...s.f,...(cam.mute?['MUTING ON']:[])]:['NO SYNC'];if(v.status)v.info=null;
 v.msg=cam.msg;if(au!=null&&sdi()){const c=chans(),q=cam.ch[cam.inp];v.audio={cur:au,l:c[Math.min(q[0],c.length-1)],r:c[Math.min(q[1],c.length-1)]};delete v.info;delete v.status}
 if(sm){const i=sm.l[sm.i],p=V(FS+'sub menu POSI.')||'LOWER1';v.sub={n:i.n,ic:i.ic,v:val(i),bar:/2/.test(p)?null:barOf(i),up:/UPPER/.test(p)};delete v.info;delete v.status}
 else if(m){const h=here();let l=rows(h),of='',cur=h.cur;if(h.of.pages){const P=h.of.pages,n=Math.floor(cur/P);of=(n+1)+' / '+Math.ceil(l.length/P);l=l.slice(n*P,n*P+P);cur-=n*P}const c=rows(h)[h.cur];
  v.menu={title:ask?(ask.one?'reset':ask.n):ch?'CHARACTER SET.':h.title,of:ask||ch?'':of,cur:cur,rows:ask||ch?[]:l.map(i=>({n:i.n,ic:i.ic||(i.a=='sub'?'sub':i.a=='reset'&&!i.one?'reset':''),v:i.s?null:val(i),grey:!!grey(i)})),icons:l.some(i=>i.ic||i.a=='sub'||i.a=='reset'),min:Math.max(h.of.pages||0,l.length+(h.of.path+'>'==AU?3:0),6),bar:!ask&&!ch&&c&&c.path==AU+'BALANCE'?barOf(c):null,ask:!!ask,chars:ch,guide:['ENTER:']};delete v.info;delete v.status}
 return v}
const tallyCol=()=>V(FS+'TALLY SELECT')=='RED'?'#e23b3b':'#38b24a',tl=()=>cam.on&&cam.tally?tallyCol():'';
function lamps(){const L={};if(!cam.on)return L;L['in'+cam.inp]=1;L.color=cam.mono;L.one=cam.one;L.area=cam.area;L.safe=cam.safe;L.check=!!cam.chk;L.aspect=cam.asp;L.wfm=cam.wfm;L.tc=cam.tc;return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URL0}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';const one=i=>{const o=optT(i),gr=grey(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}${gr?`<p><mark>${esc(gr)}.</mark></p>`:''}<p>${pg(i.p)}</p>`};
 if(sm)h=one(sm.l[sm.i])+'<p>Up and down go to the next setting. MENU goes back to the menu.</p>';else if(ask)h=`<b>${esc(ask.n)}</b><p>The right arrow resets. MENU goes back without a change.</p><p>${pg(ask.p)}</p>`;
 else if(ch)h=`<b>CHARACTER SET.</b><p>Up and down change the character. Right goes to the next one. MENU stores the name for ${SIG[cam.inp].n}.</p><p>${pg(15)}</p>`;else if(m)h=one(rows(here())[here().cur]);
 else if(au!=null)h=`<b>Audio channels</b><p>Up and down pick the left or the right side. Left and right pick the channel. The choice depends on E.AUDIO GROUP in the menu.</p><p>${pg([7,12])}</p>`;
 else h=`<b>${cam.on?SIG[cam.inp].n:'Standby'}</b><p>${cam.on?'Press MENU for the MAIN MENU, or Set-Up for the SET-UP MENU.':'Press the power button to switch the monitor on.'}</p>`;{const v=view();$('mx').hidden=!(!v.off&&!v.black&&v.meter&&v.sync&&!v.status&&!v.audio)}$('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){const st=view();drawScreen(g,1200,PH*1.5,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));$('sync').setAttribute('aria-pressed',!cam.sync);$('crc').setAttribute('aria-pressed',!!cam.crc);$('tal').setAttribute('aria-pressed',!!cam.tally);
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:cam.on,save:cam.on&&st.black,tally:tl()}}},'*')}
const adj=(i,d)=>{const why=grey(i);if(why){say=why;return}if(i.fix||i.a){return}
 if(i.free){if(i.val!=null){const [a,b]=lim(i);i.val=Math.max(a,Math.min(b,i.val+d))}else say='The picture changes. This manual does not show the value';return}
 if(!i.o)return;const num=i.o.length>6&&!i.pin;if(i.v==null)i.v=d>0?0:i.o.length-1;else if(num)i.v=Math.max(0,Math.min(i.o.length-1,i.v+d));else i.v=(i.v+d+i.o.length)%i.o.length;
 if(i.pin&&i.v){const used=[1,2,3,4,5].map(n=>RS+'PIN'+n).filter(p=>p!=i.path).map(V);let n=0;while(i.v&&used.includes(i.o[i.v])&&n++<40)i.v=(i.v+d+i.o.length)%i.o.length}
 if(i.path==AU+'BALANCE'&&cam.mute){cam.mute=false;say='Muting is off again'}
 const n=m&&rows(here());if(n&&!sm)here().cur=Math.max(0,n.indexOf(i))};
const doReset=i=>{if(i.one){i.zero=1;say='The hours of use are back to 0';return}const all=i.path==SU+'all reset',base=all?'':i.up.path+'>';for(const p in ALL)if(p.startsWith(base)){const q=ALL[p];if(base==WB&&!q.free)continue;if(q.free)q.val=q.v0;else if(q.o)q.v=q.v0}
 if(all){cam.names={SDI1:'CAMERA-1'};cam.wfm=false;m=null;stat();say='All settings are back to their defaults. On mains power the real monitor goes to standby and comes back on'}else say=(base==WB?'The drive levels and cutoff points are':`${i.up.n} is`)+' back to the default'};
const doIt=i=>{const why=grey(i);if(why){say=why;return}switch(i.a){case 'reset':ask=i;break;case 'sub':sm={l:rows(here()).filter(q=>!q.a&&!q.s),i:0};break;case 'chars':ch={t:(cam.names[cam.inp]||'').padEnd(10).split(''),i:0};break;default:adj(i,1)}};
/* order of the characters as printed under CHARACTER SET., page 15 */
const CHARS=' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz&()*+,-./:<>_';
const store=()=>{cam.names[cam.inp]=ch.t.join('').trimEnd();ch=null},close=()=>{if(ch)store();m=ask=sm=au=null};
const locked=()=>V(SU+'CONTROL LOCK')=='ON';
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined;say='';
 if(c=='power'){cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat();draw();return}
 if(c=='close'){if(!cam.on)cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');set(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;stat();draw();return}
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
  else if(!sdi())NE('Picking the audio channel needs an SDI input');else if(au==null)au=0;else{const n=chans().length,q=cam.ch[cam.inp];q[au]=(Math.min(q[au],n-1)+d+n)%n}break}
 case 'in':close();if(cam.inp!=v){cam.inp=v;cam.area=cam.safe=cam.mono=cam.one=cam.asp=false;cam.chk=0}stat();break;
 case 'color':cam.mono=v?v=='ON':!cam.mono;break;
 case 'check':cam.chk=v!=null?+v:(cam.chk+1)%4;break;
 case 'aspect':if(cam.one)NE('ASPECT does not work in 1:1');else if(!SIG[cam.inp].sd)NE('ASPECT is for a 16:9 picture that is squeezed into a 4:3 signal');else{cam.asp=v?v=='ON':!cam.asp;if(!cam.asp)cam.area=false}break;
 case 'area':if(four())NE('The area marker needs a 16:9 picture');else if(cam.one)NE('Markers do not show in 1:1');else if(V(MK+'AREA MARKER')=='OFF')NE('Pick a style in the MARKER menu first, under AREA MARKER');else cam.area=v?v=='ON':!cam.area;break;
 case 'safe':if(cam.one)NE('Markers do not show in 1:1');else if(V(MK+'SAFETY MARKER')=='OFF')NE('Pick a style in the MARKER menu first, under SAFETY MARKER');else cam.safe=v?v=='ON':!cam.safe;break;
 case 'one':cam.one=v?v=='ON':!cam.one;say=cam.one?'The picture shows in its own resolution. The example picture looks the same':'';if(m&&cam.one&&m.stack.some(h=>h.of.hide=='ONE'))close();break;
 case 'wfm':cam.wfm=v?v=='ON':!cam.wfm;break;
 case 'tc':cam.tc=!cam.tc;if(cam.tc&&!sdi())say='The time code comes from an SDI signal';break;
 case 'crc':cam.crc=!cam.crc;break;
 case 'knob':{const [k,d]=v.split(':'),n=d=='+'?1:-1;if(k=='volume'){cam.mute=false;say='The volume changes'+(n>0?' to louder':' to softer');break}cam.k[k]=Math.max(-5,Math.min(5,cam.k[k]+n));break}
 }draw()}
function go(path){if(!cam.on)cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}for(let i=it;i;i=i.up)if(!vis(i))cam.one=false;
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);for(let n=1;n<chain.length;n++){const u=chain[n-1];open(u.s,u.title||u.n,u);here().cur=rows(here()).indexOf(chain[n])}if(!m)open(it.s,it.n,it);draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(!m){act(cam.on?'menu':'power:ON');return}if(ch||ask||sm){act('right');return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*PH,h=here(),V0=view().menu,n=V0.rows.length,hh=Math.max(230,V0.min*27+96),y0=Math.max(6,(PH-hh)/2),i=Math.floor((y-y0-42)/27);if(x>140&&x<660&&i>=0&&i<n){const k=h.cur-V0.cur+i;if(k==h.cur)act('right');else{h.cur=k;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('400 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
