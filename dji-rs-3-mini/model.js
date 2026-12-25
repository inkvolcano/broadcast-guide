/* DJI RS 3 Mini, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the underside of the grip, z = the right side of the
 camera (the tilt motor). The pan axis is x = 0, z = 0. Heights and depths come from the square-on left side drawing on p. 4 of the manual, widths from
 DJI's straight front photo and the rear drawing on p. 13. At the scale of the 296 mm height the photo is 181 mm wide; the specifications say 180 mm. */
const RS3M=k=>{
const T=k.T,S=.025,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#303234',.6),MOT=q('#36393b',.42,{metalness:.25}),CAP=q('#2b2d2f',.35,{metalness:.25}),DARK=q('#1d1e20',.7),MID=q('#292b2d',.65),RUB=q('#26282a',.95),BLK=q('#0b0b0c',.85),KN=q('#1b1c1d',.75),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),SIL=k.mat('#8d9193',{metalness:.5,roughness:.4}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),RED=k.mat('#b3121c',{roughness:.45}),MET2=k.mat('#6d7275',{metalness:.6,roughness:.4}),LENS=q('#101a1c',.12,{metalness:.2}),LIGHT=q('#8b9093',.5),INK='#d3d7d9',GM=k.mat('#3a3c3e',{metalness:.35,roughness:.5}),GM2=k.mat('#333537',{metalness:.35,roughness:.5}),PAD=q('#26282a',.8),WHITE=k.mat('#e6e9ea',{roughness:.4}),GRN=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.7});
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
let base;const part=(id,o,p={})=>{const P=o.parent;if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
/* D-shaped metal tube along a path of [a,b] points; hgt = across the plane of the path, w = in the plane; the side with d>0 is rounded. map turns (a,b,c) into x,y,z */
const tubeD=(P,hgt,w,map,m)=>{const N=40;return skin(P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;return Array.from({length:N},(_,j)=>{const t=j/N*2*Math.PI,c=Math.cos(t),e=c>0?3.4:9,d=pw(c,e)*w/2,s=pw(Math.sin(t),e)*hgt/2;return map(p[0]+nx*d,p[1]+ny*d,s)})}),m)};
const root=G(k.scene,0,-200,0);base=root;
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};

/* ---------- grip with the built-in battery: side and rear drawings ---------- */
{const g=G(root);g.add(solid([[5.2,-36.8,14.2,-17.2,17.2,3.6],[8.5,-36.8,12.2,-17.2,17.2,3.6],[13.6,-36.8,8.6,-17.2,17.2,3.6],[18,-36.8,8,-17.2,17.2,3.6],[50,-36.9,8,-17.2,17.2,3.6],[72,-37,8,-17.2,17.2,3.6],[78,-37,8.8,-17.2,17.2,3.6],[83,-37.1,11,-17.2,17.2,3.6],[88.4,-37.3,13.6,-17.2,17.2,3.6]],RUB));
 for(const s of [-1,1])put(g,rb(4.4,82.6,1.1,.4,BODY,.2),-15.4,46.8,s>0?16.3:-17.4);
 part('grip',g,{zoom:15,n:[1,0,.4]});
 const b=G(root);b.add(solid([[0,-35.6,13.2,-16.3,16.3,3.6],[.9,-36.8,14.4,-17.2,17.2,3.6],[4.9,-36.8,14.4,-17.2,17.2,3.6]],BODY));{const u=dirG(b,-3.2,0,0,[0,-1,0]);u.add(ring(8,3.4,.4,MET));u.add(cyl(3.3,.3,BLK))}part('gripbase',b,{zoom:10,n:[0,-1,.2]})}
/* ---------- control head: side drawing p. 4, rear drawing p. 13, button pictures p. 18 ---------- */
const head=G(root);
{const g=head;
 g.add(solid([[87.6,-34,11.6,-17,17,3.6],[91,-34,13.6,-17.1,17.1,3.4],[94.4,-34,15.8,-17.2,17.2,3.2],[97.8,-34,16.6,-17.4,17.4,3]],BODY,64,3));
 g.add(solid([[97.8,-34,-3,-17.4,17.4,5],[111.4,-34,-3,-18,18,5]],BODY,48,3));
 g.add(solid([[97.8,-14,13.2,-12.6,12.6,3],[111.4,-14,13.2,-12.6,12.6,3]],DARK,48,2));
 g.add(solid([[111,-34,17.9,-18,18,2.8],[115,-34,19.1,-18.8,18.8,2.5],[120.4,-34,20.7,-20.6,20.6,2.1],[125.3,-34,20.9,-20.8,20.8,2]],BODY,64,3));
 const m=dirG(g,0,125.7,0,[0,1,0]);m.add(cyl(20.9,19.8,MOT,{seg:96}));put(m,cyl(20.4,.6,BLK),0,0,-.4);{const w=rb(34.4,25,19.4,2,MOT,.8);put(m,w,0,12.4,0)}part('panm',m,{zoom:9,n:[-1,0,.1]});
 {const e=dirG(g,-37.8,0,0,[-1,0,0]),out=[[-17.2,97],[-17,90.4],[-14.6,87.8],[-8,86.4],[8,86.4],[14.6,87.8],[17,90.4],[17.2,97],[17.3,141.4],[13.6,145.2],[-13.6,145.2],[-17.3,141.4]];put(e,pl(out,13.4,BODY,1.2),0,0,-13.2);
  const low=[[-17.5,104],[-17.5,90.6],[-14.8,87.6],[-8,86.2],[8,86.2],[14.8,87.6],[17.5,90.6],[17.5,104],[14.4,107.2],[-14.4,107.2]];put(e,pl(low,2.4,BODY,1),0,0,-1);}
 for(const s of [-1,1])put(g,rb(.5,56,.3,.1,DARK,.05),-24.3,116.5,s>0?17.35:-17.65);
 const P=dirG(g,-37.8,0,0,[-1,0,0]);
 const s=G(P,0,127.8,.2);put(s,rb(32.2,34.8,.7,4,BLK,.25));const d=k.screen(25.4*S,25.3*S,700,(c,w,h,st)=>RS3M_UI.draw(c,w,h,st));put(s,d,0,0,.76);part('screen',s,{zoom:7});
 const j=G(P,-7.8,99.7,1.4);j.add(ring(9,7.3,.9,MID));j.add(cyl(7.3,.3,DARK));put(j,cyl(3,3,DARK));{const h=G(j,0,0,2.4);h.add(cyl(5.4,1.5,MID,{top:4.9}));for(let i=0;i<8;i++){const a=i*Math.PI/4,t=box(1.5,.9,.5,DARK);t.rotation.z=a;put(h,t,Math.cos(a)*4.4,Math.sin(a)*4.4,1.3)}for(let i=-2;i<3;i++)for(let n=-2;n<3;n++)if(i*i+n*n<6)put(h,box(1,1,.7,KN),i*1.35,n*1.35,1.4)}part('joy',j,{zoom:7});
 const mk=(id,x,y,r)=>{const b=G(P,x,y,1.4);b.add(ring(r+.8,r,.6,DARK));const c=G(b);c.add(cyl(r-.1,1.4,MID));part(id,c,{press:.03,zoom:7});return c};
 put(mk('mbtn',12.1,104.9,3.6),txt('M',3.4),0,0,1.45);{const c=mk('rec',7.9,96,4.3);for(let i=0;i<5;i++)put(c,ring(3.5-i*.6,3.3-i*.6,.25,DARK),0,0,1.35);put(c,cyl(.6,.3,RED),0,0,1.4)}
 /* right side: screw, charging port, power button */
 screw(g,-32,140,17.2,1.9,MET);
 {const u=G(g,-28.6,127,17.2);u.add(k.frame(4.6*S,10.6*S,.5*S,.5*S,2.2*S,MID));put(u,rb(3.7,9.6,.1,1.8,BLK,0),0,0,.1);put(u,box(.7,6.4,.35,MET),0,0,.3);part('usbc',u,{zoom:7})}
 {const pb=G(g,-24.3,108.6,14);pb.add(cyl(8.8,3.7,BODY));put(pb,ring(5,4.2,.3,DARK),0,0,3.6);const b=G(pb,0,0,3.6);b.add(cyl(4.1,.9,MID));put(b,ring(1.7,1.35,.2,WHITE),0,0,.85);put(b,box(1.1,1.2,.25,MID),0,1.5,.9);put(b,box(.35,1.7,.2,WHITE),0,1.2,1.05);part('power',b,{press:.02,zoom:7})}
 /* left side: screw, NATO port */
 screw(Lz(g,-32,140,-17.2),0,0,0,1.9,MET);
 {const o=Lz(g,.2,128.7,-19.8),q=[[4.4,13.3],[-4.4,13.3],[-10.4,6.6],[-10.4,-6],[-3.6,-13.3],[3.6,-13.3],[10.4,-6],[10.4,6.6]];o.add(pl(q.map(a=>[a[0]*.86,a[1]*.9]),4,MID,.3));put(o,pl(q,3.4,MID,.7),0,0,3.6);for(const y of [-10.1,10.1]){put(o,cyl(2,.3,MET),0,y,7);put(o,cyl(1.3,.32,BLK),0,y,7.02)}put(o,txt('M4',1.8),0,4.9,7.02);put(o,txt('M4',1.8),0,-5.1,7.02);put(o,rb(2.6,5.4,.5,.6,DARK,.2),-9,-.2,6.8);part('nato',o,{zoom:8})}
 /* front dial, leaning 10 degrees back, with its red ring; trigger */
 const D=dirG(g,6.2,98.6,0,[-.174,.985,0],[1,0,0]);D.add(knurl(12.5,10,76,KN,{w:.6,d:.6,gap:1.6}));put(D,cyl(12.3,.8,MID,{seg:72}),0,0,-.7);put(D,cyl(12.5,.6,RED,{seg:72}),0,0,9.9);put(D,cyl(12.3,1,MID,{seg:72}),0,0,10.4);part('dial',D,{zoom:8,n:[1,0,.35]});
 const t=G(g,0,0,-9);t.add(pl([[14.6,95.6],[17,95.8],[18.4,92],[20.2,87.8],[20.4,85.8],[17.6,85.6],[14.2,88.4],[13,92]],18,MID,1));{const e=dirG(t,20.2,87.4,9,[.93,.36,0]);put(e,rb(8.4,.6,.2,.3,DARK,.05),0,.4,.1)}part('trig',t,{zoom:7,n:[1,0,.3]});
 part('head',g,{zoom:12,n:[-1,.2,.5]})}
/* ---------- pan axis ---------- */
{const r=dirG(root,0,145.9,0,[0,1,0]);r.add(cyl(21,3.8,GM,{seg:96}));put(r,cyl(20.2,.6,BLK),0,0,-.5);{const n=Lz(root,.4,148,-21.05);padlock(n,-5,0,false,2.2);padlock(n,5,0,true,2.2);arrow(n,0,-.2,5.4)}
 /* clamp: two half-moon cheeks beside the arm */
 const c=G(root),A=Math.acos(12/20.9)/rad,moon=arc(0,0,20.9,90-A,90+A,24).map(([a,b])=>[a,b]);
 for(const s of [1,-1]){const e=dirG(c,0,149.6,0,[0,1,0],[0,0,s]);e.add(pl(moon,s>0?8.3:5,GM,.5))}put(c,rb(33,2.4,24.6,1,DARK,.2),0,149.7,-12.3);
 {const n=dirG(c,-3.4,157.95,13.4,[0,1,0],[0,0,1]);put(n,box(3,.35,.1,RED))}
 part('panc',c,{zoom:9,n:[.8,.6,.5]});
 const s=dirG(root,1.4,154.4,20.8,[0,0,1],[0,1,0]);s.add(rb(3.4,8,.3,1.6,BLK,.1));const kn=G(s,0,.4,.2);for(let i=0;i<4;i++)put(kn,cyl(3.3-i*.55,.7,i%2?DARK:KN,{seg:40}),0,0,i*.65);put(kn,cyl(.9,.3,MET,{seg:6}),0,0,2.6);padlock(root,-3.6,157,true,1.8).position.z=20.2*S;padlock(root,-3.6,152.4,false,1.8).position.z=20.2*S;part('panlock',s,{zoom:7});
 /* pan arm: a trapezoid section, flat until it bends up to the roll motor */
 const a=G(root),sec=(p,nx,ny)=>[[-5,-12],[-1.4,-12],[4,-8.6],[5,-7.6],[5,7.6],[4,8.6],[-1.4,12],[-5,12]].map(([v,z])=>[p[0]+nx*v,p[1]+ny*v,z]);
 {const P=[[17,154],[-72,154]].concat(Array.from({length:10},(_,i)=>{const t=(i+1)/10*55*rad;return [-72-22*Math.sin(t),176-22*Math.cos(t)]}),[[-97.5,174]]);a.add((()=>{const R=P.map((p,i)=>{const q=P[Math.max(0,i-1)],w=P[Math.min(P.length-1,i+1)],l=Math.hypot(w[0]-q[0],w[1]-q[1]);return sec(p,(w[1]-q[1])/l*1,-(w[0]-q[0])/l)});const o=skin(R,GM.clone());o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();return o})())}
 {const t=dirG(a,0,159.05,0,[0,1,0],[-1,0,0]);/* local y = -x, local x = z */put(t,rb(13.4,58,.2,1,DARK,.05),0,18,-.1);for(let i=0;i<=50;i++){const y=-7+i;for(const m of [-1,1])put(t,box(i%10==0?2.6:i%5==0?2:1.2,.24,.1,WHITE),m*(6.3-(i%10==0?1.3:i%5==0?1:.6)),y,.1)}for(let i=0;i<=5;i++)put(t,txt(String(i),2.4),0,-7+i*10,.12)}
 {const n=Lz(a,-58,156.4,-10.3);n.rotation.x=-.0;put(n,txt('RS3',2.9),-1.7,.3,.35);put(n,txt('MINI',2.5),8,.1,.35);n.rotation.set(-.55,Math.PI,0,'YXZ')}
 part('panarm',a,{zoom:11,n:[0,.5,-1]});
 const l=Lz(root,0,0,-13);put(l,cyl(3.6,3,GM),1,154.5,-1);l.add(pl([[4.6,157.9],[4.6,154.6],[-16.6,154.4],[-19,152.6],[-20.4,151.3],[-24,151.3],[-25.2,152.6],[-25.2,156.6],[-24,157.9]].reverse(),6.6,SIL,.8));{const p=dirG(l,1.4,157.9,3.2,[0,1,0]);p.add(cyl(2.3,.4,MET));put(p,cyl(1.2,.45,BLK,{seg:6}))}part('panlev',l,{zoom:8})}
/* ---------- roll axis: u along the axis, v across it, z; axis at v = 212.2 ---------- */
const R=G(root);R.rotation.z=Math.atan2(.575,.818);const RV=212.2;
{R.position.set(-.575*RV*S,.818*RV*S,0); /* u = local x, v - 212.2 = local y */
 const g=G(R),m=dirG(g,16.4,0,0,[1,0,0]);m.add(cyl(20,22.4,MOT,{seg:96}));const cb=dirG(g,16.4,0,0,[-1,0,0]);cb.add(cyl(20,5,MOT,{top:17,seg:96}));put(cb,cyl(13.4,.4,CAP,{seg:80}),0,0,4.9);put(cb,ring(13.9,13.4,.5,DARK),0,0,4.9);put(cb,ring(20.12,19.5,.3,DARK),0,0,-.1);
 {const n=G(g);n.rotation.z=-R.rotation.z;const at=(x,y)=>[(.818*x+.575*y),(-.575*x+.818*y)-RV];const N=[[-88,166],[-93,160.4],[-103,166],[-112,180],[-106,196],[-92,196],[-84,180]].map(a=>at(...a));const o=pl(N.reverse(),19.6,BODY,1.6);put(g,o,0,0,-9.8);const w=pl([[-90,158.6],[-94,157.4],[-104.5,167.4],[-101,171.6]].map(a=>at(...a)).reverse(),9,BODY,.8);put(g,w,0,0,-4.5)}
 part('rollm',g,{zoom:11,n:[-.6,0,-1]});
 /* clamp: base ring and two cheeks */
 const c=G(R),w=dirG(c,39.4,0,0,[1,0,0]);w.add(cyl(20.1,3,GM,{seg:96}));put(w,cyl(19.4,.6,BLK),0,0,-.5);
 {const A2=Math.acos(11.2/20.1)/rad,mo=arc(0,0,20.1,90-A2,90+A2,24);for(const s of [1,-1]){const e=dirG(c,41,0,0,[1,0,0],[0,s,0]);e.add(pl(mo,9.4,GM,.5))}
 {const n=dirG(c,50.45,-14,0,[1,0,0],[0,1,0]);put(n,box(.4,3,.1,RED),-3.6,0,0)}}
 {const n=dirG(c,41,20.2,0,[0,1,0],[1,0,0]);padlock(n,-4.4,0,false,2);padlock(n,4.4,0,true,2);arrow(n,0,-.2,5)}
 part('rollc',c,{zoom:9,n:[1,-.6,-.2]});
 {const s=dirG(R,45.4,-19.3,-6,[0,-1,-.3],[1,0,0]);s.add(rb(3.4,8,.3,1.6,BLK,.1));const kn=G(s,0,.4,.2);for(let i=0;i<4;i++)put(kn,cyl(3.4-i*.55,.7,i%2?DARK:KN,{seg:40}),0,0,i*.65);put(kn,cyl(.9,.3,MET,{seg:6}),0,0,2.6);part('rolllock',s,{zoom:7,n:[0,.8,.7]})}
 const l=G(R);{const e=dirG(l,0,12,0,[0,1,0],[1,0,0]);/* local x = -z?  */}{const f=dirG(l,43.2,16.6,0,[1,0,0],[0,1,0]);/* local x = -z */f.add(pl([[-6,-3.4],[4,-3.4],[13,-.8],[20,-.8],[22,1.4],[25.4,1.4],[25.4,5.4],[22,5.6],[18.6,3.4],[8,3.4],[3,4.4],[-6,4.4]].reverse(),6.6,SIL,.8));put(f,cyl(3.2,1,SIL),-1.6,.4,6.4);put(f,cyl(2.2,.3,MET),-1.6,.4,7.3);put(f,cyl(1.1,.35,BLK,{seg:6}),-1.6,.4,7.35)}part('rolllev',l,{zoom:8,n:[1,.5,-.3]});
 /* roll arm */
 const a=G(R),Q=[[46,-22.5],[46,0],[46,49],[46.5,57],[48.2,63],[51.6,69.3],[56,73.7],[74,85.9],[82,91],[89,94.6],[96,96.5],[104,96.9],[138,96.9]];
 a.add(tubeD(Q.reverse(),20.6,9.8,(u,z,v)=>[u,v,z],GM));{const e=dirG(a,41,-.2,3,[-1,0,0],[0,1,0]);put(e,k.frame(42*S,7.6*S,.8*S,.4*S,3.6*S,DARK),0,0,0);put(e,rb(40.4,5.6,.2,2.6,DARK,.1),0,0,-.1);const f=dirG(a,50.95,4,0,[1,0,0],[0,1,0]);/* scale on the front: only the piece that DJI's photo shows, next to the horizontal arm */for(let i=0;i<8;i++)put(f,box(.24,1.8,.1,WHITE),-29-i,0,0)}
 {const o=dirG(a,65-2.75,0,79.8+4.06,[-.56,0,.828],[0,1,0]);put(o,txt('RONIN',8.4),0,0,.15)}
 part('rollarm',a,{zoom:12,n:[-.6,.1,1]})}
/* ---------- tilt axis ---------- */
const TX=11.7,TY=267;
{const g=G(root),c=G(g,TX,TY,0);put(c,cyl(22.6,20,MOT,{seg:96}),0,0,86.4);put(c,cyl(22.6,4.8,MOT,{top:18.7,seg:96}),0,0,106.4);put(c,cyl(14.6,.4,CAP,{seg:80}),0,0,111);put(c,ring(15.2,14.6,.5,DARK),0,0,111);put(c,ring(22.72,22.1,.3,DARK),0,0,102.5);
 {const nk=G(g);nk.position.copy(R.position);nk.rotation.z=R.rotation.z;nk.add(skin([91.8,101.8].map(z=>{const n=z<95?1:.92;return [[116,-10],[126,-10.6],[140,-13],[150,-18.6],[163,-22.4*n],[163,22*n],[150,17.6],[140,12.6],[126,10.6],[116,10]].map(([u,v])=>[u,v,z])}),BODY));put(nk,rb(9,13,.8,3,DARK,.3),131,-1,101.4);put(nk,rb(7,11,.9,2.4,BODY,.3),131,-1,101.6)}
 part('tiltm',g,{zoom:11,n:[-.4,0,1]});
 /* tilt arm: a box from front to back, with the camera port in front and the safety lock at the rear */
 const a=G(root);put(a,cyl(22.6,2.4,GM,{seg:96}),TX,TY,83.4);{const e=dirG(a,-57.2,267,77.6,[1,0,0]);/* local x = -z */e.add(pl([[-8.4,-15.2],[6,-15.2],[8.4,-12.6],[8.4,12.6],[6,15.2],[-8.4,15.2]],92.8,GM,.5));for(const x of [1.4,91.2])put(e,pl([[-8.5,-15.3],[6.05,-15.3],[8.5,-12.65],[8.5,12.65],[6.05,15.3],[-8.5,15.3]],.25,DARK,0),0,0,x)}
 {const n=Lz(a,0,267,69.15);put(n,rb(79,25.4,.3,2.6,PAD,.1),8.2,0,0);put(n,rb(6.6,8.6,.35,1.6,GM,.1),-28.6,9.4,.02)}
 {const n=Lz(a,-51.8,267,69.15),b=G(n);n.add(ring(3.6,2.9,.4,BLK));b.add(cyl(2.7,1.2,KN));part('armbtn',b,{press:.03,zoom:7})}
 {const u=dirG(a,35.6,0,76,[1,0,0],[0,1,0]);put(u,k.frame(9.4*S,27*S,.4*S,.4*S,2*S,DARK),0,269.4-2.2,0);const p=G(u,0,267.3-.4,0);p.add(k.frame(4.4*S,10.2*S,.4*S,.5*S,2*S,MID));put(p,rb(3.4,9,.1,1.7,BLK,0),0,0,.1);put(p,box(.7,6.4,.35,MET),0,0,.25);{const n=G(p,0,9.4,0);put(n,rb(2.8,1.9,.12,.4,WHITE,0),0,1,0);put(n,rb(1.1,.6,.12,.1,WHITE,0),0,2.1,0);put(n,cyl(.55,.16,DARK),0,1,0);put(n,txt('RSS',1.2),0,-1,0)}part('rss',p,{zoom:7})}
 {const s=dirG(a,-57.2,267,76.6,[-1,0,0],[0,1,0]);put(s,k.frame(11*S,27*S,.4*S,.4*S,2.4*S,DARK),0,0,0);const b=G(s,0,.2,0);for(let i=0;i<4;i++)put(b,cyl(3.6-i*.6,.75,i%2?DARK:KN,{seg:40}),0,0,i*.7);put(b,cyl(.9,.3,MET,{seg:6}),0,0,2.8);part('tiltsafe',b,{press:.03,zoom:7})}
 put(a,rb(4,1.6,5,.4,DARK,.2),-53,251.2,74);
 part('tiltarm',a,{zoom:11,n:[-.5,.2,-1]});
 {const l=dirG(root,31,282.2,77.5,[0,1,0],[1,0,0]);l.add(rb(3.4,9,.3,1.6,BLK,.1));const kn=G(l,0,0,.2);put(kn,cyl(1.7,1,DARK));for(let i=0;i<4;i++)put(kn,cyl(3.5-i*.6,.75,i%2?DARK:KN,{seg:40}),0,0,.9+i*.6);put(kn,cyl(.9,.3,MET,{seg:6}),0,0,3.4);part('tiltlock',l,{zoom:7,n:[0,1,.0]})}
 /* vertical arm: clamps on the tilt arm, slides from front to back */
 const v=G(root);put(v,rb(19.8,85,9.6,1.2,GM,.5),-26.9,246,61.2);put(v,rb(19.8,40,1.4,1,GM,.4),-26.9,268,60.4);
 put(v,rb(16.4,9,10.6,3.4,GM,.8),-26.8,292.4,66.4);put(v,rb(19.8,6.2,20,1,GM,.5),-26.9,285.4,61.2);put(v,rb(19.8,3,19.6,1,GM,.5),-26.9,249.9,61.4);put(v,rb(19.8,3.6,2.6,1,GM,.5),-26.9,252.4,78.6);
 {const n=Lz(v,-26.9,0,60.4);for(const x of [-8.6,8.6])put(n,rb(.5,78,.2,.2,DARK,0),x,248,0);put(n,rb(7.2,30,.3,2,DARK,.1),0,268,0);put(n,k.frame(7.4*S,30.4*S,.4*S,.5*S,2.2*S,MID),0,268,0)}
 {const f=dirG(v,-16.95,0,65.4,[1,0,0],[0,1,0]);for(let i=0;i<=30;i++)put(f,box(i%10==0?1.8:i%5==0?1.3:.8,.22,.1,WHITE),-1.4+(i%10==0?.5:i%5==0?.25:0),242-i,0);for(let i=0;i<=2;i++)put(f,txt(String(i),2.4),2.3,242-i*10,0)
  put(f,pl([[-5.6,286.4],[-4.6,286.4],[-4.6,284.2],[-3.9,284.2],[-5.6,279.8]],.12,RED,0))}
 {const f=dirG(v,-17,0,64.2,[1,0,0],[0,1,0]);put(f,rb(4.6,40,.25,.5,PAD,.1),.6,268.4,0);put(f,rb(1,38,.4,.3,DARK,.1),-.6,268.4,.1)}
 {const b=dirG(v,-26.9,203.6,65.4,[0,-1,0],[1,0,0]);const s=G(b);put(s,cyl(3.4,.9,KN));put(s,cyl(3.2,2.4,KN,{top:.9}),0,0,.9);part('harmsafe',s,{press:.03,zoom:7})}
 part('vertarm',v,{zoom:11,n:[.6,.1,-1]});
 {const l=G(root,-24,289.4,77);l.add(cyl(4.6,3.6,SIL));put(l,cyl(2.6,.3,MET),0,0,3.6);put(l,cyl(1.3,.35,BLK,{seg:6}),0,0,3.7);l.add(pl([[-2,4.2],[-2,-3.6],[-10,.6],[-16,1.4],[-28,1.4],[-28,4.6],[-14,4.8]].reverse(),3.4,SIL,.7));part('vertlev',l,{zoom:8})}
 /* horizontal arm: clamp on the vertical arm, then a step down to the rail */
 const p=G(root);put(p,rb(36,14.8,3.4,1.6,GM,.7),-26,210.9,73);put(p,rb(36,14.8,3.4,1.6,GM,.7),-26,210.9,45.6);put(p,rb(8.6,14.8,30.6,1.6,GM,.7),-12.4,210.9,45.6);put(p,rb(7,14.8,30.6,1.6,GM,.7),-40.4,210.9,45.6);
 /* step down from the clamp to the rail: its section gets narrower at the bottom */
 {const sec=(z,yb,yt,ch)=>[[-16.8,yb],[-9.6,yb+ch],[-9.6,yt],[-42.6,yt],[-42.6,yb+ch],[-37.2,yb]].map(([x,y])=>[x,y,z]);
  const o=skin([sec(48,203.6,218.2,.8),sec(45,202.9,218.2,1),sec(37,199.4,212.6,3),sec(27,195.8,205.6,6.6),sec(24,195.8,205.6,6.8)].map(q=>q.reverse()),GM.clone());o.geometry=o.geometry.toNonIndexed();o.geometry.computeVertexNormals();p.add(o);
  const e=dirG(p,0,0,24.2,[0,0,-1],[0,1,0]);/* local x = -x */e.add(pl([[16.8,195.8],[37.2,195.8],[37.2,202.6],[35.8,203],[35.8,203.8],[39.4,205],[39.4,205.8],[13.7,205.8],[13.7,205],[17.7,203.8],[17.7,203],[16.8,202.6]],77.7,GM,.35))}
 {const t=dirG(p,-15,205.82,12,[0,1,0],[1,0,0]);for(let i=0;i<30;i++)put(t,box(.35,1.4,.1,WHITE),-14+i,0,0);const f=dirG(p,-16.75,0,-47,[1,0,0],[0,1,0]);put(f,pl([[-3,196.9],[3,196.9],[2,198.2]],.12,WHITE,0))}
 {const f=dirG(p,-8,0,0,[1,0,0],[0,1,0]);put(f,rb(19,12.4,.4,1.6,DARK,.2),-61.6,210.8,0);put(f,rb(16,10.6,2,1.4,SIL,.5),-62,210.8,.2);padlock(f,-50.4,216,false,1.7);padlock(f,-50.4,206.4,true,1.7);put(f,box(.25,4.4,.1,WHITE),-50.4,211.2,0)}
 part('platearm',p,{zoom:11,n:[1,.5,0]});
 {const l=dirG(root,-5.8,210.8,62.4,[1,0,0],[0,1,0]);/* local x = -z */l.add(cyl(4.4,3.4,SIL));put(l,cyl(2.5,.3,MET),0,0,3.4);put(l,cyl(1.3,.35,BLK,{seg:6}),0,0,3.5);l.add(pl([[0,4.2],[0,-4],[8,-1.2],[15,2],[26,6.8],[26,9.2],[19,7.8],[11,3.4],[6,1.8]].reverse(),3,SIL,.7));put(l,pl([[18,3.6],[26,6.8],[26,9.2],[18,6]].reverse(),6,SIL,.7),0,0,.4);part('horlev',l,{zoom:8})}
 /* lower quick-release plate: slides left and right on the horizontal arm */
 const q1=G(root);{const e=dirG(q1,-42.9,0,0,[1,0,0]);/* local x = -z */e.add(pl([[0,206],[53.4,206],[53.4,221.4],[42.4,221.4],[46.4,217],[4.4,217],[8,221.4],[4,221.4],[0,216.6]],38.3,GM,.4));e.add((()=>{const o=pl([[0,201.6],[18.6,201.6],[18.6,206.4],[0,206.4]],38.3,GM,.4);return o})());put(e,rb(18.6,4.8,4,.8,GM,.4),44,203.8,.4)}
 {const f=dirG(q1,-4.55,0,0,[1,0,0],[0,1,0]);put(f,rb(24,7.6,.4,1.6,DARK,.1),18,212.6,0);padlock(f,5.2,204.8,true,2.2);padlock(f,14.8,204.8,false,2.2);put(f,box(5.8,.3,.12,WHITE),10,204.6,0);{const n=G(f,39.3,210.8,0);put(n,rb(3.8,2.3,.12,.5,WHITE,0));put(n,rb(1.5,.8,.12,.2,WHITE,0),0,1.4,0);put(n,cyl(.75,.16,DARK));for(const [s,m] of [[-1,WHITE],[1,RED]]){const o=pl([[0,-.6],[5.4,-.6],[0,.6]],.12,m,0);if(s<0)o.rotation.y=Math.PI;put(n,o,s*3,-.4,s<0?.12:0)}}}
 part('lowplate',q1,{zoom:9,n:[1,.5,-.3]});
 {const b=dirG(root,-42.8,211,-15,[-1,0,0],[0,1,0]);b.add(ring(3.3,2.6,.5,DARK));const s=G(b);put(s,cyl(2.5,8.6,SIL));part('platebtn',s,{press:.05,zoom:5,n:[-.45,.35,.82]})}
 {const l=dirG(root,-4.4,211.4,-9.4,[1,0,0],[0,1,0]);l.add(cyl(3.4,3.4,RED));l.add(pl([[-3.4,2.4],[-3.4,-1.6],[11,-1.6],[14,-4.4],[20,-4.6],[20.6,-3],[20.6,2.4]].reverse(),5.4,RED,.7));put(l,pl([[11.6,-1.6],[14,-4.4],[20,-4.6],[20.6,-3],[20.6,2.4],[11.6,2.4]].reverse(),9,RED,.8));part('lowlev',l,{zoom:7})}
 /* grey lever for the upper plate, at the left end */
 {const l=Lz(root,-12.2,212.2,-53.4);/* local x = -x */l.add(cyl(3,4,SIL));put(l,pl([[-7.4,-2.4],[16.4,-2.4],[16.4,1.6],[1,1.6],[-2.4,5.8],[-7.4,5.8]],4.6,GM,.7),0,0,3.6);put(l,pl([[-7.4,-2.4],[-2,-2.4],[.6,1.6],[-2.4,5.8],[-7.4,5.8]],12.4,SIL,.8),0,0,3.6);part('uplev',l,{zoom:8,n:[.2,.3,1]});
  {const n=Lz(q1,-24,216.9,-53.42);padlock(n,-5.4,0,false,2.2);padlock(n,5,0,true,2.2);arrow(n,0,-.2,6)}
  const b=Lz(root,-37,212,-53.4);b.add(cyl(2.6,2,MID));part('uplbtn',b,{press:.03,zoom:7})}
 /* upper quick-release plate */
 const u=G(root),UZ=-24.7;{const e=dirG(u,-48.6,0,UZ,[1,0,0]);/* local x = -z */e.add(pl([[-20,217.2],[20,217.2],[14.4,223],[14.4,229.4],[-14.4,229.4],[-14.4,223]],44,GM2,.5))}
 {const t=dirG(u,-26.6,229.45,UZ,[0,1,0],[1,0,0]);for(const s of [-1,1]){const w=G(t,-1.6,s*8.4,0);w.add(rb(34,6.4,.4,2,PAD,.1));for(let i=0;i<16;i++)put(w,box(.5,5,.3,DARK),-15+i*2,0,.35)}put(t,rb(24,5.4,.3,2.6,DARK,.1),0,0,0);const c1=G(t);c1.add(cyl(3.4,.7,MET));put(c1,cyl(2.95,4.4,MET,{seg:24}),0,0,.6);for(let i=0;i<4;i++)put(c1,ring(3.2,2.9,.35,MET),0,0,1.4+i);part('camscrew',c1,{zoom:8})}
 {const e=dirG(u,-8.7,0,UZ,[1,0,0]),b=G(e);b.add(pl([[-10.4,228],[10.4,228],[10.4,232.7],[6,231.6],[0,231.2],[-6,231.6],[-10.4,232.7]],4.1,GM,.4));part('guide',b,{zoom:8,n:[1,.6,0]})}
 part('upplate',u,{zoom:9,n:[0,1,0]});
}
/* ---------- extended grip/tripod ---------- */
{const g=G(root);const h=dirG(g,-3.2,-1.4,0,[0,-1,0]);h.add(cyl(15.6,3.6,BODY,{seg:64,top:17.5}));put(h,cyl(17.5,14,BODY,{seg:64}),0,0,3.6);put(h,cyl(17.5,6.4,BODY,{seg:64,top:16.4}),0,0,17.6);put(h,cyl(13,.8,DARK),0,0,24);
 for(let i=0;i<3;i++){const a=(i*120+90)*rad,sx=Math.sin(a),cz=Math.cos(a),l=dirG(g,-3.2+sx*14,-20,cz*14,[sx,-.22,cz],[0,1,0]);
  l.add(skin([[0,-10,10,-5.4,7],[6,-11.6,11.6,-5.4,7],[12,-13.4,13.4,-3,6.4],[60,-14,14,-3,6],[80,-13.6,13.6,-3.2,5.2],[88,-12,12,-3.4,3.6],[92,-8,8,-3.4,1]].map(([w,x0,x1,y0,y1])=>Array.from({length:28},(_,j)=>{const t=j/28*2*Math.PI;return [(x0+x1)/2+pw(Math.cos(t),3.4)*(x1-x0)/2,(y0+y1)/2+pw(Math.sin(t),3.4)*(y1-y0)/2,w]})),BODY));
  {const e=G(l,0,0,0);e.rotation.x=.022;put(e,rb(22,1,64,.4,RUB,.2),0,7,14)}
  for(const s of [-1,1])for(let n=0;n<11;n++){const b=box(1.2,7,1.1,DARK);b.rotation.x=n%2?.6:-.6;put(l,b,s*11,-5.6,14+n*4.6)}put(l,rb(23,1.2,52,.5,DARK,.2),0,-8.6,12);put(l,rb(18,4,17,1.6,RUB,.6),0,-5,68)}
 part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
return {root}};
