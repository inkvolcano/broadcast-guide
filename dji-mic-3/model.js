/* DJI Mic 3: transmitter, receiver and charging case. Sizes from DJI's specifications. The shapes are read back in mm from the drawings in the user manual v1.0
 p. 5-7, which show the transmitter and the receiver straight on, and from DJI's straight product photos of the open case. Units are mm, y up. */
const MIC3=(k,scr)=>{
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
let base;const LOOK={tpow:[.5,.5,.7],tlink:[.5,.5,.7],rpow:[.5,.5,.7],rel:[.5,.5,.7],out:[-.45,.15,.8],mon:[-.4,.15,.9],exp:[-.3,.5,-.8]};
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
const CUT=q('#08090a',.9),HB=q('#2b2c2e',.55),GLS=q('#050607',.08,{metalness:.2}),COV=q('#2c2e30',.22,{metalness:.2}),RIM=q('#3a3c3f',.4,{metalness:.3}),CSE=q('#77787a',.45,{metalness:.35}),CIN=q('#262729',.7),ORG=k.mat('#f0561d',{roughness:.45}),PIN=k.mat('#d8c48a',{metalness:.7,roughness:.3}),LGR=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.8}),OFF=q('#9da1a3',.35),MAG=q('#a9abad',.4,{metalness:.5}),EDGE=q('#46484b',.45,{metalness:.2}),FUR=k.mat('#86888a',{roughness:.95});
const skz=(L,m,caps=true)=>skin([...L].reverse(),m,caps);
/* outline of a rounded square, drawn in by e */
const inset=(w,h,r,e,z,n=9)=>rrect(w-2*e,h-2*e,Math.max(r-e,.6),n).map(([x,y])=>[x,y,z]);
const pill=(w,h,d,m,b)=>rb(w,h,d,Math.min(w,h)/2-.01,m,b??.25);
const usbc=(p,x,y,z)=>{const g=G(p,x,y,z);put(g,rb(9.6,3.9,.1,1.9,CUT,0));put(g,ringR(9.8,4.1,2,.45,.35),0,0,0);put(g,rb(6.6,.8,.35,.35,MET2,0));return g};
const ringR=(w,h,r,t,d,m)=>hp(rrect(w,h,r),[rrect(w-2*t,h-2*t,Math.max(.1,r-t))],d,m||MID);

/* ================= TRANSMITTER ================= front of the cover at z = 0, underside on y = 0 */
const TXU=(id)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U,0,14.17,0);
 const W=28.4,H=28.34,R=8.4,LV=[[6.2,0],[4.4,-.12],[2.8,-.5],[1.7,-1.1],[.9,-2],[.4,-3],[.1,-4.6],[0,-6.5],[.1,-8.4],[.5,-9.9],[1.4,-11.1],[2.8,-12],[5,-12.7]];
 g.add(skz(LV.map(([e,z],i)=>inset(W,H,R,e,i<2?-1.4:z)),HB));
 /* smoky cover, a hair above the body; its upper edge is a little under the top */
 const f=e=>{for(let i=1;i<8;i++)if(e>=LV[i][0]){const [a,b]=[LV[i-1],LV[i]],t=(e-b[0])/(a[0]-b[0]);return b[1]+(a[1]-b[1])*t}return e>6.2?0:LV[7][1]};
 const sd=(x,y)=>{const qx=Math.abs(x)-W/2+R,qy=Math.abs(y)-H/2+R;return -(Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-R)};
 const cv=e=>rrect(27.6-2*e,24.9-2*e,Math.max(7.6-e,.6),9).map(([x,y])=>[x,y-1.45,f(Math.max(sd(x,y-1.45),.42))+.07]);
 g.add(skz([10,8.6,7.4,6.2,5,4,3.2,2.4,1.6,.9,.4,0].map(cv),COV));{const e0=cv(0).map(a=>[a[0]*1.003,a[1]*1.003,a[2]-.01]),e1=cv(-.16).map(a=>[a[0],a[1],a[2]-.02]);g.add(skz([e0,e1],CUT,false))}
 /* seam between the cap and the body */
 for(const s of [-1,1])put(g,box(.06,.14,6.9,CUT),s*14.2,6.6,-6.3);
 part('tx',g,{zoom:3.4,n:[.45,.25,1]});
 /* microphone: mesh in the top, and a slot on each side of it */
 {const t=dirG(U,0,28.34,-6.6,[0,1,0],[0,0,-1]);const m=G(t);put(m,rb(9.8,5.2,.12,1.3,MID,0),0,0,-.02);const P=[];for(let r=-3;r<=3;r++)for(let c=-7;c<=7;c++){const x=c*.62+(r&1?.31:0),y=r*.66;if(Math.abs(x)<4.5)P.push([x,y])}const im=new T.InstancedMesh(new T.CylinderGeometry(.2*S,.2*S,.05*S,10),CUT,P.length),M=new T.Matrix4,Q=new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,0));P.forEach(([x,y],i)=>{M.compose(V(x*S,y*S,.12*S),Q,V(1,1,1));im.setMatrixAt(i,M)});m.add(im);part('mic',m,{zoom:2.4,n:[0,-.35,1]});
  const w=G(t);for(const s of [-1,1]){const a=G(w,s*8.1,0,-.32);a.rotation.y=s*.28;a.add(pill(1.9,4.1,.16,CUT,0));a.add(ringR(2.3,4.5,1.15,.22,.3,MID));put(a,pill(.8,2.6,.12,MID,0),0,0,.12)}part('slots',w,{zoom:2.4,n:[0,-.35,1]})}
 /* right side: status light, power, link */
 {const s=dirG(U,14.2,0,-6.5,[1,0,0],[0,1,0]);
  const l=dirG(U,13.3,23.75,-6.5,[8.4,-0+3.8,0],[0,1,0]);l.add(pill(3.7,1.9,.3,CUT,0));put(l,pill(3.1,1.35,.3,LGR,.1),0,0,.14);part('sled',l,{zoom:2.2});
  {const b=G(s,0,16.8,-.05);b.add(pill(4.1,6.8,.35,DARK,.15));const e=G(b);put(e,pill(3.4,6.1,.5,MID,.2),0,0,.2);put(e,pill(1.8,4.9,.2,ORG,.1),0,0,.62);part('tpow',e,{press:.02,zoom:2.2})}
  {const b=G(s,0,8.7,-.05);b.add(pill(4.1,5.1,.35,DARK,.15));const e=G(b);put(e,pill(3.4,4.4,.5,MID,.2),0,0,.2);const c=G(e,0,0,.68);for(const y of [-.75,.75]){const r=ringR(1.1,1.9,.55,.25,.12,LIGHT);r.rotation.z=-.25;put(c,r,-y*.15,y,0)}part('tlink',e,{press:.02,zoom:2.2})}}
 /* left side: recording light */
 {const l=dirG(U,-13.3,23.75,-6.5,[-8.4,3.8,0],[0,1,0]);l.add(pill(3.7,1.9,.3,CUT,0));put(l,pill(3.1,1.35,.3,OFF,.1),0,0,.14);part('rled',l,{zoom:2.2})}
 /* underside: contacts */
 {const c=dirG(U,0,.02,-6.5,[0,-1,0],[0,0,1]);c.add(rb(6.6,4.5,.2,1.1,CUT,0));for(const x of [-2,0,2])for(const y of [-1,1])put(c,cyl(.8,.3,PIN,{seg:20,bevel:.02}),x,y,.02);part('tcont',c,{zoom:2.4,n:[0,-.45,1]})}
 /* magnetic clip */
 {const c=G(U,0,14.35,-12.6);c.add(skz([inset(16.6,22.4,4,0,0),inset(17.6,24.4,4.6,0,-1),inset(17.6,24.4,4.6,0,-2.2),inset(16,22,4,0,-3.5)],HB));
  /* hinge */
  const h=G(c,0,6.35,-5.2);for(const x of [-6.2,-2.6,2.6,6.2]){const e=dirG(h,x-.8,0,0,[1,0,0],[0,1,0]);e.add(cyl(1.35,1.6,MID,{seg:24}));put(h,box(1.6,1.9,1.9,MID),x,0,.95)}{const e=dirG(h,-7.6,0,0,[1,0,0],[0,1,0]);e.add(cyl(.55,15.2,MET,{seg:18}))}
  /* sprung plate, a little further out at the top */
  const p=G(c,0,-.1,-6.6);p.rotation.x=-.076;const o=rrect(17.6,28.2,4.8,8);const b=pl(o,1.4,HB,.35);put(p,b,0,0,-.7);put(p,rb(9.4,1.1,.5,.5,HB,.2),0,11.6,-1.05);put(p,box(12,5,1.6,MID),0,5.8,1);put(p,rb(10,3,1,1,MID,.2),0,-10.6,.5);
  part('tclip',c,{zoom:3.2,n:[.7,.2,-1]})}
 return U};

/* ================= RECEIVER ================= glass at z = 0, underside on y = 0 */
const RXU=(id,scr)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U);const W=52.3,H=18.1;
 const o=e=>rrect(W-2*e,H-2*e,Math.max(4.5-e,.5),8);
 const b=G(g,0,9.05,0);const oz=(e,z)=>o(e).map(([x,y])=>[x,y,z]);
 b.add(skz([oz(1,-.85),oz(.35,-.95),oz(0,-1.4),oz(0,-26.8),oz(.5,-28.2),oz(1.5,-28.6)],HB));
 /* line of the lower shell */
 for(const s of [-1,1])put(b,box(.05,.12,25,CUT),s*26.16,-6.65,-14.5);put(b,box(44,.12,.05,CUT),0,-6.65,-28.62);
 /* raised rim around the dial */
 {const d=G(g,20.05,12,-1.6);const bd=(a,b,h,m,z)=>put(d,pl([...arc(0,0,b,136,316,40),...arc(0,0,a,316,136,40)],h,m,0),0,0,z);bd(6.1,7.6,.72,DARK,0);bd(7.6,7.9,.8,EDGE,0);bd(8.15,8.3,.72,CUT,0)}
 part('rx',g,{zoom:4.6,n:[-.35,.25,1]});
 /* glass and touchscreen */
 {const s=G(U,-7,9,-.75);s.add(pl(rrect(37.1,16.3,4.7,8),.3,CUT,.05));put(s,pl(rrect(36.5,15.7,4.4,8),.5,GLS,.15),0,0,.2);const d=k.screen(26.05*S,11.2*S,1100,scr);put(s,d,-1.9,0,.78);part('screen',s,{zoom:3.2})}
 /* dial */
 {const d=G(U,20.05,12,-4.2);d.add(knurl(5.9,4.1,44,DARK,{w:.42,d:.62,gap:.5}));put(d,cyl(5.7,.25,RIM,{seg:64,top:5.5}),0,0,3.95);put(d,ring(5.05,4.35,.18,ORG),0,0,4.15);put(d,cyl(4.35,.16,q('#4a4b4e',.65),{seg:64}),0,0,4.15);part('dial',d,{zoom:2.8,turn:true})}
 /* right end: power and release */
 {const s=dirG(U,26.15,0,0,[1,0,0],[0,1,0]);const b=G(s,13.4,7.8,0);b.add(pill(8,3.9,.2,CUT,0));const e=G(b);e.add(pill(7,2.9,.7,MID,.25));part('rpow',e,{press:.02,zoom:2.4});
  {const i=G(s,11.4,11.8,.02);put(i,ring(1,.75,.1,LIGHT));put(i,box(.5,.9,.12,HB),0,.95,0);put(i,box(.25,1.1,.14,LIGHT),0,.75,0);const l=box(.22,2.2,.1,LIGHT);l.rotation.z=.4;put(i,l,2.2,0,0);put(i,box(1.6,.25,.1,LIGHT),4.3,.6,0);put(i,box(1.4,.25,.1,LIGHT),4.4,-.8,0);put(i,box(.25,1.6,.1,LIGHT),5.2,-.1,0);const a=pl([[0,0],[1,.8],[1,-.8]],.1,LIGHT,0);put(i,a,2.8,.6,0)}
  const r=G(s,23.3,10.5,0);r.add(rb(5.8,5.8,.25,1.2,CUT,0));const e2=G(r);e2.add(rb(4.7,4.7,1.5,1,MID,.3));put(e2,ringR(3.3,3.3,.5,.2,.1,LIGHT),0,0,1.5);put(e2,box(1.6,1.1,.1,LIGHT),-.2,-.6,1.52);put(e2,ringR(1.1,1.2,.5,.22,.1,LIGHT),.6,.5,1.52);part('rel',e2,{press:.03,zoom:2.4})}
 /* left end: headphones and output */
 {const s=dirG(U,-26.15,8.3,0,[-1,0,0],[0,1,0]);const P=G(s,-17.2,0,0);P.add(ringR(20.6,8.4,4.1,.3,.12,CUT));
  const j=(x,r,id)=>{const c=G(s,x,0,0);c.add(ring(r,1.75,.5,MID));put(c,ring(1.8,1.5,.55,MET2));put(c,cyl(1.55,.12,CUT));part(id,c,{zoom:2.4})};j(-22.8,2.6,'mon');j(-11.6,3.5,'out');
  put(s,txt('OUT',1.5),-11.6,5.7,.03);{const i=G(s,-22.8,5.6,.03);put(i,ring(.95,.72,.1,LIGHT));put(i,box(2.2,.9,.12,HB),0,-.6,0);for(const e of [-.85,.85])put(i,rb(.5,1,.1,.2,LIGHT,0),e,-.35,.02)}}
 /* back: USB-C, sliding cover or phone adapter, contacts */
 {const s=dirG(U,0,0,-28.6,[0,0,-1],[0,1,0]);put(s,ringR(48,14.2,3.4,.12,.05,CUT),0,9.6,0);
  const u=usbc(s,-14.9,6.6,.02);part('usb',u,{zoom:2.6});
  const c=G(s,15.5,6.2,.02);c.add(rb(4.5,4.5,.15,1,CUT,0));for(const x of [-.95,.95])for(const y of [-.95,.95])put(c,cyl(.72,.25,PIN,{seg:18}),x,y,0);part('rcont',c,{zoom:2.4});
  const e=G(s,0,9.6,.02);e.add(rb(11.2,16.4,.12,.6,CUT,0));part('exp',e,{x:'bare',zoom:2.8});
  const v=G(U,0,0,-28.6);{const w=dirG(v,0,0,0,[0,0,-1],[0,1,0]);put(w,rb(11,14.6,.55,.6,HB,.15),0,10.9,.1);for(const y of [12.6,9.05])put(w,pill(5.8,1.1,.4,HB,.2),0,y,.5);put(w,rb(11,1.2,1.6,.3,HB,.15),0,17.7,-1)}part('cover',v,{zoom:3,n:[-.3,.3,-1]});k.extra('adapter',v,true);k.extra('bare',v,true);
  const a=G(U,0,0,-28.6);{const w=dirG(a,0,0,0,[0,0,-1],[0,1,0]);put(w,rb(11,14.6,1,.6,HB,.2),0,10.9,.1);const h=G(w,0,18.3,1.9);const up=dirG(h,0,-13,0,[0,1,0],[0,0,-1]);up.add(rb(11.4,6.6,16.2,2.6,HB,.5));put(up,rb(8.3,2.5,6.6,1.2,SIL,.2),0,0,16.2);put(up,rb(7.1,1.4,.05,.65,CUT,0),0,0,22.8);const tr=pl([[-.9,.7],[.9,.7],[0,-.8]],.05,LIGHT,0);put(w,tr,0,8,5.25)}part('adapter',a,{x:'adapter',zoom:3.4,n:[-.4,.3,-1]});k.extra('adapter',a)}
 /* clip */
 {const c=G(U);put(c,rb(24,.8,20,.3,HB,.1),0,-.35,-24);for(const s of [-1,1]){put(c,box(2.4,2.8,3,MID),s*5,-1.6,-9);put(c,box(1.4,1.8,2,MID),s*8.2,-1.9,-9)}{const e=dirG(c,-9,-1.5,-9,[1,0,0],[0,1,0]);e.add(cyl(.5,18,MET,{seg:16}))}put(c,box(4.4,1.6,2.4,MID),0,-1.8,-9);
  const p=dirG(c,0,-4.15,-14.1,[0,1,0],[0,0,-1]);p.add(pl(rrect(18.4,23.3,3.2,8),1.35,HB,.4));put(p,rb(12,3,1.1,1,MID,.2),0,8.4,1.2);part('rclip',c,{zoom:3.4,n:[-.3,-.35,1]})}
 return U};

/* ================= CHARGING CASE ================= */
const CB=33.6,CASE=()=>{const U=G(root,0,0,0);U.name='case';base=U;const L=106.3,D=42.5,HT=59.2;
 const o=(e,y,r=8)=>rrect(L-2*e,D-2*e,Math.max(r-e,1),10).map(([x,z])=>[x,y,-z]);
 const g=G(U);g.add(skin([o(2.6,0),o(.8,.5),o(0,2.2),o(0,CB)],CSE,false));{const b=dirG(g,0,.02,0,[0,-1,0],[0,0,1]);b.add(pl(rrect(L-5,D-5,5.6,10),.1,CSE,0));put(b,ringR(L-14,D-14,4,.5,.12,MID));}
 g.add(skin([o(0,CB),o(1.3,CB)],CSE,false));g.add(skin([o(1.3,CB-.4),o(1.3,CB+1),o(2.1,CB+1),o(2.1,CB-2)],CIN,false));
 part('case',g,{zoom:9,n:[-.4,.35,1]});
 /* inside: places for two transmitters, the receiver, and two adapters */
 {const d=dirG(U,0,CB-17,0,[0,1,0],[0,0,-1]);const tw=s=>{const a=[[-27.2,-14.6],[-27.2,14.6],[-41.4,14.6],[-41.4,11.4],[-49.4,11.4],[-49.4,-11.4],[-41.4,-11.4],[-41.4,-14.6]];return s<0?a:a.map(([x,y])=>[-x,y]).reverse()};
  const rw=[[-26.6,-13],[-10.4,-13],[-10.4,-17.6],[10.4,-17.6],[10.4,-13],[26.6,-13],[26.6,6],[-26.6,6]],ad=x=>[[x-7.5,7.4],[x+7.5,7.4],[x+7.5,17.4],[x-7.5,17.4]];
  const w=G(d);w.add(hp(rrect(L-4.2,D-4.2,6),[tw(-1),tw(1),rw,ad(-15.7),ad(15.7)],16.6,CIN,.2));put(w,pl(rrect(L-4.4,D-4.4,6),.4,MID,0),0,0,-.4);
  for(const s of [-1,1]){const c=G(w,s*34,0,.05);c.add(rb(5.4,7.4,.8,1,DARK,.1));for(const x of [-1,1])for(const y of [-2,0,2])put(c,cyl(.45,.7,PIN,{seg:12}),x,y,.8)}{const c=G(w,-15.5,-6,.05);c.add(rb(5,5,.6,1,DARK,.1));for(const x of [-.95,.95])for(const y of [-.95,.95])put(c,cyl(.4,.6,PIN,{seg:12}),x,y,.6)}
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
  for(const s of [-1,1]){put(p,rb(12,16,12,1.4,CIN,.4),s*34,CB+16.5,-6+13)}
  put(p,rb(31.8,5.4,.3,1.2,MID,0),0,CB+2.6,D/2-.06);put(p,rb(29.4,3.4,.4,.6,CSE,.1),0,CB+3,D/2-.05);
  /* hinge plate at the back */
  {const b=dirG(p,0,CB-1.2,-D/2,[0,0,-1],[0,1,0]);put(b,rb(52,10.6,.35,1.4,CSE,.1),0,0,0);put(b,box(18,5,.2,MID),0,2.2,.3)}
  return [h,c]};
 {const [h,c]=lid();h.rotation.x=-108*rad;part('lid',h,{off:'closed',zoom:9,n:[0,-.3,1]});k.extra('closed',h,true);
  base=U;const m=G(c);{const t=dirG(m,0,HT-2.5,0,[0,-1,0],[0,0,1]);put(t,ringR(43,21,5,.7,.8,MID),0,4.5,0);for(const s of [-1,1])put(t,rb(17.6,17.6,1.6,4,MAG,.35),s*9.2,4.5,.1);}h.updateMatrix();part('mags',m,{off:'closed',zoom:5,n:[0,-1,.1]});k.extra('closed',m,true);
  const [h2]=lid();part('lid2',h2,{x:'closed',zoom:9,n:[-.4,.4,1]});k.extra('closed',h2)}
 return U};
/* ================= PLACES ================= */
{const cs=CASE();const t=TXU('txu'),r=RXU('rxu',scr);
 /* the same parts in the case, under the extra "In the case" */
 const F=G(cs);for(const s of [-1,1]){const c=t.clone(true);c.position.set(s*27.6*S,17.4*S,0);c.rotation.y=-s*Math.PI/2;F.add(c)}{const c=r.clone(true);c.position.set(0,45*S,12.2*S);c.rotation.x=-Math.PI/2;F.add(c)}k.extra('fill',F);
 /* fur windscreen */
 {base=t;const w=G(t,0,28.4,-6.6);{const b=dirG(w,0,0,0,[0,1,0],[0,0,-1]);b.add(rb(19,9,2.4,3.4,BLK,.6))}const c=G(w,0,8.6,0);const e=new T.Mesh(new T.SphereGeometry(1,40,28),k.mat('#4a4b4d',{roughness:1}));e.scale.set(14.5*S,8.4*S,11*S);c.add(e);const N=7000,im=new T.InstancedMesh(new T.ConeGeometry(.24*S,5.6*S,4),FUR,N),M=new T.Matrix4,Q=new T.Quaternion,U=V(0,1,0);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,a=i*2.399963,q=Math.sqrt(1-y*y),d=V(Math.cos(a)*q,y,Math.sin(a)*q),p=V(d.x*16.6,d.y*10.4,d.z*13).multiplyScalar(S),n=V(d.x+(rnd()-.5)*.55,d.y+(rnd()-.5)*.55-.05,d.z+(rnd()-.5)*.55).normalize();Q.setFromUnitVectors(U,n);const l=.75+rnd()*.5;M.compose(p,Q,V(1,l,1));im.setMatrixAt(i,M)}c.add(im);part('wind',w,{x:'wind',zoom:4.6,n:[.3,.3,1]});k.extra('wind',w)}
 t.position.set(-103*S,0,0);r.position.set(-45*S,4.2*S,0);cs.position.set(52*S,0,-6*S)}
};
