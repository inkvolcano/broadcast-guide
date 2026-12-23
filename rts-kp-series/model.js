/* 3D model of the KP-5032 / KP-5032PB / KP-4016 / KP-4016PB.
   Scale: S = 0.025 units per mm. Case 441.82 x 87.96 (or 43.8) x 98.5 mm, 482.6 mm over the rack ears (manual p. 15).
   Positions are measured from the maker's square-on photos: front 6.216 px/mm, back 6.65 px/mm. Needs HDParts and KPLCD. */
function KPModel(k,id){
const T=k.T,S=.025,P=HDParts(k,S),big=id[1]=='5',pb=id.endsWith('pb'),H=big?87.96:43.8,D=98.5,hh=H/2;
const X=x=>x/6.216-241.3,Y=y=>hh-y*H/(big?538:266);
const cy=P.cy,bx=P.bx,rb=P.rb,rg=P.rg,put=P.put;
const TAUPE=k.mat('#3f392f',{metalness:.55,roughness:.42}),TAUPE2=k.mat('#302b24',{metalness:.55,roughness:.45}),CASE=P.dark(P.C('#2b2c30'),.8),SIDE=P.dark(P.C('#17181a'),.6),CASEG=P.dark(P.C('#141416'),.9),
 GREY=k.mat('#505254',{metalness:.12,roughness:.55}),KEY=P.dark(P.C('#0e0f11'),.42),HOLE=new T.MeshBasicMaterial({color:'#050505'}),BEZ=P.dark(P.C(pb?'#4a453c':'#2c2d2f'),.5),BEZIN=P.dark(P.C('#1c1d1f'),.55),SILV=k.mat('#808384',{metalness:.35,roughness:.4}),STEEL=k.mat('#7a7d7f',{metalness:.85,roughness:.35});
/* origin: middle of the panel; z = 0 is the back of the rack ears' flange. The case runs back from there. */
const FZ=17,ZC=(D-FZ)/2-0; // FZ: depth of the front plate (estimated from photos)
const F=k.face(null,'left',0,0,(D/2-FZ)*S);   // z=0 back of front plate, z=FZ its front
/* ---------- front plate as a curved skin with real holes ---------- */
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const SC=big?[29,21.5,5]:[14.6,10,2.6],edge=2.4;
const rim=y=>{const a=Math.abs(y)-(hh-edge);return a>0?edge-Math.sqrt(Math.max(0,edge*edge-a*a)):0};
const flat=(x,y)=>FZ-rim(y);
const scoop=(x,y)=>FZ-rim(y)-SC[2]*(1-ss(SC[1],SC[0],Math.abs(y)))-.6*(1-ss(0,SC[1],Math.abs(y)));
const LV=[];for(const e of [1,.66,.33,0])LV.push(hh-edge*(1-Math.sin((1-e)*Math.PI/2))-.0);for(let i=0;i<=8;i++)LV.push(SC[1]+(SC[0]-SC[1])*i/8);LV.push(SC[1]*.66,SC[1]*.33);
const LEV=[...new Set([0,...LV,...LV.map(v=>-v)].map(v=>+v.toFixed(3)))].sort((a,b)=>a-b);
/* outline and holes are point lists in mm, z comes from zf */
function skin(outline,holes,zf,mat,back=0,seam=0){
 const v2=l=>l.map(p=>new T.Vector2(p[0],p[1])),dense=l=>{const o=[];l.forEach((p,i)=>{const q=l[(i+1)%l.length];o.push(p);const c=LEV.filter(y=>y>Math.min(p[1],q[1])+1e-3&&y<Math.max(p[1],q[1])-1e-3);if(p[1]>q[1])c.reverse();for(const y of c)o.push([p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]),y])});return o};
 let O=dense(outline),Hs=holes.map(dense);if(T.ShapeUtils.isClockWise(v2(O)))O.reverse();Hs=Hs.map(h=>T.ShapeUtils.isClockWise(v2(h))?h:h.reverse());
 const pos2=[];const all=[...O,...Hs.flat()],tris=T.ShapeUtils.triangulateShape(v2(O),Hs.map(v2)).map(t=>t.map(i=>all[i])),pos=[],nor=[];
 const N=(x,y)=>{const e=.02,a=(zf(x,y+e)-zf(x,y-e))/(2*e),l=Math.hypot(a,1);return Math.abs(y)>hh-e?[0,Math.sign(y)*.97,.24]:[0,-a/l,1/l]};
 const add=(p,n)=>{pos.push(p[0]*S,p[1]*S,p[2]*S);nor.push(...n)};
 const cut=(poly,y,up)=>{const o=[];poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],a=up?p[1]>=y-1e-6:p[1]<=y+1e-6,b=up?q[1]>=y-1e-6:q[1]<=y+1e-6;if(a)o.push(p);if(a!=b){const t=(y-p[1])/(q[1]-p[1]);o.push([p[0]+(q[0]-p[0])*t,y])}});return o};
 for(const t of tris){const lo=Math.min(...t.map(p=>p[1])),hi=Math.max(...t.map(p=>p[1])),L=[-1e3,...LEV.filter(y=>y>lo+1e-3&&y<hi-1e-3),1e3];for(let i=0;i<L.length-1;i++){let q=t;if(L[i]>-1e3)q=cut(q,L[i],true);if(L[i+1]<1e3)q=cut(q,L[i+1],false);for(let j=1;j<q.length-1;j++)for(const p of [q[0],q[j],q[j+1]])add([p[0],p[1],zf(...p)],N(...p))}}
 for(const l of [O,...Hs])l.forEach((p,i)=>{const q=l[(i+1)%l.length],dx=q[0]-p[0],dy=q[1]-p[1],m=Math.hypot(dx,dy)||1,n=[dy/m,-dx/m,0],a=[...p,zf(...p)],b=[...q,zf(...q)],c=[...p,back],d=[...q,back];const dk=seam&&l==O&&Math.abs(dy)>1e-6;for(const r of [a,c,b,b,c,d])dk?pos2.push(r[0]*S,r[1]*S,r[2]*S):add(r,n)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const m=k.mesh(g,mat);m.material=m.material.clone();m.material.side=T.DoubleSide;m.material.shadowSide=T.BackSide;if(pos2.length){const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(pos2,3));const w=new T.Mesh(q,new T.MeshBasicMaterial({color:'#0a0908',side:T.DoubleSide}));m.add(w)}return m}
const circ=(x,y,r,n=48)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]),rr=(x,y,w,h,r,n=6)=>P.rr(w,h,r,x,y,n);
const g1=.22; // half of a seam
/* seams: x as a function of y. The two around the speaker bow out, and so does the one behind each ear. */
const YS=[];for(let i=0;i<=36;i++)YS.push(-hh+H*i/36);
const col=(a,b)=>[...YS.map(y=>[a(y)+g1,y]),...YS.slice().reverse().map(y=>[b(y)-g1,y])];
const bow=y=>1-ss(big?16:9,big?33:19,Math.abs(y));
const s0=y=>X(130),s1=y=>X(325),s2=y=>X(2065),s3=y=>big?X(2498)-10.4*bow(y):X(2494)-5.5*bow(y),s4=y=>big?X(2642)+10.4*bow(y):X(2642)+5.5*bow(y),s5=y=>X(2872);
const LX=[423,517,610,704,797,891,985,1077,1314,1407,1500,1594,1687,1781,1875,1968].map(X),rows=big?[60,475].map(Y):[Y(219)];
const slot=(x,y,r)=>rr(x,y,12.2,9.3,4.4);
const micP=big?[X(230),Y(405)]:[X(229),Y(135)],hsP=big?[X(2773),Y(405)]:[X(2773),Y(133)],spP=big?[X(2568),Y(268)]:[X(2570),Y(131)],spR=big?121/6.216:97/6.216,conR=10.2;
const BZ=big?[X(345),X(2055),Y(125),Y(412)]:[X(333),X(2059),Y(12),Y(175)],bzc=[(BZ[0]+BZ[1])/2,(BZ[2]+BZ[3])/2,BZ[1]-BZ[0],BZ[2]-BZ[3]];
const hole=[X(big?2048:2049),Y(big?474:218)];
const lev2=big?[[X(2135),Y(60)],[X(2135),Y(475)]]:[];
const KN=big?[[136.5,31.8],[136.5,-31.8]]:[[X(2375),Y(75)],[X(2375),Y(195)]];
/* modules */
F.add(skin(col(s0,s1),[circ(...micP,conR)],scoop,TAUPE,0,1));
F.add(skin(col(s1,s2),[rr(...bzc,big?4:3),...rows.flatMap(y=>LX.map(x=>slot(x,y))),circ(...hole,.75,14)],flat,TAUPE,0,1));
F.add(skin(col(s2,s3),[...lev2.map(p=>slot(...p)),...KN.map(p=>circ(...p,3.6,28))],scoop,TAUPE,0,1));
F.add(skin(col(s3,s4),[circ(...spP,spR+.7,72)],scoop,TAUPE,0,1));
F.add(skin(col(s4,s5),[circ(...hsP,conR)],scoop,TAUPE,0,1));
/* dark core seen through seams and slots */
put(F,bx(441,H-2,5,CASEG),0,0,3);
/* ---------- rack ears ---------- */
const EW=241.3,tab=big?[X(2895),13.6]:[X(2895),big?13.6:10.4];
for(const sx of [-1,1]){const ic=sx>0?'':'';const slots=[1,-1].map(q=>[sx*(X(2940)),q*(big?Y(32):Y(37))]);
 // flange with the two slots
 F.add(P.put(new T.Group,skin(rr(sx*(241.3+X(2872))/2,0,241.3-X(2872)-.3,H,1.6),slots.map(p=>rr(...p,9.4,7.1,3.5)),(x,y)=>4.6,TAUPE2)));
 // body in front of the flange: full height at the seam, narrows to the scooped middle at the outer edge
 const ty=big?hh-13.6:hh-12,R=big?7:5.5,x0=X(2872)+.2,xi=X(2894)-0,o=[];o.push([x0,-hh]);o.push([xi-1.2,-hh]);for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;o.push([xi+R-Math.cos(a)*R,-ty-(big?1:0)-R+Math.sin(a)*R+(big?1:0)])}o.push([EW-.8,-ty]);o.push([EW-.8,ty]);for(let i=10;i>=0;i--){const a=i/10*Math.PI/2;o.push([xi+R-Math.cos(a)*R,ty+R-Math.sin(a)*R])}o.push([xi-1.2,hh]);o.push([x0,hh]);
 F.add(skin(o.map(([x,y])=>[sx*x,y]),[],(x,y)=>{const e=Math.abs(x);return scoop(x,y)-(e>EW-3?(1-Math.sqrt(1-((e-EW+3)/3)**2*.98))*2.2:0)},TAUPE,4.4))}
F.children.slice(-4).forEach(o=>k.part('rack',o,{zoom:9}));
/* ---------- displays ---------- */
const dz=FZ-3.6;
{const g=new T.Group,W=bzc[2]-.5,Hb=bzc[3]-.5;const wY=big?[Y(152),Y(387)]:[Y(28),Y(155)],win=[[X(big?380:372),X(big?1134:1138)],[X(big?1264:1264),X(big?2018:2036)]];
 // bezel plate with two windows, sloping inner walls drawn as a second, smaller frame
 const wins=win.map(([a,b])=>rr((a+b)/2-bzc[0],(wY[0]+wY[1])/2-bzc[1],b-a+5,wY[0]-wY[1]+(big?6:3),1.2));
 const o=P.holed(P.shape(rr(0,0,W,Hb,big?3.8:2.8)),wins.map(w=>w.slice().reverse()),FZ-1-6,BEZ,.35);put(g,o,0,0,6-0);
 win.forEach(([a,b])=>{const w=b-a,h=wY[0]-wY[1],cx=(a+b)/2-bzc[0],c=(wY[0]+wY[1])/2-bzc[1];
  const q=(z,p,n)=>P.rr(p,n,1,cx,c,4).map(([x,y])=>[x,y]),v=[],A=q(0,w+5,h+(big?6:3)),B=q(0,w+.4,h+.4),n=A.length;for(let i=0;i<n;i++){const j=(i+1)%n,a1=[...A[i],FZ-1.1],a2=[...A[j],FZ-1.1],b1=[...B[i],dz-.2],b2=[...B[j],dz-.2];for(const t of [a1,b1,a2,a2,b1,b2])v.push(...t.map(e=>e*S))}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();const m=k.mesh(ge,BEZIN);m.material=m.material.clone();m.material.side=T.DoubleSide;g.add(m);
  put(g,rb(w+.4,h+.4,.2,.6,P.dark(P.C('#050506'),.25)),cx,c,dz-.4)});
 put(F,k.part('bezel',g,{zoom:12}),bzc[0],bzc[1],0);
 const st=KPLCD.start(big,pb),AW=120.1,AH=big?35.86:18.77,ax=[[X(388),X(1126)],[X(1272),X(2010)]];
 ax.forEach(([a,b],i)=>{const c=(a+b)/2,cyy=big?(Y(160)+Y(379))/2:Y(33)-AH/2,s=k.screen(AW*S,AH*S,big?1728:1728,(g,w,h,s)=>KPLCD.draw(g,w,h,s&&s.keys?s:st,i));put(F,k.part('display',s,{zoom:big?7:6}),c,cyy,dz+.02)})}
/* ---------- lever and pushbutton keys ---------- */
const pocket=(x,y)=>{put(F,rb(12.6,9.7,.2,4.4,HOLE),x,y,6)};
const lever=()=>{const g=new T.Group,l=new T.Group;put(g,l,0,0,8);
 // flat paddle, a little wider at the tip, rounded edges
 const sh=(w,h,z)=>({z,pts:P.rr(w,h,1.1,0,0,3)}),R=[sh(5.6,3.2,0),sh(6.2,3.4,6),sh(7,3.9,12),sh(7.5,4.1,20),sh(6.9,3.5,FZ+12.6-8.6),sh(5.8,2.6,FZ+12.6-8)],v=[],n=R[0].pts.length;
 for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,p=(a,m)=>[...R[a].pts[m],R[a].z];for(const t of [p(r,i),p(r,j),p(r+1,i),p(r+1,i),p(r,j),p(r+1,j)])v.push(...t.map(e=>e*S))}
 const e=R.at(-1);for(let i=1;i<n-1;i++)for(const t of [0,i,i+1])v.push(...e.pts[t].map(q=>q*S),e.z*S);
 const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();const m=k.mesh(ge,GREY);l.add(m);put(l,rb(8.6,5.4,2,2,CASEG),0,0,-1);g.userData.lever=l;return g};
const button=()=>{const g=new T.Group;put(g,k.rbox(9.2*S,7*S,9*S,2.1*S,GREY,1.1*S),0,0,FZ-6.4);return g};
rows.forEach((y,r)=>LX.forEach((x,i)=>{pocket(x,y);const sp=!big&&i>13;const isL=!pb||sp,pid=sp?(i==14?'mickey':'cwwkey'):'keys';put(F,k.part(pid,isL?lever():button(),{press:1,zoom:5}),x,y,0)}));
lev2.forEach(([x,y],i)=>{pocket(x,y);put(F,k.part(i?'cwwkey':'mickey',lever(),{zoom:5}),x,y,0)});
/* ---------- marking between the keys ---------- */
const W='#f1f1ec',tx=(t,h,x,y,o={},z=FZ)=>put(F,P.text(t,h,{color:W,...o}),x,y,z+.08);
{const mx=X(1195),my=big?Y(476):Y(219),g=new T.Group;if(!pb){const d=[];for(let i=0;i<48;i++){const a=i/48*6.28318,r=.95+1.55*Math.pow(Math.abs(Math.cos(2*a)),5);d.push([Math.cos(a)*r,Math.sin(a)*r])}const s=P.shape(d);s.holes.push(new T.Path(circ(0,0,.45,16).reverse().map(p=>new T.Vector2(p[0]*S,p[1]*S))));const m=P.flat(k.mesh(new T.ShapeGeometry(s),P.ink(W)));put(g,m,0,0,0);for(const [t,x,y] of [['LISTEN',0,4],['TALK',0,-4.3],['VOL-',-5.6,0],['VOL+',5.6,0]])put(g,P.text(t,1.45,{color:W}),x,y,0)}
 else{put(g,P.flat(rb(6.2,4,.05,1.6,P.ink(W))),0,.6,0);put(g,P.text('TALK',1.5,{color:W}),0,-3.6,0)}put(F,k.part('marker',g,{zoom:5}),mx,my,FZ+.1)}
put(F,cy(.75,.1,HOLE),...hole,FZ-3);
/* ---------- keypad ---------- */
const zk=scoop(0,0),keyc=(q,w,h)=>{const g=new T.Group;g.add(k.rbox(w*S,h*S,(FZ+3.2-9)*S,1.1*S,KEY,.5*S));const c=document.createElement('canvas');const s=k.screen((w-1)*S,(h-1)*S,192,(G,cw,ch,st)=>KPLCD.legend(G,cw,ch,q,st,pb));s.material.transparent=true;s.material.polygonOffset=true;s.material.polygonOffsetFactor=-2;put(g,s,0,0,FZ+3.2-9+.03);return g};
{const put1=(q,x,y,w,h)=>{put(F,rb(w+.9,h+.9,.3,1.3,HOLE),x,y,zk+.02-.25);put(F,k.part('k_'+q[0],keyc(q,w,h),{press:1,zoom:4.5}),x,y,9)};
 const cx=big?[2212,2290,2369]:[2126,2205,2283],ry=big?[168,235,302,370]:[47,106,164,222];
 KPLCD.KEYS.pad.forEach((r,j)=>r.forEach((q,i)=>put1(q,X(cx[i]),Y(ry[j]),big?10.6:10.4,big?8.6:7)));
 if(big)KPLCD.KEYS.side.forEach((q,j)=>put1(q,X(2133),Y(161+54*j),10.2,6.4))}
/* ---------- volume knobs ---------- */
const knob=()=>{const g=new T.Group,n=16,pts=(r,d)=>Array.from({length:n*6},(_,i)=>{const a=i/(n*6)*6.28318,f=(i%6)==0?d:(i%6==1||i%6==5)?d*.45:0;return [Math.cos(a)*(r-f),Math.sin(a)*(r-f)]});g.add(cy(3.2,12,STEEL));put(g,k.plate(pts(6.2,.3).map(p=>p.map(q=>q*S)),(FZ+12.6-13.4)*S,GREY,.9*S),0,0,13.4);return g};
KN.forEach((p,i)=>put(F,k.part(i?'main':'aux',knob(),{turn:1,zoom:5}),p[0],p[1],0));
KN.forEach(p=>put(F,cy(3.6,.2,HOLE),...p,FZ-(big?1:3)-3));
{const zt=big?FZ:scoop(0,Y(60));if(big){const br=(x,y)=>{const g=new T.Group,b=(w,h,a,c)=>put(g,P.flat(bx(w,h,.03,P.ink(W))),a,c,0);b(.32,3.2,0,0);b(1.9,.32,.95,1.6);b(1.9,.32,.95,-1.6);b(1.4,.32,-.7,0);put(F,g,x,y,FZ+.06)};br(X(2187),Y(60));br(X(2187),Y(476));
  tx('MIC MUTE',2.3,X(2210),Y(45),{align:'left'});tx('MIC SEL.',2.3,X(2210),Y(76),{align:'left'});tx('CLR',2.3,X(2210),Y(461),{align:'left'});tx('CWW',2.3,X(2210),Y(492),{align:'left'});tx('AUX',2.3,X(2444),Y(62));tx('VOLUME',2.3,X(2444),Y(81));tx('MAIN',2.3,X(2450),Y(457));tx('VOLUME',2.3,X(2450),Y(476))}
 else{const L=(t,x,y)=>tx(t,2.3,X(x),Y(y),{align:'left'},scoop(0,Y(y)));L('AUX',2414,47);L('VOL.',2414,66);L('MAIN',2414,204);L('VOL.',2414,222)}}
/* ---------- names ---------- */
tx(big?'KP-5032':'KP-4016',2.9,X(big?2784:2779),Y(big?40:31),{w:700});tx('RTS',4,X(224),Y(big?48:38),{w:700});
/* ---------- speaker ---------- */
{const g=new T.Group,c=document.createElement('canvas'),q=c.getContext('2d');put(g,cy(spR+.5,.3,HOLE),0,0,4);put(g,rg(spR+.6,spR-.7,3,P.dark(P.C('#101113'),.5)),0,0,FZ-SC[2]-3.2);
 const p=big?2.55:2.62,hr=big?.88:.92,hs=[];for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const x=(i+(j&1?.5:0))*p,y=j*p*.866;if(Math.hypot(x,y)<spR-2)hs.push([x,y])}
 const dome=new T.CircleGeometry((spR-.4)*S,64);put(g,k.mesh(dome,P.dark(P.C('#161719'),.6)),0,0,FZ-SC[2]-.9);
 const im=new T.InstancedMesh(new T.CircleGeometry(hr*S,14),new T.MeshBasicMaterial({color:'#020202'}),hs.length),ed=new T.InstancedMesh(new T.RingGeometry(hr*S,(hr+.13)*S,14),new T.MeshStandardMaterial({color:P.C('#33353a'),roughness:.4,metalness:.5}),hs.length),M=new T.Matrix4;hs.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M);ed.setMatrixAt(i,M)});put(g,im,0,0,FZ-SC[2]-.86);put(g,ed,0,0,FZ-SC[2]-.85);
 put(F,k.part('speaker',g,{zoom:6}),...spP,0)}
/* ---------- microphone and headset sockets on the front ---------- */
{const g=new T.Group,z=FZ-SC[2]*(big?.55:1);put(g,cy(conR-.1,.3,HOLE),0,0,4.5);put(g,rg(conR-.1,9.2,z-5.5,BEZIN),0,0,4.8);put(g,k.tube(9.5*S,8.6*S,5.5*S,(z+1.4-6)*S,SILV),0,0,6);put(g,rg(5.6,4.9,z-6,STEEL),0,0,6);for(let i=0;i<4;i++)put(g,rg(5.5,4.7,.35,STEEL),0,0,z-1.2-i*1.1);put(F,k.part('panelmic',g,{zoom:5}),...micP,0);
 const h=new T.Group;put(h,cy(conR-.1,.3,HOLE),0,0,2);put(h,rg(8,6.5,z-5.4,SILV),0,0,5);put(h,cy(6.5,z-6.2,P.dark(P.C('#1b1c1e'),.5)),0,0,5);put(h,rg(2.2,1.8,.15,CASEG),0,0,z-1.15);
 for(let i=0;i<5;i++){const a=(-28+i*59)*Math.PI/180;put(h,cy(.85,.1,HOLE),Math.cos(Math.PI-a)*4.4,Math.sin(Math.PI-a)*4.4,z-1.15)}put(h,bx(1.6,1.2,2,SILV),5.4,-6.4,z-3);put(F,k.part('fronths',h,{zoom:5}),...hsP,-2.6)}
/* ---------- case ---------- */
const CZ=D/2-FZ,cb=D-FZ,W0=441.82;{const sideT=2.2;
 const c=k.rbox((W0-2*sideT)*S,H*S,cb*S,.8*S,CASE,.3*S);const G=k.group(null,0,0,-D/2*S);G.add(c);
 for(const sx of [-1,1]){const f=k.face(null,sx>0?'rear':'front',sx*(W0/2-sideT)*S,0,(CZ-cb/2)*S),pl=rb(cb+5,H-.3,sideT,1.8,SIDE,.25);put(f,pl,sx>0?-1.6:1.6,0,0);
  // on this face x runs to the back of the case for +x, mirrored on the other side
  const g=new T.Group,pt=[],grp=(cx,cyy,n,m)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)pt.push([cx+(i-(n-1)/2)*4.1,cyy+(j-(m-1)/2)*4.1])};
  if(big){for(let a=0;a<4;a++)for(let b=0;b<3;b++)grp((a-1.5)*13.4,(b-1)*13.4,3,3);for(const q of [1,-1])for(const x of [-4.7,4.7])grp(x,q*26.8,2,3)}else{grp(-20.1,0,3,2);grp(20.1,0,3,2);for(const x of [-6.7,6.7]){grp(x,4.7,3,2);grp(x,-4.7,3,2);}}
  const im=new T.InstancedMesh(new T.CircleGeometry(1.7*S,16),new T.MeshBasicMaterial({color:'#020202'}),pt.length),ed=new T.InstancedMesh(new T.RingGeometry(1.7*S,1.92*S,16),new T.MeshStandardMaterial({color:P.C('#2c2e32'),roughness:.5}),pt.length),M=new T.Matrix4;pt.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M);ed.setMatrixAt(i,M)});put(g,im,0,0,.02);put(g,ed,0,0,.03);put(f,k.part('vents',g,{zoom:8}),0,0,sideT);
  const sy=big?33:13.5;for(const [x,y] of [[-32,sy],[-32,-sy],[32,sy],[32,-sy]])put(f,P.cross(3),x,y,sideT)}
 const t=k.face(null,'top',0,hh*S,(CZ-cb/2)*S);for(const x of [-205,-107,0,107,205])put(t,rb(10,3.4,.1,.3,HOLE),x,-cb/2+7,0);for(const x of [-156,-52,52,156])put(t,P.cross(1.3),x,-cb/2+5,0);
 {const lb=new T.Group,e=(w,h,x,y)=>put(lb,bx(w,h,.05,P.dark(P.C('#2a2b2e'),.8)),x,y,0);e(92,.25,0,13);e(92,.25,0,-13);e(.25,26,-46,0);e(.25,26,46,0);put(t,lb,165,cb/2-18,0)}
}
/* underside: no official picture exists, so it is striped */
{const f=k.face(null,'bottom',0,-hh*S,(CZ-cb/2)*S),s=k.screen((W0-6)*S,(cb-4)*S,1024,(g,w,h)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,w,h);g.strokeStyle='#55585e';g.lineWidth=6;for(let x=-h;x<w;x+=34){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.stroke()}g.fillStyle='#2b2c30';g.fillRect(w/2-250,h/2-24,500,48);g.fillStyle='#d5d8da';g.font='600 30px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Underside not confirmed',w/2,h/2+2)});put(f,k.part('under',s,{zoom:14}),0,0,.15)}
/* ---------- back ---------- */
const B=k.face(null,'right',0,0,-D/2*S),bX=x=>(x-1500)/6.65,bY=y=>big?(292-y)/6.65:(292-(y+0))/6.65-(big?0:0),dy=big?0:0;
/* on the 1 RU panel everything sits 296 px higher in the photo, with the middle at 143 */
const bYY=y=>big?(292-y)/6.65:(143-(y-296))/6.65,bt=(t,h,x,y,o={})=>put(B,P.text(t,h,{color:'#eceeee',...o}),bX(x),bYY(y),.12),bp=(id,o,x,y,z=0,q={})=>put(B,id?k.part(id,o,{zoom:5,...q}):o,bX(x),bYY(y),z);
const sX=y=>big?y:y+296;
for(const [x,y] of big?[[65,117],[148,537],[1700,537],[2308,537],[2815,537],[2936,117]]:[[64,118],[148,241],[1700,240],[2309,240],[2852,240],[2935,118]])put(B,P.cross(3),bX(x),bYY(sX(y)),0);
if(big){for(const x of [744,1182])put(B,k.part('bracket',(()=>{const g=new T.Group;g.add(cy(1.7,.1,HOLE));g.add(rg(2,1.7,.15,CASEG));return g})(),{zoom:7}),bX(x),bYY(167),0);const g=new T.Group;g.add(cy(3.2,.1,HOLE));put(g,bx(6.2,.8,.15,CASE),0,0,.05);put(B,k.part('tie',g,{zoom:7}),bX(1730),bYY(66),0)}
{const g=new T.Group;put(g,cy(7.1,1.6,P.dark(P.C('#1a1b1d'),.5),{top:6.7}));put(g,rg(6.7,5,2.6,P.dark(P.C('#101113'),.5)));put(g,cy(5,.5,HOLE));put(g,cy(4.2,1.8,P.dark(P.C('#16171a'),.5)),0,0,.1);for(const [x,y] of [[-1.9,1.1],[1.9,1.1],[0,-1.7]])put(g,cy(.6,.05,HOLE),x,y,1.9);bp('power',g,297,415);
 // pin drawing printed under it
 const m=new T.Group;put(m,P.flat(rg(3.6,3.35,.03,P.ink('#eceeee'))));for(const [x,y] of [[-1.3,1.2],[1.3,1.2],[-1.3,-1.2]])put(m,P.flat(cy(.55,.03,P.ink('#eceeee'))),x+(y<0?1.3:0)*0,y,0);bp(null,m,298,501,.1)}
bt('POWER',1.9,297,344);bt('GND',1.35,262,480);bt('+24VDC',1.35,355,513);bt('⏚',1.6,262,522);bt('J1',1.9,300,543);
{const g=new T.Group;put(g,rb(9,7.8,2.4,.4,P.dark(P.C('#111214'),.5),.2));for(const x of [-1.9,1.9]){put(g,rb(3.2,5.6,.1,.3,HOLE),x,0,2.4);put(g,bx(.9,.9,1.6,STEEL),x,.3,1.9)}bp('spkout',g,409,392)}
bt('SPEAKER',1.9,409,344);{const a=P.text('SPK-',1.4,{color:'#eceeee'}),b=P.text('SPK+',1.4,{color:'#eceeee'});a.rotation.z=b.rotation.z=Math.PI/2;put(B,a,bX(397),bYY(444),.12);put(B,b,bX(420),bYY(444),.12)}bt('J2',1.9,409,473);
const xl=(male,n)=>{const g=new T.Group;put(g,rg(11.6,9.8,2,P.PLB));put(g,rg(11,9.9,.5,k.mat('#2b2d30',{roughness:.4})),0,0,2);put(g,cy(9.8,.3,HOLE));for(const [x,y] of [[-9.9,9.9],[9.9,-9.9]]){put(g,cy(4.1,1.6,P.PLB),x,y,0);put(g,P.cross(2.4),x,y,1.6)}
 const pos=n==5?[[-4.6,.6],[-3.2,-0+3.7],[0,4.4]].concat([[3.2,3.7],[4.6,.6]]).map(([x,y])=>[x,y-1.4]):[[-4,-.8],[4,-.8],[0,3.4]];
 if(male){put(g,bx(5,.7,1.4,P.CHR),0,-8.9,.3);for(const p of pos)put(g,cy(1.25,2.2,P.CHR,{top:.9}),p[0],p[1],.3)}else{put(g,cy(8.6,1.7,k.mat('#17181a',{roughness:.45})),0,0,.2);for(const p of pos){put(g,cy(n==5?1:1.45,.1,HOLE),p[0],p[1],1.88);put(g,rg(n==5?.8:1.15,n==5?.5:.75,.12,P.GOLD),p[0],p[1],1.88)}}return g};
[['aux1',539,0,3,'AUX1','J3'],['aux2',709,0,3,'AUX2','J4'],['headset',881,0,5,'HEADSET','J5'],['extmic',1118,0,3,'EXT MIC','J6'],['lineout',1289,1,3,'LINE OUT/','J7']].forEach(([i,x,m,n,t,j])=>{bp(i,xl(m,n),x,451);if(i=='lineout'){bt(t,1.9,x+8,337);bt('MIC OUT',1.9,x+8,355)}else bt(t,1.9,x,355);bt(j,1.9,x,549)});
/* RJ-45 with a light shell */
const rj=(w,h,dn)=>{const g=new T.Group,sh=k.mat('#d8d3c4',{metalness:.25,roughness:.45}),oy=dn?-1:1,op=[[-5.9,-4.2],[5.9,-4.2],[5.9,2],[3.2,2],[3.2,3.6],[-3.2,3.6],[-3.2,2],[-5.9,2]].map(([x,y])=>[x,y*oy]);if(dn)op.reverse();put(g,P.holed(P.shape(P.rr(w,h,.5)),[op.slice().reverse()],1.3,sh,.15));put(g,rb(12.6,9,.2,.2,HOLE),0,0,.05);for(let n=0;n<8;n++)put(g,bx(.5,3,.6,P.GOLD),-3.57+n*1.02,(dn?1:-1)*2.4,.4);return g};
bp('frame',rj(16.8,13.5,0),1457,410);bt('FRAME',1.9,1457,344);bt('J8',1.9,1457,471);bp('exp',rj(16.8,13.5,0),1597,410);bt('EXP/LCP',1.9,1604,344);bt('J9',1.9,1600,471);
{const g=new T.Group;put(g,rb(29.2,12,3,.4,P.dark(P.C('#17181a'),.5),.2));for(let r=0;r<2;r++)for(let i=0;i<6;i++){put(g,rb(2.9,3.8,.1,.3,HOLE),(i-2.5)*3.5,r?2.4:-2.4,3);put(g,bx(.8,.8,1.6,STEEL),(i-2.5)*3.5,r?2.4:-2.4,2.5)}for(const x of [-12.6,12.6]){put(g,cy(1.5,.4,P.dark(P.C('#2a2b2d'),.5)),x,0,3);put(g,bx(2,.4,.1,HOLE),x,0,3.4)}bp('gpio',g,1795,404);
 const L=['C','NC','NO','A+','K-','⏚'];for(const [y,q] of [[345,1],[466,0]])L.forEach((t,i)=>{const o=P.text(t,1.45,{color:'#eceeee'});o.rotation.z=Math.PI/2;put(B,o,bX(1795)+(i-2.5)*3.5,bYY(y),.12)});
 const ln=(w,x,y)=>put(B,P.flat(bx(w,.2,.03,P.ink('#eceeee'))),bX(x),bYY(y),.1);ln(9.4,1760,325);ln(9.4,1830,325);ln(9.4,1760,484);ln(9.4,1830,484);bt('RLY 1',1.35,1760,315);bt('OPT 1',1.35,1832,315);bt('RLY 2',1.35,1760,494);bt('OPT 2',1.35,1832,494);bt('J10',1.9,1795,522)}
for(const [i,x,j] of [['eth1',2467,'J11'],['eth2',2610,'J12']]){const g=rj(18.6,15.6,1),l=(c,x)=>put(g,rb(2.4,1.8,.1,.2,k.mat(c,{roughness:.4})),x,-6.3,1.3);l('#8a7a1e',-6.9);l('#2f8a3a',6.9);bp(i,g,x,417);bt(j,1.9,x,490)}
{const g=new T.Group;put(g,fr2(16.6,10.6,3,.7,STEEL));put(g,rb(15.4,9.4,.2,.2,HOLE),0,0,.05);for(let i=0;i<2;i++)put(g,bx(1.6,3.4,1.4,STEEL),7.4,(i?-1:1)*2.6,.8);put(g,bx(9,1,2,P.dark(P.C('#1b1c1e'),.6)),-1,-.6,.2);bp('sfp',g,2751,400);
 const d=new T.Group;put(d,P.flat(cy(1.75,.9,P.ink('#d3ea1a'),{top:1.5})));bp('sfpled',d,2840,402)}
function fr2(w,h,d,t,m){return k.frame(w*S,h*S,d*S,t*S,.5*S,m)}
bt('OMNEO',2,2600,321,{w:700});bt('ETHERNET',1.9,2541,344);bt('OPTICAL',1.9,2748,344);bt('OPTICAL',1.35,2841,361);bt('DETECT',1.35,2841,377);bt('J13',1.9,2751,456);
{const l=(w,h,x,y)=>put(B,P.flat(bx(w,h,.03,P.ink('#eceeee'))),bX(x),bYY(y),.1);l(22,.25,2478,321);l(21,.25,2726,321);l(.25,5.5,2406,339);l(.25,5.5,2798,339)}
{const g=new T.Group,l=(w,h,x,y,r=0)=>{const o=P.flat(bx(w,h,.03,P.ink('#eceeee')));o.rotation.z=r;put(g,o,x,y,0)};l(3.4,.3,0,1.9);l(.3,4,-1.5,-.2,.08);l(.3,4,1.5,-.2,-.08);l(2.6,.3,0,-2.2);l(6.2,.3,0,0,.85);l(6.2,.3,0,0,-.85);l(4.2,1.1,0,-4.4);bp(null,g,163,425,.1)}
/* rest position of every pressable part, taken once everything is in place */
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
