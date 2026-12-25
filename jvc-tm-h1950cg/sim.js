/* Working copy of the menus and buttons of the TM-H monitors. Rules from the three manuals named in menus.js. */
{
const $=i=>document.getElementById(i),cv=$('c'),M=(/m=(\w+)/.exec(location.hash)||[])[1]||'1950',C=CG.includes(M),PH=600,URL=urlOf(M),OFF=offOf(M);
cv.width=1200;cv.height=900;const g=cv.getContext('2d');document.title=`JVC ${NAMES[M]} working menu`;
document.querySelectorAll('[data-m]').forEach(e=>e.hidden=!e.dataset.m.split(' ').includes(M));
const copy=(l,path,up)=>l.map(i=>{const c={...i,up,path:[...path,i.n].join('>'),vals:{}};c.d0=i.o?i.o.indexOf(i.d):i.d;if(c.d0<0&&i.o)throw Error('bad start '+c.path);if(i.s)c.s=copy(i.s,[...path,i.n],c);return c});
const TREE=copy(menuOf(M),[],null),ALL={};(function w(l){for(const i of l){ALL[i.path]=i;if(i.s)w(i.s)}})(TREE);
const MM='MENU>',SU='SET-UP MENU>',PS=SU+'PICTURE SUB ADJ.>',WB=SU+'WHITE BALANCE>';
/* example signals: NTSC on A, PAL on B, and with the component/RGB card a 480/60i component signal on C and RGB on D */
const SIG={A:{n:'NTSC',t:'ntsc'},B:{n:'PAL',t:'pal'},C:{n:'component',t:'compo'},D:{n:'RGB',t:'rgb'}};
const cam={on:true,main:true,inp:'A',sync:true,bars:false,mono:false,blue:false,under:false,asp:false,tally:0,ext:0,status:0,msg:'',vol:20,p:{CHROMA:0,PHASE:0,CONTRAST:0,BRIGHT:0}};
let m=null,wb=null,bar=null,last={c:'CHROMA',k:'CONTRAST'},ask=0,say='',t1=0,t2=0,t3=0;
const ctx=i=>i.per=='in'?cam.inp:i.per=='ct'?V(MM+'COLOR TEMP.'):'x',raw=i=>i.vals[ctx(i)]??i.d0,put=(i,v)=>{i.vals[ctx(i)]=v},V=p=>{const i=ALL[p];return i?(i.o?i.o[raw(i)]:raw(i)):null},setv=(p,v)=>{const i=ALL[p];if(i)put(i,i.o?i.o.indexOf(v):+v)};
const S=()=>SIG[cam.inp],sys=()=>{const v=V(MM+'COLOR SYSTEM');return S().t=='ntsc'||S().t=='pal'?S().t:''},wrong=()=>{const v=V(MM+'COLOR SYSTEM');return sys()&&v!='AUTO'&&v.toLowerCase()!=sys()};
const vis=i=>({chroma:S().t!='rgb',phase:S().t!='rgb'&&S().t!='pal',compo:S().t=='compo',make:V(SU+'REMOTE SYSTEM')=='MAKE'})[i.sig]??true;
const held=()=>cam.ext&&V(SU+'REMOTE SYSTEM')=='MAKE',rows=()=>m.l.filter(vis),val=i=>i.s?null:i.n=='ASPECT RATIO'&&held()?'REMOTE':i.o?i.o[raw(i)]:sg(raw(i)),locked=()=>V(SU+'CONTROL LOCK')=='ON';
const msg=(t,s)=>{cam.msg=t;say=s||'';clearTimeout(t1);t1=setTimeout(()=>{cam.msg='';draw()},3000)},stat=()=>{cam.status=1;clearTimeout(t2);t2=setTimeout(()=>{cam.status=0;draw()},3000)},wait=()=>{clearTimeout(t3);t3=setTimeout(()=>{bar=null;draw()},10000)};
const wide=()=>C?cam.asp:V(MM+'ASPECT RATIO')=='16-9';
function view(){const v={off:!cam.on||!cam.main,sync:cam.sync};if(v.off)return v;const P=n=>+(V(PS+n)??0)*2,p=cam.p,rgb=S().t=='rgb';v.bars=cam.bars;v.under=cam.under;v.wide=wide();v.mono=cam.mono||wrong();v.blue=cam.blue;
 v.sat=rgb?1:Math.max(0,1+(p.CHROMA+P('CHROMA')+(S().t=='compo'?V(MM+'COMPO. LEVEL')||0:0))/40);v.hue=S().t=='ntsc'?(p.PHASE+P('PHASE'))/70:0;v.con=1+(p.CONTRAST+P('CONTRAST'))/60;v.bri=(p.BRIGHT+P('BRIGHT'))*1.4;v.hp=V(SU+'H. POSITION');v.vp=V(SU+'V. POSITION');v.warm=V(MM+'COLOR TEMP.')=='6500';v.wb=ALL[SU+'WHITE BALANCE'].s.map(raw);
 if(cam.status&&!m&&!ask&&cam.sync&&sys()&&V(MM+'COLOR SYSTEM')=='AUTO'&&V(SU+'STATUS DISPLAY')=='ON')v.status=sys().toUpperCase();
 v.msg=cam.msg;if(ask){v.ask=1;return v}
 if(bar){const n=bar=='VOLUME'?cam.vol:p[bar];v.bar={n:bar,v:bar=='VOLUME'?String(n).padStart(2,'0'):sg(n),p:bar=='VOLUME'?n/50:(n+40)/80,up:V(MM+'ADJ. BAR POSI.')=='UPPER'}}
 if(wb){if(!wb.hide){const i=wb.l[wb.i];v.wbal={n:i.n,v:sg(raw(i)),p:(raw(i)+20)/40,row:[wb.k=='cut'?'RGB':'RB','DISP','-','+','EXIT']}}}
 else if(m){const l=rows(),i=l[m.cur];v.menu={title:m.title,cur:m.cur,rows:l.map(i=>({n:i.n,v:val(i)})),row:['▼','▲',...(i.wb?['DRV','CUTO']:i.o||i.s?['◀','▶']:['-','+']),'EXIT']}}
 return v}
function lamps(){const L={};if(!cam.on||!cam.main)return L;L['in'+cam.inp]=1;L.under=cam.under;if(C){L.color=cam.mono;L.blue=cam.blue;L.aspect=cam.asp}return L}
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URL}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
const KN={CHROMA:'Colour strength. Plus is deeper, minus is lighter, and -40 leaves no colour.',PHASE:'Hue, only with NTSC. Plus is greener and minus is redder.',CONTRAST:'Contrast. Plus is higher and minus is lower.',BRIGHT:'Brightness. Plus is brighter and minus is darker.',VOLUME:'The speaker volume, from 00 to 50.'};
function tip(){let h='';const one=i=>{const o=optT(i);return `<b>${esc(i.n)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:''}${i.w?`<p>${esc(i.w)}</p>`:''}<p>${pg(i.p)}</p>`};
 if(!cam.main)h=`<b>Main power off</b><p>The lamp on the front is dark. Switch the main power on at the rear.</p><p>${pg(pagesOf('mains',M))}</p>`;else if(!cam.on)h=`<b>Standby</b><p>The lamp is orange. Press the power button to switch the monitor on, or hold MENU and CHROMA/PHASE with it to reset.</p><p>${pg(pagesOf('front',M))}</p>`;
 else if(ask)h=`<b>RESET</b><p>Press + to put all settings, the picture and the volume back to the first values. Press MENU to stop.</p><p>${pg(pagesOf('reset',M))}</p>`;
 else if(wb)h=one(wb.l[wb.i])+`<p>CHROMA/PHASE picks the colour. CONTRAST/BRIGHT hides or shows the reading. MENU goes back.</p>`;else if(m)h=one(rows()[m.cur]);
 else if(bar)h=`<b>${bar}</b><p>${KN[bar]} The reading goes away after about 10 seconds.</p><p>${pg(pagesOf('basic',M))}</p>`;
 else h=`<b>Input ${cam.inp}, example signal ${S().n}</b><p>Press MENU for the MENU, or hold MENU and press CHROMA/PHASE for the SET-UP MENU.</p>`;
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
function draw(){const st=view();drawScreen(g,1200,900,st);tip();const L=lamps();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',!!L[b.dataset.l]));$('sync').setAttribute('aria-pressed',!cam.sync);$('bars').setAttribute('aria-pressed',cam.bars);$('tal').setAttribute('aria-pressed',!!cam.tally);$('ext').setAttribute('aria-pressed',!!cam.ext);$('mainp').textContent=cam.main?'Main power off':'Main power on';
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),lamps:L,on:cam.on&&cam.main,main:cam.main,tally:cam.tally&&cam.main&&B19.includes(M)?'#ff4a3a':''}}},'*')}
const open=(it,title)=>{m={l:it.s,title:title||it.n,of:it,cur:0,back:m};bar=null},close=()=>{m=wb=bar=null;ask=0};
const step=(i,d)=>{if(i.num){put(i,Math.max(i.num[0],Math.min(i.num[1],raw(i)+d)));return}if(i.n=='ASPECT RATIO'&&held()){say='An external controller sets the shape now, so this item does not change';return}
 if(i.ring){i.at=((i.at??i.ring.indexOf(raw(i)))+d+i.ring.length)%i.ring.length;put(i,i.ring[i.at])}else put(i,(raw(i)+d+i.o.length)%i.o.length);if(m)m.cur=Math.max(0,rows().indexOf(i))};
const reset=()=>{for(const p in ALL){ALL[p].vals={};delete ALL[p].at}cam.vol=20;for(const k in cam.p)cam.p[k]=0};
function act(a){const c=a.split(':')[0],v=a.includes(':')?a.slice(a.indexOf(':')+1):undefined;say='';
 if(c=='main'){cam.main=v?v=='ON':!cam.main;close();cam.on=false;draw();return}
 if(c=='power'){if(!cam.main){say='The main power is off';draw();return}cam.on=v?v=='ON':!cam.on;close();if(cam.on)stat();draw();return}
 if(c=='reset'){cam.main=cam.on=true;close();ask=1;draw();return}
 if(c=='close'){cam.main=cam.on=true;close();draw();return}
 if(c=='setv'){const n=v.lastIndexOf('=');setv(v.slice(0,n),v.slice(n+1));draw();return}
 if(c=='tally'){cam.tally=v!=null?+v:cam.tally?0:1;draw();return}if(c=='sync'){cam.sync=!cam.sync;draw();return}if(c=='bars'){cam.bars=v?v=='ON':!cam.bars;draw();return}
 if(c=='ext'){cam.ext=cam.ext?0:1;say=cam.ext?'Pin 14 of REMOTE is closed, so an external controller can work the monitor':'';draw();return}
 if(!cam.on||!cam.main){say='The monitor is off';draw();return}
 if(c=='setup'){close();open(ALL['SET-UP MENU']);draw();return}
 if(ask){if(c=='right'){reset();ask=0;stat();say='Everything is back to the first values'}else if(c=='menu')ask=0;draw();return}
 const inSet=m&&(m.of.n=='SET-UP MENU'||m.back);if(locked()&&!inSet&&!(/left|right/.test(c)&&(!bar||bar=='VOLUME'))){msg('CONTROL LOCK ON!','The buttons are locked. Open the SET-UP MENU and set CONTROL LOCK to OFF');draw();return}
 if(/^(in|under|color|aspect)$/.test(c)&&held()){msg('REMOTE ON!','The external controller has this button now');draw();return}
 const d=c=='left'?-1:1;
 switch(c){
 case 'menu':if(wb)wb=null;else if(m)m=m.back;else if(bar)bar=null;else open(ALL.MENU);break;
 case 'chroma':case 'contrast':if(wb){if(c=='chroma')wb.i=(wb.i+1)%wb.l.length;else wb.hide=!wb.hide;break}
  if(m){const n=rows().length;m.cur=(m.cur+(c=='chroma'?1:-1)+n)%n;break}
  {const pr=c=='chroma'?['CHROMA','PHASE']:['CONTRAST','BRIGHT'],q=c=='chroma'?'c':'k';if(!bar||bar=='VOLUME')last={c:'CHROMA',k:'CONTRAST'};else if(pr.includes(bar))last[q]=pr[1-pr.indexOf(bar)];const w=last[q];bar=w;wait();
   if(!cam.sync&&w=='CHROMA'||w=='PHASE'&&(S().t!='ntsc'||!cam.sync)||w=='CHROMA'&&S().t=='rgb'){bar=null;const s=w;msg('NO EFFECT',s=='PHASE'?'PHASE works only with an NTSC signal':'CHROMA does not work with this signal');}}break;
 case 'left':case 'right':if(wb){step(wb.l[wb.i],d);break}
  if(m){const i=rows()[m.cur];if(i.wb){wb={k:d<0?'drv':'cut',i:0};wb.l=i.s.filter(q=>q.k==wb.k)}else if(i.s){if(d>0)open(i)}else step(i,d);break}
  if(bar&&bar!='VOLUME')cam.p[bar]=Math.max(-40,Math.min(40,cam.p[bar]+d));else if(bar)cam.vol=Math.max(0,Math.min(50,cam.vol+d));else bar='VOLUME';wait();break;
 case 'in':m=wb=bar=null;cam.inp=v;stat();break;
 case 'color':if(S().t=='rgb')say='COLOR OFF does not work with an RGB signal';else cam.mono=!cam.mono;break;
 case 'blue':if(S().t=='rgb'&&M=='150')say='BLUE CHECK does not work with an RGB signal';else cam.blue=!cam.blue;break;
 case 'under':cam.under=!cam.under;break;
 case 'aspect':cam.asp=!cam.asp;break;
 }draw()}
function go(path){cam.main=cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}if(!it.up){open(it);draw();return}
 for(let i=it;i;i=i.up)if(!vis(i)){if(i.sig=='make')setv(SU+'REMOTE SYSTEM','MAKE');else cam.inp=i.sig=='compo'?'C':'A'}
 const ch=[];for(let i=it;i;i=i.up)ch.unshift(i);for(let n=1;n<ch.length;n++){const u=ch[n-1];if(u.wb){wb={k:ch[n].k};wb.l=u.s.filter(q=>q.k==wb.k);wb.i=wb.l.indexOf(ch[n])}else{open(u);m.cur=rows().indexOf(ch[n])}}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
/* keep a volume button pressed to go on */
let rp=0;const stop=()=>{clearTimeout(rp);clearInterval(rp)};document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a=left],[data-a=right]');if(b){stop();rp=setTimeout(()=>{rp=setInterval(()=>{if(bar||wb||m)act(b.dataset.a)},90)},450)}});for(const n of ['pointerup','pointercancel','blur'])addEventListener(n,stop);
cv.addEventListener('click',e=>{if(!cam.main){act('main:ON');return}if(!cam.on){act('power:ON');return}if(ask){act('right');return}if(wb){act('contrast');return}if(!m){act('menu');return}const r=cv.getBoundingClientRect(),y=(e.clientY-r.top)/r.height*PH,i=Math.floor((y-103)/37);if(i>=0&&i<rows().length){if(i==m.cur)act('right');else{m.cur=i;say='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'contrast',ArrowDown:'chroma',ArrowLeft:'left',ArrowRight:'right',Escape:'menu',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('500 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
