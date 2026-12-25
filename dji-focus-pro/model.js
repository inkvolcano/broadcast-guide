/* DJI Focus Pro: grip, motor, LiDAR and hand unit. Sizes from the user manual v1.0 p. 44-46. The front view of every unit comes from DJI's straight product photo.
 Depths are read back in mm from the drawings on p. 6, 7, 8 and 14, which are true parallel views. The battery grip is the BG21 of the DJI RS 4. Units are mm, y up. */
const FOCUSPRO=k=>{
const T=k.T,S=.05,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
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
let base;const LOOK={mport:[.7,.3,-.65],dport:[-.7,.3,.65],uport:[-.7,.3,.65],vents:[-.7,.35,.62],nknob:[-.15,.2,1],clev:[-.2,.35,1],clamp:[.5,.15,1],nmount:[.3,.2,1],lshoe:[-.2,-.35,-1],lknob:[-.3,.1,-1],mring:[.6,.2,1],lafmf:[.75,.35,.6],lfn:[.75,.35,.6],mled:[.75,.3,-.6],mfn:[.75,.3,-.6],mknob:[-.3,.25,1]};
const part=(id,o,p={})=>{const P=o.parent;if(LOOK[id]){P.updateWorldMatrix(true,false);p={...p,n:V(...LOOK[id]).applyQuaternion(P.getWorldQuaternion(new T.Quaternion).conjugate()).toArray()}}if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:LOOK[id]?p.n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};
const root=G(k.scene,0,0,0);base=root;const UX={grip:-150,mot:-30,lid:48,hand:148};
const CUT=q('#0b0c0d',.9),FR=q('#3c3f42',.5,{metalness:.3}),ALU=k.mat('#b9bec1',{metalness:.8,roughness:.3}),BLUE=q('#141b3f',.12,{metalness:.35}),WH=k.mat('#9fa1a1',{roughness:.55}),TRED=k.mat('#cc1f24',{roughness:.4}),PAD=q('#2a2b2d',.95),HB=q('#2f3133',.55),EDGE=q('#44474a',.45,{metalness:.2});
const hp=(o,hs,d,m,b=0)=>{const s=new T.Shape(o.map(a=>new T.Vector2(a[0]*S,a[1]*S)));for(const h of hs)s.holes.push(new T.Path(h.map(a=>new T.Vector2(a[0]*S,a[1]*S))));return k.ext(s,d*S,m,b*S)};
const rc=(x,y,w,h,r,n)=>rrect(w,h,r,n).map(a=>[a[0]+x,a[1]+y]),circ=(x,y,r,n=40)=>arc(x,y,r,0,360,n-1);
const hexs=(p,x,y,z,r)=>{const g=G(p,x,y,z);g.add(ring(r,r*.74,.3,MID));put(g,cyl(r*.74,.2,DARK));put(g,cyl(r*.34,.25,BLK,{seg:6}));return g};
const ringR=(w,h,r,t,d)=>hp(rrect(w,h,r),[rrect(w-2*t,h-2*t,Math.max(.1,r-t))],d,MID);
const hpRing=()=>hp(circ(0,0,10.4),[circ(0,0,7.5)],15,BODY);
const finG=(a,b)=>{const g=dirG(new T.Group,0,0,0,[1,0,0],[0,1,0]);const s=a<-39?[[-a,10.6],[-a+1.6,13],[-b,13],[-b+3.2,9.6],[-b+3.2,7.6],[-b,10.6]]:[[-a,10.6],[-a+1.6,13],[-b,13],[-b+1.8,10.6]];put(g,pl(s,1.5,FR,.1),0,0,-.75);return g.parent};
/* hub: smooth closed line through points */
const smooth=(P,n=5)=>P.flatMap((b,i)=>{const N=P.length,a=P[(i+N-1)%N],c=P[(i+1)%N],d=P[(i+2)%N];return Array.from({length:n},(_,j)=>{const t=j/n;return [0,1].map(x=>.5*(2*b[x]+(c[x]-a[x])*t+(2*a[x]-5*b[x]+4*c[x]-d[x])*t*t+(3*b[x]-a[x]-3*c[x]+d[x])*t**3))})});
const usbc=(p,x,y,z,rot=0,m=BLK)=>{const g=G(p,x,y,z);g.rotation.z=rot;g.add(rb(9.2,3.4,.25,1.65,MET,0));put(g,rb(8.4,2.7,.3,1.3,m,0),0,0,.02);put(g,rb(6.6,.7,.36,.2,DARK,0),0,0,.04);return g};
const wing=(rs,h,m)=>pl(rs,h,m,.8);

/* ================= GRIP ================= z = 0 is the glass of the touchscreen */
{const U=G(root,UX.grip,0,0);U.name='grip';base=U;k.group&&0;
/* BG21 battery grip, the same one as on the RS 4 */
{const g=G(U,0,0,-39.5);g.rotation.y=Math.PI/2;const H=107.8,GZ=16.6;const q0=a=>a.map(([y,x0,x1])=>[y,x0,x1,-GZ,GZ,4]);
 const f=G(g);f.add(solid(q0([[20.3,-35.2,16.7],[23,-35.2,15.8],[29,-35.1,12.2],[35.3,-35.1,11],[H-58,-35.1,10.9],[H-15,-35.1,10.9],[H-9.7,-36,12.6],[H-6.3,-36.4,16.2],[H-2.7,-37.4,18],[H+.2,-38,18.9]]),RUB));
 for(const s of [-1,1])put(f,rb(9.7,H-23,1,.5,BODY,.2),-11,(H-23)/2+20.4,s>0?GZ-.8:-GZ-.2);{const u=dirG(f,-9.3,19.6,0,[0,1,0],[0,0,1]);u.add(rb(50,32,1.4,9,BLK,0))}part('grip',f,{zoom:16,n:[-1,0,.4]});
 const b=G(g);b.add(solid([[0,-34.8,16.2,-GZ+.6,GZ-.6,4],[2,-35.4,16.9,-GZ-.1,GZ+.1,4],[10,-35.4,16.9,-GZ-.1,GZ+.1,4],[19.9,-35.4,16.9,-GZ-.1,GZ+.1,4]],BODY));
 {const u=dirG(b,0,0,0,[0,-1,0]);u.add(ring(8,3.4,.4,MET));u.add(cyl(3.3,.3,BLK))}
 const l=Lz(b,-14.2,12.1,-GZ);for(let i=0;i<4;i++)put(l,rb(2.2,4,.35,1,GRN,.1),-5.2+i*3.47,0,.05);part('leds',l,{zoom:8});
 const c=Lz(b,-1.7,12.4,-GZ);c.add(rb(8.6,8.5,.5,1.6,BLK,.1));const cc=G(c);put(cc,rb(7.2,7.1,1.1,1.3,MID,.3));part('batbtn',cc,{press:.02,zoom:8});
 const u=dirG(b,16.6,12.2,0,[1,0,0]);u.add(rb(19.5,12,.8,2,DARK,.3));put(u,rb(2,8,.6,.8,BLK,.1),8.2,0,.7);{const o=G(u,-.6,0,.86);put(o,box(6,.4,.1,LIGHT));put(o,cyl(.8,.1,LIGHT),-3,0,0);const a=pl([[0,.8],[1.6,0],[0,-.8]],.1,LIGHT,0);put(o,a,2.6,0,0);for(const s of [1,-1]){const e=box(2,.35,.1,LIGHT);e.rotation.z=s*.75;put(o,e,-.4+(s<0?1:0),s*.75,0);put(o,s>0?cyl(.55,.1,LIGHT):box(1,1,.1,LIGHT),1.1+(s<0?.8:0),s*1.5,0)}}part('gchg',u,{zoom:8})}
/* head */
{const g=G(U);
 /* screen housing with the chin */
 const c=[[-20.6,120],[-19.6,113.5],[-17,107.6],[-12.6,101.6],[-8.6,98.4],[-4,97.5],[7,97.5],[11,98.6],[14,101.6],[17.2,107.6],[19.6,113.5],[20.2,120],[20.4,156],...arc(14.4,155.6,6,0,90,8),...arc(-14.6,155.6,6,90,180,8)];
 const P=G(g,0,0,-9);P.add(pl(c,8.2,BODY,1.6));
 {const c2=c.map(([x,y])=>[x*.97,y<112?y+(112-y)*.28:y]);put(g,pl(c2,9.4,BODY,.6),0,0,-18)}
 /* middle body */
 g.add(solid([[106.5,-17,17,-56,-9,4],[109,-17.8,17.8,-58,-9,4],[113,-19.4,19.4,-60,-9,5],[117,-20.4,20.3,-60.5,-9,5],[121.5,-20.4,20.3,-60.5,-9,5]],BODY,64,3));
 g.add(solid([[121.4,-20.4,20.3,-47,-9,7],[134,-20.4,20.3,-45,-9,7],[146,-20.4,20.3,-45,-9,7]],BODY,48,3));
 g.add(solid([[145.6,-20.4,20.3,-60,-9,5],[150,-20.4,20.3,-66,-9,5],[157,-20.4,20.3,-68,-9,6],[160.6,-19.6,19.6,-67.4,-9,6],[161.6,-18.4,18.4,-66.4,-9,6]],BODY,64,3));
 /* frame beside the front dial */
 for(const s of [-1,1])put(g,rb(3.4,26,14,1.2,BODY,.5),s*18.7,133.6,-58);
 /* touchscreen */
 const s=G(g,.25,143,-.9);put(s,rb(37.6,37.3,.9,4.4,BLK,.3));const d=k.screen(33.1*S,31.4*S,700,(c,w,h,st)=>FP_UI.grip(c,w,h,st));put(s,d,0,.9,1);part('screen',s,{zoom:9});
 const mk=(id,x,y,r0,r,m,h)=>{const b=G(g,x,y,-.8);b.add(ring(r0,r+.5,1.5,EDGE));b.add(ring(r0-.8,r+.4,1.7,BODY));b.add(cyl(r+.5,.3,BLK));const c=G(b,0,0,.2);c.add(cyl(r,h,m,{bevel:.4}));part(id,c,{press:.03,zoom:7});return c};
 put(mk('mbtn',-10.9,115.3,6.5,4.1,MID,1.9),txt('M',3.8),0,0,1.95);mk('cam',8.9,115,8.4,5,TRED,3);
 /* right side: cover of the camera port and the power button */
 {const r=dirG(g,20.3,0,0,[1,0,0],[0,1,0]);const c=G(r,9.5,145.5,0);c.add(rb(5.2,24.5,1.1,2.5,MID,.3));{const t=txt('RSS /',2.3);t.rotation.z=-Math.PI/2;put(c,t,0,2.2,1.12)}{const i=G(c,0,-5.6,1.12);put(i,box(2,2.8,.1,WHITE));put(i,box(.5,1.2,.1,WHITE),1.2,0,0);put(i,cyl(.7,.12,MID),0,0,.02)}put(c,rb(2.4,2.6,1.6,.4,DARK,.2),0,-13,0);part('rss',c,{zoom:7});
  const b=G(r,9.7,121.8,0);b.add(ring(5,4.2,.6,DARK));const e=G(b);e.add(cyl(4.1,1.1,MID,{bevel:.3}));put(e,ring(2,1.65,.12,WHITE),0,0,1.1);put(e,box(1.2,1.5,.14,MID),0,1.8,1.1);put(e,box(.36,2,.14,WHITE),0,1.5,1.13);part('gpow',e,{press:.02,zoom:7});hexs(r,10.4,157.4,0,2.6)}
 {const l=dirG(g,-20.4,0,0,[-1,0,0],[0,1,0]);hexs(l,-10.4,157.4,0,2.6);{const n=G(l,-34,0,.1);padlock(n,-9,121,false,3);padlock(n,9,117,true,3);for(const [x,y] of arc(0,133,15.5,238,296,16))put(n,cyl(.24,.12,WHITE,{seg:6}),x,y,0)}{const t=txt('FOCUS/ZOOM',2);t.rotation.z=.12;put(l,t,-43.5,114.6,.12)}}
 /* cover of the LiDAR and motor ports */
 {const f=dirG(g,0,156,-67.6,[0,0,-1],[0,1,0]);f.add(rb(33,12.6,2,3,BODY,.6));const c=G(f,0,0,1.8);c.add(rb(30.4,10.4,1.4,2.4,MID,.5));put(c,rb(11,1.6,1.2,.6,MID,.3),0,-5.8,0);put(c,box(.35,8,.12,LIGHT),0,.2,1.42);part('gcov',c,{zoom:8});
  /* local x runs to the left side of the grip */
  const a=G(c,-7.8,0,1.42);a.add(cyl(.01,.01,LIGHT));put(a,rb(7.4,3.2,.12,.5,LIGHT,0),0,1.8,0);put(a,cyl(1,.16,MID),-2.2,1.8,0);put(a,rb(1.2,2.4,.16,.3,MID,0),.2,1.8,0);put(a,rb(2.4,2.4,.16,.3,MID,0),2.2,1.8,0);put(a,txt('LiDAR',2.3),0,-2.1,0);part('plid',a,{zoom:6});
  const b=G(c,7.8,0,1.42);put(b,ring(1.6,1.2,.12,LIGHT),.4,2.2,0);put(b,pl([[-1.8,0],[-2,3.2],[-1,1.6]],.12,LIGHT,0));put(b,pl([[-1.2,.2],[1.2,.2],[1,1.4],[-.4,1.6]],.12,LIGHT,0));put(b,txt('MOTOR',2.3),0,-2.1,0);part('pmot',b,{zoom:6})}
 /* lens rings and front dial */
 {const D=dirG(g,0,122.6,-57.6,[0,1,0],[0,0,-1]);D.add(cyl(14.8,2,BODY,{seg:72}));put(D,cyl(14.3,2,MID,{seg:72}),0,0,2);put(D,cyl(13.9,2.4,BODY,{seg:72}),0,0,4);put(D,cyl(13.8,2.2,MID,{seg:72}),0,0,18.3);put(D,cyl(14.4,2.8,BODY,{seg:72,top:15.6}),0,0,20.5);
  const w=G(D,0,0,6.6);w.add(knurl(13.9,11.4,88,KN,{w:.55,d:.8,gap:.5}));for(let i=1;i<8;i++)put(w,ring(14.4,13.8,.22,BLK),0,0,i*1.4);put(w,cyl(14,.9,RED,{seg:72}),0,0,11.4);part('dial',w,{zoom:8,n:[0,.6,.2]})}
 /* trigger */
 g.add(solid([[106,-12,12,-61,-40,4],[110,-15,15,-66,-40,4],[116,-16.2,16.2,-68.6,-40,3],[122.8,-15,15,-71.6,-40,2.4]],BODY,48,3));
 {const t=dirG(g,0,115.4,-66.6,[0,-.18,-1],[0,1,0]);t.add(rb(15.4,15.4,5.4,2,MID,.9));put(t,rb(7,1.2,.3,.5,BLK,.1),0,-4.4,5.4);part('trig',t,{press:.03,zoom:7})}
 /* top: 1/4"-20 plate and cold shoe */
 {const t=dirG(g,0,161.6,0,[0,1,0],[0,0,-1]);const p=G(t,0,29.5,0);p.add(rb(24,24,.7,2.4,FR,.3));p.add(ring(3.9,3.1,.9,MET));put(p,cyl(3.1,.75,BLK));for(let i=0;i<4;i++){const a=i*Math.PI/2;put(p,cyl(1.7,.76,BLK),Math.cos(a)*7.8,Math.sin(a)*7.8,0)}part('h14',p,{zoom:8});
  const c=G(t,0,56,-1.6);put(c,rb(19,20,.6,1,CUT,.1),0,0,.2);for(const s of [-1,1]){put(c,rb(5.6,20,1.6,.8,FR,.3),s*9.4,0,1);put(c,rb(2.6,20,1.2,.4,BODY,.2),s*10.9,0,0)}part('shoe',c,{zoom:8})}
 /* NATO port on the left side */
 {const a=dirG(g,-20.2,152.2,-45.5,[-1,0,0],[0,1,0]);const oct=[[5.4,13.2],[-5.4,13.2],[-9.6,8.4],[-9.6,-8.4],[-5.4,-13.2],[5.4,-13.2],[9.6,-8.4],[9.6,8.4]];put(a,rb(14,15,5,1.5,BODY,.4),0,0,-1);a.add(pl(oct.map(([x,y])=>[x*.84,y*.9]),5,BODY,.3));put(a,pl(oct,3.8,MID,.7),0,0,4.9);for(const y of [-9.8,9.8]){put(a,cyl(2.2,.3,MET),0,y,8.6);put(a,cyl(1.6,.32,BLK),0,y,8.62)}for(const s of [-1,1])put(a,rb(3.4,6.6,1,.4,BLK,.2),s*8.3,0,7.8);part('nato',a,{zoom:8})}
 /* locking lever and safety button */
 {const v=dirG(g,-20.4,128.4,-23.4,[-1,0,0],[0,1,0]);v.add(cyl(8,1.2,BODY));v.add(ring(5.4,4,3.4,DARK));const w=G(v,0,0,1);w.add(cyl(4.2,3.4,BODY));const h=G(w);h.rotation.z=118*rad;put(h,rb(13,6.2,3.6,1.3,SIL,.7),10.6,0,2.6);for(let i=0;i<5;i++){const e=box(.6,5,.3,MET2);e.rotation.z=-.5;put(h,e,7.6+i*1.7,0,6.2)}const sb=G(v);put(sb,cyl(3,5.6,ALU,{bevel:.4}),0,0,3.6);part('safebtn',sb,{press:.02,zoom:7});part('gripl',w,{zoom:7})}
 part('head',g,{zoom:12,n:[-.3,.2,1]})}
/* NATO adapter mount on the right side */
{const g=G(U);put(g,rb(10,11,14,2,BODY,.5),24,155,-55);
 put(g,pl([[25,162.4],[36.5,162.4],[39.6,158.8],[39.6,136.6],[46.4,127.6],[46.4,118],[42.6,118],[42.6,127.8],[33.4,136],[25,140]],33,BODY,.8),0,0,-61);
 {const sc=dirG(g,31.4,162.5,-45,[0,1,0],[0,0,-1]);put(sc,rb(8,18,.4,1,DARK,.1));for(const y of [-5.6,5.6])hexs(sc,0,y,.3,2.3)}
 /* the round plate */
 {const p=dirG(g,42.6,0,0,[1,0,0],[0,1,0]);const pts=[[27,128.6],[62,128.6],[62.8,125],[62.8,109.4],...arc(44.5,109.4,18.3,0,-180,24),[26.2,125]];p.add(pl(pts,3.8,BODY,.6));for(const [x,y] of [[56,120],[56,100]])put(dirG(g,42.5,y,-x,[-1,0,0],[0,1,0]),cyl(1.1,.12,BLK))}
 part('nmount',g,{zoom:10,n:[.6,.1,1]});
 /* knob with three wings */
 {const n=dirG(U,42.4,109.4,-44.5,[-1,0,0],[0,1,0]);const star=smooth([0,1,2,3].flatMap(i=>{const a=i*90-20,p=(r,d)=>[Math.cos((a+d)*rad)*r,Math.sin((a+d)*rad)*r];return i%1?[]:[p(17.6,-9),p(17.6,9),p(8.4,45)]}),6);n.add(cyl(6,2,BLK));const w=G(n);put(w,pl(star,8.4,BODY,1.2),0,0,1.8);put(w,cyl(6.4,1.2,MID,{bevel:.3}),0,0,10);put(w,ring(3.2,2.4,.3,MET),0,0,11.1);put(w,cyl(1.6,.32,BLK,{seg:6}),0,0,11.1);part('nknob',w,{zoom:8})}
 /* toothed disc and rail clamp */
 {const c=dirG(U,46.8,109.4,-44.5,[1,0,0],[0,1,0]);c.add(cyl(15.4,1.8,MET2,{seg:64}));put(c,knurl(15.6,2.6,60,MET2,{w:.7,d:1,gap:.2}),0,0,1.4);put(c,cyl(16,3.4,BODY,{seg:64}),0,0,4);
  /* the clamp: a C around the rail, open to +x */
  const b=G(c,0,0,7);b.add(pl([[-17,-10],[-12,-15.4],[12,-15.4],[17,-10],[17,10],[12,15.4],[-12,15.4],[-17,10]],4.6,BODY,.6));for(const s of [-1,1]){const j=pl([[s*8.4,4.4],[s*17,4.4],[s*17,12.4],[s*15.6,13.6],[s*11.4,13.6],[s*9.4,11.4],[s*11.6,8.6]].map(a=>a),30.8,BODY,0);const h=G(b);h.rotation.x=Math.PI/2;put(h,j,0,0,-15.4)}put(b,rb(16,29,.4,1,DARK,.1),0,0,4.6);part('clamp',c,{zoom:8,n:[.3,.3,1]});
  const l=dirG(U,52,122.6,-43,[-1,0,0],[0,1,0]);const h=G(l,0,0,-4);put(h,cyl(4.6,7,MID,{bevel:.4}));put(h,ring(2.4,1.8,.3,MET),0,0,7);put(h,cyl(1.7,.2,BLK,{seg:6}),0,0,7);put(h,pl([[-3,2],[3,2],[3.2,8],[4.6,14],[5.6,20],[5.4,26],[3.8,28],[-1.6,28],[-3.4,26],[-3,20],[-3.6,12]],4,MID,.8),0,0,2.4);part('clev',l,{zoom:7})}}
/* rod adapter slide rail, supplied in the box */
{const R=G(U,70,0,-44.5);const Q=base;base=R;const r=G(R);
 const rail=[[-8.6,-1.2],[-8.6,1.2],[-6,3.4],[-6,4.6],[6,4.6],[6,3.4],[8.6,1.2],[8.6,-1.2]];const p=dirG(r,0,0,0,[0,1,0],[1,0,0]);put(p,pl(rail,68,BODY,.2),0,0,84);put(p,box(2.4,.8,66,CUT),0,-1.1,85);
 {const t=dirG(r,-1,152,0,[0,1,0]);t.add(cyl(2.4,1.6,MET));t.add(cyl(1,1.7,BLK,{seg:6}))}
 for(const y of [124,91.5]){const s=dirG(r,4.6,y,0,[1,0,0]);s.add(cyl(4,1,MID));put(s,cyl(3,5,MET2),0,0,1)}
 /* 15 mm rod ring; the rod runs along z */
 const c=G(r,-7,72,-11);const o=[...arc(0,0,11.7,-68,248,60)],w=T.Path,out=[[2,-24.5],[8.4,-24.5],[8.4,-10],...arc(0,0,11.7,-44,62,16),[11.6,13],[-2,13],...arc(0,0,11.7,120,232,16),[-6.4,-24.5],[-.8,-24.5],[-.8,-7.45],...arc(0,0,7.5,264,-84,50).slice(1,-1),[.8,-7.45],[.8,-24.5]];
 c.add(k.ext(k.shape(out.map(a=>[a[0]*S,a[1]*S])),22*S,BODY,0));
 {const s=dirG(c,-6.4,-17.5,11,[-1,0,0]);s.add(cyl(3,3,DARK));put(s,rb(5,20,2.6,1.4,ALU,.6),0,-7,2.6)}
 part('rail',r,{zoom:10,n:[-.3,0,1]});k.extra('norail',R,true);base=Q}
}

/* ================= MOTOR ================= the cap is at z = 0, the wing screw stands on y = 0 */
{const U=G(root,UX.mot,0,0);U.name='mot';base=U;const A=G(U,0,61.8,0);A.rotation.z=-5.6*rad;const g=G(A);
 /* body in its own frame: the long handle is upright */
 const gx=-15.2,gy=26.3,ca=Math.cos(5.6*rad),sa=Math.sin(5.6*rad),toF=(x,y)=>[x*ca-y*sa,x*sa+y*ca];
 const [cx,cy]=toF(gx,gy);const F=a=>toF(...a);
 /* outline read from the straight photo */
 const lobe=[];for(let a=36;a<=212;a+=8)lobe.push([gx+Math.cos(a*rad)*11.3,gy+Math.sin(a*rad)*11.3]);
 const o=[...[[16.3,-25],[17.6,-8],[18.6,3],[16.6,11.4],[12.6,17.4]],...lobe,[-16.4,8],[-15.6,0],[-15.4,-30.6],[-14.2,-34.4],[-11,-38.6],[-1.6,-45.6],[1.6,-47.1],[4.6,-47.7],[9.4,-47.4],[12.2,-45.6],[13.6,-42.4],[14.9,-34]].map(F);
 const ins=(P,d)=>{const c=[P.reduce((s,a)=>s+a[0],0)/P.length,P.reduce((s,a)=>s+a[1],0)/P.length];return P.map((p,i)=>{const a=P[(i+P.length-1)%P.length],b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [p[0]-(b[1]-a[1])/l*d,p[1]+(b[0]-a[0])/l*d]})};
 g.add(skin([ins(o,2.4).map(p=>[...p,-13]),o.map(p=>[...p,-15.4]),o.map(p=>[...p,-19.4])].reverse(),BODY));
 /* rear shell, with the opening for the gear */
 const low=[...[[16.3,-25],[17.6,-8],[18.6,3],[16.6,11.4],[12.6,17.4],[4,21.6]],[-13,14],[-16.4,8],[-15.6,0],[-15.4,-30.6],[-14.2,-34.4],[-11,-38.6],[-1.6,-45.6],[1.6,-47.1],[4.6,-47.7],[9.4,-47.4],[12.2,-45.6],[13.6,-42.4],[14.9,-34]].map(F);
 const cut=low.map(p=>p[1]<-14.5&&p[0]>12?[p[0]-3.6,p[1]]:p);cut.splice(1,0,[14.9,-14.5],[18.4,-14.4]);
 g.add(skin([cut.map(p=>[...p,-19.2]),cut.map(p=>[...p,-27]) ].reverse(),BODY));g.add(skin([cut.map(p=>[...p,-27]),cut.map(p=>[...p,-32]),ins(cut,1.6).map(p=>[...p,-33])].reverse(),BODY));put(g,pl(ins(cut,2.2).map(([x,y])=>[x,y]),2.6,BODY,.4),0,0,-29);
 /* motor cap */
 put(g,cyl(16.1,13.6,BODY,{seg:96}),0,0,-14);put(g,cyl(16.1,.8,EDGE,{seg:96,top:15.3}),0,0,-.8);put(g,cyl(15.2,.2,BODY,{seg:96}),0,0,-.1);put(g,ring(4,3.3,.25,BLK),0,0,0);
 /* handle with the lights and the button */
 {const h=[[20.6,-14.6],[21.8,-13.2],[21.8,38.4],[20.8,39.8],[17,40.1],[16,39],[12.6,15.5],[8,6],[12,0],[17,-14.6]];put(g,pl(h,11.4,BODY,.5),0,0,-26);put(g,pl([[20,-14.4],[20.8,-14.4],[19.2,-16.6],[16,-16.6],[16,-14.4]],9.4,BODY,.3),0,0,-25);
  const s=dirG(g,21.9,0,-20.3,[1,0,0],[0,1,0]);put(s,rb(9.6,27,.35,1.6,DARK,.1),0,2.6,0);
  const l=G(s);for(const [i,t] of ['F','I','Z'].entries()){const y=6.9+[4.3,0,-4.3][i];put(l,rb(1.9,1.2,.3,.3,i?LIGHT:GRN,.05),1,y,.3);put(l,txt(t,2),-2.1,y,.36)}part('mled',l,{zoom:6});
  const b=G(s,0,-4.8,0);b.add(ring(4,3.1,.7,EDGE));const e=G(b);e.add(cyl(3,.9,MID));put(e,ring(1.8,1.4,.15,LIGHT),0,0,.9);part('mfn',e,{press:.02,zoom:6})}
 /* two USB-C ports behind the lower edge */
 {const p=dirG(g,15.9,-30.4,-26,[1,0,0],[0,1,0]);const f=G(p);const o1=rc(0,0,13.4,28.6,2.4),pk=[rc(0,7,6.6,12,1.6),rc(0,-7,6.6,12,1.6)];put(f,hp(o1,pk,2.4,BODY,.3));put(f,rb(12,27,.2,2,CUT,0),0,0,-1.4);for(const y of [7,-7])usbc(f,0,y,-1.1,Math.PI/2);part('mport',p,{zoom:6})}
 /* gear: 30 teeth, module 0.8 */
 {const r=G(g,cx,cy,-25.8);const m=.8,z=30,P=[];for(let i=0;i<z;i++)for(const [d,R] of [[-.5,11],[-.29,11.1],[-.13,12.8],[.13,12.8],[.29,11.1]]){const a=(i+d)/z*2*Math.PI;P.push([Math.cos(a)*R,Math.sin(a)*R])}r.add(pl(P,7.4,MID,0));put(r,ring(11.5,10,.6,FR),0,0,7.5);r.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.flatShading=true}});part('gear',r,{zoom:7,n:[-.4,1,.6]})}
 part('motor',g,{zoom:10,n:[.45,.1,1]});
 /* rod clamp */
 {const c=G(U,-25.1,23.2,-33);const out=[...arc(0,0,10.4,40,300,40),[4,-10.6],[18,-10.6],[18,-5.4],[1,-7.45],...arc(0,0,7.5,277,60,40),[8.6,9.6]];
  const sh=k.shape([...arc(0,0,10.4,64,262,40),[0,-10.5],[19.4,-10.5],[19.4,-5.2],[9,-5.6],...arc(0,0,7.5,322,0,8),...arc(0,0,7.5,0,0,1)].map(a=>[a[0]*S,a[1]*S]));
  c.add(hpRing(c));
  put(c,pl([[-1,-10.4],[19.4,-10.4],[19.4,-5.2],[8,-5],[4,-7.6]],15,BODY,.2));put(c,pl([[6,6],[11.6,8.6],[11.6,-2.6],[8.6,-2.4]],15,BODY,.2));
  const s=dirG(c,10.3,-10.4,7.5,[0,-1,0],[0,0,1]);s.add(cyl(6.6,1.6,MID));const w=G(s,0,0,1.6);w.add(cyl(5.4,11.2,ALU,{bevel:.5}));put(w,ring(5.8,5.2,2,MET2),0,0,1);put(w,rb(16,4.6,8.4,1.6,ALU,.8),10.5,0,2.4);put(w,rb(3,6.6,8.4,1.4,ALU,.8),18.4,0,2.4);part('mknob',w,{zoom:6,n:[.2,1,-.2]});part('rodc',c,{zoom:8,n:[-.4,.1,1]})}
}

/* ================= LIDAR ================= the front is at z = 0, the shoe stands on y = 0 */
{const U=G(root,UX.lid,0,36);U.name='lid';base=U;const g=G(U,0,42.4,0);const O=(w,h,r,z)=>rrect(w,h,r,7).map(([x,y])=>[x,y,z]);
 g.add(skin([O(64,20.6,5,.05),O(66,22.8,5.6,-.3),O(67.6,24.4,6.2,-1.6),O(68,24.7,6.4,-3),O(68,24.7,6.4,-6.9)].reverse(),BODY));g.add(skin([O(66.8,24,6.2,-6.8),O(66.8,24,6.2,-7.3)].reverse(),BLK,false));
 g.add(skin([O(68,24.7,6.4,-7.2),O(68,24.7,6.4,-53),O(66.6,23.2,5.8,-55.4),O(63,19.6,4.6,-57)].reverse(),BODY));
 /* seam between the halves */
 for(const s of [-1,1])put(g,box(.12,.3,s>0?46:18,BLK),s*34,-3.6,s>0?-30:-17);
 /* camera */
 {const c=G(g,-18,0,0);const rr=[];const w=(a,b,n,z)=>Array.from({length:56},(_,i)=>{const t=i/56*2*Math.PI;return [pw(Math.cos(t),n)*a,pw(Math.sin(t),n)*b,z]});c.add(skin([w(12.2,10.6,2.6,.1),w(11,9.9,2.4,.5),w(9,8.8,2,.7)].reverse(),HB));c.add(ring(8.4,7.7,1,BLK));put(c,ring(7.9,7.4,1.2,RED));put(c,cyl(7.5,.9,BLK));put(c,ring(7.1,5.4,1.1,DARK));put(c,ring(5.2,3.9,1,MID));put(c,ring(3.7,2.6,.95,DARK));put(c,cyl(2.4,.96,LENS));put(c,cyl(7.2,1.25,k.mat('#1b2226',{roughness:.05,transparent:true,opacity:.25})));part('vcam',c,{zoom:7})}
 {const c=G(g,0,0,0);const w1=[[4.3,-10.35],[4.3,10.35],...arc(.2,6.2,4.1,90,180,8),...arc(.2,-6.2,4.1,180,270,8)],w0=[...arc(26.1,6.2,4.1,0,90,8),[6.1,10.35],[4.9,9.2],[4.9,-9.2],[6.1,-10.35],...arc(26.1,-6.2,4.1,270,360,8)];put(c,pl(w1,.35,BLUE,.1),0,0,0);put(c,pl(w0,.35,BLUE,.1));part('lcam',c,{zoom:7})}
 /* left side seen from the front: vents, update port, data port */
 {const s=dirG(g,-34,0,0,[-1,0,0],[0,1,0]);const v=G(s);for(let i=0;i<6;i++){const x=-48.6+i*5.9;put(v,rb(3.3,9.4,.2,1.5,CUT,0),x,4.4,.02);put(v,ringR(3.9,10,1.7,.5,.3),x,4.4,0)}part('vents',v,{zoom:7});
  for(const [id,x] of [['uport',-48.4],['dport',-35]]){const p=G(s,x,-4.3,0);p.add(ringR(12.6,6.8,3.2,1.2,.5));put(p,rb(10.6,4.8,.12,2.2,CUT,0));usbc(p,0,0,.02);part(id,p,{zoom:6})}
  hexs(s,-11,.2,.05,2.6)}
 /* right side: Fn and AF/MF */
 {const s=dirG(g,34,0,0,[1,0,0],[0,1,0]);const f=rb(30.4,9.8,.5,4,FR,.2);put(s,f,35.6,-3.6,0);for(const [id,x,t] of [['lfn',27.6,'Fn'],['lafmf',43.4,'AF/MF']]){const b=G(s,x,-3.6,.4);b.add(rb(9,6.2,.3,1.6,BLK,.1));const e=G(b);e.add(rb(8.2,5.4,1.3,1.3,MID,.4));part(id,e,{press:.02,zoom:6});put(s,txt(t,1.9),x,3.2,.1)}hexs(s,10.4,.9,.05,2.6)}
 /* rear plate and the lights */
 {const r=dirG(g,0,0,-57,[0,0,-1],[0,1,0]);const L=[[-29.4,8.6],[29.4,8.6],[30,8],[30,-9],[29.4,-9.6],[23,-9.6],[21.6,-8.6],[20.6,-1.6],[19,-.4],[-29.4,-.4],[-30,.2],[-30,8]];put(r,pl(L.map(([x,y])=>[x,y]),.4,FR,.2));
  const l=G(r,-14.6,-5,0);l.add(rb(28.6,8,.4,1.8,DARK,.2));for(const [i,t] of ['C1','C2','C3'].entries()){put(l,txt(t,1.8),-10+i*10,1.9,.45);put(l,rb(5,1.8,.3,.8,i?LIGHT:GRN,.1),-10+i*10,-1.6,.35)}part('lled',l,{zoom:6});hexs(r,8.6,-6,.05,2.4)}
 /* cooling fins */
 {const f=G(g);put(f,rb(57,1,34,1,CUT,.1),2.6,11.4,-56);for(let i=0;i<17;i++){const x=-24+i*3.2;for(const [a,b] of [[-22.6,-37.4],[-40.6,-54.6]])put(f,finG(a,b),x,0,0)}part('fins',f,{zoom:8,n:[0,1,-.2]})}
 part('lbody',g,{zoom:10,n:[-.4,.2,1]});
 /* bracket: two arms down to the shoe */
 {const b=G(U);put(b,rb(27.6,2.2,24,2,FR,.3),-.5,30.6,-50);for(const s of [-1,1]){const p=dirG(b,s*8.3-1.55*1,0,0,[1,0,0],[0,1,0]);put(p,pl([[27.6,30.4],[46.4,30.4],[78.4,11.4],[100.6,11.4],[100.6,18],[78.6,18],[56.6,30.4]],3.1,FR,.3))}
  const c=dirG(b,0,11.2,-88,[0,1,0],[0,0,-1]);c.add(pl([[-9.8,-11],[9.8,-11],[9.8,7],[5.6,12.6],[-5.6,12.6],[-9.8,7]],7,FR,.5));put(c,cyl(8.6,1.8,MID,{bevel:.3}),0,0,7);put(c,box(13,1.6,.3,BLK),0,0,8.7);part('larm',b,{zoom:8,n:[.4,.3,-1]});
  const s=dirG(U,0,0,-88,[0,1,0],[0,0,-1]);const pt=G(s);put(pt,rb(17.7,17.7,1.8,.6,MET2,.3));put(pt,cyl(5,2,MET2),0,0,1.8);put(pt,cyl(3,3,MET2),0,0,9);part('lshoe',pt,{zoom:6,n:[.4,.1,.9]});
  const kn=G(s,0,0,3.2);kn.add(cyl(11.4,.9,MID,{seg:64,top:12}));put(kn,knurl(12,5,56,MID,{w:.75,d:1,gap:.2}),0,0,.9);put(kn,cyl(12,1,MID,{seg:64,top:10.6}),0,0,5.9);{const h=dirG(kn,0,-12.5,3.4,[0,-1,0],[1,0,0]);h.add(cyl(2,.2,BLK))}part('lknob',kn,{zoom:7})}
}

/* ================= HAND UNIT ================= z = 0 is the front around the screen */
{const U=G(root,UX.hand,0,0);U.name='hand';base=U;const g=G(U);
 const SEC=smooth([[-38.4,0],[-35.6,3.9],[-30,4.7],[-20,4.5],[-14,3.1],[-9.4,.7],[-5,0],[4,0],[20,0],[36,0],[40,-1.2],[41.5,-4.4],[41.5,-12],[41.5,-20.6],[40,-24],[36,-25],[20,-25],[8,-25.2],[0,-26],[-4.6,-29],[-8.4,-34],[-12,-39.6],[-17,-42.4],[-27,-42.5],[-34,-40],[-37.6,-34],[-39,-24],[-39.2,-8]],4);
 const lim=(y,T0,r,X)=>{const d=Math.max(0,y-(T0-r));return X-(r-Math.sqrt(Math.max(0,r*r-d*d)))};
 const lev=(y,e=0,cut=0)=>SEC.map(([x,z])=>{let X=x>0?Math.min(x,lim(y,124.6,8,41.5),lim(125.6-y,124.6,9,41.5)):Math.max(x,-lim(y,124.6,4,39.2),-lim(125.6-y,124.6,6,39.2));let Z=z;if(cut&&x<-9&&z>.3)Z=Math.max(z-cut,0);if(e){const cxx=x<-8?-22:18,czz=x<-8?-19:-12;X-=Math.sign(X-cxx)*Math.min(e,Math.abs(X-cxx));Z-=Math.sign(Z-czz)*Math.min(e,Math.abs(Z-czz))}return [X,y,Z]});
 g.add(skin([lev(1,1.6,1.8),lev(1.8,.6,1.8),lev(3.4,0,1.8),lev(6,0,1.8),lev(10,0,1.8),lev(30,0,1.8),lev(60,0,1.8),lev(83,0,1.8),lev(86,0,1),lev(88,0,0),lev(100),lev(116),lev(119),lev(121.4),lev(123.4,.4),lev(124.3,1),lev(124.6,2)],HB));
 /* grip surface */
 {const lo=8.2,hi=83.2;
  /* front part and rear part */
  const i0=SEC.findIndex(([x,z])=>x>-11.4&&z>0),fr=SEC.slice(0,i0),bk=SEC.slice(SEC.findIndex(([x,z])=>z<-31),SEC.length);const all=[...bk,...fr];const pts=all;const G0=[],ix=[],Y=[lo,lo+1,30,60,hi-1,hi],n=pts.length;Y.forEach((y,r)=>pts.forEach(([x,z],i)=>{const e=(r==0||r==5||i==0||i==n-1)?-.2:.45,dx=x+23,dz=z+19,l=Math.hypot(dx,dz);G0.push(x+dx/l*e,y,(z>.3?Math.max(z-1.8,0):z)+dz/l*e)}));for(let r=0;r<5;r++)for(let i=0;i<n-1;i++){const a=r*n+i,b=a+n;ix.push(a,b,a+1,a+1,b,b+1)}put(g,surf(G0,ix,PAD),0,0,0)}
 /* pod with the zoom stick */
 {const p=G(g,-26,105.6,4.35);put(p,rb(24.4,37.4,.7,5,EDGE,.4),-.2,0,-.2);const z=G(p,.4,0,.4);z.add(rb(15,25,.5,4,BLK,.2));put(z,rb(12.6,22.6,.35,3,DARK,.1),0,0,.25);put(z,rb(9.6,20.4,.2,2,BLK,0),.6,0,.5);const s=G(z,.4,0,0);put(s,rb(8.2,17.6,3.4,1.6,KN,.8),0,0,.2);for(let i=-4;i<5;i++)put(s,rb(7.8,.95,1.1,.3,MID,.2),0,i*1.95,3.2);part('zoom',s,{zoom:7})}
 /* screen panel */
 {const s=G(g,16.8,112,0);s.add(rb(38.2,16.2,.7,3.4,BLK,.2));const d=k.screen(26.6*S,11*S,560,(c,w,h,st)=>FP_UI.hand(c,w,h,st));put(s,d,-1.6,-.2,.75);part('hscr',s,{zoom:8});
  const l=G(g,38.6,113.8,0);put(l,rb(3.6,1.5,.35,.5,GRN,.1));part('hled',l,{zoom:6})}
 {const o=ringR(48,34,5,.4,.35);put(g,o,16.6,107,-.1)}
 {const r=G(g,3.9,92.9,0);r.add(ring(9.9,8.2,2.2,EDGE));r.add(cyl(8.2,.5,BLK));for(let i=0;i<4;i++){const a=45+i*90;put(r,pl([...arc(0,0,8,a-32,a+32,10),...arc(0,0,6.6,a+32,a-32,10)],1.8,MID,.2),0,0,.3)}const b=G(r,0,0,.4);b.add(cyl(6.1,2.2,TRED,{bevel:.5}));put(b,txt('REC',2.7,{color:'#fff'}),0,0,2.25);part('rec',b,{press:.03,zoom:7})}
 for(const [id,x,t] of [['hm',19.6,'M'],['hab',32.3,'A/B']]){const r=G(g,x,96.7,0);r.add(ring(4.6,3.9,1,DARK));const b=G(r);b.add(cyl(3.8,1.6,MID,{bevel:.4}));put(b,txt(t,2.3),0,0,1.65);part(id,b,{press:.02,zoom:6})}put(g,rb(1.3,5.6,1.4,.6,BLK,.3),26,96.7,0);
 /* iris slider and marking strip */
 {put(g,ringR(32.2,71.4,4.4,.4,.35),18.4,45,-.1);const t=G(g,10.9,43.8,0);t.add(rb(10.2,64,.25,2.4,DARK,.1));put(t,rb(2,54,.3,.4,BLK,0),0,-4.4,.1);
  const s=G(g,10.9,67.4,-.7);put(s,rb(9.4,17.6,2.6,1.6,KN,.7));for(let i=0;i<6;i++){const y=[7,5,2.8,-3.6,-5.4,-7][i];put(s,rb(7.6,1.1,1.6+Math.abs(y)*.16,.4,MID,.3),-.3,y,2.4)}put(s,rb(12,3.6,3.2,.8,MID,.4),1.6,0,2);put(s,rb(3,.9,.3,.3,WH,.1),5.4,0,5.1);part('iris',s,{zoom:7});
  const m=G(g,25.4,44.4,0);m.add(rb(9.8,64,.5,1.8,WH,.2));part('strip',m,{zoom:8})}
 /* top: loop, vents, contact pads, screw holes */
 {const t=dirG(g,0,124.6,0,[0,1,0],[0,0,-1]);for(const s of [-13.8,18.6])for(let i=0;i<4;i++)put(t,rb(10,1.9,.12,.9,CUT,0),s,7+i*2.8,.02);
  const h=G(t,2.6,19,0);h.add(ring(3.9,3.1,.3,MET));h.add(cyl(3.1,.2,BLK));for(const s of [-6.8,6.8]){put(h,ring(2,1.7,.2,MID),s,0,0);put(h,cyl(1.7,.1,BLK),s,0,.02)}part('hhole',h,{zoom:7});
  const c=G(t,2.6,10,0);c.add(ringR(12.6,7.4,1.6,.7,.35));put(c,rb(11.6,6.4,.12,1.4,BLK,0));for(let i=0;i<4;i++)for(const y of [-1.4,1.4])put(c,cyl(.85,.3,GOLD,{seg:18}),(i-1.5)*2.4,y,0);part('pads',c,{zoom:6});for(const s of [-8.4,8.4])hexs(t,2.6+s,10,.02,1.8)}
 const loop=(y,up)=>{const l=dirG(g,-34.6,y,-12,[-.45,up,0],[0,0,1]);const o=rrect(13,6.4,2.2),i=rrect(9.4,3.2,1.2);put(l,rb(15,8,.8,2,HB,.3),0,0,-.6);const e=G(l,0,0,0);e.rotation.x=Math.PI/2;put(e,hp(o,[i],1.8,MET,.3),0,1,-.9);return l};
 {const a=G(g);const l1=loop(123.2,1),l2=loop(4,-1);part('loop',l1,{zoom:6});part('loop',l2,{zoom:6})}
 /* rear: trigger pod */
 {g.add(solid([[90,-37,-10,-45,-30,3.4],[93,-37.6,-8.6,-48,-30,3.4],[104,-37.6,-8.4,-49.6,-30,3.2],[113,-37.4,-8.6,-48.6,-30,3.2],[119,-36.6,-10,-45,-30,3.2],[121.6,-35.4,-12,-41.6,-30,3]],HB,56,4));const t=dirG(g,-22.6,104,-49.2,[0,.05,-1],[0,1,0]);t.add(rb(16,12,.6,2.6,BLK,.2));const b=G(t);b.add(rb(13.4,9.4,2.4,2,MID,.8));put(b,rb(7,1.1,.3,.5,BLK,.1),0,-2.4,2.4);part('htrig',b,{press:.03,zoom:7})}
 /* underside: battery door with its slide lock, screw hole */
 {const b=dirG(g,0,1,0,[0,-1,0],[0,0,1]);/* x to the right seen from the front turned: local x = -x */
  const d=G(b);const P=SEC.filter(([x])=>x<-7).map(([x,z])=>[(x+23)*.86-23,(z+19)*.86-19]);
  const sh=dirG(g,0,1,0,[0,-1,0],[1,0,0]);const m=[];const loc=P.map(([x,z])=>{const v=V(x,0,z),X=V(1,0,0).cross(V(0,-1,0));return [v.dot(X.normalize()),v.x]});
  const dd=G(sh);const area=loc.reduce((s,c,i)=>{const e=loc[(i+1)%loc.length];return s+c[0]*e[1]-e[0]*c[1]},0);dd.add(pl(area<0?loc.slice().reverse():loc,.7,MID,.2));
  const lx=(x,z)=>{const X=V(1,0,0).cross(V(0,-1,0)).normalize();return [V(x,0,z).dot(X),x]};{const [a,c]=lx(-30.6,-17);const o=G(dd,a,c,.7);o.add(rb(14,8,.3,1,BLK,.1));put(o,rb(13,2.6,1,.5,MID,.2),0,-2,.2);const t=pl([[-1.2,-.8],[1.2,-.8],[0,1]],.2,LIGHT,0);put(o,t,0,1.6,.3);const n=txt('OPEN',2);const [a2,c2]=lx(-36,-17);put(o,n,0,-5.8,-.1)}
  part('bdoor',dd,{zoom:8});{const [a,c]=lx(18,-13);const h=G(sh,a,c,0);h.add(ring(3.9,3.1,.4,MET));h.add(cyl(3.1,.3,BLK));for(const s of [-6.8,6.8]){put(h,ring(2,1.7,.3,MID),0,s,0);put(h,cyl(1.7,.2,BLK),0,s,.02)}part('hhole',h,{zoom:7})}}
 /* focus knob: axis along x at y 62.9, z -31 */
 {const A=dirG(g,41.4,62.9,-31,[1,0,0],[0,1,0]);A.add(cyl(38.6,3.2,DARK,{seg:96}));put(A,cyl(36.4,3.4,MID,{seg:96}),0,0,3.1);
  {const m=G(A);m.rotation.z=0;const a=V(0,0,31).normalize();const h=dirG(g,42.6,62.9,8,[0,0,1],[0,1,0]);put(h,rb(5.4,4.4,2,1,DARK,.4),1.4,0,-1);put(h,rb(2.2,.9,.3,.3,WH,.1),1.6,0,1)}
  const r=G(A,0,0,4.7);r.add(cyl(38.5,14.6,WH,{seg:128}));put(r,cyl(40.5,2,WH,{seg:128,top:40.2}),0,0,14.4);{const h=dirG(U,46.8,62.9,7.55,[0,0,1],[0,1,0]);put(h,rb(4.6,1.4,.3,.6,LIGHT,0),2,0,-.1);base.attach?.(h)}part('mring',r,{zoom:10,n:[1,.1,.4]});
  const n=G(A,0,0,20.8);{const N=16,sub=6,R=(a,r0,dent)=>{const f=((a/(2*Math.PI)*N)%1+1)%1,u=Math.abs(f-.5)*2;return r0-dent*(u<.78?(1-(u/.78)**4):0)};const L=(z,r0,d)=>Array.from({length:N*sub*2},(_,i)=>{const a=i/(N*sub*2)*2*Math.PI,q0=R(a,r0,d);return [Math.cos(a)*q0,Math.sin(a)*q0,z]});n.add(skin([L(0,35.4,0),L(1.4,35.5,0),L(3.4,35.4,1.3),L(8,35.2,1.5),L(14,34.7,1.5),L(18,34.2,1.2),L(19.4,33.6,0),L(20.6,32.6,0),L(21.2,31.2,0)],HB))}
  put(n,ring(29.8,29.4,.12,LIGHT),0,0,21.2);put(n,cyl(29.4,.35,BODY,{seg:96}),0,0,21.2);const word='FOCUS PRO HAND UNIT';for(const s of [0,1])[...word].forEach((c,i)=>{if(c==' ')return;const a=(52-i*2.9+(s?180:0))*rad,h=G(n,Math.cos(a)*27,Math.sin(a)*27,21.6);h.rotation.z=a-Math.PI/2;put(h,txt(c,1.6),0,0,0)});part('fknob',n,{zoom:9,n:[-.25,.1,1]})}
 part('hand',g,{zoom:15,n:[-.1,.1,1]})}
base=root;
};
