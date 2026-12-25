/* Working copy of the menus and buttons of the TM-A monitors. Rules from the five manuals named in menus.js. */
{
const $=i=>document.getElementById(i),cv=$('c'),M=(/m=(\w+)/.exec(location.hash)||[])[1]||'210',SV=is7(M),LIM=M=='170'?40:20,PH=600,URL=urlOf(M),OFF=offOf(M);
cv.width=1200;cv.height=900;const g=cv.getContext('2d');document.title=`JVC ${NAMES[M]} working menu`;
document.querySelectorAll('[data-m]').forEach(e=>e.hidden=!e.dataset.m.split(' ').includes(M));
const copy=(l,path,up)=>l.map(i=>{const c={...i,up,path:[...path,i.n].join('>'),vals:{}};c.d0=i.o?i.o.indexOf(i.d):i.d;if(c.d0<0&&i.o)throw Error('bad start '+c.path);if(i.s)c.s=copy(i.s,[...path,i.n],c);return c});
const TREE=copy(menuOf(M),[],null),ALL={};(function w(l){for(const i of l){ALL[i.path]=i;if(i.s)w(i.s)}})(TREE);
const MM='MENU>',SU='SET-UP MENU>',WB=SU+'WHITE BALANCE>';
/* example signals: NTSC on A and PAL on B */
const SIG={A:'ntsc',B:'pal'};
const cam={on:true,main:true,inp:'A',yc:false,sync:true,bars:false,ci:0,ca:0,status:0,msg:'',vol:20,p:{CHROMA:0,PHASE:0,CONTRAST:0,BRIGHT:0}};
let m=null,wb=null,bar=null,last={c:'CHROMA',k:'CONTRAST'},ask=0,say='',t1=0,t2=0,t3=0;
const src=()=>cam.inp=='B'&&cam.yc?'Y':cam.inp,ctx=i=>i.per=='in'?(M=='170'?src():cam.inp):i.per=='ct'?V(MM+'COLOR TEMP.'):'x',raw=i=>i.vals[ctx(i)]??i.d0,put=(i,v)=>{i.vals[ctx(i)]=v},V=p=>{const i=ALL[p];return i?(i.o?i.o[raw(i)]:raw(i)):null},setv=(p,v)=>{const i=ALL[p];if(i)put(i,i.o?i.o.indexOf(v):+v)};
const sys=()=>SIG[cam.inp],wrong=()=>{const v=V(MM+'COLOR SYSTEM');return v!='AUTO'&&v.toLowerCase()!=sys()};
const inR=()=>V(SU+'INPUT REMOTE')=='ON',asR=()=>V(SU+'ASPECT REMOTE')=='ON',val=i=>i.s?null:i.n=='ASPECT RATIO'&&asR()?'REMOTE':i.o?i.o[raw(i)]:sg(raw(i)),locked=()=>V(SU+'CONTROL LOCK')=='ON';
const msg=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(t1);t1=setTimeout(()=>{cam.msg='';draw()},3000)},stat=()=>{cam.status=1;clearTimeout(t2);t2=setTimeout(()=>{cam.status=0;draw()},3000)},wait=()=>{clearTimeout(t3);t3=setTimeout(()=>{bar=null;draw()},10000)};
const wide=()=>asR()?!!cam.ca:V(MM+'ASPECT RATIO')=='16-9',remote=()=>{if(inR()){const n=cam.ci?'B':'A';if(n!=cam.inp){cam.inp=n;stat()}}};
function view(){const v={off:!cam.on||!cam.main,sync:cam.sync};if(v.off)return v;const p=cam.p,q=LIM==40?1:2;v.bars=cam.bars;v.wide=wide();v.mono=wrong();
 v.sat=1+p.CHROMA*q/(SV?40:46);v.hue=sys()=='ntsc'?p.PHASE*q/70:0;v.con=1+p.CONTRAST*q/60;v.bri=p.BRIGHT*q*1.4;v.hp=V(SU+'H. POSITION');v.vp=V(SU+'V. POSITION')||0;v.warm=V(MM+'COLOR TEMP.')=='6500';v.wb=ALL[SU+'WHITE BALANCE'].s.map(i=>raw(i)*(M=='170'?1:2));
 if(cam.status&&!m&&!ask&&cam.sync&&V(MM+'COLOR SYSTEM')=='AUTO'&&V(SU+'STATUS DISPLAY')!='OFF')v.status=sys().toUpperCase();
 v.msg=cam.msg;if(ask){v.ask=SV?['CONTRAST','<+> or <->']:['+','<MENU>'];return v}
 if(bar){const n=bar=='VOLUME'?cam.vol:p[bar];v.bar={n:bar,v:bar=='VOLUME'?String(n).padStart(2,'0'):sg(n),p:bar=='VOLUME'?n/50:(n+LIM)/LIM/2}}
 if(wb){if(!wb.hide)v.wbal={title:'WHITE BALANCE',cur:wb.i,rows:wb.l.map(i=>({n:i.n,v:sg(raw(i))}))}}
 else if(m){const l=m.l,i=l[m.cur],ar=i.wb?['DRV','CUTO']:i.o||i.s?['◀','▶']:['-','+'];v.menu={title:M=='210'&&m.title!='MENU'?'':m.title,cur:m.cur,rows:l.map(i=>({n:i.n,v:val(i)})),mid:SV,row:SV?['▼','▲','','',null,'EXIT',...ar]:['▼','▲',null,...ar,null,'EXIT']}}
 return v}
function lamps(){const L={};if(!cam.on||!cam.main)return L;L['in'+cam.inp]=1;return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URL}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const KN={CHROMA:`Colour strength. Plus is deeper, minus is lighter, and -${LIM} ${SV?'leaves no colour':'leaves little colour'}.`,PHASE:'Hue, only with NTSC. Plus is greener and minus is redder.',CONTRAST:'Contrast. Plus is higher and minus is lower.',BRIGHT:'Brightness. Plus is brighter and minus is darker.',VOLUME:'The speaker volume, from 00 to 50.'};
const DNB=DN(M);
function tip(){let h='';const one=i=>{const o=optT(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(i.p)}</p>`};
 if(!cam.main)h=`<b>Main power off</b><p>The lamp on the front is dark. Switch the main power on at the rear.</p><p>${pg(pagesOf('mains',M))}</p>`;else if(!cam.on)h=(M=='170'?'<b>Standby</b><p>The lamp is orange. Press POWER to switch the monitor on':'<b>Off</b><p>The lamp is dark. Press POWER to switch the monitor on')+`, or hold MENU and ${DNB} with it to reset.</p><p>${pg(pagesOf('front',M))}</p>`;
 else if(ask)h=`<b>RESET</b><p>${SV?'Press CONTRAST to put all settings, the picture and the volume back to the first values. Press + or - to stop.':'Press + to put all settings, the picture and the volume back to the first values. Press MENU to stop.'}</p><p>${pg(pagesOf('reset',M))}</p>`;
 else if(wb)h=one(wb.l[wb.i])+`<p>${SV?'PHASE works red, CHROMA green and BRIGHT blue. Then use + and -.':'CHROMA/PHASE picks the colour. CONTRAST/BRIGHT hides or shows the reading.'} MENU goes back.</p>`;else if(m)h=one(m.l[m.cur]);
 else if(bar)h=`<b>${bar}</b><p>${KN[bar]} The reading goes away after about 10 seconds.</p><p>${pg(pagesOf('basic',M))}</p>`;
 else h=`<b>Input ${cam.inp}, example signal ${sys().toUpperCase()}</b><p>Press MENU for the MENU, or hold MENU and press ${DNB} for the SET-UP MENU.</p>`;
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){remote();const st=view();drawScreen(g,1200,900,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));for(const [i,v] of [['sync',!cam.sync],['bars',cam.bars],['ci',cam.ci],['ca',cam.ca],['yc',cam.yc]])$(i).setAttribute('aria-pressed',!!v);$('mainp').textContent=cam.main?'Main power off':'Main power on';
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:cam.on&&cam.main,main:cam.main}}},'*')}
const open=(it,title)=>{m={l:it.s,title:title||it.n,of:it,cur:0,back:m};bar=null},close=()=>{m=wb=bar=null;ask=0};
const step=(i,d)=>{if(i.num){put(i,Math.max(i.num[0],Math.min(i.num[1],raw(i)+d)));return}if(i.n=='ASPECT RATIO'&&asR()){say='ASPECT REMOTE is ON, so this item does not change';return}
 if(i.ring){i.at=((i.at??i.ring.indexOf(raw(i)))+d+i.ring.length)%i.ring.length;put(i,i.ring[i.at])}else put(i,(raw(i)+d+i.o.length)%i.o.length)};
const reset=()=>{for(const p in ALL){ALL[p].vals={};delete ALL[p].at}cam.vol=20;for(const k in cam.p)cam.p[k]=0};
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined;say='';
 if(c=='main'){cam.main=v?v=='ON':!cam.main;close();cam.on=false;draw();return}
 if(c=='power'){if(!cam.main){say='The main power is off';draw();return}cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat();draw();return}
 if(c=='reset'){cam.main=cam.on=true;close();ask=1;draw();return}
 if(c=='close'){cam.main=cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');setv(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='sync'){cam.sync=!cam.sync;draw();return}if(c=='bars'){cam.bars=v?v=='ON':!cam.bars;draw();return}if(c=='yc'){cam.yc=!cam.yc;say=cam.yc?'A signal on Y/C now goes before the one on the BNC connector of VIDEO B':'';draw();return}
 if(c=='ci'||c=='ca'){cam[c]=v!=null?+v:cam[c]?0:1;const on=c=='ci'?inR():asR();say=on?'':`${c=='ci'?'INPUT':'ASPECT'} REMOTE is OFF, so this contact does nothing yet`;draw();return}
 if(!cam.on||!cam.main){say='The monitor is off';draw();return}
 if(c=='setup'){close();open(ALL['SET-UP MENU']);draw();return}
 if(ask){if(c==(SV?'contrast':'right')){reset();ask=0;stat();say='Everything is back to the first values'}else if(SV?c=='left'||c=='right':c=='menu')ask=0;draw();return}
 const inSet=m&&m.of.n=='SET-UP MENU';if(locked()&&!inSet&&!(/left|right/.test(c)&&(!bar||bar=='VOLUME'))){msg('CONTROL LOCK ON!','The buttons are locked. Open the SET-UP MENU and set CONTROL LOCK to OFF');draw();return}
 if(c=='in'&&inR()){msg('REMOTE ON!','The contact on the REMOTE connector picks the input now');draw();return}
 const d=c=='left'?-1:1;
 switch(c){
 case 'menu':if(wb)wb=null;else if(m)m=m.back;else if(bar)bar=null;else open(ALL.MENU);break;
 case 'phase':case 'chroma':case 'bright':case 'contrast':
  if(SV){if(wb){const n={phase:'R',chroma:'G',bright:'B'}[c],i=n?wb.l.findIndex(q=>q.n[0]==n):-1;if(i>=0)wb.i=i;break}if(m){if(c=='phase'||c=='chroma'){const n=m.l.length;m.cur=(m.cur+(c=='phase'?1:-1)+n)%n}break}bar=c.toUpperCase();wait()}
  else{if(wb){if(c=='chroma')wb.i=(wb.i+1)%wb.l.length;else wb.hide=!wb.hide;break}if(m){const n=m.l.length;m.cur=(m.cur+(c=='chroma'?1:-1)+n)%n;break}
   const pr=c=='chroma'?['CHROMA','PHASE']:['CONTRAST','BRIGHT'],q=c=='chroma'?'c':'k';if(!bar||bar=='VOLUME')last={c:'CHROMA',k:'CONTRAST'};else if(pr.includes(bar))last[q]=pr[1-pr.indexOf(bar)];bar=last[q];wait()}
  if(bar=='CHROMA'&&!cam.sync||bar=='PHASE'&&(sys()!='ntsc'||!cam.sync)){const s=bar;last.c=s;bar=s=='CHROMA'&&!SV?bar:null;msg('NO EFFECT',s=='PHASE'?'PHASE works only with an NTSC signal':'CHROMA does nothing without a colour signal')}break;
 case 'left':case 'right':if(wb){step(wb.l[wb.i],d);break}
  if(m){const i=m.l[m.cur];if(i.wb){wb={k:d<0?'drv':'cut',i:0};wb.l=i.s.filter(q=>q.k==wb.k)}else step(i,d);break}
  if(bar&&bar!='VOLUME')cam.p[bar]=Math.max(-LIM,Math.min(LIM,cam.p[bar]+d));else if(bar)cam.vol=Math.max(0,Math.min(50,cam.vol+d));else bar='VOLUME';wait();break;
 case 'in':m=wb=bar=null;cam.inp=v;stat();break;
 }draw()}
function go(path){cam.main=cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}if(!it.up){open(it);draw();return}
 const ch=[];for(let i=it;i;i=i.up)ch.unshift(i);for(let n=1;n<ch.length;n++){const u=ch[n-1];if(u.wb){wb={k:ch[n].k};wb.l=u.s.filter(q=>q.k==wb.k);wb.i=wb.l.indexOf(ch[n])}else{open(u);m.cur=m.l.indexOf(ch[n])}}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* keep a volume button pressed to go on */
let rp=0;const stop=()=>{clearTimeout(rp);clearInterval(rp)};document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a=left],[data-a=right]');if(b){stop();rp=setTimeout(()=>{rp=setInterval(()=>{if(bar||wb||m)act(b.dataset.a)},90)},450)}});for(const n of ['pointerup','pointercancel','blur'])addEventListener(n,stop);
cv.addEventListener('click',e=>{if(!cam.main){act('main:ON');return}if(!cam.on){act('power:ON');return}if(ask){act(SV?'contrast':'right');return}if(wb){const r=cv.getBoundingClientRect(),i=Math.floor(((e.clientY-r.top)/r.height*PH-183)/44);if(i>=0&&i<wb.l.length){wb.i=i;say='';draw()}return}if(!m){act('menu');return}const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*PH,i=Math.floor((y-103)/37);if(i>=0&&i<m.l.length){if(i==m.cur)act('right');else{m.cur=i;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:SV?'chroma':'contrast',ArrowDown:SV?'phase':'chroma',ArrowLeft:'left',ArrowRight:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('500 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
