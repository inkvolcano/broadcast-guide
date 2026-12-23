/* Menu of the Ikegami box cameras (HDL-4500, HDL-45E, HDL-F3000): pages of lines with a blinking cursor, worked with one knob.
   Only screens that the manual pictures are drawn. Everything else is a plain list from the tables of the manual.
   BoxMenu({pages:[ids], screens, extra, url, offset, note})
   screens: {id:{t:title, p:page, star:1, rows:[row], vx, foot:[row number, value, text], grid:{cols, rng}, still:id}}
     row: [name, value, options, say, to]. options "a|b" or "-100..+100"; "~text" = range without documented steps. to = screen id, 'next', 'up', 'off'. [] = blank line.
     grid: a line of values under letters at the bottom of the screen ({init: value, x: [%], clr: text when M CLR has no known value}). still: nothing to pick, a press goes to that screen.
   extra: nodes {n,p,what,k:[nodes or [name, initial, options, say, page]]} for the pages that are only listed; scr on a node = the manual pictures it, list:1 = links still go to the list.
   BoxTree(cfg) gives the same as a tree for TreeTabs and for links by path. */
window.BoxTree=C=>{const seen=new Set,node=id=>{const S=C.screens[id];seen.add(id);const o={n:S.t.trim(),p:S.p,what:S.say||'',scr:id,k:[],ri:[]};
  S.rows?.forEach((r,i)=>{if(!r[0]||/^(NEXT PAGE|QUIT|EXIT|NEXT|BACK)$/.test(r[0]))return;const t=r[4];o.ri.push(i);if(t&&C.screens[t]&&!seen.has(t)){const n=node(t);n.n=r[0].trim();n.what=r[3]||n.what;o.k.push(n)}else o.k.push([r[0].trim(),'---',(r[2]||'').replace(/^~/,''),r[3]||'',S.p])});
  if(S.grid)S.grid.cols.forEach((c,i)=>{o.ri.push(i+1);o.k.push([c,'---',S.grid.rng,S.grid.what?.[i]||'',S.p])});if(S.more&&!seen.has(S.more)){const m=node(S.more);o.k.push(...m.k.map((x,i)=>Object.assign(x,{at:[S.more,m.ri[i]]})));o.ri.push(...m.k.map(()=>0))}return o};
 return [...C.pages.map(node),...C.extra]};
window.BoxMenu=C=>{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),root=BoxTree(C);
let at='off',cur=0,edit=false,was='',msg='',foot='',from={},list=[],hit=null;
const pg=x=>[].concat(x||[]).slice(0,1).map(n=>`<a href="${C.url}#page=${n+(C.offset||0)}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(''),nice=s=>(l=>l.length>30?l[0]+' to '+l[l.length-1]:s)(s.split('|')).replace(/^~/,'').replace(/([\d.%M])\.\.([+-]?\d)/g,'$1 to $2').replaceAll('|',', ');
/* what the cursor can stand on */
const spots=S=>S.grid?['QUIT',...S.grid.cols,'M CLR']:(S.rows||[]).map((r,i)=>r[0]?i:-1).filter(i=>i>=0);
const val=(S,i)=>S.grid?S.grid.v[i-1]:S.rows[spots(S)[i]]?.[1],put=(S,i,v)=>{if(S.grid)S.grid.v[i-1]=v;else S.rows[spots(S)[i]][1]=v},opt=(S,i)=>S.grid?(i>0&&i<=S.grid.cols.length?S.grid.rng:''):S.rows[spots(S)[i]]?.[2]||'';
for(const S of Object.values(C.screens))if(S.grid)S.grid.v=S.grid.cols.map(()=>S.grid.init||'0');
function step(o,v,d){const m=o.match(/^([+-]?\d+)(%?)\.\.(\+?)(\d+)%?$/);if(m){const n=Math.max(+m[1],Math.min(+m[4],parseInt(v)+d));return (m[3]&&n>0?'+':'')+n+m[2]}const l=o.split('|'),i=l.indexOf(v);return l[Math.max(0,Math.min(l.length-1,i+d))]}
function draw(){const v=$('#vf'),l=$('#list'),S=C.screens[at];v.hidden=at=='list';l.hidden=at!='list';let say='';
 if(at=='off'){v.className='off';v.innerHTML='';say='The menu is off. Hold the MENU knob for more than 1 second to open it.'}
 else if(at=='list')drawList(l);
 else{v.className='on';const sp=spots(S),cl=i=>i==cur?(edit?'':'cur'):'',vx=S.vx||(S.star?52:50);let h='';
  if(S.grid){const n=S.grid.cols.length,x=i=>S.grid.x?S.grid.x[i]:n>3?26+i*18:n>1?(n==2?[30,72][i]:[34,52,72][i]):66;h+=`<p style="left:3%;top:${S.top?'14%':'76%'}">${esc(S.t)}</p><button tabindex="-1" data-i="0" class="${cl(0)}" style="left:3%;top:83.5%">QUIT</button><button tabindex="-1" data-i="${n+1}" class="${cl(n+1)}" style="left:3%;top:91%">M CLR</button>`+S.grid.cols.map((c,i)=>`<button tabindex="-1" data-i="${i+1}" class="${cl(i+1)}" style="left:${x(i)}%;top:83.5%">${esc(c)}</button><p class="${edit&&cur==i+1?'cur':''}" style="left:${x(i)}%;top:91%">${esc(S.grid.v[i])}</p>`).join('')}
  else{h+=`<p class="t" style="top:${S.star?8:11}%">${S.star?'* * *&nbsp;&nbsp;':''}${esc(S.t)}${S.star?'&nbsp;&nbsp;* * *':''}</p>`;const y0=S.star?22:24,hs=Math.min(7.2,(96-y0)/Math.max(S.rows.length,1));S.rows.forEach((r,i)=>{if(!r[0])return;const j=sp.indexOf(i),y=y0+i*hs,x=S.x||15;h+=S.still?`<p style="left:${x}%;top:${y}%">${esc(r[0])}</p>`:`<button tabindex="-1" data-i="${j}" class="${cl(j)}" style="left:${x}%;top:${y}%">${esc(r[0]).replace(/ /g,'&nbsp;')}</button>`;if(r[1])h+=`<p class="${edit&&j==cur?'cur':''}" style="left:${r[5]||vx}%;top:${y}%">${esc(r[1])}</p>`});
   const f=foot||(S.foot&&S.rows[S.foot[0]][1]==S.foot[1]?S.foot[2]:'');if(f)h+=`<p class="t" style="top:${S.fy||88}%">${esc(f)}</p>`;(S.end||[]).forEach((s,i)=>h+=`<p class="t" style="top:${82+i*7}%">${esc(s)}</p>`)}
  v.innerHTML=h;const g=S.grid,r=g?null:S.rows[sp[cur]],o=opt(S,cur);
  say=edit?`Turn the knob to change the value, then press it. ${o?'Options: '+esc(nice(o))+'.':''}`:g?(cur==0?'Press to go back.':cur>g.cols.length?(g.clr?'Press to reset the value.':'Press to set all values back to the factory state.'):esc(g.what?.[cur-1]||'')+' Press, then turn the knob. -100 to +100.'):S.still?'Press the knob to go back.':esc(r?.[3]||{'NEXT PAGE':'Press to go to the next page.',QUIT:'Press to go back.',EXIT:'Press to close the menu.',NEXT:'Press to see the other lines.',BACK:'Press to go back to the first lines.'}[r?.[0]]||'')+(o?` Options: ${esc(nice(o))}.`:'');
  say=(msg?`<b>${esc(msg)}</b> `:'')+say+' '+(S.say&&!S.grid?esc(S.say)+' ':'')+pg(S.p)}
 $('#say').innerHTML=say;const hh=at=='list'&&l.querySelector('.hit');scrollTo(0,hh?hh.getBoundingClientRect().top+scrollY-120:0);
 parent.postMessage({sim:{h:document.documentElement.offsetHeight+4,state:{on:at!='off'&&at!='list'}}},'*')}
const nodeAt=p=>p.reduce((n,i)=>n?.k[i],{k:root});
function table(n,p,pp){return n.k.map((x,i)=>{const id=[...p,i].join('-'),q=Array.isArray(x)?x[4]||pp:x.p||pp;return Array.isArray(x)?`<li class="${id==hit?'hit':''}"><b>${esc(x[0])}</b><span>${esc(x[3])}</span>${x[2]?`<span>Options: ${esc(nice(x[2]))}</span>`:''}${x[1]&&x[1]!='---'?`<span>Factory setting: ${esc(x[1])}</span>`:''}${pg(q)}</li>`:`<li class="grp ${id==hit?'hit':''}"><b>${esc(x.n)}</b><span>${esc(x.what||'')}</span>${x.scr?`<button data-a="screen:${x.scr}">See the screen</button>`:''}${pg(q)}${x.k.length?`<ul>${table(x,[...p,i],q)}</ul>`:''}</li>`}).join('')}
function drawList(l){const n=nodeAt(list);l.innerHTML=`<p class="nav"><button data-a="screen:${C.pages[0]}">Back to the menu</button>${C.extra.map((x,i)=>`<button data-l="${C.pages.length+i}">${esc(x.n)}</button>`).join('')}</p><h1>${esc(n.n)}</h1>${n.what?`<p>${esc(n.what)}</p>`:''}<p class="note">${esc(C.note)}</p><ul>${table(n,list,n.p)}</ul>`}
function show(id,c=0){edit=false;foot='';msg='';at=id;cur=c;draw()}
function press(){const S=C.screens[at];if(!S)return;if(S.still)return show(S.still,spots(C.screens[S.still]).indexOf(from[at]??0)<0?0:spots(C.screens[S.still]).indexOf(from[at]));
 if(edit){edit=false;msg=val(S,cur)==was?'Not changed.':'New value kept.';if(S.rows?.[spots(S)[cur]]?.[6])foot=S.rows[spots(S)[cur]][6];return draw()}
 msg='';if(S.grid){if(!cur)return up();if(cur>S.grid.cols.length){if(S.grid.clr)msg=S.grid.clr;else{S.grid.v.fill('0');msg='All values are back at 0.'}return draw()}edit=true;was=val(S,cur);return draw()}
 const ri=spots(S)[cur],r=S.rows[ri],to=r[4]||{QUIT:'up',EXIT:'off','NEXT PAGE':'next'}[r[0]];
 if(to=='off')return show('off');if(to=='up')return up();
 if(to=='next')return show(C.pages[(C.pages.indexOf(at)+1)%C.pages.length]);
 if(to){if(!/^(NEXT|BACK)$/.test(r[0]))from[to]=C.screens[to].still?ri:[at,ri];return show(to)}
 if(r[2]&&r[2][0]!='~'){edit=true;was=r[1]}else if(r[2])msg='The manual gives no steps for this value, so it does not change here.';else if(r[7]){foot=r[7]}draw()}
function parentOf(id){for(const [i,S] of Object.entries(C.screens))for(const [j,r] of (S.rows||[]).entries())if(r[4]==id&&!/^(NEXT|BACK)$/.test(r[0]))return [i,j];return null}
function up(){const f=(Array.isArray(from[at])&&from[at])||parentOf(at)||(C.screens[at].t&&Object.keys(C.screens).filter(i=>C.screens[i].more==at).map(parentOf)[0]);if(!f){const i=C.extra.findIndex(x=>JSON.stringify(x).includes(`"scr":"${at}"`));return i<0?show(C.pages[0]):openList([C.pages.length+i])}show(f[0],Math.max(0,spots(C.screens[f[0]]).indexOf(f[1])))}
function openList(p,h){edit=false;at='list';list=p;hit=h||null;draw()}
function act(a){if(a.startsWith('screen:'))return show(a.slice(7));if(a=='menu')return show(C.pages[0]);if(a=='exit')return show('off');if(a=='list')return openList([C.pages.length]);const S=C.screens[at];if(!S)return;if(a=='set')return press();const d=a=='up'?-1:1;
 if(edit){put(S,cur,step(opt(S,cur),val(S,cur),d));return draw()}msg='';foot='';if(S.still)return;const n=spots(S).length;cur=Math.max(0,Math.min(n-1,cur+d));draw()}
function go(s){const p=String(s).split('-').map(Number);let n={k:root},best=null;p.forEach((i,j)=>{const o=n;n=n?.k[i];if(!n)return;if(Object.hasOwn(n,'at'))best=[n.at[0],n.at[1]];else if(n.scr&&!n.list)best=[n.scr,null];else if(o?.scr&&!o.list)best=[o.scr,o.ri[i]];else best=null});if(best){show(best[0]);if(best[1]!=null){cur=C.screens[best[0]].grid?best[1]:Math.max(0,spots(C.screens[best[0]]).indexOf(best[1]));draw()}}else openList(p.slice(0,1),p.length>1?s:null)}
$('.k').innerHTML=[['up','Turn left'],['down','Turn right'],['set','Press'],['menu','Hold 1 second'],...(C.extra.length?[['list','Engineer pages']]:[])].map(([a,n])=>`<button data-a="${a}">${n}</button>`).join('');
document.addEventListener('click',e=>{const q=s=>e.target.closest(s),a=q('[data-a]'),i=q('[data-i]'),l=q('[data-l]');if(a)act(a.dataset.a);else if(l)openList([+l.dataset.l]);else if(i){const n=+i.dataset.i;if(n==cur||edit)press();else{cur=n;msg='';draw()}}});
$('#vf').addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowLeft:'up',ArrowDown:'down',ArrowRight:'down',Enter:'set',Escape:'exit'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});
addEventListener('resize',draw);document.fonts?.ready.then(draw);window.__C=C;show(C.pages[0]);
};
