/* Canon EOS C300 Mark II: 3D model. All sizes are in mm, measured from the orthographic drawings in the instruction manual (p. 14-18). Their scale follows from the size on p. 219: 149 x 183 x 183 mm with the thumb rest. Labels, colours and finish follow Canon's product photos.
   Scale: 1 unit = 23.8 mm (S = 0.042 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the POWER switch is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C3M2_BUILD=(k,mod)=>{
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
const cam=G(k.scene,0,-32,62);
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
const S1=[],S0=S1;/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring, with its number */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.3,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.3,btn,{top:r-.35}));if(o.red){const c=ring(r-.35,r-.9,.14,red);put(b,c,0,0,1.28)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.3);if(s){const t=txt(s,o.h||2.7);t.rotation.z=o.rot||0;put(b,t,0,0,1.42)}return g};

/* ================= camera body ================= */
const grn=(()=>{const m=k.mat('#0b0c0d',{roughness:.62,metalness:.06}).clone(),t=grain.clone();t.needsUpdate=true;m.bumpMap=t;m.bumpScale=.016;m.side=T.DoubleSide;m.shadowSide=T.BackSide;return m})();
const XL=[[-76,31],[-75.4,34],[-74,36.5],[-70,39.5],[-60,42.8],[-45,45.6],[-32,47],[31,47.5],[42,46.3],[47,45],[55,40.5],[64,35.2],[67.5,31.5],[70,27.5],[71,24]];
const FU=[[-76,16],[-60,15.6],[-36,15.6],[38,15],[50,13.7],[62,12.7],[67,14],[70,16.5],[71,17.5]],
 RS=[[-76,115.5],[-65,117],[-46,119],[0,120],[38,119.5],[55,117],[68,110],[71,104]],
 RU=[[-76,124],[-74,127],[-19,129.5],[36,129.5],[38,128.5],[64,120],[71,116.5]];
{const ys=[-76,-75.4,-74,-70,-65,-60,-52,-45,-38,-32,-30,-20,-19,0,17,31,36,38,42,47,51,55,59.5,64,67.5,70,71];
 const rows=ys.map(y=>{const e=y<-75.8||y>70.8?.5:0,b=at(XL,y)-e,f=at(FU,y)+e,s=at(RS,y)-e,r=at(RU,y)-e,p=[],fx=b*.7;
  for(let i=0;i<=8;i++){const x=-fx+2*fx*i/8;p.push([x,y,-(f+.4*(x/fx)**2)])}
  p.push([b*.86,y,-(f+1.3)],[b-1.2,y,-(f+3.3)],[b,y,-(f+6.5)],[b,y,-60],[b,y,-(s-5)],[b-.4,y,-(s-1.2)],[b-2,y,-s],[b-4.3,y,-(s+(r-s)*.72)],[b-6.5,y,-r]);
  for(const x of [20,0,-20])p.push([Math.min(x,b-8),y,-r]);p.push([-b,y,-r],[-b,y,-60],[-b,y,-(f+6.5)],[-(b-1.2),y,-(f+3.3)],[-b*.86,y,-(f+1.3)]);return p});
 const main=loft(rows,blk,{crease:27,open:p=>(-p[2]>126.5&&p[1]<-18.9&&p[1]>-74.1)||(-p[2]<17&&Math.abs(p[0])<25.5&&Math.abs(p[1])<31.5)});cam.add(main);pt('body',main,{zoom:14,n:[.5,.3,1]})}
/* front line of the raised strip that runs round the camera at the height of the switch */
/* cabinet on top with the slanted nose */
const HP=[[17,26,70.3],[18.5,25.9,75],[20.5,25.5,82],[22.3,24.8,87.5],[23.5,24,89.9],[25,23.7,90.6],[28,23.5,91.4],[40,23.5,92.8],[60,23.5,94.3],[86,23.7,96]];
const hs=(u,b,t,r=9,lo=66)=>{const q=[];r=Math.min(r,(t-lo)*.7);q.push([b+1.8*(t>80?1:.4),lo],[b+1.5*(t>80?1:.4),Math.min(t-r,71)]);b-=t>80?1.6:0;for(let i=0;i<=8;i++){const a=i/8*PI/2;q.push([b-r+r*Math.cos(a)*1,t-r+r*Math.sin(a)])}return [...q,[8,t],[0,t],[-8,t],...q.slice().reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,-u])};
{const o=loft(HP.map(q=>hs(...q)),blk,{crease:30});cam.add(o);pt('body',o)}
/* round collar behind the lens mount */
{const m=G(cam);const c=lathe(m,[[16.5,57.8],[9.7,57.8],[9.1,57.3],[5.3,50.8],[5,50]],grn,128);uvs(c,(x,y,z)=>[Math.atan2(y,x)*56,z*1.4+Math.hypot(x,y)],14);pt('body',c);
 const c2=lathe(m,[[5,50],[4.5,47.5],[2.4,47],[1.8,46.3],[.1,36.5],[0,35.5],[.3,34.8],[.6,32.5]],bd2,128);pt('body',c2);
 for(let i=0;i<6;i++){const a=PI/2+(i+.5)*PI/3,q=G(m,54*Math.cos(a),54*Math.sin(a),-7.3);q.rotation.set(0,0,a);const r=G(q);r.rotation.y=1.04;r.add(ring(2,1.4,.25,bd2));r.add(cyl(1.45,.1,flat('#030303')))}}
/* lip under the lens */
{const lp=(e,ex=0)=>{const q=[];for(const s of [1,-1]){const a=[[35-e,16],[35-e,2],[34.3-e,-5+e],[32-e,-10.5+e],[28-e,-14.5+e],[23-e,-16+e],[12,-16.8+e]].map(([x,u])=>[s*x,u]);q.push(...(s>0?a:a.reverse()))}return q};
 const tp=(x,u,e)=>{const c=u<-12?-64.5-(-12-u)*.55:u<-9?-63-(-9-u)*.5:-60.5-(10-u)*.13;return Math.min(c,-60.5)-e};
 const o=loft([lp(1.8).map(([x,u])=>[x,-76,-u]),lp(.7).map(([x,u])=>[x,-75.4,-u]),lp(0).map(([x,u])=>[x,-74,-u]),lp(0).map(([x,u])=>[x,tp(x,u,1),-u]),lp(1.2).map(([x,u])=>[x,tp(x,u,0),-u])],blk,{crease:30});cam.add(o);pt('body',o)}
/* blocks with buttons 10 and 11 */
for(const s of [1,-1]){const sec=(u,r)=>{const p=[];for(let i=0;i<36;i++){const t=i/18*PI;p.push([s*32.3+r*Math.cos(t),-49.6+r*Math.sin(t),-u])}return p},o=loft([[6.8,6.2],[7.4,6.9],[9,7.2],[20,7.5]].map(q=>sec(...q)),grn,{crease:34});uvs(o,(x,y,z)=>[x+y,z-y],14);cam.add(o);pt('body',o);
 const w=loft([[-62,1.5],[-60,0],[-50,0],[-42,2]].map(([y,e])=>[[24,12.5],[39.5-e*.5,12.5+e],[42-e,16.5],[42.5-e,22],[24,22]].map(([x,u])=>[s*x,y,-u])),blk,{crease:32});cam.add(w);pt('body',w)}
/* front apron between the blocks */
{const o=loft([[-63.5,1],[-62.5,0],[-52,0]].map(([y,e])=>[[-29,13+e],[-15,11.5+e],[15,11.5+e],[29,13+e],[29,20],[-29,20]].map(([x,u])=>[x,y,-u])),blk,{crease:30});cam.add(o);pt('body',o)}
/* panels at the height of the lens on both sides: barrel-shaped on the POWER side */
const BY=y=>{const t=Math.min(1,Math.abs(y)/33.5);return 61.3-7.3*t*t}; /* outermost line */
const YY=[-33.7,-32.8,-30,-22,-11,0,11,22,30,32.8,33.7];
const EE=y=>Math.abs(y)>33.5?1.5:Math.abs(y)>32.5?.4:0;
const TX=y=>BY(y),PX=y=>BY(y)-3.3;
{const o=loft(YY.map(y=>{const e=EE(y),x=PX(y)-e*.8;return [[45,y,-(16+e)],[47.5,y,-(16.5+e)],[x-3.5,y,-(18+e)],[x-1,y,-(20.5+e)],[x,y,-24],[x,y,-(76-e)],[x-.8,y,-(80.5-e)],[x-3.3,y,-(83.5-e)],[48.5,y,-(87-e)],[45,y,-(87.5-e)]]}),grn,{crease:24});uvs(o,(x,y,z)=>[z+x*.5,y],14);cam.add(o);pt('body',o)}
/* turned terminal block, 30 degrees: N towards the connectors, M across */
const SA=PI/6,cN=Math.cos(SA),sN=Math.sin(SA);const nm=(N,M)=>[N*cN-M*sN,N*sN+M*cN];
const nl=(L0,ys,m=blk,cr=28)=>{const cx=L0.reduce((t,q)=>t+q[0],0)/L0.length,cy=L0.reduce((t,q)=>t+q[1],0)/L0.length,o=loft(ys.map(([y,e])=>L0.map(([N,M])=>{const l=Math.hypot(N-cx,M-cy),r=1-e/l,[u,w]=nm(cx+(N-cx)*r,cy+(M-cy)*r);return [-w,y,-u]})),m,{crease:cr});cam.add(o);pt('body',o);return o};
{/* body of the block; points [u, w] */
 const low=(e,b=0)=>[[51+e,44],[51+e,55-b*.5],[52.5+e,59.5-b*.6],[56+e,63.7-b*.8],[92.5-e*.5,84.7-b-e*.4],[96,85.5-b-e*.6],[99.5-e*.4,84.7-b-e*.6],[101.5-e*.5,82.3-b-e*.6],[112-e*.5,63.9-b*.6-e*.4],[122-e*.7,46],[122-e*.7,40],[60,40]];
 const o=loft([[-76,5,14],[-75.3,3.5,9],[-73.5,2.5,5],[-70,1.7,2.2],[-65,1.3,.3],[-62,1.2,0],[-30,1.2,0],[-25,0,0],[50,0,0],[53.3,.4,0],[54,1.2,1]].map(([y,e,b])=>low(e,b).map(([u,w])=>[-w,y,-u])),blk,{crease:27});cam.add(o);pt('body',o);
 const up=(f,e)=>[[51+f,36],[51+f,55-e],[53+f,59-e],[56+f,62.5-e],[88,81-e],[92,82.3-e],[96,82.3-e],[99.5,81.7-e],[104-e*.3,80.5-e],[112-e*.5,66-e*.5],[126,37],[120,30+e*.3],[60+f,30+e*.4]];
 const o2=loft([[52.5,.6,.6],[53.5,1,0],[60,4,0],[71,8.2,0],[80,13,0],[84,15,1.2],[87.5,17.3,4],[89,18.7,6.5],[89.5,20,9]].map(([y,f,e])=>up(f,e).map(([u,w])=>[-w,y,-u])),blk,{crease:27});cam.add(o2);pt('body',o2);
 /* rear part under the covers */
 for(const [y0,y1,M] of [[-75.5,13.2,-18.5],[13.2,63.2,-31],[63.2,89.3,-31]]){const t=y1>80,fc=loft([[y0,y0<0?1:0],[y0+1,0],[y1-1.3,0],[y1,t?1.3:0]].map(([y,e])=>[[112,M+4],[131-e,M+e],[131-e,t?14:9.5],[128,t?16:11.5],[112,12]].map(([N,q])=>{const [u,w]=nm(N,q);return [-w,y,-u]})),blk,{crease:28});cam.add(fc);pt('body',fc)}
 const f2=loft([-75,62].map(y=>[[40,100],[40,126],[43.5,125.6],[58,117.2],[70,100]].map(([w,u])=>[-w,y,-u])),blk,{crease:28});cam.add(f2);pt('body',f2)}
/* low box on the grip side with the SD card slot */
{const o=loft([[-76,2],[-74.5,.6],[-73,0],[-34,0],[-30,1.5],[-22.5,7],[-21.5,8.5]].map(([y,e])=>[[43,16.5],[58.5-e,16.5],[60-e,18],[60-e,54],[43,54]].map(([w,u])=>[-w,y,-u])),blk,{crease:28});cam.add(o);pt('body',o)}
/* base of the grip thread */
const GX=23.5,GY=1.3;
{const g=F(cam,-44,GY,-GX,[0,0,1],[0,1,0]),q=[[0,24.5],[8,24],[18.5,23.3],[22.3,22.7],[22.5,22],[22.5,20.6],[28.3,20.6],[28.7,20.1],[28.7,18.5]];
 const lg=new T.LatheGeometry(q.map(([h,r])=>new T.Vector2(r*S,h*S)),96);lg.rotateX(PI/2);const o=k.mesh(lg,blk);o.material=o.material.clone();o.material.side=T.DoubleSide;g.add(o);pt('body',o);
 const t=G(g);for(const h of [24,26])put(t,ring(20.9,20.2,.7,bd2),0,0,h);put(t,ring(20,17.6,.6,blk),0,0,28.1);put(t,cyl(17.8,.6,bd2),0,0,20.5);
 for(let i=0;i<20;i++){const a=i/10*PI,m4=i%5==0;const b=box(m4?3.2:1.5,m4?3.4:2.3,1.2,m4?dk:met);b.rotation.z=a-PI/2;const r=m4?16.5:18.7;put(t,b,r*Math.cos(a),r*Math.sin(a),m4?21:28.3)}
 put(t,ring(10.5,9.9,.8,blk),0,0,21);pt('grthread',t,{zoom:8,n:[0,0,1],at:[0,0,28*S]});
 const c=G(t,0,0,21);c.add(cyl(5.7,1.5,blk));put(c,ring(5.3,4.8,.2,k.mat('#e3e6e6')),0,0,1.5);put(c,cyl(3.7,2.5,bd2,{top:3.5}),0,0,1);put(c,cyl(1.8,.2,'#000'),0,0,3.5);put(c,rb(4.8,2.6,1.5,.3,dk),0,5,.8);pt('gripterm',c,{zoom:5.5})}
resolid();
/* ================= lens mount ================= */
{const m=G(cam);const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.5,32.9],[.2,32.7],[0,32.4],[0,27],[.3,26.7],[2,26.6]],sil);pt('mount',sr,{zoom:9,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.5,26.6],[1.5,26],[4,25.9],[10,25.5],[12,25],[30,25]],dk);
 for(const [a0,a1] of [[.7,1.78],[2.8,3.65],[5.05,5.85]]){const q=[];for(let i=0;i<=16;i++){const t=a0+(a1-a0)*i/16;q.push([26.6*Math.cos(t),26.6*Math.sin(t)])}for(let i=16;i>=0;i--){const t=a0+(a1-a0)*i/16;q.push([24.8*Math.cos(t),24.8*Math.sin(t)])}put(m,plate(q,1.3,sil,.1),0,0,-2.9)}
 for(const [x,y] of [[24.5,17.2],[-24.5,17.2],[24.5,-17.2],[-24.5,-17.2]])scr(m,x,y,-.05,1.7,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,cyl(1.25,.25,red),0,29.9,0);pt('index',ix,{zoom:5.5});const ew=put(m,rb(2.2,2.2,.25,.3,k.mat('#eef0ef'),0),11.3,27.5,0);ew.rotation.z=-.3;pt('indexs',ew,{zoom:5.5});
 const pin=G(m,29.6,0,0);pin.add(ring(1.6,1,.12,dk));pin.add(cyl(1,1.1,sil,{top:.8}));pt('lockpin',pin,{zoom:5.5});
 const c=G(m);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-122+i*64/20)*PI/180;a.push([24.9*Math.cos(t),24.9*Math.sin(t)]);b.unshift([19*Math.cos(t),19*Math.sin(t)])}put(c,plate([...a,...b],3.2,dk,.1),0,0,-9)}for(const px of [-8.3,-6.1,-4,-.5,1.8,4.1,6.4,8.5]){const x=px,y=-Math.sqrt(22.9**2-x*x);put(c,cyl(.75,1.2,gold,{top:.5}),x,y,-5.8)}pt('contacts',c,{zoom:6,at:[0,-22*S,-5*S],n:[0,.1,1]});
 {const cp=G(m,0,0,.2),cb=new T.Group;cb.add(cyl(33.5,5.5,k.mat('#17181a',{roughness:.7}),{top:32.5,seg:80}));put(cb,ring(29,28,.5,bd2),0,0,5.5);for(let i=0;i<72;i++){const a=i/36*PI,b=box(1,1.2,4.5,blk);b.rotation.z=a;put(cb,b,33.3*Math.cos(a),33.3*Math.sin(a),2.5)}cp.add(cb);pt('bodycap',cb,{zoom:9});k.extra('cap',cp)}
 /* light trap and sensor in the focal plane, 44 mm behind the mount; size from the product page */
 {const oc=(a,b,c)=>[[a-c,b],[a,b-c],[a,-b+c],[a-c,-b],[-a+c,-b],[-a,-b+c],[-a,b-c],[-a+c,b]],w1=k.mat('#0c0d0e',{roughness:.8}),q=holed(oc(26,26,8),oc(18.5,14.3,4.5).reverse(),2,w1,.1);put(m,q,0,0,-16);const q2=holed(oc(18.9,14.7,4.5),oc(15.5,10.2,1.5).reverse(),1,w1,.1);put(m,q2,0,0,-30);const tn=new T.Mesh(new T.BoxGeometry(44*S,36*S,34*S),new T.MeshBasicMaterial({color:0x020203,side:T.BackSide}));put(m,tn,0,0,-28);
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18,emissive:new T.Color('#0a3a44').convertSRGBToLinear()}),g=new T.Group;put(g,frame(31,18.8,.6,2.3,1,k.mat('#0a1512')),0,0,0);const s=box(24.6,13.8,.3,sm);s.material=sm;put(g,s,0,0,.2);put(m,g,0,0,-44);pt('sensor',g,{zoom:7,n:[0,0,1]})}}
/* lens release */
{const mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])],g=G(cam,0,0,-1.3);g.add(plate(mir([[36.7,6.5],[37.5,7.7],[45.3,7.7],[46,6.5]]),1.5,bd2,.3));put(g,plate(mir([[37.4,6],[38.2,7],[41.8,7],[43.5,4.5],[44.3,1.5]]),3.2,btn,.7),0,0,1.3);pt('release',g,{zoom:6,at:[41*S,0,4*S],n:[.5,.1,1]})}
/* front: buttons 10 and 11, marks, microphone */
{for(const [x,n,id,s] of [[-32.3,10,'b10','PUSH AUTO IRIS'],[32.3,11,'b11','ONE-SHOT AF']]){const g=G(cam,x,-49.9,-6.3);g.add(ring(6.2,4.9,.9,blk));g.add(rnd(g,0,0,.2,4.3,n,{h:3}));pt(id,g,{zoom:5});const t=G(cam,x>0?31.5:-31.8,-58.5,-12.25);t.add(txt(s,1.4))}
 const e=snap([27,57.7,40],[0,0,-1],[0,1,0],.1);e.add(rb(8,8,.2,.8,k.mat('#a80805',{roughness:.45}),.05));put(e,txt('C',5),0,0,.24);const e2=snap([16.8,60,40],[0,0,-1],[0,1,0],.15);e2.add(txt('EOS',2.7));
 const q=snap([-21.9,60,40],[0,0,-1],[0,1,0],.05);q.add(ring(4.5,4.3,.03,bd2));for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])put(q,cyl(.6,.05,flat('#000'),{seg:14}),x*1.5,y*1.5,0);pt('mic',q,{zoom:4.5})}
/* SD card cover on the front of the low box: hinge line on its outer edge */
{const cm=k.mat('#0d0e0f',{roughness:.6}),mk=()=>{const g=new T.Group;put(g,plate([[-6.7,-21],[6.7,-21],[6.7,18.5],[4,21.5],[-6.7,21.5]].map(([x,y])=>[x,y]),2.2,cm,.5),0,0,0);put(g,rb(1.5,24,.6,.5,cm,.2),-7,-4,.2);const t=txt('SD CARD',1.9);t.rotation.z=-PI/2;put(g,t,0,0,2.27);return g};
 const c=G(cam,-52.7,-54.7,-16.5),a=mk();c.add(a);pt('sdcover',a,{zoom:6.5});k.extra('cards',a,true);
 const o=G(cam,-59.6,-54.7,-16.3),f=new T.Group,b=mk();put(f,b,6.7,0,0);f.rotation.y=-1.95;o.add(f);pt('sdcover',f,{zoom:7,n:[0,0,1]});k.extra('cards',o);
 /* slot behind it, after the picture on p. 16 */
 const s=G(cam,-52.7,-54.7,-16.3);s.add(rb(12.5,41,.15,1,pn,.02));put(s,plate([[-2.6,16.5],[2.2,16.5],[2.2,-14.5],[-2.6,-14.5],[-2.6,-9],[-1.4,-9],[-1.4,-5],[-2.6,-5],[-2.6,1],[-1.4,1],[-1.4,5],[-2.6,5]].reverse(),.12,flat('#000'),0),0,0,.16);for(let i=0;i<9;i++)put(s,box(1.3,.6,.06,gold),1.2,12-i*2.5,.3);{const l=G(s,2,-17.8,.18);line(l,[[-1.7,-1],[1.7,-1],[1.7,1],[-1.7,1],[-1.7,-1]],.25,.02);line(l,[[-1.7,1.9],[.5,1.9]],.25,.02)}pt('sdslot',s,{zoom:6});k.extra('cards',s);
 const l=G(R,-29,-60.5,59.95);l.add(ring(2.5,1.9,.3,blk));const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),d=cyl(1.9,.2,m);d.traverse(q=>q.userData.ink=1);l.add(d);pt('sdlamp',l,{zoom:5});S1.push(s=>m.color.set(s.pw!==false&&s.sdl?(s.sdl=='red'?'#ff3b30':'#2fd05a'):'#6b7073'))}
/* ================= side with the POWER switch ================= */
const LS=(u,y,l=0)=>snap([95,y,-u],[-1,0,0],[0,1,0],l),lp=(s,u,y,h=1.9,l=.12)=>{const g=LS(u,y,l);g.add(txt(s,h));return g};
const on=(u,y,l=0)=>{const x=at(XL,y);return snap([x+20,y+11.8,-u],[-20,-11.8,0],[0,1,0],l)};/* point on the sloped shoulder */
const w1=k.mat(ink),inv=(g,s,w,h=1.75)=>{g.add(rb(w,h*1.55,.05,.4,w1,0));const t=txt(s,h,{color:'#141517'}),tw=t.geometry.parameters.width*t.scale.x/S;t.scale.x*=Math.min(1,(w-.3)/tw);put(g,t,0,0,.09)};
const glow=[];/* rings that the illumination button lights */
{/* curved tray with the buttons and the air intake, and the step in front of it with the ND buttons */
 const Y=[-30.5,-29.7,-25,-19,-13,-6.5,0,6.5,13,19,25,30,30.8],tray=(ua,ub)=>{const o=loft(Y.map((y,i)=>{const e=i==0||i==12?1.4:i==1||i==11?.4:0,x=TX(y)-1.8-e*.6,m=PX(y)-1;return [[m,y,-(ua+e)],[x-1,y,-(ua+e)],[x,y,-(ua+1+e)],[x,y,-(ub-1-e)],[x-1,y,-(ub-e)],[m,y,-(ub-e)]]}),blk,{crease:22});cam.add(o);pt('body',o)};
 tray(26.7,54);tray(62.3,66);
 const n=loft([-18.3,-17.5,-13,-6,1,8,14,19.7,20.5].map((y,i)=>{const e=i==0||i==8?1.3:0,x=TX(y)-.7-e*.6,m=PX(y)-1;return [[m,y,-(18.3+e)],[x-1.5,y,-(18.3+e)],[x,y,-(20+e)],[x,y,-(33-e)],[x-1.2,y,-(34.2-e)],[m,y,-(34.2-e)]]}),blk,{crease:22});cam.add(n);pt('body',n);
 for(const y of [19.5,1,-17.5]){const o=loft([y-5.8,y-5.2,y,y+5.2,y+5.8].map((q,i)=>{const e=i%4?0:.7,x=TX(q)-2.3-e*.5,m=PX(q)-1;return [[m,q,-64],[x,q,-64],[x,q,-(79.5-e)],[x-.8,q,-(80.7-e)],[m,q,-(80.7-e)]]}),blk,{crease:22});cam.add(o);pt('body',o)}resolid();
 /* air intake: dark channel with 13 ribs that follow the curve */
 {const g=G(cam),q=loft(Y.slice(1,-1).map(y=>{const x=PX(y)+.1;return [[x-1,y,-54],[x,y,-54],[x,y,-62.3],[x-1,y,-62.3]]}),flat('#020203'),{crease:20});q.traverse(o=>o.userData.ink=1);g.add(q);for(let i=0;i<14;i++){const y=28.6-i*4.33;g.add(loft([y-1,y-.8,y+.8,y+1].map((q,j)=>{const x=TX(q)-1.7-(j%3?0:.3);return [[x-3,q,-53.5],[x-.5,q,-53.5],[x,q,-54.5],[x-.3,q,-56.3],[x-1.5,q,-57.8],[x-1.5,q,-58.5],[x-.3,q,-60],[x,q,-61.8],[x-.5,q,-62.8],[x-3,q,-62.8]]}),blk,{crease:26}))}pt('intake',g,{zoom:6.5,n:[1,.05,.1],at:[57*S,0,-58*S]});const t=LS(51.3,0,.1),x=txt('AIR INTAKE',1.5);x.rotation.z=PI/2;x.material.color.set('#7d8285');t.add(x)}
 for(const [u,y,id,s] of [[43.3,23,1,'MAGN.'],[43.3,8,2,'PEAKING'],[43.3,-6,3,'ZEBRA'],[43.3,-21,4,'WFM'],[75,19.5,5,'ISO/GAIN'],[75,1,6,'SHUTTER'],[75,-17.5,7,'S&F FRAME\nRATE']]){const g=LS(u,y,-.1);g.add(rnd(g,0,0,0,4,id,{h:3}));pt('b'+id,g,{zoom:5});const t=lp(s,u<50?43.3:id==7?72:71.7,y+(u<50?7:id==7?8.5:7.3),id==7?1.55:1.75);t.children[0].scale.x*=.92}
 for(const [y,s,id] of [[7.7,'+','ndp'],[-5.7,'−','ndm']]){const b=LS(27.3,y,-.1);b.add(ring(5.3,4,.8,blk));b.add(cyl(3.8,1.3,btn,{top:3.5}));line(b,[[-1.3,0],[1.3,0]],.45,1.36);if(s=='+')line(b,[[0,-1.3],[0,1.3]],.45,1.36);pt(id,b,{zoom:5})}
 lp('ND FILTER',27.3,16,1.7).children[0].scale.x*=.9;
 for(const [u,y] of [[33,63],[108,58],[104,-29],[27.5,-28]])scr(u==33?on(u,y-1,-.1):LS(u,y,-.1),0,0,0,1.5,bd2)}
{/* raised edge round the big field */
 const q=[[17,40],[21,37.5],[87,37.5],[92.5,36],[94,31],[94,-40.5],[92.5,-45.5],[87,-47.5],[17,-47.5]],p=round(rc(q,1.5,3),0),m=k.mat('#101112',{roughness:.55});for(let i=0;i<p.length-1;i++){const [a,b]=[p[i],p[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/12));for(let j=0;j<n;j++){const A=[a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n],Z=[a[0]+(b[0]-a[0])*(j+1)/n,a[1]+(b[1]-a[1])*(j+1)/n],xa=at(XL,A[1])+.08,xz=at(XL,Z[1])+.08;tube(cam,[[xa,A[1],-A[0]],[xz,Z[1],-Z[0]]],.32,m)}}
 const b=lp('4K',31,-39.3,2.9);line(b,[[-4.2,2.5],[4.2,2.5],[4.2,-2.5],[-4.2,-2.5],[-4.2,2.5]],.3,.02);lp('EOS  C300',69.5,-38.2,2.9);lp('Mark II',73.5,-42.6,2.1);const c=LS(84,-40,.1);c.add(rb(6.8,6.8,.15,.7,k.mat('#a80805',{roughness:.45}),.04));put(c,txt('C',4.5),0,0,.2)}
/* knurled dials */
const kn=(p,r,h,n,m=btn)=>{const g=G(p);g.add(cyl(r,h,m,{top:r-.8,seg:72}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=rb(1,r*PI/n*.95,h-.8,.3,blk,.1);b.rotation.z=a;put(g,b,(r-.05)*Math.cos(a),(r-.05)*Math.sin(a),0)}return g};
{const g=LS(104,23,-.6);g.add(ring(14.3,13.1,1.1,blk));const w=kn(g,12.7,6.2,32);put(w,ring(9.5,8.9,.4,bd2),0,0,6.1);put(w,ring(8.3,5.2,.9,blk),0,0,6.1);const c=G(g,0,0,5);c.add(cyl(4.9,2.3,btn,{top:4.6}));put(c,ring(4.3,3.9,.05,bd2),0,0,2.3);S1.push(s=>w.rotation.z=-(s.sd||0)*.2);pt('select',g,{zoom:6.5});const t=lp('SELECT/',113.5,39,1.8),t2=lp('SET',115.3,36.2,1.8);
 const d=LS(104,-7,-.6);d.add(ring(10.6,9.7,1.1,blk));const v=kn(d,9.3,6,26);put(v,ring(6.6,6.2,.3,bd2),0,0,6);S1.push(s=>v.rotation.z=-(s.cd||0)*.25);pt('cdial',d,{zoom:6});
 const i=LS(104,47,-.2);i.add(ring(5.5,4.3,.9,blk));i.add(cyl(4.1,1.3,btn,{top:3.8}));put(i,ring(1.15,.85,.04,w1),0,.2,1.31);for(let j=0;j<8;j++){const a=j*PI/4;line(i,[[1.9*Math.cos(a),.2+1.9*Math.sin(a)],[2.6*Math.cos(a),.2+2.6*Math.sin(a)]],.28,1.34)}pt('illum',i,{zoom:5})}
/* START/STOP, WB */
{const r=LS(43.3,-57,-.4);r.add(ring(8,6.3,1.1,blk));r.add(ring(6.1,4.7,1.6,bd2));r.add(cyl(4.6,2.6,red,{top:4.1}));pt('rec',r,{zoom:5});lp('START/',30.3,-52.3,1.8);lp('STOP',29.6,-55.4,1.8);
 const f=LS(87.5,-57,-.2);f.add(plate(rc([[-10.5,-5.8],[10.5,-5.8],[13.2,-2.2],[13.2,5.3],[-13.2,5.3],[-13.2,-2.2]],3),.9,blk,.3));for(const [x,id,o] of [[-7.5,'wb',0],[7.5,'wbset',1]]){const b=G(f,x,0,.6);b.add(ring(4.9,4,.5,bd2));b.add(cyl(3.8,1.2,btn,{top:3.4}));if(o)put(b,ring(1.1,.75,.05,w1),0,0,1.2);pt(id,b,{zoom:5})}
 lp('WB',69.5,-52.7,1.85);const p=LS(69.5,-60,.12);p.add(plate([[-2.4,.9],[-.8,0],[-2.4,-.9]].reverse(),.03,w1,0));line(p,[[-.3,-.8],[.4,.9]],.24,.03);for(const q of [1.2,2.1])line(p,[[q,-.8],[q,.8]],.42,.03);
 const i=LS(106.5,-53,.12);i.add(plate([[-.8,1.5],[.8,1.5],[.8,.2],[-.8,.2]].reverse(),.03,w1,0));for(const s of [1,-1])i.add(plate([[s*1.8-.9,-1.1],[s*1.8+.9,-1.1],[s*1.8,.2]],.03,w1,0));line(i,[[-2.4,-1.3],[2.4,-1.3]],.22,.03);const q=LS(107.5,-60,.12);q.add(txt('INDEX/',1.7));const z=LS(113,-60,.12);z.add(box(1.5,1.5,.03,w1))}
/* ---- shoulder ---- */
{const h=snap([57.6,73,-43.3],[-20,-13,0],[0,1,0],-1);h.add(cyl(2.7,7.5,btn));put(h,cyl(5.2,2.7,btn,{top:4.9}),0,0,6.3);put(h,cyl(2.5,.3,bd2),0,0,8.9);pt('hook',h,{zoom:5.5,at:[0,0,8*S]});const f=on(43.5,56.5,.12);f.add(ring(1.25,.95,.03,w1));line(f,[[0,-2.3],[0,2.3]],.32);pt('focal',f,{zoom:4.5});
 /* POWER switch: a round knob with a raised bar */
 const g=on(84,56.5,-.6);put(g,cyl(8.7,1.2,blk,{top:8.4,seg:64}),0,0,0);const w=G(g,0,0,1);w.add(cyl(7.9,1.8,btn,{top:7.5,seg:64}));put(w,plate(rc([[-7.7,2.3],[7.7,2.3],[7.7,-2.3],[-7.7,-2.3]].reverse(),1.3),4.2,btn,.7),0,0,1.2);put(w,box(3.2,.5,.08,w1),-5,.3,5.35);
 S1.push(s=>w.rotation.z=s.lock?-1.3:s.pw===false?0:s.md=='media'?.72:-.72);pt('power',g,{zoom:5.5});
 inv(on(71,67,.12),'POWER',10);on(69,62.5,.12).add(txt('CAMERA',1.7));on(71.7,56.5,.12).add(txt('OFF',1.7));on(70.5,50.5,.12).add(txt('MEDIA',1.7));for(const [u,y] of [[75.5,62.5],[74.8,56.5],[75.5,50.5],[84,65.8]])dot(on(u,y,.1),0,0,.45);
 const l=on(84,67.3,.12);l.add(rb(2.2,1.7,.05,.2,w1,0));line(l,[[-.7,.8],[-.7,1.9],[.7,1.9],[.7,.8]],.32);{const a=on(78.5,65.7,.1);line(a,[[-2,-1.3],[-1,-.2],[1,.7],[2.5,.9]],.25)}}
/* strap mounts and bracket sockets on the cabinet */
for(const s of [1,-1]){const id=s>0?'strapl':'strapr',u=s>0?81:87,h=snap([s*60,75,-u],[-s,0,0],[0,1,0],-.1);h.add(frame(19,4.5,1.6,1.2,1.5,k.mat('#17191b',{metalness:.35,roughness:.45})));h.add(rb(16.5,2.2,.15,.8,flat('#000'),0));pt(id,h,{zoom:5.5,n:[0,.25,1]});
 const q=snap([s*60,s>0?81:81,-36.3],[-s,0,0],[0,1,0],-1);q.add(ring(8,6.8,1.9,blk));q.add(ring(6.8,3.9,1.3,bd2));q.add(ring(4,3,1.8,nik));q.add(cyl(3,.9,flat('#000')));pt('bsock',q,{zoom:5.5})}
/* rear tally lamp, in the rear corner */
{const lm=new T.MeshBasicMaterial({color:'#8d9295',toneMapped:false}),o=loft([[47,.4],[47.7,0],[51.3,0],[52,.4]].map(([y,e])=>{const b=at(XL,y)+.25-e*.5,s=at(RS,y),r=at(RU,y)+.2-e*.5;return [[b-1.9,y,-(s+.3)],[b-4,y,-(s+(r-s)*.72+.2)],[b-6.4,y,-(r+.2)],[b-9,y,-(r+.2)],[b-9,y,-(r-3)],[b-6.5,y,-(r-4)],[b-4.5,y,-s]]}),lm,{crease:20});o.traverse(q=>q.userData.ink=1);cam.add(o);const lg=G(cam);lg.attach(o);pt('tally',lg,{zoom:5,at:[37*S,49.5*S,-122*S],n:[.7,.15,-.8]});S1.push(s=>lm.color.set(s.pw!==false&&s.rec&&s.tl!=='Off'?'#ff3b30':'#8d9295'))}
resolid();
/* ================= rear ================= */
const cvm=k.mat('#121315',{roughness:.7}),bat=k.mat('#0b0c0d',{roughness:.55});
const ES=(w,y,l=0)=>snap([-w,y,-170],[0,0,1],[0,1,0],l),ep=(s,w,y,h=1.9,l=.12)=>{const g=ES(w,y,l);g.add(txt(s,h));return g};
const jring=(g,r,z=.45)=>{const m=k.mat('#8b9092');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.7,-.45],[.7,-.45],[0,.7]],.05,m,0);t.rotation.z=a-PI/2;put(g,t,r*Math.cos(a),r*Math.sin(a),z)}};
const joy=(g)=>{g.add(ring(7.2,6.5,.8,blk));g.add(cyl(6.5,.4,bd2));jring(g,5.2);g.add(cyl(3.7,1.6,btn,{top:3.4}));g.add(ring(3.4,2.1,2.2,btn));put(g,cyl(2.1,.1,'#1d1f22'),0,0,1.7);put(g,cyl(.55,.1,k.mat('#8b9092')),0,0,1.82)};
{const top=(id,w,y,f)=>{const g=ES(w,y,-.05);f(g);pt(id,g,{zoom:5})};
 top('b8',-27,55,g=>g.add(rnd(g,0,0,0,3.5,8,{h:2.8})));ep('FUNC.',-27,48.7,1.7);top('b9',-27,43.2,g=>g.add(rnd(g,0,0,0,3.5,9,{h:2.8})));
 top('joy',-34.5,30.5,joy);top('cancel',-34.5,14.5,g=>g.add(rnd(g,0,0,0,3.7,'')));ep('CANCEL',-34.5,21.2,1.75);top('menu',-34.5,.5,g=>g.add(rnd(g,0,0,0,3.7,'')));ep('MENU',-34.5,7.3,1.75);
 top('slotsel',40.8,.6,g=>g.add(rnd(g,0,0,0,3.7,'')));ep('SLOT SELECT',40.3,8,1.75).children[0].scale.x*=.88}
/* ---- rear panel: segment display that shows what the practice camera is set to ---- */
{const g=ES(3.3,47.3,-.1);g.add(rb(47.5,26.5,.8,1.5,blk,.3));put(g,rb(45,24,.2,.8,k.mat('#040506',{roughness:.15,metalness:.2}),.03),0,0,.75);
 const sc=k.screen(42*S,21.5*S,840,(c,W,H,s)=>{c.save();c.setTransform(W/420,0,0,H/215,0,0);let q;try{q=s.lcd?JSON.parse(s.lcd):window.C3M2_LCD.start()}catch(e){q=window.C3M2_LCD.start()}window.C3M2_LCD.panel(c,q,s.pw===false);c.restore()});put(g,sc,0,0,.980);pt('panel',g,{zoom:6})}
/* ---- CFast card slots with their two covers ---- */
{const Z=129.5,sc=(up)=>{/* the two covers share an S-shaped edge */const c=[[-27.8,3.8],[-8.5,3.8],[-5,4.3],[-2,5.7],[2,9],[5,10.3],[8.5,10.7],[32.2,10.7]];return up?rc([...c.map(([w,y])=>[w,y+.15]),[32.2,25.5],[21.7,25.5],[-17.2,25.5],[-27.8,25.5]],.6,2):rc([...c.map(([w,y])=>[w,y-.15]).reverse(),[-27.8,-10.8],[32.2,-10.8]],.6,2)},
 cover=up=>{const g=new T.Group,p=plate(up?sc(1):sc(0),3,bat,.6);g.add(p);put(g,rb(38.8,6.3,2.6,.6,bat,.4),2.2,up?28.5:-14.2,0);
  const w=up?-3:7,y=up?17.7:-3.2,f=G(g,w,y,2.8);f.add(rb(19.5,8,.35,3.8,blk,.15));put(f,rb(18,6.5,.05,3.2,dk,0),0,0,.33);const n=G(f,up?-1.5:1.5,0,.35);n.add(rb(13.5,6,1.3,2.8,btn,.4));for(let i=0;i<6;i++)put(n,rb(.45,4,.35,.2,blk,.05),(up?-4.2:-.3)+i*.95,0,1.2);{const t=plate(up?[[4,.95],[5.5,0],[4,-.95]].reverse():[[-4,.95],[-5.5,0],[-4,-.95]],.05,w1,0);put(n,t,0,0,1.31)}
  const sq=G(g,up?16.5:-13,up?17.7:-3.2,2.86);sq.add(rb(6.8,6.3,.12,.8,k.mat('#0a1416',{roughness:.1,metalness:.35}),.02));
  const l=G(g,up?-21:25.4,up?9.7:4.8,3);const hd=cyl(1.9,.05,flat('#000'));put(l,hd,0,0,0);const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),d=cyl(1.5,.12,m);d.traverse(q=>q.userData.ink=1);l.add(d);const i=up?0:1;S1.push(s=>m.color.set(s.pw!==false&&(s.cfl||[])[i]?(s.cfl[i]=='red'?'#ff3b30':'#2fd05a'):'#6b7073'));
  const t=G(g,up?-14.3:15.2,up?9.7:4.7,3.06);t.add(txt('CFast',1.8));const ab=G(g,up?-8.9:20.8,up?9.7:4.7,3.05);ab.add(rb(2.3,2.3,.04,.4,w1,0));put(ab,txt(up?'A':'B',1.7,{color:'#141517'}),0,0,.07);
  return [g,f,l]};
 for(const [up,id] of [[1,'a'],[0,'b']]){const [d1,f1,l1]=cover(up),c=G(E,0,0,Z);c.add(d1);pt('cfcover'+id,d1,{zoom:6,at:[(up?22:-20)*S,(up?21:-8)*S,3*S]});pt('cfsw'+id,f1,{zoom:5});pt('cflamp'+id,l1,{zoom:4.8});k.extra('cards',d1,true);
  const o=G(E,0,up?31.5:-17.2,Z+1.5),f=new T.Group,[d2]=cover(up);put(f,d2,0,up?-31.5:17.2,-1.5);{const i=G(f,2.2,up?-13.5:4.7,-1.6);put(i,rb(50,up?11:11,.5,1,dk,.1),0,up?-3:-1,-.35);put(i,plate(up?[[-3,3.5],[-3,-2],[-7,-2],[-7,-4.5],[0,-4.5],[0,3.5]].reverse():[[3,-3.5],[3,2],[7,2],[7,4.5],[0,4.5],[0,-3.5]].reverse(),1.2,btn,.2),up?-3:9,0,-1.4)}f.rotation.x=up?-2.55:2.5;o.add(f);pt('cfcover'+id,f,{zoom:7,n:[0,up?-.3:.3,1]});k.extra('cards',o)}
 /* hinge beds */
 for(const y of [34,-19])put(E,rb(38.5,1.5,1,.5,dk,.1),2.2,y>0?32.3:-17.9,Z-.7);
 /* behind the covers, after the picture on p. 17 */
 const I=G(E,0,0,Z-.05);k.extra('cards',I);I.add(plate(rc([[-27.8,-10.8],[32.2,-10.8],[32.2,25.5],[-27.8,25.5]],1),.2,pn,.03));const C=[[-25.4,6.5],[-3,6.5],[1,8],[4.5,11.5],[8,13.4],[30.2,13.4]];put(I,plate(rc([...C,[30.2,23.5],[-25.4,23.5]],.8),.5,bat,.1),0,0,.15);put(I,plate(rc([[-25.4,-8.2],[30.2,-8.2],[30.2,8.8],[8,8.8],[4,7.3],[.5,3.5],[-3,1.7],[-25.4,1.7]],.8),.5,bat,.1),0,0,.15);
 for(const [y,id] of [[18.1,'a'],[-3.1,'b']]){const s=G(I,-1.2,y,.66);s.add(rb(40.7,3.7,.06,.3,flat('#000'),0));for(let i=0;i<24;i++)if(i!=8)put(s,box(.55,.7,.05,gold),-17+i*1.45,.5,.08);pt('cfslot'+id,s,{zoom:5.5});const r=G(I,24.7,y,.66);put(r,rb(8,3.6,.06,.3,flat('#000'),0),0,0,0);put(r,rb(2.7,5.2,.9,.4,btn,.2),-2.5,0,.05);put(r,rb(5.5,3,.9,.4,btn,.2),1,0,.05);pt('cfrel'+id,r,{zoom:5})}
 const l0=G(I,-20.9,10.2,.66);l0.add(cyl(1.3,.05,flat('#6b7073')));const l2=G(I,25.4,5.3,.66);l2.add(cyl(1.3,.05,flat('#6b7073')))}
/* ---- battery compartment; its depth follows from the length of the battery ---- */
{const g=G(cam),X=[-32,44.1],Y=[-65.4,-22.2],hole=[[X[0],Y[0]],[X[1],Y[0]],[X[1],Y[1]],[X[0],Y[1]]];{const q=F(g,0,0,-126.8,[-1,0,0],[0,1,0]);q.add(holed([[-41.5,-19.3],[48,-19.3],[48,-74.5],[-36,-74.5]].reverse(),hole.slice().reverse(),1.2,blk,.2))}
 const U0=79,bx=(w,h,d,x,y,u)=>put(g,box(w,h,d,bat),x,y,-u),mx=-(X[0]+X[1])/2,my=(Y[0]+Y[1])/2,W=X[1]-X[0],H=Y[1]-Y[0];bx(W+2,H+2,1,mx,my,U0-.5);bx(W+2,1,48,mx,Y[1]+.5,103);bx(W+2,1,48,mx,Y[0]-.5,103);bx(1,H,48,-X[0]+.5,my,103);bx(1,H,48,-X[1]-.5,my,103);
 const bc=G(E,0,0,U0);for(const y of [-29.7,-34,-53.8,-58.2]){put(bc,rb(7.3,3.4,.5,1.7,dk,0),-19.5,y,0);for(const x of [-20.8,-18])put(bc,ring(1.2,.6,.8,k.mat('#c9cdca')),x,y,0)}for(const y of [-38.3,-43.4])put(bc,box(5.3,2.8,4,nik),-27.6,y,2);put(bc,box(15.5,3.2,24,bat),-24,-48.5,12);put(bc,rb(12.8,12.7,.8,.4,k.mat('#15171a'),.1),23.7,-43.7,0);for(const [x,y,w] of [[17,-26.5,45],[13,-61.2,54]])put(bc,rb(w,1,.8,.4,bat,.1),x,y,.2);pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[0,-43*S,2*S]});
 /* battery BP-A30, 41.5 x 45.1 x 69.7 mm */
 const b=G(E,6.3,-43.8,U0+.1);put(b,rb(69.7,41.5,45,2.5,k.mat('#17181a',{roughness:.55}),.6),0,0,0);const fc=G(b,0,0,45.05),gy=k.mat('#8d9295');put(fc,rb(52,29,.08,.8,k.mat('#202225',{roughness:.7}),.01),-4.5,-2,0);put(fc,rb(52,8,.12,.8,k.mat('#d9dcdb'),.01),-4.5,-12.3,.02);put(fc,txt('BP-A30',3.6,{color:'#17181a'}),-19,-12.3,.2);for(let i=0;i<4;i++)put(fc,cyl(.75,.08,gy),-14+i*4,1,.1);put(fc,ring(5,4.6,.1,w1),13.3,.8,.08);put(fc,txt('CHECK',1.35),13.3,7.3,.13);pt('battery',b,{zoom:8,n:[0,.1,1],at:[0,0,45*S]});k.extra('empty',b,true);
 /* RELEASE latch, left of the opening */
 const r=G(E,-34.3,-29.2,127.5);k.extra('batt',r);r.add(rb(4.6,9.6,2,1.2,btn,.4));line(r,[[.6,2.8],[.6,-2.2]],.5,2.05);r.add(plate([[.8,-3],[.8,.3],[-1,-.8]].reverse(),2.08,w1,0));pt('battrel',r,{zoom:5});const t=G(E,-35.3,-45.5,128.12),x=txt('RELEASE',1.6);x.rotation.z=PI/2;t.add(x);k.extra('batt',t);
 /* cover: closed, and swung down on its hinge */
 const lw=y=>at([[-76,-33.5],[-66,-34.5],[-40,-38.5],[-19.7,-41.4]],y),mk=()=>{const q=new T.Group,P=[[-76,128.3,1],[-75.4,129.7,.3],[-73,130.3,0],[-49.2,131.7,0],[-48.7,131.3,0],[-48,131.3,0],[-47.5,132,0],[-44.2,133.5,0],[-43.7,133.2,0],[-43,133.2,0],[-42.5,134.2,0],[-36,136,0],[-27,137.4,0],[-21.5,137.9,0],[-20.4,137.5,.3],[-19.7,136.5,1]];
   q.add(loft(P.map(([y,u,e])=>[[lw(y)+e,125.5],[lw(y)+e,u-1.5],[lw(y)+e+1.2,u-.3],[lw(y)+e+3,u],[45.5-e,u],[47.5-e,u-.3],[48.5-e,u-1.5],[48.5-e,125.5]].map(([w,z])=>[w,y,z])),bat,{crease:26}));
   put(q,rb(45.5,6.5,2.5,.8,bat,.4),8.2,-72.7,127.9);
   const s=G(q,2,-32.5,136.2);s.add(plate(rc([[-6.5,6.5],[-6.5,-5.2],[-4.8,-7],[4.8,-7],[6.5,-5.2],[6.5,6.5]],1.5),.9,blk,.2));const n=G(s,0,2.2,.8);n.add(rb(11.5,3.2,1.3,1.3,btn,.4));{const t=plate([[-1.2,.6],[1.2,.6],[0,-.8]].reverse(),.05,w1,0);put(s,t,0,-1.6,.92)}const t=txt('BATT. OPEN',1.7);const tt=G(q,2,-39.7,135.7);tt.rotation.x=.26;tt.add(t);for(const x of [-27.5,37.5]){const a=G(q,x,-38.7,135.2);a.rotation.x=.27;a.add(rb(7,2.9,.35,1.4,blk,.1))}return [q,s]};
 const c=G(E),[a,sa]=mk();c.add(a);pt('battcover',a,{zoom:7,at:[20*S,-55*S,132*S],n:[0,.05,1]});pt('battsw',sa,{zoom:5});k.extra('batt',a,true);const o=G(E,0,-75,127.5),f=new T.Group,[b2]=mk();put(f,b2,0,75,-127.5);f.rotation.x=1.75;o.add(f);pt('battcover',f,{zoom:8,n:[0,.8,1]});k.extra('batt',o)}
resolid();
/* ================= terminals on the turned block ================= */
const TF=F(cam,0,0,0,[-cN,0,sN],[0,1,0]),/* rear face: local x = M, z = N */
 SF=F(cam,0,0,0,[sN,0,cN],[0,1,0]);/* its side: local x = -N, z = M */
const PXM=x=>(x-333)*.126-4.1;
{/* rubber covers: a slab with one or two round caps, and a small lug on the outer edge */
 const C=(ids,q,z1,f,lug=8)=>{const g=G(TF);put(g,plate(q,z1-131.5,cvm,.9),0,0,131);const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),mx=Math.max(...xs),my=(Math.min(...ys)+Math.max(...ys))/2;put(g,rb(1.8,lug*1.6,3,.6,cvm,.3),mx+.4,my,131.2);pt('tcover',g,{zoom:7,at:[(mx-8)*S,my*S,z1*S],n:[0,0,1]});f(G(g,0,0,z1));k.extra('open',g,true);if(ids)k.extra('mon',g,true)},
 R4=(x0,y0,x1,y1,r=1.5)=>rc([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],r),
 cap=(g,id,x,y,h,r0,s,hh=1.9)=>{const c=G(g,x,y,-.300);c.add(cyl(r0,.900,cvm,{seg:56,top:r0-.5}));put(c,cyl(r0*.78,h,cvm,{seg:56,top:r0*.74}),0,0,.300);const t=txt(s,hh);t.scale.x*=Math.min(1,r0*1.36/(t.geometry.parameters.width*t.scale.x/S));put(c,t,0,0,h+.360);pt(id,c,{zoom:5})};
 C(1,rc([[-31,64.7],[-8.7,64.7],[-8.7,89],[-27,89],[-31,85]],1.5),138,g=>cap(g,'video',-19.1,77,1.8,8.6,'VIDEO'));C(1,rc([[-8.3,64.7],[13.7,64.7],[13.7,85],[9.7,89],[-8.3,89]],1.5),138,g=>cap(g,'audio',3.6,77,1.8,8.6,'AUDIO'));
 C(0,R4(-10.8,21,9.3,63),135.7,g=>{cap(g,'genlock',-3,49.5,7.5,8,'G-LOCK/\nSYNC',1.7);cap(g,'timecode',-3,32,7.5,8,'TIME CODE',1.7)});C(0,R4(-14.5,-19.7,9.3,20.5),135.7,g=>{cap(g,'mon',-3,8,7.5,8,'MON.');cap(g,'recout',-3,-9.5,7.5,8,'REC OUT')});
 C(0,rc([[-31.5,13.7],[-14,13.7],[-14,59],[-16,63],[-31.5,63]],1.5),139.7,g=>{const t=G(g,-23.2,48.5,.050);{const a=[];for(let i=0;i<=14;i++){const t0=PI*i/14;a.push([1.9*Math.cos(t0),2.3*Math.sin(t0)])}line(t,a,.38,.02);for(const s of [1,-1])put(t,rb(1,2.3,.03,.3,w1,0),s*1.7,-1,0)}pt('phones',t,{zoom:5});const r=G(g,-23.2,31,.100);r.add(txt('REMOTE',1.9));pt('remote',r,{zoom:5})},12);
 C(0,R4(-13.5,-52,9.3,-20.3),139,g=>{const h=G(g,-1.9,-36.5,.100);h.add(txt('HDMI',2.4));pt('hdmi',h,{zoom:5})});C(0,R4(-18,-75.5,9.3,-52.6,2.5),139.8,g=>{const h=G(g,-3.6,-63.5,.100);h.add(txt('DC IN\n16.7V',1.9));pt('dcin',h,{zoom:5})});
 /* without the covers, after the picture on p. 15 */
 const Q=G(TF,0,0,131.05);k.extra('open',Q);for(const q of [R4(-30.5,65.2,-10,88.5),R4(-7,65.2,13,88.5),R4(-13,21.6,5,62.5,1),R4(-13,-19,5,20,1),R4(-13,-51.5,5,-20.8,1),R4(-16,-75,6.5,-53,2),rc([[-31,14],[-18.5,14],[-18.5,62.5],[-31,59]],1)])Q.add(plate(q,.250,pn,.03));
 const P=G(Q,0,0,.330),J=(x,y)=>G(P,x,y,0),T1=(s,x,y,h=1.5,r=0)=>{const t=txt(s,h);t.rotation.z=r;put(P,t,x,y,.030)},tri=(x,y)=>put(P,plate([[-1.3,.8],[1.3,.8],[0,-.8]].reverse(),.03,w1,0),x,y,0),op=(id,g,z=5.5)=>pt(id,g,{zoom:z});
 /* round 10-pin terminals for the monitor unit */
 for(const [id,x,s,tx,r] of [['video',-20,'VIDEO',-29,-PI/2],['audio',2.7,'AUDIO',11.8,-PI/2]]){const g=J(x,76.5);g.add(ring(8,6.6,1.2,nik));g.add(cyl(6.5,.4,'#050506'));g.add(ring(5.1,1.9,1.6,k.mat('#26282b')));for(let i=0;i<10;i++){const a=(i+.5)/5*PI;put(g,rb(.9,.9,.15,.1,gold,0),3.5*Math.cos(a),3.5*Math.sin(a),1.6)}put(g,ring(1.7,.6,1.5,nik),0,0,0);op(id,g);T1(s,tx,76.5,1.5,r);tri(x,86.3)}
 for(const [id,y,s,ty] of [['genlock',48.7,'GENLOCK/\nSYNC OUT',58.2],['timecode',31.3,'TIME CODE',39.9],['mon',8,'MON.',16.4],['recout',-10.3,'REC OUT',-1.6]]){const g=J(-4.1,y);g.add(ring(6.7,6.4,.1,k.mat('#33363a')));g.add(ring(5.8,4.9,1.2,nik));g.add(k.tube(4.85*S,4.85*S,3.9*S,9*S,met));for(const q of [1,-1]){const b=cyl(1,1.6,met);b.rotation.y=q*PI/2;put(g,b,q*4.6,0,6)}g.add(cyl(3.9,.8,k.mat('#d8d6cf')));g.add(cyl(1.9,6,k.mat('#d8d6cf')));put(g,cyl(.6,.3,gold),0,0,6);op(id,g);T1(s,-4.1,ty,1.45)}
 const jack=(id,x,y,r0,r1)=>{const g=J(x,y);g.add(ring(r0,r1*1.25,1.3,nik));g.add(ring(r1*1.3,r1,1,k.mat('#1c1d20')));g.add(cyl(r1,.2,'#000'));op(id,g,5)};jack('phones',-26,48.5,4.8,1.8);jack('remote',-24.9,28.5,2.9,1.25);T1('REMOTE',-24.9,33.5,1.35);{const t=J(-22.2,56.5),a=[];for(let i=0;i<=14;i++){const t0=PI*i/14;a.push([1.7*Math.cos(t0),2.1*Math.sin(t0)])}line(t,a,.34,.02);for(const s of [1,-1])put(t,rb(.9,2.1,.03,.3,w1,0),s*1.5,-.9,0)}
 {const g=J(-5.3,-36.5),q=[[-3.3,6.9],[-3.3,-6.9],[-1.8,-7.8],[1.6,-7.8],[3.2,-5.9],[3.2,5.9],[1.6,7.8],[-1.8,7.8]].reverse();g.add(plate(q,.8,nik,.1));put(g,plate(q.map(([x,y])=>[x*.76,y*.89]),.1,'#000',0),0,0,.82);put(g,box(1.1,10.5,.5,dk),.1,0,1);op('hdmi',g);T1('HDMI OUT',2.2,-29,1.45,-PI/2);put(P,plate([[-1,1.2],[-1,-1.2],[.8,0]].reverse(),.03,w1,0),-10.5,-36.5,0)}
 {const g=J(-4.9,-64);g.add(ring(7.6,5.5,2.2,met));g.add(ring(5.5,1.7,1.4,bd2));put(g,cyl(1.6,1.8,k.mat('#26282b')),0,0,0);op('dcin',g);T1('DC IN',4.7,-63,1.4,-PI/2)}}
/* ================= air outlet and side of the block ================= */
{const g=G(TF,16.5,-9,129.15),b=rb(8.3,116,.08,2,flat('#020203'),0);b.traverse(o=>o.userData.ink=1);g.add(b);for(let i=0;i<24;i++)put(g,rb(8.6,2.1,1.3,.5,blk,.2),0,57.3-i*4.98,-.05);put(g,frame(10,118,.7,.9,2,blk),0,0,-.1);pt('exhaust',g,{zoom:6.5,n:[.2,.05,1]})}
const GS=(u,y,l=0,f=95)=>snap([-f-30,y,-u],[1,0,0],[0,1,0],l);
{const t=GS(96.5,-8,.12),x=txt('EXHAUST VENT',2);x.rotation.z=-PI/2;x.material.color.set('#8b9092');t.add(x);for(const [u,y] of [[97,47],[97,-8.5],[97,-66],[62,47],[64,-66]])scr(GS(u-(y==-8.5?4:0),y,0),0,0,-.1,1.7,bd2);
 /* arc-shaped hollow next to the grip */
 const p=[];for(let i=0;i<=16;i++){const a=(-1+i/8)*.895;p.push([25.1+46.4*Math.cos(a),-7.2+46.4*Math.sin(a)])}const q=p.map(([u,y])=>{const g=GS(u,y,.02);const v=[g.position.x/S,g.position.y/S,g.position.z/S];cam.remove(g);return v});tube(cam,q,.35,dk)}
{/* cover of the system extension terminal, on the slope at the top */
 const O=[[-10.5,12],[-7,15.5],[7,15.5],[10.5,12],[10.5,-10],[6.5,-14.5],[-5.5,-14.5],[-10.5,-18.5],[-14,-17.5],[-13.5,-14],[-10.5,-9.5]],b=GS(80.7,73.5,-.1),c=G(b);c.add(plate(rc(O,1.8),2.3,cvm,.6));pt('sysext',c,{zoom:6});k.extra('open',c,true);
 const g=G(b,0,0,.3);g.add(plate(rc(O.map(([x,y])=>[x*.96,y*.96]),1.8),.15,pn,.03));const j=G(g,1,-3,.1);j.add(ring(7.8,6.2,2,nik));j.add(ring(6.1,4.2,1.2,bd2));j.add(cyl(4.2,.4,'#050506'));for(const [n,r] of [[1,0],[6,1.5],[9,3.1]])for(let i=0;i<n;i++){const a=i/n*2*PI;put(j,cyl(.35,.3,gold,{seg:10}),r*Math.cos(a),r*Math.sin(a),.4)}pt('sysext',g,{zoom:5.5});k.extra('open',g)}
{/* MIC terminal with its cover, focal plane mark on this side */
 const f=snap([-52.5,78.2,-43.5],[20,-11.8,0],[0,1,0],.12);f.add(ring(1.25,.95,.03,w1));line(f,[[0,-2.3],[0,2.3]],.32);pt('focal',f,{zoom:4.5});
 const c=G(cam);c.add(loft([[48,.6],[48.6,0],[63.4,0],[64,.6]].map(([y,e])=>{const x=at(XL,y)+1.1-e;return [[-x+4,y,-16.5],[-x+1.5,y,-16.3],[-x+.3,y,-18.5],[-x,y,-21.5],[-x,y,-29.6],[-x+3,y,-30.2]]}),cvm,{crease:24}));c.add(loft([[51,.4],[51.5,0],[61,0],[61.5,.4]].map(([y,e])=>{const x=at(XL,y)+1.8-e;return [[-x+3,y,-29.8],[-x,y,-30],[-x,y,-32.6],[-x+3,y,-32.9]]}),cvm,{crease:24}));{const p=F(c,-(at(XL,56)+1.18),56,-22.8,[0,0,1],[.5,.86,0]);p.add(txt('MIC',1.9))}pt('mic1',c,{zoom:5.5,at:[-41*S,56*S,-24*S],n:[-1,.5,.2]});k.extra('open',c,true);
 const a=snap([-61,68,-24.5],[20,-11.8,0],[0,1,0],.02),g=G(cam);a.add(rb(12,14.5,.3,.8,pn,.05));{const j=G(a,0,1.5,.3);j.add(ring(3.7,1.8,.8,nik));j.add(ring(2.9,1.75,1,k.mat('#1c1d20')));j.add(cyl(1.8,.2,'#000'))}put(a,txt('MIC',1.7),0,-5,.36);g.attach(a);pt('mic1',g,{zoom:5,at:[-41*S,56*S,-24*S],n:[-1,.5,.2]});k.extra('open',g)}
/* ================= thumb rest on the grip thread ================= */
/* outline and width follow the photos and p. 219; the curves are judged by eye */
{const t=F(cam,-72.5,GY,-GX,[0,0,1],[0,1,0]),dm=lathe(F(t,0,0,0,[1,0,0],[0,1,0]),[[0,0],[0,20.7],[-5,20.7],[-6,20.3],[-9,18.5],[-11,14],[-12,8],[-12.2,0]],grn,72);uvs(dm,(x,y,z)=>[x+z*.7,y+z*.7],14);
 const w=loft([[3,20.6],[8,20.3],[11.5,19],[13.7,16.5],[15,13]].map(([h,r],j)=>{const p=[];for(let i=0;i<=24;i++){const a=(-168+i*7.3)*PI/180;p.push([r*Math.cos(a),r*Math.sin(a),h])}const e=j*.45;p.push([r*.8,2-e,h],[r*.35,1.5-e,h],[-r*.05,-3-e,h],[-r*.5,-6.5-e,h],[-r*.8,-7-e,h]);return p}),btn,{crease:38});t.add(w);pt('thumb',t,{zoom:7,at:[0,0,10*S],n:[.35,.25,1]});k.extra('ros',t,true);k.extra('grip',t,true)}
resolid();
/* ================= top ================= */
{const tl=Math.atan2(2.9,32),g=F(cam,-.700*-1,92.8,-43.7,[-1,0,0],[0,-Math.sin(tl)*-1,1]);const mm=k.mat('#1d1f22',{metalness:.5,roughness:.45});
 const s=G(cam,.700,92.3,-43.7);cam.remove(g);s.rotation.set(-PI/2,0,0);const q=G(s);/* local y points to the front */
 q.add(rb(25.5,31.5,1.5,1.5,blk,.2));const n=G(q,0,2,1.25);n.add(rb(21.5,25.5,.6,.8,mm,.1));for(const x of [1,-1]){put(n,box(1.2,25,2.2,mm),x*10.1,0,1.2);put(n,box(3.9,25,.7,mm),x*8.7,0,2.1)}put(n,ring(4.7,3.2,.5,nik),0,.700,.4);put(n,cyl(3.2,.5,'#000'),0,.700,.200);put(n,rb(2.2,5,.1,1,'#000',.02),0,7.2,.6);pt('accshoe',s,{zoom:6})}
/* thread and hole for the attachment bracket of an extension unit */
{const g=snap([-53.5,130,-91.5],[0,-1,0],[0,0,1],0);g.add(ring(5,3.3,.35,nik));g.add(cyl(3.3,.12,'#000'));pt('extsock',g,{zoom:5.5});const h=snap([-55,130,-84],[0,-1,0],[0,0,1],0);h.add(ring(1.9,1.4,.2,blk));h.add(cyl(1.4,.1,'#000'))}
/* ================= viewfinder ================= */
{const V=G(cam),fm=k.mat('#0d0e0f',{roughness:.62,metalness:.05}),rs=(u,hw,t,b,rt,rb0,cv=0)=>{/* section: half width, top and bottom, corner radii */const p=[],N=7,arc=(cx,cy,r,a0)=>{for(let i=0;i<=N;i++){const a=a0+i/N*PI/2;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};arc(hw-rt,t-rt,rt,0);arc(-hw+rt,t-rt,rt,PI/2);arc(-hw+rb0,b+rb0,rb0,PI);arc(hw-rb0,b+rb0,rb0,PI*1.5);return p.map(([x,y])=>[x,y,-(u-cv*(1-Math.pow(x/hw,2)))])};
 const h=loft([rs(83,22.5,93.5,76,6,3),rs(86,23.4,96,74,6,3),rs(92.5,23.9,100.7,71,6,3),rs(98,24.6,104.3,69,6.5,4),rs(101,25.3,105,68.5,7,4),rs(108,27.3,105.3,67.5,7.5,5),rs(116,29.2,105.7,64.8,8,8),rs(118,29.5,106.3,64.2,8,10),rs(126,29.6,106.5,64.2,8,11),rs(140,29.5,106.4,65,8,12),rs(148.2,29.3,106.3,65.8,8,12),rs(149.2,28.7,105.7,66.5,8,12)],fm,{crease:24});V.add(h);pt('vf',h,{zoom:8,at:[28*S,86*S,-132*S],n:[.7,.3,-.7]});
 const nk=loft([rs(149,27.3,104.5,67.3,8,12),rs(154.5,27.3,104.5,67.3,8,12)],rub,{crease:40,c1:0});V.add(nk);
 /* rubber rim round the eyepiece; its rear edge is hollow in the middle */
 const er=(u,e,cv)=>rs(u,29.2-e,106.5-e,66+e,11,13,cv),ey=loft([er(154,1.2,0),er(154.8,0,0),er(161,0,2),er(164.5,.5,5),er(165.6,2,5.7),er(165,4.5,5.5),er(161,7,3),er(153.5,8.5,0)],rub,{crease:50,c0:0,c1:0});V.add(ey);pt('vfeye',ey,{zoom:6.5,at:[0,86*S,-164*S],n:[.15,.12,-1]});
 const inn=G(V,0,86.2,-155.2);inn.rotation.y=PI;put(inn,plate(rs(0,20.7,11.8,-11.7,9,9).map(([x,y])=>[x,y]),.6,k.mat('#101113'),.1),0,0,0);const ln=new T.Group;ln.add(cyl(11.5,1.5,bd2,{top:11.2,seg:48}));put(ln,cyl(10.5,.5,k.mat('#0a1220',{roughness:.05,metalness:.5}),{seg:48}),0,0,1.2);put(inn,ln,0,0,.4);pt('vflens',ln,{zoom:5.5});
 const es=G(inn,-15.5,1,.6);es.add(rb(3.4,6,.5,.6,k.mat('#1a0d10',{roughness:.12,metalness:.3}),.1));/* small window left of the eyepiece, as in the photo */
 /* lever for the dioptre on the underside */
 const d=F(V,0,64.95,-140,[1,0,0],[0,.04,1]);d.add(rb(19.5,7.5,.5,2.2,blk,.15));put(d,rb(17.5,5.5,.1,1.8,'#000',0),0,0,.45);const kn=G(d,-.500,0,0);put(kn,rb(7.5,4.5,1.3,1.2,btn,.3),0,0,.4);for(const x of [-1.7,1.7])put(kn,ring(1.9,1.6,.2,blk),x,0,1.7);pt('dioptre',d,{zoom:5.5});
 const q=F(V,0,106.6,-137,[-1,0,0],[0,0,1]);{const t=txt('PULL',1.9,{color:'#8b9092'});put(q,t,0,0,.05);put(q,plate([[-1.5,-3],[1.5,-3],[0,-4.5]].reverse(),.03,flat('#8b9092'),0),0,0,.03)}}
/* ================= underside ================= */
{const H=G(B,0,0,76.05);
 {const o=loft([[-76.3,.6],[-75.9,0],[-75,0]].map(([y,e])=>rc([[-37.5+e,108.5-e],[-37.5+e,17+e],[27-e,17+e],[27-e,108.5-e]],2.5).map(([x,u])=>[x,y,-u])),blk,{crease:24});cam.add(o);pt('body',o)}const z=.3;
 {const m=k.mat('#1b1d20',{metalness:.5,roughness:.45}),b=G(H,0,-10.9,-.1);b.add(rb(22.5,38.5,1.1,3.5,m,.2));pt('tb1',b,{zoom:7,at:[8*S,0,0]});const q=G(H,0,0,1);for(const x of [6.9,-6.9])for(const u of [-4,25.5])scr(q,x,-u,0,2.5,nik);for(const x of [7,-7])for(const u of [2.7,8.3,13.7,19.3])put(q,rb(5.5,2.8,.08,1.3,'#000',0),x,-u,0);const sc0=G(q,6.9,4,0);sc0.add(ring(2.6,2.45,.05,nik));pt('tbscrew',sc0,{zoom:5});
  for(const [u,r,R0,id] of [[-2.6,1.9,2.9],[5.5,3.1,5.2],[19.5,3.3,5.5,'tripod']]){const h=G(q,0,-u,0);h.add(ring(R0,r,.35,nik));h.add(cyl(r,.12,'#000'));if(id)pt(id,h,{zoom:5.5})}}
 {const h=G(H,0,-43.8,z);h.add(ring(7,6.8,.05,bd2));h.add(ring(4.3,3.1,.4,nik));h.add(cyl(3.15,.12,'#000'));pt('sock14',h,{zoom:5.5})}
 {const l=G(H,-22.6,-44,z);l.add(cyl(11.2,.8,k.mat('#141517',{roughness:.65}),{seg:64,top:10.9}));put(l,rb(2.3,13,.12,1.1,'#000',.02),0,0,.76);for(const y of [8.5,-8.5])put(l,ring(1,.75,.05,k.mat('#8b9092')),0,y,.8);const t=txt('LOCK',1.5),t2=txt('OPEN',1.5);t.rotation.z=.25;t2.rotation.z=1;put(l,t,-4.8,-12.7,.1);put(l,t2,10.5,-8.5,.1);dot(l,0,-13.2,.7,.08);dot(l,6,-12,.7,.08);pt('lithium',l,{zoom:6})}
 {const s=G(H,-4.8,-66.7,z);s.add(rb(24,4.9,.12,2.4,'#000',0))}{const l=G(H,-4.8,-87.2,z);l.add(rb(47.8,29.2,.2,1.5,bd2,.05))}
 {const s=G(H,-8,-125.2,-.2);s.add(rb(46,7,1.2,1,blk,.2));put(s,rb(42,1.6,.1,.8,'#000',.02),0,0,1.2)}}
resolid();
/* ================= handle unit and mounting bracket ================= */
/* The drawing on p. 22 shows a handle of the same build as the one of Canon's later cameras. Its place follows from the two screws in the bracket and the total sizes on p. 219. */
const KIT=G(cam,0,21.2,20);k.extra('kit',KIT);const KL=F(KIT,0,0,0,[0,0,-1],[0,1,0]);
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
 for(const y of [145,109.5]){for(const s of [1,-1]){const g=G(KL,97.3,y,s*(wy(y,97)-.3));if(s<0)g.rotation.y=PI;g.add(ring(9.8,4.6,1.3,blk));put(g,ring(4.6,3.2,1.2,nik));put(g,cyl(3.2,.500,'#000'));pt('h14s',g,{zoom:5.5,n:[.2,0,1]})}}
 /* top: two threads, rubber lines, accessory shoe */
 {const tp=UP(KIT,0,163.2,0),h=G(tp),dm=round([[-4.7,0],[-2,5.5],[0,7.6],[2,5.5],[4.7,0],[2,-5.5],[0,-7.6],[-2,-5.5]],1).reverse(),lz=q=>{q.add(plate(dm,.5,k.mat('#26282b',{metalness:.5,roughness:.45}),.15));put(q,ring(3.9,3.1,.3,nik),0,0,.5);put(q,cyl(3.1,.12,'#000'),0,0,.5);for(const s of [1,-1])0};for(const [u,r] of [[2.3,4.3],[30.5,3.1]]){const q=G(h,0,-u,0);q.add(ring(r+2.3,r+.9,.3,bd2));q.add(ring(r+.9,r,.4,nik));q.add(cyl(r,.12,'#000'));if(r>4)pt('h38',q,{zoom:5.5})}pt('h14',h,{zoom:6,at:[0,-30.5*S,0]});put(tp,rb(1.5,14,.4,.7,bd2,.1),0,22,0);
  const s=G(tp,0,-59.6,0),mm=k.mat('#1d1f22',{metalness:.55,roughness:.42});put(s,rb(21.5,24.5,.5,.8,mm,.1),0,0,-.2);for(const q of [1,-1]){put(s,box(1.2,23.8,1.9,mm),q*10.1,0,.900);put(s,box(3.8,23.8,.6,mm),q*8.4,0,1.7)}for(const x of [3.5,-3.5])for(const y of [7.5,-7.5])scr(s,x,y,.3,1.6,nik);put(s,rb(4,9,.15,1.8,'#000',.02),0,0,.3);pt('hshoe',s,{zoom:6});
  /* two more threads in the slanted front */
  for(const [u,y] of [[-32.7,111.7],[7.2,88.7]]){const q=F(KIT,0,y-.2,-u,[0,-.489,-.873],[1,0,0]);const v=F(KIT,0,y-.3,-u+.150,[1,0,0],[0,.489,.873]);v.rotation.set(0,0,0);v.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,.489,.873).cross(new T.Vector3(1,0,0)).negate(),new T.Vector3(0,-.873,.489)));lz(v);KIT.remove(q);pt('h14',v,{zoom:6})}}
 /* the two holes for the screws into the bracket */
 for(const u of [31.3,77.3]){const q=UP(KIT,u,100.75,0);q.add(ring(6.5,5.2,.3,blk));q.add(cyl(5.2,.1,'#000'));put(q,cyl(4.6,.5,nik),0,0,.05);hexh(q,.62,2.3);pt('hholes',q,{zoom:5.5,n:[.3,.9,.35]})}}
/* bracket: a plate with sloping ends and an ear on both sides that is screwed to the camera */
{const Y0=95.9,Y1=105.9,b=loft([[Y0,-3,72,22],[Y0+2,-6,74.5,25.5],[Y1-3.5,-6,74.5,25.5],[Y1-.6,1,69,24],[Y1,1.6,68.4,23.4]].map(([y,a,z,w])=>rc([[-w,a],[w,a],[w,z],[-w,z]],3,3).map(([x,u])=>[x,y,-u])),blk,{crease:28}),BR=G(cam);BR.add(b);
 for(const s of [1,-1]){const e=loft([[s*25.3,.6],[s*26,0],[s*30.5,0],[s*31.5,1]].map(([x,q])=>{const p=[[62-q,103],[50,90],[45.5-q,79]];for(let i=0;i<=12;i++){const t=-.15-i/12*(PI-.3);p.push([36.4+(8.7-q)*Math.cos(t),81+(8.7-q)*Math.sin(t)])}p.push([27.5+q,79],[23,90],[11+q,103]);return p.map(([u,y])=>[x,y,-u])}),blk,{crease:30});BR.add(e);const q=F(BR,s*31.55,81,-36.4,[0,0,-s],[0,1,0]);q.add(ring(4.9,3.8,.3,bd2));q.add(cyl(3.8,.3,nik));hexh(q,.350,2);pt('kbolt',q,{zoom:5.5})}
 const t=UP(BR,0,Y1,0);for(const [u,x] of [[2,-15],[2,15],[36,-15],[33,15],[66,-15],[66,15]]){const q=G(t,x,-u,0);q.add(ring(4.2,3.1,.25,nik));q.add(cyl(3.1,.1,'#000'))}{const q=G(t,0,-41,0);q.add(ring(6.8,5.8,.2,bd2));q.add(cyl(5.8,.1,'#000'));put(q,cyl(4.6,.3,nik),0,0,0)}pt('bracket',BR,{zoom:8,at:[26*S,99*S,-36*S],n:[1,.55,.25]});k.extra('kit',BR)}

/* ================= monitor unit ================= */
/* Form after the drawings on p. 19, 20, 29 and 42; its height and length follow from the sizes on p. 219, the screen from its 10.1 cm diagonal. The sizes of its smaller parts are judged by eye.
   Written for its place in the accessory shoe of the camera; with the handle on, it moves to the front shoe of the handle. */
const MON=G(cam);k.extra('mon',MON);
{const mb=k.mat('#0f1011',{roughness:.58,metalness:.08}),mp=k.mat('#0b0c0d',{roughness:.6}),M=G(MON),
 sl=(q,ys,m=mb,cr=28)=>{const cx=q.reduce((t,p)=>t+p[0],0)/q.length,cy=q.reduce((t,p)=>t+p[1],0)/q.length,o=loft(ys.map(([y,e])=>q.map(([w,u])=>{const l=Math.hypot(w-cx,u-cy),r=1-e/l;return [-(cx+(w-cx)*r),y,-(cy+(u-cy)*r)]})),m,{crease:cr});M.add(o);return o};
 const wheel=(r,h,n)=>{const g=new T.Group;g.add(cyl(r,h,btn,{top:r-.6,seg:64}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=box(.9,r*PI/n*.9,h-1.2,blk);b.rotation.z=a;put(g,b,r*Math.cos(a),r*Math.sin(a),h/2)}return g};
 /* foot for the shoe with its lock wheel, foot for the front shoe of the handle on the back */
 {const f=UP(M,41,95.2,0);put(f,rb(18,18,2,.8,k.mat('#26282b',{metalness:.5,roughness:.45}),.2),0,0,0);put(f,cyl(6,3,mb),0,0,1.5);const w=wheel(14.5,6,60);put(f,w,0,0,3.5);put(f,cyl(9,26,mb,{seg:48}),0,0,9);pt('mlockw',w,{zoom:6,n:[.7,.5,-.6]});
  const b=F(M,0,115.7,-61.5,[-1,0,0],[0,1,0]),v=wheel(16.5,6,68);put(b,v,0,0,-9);put(b,rb(22,18,2,.8,mb,.2),0,0,-3);const p=put(b,rb(18,26,2.2,1,k.mat('#17181a',{metalness:.4,roughness:.5}),.3),0,0,-1.2);for(const x of [-4,4])put(b,cyl(1.3,.1,'#000'),x,0,1.05);pt('mback',b,{zoom:6.5,n:[.2,.1,1]})}
 /* arm between the feet and the unit; its underside holds a 1/4" socket */
 {const U=[];for(let i=0;i<=14;i++){const t=PI*i/14;U.push([12*Math.cos(t),4-12*Math.sin(t)])}sl([...U,[-12,52],[12,52]],[[118,1.2],[119.5,0],[146,0]]);sl([[13,30],[-13,30],[-13,52],[13,52]],[[107,1],[108,0],[130,0]]);const q=F(M,0,117.95,-6,[1,0,0],[0,0,1]);q.rotation.set(PI/2,0,0);q.add(ring(9,8.7,.05,bd2));q.add(ring(4.3,3.1,.5,nik));q.add(cyl(3.15,.2,'#000'));pt('m14',q,{zoom:5.5,n:[0,0,1]})}
 /* the unit itself */
 const Q=rc([[-50,-39],[62,-39],[62,46],[-50,46]],7,5);const body=sl(Q,[[145,7],[146.5,4.5],[152,1.5],[157,.3],[159.3,0],[160,.7]]);pt('munit',body,{zoom:10,at:[-6*S,158*S,-4*S],n:[-.3,.8,-1]});
 /* block with the terminals on the outer side */
 const bl=loft([[100.5,28,60],[102,26,62.5],[104,25,63.5],[143,14,63.5],[147,13,62]].map(([y,a,b])=>[[a,-24],[b-1.5,-24],[b,-22.5],[b,45.5],[b-1.5,47],[a,47]].map(([w,u])=>[-w,y,-u])),mb,{crease:28});M.add(bl);pt('munit',bl);
 /* operation panel: print and places after p. 20, 0.307 mm per pixel of the page */
 {const P=G(M,0,160.05,0);P.rotation.x=-PI/2;P.rotation.z=0;const O=G(P,0,0,0);O.rotation.z=PI;/* local x = w, y = away from the operator */
  const px=(X,Y)=>[-43+(X-1212)*.307,-(-13+(Y-355)*.307)],B=(id,X,Y,r,s,lab,o={})=>{const [x,y]=px(X,Y),g=G(O,x,y,0);g.add(ring(r+1.5,r+.2,.7,blk));g.add(cyl(r,1.3,btn,{top:r-.35}));if(s)put(g,txt(s,2.5),0,0,1.38);pt(id,g,{zoom:4.8});if(lab){const t=G(O,x+(o.dx||0),y+(o.dy||6.8),.06);t.add(txt(lab,1.5))}return g};
  B('m7',1228,355,3.9,7,'DISP.');B('m8',1228,413,3.9,8,'WFM');B('m9',1228,471,3.9,9,'MAGN./\nINDEX',{dy:8});B('m10',1273,471,3.9,10,'FUNC.');B('mmenu',1318,471,3.9,'','MENU');B('mcancel',1362,471,3.9,'','CANCEL');B('mrec',1295,530,5,'','START/\nSTOP',{dx:-12,dy:.300});
  for(const [Y,ids] of [[355,[['m1',1,'rew'],['m2',2,'play'],['m3',3,'ff']]],[413,[['m4',4,'prev'],['m5',5,'stop'],['m6',6,'next']]]]){const [cx,cy]=px(1318,Y),f=G(O,cx,cy,0);f.add(plate(rr(18.8,5.6,5.5),.6,blk,.1));ids.forEach(([id,n,ic],i)=>{const g=G(f,(i-1)*11.3,0,.3),q=i==1?rr(5.5,4.1,.2,1):rc(i?[[-5.5,-4.1],[2,-4.1],[5.3,-2],[5.3,2],[2,4.1],[-5.5,4.1]]:[[5.5,4.1],[-2,4.1],[-5.3,2],[-5.3,-2],[-2,-4.1],[5.5,-4.1]],1.2);g.add(plate(q,1.2,btn,.2));put(g,txt(String(n),1.4),0,2.3,1.3);const z=1.3,tri=(x,d)=>put(g,plate((d>0?[[x-1,1],[x-1,-1],[x+1,0]]:[[x+1,-1],[x+1,1],[x-1,0]]).slice().reverse(),.03,w1,0),0,-.9,z),bar=x=>put(g,box(.4,2,.04,w1),x,-.9,z);
    if(ic=='rew'){tri(-1,-1);tri(1,-1)}if(ic=='ff'){tri(-1,1);tri(1,1)}if(ic=='play'){tri(-1.4,1);bar(1);bar(2)}if(ic=='stop')put(g,box(1.9,1.9,.04,w1),0,-.9,z);if(ic=='prev'){bar(-2.2);tri(-.900,-1);tri(1.1,-1)}if(ic=='next'){tri(-1.1,1);tri(.900,1);bar(2.2)}pt(id,g,{zoom:4.8})})}
  {const [x,y]=px(1362,531),g=G(O,x,y,0);g.add(ring(8.6,7.9,.9,blk));g.add(cyl(7.9,.6,bd2));jring(g,6.2,.65);put(g,cyl(4.5,1.9,btn,{top:4.2}),0,0,0);put(g,txt('SET',1.9),0,0,1.95);pt('mjoy',g,{zoom:5})}
  /* sound controls */
  {const at2=(X,Y)=>G(O,...px(X,Y),.05),tx=(s,X,Y,h=1.35)=>at2(X,Y).add(txt(s,h));line(O,[px(1401,316),px(1513,316),px(1513,528),px(1401,528),px(1401,316)],.2,.05,'#3a3d40');line(O,[px(1401,436),px(1460,436)],.15,.05,'#3a3d40');
   for(const [i,Y] of [[0,365],[1,454]]){const n=i+1;{const s=at2(1454,Y);s.add(rb(5.2,8.6,.35,2.4,blk,.1));put(s,rb(3.8,7.2,.06,1.8,dk,0),0,0,.33);const kn=G(s);put(kn,rb(3.5,4,1.3,1.5,btn,.3),0,0,.3);put(kn,box(2.5,.35,.06,w1),0,0,1.62);slide('ch'+n+'am',s,kn,[[0,1.3],[0,-1.3]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:4.8});tx('A',1430,Y-3);tx('M',1430,Y+8);for(const q of [-3,8])dot(O,...px(1438,Y+q),.28,.07);tx('CH'+n,1479,Y-5,1.6)}
    {const s=at2(1425,Y+43);s.add(rb(5.2,11.5,.35,2.4,blk,.1));put(s,rb(3.8,10,.06,1.8,dk,0),0,0,.33);const kn=G(s);put(kn,rb(3.5,4,1.3,1.5,btn,.3),0,0,.3);put(kn,box(2.5,.35,.06,w1),0,0,1.62);slide('in'+n,s,kn,[[0,2.6],[0,0],[0,-2.6]],s=>Math.max(0,['LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i])),{zoom:4.8});tx('LINE',1450,Y+36,1.25);tx('MIC',1448,Y+44,1.25);tx('MIC+48V',1457,Y+52,1.25);tx('INPUT '+n,1461,Y+63,1.45);for(const q of [36,44,52])dot(O,...px(1438.5,Y+q),.25,.07)}
    {const g=at2(1503,Y+26),w=G(g);g.add(ring(8.7,8,.7,blk));w.add(cyl(7.9,2.3,btn));for(let j=0;j<44;j++){const a=j/22*PI,b=box(.5,.6,2.2,bd2);b.rotation.z=a;put(w,b,7.9*Math.cos(a),7.9*Math.sin(a),1.2)}for(let j=0;j<=10;j++){const a=(180-j*27)*PI/180;if(j%5==0){const t=txt(String(j),1.5);t.rotation.z=a+PI;put(w,t,5.6*Math.cos(a),5.6*Math.sin(a),2.38)}else line(w,[[5.2*Math.cos(a),5.2*Math.sin(a)],[6.5*Math.cos(a),6.5*Math.sin(a)]],.28,2.36)}pt('dial'+n,g,{zoom:4.8});dot(O,...px(1470,Y+26),.35,.07);S1.push(s=>w.rotation.z=((s.lv||[])[i]??0)*27*PI/180)}}
   inv(at2(1503,432),'AUDIO',9,1.35);
   /* clear protective cover over the sound controls, closed as on p. 20; clicks go through it, only its solid edge answers */
   const cm=new T.MeshStandardMaterial({color:new T.Color('#3a4044').convertSRGBToLinear(),transparent:true,opacity:.16,roughness:.1,metalness:.1,side:T.DoubleSide,depthWrite:false}),c=G(O),R0=[px(1401,316),px(1513,316),px(1513,528),px(1401,528)],p=plate(rc(R0.slice().reverse(),.8),.8,cm,.1);p.traverse(o=>{if(o.isMesh){o.castShadow=false;o.raycast=()=>{}}});put(c,p,0,0,3.5);const e=new T.Group;line(e,[...R0,R0[0]],.35,4.35,'#3a3d40');c.add(e);const [ex,ey]=px(1457,321.5),bar=put(c,rb(34.2,3,3.8,.5,k.mat('#17191b',{roughness:.4}),.3),ex,ey,.400);pt('mcover',bar,{zoom:6,n:[0,-.4,1]});for(const X of [1408,1506]){const [x,y]=px(X,522);put(c,cyl(1,3.5,btn),x,y,0)}}}
 /* hinge block with the MIRROR button, ear and arm of the LCD panel */
 {sl([[0,-40],[62,-40],[62,-19],[0,-19]],[[159,0],[173,0],[175.5,1],[176.8,3.5],[177,5]]);sl([[-50,-40],[-37,-40],[-37,-22],[-50,-22]],[[159,0],[172,0],[175,1.5],[176.5,4]]);const g=UP(M,-30,177.05,0);const b=G(g,33,0,0);b.add(ring(4.7,3.7,.5,blk));b.add(cyl(3.5,.8,btn));pt('mirror',b,{zoom:5});const t=G(g,22,0,.05);t.add(txt('MIRROR',1.7));
  const r=k.mesh(new T.CylinderGeometry(6.5*S,6.5*S,36*S,32),mb);r.rotation.z=PI/2;put(M,r,18.5,168,30);
  /* LCD panel, turned up and leaning back 15 degrees */
  const H=G(M,0,168,30);H.rotation.x=-.262;H.add(loft([[0,5],[36,5]].map(([y,d])=>[[2.5,y,d],[34,y,d],[34,y,-d],[2.5,y,-d]]),mb,{crease:30}));
  const N=G(H,-10,72,-1.5),pb=loft([-38,-37.5,-36,0,34,37,38].map((y,i)=>{const e=i==0||i==6?2:i==1||i==5?.6:0;return rc([[-55+e,-5.5+e*.6],[55-e,-5.5+e*.6],[55-e,5.5-e*.6],[-55+e,5.5-e*.6]],2,3).map(([x,z])=>[x,y,z])}),mb,{crease:28});N.add(pb);
  const f=F(N,0,0,-5.55,[-1,0,0],[0,1,0]);put(f,rb(105,66,.3,2,k.mat('#040506',{roughness:.14,metalness:.25}),.05),0,3,0);line(f,[[-54,-31.5],[54,-31.5]],.3,.05,'#26292c');
  const sc=k.screen(88.6*S,49.8*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C3M2_LCD.start()}catch(e){q=window.C3M2_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.C3M2_LCD(c,q);c.restore()});put(f,sc,-2.5,-1.6,.36);pt('lcd',N,{zoom:8,at:[0,0,-6*S],n:[0,.1,-1]})}
 /* terminals on the outer side, after the inset on p. 19: 0.2 mm per pixel */
 {const Z=G(M,-63.55,0,0),W=F(Z,0,0,0,[0,0,1],[0,1,0]);/* local x = -u */
  Z.remove(W);const T2=F(M,-63.55,0,0,[0,0,1],[0,1,0]);
  const cv=(q,z)=>{const g=G(T2);g.add(plate(q,z,cvm,.6));return g},cap=(g,id,x,y,r,s)=>{const c=G(g,x,y,2.6);c.add(cyl(r,2.3,cvm,{top:r-.6,seg:48}));put(c,txt(s,1.8),0,0,2.36);pt(id,c,{zoom:5})};
  const a=cv(rc([[-46,102],[-22,102],[-22,122.5],[-46,122.5]],2),2.8),b=cv(rc([[-46,123],[-22,123],[-22,145],[-46,145]],2),2.8),c=cv(rc([[-21,104],[23,104],[23,143],[-21,143]],3),2.8);cap(a,'maudio',-34,112.5,8.3,'AUDIO');cap(b,'mvideo',-34,133,8.3,'VIDEO');cap(c,'xlr2',-10,122,10.3,'INPUT 2');cap(c,'xlr1',12.5,122,10.3,'INPUT 1');for(const q of [a,b])k.extra('mon',q,true);k.extra('monopen',c,true);
  const D=G(T2);D.add(plate(rc([[-46,102],[-22,102],[-22,145],[-46,145]],2),.3,pn,.05));for(const [id,y,s] of [['maudio',112.5,'AUDIO'],['mvideo',133,'VIDEO']]){const g=G(D,-34,y,.3);g.add(ring(8,6.6,1.2,nik));g.add(cyl(6.5,.4,'#050506'));g.add(ring(5.1,1.9,1.6,k.mat('#26282b')));for(let i=0;i<10;i++){const q=(i+.5)/5*PI;put(g,rb(.9,.9,.15,.1,gold,0),3.5*Math.cos(q),3.5*Math.sin(q),1.6)}pt(id,g,{zoom:5.5});const t=txt(s,1.4);t.rotation.z=-PI/2;put(D,t,-44.5,y,.36);put(D,plate([[-1.2,.7],[1.2,.7],[0,-.7]].reverse(),.03,w1,0),-34,y+9.3,.33)}
  const X=G(T2);k.extra('monopen',X);X.add(plate(rc([[-21,104],[23,104],[23,143],[-21,143]],3),.3,pn,.05));for(const [id,x,s,tx] of [['xlr2',-10,'INPUT 2',-15],['xlr1',12.5,'INPUT 1',17.5]]){const g=G(X,x,124,.3);g.add(ring(10.9,9.6,1.2,nik));g.add(k.tube(9.6*S,9.6*S,8.2*S,2*S,met));g.add(cyl(8.2,.6,'#0a0b0c'));for(const [p,q] of [[-3.9,0],[3.9,0],[0,4]]){put(g,ring(1.5,1,.5,k.mat('#1a1c1f')),p,q,.6);put(g,cyl(1,.1,'#000'),p,q,.620)}const u=G(g,0,-12.2,0);u.add(rb(4.3,6.5,2.2,.6,k.mat('#c4c8ca',{metalness:.6,roughness:.4}),.3));put(X,txt(s,1.5),tx,106.5,.36);pt(id,g,{zoom:5.5})}}
 /* microphone holder with its lock screw and the cable clamp */
 {const hm=k.mat('#101112',{roughness:.62}),C=[-97,150],H=G(M),Z0=14,Z1=40,rg=(a,b,z0,z1,p0,p1)=>{const q=[];for(let i=0;i<=28;i++){const t=p0+(p1-p0)*i/28;q.push([C[0]+a*Math.cos(t),C[1]+a*Math.sin(t)])}for(let i=28;i>=0;i--){const t=p0+(p1-p0)*i/28;q.push([C[0]+b*Math.cos(t),C[1]+b*Math.sin(t)])}return put(H,plate(q,z1-z0,hm,.5),0,0,z0)};
  const up=rg(18,14.8,Z0,Z1,.35,PI+.2),lo=rg(18,14.8,Z0,Z1,PI+.24,2*PI+.3);for(const t of [1.1,2.2,4,5.2]){const b=rb(6.5,3.8,25,1,rub,.4);b.rotation.z=t+PI/2;put(H,b,C[0]+13.2*Math.cos(t),C[1]+13.2*Math.sin(t),Z0+.5)}pt('micholder',up,{zoom:7,n:[-.4,.4,1]});pt('micholder',lo);
  H.add(loft([[16,.8],[17,0],[37,0],[38,.8]].map(([z,e])=>[[-84,163-e],[-76+e,161],[-75+e,150],[-68+e,143],[-62,143],[-62,132+e],[-71,132+e],[-80,141],[-83,144]].map(([x,y])=>[x,y,z])),hm,{crease:30}));
  const sk=F(H,-79,160.5,27,[-1,0,0],[0,0,1]);sk.add(cyl(2.6,6,nik));put(sk,knurl(5.2,8,24),0,0,5);pt('mlock',sk,{zoom:5,n:[.2,.7,-.6]});for(const z of [21,33]){const c=k.mesh(new T.CylinderGeometry(4*S,4*S,7*S,24),hm);c.rotation.z=PI/2;put(H,c,-66,137.5,z)}
  const c=k.mesh(new T.TorusGeometry(4.3*S,.9*S,8,28,PI*1.55),hm),g=G(H,-98,127.5,27);c.rotation.z=2.5;c.scale.x=1.3;g.add(c);pt('mclamp',g,{zoom:5,n:[-.4,-.1,1]})}
 /* the two UN-5 cables, one set for each place of the unit */
 const cbm=k.mat('#0d0e0f',{roughness:.6}),plug=(p,rg)=>{put(p,cyl(7.3,9,nik,{seg:40}),0,0,1.3);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.4,.6,7,k.mat('#6f7476',{metalness:.7,roughness:.5}));b.rotation.z=a;put(p,b,7.3*Math.cos(a),7.3*Math.sin(a),5.8)}put(p,cyl(6.3,10,cbm,{top:5}),0,0,10.3);put(p,cyl(4.3,9,cbm,{top:3}),0,0,20.3)};
 const CB=[0,1].map(far=>{const g=G(MON);[[-20,133],[2.7,112.5]].forEach(([m,y],i)=>{const a=G(TF,m,76.5,131.4),pa=new T.Group;plug(pa);a.add(pa);k.scene.updateMatrixWorld(true);g.attach(a);const dx=far?-119:0,dy=far?54:0,b=F(g,-64,y+dy,-(34+dx),[0,0,1],[0,1,0]);plug(b);const v=(N,M,y)=>{const [u,w]=nm(N,M);return [-w,y,-u]},e=[-64-29,y+dy,-(34+dx)];
   tube(g,far?[v(159,m,76.5),v(176,m+3,73),v(190,m+24,68),v(168,m+70,72+i*4),[-128-i*4,96+i*3,-50],[-140-i*3,130+i*4,0],[-133,158,45],[-116,y+dy+2,-(34+dx)-8],e]:[v(159,m,76.5),v(176,m+3,73),v(190,m+22,68),v(172,m+62,72+i*4),[-138-i*4,92+i*4,-72],[-134-i*3,104+i*3,-46],[-112,y-3,-(36)],e],2.6,cbm)});pt('mcable',g,{zoom:12,at:[-110*S,90*S,-90*S],n:[-1,.2,-.6]});return g});
 const move=v=>{M.position.set(0,v?54*S:0,v?119*S:0);CB[0].visible=!v;CB[1].visible=!!v},HOOK=new T.Group;k.extras.kit.on.push({obj:HOOK,home:{add(){move(1)},remove(){move(0)}}});move(0)}
/* ================= camera grip on the thread ================= */
/* Form and controls as in the drawing on p. 21 and in the photo from behind; reach and width follow from the sizes on p. 219. */
{const GR=G(cam);k.extra('grip',GR);const T0=[[59.8,85,104,1,30],[59,82,106.5,-6,35],[57,77,108.3,-13,40],[53,73,109.5,-18,44.5],[48,71,110.3,-22,47.5],[43,72,110.9,-24.7,49],[40.5,76,111.2,-24.9,49],[39,79,111.3,-24.4,48.7],[35,81,111.8,-22,47],[28,81,112.3,-20.2,45],[19,81,112.8,-21.3,43.5],[10,81,113.3,-22.7,43],[0,81,113.5,-23,43],[-20,81.2,113,-23,43],[-36,81.5,112.2,-23,43],[-43,82,111.8,-20.5,42.5],[-48,85,111.3,-16,42],[-54,90,110.8,-8.5,41],[-60,95.5,109.8,-1.5,39],[-63.8,100,108,3,36]];
 const sec=([y,a,b,f,r],N=56)=>{const p=[],cw=(a+b)/2,cu=(f+r)/2,hw=(b-a)/2,hu=(r-f)/2,e=2/(y>44?2.5:2.9);for(let i=0;i<N;i++){const t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t);p.push([-(cw+hw*Math.sign(c)*Math.pow(Math.abs(c),e)),y,-(cu+hu*Math.sign(s)*Math.pow(Math.abs(s),e))])}return p};
 const up=T0.slice(0,8),md=T0.slice(7,16),lw=T0.slice(15),us=loft(fine(up.map(q=>sec(q)),2),blk,{crease:60}),ls=loft(fine(md.map(q=>sec(q)),2),leather,{crease:60}),bt=loft(fine(lw.map(q=>sec(q)),2),blk,{crease:60});uvs(ls,(x,y,z)=>[Math.atan2(z+10,x+97)*24,y]);GR.add(us);GR.add(ls);GR.add(bt);pt('grip',us,{zoom:9,at:[-98*S,10*S,-8*S],n:[-.6,.15,1]});pt('grip',ls);pt('grip',bt);
 {const g=loft([40.7,39.9,39.1].map((y,i)=>sec([y,77+i,111.6-(i%2?0:.4),-25.2,49.3])),blk,{crease:40});GR.add(g);pt('grip',g)}
 k.scene.updateMatrixWorld(true);const os=(p,d,up=[0,1,0],l=0)=>{const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects([us,ls],false)[0];if(!h){console.log('no grip surface',p);return G(GR,...p)}const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,l);return F(GR,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
 /* neck that carries the locking ring */
 {const n=loft([[-34,72,4,38],[-32,70,2,41],[-10,68.5,3,46],[24,66.5,3,46],[40,64.5,1,44],[50,64.5,-2,42],[55,68,1,38]].map(([y,a,f,r])=>round([[a,f],[84,f-2],[84,r+1],[a,r]],2).map(([w,u])=>[-w,y,-u])),blk,{crease:38});GR.add(n);pt('grip',n);solid.push(n)}
 /* front: REC, dial on top */
 {const r=os([-87.5,51.3,80],[0,0,-1],[0,1,0],-.8);r.add(ring(6.7,5.6,.9,blk));r.add(cyl(5.5,2,btn,{top:5.1}));pt('grec',r,{zoom:5});
  const d=os([-90,90,1.5],[0,-1,0],[0,0,-1],-5.6),w=k.mesh(new T.CylinderGeometry(6.9*S,6.9*S,17.5*S,44),btn),o=G(d);w.rotation.z=PI/2;const q=new T.Group;q.add(w);for(let i=0;i<40;i++){const a=i/20*PI,c=box(17.6,.5,.8,bd2);c.rotation.x=a;put(q,c,0,-6.9*Math.sin(a),6.9*Math.cos(a))}q.scale.x=1;o.add(q);put(d,frame(20,10,.8,1.4,2.5,blk),0,0,5.2);S1.push(s=>q.rotation.x=(s.gd||0)*.2);pt('gdial',d,{zoom:5,n:[0,-.4,1],at:[0,0,7*S]})}
 /* rear: FOCUS GUIDE button (1) and joystick */
 {const b=os([-82.5,51.3,-90],[0,0,1],[0,1,0],-.6);b.add(rnd(b,0,0,.3,3.4,1));pt('g1',b,{zoom:5});const j=os([-99,51.3,-90],[0,0,1],[0,1,0],-1.2);j.add(cyl(8.5,2,blk,{top:7.8}));j.add(ring(6.9,6.3,2.3,bd2));const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.6,-.4],[.6,-.4],[0,.6]],.05,m,0);t.rotation.z=a-PI/2;put(j,t,5.3*Math.cos(a),5.3*Math.sin(a),2.03)}put(j,cyl(4,1.8,btn,{top:3.7}),0,0,1.9);put(j,ring(3.7,2.3,2.3,btn),0,0,1.9);put(j,cyl(2.3,.1,'#1d1f22'),0,0,3.7);pt('gjoy',j,{zoom:5});}
 /* lock screw that turns onto the thread, with the connection plug in its middle */
 {const d=G(cam,-69,1.3,-23.5);k.extra('grip',d);d.rotation.y=-PI/2;const l=G(d);l.add(k.tube(24.3*S,24.3*S,21.2*S,9.5*S,btn));put(l,cyl(23.5,2.5,btn,{seg:64}),0,0,8);for(let i=0;i<72;i++){const q=i/36*PI,b=box(1.1,1.25,8.6,blk);b.rotation.z=q;put(l,b,24.3*Math.cos(q),24.3*Math.sin(q),4.8)}pt('gscrew',l,{zoom:6,at:[23*S,2*S,4*S],n:[1,.15,.5]});const e=G(d,0,0,9);e.add(cyl(21,6,blk,{seg:64}));pt('grip',e);
  /* the plug sits in the terminal; its rear end shows inside the lock screw */
  const p=G(d,0,0,-20);p.add(cyl(2.4,5,nik));put(p,cyl(4.7,8,blk),0,0,3.5);put(p,cyl(3.3,10,cvm),0,0,11);pt('gplug',p,{zoom:5,at:[0,0,8*S]})}
 /* grip belt; its loops are in the drawings, width and curve are judged by eye from the photos */
 {const BG=G(GR),lb=G(GR,-114.8,43,-33.7);put(lb,frame(17.5,13,3,2.4,1.5,blk),0,0,0).rotation.y=-PI/2;pt('belt',lb);const l2=G(GR,-106,-56,-7.5);put(l2,frame(20,12,3,2.2,1.5,blk),0,0,0).rotation.y=-PI/2;pt('belt',l2);const sh=y=>at([[-58,-22],[47,4]],y);
  const Y=[[47,118.3,7,24],[46,118.7,12,29],[42,120.4,6,34],[34,123.2,0,39.5],[22,126.6,-5,43],[8,128.8,-7.5,45],[-6,129.6,-7.5,45],[-20,128.8,-5.5,44],[-34,126.3,-1,42],[-46,122.6,6,39.5],[-54,118.9,13,37],[-58,116.4,18,34]].map(([y,w,a,b])=>[y,w,a+sh(y),b+sh(y)]),N=10;
  const rows=fine(Y.map(([y,w,a,b])=>{const p=[];for(let i=0;i<=N;i++){const f=i/N*2-1;p.push([-(w-3.8*f*f),y,-((a+b)/2+(b-a)/2*f)])}for(let i=N;i>=0;i--){const f=i/N*2-1;p.push([-(w-3.8*f*f-4.2*(1-.75*f*f)),y-.4,-((a+b)/2+(b-a)/2*f*.97)])}return p}),2);const pad=loft(rows,k.mat('#0d0e0f',{roughness:.5}),{crease:55});BG.add(pad);
  for(const s of [0,1])tube(BG,Y.slice(1,-1).map(([y,w,a,b])=>[-(w-3.8*.77+.1),y,-(s?b-(b-a)*.06:a+(b-a)*.06)]),.22,k.mat('#26292c'));
  const wn=F(BG,-128.2,-6,-9.5,[0,0,1],[0,1,0]);wn.rotation.set(-.24,-PI/2,0,'YXZ');wn.rotation.set(0,-PI/2,0);const wr=new T.Group;wr.rotation.z=.24;wn.add(wr);put(wr,rb(24,50,.6,9,dk,.1),1,0,.6);put(wr,frame(26,52,1.1,1.8,10,blk),1,0,.6);put(wr,rb(15,46,1,1,bd2,.2),1,0,1.1);put(wr,frame(17.5,22,2.6,2.6,2,blk),1,-2,1.5);put(wr,rb(17.5,3,2.6,1,blk,.3),1,-2,1.7);
  const ribbon=(L0,w)=>{const q=L0.map(([x,y,z],i)=>{const a=L0[Math.max(0,i-1)],b=L0[Math.min(L0.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*.8,ny=dx/l*.8;return [[x+nx,y+ny,z-w/2],[x+nx,y+ny,z+w/2],[x-nx,y-ny,z+w/2],[x-nx,y-ny,z-w/2]]});const o=loft(fine(q,3),k.mat('#101113',{roughness:.85}),{crease:40});BG.add(o)};ribbon([[-114.8,40,-33.7],[-115.5,46.5,-33.7],[-117,49,-32],[-119.5,47.5,-30],[-121,41,-27]],12.5);ribbon([[-105.5,-54,-8],[-107,-61.5,-8],[-111,-62.5,-7],[-115.5,-58,-5.5],[-118.5,-51.5,-4]],12.5);
  pt('belt',BG,{zoom:9,n:[-1,.15,.1],at:[-131*S,-2*S,-14*S]})}
 GR.scale.z=.87;GR.position.set(0,1.3*S,-.445*S)}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
/* parts that are not on the model now are put on for a moment, or their direction would be wrong */
{const off=[];for(const e of Object.values(k.extras))for(const q of [...e.on,...e.off])if(!q.obj.parent&&q.home.isObject3D){q.home.add(q.obj);off.push(q)}
k.scene.updateMatrixWorld(true);const Wn={strapl:[1,.35,.1],strapr:[-.12,1,.35],vfeye:[.25,.15,-1],dioptre:[-.3,-.8,-1],hdmi:[-.5,.1,-1],accshoe:[.05,1,-.6],power:[1,.75,.1],hook:[1,.7,.3],h14:[.2,1,-.5],h38:[.2,1,-.5],hshoe:[.1,1,-.5],focal:[1,.4,.2],g1:[-.35,.45,-1],battrel:[-.2,.1,-1],hfront:[-.2,.2,1],gdial:[-.4,.8,.8],gring:[1,.45,.35],gscrew:[1,.35,-.3],m14:[.3,-1,.8],mirror:[0,1,-.55],mcover:[0,1,-.6],gplug:[.35,.35,-1],extsock:[-.1,1,-.5]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}
for(const q of off)q.home.remove(q.obj)}
/* two extras that also need what another extra puts on: open input covers need the monitor unit, an empty bay needs the open cover */
for(const [a,b] of [['mon','monopen'],['batt','empty']]){for(const q of k.extras[a].on)k.extras[b].on.push({obj:q.obj,home:{add:o=>q.home.add(o),remove(){}}});for(const q of k.extras[a].off)if(!k.extras[b].off.some(w=>w.obj==q.obj))k.extras[b].off.push(q)}
/* the grip taken off: the same grip, moved to the side, so that its lock screw and plug can be seen */
k.extras.solo={on:k.extras.grip.on.map(q=>{const x=q.obj.position.x;return {obj:q.obj,home:{add:o=>{o.position.x=x-90*S;q.home.add(o)},remove:o=>{o.position.x=x}}}}),off:[...k.extras.grip.off]};
};
