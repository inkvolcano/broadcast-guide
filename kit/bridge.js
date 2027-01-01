/* Runs inside every guide when it is shown in the site. The build adds it after kit.js and ask.js; guides never load it themselves.
   Address of the frame: index.html#~<model>~<target>~<light or dark>. A target is a control id, menu:<tab>|<item>, task:<name>, quirk:<id> or fix:<id>. */
(()=>{
const kitGuide=window.Guide,[,model,target,shade]=decodeURIComponent(location.hash).split('~'),tell=m=>parent!==window&&parent.postMessage({site:m},'*'),$=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');let first=true,D=null,rows=[];
document.documentElement.classList.add('in-site');if(shade)document.documentElement.dataset.theme=shade;
/* fit under the site's bar: the model with its buttons fills exactly what is left, and on a phone the button rows slide sideways and leave the model free */
{const s=document.createElement('style');s.textContent=`.in-site ::placeholder{color:var(--mut);opacity:1}.how{border-top:1px solid var(--line);padding-top:12px;display:grid;gap:8px}
@media(min-width:981px){.in-site .work{height:clamp(440px,calc(100svh - var(--top,120px)),900px)}}
@media(max-width:980px){.in-site .mods,.in-site .views,.in-site .xs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;overscroll-behavior-x:contain}.in-site .mods>*,.in-site .views>*,.in-site .xs>*{flex:none;white-space:nowrap}.in-site .mods{margin-inline:-20px;padding-inline:20px}.in-site .top>div{max-width:100%}.in-site .views{left:0;right:0;padding-inline:12px}}
@media(max-width:600px){.in-site .xs{left:0;right:0;top:auto;bottom:64px;padding-inline:12px}}`;document.head.append(s)}
const page=location.pathname.split('/').filter(x=>x&&!/\.html$/.test(x)).pop(),now=()=>$('[data-model][aria-pressed=true]')?.dataset.model;
window.Guide=async(d,want)=>{
 window.__siteGuide=D=d;const start=first;first=false;
 if(start)new MutationObserver(search).observe($('#app'),{childList:true});
 await kitGuide(d,want||(start&&d.models?.some(m=>m.id==model)?model:undefined));search();
 if(!start)return;tell({ready:1});if(!target)return;
 /* a menu target also moves the practice menu, so wait until that has loaded */
 const sim=$('#sim');if(sim&&target.startsWith('menu:')){let done=0;const go=()=>{if(!done++)setTimeout(open,150,target)};sim.addEventListener('load',go);setTimeout(go,6000)}else setTimeout(open,60,target);
};
function open(t){
 if(t.startsWith('task:'))return task(rows.find(r=>r.id==t));
 if(t.startsWith('fix:'))return window.FIX?.open(t.slice(4));
 if(t.startsWith('quirk:')){let n=0;const go=()=>{const e=document.getElementById('quirk-'+t.slice(6));if(e)e.scrollIntoView({block:'start'});else if(n++<20)setTimeout(go,150)};return go()}
 if(!t.startsWith('menu:')){[...document.querySelectorAll('.list [data-id]')].find(b=>b.dataset.id==t)?.click();return}
 const [tab,item]=t.slice(5).split('|');[...document.querySelectorAll('[data-tab]')].find(b=>b.textContent==tab)?.click();
 const h=[...document.querySelectorAll('#set h4')].find(h=>h.textContent==item);if(!h)return;h.querySelector('button')?.click();
 setTimeout(()=>(h.isConnected?h:[...document.querySelectorAll('#set h4')].find(h=>h.textContent==item))?.scrollIntoView({block:'center'}),80);
}

/* ---------- search by what you want to do ---------- */
const STARTERS=['Lower the gain','Picture too dark','Set the white balance','Raise the microphone level','Talk to the crew','Fade to black','Put a title over the picture','Choose what goes to an output','Mute a channel','Format the card','Play a clip','Lock the buttons','Set the video format'];
let hints=[];
const fit=new ResizeObserver(()=>{const t=$('.top');if(t)document.documentElement.style.setProperty('--top',Math.ceil(t.getBoundingClientRect().height)+'px')});
function search(){
 const q=$('#q');if($('.top')){fit.disconnect();fit.observe($('.top'))}if(!q||q.dataset.ask||!window.ASK)return;q.dataset.ask=1;rows=ASK.rows(D,now()||page);q.placeholder='What do you want to do?';q.setAttribute('aria-label','Search by task, control or menu setting');
 const plain=q.oninput;q.oninput=()=>q.value.trim()?look(q.value):(plain?.call(q),start());
 const T=rows.filter(r=>r.kind=='task').map(r=>r.n);hints=[...T,...STARTERS.filter(s=>(ASK.rank(s,rows)[0]?.s||0)>=5.4)].slice(0,T.length>5?8:5);start()}
function start(){const c=$('#card');if(!c||c.querySelector('.pg,.res,.how')||!hints.length)return;c.insertAdjacentHTML('beforeend',`<div class="how"><b>Say what you want to do</b><div class="try">${hints.map(h=>`<button data-ask="${esc(h)}">${esc(h)}</button>`).join('')}</div></div>`)}
function look(text){const r=ASK.read(text),l=ASK.best(r,rows,r.plain?40:12),fx=window.FIX&&window.__fixes?FIX.find(text,FIX.mine()).filter(y=>y.s>=3.5).slice(0,4):[];
 /* the maker's own fix for a problem comes first */
 $('#card').innerHTML=l.length||fx.length?`${fx.length?`<div class="res">${fx.map(({x})=>`<button data-open="fix:${esc(x.id)}"><b>${esc(x.n)}</b><small>Problem solver</small><span>${esc(x.do[0].filter(Boolean).join(': '))}</span></button>`).join('')}</div>`:''}${l.length?`${r.title?`<h3>${esc(r.title)}</h3>`:''}<div class="res">${l.map(({row:x,tip})=>`<button ${x.kind=='menu'?`data-item="${x.item}"`:x.kind=='part'?`data-id="${esc(x.id)}"`:`data-open="${esc(x.id)}"`}><b>${esc(x.n)}</b><small>${esc(x.g)}</small>${tip&&x.kind!='quirk'?esc(tip):`<span>${esc(x.what)}</span>`}</button>`).join('')}</div>`:''}`:'<p>Nothing found. Try other words, or the word printed on the device.</p>'}
const url=p=>D.manual.page?D.manual.page(p):D.manual.url+'#page='+(p+(D.manual.offset||0));
function task(r){if(!r)return;const t=r.src,c=[].concat(t.c||[]).map(i=>rows.find(x=>x.id==i)).filter(Boolean),m=t.go&&rows.find(x=>x.kind=='menu'&&(D.menus?.tabs||[]).some(b=>b.items.some(i=>i.go==t.go&&i.n==x.n&&x.id=='menu:'+b.n+'|'+i.n)));
 const man=(D.models||[]).find(x=>x.id==now())?.over?.manual;const u=p=>man?(man.page?man.page(p):man.url+'#page='+(p+(man.offset||0))):url(p);
 $('#card').innerHTML=`<div><div class="g">How to</div><h2>${esc(r.n)}</h2></div>${r.what?`<p>${esc(r.what)}</p>`:''}${r.steps.length?`<ol style="margin:0;padding-left:22px">${r.steps.map(s=>`<li style="margin-bottom:8px">${esc(s)}</li>`).join('')}</ol>`:''}<div class="try">${c.map(x=>`<button data-open="${esc(x.id)}">${esc(x.n)}</button>`).join('')}${m?`<button data-open="${esc(m.id)}">Show in the menu</button>`:''}</div><div class="pg"><b>Manual:</b> ${r.p.map(n=>`<a href="${esc(u(n))}" target="_blank" rel="noopener">${(man||D.manual).label?esc((man||D.manual).label(n)):`page ${n}`}</a>`).join('')}</div>`;
 if(innerWidth<981)$('#panel').scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ask],[data-open]');if(!b||b.id=='q')return;if(b.dataset.open)open(b.dataset.open);else{const t=rows.find(r=>r.kind=='task'&&r.n==b.dataset.ask);if(t)return task(t);$('#q').value=b.dataset.ask;look(b.dataset.ask)}});

/* ---------- to and from the site ---------- */
/* the kit writes the picked control into the address: pass it on */
const keep=history.replaceState.bind(history);
history.replaceState=(s,t,u)=>{setTimeout(()=>tell({at:String(u||'').replace(/^#/,''),model:now()||''}));try{keep(s,t,u)}catch(e){}};
addEventListener('message',e=>{if(e.source!==parent||!e.data?.site)return;const t=e.data.site.theme,r=document.documentElement;if(t==='dark'||t==='light')r.dataset.theme=t;else if(t==='')delete r.dataset.theme});
addEventListener('keydown',e=>{if(e.key=='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();tell({search:1})}});
})();
