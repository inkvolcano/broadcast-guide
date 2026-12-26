/* DJI Master Wheels 3-Axis (2018), 3D model. Scale: 0.025 units per mm. x = right, y = up with 0 = the top plate, z = toward the operator.
 Shapes and places: the straight top views on p. 5, 6 and 7 and the straight rear view on p. 8 of the manual, colors from the product photos of DJI.
 The manual prints no size. The scale comes from the 3/8 inch and 1/4 inch holes and the USB port: the base is then 240 mm wide. */
const MWHEEL=(k)=>{
const T=k.T,S=.025,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#1f2123',.62),MOT=q('#36393b',.42,{metalness:.25}),CAP=q('#2b2d2f',.35,{metalness:.25}),DARK=q('#1d1e20',.7),MID=q('#292b2d',.65),RUB=q('#26282a',.95),BLK=q('#0b0b0c',.85),KN=q('#1b1c1d',.75),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),SIL=k.mat('#c9ced1',{metalness:.45,roughness:.35}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),RED=k.mat('#a8000c',{roughness:.45}),MET2=k.mat('#6d7275',{metalness:.6,roughness:.4}),LENS=q('#101a1c',.12,{metalness:.2}),LIGHT=q('#8b9093',.5),INK='#d3d7d9',WHITE=k.mat('#e6e9ea',{roughness:.4}),GRN=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.7});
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
const root=G(k.scene,0,0,0);base=root;
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};

const LEV=k.mat('#54585b',{metalness:.35,roughness:.45});
/* arm with a constant many-sided section, swept along a path in the x-y plane; section points = [across (z), height] */
const beam=(P,sec,m)=>{const L=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);L.push([P[i],-(b[1]-a[1])/l,(b[0]-a[0])/l])}
 const g=new T.Group,n=sec.length;for(let j=0;j<n;j++){const a=sec[j],b=sec[(j+1)%n],v=[],ix=[];L.forEach(([p,nx,ny],i)=>{for(const s of [a,b])v.push(p[0]+nx*s[1],p[1]+ny*s[1],s[0]);if(i){const k=i*2;ix.push(k-2,k-1,k,k-1,k+1,k)}});g.add(surf(v,ix,m))}
 for(const e of [0,L.length-1]){const [p,nx,ny]=L[e],v=[p[0],p[1],0];sec.forEach(s=>v.push(p[0]+nx*s[1],p[1]+ny*s[1],s[0]));const ix=[];for(let i=0;i<n;i++)ix.push(0,1+i,1+(i+1)%n);g.add(surf(v,ix,m))}return g};
const bend=(cx,cy,R,a)=>{const t=Math.tan(a/2)*R;return Array.from({length:10},(_,i)=>{const h=i/9*a;return [cx+t-R*Math.sin(h),cy+R*(1-Math.cos(h))]})};
const vknob=(r,h)=>{const g=knurl(r,h,40,KN,{w:.6,d:.7,gap:.5});put(g,ring(r-1,r-2.4,.5,MET),0,0,h);put(g,cyl(r-2.4,.2,DARK),0,0,h);return g};
const lathe=(P,m)=>{const g=new T.LatheGeometry(P.map(([r,y])=>new T.Vector2(Math.max(r,1e-5),y)),72);g.rotateX(Math.PI/2);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
const LEVM=k.mat('#a9aeb1',{metalness:.6,roughness:.38});
/* twist lever along +z: neck, round head and a handle that points at angle a */
const lever=(p,a,h=11,neck=4,L=16)=>{const g=new T.Group;p.add(g);g.add(cyl(3.4,neck+1,MET2));const w=G(g,0,0,neck);w.add(cyl(5.6,h-neck,LEVM));const s=Math.sin(a),c=Math.cos(a),P=[[0,-4],[8,-1.9],[L-2.2,-1.9],[L-.6,-1.3],[L,0],[L-.6,1.3],[L-2.2,1.9],[8,1.9],[0,4]].map(([x,y])=>[x*c-y*s,x*s+y*c]);put(w,pl(P,h-neck-1.6,LEVM,.7),0,0,.6);put(w,ring(4.4,3.3,.3,MET2),0,0,h-neck);put(w,cyl(3.2,.25,DARK),0,0,h-neck);for(const r of [.5,.5+Math.PI/2]){const b=box(3.6,.7,.2,MET);b.rotation.z=r;put(w,b,0,0,h-neck+.3)}return g};
const cutout=(P,holes,d,m,b=.3)=>{const sh=k.shape(P.map(p=>p.map(a=>a*S)));for(const h of holes){const q=new T.Path;h.forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x*S,y*S));q.closePath();sh.holes.push(q)}return k.ext(sh,d*S,m,b*S)};
const pill=(x0,x1,r,y=0)=>[...arc(x1,y,r,-90,90,8),...arc(x0,y,r,90,270,8)];
const smooth=(P,r=6)=>P.flatMap((p,i)=>{if(!i||i==P.length-1)return [p];const a=P[i-1],b=P[i+1],la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),q=Math.min(r,la*.48),s=Math.min(r,lb*.48),A=[p[0]+(a[0]-p[0])*q/la,p[1]+(a[1]-p[1])*q/la],B=[p[0]+(b[0]-p[0])*s/lb,p[1]+(b[1]-p[1])*s/lb];return Array.from({length:7},(_,j)=>{const t=j/6;return [(1-t)**2*A[0]+2*t*(1-t)*p[0]+t*t*B[0],(1-t)**2*A[1]+2*t*(1-t)*p[1]+t*t*B[1]]})});
const mscrew=(p,r,l)=>{for(const a of l)screw(p,Math.cos(a*rad)*r,Math.sin(a*rad)*r,0,2.5,MET2)};

/* tube along 3D points in mm */
const v3=P=>P.map(p=>V(...p.map(a=>a*S)));
const tube=(P,r,m,seg=24)=>{const c=new T.CurvePath();const Q=v3(P);for(let i=1;i<Q.length;i++)if(Q[i].distanceTo(Q[i-1])>1e-6)c.add(new T.LineCurve3(Q[i-1],Q[i]));const n=[];let tot=0;const o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Q,false,'centripetal'),Math.max(60,P.length*4),r*S,seg,false),m);return o};
const RED2=k.mat('#b3161b',{roughness:.5}),CF=q2('#1a1b1c');function q2(c){return k.mat(c,{metalness:.35,roughness:.42})}
const SILV=k.mat('#b9bdc0',{metalness:.75,roughness:.3});
/* centred box given by its limits */
const lim=(p,x0,x1,y0,y1,z0,z1,m,r=1,b=.6)=>{const w=x1-x0,h=y1-y0,d=z1-z0,o=G(p,(x0+x1)/2,(y0+y1)/2,z0);o.add(rb(w,h,d,r,m,b));return o};
const bolt=(p,x,y,z,r=2.6)=>{const g=G(p,x,y,z);g.add(cyl(r,.8,DARK,{seg:28}));put(g,cyl(r*.55,.2,BLK,{seg:6}),0,0,.75);return g};
const plug=(r,n)=>{const g=new T.Group;g.add(cyl(r,3.4,MET2,{seg:48}));put(g,ring(r,r*.78,1.4,MET2),0,0,3.4);put(g,cyl(r*.76,.3,BLK),0,0,3.4);for(let i=0;i<n;i++)put(g,cyl(r*.1,.5,GOLD,{seg:12}),Math.cos(i/n*6.283)*r*.45,Math.sin(i/n*6.283)*r*.45,3.6);return g};
const fl=(p,L,W,m=SILV)=>{const g=G(p);g.add(rb(W*.5,L*.6,3,.6,m,.3));put(g,rb(W,L*.45,4,1,m,.4),0,-L*.45,0);return g};

const CHR=k.mat('#e8ebec',{metalness:.75,roughness:.18}),PLT=k.mat('#a9adae',{metalness:.6,roughness:.45}),UPM=k.mat('#272a2c',{roughness:.55,metalness:.2});
const X=a=>(a-751)*.2847,Z=b=>(b-519)*.2847; /* pixels of the top view on p. 7 */
const RX=a=>(733.5-a)*.5106,RY=b=>(371-b)*.5106; /* pixels of the rear view on p. 8 */
const TOP=(p,x,z,y=0)=>dirG(p,x,y,z,[0,1,0],[0,0,-1]); /* x = right, y = away from the operator, z = up */
const hexs=(p,x,y,r=4)=>{const g=G(p,x,y,0);g.add(cyl(r,.7,MET2,{seg:28}));put(g,cyl(r*.56,.25,BLK,{seg:6}),0,0,.6);return g};
/* knob with its scale: a dot every 27 degrees, a longer line at the ends and the middle */
const knob=(p,r,h,sc=1)=>{const g=G(p);g.add(cyl(r*1.02,1.4,DARK,{seg:56}));put(g,knurl(r*.93,h-2.4,44,KN,{w:.8,d:.7,gap:.2}),0,0,1.4);put(g,cyl(r*.93,1,UPM,{seg:56,top:r*.86}),0,0,h-1);put(g,box(.8,r*.42,.2,WHITE),0,r*.6,h);for(let i=0;i<=20;i++){const t=(225-i*13.5)*rad,L=i%10==0?2:.8,b=box(L,.6,.15,WHITE);b.rotation.z=t;put(g,b,Math.cos(t)*(r*1.2+1),Math.sin(t)*(r*1.2+1),.05)}return g};
const btn=(p,r,m=DARK)=>{const g=G(p);g.add(ring(r,r*.84,1.6,MET2));put(g,cyl(r*.82,2.4,m,{seg:56,top:r*.78}),0,0,0);return g};

/* ---------- main control base ---------- */
const OUT=[[-120,-104.5],[120,-104.5],[120,67.2],[82.6,104.5],[-82.6,104.5],[-120,67.2]],INN=[[-120,-104.5],[120,-104.5],[120,52],[67.5,104.5],[-67.5,104.5],[-120,52]];
const deck=(P,h,m,b)=>{const g=pl(P.map(([x,z])=>[x,-z]),h,m,b);g.rotation.x=-Math.PI/2;return g};
{const g=G(root);put(g,deck(OUT,82,BODY,.6),0,-86,0);put(g,deck(OUT,5,UPM,.8),0,-91,0);put(g,deck(OUT,3.4,UPM,.5),0,-5,0);put(g,deck(INN,3,BODY,.8),0,-2.8,0);
 const t=TOP(g,0,0,.2);const s=(a,b)=>hexs(t,X(a),-Z(b),3.6);for(const a of [393,619,883,1109])s(a,168);for(const a of [345,1156])for(const b of [246,435,637])s(a,b);for(const [a,b] of [[366,767],[446,847],[1135,767],[1055,847]])s(a,b);
 put(t,txt('MASTER WHEELS',4.6),0,-Z(304),0);
 for(const s of [1,-1]){const f=dirG(g,s*101,-45,86,[s,0,1]);put(f,rb(44,60,1.6,2,UPM,.5),0,0,0);for(const q of [-1,1])hexs(f,q*17,36,1,3.4)}
 for(const s of [1,-1])for(const q of [-1,1]){const r=dirG(g,s*(q>0?100:42),q>0?-86:-86,-104.6,[0,0,-1]);put(r,cyl(3.2,.8,MET2,{seg:28}),0,0,0)}
 part('base',g,{zoom:18,n:[0,.8,1]})}
/* mounting holes on top */
{const e=TOP(root,X(751),Z(240),.3);e.add(rb(86.8,27.6,1.4,4,PLT,.5));for(const a of [638,751,864])put(e,ring(4.8,4,.2,DARK),X(a),-Z(216)+Z(240),1.4),put(e,cyl(4,.12,BLK),X(a),-Z(216)+Z(240),1.4);for(const a of [694,807])put(e,cyl(4.8,.15,BLK),X(a),-Z(264)+Z(240),1.4),put(e,cyl(3.3,.15,BLK),X(a),-Z(216)+Z(240),1.4);for(const a of [638,751,864])put(e,cyl(3.3,.15,BLK),X(a),-Z(264)+Z(240),1.4);part('holes',e,{zoom:8})}
/* mounting holes on the sides and the rear */
{const g=G(root);const five=(e,m)=>{e.add(pl([[-12,14.6],[-9.6,17.8],[4,19],[11.4,16],[11.4,-16],[4,-19],[-9.6,-17.8],[-12,-14.6]].map(([x,y])=>[x*m,y*1.45]).slice()[m>0?'slice':'reverse'](),9,PLT,.8));for(const y of [17,-17])put(e,cyl(4.9,.2,BLK),m*-3.2,y,9);put(e,cyl(3.2,.2,BLK),m*-3.4,0,9);for(const y of [8.6,-8.6])put(e,cyl(3.2,.2,BLK),m*5.4,y,9)};
 for(const s of [1,-1]){five(dirG(g,s*102.4,-45.6,-104.5,[0,0,-1]),s)}part('rholes',g,{zoom:12,n:[0,.1,-1]})}
{const g=G(root);for(const s of [1,-1]){const e=dirG(g,s*120,-45.6,28,[s,0,0]);for(const y of [17,-17])put(e,cyl(4.9,.2,BLK),-6,y,.1),put(e,ring(5.8,4.9,.3,MET2),-6,y,0);for(const y of [17,-17,0])put(e,cyl(3.2,.2,BLK),y?10:2,y?y*.55:0,.1),put(e,ring(4,3.2,.3,MET2),y?10:2,y?y*.55:0,0)}part('sholes',g,{zoom:12,n:[1,.2,.5]})}
/* handles */
for(const s of [1,-1]){const g=G(root,s*101.8,0,-21.6);const L=73.2;lim(g,-10.8,10.8,38,49,-L,L,BODY,3,1.6);for(const q of [1,-1])lim(g,-10.8,10.8,-1,44,q>0?L-20:-L,q>0?L:-L+20,BODY,3,1.6);part(s>0?'handr':'handl',g,{zoom:12,n:[s*.5,.7,1]})}
/* buttons and knobs of the base */
{const lab=(a,b,s,h=2.6)=>{const t=TOP(root,X(a),Z(b),.3);t.add(txt(s,h));return t};
 lab(475,364,'C1');lab(475,467,'C2');lab(475,571,'C3');lab(553,336,'MOTION CTRL',2);lab(551,364,'REC');lab(554,466,'PLAY/STOP',2.1);lab(553,571,'RECENTER',2.3);lab(988,710,'REC',3.2);
 for(const [i,b] of [['c1',398],['c2',502],['c3',605]]){const e=TOP(root,X(476),Z(b),.2);btn(e,6);part(i,e,{zoom:5,press:.02,n:[0,-.3,1]})}
 {const f=TOP(root,X(553),Z(441),.1);const o=rrect(22.2,54.6,2.4),i=rrect(21,53.4,2);f.add(cutout(o,[i],.25,LIGHT,0))}
 for(const [i,b] of [['mrec',398],['mplay',502]]){const e=TOP(root,X(551),Z(b),.2);btn(e,6);part(i,e,{zoom:5,press:.02,n:[0,-.3,1]})}
 {const e=TOP(root,X(551),Z(605),.2);btn(e,7.1);put(e,ring(5.6,5,.2,MET),0,0,2.4);part('recen',e,{zoom:5,press:.02,n:[0,-.3,1]})}
 {const e=TOP(root,X(514),Z(752),.2);btn(e,8.8);put(e,ring(6.2,5.4,.3,MET),0,0,2.4);part('power',e,{zoom:5,press:.02,n:[0,-.3,1]});const i=TOP(root,X(514),Z(706),.3);const P=arc(0,0,2.3,130,410,16);for(let j=0;j<P.length-1;j++){const [a,b]=P[j],[c,d]=P[j+1],w=box(Math.hypot(c-a,d-b)+.2,.5,.15,WHITE);w.rotation.z=Math.atan2(d-b,c-a);put(i,w,(a+c)/2,(b+d)/2,0)}put(i,box(.5,2.6,.15,WHITE),0,1.5,0)}
 {const e=TOP(root,X(988),Z(752),.2);btn(e,8.8,RED);part('camrec',e,{zoom:5,press:.02,n:[0,-.3,1]})}
 for(const [i,b,l,t] of [['c4',289,'C4 | PAN ACCEL',242],['c5',405,'C5 | TILT ACCEL',359],['c6',523,'C6 | ROLL ACCEL',476]]){lab(988,t-1,l,2.1);const e=TOP(root,X(988),Z(b),.2);knob(e,9.1,17);part(i,e,{zoom:6,n:[0,-.5,1]})}
 {lab(988,590,'ROLL ANGLE',2.4);const e=TOP(root,X(988),Z(645),.2);knob(e,10.7,17.4);part('rang',e,{zoom:6,n:[0,-.5,1]})}
 {const e=TOP(root,0,Z(826),.2);e.add(cyl(17.2,2,DARK,{seg:72}));put(e,knurl(16.6,12.4,60,KN,{w:1,d:.8,gap:.2}),0,0,2);put(e,cyl(16.8,1.6,UPM,{seg:72,top:15.6}),0,0,14.2);part('anglek',e,{zoom:7,n:[0,-.6,1]});
  for(const [s,a0] of [['UNLOCK',146],['LOCK',62]])[...s].forEach((c,i)=>{const a=(a0-i*(s.length>4?9:8.6))*rad,t=TOP(root,Math.cos(a)*21,Z(826)-Math.sin(a)*21,.3);const w=txt(c,2.7);w.rotation.z=a-Math.PI/2;t.add(w)})}}
/* on-board panel */
{const P=TOP(root,X(751),Z(525),.2),x=a=>(a-751)*.2847,y=b=>(525-b)*.2847;P.add(rb(85.2,117.4,2,4,UPM,.8));for(const a of [625,877])for(const b of [343,707])hexs(P,x(a),y(b),3.4).position.z=2*S;
 put(P,txt('LOCK',2.4),x(655),y(631),2.1);put(P,txt('PAUSE',2.4),x(858),y(631),2.1);{const a=pl([[1.2,1.2],[1.2,-1.2],[-1.2,0]],.12,WHITE,0);put(P,a,x(631),y(631),2.1)}
 for(const s of [-1,1]){const f=G(P,s*30.4,y(470.5),2);f.add(cutout(rrect(9.4,59.6,2.4),[rrect(8.2,58.4,2)],.3,DARK,0))}part('panel',P,{zoom:9,n:[0,-.4,1]});
 const at=(a,b)=>TOP(root,X(a),Z(b),2.2);
 {const e=at(751,478);e.add(rb(45.3,73.4,.9,1.6,BLK,.2));put(e,rb(37,61.5,.3,.4,LENS,.05),0,(478-470)*.2847,.9);part('screen',e,{zoom:8,n:[0,-.3,1]})}
 for(const [i,a,b,m] of [['pmode',644,405,386],['pback',644,537,554],['pfoll',858,405,386],['ptog',858,537,554]]){const e=at(a,b);e.add(rb(5.2,18.4,1.5,1.4,DARK,.5));put(e,rb(1.3,5.4,.2,.6,WHITE,.05),0,(b-m)*.2847,1.5);part(i,e,{zoom:5,press:.015,n:[0,-.3,1]})}
 {const e=at(650,664);e.add(cutout(rrect(17,10.6,5.2),[rrect(14.4,8,3.9)],1,MET2,.1));e.add(rb(14.4,8,.3,3.9,BLK,.05));put(e,rb(5,7,2.4,.6,KN,.4),1,0,.2);for(let i=0;i<5;i++)put(e,box(.4,6,.5,MID),-.8+i*.9,0,2.5);part('lock',e,{zoom:5,n:[0,-.4,1]})}
 {const e=at(751,664);e.add(cyl(11.1,1,DARK,{seg:64}));put(e,knurl(10.6,6,52,KN,{w:.8,d:.7,gap:.2}),0,0,1);put(e,cyl(10.7,1.2,UPM,{seg:64,top:9.8}),0,0,7);part('jog',e,{zoom:6,press:.02,n:[0,-.6,1]})}
 {const e=at(860,664);e.add(ring(6.4,4.4,1.2,MET2));put(e,cyl(4.2,2,DARK),0,0,0);put(e,ring(3.2,2.7,.2,MET),0,0,2);part('pause',e,{zoom:5,press:.015,n:[0,-.3,1]})}}

/* ---------- wheel and control modules: one drawing (p. 6), three places ---------- */
const mod=(M,R,rot,x,z,lab)=>{const o=G(root,x,0,z);o.rotation.y=rot;const q=.3067,mx=a=>(a-550)*q,mz=b=>(b-166)*q;
 const id=s=>s+R,gz=o;
 {const g=G(o);const sh=[[-46,-5],[46,-5],[46,-86],[-46,-86]];lim(g,-46,46,-86,-5,0,8.6,BODY,2,.6);lim(g,-45.6,45.6,-85.6,-5.4,8.4,76,BODY,2,.6);lim(g,-46,46,-86,-5,76,80,UPM,3,1.4);
  for(const s of [1,-1])for(const a of [29.6,50.5]){const e=dirG(g,s*45.6,-45.6,a,[s,0,0]);e.add(ring(8.6,6.4,1.6,MET2));e.add(cyl(6.4,.8,DARK));put(e,cyl(3.6,.4,BLK,{seg:6}),0,0,.8);for(let i=0;i<4;i++)put(e,box(1.6,3,1.7,DARK),Math.cos(i*1.571+.785)*7.4,Math.sin(i*1.571+.785)*7.4,0)}
  const t=TOP(g,0,mz(323),-4.6);t.add(txt('CONTROL '+lab,3));part(id('mod'),g,{zoom:12,n:[1,1.1,-.1]})}
 {const g=TOP(o,0,mz(260.5),-4.9);g.add(rb(86.2,32.8,1.4,3,UPM,.5));for(const a of [443,656])for(const b of [224,297])hexs(g,mx(a),(260.5-b)*q,3).position.z=1.4*S;for(const [a,b,s,h] of [[480,220,'SPEED',2.5],[550,226,'NORMAL',2.3],[620,221,'SMOOTH',2.3],[550,296,'REVERSE',2.3]])put(g,txt(s,h),mx(a),(260.5-b)*q,1.5);part(id('mpan'),g,{zoom:8,n:[0,-.4,1]})}
 for(const [i,a] of [['spd',480],['smo',620]]){const e=TOP(o,mx(a),mz(266),-3.4);knob(e,9,16.8);part(id(i),e,{zoom:6,n:[0,-.7,1]})}
 {const e=TOP(o,mx(550),mz(260),-3.4);e.add(rb(13.6,15.4,.8,3,DARK,.3));put(e,cyl(4.6,2.4,MET2,{seg:6}),0,0,.6);put(e,cyl(3,3.4,MET),0,0,.6);const w=G(e,0,0,3);w.rotation.x=-.32;w.add(cyl(1.7,10,CHR,{top:2.4}));part(id('dir'),e,{zoom:5,n:[.3,-.3,1]})}
 {const e=TOP(o,0,mz(385.5),-5);e.add(cyl(9,26,DARK,{seg:56}));put(e,rb(54.9,21,4.6,10.2,BODY,1.2),0,0,26);for(const a of [494,550]){put(e,ring(3.6,2.6,.3,MET2),mx(a),0,30.6);put(e,cyl(2.6,.2,BLK,{seg:6}),mx(a),0,30.6)}part(id('dmp'),e,{zoom:7,n:[.3,-.6,1]});
  [...'TIGHTEN'].forEach((c,i)=>{const a=(66-i*6.4)*rad,t=TOP(o,mx(560)+Math.cos(a)*27-6,mz(385.5)-Math.sin(a)*14.6,-4.7);const w=txt(c,2.3);w.rotation.z=a*.6-.6;t.add(w)})}
 {const c=dirG(o,0,-45.6,80,[0,0,1]);c.add(cyl(27.8,5,DARK,{seg:72}));put(c,cyl(34.3,8,PLT,{seg:96}),0,0,2.6);
  /* rim turned from a section, dish with a flat face */
  put(c,lathe([[72,10.8],[78,10.4],[81.4,12],[82.6,16],[82.6,22],[81.4,26.2],[78,27.7],[73,27.2],[69.6,24],[66,20.4],[40,16.8],[33,16.8],[33,12.6],[66,13.4],[72,10.8]].map(([r,z])=>[r*S,z*S]),CHR),0,0,0);put(c,lathe([[69,23.4],[65.6,20.8],[40,17.3],[30,17.3]].map(([r,z])=>[r*S,(z+.2)*S]),DARK),0,0,0);
  const n=G(c,0,0,17);{const P=arc(0,0,32.6,0,360,96).slice(0,-1).map(([a,b],i)=>{const r=(i%8<2?.955:1);return [a*r,b*r]});n.add(pl(P,8.4,DARK,1))}put(n,cyl(25,3,BODY,{seg:72}),0,0,8.2);put(n,cyl(17,1,DARK,{seg:64}),0,0,11);for(const s of [1,-1])put(n,pl(arc(0,0,14.6,s>0?20:200,s>0?160:340,24),1,BLK,.1),0,0,11.4);
  /* crank */
  const h=G(c,0,70,0);put(h,rb(22,13,4,6,CHR,1.2),0,0,24.6);put(h,lathe([[0,28],[9.1,28],[9.1,34],[7.8,39],[7.2,46],[7.6,53],[9.6,60],[11,68],[11.3,80.5],[10.6,83],[0,83]].map(([r,z])=>[r*S,z*S]),DARK),0,0,0);put(h,ring(7.9,7,1,MET2),0,0,43);put(h,ring(8.6,7.6,.8,MET2),0,0,56);part(id('whl'),c,{zoom:12,n:[.6,.4,1]})}};
mod(0,'1',-Math.PI/2,-120,-53,'I');mod(0,'2',0,0,104.5,'II');mod(0,'3',Math.PI/2,120,-53,'III');
/* scale of the angle of module II */
{const e=G(root);const a=pl([...arc(0,0,46,-118,-62,20),...arc(0,0,20,-62,-118,8)],2.4,UPM,.3);const h=G(e,0,-5.8,68);h.rotation.x=-Math.PI/2;h.add(a);for(const [s,t] of [['15',-105],['0',-90],['15',-75]]){const w=TOP(e,Math.cos(t*rad)*42,68-Math.sin(t*rad)*42,-3.2);w.add(txt(s,2.4))}part('scale',e,{zoom:6,n:[0,1,.6]})}

/* ---------- radio transmission module ---------- */
{const Q=G(root),g=G(Q);base=Q;const P=[[-57.5,0],[57.5,0],[57.5,17],[52,21],[-52,21],[-57.5,17]];const m=pl(P,35,BODY,1.2);m.rotation.x=-Math.PI/2;put(g,m,0,-41,-104.5);
 for(const s of [1,-1]){lim(g,s*38-11,s*38+11,-41,-21,-137,-122,BODY,3,1.2);const c=dirG(g,s*38,-22,-133,[0,1,0]);c.add(cyl(7.4,2,MET2));}
 {const e=dirG(g,0,-15.3,-125.5,[0,0,-1]);e.add(rb(29.6,5.6,.6,.6,LIGHT,.1));const t=k.text('2.4GHz/5.8GHz',{h:2.4*S,color:'#222'});put(e,t,0,0,.7)}part('rf',g,{zoom:10,n:[.4,.5,-1]});
 {const e=G(Q);for(const s of [1,-1]){const c=dirG(e,s*52.4,-16.3,-125,[0,0,-1]);c.add(cyl(3,8,MET2));put(c,knurl(5.3,15,26,KN,{w:.7,d:.5}),0,0,6);put(c,cyl(2.4,.3,BLK,{seg:6}),0,0,21)}part('rfscr',e,{zoom:8,n:[.4,.4,-1]})}
 {const e=G(Q);for(const s of [1,-1]){const c=dirG(e,s*38,-21,-133,[0,1,0]);put(c,knurl(7,13.6,28,KN,{w:.8,d:.6}),0,0,0);put(c,cyl(6.4,3,DARK),0,0,13.4);put(c,rb(11,11,51,3,BLK,1),0,0,16);put(c,cyl(6.6,88,BLK,{top:6.4,seg:40}),0,0,66);put(c,cyl(6.4,2.6,BLK,{top:5,seg:40}),0,0,154)}part('ant',e,{zoom:15,n:[.3,.2,-1]})}
 k.extra('norf',Q,true);base=root}

/* ---------- rear: ports and battery bay ---------- */
{const r=(a,b,z=-104.5)=>dirG(root,RX(a),RY(b),z,[0,0,-1]);const L=(a,b,s,h=2.2)=>{const e=r(a,b);put(e,txt(s,h),0,0,.1)};
 for(const [id,a,bb,frame] of [['dco1',587,[461,503],1],['dco2',881,[461,503],1]]){const e=r(a,482);e.add(cutout(rrect(22.4,42,2),[rrect(21.2,40.8,1.6)],.3,LIGHT,0));const g=G(e);for(const b of bb){const p=G(g,0,(482-b)*.5106,0);p.add(plug(8.2,6))}part(id,e,{zoom:6,n:[.2,.1,1]});L(a,440,'DC-OUT',2)}
 {const e=r(881,418);e.add(plug(8.2,4));part('dcin',e,{zoom:5,n:[.2,.1,1]});L(881,397,'DC-IN',2)}
 {const e=r(587,418);e.add(k.usbc?k.usbc():(()=>{const g=new T.Group;g.add(rb(11,4.6,.5,2.2,MET2,.1));put(g,rb(8.9,3.2,.2,1.5,BLK,.05),0,0,.5);put(g,rb(6.6,.8,.3,.2,DARK,.05),0,0,.6);return g})());part('usbc',e,{zoom:4})}
 {const e=r(622,487);e.add(rb(6.6,15,.5,.8,MET2,.1));put(e,rb(5,13.2,.2,.3,BLK,.05),0,0,.5);put(e,rb(1.8,11.6,.4,.1,WHITE,.05),-1,0,.6);part('usba',e,{zoom:4})}
 L(844,491,'DC-IN 12-27V',1.3);L(844,506,'DC-OUT 14.4V',1.3);
 const B=G(root);{const e=dirG(B,0,RY(500),-104.6,[0,0,-1]);const o=rrect(97.6,45.4,4),i=rrect(92,40,3);e.add(cutout(o,[i],3.4,UPM,.5));e.add(rb(93,41,.5,3,BLK,.1))}part('bay',B,{zoom:9,n:[.2,.1,-1]})}

/* ---------- stand with the mounting plate ---------- */
{const g=G(root);for(const s of [1,-1])for(const z of [62,-74]){const c=dirG(g,s*86,-91,z,[0,-1,0]);c.add(cyl(13.8,83.4,BODY,{seg:56}));put(c,ring(14.6,13,2,DARK),0,0,0)}
 const oc=[[-119,-72],[-88,-104],[88,-104],[119,-72],[119,62],[84,98],[-84,98],[-119,62]].map(([x,z])=>[x,-z]);
 const H=[];const c=(x,y,r)=>H.push(arc(x,y,r,0,360,20).slice(0,-1));for(const s of [1,-1])for(const q of [1,-1])for(let i=0;i<2;i++)for(let j=0;j<3;j++)c(s*(26+i*14),q*(24+j*13),j%2?4.8:3.2);for(let i=0;i<12;i++){const a=i*30*rad;c(Math.cos(a)*15.5,Math.sin(a)*15.5,2.6)}
 for(const s of [1,-1]){H.push(pill(-20,20,4.6,0).map(([a,b])=>[s*104+b,a]));H.push(pill(-20,20,4.6,s*82))}
 const p=cutout(oc,H,10.6,BODY,.8);p.rotation.x=-Math.PI/2;put(g,p,0,-185,0);part('foot',g,{zoom:16,n:[.8,.12,1]})}
return {root}};
