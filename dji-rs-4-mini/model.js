/* DJI RS 4 Mini, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the underside of the grip, z = the right side of the
 camera (the tilt motor). The pan axis is x = 0, z = 0. Measured from the square-on left side view in the manual (step 5 on p. 24), the button drawings on
 p. 16 to 18 and DJI's straight front photo. At the scale of the 338 mm height, the width of that photo is 182 mm, as in the specifications. */
const RS4M=k=>{
const T=k.T,S=.025,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#7f807d',.7),MOT=q('#7d7e7b',.64),CAP=q('#7d7e7b',.5),DARK=q('#4a4c4d',.6),MID=q('#80817e',.65),RUB=q('#7c7d7a',.95),BLK=q('#0b0b0c',.85),KN=q('#9b9d9b',.7),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),SIL=k.mat('#747675',{metalness:.45,roughness:.42}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),RED=k.mat('#b3121c',{roughness:.45}),MET2=k.mat('#6d7275',{metalness:.6,roughness:.4}),LENS=q('#101a1c',.12,{metalness:.2}),LIGHT=q('#8b9093',.5),INK='#3c3e40',GM=k.mat('#565857',{metalness:.45,roughness:.5}),GM2=k.mat('#48494a',{metalness:.5,roughness:.45}),PAD=k.mat('#7e807f',{metalness:.3,roughness:.5}),WHITE=k.mat('#3c3e40',{roughness:.6}),GRN=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.7});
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
const tubeD=(P,hgt,w,map,m)=>{const N=40;return skin(P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;return Array.from({length:N},(_,j)=>{const t=j/N*2*Math.PI,c=Math.cos(t),e=c>0?2.7:9,d=pw(c,e)*w/2,s=pw(Math.sin(t),e)*hgt/2;return map(p[0]+nx*d,p[1]+ny*d,s)})}),m)};
const root=G(k.scene,0,-200,0);base=root;
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};

/* ---------- grip with the built-in battery, p. 24 ---------- */
{const g=G(root);g.add(solid([[4,-37,14,-16.6,16.6,3.6],[6,-37,13.6,-16.6,16.6,3.6],[10,-37,10.4,-16.5,16.5,3.6],[14,-37,8.4,-16.5,16.5,3.6],[50,-37,8.2,-16.5,16.5,3.6],[78,-37.2,8.6,-16.5,16.5,3.6],[86,-37.8,10.6,-16.8,16.8,3.6],[90.6,-38.2,13.2,-17,17,3.8]],RUB));
 for(const s of [-1,1]){put(g,rb(6.4,84.6,1.1,.5,BODY,.2),-16.6,47.4,s>0?15.9:-17)}
 {const f=dirG(g,8.4,0,0,[1,0,0]);}
 part('grip',g,{zoom:15,n:[1,0,.4]});
 const b=G(root);b.add(solid([[0,-35.8,12.8,-15.8,15.8,3.6],[1,-37,14.1,-16.7,16.7,3.6],[4,-37,14.1,-16.7,16.7,3.6]],BODY));{const u=dirG(b,-11,0,0,[0,-1,0]);u.add(ring(8,3.4,.4,MET));u.add(cyl(3.3,.3,BLK))}part('gripbase',b,{zoom:10,n:[0,-1,.2]})}
/* ---------- control head: sides p. 16 and 17, rear p. 16 and 17 ---------- */
const head=G(root);
{const g=head;
 /* round front with the motor bay */
 g.add(solid([[89.6,-34,12.4,-16.9,16.9,3.6],[94,-34,13.2,-17,17,3.4],[100,-34,15.4,-17.1,17.1,3.2],[103.4,-34,16.2,-17.2,17.2,3]],BODY,64,3));
 g.add(solid([[103.4,-34,3,-17.2,17.2,5],[116,-34,3,-17.8,17.8,5]],BODY,48,3));
 g.add(solid([[103.4,-12,13.4,-12.4,12.4,3],[116,-12,13.4,-12.4,12.4,3]],DARK,48,2));
 g.add(solid([[115.6,-34,17.6,-17.8,17.8,2.8],[119,-34,18.8,-18.6,18.6,2.5],[124,-34,20.4,-20.2,20.2,2.1],[128.9,-34,20.8,-20.7,20.7,2]],BODY,64,3));
 {const e=dirG(g,0,128.9,0,[0,1,0]);e.add(cyl(20.5,.5,DARK,{seg:80}))}
 const m=dirG(g,0,129.3,0,[0,1,0]);m.add(cyl(20.8,22.4,MOT,{seg:96}));{const w=rb(34.4,26,19.2,2,MOT,.8);put(m,w,0,14,0)}part('panm',m,{zoom:9,n:[-1,0,.1]});
 /* rear housing */
 {const e=dirG(g,-37.8,0,0,[-1,0,0]),out=[[-17.2,97],[-16.6,90],[-13,84.4],[-6,81.8],[6,81.8],[13,84.4],[16.6,90],[17.2,97],[17.2,144.6],[13.4,148.5],[-13.4,148.5],[-17.2,144.6]];put(e,pl(out,14.4,BODY,1.2),0,0,-14.2);
  const low=[[-17.4,105.6],[-16.8,90],[-13.2,84],[-6,81.4],[6,81.4],[13.2,84],[16.8,90],[17.4,105.6],[14,108.6],[-14,108.6]];put(e,pl(low,4,BODY,1.4),0,0,-1);}
 for(const s of [-1,1])put(g,rb(.5,56,.3,.1,DARK,.05),-24,119.5,s>0?17.1:-17.4);
 const P=dirG(g,-37.8,0,0,[-1,0,0]);
 const s=G(P,0,129.4,.2);put(s,rb(32,35,.7,4.4,BLK,.25));const d=k.screen(25.4*S,25.4*S,700,(c,w,h,st)=>RS4M_UI.draw(c,w,h,st));put(s,d,0,2.1,.76);part('screen',s,{zoom:7});
 const j=G(P,-7.6,98.4,3);j.add(ring(8.6,7,.9,MID));j.add(cyl(7,.3,DARK));put(j,cyl(3,3,DARK));const h=G(j,0,0,2.4);h.add(cyl(5.6,1.5,MID,{top:5}));for(let i=-2;i<3;i++)for(let n=-2;n<3;n++)if(i*i+n*n<6)put(h,box(1,1,.7,KN),i*1.45,n*1.45,1.4);part('joy',j,{zoom:7});
 const mk=(id,x,y,r)=>{const b=G(P,x,y,3);b.add(ring(r+.9,r,.6,DARK));const c=G(b);c.add(cyl(r-.1,1.4,MID));part(id,c,{press:.03,zoom:7});return c};
 put(mk('mbtn',12,103.5,4.1),txt('M',3.4),0,0,1.45);{const c=mk('rec',8.4,92.8,4);put(c,cyl(1.2,.25,RED),0,0,1.4)}
 /* right side: gimbal mode switch, power button */
 const slide=(p,w,h)=>{p.add(rb(w,h,.5,w*.38,DARK,.15));const s=G(p,0,0,.3);s.add(rb(w-1.6,h*.62,1,(w-1.6)*.38,MID,.3));put(s,rb(w-1.8,5.4,2.2,.6,MID,.4),0,0,.6);for(const y of [-1.9,-1.2,1.2,1.9])put(s,box(w-2.6,.35,.3,KN),0,y,2.8);put(s,box(w-3.4,.5,.3,DARK),0,0,2.8);return p};
 const mo=slide(G(g,-31.8,128.3,17.1),6.9,20.8);part('mode',mo,{zoom:7});['PTF','PF','FPV'].forEach((t,i)=>put(g,txt(t,1.5),-26.4,132-i*3.7,17.35));
 screw(g,-31.9,143.8,17.2,1.9,MET);put(g,box(.3,19,.2,DARK),-1.2,139.3,20.72);
 {const pb=G(g,-24.2,109.2,14);pb.add(cyl(8.8,3.5,BODY));put(pb,ring(4.8,4,.3,DARK),0,0,3.4);const b=G(pb,0,0,3.4);b.add(cyl(3.9,.9,MID));put(b,ring(1.7,1.35,.2,WHITE),0,0,.85);put(b,box(1.1,1.2,.25,MID),0,1.5,.9);put(b,box(.35,1.7,.2,WHITE),0,1.2,1.05);part('power',b,{press:.02,zoom:7})}
 /* left side: charging port, joystick mode switch, NATO port */
 screw(Lz(g,-31.8,143.8,-17.2),0,0,0,1.9,MET);
 {const u=Lz(g,-29.4,131.5,-17.2);u.add(k.frame(4.6*S,10.6*S,.5*S,.5*S,2.2*S,MID));put(u,rb(3.7,9.6,.1,1.8,BLK,0),0,0,.1);put(u,box(.7,6.4,.35,MET),0,0,.3);part('usbc',u,{zoom:7})}
 const l=slide(Lz(g,-32.5,116,-17.1),6,15.6);part('jmode',l,{zoom:7});
 {const n=Lz(g,-27.1,0,-17.35);put(n,ring(1.3,1.05,.12,WHITE),0,119.2,0);put(n,box(1.2,.3,.12,WHITE),0,119.2,0);put(n,box(.3,1.2,.12,WHITE),0,119.2,0);put(n,ring(.7,.45,.12,WHITE),0,111.2,0);for(let i=0;i<4;i++){const a=i*Math.PI/2,t=pl([[-.45,1],[.45,1],[0,1.6]],.12,WHITE,0);t.rotation.z=a;put(n,t,0,111.2,0)}}
 {const o=Lz(g,.2,132,-20),q=[[3,13],[-3,13],[-10.4,5.8],[-10.4,-5.8],[-3,-13],[3,-13],[10.4,-5.8],[10.4,5.8]];o.add(pl(q.map(a=>[a[0]*.86,a[1]*.9]),4,MID,.3));put(o,pl(q,3.4,MID,.7),0,0,3.6);for(const y of [-10.1,10.1]){put(o,cyl(2,.3,MET),0,y,7);put(o,cyl(1.3,.32,BLK),0,y,7.02)}put(o,k.frame(12.4*S,12.4*S,.5*S,1.3*S,1.6*S,MID),0,0,6.9);put(o,rb(9.9,9.9,.3,1,DARK,.1),0,0,6.9);put(o,rb(2.8,5.4,.5,.6,DARK,.2),-9,0,6.8);part('nato',o,{zoom:8})}
 /* front dial, leaning 10 degrees back; trigger */
 const D=dirG(g,6.4,103.9,0,[-.174,.985,0],[1,0,0]);D.add(knurl(13,11.6,76,KN,{w:.6,d:.6,gap:1.6}));put(D,cyl(12.8,.8,MID,{seg:72}),0,0,-.7);put(D,cyl(12.8,.8,MID,{seg:72}),0,0,11.5);part('dial',D,{zoom:8,n:[1,0,.35]});
 const t=G(g,0,0,-9);t.add(pl([[14.2,99.8],[17.4,98.8],[19,95.6],[20.8,91.6],[21,90],[19.4,89.6],[14.4,90.8],[13,94]],18,MID,1));{const e=dirG(t,20.6,91.3,9,[.9,.44,0]);put(e,rb(8.4,.6,.2,.3,DARK,.05),0,.6,.1)}part('trig',t,{zoom:7,n:[1,0,.3]});
 part('head',g,{zoom:12,n:[-1,.2,.5]})}
/* ---------- pan axis: p. 24, front photo ---------- */
{const r=dirG(root,0,152,0,[0,1,0]);r.add(cyl(20.8,5,GM,{seg:96}));put(r,cyl(20.2,.6,BLK),0,0,-.5);{const n=Lz(root,1.2,156,-20.95);padlock(n,-5,-1.6,false,2.6);padlock(n,5.6,-1.6,true,2.6);arrow(n,.4,-.9,6)}put(root,txt('AUTO LOCK',1.4),-2,154.4,20.95);
 const s=G(root,-20.6,155,15);put(s,rb(9,7,5,1.2,GM,.4),0,.6,-2.5);for(let i=0;i<5;i++)put(s,box(1,.5,4.4,GM2),4.5,-1.8+i*1.2,0);part('panlock',s,{zoom:7,n:[1,0,1]});
 const c=G(root);{const e=dirG(c,-14.4,0,0,[1,0,0]);/* local x = -z */e.add(pl([[-13.4,157.2],[13.4,157.2],[14.2,160.2],[14.2,165],[11.4,169.6],[7.6,171.2],[-7.6,171.2],[-11.4,169.6],[-14.2,165],[-14.2,160.2]],28.6,GM,.8))}put(c,rb(24,6,7,1.4,GM,.5),0,160.4,13);screw(dirG(c,12.05,160.6,16.4,[1,0,0]),0,0,0,2,MET);part('panc',c,{zoom:9,n:[.8,.6,.5]});
 const a=G(root),P=[[39,163],[37,163],[-20,163],[-40,163]].concat(Array.from({length:9},(_,i)=>{const t=(i+1)/9*54.5*rad;return [-40-20.2*Math.sin(t),183.2-20.2*Math.cos(t)]}),[[-62,179.4],[-70,190.6]]);
 a.add(tubeD(P.reverse(),20,11,(x,y,z)=>[x,y,z],GM));{const e=dirG(a,38.6,163,0,[1,0,0]);e.add(rb(19.4,10.6,.8,3.4,SIL,.3))}
 {const t=dirG(a,0,168.55,0,[0,1,0],[0,0,1]);t.rotation.set(-Math.PI/2,0,0);for(let i=0;i<=60;i++){const x=32.6-i;if(x>-14.6&&x<14.4)continue;for(const m of [-1,1])put(t,box(.22,i%10==0?2:i%5==0?1.5:.9,.1,WHITE),x,m*5.4,-.41).rotation.x=-.22*m}}
 {const n=Lz(a,-29.8,161.6,-10.02);put(n,txt('RS4',3.7),-5.6,0,0);put(n,txt('MINI',2.5),4.2,-.5,0)}
 part('panarm',a,{zoom:11,n:[0,0,-1]});
 const l=Lz(root,0,0,-13.4);put(l,rb(28.6,6,4,1,GM,.4),0,167.8,-1);l.add(pl([[4.5,171.6],[4.5,165.4],[-14.4,165.4],[-16.2,163.8],[-17.6,161.8],[-18.6,161.2],[-22,161.2],[-24,162.4],[-24,167.8],[-19,171.8]].reverse(),6.4,SIL,.8));put(l,cyl(3,1,GM),0,168.3,6);put(l,cyl(1.6,.3,DARK,{seg:6}),0,168.3,7);part('panlev',l,{zoom:8})}
/* ---------- roll axis: u along the axis, v across it, z; axis at v = 236.7 ---------- */
const R=G(root);R.rotation.z=Math.atan2(.575,.818);const RV=236.7;
{const c0=[-.575*RV,.818*RV];R.position.set(c0[0]*S,c0[1]*S,0); /* now u = local x, v - 236.7 = local y */
 const m=dirG(R,38,0,0,[1,0,0]);m.add(cyl(21.3,24,MOT,{seg:96}));const cb=dirG(R,38,0,0,[-1,0,0]);cb.add(cyl(21.3,5.4,MOT,{seg:96}));put(cb,cyl(21.3,3.4,MOT,{top:19.4,seg:96}),0,0,5.4);put(cb,cyl(16.4,.5,CAP,{seg:80}),0,0,8.6);put(cb,ring(21.42,20.8,.3,DARK),0,0,-.1);
 const g=G(root);g.add(m);g.add(cb);for(const o of [m,cb]){o.position.x=(38*.818+c0[0])*S;o.position.y=(38*.575+c0[1])*S;o.quaternion.premultiply(R.quaternion)}
 /* neck down to the pan arm, with two screws in front */
 {const N=[[-72,212],[-66,201],[-60.4,190.6],[-62.6,188.6],[-71.6,182.4],[-85,184.6],[-93,192],[-100,194.8],[-108,206],[-96,226],[-80,224]];put(g,pl(N,24.4,BODY,1.6),0,0,-12.2);for(const s of [-1,1]){const e=G(g,0,0,s>0?12.25:-12.35);const b=box(.7,21,.1,DARK);b.rotation.z=54.5*rad-Math.PI/2+.04;b.rotation.z=-(Math.PI/2-54.5*rad)*-1;put(e,b,-73.5,195.4,0)}
  const f=dirG(g,-64.4,198.2,0,[.88,.47,0],[-.47,.88,0]);for(const z of [-5.5,5.5]){const o=G(f,z,0,0);o.add(cyl(3.6,.9,BODY));screw(o,0,0,.8,2.5,MET)}}
 part('rollm',g,{zoom:11,n:[-.2,0,-1]});
 /* clamp with the ring, lever and roll lock */
 const c=G(R),w=dirG(c,62,0,0,[1,0,0]);w.add(cyl(21,6,GM,{seg:96}));put(w,cyl(20.4,.6,BLK),0,0,-.4);
 {const e=dirG(c,0,0,13.2,[0,0,1]);put(e,pl([[67,-10.6],[70,-14],[79.6,-14],[81,-11],[81,6],[79.4,10],[75.6,12.6],[67,13]],26.4,GM,1),0,0,-26.4)}
 {const n=dirG(c,65,-20.9,0,[0,-1,0],[1,0,0]);padlock(n,-7,-1,false,2.6);padlock(n,7,-1,true,2.6);arrow(n,0,-.6,7)}{const t=txt('AUTO LOCK',1.5),n=dirG(c,65,17.6,-11.5,[0,.84,-.54],[1,0,0]);n.add(t)}
 part('rollc',c,{zoom:9,n:[1,-.4,-.2]});
 const lk=G(R,73,16.4,-9);{lk.add(pl([[-7,-5],[4,-5],[4,-2.4],[1.4,-1],[3,2],[1.4,3.6],[-2.6,1.6],[-7,1.6]],7,GM,.6));for(let i=0;i<4;i++){const e=box(.5,.5,6.4,GM2);put(lk,e,1.6-i*1.2,3.2-i*.6,3.5)}}part('rolllock',lk,{zoom:7,n:[.4,1,-.4]});
 const l=dirG(R,81,-15.2,0,[1,0,0],[0,1,0]);/* local x = -z */l.add(cyl(4.6,3.4,SIL));put(l,cyl(2.6,.3,MET),0,0,3.4);put(l,cyl(1.3,.4,BLK,{seg:6}),0,0,3.5);{const e=G(l);e.add(pl([[-1,4.2],[-1,-4],[-10,-5],[-14.5,-8.6],[-23,-7.4],[-24,-3.6],[-23,1.6],[-14,1.4],[-9,2.6]].reverse(),3.2,SIL,.8));put(e,rb(9,8.6,9.6,1.6,SIL,.8),-19,-3.2,-7.4)}part('rolllev',l,{zoom:8,n:[0,0,1]});
 /* roll arm */
 const a=G(R),Q=[[73.4,-57],[73.4,-40],[73.4,10],[73.6,16],[74.6,22],[76.8,27.4],[80.4,32.4],[85,36.6],[113,57.6],[118,60.8],[123,63],[128,64.4],[134,65],[150,65]];
 a.add(tubeD(Q.reverse(),18.6,11.4,(u,z,v)=>[u,v,z],GM));{const e=dirG(a,73.2,0,-57,[0,0,-1]);e.add(rb(10.4,18,1.2,3,SIL,.5))}
 {/* two rulers on the front face */const f=dirG(a,79.2,0,0,[1,0,0],[0,1,0]);for(let i=0;i<=70;i++){const z=-47+i;if(Math.abs(z)<13.6)continue;for(const m of [-1,1])put(f,box(.22,i%10==0?2:i%5==0?1.5:.9,.1,WHITE),-z,m*5.4,-.58).rotation.x=-.28*m}for(let i=0;i<=7;i++)if(Math.abs(-47+i*10)>14){const t=txt(String(i),1.9);t.rotation.z=Math.PI;put(f,t,47-i*10,1.6,-.02)}}
 {const o=dirG(a,99-3.55,0,47.1+4.62,[-.6,0,.8],[0,1,0]);put(o,txt('RONIN',9.6),0,0,.12)}
 part('rollarm',a,{zoom:12,n:[-.6,.1,1]})}
/* ---------- tilt axis ---------- */
const TX=21,TY=303.5;
{const g=G(root);const c=G(g,TX,TY,0);put(c,cyl(24,26,MOT,{seg:96}),0,0,60);put(c,cyl(24,5,MOT,{seg:96}),0,0,86);put(c,cyl(24,3,MOT,{top:21.6,seg:96}),0,0,91);put(c,cyl(18,.4,CAP,{seg:80}),0,0,93.7);put(c,ring(24.1,23.4,.3,DARK),0,0,85.9);
 {const nk=G(g);nk.position.copy(R.position);nk.rotation.z=R.rotation.z;nk.add(skin([[60,16],[70,14]].length?[[58.8],[80]].map(([z])=>{const n=z<70?1:.86;return [[146,-12.6*n],[149,-13.4*n],[166,-15*n],[176,-20*n],[190,-23.4*n],[190,23.4*n],[176,18.6*n],[166,13.6*n],[149,13*n],[146,12*n]].map(([u,v])=>[u+(z>70&&u<150?14:0),v,z])}):[],BODY));
  for(const v of [-6.2,6.2]){const o=dirG(nk,152.4,v-.4,58.8,[0,0,-1]);o.add(cyl(3.6,.8,BODY));screw(o,0,0,.7,2.5,MET)}put(nk,box(24,.7,.3,DARK),160,2,73);put(nk,rb(6,25.6,14,1.2,BODY,.6),148.6,0,58.8)}
 part('tiltm',g,{zoom:11});
 const rg=G(root);put(rg,cyl(23.6,6,GM,{seg:96}),TX,TY,53.8);{const n=G(rg,TX,TY,0);for(let i=0;i<9;i++){const a=(-22+i*4.6)*rad,o=dirG(n,Math.cos(a)*23.65,Math.sin(a)*23.65,56.8,[Math.cos(a),Math.sin(a),0],[0,0,-1]);o.rotateZ(Math.PI);const ch='AUTO LOCK'[8-i];if(ch!=' ')o.add(txt(ch,1.5))}}part('tiltring',rg,{zoom:9,n:[1,0,0]});
 const l=G(root,40,317.6,0);put(l,rb(6,5,12,1.2,SIL,.5),1,0,45.4);put(l,rb(8,3,5,1,GM,.4),-3,0,53);for(let i=0;i<5;i++)put(l,box(.3,3.8,.6,GM2),4.05,0,47+i*2);part('tiltlock',l,{zoom:7,n:[1,0,-.2]});
 /* tilt arm, 31 mm wide */
 const a=G(root),X=21.5;put(a,rb(31,105.5,11.4,1.6,GM,.6),X,285.2,41.8);put(a,rb(31,28,12.6,1.8,GM,.7),X,323.8,41.6);{const n=Lz(a,X,0,41.8);put(n,rb(24.6,82,.3,2.6,PAD,.1),0,287,0);put(n,rb(28.6,10,.2,1,GM,.05),0,237.6,0);screw(n,0,237.5,.1,2.7,MET)}
 {const t=dirG(a,X,337.9,47.8,[0,1,0],[0,0,-1]);t.add(rb(15,6.4,.4,1.2,DARK,.1));for(let i=0;i<5;i++)for(const y of [-1.4,1.4])put(t,cyl(.75,.3,GOLD,{seg:16}),-5+i*2.5,y,.3);part('modcon',t,{zoom:7,n:[0,0,1]})}
 {const f=dirG(a,37.05,0,48,[1,0,0],[0,1,0]);screw(f,0,333.4,0,1.8,MET);for(let i=0;i<=60;i++)put(f,box(i%10==0?2.4:i%5==0?1.8:1.1,.22,.1,WHITE),-4.4+(i%10==0?1.2:i%5==0?.9:.55),303-i,-.02);for(let i=0;i<=6;i++)put(f,txt(String(i),2),-.4,303-i*10,0)}
 {const f=dirG(a,5.95,0,48,[-1,0,0],[0,1,0]);screw(f,0,333,0,1.8,MET);const u=G(f,0,318,0);u.add(k.frame(4.6*S,10.6*S,.4*S,.5*S,2.2*S,GM2));put(u,rb(3.7,9.6,.1,1.8,BLK,0),0,0,.1);put(u,box(.7,6.4,.35,MET),0,0,.25);part('rss',u,{zoom:7})}
 part('tiltarm',a,{zoom:11,n:[1,0,-.3]});
 /* camera mounting plate: clamp around the tilt arm, lever in front, knob at the rear */
 const c2=G(root);put(c2,rb(43,20.4,3.4,1.6,GM,.7),21.5,253.4,38.4);put(c2,rb(43,20.4,2.6,1.2,GM,.6),21.5,253.4,53.4);put(c2,rb(5,20.4,17.6,1.6,GM,.7),40.4,253.4,38.4);put(c2,rb(5,20.4,17.6,1.6,GM,.7),2.4,253.4,38.4);
 {const b=dirG(c2,42,254,50,[1,0,0],[0,1,0]);b.add(cyl(8,8,GM,{seg:48}));put(b,cyl(8,1.6,GM,{top:6.4,seg:48}),0,0,8)}for(const y of [249.4,257.4])put(c2,(()=>{const e=dirG(root,0,0,0,[1,0,0],[0,1,0]);root.remove(e);e.add(cyl(1,.2,BLK,{seg:20}));return e})(),43,y,42);
 {const e=dirG(c2,43.05,247.4,47,[1,0,0],[0,1,0]);}
 part('mplate',c2,{zoom:9,n:[1,.2,-.3]});
 const tl=G(root);tl.add(pl([[43.4,254],[47,254],[47.6,263],[49.6,279],[46.8,279.6],[44.6,264]],6.6,SIL,.8));tl.children[0].position.z=53.4*S;put(tl,(()=>{const e=new T.Group;e.rotation.y=Math.PI/2;e.add(cyl(5,4.4,SIL));put(e,cyl(2.4,.3,MET),0,0,4.4);return e})(),43.4,254,56.6);part('tiltlev',tl,{zoom:8,n:[1,0,.4]});
 const kb=G(root);{const e=dirG(kb,-.4,248.5,36,[-1,0,0],[0,1,0]);e.add(cyl(5,3,GM));put(e,cyl(4.4,8.6,SIL),0,0,2.6);put(e,cyl(2.6,.3,MET),0,0,11.1);put(e,cyl(1.3,.4,BLK,{seg:6}),0,0,11.2);put(e,rb(7.4,17,8.2,1.4,SIL,.7),0,-9,2.8)}part('hplknob',kb,{zoom:8,n:[-1,0,-.3]});
 /* horizontal plate with its lens and camera marks, the safety button and the clamp for the lower plate */
 const p=G(root);{const e=dirG(p,8,0,0,[1,0,0]);/* local x = -z */e.add(pl([[-38.4,244],[-38.4,262],[-35,258.4],[-29,256],[-20,255.4],[62,255.4],[62,242.4],[-24,242.4],[-34,243]],27,GM,.7))}
 put(p,rb(25,13.6,17,1.4,GM,.6),25.2-.1,249.4,-79);put(p,rb(14,12,17,1.4,GM,.6),4.4,249,-62.6);
 {const f=dirG(p,35.05,0,0,[1,0,0],[0,1,0]);for(const x of [-18,47]){const o=G(f,x,249.6,0);o.add(k.frame(3.6*S,2.6*S,.35*S,.1*S,.5*S,WHITE));put(o,ring(.8,.5,.12,WHITE));put(o,box(1.2,.5,.1,WHITE),0,1.5,0)}put(f,box(.3,3,.1,WHITE),-28,249.6,0);
  const b=G(f,12,248.8,0);b.add(rb(8.4,5,.5,2.4,BLK,.2));const bb=G(b);bb.add(rb(7.2,4,2.2,1.9,SIL,.6));part('hplbtn',bb,{press:.03,zoom:7})}
 {const n=Lz(p,25,252.4,-79.05);padlock(n,-4.8,.2,true,2.6);padlock(n,4.8,.2,false,2.6);arrow(n,0,0,5)}{const t=dirG(p,25.6,256.25,-72,[0,1,0],[0,0,-1]);t.add(ring(3.4,3,.2,GM2));}
 part('platearm',p,{zoom:11,n:[.6,.7,0]});
 const kn=Lz(root,4.3,248.5,-62.4);kn.add(cyl(3,3,MET));put(kn,knurl(5.2,13.4,44,GM,{w:.45,d:.5}),0,0,2.8);put(kn,ring(5.5,4.1,.5,MET),0,0,16.1);put(kn,cyl(4.1,.3,BLK),0,0,16.1);part('depthknob',kn,{zoom:8});
 {const l2=dirG(root,31,243.2,-71,[0,-1,0],[0,0,-1]);/* local x = -x, y = -z */l2.add(cyl(4.6,3.6,SIL));put(l2,cyl(1.8,.3,MET),0,0,3.6);const e=G(l2);e.add(pl([[0,4],[0,-4],[9,-1],[13,5],[17,13],[13,15.4],[8,8]],3.2,SIL,.8));put(e,rb(5,8,6.6,1.4,SIL,.7),14.6,12,-3.4);part('lowlev',l2,{zoom:8,n:[.3,1,-.3]})}
 {const e=Lz(root,31.6,247.8,-79);const b=G(e);b.add(rb(0,0,0,0,GM)?new T.Group:new T.Group);}
 /* lower plate, 106 mm long, ruler on its left face */
 const LZ=-37,q1=G(root);{const e=dirG(q1,-15.5,0,LZ,[1,0,0]);e.add(pl([[-19.4,250.9],[19.4,250.9],[19.4,252.4],[14.4,259.1],[-14.4,259.1],[-19.4,252.4]],106,GM,.4))}
 {const n3=Lz(q1,0,255.8,LZ-17-.0);n3.rotation.set(-.64,Math.PI,0,'YXZ');for(let i=0;i<=90;i++){const L=i%10==0?1.8:i%5==0?1.3:.8;put(n3,box(.22,L,.1,WHITE),-83.6+i,3.4-L/2,.02)}for(let i=0;i<=9;i++)put(n3,txt(String(i),2.2),-83.6+i*10,-.6,.04)}
 {const t=dirG(q1,84,259.15,LZ,[0,1,0],[1,0,0]);t.add(ring(1.5,1.1,.2,GM2))}
 /* rails of the holder for the upper plate */
 put(q1,rb(7,6.4,38,1,GM,.5),32.2,261.6,LZ-19);put(q1,rb(13.6,8.6,38,1.2,GM,.6),-8.8,262.4,LZ-19);{const n=dirG(q1,-15.65,262.6,LZ,[-1,0,0],[0,1,0]);padlock(n,-7,0,false,2.6);padlock(n,3,0,true,2.6);arrow(n,-2,-.5,4.4);const b=G(n,-13,-1,0);b.add(cyl(2.8,2.4,SIL));part('uplbtn',b,{press:.03,zoom:7})}
 part('lowplate',q1,{zoom:10,n:[1,.6,0]});
 {const w=dirG(root,-6,266.8,LZ+13,[0,1,0],[0,0,1]);w.rotation.set(-Math.PI/2,0,0);w.add(cyl(4.4,2.6,SIL));put(w,cyl(1.7,.3,MET),0,0,2.6);put(w,rb(6,21,2.4,1.6,SIL,.7),-6,9,.1);put(w,rb(4.4,8,8,1.4,SIL,.7),-12.6,17,-5.4);part('uplev',w,{zoom:8,n:[-.6,1,0]})}
 /* upper plate with rubber strips, 1/4 inch screw and the lens guide */
 const u=G(root),UZ=-42.5;{const e=dirG(u,0,0,UZ-28.6,[0,0,1]);e.add(pl([[-9,259.4],[-9,261],[-2,265.4],[-2,274.6],[27,274.6],[27,265.4],[34.6,261],[34.6,259.4]],57.2,GM2,.5))}
 {const t=dirG(u,12.5,274.6,UZ,[0,1,0],[1,0,0]);for(const s of [-1,1]){const w=G(t,s*18.4,0,0);w.add(rb(18,25,.5,1.2,PAD,.1));for(let i=0;i<9;i++){const x=box(16,.35,.3,DARK);x.rotation.z=.5;put(w,x,0,-8.4+i*2.1,.4)}}t.add(rb(14,27,.3,1,GM,.1));const c1=G(t);c1.add(cyl(4.6,.8,MET));put(c1,cyl(3.1,6,MET,{seg:24}),0,0,.7);for(let i=0;i<5;i++)put(c1,ring(3.35,3,.35,MET),0,0,1.8+i);part('camscrew',c1,{zoom:8,n:[0,0,1]})}
 {const e=G(u,0,0,UZ);put(e,rb(8,1.8,17,.7,SIL,.4),29.6,271.1,-8.5);for(const z of [-8.5,4.5])put(e,rb(18,1.8,4,.7,SIL,.4),34,271.1,z);put(e,rb(5,1.8,17,.7,SIL,.4),41,271.1,-8.5);put(e,rb(6.4,5.6,17,1,SIL,.6),41.8,276.4,-8.5);put(e,rb(2.4,6,17,.6,SIL,.4),43.6,273.4,-8.5);part('guide',e,{zoom:8,n:[1,.6,0]})}
 part('upplate',u,{zoom:9,n:[0,1,0]});
}
/* ---------- Intelligent Tracking Module, p. 25: 33.5 x 17.5 x 38.5 mm, on top of the tilt arm ---------- */
{const E=G(root),g=G(E,21.5,338.6,47.8);base=E;const b=G(g);put(b,rb(29,35,15.4,3,BODY,1),-1,17.5+0,-7.4);{const n=G(b,0,0,8.02);put(n,txt('Intelligent Tracking',1.5),0,3.6,0)}
 for(const x of [-13.6,11.6])put(b,ring(.9,.55,.2,DARK),x,5.6+0,8);
 const L=dirG(g,13.4,25.4,.3,[1,0,0],[0,1,0]);put(L,cyl(9,3,BODY,{seg:64}));const rl=G(L,0,0,3);rl.add(ring(8.6,6.6,.5,k.mat('#46d67a',{roughness:.4,emissive:'#1fae56',emissiveIntensity:.8})));part('ringlight',rl,{zoom:6});const le=G(L,0,0,3);le.add(cyl(6.6,.3,BLK,{seg:48}));for(let i=0;i<5;i++)put(le,ring(6.2-i*.6,6-i*.6,.35,DARK),0,0,.1);put(le,cyl(3.2,.5,LENS,{seg:40}),0,0,.2);part('tracklens',le,{zoom:6});
 const cl=G(g);for(const s of [1,-1]){const e=dirG(cl,s>0?13.6:-15.6,0,.3,[s,0,0],[0,1,0]);e.add(rb(10,14,.8,2.4,MID,.3));put(e,rb(8,15,1.8,1.4,GM,.5),0,-2.4,.4);put(e,rb(5.4,1.8,.4,.8,DARK,.1),0,2,2.1)}part('modclip',cl,{zoom:7,n:[1,0,0]});
 const r=dirG(g,-15.55,0,.3,[-1,0,0],[0,1,0]);{const u=G(r,0,22,0);u.add(k.frame(4.2*S,10.2*S,.4*S,.4*S,2*S,MID));put(u,rb(3.4,9.4,.1,1.7,BLK,0),0,0,.08);put(u,box(.7,6,.3,MET),0,0,.2);part('modusb',u,{zoom:6});const s=G(r,0,30.4,0);s.add(rb(2.6,1.1,.3,.5,GRN,.1));part('modled',s,{zoom:6})}
 part('module',g,{zoom:9,n:[1,.2,.6]});base=root;k.extra('module',E)}
/* ---------- extended grip/tripod: p. 24, front photo ---------- */
{const g=G(root);const h=dirG(g,-4.3,0,0,[0,-1,0]);h.add(cyl(16.6,4,BODY,{seg:64,top:17.4}));put(h,cyl(17.4,8,BODY,{seg:64}),0,0,4);put(h,cyl(14.6,12,BODY,{seg:64,top:13.6}),0,0,12);put(h,cyl(12.4,1,DARK),0,0,24);const kb=G(h,0,0,24.6);kb.add(knurl(12,8.6,30,MID,{w:1.1,d:1.6}));
 {const s=dirG(g,-4.3,.0,0,[0,1,0]);}
 for(let i=0;i<3;i++){const a=(i*120+90)*rad+Math.PI,sx=Math.sin(a),cz=Math.cos(a),dn=.2,l=dirG(g,-4.3+sx*13,-16.4,cz*13,[sx,-dn,cz],[0,1,0]);
  l.add(skin([[0,-9,9,-6.4,6],[4,-11,11,-6.2,6.4],[14,-12.4,12.4,-5.8,6.2],[60,-12.6,12.6,-5,5.8],[102,-12.4,12.4,-4.2,5.4],[109,-11.6,11.6,-5.6,4.2],[113,-8,8,-5.6,1.6]].map(([w,x0,x1,y0,y1])=>Array.from({length:28},(_,j)=>{const t=j/28*2*Math.PI;return [(x0+x1)/2+pw(Math.cos(t),3.4)*(x1-x0)/2,(y0+y1)/2+pw(Math.sin(t),3.4)*(y1-y0)/2,w]})),BODY));
  put(l,rb(15,3,72,1,RUB,.4),0,-6.2,16);for(let n=0;n<17;n++){const b=box(15.4,.8,1.6,DARK);put(l,b,0,-7.8,19+n*4)}put(l,rb(17,3,12,1.2,RUB,.5),0,-6.6,96)}
 part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
return {root}};
