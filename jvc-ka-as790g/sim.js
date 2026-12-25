/* Working copy of the KA-AS790G lamps. Rules from LST1195-001A, pages 3, 5 and 7. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),st={cam:'ON',int:'INT',mode:'CAM',fmt:'720',enc:'HQ'};let cur=null,say='';cv.style.cursor='default';
const pg=p=>p.map(x=>`<a href="${URLM}#page=${x+OFF}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' '),ALL=Object.fromEntries(SET.flatMap(t=>t.s.map(i=>[t.n+'>'+i.n,i])));
const state=()=>{const on=st.cam=='ON',l=on&&st.int=='INT',f=FMT[st.fmt],r=f[st.enc],o=l&&st.mode=='CAM'&&r;return{on,cam:{...st},led:{power:on,link:l,asiled:!!o},out:o?{n:f.n,r:r[0],v:r[1]}:null}};
const why=()=>st.cam!='ON'?'The camera is off. The adapter gets its power from the camera.':st.int!='INT'?'No link: set the INT/EXT switch of the camera to INT.':st.mode!='CAM'?'No signal: the camera is in MEDIA mode.':!FMT[st.fmt][st.enc]?'No signal: the adapter does not work in 720 x 480.':'';
function draw(){const s=state();drawScreen(g,900,420,s);const i=cur&&(cur=='fmt'?Object.values(ALL).find(i=>i.f==st.fmt):Object.values(ALL).find(i=>i.id==cur));
 say=[say,why()].filter(Boolean).join(' ');$('tip').innerHTML=(say?`<p><mark>${say}</mark></p>`:'')+(i?`<b>${i.n}${cur=='fmt'?' in '+st.enc:': '+st[cur]}</b><p>${i.what}</p><p>${pg(i.p)}</p>`:`<b>KA-AS790G</b><p>Change a setting of the camera to see which lamps light and what comes out.</p><p>${pg([3,5,7])}</p>`);
 document.querySelectorAll('[data-s]').forEach(b=>{const [k,x]=b.dataset.s.split('=');b.setAttribute('aria-pressed',String(st[k]==x))});parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:s}},'*')}
function fix(k){const f=FMT[st.fmt];if(st.fmt=='1080'&&st.enc=='SP'){st.enc='HQ';say='1920 x 1080 has HQ only.'}if(st.fmt=='480'&&st.enc=='HQ'){st.enc='SP';say='720 x 480 has SP only.'}}
function act(a){say='';const [c,x]=a.split(':');if(c=='power'){st.cam=st.cam=='ON'?'OFF':'ON';cur=null}else if(c=='on')st.cam='ON';else if(c=='good'){Object.assign(st,{cam:'ON',int:'INT',mode:'CAM',fmt:'720',enc:'HQ'});cur=null}else if(c=='close')cur=null;else if(c in st){st[c]=x;cur=c=='cam'?null:c=='enc'?'fmt':c;fix()}draw()}
function go(p){say='';const i=ALL[p];st.cam='ON';cur=i?i.id:null;if(i?.f){st.fmt=String(i.f);fix()}draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',draw);document.fonts?.ready.then(draw);draw();window.__sim={act,go,st,ALL,get m(){return cur}};
}
