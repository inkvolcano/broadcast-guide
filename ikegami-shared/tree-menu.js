/* Menu page for guides whose manual pictures only some screens. A pictured screen is drawn as the manual shows it and can be worked.
   Everything else is a plain list from the manual's tables, and says that the screen is not pictured. Never add a screen here that the manual does not show.
   TreeMenu({screens, root, depth, keys, url, offset, offSay, listSay, start})
   screens: {id:{n, page, html(cur,view) => markup with [data-i] on each line that can be picked, rows:[{say, to:'list:0-1' | 'screen:id' | 'off'}], first, view(cur, view), up, down}}
   root: node {n, what, p, k:[nodes]} or setting [name, initial setting, options "a|b" or "a..b", explanation, page]. depth: how many levels are lists of links before a table.
   Messages {guide:{act|go}}: act is a key name or screen:id; go is a path such as "0-2-1", shown in the lists. */
window.TreeMenu=C=>{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),D=C.depth||1;
let at='off',view=0,cur=0,path=[],hit=null,from=null;
const pg=x=>[].concat(x||[]).slice(0,1).map(n=>`<a href="${C.url}#page=${n+C.offset}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(''),nice=s=>s.replace(/([\d.])\.\.([+-]?\d)/g,'$1 to $2').replace(/( to .*)\/([\d.]+)$/,'$1 in steps of $2').replaceAll('|',', ');
const node=p=>p.reduce((n,i)=>n.k[i],{n:C.listName||'All menu items',k:C.root});
const open=()=>at!='off'&&at!='list';
function table(n,p,pp){let h='';n.k.forEach((x,i)=>{const id=[...p,i].join('-'),q=Array.isArray(x)?x[4]||pp:x.p||pp;
 if(Array.isArray(x))h+=`<li id="s${id}" class="${id==hit?'hit':''}"><b>${esc(x[0].trim())}</b><span>${esc(x[3])}</span>${x[2]?`<span>Options: ${esc(nice(x[2]))}</span>`:''}${x[1]&&x[1]!='---'?`<span>Initial setting: ${esc(x[1])}</span>`:''}${pg(q)}</li>`;
 else h+=`<li id="s${id}" class="grp ${id==hit?'hit':''}"><b>${esc(x.n)}</b><span>${esc(x.what||'')}</span>${pg(q)}${x.k.length?`<ul>${table(x,[...p,i],q)}</ul>`:''}</li>`});return h}
function draw(focus){const v=$('#vf'),l=$('#list');let say='';v.hidden=at=='list';l.hidden=at!='list';
 if(at=='off'){v.className='off';v.innerHTML='';say=C.offSay}
 else if(at=='list'){const n=node(path),links=path.length<D,sc=C.screenOf?.(path.join('-'));
  l.innerHTML=`<p class="nav">${path.length?'<button data-up>Back to the list above</button>':''}<button data-a="${C.start}">Show the pictured screen</button></p><h1>${esc(n.n)}</h1>${n.what?`<p>${esc(n.what)}</p>`:''}<p class="note">${sc?`The manual pictures this screen. <button data-a="screen:${sc}">See it</button>`:C.listSay}</p>${links?`<ul class="links">${n.k.map((x,i)=>`<li><button data-p="${[...path,i].join('-')}">${esc(x.n)}</button></li>`).join('')}</ul>`:n.k.length?`<ul>${table(n,path,n.p)}</ul>`:pg(n.p)}`}
 else{const S=C.screens[at];if(S.view)view=S.view(cur,view);v.className='on';v.innerHTML=S.html(cur,view);v.querySelectorAll('[data-i]').forEach(e=>e.classList.toggle('cur',+e.dataset.i==cur));const r=S.rows?.[cur];say=(r?.say?esc(r.say)+' ':'')+(S.say||'')+' '+pg(S.page)}
 $('#say').innerHTML=say;const hh=hit&&at=='list'&&l.querySelector('.hit');scrollTo(0,hh?hh.getBoundingClientRect().top+scrollY-120:0);
 parent.postMessage({sim:{h:document.documentElement.offsetHeight+4,state:{on:open()}}},'*')}
function show(id){at=id;cur=C.screens[id].first||0;view=0;draw()}
function to(t){if(!t)return;if(t=='off'){at='off';draw()}else if(t.startsWith('list:'))list(t.slice(5));else{const [,id,c]=t.split(':');show(id);if(c!=null){cur=+c;draw()}}}
function list(p,h){path=p===''?[]:String(p).split('-').map(Number);hit=h||null;at='list';draw()}
function act(a){
 if(a.startsWith('screen:'))return to(a);
 if(a=='exit'||a=='char'){at='off';return draw()}
 if(C.acts?.[a])return to(C.acts[a]);
 if(a=='list')return list('');
 if(!open())return;const S=C.screens[at];if(!S.rows)return;
 if(a=='set')to(S.rows[cur].to);
 else{const n=cur+(a=='up'?-1:1);if(n<0){if(S.up)to(S.up)}else if(n>=S.rows.length){if(S.down)to(S.down)}else{cur=n;draw()}}}
function go(s){const p=s.split('-');list(p.slice(0,p.length>D?D:p.length).join('-'),p.length>D?s:null)}
$('.k').innerHTML=C.keys.map(([a,n])=>`<button data-a="${a}">${esc(n)}</button>`).join('');
document.addEventListener('click',e=>{const q=s=>e.target.closest(s),a=q('[data-a]'),i=q('[data-i]'),p=q('[data-p]');if(a)act(a.dataset.a);else if(p)list(p.dataset.p);else if(q('[data-up]'))list(path.slice(0,-1).join('-'));else if(i){const n=+i.dataset.i;if(n==cur)act('set');else{cur=n;draw()}}});
$('#vf').addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',Enter:'set',Escape:'exit'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});
addEventListener('resize',()=>draw());document.fonts?.ready.then(()=>draw());act(C.start);
};
/* The same tree as setting lists for the guide page: one tab for each main menu item. */
window.TreeTabs=(root,o={})=>root.map((t,i)=>{const items=[],walk=(l,path,at,p)=>l.forEach((x,j)=>{const q=[...path,j];if(Array.isArray(x))items.push({n:x[0].trim(),at,what:x[3],opts:(x[2]||'').replace(/([\d.])\.\.([+-]?\d)/g,'$1 to $2').replace(/( to .*)\/([\d.]+)$/,'$1 in steps of $2').replaceAll('|',', ')+(x[2]&&x[1]!='---'?`. Initial setting: ${x[1]}`:''),p:x[4]||p,go:q.join('-')});else if(x.k.length)walk(x.k,q,(at==t.n?'':at+' › ')+x.n,x.p||p);else items.push({n:x.n,at,what:x.what,p:x.p||p,go:q.join('-')})});walk(t.k,[i],t.n,t.p);if(!t.k.length)items.push({n:t.n,at:t.n,what:t.what,p:t.p,go:''+i});return {n:t.n,p:[].concat(t.p),what:t.what,items}});
