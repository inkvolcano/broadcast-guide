/* Working copy of the menu of the Ikegami rack monitors, worked with the MENU button and the CHROMA knob. Data: rack-mon-data.js */
{
const M=RACK_MENU,P=M.pages,L=M.list,$=s=>document.querySelector(s),esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),V={},S={lv:0,m:0,c:0,v:0,ask:0,yes:0,note:'',input:0,wfm:0};let saved=null;
document.head.insertAdjacentHTML('beforeend',`<style>
#s{background:#050607;color:#aeb8ba;padding:14px;min-height:330px;display:flex;gap:8px;align-items:flex-start;font:600 clamp(11px,2.8vw,15px)/1.2 Barlow,Arial,sans-serif;margin-bottom:14px}
#s.off{align-items:center;justify-content:center;font-weight:400;text-align:center}
.b{background:#fff;color:#111;border:2px solid #111;padding:6px;flex:1 1 auto;max-width:360px}.b.pop{flex:0 1 150px}
#s button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;justify-content:space-between;gap:10px;width:100%;padding:.22em .35em}#s button:hover{background:#dbe6e8}#s button:focus-visible{outline:3px solid #ff5a5f}
#s .on{color:#1746c8}#s .on.e span:last-child,#s .pop .on{background:#1746c8;color:#fff;padding:0 .3em}
#k{grid-template-columns:repeat(auto-fit,minmax(104px,1fr))}#say{min-height:6em}#say b{display:block;font-size:19px}</style>`);
document.body.innerHTML='<div id="s" role="group" aria-label="Menu on the monitor"></div><div class="k" id="k"></div><p id="say" aria-live="polite"></p>';
const pg=(...n)=>n.map(p=>`<a href="${M.manual}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join(', '),key=()=>L[S.m],rows=()=>P[key()].r,row=()=>rows()[S.c];
const val=(k,i)=>{const v=V[k+':'+i]??P[k].r[i][1];if(v[0]=='@'){const [a,b]=v.slice(1).split(':');return val(a,+b)}return v},set=(k,i,v)=>{V[k+':'+i]=v};
const ASK=[['CANCEL','PROCEED'],['CANCEL','CONFIRM']],pop=()=>S.lv==4?ASK[S.ask]:S.lv==3?row()[2]:null,win=()=>{const p=pop();if(!p||p.length<=10)return [p,S.v];const a=Math.max(0,Math.min(p.length-9,S.v-4));return [p.slice(a,a+9),S.v-a]};
const note=(t,x,...p)=>{S.note=`<b>${esc(t)}</b>${esc(x)} ${pg(...p)}`};
function say(){if(S.note)return S.note;if(!S.lv)return `<b>No menu</b>Press MENU. ${pg(6,12)}`;if(S.lv==1){const g=P[key()];return `<b>${g.n}</b>${esc(g.w)} Press the CHROMA knob to open it. ${pg(g.p)}`}const r=row(),h=S.lv==4?'Turn the CHROMA knob to choose and press it.':S.lv==3?'Turn the CHROMA knob to choose, then press it. MENU goes back without a change.':r[2]?'Press the CHROMA knob to change it.':'';return `<b>${esc(r[0])}${r[1]&&r[1]!='>'?': '+esc(val(key(),S.c)):''}</b>${esc(r[3])} ${h} ${pg(r[4]||P[key()].p)}`}
function paint(){const s=$('#s');s.className=S.lv?'':'off';let R=[];if(!S.lv)s.textContent='The menu is closed.';else{R=S.lv==1?L.map(k=>[P[k].n,P[k].v?val(k,1):'']):rows().map((r,i)=>[r[0],val(key(),i)]);const c=S.lv==1?S.m:S.c,[p,pc]=win();
 s.innerHTML=`<div class="b">${R.map(([n,v],i)=>`<button data-r="${i}" class="${i==c?'on'+(S.lv>2?' e':''):''}"><span>${esc(n)}</span><span>${esc(v)}</span></button>`).join('')}</div>`+(p?`<div class="b pop">${p.map((t,i)=>`<button data-p="${i}" class="${i==pc?'on':''}"><span>${esc(t)}</span></button>`).join('')}</div>`:'')}
 $('#say').innerHTML=say();if(parent!=window){const [p,pc]=S.lv?win():[];parent.postMessage({sim:{h:document.body.offsetHeight+2,state:{m:S.lv?{rows:R,c:S.lv==1?S.m:S.c,e:S.lv>2,pop:p,pc}:null}}},'*')}}
const back=()=>{S.lv=S.lv>2?2:S.lv-1};
function push(){if(!S.lv)return note('CHROMA knob','Without a menu, this knob changes the color strength. Press it to change between the standard value and your own.',5);if(S.lv==1){S.lv=2;S.c=0;return}const r=row(),k=key();
 if(S.lv==2){if(r[0]=='EXIT')return back();if(r[2]=='>'){S.lv=4;S.ask=0;S.v=0}else if(r[2]){S.lv=3;S.v=r[2].indexOf(val(k,S.c))}return}
 if(S.lv==3){set(k,S.c,r[2][S.v]);S.lv=2;return}
 if(!S.v){S.lv=2;return note('Cancelled','Nothing changed.',12)}if(!S.ask){S.ask=1;S.v=0;return}S.lv=2;
 if(r[0][0]=='F'){for(const x in V)delete V[x];note('Factory settings are back','A saved configuration stays in the memory.',12)}else if(r[0][0]=='S'){saved={...V};note('Saved','Your settings are in the memory.',12)}else if(saved){for(const x in V)delete V[x];Object.assign(V,saved);note('Loaded','Your saved settings are back.',12)}else note('Nothing saved yet','Use SAVE USER CONFIG first. The manual does not say what the monitor does then.',12)}
function turn(d){if(!S.lv)return note('CHROMA knob','Turns the color strength up or down, 0 to 100, after you press it.',5);const n=S.lv==1?L.length:S.lv==2?rows().length:pop().length,f=S.lv==1?'m':S.lv==2?'c':'v';S[f]=Math.max(0,Math.min(n-1,S[f]+d))}
const step=(k,i,t,p)=>{const o=P[k].r[i][2],v=o[(o.indexOf(val(k,i))+1)%o.length];set(k,i,v);note(`${t}: ${v}`,'The menu has the same setting.',p)};
function act(a){S.note='';if(a=='menu'){S.lv?back():(S.lv=1)}else if(a=='push')push();else if(a=='cw')turn(1);else if(a=='ccw')turn(-1);else if(a=='input'){S.input^=1;note('SDI '+(S.input+1),'The monitor shows the chosen input and its format on the screen for this.',5)}else if(a=='scan')step('mode',1,'SCAN',5);else if(a=='marker')step('marker',1,'MARKER',6);else if(a=='char')step('setup',6,'CHARACTER DISPLAY',5);else if(a=='wfm'){S.wfm=(S.wfm+1)%4;note(['Off','Waveform','Vectorscope','Waveform and vectorscope'][S.wfm],'Each press of WFM gives the next one. The copy does not draw them.',6,10)}paint()}
function go(g){const [k,i]=g.split(':');S.note='';if(!P[k])return;S.m=L.indexOf(k);S.lv=i==null?1:2;S.c=+(i||0);paint()}
$('#k').innerHTML=[['menu','MENU'],['ccw','CHROMA ↺'],['push','Press CHROMA'],['cw','CHROMA ↻'],['input','INPUT'],['scan','SCAN'],['marker','MARKER'],['char','CHAR'],['wfm','WFM']].map(([a,n])=>`<button data-a="${a}">${n}</button>`).join('');
document.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.a)return act(d.a);S.note='';if(d.p!=null){const [,pc]=win();S.v+=d.p-pc;push()}else if(S.lv==1){S.m=+d.r;push()}else{S.lv=2;S.c=+d.r;push()}paint()};
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',paint);document.fonts?.ready.then(paint);paint();window.__s={S,V,act,go,val,d:()=>[S.lv,L[S.m],S.c,S.v]};
}
