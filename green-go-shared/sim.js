/* Shared practice screen for the Green-GO guides.
   GGSim({url, devs:{id:{w,h,label,key,S,draw(ctx,w,h,S),hits(S)=>[[x,y,w,h,act,label]],keys(S)=>html,act(a,S),say(S)=>[title,text,page],note,color}}}) ; the device comes from ?dev=id */
window.GGSim=o=>{
 try{const P=parent.document.documentElement,f=()=>{const t=P.dataset.theme;t?document.documentElement.dataset.theme=t:delete document.documentElement.dataset.theme};if(P!==document.documentElement){f();new MutationObserver(f).observe(P,{attributes:true,attributeFilter:['data-theme']})}}catch(e){}
 const $=s=>document.querySelector(s),H=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),id=/[?&]dev=(\w+)/.exec(location.search)?.[1],d=o.devs[id]||Object.values(o.devs)[0],S=d.S;
 document.body.innerHTML=`<div id="w"><div id="dev"><div id="lw"><canvas id="c" width="${d.w}" height="${d.h}" role="img"></canvas><div id="hits"></div></div><div id="keys"></div></div><div id="say" aria-live="polite"></div><p id="note"></p></div>`;
 if(d.color)$('#dev').style.background=d.color;if(d.max)$('#lw').style.maxWidth=d.max+'px';const cv=$('#c');cv.setAttribute('aria-label',d.label);
 let last={};const post=()=>{try{parent.postMessage({sim:{h:Math.ceil($('#w').getBoundingClientRect().height)+30,state:{[d.key]:JSON.parse(JSON.stringify(S))}}},'*')}catch(e){}};
 const put=(e,h)=>{if(last[e]!==h){const a=document.activeElement?.dataset?.a;last[e]=h;$(e).innerHTML=h;if(a)[...document.querySelectorAll(e+' [data-a]')].find(b=>b.dataset.a==a)?.focus({preventScroll:true})}};
 const draw=()=>{const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);d.draw(g,d.w,d.h,S);
  put('#hits',(d.hits?.(S)||[]).map(([x,y,w,h,a,l])=>`<button data-a="${H(a)}" aria-label="${H(l)}" style="left:${x/d.w*100}%;top:${y/d.h*100}%;width:${w/d.w*100}%;height:${h/d.h*100}%"></button>`).join(''));put('#keys',d.keys(S));
  const [t,x,p]=d.say(S);put('#say',`<b>${H(t)}</b>${H(x)}${p?` <a href="${H(d.url+'#'+p)}" target="_blank" rel="noopener">Manual: ${H(GGSec(p))}</a>`:''}`);put('#note',H(d.note||''));post()};
 const act=a=>{d.act(a,S);draw()};
 addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
 addEventListener('keydown',e=>{const m={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(m&&d.arrows){e.preventDefault();act(m)}});
 addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)act(g.act);if(g.go){d.go?.(g.go,S);draw()}});
 new ResizeObserver(post).observe($('#w'));draw();document.fonts?.ready.then(draw);window.__sim={S,act,draw,d,go:g=>{d.go?.(g,S);draw()}}};

window.GGSec=p=>{const s=String(p).replace(/^.*#/,'').replace(/_\d+$/,'').replace(/-/g,' ');return (s.charAt(0).toUpperCase()+s.slice(1)).replace(/^Ui\b/,'UI').replace(/^Id$/,'ID').replace(/^Ip\b/,'IP').replace(/^(Gpio|Dect|Led|Tx|Udp)\b/,m=>m.toUpperCase())};
