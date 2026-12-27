/* Canon long portable zoom lenses CJ45ex, HJ40ex and J35ex with IASE drive unit: 3D model of five lenses. All sizes are in mm and measured in the external views of the manual (BT1-D007-A, p. E33-E37).
   Finish and print of the CJ45ex and HJ40ex follow the maker's photos.
   Scale: 1 unit = 22 mm (S = 0.045 units per mm). z = distance in front of the lens mount face, y = height above the lens axis, x = towards the side with the scales (the drive unit is at -x). */
window.CJ45_BUILD=(k,model='cj45a')=>{
const T=k.T,S=.045,PI=Math.PI;
const M={
cj45a:{n:'CJ45ex9.7B',t:'cj',o:0,b:0,r0:10.5,rw:'45×',f:'9.7',nm:'CJ45ex9.7B IASE-V H',d0:70.9,L:337,ir:'2 2.8 4 5.6 8 11 16 C'},
cj45b:{n:'CJ45ex13.6B',t:'cj',o:17.4,b:17.7,r0:24,rw:'45×',f:'13.6',nm:'CJ45ex13.6B IASE-V H',d0:88.3,L:355,ir:'2.8 4 5.6 8 11 16 C'},
hj40a:{n:'HJ40ex10B',t:'hj',o:0,b:0,r0:9.3,rw:'40×',f:'10',nm:'HJ40ex10B IASE-V H',d0:74.6,L:335.4},
hj40b:{n:'HJ40ex14B',t:'hj',o:20,b:20,r0:24,rw:'40×',f:'14',nm:'HJ40ex14B IASE-V H',d0:94.6,L:355.5},
j35:{n:'J35ex15B4',t:'j',o:0,b:0,r0:28.3,nm:'J35ex15B4 IASE H SX12',d0:81,L:333.5}
}[model];
const cj=M.t=='cj',hj=M.t=='hj',j35=M.t=='j',o=M.o,b0=M.b,d0=M.d0;
const blk=k.mat('#1b1d1f',{roughness:.5,metalness:.3}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),dk=k.mat('#050506',{roughness:.8}),dru=k.mat('#1b1d1e',{roughness:.96,metalness:0}),dr2=k.mat('#141617',{roughness:.94,metalness:0}),rub=k.mat('#242628',{roughness:.82,metalness:.02}),rb2=k.mat('#101113',{roughness:.75}),btn=k.mat('#1a1b1d',{roughness:.6}),glo=new T.MeshPhongMaterial({color:'#0b0c0d',shininess:50,specular:'#1c1f21'}),
 sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),nik=k.mat('#3a3d3f',{metalness:.6,roughness:.4}),blu=k.mat('#5f74a8',{roughness:.6}),grn=k.mat('#12a02a',{roughness:.4}),ora='#e8743c',ink='#e9ecec',gold='#d8c169';
/* ---- helpers in mm ---- */
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.45*S,color:ink,...o});t.scale.x*=.8;return t};
const flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const line=(p,pts,w=.3,z=.06,c=ink)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),flat(c));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
const dot=(p,x,y,r=.45,z=.06,c=ink)=>{const o=new T.Mesh(new T.CircleGeometry(r*S,16),flat(c));o.userData.ink=1;put(p,o,x,y,z)};
/* group whose own x and y axes point along X and Y */
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
/* Surface through rings of points [x,y,z], smooth except at edges sharper than `crease` degrees. */
const loft=(rs,m,{c0=1,c1=1,crease=32,open}={})=>{const v=[],n=rs[0].length,tri=(a,b,c)=>open&&open(a)&&open(b)&&open(c)||v.push(a,b,c);
 for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=rs[r][i],b=rs[r][j],c=rs[r+1][i],d=rs[r+1][j];tri(a,b,d);tri(a,d,c)}
 /* sides face outwards, whatever way round the sections were listed */
 const mid=q=>[0,1,2].map(a=>q.reduce((t,p)=>t+p[a],0)/q.length),nrm=(a,b,c)=>[1,2,0].map((u,t)=>{const w=(t+2)%3;return (b[u]-a[u])*(c[w]-a[w])-(b[w]-a[w])*(c[u]-a[u])}),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 {const c=mid(rs.flat());let V=0;for(let i=0;i<v.length;i+=3)V+=dot(nrm(v[i],v[i+1],v[i+2]),v[i].map((q,t)=>q-c[t]));if(V<0)for(let i=0;i<v.length;i+=3)[v[i+1],v[i+2]]=[v[i+2],v[i+1]]}
 const cap=(q,o)=>{const d=[0,1,2].map(a=>Math.max(...q.map(p=>p[a]))-Math.min(...q.map(p=>p[a]))),k=d.indexOf(Math.min(...d)),ax=[0,1,2].filter(a=>a!=k),a=mid(q),b=mid(o),out=a.map((t,n)=>t-b[n]);for(const t of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[ax[0]],p[ax[1]])),[])){const [e,f,g]=t.map(n=>q[n]);dot(nrm(e,f,g),out)>=0?tri(e,f,g):tri(e,g,f)}};
 if(c0)cap(rs[0],rs[1]);if(c1)cap(rs.at(-1),rs.at(-2));
 const P=v.map(p=>new T.Vector3(p[0]*S,p[1]*S,p[2]*S)),F=[],M=new Map,key=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<P.length;i+=3){const f=new T.Vector3().crossVectors(P[i+1].clone().sub(P[i]),P[i+2].clone().sub(P[i]));F.push(f);for(let j=0;j<3;j++){const q=key(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const lim=Math.cos(crease*PI/180),pos=[],nor=[];P.forEach((p,i)=>{const f=F[i/3|0],u=f.clone().normalize(),s=new T.Vector3;for(const q of M.get(key(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>lim)s.add(q);if(!s.lengthSq())s.copy(u);s.normalize();pos.push(p.x,p.y,p.z);nor.push(s.x,s.y,s.z)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
/* profile lookup: list of [height, value] */
const rr=(w,h,r,n=8)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;p.push([a*(w-r)+r*Math.cos(t),b*(h-r)+r*Math.sin(t)])}});return p};
const at=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]||1)}return L.at(-1)[1]};
const tube=(p,pts,r,m,closed)=>{const o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(q[0]*S,q[1]*S,q[2]*S)),!!closed,'catmullrom',.25),pts.length*5,r*S,8,!!closed),m);o.castShadow=false;p.add(o);return o};
/* turned part: list of [distance behind the lens front, radius] */
const lathe=(p,q,m,seg=96)=>{const g=new T.LatheGeometry(q.map(([u,r])=>new T.Vector2(Math.max(.001,r)*S,-u*S)),seg);g.rotateX(PI/2);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;p.add(o);return o};
const scr=(p,x,y,z,r=1.6,m=nik)=>{const g=G(p,x,y,z);g.add(cyl(r,.35,m));for(const a of [0,PI/2]){const c=box(r*1.2,r*.34,.1,'#050506');c.rotation.z=a;put(g,c,0,0,.35)}return g};
/* extra sections between the given ones, along a smooth curve */
const fine=(rs,n)=>{const o=[],c=(a,b,d,e,t)=>.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t*t*t);for(let i=0;i<rs.length-1;i++)for(let j=0;j<n;j++){const A=rs[Math.max(0,i-1)],B0=rs[i],C=rs[i+1],D=rs[Math.min(rs.length-1,i+2)];o.push(B0.map((p,q)=>p.map((v,a)=>c(A[q][a],v,C[q][a],D[q][a],j/n))))}o.push(rs.at(-1));return o};
const HL=cj?83.5:hj?80:0,cam=G(k.scene,22,2,-(M.L+HL)/2),pt=(id,ob,x)=>k.part(id,ob,{...x,zoom:x.zoom<6?x.zoom*1.4:x.zoom*1.15});
/* on the turned body: a frame at distance s, angle a (degrees, 0 = the side with the scales, 90 = top, 180 = drive unit), radius r. Its z points outwards, y to the front, x along the turn */
const C=(p,s,a,r)=>{const t=a*PI/180;return F(p,r*Math.cos(t),r*Math.sin(t),s,[-Math.sin(t),Math.cos(t),0],[0,0,1])};
/* turned part from [s, r] pairs; corners sharper than about 30 degrees stay sharp */
const turn=(p,q,m,seg=120,a0=0,a1=2*PI)=>{const v=[],n=[],ix=[],N=q.length,sg=[];for(let i=0;i<N-1;i++){const d=[q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]],l=Math.hypot(...d)||1;sg.push([-d[1]/l,d[0]/l])}
 const avg=(a,b)=>{const c=a[0]*b[0]+a[1]*b[1];if(c<.86)return null;const s=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...s);return [s[0]/l,s[1]/l]};
 for(let i=0;i<N-1;i++){const A=(i&&avg(sg[i-1],sg[i]))||sg[i],B=(i<N-2&&avg(sg[i],sg[i+1]))||sg[i],b0=v.length/3;for(let j=0;j<=seg;j++){const t=a0+(a1-a0)*j/seg,c=Math.cos(t),e=Math.sin(t);for(const [z,nn] of [[q[i],A],[q[i+1],B]]){v.push(z[1]*c*S,z[1]*e*S,z[0]*S);n.push(nn[1]*c,nn[1]*e,nn[0])}}for(let j=0;j<seg;j++){const a=b0+2*j;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);const ob=k.mesh(g,m);p.add(ob);return ob};
/* turned part with a relief: h(s, angle) in mm is added to the radius */
const relief=(p,q,s0,s1,ns,na,h,m)=>{const v=[],ix=[];for(let i=0;i<=ns;i++){const s=s0+(s1-s0)*i/ns,r=at(q,s);for(let j=0;j<=na;j++){const t=j/na*2*PI,R=r+h(s,t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}}
 for(let i=0;i<ns;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const ob=k.mesh(g,m);p.add(ob);return ob};
/* ring of teeth: n teeth, radius r at the root and R at the top */
const gear=(p,s0,s1,r,R,n,m,c=.25)=>{const q=[];for(let i=0;i<n;i++)for(const [d,e] of [[.02,r],[.18,R],[.62,R],[.78,r]]){const t=(i+d)/n*2*PI;q.push([e*Math.cos(t),e*Math.sin(t)])}const g=k.ext(k.shape(q.map(([x,y])=>[x*S,y*S])),(s1-s0)*S,m,c*S);return put(p,g,0,0,s0)};
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const deg=PI/180,at2=(p,s,a,r,t,h,c)=>{const q=C(p,s,a,r);put(q,txt(t,h,{color:c||ink}),0,0,.12);return q};
/* a point read in the manual's rear view (h to the right, v up on the page) */
const RV=(h,v)=>[-v,-h];
/* polygon with rounded corners: [x,y,radius] */
const rnd=(q,n=5)=>{const O=[];q.forEach((b,i)=>{const a=q[(i-1+q.length)%q.length],c=q[(i+1)%q.length],r=b[2]||0;if(!r){O.push([b[0],b[1]]);return}const u=[a[0]-b[0],a[1]-b[1]],w=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u),lw=Math.hypot(...w);const d=Math.min(r,lu*.49,lw*.49),P=[b[0]+u[0]/lu*d,b[1]+u[1]/lu*d],Q=[b[0]+w[0]/lw*d,b[1]+w[1]/lw*d];for(let j=0;j<=n;j++){const t=j/n;O.push([0,1].map(e=>(1-t)*(1-t)*P[e]+2*t*(1-t)*b[e]+t*t*Q[e]))}});return O};
/* solid with one outline over its whole length; both ends have a small rounded edge and the sides taper by tp mm */
const prism=(p,q,z0,z1,m,{e=1.2,tp=0,e1=e}={})=>{const c=q.reduce((a,b)=>[a[0]+b[0]/q.length,a[1]+b[1]/q.length],[0,0]),R=(z,d)=>q.map(([x,y])=>{const l=Math.hypot(x-c[0],y-c[1])||1;return [x-(x-c[0])/l*d,y-(y-c[1])/l*d,z]});
 const s=loft([R(z0,e+tp),R(z0+e*.3,e*.4+tp),R(z0+e,tp),R(z1-e1,0),R(z1-e1*.3,e1*.4),R(z1,e1)],m,{crease:34});p.add(s);return s};
/* ================= mount and neck ================= */
const bar=G(cam),rear=G(bar),r0=M.r0,rn=j35?11.7:10;
turn(rear,[[-8.2,14.6],[-8.2,17.1],[-7.8,17.5],[-2.6,17.5]],blk2);turn(rear,[[-5,0],[-5,12.6],[-8.2,14.6]],dk);
{const g=new T.SphereGeometry(30*S,40,16,0,2*PI,0,Math.asin(12.4/30));g.rotateX(-PI/2);put(rear,k.mesh(g,k.mat('#1b2226',{roughness:.08,metalness:.5})),0,0,-6.4+27.2)}
const mm=j35?blk:sil;
turn(rear,[[-2.6,17.5],[-2.6,20.6],[-2.2,21],[-.2,21],[-.2,26],[.2,26.4],[1.6,26.4],[2,26]],mm);turn(rear,[[2,25.4],[5.8,25.2],[5.9,24.6],[6.9,24.6],[7,25],[10.4,25]],blk);
{const q=j35?[[10.4,25],[11,25.5],[17.8,25.5],[20.4,27],[28.3,27]]:b0?(cj?[[10.4,25],[10.8,25.4],[19.8,25.4],[20.1,25],[24.2,25.4]]:[[10.4,25],[10.8,25.5],[17.8,25.6],[18.2,26.1],[24,26.1]]):[[10.4,25],[10.6,25]];turn(rear,q,blk);
 if(b0){dot(C(rear,13.5,0,25.6),0,0,1.7,.05,'#050607');cj||scr(C(rear,21.5,-29,26),0,0,0,1.7)}if(j35){dot(C(rear,13.2,19,25.6),0,0,1.4,.05,'#050607');scr(C(rear,25,-40,26.8),0,0,0,1.4)}}
const flan=G(rear);for(const a of [0,120,240])turn(flan,[[-.2,26],[-.2,26.8],[.2,27],[1.7,27],[2,26.6],[2,26]],mm,20,(a-22)*deg,(a+22)*deg);
pt('mount',flan,{zoom:5,n:[.35,.1,-1],at:[1.1,.6,0]});
for(const [h,v] of [[4.7,21.2],[4.7,-21.3],[-13.3,17],[-13.3,-17.2],[-21.2,4.9],[-21.2,-4.9],[20.4,8],[20.4,-8]]){const [x,y]=RV(h,v);scr(F(rear,x,y,-2.6,[-1,0,0],[0,1,0]),0,0,0,1.8)}
{const p=F(rear,0,23.1,-.2,[-1,0,0],[0,1,0]);p.add(cyl(1.6,1.7,sil,{top:1.3}));pt('pin',p,{zoom:4,n:[-.1,.25,-1]})}
/* flange back ring with its clamp and lock screw */
const zc=r0+rn/2,fb=G(rear),qf=[[r0,27],[r0,29.6],[r0+.4,30],[r0+rn-.4,30],[r0+rn,29.6],[r0+rn,27]];turn(fb,qf,blk,70,92*deg,232*deg);
{const e=C(fb,zc,150,29.6);put(e,rb(26,8,.9,1,blk2,.3),0,0,0);dot(C(fb,zc,112,30),0,0,.7,.06)}
pt('fbring',fb,{zoom:5,n:[-.5,.8,-.6],at:[-20*S,22*S,zc*S]});
{const ax=F(rear,-34.4,1.5,zc,[0,0,1],[.99,-.13,0]);put(ax,rb(7.6,9,4.6,.8,blk2,.3),0,1.6,-4);put(ax,rb(7.6,9,4,.8,blk2,.3),0,1.6,2.4);put(ax,cyl(3,17,nik),0,0,-2);const kn=G(ax,0,0,15);kn.add(cyl(4.7,14,sil,{seg:32}));for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.45,.6,12,sil);b.rotation.z=a;put(kn,b,4.7*Math.cos(a),4.7*Math.sin(a),7)}put(kn,box(1.4,9.2,1.2,dk),0,0,14);
 pt('fblock',kn,{zoom:4,n:[-1,.35,-.5],at:[0,0,.3]})}
/* macro ring with its unlocking button */
const mr=G(rear);turn(mr,[[r0,27],[r0,29.6],[r0+.4,30],[r0+rn-.4,30],[r0+rn,29.6],[r0+rn,27]],blk2,90,-128*deg,90*deg);
{const mb=C(mr,zc,50,30);put(mb,rb(19,8,4.6,1,blk2,.4),0,0,-1.4);for(const x of [-6.4,6.4])scr(mb,x,0,3.2,1.6);const mt=G(mb,0,0,3);mt.add(cyl(2.7,3,blk));put(mt,cyl(2.4,1,k.mat('#c79a3a',{metalness:.7,roughness:.35}),{top:2}),0,0,3);pt('macrobtn',mt,{zoom:3.6});
 const t=C(mr,zc,-97,30);put(t,rb(16,8.4,2.6,1.2,blk2,.5),0,0,-.8);put(t,rb(8.6,8,5.4,1.6,blk2,.6),-1,0,1);scr(C(mr,zc,-31,30),0,0,0,1.6)}
pt('macroring',mr,{zoom:5,n:[.7,.45,-.5],at:[23*S,2*S,zc*S]});
/* ================= housing at the rear. Numbers follow the short model of each pair; the long one stands o mm further forward ================= */
const hs=G(bar,0,0,o);
const hz=k.mat('#1d1f21',{roughness:.62,metalness:.05}),lbl=k.mat('#141517',{roughness:.45});
const ring2=j35?41.5:cj?20.5:19.3;
turn(hs,[[r0+rn-o,27.4],[ring2+1.5,27.4]],blk);
const text=(p,t,h,x=0,y=0,c,z=.1)=>{const q=txt(t,h,{color:c||ink});put(p,q,x,y,z);return q};
const plus=(p,r)=>{const g=G(p);g.add(cyl(r+1.3,.12,dk));put(g,cyl(r,.5,nik),0,0,0);for(const a of [0,PI/2]){const c=box(r*1.2,r*.34,.1,'#050506');c.rotation.z=a;put(g,c,0,0,.52)}return g};
/* one face of the extender housing: sits on the curve x(y) */
let extF=null;
if(cj||hj){
 const cov=cj?[[45.4,26],[45.4,35.4],[46.2,36.6],[55.2,55.6],[57.4,57.8],[60,58.7],[66.5,58.9],[70.2,59],[70.6,58.4]]:[[43.8,27],[44.8,39],[46.2,41.4],[56.6,54.6],[59,57.2],[62,58],[72,58.4],[72.2,59.2],[74.8,59.2]];
 turn(hs,cov,hz,140);turn(hs,[[ring2,27.2],[cj?45.4:43.8,28.4]],hz,90);
 /* screws on the slope */
 for(const [h,v] of cj?[[-47,17.2],[-47,-17.2],[-25,-43.2],[13,-48]]:[[-25,42.4],[-47.4,12.6],[-46.2,-17],[-18.6,-45.7],[13,-47.8]]){const [x,y]=RV(h,v),a=Math.atan2(y,x)/deg,r=Math.hypot(x,y),z=at(cov.slice(2).map(([z,r])=>[r,z]),r),c=C(hs,z,a,r);c.rotateX(-(cj?64:52)*deg);plus(c,2.1)}
 /* notch in the slope next to the extender lever */
 {const c2=cov.map(([z,r])=>[z,r+.12]);turn(hs,cj?c2.slice(2,4).concat([[55.6,56.3]]):c2.slice(2,4),dz0(),16,17*deg,37*deg)}
}
function dz0(){return k.mat('#0c0d0e',{roughness:.8})}
if(cj){
 /* housing with the electronics, on the side of the drive unit */
 const q=[[-26,16],[-30,20.5],[-43,32.6,4],[-47.4,36.6,3],[-47.8,40.6,3],[-44.4,46.4,3],[-36,53.4],[-27,58.8],[-19,61.6],[-10.6,63.5],[4,71.6],[8.6,73.8,3],[13.4,75],[49.4,75],[55.6,74,2],[61.8,68.4,3],[65,60.6,3],[65.3,54],[65.3,10,4],[62.6,4,3],[56,2.4],[50,3.4],[47,8],[40,15.6],[30,20.6],[20,24.6],[0,20]].map(([h,v,r])=>[...RV(h,v),r]);
 const b=prism(hs,rnd(q),30.4,70.6,hz,{e:1.2,tp:.8});
 {const i=F(hs,-40,4,30.35,[-1,0,0],[0,1,0]);for(const [h,v] of [[-34.6,49.8],[10.8,70.2],[56.8,67.8]]){const [x,y]=RV(h,v);scr(F(hs,x,y,30.4,[-1,0,0],[0,1,0]),0,0,0,1.6)}}
 /* cover below, with the manufacturer's label */
 prism(hs,rnd([[15.4,-52],[15.4,-60.4,3],[12.6,-65.8,3],[-30.6,-65.8,3],[-34.6,-60.4,3],[-34.6,-52]]),35.4,70,hz,{e:1});
 const u=F(hs,-9.6,-65.85,52.8,[0,0,1],[-1,0,0]);put(u,plate(rr(9.7,17.2,2.4),.12,lbl,.02),0,1,.02);scr(F(hs,0,-65.85,39.8,[0,0,1],[-1,0,0]),0,0,0,1.6);scr(F(hs,0,-65.85,65.6,[0,0,1],[-1,0,0]),0,0,0,1.6);scr(F(hs,-24,-65.85,65.6,[0,0,1],[-1,0,0]),0,0,0,1.6);
}
if(hj){
 const q=[[-3.4,34],[-2.4,56],[-1.4,63,4],[1.6,67.2,3],[8,69],[22,70.4],[40,70.6],[52,69.8],[58,68.6,3],[64,64,3],[66.6,57,3],[66.8,48],[66,-5.4,2],[57.4,-15.2,2],[57.2,-20],[50,-10],[46.4,3],[40.5,8.4],[38,14],[32,24.6],[24,33],[12,39.4],[0,30]].map(([h,v,r])=>[...RV(h,v),r]);
 prism(hs,rnd(q),19.8,74.2,hz,{e:1.2,tp:1.2});
 for(const [h,v] of [[7.4,42.4],[61.4,59.4],[61.4,8.9],[37.4,21.2]]){const [x,y]=RV(h,v);scr(F(hs,x,y,19.8,[-1,0,0],[0,1,0]),0,0,0,1.2)}
 /* plate below */
 {const u=F(hs,-10.7,-66.75,49.4,[0,0,1],[-1,0,0]);put(u,plate(rr(9.6,16.9,2),.12,lbl,.02),0,0,.03);for(const [x,z] of [[0,28],[0,63],[-52,63]])put(F(hs,x,-66.7,z,[0,0,1],[-1,0,0]),cyl(1.6,.1,dk),0,0,0)}
 /* small bracket on the neck */
 {const c=C(hs,41.4,148,28);put(c,rb(14,7.6,6.4,1,hz,.4),0,0,-.6);scr(c,2.6,.4,5.8,1.2)}
 /* button that switches the stabilizer off, in the notch above the housing */
 {const g=F(hs,-52,3.1,38.7,[-1,0,0],[0,0,1]);g.add(ring(6,4.8,.8,dru));put(g,cyl(4.8,.2,dk),0,0,0);const c=G(g,0,0,.2);{const q=[];for(let i=0;i<=10;i++){const t=i/10*PI/2;q.push(new T.Vector2(Math.max(.0001,4*Math.sin(t))*S,(1.1*Math.cos(t)+.9)*S))}q.push(new T.Vector2(4*S,0));const l=new T.LatheGeometry(q,40);l.rotateX(PI/2);c.add(k.mesh(l,btn))}pt('isoff',c,{zoom:3.6});const t=text(g,'IS POWER OFF',2.7,0,11);}
 /* lever that switches the stabilizer on */
 {const g=F(hs,0,0,19.8,[-1,0,0],[0,1,0]);const L=(h,v)=>[v,-h];/* on this face x points towards the drive unit, y up */
  const sec=[];for(let i=0;i<=16;i++){const a=(178-i*5.6)*deg;sec.push(L(48-22*Math.cos(a-PI)*-1*-1,43+0))}
  const arcp=[];for(let i=0;i<=18;i++){const t=i/18*PI/2;arcp.push(L(48-21.8*Math.cos(t)*1,42.4+21.8*Math.sin(t)))}
  const pl=[L(26.4,36.4),...arcp,L(54,63),L(57,59),L(57.2,41),L(56,37),L(52,34),L(48,33),L(43.6,34.2),L(41,36.4)];
  g.add(plate(pl,.5,lbl,.1));{const e=pl.concat([pl[0]]);line(g,e,.5,.56,'#0a0b0c')}
  const lv=G(g,...L(48.2,43),.5);const P=(h,v)=>[v-43,-(h-48.2)];
  lv.add(cyl(8,3.6,blk2));for(const [h,v] of [[43.2,42.4],[50.6,46.8],[50.6,38.4]])scr(lv,...P(h,v),3.6,1.5);
  const a=plate([P(44.6,47.4),P(51.2,64.2),P(53.2,65),P(56,62.4),P(57,58),P(57,43.2),P(50,43.2),P(46.6,45)],6.4,blk2,.7);lv.add(a);for(let i=0;i<9;i++)put(lv,box(.5,.6,5.8,dk),...P(56.9,51+i*1.35),3.4);
  pt('ison',lv,{zoom:4,n:[-.2,.25,1],at:[.5,0,.2]});
  const t=text(g,'IS POWER ON',2.4,...L(21.6,46.4),null,.12);dot(g,...L(21.6,37.6),.7,.12);line(g,[L(24.6,37.4),L(26,37.4)],.35,.1);
  line(g,[L(35,64.6),L(31.4,61.6),L(28.4,58),L(27,55.6)],.8,.62);line(g,[L(29.6,57),L(26.6,54.8),L(26.4,58.6)],.7,.62)}
}
/* ================= 2x extender housing ================= */
if(!j35){
 const q=cj?[[15,25],[30,20.6],[40,15.6],[47,8.4],[52.4,-.6],[57,-10],[59,-18],[59,-23],[57.4,-28.6],[54,-34],[49,-39.6],[43.6,-43.6],[38.4,-45.4],[33,-45.8],[24,-45],[14,-43.4],[6,-41],[-1,-38.4],[-7,-35.2],[-12.6,-30.4],[-14,-24],[0,-10]]:[[15,23],[32,14],[40.6,8.2],[46,2.6],[51.4,-6.4],[55.2,-14],[57.4,-20],[57.6,-25],[55.6,-31],[51.6,-37],[46,-41.8],[40,-44.2],[34,-44.8],[26,-44.2],[16,-42.8],[7,-40.8],[-2,-37.9],[-8,-34.2],[-11.6,-30.6],[-13,-24],[0,-10]];
 const pts=q.map(([h,v])=>RV(h,v)),z0=cj?21.6:19.8,z1=cj?67.6:61.6,ext=G(hs);prism(ext,pts,z0,z1,hz,{e:1,tp:.6});
 pt('exthouse',ext,{zoom:5.5,n:[1,.05,0],at:[45*S,-20*S,42*S]});
 for(const [h,v] of cj?[[53,-6.2],[49.2,-36.4],[15.6,-36.2]]:[[15.8,-37]]){const [x,y]=RV(h,v);scr(F(ext,x,y,z0,[-1,0,0],[0,1,0]),0,0,0,1.2)}
 /* a curved plate that lies on the housing: X(y) */
 const X=at.bind(null,q.filter(([h,v])=>h<=38.6&&v<-29).map(([h,v])=>[-h,-v]).sort((a,b)=>a[0]-b[0]));
 const curved=(y0,y1,za,zb,m,r=2.4,lift=.2)=>{const v=[],ix=[],n=20,e=y=>{const d=Math.min(y-y0,y1-y);return d<r?r-Math.sqrt(Math.max(0,r*r-(r-d)*(r-d))):0};for(let i=0;i<=n;i++){const y=y0+(y1-y0)*i/n;v.push((X(y)+lift)*S,y*S,(zb-e(y))*S,(X(y)+lift)*S,y*S,(za+e(y))*S)}for(let i=0;i<n;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const ob=k.mesh(g,m);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;ext.add(ob)};
 const face=(y,z)=>F(ext,X(y)+.3,y,z,[0,0,-1],[X(y+1)-X(y-1),2,0]);
 if(cj){curved(-36.4,12.2,23.4,53,lbl);
  const a=face(-8.6,38.4);{const w=5.8,h=3.6,r=.9;line(a,[[-w+r,h],[w-r,h],[w,h-r],[w,-h+r],[w-r,-h],[-w+r,-h],[-w,-h+r],[-w,h-r],[-w+r,h]],.5,.05,gold);text(a,'4K',4.2,0,0,gold)}
  const b=face(-18,38.4);text(b,M.rw,5.2,M.f.length>3?-5:-4.4,.2);text(b,M.f,3.7,M.f.length>3?6.4:5.6,-.3);text(face(-24.8,38.4),'IMAGE',2.5);text(face(-28.4,38.4),'STABILIZER',2.5);for(const y of [11.6,-34.6])dot(face(y,38.4),0,0,1.1,.06,'#050607')}
 else{curved(-15.4,11.4,22,54.4,lbl,2);const b=face(-10.4,38);text(b,M.rw,5.2,-4.8,0);text(b,M.f,3.9,6.4,0);
  const c=face(-19.4,38);line(c,[[-11,1.8],[11,1.8],[11,-1.8],[-11,-1.8],[-11,1.8]],.3,.05,'#8e9496');text(c,'HDXS',2.2);text(face(-24.6,38),'IMAGE',2.5);text(face(-28.4,38),'STABILIZER',2.5)}
 /* legend and lever */
 const g=F(ext,0,0,z0,[-1,0,0],[0,1,0]),L=(h,v)=>[v,-h];
 text(g,'1x',2.4,...L(17.4,-29.6));text(g,'2x',2.4,...L(30.6,-39));line(g,[L(21.6,-35.6),L(24.2,-31.4)],1.1,.06);dot(g,...L(24.3,-31.2),1.7,.07);dot(g,...L(24.3,-31.2),.7,.09,'#0c0d0e');line(g,[L(20.6,-33),L(18.6,-31.6),L(19.6,-31.4)],.35,.06);line(g,[L(24,-36),L(27.6,-38),L(26.6,-38.6)],.35,.06);
 const p=RV(5,-32.6),lv=F(hs,p[0],p[1],z0-.4,[-1,0,0],[0,1,0]),a=G(lv);const Q=(h,v)=>[v+32.6,-(h-5)];a.add(cyl(7,2.6,blk2));
 a.add(plate([Q(6,-26.4),Q(-1,-27.6),Q(-9,-31),Q(-14,-34),Q(-11,-39.4),Q(-3,-37.4),Q(6,-39)],2.6,blk2,.4));
 const kb=G(a,...Q(-10,-36.4),0);kb.rotation.z=(90-26)*deg;const w=rb(12,8,14,2.4,blk2,.8);put(kb,w,0,0,-9.6);
 pt('extlever',a,{zoom:4,n:[-.4,.3,1],at:[(cj?-3.6:-3.6)*S,15*S,0]});
}
if(j35){
 /* box with the extender, open to the scale side */
 const q=[[-24,-8],[-30.4,.6],[-33.6,-2.6],[-33.9,-12],[-33,-26],[-30.6,-42],[-27.4,-54.6],[-14,-57.2],[0,-58.4],[9.4,-57.6],[16.6,-50],[23,-47.2],[35.8,-37],[35.8,-7],[30.4,-3.4],[20,-4]].map(([h,v])=>RV(h,v)),ext=G(hs);prism(ext,q,41.5,85,hz,{e:.8});
 pt('exthouse',ext,{zoom:5.5,n:[1,.05,0],at:[58*S,0,63*S]});
 turn(hs,[[41.5,28.2],[79,30.1],[79.4,31],[81.2,43],[83.2,54.4],[83.6,54.8],[94.9,54.8]],hz,140);
 for(const [h,v] of [[5,49],[-31,38.2],[38.2,31],[49,-5],[-49,5],[-38.2,-31]]){const [x,y]=RV(h,v),a=Math.atan2(y,x)/deg,c=C(hs,82.1,a,49);c.rotateX(-80*deg);plus(c,2)}
 {const u=F(ext,28.3,33.95,62,[0,0,-1],[1,0,0]);put(u,plate(rr(16,20.6,2.6),.2,lbl,.05),0,0,0);scr(u,0,18,.2,1.3);scr(u,0,-18,.2,1.3)}
 for(const [x,z] of [[28.2,53],[15.7,53],[28.2,72.3],[15.7,72.3]])scr(F(ext,x,-35.8,z,[0,0,1],[-1,0,0]),0,0,0,2.2);for(const z of [53,72.3])put(F(ext,22,-35.8,z,[0,0,1],[-1,0,0]),cyl(1.1,.06,dk),0,0,0);
 /* label, flange back mark and the small block on the neck */
 {const c=C(hs,46.2,134,28.5);put(c,plate(rr(4.6,1.7,1.6),.14,k.mat('#4a4d4f',{roughness:.6}),.02),0,0,0);text(c,'F.B',2.2,0,0,null,.2);const w=C(hs,66.5,143,29.6);put(w,rb(17,20,.4,1,lbl,.1),0,0,-.2);const s=C(hs,64.5,-134,29.5);put(s,rb(13.6,6,3,.5,hz,.3),0,0,-2);scr(s,-3.4,0,1,1.7);scr(s,3.4,0,1,1.7);put(s,cyl(1.3,.06,dk),0,0,1)}
 const g=F(ext,0,0,41.45,[-1,0,0],[0,1,0]),L=(h,v)=>[v,-h];text(g,'EXT.',2.6,...L(-2.6,-49.4));text(g,'1x',2.4,...L(2,-53));text(g,'2x',2.4,...L(13.2,-42));dot(g,...L(5,-44.2),2.2,.07);dot(g,...L(5,-44.2),1.3,.09,'#0c0d0e');line(g,[L(5,-46.6),L(5,-51)],1.2,.07);{const e=[];for(let i=0;i<=8;i++){const a=(12+i*8.6)*deg;e.push(L(5+8.4*Math.sin(a)*1.02,-44.2-8.6*Math.cos(a)))}line(g,e,.35,.06)}
 const p=RV(22.6,-34),lv=F(hs,p[0],p[1],41.4,[-1,0,0],[0,1,0]),a=G(lv);a.rotation.z=0;put(a,cyl(5.6,3.4,blk2),0,0,0);scr(a,0,0,3.4,3.2);put(a,rb(10,27,2.9,1,blk2,.5),0,-13.6,.4);const kb=G(a,0,-22.8,0);put(kb,rb(10,8,19.6,1.6,blk2,.8),0,0,-16.6);put(kb,rb(8.2,.5,13,.2,dk,.05),0,-3.9,-14.4);
 pt('extlever',a,{zoom:4,n:[-.4,.3,1],at:[0,-16*S,0]});
}
/* ================= barrel. Numbers of the short model of each pair ================= */
const B=G(bar,0,0,o),IDX=(j35?45:46)*deg/deg;
/* scale figures: name@distance t in the manual's side view (or in the photo), turned into an angle */
const fig=(p,s,R,h,str,col)=>{const A={};if(!str)return A;for(const q of str.split(' ')){const [t,x]=q.split('@'),a=Math.asin(-x/R)/deg;A[t]=a;const c=C(p,s,a,R);put(c,txt(t,h,{color:col||ink}),0,0,.12)}return A};
const Z=cj?{c:[78,85.5,56],i:[85.5,97.5,55.2],is:91.4,ik:[97.5,103,54.6,56.7,150],f1:[103,113.5,55.3],l1:[105,113.2,-39],zs:[113.5,130.5,55.4],zt:118.8,k1:[130.5,142,54.6,56.7,150],k2:[146.5,158,54.6,56.7,150],fx:[159.5,168.5,55.2],fz:164,f2:[168.6,173.6,56.7],l2:[169.4,173.2,-40.4],fs:[173.8,184.2,56.4],t1:176.2,t2:181,fk:[184.2,202.8,56.8,58,160]}
 :hj?{c:[81.5,88.8,56.3],i:[88.8,95.5,55.4],is:92.3,ik:[95.5,106.2,54.8,56.8,150],f1:[106.4,124,55.5],l1:[108.2,123.6,-39],zs:[124,134.2,55.4],zt:128.8,k1:[134.2,145.2,54.8,56.8,150],k2:[150.2,161.4,54.8,56.8,150],fx:[162.6,172.4,55.2],fz:167.6,f2:[173,177.8,56.8],l2:[173.4,177.4,-40.2],fs:[178,187.4,56.6],t1:180.4,t2:184.6,fk:[187.4,206.8,56.9,58,160]}
 :{c:[94.9,95.4,55.2],i:[95.4,101.4,55.4],is:98.4,ik:[101.4,111.8,54.8,56.8,150],f1:[113.6,130.2,54.8],l1:[113.8,129.8,-38.4],zs:[130.4,140.4,55.4],zt:135,k1:[140.4,151,54.8,56.8,150],k2:[156,167.4,54.8,56.8,150],fx:[169.2,178.4,55.2],fz:173.8,f2:[179.2,183.6,56.7],l2:[180,183.4,-40],fs:[183.8,194,56.6],t1:187,t2:191,fk:[194,213,56.9,58,160]};
const FG={cj45a:{i:'2@-39.5 2.8@-34 4@-27.5 5.6@-21.5 8@-15 11@-8.5 16@3 C@16',z:'20@19 9.7@43'},cj45b:{i:'2.8@-39.8 4@-34 5.6@-27.7 8@-21 11@-13.7 16@-6 C@10.7',z:'13.6@43'},
 hj40a:{i:'2@-39.4 2.8@-34 4@-27.6 5.6@-21.4 8@-15 11@-8 16@3 C@16',z:'400@-39 160@-29 80@-17 40@.2 20@20 10@47'},hj40b:{i:'2.8@-39 4@-32.6 5.6@-26.2 8@-19.8 11@-12.8 16@-1.8 C@11.2',z:'560@-39 240@-29 120@-17 60@.2 30@20.2 14@47'},j35:{}}[model];
const FT=cj?'ft@-47 200@-35.5 50@-13.5 30@4.8 20@29 15@47.6':hj?(o?'ft@-44 50@-28 30@-16.4 20@4 15@18.4 12@32 10@41.6':'ft@-44 50@-27.6 30@-16.4 20@4 15@18.6 12@32 10@41.4'):'',FM=cj?'m@-47.4 ∞@-40.8 50@-33.8 20@-20.3 10@.3 7@20.3 5@42.3':hj?'m@-44.4 ∞@-39.6 20@-32 10@-20.6 7@-4.4 5@13.4 4@25.6 3.5@35.6 3@44.2 2.8@49':'';
if(!j35)turn(B,cj?[[70.6,57.4],[75.2,57.6],[75.6,58.3],[77.8,58.3],[78.2,56]]:[[74.8,58.6],[79.2,58.6],[79.5,58.1],[80.8,58.1],[81.6,56.4]],blk,140);
const cyl2=(p,q,m=blk)=>turn(p,[[q[0]+.12,q[2]-1.2],[q[0]+.14,q[2]-.2],[q[0]+.4,q[2]],[q[1]-.4,q[2]],[q[1]-.14,q[2]-.2],[q[1]-.12,q[2]-1.2]],m,140);
turn(B,[[Z.c[0],53],[Z.fk[1],53]],dk,80);
cyl2(B,Z.c);
/* iris ring */
const irr=G(B);cyl2(irr,Z.i);gear(irr,...Z.ik,rb2,.2);const iA=fig(irr,Z.is,Z.i[2],2.7,FG.i);if(cj)turn(irr,[[Z.ik[0]-.1,55],[Z.ik[1]+.1,55]],blk);
pt('iris',irr,{zoom:5.5,n:[1,.4,-.1],at:[56*S,8*S,Z.ik[0]*S]});
turn(B,[[Z.ik[1],54.8],[Z.f1[0]+.1,54.8]],blk);cyl2(B,Z.f1);
const ln=(p,z,R)=>{const a=Math.asin(-z[2]/R)/deg,c=C(p,(z[0]+z[1])/2,a,R);line(c,[[0,-(z[1]-z[0])/2],[0,(z[1]-z[0])/2]],.5,.08);return a};
const aI=ln(B,Z.l1,Z.f1[2]);
if(!cj)scr(C(B,(j35?115.6:109.8),0,Z.f1[2]),0,0,0,1.3,blk2);else dot(C(B,107.4,30,Z.f1[2]),0,0,1.7,.05,'#050607');
/* zoom ring */
const zr=G(B);cyl2(zr,Z.zs);gear(zr,...Z.k1,rb2,.2);turn(zr,[[Z.k1[1],55.3],[Z.k2[0],55.3]],blk);gear(zr,...Z.k2,rb2,.2);const zA=fig(zr,Z.zt,Z.zs[2],2.9,FG.z);
pt('zoomring',zr,{zoom:5.5,n:[1,.35,0],at:[56*S,10*S,Z.k1[1]*S]});
{const a=cj?-40:hj?-60:45,s=(Z.k1[0]+Z.k1[1])/2,c=C(zr,s,a,56),dir=j35||cj?1:1;const pl=G(c,cj?8:hj?9:6,0,0);put(c,rb(17,7.6,2.8,1.4,blk2,.4),cj?5:hj?5:-5,0,-.6);scr(c,cj?10.6:hj?10.6:-10.6,0,2.2,1.6);
 const v=G(c,0,0,1.6);v.add(cyl(3.6,2.4,blk2));put(v,cyl(2.6,9,btn),0,0,1.6);put(v,cyl(3.4,8,btn,{top:3.4}),0,0,10);for(const h of [11.4,13.2,15])put(v,ring(3.75,3.3,.8,dk),0,0,h);put(v,cyl(3.4,1.1,btn,{top:2.8}),0,0,18);
 pt('zoomlever',v,{zoom:4,n:[.75,0,.1],at:[0,0,12*S]})}
/* fixed band with the screw holes */
turn(B,[[Z.k2[1],55],[Z.fx[0]+.1,55]],blk);cyl2(B,Z.fx);
{const s=Z.fz,R=Z.fx[2],hole=(t,r=1.1,y)=>{const a=y!=null?Math.acos(y/R)/deg*(1):Math.asin(-t/R)/deg;put(C(B,s,a,R),cyl(r,.05,dk),0,0,.02)};
 const pad=(a,w)=>{const c=C(B,s,a,R);put(c,rb(w,8.2,1.5,1,blk2,.3),0,0,-.7);return c};
 const c1=pad(cj?24.5:hj?15:28,cj||hj?16.6:16.6);for(const x of [-5.2,5.2])scr(c1,x,0,.8,1.6);put(c1,cyl(1.6,.05,dk),0,0,.82);
 for(const t of cj?[5,17.2,45.6,-45.6]:hj?[13.4,25]:[-14.3,26,0])hole(t);if(hj)for(const t of [-27.4,0]){const c=C(B,s,Math.asin(-t/R)/deg,R);c.add(ring(3.2,2.4,.3,blk2));scr(c,0,0,.05,2)}if(j35){const c=C(B,s,Math.asin(-14.4/R)/deg,R);c.add(ring(2.6,1.9,.3,blk2));scr(c,0,0,.05,1.6)}
 for(const x of [-15,15,31])put(C(B,s,Math.acos(x/R)/deg,R),cyl(1.1,.05,dk),0,0,.02);
 /* foot for the lens supporter */
 const f=F(B,0,-60.1,s,[1,0,0],[0,0,1]);put(f,rb(32.4,8.2,7,.9,blk2,.3),0,0,-7);for(const x of [-11,11])scr(f,x,0,0,2);put(f,ring(2.6,2.1,.1,nik),0,0,0);put(f,cyl(2.1,.05,dk),0,0,.02);pt('foot',f,{zoom:4.5,n:[.2,-.2,1]})}
cyl2(B,Z.f2);const aF=ln(B,Z.l2,Z.f2[2]);if(j35)scr(C(B,181.6,0,Z.f2[2]),0,0,0,1.2,blk2);
/* focus ring */
const fr=G(B);cyl2(fr,Z.fs);gear(fr,...Z.fk,rb2,.2);const mA=fig(fr,Z.t1,Z.fs[2],2.9,FM,ora),fA=fig(fr,Z.t2,Z.fs[2],2.9,FT);
const box01=(s,a,b,w)=>smooth(a,a+w,s)*(1-smooth(b-w,b,s)),per=(t,n,off=0)=>{let x=((t-off)/(2*PI)*n)%1;if(x<0)x+=1;return Math.min(x,1-x)};/* 0 in the middle of a rib, .5 between two */
turn(fr,[[Z.fk[1]-1.5,57.6],[Z.fk[1]+2.4,57.6]],rub);
let endF;
if(cj){const q=[[202.8,57.6],[203.2,58.6],[216.6,59],[219,59.1],[224,59.4],[230,60.4],[234,62.2],[238,64.8],[242,67.6],[246,70.2],[250,72],[254.6,72.9],[281.6,73],[289,72.4],[291.8,71.4]];endF=292;
 relief(fr,q,203,217.4,26,1080,(s,t)=>-.8*box01(s,203.6,216.8,1)*smooth(.2,.3,per(t,108)),rub);
 relief(fr,q,217.4,291.8,96,36*30,(s,t)=>{const x=per(t,36),e=box01(s,218.6,289.8,3),w=.36;const groove=smooth(w,w+.06,x),rid=(1-smooth(.02,.07,x))*box01(s,223,286,8);return -1.5*e*groove-.9*e*rid},rub);
 turn(fr,[[291.8,71.4],[292,70]],rub)}
else if(hj){const q=[[206.8,57.6],[207.2,58],[211,58.5],[216,58.7],[220,59.1],[224,60],[229.5,61.8],[236,64.6],[237.6,65],[238.2,65.7],[243.4,66.3],[243.8,66.7],[252,67.4],[262,67.9],[272,68],[283,67.9],[293,67.5],[303.4,66.8]];endF=303.6;
 relief(fr,q,207,231,48,46*24,(s,t)=>-1.1*box01(s,210.6,230.4,1.2)*smooth(.35,.41,per(t,46,PI/2+.03)),rub);turn(fr,[[231,62.3],...q.slice(7,12),[249,67.1]],rub,140);
 relief(fr,q,249,296,72,46*24,(s,t)=>{const x=per(t,46,.03);return .5*box01(s,251.4,294,1.4)*(1-smooth(.35,.41,x))-.7*box01(s,260.4,285.4,1)*(1-smooth(.03,.08,x))},rub);turn(fr,[[296,67.3],[303.4,66.8],[303.6,66]],rub,140)}
else{const q=[[213,57.8],[213.4,58.5],[214.4,58.7],[233.6,59.1],[234.6,59.3],[236.4,59.8],[240.6,64.8],[242.2,65.8],[256,65.8],[266,66.5],[276,66.8],[286,66.5],[296,65.8],[301,65.8]];endF=301;
 const oval=(s,a,b,x,w,p)=>{const r=w,c=Math.max(a+r,Math.min(b-r,s)),d=Math.hypot(s-c,x*p*1.0);return 1-smooth(r-.55,r,d)};
 relief(fr,q,213.4,235,54,64*20,(s,t)=>-.9*oval(s,215,233,per(t,64),2,5.8),rub);turn(fr,[[235,59.4],...q.slice(5,8),[247,65.8],[247.1,65.4],[251,65.4],[251.1,65.8],[256,65.8]],rub,140);
 relief(fr,q,256,297,90,72*20,(s,t)=>-.9*oval(s,259,293,per(t,72),2,5.8),rub);turn(fr,[[297,65.8],[301,65.8],[301.2,65]],rub,140)}
pt('focus',fr,{zoom:9,n:[1,.35,.1],at:[70*S,14*S,(cj?262:272)*S]});
/* front barrel */
const FB=cj?[[291.9,70],[292,71.1],[296.6,71.1],[296.8,72.9],[298,73],[298.2,72.6],[300.8,72.6],[301,73.2],[303.4,73.2],[303.6,73.7],[316.2,73.7],[316.4,73.4],[317.6,73.4],[318,73.7],[320,73.7],[320.8,72.8],[320.9,68],[326.6,68],[326.8,67.2],[328.8,67.2],[329,68],[336.8,68],[337,67.8]]
 :hj?[[303.5,65.8],[303.7,66.5],[305.8,66.5],[306,66.2],[306.6,66.2],[306.8,66.6],[312.6,66.6],[312.8,65.2],[319,65.2],[320.2,66.4],[322.6,66.4],[322.8,65.9],[328.2,65.9],[328.4,65.4],[330.2,65.4],[330.4,65.9],[335.2,65.9],[335.4,65.7]]
 :[[301,64.8],[301.1,65.5],[303.8,65.5],[305.6,63.8],[307,63.8],[307.1,63.3],[308.1,63.3],[308.2,63.8],[316.4,63.8],[318.2,65.5],[320.6,65.5],[320.7,65],[326,65],[326.2,64.5],[328,64.5],[328.2,65],[333.3,65],[333.5,64.8]];
turn(B,FB,blk,160);
if(cj)turn(B,[[300.9,72.6],[301,73.5],[302.6,73.5],[302.8,72.6]],grn,160);if(hj)turn(B,[[303.7,66],[303.8,66.9],[305.6,66.9],[305.8,66]],grn,160);
const arc=(p,s,a,r,t,h,col)=>{const c=document.createElement('canvas').getContext('2d');c.font='600 100px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const W=c.measureText(t).width;let x=-W/2;for(const ch of t){const w=c.measureText(ch).width;if(ch!=' '){const q=C(p,s,a+(x+w/2)/100*h*1.62*.8/r/deg,r);put(q,txt(ch,h,{color:col||ink}),0,0,.12)}x+=w}};
if(cj){arc(B,309.6,-6,73.72,'BCTV ZOOM LENS',2.7);for(const y of [-36.8,36.8])dot(C(B,313.4,Math.asin(y/73.7)/deg,73.7),0,0,1.9,.05,'#07080a')}
if(hj){arc(B,309.6,18,66.62,'HDTV ZOOM LENS',2.7);for(const y of [-46.4,0,46.4]){dot(C(B,316,Math.asin(y/65.2)/deg,65.2),0,0,1,.05,'#07080a');dot(C(B,324.2,Math.asin(y/65.9)/deg,65.9),0,0,1.1,.05,'#07080a')}}
if(j35)for(const y of [-45,0,45])dot(C(B,313,Math.asin(y/63.8)/deg,63.8),0,0,1,.05,'#07080a');
/* ================= front glass, rings as in the front view ================= */
{const L=cj?337:hj?335.4:333.5,g=cj?56:hj?59:58,rs=cj?[67.8,63.6,63,60.4,59.8,56]:hj?[65.7,63.5,62.6,60.8,60,59]:[64.8,62.5,61.6,60,59.4,58];
 const st=[[L,rs[0]],[L,rs[1]],[L-4,rs[2]],[L-4.4,rs[3]],[L-9,rs[4]],[L-10,rs[5]+.4],[L-40,rs[5]+.4]];turn(B,st,blk2,140);
 const R=g*2.5,H=R-Math.sqrt(R*R-g*g),zg=L-11;const gg=new T.SphereGeometry(R*S,72,24,0,2*PI,0,Math.asin(g/R));gg.rotateX(PI/2);const front=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#05070a',roughness:.05,metalness:.1,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.62}));put(B,front,0,0,zg+H*.25-R);
 for(let i=0;i<8;i++){const r=g*(1-.075*i);turn(B,[[zg-H-4-i*6,r],[zg-H-10-i*6,r-.4],[zg-H-10-i*6,g*(1-.075*(i+1))-.3]],k.mat(['#0c0c0f','#08090b'][i%2],{roughness:.7}),80)}
 const g2=new T.SphereGeometry(g*1.1*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(B,k.mesh(g2,k.mat('#18301f',{roughness:.12,metalness:.35})),0,0,zg-H-54-g);turn(B,[[zg-H-55,g*.42],[zg-H-55,g*.62]],dk,48);
 pt('front',front,{zoom:9,n:[.35,.12,1]})}
/* ================= hood ================= */
if(!j35){const hood=G(B),W=cj?195:193.6,H=cj?150.8:149.4,L=cj?337:335.4,hr=cj?73.6:71.6,s0=cj?321:323,r0h=cj?335:334,r1=L+HL,N=288,rc=30,rb0=hr;
 const bx=(t,d=0)=>{const w=W/2-d,h=H/2-d,r=rc-d*.6,c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t));let R=Math.min(w/Math.max(c,1e-6),h/Math.max(s,1e-6));const x=R*c,y=R*s;if(x>w-r&&y>h-r){const a=w-r,b=h-r,m=a*c+b*s;R=m+Math.sqrt(m*m-(a*a+b*b-r*r))}return R};
 const slim=(s)=>cj?1.6*(1-smooth(r0h,r1,s)):1.8*(1-smooth(r0h,r1,s));
 const cone=s=>rb0+(cj?1.05:1.75)*(s-r0h);
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[R,s]=f(t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);hood.add(o);return o};
 const hm=k.mat('#1d1f20',{roughness:.78,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.85});
 turn(hood,[[s0,hr-2.4],[s0,hr-.8],[s0+.8,hr],[r0h+.2,hr]],blk2,140);
 const rows=[];for(let i=0;i<=52;i++){const f=i/52;rows.push(t=>{const s=r0h+(r1-1.4-r0h)*f;return [Math.min(bx(t,slim(s)),cone(s)),s]})}grid(rows,hm);
 grid([t=>[bx(t,.02),r1-1.4],t=>[bx(t,.5),r1-.4],t=>[bx(t,1.5),r1],t=>[bx(t,2.6),r1],t=>[bx(t,3),r1-.6]],hm);
 {const q=[],bk=L+.4,n=Math.round((r1-bk)/.85),fo=cj?68.6:66.4;for(let i=0;i<=n;i++)q.push(t=>{const e=r1-.6,s=e+(bk-e)*i/n;return [Math.max(fo+.6,Math.min(bx(t,3+slim(s)),cone(s)-3))+(i%2?.55:0),s]});grid(q,hi);grid([q[n],t=>[fo-.2,bk]],hi)}
 /* lock knob on the side of the drive unit */
 const kz=cj?328:329.4,kg=C(hood,kz,180,hr-1);put(kg,rb(15,8.4,cj?2.6:5,1.2,blk2,.5),0,0,0);const kn=G(kg,0,0,cj?2.6:6);kn.add(cyl(2,4,blk2));put(kn,cyl(3.7,6.4,blk2),0,0,cj?1:4);for(let i=0;i<22;i++){const a=i/22*2*PI,b=box(.55,.6,5.6,blk2);b.rotation.z=a;put(kn,b,3.85*Math.cos(a),3.85*Math.sin(a),(cj?1:4)+3.2)}
 pt('hoodknob',kn,{zoom:4,n:[0,.3,1]});pt('hood',hood,{zoom:14,n:[.5,.2,1],at:[W/2*S*.8,0,(r1-14)*S]});k.extra('hood',hood,true)}
/* ================= drive unit: the same on all five lenses. s = distance from its rear end, u = distance from the axis ================= */
let isL;const drv=G(bar,0,0,d0),dz=k.mat('#111214',{roughness:.7});
const side=[[39,-47.6],[42,-50.4],[82,-50.4],[88,-50.4],[91,-49.3],[93,-46.6],[95,-41.5],[96.5,-36]],up2=[[98.6,30],[97,38],[95,45],[92.6,50],[90,53],[87,55.1],[82,56],[60,56],[43,56],[37,47.6],[36.4,40]];
/* outline at s; the outer face has a shallow channel for the display that opens to the front */
const dsec=(s,d=0)=>{const e=3.9*smooth(70.5,81,s);const q=[[30,-30],...side,[98.2,-30],[98.35-e*.72,-27],[99.2-e,-22],[99.5-e,-10],[99.5-e,8],[99.4-e*.8,12.6],[99.4,16.6],...up2,[30,30]];
 return q.map(([u,y])=>{let U=u,Y=y;if(d){const f=smooth(60,96,u);U=u-d*f;if(Math.abs(y)>44)Y=y-Math.sign(y)*d*.35}return [-U,Y,s]})};
{const L=140.8,ss=[[0,6],[.5,3.6],[1.4,1.9],[2.8,.7],[4.6,0],[30,0],[60,0],[70,0],[72,0],[74,0],[76,0],[78,0],[80,0],[82,0],[100,0],[120,0],[L-4.6,0],[L-2.8,.7],[L-1.4,1.9],[L-.5,3.6],[L,6]];
 const b=loft(ss.map(([s,d])=>dsec(s,d)),dru,{crease:36});drv.add(b);pt('drive',b,{zoom:8,n:[-1,.35,-.1],at:[-90*S,20*S,70*S]})}
const TF=(s,u)=>F(drv,-u,56.03,s,[-1,0,0],[0,0,1]),UF=(s,u)=>F(drv,-u,-50.43,s,[0,0,1],[-1,0,0]),
 DF=(s,y)=>{const p=[[-41.5,95],[-36,96.5],[-30,98.2],[-22,99.35],[0,99.55],[22,99.35],[30,98.6],[38,97],[45,95]],u=at(p,y),t=at(p,y+1)-at(p,y-1);return F(drv,-u-.05,y,s,[0,0,1],[-t,2,0])};
/* joint between the two halves of the case */
line(TF(70.4,75),[[0,-70],[0,70]],.35,.02,'#07080a');line(UF(70.4,75),[[-70,0],[70,0]],.35,.02,'#07080a');for(const [s,X] of [[-.03,[-1,0,0]],[140.83,[1,0,0]]]){const g=F(drv,-75,0,s,X,[0,1,0]);line(g,[[0,-50],[0,55.6]],.35,.02,'#07080a');for(const [y,u] of [[44.4,77.3],[-39,77.3]])scr(g,(u-75)*(X[0]<0?1:-1),y,0,1.7)}
/* a domed button in a ring-shaped seat */
const dome=(p,r,m,h=1.5)=>{const q=[];for(let i=0;i<=12;i++){const t=i/12*PI/2;q.push(new T.Vector2(Math.max(.0001,r*Math.sin(t))*S,(h*Math.cos(t)+.7)*S))}q.push(new T.Vector2(r*S,0));const g=new T.LatheGeometry(q,48);g.rotateX(PI/2);const ob=k.mesh(g,m);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;p.add(ob);return ob};
const knob=(id,s,u,r,R,m,h)=>{const g=TF(s,u);put(g,cyl(R,.25,dz),0,0,-.1);g.add(ring(R+.4,R-.7,.5,dr2));const b=G(g);dome(b,r,m||btn,h);pt(id,b,{zoom:3.4});return g};
{const v=knob('vtr',15.5,66,5.4,7.2,null,1.6);text(v,'VTR',2.8,-10.6,-.4);const r=knob('ret',32.6,66.8,4.3,5.9);text(r,'RET',2.7,-9.6,.2);
 for(const [id,s,u,t,m] of [['aux',26.1,44.6,'AUX'],['memo',74.1,43.2,'MEMO',blu]]){/* these two stand on a round post that sticks out of the edge */
  put(drv,F(drv,0,0,0,[1,0,0],[0,1,0]));const p=F(drv,-u,41,s,[-1,0,0],[0,0,1]);p.add(cyl(6.9,15,dru));const g=knob(id,s,u,4.5,6.3,m,1.2);if(m){const b=k.parts[id][0].obj;b.add(ring(3.6,3.2,1.35,k.mat('#8496c4',{roughness:.6})));b.add(cyl(1.4,2,k.mat('#8c9dc9',{roughness:.6})))}text(g,t,2.7,3.6,id=='aux'?9.6:-9.4)}
 const i=knob('irisb',111.1,56.8,3.8,5.6);text(i,'IRIS',2.7,9.6,0);
 if(!j35){const n=knob('is',127,66.6,3.9,5.7);text(n,'IS',2.7,0,-7.6)}
 /* maximum zoom speed */
 {const g=TF(127,51.7);put(g,cyl(6.4,.2,dz),0,0,-.05);const kn=G(g);kn.add(cyl(5.6,2.6,rb2));for(let j=0;j<34;j++){const a=j/34*2*PI,b=box(1,.5,2.3,rb2);b.rotation.z=a;put(kn,b,5.6*Math.cos(a),5.6*Math.sin(a),1.3)}put(kn,cyl(4,.25,btn),0,0,2.6);{const q=[];for(let j=0;j<=8;j++){const a=(118-j*7)*deg;q.push([2.8*Math.cos(a),2.8*Math.sin(a)])}line(kn,q,.45,2.95)}pt('speed',kn,{zoom:3.4})}
 {const g=TF(126.8,78.8);line(g,[[-1.2,1.6],[1.2,1.6],[1.2,-1.6],[-1.2,-1.6],[-1.2,1.6]],.5,.05,'#0a0b0c');if(!j35){isL=box(2,2.8,.4,k.mat('#26302a',{roughness:.5}));isL.material=isL.material.clone();put(g,isL,0,0,.1);pt('isled',isL,{zoom:3})}}}
/* zoom rocker */
{const g=TF(64.6,63),R=G(g);const pf=[[-24,.2],[-24,8.6],[-23,10.4],[-20.6,11.3],[-16,10],[-10,7.6],[-3,6.2],[3,6.2],[10,7.6],[16,10],[20.6,11.3],[23,10.4],[24,8.6],[24,.2]];
 const sh=(w,d,e)=>pf.map(([y,z])=>[w,y*(1-d/40),Math.max(.2,z-(z>1?e:0))]);R.add(loft([sh(-9.2,1.6,2),sh(-8.9,.7,1.1),sh(-8,.2,.4),sh(-6.4,0,0),sh(6.4,0,0),sh(8,.2,.4),sh(8.9,.7,1.1),sh(9.2,1.6,2)],rb2,{crease:40}));put(g,plate(rr(10.2,24.9,4),.2,dz,.05),0,0,.02);
 const tf=(y,z,t,n)=>{const f=F(R,0,y,z,[1,0,0],[0,1,t]);put(f,txt(n,6,{color:'#f4f6f6'}),0,0,.12)};if(!j35||1){tf(13,8.75,.4,'T');tf(-13,8.75,-.4,'W')}
 scr(F(R,-9.25,0,3.6,[0,-1,0],[0,0,1]),0,0,0,1.7);pt('rocker',R,{zoom:4.4,n:[-.25,-.25,1],at:[0,0,.4]})}
/* iris A/M switch */
let amK;{const g=TF(96.6,58.4);put(g,plate(rr(12.4,4.5,2.6),.25,dz,.05),0,0,0);g.add(frame(26,10.2,.5,.8,3,dr2));scr(g,9.4,0,.2,1.4);
 amK=G(g,0,0,.2);amK.add(loft([[-10.2,.4],[-9.8,2.4],[-5,2.2],[-2.2,2.6],[-1.4,4.4],[1,4.6],[4.4,3.6],[7.4,.4]].map(([x,z])=>[[x,-3.8,0],[x,3.8,0],[x,3.8,z-.3],[x,3.4,z],[x,-3.4,z],[x,-3.8,z-.3]]),rb2,{crease:25}));for(const x of [-7.4,-6.2,-5])put(amK,box(.35,6.6,.3,dk),x,0,2.2);line(amK,[[-8.6,-.2],[-8.6,3.3]],.45,2.45);
 pt('am',amK,{zoom:3.6});text(g,'A',2.5,-10,8.6);text(g,'M',2.5,-6,8.6);dot(g,-8.6,6.2,.5,.1);dot(g,-6,6.2,.5,.1);line(g,[[-3,8.6],[-1,8.6],[-1,7.4]],.35,.1)}
/* iris gain trimmer under its rubber cover, on the front face */
{const g=F(drv,0,0,140.8,[1,0,0],[0,1,0]),p=G(g,-81,20.6,0);put(p,plate(rr(5.6,9.6,2),.5,rb2,.1),0,0,0);put(p,rb(.9,1.2,.4,.2,dz,.05),0,-7.6,.5);put(p,rb(9,1,.5,.4,dz,.1),0,-7.8,.4);const t=txt('I.G.',2.6);const w=G(g,-81,33,0);put(w,t,0,0,.12);pt('ig',p,{zoom:3.8})}
/* two feet above, one or two below */
for(const [s,a] of [[11.3,127],[92.9,127],[92.9,-128],...(j35?[[10.6,-128]]:[])]){const c=C(drv,s,a,55.4);put(c,rb(15,10.4,6.4,2.4,dru,.7),a>0?-3:3,0,-1);put(c,rb(12,17,4,2,dru,.7),a>0?5:-5,0,-.6);scr(c,a>0?-5.4:5.4,0,5.4,2.6)}
/* ---- outer face ---- */
{const n=DF(69.8,35.7);put(n,plate(rr(45.8,4.9,1.2),.3,lbl,.08),0,0,0);const nx=M.nm.length*1.04;if(cj){text(n,'UHD',3,-37.4,0,null,.36);text(n,'XS',2.3,-30.6,-.3,null,.36);line(n,[[-20,-4.6],[-20,4.6]],.2,.34,'#6d7375');text(n,M.nm,2.7,3.6,0,null,.36)}else if(hj){text(n,M.nm,2.7,-20,0,null,.36);line(n,[[21,-4.6],[21,4.6]],.2,.34,'#6d7375');text(n,'40×',4,33,0,null,.36)}else text(n,M.nm,2.9,0,0,null,.36);pt('model',n,{zoom:5})}
{const w=(s,y,t,h)=>text(DF(s,y),t,h||2.1);w(20.6,-39.6,'REMOTE 3');w(39.2,-39.6,'REMOTE 2');w(57,-39.6,'REMOTE 1');w(39,-36,'VIRTUAL/');if(!j35)w(51.2,-43.6,'IS',1.9);for(const s of [20.2,38.4,...(j35?[]:[48.2]),57.4]){const g=DF(s,-44.4);line(g,[[-1,.8],[1,.8],[0,-1],[-1,.8]],.25,.08)}
 for(const [s,t] of [[89.4,'ZOOM'],[121,'FOCUS']]){const g=DF(s,-39.6);text(g,t,2.1);line(g,[[-6,1.8],[6,1.8],[6,-1.8],[-6,-1.8],[-6,1.8]],.28,.08)}}
/* display: glossy panel on the floor of the channel */
{const P=F(drv,-95.66,-7.6,108,[0,0,1],[0,1,0]);put(P,plate(rr(29,17.6,7),.5,glo,.1),0,0,0);
 const V=G(P,-3.7,-2.9,.52),sc=k.screen(21.6*S,12.2*S,512,(c,w,h,s)=>{if(s.on===false&&!s.f){c.fillStyle='#0b0c0c';c.fillRect(0,0,w,h);return}LongLCD.draw(c,w,h,s.f||LongLCD(model).frame())});V.add(sc);pt('lcd',V,{zoom:4});
 const J=G(P,16.4,-9.4,.5);J.add(ring(5.4,3.8,.5,dz));const jk=G(J,0,0,.2);jk.add(cyl(3.5,.8,btn));put(jk,cyl(2,1.4,btn),0,0,.7);put(jk,cyl(.6,.1,dk),0,0,2.1);for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.ShapeGeometry(k.shape([[0,1],[.8,-.4],[-.8,-.4]].map(([x,y])=>[x*S,y*S]))),flat(ink));t.userData.ink=1;t.rotation.z=a-PI/2;put(J,t,4.6*Math.cos(a),4.6*Math.sin(a),.58)}pt('key',jk,{zoom:3.4});
 const D=G(P,-16.6,11.6,.5);D.add(ring(3.6,2.8,.4,dz));const db=G(D);dome(db,2.6,btn,.6);pt('disp',db,{zoom:3.4});text(D,'DISPLAY',2,1,-5)}
/* ---- underside: connectors and change-over knobs ---- */
{const p=UF(70.4,59.6);put(p,plate(rr(62.4,15.2,2.2),.9,k.mat('#1a1c1d',{roughness:.7}),.15),0,0,0)}
const U0=.95;
for(const [s,u,r] of [[10.9,47,1.9],[10.9,72.6,1.9],[130.6,47,1.9],[130.6,72.6,1.9],[66.6,51,2.1],[70.9,47,1.9],[74.7,71.6,2],[98.3,51,2.1],[29.8,71.5,1.4],[48.1,63.7,1.4],[64.1,72.7,1.4]])scr(UF(s,u),0,0,U0,r);
for(const s of [89.6,93.8,121.1,125.5])dot(UF(s,71.3),0,0,.8,U0+.06,'#a63a30');
const jack=(id,s,u,ts,tu)=>{const h=UF(s,u),j=G(h,0,0,U0);j.add(ring(7.4,6.6,4.6,sil));j.add(ring(6.6,5.9,4.2,blk2));put(j,cyl(6,.6,dk),0,0,0);put(j,cyl(4.5,3.2,k.mat('#191b1d',{roughness:.7})),0,0,0);for(const a of [90,210,330])put(j,box(1.3,1.3,3.4,dk),5.8*Math.cos(a*deg),5.8*Math.sin(a*deg),.4);for(const [q,m] of [[3,4],[1.5,5],[0,4],[-1.5,5],[-3,2]])for(let i=0;i<m;i++)put(j,cyl(.28,.7,'#b9a35c'),(i-(m-1)/2)*1.45,q*.98,3.2);k.extra('caps',j);
 const a=Math.atan2(-(tu-u)*-1,(ts-s)),c=G(h,0,0,U0),R=8.3,l=Math.hypot(tu-u,ts-s)-1.6,w=Math.acos((R-1.8)/l),q=[];for(let i=0;i<=36;i++){const t=a+w+(2*PI-2*w)*i/36;q.push([R*Math.cos(t),R*Math.sin(t)])}for(let i=0;i<=6;i++){const t=a-w+2*w*i/6;q.push([l*Math.cos(a)+1.8*Math.cos(t),l*Math.sin(a)+1.8*Math.sin(t)])}
 c.add(plate(q,4.6,rb2,.5));put(c,cyl(7.2,1.2,rb2,{top:5.6}),0,0,4.6);k.extra('caps',c,true);pt(id,j,{zoom:4.2});pt(id,c,{zoom:4.2});
 /* open cap, turned away on its strap */
 const f=G(h,l*Math.cos(a),l*Math.sin(a),U0+1);f.rotation.z=a;const f2=G(f);f2.rotation.y=-1.15;const q2=q.map(([x,y])=>{const X=x*Math.cos(a)+y*Math.sin(a)-l,Y=-x*Math.sin(a)+y*Math.cos(a);return [-X,Y]});f2.add(plate(q2,4.2,rb2,.5));k.extra('caps',f)};
jack('rem3',20.7,67,13.4,54);jack('rem2',39.1,67,40.6,52.6);jack('rem1',58.1,66,72.4,61.4);
/* connector of the stabilizer; the J35ex has a plain cover here */
{const g=UF(49.7,51.2);put(g,cyl(5.8,.6,dr2),0,0,U0-.1);if(j35)put(g,cyl(5,.5,rb2),0,0,U0+.4);else{const j=G(g,0,0,U0+.4);j.add(ring(5.4,4.6,3.2,sil));put(j,cyl(4.6,.4,dk),0,0,0);put(j,cyl(3.4,1.6,k.mat('#191b1d',{roughness:.7})),0,0,0);k.extra('caps',j);const c=G(g,0,0,U0+.4);c.add(cyl(5.4,4,rb2,{top:5}));k.extra('caps',c,true);pt('isrem',j,{zoom:3.8});pt('isrem',c,{zoom:3.8})}}
/* cable to the camera, short as in the drawing */
{const g=UF(28.8,50.4),c=G(g,0,0,U0);c.add(cyl(7.8,3.4,rb2,{top:7.2}));put(c,cyl(5.4,3.4,rb2),0,0,3.4);put(c,cyl(5.1,10,rb2,{top:3.3}),0,0,6.8);put(c,cyl(2.8,26,rub),0,0,15);
 put(c,cyl(4,10,rb2,{top:5.2}),0,0,40);for(let i=0;i<4;i++)put(c,ring(5+i*.1,4,1,dk),0,0,41.6+i*2.2);put(c,cyl(7.2,22,blk2),0,0,50);for(let i=0;i<5;i++)put(c,ring(7.5,6.8,1.3,blk2),0,0,55+i*2);put(c,cyl(5.8,2.4,nik),0,0,72);put(c,cyl(7.4,8,blk2),0,0,74);put(c,ring(6.6,5.8,5.6,sil),0,0,82);put(c,cyl(5.8,.6,dz),0,0,82.6);pt('cable',c,{zoom:8,n:[-.5,-.6,.4],at:[0,0,50*S]})}
/* knobs */
const co={};for(const [id,s,n] of [['zoomk',89.6,'ZOOM'],['focusk',121.1,'FOCUS']]){const g=UF(s,59);put(g,cyl(7.6,.3,dz),0,0,U0-.1);const kb=G(g,0,0,U0+.2);
 if(id=='zoomk'){kb.add(cyl(6.7,2.6,rb2,{top:6.4}));kb.add(loft([[2.4,.4],[3.4,0],[6,0],[6.8,.7]].map(([z,e])=>[[-1+e,1.5-e*.4],[2,1.9-e*.5],[9.6,1.8-e*.5],[11-e,1-e*.3],[11-e,-1+e*.3],[9.6,-1.8+e*.5],[2,-1.9+e*.5],[-1+e,-1.5+e*.4]].map(([x,y])=>[x,y,z])),rb2,{crease:40}));line(kb,[[5.6,0],[9.8,0]],.7,6.9,'#cfd4d6')}
 else{const q=[];for(let i=0;i<=40;i++){const a=.72+i/40*(2*PI-1.44),e=i%2?5.8:6.35;q.push([e*Math.cos(a),e*Math.sin(a)])}q.push([9.2,1.6],[9.8,0],[9.2,-1.6]);kb.add(plate(q,5.6,rb2,.3));put(kb,cyl(3.8,.8,rb2,{top:3.4}),0,0,5.5);line(kb,[[6,0],[9,0]],.7,5.72,'#cfd4d6')}
 kb.rotation.z=138*deg;co[id]=kb;pt(id,kb,{zoom:3.8});
 const D=.06;text(UF(s-5,79),'SERVO',2.1,0,0,null,D);text(UF(s+8.6,79),'MANU.',2.1,0,0,null,D);for(const e of [-6.9,7.2]){const h=UF(s+e,76.4),r=ring(.75,.45,.05,k.mat(ink));put(h,r,0,0,.02)}const b=UF(s+1.6,84.6);text(b,n,2.1,0,0,null,D);line(b,[[-6,1.8],[6,1.8],[6,-1.8],[-6,-1.8],[-6,1.8]],.28,D)}
for(const [s,t] of [[20.6,'REMOTE 3'],[39.2,'REMOTE 2'],[57,'REMOTE 1']])text(UF(s,81),t,2.1,0,0,null,.06);text(UF(39.4,85),'VIRTUAL/',2.1,0,0,null,.06);if(!j35)text(UF(51.6,77),'IS',1.8,0,0,null,.06);for(const s of [20.7,39.1,...(j35?[]:[48.6]),58.1])line(UF(s,77.4),[[-1,1],[1,1],[0,-1],[-1,1]],.25,.06);
if(j35){const g=F(drv,-65.4,-38.6,-.03,[-1,0,0],[0,1,0]);put(g,plate(rr(7.5,2.6,.5),.08,lbl,.01),0,0,.02);text(g,'DC10-17V',2.2,0,-.5,null,.14);}
/* ================= movement: the rings, levers and buttons follow the practice page ================= */
{const B2={up:'key',down:'key',left:'key',right:'key',set:'key',disp:'disp'},z0={};for(const id of ['key','disp','aux','memo','vtr','ret','irisb'])z0[id]=k.parts[id][0].obj.position.z;for(const id of ['aux','memo','vtr','ret'])B2[id]=id;B2.iris='irisb';
 const zmax=102,fmax=j35?100:(cj?Math.asin(40.8/56.4)/deg+Math.asin(42.3/56.4)/deg:Math.asin(39.6/56.6)/deg+Math.asin(49/56.6)/deg),imax=j35?62:aI-iA.C;
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=(1-(x.zoom??1))*zmax*deg;fr.rotation.z=(x.foc||0)*fmax*deg;irr.rotation.z=(x.iris||0)*imax*deg;mr.rotation.z=(x.mac||0)*30*deg;
  amK.position.x=(x.am=='M'?3.2:0)*S;co.focusk.rotation.z=(x.fk=='M'?42:138)*deg;co.zoomk.rotation.z=(x.zk=='M'?42:138)*deg;k.parts.extlever[0].obj.rotation.z=(x.ext==2?(j35?-1:1)*48*deg:0);k.parts.speed[0].obj.rotation.z=((x.vol??.5)-.5)*-4.4;
  if(hj)k.parts.ison[0].obj.rotation.z=x.isp?78*deg:0;if(isL){isL.material.color.set(x.ison?'#3fd06a':'#26302a');isL.material.emissive&&isL.material.emissive.set(x.ison?'#2fbf5a':'#000000')}
  const on=B2[x.press];for(const id in z0)k.parts[id][0].obj.position.z=z0[id]-(on==id?.6*S:0);const j=k.parts.key[0].obj;j.rotation.y=x.press=='right'?.22:x.press=='left'?-.22:0;j.rotation.x=x.press=='up'?-.22:x.press=='down'?.22:0});k.screens.at(-1)({})}
/* The side each control faces, for the camera flight */
{k.scene.updateMatrixWorld(true);const up=[-.15,.95,-.4],dn=[-.25,-.95,-.2],Wn={vtr:up,ret:up,aux:up,memo:up,irisb:up,is:up,isled:up,speed:up,am:up,rocker:[-.2,.9,-.35],zoomk:dn,focusk:dn,rem1:dn,rem2:dn,rem3:dn,isrem:dn,foot:[.3,-.9,-.2],isoff:[-.1,.85,-.6],cable:[-.7,-.35,-.3]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));p.o.n=v.applyQuaternion(pq).toArray()}}}
};
