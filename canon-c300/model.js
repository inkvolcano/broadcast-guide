/* Canon EOS C300 and EOS C300 PL: 3D model. All sizes are in mm, measured from the orthographic drawings in the instruction manual (p. 14-21). Their scale follows from the size on p. 189: 133 x 179 x 171 mm with the thumb rest. Labels, colours and finish follow product photos.
   Scale: 1 unit = 23.8 mm (S = 0.042 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the POWER switch is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C300_BUILD=(k,mod)=>{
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
const cam=G(k.scene,0,-30,60);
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
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.300,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.300,btn,{top:r-.35}));if(o.red){const c=ring(r-.35,r-.9,.14,red);put(b,c,0,0,1.280)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.300);if(s){const t=txt(s,o.h||2.700);t.rotation.z=o.rot||0;put(b,t,0,0,1.420)}return g};

/* ================= camera body ================= */
const PL=mod=='c300pl';
const grn=(()=>{const m=k.mat('#0b0c0d',{roughness:.62,metalness:.06}).clone(),t=grain.clone();t.needsUpdate=true;m.bumpMap=t;m.bumpScale=.016;m.side=T.DoubleSide;m.shadowSide=T.BackSide;return m})();
/* half width, front, rear edge of the corner and rear face, by height */
const XL=[[-77,31],[-76.3,34],[-74,36],[-68,38],[-53,39.5],[-43,43.500],[-34,45],[36,45],[45,43.300],[52,41],[62,35],[68,31],[71,27.500],[72,25]];
const FU=[[-77,15],[37,15],[60,15],[68,17],[72,20]],RU=[[-77,111],[-74,114],[-71,115],[-22,117],[20,118],[45,116],[60,113],[72,110]];
{const ys=[-77,-76.300,-74,-68,-53,-43,-34,-24.500,-23.500,0,20,36,45,52,57,62,68,71,72],cut=[];
 const rows=ys.map(y=>{const e=y<-76.8||y>71.8?.6:0,b=at(XL,y)-e,f=at(FU,y)+e,r=at(RU,y)-e,g=Math.min(b,34),p=[],fx=b*.7;
  for(let i=0;i<=8;i++){const x=-fx+2*fx*i/8;p.push([x,y,-(f+.4*(x/fx)**2)])}
  p.push([b*.86,y,-(f+1.300)],[b-1.200,y,-(f+3.300)],[b,y,-(f+6.500)],[b,y,-60],[b,y,-(r-15.500)],[b-.8,y,-(r-13)],[b-3,y,-(r-7)],[Math.min(b-6,28),y,-r]);
  for(const x of [15,0,-20,-32])p.push([x,y,-r]);p.push([-b,y,-r],[-b,y,-60],[-b,y,-(f+6.500)],[-(b-1.200),y,-(f+3.300)],[-b*.86,y,-(f+1.300)]);return p});
 const main=loft(rows,blk,{crease:27,open:p=>(-p[2]>109.500&&p[1]<-23.400&&p[1]>-76.900)||(-p[2]<17&&Math.abs(p[0])<33&&Math.abs(p[1])<36.500)});cam.add(main);pt('body',main,{zoom:14,n:[.5,.3,1]})}
/* base of the viewfinder on top, with the slanted nose. [u, half width, top] */
const HP=[[17.500,26,71],[19.500,25.800,75],[23,25.500,81],[25.500,25,84.500],[27.500,24.800,85.300],[32,24.800,85],[42,25,86.700],[54,25.200,89],[64,25.200,90.800],[67,25.200,92.300],[82,25,94.300],[92,24.500,94.300]];
const hs=(u,b,t,r=15,lo=66)=>{const q=[];r=Math.min(r,(t-lo)*.7);q.push([b+1.500,lo],[b+.9,Math.min(t-r,71)]);for(let i=0;i<=8;i++){const a=i/8*PI/2;q.push([b-r+r*Math.cos(a),t-r+r*Math.sin(a)])}return [...q,[5,t],[0,t],[-5,t],...q.slice().reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,-u])};
{const o=loft(HP.map(q=>hs(...q)),blk,{crease:30});cam.add(o);pt('body',o)}
/* round collar behind the lens mount */
{const m=G(cam);const c=lathe(m,[[18,57.500],[11.800,57.500],[11.200,57],[6,50.400],[5.700,49.500]],grn,128);uvs(c,(x,y,z)=>[x,y+z],14);pt('body',c);
 const c2=lathe(m,[[5.700,49.500],[5.500,46.800],[3,45.800],[2.300,44.500],[.4,36.800],[.2,36],[.3,34.500],[.6,33]],bd2,128);pt('body',c2);
 for(let i=0;i<6;i++){const a=PI/2+i*PI/3,q=G(m,47.600*Math.cos(a),47.600*Math.sin(a),-5.550);if(i==2)continue;q.add(ring(2.300,1.500,.25,bd2));q.add(cyl(1.500,.1,flat('#030303')))}}
/* lip under the lens */
{const lp=(e)=>{const q=[];for(const s of [1,-1]){const a=[[38,20],[38,11],[37.400,0],[35.500,-5],[31,-10.500],[25.500,-14],[18,-15.700],[9,-16]].map(([x,u])=>[s*(x-e),u+(u<5?e*.8:0)]);q.push(...(s>0?a:a.reverse()))}return q};
 const tp=(u)=>u>9?-60:u>-3?-60-(9-u)*.17:-62-(-3-u)*.24;
 const o=loft([lp(3).map(([x,u])=>[x,-77,-u]),lp(1.200).map(([x,u])=>[x,-76,-u]),lp(.2).map(([x,u])=>[x,-72,-u]),lp(0).map(([x,u])=>[x,tp(u)-1.500,-u]),lp(1.500).map(([x,u])=>[x,tp(u),-u])],blk,{crease:30});cam.add(o);pt('body',o);
 const w=loft([[-62,0],[-60,1.200],[-56,2.400],[-36,2.600]].map(([y,e])=>[[-36,12+e],[36,12+e],[36,20],[-36,20]].map(([x,u])=>[x,y,-u])),blk,{crease:30});cam.add(w);pt('body',w);
 const l=loft([[-65.500,.6],[-65,0],[-62.300,0],[-60.600,2]].map(([y,e])=>[[-34,-1+e],[34,-1+e],[30,14],[-30,14]].map(([x,u])=>[x,y-(u<5?1.500:0),-u])),blk,{crease:30});cam.add(l);pt('body',l)}
/* side panels: they lie on a cylinder round the lens axis */
const RP=57.500,PXC=y=>Math.sqrt(RP*RP-y*y);
const YY=[-33.500,-32.700,-30,-25,-17,-8.500,0,8.500,17,25,30,33,34];
for(const s of [1,-1]){const o=loft(YY.map((y,i)=>{const e=i==0||i==12?.8:0,x=PXC(y)-e,z=Math.max(66,66+(x-2-44.600)*.95);return [[43,y,-(13+e)],[x-1,y,-(13+e)],[x,y,-(14+e)],[x,y,-51.700],[x-.7,y,-52.200],[x-2.200,y,-65.500],[44.600,y,-z],[43,y,-z]].map(([a,b,c])=>[a*s,b,c])}),grn,{crease:20});uvs(o,(x,y,z)=>[z+Math.abs(x)*.5,y],14);cam.add(o);pt('body',o)}
/* loft of an upright outline [w, u] */
const nl=(L0,ys,m=blk,cr=28)=>{const cx=L0.reduce((t,q)=>t+q[0],0)/L0.length,cy=L0.reduce((t,q)=>t+q[1],0)/L0.length,o=loft(ys.map(([y,e,f=0])=>L0.map(([w,u,c=1])=>{const l=Math.hypot(w-cx,u-cy),r=1-e/l;return [-(cx+(w-cx)*r),y,-(cy+(u-cy)*r+f*(c==2?1:0))]})),m,{crease:cr});cam.add(o);pt('body',o);return o};
/* turned terminal block: outline seen from above; points with a 2 lean back towards the top */
{const A=[[40,66,2],[50,67,2],[70.500,83.500,2],[73,86,2],[74,89.500],[72.500,94],[57,110.500],[50,113],[34,113],[34,80]];
 nl(A,[[-77,2.500],[-76,1],[-74,0],[-20,0],[0,0,0],[30,0,-6],[46,0,-13],[57,0,-10],[70,0,-5],[76,.8,-1.500],[79,3,1]]);
 nl([[34,108],[57,109.500],[56,112.500],[39,124.500],[36.500,124.500],[34.800,122.500]],[[.300,1.200],[1.500,0],[56,0],[70,0],[75,1],[79,4]]);
 /* top of the block, with the thread for a bracket */
 nl([[32,72],[56,72],[70,85],[72,90],[56,108],[36,118],[32,116]],[[60,0],[76.500,0],[78.300,.8],[79,2]]);
 /* wider lower part with the SD card slot */
 nl([[44,60],[50,67],[58,72],[70,78],[74,79.500],[75.500,81.500],[75.500,89.500],[73.500,92],[58,107],[44,107]],[[-77,3],[-76,1.200],[-74,.2],[-70,0],[-30,0],[-24,.8],[-21.500,3]])}
/* plate with the grip thread */
const GX=36,GY=0;
{const g=F(cam,-56.300,GY,-GX,[0,0,1],[0,1,0]),q=[[-6,22.800],[5,22.800],[5.900,22.300],[6,21.600],[6,20.500]];
 const lg=new T.LatheGeometry(q.map(([h,r])=>new T.Vector2(r*S,h*S)),96);lg.rotateX(PI/2);const o=k.mesh(lg,blk);o.material=o.material.clone();o.material.side=T.DoubleSide;g.add(o);pt('body',o);
 const t=G(g,0,0,-22.500);put(t,ring(20.900,18.200,.6,blk),0,0,28.100);put(t,cyl(18.200,.6,bd2),0,0,23.500);
 for(let i=0;i<24;i++){const a=(i+.5)/12*PI;if(i%6==2||i%6==3)continue;const b=box(1.300,2.600,1.200,met);b.rotation.z=a-PI/2;put(t,b,18*Math.cos(a),18*Math.sin(a),28.200)}
 for(let i=0;i<4;i++){const a=i*PI/2,b=cyl(2.300,2,blk);put(t,b,14.500*Math.cos(a),14.500*Math.sin(a),24)}
 put(t,ring(9.200,8.700,.8,blk),0,0,24);pt('grthread',t,{zoom:8,n:[0,0,1],at:[0,0,28*S]});
 const c=G(t,0,0,24);c.add(cyl(5.700,1.500,blk));put(c,ring(4.900,4.400,.2,k.mat('#e3e6e6')),0,0,1.500);put(c,cyl(3.700,2.500,bd2,{top:3.500}),0,0,1);put(c,cyl(2,.2,'#000'),0,0,3.500);put(c,rb(4.800,2.600,1.500,.3,dk),0,4.500,.8);pt('gripterm',c,{zoom:5.500})}
resolid();
/* ================= lens mount ================= */
{const m=G(cam);
if(!PL){const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.500,32.900],[.2,32.700],[0,32.400],[0,27],[.3,26.700],[2,26.600]],sil);pt('mount',sr,{zoom:9,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.500,26.600],[1.500,26],[4,25.900],[10,25.500],[12,25],[30,25]],dk);
 for(const [a0,a1] of [[.7,1.780],[2.800,3.650],[5.050,5.850]]){const q=[];for(let i=0;i<=16;i++){const t=a0+(a1-a0)*i/16;q.push([26.600*Math.cos(t),26.600*Math.sin(t)])}for(let i=16;i>=0;i--){const t=a0+(a1-a0)*i/16;q.push([24.800*Math.cos(t),24.800*Math.sin(t)])}put(m,plate(q,1.300,sil,.1),0,0,-2.900)}
 for(const [x,y] of [[24.500,17.200],[-24.500,17.200],[24.500,-17.200],[-24.500,-17.200]])scr(m,x,y,-.05,1.700,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,cyl(1.250,.25,red),0,29.900,0);pt('index',ix,{zoom:5.500});const ew=put(m,rb(2.200,2.200,.25,.3,k.mat('#eef0ef'),0),11.300,27.500,0);ew.rotation.z=-.3;pt('indexs',ew,{zoom:5.500});
 const pin=G(m,29.600,0,0);pin.add(ring(1.600,1,.12,dk));pin.add(cyl(1,1.100,sil,{top:.8}));pt('lockpin',pin,{zoom:5.500});
 const c=G(m);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-122+i*64/20)*PI/180;a.push([24.900*Math.cos(t),24.900*Math.sin(t)]);b.unshift([19*Math.cos(t),19*Math.sin(t)])}put(c,plate([...a,...b],3.200,dk,.1),0,0,-9)}for(const px of [-8.3,-6.1,-4,-.5,1.800,4.100,6.400,8.500]){const x=px,y=-Math.sqrt(22.900**2-x*x);put(c,cyl(.75,1.200,gold,{top:.5}),x,y,-5.800)}pt('contacts',c,{zoom:6,at:[0,-22*S,-5*S],n:[0,.1,1]});
}
/* PL mount: the lens seat lies 8 mm further forward; bayonet ring with two handles, index pin (p. 16) */
else{const b=G(m);lathe(b,[[5.7,49.5],[3,46.5],[-1.5,45.5],[-3,41],[-3.6,40],[-3.6,37]],blk);for(let i=0;i<4;i++){const a=(i+.5)*PI/2;const w=rb(16,5,1.2,.6,bd2,.2);w.rotation.z=a+PI/2;put(m,w,44.500*Math.cos(a),44.500*Math.sin(a),-1)}
 const r=G(m);{const q=[];for(let i=0;i<96;i++){const a=i/96*PI*2,d=((a*180/PI+360-20)%90),n=d<34?28.8:32.2;q.push([n*Math.cos(a),n*Math.sin(a)])}const o=[];for(let i=0;i<96;i++){const a=i/48*PI,d=((a*180/PI+15)%60),n=d<30?39.2:37.6;o.push([n*Math.cos(a),n*Math.sin(a)])}put(r,holed(o,q.reverse(),4,nik,.4),0,0,5.5)}pt('plring',r,{zoom:7.5,at:[25*S,-25*S,9*S]});
 const hd=G(m);for(const a of [100,172]){const t=a*PI/180,q=G(hd,44*Math.cos(t),44*Math.sin(t),5.8);q.rotation.z=t-PI/2;q.add(plate([[-3.6,-7],[3.6,-7],[2.4,7],[-2.4,7]],3.500,blk,.7));}pt('plhandle',hd,{zoom:7,at:[-28*S,28*S,8*S]});
 const c=G(m);lathe(c,[[-7.6,34.5],[-8,34.2],[-8,27.3],[4,27.3],[10,27],[20,26]],met);pt('pl',c,{zoom:8,at:[-20*S,-24*S,8*S]});
 const p=G(m,19.300,20.500,7.800);p.add(cyl(1.300,1.800,k.mat('#e8ecec',{metalness:.8,roughness:.25})));pt('plpin',p,{zoom:4.500})}
 {const cp=G(m,0,0,PL?8.2:.2),cb=new T.Group;cb.add(cyl(33.500,5.500,k.mat('#17181a',{roughness:.7}),{top:32.500,seg:80}));put(cb,ring(29,28,.5,bd2),0,0,5.500);for(let i=0;i<72;i++){const a=i/36*PI,b=box(1,1.200,4.500,blk);b.rotation.z=a;put(cb,b,33.300*Math.cos(a),33.300*Math.sin(a),2.500)}cp.add(cb);pt('bodycap',cb,{zoom:9});k.extra('cap',cp)}
 /* light trap and sensor in the focal plane, 44 mm behind the mount; drawn with the 16:9 shape on p. 16 */
 {const oc=(a,b,c)=>[[a-c,b],[a,b-c],[a,-b+c],[a-c,-b],[-a+c,-b],[-a,-b+c],[-a,b-c],[-a+c,b]],w1=k.mat('#0c0d0e',{roughness:.8}),q=holed(oc(26,26,8),oc(18.500,14.300,4.500).reverse(),2,w1,.1);put(m,q,0,0,-16);const q2=holed(oc(18.900,14.700,4.500),oc(15.500,10.200,1.500).reverse(),1,w1,.1);put(m,q2,0,0,-30);const tn=new T.Mesh(new T.BoxGeometry(44*S,36*S,34*S),new T.MeshBasicMaterial({color:0x020203,side:T.BackSide}));put(m,tn,0,0,-28);
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18,emissive:new T.Color('#0a3a44').convertSRGBToLinear()}),g=new T.Group;put(g,frame(31,18.800,.6,2.300,1,k.mat('#0a1512')),0,0,0);const s=box(24.600,13.800,.3,sm);s.material=sm;put(g,s,0,0,.2);put(m,g,0,0,-44);pt('sensor',g,{zoom:7,n:[0,0,1]})}}
/* lens release button, only on the EF model */
if(!PL){const mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])],g=G(cam,0,0,-2.500);g.add(plate(mir([[37.600,7.300],[38.500,8.300],[45,8.300],[46.300,6]]),1.300,bd2,.3));put(g,plate(mir([[39,5.200],[40,6.300],[42.300,6.300],[44,4.300],[44.800,1.500]]),3.400,btn,.7),0,0,1.100);pt('release',g,{zoom:6,at:[41*S,0,4*S],n:[.5,.1,1]})}
/* START/STOP button on the front */
{const g=G(cam,-31.300,-45,0);put(g,cyl(8.200,12,blk,{top:7.600,seg:48}),0,0,-15);const q=G(g,0,0,-3);q.add(ring(7.500,5.600,.9,blk));q.add(ring(5.500,4.900,.5,bd2));q.add(cyl(4.900,2,btn,{top:4.500}));put(q,cyl(.9,.1,'#2a2d30'),0,0,2);pt('frec',g,{zoom:5,at:[0,0,0],n:[-.1,0,1]});const t=G(cam,-29.500,-56.300,-11.700);t.add(txt('START/\nSTOP',1.350));
 const e=snap([17,60.500,40],[0,0,-1],[0,1,0],.15);e.add(txt('EOS',2.700));const c=snap([24.600,60.300,40],[0,0,-1],[0,1,0],.1);c.add(rb(7.600,7.600,.2,.8,k.mat('#a80805',{roughness:.45}),.05));put(c,txt('C',4.800),0,0,.24)}
resolid();
/* ================= side with the POWER switch ================= */
const cvm=k.mat("#121315",{roughness:.7}),bat=k.mat("#0b0c0d",{roughness:.55});
const w1=k.mat(ink),LS=(u,y,l=0)=>snap([95,y,-u],[-1,0,0],[0,1,0],l),lp=(s,u,y,h=1.9,l=.12,sc=1)=>{const g=LS(u,y,l),t=txt(s,h);t.scale.x*=sc;g.add(t);return g};
const on=(u,y,l=0)=>{const x=at(XL,y);return snap([x+20,y+11.800,-u],[-20,-11.800,0],[0,1,0],l)};/* point on the sloped shoulder */
const inv=(g,s,w,h=1.75)=>{g.add(rb(w,h*1.55,.05,.4,w1,0));const t=txt(s,h,{color:'#141517'}),tw=t.geometry.parameters.width*t.scale.x/S;t.scale.x*=Math.min(1,(w-.3)/tw);put(g,t,0,0,.09)};
const kn=(p,r,h,n,m=btn)=>{const g=G(p);g.add(cyl(r,h,m,{top:r-.8,seg:72}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=rb(1,r*PI/n*.95,h-.8,.3,blk,.1);b.rotation.z=a;put(g,b,(r-.05)*Math.cos(a),(r-.05)*Math.sin(a),0)}return g};
{/* raised block with the ND FILTER buttons */
 const o=loft([-18.500,-17.600,-12,-6,0,6,12,19,20].map((y,i)=>{const e=i==0||i==8?1.200:0,x=PXC(y)+1-e*.7;return [[x-3,y,-(19.500+e)],[x-.8,y,-(19.500+e)],[x,y,-(20.700+e)],[x,y,-(35.800-e)],[x-.8,y,-(37-e)],[x-3,y,-(37-e)]]}),blk,{crease:22});cam.add(o);pt('body',o);
 /* trays of the three buttons behind the edge */
 for(const y of [17.800,0,-17.800]){const o=loft([-5.200,-4.600,0,4.600,5.200].map((q,i)=>{const e=i%4?0:.8,x=PXC(y+q)-1.200-e;return [[x-3,y+q,-(52.500)],[x,y+q,-(52.500)],[x,y+q,-(66.800-e)],[x-1,y+q,-(68.300-e)],[x-4,y+q,-(68.600-e)]]}),blk,{crease:22});cam.add(o);pt('body',o)}resolid();
 for(const [y,s,id] of [[7.100,'+','ndp'],[-6.900,'−','ndm']]){const b=LS(28,y,-.2);b.add(ring(5.800,4.200,.8,blk));b.add(cyl(4,1.500,btn,{top:3.600}));line(b,[[-1.300,0],[1.300,0]],.45,1.560);if(s=='+')line(b,[[0,-1.300],[0,1.300]],.45,1.560);pt(id,b,{zoom:5})}
 lp('ND FILTER',28,15,1.900,.12,.9);
 for(const [u,y,id,s] of [[44.700,24.200,1,'MAGN.'],[44.700,8.300,2,'PEAKING'],[44.700,-8.200,3,'ZEBRA'],[44.700,-24,4,'WFM']]){const g=LS(u,y,-.1);g.add(rnd(g,0,0,0,3.900,id,{h:2.900}));pt('b'+id,g,{zoom:5});lp(s,u,y+7,1.850,.12,.95)}
 for(const [y,id,s,h] of [[17.800,'disp','DISP./\nBATT. INFO',25.200],[0,'status','STATUS',7.200],[-17.800,'cp','CUSTOM\nPICTURE',-9.300]]){const g=LS(62,y,-.2);g.add(ring(4.900,4.300,.5,blk));g.add(cyl(3.900,1.500,btn,{top:3.500}));put(g,ring(3.550,3.200,.08,k.mat('#26282c')),0,0,1.500);pt(id,g,{zoom:5});lp(s,60,h,1.650,.12,.85)}}
{/* dials */
 const g=LS(94.400,15,-.6);g.add(ring(14,12.700,1.100,blk));const w=kn(g,12.300,5.600,32);put(w,ring(8.600,8.200,.3,bd2),0,0,5.600);put(w,ring(5.700,4.700,.8,blk),0,0,5.600);const c=G(g,0,0,4.600);c.add(cyl(4.500,2.200,btn,{top:4.200}));S1.push(s=>w.rotation.z=-(s.sd||0)*.2);pt('select',g,{zoom:6.500});lp('SELECT/\nSET',80.500,0,1.800,.12,.9);
 const d=LS(96.300,-12.800,-.6);d.add(ring(10.800,9.700,1.100,blk));const v=kn(d,9.400,5.300,26);put(v,ring(5.900,5.500,.3,bd2),0,0,5.300);S1.push(s=>v.rotation.z=-(s.cd||0)*.25);pt('cdial',d,{zoom:6});
 /* review and white balance adjustment buttons */
 const r=LS(75,-35,-.2);r.add(ring(5.300,4.100,.7,blk));r.add(cyl(3.900,1.400,btn,{top:3.500}));pt('review',r,{zoom:5});
 {const i=LS(75,-27.300,.12);line(i,[[-2,-1.200],[-2,1.200],[2,1.200],[2,-1.200],[-2,-1.200]],.25,.03);line(i,[[-1.200,0],[1,0]],.25,.03);line(i,[[-.4,.6],[-1.200,0],[-.4,-.6]],.25,.03);line(i,[[1,0],[1.100,.500],[.300,.600]],.25,.03)}
 {const p=LS(75.500,-44.900,.12);p.add(plate([[-3,1],[-1.200,0],[-3,-1]].reverse(),.03,w1,0));line(p,[[-.7,-.9],[.1,1]],.24,.03);for(const q of [1,2])line(p,[[q,-.9],[q,.9]],.45,.03)}
 const q=LS(89.700,-34,-.2);q.add(ring(5.300,4.100,.7,blk));q.add(cyl(3.900,1.400,btn,{top:3.500}));pt('wbset',q,{zoom:5});for(const s of [1,-1]){const a=[];for(let i=0;i<=10;i++){const t=(-32+i*6.400)*PI/180;a.push([s*7*Math.cos(t),7*Math.sin(t)])}line(q,a,1.300,.25,'#17191b');line(q,a.map(([x,y])=>[x*1.12,y*1.12]),.2,.25,'#4a4e50')}
 {const i=LS(89.700,-26.200,.12);i.add(plate([[-.8,1.500],[.8,1.500],[.8,.3],[-.8,.3]].reverse(),.03,w1,0));for(const s of [1,-1])i.add(plate([[s*1.800-.9,-1.100],[s*1.800+.9,-1.100],[s*1.800,.2]],.03,w1,0));line(i,[[-2.600,-1.300],[2.600,-1.300]],.22,.03)}
 lp('INDEX/',88.500,-43.600,1.800,.12,.9);{const z=LS(94.800,-43.600,.12);z.add(box(1.900,1.900,.03,w1))}
 /* HEADPHONE buttons and the lower air intake */
 {const h=LS(45.200,-61.700,-.25);h.add(plate(rr(13.200,5.800,5.700),.7,blk,.2));for(const [x,n,id] of [[-7.300,5,'b5'],[7.300,6,'b6']]){const b=G(h,x,0,.3);b.add(ring(4.300,3.900,.7,bd2));b.add(cyl(3.800,1.500,btn,{top:3.400}));put(b,txt(String(n),2.800),0,0,1.560);pt(id,b,{zoom:5})}lp('HEADPHONE',45.200,-48.300,1.800,.12,.92);lp('+',37,-51.800,2.400);lp('−',53.500,-51.800,2.400);
  const v=LS(48,-72.200,0);v.add(rb(20.500,6.500,.15,1.200,bd2,.03));for(let i=0;i<9;i++)for(let j=0;j<3;j++)put(v,cyl(.55,.05,'#000',{seg:10}),(i-4)*2+(j%2?.9:0),(j-1)*1.900,.16);pt('intake',v,{zoom:5.500})}
 lp('EOS',76.500,-59.300,2.700);lp('C300',76.500,-63.500,2.300);{const c=LS(86.500,-61.500,.1);c.add(rb(7.200,7.200,.15,.7,k.mat('#a80805',{roughness:.45}),.04));put(c,txt('C',4.600),0,0,.2)}}
/* ---- shoulder ---- */
{const hook=(s)=>{const h=snap([s*70,79,-43.700],[-s*20,-13,0],[0,1,0],-1);h.add(ring(3.300,2.700,1.200,blk));h.add(cyl(2.600,7,btn));put(h,cyl(4,3.600,btn,{top:3.700}),0,0,5);put(h,cyl(1.300,.1,bd2),0,0,8.600);pt('hook',h,{zoom:5.500,at:[0,0,7*S],n:[0,.2,1]})};hook(1);hook(-1);
 const foc=s=>{const f=snap([s*28,95,-44],[0,-1,0],[0,0,-1],.12);f.add(ring(1.250,.95,.03,w1));line(f,[[-2.300,0],[2.300,0]],.32);pt('focal',f,{zoom:4.500})};foc(1);foc(-1);
 const g=on(71.700,52.300,-.6);put(g,cyl(8.500,1.200,blk,{top:8.300,seg:64}),0,0,0);const w=G(g,0,0,1);w.add(cyl(8,1.800,btn,{top:7.600,seg:64}));put(w,plate(rc([[-7.700,2.300],[7.700,2.300],[7.700,-2.300],[-7.700,-2.300]].reverse(),1.300),4.200,btn,.7),0,0,1.200);put(w,box(3.200,.5,.08,w1),-5,.3,5.350);
 S1.push(s=>w.rotation.z=s.lock?-1.300:s.pw===false?0:s.md=='media'?.72:-.72);pt('power',g,{zoom:5.500});
 inv(on(58.500,64,.12),'POWER',12,2);on(57.700,59.300,.12).add(txt('CAMERA',1.900));on(58.200,52.500,.12).add(txt('OFF',1.900));on(58.700,45.900,.12).add(txt('MEDIA',1.900));for(const [u,y] of [[64.600,59.300],[61.600,52.500],[64.600,45.900],[71.700,62.300]])dot(on(u,y,.1),0,0,.45);
 const l=on(71.700,64.300,.12);l.add(rb(2.600,2,.05,.2,w1,0));line(l,[[-.8,.8],[-.8,2.100],[.8,2.100],[.8,.8]],.32);{const a=on(67.300,61.500,.1);line(a,[[-2.300,-1.500],[-1.200,-.3],[.8,.5],[2.500,.8]],.25)}
 /* strap mounts */
 const h=snap([60,80,-86],[-20,-13,0],[0,1,0],-.2);h.add(rb(18,8.500,2.600,3,blk,.4));put(h,rb(13,3.200,.12,1.200,'#000',.02),0,0,2.600);put(h,frame(14.500,4.600,.7,.8,1.600,k.mat('#17191b',{metalness:.35,roughness:.45})),0,0,2.300);pt('strap',h,{zoom:5.500});
 const h2=snap([-33.500,110,-89],[0,-1,0],[0,0,1],.02);h2.add(rb(4.500,18,.6,1.200,blk,.15));put(h2,rb(2.400,16.300,.1,.4,'#000',.02),0,0,.6);pt('strap',h2,{zoom:5.500});
 /* small window in the shoulder on the grip side, not named in the manual */
 const gs=(u,y,l=0)=>snap([-(at(XL,y)+20),y+11.800,-u],[20,-11.800,0],[0,1,0],l);
 const p=gs(23,54,-.1);p.add(rb(7.500,15,.8,1.200,blk,.2));put(p,rb(5.800,13,.1,.7,bd2,.02),0,0,.8);put(p,ring(1.700,1.300,.15,nik),0,-3.500,.9);
 /* MIC terminal with its cover */
 const c=gs(44,49.500,-.2);const cv=G(c);cv.add(plate(rc([[-9.500,5.500],[-9.500,-5.500],[14.500,-1.800],[14.500,1.800]].map(([x,y])=>[-x,y]),2.500),1.600,cvm,.4));put(cv,cyl(7.300,3.600,cvm,{top:6.900,seg:56}),0,0,0);put(cv,txt('MIC',2.400),0,0,3.660);pt('mic1',cv,{zoom:5.500});k.extra('open',cv,true);
 const j=G(c);j.add(cyl(6.600,.25,pn,{seg:48}));put(j,ring(3.700,1.800,1,nik),0,0,.2);put(j,ring(2.900,1.750,1.200,k.mat('#1c1d20')),0,0,.2);put(j,cyl(1.800,.2,'#000'),0,0,.2);put(j,txt('MIC',1.500),0,4.900,.3);pt('mic1',j,{zoom:5});k.extra('open',j);
 /* air intake beside the grip thread */
 for(const y of [22,-21.300]){const v=snap([-95,y,-57],[1,0,0],[0,1,0],0);v.add(rb(4.600,14.500,.15,1.100,bd2,.03));for(let i=0;i<13;i++)put(v,cyl(.5,.05,'#000',{seg:10}),i%2?1:-1,6.200-i*1.030,.16);pt('intake',v,{zoom:5.500})}}
resolid();
/* ================= rear ================= */
const ES=(w,y,l=0)=>snap([-w,y,-170],[0,0,1],[0,1,0],l),ep=(s,w,y,h=1.9,l=.12,sc=1)=>{const g=ES(w,y,l),t=txt(s,h);t.scale.x*=sc;g.add(t);return g};
const jring=(g,r,z=.45,f=1)=>{const m=k.mat('#8b9092');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.7,-.45],[.7,-.45],[0,.7]],.05,m,0);t.scale.set(f,f,1);t.rotation.z=a-PI/2;put(g,t,r*Math.cos(a),r*Math.sin(a),z)}};
{const top=(id,w,y,f)=>{const g=ES(w,y,-.05);f(g);pt(id,g,{zoom:5})},pl=(r,n)=>g=>{g.add(ring(r+1.300,r+.15,.8,blk));g.add(cyl(r,1.300,btn,{top:r-.35}));if(n)g.add(ring(r-.35,r-.7,1.350,k.mat('#26282c')))};
 /* backlight and FUNC. share one frame */
 {const f=ES(-25.700,43,-.1);f.add(plate(rr(5.500,11,5.300),.7,blk,.2));const b=G(f,0,6,.4);b.add(cyl(3.900,1.400,btn,{top:3.500}));put(b,ring(1.150,.85,.04,w1),0,.2,1.410);for(let j=0;j<8;j++){const a=j*PI/4;line(b,[[1.900*Math.cos(a),.2+1.900*Math.sin(a)],[2.600*Math.cos(a),.2+2.600*Math.sin(a)]],.28,1.440)}pt('illum',b,{zoom:5});const c=G(f,0,-6,.4);c.add(cyl(3.900,1.400,btn,{top:3.500}));pt('func',c,{zoom:5});const t=txt('FUNC.',1.800);t.scale.x*=.95;put(f,t,0,0,.780)}
 top('rrec',-35.300,28.200,g=>{g.add(ring(6,4.900,.8,blk));g.add(cyl(4.700,1.600,btn,{top:4.300}))});lp('START/\nSTOP',107.200,28.500,1.800,.12,.85);
 top('joy',-37,13,g=>{g.add(ring(6.900,6.400,.9,blk));g.add(cyl(6.400,.5,bd2));jring(g,5.100,.55);g.add(ring(3.700,2.900,1.700,btn));g.add(cyl(2.700,2.200,btn,{top:2.400}));put(g,cyl(.4,.1,w1),0,0,2.200)});
 top('cancel',-35.300,-2.400,pl(3.900));ep('CANCEL',-35.300,4.400,1.850,.12,.85);top('menu',-35.300,-16.500,pl(3.900));ep('MENU',-35.300,-9.800,1.850,.12,.9);
 top('reset',38,-6.200,g=>{g.add(ring(1.500,1.100,.2,blk));g.add(cyl(1.100,.05,'#000'))});ep('RESET',37.500,-2.800,1.700,.12,.9);top('slotsel',38,-16.500,pl(3.900));ep('SLOT SELECT',39.500,-9.900,1.700,.12,.82)}
/* tally lamp in the corner */
{const lm=new T.MeshBasicMaterial({color:'#8d9295',toneMapped:false}),g=snap([80,42.500,-150],[-45,0,40],[0,1,0],-.2),q=rb(6.500,3.800,1.100,1.200,lm,.3);q.traverse(o=>o.userData.ink=1);g.add(ring(4.200,4,.05,bd2));g.add(q);pt('tally',g,{zoom:5});S1.push(s=>lm.color.set(s.pw!==false&&s.rec&&s.tl!=='Off'?'#ff3b30':'#8d9295'))}
/* ---- rear panel: display that shows what the practice camera is set to ---- */
{const g=G(E,1.300,42,117.300);{const o=loft([[-15,.8],[-14.300,0],[13.500,0],[15.200,1.500]].map(([y,e])=>[[-24+e,-4],[-24+e,3],[-22.500,4.200-e],[27.500,4.200-e],[29-e,3],[29-e,-4]].map(([x,z])=>[x,y,z])),blk,{crease:26});g.add(o)}
 const f=G(g,3.700,.300,4.250);f.add(rb(46,25.800,.2,1.200,k.mat('#040506',{roughness:.15,metalness:.2}),.03));const sc=k.screen(43.500*S,22.300*S,870,(c,W,H,s)=>{c.save();c.setTransform(W/420,0,0,H/215,0,0);let q;try{q=s.lcd?JSON.parse(s.lcd):window.C300_LCD.start()}catch(e){q=window.C300_LCD.start()}window.C300_LCD.panel(c,q,s.pw===false);c.restore()});put(f,sc,0,0,.260);pt('panel',f,{zoom:6})}
/* ---- CF card slots with their two covers ---- */
{const Z=118,W0=-27.900,W1=30.600,E1=[[W0,-1.200],[-4,-1.200],[-1.200,-.4],[4,4.300],[7,5.800],[W1,5.800]],
 sh=up=>up?rc([...E1.map(([w,y])=>[w,y+.200]),[W1,20.600],[20.500,20.600],[20.500,25.400],[-17.900,25.400],[-17.900,20.600],[W0,20.600]],.6,2):rc([...E1.map(([w,y])=>[w,y-.200]).reverse(),[W0,-23.700],[W1,-23.700]],.8,2),
 cover=up=>{const g=new T.Group;g.add(plate(sh(up),7.300,bat,.7));if(!up)for(const s of [0,1])put(g,rb(10,7.800,.3,.6,bat,.1),s?25.500:-22.700,-19.700,7.250);
  const w=up?-7:13,y=up?12.500:-8.800,f=G(g,w,y,7.250);put(f,rb(24,9.300,.35,4.600,blk,.15),0,0,0);put(f,rb(22.500,7.900,.05,3.900,dk,0),0,0,.33);const n=G(f,up?-2:2,0,.35);n.add(rb(18,7.500,1.500,3.700,btn,.4));for(let i=0;i<6;i++)put(n,rb(.5,5,.35,.2,blk,.05),(up?-5.200:-1)+i*1.250,0,1.400);{const x=up?5.800:-5.800;put(n,rb(4.800,6,.12,2,dk,.02),x,0,1.480);const t=plate(up?[[-.8,1.200],[.9,0],[-.8,-1.200]].reverse():[[.8,1.200],[-.9,0],[.8,-1.200]],.05,w1,0);put(n,t,x,0,1.600)}
  const sq=G(g,up?17:-14.200,up?12.500:-8.800,7.260);sq.add(rb(10.300,6.200,.12,1.200,k.mat('#0a1416',{roughness:.1,metalness:.35}),.02));
  const l=G(g,up?-21.200:23.800,up?4.300:-.900,7.300);l.add(cyl(2.300,.05,flat('#000')));const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),d=cyl(1.750,.12,m);d.traverse(q=>q.userData.ink=1);l.add(d);const i=up?0:1;S1.push(s=>m.color.set(s.pw!==false&&(s.cfl||[])[i]?(s.cfl[i]=='red'?'#ff3b30':'#2fd05a'):'#6b7073'));
  const t=G(g,up?-15.200:14.600,up?4.300:-.900,7.360);t.add(txt('CF',1.900));const ab=G(g,up?-11.900:18,up?4.300:-.900,7.350);ab.add(rb(2.600,2.600,.04,.4,w1,0));put(ab,txt(up?'A':'B',1.900,{color:'#141517'}),0,0,.07);return [g,f,l]};
 for(const [up,id] of [[1,'a'],[0,'b']]){const [d1,f1,l1]=cover(up),c=G(E,0,0,Z);c.add(d1);pt('cfcover'+id,d1,{zoom:6,at:[(up?22:-20)*S,(up?17:-16)*S,7*S]});pt('cfsw'+id,f1,{zoom:5});pt('cflamp'+id,l1,{zoom:4.800});k.extra('cards',d1,true);
  /* opened: A swings up, B swings down (p. 43) */
  const hy=up?25.400:-23.700,o=G(E,0,hy,Z+2),f=new T.Group,[d2]=cover(up);put(f,d2,0,-hy,-2);f.rotation.x=up?-1.900:2.100;o.add(f);pt('cfcover'+id,f,{zoom:7,n:[0,up?-.3:.3,1]});k.extra('cards',o)}
 const I=G(E,0,0,Z-.05);k.extra('cards',I);I.add(plate(rc([[W0,-23.700],[W1,-23.700],[W1,20.600],[W0,20.600]],1),.2,pn,.03));
 for(const [y,id] of [[11.500,'a'],[-9.500,'b']]){put(I,rb(56.500,17.500,.5,1,bat,.1),1.300,y,.15);const s=G(I,-4,y,.66);s.add(rb(44,4.300,.06,.4,flat('#000'),0));for(let i=0;i<25;i++)put(s,box(.45,.45,.05,gold),-18+i*1.500,.5,.08);pt('cfslot'+id,s,{zoom:5.500});const r=G(I,24.300,y+(up=>up)(1.200),.66);put(r,rb(8.500,4.600,.06,.4,flat('#000'),0),0,0,0);put(r,rb(6.500,3.200,4,.5,btn,.3),0,0,.05);pt('cfrel'+id,r,{zoom:5})}}
/* ---- battery compartment ---- */
{const g=G(cam),X=[-33,42],Y=[-70,-27],hole=[[X[0],Y[0]],[X[1],Y[0]],[X[1],Y[1]],[X[0],Y[1]]],U0=70;{const q=F(g,0,0,-111,[-1,0,0],[0,1,0]);q.add(holed([[-39,-23.600],[48,-23.600],[46,-75.500],[-24,-75.500],[-34,-46]].reverse(),hole.slice().reverse(),1.200,blk,.2))}
 const bx=(w,h,d,x,y,u)=>put(g,box(w,h,d,bat),x,y,-u),mx=-(X[0]+X[1])/2,my=(Y[0]+Y[1])/2,W=X[1]-X[0],H=Y[1]-Y[0];bx(W+2,H+2,1,mx,my,U0-.5);bx(W+2,1,42,mx,Y[1]+.5,91);bx(W+2,1,42,mx,Y[0]-.5,91);bx(1,H,42,-X[0]+.5,my,91);bx(1,H,42,-X[1]-.5,my,91);
 const bc=G(E,0,0,U0);put(bc,rb(46,9,.8,1,pn,.1),4,-48,0);for(let i=0;i<5;i++)put(bc,rb(1,5,1.200,.2,nik,.05),-8+i*6,-48,.6);pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[0,-48*S,2*S]});
 /* battery BP-955 */
 const b=G(E,4.500,-48.500,U0+.1);put(b,rb(70.500,38.200,41,2.500,k.mat('#17181a',{roughness:.55}),.6),0,0,0);const fc=G(b,0,0,41.050);put(fc,rb(46,25,.08,.8,k.mat('#202225',{roughness:.7}),.01),0,0,0);put(fc,txt('BATTERY PACK  BP-955',2.200),0,7,.12);put(fc,txt('7.4 V',2.200),0,2.500,.12);pt('battery',b,{zoom:7,at:[0,0,41*S]});k.extra('batt',b);
 /* release latch, on the left of the compartment (p. 17) */
 const rl=G(E,-29.500,-32,109.500);rl.add(rb(5.500,8,2.600,1,btn,.4));for(let i=0;i<3;i++)put(rl,rb(4,.5,.3,.2,blk,.05),0,-1.500+i*1.500,2.500);const rt=txt('RELEASE',1.300);put(rl,rt,9,3,.100);pt('battrel',rl,{zoom:5});
 const lw=y=>at([[-77,-28],[-74,-32],[-66,-33.500],[-50,-35],[-42,-38.500],[-36,-40],[-23.500,-42]],y),mk=()=>{const q=new T.Group,P=[[-76.800,112.500,2],[-75.800,113.800,.6],[-73.500,115,0],[-52,117.200,0],[-49,118.300,0],[-43.500,120.300,0],[-24.600,121.400,0],[-23.900,120.900,.5]];
   q.add(loft(P.map(([y,u,e])=>[[lw(y)+e,109],[lw(y)+e,u-10+e],[lw(y)+e+2.500,u-4],[lw(y)+e+10,u],[45.500-e,u],[47.500-e,u-.5],[48.500-e,u-2.500],[48.500-e,109]].map(([w,z])=>[w,y,z])),bat,{crease:26}));
   /* raised middle part with the switch */
   {const R=[[-26.500,-24.200],[29.200,-24.200],[29.200,-41],[26.500,-47.500],[21,-51.500],[14,-53],[-11.500,-53],[-18.500,-51.500],[-24,-47.500],[-26.500,-41]].reverse(),r2=R.map(([x,y])=>[1.350+(x-1.350)*.86,-24.200+(y+24.200)*.83]);put(q,plate(rc(R,1.500,2),1,bat,.3),0,0,120.300);put(q,plate(rc(r2,1.500,2),.6,bat,.2),0,0,121.200)}
   put(q,rb(46,7.500,2.500,.6,bat,.4),8.200,-72.500,113.200);
   const s=G(q,1.300,-35,121.700);s.add(plate(rc([[-6.200,5.500],[-6.200,-3.700],[-4.800,-5.200],[4.800,-5.200],[6.200,-3.700],[6.200,5.500]],1.200),.9,blk,.2));put(s,rb(12,2.600,1.300,.5,btn,.3),0,1.500,.8);put(s,rb(12,2.200,.8,.5,btn,.2),0,4.200,.8);{const t=plate([[-1.200,.6],[1.200,.6],[0,-.8]].reverse(),.05,w1,0);put(s,t,0,-2.700,.92)}const t=txt('BATT. OPEN',2.100);put(q,t,4.600,-43.200,121.880);return [q,s]};
 const c=G(E),[a,sa]=mk();c.add(a);pt('battcover',a,{zoom:7,at:[20*S,-60*S,116*S],n:[0,.05,1]});pt('battsw',sa,{zoom:5});k.extra('batt',a,true);k.extra('empty',a,true);for(const e of ['batt','empty']){const o=G(E,0,-76.500,112.500),f=new T.Group,[b2]=mk();put(f,b2,0,76.500,-112.500);f.rotation.x=1.750;o.add(f);pt('battcover',f,{zoom:8,n:[0,.8,1]});k.extra(e,o)}}
/* ================= terminals on the turned block ================= */
const face=(w1_,u1_,w2_,u2_)=>{const dw=w1_-w2_,du=u1_-u2_,l=Math.hypot(dw,du);return F(cam,-(w1_+w2_)/2,0,-(u1_+u2_)/2,[-dw/l,0,-du/l],[0,1,0])};/* seen from outside, x runs from the second to the first point */
const FA=face(72.500,94,57,110.500),FB=face(56,112.500,39,124.500),FL=face(73.500,92,58,107),FS=F(cam,-75.500,0,-85.500,[0,0,1],[0,1,0]);
{const R4=(x0,y0,x1,y1,r=1.500)=>rc([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],r),C=(par,q,z,f,o={})=>{const g=G(par);g.add(plate(q,z,cvm,.7));if(!o.nolug){const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]);put(g,rb(1.600,o.lug||9,1.600,.5,cvm,.3),Math.max(...xs)+.2,(Math.min(...ys)+Math.max(...ys))/2,.2)}pt('tcover',g,{zoom:7,at:[8*S,(q[0][1]+q[2][1])/2*S,z*S],n:[0,0,1]});f(G(g,0,0,z));k.extra('open',g,true);if(o.mon)k.extra('mon',g,true);return g},
 cap=(g,id,x,y,h,r0,s,hh=1.900)=>{const c=G(g,x,y,-.300);c.add(cyl(r0,.700,cvm,{seg:56,top:r0-.4}));put(c,cyl(r0*.93,h,cvm,{seg:56,top:r0*.82}),0,0,.300);const t=txt(s,hh);t.scale.x*=Math.min(1,r0*1.42/(t.geometry.parameters.width*t.scale.x/S));put(c,t,0,0,h+.360);pt(id,c,{zoom:5})};
 C(FB,R4(-11.500,57,9.900,78.300,2),1.700,g=>{const t=G(g,0,67.500,.06);t.add(txt('EXT1',2.300));pt('ext1',t,{zoom:5})},{mon:1,nolug:1});C(FA,R4(-10.500,57,12,78.300,2),1.700,g=>{const t=G(g,-.500,67.500,.06);t.add(txt('EXT2',2.300));pt('ext2',t,{zoom:5})},{mon:1,lug:11});
 C(FA,R4(-10.500,34.300,11.500,56.300),1.700,g=>cap(g,'sync',0,45.500,4.600,7.300,'SYNC OUT'));C(FA,R4(-10.500,-10.200,11.500,33.800),1.700,g=>{cap(g,'genlock',0,22,4.600,7.300,'GENLOCK');cap(g,'timecode',0,1,4.600,7.300,'TIME CODE')},{lug:22});C(FA,rc([[-10.500,-32.700],[5,-32.700],[11.500,-26],[11.500,-10.700],[-10.500,-10.700]],2),1.700,g=>cap(g,'sdi',0,-21.500,4.600,7.300,'HD/SD\nSDI'));
 C(FB,rc([[-10.500,6.500],[-7.500,1],[-2,.6],[8.700,.6],[8.700,53],[-8,53],[-10.500,49]],2),1.700,g=>{cap(g,'remote',0,45,3.300,6.500,'REMOTE');const h=G(g,.400,19.500,-.3);h.add(plate(rr(6.600,15.200,6.400,12),.8,cvm,.3));put(h,plate(rr(5.500,14,5.300,12),3,cvm,.6),0,0,.3);const t=txt('HDMI',2.900);t.rotation.z=-PI/2;put(h,t,.300,0,3.370);pt('hdmi',h,{zoom:5.500})},{nolug:1});
 const hpg=(g,c)=>{const a=[];for(let i=0;i<=14;i++){const t0=PI*i/14;a.push([1.900*Math.cos(t0),2.500*Math.sin(t0)])}line(g,a,.38,.02);for(const s of [1,-1])put(g,rb(1,2.300,.03,.3,w1,0),s*1.700,-1,0)};
 C(FL,R4(-10.500,-54.700,8.300,-33.300,1.500),2.200,g=>{const t=G(g,-1.500,-43.500,.05);hpg(t);pt('phones',t,{zoom:5})},{nolug:1});C(FL,rc([[-7,-74.600],[8.300,-74.600],[8.300,-55.200],[-10.500,-55.200],[-10.500,-70]],1.500),2.200,g=>{const h=G(g,-1.500,-61.500,.08);h.add(txt('DC IN\n8.4V',2));{const p=G(g,-1.500,-67.500,.05);line(p,[[-2.500,0],[2.500,0]],.2);for(const x of [-3.300,3.300]){p.add((()=>{const q=ring(.85,.65,.03,w1);q.position.x=x*S;return q})());line(p,[[x-.4,0],[x+.4,0]],.18,.04);if(x>0)line(p,[[x,-.4],[x,.4]],.18,.04)}put(p,cyl(.5,.03,w1),0,0,0)}pt('dcin',h,{zoom:5})},{nolug:1});
 /* SD card cover on the outer corner */
 {const g=G(FS);g.add(plate(rc([[-6.200,-74.300],[2,-74.300],[6.200,-70],[6.200,-33.700],[-6.200,-33.700]],1),2,cvm,.6));put(g,rb(1.400,22,1.800,.5,cvm,.3),6.500,-51,.2);const t=txt('SD CARD',2.400);t.rotation.z=-PI/2;put(g,t,-1.200,-51,2.060);pt('sdcover',g,{zoom:6.500,at:[0,-51*S,2*S],n:[0,0,1]});k.extra('open',g,true)}
 /* ---- without covers, after the picture on p. 15 ---- */
 const qa=G(FA,0,0,.05),qb=G(FB,0,0,.05),ql=G(FL,0,0,.05),qs=G(FS,0,0,.05);for(const q of [qa,qb,ql,qs])k.extra('open',q);
 for(const [p,q] of [[qb,R4(-10.200,58,9,77.500)],[qb,R4(-9.500,2,7.700,55,1)],[qa,R4(-9.700,58,10.700,77.500)],[qa,R4(-9.700,35,8,55.700,1)],[qa,R4(-9.700,-9.500,8,33.200,1)],[qa,R4(-9.700,-32,8,-11.300,1)],[ql,R4(-9.500,-54,7.300,-34,1)],[ql,R4(-9.500,-74,7.300,-56,1)],[qs,R4(-6.200,-74,6,-34,1)]])p.add(plate(q,.250,pn,.03));
 const J=(p,x,y)=>G(p,x,y,.33),T1=(p,s,x,y,h=1.500,r=0,sc=1)=>{const t=txt(s,h);t.scale.x*=sc;t.rotation.z=r;put(p,t,x,y,.36)},tri=(p,x,y)=>put(p,plate([[-1.300,.8],[1.300,.8],[0,-.8]].reverse(),.03,w1,0),x,y,.33),op=(id,g,z=5.500)=>pt(id,g,{zoom:z});
 for(const [p,id,n] of [[qb,'ext1','1'],[qa,'ext2','2']]){const g=J(p,0,66);g.add(ring(7.200,6,1.200,nik));g.add(cyl(5.900,.4,'#050506'));g.add(ring(4.800,.1,1.300,k.mat('#26282b')));for(const [m,r] of [[1,0],[6,1.600],[10,3.300]])for(let i=0;i<m;i++){const a=i/m*2*PI;put(g,cyl(.35,.3,gold,{seg:10}),r*Math.cos(a),r*Math.sin(a),1.300)}op(id,g);T1(p,n,n=='1'?-7:7.500,59.500,1.600);tri(p,0,75.500)}T1(qa,'EXT',-7,59.500,1.600);
 for(const [id,y,s,ty] of [['sync',44.500,'SYNC OUT',53.500],['genlock',21.500,'GENLOCK',30.500],['timecode',.5,'TIME CODE',9.500],['sdi',-20.500,'HD/SD SDI',-29.500]]){const g=J(qa,-.500,y);g.add(ring(6.700,6.400,.1,k.mat('#33363a')));g.add(ring(5.800,4.900,1.200,nik));g.add(k.tube(4.850*S,4.850*S,3.900*S,9*S,met));for(const q of [1,-1]){const b=cyl(1,1.600,met);b.rotation.y=q*PI/2;put(g,b,q*4.600,0,6)}g.add(cyl(3.900,.8,k.mat('#d8d6cf')));g.add(cyl(1.900,6,k.mat('#d8d6cf')));put(g,cyl(.6,.3,gold),0,0,6);op(id,g);T1(qa,s,-.500,ty,1.500)}
 const jack=(p,id,x,y,r0,r1)=>{const g=J(p,x,y);g.add(ring(r0,r1*1.250,1.300,nik));g.add(ring(r1*1.300,r1,1,k.mat('#1c1d20')));g.add(cyl(r1,.2,'#000'));op(id,g,5)};jack(qb,'remote',0,44.500,3.300,1.250);T1(qb,'REMOTE',0,51,1.500);jack(ql,'phones',-1,-42,4.300,1.800);{const g=J(ql,4.200,-48.500);hpg(g);g.scale.setScalar(.8)}
 {const g=J(qb,-1,22.500),q=[[-3.300,6.900],[-3.300,-6.900],[-1.800,-7.800],[1.600,-7.800],[3.200,-5.900],[3.200,5.900],[1.600,7.800],[-1.800,7.800]].reverse();g.add(plate(q,.8,nik,.1));put(g,plate(q.map(([x,y])=>[x*.76,y*.89]),.1,'#000',0),0,0,.82);put(g,box(1.100,10.500,.5,dk),.1,0,1);op('hdmi',g);T1(qb,'HDMI OUT',5,22.500,1.500,-PI/2)}
 {const g=J(ql,-1,-63);g.add(ring(5.600,4.200,2,met));g.add(ring(4.200,1.500,1.200,bd2));put(g,cyl(1.300,1.700,met),0,0,0);op('dcin',g);T1(ql,'DC IN',3.200,-71.800,1.500)}
 {const s=J(qs,-.500,-53);s.add(rb(3.600,30,.1,.6,flat('#000'),0));for(let i=0;i<9;i++)put(s,box(1.300,.6,.06,gold),.8,10-i*2.500,.12);const l=G(s,0,-17.500,0);line(l,[[-1.500,-1],[1.500,-1],[1.500,1],[-1.500,1],[-1.500,-1]],.25,.02);pt('sdslot',s,{zoom:6})}
 {const l=G(FS,-3,-27.500,-.1);l.add(ring(2.400,1.800,.3,blk));const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),d=cyl(1.800,.25,m);d.traverse(q=>q.userData.ink=1);l.add(d);pt('sdlamp',l,{zoom:5});S1.push(s=>m.color.set(s.pw!==false&&s.sdl?'#ff3b30':'#6b7073'))}
 /* WFT cover on the front of the block */
 {const b=snap([-90,62,-55],[.67,0,-.74],[0,1,0],-.3),O=[[-7.500,14.500],[7,14.500],[8,-13],[5,-15],[-4,-15],[-7,-17.500],[-10,-17],[-9.500,-13],[-7,-9]],c=G(b);c.add(plate(rc(O.slice().reverse(),2),2.200,cvm,.6));put(c,txt('WFT',2.200),0,-1,2.260);pt('wft',c,{zoom:6});k.extra('open',c,true);
  const g=G(b,0,0,.3);g.add(plate(rc(O.slice().reverse().map(([x,y])=>[x*.95,y*.95]),2),.15,pn,.03));const j=G(g,0,-3,.1);j.add(ring(7,5.600,2,nik));j.add(ring(5.500,3.900,1.200,bd2));j.add(cyl(3.900,.4,'#050506'));for(const [n,r] of [[1,0],[6,1.400],[9,2.900]])for(let i=0;i<n;i++){const a=i/n*2*PI;put(j,cyl(.35,.3,gold,{seg:10}),r*Math.cos(a),r*Math.sin(a),.4)}put(g,txt('WFT',1.700),0,9.500,.2);pt('wft',g,{zoom:5.500});k.extra('open',g)}}
resolid();
/* ================= thumb rest on the grip thread ================= */
/* outline and width follow the photos and the sizes on p. 189; the curves are judged by eye */
{const t=F(cam,-62.500,GY,-GX,[0,0,1],[0,1,0]),dm=lathe(F(t,0,0,0,[1,0,0],[0,1,0]),[[6,20],[0,20.700],[-1.500,20.300],[-3.500,18.500],[-5,14],[-5.800,8],[-6,0]],grn,72);uvs(dm,(x,y,z)=>[x+z*.7,y+z*.7],14);
 const w=loft([[1,20.300],[4,19.800],[7,18.700],[9.500,16.500],[11.500,13]].map(([h,r],j)=>{const p=[];for(let i=0;i<=24;i++){const a=(-168+i*7.300)*PI/180;p.push([r*Math.cos(a),r*Math.sin(a),h])}const e=j*.45;p.push([r*.8,2-e,h],[r*.35,1.500-e,h],[-r*.05,-3-e,h],[-r*.5,-6.500-e,h],[-r*.8,-7-e,h]);return p}),btn,{crease:38});t.add(w);pt('thumb',t,{zoom:7,at:[0,0,10*S],n:[.35,.25,1]});k.extra('ros',t,true);k.extra('grip',t,true)}
/* ================= top ================= */
const SHU=49.500,SHY=88.300;
{const mm=k.mat('#1d1f22',{metalness:.5,roughness:.45}),s=G(cam,0,SHY-1.500,-SHU);s.rotation.set(-PI/2,0,0);/* local y points to the front */
 s.add(rb(24.500,25.500,3,1.200,blk,.2));const n=G(s,0,0,2.900);n.add(rb(20.500,24,.5,.8,mm,.1));for(const x of [1,-1]){put(n,box(1.200,24,2.200,mm),x*10.200,0,1.100);put(n,box(4.500,24,.8,mm),x*8.600,0,2.300)}put(n,ring(3.900,2.900,.5,nik),0,0,.3);put(n,cyl(2.900,.5,'#000'),0,0,.200);put(n,rb(2.200,4.500,.1,1,'#000',.02),0,6,.5);pt('accshoe',s,{zoom:6})}
{const g=snap([-44.500,130,-91.500],[0,-1,0],[0,0,1],0);g.add(ring(5.200,3,.35,nik));g.add(cyl(3,.12,'#000'));pt('extsock',g,{zoom:5.500})}
/* ================= viewfinder unit ================= */
{const fm=k.mat('#0d0e0f',{roughness:.62,metalness:.05}),PV=[102,80],N=7,rs=(u,hw,t,b,rt,rb0,cv=0)=>{const p=[],arc=(cx,cy,r,a0)=>{for(let i=0;i<=N;i++){const a=a0+i/N*PI/2;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};arc(hw-rt,t-rt,rt,0);arc(-hw+rt,t-rt,rt,PI/2);arc(-hw+rb0,b+rb0,rb0,PI);arc(hw-rb0,b+rb0,rb0,PI*1.500);return p.map(([x,y])=>[x,y-PV[1],-(u-PV[0]-cv*(1-Math.pow(x/hw,2)))])};
 /* fixed foot: a block with a round end on which the viewfinder turns */
 {const L0=[[78,62],[78,93.800],[90,94]];for(let i=0;i<=12;i++){const a=PI/2-i/12*PI*.75;L0.push([102+13.500*Math.cos(a),80+13.500*Math.sin(a)])}L0.push([111,62]);const o=loft([-21.500,-20.500,20.500,21.500].map((x,i)=>L0.map(([u,y])=>{const e=i%3?0:.8;return [x,y-(y>70?e:0),-(u-(u>90?e:0))]})),fm,{crease:28});cam.add(o);pt('vf',o,{zoom:8,at:[21*S,80*S,-95*S],n:[1,.3,-.4]});
  /* LOCK/RELEASE screw on the slope that shows when the viewfinder is turned up (p. 17) */
  const q=F(cam,0,80-13.500*.05,-(102+13.600),[-1,0,0],[0,1,-.05]);q.add(rb(27,15,.5,1.500,blk,.15));const v=G(q,0,-.500,.4);v.add(ring(6.700,6,.8,blk));v.add(cyl(5.900,1.500,btn,{top:5.600}));put(v,rb(2.300,6.300,.3,.4,'#000',.05),0,0,1.400);{const t=txt('LOCK',1.300);t.rotation.z=.6;put(q,t,-6.800,6,.56);const t2=txt('RELEASE',1.300);t2.rotation.z=-1.300;put(q,t2,9.600,1,.56);dot(q,-.5,7.200,.45,.56);dot(q,7.300,4.800,.45,.56)}pt('vflock',q,{zoom:5.500});k.extra('vfup',q)}
 const V=G(cam,0,PV[1],-PV[0]);
 /* sleeve that shows when the viewfinder is pulled out before it is turned up (p. 37); how far it comes out is judged from the drawing on p. 17 */
 V.add(loft([[70,.8],[71,0],[104,0]].map(([u,e])=>[[-22+e,1],[22-e,1],[22-e,9-e],[15,14.500-e],[-15,14.500-e],[-22+e,9-e]].map(([x,y])=>[x,y,-(u-PV[0])])),bd2,{crease:30}));
 const h=loft([rs(87,24.500,94.500,83,14,4),rs(89,25,97.800,80,15,4),rs(94,25.500,98.800,76,16,4),rs(99,26.300,99,70,16,5),rs(104,27.800,99.300,64,16,7),rs(110,28.300,99.700,61,16,10),rs(130,28.600,100.300,61,16,12),rs(134,28.300,100,61.200,16,12),rs(136.500,27.500,99,62.500,16,12)],fm,{crease:24,c0:0});V.add(h);pt('vf',h,{zoom:8,at:[28*S,4*S,-26*S],n:[.7,.3,-.7]});
 V.add(loft([rs(136,24.700,98,64,14,11),rs(143,24.700,98,64,14,11)],rub,{crease:40,c1:0}));
 for(const s of [1,-1])for(let i=0;i<3;i++){const b=rb(.5,11,.4,.2,blk,.1);b.rotation.y=s*PI/2;put(V,b,s*28.350,1,-(122.500+i*2.300-PV[0]))}
 /* rubber round the eyepiece; its rear edge is hollow in the middle */
 const er=(u,e,cv)=>rs(u,29.500-e,101.300-e,60.500+e,16,16,cv),ey=loft([er(141.700,1.200,0),er(142.500,0,0),er(152,0,2),er(155,.8,4),er(155.600,2.500,4.300),er(154.700,5.500,3.500),er(149,8.500,1),er(143,9.500,0)],rub,{crease:50,c0:0,c1:0});V.add(ey);pt('vfeye',ey,{zoom:6.500,at:[0,1*S,-52*S],n:[.15,.12,-1]});
 const inn=G(V,0,.900,-(144.500-PV[0]));inn.rotation.y=PI;put(inn,plate(rs(0,20.300,12,-12,10,10).map(([x,y])=>[x,y+PV[1]]),.6,k.mat('#101113'),.1),0,0,0);const ln=new T.Group;ln.add(rb(27,16.500,1.200,3.500,bd2,.2));put(ln,rb(24.500,14,.4,3,k.mat('#0a1220',{roughness:.05,metalness:.5}),.1),0,0,1);put(inn,ln,0,0,.4);pt('vflens',ln,{zoom:5.500});
 /* dial for the dioptre on the underside */
 const d=F(V,0,60.950-PV[1],-(125-PV[0]),[1,0,0],[0,0,1]);d.add(rb(24.500,11.300,.5,2.200,blk,.15));const dk0=G(d,0,0,.3);dk0.add(cyl(6,1.800,btn,{top:5.700}));put(dk0,cyl(3.700,.8,blk),0,0,1.700);for(let i=0;i<12;i++){const a=i/6*PI;line(dk0,[[3.900*Math.cos(a),3.900*Math.sin(a)],[5.500*Math.cos(a),5.500*Math.sin(a)]],.4,1.840,'#26292c')}line(d,[[-9,3.600],[-7.600,3.600]],.3,.55);line(d,[[-9,-3.600],[-7.600,-3.600]],.3,.55);line(d,[[-8.300,-4.300],[-8.300,-2.900]],.3,.55);pt('dioptre',d,{zoom:5.500});
 const q=F(V,0,100.400-PV[1],-(126-PV[0]),[-1,0,0],[0,0,1]);{const t=txt('PULL',1.900,{color:'#8b9092'});put(q,t,0,0,.05);put(q,plate([[-1.500,-3],[1.500,-3],[0,-4.500]].reverse(),.03,flat('#8b9092'),0),0,0,.03)}
 const HK=new T.Group;k.extras.vfup.on.push({obj:HK,home:{add(){V.rotation.x=.900;V.position.set(0,(PV[1]+22*Math.sin(.9))*S,-(PV[0]+22*Math.cos(.9))*S)},remove(){V.rotation.x=0;V.position.set(0,PV[1]*S,-PV[0]*S)}}})}
/* ================= underside ================= */
{const H=G(B,0,0,77.050);
 {const o=loft([[-77.300,.6],[-76.900,0],[-76,0]].map(([y,e])=>[...[[-11,24-e],[-7,28.300-e],[24,29.700-e],[84,29.700-e],[88,28.500-e],[89.500-e,24]].map(([u,x])=>[x,y,-u]),...[[89.500-e,-24],[88,-28.500+e],[84,-29.700+e],[24,-29.700+e],[-7,-28.300+e],[-11,-24+e]].map(([u,x])=>[x,y,-u])]),blk,{crease:24});cam.add(o);pt('body',o)}const z=.25;
 {const m=k.mat('#1b1d20',{metalness:.5,roughness:.45}),b=G(H,0,-12.300,-.1);b.add(rb(22.300,38.500,1.100,3.500,m,.2));pt('tb1',b,{zoom:7,at:[8*S,0,0]});const q=G(H,0,0,1);const sc=[];for(const x of [6.700,-6.700])for(const u of [-3,27])sc.push(scr(q,x,-u,0,2.500,nik));for(const s of [1,-1])for(const u of [3.900,9.500,14.800,20.300])put(q,rb(3.300,s?4.500:4,.08,1.500,'#000',0),0,0,0).position.set(s*7.500*S,-u*S,0);const sc0=G(q,6.700,3,0);sc0.add(ring(2.600,2.450,.05,nik));pt('tbscrew',sc0,{zoom:5});
  for(const [u,r,R0,id] of [[-2,1.900,2.900],[6.900,2.700,4.600],[20.500,3.600,5.700,'tripod']]){const h=G(q,0,-u,0);h.add(ring(R0,r,.35,nik));h.add(cyl(r,.12,'#000'));if(id)pt(id,h,{zoom:5.500})}}
 for(const u of [-5.500,40.200])for(const x of [16,-16]){const h=G(H,x,-u,z);h.add(ring(2.500,1.700,.15,nik));h.add(cyl(1.700,.1,'#000'));pt('ta100',h,{zoom:7})}
 {const s=G(H,-34,-39,-.05);s.add(rb(6,21.500,.5,1.200,blk,.15));/* unnamed cover, p. 18 */}
 {const s=G(H,0,-108.500,-.2);s.add(rb(46,7,1.200,1,blk,.2))}}
/* low box on the grip side near the bottom, with a small round window; the manual does not name it */
{const o=snap([-95,-68.800,-40],[1,0,0],[0,1,0],-.1);o.add(rb(20,11.300,1.200,2.500,blk,.3));put(o,ring(1.700,1.400,.1,nik),5,1,1.200)}
resolid();
/* ================= handle unit ================= */
/* outline from the side drawing: 142 mm long and 81 mm high; it stands in the accessory shoe. Its width follows the shoes on it and is judged by eye. */
const KIT=G(cam);k.extra('kit',KIT);const KL=F(KIT,0,0,0,[0,0,-1],[0,1,0]);
const knurl=(r,h,n,m=btn)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r-.5}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=box(.8,r*PI/n*.9,h-1.200,blk);b.rotation.z=a;put(g,b,r*Math.cos(a),r*Math.sin(a),h/2)}return g};
/* upright group: its z axis points up, x = w, y = towards the front */
const UP=(p,u,y,x)=>F(p,x,y,-u,[-1,0,0],[0,0,1]);const mm2=k.mat('#1d1f22',{metalness:.5,roughness:.45});
/* accessory shoe: rails along local y */
const shoe=(g,h=24)=>{put(g,rb(20.500,h,.5,.8,mm2,.1),0,0,0);for(const x of [1,-1]){put(g,box(1.200,h,2.200,mm2),x*10.200,0,1.100);put(g,box(4.500,h,.8,mm2),x*8.600,0,2.300)}return g};
{const hs=k.mat('#0e0f10',{roughness:.62,metalness:.08}),X=q=>q.map(([a,b])=>[(a-163)*.2217-42,92+(400-b)*.2217]),
 O=X([[185,50],[738,50],[765,68],[800,145],[796,180],[712,345],[690,365],[640,383],[490,408],[235,325],[166,245],[163,85],[168,62]]),I=X([[232,172],[262,147],[300,146],[340,154],[385,146],[440,155],[490,146],[545,154],[590,146],[660,146],[704,165],[712,195],[652,312],[636,322],[490,342],[410,330],[268,285],[236,240]]),wy=(y,u)=>at([[90,15],[105,15.500],[150,14.500],[170,13]],y);
 const m=holed(round(O.slice().reverse(),1),round(I.slice(),1),32,hs,1.200);{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i)/S-16,y=p.getY(i)/S,u=p.getX(i)/S;p.setZ(i,(Math.sign(z)*Math.max(.5,Math.abs(z)-(16-wy(y,u))))*S)}m.geometry.computeVertexNormals()}KL.add(m);pt('handle',m,{zoom:11,at:[30*S,130*S,14*S],n:[.2,.15,1]});
 const sd=(u,y,s)=>{const g=G(KL,u,y,s*(wy(y,u)+.02));if(s<0)g.rotation.y=PI;return g};for(const [u,y] of X([[231,88],[237,288],[672,342],[763,148]]))for(const s of [1,-1]){const g=sd(u,y,s);g.add(ring(2.200,1.200,.3,nik));put(g,cyl(1.200,.1,'#000'),0,0,.15)}
 for(const s of [1,-1])for(const [a,b] of [[[255,92],[665,92]],[[757,178],[678,312]]]){const [p,q]=X([a,b]),l=Math.hypot(q[0]-p[0],q[1]-p[1]),g=sd((p[0]+q[0])/2,(p[1]+q[1])/2,s),r=rb(l,3.300,.5,1.600,dk,.1);r.rotation.z=(s)*Math.atan2(q[1]-p[1],q[0]-p[0]);g.add(r)}
 const top=169.600;{const t=UP(KIT,-29,top,0);put(t,plate(rc([[-9,-16],[9,-16],[10,4],[7,12.500],[-7,12.500],[-10,4]],3),.9,hs,.3),0,0,-.1)}
 {const t=UP(KIT,43,top,0);put(t,rb(20,23,.8,2,hs,.2),0,0,-.1);const h=G(t,0,0,.7);h.add(ring(5.600,3.100,.6,nik));h.add(cyl(3.150,.15,'#000'));pt('h14',h,{zoom:5.500})}
 {const t=UP(KIT,74,top,0);pt('hshoe',shoe(t),{zoom:6})}
 {const f=F(KIT,0,152,42.050,[1,0,0],[0,1,0]);shoe(f,27);put(f,cyl(4.600,.35,k.mat('#2a2d30',{metalness:.5,roughness:.45})),1,0,.4);put(f,rb(1.600,5,.3,.7,k.mat('#2a2d30',{metalness:.5,roughness:.45}),.05),1,6,.4);pt('hfront',f,{zoom:5.500})}
 {const g=UP(KIT,SHU,92,0);put(g,cyl(3.900,3,nik),0,0,-3.200);put(g,plate(rc([[-13,-14],[13,-14],[13,14],[-13,14]],5),6,hs,.8),0,0,13);put(g,cyl(6,4,nik),0,0,18);const w=knurl(15,6.500,54);put(g,w,0,0,20.500);put(w,ring(8,5,.5,blk),0,0,6.400);put(w,cyl(4.900,.2,dk),0,0,6.450);pt('hlock',w,{zoom:6,n:[.9,.55,.2]})}}
/* ================= monitor unit ================= */
/* The top is measured from the drawing on p. 20, its height and length from the sizes on p. 189, the rest from the drawings on p. 19, 32, 36 and 38; depths there are judged by eye.
   Drawn in its place in the accessory shoe of the camcorder; with the handle on, it moves to the front shoe of the handle. */
const MON=G(cam);k.extra('mon',MON);
{const mb=k.mat('#0f1011',{roughness:.58,metalness:.08}),M=G(MON),PY=152,
 sl=(q,ys,m=mb,cr=28)=>{const cx=q.reduce((t,p)=>t+p[0],0)/q.length,cy=q.reduce((t,p)=>t+p[1],0)/q.length,o=loft(ys.map(([y,e])=>q.map(([w,u])=>{const l=Math.hypot(w-cx,u-cy),r=1-e/l;return [-(cx+(w-cx)*r),y,-(cy+(u-cy)*r)]})),m,{crease:cr});M.add(o);return o};
 /* foot with its lock screw, and a second foot on the back for the handle */
 {const f=UP(M,SHU,90,0);put(f,rb(18,18,1.500,.8,mm2,.2),0,0,-.300);put(f,rb(22,22,1,1,mm2,.2),0,0,2.800);const w=knurl(14.500,7,56);put(f,w,0,0,4);put(f,cyl(10,18,mb,{seg:48}),0,0,10);pt('mlockw',w,{zoom:6,n:[.7,.5,-.6]});
  const b=F(M,0,117,-70,[-1,0,0],[0,1,0]);put(b,rb(24,24,5,2,mb,.4),0,0,-7);put(b,rb(18,18,1.600,.8,mm2,.2),0,0,-.200);put(b,cyl(6,3,mb),0,0,-3);const v=knurl(12.500,3,50);put(b,v,0,0,-3.400);pt('mback',b,{zoom:6.500,n:[.2,.1,1]})}
 {const U=[];for(let i=0;i<=14;i++){const t=PI*i/14;U.push([13*Math.cos(t),47-13*Math.sin(t)])}sl([...U,[-13,64],[13,64]],[[103,1],[104.500,0],[139,0]])}
 const Q=rc([[-52,-33],[52,-33],[52,75],[-52,75]],6,5),body=sl(Q,[[135.500,9],[137,5],[142,1.500],[148,.4],[151.300,0],[PY,.7]]);pt('munit',body,{zoom:10,at:[-6*S,PY*S,-20*S],n:[-.3,.8,-1]});
 /* block with the XLR terminals on the grip side */
 {const bl=loft([[92,3,1],[94,1,0],[118,0,0],[135,0,0],[141,0,0]].map(([y,e,d])=>{const f=(141-y)*.12;return [[14,-14+e+f],[63-d-2,-14+e+f],[63-d,-12+e+f],[63-d,46-e],[61-d,48-e],[14,48-e]].map(([w,u])=>[-w,y,-u])}),mb,{crease:28});M.add(bl);pt('munit',bl)}
 /* operation panel, p. 20 */
 {const P=G(M,0,PY+.05,15);P.rotation.x=-PI/2;const O=G(P);O.rotation.z=PI;const px=(X,Y)=>[X-3,Y],B=(id,X,Y,r,s,lab,o={})=>{const g=G(O,X-3,Y,0);g.add(ring(r+1.500,r+.2,.7,blk));g.add(cyl(r,1.300,btn,{top:r-.35}));if(s)put(g,txt(s,2.500),0,0,1.380);pt(id,g,{zoom:4.800});if(lab){const t=G(O,X-3+(o.dx||0),Y+(o.dy||7.100),.06),q=txt(lab,1.750);q.scale.x*=.88;t.add(q)}return g};
  B('mdisp',-36.500,-26.300,4,'','DISP.');B('m8',-36.500,-43.300,4,'8','WFM');B('m9',-36.500,-60.600,4,'9','EDGE MON.');B('mindex',-23.400,-60.600,4,'','INDEX');B('mmenu',-10.200,-60.600,4,'','MENU');B('mcancel',3,-60.600,4,'','CANCEL');B('mrec',-16.700,-78.100,5,'','START/\nSTOP',{dx:-12.200,dy:.100});
  for(const [Y,ids] of [[-26.300,[['m10',10,'rew'],['m11',11,'play'],['m12',12,'ff']]],[-43.300,[['m13',13,'prev'],['m14',14,'stop'],['m15',15,'next']]]]){const f=G(O,-10.100-3,Y,0);f.add(plate(rr(18.500,5.600,5.500),.6,blk,.1));ids.forEach(([id,n,ic],i)=>{const g=G(f,(i-1)*11.300,0,.3),q=i==1?rr(5.500,4.100,.2,1):rc(i?[[-5.500,-4.100],[2,-4.100],[5.300,-2],[5.300,2],[2,4.100],[-5.500,4.100]]:[[5.500,4.100],[-2,4.100],[-5.300,2],[-5.300,-2],[-2,-4.100],[5.500,-4.100]],1.200);g.add(plate(q,1.200,btn,.2));put(g,txt(String(n),1.500),0,2,1.300);const z=1.300,tri=(x,d)=>put(g,plate((d>0?[[x-1.200,1],[x-1.200,-1],[x+1.200,0]]:[[x+1.200,-1],[x+1.200,1],[x-1.200,0]]).slice().reverse(),.03,w1,0),0,-1.300,z),bar=(x,w=.4)=>put(g,box(w,2,.04,w1),x,-1.300,z);
    if(ic=='rew'){tri(-1.300,-1);tri(1.300,-1)}if(ic=='ff'){tri(-1.300,1);tri(1.300,1)}if(ic=='play'){tri(-2,1);line(g,[[-.500,-2.200],[.500,-.400]],.25,z+.03);bar(1.500,.8);bar(2.800,.8)}if(ic=='stop')put(g,box(1.900,1.900,.04,w1),0,-1.300,z);if(ic=='prev'){bar(-2.700);tri(-1.200,-1);tri(1.300,-1)}if(ic=='next'){tri(-1.300,1);tri(1.200,1);bar(2.700)}pt(id,g,{zoom:4.800})})}
  {const g=G(O,0,-78.200,0);g.add(ring(8,7.400,.9,blk));g.add(cyl(7.400,.6,bd2));jring(g,5.900,.65);put(g,ring(4.500,3.800,1.700,btn),0,0,0);put(g,cyl(3.500,1.900,btn,{top:3.300}),0,0,0);put(g,txt('SET',1.900),0,0,1.950);pt('mjoy',g,{zoom:5})}
  /* sound controls */
  {const at2=(X,Y)=>G(O,...px(X,Y),.05),tx=(s,X,Y,h=1.500)=>at2(X,Y).add(txt(s,h));line(O,[px(14.200,-17.500),px(14.200,-78.300),px(54,-78.300)],.2,.05,'#3a3d40');line(O,[px(14.200,-17.500),px(48,-17.500)],.2,.05,'#3a3d40');line(O,[px(16.500,-50),px(32,-50)],.15,.05,'#8b9092');
   for(const i of [0,1]){const n=i+1,Y=-26.500*i;{const s=at2(30,-30.700+Y);s.add(rb(6.300,10.300,.35,3,blk,.1));put(s,rb(4.200,8,.06,2.050,dk,0),0,0,.33);const kn=G(s);put(kn,rb(3.900,4.400,1.300,1.700,btn,.3),0,0,.3);put(kn,box(2.700,.4,.06,w1),0,0,1.620);slide('ch'+n+'am',s,kn,[[0,1.200],[0,-1.600]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:4.800});tx('A',23.300,-29.400+Y,1.700);tx('M',23.300,-32.200+Y,1.700);for(const q of [-29.200,-31.400])dot(O,...px(25.300,q+Y),.28,.07);tx('CH'+n,19.300,-25+Y,1.800)}
    {const s=at2(21.600,-42.100+Y);s.add(rb(6.300,11.800,.35,3,blk,.1));put(s,rb(4.200,9.300,.06,2.050,dk,0),0,0,.33);const kn=G(s);put(kn,rb(3.900,4.400,1.300,1.700,btn,.3),0,0,.3);put(kn,box(2.700,.4,.06,w1),0,0,1.620);slide('in'+n,s,kn,[[0,2.200],[0,0],[0,-2.200]],s=>Math.max(0,['LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i])),{zoom:4.800});tx('LINE',32.500,-40.300+Y);tx('MIC',32,-43.100+Y);tx('MIC+48V',34.600,-46+Y);for(const [a,b] of [[-40.200,-40.200],[-42.100,-43.100],[-44,-46]]){dot(O,...px(26.700,a+Y),.25,.07);line(O,[px(26.700,a+Y),px(26.900,b+Y),px(28.500,b+Y)],.18,.06)}}
    {const g=at2(45,-36.800+Y),w=G(g);g.add(ring(8.300,7.800,.7,blk));w.add(cyl(7.700,2.300,btn));for(let j=0;j<40;j++){const a=j/20*PI,b=box(.5,.6,2.200,bd2);b.rotation.z=a;put(w,b,7.700*Math.cos(a),7.700*Math.sin(a),1.200)}for(let j=0;j<=10;j++){const a=(180-j*27)*PI/180;if(j%5==0){const t=txt(String(j),1.500);t.rotation.z=a+PI/2;put(w,t,5*Math.cos(a),5*Math.sin(a),2.380)}else line(w,[[4.800*Math.cos(a),4.800*Math.sin(a)],[6*Math.cos(a),6*Math.sin(a)]],.28,2.360)}pt('dial'+n,g,{zoom:4.800});dot(O,...px(34.800,-36.800+Y),.45,.07);S1.push(s=>w.rotation.z=((s.lv||[])[i]??0)*27*PI/180)}}
   inv(at2(41.600,-50),'AUDIO LEVEL',17,1.700);
   /* clear cover; clicks go through it, only its edge answers. The drawing shows openings beside the two dials. */
   const cmt=new T.MeshStandardMaterial({color:new T.Color('#3a4044').convertSRGBToLinear(),transparent:true,opacity:.16,roughness:.1,metalness:.1,side:T.DoubleSide,depthWrite:false}),c=G(O),R0=[px(14.200,-17.500),px(48.200,-17.500),px(48.200,-23),px(53,-23),px(53,-28.700),px(45,-28.700),px(38,-31.500),px(36.500,-37),px(38,-42),px(45,-44.600),px(53,-44.600),px(53,-55.200),px(45,-55.200),px(38,-58),px(36.500,-63.500),px(38,-68.500),px(45,-71.200),px(53,-71.200),px(53,-78.300),px(14.200,-78.300)],p=plate(rc(R0.slice().reverse(),1.500),.8,cmt,.1);p.traverse(o=>{if(o.isMesh){o.castShadow=false;o.raycast=()=>{}}});put(c,p,0,0,3.500);const e=new T.Group;const rq=rc(R0,1.500);line(e,[...rq,rq[0]],.3,4.350,'#4a4e51');c.add(e);const bar=put(c,rb(33,2.600,3.800,.5,k.mat('#17191b',{roughness:.4}),.3),28.200,-19,.400);pt('mcover',bar,{zoom:6,n:[0,-.4,1]})}}
 /* raised front part with the MIRROR button; the gap between its two halves takes the hinge */
 {sl([[-14,-33],[52,-33],[52,-3],[-14,-3]],[[151,0],[162.500,0],[165,1],[166.200,3]]);sl([[-52,-33],[-42,-33],[-42,-3],[-52,-3]],[[151,0],[162.500,0],[165,1],[166,2.500]]);const g=UP(M,-12.700,166.250,0);put(g,rb(56,18,.15,1.200,bd2,.03),14.500,0,-.05);const b=G(g,29.500,0,.1);b.add(ring(5.200,3.900,.5,blk));b.add(cyl(3.700,.8,btn));pt('mirror',b,{zoom:5});const t=G(g,18.500,0,.15);t.add(txt('MIRROR',2.100));
  const r=k.mesh(new T.CylinderGeometry(6*S,6*S,27.500*S,32),mb);r.rotation.z=PI/2;put(M,r,28,159,18);
  const H=G(M,0,159,18);H.rotation.x=-.262;H.add(loft([[0,4.500],[37,4.500]].map(([y,d])=>[[14.200,y,d],[41.800,y,d],[41.800,y,-d],[14.200,y,-d]]),mb,{crease:30}));
  const N=G(H,0,75,-1.500),pb=loft([-39,-38.500,-37,0,34,37.500,39].map((y,i)=>{const e=i==0||i==6?2:i==1||i==5?.6:0;return rc([[-51.500+e,-6+e*.6],[51.500-e,-6+e*.6],[51.500-e,6-e*.6],[-51.500+e,6-e*.6]],2.500,3).map(([x,z])=>[x,y,z])}),mb,{crease:28});N.add(pb);
  const f=F(N,0,0,-6.050,[-1,0,0],[0,1,0]);put(f,rb(96,68,.3,3,k.mat('#040506',{roughness:.14,metalness:.25}),.05),0,2.500,0);line(f,[[-48,-33.500],[48,-33.500]],.3,.05,'#26292c');
  const sc=k.screen(87*S,48.900*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C300_LCD.start()}catch(e){q=window.C300_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.C300_LCD(c,q);c.restore()});put(f,sc,0,-2.500,.36);pt('lcd',N,{zoom:8,at:[0,0,-6*S],n:[0,.1,-1]})}
 /* XLR terminals: CH1 on the right, CH2 on the left (p. 19) */
 for(const [id,u,n] of [['xlr1',2,1],['xlr2',30,2]]){const g=F(M,-63.050,113,-u,[0,0,1],[0,1,0]);g.add(ring(12.200,11,1.500,blk));g.add(ring(11,9.700,1.900,nik));g.add(cyl(9.700,.6,'#0a0b0c'));for(const [p,q] of [[-3.900,0],[3.900,0],[0,-4]]){put(g,ring(1.500,1,.5,k.mat('#1a1c1f')),p,q,.6);put(g,cyl(1,.1,'#000'),p,q,.620)}const l=G(g,0,-12.500,0);l.add(rb(5.500,6.500,2.200,.8,k.mat('#c4c8ca',{metalness:.6,roughness:.4}),.3));put(g,txt('CH'+n,1.700),0,14.300,.05);pt(id,g,{zoom:5.500})}
 /* microphone holder */
 {const hm=k.mat('#101112',{roughness:.62}),C=[-106,143],H=G(M),Z0=-20,Z1=10,rg=(a,b,z0,z1,p0,p1)=>{const q=[];for(let i=0;i<=28;i++){const t=p0+(p1-p0)*i/28;q.push([C[0]+a*Math.cos(t),C[1]+a*Math.sin(t)])}for(let i=28;i>=0;i--){const t=p0+(p1-p0)*i/28;q.push([C[0]+b*Math.cos(t),C[1]+b*Math.sin(t)])}return put(H,plate(q,z1-z0,hm,.5),0,0,z0)};
  const up=rg(18.700,15.500,Z0,Z1,.55,PI-.1),lo=rg(18.700,15.500,Z0,Z1,PI-.06,2*PI+.500);for(const t of [1.200,2.300,3.900,5.200]){const b=rb(7,3.400,29,1.200,rub,.4);b.rotation.z=t+PI/2;put(H,b,C[0]+14*Math.cos(t),C[1]+14*Math.sin(t),Z0+.5)}pt('micholder',up,{zoom:7,n:[-.4,.4,1]});pt('micholder',lo);
  H.add(loft([[-24,.8],[-23,0],[13,0],[14,.8]].map(([z,e])=>[[-88,157-e],[-81+e,157-e],[-76,150-e],[-60,147-e],[-51,147],[-51,126+e],[-62,126+e],[-72,131+e],[-88,140]].map(([x,y])=>[x,y,z])),hm,{crease:30}));
  const sk=UP(H,8,156.500,-85);sk.add(cyl(3,4,nik));put(sk,knurl(5.200,8,26),0,0,3.500);pt('mlock',sk,{zoom:5,n:[.2,.7,-.6]});for(const z of [-16,-3]){const c=k.mesh(new T.CylinderGeometry(4*S,4*S,6*S,24),hm);c.rotation.z=PI/2;put(H,c,-68,127.500,z)}
  const g=G(H,-93,125.500,-5);for(const z of [-3,3]){const c=k.mesh(new T.TorusGeometry(3.600*S,.9*S,8,28,PI*1.450),hm);c.rotation.z=2.700;c.scale.x=1.400;put(g,c,0,-1,z)}put(g,box(7,1.800,7.500,hm),1,2,0);pt('mclamp',g,{zoom:5,n:[-.4,-.1,1]})}
 /* the two cables of the unit, one set for each place of the unit */
 const cbm=k.mat('#0d0e0f',{roughness:.6}),plug=(p,n)=>{put(p,cyl(7.200,8,nik,{seg:40}),0,0,.5);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.4,.6,6,k.mat('#6f7476',{metalness:.7,roughness:.5}));b.rotation.z=a;put(p,b,7.200*Math.cos(a),7.200*Math.sin(a),4.500)}put(p,cyl(7,16,cbm,{top:6.600}),0,0,8.500);put(p,cyl(6,9,cbm,{top:4.300}),0,0,24.500);const s=G(p,0,6.900,16);s.rotation.x=-PI/2;put(s,rb(5,8,.4,2,k.mat('#d8dcdc'),.05),0,0,0);const t=txt(String(n),3,{color:'#141517'});t.rotation.z=PI;put(s,t,0,0,.45)};
 k.scene.updateMatrixWorld(true);const wp=(f,x,y,z)=>f.localToWorld(new T.Vector3(x*S,y*S,z*S)).sub(cam.position).divideScalar(S).toArray();
 const CB=[0,1].map(far=>{const g=G(MON),dz=far?114:0,dy=far?35:0;[[FB,0],[FA,1]].forEach(([f,i])=>{const a=G(g);const h=f==FB?-.500:.500,p0=wp(f,h,67.500,2),nz=new T.Vector3(0,0,1).applyQuaternion(f.quaternion);a.position.set(p0[0]*S,p0[1]*S,p0[2]*S);a.quaternion.copy(f.quaternion);plug(a,i+1);
   const w=i?55:40,e=[-w,118+dy,-48+dz],o=(d,y,s=0)=>[p0[0]+nz.x*d+s,y,p0[2]+nz.z*d],P=far?[o(32,67.500),o(50,68),[p0[0]+nz.x*66-8,80+i*4,p0[2]+nz.z*66+4],[-88-i*7,112+i*3,-138],[-84-i*7,142+i*2,-90],[-70-i*8,158,-20],[-w-4,155,40],e]:[o(32,67.500),o(48,68),[p0[0]+nz.x*62-6,76+i*4,p0[2]+nz.z*62+4],[-88-i*7,96+i*3,-132],[-76-i*7,112+i*3,-96],[-w-4,118,-66],e];
   {const o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(q[0]*S,q[1]*S,q[2]*S)),false,'centripetal'),90,2.900*S,10,false),cbm);o.castShadow=false;g.add(o)}const b=F(g,e[0],e[1],e[2],[-1,0,0],[0,1,0]);b.add(cyl(4.600,7,cbm,{top:3.300}));});pt('mcable',g,{zoom:12,at:[-95*S,90*S,-110*S],n:[-1,.3,-.7]});return g});
 const move=v=>{M.position.set(0,v?35*S:0,v?114*S:0);CB[0].visible=!v;CB[1].visible=!!v},HOOK=new T.Group;k.extras.kit.on.push({obj:HOOK,home:{add(){move(1)},remove(){move(0)}}});move(0)}
/* ================= camera grip on the thread ================= */
/* The same grip form as on the EOS C300 Mark II, checked against the drawings on p. 21 and 32 and the photos; reach and width follow from the sizes on p. 189. */
{const GR=G(cam);k.extra('grip',GR);const T0=[[59.800,85,104,1,30],[59,82,106.500,-6,35],[57,77,108.300,-13,40],[53,73,109.500,-18,44.500],[48,71,110.300,-22,47.500],[43,72,110.900,-24.700,49],[40.500,76,111.200,-24.900,49],[39,79,111.300,-24.400,48.700],[35,81,111.800,-22,47],[28,81,112.300,-20.200,45],[19,81,112.800,-21.300,43.500],[10,81,113.300,-22.700,43],[0,81,113.500,-23,43],[-20,81.200,113,-23,43],[-36,81.500,112.200,-23,43],[-43,82,111.800,-20.500,42.500],[-48,85,111.300,-16,42],[-54,90,110.800,-8.500,41],[-60,95.500,109.800,-1.500,39],[-63.800,100,108,3,36]];
 const sec=([y,a,b,f,r],N=56)=>{const p=[],cw=(a+b)/2,cu=(f+r)/2,hw=(b-a)/2,hu=(r-f)/2,e=2/(y>44?2.500:2.900);for(let i=0;i<N;i++){const t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t);p.push([-(cw+hw*Math.sign(c)*Math.pow(Math.abs(c),e)),y,-(cu+hu*Math.sign(s)*Math.pow(Math.abs(s),e))])}return p};
 const up=T0.slice(0,8),md=T0.slice(7,16),lw=T0.slice(15),us=loft(fine(up.map(q=>sec(q)),2),blk,{crease:60}),ls=loft(fine(md.map(q=>sec(q)),2),leather,{crease:60}),bt=loft(fine(lw.map(q=>sec(q)),2),blk,{crease:60});uvs(ls,(x,y,z)=>[Math.atan2(z+10,x+97)*24,y]);GR.add(us);GR.add(ls);GR.add(bt);pt('grip',us,{zoom:9,at:[-98*S,10*S,-8*S],n:[-.6,.15,1]});pt('grip',ls);pt('grip',bt);
 {const g=loft([40.700,39.900,39.100].map((y,i)=>sec([y,77+i,111.600-(i%2?0:.4),-25.200,49.300])),blk,{crease:40});GR.add(g);pt('grip',g)}
 k.scene.updateMatrixWorld(true);const os=(p,d,up=[0,1,0],l=0)=>{const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects([us,ls],false)[0];if(!h){console.log('no grip surface',p);return G(GR,...p)}const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,l);return F(GR,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
 /* neck that carries the locking ring */
 {const n=loft([[-34,72,4,38],[-32,70,2,41],[-10,68.500,3,46],[24,66.500,3,46],[40,64.500,1,44],[50,64.500,-2,42],[55,68,1,38]].map(([y,a,f,r])=>round([[a,f],[84,f-2],[84,r+1],[a,r]],2).map(([w,u])=>[-w,y,-u])),blk,{crease:38});GR.add(n);pt('grip',n);solid.push(n)}
 /* front: REC, dial on top */
 {const r=os([-87.500,51.300,80],[0,0,-1],[0,1,0],-.8);r.add(ring(6.700,5.600,.9,blk));r.add(cyl(5.500,2,btn,{top:5.100}));pt('grec',r,{zoom:5});
  const d=os([-90,90,1.500],[0,-1,0],[0,0,-1],-5.600),w=k.mesh(new T.CylinderGeometry(6.900*S,6.900*S,17.500*S,44),btn),o=G(d);w.rotation.z=PI/2;const q=new T.Group;q.add(w);for(let i=0;i<40;i++){const a=i/20*PI,c=box(17.600,.5,.8,bd2);c.rotation.x=a;put(q,c,0,-6.900*Math.sin(a),6.900*Math.cos(a))}q.scale.x=1;o.add(q);put(d,frame(20,10,.8,1.400,2.500,blk),0,0,5.200);S1.push(s=>q.rotation.x=(s.gd||0)*.2);pt('gdial',d,{zoom:5,n:[0,-.4,1],at:[0,0,7*S]})}
 for(const [t0,x,z] of [['START/\nSTOP',-86,8],['MAGN.',-88,-37]]){const q=os([x,90,z],[0,-1,0],[0,0,1],.12);q.add(txt(t0,1.700))}
 /* rear: MAGN. button (7) and joystick */
 {const b=os([-82.500,51.300,-90],[0,0,1],[0,1,0],-.6);b.add(rnd(b,0,0,.3,3.400,'7'));pt('g7',b,{zoom:5});const j=os([-99,51.300,-90],[0,0,1],[0,1,0],-1.200);j.add(cyl(8.500,2,blk,{top:7.800}));j.add(ring(6.900,6.300,2.300,bd2));const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.6,-.4],[.6,-.4],[0,.6]],.05,m,0);t.rotation.z=a-PI/2;put(j,t,5.300*Math.cos(a),5.300*Math.sin(a),2.030)}put(j,cyl(4,1.800,btn,{top:3.700}),0,0,1.900);put(j,ring(3.700,2.300,2.300,btn),0,0,1.900);put(j,cyl(2.300,.1,'#1d1f22'),0,0,3.700);pt('gjoy',j,{zoom:5});}
 /* lock screw that turns onto the thread, with the connection plug in its middle */
 {const d=G(cam,-58.800,GY,-GX);k.extra('grip',d);d.rotation.y=-PI/2;const l=G(d);l.add(k.tube(24.300*S,24.300*S,21.200*S,9.500*S,btn));put(l,cyl(23.500,2.500,btn,{seg:64}),0,0,8);for(let i=0;i<72;i++){const q=i/36*PI,b=box(1.100,1.250,8.600,blk);b.rotation.z=q;put(l,b,24.300*Math.cos(q),24.300*Math.sin(q),4.800)}pt('gscrew',l,{zoom:6,at:[23*S,2*S,4*S],n:[1,.15,.5]});const e=G(d,0,0,9);e.add(cyl(21,6,blk,{seg:64}));pt('grip',e);
  /* the plug sits in the terminal; its rear end shows inside the lock screw */
  const p=G(d,0,0,-20);p.add(cyl(2.400,5,nik));put(p,cyl(4.700,8,blk),0,0,3.500);put(p,cyl(3.300,10,cvm),0,0,11);pt('gplug',p,{zoom:5,at:[0,0,8*S]})}
 /* grip belt; its loops are in the drawings, width and curve are judged by eye from the photos */
 {const BG=G(GR),lb=G(GR,-114.800,43,-33.700);put(lb,frame(17.500,13,3,2.400,1.500,blk),0,0,0).rotation.y=-PI/2;pt('belt',lb);const l2=G(GR,-106,-56,-7.500);put(l2,frame(20,12,3,2.200,1.500,blk),0,0,0).rotation.y=-PI/2;pt('belt',l2);const sh=y=>at([[-58,-22],[47,4]],y);
  const Y=[[47,118.3,7,24],[46,118.7,12,29],[42,120.4,6,34],[34,123.2,0,39.5],[22,126.6,-5,43],[8,128.8,-7.5,45],[-6,129.6,-7.5,45],[-20,128.8,-5.5,44],[-34,126.3,-1,42],[-46,122.6,6,39.5],[-54,118.9,13,37],[-58,116.4,18,34]].map(([y,w,a,b])=>[y,w,a+sh(y),b+sh(y)]),N=10;
  const rows=fine(Y.map(([y,w,a,b])=>{const p=[];for(let i=0;i<=N;i++){const f=i/N*2-1;p.push([-(w-3.800*f*f),y,-((a+b)/2+(b-a)/2*f)])}for(let i=N;i>=0;i--){const f=i/N*2-1;p.push([-(w-3.800*f*f-4.200*(1-.75*f*f)),y-.4,-((a+b)/2+(b-a)/2*f*.97)])}return p}),2);const pad=loft(rows,k.mat('#0d0e0f',{roughness:.5}),{crease:55});BG.add(pad);
  for(const s of [0,1])tube(BG,Y.slice(1,-1).map(([y,w,a,b])=>[-(w-3.800*.77+.1),y,-(s?b-(b-a)*.06:a+(b-a)*.06)]),.22,k.mat('#26292c'));
  const wn=F(BG,-128.200,-6,-9.500,[0,0,1],[0,1,0]);wn.rotation.set(-.24,-PI/2,0,'YXZ');wn.rotation.set(0,-PI/2,0);const wr=new T.Group;wr.rotation.z=.24;wn.add(wr);put(wr,rb(24,50,.6,9,dk,.1),1,0,.6);put(wr,frame(26,52,1.100,1.800,10,blk),1,0,.6);put(wr,rb(15,46,1,1,bd2,.2),1,0,1.100);put(wr,frame(17.500,22,2.600,2.600,2,blk),1,-2,1.500);put(wr,rb(17.500,3,2.600,1,blk,.3),1,-2,1.700);
  const ribbon=(L0,w)=>{const q=L0.map(([x,y,z],i)=>{const a=L0[Math.max(0,i-1)],b=L0[Math.min(L0.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*.8,ny=dx/l*.8;return [[x+nx,y+ny,z-w/2],[x+nx,y+ny,z+w/2],[x-nx,y-ny,z+w/2],[x-nx,y-ny,z-w/2]]});const o=loft(fine(q,3),k.mat('#101113',{roughness:.85}),{crease:40});BG.add(o)};ribbon([[-114.800,40,-33.700],[-115.500,46.500,-33.700],[-117,49,-32],[-119.500,47.500,-30],[-121,41,-27]],12.500);ribbon([[-105.500,-54,-8],[-107,-61.500,-8],[-111,-62.500,-7],[-115.500,-58,-5.500],[-118.500,-51.500,-4]],12.500);
  pt('belt',BG,{zoom:9,n:[-1,.15,.1],at:[-131*S,-2*S,-14*S]})}
 GR.scale.z=.87;GR.scale.x=.915;GR.position.set(4.600*S,0,-12.950*S)}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
/* parts that are not on the model now are put on for a moment, or their direction would be wrong */
{const off=[];for(const e of Object.values(k.extras))for(const q of [...e.on,...e.off])if(!q.obj.parent&&q.home.isObject3D){q.home.add(q.obj);off.push(q)}
k.scene.updateMatrixWorld(true);const Wn={strap:[1,.4,.1],vfeye:[.25,.15,-1],dioptre:[-.3,-.8,-1],accshoe:[.05,1,-.6],power:[1,.6,.1],hook:[1,.7,.3],h14:[.2,1,-.5],hshoe:[.1,1,-.5],hfront:[-.2,.2,1],hlock:[.9,.6,-.2],gdial:[-.4,.8,.8],gscrew:[1,.35,-.3],mirror:[0,1,-.55],mcover:[0,1,-.6],gplug:[.35,.35,-1],extsock:[-.1,1,-.5],battrel:[-.2,.1,-1]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}
for(const q of off)q.home.remove(q.obj)}
/* an extra that also needs what another extra puts on: an empty bay needs the open cover */
for(const [a,b] of [['batt','empty']]){for(const q of k.extras[a].on)k.extras[b].on.push({obj:q.obj,home:{add:o=>q.home.add(o),remove(){}}});for(const q of k.extras[a].off)if(!k.extras[b].off.some(w=>w.obj==q.obj))k.extras[b].off.push(q)}
/* the grip taken off: the same grip, moved to the side, so that its lock screw and plug can be seen */
k.extras.solo={on:k.extras.grip.on.map(q=>{const x=q.obj.position.x;return {obj:q.obj,home:{add:o=>{o.position.x=x-90*S;q.home.add(o)},remove:o=>{o.position.x=x}}}}),off:[...k.extras.grip.off]};
};
