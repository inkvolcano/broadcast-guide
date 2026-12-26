/* DJI Ronin-M (2015), 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the tilt axis, z = the right side of the camera.
 The pan axis is x = 0, z = 0. Lengths and heights: the straight side view on p. 10 of the manual. Widths: the view on p. 7, solved with the points of the side view.
 Scale: the printed 210 mm depth and 500 mm width. Remote control: p. 28. */
const RONINM=(k)=>{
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
const root=G(k.scene,0,-114,0);base=root;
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
/* clamp lever: round head along +z, handle hanging at angle a */
const hang=(p,a=-1.9,L=18)=>{const g=lever(p,a,8,3.4,L);g.traverse(o=>{if(o.material===LEVM)o.material=RLEV});return g};
/* woven rubber sleeve with the light diamonds of the drawing */
const weave=(p,r,h,rows,n=8)=>{p.add(cyl(r,h,RUB,{seg:56}));for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const t=(i+(j%2)/2)/n*6.283,e=dirG(p,Math.cos(t)*r,Math.sin(t)*r,(j+.5)*h/rows,[Math.cos(t),Math.sin(t),0],[0,0,1]);e.add(pl([[0,2.4],[1.5,0],[0,-2.4],[-1.5,0]],.25,LIGHT,0))}for(let j=0;j<rows*3;j++)put(p,ring(r+.12,r-.2,.35,BLK),0,0,(j+.5)*h/rows/3)};

/* ---------- handle bar: top handle, bar, side handles, quick release mount ---------- */
{const W=G(root);base=W;
 {const g=G(W);const c=dirG(g,-33,328.5,0,[1,0,0]);weave(c,17.8,116,9);
  put(c,cyl(18.6,16.5,BODY,{seg:64}),0,0,115);put(c,ring(18.9,18.2,.9,BLK),0,0,118);put(c,ring(18.9,18.2,.9,BLK),0,0,127);put(c,cyl(16,.5,MID,{seg:48}),0,0,131.4);
  const d=dirG(g,-33,328.5,0,[-1,0,0]);d.add(cyl(18.6,16,BODY,{seg:64}));for(const z of [4,9])put(d,ring(18.9,18.2,.8,BLK),0,0,z);put(d,cyl(14,48.5,BODY,{seg:56}),0,0,0);
  const at=(u,v)=>[[-61+u*27.6,309-u*47.5],[-81+u*35,304-u*60]].reduce((A,B)=>[A[0]+(B[0]-A[0])*v,A[1]+(B[1]-A[1])*v]);
  const H=[];for(let i=0;i<4;i++)for(const h of [0,1]){const u0=.03+i*.245+(h?.09:0),v0=h?.55:.12,v1=h?.88:.46,t=h?-.07:.07;H.push([at(u0,v0),at(u0+t,v1),at(u0+t+.19,v1),at(u0+.19,v0)])}
  const A=cutout(smooth([[-60.7,317],[-81.6,317],[-81,304],[-46,244],[-41,240],[-28,240],[-20.8,246.7],[-20.8,259],[-33.4,261.5],[-61,309]],3),H,18,BODY,.8);A.position.z=-9*S;g.add(A);part('handle',g,{zoom:10,n:[.6,.5,-.7]})}
 {const g=G(W);for(const s of [1,-1]){const c=dirG(g,0,258.7,0,[0,0,s]);put(c,cyl(12.8,205,CF,{seg:64}));put(c,cyl(13.5,34,BODY,{seg:64}),0,0,55);put(c,cyl(14.2,4,BODY,{seg:64}),0,0,246);put(c,cyl(11.4,.5,DARK,{seg:48}),0,0,250)}part('bars',g,{zoom:15,n:[.8,.5,-.5]})}
 {const g=G(W);for(const s of [1,-1]){const c=dirG(g,0,258.7,0,[0,0,s]);c.add(cyl(17.2,26,BODY,{seg:64}));}
  lim(g,-20,20,232,256,-23,23,BODY,3,1.2);lim(g,-28,-14,234,254,-14,14,BODY,2,.8);lim(g,14,22.6,233.4,240,-24,24,DARK,1,.3);
  put(dirG(g,0,215.5,0,[0,1,0]),cyl(29,19,BODY,{seg:96}));put(dirG(g,0,214.8,0,[0,1,0]),cyl(26.6,1,DARK,{seg:96}));part('qrm',g,{zoom:8,n:[1,.35,-.5]})}
 {const g=G(W);for(const s of [1,-1]){const c=dirG(g,0,258.7,0,[0,0,s]);put(c,knurl(18,37,22,KN,{w:2.4,d:1.4}),0,0,25);put(c,cyl(18.4,2,BODY,{seg:64}),0,0,25);put(c,cyl(18.4,2,BODY,{seg:64}),0,0,61)}part('gscrew',g,{zoom:8,n:[1,.35,-.5]})}
 {const e=dirG(W,27,247,10,[1,0,0]);hang(e,.1,21);part('qrlev',e,{zoom:6,n:[.4,.2,1]})}
 {const e=dirG(W,-28.6,223,0,[-1,0,0]);e.add(cyl(6,2.4,BODY));put(e,rb(9,10.5,3.4,1.4,MET2,.5),0,0,2);part('safety',e,{zoom:6})}
 for(const s of [1,-1]){const Q=G(W,0,282,s*224),g=G(Q);Q.rotation.x=s*-.13;
  {const b=dirG(g,0,-42,0,[0,1,0]);b.add(ring(19,15.6,41.6,BODY));put(b,cyl(15.4,.6,BLK,{seg:48}),0,0,36);const c=dirG(g,0,-23.5,0,[0,0,s]);c.add(cyl(18.4,20,BODY,{seg:56}));put(c,ring(18.6,14.4,5,BODY),0,0,18)}
  const d=dirG(g,0,-42,0,[0,-1,0]);d.add(cyl(18.7,18.6,BODY,{seg:64}));for(const z of [6,16])put(d,ring(19,18.3,.8,BLK),0,0,z);const h=G(d,0,0,18.6);weave(h,17.6,113,9);put(d,cyl(18.6,20.5,BODY,{seg:64}),0,0,131.5);put(d,ring(18.9,18.3,.9,BLK),0,0,136);put(d,cyl(15,.5,DARK,{seg:48}),0,0,152);
  const e0=G(W);e0.add(Q);part(s>0?'gripr':'gripl',e0,{zoom:11,n:[1,.3,s*.4]});
  const e=dirG(W,19,273,s*222,[1,0,0]);hang(e,-1.7,18);part(s>0?'glevr':'glevl',e,{zoom:6,n:[.4,.1,1]})}
 k.extra('nobar',W,true);base=root}

/* ---------- pan motor and pan arm ---------- */
{const g=G(root),up=(y,r,h,m,o={})=>put(dirG(g,0,y,0,[0,1,0]),cyl(r,h,m,{seg:96,...o}));up(165.8,28,6,MET2);up(171.6,30.6,31,MOT);up(202,30.6,6,BODY);up(207.6,29,6.6,BODY);up(214,24,3,MET2);part('panm',g,{zoom:9,n:[1,.2,-.5]})}
{const g=G(root);
 const a=pl([[-20,172.4],[-54,172.4],[-51,180],[-46,200],[-43,207],[-38,209.4],[-20,209.4]],36,BODY,1);a.position.z=-18*S;g.add(a);
 lim(g,-188,-44,172.4,205.6,-16,16,BODY,1.4,.6);for(const s of [1,-1]){lim(g,-187,-50,198,205.8,s*16-1.4,s*16+1.4,BODY,1,.4);lim(g,-187,-44,172.2,181,s*16-1.4,s*16+1.4,BODY,1,.4);lim(g,-187,-50,182,197,s*16-.4,s*16+.4,DARK,.6,.1)}
 lim(g,-193,-186.5,167.5,206.8,-19,19,BODY,2,.6);part('slider',g,{zoom:10,n:[-.5,.6,-1]})}
{const g=G(root),e=dirG(g,-192,183,0,[-1,0,0]);e.add(cyl(7,3,DARK));put(e,knurl(11.4,11.5,14,KN,{w:2,d:1.2}),0,0,2);part('pknob',e,{zoom:7,n:[.4,.3,1]})}
/* knuckle with its clamp */
{const g=G(root);lim(g,-171,-128,166,207.8,-22,22,BODY,3,1);lim(g,-171.6,-127.4,196.4,197.2,-22.3,22.3,BLK,.3,.05);
 const s1=pl(smooth([[-140,206],[-140,214],[-145,216],[-154,216],[-159,214],[-159,206]],1.4),12,BODY,.6);s1.position.z=6*S;g.add(s1);const s2=pl(smooth([[-140,206],[-140,214],[-145,216],[-154,216],[-159,214],[-159,206]],1.4),12,BODY,.6);s2.position.z=-18*S;g.add(s2);part('knuck',g,{zoom:8,n:[-.4,.6,-1]});
 {const b=dirG(root,-149.5,212.6,20,[0,0,-1]);b.add(cyl(4,40,MET2,{seg:32}));const q2=pl(smooth([[4,-4],[4,4],[-6,4.6],[-20,1],[-20,-2],[-6,-3]],1.4),12,RLEV,.8);q2.position.z=14*S;b.add(q2);part('ptab1',b,{zoom:6,n:[.3,.9,.7]})}}

/* ---------- vertical arm ---------- */
{const g=G(root),q=pl([[-129,168],[-170.6,168],[-170.6,166],[-160.6,156.5],[-160.6,141],[-163.6,141],[-163.6,153],[-166,158.4],[-170,158.4],[-170,76.5],[-129,67]],38,BODY,1);q.position.z=-19*S;g.add(q);const q2=pl([[-129,67.6],[-133,68],[-161,75],[-163,72],[-160,28],[-161,24],[-129,24]],37,BODY,1);q2.position.z=-18.5*S;g.add(q2);
 lim(g,-132,-127,25,157,-21.6,21.6,BODY,1.6,.6);for(const y of [153,101,40])for(const s of [1,-1]){lim(g,-128,-125.6,y-4.4,y+4.4,s*18.6-3.4,s*18.6+3.4,BODY,1,.3);bolt(dirG(g,-125.6,y,s*18.6,[1,0,0]),0,0,-.2,2)}
 for(const s of [1,-1]){for(let i=0;i<4;i++)lim(g,-159.6,-141,27+i*10.4,35.6+i*10.4,s*19-1.4,s*19+1.4,DARK,1,.3);const e=dirG(g,-160.6,144,s*18.9,[0,0,s]);e.add(ring(5.6,3.6,1,MET2))}
 {const t=dirG(g,-127,100,-7.3,[1,0,0]);put(t,txt('Bind',2.4),0,0,.1)}
 part('varm',g,{zoom:12,n:[.7,.2,-1]});
 {const e=dirG(root,-141.5,120.6,-19,[0,0,-1]);e.add(rb(20,74,2.2,4,DARK,.5));bolt(e,-6,33,2,2.2);bolt(e,6,-33,2,2.2);
  const g3=G(root);g3.add(e);part('ppanel',g3,{zoom:7,n:[-.5,.1,-1]})}
 const door=(id,y,h,l,q)=>{const e=dirG(root,-138,y,-21.2,[0,0,-1]);e.add(rb(12,h,1.4,1.4,RUB,.4));q.forEach(([x,yy,hh])=>put(e,rb(3.4,hh,1.8,.8,MID,.3),x,yy,0));const t=G(e,9.2,0,0);t.rotation.z=Math.PI/2;l.forEach(([s,x])=>put(t,txt(s,1.9),x,0,.1));part(id,e,{zoom:5,n:[.6,.1,1]})};
 door('dbus',129,17,[['D-BUS',0]],[[3,0,11]]);door('usb',101.5,28,[['USB',-6.6],['CAN',7]],[[3,6,11],[3,-7,8]]);
 {const e=dirG(root,-127,94,-7.3,[1,0,0]);e.add(ring(2.2,1.5,.4,MET2));e.add(cyl(1.5,.3,BLK));part('bind',e,{zoom:4,press:.008})}
 {const e=dirG(root,-127,92,-13,[1,0,0]);e.add(cyl(1.2,.35,GRN,{seg:20}));part('led',e,{zoom:4})}}
/* battery */
{const Q=G(root),g=G(Q);base=Q;lim(g,-196,-167,9,149,-20.6,20.6,DARK,4,1.4);lim(g,-196.4,-167.4,113,149.4,-22,22,BODY,3,1.4);lim(g,-196.4,-168,9,24,-22,22,BODY,3,1.2);lim(g,-198,-194,24,118,-19,19,MID,1.8,1);
 for(const s of [1,-1]){for(let i=0;i<7;i++)lim(g,-194,-181,35+i*11.3,36.6+i*11.3,s*20.8-.8,s*20.8+.8,BODY,.6,.2);const v=pl(smooth([[-193,139],[-178,136],[-180,124],[-193,121]],1.4),1,DARK,.2);v.position.z=(s*22-.5)*S;g.add(v);for(let i=0;i<4;i++)lim(g,-191,-181,125+i*3.1,126.4+i*3.1,s*22.6-.3,s*22.6+.3,BLK,.3,.05)}
 part('batt',g,{zoom:9,n:[-1,.3,-.7]});
 {const e=G(Q);lim(e,-168,-156,132,148,-13,13,BODY,2,.8);put(dirG(e,-159.5,145,-27,[0,0,1]),cyl(2.6,54,MET2));for(const s of [1,-1]){const n=dirG(e,-159.5,145,s*20.6,[0,0,s]);n.add(knurl(7.4,8,30,KN,{w:.7,d:.8}));put(n,ring(5.8,4,.4,MET),0,0,8)}part('thumb',e,{zoom:6,n:[-.5,.4,-1]})}
 const r=dirG(Q,-196.4,135,0,[-1,0,0]);
 {const e=G(r);e.add(ring(6.6,5.6,.6,MET2));e.add(cyl(5.6,.8,MID));put(e,cyl(3,.5,DARK),0,0,.6);put(e,cyl(1.3,.4,GRN),0,0,1);part('bpow',e,{zoom:5,press:.015})}
 {const e=G(r,0,-15,0);for(let i=0;i<4;i++)put(e,cyl(1.3,.5,GRN,{seg:20}),(i-1.5)*4.2,0,0);part('blev',e,{zoom:5})}
 k.extra('nobat',Q,true);base=root}

/* ---------- roll motor ---------- */
{const g=G(root),e=dirG(g,-121,0,0,[-1,0,0]);put(e,cyl(26,4,DARK,{seg:96}),0,0,-3);put(e,cyl(30.9,45,MOT,{seg:96}),0,0,0);put(e,ring(31.1,30.4,1,BLK),0,0,8);put(e,cyl(22,10,BODY,{seg:72,top:14}),0,0,45);
 lim(g,-163,-129,20,34,-16,16,BODY,3,1);lim(g,-181,-172,-23,7,-13,13,BODY,2,.7);lim(g,-181.4,-174,-23.6,-13,-13.4,13.4,DARK,1.4,.4);part('rollm',g,{zoom:9,n:[-1,.2,-.6]})}

/* ---------- roll arm ---------- */
{const g=G(root),P=[[47,-128],[14,-126],[-55,-126],[-80,-124],[-100,-112],[-112,-88],[-114,-40],[-114,38],[-111,66],[-104,98],[-86,117],[-55,133],[-20,142],[40,144],[47,144],[47,127],[-34,127],[-70,115],[-91,100],[-95,62],[-97,40],[-97,-41],[-92,-86],[-77,-106],[-55,-111],[14,-111],[47,-111]];
 const y=pl(smooth(P.map(([x,z])=>[x,-z]),6),33.4,BODY,1.4);const m=G(g,0,-17.4,0);m.rotation.x=-Math.PI/2;m.add(y);
 lim(g,-117.5,-95.6,16,22,-42,26,BODY,3,1);lim(g,-117.5,-95.6,-22,-17,-42,26,BODY,3,1);
 /* recesses on the tilt side and around the corner */
 for(const q of [1,-1])for(let i=0;i<5;i++){const x=4-i*22,h=pl([[x,q*13.4],[x-17,q*13.4],[x-13,q*6.4],[x-3,q*6.4]].map(([a,b])=>[Math.max(a,-78),b]).filter((c,j,A)=>!j||c[0]!==A[j-1][0]||c[1]!==A[j-1][1]),.8,DARK,.2);h.position.z=(-126.6)*S;if(i<4)g.add(h)}
 /* slot of the roll adjustment on the inner side */
 lim(g,-97.6,-95.4,-9,9,-34,20,DARK,3,.4);for(const z of [96,42])for(const yy of [12,-13])lim(g,-96.4,-93,yy-2.6,yy+2.6,z-1.4-(z>90?0:0),z+1.4,DARK,.8,.2);
 {const w=dirG(g,-92.6,1,86,[1,0,-.1]);w.add(ring(3,2,.6,MET2))}
 {const t=dirG(g,-106,22.2,-8,[0,1,0],[-1,0,0]);put(t,txt('RONIN-M',4.6),0,0,.1)}
 part('yoke',g,{zoom:15,n:[.6,.5,-1]});
 {const e=dirG(root,-95.4,0,-13,[1,0,0]);e.add(cyl(9.4,3,MET2,{seg:56}));put(e,cyl(9.4,1.6,SILV,{top:8.4}),0,0,3);put(e,cyl(3.4,.4,BLK,{seg:6}),0,0,4.5);part('advroll',e,{zoom:7,n:[0,.25,1]})}}

/* ---------- tilt axis ---------- */
{const X=47,g=G(root),e=dirG(g,X,0,-90,[0,0,-1]);e.add(cyl(28,3,DARK,{seg:96}));put(e,cyl(30,17,MOT,{seg:96}),0,0,2);put(e,ring(30.2,29.4,.8,BLK),0,0,18.6);put(e,cyl(30,31,MOT,{seg:96}),0,0,19.4);put(e,cyl(30,3.6,MOT,{seg:96,top:24}),0,0,50);put(e,ring(24.2,23.4,.5,BLK),0,0,53.4);put(e,cyl(14.2,.9,CAP,{seg:72}),0,0,53.4);for(const a of [0,115,-115]){const w=G(e,Math.cos(a*rad)*19,Math.sin(a*rad)*19,53);w.add(cyl(2.8,.8,BLK,{seg:24}))}
 for(let i=0;i<4;i++){lim(g,X-34-i*4.4,X-32-i*4.4,-16,15.6,-127.2,-112,DARK,.6,.2)}
 part('tiltm',g,{zoom:9,n:[.3,.2,-1]});
 {const h=G(root),b=dirG(h,X,0,124,[0,0,1]);b.add(cyl(10,4,SILV,{seg:56}));put(b,cyl(16.6,18,BODY,{seg:64}),0,0,3);put(b,cyl(16.6,2.6,BODY,{seg:64,top:14}),0,0,21);part('bear',h,{zoom:7,n:[.6,.3,1]})}}

/* ---------- camera frame ---------- */
{const X=47,Z=[-84,112];
 {const g=G(root);for(const z of Z){const p=dirG(g,X,-15,z,[0,-1,0]);p.add(cyl(9.8,15,BODY,{seg:56}));put(p,cyl(8.5,90,CF,{seg:56}),0,0,3);put(p,cyl(10,7.4,BODY,{seg:56}),0,0,91);put(p,cyl(10,1.4,BODY,{seg:56,top:8}),0,0,98.4)}part('posts',g,{zoom:11,n:[1,.2,-.4]})}
 {const g=G(root);for(const z of Z){lim(g,X-12,X+12,-17,14,z-11,z+11,BODY,5,1.8);for(const s of [-5,5])bolt(dirG(g,X+12,8,z+s,[1,0,0]),0,0,0,2.6);const o=z>0?-1:1;const e=dirG(g,X,0,z+o*11,[0,0,o]);e.add(ring(9,6.6,1,BODY));e.add(cyl(6.6,.4,DARK))}part('pcl',g,{zoom:9,n:[1,.2,-.5]})}
 {const g=G(root);for(const x of [65,24]){put(dirG(g,x,-63.6,-74,[0,0,1]),cyl(7.4,176,CF,{seg:48}));for(const z of Z)put(dirG(g,x,-63.6,z+(z>0?-6:6),[0,0,z>0?-1:1]),cyl(9.2,20,BODY,{seg:48}))}part('lbars',g,{zoom:12,n:[1,.5,-.3]})}
 for(const s of [1,-1]){const z=s>0?Z[1]:Z[0],g=G(root),C=44.6,a=arc(C,-64,11.8,0,360,48).slice(0,-1).map(([x,y])=>[C+(x-C)*2.5,y]);const q=pl(a,20,BODY,1.4);q.position.z=(z-10)*S;g.add(q);const e=dirG(g,C+1,-64,z+s*10,[0,0,s]);e.add(pl(smooth([[-24,-6.4],[-24,6.4],[0,8.6],[24,6.4],[24,-6.4],[0,-8.6]],2),6.4,RLEV,.6));put(e,rb(24,9,.6,4,DARK,.2),s*3,0,6.2);put(e,rb(14,9,.8,2,BODY,.2),-s*17,0,6.2);put(e,ring(2.8,1.8,.5,MET2),-s*18.6,0,6.9);part(s>0?'vadjr':'vadjl',g,{zoom:8,n:[.5,.3,s]})}}
/* camera base and power breakout box: center between the two sides of the view on p. 7 */
{const CB=G(root,0,0,8);{const root=CB;
 {const g=G(root);lim(g,8,82,-46,-40,-31,31,BODY,1.4,.6);for(const s of [1,-1]){lim(g,8,82,-42,-33.6,s*25-7,s*25+7,BODY,1.4,.6);const l=pl(smooth([[82,-34],[8,-34],[8,-50],[14,-56],[14,-68],[8,-72],[8,-83],[21,-83],[21,-73],[69,-73],[69,-83],[82,-83],[82,-72],[77,-68],[77,-56],[82,-50]],1.6),8,BODY,.8);l.position.z=(s*26-4)*S;g.add(l);lim(g,8,14,-83,-72,s*26-5,s*26+5,BODY,1,.3)}
  {const e=dirG(g,30,-40,0,[0,1,0]);e.add(rb(16,5,.3,2.4,DARK,.1))}part('cbase',g,{zoom:8,n:[1,.8,-.6]});
  {const e=dirG(root,56,-42.6,-31,[0,0,-1]);e.add(rb(48,11,3,2,BODY,.6));put(e,pl(smooth([[-34,6.4],[-34,-3.6],[-22,-3.6],[-8,-8],[12,-7.4],[28,-7.4],[28,6.4]],1.6),4,RLEV,.7),0,0,3);put(e,rb(22,6.4,.6,3,DARK,.2),-4,-.6,6.8);bolt(e,20,0,6.6,2.8);part('foreaft',e,{zoom:6,n:[-.3,.6,1]})}
  {const e=dirG(root,20,-38,31,[0,0,1]);e.add(rb(13,6.4,2.4,1.4,MET2,.5));part('platelock',e,{zoom:6,n:[.7,.9,.7]})}
  for(const s of [1,-1]){const e=dirG(root,82,-77.8,s*26,[1,0,0]);hang(e,-1.7,20);part(s>0?'rlevr':'rlevl',e,{zoom:6,n:[-s*.4,.2,1]})}}
 {const g=G(root);lim(g,23,67,-98,-77,-29,29,DARK,1.8,.7);for(const s of [1,-1]){lim(g,23,67,-99.5,-73,s*31-1.4,s*31+1.4,BODY,1.2,.4);for(const x of [29,61]){const e=dirG(g,x,-91,s*32.4,[0,0,s]);bolt(e,0,0,0,2.8);bolt(e,0,-5.6,0,1.8)}}part('box',g,{zoom:7,n:[1,.3,-.7]});
  {const e=dirG(root,67,-87.6,11,[1,0,0]);e.add(rb(32,15,1.6,1.4,RUB,.4));put(e,txt('P TAP',3),0,3,1.7);put(e,txt('12V',2.6),0,-1.4,1.7);for(const s of [1,-1])put(e,ring(1.1,.8,.12,WHITE),s*7,-1.4,1.7);part('ptapf',e,{zoom:5,n:[0,.1,1]})}
  {const e=dirG(root,67,-87.6,-15,[1,0,0]);e.add(rb(18,15,1.6,1.4,RUB,.4));part('usbp',e,{zoom:5,n:[0,.1,1]})}
  {const e=dirG(root,62,-77,9,[0,1,0],[-1,0,0]);e.add(rb(16,7,.5,1.4,BLK,.1));for(let i=0;i<4;i++)put(e,box(.8,2.6,.5,GOLD),-3+i*2,0,.3);part('imu',e,{zoom:5,n:[0,-3,1]})}
  const r=dirG(root,23,-87.6,0,[-1,0,0]);
  {const e=G(r,-13.5,0,0);e.add(rb(14.4,8.6,.8,1.2,DARK,.2));put(e,rb(12.4,6,1,1.6,BLK,.1));for(const s of [1,-1])put(e,ring(1.7,1.1,.6,GOLD),s*3.3,0,.9);part('ptapr',e,{zoom:5})}
  {const e=G(r,3,.6,0);e.add(k.frame(11.4*S,4*S,.8*S,.5*S,1.4*S,LIGHT));put(e,box(9.6,2.6,.3,BLK),0,0,.2);put(e,box(6,.8,.8,LIGHT),0,.9,.3);part('lbp',e,{zoom:5})}
  {const e=G(r,17,0,0);e.add(rb(8.8,3.4,.8,.4,BLK,.1));for(let i=0;i<6;i++)put(e,box(.5,1.2,.9,GOLD),-3+i*1.2,-.4,.2);part('gcu',e,{zoom:5})}}}}

/* ---------- remote controller, p. 28: x and y from the straight front view ---------- */
{const RC=dirG(root,0,-114,390,[1,0,0],[0,1,0]),q=.697,X=a=>(a-369.5)*q,Y=a=>(695.5-a)*q,D=34;base=RC;const g=G(RC);
 const O=smooth([[290,460],[330,452],[350,436],[389,436],[409,452],[448,460],[476,461],[490,484],[492,560],[491,640],[478,680],[440,692],[369,695.5],[299,692],[262,680],[249,640],[248,560],[250,484],[264,461]].map(([a,b])=>[X(a),Y(b)]),10);
 const f=pl(O,D,k.mat('#a4a9ab',{roughness:.55}),4);f.position.z=-D*S;g.add(f);
 const line=P=>g.add(wire(P.map(([a,b])=>[X(a),Y(b),.1]),.55,DARK));line([[304,458],[345,488],[389,534]]);line([[272,681],[340,678],[410,658],[455,634],[491,606]]);line([[433,594],[455,633],[473,676]]);
 {const t=G(g,X(388),Y(637),0);put(t,k.text('RONIN-M',{h:4.4*S,color:'#333'}),0,0,.1)}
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
