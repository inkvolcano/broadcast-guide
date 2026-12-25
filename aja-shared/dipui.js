/* Working copy for small AJA units that are set with DIP switches and jumpers.
   DIPUI({menus, nums:[switch numbers from top], dip:[0 left|1 right], jump:[{n,what}], lab():html, more():html, res():[texts], flow():html, state():{}, pick(k,v), init, tasks:[[name,[[step,done()]],prepare]], note, tell(i):text})
   S.dip switches from top, S.j jumpers (1 in place). Acts: dip:<number>:<0|1>, jump:<number>:<0|1>, <k>:<v> goes to pick. */
const DIPUI=C=>{
try{const t=parent.document.documentElement.dataset.theme;if(t)document.documentElement.dataset.theme=t}catch(e){}
const $=q=>document.querySelector(q),S=C.S,ini=JSON.stringify(S),N=C.nums;let msg=[],mark='',tk=-1,lh=0;
const mk=()=>{if(mark)(document.querySelector(`[data-g~="${mark}"]`))?.classList.add('mk')};
const jp=()=>C.jump?`<h3>Jumpers inside the case</h3><div class="two">${C.jump.map((j,i)=>`<button class="jb" data-j="${i}" data-f="j${i}" data-g="jump/${i+1}" role="switch" aria-checked="${!!S.j[i]}"><svg viewBox="0 0 44 26" aria-hidden="true"><rect x="2" y="2" width="40" height="22" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/>${S.j[i]?'<rect x="6" y="6" width="32" height="14" rx="2" fill="currentColor" opacity=".35"/>':''}<circle cx="14" cy="13" r="4" fill="currentColor"/><circle cx="30" cy="13" r="4" fill="currentColor"/></svg><span><b>Jumper ${i+1}: ${S.j[i]?'in place':'removed'}</b>${j(S.j[i])}</span></button>`).join('')}</div>`:'';
function draw(){const key=document.activeElement?.dataset?.f;
 $('#top').innerHTML=(N.length?`<h3>DIP switches on the back of the unit</h3><div id="dip"><div class="sw" style="grid-template-rows:repeat(${N.length},${N.length>4?40:46}px)">${N.map((n,i)=>`<button data-d="${i}" data-f="d${i}" data-g="dip/${n}" role="switch" aria-checked="${!!S.dip[i]}" aria-label="Switch ${n}: ${S.dip[i]?'right':'left'}"><span class="kn ${S.dip[i]?'r':''}"><i></i></span>${n}</button>`).join('')}</div>${C.lab()}</div>`:'')+(C.more?.()||'')+jp();
 $('#say').innerHTML=(msg.length?msg:C.res()).map(m=>`<p>${m}</p>`).join('');$('#flow').innerHTML=C.flow();
 const t=C.tasks[tk];if(!t)$('#steps').innerHTML='';else{let d=0;for(const [,f] of t[1]){if(f())d++;else break}$('#steps').innerHTML=t[1].map(([x],i)=>`<li class="${i<d?'done':i==d?'now':''}">${x}</li>`).join('')+(d==t[1].length?'<li class="done"><b>Done.</b></li>':'')}
 if(key)$(`[data-f="${key}"]`)?.focus({preventScroll:true});mk();parent.postMessage({sim:{state:{...C.state(),dip:S.dip}}},'*');size()}
function size(){const h=Math.ceil($('#w').getBoundingClientRect().height)+30;if(Math.abs(h-lh)>1){lh=h;parent.postMessage({sim:{h}},'*')}}
const flip=(i,x)=>{S.dip[i]=x??+!S.dip[i];msg=[C.tell(i),...C.res()]},jump=(i,x)=>{S.j[i]=x??+!S.j[i];msg=[`Jumper ${i+1} is ${S.j[i]?'in place':'removed'}. ${C.jump[i](S.j[i])}`,...C.res()]};
function act(a){mark='';const p=a.indexOf(':'),k=a.slice(0,p),v=a.slice(p+1);if(k=='dip'){const [n,x]=v.split(':');flip(N.indexOf(+n),+x)}else if(k=='jump'){const [n,x]=v.split(':');jump(n-1,+x)}else{msg=[];C.pick(k,v)}}
document.addEventListener('click',e=>{const d=e.target.closest('[data-d]'),j=e.target.closest('[data-j]'),a=e.target.closest('[data-a]');if(!d&&!j&&!a)return;mark='';if(d)flip(+d.dataset.d);else if(j)jump(+j.dataset.j);else act(a.dataset.a);draw()});
document.addEventListener('change',e=>{const s=e.target;if(s.dataset.s){act(s.dataset.s+':'+s.value);draw()}else if(s.id=='task'){tk=+s.value;msg=[];mark='';if(tk>=0){Object.assign(S,JSON.parse(ini));C.tasks[tk][2]?.()}draw()}});
function go(x){mark=x;C.go?.(x);const i=C.menus.flatMap(m=>m.items).find(i=>i.go==x);msg=i?[`${i.n}. ${i.what}`,i.opts+'.']:[];draw()}
addEventListener('message',e=>{const m=e.data?.guide;if(!m)return;if(m.go!=null)go(m.go);if(m.act!=null){act(m.act);draw()}});
$('#note').textContent=C.note;$('#task').innerHTML='<option value="-1">Choose a task</option>'+C.tasks.map((t,i)=>`<option value="${i}">${t[0]}</option>`).join('');
addEventListener('resize',size);new ResizeObserver(size).observe($('#w'));window.HU={S,act,go,draw,T:C.tasks,C};draw()};
const DIPSEL=(k,cur,L)=>`<select class="pick" data-s="${k}" data-f="${k}">${L.map(([v,n])=>`<option value="${v}" ${v==cur?'selected':''}>${n}</option>`).join('')}</select>`;
