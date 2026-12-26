/* DJI Ronin-MX, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the lowest point, z = the right side of the camera.
 The pan axis is x = 0, z = 0. Lengths and heights: the straight side views on p. 11 and 12 of the manual, scaled by the printed depth of 370 mm.
 Widths: the views on p. 7 and 16, fitted to the printed widths of 280 and 560 mm. Remote controller: p. 33. */
const RONINMX=(k)=>{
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

const RLEV=k.mat('#b3222b',{metalness:.5,roughness:.38});
/* woven rubber sleeve: dark tube with the light diamonds of the drawing */
const weave=(p,r,h,rows,n=8)=>{p.add(cyl(r,h,RUB,{seg:56}));for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const t=(i+(j%2)/2)/n*6.283,e=dirG(p,Math.cos(t)*r,Math.sin(t)*r,(j+.5)*h/rows,[Math.cos(t),Math.sin(t),0],[0,0,1]);e.add(pl([[0,2.4],[1.5,0],[0,-2.4],[-1.5,0]],.25,LIGHT,0))}for(let j=0;j<rows*3;j++)put(p,ring(r+.12,r-.2,.35,BLK),0,0,(j+.5)*h/rows/3)};
/* clamp lever: round head along +z, handle hanging at angle a */
const hang=(p,a=-1.9,L=22)=>{const g=lever(p,a,11,4,L);g.traverse(o=>{if(o.material===LEVM)o.material=RLEV});return g};

/* ---------- handle bar: top handle, bar, two side handles, connector ---------- */
{const W=G(root,0,10,0);base=W;
 {const g=G(W);const c=dirG(g,-29,405,0,[1,0,0]);weave(c,16,102,9);
  put(c,cyl(16.6,14,BODY,{seg:64}),0,0,102);put(c,ring(16.8,16.2,.8,BLK),0,0,106);put(c,cyl(14,.5,MID,{seg:48}),0,0,116);
  const d=dirG(g,-29,405,0,[-1,0,0]);d.add(cyl(16.6,15,BODY,{seg:64}));for(const z of [6,8.5])put(d,ring(16.9,16.2,.7,BLK),0,0,z);put(d,cyl(13,28,BODY,{seg:56}),0,0,15);
  /* slanted arm with the open truss */
  const t=(u,v)=>{const x=-63+(-25+63)*u,y=396+(330-396)*u;return [x+v*.86,y+v*.5]};
  const cell=(a,b,s)=>[t(a+.02,s>0?1:-6.4),t(b-.03,s>0?1:-6.4),t(b+(s>0?.02:-.1),s>0?6:-1),t(a+(s>0?.1:-.02),s>0?6:-1)];
  const A=cutout([[-54,394],[-72,394],[-72,389],[-42,330],[-36,326],[-27,326],[-17,333],[-17,343],[-27,343]],[[-62,384,-54,390],[-57,374,-49,380],[-52,364,-44,370],[-46,353,-38,359],[-41,342,-33,348]].map(([a,b,c,d])=>[[a,b],[a+5,b-1],[c,d-2],[c-4,d]]),16,BODY,.8);A.position.z=-8*S;g.add(A);part('handle',g,{zoom:9,n:[.6,.5,-.7]})}
 {const g=G(W);for(const s of [1,-1]){const c=dirG(g,0,343,s*24,[0,0,s]);put(c,cyl(12.5,236,CF,{seg:56}),0,0,4);const kc=G(c);kc.add(knurl(17,30,18,KN,{w:3,d:2.2,gap:3}));put(kc,cyl(15.4,5,DARK,{seg:48,top:13.4}),0,0,30);put(c,cyl(12.5,19,DARK,{seg:56}),0,0,237);put(c,cyl(10.5,.5,MID,{seg:48}),0,0,256)}part('bars',g,{zoom:15,n:[.8,.5,-.5]})}
 {const g=G(W);lim(g,-17,17,329,364,-25,25,BODY,4,1.4);lim(g,-26,26,320,336,-23,23,BODY,3,1.2);put(dirG(g,0,320,0,[0,-1,0]),cyl(25,1,DARK,{seg:64}));put(dirG(g,-17,336,0,[-1,0,0]),rb(18,18,8,2,BODY,.8));for(const s of [1,-1])put(dirG(g,s*17.4,356,0,[s,0,0]),rb(34,6,.5,2,DARK,.2));part('conn',g,{zoom:7,n:[1,.3,-.5]})}
 {const e=dirG(W,26,328,-8,[1,0,0]);hang(e,-1.8);part('connlev',e,{zoom:6,n:[.5,.1,1]})}
 for(const s of [1,-1]){const g=G(W,0,0,s*245);{const b=dirG(g,0,330,0,[0,1,0]);b.add(k.ring?ring(17,14,34,BODY):cyl(17,34,BODY));put(b,cyl(14,.6,BLK,{seg:48}),0,0,30);put(b,ring(17.6,14,2,BODY),0,0,33)}
  for(const q of [1,-1])put(dirG(g,q*14.6,346,0,[q,0,0]),rb(26,32,3,2,BODY,.8));
  const d=dirG(g,0,330,0,[0,-1,0]);d.add(cyl(16.6,18,BODY,{seg:64}));for(const z of [4,15])put(d,ring(16.9,16.2,.7,BLK),0,0,z);const h=G(d,0,0,18);weave(h,16,103,9);put(d,cyl(17,19,BODY,{seg:64}),0,0,121);put(d,ring(17.3,16.8,.8,BLK),0,0,125);put(d,cyl(14,.4,DARK,{seg:48}),0,0,140);
  part(s>0?'gripr':'gripl',g,{zoom:10,n:[1,.3,s*.4]});const e=dirG(W,17,352,s*245-s*4,[1,0,0]);hang(e,-1.75);part(s>0?'glevr':'glevl',e,{zoom:6,n:[.4,.1,1]})}
 k.extra('nobar',W,true);base=root}

/* ---------- pan motor and dovetail ---------- */
{const g=G(root);put(dirG(g,0,262,0,[0,1,0]),cyl(26,8,DARK,{seg:96}));put(dirG(g,0,268,0,[0,1,0]),cyl(28,26,BODY,{seg:96}));put(dirG(g,0,294,0,[0,1,0]),cyl(29,8,BODY,{seg:96}));put(dirG(g,0,302,0,[0,1,0]),cyl(28,7,DARK,{seg:96}));put(dirG(g,0,308.5,0,[0,1,0]),cyl(27,21.5,MOT,{seg:96}));put(dirG(g,0,319,0,[0,1,0]),ring(27.2,26.5,.7,BLK));lim(g,-38,-20,293,308,-13,13,BODY,3,1);part('panm',g,{zoom:8,n:[1,.5,-.5]});
 {const q=pl([[-13,329.6],[13,329.6],[16,335.6],[-16,335.6]],44,MET2,.4);q.position.z=-22*S;root.add(q);const e=dirG(root,0,335.7,0,[0,1,0],[1,0,0]);for(const [a,b] of [[-16,9],[16,9],[-16,-9],[16,-9]])bolt(e,a,b,0,2.8);put(e,cyl(4,.3,BLK),0,0,0);part('dove',q,{zoom:7,n:[1,.9,-.6]})}
 {const e=dirG(root,-26.4,320.5,0,[-1,0,0]);e.add(rb(10,14,1.6,4.6,DARK,.3));put(e,rb(7.4,11,3.6,3.4,MET2,.6),0,0,.6);part('safety',e,{zoom:6,press:.02,n:[-.2,.3,1]})}
 {const e=dirG(root,19,324.5,19,[1,0,1]);e.add(rb(12,6,.8,1.4,DARK,.2));put(e,rb(8,3.2,1,.8,BLK,.1));for(let i=0;i<4;i++)put(e,cyl(.35,1.3,GOLD,{seg:8}),-2.4+i*1.6,0,0);part('can2',e,{zoom:5})}}

/* ---------- front arm with the battery ---------- */
{const g=G(root),a=pl(smooth([[160,267],[106,267],[100,262],[20,262],[20,293],[44,293],[57,279.4],[156,279.4]],3),40,BODY,1.4);a.position.z=-20*S;g.add(a);const r=pl([[-10,268],[-48,268],[-48,293],[-10,293]],36,BODY,1);r.position.z=-18*S;g.add(r);lim(g,-68,-46,267.5,300.5,-21,21,BODY,4,1.4);lim(g,-68,-46,263,269,-13,13,DARK,2,.8);part('arm',g,{zoom:10,n:[.6,.5,-1]})}
{const Q=G(root),g=G(Q),W=pl(smooth([[168,281],[168,306],[164,311.5],[36,311.5],[35,294],[44,292],[57,281]],4),38,DARK,2.4);base=Q;W.position.z=-19*S;g.add(W);const low=pl([[167.4,282],[167.4,291],[47,291],[56,282]],40,MID,.8);low.position.z=-20*S;g.add(low);
 for(const s of [1,-1]){for(let i=0;i<7;i++)lim(g,59+i*10.8,61.2+i*10.8,294,306.6,s*19-.9,s*19+.9,MID,.6,.2);const e=G(g,152,300,s*19.2);e.rotation.y=s>0?0:Math.PI;const p=[[-9,6.5],[9,6.5],[6.5,-6.5],[-6.5,-6.5]];e.add(pl(p,1,BLK,.2));for(let i=0;i<4;i++)put(e,box(1.6,9.5,1.5,MID),-4.2+i*2.8,0,.6)}
 part('batt',g,{zoom:9,n:[.8,.6,-.8]});
 for(const s of [1,-1]){const e=dirG(g,164,276,s*20,[0,0,s]);e.add(cyl(3,4,MET2));put(e,knurl(6.4,9,30,KN,{w:.6,d:.7}),0,0,3);put(e,ring(5,3.4,.4,MET),0,0,12);if(s<0)part('thumb',e,{zoom:5,n:[-.5,.2,1]})}
 {const e=dirG(g,150,311.6,0,[0,1,0],[-1,0,0]);e.add(ring(6.6,5.6,.5,MET2));e.add(cyl(5.6,.7,MID));put(e,ring(2.4,1.9,.15,WHITE),0,0,.7);put(e,box(.5,2.2,.2,WHITE),0,1.8,.7);part('bpow',e,{zoom:5,n:[0,-.5,1],press:.015})}
 {const e=dirG(g,137,311.6,0,[0,1,0],[-1,0,0]);for(let i=0;i<4;i++)put(e,cyl(.9,.3,GRN,{seg:16}),-6+i*4,0,0);part('blev',e,{zoom:5,n:[0,-.5,1]})}
 k.extra('nobat',Q,true);base=root}

/* ---------- pan slider, saddle, knob ---------- */
{const g=G(root);lim(g,-193,-60,268.5,298,-16,16,CF,5,1.4);lim(g,-170,-66,275.6,277,-16.4,16.4,DARK,.5,.2);lim(g,-199,-192,263,299.4,-19,19,BODY,6,1.6);lim(g,-190,-160,268,276,-16.6,16.6,DARK,1,.3);part('slider',g,{zoom:9,n:[-.6,.6,-1]});
 {const e=dirG(root,-199,277.5,0,[-1,0,0]);e.add(knurl(10,10,16,KN,{w:2.2,d:1.6}));put(e,cyl(7,.5,MID),0,0,10);part('sknob',e,{zoom:6})}
 {const e=dirG(root,-127,301,4,[0,1,0],[1,0,0]);e.add(rb(30,30,2,3,DARK,.6));const h=dirG(root,-127,303,14,[0,0,-1]);const l=G(h);put(l,cyl(5.6,14,BODY,{seg:40}),0,2,0);put(l,cyl(3.2,.4,MET),0,2,14);const q=pl(smooth([[-6,6],[6,6],[4,-1],[-4,-1]],2),40,RLEV,1.2);q.position.z=14*S;l.add(q);const G2=G(root);G2.attach?G2.attach(h):0;G2.attach(e);part('sclamp',G2,{zoom:7,n:[-.3,1,-.8]})}}

/* ---------- vertical arm ---------- */
{const g=G(root);const sd=pl(smooth([[-108,300],[-146,300],[-146,268],[-147,258],[-147,182],[-111,171],[-108,171]],2),34,BODY,1.4);sd.position.z=-17*S;g.add(sd);lim(g,-146,-108,266,300,-21,21,BODY,4,1.4);lim(g,-110.5,-107,128,270,-20,20,MID,2,.6);
 const n=pl([[-110,176],[-110,130],[-138,132],[-138,178]],30,BODY,1);n.position.z=-15*S;g.add(n);for(const s of [1,-1])for(let i=0;i<4;i++)lim(g,-137,-119,136+i*9.2,143.6+i*9.2,s*15-1,s*15+1,DARK,1,.3);
 for(const y of [262,192,140])for(const s of [1,-1])bolt(dirG(g,-107,y,s*15.6,[1,0,0]),0,0,-.2,2.4);
 part('varm',g,{zoom:11,n:[.7,.2,-1]});
 {const e=dirG(root,-119.5,219,-17.4,[0,0,-1]);const p=rb(19,68,1.8,4,DARK,.5);e.add(p);bolt(e,4.4,30,1.6,2);bolt(e,-6,-29,1.6,2);part('ppanel',e,{zoom:7,n:[-.5,.1,1]})}
 const door=(id,y,h,draw)=>{const e=dirG(root,-116,y,-19.2,[0,0,-1]);e.add(rb(10,h,1.2,1.4,RUB,.4));put(e,rb(3,h*.62,1.6,1,MID,.3),4.8,0,0);draw(e);part(id,e,{zoom:5,n:[-.4,.1,1]})};
 door('dbus',227.5,15,()=>{});door('usb',203,24,()=>{});
 {const e=dirG(root,-107,198,-9.6,[1,0,0]);e.add(ring(1.9,1.3,.4,MET2));e.add(cyl(1.3,.3,BLK));part('bind',e,{zoom:4,press:.008})}
 {const e=dirG(root,-107,197,-15.4,[1,0,0]);e.add(cyl(1.2,.35,GRN,{seg:20}));part('led',e,{zoom:4})}
 {const e=G(root);const pp=pl([[-147,256],[-150,252],[-150,186],[-147,184]],30,DARK,.4);pp.position.z=-15*S;e.add(pp);const sl=dirG(e,-138,248,-17.4,[0,0,-1]);sl.add(rb(5,20,.8,2.2,BLK,.1));part('distm',e,{zoom:7,n:[-1,.3,-.7]});const q=dirG(root,-138,241,-17.4,[0,0,-1]);q.add(knurl(7,10,34,KN,{w:.6,d:.7}));put(q,ring(5.4,3.8,.4,MET),0,0,10);part('distk',q,{zoom:5,n:[1.3,.15,.8]})}}

/* ---------- roll motor ---------- */
{const g=G(root),e=dirG(g,-141,109,0,[1,0,0]);e.add(cyl(27,3,DARK,{seg:96}));put(e,cyl(28,36,MOT,{seg:96}),0,0,2);put(e,cyl(28,3,DARK,{seg:96,top:15}),0,0,38);put(e,ring(28.2,27.4,.8,BLK),0,0,12);lim(g,-140,-109,120,140,-17,17,BODY,4,1.2);const c=dirG(g,-141,108,0,[-1,0,0]);c.add(cyl(20,4,BODY,{seg:72,top:18}));put(c,cyl(13,11,DARK,{seg:64,top:11.5}),0,0,3);put(c,rb(14,14,6,2,DARK,.6),0,-6,10);part('rollm',g,{zoom:8,n:[-1,.2,-.6]})}
{const g=G(root),P=[[-154,95,-3],[-154,82,-3],[-148,70,-8],[-136,63,-18],[-120,63,-30],[-106,70,-40],[-94,77,-46],[-88,77.5,-47]];g.add(wire(P,1.9,RUB));put(dirG(g,-154,103,-3,[0,-1,0]),cyl(3.4,14,BLK));put(dirG(g,-90,77.5,-47,[1,0,0]),cyl(3.8,9,BLK));lim(g,-81,-74.5,73,92,-51,-43,BLK,1.4,.5);part('rcable',g,{zoom:9,n:[-1,-.1,-1]})}

/* ---------- yoke between the roll and the tilt axis ---------- */
{const g=G(root),out=smooth([[30,-132],[-89,-132],[-97,-122],[-97,118],[-89,128],[36,128]],6),inn=smooth([[36,118],[-74,118],[-86,106],[-86,-108],[-74,-120],[30,-120]],10);
 const q=pl([...out,...inn].map(([x,z])=>[x,-z]),30,BODY,1.4);q.rotation.x=-Math.PI/2;q.position.y=94*S;g.add(q);
 const m=(x0,s,z)=>{for(let i=0;i<5;i++)for(const u of [1,-1]){const e=G(g,x0-i*20.4,109,z);const P=[[7,u*13],[-6,u*13],[-9,u*6],[3,u*6]];const o=pl(P,.8,BLK,.1);if(s<0)o.position.z=-.8*S;e.add(o)}};m(4,-1,-131.8);m(4,1,127.9);
 lim(g,-98,-80,88,130,-54,40,BODY,3,1);put(dirG(g,-86,109,20,[1,0,0]),rb(30,16,.6,3,DARK,.2));bolt(dirG(g,-85.4,113,62,[1,0,0]),0,0,0,3);
 part('yoke',g,{zoom:13,n:[.6,.4,-1]});
 {const e=dirG(root,-79.8,109,-30,[1,0,0]);for(const [a,b] of [[-9,7],[9,7],[-9,-7],[9,-7]])bolt(e,a,b,0,3);part('advroll',e,{zoom:7,n:[-.1,.12,1]})}}

/* ---------- tilt axis ---------- */
{const g=G(root),e=dirG(g,53,109,-99,[0,0,-1]);e.add(cyl(26,18,MOT,{seg:96}));put(e,ring(26.3,25,.8,BLK),0,0,18);put(e,cyl(27.6,28,MOT,{seg:96}),0,0,18.6);put(e,cyl(27.6,4,CAP,{seg:96,top:22}),0,0,46.6);put(e,ring(13.4,12.8,.5,BLK),0,0,50.4);put(e,cyl(12.8,.5,MID,{seg:64}),0,0,50.4);for(const a of [90,210,330])bolt(e,Math.cos((a+90)*rad)*17.6,Math.sin((a+90)*rad)*17.6,50.2,2.6);lim(g,22,36,95,123,-132,-120,BODY,2,.8);part('tiltm',g,{zoom:8,n:[.3,.2,-1]});
 {const h=G(root),b=dirG(h,53,109,100,[0,0,1]);b.add(cyl(13,18,BODY,{seg:64}));put(b,cyl(17,14,BODY,{seg:64}),0,0,16);put(b,cyl(14,.5,DARK,{seg:64}),0,0,30);part('bear',h,{zoom:7,n:[.4,.3,1]})}}

/* ---------- camera frame ---------- */
{const X=53;
 {const g=G(root);for(const s of [1,-1]){const p=dirG(g,X,5,s*91,[0,1,0]);put(p,cyl(8,196,CF,{seg:48}),0,0,3);put(p,cyl(9,7,DARK,{seg:48}),0,0,0);put(p,cyl(8.8,6,DARK,{seg:48}),0,0,199);put(p,cyl(6,.4,BLK,{seg:40}),0,0,205)}part('posts',g,{zoom:13,n:[1,.2,-.4]})}
 {const g=G(root);for(const s of [1,-1]){lim(g,X-13,X+13,94,124,s*91-11.5,s*91+11.5,BODY,4,1.6);for(const z of [-5.5,5.5])bolt(dirG(g,X+12.8,118,s*91+z,[1,0,0]),0,0,0,2.7);put(dirG(g,X+12.8,105,s*91,[1,0,0]),rb(20,13,.8,1.6,DARK,.2))}part('pcl',g,{zoom:8,n:[1,.2,-.5]})}
 /* upper crossbar with its two clamps */
 {const g=G(root);put(dirG(g,X,191,-80,[0,0,1]),cyl(7.6,160,CF,{seg:48}));for(const s of [1,-1]){lim(g,X-10,X+10,177,205,s*91-11,s*91+11,BODY,3,1.2);lim(g,X-9,X+9,181,201,s*78-7,s*78+7,BODY,4,1.2);put(dirG(g,X,191,s*102.2,[0,0,s]),rb(11,20,.8,2,DARK,.2))}part('xbar',g,{zoom:12,n:[1,.5,-.4]});
  for(const s of [1,-1]){const e=dirG(root,X+10,184,s*84,[1,0,0]);hang(e,1.75,20);if(s<0)part('xlev',e,{zoom:6,n:[.4,.2,1]});else part('xlevr',e,{zoom:6,n:[-.4,.2,1]})}
  const c=G(root);lim(c,X-17,X+17,186,204,-14,14,BODY,7,1.6);for(const z of [-8.6,8.6])lim(c,X-17.4,X+17.4,185.6,204.4,z-1,z+1,DARK,7,.4);part('xmid',c,{zoom:7,n:[1,.5,-.4]});
  const e=dirG(root,X,204,0,[0,1,0],[1,0,0]);e.add(cyl(4,7,MET2));put(e,rb(9,13,8,2,RLEV,.7),0,0,7);put(e,rb(16,5,7,2,RLEV,.7),-9,1,7.4);part('xknob',e,{zoom:6,n:[.9,.5,.3]})}
 {const g=G(root);for(const s of [1,-1])lim(g,-8,93,175,184,s*10.5-4,s*10.5+4,BODY,3,1);lim(g,70,86,175.6,183,-8,8,BODY,1.4,.5);lim(g,-7,14,175.6,183,-8,8,BODY,1.4,.5);for(const s of [1,-1])bolt(dirG(g,93,179.5,s*10.5,[1,0,0]),0,0,-.3,2.6);put(dirG(g,3,175,0,[0,-1,0]),cyl(7,5,DARK,{seg:40}));lim(g,X-14,X+14,183,187,-9,9,BODY,2,.6);part('uplate',g,{zoom:8,n:[1,.6,-.5]})}
 /* lower crossbars */
 {const g=G(root);for(const x of [36,70])put(dirG(g,x,32.5,-80,[0,0,1]),cyl(7,160,CF,{seg:48}));for(const x of [36,70])for(const s of [1,-1])put(dirG(g,x,32.5,s*52,[0,0,s]),cyl(8.4,26,BODY,{seg:48}));part('lbars',g,{zoom:12,n:[1,.5,-.3]})}
 for(const s of [1,-1]){const g=G(root);const a=arc(X+2,32.5,20,0,360,40).slice(0,-1).map(([x,y])=>[X+1+(x-X-2)*1.34,y*.52+32.5*.48]);const q=pl(a,24,BODY,1.6);q.position.z=(s*91-12)*S;g.add(q);const e=dirG(g,X+1,32.5,s*103,[0,0,s]);e.add(rb(46,15,1.2,5,RLEV,.4));put(e,rb(42,11,1.8,4,DARK,.4));put(e,rb(20,8,2.4,2.4,BODY,.4),3*s,0,.8);bolt(e,-18*s,0,1.4,3.2);part(s>0?'vadjr':'vadjl',g,{zoom:7,n:[.5,.3,s]})}
 /* camera base: receiver for the mounting plate, legs, levers, breakout box */
 {const g=G(root);lim(g,18,87,45,49,-30,30,BODY,1.4,.6);for(const s of [1,-1])lim(g,18,87,48,61,s*24-6,s*24+6,BODY,1.6,.7);for(const s of [1,-1])lim(g,20,85,58,61.4,s*17-3,s*17+3,BODY,.8,.3);
  for(const s of [1,-1]){const o=pl(smooth([[84,47],[80,38],[80,20],[86,16],[86,25],[82,25],[82,38],[86,47]],1),12,BODY,.6);const l=pl(smooth([[86,48],[20,48],[25,40],[25,26],[18,26],[18,16],[86,16],[86,26],[80,26],[80,40]],2),10,BODY,1);l.position.z=(s*24-5)*S;g.add(l)}
  for(let i=0;i<4;i++)bolt(dirG(g,30+i*15,49,0,[0,1,0]),0,0,0,2);part('cbase',g,{zoom:8,n:[1,.7,-.6]});
  {const e=dirG(root,64,54,-30,[0,0,-1]);e.add(rb(52,8,3,3,LEVM,.7));put(e,rb(18,14,5,3,LEVM,.8),18,0,1);put(e,cyl(4.6,7,BODY),-20,0,0);bolt(e,-20,0,6.6,2.6);part('foreaft',e,{zoom:6,n:[-.3,.6,1]})}
  {const e=dirG(root,28,55,30.2,[0,0,1]);e.add(rb(15,9,2.4,1.6,MET2,.5));part('platelock',e,{zoom:6,n:[.3,.4,1]})}
  for(const s of [1,-1]){const e=dirG(root,86,21,s*28,[1,0,0]);hang(e,-1.8,20);part(s>0?'rlevr':'rlevl',e,{zoom:6,n:[-s*.4,.2,1]})}}
 {const g=G(root);lim(g,31,76,2,20,-29,29,DARK,2,.8);lim(g,29,75,0,2.4,-24,24,MID,1,.4);for(const s of [1,-1]){lim(g,31,73,0,25,s*31-1.6,s*31+1.6,BODY,1.4,.5);for(const x of [38,68]){const e=dirG(g,x,8,s*32.5,[0,0,s]);bolt(e,0,0,0,3.2);put(e,rb(5,3,.5,1.2,BLK,.1),0,-5.4,0)}}part('box',g,{zoom:7,n:[1,.3,-.7]});
  {const e=dirG(root,76,10.6,12,[1,0,0]);e.add(rb(30,14.6,1.6,1.4,RUB,.4));put(e,txt('P TAP',3),0,3.4,1.7);put(e,txt('12V',2.6),0,-.6,1.7);for(const s of [1,-1])put(e,ring(1.1,.8,.12,WHITE),s*7,-.6,1.7);part('ptapf',e,{zoom:5,n:[0,.1,1]})}
  {const e=dirG(root,76,10.6,-11.6,[1,0,0]);e.add(rb(15,14.6,1.6,1.4,RUB,.4));put(e,txt('USB',2.6),0,3.4,1.7);part('usbp',e,{zoom:5,n:[0,.1,1]})}
  {const e=dirG(root,68,20,10,[0,1,0],[-1,0,0]);e.add(rb(16,8,.6,1.4,BLK,.1));put(e,txt('IMU',2.4),0,-5.4,.1);for(let i=0;i<4;i++)put(e,box(.8,3,.5,GOLD),-3+i*2,0,.4);part('imu',e,{zoom:5,n:[0,-1.3,1]})}
  const r=dirG(root,31,11,0,[-1,0,0]);
  {const e=G(r,-13.5,0,0);e.add(rb(14.4,8.6,.8,1.2,DARK,.2));put(e,rb(12.4,6,1,1.6,BLK,.1));for(const s of [1,-1])put(e,ring(1.7,1.1,.6,GOLD),s*3.3,0,.9);part('ptapr',e,{zoom:5})}
  {const e=G(r,3,.6,0);e.add(k.frame(11.4*S,4*S,.8*S,.5*S,1.4*S,LIGHT));put(e,box(9.6,2.6,.3,BLK),0,0,.2);put(e,box(6,.8,.8,LIGHT),0,.9,.3);part('lbp',e,{zoom:5})}
  {const e=G(r,17,0,0);e.add(rb(8.8,3.4,.8,.4,BLK,.1));for(let i=0;i<6;i++)put(e,box(.5,1.2,.9,GOLD),-3+i*1.2,-.4,.2);part('gcu',e,{zoom:5})}}}

/* ---------- remote controller, p. 33: x and y from the straight front view ---------- */
{const RC=dirG(root,0,0,392,[1,0,0],[0,1,0]),q=.697,X=a=>(a-369.5)*q,Y=a=>(695.5-a)*q,D=34;base=RC;const g=G(RC);
 const O=smooth([[290,460],[330,452],[350,436],[389,436],[409,452],[448,460],[476,461],[490,484],[492,560],[491,640],[478,680],[440,692],[369,695.5],[299,692],[262,680],[249,640],[248,560],[250,484],[264,461]].map(([a,b])=>[X(a),Y(b)]),10);
 const f=pl(O,D,k.mat('#a4a9ab',{roughness:.55}),4);f.position.z=-D*S;g.add(f);
 const line=P=>g.add(wire(P.map(([a,b])=>[X(a),Y(b),.1]),.55,DARK));line([[304,458],[345,488],[389,534]]);line([[272,681],[340,678],[410,658],[455,634],[491,606]]);line([[433,594],[455,633],[473,676]]);
 {const t=G(g,X(388),Y(637),0);put(t,k.text('RONIN-MX',{h:4*S,color:'#333'}),0,0,.1)}
 part('rc',g,{zoom:11,n:[.3,.3,1]});
 {const e=dirG(RC,0,Y(437),-12,[0,1,0],[0,0,1]);e.add(cyl(8.6,4,DARK));put(e,cyl(6.4,9,DARK),0,0,3);put(e,cyl(4.8,84,BLK,{top:3.8}),0,0,12);put(e,cyl(4,8,BLK),0,0,90);part('rcant',e,{zoom:9,n:[0,-.6,.8]})}
 {const h=G(RC);h.add(tube(smooth([[-46.5,Y(462)],[-46.5,Y(430)],[46.5,Y(430)],[46.5,Y(462)]],8).map(([x,y])=>[x,y,-14]),2.4,SILV,20));for(const s of [1,-1])put(dirG(h,s*46.5,Y(455),-14,[0,-1,0]),cyl(5,14,DARK,{top:3}));part('rchandle',h,{zoom:9,n:[.2,.5,1]})}
 {const e=dirG(RC,X(262),Y(474),-16,[1,0,0]);const w=G(RC,X(263),Y(476),-20);w.add(knurl(11.6,8,34,KN,{w:1,d:1.4}));part('rcdial',w,{zoom:6,n:[-.8,.6,.8]})}
 const sw=(id,px,lab,tx)=>{const e=G(RC,X(px),Y(484),0);e.add(ring(6.6,4.6,1.6,MET2));e.add(cyl(4.6,1,DARK));const w=G(e);w.rotation.x=-.3;w.add(cyl(1.7,12,MET,{top:2.3}));const t=k.text(lab,{h:2.4*S,color:'#333'});put(e,t,tx,8,.1);for(const u of [1,-1]){const a=pl([[-1.8,0],[1.8,0],[0,u*2.6]],.15,DARK,0);put(e,a,tx,u*2.2-1,0)}put(e,ring(1.1,.7,.12,DARK),tx,-1,0);part(id,e,{zoom:5,n:[.3,.2,1]})};
 sw('rcfunc',278,'FUNCTION',15.4);sw('rcmode',461,'MODE',-15.6);
 const st=(id,px)=>{const e=G(RC,X(px),Y(545),0);e.add(ring(26,23.6,1,LIGHT));e.add(ring(23.6,22,1.6,DARK));e.add(cyl(22,.4,MID,{seg:72}));for(let i=0;i<4;i++){const t=i*Math.PI/2,b=box(.7,6,.3,BLK);b.rotation.z=t-Math.PI/2;put(e,b,Math.cos(t)*19,Math.sin(t)*19,.5)}put(e,rb(30,30,1.6,2,DARK,.4));const ball=k.mesh(new T.SphereGeometry(11*S,40,20,0,6.283,0,Math.PI/2),BLK);ball.rotation.x=Math.PI/2;put(e,ball,0,0,1);put(e,cyl(2.2,20,MET),0,0,8);put(e,knurl(4.6,13,18,KN,{w:.9,d:.8}),0,0,24);put(e,cyl(3.6,.5,MET2),0,0,37);part(id,e,{zoom:7,n:[.4,.4,1]})};
 st('rcleft',301.5);st('rcright',437);
 {const e=G(RC,0,Y(580),0);e.add(ring(5,3.6,1,MET2));for(const s of [1,-1])put(e,box(.8,8,1,MET),s*1.2,0,0);part('rcstrap',e,{zoom:5})}
 {const e=G(RC,X(323),Y(632.5),0);e.add(rb(25,16.6,1,5,DARK,.4));put(e,rb(11,14.4,3,4,MID,.8),-6,0,.6);put(e,pl([[-1.4,1.8],[1.8,0],[-1.4,-1.8]],.2,WHITE,0),4,0,1);part('rcpow',e,{zoom:5})}
 {const e=G(RC,X(356.5),Y(629.5),0);e.add(ring(3.6,2.8,.6,MET2));e.add(cyl(2.8,.5,GRN));put(e,k.text('POWER',{h:1.8*S,color:'#333'}),0,-8.6,.1);part('rcled',e,{zoom:4})}
 {const e=G(RC,X(388),Y(628.5),0);for(let i=0;i<4;i++)put(e,cyl(1.4,.4,GRN,{seg:20}),(i-1.5)*5.6,0,0);part('rcbat',e,{zoom:4})}
 {const e=dirG(RC,0,Y(695)-.4,-D/2,[0,-1,0],[0,0,1]);e.add(rb(10,5,.6,1.4,DARK,.1));put(e,rb(7,2.4,.8,.8,BLK,.1));part('rcusb',e,{zoom:5,n:[0,.9,.9]})}
 {const e=dirG(RC,X(975)-X(975),(690-557)*q,-D,[0,0,-1]);e.add(ring(5,3.4,.6,MET2));e.add(cyl(3.4,.4,BLK));put(e,cyl(1.4,1,MET),0,0,0);part('rcres',e,{zoom:5})}
 {const r=dirG(RC,0,0,-D,[0,0,-1]);for(const [a,b] of [[891,495],[1058,495],[884,651],[1065,651]])bolt(r,(a-975)*q,(690-b)*q,0,3);put(r,rb(57,34,.5,3,LIGHT,.1),0,(690-514)*q,0);for(const a of [926,1024])put(r,rb(2.4,6,.4,1.1,BLK,.1),(a-975)*q,(690-666)*q,0)}
 k.extra('norc',RC,true);base=root}
return {root}};
