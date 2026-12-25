/* Working copy: the keys of the SmartView 4K G3 (manual pp. 11-12), tally (p. 33) and SmartView Setup, with what the screens show. */
{
const $=q=>document.querySelector(q),m=SVM.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||SVM[0],g3=m.g3,keys=m.keys,one=m.one,DOC=SV_DOCOF(m),pg=(a,b)=>m.g3||!one?a:b,first=()=>SV_START(m);
let W=null,busy=false,adj=0,ident=0,say='',S;
const S0=()=>({off:false,inp:0,edit:'',blue:0,zoom:0,peak:0,hv:0,h:{on:0,edit:null,at:[.1,.9]},v:{on:0,edit:null,at:[.1,.9]},tally:[0,0],lut:0});S=S0();
/* settings of the two screens of the Duo models */
const own=()=>m.scope?[{sd:false,disp:1,set:0,bri:100,con:96,sat:100},{sd:false,disp:2,set:1,bri:100,con:96,sat:100}]:null,scr=own();
const lutOn=()=>m.k4?(W.V['f'+S.lut]?S.lut:0):W.V.lut<2&&W.V['f'+(W.V.lut+1)]?W.V.lut+1:0;
const inputs=()=>m.k4?[['SDI In A',0],['SDI In B',1],['the optical module',null]]:[['12G-SDI IN 1',0],['12G-SDI IN 2',1],...(W.V.src>=0?[[SV_SRCS[W.V.src].join(', '),1]]:[]),['SFP',null]];
const mon=()=>{const V=W.V,id=Date.now()<ident;if(keys){const I=inputs(),i=I[S.inp%I.length];return[{off:S.off,src:i[1],zoom:S.zoom,blue:S.blue,peak:S.peak,lut:lutOn(),bright:V.bri,h:S.h,v:S.v,tally:S.tally[0],idt:m.k4?V.ident:id}]}
 return first().map((f,i)=>{const q=m.scope?scr[i]:{bri:m.hd?100:V.bri};return{src:f.src,disp:q.disp,set:q.set,bright:q.bri,contrast:q.con,sat:q.sat,tally:S.tally[i],idt:V.ident&&(!m.scope||V.adj==2||V.adj==i)}})};
const post=()=>{if(!W)return;const M=mon();document.querySelectorAll('canvas[data-c]').forEach(c=>SV_DRAW(c.getContext('2d'),c.width,c.height,M[+c.dataset.c]));parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{mon:M}}},'*')};
const draw=()=>{$('#say').textContent=say;document.querySelectorAll('[data-ty]').forEach(b=>b.setAttribute('aria-pressed',S.tally[+b.dataset.n]==b.dataset.ty));post()};
/* one screen at a time: load its settings when you choose it, keep them when you change them */
const sync=()=>{if(busy||!W)return;busy=true;const V=W.V;if(m.scope){const K=['sd','disp','set','bri','con','sat'],q=W.rowOf('set');
  if(V.adj!=adj){adj=V.adj;Object.assign(V,scr[adj==1?1:0]);q.o=SV_SETS(V.disp);W.go('adj')}
  else{const to=adj==2?[0,1]:[adj],o=SV_SETS(V.disp);if(o[0]!=q.o[0]){q.o=o;V.set=V.disp==2?1:0;W.go('disp')}to.forEach(i=>K.forEach(k=>scr[i][k]=V[k]))}}busy=false;draw()};
const MK={h:'horizontal',v:'vertical'};
const mark=a=>{const q=S[a],o=S[a=='h'?'v':'h'];o.edit=null;if(!q.on){q.on=1;q.edit=null;S.edit='';say=`The ${MK[a]} frame markers are on. Press the button again to move them.`}else if(q.edit==null&&!q.done){q.edit=0;S.edit=a;say='The first marker is highlighted. Move it with △ and ▽.'}else if(q.edit===0){q.edit=1;S.edit=a;say='The first position is confirmed and the second marker is highlighted. Move it with △ and ▽.'}else if(q.edit===1){q.edit=null;q.done=1;S.edit='';say='Both positions are confirmed. Press the button once more to turn the markers off.'}else{q.on=0;q.done=0;q.edit=null;S.edit='';say=`The ${MK[a]} frame markers are off.`}};
const press=a=>{if(!keys)return false;if(a=='pwr'){S.off=!S.off;say=S.off?'The monitor is off. Press the power button to turn it on.':'The monitor is on.';draw();return true}
 if(!SV_KEYS.some(([i])=>i==a))return false;if(S.off){say='The monitor is off. Press the power button first.';draw();return true}
 if(a=='input'){const I=inputs();S.inp=(S.inp+1)%I.length;const i=I[S.inp];say=i[1]==null?`Input: ${i[0]}. There is no video on it, so the screen is black.`:`Input: ${i[0]}. The real monitor briefly shows the video format at the top left.`}
 else if(a=='disp'){S.edit=S.edit=='disp'?'':'disp';S.h.edit=S.v.edit=null;say=S.edit?'Brightness: press △ or ▽ to change it. Press DISP again to close.':'The brightness setting is closed.'}
 else if(a=='hv'){S.hv=(S.hv+1)%3;say=['The picture is back to normal.','The real monitor now shows the horizontal ancillary data in the signal. The manual has no picture of it, so the screen here does not change.','The real monitor now shows the vertical ancillary data, such as closed captions. The manual has no picture of it, so the screen here does not change.'][S.hv]}
 else if(a=='blue'){S.blue^=1;say=S.blue?'Only the blue channel, as a black and white picture. Noise is easiest to see here.':'All colors are back.'}
 else if(a=='zoom'){S.zoom^=1;say=S.zoom?'Zoomed in, to check the focus.':'Back to the normal size.'}
 else if(a=='peak'){S.peak=(S.peak+1)%3;say=['Focus peaking is off.','Focus peaking is on. Sharp edges are green.','Second peaking strength.'][S.peak]}
 else if(m.k4&&(a=='lut1'||a=='lut2')){const i=+a[3];S.lut=S.lut==i?0:i;say=!S.lut?'The LUT is off.':W.V['f'+i]?`3D LUT ${i} is on. The colors change.`:`3D LUT ${i} is on, but no LUT file is loaded yet. Load one below, in the Monitor tab.`}
 else if(a=='lut1'||a=='lut2'){const i=a=='lut1'?0:1;W.V.lut=W.V.lut==i?2:i;say=W.V.lut==2?'The LUT is off.':W.V['f'+(i+1)]?`3D LUT ${i+1} is on. The colors change.`:`3D LUT ${i+1} is on, but no LUT file is loaded yet. Import one below, in the LUTS tab.`;busy=true;W.go('lut');busy=false}
 else if(a=='hmark'||a=='vmark')mark(a[0]);
 else{const u=a=='up'?1:-1;if(S.edit=='disp'){W.V.bri=Math.max(0,Math.min(100,W.V.bri+5*u));say=u>0?'The screen gets brighter.':'The screen gets darker.';busy=true;W.go('bri');busy=false}else if(S.edit){const q=S[S.edit],i=q.edit;q.at[i]=Math.max(.02,Math.min(.98,q.at[i]-(S.edit=='h'?.02:-.02)*u));say='The marker moves.'}else say='The arrows only work while you change something, such as the brightness or the frame markers.'}
 draw();return true};
const act=a=>{const t=/^tally(\d)([0-3])$/.exec(a);if(t&&+t[1]<(one?1:2)){const n=+t[1],v=+t[2];S.tally[n]=S.tally[n]==v?0:v;say=S.tally[n]?`${['','Red','Green','Blue'][v]} border${one?'':` on monitor ${n+1}`}. The switcher closes the contact between pin ${one?v:v+6*n} and ground.`:'The border is off.';draw();return true}return press(a)};
/* the front */
$('#front').innerHTML=keys?`<canvas data-c="0" width="960" height="540" role="img" aria-label="Screen of the monitor"></canvas><div class="keys">${SV_KEYS.map(([i,t])=>`<button data-k="${i}" class="${i}" aria-label="${{up:'Up arrow',down:'Down arrow',pwr:'Power'}[i]||t.replace('\n',' ')}">${i=='pwr'?'<svg viewBox="0 0 20 20" width="22" aria-hidden="true"><path d="M6 5a7 7 0 1 0 8 0M10 2v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':t.replace('\n','<br>')}</button>`).join('')}</div>`
 :m.hd?`<canvas data-c="0" width="960" height="540" role="img" aria-label="Screen of the monitor"></canvas>`:`<div class="duo">${[0,1].map(i=>`<figure><canvas data-c="${i}" width="800" height="450" role="img" aria-label="${i?'Right':'Left'} screen, monitor ${i+1}"></canvas><figcaption>${i?'Right':'Left'} screen (monitor ${i+1})</figcaption></figure>`).join('')}</div>`;
$('#front').className=keys?'g3':'du';
$('#tl').innerHTML='<b>Try tally</b>'+(one?[0]:[0,1]).map(n=>`<span>${one?'':`Monitor ${n+1} `}${['Red','Green','Blue'].map((c,i)=>`<button data-ty="${i+1}" data-n="${n}">${c}</button>`).join('')}</span>`).join('')+`<a href="${DOC}#page=${pg(33,29)}" target="_blank" rel="noopener">Manual page ${pg(33,29)}</a>`;
$('#hint').innerHTML=keys?`The picture is a test picture of our own. <a href="${DOC}#page=${pg(11,12)}" target="_blank" rel="noopener">Manual pages ${pg('11 and 12','12 to 14')}</a>`:m.hd?'The picture is a test picture of our own.':m.scope?`The scopes measure a test picture of our own. Choose what each screen shows below. <a href="${SV_DOC}#page=24" target="_blank" rel="noopener">Manual pages 23 to 29</a>`:'The pictures are test pictures of our own.';
const cfg=SV_WIN(m),rows=new Map(cfg.tabs.flatMap(t=>t.g.flatMap(g=>g.rows)).map(r=>[r.id,r]));
if(m.scope){Object.assign(rows.get('disp'),{d:1});Object.assign(rows.get('set'),{o:SV_SETS(1)})}
W=SETUP_WIN($('#B'),cfg,()=>sync());W.rowOf=i=>rows.get(i);
$('#B').addEventListener('click',e=>{const r=e.target.closest('[data-r]')?.dataset.r;if(r=='ident'&&g3){ident=Date.now()+15e3;setTimeout(draw,15100);draw()}if(r=='reset'){S=S0();if(m.scope)own().forEach((q,i)=>scr[i]=q);draw()}});
$('#A').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.dataset.k?press(b.dataset.k):act('tally'+b.dataset.n+b.dataset.ty)};
const go=g=>{if(g=='keys')return true;if(g=='tally'){$('#tl button').focus({preventScroll:true});return true}const ok=W.go(g.replace('setup:',''));draw();if(ok)$('#B').scrollIntoView({block:'nearest'});return ok};
addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',post);say=keys?'Press a button.':m.hd?'Try the tally borders. The settings are described below.':m.scope?'Choose a scope in the Display menu below.':'Change the brightness below, or try the tally borders.';sync();document.fonts?.ready.then(post);window.__sim={go,act,W,state:()=>({...S,mon:mon(),say})};
}
