/* Working copy of the on-screen camera menu of Panasonic PTZ cameras, driven by the device's menus.js.
   window.PTZ_MENU = { note, screens:{ id:{ t:title lines, mark:'*'|'#', lv:level, up:parent id, p:page, head:'[...]', items:[...] } }, series:[[ids]] }
   item: n, in(dent), hide:fn (line is absent when true) with reveal:fn(V), same:'screen|name' (shares its value), v(list or fn), d(efault or fn), what, opts, warn, p, if:[text, fn], to:screen, per:other item's name, lock:fn, do:action, info, row+col for two columns */
(()=>{
const M=window.PTZ_MENU,S=M.screens,$=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');
document.head.insertAdjacentHTML('beforeend',`<style>
*{box-sizing:border-box}body{margin:0;font:16px/1.4 Barlow,Arial,sans-serif;color:#eef2f2;background:#26282b;padding-bottom:10px}
#mon{position:relative;overflow:hidden;background:#20303a}#pic,#bars{position:absolute;inset:0;width:100%;height:100%}#bars{background:linear-gradient(90deg,#fff 0 12.5%,#ff0 0 25%,#0ff 0 37.5%,#0f0 0 50%,#f0f 0 62.5%,#f00 0 75%,#00f 0 87.5%,#000 0)}
#osd{position:relative;min-height:392px;display:flex;flex-direction:column;padding:14px 16px;font:500 15px/1.75 ui-monospace,Menlo,Consolas,monospace;color:#fff;text-shadow:0 0 3px #000,0 0 2px #000}.on#osd{background:#000a}
#osd h1{font:inherit;margin:0 0 6px;padding-left:1.4em}#osd .hd{text-align:right}
#osd button{all:unset;box-sizing:border-box;display:grid;grid-template-columns:1.4em minmax(0,1fr) auto;width:100%;cursor:pointer;min-height:26px;white-space:pre-wrap}#osd button>span:last-child{text-align:right;overflow-wrap:anywhere}
#osd button:focus-visible{outline:2px solid #ffe04a}#osd .ret{margin-top:auto}#osd .na{opacity:.5}#osd .two{display:grid;grid-template-columns:minmax(0,1.2fr) 1fr 1fr;padding-left:1.4em}#osd .two button{grid-template-columns:1.4em 1fr}
.fl{animation:f 1s steps(2) infinite}@keyframes f{50%{opacity:.2}}@media(prefers-reduced-motion:reduce){.fl{animation:none;text-decoration:underline}}
.k{display:flex;flex-wrap:wrap;gap:8px;padding:12px 10px 6px}.k button{font:600 15px Barlow,Arial,sans-serif;min-height:44px;min-width:48px;padding:8px 14px;border:1px solid #6b7779;border-radius:6px;background:#22292b;color:#eef2f2;cursor:pointer}
.k button:focus-visible{outline:3px solid #86d3d1;outline-offset:2px}.pg{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:4px 10px 10px;font-size:15px}.pg button{font:600 15px Barlow,Arial,sans-serif;min-width:40px;min-height:40px;border:1px solid #6b7779;border-radius:4px;background:none;color:inherit;cursor:pointer}.pg [aria-pressed=true]{background:#86d3d1;color:#111}#note{padding:0 10px 10px;margin:0;font-size:14px;opacity:.8}#say{padding:0 12px;margin:0;min-height:4.2em}#say b{display:block}[hidden]{display:none!important}</style>`);
document.body.innerHTML=`<div id="mon"><svg id="pic" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="640" height="400" fill="#7a5a48"/><rect y="250" width="640" height="150" fill="#3c3432"/><rect x="60" y="40" width="150" height="150" fill="#a9c8dc"/><rect x="430" y="60" width="140" height="190" fill="#4d6b52"/><path d="M445 90h110M445 130h110M445 170h110M445 210h110" stroke="#d9c188" stroke-width="16"/><ellipse cx="320" cy="400" rx="120" ry="130" fill="#2b4a7c"/><rect x="298" y="235" width="44" height="50" fill="#c58a68"/><ellipse cx="320" cy="200" rx="46" ry="58" fill="#d29a78"/><path d="M270 195c0-90 100-90 100 0-20-35-80-35-100 0z" fill="#32221a"/></svg><div id="bars" hidden></div><div id="osd" role="group" aria-label="Camera menu on the monitor"></div></div>
<div class="k" role="group" aria-label="Buttons of the remote control"><button data-a="menu">MENU</button><button data-a="up" aria-label="Up">▲</button><button data-a="down" aria-label="Down">▼</button><button data-a="left" aria-label="Left">◀</button><button data-a="right" aria-label="Right">▶</button><button data-a="ok" aria-label="Centre button">${M.key||"〇"}</button></div><div class="pg" hidden></div><p id="say" aria-live="polite"></p><p id="note"></p>`;
let on=false,scr='Top Menu',c=0,ed=null,dlg=null,msg='',back={};const V=new Map,byN={};
for(const id in S)for(const it of S[id].items){it.id=id+'|'+it.n;it.s=id;if(!it.head)byN[it.n]??=it}
const raw=it=>it.same?raw(S[it.same.split('|')[0]].items.find(x=>x.n==it.same.split('|')[1])):it.per&&get(it.per)!=null?it.id+'~'+get(it.per):S[it.s].scene&&it.n!='Scene'?it.id+'~'+(V.get('Camera|Scene')??M.scene0??'Scene1')+(it.per2||''):it.id;
const F=x=>typeof x=='function'?x(get):x,opts=it=>F(it.v)||[];
function get(n){const it=n.id?n:byN[n]&&!S[n.split('|')[0]]?byN[n]:n.includes('|')?S[n.split('|')[0]].items.find(x=>!x.head&&x.n==n.slice(n.indexOf('|')+1)):byN[n];if(!it)throw Error('no item '+n);
 if(it.info!=null)return F(it.info);if(it.fix){const f=it.fix(get);if(f!=null)return f}const o=opts(it);if(!o.length)return '';const v=V.get(raw(it)),d=F(it.d);return o.includes(v)?v:o.includes(d)?d:o[0]}
get.raw=n=>{const it=byN[n];return V.get(raw(it))??F(it.d)};/* the stored value, without checking it against the options */
const free=it=>!it.if||it.if[1](get),shown=it=>it.val&&free(it)?F(it.val):it.to||it.do||it.head?'':free(it)||F(it.keep)?get(it):M.dash||'----';
const list=()=>[...S[scr].items.filter(x=>!x.hide?.(get)),...(scr=='Top Menu'?[]:[{n:'Return',ret:1}])];
const ser=()=>M.series.find(a=>a.includes(scr))||[scr];
function draw(){const L=list(),q=L[c],s=S[scr],m=(s.mark||'#').repeat(s.lv||1);
 const pl=s=>parseFloat(String(s).replace('−','-').replace('+',''))||0;let br=1;if(!M.look){br+=pl(get('Picture Level'))/90;if(get('Gain')!='Auto')br*=1+pl(get('Gain'))/24;if(get('Shutter Mode')=='Step')br*=.8;if(byN['ND Filter']&&!['Through','Auto'].includes(get('ND Filter'))&&get('Iris Mode')!='Auto')br*=.6}
 const look=M.look?.(get),ch=get('Chroma Level'),k=byN['White Balance Mode']&&get('White Balance Mode')=='VAR'?Math.log2(pl(get(M.ct||'Picture 1/6|Color Temperature'))/5600):0;
 $('#pic').style.filter=look?look.css:`brightness(${Math.max(.15,Math.min(3,br))}) saturate(${byN['Day/Night']&&get('Day/Night')=='Night'||ch=='Off'?0:1+pl(ch)/100})${k?` sepia(${Math.min(.5,Math.abs(k)*.3)}) hue-rotate(${k<0?170:0}deg)`:''}`;
 $('#bars').hidden=look?!look.bars:!byN.Bar||get('Bar')!='Colorbar'||get('Color Bar Type')!='Type2';const O=$('#osd');O.className=on?'on':'';
 const line=(it,i,two)=>{const cur=i==c&&!dlg,v=ed!=null&&cur?ed:it.ret?'':shown(it);return `<button data-i="${i}" class="${it.ret?'ret':free(it)?'':'na'}" tabindex="${cur?0:-1}"><span>${cur?'⇨':''}</span>${two?'':`<span>${' '.repeat(+it.in||0)}${esc(it.n)}</span>`}<span${it.below?' style="grid-column:2/4"':''} class="${ed!=null&&cur?'fl':''}">${esc(v)}</span></button>`};
 let h='';if(on&&dlg)h=`<h1>${dlg.m||'###'} ${esc(dlg.t)} ${dlg.m||'###'}</h1><p>${dlg.x.map(esc).join('<br>')}</p>${dlg.o.map((o,i)=>`<button data-d="${i}"><span>${i==dlg.c?'⇨':''}</span><span>${esc(o)}</span><span></span></button>`).join('')}`;
 else if(on){h=`<h1>${m} ${esc(scr)} ${m}</h1>${s.head?`<div class="hd">${esc(s.head)}</div>`:''}`;
  if(L.some(x=>x.row)){const [A,B]=M.two||['Saturation','Phase'];L.forEach((it,i)=>{if(!it.row&&!it.ret)h+=line(it,i)});h+=`<div class="two"><span></span><span style="text-align:right">${A}</span><span style="text-align:right">${B}</span>`;L.forEach((it,i)=>{if(!it.row)return;if(!it.col)h+=`<span>${esc(it.row)}</span>`;h+=line(it,i,1)});h+='</div>'+line(L.at(-1),L.length-1)}else{h+=L.map((it,i)=>line(it,i)).join('')}}
 $('#note').textContent=PTZ_MENU.note||'';const P=ser(),G=$('.pg');G.hidden=!on||!!dlg||P.length<2;G.innerHTML='<span>Go to page (shortcut of this guide):</span>'+P.map((x,i)=>`<button data-p="${esc(x)}" aria-pressed="${x==scr}" aria-label="${esc(x)}">${i+1}</button>`).join('');
 const f=O.contains(document.activeElement);O.innerHTML=h;if(f)O.querySelector('[tabindex="0"]')?.focus();
 $('#say').innerHTML=msg?esc(msg):!on?'The menu is closed. Press MENU to open it.'+(M.noRemote?'':' On the wireless remote control you hold it for 2 seconds.'):dlg?`Choose with the arrows and confirm with ${M.key||'〇'}.`:ed!=null?`The value blinks. Change it with the arrows and press ${M.key||'〇'} to confirm, or press MENU to cancel.`:q.ret?'<b>Return</b>Goes back to the previous level.':`<b>${esc(q.n)}</b>${esc(q.what)}${free(q)?'':` <em>Not active now: ${esc(q.if[0])}</em>`}`;msg='';
 parent.postMessage({sim:{h:document.documentElement.offsetHeight+4,state:{on,scr,row:c,tally:0}}},'*')}
function open(id,at=0){scr=id;c=Math.max(0,at);ed=null}
const first=id=>S[id].ret?S[id].items.length:0;
function done(it,v){V.set(raw(it),v);it.after?.(V,get)}
function ok(){const it=list()[c];if(dlg){const d=dlg;dlg=null;d.f(d.c);return}
 if(it.ret){const u=S[scr].up,p=ser();open(u);c=Math.max(0,list().findIndex(x=>p.includes(x.to)));return}
 if(it.to){open(it.to,first(it.to));return}
 if(!free(it)){msg=it.if[0];return}
 if(it.head)return;
 if(it.do){it.do({get,V,S,ask:d=>dlg={c:0,...d},say:t=>msg=t});return}
 if(it.info!=null||it.fix?.(get)!=null){msg=it.info!=null?'This line only shows information.':it.fixNote||'This value is fixed here.';return}
 if(ed==null){if(opts(it).length<2){msg='There is only one choice here: '+get(it)+'.';return}ed=get(it);return}
 const v=ed;ed=null;if(it.ask&&v!=get(it)){const x=it.ask(v);dlg={c:0,...x,f:i=>{if(i==1){if(x.then){dlg={c:0,...x.then,f:j=>{if(j==1)done(it,v)}}}else{done(it,v);msg=x.done||''}}}}}else done(it,v)}
function act(a){const L=list(),it=L[c];
 if(a=='menu'){if(ed!=null)ed=null;else if(dlg)dlg=null;else{on=!on;open('Top Menu')}}
 else if(!on){}
 else if(a=='ok')ok();
 else{const d=a=='up'||a=='left'?-1:1;
  if(dlg)dlg.c=(dlg.c+d+dlg.o.length)%dlg.o.length;
  else if(ed!=null){const o=opts(it),u=a=='up'||a=='right'?1:-1;ed=o[Math.max(0,Math.min(o.length-1,o.indexOf(ed)+(o.length>12?u:d)))]}
  else{const n=c+d;c=Math.max(0,Math.min(L.length-1,n))}}
 draw()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.a)return act(d.a);if(d.p){open(d.p,first(d.p));return draw()}if(d.d){dlg.c=+d.d;ok()}else if(d.i){if(+d.i!=c){ed=null;c=+d.i;if(!list()[c].to&&!list()[c].ret)return draw()}ok()}draw()});
document.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Escape:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go){const j=g.go.indexOf('|'),s=g.go.slice(0,j),n=g.go.slice(j+1);if(!S[s])return;on=true;dlg=null;const x=S[s].items.find(x=>!x.head&&x.n==n);if(x?.hide?.(get))x.reveal?.(V);open(s);c=Math.max(0,list().indexOf(x));draw()}});
/* keep an arrow pressed to repeat it */
let rep;const stop=()=>clearInterval(rep);document.addEventListener('pointerdown',e=>{const a=e.target.closest('[data-a]')?.dataset.a;stop();if(a&&a!='menu'&&a!='ok')rep=setTimeout(()=>{rep=setInterval(()=>act(a),50)},450)});for(const t of ['pointerup','pointercancel','pointerleave','blur'])addEventListener(t,stop);
window.__osd={get,open:id=>{on=true;open(id);draw()},act,S};
addEventListener('resize',draw);document.fonts?.ready.then(draw);act('menu');
})();
