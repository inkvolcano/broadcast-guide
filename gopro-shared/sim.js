/* Touch screen copy for a GoPro page. Each device gives its own texts, screens and touch areas:
   Sim({ state, draw(ctx,w,h,S), ratio, zones(S), text(S), gestures(S), swipe(d), act(a), goto(a), url(page), note, buttons })
   A text is [title, text, pages, list]. A zone is [x, y, w, h, label, action], as fractions of the screen. */
const Sim=o=>{const S=o.state,$=s=>document.querySelector(s);document.body.innerHTML=`<div id="s" style="aspect-ratio:${o.ratio}"><canvas width="960" height="${Math.round(960/o.ratio)}" aria-hidden="true"></canvas><div id="hz"></div></div><div class="k c" role="group" aria-label="Camera buttons">${o.buttons.map(([a,n])=>`<button data-a="${a}">${n}</button>`).join('')}</div><div class="k" role="group" aria-label="Touch gestures" id="ge"></div><div id="x" aria-live="polite"></div><small>${o.note}</small>`;
 const C=$('canvas');let say=null,Z=[],p0=null,moved=0,hold=0;
 const post=()=>parent!=window&&parent.postMessage({sim:{h:Math.ceil(document.body.getBoundingClientRect().height)+4,state:JSON.parse(JSON.stringify(S))}},'*');
 const draw=()=>{o.draw(C.getContext('2d'),C.width,C.height,S);Z=o.zones(S);$('#hz').innerHTML=Z.map((q,i)=>`<button data-z="${i}" aria-label="${q[4]}" title="${q[4]}" style="left:${q[0]*100}%;top:${q[1]*100}%;width:${q[2]*100}%;height:${q[3]*100}%"></button>`).join('');
  const t=say||o.text(S);$('#x').innerHTML=t?`<h3>${t[0]}</h3><p>${t[1]}</p>${t[3]?`<ul>${t[3].map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<p>Manual: ${t[2].map(p=>`<a href="${o.url(p)}" target="_blank" rel="noopener">page ${p}</a>`).join(', ')}</p>`:'';
  $('#ge').innerHTML=o.gestures(S).map(([k,n])=>`<button data-a="do:${k}">${n}</button>`).join('');post()};
 const act=a=>a.startsWith('do:')?o.swipe(a.slice(3)):['shutter','mode','hold','off','power'].includes(a)||o.acts?.includes(a)?o.act(a):o.goto(a);
 const api={S,draw,act,get zones(){return Z},get said(){return say},go(scr,x={}){Object.assign(S,{scr},x);say=null;draw()},none(t,k,x={}){Object.assign(S,x,{scr:'none',nk:k,note:t});say=null;draw()},tell(t){say=t;draw()}};
 addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(moved){moved=0;return}const f=document.activeElement?.dataset?.a;if(b.dataset.a)act(b.dataset.a);else if(b.dataset.z)Z[b.dataset.z]?.[5]();if(f)$(`[data-a="${f}"]`)?.focus()});
 $('#s').addEventListener('pointerdown',e=>{p0=[e.clientX,e.clientY];moved=0;clearTimeout(hold);hold=setTimeout(()=>{if(p0){moved=1;o.swipe('press')}},650)});
 addEventListener('pointerup',e=>{clearTimeout(hold);if(!p0)return;const x=e.clientX-p0[0],y=e.clientY-p0[1];p0=null;if(Math.max(Math.abs(x),Math.abs(y))<30)return;moved=1;setTimeout(()=>moved=0,50);o.swipe(Math.abs(x)>Math.abs(y)?(x<0?'left':'right'):(y<0?'up':'down'),1)});
 addEventListener('pointermove',e=>{if(p0&&Math.hypot(e.clientX-p0[0],e.clientY-p0[1])>12)clearTimeout(hold)});
 addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);else if(g.go)o.goto(g.go)});
 /* follow the light or dark choice of the page around it */
 try{const r=parent.document.documentElement,f=()=>{r.dataset.theme?document.documentElement.dataset.theme=r.dataset.theme:delete document.documentElement.dataset.theme};if(parent!=window){f();new MutationObserver(f).observe(r,{attributes:true,attributeFilter:['data-theme']})}}catch(e){}
 new ResizeObserver(post).observe(document.body);document.fonts?.load?.('700 20px Barlow').then(draw);setTimeout(draw);return window.SIM=api};
