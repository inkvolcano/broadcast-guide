/* DJI Mic 2: transmitter, receiver and charging case. Sizes from DJI's specifications. The shapes are read back in mm from the drawings in the user manual v1.2
 p. 5, 8 and 9 and from DJI's product photos. Units are mm, y up. */
const MIC2=(k,scr)=>{
const T=k.T,S=.1,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#303234',.6),MOT=q('#36393b',.42,{metalness:.25}),CAP=q('#2b2d2f',.35,{metalness:.25}),DARK=q('#1d1e20',.7),MID=q('#292b2d',.65),RUB=q('#26282a',.95),BLK=q('#0b0b0c',.85),KN=q('#1b1c1d',.75),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),SIL=k.mat('#c9ced1',{metalness:.45,roughness:.35}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),RED=k.mat('#b3121c',{roughness:.45}),MET2=k.mat('#6d7275',{metalness:.6,roughness:.4}),LENS=q('#101a1c',.12,{metalness:.2}),LIGHT=q('#8b9093',.5),INK='#d3d7d9',WHITE=k.mat('#e6e9ea',{roughness:.4}),GRN=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.7});
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g},put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rb=(w,h,d,r,m,b=.4)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||48}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),pl=(p,d,m,b=.4)=>k.plate(p.map(a=>[a[0]*S,a[1]*S]),d*S,m,b*S),wire=(p,r,m)=>k.cable(p.map(a=>a.map(b=>b*S)),r*S,m),txt=(s,h,o={})=>k.text(s,{h:h*S,color:INK,...o});
/* g with +z turned to a direction */
const dirG=(p,x,y,z,d,upv)=>{const g=G(p,x,y,z),n=V(...d).normalize(),u=V(...(upv||(Math.abs(n.y)>.94?[-1,0,0]:[0,1,0]))),X=u.clone().cross(n).normalize(),Yv=n.clone().cross(X);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Yv,n));return g};
const screw=(p,x,y,z,r=2.6,m=MET)=>{const g=G(p,x,y,z);g.add(ring(r,r*.62,.5,BLK));g.add(cyl(r*.62,.35,m,{seg:20}));put(g,cyl(r*.3,.4,BLK,{seg:6}));return g};
/* knurled cylinder along z */
const knurl=(r,h,n,m,o={})=>{const g=new T.Group;g.add(cyl(r,h,m,{seg:n}));const geo=new T.BoxGeometry((o.w||1.1)*S,(o.d||1.2)*S,(h-(o.gap??1.4))*S),im=new T.InstancedMesh(geo,m,n),M=new T.Matrix4,Q=new T.Quaternion;for(let i=0;i<n;i++){const a=i/n*2*Math.PI;Q.setFromAxisAngle(V(0,0,1),a+Math.PI/2);M.compose(V(Math.cos(a)*r*S,Math.sin(a)*r*S,h/2*S),Q,V(1,1,1));im.setMatrixAt(i,M)}im.castShadow=true;g.add(im);return g};
const surf=(v,ix,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(a=>a*S),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
const skin=(R,m,caps=true)=>{const v=[],ix=[],n=R[0].length;R.forEach(r=>r.forEach(p=>v.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}if(caps)for(const r of [0,R.length-1]){const o=v.length/3,c=[0,0,0];R[r].forEach(p=>{p.forEach((a,i)=>c[i]+=a/n);v.push(...p)});v.push(...c);for(let i=0;i<n;i++)ix.push(o+n,o+i,o+(i+1)%n)}return surf(v,ix,m)};
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),mix=(a,b,t)=>a+(b-a)*t;
/* rings [y,x0,x1,z0,z1,roundness] smoothed to a solid */
const solid=(R,m,n=48,sub=5)=>{const L=[];for(let i=0;i<R.length-1;i++)for(let j=0;j<sub;j++){const t=j/sub,a=R[Math.max(0,i-1)],b=R[i],c=R[i+1],d=R[Math.min(R.length-1,i+2)];L.push(b.map((_,x)=>x?.5*(2*b[x]+(c[x]-a[x])*t+(2*a[x]-5*b[x]+4*c[x]-d[x])*t*t+(3*b[x]-a[x]-3*c[x]+d[x])*t**3):mix(b[0],c[0],t)))}L.push(R.at(-1));return skin(L.map(([y,x0,x1,z0,z1,e])=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI;return [(x0+x1)/2+pw(Math.cos(t),e)*(x1-x0)/2,y,(z0+z1)/2-pw(Math.sin(t),e)*(z1-z0)/2]})),m)};
const arc=(cx,cy,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=mix(a,b,i/n)*rad;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
/* the kit reads n in the frame of the parent; here n is given in the frame of the part */
/* A part inside another part would light up with the outer one, so each part moves to a holder of its own at the same place. */
let base;const LOOK={tpow:[.5,.4,.75],tlink:[.5,.4,.75],sled:[.6,.4,.7],rpow:[.55,.4,.75],out:[-.45,.15,.8],mon:[-.4,.15,.9],exp:[-.3,.3,-.8]};
const part=(id,o,p={})=>{const P=o.parent;if(LOOK[id]){P.updateWorldMatrix(true,false);p={...p,n:V(...LOOK[id]).applyQuaternion(P.getWorldQuaternion(new T.Quaternion).conjugate()).toArray()}}if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:LOOK[id]?p.n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};
const hp=(o,hs,d,m,b=0)=>{const s=new T.Shape(o.map(a=>new T.Vector2(a[0]*S,a[1]*S)));for(const h of hs)s.holes.push(new T.Path(h.map(a=>new T.Vector2(a[0]*S,a[1]*S))));return k.ext(s,d*S,m,b*S)};
const rc=(x,y,w,h,r,n)=>rrect(w,h,r,n).map(a=>[a[0]+x,a[1]+y]),circ=(x,y,r,n=40)=>arc(x,y,r,0,360,n-1);
const smooth=(P,n=5)=>P.flatMap((b,i)=>{const N=P.length,a=P[(i+N-1)%N],c=P[(i+1)%N],d=P[(i+2)%N];return Array.from({length:n},(_,j)=>{const t=j/n;return [0,1].map(x=>.5*(2*b[x]+(c[x]-a[x])*t+(2*a[x]-5*b[x]+4*c[x]-d[x])*t*t+(3*b[x]-a[x]-3*c[x]+d[x])*t**3))})});
const root=G(k.scene,0,0,0);base=root;
const CUT=q('#08090a',.9),HB=q('#2b2c2e',.55),GLS=q('#050607',.08,{metalness:.2}),COV=q('#2c2e30',.22,{metalness:.2}),RIM=q('#3a3c3f',.4,{metalness:.3}),CSE=q('#77787a',.45,{metalness:.35}),CIN=q('#262729',.7),ORG=k.mat('#f0561d',{roughness:.45}),PIN=k.mat('#d8c48a',{metalness:.7,roughness:.3}),LGR=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.8}),OFF=q('#9da1a3',.35),MAG=q('#a9abad',.4,{metalness:.5}),EDGE=q('#46484b',.45,{metalness:.2}),CV2=q('#222427',.16,{metalness:.25,side:T.DoubleSide}),SLT=q('#070708',.95,{side:T.DoubleSide}),FUR=k.mat('#86888a',{roughness:.95});
const skz=(L,m,caps=true)=>skin([...L].reverse(),m,caps);
/* outline of a rounded square, drawn in by e */
const inset=(w,h,r,e,z,n=9)=>rrect(w-2*e,h-2*e,Math.max(r-e,.6),n).map(([x,y])=>[x,y,z]);
const pill=(w,h,d,m,b)=>rb(w,h,d,Math.min(w,h)/2-.01,m,b??.25);
const usbc=(p,x,y,z)=>{const g=G(p,x,y,z);put(g,rb(9.6,3.9,.1,1.9,CUT,0));put(g,ringR(9.8,4.1,2,.45,.35),0,0,0);put(g,rb(6.6,.8,.35,.35,MET2,0));return g};
const ringR=(w,h,r,t,d,m)=>hp(rrect(w,h,r),[rrect(w-2*t,h-2*t,Math.max(.1,r-t))],d,m||MID);

/* ================= TRANSMITTER ================= front of the cover at z = 0, underside on y = 0 */
const TXU=(id)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U);const W=29.4,D=15.77,R=5.4,ZC=-7.9;
 /* body: rounded box, open at the seam; e = how far the edge is drawn in */
 const o=(e,y,r=R)=>rrect(W-2*e,D-2*e,Math.max(r-e,.6),9).map(([x,z])=>[x,y,ZC-z]);
 g.add(skin([o(4.4,0),o(2.5,.2),o(1.25,.9),o(.45,2.1),o(.1,3.4),o(0,5),o(0,36.95)],HB,false));{const b=dirG(g,0,.02,ZC,[0,-1,0],[0,0,1]);b.add(pl(rrect(W-8.6,D-8.6,1.6,9),.1,HB,0));put(b,ringR(17.7,6.4,2,.14,.1,CUT),0,0,.02)}
 g.add(skin([o(.16,36.8),o(.16,37.3)],CUT,false));
 /* cap with the microphone: sections along x */
 const pr=x=>{const a=Math.max(0,Math.abs(x)-W/2+R)/R,c=Math.sqrt(Math.max(0,1-a*a));return {h:D/2-R*(1-c),t:41+5.06*Math.max(0,1-a**2.4)**.5}};
 const top=(x,u)=>{const q=pr(x),b=q.t-40;return [x,40+b*Math.cos(u),ZC+q.h*Math.sin(u)]};
 const sec=x=>{const q=pr(x),P=[[x,37.1,ZC+q.h],[x,38.6,ZC+q.h]];for(let i=0;i<=28;i++)P.push(top(x,Math.PI/2-i*Math.PI/28));P.push([x,38.6,ZC-q.h],[x,37.1,ZC-q.h]);return P};
 const X=[];for(let i=0;i<=10;i++)X.push(-W/2+R-R*Math.cos(i*Math.PI/20)+(i?0:.02));for(let x=-8;x<=8;x+=2)X.push(x);const XX=[...X,...X.slice(0,11).map(x=>-x).reverse()];
 g.add(skin(XX.map(sec).reverse(),HB));
 /* smoky front cover, a hair above the body; its upper edge is an arch */
 const cv=(y,off=.05)=>{const e=y<5?[[0,4.4],[.2,2.5],[.9,1.25],[2.1,.45],[3.4,.1],[5,0]].reduce((a,[Y,E],i,l)=>i&&y>=l[i-1][0]&&y<=Y?l[i-1][1]+(E-l[i-1][1])*(y-l[i-1][0])/(Y-l[i-1][0]):a,4.4):0;
  const zc=y<=37?-2.95:-2.95*(1-Math.min(1,(y-37)/3.1)**1.6),w=W/2-e+off,r=R-e*.6,f=off-e,P=[];const c0=Math.acos(Math.min(1,Math.max(0,(r+zc-f)/r)));
  for(let i=0;i<=10;i++){const a=Math.PI/2-(c0*(1-i/10));P.push([w-r+r*Math.cos(a),y,f-r+r*Math.sin(a)])}
  return [...P,...P.map(([x,yy,z])=>[-x,yy,z]).reverse()]};
 {const L=[.9,1.5,2.1,3.4,5,12,20,28,34,37,37.8,38.6,39.3,39.8].map(y=>cv(y));const v=[],ix=[];L.forEach(r=>r.forEach(([x,y,z])=>v.push(x*S,y*S,z*S)));const n=L[0].length;for(let j=0;j<L.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i,b=a+1,c=a+n,d=c+1;ix.push(a,c,b,b,c,d)}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();const m=new T.Mesh(ge,CV2);m.castShadow=true;g.add(m);
  /* edge line of the cover */
  const E=[...L.map(r=>r[0]),...L.map(r=>r[r.length-1]).reverse()].map(p=>V(p[0]*S,p[1]*S,p[2]*S));g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(E,false,'centripetal'),160,.07*S,6),CUT))}
 /* what shows through the cover in DJI's photo: circuit board and battery */
 {const f=G(g,0,0,.06);const li=q('#3b3e41',.35),ch=q('#1b1c1e',.3),dt=q('#8d8a7c',.4);
  put(f,pl(rrect(19.4,13,.9,4),.02,li,0),.1,13.2,0);for(let i=0;i<24;i++){const l=box(.13,12.2,.015,ch);put(f,l,-9.2+i*.81,13.2,.028)}
  put(f,ringR(19.6,20,1,.14,.02,li),.1,29.6,0);put(f,rb(5,5,.03,.4,ch,0),-4.6,34.8,.01);put(f,rb(3.4,3.4,.03,.3,ch,0),4.4,35,.01);put(f,rb(3.8,4.4,.03,.3,ch,0),-7,27,.01);
  const P=[];for(let i=0;i<9;i++)P.push([-9.2,22+i*1.35],[-8.6,22+i*1.35]);for(let i=0;i<11;i++)P.push([-8.6+i*1.75,38.2],[1.4+i*.75,32.4],[1.4+i*.75,37.4]);for(let i=0;i<6;i++)P.push([-1.2,33+i*.8],[7.6,33+i*.8]);for(const [x,y] of P)put(f,box(.36,.5,.03,dt),x,y,.02);
  put(f,rb(7,3.2,.03,1,ch,0),4.7,5.1,.01);put(f,ringR(7,3.2,1,.14,.04,li),4.7,5.1,0)}
 {const w=G(g,-5.2,5.2,.1);put(w,txt('MIC',1.35),-1.6,0,0);put(w,txt('TX',1.35,{color:'#f0561d'}),1.75,0,0)}
 part('tx',g,{zoom:4.4,n:[.4,.2,1]});
 /* microphone: eleven slots over the cap, in two rows; and the jack for a lapel microphone between them */
 const rib=(p,x,u0,u1,w=1.35)=>{const n=16,v=[],ix=[],m=(u0+u1)/2,h=(u1-u0)/2;for(let i=0;i<=n;i++){const s=-Math.cos(i*Math.PI/n),u=m+h*s,ww=w/2*Math.min(1,Math.sqrt(1-s*s)*2.6+.02);for(const d of [-1,1]){const P=top(x+d*ww,u),nn=[0,Math.cos(u)*.9,Math.sin(u)];v.push(P[0]*S,(P[1]+nn[1]*.05)*S,(P[2]+nn[2]*.05)*S)}}for(let i=0;i<n;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();p.add(new T.Mesh(ge,SLT))};
 {const m=G(U);const c=.13,E=1.22;for(let i=-4;i<=4;i++){const x=i*2.62,j=i==2,n=i==1||i==3;rib(m,x,-E,j?-.5:n?-.3:-c);rib(m,x,j?.5:n?.3:c,E)}for(const s of [-1,1])rib(m,s*13.05,-.75,.75,1.7);part('mic',m,{zoom:3,n:[0,.8,1]});
  const p=dirG(U,5.24,46.02,ZC,[0,1,0],[0,0,-1]);p.add(cyl(2.55,.12,HB,{seg:40,bevel:.03}));put(p,ring(2.45,1.75,.3,MID));put(p,cyl(1.75,.2,CUT,{seg:36}));part('tin',p,{zoom:2.4,n:[0,-.35,1]})}
 /* sides: button = low round key */
 const key=(p,y,z,r,dr)=>{const b=G(p,z,y,0);b.add(cyl(3.5,.12,CUT,{seg:48}));const e=G(b);put(e,cyl(3.32,.8,HB,{seg:48,bevel:.3}));dr(G(e,0,0,.82));return e};
 /* side with the lights and buttons for link and power */
 {const s=dirG(U,W/2,0,0,[1,0,0],[0,1,0]);
  const l=G(s,7.9,34.9,0);l.add(pill(4.9,2.2,.1,CUT,0));put(l,pill(4.4,1.75,.3,LGR,.15),0,0,0);part('sled',l,{zoom:2.2});
  const a=key(s,28.8,7.6,0,i=>{put(i,ring(2.35,2.15,.05,EDGE));for(const y of [-.75,.75]){const r=ringR(1.15,2,.57,.27,.12,LIGHT);r.rotation.z=-.25;put(i,r,-y*.15,y,0)}});part('tlink',a,{press:.02,zoom:2.2});
  const b=key(s,19.8,7.6,0,i=>{put(i,pl([...arc(0,0,1.45,125,415,32),...arc(0,0,1.15,415,125,32)],.1,LIGHT,0));put(i,box(.3,1.3,.1,LIGHT),0,.95,0)});part('tpow',b,{press:.02,zoom:2.2})}
 /* other side: recording light, USB-C, record button */
 {const s=dirG(U,-W/2,0,0,[-1,0,0],[0,1,0]);
  const l=G(s,-7.9,35.1,0);l.add(pill(4.9,2.2,.1,CUT,0));put(l,pill(4.4,1.75,.3,OFF,.15),0,0,0);part('rled',l,{zoom:2.2});
  const u=G(s,-7.95,25.4,0);u.add(rb(6.4,9.3,.1,1.3,CUT,0));put(u,rb(6,8.9,.1,1.1,DARK,0),0,0,.05);{const c=G(u,1.55,0,.1);c.add(ringR(3.3,8.9,1.6,.3,.2,MID));put(c,rb(2.7,8.3,.06,1.3,CUT,0));put(c,pill(.8,6.4,.25,MET2,0));const i=G(u,-1.5,0,.16);put(i,box(.2,3,.05,LIGHT));put(i,cyl(.35,.05,LIGHT,{seg:12}),0,-1.5,0);put(i,pl([[-.4,1.3],[.4,1.3],[0,2]],.05,LIGHT,0));for(const [x,y,l] of [[-.75,-.2,1],[.75,.2,1]]){const b=box(.18,1.1,.05,LIGHT);b.rotation.z=x>0?-.9:.9;put(i,b,x*.5,y-.4,0);put(i,x>0?box(.5,.5,.05,LIGHT):cyl(.27,.05,LIGHT,{seg:10}),x,y+.1,0)}}part('tusb',u,{zoom:2.4});
  const r=key(s,15.96,-8,0,i=>{put(i,ring(2.25,1.85,.08,ORG));put(i,cyl(1.85,.03,HB,{seg:36}))});part('trec',r,{press:.02,zoom:2.2})}
 /* underside: contacts */
 {const c=dirG(U,5.1,.1,-8,[0,-1,0],[0,0,1]);c.add(rb(5.4,4.4,.2,.8,CUT,0));for(const x of [-1.6,1.6])for(const y of [-1.1,1.1])put(c,cyl(.75,.32,PIN,{seg:20,bevel:.02}),x,y,0);part('tcont',c,{zoom:2.4,n:[0,-.45,1]})}
 /* clip */
 {const c=G(U,0,0,-15.77);put(c,rb(15,18,1.2,2,HB,.2),0,24.6,-1.1);for(const x of [-6.4,-2.4,2.4,6.4])put(c,box(1.7,2.6,2.4,MID),x,35.1,-1.5);{const e=dirG(c,-8.2,35.1,-2.2,[1,0,0],[0,1,0]);e.add(cyl(1,16.4,MID,{seg:24}));put(e,cyl(.5,17,MET,{seg:16}),0,0,-.3)}
  const p=G(c,0,25.2,-3.95);p.rotation.x=-.047;const o1=rrect(18.5,36.6,2.6,8);put(p,pl(o1,.95,HB,.25),0,0,-.5);put(p,rb(16.4,28,.9,1.6,MAG,.25),0,-2.2,.45);for(const y of [-3.5,-13])put(p,rb(9.6,1.4,1.1,.5,MID,.2),0,y,1.3);
  part('tclip',c,{zoom:4,n:[.7,.2,-1]})}
 return U};

/* ================= RECEIVER ================= glass at z = 0, underside on y = 0 */
const RXU=(id,scr)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U);const W=53.3,H=17.9;
 const RD=[5,6.4,5,5],o=(e,z)=>{const P=[],w=W/2-e,h=H/2-e;for(const [i,sx,sy,a] of [[0,-1,-1,180],[1,1,-1,270],[2,1,1,0],[3,-1,1,90]]){const r=Math.max((i==2?6.4:4.6)-e,.5);for(let j=0;j<=8;j++){const t=(a+j*11.25)*rad;P.push([sx*(w-r)+r*Math.cos(t),sy*(h-r)+r*Math.sin(t),z])}}return P};
 const b=G(g,0,H/2,0);b.add(skz([o(1.1,-.12),o(.35,-.25),o(0,-.75),o(0,-25.2),o(.5,-26.4),o(1.4,-26.9)],HB));
 /* line of the lower shell */
 for(const s of [-1,1])put(b,box(.05,.12,24.6,CUT),s*25.98,-6.75,-13.9);put(b,box(44,.12,.05,CUT),0,-6.75,-26.92);
 /* collar around the dial */
 {const d=G(g,20.1,10.85,-.2);const bd=(a,b,s,e,h,m,z)=>put(d,pl([...arc(0,0,b,s,e,40),...arc(0,0,a,e,s,40)],h,m,0),0,0,z);bd(7.02,7.3,-35,110,.55,EDGE,0);bd(7.02,7.4,110,325,.22,CUT,0)}
 {const w=G(g,19.2,1.75,-.1);put(w,txt('MIC',1.5),-1.9,0,0);put(w,txt('RX',1.5,{color:'#f0561d'}),1.9,0,0)}
 part('rx',g,{zoom:4.6,n:[-.35,.25,1]});
 /* glass and touchscreen */
 {const s=G(U,-6.85,8.3,-.2);s.add(pl(rrect(37.9,15.6,4.1,8),.16,CUT,.03));put(s,pl(rrect(37.4,15.1,3.9,8),.32,GLS,.1),0,0,.05);const d=k.screen(25.8*S,11.1*S,1032,scr);put(s,d,-2.5,-.25,.42);part('screen',s,{zoom:3.2})}
 /* dial: a cone with a knurled edge */
 {const d=G(U,20.1,10.85,-.4);const co=new T.Mesh(new T.CylinderGeometry(5.85*S,6.8*S,2.1*S,72),DARK);co.rotation.x=Math.PI/2;put(d,co,0,0,1.05);const N=60,im=new T.InstancedMesh(new T.ConeGeometry(.34*S,.5*S,4),DARK,N*4),m=new T.Matrix4,qq=new T.Quaternion,up=V(0,1,0);let n=0;for(let j=0;j<4;j++)for(let i=0;i<N;i++){const a=(i+(j&1)*.5)/N*2*Math.PI,z=.35+j*.47,r=6.8-.95*z/2.1+.1,v=V(Math.cos(a),Math.sin(a),.4).normalize();qq.setFromUnitVectors(up,v);m.compose(V(Math.cos(a)*r*S,Math.sin(a)*r*S,z*S),qq,V(1,1,1));im.setMatrixAt(n++,m)}d.add(im);
  put(d,cyl(5.8,.2,RIM,{seg:64,top:5.6}),0,0,2.05);put(d,ring(5.05,4.35,.16,ORG),0,0,2.2);put(d,cyl(4.3,.1,q('#8c8e92',.32,{metalness:.6}),{seg:64}),0,0,2.2);part('dial',d,{zoom:2.8,turn:true})}
 /* right end: power */
 {const s=dirG(U,W/2,0,0,[1,0,0],[0,1,0]);const b=G(s,19,7.3,0);b.add(pill(8.8,3.9,.15,CUT,0));const e=G(b);e.add(pill(8,3.1,.9,MID,.3));part('rpow',e,{press:.02,zoom:2.4});
  const i=G(s,12.4,6.4,.03);put(i,pl([...arc(0,0,1.35,125,415,32),...arc(0,0,1.05,415,125,32)],.06,LIGHT,0));put(i,box(.28,1.4,.06,LIGHT),0,.9,0)}
 /* left end: headphones and output */
 {const s=dirG(U,-W/2,7.4,0,[-1,0,0],[0,1,0]);put(s,ringR(16.5,6.4,3.15,.14,.1,CUT),-14.9,0,0);
  const j=(x,id)=>{const c=G(s,x,0,0);c.add(ring(2.65,1.8,.35,MID));put(c,ring(1.85,1.55,.42,MET2));put(c,cyl(1.6,.1,CUT));part(id,c,{zoom:2.4})};
  /* seen from this end the front is on the right */
  j(-9.96,'mon');j(-19.9,'out');put(s,txt('OUT',1.35),-19.9,5,.03);{const i=G(s,-9.96,4.9,.03);put(i,pl([...arc(0,0,1.05,-20,200,24),...arc(0,0,.8,200,-20,24)],.06,LIGHT,0));for(const e of [-.95,.95])put(i,rb(.5,.95,.08,.2,LIGHT,0),e,-.35,.02)}}
 /* back: USB-C, expansion port, phone adapter, contacts */
 {const s=dirG(U,0,0,-26.9,[0,0,-1],[0,1,0]);put(s,ringR(47.4,11.9,2,.14,.05,CUT),0,8.95,0);
  const u=G(s,-15.1,7,.02);put(u,rb(8.4,2.8,.1,1.35,CUT,0));put(u,ringR(8.6,3,1.45,.35,.3));put(u,rb(6.2,.75,.3,.3,MET2,0));part('usb',u,{zoom:2.6});
  const c=G(s,15.8,6.9,.02);c.add(pill(10.5,3.2,.15,CUT,0));for(let i=0;i<4;i++)put(c,cyl(.8,.25,PIN,{seg:18}),-3.63+i*2.42,0,0);part('rcont',c,{zoom:2.4});
  const e=G(s,0,0,.02);put(e,pl([[-5.35,.2],[5.35,.2],[5.35,17.3],[-5.35,17.3]],.12,CUT,0));for(const x of [-2,2])for(const y of [14.4,12,6.8,4.4]){put(e,cyl(.72,.2,PIN,{seg:18}),x,y,.05)}put(e,ringR(1.9,1.9,.4,.2,.12,MID),0,9,.06);put(e,pl([[-.9,1.2],[.9,1.2],[0,2.8]],.05,LIGHT,0),0,0,.13);part('exp',e,{zoom:2.8,off:'adapter'});k.extra('adapter',e,true);
  const a=G(U,0,0,-26.9);{const w=dirG(a,0,0,0,[0,0,-1],[0,1,0]);put(w,rb(10.6,17,1,.6,HB,.2),0,8.9,.1);const h=G(w,0,17.6,1.9);const up=dirG(h,0,-13,0,[0,1,0],[0,0,-1]);up.add(rb(11.4,6.6,16.2,2.6,HB,.5));put(up,rb(8.3,2.5,6.6,1.2,SIL,.2),0,0,16.2);put(up,rb(7.1,1.4,.05,.65,CUT,0),0,0,22.8)}part('adapter',a,{x:'adapter',zoom:3.4,n:[-.4,.3,-1]});k.extra('adapter',a)}
 /* cold shoe foot */
 {const c=G(U);put(c,box(10.7,2.8,12,MID),0,-1.4,-13.5);for(const s of [-1,1])put(c,box(1.8,1.6,16.4,HB),s*7.4,-1.9,-13.5);const p=dirG(c,0,-4,-13.45,[0,1,0],[0,0,-1]);p.add(pl(rrect(18.1,18.7,1.2,6),1.35,HB,.3));part('rclip',c,{zoom:3.4,n:[-.3,-.35,1]})}
 return U};

/* ================= CHARGING CASE ================= */
const CB=35,CASE=()=>{const U=G(root,0,0,0);U.name='case';base=U;const L=116,D=41.5,HT=59.72;
 const o=(e,y,r=8)=>rrect(L-2*e,D-2*e,Math.max(r-e,1),10).map(([x,z])=>[x,y,-z]);
 const g=G(U);g.add(skin([o(2.6,0),o(.8,.5),o(0,2.2),o(0,CB)],CSE,false));{const b=dirG(g,0,.02,0,[0,-1,0],[0,0,1]);b.add(pl(rrect(L-5,D-5,5.6,10),.1,CSE,0));put(b,ringR(L-14,D-14,4,.5,.12,MID));}
 g.add(skin([o(0,CB),o(1.3,CB)],CSE,false));g.add(skin([o(1.3,CB-.4),o(1.3,CB+1),o(2.1,CB+1),o(2.1,CB-2)],CIN,false));
 part('case',g,{zoom:9,n:[-.4,.35,1]});
 /* inside: deep places for two transmitters, one for the receiver, and two for the adapters */
 {const d=dirG(U,0,CB-17,0,[0,1,0],[0,0,-1]);const tw=s=>{const a=[[-30.6,-10],[-30.6,10],[-37,10],[-37,15.6],[-54.2,15.6],[-54.2,-15.6],[-37,-15.6],[-37,-10]];return s<0?a:a.map(([x,y])=>[-x,y]).reverse()};
  const rw=[[-27.6,-13],[-10.4,-13],[-10.4,-17.6],[10.4,-17.6],[10.4,-13],[27.6,-13],[27.6,6],[-27.6,6]],ad=x=>[[x-7.5,7.4],[x+7.5,7.4],[x+7.5,17.4],[x-7.5,17.4]];
  const w=G(d);w.add(hp(rrect(L-4.2,D-4.2,6),[tw(-1),tw(1),rw,ad(-15.7),ad(15.7)],16.6,CIN,.2));put(w,hp(rrect(L-4.4,D-4.4,6),[tw(-1),tw(1)],10,CIN,0),0,0,-10.1);put(w,pl(rrect(L-4.4,D-4.4,6),.4,MID,0),0,0,-10.5);put(w,pl(rrect(55,18.8,1,6),6,CIN,0),0,-3.5,0);
  for(const s of [-1,1]){const c=G(w,s*45.3,-s*5.1,-10);c.add(rb(4.8,5.8,.8,1,DARK,.1));for(const x of [-1.1,1.1])for(const y of [-1.6,1.6])put(c,cyl(.45,.7,PIN,{seg:12}),x,y,.8)}{const c=G(w,-15.8,-5.6,6);c.add(rb(10.6,3.4,.5,1.4,DARK,.1));for(let i=0;i<4;i++)put(c,cyl(.4,.6,PIN,{seg:12}),-3.63+i*2.42,0,.5)}
  part('wells',w,{zoom:8,n:[0,-.6,1]})}
 /* latch, lights */
 {const l=G(U,0,0,D/2);put(l,pl(rrect(36.9,18.3,2.6,8),.12,CUT,0),0,30,-.02);put(l,rb(36.1,17.6,1,2.2,CSE,.3),0,30,.02);put(l,pill(23.5,2,.7,CSE,.35),0,27.1,.9);put(l,box(33,6,1.4,CSE),0,36.4,-1.3);part('latch',l,{zoom:4});
  const e=G(U,0,8.8,D/2);for(let i=0;i<4;i++){put(e,cyl(.85,.06,CUT,{seg:20}),-9.3+i*6.2,0,0);put(e,cyl(.62,.12,LGR,{seg:20}),-9.3+i*6.2,0,0)}part('cled',e,{zoom:4});}
 /* back: USB-C */
 {const b=dirG(U,0,10.8,-D/2,[0,0,-1],[0,1,0]);part('cusb',usbc(b,0,0,.02),{zoom:3.4})}
 /* lid; drawn closed with its hinge line at the origin of h */
 const lid=()=>{const h=G(U,0,CB-.6,-D/2);const c=G(h,0,.6-CB,D/2);const p=G(c);
  p.add(skin([o(0,CB+.08),o(0,HT-2.2),o(.7,HT-.6),o(2.4,HT)],CSE,false));{const t=dirG(p,0,HT-.05,0,[0,1,0],[0,0,-1]);t.add(pl(rrect(L-4.6,D-4.6,5.8,10),.06,CSE,0))}
  p.add(skin([o(0,CB+.08),o(1.4,CB+.08),o(1.4,CB+1.4),o(2.6,CB+1.4),o(2.6,HT-2.4)],CIN,false));{const t=dirG(p,0,HT-2.4,0,[0,-1,0],[0,0,1]);t.add(pl(rrect(L-5.2,D-5.2,5.4,10),.1,CIN,0))}
  /* stop blocks beside the transmitters, and the notch for the latch */
  for(const s of [-1,1])put(p,box(2,HT-CB-2.6,D-6,CIN),s*31.5,(HT+CB)/2-1,0);put(p,box(58,.4,D-9,CIN),0,HT-2.7,0);
  put(p,rb(36.5,5.4,.3,1.2,MID,0),0,CB+2.6,D/2-.06);put(p,rb(29.4,3.4,.4,.6,CSE,.1),0,CB+3,D/2-.05);
  /* hinge plate at the back */
  {const b=dirG(p,0,CB-1.2,-D/2,[0,0,-1],[0,1,0]);put(b,rb(52,10.6,.35,1.4,CSE,.1),0,0,0);put(b,box(18,5,.2,MID),0,2.2,.3)}
  return [h,c]};
 {const [h,c]=lid();h.rotation.x=-108*rad;part('lid',h,{off:'closed',zoom:9,n:[0,-.3,1]});k.extra('closed',h,true);
  
  const [h2]=lid();part('lid2',h2,{x:'closed',zoom:9,n:[-.4,.4,1]});k.extra('closed',h2)}
 return U};
/* ================= PLACES ================= */
{const cs=CASE();const t=TXU('txu'),r=RXU('rxu',scr);
 /* the same parts in the case, under the extra "Parts in the case" */
 const F=G(cs);for(const s of [-1,1]){const c=t.clone(true);c.position.set(s*53.4*S,8.1*S,0);c.rotation.y=s*Math.PI/2;F.add(c)}{const c=r.clone(true);c.position.set(0,(CB+16.2)*S,12.4*S);c.rotation.x=-Math.PI/2;F.add(c)}k.extra('fill',F);
 /* fur windscreen */
 {base=t;const w=G(t,0,43.6,-7.9);{const b=dirG(w,0,0,0,[0,1,0],[0,0,-1]);b.add(rb(27,14,2.4,4.4,BLK,.6))}const c=G(w,0,8.6,0);const e=new T.Mesh(new T.SphereGeometry(1,40,28),k.mat('#4a4b4d',{roughness:1}));e.scale.set(14.5*S,8.4*S,11*S);c.add(e);const N=7000,im=new T.InstancedMesh(new T.ConeGeometry(.24*S,5.6*S,4),FUR,N),M=new T.Matrix4,Q=new T.Quaternion,U=V(0,1,0);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,a=i*2.399963,q=Math.sqrt(1-y*y),d=V(Math.cos(a)*q,y,Math.sin(a)*q),p=V(d.x*16.6,d.y*10.4,d.z*13).multiplyScalar(S),n=V(d.x+(rnd()-.5)*.55,d.y+(rnd()-.5)*.55-.05,d.z+(rnd()-.5)*.55).normalize();Q.setFromUnitVectors(U,n);const l=.75+rnd()*.5;M.compose(p,Q,V(1,l,1));im.setMatrixAt(i,M)}c.add(im);part('wind',w,{x:'wind',zoom:4.6,n:[.3,.3,1]});k.extra('wind',w)}
 t.position.set(-106*S,0,0);r.position.set(-47*S,4*S,0);cs.position.set((56)*S,0,-6*S)}
};
