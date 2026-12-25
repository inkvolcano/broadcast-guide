/* DJI Mic Mini, Mic Mini 2 and Mic Mini 2S: transmitter, receiver and charging case. The same file is used in all three guides: v = '1', '2' or '2s'. Sizes from DJI's specifications.
 The shapes are read back in mm from the drawings in the user manuals (receiver p. 6 from three sides, first transmitter p. 5 from both sides) and from DJI's straight product photos. Units are mm, y up. */
const MMINI=(k,v)=>{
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
let base;const LOOK={rx:[-0.3,0.35,1],dial:[0.35,0.35,1],txled:[-0.1,0.8,1],rxled:[0,0.2,1],out:[-0.5,0.3,0.7],rlink:[-0.5,0.3,0.7],rpow:[0.5,0.45,0.6],usb:[-0.2,0.3,-1],rcont:[0.2,0.3,-1],cover:[0.3,0.4,-1],exp:[0.2,0.4,-1],adapter:[0.4,0.3,-1],rclip:[-0.35,-0.3,1],...(sx=>({tpow:[.5*sx,.5,.7],tlink:[.5*sx,.5,.7],sled:[.6*sx,.4,.7],rled:[-.6*sx,.4,.7]}))(v=='1'?-1:1)};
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
const CUT=q('#08090a',.9),HB=q('#2b2c2e',.55),GLS=q('#050607',.08,{metalness:.2}),COV=q('#2c2e30',.22,{metalness:.2}),RIM=q('#3a3c3f',.4,{metalness:.3}),CSE=q('#77787a',.45,{metalness:.35}),CIN=q('#262729',.7),ORG=k.mat('#f0561d',{roughness:.45}),PIN=k.mat('#d8c48a',{metalness:.7,roughness:.3}),LGR=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.8}),OFF=q('#9da1a3',.35),MAG=q('#a9abad',.4,{metalness:.5}),EDGE=q('#46484b',.45,{metalness:.2}),LT=q('#a3a5a5',.42),LTC=q('#b0b2b1',.3),DK=q('#46484a',.5),FUR=k.mat('#86888a',{roughness:.95});
const skz=(L,m,caps=true)=>skin([...L].reverse(),m,caps);
/* outline of a rounded square, drawn in by e */
const inset=(w,h,r,e,z,n=9)=>rrect(w-2*e,h-2*e,Math.max(r-e,.6),n).map(([x,y])=>[x,y,z]);
const pill=(w,h,d,m,b)=>rb(w,h,d,Math.min(w,h)/2-.01,m,b??.25);
const usbc=(p,x,y,z)=>{const g=G(p,x,y,z);put(g,rb(9.6,3.9,.1,1.9,CUT,0));put(g,ringR(9.8,4.1,2,.45,.35),0,0,0);put(g,rb(6.6,.8,.35,.35,MET2,0));return g};
const ringR=(w,h,r,t,d,m)=>hp(rrect(w,h,r),[rrect(w-2*t,h-2*t,Math.max(.1,r-t))],d,m||MID);

/* small helpers: the 11 holes of the microphone, a side button with its sign, points added to the straight sides of an outline */
const holes=m=>{for(const [c,R] of [[-1.78,[-2.03,0,2.03]],[0,[-3.05,-1.02,1.02,3.05]],[1.78,[-2.03,0,2.03]]])for(const r of R){put(m,cyl(.62,.05,MID,{seg:20}),r,c,0);put(m,cyl(.5,.08,CUT,{seg:20}),r,c,0)}};
const sign=(g,id,m=LIGHT)=>{if(id.endsWith('link')){for(const y of [-.8,.8])put(g,ringR(1.35,2.3,.67,.28,.12,m),-y*.12,y,0)}else{put(g,pl([...arc(0,0,1.05,125,415,24),...arc(0,0,.75,415,125,24)],.12,m,0));put(g,rb(.3,1.15,.12,.14,m,0),0,.65,0)}};
const btn=(s,x,y,h,id,org)=>{const b=G(s,x,y,-.05);b.add(pill(3.9,h,.35,DARK,.15));const e=G(b);put(e,pill(3.2,h-.7,.55,DK,.22),0,0,.2);if(org)put(e,pill(1.7,h-1.9,.2,ORG,.1),0,0,.67);else sign(G(e,0,0,.74),id);part(id,e,{press:.02,zoom:2.2})};
const dens=(P,n=10)=>P.flatMap((a,i)=>{const b=P[(i+1)%P.length],m=(i+1)%(P.length/4)?1:n;return Array.from({length:m},(_,j)=>[mix(a[0],b[0],j/m),mix(a[1],b[1],j/m)])});

/* ================= TRANSMITTER of the first Mic Mini ================= ridge of the front at z = 0, underside on y = 0; the buttons are on the left side */
const TX1=(id)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U,0,13.03,0),W=26,H=26.06,R=6.2;
 /* the front has three flat faces that meet in one point */
 const zf=(x,y)=>{const a=x+2.3,b=y-6.2;return Math.min(-.2*b,.04*b-(b<-9?.012*(b+9)**2:0),.235*a-.098*b)};
 const B=3.3,F=[12.4,11.6,10.8,10,9.2,8.4,7.6,6.8,6,5.2,4.4,3.7,3.3,2.7,2.1,1.5,1,.6,.3,.1,0].map(e=>dens(rrect(W-2*e,H-2*e,Math.max(R-e*.75,.5),7)).map(([x,y])=>[x,y,zf(x,y)-(e<B?3.6*(1-Math.sqrt(1-((B-e)/B)**2)):0)]));
 const K=[[0,-6.8],[0,-9.9],[.12,-10],[.12,-10.1],[0,-10.15],[.1,-10.5],[.5,-11],[1.3,-11.36]].map(([e,z])=>dens(rrect(W-2*e,H-2*e,R-e,7)).map(([x,y])=>[x,y,z]));
 g.add(skz([...F,...K],HB));part('tx',g,{zoom:3.4,n:[.35,.25,1]});
 {const t=dirG(U,0,26.06,-6.9,[0,1,0],[0,0,-1]);const m=G(t);holes(m);part('mic',m,{zoom:2.4,n:[0,-.35,1]});
  const w=G(t);for(const s of [-1,1]){const a=G(w,s*5.6,-.9,-.02);a.add(pill(1.8,2.5,.08,CUT,0));a.add(ringR(2.1,2.8,1.04,.18,.14,MID))}part('slots',w,{zoom:2.4,n:[0,-.35,1]})}
 {const s=dirG(U,-13,0,-7.05,[-1,0,0],[0,1,0]);const l=dirG(U,-12.2,22.9,-7.05,[-.871,.491,0],[0,1,0]);l.add(pill(3.4,1.6,.16,CUT,0));put(l,pill(3.1,1.35,.2,LGR,.06),0,0,.02);part('sled',l,{zoom:2.2});btn(s,0,16.4,7.05,'tlink');btn(s,0,7.95,4.95,'tpow')}
 {const c=dirG(U,12.2,22.9,-7.05,[.871,.491,0],[0,1,0]);c.add(pill(3.4,1.6,.16,CUT,0));put(c,pill(3.1,1.35,.2,OFF,.06),0,0,.02);part('rled',c,{zoom:2.2})}
 {const c=dirG(U,0,.02,-5,[0,-1,0],[0,0,1]);c.add(rb(8.4,1.9,.12,.6,CUT,0));for(const x of [-3.2,-1.07,1.07,3.2])put(c,rb(1.3,1,.22,.3,PIN,.05),x,0,.02);part('tcont',c,{zoom:2.4,n:[0,-.45,1]})}
 /* clip with a hinge, read from the side view */
 {const c=G(U,0,0,0),SX=(P,w,m,x=0)=>{const e=dirG(c,x-w/2,0,0,[1,0,0],[0,1,0]);e.add(pl(P.map(([z,y])=>[-z,y]).reverse(),w,m,.25))};
  {const e=dirG(c,0,12.9,-14.05,[0,-.053,-1],[0,1,0]);e.add(pl(rrect(12.5,26,3,8),1.15,HB,.35))}SX([[-15.1,25],[-14.54,21.4],[-14.45,19],[-13.9,18.4],[-13.6,17.6],[-14.05,14.2],[-13.9,12],[-13.75,6.4],[-14.4,5]],9,HB);
  for(const x of [-4.4,4.4]){const e=dirG(c,x-1.2,15.95,-13.35,[1,0,0],[0,1,0]);e.add(cyl(1.38,2.4,MID,{seg:28}));SX([[-13.35,17.2],[-11.2,18.2],[-11.2,13],[-13.35,14.6]],2.4,MID,x)}{const e=dirG(c,-6,15.95,-13.35,[1,0,0],[0,1,0]);e.add(cyl(.45,12,MET,{seg:18}))}
  SX([[-13.8,6.5],[-11.5,6.35],[-11.35,5.2],[-11.5,4.95],[-13.7,4.5]],7,MID);part('tclip',c,{zoom:3.2,n:[-.7,.2,-1]})}
 return U};

/* ================= TRANSMITTER of the Mini 2 and 2S ================= front of the cover at z = 0, underside on y = 0 */
const TX2=(id)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U,0,14.02,0);
 const W=28,H=28.04,R=8.4,LV=[[6.2,0],[4.4,-.12],[2.8,-.5],[1.7,-1.1],[.9,-2],[.4,-3],[.1,-4.6],[0,-6.5],[.1,-8.4],[.5,-9.9],[1.4,-11.1],[2.8,-12],[5,-12.7]].map(([e,z])=>[e,z*1.03]);
 g.add(skz(LV.map(([e,z],i)=>inset(W,H,R,e,i<2?-1.4:z)),LT));
 /* front cover, held by magnets, a hair above the body */
 const f=e=>{if(e>2.8)return -.5*((13.5-Math.min(e,13.5))/10.7)**4;for(let i=1;i<8;i++)if(e>=LV[i][0]){const [a,b]=[LV[i-1],LV[i]],t=(e-b[0])/(a[0]-b[0]);return b[1]+(a[1]-b[1])*t}return e>6.2?0:LV[7][1]};
 const sd=(x,y)=>{const qx=Math.abs(x)-W/2+R,qy=Math.abs(y)-H/2+R;return -(Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-R)};
 const cv=e=>rrect(26-2*e,26-2*e,Math.min(Math.max(7.8-e,.6),(13-e)*.95),9).map(([x,y])=>[x,y,f(Math.max(sd(x,y),.42))+.09]);
 g.add(skz([12.97,12.4,11.4,10,8.6,7.4,6.2,5,4,3.2,2.4,1.6,.9,.4,0].map(cv),LTC));{const e0=cv(0).map(a=>[a[0]*1.003,a[1]*1.003,a[2]-.01]),e1=cv(-.16).map(a=>[a[0],a[1],a[2]-.02]);g.add(skz([e0,e1],CUT,false))}
 part('tx',g,{zoom:3.4,n:[.45,.25,1]});
 /* microphone: mesh in the top, and a slot on each side of it */
 {const t=dirG(U,0,28.04,-6.8,[0,1,0],[0,0,-1]);const m=G(t);holes(m);part('mic',m,{zoom:2.4,n:[0,-.35,1]});
  const w=G(t);for(const s of [-1,1]){const a=G(w,s*8.1,0,-.32);a.rotation.y=s*.28;a.add(pill(1.9,4.1,.16,CUT,0));a.add(ringR(2.3,4.5,1.15,.22,.3,MID));put(a,pill(.8,2.6,.12,MID,0),0,0,.12)}part('slots',w,{zoom:2.4,n:[0,-.35,1]})}
 /* right side: status light, power, link */
 {const s=dirG(U,14,0,-6.5,[1,0,0],[0,1,0]);
  const l=dirG(U,13.3,23.75,-6.5,[8.4,-0+3.8,0],[0,1,0]);l.add(pill(3.7,1.9,.3,CUT,0));put(l,pill(3.1,1.35,.3,LGR,.1),0,0,.14);part('sled',l,{zoom:2.2});
  btn(s,0,16.6,6.8,v=='2'?'tlink':'tpow',v=='2s');btn(s,0,8.5,5.1,v=='2'?'tpow':'tlink')}
 /* left side: second light */
 {const l=dirG(U,-13.3,23.75,-6.5,[-8.4,3.8,0],[0,1,0]);l.add(pill(3.7,1.9,.3,CUT,0));put(l,pill(3.1,1.35,.3,OFF,.1),0,0,.14);part('rled',l,{zoom:2.2})}
 /* underside: contacts */
 {const c=dirG(U,0,.02,-6.5,[0,-1,0],[0,0,1]);c.add(rb(6.6,4.5,.2,1.1,CUT,0));for(const x of [-2,0,2])for(const y of [-1,1])put(c,cyl(.8,.3,PIN,{seg:20,bevel:.02}),x,y,.02);part('tcont',c,{zoom:2.4,n:[0,-.45,1]})}
 /* magnetic clip */
 {const c=G(U,0,14.2,-13);c.add(skz([inset(16.6,22.4,4,0,0),inset(17.6,24.4,4.6,0,-1),inset(17.6,24.4,4.6,0,-2.2),inset(16,22,4,0,-3.5)],HB));
  /* hinge */
  const h=G(c,0,6.35,-5.2);for(const x of [-6.2,-2.6,2.6,6.2]){const e=dirG(h,x-.8,0,0,[1,0,0],[0,1,0]);e.add(cyl(1.35,1.6,MID,{seg:24}));put(h,box(1.6,1.9,1.9,MID),x,0,.95)}{const e=dirG(h,-7.6,0,0,[1,0,0],[0,1,0]);e.add(cyl(.55,15.2,MET,{seg:18}))}
  /* sprung plate, a little further out at the top */
  const p=G(c,0,-.1,-6.6);p.rotation.x=-.076;const o=rrect(17.6,28.2,4.8,8);const b=pl(o,1.4,HB,.35);put(p,b,0,0,-.7);put(p,rb(9.4,1.1,.5,.5,HB,.2),0,11.6,-1.05);put(p,box(12,5,1.6,MID),0,5.8,1);put(p,rb(10,3,1,1,MID,.2),0,-10.6,.5);
  part('tclip',c,{zoom:3.2,n:[.7,.2,-1]})}
 return U};

/* ================= RECEIVER ================= D is the frame of the drawing on p. 6: x right, y up, z out of the face with the maker's name; the body is 42.6 wide */
const RXU=(id)=>{const U=G(root,0,0,0);U.name=id;base=U;const D=G(U,0,18.6,-29.2);D.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(-1,0,0),V(0,0,1),V(0,1,0)));
 const cor=(p,q,s,r,n=6)=>{const u=V(p[0]-q[0],p[1]-q[1],0).normalize(),w=V(s[0]-q[0],s[1]-q[1],0).normalize(),h=Math.acos(u.dot(w))/2,d=r/Math.tan(h),c=u.clone().add(w).normalize().multiplyScalar(r/Math.sin(h)),a0=Math.atan2(u.y*d-c.y,u.x*d-c.x);let a1=Math.atan2(w.y*d-c.y,w.x*d-c.x);while(a1-a0>Math.PI)a1-=2*Math.PI;while(a1-a0<-Math.PI)a1+=2*Math.PI;return Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n);return [q[0]+c.x+Math.cos(a)*r,q[1]+c.y+Math.sin(a)*r]})};
 const prof=e=>{const s=Math.SQRT2-1,P=[[-e,e],[-e,25.4-e*s],[-3.7-e*s,29.2-e],[-13.8+e,29.2-e],[-13.8+e,e]],r=[2.4,1,1,2.2,1.6];return P.flatMap((q,i)=>cor(P[(i+4)%5],q,P[(i+1)%5],Math.max(r[i]-e*.7,.4)))};
 const g=G(D);{const E=[0,.1,.25,.45,.7,1,1.4,1.9,2.5],r=2.5,L=[],at=(x,e)=>prof(e).map(([z,y])=>[x,y,z]),f=t=>r-Math.sqrt(r*r-(r-t)**2);for(const t of E)L.push(at(-21.3+t,f(t)));for(const t of [...E].reverse())L.push(at(21.3-t,f(t)));g.add(skin(L,HB))}
 /* line of the back plate, the raised foot of the clip, the name */
 put(g,ringR(42.7,29.3,3.6,.1,.08,CUT),0,14.6,-13);{const b=dirG(g,0,11.3,-13.7,[0,0,-1],[0,1,0]);b.add(pl(rrect(27.4,13,2.6,8),1.05,HB,.5))}
 dirG(g,12.9,29.22,-7.9,[0,1,0],[0,0,1]).add(txt('MIC RX',1.95));
 part('rx',g,{zoom:4.4});
 /* ring with the scale, and the dial; they turn together. Angles from the face with the name (0) to the top (90) */
 {const d=dirG(D,-15.6,23.36,-5.37,[-1,0,0],[0,1,0]);put(d,cyl(6.05,5.3,DARK,{seg:72}));
  const at=a=>{const y=Math.sin(a*rad),z=Math.cos(a*rad);return dirG(D,-18.2,23.36+6.08*y,-5.37+6.08*z,[0,y,z],[0,-z,y])},q=G(d);
  for(const [a,s] of [[89,'-6'],[3,'+6'],[-40,'+12']]){const e=at(a);e.add(txt(s,1.45));q.attach(e)}{const e=at(46);put(e,ring(.72,.42,.06,ORG),.85,0,0);put(e,pill(1.1,.62,.06,ORG,0),-1,0,0);q.attach(e)}
  put(d,knurl(5.95,3.5,40,DARK,{w:.45,d:.7,gap:.15}),0,0,5.55);for(const z of [6.3,7,7.7,8.4])put(d,ring(6.32,5.9,.12,CUT),0,0,z);put(d,cyl(5.6,.1,DARK,{seg:64}),0,0,9);part('dial',d,{zoom:2.6,turn:true})}
 /* on the slanted edge: mark for the dial, lights with their numbers */
 {const n=[0,.7,.7],on=(p,x,y)=>dirG(p,x,y,25.42-y,n,[0,1,0]);on(D,-13,27.45).add(pill(3,.75,.06,ORG,0));
  const N=v=='2s'?4:2,w=G(D);for(let i=0;i<N;i++){const x=15.3-i*(N==4?2.9:5.05);const t=dirG(w,x,28,-2.56,n,[0,-1,0]);t.add(txt(String(i+1),1.15));
   const l=on(w,x,25.95);l.add(pill(1,2.2,.12,CUT,0));put(l,pill(.8,1.9,.12,i<2?LGR:OFF,.05),0,0,.08)}part('txled',w,{zoom:2.4});
  const r=dirG(D,6.7,29.2,-7.9,[0,1,0],[0,0,1]);r.add(pill(1.3,2.2,.06,CUT,0));put(r,pill(1.05,1.95,.1,LGR,.03),0,0,.02);part('rxled',r,{zoom:2.4})}
 /* side with the output and the linking button, and the other side */
 {const s=dirG(D,21.3,0,0,[1,0,0],[0,1,0]);const j=G(s,6.6,20.3,0);j.add(ring(2.65,1.9,.1,MID));put(j,ring(1.95,1.6,.14,ORG));put(j,cyl(1.65,.05,CUT));part('out',j,{zoom:2.4});btn(s,8.1,11.3,6.9,'rlink')}
 btn(dirG(D,-21.3,0,0,[-1,0,0],[0,1,0]),-8.1,8.05,6.8,'rpow');
 /* side with the ports */
 {const s=dirG(D,0,0,0,[0,-1,0],[0,0,1]);
  part('usb',usbc(s,13.1,-7.5,.02),{zoom:2.6});
  const c=G(s,-11.8,-6.8,.02);c.add(rb(4.2,4.2,.12,.7,CUT,0));for(const x of [-1,1])for(const y of [-1,1])put(c,cyl(.74,.22,PIN,{seg:18}),x,y,0);part('rcont',c,{zoom:2.4});
  const e=G(s,0,-7,.02);e.add(rb(11,13.4,.06,.5,CUT,0));part('exp',e,{x:'bare',zoom:2.8});
  const w=G(s);put(w,rb(11.3,12.4,.35,.4,HB,.12),0,-7.8,0);put(w,rb(13.4,1.9,.5,.3,HB,.12),0,-.75,0);put(w,pl([[-.7,.5],[0,-.7],[.7,.5]],.04,MID,0),0,-1.9,.36);
  for(const y of [-3.5,-5.7,-10.2])for(const x of [-1.9,1.9])put(w,ring(.62,.5,.03,MID),x,y,.36);put(w,ringR(1.95,1.95,.35,.12,.03,MID),0,-7.9,.36);
  put(w,rb(13.4,.45,2.9,.2,HB,.1),0,.2,-2.9);put(w,rb(6,.5,.7,.2,HB,.1),0,-.5,.3);
  part('cover',w,{zoom:3});k.extra('adapter',w,true);k.extra('bare',w,true);
  const a=G(s);put(a,rb(11.2,13.4,.9,.5,HB,.2),0,-7,.02);const up=dirG(a,0,-13.5,3.2,[0,1,0],[0,0,1]);up.add(rb(10.4,5.5,16,2.6,HB,.5));put(up,rb(8.3,2.5,6.6,1.2,SIL,.2),0,0,16);put(up,rb(7.1,1.4,.05,.65,CUT,0),0,0,22.6);part('adapter',a,{x:'adapter',zoom:3.4});k.extra('adapter',a)}
 /* clip */
 {const c=G(D);for(const x of [-6.6,-2.2,2.2,6.6]){const e=dirG(c,x-1,21.9,-15.8,[1,0,0],[0,1,0]);e.add(cyl(1.7,2,MID,{seg:26}));put(c,box(2,2.6,1.6,MID),x,21.6,-15.4)}{const e=dirG(c,-8.6,21.9,-15.8,[1,0,0],[0,1,0]);e.add(cyl(.5,17.2,MET,{seg:16}))}
  const p=dirG(c,0,16.2,-16.9,[0,0,-1],[0,1,0]);p.add(pl(rrect(18.5,24.5,3.4,8),1.5,HB,.4));put(p,box(12,3.4,1,MID),0,5.7,-.9);put(p,rb(9,1.8,1.9,.8,MID,.3),0,-5.8,-1.8);for(const x of [-2.6,2.6])put(p,rb(.6,1.6,1,.25,HB,.1),x,8.6,1.2);part('rclip',c,{zoom:3.4})}
 return U};

/* ================= CHARGING CASE ================= */
const CB=33.6,CASE=(L,D,HT)=>{const U=G(root,0,0,0);U.name='case';base=U;
 const o=(e,y,r=8)=>rrect(L-2*e,D-2*e,Math.max(r-e,1),10).map(([x,z])=>[x,y,-z]);
 const g=G(U);g.add(skin([o(2.6,0),o(.8,.5),o(0,2.2),o(0,CB)],CSE,false));{const b=dirG(g,0,.02,0,[0,-1,0],[0,0,1]);b.add(pl(rrect(L-5,D-5,5.6,10),.1,CSE,0));put(b,ringR(L-14,D-14,4,.5,.12,MID));}
 g.add(skin([o(0,CB),o(1.3,CB)],CSE,false));g.add(skin([o(1.3,CB-.4),o(1.3,CB+1),o(2.1,CB+1),o(2.1,CB-2)],CIN,false));
 part('case',g,{zoom:9,n:[-.4,.35,1]});
 /* inside: places for two transmitters, the receiver, and two adapters */
 {const d=dirG(U,0,CB-17,0,[0,1,0],[0,0,-1]),M=v=='1',tw=s=>{const a=M?[[-25.4,-13.6],[-25.4,13.6],[-37.2,13.6],[-37.2,8],[-45.6,8],[-45.6,-9],[-37.2,-9],[-37.2,-13.6]]:[[-27.2,-14.6],[-27.2,14.6],[-41.4,14.6],[-41.4,11.4],[-49.4,11.4],[-49.4,-11.4],[-41.4,-11.4],[-41.4,-14.6]];return s<0?a:a.map(([x,y])=>[-x,y]).reverse()},o=M?0:-4.4;
  const rw=[[-22.4+o,-7.5],[-10+o,-7.5],[-10+o,-14.8],[10+o,-14.8],[10+o,-7.5],[25+o,-7.5],[25+o,7],[-22.4+o,7]],rc=(a,b,c,e)=>[[a,b],[c,b],[c,e],[a,e]];
  const w=G(d),H=M?[rc(-23,8,-7.8,16),rc(-6.6,8,5,18.4),rc(6,8,21.6,16)]:[rc(-26.6,8,-13.6,17.4),rc(-12.4,8,2,18.6),rc(3,8,26.4,17.4)];w.add(hp(rrect(L-4.2,D-4.2,6),[tw(-1),tw(1),rw,...H],16.6,CIN,.2));put(w,pl(rrect(L-4.4,D-4.4,6),.4,MID,0),0,0,-.4);
  for(const s of [-1,1]){const c=G(w,s*(M?31:34),0,.05);if(M){c.add(rb(2.6,9,.8,.6,DARK,.1));for(const y of [-3.2,-1.07,1.07,3.2])put(c,cyl(.42,.7,PIN,{seg:12}),0,y,.8)}else{c.add(rb(5.4,7.4,.8,1,DARK,.1));for(const x of [-1,1])for(const y of [-2,0,2])put(c,cyl(.45,.7,PIN,{seg:12}),x,y,.8)}}{const c=G(w,11.8+o,.2,.05);c.add(rb(5,5,.6,1,DARK,.1));for(const x of [-1,1])for(const y of [-1,1])put(c,cyl(.4,.6,PIN,{seg:12}),x,y,.6)}
  part('wells',w,{zoom:7,n:[0,-.6,1]})}
 /* latch, lights */
 {const l=G(U,0,0,D/2);put(l,pl(rrect(32.2,18.9,2.6,8),.12,CUT,0),0,28.9,-.02);put(l,rb(31.4,18.2,1,2.2,CSE,.3),0,28.9,.02);put(l,pill(21.2,2.2,.7,CSE,.35),0,25.4,.9);put(l,box(29,6,1.4,CSE),0,35,-1.3);part('latch',l,{zoom:4});
  const e=G(U,0,11.4,D/2);for(let i=0;i<4;i++){put(e,cyl(.85,.06,CUT,{seg:20}),-9.1+i*6.07,0,0);put(e,cyl(.62,.12,LGR,{seg:20}),-9.1+i*6.07,0,0)}part('cled',e,{zoom:4});}
 /* back: USB-C */
 {const b=dirG(U,0,10.8,-D/2,[0,0,-1],[0,1,0]);part('cusb',usbc(b,0,0,.02),{zoom:3.4})}
 /* lid; drawn closed with its hinge line at the origin of h */
 const lid=()=>{const h=G(U,0,CB-.6,-D/2);const c=G(h,0,.6-CB,D/2);const p=G(c);
  p.add(skin([o(0,CB+.08),o(0,HT-2.2),o(.7,HT-.6),o(2.4,HT)],CSE,false));{const t=dirG(p,0,HT-.05,0,[0,1,0],[0,0,-1]);t.add(pl(rrect(L-4.6,D-4.6,5.8,10),.06,CSE,0))}
  p.add(skin([o(0,CB+.08),o(1.4,CB+.08),o(1.4,CB+1.4),o(2.6,CB+1.4),o(2.6,HT-2.4)],CIN,false));{const t=dirG(p,0,HT-2.4,0,[0,-1,0],[0,0,1]);t.add(pl(rrect(L-5.2,D-5.2,5.4,10),.1,CIN,0))}
  /* stop blocks beside the transmitters, and the notch for the latch */
  for(const s of [-1,1]){put(p,rb(12,16,12,1.4,CIN,.4),s*(L/2-19),CB+16.5,-6+13)}
  put(p,rb(31.8,5.4,.3,1.2,MID,0),0,CB+2.6,D/2-.06);put(p,rb(29.4,3.4,.4,.6,CSE,.1),0,CB+3,D/2-.05);
  /* hinge plate at the back */
  {const b=dirG(p,0,CB-1.2,-D/2,[0,0,-1],[0,1,0]);put(b,rb(52,10.6,.35,1.4,CSE,.1),0,0,0);put(b,box(18,5,.2,MID),0,2.2,.3)}
  return [h,c]};
 {const [h,c]=lid();h.rotation.x=-108*rad;part('lid',h,{off:'closed',zoom:9,n:[0,-.3,1]});k.extra('closed',h,true);
  if(v!='1'){base=U;const m=G(c);{const t=dirG(m,0,HT-2.5,0,[0,-1,0],[0,0,1]);put(t,ringR(43,21,5,.7,.8,MID),0,4.5,0);for(const s of [-1,1])put(t,rb(17.6,17.6,1.6,4,MAG,.35),s*9.2,4.5,.1);}h.updateMatrix();part('mags',m,{off:'closed',zoom:5,n:[0,-1,.1]});k.extra('closed',m,true);}
  const [h2]=lid();part('lid2',h2,{x:'closed',zoom:9,n:[-.4,.4,1]});k.extra('closed',h2)}
 return U};
/* ================= PLACES ================= */
{const m1=v=='1',cs=m1?CASE(96.1,41,59.35):CASE(106.3,42.5,59.2),t=(m1?TX1:TX2)('txu'),r=RXU('rxu');
 /* the same parts in the case, under the extra "Parts in the case" */
 const F=G(cs);for(const s of [-1,1]){const c=t.clone(true);c.position.set(s*(m1?25.8:27.6)*S,(m1?18.4:17.8)*S,0);c.rotation.y=-s*Math.PI/2;F.add(c)}{const c=r.clone(true);c.position.set((m1?0:-4.4)*S,(CB+12)*S,11.6*S);c.rotation.x=-Math.PI/2;F.add(c)}k.extra('fill',F);
 /* fur windscreen */
 {base=t;const w=G(t,0,m1?26.1:28.1,-6.9);{const b=dirG(w,0,0,0,[0,1,0],[0,0,-1]);b.add(rb(m1?14:19,m1?8:9,2.4,3.4,BLK,.6))}const c=G(w,0,8.6,0);const e=new T.Mesh(new T.SphereGeometry(1,40,28),k.mat('#4a4b4d',{roughness:1}));e.scale.set(14.5*S,8.4*S,11*S);c.add(e);const N=7000,im=new T.InstancedMesh(new T.ConeGeometry(.24*S,5.6*S,4),FUR,N),M=new T.Matrix4,Q=new T.Quaternion,U=V(0,1,0);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,a=i*2.399963,q=Math.sqrt(1-y*y),d=V(Math.cos(a)*q,y,Math.sin(a)*q),p=V(d.x*16.6,d.y*10.4,d.z*13).multiplyScalar(S),n=V(d.x+(rnd()-.5)*.55,d.y+(rnd()-.5)*.55-.05,d.z+(rnd()-.5)*.55).normalize();Q.setFromUnitVectors(U,n);const l=.75+rnd()*.5;M.compose(p,Q,V(1,l,1));im.setMatrixAt(i,M)}c.add(im);part('wind',w,{x:'wind',zoom:4.6,n:[.3,.3,1]});k.extra('wind',w)}
 t.position.set(-94*S,0,0);r.position.set(-42*S,0,0);cs.position.set((m1?46:52)*S,0,-6*S)}
};
