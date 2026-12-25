/* Shared page for the working displays of the Sennheiser guides: the display, the keys and what each step does.
   SennSim({w,h,px,keys:[[label,act,spoken name,class]],dev}) where dev has: act(a), go(path), draw(ctx,scale), info() => {t,x,p,none,more}, state(). */
function SennSim(o){
 const H=t=>String(t??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),dev=o.dev;
 document.head.insertAdjacentHTML('beforeend',`<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0e1414);--ink:light-dark(#0f1717,#eef4f3);--mut:light-dark(#4b5a5a,#a9b9b8);--soft:light-dark(#e6f4f3,#172626)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;padding:14px;background:var(--bg);color:var(--ink);font:16px/1.45 Barlow,system-ui,sans-serif}
#w{display:grid;gap:12px}#dev{background:#3d3f40;border:3px solid #d9dadb;border-radius:12px;padding:14px;display:grid;gap:14px}
#lw{position:relative;margin:auto;width:100%;max-width:${o.max||620}px}canvas{display:block;width:100%;height:auto;border-radius:3px}
#nd{position:absolute;inset:0;display:grid;place-content:center;text-align:center;color:${o.dark===false?'#111':'#e6ecee'};font-size:15px;line-height:1.3;padding:8px}#nd:empty{display:none}
#ks{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
button{font:600 15px/1.15 Barlow,system-ui,sans-serif;min-height:46px;min-width:46px;border:0;border-radius:8px;cursor:pointer;touch-action:manipulation;padding:6px 12px;color:#f1f3f4;background:#1b1c1d}
button.r{color:#ff8d8d}button:active{transform:translateY(1px)}:focus-visible{outline:3px solid #ffb3b6;outline-offset:2px}
.led{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:7px;vertical-align:-1px;background:#77797a}.led.bl{animation:b 1s steps(2) infinite}@keyframes b{50%{opacity:.15}}@media(prefers-reduced-motion:reduce){.led.bl{animation:none;outline:2px dashed #fff}}
#say{background:var(--soft);border-radius:4px;padding:10px 12px;min-height:96px}#say h2{font:600 19px/1.2 "Barlow Semi Condensed",sans-serif;margin:0 0 4px}#say p{margin:0 0 6px}#say ul{margin:0;padding-left:20px}small{color:var(--mut);font-size:13px}
</style>`);
 try{const P=parent.document.documentElement,f=()=>{const t=P.dataset.theme;t?document.documentElement.dataset.theme=t:delete document.documentElement.dataset.theme};if(P!==document.documentElement){f();new MutationObserver(f).observe(P,{attributes:true,attributeFilter:['data-theme']})}}catch(e){}
 document.body.innerHTML=`<div id="w"><div id="dev"><div id="lw"><canvas id="c" width="${o.px||o.w*2}" height="${Math.round((o.px||o.w*2)*o.h/o.w)}" role="img"></canvas><div id="nd"></div></div><div id="ks">${o.keys.map(k=>`<button data-a="${H(k[1])}" aria-label="${H(k[2]||k[0])}"${k[3]?` class="${k[3]}"`:''}>${k[4]?`<i class="led" data-l="${k[4]}"></i>`:''}${H(k[0])}</button>`).join('')}</div></div><div id="say" aria-live="polite"></div><small id="src"></small></div>`;
 const $=s=>document.querySelector(s),cv=$('#c'),g=cv.getContext('2d');
 function draw(){const i=dev.info();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);dev.draw(g,cv.width/o.w,dev.state());
  $('#nd').textContent=i.none?(typeof i.none=='string'?i.none:'The manual does not show this screen.'):'';cv.setAttribute('aria-label','Display: '+(i.none?'not shown in the manual':i.a||i.t));
  $('#say').innerHTML=`<h2>${H(i.t)}</h2>${[].concat(i.x||[]).map(x=>`<p>${H(x)}</p>`).join('')}${i.more?`<ul>${i.more.map(x=>`<li>${H(x)}</li>`).join('')}</ul>`:''}${i.btn?i.btn.map(b=>`<button data-a="${H(b[1])}">${H(b[0])}</button> `).join(''):''}`;
  $('#src').textContent=i.p?`Page ${[].concat(i.p).join(', ')} of the manual (PDF page).`+(o.note?' '+o.note:''):'';
  const s=dev.state();document.querySelectorAll('[data-l]').forEach(e=>{const v=s.led?.[e.dataset.l]||'';e.style.background=({green:'#35d04f',yellow:'#ffd02e',red:'#ff3b30',blue:'#3f8cff'})[v.split('!')[0]]||'';e.classList.toggle('bl',v.includes('!'))});
  parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+30,state:s}},'*')}
 dev.redraw=draw;
 document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){dev.act(b.dataset.a);draw()}});
 document.addEventListener('keydown',e=>{const a=o.map?.[e.key];if(a&&e.target.tagName!='BUTTON'){e.preventDefault();dev.act(a);draw()}});
 addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)dev.go(m.go);else dev.act(m.act);draw()});
 addEventListener('resize',draw);draw();if(document.fonts)Promise.all([400,500,700].map(w=>w+' 40px Barlow').concat(o.fonts||[]).map(f=>document.fonts.load(f))).then(draw,draw);window.__sim=dev}
