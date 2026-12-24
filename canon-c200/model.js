/* Canon EOS C200 and EOS C200B: 3D model. All sizes are in mm, measured from the orthographic drawings in the instruction manual (p. 12-16), whose scale follows from the sizes on p. 227: C200 144 x 153 x 179 mm, C200B 144 x 146 x 137 mm. Labels, colours and finish follow product photos (asia.canon and a dealer).
   Scale: 1 unit = 23.8 mm (S = 0.042 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the camera grip.
   Front is +z, up is +y, the side with the POWER switch is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C200_BUILD=(k,mod)=>{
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
const cam=G(k.scene,-25,-30,25);
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* side with the POWER switch: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* side with the camera grip: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 U=F(cam,0,0,0,[-1,0,0],[0,0,1]),        /* top, read from behind: local x = w, y = -u, z = height */
 B=F(cam,0,0,0,[1,0,0],[0,0,1]);         /* underside: local x = x, y = -u, z = -height */
const pt=(id,o,x)=>k.part(id,o,x);
/* grained covering of the grip and the plate around the lens mount */
const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#3a3a3a';g.fillRect(0,0,512,512);let q=7;const rn=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){const x=rn()*512,y=rn()*512,r=6+rn()*9,a=rn()*PI,e=.55+rn()*.45;for(const dx of [-512,0,512])for(const dy of [-512,0,512]){if(x+dx<-20||x+dx>532||y+dy<-20||y+dy>532)continue;g.save();g.translate(x+dx,y+dy);g.rotate(a);g.scale(1,e);const f=g.createRadialGradient(0,0,0,0,0,r);f.addColorStop(0,'#d8d8d8');f.addColorStop(.6,'#b0b0b0');f.addColorStop(.92,'#606060');f.addColorStop(1,'#2a2a2a');g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t})();
const lea=k.mat('#0b0c0d',{roughness:.68,metalness:.05});const leather=lea.clone();leather.bumpMap=grain;leather.bumpScale=.035;leather.side=T.DoubleSide;leather.shadowSide=T.BackSide;
/* texture coordinates from the position: ax names the two axes used, one repeat per `per` mm */
const uvs=(o,f,per=20)=>{const p=o.geometry.attributes.position,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const [s,t]=f(p.getX(i)/S,p.getY(i)/S,p.getZ(i)/S);a[2*i]=s/per;a[2*i+1]=t/per}o.geometry.setAttribute('uv',new T.BufferAttribute(a,2));return o};

const round=(q,n=2)=>{for(let k0=0;k0<n;k0++)q=q.flatMap((a,i)=>{const b=q[(i+1)%q.length];return [[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});return q};
/* polygon with corners of radius r */
const rc=(q,r=1.5,n=4)=>q.flatMap((b,i)=>{const a=q[(i+q.length-1)%q.length],c=q[(i+1)%q.length],to=p=>{const l=Math.hypot(p[0]-b[0],p[1]-b[1]),f=Math.min(r,l*.48)/l;return [b[0]+(p[0]-b[0])*f,b[1]+(p[1]-b[1])*f]},s=to(a),e=to(c);return Array.from({length:n+1},(_,j)=>{const t=j/n;return [0,1].map(k=>(1-t)*(1-t)*s[k]+2*t*(1-t)*b[k]+t*t*e[k])})});
const holed=(o,h,d,m,b=.2)=>{const s=k.shape(o.map(([x,y])=>[x*S,y*S]));for(const q of h?(Array.isArray(h[0][0])?h:[h]):[])s.holes.push(new T.Path(q.map(([x,y])=>new T.Vector2(x*S,y*S))));return k.ext(s,d*S,m,b*S)};
/* find the surface: start point and direction in mm, up = direction of the print. Returns a group that lies on the surface. */
const RC=new T.Raycaster,solid=[];const resolid=()=>{solid.length=0;cam.children.forEach(o=>o.isMesh&&solid.push(o))};resolid();
const snap=(p,d,up=[0,1,0],lift=0)=>{k.scene.updateMatrixWorld(true);const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects(solid,false)[0];if(!h){console.log('no surface',p,d);return G(cam,...p)}
 const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,lift);return F(cam,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
const isB=mod=="c200b";
const S1=[],S0=S1;/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring, with its number */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.3,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.3,btn,{top:r-.35}));if(o.red){const c=ring(r-.35,r-.9,.14,red);put(b,c,0,0,1.28)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.3);if(s){const t=txt(s,o.h||2.7);t.rotation.z=o.rot||0;put(b,t,0,0,1.42)}return g};

/* ================= camera body ================= */
const grn=(()=>{const m=k.mat('#0b0c0d',{roughness:.62,metalness:.06}).clone(),t=grain.clone();t.needsUpdate=true;m.bumpMap=t;m.bumpScale=.018;m.side=T.DoubleSide;m.shadowSide=T.BackSide;return m})();
const XL=[[-64,36],[-63.2,37.5],[-62,39],[-57.5,42],[-43.5,46],[-36,47.6],[-31.5,48.3],[31.3,48.3],[42.8,47.2],[54.2,43.3],[63.7,38.8],[70.7,34.4],[74.2,29.5],[75.4,24]];
const FU=[[-64,19.5],[-63,18.5],[36,18.5],[40,17.5],[46,15.2],[51,13.9],[66,13.7],[70.7,16.5],[74.7,20.6],[75.8,21.5]],RU=[[-64,126.5],[-62.5,128],[49.6,128.3],[50.3,122.8],[73,118.4],[75.8,116.5]];
{const ys=[-63.6,-63,-61,-57.5,-50,-43.5,-37,-31.5,-22,-17.5,-10,0,10,20,31.3,37,42.8,46,49.6,50.3,54.2,58,63.7,67,70.7,72.8,74.2,75.4];
 const rows=ys.map(y=>{const e=y<-63.5||y>75.3?.6:0,b=at(XL,y)-e,f=at(FU,y)+e,r=at(RU,y)-e,k0=y<49.9?1:.3,p=[];
  const fx=Math.min(26,b-6);for(let i=0;i<=8;i++){const x=-fx+2*fx*i/8;p.push([x,y,-f])}
  p.push([b-1,y,-(f+7*(b-fx)/20)],[b,y,-(f+8*(b-fx)/20)],[b,y,-60],[b+(y<40&&y>-60?.4:0),y,-117],[b-1.4*k0,y,-Math.min(121.5,r-1)],[b-3.6*k0,y,-Math.min(126.8,r-.3)],[b-5.5*k0,y,-r]);for(const x of [20,-20])p.push([x,y,-r]);p.push([-b+2,y,-r],[-b,y,-(r-2)],[-b,y,-60],[-b,y,-(f+8*(b-fx)/20)],[-(b-1),y,-(f+7*(b-fx)/20)]);return p});
 /* open where the battery compartment and the CFast slot are */
 const main=loft(rows,blk,{crease:28,open:p=>(-p[2]>126.9&&Math.abs(p[1])<63&&p[1]<=-17.4&&p[1]>=-61.1)});cam.add(main);pt('body',main,{zoom:13,n:[.45,.3,1]})}
/* hump on top with its slanted nose */
{const o=loft([[66,13.2,17,17.5],[68.5,13.9,17,18.2],[74.7,16.3,20.3,21.7],[77,17.2,20.3,21.7],[79.8,18.4,17.5,18.7],[81,18.9,14,15],[82,20,9.5,10]].map(([y,u,f,b])=>{const p=[[-b,y,-(u+4)],[-f,y,-(u+1)]];for(let i=0;i<=8;i++){const x=(-f+2*f*i/8)*.97;p.push([x,y,-(u+.9*(x/f)**2)])}const r=y>81.5?113:114.6;p.push([f,y,-(u+1)],[b,y,-(u+4)],[b,y,-r],[-b,y,-r]);return p}),blk,{crease:27});cam.add(o);pt('body',o)}
/* round collar behind the lens mount */
{const m=G(cam);const c=lathe(m,[[21,57.2],[10.2,57.2],[9.6,56.9],[5.8,50.3],[5.3,49.5]],grn,128);uvs(c,(x,y,z)=>[Math.atan2(y,x)*56,z*1.4+Math.hypot(x,y)],14);pt('body',c);
 const c2=lathe(m,[[5.3,49.5],[4.9,49],[2.7,46],[2.3,45.2],[1.9,44.5],[.7,36.9],[.6,36],[.6,32.5]],bd2,128);pt('body',c2);
 const g=G(m);for(let i=0;i<6;i++){const a=PI/2+i*PI/3,q=G(g,53.7*Math.cos(a),53.7*Math.sin(a),-7.4);q.rotation.set(0,0,a);const r=G(q);r.rotation.y=1.03;r.add(ring(2.2,1.6,.3,bd2));r.add(cyl(1.65,.1,flat('#030303')))}pt('collar',g,{zoom:7,at:[0,54*S,-7*S],n:[0,.6,1]})}
/* lip under the lens and base */
{const lp0=round([[-31.7,92],[-31.7,21.3],[-20.8,13.6],[-17.5,3.5],[-14,1],[-7,.2],[0,0],[7,.2],[14,1],[17.5,3.5],[20.8,13.6],[31.7,21.3],[31.7,92]],1),o=loft([[-64.5,1.2],[-63.6,.3],[-62.5,0],[-57.3,0],[-56,1.5],[-55,5]].map(([y,e])=>lp0.map(([x,u])=>[x*(1-e*.012),y,-(u+(u<40?e:0))])),blk,{crease:32});cam.add(o);pt('body',o)}
/* corner blocks with buttons 10 and 11 */
for(const s of [1,-1]){const sec=(u,r)=>{const p=[];for(let i=0;i<36;i++){const t=i/18*PI;p.push([s*32.5+r*Math.cos(t),-49.9+r*Math.sin(t),-u])}return p},o=loft([[7.6,6.6],[8.2,7.3],[10,7.7],[19,8.1],[22,8.1]].map(q=>sec(...q)),grn,{crease:34});uvs(o,(x,y,z)=>[x+y,z-y],14);cam.add(o);pt('body',o);
 const w=loft([[-60.5,1.5],[-59,0],[-50,0],[-41,2]].map(([y,e])=>[[24.5,13],[40.3-e*.5,13+e],[43.5-e,18],[44.5-e,24],[24.5,24]].map(([x,u])=>[s*x,y,-u])),blk,{crease:32});cam.add(w);pt('body',w)}
/* barrel-shaped walls left and right of the lens */
const BW=(q,x0,m,o)=>{/* q: rows [y, x, front u, rear u] */const g=loft(q.map(([y,x,a,b],i)=>[[x0*Math.sign(x),y,-a],[x-Math.sign(x)*.8,y,-a],[x,y,-(a+1)],[x,y,-(b-1.2)],[x-Math.sign(x)*.8,y,-(b-.3)],[x0*Math.sign(x),y,-b]]),m,{crease:26});cam.add(g);pt('body',g);return g};
const PX=y=>55-5.3*(y/35)**2; /* panel on the POWER side */
const TX=y=>60.8-5.3*(y/31.6)**2; /* tray with the buttons */
{const Y=[-36.3,-35.6,-30,-20,-10,0,10,20,30,34.7,35.4];BW(Y.map((y,i)=>[y,PX(y)-(i==0||i==10?1:0),19,81.6]),45,grn);BW(Y.map((y,i)=>[y,-(57.6-10*(y/36)**2)+(i==0||i==10?.8:0),19,61.8]),45,blk)}
/* turned terminal block, 30 degrees */
const SA=PI/6,cN=Math.cos(SA),sN=Math.sin(SA);const nm=(N,M)=>[N*cN-M*sN,N*sN+M*cN];/* (N, M) in the turned block to (u, w) */
const nl=(L0,ys,m=blk)=>{const cx=L0.reduce((t,q)=>t+q[0],0)/L0.length,cy=L0.reduce((t,q)=>t+q[1],0)/L0.length,o=loft(ys.map(([y,e,f=0])=>L0.map(([N,M])=>{const l=Math.hypot(N-cx,M-cy),r=1-e/l,n=cx+(N-cx)*r,[u,w]=nm(N<cx?Math.max(n,L0[0][0]+f*(N==L0[0][0]?1:0)):n,cy+(M-cy)*r);return [-w,y,-u]})),m,{crease:28});cam.add(o);pt('body',o);return o};
{const top=[[-63.6,1.2,0],[-62.5,.2,0],[30,0,0],[38,0,2],[44,0,5],[48.3,.2,8],[49.7,1.3,10]];
 const o=loft(top.map(([y,e,f])=>[[101.6+f,-19.8],[101.6+f,11],[103.5+f,13.3-e],[137.4-e,13.3-e],[138.3-e,12.5-e],[138.3-e,-19.8]].map(([N,M])=>{const [u,w]=nm(N,M);return [-w,y,-u]})),blk,{crease:28});cam.add(o);pt('body',o);
 const i2=loft([[21.7,1.5],[23,0],[48.3,0],[49.7,1.3]].map(([y,e])=>[[128,-24.4],[141.5-e,-24.4],[142.2-e,-23.5],[142.2-e,8],[141.2-e,9],[128,9]].map(([N,M])=>{const [u,w]=nm(N,M);return [-w,y,-u]})),blk,{crease:28});cam.add(i2);pt('body',i2);
 /* fill between the block and the main body */
 const f=loft([-62.5,49].map(y=>[[40,128],[54,128.2],[58,118],[58,92],[40,92]].map(([w,u])=>[-w,y,-u])),blk,{crease:28});cam.add(f);pt('body',f);
 const g=loft([[-63.6,.8],[-62.8,0],[-17.5,0],[-16.2,1.2]].map(([y,e])=>[[87.8,-6],[87.8,20.5-e],[90.5,23.6-e],[106.5-e,23.6-e],[107.7-e,22.3-e],[107.7-e,-6]].map(([N,M])=>{const [u,w]=nm(N,M);return [-w,y,-u]})),blk,{crease:28});cam.add(g);pt('body',g)}
/* box with the INPUT 1 terminal */
{const o=loft([[49.5,30,59.6,0],[68.5,30,59.6,0],[72.5,33.5,59.6,0],[76,38.5,59.4,.3],[77.9,42.5,58,1.5]].map(([y,a,b,e])=>[[a,95.5+e],[b-1.2,95.5+e],[b,97+e],[b,125.2-e],[b-1.2,126.7-e],[a+3,126.7-e],[a,123-e]].map(([w,u])=>[-w,y,-u])),blk,{crease:28});cam.add(o);pt('body',o);const c=loft([[78,0],[79.3,1.2]].map(([y,e])=>[[46.5+e,97+e],[53-e,97+e],[53-e,111-e],[46.5+e,111-e]].map(([w,u])=>[-w,y,-u])),blk);cam.add(c);pt('body',c)}
/* block with the two holes for the microphone holder, switch panel of INPUT 1 below it */
{const o=loft([[67,1.5],[69,0],[78.6,0],[79.6,.9]].map(([y,e])=>[[30,54.3+e],[44.8-e,54.3+e],[46.2-e,55.8+e],[46.2-e,92.2-e],[44.8-e,93.6-e],[30,93.6-e]].map(([w,u])=>[-w,y,-u])),blk,{crease:28});cam.add(o);pt('body',o);
 const s=loft([[-16.5,0,61.8],[22,0,61.8],[24,0,61.5],[60,0,61.5],[66,0,63],[69.5,1,67.5]].map(([y,e,a])=>[[40,a],[50.5-e,a],[52.2-e,a+1.7],[52.2-e,94.5],[40,94.5]].map(([w,u])=>[-w,y,-u])),blk,{crease:28});cam.add(s);pt('body',s)}
/* housing of the VIDEO terminal */
{const V=G(cam,-39.1,60,0);lathe(V,[[41.2,5.2],[40.5,6.2],[31,11.2],[29,11.7],[20.5,11.7],[20,11.2],[20,0]],blk);const f=loft([[20.5,0],[33,3]].map(([u,e])=>[[-30,48],[-46-e*0,52],[-50+e,60],[-46+e,68],[-39,71.5-e],[-26,72]].map(([x,y])=>[x,y,-u])),blk,{crease:34});cam.add(f);pt('body',f)}
resolid();

/* ================= lens mount ================= */
{const m=G(cam);const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.5,32.9],[.2,32.7],[0,32.4],[0,27],[.3,26.7],[2,26.6]],sil);pt('mount',sr,{zoom:9,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.5,26.6],[1.5,26],[4,25.9],[10,25.5],[12,25],[30,25]],dk);
 for(const [a0,a1] of [[.7,1.78],[2.8,3.65],[5.05,5.85]]){const q=[];for(let i=0;i<=16;i++){const t=a0+(a1-a0)*i/16;q.push([26.6*Math.cos(t),26.6*Math.sin(t)])}for(let i=16;i>=0;i--){const t=a0+(a1-a0)*i/16;q.push([24.8*Math.cos(t),24.8*Math.sin(t)])}put(m,plate(q,1.3,sil,.1),0,0,-2.9)}
 for(const [x,y] of [[24.5,17.2],[-24.5,17.2],[24.5,-17.2],[-24.5,-17.2]])scr(m,x,y,-.05,1.7,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,cyl(1.25,.25,red),0,29.9,0);pt('index',ix,{zoom:5.5});const ew=put(m,rb(2.2,2.2,.25,.3,k.mat('#eef0ef'),0),11.3,27.5,0);ew.rotation.z=-.3;pt('indexs',ew,{zoom:5.5});
 const pin=G(m,29.6,0,0);pin.add(ring(1.6,1,.12,dk));pin.add(cyl(1,1.1,sil,{top:.8}));pt('lockpin',pin,{zoom:5.5});
 const c=G(m);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-122+i*64/20)*PI/180;a.push([24.9*Math.cos(t),24.9*Math.sin(t)]);b.unshift([19*Math.cos(t),19*Math.sin(t)])}put(c,plate([...a,...b],3.2,dk,.1),0,0,-9)}for(const px of [594,611,628,655,673,691,709,726]){const x=(px-659)/7.88,y=-Math.sqrt(22.9**2-x*x);put(c,cyl(.75,1.2,gold,{top:.5}),x,y,-5.8)}pt('contacts',c,{zoom:6,at:[0,-22*S,-5*S],n:[0,.1,1]});
 {const cp=G(m,0,0,.2),cb=new T.Group;cb.add(cyl(33.5,5.5,k.mat('#17181a',{roughness:.7}),{top:32.5,seg:80}));put(cb,ring(29,28,.5,bd2),0,0,5.5);for(let i=0;i<72;i++){const a=i/36*PI,b=box(1,1.2,4.5,blk);b.rotation.z=a;put(cb,b,33.3*Math.cos(a),33.3*Math.sin(a),2.5)}cp.add(cb);pt('bodycap',cb,{zoom:9});k.extra('cap',cp)}
 /* light trap and sensor in the focal plane, 44 mm behind the mount; size from the product page */
 {const oc=(a,b,c)=>[[a-c,b],[a,b-c],[a,-b+c],[a-c,-b],[-a+c,-b],[-a,-b+c],[-a,b-c],[-a+c,b]],w1=k.mat('#0c0d0e',{roughness:.8}),q=holed(oc(26,26,8),oc(18.5,14.3,4.5).reverse(),2,w1,.1);put(m,q,0,0,-16);const q2=holed(oc(18.9,14.7,4.5),oc(15.5,10.2,1.5).reverse(),1,w1,.1);put(m,q2,0,0,-30);const tn=new T.Mesh(new T.BoxGeometry(44*S,36*S,34*S),new T.MeshBasicMaterial({color:0x020203,side:T.BackSide}));put(m,tn,0,0,-28);
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18,emissive:new T.Color('#0a3a44').convertSRGBToLinear()}),g=new T.Group;put(g,frame(31,18.8,.6,2.3,1,k.mat('#0a1512')),0,0,0);const s=box(24.6,13.8,.3,sm);s.material=sm;put(g,s,0,0,.2);put(m,g,0,0,-44);pt('sensor',g,{zoom:7,n:[0,0,1]})}}
/* lens release */
{const mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])],g=G(cam,0,0,-5.5);g.add(plate(mir([[36.7,6.5],[37.5,7.7],[45.3,7.7],[46,6.5]]),1.5,bd2,.3));put(g,plate(mir([[37.4,6],[38.2,7],[41.8,7],[43.5,4.5],[44.3,1.5]]),3.2,btn,.7),0,0,1.3);pt('release',g,{zoom:6,at:[41*S,0,4*S],n:[.5,.1,1]})}
/* front: buttons 10 and 11, front tally lamp, marks, microphone, VIDEO terminal */
{for(const [x,n,id,s] of [[-32.5,10,'b10','PUSH AUTO IRIS'],[32.5,11,'b11','ONE-SHOT AF']]){const g=G(cam,x,-49.9,-8);put(g,cyl(6.5,.6,bd2),0,0,0);g.add(ring(6.5,5.2,1,blk));const r=rnd(g,0,0,.4,4.5,n,{h:3});g.add(r);pt(id,g,{zoom:5});const t=G(cam,x+(x>0?-.2:.3),-59.5,-12.9);t.add(txt(s,1.8))}
 const e=snap([28.9,60.8,40],[0,0,-1],[0,1,0],.1);e.add(rb(7.2,7.2,.2,.8,k.mat('#a80805',{roughness:.45}),.05));put(e,txt('C',4.7),0,0,.24);const e2=snap([28.9,67,40],[0,0,-1],[0,1,0],.15);e2.add(txt('EOS',2.7));
 {const q=snap([35.2,53,40],[0,0,-1],[0,1,0],.05);for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])put(q,cyl(.42,.05,flat('#000'),{seg:14}),x*1.15,y*1.15,0);pt('mic',q,{zoom:4.5})}
 const lm=new T.MeshBasicMaterial({color:'#8d9295',toneMapped:false}),l=F(cam,-26.2,72.2,-18.9,[1,-.12,-.1],[0,.75,-.66]);const r=rb(3.9,5.2,2,1,lm,.4);r.traverse(o=>o.userData.ink=1);l.add(r);pt('lampf',l,{zoom:5,n:[-.1,.4,1]});S1.push(s=>lm.color.set(s.rec&&s.pw!==false&&s.tlf!=='Off'?'#ff3b30':'#8d9295'));
 const v=G(cam,-39.1,60,-20.6);v.add(ring(11.3,8.6,1,blk));put(v,cyl(8.6,.3,'#050506'),0,0,0);put(v,k.tube(7*S,7*S,6*S,5*S,nik),0,0,0);put(v,cyl(6,.6,'#08090a'),0,0,.6);put(v,ring(1.3,.7,.4,k.mat('#33363a')),0,0,1.2);for(let i=0;i<10;i++){const a=i/5*PI;put(v,rb(1,1,.3,.2,gold,0),3.8*Math.cos(a),3.8*Math.sin(a),1.2)}pt('video',v,{zoom:5.5});k.extra('open',v);
 const c=G(cam,-39.1,60,-20.5),cv0=k.mat('#131416',{roughness:.72});put(c,cyl(11.2,5,cv0,{seg:64}),0,0,0);put(c,cyl(11.2,1.9,cv0,{top:9.6,seg:64}),0,0,5);put(c,ring(7.5,7.3,.05,bd2),0,0,6.9);put(c,txt('VIDEO',2),0,0,6.98);pt('video',c,{zoom:6});k.extra('open',c,true)}
resolid();
/* ================= side with the POWER switch ================= */
const LS=(u,y,l=0)=>snap([95,y,-u],[-1,0,0],[0,1,0],l),lp=(s,u,y,h=1.9,l=.12)=>{const g=LS(u,y,l);g.add(txt(s,h));return g};
const on=(u,y,l=0)=>{const x=at(XL,y);return snap([x+20,y+13,-u],[-20,-13,0],[0,1,0],l)};/* point on the sloped shoulder */
const w1=k.mat(ink),inv=(g,s,w,h=1.75)=>{g.add(rb(w,h*1.55,.05,.4,w1,0));const t=txt(s,h,{color:'#141517'}),tw=t.geometry.parameters.width*t.scale.x/S;t.scale.x*=Math.min(1,(w-.3)/tw);put(g,t,0,0,.09)};
{/* curved tray with buttons 1 to 7, and the step in front of it with the ND buttons */
 const Y=[-31.6,-30.8,-26,-20,-13,-6.5,0,6.5,13,20,26,30.8,31.6],o=loft(Y.map((y,i)=>{const e=i==0||i==12?1.6:i==1||i==11?.5:0,x=TX(y)-e*.6,m=PX(y)-1;return [[m,y,-(33.5+e)],[x-1,y,-(33.5+e)],[x,y,-(34.6+e)],[x,y,-43.1],[x-.5,y,-43.7],[x-.5,y,-55.6],[x,y,-56.3],[x,y,-(74-e)],[x-1,y,-(75-e)],[m,y,-(75-e)]]}),grn,{crease:22});cam.add(o);pt('body',o);
 const n=loft([-22,-21.2,-15,-7.2,0,6.2,13,18.2,19].map((y,i)=>{const e=i==0||i==8?1.4:0,x=TX(y)+.9-e*.6,m=PX(y)-1;return [[m,y,-(25+e)],[x-1.2,y,-(25+e)],[x,y,-(26.3+e)],[x,y,-(40.5-e)],[x-1.2,y,-(41.8-e)],[m,y,-(41.8-e)]]}),grn,{crease:22});cam.add(n);pt('body',n);resolid();
 for(const [u,y,id,s,h] of [[49.3,21.6,1,'MAGN.'],[49.3,6.7,2,'PEAKING'],[49.3,-7.7,3,'ZEBRA'],[49.3,-22.6,4,'WFM'],[64.9,17.9,5,'ISO/GAIN'],[64.9,-.5,6,'SHUTTER'],[64.9,-19,7,'DISP']]){const g=LS(u,y,-.1);g.add(rnd(g,0,0,0,4.1,id,{h:3}));pt('b'+id,g,{zoom:5});const t=lp(s,u,y+(u<50?6.9:7.2),1.9);t.children[0].scale.x*=.94}
 for(const [y,s,id] of [[6.2,'+','ndp'],[-7.2,'−','ndm']]){const b=LS(33.2,y,-.1);b.add(ring(5.5,4.1,.8,blk));b.add(cyl(3.9,1.3,btn,{top:3.5}));line(b,[[-1.5,0],[1.5,0]],.5,1.36);if(s=='+')line(b,[[0,-1.5],[0,1.5]],.5,1.36);pt(id,b,{zoom:5})}
 lp('ND FILTER',33.4,14.1,1.85).children[0].scale.x*=.94;
 for(const [u,y] of [[42.6,14.2],[42.6,-15.4],[56.9,-.5]]){const g=LS(u,y,0);g.add(cyl(1.05,.7,bd2,{top:.9}))}
 const t=lp('EXHAUST VENT',78.5,1,1.7);t.children[0].rotation.z=PI/2;t.children[0].material.color.set('#7d8285');scr(LS(77.2,32.3),0,0,-.1,1.5,bd2)}
{/* exhaust fins between the raised panel and the body */
 const g=G(cam),b=box(1.5,69,10.6,flat('#020203'));b.traverse(o=>o.userData.ink=1);put(g,b,48.1,-.5,-86.6);for(let i=0;i<17;i++){const y=32-i*4.08,x=PX(Math.max(-36,Math.min(35,y)));g.add(loft([[y-.85],[y+.85]].map(([q])=>[[47.5,q,-81],[x-.8,q,-81],[x-1.2,q,-88.5],[x-2.8,q,-91.3],[47.5,q,-91.8]]),blk,{crease:26}))}
 /* frame round the sunken field */
 {const f=k.mat('#0c0d0e',{roughness:.6}),q=round([[19,38.5],[94.6,38.5],[94.6,-39.3],[19,-39.3]],1);const L0=rc([[92.8,38.5],[94.6,38.5],[94.6,-39.3],[92.8,-39.3]],.3);put(L,plate(L0.reverse(),.7,f,.25),0,0,48.1);for(const y of [38.5,-39.3]){const e=plate(rc([[24,y-.8],[93,y-.8],[93,y+.8],[24,y+.8]],.3),.7,f,.25);put(L,e,0,0,y>0?47.7:46.5)}}
 pt('exhaust',g,{zoom:6,n:[1,.05,-.2],at:[52*S,-.5*S,-87*S]})}
/* ---- CFast card compartment ---- */
{const door=()=>{const g=new T.Group,us=[99.3,99.8,121.6,123,123.6],m=k.mat('#0d0e0f',{roughness:.55});const ys=[-20.4,-19.8,-10,10,30,40,40.6];
  g.add(loft(ys.map((y,i)=>{const x=at(XL,y)+.75-((i==0||i==6)?.4:0);return [[x-1.7,y,-us[0]],[x-.4,y,-us[0]],[x,y,-us[1]],[x,y,-us[2]],[x-.5,y,-us[3]],[x-1.2,y,-us[4]],[x-2.3,y,-us[4]]]}),m,{crease:26}));
  g.add(loft([20.7,21.3,31.9,32.5].map((y,i)=>{const x=at(XL,y)+.75,e=i%3?0:.5;return [[x-.4,y,-(106.8+e)],[x+.35,y,-(106.8+e)],[x+.35,y,-(115.8-e)],[x-.4,y,-(115.8-e)]]}),blk,{crease:22}));
  g.add(loft([21.7,31.5].map(y=>{const x=at(XL,y)+.75;return [[x-.4,y,-107.8],[x+.42,y,-107.8],[x+.42,y,-114.8],[x-.4,y,-114.8]]}),k.mat('#0a1416',{roughness:.1,metalness:.35}),{crease:22}));return g};
 const c=G(cam),d1=door();c.add(d1);pt('cfdoor',d1,{zoom:7,at:[49*S,10*S,-111*S],n:[1,.05,-.1]});k.extra('cards',d1,true);
 const o=G(cam,48.3,0,-99.5),t=G(o),d2=door();put(t,d2,-48.3,0,99.5);t.rotation.y=-1.9;pt('cfdoor',d2);k.extra('cards',o);
 /* inside, after the pictures on p. 48; the depth is judged by eye */
 const I=G(L,0,0,48.45);k.extra('cards',I);I.add(plate(rc([[100,-19.8],[123,-19.8],[123,38.8],[100,38.8]].reverse(),.5),.25,pn,.03));const s=G(I,115.2,11,.3);s.add(rb(6.6,49,.7,.8,k.mat('#1c1d20'),.2));put(s,rb(4.2,44.5,.1,.4,'#000',0),0,0,.7);for(let i=0;i<20;i++)if(i!=7)put(s,box(.8,.75,.06,gold),.8,-18+i*1.9,.82);pt('cfslot',s,{zoom:6});
 const r=G(I,108.5,-13.5,.3);r.add(rb(5,8,.6,.8,k.mat('#26282b'),.15));put(r,rb(3.6,5.5,3.5,.6,btn,.4),0,-.5,.4);pt('cfrel',r,{zoom:5})}
{/* switch of the cover, CFast lamp */
 const g=LS(112.3,-28.8,-.2);g.add(plate(rc([[-6.5,-4.7],[-6.5,4.7],[7,4.7],[8,3.5],[8,-4.7]],1),.6,blk,.2));const kn=G(g,-.8,.2,.4);kn.add(rb(9.2,6.8,.9,.8,btn,.25));for(let i=0;i<4;i++)put(kn,box(8,.5,.5,blk),0,2.7-i*1.05,.95);put(kn,plate([[-1.3,-1],[1.3,-1],[0,-2.6]].reverse(),.05,w1,0),0,0,.92);pt('doorsw',g,{zoom:5});
 lp('CFast',101.5,-25.1,1.9);const l=LS(102.4,-28.7,0);l.add(ring(1.4,1.05,.3,blk));const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),d=cyl(1.05,.25,m);d.traverse(q=>q.userData.ink=1);l.add(d);pt('cflamp',l,{zoom:4.8});S1.push(s=>m.color.set(s.pw!==false&&s.led!=='Off'&&s.cf?(s.rec&&s.raw?'#ff3b30':'#2fd05a'):'#6b7073'));
 lp('EOS',100.9,-37,2.7);lp('C200',101,-41,2.7);const c=LS(110.8,-39,.1);c.add(rb(7.2,7.2,.15,.7,k.mat('#a80805',{roughness:.45}),.04));put(c,txt('C',4.7),0,0,.2)}
/* ---- lower edge ---- */
{/* control dial: turns about an axis along the camera */
 const g=G(cam,41.6,-49.3,0),w=G(g,0,0,-33.7);lathe(g,[[25,0],[25,8.3],[26,9],[28.9,9]],blk,64);lathe(g,[[34,9],[42,9],[43.5,8],[43.5,0]],blk,64);w.add(cyl(9.5,4.5,btn,{seg:64}));for(let i=0;i<48;i++){const a=i/24*PI,b=box(1,.6,4.5,bd2);b.rotation.z=a;put(w,b,9.5*Math.cos(a),9.5*Math.sin(a),2.25)}S1.push(s=>w.rotation.z=-(s.cd||0)*.18);pt('cdial',g,{zoom:5.5,n:[1,.05,.15],at:[9*S,0,-31*S]})}
{const r=LS(53.4,-50.5,-.6);r.add(cyl(8.4,1.1,blk,{top:8,seg:64}));{const q=[];for(let i=0;i<=16;i++){const a=(-145+i*110/16)*PI/180;q.push([8.3*Math.cos(a),8.3*Math.sin(a)])}for(let i=16;i>=0;i--){const a=(-145+i*110/16)*PI/180;q.push([6.3*Math.cos(a),6.3*Math.sin(a)])}r.add(plate(q,2.2,blk,.4))}r.add(ring(6.4,5.6,1.5,bd2));r.add(cyl(5.5,2.7,red,{top:5}));pt('rec',r,{zoom:5});lp('REC',62.8,-42.5,2);
 const f=LS(87.85,-50.5,-.2);f.add(plate(rc([[-14,-6.3],[14,-6.3],[14,3.5],[12.5,5.2],[-12.5,5.2],[-14,3.5]],2.5),.7,blk,.25));const z=.5;for(const [x,id,o] of [[-7.45,'wb',0],[7.45,'wbset',1]]){const b=G(f,x,0,z);b.add(ring(5.1,4.1,.6,blk));b.add(cyl(3.9,1.3,btn,{top:3.5}));if(o)put(b,ring(1.1,.8,.05,w1),0,0,1.3);pt(id,b,{zoom:5})}
 lp('WB',70.6,-52.4,1.95);const p=LS(71.7,-57.5,.12);p.add(plate([[-2.4,.9],[-.8,0],[-2.4,-.9]].reverse(),.03,w1,0));line(p,[[-.3,-.8],[.4,.9]],.24,.03);for(const q of [1.2,2.1])line(p,[[q,-.8],[q,.8]],.42,.03);
 const i=LS(106.3,-52.4,.12);i.add(plate([[-.9,1.7],[.9,1.7],[.9,.2],[-.9,.2]].reverse(),.03,w1,0));for(const s of [1,-1])i.add(plate([[s*2-1,-1.3],[s*2+1,-1.3],[s*2,.2]],.03,w1,0));line(i,[[-2.6,-1.5],[2.6,-1.5]],.25,.03);const q=LS(103.5,-57.5,.12);q.add(txt('INDEX/',1.7));put(q,box(1.6,1.5,.03,w1),5.3,0,0);scr(LS(69.5,-47.8),0,0,-.1,1.5,bd2);scr(LS(112.5,-56.5),0,0,-.1,1.5,bd2)}
/* ---- shoulder ---- */
{const h=on(43.9,65.5,-1);h.add(cyl(3.2,8.5,btn));put(h,cyl(5.2,3,btn,{top:4.9}),0,0,7);put(h,cyl(2.5,.3,bd2),0,0,9.9);pt('hook',h,{zoom:5.5,at:[0,0,8*S]});const f=on(44,55.8,.12);f.add(ring(1.25,.95,.03,w1));line(f,[[0,-2.3],[0,2.3]],.32);pt('focal',f,{zoom:4.5});
 {const b=on(44,42.4,.12);line(b,[[-2.9,1.9],[2.9,1.9],[2.9,-1.9],[-2.9,-1.9],[-2.9,1.9]],.3,.02);b.add(txt('4K',2.8))}scr(on(35,52.5,-.1),0,0,0,1.5,bd2);
 /* POWER switch */
 const g=on(79.9,59,-.6);put(g,cyl(9,1.2,blk,{top:8.7,seg:64}),0,0,0);const w=G(g,0,0,1);w.add(cyl(8.2,1.8,btn,{top:7.7,seg:64}));put(w,plate(rc([[-7.9,2.3],[7.9,2.3],[7.9,-2.3],[-7.9,-2.3]].reverse(),1.3),4.2,btn,.7),0,0,1.2);put(w,box(2.6,.8,.1,w1),-5.2,.3,5.35);for(let i=0;i<4;i++)for(let j=0;j<3;j++)put(w,box(.7,.7,.25,blk),.8+i*1.2,1.2-j*1.1,5.3);
 S1.push(s=>w.rotation.z=s.lock?-1.25:s.pw===false?0:s.md=='media'?.72:-.72);pt('power',g,{zoom:5.5});
 for(const [a0,a1] of [[-100,38]]){const q=[];for(let i=0;i<=24;i++){const a=(a0+i*(a1-a0)/24)*PI/180;q.push([12*Math.cos(a),12*Math.sin(a)])}for(let i=24;i>=0;i--){const a=(a0+i*(a1-a0)/24)*PI/180;q.push([10*Math.cos(a),10*Math.sin(a)])}g.add(plate(q,1.7,blk,.6))}
 inv(on(67.5,69.3,.12),'POWER',9.8);on(66.3,65,.12).add(txt('CAMERA',1.8));on(67,58.6,.12).add(txt('OFF',1.8));on(67.1,52.3,.12).add(txt('MEDIA',1.8));for(const [u,y] of [[72.2,64.9],[70.7,58.6],[72.2,52.4],[80,68.8]])dot(on(u,y,.1),0,0,.4);
 const l=on(82.9,68.7,.12);l.add(rb(2.4,1.9,.05,.2,w1,0));line(l,[[-.75,.9],[-.75,2.1],[.75,2.1],[.75,.9]],.32);{const a=on(75.7,67.6,.1);line(a,[[-2.4,-1.6],[-1.4,-.4],[.3,.7],[2.6,1.2]],.28)}}
/* strap mounts, one on each side */
for(const [x,id] of [[30.3,'strapl'],[-29.2,'strapr']]){const g=G(cam,x,75.9,-101.9);g.rotation.y=PI/2;put(g,frame(16.8,7.6,2.6,2,1.5,k.mat('#17191b',{metalness:.35,roughness:.45})),0,0,-1.3);pt(id,g,{zoom:5.5,n:[x>0?.4:-.4,.3,1]})}
/* rear tally lamp, wraps round the corner */
{const lm=new T.MeshBasicMaterial({color:'#8d9295',toneMapped:false}),o=loft([[56.3,.3],[57,0],[60,0],[60.7,.3]].map(([y,e])=>{const b=at(XL,y)+.35-e*.5,r=at(RU,y)+.35-e*.5;return [[b-2,y,-115.5],[b,y,-115.5],[b,y,-117],[b-.45,y,-(r-.95)],[b-1.1,y,-(r-.2)],[b-1.7,y,-r],[36,y,-r],[36,y,-(r-2)]]}),lm,{crease:20});o.traverse(q=>q.userData.ink=1);cam.add(o);const lg=G(cam);lg.attach(o);pt('lampr',lg,{zoom:5,at:[41.5*S,58.5*S,-119*S],n:[.8,.15,-.7]});S1.push(s=>lm.color.set(s.pw!==false&&s.rec&&s.tlr!=='Off'?'#ff3b30':'#8d9295'))}
resolid();
/* ================= rear ================= */
const cv=k.mat('#08090a',{roughness:.6}),cvm=k.mat('#17181a',{roughness:.72});
const ES=(w,y,l=0)=>snap([-w,y,-170],[0,0,1],[0,1,0],l),ep=(s,w,y,h=1.9,l=.12)=>{const g=ES(w,y,l);g.add(txt(s,h));return g};
const jring=(g,r)=>{const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.8,-.5],[.8,-.5],[0,.8]],.05,m,0);t.rotation.z=a-PI/2;put(g,t,r*Math.cos(a),r*Math.sin(a),.45)}};
{const top=(id,w,y,f)=>{const g=ES(w,y,-.05);f(g);pt(id,g,{zoom:5})};
 top('b8',-34.8,39.6,g=>g.add(rnd(g,0,0,0,3.9,8,{h:3})));ep('FUNC',-34.8,47,1.9);
 top('joy',-34.8,24.6,g=>{g.add(ring(7.5,6.8,.8,blk));g.add(cyl(6.8,.4,bd2));jring(g,5.4);g.add(cyl(4,1.6,btn,{top:3.7}));g.add(ring(3.7,2.3,2.2,btn));put(g,cyl(2.3,.1,'#1d1f22'),0,0,1.7);put(g,cyl(.6,.1,k.mat('#8b9092')),0,0,1.82)});
 top('cancel',-34.8,8.2,g=>g.add(rnd(g,0,0,0,3.9,'')));ep('CANCEL',-34.8,15.4,1.9);top('menu',-34.8,-6.2,g=>g.add(rnd(g,0,0,0,3.9,'')));ep('MENU',-34.8,1.2,1.9)}
/* ---- sound controls under their clear cover ---- */
{const Z=at(RU,20)+.02,P=G(E,0,0,Z);P.add(plate(rc([[-26.5,42],[-10.5,42],[-10.5,40],[9,40],[9,-9.5],[-10.5,-9.5],[-10.5,-11.5],[-26.5,-11.5]].reverse(),.8),.25,pn,.03));const z=.38;
 {const g=G(P,-7.6,32.9,.2);g.add(rnd(g,0,0,0,3.9,9,{h:2.9}));pt('b9',g,{zoom:5});const t=G(P,-18.8,32.9,z);t.add(txt('AUDIO\nSTATUS',1.75))}
 for(const [i,y] of [[0,17.3],[1,.25]]){const g=G(P,-7.6,y,.2),w=G(g);g.add(ring(7.4,6.8,.4,blk));w.add(cyl(6.5,1.6,btn));for(let j=0;j<40;j++){const a=j/20*PI,b=box(.5,.55,1.5,bd2);b.rotation.z=a;put(w,b,6.5*Math.cos(a),6.5*Math.sin(a),.8)}for(let j=0;j<=10;j++){const a=(-45+j*27)*PI/180;if(j%5==0){const t=txt(String(j),1.8);t.rotation.z=a-PI/2;put(w,t,4.5*Math.cos(a),4.5*Math.sin(a),1.72)}else line(w,[[4.1*Math.cos(a),4.1*Math.sin(a)],[5.3*Math.cos(a),5.3*Math.sin(a)]],.3,1.7)}put(w,cyl(1.5,.25,blk),0,0,1.6);pt('ch'+(i+1),g,{zoom:5});const c=G(P,-1.7,y+8.6,z);c.add(txt('CH'+(i+1),1.5));line(P,[[-7.6,y+7.8],[-7.6,y+8.8]],.5,z);
  const s=G(P,-20.3,y+.300,.2);s.add(rb(5,6.2,.2,1.2,dk,.03));const kn=G(s);put(kn,rb(4.3,3.2,1.1,.8,btn,.25),0,0,.1);put(kn,box(2.6,.5,.1,w1),0,0,1.25);slide('ch'+(i+1)+'am',s,kn,[[0,1.3],[0,-1.3]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:5});for(const [q,d] of [['A',5.3],['M',-5.3]]){const t=G(P,-20.3,y+.300+d,z);t.add(txt(q,1.6))}line(P,[[-23.2,y+5.6],[-24.2,y+5.6],[-24.2,y-5],[-23.2,y-5]],.2,z)}
 const cm=new T.MeshStandardMaterial({color:new T.Color('#3a4044').convertSRGBToLinear(),transparent:true,opacity:.2,roughness:.1,metalness:.1,side:T.DoubleSide,depthWrite:false}),mk=()=>{const g=new T.Group,p=plate(rc([[0,-.4],[34.5,-.4],[34.5,-49],[0,-49]].reverse(),.8),.7,cm,.1);p.traverse(o=>{if(o.isMesh)o.castShadow=false});put(g,p,0,0,2.9);for(const [w,h,x,y] of [[34.5,.6,17.25,-.7],[34.5,.6,17.25,-48.7],[.6,48,34.2,-24.7]]){const b=box(w,h,3,cm);b.castShadow=false;put(g,b,x,y,1.5)}for(const y of [2,-51])put(g,plate(rc([[1.2,y-1.8],[16,y-1.8],[16,y+1.8],[1.2,y+1.8]],1),3.4,blk,.4),0,0,0);for(const y of [-8.5,-41])put(g,box(3.6,6.5,3.2,cm),32.5,y,1.6);const e=new T.Group;line(e,[[0,-.4],[34.5,-.4],[34.5,-49],[0,-49],[0,-.4]],.35,3.65,'#26292c');line(e,[[30.5,-.4],[30.5,-49]],.3,3.65,'#26292c');g.add(e);return g};
 const c=G(E,-26.2,39.8,Z+.2),a=mk();c.add(a);pt('audiocover',a,{zoom:6,at:[17*S,-24*S,3*S]});k.extra('audio',a,true);const o=G(E,8.5,39.8,Z+.6),b=mk(),f=new T.Group;put(f,b,-34.5,0,0);f.rotation.y=1.75;o.add(f);pt('audiocover',f,{zoom:7});k.extra('audio',f)}
/* ---- SD card slots ---- */
{ep('SD CARD',27.7,40.2,1.9);const b=ES(27.7,37,.12);line(b,[[-10,-1.3],[-10,.4],[10,.4],[10,-1.3]],.25,.02);const ic=ES(27.7,17.5,.12);line(ic,[[-1.3,-1.8],[1.7,-1.8],[1.7,1.2],[-1.3,1.2],[-1.3,-1.8]],.28,.02);line(ic,[[-2.3,2.1],[.7,2.1],[.7,2.9]],.28,.02);
 for(const [w,s,id] of [[17.8,'A','a'],[37.6,'B','b']]){const f=ES(w,16.5,0);f.add(rb(14.7,37,.5,1.3,blk,.2));put(f,rb(12,34,.1,.8,bd2,.02),0,0,.5);
  const d=()=>{const g=new T.Group;g.add(rb(11.7,33.5,1,.7,k.mat('#0d0e0f',{roughness:.55}),.25));put(g,rb(11.2,13,.1,.4,k.mat('#17181b',{roughness:.35}),.02),0,10,1);put(g,rb(5.6,12.5,.12,.5,k.mat('#040405'),.02),0,-6.5,1);put(g,rb(3.2,9.5,.05,.4,k.mat('#17181b'),0),0,-6.3,1.12);put(g,rb(10.2,3,1.3,.6,btn,.3),0,-14.8,.9);return g};
  const c=G(f,0,0,.45),d1=d();c.add(d1);pt('sddoor'+id,d1,{zoom:5.5});k.extra('cards',d1,true);const o=G(f,0,0,.45);put(o,rb(10.2,3,1.3,.6,btn,.3),0,14.2,.4);put(o,rb(11,4,.8,.6,k.mat('#0d0e0f',{roughness:.55}),.2),0,15,0);k.extra('cards',o);pt('sddoor'+id,o,{zoom:5.5});const q=G(f,0,-1.8,.55);k.extra('cards',q);q.add(rb(5,27,.7,.6,k.mat('#26282b'),.15));put(q,rb(3,24.8,.1,.3,'#000',0),0,0,.7);for(let i=0;i<9;i++)put(q,box(.5,1.3,.08,gold),-.900,-10+i*2.5,.820);pt('sdslot'+id,q,{zoom:5.5});
  const l=ES(w,-8.2,0);l.add(ring(2,1.4,.4,blk));const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),dd=cyl(1.35,.35,m);dd.traverse(q=>q.userData.ink=1);l.add(dd);pt('sdlamp'+id,l,{zoom:4.8});S1.push(v=>{const on=v.pw!==false&&v.leds!=='Off'&&(v.sds||[])[s=='A'?0:1];m.color.set(on?(v.rec&&!v.raw?'#ff3b30':'#2fd05a'):'#6b7073')});const n=ES(w,-3.7,.12);n.add(rb(2.5,2.5,.04,.4,w1,0));put(n,txt(s,1.7,{color:'#141517'}),0,0,.07)}
 const g=ES(27.7,-8,-.05);g.add(rnd(g,0,0,0,3.8,''));pt('slotsel',g,{zoom:5});ep('SLOT SELECT',27.7,-15.3,1.9)}
/* ---- battery compartment; its depth follows from the length of the battery ---- */
{const g=G(cam),hole=[[-34.5,-17.3],[42.5,-17.3],[42.5,-61.3],[-34.5,-61.3]],bz=holed([[-46.3,-16.9],[46.5,-16.9],[46.5,-61.5],[-46.3,-61.5]],hole,1.6,blk,.2);{const q=F(g,0,0,-126.6,[-1,0,0],[0,1,0]);q.add(bz)}
 const U0=83,bx=(w,h,d,x,y,u)=>put(g,box(w,h,d,cv),x,y,-u);bx(77,44,1,-4,-39.3,U0-.5);bx(79,1,45,-4,-16.8,105);bx(79,1,45,-4,-61.8,105);bx(1,45,45,35,-39.3,105);bx(1,45,45,-43,-39.3,105);
 const bc=G(E,0,0,U0);for(const y of [-24,-28.2,-48.3,-52.5]){put(bc,rb(7,3.4,.5,1.7,dk,0),-23,y,0);for(const x of [-24.8,-21.2])put(bc,ring(1.2,.6,.8,k.mat('#c9cdca')),x,y,0)}for(const y of [-33.3,-38.7])put(bc,box(5.8,2.6,5,nik),-31.4,y,2.5);put(bc,box(16.5,2.6,24,cv),-26,-44.3,12);put(bc,rb(13.5,12.5,.8,.4,k.mat('#15171a'),.1),22.5,-38.8,0);for(const [x,y,w] of [[-3,-22,29],[27,-22,20],[-3,-56.5,29],[27,-56.5,20]])put(bc,box(w,.6,.8,cv),x,y,.4);pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[0,-39*S,2*S]});
 /* battery BP-A30, 41.5 x 45.1 x 69.7 mm */
 const b=G(E,1.3,-39.3,U0+.1);put(b,rb(69.7,41.5,45,2.5,k.mat('#17181a',{roughness:.55}),.6),0,0,0);const fc=G(b,0,0,45.05),gy=k.mat('#8d9295');put(fc,rb(52,29,.08,.8,k.mat('#202225',{roughness:.7}),.01),-4.5,-2,0);put(fc,rb(52,8,.12,.8,k.mat('#d9dcdb'),.01),-4.5,-12.3,.02);put(fc,txt('BP-A30',3.6,{color:'#17181a'}),-19,-12.3,.2);put(fc,plate([[1.3,1.8],[-1.3,0],[1.3,-1.8]].reverse(),.04,w1,0),-25.5,1,.12);{const t=txt('0',2),q=txt('100%',2);put(fc,t,-18,1,.13);put(fc,q,3.5,1,.13)}for(let i=0;i<4;i++)put(fc,cyl(.75,.08,gy),-14+i*4,1,.1);put(fc,ring(5,4.6,.1,w1),13.3,.8,.08);put(fc,txt('CHECK',1.35),13.3,7.3,.13);put(fc,rb(7,15.5,.1,2,'#050506',0),28.3,1,.02);pt('battery',b,{zoom:8,n:[0,.1,1],at:[0,0,45*S]});k.extra('batt',b,true)}
/* battery release and the recess below it */
{put(E,txt('BATTERY\nRELEASE',1.4),46.8,-13.8,128.15);const r=G(E,47.1,-28.2,128);put(r,frame(8.3,12.6,.7,.9,2,blk),0,0,0);put(r,rb(6,9.9,1.7,1.8,btn,.4),0,0,0);pt('battrel',r,{zoom:5.5});const q=G(E,47,-45.5,128);q.add(rb(6.8,16.5,.2,1.5,flat('#020203'),0));for(const [x,y] of [[47.5,-58.5]])scr(E,x,y,127.95,1.6,bd2)}
/* vents left of the viewfinder */
for(let i=0;i<4;i++){const g=ES(-27.3,63-i*3.3,.02);const h=rb(6.3,1.7,.08,.6,flat('#010101'),0);h.traverse(o=>o.userData.ink=1);g.add(h);pt('vents',g,{zoom:5})}
/* plate on the rear of the C200B; bracket of the viewfinder on the C200 */
if(isB){const o=loft([[49.9,123.5],[50.5,124],[53,123.6],[70,120.2],[72.5,119.2],[73.5,118]].map(([y,u],i)=>{const e=i==0||i==5?1.5:0,b=(y<53||y>72)?20.5-(i==0||i==5?1.5:0):21.7;return [[-b,y,-(u-3)],[-b,y,-(u-.4)],[-b+.7,y,-u],[b-.7,y,-u],[b,y,-(u-.4)],[b,y,-(u-3)]]}),blk,{crease:22});cam.add(o);pt('rearplate',o,{zoom:7,at:[0,62*S,-122*S],n:[0,.2,-1]});resolid();for(const [w,y] of [[-17.5,69.5],[17,69.5],[-18,54.2],[17.8,54.2]])scr(ES(w,y),0,0,-.1,1.9,k.mat('#26282c'))}
resolid();
/* ================= terminals on the turned block ================= */
const TF=F(cam,0,0,0,[-cN,0,sN],[0,1,0]),/* rear face: local x = M, z = N */
 SF=F(cam,0,0,0,[sN,0,cN],[0,1,0]);/* its side: local x = -N, z = M */
const cap=(id,g,o)=>{pt(id,g,{zoom:6,...o});k.extra('open',g,true)},opn=(id,g,z=5.5)=>{pt(id,g,{zoom:z});k.extra('open',g)};
/* XLR input, seen from its front: used for INPUT 1 and INPUT 2 */
const xlr=(id,b)=>{b.add(ring(10.9,9.6,1.2,nik));{const u=G(b,13.6,0,0);u.add(plate(round([[-4,-1.7],[-1.6,-1.7],[-1.6,-4.8],[3.5,-4.8],[3.5,4.8],[-1.6,4.8],[-1.6,1.7],[-4,1.7]],1),3,k.mat('#c4c8ca',{metalness:.6,roughness:.4}),.4));const t=txt('PUSH',1.7,{color:'#5d6163'});t.rotation.z=-PI/2;put(u,t,.9,0,3.08)}for(const [x,q] of [[10.7,9.7],[-10.7,-9]])scr(b,x,q,0,1.6,bd2);pt(id,b);
 const c=G(b);put(c,cyl(10.6,3.8,cvm,{top:10.2,seg:64}),0,0,.4);put(c,box(8,5,1.2,cvm),0,-11,.8);cap(id,c);
 const g=G(b);g.add(k.tube(9.6*S,9.6*S,8.2*S,2*S,met));g.add(cyl(8.2,.6,'#0a0b0c'));put(g,rb(8,2,.8,.4,cvm,.1),0,-11,0);for(const [x,q] of [[0,3.9],[0,-3.9],[-4,0]]){put(g,ring(1.5,1,.5,k.mat('#1a1c1f')),x,q,.6);put(g,cyl(1,.1,'#000'),x,q,.62)}opn(id,g)};
{const a=G(R,-110,63,59.5);xlr('input1',a);const t=G(R,-120.5,75,59.75);t.add(txt('INPUT 1',1.8));const b=G(TF,-7.7,36,142.15);xlr('input2',b);const u=G(TF,-18.3,47.3,142.25);u.add(txt('INPUT 2',1.7))}
{/* rubber covers: flat front, wrapped round the side of the block, with a small lug each */
 const C=(id,y0,y1,f)=>{const g=G(TF),a=y0+.25,b=y1-.25,q=rc([[-19.8,a],[9,a],[9,b],[-19.8,b]],1.2);put(g,plate(q,6.7,cvm,.9),0,0,138.3);const l=G(g,10,(a+b)/2,139.6);put(l,rb(2.2,Math.min(8,(b-a)*.5),3.4,.6,cvm,.3),0,0,0);f(G(g,0,0,145.08));cap(id,g,{at:[-5*S,(a+b)/2*S,146*S],n:[0,0,1]})};
 C('sdi',5,20.4,g=>{const c=G(g,-5.6,10.6,0);c.add(cyl(7.6,3.3,cvm,{top:7,seg:48}));put(c,cyl(6,5.3,cvm,{top:4.8,seg:48}),0,0,2.7);put(c,txt('SDI',2),0,0,8.08)});
 const hp=g=>{const a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.9*Math.cos(t),2.3*Math.sin(t)])}line(g,a,.38,.02);for(const s of [1,-1])put(g,rb(1,2.3,.03,.3,w1,0),s*1.7,-1,0)},usb=g=>{line(g,[[-3,0],[2.7,0]],.32,.02);dot(g,-3,0,.65,.03);g.add(plate([[2.5,.8],[4,0],[2.5,-.8]].reverse(),.03,w1,0));line(g,[[-1.7,0],[-.5,1.3],[.8,1.3]],.28,.02);dot(g,1.1,1.3,.5,.03);line(g,[[-.6,0],[.6,-1.3],[1.6,-1.3]],.28,.02);put(g,box(.9,.9,.03,w1),2,-1.3,.02)},net=g=>{for(const [x,y] of [[0,1.9],[-2,-1.9],[2,-1.9]])line(g,[[x-1.2,y-.9],[x+1.2,y-.9],[x+1.2,y+.9],[x-1.2,y+.9],[x-1.2,y-.9]],.3,.02);line(g,[[0,1],[0,0]],.3,.02);line(g,[[-3.3,0],[3.3,0]],.3,.02);for(const s of [2,-2])line(g,[[s,0],[s,-1]],.3,.02)};
 C('phones',-16,0,g=>{hp(G(g,-9,-8,0));usb(G(g,-.500,-8,0))});C('lan',-41.5,-16.5,g=>net(G(g,-5.5,-29,0)));C('dcin',-63.3,-42,g=>{const t=G(g,-5.5,-52.5,.02);t.add(txt('DC IN\n16.7V',1.75))});
 /* without the covers, after the picture on p. 15 */
 const P=G(TF,0,0,138.35);{const p=plate(rc([[-19.5,-63],[8.5,-63],[8.5,20],[-19.5,20]],1.5),.2,pn,.03);P.add(p);k.extra('open',p);pt('body',p)}const Q=G(P,0,0,.24);k.extra('open',Q);for(const y of [.2,-16.2,-41.9])put(Q,rb(24.7,1.1,.12,.5,'#000',0),-5.6,y,0);for(const y of [2.9,-13.2,-39.3,-45])put(Q,cyl(1.2,.1,'#000'),-16.7,y,0);
 const T1=(s,x,y,h=1.7)=>put(Q,txt(s,h),x,y,.03);T1('SDI',-15.7,10);hp(G(Q,-16.5,-3.7,0));usb(G(Q,2,-13,0));net(G(Q,-14.2,-21.5,0));T1('DC IN',-14.3,-60);
 const J=(x,y)=>G(Q,x,y,0);
 {const g=J(-5.6,10);g.add(ring(6.8,6.5,.1,k.mat('#33363a')));g.add(ring(5.8,4.9,1.2,nik));g.add(k.tube(4.85*S,4.85*S,3.9*S,9*S,met));for(const s of [1,-1]){const b=cyl(1,1.6,met);b.rotation.y=s*PI/2;put(g,b,s*4.6,0,6)}g.add(cyl(3.9,.8,k.mat('#d8d6cf')));g.add(cyl(1.9,6,k.mat('#d8d6cf')));put(g,cyl(.6,.3,gold),0,0,6);opn('sdi',g)}
 {const g=J(-10.5,-7.3);g.add(ring(4.4,3.2,1.3,nik));for(let i=0;i<24;i++){const a=i/12*PI,b=box(.5,.6,1.2,nik);b.rotation.z=a;put(g,b,4.4*Math.cos(a),4.4*Math.sin(a),.6)}g.add(ring(3.2,1.8,1,k.mat('#1c1d20')));g.add(cyl(1.8,.3,'#000'));opn('phones',g)}
 {const g=J(.700,-7.4),q=[[-2.1,3.3],[-1.3,4],[1.9,4],[1.9,-4],[-1.3,-4],[-2.1,-3.3]].reverse();g.add(plate(q,.8,nik,.1));put(g,plate(q.map(([x,y])=>[x*.76,y*.86]),.1,'#000',0),0,0,.82);put(g,box(.6,5,.4,dk),.4,0,1);for(let i=0;i<5;i++)put(g,box(.9,.35,.1,gold),.9,-2+i,.95);opn('usb',g)}
 {const g=J(-1,-18.8);g.add(ring(1.35,1,.3,nik));const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),d=cyl(1,.3,m);d.traverse(q=>q.userData.ink=1);g.add(d);opn('lanlamp',g,4.8)}
 {const g=J(-3,-29.9);g.add(plate(rc([[-6.2,-8.1],[6.2,-8.1],[6.2,8.1],[-6.2,8.1]],.8),1,k.mat('#a9aeb0',{metalness:.75,roughness:.42}),.2));put(g,plate([[4.4,-6.5],[4.4,6.5],[-1.5,6.5],[-2.3,5],[-2.3,3.7],[-3.8,3.7],[-3.8,2.3],[-5,2.3],[-5,-2.3],[-3.8,-2.3],[-3.8,-3.7],[-2.3,-3.7],[-2.3,-5],[-1.5,-6.5]],.1,'#000',0),0,0,1);for(let i=0;i<8;i++)put(g,box(4,.45,.12,gold),2,-4.2+i*1.2,1.1);put(g,rb(1.2,6.5,1.2,.4,nik,.2),-6.7,0,0);opn('lan',g)}
 {const g=J(-6,-52.5);g.add(ring(7.2,5.8,2.2,met));g.add(ring(5.8,4.7,1.4,bd2));g.add(cyl(4.7,1,'#0a0b0c'));for(const x of [1.2,-1.2])for(const y of [1.2,-1.2])put(g,cyl(.55,1.6,gold,{top:.45}),x,y,.9);put(g,box(1.8,1.3,1.2,bd2),0,5.2,1);opn('dcin',g)}}
{/* housing with REMOTE and HDMI OUT: cover on its rear end */
 const X=TF;const mkc=()=>{const g=new T.Group;g.add(loft([[107.7,0],[111.2,0],[112.2,1]].map(([n,e])=>rc([[8.5,-63.5+e],[23.5-e,-63.5+e],[23.5-e,-16.4-e],[8.5,-16.4-e]],1.5).map(([m,y])=>[m,y,n])),cvm,{crease:26}));put(g,rb(1.3,10.5,3.8,.6,blk,.3),24,-39.7,108);const f=G(g,0,0,112.25);for(const [s,y] of [['REMOTE',-29.3],['HDMI',-51.4]]){const t=txt(s,1.9);t.scale.x*=.9;put(f,t,15.5,y,0)}return g},c=mkc();X.add(c);pt('remote',c,{zoom:6,at:[15*S,-29*S,112*S],n:[0,0,1]});pt('hdmi',c,{zoom:6,at:[15*S,-51*S,112*S],n:[0,0,1]});k.extra('open',c,true);
 const Q=G(X,0,0,107.75);k.extra('open',Q);for(const [s,y] of [['REMOTE',-27.4],['HDMI OUT',-46.5]]){const t=txt(s,1.6);t.rotation.z=-PI/2;put(Q,t,13.9,y,.05)}{const g=G(Q,18,-27.4,0);g.add(ring(2.6,1.4,1,k.mat('#1c1d20')));g.add(cyl(1.4,.3,'#000'));pt('remote',g,{zoom:5})}
 {const g=G(Q,18.7,-46.5,0),q=[[-3.2,5.9],[-1.7,8],[3,8],[3,-8],[-1.7,-8],[-3.2,-5.9]].reverse();g.add(plate(q,.7,nik,.1));put(g,plate(q.map(([x,y])=>[x*.8,y*.9]),.1,'#000',0),0,0,.72);put(g,box(1,10.5,.5,dk),0,0,1);pt('hdmi',g,{zoom:5})}scr(G(SF,-94,-22.5,23.6),0,0,-.05,1.6,bd2)}
/* ================= slide switches for the inputs ================= */
{const sw=(P,n,X,tag)=>{/* X: positions along the print [text, y] */const q=X,z=.12,tx=(s,x,y,h=1.75)=>{const g=G(P,x,y,z);g.add(txt(s,h));return g};
  tx('INPUT '+n,q.t,q.y1+3.3,1.95);const a=G(P,q.k1,q.y1,0);a.add(rb(q.w,4.6,.35,2.2,blk,.1));put(a,rb(q.w-1.4,3.2,.08,1.5,dk,0),0,0,.35);const ka=G(a);put(ka,rb(q.w*.5,3.4,1.4,1.2,btn,.35),0,0,.35);for(const x of [-.7,.7])put(ka,box(.35,2.6,.15,k.mat('#c9cdca')),x,0,1.75);slide('in'+n+'a',a,ka,[[-q.w*.2,0],[q.w*.2,0]],s=>((s.inp||[])[n-1]=='AES/EBU'?0:1),{zoom:5});
  inv(G(P,q.k1-q.d1,q.y1-4.1,z),'AES/EBU',q.w*.95,1.6);tx('ANALOG',q.k1+q.d1*.95,q.y1-4.1);line(P,[[q.k1-q.d1+q.w*.5,q.y1-4.1],[q.k1-1.1,q.y1-4.1],[q.k1-1.1,q.y1-2.9]],.25,z);line(P,[[q.k1+q.d1*.950-4.2,q.y1-4.1],[q.k1+1.1,q.y1-4.1],[q.k1+1.1,q.y1-2.9]],.25,z);
  const y2=q.y1-8.7;tx('ANALOG',q.k1-q.d2,y2);const b=G(P,q.k1+.3,y2,0);b.add(rb(q.w+1,4.6,.35,2.2,blk,.1));put(b,rb(q.w-.4,3.2,.08,1.5,dk,0),0,0,.35);const kb=G(b);put(kb,rb(q.w*.42,3.4,1.4,1.2,btn,.35),0,0,.35);for(const x of [-.7,.7])put(kb,box(.35,2.6,.15,k.mat('#c9cdca')),x,0,1.75);slide('in'+n+'b',b,kb,[[-q.w*.28,0],[0,0],[q.w*.28,0]],s=>{const j=['LINE','MIC','MIC+48V'].indexOf((s.anl||[])[n-1]);return j<0?1:j},{zoom:5});
  tx('LINE',q.k1-6.6,y2-4.2);tx('MIC',q.k1+.2,y2-6.2);tx('MIC\n+48V',q.k1+6.8,y2-5.3,1.7);line(P,[[q.k1-4,y2-4.2],[q.k1-2,y2-4.2],[q.k1-2,y2-3]],.25,z);line(P,[[q.k1+.2,y2-4.5],[q.k1+.2,y2-3]],.25,z);line(P,[[q.k1+4.6,y2-4.2],[q.k1+2.4,y2-4.2],[q.k1+2.4,y2-3]],.25,z)};
 const A=G(R,0,0,52.2);sw(A,1,{t:-86.7,k1:-77.7,y1:62.3,w:7,d1:7.1,d2:11.1});
 const B2=G(SF,0,0,13.25);B2.add(plate(rc([[-138,12.6],[-107.6,12.6],[-107.6,35.5],[-111.5,39.8],[-138,39.8]],2),.7,blk,.25));const C=G(SF,0,0,13.95);sw(C,2,{t:-131.5,k1:-122.3,y1:31.2,w:8,d1:7.7,d2:11.3});
 /* speaker */
 const s=G(SF,-121,.9,13.3);for(let i=0;i<6;i++)for(let j=0;j<6;j++)put(s,cyl(.5,.05,'#000',{seg:12}),-4.5+i*1.8,-4.5+j*1.8,0);pt('speaker',s,{zoom:4.8});scr(G(SF,-134.5,3.8,13.3),0,0,-.05,1.7,bd2)}
const brz=k.mat('#8b8d8f',{metalness:.65,roughness:.42});
/* ================= camera grip side ================= */
const RS=(u,y,l=0)=>snap([-95,y,-u],[1,0,0],[0,1,0],l);
{/* fins of the main air intake */
 const g=G(R,-73.6,15,52.21);const b=rb(11.4,60.5,.06,.3,flat('#020203'),0);b.traverse(o=>o.userData.ink=1);g.add(b);for(let i=0;i<16;i++)put(g,rb(11,1.9,1.1,.5,blk,.2),0,28.2-i*3.76,.04);put(g,frame(12.8,62,.7,1,.8,blk),0,0,0);pt('intake',g,{zoom:6.5});
 const h=G(cam);for(const [y0,n] of [[28.3,6],[-15.9,4]])for(let i=0;i<n;i++){const s=RS(57.7,y0-i*3.3,.02),q=rb(4.7,2,.08,.7,flat('#010101'),0);q.traverse(o=>o.userData.ink=1);s.add(q);h.attach(s)}pt('intake2',h,{zoom:6,at:[-56*S,10*S,-57.7*S],n:[-1,.05,-.1]});const t=RS(58.3,-1.5,.12),x=txt('AIR INTAKE',1.9);x.rotation.z=-PI/2;x.material.color.set('#7d8285');t.add(x);for(const [u,y] of [[37,39.5],[52.5,-8]])scr(RS(u,y),0,0,-.1,1.7,bd2)}
{/* focal plane mark, MIC terminal */
 const o2=(u,y,l=0)=>{const x=at(XL,y);return snap([-(x+20),y+13,-u],[20,-13,0],[0,1,0],l)},f=o2(44,43.5,.12);f.add(ring(1.25,.95,.03,w1));line(f,[[0,-2.3],[0,2.3]],.32);pt('focal',f,{zoom:4.5});
 const c=G(cam);c.add(loft([[53.7,.6],[54.3,0],[58.8,0],[59.3,.5],[59.8,0],[73.5,0],[74.3,.6]].map(([y,e])=>{const x=at(XL,y)+1.3-e;return [[-x+3,y,-41.2],[-x,y,-41.8],[-x,y,-53.2],[-x+3,y,-53.8]]}),cvm,{crease:20}));{const p=F(c,-(at(XL,67)+1.4),67,-47.5,[0,0,1],[.56,.83,0]);p.add(txt('MIC',2.2))}pt('mic1',c,{zoom:5.5,at:[-39*S,65*S,-47.5*S],n:[-1,.5,.2]});k.extra('open',c,true);
 const g=G(cam),a=o2(47.5,64,0);a.add(rb(11.5,18.5,.3,1,pn,.05));{const j=G(a,0,2,.3);j.add(ring(3.4,1.8,.8,k.mat('#1c1d20')));j.add(cyl(1.8,.2,'#000'))}g.attach(a);pt('mic1',g,{zoom:5,at:[-39*S,65*S,-47.5*S],n:[-1,.5,.2]});k.extra('open',g)}
{/* holes for the microphone holder */
 const h=G(R,0,74.4,46.25);for(const u of [86.9,60.9]){const q=G(h,-u,0,0);q.add(ring(2.9,1.9,.3,blk));q.add(cyl(1.95,.12,'#000'))}pt('micholes',h,{zoom:6,at:[-73.9*S,0,0]});scr(G(R,-73.7,74.4,46.25),0,0,-.05,1.5,bd2)}
{/* rosette with the thread for the grip, thumb rest, GRIP terminal */
 const h=G(R,-26.5,0,55.5);h.add(cyl(17.7,1.7,blk,{seg:80,top:17.2}));pt('body',h);const g=G(R,-26.5,0,57);g.add(ring(16.9,9.3,.8,brz));for(let i=0;i<72;i++){const a=i/36*PI,t=plate([[-.55,0],[.55,0],[0,.9]],7,brz,0),q=new T.Group;t.rotation.x=PI/2;put(q,t,0,3.5,0);const o=new T.Group;put(o,q,0,13.1,.7);o.rotation.z=a;g.add(o)}g.add(cyl(9.3,.5,brz));for(const [x,y] of [[-12.9,0],[6.5,11],[6.5,-11]]){put(g,cyl(2.4,1.7,k.mat('#8f9597',{metalness:.6,roughness:.4})),x,y,.5);put(g,cyl(1.1,.1,'#000',{seg:6}),x,y,2.2)}put(g,ring(3.7,2.9,.4,brz),0,0,.5);put(g,cyl(2.9,.15,'#000'),0,0,.6);pt('rosette',g,{zoom:6.5});
 const t=G(R,-26.5,0,57);t.add(cyl(15.8,.8,blk,{seg:72}));put(t,cyl(16,4.7,btn,{seg:72}),0,0,.5);put(t,cyl(15.9,.6,btn,{seg:72,top:15}),0,0,5.1);put(t,cyl(14.3,.08,leather,{seg:72}),0,0,5.68);for(let i=0;i<90;i++){const a=i/45*PI,b=box(.6,.55,4.4,bd2);b.rotation.z=a;put(t,b,16*Math.cos(a),16*Math.sin(a),2.8)}pt('thumb',t,{zoom:7});k.extra('ros',t,true);k.extra('grip',t,true);
 /* sloping housing below the rosette, with the GRIP terminal at its upper end */
 const A=[29.5,-14],Z=[43.5,-49],d=[Z[0]-A[0],Z[1]-A[1]],l=Math.hypot(...d),ax=d.map(v=>v/l),n=[-ax[1],ax[0]],cp=(s,r,z)=>{const p=[];for(let i=0;i<=18;i++){const t=i/18*PI;p.push([r*Math.cos(t),Math.max(0,r*Math.sin(t))*.95])}return p.map(([a,h])=>{const u=A[0]+ax[0]*s+n[0]*a,y=A[1]+ax[1]*s+n[1]*a;return [-(z+h),y,-u]})};
 const c=loft([[0,8],[9,8],[9.5,7]].map(([s,r])=>cp(s,r,48)),blk,{crease:30});cam.add(c);pt('body',c);const b=loft([[9.3,6.3],[30,6.3],[34,5.5],[36.5,3.8],[37.7,1]].map(([s,r])=>cp(s,r,48.5)),k.mat('#08090a',{roughness:.35}),{crease:30});cam.add(b);pt('gripterm',b,{zoom:5.5,n:[-1,-.2,-.3],at:[-54*S,-24*S,-33*S]});
 const j=F(cam,-54.8,-17.8,-31,[-.2,.37,.9],[0,.93,-.37]);const q=F(cam,-55.9,-19.5,-31.7,[0,-n[1],-n[0]],[0,-ax[1],-ax[0]]);q.add(txt('GRIP',1.9));cam.remove(j)}
resolid();
/* ================= top ================= */
{const Y=81.5;const sl=(u0,id)=>{/* plate with a 1/4" thread and four screws */
  const g=G(U,0,-u0,Y-.300),n=G(g);n.add(rb(20.6,22.3,1,2.5,bd2,.25));for(let i=0;i<13;i++)put(n,rb(.75,20.8,.5,.2,k.mat('#17181b',{metalness:.35,roughness:.5}),.05),-9+i*1.5,0,.85);put(n,cyl(5.2,1.5,k.mat('#222427',{metalness:.5,roughness:.45})),0,0,0);put(n,ring(4,3.2,.4,nik),0,0,1.4);put(n,cyl(3.2,.12,'#000'),0,0,1.48);for(const x of [4.2,-4.2])for(const y of [8.5,-8.5]){put(n,cyl(2,1.35,bd2),x,y,0);scr(n,x,y,1.2,1.6,nik)}pt('accsock',g,{zoom:6})};sl(33.5);sl(79.3);
 const g=G(U,0,-56.7,Y+.05);for(let i=0;i<6;i++)put(g,rb(1.6,20.5,.1,.7,'#000',.02),-7+i*2.8,0,0)}
/* bracket behind the hump that carries the viewfinder of the C200 */
/* ================= viewfinder of the C200 ================= */
if(!isB){const V=G(cam),fm=k.mat('#0d0e0f',{roughness:.62,metalness:.05}),rs=(u,hw,t,b,rt,rb0,cv=0)=>{/* section: half width, top and bottom, corner radii */const p=[],N=7,arc=(cx,cy,r,a0)=>{for(let i=0;i<=N;i++){const a=a0+i/N*PI/2;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};arc(hw-rt,t-rt,rt,0);arc(-hw+rt,t-rt,rt,PI/2);arc(-hw+rb0,b+rb0,rb0,PI);arc(hw-rb0,b+rb0,rb0,PI*1.5);return p.map(([x,y])=>[x,y,-(u-cv*(1-Math.pow(x/hw,2)))])};
 /* hinge on the hump and the bracket on the rear of the body */
 V.add(loft([[-10.8,.5],[-10.3,0],[10.3,0],[10.8,.5]].map(([x,e])=>[[103.5+e,80],[104.5+e,83.5],[106.5,84.7-e],[115.8,84.7-e],[115.8,72],[103.5,72]].map(([u,y])=>[x,y,-u])),blk,{crease:30}));
 V.add(loft([[49.9,123.5],[53,123.6],[70,120.2],[72.5,119.2]].map(([y,u])=>[[-21,y,-(u-3)],[-21,y,-(u-.4)],[-20.3,y,-u],[20.3,y,-u],[21,y,-(u-.4)],[21,y,-(u-3)]]),blk,{crease:22}));
 const h=loft([rs(114.7,20.7,80.5,55,5,7),rs(115.2,21.7,82,53,5,7),rs(121,25.8,86.2,49.5,6,9),rs(129,27.6,88,47.5,7,10),rs(135.7,28.7,88.5,46.6,7,11),rs(153.8,29.8,88.2,46.1,8,12),rs(161,29,87.6,47,8,12),rs(162.2,28.4,87,47.8,8,12)],fm,{crease:38});V.add(h);pt('vf',h,{zoom:8,at:[-28*S,68*S,-142*S],n:[-.7,.25,-.6]});
 const nk=loft([rs(162,26.8,86,50.2,8,12),rs(167.5,26.8,86,50.2,8,12)],rub,{crease:40,c1:0});V.add(nk);pt('vfeye',nk);
 /* rubber rim round the eyepiece; its rear edge is hollow in the middle */
 const er=(u,e,cv)=>rs(u,28.8-e,88-e,48.2+e,11,13,cv);const ey=loft([er(166.9,1.2,0),er(167.7,0,0),er(174,0,1),er(177.8,.500,3.6),er(178.9,2,4.2),er(178.3,4.5,4),er(174,7,2),er(166.5,8.5,0)],rub,{crease:50,c0:0,c1:0});V.add(ey);pt('vfeye',ey,{zoom:6.5,at:[0,68*S,-178*S],n:[0,.12,-1]});
 const inn=G(V,0,68,-168);inn.rotation.y=PI;put(inn,plate(rs(0,20.2,87.2-68-8.5,48.2-68+8.5,9,9).map(([x,y])=>[x,y]),.6,k.mat('#101113'),.1),0,0,0);const ln=new T.Group;ln.add(cyl(12.5,1.5,bd2,{top:12.2,seg:48}));put(ln,cyl(11.5,.5,k.mat('#0a1220',{roughness:.05,metalness:.5}),{seg:48}),0,0,1.2);put(inn,ln,0,-1,.4);pt('vflens',ln,{zoom:5.5});
 const es=G(inn,-15.5,2.5,.6);es.add(rb(3.4,6,.5,.6,k.mat('#1a0d10',{roughness:.12,metalness:.3}),.1));pt('eyesens',es,{zoom:5});/* left of the eyepiece, seen from behind */
 /* lever for the dioptre on the underside */
 const d=F(V,0,46.75,-152.5,[1,0,0],[0,.04,1]);d.add(rb(18.5,7,.5,2.2,blk,.15));put(d,rb(16.5,5,.1,1.8,'#000',0),0,0,.45);const kn=G(d);put(kn,rb(6.2,4.2,1.3,1.2,btn,.3),0,0,.4);for(const x of [-1.2,0,1.2])put(kn,box(.4,3.2,.4,blk),x,0,1.75);pt('dioptre',d,{zoom:5.5});S1.push(s=>{kn.position.x=-2.5*S});
 const vm=put(V,rb(9,1,.1,.4,'#000',0),0,87.35,-131);vm.rotation.x=-PI/2+.1;
 /* supplied cap */
 }
/* ================= underside ================= */
{const Z=63.95,g=G(B,0,0,Z);const H=G(g);
 {const b=G(cam);b.add(loft([[-64.5,.7],[-64.1,0],[-62.8,0]].map(([y,e])=>rc([[-33+e,91-e],[-33+e,27],[-20.5,16],[20.5,16],[33-e,27],[33-e,91-e]],2).map(([x,u])=>[x,y,-u])),blk,{crease:24}));pt('body',b);b.add(loft([[-63.6,.8],[-62.8,0],[-17.5,0],[-16.5,1]].map(([y,e])=>[[41,62.7+e],[62.5,62.7+e],[60,100],[41,100]].map(([w,u])=>[-w,y,-u])),blk,{crease:28}))}
 const z=.6;
 /* TB-1 tripod base */
 {const m=k.mat('#1b1d20',{metalness:.5,roughness:.45}),b=G(H,0,-37.3,z-.1);b.add(rb(22.4,38.5,.8,3.5,m,.2));pt('tb1',b,{zoom:7,at:[8*S,0,0]});const q=G(H,0,0,z+.7);for(const x of [6.7,-6.7])for(const u of [22.5,52.1])scr(q,x,-u,0,2.5,nik);for(const x of [7,-7])for(const u of [30,36.5,42.5])put(q,rb(5.5,3.2,.08,1.5,'#000',0),x,-u,0);
  for(const [id,u,r,R0] of [['mount14',25.6,2.6,3.3],['tripod38',31.5,2.9,4],['mount38',45.9,4,5]]){const h=G(q,0,-u,0);h.add(ring(R0,r,.35,nik));h.add(cyl(r,.12,'#000'));pt(id,h,{zoom:5.5})}}
 {const h=G(H,0,-10.7,z);h.add(ring(3.7,3.1,.3,nik));h.add(cyl(3.15,.12,'#000'));pt('tripod14',h,{zoom:5.5})}
 {const q=G(H,0,-46.6,z);for(const x of [25.3,-25.3]){put(q,ring(4,3.2,.35,nik),x,0,0);put(q,cyl(3.2,.12,'#000'),x,0,0)}pt('side14',q,{zoom:7,at:[25.3*S,0,0]})}
 {const s=G(H,0,-75.9,z);s.add(rb(24,4.6,.12,2.3,'#000',0));}
 {const l=G(H,-6.5,-110.5,z-1.4);l.add(rb(52,29,.25,2,bd2,.05))}for(const x of [47,-25])scr(H,x==47?-48:25.5,-121,z-1.45,1.7,bd2)}
resolid();
/* ================= handle unit ================= */
/* The same handle, arm and holder type as on the later cameras; here it stands on the two accessory sockets of this body. Sizes on p. 229: handle 44 x 81 x 156 mm, arm 143 x 117 x 75 mm, monitor 120 x 75 x 37 mm. */
const KIT=G(cam,0,-1.7,-2.1);k.extra('kit',KIT);const KL=F(KIT,0,0,0,[0,0,-1],[0,1,0]);
const knurl=(r,h,n,m=btn)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r-.5}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=box(.8,r*PI/n*.9,h-1.2,blk);b.rotation.z=a;put(g,b,r*Math.cos(a),r*Math.sin(a),h/2)}return g};
/* upright group: its z axis points up */
const UP=(p,u,y,x)=>F(p,x,y,-u,[-1,0,0],[0,0,1]);
const hexh=(g,z,r=2.6)=>{const h=k.mesh(new T.CylinderGeometry(r*S,r*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(g,h,0,0,z)};
{const hs=k.mat('#0e0f10',{roughness:.62,metalness:.08}),O=[[-37.8,135],[-37.8,121],[-36,115.5],[-32,112],[12.5,85.5],[16,84.8],[92,84.8],[96,86.5],[99,90],[107,104],[108.7,109],[108.7,147],[106.5,152],[102,155.5],[86,159.8],[77,162],[71,163.2],[-33,163.2],[-36,162],[-37.8,158]],
 I=[[-21.5,140],[-21.5,125.5],[-20.5,122],[-17,119.5],[12,102.3],[17,100.7],[75,100.7],[79,102.2],[82.5,105.5],[87,113],[88.2,118],[88.2,131],[86.5,136.5],[83,140],[77,142.3],[71,143],[-15,143],[-19.5,142.3]],
 wy=(y,u)=>u>86?at([[84,16.5],[104,17],[150,15.5]],y):at([[84,16.5],[92,16.5],[118,15.5],[135,14.5],[165,14]],y);
 const m=holed(round(O.slice().reverse().reverse(),1),[round(I.slice().reverse(),1).reverse(),...[145,109.5].map(y=>Array.from({length:32},(_,i)=>[97.3+4.9*Math.cos(-i/16*PI),y+4.9*Math.sin(-i/16*PI)]))],36,hs,1.2);{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i)/S-18,y=p.getY(i)/S,u=p.getX(i)/S;p.setZ(i,(Math.sign(z)*Math.max(.5,Math.abs(z)-(18-wy(y,u))))*S)}m.geometry.computeVertexNormals()}KL.add(m);pt('handle',m,{zoom:11,at:[40*S,112*S,0],n:[.2,.15,1]});
 const ps=(u,y,s)=>{const g=G(KL,u,y,s*(wy(y,u)+.02));if(s<0)g.rotation.y=PI;g.add(cyl(2.1,.3,bd2));g.add(ring(2.2,1.2,.4,nik));put(g,cyl(1.15,.1,'#000'),0,0,.35)};for(const [u,y] of [[-28,152],[-28,118],[82,152],[99.3,128],[92,92.3],[17,92.3]])for(const s of [1,-1])ps(u,y,s);
 for(const s of [1,-1])for(const [q,sx,sy] of [[[[-4,151.7],[70,151.7],[77.5,150.5],[77.5,154],[70,155.3],[-4,155.3]],30.5,153.5],[[[21,93.2],[25,88.7],[84,88.7],[86,92.5],[84.5,93.2]],53.3,91]]){const g=G(KL,0,0,s*(wy(sy,sx)+.02)),p=plate(s>0?q:q.slice().reverse(),.5,bd2,.1);if(s<0){p.scale.z=-1;p.material=p.material.clone();p.material.side=T.DoubleSide}g.add(p);ps(sx,sy,s*1.03)}
 /* wavy finger rest under the bar */
 for(const u of [9,34.3,59.5]){const c=k.mesh(new T.CylinderGeometry(3.5*S,1.2*S,3.6*S,24),hs);c.scale.x=2.2;put(KL,c,u,141.3,0);c.rotation.x=0}
 /* ears at the front */
 {const e=loft([[156.2,2.5],[158.5,.4],[161,0],[163,1.5]].map(([y,d])=>round([[-22+d,-32],[22-d,-32],[22-d,-13],[15,-9.5],[-15,-9.5],[-22+d,-13]],1).map(([x,u])=>[x,y,-u])),hs,{crease:40});KIT.add(e);pt('handle',e)}
 /* slanted nose */
 {const n=loft([[-13.5,1],[-12.5,0],[12.5,0],[13.5,1]].map(([x,e])=>[[-37,130-e],[-43.2+e,118.3],[-42.7+e,117],[-14,100.5],[-14,130-e]].map(([u,y])=>[x,y,-u])),hs,{crease:25});KIT.add(n);pt('handle',n)}
 /* accessory mounts at the front and the rear, both with a 1/4" thread */
 const am=(id,f,h)=>{f.add(rb(21.5,h,1.2,1,k.mat('#17181a',{metalness:.35,roughness:.5}),.2));for(let i=0;i<13;i++)put(f,rb(.8,h-1,.6,.2,bd2,.05),-9.6+i*1.6,0,1.1);put(f,cyl(5.7,1.9,k.mat('#26282b',{metalness:.5,roughness:.45})),0,0,0);put(f,ring(4.2,3.2,.4,nik),0,0,1.8);put(f,cyl(3.2,.12,'#000'),0,0,1.9);for(const x of [3.5,-3.5])for(const y of [7.5,-7.5]){put(f,cyl(2.2,1.7,bd2),x,y,0);scr(f,x,y,1.7,1.6,nik)}pt(id,f,{zoom:5.5})};
 am('hfront',F(KIT,0,148.5,37.7,[1,0,0],[0,1,0]),25);am('hrear',F(KIT,0,131,-112.7,[-1,0,0],[0,1,0]),24.5);{const r=loft([[118,2],[119.5,0],[143,0],[147.5,3]].map(([y,e])=>[[-13+e*.5,106],[-13+e*.5,110.8-e],[-11,112.8-e],[11,112.8-e],[13-e*.5,110.8-e],[13-e*.5,106]].map(([x,u])=>[x,y,-u])),hs,{crease:28});KIT.add(r);pt('handle',r);}
 /* through-holes, 35.5 mm apart */
 for(const y of [145,109.5]){for(const s of [1,-1]){const g=G(KL,97.3,y,s*(wy(y,97)-.3));if(s<0)g.rotation.y=PI;g.add(ring(9.8,5.8,1.3,blk));put(g,ring(6,4.5,.5,k.mat('#33363a',{metalness:.5,roughness:.4})),0,0,1.2);pt('hthru',g,{zoom:5.5,n:[.2,0,1]})}}
 /* top: two threads, rubber lines, accessory shoe */
 {const tp=UP(KIT,0,163.2,0),h=G(tp),dm=round([[-4.7,0],[-2,5.5],[0,7.6],[2,5.5],[4.7,0],[2,-5.5],[0,-7.6],[-2,-5.5]],1).reverse(),lz=q=>{q.add(plate(dm,.5,k.mat('#26282b',{metalness:.5,roughness:.45}),.15));put(q,ring(3.9,3.1,.3,nik),0,0,.5);put(q,cyl(3.1,.12,'#000'),0,0,.5);for(const s of [1,-1])scr(q,0,s*5.5,.5,1.5,nik)};for(const u of [2.3,30.5]){const q=G(h,0,-u,0);q.rotation.z=PI/2;lz(q)}pt('h14',h,{zoom:6,at:[0,-16*S,0]});put(tp,rb(1.5,14,.4,.7,bd2,.1),0,22,0);
  const s=G(tp,0,-59.6,0),mm=k.mat('#1d1f22',{metalness:.55,roughness:.42});put(s,rb(21.5,24.5,.5,.8,mm,.1),0,0,-.2);for(const q of [1,-1]){put(s,box(1.2,23.8,1.9,mm),q*10.1,0,.900);put(s,box(3.8,23.8,.6,mm),q*8.4,0,1.7)}for(const x of [3.5,-3.5])for(const y of [7.5,-7.5])scr(s,x,y,.3,1.6,nik);put(s,rb(4,9,.15,1.8,'#000',.02),0,0,.3);pt('hshoe',s,{zoom:6});
  /* two more threads in the slanted front */
  for(const [u,y] of [[-32.7,111.7],[7.2,88.7]]){const q=F(KIT,0,y-.2,-u,[0,-.489,-.873],[1,0,0]);const v=F(KIT,0,y-.3,-u+.150,[1,0,0],[0,.489,.873]);v.rotation.set(0,0,0);v.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,.489,.873).cross(new T.Vector3(1,0,0)).negate(),new T.Vector3(0,-.873,.489)));lz(v);KIT.remove(q);pt('h14',v,{zoom:6})}}
 /* locking knob, rear mounting hole, mounting base */
 {const q=UP(KIT,31.3,100.7,0);q.add(cyl(6.2,1.3,nik));const w=G(q,0,0,1.3);w.add(knurl(15.3,5.8,56,k.mat('#17181a',{metalness:.3,roughness:.5})));put(w,ring(8,6.5,.5,k.mat('#26282b',{metalness:.5,roughness:.45})),0,0,5.8);put(w,cyl(4.5,.5,nik),0,0,5.8);hexh(w,6.35);pt('hknob',q,{zoom:6,n:[.6,.8,.4]});
  const r=UP(KIT,77.3,100.7,0);r.add(ring(6,4.2,.3,blk));r.add(cyl(4.2,.1,'#000'));pt('hrhole',r,{zoom:5.5,n:[.5,.8,.3]});
  const b=G(KIT,0,0,0),mm=k.mat('#26282b',{metalness:.55,roughness:.42});put(b,box(13,2.6,24,mm),0,84.3,-77.5);put(b,box(17,1.2,24,mm),0,83.6,-77.5);pt('hbase',b,{zoom:6.5,at:[8*S,84*S,-77*S],n:[1,.1,-.2]});const t=k.mesh(new T.CylinderGeometry(3.1*S,3.1*S,3*S,20),nik);put(KIT,t,0,84,-31.3)}}

/* ================= LCD attachment unit (LA-V2) ================= */
const am2=k.mat('#0f1011',{roughness:.6,metalness:.1});const KN=KIT.children.slice();
{/* mount that slides over the front accessory mount */
 const M=(o,id,p)=>{KIT.add(o);if(id)pt(id,o,p);return o};
 M(loft([[37.5,0],[41.5,0]].map(([z])=>rr(14,15.5,2,4).map(([x,y])=>[x,y+148.5,z])),am2,{crease:32}),'aattach',{zoom:6,at:[13*S,148*S,39*S],n:[1,.6,-.3]});
 /* base 1: rail with a slot, and its end plate on the grip side */
 {const s=k.shape([[-62,132],[28,132],[28,164.5],[-62,164.5]].map(([x,y])=>[x*S,y*S])),h=[];for(let i=0;i<=12;i++){const t=-PI/2+i/12*PI;h.push([1+8*Math.cos(t),148.5+8*Math.sin(t)])}for(let i=0;i<=12;i++){const t=PI/2+i/12*PI;h.push([-24+8*Math.cos(t),148.5+8*Math.sin(t)])}s.holes.push(new T.Path(h.reverse().map(([x,y])=>new T.Vector2(x*S,y*S))));const o=k.ext(s,15.5*S,am2,.8*S),g=G(KIT,0,0,41.2);g.add(o);put(g,ring(.1,.05,.1,bd2));const f=holed(rr(25.5,11.5,11).map(([x,y])=>[x-11.5,y+148.5]),h.slice().reverse(),.6,bd2,.1);put(g,f,0,0,15.7);pt('abase1',g,{zoom:7,at:[-20*S,148*S,16*S],n:[-.1,.1,1]});for(const x of [-43,40.5]){const c=G(KIT,x,148.5,x>0?56.2:56.9);c.add(ring(2.6,2.2,.1,bd2))}
  M(loft([[-63.5,1.5],[-62,0],[-53,0],[-51.5,1.2]].map(([x,e])=>rr(23.5-e,16.4-e,8,6).map(([a,y])=>[x,y+148.4,a+64])),am2,{crease:32}),'abase1');
  const q=F(KIT,-63.55,148.5,64,[0,0,1],[0,1,0]);q.rotation.set(0,-PI/2,0);for(const x of [-9,9]){q.add(put(new T.Group,ring(2.6,1.8,.3,nik),x,-4.5,0));put(q,cyl(1.8,.15,'#000'),x,-4.5,0)}put(q,rb(16,2,.15,1,'#000',.02),0,2.5,0);pt('amicsock',q,{zoom:5.5})}
 /* locking knob */
 {const g=G(KIT,0,148.5,57.2);g.add(cyl(9.5,3,bd2));put(g,knurl(15,5,60,k.mat('#17181a',{metalness:.3,roughness:.5})),0,0,3);put(g,ring(8,6.5,.4,k.mat('#26282b',{metalness:.5,roughness:.45})),0,0,8);put(g,cyl(4.5,.5,nik),0,0,8);hexh(g,8.55);pt('aknob',g,{zoom:6})}
 /* base 2 with its fixation bolt; pivot B */
 {const sec=(q,y0,y1)=>loft([[y0,1],[y0+1,0],[y1-1,0],[y1,1]].map(([y,e])=>{const cx=q.reduce((t,p)=>t+p[0],0)/q.length,cz=q.reduce((t,p)=>t+p[1],0)/q.length;return q.map(([x,u])=>{const l=Math.hypot(x-cx,u-cz);return [cx+(x-cx)*(1-e/l),y,-(cz+(u-cz)*(1-e/l))]})}),am2,{crease:26});
  M(sec([[20,-40.5],[24,-38],[41,-13.8],[45.7,-13.8],[45.7,-46.5],[29,-46.5],[20,-56]],132,164.5),'abase2',{zoom:6.5,at:[33*S,150*S,30*S],n:[.3,.2,-1]});
  M(loft([[46.2,.5],[46.7,0],[68.5,0],[70.5,2]].map(([x,e])=>rr(16.3-e,16.3-e,8,6).map(([a,y])=>[x,y+148.4,a+30.2])),am2,{crease:32}),'pivb',{zoom:6,at:[70*S,148*S,30*S],n:[1,.1,.3]});
  const g=F(KIT,70.6,148.8,25,[0,0,-1],[0,1,0]);g.add(ring(6.5,4.5,.9,blk));g.add(cyl(4.5,.6,nik));hexh(g,.62);pt('abolt2',g,{zoom:5.5});
  const D=(e)=>{const p=[[46.5,132+e],[75,132+e]];for(let i=0;i<=16;i++){const t=-PI/2+i/16*PI;p.push([75+(16.3-e)*Math.cos(t),148.3+(16.3-e)*Math.sin(t)])}p.push([46.5,164.6-e]);return p};
  M(loft([[35.5,1.5],[37,0],[46.4,0]].map(([z,e])=>D(e).map(([x,y])=>[x,y,z])),am2,{crease:32}),'pivb');M(loft([[46.9,.3],[47.2,0],[55.5,0],[57,1.5]].map(([z,e])=>D(e).map(([x,y])=>[x,y,z])),am2,{crease:32}),'pivb')}
 /* pivot A with its lever, the leg and the mount that holds the monitor */
 {const a=UP(KIT,-63.5,131.5,59);put(a,cyl(15.5,11,am2,{top:14.5,seg:64}),0,0,0);pt('piva',a,{zoom:6,n:[.5,.6,.2]});M(loft([[131.5,0],[142,0],[143.3,1.5]].map(([y,e])=>[[43.5,57],[74.5-e,57],[74.5-e,78-e],[43.5+e,78-e]].map(([x,z])=>[x,y,z])),am2,{crease:28}),'piva');
  M(loft([[122.5,1],[123.5,0],[130.5,0],[131.3,.8]].map(([y,e])=>round([[20+e,50],[21,57-e],[45,60],[60,62],[72,57],[72,48],[57,46],[22,48.5]],1).map(([x,z])=>[x,y,z])),am2,{crease:30}),'abase2',{zoom:6,at:[24*S,127*S,53*S],n:[-.3,.2,-1]});
  M(loft([[100,1.5],[101.5,0],[130.5,0],[131.5,.8]].map(([y,e])=>round([[57+e,47.5+(y<105?6:0)+e],[74.8,47.5+(y<105?6:0)+e],[74.8,85-e],[57+e,85-e]],1).map(([x,z])=>[x,y,z])),am2,{crease:30}),'abase2',{zoom:6,at:[66*S,112*S,47*S],n:[.1,.1,-1]});scr(F(KIT,75,113.5,53.5,[0,0,-1],[0,1,0]),0,0,-.1,2.1,bd2);
  M(loft([[75.3,.8],[76,0],[86,0],[86.5,.5]].map(([x,e])=>{const p=[];for(let i=0;i<=20;i++){const t=-.52+i/20*1.04;p.push([x,113.3+(12.4-e)*Math.sin(t),74.5+(12.4-e)*Math.cos(t)])}for(let i=0;i<=20;i++){const t=PI-.52+i/20*1.04;p.push([x,113.3+(12.4-e)*Math.sin(t),74.5+(12.4-e)*Math.cos(t)])}return p}),am2,{crease:32}),'abase2');
  M(loft([[78,1.5],[79.5,0],[87.3,0],[87.8,.5]].map(([x,e])=>rr(10.5-e,36.5-e,5,6).map(([a,y])=>[x,y+92,a+74.5])),am2,{crease:32}),'ammount',{zoom:6.5,at:[80*S,92*S,64*S],n:[-.5,.1,-1]});
  const b=F(KIT,77.9,87.5,74.5,[0,0,1],[0,1,0]);b.add(ring(6,4.5,.9,blk));b.add(cyl(4.5,.8,nik));hexh(b,.82);pt('abolt',b,{zoom:5.5});
  const t=F(KIT,86,91.5,63.95,[-1,0,0],[0,1,0]);t.add(plate([[1.1,1.2],[1.1,-1.2],[-1,0]].reverse(),.05,k.mat(ink),0));pt('amark',t,{zoom:4.5})}
 /* cable clamp under the rail */
 {const c=G(KIT,-52,127,50),t=k.mesh(new T.TorusGeometry(4*S,.9*S,8,28,PI*1.55),btn);t.rotation.z=.9;t.scale.x=1.3;c.add(t);put(c,rb(3,6,6,.8,btn,.3),-6,3,-3);pt('aclamp',c,{zoom:5,n:[.2,-.1,1]})}}

/* ================= LCD monitor LM-V1 ================= */
{const Q=G(KIT,88,87.15,64);Q.scale.set(120/131.8,75/84.3,.95);const MN=G(Q,-88,-87.15,-64);const mb=k.mat('#0f1011',{roughness:.55,metalness:.08}),y0=45,y1=129.3,sec=y=>{const e=Math.max(0,Math.abs(y-87.15)-39.5)/2.7,r=3*(1-Math.sqrt(Math.max(0,1-Math.min(1,e)**2)));return [[88+r,64+r],[88+r,84.5-r],[90+r,86.3-r],[104,86-r],[118,81-r],[128,78.4-r],[217-r,78.4-r],[219.8-r,76],[219.8-r,66+r],[217-r,63.4+r]].map(([x,z])=>[x,y,z])};
 const b=loft([y0,y0+.8,y0+1.8,y0+3,87,y1-3,y1-1.8,y1-.8,y1].map(sec),mb,{crease:30});MN.add(b);pt('lcd',b,{zoom:8,at:[150*S,87*S,64*S],n:[0,.05,-1]});
 const f=F(MN,148,87,63.35,[-1,0,0],[0,1,0]);
 put(f,rb(109.5,64.5,.35,1.2,k.mat('#040506',{roughness:.12,metalness:.25}),.05),-.700,0,0);
 const sc=k.screen(88.6*131.8/120*S,49.8*84.3/75*S,1280,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C200_LCD.start(s.mod)}catch(e){q=window.C200_LCD.start(s.mod)}c.save();c.setTransform(w/640,0,0,H/360,0,0);window.C200_LCD(c,q);c.restore()});put(f,sc,.200,.300,.44);
 {const t=G(f,58,4.5,.1);t.add(plate([[-1.1,1.2],[-1.1,-1.2],[1,0]],.05,k.mat(ink),0));pt('lmark',t,{zoom:4.5})}
 for(const [id,y,n,s] of [['lfunc',29,1,'FUNC'],['lmenu',15,'','MENU'],['ljoy',0,0,''],['lcancel',-15,'','CANCEL'],['ldisp',-30,2,'DISP']]){const g=G(f,-63.3,y,-.1);if(id=='ljoy'){g.add(ring(6.5,5.8,.6,blk));g.add(cyl(5.8,.3,bd2));g.add(cyl(2.8,1.5,btn,{top:2.6}));g.add(ring(2.6,1.6,1.9,btn));for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.6,-.4],[.6,-.4],[0,.6]],.05,k.mat('#54585b'),0);t.rotation.z=a-PI/2;put(g,t,4*Math.cos(a),4*Math.sin(a),.32)}}else{g.add(rnd(g,0,0,0,3.7,n,{h:2.6}));put(f,txt(s,1.5),-63.3,y+6.2,.12)}pt(id,g,{zoom:4.8})}
 /* round housing with the VIDEO terminal; MIRROR button on its outer end */
 {const hr=(x,r,e)=>{const p=[];for(let i=0;i<=24;i++){const t=-PI/2+i/24*PI;p.push([x,87.2+r*Math.sin(t),85+r*Math.cos(t)*1.02])}p.push([x,87.2+r,77],[x,87.2-r,77]);return p};const h=loft([[188.5,12.5],[189.5,14],[200,14],[216,12.6],[217.7,12],[218.6,10.5]].map(([x,r])=>hr(x,r)),mb,{crease:28});MN.add(h);pt('lcd',h);
  const v=F(MN,188.4,87.2,86.5,[0,0,1],[0,1,0]);v.add(ring(10.5,8.5,.8,blk));v.add(cyl(8.5,.3,'#050506'));v.add(k.tube(7*S,7*S,6*S,4.5*S,nik));put(v,cyl(6,.6,'#08090a'),0,0,.3);for(let i=0;i<10;i++){const a=i/5*PI;put(v,rb(1,1,.3,.2,gold,0),3.8*Math.cos(a),3.8*Math.sin(a),.9)}pt('lvideo',v,{zoom:5});
  const g=F(MN,218.5,87.2,85,[0,0,-1],[0,1,0]);g.add(ring(6.5,5.2,.8,blk));g.add(cyl(5.1,1.2,btn,{top:4.7}));put(g,ring(3.4,2.9,.1,k.mat('#26282c')),0,0,1.2);pt('lmirror',g,{zoom:5});const t=txt('MIRROR',1.5);t.rotation.z=PI/2;const tt=F(MN,219.9,87.2,70,[0,0,-1],[0,1,0]);tt.add(t)}
 for(const y of [109,64])scr(F(MN,219.85,y,72.5,[0,0,-1],[0,1,0]),0,0,-.1,2,bd2);
 {const g=G(MN,104,44.95,76);g.rotation.x=PI/2;g.add(ring(4.5,3.2,.35,nik));g.add(cyl(3.2,.1,'#000'));pt('l14',g,{zoom:5.5,n:[.1,.5,1]})}
 /* UN-5 cable from the monitor through the clamp to the camera */
 {const cm=k.mat('#0d0e0f',{roughness:.6}),g=G(KIT),plug=(p)=>{put(p,cyl(7.3,9,nik,{seg:40}),0,0,.5);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.4,.6,7,k.mat('#6f7476',{metalness:.7,roughness:.5}));b.rotation.z=a;put(p,b,7.3*Math.cos(a),7.3*Math.sin(a),4.8)}put(p,cyl(6.3,10,cm,{top:5}),0,0,9.5);put(p,cyl(4.3,9,cm,{top:3}),0,0,19.5)};
  const p=F(KIT,88+100.4*120/131.8,87.2,64+22.5*.95,[0,0,1],[0,1,0]);plug(p);const q=G(KIT,-39.1,61.7,-14.5);plug(q);tube(g,[[151,87.2,85.4],[140,86,89],[122,76,101],[88,68,107],[40,84,96],[0,110,78],[-30,124,60],[-52,127,50],[-68,119,46],[-73,96,44],[-62,72,40],[-45,62.5,26],[-39.1,61.7,13]],2.4,cm);pt('lcable',g,{zoom:10,at:[90*S,70*S,106*S],n:[.1,.2,1]});for(const [a,id] of [[p],[q]])pt('lcable',a)}}

/* ================= microphone holder ================= */
{const hm=k.mat('#101112',{roughness:.62}),MH=G(KIT);k.extra('mic',MH);const H=G(MH,-47.4,4.5,39.5);const C=[-56,190.5],Z0=14,Z1=44,rg=(a,b,z0,z1,p0,p1,m)=>{const q=[];for(let i=0;i<=28;i++){const t=p0+(p1-p0)*i/28;q.push([C[0]+a*Math.cos(t),C[1]+a*Math.sin(t)])}for(let i=28;i>=0;i--){const t=p0+(p1-p0)*i/28;q.push([C[0]+b*Math.cos(t),C[1]+b*Math.sin(t)])}return put(H,plate(q,z1-z0,m,.4),0,0,z0)};
 const up=rg(18.2,15,Z0,Z1,.12,PI+.05,hm),lo=rg(18.2,15,Z0,Z1,PI+.08,2*PI+.08,hm);for(const t of [.95,2.19,4.09,5.33]){const b=rb(6,3.5,29,1,rub,.4);b.rotation.z=t+PI/2;put(H,b,C[0]+13.8*Math.cos(t),C[1]+13.8*Math.sin(t),Z0+.5)}
 {const p=k.mesh(new T.CylinderGeometry(2.2*S,2.2*S,30*S,16),hm);p.rotation.x=PI/2;put(H,p,-73.2,190.5,29);const bs=loft([[14.5,0],[43.5,0]].map(([z])=>[[-72.5,186],[-71.5,175],[-69,173],[-43,173],[-40.5,175],[-39,186],[-45,178.5],[-56,174.5],[-67,178.5]].map(([x,y])=>[x,y,z])),hm,{crease:30});H.add(bs);
  const ear=loft([[18,.8],[19,0],[39,0],[40,.8]].map(([z,e])=>[[-41,199-e],[-37,199-e],[-30-e,196],[-29-e,190],[-29-e,185],[-37,180+e],[-41,179+e]].map(([x,y])=>[x,y,z])),hm,{crease:30});H.add(ear);put(H,box(12.5,.5,21.5,bd2),-35,190.4,29);const sk=F(H,-35.5,198.5,29,[-1,0,0],[0,0,1]);sk.add(cyl(2.5,4,nik));put(sk,knurl(5,7,22),0,0,3);pt('mlock',sk,{zoom:5,n:[.2,.7,-.6]})}
 /* sprung frame with rubber bands */
 put(H,rb(17,8,22,1,hm,.5),-56,169,18);put(H,rb(13,8,16,1,hm,.5),-56,162.5,21);put(H,rb(30,7,30,1.5,hm,.6),-56,153.5,14);for(const z of [11.5,45])for(const y of [167.5,155.5])tube(H,[[-71,y+3,z],[-56,y+(y>160?-1:4),z],[-41,y+3,z],[-37.8,y,z],[-41,y-3,z],[-56,y+(y>160?-4:0),z],[-71,y-3,z],[-74.2,y,z]],1.5,rub,1);for(const z of [13,43])for(const x of [-71,-41])for(const y of [167.5,155.5]){const c=cyl(2.3,4,hm);put(H,c,x,y,z-2)}

 const ar=loft([[58,.6],[59,0],[72,0],[73,.6]].map(([z,e])=>[[-95,155.3+e],[-95,162-e],[-87,160.5-e],[-79,158.8-e],[-75.5,156.5-e],[-67,149.5-e],[-63.6,149.3-e],[-63.6,140+e],[-79,140+e],[-79,147.5],[-83,151.5+e],[-86,153+e]].map(([x,y])=>[x,y,z])),hm,{crease:30});MH.add(ar);
 {const g=F(MH,-79,143.8,64,[0,0,1],[0,1,0]);g.add(rb(16,8.2,.6,1,hm,.1));for(const x of [-9,9]){const c=G(MH,-80,144,64+x);c.rotation.y=-PI/2;c.add(cyl(3.3,2.3,nik));for(const a of [0,PI/2]){const b=box(3.6,1,.1,'#050506');b.rotation.z=a;put(c,b,0,0,2.3)}const d=k.mesh(new T.CylinderGeometry(4.2*S,4.2*S,16*S,24),hm);d.rotation.z=PI/2;put(MH,d,-71.5,144,64+x)}}
 {const c=k.mesh(new T.TorusGeometry(4.3*S,.9*S,8,28,PI*1.55),hm),g=G(MH,-103,148.5,66);c.rotation.z=2.5;c.scale.x=1.35;g.add(c);put(g,rb(3,10,8,.8,hm,.3),5.8,1,-4);pt('mclamp',g,{zoom:5,n:[-.4,-.1,1]})}
 pt('micholder',up,{zoom:7,n:[-.4,.2,1]});pt('micholder',lo)}
/* arm, monitor, cable and microphone holder in one group, so that they can be taken off the handle */
const ARM=G(KIT);KIT.children.slice().forEach(o=>{if(o!==ARM&&!KN.includes(o))ARM.add(o)});
/* ================= camera grip (GR-V1) on the rosette ================= */
{const GR=G(cam,3.7,0,0);k.extra('grip',GR);const T0=[[59.8,85,104,1,30],[59,82,106.5,-6,35],[57,77,108.3,-13,40],[53,73,109.5,-18,44.5],[48,71,110.3,-22,47.5],[43,72,110.9,-24.7,49],[40.5,76,111.2,-24.9,49],[39,79,111.3,-24.4,48.7],[35,81,111.8,-22,47],[28,81,112.3,-20.2,45],[19,81,112.8,-21.3,43.5],[10,81,113.3,-22.7,43],[0,81,113.5,-23,43],[-20,81.2,113,-23,43],[-36,81.5,112.2,-23,43],[-43,82,111.8,-20.5,42.5],[-48,85,111.3,-16,42],[-54,90,110.8,-8.5,41],[-60,95.5,109.8,-1.5,39],[-63.8,100,108,3,36]];
 const sec=([y,a,b,f,r],N=56)=>{const p=[],cw=(a+b)/2,cu=(f+r)/2,hw=(b-a)/2,hu=(r-f)/2,e=2/(y>44?2.5:2.9);for(let i=0;i<N;i++){const t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t);p.push([-(cw+hw*Math.sign(c)*Math.pow(Math.abs(c),e)),y,-(cu+hu*Math.sign(s)*Math.pow(Math.abs(s),e))])}return p};
 const up=T0.slice(0,8),md=T0.slice(7,16),lw=T0.slice(15),us=loft(fine(up.map(q=>sec(q)),2),blk,{crease:60}),ls=loft(fine(md.map(q=>sec(q)),2),leather,{crease:60}),bt=loft(fine(lw.map(q=>sec(q)),2),blk,{crease:60});uvs(ls,(x,y,z)=>[Math.atan2(z+10,x+97)*24,y]);GR.add(us);GR.add(ls);GR.add(bt);pt('grip',us,{zoom:9,at:[-98*S,10*S,-8*S],n:[-.6,.15,1]});pt('grip',ls);pt('grip',bt);
 {const g=loft([40.7,39.9,39.1].map((y,i)=>sec([y,77+i,111.6-(i%2?0:.4),-25.2,49.3])),blk,{crease:40});GR.add(g);pt('grip',g)}
 k.scene.updateMatrixWorld(true);const os=(p,d,up=[0,1,0],l=0)=>{const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects([us,ls],false)[0];if(!h){console.log('no grip surface',p);return G(GR,...p)}const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,l);return F(GR,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
 /* neck that carries the locking ring */
 {const n=loft([[-34,72,4,38],[-32,70,2,41],[-10,68.5,3,46],[24,66.5,3,46],[40,64.5,1,44],[50,64.5,-2,42],[55,68,1,38]].map(([y,a,f,r])=>round([[a,f],[84,f-2],[84,r+1],[a,r]],2).map(([w,u])=>[-w,y,-u])),blk,{crease:38});GR.add(n);pt('grip',n);solid.push(n)}
 /* front: REC, dial on top */
 {const r=os([-87.5,51.3,80],[0,0,-1],[0,1,0],-.8);r.add(ring(6.7,5.6,.9,blk));r.add(cyl(5.5,2,red,{top:5.1}));put(r,txt('REC',1.9),0,0,2.06);pt('grec',r,{zoom:5});
  const d=os([-90,90,1.5],[0,-1,0],[0,0,-1],-5.6),w=k.mesh(new T.CylinderGeometry(6.9*S,6.9*S,17.5*S,44),btn),o=G(d);w.rotation.z=PI/2;const q=new T.Group;q.add(w);for(let i=0;i<40;i++){const a=i/20*PI,c=box(17.6,.5,.8,bd2);c.rotation.x=a;put(q,c,0,-6.9*Math.sin(a),6.9*Math.cos(a))}q.scale.x=1;o.add(q);put(d,frame(20,10,.8,1.4,2.5,blk),0,0,5.2);S1.push(s=>q.rotation.x=(s.gd||0)*.2);pt('gdial',d,{zoom:5,n:[0,-.4,1],at:[0,0,7*S]})}
 /* rear: FOCUS GUIDE button (1) and joystick */
 {const b=os([-82.5,51.3,-90],[0,0,1],[0,1,0],-.6);b.add(rnd(b,0,0,.3,3.4,1));pt('g1',b,{zoom:5});const j=os([-99,51.3,-90],[0,0,1],[0,1,0],-1.2);j.add(cyl(8.5,2,blk,{top:7.8}));j.add(ring(6.9,6.3,2.3,bd2));const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.6,-.4],[.6,-.4],[0,.6]],.05,m,0);t.rotation.z=a-PI/2;put(j,t,5.3*Math.cos(a),5.3*Math.sin(a),2.03)}put(j,cyl(4,1.8,btn,{top:3.7}),0,0,1.9);put(j,ring(3.7,2.3,2.3,btn),0,0,1.9);put(j,cyl(2.3,.1,'#1d1f22'),0,0,3.7);pt('gjoy',j,{zoom:5});}
 /* attachment ring, rosette, ribbed locking screw */
 {const d=G(GR,0,0,-26.5);d.rotation.y=-PI/2;/* its z axis points away from the camera */const a=G(d,0,0,60.5);a.add(ring(20,17,5.2,k.mat('#141517',{roughness:.7})));pt('gring',a,{zoom:6,at:[0,18*S,3*S],n:[.3,1,.2]});const r=G(d,0,0,62);r.add(cyl(16.6,4,brz));for(let i=0;i<60;i++){const q=i/30*PI,t=box(1,6.8,.9,k.mat('#4d4740',{metalness:.7,roughness:.5}));t.rotation.z=q;put(r,t,13*Math.sin(-q),13*Math.cos(q),.1)}pt('grosette',r,{zoom:6,at:[0,14*S,0],n:[.3,1,-.2]});
  const c=G(d,0,0,65.8);c.add(cyl(21.5,5.2,blk,{seg:64}));pt('grip',c);const l=G(d,0,0,71.2);l.add(cyl(23.3,8.2,btn,{seg:80}));for(let i=0;i<84;i++){const q=i/42*PI,b=box(.9,.85,7.6,blk);b.rotation.z=q;put(l,b,23.3*Math.cos(q),23.3*Math.sin(q),4.1)}pt('gscrew',l,{zoom:6,at:[23*S,2*S,4*S],n:[1,.15,.5]})}
 /* connection cable and plug, 2.5 mm style tip hidden in the terminal */
 {const cm=k.mat('#0d0e0f',{roughness:.6}),g=G(GR);tube(g,[[-73,-30,-33],[-71,-42,-38],[-68,-49,-44],[-64.5,-50,-45],[-62.5,-46,-42.5],[-61.5,-40,-40]],1.5,cm);pt('gcable',g,{zoom:5.5,at:[-68*S,-46*S,-43*S],n:[-1,-.1,-.5]});const p=F(GR,-61,-40.5,-40.1,[1,0,0],[0,.371,.928]);p.rotation.set(0,0,0);p.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,.371,.928),new T.Vector3(0,.928,-.371).negate().negate()));{const o=G(p);o.add(cyl(2.4,4,cm,{top:3}));put(o,cyl(4.2,9,cm),0,0,4);put(o,cyl(3,5,nik),0,0,13)}pt('gplug',p,{zoom:5,n:[0,0,1]})}
 /* grip belt; its loops are in the drawings, width and curve are judged by eye from the photos */
 {const BG=G(GR),lb=G(GR,-114.8,43,-33.7);put(lb,frame(17.5,13,3,2.4,1.5,blk),0,0,0).rotation.y=-PI/2;pt('belt',lb);const l2=G(GR,-106,-56,-7.5);put(l2,frame(20,12,3,2.2,1.5,blk),0,0,0).rotation.y=-PI/2;pt('belt',l2);const sh=y=>at([[-58,-22],[47,4]],y);
  const Y=[[47,121,7,24],[46,121.7,12,29],[42,124.5,6,34],[34,129,0,39.5],[22,134.5,-5,43],[8,138,-7.5,45],[-6,139.3,-7.5,45],[-20,138,-5.5,44],[-34,134,-1,42],[-46,128,6,39.5],[-54,122,13,37],[-58,118,18,34]].map(([y,w,a,b])=>[y,w,a+sh(y),b+sh(y)]),N=10;
  const rows=fine(Y.map(([y,w,a,b])=>{const p=[];for(let i=0;i<=N;i++){const f=i/N*2-1;p.push([-(w-3.8*f*f),y,-((a+b)/2+(b-a)/2*f)])}for(let i=N;i>=0;i--){const f=i/N*2-1;p.push([-(w-3.8*f*f-4.2*(1-.75*f*f)),y-.4,-((a+b)/2+(b-a)/2*f*.97)])}return p}),2);const pad=loft(rows,k.mat('#0d0e0f',{roughness:.5}),{crease:55});BG.add(pad);
  for(const s of [0,1])tube(BG,Y.slice(1,-1).map(([y,w,a,b])=>[-(w-3.8*.77+.1),y,-(s?b-(b-a)*.06:a+(b-a)*.06)]),.22,k.mat('#26292c'));
  const wn=F(BG,-137.9,-6,-9.5,[0,0,1],[0,1,0]);wn.rotation.set(-.24,-PI/2,0,'YXZ');wn.rotation.set(0,-PI/2,0);const wr=new T.Group;wr.rotation.z=.24;wn.add(wr);put(wr,rb(24,50,.6,9,dk,.1),1,0,.6);put(wr,frame(26,52,1.1,1.8,10,blk),1,0,.6);put(wr,rb(15,46,1,1,bd2,.2),1,0,1.1);put(wr,frame(17.5,22,2.6,2.6,2,blk),1,-2,1.5);put(wr,rb(17.5,3,2.6,1,blk,.3),1,-2,1.7);
  const ribbon=(L0,w)=>{const q=L0.map(([x,y,z],i)=>{const a=L0[Math.max(0,i-1)],b=L0[Math.min(L0.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*.8,ny=dx/l*.8;return [[x+nx,y+ny,z-w/2],[x+nx,y+ny,z+w/2],[x-nx,y-ny,z+w/2],[x-nx,y-ny,z-w/2]]});const o=loft(fine(q,3),k.mat('#101113',{roughness:.85}),{crease:40});BG.add(o)};ribbon([[-114.8,40,-33.7],[-116,46.5,-33.7],[-119,49.5,-32],[-123,47.5,-30],[-126.5,41,-27]],12.5);ribbon([[-105.5,-54,-8],[-107,-61.5,-8],[-112,-62.5,-7],[-118,-58,-5.5],[-123.5,-51.5,-4]],12.5);
  pt('belt',BG,{zoom:9,n:[-1,.15,.1],at:[-131*S,-2*S,-14*S]})}}
/* Views that need parts out of the way: the handle without the arm of the monitor, and the camera grip on its own. */
{const BODY=G(cam);cam.children.slice().forEach(o=>{if(o!==BODY&&!k.extras.grip.on.some(q=>q.obj===o))BODY.add(o)});
for(const e of Object.values(k.extras))for(const q of [...e.on,...e.off]){if(q.home===KIT&&!KN.includes(q.obj))q.home=ARM;if(q.home===cam&&!k.extras.grip.on.includes(q))q.home=BODY}
const also=(id,from)=>{for(const {obj,home} of k.extras[from].on.slice())(k.extras[id]??={on:[],off:[]}).on.push({obj,home:{add:o=>home.add(o),remove(){}}})};
k.extra('noarm',ARM,true);also('noarm','kit');k.extra('solo',BODY,true);also('solo','grip')}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
/* parts that are not on the model now are put on for a moment, or their direction would be wrong */
{const off=[];for(const e of Object.values(k.extras))for(const q of [...e.on,...e.off])if(!q.obj.parent&&q.home.isObject3D){q.home.add(q.obj);off.push(q)}
k.scene.updateMatrixWorld(true);const Wn={vfeye:[.25,.15,-1],dioptre:[-.3,-.8,-1],hdmi:[-1,.15,-.75],remote:[-1,.15,-.75],accsock:[.05,1,-.6],power:[1,.75,.1],hook:[1,.7,.3],h14:[.2,1,-.5],hshoe:[.1,1,-.5],focal:[1,.4,.2],g1:[-.35,.45,-1],battrel:[-.2,.1,-1],l14:[.3,-1,.5],aattach:[-.8,.35,-.5],hfront:[-.2,.2,1],gdial:[-.4,.8,.8],lampf:[-.1,.45,1],grosette:[1,.25,.35],gring:[1,.45,.35],gscrew:[1,.35,-.5],gcable:[-.6,.1,-.8],gplug:[-.8,-.2,-.6],lvideo:[.3,.2,1]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}
for(const q of off)q.home.remove(q.obj)}
};
