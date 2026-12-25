/* 3D model of the RTS DKP-8, DKP-12 (desktop) and KP-12 (rack) keypanels, with push buttons or lever keys. Sizes in mm, S = units per mm.
   Places from the maker's line drawings and data sheet (DKP) and from the maker's photo, straightened (KP-12). Cut-outs of displays and keys: 17.93 mm, KP-12 kits manual p. 20.
   Built on TWKit (rts-ps-20/tw.js) and RUKit (rts-rvon-io/ru.js). Needs HDParts and K12. */
function K12Model(k,id){
const q=K12.kind(id),rack=q.rack,S=rack?.024:.043,DEP=rack?228.6:177.8,H=94.2,H1=44.5,W=228.6;
const R=RUKit(k,{s:S,dep:DEP,bw:426,case:rack?'#6b665c':'#1d2226',face:rack?'#6b665c':'#86877f'}),{T,P,m,F,B,root,holed,circ,rr,bb,HOLE,BLACK,ZN,CASE,FACE}=R,{put,cy,rg,rb,C}=P;
const st=K12.start(id),my=s=>s&&s.k&&s.id==id?s:st,DK=m('#0f1012',.55),CAPT=m('#34373b',.5),SM=k.mat('#77756f',{metalness:.6,roughness:.42});
const add=(g,pid,o,x,y,z=0,e={})=>put(g,pid?k.part(pid,o,{zoom:4,...e}):o,x,y,z);
/* layout: a key = [x of display, y of display, y of key middle] */
const px=(x,y)=>[(x-400)*.293,(613-y)*.293],L={};let FZ=0;
if(rack){L.k=[...Array(12)].map((_,i)=>[-198.2+21.15*i,11.6,-8.7]);L.win=[64.4,11.75,35.2,9.1];L.src=[15,11.8,8.2].map(y=>[87,y]);L.call=[50,3.2];L.menu=[60.8,3.2];L.sel=[57.2,-5.8];L.vol=[79.9,-5.8];L.mic=[171.3,0];L.hs=[196.5,0];L.spk=[127.35,-.6,61.3,34.7]}
else{const f=q.n==8?((x,y)=>px(x,y)):px,row=(x0,yd,yk,n)=>[...Array(n)].map((_,i)=>[px(x0+29.5+i*69.7,0)[0],px(0,yd)[1],px(0,yk)[1]]);
 if(q.n==8){L.k=row(70,367.5,436.5,8);L.win=[...px(557,220),35.2,9.4];L.src=[208,220,232].map(y=>px(633,y));L.call=px(510,248);L.menu=px(545,248);L.sel=px(528,284);L.vol=px(612,284);L.mic=px(717,161);L.spk=[...px(185,231),60.4,31];L.mt=px(717,208);L.st=px(0,322)[1]}
 else{L.k=[...row(70,419.5,489,8),...row(70,280.5,349.5,4)];L.win=[...px(471.5,279.5),35.2,9.1];L.src=[268,280,292].map(y=>px(547,y));L.call=px(424,308);L.menu=px(459,308);L.sel=px(442,344);L.vol=px(526,344);L.mic=px(690,204);L.spk=[...px(399.5,164),60.1,31];L.mt=px(690,251);L.st=px(0,383)[1]}}
const LX=1.6,LY=rack?-9:null;                       /* lever: 1.6 mm right of the display middle */
const lev=([x,yd,yk])=>rack?[x+2.7,-9]:[x+LX,yd-4.6-6.5-10.3];
const dw=17.93,dh=rack?9.2:9.1,holes=[...L.k.map(a=>rr(a[0],a[1],dw,dh,.5,3)),rr(L.win[0],L.win[1],L.win[2],L.win[3],.5,3),circ(L.mic[0],L.mic[1],6.2),...L.k.map(a=>{if(q.lever){const [x,y]=lev(a);return rr(x,y,13.8,rack?18.4:20.8,.8,3)}return rr(a[0],a[2],dw,rack?17:17.9,.5,3)}),rr(L.spk[0],L.spk[1],L.spk[2],L.spk[3],L.spk[3]/2-.02,14)];
/* ---------- case ---------- */
if(rack){holes.push(circ(196.5,0,11.7));
 const g=new T.Group;put(g,holed(rr(0,0,422,44,.4,2),holes,2,FACE,.15),0,0,-2);put(g,bb(420,42,.1,HOLE),0,0,-3.4);F.add(k.part('panel',g,{zoom:16,at:[-205*S,-14*S,0],n:[0,0,1]}));
 const c=new T.Group;put(c,bb(426,41.5,DEP-6,CASE),0,0,-DEP+1.6);for(const s of [-1,1]){put(c,bb(426,1.2,DEP+2.4,CASE),0,s*21.6,-DEP);put(c,bb(1.2,43,DEP+2.4,CASE),s*212.4,0,-DEP)}
 for(const s of [-1,1]){const u=new T.Group;u.rotation.y=s*Math.PI/2;put(root,u,s*213,0,0);for(let i=0;i<9;i++)put(u,rr3(2,26),s>0?14+i*5.2:-14-i*5.2,0,.03);
  put(c,holed(s>0?[[212,-22],[241.3,-22],[241.3,22],[212,22]]:[[-241.3,-22],[-212,-22],[-212,22],[-241.3,22]],[rr(s*233,15.9,10,6.6,3.2,8),rr(s*233,-15.9,10,6.6,3.2,8)],2,CASE,.2),0,0,-2)}
 root.add(k.part('case',c,{zoom:18,at:[0,22*S,-DEP*.5*S],n:[0,.9,.45]}));
 const t=k.face(root,'top',0,22.3*S,-DEP*S);for(const x of [-196,0,196])R.phil(t,x,-9,0,2.6);for(const x of [-196,196])R.phil(t,x,-(DEP-26),0,2.6)}
function rr3(w,h){return P.pl(rr(0,0,w,h,.9,4),.04,HOLE)}
let UP,sl=0;
if(!rack){root.position.y=-H/2*S;const a=Math.atan2(H-H1,DEP);sl=Math.hypot(DEP,H-H1);
 const g=new T.Group,inn=[[3,1],[DEP-2,1],[DEP-2,H-8],[3,H1-6]],side=(e)=>[[0,0],[DEP,0],[DEP,H+e],[DEP-7,H+e],[2,H1+e+.6],[0,H1+e-1.4]],ex=(pts,w,x,mt,b)=>{const o=k.ext(P.shape(R.T.ShapeUtils.isClockWise(pts.map(p=>new T.Vector2(...p)))?pts.slice().reverse():pts),w*S,mt,b*S),u=new T.Group;u.add(o);o.rotation.y=Math.PI/2;put(g,u,x,0,0)};
 ex(inn,W-5,-W/2+2.5,m('#191b1c',.8),0);for(const s of [0,1])ex(side(1.4),2.4,s?W/2-2.4:-W/2,CASE,.2);
 root.add(k.part('case',g,{zoom:12,at:[-W/2*S,40*S,-90*S],n:[-1,.3,.6]}));
 F.rotation.x=-(Math.PI/2-a);F.position.set(0,H1*S,0);
 const top=new T.Group;put(top,holed([[-W/2+2.6,.4],[W/2-2.6,.4],[W/2-2.6,sl],[-W/2+2.6,sl]],holes,1.5,FACE,.1),0,0,-1.5);put(top,bb(W-8,sl-6,.1,HOLE),0,sl/2,-1.7);F.add(k.part('panel',top,{zoom:12,at:[-95*S,12*S,0]}));
 /* front: rounded bend and a flat face with the headset socket */
 const fr=new T.Group,N=8;for(let i=0;i<N;i++){const t=(i+.5)/N*(Math.PI/2-a),b=bb(W-5.2,.62,.5,FACE);b.rotation.x=-t;put(fr,b,0,H1-2.6+Math.sin(t)*2.6,-2.6+Math.cos(t)*2.6-.5)}
 put(fr,holed(rr(0,20.9,W-5.2,41.8,.2,2),[circ(88.8,21.5,11.5)],1.5,FACE,.05),0,0,-1.5);root.add(k.part('front',fr,{zoom:10,at:[-40*S,20*S,0],n:[0,0,1]}));
 for(const s of [-1,1])for(const z of [20,DEP-20]){const f=cy(6,3,BLACK);f.rotation.x=Math.PI/2;put(root,f,s*98,-.1,-z)}
 for(const s of [-1,1]){const u=new T.Group;u.rotation.y=s*Math.PI/2;put(root,u,s*(W/2+.2),0,0);for(const [z,y] of [[26,12],[DEP-20,12],[DEP-20,72]])R.phil(u,s>0?z:-z,y,0,2.4)}}
const HF=rack?F:new T.Group;if(!rack)put(root,HF,0,0,0);
/* ---------- text on the front ---------- */
R.ink('#0a0a0c');R.on(F,.02);const tx=(t,h,x,y,o={})=>R.tx(t,h,x,y,{w:600,...o});
if(rack){tx('RTS',4.6,-199.7,3.3,{w:800,it:1});tx('TELEX',4,169.5,14.6,{w:700});['HDST','SPKR','PRGM'].forEach((t,i)=>tx(t,2.1,L.src[i][0]+2.4,L.src[i][1],{align:'left'}));tx('CALL',2.1,L.call[0]+2,L.call[1],{align:'left'});tx('MENU',2.1,L.menu[0]+2,L.menu[1],{align:'left'});tx('SELECT',2.2,65,-14.8);tx('VOLUME',2.2,93.2,-14.8);tx('MCP',2.2,171.3,-15);tx('DYN-HDSET',2.2,196.8,-15);L.k.forEach((a,i)=>tx(K12.NUM[i],K12.NUM[i]=='*'?3:2.1,a[0]+8.6,1.9+(K12.NUM[i]=='*'?-.6:0)))}
else{tx('RTS',7.2,...px(74,573),{w:800,it:1});tx('Telex',6.2,...px(684,72),{w:500});tx(q.n==8?'DKP-8':'DKP-12',3.1,...px(714,575),{w:500});['HDST','SPKR','PRGM'].forEach((t,i)=>tx(t,2,L.src[i][0]+2.3,L.src[i][1],{align:'left'}));tx('CALL',2,L.call[0]+2,L.call[1],{align:'left'});tx('MENU',2,L.menu[0]+2,L.menu[1],{align:'left'});tx('SELECT',2.9,L.sel[0]+(q.lever?0:0),L.st);tx('VOLUME',2.9,L.vol[0],L.st);tx('MIC',2.9,...L.mt);L.k.forEach((a,i)=>tx(K12.NUM[i],K12.NUM[i]=='*'?3.4:2.4,a[0]+7.6,a[1]-9.4+(K12.NUM[i]=='*'?-.7:0)))}
/* ---------- displays ---------- */
const glass=(w,h)=>{const g=new T.Group;put(g,holed(rr(0,0,w+.3,h+.3,.5,3),[rr(0,0,w-1,h-1,.3,2)],.5,BLACK,.08),0,0,0);return g};
L.k.forEach((a,i)=>{const g=new T.Group;put(g,k.screen(dw*S,dh*S,300,(c,w,h,z)=>K12.key(c,w,h,my(z),i)),0,0,0);put(g,glass(dw,dh),0,0,-.1);add(F,'display',g,a[0],a[1],-.9,{zoom:4.4})});
{const [x,y,w,h]=L.win,g=new T.Group;put(g,k.screen(w*S,h*S,600,(c,a,b,z)=>K12.win(c,a,b,my(z))),0,0,0);put(g,glass(w,h),0,0,-.1);add(F,'window',g,x,y,-.9,{zoom:4.4})}
/* ---------- keys ---------- */
const COL=K12.COL,lit=(mesh,f)=>{let old='-';k.screens.push(z=>{const s=my(z),v=f(s)||'';if(v===old)return;old=v;mesh.visible=!!v;if(v)mesh.material.color.copy(C(v))});mesh.visible=false},LM=()=>new T.MeshBasicMaterial({color:'#fff',toneMapped:false}),lamp=(i,f)=>s=>{const o=s.k[i]||{};return o[f]&&!(o[f+'b']&&s.tick)?COL[o[f]]:''};
if(q.lever){const mt=m(rack?'#5b5e5f':'#4d5052',.5),n=12,pr=[];for(let j=0;j<=n;j++){const t=j/n;pr.push([10-18.6*t,1.2+7.4*Math.pow(t,2.1)])}pr.push([-9.6,7.6],[-9.9,5.6],[-9.4,-4],[10,-4]);
 L.k.forEach((a,i)=>{const [x,y]=lev(a),g=new T.Group,o=k.ext(P.shape(T.ShapeUtils.isClockWise(pr.map(p=>new T.Vector2(...p)))?pr.slice().reverse():pr),11.8*S,mt,.35*S),u=new T.Group;o.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));u.add(o);put(g,u,-5.9,0,0);if(rack)g.scale.y=.89;put(g,bb(13,rack?18:20,.05,HOLE),0,0,-1.3);add(F,'lever',g,x,y,0,{press:1,at:[0,0,7*S],zoom:5});
  for(const [f,d] of [['l',6.6],['t',-6.6]]){const u=new T.Group,ly=rack?(f=='l'?-3:-16)-y:(f=='l'?3.6:-4.1);put(u,cy(1.75,.05,HOLE,{seg:28}),0,0,.02);const G=new T.SphereGeometry(1.35*S,20,10,0,6.2832,0,1.5708),d0=new T.Mesh(G,m('#3a403a',.35)),d1=new T.Mesh(G,LM());d1.userData.ink=1;d0.rotation.x=d1.rotation.x=Math.PI/2;d1.scale.setScalar(1.03);u.add(d0,d1);lit(d1,lamp(i,f));add(F,'leds',u,a[0]-(rack?6.6:8.2)-(rack?0:0),y+ly,0,{zoom:4})}})}
else{const cap=m(rack?'#53585e':'#8d8e8a',.5),band=m(rack?'#53585e':'#0c0d0e',.5),hw=rack?16.6:17.2,hh=rack?16:17.2;
 L.k.forEach((a,i)=>{const g=new T.Group;put(g,bb(dw,17,.05,HOLE),0,0,-1.5);put(g,rb(hw,hh,5,.7,cap,.5),0,0,-1.4);if(!rack)put(g,rb(hw-.3,5.6,.25,.4,band),0,hh/2-3.1,3.55);
  for(const [f,d] of [['l',-1],['t',1]]){const w=rack?4.6:3.6,h=rack?1.9:4,x=d*(rack?3.6:5.9),y=hh/2-(rack?3:3.1),b=m(rack?'#2c3032':'#7f827d',.35);put(g,rb(w+.3,h+.3,.06,.2,HOLE),x,y,3.8);put(g,rb(w,h,.1,.2,b),x,y,3.8);const u=new T.Mesh(new T.PlaneGeometry(w*S,h*S),LM());u.userData.ink=1;put(g,u,x,y,3.95);lit(u,lamp(i,f))}
  add(F,'key',g,a[0],a[2],0,{press:.6,at:[0,-3*S,4*S],zoom:4.4})})}
/* ---------- small lights ---------- */
const dot=(pid,[x,y],f,off='#2b2f2c')=>{const u=new T.Group,G=new T.SphereGeometry(1.05*S,18,9,0,6.2832,0,1.5708),d0=new T.Mesh(G,m(off,.35)),d1=new T.Mesh(G,LM());d1.userData.ink=1;d0.rotation.x=d1.rotation.x=Math.PI/2;d1.scale.setScalar(1.03);put(u,cy(1.3,.05,HOLE,{seg:22}),0,0,.01);u.add(d0,d1);lit(d1,f);add(F,pid,u,x,y,0,{zoom:3.2})};
L.src.forEach((p,i)=>dot('source',p,s=>s.src==i?COL.r:COL.g));dot('call',L.call,s=>s.call==1||s.call==2&&!s.tick?COL.r:'');dot('menuled',L.menu,s=>s.menu?COL.r:'');
/* ---------- knobs and light ring: shaft holes, ring 7.42 to 9.96 mm with 68 degrees open on each side of the bottom (kits manual p. 17) ---------- */
const knob=()=>{const g=new T.Group,r=7.4,pts=Array.from({length:180},(_,i)=>{const a=i/180*6.28318,e=r-Math.max(0,Math.cos(a*18))**2*.45;return [Math.cos(a)*e*S,Math.sin(a)*e*S]});put(g,cy(7.6,.06,HOLE),0,0,.02);put(g,cy(7.6,1.4,DK),0,0,.8);put(g,k.plate(pts,12.6*S,DK,.7*S),0,0,1.8);put(g,cy(6.2,.5,CAPT,{top:5.9}),0,0,14.4);put(g,bb(.7,6,.06,m('#cfd1cf',.5)),0,3,14.9);return g};
add(F,'select',knob(),...L.sel,0,{turn:1,at:[0,0,14*S]});add(F,'volume',knob(),...L.vol,0,{turn:1,at:[0,0,14*S]});
{const g=new T.Group,N=16,a0=-22,span=224,arc=(a,b,r1,r2,h,mt)=>{const o=[],n=Math.max(3,Math.round((b-a)/5)),l=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;o.push([Math.cos(t)*r1,Math.sin(t)*r1]);l.unshift([Math.cos(t)*r2,Math.sin(t)*r2])}return P.pl([...o,...l],h,mt)};put(g,arc(a0,a0+span,9.96,7.5,.3,m('#3c423b',.4)),0,0,.05);
 for(let i=0;i<N;i++){const e=a0+span-(i+1)*span/N,s=arc(e+.8,e+span/N-.8,9.8,7.6,.08,LM());s.userData.ink=1;s.castShadow=false;put(g,s,0,0,.37);lit(s,z=>i<z.vol[z.src]?COL.g:'')}add(F,'ring',g,...L.vol,0,{at:[0,8.8*S,.5*S]})}
/* ---------- speaker ---------- */
{const g=new T.Group,[x,y,w,h]=L.spk,cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.fillStyle='#3a3a3a';c.fillRect(0,0,128,128);let r=9;const rn=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<1500;i++){const v=20+rn()*70|0;c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(rn()*128,rn()*128,2,2)}const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1.2,1.2);const mt=m('#3b3c3d',.95);mt.map=t;put(g,P.pl(rr(0,0,w,h,h/2-.02,14),.4,mt),0,0,0);add(F,'speaker',g,x,y,-1.3,{zoom:5,at:[0,0,1.5*S]})}
/* ---------- microphone connector ---------- */
{const Z=k.mat('#8b8a86',{metalness:.8,roughness:.33}),g=new T.Group;put(g,rg(9.2,6.8,1.9,Z),0,0,0);put(g,rg(7,5.3,4.6,Z),0,0,-1.6);for(let i=0;i<4;i++)put(g,rg(5.6,4.8,.35,Z),0,0,2.2-i*1.1);put(g,rg(5.3,3.1,.5,Z),0,0,-1.7);put(g,cy(6.2,.05,HOLE),0,0,-1.8);add(F,'mic',g,...L.mic,0,{at:[0,0,2*S]})}
/* ---------- XLR sockets: female with release tab, male ---------- */
const xlr=(n,male,o={})=>{const g=new T.Group,bk=m('#121315',.5),r=o.r||11.5;put(g,rg(r,8.9,2.2,bk),0,0,0);if(o.plate){put(g,holed(rr(0,0,26,31,2.4,5),[circ(0,0,8.9)],1.4,bk,.2),0,0,.05);for(const s of [-1,1])R.phil(g,s*9.6,s*12,1.4,2.5)}put(g,cy(9,.1,HOLE),0,0,.05);const pt={3:[[-5.2,1.6],[5.2,1.6],[0,-5.4]],4:[[-4.9,2.3],[4.9,2.3],[-3,-4.6],[3,-4.6]]}[n];
 if(male)for(const [x,y] of pt)put(g,cy(1.2,3.4,P.GOLD,{seg:16,top:.8}),x,y,.1);else{put(g,cy(7.9,1.7,bk),0,0,.1);for(const [x,y] of pt)put(g,cy(1.55,.05,HOLE,{seg:18}),x,y,1.82);put(g,rb(1.8,1.8,.1,.2,HOLE),0,6.6,1.8);const y0=o.plate?10.6:r-1.6;put(g,rb(8.6,5,1.6,1.2,k.mat('#9a938a',{metalness:.7,roughness:.35}),.4),0,y0+2.2,1.5)}return g};
if(rack)add(F,'headset',xlr(4,0,{r:11.6}),196.5,0,0,{at:[0,0,2*S]});else{add(HF,'headset',xlr(4,0,{plate:1}),88.8,22.5,0,{at:[0,0,2*S],n:[0,0,1]});R.on(HF,0);R.tx('DYN HEADSET',2.2,88.8,3.8,{w:600})}
/* ---------- back ---------- */
const rj=()=>{const g=new T.Group,mt=m('#0f1011',.45);put(g,holed(rr(0,0,15.4,15.4,.6,2),[[[-5.6,-5],[5.6,-5],[5.6,2.6],[3,2.6],[3,4.8],[-3,4.8],[-3,2.6],[-5.6,2.6]]],1.2,mt,.1),0,0,0);put(g,bb(14,14,.05,HOLE),0,0,.02);for(let i=0;i<6;i++)put(g,bb(.5,2.6,.14,P.GOLD),(i-2.5)*1.25,-3.4,.1);return g};
const mains=(w,h,xi,xf,xs,flip)=>{const g=new T.Group,o=[[-12.2,8],[12.2,8],[12.2,-3.6],[7.8,-8],[-7.8,-8],[-12.2,-3.6]],sh=(d)=>o.map(([x,y])=>[x+xi,y*d]);put(g,holed(rr(0,0,w,h,2,5),[sh(1)],2.4,BLACK,.3),0,0,0);put(g,bb(26,18,.05,HOLE),xi,0,.05);for(const [x,y] of [[-6.6,2.4],[6.6,2.4],[0,-2.4]])put(g,bb(1.9,4.2,3,P.NI),xi+x,y,.1);
 put(g,rb(6.4,21,.5,.4,DK,.1),xf,0,2.4);put(g,bb(2,12,.3,BLACK),xf,0,2.9);
 const s=new T.Group;put(s,rb(14.4,21.5,.6,.6,DK,.1),0,0,2.4);const t=rb(10.6,17,1.6,.6,m('#0b0c0d',.35),.4);t.rotation.x=.12;put(s,t,0,0,2.7);const a=rg(1.7,1.25,.06,m('#e8e9e6',.5));put(s,a,0,4.6,5.25);put(s,bb(.55,3.4,.06,m('#e8e9e6',.5)),0,-4.4,3.95);put(g,s,xs,0,0);return g};
R.ink('#0b0b0c');
if(rack){const zz=1.7,A=(pid,o,x,y=0,e)=>add(B,pid,o,x,y,zz,e),bt=(t,h,x,y,o={})=>{R.on(B,zz);const u=R.tx(t,h,x,y,{w:600,...o});return u},vt=(t,x,y)=>{const u=bt(t,1.9,0,0);u.rotation.z=-Math.PI/2;u.position.x=x*S;u.position.y=y*S;return u};
 const pg=new T.Group;put(pg,rb(138,41,1.4,.3,SM,.05),-140.6,0,0);put(pg,rb(137,41,1.4,.3,SM,.05),.6,0,0);put(pg,rb(138,41,1.4,.3,SM,.05),141.4,0,0);for(const x of [-69.8,70.6])put(pg,bb(2.2,41,1.8,BLACK),x,0,0);put(B,pg,0,0,.2);
 for(const [pid,x,t,male] of [['extmic',-193.4,'EXT MIC IN',0],['extline',-164,'EXT LINE IN',0],['preout',-134.1,'MIC PRE OUT',1]]){A(pid,xlr(3,male,{plate:1}),x,1.5,{at:[0,0,2*S]});bt(t,2,x,-17.4)}
 const ds=(pid,x)=>{const g=new T.Group,j=R.dsub(9,1);j.rotation.z=-Math.PI/2;g.add(j);A(pid,g,x,0)};
 ds('exths',-109.3);vt('HEADSET',-118.4,0);{const g=new T.Group;put(g,rg(6.6,4.8,1.6,ZN),0,0,0);put(g,rg(5,3.2,3.4,ZN),0,0,0);put(g,cy(3.3,.05,HOLE),0,0,.1);A('extspk',g,-86.9,4,{at:[0,0,2*S]})}vt('SPKR',-95.6,4);
 for(const [pid,x,a,b] of [['opto',-59,'OPTO 4','OPTO 3'],['opto',-30.9,'OPTO 2','OPTO 1'],['oc',-2.3,'OC1','OC2'],['relay',26.1,'RELAY 2',''],['relay',54.5,'RELAY 1','']]){ds(pid,x);if(b){vt(a,x+10.2,9.6);vt(b,x+10.2,-9.6)}else vt(a,x+10.2,0)}
 A('frame12',rj(),85.9,1);{const g=new T.Group,j=R.dsub(9,0);j.rotation.z=-Math.PI/2;g.add(j);A('frame9',g,107,0)}A('exp',rj(),129.1,1);bt('FRAME',2.1,85.9,-10.4);bt('EXP',2.1,129.1,-10.4);bt('TELEX COMMUNICATIONS, INC.',1.6,90,18.4);
 A('ac',mains(67.5,28.6,-15.5,8.5,23.5),173.8,0,{zoom:5});bt('100 - 240 VAC 50/60 Hz',2.1,173.8,16.8);bt('FUSE T 1.0 AL',2.1,173.8,-16.9)}
else{const b=(x,y)=>[(x-400)*.293,(1011-y)*.293],A=(pid,o,x,y,e)=>add(B,pid,o,...b(x,y),.25,e);put(B,k.part('back',rb(W-5.4,H-3.4,.5,.3,FACE,.05),{zoom:11,at:[10*S,20*S,.5*S],n:[0,0,1]}),0,H/2-.4,-.3);const z=.3,bt=(t,h,x,y,o)=>{R.on(B,z);return R.tx(t,h,...b(x,y),{w:600,...o})};
 A('frame12',rj(),88.5,839);{const g=new T.Group,j=R.dsub(9,0);j.rotation.z=-Math.PI/2;g.add(j);A('frame9',g,148,840)}A('exp',rj(),229,839);bt('FRAME',2.6,88.5,880);bt('EXP',2.6,229,880);[['TELEX COMMUNICATIONS, INC.',927],['MADE IN U.S.A.',941],['SERIAL NO.',968]].forEach(([t,y])=>bt(t,2.7,41,y,{align:'left'}));
 A('ac',mains(65.6,28.4,15,-1.2,-21.1),657,906.5,{zoom:5});bt('90 - 264 VAC 47/63Hz',2.6,657,846)}
/* ---------- underside: no picture ---------- */
{const u=new T.Group;put(u,rb(rack?420:220,rack?DEP-8:DEP-6,.12,.5,k.mat('#3f4041',{roughness:.85})),0,0,0);put(u,P.text('UNDERSIDE NOT CONFIRMED',rack?9:7,{color:'#e4e6e6'}),0,0,.2);put(k.face(null,'bottom',0,rack?-22.3*S:-H/2*S-.06*S,0),k.part('under',u,{zoom:14}),0,0,0)}
R.done()}
