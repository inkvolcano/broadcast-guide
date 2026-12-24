/* Working copy of the SE-650: buttons, sliders and on-screen menu. Lines and values: menus.js, from the instruction manual. */
(()=>{
const $=(q,e=document)=>e.querySelector(q),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PDF='https://www.fullcompass.com/common/files/30893-DatavideoCorporationSE650VideoSwitcherManual.pdf',{M,B,own,DEST}=SM,{W,H,mk,rgb,css}=Pic,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cells=[];M.forEach((m,mi)=>m.rows.forEach((r,ri)=>r&&r[1].forEach((c,ci)=>c&&cells.push({c,mi,ri,ci,row:r[0]||[...m.rows.slice(0,ri)].reverse().find(q=>q&&q[0])?.[0]}))));
const D0={};for(const q of cells)if(q.c.d!==undefined)D0[q.c.id]=q.c.d;
const V={...D0},S={pgm:1,pst:2,on:{bg:1},bar:0,dir:1,menu:0,mi:0,cur:null,edit:0,user:0,push:'',aud:[.574,.574,.574,.574,1],hp:.5,pick:null,x:{p:4,q:4}};
let info=null,note='',run=null,T0=0,last=0;const lib={},mem={},slot={},frz={};
const snap=c=>{const q=mk();c&&q.getContext('2d').drawImage(c,0,0);return q};

/* ---------- picture ---------- */
const live=[0,1,2,3,4].map(()=>mk()),inp=live.map(()=>mk()),mat=mk(),bars=mk(),black=mk(),cur={};
{const g=black.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);const b=bars.getContext('2d');['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{b.fillStyle=c;b.fillRect(i*W/7,0,W/7+1,H)})}
const num0=q=>+q.slice(-1),src=n=>n=='Black'?black:n=='Bars'?bars:n=='Matte'?mat:n=='Freeze'?frz.x||black:/^Input/.test(n)?inp[num0(n)]:slot[n]||black;
const rowSrc=(i,r)=>i==0?mat:i<5?src(V['x'+i]):src(V['x'+(S.x[r]==4?5:6)]);
function sources(t){for(let i=1;i<5;i++){Pic.source(live[i].getContext('2d'),i,t);const g=inp[i].getContext('2d'),m=V['fz'+i];g.filter=`brightness(${V['iw'+i]/100}) saturate(${V['ic'+i]})`;g.drawImage(m=='Live'?live[i]:m=='Freeze'?frz[i]||live[i]:slot['Input '+i]||black,0,0);g.filter='none';if(V['ib'+i]){g.globalCompositeOperation='lighter';const b=V['ib'+i]*1.2|0;g.fillStyle=`rgb(${b},${b},${b})`;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}}
 const g=mat.getContext('2d');g.fillStyle=css(rgb(V['mt.l'],V['mt.s'],V['mt.h']));g.fillRect(0,0,W,H)}
function keyed(im,key,mode,a,m){const c=mk(),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const I=g.getImageData(0,0,W,H),d=I.data;let e=d;if(key){const q=mk().getContext('2d');q.drawImage(key,0,0);e=q.getImageData(0,0,W,H).data}
 const li=V[a+'li']/100,ga=V[a+'g'],op=V[a+'o']/100,hu=V[a+'h'],half=V[a+'r']/2;for(let i=0;i<d.length;i+=4){let v=1;const r=e[i],G=e[i+1],b=e[i+2];if(mode=='Chroma'){const mx=Math.max(r,G,b),mn=Math.min(r,G,b),df=mx-mn;let h=0;if(df)h=mx==r?((G-b)/df+6)%6*60:mx==G?((b-r)/df+2)*60:((r-G)/df+4)*60;let q=Math.abs(h-hu)%360;if(q>180)q=360-q;v=df>50&&q<half?0:1}else if(mode)v=Math.max(0,Math.min(1,(.2126*r+.7152*G+.0722*b)/255*ga+li));d[i+3]=v*op*255}
 g.putImageData(I,0,0);const x=V[m+'l']/100*W,y=V[m+'t']/100*H,r=W-V[m+'r']/100*W,b=H-V[m+'b']/100*H;if(x||y||r<W||b<H){const o=snap(c);g.clearRect(0,0,W,H);if(r>x&&b>y)g.drawImage(o,x,y,r-x,b-y,x,y,r-x,b-y)}return c}
function pip(g){const z=V['p.z']/100;if(!z)return;const c=keyed(src(V['p.src']),null,V.pt=='Chroma'?'Chroma':'','q.','qm.'),w=W*z,h=H*z,x=W/2+V['p.x']/100*W-w/2,y=H/2-V['p.y']/100*H-h/2,q=n=>Math.min(100,V['pc.'+n]+V['pc.a']/2)/100,l=q('l')*W,r=q('r')*W,t=q('t')*H,b=q('b')*H,sw=W-l-r,sh=H-t-b;if(sw<=0||sh<=0)return;const bw=V['pb.w']/100*w*.5,X=x+l*z,Y=y+t*z;
 if(bw){g.fillStyle=css(rgb(V['pb.l'],V['pb.s'],V['pb.h']));g.beginPath();g.rect(X-bw,Y-bw,sw*z+2*bw,sh*z+2*bw);g.rect(X,Y,sw*z,sh*z);g.fill('evenodd')}g.drawImage(c,l,t,sw,sh,X,Y,sw*z,sh*z)}
const key=g=>g.drawImage(V.ks=='Self'?keyed(src(V['k.src']),null,V.kt,'k.','km.'):keyed(src(V['k.fill']),src(V['k.src']),V.kt,'k.','km.'),0,0),logo=g=>g.drawImage(V.ls=='Self'?keyed(src(V['l.src']),null,V.lt,'l.','lm.'):keyed(src(V['l.fill']),src(V['l.src']),V.lt,'l.','lm.'),0,0);
function layer(bg,p,k){const c=snap(bg),g=c.getContext('2d'),L=V.kp=='Top'?[[p,pip],[k,key]]:[[k,key],[p,pip]];for(const [a,f] of L)if(a)f(g);return c}
function star(g,f){g.save();g.translate(W/2,H/2);const r=f*560;g.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2,q=i%2?r*.577:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle='#6b7480';g.fill();g.restore()}
const moves=n=>n==17||n==19||n>28;
function mix(A,C,f){const o=snap(A),g=o.getContext('2d');if(f<=0)return o;if(f>=1){g.drawImage(C,0,0);return o}
 if(V.tr=='MIX'){g.globalAlpha=f;g.drawImage(C,0,0);g.globalAlpha=1}
 else if(V.tr=='Clip'){if(f>.5)g.drawImage(C,0,0);star(g,f<.5?f*2:(1-f)*2)}
 else{const rev=!!S.on.rev,n=V.wn,p=new Path2D,soft=V.ws/100*70,t=mk(),q=t.getContext('2d');p.addPath(Pic.region(n,rev?1-f:f),new DOMMatrix(moves(n)?[1,0,0,1,V.wx/100*W/2,-V.wy/100*H/2]:[1,0,0,1,0,0]));
  const paint=(im,grow,c)=>{q.globalCompositeOperation='source-over';q.filter='none';q.clearRect(0,0,W,H);q.filter=soft>.5?`blur(${soft/2}px)`:'none';q.fillStyle=q.strokeStyle='#fff';q.fill(p);if(grow){q.lineWidth=grow;q.stroke(p)}q.filter='none';q.globalCompositeOperation='source-in';if(im)q.drawImage(im,0,0);else{q.fillStyle=c;q.fillRect(0,0,W,H)}g.drawImage(t,0,0)};
  if(rev)g.drawImage(C,0,0);if(V.ww)paint(null,V.ww/100*160,css(rgb(V['wb.l'],V['wb.s'],V['wb.h'])));paint(rev?A:C,0)}return o}
const prog=()=>run?Math.max(0,Math.min(1,run.f)):S.dir>0?S.bar:1-S.bar;
function draw(t){sources(t);const a=rowSrc(S.pgm,'p'),b=rowSrc(S.pst,'q'),A=layer(a,S.on.ppg,S.on.kpg),C=layer(S.on.bg?b:a,S.on.ppv,S.on.kpv),pg=mix(A,C,prog()),pv=C,cp=snap(pg),cv=snap(pv);cur.prog=cp;if(S.on.logo){logo(pg.getContext('2d'));logo(pv.getContext('2d'))}cur.pgm=pg;
 const put=(id,im)=>$(id).getContext('2d').drawImage(im,0,0,$(id).width,$(id).height);put('#pv',pv);put('#pg',pg);
 const O={'CLN PVW':cv,'CLN PGM':cp,'PG + DSK':pg,'PV + DSK':pv,PVW:pv,PGM:pg};for(const [id,v] of [['#o1',V.os],['#o2',V.oh]]){const g=$(id).getContext('2d');if(v=='MultiV'){g.fillStyle='#000';g.fillRect(0,0,192,108);g.fillStyle='#fff';g.font='600 20px Barlow,Arial';g.textAlign='center';g.fillText('Multiview',96,60)}else put(id,O[v]||src(v))}}

/* ---------- sound: every input gets a steady test tone of -8 dBV ---------- */
const FI=[[0,-90],[.065,-36],[.167,-18],[.278,-12],[.392,-6],[.471,-3],[.574,0],[.65,3],[.707,6],[.787,9],[.905,12],[1,15]],FM=[[0,-90],[.08,-48],[.19,-30],[.308,-24],[.418,-18],[.494,-15],[.597,-12],[.662,-9],[.726,-6],[.81,-3],[1,0]],at=(L,f)=>{for(let i=1;i<L.length;i++)if(f<=L[i][0]){const [a,b]=L[i-1],[c,d]=L[i];return b+(d-b)*(f-a)/(c-a)}return L[L.length-1][1]};
function vu(){let p=0;S.aud.slice(0,4).forEach((f,i)=>{if(f>0&&!(i==2&&V.am=='Off'))p+=10**((at(FI,f)-8)/10)});if(!p||!S.aud[4])return 0;const d=10*Math.log10(p)+at(FM,S.aud[4]);S.db=d;return [-20,-11,-8.5,-5.5,-2,2,6.5,9].filter(x=>d>=x).length}

/* ---------- buttons ---------- */
const swap=k=>{const a=S.on[k+'pg'];S.on[k+'pg']=S.on[k+'pv'];S.on[k+'pv']=a};
function done(){if(S.on.bg)[S.pgm,S.pst,S.x.p,S.x.q]=[S.pst,S.pgm,S.x.q,S.x.p];swap('p');swap('k')}
const ready=()=>{if(V.tr=='Clip'&&!S.clip){note='Load a clip first: User Mems, Load Clip (page 44).';return 0}return 1};
const setTr=v=>{V.tr=v};
function press(id){note='';info={b:own(id)};const m=/^([pq])(\d)$/.exec(id);
 if(m){const i=+m[2],r=m[1];if(r=='q'&&S.pick){const n=['Matte',V.x1,V.x2,V.x3,V.x4,'Still 1'][i];V[S.pick]=n;note=`${S.pick=='p.src'?'The small picture':'The key'} now uses ${n}.`;S.pick=null;return ui()}
  if(i==5&&(r=='p'?S.pgm:S.pst)==5)S.x[r]=9-S.x[r];if(r=='p')S.pgm=i;else S.pst=i;if(i==5&&!slot[V[S.x[r]==4?'x5':'x6']])note='There is no still picture loaded yet, so the picture is black. Use Stills, Load Still or Grab Still.'}
 else if(/^(bg|rev|ppg|ppv|kpg|kpv|logo)$/.test(id)){S.on[id]=+!S.on[id];if(id=='logo'&&S.on.logo&&!slot[V['l.src']]&&/^Still/.test(V['l.src']))note='The logo uses '+V['l.src']+', which is still empty. Page 37 explains how to grab a logo.'}
 else if(id=='mix')setTr('MIX');else if(id=='wipe')setTr('WIPE');else if(id=='both')setTr('Clip'),info={t:'MIX and WIPE together',x:'Turns on the clip transition, also called stinger.',p:[13,31]};
 else if(id=='w1'||id=='w2')V.wn=+id[1];
 else if(id=='cut'){done()}
 else if(id=='auto'){if(!run&&ready()){run={f:0,ms:V.me*40};T0=performance.now();S.push='auto'}}
 else if(/^u\d$/.test(id)){load(+id[1])}
 else if(id=='menu'){S.menu=+!S.menu;S.cur=null;S.edit=0}
 else if(id=='enter'){if(!S.menu)note='Press MENU first.';else if(!S.cur)step(1,1);else enter()}
 else if(id=='reset'){if(!S.menu)note='RESET works while the menu is open.';else{const L=S.cur?cells.filter(q=>q.mi==S.mi&&q.ri==S.cur.ri):cells.filter(q=>q.mi==S.mi);L.forEach(q=>q.c.d!==undefined&&(V[q.c.id]=q.c.d));note=(S.cur?'This line':'This menu')+' is reset. The factory values are not in the manual, so you see the values that the manual prints.'}}
 else if(/^(up|dn|lt|rt)$/.test(id)){if(!S.menu)note='Press MENU first.';else if(S.edit)change(S.cur.c,/up|rt/.test(id)?1:-1);else if(id=='up'||id=='dn'){const d=id=='up'?-1:1;if(!S.cur)S.mi=(S.mi+d+M.length)%M.length;else row(d)}else step(id=='lt'?-1:1)}
 ui()}
/* moving in the menu */
const mine=()=>cells.filter(q=>q.mi==S.mi&&q.c.k!='info'&&q.c.k!='thumb');
function step(d){const L=mine();if(!S.cur){if(d>0)S.cur=L[0]}else{const R=L.filter(q=>q.ri==S.cur.ri),i=R.indexOf(S.cur)+d;S.cur=i<0?null:R[Math.min(i,R.length-1)]}if(S.cur)info={c:S.cur}}
function row(d){const L=mine(),R=[...new Set(L.map(q=>q.ri))],i=R.indexOf(S.cur.ri)+d;if(i<0||i>=R.length)return;const q=L.filter(x=>x.ri==R[i]);S.cur=q.find(x=>x.ci==S.cur.ci)||q[0];info={c:S.cur}}
function enter(){const c=S.cur.c;info={c:S.cur};if(c.k=='act')act(c.id);else S.edit=+!S.edit}
function change(c,d,big=1){const o=V[c.id];if(c.k=='list'){const i=c.v.indexOf(o);V[c.id]=c.v[(i+d+c.v.length)%c.v.length]}else if(c.k=='num'){const [a,b]=c.r,s=(c.st||1)*big;V[c.id]=+Math.max(a,Math.min(b,o+d*s)).toFixed(3)}
 const f=/^fz(\d)$/.exec(c.id);if(f&&V[c.id]=='Freeze')frz[f[1]]=frz.x=snap(live[f[1]]);if(f&&V[c.id]=='Still'&&!slot['Input '+f[1]])note='No still picture is loaded to this input yet. Use Stills, Load Still.';if(c.id=='mm'&&V.mm=='Basic')note='The manual does not show the Basic menu, so this practice panel keeps the full menu.'}
const keep=()=>JSON.parse(JSON.stringify({V,on:S.on}));
function load(n){const m=mem[n];if(!m){note=`Memory ${n} is empty in this practice panel. Save one first under User Mems.`;return}Object.assign(V,JSON.parse(JSON.stringify(m.V)));S.on={...m.on};S.user=n<4?n:0;note=`Memory ${n} is loaded.`}
function toSlot(n,im){slot[n]=im;if(/^Input/.test(n))V['fz'+num0(n)]='Still'}
function act(id){
 if(id=='sload'){const im=lib[V.sn];if(!im)note=`Number ${V.sn} is empty in this practice panel. Grab a picture and save it first.`;else{toSlot(V.sd,snap(im));note=`Still picture ${V.sn} is now in ${V.sd}.`}}
 else if(id=='ssave'){const im=/^Input/.test(V.ss)?inp[num0(V.ss)]:slot[V.ss];if(!im)note=V.ss+' is empty. Grab or load a picture first.';else{lib[V.sn2]=snap(im);note=`Saved as number ${V.sn2}.`}}
 else if(id=='sgrab'){toSlot(V.sg,snap(cur.pgm));note=`The program picture is now in ${V.sg}. Save it to keep it: Save Still.`}
 else if(id=='mload')load(V.m1);else if(id=='msave'){mem[V.m2]=keep();note=`Saved in memory ${V.m2}.`}
 else if(id=='cload'){S.clip=1;const c=mk(),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,W,H);star(g,.2);slot['Still 2']=c;note='The clip is loaded and takes the place of Still 2. The clips in the switcher are not shown in the manual, so a grey star stands in for them.'}
 else if(id=='k.auto'||id=='q.auto'){const p=id[0]+'.';V[p+'h']=/Input 1/.test(V[p=='k.'?'k.src':'p.src'])?135:V[p+'h'];note='The switcher looks for the best Hue and Luma by itself.'}
 else if(id=='fd'){Object.assign(V,D0);S.on={bg:1};note='Reset. The factory values are not in the manual, so you see the values that the manual prints.'}
 else note={'std.s':'The format is confirmed.',rn:'The names of the inputs are back to the start.',up:'This works only with a USB stick with the firmware file in the port F/W UPGRADE (page 55).'}[id]||''}

/* ---------- screen ---------- */
const nice=(c,v=V[c.id])=>c.k=='num'?(c.st&&c.st<1?(+v).toFixed(1):v)+(c.u||''):v;
const bt=(id,t,cl='')=>`<button class="k ${cl}" data-b="${id}" aria-label="${esc(B[id]?.[0]||(/^[pq]\d$/.test(id)?(id[0]=='p'?'PROGRAM ':'PREVIEW ')+t:t))}">${t}</button>`;
const wi=n=>`<i class="w${n}"></i>`;
$('#a').innerHTML=`<div class="mon"><figure><canvas id="pv" width="480" height="270"></canvas><figcaption>Preview</figcaption></figure><figure><canvas id="pg" width="480" height="270"></canvas><figcaption>Program</figcaption></figure><div class="outs"><figure><canvas id="o1" width="192" height="108"></canvas><figcaption>SDI output</figcaption></figure><figure><canvas id="o2" width="192" height="108"></canvas><figcaption>HDMI output 1</figcaption></figure></div></div>
<div class="mid"><div><nav id="nav" aria-label="Menus">${M.map((m,i)=>`<button data-m="${i}">${m.n}</button>`).join('')}</nav><p class="doc">A plain table with the lines of the manual. The manual has no picture of the menu on the screen.</p><div id="osd"></div></div><div id="why" aria-live="polite"></div></div>
<p class="doc">After CUT or AUTO, program and preview change places here. The manual says so only indirectly, in its text on tally lights (page 34).</p><div class="desk"><section class="sw" aria-label="Buttons"><div class="g7">${bt('menu','MENU')}<span></span>${bt('w1',wi(1))}${bt('w2',wi(2))}${bt('rev','REV')}<span class="gap"></span>${bt('ppg','PIP<br>PGM')}${bt('kpg','KEY<br>PGM')}</div>
<div class="low"><div class="pad">${bt('up','▲')}${bt('lt','◀')}${bt('enter','ENTER')}${bt('rt','▶')}${bt('dn','▼')}</div><div class="g5">${bt('bg','TRANS<br>BG')}${bt('mix','MIX')}${bt('wipe','WIPE')}${bt('ppv','PIP<br>PVW')}${bt('kpv','KEY<br>PVW')}${bt('reset','RESET')}${bt('u1','USER<br>1')}${bt('u2','USER<br>2')}${bt('u3','USER<br>3')}${bt('logo','LOGO<br>ON/OFF')}</div></div>
<h3>PROGRAM</h3><div class="g6">${['BKG',1,2,3,4,'STILL'].map((t,i)=>bt('p'+i,t,'b')).join('')}</div><div class="g6">${['BKG',1,2,3,4,'STILL'].map((t,i)=>bt('q'+i,t,'b')).join('')}</div><h3>PREVIEW</h3></section>
<section class="tb" aria-label="Transition"><label for="bar">T-bar</label><input type="range" id="bar" min="0" max="1" step=".01" value="0">${bt('cut','CUT','b')}${bt('auto','AUTO','b')}<button class="k x" data-b="both">MIX and WIPE together</button></section>
<section class="au" aria-label="Sound"><div id="vu" aria-hidden="true">${'<div>'+'<i></i>'.repeat(8)+'</div>'}<p></p></div><p class="doc">Every source here gives a steady tone of -8 dBV, only for practice.</p>${['MIC 1','MIC 2','AUX','DIGITAL','MASTER'].map((n,i)=>`<label>${n}<output></output><input type="range" data-f="${i}" min="0" max="1" step=".01"></label>`).join('')}<label>Headphones<output></output><input type="range" data-f="h" min="0" max="1" step=".01"></label></section></div>`;
function osd(){const o=$('#osd');if(!S.menu){o.className='off';o.innerHTML='<p>The menu is closed. Press MENU, or choose a menu above.</p>';return}
 const m=M[S.mi];o.className='';const f=document.activeElement?.dataset?.c;
 o.innerHTML=`<table><caption>${esc(m.n)}, manual page ${m.p}</caption>${m.rows.map((r,ri)=>`<tr${r?'':' class="e"'}><th class="${ri||S.cur?'':'on'}">${ri?'':`<button data-top="1">${esc(m.n)}</button>`}</th>${r?`<th>${esc(r[0])}</th>`+[0,1,2].map(ci=>{const c=r[1][ci];if(!c)return '<td class="n"></td>';const on=S.cur?.c==c;return `<td class="${on?S.edit?'ed':'on':''}">${c.k=='thumb'?thumb(c):`<button data-c="${ri}.${ci}" aria-label="${esc((r[0]||'')+' '+(c.n||c.l)+(c.k=='num'||c.k=='list'?', '+nice(c):''))}"><span>${esc(c.l)}</span>${c.k=='num'||c.k=='list'?`<b>${esc(nice(c))}</b>`:''}</button>`}</td>`}).join(''):'<td class="n"></td><td class="n"></td><td class="n"></td><td class="n"></td>'}</tr>`).join('')}</table>`;
 o.querySelectorAll('canvas').forEach(c=>{const im=lib[c.dataset.n];if(im)c.getContext('2d').drawImage(im,0,0,96,54)});if(f)o.querySelector(`[data-c="${f}"]`)?.focus({preventScroll:true})}
const thumb=c=>{const k=+c.id.slice(1),n=c.id[0]=='t'?V.sn+k:V.cn+k;return n<(c.id[0]=='t'?1:0)?'<div class="th">–</div>':`<div class="th"><canvas width="96" height="54" data-n="${c.id[0]=='t'?n:'x'}"></canvas><small>${n}</small></div>`};
const pages=p=>`<p class="pg">${[].concat(p||[]).map(n=>`<a href="${PDF}#page=${n}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(' ')}</p>`;
function why(){let h=note?`<p class="note">${esc(note)}</p>`:'';if(info?.c){const {c,row}=info.c,n=c.n||(c.k=='act'?c.l:[row,c.l].filter(Boolean).join(': '));h+=`<h2>${esc(n)}</h2><p>${esc(c.what)}</p>`;
  if(c.k=='num')h+=`<div class="ed2"><button data-d="-10" aria-label="10 steps down">−10</button><button data-d="-1" aria-label="Down">−</button><output>${esc(nice(c))}</output><button data-d="1" aria-label="Up">+</button><button data-d="10" aria-label="10 steps up">+10</button></div>${c.rp?'':`<p class="s">The manual does not give the range. This copy goes from ${c.r[0]} to ${c.r[1]}.</p>`}`;
  if(c.k=='list')h+=`<div class="ch">${c.v.map(v=>`<button data-v="${esc(v)}" aria-pressed="${v==V[c.id]}">${esc(v)}</button>`).join('')}</div>`;if(c.k=='act')h+=`<div class="ch"><button data-run="1">${esc(c.l)}</button></div>`;h+=pages(c.p)}
 else if(info?.b){const b=B[info.b];h+=`<h2>${esc(b[0])}</h2><p>${esc(b[1])}</p>${pages(b[2])}`}else if(info?.t)h+=`<h2>${esc(info.t)}</h2><p>${esc(info.x)}</p>${pages(info.p)}`;
 else h+='<h2>Practice panel</h2><p>Press 3 on the PREVIEW row, then AUTO. Press MENU for the settings, or tap a line in the menu. The pictures stand in for your cameras.</p>';if($('#why').innerHTML!=h)$('#why').innerHTML=h}
function lights(){const L={menu:S.menu,w1:V.wn==1,w2:V.wn==2,mix:V.tr!='WIPE',wipe:V.tr!='MIX',auto:S.push=='auto',both:V.tr=='Clip',...S.on};for(let i=1;i<4;i++)L['u'+i]=S.user==i;document.querySelectorAll('[data-b]').forEach(b=>{const i=b.dataset.b,m=/^([pq])(\d)$/.exec(i),c=m?(m[1]=='p'?S.pgm==m[2]&&'r':S.pst==m[2]&&'g'):L[i]&&'r';b.classList.toggle('r',c=='r');b.classList.toggle('g',c=='g');b.classList.toggle('fl',!!S.pick&&m?.[1]=='q');if(!/^(up|dn|lt|rt|enter|cut|reset)$/.test(i))b.setAttribute('aria-pressed',!!c)});
 const v=vu();document.querySelectorAll('#vu i').forEach((e,i)=>e.classList.toggle('on',i<v));$('#vu p').textContent=v==8?'Red: too loud':v?'Level lights: '+['-20','-10','-8','-4','0','+4','+8','+10'][v-1]+' dBV':'No sound';
 document.querySelectorAll('[data-f]').forEach(e=>{const h=e.dataset.f=='h',f=h?S.hp:S.aud[+e.dataset.f];if(+e.value!=f)e.value=f;const d=h?0:at(+e.dataset.f==4?FM:FI,f);e.previousElementSibling.textContent=h?Math.round(f*100)+'%':f<=0?'MIN':e.dataset.f!=4&&f>=1?'MAX':(d>0?'+':'')+Math.round(d)+' dB'});if(+$('#bar').value!=S.bar)$('#bar').value=S.bar;return v}
let sent='';function post(){const v=lights(),s={menu:S.menu,pgm:S.pgm,pst:S.pst,on:S.on,bar:S.bar,tr:V.tr,wn:V.wn,user:S.user,push:S.push,aud:S.aud,hp:S.hp,vu:v},j=JSON.stringify(s);if(j!=sent){sent=j;parent.postMessage({sim:{state:s,h:document.documentElement.offsetHeight}},'*')}}
function ui(){if(S.menu&&S.cur&&S.cur.mi!=S.mi)S.cur=null;document.querySelectorAll('#nav button').forEach((b,i)=>b.setAttribute('aria-pressed',!!S.menu&&i==S.mi));osd();why();draw(last/1000);post()}
function go(g){const [k,a,...r]=g.split(':');note='';if(k=='b'){info={b:a};S.focus=a}else{const id=r.join(':'),mi=M.findIndex(m=>m.id==a),q=cells.find(q=>q.mi==mi&&q.c.id==id);S.menu=1;S.mi=mi;S.edit=0;S.cur=q&&q.c.k!='info'&&q.c.k!='thumb'?q:null;info=q?{c:q}:null}ui();return !!info}

/* ---------- input ---------- */
let ht,held=0;document.addEventListener('pointerdown',e=>{held=0;const b=e.target.closest('[data-b]')?.dataset.b;if(b=='ppv'||b=='kpv')ht=setTimeout(()=>{held=1;S.on[b]=1;S.pick=b=='ppv'?'p.src':'k.src';info={b};note='Now press a button on the PREVIEW row to choose the source.';ui()},700)});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>clearTimeout(ht));
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.b){if(held&&e.detail){held=0;return}return press(d.b)}note='';const c=info?.c?.c;
 if(d.m!=null){S.menu=1;S.mi=+d.m;S.cur=null;S.edit=0;info=null}else if(d.top){S.cur=null;S.edit=0}else if(d.c){const [ri,ci]=d.c.split('.').map(Number),q=cells.find(q=>q.mi==S.mi&&q.ri==ri&&q.ci==ci);info={c:q};if(q.c.k!='info'){if(S.cur==q&&q.c.k!='act')S.edit=+!S.edit;else{S.cur=q;S.edit=0}}}
 else if(d.d)change(c,Math.sign(d.d),Math.abs(d.d));else if(d.v!=null){const v=c.v.find(v=>String(v)==d.v),n=c.v.indexOf(v);V[c.id]=c.v[(n-1+c.v.length)%c.v.length];change(c,1)}else if(d.run)act(c.id);else return;ui()});
$('#bar').oninput=e=>{const v=+e.target.value;if(v!=S.bar&&!ready()&&(S.bar==0||S.bar==1)){e.target.value=S.bar;return ui()}S.bar=v;info={b:'tbar'};if(S.dir>0&&v>=1||S.dir<0&&v<=0){S.dir=-S.dir;done()}ui()};
document.querySelectorAll('[data-f]').forEach(e=>e.oninput=()=>{const v=+e.value;if(e.dataset.f=='h')S.hp=v;else S.aud[+e.dataset.f]=v;post()});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act){const f=/^f(\d):([-+]\d)$/.exec(g.act);if(f){const i=+f[1];if(i==5)S.hp=Math.max(0,Math.min(1,S.hp+ +f[2]*.1));else S.aud[i]=Math.max(0,Math.min(1,S.aud[i]+ +f[2]*.1));post()}else if(g.act=='bar'){S.bar=S.dir>0?1:0;S.dir=-S.dir;done();info={b:'tbar'};ui()}else press(g.act)}if(g.go)go(g.go)});
function loop(t){if(!document.hidden&&(run||t-last>(calm?1e9:90))){last=t;if(run){run.f=(t-T0)/run.ms;if(run.f>=1){run=null;S.push='';done();ui()}}draw(t/1000)}requestAnimationFrame(loop)}
new ResizeObserver(()=>parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')).observe($('#a'));
S.menu=1;ui();requestAnimationFrame(loop);window.__sim={S,V,press,go,act,cells,slot,lib,mem,get note(){return note},get run(){return run}};
})();
