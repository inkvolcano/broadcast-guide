/* 3D model of the RTS KP-3016, KP-3016A and EKP-3016.
   Scale: S = 0.025 units per mm. Case 441.82 x 43.8 x 98.5 mm (EKP 99.5 mm), 482.6 mm over the rack ears (manual p. 10 and 157).
   Front measured from the maker's square-on photos (3.705 px/mm); it is the same housing as the KP-4016, so the front skin shares that model's
   measurements (6.216 px/mm there). Back measured from the figures on p. 13 (3.722 px/mm) and p. 158 (2.879 px/mm). Needs HDParts and KPLCD. */
function KPModel(k,id){
const T=k.T,S=.025,P=HDParts(k,S),big=false,pb=false,ek=id=='ek',an=id=='k3a',H=43.8,D=ek?99.5:98.5,hh=H/2;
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
F.add(skin(col(s0,s1),ek?[]:[circ(...micP,conR)],scoop,TAUPE,0,1));
F.add(skin(col(s1,s2),[rr(...bzc,big?4:3),...rows.flatMap(y=>LX.map(x=>slot(x,y))),circ(...hole,.75,14)],flat,TAUPE,0,1));
if(ek)F.add(k.part('blank',skin(col(s2,s5),[],scoop,TAUPE,0,1),{zoom:9}));else{F.add(skin(col(s2,s3),[...lev2.map(p=>slot(...p)),...KN.map(p=>circ(...p,3.6,28))],scoop,TAUPE,0,1));
F.add(skin(col(s3,s4),[circ(...spP,spR+.7,72)],scoop,TAUPE,0,1));
F.add(skin(col(s4,s5),[circ(...hsP,conR)],scoop,TAUPE,0,1))}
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
 const st=KPLCD.start(ek),AW=120.1,AH=big?35.86:18.77,ax=[[X(388),X(1126)],[X(1272),X(2010)]];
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
rows.forEach((y,r)=>LX.forEach((x,i)=>{pocket(x,y);const sp=!ek&&i>13;const isL=!pb||sp,pid=sp?(i==14?'mickey':'cwwkey'):'keys';put(F,k.part(pid,isL?lever():button(),{press:1,zoom:5}),x,y,0)}));
lev2.forEach(([x,y],i)=>{pocket(x,y);put(F,k.part(i?'cwwkey':'mickey',lever(),{zoom:5}),x,y,0)});
/* ---------- marking between the keys ---------- */
const W='#f1f1ec',tx=(t,h,x,y,o={},z=FZ)=>put(F,P.text(t,h,{color:W,...o}),x,y,z+.08);
{const mx=X(1195),my=big?Y(476):Y(219),g=new T.Group;if(!pb){const d=[[0,2.7],[-.35,2.1],[-1.25,.75],[-1.35,0],[-1.25,-.75],[-.35,-2.1],[0,-2.7],[.35,-2.1],[1.25,-.75],[1.35,0],[1.25,.75],[.35,2.1]];const s=P.shape(d);s.holes.push(new T.Path(circ(0,0,.6,16).reverse().map(p=>new T.Vector2(p[0]*S,p[1]*S))));const m=P.flat(k.mesh(new T.ShapeGeometry(s),k.mat('#e4e4de',{roughness:.9})));put(g,m,0,0,0);for(const [t,x,y] of [['LISTEN',0,4],['TALK',0,-4.3]])put(g,P.text(t,1.45,{color:W}),x,y,0)}
 else{put(g,P.flat(rb(6.2,4,.05,1.6,P.ink(W))),0,.6,0);put(g,P.text('TALK',1.5,{color:W}),0,-3.6,0)}put(F,k.part('marker',g,{zoom:5}),mx,my,FZ+.1)}
put(F,k.part('reset',(()=>{const g=new T.Group;put(g,cy(.75,.1,HOLE),0,0,FZ-3);put(g,rg(1.15,.75,.12,CASEG),0,0,FZ-.05);return g})(),{zoom:4}),...hole,0);
/* ---------- keypad ---------- */
const zk=scoop(0,0),keyc=(q,w,h)=>{const g=new T.Group;g.add(k.rbox(w*S,h*S,(FZ+3.2-9)*S,1.1*S,KEY,.5*S));const c=document.createElement('canvas');const s=k.screen((w-1)*S,(h-1)*S,192,(G,cw,ch,st)=>KPLCD.legend(G,cw,ch,q,st));s.material.transparent=true;s.material.polygonOffset=true;s.material.polygonOffsetFactor=-2;put(g,s,0,0,FZ+3.2-9+.03);return g};
if(!ek){const put1=(q,x,y,w,h)=>{put(F,rb(w+.9,h+.9,.3,1.3,HOLE),x,y,zk+.02-.25);put(F,k.part('k_'+q[0],keyc(q,w,h),{press:1,zoom:4.5}),x,y,9)};
 KPLCD.KEYS.forEach((r,j)=>r.forEach((q,i)=>put1(q,100.6+12.6*i,hh-16.9-9.45*j,10.6,7.2)))}
/* ---------- volume knobs ---------- */
const knob=()=>{const g=new T.Group,n=16,pts=(r,d)=>Array.from({length:n*6},(_,i)=>{const a=i/(n*6)*6.28318,f=(i%6)==0?d:(i%6==1||i%6==5)?d*.45:0;return [Math.cos(a)*(r-f),Math.sin(a)*(r-f)]});g.add(cy(3.2,12,STEEL));put(g,k.plate(pts(6.2,.3).map(p=>p.map(q=>q*S)),(FZ+12.6-13.4)*S,GREY,.9*S),0,0,13.4);return g};
if(!ek){KN.forEach((p,i)=>put(F,k.part(i?'main':'aux',knob(),{turn:1,zoom:5}),p[0],p[1],0));
KN.forEach(p=>put(F,cy(3.6,.2,HOLE),...p,FZ-(big?1:3)-3));
const L=(t,x,y)=>tx(t,2.3,X(x),Y(y),{align:'left'},scoop(0,Y(y)));if(an)L('MENU',2412,57);else{L('AUX',2414,47);L('VOL.',2414,66)}L('MAIN',2414,204);L('VOL.',2414,222)}
/* ---------- names ---------- */
tx(ek?'EKP-3016':an?'KP-3016A':'KP-3016',2.9,ek?201:204.4,Y(31),{w:700});tx('RTS',4,X(224),Y(big?48:38),{w:700});
/* ---------- speaker ---------- */
if(!ek){const g=new T.Group,c=document.createElement('canvas'),q=c.getContext('2d');put(g,cy(spR+.5,.3,HOLE),0,0,4);put(g,rg(spR+.6,spR-.7,3,P.dark(P.C('#101113'),.5)),0,0,FZ-SC[2]-3.2);
 const p=big?2.55:2.62,hr=big?.88:.92,hs=[];for(let j=-12;j<=12;j++)for(let i=-12;i<=12;i++){const x=(i+(j&1?.5:0))*p,y=j*p*.866;if(Math.hypot(x,y)<spR-2)hs.push([x,y])}
 const dome=new T.CircleGeometry((spR-.4)*S,64);put(g,k.mesh(dome,P.dark(P.C('#161719'),.6)),0,0,FZ-SC[2]-.9);
 const im=new T.InstancedMesh(new T.CircleGeometry(hr*S,14),new T.MeshBasicMaterial({color:'#020202'}),hs.length),ed=new T.InstancedMesh(new T.RingGeometry(hr*S,(hr+.13)*S,14),new T.MeshStandardMaterial({color:P.C('#33353a'),roughness:.4,metalness:.5}),hs.length),M=new T.Matrix4;hs.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M);ed.setMatrixAt(i,M)});put(g,im,0,0,FZ-SC[2]-.86);put(g,ed,0,0,FZ-SC[2]-.85);
 put(F,k.part('speaker',g,{zoom:6}),...spP,0)}
/* ---------- microphone and headset sockets on the front ---------- */
if(!ek){const g=new T.Group,z=FZ-SC[2]*(big?.55:1);put(g,cy(conR-.1,.3,HOLE),0,0,4.5);put(g,rg(conR-.1,9.2,z-5.5,BEZIN),0,0,4.8);put(g,k.tube(9.5*S,8.6*S,5.5*S,(z+1.4-6)*S,SILV),0,0,6);put(g,rg(5.6,4.9,z-6,STEEL),0,0,6);for(let i=0;i<4;i++)put(g,rg(5.5,4.7,.35,STEEL),0,0,z-1.2-i*1.1);put(F,k.part('panelmic',g,{zoom:5}),...micP,0);
 const h=new T.Group;put(h,cy(conR-.1,.3,HOLE),0,0,2);put(h,rg(8,6.5,z-5.4,SILV),0,0,5);put(h,cy(6.5,z-6.2,P.dark(P.C('#1b1c1e'),.5)),0,0,5);put(h,rg(2.2,1.8,.15,CASEG),0,0,z-1.15);
 for(let i=0;i<5;i++){const a=(-28+i*59)*Math.PI/180;put(h,cy(.85,.1,HOLE),Math.cos(Math.PI-a)*4.4,Math.sin(Math.PI-a)*4.4,z-1.15)}put(h,bx(1.6,1.2,2,SILV),5.4,-6.4,z-3);put(F,k.part('fronths',h,{zoom:5}),...hsP,-2.6)}
/* ---------- case ---------- */
const CZ=D/2-FZ,cb=D-FZ,W0=441.82;{const sideT=2.2;
 const c=k.rbox((W0-2*sideT)*S,H*S,cb*S,.8*S,CASE,.3*S);const G=k.group(null,0,0,-D/2*S);G.add(c);
 for(const sx of [-1,1]){const f=k.face(null,sx>0?'rear':'front',sx*(W0/2-sideT)*S,0,(CZ-cb/2)*S),pl=rb(cb+5,H-.3,sideT,1.8,SIDE,.25);put(f,pl,sx>0?-1.6:1.6,0,0);
  // on this face x runs to the back of the case for +x, mirrored on the other side
  const g=new T.Group,pt=[],grp=(cx,cyy,n,m)=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++)pt.push([cx+(i-(n-1)/2)*4.1,cyy+(j-(m-1)/2)*4.1])};
  if(big){for(let a=0;a<4;a++)for(let b=0;b<3;b++)grp((a-1.5)*13.4,(b-1)*13.4,3,3);for(const q of [1,-1])for(const x of [-4.7,4.7])grp(x,q*26.8,2,3)}else{grp(-20.1,0,3,2);grp(20.1,0,3,2);for(const x of [-6.7,6.7]){grp(x,6.6,3,3);grp(x,-6.6,3,3);}}
  const im=new T.InstancedMesh(new T.CircleGeometry(1.7*S,16),new T.MeshBasicMaterial({color:'#020202'}),pt.length),ed=new T.InstancedMesh(new T.RingGeometry(1.7*S,1.92*S,16),new T.MeshStandardMaterial({color:P.C('#2c2e32'),roughness:.5}),pt.length),M=new T.Matrix4;pt.forEach(([x,y],i)=>{M.makeTranslation(x*S,y*S,0);im.setMatrixAt(i,M);ed.setMatrixAt(i,M)});put(g,im,0,0,.02);put(g,ed,0,0,.03);put(f,k.part('vents',g,{zoom:8}),0,0,sideT);
  const sy=big?33:13.5;for(const [x,y] of [[-32,sy],[-32,-sy],[32,sy],[32,-sy]])put(f,P.cross(3),x,y,sideT)}
 /* lid: notches and screws placed by perspective correction of the maker's photos. The EKP shows open holes instead of screws. */
 const t=k.face(null,'top',0,hh*S,(CZ-cb/2)*S);for(const x of [-207,-75,75,207])for(const f of [1]){put(t,rb(12,6.5,.1,.3,HOLE),x,-cb/2+10.3,0);put(t,rb(5.2,5.6,.14,.3,CASE),x+3,-cb/2+10.3,0)}
 for(const x of [-145,0,145])put(t,ek?cy(1.7,.1,HOLE):P.cross(1.7),x,-cb/2+8.6,0)}
/* underside: no official picture exists, so it is striped */
{const f=k.face(null,'bottom',0,-hh*S,(CZ-cb/2)*S),s=k.screen((W0-6)*S,(cb-4)*S,1024,(g,w,h)=>{g.fillStyle='#2b2c30';g.fillRect(0,0,w,h);g.strokeStyle='#55585e';g.lineWidth=6;for(let x=-h;x<w;x+=34){g.beginPath();g.moveTo(x,h);g.lineTo(x+h,0);g.stroke()}g.fillStyle='#2b2c30';g.fillRect(w/2-250,h/2-24,500,48);g.fillStyle='#d5d8da';g.font='600 30px Barlow,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Underside not confirmed',w/2,h/2+2)});put(f,k.part('under',s,{zoom:14}),0,0,.15)}
/* ---------- back ---------- */
const B=k.face(null,'right',0,0,-D/2*S),sc=ek?2.879:3.722,bX=x=>(x-(ek?655:916))/sc,bY=y=>((ek?308:436)-y)/sc,bt=(t,h,x,y,o={})=>put(B,P.text(t,h,{color:'#eceeee',...o}),bX(x),bY(y),.12),bp=(id,o,x,y,z=0,q={})=>put(B,id?k.part(id,o,{zoom:5,...q}):o,bX(x),bY(y),z),INK=P.ink('#eceeee');
for(const [x,y] of ek?[[46.8,297.3],[81.8,348],[750.5,345],[1006.6,345],[1232.5,344.5],[1266,294.3]]:[[127,423],[176.5,489],[1037.5,483.5],[1367,482.5],[1660,482],[1706,419]])put(B,P.cross(3),bX(x),bY(y),0);
{const g=new T.Group;put(g,cy(7.1,1.6,P.dark(P.C('#1a1b1d'),.5),{top:6.7}));put(g,rg(6.7,5,2.6,P.dark(P.C('#101113'),.5)));put(g,cy(5,.5,HOLE));put(g,cy(4.2,1.8,P.dark(P.C('#16171a'),.5)),0,0,.1);for(const [x,y] of [[-1.7,1.5],[1.8,-.5],[-1.4,-1.7]])put(g,cy(.6,.05,HOLE),x,y,1.9);bp('power',g,ek?145:258,ek?296:422);
 const m=new T.Group;put(m,P.flat(rg(3.7,3.45,.03,INK)));for(const [x,y,r] of [[-1.1,1.4,.75],[1.7,-.3,.75],[-1.4,-1.3,.5]])put(m,P.flat(cy(r,.03,INK)),x,y,0);bp(null,m,ek?145:258,ek?335:471,.1)}
bt('POWER',1.9,ek?142:254,ek?266:382);bt('GND',1.35,ek?128:238,ek?325:458);bt('+24VDC',1.35,ek?172:290,ek?339.5:477);bt('J1',1.7,ek?146:260,ek?352.5:493);bp(null,(()=>{const g=new T.Group,l=(w,h,x,y,r=0)=>{const o=P.flat(bx(w,h,.03,INK));o.rotation.z=r;put(g,o,x,y,0)};l(.22,1.7,0,1);l(2.2,.22,0,.1);for(const x of [-.9,0,.9])l(.22,1.1,x-.2,-.4,-.4);return g})(),ek?131:241,ek?344:481,.1);
/* RJ-45 with a light shell */
const rj=(w,h,dn)=>{const g=new T.Group,sh=k.mat('#d8d3c4',{metalness:.25,roughness:.45}),oy=dn?-1:1,op=[[-5.9,-4.2],[5.9,-4.2],[5.9,2],[3.2,2],[3.2,3.6],[-3.2,3.6],[-3.2,2],[-5.9,2]].map(([x,y])=>[x,y*oy]);if(dn)op.reverse();put(g,P.holed(P.shape(P.rr(w,h,.5)),[op.slice().reverse()],1.3,sh,.15));put(g,rb(12.6,9,.2,.2,HOLE),0,0,.05);for(let n=0;n<8;n++)put(g,bx(.5,3,.6,P.GOLD),-3.57+n*1.02,(dn?1:-1)*2.4,.4);return g};
if(ek){bp('expin',rj(16.8,13.5,0),649.4,293.6);bt('EXP IN',1.9,649,267);bt('J8',1.8,648,320);
 {const g=new T.Group;put(g,cy(3.3,.1,HOLE));put(g,rg(3.7,3.3,.12,CASEG));bp('tie',g,379,292.5)}for(const x of [891.5,1077.5]){const g=new T.Group;g.add(cy(1.5,.1,HOLE));g.add(rg(2,1.5,.15,CASEG));bp('bracket',g,x,307)}}
else{bp('frame',rj(15.9,13.2,0),907.5,417.5);bt('FRAME',1.9,906,381);bt('J8',1.8,907,450);bp('exp',rj(15.9,13.2,0),983.5,417.5);bt('EXP',1.9,982,381);bt('J9',1.8,984,450);
 if(!an){const g=rj(17.5,14.8,1),l=(c,x)=>put(g,rb(2.4,1.8,.1,.2,k.mat(c,{roughness:.4})),x,-6,1.3);l('#8a7a1e',-6.6);l('#6c706c',6.6);bp('eth',g,1458,418);bt('J11',1.8,1454,459);bt('OMNEO',2.1,1455,368,{w:700});bt('ETHERNET',1.9,1455,380);
  const q=(w,h,x,y)=>put(B,P.flat(bx(w,h,.03,INK)),bX(x),bY(y),.1);q(3.6,.25,1418.5,367);q(3.6,.25,1491.5,367);q(.25,5.6,1411.6,377.5);q(.25,5.6,1498.4,377.5)}}
{const g=new T.Group,l=(w,h,x,y,r=0)=>{const o=P.flat(bx(w,h,.03,INK));o.rotation.z=r;put(g,o,x,y,0)};l(3.4,.3,0,1.9);l(.3,4,-1.5,-.2,.08);l(.3,4,1.5,-.2,-.08);l(2.6,.3,0,-2.2);l(6.2,.3,0,0,.85);l(6.2,.3,0,0,-.85);l(6,1.7,0,-5.6);bp(null,g,ek?86:183.5,ek?294:424,.1)}
/* rest position of every pressable part, taken once everything is in place */
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
