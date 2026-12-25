/* Practice front panel of the HyperDeck ISO Recorder 100G: transport keys, home screen and menus. */
{
const $=q=>document.querySelector(q),ROWS=HDI_MENU.flatMap(p=>p.rows.filter(r=>r.id)),R=Object.fromEntries(ROWS.map(r=>[r.id,r])),V={},F={},cp=v=>Array.isArray(v)?v.slice():v,FPS=30,DBL=450;
const init=()=>{for(const r of ROWS){V[r.id]=cp(r.d);F[r.id]=r.first}};init();
let slots=['Festival Hall','Arena',null];const clips=()=>[[{len:3105,tc:108000},{len:2358,tc:112000}],[{len:1800,tc:200000}],[]];let lib=clips();
let S={at:'home',pg:0,cur:-1,list:null,seg:null,pct:false,win:null,ask:null},P={mode:'stop',src:1,ch:0,clip:0,f:0,loop:0,srch:'',dir:1,defl:0,shown:4,start:0},spk={hold:false,latch:false,vol:0},tab='k',info=null,hold=false,t=0;
let say='Press REC to record, PLAY to play, or MENU for the settings.';
const med=()=>V.active,clipsNow=()=>lib[med()],pad=n=>String(n).padStart(2,'0'),TC=f=>{f=Math.floor(f);const s=Math.floor(f/FPS);return[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60,f%FPS].map(pad).join(':')};
const total=i=>clipsNow().slice(0,i).reduce((a,c)=>a+c.len,0);
const tcode=()=>{if(P.mode=='rec')return TC(P.start+P.f);const c=clipsNow()[P.clip];if(P.src||!c)return P.src?TC(2268+t*FPS):TC(0);return TC(V.tout==0?total(P.clip)+P.f:c.tc+P.f)};
const status=()=>P.mode=='search'?(P.srch=='jog'?(P.moved?P.dir>0?'jogf':'jogb':'pause'):P.srch):P.mode=='play'?(P.loop?'loop':'play'):P.mode;
const val=r=>r.t=='opt'?(r.id=='active'?'Media '+(V.active+1):V[r.id]<0?F[r.id]:r.o[V[r.id]]):r.t=='pct'?V[r.id]+'%':/^m\d$/.test(r.id)?slots[r.id[1]-1]||'No Drive':r.t=='act'?'':r.t=='seg'?V[r.id].map((v,i)=>r.sep==':'||r.sep=='/'?pad(v):v).join(r.sep):r.d;
const rows=()=>HDI_MENU[S.pg].rows,cur=()=>rows()[S.cur],usable=r=>!r.if||r.if(V);
const lev=()=>P.mode=='stop'||P.mode=='search'?(P.src?[.3,.25]:[0,0]):[.55+.13*Math.sin(t*5.1),.45+.12*Math.sin(t*4.3+1)];
const WINS={net:{t:'Local Network',rows:[{n:'Cloud Store Ultra',more:1}]},folder:{t:'Backstage',rows:[{n:'Set This Location',ic:'box'},{n:'Proxy',ic:'folder',more:1}]}};
const lcd=()=>{const dark=V.dark==1;if(S.at=='home'){const rec=P.mode=='rec';return{home:{st:status(),std:'2160p30',net:med()+1,left:rec&&Math.floor(t/2)%2?'26:14':null,tc:tcode(),src:P.src,ch:P.ch,name:P.shown>0?(P.src?HDI_SRC[P.ch]:'Deck OUT '+(P.ch+1)):null,lev:lev(),dark,vol:spk.vol>0?V[$('#hp').checked?'head':'spk']+'%':null}}}
 if(S.ask)return{ask:{sel:S.ask.i}};
 if(S.win){const w=S.win.k=='del'?{t:'Remove Network Location',rows:slots.filter(Boolean).map(n=>({n}))}:WINS[S.win.k];return{menu:{t:w.t,opt:1,dark,rows:w.rows.map((r,i)=>({...r,hot:i==S.win.i,tick:S.win.ok&&!i}))}}}
 if(S.list){const r=S.list.r,L=opts(r),n=L.length;return{menu:{t:r.n,opt:1,dark,top:Math.max(0,Math.min(S.list.i-2,n-4)),rows:L.map((o,i)=>({n:o,hot:i==S.list.i,tick:V[r.id]==i}))}}}
 const p=HDI_MENU[S.pg],L=p.rows;return{menu:{t:p.n,ic:p.ic,hot:S.cur<0,dark,top:S.cur<0?0:Math.max(0,Math.min(S.cur-2,L.length-4)),rows:L.map((r,i)=>r.t=='h'?{h:r.n}:{n:r.n,v:val(r),ro:r.t=='ro',re:r.re,more:r.t=='act'&&!r.re,hot:i==S.cur,...(S.seg&&i==S.cur?{sel:S.seg.i,parts:V[r.id].map(v=>r.sep=='.'?''+v:pad(v)),sep:r.sep}:{})})}}};
const opts=r=>r.id=='active'?slots.map((s,i)=>s&&`Media ${i+1}: ${s}`).filter(Boolean):r.o;
const lit=()=>{const l={};if(P.mode=='rec')l.rec=l.play=1;else if(P.mode=='play')l.play=1;else if(P.mode=='stop')l.stop=1;else if(P.mode=='search')l.search=1;else l[P.mode]=1;if(S.at=='menu')l.menu=l.set=1;return l};
const state=()=>({lcd:lcd(),lit:lit()}),post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:JSON.parse(JSON.stringify(state()))}},'*');
const cv=$('#lcd'),ctx=cv.getContext('2d');
const paint=()=>{HDI_LCD(ctx,cv.width,cv.height,lcd());const l=lit();document.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('lit',!!l[b.dataset.k]))};
const draw=()=>{$('#A').hidden=tab!='k';$('#B').hidden=tab!='w';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));paint();$('#h').checked=hold;$('#say').innerHTML=`<p>${say}</p>${info?`<p><b>${info.n}</b> ${info.w}</p>${info.warn?`<p>${info.warn}</p>`:''}${info.p.map(p=>`<a href="${HDI_DOC}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join('')}`:''}`;post()};
const home=q=>{Object.assign(S,{at:'home',cur:-1,list:null,seg:null,pct:false,win:null,ask:null});info=null;say=q||'Back on the home screen.'};
const show=()=>{const r=S.cur<0?null:cur();info=r;say=!r?'Turn the dial for the next menu. SET goes into this one.':r.t=='ro'?'This line only shows something.':r.t=='one'?'The manual shows only this value.':r.t=='act'?'SET opens it.':r.t=='opt'?'SET opens the list.':'SET, then turn the dial.'};
const menu=()=>{if(S.at=='home'){S.at='menu';S.cur=-1;show();return}if(S.ask){S.ask=null;show();return}if(S.win){S.win=null;show();return}if(S.list||S.seg||S.pct){S.list=S.seg=null;S.pct=false;show();return}if(S.cur>=0){S.cur=-1;show();return}home()};
const set=()=>{if(S.at=='home'){say='SET confirms a choice in the menu. Press MENU first.';return}
 if(S.ask){if(S.ask.i){init();slots=['Festival Hall','Arena',null];lib=clips();home('Factory settings restored.');P={...P,mode:'stop',src:1,ch:0,clip:0,f:0,loop:0}}else{S.ask=null;show();say='Nothing was changed.'}return}
 if(S.win){const w=S.win;if(w.k=='net'){S.win={k:'folder',i:0,ok:false};say='The real recorder first shows a list of shared folders on the server. The manual does not picture that list, so this copy goes straight to a folder. Press SET to use it.';return}
  if(w.k=='folder'){if(w.i){say='You would open the folder inside this one.';return}const i=slots.indexOf(null);if(!w.ok&&!slots.includes('Backstage')&&i>=0){slots[i]='Backstage';w.ok=true;say=`Backstage is now in media slot ${i+1}. Press MENU to go back.`}else say='This folder is already set.';return}
  const L=slots.map((s,i)=>s?i:-1).filter(i=>i>=0),i=L[w.i];if(!w.sure){w.sure=1;say='The real recorder now opens a window with Remove and Cancel. The manual does not picture it. Press SET again to remove, or MENU to cancel.';return}
  const n=slots[i];if(P.mode!='stop'&&i==med()){say='Stop first: this folder is in use.';return}slots[i]=null;lib[i]=[];if(i==med()){const j=slots.findIndex(Boolean);V.active=j<0?0:j}S.win=null;show();say=n+' is removed from the list.';return}
 if(S.cur<0){S.cur=0;show();return}const r=cur();info=r;
 if(S.list){const n=S.list.i;if(r.id=='active'){if(P.mode!='stop'){say='Stop first, then change the media.';S.list=null;return}V.active=slots.map((s,i)=>s?i:-1).filter(i=>i>=0)[n]??0;P.clip=0;P.f=0}else V[r.id]=n;S.list=null;show();say=r.id=='lang'&&n?'Chosen. This practice copy stays in English.':'Chosen.';return}
 if(S.seg){if(S.seg.i<r.max.length-1){S.seg.i++;say='Set. Now the next number.'}else{S.seg=null;show();say='Saved.'}return}
 if(S.pct){S.pct=false;show();say='Saved.';return}
 if(!usable(r)){say=r.no;return}
 if(r.t=='opt'){S.list={r,i:Math.max(0,r.id=='active'?slots.slice(0,V.active).filter(Boolean).length:V[r.id])};say='Turn the dial, then press SET.'}else if(r.t=='pct'){S.pct=true;say='Turn the dial to change the level.'}else if(r.t=='seg'){S.seg={i:0};say='Turn the dial to change the underlined number, then press SET.'}
 else if(r.id=='add'){S.win={k:'net',i:0};say='Servers that the recorder finds on the network. Choose one with SET.'}else if(r.id=='del'){if(!slots.some(Boolean)){say='There is no network location to remove.';return}S.win={k:'del',i:0};say='Choose the location to remove, then press SET.'}else if(r.id=='reset'){S.ask={i:0};say='Turn the dial to Reset and press SET, or choose Cancel.'}
 else say=r.t=='one'?'The manual shows only this value, so there is no list here.':'This line only shows something.'};
const move=(L,i,d)=>{let j=i;do j+=d;while(L[j]&&L[j].t=='h');return L[j]?j:i};
const nudge=d=>{if(S.ask){S.ask.i=d>0?1:0;return}if(S.win){const n=S.win.k=='del'?slots.filter(Boolean).length:WINS[S.win.k].rows.length;S.win.i=Math.max(0,Math.min(n-1,S.win.i+d));S.win.sure=0;return}
 if(S.list){S.list.i=Math.max(0,Math.min(opts(S.list.r).length-1,S.list.i+d));return}if(S.pct){const i=cur().id;V[i]=Math.max(0,Math.min(100,V[i]+d));return}
 if(S.seg){const r=cur(),i=S.seg.i,lo=r.min?.[i]||0,n=r.max[i]-lo+1;V[r.id][i]=lo+((V[r.id][i]-lo+d)%n+n)%n;return}
 if(S.cur<0){S.pg=Math.max(0,Math.min(HDI_MENU.length-1,S.pg+d));show();return}S.cur=move(rows(),S.cur,d);show()};
const step=n=>{const L=clipsNow();P.f+=n;while(P.f<0){if(P.clip>0){P.clip--;P.f+=L[P.clip].len}else{P.f=0;break}}while(P.f>=L[P.clip].len){if(P.clip<L.length-1){P.f-=L[P.clip].len;P.clip++}else if(P.loop&&P.mode=='play'){P.f=0;P.clip=0}else{P.f=L[P.clip].len-1;if(P.mode!='search'){P.mode='stop';P.loop=0;say='End of the last clip.';draw()}break}}};
const turn=d=>{if(spk.hold||hold){const i=$('#hp').checked?'head':'spk';V[i]=Math.max(0,Math.min(100,V[i]+d));spk.vol=2;info=R[i];say=`${i=='spk'?'Speaker':'Headphone'} level: ${V[i]}%.`;return}
 if(S.at=='menu'){nudge(d);return}info=null;
 if(P.mode=='search'){P.dir=d;P.moved=1;if(P.srch=='jog'){step(d);say='One frame per step.'}else{P.defl=Math.max(-5,Math.min(5,P.defl+d));say=P.defl?`Turned ${Math.abs(P.defl)} of 5 to the ${P.defl>0?'right':'left'}. Further is faster.`:'The dial is back in the middle.'}return}
 P.ch=Math.max(0,Math.min(5,P.ch+d));P.shown=4;say=P.src?`Source: ${HDI_SRC[P.ch]}.${P.mode=='rec'?' All sources keep recording.':''}`:`Playback channel: Deck OUT ${P.ch+1}. All channels play at the same time.`};
const key=k=>{info=null;if(k=='menu'){menu();return}if(k=='set'){set();return}if(S.at=='menu'){if(k=='skipb'||k=='skipf'){nudge(k=='skipf'?1:-1);return}say='You are in the menu. Press MENU until you are back on the home screen first.';return}
 if(V.rem==0){say='Remote is on, so other equipment is in control. Set Remote to Off in the Setup menu to use the front panel.';info=R.rem;return}
 const L=clipsNow();
 if(k=='rec'){if(P.mode=='rec')return;if(!slots[med()]){say='There is no network location to record to. Add one in the Storage menu.';info=R.add;return}const last=L[L.length-1];P.start=V.tin==3?((V.pre[0]*60+V.pre[1])*60+V.pre[2])*FPS+V.pre[3]:V.tin==2&&last?last.tc+last.len:2268+t*FPS;Object.assign(P,{mode:'rec',src:1,f:0,loop:0,srch:'',shown:4});say='Recording all six sources. REC and PLAY are lit. Turn the dial to look at another camera.';return}
 if(k=='stop'){if(P.mode=='rec'){L.push({len:Math.max(1,Math.floor(P.f)),tc:Math.floor(P.start)});P.clip=L.length-1;P.f=0;say='Recording stopped. Press PLAY to play it.'}else say='Stopped.';Object.assign(P,{mode:'stop',loop:0,srch:''});return}
 if(P.mode=='rec'){say='The recorder is recording. Press STOP first.';return}
 if(k=='input'){P.src=P.src?0:1;P.mode='stop';P.shown=4;say=P.src?'Source mode: you see what comes in. The arrow points into the circle.':'Playback mode: you see the recorded clips. The arrow points out of the circle.';return}
 if(!L.length){say='There are no clips here. Record something first.';return}P.clip=Math.min(P.clip,L.length-1);const was=P.src;P.src=0;P.shown=4;
 if(k=='play'){if(P.mode=='play'&&!was){P.loop=P.loop?0:2;say=P.loop?'Loop is on. There is a mode for one clip and one for all clips. The manual does not say how to choose, so this copy loops all clips.':'Loop is off.'}else{P.mode='play';P.srch='';say='Playing. Press PLAY again to loop.'}return}
 if(k=='skipf'){P.clip=Math.min(P.clip+1,L.length-1);P.f=0;say=`Clip ${P.clip+1} of ${L.length}.`;return}
 if(k=='skipb'){const n=performance.now();if(P.clip>0&&n-(P.lb||-1e9)<1500)P.clip--;P.f=0;P.lb=n;say=`Start of clip ${P.clip+1}. Press twice for the previous clip.`;return}
 if(k=='rew'||k=='ffwd'){P.mode=k;P.loop=0;P.srch='';say=(k=='rew'?'Rewinding.':'Fast forward.')+' The manual does not list the speeds.';return}
 if(k=='search'){const m=['jog','shuttle','scroll'];P.srch=m[(m.indexOf(P.srch)+1)%3];P.mode='search';P.defl=0;P.moved=0;P.loop=0;say={jog:'Jog: each step of the dial moves one frame.',shuttle:'Shuttle: the further you turn the dial, the faster it plays.',scroll:'Scroll: faster than shuttle, for long clips.'}[P.srch]+' Press PLAY or STOP to leave.'}};
let sl=-1e9;const down=()=>{const n=performance.now();info=null;if(spk.latch)say='You hear the sound of the source on the display.';spk.hold=true;spk.vol=2;say='Hold this button and turn the dial to set the volume.';sl=n;info=R.spk;draw()},up=()=>{spk.hold=false;draw()};
/* page */
const K=(k,h,l)=>`<div class="kc"><button class="k t ${k}" data-k="${k}" aria-label="${l}">${h}</button><span>${l.replace(/ .*(back|forward)$/,'')}</span></div>`,sv=p=>`<svg width="22" height="16" viewBox="-11 -8 22 16" aria-hidden="true" fill="currentColor">${p}</svg>`;
$('#keys').innerHTML=`<div class="tk">${K('skipb',sv('<path d="M-6-6h2V6h-2zM5-6V6L-3 0z"/>'),'SKIP back')}${K('rec',sv('<circle r="5.500"/>'),'REC')}${K('skipf',sv('<path d="M6-6h-2V6h2zM-5-6V6L3 0z"/>'),'SKIP forward')}${K('input','&nbsp;','INPUT')}${K('rew',sv('<path d="M0-6V6L-9 0zM9-6V6L0 0z"/>'),'REW')}${K('play',sv('<path d="M-5-6V6L6 0z"/>'),'PLAY')}${K('ffwd',sv('<path d="M0-6V6L9 0zM-9-6V6L0 0z"/>'),'F FWD')}${K('stop',sv('<path d="M-5-5H5V5H-5z"/>'),'STOP')}</div><div>${['search','menu','set'].map(k=>`<button class="k" data-k="${k}">${k.toUpperCase()}</button>`).join('')}</div>`;
$('#ex').innerHTML='<label class="hold"><input type="checkbox" id="h"> Hold the speaker button down, to set the volume with the dial</label><label class="hold"><input type="checkbox" id="hp"> Headphones are connected</label>';
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{key(b.dataset.k);draw()});
$('#h').onchange=e=>{hold=e.target.checked;info=hold?R.spk:null;spk.vol=hold?2:0;say=hold?'The speaker button is held down. Now turn the dial.':'The speaker button is released.';draw()};
const kn=$('#kn');let ang=0;const spin=d=>{ang+=d*15;kn.style.setProperty('--a',ang+'deg');turn(d);draw()};$('#l').onclick=()=>spin(-1);$('#r').onclick=()=>spin(1);kn.onwheel=e=>{e.preventDefault();spin(e.deltaY>0?1:-1)};kn.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();spin(d)}};let la=null;const A=e=>{const b=kn.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)*180/Math.PI};kn.onpointerdown=e=>{kn.setPointerCapture?.(e.pointerId);la=A(e)};kn.onpointermove=e=>{if(la==null)return;let d=A(e)-la;d=(d+540)%360-180;if(Math.abs(d)>=18){la=A(e);spin(d>0?1:-1)}};kn.onpointerup=kn.onpointercancel=()=>la=null;
const W=SETUP_WIN($('#B'),HDI_WIN(),()=>post());
const tick=dt=>{t+=dt;if(P.shown>0)P.shown-=dt;if(spk.vol>0&&!spk.hold&&!hold)spk.vol-=dt;if(P.mode=='rec')P.f+=dt*FPS;else if(P.mode=='play')step(dt*FPS);else if(P.mode=='ffwd')step(dt*FPS*8);else if(P.mode=='rew')step(-dt*FPS*8);else if(P.mode=='search'&&P.srch!='jog'&&P.defl)step(dt*FPS*P.defl*(P.srch=='scroll'?6:1.5))};
setInterval(()=>{if(document.hidden)return;tick(.2);if(tab=='k'&&S.at=='home'){paint();post()}},200);
const go=g=>{if(g.startsWith('setup:')){tab='w';const ok=W.go(g.slice(6));draw();return ok}tab='k';if(g=='home'){home('This is the home screen.');draw();return true}for(let p=0;p<HDI_MENU.length;p++){const i=HDI_MENU[p].rows.findIndex(r=>r.id==g);if(i>=0){Object.assign(S,{at:'menu',pg:p,cur:i,list:null,seg:null,pct:false,win:null,ask:null});show();draw();return true}}return false};
const act=a=>{tab='k';if(a=='left'||a=='right'){spin(a=='right'?1:-1);return true}if(a=='spkbtn'){down();setTimeout(up,1200);return true}if(document.querySelector(`[data-k="${a}"]`)){if(S.at=='menu'&&!/menu|set|skip/.test(a))home();key(a);draw();return true}return false};
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;draw()}};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',post);draw();document.fonts?.ready.then(draw);window.__sim={go,act,W,V,S:()=>S,P:()=>P,state,tick,slots:()=>slots,val:i=>val(R[i]),text:()=>say};
}
