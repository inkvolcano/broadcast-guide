/* Canon EOS C300 Mark III and EOS C500 Mark II: 3D model. All sizes are in mm, measured from the dimension drawings in the instruction manual (p. 250-255). Labels, colours and finish follow the maker's product photos (asia.canon and a dealer) and the part pictures on p. 12-21.
   Scale: 1 unit = 23.8 mm (S = 0.042 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the camera grip.
   Front is +z, up is +y, the side with the POWER switch is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C300_BUILD=k=>{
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
const S1=[],S0=S1;/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring, with its number */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.3,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.3,btn,{top:r-.35}));if(o.red){const c=ring(r-.35,r-.9,.14,red);put(b,c,0,0,1.28)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.3);if(s){const t=txt(s,o.h||2.7);t.rotation.z=o.rot||0;put(b,t,0,0,1.42)}return g};

/* ================= camera body ================= */
const XL=[[-61.5,44],[-60,46],[-56,49.5],[-39,59],[-37,59.5],[43,59.5],[50,59.3],[54,57.5],[58,54],[66,46.6],[75,37.6],[81,30.6],[82,29.4]],XR=[[-61.5,45],[-57,49.5],[40,50],[50,47.5],[58,41.5],[68,32],[82,29]];
const FC=[[-61.5,40],[-36,40],[33,42],[37,41.5],[45,39.5],[51,35.5],[60,25.5],[82,28.5]],FU=[[-61.5,14],[60,14],[82,26.5]];
/* front surface: a flat plate with a bevel that runs back to the sides; above the lens it leans back */
const uf=(x,y)=>{const a=Math.abs(x),c=at(FC,y),b=at(XL,y),u0=at(FU,y);return a<=c?u0:u0+(28.5-u0)*Math.min(1,(a-c)/Math.max(.5,b-c))};
const REAR=145.5,xs=u=>u<131?59.5:59.5-(u-131)*.6;
{const ys=[-61.5,-60.8,-60,-57,-56.2,-52,-48,-42,-39,-37,-30,-24,-16,-12.5,-7.5,0,10,20,30,33,37,40.5,43,45,48,50,52,54,56,58,60,62,66,68,69,72,75,78,80,81.3,82],N=40;
 const RU=y=>REAR-(y>69?(y-69)*1.15:0);
 const rows=ys.map(y=>{const e=y<-61.4||y>81.9?.8:0,b=at(XL,y)-e,g=-b,p=[];for(let i=0;i<=N;i++){const x=g+(b-g)*i/N;p.push([x,y,-(uf(x,y)+e)])}
  const xr=Math.min(at(XR,y)-e,b-.2),ru=RU(y)-e,cl=u=>Math.min(u,ru-.3);for(const u of [60,98])p.push([b,y,-u]);p.push([b,y,-Math.min(131,ru-1)]);p.push([Math.min(b-.05,b+(xr-b)*.590),y,-Math.min(139.6,ru-.6)]);p.push([xr,y,-ru]);for(const x of [47.5,0,-28.5])p.push([Math.min(xr-.1,x),y,-ru]);p.push([Math.max(g+.2,-38),y,-ru],[Math.max(g+.1,-38),y,-Math.min(118,ru-3)],[g,y,-92]);return p});
 const main=loft(rows,blk,{crease:28,open:p=>(-p[2]>REAR-.1&&p[0]<47.6&&p[0]>-28.6&&p[1]<=-12.4&&p[1]>=-56.3)||(-p[2]>=97.9&&-p[2]<=139.7&&p[0]>40&&p[1]>=-7.6&&p[1]<=40.6)||(Math.hypot(p[0],p[1])<33&&-p[2]<15)});cam.add(main);pt('body',main,{zoom:14,n:[.45,.3,1]})}
/* raised nose above the lens */
{const o=loft([[49.4,13.8,23.6,24.6,16],[53,13.5,22,24.2,16],[58,10.3,20.5,24,17],[61.5,8.2,19.6,24,18.5],[64,7,19.4,24.5,20],[72,9.7,19.8,26.5,24],[78,12,20,27.9,27],[81,13.1,19.5,28.5,29],[82.6,14.5,17.5,28.5,31]].map(([y,u,f,b,ub])=>{const p=[[-b,y,-ub],[-f-.7,y,-u-1]];for(let i=0;i<=10;i++){const x=-f+2*f*i/10;p.push([x,y,-(u+.9*(x/f)**2)])}p.push([f+.7,y,-u-1],[b,y,-ub]);return p}),blk,{crease:26});cam.add(o);pt('body',o)}
/* lip under the lens and the base plate behind it */
{const f=(x,o)=>{const a=Math.abs(x);return o+at([[0,0],[12.5,.2],[13.5,1.6],[19,4.3],[27,8.6],[30,11.5]],a)},X=[-30,-27,-23,-19,-13.5,-12.5,-6,0,6,12.5,13.5,19,23,27,30];
 const o=loft([[-64.2,-1.2],[-63.6,-2],[-60,-3.1],[-56.5,-3.8],[-55,-3.3],[-54,-1],[-52.8,6],[-50,12.5]].map(([y,u])=>[...X.map(x=>[x,y,-f(x,u)]),[30,y,-34],[-30,y,-34]]),blk,{crease:30});cam.add(o);pt('body',o);
 const pl=k.mat('#4a4d50',{metalness:.45,roughness:.42});const fp=F(cam,0,-59.9,3.35,[1,0,0],[0,1,-.28]);fp.add(plate([[-11.3,-3.5],[11.3,-3.5],[12.4,3.3],[-12.4,3.3]],.25,pl,.05));
 const b=G(cam,0,-63.4,0);b.rotation.x=-PI/2;const q=plate(rc([[-36,38],[-30,30],[30,30],[36,38],[36,124],[-36,124]],7),2.9,blk,.5);b.add(q);pt('body',q)}
/* round corner blocks with the front buttons; the one on the POWER side carries the control dial */
for(const s of [1,-1]){const sec=(u,r,dy=0)=>{const p=[];for(let i=0;i<40;i++){const t=i/20*PI;p.push([s*48.5+r*Math.cos(t),-46.5+dy+r*Math.sin(t),-u])}return p};
 const o=loft([[13.2,9],[13.9,9.8],[17,10.3],[29,10.3],[29.3,9]].map(q=>sec(...q)),blk,{crease:34});cam.add(o);const c=loft([[35,9],[35.3,10.3],[42,10.3],[54,7,3]].map(q=>sec(...q)),blk,{crease:34});cam.add(c);if(s<0)cam.add(loft([[29,10.3],[36,10.3]].map(q=>sec(...q)),blk));pt('body',o);pt('body',c)}
/* raised pads for REC and for WB on the lower edge */
{const pad=(q,x)=>{const o=loft([[-1,0],[0,0]].map(([a],i)=>q.map(([u,y])=>[i?x-(y<-52?(-52-y)*.25:0):40,y,-u])),blk,{crease:32});cam.add(o);pt('body',o)};
 pad(round([[40,-42],[45,-42],[52,-38.5],[60,-40],[65.5,-45.5],[63,-54],[57,-59.3],[40,-59.3]],2),57.2);pad(round([[72.5,-40.5],[100,-40.5],[100.5,-43.5],[103.5,-44],[103,-54],[96,-59.7],[76,-59.7],[70,-54],[69,-44],[72,-43.5]],2),57.5)}
/* terminal block, turned 30 degrees */
const SA=PI/6,cN=Math.cos(SA),sN=Math.sin(SA);const nm=(N,M)=>[N*cN-M*sN,N*sN+M*cN];/* (N, M) in the turned block to (u, w) */
{const O=[[92,40],[96,55.3],nm(147,0),nm(150.5,-.8),nm(152,-3),nm(152,-39.3),[146,37],[120,30]];
 const e=y=>y<-63.5?1.4:y<-62?.5:y>82.6?1.6:y>81?.5:0,rows=[-64.2,-62.8,-61,20,80.5,81.9,83.3].map(y=>{const c=[120,45],d=e(y);return O.map(([u,w])=>{const a=u-c[0],b=w-c[1],l=Math.hypot(a,b);return [-(c[1]+b*(1-d/l)),y,-(c[0]+a*(1-d/l))]})});const b=loft(rows,blk,{crease:28});cam.add(b);pt('body',b)}
const TF=F(cam,-152*sN,0,-152*cN,[-cN,0,sN],[0,1,0]), /* rear face of the terminals: local x runs towards the grip side */
 SF=F(cam,0,0,0,[sN,0,cN],[0,1,0]);                  /* side face of the block with the sound controls: local x = -N, z = M */
const tw=(w,N=152)=>(w-N*sN)/cN;                      /* local x on the rear face for a distance w from the axis */
/* housings on the grip side: exhaust outlet, sound controls, expansion terminal, VIDEO terminal */
{const nl=(L0,a,b,ey=1.2)=>{const o=loft([[a,ey],[a+.9,.2],[a+1.6,0],[b-1.6,0],[b-.9,.2],[b,ey]].map(([y,e])=>{const cx=L0.reduce((t,q)=>t+q[0],0)/L0.length,cy=L0.reduce((t,q)=>t+q[1],0)/L0.length;return L0.map(([N,M])=>{const l=Math.hypot(N-cx,M-cy),f=1-e/l,[u,w]=nm(cx+(N-cx)*f,cy+(M-cy)*f);return [-w,y,-u]})}),blk,{crease:28});cam.add(o);pt('body',o);return o};
 nl([[104,-6],[104.3,4],[106,13],[109,17.2],[113,18.6],[128,18.6],[130.2,17.6],[131,15.5],[131,-6]],2,54.8);
 nl([[101.5,-10],[101.5,8.5],[103.5,10],[147,10],[149,9.8],[152.5,9.2],[154,7.5],[154,-1],[152.5,-3],[148,-4]],-57.6,1.3);
 const bx=loft([[52.5,2],[54,.4],[56,0],[80,0],[82,.8],[82.9,2]].map(([y,e])=>[[63.5+e,30],[64.2+e,50],[65.5+e,54.5-e],[68,56.8-e],[91,56.8-e],[93.5-e,54.5-e],[95-e,49],[95-e,30]].map(([u,w])=>[-w-(y>52?(56-y>0?0:0):0),y,-u])),blk,{crease:30});cam.add(bx);pt('body',bx);
 const sc=loft([[55,1],[57,0],[74,0],[77,1.5]].map(([y,e])=>[[49+e,34],[49.5+e,50],[52+e,57.5-e],[56,59.8-e],[62,59.8-e],[65,57],[65,34]].map(([u,w])=>[-w,y,-u])),blk,{crease:34});cam.add(sc);pt('body',sc);
 const V=G(cam,-49.5,62,0);lathe(V,[[40.5,0],[40.5,8.3],[31,12.3],[20,12.3],[19.5,11.8],[19.3,0]],blk);const ft=loft([[19.5,0],[40,2]].map(([u,e])=>[[-58,60],[-58+e,76-e],[-52,82],[-40,82],[-36,76],[-38,55]].map(([x,y])=>[x,y,-u])),blk,{crease:34});cam.add(ft);pt('body',ft)}
resolid();

/* ================= lens mount ================= */
{const m=G(cam);lathe(m,[[18,54],[11.5,53.5],[10.5,53],[9.5,52],[9.2,51.2],[5.4,42],[5,41.3],[4.6,41],[4.4,35],[3.9,34.7],[.8,34.6]],bd2);
 const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.5,34.5],[.2,34.3],[0,34],[0,27.3],[.3,27],[2,27]],sil);pt('mount',sr,{zoom:9,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.5,27],[1.5,26],[4,25.9],[10,25.5],[12,25],[30,25]],dk);
 for(const [a0,a1] of [[.65,1.9],[2.8,3.9],[5.1,5.9]]){const q=[];for(let i=0;i<=16;i++){const t=a0+(a1-a0)*i/16;q.push([26.6*Math.cos(t),26.6*Math.sin(t)])}for(let i=16;i>=0;i--){const t=a0+(a1-a0)*i/16;q.push([25*Math.cos(t),25*Math.sin(t)])}put(m,plate(q,1.3,sil,.1),0,0,-2.9)}
 for(const [x,y] of [[24,18],[-24,18],[24,-18],[-24,-18]])scr(m,x,y,-.05,1.9,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,cyl(1.3,.25,red),0,30,0);pt('index',ix,{zoom:5.5});const ew=put(m,rb(2.3,2.3,.25,.3,k.mat('#eef0ef'),0),11.6,27.7,0);ew.rotation.z=-.3;pt('indexs',ew,{zoom:5.5});
 const pin=G(m,29.7,0,0);pin.add(ring(1.7,1,.12,dk));pin.add(cyl(1,1.1,sil,{top:.8}));pt('lockpin',pin,{zoom:5.5});
 const lb=G(cam);for(const x of [1,-1])for(const y of [1,-1]){const g=G(lb,x*32.1,y*32.1,-8.5);g.add(cyl(4.4,2.2,bd2,{top:4.1}));put(g,ring(3.6,1.8,.5,blk),0,0,2.2);const h=k.mesh(new T.CylinderGeometry(1.55*S,1.55*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(g,h,0,0,2.26)}pt('mbolts',lb,{zoom:8,at:[32*S,32*S,-6*S]});
 const c=G(m);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-122+i*64/20)*PI/180;a.push([24.9*Math.cos(t),24.9*Math.sin(t)]);b.unshift([20.5*Math.cos(t),20.5*Math.sin(t)])}put(c,plate([...a,...b],3.2,dk,.1),0,0,-9)}for(let i=0;i<8;i++){const t=(-111+i*42/7-(i<3?1.5:-.5))*PI/180;put(c,cyl(.75,1.2,gold,{top:.5}),22.9*Math.cos(t),22.9*Math.sin(t),-5.8)}pt('contacts',c,{zoom:6,at:[0,-22*S,-5*S],n:[0,.1,1]});
 {const cp=G(m,0,0,.2),cb=new T.Group;cb.add(cyl(34.8,5.5,k.mat('#17181a',{roughness:.7}),{top:33.8,seg:80}));put(cb,ring(30,29,.5,bd2),0,0,5.5);for(let i=0;i<72;i++){const a=i/36*PI,b=box(1,1.2,4.5,blk);b.rotation.z=a;put(cb,b,34.6*Math.cos(a),34.6*Math.sin(a),2.5)}cp.add(cb);pt('bodycap',cb,{zoom:9});k.extra('cap',cp)}
 /* light trap and sensor; the sensor lies in the focal plane, 44 mm behind the mount. Its frame differs per camera, sizes from the maker's product pages. */
 {const tr=G(m,0,0,-14);const dq=flat('#050506');for(const [w,h,x,y] of [[52,9,0,19.5],[52,9,0,-19.5],[8,40,25,0],[8,40,-25,0]]){const o=box(w,h,6,dq);o.traverse(q=>q.userData.ink=1);put(tr,o,x,y,0)};const tn=new T.Mesh(new T.BoxGeometry(46*S,34*S,34*S),new T.MeshBasicMaterial({color:0x020203,side:T.BackSide}));put(m,tn,0,0,-28);
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18,emissive:new T.Color('#0a3a44').convertSRGBToLinear()}),mk=(w,h)=>{const g=new T.Group;put(g,frame(w+5,h+5,.6,2.5,1,k.mat('#0a1512')),0,0,0);const s=box(w,h,.3,sm);s.material=sm;put(g,s,0,0,.2);return g};const a=mk(26.4,13.8),b=mk(38.1,20.1);for(const g of [a,b]){put(m,g,0,0,-44);pt('sensor',g,{zoom:7,n:[0,0,1]})}b.visible=false;S0.push(s=>{const f=s.mod=='c500mk2';a.visible=!f;b.visible=f})}}
/* lens release */
{const g=G(cam,0,0,-6.5),mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])];g.add(plate(mir([[34,10.3],[37,9.8],[43.5,9],[45.5,8],[46.4,6],[46.7,2.5]]),3.7,bd2,.8));const b=G(g,0,0,3.3);b.add(plate(mir([[37.6,5.2],[38.8,7],[41.8,7],[43.5,5.3],[44.6,2]]),2.4,btn,.9));pt('release',g,{zoom:6,at:[42*S,0,5*S],n:[.5,.1,1]})}
/* front: assignable buttons 14 and 15, tally lamp */
{for(const [x,n,id,s,sx] of [[-48.5,14,'b14','PUSH\nAUTO IRIS',-47],[48.5,15,'b15','ONE-SHOT\nAF',49.5]]){const g=G(cam,x,-46.5,-13.2);g.add(ring(8.6,6.4,.6,blk));put(g,cyl(6.4,.3,bd2),0,0,0);g.add(rnd(g,0,0,.2,4.7,n,{h:3}));pt(id,g,{zoom:5});const t=snap([sx,-32.3,40],[0,0,-1],[0,1,0],.15);t.add(txt(s,1.75))}
 const e=snap([44.8,58.2,40],[0,0,-1],[0,1,0],.1);e.add(rb(7.8,7.8,.2,.8,k.mat('#a80805',{roughness:.45}),.05));put(e,txt('C',5),0,0,.24);const e2=snap([35,60.5,40],[0,0,-1],[0,1,0],.15);e2.add(txt('EOS',2.7));
 const lm=new T.MeshBasicMaterial({color:'#8d9295',toneMapped:false}),l=F(cam,-36.3,74.6,-20.5,[.75,.66,0],[-.5,.6,.62]);const r=rb(4.3,4,2.6,1.3,lm,.4);r.traverse(o=>o.userData.ink=1);l.add(r);pt('lampf',l,{zoom:5,n:[-.4,.4,1]});
 S1.push(s=>lm.color.set((s.tls=='Tally In (PGM)'?s.tally=='PGM':s.rec||(/Tally/.test(s.tls)&&s.tally=='PGM'))&&s.pw!==false&&s.tlf!=='Off'?'#ff3b30':'#8d9295'));
 /* VIDEO terminal and its cap */
 const v=G(cam,-49.5,62,-19.3);v.add(ring(11.5,8.8,1.2,blk));put(v,cyl(8.8,.3,'#050506'),0,0,0);put(v,k.tube(7.2*S,7.2*S,6*S,5*S,nik),0,0,0);put(v,cyl(6,.6,'#08090a'),0,0,.6);put(v,ring(1.3,.7,.4,k.mat('#33363a')),0,0,1.2);for(let i=0;i<10;i++){const a=i/5*PI;put(v,rb(1,1,.3,.2,gold,0),3.8*Math.cos(a),3.8*Math.sin(a),1.2)}pt('video',v,{zoom:5.5});k.extra('open',v);
 const c=G(cam,-49.5,62,-19.3),cvm0=k.mat('#131416',{roughness:.72});put(c,cyl(12,3,cvm0,{seg:64}),0,0,0);put(c,cyl(11.8,3.2,cvm0,{top:10.8,seg:64}),0,0,3);put(c,ring(7.5,7.2,.05,bd2),0,0,6.2);put(c,txt('VIDEO',2),0,0,6.26);pt('video',c,{zoom:6});k.extra('open',c,true)}
resolid();
/* ================= side with the POWER switch ================= */
const LS=(u,y,l=0)=>snap([95,y,-u],[-1,0,0],[0,1,0],l),lp=(s,u,y,h=1.9,l=.12)=>{const g=LS(u,y,l);g.add(txt(s,h));return g};
const LP=(q,d,m,x,b=.2)=>{const g=G(L,0,0,x);g.add(plate(q,d,m,b));return g};
const FX=60.4; /* face of the raised side panel */
{/* raised panel with the sunken field for the buttons */
 const O=[[28.5,43.5],[28.5,-24],[29.5,-29.5],[33,-34],[38,-36.6],[43,-37],[113,-37],[119,-36],[125,-33],[129,-28],[130.8,-22],[130.8,-8.7],[96.8,-8.7],[96.8,41.5],[130.8,41.5],[130.8,43.5]],
  H=round([[32,46.5],[92.5,46.5],[92.5,-24],[84,-35],[32,-35]].reverse(),0),HH=[];/* sunken field */
 {const A=[[41,48.5],[33.5,43],[32.2,36],[32.2,-23],[36,-32],[43,-35],[80,-35],[90,-31],[91.8,-24],[91.8,38],[90,45],[84,48.5]];HH.push(...round(A,2).reverse())}
 const o=G(L,0,0,59.3);o.add(holed([[28.5,49.8],...O.slice(0,-1),[130.8,49.8]].reverse().filter((q,i,a)=>true),HH.slice().reverse(),FX-59.3,blk,.35));pt('body',o);
 for(const [u,y] of [[38,37.5],[38,-11.5]])scr(LS(u,y),0,0,-.1,2.2,bd2)}
{const Z=59.55,zt=60.3;
 /* ND FILTER */
 {const f=G(L,37,13,Z);f.add(plate([[-4.7,15],[0,15],[4.5,13.8],[7.5,10.5],[8.2,7],[8.2,-7],[7.5,-10.5],[4.5,-13.8],[0,-15],[-4.7,-15]].reverse(),.9,blk,.4));put(f,plate([[-4.5,12.5],[0,12.5],[3,11.5],[5,9],[5.5,6],[5.5,-6],[5,-9],[3,-11.5],[0,-12.5],[-4.5,-12.5]].reverse(),.15,bd2,.03),0,0,.9);
  for(const [y,s,id] of [[7.5,'+','ndp'],[-7.5,'−','ndm']]){const b=G(f,-.5,y,1);b.add(ring(4.2,3.8,.35,blk));b.add(cyl(3.7,1.3,btn,{top:3.4}));line(b,[[-1.5,0],[1.5,0]],.5,1.36);if(s=='+')line(b,[[0,-1.5],[0,1.5]],.5,1.36);pt(id,b,{zoom:5})}put(f,rb(7,1.7,.7,.8,blk,.2),-.5,0,1);const t=txt('ND\nFILTER',2);put(L,t,38,31.7,Z+.25)}
 /* raised strip under 5, 6 and 7 */
 {const s=G(L,67.5,13,Z);s.add(rb(18.3,66,.55,.8,blk,.25));put(s,rb(14.5,63,.1,.6,bd2,.03),0,0,.55);for(const [x,y] of [[-7.2,17],[7.2,0],[-7.2,-17]])put(s,cyl(1.1,.35,blk),x,y,.6)}
 /* buttons 1 to 9 and the light button */
 for(const [u,y,n,s] of [[51.5,38.3,1,'MAGN.'],[51.5,21.3,2,'PEAKING'],[51.5,4.4,3,'ZEBRA'],[51.5,-12.6,4,'WFM'],[67.3,29.9,5,'LUT'],[67.3,12.9,6,'ISO/GAIN'],[67.3,-4,7,'SHUTTER'],[84,21.3,8,'S&F'],[84,4.4,9,'S&F FPS'],[84,40.3,0,'']]){const col=u==67.3?.6:0,g=G(L,u,y,Z+col);
  if(n){g.add(rnd(g,0,0,0,4.1,n,{h:3}));pt('b'+n,g,{zoom:5});if(s){const t=txt(s,1.95);t.scale.x*=n==2||n==6||n==9?.92:1;put(L,t,u,y+7.7,Z+col+.25)}}
  else{g.add(ring(5.6,4.4,.9,blk));g.add(cyl(4.3,1.2,btn,{top:3.9}));const w=G(g,0,0,1.26);w.add(ring(1.15,.85,.03,k.mat(ink)));line(w,[[-.45,-1.55],[.45,-1.55]],.3,.02);line(w,[[-.35,-2],[.35,-2]],.3,.02);for(let j=0;j<5;j++){const a=j*PI/4;line(w,[[1.6*Math.cos(a),1.6*Math.sin(a)],[2.3*Math.cos(a),2.3*Math.sin(a)]],.3,.02)}pt('illum',g,{zoom:5})}}
 put(L,txt('SELECT/\nSET',1.6),87.2,-4.5,Z+.25);
 /* SELECT dial with SET */
 {const s=G(L,80,-20.5,Z);s.add(cyl(13.8,1.6,blk,{top:13.4,seg:64}));{const q=[];for(let i=0;i<=8;i++){const a=(-68+i*66/8)*PI/180;q.push([17*Math.cos(a),17*Math.sin(a)])}for(let i=8;i>=0;i--){const a=(-68+i*66/8)*PI/180;q.push([13.6*Math.cos(a),13.6*Math.sin(a)])}s.add(plate(q,4.6,blk,.8))}
  const d=G(s,0,0,1.5);d.add(k.tube(12.3*S,11.7*S,8.8*S,4.3*S,btn));for(let i=0;i<34;i++){const a=i/17*PI,b=box(1.1,1.3,3.8,blk);b.rotation.z=a;put(d,b,12.3*Math.cos(a),12.3*Math.sin(a),2.2);const c=box(2.4,1,.6,blk);c.rotation.z=a;put(d,c,11*Math.cos(a),11*Math.sin(a),4.3)}S1.push(v=>d.rotation.z=-(v.sd||0)*.2);pt('seldial',d,{zoom:5.5});const c=G(s,0,0,1.5);c.add(cyl(8.7,2.2,bd2));c.add(ring(8.6,7.2,3.2,blk));c.add(cyl(6.3,3.6,btn,{top:5.7}));put(c,ring(4.7,4.5,.05,bd2),0,0,3.6);pt('setb',c,{zoom:5})}
 /* card lamps, SLOT SELECT */
 {const lm=[],mk=(u,w)=>{const l=G(L,u,-15.5,FX+.02);l.add(rb(w,4,.35,1.9,blk,.12));return l},on=(l,x,w)=>{const m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),r=rb(w,1.7,.25,.8,m,.05);r.traverse(q=>q.userData.ink=1);put(l,r,x,0,.35);lm.push(m)};
  const a=mk(106,7.2);on(a,0,4.2);pt('accsd',a,{zoom:5});const b=mk(119.6,14);on(b,-3.2,4.2);on(b,3.2,4.2);pt('acccf',b,{zoom:5});const z=FX+.12;put(L,txt('SD CARD',1.6),105.5,-11.4,z);put(L,txt('CFexpress',1.6),119.8,-11.4,z);for(const [u,s] of [[116.2,'A'],[122.7,'B']]){const q=G(L,u,-19.6,z);q.add(rb(2.5,2.5,.04,.5,k.mat(ink),0));put(q,txt(s,1.7,{color:'#141517'}),0,0,.07)}
  S1.push(s=>{const on=s.pw!==false,m=s.mix||'A',r=s.led=='Off'?0:1;lm[0].color.set(on&&s.sd&&s.rec&&s.leds!=='Off'?'#ff3b30':'#6b7073');['A','B'].forEach((q,i)=>lm[i+1].color.set(on&&r&&m==q?(s.rec?'#ff3b30':'#2fd05a'):'#6b7073'))});
  const g=G(L,118.5,-26,FX);g.add(rb(11.5,8,.7,3.9,blk,.25));put(g,rb(8.8,5.4,1.4,2.6,btn,.4),0,0,.3);pt('slotsel',g,{zoom:5});const t=G(L,107,-26,z);t.add(txt('SLOT\nSELECT',1.85))}}
/* ---- card compartment ---- */
{const ux=u=>u<131?60.5:60.5-(u-131)*.6,yb=u=>u<131?-8.4:-8.4+(u-131)*.35,yt=u=>u<131?41.2:41.2-(u-131)*.3;
 const door=()=>{const g=new T.Group,us=[97.3,98,110,131,140.2,140.8];g.add(loft(us.map((u,i)=>{const e=i==0||i==us.length-1?.7:0,x=ux(u),b=yb(u),t=yt(u);return [[x-1.7,b],[x-e,b+.1],[x+.35-e,b+1],[x+.35-e,t-1],[x-e,t-.1],[x-1.7,t]].map(([p,q])=>[p,q,-u])}),k.mat('#0d0e0f',{roughness:.55}),{crease:26}));
  const on=(u,y,l=.42)=>F(g,ux(u)+l,y,-u,u>131?[-.6,0,-1]:[0,0,-1],[0,1,0]);
  const n1=on(117.5,34.5),n2=on(121.5,29.8),a1=txt('EOS C300',3),b1=txt('Mark III',2.5),a2=txt('EOS C500',3),b2=txt('Mark II',2.5);n1.add(a1);n1.add(a2);n2.add(b1);n2.add(b2);S1.push(s=>{const f=s.mod=='c500mk2';a1.visible=b1.visible=!f;a2.visible=b2.visible=f});
  const cb=on(123.3,21.2);cb.add(rb(8,8,.12,.8,k.mat('#a80805',{roughness:.45}),.03));put(cb,txt('C',5.2),0,0,.18);
  /* window */
  const wd=(e,l,m)=>g.add(loft([105.3+e,106.3+e,131,134-e,135.3-e].map((u,i)=>{const q=(i==0||i==4)?1.3:0;return [[-.4+e+q],[9.4-e-q]].flatMap(([y],j)=>j?[[ux(u)+l,y,-u],[ux(u)-.5,y,-u]]:[[ux(u)-.5,y,-u],[ux(u)+l,y,-u]])}),m,{crease:20}));wd(0,.5,blk);wd(1.3,.58,k.mat('#0a1416',{roughness:.1,metalness:.35}));return g};
 const c=G(cam),d1=door();c.add(d1);pt('carddoor',d1,{zoom:7,at:[60*S,17*S,-117*S],n:[1,0,-.05]});k.extra('cards',d1,true);
 const o=G(cam,60.5,0,-97.5),t=G(o),d2=door();put(t,d2,-60.5,0,97.5);t.rotation.y=-1.95;pt('carddoor',d2);k.extra('cards',o);
 /* inside: the shape comes from the picture on p. 13, the depth is judged by eye */
 const X=52,I=G(cam);const bx=(w,h,d,x,y,u,m=dk)=>put(I,box(w,h,d,m),x,y,-u);bx(8.5,48.5,1,55.6,16.4,97.7);bx(5,48.5,1,52.5,16.4,139.7);bx(1,48.5,42,X-.6,16.4,118.8);
 for(const y of [40.7,-7.8])I.add(loft([97.7,131,139.7].map(u=>[[X-1,y-.3],[ux(u)-1.3,y-.3],[ux(u)-1.3,y+.3],[X-1,y+.3]].map(([x,q])=>[x,q,-u])),dk));
 const P=G(L,0,0,X);k.extra('cards',P);const card=(id,u,y,w,h,f)=>{const g=G(P,u,y,.2);g.add(rb(w,h,1,.7,k.mat('#26282b'),.2));put(g,rb(w-2.2,h-2.2,.1,.4,'#000',0),0,0,1);f&&f(g);pt(id,g,{zoom:5.5});return g};
 card('slotsd',106.8,9,4.8,28);for(const [u,id,s] of [[114.7,'slota','A'],[131.5,'slotb','B']]){card(id,u,9,5.6,34,g=>{for(const [y,h] of [[8,9],[0,7],[-9,9]])put(g,rb(.9,h,.12,.2,gold,0),1,y,1.05)});const r=G(P,u-.8,30.3,.2);r.add(rb(7.4,7.4,.7,.9,k.mat('#26282b'),.15));put(r,rb(5.2,5.2,1.8,.7,btn,.3),0,0,.4);pt('cfrel',r,{zoom:5});const q=G(P,u-.8,35.8,.3);q.add(rb(2.3,2.3,.04,.4,k.mat(ink),0));put(q,txt(s,1.5,{color:'#141517'}),0,0,.07)}
 put(P,txt('CFexpress',1.45),122.3,38.4,.35);put(P,txt('SD',1.7),106.8,33,.35);line(P,[[105,25.5],[109,25.5],[109,28],[106.4,28],[105,26.8],[105,25.5]],.28,.35);line(P,[[119.5,28.7],[124,28.7],[124,32.3],[119.5,32.3],[119.5,28.7]],.3,.35);P.add(put(new T.Group,plate([[1,1],[-.7,0],[1,-1]].reverse(),.04,k.mat(ink),0),117.5,30.5,.33))}
/* switch of the card compartment cover, on the bevel at the rear */
{const d=F(cam,55.3,-16.3,-138.5,[-.6,0,-1],[0,1,0]);d.add(rb(9.5,11.8,.5,1.5,bd2,.1));const kn=G(d,0,0,.3);kn.add(rb(8.2,8.5,.6,1,btn,.2));for(let i=0;i<4;i++)put(kn,box(7.2,.45,.5,blk),0,-3.3+i*1,.7);put(kn,plate([[-1.1,.8],[1.1,.8],[0,-1]].reverse(),.05,k.mat(ink),0),0,2.7,.62);pt('doorsw',d,{zoom:5});S1.push(s=>{kn.position.y=1.2*S})}
/* ---- lower edge ---- */
{/* control dial, turns about the axis of the round corner block */
 const g=G(cam,48.5,-46.5,-29.2),w=new T.Group;put(w,cyl(9.2,5.7,btn,{seg:64}),0,0,-5.7);for(let i=0;i<56;i++){const a=i/28*PI,b=box(1.3,.55,5.6,blk);b.rotation.z=a;put(w,b,9.3*Math.cos(a),9.3*Math.sin(a),-2.85)}g.add(w);S1.push(s=>w.rotation.z=(s.cd||0)*.18);pt('cdial',g,{zoom:5.5,n:[1,.05,.15],at:[9*S,0,-3*S]});
 const r=G(L,54,-47,57);r.add(ring(7.8,6.5,.8,blk));r.add(ring(6.4,5.3,.4,bd2));r.add(cyl(5.2,1.6,red,{top:4.8}));put(r,txt('REC',2),0,0,1.66);pt('rec',r,{zoom:5});
 {const f=G(L,86,-48.8,57.4);f.add(plate(round([[-14.3,7.5],[14.3,7.5],[12.3,-7.6],[-12.3,-7.6]],2).reverse(),.5,blk,.2));put(f,rb(1.9,6.5,.8,.9,blk,.3),0,0,.4)}
 for(const [u,n] of [[78.9,10],[93.1,11]]){const b=G(L,u,-48.8,57.8);b.add(rnd(b,0,0,0,3.8,n,{h:2.7}));pt('b'+n,b,{zoom:5})}const z=57.98;put(L,txt('WB',1.8),78.9,-42.9,z);const w1=k.mat(ink),i=G(L,93.1,-43.1,z);i.add(plate([[-2.2,.6],[-.6,.6],[-.6,1.5],[.9,1.5],[.9,0],[-2.2,0]],.03,w1,0));for(const s of [1,-1])i.add(plate([[s*2.2-.9,-1.1],[s*2.2+.9,-1.1],[s*2.2,.3]],.03,w1,0));
 {const p=LS(69,-38.2,.15);p.add(plate([[-2.4,.9],[-.8,0],[-2.4,-.9]].reverse(),.03,w1,0));line(p,[[-.3,-.8],[.4,.9]],.24,.03);for(const q of [1.2,2.1])line(p,[[q,-.8],[q,.8]],.42,.03);const q=LS(103.5,-38.3,.15);q.add(txt('INDEX/',1.7));put(q,box(1.6,1.5,.03,w1),5.3,0,0)}}
/* ---- sloped shoulder ---- */
{const sh=(u,y,l=0)=>snap([90,y+20,-u],[-1,-.6,0],[0,1,0],l),on=(u,y,l=0)=>{/* point on the shoulder at height y */const x=at(XL,y),g=snap([x+20,y+19,-u],[-20,-19,0],[0,1,0],l);return g};
 {const g=on(54.5,64.2,-.2);g.add(rb(12.5,6.3,.8,3,blk,.2));put(g,rb(9.3,4.3,1.3,2.1,k.mat('#2a2c2f',{roughness:.5}),.4),0,0,.2);pt('media',g,{zoom:5});on(53,69.7,.12).add(txt('MEDIA',1.7));const l=on(60.5,69.7,.12);line(l,[[-1.5,0],[1.5,0]],.32);on(68.7,69.7,.12).add(txt('CAMERA',1.7))}
 /* tape measure hook and focal plane mark */
 {const h=on(44,72,-1);h.add(cyl(3.2,8.5,btn));put(h,cyl(5,3,btn,{top:4.7}),0,0,7);put(h,cyl(2.2,.3,bd2),0,0,9.9);pt('hook',h,{zoom:5.5,at:[0,0,8*S]});const f=on(44,64.8,.12);f.add(ring(1.25,.95,.03,k.mat(ink)));line(f,[[0,-2.3],[0,2.3]],.32);pt('focal',f,{zoom:4.5})}
 /* POWER */
 {const g=on(84.5,68,-.6);put(g,cyl(9.3,1.2,blk,{top:8.9,seg:64}),0,0,0);const w=G(g,0,0,1);w.add(cyl(8,1.8,btn,{top:7.5,seg:64}));const kn=plate([[-7.3,1.9],[-5.5,2.7],[6,2.7],[7.5,1.5],[7.5,-1.5],[6,-2.7],[-5.5,-2.7],[-7.3,-1.9]].reverse(),4.6,btn,.8);put(w,kn,0,0,1.2);put(w,box(3.2,.8,.1,k.mat(ink)),-5.3,0,5.9);S1.push(s=>w.rotation.z=s.pw===false?.62:s.lock?-.95:-.18);pt('power',g,{zoom:5.5});
  {const q=[];for(let i=0;i<=8;i++){const a=(-38+i*76/8)*PI/180;q.push([12.6*Math.cos(a),12.6*Math.sin(a)])}for(let i=8;i>=0;i--){const a=(-38+i*76/8)*PI/180;q.push([9.8*Math.cos(a),9.8*Math.sin(a)])}g.add(plate(q,2.6,blk,.6))}
  const b=on(92.5,78.5,.12);b.add(rb(12,2.9,.05,.5,k.mat(ink),0));put(b,txt('POWER',1.75,{color:'#141517'}),0,0,.09);on(72.3,60.6,.12).add(txt('OFF',1.7));const l=on(74.3,77.3,.12);l.add(rb(2.4,1.9,.05,.2,k.mat(ink),0));line(l,[[-.75,.9],[-.75,2.1],[.75,2.1],[.75,.9]],.32);for(const [u,y] of [[76.6,61.7],[74.2,67.6],[76.3,74.2]])dot(on(u,y,.1),0,0,.42)}
 /* strap mount, power lamp */
 {const m=on(111,73.5,-.3);m.add(rb(21,5.5,.8,2,blk,.2));put(m,frame(17,8.5,3,2.3,2,k.mat('#17191b',{metalness:.3,roughness:.45})),0,1.3,.3);pt('strapl',m,{zoom:5.5});
  const lm=new T.MeshBasicMaterial({color:'#8d9295',toneMapped:false}),l=on(130,71.5,-.1),r=plate(round([[-4.5,1.5],[1,1.5],[4.5,-.3],[4.5,-2],[1,-1],[-4.5,-1]],1).reverse(),.7,lm,.15);r.traverse(o=>o.userData.ink=1);l.add(r);pt('lampr',l,{zoom:5,n:[0,.3,1]});S1.push(s=>lm.color.set(s.pw===false||s.tlr==='Off'?'#8d9295':(s.tls=='Tally In (PGM)'?s.tally=='PGM':s.rec||(/Tally/.test(s.tls)&&s.tally=='PGM'))?'#ff3b30':'#2fd05a'))}
 {const s=on(119,78,-.2);scr(s,0,0,0,2,bd2)}
 /* microphone holes, air intake */
 {const m=G(cam);for(const u of [67.2,69.2,71.2])for(const y of [52.9,54.9]){const d=LS(u,y,.04);d.add(cyl(.55,.06,'#000',{seg:14}));m.attach(d)}pt('mic',m,{zoom:4.5,n:[1,.1,.1],at:[60*S,54*S,-69*S]});
  const g=G(cam);for(const [y,w] of [[56.5,28],[51.3,29.5],[46,28]]){const a=LS(115,y,-.2);a.add(rb(w,4.2,.8,1.7,blk,.3));const h=rb(w-1.6,2.9,.08,1.2,flat('#010101'),0);h.traverse(o=>o.userData.ink=1);put(a,h,0,0,.8);for(const x of [-.8,9])put(a,box(.9,2.9,.12,blk),x,0,.82);g.attach(a)}pt('intake',g,{zoom:5.5,n:[1,.1,-.1],at:[60*S,51*S,-115*S]});lp('AIR INTAKE',91.5,54.5,1.65).children[0].material.color.set('#7d8285')}}
resolid();
/* ================= rear ================= */
const cv=k.mat('#08090a',{roughness:.6}),cvm=k.mat('#17181a',{roughness:.72});
{/* FUNC, joystick, CANCEL, MENU on a strip */
 const Z=145.5,p=G(E,0,0,Z);p.add(plate(round([[-49,-9.5],[-32,-9.5],[-32,56.5],[-40.5,56.5],[-49,44]],2),.7,blk,.25));put(p,plate(round([[-47.8,-8.3],[-33.2,-8.3],[-33.2,55.3],[-40,55.3],[-47.8,43.7]],2),.1,bd2,.02),0,0,.7);const top=(y,f)=>{const g=G(E,-40.8,y,Z+.8);f(g);return g},zl=Z+.95;
 pt('b12',top(46,g=>g.add(rnd(g,0,0,0,4,12,{h:3}))),{zoom:5});put(E,txt('FUNC',1.95),-40.8,53,zl);
 pt('joy',top(30,g=>{g.add(ring(7.5,6.8,.7,blk));g.add(cyl(6.8,.4,bd2));const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.8,-.5],[.8,-.5],[0,.8]],.05,m,0);t.rotation.z=a-PI/2;put(g,t,5.4*Math.cos(a),5.4*Math.sin(a),.45)}g.add(cyl(4,1.6,btn,{top:3.7}));g.add(ring(3.7,2.3,2.2,btn));put(g,cyl(2.3,.1,'#1d1f22'),0,0,1.7);put(g,cyl(.6,.1,k.mat('#8b9092')),0,0,1.82)}),{zoom:5});
 pt('cancel',top(12.5,g=>g.add(rnd(g,0,0,0,4,''))),{zoom:5});put(E,txt('CANCEL',1.85),-40.8,20,zl);pt('menu',top(-2.5,g=>g.add(rnd(g,0,0,0,4,''))),{zoom:5});put(E,txt('MENU',1.85),-40.8,5,zl)}
{/* plate with the four M4 holes and the raised field in the middle */
 const Z=145.5,g=G(E,0,0,Z);g.add(plate(rc([[-29,38.8],[29,38.8],[29,-9.7],[-29,-9.7]].reverse(),7),.8,blk,.25));put(g,plate(rr(15,17.9,3).map(([x,y])=>[x,y+21]),.9,k.mat('#0a0b0c',{roughness:.5}),.3),0,0,.8);
 const bz=k.mat('#17181a',{metalness:.5,roughness:.45}),M=G(E,0,0,Z+.7);for(const x of [22.2,-22.2])for(const y of [25.9,.5]){const q=G(M,x,y,0);q.add(plate(round([[-5.2,0],[-2.3,6.5],[0,8.6],[2.3,6.5],[5.2,0],[2.3,-6.5],[0,-8.6],[-2.3,-6.5]],1).reverse(),1.1,bz,.2));put(q,ring(2.7,1.75,.4,k.mat('#3a3d40',{metalness:.7,roughness:.4})),0,0,1);put(q,cyl(1.7,.1,'#000'),0,0,1.05);for(const s of [1,-1])scr(q,0,s*5.8,1,1.5,k.mat('#9b8f6e',{metalness:.7,roughness:.4}))}pt('m4',M,{zoom:7,at:[0,13*S,0]});
 /* expansion unit connector and its cover */
 const row=[[39.3,0],[40,.9],[69,.9],[81.3,-12.5],[82.3,-14]],cg=G(cam),mk=(h,m)=>loft(row.map(([y,d])=>[[-h,y,-(Z+d-3)],[-h,y,-(Z+d-.4)],[-h+.6,y,-(Z+d)],[h-.6,y,-(Z+d)],[h,y,-(Z+d-.4)],[h,y,-(Z+d-3)]]),m,{crease:20}),c=mk(30.2,k.mat('#0a0b0c',{roughness:.5}));cg.add(c);const cp=G(cam);cp.add(c);{const b=loft([[39.5,1.8],[59,1.8],[60.3,1.3],[61,.7]].map(([y,d],i)=>{const h=i==3?13.5:i==2?14.6:15;return [[-h,y,-(Z+.3)],[-h,y,-(Z+d-.3)],[-h+.6,y,-(Z+d)],[h-.6,y,-(Z+d)],[h,y,-(Z+d-.3)],[h,y,-(Z+.3)]]}),k.mat('#0a0b0c',{roughness:.5}),{crease:24});cp.add(b)}
 const tp=loft([[82,0],[83.3,.4]].map(([y,e])=>round([[-26,117.5],[26,117.5],[27,133],[-27,133]],1).map(([x,u])=>[x*(1-e*.02),y,-u])),blk);cp.add(tp);for(const x of [20,-20]){const q=G(cp,x,83.2,-123.3);q.rotation.x=-PI/2;q.add(ring(4.2,2.6,.7,blk));q.add(cyl(2.7,.3,bd2));const h=k.mesh(new T.CylinderGeometry(1.7*S,1.7*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(q,h,0,0,.4);pt('covm4',q,{zoom:6})}
 pt('expcover',cp,{zoom:7.5,at:[0,62*S,-146*S],n:[0,.25,-1]});k.extra('exp',cp,true);
 const o=G(E,0,56,Z);k.extra('exp',o);o.add(rb(58,33,.4,1,bd2,.1));for(const y of [9.5,-11]){put(o,rb(56,.9,.3,.4,blk,.1),0,y,.4)}const cn=G(o,0,-1,.4);cn.add(rb(56,12,.2,.8,pn,.05));put(cn,rb(47,6,2.4,.4,k.mat('#26282b'),.2),0,0,0);put(cn,box(44,1.5,.4,gold),0,1.5,2.3);put(cn,box(44,1.5,.4,gold),0,-1.5,2.3);for(let i=0;i<60;i++)if(i%20!=19)for(const s of [1,-1])put(cn,box(.35,.9,.4,gold),-22+i*.745,s*3.3,.2);for(const s of [1,-1])put(cn,rb(4.5,9,3,.5,k.mat('#2c2f32'),.3),s*24.5,0,0);pt('expconn',cn,{zoom:6});
 for(const [x,y] of [[-34.8,61.5],[34.6,59],[34.6,13.5]])scr(E,x,y,Z,2.2,bd2)}
/* battery compartment; its depth follows from the length of the battery and p. 253 */
{const U0=116.2,bx=(w,h,d,x,y,u)=>put(cam,box(w,h,d,cv),x,y,-u);bx(77,44.5,1,9.5,-34.4,U0-.5);bx(77,1,29.5,9.5,-11.9,131);bx(77,1,29.5,9.5,-56.8,131);bx(1,44.5,29.5,48.1,-34.4,131);bx(1,44.5,29.5,-29.1,-34.4,131);
 const bc=G(E,0,0,U0);for(const y of [-20,-24,-44.3,-48.3]){put(bc,rb(7,3.4,.5,1.7,dk,0),-35.5,y,0);for(const x of [37,34])put(bc,ring(1.2,.6,.8,k.mat('#c9cdca')),-x,y,0)}for(const y of [-28.9,-33.8])put(bc,box(5.3,2.9,5,nik),-44.2,y,2.5);put(bc,box(17,3,24,cv),-39,-39.4,12);put(bc,rb(13,13,.8,.6,k.mat('#15171a'),.1),7.5,-34,0);for(const [x,y,w] of [[-3.5,-16.8,55],[-16,-51.5,29],[14,-51.5,20]])put(bc,box(w,1.2,1,cv),x,y,.5);for(const y of [-13.3,-55.5])for(const x of [41.5,14.5,-13.5])put(bc,box(11,1.7,5,cv),-x,y,26.5);pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[-10*S,-34*S,2*S]});
 /* battery BP-A60, 41.5 x 82.5 x 69.7 mm; it ends 198.7 mm behind the mount */
 const b=G(E,-10,-34.3,U0+.1);put(b,rb(69.7,41.5,82.4,2.5,k.mat('#17181a',{roughness:.55}),.6),0,0,0);const fc=G(b,0,0,82.55),gy=k.mat('#c9cdca');{const t=plate([[.9,1.6],[-1.1,0],[.9,-1.6]].reverse(),.04,k.mat(ink),0);put(fc,t,-27,3,.05)}for(let i=0;i<4;i++)put(fc,cyl(.55,.1,gy),-15+i*4,4,0);put(fc,ring(5.2,4.7,.2,gy),14,2,0);put(fc,cyl(4.7,.3,k.mat('#24262a')),14,2,0);put(fc,rb(42,8.5,.1,.8,k.mat('#d9dcdb'),.02),2,-12.5,0);put(fc,txt('BP-A60',4,{color:'#17181a'}),-6,-12.5,.13);pt('battery',b,{zoom:8,n:[0,.1,1],at:[0,0,82*S]});k.extra('batt',b,true)}
/* battery release */
{const g=G(E,0,0,145);g.add(plate(rc([[29,-33.5],[38.3,-33.5],[38.3,-57.5],[29,-57.5]],2),1.8,blk,.3));const r=G(g,33.6,-45.5,1.8);put(r,frame(8.2,16.5,.6,.9,3,blk),0,0,0);put(r,rb(6,14.3,1.7,2.6,btn,.4),0,0,0);pt('battrel',r,{zoom:5.5});const t=txt('BATTERY\nRELEASE',1.8);t.rotation.z=-PI/2;put(E,t,33.6,-23,145.65)}

/* ================= terminals on the turned rear face ================= */
{const P=TF,Z=.12,at3=(w,y,z=0,N=152)=>G(P,tw(w,N),y,z),lb=(s,w,y,h=1.75)=>put(P,txt(s,h),tw(w),y,Z);
 const cap=(id,g,o)=>{pt(id,g,{zoom:6,...o});k.extra('open',g,true)},open=(id,g,z=5.5)=>{pt(id,g,{zoom:z});k.extra('open',g)};
 lb('INPUT 1',47.8,10.3,1.75);lb('INPUT 2',47.8,-14.2,1.75);{const t=at3(68.8,-35.2,Z);t.add(txt('DC IN\n12V',1.45))}
 /* rubber covers: left column with the BNC caps, right column with the flat covers */
 const XA=-38.8,XB=-15.2,XC=-1;
 {const seg=(id,y0,y1,s,yc,wc,r)=>{const g=G(P,0,0,0),h=(y1-y0)/2-.3,ym=(y0+y1)/2;const q=plate(rc([[XA,y0+.3],[XB-.3,y0+.3],[XB-.3,y1-.3],[XA,y1-.3]].reverse(),3),5,cvm,.9);g.add(q);const c=G(g,tw(wc,162),yc,4.8);c.add(cyl(r+.8,4,cvm,{top:r+.3,seg:48}));put(c,cyl(r+.2,6,cvm,{top:r-1.2,seg:48}),0,0,4);if(yc>40&&yc<60)put(c,cyl(r-1.2,3.2,cvm,{top:r-1.8,seg:48}),0,0,10);put(c,txt(s,1.85),0,0,yc>40&&yc<60?13.26:10.06);cap(id,g,{at:[tw(wc,162)*S,yc*S,8*S]})};
  seg('mon',57.3,82.5,'MON.',68.6,57,6.3);seg('sdiout',31.8,57,'SDI\nOUT',45.9,59,7);seg('timecode',11.3,31.5,'TIME\nCODE',22.4,57,6)}
 {const lid=(id,y0,y1,f)=>{const g=G(P,(XB+XC)/2,(y0+y1)/2,0),w=(XC-XB)/2-.15,h=(y1-y0)/2-.25;g.add(plate(rc([[-w,-h],[w,-h],[w,h],[-w,h]],3),6,cvm,.9));f(G(g,0,0,6.08));cap(id,g)};
  lid('remotea',67.5,82,g=>g.add(txt('REMOTE A',1.55)));lid('hdmi',42.5,67,g=>g.add(txt('HDMI',2.7)));lid('micin',28,42,g=>g.add(txt('MIC',1.95)));lid('phones',11.5,27.5,g=>{const a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.9*Math.cos(t),2.3*Math.sin(t)])}line(g,a,.38);for(const s of [1,-1])put(g,rb(1,2.3,.03,.3,k.mat(ink),0),s*1.7,-1,0)})}
 /* without the covers: positions from the photo of the rear (product page) */
 {const b=G(P);b.add(plate([[XA,82],[XC,82],[XC,11.5],[XA,11.5]].reverse(),.15,pn,.03));k.extra('open',b);pt('body',b);for(const [w,y] of [[52,78.5],[59,61.5],[59,37],[55,16.5]])scr(b,tw(w),y,.15,1.5,nik);for(const [w,y] of [[67,61.5],[72,46.8],[74,46.8]])put(b,cyl(1,.1,'#000'),tw(w),y,.18);const T1=(s,w,y,h=1.75,r)=>{const t=txt(s,h);if(r)t.rotation.z=r;put(b,t,tw(w),y,.22)};T1('MON.',50,60.6);T1('SDI OUT',50.3,55.3);T1('TC',48.5,17.3);T1('REMOTE A',65.5,79,1.7);T1('HDMI OUT',72,57.6,1.7,-PI/2);T1('MIC',71.5,39.3,1.6);{const h=G(b,tw(70.5),23.5,.22),a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.6*Math.cos(t),2*Math.sin(t)])}line(h,a,.35);for(const s of [1,-1])put(h,rb(.9,2,.03,.3,k.mat(ink),0),s*1.5,-.9,0)}
  for(const [id,y] of [['mon',69],['sdiout',47.5],['timecode',25.5]]){const g=at3(56.5,y,.1);g.add(ring(7,5.2,1.2,nik));g.add(k.tube(4.85*S,4.85*S,3.9*S,9.5*S,met));for(const s of [1,-1]){const b=cyl(1,1.6,met);b.rotation.y=s*PI/2;put(g,b,s*4.6,0,6.5)}g.add(cyl(3.9,.8,k.mat('#d8d6cf')));g.add(cyl(1.9,6,k.mat('#d8d6cf')));put(g,cyl(.6,.3,gold),0,0,6);open(id,g)}
  const jack=(g,R0,r,m)=>{g.add(ring(R0,r,1.2,m));g.add(cyl(r,.3,'#000'))};for(const [id,w,y,R0,r,m] of [['remotea',66.5,75,2.6,1.25,'#1c1d20'],['micin',66.5,39.3,3.3,1.8,'#1c1d20'],['phones',65.5,24,3.8,1.8,0]]){const g=at3(w,y,.1);jack(g,R0,r,m?k.mat(m):nik);open(id,g)}
  {const g=at3(66.2,57.5,.1),q=[[-2.3,7.2],[1,7.2],[2.3,5.7],[2.3,-5.7],[1,-7.2],[-2.3,-7.2]].reverse();g.add(plate(q.map(([x,y])=>[x*1.25,y*1.07]),.7,nik,.1));put(g,plate(q,.1,'#000',0),0,0,.72);put(g,box(1,10.5,.5,dk),-.4,0,1);open('hdmi',g)}}
 /* INPUT 1 and INPUT 2 */
 for(const [id,y] of [['input1',-1.2],['input2',-25.2]]){const base=at3(58,y,0);base.add(ring(9.6,8.5,1.3,nik));{const u=G(base,13.2,0,0);u.add(plate(round([[-4,-1.7],[-1.6,-1.7],[-1.6,-4.6],[3.5,-4.6],[3.5,4.6],[-1.6,4.6],[-1.6,1.7],[-4,1.7]],1),3,nik,.4));const t=txt('PUSH',1.6);t.rotation.z=-PI/2;put(u,t,.9,0,3.08)}for(const [x,q] of [[8.8,8],[-9.6,-8]])scr(base,x,q,0,1.9,nik);put(base,rb(1.4,8,.1,.4,'#000',0),-14.5,0,0);pt(id,base);
  const c=G(base);put(c,cyl(9,4.5,cvm,{top:8.7,seg:64}),0,0,.4);put(c,box(7,8,1.2,cvm),-11.5,0,.8);cap(id,c);
  const g=G(base);g.add(k.tube(8.5*S,8.5*S,7.9*S,2*S,met));g.add(cyl(7.9,.6,'#0a0b0c'));for(const [x,q] of [[-3,1.7],[3,1.7],[0,-3.2]]){put(g,ring(1.4,.9,.5,k.mat('#1a1c1f')),x,q,.6);put(g,cyl(.9,.1,'#000'),x,q,.62)}open(id,g)}
 /* DC IN 12V */
 {const D=at3(58.5,-49.5,0);D.add(plate(rr(12,11,1.2),1.6,k.mat('#a9aeb0',{metalness:.75,roughness:.42}),.3));for(const [x,y] of [[-9.5,8.3],[9.5,-8.2]])scr(D,x,y,1.6,2,nik);D.add(ring(9.5,8.5,2.5,bd2));pt('dcin',D,{zoom:6});
  const c=G(D,0,0,1.6);put(c,cyl(10,5.5,cvm,{top:9.7,seg:64}),0,0,0);put(c,box(6,8,1.5,cvm),-12.5,0,.8);cap('dcin',c);
  const g=G(D,0,0,1.7);g.add(cyl(8.5,.3,'#050506'));for(let i=0;i<4;i++){const a=(PI/180)*([145,215,-35,35][i]);put(g,cyl(1.05,3.5,nik,{top:.8}),4.2*Math.cos(a),4.2*Math.sin(a),.2)}put(g,box(2,1.5,1.5,bd2),0,7.6,.7);open('dcin',g)}
 /* AUDIO STATUS on the rear end of the housing with the sound controls */
 {const g=G(P,3.2,-38.7,2);g.add(rnd(g,0,0,0,3.8,13,{h:2.8}));pt('b13',g,{zoom:5});const t=G(P,3,-29.7,2.1);t.add(txt('AUDIO\nSTATUS',1.75))}}
resolid();

/* ================= grip side ================= */
const brz=k.mat('#6f675e',{metalness:.75,roughness:.42});
const RP=(q,m,w0,d,b=.2)=>{const g=G(R,0,0,w0),o=plate(q.map(([u,y])=>[-u,y]),d,m,b);g.add(o);return g};
{/* AIR INTAKE: two rows of fins with a bar between them */
 const ai=new T.Group;R.add(ai);const z0=59.55,ol=round([[49,50.5],[83,50.5],[83,-50],[56,-50],[56,-24],[49,-18]].reverse(),1);ai.add(RP(ol,blk,z0,.9,.3));const bkm=flat('#020203');for(const [a,b,c,d] of [[70.5,82.5,48.5,-43],[52.5,59.2,48.5,-43]]){const h=RP([[a,c],[b,c],[b,d],[a,d]],bkm,z0+.92,.06,0);h.traverse(o=>o.userData.ink=1);ai.add(h)}
 for(let i=0;i<18;i++){const y=45.2-i*4.95;put(ai,rb(12.7,1.9,1.5,.6,blk,.2),-76.6,y,z0+.9);if(y>-22)put(ai,rb(7,1.5,.9,.5,blk,.15),-55.8,y,z0+.9);else if(y>-40)put(ai,rb(3.5,1.5,.9,.5,blk,.15),-57.5,y,z0+.9)}
 put(ai,rb(11,95,1.8,1.5,blk,.5),-64.8,2,z0+.8);scr(ai,-63.5,26.5,z0+2.6,2,bd2);{const t=txt('AIR INTAKE',2,{color:emb});t.rotation.z=-PI/2;put(ai,t,-64.8,-5,z0+2.68)}pt('intake',ai,{zoom:7,at:[-68*S,5*S,61*S]})}
{/* exhaust outlet: opening faces the rear */
 const g=F(cam,0,0,0,[-cN,0,sN],[0,1,0]),q=G(g,7.8,28.5,131);const h=rb(16.5,47,.1,1.5,flat('#020203'),0);h.traverse(o=>o.userData.ink=1);q.add(h);q.add(frame(18.5,50.5,.7,1.6,3,blk));for(let i=0;i<9;i++)put(q,rb(16,1.9,1.1,.6,blk,.2),0,19.6-i*4.9,.05);pt('exhaust',q,{zoom:6});const t=G(SF,-119.5,30,18.75),x=txt('EXHAUST VENT',1.9,{color:emb});x.rotation.z=-PI/2;t.add(x)}
{/* sound controls on the plate under their clear cover: positions from the picture on p. 14 */
 const P=G(SF,-147,0,10.05),z=.12;
 for(const [i,yo] of [[0,0],[1,-24.8]]){
  {const s=G(P,10.9,yo-5.3,0);s.add(rb(9.5,4.9,.2,2.4,dk,.03));const kn=G(s);put(kn,rb(5.4,3.9,1,1.7,btn,.25),0,0,.1);put(kn,box(.6,3,.1,k.mat(ink)),0,0,1.15);slide('ch'+(i+1)+'am',s,kn,[[-1.7,0],[1.7,0]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:5});put(P,txt('A',1.75),4.5,yo-5.3,z);put(P,txt('M',1.75),17,yo-5.3,z);for(const x of [9.2,12.6])dot(P,x,yo-2,.28,z)}
  {const g=G(P,11.1,yo-17.3,0),w=G(g);g.add(ring(7.1,6.5,.7,blk));w.add(cyl(6.3,1.6,btn));for(let j=0;j<40;j++){const a=j/20*PI,b=box(.5,.55,1.5,bd2);b.rotation.z=a;put(w,b,6.3*Math.cos(a),6.3*Math.sin(a),.8)}for(let j=0;j<=10;j++){const a=(-50+j*28)*PI/180;if(j%5==0){const t=txt(String(j),1.8);t.rotation.z=a-PI/2;put(w,t,4.4*Math.cos(a),4.4*Math.sin(a),1.72)}else line(w,[[4*Math.cos(a),4*Math.sin(a)],[5.2*Math.cos(a),5.2*Math.sin(a)]],.3,1.7)}put(w,cyl(1.5,.25,blk),0,0,1.6);pt('ch'+(i+1),g,{zoom:5});line(P,[[11.1,yo-9.7],[11.1,yo-8.3]],.55,z);put(P,txt('CH'+(i+1),1.75),3.4,yo-9.5,z);line(P,[[.8,yo-11.4],[5,yo-11.4]],.25,z);line(P,[[.8,yo-23.3],[5,yo-23.3]],.25,z);line(P,[[.8,yo-11.4],[.8,yo-23.3]],.25,z)}
  {const g=G(P,31.9,yo-16.6,0),w=G(g);g.add(ring(7,6.7,.3,blk));w.add(cyl(6.6,1.3,btn));w.add(rb(13,2.3,2.3,.4,k.mat('#16171a'),.3));put(w,rb(2.6,.8,.1,.3,k.mat(ink),0),-4.3,0,2.32);S1.push(s=>{const j=['AES/EBU','LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i]);w.rotation.z=[-PI/2,-.66,0,.66][j<0?2:j]});pt('in'+(i+1),g,{zoom:5});
   put(P,txt('INPUT '+(i+1),1.85),33.7,yo-2.6,z);put(P,txt('AES/EBU',1.7),33.3,yo-6.5,z);put(P,txt('LINE',1.7),22.9,yo-10.7,z);put(P,txt('MIC',1.7),22,yo-16.6,z);put(P,txt('MIC\n+48V',1.6),21.7,yo-22.4,z);for(const [x,y] of [[31.9,-8.4],[25.8,-10.9],[24.3,-16.6],[25.8,-22.2]])dot(P,x,yo+y,.32,z)}}
 const cm=new T.MeshStandardMaterial({color:new T.Color('#3a4044').convertSRGBToLinear(),transparent:true,opacity:.22,roughness:.1,metalness:.1,side:T.DoubleSide,depthWrite:false}),mk=()=>{const g=new T.Group,q=rc([[0,0],[44,0],[44,-57],[0,-57]].reverse(),3),p=plate(q,.6,cm,.1);p.traverse(o=>{if(o.isMesh)o.castShadow=false});put(g,p,0,0,3.3);for(const [w,h,x,y] of [[43,.5,22,-.6],[43,.5,22,-56.4],[.5,55.5,.4,-28.5],[.5,55.5,43.6,-28.5]]){const b=box(w,h,3.4,cm);b.castShadow=false;put(g,b,x,y,1.7)}const e=new T.Group;line(e,[...q,q[0]],.4,3.95,'#26292c');g.add(e);return g};
 const c=G(SF,-147.5,.800,10),a=mk();c.add(a);pt('audiocover',a,{zoom:6,at:[22*S,-28*S,3*S]});k.extra('audio',a,true);const o=G(SF,-103.5,.800,11.5),b=mk(),f=new T.Group;put(f,b,-44,0,0);f.rotation.y=1.9;o.add(f);pt('audiocover',f,{zoom:7});k.extra('audio',f);
 {const h=G(SF,-101.5,-28,10);h.add(rb(3,8,1.5,1,blk,.4))}}
{/* USB */
 const g=G(SF,-133.3,74,.05),c=new T.Group;c.add(plate(rc([[-9.8,-7.8],[10.8,-7.8],[8,8.5],[-9.8,8.5]],2.5),2.2,cvm,.7));put(c,txt('USB',2),-1.5,-.5,2.28);g.add(c);pt('usb',c,{zoom:6});k.extra('open',c,true);const o=new T.Group;o.add(rb(18.5,15,.2,1.5,pn,.03));put(o,plate([[-3.6,1.7],[3.6,1.7],[3.6,-.2],[2.6,-1.7],[-2.6,-1.7],[-3.6,-.2]].reverse(),.6,nik,.1),-1.5,1,.1);put(o,plate([[-3.1,1.2],[3.1,1.2],[3.1,0],[2.3,-1.2],[-2.3,-1.2],[-3.1,0]].reverse(),.1,'#000',0),-1.5,1,.72);put(o,box(4,.7,.3,dk),-1.5,1.1,.8);put(o,txt('USB',1.8),-1.5,-3.5,.25);g.add(o);pt('usb',o,{zoom:5});k.extra('open',o)}
{/* system expansion terminal */
 const g=G(R,-79,69.5,56.7),c=new T.Group;c.add(plate(rr(12.5,11.3,6,5),3,cvm,.9));put(c,plate(rr(9.8,8.8,5,5),1.3,cvm,.5),0,.3,3);put(c,rb(15,2.4,2.6,.8,cvm,.4),0,11.5,.3);g.add(c);pt('sysexp',c,{zoom:6});k.extra('open',c,true);const o=new T.Group;o.add(rb(24.5,22.5,.2,6,pn,.03));o.add(ring(9.5,8.9,.4,blk));put(o,rb(6,10.5,.8,1,nik,.1),0,0,.1);put(o,rb(4.7,9,.1,.8,'#000',0),0,0,.9);put(o,rb(1.6,6.5,.6,.2,k.mat('#26282b'),.05),0,0,.9);g.add(o);pt('sysexp',o,{zoom:5});k.extra('open',o);
 const h=G(U,48.5,-78.5,83);h.add(ring(2.9,2,.4,blk));h.add(cyl(2.05,.1,'#000'));const h2=G(U,45.4,-88.6,83);h2.add(ring(5,3.6,.4,blk));put(h2,ring(3.3,2.2,.4,nik),0,0,0);h2.add(cyl(2.2,.12,'#000'));pt('bracket',h2,{zoom:5.5,n:[0,.4,1]});pt('bracket',h,{zoom:5.5})}
{/* speaker, focal plane mark, screws */
 const s=G(R,0,0,59.66);for(const [u,y0,n] of [[34.7,29,3],[36.5,27.7,4],[38.3,29,3],[40.1,27.7,4],[41.9,29,3]])for(let i=0;i<n;i++)put(s,cyl(.68,.06,'#000',{seg:14}),-u,y0+.8+i*2.5,0);pt('speaker',s,{zoom:4.5,at:[-38.3*S,32.3*S,0]});scr(R,-38.3,44.3,59.55,2.1,bd2);
 const on=(u,y,l)=>snap([-(at(XL,y)+20),y+19,-u],[20,-19,0],[0,1,0],l),f=on(43.8,68.8,.12);f.add(ring(1.15,.87,.03,k.mat(ink)));line(f,[[0,-2.1],[0,2.1]],.3);pt('focal',f,{zoom:4.5});scr(on(42.5,74,-.1),0,0,0,2,bd2);
 const st=G(U,43.5,-107,83.2);put(st,rb(4.5,20,.5,1.8,blk,.15),0,0,0);put(st,rb(2,16,.1,.8,'#000',0),0,0,.5);pt('strapr',st,{zoom:6,n:[.8,.3,1]});scr(G(U,47.5,-102.3,83.2),0,0,0,1.9,bd2);scr(G(U,56.5,-132.5,83.2),0,0,0,2,bd2)}
{/* rosette; round housing around it; GRIP terminal */
 const h=G(R,-26.5,0,59);h.add(cyl(20.8,1.7,blk,{seg:80,top:20.3}));pt('body',h);
 const g=G(R,-26.5,0,60.7),face=(p)=>{p.add(ring(16.5,9.5,1.3,brz));put(p,cyl(9.5,.9,brz),0,0,.1);for(let i=0;i<60;i++){const a=i/30*PI,t=plate([[-.7,0],[.7,0],[0,1.3]],6.8,brz,0),q=new T.Group;t.rotation.x=PI/2;put(q,t,0,3.4,0);const o=new T.Group;put(o,q,0,13,1.25);o.rotation.z=a;p.add(o)}};face(g);for(const [x,y] of [[-12.7,.8],[7,11],[5.7,-11]]){put(g,cyl(2.6,1.9,k.mat('#8f9597',{metalness:.6,roughness:.4})),x,y,.9);const c=k.mesh(new T.CylinderGeometry(1.25*S,1.25*S,.1*S,6),flat('#000'));c.rotation.x=PI/2;put(g,c,x,y,2.86)}put(g,ring(3.7,2.9,.4,brz),0,0,.9);put(g,cyl(2.9,.15,'#000'),0,0,1);pt('rosette',g,{zoom:6.5});
 /* thumb rest, screwed on the thread when the grip is off */
 const t=G(R,-26.5,0,60.2);t.add(cyl(17.2,.8,blk,{seg:72}));put(t,cyl(18,7.2,btn,{seg:72}),0,0,.6);put(t,cyl(17.8,1.5,btn,{seg:72,top:14.5}),0,0,7.8);for(let i=0;i<90;i++){const a=i/45*PI,b=box(.7,.62,6.8,bd2);b.rotation.z=a;put(t,b,18*Math.cos(a),18*Math.sin(a),4.2)}pt('thumb',t,{zoom:7});k.extra('ros',t,true);k.extra('grip',t,true);
 const O=[[28,-21],[34,-18.5],[43,-19.5],[52,-21.5],[54.5,-27],[54,-50],[50,-55.2],[42,-56.8],[35,-53],[30,-46],[28.3,-39],[31.5,-29]],c=loft([[59,-.5],[61.2,0],[62.4,.8],[62.7,2]].map(([w,e])=>{const cx=41,cy=-37;return round(O,1).map(([u,y])=>{const l=Math.hypot(u-cx,y-cy);return [-w,cy+(y-cy)*(1-e/l),-(cx+(u-cx)*(1-e/l))]})}),blk,{crease:40});cam.add(c);pt('body',c);
 const j=F(cam,-61.3,-21.2,-33.5,[.15,0,1],[-.5,.87,0]),cp=new T.Group;put(cp,rb(11,5.5,2.6,2,cvm,.7),0,0,0);put(cp,txt('GRIP',1.5),0,0,2.68);j.add(cp);pt('gripterm',cp,{zoom:5.5,n:[0,0,1]});k.extra('open',cp,true);k.extra('grip',cp,true);const q=new T.Group;q.add(rb(10,6.5,.8,2,pn,.2));put(q,ring(3,1.9,1,nik),0,0,.7);put(q,cyl(1.9,.2,'#000'),0,0,.8);j.add(q);pt('gripterm',q,{zoom:5});k.extra('open',q)}
resolid();
/* ================= top ================= */
{const Y=82,Z=84;for(const s of [1,-1]){const o=[[15.6,30],[27.5,30],[30.5,33],[34.5,38],[36,43],[36,100],[34,105],[30.5,110],[28,114.5],[15.6,114.5]].map(([x,u])=>[s*x,-u]),b=G(U,0,0,Y-1);b.add(plate(s>0?o.reverse():o,Z-Y+1,blk,.4));pt('body',b);
  const g=G(U,0,0,Z),sl=(x,a,c,w=1.3)=>put(g,rb(w,c-a,.1,.6,'#000',.02),s*x,-(a+c)/2,.01);sl(18.3,32.5,113);for(const [x,L0] of [[20.9,[[32.5,39.5],[49.5,58],[59.5,64.5],[75,90],[101,107.5]]],[23.3,[[32.5,38],[51.5,54],[61,63],[77,88],[102.5,105.5]]],[25.7,[[34.5,37.5],[51.5,53.5],[61,63],[78,88],[102.5,105.5]]]])for(const [a,c] of L0)sl(x,a,c);for(const u of [57,109.3])scr(g,s*24,-u,-.05,2.2,bd2);
  /* three scoops at the outer edge show round lands; the holes stand 25.4 mm apart */
  const h=G(g);for(const u of [44,69.4,94.8]){const q=G(h,s*25.4,-u,0);q.add(ring(4.1,3.2,.4,nik));q.add(cyl(3.2,.12,'#000'))}pt('top14',h,{zoom:8,at:[s*25.4*S,-69.4*S,0]})}
 /* middle rail */
 {const m=G(U,0,0,Y-1);m.add(plate(round([[-10,-16.2],[10,-16.2],[14,-21],[14,-93],[-14,-93],[-14,-21]].reverse(),1),2.2,blk,.3));m.add(plate(round([[-11.7,-88],[11.7,-88],[11.7,-122],[8,-127.5],[-8,-127.5],[-11.7,-122]].reverse(),1),2,blk,.3));pt('body',m);const g=G(U,0,0,83.2);for(let i=0;i<6;i++){const x=-7.25+i*2.9;put(g,rb(1.5,20,.1,.7,'#000',.02),x,-53.2,.01);put(g,rb(1.5,24,.1,.7,'#000',.02),x,-102.5,.01)}}
 /* front accessory mount: 1/4" thread, 31.3 mm behind the lens mount */
 {const g=G(U,0,-31.5,83.1);g.add(rb(18.3,21,.7,1.8,bd2,.2));for(let i=0;i<10;i++)put(g,rb(.7,19.5,.5,.2,k.mat('#1b1c1f',{metalness:.4,roughness:.5}),.05),-7.9+i*1.76,0,.6);put(g,cyl(4.9,1.1,k.mat('#26282b',{metalness:.5,roughness:.45})),0,0,.4);put(g,ring(4,3.2,.4,nik),0,0,1.4);put(g,cyl(3.2,.12,'#000'),0,0,1.48);for(const x of [3.5,-3.5])for(const y of [7.5,-7.5]){put(g,cyl(2.2,.9,bd2),x,y,.5);scr(g,x,y,1.35,1.7,nik)}pt('accmount',g,{zoom:6})}
 /* accessory shoe with 1/4" thread, 46 mm behind it */
 {const g=G(U,0,-77.3,81.2),mm=k.mat('#1d1f22',{metalness:.55,roughness:.42});put(g,rb(24,26,.8,.8,mm,.1),0,.3,0);for(const s of [1,-1]){put(g,box(1.6,25.5,2.6,mm),s*11.2,.3,1.3);put(g,box(4.8,25.5,.9,mm),s*9.6,.3,2.5)}put(g,rb(7,2.2,1.8,.4,mm,.2),0,12,.7);put(g,ring(4.6,3.2,.5,nik),0,0,.7);put(g,cyl(3.2,.12,'#000'),0,0,.8);put(g,rb(1.8,5,.2,.8,'#000',0),0,-5.5,.7);for(const x of [3.5,-3.5])for(const y of [7.5,-7.5])scr(g,x,y,.7,1.7,nik);pt('accshoe',g,{zoom:6})}
 for(const [x,u] of [[-34.5,119.5]])scr(snap([-x,99,-u],[0,-1,0],[0,0,-1],-.05),0,0,0,2,bd2)}
/* ================= underside ================= */
{const Z=63.45,g=G(B,0,0,Z),H=G(g,0,0,0);const gv=(x,a,b)=>put(H,rb(1.5,b-a,.1,.7,'#000',.02),x,-(a+b)/2,.01);
 for(const s of [1,-1]){for(let i=0;i<5;i++){const x=s*(20+i*2.56),c=[[33.5,45.5,52,89],[33.5,41,56.5,89],[35,40.5,56.5,89],[36,41,56.5,89],[37,45,52,89]][i];gv(x,c[0],c[1]);gv(x,c[2],c[3]);if(i>2)gv(x,96.5,118.5)}}
 for(let i=0;i<9;i++){const x=-9.6+i*2.4;if(Math.abs(x)>4)gv(x,4,19),gv(x,59.5,i==0||i==8?89.5:99);else{gv(x,4,8.5);gv(x,16.3,19);gv(x,59.5,68.5);gv(x,76.5,97)}}
 /* TB-1 tripod base */
 {const m=k.mat('#1b1d20',{metalness:.5,roughness:.45}),b=G(H,0,-39.2,0);b.add(rb(22.5,38.5,.7,3.5,m,.2));pt('tb1',b,{zoom:7,at:[8*S,0,0]});const q=G(H,0,0,.7);for(const [x,u] of [[7,24.3],[-7,24.3],[7,54],[-7,54]]){scr(q,x,-u,0,2.9,nik)}for(const x of [7,-7])for(const u of [31.3,36.8,42.2,47.5])put(q,rb(4.5,3,.08,1.4,'#000',0),x,-u,0);
  const hole=(id,u,r,R0,z=5.5)=>{const h=G(q,0,-u,0);h.add(ring(R0,r,.35,nik));h.add(cyl(r,.12,'#000'));pt(id,h,{zoom:z});return h};hole('tripod14',26.5,3.1,3.7);hole('antirot38',34,2.7,4.7);hole('tripod38',48,4.6,5.6)}
 {const an=G(H);for(const u of [12.4,72.5]){const q=G(an,0,-u,0);q.add(rb(7.6,8,.2,3.6,k.mat('#26282b'),.05));put(q,rb(6.2,6.6,.1,3,'#000',0),0,0,.2)}pt('antirot',an,{zoom:6,at:[0,-42*S,0]})}
 {const lz=(x,u,r)=>{const q=G(H,x,-u,0);q.rotation.z=r;q.add(plate(round([[-5,0],[-2.7,6],[0,8.5],[2.7,6],[5,0],[2.7,-6],[0,-8.5],[-2.7,-6]],1).reverse(),.5,k.mat('#26282b',{metalness:.5,roughness:.45}),.15));put(q,ring(3.9,3.1,.3,nik),0,0,.5);put(q,cyl(3.1,.12,'#000'),0,0,.5);for(const s of [1,-1])scr(q,0,s*5.9,.5,1.6,nik);pt('reinf',q,{zoom:6.5})};lz(25.4,48.5,0);lz(-25.4,48.5,0);lz(0,102.5,PI/2)}
 for(const [x,u] of [[13.3,7.8],[-13.3,7.8],[-43.3,58.3],[40,45.2],[30,93]])scr(H,x,-u,-.05+(Math.abs(x)>29?-2.6:0),2,bd2);
 {const q=G(B,0,0,61.55);for(const x of [36.5,-16.5]){const h=G(q,x,-135,0);h.add(ring(4.5,2.7,.3,blk));put(h,ring(2.7,2.1,.35,nik),0,0,0);h.add(cyl(2.1,.12,'#000'))}pt('expfix',q,{zoom:6.5,at:[10*S,-135*S,0]});for(const [x,u] of [[44.5,127.5],[25,137.5],[-7,137.5]])scr(q,x,-u,0,2,bd2);put(q,rb(23,4.5,.1,2,bd2,.02),13.5,-131,0)}}
resolid();
/* ================= handle unit ================= */
const KIT=G(cam);k.extra('kit',KIT);const KL=F(KIT,0,0,0,[0,0,-1],[0,1,0]);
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
 {const q=UP(KIT,31.3,100.7,0);q.add(cyl(6.2,1.3,nik));const w=G(q,0,0,1.3),s=[];for(let i=0;i<72;i++){const a=i/36*PI,f=Math.pow(Math.max(0,Math.cos(4*a)),.45);s.push([(9.5+7.2*f)*Math.cos(a),(9.5+7.2*f)*Math.sin(a)])}w.add(plate(s,5,k.mat('#17181a',{metalness:.3,roughness:.5}),.8));put(w,cyl(9,1,k.mat('#17181a',{metalness:.3,roughness:.5})),0,0,4.5);put(w,ring(5,3.5,.4,nik),0,0,5.4);hexh(w,5.45);pt('hknob',q,{zoom:6,n:[.6,.8,.4]});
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
 {const g=G(KIT,0,148.5,57.2);g.add(cyl(9.5,3,bd2));const s=[];for(let i=0;i<72;i++){const a=i/36*PI,f=Math.pow(Math.max(0,Math.cos(4*a)),.45);s.push([(9.5+7.5*f)*Math.cos(a),(9.5+7.5*f)*Math.sin(a)])}put(g,plate(s,4.5,k.mat('#17181a',{metalness:.3,roughness:.5}),.8),0,0,3);put(g,ring(6.5,4.5,.8,nik),0,0,7.3);put(g,cyl(4.5,.2,bd2),0,0,7.3);hexh(g,7.55);pt('aknob',g,{zoom:6})}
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

/* ================= LCD monitor (LM-V2) ================= */
{const mb=k.mat('#0f1011',{roughness:.55,metalness:.08}),y0=45,y1=129.3,sec=y=>{const e=Math.max(0,Math.abs(y-87.15)-39.5)/2.7,r=3*(1-Math.sqrt(Math.max(0,1-Math.min(1,e)**2)));return [[88+r,64+r],[88+r,84.5-r],[90+r,86.3-r],[104,86-r],[118,81-r],[128,78.4-r],[217-r,78.4-r],[219.8-r,76],[219.8-r,66+r],[217-r,63.4+r]].map(([x,z])=>[x,y,z])};
 const b=loft([y0,y0+.8,y0+1.8,y0+3,87,y1-3,y1-1.8,y1-.8,y1].map(sec),mb,{crease:30});KIT.add(b);pt('lcd',b,{zoom:8,at:[150*S,87*S,64*S],n:[0,.05,-1]});
 const f=F(KIT,148,87,63.35,[-1,0,0],[0,1,0]);
 put(f,rb(109.5,64.5,.35,1.2,k.mat('#040506',{roughness:.12,metalness:.25}),.05),-.700,0,0);
 const sc=k.screen(96.5*S,54.3*S,1280,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C300_LCD.start(s.mod)}catch(e){q=window.C300_LCD.start(s.mod)}c.save();c.setTransform(w/640,0,0,H/360,0,0);window.C300_LCD(c,q);c.restore()});put(f,sc,.200,.300,.44);
 {const t=G(f,58,4.5,.1);t.add(plate([[-1.1,1.2],[-1.1,-1.2],[1,0]],.05,k.mat(ink),0));pt('lmark',t,{zoom:4.5})}
 for(const [id,y,n,s] of [['lfunc',29,1,'FUNC'],['lmenu',15,'','MENU'],['ljoy',0,0,''],['lcancel',-15,'','CANCEL'],['ldisp',-30,2,'DISP']]){const g=G(f,-63.3,y,-.1);if(id=='ljoy'){g.add(ring(5.5,5,.6,blk));g.add(cyl(5,.3,bd2));g.add(cyl(2.8,1.5,btn,{top:2.6}));g.add(ring(2.6,1.6,1.9,btn));for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.6,-.4],[.6,-.4],[0,.6]],.05,k.mat('#54585b'),0);t.rotation.z=a-PI/2;put(g,t,4*Math.cos(a),4*Math.sin(a),.32)}}else{g.add(rnd(g,0,0,0,3.7,n,{h:2.6}));put(f,txt(s,1.5),-63.3,y+6.2,.12)}pt(id,g,{zoom:4.8})}
 /* round housing with the VIDEO terminal; MIRROR button on its outer end */
 {const hr=(x,r,e)=>{const p=[];for(let i=0;i<=24;i++){const t=-PI/2+i/24*PI;p.push([x,87.2+r*Math.sin(t),85+r*Math.cos(t)*1.02])}p.push([x,87.2+r,77],[x,87.2-r,77]);return p};const h=loft([[188.5,12.5],[189.5,14],[200,14],[216,12.6],[217.7,12],[218.6,10.5]].map(([x,r])=>hr(x,r)),mb,{crease:28});KIT.add(h);pt('lcd',h);
  const v=F(KIT,188.4,87.2,86.5,[0,0,1],[0,1,0]);v.add(ring(10.5,8.5,.8,blk));v.add(cyl(8.5,.3,'#050506'));v.add(k.tube(7*S,7*S,6*S,4.5*S,nik));put(v,cyl(6,.6,'#08090a'),0,0,.3);for(let i=0;i<10;i++){const a=i/5*PI;put(v,rb(1,1,.3,.2,gold,0),3.8*Math.cos(a),3.8*Math.sin(a),.9)}pt('lvideo',v,{zoom:5});
  const g=F(KIT,218.5,87.2,85,[0,0,-1],[0,1,0]);g.add(ring(6.5,5.2,.8,blk));g.add(cyl(5.1,1.2,btn,{top:4.7}));put(g,ring(3.4,2.9,.1,k.mat('#26282c')),0,0,1.2);pt('lmirror',g,{zoom:5});const t=txt('MIRROR',1.5);t.rotation.z=PI/2;const tt=F(KIT,219.9,87.2,70,[0,0,-1],[0,1,0]);tt.add(t)}
 for(const y of [109,64])scr(F(KIT,219.85,y,72.5,[0,0,-1],[0,1,0]),0,0,-.1,2,bd2);
 {const g=G(KIT,104,44.95,76);g.rotation.x=PI/2;g.add(ring(4.5,3.2,.35,nik));g.add(cyl(3.2,.1,'#000'));pt('l14',g,{zoom:5.5,n:[.1,.5,1]})}
 /* UN-5 cable from the monitor through the clamp to the camera */
 {const cm=k.mat('#0d0e0f',{roughness:.6}),g=G(KIT),plug=(p)=>{put(p,cyl(7.3,9,nik,{seg:40}),0,0,.5);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.4,.6,7,k.mat('#6f7476',{metalness:.7,roughness:.5}));b.rotation.z=a;put(p,b,7.3*Math.cos(a),7.3*Math.sin(a),4.8)}put(p,cyl(6.3,10,cm,{top:5}),0,0,9.5);put(p,cyl(4.3,9,cm,{top:3}),0,0,19.5)};
  const p=F(KIT,188.4,87.2,86.5,[0,0,1],[0,1,0]);plug(p);const q=G(KIT,-49.5,62,-18.7);plug(q);tube(g,[[160,87.2,86.5],[148,86,90],[128,76,102],[90,68,108],[40,84,96],[0,110,78],[-30,124,60],[-52,127,50],[-70,120,44],[-76,96,40],[-66,72,32],[-54,63,18],[-49.5,62,8]],2.4,cm);pt('lcable',g,{zoom:10,at:[90*S,70*S,106*S],n:[.1,.2,1]});for(const [a,id] of [[p],[q]])pt('lcable',a)}}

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
{const GR=G(cam);k.extra('grip',GR);const T0=[[59.8,85,104,1,30],[59,82,106.5,-6,35],[57,77,108.3,-13,40],[53,73,109.5,-18,44.5],[48,71,110.3,-22,47.5],[43,72,110.9,-24.7,49],[40.5,76,111.2,-24.9,49],[39,79,111.3,-24.4,48.7],[35,81,111.8,-22,47],[28,81,112.3,-20.2,45],[19,81,112.8,-21.3,43.5],[10,81,113.3,-22.7,43],[0,81,113.5,-23,43],[-20,81.2,113,-23,43],[-36,81.5,112.2,-23,43],[-43,82,111.8,-20.5,42.5],[-48,85,111.3,-16,42],[-54,90,110.8,-8.5,41],[-60,95.5,109.8,-1.5,39],[-63.8,100,108,3,36]];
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
 {const cm=k.mat('#0d0e0f',{roughness:.6}),g=G(GR);tube(g,[[-72,-26,-36],[-70,-31,-39],[-66.5,-31,-41],[-64.5,-27,-39],[-63.5,-23.5,-35.5]],1.5,cm);pt('gcable',g,{zoom:5.5,at:[-69*S,-31*S,-40*S],n:[-1,-.1,-.5]});const p=F(GR,-61.5,-21.4,-33.7,[.15,0,1],[-.5,.87,0]);p.add(cyl(3.2,3.5,cm,{top:2.6}));pt('gplug',p,{zoom:5,n:[0,0,1]})}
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
{k.scene.updateMatrixWorld(true);const Wn={accmount:[.05,1,-.6],accshoe:[.05,1,-.6],top14:[.05,1,-.6],covm4:[0,1,-.6],bracket:[0,1,-.5],power:[1,1,.1],hook:[1,.7,.3],h14:[.2,1,-.5],hshoe:[.1,1,-.5],focal:[1,.5,.2],g1:[-.35,.45,-1],battrel:[-.45,.1,-1],l14:[.3,-1,.5],aattach:[-.8,.35,-.5],hfront:[-.2,.2,1],gdial:[-.4,.8,.8],lampf:[-.1,.45,1],lampr:[1,.45,-.35],grosette:[1,.25,.35],gring:[1,.45,.35],gscrew:[1,.35,-.5],gcable:[1,.1,.2],gplug:[1,.3,.3],lvideo:[.3,.2,1]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
