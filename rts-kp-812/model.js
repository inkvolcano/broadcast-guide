/* 3D model of the RTS KP-812, KP-612 and KP-412 keypanels: rack, desktop and handset versions. Sizes in mm, S = units per mm.
   Front and back measured from the reference views in the manuals (KP-812 p. 15 to 17) and from the drawing in the KP-612 data sheet; colours and curves from the photos on the covers of the manuals.
   Built on RUKit (rts-rvon-io/ru.js) and TWKit (rts-ps-20/tw.js). Needs HDParts and KP1. */
function KP1Model(k,id){
const q=KP1.kind(id),dark=q.rack&&!q.light,silver=id=='d8'||id=='h8',S=q.rack?.024:q.hand?.031:.036,DEP=q.rack?190.5:q.hand?299:193.6;
const R=RUKit(k,{s:S,dep:DEP,bw:444.8,case:q.rack?'#454547':silver?'#4f5049':'#29292c',face:q.light?'#6f6a5a':'#141517'}),{T,P,m,F,B,root,holed,circ,rr,bb,HOLE,BLACK,ZN}=R,{put,cy,rg,rb,C}=P;
const CASEM=R.CASE,INK=dark?'#d9c696':'#26282a',GRN=dark?'#e6d5a4':'#0d8f6c',GRAY=m('#25272a',.55),CLR=m('#55574f',.28),WHT=m(q.light?'#8f8b7a':'#8a8b85',.5);
const add=(g,pid,o,x,y,z=0,e={})=>put(g,pid?k.part(pid,o,{zoom:4,...e}):o,x,y,z);
const V={}; // height of the case, slope
/* ---------- brushed plate of the desktop models ---------- */
const brushed=()=>{const c=document.createElement('canvas');c.width=512;c.height=512;const g=c.getContext('2d');g.fillStyle='#d6d6d6';g.fillRect(0,0,512,512);let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){const v=195+Math.floor(rnd()*60);g.fillStyle=`rgba(${v},${v},${v},.5)`;g.fillRect(rnd()*512-60,rnd()*512,40+rnd()*200,1)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/(6),1/(6));const a=k.mat(silver?'#55534a':'#5c564f',{metalness:.35,roughness:.42});a.map=t;return a};
/* ---------- layout of each version, all in mm from the middle of the front ---------- */
const lin=(cx,cy,sx,sy=sx)=>(x,y)=>[(x-cx)/sx,(cy-y)/sy],L={};
const pit=[0,17.96,35.9,53.86];
if(q.rack){const f=lin(986.5,249.5,3.786);L.f=f;L.disp=[401,730.5,1059.5].map(x=>f(x,q.lever?0:250)).map(([x,y])=>[x,q.lever?10.4:y]);L.keys=[300,628,957].map(x=>f(x,0)[0]);L.kl=f(0,196)[1];L.kt=f(0,302)[1];L.kv=-8.6;
 L.src=[199,233,267,301].map(y=>f(1249,y));L.sel=f(1324,204);L.vol=f(1326,297);L.vr=10.9;L.pg=[199,233,267,301].map(y=>f(1417,y));L.pad=[[1484,1542,1599,1657].map(x=>f(x,0)[0]),[200,234,267,301].map(y=>f(0,y)[1])];L.mic=f(200,250);L.pm=[f(223,193),f(223,206)];L.hs=f(1764,250);L.tiny=[185.5,-4.4];
 L.ltx=[[f(567,0)[0],q.lever?-4.8:f(0,197)[1],q.lever?-13:f(0,302)[1]],[f(897,0)[0],q.lever?-4.8:f(0,197)[1],q.lever?-13:f(0,302)[1]]];L.rts=[f(1750,187),f(1760,206)];L.hsx=f(1764,312);L.micx=f(201,303);L.srcn=['Speaker','Headset','MTX','AUX'];L.pw=1}
else if(!q.hand){const f=lin(597.5,488,4.212);L.f=f;L.disp=[[235.5,695],[608,695],[980,695]].map(a=>f(...a));L.keys=[116,488,861].map(x=>f(x,0)[0]);L.kl=f(0,634)[1];L.kt=f(0,757)[1];
 if(q.lever){L.disp=L.disp.map(([x])=>[x,f(0,665)[1]]);L.kv=f(0,745)[1]}
 L.src=[424,463,502,541].map(y=>f(567,y));L.sel=f(654,414);L.vol=f(654,541);L.vr=10.7;L.pg=[424,463,502,541].map(y=>f(746,y));L.pad=[[827,895,963,1031].map(x=>f(x,0)[0]),[420,461,501,542].map(y=>f(0,y)[1])];L.mic=f(1120,348);L.pm=[f(1042,340),f(1042,356)];L.hs=f(1123,219);L.tiny=[f(1066,0)[0],f(0,500)[1]];
 const yl=q.lever?L.kv+4.4:f(0,638)[1],yt=q.lever?L.kv-4.4:f(0,760)[1];L.ltx=[[f(419,0)[0],yl,yt],[f(793,0)[0],yl,yt]];L.rts=[f(202,301),f(222,359)];L.hsx=f(1022,219);L.micx=f(1122,412);L.srcn=['Speaker','Headset','MTX','AUX'];L.pw=1.04}
else{const f=lin(701,654,3.2);L.f=f;L.disp=[541.5,754.5,967.5].map(y=>f(862,y));L.keys=[774,774,774].map(x=>f(x,0)[0]);L.klh=[[492,590],[705,803],[918,1016]].map(a=>a.map(y=>f(0,y)[1]));
 L.src=[330,361,392,423].map(y=>f(677,y));L.sel=f(747,326);L.vol=f(747,420);L.vr=11.2;L.pg=[330,361,392,423].map(y=>f(832,y));L.pad=[[895,948,1001,1055].map(x=>f(x,0)[0]),[331,364,397,430].map(y=>f(0,y)[1])];L.mic=f(1099,277);L.pm=[f(1040,271),f(1040,283)];L.hs=f(1107,995);L.tiny=[f(1086,0)[0],f(0,392)[1]];
 L.rts=[f(613,620),f(628,664)];L.hsx=f(1107,1064);L.micx=f(1107,322);L.srcn=['Speaker','Headset','MTX IN','AUX IN'];L.pw=1.08}
const wn=L.disp.map(([x,y])=>rr(x,y,77.2,14.8,3.4,6)),hol=q.lever?L.keys.flatMap(x=>pit.map(d=>rr(x+d,L.kv,12.4,21,5.8,8))):[];
/* ---------- case ---------- */
let FACEZ=0;
if(q.rack){R.plate([...wn,...hol,circ(...L.mic,6.4),circ(...L.hs,9.4)]);R.box();put(F,bb(440,43,.1,HOLE),0,0,-3.2);
 const t=k.face(root,'top',0,21.5*S,-DEP*S);for(const x of [-205,0,205])R.phil(t,x,-8,0,2.4)}
else{const H=q.hand?86:78.7,W=287,p0=[DEP-6,H-1],p1=[20,44],a=Math.atan2(p0[1]-p1[1],p0[0]-p1[0]);V.H=H;root.position.y=-H/2*S;
 const nose=[];for(let i=0;i<=14;i++){const t=i/14*Math.PI/2;nose.push([20-20*Math.sin(t),20+25*Math.cos(t)])}for(let i=1;i<=10;i++){const t=i/10*Math.PI/2;nose.push([14-14*Math.cos(t),20-20*Math.sin(t)])}
 const side=(d)=>[[DEP,0],[DEP,H],[p0[0],H],[p0[0],p0[1]-d],[p1[0],p1[1]-d],...(d?[[p1[0],p1[1]+1]]:[]),...nose],ex=(pts,w,x,mt,b)=>{const o=k.ext(P.shape(R.T.ShapeUtils.isClockWise(pts.map(p=>new T.Vector2(...p)))?pts.slice().reverse():pts),w*S,mt,b*S),g=new T.Group;g.add(o);o.rotation.y=Math.PI/2;put(root,g,x,0,0);return g};
 const g=new T.Group,b1=ex(side(1.8),W-6,-W/2+3,CASEM,0),c1=ex(side(0),3,-W/2,CASEM,.4),c2=ex(side(0),3,W/2-3,CASEM,.4);for(const o of [b1,c1,c2]){const z=o.position.clone();g.add(o);o.position.copy(z)}root.add(k.part('case',g,{zoom:10,at:[-60*S,40*S,0],n:[-.2,.5,1]}));
 for(const s of [-1,1]){const f=new T.Group;f.rotation.y=s*Math.PI/2;put(root,f,s*W/2,0,0);for(const [u,y] of [[DEP-9,H-14],[DEP*.77,8],[24,23]])R.phil(f,s>0?u:-u,y,.2,3.4)}
 F.rotation.x=-(Math.PI/2-a);const c=[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],len=Math.hypot(p0[0]-p1[0],p0[1]-p1[1]);F.position.set(0,c[1]*S,-c[0]*S);V.len=len;
 const slots=q.hand?[]:[505.5,532,558,584,611,637,663,690,716].map((x,i)=>{const r=[[241,297],[206,332],[199,340],[194,346],[185,354]][i<5?i:8-i],[X]=L.f(x,0),[,y1]=L.f(0,r[0]),[,y2]=L.f(0,r[1]);return rr(X,(y1+y2)/2,2.6,y1-y2,1.25,6)});
 const pl=holed(rr(0,0,W-6.6,len-.6,.6,2),[...wn,...hol,...slots,circ(...L.mic,6.4),circ(...L.hs,9.4)],1.5,brushed(),.12);put(F,k.part('panel',pl,{zoom:11,at:[-100*S,30*S,0]}),0,0,-1.5);put(F,bb(W-8,len-3,.1,HOLE),0,0,-1.75);
 if(!q.hand){const g=new T.Group;put(g,bb(66,44,.1,BLACK),0,0,0);const [x,y]=L.f(611,270);add(F,'speaker',g,x,y,-1.7,{zoom:5,at:[0,0,1.8*S]})}
 for(const s of [-1,1])for(const z of [22,DEP-18]){const f=cy(6,3,BLACK);f.rotation.x=Math.PI/2;put(root,f,s*125,-.2,-z)}}
/* ---------- text on the front ---------- */
R.ink(INK);R.on(F,.02);const tx=(t,h,x,y,o={})=>R.tx(t,h,x,y,{it:1,w:600,...o});
for(const [x,l,t] of L.ltx||[]){tx('Listen',2.6,x,l);tx('Talk',2.6,x,t)}
if(q.hand)L.klh.forEach(([a,b])=>{tx('Listen',2.7,L.f(1050,0)[0],a);tx('Talk',2.7,L.f(1043,0)[0],b)});
const NAME={r8:'KP812PB-EIA',l8:'KP812LK-EIA',d8:'KP812PB-DKP',h8:'KP812PB-HND',r6:'KP612PB-E',d6:'KP612PB-DKP',k6:'KP612LK-DKP',h6:'KP612PB-HND',l4:'KP412LK-E'}[id];
tx('RTS',q.rack?4.6:q.hand?8:8.4,...L.rts[0],{color:GRN,w:800});tx(NAME,q.rack?2.6:4,...L.rts[1],{color:GRN});
L.src.forEach(([x,y],i)=>tx(L.srcn[i],q.rack?2.1:2.7,x-(q.rack?2.6:3.2),y,{align:'right'}));L.pg.forEach(([x,y],i)=>tx(String(4-i),q.rack?2.2:2.8,x+3.2,y));
if(q.rack){tx('Select',2.1,L.sel[0]+8.4,L.sel[1]-8);tx('Volume',2.1,L.vol[0]+11,L.vol[1]-9.6)}else{tx('Select',2.6,L.sel[0],L.sel[1]-(q.hand?13.4:14));tx('Volume',2.6,L.vol[0],L.vol[1]-(q.hand?12:11))}
tx('PNL Mic',q.rack?2.1:2.2,L.pm[0][0]-2.3,L.pm[0][1],{align:'right'});tx('HST Mic',q.rack?2.1:2.2,L.pm[1][0]-2.3,L.pm[1][1],{align:'right'});tx('Headset',2.6,...L.hsx);tx('Mic',2.6,...L.micx);
/* ---------- displays ---------- */
const st=KP1.start(id),my=s=>s&&s.k&&s.id==id?s:st;
L.disp.forEach(([x,y],i)=>{const g=new T.Group,s=k.screen(KP1.W*S,KP1.H*S,1160,(c,w,h,z)=>KP1.draw(c,w,h,my(z),i));put(g,s,0,0,0);put(g,holed(rr(0,0,77.6,15.2,3.5,6),[rr(0,0,72.4,9.6,1.2,4)],.5,m(dark?'#0a0b0c':q.rack?'#6f6b5e':'#1c1d1e',.5),.1),0,0,.05);add(F,'display',g,x,y,q.rack?-1.7:-1.3,{zoom:5.5})});
/* ---------- keys ---------- */
const col=v=>v=='r'?'#ff3a24':v=='a'?'#ffae1a':v?'#7dff2e':null,lamps=[];
const reg=(mt,mesh,i,w,off)=>lamps.push({mt,i,w,off});
const keyAt=(i)=>{const d=i>>2,x=L.keys[q.hand?0:d]+pit[i%4]*(q.hand?1.03:1);return [x,q.hand?L.klh[d][0]:L.kl,q.hand?L.klh[d][1]:L.kt]};
for(let i=0;i<12;i++){const cw=i>9;
 if(q.lever){const x=L.keys[i>>2]+pit[i%4],g=new T.Group;put(g,cy(5.6,2.6,m('#0c0d0e',.7),{top:5}),0,0,-1.6);
  /* tapered lever */
  const n=14,mR=28,V3=[],I=[];for(let j=0;j<=n;j++){const t=j/n,z=12.5*Math.sin(t*Math.PI/2),e=Math.sqrt(Math.max(0,1-Math.pow(t,3.2))),w=(4.4-1.3*t)*e,l=(5.9-2.6*t)*e;for(let u=0;u<mR;u++){const a=u/mR*6.28318;V3.push(Math.cos(a)*w*S,(Math.sin(a)*l-1.1*t)*S,z*S)}}
  for(let j=0;j<n;j++)for(let u=0;u<mR;u++){const a=j*mR+u,b=j*mR+(u+1)%mR;I.push(a,b,a+mR,b,b+mR,a+mR)}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(V3,3));G.setIndex(I);G.computeVertexNormals();put(g,k.mesh(G,GRAY),0,0,.2);
  add(F,cw?'cwl':'lever',g,x,L.kv,-1,{press:1,at:[0,0,8*S]});
  for(const w of ['l','t']){const o=new T.Group,mt=new T.MeshStandardMaterial({color:C('#3a3c3c'),roughness:.4});put(o,cy(1.05,.5,mt,{seg:20}),0,0,0);reg(mt,o,i,w,'#3a3c3c');add(F,'leds',o,x+8.3,L.kv+(w=='l'?4.3:-4.4),0,{zoom:4})}}
 else for(const w of ['l','t']){const [x,yl,yt]=keyAt(i),g=new T.Group,mt=new T.MeshStandardMaterial({color:C('#4a4b45'),roughness:.35});put(g,cy(6.3,.12,HOLE),0,0,0);put(g,rg(5.95,4.5,2.6,CLR),0,0,.1);put(g,cy(4.55,2.1,mt,{seg:36}),0,0,.1);put(g,rb(5.2,5.2,.5,.6,m('#85847a',.3),.15),0,0,2.1);const c=rb(4.2,4.2,.12,.4,mt);put(g,c,0,0,2.62);reg(mt,g,i,w,'#4a4b45');add(F,cw?'cwk':w=='l'?'listen':'talk',g,x,w=='l'?yl:yt,0,{press:1})}}
k.screens.push(z=>{const s=my(z);for(const a of lamps){let v=s.k[a.i][a.w];if(s.k[a.i][a.w+'b']&&s.tick)v='';const c=col(v),key=c||'';if(a.old===key)continue;a.old=key;a.mt.color.copy(C(c||a.off));a.mt.emissive=C(c||'#000');a.mt.emissiveIntensity=c?.8:0;a.mt.needsUpdate=true}});
/* ---------- small lights ---------- */
const dot=(pid,[x,y],on,r=1.1)=>add(F,pid,R.lamp(r,dark?'#2a2c30':'#44463f','#8dff33',s=>on(my(s))),x,y,0,{zoom:3.4});
L.src.forEach((p,i)=>dot('source',p,s=>s.src==i));L.pg.forEach((p,i)=>dot('pages',p,s=>s.page==4-i));dot('micled',L.pm[0],s=>s.pnl,.85);dot('micled',L.pm[1],s=>s.hst,.85);
/* ---------- knobs ---------- */
const knob=()=>{const g=new T.Group,pts=Array.from({length:120},(_,i)=>{const a=i/120*6.28318,r=6.45-Math.max(0,Math.cos(a*9))**4*.75;return [Math.cos(a)*r*S,Math.sin(a)*r*S]});put(g,cy(6.9,.06,HOLE),0,0,.02);put(g,k.plate(pts,12*S,m('#2b2d30',.6),.8*S),0,0,.6);put(g,cy(5.1,.5,m('#36383b',.6),{top:4.8}),0,0,12.4);return g};
add(F,'select',knob(),...L.sel,0,{turn:1,at:[0,0,12*S]});add(F,'volume',knob(),...L.vol,0,{turn:1,at:[0,0,12*S]});
{const g=new T.Group,N=16,a0=-32,span=244,r1=L.vr,r2=7.1,arc=(a,b,h,mt)=>{const o=[],i2=[],n=Math.max(3,Math.round((b-a)/5));for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;o.push([Math.cos(t)*r1,Math.sin(t)*r1]);i2.unshift([Math.cos(t)*r2,Math.sin(t)*r2])}return P.pl([...o,...i2],h,mt)};put(g,arc(a0,a0+span,.5,m(dark?'#33363a':'#55584f',.4)),0,0,.05);
 const on=new T.MeshBasicMaterial({color:C('#9cff2f'),toneMapped:false}),segs=[];for(let i=0;i<N;i++){const e=a0+span-(i+1)*span/N,s=arc(e+.6,e+span/N-.6,.1,on);s.userData.ink=1;s.castShadow=false;put(g,s,0,0,.56);segs.push(s)}
 k.screens.push(z=>{const s=my(z),v=s.vol[s.src];segs.forEach((o,i)=>o.visible=i<v)});segs.forEach((o,i)=>o.visible=i<st.vol[0]);add(F,'ring',g,...L.vol,0,{at:[0,9*S,.6*S]})}
/* ---------- number keys ---------- */
KP1.PAD.forEach(([n,t],i)=>{const g=new T.Group,fn=i%4==0,lt=q.light||fn,mt=(lt?WHT:GRAY).clone(),w=13.2*L.pw,h=6.7*L.pw;put(g,rb(w+.7,h+.7,.06,1.4,HOLE),0,0,.01);put(g,rb(w,h,2.2,1.2,mt,.5),0,0,0);const o=P.text(t,fn?(t.length>5?2.1:2.7):4,{color:lt?'#26282a':'#f2f2ee',w:700});o.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));if(t.length>7)o.scale.x=.82;put(g,R.lift(o),0,0,2.24);
 if(n=='mute')k.screens.push(z=>{const s=my(z),v=!!(s.mute&&!s.tick);mt.emissive=C(v?'#38d413':'#000');mt.emissiveIntensity=v?.7:0});if(n=='func')k.screens.push(z=>{const v=!!my(z).func;mt.emissive=C(v?'#38d413':'#000');mt.emissiveIntensity=v?.7:0});
 add(F,'k_'+(fn?n:'num'),g,L.pad[0][i%4],L.pad[1][i>>2],0,{press:.05})});
put(F,cy(.85,.06,HOLE,{seg:20}),...L.tiny,.02);
/* ---------- microphone and headset ---------- */
{const ZN=k.mat('#7d7e80',{metalness:.85,roughness:.35}),g=new T.Group;put(g,rg(9.3,6.6,1.6,ZN),0,0,0);put(g,rg(6.7,5.1,4.2,ZN),0,0,-1.4);for(let i=0;i<4;i++)put(g,rg(5.4,4.6,.35,ZN),0,0,2-i*1.1);put(g,rg(5.1,3.1,.5,ZN),0,0,-1.5);put(g,cy(6.4,.05,HOLE),0,0,-1.6);add(F,'mic',g,...L.mic,0,{at:[0,0,2*S]})}
const xl=(male,pins,o={})=>{const g=new T.Group,bk=m('#17181a',.5);put(g,rg(11.6,9.2,1.6,o.ring||bk),0,0,0);put(g,cy(9.3,.1,HOLE),0,0,.05);const pt={3:[[-5.4,1.8],[5.4,1.8],[0,-5.5]],4:[[-5.2,1.7],[5,1.7],[-2.6,-4.7],[2.8,-4.7]],5:[[-5.6,1.4],[5.6,1.4],[-3.6,-4],[3.6,-4],[0,-6]]}[pins];
 if(male)for(const [x,y] of pt)put(g,cy(1.15,3,P.GOLD,{seg:16,top:.8}),x,y,.1);else{put(g,cy(8.2,1.4,bk),0,0,.1);for(const [x,y] of pt)put(g,cy(1.5,.05,HOLE,{seg:18}),x,y,1.52)}
 if(!male)put(g,rb(1.8,2,.1,.2,HOLE),0,6.7,1.5);return g};
{const g=xl(false,4,{ring:q.rack&&dark?ZN:null});if(!q.rack){put(g,P.pl([[-4,10.4],[4,10.4],[4.4,13.2],[2.6,15.8],[-2.6,15.8],[-4.4,13.2]],1.5,ZN,.3),0,0,.2)}if(q.rack)g.scale.set(.85,.85,1);add(F,'headset',g,...L.hs,0,{at:[0,0,1.6*S]})}
/* ---------- handset ---------- */
if(q.hand){const IV=m(silver?'#8a836c':'#8f908d',.45),IV2=m(silver?'#7f7963':'#848582',.5),cx=-92.5,cyy=6,g=new T.Group;put(g,holed(rr(0,0,63.4,219.7,11,10),[rr(0,73,50,62,10,8),rr(0,-73,50,62,10,8)],7,IV2,1.6),0,0,0);put(g,rb(62,218,1.2,10,IV2),0,0,0);for(const s of [-1,1])for(let i=0;i<10;i++)put(g,rb(9,1.3,.1,.5,HOLE),s*23.5,23-i*5.2,7);add(F,'cradle',g,cx,cyy,0,{zoom:7,at:[25*S,0,7*S]});
 const h=new T.Group,hh=new T.Group,pf=[[-100,12],[-100,33],[-96,40],[-80,43.5],[-40,45.5],[0,46],[40,45.5],[80,43.5],[96,40],[100,33],[100,12],[52,12],[46,24],[36,30],[-36,30],[-46,24],[-52,12]],o=k.ext(P.shape(pf.slice().reverse()),27*S,IV,2.6*S),r=new T.Group;o.rotation.set(0,0,0);r.add(o);const M=new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0));o.applyMatrix4(M);put(h,r,-13.5,0,0);for(const s of [-1,1])put(h,rb(43,48,20,13,IV,4),0,s*73,3);
 hh.add(h);k.screens.push(z=>{h.position.z=(my(z).hook?0:42)*S});add(F,'handset',hh,cx,cyy,0,{zoom:8,at:[0,0,46*S]});
 const [jx,jy]=L.f(295,1008);{const j=new T.Group;put(j,rb(13.6,13.6,.3,.4,BLACK),0,0,0);put(j,rb(8,6.4,.05,.3,HOLE),0,.6,.31);add(F,'hsjack',j,jx,jy,0,{zoom:4})}
 const cv=new T.CatmullRomCurve3([[cx,-94,18],[cx+1,-103,13],[cx+4,-113,8],[cx+2,-125,6],[cx-10,-131,6],[cx-22,-130,6],[cx-31,-122,7],[jx,jy-3,6]].map(p=>new T.Vector3(...p.map(v=>v*S)))),pts=[],TN=46,fr=cv.computeFrenetFrames(TN*14,false);for(let i=0;i<=TN*14;i++){const t=i/(TN*14),c=cv.getPointAt(t),a=t*TN*6.28318,r=3.6*S*Math.min(1,t*14,(1-t)*14);c.addScaledVector(fr.normals[i],Math.cos(a)*r).addScaledVector(fr.binormals[i],Math.sin(a)*r);pts.push(c)}
 const tube=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),TN*14,1.25*S,7),silver?m('#1f1b19',.6):IV);add(F,'cord',tube,0,0,0,{zoom:6,at:[(cx-8)*S,-131*S,8*S],n:[0,0,1]});
 {const [x,y]=L.f(634,992),b=new T.Group,mt=m('#c9cac6',.4).clone();put(b,rb(25.4,19.6,2.4,.8,BLACK,.3),0,0,0);const c=new T.Group;put(c,rb(21.6,16,2.6,.8,mt,.5),0,0,0);put(c,R.lift(P.text('Hands',3.4,{color:'#1c1d1e',w:700})),0,2.4,2.65);put(c,R.lift(P.text('Free',3.4,{color:'#1c1d1e',w:700})),0,-2.6,2.65);put(b,c,0,0,1.6);k.screens.push(z=>{const v=!!my(z).hf;mt.emissive=C(v?'#c8d8a0':'#000');mt.emissiveIntensity=v?.6:0;c.position.z=(v?.9:1.6)*S});add(F,'handsfree',b,x,y,0,{zoom:5})}}
/* ---------- back ---------- */
const bl=q.rack||silver?'#1d1f21':'#d6d7d8';R.ink(bl);const bt=(t,h,x,y,o={})=>{R.on(B,0);return R.tx(t,h,x,y,{it:1,w:600,...o})},line=(p,w=.35)=>{R.on(B,0);R.path(p,w)};
const pot=()=>{const g=new T.Group;put(g,cy(2.1,.1,HOLE),0,0,.02);put(g,cy(1.6,.3,m('#c9ab4f',.5)),0,0,.05);put(g,bb(2.4,.5,.05,HOLE),0,0,.36);return g},scr=(x,y)=>{const g=new T.Group;put(g,cy(3.1,.8,ZN,{top:2.8}),0,0,0);put(g,cy(1.5,.05,HOLE,{seg:6}),0,0,.8);return put(B,g,x,y,0)};
const rj=()=>{const g=new T.Group,j=R.rj({dark:1});j.scale.set(.87,.95,1);g.add(j);return g};
const xlr=(pid,male,n,x,y)=>{add(B,pid,xl(male,n),x,y,0,{at:[0,0,2*S]});scr(x-9.6,y+11.4);scr(x+8.7,y-11.8)};
const ac=(w,h,x,y,ix,iy,rot)=>{const g=new T.Group;put(g,rb(w,h,1.6,1.2,BLACK,.4),0,0,0);const j=P.iec();j.scale.set(.86,.86,1);if(rot)j.rotation.z=rot;put(g,j,ix,iy,.6);add(B,'ac',g,x,y,0,{zoom:5,at:[ix*S,iy*S,3*S]})};
if(q.rack){const b=lin(987.5,601,4.125),at=(x,y)=>b(x,y);
 {const [x,y]=at(212,610);ac(39.8,28.1,x,y,-9.2,0,Math.PI/2);bt('90-240 V AC',2.2,...at(212,532))}
 for(const [pid,t,x,male,n] of [['micout','MIC OUT',440,1,3],['micin','MIC IN',548,0,3],['spkmon','SPK MON',657,1,5],['auxin','AUX IN',765,0,3]]){xlr(pid,male,n,...at(x,605));bt(t,2.2,...at(x,672))}
 for(const [x,t] of [[893,'H-MIC'],[929,'G-MIC']]){add(B,'gain',pot(),...at(x,631),0,{zoom:3.4});bt(t,1.7,...at(x-(t[0]=='H'?3:-5),612))}
 add(B,'exths',R.dsub(9,1),...at(1018,564),0,{});bt('HEADSET',2.2,...at(1018,527));add(B,'foot',R.dsub(9,1),...at(1018,632),0,{});bt('FOOT SW/SPEAKER',2.2,...at(1018,672));
 add(B,'frame9',R.dsub(9,0),...at(1154,634));add(B,'frame12',rj(),...at(1259,630));bt('FRAME',2.2,...at(1206,590));line([at(1154,606),at(1154,590),at(1178,590)]);line([at(1234,590),at(1259,590),at(1259,606)]);
 for(const [pid,x,t] of [['exp',1337,'EXP'],['lcp',1417,'LCP']]){add(B,pid,rj(),...at(x,630));bt(t,2.2,...at(x,586))}
 for(const [x,t,u] of [[1531,'RELAY 1&2 A','OPT. 1&2'],[1675,'RELAY 1&2 B','OPT. 3&4']]){add(B,'relay',R.dsub(9,1),...at(x,565));bt(t,2.2,...at(x,527));add(B,'opto',R.dsub(9,1),...at(x,632));bt(u,2.2,...at(x,672))}
 add(B,'coax',P.bnc(),...at(1790,617));bt('COAX',2.2,...at(1790,672))}
else{const hnd=q.hand,b=hnd?((x,y)=>[(x-718.5)/4.491,(1634-y)/4.491]):((x,y)=>[(x-606.5)/4.19,(1280-y)/4.19+4]);
 put(B,rb(281,hnd?80:70,.7,1,CASEM,.15),0,hnd?42:38,0);{const g0=new T.Group;put(B,g0,0,0,.7);g0.name='back'}
 const v=(x1,x2,y,w)=>{const [a,yy]=b(x1,y),[c]=b(x2,y);put(B,rb(c-a,2.6,.06,1.25,HOLE),(a+c)/2,yy,.72)};
 const Bz=B,o0=put;
 if(hnd)for(const y of [1290,1322,1353])for(const [p,r] of [[117,246],[264,392],[411,539],[724,853],[870,999],[1017,1145]])v(p,r,y);else for(const y of [1040,1068,1096])for(const [p,r] of [[46,165],[183,302],[319,439],[644,764],[781,901],[918,1037]])v(p,r,y);
 const pos=hnd?{hs:[305,1490],ft:[305,1567],g:[[168,1564],[207,1564]],f9:[455,1569],f12:[577,1564],x:[[768,1504],[900,1504],[1032,1504]],cx:[1169,1550],tl:1612}:{hs:[224,1145],ft:[224,1208],g:[[93,1218],[130,1218]],f9:[360,1218],f12:[474,1217],x:[[664,1169],[780,1169],[897,1169]],cx:[1027,1203],tl:1247};
 const z=.7,A=(pid,o,p,e)=>add(B,pid,o,...b(...p),z,e);const bx=(t,h,x,y,o)=>{R.on(B,z);return R.tx(t,h,...b(x,y),{it:1,w:600,...o})};
 A('exths',R.dsub(9,1),pos.hs);A('foot',R.dsub(9,1),pos.ft);bx('HEADSET',2.4,pos.hs[0],pos.hs[1]-37);bx('FOOT SW/SPEAKER',2.4,pos.ft[0],pos.ft[1]+38);
 pos.g.forEach((p,i)=>{A('gain',pot(),p,{zoom:3.4});bx(i?'G-MIC':'H-MIC',1.9,p[0]+(i?3:-3),p[1]-21)});
 A('frame9',R.dsub(9,0),pos.f9);A('frame12',rj(),pos.f12);{const y=hnd?1510:1171,mx=(pos.f9[0]+pos.f12[0])/2;bx('FRAME',2.4,mx-(hnd?0:0),y);R.on(B,z);R.path([b(pos.f9[0],y+29),b(pos.f9[0],y),b(mx-29,y)],.35);R.path([b(mx+29,y),b(pos.f12[0],y),b(pos.f12[0],y+22)],.35)}
 [['micout','MIC OUT',1],['micin','MIC IN',0],['auxin','AUX IN',0]].forEach(([pid,t,male],i)=>{const p=pos.x[i],[x,y]=b(...p);add(B,pid,xl(male,3),x,y,z,{at:[0,0,2*S]});for(const [dx,dy] of [[-10,13],[10,-13]]){const g=new T.Group;put(g,cy(3.1,.8,ZN,{top:2.8}),0,0,0);put(g,cy(1.5,.05,HOLE,{seg:6}),0,0,.8);put(B,g,x+dx,y+dy,z)}bx(t,2.4,p[0],hnd?1604:1247)});
 A('coax',P.bnc(),pos.cx);bx('COAX',2.4,pos.cx[0],hnd?1604:1247);
 const g=new T.Group;if(hnd){put(g,rb(42.3,32.2,1.6,1.2,BLACK,.4),0,0,0);const j=P.iec();j.scale.set(.86,.86,1);j.rotation.z=-Math.PI/2;put(g,j,6.6,0,.6);A('ac',g,[1255,1429],{zoom:5});bx('90-240 V AC',2.4,1255,1338)}else{put(g,rb(28.6,40.8,1.6,1.2,BLACK,.4),0,0,0);const j=P.iec();j.scale.set(.92,.68,1);put(g,j,0,-8.8,.6);A('ac',g,[1131,1116],{zoom:5});bx('90-240 V AC',2.2,1131,1222)}}
/* ---------- faces without a picture ---------- */
{const u=new T.Group,W0=q.rack?444:280,D0=DEP-6;put(u,rb(W0,D0,.12,.5,k.mat('#404141',{roughness:.85})),0,0,0);put(u,P.text('UNDERSIDE NOT CONFIRMED',q.rack?9:7,{color:'#e4e6e6'}),0,0,.2);const f=k.face(null,'bottom',0,q.rack?-21.6*S:-V.H/2*S-.1*S,0);put(f,k.part('under',u,{zoom:14}),0,0,0)}
R.done()}
