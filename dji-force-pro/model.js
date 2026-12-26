/* DJI Force Pro (2019), 3D model. Scale: 0.045 units per mm. x = right, y = up, z = toward the operator.
 Shapes and places: the two drawings on p. 3 of the manual. They are parallel views at an angle, so each side was turned back into a flat picture and measured.
 The manual prints no size. The scale comes from the adapter on p. 5, which has 7 mm and 10 mm holes: the unit is then about 59 mm wide. */
const FPRO=(k)=>{
const T=k.T,S=.045,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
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

const Y=v=>v-65,Zd=z=>20-z; /* v = height above the lower edge of the front panel, z = depth behind the front of the body, both in mm */
const GLS=q('#0d1012',.18,{metalness:.2}),PNL=q('#232527',.5),HMP=q('#1c1e20',.68);
const FR=(p,x,v,z=-4)=>dirG(p,x,Y(v),Zd(z),[0,0,1]),RT=(p,z,v,x=29.5)=>dirG(p,x,Y(v),Zd(z),[1,0,0]),LF=(p,z,v,x=29.5)=>dirG(p,-x,Y(v),Zd(z),[-1,0,0]),RR=(p,x,v,z=44)=>dirG(p,-x,Y(v),Zd(z),[0,0,-1]);
/* plan polygon [x, depth] between two heights */
const slab=(p,P,v0,v1,m,b=0)=>{const g=pl(P.map(([x,z])=>[x,-Zd(z)]),v1-v0,m,b);g.rotation.x=-Math.PI/2;return put(p,g,0,Y(v0),0)};
const hex=(p,r)=>{p.add(ring(r,r*.78,.5,BLK));p.add(cyl(r*.76,.5,MET2,{seg:32}));put(p,cyl(r*.4,.3,BLK,{seg:6}),0,0,.45);return p};

/* ---------- housing ---------- */
{const g=G(root);
 /* lower part with rounded lower corners */
 const lo=[[29.5,120.5],[-29.5,120.5],...arc(-24.5,.5,5,180,270,8),...arc(24.5,.5,5,270,360,8)].map(([x,v])=>[x,Y(v)]);put(g,pl(lo,18.4,BODY,.5),0,0,Zd(18.4));
 /* upper part with a round bay for each of the two knobs */
 {const bay=c=>arc(c,8.5,8.5,0,180,20);slab(g,[[-24.6,0],[-24,0],...bay(-15.5).reverse(),[-7,0],[7,0],...bay(15.5).reverse(),[24,0],[24.6,0],[24.6,18.4],[-24.6,18.4]],120,127.5,BODY);
  for(const m of [1,-1]){const c=[[24.4,120],[29.5,120],...arc(24.5,122.5,5,0,90,10),[24.4,127.5]].map(([x,v])=>[m*x,Y(v)]);put(g,pl(m>0?c:c.reverse(),18.4,BODY,.3),0,0,Zd(18.4))}}
 /* rear plate, bent outward around the roll wheel */
 const R=[...arc(22.5,120.5,5.5,0,90,6),...arc(-22.5,120.5,5.5,90,180,6)],P=[...R,[-28,86.5],[-32,83],[-33,79],[-33,73],[-32,69],[-28,65.500],...arc(-23,1.5,5,180,270,6),...arc(23,1.5,5,270,360,6)].map(([x,v])=>[x,Y(v)]);put(g,pl(P,2.2,DARK,.5),0,0,Zd(20.4));
 /* chin under the panel, with the names of the two ports */
 {const c=pl([...arc(-23.4,-.5,4,180,270,6),...arc(23.4,-.5,4,270,360,6),[27.4,1],[-27.4,1]].map(([x,v])=>[x,Y(v)]),3.6,BODY,.8);put(g,c,0,0,Zd(0));put(FR(g,-13.5,-2),txt('DC IN',2.1),0,0,-.25);put(FR(g,13.9,-2),txt('DC OUT',2.1),0,0,-.25)}
 /* ledges with the names of the two knobs */
 for(const [s,n] of [[-1,'PAN'],[1,'TILT']]){const c=pl([[-7.7,114.5],[7.7,114.5],[7.7,120.5],[-7.7,120.5]].map(([x,v])=>[x,Y(v)]),3.6,BODY,.7);put(g,c,s*15.5,0,Zd(0));const f=FR(g,s*15.5,117.2);put(f,txt(n,2.3),0,0,-.25)}
 part('body',g,{zoom:12,n:[1,.2,.3]})}
/* rear shell with the battery */
{const g=G(root);const O=[[28.6,20],[28.6,24],[27.7,26.5],[22.8,33.8],[21.4,35.2],[16.5,37.1],[-16.5,37.1],[-21.4,35.2],[-22.8,33.8],[-27.7,26.5],[-28.6,24],[-28.6,20]];const a=[.94,.97,1];slab(g,O.map(([x,z])=>[x*.985,20.4+(z-20.4)*.95]),-2.6,-1.4,HMP);slab(g,O,-1.4,107,HMP,.4);
 /* sloping shoulder */
 {const L=[];for(let i=0;i<=8;i++){const t=i/8;L.push(O.map(([x,z])=>[x*(1-.05*t),Y(106.9+7*t),Zd(20.4+(z-20.4)*(1-.42*t))]))}g.add(skin(L,HMP))}
 /* bulge behind the antenna */
 slab(g,[[16.2,20],[16.2,21.8],[8,32],[-8,32],[-16.2,21.8],[-16.2,20]],114,127.4,HMP,.5);
 const t=RR(g,0,100.4,37.1);t.add(txt('FORCE',3.9));put(t,txt('PRO',2.2),0,-4.2,0);
 /* oval recess across the bend of the shell, left and right */
 for(const s of [1,-1]){const L=[[19.8,35.850],[21.4,35.250],[22.8,33.850],[26.8,27.900]],v=[],ix=[];let len=[0];for(let i=1;i<4;i++)len.push(len[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const T0=len[3];for(let i=0;i<=30;i++){const t=(1-Math.cos(i/30*Math.PI))/2*T0;let j=0;while(j<2&&t>len[j+1])j++;const f=(t-len[j])/(len[j+1]-len[j]),h=3.4*Math.sqrt(Math.max(0,1-(2*t/T0-1)**2));const x=mix(L[j][0],L[j+1][0],f)+.12,z=mix(L[j][1],L[j+1][1],f)+.12;v.push(s*x,Y(12+h),Zd(z),s*x,Y(12-h),Zd(z));if(i){const q=i*2;ix.push(q-2,q-1,q,q-1,q+1,q)}}g.add(surf(v,ix,BLK))}
 part('hump',g,{zoom:11,n:[.3,.2,-1]});
 for(const s of [1,-1])hex(RR(g,s*23,122.6,20.4),3.2)}
/* mounting holes */
for(const [id,x,r] of [['h1',-11,2.6],['h2',0,4.1],['h3',11,2.6]]){const e=RR(root,x,17.3,37.2);e.add(ring(r+1.6,r+.2,.5,BODY));e.add(ring(r+.2,r-.5,.3,MET2));e.add(cyl(r-.4,.12,BLK));part(id,e,{zoom:5})}

/* ---------- front panel ---------- */
{const g=G(root);const N=[],top=[[-29,113.2],[29,113.2]];const P=[[27.6,1],[27.6,47],[25.8,48],[25.8,65.500],[27.6,66.5],[27.6,83.7],[25.8,84.7],[25.8,102],[27.6,103],[27.6,111],[27,113.2],[-27,113.2],[-27.6,111],[-27.6,103],[-25.8,102],[-25.8,84.7],[-27.6,83.7],[-27.6,66.5],[-25.8,65.500],[-25.8,48],[-27.6,47],[-27.6,1]].map(([x,v])=>[x,Y(v)]);put(g,pl(P,4,PNL,.9),0,0,Zd(0));
 for(const s of [1,-1])for(const v of [4.6,111-.3])hex(FR(g,s*24.4,v,-3.9),2.5);
 {const e=FR(g,7.7,36);const Q=arc(0,0,1.4,130,410,16);for(let j=0;j<Q.length-1;j++){const [a,b]=Q[j],[c,d]=Q[j+1],w=box(Math.hypot(c-a,d-b)+.1,.35,.1,WHITE);w.rotation.z=Math.atan2(d-b,c-a);put(e,w,(a+c)/2,(b+d)/2,0)}put(e,box(.35,1.6,.1,WHITE),0,1,0)}
 part('panel',g,{zoom:10,n:[0,0,1]})}
{const e=FR(root,0,72.9);e.add(rb(39.2,65.5,.5,1.4,GLS,.15));put(e,rb(31.6,53.8,.12,.2,BLK,.02),0,74.6-72.9,.5);part('screen',e,{zoom:8})}
for(const [id,s,v] of [['mount',-1,93.3],['back',-1,56.6],['follow',1,93.3],['toggle',1,56.6]]){const e=FR(root,s*25.4,v,-2.6);const g=pl([[s*-3,-8.3],[s*-3,8.3],[s*1.4,8.3],[s*2.4,7.4],[s*2.4,-7.4],[s*1.4,-8.3]].slice()[s>0?'reverse':'slice'](),2.2,DARK,.6);e.add(g);part(id,e,{zoom:5,press:.012,n:[s*.3,0,1]})}
const rbt=(x,v,r,m,h=1)=>{const e=FR(root,x,v);e.add(ring(r+1.1,r+.1,.35,MET2));put(e,cyl(r,h,m,{seg:48,top:r*.95}),0,0,0);return e};
{const e=rbt(-16,32.4,3.5,DARK);put(e,txt('SLEEP',1.35),0,0,1);part('sleep',e,{zoom:4,press:.01})}
{const e=rbt(14.8,32,3.5,RED);put(e,cyl(.5,.1,WHITE),0,0,1);part('power',e,{zoom:4,press:.01})}
{const e=rbt(-21.6,15.6,2.6,DARK);put(e,txt('C1',1.8),0,0,1);part('c1',e,{zoom:4,press:.01})}
{const e=rbt(20.5,14.9,2.6,DARK);put(e,txt('C2',1.8),0,0,1);part('c2',e,{zoom:4,press:.01})}
{const e=FR(root,-.2,20);e.add(ring(12.2,11.6,.4,MET2));e.add(cyl(11.4,1.6,DARK,{seg:72}));for(let i=0;i<56;i++){const a=i/56*2*Math.PI,b=box(3.6,.55,.7,MID);b.rotation.z=a;put(e,b,Math.cos(a)*9.6,Math.sin(a)*9.6,1.7)}part('jog',e,{zoom:5})}
{const e=FR(root,-.2,20,-5.4);e.add(ring(7.5,6.2,.9,DARK));e.add(cyl(6.1,.5,MID));put(e,cyl(5,.9,DARK,{top:4.8}),0,0,.2);part('ok',e,{zoom:4,press:.01})}

/* ---------- top: two knobs and the antenna ---------- */
for(const [id,x] of [['pan',-15.5],['tilt',15.5]]){const e=dirG(root,x,Y(120.6),Zd(8.5),[0,1,0],[0,0,-1]);e.add(cyl(6,1.6,DARK));const g=knurl(6.4,14,36,KN,{w:.75,d:.6,gap:.4});put(e,g,0,0,1.6);for(let i=1;i<7;i++)put(e,ring(6.85,6.3,.22,BLK),0,0,1.6+i*2);put(e,cyl(6.2,.7,DARK,{top:5.7}),0,0,15.4);part(id,e,{zoom:5,n:[0,-.8,.7]})}
{const Q=G(root);base=Q;const e=dirG(Q,0,Y(127.4),Zd(23),[0,1,0],[0,0,-1]);e.add(cyl(7.4,1.2,DARK));put(e,knurl(6,12,34,KN,{w:.75,d:.5,gap:.4}),0,0,1.3);for(let i=1;i<6;i++)put(e,ring(6.4,5.9,.2,BLK),0,0,1.3+i*2);put(e,cyl(4.7,4.6,DARK),0,0,13.2);
 /* folding joint and rod */
 put(e,rb(4.8,8.5,9,1,BLK,.4),0,0,15.6);put(e,cyl(6.1,3.4,BLK),0,0,23.4);for(const s of [1,-1])put(e,rb(2.6,7,8,1,BLK,.4),s*3.95,0,16.6);for(const s of [1,-1])put(dirG(e,s*5.2,0,20.8,[s,0,0]),cyl(1,.2,MET2),0,0,0);
 put(e,cyl(6.1,32,BLK,{top:5.4}),0,0,26.8);put(e,cyl(5.4,80,BLK,{top:5.1}),0,0,58.8);put(e,cyl(5.15,1.8,BLK,{top:4.2}),0,0,138.8);part('ant',e,{zoom:14,n:[.6,-.9,.1]});k.extra('noant',Q,true);base=root}

/* ---------- roll wheel on the left, under its guard ---------- */
{const e=LF(root,8.6,75.6);const w=knurl(7.6,4.2,36,KN,{w:.75,d:.6,gap:.3});put(e,cyl(3,2.2,DARK),0,0,0);put(e,w,0,0,2);part('roll',e,{zoom:5,n:[-.8,.1,.8]})}
{const e=LF(root,8.6,75.6);const side=s=>[[s*6.3,-9.4],[s*6.1,-8.4],[s*4.7,-6],[s*4.6,-4.6],[s*6,-1.8],[s*6.3,0],[s*6,1.8],[s*4.6,4.6],[s*4.7,6],[s*6.1,8.4],[s*6.3,9.4]];
 const O=[...side(1),[5.9,10],[-5.9,10],...side(-1).reverse(),[-5.9,-10],[5.9,-10]];put(e,pl(O,2,BODY,.7),0,0,6.6);
 for(const s of [1,-1]){const P=[[-29.4,13.2],[-32.5,13.8],[-35.4,12.2],[-37.9,9.4],[-37.9,7.6],[-36.4,7.6],[-33.6,10],[-29.4,11.4]].map(([x,y])=>[x,Y(75.6+s*y)]);put(e,put(new T.Group,pl(P,12.6,BODY,.4)),0,0,0);const w=e.children[e.children.length-1];w.rotation.y=Math.PI/2;w.position.set(-6.3*S,-(Y(75.6))*S,-29.5*S)}
 put(e,txt('ROLL',2.2),0,-.6,8.6);part('guard',e,{zoom:6,n:[-.2,.2,1]})}

/* ---------- right side: lock and USB-C ---------- */
{const e=RT(root,8.6,74.6);e.add(ring(1,.6,.1,DARK));e.add(cutout(rrect(8.8,15.6,2.4),[rrect(7,13.8,1.8)],.4,MET2,.1));e.add(rb(7,13.8,.15,1.8,BLK,.02));put(e,rb(5,10.4,1.5,.8,KN,.3),0,1.2,.15);for(let i=0;i<6;i++)put(e,box(4.4,.4,.4,MID),0,-1.3+i,1.7);part('lock',e,{zoom:5});const t=RT(root,8.6,85.4,29.6);t.add(txt('LOCK',1.9));put(t,cutout([[-1.3,-.9],[1.3,-.9],[0,1]],[[[-.7,-.55],[.7,-.55],[0,.45]]],.1,WHITE,0),0,2.8,0)}
{const e=RT(root,8.1,32);e.add(rb(11.8,17,.7,1.4,RUB,.25));put(e,rb(2.4,10,1.2,.8,RUB,.2),6.4,0,0);const u=G(e,0,0,.75);const L=(a,b,c,d,w=.35)=>{const l=box(Math.hypot(c-a,d-b),w,.1,LIGHT);l.rotation.z=Math.atan2(d-b,c-a);put(u,l,(a+c)/2,(b+d)/2,0)};put(u,cyl(.7,.1,LIGHT),0,2.6,0);L(0,2.6,0,-2);L(0,-1.4,1.5,0);L(1.5,0,1.5,.9);L(0,-.6,-1.5,.6);L(-1.5,.6,-1.5,1.5);put(u,pl([[-.7,-2],[0,-3],[.7,-2]],.1,LIGHT,0),0,0,0);part('usbc',e,{zoom:4})}
/* places of the two ports under the unit; their form is not in the manual */
for(const [id,x] of [['dcin',-13.5],['dcout',13.9]]){const e=dirG(root,x,Y(-4.6),Zd(8),[0,-1,0]);e.add(rb(13,10,.35,1.6,MET2,.1));put(e,rb(11.8,8.8,.1,1.2,DARK,.02),0,0,.35);part(id,e,{zoom:4,n:[0,.5,1]})}

/* ---------- adapter from the box, straight view on p. 5 ---------- */
{const g=G(root);base=g;const c=(x,y,r)=>arc(x,y,r,0,360,24).slice(0,-1);
 const o=[...arc(14.8,4.5,3,0,90,6),...arc(-14.8,4.5,3,90,180,6),[-17.8,-62.500],[17.8,-62.500]];const H=[];for(const x of [-11,11])H.push(c(x,0,3.5),c(x,-17.8,3.5),c(x,-40.3,2.7));H.push(c(0,0,5),c(0,-17.8,5),c(0,-40.3,4));
 const e=RR(g,0,17.3,37.4);e.add(cutout(o,H,5.5,MET2,.4));{const f=G(e,0,-57,0);const z=cutout([...arc(14.8,30,3,0,90,6),...arc(-14.8,30,3,90,180,6),[-17.8,0],[17.8,0]],[c(-11,18,2.7),c(11,18,2.7),c(0,18,4)],5.5,MET2,.4);z.rotation.x=Math.PI/2;put(f,z,0,0,0)}
 for(const x of [-11,11]){const s=G(e,x,0,5.4);s.add(cyl(4.7,4,DARK));put(s,cyl(2.4,.2,BLK,{seg:6}),0,0,4)}
 part('adap',e,{zoom:9,n:[.3,.2,1]});k.extra('adapter',g);base=root}
return {root}};
