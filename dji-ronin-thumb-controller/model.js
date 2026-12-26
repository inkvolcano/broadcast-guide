/* DJI Ronin Thumb Controller (2015) and its external receiver, 3D model. Scale: 0.08 units per mm. x = right, y = up, z = toward the user.
 Size of the controller: 68 x 36 x 23 mm, p. 20 of the manual. Shapes and places: the straight front view on p. 11 and the straight rear view on p. 5.
 The receiver has no printed size: it has the same width as the controller in the drawing of the box contents on p. 3. */
const RTC=(k)=>{
const T=k.T,S=.08,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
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

const PX=a=>(a-549)/11.89,PY=b=>(540-b)/11.67; /* pixels of the straight front view on p. 11; 36 x 68 mm */
const GLS=q('#0c0e10',.18,{metalness:.2}),PNL=q('#26282a',.5),LNE=k.mat('#e8f4ff',{emissive:'#bcd8ee',emissiveIntensity:.5});
/* box with rounded upright edges and a round lower end, as rings from bottom to top [half width, y] */
const shell=(w,h,z0,z1,rb0,rc,m)=>{const R=[],add=(y,hw)=>{const X0=hw,zc=(z0+z1)/2,d=(z1-z0)/2,c=Math.min(rc,X0-.1),P=[];for(const [a,b,s] of [[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]])for(let i=0;i<=5;i++){const t=(s+i*18)*rad;P.push([a*(X0-c)+Math.cos(t)*c,y,zc-(b*(d-c)+Math.sin(t)*c)])}R.push(P)};for(let i=0;i<=10;i++){const t=(270+i*9)*rad;add(-h/2+rb0+Math.sin(t)*rb0,w/2-rb0+Math.cos(t)*rb0)}add(h/2-.6,w/2);add(h/2,w/2-.5);return skin(R,m)};
/* ---------- thumb controller ---------- */
const TC=G(root,-29,0,0);base=TC;
{const g=G(TC);g.add(shell(36,68,-11.5,11,5.9,1.6,BODY));
 put(g,box(32.6,.25,.2,BLK),0,33.2,11);
 /* seam and groove on the right side */
 {const s=dirG(g,18,-6,-2,[1,0,0]);put(s,box(.25,56,.1,BLK),0,3,0);const e=dirG(g,18,-9.5,-7,[1,0,0]);e.add(rb(2.2,21.5,.12,.9,BLK,.02))}
 /* four screws at the rear */
 for(const x of [15.2,-15.2])for(const y of [-30.6,29])screw(dirG(g,x,y,-11.5,[0,0,-1]),0,0,0,1.6);
 /* plate around the stick */
 const o=[[345,560],[352,528],[372,500],[398,485],[700,485],[726,500],[746,528],[755,560]].map(([a,b])=>[PX(a),PY(b)]);const P=[...arc(PX(705),PY(870),4.2,270,360,8),...o.reverse(),...arc(PX(395),PY(870),4.2,180,270,8)];put(g,pl(P,1.2,PNL,.35),0,0,10.8);
 put(g,txt('RONIN',2.1),PX(546),PY(893),12.05);part('case',g,{zoom:8,n:[.5,.1,1]})}
{const e=G(TC,PX(549.5),PY(321),10.9);e.add(rb(383/11.89,275/11.67,.5,2.6,GLS,.15));const d=G(e,0,PY(342)-PY(321),.52);const X=a=>(a-547)/11.89,Yq=b=>(342-b)/11.67;
 const b=(x,y,w,h)=>put(d,box(w,h,.05,LNE),x,y,0),fr=(x0,x1,y0,y1)=>{const w=.22,cx=(X(x0)+X(x1))/2,cy=(Yq(y0)+Yq(y1))/2,W=X(x1)-X(x0),H=Yq(y0)-Yq(y1);b(cx,Yq(y0),W,w);b(cx,Yq(y1),W,w);b(X(x0),cy,w,H);b(X(x1),cy,w,H)};
 [[407,30],[417,22],[426,13],[436,7]].forEach(([a,h])=>b(X(a),Yq(298-h/2),.25,h/11.67));fr(425,692,315,342);fr(425,692,352,379);b(X(556),Yq(328),1,1.5);b(X(556),Yq(366),1,1.5);fr(642,656,274,289);b(X(675),Yq(281),3.1,1.5);
 for(const [t,a,c,h] of [['ST',475,281,1.9],['S>>>',573,281,1.9],['T',410,326,1.9],['P',412,367,1.9],['Menu',549,405,2]])put(d,txt(t,h,{color:'#e8f4ff'}),X(a),Yq(c),.02);part('oled',e,{zoom:6})}
{const e=G(TC,PX(675),PY(231),11.4);e.add(ring(.75,.5,.1,MET2));put(e,cyl(.5,.14,GRN),0,0,0);part('led',e,{zoom:4})}
{const e=G(TC,PX(546),PY(717),12);e.add(ring(12.1,11,.25,DARK));e.add(lathe([[0,2.4],[4.2,2.4],[4.4,3.3],[5.8,3.3],[6.1,2.9],[9.4,2.9],[10.3,2.3],[10.6,1.2],[10.9,0]].map(([r,z])=>[r*S,z*S]),KN));put(e,cyl(2.2,.1,MID),0,0,2.4);for(let i=0;i<4;i++){const a=G(e,0,0,2.95);a.rotation.z=i*Math.PI/2;a.add(pl([[-1.2,6.7],[1.2,6.7],[0,8.8]],.06,LIGHT,0))}part('stick',e,{zoom:6,press:.012})}
{const e=dirG(TC,0,34,0,[0,1,0],[0,0,-1]);e.add(rb(13.5,6.4,.9,1.6,DARK,.25));const P=arc(0,0,1.2,130,410,14);for(let j=0;j<P.length-1;j++){const [a,b]=P[j],[c,d]=P[j+1],w=box(Math.hypot(c-a,d-b)+.1,.3,.06,WHITE);w.rotation.z=Math.atan2(d-b,c-a);put(e,w,(a+c)/2,(b+d)/2,.92)}put(e,box(.3,1.4,.06,WHITE),0,.9,.92);part('power',e,{zoom:5,press:.012,n:[0,-.5,1]})}
const usbs=(p,h)=>{const g=G(p),L=(a,b,c,d)=>{const l=box(Math.hypot(c-a,d-b),.35,.08,LIGHT);l.rotation.z=Math.atan2(d-b,c-a);put(g,l,(a+c)/2,(b+d)/2,h)};put(g,cyl(.6,.08,LIGHT),-2.6,0,h);L(-2.6,0,2.4,0);L(-1.4,0,0,1.4);L(0,1.4,1,1.4);L(-.6,0,.6,-1.4);L(.6,-1.4,1.4,-1.4);put(g,pl([[2.2,.7],[2.2,-.7],[3.2,0]],.08,LIGHT,0),0,0,h);return g};
{const e=dirG(TC,.4,-34,2.4,[0,-1,0],[0,0,1]);e.add(rb(16.2,8.6,.6,1.2,RUB,.2));put(e,rb(2,1.6,.9,.4,RUB,.1),7.2,0,0);usbs(e,.62);part('usb',e,{zoom:5,n:[0,.6,1]})}
{const e=dirG(TC,7,-26.6,-11.5,[0,0,-1]);e.add(ring(1.2,.8,.15,MET2));e.add(cyl(.8,.1,BLK));part('over',e,{zoom:5})}
/* ---------- external receiver: proportions from the two drawings on p. 5 ---------- */
const RC=G(root,27,-3,0);base=RC;const v=a=>30.3-a;
{const g=G(RC);const sec=[[5.7,30.3],[5.7,18.8],[4.2,16],[4.2,-30.3],[-5.700,-30.3],[-5.7,30.3]].map(([z,y])=>[-z,y]).reverse();const w=pl(sec,36,BODY,.8);w.rotation.y=Math.PI/2;put(g,w,-18,0,0);
 put(g,box(36.05,60.6,.12,BLK),0,0,-.8);
 for(const [t,a] of [['CAN 1',-7.1],['CAN 2',5]]){put(g,txt(t,1.7),a,v(8),5.75);put(g,box(.9,.8,.06,WHITE),a,v(3.6),5.72);put(g,box(.3,1.9,.06,WHITE),a,v(5),5.72)}
 put(g,txt('RONIN Receiver',1.7),.4,v(36.6),4.25);put(g,txt('Bind',1.7),7.6,v(48.6),4.25);put(g,txt('2.4GHz',2.3),.4,v(56.7),4.25);part('rcase',g,{zoom:8,n:[-.2,.1,1]})}
{const g=G(RC);for(const a of [-6.6,6]){const e=dirG(g,a,30.3,1,[0,1,0],[0,0,-1]);e.add(cutout(rrect(11,5.4,.5),[rrect(9.6,4,.4)],.4,DARK,.05));e.add(rb(9.6,4,.08,.4,BLK,.02));for(let i=0;i<4;i++)put(e,box(.5,1.6,.2,GOLD),-3+i*2,0,.1)}part('can',g,{zoom:6,n:[0,1,.8]})}
{const e=G(RC,11.9,v(48.5),4.2);e.add(ring(1.5,1.1,.15,MET2));put(e,cyl(1.1,.08,DARK),0,0,0);part('bind',e,{zoom:4,press:.006})}
{const e=G(RC,.4,v(51.6),4.2);e.add(ring(1.2,.8,.15,MET2));e.add(cyl(.8,.1,GRN));part('rled',e,{zoom:4})}
{const e=dirG(RC,8,-30.3,1.5,[0,-1,0],[0,0,1]);e.add(ring(.1,.05,.01,BLK));e.add(cutout(rrect(8.6,3.6,.8),[rrect(7.4,2.5,.5)],.35,MET2,.05));e.add(rb(7.4,2.5,.06,.5,BLK,.02));put(e,rb(4.6,.6,.25,.1,MID,.02),0,.2,.05);part('rusb',e,{zoom:4,n:[0,.6,1]})}
base=root;
return {root}};
