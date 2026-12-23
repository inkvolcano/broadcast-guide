/* Working menu of the JVC KY-PZ510. Steps: manual B5A-4262-00 pages 19, 20, 42 to 50 and firmware notes B5A-4617-01 pages 11 and 12.
   Only the main menu (notes, page 11) and Setup (notes, page 12) are pictured by JVC, so only those two are drawn as a screen. */
{
const $=i=>document.getElementById(i),MAN='https://manuals.jvckenwood.com/download/files/B5A-4262-00.pdf#page=',FWP='https://manuals.jvckenwood.com/download/files/B5A-4617-01.pdf#page=';
const link=p=>typeof p=='number'?`<a href="${MAN+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`:`<a href="${FWP+parseInt(p)}" target="_blank" rel="noopener">Page ${p}</a>`;
const T=OSD.map(t=>({n:t.n,p:t.p,s:t.s.map(i=>{const o=i.o.split('|'),d=o.findIndex(x=>x[0]=='*');return {...i,o:o.map(x=>x.replace('*','')),v:d,d,ok:d,t:t.n}})}));
const all=T.flatMap(t=>t.s),it=(t,n)=>all.find(i=>i.t==t&&i.n==n),val=i=>i.o[i.v];
let open=false,pg=-1,cur=0,msg='',arm='',m0=0;const pt={pan:0,tilt:0},store={};
const off=i=>i.when&&!i.when.slice(1).includes(val(T.find(t=>t.n==i.t).s.find(x=>x.n==i.when[0])));
const fmtOk=(i,v)=>!(i.n=='Format'&&((val(it('Video Setup','Output'))=='SDI'&&/^3840/.test(v))||(val(it('Video Setup','DVI Mode'))=='DVI'&&/3840x2160\/(60|59|50)/.test(v))));
const undo=()=>{for(const i of all)if(i.b&&i.v!=i.ok){i.v=i.ok;msg=`${i.n} went back to ${val(i)}, because HOME was not pressed.`}};
const tracking=()=>val(it('Tracking Config','Tracking'))=='on';
function step(i,d){if(off(i)){msg='Not available now. '+whenT(i);return}if(i.r){msg='The manual gives the range '+i.r+' but not the size of a step, so the value stays at the factory setting here.';return}const n=i.o.length;let v=i.v;do v=(v+d+n)%n;while(!fmtOk(i,i.o[v]));i.v=v;if(!i.b)i.ok=v;else msg='Press HOME to confirm.';if(i.n=='Tracking'&&v)msg='During auto-tracking the menu, pan, tilt, zoom and presets are blocked (manual, page 50).'}
const whenT=i=>`Only when ${i.when[0]} is ${i.when.slice(1).join(' or ')}.`;
function confirm(i){if(i.n=='Restore?'){if(val(i)=='Yes'){for(const x of all)if(x.n!='Language')x.v=x.ok=x.d;for(const k in store)delete store[k];msg='The settings are back at the factory values and the presets are erased. The language stays.'}else msg='No is selected, so nothing changes.';return}
 if(i.n=='P/T Limit Reset'){msg=val(i)=='Yes'?'On the camera this resets only the menu settings. It is explained here, not acted out.':'No is selected, so nothing changes.';i.v=i.ok=i.d;return}
 if(i.n=='WB Mode'&&val(i)=='OnePush'){msg='The camera now sets white balance for the light on the subject.';return}
 if(i.b){if(i.v==i.ok)msg='Nothing was changed.';else{i.ok=i.v;msg='Confirmed. The camera restarts with this setting.'}}}
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
function act(a){msg='';const P=pg>=0?T[pg].s:T;
 if(/^n\d$/.test(a)){const n=a[1];if(open)msg='Close the menu to use presets.';else if(arm=='preset'){if(n=='0')msg='PRESET works with the numbers 1 to 9.';else{store[n]={...pt};msg='The position is stored under '+n+'.'}}else if(arm=='reset'){delete store[n];msg='Preset '+n+' is erased.'}else if(tracking())msg='Presets are blocked during auto-tracking.';else if(store[n]){Object.assign(pt,store[n]);msg='The camera moves to preset '+n+'.'}else msg='Nothing is stored under '+n+', so the camera does not move.';arm='';draw();return}
 if(a=='preset'||a=='reset'){arm=open?'':a;if(open)msg='Close the menu to use presets.';else msg=a=='preset'?'Now press a number to store this position.':'Now press a number to erase that preset.';draw();return}arm='';
 if(a=='f3'){open=false;pg=-1;const i=it('Tracking Config','Tracking');i.v=i.ok=1;msg='Auto-tracking starts.'}
 else if(a=='f4'){const i=it('Tracking Config','Tracking');i.v=i.ok=0;msg='Auto-tracking stops.'}
 else if(a=='ptrst'){if(!open){pt.pan=pt.tilt=0;msg='Pan and tilt go back to their start position.'}}
 else if(a=='close'){undo();open=false;pg=-1}
 else if(a=='menu'){if(!open&&tracking())msg='The menu cannot be shown during auto-tracking. Press F4 first.';else if(!open){open=true;pg=-1;cur=0}else if(pg>=0){undo();cur=pg;pg=-1}else open=false}
 else if(a=='return'){if(open){if(pg>=0){undo();cur=pg;pg=-1}else open=false}}
 else if(!open){if(tracking()&&a!='home')msg='Pan and tilt are blocked during auto-tracking.';else if(a=='home'){if(tracking())msg='During tracking, HOME confirms the person to follow.';else{pt.pan=pt.tilt=0;msg='The camera faces the front.'}}else if(a=='left'||a=='right'){const d=(a=='right'?1:-1)*(val(it('P/T/Z','L/R Set'))=='REV'?-1:1);pt.pan=lim(pt.pan+d*15,-162.5,162.5)}else if(a=='up'||a=='down')pt.tilt=lim(pt.tilt+(a=='up'?10:-10),-30,90)}
 else if(a=='up'||a=='down'){undo();const n=P.length,d=a=='down'?1:-1;cur=(cur+d+n)%n}
 else if(pg<0){if(a=='home'){pg=cur;cur=0}}
 else if(a=='home')confirm(P[cur]);else if(a=='left'||a=='right')step(P[cur],a=='right'?1:-1);
 draw()}
function go(path){const [t,n]=path.split('>');msg='';undo();const i=T.findIndex(x=>x.n==t);if(i<0)return;open=true;pg=i;cur=Math.max(0,T[i].s.findIndex(x=>x.n==n));draw()}
function draw(){const S=$('scr');let h;
 if(!open)h=`<div class="idle"><b>The menu is closed</b><p>Press MENU to open it. The arrows now turn the camera on the 3D model, and HOME makes it face the front.</p></div>`;
 else if(pg<0)h=`<div class="osd"><div class="t">MENU</div><div class="main">${T.map((t,i)=>`<button class="r" data-r="${i}"><span>${i==cur?'▶':''}</span><span>${t.n}</span></button>`).join('')}</div><div class="f">[Home] Enter<br>[Menu] Exit</div></div>`;
 else if(T[pg].n=='Setup')h=`<div class="osd"><div class="t">SETUP</div>${T[pg].s.map((x,i)=>`<button class="r" data-r="${i}"><span>${i==cur?'▶':''}</span><span>${x.n}</span><span>${val(x)}</span></button>`).join('')}<div class="f">▲▼ Select Item<br>◀▶ Change Value<br>[Home] Enter<br>[Menu] Back</div></div>`;
 else h=`<div class="pl"><h3>${T[pg].n}</h3><p>Plain list. JVC does not show a picture of this page, so its look is not copied. The names, order and values are from the manual.</p>${T[pg].s.map((x,i)=>`<button class="r ${i==cur?'on':''} ${off(x)?'off':''}" data-r="${i}"><span>${x.n}</span><span>${val(x)}</span></button>`).join('')}</div>`;
 S.innerHTML=h;
 const i=open&&(pg<0?T[cur]:T[pg].s[cur]);let t=msg?`<p><mark>${msg}</mark></p>`:'';
 if(!open)t+=`<b>Remote control</b><p>These are buttons of the infrared remote. The manual gives the pan and tilt range (162.5° each way, 30° down to 90° up) but not how far one press moves; the step here is our own.</p><p>${link(19)}</p>`;
 else if(pg<0)t+=`<b>${i.n}</b><p>${i.s.map(x=>x.n).join(', ')}</p><p>${link(i.p)}</p>`;
 else t+=`<b>${T[pg].n} › ${i.n}</b><p>${i.what}</p>${off(i)?`<p>${whenT(i)}</p>`:''}${i.w?`<p>${i.w}</p>`:''}<p>Factory setting: ${i.o[i.d]}</p><p>${link(i.p)}</p>`;
 $('tip').innerHTML=t;$('ps').setAttribute('aria-pressed',arm=='preset');$('rs').setAttribute('aria-pressed',arm=='reset');post()}
const post=()=>parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{ptz:{...pt}}}},'*');
$('num').innerHTML=[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="k" data-a="n${n}">${n}</button>`).join('');
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r){const n=+r.dataset.r;if(pg<0){cur=n;act('home')}else if(n!=cur){msg='';undo();cur=n;draw()}$('scr').focus({preventScroll:true});return}const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
$('scr').addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'home',Escape:'return',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',post);document.fonts?.ready.then(post);
draw();window.__sim={act,go,all,off,get s(){return {open,pg,cur,msg,pt}}};
}
