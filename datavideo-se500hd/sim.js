/* Working copy of the SE-500HD: buttons, sliders and on-screen menu. Lines and values: menus.js, from the instruction manual. */
(()=>{
const $=(q,e=document)=>e.querySelector(q),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PDF='http://resource.datavideo.com/Instruction_Manuals/SE-500HD_E9_A4_EN.pdf',{M,B,own,COL,SIZE}=SM,{W,H,mk,rgb,css}=Pic,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cells=[];M.forEach((m,mi)=>m.rows.forEach((r,ri)=>r&&r[1].forEach((c,ci)=>c&&cells.push({c,mi,ri,ci,row:r[0]||[...m.rows.slice(0,ri)].reverse().find(q=>q&&q[0])?.[0]}))));
const D0={};for(const q of cells)if(q.c.d!==undefined)D0[q.c.id]=q.c.d;
const V={...D0},S={pgm:1,pst:2,on:{},bar:0,dir:1,menu:0,mi:0,cur:null,edit:0,user:0,push:'',aud:[.574,.574,.574,.574,1],hp:.5,pick:null,full:0};
let info=null,note='',run=null,T0=0,last=0;const mem={};let kept={};
const snap=c=>{const q=mk();c&&q.getContext('2d').drawImage(c,0,0);return q};

/* ---------- picture ---------- */
const inp=[0,1,2,3,4].map(()=>mk()),mat=mk(),bars=mk(),black=mk(),cur={};
{const g=black.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);const b=bars.getContext('2d');['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{b.fillStyle=c;b.fillRect(i*W/7,0,W/7+1,H)})}
const CS={White:'#fff',Yellow:'#ff0',Cyan:'#0ff',Green:'#0f0',Magenta:'#f0f',Red:'#f00',Blue:'#00f',Black:'#000'},BW=n=>[0,3,7,13][SIZE.indexOf(n)];
const src=n=>n=='Black'?black:n=='Color Bar'?bars:n=='Background'?mat:inp[+n.slice(-1)],rowSrc=i=>i==0?black:i<5?inp[i]:mat,rowName=i=>['Black','Input 1','Input 2','Input 3','Input 4','Background'][i];
/* input 2 is a title, white on black, because it is the factory source of the key and the small picture */
function sources(t){for(let i=1;i<5;i++)Pic.source(inp[i].getContext('2d'),i==2?5:i==4?2:i,t,i);const g=mat.getContext('2d');g.fillStyle=CS[V.bc];g.fillRect(0,0,W,H)}
function keyed(im){const c=mk(),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const I=g.getImageData(0,0,W,H),d=I.data,cl=V['k.c']/100,op=V['k.t']/64;for(let i=0;i<d.length;i+=4){let y=(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])/255;if(V['k.m']=='White')y=1-y;d[i+3]=Math.max(0,Math.min(1,(y-cl)/.12+.5))*op*255}g.putImageData(I,0,0);return c}
function pip(g){const z=V['p.z']/100,w=W*z,h=H*z,x=W/2+V['p.x']/100*W-w/2,y=H/2-V['p.y']/100*H-h/2,q=n=>Math.min(100,V['pc.'+n]+V['pc.a']/2)/100,l=q('l')*W,r=q('r')*W,t=q('t')*H,b=q('b')*H,sw=W-l-r,sh=H-t-b;if(sw<=0||sh<=0)return;const bw=BW(V.pw)*.6,X=x+l*z,Y=y+t*z;if(bw){g.fillStyle=CS[V.pc];g.fillRect(X-bw,Y-bw,sw*z+2*bw,sh*z+2*bw)}g.drawImage(src(V['p.src']),l,t,sw,sh,X,Y,sw*z,sh*z)}
function layer(bg,p,k){const c=snap(bg),g=c.getContext('2d');if(p)pip(g);if(k)g.drawImage(keyed(src(V['k.src'])),0,0);return c}
function mix(A,C,f){const o=snap(A),g=o.getContext('2d');if(f<=0)return o;if(f>=1){g.drawImage(C,0,0);return o}
 if(V.tr=='MIX'){g.globalAlpha=f;g.drawImage(C,0,0);g.globalAlpha=1}
 else{const rev=!!S.on.rev,n=[1,2,17][+V.wn[0]-1],p=Pic.region(n,rev?1-f:f),b=BW(V.ww),clip=im=>{g.save();g.clip(p);g.drawImage(im,0,0);g.restore()};if(rev){g.drawImage(C,0,0);clip(A)}else clip(C);if(b){g.save();g.strokeStyle=CS[V.wc];g.lineWidth=b;g.stroke(p);g.restore()}}return o}
const prog=()=>run?Math.max(0,Math.min(1,run.f)):S.dir>0?S.bar:1-S.bar;
function multi(){const c=mk(480,270),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,480,270);if(S.fs)g.drawImage(rowSrc(S.full),0,0,480,270);
 else for(let i=0;i<4;i++){if(V.mv=='Mode 1')g.drawImage(inp[i+1],i%2*240+1,(i>>1)*135+1,238,133);else{const w=H*(118/268);g.drawImage(inp[i+1],(W-w)/2,0,w,H,i*120+1,1,118,268)}}return c}
function draw(t){sources(t);const a=rowSrc(S.pgm),b=rowSrc(S.pst),A=layer(a,S.on.ppg&&!S.on.split,S.on.kpg),C=layer(b,S.on.ppv&&!S.on.split,S.on.kpv);let pg=mix(A,C,prog());if(S.on.split&&S.on.ppg){const o=mk(),g=o.getContext('2d');g.drawImage(pg,W/4,0,W/2,H,0,0,W/2,H);g.drawImage(src(V['s.src']),W/4,0,W/2,H,W/2,0,W/2,H);pg=o}cur.pgm=pg;
 const put=(id,im)=>$(id).getContext('2d').drawImage(im,0,0,$(id).width,$(id).height);put('#mv',multi());put('#pg',pg);put('#pv',C)}

/* ---------- sound: every input gets a steady test tone of -8 dBV ---------- */
const FI=[[0,-90],[.065,-36],[.167,-18],[.278,-12],[.392,-6],[.471,-3],[.574,0],[.65,3],[.707,6],[.787,9],[.905,12],[1,15]],FM=[[0,-90],[.08,-48],[.19,-30],[.308,-24],[.418,-18],[.494,-15],[.597,-12],[.662,-9],[.726,-6],[.81,-3],[1,0]],at=(L,f)=>{for(let i=1;i<L.length;i++)if(f<=L[i][0]){const [a,b]=L[i-1],[c,d]=L[i];return b+(d-b)*(f-a)/(c-a)}return L[L.length-1][1]};
function vu(){let p=0;S.aud.slice(0,4).forEach((f,i)=>{if(f>0&&!(i==3&&(V.am=='ON'||V.ar=='Follow'&&(S.pgm<1||S.pgm>4))))p+=10**((at(FI,f)-8)/10)});if(!p||!S.aud[4])return 0;const d=10*Math.log10(p)+at(FM,S.aud[4]);S.db=d;return [-20,-11,-8.5,-5.5,-2,2,6.5,9].filter(x=>d>=x).length}

/* ---------- buttons ---------- */
const swap=k=>{const a=S.on[k+'pg'];S.on[k+'pg']=S.on[k+'pv'];S.on[k+'pv']=a};
function done(){[S.pgm,S.pst]=[S.pst,S.pgm];swap('p');swap('k')}
function press(id){note='';info={b:own(id)};const m=/^([pq])(\d)$/.exec(id);
 if(S.bar>.3&&S.bar<.7){note='The T-bar is halfway, so the buttons do not work (page 16). Move it to an end first.';return ui()}
 if(m){const i=+m[2],r=m[1];if(r=='q'&&S.pick){V[S.pick]=rowName(i);note=`${S.pick=='p.src'?'The small picture':'The key'} now uses ${rowName(i)}.`;S.pick=null;return ui()}
  if(r=='p'&&S.on.shift){info={b:'shift'};if(i==5){V.mv=V.mv=='Mode 1'?'Mode 2':'Mode 1';S.fs=0;note=`The multiview now has the layout ${V.mv}.`}else{S.full=i;S.fs=1;note=`${rowName(i)} fills the screen. The manual does not say how to go back; here, SHIFT with BKG does that.`}return ui()}
  if(r=='p')S.pgm=i;else S.pst=i}
 else if(id=='split'){if(!S.on.ppg&&!S.on.split)note='First turn on the small picture with PIP PGM (page 15).';else S.on.split=+!S.on.split}
 else if(/^(rev|shift|ppg|ppv|kpg|kpv)$/.test(id)){S.on[id]=+!S.on[id];if(id=='ppg'&&!S.on.ppg)S.on.split=0;if(id=='shift'&&S.on.shift)note='SHIFT is on. Now press USER 1 to 3 for memory 4 to 6, BKG on the PROGRAM row for the other multiview, or another button there for a full screen. On the switcher you hold SHIFT for the last two.'}
 else if(id=='mix')V.tr='MIX';else if(id=='wipe')V.tr='WIPE';
 else if(id=='w1'||id=='w2')V.wn=id=='w1'?'1. Left Right':'2. Top Bottom';
 else if(id=='cut')done();
 else if(id=='auto'){if(!run){run={f:0,ms:V.me*(/i\//.test(V.ro)?1000/30:1000/60)};T0=performance.now();S.push='auto'}}
 else if(/^u\d$/.test(id))load(+id[1]+(S.on.shift?3:0));
 else if(id=='menu'){S.menu=+!S.menu;S.cur=null;S.edit=0}
 else if(id=='enter'){if(!S.menu)note='Press MENU first.';else if(!S.cur)step(1,1);else enter()}
 else if(id=='reset'){if(!S.menu)note='RESET works while the menu is open.';else{const L=S.cur?cells.filter(q=>q.mi==S.mi&&q.ri==S.cur.ri):cells.filter(q=>q.mi==S.mi);L.forEach(q=>q.c.d!==undefined&&(V[q.c.id]=q.c.d));note=S.cur?'This line is back to its factory value.':'All lines of this menu are back to their factory values.';if(L.some(q=>q.c.own))note+=' For lines without a factory value in the manual, the start value of this copy comes back.'}}
 else if(/^(up|dn|lt|rt)$/.test(id)){if(!S.menu)note='Press MENU first.';else if(S.edit)change(S.cur.c,/up|rt/.test(id)?1:-1,S.cur.c.k=='num'&&/up|dn/.test(id)?10:1);else if(id=='up'||id=='dn'){const d=id=='up'?-1:1;if(!S.cur)S.mi=(S.mi+d+M.length)%M.length;else row(d)}else step(id=='lt'?-1:1)}
 ui()}
/* moving in the menu */
const mine=()=>cells.filter(q=>q.mi==S.mi&&q.c.k!='info');
function step(d){const L=mine();if(!S.cur){if(d>0)S.cur=L[0]}else{const R=L.filter(q=>q.ri==S.cur.ri),i=R.indexOf(S.cur)+d;S.cur=i<0?null:R[Math.min(i,R.length-1)]}if(S.cur)info={c:S.cur}}
function row(d){const L=mine(),R=[...new Set(L.map(q=>q.ri))],i=R.indexOf(S.cur.ri)+d;if(i<0||i>=R.length)return;const q=L.filter(x=>x.ri==R[i]);S.cur=q.find(x=>x.ci==S.cur.ci)||q[0];info={c:S.cur}}
function enter(){const c=S.cur.c;info={c:S.cur};if(c.k=='act')act(c.id);else S.edit=+!S.edit}
function change(c,d,big=1){const o=V[c.id];if(c.k=='list'){const i=c.v.indexOf(o);V[c.id]=c.v[(i+d+c.v.length)%c.v.length]}else if(c.k=='num'){const [a,b]=c.r,s=(c.st||1)*big;V[c.id]=+Math.max(a,Math.min(b,o+d*s)).toFixed(3)}}
const keep=()=>JSON.parse(JSON.stringify({V,on:S.on}));
function load(n){const m=mem[n];if(!m){note=`Memory ${n} is empty in this practice panel. Save one first in the menu User Mems.`;return}Object.assign(V,JSON.parse(JSON.stringify(m.V)));S.on={...m.on};S.user=n;note=`Memory ${n} is loaded.`}
function act(id){
 if(id=='mload')load(+V.m1.slice(-1));else if(id=='msave'){mem[+V.m2.slice(-1)]=keep();note=`Saved in ${V.m2}.`}
 else if(id=='fd'){Object.assign(V,D0);S.on={};S.user=0;note='Everything is back to the factory settings.'}
 else if(id=='ss')note='The setup is saved. After a restart the switcher uses these output formats.'}

/* ---------- screen ---------- */
const nice=(c,v=V[c.id])=>c.k=='num'?(c.st&&c.st<1?(+v).toFixed(1):v)+(c.u||''):v;
const bt=(id,t,cl='')=>`<button class="k ${cl}" data-b="${id}" aria-label="${esc(B[id]?.[0]||(/^[pq]\d$/.test(id)?(id[0]=='p'?'PROGRAM ':'PREVIEW ')+t:t))}">${t}</button>`;
const src6=['BLK',1,2,3,4,'BKG'],wi=n=>`<i class="w${n}"></i>`;
$('#a').innerHTML=`<div class="mon"><figure><canvas id="mv" width="480" height="270"></canvas><figcaption>MULTIVIEW output: the four inputs</figcaption></figure><figure><canvas id="pg" width="480" height="270"></canvas><figcaption>PROGRAM output</figcaption></figure><div class="outs"><figure><canvas id="pv" width="192" height="108"></canvas><figcaption>Next picture. Only here for practice: the switcher has no output for it</figcaption></figure></div></div>
<div class="mid"><div><nav id="nav" aria-label="Menus">${M.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('')}</nav><p class="doc">A plain table with the lines of the manual. The manual has no picture of the menu on the screen.</p><div id="osd"></div></div><div id="why" aria-live="polite"></div></div>
<div class="desk"><section class="sw" aria-label="Buttons"><div class="g7">${bt('menu','MENU')}<span></span>${bt('w1',wi(1))}${bt('w2',wi(2))}${bt('rev','REV')}<span class="gap"></span>${bt('ppg','PIP<br>PGM')}${bt('kpg','LUMA<br>PGM')}</div>
<div class="low"><div class="pad">${bt('up','▲')}${bt('lt','◀')}${bt('enter','ENTER')}${bt('rt','▶')}${bt('dn','▼')}</div><div class="g5">${bt('mix','MIX')}${bt('wipe','WIPE')}${bt('split','SPLIT')}${bt('ppv','PIP<br>PVW')}${bt('kpv','LUMA<br>PVW')}${bt('reset','RESET')}${bt('u1','USER<br>1')}${bt('u2','USER<br>2')}${bt('u3','USER<br>3')}${bt('shift','SHIFT')}</div></div>
<h3>PROGRAM</h3><div class="g6">${src6.map((t,i)=>bt('p'+i,t,'b')).join('')}</div><div class="g6">${src6.map((t,i)=>bt('q'+i,t,'b')).join('')}</div><h3>PREVIEW</h3></section>
<section class="tb" aria-label="Transition"><label for="bar">T-bar</label><input type="range" id="bar" min="0" max="1" step=".01" value="0">${bt('cut','CUT','b')}${bt('auto','AUTO','b')}</section>
<section class="au" aria-label="Sound"><div id="vu" aria-hidden="true">${'<div>'+'<i></i>'.repeat(8)+'</div>'}<p></p></div><p class="doc">Every source here gives a steady tone of -8 dBV, only for practice.</p>${['MIC 1','MIC 2','AUX','DIGITAL','MASTER'].map((n,i)=>`<label>${n}<output></output><input type="range" data-f="${i}" min="0" max="1" step=".01"></label>`).join('')}<label>Headphones<output></output><input type="range" data-f="h" min="0" max="1" step=".01"></label></section></div>`;
function osd(){const o=$('#osd');if(!S.menu){o.className='off';o.innerHTML='<p>The menu is closed. Press MENU, or choose a menu above.</p>';return}
 const m=M[S.mi];o.className='';const f=document.activeElement?.dataset?.c;
 o.innerHTML=`<table><caption>${esc(m.n)}, manual page ${[].concat(m.p).join(' and ')}</caption>${m.rows.map((r,ri)=>`<tr${r?'':' class="e"'}><th class="${ri||S.cur?'':'on'}">${ri?'':`<button data-top="1">${esc(m.n)}</button>`}</th>${r?`<th>${esc(r[0])}</th>`+[0].map(ci=>{const c=r[1][ci];if(!c)return '<td class="n"></td>';const on=S.cur?.c==c;return `<td class="${on?S.edit?'ed':'on':''}">${`<button data-c="${ri}.${ci}" aria-label="${esc((c.n||r[0])+(c.k=='num'||c.k=='list'?', '+nice(c):''))}"><span>${esc(c.l)}</span>${c.k=='num'||c.k=='list'?`<b>${esc(nice(c))}</b>`:''}</button>`}</td>`}).join(''):'<td class="n"></td><td class="n"></td>'}</tr>`).join('')}</table>`;
 if(f)o.querySelector(`[data-c="${f}"]`)?.focus({preventScroll:true})}
const pages=p=>`<p class="pg">${[].concat(p||[]).map(n=>`<a href="${PDF}#page=${n}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(' ')}</p>`;
function why(){let h=note?`<p class="note">${esc(note)}</p>`:'';if(info?.c){const {c,row}=info.c,n=c.n||(c.k=='act'?c.l:[row,c.l].filter(Boolean).join(': '));h+=`<h2>${esc(n)}</h2><p>${esc(c.what)}</p>`;
  if(c.k=='num')h+=`<div class="ed2"><button data-d="-10" aria-label="10 steps down">−10</button><button data-d="-1" aria-label="Down">−</button><output>${esc(nice(c))}</output><button data-d="1" aria-label="Up">+</button><button data-d="10" aria-label="10 steps up">+10</button></div>`;
  if(c.k=='list')h+=`<div class="ch">${c.v.map(v=>`<button data-v="${esc(v)}" aria-pressed="${v==V[c.id]}">${esc(v)}</button>`).join('')}</div>`;if(c.own)h+='<p class="s">The manual does not give the factory value of this line. The start value here is our choice.</p>';if(c.k=='act')h+=`<div class="ch"><button data-run="1">${esc(c.l)}</button></div>`;h+=pages(c.p)}
 else if(info?.b){const b=B[info.b];h+=`<h2>${esc(b[0])}</h2><p>${esc(b[1])}</p>${pages(b[2])}`}else if(info?.t)h+=`<h2>${esc(info.t)}</h2><p>${esc(info.x)}</p>${pages(info.p)}`;
 else h+='<h2>Practice panel</h2><p>Press 3 on the PREVIEW row, then AUTO. Press MENU for the settings, or tap a line in the menu. The pictures stand in for your cameras; input 2 is a title on black.</p>';if($('#why').innerHTML!=h)$('#why').innerHTML=h}
function lights(){const L={menu:S.menu,w1:V.wn[0]=='1'&&'o',w2:V.wn[0]=='2'&&'o',mix:V.tr=='MIX',wipe:V.tr=='WIPE',auto:S.push=='auto',...S.on,rev:S.on.rev&&'o'};for(let i=1;i<4;i++)L['u'+i]=S.user==i||S.user==i+3;document.querySelectorAll('[data-b]').forEach(b=>{const i=b.dataset.b,m=/^([pq])(\d)$/.exec(i),c=m?(m[1]=='p'?S.pgm==m[2]&&'r':S.pst==m[2]&&'g'):L[i]&&(L[i]=='o'?'o':'r');b.classList.toggle('o',c=='o');b.classList.toggle('r',c=='r');b.classList.toggle('g',c=='g');b.classList.toggle('fl',!!S.pick&&m?.[1]=='q');if(!/^(up|dn|lt|rt|enter|cut|reset)$/.test(i))b.setAttribute('aria-pressed',!!c)});
 const v=vu();document.querySelectorAll('#vu i').forEach((e,i)=>e.classList.toggle('on',i<v));$('#vu p').textContent=v==8?'Red: too loud':v?'Level lights: '+['-20','-10','-8','-4','0','+4','+8','+10'][v-1]+' dBV':'No sound';
 document.querySelectorAll('[data-f]').forEach(e=>{const h=e.dataset.f=='h',f=h?S.hp:S.aud[+e.dataset.f];if(+e.value!=f)e.value=f;const d=h?0:at(+e.dataset.f==4?FM:FI,f);e.previousElementSibling.textContent=h?Math.round(f*100)+'%':f<=0?'MIN':e.dataset.f!=4&&f>=1?'MAX':(d>0?'+':'')+Math.round(d)+' dB'});if(+$('#bar').value!=S.bar)$('#bar').value=S.bar;return v}
let sent='';function post(){const v=lights(),s={menu:S.menu,pgm:S.pgm,pst:S.pst,on:S.on,bar:S.bar,tr:V.tr,wn:+V.wn[0],user:S.user,push:S.push,aud:S.aud,hp:S.hp,vu:v},j=JSON.stringify(s);if(j!=sent){sent=j;parent.postMessage({sim:{state:s,h:document.documentElement.offsetHeight}},'*')}}
function ui(){if(S.menu&&S.cur&&S.cur.mi!=S.mi)S.cur=null;document.querySelectorAll('#nav button').forEach((b,i)=>b.setAttribute('aria-pressed',!!S.menu&&i==S.mi));osd();why();draw(last/1000);post()}
function go(g){const [k,a,...r]=g.split(':');note='';if(k=='b'){info={b:a};S.focus=a}else{const id=r.join(':'),mi=M.findIndex(m=>m.id==a),q=cells.find(q=>q.mi==mi&&q.c.id==id);S.menu=1;S.mi=mi;S.edit=0;S.cur=q&&q.c.k!='info'?q:null;info=q?{c:q}:null}ui();return !!info}

/* ---------- input ---------- */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const b=e.target.closest('[data-b]')?.dataset.b;if(b=='ppv'||b=='kpv')ht=setTimeout(()=>{held=1;S.on[b]=1;S.pick=b=='ppv'?'p.src':'k.src';info={b};note='Now press a button on the PREVIEW row to choose the source.';ui()},700)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.b){if(held&&e.detail){held=0;return}return press(d.b)}note='';const c=info?.c?.c;
 if(d.m!=null){S.menu=1;S.mi=+d.m;S.cur=null;S.edit=0;info=null}else if(d.top){S.cur=null;S.edit=0}else if(d.c){const [ri,ci]=d.c.split('.').map(Number),q=cells.find(q=>q.mi==S.mi&&q.ri==ri&&q.ci==ci);info={c:q};if(q.c.k!='info'){if(S.cur==q&&q.c.k!='act')S.edit=+!S.edit;else{S.cur=q;S.edit=0}}}
 else if(d.d)change(c,Math.sign(d.d),Math.abs(d.d));else if(d.v!=null){const v=c.v.find(v=>String(v)==d.v),n=c.v.indexOf(v);V[c.id]=c.v[(n-1+c.v.length)%c.v.length];change(c,1)}else if(d.run)act(c.id);else return;ui()});
$('#bar').oninput=e=>{const v=+e.target.value;S.bar=v;info={b:'tbar'};if(S.dir>0&&v>=1||S.dir<0&&v<=0){S.dir=-S.dir;done()}ui()};
document.querySelectorAll('[data-f]').forEach(e=>e.oninput=()=>{const v=+e.value;if(e.dataset.f=='h')S.hp=v;else S.aud[+e.dataset.f]=v;post()});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act){const f=/^f(\d):([-+]\d)$/.exec(g.act);if(f){const i=+f[1];if(i==5)S.hp=Math.max(0,Math.min(1,S.hp+ +f[2]*.1));else S.aud[i]=Math.max(0,Math.min(1,S.aud[i]+ +f[2]*.1));post()}else if(g.act=='bar'){S.bar=S.dir>0?1:0;S.dir=-S.dir;done();info={b:'tbar'};ui()}else press(g.act)}if(g.go)go(g.go)});
function loop(t){if(!document.hidden&&(run||t-last>(calm?1e9:90))){last=t;if(run){run.f=(t-T0)/run.ms;if(run.f>=1){run=null;S.push='';done();ui()}}draw(t/1000)}requestAnimationFrame(loop)}
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
S.menu=1;ui();requestAnimationFrame(loop);window.__sim={S,V,press,go,act,cells,mem,get note(){return note},get run(){return run}};
})();
