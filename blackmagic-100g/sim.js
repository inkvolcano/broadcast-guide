/* Practice front panel of the SDI Expander 8x12G and UpDownCross 100G. The part after # in the address is the model. */
{
const m=HGC.find(x=>x.man&&x.id==decodeURIComponent(location.hash.slice(1)))||HGC[0],MENU=HG_MENU(m.id),NM=HG_NAMES(m.id),$=q=>document.querySelector(q),DBL=450;
const ROWS=MENU.flatMap(p=>p.rows.filter(r=>r.id)),R=Object.fromEntries(ROWS.map(r=>[r.id,r])),V={},F={};for(const r of ROWS){V[r.id]=r.d;F[r.id]=r.first}
let S={at:'route',on:'src',s:NM.s,d:NM.d,ask:false,pg:0,cur:-1,list:null,pct:false,spk:false,latch:false},tab='k',info=null,say='Press IN OUT to choose the destination, or MENU to open the menu.',hold=false;
const RT={n:'Switching a route',w:'Choose where the picture goes, choose what goes there, and confirm with SET.',p:[106,107]};
const rows=()=>MENU[S.pg].rows,cur=()=>rows()[S.cur],val=r=>r.t=='opt'?(V[r.id]<0?F[r.id]:r.o[V[r.id]]):r.t=='pct'?V[r.id]+'%':r.d;
const lcd=()=>{if(S.at=='route')return{route:{src:NM.src[S.s],dst:NM.dst[S.d],on:S.on}};const dark=V.dark==1;
 if(S.list){const r=S.list.r,n=r.o.length;return{menu:{t:r.n,opt:1,dark,top:Math.max(0,Math.min(S.list.i-2,n-4)),rows:r.o.map((o,i)=>o[0]=='#'?{h:o.slice(1)}:{n:o,hot:i==S.list.i,tick:V[r.id]==i})}}}
 const p=MENU[S.pg],L=p.rows;return{menu:{t:p.n,ic:p.ic,hot:S.cur<0,dark,top:S.cur<0?0:Math.max(0,Math.min(S.cur-2,L.length-4)),rows:L.map((r,i)=>r.t=='h'?{h:r.n}:{n:r.n,v:val(r),ro:r.t=='ro',hot:i==S.cur})}}};
const lit=()=>S.at=='menu'?{MENU:1,SET:1}:S.ask?{SET:1}:{},state=()=>({lcd:lcd(),lit:lit()}),post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:JSON.parse(JSON.stringify(state()))}},'*');
const cv=$('#lcd'),ctx=cv.getContext('2d');
const draw=()=>{$('#A').hidden=tab!='k';$('#B').hidden=tab!='w';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));IPC_LCD(ctx,cv.width,cv.height,lcd());const l=lit();document.querySelectorAll('.k').forEach(b=>{b.classList.toggle('lit',!!l[b.dataset.k]);b.classList.toggle('fl',b.dataset.k=='SET'&&S.at=='route'&&S.ask)});
 $('#h').checked=hold;const r=info||(S.at=='route'?RT:null);$('#say').innerHTML=`<p>${say}</p>${r?`<p><b>${r.n}</b> ${r.w}</p>${r.p.map(p=>`<a href="${IPC_DOC}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join('')}`:''}`;post()};
const route=t=>{Object.assign(S,{at:'route',cur:-1,list:null,pct:false});info=null;say=t||'Back on the routing screen.'};
const move=(L,from,d,ok)=>{let i=from;do i+=d;while(L[i]!==undefined&&!ok(L[i]));return L[i]===undefined?from:i};
const show=()=>{const r=S.cur<0?null:cur();info=r;say=r?r.t=='ro'?'This line only shows something.':r.t=='opt'?'SET opens the list.':'SET, then turn the knob.':MENU[S.pg].n=='Setup'?'Turn the knob for the next menu. SET goes into this one. The real Setup menu has more lines, for date, time and network. The manual describes them without a picture, so they are in the list and not on this display.':'Turn the knob for the next menu. SET goes into this one.'};
const menu=()=>{if(S.at=='route'){S.at='menu';S.cur=-1;S.ask=false;show();return}if(S.list){S.list=null;show();return}if(S.pct){S.pct=false;show();return}if(S.cur>=0){S.cur=-1;show();return}route()};
const inout=()=>{if(S.at!='route')route();S.on=S.on=='src'?'dst':'src';info=null;say=S.on=='dst'?'The destination is blue. Turn the knob to choose where the picture goes.':'The source is blue. Turn the knob to choose what goes there.'};
const set=()=>{if(S.at=='route'){if(!S.ask){say='There is nothing to confirm. Turn the knob to choose another source first.';return}S.ask=false;const id='r'+(S.d+1);if(R[id]){V[id]=-1;F[id]=NM.src[S.s]}say=`Done. ${NM.src[S.s]} now goes to ${NM.dst[S.d]}.`;return}
 if(S.cur<0){S.cur=rows()[0].t=='h'?1:0;show();return}const r=cur();info=r;
 if(S.list){V[r.id]=S.list.i;S.list=null;show();say=r.id=='lang'&&V.lang?'Chosen. This practice copy stays in English.':/^r\d/.test(r.id)&&V[r.id]==0?'The stream is stopped.':'Chosen.';return}
 if(S.pct){S.pct=false;show();say='Saved.';return}
 if(r.t=='opt'){S.list={r,i:Math.max(0,V[r.id])};say='Turn the knob, then press SET.'}else if(r.t=='pct'){S.pct=true;say='Turn the knob to change the level.'}else say='This line only shows something.'};
const lev=(i,d)=>{V[i]=Math.max(0,Math.min(100,V[i]+d))};
const turn=d=>{if(S.spk||hold){const i=$('#hp').checked?'head':'spk';lev(i,d);say=`${i=='spk'?'Speaker':'Headphone'} level: ${V[i]}%.`;info=R[i];return}
 if(S.at=='route'){info=null;if(S.on=='dst'){S.d=Math.max(0,Math.min(NM.dst.length-1,S.d+d));S.ask=false;say='Destination: '+NM.dst[S.d]+'. Now press IN OUT for the source.'}else{S.s=Math.max(0,Math.min(NM.src.length-1,S.s+d));S.ask=true;say=`Source: ${NM.src[S.s]}. SET flashes. Press it to confirm.`}return}
 if(S.list){S.list.i=move(S.list.r.o,S.list.i,d,o=>o[0]!='#');return}if(S.pct){lev(cur().id,d);return}if(S.cur<0){S.pg=Math.max(0,Math.min(MENU.length-1,S.pg+d));show();return}S.cur=move(rows(),S.cur,d,r=>r.t!='h');show()};
let sl=-1e9;const down=()=>{const t=performance.now();info=null;if(S.latch){S.latch=S.spk=false;sl=0;say='The speaker is off.'}else{S.spk=true;if(t-sl<DBL){S.latch=true;say='Pressed twice: the speaker stays on. Press again to turn it off.'}else say='You hear the chosen destination while you hold the button. Turn the knob for the volume. Press twice to keep it on.';sl=t}draw()},up=()=>{if(S.spk&&!S.latch){S.spk=false;if(!/level/.test(say))say='The speaker is off.'}draw()};
const press=k=>{k=='MENU'?menu():k=='SET'?set():inout();draw()};
/* page */
$('#keys').innerHTML=`<div class="sp"><button class="k" data-k="SPK" aria-label="Speaker button"><svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true"><path d="M2 8h4l6-5v16l-6-5H2z" fill="currentColor"/><path d="M16 7a6 6 0 0 1 0 8M19 4a10 10 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div>`;
{const d=document.createElement('div');d.style.cssText='display:grid;gap:8px';d.innerHTML=['MENU','SET','IN/OUT'].map(k=>`<button class="k" data-k="${k}" ${k=='IN/OUT'?'aria-label="In out">IN<br>OUT':'>'+k}</button>`).join('');$('.pn').append(d)}
$('#ex').innerHTML='<label class="hold"><input type="checkbox" id="h"> Hold the speaker button down, to turn the knob at the same time</label><label class="hold"><input type="checkbox" id="hp"> Headphones are connected</label>';
document.querySelectorAll('.k').forEach(b=>{const k=b.dataset.k;if(k=='SPK'){b.onpointerdown=e=>{b.setPointerCapture?.(e.pointerId);down()};b.onpointerup=b.onpointercancel=()=>up();b.onkeydown=e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();down()}};b.onkeyup=e=>{if(e.key==' '||e.key=='Enter')up()};b.oncontextmenu=e=>e.preventDefault()}else b.onclick=()=>press(k)});
$('#h').onchange=e=>{hold=e.target.checked;info=null;say=hold?'The speaker button is held down. Now turn the knob.':'The speaker is off.';draw()};
$('#l').onclick=()=>{turn(-1);draw()};$('#r').onclick=()=>{turn(1);draw()};const kn=$('#kn');let ang=0;const spin=d=>{ang+=d*15;kn.style.setProperty('--a',ang+'deg');turn(d);draw()};kn.onwheel=e=>{e.preventDefault();spin(e.deltaY>0?1:-1)};kn.onkeydown=e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();spin(d)}};let la=null;const A=e=>{const b=kn.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)*180/Math.PI};kn.onpointerdown=e=>{kn.setPointerCapture?.(e.pointerId);la=A(e)};kn.onpointermove=e=>{if(la==null)return;let d=A(e)-la;d=(d+540)%360-180;if(Math.abs(d)>=18){la=A(e);spin(d>0?1:-1)}};kn.onpointerup=kn.onpointercancel=()=>la=null;
const W=SETUP_WIN($('#B'),HG_WIN(m),()=>post());
const go=g=>{if(g.startsWith('setup:')){tab='w';const ok=W.go(g.slice(6));draw();return ok}tab='k';if(g=='home'){route('This is the routing screen.');draw();return true}for(let p=0;p<MENU.length;p++){const i=MENU[p].rows.findIndex(r=>r.id==g);if(i>=0){Object.assign(S,{at:'menu',pg:p,cur:i,list:null,pct:false});show();draw();return true}}return false};
const act=a=>{tab='k';if(a=='MENU'||a=='SET'||a=='IN/OUT'){press(a);return true}if(a=='SPK'){down();setTimeout(up,1200);return true}if(a=='left'||a=='right'){spin(a=='right'?1:-1);return true}return false};
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;draw()}};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',post);draw();document.fonts?.ready.then(draw);window.__sim={go,act,W,V,S:()=>S,state,down,up,turn,val:i=>val(R[i]),text:()=>say};
}
