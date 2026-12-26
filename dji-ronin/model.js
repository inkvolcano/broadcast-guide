/* DJI Ronin (2014), 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the tilt axis, z = the right side of the camera.
 The pan axis is x = 0, z = 0. Lengths and heights: the straight side view on p. 12 of the manual, scaled so that the gimbal without battery is the printed 280 mm deep.
 Widths and colors: DJI's straight front photo, scaled by the printed width of 620 mm, and the view on p. 8. Remote control: p. 29. */
const RONIN=(k)=>{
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
const root=G(k.scene,0,-130,0);base=root;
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

/* ---------- handle bar: top handle, bar, side handles, quick release mount ---------- */
{const W=G(root);base=W;
 {const g=G(W);const c=dirG(g,-53,380,0,[1,0,0]);weave(c,17.8,115,9);
  put(c,cyl(19,18,BODY,{seg:64}),0,0,115);put(c,ring(19.3,18.6,.9,BLK),0,0,119);put(c,ring(19.3,18.6,.9,BLK),0,0,129);put(c,cyl(16,.5,MID,{seg:48}),0,0,133);
  const d=dirG(g,-53,380,0,[-1,0,0]);d.add(cyl(19,17,BODY,{seg:64}));for(const z of [6.5,9])put(d,ring(19.3,18.6,.8,BLK),0,0,z);put(d,cyl(15,39,BODY,{seg:56}),0,0,17);
  const hx=(x,y,w,h,s=3)=>[[x-w/2+s,y+h/2],[x+w/2,y+h/2],[x+w/2,y-h/2+s],[x+w/2-s,y-h/2],[x-w/2,y-h/2],[x-w/2,y+h/2-s]];
  const A=cutout(smooth([[-78,372],[-78,306],[-71,299],[-28,299],[-28,270],[-82,270],[-108,296],[-108,372]],3),[hx(-85.5,358,10,14),hx(-100.5,358,10,14),hx(-85.5,339,10,19),hx(-100.5,339,10,19),hx(-85.5,316,10,20),hx(-100.5,316,10,20),hx(-40,291,17,9),hx(-61,291,18,9),hx(-61,277,20,9),[[-81,284],[-74,297],[-80,303],[-90,290]],[[-94,284],[-104,297],[-98,304],[-88,291]],[[-72,273],[-84,273],[-93,283],[-86,289]]],20,BODY,.8);A.position.z=-10*S;g.add(A);part('handle',g,{zoom:10,n:[.6,.5,-.7]})}
 {const g=G(W);for(const s of [1,-1]){const c=dirG(g,0,303,0,[0,0,s]);c.add(cyl(17.6,308,CF,{seg:64}));put(c,cyl(17.8,2,DARK,{seg:64,top:15}),0,0,308)}part('bars',g,{zoom:16,n:[.8,.5,-.5]})}
 {const g=G(W);lim(g,-18.5,21,297,328,-19,19,BODY,3,1.2);lim(g,-1.6,1.6,320,328.6,-19.4,19.4,BLK,.3,.1);lim(g,-29,-18,297,321,-15,15,BODY,2,.8);lim(g,-28,29,270,302,-20,20,BODY,6,1.4);put(dirG(g,0,245,0,[0,1,0]),cyl(29.5,24,BODY,{seg:96}));put(dirG(g,0,244,0,[0,1,0]),cyl(26,2,DARK,{seg:96}));for(const z of [-8,8])put(dirG(g,29,291,z,[1,0,0]),cyl(4.4,.5,DARK,{seg:32}));for(const s of [1,-1])for(const x of [-10,12])bolt(dirG(g,x,328,s*13,[0,1,0]),0,0,-.3,3.2);for(const s of [1,-1])bolt(dirG(g,-23.5,303,s*15,[0,0,s]),0,0,0,3.6);{const t=dirG(g,29.6,253,0,[1,0,0]);put(t,txt('R O N I N',5))}part('qrm',g,{zoom:8,n:[1,.3,-.5]})}
 {const e=dirG(W,28,279,-3,[1,0,0]);hang(e,-1.8,23);part('qrlev',e,{zoom:6,n:[.5,.1,1]})}
 {const e=dirG(W,12,258,-27,[.42,0,-.9]);e.add(rb(13,17,1.4,5.6,DARK,.3));put(e,rb(9,13,3.4,4.2,MET2,.6),0,0,.6);{const a=pl([[-2,1.6],[2,1.6],[0,-1.8]],.2,WHITE,0);put(e,a,0,-11,.1)}part('safety',e,{zoom:6,press:.02})}
 for(const s of [1,-1]){const g=G(W,0,0,s*270);{const b=dirG(g,0,285,0,[0,1,0]);b.add(ring(21,18,43,BODY));put(b,cyl(17.6,.6,BLK,{seg:48}),0,0,38);put(b,rb(30,3,1,1,DARK,.2),0,0,38.4)}
  for(const q of [1,-1])put(dirG(g,q*17.6,307,0,[q,0,0]),rb(28,38,3.4,2,BODY,.8));
  const d=dirG(g,0,285,0,[0,-1,0]);d.add(cyl(19,23,BODY,{seg:64}));for(const z of [4,16])put(d,ring(19.3,18.6,.8,BLK),0,0,z);const h=G(d,0,0,23);weave(h,17.8,114,9);put(d,cyl(19.4,20,BODY,{seg:64}),0,0,137);put(d,ring(19.7,19.1,.9,BLK),0,0,142);put(d,cyl(16,.4,DARK,{seg:48}),0,0,157);
  part(s>0?'gripr':'gripl',g,{zoom:11,n:[1,.3,s*.4]});const e=dirG(W,20,322,s*270-s*4,[1,0,0]);hang(e,-1.75,23);part(s>0?'glevr':'glevl',e,{zoom:6,n:[.4,.1,1]})}
 /* the two quick release mounts on the bar */
 {const g=G(W);for(const s of [1,-1]){const m=G(g,0,0,s*126);lim(m,-21,21,323,327.4,-15,15,BODY,2,.8);lim(m,-15,15,326.6,328,-11,11,DARK,1.4,.3);lim(m,-21,21,300,324,-12,12,BODY,5,1);lim(m,-19,19,284,302,-10,10,BODY,5,1);put(dirG(m,22,318,-15,[0,0,1],[0,1,0]),cyl(3.4,30,MET2));const e=dirG(m,8,284,0,[0,-1,0]);e.add(cyl(5,9,DARK));put(e,rb(18,5,4,2,DARK,.5),5,0,4)}part('accm',g,{zoom:12,n:[1,.5,-.3]})}
 k.extra('nobar',W,true);base=root}

/* ---------- pan motor and pan arm ---------- */
{const g=G(root),up=(y,r,h,m,o={})=>put(dirG(g,0,y,0,[0,1,0]),cyl(r,h,m,{seg:96,...o}));up(191,29,6,MET2);up(197,31.5,12,MOT);up(209,37,28,MOT);up(230,44,10,BODY);up(239.5,44,2.4,DARK,{top:36});for(let i=0;i<6;i++){const t=(i*60+30)*rad;bolt(dirG(g,Math.cos(t)*41,240,Math.sin(t)*41,[0,1,0]),0,0,-.6,2.6);const w=G(g,Math.cos(t)*36,230,Math.sin(t)*36);w.rotation.y=-t;lim(w,-3,6.5,-12,2,-6,6,BODY,2,.6)}part('panm',g,{zoom:9,n:[1,.2,-.5]})}
{const g=G(root);{const e=dirG(root,0,242,0,[0,1,0],[1,0,0]);const q=pl([[-15,0],[15,0],[18.5,6],[-18.5,6]],54,MET2,.5);const h=G(root,27,242,0);h.rotation.y=Math.PI/2*-1;q.position.set(0,0,0);h.add(q);part('dove',q,{zoom:8,n:[-.6,.8,-1]});e.parent.remove(e)}
 const a=pl(smooth([[-20,198],[-70,198],[-80,204.5],[-92,204.5],[-92,233],[-82,236],[-20,236]],3),38,BODY,1);a.position.z=-19*S;g.add(a);
 lim(g,-235,-80,204.4,233.6,-15,15,BODY,1.4,.6);for(const s of [1,-1]){lim(g,-234,-84,211,216,s*15-1.6,s*15+1.6,DARK,.8,.3);for(let i=0;i<13;i++){const L=i%2?3:6.4;lim(g,-103.7-i*10.9,-102.9-i*10.9,232-L,232,s*15-.4,s*15+.5,WHITE,.2,.05);for(let j=1;j<(i<12?5:1);j++)lim(g,-103.5-i*10.9-j*2.18,-103-i*10.9-j*2.18,230.4,232,s*15-.4,s*15+.5,WHITE,.2,.05)}}
 lim(g,-238,-233,203,235,-16,16,DARK,2,.6);part('slider',g,{zoom:10,n:[-.5,.5,-1]})}
/* knuckle with its two tabs */
{const g=G(root),q=pl(smooth([[-159,190],[-159,240],[-168,245],[-192,245],[-201,240],[-201,190]],3),46,BODY,1);q.position.z=-23*S;g.add(q);part('knuck',g,{zoom:8,n:[-.4,.5,-1]});
 {const e=dirG(root,-184,220,-23,[0,0,-1]);e.add(rb(39,18,2.4,4,RLEV,.6));put(e,rb(17,11,1.6,2,DARK,.3),-9,0,1.6);put(e,rb(15,7,1.4,3,DARK,.3),9.5,0,1.6);bolt(e,-9,0,3,3.2);part('ptab1',e,{zoom:6,n:[.4,.2,1]})}
 {const e=dirG(root,-184,245,0,[0,1,0],[0,0,-1]);const h=G(e);const b=dirG(root,-184,238.4,20,[0,0,-1]);b.add(cyl(6.4,40,BODY,{seg:40}));put(b,cyl(4.4,.4,MET),0,0,40);const q=pl(smooth([[0,-4],[22,-1.6],[24.6,0],[22,1.6],[0,4]],1.4),36,RLEV,.8);q.position.z=2*S;b.add(q);e.parent.remove(e);part('ptab2',b,{zoom:7,n:[.3,.8,1]})}
 {const g2=G(root);for(const s of [1,-1]){const e=dirG(g2,-170,209,s*22.6,[0,0,s]);e.add(cyl(3,3,MET2));put(e,knurl(7,9,24,KN,{w:1,d:.9}),0,0,2.4);put(e,cyl(5,.4,MID),0,0,11.4)}part('pknob',g2,{zoom:7,n:[-.3,.2,-1]})}}

/* ---------- vertical arm with the battery bracket ---------- */
{const g=G(root),q=pl(smooth([[-159,232],[-201,232],[-201,200],[-191,190],[-191,186],[-199,186],[-199,105],[-193,99],[-193,70],[-207,55],[-207,35],[-161,35],[-161,196],[-159,201]],2),32,BODY,1);q.position.z=-16*S;g.add(q);
 lim(g,-164,-158,112,195,-20.6,20.6,BODY,2,.7);lim(g,-164,-158.6,44,111,-20,20,BODY,2,.7);for(const s of [1,-1])for(let i=0;i<4;i++)lim(g,-181,-163,60+i*11.6,69+i*11.6,s*16-1.6,s*16+1.6,DARK,1,.3);
 for(const y of [190,117])for(const s of [1,-1])bolt(dirG(g,-158,y,s*16,[1,0,0]),0,0,-.3,2.2);for(const s of [1,-1]){put(dirG(g,-158.6,66,s*13,[1,0,0]),cyl(4.4,.4,DARK,{seg:32}));bolt(dirG(g,-158.6,51,s*14,[1,0,0]),0,0,-.3,2.6)}
 {const t=dirG(g,-158,115,2,[1,0,0]);put(t,txt('R O N I N',4),0,0,.1)}{const t=dirG(g,-158,136,-10,[1,0,0]);put(t,txt('Bind',2.6),0,.2,.1)}
 for(const s of [1,-1])for(const y of [59,40])bolt(dirG(g,-195,y,s*16,[0,0,s]),0,0,0,2.6);
 part('varm',g,{zoom:12,n:[.7,.2,-1]});
 {const e=dirG(root,-172,151,-16.6,[0,0,-1]);e.add(rb(22,78,2.2,5,DARK,.5));bolt(e,-5,33,2,2.2);bolt(e,6,-34,2,2.2);part('ppanel',e,{zoom:7,n:[-.5,.1,1]})}
 const door=(id,y,h,l)=>{const e=dirG(root,-167.5,y,-18.8,[0,0,-1]);e.add(rb(12,h,1.4,1.4,RUB,.4));put(e,rb(3.4,h*.62,1.8,1,MID,.3),6,0,0);const t=G(e,10.4,0,0);t.rotation.z=Math.PI/2;l.forEach(([s,x])=>put(t,txt(s,2),x,0,.1));part(id,e,{zoom:5,n:[.6,.1,1]})};
 door('dbus',158.5,17,[['D-BUS',0]]);door('usb',131,26,[['USB',-5.4],['CAN',5.4]]);
 {const e=dirG(root,-158,129.5,-10,[1,0,0]);e.add(ring(2.6,1.9,.4,MET2));e.add(cyl(1.9,.3,BLK));part('bind',e,{zoom:4,press:.008})}
 {const e=dirG(root,-158,124,-16,[1,0,0]);e.add(cyl(1.3,.35,GRN,{seg:20}));part('led',e,{zoom:4})}}
/* battery and the lever under it */
{const Q=G(root),g=G(Q);base=Q;lim(g,-250,-196,36,158,-21,21,DARK,5,1.6);lim(g,-251,-196,154,172,-22,22,BODY,4,1.6);
 for(const s of [1,-1]){for(const [a,b] of [[110,139],[77,105],[44,73]]){lim(g,-244,-203,a,b,s*21-.7,s*21+.7,MID,3,.4);const e=dirG(g,-223.5,(a+b)/2,s*21.7,[0,0,s]);e.add(k.frame(41*S,(b-a)*S,1.4*S,3*S,.4*S,BLK))}lim(g,-229,-208,157,171,s*22-.8,s*22+.8,DARK,2,.4)}
 lim(g,-252,-250,48,140,-14,14,MID,2,.5);part('batt',g,{zoom:10,n:[-.8,.5,-1]});
 {const e=G(g);const c=dirG(e,-189.5,171,-30,[0,0,1]);c.add(cyl(3,60,MET2));for(const s of [1,-1]){const n=dirG(e,-189.5,171,s*23,[0,0,s]);n.add(knurl(7.4,9,32,KN,{w:.7,d:.8}));put(n,ring(5.8,4,.4,MET),0,0,9)}lim(e,-199,-184,160,174,-20.4,20.4,BODY,3,1);part('thumb',e,{zoom:6,n:[-.5,.4,-1]})}
 {const e=dirG(g,-233,172,0,[0,1,0],[-1,0,0]);e.add(ring(7,6,.5,MET2));e.add(cyl(6,.7,MID));put(e,ring(2.6,2.1,.15,WHITE),0,0,.7);put(e,box(.5,2.4,.2,WHITE),0,2,.7);put(e,cyl(.7,.3,GRN),0,-3.8,.6);part('bpow',e,{zoom:5,n:[0,.5,1],press:.015})}
 {const e=dirG(g,-215,172,0,[0,1,0],[-1,0,0]);for(let i=0;i<4;i++)put(e,rb(1.6,3.4,.3,.6,GRN,.05),-9+i*6,0,0);part('blev',e,{zoom:5,n:[0,.5,1]})}
 k.extra('nobat',Q,true);base=root}
{const g=G(root);lim(g,-256,-200,30,35.6,-22,22,BODY,2,.8);lim(g,-256,-251,35,48,-22,22,BODY,2,.8);part('bshelf',g,{zoom:8,n:[-.8,.5,-1]});const q=pl(smooth([[-205,30],[-226,30],[-236,20],[-255,8],[-252,3],[-230,14],[-205,17]],2),30,DARK,.8);q.position.z=-15*S;root.add(q);part('brel',q,{zoom:7,n:[-1,-.1,-.7]})}

/* ---------- roll motor ---------- */
{const g=G(root),e=dirG(g,-192,0,0,[1,0,0]);e.add(cyl(41,4,DARK,{seg:96}));put(e,cyl(44,31,MOT,{seg:96}),0,0,3);put(e,cyl(44,7,BODY,{seg:96,top:40}),0,0,34);put(e,cyl(18,3,DARK,{seg:64}),0,0,41);for(let i=0;i<4;i++){const t=(i*90+45)*rad;bolt(e,Math.cos(t)*35,Math.sin(t)*35,40.6,2.6)}for(const y of [27])put(dirG(g,-159,41,0,[0,1,0]),cyl(5,4,BODY));const c=dirG(g,-191,0,0,[-1,0,0]);c.add(rb(40,62,8,5,DARK,1));put(c,rb(18,60,7,3,BODY,.8),0,-2,7);part('rollm',g,{zoom:9,n:[-1,.1,-.6]})}
{const g=G(root);g.add(wire([[-202,-32,-6],[-202,-44,-6],[-196,-56,-10],[-180,-63,-18],[-155,-64,-28],[-136,-60,-36],[-127,-50,-40],[-126,-40,-40]],2.6,RUB));put(dirG(g,-202,-26,-6,[0,-1,0]),cyl(4.4,14,BLK));put(dirG(g,-126,-30,-40,[0,-1,0]),cyl(4.4,14,BLK));part('rcable',g,{zoom:9,n:[-1,-.2,-1]})}

/* ---------- roll arm with its open lattice ---------- */
{const g=G(root),para=(x,y,w,h,s)=>[[x-w/2+(s>0?5:0),y+h/2],[x+w/2-(s>0?0:5),y+h/2],[x+w/2-(s>0?5:0),y-h/2],[x-w/2+(s>0?0:5),y-h/2]];
 const holes=[];for(let i=0;i<5;i++)for(const s of [1,-1])holes.push(para(-22-i*27.4,s*12,21,11,s));
 for(const s of [1,-1]){const P=cutout(smooth([[34,19.6],[34,-19.6],[-141,-19.6],[-141,19.6]],3),holes,11,BODY,.7);P.position.z=(s>0?160:-171)*S;g.add(P)}
 const bh=[];for(const q of [1,-1])for(let i=0;i<3;i++)for(const y of [12,-.5,-13])bh.push(para(q*(56+i*26),y,20,9.6,y>5?1:-1));
 const B=cutout([[-140,20],[-46,20],[-38,27],[38,27],[46,20],[140,20],[140,-19.6],[46,-19.6],[38,-22],[-38,-22],[-46,-19.6],[-140,-19.6]],[...bh,pill(-23,23,8,2)],12,BODY,.7);const h=G(g,-149,0,0);h.rotation.y=Math.PI/2;h.add(B);
 for(const s of [1,-1]){const L=pl(s>0?[[-141,171],[-149,140],[-137,137],[-130,160]]:[[-141,-171],[-130,-160],[-137,-137],[-149,-140]],39,BODY,.6);const m=G(g,0,-19.6,0);m.rotation.x=-Math.PI/2;L.scale.y=-1;m.add(L);L.material=L.material}
 for(const s of [1,-1])for(const [x,y] of [[-137,12],[-137,-12]])bolt(dirG(g,x,y,s*171,[0,0,s]),0,0,-.2,3);
 lim(g,-140,-114,19,27,-52,-28,BODY,2,.8);{const t=dirG(g,-143,20,90,[0,1,0],[-1,0,0]);t.rotation.z=0;put(t,txt('R O N I N',5),0,0,.8)}
 part('yoke',g,{zoom:15,n:[.6,.4,-1]});
 {const e=dirG(root,-138,2,0,[1,0,0]);e.add(cyl(11,3,MET2,{seg:64}));put(e,ring(11,9.4,2,SILV),0,0,3);put(e,cyl(9.4,1.4,MET),0,0,3);put(e,cyl(4.6,.4,BLK,{seg:6}),0,0,4.3);part('advroll',e,{zoom:7,n:[0,.25,1]})}}

/* ---------- tilt axis ---------- */
{const X=55,g=G(root),e=dirG(g,X,0,-126,[0,0,-1]);e.add(cyl(36,38,MOT,{seg:96}));put(e,cyl(36,3,MOT,{seg:96,top:33}),0,0,38);put(e,cyl(32,10,CAP,{seg:96}),0,0,40);put(e,cyl(32,3,CAP,{seg:96,top:29}),0,0,50);for(const a of [0,90,180,270]){if(a==180)continue;const w=G(e,Math.cos(a*rad)*37,Math.sin(a*rad)*37,0);w.add(cyl(6,20,MOT,{seg:40}));bolt(w,0,0,19.6,3)}for(const a of [60,180,300])bolt(e,-Math.cos((a)*rad)*25,Math.sin(a*rad)*25,52.6,2.6);lim(g,12,32,-20,20,-172,-158,BODY,2,.8);for(const y of [12,-12])bolt(dirG(g,14,y,-172,[0,0,-1]),0,0,0,3.4);put(dirG(g,17,0,-172,[0,0,-1]),rb(9,13,1.4,2,DARK,.3));part('tiltm',g,{zoom:9,n:[.3,.2,-1]});
 {const h=G(root),b=dirG(h,X,0,140,[0,0,1]);b.add(cyl(9,12,SILV,{seg:64}));put(b,cyl(21,21,BODY,{seg:64}),0,0,10);put(b,cyl(21,2,BODY,{seg:64,top:18}),0,0,31);put(b,ring(15,13.6,.5,BLK),0,0,33);lim(h,30,50,-19,19,158,171,BODY,2,.8);part('bear',h,{zoom:7,n:[.4,.3,1]})}}

/* ---------- camera frame ---------- */
{const X=55,Z=[-112,128];
 {const g=G(root);for(const z of Z){const p=dirG(g,X,-20,z,[0,-1,0]);p.add(cyl(12.4,14,BODY,{seg:64}));put(p,cyl(10.4,112,CF,{seg:56}),0,0,3);put(p,cyl(15,6,BODY,{seg:56}),0,0,115);for(const s of [1,-1]){const q=dirG(g,X,-88,z+s*10.5,[0,0,s]);q.add(rb(5.6,88,.6,.5,BODY,.1));for(let i=0;i<17;i++)put(q,box(i%4?3:6,.6,.2,WHITE),0,40-i*5,.6)}}part('posts',g,{zoom:12,n:[1,.2,-.4]})}
 {const g=G(root);for(const z of Z){lim(g,X-14,X+14,-20,20,z-14,z+14,BODY,6,2);for(const s of [-6,6])put(dirG(g,X+14,11,z+s,[1,0,0]),cyl(3,.4,DARK,{seg:28}));const e=dirG(g,X,0,z+(z>0?-14:14),[0,0,z>0?-1:1]);e.add(cyl(10,2,BODY));put(e,cyl(7,.5,MET2),0,0,2)}part('pcl',g,{zoom:9,n:[1,.2,-.5]})}
 {const g=G(root);for(const x of [X-17,X+17]){put(dirG(g,x,-68,-100,[0,0,1]),cyl(8.4,216,CF,{seg:48}));for(const z of Z)put(dirG(g,x,-68,z,[0,0,z>0?-1:1]),cyl(10,34,BODY,{seg:48}))}for(let i=0;i<9;i++)for(const s of [1,-1])put(dirG(g,X+25.5,-66,8+(i-4)*22,[1,0,0]),box(.6,2.6,.2,WHITE),0,s*1.6,0);part('lbars',g,{zoom:13,n:[1,.5,-.3]})}
 for(const s of [1,-1]){const z=s>0?Z[1]:Z[0],g=G(root),a=arc(X,-68,16.5,0,360,48).slice(0,-1).map(([x,y])=>[X+(x-X)*2,y]);const q=pl(a,27,BODY,1.6);q.position.z=(z-13.5)*S;g.add(q);const e=dirG(g,X+1,-68,z+s*13.4,[0,0,s]);e.add(rb(52,17,1.6,5,RLEV,.5));put(e,rb(47,12.6,2.2,4,DARK,.4));put(e,rb(22,9.6,3,3,BODY,.4),s*4,0,.8);bolt(e,-s*19,0,2,3.6);part(s>0?'vadjr':'vadjl',g,{zoom:8,n:[.5,.3,s]})}}
/* camera base and power breakout box */
{const CB=G(root,2,-101,8);{const root=CB,X=53;
 {const g=G(root);lim(g,18,87,45,49,-40,40,BODY,1.4,.6);for(const s of [1,-1])lim(g,18,87,48,64,s*33-7,s*33+7,BODY,1.6,.7);for(const s of [1,-1])lim(g,20,85,58,61.4,s*24-3,s*24+3,BODY,.8,.3);
  for(const s of [1,-1]){const o=pl(smooth([[84,47],[80,38],[80,20],[86,16],[86,25],[82,25],[82,38],[86,47]],1),12,BODY,.6);const l=pl(smooth([[86,48],[20,48],[25,40],[25,26],[18,26],[18,16],[86,16],[86,26],[80,26],[80,40]],2),10,BODY,1);l.position.z=(s*33-5)*S;g.add(l)}
  for(let i=0;i<4;i++)bolt(dirG(g,30+i*15,49,0,[0,1,0]),0,0,0,2);part('cbase',g,{zoom:8,n:[1,.7,-.6]});
  {const e=dirG(root,64,54,-40,[0,0,-1]);e.add(rb(52,8,3,3,LEVM,.7));put(e,rb(18,14,5,3,LEVM,.8),18,0,1);put(e,cyl(4.6,7,BODY),-20,0,0);bolt(e,-20,0,6.6,2.6);part('foreaft',e,{zoom:6,n:[-.3,.6,1]})}
  {const e=dirG(root,28,55,40.2,[0,0,1]);e.add(rb(15,9,2.4,1.6,MET2,.5));part('platelock',e,{zoom:6,n:[1,.9,.4]})}
  for(const s of [1,-1]){const e=dirG(root,86,21,s*38,[1,0,0]);hang(e,-1.8,23);part(s>0?'rlevr':'rlevl',e,{zoom:6,n:[-s*.4,.2,1]})}}
 {const g=G(root);lim(g,31,76,-4,20,-38,38,DARK,2,.8);lim(g,29,75,-6,-3.6,-33,33,MID,1,.4);for(const s of [1,-1]){lim(g,31,73,-6,25,s*40-1.6,s*40+1.6,BODY,1.4,.5);for(const x of [38,68]){const e=dirG(g,x,8,s*41.6,[0,0,s]);bolt(e,0,0,0,3.2);put(e,rb(5,3,.5,1.2,BLK,.1),0,-5.4,0)}}part('box',g,{zoom:7,n:[1,.3,-.7]});
  {const e=dirG(root,76,10.6,12,[1,0,0]);e.add(rb(30,14.6,1.6,1.4,RUB,.4));put(e,txt('P TAP',3),0,3.4,1.7);put(e,txt('12V',2.6),0,-.6,1.7);for(const s of [1,-1])put(e,ring(1.1,.8,.12,WHITE),s*7,-.6,1.7);part('ptapf',e,{zoom:5,n:[0,.1,1]})}
  {const e=dirG(root,76,10.6,-11.6,[1,0,0]);e.add(rb(15,14.6,1.6,1.4,RUB,.4));put(e,txt('USB',2.6),0,1,1.7);part('usbp',e,{zoom:5,n:[0,.1,1]})}
  {const e=dirG(root,68,20,10,[0,1,0],[-1,0,0]);e.add(rb(16,8,.6,1.4,BLK,.1));put(e,txt('IMU',2.4),0,-5.4,.1);for(let i=0;i<4;i++)put(e,box(.8,3,.5,GOLD),-3+i*2,0,.4);part('imu',e,{zoom:5,n:[0,-1.3,1]})}
  const r=dirG(root,31,11,0,[-1,0,0]);
  {const e=G(r,-13.5,0,0);e.add(rb(14.4,8.6,.8,1.2,DARK,.2));put(e,rb(12.4,6,1,1.6,BLK,.1));for(const s of [1,-1])put(e,ring(1.7,1.1,.6,GOLD),s*3.3,0,.9);part('ptapr',e,{zoom:5})}
  {const e=G(r,3,.6,0);e.add(k.frame(11.4*S,4*S,.8*S,.5*S,1.4*S,LIGHT));put(e,box(9.6,2.6,.3,BLK),0,0,.2);put(e,box(6,.8,.8,LIGHT),0,.9,.3);part('lbp',e,{zoom:5})}
  {const e=G(r,17,0,0);e.add(rb(8.8,3.4,.8,.4,BLK,.1));for(let i=0;i<6;i++)put(e,box(.5,1.2,.9,GOLD),-3+i*1.2,-.4,.2);part('gcu',e,{zoom:5})}}}}

/* ---------- remote controller, p. 29: x and y from the straight front view ---------- */
{const RC=dirG(root,0,-141,440,[1,0,0],[0,1,0]),q=.697,X=a=>(a-369.5)*q,Y=a=>(695.5-a)*q,D=34;base=RC;const g=G(RC);
 const O=smooth([[290,460],[330,452],[350,436],[389,436],[409,452],[448,460],[476,461],[490,484],[492,560],[491,640],[478,680],[440,692],[369,695.5],[299,692],[262,680],[249,640],[248,560],[250,484],[264,461]].map(([a,b])=>[X(a),Y(b)]),10);
 const f=pl(O,D,k.mat('#a4a9ab',{roughness:.55}),4);f.position.z=-D*S;g.add(f);
 const line=P=>g.add(wire(P.map(([a,b])=>[X(a),Y(b),.1]),.55,DARK));line([[304,458],[345,488],[389,534]]);line([[272,681],[340,678],[410,658],[455,634],[491,606]]);line([[433,594],[455,633],[473,676]]);
 {const t=G(g,X(388),Y(637),0);put(t,k.text('RONIN',{h:5*S,color:'#333'}),0,0,.1)}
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
