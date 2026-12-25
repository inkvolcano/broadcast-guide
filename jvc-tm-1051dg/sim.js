/* Working copy of the menus and buttons. Rules from LCT1989-001A-H pages 4 to 15 (TM-1011G) and LCT1993-001B-H pages 4 to 19 (TM-1051DG). */
{
const $=i=>document.getElementById(i),cv=$('c'),M=(/m=(\w+)/.exec(location.hash)||[])[1]||'1011',D=M==D5,PH=600,CN=CTL(M);
cv.width=1200;cv.height=PH*1.5;cv.style.aspectRatio='800/'+PH;const g=cv.getContext('2d');$('ctl').textContent=CN;
document.querySelectorAll('[data-m]').forEach(b=>b.hidden=b.dataset.m!=M);
const range=(a,b)=>{const l=[];for(let i=a;i<=b;i++)l.push(sg(i));return l};
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,key(i)].join('>')};if(c.num){c.o=range(...c.num);c.d='00'}if(c.free)c.val=0;else if(c.o){c.v=c.o.indexOf(c.d);if(c.v<0)throw Error('bad start '+c.path)}c.v0=c.free?0:c.v;if(i.s)c.s=copy(i.s,[...path,key(i)]);return c});
const TREE=copy(menuOf(M),[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const MM='MAIN MENU>',SU='SET-UP MENU>',MK=MM+'MARKER>',FS=SU+'FUNCTION SETTING>',RS=FS+'REMOTE SYSTEM>',PS=SU+'PICTURE SUB ADJ.>',CT=SU+'COLOR TEMP./BAL.>',SP=SU+'SIZE/POSI. ADJ.>',DA=SU+'DISTORTION ADJ.>',ST=SU+'STATUS DISPLAY>';
const V=p=>{const i=ALL[p];return i&&i.v!=null?i.o[i.v]:null},set=(p,v)=>{const i=ALL[p];if(i&&i.o){const n=i.o.indexOf(v);if(n>=0)i.v=n}};
/* example signals, one of each kind that the inputs take */
const SIG={A:{c:'VIDEO',f:'NTSC'},B:{c:'VIDEO',f:'PAL',pal:1},C:{f:'480/60i',sdi:1},D:{f:'576/50i',sdi:1}};
const cam={main:true,on:true,inp:'A',sync:true,mute:false,mono:false,blue:false,marker:false,under:false,chk:0,status:0,msg:'',tally:0,rset:0,dc:0,low:0,k:{phase:0,chroma:0,bright:0,contrast:0},ch:0};
let m=null,ask=null,sm=null,mode='',vol=0,say='',tim=0,mt=0,idle=0;const CHK=['','M','R','G','B'],S0=()=>SIG[cam.inp],four=()=>V(MM+'ASPECT')!='16:9',live=()=>cam.main&&cam.on;
const flash=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(mt);mt=setTimeout(()=>{cam.msg='';draw()},2500)};
const stat=auto=>{const v=V(ST+'STATUS DISPLAY');if(v=='OFF'||auto&&v!='AUTO')return;cam.status=1;clearTimeout(tim);tim=setTimeout(()=>{cam.status=0;draw()},3000)};
/* page 7 of the TM-1051DG manual: the channels that each group offers */
const chans=()=>({'1G':['1ch','2ch','3ch','4ch','1-2ch','3-4ch','1-4ch'],'2G':['5ch','6ch','7ch','8ch','5-6ch','7-8ch','5-8ch'],'1-2G':['1ch','2ch','3ch','4ch','5ch','6ch','7ch','8ch','1-2ch','3-4ch','5-6ch','7-8ch','1-4ch','5-8ch','AUTO']})[V(FS+'E. AUDIO GROUP')];
const vis=i=>({wide:!four(),phase:!S0().pal,set:V(RS+'CONTROL FORM')=='SET'}[i.sig]??true);
const here=()=>m.stack.at(-1),rows=h=>h.l.filter(vis);
const val=i=>{if(i.free){const [a,b]=i.lim;return i.val==a?'MIN':i.val==b?'MAX':a?n3(i.val):''}return i.o?i.o[i.v]:null};
const barOf=i=>{if(i.free){const [a,b]=i.lim;return (i.val-a)/(b-a)}return i.num?i.v/(i.o.length-1):null};
const open=(l,title,of)=>{m=m||{stack:[]};m.stack.push({l,title,of,cur:0})};
function view(){const s=S0(),v={off:!live(),sync:cam.sync};if(v.off)return v;v.four=four();v.wide=!v.four;v.under=cam.under;v.mono=cam.mono||CHK[cam.chk]=='M';v.check=cam.blue?'B':cam.chk>1?CHK[cam.chk]:'';
 const K=cam.k,P=n=>(+V(PS+n))/4;v.sat=Math.max(0,1+(K.chroma+P('CHROMA'))/10);v.hue=s.pal?0:(K.phase+P('PHASE'))/12;v.bri=(K.bright+P('BRIGHT'))*6;v.con=1+(K.contrast+P('CONTRAST'))/14;
 const N=n=>+V(SP+n);v.adj={hs:N('H. SIZE'),vs:N('V. SIZE'),hp:N('H. POSITION'),vp:N('V. POSITION'),rot:+V(DA+'ROTATION'),par:-V(DA+'PARALLELOGRAM'),trap:+V(DA+'TRAPEZOID')};
 if(cam.marker){const r=cam.rset?'R-':'';v.marks={sel:V(MK+r+'MARKER SELECT'),asp:V(MK+r+'ASPECT SELECT'),safe:V(MK+r+'SAFETY MARKER')}}
 const c=V(ST+'LEVEL METER ch');if(c&&c!='OFF'&&s.sdi){const [l,r]=c=='1-8'?['1234','5678']:c.split(':'),t=V(ST+'BAR TYPE');v.meter={l:l.split(''),r:r.split(''),white:t=='3COLORS'?'':'#fff',half:t=='W.50',high:V(ST+'BAR BRIGHTNESS')=='HIGH',ref:parseInt(V(ST+'REFERENCE LEVEL')),over:parseInt(V(ST+'OVER LEVEL'))}}
 /* status figure on page 5 of each manual */
 if(cam.status&&!m){const wb=['BLUE DRIVE','RED DRIVE','GREEN CUTOFF','BLUE CUTOFF','RED CUTOFF'].some(n=>ALL[CT+n].val),f=cam.sync?s.f:'NO SYNC',t=V(CT+'COLOR TEMP.')+(wb?' *':''),u=cam.under?'UNDER':'OVER';
  v.status=D?[...(s.c?[s.c]:[]),f,t,...(V(FS+'SYNC SELECT')=='EXT.'?['EXT. SYNC']:[]),u,{'':'COLOR',M:'MONO',R:'R ONLY',G:'G ONLY',B:'B ONLY'}[CHK[cam.chk]],...(cam.marker?['MARKER ON']:[])]:[f,t,'',u,cam.blue?'B ONLY':'NORMAL',cam.mono?'MONO':'COLOR']}
 v.msg=cam.msg;if(sm){const i=sm.l[sm.i],q=V(MM+'sub menu SELECT');v.sub={n:i.n,v:val(i),bar:/1/.test(q)?barOf(i):null,up:/UPPER/.test(q)}}
 else if(m&&!here().of.nopic){const h=here(),l=rows(h),top=m.stack.length==1;v.menu={title:h.title,cur:h.cur,rows:l.map(i=>({n:i.n,ic:i.a=='sub'?'sub':i.a=='reset'?'reset':'',v:i.s?null:val(i)})),vx:h.of==ALL['MAIN MENU']?543:h.of==ALL['SET-UP MENU']?580:578,guide:top?['EXIT  :','[MENU','ENTER  :','[R','SELECT :','[UD']:['EXIT  :','[MENU','ADJUST :','[L','[R','SELECT:','[UD']}}
 return v}
const tl=()=>live()&&cam.tally?(V(FS+'TALLY SELECT')=='RED'?'#e23b3b':'#38b24a'):'';
function lamps(){const L={};if(!live())return L;L['in'+cam.inp]=1;L.color=cam.mono;L.under=cam.under;L.blue=cam.blue;L.marker=cam.marker;L.check=!!cam.chk;return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>pagesOf(p,M).map(x=>`<a href="${urlOf(M)}#page=${x}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const MD={chroma:'CHROMA',phase:'PHASE',contrast:'CONTRAST',bright:'BRIGHT'};
function tip(){let h='';const one=i=>{const o=optT(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(i.p)}</p>`};
 if(!cam.main)h=`<b>Main power off</b><p>The lamp on the front is dark. Switch it on at the back.</p><p>${pg(['rear','front2'])}</p>`;
 else if(ask)h=`<b>${esc(ask.n)}</b><p>The monitor now asks you to confirm. The manual does not show that message. Right resets, and pushing the control in goes back without a change.</p><p>${pg(ask.p)}</p>`;else if(sm)h=one(sm.l[sm.i])+'<p>Up and down go to the next setting. Push the control in to go back to the menu.</p>';
 else if(m){const H=here(),i=rows(H)[H.cur];if(H.of.nopic)h=`<b>REMOTE SYSTEM</b><p>The manual does not show this page of the menu, so here is a list instead of a screen.</p>${rows(H).map(r=>`<p>${r==i?'▶ <mark>':''}${esc(r.n)}: ${esc(val(r))}${r==i?'</mark>':''}</p>`).join('')}`;h+=one(i)}
 else if(mode)h=`<b>${MD[mode]}</b><p>Left and right change it now. Press the button again for ${MD[{chroma:'phase',phase:'chroma',contrast:'bright',bright:'contrast'}[mode]]}. The manual does not show the reading on the screen or the range.</p><p>${pg(['front','basic'])}</p>`;
 else if(vol)h=D?`<b>Embedded sound</b><p>Chosen now: ${chans()[cam.ch%chans().length]}. This is what comes out of E. AUDIO MONITOR OUT.</p><p>${pg(['front','audio'])}</p>`:`<b>Volume</b><p>Left turns the sound down and right turns it up. The manual does not show what the screen looks like.</p><p>${pg('front')}</p>`;
 else h=`<b>${cam.on?'INPUT '+cam.inp:'Stand-by'}</b><p>${cam.on?'Push the control in for the MAIN MENU, or press CHROMA/PHASE and move the control down for the SET-UP MENU.':'Press the stand-by button to switch the monitor on.'}</p>`;
 const v=view();$('mx').hidden=!(!v.off&&v.meter&&v.sync&&!v.menu&&!v.status);$('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
const plamp=()=>!cam.main?'':cam.on?'#46d95c':'#ff9d2e',dclamp=()=>!cam.dc||!cam.main?'':cam.dc==2?'#e23b3b':cam.low?'#ff9d2e':'#46d95c';
function draw(){const st=view();drawScreen(g,1200,PH*1.5,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));const pr=(i,v)=>$(i).setAttribute('aria-pressed',!!v);pr('sync',!cam.sync);pr('tal',cam.tally);pr('rs',cam.rset);pr('dc',cam.dc);pr('low',cam.low);$('mainp').textContent=cam.main?'Main power off':'Main power on';
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:live(),power:plamp(),dc:dclamp(),tally:tl()}}},'*')}
const adj=(i,d)=>{if(i.fix||i.a)return;if(i.free){const [a,b]=i.lim;i.val=Math.max(a,Math.min(b,i.val+d));return}
 if(!i.o)return;if(i.num)i.v=Math.max(0,Math.min(i.o.length-1,i.v+d));else do i.v=(i.v+d+i.o.length)%i.o.length;while(i.port&&i.up.s.some(q=>q.port&&q!=i&&val(q)==val(i)));
 if(i.path==SP+'H. SIZE'&&cam.under&&i.v<20){i.v=20;say='In under scan H. SIZE only goes from 00 to +20'}
 if(/APERTURE|COLOR TEMP|PURITY/.test(i.path))say='The example picture does not show this change';
 if(i.n=='CONTROL FORM'&&val(i)!='SET')i.up.s.forEach(q=>{if(q.port)q.v=q.v0});
 if(m&&!sm)here().cur=Math.max(0,rows(here()).indexOf(i))};
const close=()=>{m=ask=sm=null;mode='';vol=0},locked=()=>V(SU+'CONTROL LOCK')=='ON';
const doReset=i=>{const all=i.path==SU+'all reset',base=all?'':i.up.path+'>';for(const p in ALL)if(p.startsWith(base)){const q=ALL[p];if(q.free)q.val=0;else if(q.o)q.v=q.v0}
 if(all){cam.k={phase:0,chroma:0,bright:0,contrast:0};cam.mono=cam.blue=cam.under=cam.marker=false;cam.chk=0;close();say='All settings are back to their first values'}else{say=`${i.up.n} is back to its first values`;here().cur=Math.min(here().cur,rows(here()).length-1)}};
const degauss=()=>{if(m)close();flash('Degaussing!','The monitor removes magnetism from the tube')};
const doIt=i=>{if(i.a=='reset')ask=i;else if(i.a=='degauss')degauss();else sm={l:rows(here()).filter(q=>!q.a&&!q.s),i:0}};
/* the menu closes about 30 seconds after the last key */
const wait=()=>{clearTimeout(idle);if(m)idle=setTimeout(()=>{close();say='The menu closes by itself after about 30 seconds';draw()},30000)};
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined;say='';wait();
 if(c=='main'){cam.main=v?v=='ON':!cam.main;cam.on=false;if(cam.dc==2)cam.dc=1;close();draw();return}
 if(c=='power'){if(v&&!cam.main)cam.main=true;if(!cam.main){say='Switch on the power at the back first';draw();return}if(cam.dc==2){say='The battery is empty. Switch the DC switch off and put in another battery';draw();return}cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat(1);draw();return}
 if(c=='close'){cam.main=cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');set(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;if(live())stat(1);draw();return}if(c=='rset'){cam.rset=cam.rset?0:1;say=cam.rset?'The markers now use the R- settings':'';draw();return}
 if(c=='dc'){cam.dc=v!=null?+v:cam.dc?0:1;cam.low=0;say=cam.dc?'The monitor runs on the DC IN connector. The DC INDICATOR lamp is green':'';if(cam.dc)cam.main=true;draw();return}
 if(c=='low'){if(cam.low){if(cam.dc!=2){cam.dc=2;cam.on=false;close();say='The voltage is too low. The monitor switches off by itself and the DC INDICATOR lamp is red'}else{cam.dc=cam.low=0;cam.on=true}}else{cam.main=true;cam.dc=cam.low=1;say='The voltage is low and the DC INDICATOR lamp is orange. JVC advises to change the battery now. Press again for an empty battery'}draw();return}
 if(!live()){say=cam.main?'The monitor is on stand-by':'The power at the back is off';draw();return}
 if(c=='setup'){close();open(ALL['SET-UP MENU'].s,'SET-UP MENU',ALL['SET-UP MENU']);if(locked())here().cur=rows(here()).findIndex(i=>i.n=='CONTROL LOCK');wait();draw();return}
 const inLock=m&&m.stack[0].of==ALL['SET-UP MENU']&&locked();if(locked()&&!inLock){flash('Control lock on!','The monitor is locked. Open the SET-UP MENU and set CONTROL LOCK to OFF');draw();return}
 if(inLock&&/left|right/.test(c)&&rows(here())[here().cur].n!='CONTROL LOCK'){flash('Control lock on!','Set CONTROL LOCK to OFF first');draw();return}
 switch(c){
 case 'menu':vol=0;if(mode)mode='';else if(ask)ask=null;else if(sm)sm=null;else if(m){m.stack.pop();if(!m.stack.length)m=null}else open(ALL['MAIN MENU'].s,'MAIN MENU',ALL['MAIN MENU']);break;
 case 'chroma':case 'contrast':{const n={chroma:'phase',contrast:'bright'}[c],k=mode==c?n:c;close();mode=k;break}
 case 'up':case 'down':{const d=c=='up'?-1:1;if(ask||mode)break;if(sm){sm.i=(sm.i+d+sm.l.length)%sm.l.length;break}
  if(m){const h=here(),n=rows(h).length;h.cur=(h.cur+d+n)%n}
  else if(c=='up'&&!D){cam.mute=!cam.mute;say=cam.mute?'The sound is off. Move the control up again for sound':'The sound is on again'}else say=(D?'Without a menu, up and down do nothing.':'Without a menu, down does nothing.')+' Press CHROMA/PHASE and move the control down for the SET-UP MENU';break}
 case 'left':case 'right':{const d=c=='left'?-1:1;if(ask){if(d>0){const i=ask;ask=null;doReset(i)}break}if(sm){adj(sm.l[sm.i],d);break}
  if(mode){if(mode=='phase'&&S0().pal){say='PHASE works only with NTSC. Try it on input A';break}cam.k[mode]=Math.max(-8,Math.min(8,cam.k[mode]+d));break}
  if(m){const i=rows(here())[here().cur];if(i.s){if(d>0)open(i.s,i.n,i)}else if(i.a){if(d>0)doIt(i)}else adj(i,d);break}
  if(!D){vol=1;cam.mute=false;break}
  if(!S0().sdi){say='This picks the embedded sound, so it works on input C and D';break}{const n=chans().length;if(vol)cam.ch=(cam.ch%n+d+n)%n;else cam.ch%=n;vol=1}break}
 case 'in':close();if(cam.inp!=v){cam.inp=v;stat(1)}else stat();break;
 case 'under':cam.under=v?v=='ON':!cam.under;break;
 case 'color':cam.mono=v?v=='ON':!cam.mono;break;
 case 'blue':cam.blue=v?v=='ON':!cam.blue;break;
 case 'check':cam.chk=v!=null?+v:(cam.chk+1)%5;break;
 case 'marker':cam.marker=v?v=='ON':!cam.marker;{const r=cam.rset?'R-':'';if(cam.marker&&V(MK+r+'SAFETY MARKER')=='OFF'&&(four()||V(MK+r+'MARKER SELECT')=='OFF'))say='Nothing shows yet. First pick a marker under MARKER in the MAIN MENU'}break;
 }wait();draw()}
function go(path){cam.main=cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}for(let i=it;i;i=i.up)if(!vis(i)){if(i.sig=='set')set(RS+'CONTROL FORM','SET');else if(i.sig=='wide')set(MM+'ASPECT','16:9');else cam.inp='A'}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);for(let n=1;n<chain.length;n++){const u=chain[n-1];open(u.s,u.n,u);here().cur=rows(here()).indexOf(chain[n])}if(!m)open(it.s,it.n,it);wait();draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(!live()){act('power:ON');return}if(!m){act('menu');return}if(ask||sm){act('right');return}if(here().of.nopic){act('menu');return}const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*PH,h=here(),n=rows(h).length,i=Math.floor((y-129)/46);if(i>=0&&i<n){const k=i;if(k==h.cur)act('right');else{h.cur=k;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('400 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
