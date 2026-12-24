/* Canon EOS C700 series: 3D model. All sizes are in mm, measured from the drawings in the instruction manual (sizes p. 242-243, parts p. 13-19). Labels, colours and finish follow Canon's product photos.
   Scale: 1 unit = 23.8 mm (S = 0.042 units per mm). u = distance behind the lens mount surface, y = height above the lens axis, w = distance from the lens axis towards the card side.
   Front is +z, up is +y, the side with the control display is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C7_BUILD=(k,mod)=>{
const T=k.T,S=.042,PI=Math.PI;
const blk=k.mat('#0c0d0e',{roughness:.6,metalness:.08}),bd2=k.mat('#0a0b0c',{roughness:.7}),dk=k.mat('#040405',{roughness:.8}),pn=k.mat('#060607',{roughness:.5}),btn=k.mat('#0c0d0f',{roughness:.5}),rub=k.mat('#08090a',{roughness:.85}),
 met=k.mat('#a9aeb0',{metalness:.85,roughness:.38}),nik=k.mat('#8f9597',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),red=k.mat('#a80805',{roughness:.4}),ink='#dfe3e2',gry='#8b9092',emb='#6b7073';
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
const uvs=(o,f,per=20)=>{const p=o.geometry.attributes.position,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const [s,t]=f(p.getX(i)/S,p.getY(i)/S,p.getZ(i)/S);a[2*i]=s/per;a[2*i+1]=t/per}o.geometry.setAttribute('uv',new T.BufferAttribute(a,2));return o};
const round=(q,n=2)=>{for(let k0=0;k0<n;k0++)q=q.flatMap((a,i)=>{const b=q[(i+1)%q.length];return [[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});return q};
const rc=(q,r=1.5,n=4)=>q.flatMap((b,i)=>{const a=q[(i+q.length-1)%q.length],c=q[(i+1)%q.length],to=p=>{const l=Math.hypot(p[0]-b[0],p[1]-b[1]),f=Math.min(r,l*.48)/l;return [b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*f]},s=to(a),e=to(c);return Array.from({length:n+1},(_,j)=>{const t=j/n;return [0,1].map(k=>(1-t)*(1-t)*s[k]+2*t*(1-t)*b[k]+t*t*e[k])})});
const holed=(o,h,d,m,b=.2)=>{const s=k.shape(o.map(([x,y])=>[x*S,y*S]));for(const q of h?(Array.isArray(h[0][0])?h:[h]):[])s.holes.push(new T.Path(q.map(([x,y])=>new T.Vector2(x*S,y*S))));return k.ext(s,d*S,m,b*S)};
const cam=G(k.scene,0,-12,148);
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* display side: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* card side: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 A=F(cam,0,0,0,[1,0,0],[0,1,0]),         /* front: local x = -w, z = -u */
 U=F(cam,0,0,0,[0,0,-1],[-1,0,0]),       /* top: local x = u, y = w, z = height */
 B=F(cam,0,0,0,[0,0,-1],[1,0,0]);        /* underside: local x = u, y = -w, z = -height */
const pt=(id,o,x)=>k.part(id,o,x);
const hull=k.mat('#0d0e10',{roughness:.52,metalness:.18}),hull2=k.mat('#101113',{roughness:.5,metalness:.2}),cap=k.mat('#0a0b0c',{roughness:.82});
const S1=[];/* things that follow the practice copy */
const T1=(p,s,x,y,z,h=2,o={})=>{const t=txt(s,h,o);if(o.rot)t.rotation.z=o.rot;return put(p,t,x,y,z)};
const hex=(p,x,y,z,r=1.7,m=nik)=>{const g=G(p,x,y,z);g.add(cyl(r,.5,m));put(g,cyl(r*.5,.1,'#030303',{seg:6}),0,0,.5);return g};
const RC=new T.Raycaster,solid=[];const resolid=()=>{solid.length=0;cam.children.forEach(o=>o.isMesh&&solid.push(o))};resolid();
const snap=(p,d,up=[0,1,0],lift=0)=>{k.scene.updateMatrixWorld(true);const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects(solid,false)[0];if(!h){console.log('no surface',p,d);return G(cam,...p)}
 const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,lift);return F(cam,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
/* body cross-section, half of it: [distance from the axis, height] */
const sec=[[40,84],[49,78.5],[55,66],[59,46],[59,-51],[56,-58],[46,-62.5],[38,-63.5]];
const ringOf=(u,q)=>{const a=[...q,...q.slice().reverse().map(([w,y])=>[-w,y])];return rc(a,2.5,3).map(([w,y])=>[-w,y,-u])};
/* front hull: the outline shrinks towards the round lens housing */
{const f=(dw,top,bot)=>sec.map(([w,y])=>[w-dw,y>0?Math.min(y,top)-(y>top-8?0:0):Math.max(y,bot)]);
 const top=[[40,84],[49,78.5],[55,66],[59,46]],bt=[[59,-51],[56,-58],[46,-62.5],[38,-63.5]];
 const s=(k1,h,b)=>[...top.map(([w,y])=>[w*k1,y*h]),...bt.map(([w,y])=>[w*k1,y*b])];
 cam.add(loft([ringOf(12,s(.985,.72,.985)),ringOf(17,s(.99,.83,.99)),ringOf(24,s(.995,.93,.985)),ringOf(33.6,s(1,1,1)),ringOf(34,s(1,1,1))],hull,{crease:24,c0:0,c1:0}));
 const o=ringOf(12,s(.985,.72,.985)).map(([x,y])=>[x,y]),ci=Array.from({length:72},(_,i)=>[51*Math.cos(i/36*PI),51*Math.sin(i/36*PI)]);put(cam,holed(o,ci,1,hull,.02),0,0,-13);
 cam.add(loft([ringOf(34,s(.997,.998,.998)),ringOf(34.5,s(1,1,1)),ringOf(258,s(1,1,1))],hull,{crease:24,c0:0}));}
/* flank behind the display, round at the back */
cam.add(loft([258,276,284,288.5,290].map((u,i)=>{const d=[0,1,3,6,10][i];return rc([[42,78-d*.6],[49,74-d],[55-d*.2,64-d],[59-d*.45,46-d],[59-d*.45,-50+d],[55-d*.3,-57+d*.7],[46,-61+d*.4],[42,-61.5+d*.4]],2,3).map(([w,y])=>[w,y,-u])}),hull,{crease:24}));
/* top and bottom plates with their rows of holes */
const hole=(p,x,y,z,r)=>{const g=G(p,x,y,z);g.add(cyl(r+.9,.12,hull2));put(g,ring(r+.5,r-.1,.2,k.mat('#3a3d40',{metalness:.7,roughness:.4})),0,0,.06);put(g,cyl(r-.1,.05,'#000'),0,0,.14);return g};
{const tp=G(U,145.3,0,83.7);tp.add(rb(222,76.5,1.4,2,hull2,.3));for(const x of [34,106,157,230])for(const y of [-33.5,33.5])hex(U,x+17,y,85.1);
 for(const w of [-25.4,25.4])for(let i=0;i<16;i++){const big=i==13;pt(big?'t38':'t14',hole(U,44+12.7*i,w,85.15,big?4.7:3.3),{zoom:9})}
 for(let i=0;i<13;i++){const big=i%2==0;pt(big?'t38':'t14',hole(U,69.4+12.7*i,0,85.15,big?4.7:3.3),{zoom:9})}
 }
{const bp=G(B,155.5,0,63.3);bp.add(rb(249,76.5,1.4,2,hull2,.3));
 for(const x of [39,69.5,101,169,243,274.5])for(const y of [-33.5,33.5])hex(B,x,y,64.7);
 for(const y of [-25.4,25.4])for(const u of [50.4,63.1,75.8,211.2,223.9,236.6])pt('b14',hole(B,u,y,64.75,3.3),{zoom:9});
 for(const u of [56.7,120.2,145.5,221.8])pt('b14',hole(B,u,0,64.75,3.3),{zoom:9});
 for(const u of [44,107.5,132.9,158.2,234.5])pt('b38',hole(B,u,0,64.75,4.7),{zoom:9});
 {const g=G(B,190.5,0,64.7);g.add(frame(47.5,28.8,.25,.5,1,'#26282b'))}
 for(const x of [71.5,217])for(const y of [-25.4,25.4]){const f=G(B,x,y,64.7);f.add(rb(33,20,7.5,3,rub,1));k.extra('feet',f);pt('feet',f,{zoom:10})}}
/* ---- lens housing, seen from the front: A, local x = -w */
{const h=G(cam);lathe(h,[[24,52],[24,58.5],[9,58.5],[6,56.5],[5.5,50.5],[7,50.2],[7,44]],hull);
 /* flat shield above the housing, with the red badge */
 k.scene.updateMatrixWorld(true);resolid();const bd=snap([46,61,30],[0,0,-1],[0,1,0],.05);bd.add(rb(7.2,7.2,.5,1.2,red,.15));T1(bd,'C',0,0,.72,4.2,{color:'#f2f2f2'});
 T1(bd,'EOS',-9.5,0,.6,2.3);
 const mm=snap([51,50,30],[0,0,-1],[0,1,0],.05);mm.add(cyl(3,.15,bd2));for(const [x,y] of [[-1.2,.6],[1,1.2],[.3,-1.1]])put(mm,cyl(.55,.05,'#000'),x,y,.16);pt('monomic',mm,{zoom:5});
 for(const a of [90,150,210,270,330]){const t=a*PI/180;hex(A,53.7*Math.cos(t),53.7*Math.sin(t),-5.7,1.5)}
 for(const a of [45,135,225,315]){const t=a*PI/180,g=G(A,54*Math.cos(t),54*Math.sin(t),-6);g.rotation.z=t;g.add(rb(8.5,5.5,2.5,.8,blk,.4));put(g,box(6,1.8,.1,'#030303'),0,0,2.51)}
 /* two round corner buttons */
 for(const [x,id,s,act] of [[-47,'recf','REC','rec'],[47,'osaf','ONE-SHOT AF','osaf']]){const g=G(A,x,-47,-13);g.add(cyl(9.2,6.5,hull));const b=G(g,0,0,6.5);b.add(ring(7.2,5.9,.8,blk));b.add(cyl(5.8,1.4,id=='recf'?k.mat('#c4140e',{roughness:.38}):btn,{top:5.4}));if(id=='osaf')T1(b,'5',0,0,1.52,3.2);pt(id,b,{zoom:6,press:1});T1(A,s,x+(id=='recf'?0:-2.5),-58.8,-11.85,1.9)}
}
/* ---- EF mount with its lock ring */
const mt=G(A);
{const g=new T.Group;mt.add(g);k.extra('pl',g,true);const mk=o=>{const h=new T.Group;h.add(o);return h};
 const r0=G(g);lathe(r0,[[7,50],[2.2,50],[1.4,49],[1.4,41],[.4,40],[.4,36]],blk);

 pt('mhandle',r0,{zoom:9,at:[25*S,44*S,0]});
 for(const a of [119.6,29.1]){const t=a*PI/180,q=G(r0,44.5*Math.cos(t),44.5*Math.sin(t),-1.5);q.rotation.z=t-PI/2;q.add(rb(15.5,7,2.6,1.5,blk,.5));for(const x of [-5.5,5.5])hex(q,x,0,2.6,1.4);const l=G(q,0,2,2);l.add(rb(5,9,3,1,blk,.5));const e=G(q,0,11,3.5);e.rotation.x=.15;e.add(rb(5.6,11,7.5,1.5,blk,.8));for(let i=0;i<5;i++)put(e,box(5,.6,.4,dk),0,-3+i*1.5,7.5)}
 T1(r0,'LOCK',14.5,43,-1.25,2.3,{rot:-.33});line(r0,[[51.8,0],[57.5,0]],.6,-5.4);
 const m=G(g);lathe(m,[[.2,37.2],[0,36.8],[0,27.3],[6,27.3],[6,29.5],[14,29.5]],met);pt('mount',m,{zoom:8,at:[-26*S,-22*S,0]});
 for(const a of [100,215,335]){const t=a*PI/180;const b=new T.Mesh(new T.RingGeometry(24.8*S,27.5*S,24,1,t-.42,.84),met);b.material=met.clone();b.material.side=T.DoubleSide;const h=G(m,0,0,-1.2);h.add(b)}
 for(const a of [15,75,135,195,255,315]){const t=a*PI/180;scr(m,32*Math.cos(t),32*Math.sin(t),0,1.3)}
 const i1=G(g,26.1,15,.050);i1.add(cyl(1.5,.25,k.mat('#d3140d',{roughness:.4})));pt('efidx',i1,{zoom:4.5});
 const i2=G(g,29.8,4,.050);i2.add(box(2.6,2.6,.25,'#e9ecec'));pt('efsidx',i2,{zoom:4.5});
 const lp=G(g,29.8,0,.05);lp.add(cyl(1.1,.8,nik));
 const c=G(g,0,-22.3,-5);c.add(rb(21,4.2,1.5,1,k.mat('#131416',{roughness:.5}),.3));for(let i=0;i<8;i++){const x=-8.4+i*2.4;put(c,cyl(.65,.4,gold),x,-.02*x*x*-1-.4,1.5)}pt('efcont',c,{zoom:4.5})}
/* ---- PL mount */
{const g=new T.Group;mt.add(g);k.extra('pl',g);
 const b=G(g);lathe(b,[[7,50],[2,50],[-1,47.5],[-4,40.5],[-6,39.5],[-6,38]],blk);
 const r=G(g);{const q=[];for(let i=0;i<96;i++){const a=i/96*PI*2,d=((a*180/PI+360-20)%90),n=d<34?28.8:32.2;q.push([n*Math.cos(a),n*Math.sin(a)])}const o=Array.from({length:96},(_,i)=>[38.8*Math.cos(i/48*PI),38.8*Math.sin(i/48*PI)]);put(r,holed(o,q,3.5,nik,.3),0,0,8)}pt('plring',r,{zoom:8,at:[25*S,-25*S,9*S]});
 const hd=G(g);for(const a of [76,143]){const t=a*PI/180,q=G(hd,45*Math.cos(t),45*Math.sin(t),8.5);q.rotation.z=t-PI/2;q.add(plate([[-3.4,-7],[3.4,-7],[1.9,9],[-1.9,9]],4,blk,.7));}pt('plhandle',hd,{zoom:8,at:[-36*S,27*S,9*S]});
 const m=G(g);lathe(m,[[-7.6,34.5],[-8,34.2],[-8,27.3],[4,27.3],[10,29.5]],met);pt('pl',m,{zoom:8,at:[-20*S,-24*S,8*S]});
 const pn1=G(g,19.5,21.5,8);pn1.add(cyl(1.1,2,nik));pt('plpin',pn1,{zoom:4.5});
 const c=G(g,0,30.3,8);c.add(rb(15.5,5.8,.6,2.7,k.mat('#131416',{roughness:.5}),.2));for(let i=0;i<4;i++)put(c,cyl(.95,.5,gold),-4.5+i*3,0,.6);pt('plcont',c,{zoom:4.5})}
/* ---- light box with the sensor */
{const g=G(A,0,0,-44);const w=k.mat('#050506',{roughness:.9});put(g,box(64,64,.5,w),0,0,-1);
 const q=[[-18,-10.5],[-13,-15.5],[13,-15.5],[18,-10.5],[18,10.5],[13,15.5],[-13,15.5],[-18,10.5]],o=rr(28,28,26);
 put(g,holed(o,q,1.5,blk,.2),0,0,22);const tb=(a,z,h)=>put(g,holed(a.map(([x,y])=>[x*1.12,y*1.12]),a,h,k.mat('#0a0a0b',{roughness:.7}),.1),0,0,z);tb(q,23.5,2);
 lathe(G(cam),[[14,29.5],[44,29.5]],w);
 for(const x of [-12,12])for(const y of [-19.2,19.2])scr(g,x,y,23.5,1.3);
 const s=G(g,0,0,3);s.add(box(38.1,20.1,.4,k.mat('#10262a',{roughness:.12,metalness:.6})));put(s,frame(42,24,1.2,2,1,k.mat('#0b0b0c')),0,0,0);pt('sensor',s,{zoom:6})}
/* body cap */
{const g=G(A,0,0,.5);const o=new T.Group;o.add(cyl(33,7,k.mat('#101113',{roughness:.6}),{top:32,seg:72}));put(o,ring(27,26.2,.4,bd2),0,0,7);for(let i=0;i<60;i++){const a=i/30*PI,b=box(.9,1.2,4.5,'#0b0c0d');b.rotation.z=a;put(o,b,33*Math.cos(a),33*Math.sin(a),3)}g.add(o);k.extra('cap',o);pt('bodycap',o,{zoom:9})}
/* ---- display side: L, local x = u. Places come from the drawing on p. 242: 2.337 pixels per mm */
const SW={};/* moving knobs */
{const Z=59,l=(x,y)=>[(x-360)/2.337,(547-y)/2.337],at0=(x,y,z)=>{const [a,b]=l(x,y);return G(L,a,b,z)};
 /* raised panel: a wide field with a round front edge */
 {const q=[[411,460],[545,460],[562,470],[596,443],[905,443],[930,452],[943,470],[949,520],[949,600],[940,640],[922,652],[614,652],[600,629],[411,629]].map(([x,y])=>l(x,y)).reverse();const p=G(L,0,0,Z-2);p.add(plate(rc(q,4),4.2,hull2,.7))}
 const Z1=Z+2.2;
 /* button field at the front with four long keys */
 {const q=[[413,482],[466,470],[545,466],[556,490],[563,520],[566,548],[563,580],[556,606],[545,628],[466,624],[413,612]].map(([x,y])=>l(x,y)).reverse();const p=G(L,0,0,Z1-.4);p.add(plate(rc(q,3),1.5,hull,.5))}
 const Z2=Z1+1.1;
 {const g=at0(450,547,Z2-.1);g.add(rb(15.5,40,1,4,bd2,.3));for(const [y,id,s] of [[530,'ndp','+'],[563,'ndm','-']]){const b=at0(450,y,Z2+.900);b.add(ring(5.4,4.7,.5,blk));b.add(cyl(4.6,1,btn,{top:4.3}));T1(b,s,0,.2,1.15,3.2);pt(id,b,{zoom:5,press:1})}T1(L,'ND FILTER',...(([a,b])=>[a,b])(l(450,493)),Z2+.05,1.3)}
 [['magn',494,'1','MAGN.'],['peak',530,'2','PEAKING'],['false',565,'3','FALSE COLOR'],['wfm',601,'4','WFM']].forEach(([id,y,n,s])=>{const g=at0(501,y,Z2);const o=plate(rr(14.5,5.3,5.2),.7,blk,.25);put(g,o,-.5,0,0);const b=G(g,-6,0,.5);b.add(ring(5,4.3,.7,blk));b.add(cyl(4.2,1.4,btn,{top:3.9}));T1(b,n,0,0,1.5,2.9);T1(L,s,(501-360)/2.337+1.5,(547-y)/2.337+6.4,Z2+.08,1.35);pt(id,g,{zoom:5,press:1})});
 /* control dial, CUSTOM switch and PUSH AUTO IRIS */
 {const p=at0(523,423,Z-.5);p.add(rb(54,24.5,2.6,2.5,hull2,.6));const Zd=Z+2.1;
  const d=at0(475,427,Zd-7);const dc=new T.Group;d.add(dc);put(d,rb(12.5,21,.8,1.5,k.mat('#040405'),.2),0,0,6.6);const w=k.cyl(9.5*S,8*S,k.mat('#121315',{roughness:.6}),{seg:40});w.rotation.y=PI/2;const wh=new T.Group;put(wh,w,-4,0,0);for(let i=0;i<34;i++){const a=i/17*PI,r=box(7.6,.8,.7,'#1b1d20');r.rotation.x=a;put(wh,r,0,-9.5*Math.sin(a),9.5*Math.cos(a))}dc.add(wh);SW.cd=wh;pt('cdial',d,{zoom:5.5,at:[0,0,8*S]});
  const c=at0(535,427,Zd);c.add(rb(7,14,.35,2.8,k.mat('#040405'),.1));const kn=new T.Group;kn.add(rb(4.2,6,1.9,1.8,btn,.5));for(let i=-1;i<2;i++)put(kn,box(3,.45,.3,dk),0,i*1.4,1.9);put(c,kn,0,3,.3);S1.push(s=>kn.position.y=(s.custom==2?-3:3)*S);T1(c,'CUSTOM',-1,8.9,.1,1.5);T1(c,'1(IRIS)',-7.3,3,.1,1.3);T1(c,'2(OFF)',-7.3,-2.8,.1,1.3);pt('custom',c,{zoom:4.5});
  const b=at0(569,434,Zd);b.add(ring(4.9,4.2,.6,blk));b.add(cyl(4.1,1.5,btn,{top:3.8}));T1(b,'PUSH',0,9.2,.1,1.3);T1(b,'AUTO IRIS',0,7,.1,1.3);pt('pai',b,{zoom:4.5,press:1})}
 /* control display with its six buttons */
 {const c=at0(736,508,Z1-1);const q=rc([[-42.5,40],[-38,48.5],[38,48.5],[42.5,40],[42.5,-40],[38,-48.5],[-38,-48.5],[-42.5,-40]],4);c.add(plate(q.slice().reverse(),3.2,hull,1));put(c,plate(rc([[-39.5,39],[-35.5,45.5],[35.5,45.5],[39.5,39],[39.5,-39],[35.5,-45.5],[-35.5,-45.5],[-39.5,-39]],3).reverse(),.5,bd2,.2),0,0,3.3);
  const g=G(c,0,0,3.7);g.add(rb(71.5,55.5,.9,1.5,k.mat('#050607',{roughness:.18,metalness:.1}),.25));for(const x of [-34,34])for(const y of [-26,26])hex(g,x,y,.8,.9);
  const W0=512,H0=342,cv=document.createElement('canvas');cv.width=W0*2;cv.height=H0*2;const cx=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.anisotropy=8;const sm=new T.Mesh(new T.PlaneGeometry(63.7*S,42.5*S),new T.MeshBasicMaterial({map:tx,toneMapped:false}));sm.userData.ink=1;put(g,sm,0,0,1.05);
  const st=window.C7_LCD.start();const draw=s=>{cx.setTransform(2,0,0,2,0,0);window.C7_LCD.draw(cx,s.v?s:st);tx.needsUpdate=true};k.screens.push(draw);draw(st);document.fonts?.ready?.then(()=>draw(st));
  pt('disp',g,{zoom:8});
  [[686,427],[736,427],[786,427],[686,594],[736,594],[786,594]].forEach(([x,y],i)=>{const [a,b]=l(x,y),[a0,b0]=l(736,508),m=G(c,a-a0,b-b0,3.5);m.add(rb(14.5,9.5,.6,1.8,blk,.25));put(m,rb(12,6.8,1.9,1.3,btn,.5),0,0,.3);pt('sb'+(i+1),m,{zoom:5.5,press:1})})}
 /* round buttons */
 const bt=(id,x,y,r,s,h,o={})=>{const b=at0(x,y,Z1);b.add(ring(r+1.3,r+.200,.8,blk));b.add(cyl(r,1.6,btn,{top:r-.4}));put(b,ring(r-.300,r-.600,.06,k.mat('#26282c')),0,0,1.6);if(s)T1(b,s,0,0,1.72,h);pt(id,b,{zoom:4.8,press:1,...o});return b};
 bt('user',613,468,6.2,'USER',1.9);bt('alt',613,514,5.3,'ALT',1.9);bt('tc',613,558,5.3,'TC',2.1);bt('play',613,599,5.3,'PLAY',1.9);
 {const p=at0(858,528,Z1-.1);p.add(rb(13.8,31.5,.5,6.5,hull,.2))}
 bt('home',858,507,4.9,'HOME',1.55);bt('back',858,549,4.9,'BACK',1.55);bt('menu',900,507,5,'MENU',1.55);bt('info',900,549,5,'INFO',1.7);
 {const b=bt('key',900,465,5,'',0);const g=G(b,0,-.3,1.72);line(g,[[-1.1,.3],[-1.1,1.5],[-.6,2.1],[.6,2.1],[1.1,1.5],[1.1,.3]],.45,0);const m=new T.Mesh(new T.PlaneGeometry(3.3*S,2.4*S),flat(ink));m.userData.ink=1;put(g,m,0,-.8,0);dot(g,0,-.8,.5,.03,'#0b0c0d')}
 {const g=at0(900,420,Z1-2.2);g.add(cyl(6.6,1.6,hull));for(const x of [-1,1])put(g,rb(3,6,1.8,1,hull,.4),x*7,0,0);const b=G(g,0,0,1.5);b.add(ring(5.4,4.7,.7,blk));b.add(cyl(4.6,1.6,btn,{top:4.3}));T1(b,'ON/OFF',0,0,1.72,1.3);pt('power',b,{zoom:4.8,press:1});const t=T1(L,'POWER',(872-360)/2.337,(547-420)/2.337,Z+.1,1.9)}
 for(const [x,y] of [[613,536],[900,528]]){const o=at0(x,y,Z1);o.add(cyl(1.2,.15,k.mat('#1a1c1f')))}
 /* SELECT dial */
 {const g=at0(878,605,Z1-.3);g.add(cyl(16.5,1.4,hull));const w=new T.Group;w.add(cyl(13.5,5.4,k.mat('#131416',{roughness:.6}),{top:13,seg:72}));for(let i=0;i<56;i++){const a=i/28*PI,r=box(1,.75,4.4,'#1d1f22');r.rotation.z=a;put(w,r,13.5*Math.cos(a),13.5*Math.sin(a),2.7)}put(w,ring(12.5,7.5,.5,k.mat('#0a0b0c',{roughness:.7})),0,0,5.4);put(g,w,0,0,1.3);SW.sel=w;const b=G(g,0,0,6.2);b.add(ring(7.4,6.3,.7,blk));b.add(cyl(6.2,1.3,btn,{top:5.9}));put(b,ring(5.7,5.4,.06,k.mat('#2b2e32')),0,0,1.3);pt('select',g,{zoom:6.5});T1(L,'SELECT/',(921-360)/2.337,(547-582)/2.337,Z1+.1,1.4);T1(L,'SET',(921-360)/2.337,(547-588)/2.337,Z1+.1,1.4);const gd=G(g,13.5,-10.5,0);gd.rotation.z=.8;gd.add(rb(10,6,5,2.5,hull,.8))}
 /* REC, tally lamp, speaker, hook, badge */
 {const g=at0(479,660,Z-1);g.add(cyl(10.5,2.6,hull,{top:9.8}));const b=G(g,0,0,2.6);b.add(ring(7.6,6.3,.9,blk));b.add(cyl(6.2,1.6,k.mat('#c4140e',{roughness:.38}),{top:5.8}));T1(b,'REC',0,0,1.7,2);pt('rec',b,{zoom:5.5,press:1})}
 {const g=at0(509,646,Z);const m=new T.MeshBasicMaterial({color:'#1d2320',toneMapped:false}),o=new T.Mesh(new T.CylinderGeometry(1.6*S,1.6*S,.500*S,20),m);o.rotation.x=PI/2;o.userData.ink=1;put(g,o,0,0,.25);g.add(ring(2.2,1.6,.4,blk));pt('tally',g,{zoom:4.5});S1.push(s=>m.color.set(s.tally||'#1d2320'))}
 {const g=at0(575,645,Z+.05);g.add(rb(19,6.5,.1,1.5,hull,.03));for(let j=0;j<3;j++)for(let i=0;i<7-(j%2);i++)put(g,cyl(.85,.05,'#000'),-7.3+i*2.45+(j%2)*1.2,1.9-j*1.9,.12);pt('speaker',g,{zoom:5})}
 {const g=at0(1003,609,Z+.05);g.rotation.y=0;put(g,rb(9,9,.4,1.5,red,.12),0,0,0);T1(g,'C',0,0,.55,5.2,{color:'#f2f2f2'});T1(g,'EOS',-9.8,1.9,.2,3);T1(g,'C700',-9.8,-2.4,.2,2.4)}
 const line2=(a)=>line(L,a.map(([x,y])=>l(x,y)),.25,Z+.06,'#1c1e21');line2([[440,365],[907,365]]);}
/* tape hooks near the top edge, one on each side */
for(const [s,id] of [[-1,'hookl'],[1,'hookr']]){const g=F(cam,-s*51.5,72.5,-44,[0,0,s>0?1:-1],[s*.42,.9,0]);g.add(cyl(2.6,7,nik));put(g,cyl(5,2.7,blk),0,0,6);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.5,.7,2.4,'#26282b');b.rotation.z=a;put(g,b,5*Math.cos(a),5*Math.sin(a),7.4)}for(const y of [3.8,-3.8])dot(g,0,y,.4,8.76);pt(id,g,{zoom:5});
 const m=s<0?G(L,44,62,56.6):G(R,-44,62,56.6);m.rotation.x=-.2;const c=[];for(let i=0;i<=24;i++)c.push([1.3*Math.cos(i/12*PI),1.3*Math.sin(i/12*PI)]);line(m,c,.25,.2);line(m,[[0,-2.2],[0,2.2]],.25,.2)}

S1.push(s=>{SW.cd.rotation.x=(s.cd||0)*.3;SW.sel.rotation.z=-(s.sd||0)*.22});
/* ---- card side: R, local x = -u. Places come from the drawing on p. 242: 5.14 pixels per mm */
const rp=(x,y)=>[(x-1649)/5.14,(690-y)/5.14];
{const Zb=59,at0=(x,y,z)=>{const [a,b]=rp(x,y);return G(R,a,b,z)};
 /* solid from a plan [u,w] between two heights */
 const post=(q,y0,y1,m,b=.8,r=2.5)=>{const s=G(cam,0,y1,0),o=plate(rc(q.map(([u,w])=>[-w,u]),r),y1-y0,m,b);const a=F(s,0,0,0,[1,0,0],[0,0,-1]);a.add(o);a.position.y=0;return a};
 /* box with the rear-facing connector face */
 const pl=(q,y0,y1,m,b,r)=>{const g=F(cam,0,y0,0,[-1,0,0],[0,0,-1]);/* z axis */const v=new T.Vector3(0,0,1).applyQuaternion(g.quaternion).y;const o=plate(rc(q.map(([u,w])=>[w,u]),r??2.5),y1-y0,m,b??.8);if(v<0)o.position.z=-(y1-y0)*S;g.add(o);return g};
 pl([[232,50],[232,64],[214.5,95],[208,97],[188,87],[188,50]],-60,62,hull);
 pl([[232,50],[232,64],[220,85],[204,84],[188,72],[188,50]],61,77,hull,.8);
 pl([[219,86],[216,91],[201,100.3],[188,100.3],[173,86]],4.5,43.5,hull,.6,1.5);
 pl([[189,50],[189,87],[74.6,87],[74.6,50]],1.5,48,hull);
 pl([[142,50],[136,86],[74.6,86],[74.6,50]],47,53.8,hull);
 pl([[189,50],[189,87],[184.8,87],[184.8,50]],-60,2,hull);
 pl([[99,50],[99,87],[74.6,86],[74.6,50]],-60,2,hull);
 pl([[185,50],[185,82.5],[98,82.5],[98,50]],-52.5,2,bd2,.3,.5);
 pl([[185,50],[185,79],[98,79],[98,50]],-60,-52,hull,.5,.5);
 {const p=at0(918,583,86.9);const q=[[660,470],[760,470],[770,484],[1128,484],[1176,560],[1176,686],[668,686]].map(([x,y])=>{const [a,b]=rp(x,y),[c,d]=rp(918,583);return [a-c,b-d]});p.add(plate(rc(q,2).reverse(),1.2,hull2,.4))}
 const Zc=88.1;
 {const g=at0(793,525,Zc);const m=new T.MeshBasicMaterial({color:'#1d2320',toneMapped:false}),o=new T.Mesh(new T.CylinderGeometry(1.6*S,1.6*S,.500*S,20),m);o.rotation.x=PI/2;o.userData.ink=1;put(g,o,0,0,.25);g.add(ring(2.2,1.6,.4,blk));pt('tallyr',g,{zoom:4.5});S1.push(s=>m.color.set(s.tally||'#1d2320'))}
 {const g=at0(830,590,Zc-.2);g.add(ring(10.2,8.2,1.8,hull));const b=G(g);b.add(ring(7.8,6.5,1,blk));b.add(cyl(6.4,1.9,k.mat('#c4140e',{roughness:.38}),{top:6}));T1(b,'REC',0,0,2,2);pt('recr',b,{zoom:5.5,press:1})}
 {const g=at0(934,590,Zc-.2);g.add(ring(6.5,5.5,.9,blk));g.add(cyl(5.4,1.7,btn,{top:5}));T1(g,'SLOT',0,1.3,1.82,1.7);T1(g,'SEL.',0,-1.3,1.82,1.7);pt('slotsel',g,{zoom:4.8,press:1})}
 {const g=at0(1067,590,Zc-.1);g.add(rb(32,14.5,.6,2,hull,.2));for(const x of [-12.3,12.3])hex(g,x,0,.6,1.7)}
 {const g=at0(1089,650,Zc-.1);g.add(rb(24,5,.3,1.2,k.mat('#17191b'),.1));pt('serial',g,{zoom:5})}
 /* vents */
 for(const [x,id,s] of [[397,'exhaust','EXHAUST VENT'],[1328,'intake','AIR INTAKE']]){const g=at0(x,692,Zb-.4);g.add(rb(24,106,1.6,2.5,hull2,.5));put(g,rb(21,87,.4,1,k.mat('#020202'),.1),0,0,1.5);for(let i=0;i<20;i++)put(g,rb(20.5,2.7,1,.4,k.mat('#0c0d0f',{roughness:.7}),.3),0,-41.5+i*4.37,1.7);for(const y of [-48.8,48.8])hex(g,0,y,1.6,1.9);T1(R,s,...(([a,b])=>[a,b+55.2])(rp(x,692)),Zb+.2,1.9);pt(id,g,{zoom:9})}
 /* recess for the fingers behind the lens housing */
 {const g=at0(1470,692,Zb-.2);g.add(frame(27,70,1.5,2.2,7,hull2));for(const y of [-42,42])hex(R,...(([a,b])=>[a+0,b+y])(rp(1443,692)),Zb,1.7)}
 /* sound switches */
 const Zs=87.3,sl=(g,h=.6)=>{g.position.z=(91.72+(-g.position.x/S-197.5)*.505+h)*S;g.rotation.y=.4676;return g};const pan=sl(at0(632,820,Zs-.4),0);pan.add(rb(17,52,.5,1,hull,.2));
 [[1,733,778],[2,863,907]].forEach(([n,y1,y2])=>{const a=sl(at0(634,y1,Zs+.1)),b=sl(at0(630,y2,Zs+.1));
  a.add(rb(8.2,5.6,.3,2.7,k.mat('#030303'),.1));const ka=new T.Group;ka.add(rb(4,4.2,1.9,1.9,btn,.5));put(a,ka,1.8,0,.3);
  b.add(rb(11,5.6,.3,2.7,k.mat('#030303'),.1));const kb=new T.Group;kb.add(rb(4,4.2,1.9,1.9,btn,.5));put(b,kb,-3,0,.3);
  for(const q of [ka,kb])for(let i=-1;i<2;i++)put(q,box(.35,2.8,.25,dk),i,0,1.9);
  const pp=G(a,-5,4.1,.1);pp.add((()=>{const m=new T.Mesh(new T.PlaneGeometry(6.4*S,1.9*S),flat(ink));m.userData.ink=1;return m})());T1(pp,'AES/EBU',0,0,.05,1.15,{color:'#0b0c0d'});T1(a,'ANALOG',5.3,4.1,.1,1.15);T1(b,'ANALOG',-5,4,.1,1.15);T1(b,'LINE',-5,-4,.1,1.15);T1(b,'MIC',0,-4,.1,1.15);T1(b,'MIC',5,-4,.1,1.15);T1(b,'+48V',5,-5.5,.1,1.15);
  T1(sl(G(R,-200.3,n==1?-.900:-49.6,0)),'INPUT '+n,0,0,.3,1.5);pt('aud'+n,a,{zoom:4.5});pt('ana'+n,b,{zoom:4.5})});
 /* SD card door */
 const sd=()=>{const g=new T.Group;g.add(rb(23.6,46,3,1,hull2,.4));const s=G(g,1.6,4,3);s.add(rb(8.4,23.2,.3,4.1,k.mat('#040405'),.1));put(s,rb(6.4,14,1.7,3,btn,.5),0,3.2,.2);for(let i=0;i<7;i++)put(s,box(5,.55,.35,dk),0,-1.3+i*1.5,1.9);line(s,[[-1.7,-6],[1.7,-6],[0,-8.8],[-1.7,-6]],.35,.4);const l=G(g,5.3,-13,3);l.add(ring(1.5,.95,.3,blk));const m=new T.MeshBasicMaterial({color:'#1a1c1e',toneMapped:false}),o=new T.Mesh(new T.CircleGeometry(.950*S,20),m);o.userData.ink=1;put(l,o,0,0,.2);S1.push(z=>m.color.set((z.cards||{}).sd||'#1a1c1e'));T1(g,'SD CARD',-2.8,-13,3.08,1.5);return [g,s,l]};
 {const [g,s,l]=sd();put(R,g,...rp(763,832),82.6);pt('sdcover',g,{zoom:6.5});pt('sdsw',s,{zoom:5});pt('sdlamp',l,{zoom:4.5});k.extra('open',g,true);
  const o=G(R,rp(700,0)[0],rp(0,832)[1],84.6),[g2]=sd();const f=new T.Group;put(f,g2,11.8,0,-1.5);f.rotation.y=-1.75;o.add(f);k.extra('open',o);pt('sdcover',f,{zoom:7,n:[1,0,.4]});
  const b=G(R,...rp(763,832),82.7);k.extra('open',b);b.add(rb(23,45,.3,1,dk,.1));put(b,rb(14,36,1,1,bd2,.3),2,0,.2);const t=G(b,1.5,1,1.2);t.add(rb(3.8,26.5,.3,.6,nik,.1));put(t,rb(2.3,24.8,.1,.3,'#000',.02),0,0,.3);pt('sdslot',t,{zoom:5})}
 /* CFast doors: the split runs from left to right with a step */
 const sp=[[828,852],[958,852],[975,848],[1000,822],[1018,816],[1140,816]],mid=rp(984,832),co=(x,y)=>{const [a,b]=rp(x,y);return [a-mid[0],b-mid[1]]};
 const door=up=>{const g=new T.Group,e=up?.35:-.35,q=[...sp.map(([x,y])=>{const [a,b]=co(x,y);return [a,b+e]}),...(up?[co(1140,740),co(1086,740),co(1086,694),co(880,694),co(880,740),co(828,740)]:[co(1140,924),co(1086,924),co(1086,970),co(880,970),co(880,924),co(828,924)])];g.add(plate(up?q:q.slice().reverse(),3,hull2,.35));
  const [sx,sy]=up?co(965,778):co(1000,887),s=G(g,sx,sy,3);s.add(rb(23.2,8.6,.3,4.2,k.mat('#040405'),.1));const d=up?-1:1;put(s,rb(14,6.6,1.7,3,btn,.5),d*3.2,0,.2);for(let i=0;i<7;i++)put(s,box(.55,5,.35,dk),d*3.2-4.5+i*1.5,0,1.9);line(s,[[-d*6,-1.7],[-d*6,1.7],[-d*8.8,0],[-d*6,-1.7]],.35,.4);
  const [bx,by]=up?co(1058,780):co(905,885);put(g,rb(8,6.6,.6,1.5,hull,.2),bx,by,2.9);
  const [lx,ly]=up?co(861,820):co(1102,846),l=G(g,lx,ly,3);l.add(ring(1.5,.95,.3,blk));const m=new T.MeshBasicMaterial({color:'#1a1c1e',toneMapped:false}),o=new T.Mesh(new T.CircleGeometry(.950*S,20),m);o.userData.ink=1;put(l,o,0,0,.2);S1.push(z=>m.color.set((z.cards||{})[up?'a':'b']||'#1a1c1e'));
  const tx=up?6.3:-8.3;T1(g,'CFast',lx+tx,ly,3.08,1.6);const bg=new T.Mesh(new T.PlaneGeometry(2.2*S,2.2*S),flat(ink));bg.userData.ink=1;put(g,bg,lx+tx+4.3,ly,3.08);T1(g,up?'A':'B',lx+tx+4.3,ly,3.12,1.6,{color:'#0b0c0d'});return [g,s,l]};
 for(const [up,id] of [[1,'a'],[0,'b']]){const [g,s,l]=door(up);put(R,g,...mid,82.6);pt('cfcov'+id,g,{zoom:6.5,at:[(up?18:-18)*S,(up?18:-18)*S,3*S]});pt('cfsw'+id,s,{zoom:5});pt('cflamp'+id,l,{zoom:4.5});k.extra('open',g,true);
  const o=G(R,mid[0],mid[1]+(up?25.5:-25.5),85),f=new T.Group,[g2]=door(up);put(f,g2,0,up?-25.5:25.5,-1.5);f.rotation.x=up?-2.35:2.35;o.add(f);k.extra('open',o);pt('cfcov'+id,f,{zoom:7,n:[.2,up?.3:-.3,1],world:1});
  const b=G(R,mid[0],mid[1]+(up?12.5:-12.5),82.7);k.extra('open',b);b.add(rb(60,24.5,.3,1,dk,.1));put(b,rb(56,17,1,1.5,bd2,.3),0,0,.2);const t=G(b,-5,up?2:-3,1.2);t.add(rb(44,6.3,.3,.8,nik,.1));put(t,rb(42.5,4.8,.1,.4,'#000',.02),0,0,.3);pt('cf'+id,t,{zoom:5});const e=G(b,22.5,up?2:-3,1.2);e.add(rb(8.5,6.3,.4,.8,blk,.1));put(e,rb(5,4.6,1.2,.8,btn,.3),1,0,.3);T1(e,'LOCK',1.4,0,1.56,1.1);pt('cfrel'+id,e,{zoom:4.5})}
 /* system extension terminal under its rubber cover */
 {const g=at0(828,362,58);pl([[172,45],[172,60.5],[148,60.5],[148,45]],50,80,hull,.6,1.5);const p=G(R,-160,64,60.3);p.add(rb(23,29,.6,4,hull2,.2));const t=G(p,0,-1,.6);t.add(ring(8.7,6.9,1.5,blk));t.add(ring(6.9,5.7,1,nik));put(t,cyl(5.7,.2,'#060607'),0,0,.1);for(const [n,r] of [[1,0],[6,1.9],[12,3.8]])for(let i=0;i<n;i++)put(t,cyl(.4,.7,gold),r*Math.cos(i/n*2*PI),r*Math.sin(i/n*2*PI),.3);pt('sysext',t,{zoom:5,n:[0,.1,1]});
  const c=G(p,0,-1,.5);const q=[[-11.2,12.5],[11.2,12.5],[11.2,-3],[7.5,-11],[0,-14],[-7.5,-11],[-11.2,-3]];c.add(plate(rc(q,4).reverse(),3.5,cap,1));put(c,plate(rc(q.map(([x,y])=>[x*.75,y*.75]),3).reverse(),.4,cap,.2),0,0,3.4);k.extra('ros',c,true);pt('sysext',c,{zoom:6});
  const s=G(U,157,52,80);s.add(ring(2.6,1.5,1.3,nik));put(s,cyl(1.5,.2,'#000'),0,0,.2);pt('sockbr',s,{zoom:5})}
 /* holes for the OU-700 on top of the box */
 {const g=G(U,118,76.7,53.5);g.add(rb(43,18.3,1,2.5,hull2,.3));for(const x of [-18.5,18.5])for(const y of [-4.8,4.8])hex(g,x,y,1,1.5);const h=G(g,0,0,1);for(const [x,r] of [[-12.7,3.3],[0,4.7],[12.7,3.3]])hole(h,x,0,0,r);pt('o14',h,{zoom:7})}}
/* ---- slanted faces at the back of the card side. Frame on a face: local x runs outwards along the face, z points away from it. Places p. 16 and 242 */
const cone=(p,w,s,y=0)=>s;
const face=(u,w,du,dw)=>{const n=Math.hypot(du,dw),a=du/n,b=dw/n;return F(cam,-w,0,-u,[-b,0,-a],[0,1,0])};
const bnc=(g)=>{g.add(ring(5.8,4.8,.5,nik));const t=lathe0(g,[[0,4.7],[-7.5,4.7],[-8.5,4.3],[-8.5,3.7],[-2,3.7]],nik);put(g,cyl(3.7,.3,k.mat('#d9d6cc',{roughness:.5})),0,0,2);put(g,ring(1.1,.6,5,nik),0,0,2);put(g,cyl(.55,3.5,gold),0,0,2);for(const x of [-1,1]){const q=cyl(.8,1.2,nik);q.rotation.y=x*PI/2;put(g,q,x*4.5,0,6)}return g};
/* a turned part whose profile is [depth, radius], depth negative = towards the viewer */
function lathe0(p,q,m){const g=G(p);const o=lathe(new T.Group,q,m);const pts=q.map(([d,r])=>new T.Vector2(r*S,-d*S)),me=new T.Mesh(new T.LatheGeometry(pts,48),m.side==T.DoubleSide?m:(()=>{const c=m.clone();c.side=T.DoubleSide;return c})());me.rotation.x=PI/2;g.add(me);return g}
const capR=(p,x,y,r,h=4.5)=>{const g=G(p,x,y,.2);g.add(cyl(r,h,cap,{top:r-.5}));put(g,ring(r-1.2,r-1.5,.15,k.mat('#161719')),0,0,h);return g};
const strap=(p,a,b,w=3)=>{const L0=Math.hypot(b[0]-a[0],b[1]-a[1]),g=G(p,(a[0]+b[0])/2,(a[1]+b[1])/2,.4);g.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);g.add(rb(L0,w,1.2,.5,cap,.3));return g};
/* tower next to the battery */
{const v=F(cam,0,-61,0,[-1,0,0],[0,0,-1]),o=plate(rc([[47,254],[47,296],[50,296],[84,277.5],[84,254]],1.5),140,hull,.8);{const q=new T.Vector3(0,0,1).applyQuaternion(v.quaternion);if(q.y<0)o.position.z=-140*S}v.add(o);
 const f=face(296,50,-18.5,34);
 put(f,rb(1.8,99,1,.8,hull2,.3),37.3,29,-.200);
 const tb=(id,x,y,s,h)=>{const g=G(f,x,y,.05);bnc(g);pt(id,g,{zoom:5});(Array.isArray(s)?s:[s]).forEach((q,i,a)=>T1(f,q,x,y+7.6+(a.length-1-i)*2.3,.1,h))};
 tb('mon1',17.5,62.5,'MON. 1',1.9);tb('mon2',17.5,43.3,'MON. 2',1.9);tb('genlock',17.5,24,['GENLOCK/','SYNC OUT'],1.8);tb('tcio',17.5,5,['TIME CODE','IN/OUT'],1.8);
 for(const [i,y] of [62.5,43.3,24,5].entries()){const g=new T.Group;put(g,capR(new T.Group,0,0,7.2,9.5),0,0,0);const w=G(f,17.5,y,.1);w.add(g);k.extra('ros',g,true);pt(['mon1','mon2','genlock','tcio'][i],g,{zoom:6});const s=strap(new T.Group,[-10,-4],[-4,0]);const q=G(f,17.5,y,0);q.add(s);k.extra('ros',s,true);const s2=G(f,7,y-4.5,.1);s2.add(cyl(1.6,1,nik));put(s2,box(2.2,.4,.1,'#111'),0,0,1)}
 {const g=G(f,12.5,-18.7,.05);g.add(frame(9,18.5,.6,2.2,.9,blk));const q=[[-3.2,7],[2.1,7],[3.3,5],[3.3,-5],[2.1,-7],[-3.2,-7]];put(g,plate(rc(q,.6).reverse(),.3,'#020202',.05),0,0,.1);const o=rc(q.map(([x,y])=>[x*1.18,y*1.09]),.6);put(g,holed(o,rc(q,.6),.7,nik,.1),0,0,.1);put(g,box(.9,9,.9,blk),-.2,0,.2);pt('hdmi',g,{zoom:5});T1(f,'HDMI',23,-26,.1,1.8);T1(f,'OUT',23,-28.4,.1,1.8);const m=new T.Mesh(new T.CircleGeometry(1*S,3),flat(ink));m.rotation.z=PI;m.userData.ink=1;put(f,m,18.8,-18.7,.1);
  const c=rb(10.5,20.5,2.8,2,cap,.6),h=G(f,12.5,-18.7,.1);h.add(c);k.extra('ros',c,true);pt('hdmi',c,{zoom:6})}
 {const b=G(f,14.3,-47,-3);b.add(rb(30.5,28,11.5,3,hull,1));const w=G(b,-3.5,0,11.5);w.add(rb(22.5,24,.3,1,blk,.1));put(w,ring(9.6,8.3,3.5,nik),0,0,.2);put(w,cyl(8.3,.3,k.mat('#111214')),0,0,.3);for(const [x,y] of [[-4,2.9],[4,2.9],[-2.7,-3.7],[2.7,-3.7]])put(w,cyl(1,4,nik),x,y,.4);put(w,box(2,1.5,3,nik),0,8,.3);pt('dcin',w,{zoom:5.5});T1(b,'DC IN',11.9,2,11.6,1.5);T1(b,'12V',11.9,0,11.6,1.5);
  const c=G(b,-3.5,0,11.6);const o=new T.Group;o.add(cyl(11,4.5,cap,{top:10.4}));c.add(o);k.extra('ros',o,true);pt('dcin',o,{zoom:6})}
 /* wire clamp on top */
 {const g=G(U,268,69,79);g.rotation.z=1.07;g.add(rb(11,9,.8,1,hull2,.2));hex(g,3,0,.8,1.5);const c=G(g,-1,0,.8);const w=(q)=>{const cu=q.map(([x,z])=>[x,0,z]);tube(c,cu,1.1,blk)};try{w([[8,.5],[2,1],[-3.5,.9],[-4.8,2.5],[-4.8,5.5],[-2.5,8],[1,7.6],[4,4.5],[7,4.7],[10,4]])}catch(e){console.log('tube',e.message)}pt('clampb',g,{zoom:5,at:[0,0,4*S]})}}
/* big slanted face with the SDI outputs, remotes and sound inputs */
{const f=face(232,64,-17.5,31),X1=9,X2=24.2,X3=11.6;
 [64,45,26,6.5].forEach((y,i)=>{const g=G(f,X1,y,.05);bnc(g);pt('sdi'+(i+1),g,{zoom:5});T1(f,'SDI OUT '+(i+1),X1,y+7.4,.1,1.7);const h=G(f,X1,y,.1),c=new T.Group;c.add(cyl(7,9.5,cap,{top:6.5}));put(c,ring(5.5,5.2,.15,k.mat('#161719')),0,0,9.5);h.add(c);k.extra('ros',c,true);pt('sdi'+(i+1),c,{zoom:6})});
 {const g=G(f,X2,54.5,.05);g.add(ring(6.7,5.7,2.2,nik));g.add(ring(5.7,4.9,1,blk));put(g,cyl(4.9,.3,k.mat('#121315')),0,0,.3);for(let i=0;i<7;i++)put(g,cyl(.45,1,gold),3*Math.cos(i/7*2*PI+.45),3*Math.sin(i/7*2*PI+.45),.5);put(g,cyl(.45,1,gold),0,0,.5);put(g,box(1.5,.9,1.5,nik),0,-5.2,.4);pt('remb',g,{zoom:5});T1(f,'REMOTE B',X2,63,.1,1.6);const c=new T.Group;c.add(cyl(7.6,4,cap,{top:7}));G(f,X2,54.5,.1).add(c);k.extra('ros',c,true);pt('remb',c,{zoom:6})}
 {const g=G(f,X2,37.2,.05);g.add(ring(3.8,2.6,.8,nik));g.add(ring(2.6,1.25,.6,k.mat('#1c1d20')));put(g,cyl(1.25,.1,'#000'),0,0,.1);pt('rema',g,{zoom:4.5});T1(f,'REMOTE A',X2,43.2,.1,1.6);const c=new T.Group;c.add(cyl(4.6,3.5,cap,{top:4.2}));G(f,X2,37.2,.1).add(c);k.extra('ros',c,true);pt('rema',c,{zoom:5})}
 {const g=G(f,X2,16.9,.05);g.add(ring(5.7,4.2,.9,nik));g.add(ring(4.2,1.8,.7,k.mat('#1c1d20')));put(g,cyl(1.8,.1,'#000'),0,0,.1);pt('phones',g,{zoom:4.5});const h=G(f,X2,25.5,.1),a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.5*Math.cos(t),1.9*Math.sin(t)])}line(h,a,.32,0);for(const x of [-1.5,1.5])line(h,[[x,.2],[x,-1.3]],.8,0);const c=new T.Group;c.add(cyl(6,3.5,cap,{top:5.5}));G(f,X2,16.9,.1).add(c);k.extra('ros',c,true);pt('phones',c,{zoom:5})}
 [[1,-22.5],[2,-46.2]].forEach(([n,y])=>{const g=G(f,X3,y,.05);g.add(ring(10.8,9.3,.8,blk));put(g,cyl(9.3,.2,k.mat('#0a0b0c')),0,0,.05);put(g,ring(7.9,7.3,.7,k.mat('#17181a')),0,0,.1);for(const [x,h] of [[0,4.1],[-4,0],[0,-4.1]])put(g,ring(1.5,.6,.6,nik),x,h,.2);
  const l=G(f,26,y,.05);l.add(rb(5.2,9.8,1.6,1.2,blk,.4));put(l,box(5,4.5,1,blk),-3.8,0,0);T1(l,'PUSH',0,0,1.68,1.9,{rot:-PI/2});pt('input'+n,g,{zoom:5.5});T1(f,'INPUT '+n,29.3,y+(n==1?9.3:8.9),.1,1.5);
  const c=new T.Group;c.add(cyl(11,4,cap,{top:10.3}));G(f,X3,y,.1).add(c);k.extra('ros',c,true);pt('input'+n,c,{zoom:6})});
 /* network terminal on its own bulge */
 {const n=face(216,91,-15,9.3),g=G(n,7.5,24.3,.05);g.add(rb(12.6,16.2,.8,1,nik,.2));put(g,plate(rc([[-4.8,6.5],[1.5,6.5],[1.5,3.6],[4,3.6],[4,1.7],[5,1.7],[5,-1.7],[4,-1.7],[4,-3.6],[1.5,-3.6],[1.5,-6.5],[-4.8,-6.5]],.2).reverse(),.15,'#020202',.02),0,0,.8);for(let i=0;i<8;i++)put(g,box(4,.45,.2,gold),-2.3,-4.2+i*1.2,.95);pt('lan',g,{zoom:5});
  const h=G(n,8,35.5,.1);for(const [x,y] of [[0,1.1],[-1.5,-1.1],[1.5,-1.1]])line(h,[[x-.8,y+.6],[x+.8,y+.6],[x+.8,y-.6],[x-.8,y-.6],[x-.8,y+.6]],.25,0);line(h,[[0,.5],[0,0],[-1.5,0],[-1.5,-.5]],.25,0);line(h,[[0,0],[1.5,0],[1.5,-.5]],.25,0);
  const l=G(n,13,11.5,.05);l.add(ring(1.5,1.05,.3,blk));const m=new T.MeshBasicMaterial({color:'#1a1c1e',toneMapped:false}),o=new T.Mesh(new T.CircleGeometry(1.05*S,20),m);o.userData.ink=1;put(l,o,0,0,.2);pt('lanled',l,{zoom:4.5});
  const c=new T.Group;c.add(rb(14.5,19,3,2,cap,.7));G(n,7.5,24.3,.1).add(c);k.extra('ros',c,true);pt('lan',c,{zoom:6})}
 /* plate with REMOTE on the side of the box */
 {const g=G(R,-199.5,51.5,91.5);g.rotation.y=.47;}}
/* ---- the six terminals that face forward, p. 15 */
{const f=G(A,-72,0,-74.55);f.add(put(new T.Group,rb(21,106,.3,3,hull2,.1),0,-1,-.1));
 const Y=[43.6,26.3,9,-6.8,-24.8,-42.8],id=['mic','video','dc24','dc12','ctrl','lens'],tx=['MIC','VIDEO','24V 2A','12V 2A','CTRL','LENS'],cr=[6.4,8.3,5.8,6,6,8.4];
 const pins=(g,a,z=.7)=>a.forEach(([x,y])=>put(g,cyl(.42,.8,gold),x,y,z)),circ=(n,r,o=0)=>Array.from({length:n},(_,i)=>[r*Math.cos(o+i/n*2*PI),r*Math.sin(o+i/n*2*PI)]);
 const B0=[g=>{g.add(ring(5.6,4,.9,nik));g.add(ring(4,1.8,.7,k.mat('#1c1d20')));put(g,cyl(1.8,.1,'#000'),0,0,.1)},
  g=>{g.add(ring(7.3,5.7,2.2,nik));put(g,cyl(5.7,.3,k.mat('#101113')),0,0,.2);pins(g,circ(12,4.2),.5);put(g,box(1.6,1,1.6,nik),0,5.2,.3);const m=new T.Mesh(new T.CircleGeometry(1.15*S,3),flat(ink));m.rotation.z=-PI/2;m.userData.ink=1;put(f,m,6.8,35.3,.35)},
  g=>{g.add(ring(6,4.4,2,nik));put(g,cyl(4.4,.3,k.mat('#101113')),0,0,.2);for(let i=0;i<4;i++){const b=box(1.6,1.2,2.2,nik);b.rotation.z=i*PI/2+PI/4;put(g,b,5.8*Math.cos(i*PI/2+PI/4),5.8*Math.sin(i*PI/2+PI/4),1)}pins(g,circ(3,1.9,PI/2))},
  g=>{g.add(ring(5.8,4,2,nik));put(g,cyl(4,.3,k.mat('#101113')),0,0,.2);pins(g,[[-1.4,0],[1.4,0]]);put(g,cyl(.5,.2,red),0,4.9,2)},
  g=>{g.add(ring(5.6,4,2,nik));put(g,cyl(4,.3,k.mat('#101113')),0,0,.2);pins(g,[...circ(6,2.3),[0,0]]);put(g,cyl(.5,.2,red),0,4.8,2)},
  g=>{g.add(ring(7.5,6,2.2,nik));put(g,cyl(6,.3,k.mat('#101113')),0,0,.2);pins(g,[...circ(8,4.3),...circ(4,1.9,.4)],.5);put(g,box(1.6,1,1.6,nik),0,-5.4,.3)}];
 for(let i=0;i<6;i++){const g=G(f,0,Y[i],.25);B0[i](g);pt(id[i],g,{zoom:5});T1(f,tx[i],i==0?6:i==1||i==5?-1.5:0,Y[i]+(i==5?9.7:i==1?9:7.2),.35,1.65);const c=new T.Group;c.add(cyl(cr[i],4.2,cap,{top:cr[i]-.6}));put(c,ring(cr[i]-1.3,cr[i]-1.6,.12,k.mat('#161719')),0,0,4.2);if(i<5){const s=strap(c,[3,-3],[6,(Y[i+1]-Y[i])/2+1],2.6),s2=strap(c,[6,(Y[i+1]-Y[i])/2+1],[3,Y[i+1]-Y[i]+3],2.6)}G(f,0,Y[i],.3).add(c);k.extra('ros',c,true);pt(id[i],c,{zoom:6})}
 {const g=G(f,-3.8,-33.3,.35);line(g,[[8,1.6],[8,-.8]],.4,0);}}
/* ---- bay for the extension module and the battery adapter, p. 16-17, 23-24, 242-243 */
{const b=G(E,1.9,0,258);/* bay without a module: a flat wall with the connector */
 const wall=G(b,0,10,-.2);k.extra('bare',wall);wall.add(rb(88,146,1.2,2,hull2,.3));
 for(const x of [-42.5,41.5])for(const y of [38,-22])put(wall,rb(4.5,13,3,1,blk,.4),x,y,1);
 for(const x of [-20.5,20.5])line(wall,[[x,46],[x,-56]],.7,1.25,'#050506');
 {const g=G(b,.300,12,1);k.extra('bare',g);g.add(frame(23,61,1.4,8,1.4,hull));put(g,rb(12.5,53,2.2,1.5,blk,.4),0,0,.1);const c=G(g,0,0,2.3);c.add(rb(6.4,47,1.2,.6,k.mat('#050506'),.2));for(let i=0;i<30;i++)for(const x of [-1.2,1.2])put(c,box(.8,.75,.2,gold),x,-21+i*1.45,1.2);pt('extconn',g,{zoom:6})}
 {const g=G(b,.300,-40.5,1.1);k.extra('bare',g);g.add(ring(12.5,11.5,.9,blk));g.add(cyl(11.4,1.1,hull2));put(g,rb(2.2,13,.3,1,'#020202',.05),0,0,1);for(const y of [8.6,-8.6])dot(g,0,y,.6,1.15);for(const [a,s] of [[2.3,'OPEN'],[.95,'LOCK']]){const h=G(g,16*Math.cos(a),16*Math.sin(a),-.250);T1(h,s,0,0,.4,2,{rot:a-PI/2});dot(g,13.6*Math.cos(a),13.6*Math.sin(a),.6,.15)}pt('coin',g,{zoom:5.5});T1(b,'CR2025',18,-31,1.15,1.5)}
 pt('extunit',wall,{zoom:12})}
{const a=new T.Group;cam.add(a);k.extra('bare',a,true);const AF=F(a,0,0,0,[-1,0,0],[0,1,0]);
 {const o=G(AF,2,9.7,258.1);o.add(rb(86.5,147,36,3,hull,1.2));for(const y of [38,3,-32])put(o,rb(.8,20,18,.3,hull2,.2),43.2,y-9.7,8)}
 pt('adapter',a,{zoom:14,at:[-20*S,40*S,-278*S],n:[-.3,.5,-1]});
 {const p=G(AF,2.5,9.5,294.1);p.add(rb(79,141,4,2,k.mat('#0e0f11',{roughness:.6}),.6));for(let i=0;i<24;i++)put(p,box(1.2,3.5,2.6,hull2),-27.5+i*2.3,70.5,1);
  const c=G(p,0,0,4);c.add(rb(44,120,6,2,k.mat('#0e0f11',{roughness:.6}),.6));for(let i=0;i<6;i++)put(c,rb(1.7,9,.2,.8,'#030303',.05),-12.5+i*5,51,6);
  for(const [x,y] of [[-18.5,51],[18.5,51],[-13.5,-4],[18.5,-4],[-18.5,-12.5],[18.5,-12.5],[-15.5,-46],[18.5,-46]])hex(c,x,y,6,2.4);
  for(const x of [-10,-5,0,5,10])put(c,box(1.2,44,1.8,hull2),x,-24,6);
  for(const [x,y] of [[-33,40],[-33,31],[-33,-16],[-33,-51],[31,67],[31,57],[31,-40],[31,-50]])hex(p,x,y,4,2.8);
  for(const y of [58,-2])put(p,rb(5,22,6,1,hull2,.4),36,y,2);
  pt('vplate',p,{zoom:10,n:[0,0,1]});}
 {const v=G(AF,2,18.5,304.2);v.add(plate(rc([[-18,21],[18,21],[18,8],[9,-21],[-9,-21],[-18,8]],1).reverse(),4.5,hull2,.4));const w=G(v,0,0,4.4);w.add(holed(rc([[-20,21],[20,21],[20,9],[10.5,-21.5],[-10.5,-21.5],[-20,9]],1),rc([[-12,16],[12,16],[12,9],[5.5,-12],[-5.5,-12],[-12,9]],1),5.9,k.mat('#151719',{roughness:.45,metalness:.3}),.5));put(w,cyl(2.2,.4,nik),0,12,.1);pt('vmount',v,{zoom:6.5})}
 {const c=G(AF,2.5,-48.5,304.1);c.add(rb(47,17,6,1.5,blk,.5));put(c,rb(38,7.5,.4,.6,k.mat('#17191b'),.1),0,2.6,6);for(let i=0;i<4;i++)put(c,rb(5,1.8,.7,.3,gold,.1),-12+i*8,2.6,6.3);pt('vcont',c,{zoom:5.5})}
 {const l=G(AF,-42.5,21.5,299);l.add(rb(9,5.5,3.5,1,nik,.4));const h=rb(3.5,9.5,6,1.2,btn,.5);put(l,h,-5.5,0,-1);pt('vlatch',l,{zoom:5.5,n:[-.5,.3,1]})}
 /* D-TAP on the edge towards the card side */
 {const g=G(R,-300,35,45.3);g.add(rb(10,14,1.2,1.5,blk,.3));put(g,plate(rc([[-3,4.8],[3,4.8],[3,-3],[1.5,-4.8],[-1.5,-4.8],[-3,-3]],.6).reverse(),.1,'#030303',.02),0,0,1.2);for(const y of [2.4,-1.8])put(g,cyl(.9,.6,nik),0,y,1.25);pt('dtap',g,{zoom:5});T1(R,'D-TAP MAX.50W',-284,35,45.5,1.7,{rot:PI/2})}
 /* release switch and two screws on top; two screws underneath */
 {const g=G(U,265.5,1,83.2);g.add(rb(11,46,.4,1.5,blk,.1));const s=rb(8.2,16,1.6,1.5,btn,.5);put(g,s,0,14,.3);for(let i=0;i<4;i++)put(g,box(5.5,.6,.4,dk),0,17+i*1.3,1.9);const m=new T.Mesh(new T.CircleGeometry(1.3*S,3),flat(ink));m.rotation.z=-PI/2;m.userData.ink=1;put(g,m,0,10.5,1.98);for(const x of [-1.6,0,1.6])dot(g,x,3,.45,.45);pt('adrel',g,{zoom:6})}
 for(const y of [-39,39]){const h=hex(U,264,y>0?37.5:-37.5,83,3);pt('adscrew',h,{zoom:5})}
 for(const y of [-20.5,20.5]){const h=hex(B,269,y,64.7,3.2);pt('adscrew',h,{zoom:5})}}
/* ---- handle on top. The bolts sit in the outer rows of holes; the grip runs forward from its post */
const bolt=(p,x,y,z,id)=>{const g=G(p,x,y,z);g.add(cyl(4.9,.6,nik));put(g,cyl(4.7,6.3,blk,{top:4.5}),0,0,.6);put(g,cyl(2.7,.1,'#030303',{seg:6}),0,0,6.9);pt(id,g,{zoom:5.5});return g};
{const h=new T.Group;cam.add(h);k.extra('kit',h);const T0=85.2,H=F(h,0,T0,0,[0,0,-1],[-1,0,0]),Q=F(h,0,T0,0,[0,0,-1],[0,1,0]);
 /* foot: a plate with four ears */
 {const q=[[176,-33],[204,-33],[208,-17],[214,-17],[218,-33],[232,-33],[236,-28],[236,28],[232,33],[218,33],[214,17],[208,17],[204,33],[176,33],[171,28],[171,-28]];H.add(plate(rc(q,3),8,hull,1))}
 for(const u of [183.7,221.8])for(const w of [-25.4,25.4])bolt(H,u,w,8,'hbolt');
 /* side outline of post and grip in one piece */
 const out=rc([[79,83],[232,83],[238,78],[238,30],[234,7],[206,7],[203,20],[192,40],[176,50],[166,52],[150,49.5],[134,52],[118,49.5],[102,52],[88,50],[75,55],[73,60],[73,77]],4);
 {const o=plate(out,29,hull,2.2);const p=G(Q,0,0,-14.5);p.add(o);for(const s of [-1,1]){const g=G(Q,0,0,s*14.5);const c=rb(118,9,.5,4.5,k.mat('#17191b',{roughness:.7}),.1);put(g,c,146,67.5,s>0?-.2:-.3);}
  const tp=G(H,146,0,82.6);tp.add(rb(142,20,.9,3,hull2,.3));
  pt('handle',o,{zoom:16,at:[150*S,66*S,14*S],n:[-.2,.5,1]})}
 for(let i=0;i<11;i++){const big=i%2;pt(big?'h38':'h14',hole(H,84+12.7*i,0,83.4,big?4.7:3.3),{zoom:7})}
 {const g=F(h,0,T0+68,-72.9,[1,0,0],[0,1,0]);pt('h14',hole(g,0,0,0,3.3),{zoom:7,n:[0,.1,1]})}
 for(const s of [-1,1]){const g=F(h,s*14.5,T0,-226,[0,0,-s],[0,1,0]);put(g,ring(8.5,5,.8,hull2),0,66,0);put(g,ring(9.5,6,.8,hull2),0,42,0);pt('h14',hole(g,0,66,.7,3.3),{zoom:7});pt('h38',hole(g,0,42,.7,4.7),{zoom:7})}
 {const g=F(h,0,T0+62,-238,[-1,0,0],[0,1,0]);put(g,frame(19,30,.7,5,1.5,hull2),0,4,0);pt('h38',hole(g,0,0,.3,4.7),{zoom:7})}
 /* ---- microphone holder on the front of the handle */
 {const M=G(H,96.7,0,84.5);/* sits over two 1/4 inch holes, 25.4 mm apart */
  const pl=G(M,0,0,0);pl.add(plate(rc([[-21,-10],[21,-10],[21,10],[12,26],[2,44],[-14,44],[-14,26],[-21,10]],4),6.5,hull,1));
  put(pl,plate(rc([[-10,13],[8,13],[-1,29],[-8,29]],2),.2,'#030303',.05),0,0,6.45);
  for(const x of [-12.7,12.7]){const g=bolt(M,x,0,6.5,'mbolt')}
  for(const [x,y] of [[-6.5,38],[-8,32]]){}
  for(const [x,y] of [[-7,37.5],[12.5,14.8]]){const g=G(M,x,y,6.55);g.add(ring(4.3,3.3,.3,nik));put(g,cyl(3.3,.1,'#020202'),0,0,.1);pt('mthru',g,{zoom:5})}
  /* arm down to the holder */
  const r=G(M,-6,42,0);r.rotation.z=0;const ar=rb(17,22,8,2.5,hull,1);put(r,ar,0,8,-3);
  const c=G(M,-6,70,6);/* centre of the holder; the microphone lies along the lens axis */
  const cy=F(c,0,0,0,[0,1,0],[0,0,1]);/* local z = u direction */
  const og=Array.from({length:60},(_,i)=>[18*Math.cos(i/30*PI),18*Math.sin(i/30*PI)]),ig=Array.from({length:60},(_,i)=>[12.5*Math.cos(i/30*PI),12.5*Math.sin(i/30*PI)]);
  const b=holed(og,ig,26,k.mat('#141618',{roughness:.7}),1.5);put(cy,b,0,0,-13);for(let j=0;j<8;j++){const t=j/8*2*PI,q=rb(6,20,2.2,2,rub,.6);const w=G(cy,12.3*Math.cos(t),12.3*Math.sin(t),0);w.add((()=>{const z=new T.Group;put(z,q,0,0,0);z.rotation.set(0,0,0);const n=new T.Vector3(-Math.cos(t),-Math.sin(t),0),y=new T.Vector3(0,0,1),x=new T.Vector3().crossVectors(y,n);z.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,n));return z})())}
  pt('micholder',b,{zoom:7,at:[13*S,10*S,0],n:[-.5,.8,-.6]});
  put(c,rb(24,9,6,2,hull,.8),0,18,-4);put(c,rb(24,36,6,3,hull,.8),0,0,-23.5);
  {const g=G(c,0,-19.5,14);put(g,rb(12,12,10,2,hull,.8),0,0,-10);g.add(cyl(3,5,nik));const n=G(g,0,0,4);n.add(cyl(4.6,9,k.mat('#17191b',{roughness:.5}),{top:4.4}));for(let i=0;i<20;i++){const t=i/10*PI,q=box(.6,.6,8,'#2a2d30');q.rotation.z=t;put(n,q,4.6*Math.cos(t),4.6*Math.sin(t),4.5)}pt('mlock',g,{zoom:5,n:[.2,.2,1]})}
  /* rubber bands left and right */
  for(const s of [-1,1])for(const y of [-1,1]){try{tube(c,[[s*10,y*18,2],[s*15,y*21,-4],[s*14,y*20,-12],[s*10,y*17,-18]],1.3,rub)}catch(e){}}
  {const g=G(c,6,17,-24);try{const q=[[0,-3,0],[0,-3.5,-4],[0,-1,-7.5],[0,2.5,-6.5],[0,3,-3.5],[0,6,-2.5]];tube(g,q,.9,blk)}catch(e){}pt('mclamp',g,{zoom:4.5,at:[0,1*S,-5*S],n:[-.3,1,-.6]})}}
 /* ---- clamp base for the optional viewfinder, at the front of the top plate */
 {const C=G(H,0,0,0);C.add(plate(rc([[38,-33],[76,-33],[76,33],[38,33],[30,22],[30,-22]],5),6,hull,1));put(C,rb(28,24,.3,2,k.mat('#17191b'),.1),58,0,6);pt('cbase',C,{zoom:9,at:[60*S,0,8*S],n:[-.2,.4,1]});
  for(const u of [44,69.4])for(const w of [-25.4,25.4])bolt(C,u,w,6,'cbolt');
  const Cs=F(h,0,T0,0,[0,0,-1],[0,1,0]),ar=G(Cs,0,0,-13);ar.add(plate(rc([[31,1],[50,1],[42,12],[34,31],[20,33],[20,14],[27,10]].reverse(),2),26,hull,2));
  const X=F(h,0,T0+22.5,-20,[1,0,0],[0,1,0]);{const w=G(X,0,0,.5);w.add(cyl(17.5,11,k.mat('#141618',{roughness:.6}),{top:17.3,seg:64}));for(let i=0;i<48;i++){const t=i/24*PI,q=box(1,.9,9.5,'#202326');q.rotation.z=t;put(w,q,17.5*Math.cos(t),17.5*Math.sin(t),5.5)}pt('cscrew',w,{zoom:6,n:[.7,.8,.6]})}
  {const g=G(X,0,0,13);g.add(rb(36,20,3,1.5,k.mat('#8e9395',{metalness:.7,roughness:.45}),.4));put(g,rb(36,23.5,2.6,1,k.mat('#8e9395',{metalness:.7,roughness:.45}),.4),0,0,5.2);put(g,rb(33,18,3,1,k.mat('#7b8083',{metalness:.7,roughness:.45}),.2),0,0,2.6);const c=G(g,0,0,7.8);c.add(frame(16,13,.3,1,.5,'#5d6265'));for(const x of [-13,13])put(c,cyl(1.5,.2,'#2c2f31'),x,8,0);pt('cslider',g,{zoom:6})}}}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
/* parts that are not on the model now are put on for a moment, or their direction would be wrong */
{const off=[];for(const e of Object.values(k.extras))for(const q of [...e.on,...e.off])if(!q.obj.parent&&q.home.isObject3D){q.home.add(q.obj);off.push(q)}
k.scene.updateMatrixWorld(true);const Wn={t14:[.1,1,-.5],t38:[.1,1,-.5],o14:[-.1,1,-.5],sockbr:[-.2,1,-.5],b14:[.2,-1,.6],b38:[.2,-1,.6],feet:[.3,-1,.7],hookl:[1,.8,.3],hookr:[-1,.8,.3],cdial:[1,.35,.4],sdi1:[-1.5,.1,-1],sdi2:[-1.5,.1,-1],sdi3:[-1.5,.1,-1],sdi4:[-1.5,.1,-1],input1:[-1.4,.1,-1],input2:[-1.4,.1,-1],dtap:[-.42,.12,-1],h14:[.2,1,-.5],h38:[.2,1,-.5],adrel:[0,1,-.6]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id]&&!p.o.n)p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}
for(const q of off)q.home.remove(q.obj)}
};
