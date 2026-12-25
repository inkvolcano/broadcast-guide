/* DJI Mic (2021, the first one): transmitter, receiver and charging case. Sizes from the user manual v1.2 p. 12-13. The shapes are read back in mm from its drawings on
 p. 2, 4 and 5 and from DJI's product photos. Units are mm, y up. */
const MIC1=(k,scr)=>{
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
let base;const LOOK={tpow:[-.75,.4,.6],tusb:[-.75,.4,.6],tlink:[.9,.35,.45],trec:[.9,.45,.45],rpow:[.75,.5,.55],usb:[.55,.45,.75],out:[-.2,.15,.95],mon:[-.4,.15,.9],exp:[-.3,.3,-.8]};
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
const CUT=q('#08090a',.9),HB=q('#2b2c2e',.55),GLS=q('#050607',.08,{metalness:.2}),COV=q('#2c2e30',.22,{metalness:.2}),RIM=q('#3a3c3f',.4,{metalness:.3}),CSE=q('#5d5f61',.6,{metalness:.2}),CIN=q('#262729',.7),ORG=k.mat('#f0561d',{roughness:.45}),PIN=k.mat('#d8c48a',{metalness:.7,roughness:.3}),LGR=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.8}),OFF=q('#9da1a3',.35),MAG=q('#a9abad',.4,{metalness:.5}),EDGE=q('#46484b',.45,{metalness:.2}),OFF2=k.mat('#eef2f3',{emissive:'#b9c4c8',emissiveIntensity:.6}),FUR=k.mat('#86888a',{roughness:.95});
const skz=(L,m,caps=true)=>skin([...L].reverse(),m,caps);
/* outline of a rounded square, drawn in by e */
const inset=(w,h,r,e,z,n=9)=>rrect(w-2*e,h-2*e,Math.max(r-e,.6),n).map(([x,y])=>[x,y,z]);
const pill=(w,h,d,m,b)=>rb(w,h,d,Math.min(w,h)/2-.01,m,b??.25);
const usbc=(p,x,y,z)=>{const g=G(p,x,y,z);put(g,rb(9.6,3.9,.1,1.9,CUT,0));put(g,ringR(9.8,4.1,2,.45,.35),0,0,0);put(g,rb(6.6,.8,.35,.35,MET2,0));return g};
const ringR=(w,h,r,t,d,m)=>hp(rrect(w,h,r),[rrect(w-2*t,h-2*t,Math.max(.1,r-t))],d,m||MID);

/* fine slanted ridges inside a rounded rectangle w x h; every ridge rises to the right */
const ridges=(w,h,r,st=.85,t=.2,d=.12,skip,dz=()=>0)=>{const sd=(x,y)=>{const a=Math.abs(x)-w/2+r,b=Math.abs(y)-h/2+r;return Math.hypot(Math.max(a,0),Math.max(b,0))+Math.min(Math.max(a,b),0)-r},L=[],q2=Math.SQRT1_2,m=(w+h)*q2,f=(x,y)=>[x,y,d-t-dz(x,y)],P=(u,o)=>[(u-o)*q2,(u+o)*q2];
 const seg=(a,b,o)=>{if(b-a<.5)return;const flat=u=>dz(...P(u,o))<.004;let s=a;while(s<b-1e-6){let e=Math.min(b,s+.9);if(flat(s))while(e<b&&flat(Math.min(b,e+.3)))e=Math.min(b,e+.3);L.push([f(...P(s,o)),f(...P(e,o))]);s=e}};
 for(let o=-m/2;o<=m/2;o+=st){let s=null;for(let u=-m/2;u<=m/2+.3;u+=.3){const [x,y]=P(u,o),ins=u<=m/2&&sd(x,y)<0&&!(skip&&skip(x,y));if(ins&&s==null)s=u;if(!ins&&s!=null){seg(s,u-.3,o);s=null}}}
 const im=new T.InstancedMesh(new T.CylinderGeometry(t*S,t*S,1,5),HB,L.length),M=new T.Matrix4,Q=new T.Quaternion,up=V(0,1,0);L.forEach(([a,b],i)=>{const A=V(...a).multiplyScalar(S),B=V(...b).multiplyScalar(S),D=B.clone().sub(A),l=D.length();Q.setFromUnitVectors(up,D.normalize());M.compose(A.add(B).multiplyScalar(.5),Q,V(1,l+.02*S,1));im.setMatrixAt(i,M)});return im};
/* how far a face falls back near its rounded edges: hw = half width of the body, r = radius */
const fall=(hw,r)=>x=>{const a=Math.abs(x)-hw+r;return a>0?r-Math.sqrt(Math.max(0,r*r-a*a)):0};
const pwr=(p,x,y,z,s=1)=>{const i=G(p,x,y,z);put(i,pl([...arc(0,0,1.45*s,125,415,32),...arc(0,0,1.15*s,415,125,32)],.08,LIGHT,0));put(i,box(.3*s,1.3*s,.08,LIGHT),0,.95*s,0);return i};
/* ================= TRANSMITTER ================= front at z = 0, underside on y = 0 */
const TXU=(id)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U);const W=29.5,D=14.8,ZC=-7.4,H=46.9;
 const o=(e,y,r=4.6)=>rrect(W-2*e,D-2*e,Math.max(r-e,.6),9).map(([x,z])=>[x,y,ZC-z]);
 g.add(skin([o(3.6,0),o(2,.18),o(1,.75),o(.35,1.7),o(0,3.2),o(0,H-4.2),o(.35,H-2.5),o(1,H-1.25),o(2,H-.45),o(3.6,H)],HB));
 /* line of the back shell */
 {const f=dirG(g,0,0,-12.55,[0,0,1],[0,1,0]);const a=rrect(W-1.2,H-.12,4,9).map(([x,y])=>[x,y+H/2]),b=rrect(W-1.7,H-.6,3.8,9).map(([x,y])=>[x,y+H/2]);f.add(hp(a,[b],.16,CUT,0))}
 const fx=fall(W/2,4.6),fz=(x,y)=>{const e=[[0,3.6],[.18,2],[.75,1],[1.7,.35],[3.2,0]],q=Math.min(y+H/2-.6,H/2+.6-y);let v=0;for(let i=1;i<5;i++)if(q<e[i][0]&&q>=e[i-1][0])v=e[i-1][1]+(e[i][1]-e[i-1][1])*(q-e[i-1][0])/(e[i][0]-e[i-1][0]);return fx(x)+v};put(g,ridges(26,43.4,3.4,.85,.2,.12,null,fz),0,H/2-.6,0);{const b=dirG(g,0,H/2-.6,-D,[0,0,-1],[0,1,0]);b.add(ridges(26,43.4,3.4,.85,.2,.12,null,fz))}
 part('tx',g,{zoom:4.4,n:[.4,.2,1]});
 /* top: raised plate with the microphone and the jack for an external one */
 {const t=dirG(U,0,H,ZC,[0,1,0],[0,0,-1]);const pt=rrect(22.2,11.6,5.7,14);const pg=G(t);pg.add(hp(pt,[circ(-5.3,-.2,3.95,40),circ(4.9,-.2,2.95,36)],.42,HB,.12));part('tx',pg,{zoom:4.4,n:[.4,.2,1]});
  const m=G(t,-5.3,-.2,.02);m.add(cyl(3.9,.04,CUT,{seg:48}));put(m,ring(3.9,3.2,.22,DARK));for(const a of [0,120,240]){const n=box(1.7,.5,.3,HB);n.position.set(Math.cos((a+90)*rad)*3.75*S,Math.sin((a+90)*rad)*3.75*S,.2*S);n.rotation.z=a*rad;m.add(n)}put(m,cyl(2.75,.3,q('#8f9193',.5,{metalness:.4}),{seg:40}));
  const P=[];for(let r=0;r<4;r++)for(let i=0;i<(r?r*7:1);i++){const a=i/(r?r*7:1)*2*Math.PI+r*.3;P.push([Math.cos(a)*r*.76,Math.sin(a)*r*.76])}const im=new T.InstancedMesh(new T.CylinderGeometry(.21*S,.21*S,.05*S,10),CUT,P.length),M=new T.Matrix4,Q=new T.Quaternion().setFromEuler(new T.Euler(Math.PI/2,0,0));P.forEach(([x,y],i)=>{M.compose(V(x*S,y*S,.42*S),Q,V(1,1,1));im.setMatrixAt(i,M)});m.add(im);part('mic',m,{zoom:2.6,n:[0,-.35,1]});
  const p=G(t,4.9,-.2,.02);p.add(cyl(2.9,.04,DARK,{seg:40}));put(p,ring(2.9,2.1,.14,HB));put(p,ring(2.1,1.7,.1,MET2));put(p,cyl(1.7,.08,CUT,{seg:32}));part('tin',p,{zoom:2.4,n:[0,-.35,1]})}
 /* lights on the two upper corners */
 const led=(s,m,id)=>{const e=G(U);const P=[[13.62,41.6,-1.22],[13.62,43,-1.22],[13.45,44.1,-1.35],[13,45.1,-1.6],[12.2,45.85,-2.1]].map(([x,y,z])=>V(s*(x-.38)*S,(y-.12)*S,(z-.38)*S));const c=new T.CatmullRomCurve3(P);const t=(r,mm)=>{const h=G(e);h.add(new T.Mesh(new T.TubeGeometry(c,24,r*S,12),mm));for(const p of [P[0],P[4]]){const b=new T.Mesh(new T.SphereGeometry(r*S,14,10),mm);b.position.copy(p);h.add(b)}return h};t(.84,CUT);const i=t(.68,m);i.position.set(s*.22*S,.1*S,.26*S);part(id,e,{zoom:2.4,n:[s*.7,.35,.8]})};
 led(-1,LGR,'sled');led(1,OFF,'rled');
 const pil=(p,x,y,w,h)=>{const b=G(p,x,y,0);b.add(pill(w+.5,h+.5,.1,CUT,0));const e=G(b);e.add(pill(w,h,.75,HB,.3));return e};
 /* side with link and record */
 {const s=dirG(U,W/2,0,0,[1,0,0],[0,1,0]);
  part('tlink',pil(s,7.2,37.4,3.5,6.8),{press:.02,zoom:2.2});part('trec',pil(s,7.2,23.2,3.5,9.8),{press:.02,zoom:2.4});
  {const i=G(s,7.2,31.1,.02);for(const y of [-.6,.6]){const r=ringR(1,1.6,.49,.24,.06,LIGHT);r.rotation.z=-.2;put(i,r,0,y,0)}const l=txt('REC',1.9);l.rotation.z=Math.PI/2;put(s,l,7.2,13.6,.03)}}
 /* side with USB-C and power */
 {const s=dirG(U,-W/2,0,0,[-1,0,0],[0,1,0]);
  const u=G(s,-7.3,36.3,0);u.add(rb(5.3,9,.1,1.3,CUT,0));put(u,rb(5,8.7,.1,1.15,DARK,0),0,0,.04);{const c=G(u,-1.05,0,.1);c.add(ringR(3,8.8,1.45,.3,.16,MID));put(c,rb(2.4,8.2,.06,1.15,CUT,0));put(c,pill(.75,6.6,.22,MET2,0));const i=G(u,1.55,0,.15);put(i,box(.16,2.2,.04,LIGHT));put(i,cyl(.3,.04,LIGHT,{seg:12}),0,1.1,0);put(i,pl([[-.32,-1],[.32,-1],[0,-1.55]],.04,LIGHT,0));for(const [x,y] of [[-.6,.2],[.6,-.1]]){const b=box(.14,.8,.04,LIGHT);b.rotation.z=x>0?.9:-.9;put(i,b,x*.5,y+.3,0);put(i,x>0?cyl(.2,.04,LIGHT,{seg:10}):box(.38,.38,.04,LIGHT),x,y,0)}}part('tusb',u,{zoom:2.4});
  const b=G(s,-7.4,23.4,0);b.add(cyl(3.05,.1,CUT,{seg:44}));const e=G(b);e.add(cyl(2.75,.6,HB,{seg:44,bevel:.25}));const i=pwr(e,0,0,.62);i.rotation.z=-Math.PI/2;part('tpow',e,{press:.02,zoom:2.2})}
 /* underside: contacts */
 {const c=dirG(U,0,.02,-7.4,[0,-1,0],[0,0,1]);c.add(ringR(5.3,6.3,1.2,.3,.16,MID));put(c,rb(4.7,5.7,.1,.9,CUT,0));for(const x of [-1.15,1.15])for(const y of [-1.65,1.65])put(c,cyl(.85,.2,PIN,{seg:20,bevel:.02}),x,y,0);part('tcont',c,{zoom:2.4,n:[0,-.45,1]})}
 /* clip */
 {const c=G(U,0,0,-14.8);put(c,rb(15,17,1.2,2,HB,.2),0,27,-1.1);for(const x of [-6.6,6.6])put(c,box(2,5.4,2.6,MID),x,37.4,-1.2);{const e=dirG(c,-8,37.9,-2.2,[1,0,0],[0,1,0]);e.add(cyl(1.1,16,MID,{seg:24}));put(e,cyl(.5,16.6,MET,{seg:16}),0,0,-.3)}
  const p=G(c,0,27.6,-4);p.rotation.x=-.062;const o1=rrect(18.6,36.4,2,8);put(p,pl(o1,1.2,MAG,.3),0,0,-.6);put(p,rb(16.6,27,.9,1.4,HB,.25),0,-3.5,.55);for(const y of [-2,-12.4])for(const x of [-4,0,4])put(p,rb(1.8,1.4,1.7,.4,MID,.2),x,y,1.4);
  part('tclip',c,{zoom:4,n:[.7,.2,-1]})}
 return U};

/* ================= RECEIVER ================= glass at z = 0, underside on y = 0 */
const RXU=(id,scr)=>{const U=G(root,0,0,0);U.name=id;base=U;const g=G(U);const W=47.4,H=17.4;
 const oz=(e,z,r=4.8)=>rrect(W-2*e,H-2*e,Math.max(r-e,.5),9).map(([x,y])=>[x,y,z]);
 const b=G(g,0,H/2,0);b.add(skz([oz(1.05,-.5),oz(1.05,0),oz(.55,0),oz(.1,-.35),oz(0,-.9),oz(0,-29.3),oz(.35,-30.9),oz(1.1,-31.8),oz(2.4,-32.2)],HB));
 {const e=G(b,0,0,-1.05);e.add(hp(oz(-.03,0).map(p=>[p[0],p[1]]),[oz(.3,0).map(p=>[p[0],p[1]])],.12,CUT,0))}
 for(const y of [0,H]){const t=dirG(g,0,y,-16.2,[0,y?1:-1,0],[0,0,y?-1:1]);t.add(ridges(42.4,29,3.4,.8,.2,.12,(x,yy)=>Math.abs(x)<6.6&&(y?yy>12.4:yy<-12.4),(x,yy)=>fall(W/2,4.8)(x)+Math.max(0,(y?yy:-yy)-13.1)*.22))}
 for(const s of [-1,1])put(g,box(.05,.12,29,CUT),s*22.52,1.6,-16);
 part('rx',g,{zoom:4.6,n:[-.35,.25,1]});
 {const s=G(U,0,H/2,-.3);s.add(pl(rrect(45.2,15.1,3.7,8),.32,GLS,.08));const d=k.screen(22.4*S,11.2*S,1069,scr);put(s,d,0,0,.38);part('screen',s,{zoom:3})}
 /* right end: power and USB-C */
 {const s=dirG(U,W/2,0,0,[1,0,0],[0,1,0]);const b=G(s,8.6,6,0);b.add(cyl(3,.1,CUT,{seg:44}));const e=G(b);e.add(cyl(2.75,.75,MID,{seg:44,bevel:.3}));pwr(e,0,-.1,.77,.85);part('rpow',e,{press:.02,zoom:2.4});
  const u=G(s,20.3,6,0);u.add(pill(9.4,3.4,.1,CUT,0));put(u,ringR(9.4,3.4,1.65,.28,.16,MID));put(u,rb(6.4,.8,.2,.35,MET2,0));part('usb',u,{zoom:2.6})}
 /* left end: headphones and output */
 {const s=dirG(U,-W/2,6.6,0,[-1,0,0],[0,1,0]);const j=(x,id)=>{const c=G(s,x,0,0);c.add(ring(2.9,1.85,.25,MID));put(c,ring(1.95,1.6,.3,MET2));put(c,cyl(1.7,.1,CUT));part(id,c,{zoom:2.4})};
  j(-11.2,'mon');j(-21.3,'out');put(s,txt('OUT',1.4),-21.3,4.7,.03);{const i=G(s,-11.2,4.6,.03);put(i,pl([...arc(0,0,1.05,-20,200,24),...arc(0,0,.8,200,-20,24)],.06,LIGHT,0));for(const e of [-.95,.95])put(i,rb(.5,.95,.08,.2,LIGHT,0),e,-.35,.02)}}
 /* back: expansion port, adapters, contacts */
 {const s=dirG(U,0,0,-32.2,[0,0,-1],[0,1,0]);
  const c=G(s,14.1,9,.02);c.add(ringR(5.3,6.3,1.2,.3,.16,MID));put(c,rb(4.7,5.7,.1,.9,CUT,0));for(const x of [-1.2,1.2])for(const y of [-1.65,1.65])put(c,cyl(.82,.2,PIN,{seg:18}),x,y,0);part('rcont',c,{zoom:2.4});
  const e=G(s,0,0,.02);put(e,box(10.9,15.6,.16,CUT),0,8.7,0);for(const q of [-1,1])put(e,box(1.3,2,.3,MID),q*6.1,1.05,0);for(const x of [-2,2])for(const y of [13.7,11.2,6,3.5])put(e,cyl(.72,.2,PIN,{seg:18}),x,y,.05);put(e,ringR(1.9,1.9,.4,.2,.12,MID),0,9,.06);put(e,pl([[-1,1],[1,1],[0,2.9]],.05,LIGHT,0),0,0,.13);part('exp',e,{zoom:2.8,off:'adapter'});k.extra('adapter',e,true);k.extra('shoe',e,true);
  const a=G(U,0,0,-32.2);{const w=dirG(a,0,0,0,[0,0,-1],[0,1,0]);put(w,rb(10.7,16.8,1,.6,HB,.2),0,8.7,.1);const h=G(w,0,17.2,1.9);const up=dirG(h,0,-13,0,[0,1,0],[0,0,-1]);up.add(rb(11.4,6.6,16.2,2.6,HB,.5));put(up,rb(8.3,2.5,6.6,1.2,SIL,.2),0,0,16.2);put(up,rb(7.1,1.4,.05,.65,CUT,0),0,0,22.8)}part('adapter',a,{x:'adapter',zoom:3.4,n:[-.4,.3,-1]});k.extra('adapter',a);
  const f=G(U);{const w=dirG(f,0,0,-32.2,[0,0,-1],[0,1,0]);put(w,rb(10.7,17,.9,.6,HB,.2),0,8.6,.05);put(f,box(10.7,.9,18,HB),0,-.5,-24);put(f,box(10.7,3,11,MID),0,-1.5,-21);const p=dirG(f,0,-4.4,-18.5,[0,1,0],[0,0,-1]);p.add(pl(rrect(18.2,18.6,1.6,6),1.6,HB,.3))}part('rclip',f,{x:'shoe',zoom:3.6,n:[-.5,.1,-1]});k.extra('shoe',f)}
 return U};

const ridgesC=(w,h,r,skip)=>{const m=ridges(w,h,r,.95,.2,.1,skip,fall(51.55,7.6));m.material=CSE;return m};
/* ================= CHARGING CASE ================= */
const CB=37.8,CASE=()=>{const U=G(root,0,0,0);U.name='case';base=U;const L=103.1,D=41.5,HT=61.7;
 const o=(e,y,r=7.6)=>rrect(L-2*e,D-2*e,Math.max(r-e,1),10).map(([x,z])=>[x,y,-z]);
 const rise=(r,f)=>[90,75,60,45,30,15,0].map(a=>f(r*(1-Math.sin((90-a)*rad)),r*(1-Math.cos((90-a)*rad))));
 /* corner arc of 7.6 mm, as in the straight drawing of the back */
 const lowC=[0,12,25,40,55,72,90].map(a=>o(7.6*(1-Math.sin(a*rad)),.6+7.6*(1-Math.cos(a*rad))));
 const upC=[90,72,55,40,25,12,0].map(a=>o(7.6*(1-Math.sin(a*rad)),HT-7.6*(1-Math.cos(a*rad))));
 const g=G(U);g.add(skin([...lowC,o(0,CB)],CSE,false));{const b=dirG(g,0,.62,0,[0,-1,0],[0,0,1]);b.add(pl(rrect(L-15.1,D-15.1,1,10),.1,CSE,0));for(const s of [-1,1])put(b,pill(2,24,.62,BLK,.2),s*37.6,0,0)}
 g.add(skin([o(0,CB),o(1.3,CB)],CSE,false));g.add(skin([o(1.3,CB-.4),o(1.3,CB+.8),o(2.1,CB+.8),o(2.1,CB-2)],CIN,false));
 put(g,ridgesC(L-11.4,29.6,1.6,(x,y)=>Math.abs(x)<14.4&&y>12),0,21.6,D/2);{const b=dirG(g,0,21.6,-D/2,[0,0,-1],[0,1,0]);b.add(ridgesC(L-11.4,29.6,1.6,(x,y)=>Math.abs(x)<19.8&&y>9.4||Math.abs(x)<6&&y<-8))}
 part('case',g,{zoom:9,n:[-.4,.35,1]});
 /* inside: places for two transmitters, the receiver and the phone adapters */
 {const d=dirG(U,0,CB-12.2,0,[0,1,0],[0,0,-1]);const tw=s=>{const a=[[-26,-15.4],[-26,15.4],[-41.6,15.4],[-41.6,10],[-47.6,10],[-47.6,-10],[-41.6,-10],[-41.6,-15.4]];return s<0?a:a.map(([x,y])=>[-x,y]).reverse()};
  const rw=[[-24.6,-12.4],[-10,-12.4],[-10,-18.4],[10,-18.4],[10,-12.4],[24.6,-12.4],[24.6,6.4],[-24.6,6.4]],ad=x=>[[x-5.8,8],[x+5.8,8],[x+5.8,16],[x-5.8,16]];
  const w=G(d);w.add(hp(rrect(L-4.2,D-4.2,5.6),[tw(-1),tw(1),rw,ad(-15.8),ad(16.2)],11.8,CIN,.2));put(w,hp(rrect(L-4.4,D-4.4,5.6),[tw(-1),tw(1)],15,CIN,0),0,0,-15.1);put(w,pl(rrect(L-4.4,D-4.4,5.6),.4,MID,0),0,0,-15.5);
  for(const s of [-1,1]){const c=G(w,s*34,0,-15);c.add(rb(5.8,4.8,.8,1,DARK,.1));for(const x of [-1.65,1.65])for(const y of [-1.15,1.15])put(c,cyl(.45,.7,PIN,{seg:12}),x,y,.8)}{const c=G(w,-14.1,-2.3,.05);c.add(rb(4.8,5.8,.5,1,DARK,.1));for(const x of [-1.2,1.2])for(const y of [-1.65,1.65])put(c,cyl(.4,.6,PIN,{seg:12}),x,y,.5)}
  part('wells',w,{zoom:8,n:[0,-.6,1]})}
 /* notch for the finger, lights */
 {const l=G(U,0,0,D/2);put(l,pl([[-14,CB-.05],[-11.2,CB-2.75],[11.2,CB-2.75],[14,CB-.05]],.14,MID,0),0,0,-.05);part('latch',l,{zoom:4});
  const e=G(U,0,12.7,D/2);for(let i=0;i<4;i++){put(e,cyl(.62,.16,CUT,{seg:20}),-9.1+i*6.07,0,0);put(e,cyl(.44,.24,OFF2,{seg:20}),-9.1+i*6.07,0,0)}part('cled',e,{zoom:4})}
 /* back: USB-C */
 {const b=dirG(U,0,7.7,-D/2,[0,0,-1],[0,1,0]);const u=G(b,0,0,.02);put(u,rb(8.8,3.2,.1,1.5,CUT,0));put(u,ringR(9,3.4,1.6,.3,.2));put(u,rb(6.4,.8,.25,.35,MET2,0));part('cusb',u,{zoom:3.4})}
 const lid=()=>{const h=G(U,0,CB-.6,-D/2);const c=G(h,0,.6-CB,D/2);const p=G(c);
  p.add(skin([o(0,CB+.08),...upC],CSE,false));
  {const t=dirG(p,0,HT-.06,0,[0,1,0],[0,0,-1]);t.add(pl(rrect(L-15.1,D-15.1,1,10),.06,CSE,0))}
  p.add(skin([o(0,CB+.08),o(1.4,CB+.08),o(1.4,CB+1.2),o(2.4,CB+1.2),o(2.4,HT-8),o(4.6,HT-3.6),o(7.6,HT-2.4)],CIN,false));{const t=dirG(p,0,HT-2.4,0,[0,-1,0],[0,0,1]);t.add(pl(rrect(L-15.2,D-15.2,1,10),.1,CIN,0))}
  for(const s of [-1,1])put(p,box(1.8,HT-CB-6,D-7,CIN),s*23.4,(HT+CB)/2,0);
  put(p,ridgesC(L-11.4,14.8,1.6),0,49.4,D/2);{const b=dirG(p,0,49.4,-D/2,[0,0,-1],[0,1,0]);b.add(ridgesC(L-11.4,14.8,1.6,(x,y)=>Math.abs(x)<19.8&&y<-6))}
  put(p,pl([[-13.6,CB+2.6],[-13.6,CB+.1],[13.6,CB+.1],[13.6,CB+2.6]],.12,CIN,0),0,0,D/2-1.5);
  {const b=dirG(p,0,CB,-D/2,[0,0,-1],[0,1,0]);put(b,rb(38.3,9.3,.35,1.2,CSE,.1),0,0,0);put(b,rb(16.1,4.4,.2,.3,MID,.05),0,2.3,.3)}
  return [h,c]};
 {const [h,c]=lid();h.rotation.x=-100*rad;part('lid',h,{off:'closed',zoom:9,n:[0,-.3,1]});k.extra('closed',h,true);
  const [h2]=lid();part('lid2',h2,{x:'closed',zoom:9,n:[-.4,.4,1]});k.extra('closed',h2)}
 return U};
/* ================= PLACES ================= */
{const cs=CASE();const t=TXU('txu'),r=RXU('rxu',scr);
 /* the same parts in the case, under the extra "Parts in the case" */
 const F=G(cs);for(const s of [-1,1]){const c=t.clone(true);c.position.set(s*26.6*S,10.9*S,0);c.rotation.y=-s*Math.PI/2;F.add(c)}{const c=r.clone(true);c.position.set(0,(CB+20.2)*S,11.3*S);c.rotation.x=-Math.PI/2;F.add(c)}k.extra('fill',F);
 /* fur windscreen */
 {base=t;const w=G(t,-3.2,45.6,-7.4);{const b=dirG(w,0,0,0,[0,1,0],[0,0,-1]);put(b,cyl(3.7,2.6,BLK,{seg:40}),-2.1,-.2,0)}const c=G(w,0,8.6,0);const e=new T.Mesh(new T.SphereGeometry(1,40,28),k.mat('#4a4b4d',{roughness:1}));e.scale.set(14.5*S,8.4*S,11*S);c.add(e);const N=7000,im=new T.InstancedMesh(new T.ConeGeometry(.24*S,5.6*S,4),FUR,N),M=new T.Matrix4,Q=new T.Quaternion,U=V(0,1,0);let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,a=i*2.399963,q=Math.sqrt(1-y*y),d=V(Math.cos(a)*q,y,Math.sin(a)*q),p=V(d.x*16.6,d.y*10.4,d.z*13).multiplyScalar(S),n=V(d.x+(rnd()-.5)*.55,d.y+(rnd()-.5)*.55-.05,d.z+(rnd()-.5)*.55).normalize();Q.setFromUnitVectors(U,n);const l=.75+rnd()*.5;M.compose(p,Q,V(1,l,1));im.setMatrixAt(i,M)}c.add(im);part('wind',w,{x:'wind',zoom:4.6,n:[.3,.3,1]});k.extra('wind',w)}
 t.position.set(-97*S,0,0);r.position.set(-42*S,4*S,0);cs.position.set(52*S,0,-6*S)}
};
