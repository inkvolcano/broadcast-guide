/* Working copy of the SE-1200MU control software. Layout, names and values: the pictures in the instruction manual (page numbers in menus.js). */
(()=>{
const $=(q,e=document)=>e.querySelector(q),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PDF='http://resource.datavideo.com/Instruction_Manuals/SE-1200MU_E11_A4_EN.pdf',KN={k1:'Key 1',k2:'Key 2',d1:'DSK 1',d2:'DSK 2'},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const {M,P,B,OUT,SRC,own}=SE,{W,H,mk,rgb,css}=Pic;
/* ---------- state ---------- */
const V={};for(const m in M)for(const s in M[m].subs)for(const c of M[m].subs[s].c)if(c.d!==undefined&&!(c.id in V))V[c.id]=c.d;
const S={pgm:1,pst:2,ab:'k1',tr:'mix',key:{},on:{bgnd:1,ftbe:1},bar:0,dir:1,scr:'setup',sub:'main',inp:0,page:0,map:[1,2,3,4,5,6],xl:0,name:['Input 1','Input 2','Input 3','Input 4','Input 5','Input 6'],mode:Array(6).fill('Live'),field:Array(6).fill('Frame'),still:{},buf:Array(6).fill(null),mem:{},clip:0,ftb:0,ftbT:0,dskT:{d1:0,d2:0},stream:0};
for(const k in KN)S.key[k]={type:'',pip:0,self:0,split:0,src:0,fill:0,x:{},v:{}};
/* values that every keyer has for itself */
const PER=/^(k|m|c|ma|p|pb|pc)\./,get=id=>PER.test(id)?S.key[S.ab].v[id]??V[id]:id=='f.m'?(S.inp?S.mode[S.inp-1]:null):id=='f.f'?(S.inp?S.field[S.inp-1]:null):id=='x.on'?+!!S.remap:V[id],kv=(k,id)=>S.key[k].v[id]??V[id];
const set=(id,v)=>{if(PER.test(id))S.key[S.ab].v[id]=v;else if(id=='f.m'){const i=S.inp-1;if(v=='Freeze')S.buf[i]=snap(cur[S.map[i]]);S.mode[i]=v;if(v=='Still'&&!S.buf[i])S.buf[i]=null}else if(id=='f.f')S.field[S.inp-1]=v;else if(id=='x.on')S.remap=v;else V[id]=v;
 if(id=='pc.a')for(const q of 'lrtb')set('pc.'+q,v)};
let info=null,note='',pop=null,run=null,cur=[],last=0,T0=0;
const snap=c=>{const q=mk();c&&q.getContext('2d').drawImage(c,0,0);return q};

/* ---------- picture ---------- */
const src=[mk(),mk(),mk(),mk(),mk(),mk(),mk(),mk()],live=src.map(()=>mk());
function sources(t){for(let i=1;i<7;i++){const g=live[i].getContext('2d');Pic.source(g,i,t);cur[i]=live[i]}
 const g0=src[0].getContext('2d');g0.fillStyle='#000';g0.fillRect(0,0,W,H);const g7=src[7].getContext('2d');g7.fillStyle=css(rgb(V['b.l'],V['b.s'],V['b.h']));g7.fillRect(0,0,W,H);
 for(let i=1;i<7;i++){const g=src[i].getContext('2d'),m=S.mode[i-1];g.fillStyle='#000';g.fillRect(0,0,W,H);if(m=='Live')g.drawImage(live[S.map[i-1]],0,0);else if(m=='Clip')star(g,.5);else if(S.buf[i-1])g.drawImage(S.buf[i-1],0,0)}}
/* the clip in the manual is a growing blue star */
function star(g,f){g.save();g.translate(W/2,H/2);const r=f*560;g.beginPath();for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2,q=i%2?r*.577:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle='#1626d8';g.fill();g.restore()}
/* key picture of one keyer, already cut out */
function keyed(k){const K=S.key[k],c=mk(),g=c.getContext('2d',{willReadFrequently:true}),v=id=>kv(k,id);
 const two=K.type=='lin'&&K.split;g.drawImage(src[two?K.fill:K.src],0,0);
 if(K.type){const im=g.getImageData(0,0,W,H),d=im.data;let e=d;if(two){const q=mk().getContext('2d');q.drawImage(src[K.src],0,0);e=q.getImageData(0,0,W,H).data}
  const lift=v('k.lift')/100,gain=v('k.gain'),op=(K.type=='chroma'?v('c.op'):v('k.op'))/100,inv=v('k.inv'),hu=v('c.h'),half=v('c.ka')/2;
  for(let i=0;i<d.length;i+=4){let a;if(K.type=='chroma'){const r=e[i],G=e[i+1],b=e[i+2],mx=Math.max(r,G,b),mn=Math.min(r,G,b),df=mx-mn;let h=0;if(df)h=mx==r?((G-b)/df+6)%6*60:mx==G?((b-r)/df+2)*60:((r-G)/df+4)*60;let q=Math.abs(h-hu)%360;if(q>180)q=360-q;a=df>50&&q<half?0:1}
   else{a=Math.max(0,Math.min(1,(.2126*e[i]+.7152*e[i+1]+.0722*e[i+2])/255*gain+lift));if(inv)a=1-a}d[i+3]=a*op*255}
  g.putImageData(im,0,0);
  if(v('ma.on')){const x=v('ma.l')/100*W,y=v('ma.t')/100*H,r=W-v('ma.r')/100*W,b=H-v('ma.b')/100*H,o=mk().getContext('2d');if(r>x&&b>y)o.drawImage(c,x,y,r-x,b-y,x,y,r-x,b-y);g.clearRect(0,0,W,H);g.drawImage(o.canvas,0,0)}}
 else if(!K.pip)return null;return c}
function place(g,k,c){const K=S.key[k],v=id=>kv(k,id);if(!c)return;if(!K.pip)return g.drawImage(c,0,0);
 const z=v('p.z'),w=W*z,h=H*z,x=W/2+v('p.x')*W-w/2,y=H/2-v('p.y')*W-h/2,l=v('pc.l')/100*W,t=v('pc.t')/100*W,r=v('pc.r')/100*W,b=v('pc.b')/100*W,sw=W-l-r,sh=H-t-b;if(sw<=0||sh<=0||w<=0)return;const bw=v('pb.w')/100*w*.5;
 if(bw){g.fillStyle=css(rgb(v('pb.l'),v('pb.s'),v('pb.h')));g.fillRect(x+l*z-bw,y+t*z-bw,sw*z+2*bw,sh*z+2*bw)}if(K.type){g.save();g.beginPath();g.rect(x+l*z,y+t*z,sw*z,sh*z);if(bw)g.clearRect(x+l*z,y+t*z,sw*z,sh*z);g.restore()}
 g.drawImage(c,l,t,sw,sh,x+l*z,y+t*z,sw*z,sh*z)}
const tmp=[mk(),mk(),mk(),mk()];
function layer(c,bg,keys,cut){const g=c.getContext('2d');g.globalAlpha=1;g.drawImage(src[bg],0,0);for(const k of S.on.prio?['k2','k1']:['k1','k2'])if(keys[k])place(g,k,cut[k]);return c}
function mix(out,A,Bc,f){const g=out.getContext('2d');g.globalAlpha=1;g.drawImage(A,0,0);if(f<=0)return;const rev=!!S.on.rev;
 if(S.tr=='mix'){g.globalAlpha=f;g.drawImage(Bc,0,0);g.globalAlpha=1}
 else if(S.tr=='clip'){if(f>.5)g.drawImage(Bc,0,0);star(g,f<.5?f*2:(1-f)*2)}
 else{const n=V['w.n'],p=Pic.region(n,rev?1-f:f),t=mk(),q=t.getContext('2d'),soft=V['w.s']/100*70;/* the shape is the picture that comes in, or with Rev the one that leaves */
  const paint=(im,grow,col)=>{q.globalCompositeOperation='source-over';q.filter='none';q.clearRect(0,0,W,H);q.filter=soft>.5?`blur(${soft/2}px)`:'none';q.fillStyle=q.strokeStyle='#fff';q.fill(p);if(grow){q.lineWidth=grow;q.stroke(p)}q.filter='none';q.globalCompositeOperation='source-in';if(im)q.drawImage(im,0,0);else{q.fillStyle=col;q.fillRect(0,0,W,H)}g.drawImage(t,0,0)};
  if(rev)g.drawImage(Bc,0,0);const bw=V['w.b']&&f<1?V['w.w']/100*80:0;if(bw)paint(null,bw*2,'#fff');paint(rev?A:Bc,0)}}
const now=f=>Math.max(0,Math.min(1,f));
function draw(t){sources(t/1000);const cut={};for(const k in KN)if(S.on[k+'v']||S.on[k+'g']||S.dskT[k])cut[k]=keyed(k);
 const pg={k1:S.on.k1g,k2:S.on.k2g},pv={k1:S.on.k1v,k2:S.on.k2v},prog=run?.w=='me'?now(run.f):S.dir>0?S.bar:1-S.bar;
 const A=layer(tmp[0],S.pgm,pg,cut),Bb=layer(tmp[1],S.on.bgnd?S.pst:S.pgm,prog>0?nextKeys(pg,pv):pv,cut),test=S.on.tpv;
 const pgm=mk(),pvw=mk();mix(pgm,A,Bb,test?0:prog);if(test){mix(pvw,A,Bb,prog)}else pvw.getContext('2d').drawImage(Bb,0,0);
 const gp=pgm.getContext('2d'),gv=pvw.getContext('2d'),clean=snap(pgm),cleanV=snap(pvw),d1=[snap(pgm),snap(pvw)];
 for(const k of ['d1','d2']){const a=run?.w=='dsk'&&run.k.includes(k)?(run.to[k]?now(run.f):1-now(run.f)):+!!S.on[k+'g'];if(a>0&&cut[k]){gp.globalAlpha=a;place(gp,k,cut[k]);gp.globalAlpha=1;if(k=='d1')place(d1[0].getContext('2d'),k,cut[k])}if(S.on[k+'v']&&cut[k]){place(gv,k,cut[k]);if(k=='d1')place(d1[1].getContext('2d'),k,cut[k])}}
 if(S.ftbT>0){gp.fillStyle=`rgba(0,0,0,${S.ftbT})`;gp.fillRect(0,0,W,H)}cur[0]=pgm;
 /* multiview, page 24 */
 const c=$('#mv'),g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,960,640);const cell=(im,x,y,w,h,l,col)=>{g.drawImage(im,x+4,y+4,w-8,h-8);if(col){g.strokeStyle=col;g.lineWidth=6;g.strokeRect(x+4,y+4,w-8,h-8)}g.font='700 17px Arial';g.textAlign='center';const m=Math.max(96,g.measureText(l).width+16);g.fillStyle='#000';g.fillRect(x+w/2-m/2,y+h-34,m,24);g.fillStyle='#fff';g.fillText(l,x+w/2,y+h-16)};
 cell(pvw,0,0,480,282,'Preview');cell(pgm,480,0,480,282,'Program');for(let i=0;i<6;i++)cell(src[i+1],(i%4)*240,282+(i>3?180:0),240,176,(i+1)+'.'+S.name[i].slice(0,10),S.pgm==i+1?'#ee1c24':S.pst==i+1?'#22b14c':null);
 const O={MultiView:0,'PGM Out':pgm,'PVW Out':pvw,'PGM DSK1':d1[0],'PVW DSK1':d1[1],'Clean PGM':clean,'Clean PVW':cleanV};for(const i of [0,1]){const o=V['o.'+i],im=O[o]||(/^Input/.test(o)?src[+o.slice(6)]:c);cell(im,480+i*240,462,240,176,'SDI out '+(i+1),'#0a3cff')}
 body2()}
/* keys that are on the preview come in, keys that are on air leave: they change places */
const nextKeys=(g,v)=>({k1:v.k1||(g.k1&&!v.k1?0:0),k2:v.k2||0});

/* ---------- switching ---------- */
const swap=k=>{const a=S.on[k+'g'];S.on[k+'g']=S.on[k+'v'];S.on[k+'v']=a};
function done(){if(S.on.tpv)return;if(S.on.bgnd)[S.pgm,S.pst]=[S.pst,S.pgm];swap('k1');swap('k2');if(S.on.nrm&&S.tr=='wipe')S.on.rev=+!S.on.rev}
const ready=()=>{if(S.tr=='clip'&&!S.clip){note='Load a clip first: Clips, then Load Clip (page 40).';return 0}if(S.tr=='clip'&&!S.on.bgnd){note='For a clip, Bgnd must be on (page 40).';return 0}return 1};
const start=(w,frames,end,x={})=>{run={w,f:0,ms:Math.max(1,frames)*40,end,...x};T0=performance.now()};
function dsk(auto){const k=['d1','d2'].filter(k=>S.on[k+'v']||S.on[k+'g']);if(!k.length){note='First press DSK 1 Pvw or DSK 2 Pvw, so there is something to bring in (page 44).';return}const to={};k.forEach(q=>to[q]=S.on[q+'v']?1:0);const end=()=>k.forEach(swap);auto?start('dsk',V.dt,end,{k,to}):end()}
const keyOf=()=>S.key[S.ab],isDsk=()=>S.ab[0]=='d';
function press(id){note='';pop=null;info={b:own(id)||null};
 const K=keyOf(),m=/^([apq])(\d)$/.exec(id);
 if(id.startsWith('m-')){S.scr=id.slice(2);S.sub=S.scr=='setup'?'main':Object.keys(M[S.scr].subs)[0];S.page=0;if(S.scr=='inputs')S.inp=0;info={s:1};if(S.scr=='pip'&&isDsk())note='Picture in picture works with Key 1 and Key 2. Choose one of them under AUX BUSES.';if(S.scr=='chroma'&&isDsk())note='DSK 1 and DSK 2 cannot do a chroma key (page 44). Choose Key 1 or Key 2 under AUX BUSES.'}
 else if(m){const n=+m[2];if(m[1]=='p')S.pgm=n;else if(m[1]=='q')S.pst=n;else if(K.split==2)K.fill=n;else K.src=n}
 else if(KN[id])S.ab=id;
 else if(['luma','lin','chroma'].includes(id)){if(id=='chroma'&&isDsk())note='Not possible here: DSK 1 and DSK 2 only do a linear or luma key (page 44).';else K.type=K.type==id?'':id}
 else if(id=='pip'){if(isDsk())note='The manual makes a small picture with Key 1 or Key 2 (page 52).';else K.pip=+!K.pip}
 else if(id=='self'){K.self=+!K.self;K.split=0}else if(id=='split'){K.split=(K.split+1)%3;K.self=0}
 else if(['on','top','matte','lite'].includes(id))K.x[id]=+!K.x[id];
 else if(['mix','wipe','clip'].includes(id)){if(!run)S.tr=id}
 else if(id=='cut'){if(ready()&&!run)done()}
 else if(id=='auto'){if(ready()&&!run){start('me',V.me,()=>done())}}
 else if(id=='dcut')dsk(0);else if(id=='dauto'){if(!run)dsk(1)}
 else if(id=='ftb'){if(!S.on.ftbe)note='Press Enable first (page 42).';else if(!run){const to=+!S.ftb;S.ftb=to;start('ftb',V.ft,()=>{},{to})}}
 else if(id=='norm'){for(const [q,v] of [['p.x',.25],['p.y',.141],['p.z',.4]])K.v[q]=v}
 else if(/^u\d$/.test(id))recall(+id[1]);else if(id=='uL'){pad({l:'User Memory',id:'u.n',k:'int',r:[0,999]},v=>recall(v))}
 else if(id=='uS')note='The manual shows this button, and explains saving through User, Save Memory (page 72).';
 else if(id=='nrm'){S.on.nrm=+!S.on.nrm}
 else if(own(id)||id=='fine')S.on[id]=+!S.on[id];
 paint()}
const SNAP=['pgm','pst','ab','tr','map','name','mode','field','clip'];
function store(n){S.mem[n]={name:S.mem[n]?.name||'',s:structuredClone({...Object.fromEntries(SNAP.map(k=>[k,S[k]])),key:S.key,on:S.on,V})};note=`Saved in memory ${n}.`+(n==0?' The switcher starts with number 0.':'')}
function recall(n){const m=S.mem[n];if(!m){note=`Nothing is saved in memory ${n} yet. Save a setup first with User, Save Memory (page 72).`;return}const q=structuredClone(m.s);SNAP.forEach(k=>S[k]=q[k]);S.key=q.key;S.on=q.on;const keep=V['u.n'];Object.assign(V,q.V);V['u.n']=keep;note=`Memory ${n} is loaded.`}
function action(id,c){const n=V['s.n'],u=V['u.n'],i=+V['s.buf'].slice(6)-1;
 if(id=='uload')recall(u);else if(id=='usave')store(u);else if(id=='udel'){note=S.mem[u]?`Memory ${u} is deleted.`:`Memory ${u} is empty.`;delete S.mem[u]}
 else if(id=='uname'){if(!S.mem[u])note=`Save something in memory ${u} first.`;else keys('User '+u,S.mem[u].name,v=>S.mem[u].name=v)}
 else if(id=='sgrab'){S.grab=snap(cur[0]);note='The program picture is in the working memory. Now choose a number and click Save Still.'}
 else if(id=='ssave'){if(!S.grab)note='Click Grab Still first.';else{S.still[n]=S.grab;note=`Saved as still ${n}.`}}
 else if(id=='sload'){if(!S.still[n])note=`Still ${n} is empty. Use Grab and Save first.`;else{S.buf[i]=S.still[n];S.mode[i]='Still';note=`Input ${i+1} now shows still ${n}. For the live picture: Inputs, ${i+1}, Freeze, Live.`}}
 else if(id=='cload'){S.clip=V['cl.n'];S.mode[5]='Clip';note='The clip is loaded, on input 6. Now choose Clip under TRANSITION.'}
 else if(id=='r.on'){S.stream=1;note='The stream would start now. There is no network in this practice panel.'}else if(id=='r.off'){S.stream=0;note='The stream stops.'}
 else if(id=='nsave')note='On the real software the address is stored now.';
 else note='Not simulated. On the real software: '+c.what}

/* ---------- drawing the software ---------- */
const bt=([id,l,x,y],b)=>`<button class="b" data-b="${id}" style="--bx:${(x-b[0]).toFixed(1)};--by:${(y-b[1]).toFixed(1)}" ${/^(cut|auto|dcut|dauto|u.|norm)$/.test(id)?'':'aria-pressed="false"'}>${esc(l)}</button>`;
function build(){const colsM={aux:4,key:5,menu:7,ftb:2,src:8,tr:5,tc:4,dsk:2,joy:5,box:5};
 $('#pc').innerHTML='<div class="nm0" aria-hidden="true">DIGITAL VIDEO SWITCHER &nbsp; SE-1200</div><div id="scr"></div>'+['joy','box','aux','key','menu','ftb','src','tr','tc','dsk','bar'].map(p=>{const q=P[p],b=q.b;return `<div class="g" role="group" aria-label="${q.n}" ${p=='bar'?'id="bar"':''} style="--x:${b[0]};--y:${b[1]};--w:${b[2]};--h:${b[3]};--n:${colsM[p]||1}">${p=='bar'?'<div class="slot"></div><button class="h" role="slider" aria-label="T-bar" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100"></button>':`<h3>${q.n}</h3>`}${p=='joy'?'<div id="jp" role="application" aria-label="Joystick. Drag to move the small picture, or use the arrow keys."  tabindex="0"><i></i></div>':''}${p=='src'?q.rows.map(([n,y],r)=>`<i style="top:calc(var(--u)*${y-b[1]-6})">${n}</i>`+q.at.slice(r*8,r*8+8).map(a=>bt(a,b)).join('')).join(''):q.at.map(a=>bt(a,b)).join('')}</div>`}).join('')}
function lamps(){const K=keyOf(),air=S.on[S.ab+'g'],moving=(run?.w=='me')||(S.bar>0&&S.bar<1),L={};
 L[S.ab]='g';if(K.type)L[K.type]='g';if(K.pip)L.pip='g';if(K.self)L.self='g';if(K.split)L.split=K.split==1?'g':'y';for(const x in K.x)if(K.x[x])L[x]='g';
 L['m-'+S.scr]='g';L['a'+(K.split==2?K.fill:K.src)]=air?'r':'g';L['p'+S.pgm]='r';L['q'+S.pst]=moving&&!S.on.tpv?'y':'g';L[S.tr]='g';for(const x in S.on)if(S.on[x])L[x]='g';if(run?.w=='me')L.auto='r';if(run?.w=='dsk')L.dauto='r';if(S.ftb)L.ftb='r';for(let i=1;i<9;i++)if(S.mem[i])L['u'+i]='g';
 document.querySelectorAll('[data-b]').forEach(b=>{const l=L[b.dataset.b];b.className='b'+(l?' '+l+'1':'');if(b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed',!!l)});const h=$('#bar .h'),mo=document.body.classList.contains('m');h.style.top=`calc(${20+S.bar*56}% - ${mo?10:0}px)`;h.setAttribute('aria-valuenow',Math.round(S.bar*100))}
const fmt=c=>{const v=get(c.id);return v==null?'–':c.k=='sw'?(v?'On':'Off'):c.k=='list'?(c.noNum?(c.noNum==9?(v=='1080i/50'?'3: ':''):v==c.d?'1: ':''):c.v.length==1||c.v.indexOf(v)>=0?(c.v.indexOf(v)+1)+': ':'')+v:c.k=='num'||c.k=='dial'?(+v).toFixed(c.dec):v};
function cellH(c){const v=get(c.id),n=c.n||c.l;let h;if(c.k=='act')h=`<em>${esc(c.t)}</em>`;else if(c.k=='num'){const [a,b]=c.r,z=now((0-a)/(b-a)),q=now((v-a)/(b-a));h=`<em><span class="big">${fmt(c)}</span><span class="sl"><u style="left:${Math.min(z,q)*100}%;width:${Math.max(.02,Math.abs(q-z))*100}%"></u></span><span class="rg"><span>${a}</span><span>${(a+b)/2}</span><span>${b}</span></span></em>`}
 else if(c.k=='dial')h=`<em>${fmt(c)}<span class="dl"><u style="transform:rotate(${v}deg)"></u></span></em>`;else if(c.k=='int')h=`<em><span class="big">${esc(v)}</span></em>`;else h=`<em>${esc(fmt(c))}</em>`;
 return `<button class="c ${c.k=='sw'&&v||info?.c==c.id?'sel':''}" data-c="${c.id}" style="grid-column:${c.c+1};grid-row:1" aria-label="${esc(n+(c.k=='act'?' '+c.t:', '+fmt(c)))}"><span>${esc(c.l)}</span>${h}</button>`}
function side(){const m=M[S.scr],e=Object.entries(m.subs);if(S.scr=='setup'){const ie=m.subs[S.sub].ie;return e.filter(([,s])=>s.n&&(ie?s.ie:!s.ie))}if(S.scr=='inputs')return e.filter(([,s])=>!s.in||S.inp);return e.filter(([,s])=>s.n&&!s.nomenu)}
function wheelH(pre){const chroma=pre=='c.',l=get(pre+'l'),s=chroma?100:get(pre+'s'),h=get(pre+'h'),q=rgb(l,s,h),f=rgb(100,s,h);return `<div class="cw"><canvas id="wh" width="200" height="200" role="img" aria-label="Colour wheel"></canvas><div class="lb" style="background:linear-gradient(${css(f)},#000)"><u style="top:${100-l}%"></u>${[100,80,60,40,20,0].map(n=>`<small style="top:${100-n}%">${n}%</small>`).join('')}</div><div class="rgb">Red<span>${q[0]}</span>Green<span>${q[1]}</span>Blue<span>${q[2]}</span><i style="background:${css(q)}"></i></div></div>`}
const box=(l,t,r,b)=>`<svg viewBox="0 0 320 180" style="width:46cqw"><rect x="1" y="1" width="318" height="178" fill="none" stroke="#d5dcf0" stroke-dasharray="3 3"/><rect x="${l*320}" y="${t}" width="${Math.max(0,320-(l+r)*320)}" height="${Math.max(0,180-t-b)}" fill="#a9a4f0"/></svg>`;
function bodyH(s){const b=s.body||'';
 if(!s.pic&&!s.ie&&s!==M.setup.subs.ie||s.ie&&!s.pic)return `<p>The manual does not show a picture of this page, so it is not drawn here.</p>${s.what?`<p>${esc(s.what)}</p>`:''}`;
 if(b.startsWith('wheel:'))return wheelH(b.slice(6));
 if(b=='curve')return '<svg viewBox="0 0 160 160" style="width:21cqw" aria-hidden="true"><path d="M0 0H160V160H0ZM40 0V160M80 0V160M120 0V160M0 40H160M0 80H160M0 120H160" fill="none" stroke="#0a0f1c" stroke-width="2"/><path d="M0 160L160 0" stroke="#9db8e6" stroke-width="2"/><circle cx="1" cy="159" r="5" fill="#fff"/><circle cx="159" cy="1" r="5" fill="#fff"/></svg>';
 if(b=='two')return '<div style="display:flex;gap:2cqw"><canvas id="w1" width="200" height="200" style="width:22cqw"></canvas><canvas id="w2" width="200" height="200" style="width:22cqw"></canvas></div>';
 if(b=='mask')return box(get('ma.l')/100,get('ma.t')*1.8,get('ma.r')/100,get('ma.b')*1.8);if(b=='crop')return box(get('pc.l')/100,get('pc.t')*3.2,get('pc.r')/100,get('pc.b')*3.2);
 if(b=='pos'){const z=get('p.z'),x=160+get('p.x')*320,y=90-get('p.y')*320;return `<svg viewBox="-60 -30 440 240" style="width:58cqw"><rect width="320" height="180" fill="none" stroke="#d5dcf0" stroke-dasharray="3 3"/><rect x="${x-160*z}" y="${y-90*z}" width="${320*z}" height="${180*z}" fill="none" stroke="#fff"/><path d="M${x-20} ${y}h40M${x} ${y-20}v40" stroke="#fff"/></svg>`}
 const arrows='<button class="ar" data-pg="-1" style="grid-row:1" aria-label="Previous page">▲</button><button class="ar" data-pg="1" style="grid-row:4" aria-label="Next page">▼</button>';
 if(b=='wipes')return `<div class="wg">${Array.from({length:16},(_,i)=>{const n=S.page%2*16+i+1;return `<button data-w="${n}" aria-pressed="${V['w.n']==n}" aria-label="Wipe ${n}" style="grid-column:${i%4+1};grid-row:${(i>>2)+1}"><canvas data-th="${n}"></canvas>${n}</button>`}).join('')}${arrows}</div>`;
 if(b=='mem'||b=='stills'||b=='clips'){const D=b=='mem'?S.mem:b=='stills'?S.still:{1:1,2:1},key=b=='mem'?'u.n':b=='stills'?'s.n':'cl.n',ns=Object.keys(D).map(Number).sort((a,c)=>a-c).slice(S.page*16,S.page*16+16);return `<div class="wg st">${Array.from({length:16},(_,i)=>{const n=ns[i];return `<button ${n==null?'disabled':`data-n="${n}" data-k="${key}"`} aria-pressed="${n!=null&&V[key]==n}" aria-label="${n==null?'Empty':'Number '+n}" style="grid-column:${i%4+1};grid-row:${(i>>2)+1}"><span style="width:24%">${n??''}</span>${b=='mem'||n==null?'<i></i>':`<canvas width="192" height="100" data-im="${b[0]}${n}"></canvas>`}${b=='mem'&&n!=null?`<span class="nm">${esc(D[n].name.slice(0,10))}</span>`:''}</button>`}).join('')}${arrows}</div>`}
 if(b=='sections')return `<div>Memory Sections</div><div class="sec">${['Enable','Switcher','P-in-P','MultiViewer','Inputs','Audio','Switcher Src','Flex Src Src','Aux Bus','Outputs'].map(t=>`<span>${t}</span>`).join('')}</div>`;
 if(b=='inputs')return `<div class="ig">${[1,2,3,4,5,6].map(n=>`<button data-in="${n}" aria-pressed="${S.inp==n}">${n}</button>`).join('')}</div>`;
 if(b=='xpt')return `<div>Input</div><div class="xp"><div>${[1,2,3,4,5,6].map(n=>`<button data-xu="${n}" aria-label="Input ${n}">${n}</button>`).join('')}</div><svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">${S.map.map((m,i)=>`<path d="M${m*50-25} 0L${i*50+25} 60" stroke="${S.xl==i+1?'#42d6ea':'#dfe6f4'}" fill="none"/>`).join('')}</svg><div>${[1,2,3,4,5,6].map(n=>`<button data-xl="${n}" class="${S.xl==n?'on':''}" aria-label="Source button ${n}">${n}</button>`).join('')}</div><p style="text-align:left;margin-top:1.2cqw;font-weight:700"><span style="border:1px solid #dfe6f4;padding:.3cqw .8cqw">Off</span> Crosspoint Select</p></div>`;
 if(b=='info')return `<div class="inf"><b>PC Controller</b><span>Software Version</span><span>v1.2.2.8</span><span>Ethernet Addr</span><span>${esc(V['n.t'])}</span><b>Processor Unit</b><span>Software Version</span><span>v1.2.2.8</span><span>FPGA Version</span><span>2016-03-15</span><span>IP Addr</span><span>192.168.100.101</span><span>Network Mask</span><span>255.255.255.0</span><span>Gateway</span><span>192.168.100.1</span><span>Free Space</span><span>884 Frames</span></div>`;
 return ''}
/* parts of the screen that are pictures */
function body2(){const w=$('#wh');const mark=(c,ls,cr)=>{const g=c.getContext('2d');g.clearRect(0,0,200,200);g.drawImage(Pic.wheel(),0,0);g.strokeStyle='#111';g.lineWidth=2;for(const a of ls||[]){const q=a*Math.PI/180;g.beginPath();g.moveTo(100,100);g.lineTo(100+Math.sin(q)*93,100-Math.cos(q)*93);g.stroke()}if(cr){const q=cr[0]*Math.PI/180,r=cr[1]*.9,x=100+Math.sin(q)*r,y=100-Math.cos(q)*r;g.beginPath();g.moveTo(x-13,y);g.lineTo(x+13,y);g.moveTo(x,y-13);g.lineTo(x,y+13);g.stroke()}};
 const pre=(M[S.scr].subs[S.sub].body||'').slice(6);if(w)mark(w,0,[get(pre+'h'),pre=='c.'?100:get(pre+'s')]);if($('#w1')){const h=get('c.h');mark($('#w1'),[h-get('c.ka')/2,h+get('c.ka')/2]);const a=get('c.ca')/2;mark($('#w2'),[h-a,h+a])}
 document.querySelectorAll('[data-im]').forEach(c=>{const k=c.dataset.im,g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,192,100);if(k[0]=='s')g.drawImage(S.still[k.slice(1)],0,0,192,100);else{g.save();g.scale(.5,.46);star(g,.32);g.restore();}})}
const title=s=>(s.t||'').replace('*',KN[S.ab]).replace('#',S.inp);
function screen(){const m=M[S.scr],s=m.subs[S.sub],sd=side(),foc=document.activeElement?.closest?.('#scr')&&[...document.activeElement.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join('');
 $('#scr').innerHTML=`<div class="s"><div class="hd"><b>datavideo SE-1200</b><span>M/E&nbsp; ${V.me} &nbsp;DSK&nbsp; ${V.dt} &nbsp;FTB&nbsp; ${V.ft}</span></div><div class="mid"><div class="sd ${sd.length<5&&S.scr!='inputs'?'t':''}">${sd.map(([k,q])=>`<button data-s="${k}" aria-current="${k==S.sub}">${esc(q.n)}</button>`).join('')}</div><div class="bd"><b>${esc(title(s))}</b>${bodyH(s)}</div></div><div class="ft">${s.c.filter(()=>s.pic).map(cellH).join('')}</div>${pop?.h||''}</div>`;
 document.querySelectorAll('[data-th]').forEach(c=>Pic.thumb(c,+c.dataset.th));if(!s.pic&&s.c.length&&!pop){/* documented settings without a picture: plain choice */$('.bd').insertAdjacentHTML('beforeend',s.c.map(c=>c.r?`<label class="pr"><span>${esc(c.l)}</span><input type="range" data-pr="${c.id}" min="${c.r[0]}" max="${c.r[1]}" value="${V[c.id]}"><output>${V[c.id]} ${c.u||''}</output></label>`:`<div class="ig" style="grid-template-columns:1fr 1fr;width:60%">${c.v.map(v=>`<button data-pl="${v}" data-pc="${c.id}" aria-pressed="${V[c.id]==v}">${v}</button>`).join('')}</div>`).join(''))}
 if(pop?.focus)$(pop.focus)?.focus({preventScroll:true});else if(foc)$('#scr '+foc)?.focus({preventScroll:true});body2()}
function why(){let h='',s=M[S.scr].subs[S.sub];const pg=p=>`<p>${[].concat(p||[]).map(n=>`<a href="${PDF}#page=${n}" target="_blank" rel="noopener">Manual, page ${n}</a>`).join('')}</p>`;
 if(info?.c){const c=s.c.find(c=>c.id==info.c);if(c)h=`<h2>${esc(c.n||(c.k=='act'?c.t:c.l=='Bot'?'Bottom':c.l))}</h2><p>${esc(c.what)}</p>${c.warn?`<p><b>Watch out.</b> ${esc(c.warn)}</p>`:''}${/^c\.(kf|kb|hi|lo|bs|ca|cs|l)$/.test(c.id)?'<p>You can change it here, but the practice picture does not show the effect.</p>':''}${pg(c.p)}`}
 else if(info?.b){const b=B[info.b];h=`<h2>${esc(b[0])}</h2><p>${esc(b[1])}</p>${b[3]?`<p>${esc(b[3])}</p>`:''}${pg(b[2])}`}
 if(!h&&info)h=`<h2>${esc(M[S.scr].n+(s.n&&s.n!=M[S.scr].n?', '+s.n:''))}</h2><p>${esc(s.what||'Click a value at the bottom of the screen to change it. Each one is explained here.')}</p>${pg(s.pic||s.p)}`;
 $('#why').innerHTML=(note?`<p class="n">${esc(note)}</p>`:'')+(h||'<h2>Practice with the control software</h2><p>The SE-1200MU has no buttons of its own. You work it with a program on a Windows computer or a Mac; this is the Windows one. Click any button to use it and to read what it does.</p><p>Try this: click 3 on the PRESET row, then Auto.</p>')}
function paint(){lamps();screen();why();kick();parent.postMessage({sim:{state:{pgm:S.pgm,pst:S.pst},h:document.documentElement.offsetHeight}},'*')}

/* ---------- key pad, keyboard, lists ---------- */
function pad(c,ok){let t='';const v0=c.id&&get(c.id),show=()=>{pop={h:`<div class="pop"><div class="kp" role="dialog" aria-label="${esc(c.pad||c.n||c.l)}"><header>${esc(c.pad||c.n||(c.l=='Bot'?'Bottom':c.l))}<small>Current ${esc(fmt({...c,dec:c.dec||0}))}</small><output>${esc(t||'')}</output></header><div class="ks">${['7','8','9','*','Delete','4','5','6','/','','1','2','3','+','Cancel','0','.','-/+','-','Enter'].map(k=>k?`<button data-p="${k}" ${/^[*/+-]$/.test(k)?'disabled':''} class="${k.length>3?'t':''}">${k}</button>`:'<span></span>').join('')}</div></div></div>`,
  key(k){if(/^[0-9.]$/.test(k)){if(k!='.'||!t.includes('.'))t=(t+k).slice(0,8)}else if(k=='-/+')t=t[0]=='-'?t.slice(1):'-'+t;else if(k=='Delete')t=t.slice(0,-1);else if(k=='Cancel'){pop=null;return paint()}else if(k=='Enter'){pop=null;const v=parseFloat(t);if(!isNaN(v)){let q=v;if(c.r&&(v<c.r[0]||v>c.r[1])){q=Math.max(c.r[0],Math.min(c.r[1],v));note=`The manual shows ${c.r[0]} to ${c.r[1]} for this value.`}else if(!c.r&&v<0)q=0;if(c.k=='int')q=Math.round(q);set(c.id,q);ok?.(q)}return paint()}show()},focus:pop?`[data-p="${CSS.escape(pop.lastK||'')}"]`:'[data-p="7"]'};screen()};show()}
const ROWS=[["` ¬","1 !",'2 "',"3 £","4 $","5 %","6 ^","7","8 *","9 (","0 )","- _","= +"],["Q","W","E","R","T","Y","U","I","O","P","[ {","] }","Back"],["A","S","D","F","G","H","J","K","L","; :","' @","# ~","Enter"],["\\ |","Z","X","C","V","B","N","M",", <",". >","/ ?","Space","Shift"]];
function keys(t0,v,ok){let t=v||'',up=0;const show=()=>{pop={h:`<div class="pop"><div class="kp w" role="dialog" aria-label="Keyboard"><header>${esc(t0)}<small>${esc(v)}</small><output>${esc(t)}</output></header><div class="ks">${ROWS.flat().map(k=>`<button data-p="${esc(k)}" class="${k.length>3?'t':''}">${esc(k)}</button>`).join('')}</div></div></div>`,key(k){if(k=='Enter'){pop=null;ok(t);return paint()}if(k=='Back')t=t.slice(0,-1);else if(k=='Shift')up=!up;else if(t.length<16)t+=k=='Space'?' ':k.includes(' ')?k.split(' ')[+up]:up?k:k;show()}};screen()};show()}
function drop(c){const col=c.c;pop={h:`<div class="dd" role="listbox" style="left:${col*20}%">${c.v.map((v,i)=>`<button data-o="${esc(v)}" aria-current="${get(c.id)==v}">${c.noNum?'':(i+1)+': '}${esc(v)}</button>`).join('')}</div>`,c,focus:'.dd [aria-current=true]'};screen()}

/* ---------- input ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(pop&&!e.target.closest('.kp,.dd')){pop=null;screen()}return}const d=b.dataset;
 if(d.b)return press(d.b);if(d.p!=null){pop.lastK=d.p;return pop.key(d.p)}note='';
 if(d.o!=null){const c=pop.c;pop=null;set(c.id,d.o);if(c.id=='o.0'||c.id=='o.1'||c.id=='o.2')if(![0,1,2].some(i=>V['o.'+i]=='MultiView'))note='No output carries the multiview now. The manual advises to keep at least one (page 25).';return paint()}
 if(pop&&!d.p){pop=null}
 if(d.s){const t=M[S.scr].subs[d.s].go||d.s;S.sub=t;S.page=0;info={s:1};return paint()}
 if(d.c){const s=M[S.scr].subs[S.sub],c=s.c.find(q=>q.id==d.c);info={c:c.id};if(c.k=='act'){action(c.id,c);paint()}else if(c.k=='sw'){set(c.id,+!get(c.id));paint()}else if(c.k=='list'){paint();drop(c)}else if(c.k=='text'){paint();pad2(c)}else{paint();pad(c)}return}
 if(d.w){V['w.n']=+d.w;info={c:'w.n'};return paint()}if(d.pg){const n=S.sub=='wipe'?2:Math.max(1,Math.ceil(Object.keys(S.scr=='user'?S.mem:S.scr=='stills'?S.still:{}).length/16));S.page=Math.max(0,Math.min(n-1,S.page+ +d.pg));return paint()}
 if(d.n){V[d.k]=+d.n;return paint()}
 if(d.in){const n=+d.in,again=S.inp==n;S.inp=n;info={s:1};note=again?'':`Input ${n} is chosen. Click it once more to change its name.`;paint();if(again)keys('Input '+n,S.name[n-1],v=>S.name[n-1]=v||'Input '+n);return}
 if(d.xl){S.xl=S.xl==d.xl?0:+d.xl;info={s:1};return paint()}if(d.xu){if(!S.remap)note='Enable Remap is Off. In the manual’s picture of a changed crosspoint it is On.';else if(!S.xl)note='First click a number in the lower row.';else{S.map[S.xl-1]=+d.xu;S.xl=0}info={s:1};return paint()}
 if(d.pl){V[d.pc]=d.pl;info={s:1};return paint()}});
/* the address is typed on the key pad */
function pad2(c){let t=V[c.id];const show=()=>{pop={h:`<div class="pop"><div class="kp" role="dialog" aria-label="Address"><header>${esc(c.l)}<small>Current ${esc(V[c.id])}</small><output>${esc(t)}</output></header><div class="ks">${['7','8','9','','Delete','4','5','6','','','1','2','3','','Cancel','0','.','','','Enter'].map(k=>k?`<button data-p="${k}" class="${k.length>3?'t':''}">${k}</button>`:'<span></span>').join('')}</div></div></div>`,key(k){if(k=='Delete')t=t.slice(0,-1);else if(k=='Cancel'){pop=null;return paint()}else if(k=='Enter'){pop=null;if(/^(\d{1,3}\.){3}\d{1,3}$/.test(t))V[c.id]=t;else note='That is not a complete address.';return paint()}else t=(t+k).slice(0,15);show()}};screen()};show()}
/* keys of the computer keyboard, page 23. The table prints E twice; the drawing has A S D F G H J K for the PROGRAM row */
const KEYS={a:'qwertyui',p:'asdfghjk',q:'zxcvbnm,'};
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&pop){pop=null;return paint()}if(!pop&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)){if(e.key==' '){e.preventDefault();return press('cut')}for(const r in KEYS){const i=KEYS[r].indexOf(e.key.toLowerCase());if(i>=0&&e.key.length==1)return press(r+i)}}if(pop?.key&&!e.ctrlKey&&!e.metaKey&&$('.kp:not(.w)')){if(/^[0-9.]$/.test(e.key)){e.preventDefault();pop.key(e.key)}else if(e.key=='Backspace'){e.preventDefault();pop.key('Delete')}else if(e.key=='Enter'&&!e.target.closest('[data-p]')){e.preventDefault();pop.key('Enter')}}});
/* T-bar */
let grab=0;const barTo=y=>{const r=$('#bar').getBoundingClientRect();moveBar((y-r.top-r.height*.24)/(r.height*.56))};
function moveBar(f){f=now(f);if(run?.w=='me')return;if(!ready()){info={b:'clip'};return paint()}const home=S.dir>0?0:1;S.bar=f;info={b:'tbar'};if(f==1-home){done();S.dir=-S.dir;paint()}else{lamps();why();kick()}}
/* ---------- joystick ---------- */
const jog=(dx,dy,z)=>{const K=keyOf(),f=S.on.fine?.25:1;if(isDsk())note='Choose Key 1 or Key 2 first.';else{note='';const lim=(v,a,b)=>+Math.max(a,Math.min(b,v)).toFixed(3);if(z)K.v['p.z']=lim(get('p.z')+dx*f,0,1);else{K.v['p.x']=lim(get('p.x')+dx*f,-1,1);K.v['p.y']=lim(get('p.y')-dy*f,-1,1)}}info={b:'joy'};if(S.scr=='pip')screen();why();kick()};
function wire(){const bar=$('#bar'),jp=$('#jp'),k=$('#jp i');bar.addEventListener('pointerdown',e=>{grab=1;bar.setPointerCapture(e.pointerId);barTo(e.clientY)});bar.addEventListener('pointermove',e=>grab&&barTo(e.clientY));bar.addEventListener('pointerup',()=>{grab=0;paint()});bar.addEventListener('pointercancel',()=>grab=0);
 bar.addEventListener('keydown',e=>{const d={ArrowDown:.1,ArrowUp:-.1}[e.key];if(d){e.preventDefault();moveBar(Math.round((S.bar+d)*10)/10)}});
 let j=null;jp.addEventListener('contextmenu',e=>e.preventDefault());jp.addEventListener('pointerdown',e=>{jp.setPointerCapture(e.pointerId);j=[e.clientX,e.clientY,e.button==2]});jp.addEventListener('pointermove',e=>{if(!j)return;const dx=e.clientX-j[0],dy=e.clientY-j[1];k.style.transform=`translate(${Math.max(-18,Math.min(18,dx))}px,${Math.max(-18,Math.min(18,dy))}px)`;jog((e.movementX||0)*.006,(e.movementY||0)*.006,j[2])});const up=()=>{j=null;k.style.transform='';};jp.addEventListener('pointerup',up);jp.addEventListener('pointercancel',up);
 jp.addEventListener('keydown',e=>{const q={ArrowLeft:[-.02,0],ArrowRight:[.02,0],ArrowUp:[0,-.02],ArrowDown:[0,.02]}[e.key];if(q){e.preventDefault();jog(q[0],q[1],e.shiftKey)}});
 document.addEventListener('pointerdown',e=>{if(e.target.id!='wh')return;const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*200-100,y=(e.clientY-r.top)/r.height*200-100,pre=M[S.scr].subs[S.sub].body.slice(6);set(pre+'h',+((Math.atan2(x,-y)*180/Math.PI+360)%360).toFixed(2));if(pre!='c.')set(pre+'s',+Math.min(100,Math.hypot(x,y)/.9).toFixed(2));paint()})}

/* ---------- clock: full speed during a transition, slow otherwise ---------- */
let raf=0,vis=true;const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
function tick(t){raf=0;if(run){run.f=(performance.now()-T0)/run.ms;if(run.w=='ftb')S.ftbT=run.to?now(run.f):1-now(run.f);if(run.f>=1){const r=run;run=null;r.end();paint()}}
 last=t;draw(calm?0:t);if(run)kick()}
setInterval(()=>{if(!calm&&vis&&!document.hidden)kick()},160);new IntersectionObserver(e=>vis=e[0].isIntersecting).observe($('#mv'));

/* ---------- start and bridge to the guide ---------- */
function go(g){const a=g.split(':');if(a[0]=='b'){note='';info={b:own(a[1])||a[1]};if(a[1]=='bar')info={b:'tbar'};paint();const el=a[1]=='bar'?$('#bar .h'):$(`[data-b="${a[1]}"]`);el?.focus({preventScroll:true});if(el&&document.body.classList.contains('m'))el.scrollIntoView({block:'center'});return}
 const [m,s,c]=a.slice(1);if(m=='pip'||m=='chroma')if(isDsk())S.ab='k1';S.scr=m;S.sub=s;S.page=0;pop=null;note='';if(m=='inputs'&&M[m].subs[s].in&&!S.inp)S.inp=1;info=c?{c}:{s:1};paint()}
build();wire();const fit=()=>{const n=$('#sw').clientWidth<860;if(document.body.classList.contains('m')!=n){document.body.classList.toggle('m',n)}lamps()};fit();new ResizeObserver(()=>{fit();parent.postMessage({sim:{h:document.documentElement.offsetHeight}},'*')}).observe($('#a'));paint();
window.__sim={S,V,press,go,get run(){return run}};
document.addEventListener('input',e=>{const i=e.target.dataset?.pr;if(i){V[i]=+e.target.value;const o=e.target.nextElementSibling;o.textContent=o.textContent.replace(/^-?\d+/,V[i])}});
document.addEventListener('change',e=>{const i=e.target.dataset?.pr;if(i){info={s:1};paint();$(`[data-pr="${i}"]`)?.focus({preventScroll:true})}});
addEventListener('message',e=>{const g=e.data?.guide;if(!g)return;if(g.act)g.act.split(',').forEach(a=>press(a));if(g.go)go(g.go)});
})();
