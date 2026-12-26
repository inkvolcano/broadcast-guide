/* DJI Focus, 3D model: remote controller and motor. Scale: 0.05 units per mm. x = right, y = up with 0 = the bottom, z = to the front (focus wheel).
 Measured from the straight views in the user manual v1.2: side p. 7, rear and bottom p. 8, front p. 17 and 18, motor p. 11. Printed sizes p. 22: 153 x 86 x 90 mm and 90 x 50 x 26 mm. */
const FOCUS=(k)=>{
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
let base;const part=(id,o,p={})=>{const P=o.parent;if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const root=G(k.scene,0,-80,0);base=root;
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

/* ---------- remote controller. Y(t): t mm below the top of the housing ---------- */
const Y=t=>153-t,WX=.95,WY=Y(45.7);
{const R=G(root);base=R;
 /* outline with the bowed top and bottom: 66.1 mm wide, 7.7 mm bow */
 const bow=(w,y0,y1,b,n=16)=>{const o=[];for(let i=0;i<=n;i++){const t=1-2*i/n;o.push([t*w/2,y1-b*t*t])}for(let i=0;i<=n;i++){const t=-1+2*i/n;o.push([t*w/2,y0+b*t*t])}return o};
 const B=G(R);{const o=pl(bow(66.1,Y(151.4),Y(0),7.2),19.4,BODY,.8);o.position.z=-10.5*S;B.add(o)}
 /* front and rear face, a little narrower and bowed out */
 for(const [z,d] of [[9.7,1.4],[-11.3,1.4]])put(B,pl(bow(61,Y(150.6),Y(.8),6.6),d,BODY,.6),0,0,z);
 /* seams of the end caps */
 for(const t of [17.9,134.3])for(const s of [1,-1])put(dirG(B,s*33.1,Y(t),0,[s,0,0]),box(19,.3,.12,BLK));
 /* side screws */
 for(const t of [32.4,120.2])for(const s of [1,-1]){const e=dirG(B,s*33.05,Y(t),0,[s,0,0]);e.add(cyl(2.95,.35,DARK));put(e,cyl(2.6,.3,MET2),0,0,.3);put(e,cyl(1.4,.1,BLK,{seg:6}),0,0,.6)}
 part('rc',B,{zoom:16,n:[-.45,.25,1]});
 const F=G(R);put(F,pl(smooth(bow(55,Y(145.2),Y(6.5),7.4),2),1.9,DARK,.5),0,0,11);part('front',F,{zoom:15,n:[-.3,.15,1]});
 put(R,pl([...pill(-9.3,9.3,1.5),[0,0]].slice(0,-1),.3,BLK,0),0,Y(148.9),11.05);
 /* cable strap piece at the bottom */
 {const e=dirG(R,0,Y(151.3),0,[0,-1,0],[0,0,1]);e.add(pl(rrect(35.7,14,2.6),1.1,DARK,.4));for(const x of [-13.9,13.9]){put(e,ring(2.9,2.2,.5,MET2),x,0,1.1);put(e,cyl(2.2,.4,MET2),x,0,1.1);put(e,cyl(1.3,.1,BLK,{seg:6}),x,0,1.55)}for(const x of [-28.2,28.2]){const q=G(e,x,0,-6.7);q.add(cyl(3.3,1,DARK));put(q,cyl(2.5,1.4,MET2));put(q,cyl(1.4,.1,BLK,{seg:6}),0,0,1.5)}
  const h=G(e,0,0,1.1);h.add(ring(4.2,3.6,.5,MID));part('lan',h,{zoom:7,n:[.2,.3,1]});const l=G(e,0,0,1.1);l.add(cyl(3.5,.2,BLK));put(l,cyl(1.3,.5,MID),0,0,.1);part('link',l,{zoom:6,n:[-.2,.25,1],press:.01})}
 {const e=dirG(R,-32.9,Y(18.6),0,[-1,0,0]);e.add(rb(19.6,1.4,.35,.2,WHITE,.1));part('led',e,{zoom:7,n:[.5,.25,1]})}
 /* top: antenna, power button, communication port */
 const TY=x=>Y(0)-7.2*(x/33)**2;
 {const a=dirG(R,-20.8,TY(20.8)-1.5,0,[0,1,0],[0,0,-1]);a.add(ring(6.6,4.9,1.9,BLK));put(a,cyl(4.6,6.8,MET2,{seg:6}),0,0,.2);put(a,cyl(3.5,3.7,MET2),0,0,7);for(const z of [10.7,12.6])put(a,cyl(3.1,.8,MET2),0,0,z);put(a,cyl(3.5,1.2,MET2),0,0,11.4);put(a,cyl(3.5,12.6,RUB),0,0,13.2);const o=lathe(Array.from({length:9},(_,i)=>{const t=i/8*Math.PI/2;return [3.5*Math.cos(t)*S,3.5*Math.sin(t)*S]}),RUB);put(a,o,0,0,25.8);part('ant',a,{zoom:9,n:[0,-1,.35]});k.extra('noant',a,true)}
 {const a=dirG(R,0,TY(0)-.4,0,[0,1,0],[0,0,-1]);a.add(ring(6.9,6.3,.6,BLK));const c=G(a);c.add(cyl(6.2,1,MID,{top:5.9}));const o=arc(0,0,2,-300,-30,22),i=arc(0,0,1.65,-300,-30,22).reverse();put(c,pl([...o,...i],.1,WHITE,0),0,0,1);c.children.at(-1).rotation.z=75*rad;put(c,box(.35,2,.1,WHITE),0,1.5,1.05);part('power',a,{zoom:7,n:[0,-.7,1],press:.02})}
 {const a=dirG(R,21.2,TY(21.2)+.1,0,[.29,1,0],[0,0,-1]);a.add(ring(7.8,5.8,.35,DARK));put(a,ring(5.7,4.4,.9,MET2));put(a,cyl(4.4,.12,BLK),0,0,.1);put(a,ring(2.6,2.1,.7,MET2),0,0,.1);part('comm',a,{zoom:7,n:[0,-.7,1]})}
 /* USB cover on the right side */
 {const a=dirG(R,33.05,Y(135.8),0,[1,0,0]);a.add(rb(8.4,18.6,.5,1.6,RUB,.2));put(a,rb(6.4,2.4,.9,.8,RUB,.3),0,9.6,.2);const u=G(a,0,-.6,.5);u.rotation.z=Math.PI/2;put(u,box(5.6,.4,.12,WHITE));put(u,pl([[2.8,.9],[4.4,0],[2.8,-.9]],.12,WHITE,0));put(u,cyl(.8,.14,WHITE),-2.8,0,0);put(u,box(.3,1.8,.12,WHITE),-.6,.8,0);put(u,cyl(.55,.14,WHITE),-.2,1.7,0);put(u,box(.3,1.6,.12,WHITE),.5,-.7,0);put(u,box(.9,.9,.14,WHITE),.9,-1.5,0);part('usb',a,{zoom:7,n:[-.4,.1,1]})}
 /* front keys. Middle of the ring: 127.3 mm below the top */
 const NY=Y(127.3);
 {const s=G(R,0,Y(102.7),12.9);s.add(pl(rrect(29.8,18.9,2.4),.5,BLK,.2));put(s,k.screen(27.6*S,16.7*S,960,(c,w,h,st)=>FOCUS_UI.draw(c,w,h,st)),0,0,.62);part('oled',s,{zoom:7,n:[0,-.25,1]})}
 for(const [t,x,y] of [['A',-18.4,7.5],['B',18.4,7.5],['C',-18.4,-7.4],['D',18.4,-7.4]]){const b=G(R,x,NY+y,12.8);b.add(ring(4.5,3.75,.35,BLK));const c=G(b);c.add(cyl(3.6,1.1,MID,{top:3.45}));put(c,txt(t,2.4),0,0,1.15);part('q'+t.toLowerCase(),b,{zoom:7,press:.02})}
 {const n=G(R,0,NY,12.8);n.add(ring(11.4,10.9,.4,BLK));const p=G(n);p.add(ring(10.8,6,.9,MID));for(let i=0;i<4;i++){const a=i*90,q=arc(0,0,10.75,a+27,a+63,10),z=arc(0,0,8.3,a+25,a+65,10).reverse();put(p,pl([...q,...z],1.4,DARK,.3));const r=a*rad,t=pl([[1,0],[-.75,1.3],[-.75,-1.3]],.1,WHITE,0);t.rotation.z=r;put(p,t,Math.cos(r)*8.6,Math.sin(r)*8.6,.92)}part('nav',n,{zoom:7,press:.015});const o=G(R,0,NY,12.8);o.add(ring(5.9,5.3,.7,BLK));const c=G(o);c.add(cyl(5.1,1.5,MID,{top:4.9}));put(c,txt('OK',2.5),0,0,1.55);part('ok',o,{zoom:7,press:.02})}
 /* focus wheel on its posts */
 const W=G(R,WX,WY,0);for(const x of [-21,18.5])for(const y of [-29,29])put(W,rb(7,16,13,2,MID,.2),x,y,11.5);put(W,ring(38.2,25,1.8,DARK),0,0,22.9);put(W,ring(42.8,33,3.3,BODY),0,0,24.6);put(W,cyl(33.4,2,DARK),0,0,27.8);part('wbase',W,{zoom:12,n:[-1,-.35,.3]});
 {const m=G(R,WX,WY,29.7);m.add(ring(41.7,33.8,14.9,MID));put(m,ring(41.75,41.2,.2,WHITE),0,0,14.75);const t=dirG(m,41.75,0,9,[1,0,0]);t.add(box(9,.45,.12,WHITE));part('mark',m,{zoom:12,n:[.4,.35,1]})}
 {const w=G(R,WX,WY,44.6);w.add(cyl(29.9,2,DARK,{seg:96}));const g=G(w,0,0,1.8);g.add(cyl(28.9,22.2,BODY,{seg:96}));put(g,ring(30.6,28,2.6,BODY));put(g,ring(30.6,27.6,2,BODY),0,0,20.2);for(let i=0;i<16;i++){const a=(i+.5)/16*2*Math.PI,e=dirG(g,Math.cos(a)*28.9,Math.sin(a)*28.9,11.1,[Math.cos(a),Math.sin(a),0],[0,0,1]);put(e,rb(4.6,22,1.9,.7,BODY,.6),0,0,-.1)}
  const f=G(w,0,0,24);f.add(cyl(29.6,1.1,DARK,{seg:96,top:28}));put(f,ring(27.1,20.7,.9,MID),0,0,1.1);put(f,ring(20.6,19.2,.5,DARK),0,0,1.1);
  const arcT=(s,r,mid,h,step,dir)=>[...s].forEach((c,i)=>{if(c==' ')return;const a=(mid+(i-(s.length-1)/2)*step*dir)*rad,l=txt(c,h);l.rotation.z=a+(dir<0?-Math.PI/2:Math.PI/2);put(f,l,Math.cos(a)*r,Math.sin(a)*r,2.06)});
  arcT('LOOSEN',23.6,36,2.2,4.5,-1);arcT('TIGHTEN',23.6,-34,2.2,4.1,-1);arcT('Wireless Lens Control System',23.6,180,1.9,2.35,-1);
  for(const s of [1,-1]){const a=pl([[-2.2,.9],[2.2,0],[-2.2,-.9]],.1,WHITE,0);a.rotation.z=(s>0?151:-151)*rad;put(f,a,14.6,s*18.7,2.02)}
  part('wheel',w,{zoom:11,n:[.5,.3,1]});
  const s=G(R,WX,WY,69.6);s.add(cyl(19,.7,DARK,{seg:80}));for(const q of [1,-1]){const o=pl([...arc(0,0,14.8,q>0?16:196,q>0?164:344,30)],.9,BLK,.2);put(s,o,0,0,.4)}put(s,rb(37.8,8.2,2.2,1,BODY,.5),0,0,.5);put(s,rb(3,1,.1,.5,WHITE,0),13.8,0,2.72);part('stiff',s,{zoom:9,n:[.3,.35,1]})}
 /* hard stops and backlight on the left */
 [27,-29].forEach((a,i)=>{const q=(180-a)*rad,e=dirG(R,WX+Math.cos(q)*38.5,WY+Math.sin(q)*38.5,26.2,[Math.cos(q),Math.sin(q),0],[0,0,1]);e.add(pl([[-4.6,-4],[4.6,-4],[4.6,4],[-4.6,4]],7,MID,1));put(e,cyl(1.7,11,MET2),0,0,4);put(e,cyl(4,4.4,MID),0,0,11.2);put(e,cyl(3.4,.3,DARK),0,0,15.5);part('stop'+(i+1),e,{zoom:8,n:[0,.8,.8]})});
 {const e=G(R,WX,WY,0),A=(r,a,b)=>arc(0,0,r,180-a,180-b,16);put(e,pl([...A(44.3,-20,20),...A(37,20,-20)],5.8,MID,.4),0,0,23.4);put(e,pl([...A(45.6,-10,10),...A(40,10,-10)],8,MID,.4),0,0,24.2);{const l=dirG(e,-45.7,0,28.8,[-1,0,0]);l.add(rb(4.8,2.8,.2,.4,BLK,0));put(l,box(4.2,.5,.1,WHITE),0,0,.2)}part('backl',e,{zoom:8,n:[-1,.15,.2]})}
 /* rear */
 {const D=dirG(R,0,0,-11.3,[0,0,-1]);put(D,pl(smooth(bow(55.2,Y(145.6),Y(6.5),7.4),2),1.6,DARK,.5));for(const t of [86.9,102.8,118.7]){put(D,pl(pill(-12.4,12.4,5.3),.25,BLK,.1),0,Y(t),1.5)}part('batcov',D,{zoom:13,n:[.2,.1,1]});
  const r=G(D,0,Y(33.8),1.4);r.add(lathe([[20.2,0],[17,.8],[14.8,2.2],[13.4,4],[13.2,5.4],[0,5.4]].map(([a,b])=>[a*S,b*S]),BODY));for(let i=0;i<60;i++){const e=G(r,0,0,5.4);e.rotation.z=i*6*rad;const w=pl([[5.8,-.12],[13,-.42],[13,.42],[5.8,.12]],.6,MET2,.1);e.add(w)}put(r,cyl(5.4,.8,MET2),0,0,5.3);put(r,cyl(2.6,.1,BLK),0,0,6.1);for(const x of [-5.5,5.5])for(const y of [-5.5,5.5]){put(r,ring(2.8,2.2,.9,BLK),x,y,5.3);put(r,cyl(2.2,.8,MET2),x,y,5.3);put(r,cyl(1.2,.1,BLK,{seg:6}),x,y,6.1)}part('ros',r,{zoom:8});
  const s=G(D,0,Y(135),1.4);s.add(ring(7.1,5.6,.5,DARK));put(s,cyl(5.3,.9,MET2));put(s,box(10,1.8,.1,BLK),0,0,.9);part('rscrew',s,{zoom:7})}
 base=root}
/* ---------- motor. .1187 mm per pixel of the straight view on p. 11 (from the gear: 0.8 mod, 40 teeth = 33.6 mm) ---------- */
{const M=G(root,90,0,-2);base=M;const u=.1187,P=(x,y)=>[(x-248)*u,(806-y)*u],H=13;
 const m=G(M);
 /* full-depth part, with the hollow for the gear */
 const up=[[64,99],[100,88],[160,79],[228,75],[228,190],[236,226],[252,262],[284,302],[330,340],[433,381],[433,760],[400,768],[330,778],[265,781],[190,776],[120,768],[64,757]].map(a=>P(...a));
 {const o=pl(up,2*H-6,BODY,1);o.position.z=(-H+3)*S;m.add(o);const cut=up.map(([x,y])=>[Math.max(x,P(76,0)[0]),y]);for(const z of [H-3.4,-H+1])put(m,pl(cut,2.4,BODY,.9),0,0,z);const cut2=up.map(([x,y])=>[Math.max(x,P(97,0)[0]),y]);for(const z of [H-1.4,-H])put(m,pl(cut2,1.4,BODY,.6),0,0,z)}
 /* lower part under the gear, round about the axis */
 {const a=P(378,198),c=[...arc(a[0],a[1],14.8,-42,90,26),P(222,73),P(222,300),P(395,372),P(395,335)];put(m,pl(c,2*H-5.4,DARK,.6),0,0,-H)}
 part('motor',m,{zoom:11,n:[-.35,.3,1]});
 {const g=G(M,...P(378,198),H-3.6),N=40,o=[];for(let i=0;i<N;i++){const a=i/N*360;for(const [d,r] of [[-3,15],[-1.4,16.8],[1.4,16.8],[3,15]])o.push([Math.cos((a+d)*rad)*r,Math.sin((a+d)*rad)*r])}g.add(pl(o,7,MID,.3));put(g,ring(9.6,8.9,.35,BLK),0,0,7);for(const a of [30,150,270]){const q=[Math.cos(a*rad)*12,Math.sin(a*rad)*12];put(g,cyl(2.1,.4,BLK),...q,6.8);put(g,cyl(1.7,.5,MET2),...q,6.8);put(g,cyl(.9,.1,BLK,{seg:6}),...q,7.35)}
  const at=(s,mid,st)=>[...s].forEach((c,i)=>{const a=(mid+(i-(s.length-1)/2)*st)*rad,l=txt(c,1.7);l.rotation.z=a+Math.PI/2;put(g,l,Math.cos(a)*12.2,Math.sin(a)*12.2,7.06)});at('40T/m0.8',204,6.3);at('7mm',344,8);part('gear',g,{zoom:8,n:[.2,.35,1]});
  const h=G(M,...P(378,198),H+3.4);h.add(cyl(8.6,.8,DARK));const b=G(h);b.rotation.z=-3*rad;b.add(rb(3.4,16.6,4.4,1,BODY,.8));part('gknob',h,{zoom:7,n:[.4,.35,1]})}
 {const e=G(M,...P(64,198),0);const s=pl(pill(-3,3.2,.75),.3,WHITE,.05);put(e,s,3.8,0,H-.25);put(e,rb(.4,1.5,19,.1,WHITE,0),-.15,0,-9.5);part('mled',e,{zoom:5.5,n:[.12,.3,1]})}
 /* bottom: rubber cap with the link button, two ports, two screws */
 {const e=dirG(M,0,P(0,781)[1]+.6,0,[0,-1,0],[0,0,1]);const X=x=>(x-248)*u;const l=G(e,X(146),0,0);l.add(pl(rrect(13.6,20,3.4),1.6,DARK,.5));put(l,pl(rrect(8,12,2.4),.2,MID,.1),0,0,1.6);part('mlink',l,{zoom:7,n:[-.3,.4,1],press:.01});
  const pw2=G(e,X(270),0,0);for(const y of [-6.1,6.1]){const c=G(pw2,0,y,0);c.add(ring(5.9,4.8,3.6,MID));put(c,ring(4.8,4.3,4.2,MET2));put(c,cyl(4.3,3.9,BLK))}part('mport',pw2,{zoom:7,n:[.2,.45,1]});
  for(const y of [-7.4,7.4]){put(e,cyl(1.9,1.5,DARK),X(352),y,-.6);put(e,cyl(1.5,1.6,MET2),X(352),y,-.6);put(e,cyl(.8,.1,BLK,{seg:6}),X(352),y,1)}}
 /* quick-release mount: rail, clamp for a 15 mm rod, knob */
 {const c=G(M,0,0,-10);const Q=a=>a.map(b=>P(...b)),[cx,cy]=P(533,632);put(c,pl(Q([[433,427],[512,427],[512,548],[492,560],[462,566],[433,600]]),15,MID,.6));
  const jaw=(a,b,r1,r2)=>[...arc(cx,cy,r1,a,b,26),...arc(cx,cy,r2,b,a,26)];put(c,pl(jaw(106,262,11.7,9.6),15,MID,.5));put(c,pl(jaw(-82,78,11.9,9.6),15,MID,.5));put(c,pl(jaw(126,232,9.7,7.55),13,BLK,.4),0,0,1);put(c,pl(jaw(-54,54,9.7,7.55),13,BLK,.4),0,0,1);put(c,cyl(2,15.6,MID),...P(533,729),-.3);put(c,cyl(1,15.9,MET2),...P(533,729),-.45);
  put(c,pl(Q([[533,560],[533,464],[540,452],[553,448],[566,452],[573,464],[573,560],[558,572]]),15,MID,.6));const e=dirG(c,P(512,494)[0],P(0,494)[1],7.5,[1,0,0]);put(e,cyl(2,8,MET2));const h=G(e,0,0,7.8);h.add(cyl(4.6,4.4,BODY));for(const s of [0,1]){const w=pl([[-10.9,9],[10.9,9],[10.9,4.6],[4.6,0],[-4.6,0],[-10.9,4.6]],5,BODY,.8);const q=G(h,0,0,4.2);q.rotation.x=Math.PI/2;q.rotation.y=0;if(!s)put(q,w,0,0,-2.5)}h.rotation.z=Math.PI/2;part('clamp',c,{zoom:9,n:[.5,.3,1]})}
 base=root}
return {root}};
