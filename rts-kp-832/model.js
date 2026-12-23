/* 3D model of the RTS KP-832, KP-632, EKP-832 and EKP-632. Scale: S = 0.025 units per mm. x and y in mm from the middle of the front.
   Front: measured from the maker's CAD drawings of the KP-832 and KP-632 (482.6 mm wide), curves and colours from the maker's photos.
   Back: from the drawing in the EKP-832 installation guide (3.47 px/mm). Needs HDParts and KP8. */
function KP8Model(k,id){
const T=k.T,S=.025,P=HDParts(k,S),{cy,bx,rb,rg,put,C}=P,rr=(x,y,w,h,r,m=6)=>P.rr(w,h,r,x,y,m),ek=id[0]=='e',six=id[1]=='6',n=six?6:5,H=88.4,hh=H/2,FZ=15,CD=90,D=CD+FZ;
const SILV=k.mat('#8d8f8d',{metalness:.35,roughness:.5}),EAR=k.mat('#868886',{metalness:.35,roughness:.55}),CASE=k.mat('#373837',{metalness:.15,roughness:.75}),UNK=k.mat('#404141',{metalness:.05,roughness:.85}),LILA=k.mat('#5450a6',{metalness:0,roughness:.45}),GRAY=k.mat('#33383a',{metalness:.05,roughness:.5}),KEY=k.mat('#20282a',{metalness:.05,roughness:.42}),KNOB=k.mat('#34393b',{metalness:.05,roughness:.55}),HOLE=new T.MeshBasicMaterial({color:'#050505'}),SEAM=k.mat('#3c3d3d',{roughness:.9}),STEEL=k.mat('#6f7070',{metalness:.85,roughness:.32});
const F=k.face(null,'left',0,0,(D/2-FZ)*S); // z = 0: back of the front plate
/* ---------- front: five moulded parts with one shared profile ---------- */
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},EX=222.6,R=7,RX=6;
const rnd=(d,r)=>d<r?r-Math.sqrt(Math.max(0,r*r-(r-d)*(r-d))):0;
const zf=(x,y)=>FZ-3.6*(1-ss(13,20.5,Math.abs(y)))-rnd(hh-Math.abs(y),R)-rnd(EX-Math.abs(x),RX);
const LEV=[...new Set([0,...[13,14.5,16,17.5,19,20.5,hh-R,...[.75,.5,.3,.15,.05,0].map(e=>hh-R*e*e*1),hh-5.4,hh-3.8,hh-2.5].flatMap(v=>[v,-v])].map(v=>+v.toFixed(3)))].sort((a,b)=>a-b);
const LEX=[0,.12,.4,.9,1.7,2.8,4.2,RX].flatMap(d=>[EX-d,d-EX]).sort((a,b)=>a-b);
function skin(outline,holes,mat){
 const v2=l=>l.map(p=>new T.Vector2(p[0],p[1])),den=(l,A,V)=>{const o=[],B=1-A;l.forEach((p,i)=>{const q=l[(i+1)%l.length];o.push(p);const c=V.filter(y=>y>Math.min(p[A],q[A])+1e-3&&y<Math.max(p[A],q[A])-1e-3);if(p[A]>q[A])c.reverse();for(const y of c){const e=[];e[A]=y;e[B]=p[B]+(q[B]-p[B])*(y-p[A])/(q[A]-p[A]);o.push(e)}});return o},dense=l=>den(den(l,1,LEV),0,LEX);
 let O=dense(outline),Hs=holes.map(dense);if(T.ShapeUtils.isClockWise(v2(O)))O.reverse();Hs=Hs.map(h=>T.ShapeUtils.isClockWise(v2(h))?h:h.reverse());
 const all=[...O,...Hs.flat()],tris=T.ShapeUtils.triangulateShape(v2(O),Hs.map(v2)).map(t=>t.map(i=>all[i])),pos=[],nor=[],dark=[];
 const N=(x,y)=>{const e=.05,cx=Math.max(-EX+e,Math.min(EX-e,x)),c=Math.max(-hh+e,Math.min(hh-e,y)),a=(zf(cx,c+e)-zf(cx,c-e))/(2*e),b=(zf(cx+e,c)-zf(cx-e,c))/(2*e),l=Math.hypot(a,b,1);return [-b/l,-a/l,1/l]};
 const cut=(poly,y,up,A)=>{const o=[],B=1-A;poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],a=up?p[A]>=y-1e-6:p[A]<=y+1e-6,b=up?q[A]>=y-1e-6:q[A]<=y+1e-6;if(a)o.push(p);if(a!=b){const t=Math.max(0,Math.min(1,(y-p[A])/(q[A]-p[A]))),e=[];e[A]=y;e[B]=p[B]+(q[B]-p[B])*t;o.push(e)}});return o},bands=(q,A,V)=>{const lo=Math.min(...q.map(p=>p[A])),hi=Math.max(...q.map(p=>p[A])),L=[-1e3,...V.filter(y=>y>lo+1e-3&&y<hi-1e-3),1e3],o=[];for(let i=0;i<L.length-1;i++){let r=q;if(L[i]>-1e3)r=cut(r,L[i],true,A);if(L[i+1]<1e3)r=cut(r,L[i+1],false,A);if(r.length>2)o.push(r)}return o};
 for(const t of tris)for(const u of bands(t,1,LEV))for(const q of bands(u,0,LEX))for(let j=1;j<q.length-1;j++)for(const p of [q[0],q[j],q[j+1]]){pos.push(p[0]*S,p[1]*S,zf(...p)*S);nor.push(...N(...p))}
 const wall=(l,top)=>l.forEach((p,i)=>{const q=l[(i+1)%l.length],m=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nn=[(q[1]-p[1])/m,-(q[0]-p[0])/m,0],a=[...p,zf(...p)],b=[...q,zf(...q)],c=[...p,0],d=[...q,0],side=top&&Math.abs(q[0]-p[0])<1e-3&&Math.abs(p[0])<EX-.5;for(const r of [a,c,b,b,c,d])if(side)dark.push(r[0]*S,r[1]*S,r[2]*S);else{pos.push(r[0]*S,r[1]*S,r[2]*S);nor.push(...nn)}});
 wall(O,1);Hs.forEach(h=>wall(h,0));
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const m=k.mesh(g,mat);m.material=mat.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;
 if(dark.length){const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(dark,3));m.add(new T.Mesh(q,new T.MeshBasicMaterial({color:'#242524',side:T.DoubleSide})))}return m}
const circ=(x,y,r,m=48)=>Array.from({length:m},(_,i)=>[x+Math.cos(i/m*6.28318)*r,y+Math.sin(i/m*6.28318)*r]),box=(a,b)=>[[a,-hh],[b,-hh],[b,hh],[a,hh]];
const SM=[-195.3,-49.4,-15,133.7],g1=.17,LY=[27.95,-28],PIT=six?22.45:26.2;
const LEDX=six?[-173.6,6.4]:[-170.2,10],KX=[];for(const a of LEDX)for(let i=0;i<n;i++)KX.push(a+i*PIT);
const lx=x=>x-7.75,wn=(x,y)=>rr(lx(x),y,10.8,15.6,.5,2),led=(x,y)=>rr(x,y,2.7,5.4,.4,2),DX=[-123.2,57.2],WW=140.2,WH=22.9;
const mic=[-210,29.6],hs=[-210,-26.4],vk=[149.9,-32.3],pad=[182.8,7.4,62.4,62.4];
const seg=(a,b,holes)=>{const o=skin(box(a,b),holes,SILV);F.add(o);return o};
const keysIn=(a,b)=>KX.filter(x=>x>a&&x<b).flatMap(x=>LY.flatMap(y=>[wn(x,y),led(x,y+3.55),led(x,y-3.55)]));
seg(-EX,SM[0]-g1,ek?[]:[circ(...mic,8.3),circ(...hs,10.2)]);
seg(SM[0]+g1,SM[1]-g1,[rr(DX[0],0,WW,WH,4.8,5),...keysIn(SM[0],SM[1])]);
seg(SM[1]+g1,SM[2]-g1,[]);
seg(SM[2]+g1,SM[3]-g1,[rr(DX[1],0,WW,WH,4.8,5),...keysIn(SM[2],SM[3])]);
{const o=seg(SM[3]+g1,EX,ek?[]:[rr(...pad,.8,2),circ(...vk,3.4,24),rr(188.2,-34,52,4.5,.3,2)]);if(ek)k.part('blank',o,{zoom:9})}
put(F,bx(2*EX-1,H-1,1.5,SEAM),0,0,-.9);
/* ---------- rack ears: a flat plate behind the moulded front ---------- */
for(const s of [-1,1]){const sl=[1,-1].map(q=>rr(s*233,q*38.2,10.2,7,3.4).reverse()),a=Math.min(s*212,s*241.3),b=Math.max(s*212,s*241.3),e=P.holed(P.shape([[a,-44.45],[b,-44.45],[b,44.45],[a,44.45]]),sl,2.4,EAR,.2);put(F,k.part('rack',e,{zoom:9}),0,0,-1.2)}
/* ---------- text on the front ---------- */
const INK='#2c2d2d',GRN='#0d8a6a',lay=(o,x,y,q=0)=>{const a=(zf(x,y+.6)-zf(x,y-.6))/1.2;o.rotation.x=-Math.atan(a);put(F,o,x,y,zf(x,y)+.12+q);return o},tx=(t,h,x,y,o={},q=0)=>lay(P.text(t,h,{color:INK,...o}),x,y,q);
if(!ek){tx('Mic',2.9,-210,15.6,{},1);tx('Headset',2.9,-210,-11.9);
 // the drawing prints Hdst Sel. and Vol. Sel., the photo Mic Mute and Hdst Sel.
 tx('Mic Mute',2.3,149.8,30.6,{align:'right'});tx('Hdst Sel.',2.3,149.8,24.4,{align:'right'});tx('Vol.',2.9,139.8,-26.6)}
if(!(ek&&!six))tx('Call waiting',2.5,111.6,-15.4,{},1);
{const g=new T.Group,y0=[31.3,24.4,-24.5,-31.4];y0.forEach((y,i)=>{const w=i%2?'Talk':'Listen',o=new T.Group;put(o,P.text(w,2.8,{color:INK}),0,0,0);for(const s of [-1,1]){const l=i%2?6.5:7;put(o,P.flat(bx(3.2,.35,.03,P.ink(INK))),s*(l+1.6),0,0);for(let j=0;j<3;j++)for(const u of [-1,1]){const m=P.flat(bx(1.5,.35,.03,P.ink(INK)));m.rotation.z=-u*s*.75;put(o,m,s*(l+3.5+j*1.35),u*.5,0)}}const a=zf(-33,y);put(g,o,0,y,a-FZ)});put(F,k.part('marker',g,{zoom:6}),-33,0,FZ+.12)}
tx('RTS',6.6,-33,4,{color:GRN,w:700});tx((ek?'EKP-':'KP-')+(six?'632':'832'),3.9,-33,-4.6,{color:GRN,w:700});
/* ---------- displays ---------- */
const st=KP8.start(id);DX.forEach((x,i)=>{const s=k.screen((WW+.2)*S,(WH+.2)*S,1402,(g,w,h,q)=>KP8.draw(g,w,h,q&&q.k&&q.id==id?q:st,i)),g=new T.Group;put(g,s,0,0,0);put(F,k.part('display',g,{zoom:7}),x,0,FZ-3.6-.9)});
/* ---------- lever keys: curved cap that fills the window, with a flat paddle ---------- */
const lever=m=>{const g=new T.Group,l=new T.Group;put(g,l,0,0,1);const q=k.cyl(12.6*S,9.6*S,m,{seg:64}),c=new T.Group;c.add(q);c.rotation.y=Math.PI/2;put(l,c,-4.8,0,0);
 const pts=[[11.5,2.1],[17,1.5],[20.6,.9],[21,.2],[21,-.6],[20.5,-1.1],[17,-1.6],[11.5,-2.3]],pd=k.ext(P.shape(pts),9.9*S,m,.35*S),h=new T.Group;h.add(pd);h.rotation.y=-Math.PI/2;put(l,h,4.95,0,0);g.userData.lever=l;return g};
const lights=[];
KX.forEach((x,i)=>LY.forEach((y,r)=>{const last=i==2*n-1,gray=last&&(!ek||six),pid=!ek&&last?(r?'cwkey':'hdkey'):ek&&six&&last&&r?'cwkey':'keys';put(F,rb(11.2,16,.2,.3,HOLE),lx(x),y,.6);put(F,k.part(pid,lever(gray?GRAY:LILA),{press:1,zoom:5}),lx(x),y,FZ-10.4);
 [1,-1].forEach((s,j)=>{const m=new T.MeshStandardMaterial({color:C('#4a4e4e'),roughness:.4}),o=k.mesh(k.rbox(2.6*S,5.3*S,5*S,.35*S,m,.2*S).geometry,m);put(F,k.part(ek||pid=='keys'?'leds':pid+'led',o,{zoom:4}),x,y+s*3.55,zf(x,y+s*3.55)-4.75);lights.push([m,r*2*n+i,j?'t':'l'])})}));
let old='';k.screens.push(q=>{const s=q&&q.k&&q.id==id?q:st,key=s.k.map(a=>[a.l||0,a.t||0,a.blink&&s.tick?1:0]).join();if(key==old)return;old=key;for(const [m,i,w] of lights){const a=s.k[i],v=a.blink&&s.tick&&w=='t'?0:a[w];m.color.copy(C(v=='r'?'#ff3a26':v?'#9ff01c':'#4a4e4e'));m.emissive=C(v=='r'?'#ff2a18':v?'#8fe600':'#000000');m.emissiveIntensity=v?.75:0;m.needsUpdate=true}});
/* ---------- keypad, volume, bars, microphone and headset ---------- */
if(!ek){put(F,rb(pad[2]+.6,pad[3]+.6,.2,.5,HOLE),pad[0],pad[1],5);
 KP8.KEYS.forEach((r,j)=>r.forEach((q,i)=>{const g=new T.Group;g.add(k.rbox(14.3*S,14.3*S,8*S,1.3*S,KEY,.8*S));const s=k.screen(13*S,13*S,192,(G,w,h)=>KP8.legend(G,w,h,q));s.material.transparent=true;s.material.polygonOffset=true;s.material.polygonOffsetFactor=-2;put(g,s,0,0,8.04);put(F,k.part('k_'+q[0],g,{press:.05,zoom:4.5}),160+i*15.2,30.2-15.2*j,FZ-6.2)}));
 {const g=new T.Group,m=20,pts=(r,d)=>Array.from({length:120},(_,i)=>{const a=i/120*6.28318,f=Math.max(0,Math.cos(a*10))**3*d;return [Math.cos(a)*(r-f)*S,Math.sin(a)*(r-f)*S]});g.add(cy(3.2,3.5,STEEL));put(g,k.plate(pts(6.9,.7),12.5*S,KNOB,1*S),0,0,3);put(F,k.part('vol',g,{turn:1,zoom:5}),...vk,zf(...vk)-2.4);put(F,cy(3.4,.1,HOLE),...vk,3)}
 {const s=k.screen(52*S,4.5*S,1040,(g,w,h,q)=>KP8.meter(g,w,h,q&&q.id==id?q.v:0));put(F,k.part('bars',s,{zoom:5}),188.2,-34,zf(188,-34)-.5)}
 {const g=new T.Group,z=zf(...mic);put(g,cy(8.2,.2,HOLE),0,0,1);put(g,rg(8.6,6.1,1.3,STEEL),0,0,z-.2);put(g,rg(6.1,4.7,z-3,STEEL),0,0,2);for(let i=0;i<6;i++)put(g,rg(6.05,5.2,.4,STEEL),0,0,z-.9-i*1.1);put(g,cy(4.7,.2,HOLE),0,0,2.2);put(F,k.part('mic',g,{zoom:5}),...mic,0)}
 {const g=new T.Group,z=zf(...hs),GN=k.mat('#1f7d4c',{roughness:.5,metalness:0});put(g,cy(10.1,.2,HOLE),0,0,1);put(g,rg(10,8.4,z+.8,STEEL),0,0,0);const a=[],r=8.1;for(let i=0;i<=40;i++){const t=(150+i*6)*Math.PI/180;a.push([Math.cos(t)*r,Math.sin(t)*r])}put(g,P.pl(a,z-4.5,GN,.3),0,0,2);for(const [x,y] of [[4.2,.6],[3.2,-3.2],[-.2,-4.8],[-3.4,-3.2],[-4.5,.6]])put(g,cy(.75,.1,HOLE),x,y,z-2.42);put(F,k.part('headset',g,{zoom:5}),...hs,0)}}
/* ---------- case ---------- */
const W0=436,HC=87.4,G=k.group(null,0,0,-D/2*S);G.add(k.rbox(W0*S,HC*S,(CD-1)*S,.6*S,CASE,.3*S));
const mid=(D/2-FZ-CD/2)*S;
{const t=k.face(null,'top',0,HC/2*S,mid);for(const [x,y] of [[-213,35],[-190,35],[0,35],[190,35],[213,35],[-207,-36],[-172,-36],[0,-36],[172,-36],[207,-36]])put(t,P.cross(2.2),x,-y,0)}
for(const [f,w,h,n1] of [['bottom',W0,CD-1,'under'],['front',CD-1,HC,'under'],['rear',CD-1,HC,'under']]){const o=f=='bottom'?k.face(null,f,0,-HC/2*S,mid):k.face(null,f,(f=='rear'?1:-1)*W0/2*S,0,mid),g=new T.Group;g.add(rb(w-1.2,h-1.2,.12,.5,UNK));(f=='bottom'?['UNDERSIDE NOT CONFIRMED']:['THIS SIDE','NOT CONFIRMED']).forEach((t,i,a)=>put(g,P.text(t,f=='bottom'?6:5,{color:'#e4e6e6'}),0,((a.length-1)/2-i)*8,.2));put(o,k.part(n1,g,{zoom:12}),0,0,0)}
/* ---------- back ---------- */
const B=k.face(null,'right',0,0,-D/2*S),sc=3.47,X=x=>(x-778.5)/sc,Y=y=>(179-y)/sc,W='#f4f5f5',bt=(t,h,x,y,o={})=>put(B,P.text(t,h,{color:W,...o}),X(x),Y(y),.12),bp=(i,o,x,y,q={})=>put(B,k.part(i,o,{zoom:5,...q}),X(x),Y(y),0),scr=(x,y,z=0)=>put(B,P.cross(2.3),X(x),Y(y),z);
const jack=(w,h,c)=>{const g=new T.Group,e=w/2,op=[[-e+.9,-h/2+1],[e-.9,-h/2+1],[e-.9,h/2-4],[e-3.2,h/2-4],[e-3.2,h/2-2.4],[2.4,h/2-2.4],[2.4,h/2-.9],[-2.4,h/2-.9],[-2.4,h/2-2.4],[-e+3.2,h/2-2.4],[-e+3.2,h/2-4],[-e+.9,h/2-4]];g.add(rb(w-.4,h-.4,.15,.2,HOLE));put(g,P.holed(P.shape(rr(0,0,w,h,.4,2)),[op.slice().reverse()],1.6,P.dark(C('#151617'),.5),.15),0,0,0);for(let i=0;i<c;i++)put(g,bx(.45,3.2,.5,P.GOLD),(i-(c-1)/2)*1.02,-h/2+3.2,.4);return g};
if(ek){const e=y=>y-594;for(const [x,y] of [[45,662],[50,895],[1514,657],[1523,891]])scr(x-2.5,e(y));
 bt('EXP 1',2,835,e(781));bt('EXP 2',2,908,e(781));bp('exp1',jack(14.8,15.6,8),834.5,e(823));bp('exp2',jack(14.8,15.6,8),907.5,e(823));bt('90-264 VAC 50/60 Hz',2.1,1288,e(777));
 const g=new T.Group;g.add(rb(70.5,28.8,2.2,1.2,P.dark(C('#1d1e20'),.55),.4));put(B,g,X(1295.5),Y(e(707)),0);
 {const h=new T.Group,q=P.iec();q.rotation.z=-Math.PI/2;h.add(q);bp('acin',h,1239.5,e(707)).position.z=1.4*S}
 {const h=new T.Group;h.add(rb(8.4,22.3,.8,.6,P.dark(C('#2a2b2e'),.5),.2));for(const s of [-1,1])put(h,rb(5,3.4,.5,1.2,P.dark(C('#0d0e10'),.5)),0,s*8.4,.8);put(h,rb(2.6,14,.6,1,P.dark(C('#0d0e10'),.5)),0,0,.8);bp('fuse',h,1309.5,e(708)).position.z=2.2*S}
 {const h=new T.Group,rk=new T.Group;h.add(rb(16.4,21.7,1.4,1.2,P.dark(C('#26272a'),.5),.3));put(h,rb(11.2,17.5,.1,.5,HOLE),0,0,1.4);rk.add(rb(10.6,16.8,2.6,.8,P.dark(C('#4b4c4f'),.45),.4));rk.rotation.x=.12;put(h,rk,0,0,1.2);put(rk,P.flat(rg(1.7,1.15,.03,P.ink(W))),0,5,2.62);put(rk,P.flat(bx(.6,2.6,.03,P.ink(W))),0,-3.2,2.62);bp('acsw',h,1373.5,e(707)).position.z=2.2*S}}
else{for(const [x,y] of [[42,69],[47.5,301],[1512,63],[1520.5,298]])scr(x,y);
 {const g=new T.Group;g.add(rb(790/sc,162/sc,.9,.2,CASE,.1));for(const [x,y] of [[100,92],[861,159]])put(g,P.cross(2.3),(x-481)/sc,(109-y)/sc,.9);put(B,rb(792/sc,164/sc,.12,.2,HOLE),X(481),Y(109),0);bp('optcover',g,481,109,{zoom:8})}
 {const g=new T.Group;g.add(rg(6.1,4.7,1.6,STEEL));put(g,cy(4.7,.15,HOLE),0,0,.2);for(let i=0;i<5;i++){const a=(180-i*45)*Math.PI/180;put(g,cy(.55,1,STEEL),Math.cos(a)*3.2,Math.sin(a)*3.2-.4,.3)}bp('power',g,357.5,249)}
 bt('Power',2.4,357,217);bt('TELEX',7.4,511,239,{w:800});for(const y of [223,254])put(B,P.flat(bx(40,.5,.03,P.ink(W))),X(511),Y(y),.1);bt('TELEX COMMUNICATIONS, INC.',2.35,511,265);bt('MADE IN U.S.A.',2.35,511,279.5);
 {put(B,P.flat(rg(7.4,7,.03,P.ink(W))),X(217.5),Y(243.5),.1);bt('CE',5.6,217.5,243.5,{w:600})}
 {const g=new T.Group,RED=k.mat('#c8161d',{roughness:.45,metalness:0});g.add(rb(25.4,7.6,3,.4,RED,.2));for(let i=0;i<8;i++){const x=-10.1+i*2.89;put(g,bx(1.9,3.9,.1,HOLE),x,0,3);put(g,rb(1.5,1.6,1,.2,P.WHT),x,1,3)}bp('options',g,817.5,239.5)}
 bt('Options',2.4,743,239.5);bt('Open',2.4,793,214.5);bt('Closed',2.4,795,263);
 {const g=new T.Group;g.add(rb(12.4,12.4,3,.3,P.dark(C('#17181a'),.5),.3));[...'0123456789ABCDEF'].forEach((c,i)=>{const a=(90-i*22.5)*Math.PI/180,o=P.text(c,1.6,{color:W});o.rotation.z=a-Math.PI/2;put(g,o,Math.cos(a)*4.3,Math.sin(a)*4.3,3.05)});const r=new T.Group;r.add(cy(2.5,.7,k.mat('#e8791a',{roughness:.5})));for(const a of [.785,-.785]){const b=bx(2.2,.6,.05,HOLE);b.rotation.z=a;put(r,b,0,0,.68)}put(r,P.flat(P.pl([[-.45,.4],[.45,.4],[0,1.7]],.03,P.ink('#fff'))),0,0,.74);put(g,r,0,0,3);bp('address',g,979,264.5)}
 bt('Address',2.4,976,300.5);bt('Exp.',2.4,1056,228.5);bt('LCP',2.4,1129.5,228.5);bt('Frame',2.4,1235,218);
 bp('exp',jack(14.8,15.6,8),1056,270);bp('lcp',jack(14.8,15.6,8),1128,270);bp('frame12',jack(12.4,13,6),1191.5,274.5);bp('frame9',P.de9(),1271,274);
 const L=(w,h,x,y)=>put(B,P.flat(bx(w/sc,h/sc,.03,P.ink(W))),X(x),Y(y),.1);L(22,6,1201,218);L(22,6,1265,218);L(6,36,1193,233);L(6,40,1273,235)}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
