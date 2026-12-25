/* Canon EOS C100 Mark II: 3D model. All sizes are in mm, measured from the straight-on drawings in the instruction manual (p. 16-19). Their scale follows from the size on p. 204: 147 x 174 x 169 mm with the thumb rest. Labels, colors and finish follow Canon's own product photos.
   Scale: 1 unit = 23.8 mm (S = 0.042 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the POWER switch is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C1M2_BUILD=(k,mod)=>{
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

const grn=(()=>{const m=k.mat('#0b0c0d',{roughness:.62,metalness:.06}).clone(),t=grain.clone();t.needsUpdate=true;m.bumpMap=t;m.bumpScale=.016;m.side=T.DoubleSide;m.shadowSide=T.BackSide;return m})();
const cvm=k.mat('#121315',{roughness:.7}),bat=k.mat('#0b0c0d',{roughness:.55}),w1=k.mat(ink);
/* ================= camera body ================= */
/* half width, front and rear face, by height */
const XL=[[-78,42],[-77.300,43.300],[-74,43.800],[-42,44.600],[-34,45.500],[35,45.500],[43,44],[50,40.500],[60,35],[66,31.500],[72,27],[73.500,24]];
const FU=[[-78,16],[35,15.500],[54,14.600],[58,15.400],[62,17.500],[66,21],[70,28],[72,34],[73.500,40]],RU=[[-78,104.500],[-77.300,105.300],[-34.100,105.300],[-33.900,102],[35.300,102],[35.800,109.800],[43,108.600],[50,107],[55,105.300],[60,101],[66,95],[70,88],[73.500,79]];
{const ys=[-78,-77.300,-74,-66,-63,-58,-53,-46,-42,-34.100,-33.900,-15,5,28,35.300,35.800,43,50,55,59,63,66,70,72,73,73.500];
 const rows=ys.map(y=>{const e=y<-77.8||y>73.3?.6:0,b=at(XL,y)-e,f=at(FU,y)+e,r=at(RU,y)-e,p=[],fx=b*.72;
  for(let i=0;i<=8;i++){const x=-fx+2*fx*i/8;p.push([x,y,-(f+.4*(x/fx)**2)])}
  const rb0=y>35.5?b-3.500:b-2;/* the rear housing is narrower */
  p.push([b*.88,y,-(f+1.300)],[b-1.200,y,-(f+3.300)],[b,y,-(f+6.500)],[b,y,-60],[b,y,-74],[b-.8,y,-(r-13)],[rb0+1.500,y,-(r-4)],[y>-77.200&&y<-34?40.500:rb0-3,y,-r]);
  for(const x of [15,0,-20,-32])p.push([Math.sign(x)*Math.min(Math.abs(x),rb0-4),y,-r]);p.push([-rb0+3,y,-r],[-rb0-1.500,y,-(r-4)],[-(b-.8),y,-(r-13)],[-b,y,-74],[-b,y,-60],[-b,y,-(f+6.500)],[-(b-1.200),y,-(f+3.300)],[-b*.88,y,-(f+1.300)]);return p});
 const main=loft(rows,blk,{crease:27,open:p=>(-p[2]>95&&p[1]<-33.950&&p[1]>-77.200&&p[0]<40.600)||(-p[2]<18&&Math.abs(p[0])<34&&Math.abs(p[1])<36.500)});cam.add(main);pt('body',main,{zoom:14,n:[.5,.3,1]})}
/* hump on top that carries the accessory shoe. [u, half width, top] */
const HP=[[18,20,64.500],[19.500,20.500,68],[22,21,72],[26,21.200,76],[29.500,21.300,80.500],[31.500,21.300,82.300],[57.500,21.300,82.300],[60,21.300,81.600],[68,20.800,81.600],[73,19.500,80],[80,17.500,77],[88,15.500,72]];
const hs=(u,b,t,r=8,lo=60)=>{const q=[];r=Math.min(r,(t-lo)*.7);q.push([b+1.500,lo],[b+.9,Math.min(t-r,71)]);for(let i=0;i<=8;i++){const a=i/8*PI/2;q.push([b-r+r*Math.cos(a),t-r+r*Math.sin(a)])}return [...q,[5,t],[0,t],[-5,t],...q.slice().reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,-u])};
{const o=loft(HP.map(q=>hs(...q)),blk,{crease:30});cam.add(o);pt('body',o);
 /* raised strip that runs up to the viewfinder joint */
 const s=loft([[62,80.500],[65,82.200],[68.500,85.200],[72,88.600],[76,91.300],[81,92],[87,92]].map(([u,t])=>hs(u,10.800,t,2.500,72)),blk,{crease:24});cam.add(s);pt('body',s)}
/* round collar behind the lens mount */
{const m=G(cam);const c=lathe(m,[[18,54.800],[13.500,54.800],[11,54.200],[10.700,53.200],[5.300,46.800],[5,45.900]],grn,128);uvs(c,(x,y,z)=>[x,y+z],14);pt('body',c);
 const c2=lathe(m,[[5,45.900],[4.700,45.600],[2.300,44.600],[1.900,43.800],[.1,37],[0,36.200],[.2,34.500],[.6,33]],bd2,128);pt('body',c2);
 for(let i=0;i<6;i++){const a=PI/2+i*PI/3,q=G(m,40*Math.cos(a),40*Math.sin(a),-.750);q.lookAt(q.position.clone().add(new T.Vector3(.27*Math.cos(a),.27*Math.sin(a),1)));q.add(ring(2.200,1.500,.35,bd2));scr(q,0,0,.05,1.400,bd2)}}
/* lip under the lens */
{const lp=e=>{const q=[];for(const s of [1,-1]){const a=[[38.500,24],[37,19],[34,12],[31.500,0],[30,-6],[27,-11.500],[22,-15],[14,-16.600],[6,-17]].map(([x,u])=>[s*(x-e),u+(u<8?e*.9:0)]);q.push(...(s>0?a:a.reverse()))}return q};
 const tp=u=>u>12?-60:u>8?-62:u>2?-63.300:-63.300-(2-u)*.14;
 const o=loft([lp(4.500).map(([x,u])=>[x,-78,-u]),lp(3).map(([x,u])=>[x,-77.300,-u]),lp(.8).map(([x,u])=>[x,-71,-u]),lp(0).map(([x,u])=>[x,tp(u)-1.800,-u]),lp(1.600).map(([x,u])=>[x,tp(u),-u])],blk,{crease:30});cam.add(o);pt('body',o);
 /* hollow neck between the lip and the collar */
 const w=loft([[-64.500,3],[-63,6.500],[-61,9.500],[-58,11.700],[-56,11.200],[-54.500,9.300],[-46,6],[-40,6]].map(([y,u])=>[[-37,u+(y>-55?3:1.500)],[-25,u],[25,u],[37,u+(y>-55?3:1.500)],[38,22],[-38,22]].map(([x,z])=>[x,y,-z])),blk,{crease:30});cam.add(w);pt('body',w)}
/* side panels: they lie on a cylinder round the lens axis; [height, end of the grained face, end of the slope to the body] */
const RP=57.200,PXC=y=>Math.sqrt(RP*RP-y*y);
const YY=[[-34.500,34,36],[-33.500,37,40],[-31,58,64],[-29,63,66.500],[-24,65,68.500],[-15,66,70],[-5,66.500,70.700],[5,66.500,70.900],[16,65.500,70],[23,64,68.500],[27.500,62,66],[29.500,58,62],[31.500,38,41],[33.500,34,36]];
for(const s of [1,-1]){const o=loft(YY.map(([y,e1,e2],i)=>{const e=i==0||i==13?.8:0,x=PXC(y)-e,g=s<0?-4:0;return [[43,y,-(14.500+e)],[x-1,y,-(14.500+e)],[x,y,-(15.500+e)],[x,y,-Math.min(34,e1)],[x-.6,y,-Math.min(34.700,e1+.5)],[x-1.200,y,-(e1+g)],[Math.max(44.600,x-3.500),y,-((e1+e2)/2+g)],[44.600,y,-(e2+g)],[43,y,-(e2+g)]].map(([a,b,c])=>[a*s,b,c])}),grn,{crease:22});uvs(o,(x,y,z)=>[z+Math.abs(x)*.5,y],14);cam.add(o);pt('body',o)}
/* loft of an upright outline [w, u] */
const nl=(L0,ys,m=blk,cr=28)=>{const cx=L0.reduce((t,q)=>t+q[0],0)/L0.length,cy=L0.reduce((t,q)=>t+q[1],0)/L0.length,o=loft(ys.map(([y,e])=>L0.map(([w,u])=>{const l=Math.hypot(w-cx,u-cy),r=1-e/l;return [-(cx+(w-cx)*r),y,-(cy+(u-cy)*r)]})),m,{crease:cr});cam.add(o);pt('body',o);return o};
/* turned terminal block on the grip side */
nl([[38,58],[48.600,58],[50,60],[50,78.500],[41,78.500]],[[-40,0],[31,0],[33.500,1.200],[34.200,2.600]]);
nl([[40,72],[50,77],[55,77.500],[58.500,79],[69.500,90.500],[70.500,93],[69,94.500],[50.500,103.800],[48.500,104],[42,101]],[[-78,3],[-77,1.200],[-73,0],[22,0],[24.500,.8],[25.600,2.500]]);
/* lower part on the grip side with the battery release */
nl([[34,38],[55,38],[56.800,40],[57,68],[57,73],[36,73]],[[-78,2],[-77,.6],[-75,0],[-46,0],[-42,1.500],[-39,4.500],[-37.500,8]]);
/* plate with the grip thread, p. 17 */
const GX=35.500,GY=0,PX=54.500;
{const g=F(cam,-PX,GY,-GX,[0,0,1],[0,1,0]),q=[[-8,23.500],[4.600,22.400],[5.400,22],[5.500,21.400],[5.500,20.500]];
 const o=lathe(F(g,0,0,0,[1,0,0],[0,1,0]),q.map(([h,r])=>[-h,r]),blk);pt('body',o);
 const t=G(g,0,0,5.500);{const L0=[[-1,20.800]];for(const h of [.6,1.900,3.200,4.500])L0.push([h,20.800],[h+.4,20.200],[h+.8,20.800]);L0.push([5.500,20.700],[5.800,20.200],[5.800,18.700],[5.500,18.300],[1,18.200]);lathe(t,L0.map(([h,r])=>[-h,r]),blk)}
 put(t,cyl(18.300,.6,bd2),0,0,.6);
 for(let i=0;i<24;i++){const a=(i+.5)/12*PI;if(i%6==2||i%6==3)continue;const b=box(1.300,2.200,3,met);b.rotation.z=a-PI/2;put(t,b,17.200*Math.cos(a),17.200*Math.sin(a),2.500)}
 for(let i=0;i<4;i++){const a=i*PI/2;scr(t,15.700*Math.cos(a),15.700*Math.sin(a),1.200,2.300,blk)}
 put(t,ring(10.200,9.700,.8,blk),0,0,1.200);pt('grthread',t,{zoom:8,n:[0,0,1],at:[0,0,5*S]});
 const c=G(t,0,0,1.200);c.add(cyl(4.500,1.500,blk));put(c,ring(4,3.500,.2,k.mat('#e3e6e6')),0,0,1.500);put(c,cyl(3,2.500,bd2,{top:2.800}),0,0,1);put(c,cyl(1.700,.2,'#000'),0,0,3.500);put(c,rb(4.800,2.600,1.500,.3,dk),0,4.500,.8);pt('gripterm',c,{zoom:5.500})}
resolid();
/* ================= lens mount ================= */
{const m=G(cam);
{const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.500,32.900],[.2,32.700],[0,32.400],[0,27],[.3,26.700],[2,26.600]],sil);pt('mount',sr,{zoom:9,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.500,26.600],[1.500,26],[4,25.900],[10,25.500],[12,25],[30,25]],dk);
 for(const [a0,a1] of [[.7,1.780],[2.800,3.650],[5.050,5.850]]){const q=[];for(let i=0;i<=16;i++){const t=a0+(a1-a0)*i/16;q.push([26.600*Math.cos(t),26.600*Math.sin(t)])}for(let i=16;i>=0;i--){const t=a0+(a1-a0)*i/16;q.push([24.800*Math.cos(t),24.800*Math.sin(t)])}put(m,plate(q,1.300,sil,.1),0,0,-2.900)}
 for(const [x,y] of [[24.500,17.200],[-24.500,17.200],[24.500,-17.200],[-24.500,-17.200]])scr(m,x,y,-.05,1.700,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,cyl(1.250,.25,red),0,29.900,0);pt('index',ix,{zoom:5.500});const ew=put(m,rb(2.200,2.200,.25,.3,k.mat('#eef0ef'),0),11.300,27.500,0);ew.rotation.z=-.3;pt('indexs',ew,{zoom:5.500});
 const pin=G(m,29.600,0,0);pin.add(ring(1.600,1,.12,dk));pin.add(cyl(1,1.100,sil,{top:.8}));pt('lockpin',pin,{zoom:5.500});
 const c=G(m);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-122+i*64/20)*PI/180;a.push([24.900*Math.cos(t),24.900*Math.sin(t)]);b.unshift([19*Math.cos(t),19*Math.sin(t)])}put(c,plate([...a,...b],3.200,dk,.1),0,0,-9)}for(const px of [-8.3,-6.1,-4,-.5,1.800,4.100,6.400,8.500]){const x=px,y=-Math.sqrt(22.900**2-x*x);put(c,cyl(.75,1.200,gold,{top:.5}),x,y,-5.800)}pt('contacts',c,{zoom:6,at:[0,-22*S,-5*S],n:[0,.1,1]});
}
 {const cp=G(m,0,0,.2),cb=new T.Group;cb.add(cyl(33.500,5.500,k.mat('#17181a',{roughness:.7}),{top:32.500,seg:80}));put(cb,ring(29,28,.5,bd2),0,0,5.500);for(let i=0;i<72;i++){const a=i/36*PI,b=box(1,1.200,4.500,blk);b.rotation.z=a;put(cb,b,33.300*Math.cos(a),33.300*Math.sin(a),2.500)}cp.add(cb);pt('bodycap',cb,{zoom:9});k.extra('cap',cp)}
 /* light trap and sensor in the focal plane, 44 mm behind the mount; drawn with the 16:9 shape on p. 18 */
 {const oc=(a,b,c)=>[[a-c,b],[a,b-c],[a,-b+c],[a-c,-b],[-a+c,-b],[-a,-b+c],[-a,b-c],[-a+c,b]],w1=k.mat('#0c0d0e',{roughness:.8}),q=holed(oc(26,26,8),oc(18.900,14.300,7).reverse(),2,w1,.1);put(m,q,0,0,-16);const q2=holed(oc(18.900,14.700,4.500),oc(15.500,10.200,1.500).reverse(),1,w1,.1);put(m,q2,0,0,-30);const tn=new T.Mesh(new T.BoxGeometry(44*S,36*S,34*S),new T.MeshBasicMaterial({color:0x020203,side:T.BackSide}));put(m,tn,0,0,-28);
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18,emissive:new T.Color('#0a3a44').convertSRGBToLinear()}),g=new T.Group;put(g,frame(31,18.800,.6,2.300,1,k.mat('#0a1512')),0,0,0);const s=box(24.600,13.800,.3,sm);s.material=sm;put(g,s,0,0,.2);put(m,g,0,0,-44);pt('sensor',g,{zoom:7,n:[0,0,1]})}}
/* lens release button */
{const mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])],g=G(cam,0,0,-2.500);g.add(plate(mir([[37.600,7.300],[38.500,8.300],[45,8.300],[46.300,6]]),1.300,bd2,.3));put(g,plate(mir([[39,5.200],[40,6.300],[42.300,6.300],[44,4.300],[44.800,1.500]]),3.400,btn,.7),0,0,1.100);pt('release',g,{zoom:6,at:[41*S,0,4*S],n:[.5,.1,1]})}
/* START/STOP and ONE-SHOT AF buttons on the front */
{const fb=(id,x,s,lab,lx)=>{const g=G(cam,x,-45.700,-8.500);g.rotation.x=.06;put(g,cyl(8.300,9,blk,{top:7.500,seg:48}),0,0,-9);const q=G(g,0,0,.1);q.add(ring(7.200,5.500,.9,blk));q.add(cyl(5.200,2,s?btn:k.mat('#7a0805',{roughness:.45}),{top:4.600}));if(s)put(q,txt(s,3),0,0,2.050);pt(id,q,{zoom:5,n:[0,0,1]});const e=snap([lx,-56.700,40],[0,0,-1],[0,1,0],.12);e.add(txt(lab,1.500))};
 fb('frec',-31,'','START/STOP',-27.300);fb('oneshot',31.300,'15','ONE-SHOT AF',28.500);
 const e=snap([14.300,57.500,40],[0,0,-1],[0,1,0],.15);e.add(txt('EOS',2.700));const c=snap([24.300,57.300,40],[0,0,-1],[0,1,0],.1);c.add(rb(7.600,7.300,.2,.8,k.mat('#a80805',{roughness:.45}),.05));put(c,txt('C',4.800),0,0,.24)}
/* monaural microphone: seven small holes */
{const g=snap([-28.500,52.700,40],[0,0,-1],[0,1,0],.03);g.add(cyl(3.700,.02,blk));for(let i=0;i<7;i++){const a=i*PI/3;put(g,cyl(.5,.05,'#000',{seg:12}),i<6?2.300*Math.cos(a):0,i<6?2.300*Math.sin(a):0,.02)}pt('mono',g,{zoom:4.500})}
resolid();
let EXT;
/* ================= side with the POWER switch ================= */
const LS=(u,y,l=0)=>snap([95,y,-u],[-1,0,0],[0,1,0],l),lp=(s,u,y,h=1.9,l=.12,sc=1)=>{const g=LS(u,y,l),t=txt(s,h);t.scale.x*=sc;g.add(t);return g};
/* point on the sloped shoulder, side s: 1 = POWER switch, -1 = grip */
const on=(u,y,l=0,s=1)=>snap([s*(at(XL,y)+20),y+13,-u],[-s*20,-13,0],[0,1,0],l);
const inv=(g,s,w,h=1.75)=>{g.add(rb(w,h*1.55,.05,.4,w1,0));const t=txt(s,h,{color:'#141517'}),tw=t.geometry.parameters.width*t.scale.x/S;t.scale.x*=Math.min(1,(w-.3)/tw);put(g,t,0,0,.09)};
/* sunk round button: ring and dished top, as in the photos */
const bt=(p,r,s,o={})=>{p.add(ring(r+1.300,r+.250,.6,o.rim||blk));p.add(cyl(r,1.200,btn,{top:r-.35}));p.add(ring(r-.3,r-.6,1.260,k.mat('#26282c')));if(s)put(p,txt(s,o.h||2.900),0,0,1.320)};
{for(const [y,id,n,s] of [[21.700,'b8','8','MAGN.'],[6.800,'b9','9','PEAKING'],[-8.700,'b10','10','ZEBRA'],[-23.600,'b11','11','AF LOCK']]){const g=LS(26.700,y,-.1);bt(g,3.800,n);pt(id,g,{zoom:5});lp(s,26.700,y+6.500,1.900,.12,.95)}
 for(const [y,id] of [[21.500,'status'],[-23.100,'cp']]){const g=LS(41.800,y,-.1);bt(g,3.800);pt(id,g,{zoom:5})}lp('STATUS',41.800,27.800,1.900,.12,.95);lp('CUSTOM PICT.',46.500,-17,1.900,.12,.95);
 /* the two white balance buttons share one trough */
 {const t=LS(41.800,-1,-.55);t.add(plate(rr(4.700,12.300,4.600),.7,bd2,.2));for(const s of [1,-1]){const a=[];for(let i=0;i<2;i++)a.push([s*4.800,i?8:-8]);line(t,a,.35,.85,'#17191b')}
  for(const [y,id] of [[7,'wbset'],[-8.200,'wb']]){const g=LS(41.800,y,.1);bt(g,3.900);pt(id,g,{zoom:5})}
  const i=LS(49.700,6.700,.12);i.add(plate([[-.8,1.500],[.8,1.500],[.8,.3],[-.8,.3]].reverse(),.03,w1,0));for(const s of [1,-1])i.add(plate([[s*1.700-.7,-1.100],[s*1.700+.7,-1.100],[s*(1.700+.5),.4]],.03,w1,0));line(i,[[-2.400,-1.200],[2.400,-1.200]],.22,.03);lp('WB',49.700,-8.300,2.100)}
 {const g=LS(48.100,-41.300,0);bt(g,3.900,'12');pt('b12',g,{zoom:5});lp('PUSH AUTO IRIS',48.100,-34.900,1.850,.12,.86);for(const s of [0,PI])for(const e of [.02]){const a=[];for(let i=0;i<=8;i++){const t=s-.75+i*1.500/8;a.push([6.900*Math.cos(t),6.900*Math.sin(t)])}line(g,a,.32,.25,'#26292c')}}
 /* ISO/GAIN and SHUTTER share one oval */
 {const o=LS(74.900,-49.300,-.500);o.add(plate(rc(rr(15.900,8.100,7.900),.1,1),.9,bd2,.3));for(const s of [1,-1])line(o,[[-8,s*7.900],[8,s*7.900]],.3,.950,'#1d2022');for(const [x,id,n,s,lx] of [[-7.900,'b13','13','ISO/GAIN',66.700],[8.300,'b14','14','SHUTTER',85.300]]){const g=G(o,x,0,.7);bt(g,3.900,n);pt(id,g,{zoom:5});lp(s,lx,-38.900,1.850,.12,.86)}dot(o,.2,0,.45,.95,'#000')}
 /* seam between the front and rear half of the panel, and the mark on the photos */
 {const a=[];for(let y=-32;y<=32;y+=4)a.push([PXC(y)+.05,y,-34.500]);tube(cam,a,.14,dk)}
 /* ventilation slots, 12 of them */
 {const X=G(cam);for(let i=0;i<12;i++){const y=24.700-i*4.640,u0=57.500,uf=Math.min(64.700,at(YY.map(v=>[v[0],v[1]]),y)-.3),u1=at(YY.map(v=>[v[0],v[2]]),y)-1.300,q=PXC(y),o=loft([-1.650,1.650].map(d=>{const x=PXC(y+d);return [[x-2,y+d,-u0],[x-.900,y+d,-u0],[x-.900,y+d,-uf],[x-3,y+d,-(u1+.500)],[x-6,y+d,-(u1+.500)],[x-6,y+d,-u0]]}),k.mat('#000'),{crease:20});
   /* frame round the slot */
   const f=new T.Group;for(const d of [-1.900,1.900])tube(f,[[PXC(y+d)+.05,y+d,-u0+.500],[PXC(y+d)+.05,y+d,-uf],[PXC(y+d)-2.600,y+d,-(u1-.300)]],.3,bd2);tube(f,[[q+.05,y-1.900,-u0+.400],[q+.05,y+1.900,-u0+.400]],.3,bd2);X.add(f);
   const s=new T.Mesh(new T.PlaneGeometry((uf-u0)*S,3.300*S),new T.MeshBasicMaterial({color:'#010102'}));s.rotation.y=PI/2;put(X,s,q+.06,y,-(uf+u0)/2);const s2=new T.Mesh(new T.PlaneGeometry(Math.hypot(2.700,u1-uf)*S,3.300*S),s.material);const th=Math.atan2(2.700,u1-uf);s2.rotation.y=PI/2+th;put(X,s2,q-1.250,y,-((uf+u1)/2+.05))}
  X.traverse(o=>{if(o.isMesh)o.castShadow=false});pt('exhaust',X,{zoom:6,at:[55*S,-1*S,-63*S],n:[1,.05,-.3]});const t=LS(70.300,0,.15),q=txt('EXHAUST VENT',1.700);q.rotation.z=PI/2;t.add(q)}
}
{/* ND FILTER dial in its recess */
 const g=LS(28.300,-54,-.300);g.add(plate(rc([[-4.700,-13.900],[4.700,-13.900],[4.700,-6.500],[16.500,-5.800],[16.500,5.200],[4.700,3.700],[4.700,14.200],[-4.700,14.200],[-4.700,5.500],[-6,4],[-6,-6],[-4.700,-8]],2),.45,bd2,.2));
 const w=k.mesh(new T.CylinderGeometry(13.500*S,13.500*S,5.200*S,64),btn),o=G(g,0,0,-8.300);w.rotation.z=PI/2;const q=new T.Group;q.add(w);for(let i=0;i<44;i++){const a=i/22*PI,c=box(5.300,.9,.8,bd2);c.rotation.x=a;put(q,c,0,-13.500*Math.sin(a),13.500*Math.cos(a))}{const c=box(5,.9,.3,'#e8ecec');put(q,c,0,0,13.950)}o.add(q);S1.push(s=>q.rotation.x=(s.ndk||0)*-.35);put(g,frame(7.400,25.800,1.200,1,2.400,blk),0,0,.2);
 line(g,[[4,-.5],[6.300,-.5]],.5,.5);put(g,txt('ND\nFILTER',1.900),10.200,-.8,.55);pt('nd',g,{zoom:5.500,n:[1,.1,.25]});lp('+',35,-41.500,2.600);lp('−',35,-67.500,2.600)}
lp('Mark II',67,-67.600,2.100);lp('EOS',83.700,-63.600,2.700);lp('C100',83.700,-68,2.300);{const a=[];for(const [u,y] of [[78,-58],[76.500,-67],[75,-76]]){const g=LS(u,y,.05);a.push([g.position.x/S,g.position.y/S,g.position.z/S])}tube(cam,a,.13,dk)}{const c=LS(94,-65.800,.1);c.add(rb(7.600,7.600,.15,.7,k.mat('#a80805',{roughness:.45}),.04));put(c,txt('C',4.800),0,0,.2)}
for(const [u,y] of [[37.500,57.800],[68,69],[39.400,35.500]]){const g=on(u,y,-.15);scr(g,0,0,0,1.500,bd2)}for(const [u,y] of [[40,-72]])scr(LS(u,y,-.15),0,0,0,1.500,bd2);
/* ---- shoulder ---- */
{const h=on(43.500,67.800,-1);h.add(ring(4.300,2.900,1.300,blk));h.add(cyl(2.800,7,btn));put(h,cyl(5,2.700,btn,{top:4.700}),0,0,5.500);for(let i=0;i<30;i++){const a=i/15*PI;put(h,box(.4,.4,2.200,bd2),5*Math.cos(a),5*Math.sin(a),6.700)}pt('hook',h,{zoom:5.500,at:[0,0,7*S],n:[0,.2,1]});
 const f=snap([19.800,95,-44],[0,-1,0],[0,0,-1],.12);f.add(ring(1.250,.95,.03,w1));line(f,[[0,-2.300],[0,2.300]].map(([a,b])=>[b,a]),.32);pt('focal',f,{zoom:4.500,n:[.4,.3,1]});
 const g=on(59,55,-.4);put(g,cyl(9,1,blk,{top:8.700,seg:64}),0,0,0);const w=G(g,0,0,.8);w.add(cyl(7.900,1.800,btn,{top:7.500,seg:64}));put(w,plate(rc([[-7.700,2.200],[7.700,2.200],[7.700,-2.200],[-7.700,-2.200]].reverse(),1.300),4.200,btn,.7),0,0,1.200);put(w,box(3.200,.5,.08,w1),-5,.3,5.350);for(let i=0;i<6;i++)put(w,rb(.4,3.400,.3,.1,bd2,.05),1.500+i,0,5.300);
 S1.push(s=>w.rotation.z=s.lock?-PI/2:s.pw===false?0:s.md=='media'?.72:-.72);pt('power',g,{zoom:5.500});
 inv(on(54.500,66.300,.12),'POWER',11.300,1.900);on(46.200,60.800,.12).add(txt('CAMERA',1.900));on(46,54.600,.12).add(txt('OFF',1.900));on(46.800,48.400,.12).add(txt('MEDIA',1.900));for(const [u,y] of [[51.900,61.200],[48.900,54.800],[52.200,48.600],[59,63.500]])dot(on(u,y,.1),0,0,.4);
 const l=on(62.200,64.300,.12);l.add(rb(2.600,2,.05,.2,w1,0));line(l,[[-.8,.8],[-.8,2.100],[.8,2.100],[.8,.8]],.32);{const a=on(55,62.800,.1);line(a,[[-2.300,-1.300],[-1.200,-.4],[.8,.2],[2.500,.4]],.25)}
 /* strap mount */
 const m=LS(42.300,39.500,-.4);for(const x of [-7.800,7.800])m.add(put(new T.Group,rb(3.900,8.800,6,1,blk,.5),x,0,0));put(m,rb(17.500,2.600,1.600,.7,k.mat('#17191b',{metalness:.35,roughness:.45}),.3),0,0,4.400);pt('strap',m,{zoom:5.500})}
{/* covers of the EXT and MIC terminals on the grip side, p. 17 */
 const c=on(53.500,57.500,-.35,-1),O=[[-18.500,-10.800],[17.500,-12.300],[18.500,-10.700],[16.800,3],[15.300,7.500],[10.500,11.800],[4,13.200],[-13.500,14.300],[-15.300,13]],X=u=>u;
 const q=O.map(([a,b])=>[a,b]);const cut=(t)=>{const A=[],n=q.length,s=t?1:-1,xm=2.600;for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],ina=s*(a[0]-xm)>0,inb=s*(b[0]-xm)>0;if(ina)A.push(a);if(ina!=inb){const f=(xm+s*.18-a[0])/(b[0]-a[0]);A.push([xm+s*.18,a[1]+(b[1]-a[1])*f])}}return A};
 const D=[['ext','EXT',0,-10],['mic1','MIC',1,8.300]];for(const [id,s,t,tx] of D){const g=G(c);g.add(plate(rc(cut(t),1.200),1.700,cvm,.5));put(g,txt(s,2.300),tx,-3.200,1.760);line(g,[[t?3.600:-16.500,-6],[t?15.500:1.600,-6]],.2,1.730,'#26292c');pt(id,g,{zoom:5.500});k.extra('open',g,true);if(!t)k.extra('kit',g,true);const v=on(t?45:62.500,57.500,-.35,-1)}
 const b=G(c,0,0,.8);k.extra('open',b);b.add(plate(rc(q,1.500),.2,pn,.03));
 const e=EXT=G(b,-9.500,3.500,.2);e.add(ring(7.300,6,1.200,nik));e.add(cyl(5.900,.4,'#050506'));e.add(ring(4.800,.1,1.300,k.mat('#26282b')));for(const [n,r] of [[1,0],[6,1.600],[12,3.400]])for(let i=0;i<n;i++){const a=i/n*2*PI;put(e,cyl(.35,.3,gold,{seg:10}),r*Math.cos(a),r*Math.sin(a),1.300)}pt('ext',e,{zoom:5.500});put(b,txt('EXT',1.500),-2.200,-4,.25);put(b,plate([[-1.200,.7],[1.200,.7],[0,-.7]].reverse(),.03,w1,0),-9.500,11.600,.25);
 const j=G(b,4.600,3.500,.2);j.add(ring(3.400,1.800,1,nik));j.add(ring(2.700,1.750,1.200,k.mat('#1c1d20')));j.add(cyl(1.800,.2,'#000'));pt('mic1',j,{zoom:5});put(b,txt('MIC',1.500),10,-1,.25);
 for(const [u,y] of [[38,68]])scr(on(u,y,-.15,-1),0,0,0,1.500,bd2);
 const RS=(u,y,l=0)=>snap([-95,y,-u],[1,0,0],[0,1,0],l);for(const [u,y] of [[70.700,37.500],[39.300,35.500],[73.500,-16.700],[73,-50.200],[36.500,-53]])scr(RS(u,y,-.15),0,0,0,1.500,bd2);
 /* air intake between the grip thread and the terminal block, 11 openings */
 {const x0=-50.500,v=G(cam);const p=F(v,-50.300,12,-71.800,[0,0,1],[0,1,0]);put(p,rb(6.600,43.500,6,1.800,blk,.3),0,0,-5.700);{const q=rb(5.400,42,.1,1.300,'#010102',0);q.material=new T.MeshBasicMaterial({color:'#020203'});put(p,q,0,0,.300)}for(let i=1;i<11;i++)put(p,box(5.400,1.100,1.300,lea),0,-21+i*3.820,.300);pt('intake',v,{zoom:6,at:[x0*S,12.500*S,-71.800*S],n:[-1,.05,.12],az:0});const t=RS(62.300,8,.15),q=txt('AIR INTAKE',1.500);q.rotation.z=PI/2;t.add(q)}
 /* clamp for the cable of the power adapter: a hook in a sunk square */
 {const r=RS(56,-52.200,-.2);r.add(rb(14.200,14.600,.6,1.200,blk,.2));put(r,rb(12.800,13.200,.1,.8,'#030303',0),0,0,.57);const n=G(r,0,-1.500,.6),a=[[-2.800,-5],[-2.800,2.300],[-1.900,4.200],[0,5],[1.900,4.200],[2.800,2.300],[2.800,-5]];tube(n,a.map(([x,y])=>[x,y,2.300]),1.050,btn);for(const x of [-2.800,2.800])put(n,cyl(1.050,2.300,btn,{seg:12}),x,-5,0);pt('clamp',r,{zoom:5,at:[0,0,2*S],n:[-1,.25,-.3]})}
 /* AV OUT terminal behind its cover, in the front of the lower part */
 {const g=F(cam,-48.500,-67.500,-31.500,[1,0,0],[0,1,0]),O2=[[-9.900,4.500],[-8,6],[-6.500,9],[-3.500,10.200],[7.800,10.800],[9.600,5],[9.600,-10.200],[-3.500,-9.800],[-6.500,-8.500],[-8,-5],[-9.900,-3.700]];
  put(g,plate(rc(O2.map(([x,y])=>[x*.95,y*.95]).reverse(),1.500),5,blk,.3),0,0,-7);
  const cv=G(g,0,0,-2);cv.add(plate(rc(O2.slice().reverse(),1.800),3,cvm,.8));put(cv,txt('AV OUT',2.300),0,0,3.060);pt('avout',cv,{zoom:5.500});k.extra('open',cv,true);
  const j=G(g,0,-.500,-1.900);k.extra('open',j);j.add(ring(4,2.200,1,nik));j.add(ring(2.900,1.800,1.200,k.mat('#d9b81c')));j.add(cyl(1.800,.2,'#000'));put(j,txt('AV OUT',1.500),.5,6.500,.1);pt('avout',j,{zoom:5})}}
resolid();
/* ================= rear ================= */
const ES=(w,y,l=0)=>snap([-w,y,-170],[0,0,1],[0,1,0],l),ep=(s,w,y,h=1.9,l=.12,sc=1)=>{const g=ES(w,y,l),t=txt(s,h);t.scale.x*=sc;g.add(t);return g};
const face=(w1_,u1_,w2_,u2_)=>{const dw=w1_-w2_,du=u1_-u2_,l=Math.hypot(dw,du);return F(cam,-(w1_+w2_)/2,0,-(u1_+u2_)/2,[-dw/l,0,-du/l],[0,1,0])};/* seen from outside, x runs from the second to the first point */
/* picture of a playback button */
const pic=(g,ic,y,z)=>{const tri=(x,d,h=1.100)=>put(g,plate((d>0?[[x-1,h],[x-1,-h],[x+1.300,0]]:[[x+1,-h],[x+1,h],[x-1.300,0]]).slice().reverse(),.03,w1,0),0,y,z),bar=(x,w=.4)=>put(g,box(w,2.200,.04,w1),x,y,z);
 if(ic=='rew'){tri(-1.300,-1);tri(1.100,-1)}if(ic=='ff'){tri(-1.100,1);tri(1.300,1)}if(ic=='play'){tri(-2,1);line(g,[[-.500,y-1.100],[.500,y+1.100]],.25,z+.03);bar(1.500,.8);bar(2.800,.8)}if(ic=='stop')put(g,box(2,2,.04,w1),0,y,z);if(ic=='prev'){bar(-2.700);tri(-1.200,-1);tri(1.200,-1)}if(ic=='next'){tri(-1.200,1);tri(1.200,1);bar(2.700)}};
{/* the two rows of three buttons, each in one long frame */
 for(const [y,ids] of [[27,[['b1',1,'rew'],['b2',2,'play'],['b3',3,'ff']]],[16.700,[['b4',4,'prev'],['b5',5,'stop'],['b6',6,'next']]]]){const f=ES(18.900,y,-.1);f.add(plate(rr(18.300,4.500,4.400),.6,blk,.15));ids.forEach(([id,n,ic],i)=>{const g=G(f,(i-1)*11.900,0,.3),q=i==1?rr(5.300,3.400,.2,1):rc(i?[[-5.300,-3.400],[2,-3.400],[5.300,-1.500],[5.300,1.500],[2,3.400],[-5.300,3.400]]:[[5.300,3.400],[-2,3.400],[-5.300,1.500],[-5.300,-1.500],[-2,-3.400],[5.300,-3.400]],1);g.add(plate(q,1,btn,.2));put(g,txt(String(n),1.500),0,1.700,1.080);pic(g,ic,-1,1.080);pt(id,g,{zoom:4.800})})}
 for(const [w,id,s,n] of [[5.900,'slot','SLOT\nSELECT'],[18.900,'review',''],[32.200,'b16','WFM','16']]){const g=ES(w,5.500,-.1);g.add(ring(5.500,4.700,.6,blk));g.add(cyl(4.600,.2,bd2));bt(g,3.900,n);pt(id,g,{zoom:5});if(s)ep(s,w,n?-2.600:-3.700,1.850,.12,.88)}
 {const i=ES(18,-2.300,.12);line(i,[[-1.800,-1],[-1.800,1],[1.800,1],[1.800,-1],[-1.800,-1]],.25,.03);line(i,[[-1,0],[.900,0]],.25,.03);line(i,[[-.3,.5],[-1,0],[-.3,-.5]],.25,.03);line(ES(21.400,-2.300,.12),[[-.4,-1.200],[.4,1.200]],.25,.03);ep('INDEX',18.900,-5.400,1.850,.12,.88)}
 /* VIEWFINDER button and speaker on the upper housing */
 {const g=ES(-29.300,47,-.1);bt(g,3.900);pt('vfb',g,{zoom:5});ep('VIEW-\nFINDER',-18.500,46.600,1.850,.12,.88);
  const sp=ES(27,47,.02);sp.add(cyl(6.700,.02,bd2));for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const x=i*1.450+(j&1?.725:0),y=j*1.300;if(Math.hypot(x,y)<6)put(sp,cyl(.52,.06,'#000',{seg:10}),x,y,.02)}pt('speaker',sp,{zoom:5})}
 /* sweep marks beside the hinge and the seam of the small plate */
 {const Z=(w,y,l=0)=>[-w,y,-(at(RU,y)+(y>-33?.05:.05)+l)];for(const d of [0,2.600,5.200]){const a=[];for(const [w,y] of [[-46,33],[-36.500,28],[-28.500,18],[-25.500,6],[-27.500,-6],[-33.500,-16.500]])a.push(Z(w-d,y-d*.25));tube(cam,a,.14,k.mat('#26292c'))}tube(cam,[[-43.700,30],[-26,33.500],[-23.700,32],[-23.700,14],[-26.500,8],[-31,-1.500],[-43,-1.500],[-43.700,2]].map(q=>Z(...q)),.1,dk,true)}
 {const g=ES(44.800,1.500,-.1);if(g)g.add(rb(2.600,21,.5,1.300,blk,.2))}
 ep('SD CARD',-1.500,-13.200,2.100,.12,.95);
 for(const [w,s,id] of [[-37.800,'A','sdla'],[35.600,'B','sdlb']]){const g=ES(w,-20.400,-.1);g.add(ring(1.900,1.250,.5,blk));const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),d=cyl(1.200,.35,m);d.traverse(q=>q.userData.ink=1);g.add(d);pt(id,g,{zoom:5});const i=s=='A'?0:1;S1.push(s=>m.color.set(s.pw!==false&&(s.sdl||[])[i]?(s.sdl[i]=='red'?'#ff3b30':'#2fd05a'):'#6b7073'));
  const b=ES(w,-16.300,.1);b.add(rb(2.500,2.500,.04,.4,w1,0));put(b,txt(s,1.850,{color:'#141517'}),0,0,.07)}
 {const g=ES(37,-27.200,-.05);g.add(cyl(3.300,.2,blk))}
 /* BATTERY RELEASE button */
 {const g=F(cam,-43,-43.500,-105.300,[-1,0,0],[0,1,0]);g.add(rb(6.900,11.600,.7,1.200,blk,.2));put(g,rb(5.700,10.400,.1,.8,'#030303',0),0,0,.68);const n=G(g,0,0,.4);n.add(rb(4.900,9.300,1.300,1.800,btn,.4));pt('battrel',g,{zoom:5});const t=F(cam,-43,-57.500,-105.450,[-1,0,0],[0,1,0]),q=txt('BATTERY\nRELEASE',1.700);q.rotation.z=PI/2;t.add(q)}}
/* SD card compartment: cover down, or folded up with the two slots showing */
{const Q=[[-31.500,-33],[37,-33],[37,-18],[11,-18],[9.500,-15.300],[-4,-15.300],[-5.800,-18],[-31.500,-18]],mk=()=>{const g=new T.Group;g.add(plate(rc(Q.map(([x,y])=>[x-2.750,y+25.500]),.8,2),2.200,bat,.4));put(g,box(68,.3,.1,dk),0,4,2.220);put(g,plate(rc([[-8.700,-7.400],[8.700,-7.400],[4.800,-2],[-4.800,-2]],1.500),.4,blk,.15),0,0,2);return g};
 const A=ES(-1.500,-26.200,-.2),c=mk();A.add(c);pt('sdcover',c,{zoom:6});k.extra('cards',c,true);
 const I=G(A);k.extra('cards',I);I.add(plate(rc([[-34,-7.300],[34,-7.300],[34,7.300],[-34,7.300]],.8),.3,pn,.05));
 for(const [x,id] of [[-17.500,'sda'],[17,'sdb']]){const s=G(I,x,-1.500,.35);s.add(rb(27,9.500,.6,.6,bat,.15));put(s,rb(25.500,2.900,.06,.4,flat('#000'),0),0,1.200,.6);const l=G(s,1.500,-2.700,.68);line(l,[[-1,-1],[-1,1],[.4,1],[1,.4],[1,-1],[-1,-1]],.2,.01);l.add(plate([[1.700,-.3],[2.900,-.3],[2.300,.9]],.03,w1,0));pt(id,s,{zoom:5.500})}
 const h=G(A,0,6.800,1.200),f=new T.Group,d=mk();put(f,d,0,-6.800,-1.200);f.rotation.x=-1.750;h.add(f);k.extra('cards',h);pt('sdcover',f,{zoom:7,n:[0,-.3,1]})}
/* ---- wing with the hinge of the OLED panel, on the side with the POWER switch ---- */
const lm=k.mat('#0f1011',{roughness:.5,metalness:.15});
{const W1=[[-43,73],[-48.500,76],[-67.500,95],[-69.600,98.500],[-69.600,104.500],[-67,109.500],[-62.500,110.700],[-54.500,110.700],[-54.500,102],[-43,102]],W2=[[-43,73],[-48.500,76],[-64,92],[-64,97],[-43,97]];
 const w=(q,ys)=>{const o=nl(q,ys,blk,26);pt('hinge',o,{zoom:7,at:[62*S,26*S,-104*S],n:[1,.25,-.7]});return o};w(rc(W1,2.500,4),[[17.600,.5],[18.200,0],[33.800,0],[35.200,.8],[35.600,2]]);w(rc(W1,2.500,4),[[-34.400,2],[-33.900,.8],[-32.500,0],[-16.800,0],[-16.200,.5]]);w(W2,[[-17,0],[18,0]]);
 /* the antenna sits inside, behind this spot (p. 16) */
 {const g=F(cam,55.800,28.500,-83.400,[-1,0,-1].map((v,i)=>i==0?.707:i==2?-.707:0),[0,1,0]);g.add(cyl(6,.25,blk));pt('wifi',g,{zoom:6,n:[.8,.2,-.6]})}
 resolid()}
/* ---- OLED panel: opens 180 degrees to the left, turns on to lie against the side (p. 37) ---- */
const LCDP={};
{const H=G(cam,65,0,-105),P=G(H,60.200,0,1.700),hs2=e=>rc([[-48.900+e,33.300-e],[-46.900+e,35.350-e],[48.900-e,35.350-e],[48.900-e,-35.350+e],[-46.900+e,-35.350+e],[-48.900+e,-33.300+e]],1.600,3);
 /* arm with the hinge pin; seen from behind the panel is mirrored: +x points away from the camera */
 {const a=G(H);put(a,rb(12.500,33.200,7,1.500,lm,.4),6.800,0,1.200-3.500);const pn2=k.mesh(new T.CylinderGeometry(5*S,5*S,33.200*S,32),lm);a.add(pn2);for(const y of [9.500,-9.500])scr(a,8,y,4.700,1.500,bd2);pt('hinge',a,{zoom:7})}
 {const o=loft([[-4,1.500],[-3.500,.4],[-2.800,0],[2.800,0],[3.500,.4],[4,1.500]].map(([z,e])=>hs2(e).map(([x,y])=>[-x,y,z])),lm,{crease:26});P.add(o);pt('panelb',o,{zoom:9,n:[.35,.25,1]})}
 put(P,rb(2,26,3.500,.8,lm,.3),49.500,0,-2.200);put(P,box(97,.25,.08,dk),0,21,4.010);
 const f=G(P,0,0,-4.050);f.rotation.y=PI;put(f,rb(84,51.200,.2,1.200,k.mat('#040506',{roughness:.14,metalness:.25}),.05),-3.700,6.500,0);
 const sc=k.screen(77*S,43.300*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C1M2_LCD.start()}catch(e){q=window.C1M2_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.C1M2_LCD(c,q);c.restore()});put(f,sc,-3.700,6.500,.260);pt('lcd',f,{zoom:8});
 {const j=G(f,-38.900,-27.200,0);j.add(ring(6.200,5.400,.7,blk));j.add(cyl(5.300,1.100,btn,{top:4.900}));const m=k.mat('#8b9092');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.7,-.45],[.7,-.45],[0,.65]],.05,m,0);t.rotation.z=a-PI/2;put(j,t,4*Math.cos(a),4*Math.sin(a),1.120)}put(j,cyl(2.500,1.900,btn,{top:2.200}),0,0,1.100);put(j,ring(1.900,1.500,.06,m),0,0,3);pt('ljoy',j,{zoom:5})}
 for(const [x,id,s,n] of [[-20.700,'menu','MENU'],[-5.600,'cancel','CANCEL'],[9.300,'disp','DISP.','17']]){const g=G(f,x,-27.200,.05);bt(g,3.800,n);pt(id,g,{zoom:5});const t=txt(s,1.900);t.scale.x*=.95;put(f,t,x,-20.900,.120)}
 for(const y of [28,-26])put(f,cyl(.9,.1,bd2),44.500,y,0);
 LCDP.set=a=>{H.rotation.y=a};LCDP.set(0);
 const st={},go=()=>LCDP.set(Object.values(st)[0]??0),hk=(id,a)=>{const o=new T.Group;k.extra(id,o);const e=k.extras[id].on.at(-1);e.home={add(){st[id]=a;go()},remove(){delete st[id];go()}}};hk('lcdshut',PI);hk('lcdside',-PI/2)}
/* ---- battery compartment ---- */
{const g=G(cam),X=[-40,38.700],Y=[-76,-34],U0=56,bx=(w,h,d,x,y,u)=>put(g,box(w,h,d,bat),x,y,-u),mx=-(X[0]+X[1])/2,my=(Y[0]+Y[1])/2,W=X[1]-X[0],H=Y[1]-Y[0],dp=42,um=U0+dp/2,dq=0;
 bx(W+2,H+2,1,mx,my,U0-.5);bx(W+2,1,dp,mx,Y[1]+.5,um);bx(W+2,1,dp+4,mx,Y[0]-.5,um+2);bx(1,H,dp-1.500,-X[0]+.5,my,um-.5);bx(3,H,dp+3,-X[1]-1.500,my,um+1.500);
 const bc=G(E,-5,0,U0+.05),wh=k.mat('#2a2d30',{roughness:.5});for(const y of [-43.500,-48.700,-64.500])put(bc,rb(5.500,3,.8,.4,wh,.1),-30.500,y,0);line(bc,[[-28.500,-39],[-28.500,-71]],.3,.9,'#4a4e50');for(const y of [-52.600,-57])put(bc,rb(5.400,2.300,1,.3,gold,.1),-19.500,y,0);for(const [x,y] of [[-22,-38.500],[-22,-71.500]])put(bc,rb(7.300,3.700,.7,1.800,wh,.1),x,y,0);
 put(bc,rb(13.300,13.300,.3,1,pn,.05),21.700,-54.700,0);put(bc,rb(5.300,7.600,.3,.5,pn,.05),41,-50.300,0);for(const x of [9.500,36])scr(bc,x,-67.300,0,1.900,nik);{const t=txt('BATTERY',2.300);t.rotation.z=PI/2;put(bc,t,-25.700,-55,.1);put(bc,plate([[-32,-55],[-30.200,-54],[-30.200,-56]].reverse(),.04,w1,0),0,0,.900)}pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[4*S,-54*S,2*S]});
 /* battery BP-955; its face follows the photo in the brochure */
 const b=G(E,-2.300,-54.700,U0+.1);b.add(loft([[0,.8],[1,0],[42,0],[43.500,1.200]].map(([z,e])=>rc([[-36.200+e,-19.100+e],[36.200-e,-19.100+e],[36.200-e,19.100-e],[-36.200+e,19.100-e]],1.500,3).map(([x,y])=>[x,y,z])),k.mat('#141517',{roughness:.5}),{crease:28}));const fc=G(b,0,0,43.530);put(fc,rb(56,24,.08,2,k.mat('#1f2124',{roughness:.6}),.01),-4,0,0);
 {const n=[];for(let i=0;i<=14;i++){const t=PI/2+PI*i/14;n.push([34.500+8*Math.cos(t),8*Math.sin(t)])}put(fc,plate(n,.1,k.mat('#08090a'),0),0,0,.13)}
 put(fc,plate([[-27.500,-.5],[-24.500,1.500],[-24.500,-2.500]].reverse(),.03,w1,0),0,0,.1);const bl=[];put(fc,txt('0',2.400),-20,-.5,.12);put(fc,txt('100%',2.400),4,-.5,.12);const lm2=[0,1,2,3].map(i=>{const m=new T.MeshBasicMaterial({color:'#050506',toneMapped:false}),c=cyl(.7,.05,m);c.traverse(o=>o.userData.ink=1);put(fc,c,-16+i*4.200,-.5,.1);return m});const ck=G(fc,16.500,-.5,.1);ck.add(ring(4,3.600,.05,w1));ck.add(cyl(3.500,.12,btn));put(fc,txt('CHECK',1.600),16.500,5.300,.12);pt('check',ck,{zoom:5});pt('battery',b,{zoom:7,at:[0,0,43.500*S]});k.extra('empty',b,true);S1.push(s=>lm2.forEach((m,i)=>m.color.set(s.chk&&i<s.chk?'#ff4b3a':'#050506')))}
/* ================= terminals on the turned block ================= */
{const FT=face(70.700,92.300,50.500,103.900);const R4=(x0,y0,x1,y1,r=1)=>rc([[x0,y0],[x1,y0],[x1,y1],[x0,y1]],r),
 C=(id,q,f)=>{const g=G(FT,0,0,-.200);g.add(plate(q,1.700,cvm,.5));const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]);pt('tcover',g,{zoom:7,at:[6*S,(Math.min(...ys)+Math.max(...ys))/2*S,2*S],n:[0,0,1]});f(G(g,0,0,1.750));k.extra('open',g,true)};
 const hpg=(g,c=1)=>{const a=[];for(let i=0;i<=14;i++){const t0=PI*i/14;a.push([1.900*c*Math.cos(t0),2.500*c*Math.sin(t0)])}line(g,a,.38,.02);for(const s of [1,-1])put(g,rb(1*c,2.300*c,.03,.3,w1,0),s*1.700*c,-1*c,0)},usb=(g,c=1)=>{line(g,[[-3*c,0],[2.600*c,0]],.25,.02);line(g,[[-1.500*c,0],[-.300*c,1.100*c],[.900*c,1.100*c]],.25,.02);line(g,[[-.600*c,0],[.500*c,-1.100*c],[1.300*c,-1.100*c]],.25,.02);put(g,cyl(.6*c,.03,w1),-3*c,0,0);put(g,box(.9*c,.9*c,.03,w1),1.300*c,-1.100*c,.015);put(g,cyl(.45*c,.03,w1),1.200*c,1.100*c,0);put(g,plate([[2.400*c,.500*c],[2.400*c,-.500*c],[3.400*c,0]].reverse(),.03,w1,0),0,0,0)};
 C('p',rc([[-11.500,8.600],[11.500,8.600],[11.500,22],[8,24.700],[-11.500,24.800]],1.500),g=>{const t=G(g,-.5,17,0);hpg(t);pt('phones',t,{zoom:5})});
 C('r',R4(-11.500,-8.200,11.500,8.100),g=>{const t=G(g,-.5,0,0);t.add(txt('REMOTE',2.200));pt('remote',t,{zoom:5})});
 C('h',R4(-11.500,-55.600,11.500,-8.700),g=>{const t=G(g,-.5,-19.500,0);usb(t);pt('usb',t,{zoom:5});const h=G(g,-.5,-45.600,0);h.add(txt('HDMI',2.500));pt('hdmi',h,{zoom:5})});
 C('d',rc([[-11.500,-77.700],[8,-75.300],[11.500,-72],[11.500,-56.100],[-11.500,-56.100]],1.500),g=>{const h=G(g,-.5,-63.500,0);h.add(txt('DC IN\n8.4V',2));const p=G(g,-.5,-69,0);line(p,[[-2.500,0],[2.500,0]],.2);for(const x of [-3.300,3.300]){const q=ring(.85,.65,.03,w1);q.position.x=x*S;p.add(q);line(p,[[x-.4,0],[x+.4,0]],.18,.04);if(x>0)line(p,[[x,-.4],[x,.4]],.18,.04)}put(p,cyl(.5,.03,w1),0,0,0);pt('dcin',h,{zoom:5})});
 /* ---- without covers, after the picture on p. 17 ---- */
 const q=G(FT,0,0,.7);k.extra('open',q);q.add(plate(rc([[-10.700,-76.300],[8,-74],[10.700,-71.500],[10.700,21.500],[7.500,23.700],[-10.700,24]],1.500),.200,pn,.03));for(const y of [8.300,-8.500,-55.800])line(q,[[-10.700,y],[10.700,y]],.25,.25,'#26292c');
 const jk=(id,x,y,r0,r1)=>{const g=G(q,x,y,.25);g.add(ring(r0,r1*1.250,1.300,nik));g.add(ring(r1*1.300,r1,1,k.mat('#1c1d20')));g.add(cyl(r1,.2,'#000'));pt(id,g,{zoom:5})};jk('phones',-1,14.800,4,1.800);{const g=G(q,-7,20.500,.25);hpg(g,.75)}jk('remote',.3,-1.700,2.900,1.250);put(q,txt('REMOTE',1.500),2.300,5,.28);
 {const g=G(q,.3,-17,.25),s=[[-1.800,4],[-1.800,-4],[.200,-4],[1.500,-2.700],[1.500,2.700],[.200,4]].reverse();g.add(plate(s,.8,nik,.1));put(g,plate(s.map(([x,y])=>[x*.76,y*.86]),.1,'#000',0),0,0,.82);put(g,box(.5,5,.4,dk),0,0,.9);pt('usb',g,{zoom:5});const i=G(q,-6.500,-16.500,.25);usb(i,.7);i.rotation.z=PI/2}
 {const g=G(q,3.500,-41,.25),s=[[-2.600,6.900],[-2.600,-6.900],[-1.200,-7.800],[1.600,-7.800],[2.900,-5.900],[2.900,5.900],[1.600,7.800],[-1.200,7.800]].reverse();g.add(plate(s,.8,nik,.1));put(g,plate(s.map(([x,y])=>[x*.74,y*.89]),.1,'#000',0),0,0,.82);put(g,box(.9,10.500,.5,dk),.1,0,1);pt('hdmi',g,{zoom:5});const t=txt('HDMI OUT',1.500);t.rotation.z=PI/2;put(q,t,8.700,-41,.28);const h=G(q,-6.200,-41,.25);h.add(ring(2.800,1.900,.4,nik));h.add(cyl(1.900,.1,'#000'))}
 {const g=G(q,-2,-66,.25);g.add(ring(4.300,3.200,1.800,met));g.add(ring(3.200,1.300,1,bd2));put(g,cyl(1.100,1.500,met),0,0,0);pt('dcin',g,{zoom:5});put(q,txt('DC IN',1.500),-5.500,-59.200,.28)}
 for(const [x,y] of [[7,19.500],[-6,8.300-3],[8,10.500],[7.500,-1],[-6,-6],[7.500,-11.500],[-6,-25],[3.500,-29.500],[3.500,-52.700],[-6.500,-52.700],[7.500,-58.500]])scr(q,x,y,.2,1,nik)}
resolid();
/* ================= thumb rest on the grip thread ================= */
/* its place and width follow the sizes on p. 204; the curves are judged by eye from the drawings on p. 35 */
{const t=F(cam,-(PX+12.800),GY,-GX,[0,0,1],[0,1,0]);const dm=lathe(F(t,0,0,0,[1,0,0],[0,1,0]),[[6.800,22],[1,22],[0,21.600],[-1.300,20.600],[-2.800,18.500],[-4.300,14],[-5,8],[-5.200,0]],grn,72);uvs(dm,(x,y,z)=>[x+z*.7,y+z*.7],14);
 const w=loft([[1,21.300],[4,20.600],[7,19.300],[9.300,17],[11,13.500]].map(([h,r],j)=>{const p=[];for(let i=0;i<=24;i++){const a=(-168+i*7.300)*PI/180;p.push([r*Math.cos(a),r*Math.sin(a),h])}const e=j*.45;for(let i=1;i<16;i++){const q=.97-1.940*i/16;p.push([r*q,-2.500+5*Math.sin(q*2.700)-e,h])};return p}),btn,{crease:38});t.add(w);pt('thumb',t,{zoom:7,at:[0,0,10*S],n:[.35,.25,1]});k.extra('ros',t,true);k.extra('grip',t,true)}
/* ================= top ================= */
const SHU=44,SHY=84;
{const mm=k.mat('#1d1f22',{metalness:.5,roughness:.45}),s=G(cam,0,SHY-1.700,-SHU);s.rotation.set(-PI/2,0,0);/* local y points to the front */
 s.add(loft([[-3,1],[0,0],[.8,.6]].map(([z,e])=>[[-12.800+e,-13.500],[12.800-e,-13.500],[13.300-e,10],[11,17-e],[7,19-e],[-7,19-e],[-11,17-e],[-13.300+e,10]].map(([x,y])=>[x,y,z])),blk,{crease:26}));
 const n=G(s,0,0,.6);n.add(rb(20.500,25.500,.5,.8,mm,.1));for(const x of [1,-1]){put(n,box(1.200,25.500,2.700,mm),x*10.200,0,1.300);put(n,box(4.500,24,.8,mm),x*8.200,0,2.500)}put(n,ring(4.300,2.600,.5,nik),0,0,.3);put(n,cyl(2.600,.5,'#000'),0,0,.200);for(const x of [3.600,-3.600])for(const y of [7.500,-7.500])scr(n,x,y,.45,1.500,nik);for(const x of [6,0,-6])put(s,rb(1.100,6.500,.6,.4,bd2,.1),x,16,.600);put(n,rb(2.200,4,.1,1,'#000',.02),0,5.500,.5);pt('accshoe',s,{zoom:6})}
/* ================= viewfinder on its joint ================= */
/* It tilts up by up to 68 degrees (p. 36). The joint itself is judged by eye from the drawings on p. 19 and 36. */
{const fm=k.mat('#0f1011',{roughness:.62,metalness:.05}),N=7,PU=88,PY=74.500,V0=G(cam,0,PY,-PU),VR=G(V0),V=G(VR,0,-PY,PU);
 {const c=k.mesh(new T.CylinderGeometry(17.300*S,17.300*S,30*S,48),fm);c.rotation.z=PI/2;V0.add(c);pt('vfjoint',c,{zoom:6,n:[.6,.8,.3]})}
 const vs=(ut,yt,ub,yb,hw,rt,rb1,wb=hw,cv=0)=>{const H=Math.hypot(ub-ut,yb-yt),p=[],arc=(cx,cy,r,a0)=>{for(let i=0;i<=N;i++){const a=a0+i/N*PI/2;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}};arc(hw-rt,H-rt,rt,0);arc(-hw+rt,H-rt,rt,PI/2);arc(-wb+rb1,rb1,rb1,PI);arc(wb-rb1,rb1,rb1,PI*1.500);return p.map(([x,h])=>{const f=1-h/H,c=cv*(1-(x/hw)**2);return [x,yt+(yb-yt)*f,-(ut+(ub-ut)*f-c)]})};
 const h=loft([vs(88,93.200,97,64,15.500,6,6),vs(90,94.800,101,58.500,19,8,8),vs(94,96,106.500,54,22.500,10,9),vs(101,96.700,112,50.700,25.300,12,10),vs(112,96.700,118,49.800,26.800,13,11),vs(125,96.700,126,49.800,27.700,13,11),vs(136.200,96.500,136.200,50.400,27.700,13,11),vs(136.900,95.700,136.900,51.200,26.900,12.500,10.500)],fm,{crease:26});V.add(h);pt('vf',h,{zoom:9,at:[26*S,74*S,-118*S],n:[.8,.3,-.6]});
 const nk=loft([vs(136,92.800,136,54.700,25.500,11,9),vs(142,92.800,142,54.700,25.500,11,9)],rub,{crease:40});V.add(nk);pt('vf',nk);
 /* rubber end of the viewfinder; its rear edge is hollow */
 const ey=loft([vs(141.200,94.800,141.200,51,27.400,13,11),vs(142,95.900,142,49.900,28.500,14,12),vs(148,95.900,148,49.900,28.500,14,12,28.500,3),vs(152.500,94.800,152.500,51,27.700,14,12,27.700,7),vs(153.200,93,153.200,53,26.500,13,11,26.500,7.500),vs(152,90.500,152,55.500,24.500,12,10,24.500,7),vs(146,88,146,58,22,11,9,22,3)],rub,{crease:50,c0:0,c1:0});V.add(ey);pt('vfeye',ey,{zoom:6.500,at:[0,73*S,-150*S],n:[.15,.12,-1]});
 {const e=F(V,0,73,-143.100,[-1,0,0],[0,1,0]);e.add(frame(34,24,1.500,3,6,blk));put(e,rb(29,19,.5,4,k.mat('#070809',{roughness:.35}),.1),0,0,.2);const ln=G(e,0,0,.7);ln.add(ring(9.500,8.600,.9,bd2));put(ln,cyl(8.600,.6,k.mat('#0a1220',{roughness:.05,metalness:.5}),{top:7.600}),0,0,.05);pt('vflens',ln,{zoom:5.500})}
 /* dioptre lever under the viewfinder */
 {const d=F(V,0,49.750,-128,[-1,0,0],[0,0,1]);d.scale.z=1;d.add(rb(19.600,8.500,.35,2.500,bd2,.1));put(d,rb(15.400,5.900,.1,1.500,'#030303',0),0,0,.330);const kn=G(d,2.200,0,.35);kn.add(rb(6.500,5.200,1.500,.8,btn,.2));for(let i=0;i<4;i++)put(kn,box(.4,4.600,.3,bd2),-1.800+i*1.200,0,1.500);pt('dioptre',d,{zoom:5.500})}
 /* large eye cup; its lobe points to the grip side, as in the photos. Its size follows from p. 204, its curve is judged by eye. */
 {const n=40,ov=(z,cx,cy,rx,ry,k1,p=2.300)=>Array.from({length:n},(_,i)=>{const t=i/n*2*PI,c=Math.cos(t),s=Math.sin(t),e=2/p,X=cx+rx*Math.sign(c)*Math.abs(c)**e,Y=cy+ry*Math.sign(s)*Math.abs(s)**e;return [-X,Y,-(z+k1*(X-cx)/rx)]});
  const o=loft([ov(142,0,73,29.500,24,0,3.200),ov(149,1,73.200,30.500,25,0,3),ov(154,5,73.500,36,28.500,3),ov(159,10,74,43,33,7),ov(164,13.500,74.200,47,36.200,12),ov(164.600,13.700,74.300,47.200,36.500,13),ov(163.500,13.500,74.200,45.700,35,13),ov(156,8,73.700,39,30,6),ov(151,2,73.200,30,24,1,3),ov(146,0,73,26.500,21,0,3.200)],k.mat('#0a0b0c',{roughness:.85}),{crease:50,c0:0,c1:0}),e=G(V);e.add(o);pt('eyecup',o,{zoom:9,at:[-12*S,74*S,-160*S],n:[-.3,.15,-1]});k.extra('eyecup',e)}
 {const o=new T.Group;k.extra('vfup',o);const e=k.extras.vfup.on.at(-1);e.home={add(){VR.rotation.x=60*PI/180},remove(){VR.rotation.x=0}}}}
/* ================= underside ================= */
{const H=G(B,0,0,78.050);
 {const o=loft([[-78.300,.6],[-77.900,0],[-77,0]].map(([y,e])=>[...[[-10.800+e,18],[-9,22.500-e],[-5.500,24.500-e],[31,28.300-e],[64.500-e,28.300]].map(([u,x])=>[x,y,-u]),...[[64.500-e,-28.300],[31,-28.300+e],[-5.500,-24.500+e],[-9,-22.500+e],[-10.800+e,-18]].map(([u,x])=>[x,y,-u])]),blk,{crease:24});cam.add(o);pt('body',o)}const z=.25;
 {const m=k.mat('#1b1d20',{metalness:.5,roughness:.45}),b=G(H,0,-11.200,-.1);b.add(rb(22.700,38.500,1.100,3.500,m,.2));pt('tb1',b,{zoom:7,at:[8*S,0,0]});const q=G(H,0,0,1);for(const x of [6.700,-6.700])for(const u of [-3.600,26.100]){const c=G(q,x,-u,0);scr(c,0,0,0,2.300,nik);c.add(ring(2.900,2.600,.05,nik));pt('tbscrew',c,{zoom:6})}
  for(const s of [1,-1])for(const [u,l] of [[3.300,6],[8.700,4.500],[14.100,8.500],[19.500,4.500]])put(q,rb(3.200,l*.9,.08,1.500,'#050506',0),0,0,0).position.set(s*7*S,-u*S,0),put(q,rb(l*.6,3,.06,1.200,'#050506',0),0,0,0).position.set(s*6.500*S,-u*S,0);
  for(const [u,r,R0,id] of [[-1.700,3.200,3.350],[5.900,2.500,4.200],[20,4,5.500,'tripod']]){const h=G(q,0,-u,0);h.add(ring(R0,r,.35,nik));if(id||r==2.500)h.add(cyl(r,.12,'#000'));if(id)pt(id,h,{zoom:5.500})}}
 for(const u of [-5.500,45.200])for(const x of [14,-14]){const h=G(H,x,-u,z);h.add(ring(2.500,1.800,.15,nik));h.add(cyl(1.800,.1,'#000'));pt('ta100',h,{zoom:7})}
 for(const [u,x] of [[-5.500,20.200],[15.200,22.600],[34.200,23.500],[54.500,23.500]])for(const s of [1,-1])scr(H,s*x,-u,.2,1.600,nik);
 {const h=G(H,0,-44.700,.25);h.add(plate(rr(2.700,3.500,2.600),.12,nik,.02));put(h,plate(rr(2,2.800,1.900),.05,'#000',0),0,0,.12)}
 {const s=G(H,0,-81.500,-.35);s.add(rb(52.500,29.500,.5,1.200,k.mat('#141517'),.1))}for(const x of [22,-38])put(H,rb(3,6,.1,1.500,'#030303',0),x,-99,-.05)}
resolid();
/* ================= handle unit ================= */
/* The manual has no straight-on drawing of the handle. Its overall size follows from p. 204; the form is judged from the drawings on p. 21, 34 and 36 and the product photos. */
const KIT=G(cam,0,1.500,8);k.extra('kit',KIT);const KL=F(KIT,0,0,0,[0,0,-1],[0,1,0]);
const knurl=(r,h,n,m=btn)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r-.5}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=box(.8,r*PI/n*.9,h-1.200,blk);b.rotation.z=a;put(g,b,r*Math.cos(a),r*Math.sin(a),h/2)}return g};
/* upright group: its z axis points up, x = w, y = towards the front */
const UP=(p,u,y,w)=>F(p,-w,y,-u,[-1,0,0],[0,0,1]);const mm2=k.mat('#1d1f22',{metalness:.5,roughness:.45});
{const hs=k.mat('#0e0f10',{roughness:.62,metalness:.08});
 /* the loop */
 {const O=[[70,90],[75,97],[73,106],[67,154],[61,163],[51,166.500],[-80,164],[-104,163],[-104,120],[-88,109],[-30,97],[30,89]],I=[[59,106],[54,147],[47,153],[36,154],[26,152.500],[16,154.500],[4,152.500],[-7,154.500],[-19,152.500],[-30,154.500],[-42,152.500],[-55,153],[-64,147],[-68,130],[-60,119],[-5,107],[45,99],[56,100]];
  const m=holed(rc(O.slice().reverse(),7,5),rc(I,6,5),30,hs,2);m.position.z=-15*S;KL.add(m);pt('handle',m,{zoom:11,at:[10*S,160*S,15*S],n:[.15,.3,1]});
  for(const s of [1,-1]){const sd=(x,y)=>{const g=G(KL,x,y,s*15);if(s<0)g.rotation.y=PI;return g};const r=rb(92,3,.4,1.400,dk,.05);r.rotation.z=s*.018;sd(-3,159.700).add(r);for(const [u,y] of [[62,109],[63.500,97],[-60,159.500],[42,160.500],[-78,113]])scr(sd(u,y),0,0,0,1.500,nik)}
  const t=UP(KIT,-10,164.900,0);t.rotation.x+=-.019;put(t,rb(17,84,.8,3,k.mat('#0b0c0d',{roughness:.75}),.2),0,0,0)}
 /* 1/4-inch hole in its plate */
 {const h=UP(KIT,38,165.700,0);h.add(rb(19,24,1.100,2.500,mm2,.2));for(const x of [6.500,-6.500])for(const y of [8.500,-8.500])scr(h,x,y,1,1.700,nik);const c=G(h,0,0,1);c.add(ring(5,3.100,.6,nik));c.add(cyl(3.150,.15,'#000'));pt('h14',c,{zoom:5.500})}
 /* foot in the accessory shoe, with the lock screw above it */
 {const f=UP(KIT,52,83.500,0);put(f,rb(18,18,1.500,.8,mm2,.2),0,0,0);put(f,cyl(5,9,mm2),0,0,1);const g=UP(KIT,45,97.500,0);put(g,cyl(6,5,nik),0,0,-1);const w=knurl(14,6,54);put(g,w,0,0,4);put(w,ring(8,5,.4,blk),0,0,5.900);pt('hlock',w,{zoom:6})}
 /* ---- box with the sound controls ---- */
 const sec=(u,e,b,hw=31,tp=164)=>[[-hw+e,tp-9],[-hw+e+4,tp-e*.6-1],[-14,tp-e*.6+.6],[14,tp-e*.6+.6],[hw-e-4,tp-e*.6-1],[hw-e,tp-9],[hw-e,b+9],[hw-e-7,b],[-hw+e+7,b],[-hw+e,b+9]].map(([x,y])=>[x,y,-u]);
 {const o=loft([sec(-150.500,13,123),sec(-149.500,8.500,121),sec(-147,4.500,119.500),sec(-142.500,1.500,118),sec(-138,0,117),sec(-98,0,113),sec(-94,1.500,113),sec(-86,9,113.500),sec(-78,16,115)],hs,{crease:24});KIT.add(o);pt('handle',o)}
 /* built-in microphones in the two front corners */
 for(const s of [1,-1]){const g=F(KIT,s*23.300,138.500,147,[.78,0,-s*.62],[0,1,0]);const n=new T.Group;n.add(plate(rc([[-6.500,-10],[6.500,-10],[7,4],[4,10.500],[-4,10.500],[-7,4]],3),1.200,k.mat('#090a0b',{roughness:.9}),.5));g.add(n);pt('hmic',g,{zoom:6})}
 /* shoe and lamps along the middle of the top */
 {const t=UP(KIT,-121,164.900,1);put(t,rb(20.500,22,.5,.8,mm2,.1),0,0,0);for(const x of [1,-1]){put(t,box(1.200,22,2.200,mm2),x*10.200,0,1.100);put(t,box(4.500,22,.8,mm2),x*8.600,0,2.300)}for(const [x,y] of [[4,6],[-4,6],[4,-6],[-4,-6]])scr(t,x,y,.4,1.300,nik);pt('hshoe',t,{zoom:6});
  for(const [id,u,y,w] of [['htallyf',-139.500,164.500,1],['htallyr',-101,165.200,5]]){const m=new T.MeshBasicMaterial({color:'#4a1210',toneMapped:false}),g=UP(KIT,u,y,w);g.add(rb(4.600,3.200,.4,.8,blk,.1));const c=rb(3.200,2,.5,.6,m,.1);c.traverse(q=>q.userData.ink=1);put(g,c,0,0,.4);S1.push(s=>m.color.set(s.rec&&s[id]!==false?'#ff3b30':'#4a1210'));pt(id,g,{zoom:5,n:[0,.6,.8]})}}
 /* START/STOP with its lock lever, behind the box on the grip side */
 {const g=UP(KIT,-86,164.700,10);g.add(cyl(10.500,1,hs));g.add(ring(9.300,6.700,1.900,blk));const lv=G(g);lv.add(ring(8.700,6.900,2.600,bd2));const a=.7,arm=G(lv,9.700*Math.cos(a),9.700*Math.sin(a),0);arm.rotation.z=a;arm.add(rb(6.500,5,3.200,1,btn,.3));for(let i=-1;i<=1;i++)put(arm,box(4.500,.4,.3,bd2),0,i*1.300,3.200);S1.push(s=>lv.rotation.z=s.hl?-1.150:0);pt('hlever',arm,{zoom:5});const b=G(g);b.add(cyl(6.500,2.200,btn,{top:6}));put(b,cyl(1.300,.1,w1),0,0,2.200);pt('hrec',b,{zoom:5});const l=UP(KIT,-97.500,165,17);l.rotation.z=0;put(l,txt('START/\nSTOP',1.700),0,0,.1);const q=UP(KIT,-79.500,165.700,17.500);dot(q,0,1.800,.4,.15);line(q,[[-.900,-1],[.900,-1]],1.500,.15);line(q,[[-.600,-.300],[-.600,.500],[.600,.500],[.600,-.300]],.3,.15)}
 /* ---- sound controls: two dials on the edge, switches on the side ---- */
 for(const [i,u] of [[0,-135],[1,-109]]){const g=UP(KIT,u,162.600,-22.500),w=G(g);g.add(ring(8.800,8.100,1.500,blk));w.add(cyl(8,3.400,btn));for(let j=0;j<40;j++){const a=j/20*PI,b=box(.5,.6,3.300,bd2);b.rotation.z=a;put(w,b,8*Math.cos(a),8*Math.sin(a),1.700)}for(let j=0;j<=10;j++){const a=(180-j*27)*PI/180;if(j%5==0){const t=txt(String(j),1.500);t.rotation.z=a+PI/2;put(w,t,5.200*Math.cos(a),5.200*Math.sin(a),3.480)}else line(w,[[5*Math.cos(a),5*Math.sin(a)],[6.200*Math.cos(a),6.200*Math.sin(a)]],.28,3.460)}pt('dial'+(i+1),g,{zoom:4.800});S1.push(s=>w.rotation.z=((s.lv||[])[i]??0)*27*PI/180-PI/2)}
 {const A=F(KIT,0,164.950,122,[0,0,-1],[-1,0,0]);const g=G(A,0,-18.500,0);put(g,rb(11,2.400,.05,1.100,w1,0),0,-1.500,.2);put(g,txt('AUDIO',1.600,{color:'#141517'}),0,-1.500,.28);put(g,txt('CH1',1.500),-3.600,1.600,.22);put(g,txt('CH2',1.500),3.600,1.600,.22);g.position.z=1*S}
 {const P=F(KIT,31.050,0,122,[0,0,-1],[0,1,0]);put(P,rb(53,35,.5,1.500,k.mat('#08090a',{roughness:.6}),.05),0,137.700,-.3);const tx=(s,x,y,h=1.450)=>put(P,txt(s,h),x,y,.25);line(P,[[0,129.500],[0,146.500]],.2,.25,'#8b9092');P.add(new T.Group);
  for(const i of [0,1]){const X=i?13:-13,n=i+1,sw=(id,y,pos,f,L,x=X)=>{const s=G(P,x,y,.2);s.add(rb(11.500,5,.4,2.450,blk,.1));put(s,rb(9.600,3.200,.06,1.550,dk,0),0,0,.37);const kn=G(s);put(kn,rb(5,3.200,1.300,1.500,btn,.3),0,0,.3);put(kn,box(.5,2.300,.06,w1),0,0,1.620);slide(id,s,kn,pos,f,{zoom:4.800});L.forEach(([px,py])=>dot(P,x+px,y+py,.27,.25))};
   sw('ch'+n+'am',150,[[-1.900,0],[1.900,0]],s=>((s.ch||[])[i]=='M'?1:0),[[-1.200,3.500],[1.200,3.500]]);tx('A',X-3.800,153.500);tx('M',X+3.800,153.500);
   sw('in'+n,141.500,[[-3,0],[0,0],[3,0]],s=>Math.max(0,['LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i])),[[-1.700,3.400],[0,3.900],[1.700,3.900]]);tx('LINE',X-6.500,144.800,1.300);tx('MIC',X-6.200,146.800,1.300);tx('MIC\n+48V',X+6.500,146.200,1.300);line(P,[[X-4,144.900],[X-2.200,144.900]],.18,.25);line(P,[[X-4,146.800],[X,146.800],[X,145.900]],.18,.25);line(P,[[X+3.800,146.800],[X+1.700,146.800],[X+1.700,145.900]],.18,.25);
   sw('ai'+n,132.500,[[-1.900,0],[1.900,0]],s=>((s.ai||[])[i]=='EXT'?1:0),[[-1.200,3.400],[1.200,3.400]]);tx('INT',X-5,136.200,1.300);tx('EXT',X+5,136.200,1.300);tx('CH'+n,X+(i?6:-6),128,1.700)}
  tx('AUDIO IN',0,128,1.700);
  /* cover; clicks go through it, only its edge answers */
  const cmt=new T.MeshStandardMaterial({color:new T.Color('#3a4044').convertSRGBToLinear(),transparent:true,opacity:.2,roughness:.1,metalness:.1,side:T.DoubleSide,depthWrite:false}),c=G(P),R0=[[-27.500,155.500],[27.500,155.500],[27.500,119.500],[-27.500,119.500]],p=plate(rc(R0.slice().reverse(),1.500),.8,cmt,.1);p.traverse(o=>{if(o.isMesh){o.castShadow=false;o.raycast=()=>{}}});put(c,p,0,0,2.800);const e=new T.Group,rq=rc(R0,1.500);line(e,[...rq,rq[0]],.35,3.650,'#4a4e51');c.add(e);pt('hcover',put(c,rb(54,2.200,3.500,.5,k.mat('#17191b',{roughness:.4}),.3),0,120.600,.1),{zoom:6,n:[0,.2,1]})}
 /* XLR terminals on the grip side: CH1 at the front, CH2 behind it (p. 21) */
 for(const [id,u,n] of [['xlr1',-134,1],['xlr2',-108,2]]){const g=F(KIT,-30.600,137,-u,[0,0,1],[0,1,0]);g.add(ring(12.200,11,1.500,blk));g.add(ring(11,9.700,1.900,nik));g.add(cyl(9.700,.6,'#0a0b0c'));for(const [p,q] of [[-3.900,0],[3.900,0],[0,-4]]){put(g,ring(1.500,1,.5,k.mat('#1a1c1f')),p,q,.6);put(g,cyl(1,.1,'#000'),p,q,.620)}const l=G(g,0,-12.500,0);l.add(rb(5.500,6.500,2.200,.8,mm2,.3));put(g,txt('CH'+n,1.700),0,14.300,.05);pt(id,g,{zoom:5.500})}
 /* microphone holder on the grip side of the top */
 {const hm=k.mat('#101112',{roughness:.62}),C=[-60,186],H=G(KIT,0,0,0),Z0=94,Z1=124,rg=(a,b,z0,z1,p0,p1)=>{const q=[];for(let i=0;i<=28;i++){const t=p0+(p1-p0)*i/28;q.push([C[0]+a*Math.cos(t),C[1]+a*Math.sin(t)])}for(let i=28;i>=0;i--){const t=p0+(p1-p0)*i/28;q.push([C[0]+b*Math.cos(t),C[1]+b*Math.sin(t)])}return put(H,plate(q,z1-z0,hm,.5),0,0,z0)};
  const up=rg(18.700,15.500,Z0,Z1,.55,PI-.1),lo=rg(18.700,15.500,Z0,Z1,PI-.06,2*PI+.500);for(const t of [1.200,2.300,3.900,5.200]){const b=rb(7,3.400,29,1.200,rub,.4);b.rotation.z=t+PI/2;put(H,b,C[0]+14*Math.cos(t),C[1]+14*Math.sin(t),Z0+.5)}pt('micholder',up,{zoom:7,n:[-.4,.4,1]});pt('micholder',lo);
  H.add(loft([[98,.8],[99,0],[121,0],[122,.8]].map(([z,e])=>[[-43,200-e],[-35,200-e],[-31,194-e],[-14+e,193-e],[-13+e,166],[-31-e,166],[-33,178],[-43,183]].map(([x,y])=>[x,y,z])),hm,{crease:30}));put(H,rb(24,38,3.400,1.500,hm,.3),0,0,0).position.set(-22*S,163.500*S,111*S);H.children.at(-1).rotation.x=-PI/2;
  const sk=UP(H,-112,199.500,38);sk.add(cyl(3,4,nik));put(sk,knurl(4.800,8,26,nik),0,0,3.500);pt('mlock',sk,{zoom:5,n:[.2,.7,-.6]});
  const g=G(H,-50,165,109);for(const z of [-3,3]){const c=k.mesh(new T.TorusGeometry(3.600*S,.9*S,8,28,PI*1.450),hm);c.rotation.z=2.700;c.scale.x=1.400;put(g,c,0,-1,z)}put(g,box(7,1.800,7.500,hm),1,2,0);pt('mclamp',g,{zoom:5,n:[-.4,-.1,1]})}
 /* cable to the EXT terminal of the camcorder */
 {const cbm=k.mat('#0d0e0f',{roughness:.6});k.scene.updateMatrixWorld(true);const X=KIT.worldToLocal(EXT.localToWorld(new T.Vector3(0,0,0))).divideScalar(S).toArray(),nz=new T.Vector3(0,0,1).applyQuaternion(EXT.getWorldQuaternion(new T.Quaternion())),a=G(KIT,...X);a.quaternion.copy(EXT.getWorldQuaternion(new T.Quaternion()));
  put(a,cyl(7.400,8,nik,{seg:40}),0,0,.6);for(let i=0;i<30;i++){const t=i/15*PI,b=box(.4,.6,6,k.mat('#6f7476',{metalness:.7,roughness:.5}));b.rotation.z=t;put(a,b,7.400*Math.cos(t),7.400*Math.sin(t),4.600)}put(a,cyl(7,14,cbm,{top:6.400}),0,0,8.600);put(a,cyl(5.800,8,cbm,{top:4}),0,0,22.600);
  const o=d=>[0,1,2].map(i=>X[i]+nz.toArray()[i]*d),e=[-20,121,90],q=o(48);const P=[o(29),o(36),[q[0]-3,q[1]+4,q[2]+5],[q[0]-5,q[1]+15,q[2]+24],[q[0]+6,118,q[2]+58],[-38,123,70],[-28,123,82],e];const c=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(q[0]*S,q[1]*S,q[2]*S)),false,'centripetal'),90,3*S,10,false),cbm);c.castShadow=false;KIT.add(c);const b=F(KIT,e[0],e[1],e[2],[0,1,0],[1,0,0]);b.add(cyl(4.600,7,cbm,{top:3.300}));pt('mcable',a,{zoom:8,n:[0,.1,1]})}}
/* ================= camera grip on the thread ================= */
/* The same grip form as on the EOS C300, checked against the drawings on p. 20 and 35 and Canon's photos; reach and width follow from the sizes on p. 204. */
{const GR=G(cam);k.extra('grip',GR);const T0=[[59.800,85,104,1,30],[59,82,106.500,-6,35],[57,77,108.300,-13,40],[53,73,109.500,-18,44.500],[48,71,110.300,-22,47.500],[43,72,110.900,-24.700,49],[40.500,76,111.200,-24.900,49],[39,79,111.300,-24.400,48.700],[35,81,111.800,-22,47],[28,81,112.300,-20.200,45],[19,81,112.800,-21.300,43.500],[10,81,113.300,-22.700,43],[0,81,113.500,-23,43],[-20,81.200,113,-23,43],[-36,81.500,112.200,-23,43],[-43,82,111.800,-20.500,42.500],[-48,85,111.300,-16,42],[-54,90,110.800,-8.500,41],[-60,95.500,109.800,-1.500,39],[-63.800,100,108,3,36]];
 const sec=([y,a,b,f,r],N=56)=>{const p=[],cw=(a+b)/2,cu=(f+r)/2,hw=(b-a)/2,hu=(r-f)/2,e=2/(y>44?2.500:2.900);for(let i=0;i<N;i++){const t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t);p.push([-(cw+hw*Math.sign(c)*Math.pow(Math.abs(c),e)),y,-(cu+hu*Math.sign(s)*Math.pow(Math.abs(s),e))])}return p};
 const up=T0.slice(0,8),md=T0.slice(7,16),lw=T0.slice(15),us=loft(fine(up.map(q=>sec(q)),2),blk,{crease:60}),ls=loft(fine(md.map(q=>sec(q)),2),leather,{crease:60}),bt=loft(fine(lw.map(q=>sec(q)),2),blk,{crease:60});uvs(ls,(x,y,z)=>[Math.atan2(z+10,x+97)*24,y]);GR.add(us);GR.add(ls);GR.add(bt);pt('grip',us,{zoom:9,at:[-98*S,10*S,-8*S],n:[-.6,.15,1]});pt('grip',ls);pt('grip',bt);
 {const g=loft([40.700,39.900,39.100].map((y,i)=>sec([y,77+i,111.600-(i%2?0:.4),-25.200,49.300])),blk,{crease:40});GR.add(g);pt('grip',g)}
 k.scene.updateMatrixWorld(true);const os=(p,d,up=[0,1,0],l=0)=>{const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects([us,ls],false)[0];if(!h){console.log('no grip surface',p);return G(GR,...p)}const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,l);return F(GR,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
 /* neck that carries the locking ring */
 {const n=loft([[-34,72,4,38],[-32,70,2,41],[-10,68.500,3,46],[24,66.500,3,46],[40,64.500,1,44],[50,64.500,-2,42],[55,68,1,38]].map(([y,a,f,r])=>round([[a,f],[84,f-2],[84,r+1],[a,r]],2).map(([w,u])=>[-w,y,-u])),blk,{crease:38});GR.add(n);pt('grip',n);solid.push(n)}
 /* front: REC, dial on top */
 {const r=os([-87.500,51.300,80],[0,0,-1],[0,1,0],-.8);r.add(ring(6.700,5.600,.9,blk));r.add(cyl(5.500,2,k.mat('#7a0805',{roughness:.45}),{top:4.900}));pt('grec',r,{zoom:5});
  const d=os([-90,90,1.500],[0,-1,0],[0,0,-1],-5.600),w=k.mesh(new T.CylinderGeometry(6.900*S,6.900*S,17.500*S,44),btn),o=G(d);w.rotation.z=PI/2;const q=new T.Group;q.add(w);for(let i=0;i<40;i++){const a=i/20*PI,c=box(17.600,.5,.8,bd2);c.rotation.x=a;put(q,c,0,-6.900*Math.sin(a),6.900*Math.cos(a))}q.scale.x=1;o.add(q);put(d,frame(20,10,.8,1.400,2.500,blk),0,0,5.200);S1.push(s=>q.rotation.x=(s.gd||0)*.2);pt('gdial',d,{zoom:5,n:[0,-.4,1],at:[0,0,7*S]})}
 for(const [t0,x,z] of [['START/\nSTOP',-86,8],['MAGN.',-88,-37]]){const q=os([x,90,z],[0,-1,0],[0,0,1],.12);q.add(txt(t0,1.700))}
 /* rear: MAGN. button (7) and joystick */
 {const b=os([-82.500,51.300,-90],[0,0,1],[0,1,0],-.6);b.add(rnd(b,0,0,.3,3.400,'7'));pt('g7',b,{zoom:5});const j=os([-99,51.300,-90],[0,0,1],[0,1,0],-1.200);j.add(cyl(8.500,2,blk,{top:7.800}));j.add(ring(6.900,6.300,2.300,bd2));const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.6,-.4],[.6,-.4],[0,.6]],.05,m,0);t.rotation.z=a-PI/2;put(j,t,5.300*Math.cos(a),5.300*Math.sin(a),2.030)}put(j,cyl(4,1.800,btn,{top:3.700}),0,0,1.900);put(j,ring(3.700,2.300,2.300,btn),0,0,1.900);put(j,cyl(2.300,.1,'#1d1f22'),0,0,3.700);pt('gjoy',j,{zoom:5});}
 /* lock screw that turns onto the thread, with the connection plug in its middle */
 {const d=G(cam,-62.300,GY,-GX);k.extra('grip',d);d.rotation.y=-PI/2;const l=G(d);l.add(k.tube(24.300*S,24.300*S,21.200*S,9.500*S,btn));put(l,cyl(23.500,2.500,btn,{seg:64}),0,0,8);for(let i=0;i<72;i++){const q=i/36*PI,b=box(1.100,1.250,8.600,blk);b.rotation.z=q;put(l,b,24.300*Math.cos(q),24.300*Math.sin(q),4.800)}pt('gscrew',l,{zoom:6,at:[0,6*S,4*S]});const e=G(d,0,0,9);e.add(cyl(21,6,blk,{seg:64}));pt('grip',e);
  /* the plug sits in the terminal; its rear end shows inside the lock screw */
  const p=G(d,0,0,-20);p.add(cyl(2.400,5,nik));put(p,cyl(4.700,8,blk),0,0,3.500);put(p,cyl(3.300,10,cvm),0,0,11);pt('gplug',p,{zoom:5,at:[0,0,8*S]})}
 /* grip belt; its loops are in the drawings, width and curve are judged by eye from the photos */
 {const BG=G(GR,-45.200,0,0);BG.scale.x=.6;const BG0=BG,lb=G(GR,-114.800,43,-33.700);put(lb,frame(17.500,13,3,2.400,1.500,blk),0,0,0).rotation.y=-PI/2;pt('belt',lb);const l2=G(GR,-106,-56,-7.500);put(l2,frame(20,12,3,2.200,1.500,blk),0,0,0).rotation.y=-PI/2;pt('belt',l2);const sh=y=>at([[-58,-22],[47,4]],y);
  const Y=[[47,118.3,7,24],[46,118.7,12,29],[42,120.4,6,34],[34,123.2,0,39.5],[22,126.6,-5,43],[8,128.8,-7.5,45],[-6,129.6,-7.5,45],[-20,128.8,-5.5,44],[-34,126.3,-1,42],[-46,122.6,6,39.5],[-54,118.9,13,37],[-58,116.4,18,34]].map(([y,w,a,b])=>[y,w,a+sh(y),b+sh(y)]),N=10;
  const rows=fine(Y.map(([y,w,a,b])=>{const p=[];for(let i=0;i<=N;i++){const f=i/N*2-1;p.push([-(w-3.800*f*f),y,-((a+b)/2+(b-a)/2*f)])}for(let i=N;i>=0;i--){const f=i/N*2-1;p.push([-(w-3.800*f*f-4.200*(1-.75*f*f)),y-.4,-((a+b)/2+(b-a)/2*f*.97)])}return p}),2);const pad=loft(rows,k.mat('#0d0e0f',{roughness:.5}),{crease:55});BG.add(pad);
  for(const s of [0,1])tube(BG,Y.slice(1,-1).map(([y,w,a,b])=>[-(w-3.800*.77+.1),y,-(s?b-(b-a)*.06:a+(b-a)*.06)]),.22,k.mat('#26292c'));
  const wn=F(BG,-128.200,-6,-9.500,[0,0,1],[0,1,0]);wn.rotation.set(-.24,-PI/2,0,'YXZ');wn.rotation.set(0,-PI/2,0);const wr=new T.Group;wr.rotation.z=.24;wn.add(wr);put(wr,rb(24,50,.6,9,dk,.1),1,0,.6);put(wr,frame(26,52,1.100,1.800,10,blk),1,0,.6);put(wr,rb(15,46,1,1,bd2,.2),1,0,1.100);put(wr,frame(17.500,22,2.600,2.600,2,blk),1,-2,1.500);put(wr,rb(17.500,3,2.600,1,blk,.3),1,-2,1.700);
  const ribbon=(L0,w)=>{const q=L0.map(([x,y,z],i)=>{const a=L0[Math.max(0,i-1)],b=L0[Math.min(L0.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*.8,ny=dx/l*.8;return [[x+nx,y+ny,z-w/2],[x+nx,y+ny,z+w/2],[x-nx,y-ny,z+w/2],[x-nx,y-ny,z-w/2]]});const o=loft(fine(q,3),k.mat('#101113',{roughness:.85}),{crease:40});BG.add(o)};ribbon([[-114.800,40,-33.700],[-115.500,46.500,-33.700],[-117,49,-32],[-119.500,47.500,-30],[-121,41,-27]],12.500);ribbon([[-105.500,-54,-8],[-107,-61.500,-8],[-111,-62.500,-7],[-115.500,-58,-5.500],[-118.500,-51.500,-4]],12.500);
  pt('belt',BG,{zoom:9,n:[-1,.15,.1],at:[-131*S,-2*S,-14*S]})}
 GR.scale.z=.87;GR.position.set(4.800*S,0,-12.950*S)}
k.extras.solo={on:k.extras.grip.on.map(q=>{const x=q.obj.position.x;return {obj:q.obj,home:{add:o=>{o.position.x=x-90*S;q.home.add(o)},remove:o=>{o.position.x=x}}}}),off:[...k.extras.grip.off]};
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
/* parts that are not on the model now are put on for a moment, or their direction would be wrong */
{const off=[];for(const e of Object.values(k.extras))for(const q of [...e.on,...e.off])if(!q.obj.parent&&q.home.isObject3D){q.home.add(q.obj);off.push(q)}
k.scene.updateMatrixWorld(true);const Wn={strap:[1,.4,.1],vfeye:[.25,.15,-1],dioptre:[.2,-1,-.35],accshoe:[.05,1,-.6],power:[1,.6,.1],hook:[1,.7,.3],h14:[.2,1,-.5],hshoe:[.1,1,-.5],hlock:[.9,.6,-.2],gdial:[-.4,.8,.8],gscrew:[1,.35,-.3],hcover:[1,.4,.4],gplug:[.35,.35,-1]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}
for(const q of off)q.home.remove(q.obj)}
};
