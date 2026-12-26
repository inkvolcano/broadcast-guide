/* DJI Ronin 2, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the floor, z = the right side of the camera (the housing with the GPS receiver).
 The pan axis is x = 0, z = 0. Widths and heights: DJI's straight front photo, scaled by the printed width of 350 mm and the centimetre marks on the bottom bar.
 Depths: the two parallel views on p. 4 of the manual. Touch panel: p. 21. Remote controller: p. 33 and 34. */
const RONIN2=(k)=>{
const T=k.T,S=.025,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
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
let base;const part=(id,o,p={})=>{const P=o.parent;if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const root=G(k.scene,0,-200,0);base=root;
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

/* ---------- grip: ring of tube, handle, hand stops, feet ---------- */
{const W=G(root),g=G(W),px=(a,b)=>[(400-a)*1.15,(718-b)*1.15],H=[[400,163],[350,163],[285,193],[230,197],[163,305],[160,558],[212,672],[252,692],[400,692]].map(([a,b])=>px(a,b));
 base=W;const C=smooth(H,46);for(const s of [1,-1])g.add(tube(C.map(([z,y])=>[0,y,s*z]),15.3,CF,32));
 for(const s of [1,-1]){const e=dirG(g,0,232,s*275.6,[0,1,0]);e.add(cyl(18.4,17,DARK,{seg:64}));put(e,cyl(18.4,17,DARK,{seg:64}),0,0,19);put(e,cyl(17.8,2.4,BLK,{seg:64}),0,0,16.8);for(let i=0;i<3;i++)put(e,ring(18.7,18.2,.6,BLK),0,0,4+i*4);for(let i=0;i<3;i++)put(e,ring(18.7,18.2,.6,BLK),0,0,23+i*4)}
 part('gripring',g,{zoom:26,n:[1,.1,-.4]});
 for(const s of [1,-1]){const hs=G(g,0,369,s*275.6),e=dirG(hs,0,-7,0,[0,1,0],[1,0,0]);const P=smooth([[-32,-22],[-36,0],[-32,22],[-14,33],[14,33],[32,22],[36,0],[32,-22],[20,-30],[-20,-30]],7);e.add(pl(P,13,BODY,2));put(e,pl(P.map(([a,c])=>[a*.98,c*.98]),2,DARK,.4),0,0,5.6);put(dirG(hs,33.2,-.5,0,[1,0,0]),rb(37,9,.8,3,DARK,.2));put(dirG(hs,34.1,-.5,0,[1,0,0]),txt('RONIN',6));const l=G(hs,-30.6,0,14);put(l,rb(5,6,18,1.4,MID,.4),0,0,-10);put(l,cyl(2,7,MET2,{seg:20}),0,0,-14);if(s>0)part('hstop',hs,{zoom:9,n:[1,.5,.2]});}
 for(const s of [1,-1]){const f=G(g,0,29.6,s*155);put(f,rb(34,38,30,4,BODY,1),0,-2.6,-15);const P2=dirG(f,36,-20,0,[0,1,0],[1,0,0]);P2.add(cyl(19,34,BODY,{seg:64}));put(P2,cyl(15,3.6,MID,{seg:48}),0,0,34);const L=G(f,36,-20,0);L.rotation.y=-s*15*rad;L.add(skin([[8,19,.4,34.4],[60,16,5,32.6],[150,12.6,13,29.2],[165,11,14.4,28.6]].map(([x,w,b,h])=>[[x,b,-w],[x,h-2,-w],[x,h,-w+2],[x,h,w-2],[x,h-2,w],[x,b,w]]),BODY));const tp=dirG(L,88,31.7,0,[.038,1,0],[1,0,0]);tp.add(rb(18,108,.6,3,DARK,.2));if(s>0)part('feet',f,{zoom:12,n:[1,.7,.4]})}
 {const h=G(g);const c=dirG(h,-62,700,0,[1,0,0]);c.add(cyl(14.8,140,RUB,{seg:64}));put(c,cyl(17,9,BODY,{seg:64}),0,0,135);put(c,ring(12,10.6,.4,MET2),0,0,144);put(c,cyl(18.4,20,BODY,{seg:64}),0,0,-14);put(dirG(h,-76,700,0,[-1,0,0]),cyl(11,.6,DARK));const A=[[-79,700],[-79,690],[-60,646],[-22,640],[-22,652],[-42,660],[-56,692],[-56,700]],e=pl(A,15,BODY,1.4);e.position.z=-7.5*S;h.add(e);part('handle',h,{zoom:13,n:[.6,.5,-.8]})}
 {const h=G(g);lim(h,-29,29,622,650,-25.6,25.6,BODY,4,1.6);put(dirG(h,0,650,0,[0,1,0],[1,0,0]),rb(28,34,.5,2,BLK,.1));for(const x of [-21,21])for(const z of [-18,18])bolt(dirG(h,x,650,z,[0,1,0]),0,0,-.4,3.6);for(const s of [1,-1]){const e=dirG(h,0,630,s*25.6,[0,0,s]);e.add(cyl(19,16,BODY,{seg:8}));put(e,cyl(17.4,4,DARK,{seg:64}),0,0,16)}
  /* the clamp under it, with the release button in front */
  const q=dirG(h,-29,0,0,[1,0,0],[0,1,0]);q.add(pl([[-24,622],[24,622],[24,604],[16,604],[12,610],[-12,610],[-16,604],[-24,604]],58,BODY,.8));const r=dirG(h,29.6,615,0,[1,0,0]);r.add(rb(16,9,3.4,1.6,MID,.5));put(r,txt('RELEASE',2.2),0,0,3.5);part('hub',h,{zoom:10,n:[1,.4,-.4]})}
 k.extra('nogrip',W,true);base=root}

/* ---------- pan motor with the dovetail mount ---------- */
{const g=G(root);{const e=dirG(g,0,592,0,[0,1,0]);e.add(cyl(40,7,DARK,{seg:96}))}
 {const q=dirG(g,-38,0,0,[1,0,0],[0,1,0]);const d=G(g);const dv=pl([[-20,599],[20,599],[13,604.6],[18,610],[-18,610],[-13,604.6]],76,MET2,.5);q.add(dv);part('dove',dv,{zoom:9,n:[1,.6,-.5]})}
 /* lever that locks the grip */
 {const l=G(g,0,598,-29);lim(l,-22,22,-7,7,-9,3,BODY,2,.6);const e=dirG(l,0,0,-9,[0,0,-1]);e.add(rb(34,2.6,2.4,.6,MID,.2));const h=G(e,-17,0,1);h.add(rb(12,10,8,1.4,SILV,.5));put(dirG(l,0,7.4,-3,[0,1,0],[1,0,0]),txt('LOCK',3));part('griplev',l,{zoom:8,n:[0,.3,-1]})}
 const pan=G(g);
 {const P=[...arc(0,0,55,-46,46,20),[24,38],[-44,38],[-52,26],[-52,-26],[-44,-38],[24,-38]],e=dirG(pan,0,558,0,[0,1,0],[1,0,0]);/* local x = -z, y = x */e.add(pl(P.map(([x,z])=>[-z,x]),34,BODY,1.4))}
 {const e=dirG(pan,0,520,0,[0,1,0]);e.add(cyl(58.5,40,BODY,{seg:120,top:57.6}));put(e,cyl(54,4,DARK,{seg:96}),0,0,-3.6)}for(let i=0;i<8;i++){const a=(i*45+22.5)*rad,e=dirG(pan,Math.cos(a)*57.8,543,Math.sin(a)*57.8,[Math.cos(a),0,Math.sin(a)]);e.add(ring(4.8,3.9,.5,DARK));e.add(pl([...arc(0,2,4.4,0,180,14),[-4.4,-19],[4.4,-19]],.9,MID,.2));put(e,cyl(2.2,1,BLK),0,-16,.5)}
 {const t=dirG(pan,58.4,547,0,[1,0,0]);put(t,txt('RONIN',7.6),0,0,.2)}
 part('panm',pan,{zoom:12,n:[1,.2,-.5]});
 {const b=dirG(g,54.6,578,0,[1,0,0]);b.add(ring(1,.2,.1,BLK));b.add(pl(pill(-6.4,6.4,6.4),1.4,DARK,.3));const c=G(b,0,0,1.2);c.add(pl(pill(-5.2,5.2,4.6),1.4,MID,.4));put(c,ring(2.1,1.6,.2,WHITE),0,0,1.5);put(c,box(.5,2,.25,WHITE),0,.9,1.55);part('power',b,{zoom:7,press:.03})}
 {const c=dirG(g,31,577,-46.6,[.6,0,-.8]);c.add(plug(7.6,6));part('acca',c,{zoom:7,n:[0,.1,1]})}
 {const c=dirG(g,-24,585,-38.6,[0,0,-1]);c.add(cyl(6.4,5,MET2,{seg:6}));put(c,cyl(4.6,7,MET),0,0,5);put(c,cyl(3.4,.4,WHITE),0,0,12);put(c,cyl(.6,.6,GOLD,{seg:12}),0,0,12.2);for(const a of [0,Math.PI])put(c,cyl(.9,1.6,MET),Math.cos(a)*4.8,Math.sin(a)*4.8,8);part('sdiout',c,{zoom:7,n:[-.3,.2,1]})}
 {const c=dirG(g,-30,577,38.6,[0,0,1]);c.add(plug(9,8));part('dcin',c,{zoom:7,n:[-.3,.1,1]})}
 {const c=dirG(g,14,584,38.6,[0,0,1]);c.add(plug(7,6));part('accb',c,{zoom:7,n:[-.3,.1,1]})}
 {const w=G(g);for(const s of [1,-1]){const e=dirG(w,s>0?-8:2,561,s*39,[0,0,s]);e.add(cutout([[-12,0],[12,0],[10,10],[5,16],[-5,16],[-10,10]],[arc(0,8,4.6,0,360,28)],9,BODY,.6))}part('safe',w,{zoom:8,n:[.2,.5,-1]})}}
/* ---------- pan arm ---------- */
{const g=G(root);{const e=dirG(g,0,482,0,[0,1,0],[1,0,0]);e.add(pl([...arc(0,-6,45,-60,240,30).map(([a,c])=>[a,c+8]),[-30,-46],[30,-46]],36,BODY,1.4))}
 const a=G(g),se=[];for(let i=0;i<28;i++){const t=i/28*2*Math.PI;se.push([pw(Math.cos(t),3.4)*26.8,pw(Math.sin(t),3.4)*17])}
 a.add(beam(smooth([[146,503],[-147,503],[-195,374],[-196,264]],30),se,CF));
 for(const s of [1,-1]){a.add(tube(smooth([[-92,488.4],[-134,488],[-178.6,372],[-179.4,312]],22).map(([x,y])=>[x,y,s*23.6]),.9,RED2,8))}
 {const t=dirG(a,-153.4,436,0,[.94,-.35,0],[.35,.94,0]);const w=txt('RONIN',21,{});w.rotation.z=-Math.PI/2;w.material=w.material.clone();w.material.color.set('#5a5d60');put(t,w,0,-45,.4)}
 part('panarm',a,{zoom:20,n:[.3,.1,-1]});
 {const c=dirG(a,146,503,0,[1,0,0]);c.add(pl(se.map(([z,y])=>[z*.96,y*.96]),4,DARK,1.2));const kn=G(c,0,0,4);kn.add(cyl(14,11,MID,{seg:60}));for(let i=0;i<30;i++){const t=i/30*6.283;put(kn,box(.8,.8,9,BLK),Math.cos(t)*14,Math.sin(t)*14,5.5)}put(kn,ring(11,10,.4,WHITE),0,0,11);part('panknob',c,{zoom:8})}
 /* pan axis lock on the left */
 {const l=dirG(g,14,501,-45.4,[0,0,-1]);l.add(rb(12,30,1.6,2,DARK,.3));const h=G(l,0,-1,1.4);h.add(rb(9.4,18,2.2,1.4,MID,.4));put(h,rb(13,5.4,7,1,SILV,.5),0,-3.4,1.6);put(h,txt('LOCK',2.6),0,3.2,2.4);put(h,pl([[-1.6,0],[1.6,0],[0,2.2]],.2,WHITE,0),0,5.2,2.3);part('panlock',l,{zoom:7})}
 /* lever of the pan clamp on the right */
 {const l=dirG(g,8,489,44,[0,0,1]);l.add(rb(36,5,2.4,1,DARK,.3));const h=G(l,8,0,2);h.add(rb(30,2.6,2.4,.6,MID,.2));put(h,rb(13,10.6,6.4,1.4,SILV,.5),20,0,-.4);put(l,txt('LOCK',2.8),-4,5,.6);part('panlev',l,{zoom:8})}}
/* ---------- built-in touch panel on the back of the arm. .2 mm per pixel of the drawing on p. 21 ---------- */
const PN=dirG(root,-186,447,0,[-.936,.352,0],[.352,.936,0]);
{const g=G(PN),W=30;const O=smooth([[-25.6,68.6],[0,71],[25.6,68.6],[30.4,58],[30.4,-58],[25.6,-68.6],[0,-71],[-25.6,-68.6],[-30.4,-58],[-30.4,58]],4);g.add(pl(O,9,BODY,1.2));for(const [x,y] of [[-24.4,57],[24.4,57],[-20,-58],[20,-58]])bolt(g,x,y,8.7,2.4);
 {const s=G(g,0,22.2,9.1);s.add(rb(44.8,64.2,.8,1.4,BLK,.2));put(s,k.screen(36*S,53*S,960,(c,w,h,st)=>R2_UI.draw(c,w,h,st)),0,.2,.95);part('screen',s,{zoom:9})}
 const bt=(id,x,y)=>{const b=G(g,x,y,9);b.add(rb(19.4,6.4,.6,1.2,DARK,.2));const c=G(b,0,0,.4);c.add(rb(17.6,4.8,1,1,MID,.3));put(c,rb(4.6,1,.2,.45,WHITE,.02),x<0?-4.6:4.6,0,1);part(id,b,{zoom:7,press:.02})};
 bt('bmount',-11.8,59.6);bt('bfollow',11.8,59.6);bt('bback',-11.8,-15.4);bt('btoggle',11.8,-15.4);
 {const j=G(g,0,-33.4,9);j.add(ring(14.4,13.6,.7,DARK));const w=G(j);w.add(cyl(13.4,2.6,MID,{top:12.4}));for(let i=0;i<48;i++){const t=i/48*6.283,b=box(.55,3.6,.5,BLK);b.rotation.z=t-Math.PI/2;put(w,b,Math.cos(t)*10.2,Math.sin(t)*10.2,2.6)}part('jog',w,{zoom:7,n:[.3,.2,1]});const o=G(j,0,0,1.8);o.add(cyl(6.2,2,DARK,{top:5.8}));part('ok',o,{zoom:7,press:.02})}
 {const l=G(g,-13.6,-49.8,9);l.add(pl(pill(-3.4,3.4,3.2),.5,BLK,.1));const h=G(l,-1.6,0,.3);h.add(pl(pill(-2.4,2.4,2.6),1.6,MID,.4));part('lockbtn',l,{zoom:7})}
 {const b=G(g,13.6,-49.6,9);b.add(ring(4.7,4,.6,DARK));const c=G(b);c.add(cyl(3.8,1.4,MID,{top:3.5}));part('pause',b,{zoom:7,press:.015})}
 part('panel',g,{zoom:12});
 /* antenna strips on both sides, with the USB-C port and the D-Bus port below them */
 const an=G(PN);for(const s of [1,-1]){const e=dirG(an,s*30.6,11,-7,[s,0,0],[0,1,0]);e.add(pl([[-8,-31],[8,-31],[8,27],[2,32],[-8,32]].map(([a,c])=>[a*(s>0?1:-1),c]),5.6,BODY,.8));for(const y of [24,-26])bolt(e,(s>0?1:-1)*-1,y,5.5,1.8)}part('ant',an,{zoom:11,n:[1,.1,.4]});
 for(const s of [1,-1]){const e=dirG(PN,s*30.6,-33,-7,[s,0,0],[0,1,0]);e.add(rb(16,25,3.4,1.6,BODY,.6));put(e,rb(10.6,19,1.1,1.4,RUB,.3),0,1.4,3.3);if(s<0){const u=G(e,0,1.4,4.4);put(u,box(5.4,.45,.12,WHITE));put(u,pl([[2.6,1],[4.2,0],[2.6,-1]],.12,WHITE,0));put(u,cyl(.75,.14,WHITE,{seg:12}),-2.7,0,0)}part(s<0?'usbc':'dbus',e,{zoom:7})}}
/* ---------- battery mount with two batteries ---------- */
{const W=G(root),g=G(W);const m=G(g);lim(m,-200,-58,521,609,-21.6,21.6,BODY,4,1);lim(m,-62,-50,532,600,-24,24,DARK,2,.6);
 base=W;{const e=dirG(m,-200,565,0,[-1,0,0]);for(const [x,y] of [[-15,38],[15,38],[-15,-38],[15,-38]])bolt(e,x,y,-.2,2.6)}part('bmnt',m,{zoom:12,n:[-1,.7,.5]});
 {const w=G(g);for(const y of [593,536]){const e=dirG(w,-200,y,0,[-1,0,0]);e.add(rb(19,21,1.4,2.4,DARK,.4));put(e,rb(14,16,.3,2,BLK,.05),0,0,1.4);for(const x of [-3.2,3.2])put(e,cyl(1.5,.6,GOLD,{seg:20}),x,0,1.6)}part('ptap',w,{zoom:9,n:[0,.1,1]})}
 {const c=dirG(g,-200,565,0,[-1,0,0]);c.add(plug(9.4,8));part('dcout',c,{zoom:8})}
 const T0=(x,z)=>dirG(g,x,609,z,[0,1,0],[1,0,0]);
 {const b=T0(-80,0);b.add(rb(28,12,1.8,2,MID,.5));for(let i=0;i<4;i++)put(b,box(20,.8,.4,BLK),0,-3+i*2,1.8);part('bmrel',b,{zoom:8,press:.02})}
 {const b=T0(-113,0);b.add(rb(15,9,1.4,2,DARK,.3));put(b,ring(2.1,1.6,.2,WHITE),0,0,1.4);put(b,box(.5,2,.25,WHITE),0,.9,1.4);part('power2',b,{zoom:8,press:.02})}
 {const w=G(g);for(const z of [10.6,-10.6]){const b=dirG(w,-148,609,z,[0,1,0],[1,0,0]);b.add(rb(15,20,1.8,2,MID,.5));for(let i=0;i<4;i++)put(b,box(10,.8,.4,BLK),0,-6+i*4,1.8)}part('eject',w,{zoom:8,n:[0,0,1]})}
 const bat=G(g);for(const s of [1,-1]){lim(bat,-190,-66,527,603,s>0?21.6:-33,s>0?33:-21.6,DARK,3,1);lim(bat,-188,-68,529,601,s>0?32.6:-50,s>0?50:-32.6,BODY,5,2.4);const e=s>0?G(bat,-128,565,50.1):Lz(bat,-128,565,-50.1),f=s>0?1:-1;
  for(const P of [[[-50,28],[4,28],[-34,-28],[-50,-28]],[[14,28],[42,28],[42,-28],[-24,-28]]]){const Q=P.map(([x,y])=>[x*f,y]);e.add(pl(smooth([...Q,Q[0]].slice(0,-1),0),.5,MID,.2));const u=Q.map(([x,y])=>[x,y]);const cx=u.reduce((a,b)=>a+b[0],0)/4,cy=u.reduce((a,b)=>a+b[1],0)/4;put(e,pl(u.map(([x,y])=>[cx+(x-cx)*.88,cy+(y-cy)*.88]),.5,BODY,.1),0,0,.3)}
  }part('batt',bat,{zoom:13,n:[-.7,.3,1]});
 {const w=G(g);for(const s of [1,-1]){const e=s>0?G(w,-79,565,50):Lz(w,-79,565,-50);for(let i=0;i<4;i++)put(e,cyl(1.1,.3,WHITE,{seg:20}),0,18-i*6,.1);const c=G(e,0,-21,.1);c.add(ring(4.4,3.7,.4,DARK));c.add(cyl(3.5,.7,MID))}part('blevel',w,{zoom:8,n:[0,0,1]})}
 k.extra('nobat',W,true);base=root}
/* ---------- roll motor ---------- */
{const g=G(root),m=dirG(g,-198,264,0,[-1,0,0]);m.add(cyl(42.4,22,MOT,{seg:120}));put(m,cyl(42.4,5,MOT,{seg:120,top:37}),0,0,22);put(m,cyl(19,1,CAP),0,0,26.6);mscrew(G(m,0,0,26.4),28,[45,135,225,315]);for(const a of [45,135,225,315]){const e=dirG(m,Math.cos(a*rad)*42,Math.sin(a*rad)*42,11,[Math.cos(a*rad),Math.sin(a*rad),0],[0,0,1]);e.add(pl(pill(-3,3,3.6).map(([x,y])=>[y,x]),1,DARK,.2))}put(dirG(g,-198,264,0,[1,0,0]),cyl(40,30,MOT,{seg:120}));put(dirG(g,-168,264,0,[1,0,0]),cyl(36,14,DARK,{seg:96}));part('rollm',g,{zoom:13,n:[-1,.2,-.4]});
 const p=dirG(root,-156,264,0,[1,0,0]);{const P=smooth([[-22,34],[22,34],[34,22],[34,-22],[22,-34],[-22,-34],[-34,-22],[-34,22]],6);p.add(pl([...P,P[0]].slice(0,-1),29,BODY,1.6))}for(const [x,y] of [[-21,21],[21,21],[21,-21],[-21,-21]])bolt(p,x,y,28.6,3.2);put(p,ring(16,14.6,.6,DARK),0,0,29);put(p,cyl(10,2,DARK),0,0,29);put(p,pl([[-3.6,-2.6],[3.6,-2.6],[0,3.8]],.4,MID,.1),0,0,31);part('rollhub',p,{zoom:10});
 const l=G(p,0,-25,29.4);l.add(cyl(3.6,2.4,MET2));const h=G(l,0,0,1.4);h.rotation.z=-.6;h.add(pl([[-3,2],[3,2],[4.6,-6],[7,-13],[-4,-13],[-5,-7]],2,SILV,.4));part('rolllock',l,{zoom:7})}
/* ---------- roll arm ---------- */
{const g=G(root);const o=smooth([[-152,0],[-152,46],[-112,150],[26,150]],26),n1=smooth([[-132,0],[-132,42],[-95,130],[26,130]],22);
 for(const s of [1,-1]){const e=dirG(g,0,246,0,[0,1,0],[1,0,0]);/* local x = -z, y = x */e.add(pl([...o,...n1.reverse()].map(([x,z])=>[-s*z,x]),36,CF,1.6));n1.reverse();for(const y of [281.6,246.4])g.add(tube(n1.map(([x,z])=>[x,y,s*(z-.1)]),.8,RED2,8))}
 {const q=smooth([[-153,30],[-153,46],[-112,151],[-66,151]],26),e=dirG(g,0,248.6,0,[0,1,0],[1,0,0]);e.add(pl([...q,...q.map(([x,z])=>[x+1.6,z-1]).reverse()].map(([x,z])=>[-z,x]),30.8,RUB,.3))}part('rollarm',g,{zoom:18,n:[-1,.3,.3]});
 const b=G(root);for(const s of [1,-1]){lim(b,-6,38,243,285,s>0?125:-154,s>0?154:-125,BODY,2,1);const e=s>0?G(b,16,264,154):Lz(b,16,264,-154);for(const x of [-15,15])for(const y of [15,-15])bolt(e,x,y,-.3,3.4)}part('rollext',b,{zoom:11,n:[-.4,.5,-1]})}
/* ---------- tilt axis: motor on the left, housing with the GPS receiver on the right ---------- */
{const g=G(root),m=dirG(g,68,262,-131,[0,0,-1]);m.add(cyl(42.4,33,MOT,{seg:120}));put(m,cyl(42.4,3.4,MOT,{seg:120,top:39}),0,0,33);put(m,cyl(33,9,MOT,{seg:120,top:31}),0,0,36);put(m,ring(14.4,13.8,.3,BLK),0,0,45);put(m,cyl(13.6,.4,CAP),0,0,45);mscrew(G(m,0,0,44.8),23.4,[45,135,225,315]);for(const a of [45,135,225,315]){const e=dirG(m,Math.cos(a*rad)*42,Math.sin(a*rad)*42,16,[Math.cos(a*rad),Math.sin(a*rad),0],[0,0,1]);e.add(pl([...arc(0,-9,3.6,180,360,12),...arc(0,11,3.6,0,180,12)],1.2,DARK,.3));const s=dirG(m,Math.cos(a*rad)*37,Math.sin(a*rad)*37,36,[0,0,1]);bolt(s,0,0,-.4,2.4)}lim(g,24,70,244,284,-150,-128,BODY,2,1);part('tiltm',g,{zoom:12});
 const h=G(root),B=G(h,0,0,132);{const P=smooth([[36,286],[96,286],[104,272],[104,245],[96,231],[36,231],[30,240],[30,277]],5);put(B,pl([...P,P[0]].slice(0,-1),38,BODY,1.6))}{const e=dirG(h,66,258,170.4,[0,0,1]);e.add(rb(52,44,1.6,4,DARK,.4));put(e,txt('RONIN',7),0,0,1.7)}part('tiltbox',h,{zoom:12});
 {const e=dirG(root,66,286,152,[0,1,0],[1,0,0]);e.add(rb(32,52,1.6,2,BODY,.5));put(e,rb(26,20,1.6,2,DARK,.4),0,12,1.4);put(e,rb(26,18,1.4,2,DARK,.4),0,-13,1.4);put(e,txt('GPS',4),0,12,3.1);part('gps',e,{zoom:8})}
 {const e=dirG(root,103.8,258,151,[1,0,0]);e.add(rb(19,10.6,1.2,1.4,DARK,.3));const s=G(e,-4.2,0,1);s.add(rb(9,9,2.6,1,SILV,.4));for(let i=0;i<3;i++)put(s,box(.6,7,.4,MET2),-2+i*2,0,2.6);put(e,txt('LOCK',2.8),4.8,0,1.2);part('tiltlock',e,{zoom:7})}}
/* ---------- camera cage ---------- */
{const cage=G(root);
 for(const s of [1,-1]){const u=G(cage,0,0,0);const z0=s*115;const e=dirG(u,68,140,z0,[0,1,0],[1,0,0]);e.add(pl([[-8,-11],[-5,-14],[5,-14],[8,-11],[8,11],[5,14],[-5,14],[-8,11]],262,CF,.6));
  const side=s>0?G(u,68,0,z0+8.2):Lz(u,68,0,z0-8.2);for(const [y0,y1] of [[166,206],[300,350]])put(side,pl(pill(-(y1-y0)/2,(y1-y0)/2,3.4).map(([x,y])=>[y,x]),.2,BLK,0),0,(y0+y1)/2,0);
  const fr=dirG(u,82,0,z0,[1,0,0]);for(let i=0;i<=24;i++)put(fr,box(i%5?2.4:4.2,.35,.1,WHITE),0,300+i*2.5,.1);
  const f=dirG(u,68,142,z0,[0,-1,0]);f.add(cyl(11.4,14,RUB,{seg:48}));put(f,cyl(11.6,1.2,RED2,{seg:48}),0,0,-.6)}
 part('upright',cage,{zoom:20,n:[.8,.1,-.5]});
 /* clamps around the uprights, with their levers */
 const cl=G(root);for(const s of [1,-1]){lim(cl,46,96,246,286,s>0?103:-131,s>0?131:-103,BODY,2.4,1);const e=dirG(cl,96,266,s*115,[1,0,0]);put(e,txt('UNLOCK',2.4),0,9,.1);put(e,txt('LOCK',2.4),0,-6,.1);const l=G(e,-s*0+8.6,0,1);put(l,rb(3.4,34,2.4,.8,SILV,.3),0,-6,0);put(l,rb(15,10,3.4,1.2,SILV,.4),-3.4,-26,.6)}part('tiltlev',cl,{zoom:12,n:[1,.1,.3]});
 /* SDI-in block on the inside of the right upright */
 {const b=G(root);lim(b,8,78,248,284,87,104,BODY,2,.8);lim(b,30,74,254,276,83,88,DARK,2,.5);const e=dirG(b,8,266,95.5,[-1,0,0]);for(const y of [9,-9])bolt(e,0,y,-.2,2);const c=dirG(b,58,248,95,[0,-1,0]);c.add(cyl(5.2,4,MET2,{seg:6}));put(c,cyl(4.4,7,MET),0,0,4);put(c,cyl(3.2,.4,WHITE),0,0,11);put(c,cyl(.6,.6,GOLD,{seg:12}),0,0,11.2);{const t=dirG(b,52,265,83,[0,0,-1]);put(t,txt('SDI-IN',4),0,0,.6)}part('sdiin',b,{zoom:9,n:[.7,-.2,-1]})}
 /* upper crossbar */
 const top=G(root);for(const s of [1,-1]){lim(top,52,84,378,406,s>0?103:-126,s>0?126:-103,BODY,3,1.2);{const e=dirG(top,68,397,s*102,[0,0,-s]);e.add(cyl(13,25,BODY,{seg:8}));put(e,cyl(11.6,4,BODY,{seg:8}),0,0,25)}}
 {const e=dirG(top,68,397,-80,[0,0,1]);e.add(pl(smooth([[-10,7],[10,7],[12,0],[10,-7],[-10,-7],[-12,0]],3),160,CF,.4))}for(const z of [40,-26]){const e=dirG(top,68,404,z,[0,1,0],[0,0,1]);put(e,pl(pill(-14,14,3).map(([x,y])=>[y,x]),.3,BLK,0),0,0,.05)}part('topbar',top,{zoom:14,n:[.8,.6,-.4]});
 {const w=G(root);for(const s of [1,-1]){const e=dirG(w,68,406,s*115,[0,1,0],[1,0,0]);e.add(pl(pill(-6,6,7.4).map(([x,y])=>[y,x*1.2]),9.6,MID,.8));put(e,pl([[-1.5,-1],[1.5,-1],[0,2]],.2,WHITE,0),0,4,9.7);const l=s>0?G(w,68,391,126):Lz(w,68,391,-126);l.add(pl(smooth([[-13,4],[0,7],[13,4],[13,-4],[0,-7],[-13,-4]],3),2,MID,.5))}part('toplev',w,{zoom:12,n:[.8,.8,-.5]})}
 {const w=G(root);lim(w,50,86,384,410,-9,23,BODY,2,.8);const e=dirG(w,68,410,7,[0,1,0]);e.add(cyl(15,13,MID,{seg:60}));put(e,cyl(15.1,1.4,RED2,{seg:60}),0,0,-.4);for(let i=0;i<36;i++){const t=i/36*6.283;put(e,box(.8,.8,10,BLK),Math.cos(t)*15,Math.sin(t)*15,7)}put(e,ring(10,9,.3,BLK),0,0,13);part('topknob',w,{zoom:9,n:[.6,.8,-.4]})}
 {const w=G(root);const q=dirG(w,20,0,7,[1,0,0],[0,1,0]);q.add(pl([[-11,372],[11,372],[11,380],[7,384],[-7,384],[-11,380]],106,BODY,.6));put(dirG(w,127,378,7,[1,0,0]),rb(12,5,.4,1,BLK,.05));{const e=dirG(w,14,374,7,[0,1,0],[1,0,0]);e.add(cutout([[-21,-20],[-16,-26],[16,-26],[21,-20],[21,20],[16,26],[-16,26],[-21,20]],[-12,-4,4,12].map(y=>pill(-13,13,2).map(([a,c])=>[a,c+y])),5,BODY,.4))}part('topplate',w,{zoom:10,n:[.8,-.5,-.5]})}
 /* bottom bar with a scale in centimetres */
 const bot=G(root);{const e=dirG(bot,54,0,0,[1,0,0],[0,1,0]);const P=[[-107,196],[-101,184],[-93,177],[107,177],[107,146],[124,146],[124,196],[116,196],[107,196]];
  const Q=[[124,196],[108,196],[106,184],[98,177],[-98,177],[-106,184],[-108,196],[-124,196],[-124,146],[-70,146],[-62,158],[62,158],[70,146],[124,146]];e.add(pl(Q,28,CF,1))}{const e=dirG(bot,82,168,0,[1,0,0],[0,1,0]);for(let i=-60;i<=60;i++)if(i%2==0)put(e,box(.35,i%10?2.2:4,.1,WHITE),i,5,1.1);for(let i=1;i<=6;i++)for(const s of [1,-1])put(e,txt(String(i),4),s*i*10,-2.4,1.1)}part('botbar',bot,{zoom:15,n:[1,.3,-.3]});
 {const c=dirG(root,53,160,108,[-1,0,0]);const b=G(root);lim(b,14,54,148,178,96,122,BODY,2,1);const e=dirG(b,14,163,109,[-1,0,0]);e.add(plug(7,6));const s=dirG(b,34,178,109,[0,1,0]);s.add(cyl(5,3,MET2,{seg:6}));put(s,cyl(4.6,7,MID),0,0,3);part('accc',b,{zoom:8,n:[-1,.3,.2]})}
 /* carriage and base plate */
 {const c=G(root);lim(c,46,102,149,190,-13,30,BODY,3,1);lim(c,12,100,178,190,-10,28,BODY,2,.8);put(dirG(c,102.4,184,8,[1,0,0]),rb(34,8,.4,1,DARK,.1));part('carriage',c,{zoom:9,n:[1,-.45,-.35]})}
 const kb=(id,x,y,z,r)=>{const e=dirG(root,x,y,z,[1,0,0]);e.add(cyl(r*.7,8,MET2));const n=G(e,0,0,8);n.add(cyl(r,14,MID,{seg:60}));for(let i=0;i<24;i++){const t=i/24*6.283;put(n,box(.7,.7,12,BLK),Math.cos(t)*r,Math.sin(t)*r,7)}put(n,ring(r*.72,r*.62,.3,WHITE),0,0,14);part(id,e,{zoom:8})};
 kb('rollknob',102,152,9,10.6);kb('tiltknob',114,180,3,8.6);
 {const b=G(root),q=dirG(b,18,0,8,[1,0,0],[0,1,0]);q.add(pl([[-20,199],[20,199],[15,192],[20,186],[-20,186],[-15,192]],127,MET2,.5));for(const s of [1,-1]){const e=dirG(b,0,197,8+s*19.8,[0,0,s]);for(let i=0;i<=22;i++)put(e,box(.35,i%5?1.4:2.4,.1,WHITE),s*(24+i*5),.2,.4)}{const e=dirG(b,145.4,193,8,[1,0,0]);for(const x of [-10,0,10])put(e,cyl(1.4,.3,BLK,{seg:16}),x,0,0)}
  lim(b,5,93,199,212,-24,40,BODY,4,1);{const t=dirG(b,49,212.2,8,[0,1,0],[1,0,0]);for(const x of [-18,0,18])t.add((()=>{const o=pl(pill(-30,30,3.4).map(([a,c])=>[c,a]),.4,BLK,0);o.position.x=x*S;return o})());for(const x of [-27,27])for(const y of [-34,-12,12,34])bolt(t,x,y,-.5,2)}part('baseplate',b,{zoom:12,n:[.8,.7,-.5]})}
 {const r=G(root);lim(r,74,100,190,211,-34,50,BODY,3,1);for(const z of [-22,38]){const e=dirG(r,96,200,z,[1,0,0]);e.add(cyl(7.5,152,CF,{seg:48}));put(e,cyl(7.6,5,MID,{seg:48}),0,0,151);put(e,cyl(4.6,.3,BLK),0,0,156)}for(const s of [1,-1]){const e=s>0?G(r,88,202,50):Lz(r,88,202,-34);e.add(cyl(5,6,MET2));const h=G(e,0,0,3);h.rotation.z=s>0?-2.3:2.3;h.add(pl([[-3.4,3],[3.4,3],[3,20],[-3,20]],3.4,SILV,.6));put(e,cyl(2.6,.4,BLK,{seg:6}),0,0,6)}part('rods',r,{zoom:13,n:[1,.5,-.6]})}
 {const s=dirG(root,18,184,-10,[0,0,-1]);s.add(cyl(3.4,12,MET2));put(s,cyl(4.2,4,MID),0,0,10);part('basesafe',s,{zoom:7,n:[-.8,.35,.7]})}
 const fl2=(id,x,y,z,t)=>{const l=dirG(root,x,y,z,[-1,0,0]);l.add(rb(30,4.6,2,1,DARK,.3));const h=G(l,6,0,1.6);h.add(rb(28,2.4,2.2,.6,MID,.2));put(h,rb(12,9,6,1.4,SILV,.5),18,0,-.4);put(l,txt('LOCK',2.6),-6,4.6,.5);part(id,l,{zoom:8})};
 fl2('tiltbase',11.6,184,16);fl2('rollbase',45.6,156,14);
 /* power hub */
 {const h=G(root);lim(h,14,82,166,198,-108,-58,BODY,5,2);{const e=dirG(h,82.4,182,-83,[1,0,0]);put(e,txt('RONIN 2',5),0,3.4,.3);put(e,txt('Power Hub',4.2),0,-4,.3)}const e=dirG(h,14,182,-83,[-1,0,0]);for(const x of [-12,12])for(const y of [8,-8]){const c=G(e,x,y,0);c.add(cyl(7,2.4,DARK,{seg:8}));put(c,ring(6,5,1.6,MET2),0,0,2.4);put(c,cyl(4.9,.4,BLK),0,0,2.6);for(let i=0;i<6;i++)put(c,cyl(.6,.5,GOLD,{seg:10}),Math.cos(i)*2.8,Math.sin(i)*2.8,2.9)}part('hub2',h,{zoom:9,n:[-1,.6,-.5]})}}
/* ---------- remote controller. .126 mm per pixel of the front view on p. 34: x from the middle, y down from the top edge ---------- */
{const u=.126,RC=dirG(root,-40,0,470,[-1,0,0]),g=G(RC),H=178,D=48,X=p=>(p-444.5)*u,Y=p=>H-(p-420)*u;
 /* outline from the side: chamfer at the top */
 base=RC;{const o=smooth([[-29.4,H],[29.4,H],[42.4,H-7.2],[42.4,3],[39,0],[-39,0],[-42.4,3],[-42.4,H-7.2]],3);const b=pl(o,D-4,BODY,2);b.position.z=-(D-4)*S;g.add(b);const f=[[-29.2,H-.6],[29.2,H-.6],[29.2,Y(545)],[33.2,Y(570)],[33.2,Y(690)],[29.2,Y(720)],[29.2,Y(1250)],[33.2,Y(1295)],[33.2,1.4],[-33.2,1.4],[-33.2,Y(1295)],[-29.2,Y(1250)],[-29.2,Y(720)],[-33.2,Y(690)],[-33.2,Y(570)],[-29.2,Y(545)]];g.add(pl(f,3,MID,.8));
  for(const s of [1,-1]){const e=dirG(g,s*42.2,H/2-4,-22,[s,0,0],[0,1,0]);e.add(rb(26,H-28,1.8,8,DARK,.6))}}
 {const t=G(g,0,Y(1250),3);put(t,txt('RONIN',5.4))}{const t=G(g,0,5,3);put(t,txt('POWERED BY',2.4))}
 part('rc',g,{zoom:12,n:[.4,.2,1]});
 {const a=dirG(g,0,H-.2,-18,[0,1,0],[0,0,-1]);a.add(rb(47,24,1.2,6,DARK,.4));a.rotation.z+=0;put(a,txt('ANTENNA INSIDE',3),0,3,1.3);put(a,txt('DO NOT OBSTRUCT',3),0,-3,1.3);part('rcant',a,{zoom:8})}
 const kn=(id,px,py,lab)=>{const e=G(g,X(px),Y(py),3);const A=ring(10.4,9.9,.1,WHITE);for(const [a0,a1] of [[-42,55],[125,222]]){const o=arc(0,0,10.4,a0,a1,16),i=arc(0,0,9.9,a0,a1,16).reverse();put(e,pl([...o,...i],.12,WHITE,0),0,0,.02)}put(e,txt(lab,2.6),0,9.6,.1);put(e,txt('-',3),-7.8,-8.4,.1);put(e,txt('+',3),7.8,-8.4,.1);const w=G(e);w.add(cyl(7.3,11,MID,{seg:60,top:6.4}));for(let i=0;i<8;i++){const t=i/8*6.283+.39;put(w,box(1.4,1.4,9,BLK),Math.cos(t)*6.8,Math.sin(t)*6.8,5.6)}put(w,cyl(3.6,.4,DARK),0,0,11);put(w,box(.7,3,.3,WHITE),0,5,11);part(id,e,{zoom:7})};
 kn('rcpan',272,626,'PAN');kn('rctilt',617,626,'TILT');kn('rcrolls',444.5,716,'ROLL');
 {const w=G(g);for(let i=0;i<4;i++){const e=G(w,X(380+i*43),Y(530),3);e.add(ring(1.3,.9,.2,MET2));e.add(cyl(.9,.15,WHITE,{seg:20}))}part('rcbat',w,{zoom:7,n:[0,0,1]})}
 {const e=G(g,X(315),Y(871),3);for(const s of [0,180])put(e,pl([...arc(0,0,8.4,s-38,s+38,12),...arc(0,0,6.6,s-38,s+38,12).reverse()],2.4,DARK,.3));const c=G(e);c.add(cyl(5.8,2.4,MID,{top:5.4}));put(c,ring(2.2,1.7,.2,WHITE),0,0,2.4);put(c,box(.5,2,.25,WHITE),0,.9,2.4);part('rcpow',e,{zoom:7})}
 {const e=G(g,0,Y(871),3);e.add(pl(pill(-1.6,1.6,1.2),.3,GRN,.05));part('rcled',e,{zoom:7})}
 {const e=G(g,X(573),Y(871),3);e.add(ring(8.6,7,1.4,DARK));const c=G(e);c.add(cyl(6.8,2.2,RED,{top:6.4}));put(e,txt('REC',2.6),0,11,.1);part('rcrec',e,{zoom:7,press:.02})}
 {const e=G(g,0,Y(1061),3);e.add(cyl(12.4,3,DARK,{seg:72}));const w=G(e,0,0,3);w.add(cyl(11,14,MID,{seg:72,top:10.4}));for(let i=0;i<12;i++){const t=i/12*6.283;put(w,box(2,1.4,12,BLK),Math.cos(t)*10.6,Math.sin(t)*10.6,7)}put(w,cyl(8,.4,DARK),0,0,14);put(e,txt('ROLL',2.6),0,14.8,.1);part('rcroll',e,{zoom:7,n:[.3,.2,1]})}
 const sw=(id,s,lab,o)=>{const e=G(g,s*33.6,Y(1048),2.4);const q=pl([[3.4,7.4],[-2,7.4],[-3.4,5],[-3.4,-5],[-2,-7.4],[3.4,-7.4]].map(([x,y])=>[-s*x*-1*-1,y]),1,DARK,.2);e.add(q);put(e,pl(pill(-2,2,1.9).map(([x,y])=>[y,x]),1.2,MID,.2),0,0,1);put(e,cyl(1.4,5,MET),0,0,1.6);put(e,txt(lab,2.6),-s*11,10.2,.7);o.forEach((n,i)=>{put(e,txt(n,1.9),-s*12.8,6.8-i*6.2,.7);put(e,box(2.6,.25,.12,WHITE),-s*6.4,(1-i)*6.2*.9,.7)});part(id,e,{zoom:7})};
 sw('rcmode',-1,'MODE',['Free','Follow','Recenter']);sw('rcprof',1,'PROFILE',['Default','User 1','User 2']);
 {const e=G(g,0,Y(1520),3);e.add(k.frame(58*S,58*S,2.6*S,7*S,1.6*S,DARK));e.add(rb(54,54,.8,5,MID,.2));for(const x of [-21,21])for(const y of [-21,21])bolt(e,x,y,.6,2.8);const j=G(e);j.add(lathe([[27,.8],[26,4],[21,9],[14,13],[11.6,18],[11.6,26],[16,29],[20,31],[20.6,52],[19,60],[17,62],[16,61],[0,61]].map(p=>p.map(a=>a*S)),BLK));put(j,cyl(11,.5,MID),0,0,61);put(j,ring(20.8,20,1,DARK),0,0,50);part('rcjoy',e,{zoom:10,n:[.5,.3,1]})}
 const sd=(id,s,y,h,lab)=>{const e=dirG(g,s*44,y,-22,[s,0,0],[0,1,0]);return e};
 {const e=sd('',1,H-34);e.add(rb(13,24,1.6,3,RUB,.4));{const u2=G(e,0,0,1.7);u2.rotation.z=Math.PI/2;put(u2,box(5.4,.45,.12,WHITE));put(u2,pl([[2.6,1],[4.2,0],[2.6,-1]],.12,WHITE,0));put(u2,cyl(.75,.14,WHITE,{seg:12}),-2.7,0,0)}part('rcusb',e,{zoom:7})}
 {const e=sd('',-1,H-34);e.add(rb(13,24,1.6,3,RUB,.4));put(e,txt('CAN',3),0,0,1.8);part('rccan',e,{zoom:6,n:[1.3,.1,.6]})}
 for(const s of [1,-1]){const e=sd('',s,Y(1000));e.add(rb(13,28,1.8,3,MID,.5));for(let i=0;i<4;i++)for(let j=0;j<8;j++)put(e,cyl(.8,.4,BLK,{seg:12}),-3.6+i*2.4,8-j*2.6,1.8);part(s>0?'rcc2':'rcc1',e,{zoom:6,n:s>0?[0,0,1]:[1.3,.1,.6],press:.02})}
 {const h=G(g);const y=H-22;h.add(tube(smooth([[-24,-D+1],[-24,-D-30],[24,-D-30],[24,-D+1]],12).map(([x,z])=>[x,y,z]),4,SILV,20));for(const x of [-24,24])put(dirG(h,x,y,-D+.6,[0,0,-1]),cyl(7,3,DARK));part('rchandle',h,{zoom:9,n:[.6,.5,-1]})}
 {const e=dirG(g,0,H*.46,-D+.4,[0,0,-1]);e.add(ring(5,3.4,.6,MET2));e.add(cyl(3.2,.2,BLK));put(e,txt('1/4"-20',3),0,-8,.1);part('rchole',e,{zoom:7})}
 {const e=dirG(g,0,1,-14,[0,-1,0],[0,0,1]);e.add(k.frame?rb(26,7,3,2,MET2,.6):rb(26,7,3,2,MET2,.6));put(e,rb(18,3,3.2,1,BLK,.1),0,0,0);part('rcneck',e,{zoom:7,n:[0,1,.35]})}
 k.extra('norc',RC,true);base=root}
return {root}};
