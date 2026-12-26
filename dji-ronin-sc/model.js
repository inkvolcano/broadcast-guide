/* DJI Ronin-SC, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the underside of the grip, z = the right side of the camera (the tilt motor).
 The pan axis is x = 0, z = 0. Sizes come from the left view on p. 5, the front view on p. 10 and both views on p. 3 and 4 of the manual,
 scaled by the centimetre marks on the arms and the printed height of 370 mm (p. 28). */
const RONINSC=(k)=>{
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

/* the clamp that holds a sliding arm: round, two flat sides, ribs along the arm (local y). Local z = outward */
const clamp=(p,z0,z1)=>{const A=(a,b)=>arc(0,0,23.5,a,b,16);put(p,pl([...A(-52,52),...A(128,232)],2.6,BODY,.4),0,0,z1-2.6);for(const s of [-1,1])put(p,pl([...(s>0?A(-52,52):A(128,232)),...(s>0?[[12.2,18.5],[12.2,-18.5]]:[[-12.2,-18.5],[-12.2,18.5]])],z1-2.6-z0,BODY,.3),0,0,z0);const e=G(p,0,0,z1);for(let i=0;i<10;i++)put(e,box(1.5,36.6,.8,DARK),-12.4+i*2.75,0,.05);for(const x of [-16.5,16.5])for(const y of [-11.2,11.2]){const h=G(e,x,y,0);h.add(ring(2.9,2.4,.3,BLK));h.add(cyl(2.4,.25,CAP))}};
/* small slide lock in a slot along local x, with an open and a closed padlock */
const slide=(p,L=12,w=4.6)=>{p.add(pl(pill(-L/2,L/2,w/2),.35,BLK,0));const h=G(p,L/2-1.6,0,.3);h.add(pl(pill(-3,3,w/2-.5),1.5,MID,.3));for(let i=0;i<4;i++)put(h,box(.6,w-1.6,.7,DARK),-2.2+i*1.45,0,1.7);for(const s of [-1,1]){const l=G(p,s*(L/2+5.4),0,0);l.rotation.z=-Math.PI/2;put(l,box(2,1.5,.15,WHITE),0,-.6,.1);const a=ring(.95,.65,.12,WHITE);put(l,a,s<0?.7:0,.4,.02)}};
const Y0=128.5;
/* ---------- grip with the battery ---------- */
{const g=G(root),W=17.4,E0=2.3;
 g.add(solid([[0,-32,17,-17,17,E0],[1.4,-33,18,-18,18,E0],[24,-33,18,-18,18,E0],[27,-32.9,17.2,-17.9,17.9,E0],[33,-32.6,13.9,-W,W,E0],[37,-32.5,13.6,-W,W,E0],[107,-32.5,13.9,-W,W,E0]],BODY,72));
 const skinP=(a0,a1,y0,y1,d,m,n=40,dx=0)=>{const v=[],ix=[];for(let j=0;j<=n;j++){const t=mix(a0,a1,j/n)*rad,c=Math.cos(t),e=Math.sin(t),x=-9.3+pw(c,E0)*(23.2+d+dx),z=pw(e,E0)*(W+d+dx/8);v.push(x,y1(x),z,x,y0(x),z);if(j){const q=j*2;ix.push(q-2,q-1,q,q-1,q+1,q)}}return surf(v,ix,m)};
 {const v=[],ix=[];for(let j=0;j<=120;j++){const t=j/120*2*Math.PI,x=-7.5+pw(Math.cos(t),E0)*25.6,z=pw(Math.sin(t),E0)*18.1,y=18.4-(x+9)*.14;v.push(x,y+.35,z,x,y-.35,z);if(j){const q=j*2;ix.push(q-2,q-1,q,q-1,q+1,q)}}g.add(surf(v,ix,BLK))}
 for(const [m,d,k2] of [[BLK,.12,.5],[RUB,.4,0]])g.add(skinP(125,235,()=>27-k2,()=>104,d,m));
 const F=78,sl=y=>x=>y-(Math.max(x,-3)+3)*.2;g.add(skinP(-F-3,F+3,sl(37.6),()=>103.6,.15,BLK));g.add(skinP(-F,F,sl(38.6),()=>102.8,.45,RUB));
 for(let i=0;i<20;i++)g.add(skinP(-F+6,F-6,sl(88-i*2.35),sl(89.3-i*2.35),1,BLK,30));
 {const t=txt('RONIN',6);t.rotation.z=-Math.PI/2;Lz(g,-13.6,49,-W-.1).add(t)}
 for(const [r2,z] of [[5.2,-.05]]){const h=dirG(g,-12,0,0,[0,-1,0]);h.add(ring(r2,r2-1.2,.3,MET2))}
 part('grip',g,{zoom:15,n:[1,0,.5]});
 const b=Lz(g,3.4,10.6,-18);b.add(k.frame(5.6*S,5.6*S,1*S,.5*S,.5*S,MET2));b.add(rb(4.6,4.6,.8,.7,MID,.2));part('gbtn',b,{zoom:6,press:.012});
 const l=G(g);for(let i=0;i<4;i++)put(Lz(l,-2.6-i*2.7,10.2,-17.95),rb(1.2,3.9,.45,.55,WHITE,.05));part('battled',l,{zoom:6,n:[0,0,-1]})}
/* ---------- control head ---------- */
const H=G(root,0,Y0,0),plan=s=>smooth([[28.3,0],[28,9],[24.5,19.5],[14,27.2],[-21,27.2],[-34.5,21.5],[-36,19],[-36,0]],7).map(([x,z])=>[x,s*z]);
{const g=G(H),PL=()=>[...plan(1),...plan(-1).reverse().slice(1,-1)];
 const slab=(y0,y1,m,d=0)=>{const P=PL();g.add(skin([y0,y1].map(y=>P.map(([x,z])=>[x*(1-d/32),y,z*(1-d/27)])),m))};
 slab(-5.4,48,BODY);slab(47.8,48.5,BLK,.5);slab(-4,-3.1,BLK,-.12);
 {const P=PL();g.add(skin([48.3,56.6,58].map((y,i)=>P.map(([x,z])=>[x*(i==2?.965:1),y+(i?(x+36)/64*1.9:0),z*(i==2?.96:1)])),BODY));const tp=dirG(g,0,58.05,0,[0,1,0]);}
 {const P=PL(),R=[[-5.3,1],[-6.6,1.002]].map(([y,f])=>P.map(([x,z])=>[x*f,y,z*f]));for(let i=1;i<=10;i++){const t=i/10,y=mix(-6.6,-21.6,t);R.push(P.map(([x,z])=>{const a=Math.atan2(z,x+4),q=[-9.2+pw(Math.cos(a),2.3)*23.4,pw(Math.sin(a),2.3)*17.6],e=t<.12?t*.6:t;return [mix(x,q[0],e),y,mix(z,q[1],e)]}))}g.add(skin(R,BODY));g.add(solid([[-25,-32.8,14.2,-17.7,17.7,2.3],[-21.4,-32.9,14.3,-17.8,17.8,2.3]],BODY,72))}
 for(const [x,z] of [[-28,13.5],[-28,-13.5]]){const h=dirG(g,x,57.75+(x+36)/64*1.9,z,[0,1,0]);h.add(ring(3.3,2.8,.35,DARK));h.add(cyl(2.8,.3,CAP))}
 {const t=dirG(g,28.25,53,0,[1,0,0]);t.add(txt('RONIN-SC',3))}
 for(const s of [1,-1]){const v=s>0?G(g,-21,22,27.25):Lz(g,-21,22,-27.25);put(v,box(.35,51,.12,BLK),0,0,0)}
 const P=dirG(g,-36,0,0,[-1,0,0]);
 {const l=G(P,0,39.6,0);for(let i=0;i<3;i++){const e=G(l,(i-1)*8,0,0);e.add(ring(1.2,.75,.2,MET2));e.add(cyl(.8,.15,WHITE));put(e,txt(String(i+1),2),0,2.5,.1)}part('leds',l,{zoom:6})}
 {const j=G(P,0,24.4,0);j.add(ring(11.2,10,1,DARK));j.add(lathe([[10.1,.9],[9,.3],[5,.06],[0,.06]].map(p=>p.map(a=>a*S)),BLK));put(j,cyl(5,2.4,DARK,{top:4}),0,0,0);const h=G(j,0,0,2.2);h.add(cyl(4.2,6.8,MID));put(h,knurl(4,1.6,18,KN,{w:.7,d:.8,gap:.2}),0,0,6.8);put(h,cyl(3.6,1.2,MID),0,0,6.8);for(let i=0;i<8;i++){const q=box(2.6,.3,.2,DARK);const a=i*Math.PI/4;q.rotation.z=a;put(h,q,Math.cos(a)*1.9,Math.sin(a)*1.9,8.05)}part('joy',j,{zoom:7})}
 const bt=(id,x,f)=>{const b=G(P,x,5.5,0);b.add(ring(4.7,4.1,.45,DARK));const c=G(b);c.add(cyl(4,.9,MID,{top:3.8}));f(c);part(id,c,{zoom:6,press:.015})};bt('mbtn',-8,c=>put(c,txt('M',3),0,0,1));bt('rec',8,c=>put(c,cyl(.8,.2,RED,{seg:20}),0,0,.9));
 {const b=dirG(g,-28.2,37,24.35,[-.4,0,.92]);b.add(pl(rrect(6.4,9.6,3.15,8),.6,MET2,.15));const c=G(b,0,0,.4);c.add(pl(rrect(4.8,8,2.35,8),.5,MID,.2));put(c,ring(1.35,1.05,.15,WHITE),0,0,.5);put(c,box(.35,1.2,.18,WHITE),0,.6,.55);part('power',b,{zoom:6,press:.012})}
 {const u=dirG(g,27.7,30.8,0,[1,0,0]);u.add(rb(17,20.6,1.1,2,RUB,.4));put(u,rb(7,3,.9,1,RUB,.3),0,-11.2);const e=G(u,0,0,1.15);put(e,box(5.4,.45,.12,WHITE));put(e,pl([[2.6,1],[4.2,0],[2.6,-1]],.12,WHITE,0));put(e,cyl(.75,.14,WHITE,{seg:12}),-2.7,0,0);part('usbc',u,{zoom:7})}
 {const q=G(g,0,0,-8);q.add(pl([[21,2.6],[28.4,2.6],[29.2,1.4],[28.9,-4],[29.8,-8],[28,-8.6],[25,-7],[21,-5]],17,MID,.9));part('trig',q,{zoom:7,n:[1,0,0]})}
 {const l=Lz(g,0,3.6,-26.4);l.add(rb(42,7.4,1.2,.8,BLK,.2));const h=G(l,0,0,.8);h.add(pl([[-24.6,-3],[-24.6,3],[-20,3],[7.4,2.8],[7.4,-2.8],[-20,-3]],2.2,MID,.5));for(let i=0;i<4;i++)put(h,box(.5,5.4,.4,DARK),-11-i*1.4,0,2.5);const t=txt('LOCK',2.4);put(l,t,-18.4,6.6,.95);put(l,pl([[1.3,1],[1.3,-1],[-1.3,0]],.12,WHITE,0),-22.8,6.6,.1);part('griplock',l,{zoom:7})}
 for(const s of [-1,1]){const c=s<0?Lz(g,0,26.2,-27):G(g,0,26.2,27);c.add(rb(21,30,1.4,3,DARK,.3));put(c,rb(19.4,28.4,.8,2.4,BODY,.3),0,0,1.3);for(const x of [6.5,-6.5])for(const y of [11,-11]){const q=G(c,x,y,1.95);if(s<0){q.add(ring(2.4,1.7,.35,MET2));q.add(cyl(1.6,.2,BLK,{seg:6}))}}
  if(s<0){for(const y of [10.2,-9.8]){put(c,ring(1.9,1.5,.3,MET2),0,y,2);put(c,cyl(1.5,.12,BLK),0,y,2);put(c,txt('M4',2),0,y*.5+.2,2.05)}put(c,rb(10.8,5.6,.3,.8,BLK,.1),0,0,2);for(let i=0;i<4;i++)for(const y of [1.25,-1.25])put(c,cyl(.85,.35,GOLD,{seg:18}),-3.75+i*2.5,y,2.1);put(c,rb(3.6,5.4,.2,1,BLK,.05),-8.2,0,2)}
  else for(const y of [8.6,-8.6]){put(c,ring(3.6,2.7,.4,DARK),0,y,2);put(c,cyl(2.7,.3,MET2),0,y,2);put(c,cyl(1.3,.35,BLK,{seg:6}),0,y,2)}
  part(s<0?'rsa':'rsar',c,{zoom:7})}
 {const q=dirG(g,-28.5,57.7,0,[0,1,0],[1,0,0]);q.add(pl(pill(-5.4,5.4,2.4),.35,BLK,0));put(q,pl(pill(-1.2,1.2,2.4),4.8,MID,.4),-3.2,0,.1);for(const s of [-1,1]){const l=G(q,s*10.6,0,0);put(l,box(1.9,1.4,.15,WHITE),0,-.6,.15);put(l,ring(.9,.6,.12,WHITE),s>0?.7:0,.4,.1)}part('panlock',q,{zoom:7,n:[.25,-1,.8]})}
 part('head',g,{zoom:12,n:[-.9,.2,.7]})}
/* ---------- pan axis ---------- */
{const m=dirG(H,0,60,0,[0,1,0]);m.add(cyl(24,14.6,MOT,{seg:96,top:23.6}));put(m,cyl(23.6,4,MOT,{seg:96,top:19.4}),0,0,14.6);put(m,cyl(24.4,.7,BLK,{seg:96}),0,0,-.4);put(dirG(H,0,60.7,-23.9,[0,0,-1]),rb(4,1.6,.4,.3,DARK,.1));part('panm',m,{zoom:10,n:[1,-1.2,.4]});
 const c=dirG(H,0,0,0,[0,1,0],[1,0,0]);clamp(c,78.6,91);part('panc',c,{zoom:9,n:[.6,.8,.5]});
 const l=Lz(H,0,83.8,-23);lever(l,-Math.PI/2,12.6,3,15);part('panlev',l,{zoom:8,n:[0,.3,1]});
 const a=G(H),se=[[-11.7,-4],[-10.2,-5.5],[10.2,-5.5],[11.7,-4],[11.7,2],[8.4,5.5],[-8.4,5.5],[-11.7,2]],cy=84;a.add(beam(smooth([[46.4,cy],[-41,cy],[-71,127]],16),se,BODY));{const e=dirG(a,46.3,cy,0,[1,0,0]);e.add(pl(se.map(([z,y])=>[z*.99,y*.97]),2.7,MID,1.3))}{const t=dirG(a,0,cy+5.55,0,[0,1,0],[1,0,0]);for(const s of [-1,1])for(let i=0;i<=10;i++)put(t,box(i%5?1.3:2.4,.3,.1,WHITE),s*6,24+i*1.5,0);for(const y of [26,33,38])put(t,cyl(.7,.15,WHITE,{seg:12}),0,y,0)}
 for(const z of [-7,7]){const e=dirG(a,-61.5,103.4,z,[-.82,-.57,0]);screw(e,0,0,0,2.4,MET2)}part('panarm',a,{zoom:11,n:[0,0,-1]});
 const rl=Lz(H,-61.5,110,-11.7);rl.rotation.z=55*rad;slide(rl);part('rolllock',rl,{zoom:7})}
/* ---------- roll axis: x forward along the axis, 0 = the rear cap ---------- */
const AN=35.2*rad,R=G(H,-91.5,130,0);R.rotation.z=AN;
{const m=dirG(R,0,0,0,[-1,0,0]);m.add(lathe([[0,.1],[12.4,.1],[12.6,-.2],[18.2,-.2],[18.5,.1],[21.2,-.1],[23.3,-3],[23.3,-18.4],[0,-18.4]].map(p=>p.map(a=>a*S)),MOT));put(m,ring(18.1,12.7,.15,BLK),0,0,-.15);put(m,ring(23.45,23,.4,BLK),0,0,-3.4);part('rollm',m,{zoom:11});
 const c=dirG(R,18.6,0,0,[1,0,0]);c.add(cyl(23.1,.8,BLK,{seg:96}));put(c,cyl(22.8,14.6,BODY,{seg:96}),0,0,.7);put(c,cyl(22.8,1.6,BODY,{seg:96,top:20.4}),0,0,15.2);part('rollc',c,{zoom:9,n:[.9,.3,-.3]});
 const a=G(R),o=smooth([[22,-8],[22,54],[26,63.5],[84,105.4],[92,108.5],[126,108.5]],10),n1=smooth([[34.6,-8],[34.6,57],[93,97.6],[126,97.6]],8),W=11.2;
 {const P=[...o,...n1.reverse()],q=dirG(a,0,W,0,[0,1,0],[1,0,0]);q.add(pl(P.map(([x,z])=>[z,x]),2*W,BODY,1.2));q.children[0].position.z=-2*W*S}
 {const nx=-.58,nz=.81,e=dirG(a,52,0,82.9,[nx,0,nz],[0,1,0]);put(e,txt('RONIN',8.6),0,0,-.35)}
 part('rollarm',a,{zoom:13,n:[-.3,.1,1]});
 const tl=dirG(R,102,W+.05,103.2,[0,1,0],[0,0,1]);slide(tl);part('tiltlock',tl,{zoom:7})}
/* ---------- tilt axis ---------- */
const TT=G(R,128.8,-.6,0);TT.rotation.z=-AN; /* level again */
{const g=G(TT);put(g,lathe([[0,0],[13,0],[13.3,-.3],[18,-.1],[20,-1],[23.4,-3],[23.4,-23.5],[0,-23.5]].map(p=>p.map(a=>a*S)),MOT),0,0,121);put(g,ring(13.2,12.8,.25,BLK),0,0,120.95);put(g,ring(23.55,23.1,.4,BLK),0,0,115);put(g,cyl(23,1.2,BLK,{seg:96}),0,0,96.6);put(g,cyl(23.4,16.2,MOT,{seg:96}),0,0,80.4);put(g,ring(23.6,23.1,.4,BLK),0,0,92.5);part('tiltm',g,{zoom:11});
 const c=Lz(TT,0,0,0);clamp(c,-80.4,-67.5);part('tiltc',c,{zoom:9,n:[-.2,.1,1]});
 const l=dirG(TT,23,0,74.5,[1,0,0],[0,1,0]);lever(l,-Math.PI/2,12.4,3,16);part('tiltlev',l,{zoom:8,n:[1,.2,.4]});
 const a=G(TT);
 /* path in y-z: centre line, normal thickness 11 to 8.5, width in x 23.3 to 35.4 */
 {const O=smooth([[80,38],[80,-41],[61,-70],[55,-74.5],[-42,-74.5],[-44.5,-72]],7),N=smooth([[69,38],[69,-41],[57.6,-61],[50,-66],[-43,-66],[-44.4,-68]],7);const n=Math.min(O.length,N.length);const at=(P,t)=>{let L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const d=t*L.at(-1);let i=1;while(i<P.length-1&&L[i]<d)i++;const f=(d-L[i-1])/(L[i]-L[i-1]||1);return [mix(P[i-1][0],P[i][0],f),mix(P[i-1][1],P[i][1],f)]};
  const Rr=[],N2=90;for(let i=0;i<=N2;i++){const o=O.length==N.length?[O,N].map(P=>{const u=i/N2*(P.length-1),j=Math.min(Math.floor(u),P.length-2),f=u-j;return [mix(P[j][0],P[j+1][0],f),mix(P[j][1],P[j+1][1],f)]}):[at(O,i/N2),at(N,i/N2)];const y=o[0][1],w=y>-41?11.65:mix(11.65,17.7,Math.min(1,(-41-y)/27)**1.8),b=1.6,q=[[-w,b],[-w+b,0],[w-b,0],[w,b],[w,1e9],[w-b,1e8],[-w+b,1e8],[-w,1e9]];const dz=o[1][0]-o[0][0],dy=o[1][1]-o[0][1],th=Math.hypot(dz,dy)||1;Rr.push(q.map(([x,t])=>{const s=t==1e8?th:t==1e9?th-b:t;return [x,o[0][1]+dy/th*s,o[0][0]+dz/th*s]}))}a.add(skin(Rr,BODY))}
 {const e=Lz(a,0,0,69);put(e,pl([...rrect(15.8,78,3)].map(([x,y])=>[x,y]),.3,BLK,.05),0,-6,-.15);for(const s of [-1,1])for(let i=0;i<=30;i++)put(e,box(i%5?.8:i%10?1.7:2.5,.35,.1,WHITE),s*(6-(i%5?.4:i%10?.85:1.25)),30.6-i,.2);for(let i=0;i<4;i++)put(e,txt(String(i),2.2),0,30.6-i*10,.22)}
 {const e=G(a,0,0,80);put(e,cutout(rrect(18.6,76,2),[pill(-22,22,2.2).map(([x,y])=>[y,x+4])],.5,MID,.1),0,-4,-.1);for(const x of [-5.4,5.4]){screw(e,x,29,.4,2.2,MET2);screw(e,x,-37,.4,2.2,MET2)}}
 {const f=dirG(a,17.75,0,0,[1,0,0],[0,1,0]);for(let i=0;i<=40;i++)put(f,box(.3,i%5?.9:i%10?1.6:2.4,.1,WHITE),-13.5+i,-67-(i%5?.45:i%10?.8:1.2),0);for(let i=0;i<=4;i++)put(f,txt(String(i),2),-13.5+i*10,-71.2,.05)}
 part('tiltarm',a,{zoom:12,n:[-.5,.2,1]});
 const s=dirG(TT,-17.7,-69.6,33,[-1,0,0]);s.add(rb(20,7.4,.6,1,BODY,.2));put(s,rb(10,4,.4,1.95,MET2,.1),0,0,.6);put(s,rb(8.6,2.7,.45,1.3,BLK,.05),0,0,.65);put(s,rb(6.6,.8,.5,.3,DARK,.05),0,0,.75);part('usbctl',s,{zoom:7,n:[.1,.65,1]});
 /* camera mounting plate: base with a dovetail channel from front to back. The profile is z, y */
 const p=G(TT),q=dirG(p,-18,0,0,[1,0,0],[0,1,0]),yb=-31;/* front view: 113.5 = tilt centre; plate shown at the left view height */
 const F0=y=>y-122.1;q.add(pl([[21,69.8],[2,69.8],[2,68.4],[5,65.4],[5,64.4],[-35,64.4],[-35,67],[-32,68.6],[-32,69.8],[-43,69.8],[-43.5,57],[-41.5,54.6],[19.5,54.6],[21.6,57.4]].map(([z,y])=>[-z,F0(y)]),36,BODY,.6));
 {const t=y=>F0(y);put(dirG(p,0,t(69.9),11.6,[0,1,0],[1,0,0]),pl(rrect(15,31,1.6),.4,RUB,.1));put(dirG(p,8,t(70.3),6.8,[0,1,0]),ring(2.4,1.7,.2,BLK));put(dirG(p,0,t(69.9),-37.6,[0,1,0],[1,0,0]),pl(rrect(8.6,31,1.4),.4,RUB,.1));const h=dirG(p,8,t(64.5),-24,[0,1,0],[1,0,0]);h.add(pl(pill(-4,4,1.6),.15,BLK,0));put(h,cyl(1.7,4,SIL),-3.6,0,0);put(h,cyl(.8,.15,BLK,{seg:6}),-3.6,0,4)}
 {const e=dirG(p,18.7,F0(58.6),13.6,[1,0,0]);put(e,pl([[-.9,1.5],[.9,1.5],[0,-1.7]],.12,WHITE,0))}
 {const w=G(p,0,F0(40.6),0);const z=box(37.6,6.4,25,BODY);put(w,rb(37.6,6.4,25,1.2,BODY,.7),0,3.2,-5);put(w,rb(24,8,20,1,DARK,.3),0,10,-2.6)}
 part('camplate',p,{zoom:11,n:[.7,.6,-.6]});
 const sp=Lz(TT,10.5,-60.4,-43.4);sp.add(ring(3.1,2.5,.5,DARK));sp.add(cyl(2.4,4.6,MET2));part('safety',sp,{zoom:7});
 const l2=dirG(TT,.2,F0(41),7.5,[0,-1,0],[1,0,0]);lever(l2,-Math.PI*.25,12,1.2,17);part('platelev',l2,{zoom:8,n:[0,-.1,1]})}
/* ---------- extended grip / tripod ---------- */
{const g=G(root),h=dirG(g,-.6,0,0,[0,-1,0]);h.add(cyl(17.6,10.4,BODY,{seg:64}));put(h,cyl(16.4,10,DARK,{seg:64,top:14}),0,0,10);{const t=dirG(g,17.1,-5,0,[1,0,0]);t.add(txt('RONIN-S',2.6))}
 for(let i=0;i<3;i++){const a=(i*120+99)*rad,sx=Math.sin(a),cz=Math.cos(a),dn=.26,l=dirG(g,-.6+sx*12,-13.6,cz*12,[sx,-dn,cz],[0,1,0]),LL=148;l.add(skin([[0,-10,10,-6,5.4],[10,-12,12,-6.4,6],[60,-12.4,12.4,-6.4,6],[LL-12,-12.4,12.4,-6,6],[LL-4,-12,12,-7.4,4.6],[LL,-9,9,-7.4,.6]].map(([w,x0,x1,y0,y1])=>Array.from({length:28},(_,j)=>{const t=j/28*2*Math.PI;return [(x0+x1)/2+pw(Math.cos(t),4)*(x1-x0)/2,(y0+y1)/2+pw(Math.sin(t),4)*(y1-y0)/2,w]})),BODY));const tp=dirG(l,0,5.9,LL/2+1,[0,1,0],[0,0,-1]);tp.add(rb(17,LL-28,.6,4,RUB,.2));put(l,rb(19,3,15,1.2,RUB,.5),0,-7.4,LL-18)}
 for(let i=0;i<3;i++){const a=(i*120+99+60)*rad,q=dirG(g,-.6+Math.sin(a)*16.4,-16,Math.cos(a)*16.4,[Math.sin(a),0,Math.cos(a)]);q.add(rb(15,13,1.6,2,BODY,.4))}part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
return {root}};
