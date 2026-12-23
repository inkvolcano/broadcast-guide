/* Canon EOS C400: 3D model. All sizes are in mm, measured from the dimension drawings in the instruction manual (p. 285-286). Labels, colours and finish follow the maker's product photos (asia.canon and a dealer) and the part pictures on p. 12-21.
   Scale: 1 unit = 23.8 mm (S = 0.042 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the camera grip.
   Front is +z, up is +y, the side with the POWER switch is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C400_BUILD=k=>{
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
const holed=(o,h,d,m,b=.2)=>{const s=k.shape(o.map(([x,y])=>[x*S,y*S]));if(h)s.holes.push(new T.Path(h.map(([x,y])=>new T.Vector2(x*S,y*S))));return k.ext(s,d*S,m,b*S)};
/* find the surface: start point and direction in mm, up = direction of the print. Returns a group that lies on the surface. */
const RC=new T.Raycaster,solid=[];const resolid=()=>{solid.length=0;cam.children.forEach(o=>o.isMesh&&solid.push(o))};resolid();
const snap=(p,d,up=[0,1,0],lift=0)=>{k.scene.updateMatrixWorld(true);const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects(solid,false)[0];if(!h){console.log('no surface',p,d);return G(cam,...p)}
 const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,lift);return F(cam,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
const S1=[];/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring, with its number */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.3,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.3,btn,{top:r-.35}));if(o.red){const c=ring(r-.35,r-.9,.14,red);put(b,c,0,0,1.28)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.3);if(s){const t=txt(s,o.h||2.7);t.rotation.z=o.rot||0;put(b,t,0,0,1.42)}return g};


/* ================= camera body ================= */
/* front surface: distance u at (x, y). A brow above the lens and a lip below it stand forward, the shoulders lie back. */
const PB=[[45,1.2],[45.6,-.6],[51,-8],[53,-9.2],[55.5,-9.3],[62,-7],[68,-4.6],[69.5,-1.5],[70,3]],PL2=[[-64,-3],[-63.5,-7.6],[-62,-9.1],[-52,-9.1],[-49.5,-8.2],[-46.5,-.6],[-46,1.2]],
 CX=[[0,1.2],[33,1.2],[40,1.5],[46,2.2],[52,4],[57,6.6],[59,8.4],[60.5,10.5]],
 SB=[[-64,42],[-63,46],[-60,50],[-55,54],[-45,58.5],[-40,60.5],[40,60.5],[50,60],[55,57.5],[62.5,52],[67,47],[69,43],[70,40.5]],
 SG=[[-64,42],[-62.5,43],[-38,60],[44,60],[50,60],[56,57],[62,52],[66,47],[69,42.5],[70,40.5]];
const uf=(x,y)=>{const a=Math.abs(x);let c=at(CX,a);if(y>45)c+=9*Math.pow((y-45)/25,1.7);if(y<-42)c+=4.5*Math.pow((-42-y)/22,1.5);return c};
const BAY=[48.5,-28,-55.5,-11.5];
{const ys=[-64,-63.3,-62,-60,-57,-55.5,-52,-49.5,-48,-46.5,-46,-44,-42,-40,-38,-34,-28,-20,-11.5,-4,4,14,24,34,40,43,45,45.6,47,49,51,53,55.5,57,59,61,63,65,67,68.3,69.3,70],N=64;
 const RX=[48.5,-28],REAR=118,RU=y=>REAR-(y>62?(y-62)*.8:0);
 const rows=ys.map(y=>{const e=y<-63.9||y>69.9?.8:0,xb=at(SB,y)-e,xg=-at(SG,y)+e,p=[];for(let i=0;i<=N;i++){const x=xg+(xb-xg)*i/N;p.push([x,y,-(Math.min(60,uf(x,y))+e)])}
  const u1=-p[N][2],u0=-p[0][2],xr=Math.min(xb-1,50);for(const t of [.33,.66,1])p.push([xb,y,-(u1+(107-u1)*t)]);p.push([xb-(xb-xr)*.4,y,-(113.5)],[Math.max(xr,Math.min(xb-.8,48.6)),y,-(RU(y)-e)]);for(const x of RX)p.push([Math.max(xg+.5,Math.min(xb-1,x)),y,-(RU(y)-e)]);p.push([Math.max(xg+.2,-31),y,-(RU(y)-e)]);for(const t of [1,.66,.33])p.push([xg,y,-(u0+(104-u0)*t)]);return p});
 const main=loft(rows,blk,{crease:42,open:p=>(-p[2]>REAR-.1&&p[0]<48.6&&p[0]>-28.1&&p[1]<=-11.4&&p[1]>=-55.6)||(Math.hypot(p[0],p[1])<33&&-p[2]<6)});cam.add(main);pt('body',main,{zoom:14,n:[.45,.3,1]})}
/* brow above the lens and lip below it: their own pieces, with a flat front and bevelled ends */
{const pc=(P,O,I,ys)=>{const g=loft(ys.map(y=>{const o=at(O,y),i=at(I,y),u=Math.min(at(P,y),uf(0,y)-.4),d=1.1,pts=[[-o,y,-(uf(o,y)+1.5)],[-o,y,-(uf(o,y)-.6)],[-o+.5,y,-(uf(o,y)-1.2)]];for(let j=0;j<=8;j++){const x=-i+2*i*j/8;pts.push([x,y,-(u+d*(x/i)**2)])}pts.push([o-.5,y,-(uf(o,y)-1.2)],[o,y,-(uf(o,y)-.6)],[o,y,-(uf(o,y)+1.5)]);return pts}),blk,{crease:38});cam.add(g);pt('body',g)};
 pc(PB,[[45,23.6],[47,22.6],[50,21.6],[56,21.4],[70,22.4]],[[45,22.6],[48,20.6],[52,19],[56,18.6],[70,18.4]],[45,45.6,47,49,51,53,55.5,58,62,66,68.3,69.5,70]);
 pc(PL2,[[-64,17.4],[-52,19.8],[-46,21.4]],[[-64,15.4],[-52,18],[-46,20.6]],[-64,-63.5,-62,-58,-55,-52,-49.5,-48,-46.5,-46])}
/* raised frame around the mount: step line that follows the face */
{const q=round([[45,33],[42.5,39],[36,42.5],[25,46.5],[23.5,46.8],[-23.5,46.8],[-25,46.5],[-36,42.5],[-42.5,39],[-45,33],[-46,0],[-45,-28],[-42.5,-37],[-38,-42],[-31,-45.5],[-21,-48],[21,-48],[31,-45.5],[38,-42],[42.5,-37],[45,-28],[46,0]],2).filter(([x,y])=>!(Math.abs(x)<24&&Math.abs(y)>44)),seg=[q.filter(([x])=>x>0).sort((a,b)=>a[1]-b[1]),q.filter(([x])=>x<0).sort((a,b)=>a[1]-b[1])];
 for(const s of seg){const o=loft(s.map(([x,y])=>{const f=Math.sign(x);return [[x-f*.2,y,-uf(x,y)-.3],[x-f*.2,y,-uf(x,y)+.9],[x+f*.6,y,-uf(x,y)+1.15],[x+f*2.4,y,-uf(x,y)+1],[x+f*3.6,y,-uf(x,y)-.3]]}),blk,{crease:50});cam.add(o);pt('body',o)}}

/* block with the terminals: its rear face is turned 16.5 degrees towards the grip side */
const TA=Math.atan(.297),tu=w=>109.3+(66-w)*.297;
const TB=[[27,64],[61,64],[62.5,66.5],[66.5,74.5],[67,76],[67,tu(66)-1.5],[65.8,tu(65.8)],[33,tu(33)],[27,tu(33)]];
{const o=holed(TB.map(([w,u])=>[-w,-u]),null,132.9,blk,.5),g=G(cam,0,69,0);g.rotation.x=-PI/2;/* local y becomes -z */const h=new T.Group;h.rotation.z=0;o.scale.y=-1;o.material=o.material.clone();o.material.side=T.DoubleSide;h.add(o);put(g,h,0,0,-132.9);cam.updateMatrixWorld(true);
 /* as plain geometry in camera space, so that surface finding works */
 const rows=[-63.9,-63.3,68.3,68.9].map((y,i)=>{const e=i==0||i==3?.6:0,cw=46,cu=88;return TB.map(([w,u])=>[-(w+Math.sign(cw-w)*e),y,-(u+Math.sign(cu-u)*e)])});cam.remove(g);const b=loft(rows,blk,{crease:30});cam.add(b);pt('body',b)}
/* rear face of the terminals: local x = along the face towards the grip side, z = out of the face. tx(w) gives x for a distance w from the axis. */
const TF=F(cam,-49.5,0,-tu(49.5),[-Math.cos(TA),0,Math.sin(TA)],[0,1,0]),tx=w=>(w-49.5)/Math.cos(TA);
resolid();

/* ================= lens mount ================= */
{const m=G(cam);lathe(m,[[4,38.6],[.9,38.5],[.7,38.2],[.7,36],[.9,35.7],[1.3,34.8],[.9,34.6],[.9,33.9]],bd2);
 const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.5,34.5],[.2,34.5],[0,34.2],[0,27.3],[.3,27],[2,27]],sil);pt('mount',sr,{zoom:9,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.5,27],[1.5,25.8],[3,25.7],[9,25.2],[9.5,24.3],[19.5,24.3]],dk);
 for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3+.5,g=G(m);for(let j=-6;j<=6;j++){const q=a+j*.045;const b=box(1.8,1.3,1.1,sil);b.rotation.z=q;put(g,b,26.2*Math.cos(q),26.2*Math.sin(q),-2.4)}}
 for(const [x,y] of [[18.7,23.3],[-18.7,23.3],[25.2,-16],[-25.2,-16],[0,-30]])scr(m,x,y,-.05,1.9,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,rb(1.5,3.6,.25,.7,red,0),0,30,0);pt('index',ix,{zoom:5.5});
 const pin=G(m,29.9,0,0);pin.add(ring(1.9,1.2,.12,dk));pin.add(cyl(1.15,1.1,sil,{top:.8}));pt('lockpin',pin,{zoom:5.5});
 for(const x of [1,-1])for(const y of [1,-1]){const g=G(m,x*30.1,y*24.7,-3);g.rotation.z=Math.atan2(y*24.7,x*30.1);g.add(put(new T.Group,rb(13,10.5,2.6,3.4,blk,.5),-1,0,0));g.add(ring(2.7,1.4,3,bd2));const h=k.mesh(new T.CylinderGeometry(1.5*S,1.5*S,.2*S,6),dk);h.rotation.x=PI/2;put(g,h,0,0,2.62)}
 const c=G(m);for(const [x,y] of [[-12.6,-18.8],[-10.3,-20.2],[-8.2,-21.1],[-5.7,-21.9],[-2.3,-22.5],[0,-22.7],[2.3,-22.5],[4.5,-22.2],[6.7,-21.6],[8.8,-20.9],[10.9,-19.9],[12.8,-18.7]])put(c,cyl(.7,1.2,gold,{top:.5}),x,y,-5.5);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-128+i*76/20)*PI/180;a.push([24.3*Math.cos(t),24.3*Math.sin(t)]);b.unshift([20.3*Math.cos(t),20.3*Math.sin(t)])}put(c,plate([...a,...b],4,dk,.1),0,0,-9.6)}pt('contacts',c,{zoom:6,at:[0,-21*S,-4*S],n:[0,.1,1]});
 /* body cap */
 {const cp=G(m,0,0,.2),cb=new T.Group;cb.add(cyl(35.5,5.5,k.mat('#17181a',{roughness:.7}),{top:34.5,seg:80}));put(cb,ring(30,29,.5,bd2),0,0,5.5);for(let i=0;i<72;i++){const a=i/36*PI,b=box(1,1.2,4.5,blk);b.rotation.z=a;put(cb,b,35.3*Math.cos(a),35.3*Math.sin(a),2.5)}cp.add(cb);pt('bodycap',cb,{zoom:9});k.extra('cap',cp)}
 /* light trap and sensor. The sensor lies in the focal plane, 20 mm behind the mount. */
 put(m,rb(50,50,.5,2,dk,0),0,0,-20.6);const tr=G(m,0,0,-19.5);tr.add(frame(44,32,1.5,2.8,1,dk));
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18}),sn=box(36,24,.3,sm);sn.material=sm;put(m,sn,0,0,-20+.15);pt('sensor',sn,{zoom:7,n:[0,0,1]});
 const gl=k.mesh(new T.PlaneGeometry(39*S,27*S),new T.MeshStandardMaterial({color:0x061018,transparent:true,opacity:.35,roughness:.05,metalness:.3}));gl.castShadow=false;put(m,gl,0,0,-19.2)}
/* lens release */
{const g=G(cam,0,0,-1.3),mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])];g.add(plate(mir([[34,10.8],[37,10.3],[45.5,9.3],[48.8,7.8],[50.6,5.5],[51,2.5]]),2.6,blk,.7));const b=G(g,0,0,1.3);b.add(plate(mir([[35,7.3],[44.5,5.9],[46.3,4.8],[47,2.5]]),2.7,btn,.7));pt('release',g,{zoom:6,at:[43*S,0,2*S],n:[.5,.1,1]})}
/* front: assignable buttons 12 and 13, microphone, tally lamp, LENS terminal */
{for(const [x,n,id] of [[-28.2,12,'b12'],[28.2,13,'b13']]){const g=snap([x,-55.8,40],[0,0,-1],[0,1,0],-1.5),q=G(g);q.add(cyl(7.4,3.4,blk,{top:6.9}));q.add(rnd(q,0,0,3.2,4.9,n,{red:n==12,h:3}));pt(id,q,{zoom:5})}
 {const a=snap([40.5,-46.5,40],[0,0,-1],[0,1,0],.15);a.add(txt('AF LOCK',2.1))}
 const m=G(cam);for(const [x,y] of [[42.3,41.6],[43.4,40.3],[44.1,38.7]]){const d=snap([x,y,40],[0,0,-1],[0,1,0],.05),q=cyl(.55,.08,'#000');d.add(q);m.attach(d)}pt('mic',m,{zoom:4.5,n:[.2,.1,1],at:[43.3*S,40.2*S,-1.5*S]});
 const e=snap([45.6,52.2,40],[0,0,-1],[0,1,0],.1);e.add(rb(7.5,7.5,.2,.8,k.mat('#a80805',{roughness:.45}),.05));put(e,txt('C',4.8),0,0,.24);const e2=snap([34.5,54.2,40],[0,0,-1],[0,1,0],.12);e2.add(txt('EOS',3));
 /* lamp: an oblique strip on the shoulder of the grip side */
 const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),sg=G(cam),q=[[-47.8,65.2],[-46.5,63.9],[-45,62.2],[-43.7,60.7]].map(([x,y])=>{const d=snap([x,y,60],[.05,-.05,-1],[0,1,0]);return [d.position.x/S,d.position.y/S,d.position.z/S]});
 {const l=loft(q.map((p,i)=>{const h=i%3?2:1.4;return [[p[0]-h,p[1]-h*.8,p[2]-.6],[p[0]-h*.7,p[1]-h*.6,p[2]+.4],[p[0]+h*.7,p[1]+h*.6,p[2]+.4],[p[0]+h,p[1]+h*.8,p[2]-.6]]}),blk,{crease:60});l.material=lm;l.userData.ink=1;sg.add(l)}pt('lampf',sg,{zoom:5,n:[-.4,.5,1],at:[q[1][0]*S,q[1][1]*S,q[1][2]*S]});
 S1.push(s=>lm.color.set((s.tls=='Tally In (PGM)'?s.tally=='PGM':s.rec||(/Tally/.test(s.tls)&&s.tally=='PGM'))&&s.pw!==false&&s.tlf!=='Off'?'#ff3b30':'#6b7073'));
 /* LENS terminal: housing, cap and what is behind it */
 const X=-53,Y=-51,cvm=k.mat('#131416',{roughness:.7}),hs=loft([[22.8,1.5],[22,.4],[18,0],[2,0],[.3,.3],[0,1]].map(([u,e])=>{const p=[];for(let i=0;i<=24;i++){const t=-PI*.62+i/24*PI*1.12;p.push([X+(13.6-e)*Math.cos(t),Y+(13.6-e)*Math.sin(t)])}const o=[...p,[X-7,-37.2-e],[-65,-38-e],[-67.3+e,-41],[-67.3+e,-61],[-65,-63.8+e],[-58,-63.9+e]];return o.map(([x,y])=>[x,y,-u])}),blk,{crease:34});cam.add(hs);pt('lens',hs,{zoom:6.5,at:[X*S,Y*S,0],n:[-.35,.1,1]});
 const cap=G(cam,X,Y,0);cap.add(cyl(13.2,3.5,cvm,{seg:64}));put(cap,cyl(13.1,3.3,cvm,{top:11.6,seg:64}),0,0,3.5);put(cap,ring(7.5,7.2,.05,bd2),0,0,6.85);pt('lens',cap,{zoom:6.5});k.extra('open',cap,true);
 const o=G(cam,X,Y,0);o.add(ring(13,9.2,2.5,blk));put(o,ring(9.6,8.2,3.5,nik),0,0,0);put(o,cyl(8.2,.5,'#050506'),0,0,.3);{const p=[[0,0]];for(let i=0;i<3;i++)p.push([2.1*Math.cos(i*2.094+.5),2.1*Math.sin(i*2.094+.5)]);for(let i=0;i<8;i++)p.push([5.1*Math.cos(i*PI/4+.39),5.1*Math.sin(i*PI/4+.39)]);for(const [x,y] of p)put(o,cyl(.6,.6,gold),x,y,.8)}pt('lens',o,{zoom:6});k.extra('open',o);
 const t=snap([-55.5,-33.5,60],[0,0,-1],[0,1,0],.15);t.add(txt('LENS',2));
 const s=G(R,-12.3,-50,67.4);scr(s,0,0,0,1.9,bd2);const ar=G(R,-3,-50.5,67.45),w=k.mat(ink);line(ar,[[-1.3,0],[.6,0]],.5);ar.add(plate([[.3,1],[1.7,0],[.3,-1]],.03,w,0))}
resolid();

/* ================= side with the POWER switch ================= */
const XU=[[48.7,60.6],[49.5,63.6],[50.8,65.2],[53,65.5],[76,65.6],[90,64.9],[104,63.3],[111,61.8],[114.5,60],[117,57],[118.4,53]],xs=u=>at(XU,u);
/* raised rear part with the sound controls and the card compartment */
{const P=[[-37.5,2.5],[-35.5,1],[-33,0],[-6.5,0],[43,0],[46.5,.2],[48.5,1.2],[50.5,3.6],[53,7.5],[55,11]],us=[48.7,49.5,50.8,53,60,68,76,79.5,86,92,98,104,109,112,114.5,117,118.4];
 const rows=us.map(u=>[[46,-37.5,-u],...P.map(([y,e])=>[Math.max(47,xs(u)-e),y,-u]),[46,55,-u]]);const o=loft(rows,blk,{crease:36,open:p=>-p[2]>=79.4&&-p[2]<=114.6&&p[1]<=43.1&&p[1]>=-6.6&&p[0]>52});cam.add(o);pt('body',o);
 /* lower bar with REC and the control dial */
 const XL=[[19,57],[20.5,62],[23,65],[25.8,66],[26,62.5],[41.4,62.5],[41.7,66],[63,66],[66,64.5],[70,60.6],[98,60.6],[101,61.8],[104,62.3],[112,61.4],[118.3,60.5]];
 const Q=[[-59.3,11],[-58.6,7],[-56.5,3],[-54.5,.8],[-52.5,0],[-41,0],[-39.5,.7],[-38.4,2.6],[-38,5]],b=loft(XL.map(([u,x])=>[[47,-59.3,-u],...Q.map(([y,e])=>[Math.max(47.5,x-e),y-(u>104?0:0),-u]),[47,-38,-u]]),blk,{crease:36});cam.add(b);pt('body',b)}
resolid();
const LS=(u,y,l=0)=>snap([95,y,-u],[-1,0,0],[0,1,0],l),lp=(s,u,y,h=1.9,l=.12)=>{const g=LS(u,y,l);g.add(txt(s,h));return g};
/* plate on the side, given as (u, y) list */
const LP=(q,d,m,x,b=.2)=>{const g=G(L,0,0,x);g.add(plate(q,d,m,b));return g};
{/* ND FILTER */
 const f=G(L,13.9,13,60.2);f.add(rb(18.5,31,2.3,4.5,blk,.8));put(f,rb(12.6,25,.3,3.2,bd2,.05),-.3,0,2.3);for(const [y,s,id] of [[7.5,'+','ndp'],[-7.5,'−','ndm']]){const b=G(f,.5,y,2.5);b.add(ring(4.1,3.7,.4,blk));b.add(cyl(3.6,1.3,btn,{top:3.3}));line(b,[[-1.3,0],[1.3,0]],.45,1.36);if(s=='+')line(b,[[0,-1.3],[0,1.3]],.45,1.36);pt(id,b,{zoom:5})}put(f,rb(8,1.7,.7,.8,blk,.2),.5,0,2.5);lp('ND\nFILTER',14.5,33.2,1.8);
 for(const y of [38.5,-9.5])scr(LS(14.8,y),0,0,-.1,2.1,bd2);
 /* buttons 1 to 7 on a stepped panel */
 LP(rr(14.8,34.7,4.5).map(([x,y])=>[x+35,y+13.3]),.5,blk,60.4);LP([[49.8,41.5],[42,41.5],[38.5,40.5],[36,37.5],[35.3,34],[35.3,-4],[36.5,-8],[39.5,-11],[43,-12],[49.8,-10]],.7,blk,60.9);
 for(const [u,y,n,s] of [[29.2,38.4,1,'MAGN.'],[29.2,21.4,2,'PEAKING'],[29.2,4.6,3,'WFM'],[29.2,-12.4,4,'S&F'],[43.2,29.8,5,'ISO/GAIN'],[43.2,13,6,'SHUTTER'],[43.2,-4,7,'S&F FPS']]){const x=u<40?60.9:61.6,g=G(L,u,y,x);g.add(rnd(g,0,0,0,3.9,n));pt('b'+n,g,{zoom:5});put(L,txt(s,1.8),u-(n==2?.8:0),y+(n==4?6.9:7.2),x+.1)}
 for(const y of [29.9,-4])put(L,cyl(.7,.3,blk),36.2,y,61.5);
 /* sound controls */
 const A=65.6,dg=LP(rr(12.7,27,1.5).map(([x,y])=>[x+63.8,y+21]),.12,bd2,A,.02);
 [['ch1',37.9,0],['ch2',3,1]].forEach(([id,y,i])=>{const g=G(L,65,y,A-.6),w=G(g);g.add(ring(7.4,6.8,.8,dk));w.add(cyl(6.6,1.5,btn));for(let j=0;j<44;j++){const a=j/22*PI,b=box(.5,.55,1.5,bd2);b.rotation.z=a;put(w,b,6.6*Math.cos(a),6.6*Math.sin(a),.75)}for(let j=0;j<=10;j++){const a=(-50+j*28)*PI/180;if(j%5==0){const t=txt(String(j),1.9);t.rotation.z=a-PI/2;put(w,t,4.6*Math.cos(a),4.6*Math.sin(a),1.62)}else line(w,[[4.2*Math.cos(a),4.2*Math.sin(a)],[5.4*Math.cos(a),5.4*Math.sin(a)]],.3,1.6)}put(w,cyl(1.5,.25,blk),0,0,1.5);pt(id,g,{zoom:5});line(L,[[65,y+7.9],[65,y+9]],.5,A+.18);put(L,txt(i?'CH2':'CH1',1.7),57.5,i?-3.9:44.8,A+.18)});
 [['ch1am',26,0],['ch2am',14.8,1]].forEach(([id,y,i])=>{const s=G(L,64,y,A);s.add(rb(9.3,4.9,.2,2.4,dk,.03));const kn=G(s);put(kn,rb(5.2,3.9,1,1.7,btn,.25),0,0,.1);put(kn,box(.7,3,.1,k.mat(ink)),0,0,1.15);slide(id,s,kn,[[-1.8,0],[1.8,0]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:5});put(L,txt('A',1.6),59.5,y+3.7,A+.18);put(L,txt('M',1.6),68.5,y+3.7,A+.18);for(const q of [62.8,65.2])dot(L,q,y+3.7,.28,A+.18)});
 /* its clear cover: closed over the controls, or swung open to the front */
 {const cm=new T.MeshStandardMaterial({color:new T.Color('#2a2e31').convertSRGBToLinear(),transparent:true,opacity:.2,roughness:.08,metalness:.1,side:T.DoubleSide,depthWrite:false}),mk=()=>{const g=new T.Group,o=[[0,47.8],[11,47.8],[12,49.8],[25,49.8],[25.3,48],[25.3,-6],[0,-6],[0,3.8],[5.3,3.8],[5.3,37],[0,37]].reverse(),p=plate(o,.5,cm,.1);p.traverse(q=>{if(q.isMesh)q.castShadow=false});put(g,p,0,0,2.2);const e=new T.Group;line(e,[...o.slice().reverse(),o.at(-1)],.35,2.8,'#26292c');g.add(e);return g};
  const c=G(L,51.2,0,A),a=mk();c.add(a);pt('audiocover',a,{zoom:6,at:[13*S,21*S,2*S]});k.extra('audio',a,true);const o=G(L,51.2,0,A+2),b=mk();b.rotation.y=-1.9;o.add(b);pt('audiocover',b,{zoom:7,n:[.4,.1,1],at:[8*S,21*S,0]});k.extra('audio',b)}
 /* card compartment */
 const door=()=>{const g=new T.Group,us=[80,84,90,96,102,107,110.5,112.7,113.9],ys=[-6.3,-5.3,42,43];g.add(loft(us.map((u,i)=>{const e=i==0||i==us.length-1?.7:0;return [[xs(u)-2.4,-6.2],[xs(u)-.5-e,-6.2],[xs(u)+.1-e,-5.4],[xs(u)+.1-e,42],[xs(u)-.5-e,42.8],[xs(u)-2.4,42.8]].map(([x,y])=>[x,y,-u])}),k.mat('#0d0e0f',{roughness:.55}),{crease:30}));
  const on=(u,y,l=.16)=>{const a=(xs(u+1.5)-xs(u-1.5))/3,h=F(g,xs(u)+l,y,-u,[a,0,-1],[0,1,0]);return h};on(96.5,24.8).add(txt('EOS C400',2.8));const cb=on(101.7,16);cb.add(rb(7.7,8,.12,.8,k.mat('#a80805',{roughness:.45}),.03));put(cb,txt('C',5),0,0,.18);const wn=on(97.2,6.2,.02);wn.add(frame(18,6.6,.25,.6,1.5,blk));wn.add(rb(17,5.6,.12,1.2,k.mat('#030404',{roughness:.12,metalness:.3}),.02));return g};
 const c=G(cam),d1=door();c.add(d1);pt('carddoor',d1,{zoom:7,at:[63*S,18*S,-97*S],n:[1,0,-.05]});k.extra('cards',d1,true);
 const o=G(cam,65,0,-79.5),t=G(o),d2=door();put(t,d2,-65,0,79.5);t.rotation.y=-1.85;pt('carddoor',d2);k.extra('cards',o);
 const X=61,bx=(w,h,d,x,y,u,m=dk)=>put(cam,box(w,h,d,m),x,y,-u);for(const y of [43.2,-6.7])cam.add(loft([79.5,85,92,98,104,109,112,114].map(u=>[[56,y-.25],[xs(u)-.4,y-.25],[xs(u)-.4,y+.25],[56,y+.25]].map(([x,q])=>[x,q,-u])),dk));bx(5,50,.5,61.5,18.3,79.3);
 {const P=G(L,0,0,60.65);k.extra('cards',P);P.add(plate([[79.5,43],[110.5,43],[110.5,-6.5],[79.5,-6.5]].reverse(),.25,pn,.02));const sl=(id,u,y,w,h,n)=>{const g=G(P,u,y,.3);g.add(rb(w,h,.8,.7,k.mat('#1d1e21'),.2));put(g,rb(w*.52,h-3,.1,.3,'#000',0),0,0,.8);if(n)for(const q of [-9,0,9])for(let i=0;i<7;i++)put(g,box(w*.3,.35,.08,gold),0,q-2.1+i*.7,.9);pt(id,g,{zoom:5.5});return g};
  sl('slotcf',94.4,14.8,5.4,30,1);sl('slotsd',102.4,17.5,4.6,30);const r=G(P,95.2,34.4,.3);r.add(rb(5,5,.2,.8,dk,.03));put(r,rb(4.3,4.3,.9,.6,btn,.25),0,0,.1);pt('cfrel',r,{zoom:5});put(P,txt('CFexpress',1.5),95,40.2,.35);put(P,txt('SD',1.5),102.6,39.5,.35);line(P,[[101,34.5],[104,34.5],[104,36.8],[102.3,37.6],[101,37.6],[101,34.5]],.28,.35)}
 /* SELECT dial and SET */
 {const s=G(L,55.7,-21.5,61);s.add(cyl(14.6,2.6,blk,{top:14,seg:64}));put(s,box(5,8,4.5,blk),12,-9,1.2);const d=G(s,0,0,2.2);d.add(k.tube(13*S,12.2*S,8.7*S,5.8*S,btn));for(let i=0;i<34;i++){const a=i/17*PI,b=box(.9,1.3,4.8,blk);b.rotation.z=a;put(d,b,12.9*Math.cos(a),12.9*Math.sin(a),2.9);const c=box(2.6,.9,.6,blk);c.rotation.z=a;put(d,c,11.3*Math.cos(a),11.3*Math.sin(a),5.9)}S1.push(v=>d.rotation.z=-(v.sd||0)*.2);pt('seldial',d,{zoom:5.5});const c=G(s,0,0,2.2);c.add(cyl(8.6,2.6,bd2));c.add(ring(8.5,7,3.6,blk));c.add(cyl(6,4,btn,{top:5.4}));pt('setb',c,{zoom:5});const g=LS(78,-31.4,.12);g.add(txt('SELECT/SET',1.9))}
 /* 8, light button, card lamps */
 {const g=LS(79.8,-22.5,-.1);g.add(rnd(g,0,0,0,3.9,8));pt('b8',g,{zoom:5});lp('AUDIO\nSTATUS',79.8,-13.8,1.75);
  const i=LS(96.7,-22.5,-.1),q=G(i);q.add(ring(5.4,4.3,.9,blk));q.add(cyl(4.2,1.1,btn,{top:3.8}));{const w=G(q,0,0,1.16);w.add(ring(.95,.7,.03,k.mat(ink)));line(w,[[-.35,-1.25],[.35,-1.25]],.25,.02);for(let j=0;j<5;j++){const a=j*PI/4;line(w,[[1.3*Math.cos(a),1.3*Math.sin(a)],[1.9*Math.cos(a),1.9*Math.sin(a)]],.25,.02)}}pt('illum',i,{zoom:5});
  const lm=[],A2=G(L);for(const [u,s,n] of [[91,'CFexpress'],[101.5,'SD']]){const l=LS(u,-12.3,.02),m=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),r=rb(4,2,.2,.95,m,.03);r.traverse(q=>q.userData.ink=1);l.add(r);lm.push(m);A2.attach(l);lp(s,u-(n?0:.3),-9.5,1.65)}
  pt('access',A2,{zoom:5,at:[96*S,-12.3*S,65*S]});S1.push(s=>{const r=!!s.rec&&s.led!==false,c=s.slot||'CFexpress';lm.forEach((m,j)=>m.color.set(s.pw!==false&&r&&(j?c=='SD':c!='SD')?'#ff3b30':'#6b7073'))})}
 /* control dial, REC, 9, 10 */
 {const g=G(cam,57.3,-46.7,-33.6);const w=new T.Group,c=k.mesh(new T.CylinderGeometry(8.5*S,8.5*S,14.5*S,48),btn);w.add(c);for(let i=0;i<44;i++){const a=i/22*PI,b=box(.8,14.3,.6,blk);b.rotation.y=-a+PI/2;put(w,b,8.5*Math.cos(a),0,8.5*Math.sin(a))}g.add(w);S1.push(s=>w.rotation.y=(s.cd||0)*.18);pt('cdial',g,{zoom:5.5,n:[1,.05,0],at:[7*S,0,0]});for(const u of [26,41.5])put(cam,box(4,16,.4,blk),63.5,-46.5,-u);put(cam,box(3,.5,15.5,blk),63.5,-38.4,-33.7);put(cam,box(3,1.2,15.5,blk),63.5,-54.5,-33.7);
  const r=G(L,55,-47,66),q=G(r);q.add(ring(6.7,5.5,.5,blk));q.add(cyl(5.4,1.5,red,{top:5}));put(q,txt('REC',1.9),0,0,1.56);pt('rec',r,{zoom:5});
  for(const [u,n] of [[76.7,9],[90.8,10]]){const b=G(L,u,-48.3,60.6);b.add(rnd(b,0,0,0,3.2,n,{h:2.5}));pt('b'+n,b,{zoom:5})}put(L,rb(1.9,6.5,.9,.9,blk,.3),83.7,-48.3,60.6);const z=60.72;put(L,txt('WB',1.6),76.7,-42.5,z);
  {const w=k.mat(ink),p=G(L,75.3,-53.8,z);p.add(plate([[-.8,.9],[.8,0],[-.8,-.9]].reverse(),.03,w,0));line(p,[[1.3,-.8],[2,.9]],.22,.03);for(const q of [2.9,3.8])line(p,[[q,-.7],[q,.7]],.4,.03);put(L,txt('INDEX/',1.5),89.8,-53.9,z);put(L,box(1.6,1.5,.03,w),94.6,-53.9,z);
   const i=G(L,90.8,-42.5,z);i.add(plate([[-2,.6],[-.6,.6],[-.6,1.4],[.8,1.4],[.8,0],[-2,0]],.03,w,0));for(const s of [1,-1])i.add(plate([[s*2-.9,-1],[s*2+.9,-1],[s*2,.2]],.03,w,0))}}
}
/* ---- sloped shoulder ---- */
{const sh=(u,y,l=0)=>snap([90,y,-u],[-1,0,0],[0,1,0],l),nd=(u,x,l=0)=>snap([x,95,-u],[0,-1,0],[0,0,-1],l);
 {const g=sh(35,58.2,-.2);g.add(rb(11,6.2,.8,3,blk,.2));put(g,rb(9,4.3,1.6,2.1,k.mat('#3a3d40',{roughness:.5}),.4),0,0,.2);pt('media',g,{zoom:5});sh(33.5,62.6,.12).add(txt('MEDIA',1.85))}
 /* tape measure hook and focal plane mark */
 {const h=F(cam,52.5,59.5,-20,[0,0,-1],[-.63,.77,0]);h.add(cyl(3.2,8,btn));put(h,cyl(5,2.8,btn,{top:4.7}),0,0,6);put(h,cyl(2.3,.3,bd2),0,0,8.7);pt('hook',h,{zoom:5.5,at:[0,0,8*S]});const f=sh(18,53.3,.12);f.add(ring(1.4,1.15,.03,k.mat(ink)));line(f,[[0,-2.5],[0,2.5]],.28);pt('focal',f,{zoom:4.5})}
 /* POWER */
 {const g=F(cam,53.8,58.5,-60.5,[0,0,-1],[-.67,.74,0]);put(g,cyl(10.5,4,blk,{top:9.9,seg:64}),0,0,-3);const w=G(g,0,0,1);w.add(cyl(8.7,1.6,btn,{top:8.3,seg:64}));put(w,ring(8.3,7.2,.3,bd2),0,0,1.5);const kn=plate([[-7.7,1.7],[-6,2.3],[7,2.3],[8.7,1],[8.7,-1],[7,-2.3],[-6,-2.3],[-7.7,-1.7]].reverse(),4.3,btn,.8);put(w,kn,0,0,1.2);for(let i=0;i<5;i++)put(w,box(.4,4.4,.3,blk),-5+i*1.1,0,5.5);put(w,box(3,.7,.1,k.mat(ink)),-6.8,0,5.7);S1.push(s=>w.rotation.z=s.pw===false?.95:s.lock?-1.05:-.1);pt('power',g,{zoom:5.5});
  const q=(u,y,l=.12)=>sh(u,y,l);{const b=q(78.3,58.8);b.add(rb(11.5,3,.05,.5,k.mat(ink),0));put(b,txt('POWER',1.7,{color:'#141517'}),0,0,.09)}q(43.5,60.5).add(txt('CAMERA',1.65));q(51.5,49.9).add(txt('OFF',1.45));const l=q(49.8,65.6);l.add(rb(2.2,1.7,.05,.2,k.mat(ink),0));line(l,[[-.7,.8],[-.7,1.9],[.7,1.9],[.7,.8]],.3);for(const [u,y] of [[51.3,63.8],[49.5,59],[52.3,53]])dot(q(u,y),0,0,.4)}
 /* strap mount, power lamp, air intake */
 {const m=G(cam,52,64.5,-91.5),q=k.mat('#17191b',{metalness:.3,roughness:.45}),f=F(m,0,0,0,[0,0,-1],[0,.45,1]);put(f,plate([[-10,-4.5],[-8,4],[8,4],[10,-4.5]].reverse(),1.4,blk,.3),0,0,-1.5);const fr=frame(16.5,7.5,2.6,1.9,1.6,q);put(f,fr,0,1.3,0);pt('strapl',m,{zoom:5.5,n:[1,.8,0]});
  const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),l=sh(110,63.8,-.2),r=rb(8.5,2.6,.6,1.2,lm,.15);r.traverse(o=>o.userData.ink=1);l.add(rb(9.8,3.8,.4,1.8,blk,.1));l.add(r);pt('lampr',l,{zoom:5});S1.push(s=>lm.color.set((s.pw===false||s.tlr==="Off"?"#6b7073":(s.tls=="Tally In (PGM)"?s.tally=="PGM":s.rec||(/Tally/.test(s.tls)&&s.tally=="PGM"))?"#ff3b30":"#2fd05a")));
  const a=sh(95.6,52.2,-.15),bk=flat('#010101');bk.userData={};a.add(rb(17.5,13.5,.7,1.5,blk,.2));{const h=rb(15.5,11.8,.1,.8,bk,0);h.userData.ink=1;put(a,h,0,0,.7)};for(const y of [-2.9,2.9])put(a,box(15.8,.9,.9,blk),0,y,.6);put(a,box(1.5,11.8,.9,blk),1,0,.4);pt('intake',a,{zoom:5.5});sh(95.5,59.8,.12).add(txt('AIR INTAKE',1.65))}}
resolid();

/* ================= rear ================= */
const cv=k.mat('#08090a',{roughness:.6}),cvm=k.mat('#17181a',{roughness:.72});
{/* control buttons 11, joystick, CANCEL, MENU on a strip */
 const p=G(E,0,0,117.9);p.add(plate([[-49.5,-8],[-48,-9.8],[-32,-9.8],[-31.7,-9],[-31.7,57],[-33,57.9],[-41,57.9],[-45.5,55.5],[-48.5,51],[-49.5,46]],.7,blk,.25));const Z=118.9;
 const top=(y,f)=>{const g=G(E,-40.5,y,Z-.2);f(g);return g};
 pt('b11',top(45.6,g=>g.add(rnd(g,0,0,0,4,11))),{zoom:5});put(E,txt('FUNC',1.9),-40.5,53,Z);
 pt('joy',top(29.7,g=>{g.add(ring(7.3,6.7,.7,blk));g.add(cyl(6.7,.4,bd2));const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.8,-.5],[.8,-.5],[0,.8]],.05,m,0);t.rotation.z=a-PI/2;put(g,t,5.3*Math.cos(a),5.3*Math.sin(a),.45)}g.add(cyl(4,1.6,btn,{top:3.7}));g.add(ring(3.7,2.3,2.2,btn));put(g,cyl(2.3,.1,'#1d1f22'),0,0,1.7);put(g,cyl(.6,.1,k.mat('#8b9092')),0,0,1.82)}),{zoom:5});
 pt('cancel',top(12.2,g=>g.add(rnd(g,0,0,0,4,''))),{zoom:5});put(E,txt('CANCEL',1.8),-40.5,19.5,Z);pt('menu',top(-2.5,g=>g.add(rnd(g,0,0,0,4,''))),{zoom:5});put(E,txt('MENU',1.8),-40.5,4.8,Z);
 /* switch of the card compartment cover, on the rounded corner */
 const d=F(cam,54.5,-17.2,-116.4,[-1,0,-.62],[0,1,0]);d.add(rb(8.8,11.7,.5,1.3,bd2,.1));const kn=G(d,0,1.5,.4);kn.add(rb(7.6,8,.7,1,btn,.2));put(kn,box(7,1.2,.9,blk),0,-1.2,.5);{const t=plate([[-1,.7],[1,.7],[0,-.9]].reverse(),.05,k.mat(ink),0);put(kn,t,0,1.8,.72)}pt('doorsw',d,{zoom:5})}
/* mounting plate with four M4 holes, speaker */
{const g=G(E,0,24,117.9);g.add(rb(62,70,.8,2,blk,.3));const P=G(g,0,0,.8);for(const s of [1,-1])put(P,rb(15,67,2.6,1,k.mat('#0a0b0c',{roughness:.55}),.3),s*22.4,0,0);put(P,rb(29,67,1,.5,bd2,.1),0,0,0);
 const grv=(x,a,b)=>put(g,rb(1.5,b-a,.12,.7,'#000',.02),x,(a+b)/2-24,3.35);
 for(const s of [1,-1])for(const dx of [-5.6,-2.9,0,2.9,5.6]){const x=s*22.2+dx,a=Math.abs(dx);for(const [p,q] of a>5?[[-8.5,11],[14.8,36.5],[40.5,56.5]]:a>2?[[-8.5,6.5],[21.5,31.5],[46,56.5]]:[[-8.5,3.8],[22.5,29.5],[47.5,56.5]])grv(x,p,q)}
 const bz=k.mat('#59534d',{metalness:.7,roughness:.45}),M=G(E,0,0,121.3);for(const x of [22.2,-22.2])for(const y of [38.6,13.2]){const q=G(M,x,y,0);q.add(plate(round([[-4.8,0],[-1.9,6.5],[0,7.9],[1.9,6.5],[4.8,0],[1.9,-6.5],[0,-7.9],[-1.9,-6.5]],1).reverse(),1,bz,.2));put(q,ring(2.6,1.7,.5,nik),0,0,.9);put(q,cyl(1.65,.1,'#000'),0,0,1);for(const s of [1,-1])scr(q,0,s*5.8,.9,1.5,bz)}pt('m4',M,{zoom:7,at:[0,26*S,0]});
 for(const x of [8.5,-8.5])scr(E,x,53,119.8,1.9,bd2);put(E,box(29.5,.4,.3,bd2),0,50,119.9);
 const sp=G(E,0,0,119.72);for(const [x,a,b] of [[-3.6,2,10],[-1.8,.6,11.3],[0,2,10],[1.8,.6,11.3],[3.6,2,10]]){const n=Math.round((b-a)/2.2);for(let i=0;i<=n;i++)put(sp,cyl(.62,.06,'#000',{seg:14}),x,a+(b-a)*i/n,0)}pt('speaker',sp,{zoom:4.5,at:[0,6*S,0]})}
/* battery compartment */
{const bx=(w,h,d,x,y,u)=>put(cam,box(w,h,d,cv),x,y,-u);bx(77,44.5,1,10.3,-33.5,87.5);bx(77,1,30,10.3,-11.1,103);bx(77,1,30,10.3,-55.9,103);bx(1,44.5,30,48.9,-33.5,103);bx(1,44.5,30,-28.4,-33.5,103);
 const bc=G(E,0,0,88);for(const y of [-19.8,-23.8,-44.2,-48.2]){put(bc,rb(7,3.4,.5,1.7,dk,0),-35.5,y,0);for(const x of [36.9,34])put(bc,ring(1.2,.6,.8,k.mat('#c9cdca')),-x,y,0)}for(const y of [-28.8,-33.8])put(bc,box(5.3,2.9,5,nik),-44,y,2.5);put(bc,box(17,3,24,cv),-38.7,-39,12);put(bc,rb(13,13,.8,.6,k.mat('#15171a'),.1),7.5,-34,0);for(const [y,w] of [[-16.5,55],[-51.2,30]])put(bc,box(w,1.2,1,cv),y<-40?-16:-3.5,y,.5);for(const y of [-13.5,-53.5])for(const x of [37.5,14,-13.5])put(bc,box(10,1.7,5,cv),-x,y,26);put(bc,box(5,8,3,cv),24.8,-43.5,14);pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[-10*S,-34*S,2*S]});
 for(const y of [-57,-58.5])put(E,box(60,.35,.3,bd2),-7,y,118);
 /* battery BP-A60N */
 const b=G(E,-12.7,-34.5,88.3);put(b,rb(69.7,41.5,82.3,2.5,k.mat('#17181a',{roughness:.55}),.6),0,0,0);const fc=G(b,0,0,82.45),gy=k.mat('#c9cdca');put(fc,rb(50,33,.2,1.5,k.mat('#212326',{roughness:.5}),.05),-6,1,0);put(fc,rb(5.8,29,.25,.6,k.mat('#d9dcdb'),.05),-27.5,1,.02);{const t=plate([[.9,1.6],[-1.1,0],[.9,-1.6]].reverse(),.04,k.mat('#17181a'),0);put(fc,t,-27.5,1,.35)}
 for(let i=0;i<4;i++)put(fc,cyl(.55,.1,gy),-14.5+i*4.2,1,.25);put(fc,ring(4.9,4.4,.2,gy),13.2,1,.22);put(fc,cyl(4.4,.35,k.mat('#24262a')),13.2,1,.2);put(fc,txt('CHECK',1.5),13.2,8,.32);put(fc,txt('0',1.8),-18.5,1,.32);put(fc,txt('100%',1.8),3.6,1,.32);put(fc,txt('BP-A60N',2.6),-12,-10,.32);put(fc,box(40,.25,.05,gy),-1,-7,.25);put(fc,rb(8,17,.15,1.5,'#000',.05),29.5,2,0);
 pt('battery',b,{zoom:8,n:[0,.1,1],at:[0,0,82*S]});k.extra('batt',b,true)}
/* battery release */
{const g=G(E,0,0,117.9);g.add(plate([[28.2,-22.5],[38.3,-22.5],[38.3,-55],[28.2,-55]].reverse(),1.2,blk,.25));const r=G(g,33.2,-44,1.2);r.add(ring(.1,.05,.01,bd2));put(r,frame(8,16.5,.5,.9,3,blk),0,0,0);put(r,rb(6,14.5,1.6,2.6,btn,.4),0,0,0);pt('battrel',r,{zoom:5.5});const t=txt('BATTERY\nRELEASE',1.7);t.rotation.z=-PI/2;put(g,t,33.2,-29,1.48)}

/* ================= terminals on the slanted face ================= */
{const P=TF,Z=.12,at3=(w,y,z=0)=>G(P,tx(w),y,z),lb=(s,w,y,h=1.7)=>put(P,txt(s,h),tx(w),y,Z);
 scr(P,tx(40.6),62.6,0,2,bd2);lb('MON.',46.3,62.6);lb('SDI OUT',50.8,47.7,1.5);lb('INPUT 1',50.8,24.9,1.5);lb('INPUT 2',50.8,4,1.5);
 {const g=G(P,0,0,0),q=G(g,tx(36.8),-58.5,.55);q.add(txt('DC IN\n12V',1.55))}
 const cap=(id,g,o)=>{pt(id,g,{zoom:6,...o});k.extra('open',g,true)},open=(id,g,z=5.5)=>{pt(id,g,{zoom:z});k.extra('open',g)};
 /* USB, headphones, MIC, HDMI: rubber covers in a column */
 const cx=tx(39),lid=(id,y0,y1,f)=>{const g=G(P,cx,(y0+y1)/2,0),h=(y1-y0)/2-.25;g.add(plate([[-7.3,h-.8],[-6.5,h],[4.5,h],[6,h-.6],[6.7,h-1.8],[6.9,h-3.2],[6.9,-h+3.2],[6.7,-h+1.8],[6,-h+.6],[4.5,-h],[-6.5,-h],[-7.3,-h+.8]].reverse(),3.6,cvm,.8));put(g,box(1.8,2.6,3,cvm),-7,h>6?h-1.8:0,1.5);f(g);cap(id,g)};
 lid('usb',39.2,58,g=>put(g,txt('USB',2),0,0,3.68));lid('phones',22,38.9,g=>{const h=G(g,0,0,3.68),a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.9*Math.cos(t),2.2*Math.sin(t)])}line(h,a,.35);for(const s of [1,-1])put(h,rb(1,2,.03,.3,k.mat(ink),0),s*1.8,-.9,0)});lid('micin',6.7,21.7,g=>put(g,txt('MIC',2),0,0,3.68));lid('hdmi',-19.5,6.4,g=>{const t=txt('HDMI',2.3);t.rotation.z=-PI/2;put(g,t,0,0,3.68)});
 {const b=G(P);b.add(plate([[cx-7.2,58],[cx+7,58],[cx+7,-19.5],[cx-7.2,-19.5]].reverse(),.15,pn,.03));k.extra('open',b);for(const [w,y] of [[35,55.5],[36,37],[34.5,24.5],[34.5,20.5],[34.5,7.5],[37,-17.5],[34.5,3]])put(b,cyl(1.1,.1,'#000'),tx(w),y,.18);pt('body',b)}
 {const g=at3(41,49,.2);const q=new T.Group;q.rotation.z=PI/2;q.add(rb(11,5.2,.6,2.4,k.mat('#26282b'),.1));put(q,frame(9,3.2,.5,.35,1.55,nik),0,0,.6);put(q,rb(8.3,2.5,.1,1.2,'#000',0),0,0,.6);put(q,rb(6.5,.7,.5,.3,dk,0),0,0,.7);g.add(q);open('usb',g)}
 const jack=(g,R0,r,m)=>{g.add(ring(R0,r,1.4,m));g.add(cyl(r,.3,'#000'))};{const g=at3(39.7,32.5,.2);jack(g,4.3,1.8,nik);open('phones',g);const h=at3(40,14.6,.2);jack(h,3.6,1.8,k.mat('#1c1d20'));open('micin',h)}
 {const g=at3(39,-6.6,.2),q=[[-2.3,7.2],[1,7.2],[2.3,5.7],[2.3,-5.7],[1,-7.2],[-2.3,-7.2]].reverse();g.add(plate(q.map(([x,y])=>[x*1.25,y*1.07]),.7,nik,.1));put(g,plate(q,.1,'#000',0),0,0,.72);put(g,box(1,10.5,.5,dk),-.4,0,1);open('hdmi',g)}
 /* MON. and SDI OUT: BNC with rubber caps on straps */
 for(const [id,y,yc] of [['mon',58,56.3],['sdiout',38.7,37.4]]){const c=at3(58,yc,0),q=cvm;c.add(cyl(7.2,1.5,bd2));put(c,cyl(6.7,10.5,q,{top:6.5}),0,0,1.5);put(c,cyl(7.2,2.6,q,{top:6.7,seg:64}),0,0,11);put(c,plate([[3,-5.5],[10.5,-10.5],[10.5,-7.5],[6,-3.5]].reverse(),1.5,q,.3),0,0,1);cap(id,c);
  const g=at3(59,y,0);g.add(ring(6.7,5.2,1.2,nik));g.add(k.tube(4.85*S,4.85*S,3.9*S,9.5*S,met));for(const s of [1,-1]){const b=cyl(1,1.6,met);b.rotation.y=s*PI/2;put(g,b,s*4.6,0,6.5)}g.add(cyl(3.9,.8,k.mat('#d8d6cf')));g.add(cyl(1.9,6,k.mat('#d8d6cf')));put(g,cyl(.6,.3,gold),0,0,6);open(id,g)}
 /* INPUT 1 and 2 */
 for(const [id,y] of [['input1',15],['input2',-5.9]]){const base=at3(56,y,0);base.add(ring(7.2,6.1,1.3,nik));{const u=G(base,8.9,0,0);u.add(rb(4,6.8,2,.9,nik,.3));const t=txt('PUSH',1.05);t.rotation.z=-PI/2;put(u,t,0,0,2.1)}pt(id,base);
  const c=at3(55.6,y-.7,0);put(c,cyl(6.2,3.6,cvm,{top:6,seg:48}),0,0,.4);put(c,plate([[2.5,-4.5],[9.5,-8.2],[10.5,-6],[6,-2.5]].reverse(),1.6,cvm,.3),0,0,1.6);cap(id,c);
  const g=at3(56,y,0);g.add(k.tube(6*S,6*S,5.2*S,1.8*S,met));g.add(cyl(5.2,.3,'#050506'));for(const [x,q] of [[-2,1.2],[2,1.2],[0,-2]])put(g,cyl(.65,1.5,gold,{top:.45}),x,q,.2);open(id,g)}
 /* G-LOCK/SYNC/RET and TIME CODE */
 {const o=(s,L0)=>L0.map(([x,y])=>[x*s,y]),A=[[-7,-6],[-6.5,1.5],[-3.5,6],[3.7,6],[6.3,4.5],[6.3,-4.5],[4.5,-6],[-5.5,-6]];for(const [id,w,s,n] of [['glock',46.3,1,'G-LOCK\nSYNC\nRET'],['timecode',59.8,-1,'TC']]){const c=at3(w,-26,0);const q=o(s,A);c.add(plate(round(s>0?q:q.slice().reverse(),3),4.5,cvm,.8));put(c,rb(8.5,8.5,3,2.5,cvm,.8),s*.5,-.3,4.5);put(c,plate(round([[-2.4,0],[-1.5,5],[1.5,5],[2.4,0]],1).reverse(),2,cvm,.3),s*3.5,5,0);cap(id,c);
   const g=at3(w,-26,.1);g.add(rb(12.5,11.5,.3,2,pn,.05));g.add(ring(4.3,3.5,.8,bd2));g.add(k.tube(3.3*S,3.3*S,2.5*S,5.5*S,gold));put(g,ring(3.55,3.2,.7,gold),0,0,4.5);g.add(cyl(2.5,.6,k.mat('#d8d6cf')));g.add(cyl(.45,4,gold));put(g,txt(id=='glock'?'G-LOCK/SYNC/RET':'TC',id=='glock'?1:1.3),0,-7.2,-.02);open(id,g)}}
 /* DC IN 12V */
 {const D=at3(54.2,-48,0);D.add(plate(rr(11.3,10.9,1.2).slice(),1.6,k.mat('#a9aeb0',{metalness:.75,roughness:.42}),.3));for(const [x,y] of [[-8.7,8.3],[8.5,-8.2]])scr(D,x,y,1.6,2,nik);D.add(ring(9,8,3,bd2));pt('dcin',D,{zoom:6});
  const c=G(D,.8,0,1.6);put(c,cyl(9.6,7,cvm,{top:9.3,seg:64}),0,0,0);put(c,rb(6.5,4,2,.8,cvm,.3),-1,-11,0);cap('dcin',c);
  const g=G(D,.8,0,1.7);g.add(cyl(8,.3,'#050506'));for(let i=0;i<4;i++){const a=(PI/180)*(i<2?[145,215][i]:[-35,35][i-2]);put(g,cyl(1.05,3.5,nik,{top:.8}),4*Math.cos(a),4*Math.sin(a),.2)}put(g,box(2,1.5,1.5,bd2),0,7.2,.7);open('dcin',g)}}
/* REMOTE, on the rounded lower corner */
{const f=F(cam,52.5,-46.5,-117.8,[-1,0,-.42],[0,1,0]);const c=new T.Group;c.add(plate(round([[-5.5,-9],[-6.5,5],[-3.5,9],[3.5,8.8],[5.6,6],[5.6,-9.3]],2).reverse(),3.2,cvm,1));f.add(c);pt('remote',c,{zoom:6});k.extra('open',c,true);const g=new T.Group;g.add(rb(10,16,.3,3,pn,.05));put(g,ring(2.7,1.25,1,k.mat('#1c1d20')),0,0,.3);put(g,cyl(1.25,.3,'#000'),0,0,.3);f.add(g);pt('remote',g,{zoom:5.5});k.extra('open',g);const t=snap([54.3,-34.3,-160],[0,0,1],[0,1,0],.15);t.add(txt('REMOTE',1.5))}
resolid();

/* ================= grip side ================= */
const brz=k.mat('#6f675e',{metalness:.75,roughness:.42});
const RP=(q,m,w0,d,b=.2)=>{const g=G(R,0,0,w0),o=plate(q.map(([u,y])=>[-u,y]),d,m,b);g.add(o);return g};
{/* AIR INTAKE with its fins */
 const ai=new T.Group;R.add(ai);const mt=(u,y,w,h,z,d,m)=>put(ai,rb(w,h,d,Math.min(w,h)*.3,m,.15),-u,y,z);
 const ol=[[27,44.5],[63.5,44.5],[63.5,33.5],[67,31.5],[67,-36],[64,-39.5],[34,-39.5],[31,-37],[31,-20],[36,-14],[42,0],[36,14],[30,19.5],[25.5,21],[25.5,43]];ai.add(RP(ol,flat('#020203'),60.05,.25,0));ai.children.at(-1).traverse(o=>o.userData.ink=1);
 for(let i=0;i<16;i++){const y=39.6-i*4.93,a=y>33?63.5:66.8;mt((42.7+a)/2,y,a-42.7,1.5,60.2,2.6,blk);const b0=y>21?25.5:y>14?33.5:y>-13?0:y>-20?34:31;if(b0)mt((b0+38.3)/2,y,38.3-b0,1.5,60.2,1.7,blk)}
 mt(40.5,2.5,4,83.5,60.15,1.7,blk);pt('intake',ai,{zoom:7,at:[-48*S,5*S,62*S]});{const t=txt('AIR INTAKE',2,{color:emb});t.rotation.z=-PI/2;put(R,t,-40.5,29.5,62)}
 /* rosette for the camera grip */
 {const h=[];for(let i=0;i<60;i++){const a=i/30*PI,c=Math.cos(a),s=Math.sin(a),r=Math.min(20.3,17.3/Math.max(.001,Math.abs(c))*(c<0?1.17:1));h.push([r*c,Math.max(-18.9,Math.min(18.9,r*s))])}
  const b=G(cam),rw=(w,e)=>h.map(([x,y])=>[-w,y*(1-e/19),-21.5-(x*(1-e/19)-(x<0?0:0))]);b.add(loft([rw(58,-1.5),rw(63,-.6),rw(66,0),rw(66.6,.8)],blk,{crease:40}));pt('body',b);
  const g=G(R,-21.5,0,66.6);g.add(ring(16,9.4,1.2,brz));put(g,cyl(9.5,.9,brz),0,0,.2);for(let i=0;i<72;i++){const a=i/36*PI,t=plate([[-.62,0],[.62,0],[0,1.3]],6.5,brz,0),q=new T.Group;t.rotation.x=PI/2;t.rotation.y=0;put(q,t,0,3.25,0);const o=new T.Group;put(o,q,0,12.75,1.15);o.rotation.z=a;g.add(o)}
  for(const [x,y] of [[-12.8,-.5],[5.8,11.2],[7,-10.5]]){put(g,cyl(2.5,1.9,k.mat('#141517',{metalness:.4,roughness:.5})),x,y,.8);const c=k.mesh(new T.CylinderGeometry(1.15*S,1.15*S,.1*S,6),flat('#000'));c.rotation.x=PI/2;put(g,c,x,y,2.76)}
  put(g,ring(3.4,2.9,.3,brz),0,0,1);put(g,cyl(2.9,.15,'#000'),0,0,1.05);pt('rosette',g,{zoom:6.5})}
 /* slanted cover plate near the GRIP terminal, GRIP terminal itself */
 RP([[66,-40.5],[48.5,-40.5],[48.5,-45],[58,-55],[66,-55]].reverse(),blk,60,2.2,.4);put(R,cyl(.9,.1,bd2),-58.5,-50.8,62.25);
 {const f=F(cam,-64,-52.5,-69.8,[.44,0,.9],[0,1,0]),c=new T.Group;c.add(plate([[-3.5,-10.5],[3.3,-10.5],[3.3,10],[-1,10],[-1.8,8.5],[-3.5,8.5]],2,cvm,.6));f.add(c);pt('gripterm',c,{zoom:6,n:[-.3,0,1]});k.extra('open',c,true);const g=new T.Group;g.add(rb(6.3,20,.3,1,pn,.05));const q=new T.Group;q.rotation.z=PI/2;q.add(rb(11,5,.6,2.3,k.mat('#26282b'),.1));put(q,frame(9,3.2,.5,.35,1.55,nik),0,0,.6);put(q,rb(8.3,2.5,.1,1.2,'#000',0),0,0,.6);put(q,rb(6.5,.7,.5,.3,dk,0),0,0,.7);g.add(q);f.add(g);pt('gripterm',g,{zoom:5});k.extra('open',g);put(R,txt('GRIP',1.9),-78.5,-51.5,67.15)}
 /* exhaust outlet and strap mount */
 {const g=G(R,-85.2,46,67);g.add(frame(25.5,31,1,1.3,2.5,blk));{const h=rb(23.5,29,.15,1.5,flat('#020203'),0);h.traverse(o=>o.userData.ink=1);g.add(h)}for(const y of [11.3,6.8,2.3,-2.2,-6.7,-11])put(g,rb(23.5,1.7,1,.5,blk,.15),0,y,.05);for(const x of [-7.5,1])put(g,box(1.5,29,.6,blk),x,0,.05);pt('exhaust',g,{zoom:6});put(R,txt('EXHAUST VENT',1.7,{color:emb}),-85.2,28.5,67.15);
  const s=G(U,0,-85,68.9);s.add(plate([[69.7,-9.3],[69.7,9.3],[66.5,9.3],[57.5,5.3],[57.5,-5.3],[66.5,-9.3]],1.6,blk,.3));put(s,rb(4,12.5,.1,.8,'#000',0),61.3,0,1.6);const v=G(R,-85,65.7,67);put(v,frame(18.5,5.5,2.8,1.3,.8,blk),0,0,0);pt('strapr',s,{zoom:6,at:[63*S,0,1.6*S],n:[.8,0,1]});pt('strapr',v)}
 /* INPUT switches */
 for(const [id,y,i] of [['in1',16.4,0],['in2',-4.5,1]]){const s=G(R,-85.3,y,67);s.add(rb(12.7,6.2,.2,3,dk,.03));const kn=G(s);put(kn,rb(6.2,4.8,1.2,2.2,btn,.3),0,0,.1);put(kn,box(.8,4,.1,k.mat(ink)),0,0,1.35);slide(id,s,kn,[[-2.6,0],[0,0],[2.6,0]],s=>['LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i]),{zoom:5});
  const l=G(R,-85.3,y,67.12);put(l,txt('INPUT '+(i+1),1.85),-8.8,8,0);put(l,txt('LINE',1.7),-6.3,4.7,0);put(l,txt('MIC',1.7),0,7,0);put(l,txt('MIC',1.7),6.2,7,0);put(l,txt('+48V',1.7),6.9,4.7,0);line(l,[[-3.5,4.9],[-2.6,4.9],[-2.6,3.6]],.3);line(l,[[0,5.6],[0,3.6]],.3);line(l,[[3.7,4.9],[2.6,4.9],[2.6,3.6]],.3)}
 /* cable guards beside the round terminals */
 for(const y of [37.6,-5.6]){const g=G(R,-101.3,y,67.2);tube(g,[[-9,-10.5,-1],[-4,-9.7,.6],[-.5,-9.2,.9],[2.2,-7,.9],[2.4,-3,.9],[2.4,3,.9],[2.2,7,.9],[-.5,9.2,.9],[-4,9.7,.6],[-9,10.5,-1]],1.05,blk);put(g,cyl(4,1.6,brz),0,0,.2);scr(g,0,0,1.7,2.4,brz)}
 scr(R,-102.8,16.4,67,1.7,bd2);scr(R,-101.8,-56.6,67,1.9,bd2);scr(R,-73.5,-26.7,65.5,1.7,bd2);{const s=snap([-95,40.3,-19.8],[1,0,0]);scr(s,0,0,-.1,2,bd2)}
 /* Ethernet */
 {const g=G(R,-86.5,-23,67),c=new T.Group;c.add(rb(25,19.5,4.5,3,cvm,.9));g.add(c);pt('ethernet',c,{zoom:6});k.extra('open',c,true);const w=k.mat(ink),ic=G(R,-86.5,-37,67.12);for(const [x,y] of [[0,2],[-2,-1.8],[2,-1.8]]){line(ic,[[x-1.3,y-.8],[x+1.3,y-.8],[x+1.3,y+.8],[x-1.3,y+.8],[x-1.3,y-.8]],.28)}line(ic,[[0,1.2],[0,.1]],.28);line(ic,[[-2,-1],[-2,.1],[2,.1],[2,-1]],.28);
  const j=new T.Group;j.add(rb(24,18.5,.3,2,pn,0));put(j,rb(16,14.5,.8,.5,k.mat('#8f9597',{metalness:.7,roughness:.4}),0),0,0,.1);put(j,box(12,8.5,.3,'#000'),0,-.5,.8);put(j,box(6.5,3,.3,'#000'),0,5,.8);for(let i=0;i<8;i++)put(j,box(.45,3,.2,gold),-3.57+i*1.02,-2.7,1.05);for(const x of [-5.5,5.5])put(j,box(2,1.5,.2,k.mat('#33363a')),x,5.2,.85);g.add(j);pt('ethernet',j,{zoom:5.5});k.extra('open',j)}
 /* VIDEO terminal, its housing and the lock cover */
 {const O=[[46,69],[60,69],[70,59],[70,48],[65,43.3],[51,43.3],[46,48]],row=(w,e)=>O.map(([u,y])=>[-w,y+(y<55?e:0),-(u+(u>58?-e:u<48?e*.3:0))]);const b=loft([row(56,0),row(64.5,0),row(66.2,.9),row(66.7,2.4)],blk,{crease:28});cam.add(b);pt('body',b);
  const h=loft([[46,0],[32,0],[31,.8]].map(([u,e])=>[[-49,68.8-e],[-61,68.8-e],[-61.5,58],[-58,51+e],[-53,51+e],[-49,60]].map(([x,y])=>[x,y,-u])),blk,{crease:30});cam.add(h);pt('body',h);
  const v=F(cam,-55.8,59.8,-31,[1,0,0],[0,1,0]),q=new T.Group;q.rotation.z=-.72;put(q,rb(7.3,12.8,4.5,3.5,blk,.5),0,0,0);const n=G(q,0,0,4.55);n.rotation.z=PI/2;put(n,rb(10.6,5,.1,2.3,'#000',0),0,0,0);put(n,frame(9,3.2,.5,.35,1.55,nik),0,0,.05);put(n,rb(8.3,2.5,.1,1.2,'#000',0),0,0,.1);put(n,rb(6.5,.7,.5,.3,dk,0),0,0,.1);v.add(q);pt('video',v,{zoom:5,n:[-.2,.1,1]});
  const c=G(cam),box3=(w,h,d,x,y,u,m=blk,b=.4)=>put(c,rb(w,h,d,.8,m,b),x,y,-u-d/2);box3(6.5,14,13.5,-64.7,55,38);box3(18,1.6,12.5,-56.5,69,38.2);box3(5,8,13.5,-65,61.5,38);
  const kn=F(c,-64.8,62.8,-37.5,[1,0,0],[0,0,-1]);{kn.rotation.set(-PI/2,0,0);kn.add(cyl(3.5,6.2,nik,{top:3.3}));for(let i=0;i<28;i++){const a=i/14*PI,t=box(.35,.45,5.6,k.mat('#6f7476',{metalness:.7,roughness:.5}));t.rotation.z=a;put(kn,t,3.5*Math.cos(a),3.5*Math.sin(a),3)}}
  tube(c,[[-63.5,67.5,-44],[-66.5,65.5,-47.5],[-67.3,60,-49.5],[-67.4,53,-50.5]],1.5,blk);const l=G(R,-50.7,51.8,66.7);l.add(cyl(4.2,2.3,brz));scr(l,0,0,2.2,2.6,brz);c.updateMatrixWorld(true);cam.updateMatrixWorld(true);c.attach(l);pt('videocover',c,{zoom:6,at:[-66*S,58*S,-42*S],n:[-1,.35,.35]});
  const t=snap([-95,51.5,-24.8],[1,0,0],[0,1,0],.15);t.add(txt('VIDEO',2.1))}}
resolid();
/* ================= top ================= */
{const Y=69.9,Z=70.6,T1=G(U,0,0,Y);T1.add(plate([[-40,-14],[-39,-12.8],[39,-12.8],[40,-14],[40,-103],[28,-110],[-28,-110],[-40,-103]],.7,blk,.2));{const g=G(U,0,0,Z);g.add(plate([[-24.5,-17],[-22.5,-14.5],[-10.5,-12.5],[-10.2,-106],[-15,-106],[-24.5,-101]].reverse(),.25,bd2,.05));g.add(plate([[24.5,-17],[22.5,-14.5],[10.5,-12.5],[10.2,-106],[15,-106],[24.5,-101]],.25,bd2,.05));
  const sl=(x,a,b)=>put(g,rb(1.25,b-a,.12,.6,'#000',.02),x,-(a+b)/2,.02);for(const s of [1,-1])for(const [x,L0] of [[37.7,[[19.5,66.5],[70.7,96]]],[35,[[27.5,50.7],[59,65],[72,82],[91,97.5]]],[32.3,[[28.7,49.5],[60.2,66.5],[72,81],[91.5,99]]],[29.7,[[28.7,49.5],[60.2,81.5],[92,100]]],[27,[[17,21],[26,52.5],[57.5,84],[88.8,101]]]])for(const [a,b] of L0)sl(s*x,a,b);for(let i=0;i<7;i++)sl(-7.8+i*2.6,31.7,75.5);
  for(const s of [1,-1]){for(const [u,x] of [[16.5,34.9],[68.3,34.9],[101.3,34.9],[100.5,18.2]])scr(g,s*x,-u,-.05,1.9,bd2);put(g,box(3,35,.25,k.mat('#4c5053',{metalness:.5,roughness:.4})),s*12.1,-32,.1)}
  const h=G(g);for(const u of [23.7,55,86.2])for(const s of [1,-1]){const q=G(h,s*31.5,-u,0);q.add(ring(4,2.9,.35,blk));q.add(cyl(2.95,.12,'#000'))}pt('top14',h,{zoom:8,at:[0,-55*S,0]});
  for(const s of [1,-1]){const q=snap([s*16.3,95,-1.8],[0,-1,0],[0,0,-1],-.05);scr(q,0,0,0,1.9,bd2)}}
 /* accessory mount */
 {const am=G(U,0,-20.7,Z);am.add(rb(19.5,21,.6,1.5,k.mat('#17181a',{metalness:.4,roughness:.5}),.15));for(let i=0;i<12;i++){const y=9-i*1.64;put(am,rb(18.7,.8,.8,.2,brz,.05),0,y,.5)}put(am,cyl(4.6,1.1,brz),0,0,.4);put(am,ring(4.3,3.2,.4,bd2),0,0,1.45);put(am,cyl(3.25,.12,'#000'),0,0,1.5);for(const x of [3.5,-3.5])for(const y of [7.5,-7.5]){put(am,cyl(2.2,.9,brz),x,y,.5);scr(am,x,y,1.35,1.7,nik)}pt('accmount',am,{zoom:6})}
 /* multi-function shoe */
 {const bs=loft([[77.5,14.2,69.8,70.9],[79,14.5,69,71.2],[105,14.5,66,71.2],[110,13,62,70.6],[113,11.5,62,69.6],[116.6,10.5,62,68]].map(([u,w,a,b])=>[[-w,a],[-w,b-1.2],[-w+1.2,b],[w-1.2,b],[w,b-1.2],[w,a]].map(([x,y])=>[x,y,-u])),blk,{crease:28});cam.add(bs);pt('body',bs);
 const sh=G(U,0,-92,71.3),mm=new T.Group,met2=k.mat('#c2c6c8',{metalness:.85,roughness:.34});put(mm,rb(21.5,22,.4,.8,k.mat('#26282b'),.05),0,0,0);put(mm,box(21.5,4.5,1.6,met2),0,8.7,.9);for(const s of [1,-1]){put(mm,box(1.3,22,2.6,met2),s*10.1,0,1.3);put(mm,box(4,17.5,.8,met2),s*8.7,-1.7,2.3)}
 put(mm,rb(12.5,9,.9,.8,dk,.1),0,1.5,.4);for(let i=0;i<21;i++)put(mm,box(.3,3,.12,gold),-4.5+i*.45,4.6,1.35);for(const [x,y] of [[-4.7,-6.5],[4.7,-6.5],[-5.7,.5],[5.7,.5]])put(mm,cyl(1,.3,nik),x,y,.8);put(mm,cyl(1.3,.35,nik),0,1,1.3);sh.add(mm);pt('mfshoe',mm,{zoom:6});k.extra('shoe',mm);
 const c=new T.Group;put(c,plate([[-10.7,11],[10.7,11],[10.7,-14],[8.5,-19.5],[-8.5,-19.5],[-10.7,-14]].reverse(),2,k.mat('#17181a',{roughness:.7}),.6),0,0,.1);put(c,plate([[-6,4],[-6.5,-5],[-8.7,-12],[8.7,-12],[6.5,-5],[6,4]],.4,blk,.12),0,0,2.1);for(let i=0;i<4;i++)put(c,box(7.5,.6,.4,btn),0,-2-i*1.2,2.6);sh.add(c);pt('shoecover',c,{zoom:6});k.extra('shoe',c,true)}}
/* ================= underside ================= */
{const Z=63.9,g=G(B,0,0,Z);g.add(plate([[42,-10],[42.3,-108],[41,-109.3],[-63.5,-109.3],[-64.5,-107],[-64.5,-86],[-38.7,-66],[-38.7,-21],[-45,-15],[-44.5,-10.5],[-42,-9.5],[-20,-3.5],[20,-3.5],[40.5,-8.3]].reverse(),.35,bd2,.1));const H=G(g,0,0,.35);
 const gv=(x,a,b)=>put(H,rb(1.5,b-a,.1,.7,'#000',.02),x,-(a+b)/2,.01);for(const s of [1,-1])for(let i=0;i<6;i++){const x=s*(18.7+i*2.85);gv(x,[6.8,7.3,8.2,8.8,9.3,10][i],[26.5,25.2,24,24,25.2,26.5][i]);if(s<0&&i>3){gv(x,33.5,i==4?51.5:50.3);gv(x,i==4?56:57.5,82)}else gv(x,[33.5,34.8,36,36,34.8,33.5][i],82)}
 for(const [x,L0] of [[9,[[3,66.5]]],[6,[[4.5,65.5]]],[3,[[6,25],[31.5,56]]],[0,[[6.5,24],[32.5,55]]]])for(const s of x?[1,-1]:[1])for(const [a,b] of L0)gv(s*x,a,b);
 const lz=(id,x,u,a,b,R0,sy,sr,o)=>{const q=G(H,x,-u,0),v=[[-a,0],[-a*.55,b*.78],[-1.5,b],[1.5,b],[a*.55,b*.78],[a,0],[a*.55,-b*.78],[1.5,-b],[-1.5,-b],[-a*.55,-b*.78]];q.rotation.z=PI/2;q.add(plate(round(v,2).reverse(),.5,nik,.15));put(q,ring(R0+1.2,R0,.3,k.mat('#5b6063',{metalness:.8,roughness:.4})),0,0,.5);put(q,cyl(R0,.12,'#000'),0,0,.5);for(const s of [1,-1])scr(q,0,s*sy,.5,sr,nik);pt(id,q,o);return q};
 lz('tripod38',0,73.5,7.3,14,5,9.7,2.9,{zoom:6});for(const x of [25.7,-25.7])lz('tripod14',x,30,4.9,8.3,3.3,5.9,1.7,{zoom:6});
 {/* front hole on the lip */const f=G(B,0,0,63.8);const q=G(f,0,.2,.1);q.rotation.z=PI/2;q.add(plate(round([[-4.9,0],[-2.7,6.5],[-1.5,8.3],[1.5,8.3],[2.7,6.5],[4.9,0],[2.7,-6.5],[1.5,-8.3],[-1.5,-8.3],[-2.7,-6.5]],2).reverse(),.6,nik,.15));put(q,ring(4.3,3.1,.3,k.mat('#5b6063',{metalness:.8,roughness:.4})),0,0,.6);put(q,cyl(3.1,.12,'#000'),0,0,.6);for(const s of [1,-1])scr(q,0,s*5.9,.6,1.7,nik);pt('tripodf',q,{zoom:5.5})}
 const an=G(H);for(const u of [28.3,59.3]){const q=G(an,0,-u,0);q.add(ring(3.3,2.7,.25,blk));q.add(cyl(2.75,.1,'#000'))}pt('antirot',an,{zoom:6,at:[0,-44*S,0]});
 put(H,rb(67,20.5,.2,1.5,blk,.05),0,-94,0);put(H,rb(5.5,24.5,.2,2,blk,.05),-43.5,-89,0);for(const [x,u] of [[40,13],[38,67.3],[37.5,102.8],[-42,13.2],[-38.7,105.7],[-61,101],[-32.8,54]])scr(H,x,-u,0,2,bd2);for(const x of [13.6,-13.9])scr(B,x,-1.3,63.9,2,bd2)}

/* ================= handle unit ================= */
const KIT=G(cam);k.extra('kit',KIT);const KL=F(KIT,0,0,0,[0,0,-1],[0,1,0]);
const knurl=(r,h,n,m=btn)=>{const g=new T.Group;g.add(cyl(r,h,m,{top:r-.5}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=box(.8,r*PI/n*.9,h-1.2,blk);b.rotation.z=a;put(g,b,r*Math.cos(a),r*Math.sin(a),h/2)}return g};
/* upright group: its z axis points up */
const UP=(p,u,y,x)=>F(p,x,y,-u,[-1,0,0],[0,0,1]);
{const hs=k.mat('#0e0f10',{roughness:.62,metalness:.08}),O=[[-35.5,118],[-34,110],[-12,80],[-6,74.5],[0,71.8],[5,71],[104,71],[110,73.5],[114.5,79],[116.4,86],[116.6,104],[115.5,110],[112.5,116.5],[86,143],[81,146.7],[74,148.7],[-20,148.7],[-27,147.5],[-32,144],[-35,139],[-36,132]],
 I=[[-17.5,118],[-16,112.5],[1,88.5],[5,85],[10,83.8],[90,83.8],[96,85.5],[99.5,90],[100.6,96],[100,106],[97,112],[78,132],[74,134.8],[69,135.8],[-5,135.8],[-11,134.5],[-15,131],[-17.3,126]],
 wy=y=>at([[70,17.8],[80,17],[130,13.4],[150,10.6]],y);
 const m=holed(round(O,1),round(I,1),36,hs,1.5);{const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i)/S-18,y=p.getY(i)/S;p.setZ(i,(Math.sign(z)*Math.max(.5,Math.abs(z)-(18-wy(y))))*S)}m.geometry.computeVertexNormals()}KL.add(m);pt('handle',m,{zoom:11,at:[40*S,110*S,0],n:[.2,.15,1]});
 const ps=(u,y,s)=>{const g=G(KL,u,y,s*(wy(y)+.05));if(s<0)g.rotation.y=PI;g.add(cyl(2,.3,bd2));g.add(ring(2.1,1.2,.4,nik));put(g,cyl(1.15,.1,'#000'),0,0,.35)};for(const [u,y] of [[-26.5,138.5],[29.5,142],[79.5,141],[108.5,113.7],[107.5,82],[54,77],[0,77],[-24,105.5]])for(const s of [1,-1])ps(u,y,s);
 /* front block with the hole for the LCD attachment */
 const N=[[-34,106],[-36.5,107],[-52,108.5],[-65,110],[-69.5,114],[-70,134],[-68.5,139],[-64,145],[-57,151.5],[-53,153],[-18,153],[-12,149],[-28,146],[-36,136]],hc=[];for(let i=0;i<40;i++)hc.push([-58+7.7*Math.cos(-i/20*PI),121+7.7*Math.sin(-i/20*PI)]);const nb=holed(N,hc,22,hs,.9);put(KL,nb,0,0,-11);pt('handle',nb);for(const s of [1,-1]){const r=G(KL,-58,121,s*11.3);if(s<0)r.rotation.y=PI;r.add(ring(10.4,7.7,1.2,blk));pt('hlcdhole',r,{zoom:5.5,n:[.2,0,1]})}
 {const f=F(KIT,0,134,69.5,[1,0,0],[0,1,0]);f.add(rb(16.5,19,1.6,1.5,k.mat('#17181a',{metalness:.35,roughness:.5}),.3));f.add(ring(6,3.2,2.4,bd2));put(f,cyl(3.2,.1,'#000'),0,0,1.6);const h=k.mesh(new T.CylinderGeometry(2.6*S,2.6*S,.4*S,6),nik);h.rotation.x=PI/2;put(f,h,0,0,2);pt('hacc',f,{zoom:5.5,n:[.3,.1,1]})}
 /* second multi-function shoe and its cover, rubber pad, two screw holes */
 const sh=UP(KIT,-29,153,0),mm=new T.Group,met2=k.mat('#c2c6c8',{metalness:.85,roughness:.34});put(mm,rb(21,26,.4,.8,k.mat('#26282b'),.05),0,0,0);put(mm,box(21,4.5,1.6,met2),0,10.5,.7);for(const s of [1,-1]){put(mm,box(1.3,24,2.3,met2),s*9.8,0,1.2);put(mm,box(4,19,.8,met2),s*8.4,-1.5,2)}put(mm,rb(12,10,.9,.8,dk,.1),0,2.5,.3);for(let i=0;i<21;i++)put(mm,box(.3,3,.12,gold),-4.5+i*.45,6,1.25);for(const [x,y] of [[-4.7,-6],[4.7,-6]])put(mm,cyl(1,.3,nik),x,y,.7);sh.add(mm);pt('hshoe',mm,{zoom:6});k.extra('shoe',mm);{const b=rb(23.5,30,.5,2.5,blk,.15);sh.add(b);pt('hshoe',b,{zoom:6})}
 const sc=new T.Group;put(sc,rb(21.5,28,2,2,k.mat('#17181a',{roughness:.7}),.6),0,0,.2);put(sc,plate([[-6,6],[-6.5,-4],[-9,-11.5],[9,-11.5],[6.5,-4],[6,6]],.4,blk,.12),0,0,2.3);for(let i=0;i<4;i++)put(sc,box(7.5,.6,.4,btn),0,-1.5-i*1.2,2.8);sh.add(sc);pt('hshoecover',sc,{zoom:6});k.extra('shoe',sc,true);
 const tp=UP(KIT,0,148.9,0);put(tp,rb(20,24.5,.8,4.5,rub,.3),0,-2,0);put(tp,rb(12,18,.2,3,bd2,.05),0,-2,.8);put(tp,rb(20.5,59,.7,2.5,blk,.2),0,-50.5,0);
 const hh=G(tp);for(const u of [37.1,62.5]){const q=G(hh,0,-u,.7),v=round([[-4.7,0],[-1.9,6.5],[0,8],[1.9,6.5],[4.7,0],[1.9,-6.5],[0,-8],[-1.9,-6.5]],1).reverse();q.rotation.z=PI/2;q.add(plate(v,.7,brz,.2));put(q,ring(3.9,3.1,.3,brz),0,0,.7);put(q,cyl(3.1,.12,'#000'),0,0,.7);for(const s of [1,-1])scr(q,0,s*6,.7,1.5,brz)}pt('h14',hh,{zoom:5.5,at:[0,-49.8*S,0]});
 /* feet with the two fixation bolts */
 const ft=loft([[70.7,0],[73,0],[78.5,2.2],[80,3.6]].map(([y,e])=>[[-39.7+e,75+e],[-39.7+e,96-e],[-37+e,99.5-e],[-17,106.5-e],[17,106.5-e],[37-e,99.5-e],[39.7-e,96-e],[39.7-e,75+e],[17,73.5+e],[-17,73.5+e]].map(([x,u])=>[x,y,-u])),hs,{crease:30});KIT.add(ft);pt('handle',ft);
 const st=loft([[-12,0],[-11,1],[11,1],[12,0]].map(([x,e])=>[[62,83.5],[74,95-(1-e)],[76,95.8-(1-e)],[100,95.8-(1-e)],[100,83.5]].map(([u,y])=>[x,y,-u])),hs,{crease:30});KIT.add(st);pt('handle',st);
 const bl=G(KIT);for(const x of [31.8,-31.8]){const q=F(bl,x,79.9,-87.6,[-1,0,0],[0,0,1]);q.add(cyl(8.2,2,blk));put(q,knurl(8,9.8,28),0,0,2);put(q,ring(5,4,.2,bd2),0,0,11.8);const h=k.mesh(new T.CylinderGeometry(2.9*S,2.9*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(q,h,0,0,11.85)}pt('hbolts',bl,{zoom:6.5,at:[-31.8*S,86*S,-87.6*S],n:[0,.7,-1]});
 {const q=UP(KIT,20.7,84,0);q.add(cyl(6,3,nik));const w=G(q,0,0,3);const s=[];for(let i=0;i<60;i++){const a=i/30*PI,f=Math.max(0,Math.cos(5*a));s.push([(10.5+6.5*Math.pow(f,.6))*Math.cos(a),(10.5+6.5*Math.pow(f,.6))*Math.sin(a)])}w.add(plate(s,5.5,k.mat('#17181a',{metalness:.3,roughness:.5}),.8));put(w,ring(6,4,.6,nik),0,0,5.5);const h=k.mesh(new T.CylinderGeometry(2.9*S,2.9*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(w,h,0,0,5.7);pt('hknob',q,{zoom:6,n:[.6,.8,.4]})}
 /* cable clamp on the slanted front */
 {const f=F(KIT,0,92,22.5,[1,0,0],[0,.8,-.55]);const g=new T.Group;put(g,rb(16,15,1.6,1.5,btn,.3),0,0,0);for(const s of [1,-1])put(g,rb(4.5,13,2.2,1,btn,.4),s*5.5,-1,1.6);const c=k.mesh(new T.TorusGeometry(4.2*S,1*S,8,24,PI*1.5),btn);c.rotation.set(0,PI/2,0);put(g,c,0,-1,6);f.add(g);pt('hclamp',f,{zoom:5.5,n:[.5,.1,1]})}}

/* ================= LCD attachment unit ================= */
{const am=k.mat('#0f1011',{roughness:.6,metalness:.1}),lv=(p,x,y,z,h=9)=>{const g=G(p,x,y,z);const c=k.mesh(new T.CylinderGeometry(3.6*S,3.6*S,4*S,20),btn);put(g,c,0,2,0);put(g,rb(9,h,3.2,1,btn,.5),0,-h/2,-1.6);return g};
 {const r=k.mesh(new T.CylinderGeometry(7.5*S,7.5*S,64*S,48),k.mat('#141517',{metalness:.45,roughness:.4}));r.rotation.z=PI/2;const g=G(KIT,39,121,58);g.add(r);pt('arod',g,{zoom:7,at:[4*S,0,0],n:[.2,.1,1]})}
 {const hc=[];for(let i=0;i<40;i++)hc.push([-58+5.9*Math.cos(-i/20*PI),121+5.9*Math.sin(-i/20*PI)]);const o=rr(17.7,12.7,5).map(([u,y])=>[u-56,y+120.5]),b=holed(o,hc,16.5,am,1);const g=G(KL,0,0,67);g.add(b);pt('amhole',g,{zoom:6,at:[-58*S,121*S,16*S],n:[.2,.1,1]});const r=G(g,-58,121,16);r.add(ring(11.4,6,3.2,blk));r.add(ring(8.4,6,4.2,bd2));put(g,cyl(5.9,.2,'#000'),-58,121,1);const l=lv(KL,-45,104,78);pt('alever1',l,{zoom:5.5,n:[.4,.1,1]})}
 {const sl=(a,b)=>{const p=[];for(let i=0;i<=12;i++){const t=-PI/2+i/12*PI;p.push([b-3.5+3.5*Math.cos(t),121+3.5*Math.sin(t)])}for(let i=0;i<=12;i++){const t=PI/2+i/12*PI;p.push([a+3.5+3.5*Math.cos(t),121+3.5*Math.sin(t)])}return p.reverse()};const s=k.shape([[-135,111],[-72,111],[-72,131.5],[-135,131.5]].map(([x,y])=>[x*S,y*S]));for(const q of [sl(-120,-101.5),sl(-96,-77)])s.holes.push(new T.Path(q.map(([x,y])=>new T.Vector2(x*S,y*S))));const g=G(KL,0,0,67.5);g.add(k.ext(s,7*S,am,.6*S));pt('arail',g,{zoom:6.5,at:[-94*S,121*S,7*S],n:[.1,.1,1]})}
 {const b=loft([[67,1.5],[68.5,0],[103,0],[105,1]].map(([x,e])=>rr(16.5-e,16.5-e,5,5).map(([a,y])=>[x,y+121,a+130])),am,{crease:32});KIT.add(b);const g=G(KL,-126.5,121,105);g.add(ring(6.5,4.5,1,blk));put(g,cyl(4.5,.6,nik),0,0,0);const h=k.mesh(new T.CylinderGeometry(2.6*S,2.6*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(g,h,0,0,.62);const l=lv(KL,-125.5,103,86);pt('alever2',l,{zoom:5.5,n:[.4,.1,1]});
  const D=(r,x0,e)=>{const p=[[x0+e,121-r+e],[111,121-r+e]];for(let i=0;i<=16;i++){const t=-PI/2+i/16*PI;p.push([111+(r-e)*Math.cos(t),121+(r-e)*Math.sin(t)])}p.push([x0+e,121+r-e]);return p};
  const c=loft([[136,0],[146,0],[147,.8]].map(([z,e])=>D(16.3,87,e).map(([x,y])=>[x,y,z])),am,{crease:32});KIT.add(c);const pb=loft([[148,.8],[149,0],[156.5,0],[157.7,1]].map(([z,e])=>D(16.3,87,e).map(([x,y])=>[x,y,z])),am,{crease:32}),q=G(KIT);q.add(pb);pt('pivb',q,{zoom:6,at:[112*S,121*S,153*S],n:[.8,.1,.6]});for(const z of [145,151])put(KIT,cyl(.7,.1,k.mat(ink)),110,137.2,z).rotation.x=-PI/2;const mk=G(KIT,110,137.3,148);pt('amark',mk,{zoom:4.5,n:[0,1,.2]})}
 {const a=UP(KIT,-163,104.2,95);put(a,cyl(15.5,13,am,{top:14.8,seg:64}),0,0,0);put(a,box(26,9,10,am),0,-8,5);pt('piva',a,{zoom:6,n:[.3,.5,-.3]});
  const b=loft([[103.7,0],[80,0],[75,3],[72.8,8]].map(([y,e])=>[[93.5,150],[112,150],[112,186-e],[108,187-e],[97.5,187-e],[93.5,183-e]].map(([x,z])=>[x,y,z])),am,{crease:35});KIT.add(b);pt('piva',b);const cc=loft([[95,1],[96,0],[102.5,0],[103.7,.6]].map(([y,e])=>{const p=[];for(let i=0;i<40;i++)p.push([95+(15.3-e)*Math.cos(i/20*PI),y,163+(15.3-e)*Math.sin(i/20*PI)]);return p}),am,{crease:32});KIT.add(cc);
  const lp=G(KL,-155,87,112);scr(lp,0,0,0,2.2,bd2)}
 /* mount that holds the monitor by its narrow end */
 {const m=loft([[112.3,1.5],[113.5,0],[123,0],[123.7,.4]].map(([x,e])=>{const q=[];for(const [y,z] of [[28.5,170],[31,185],[34,185.8],[95,185.8],[98,185],[100.3,170],[100.3,163.5],[98.5,162],[30.5,162],[28.5,163.5]])q.push([x,64.4+(y-64.4)*(1-e/36),174+(z-174)*(1-e/12)]);return q}),am,{crease:32});KIT.add(m);const g=G(KIT);pt('ammount',m,{zoom:6,at:[118*S,64*S,162*S],n:[.2,.1,-1]});const b=F(KIT,112.2,62.5,174,[0,0,1],[0,1,0]);b.rotation.set(0,-PI/2,0);b.add(ring(6.5,4.5,1.2,blk));b.add(cyl(4.5,.7,nik));const h=k.mesh(new T.CylinderGeometry(2.6*S,2.6*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(b,h,0,0,.72);pt('abolt',b,{zoom:5.5,az:-1.22,el:.09});
  const t=F(KIT,120.5,64.4,161.95,[-1,0,0],[0,1,0]);t.add(plate([[-1.1,1],[-1.1,-1],[.9,0]],.05,k.mat(ink),0));pt('amark',t,{zoom:4.5})}}

/* ================= LCD monitor ================= */
{const mb=k.mat('#0f1011',{roughness:.55,metalness:.08}),sec=y=>{const e=Math.max(0,(Math.abs(y-64.3)-33.2))/2.8,r=2.6*(1-Math.sqrt(Math.max(0,1-e*e)));return [[124,163+r],[124,183.5-r],[126,184.5-r],[137,184-r],[142,182.5-r],[158,177.5-r],[164,176.3-r],[232,176.3-r],[236-r,173-r],[236-r,166+r],[233,163+r]].map(([x,z])=>[x,y,z])};
 const b=loft([28.3,29,30,31.2,64.3,97.4,98.6,99.6,100.3].map(sec),mb,{crease:30});KIT.add(b);pt('lcd',b,{zoom:7.5,at:[178*S,64.3*S,163*S],n:[0,.05,-1]});
 const f=F(KIT,180,64.3,162.95,[-1,0,0],[0,1,0]);/* face towards the rear: local x to the right as the operator sees it */
 put(f,rb(87,57,.35,1.5,k.mat('#040506',{roughness:.12,metalness:.25}),.05),11.5,0,0);
 const sc=k.screen(77.5*S,43.6*S,1280,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C400_LCD.start()}catch(e){q=window.C400_LCD.start()}c.save();c.setTransform(w/640,0,0,H/360,0,0);window.C400_LCD(c,q);c.restore()});put(f,sc,11.5,0,.44);
 {const t=G(f,52.8,0,.4);t.add(plate([[1.1,1],[1.1,-1],[-.9,0]].reverse(),.05,k.mat(ink),0));pt('lmark',t,{zoom:4.5})}
 const bx=-45,rows=[['lfunc',23,1,'FUNC'],['lmenu',11.5,'','MENU'],['ljoy',0],['lcancel',-11.5,'','CANCEL'],['ldisp',-23,2,'DISP']];for(const [id,y,n,s] of rows){const g=G(f,bx,y,-.1);if(id=='ljoy'){g.add(ring(5,4.5,.6,blk));g.add(cyl(4.5,.3,bd2));g.add(cyl(2.7,1.5,btn,{top:2.5}));g.add(ring(2.5,1.6,1.9,btn));for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.55,-.35],[.55,-.35],[0,.55]],.05,k.mat('#54585b'),0);t.rotation.z=a-PI/2;put(g,t,3.6*Math.cos(a),3.6*Math.sin(a),.32)}}else{g.add(rnd(g,0,0,0,3,n,{h:2.4}));put(f,txt(s,1.35),bx,y+(y>0?5.3:5.3),.12)}pt(id,g,{zoom:4.8})}
 for(const s of [1,-1])for(const y of [20.5,-20.5]){const q=F(KIT,s>0?236.05:236.05,64.3+y,170,[0,0,-1],[0,1,0]);s>0&&scr(q,0,0,-.1,1.8,bd2)}
 /* housing on the back with the VIDEO terminal, lock cover, MIRROR button */
 const h=loft([[45.3,1.5],[46.5,0],[77,0],[82.5,1.5]].map(([y,e])=>[[185+e,175.5],[185+e,186-e],[187+e,188-e],[232,188-e],[236-e,186-e],[236-e,175.5]].map(([x,z])=>[x,y,z])),mb,{crease:30});KIT.add(h);pt('lcd',h);
 {const g=F(KIT,236,64.8,181,[0,0,-1],[0,1,0]);g.add(ring(7,5.6,.9,blk));g.add(cyl(5.5,1.2,btn,{top:5}));put(g,ring(2.8,2.1,.1,k.mat('#26282c')),0,0,1.2);pt('lmirror',g,{zoom:5,n:[0,.05,1]});const t=txt('MIRROR',1.5);t.rotation.z=PI/2;put(g,t,-9.2,-3,-.0)}
 {const v=F(KIT,184.9,62,181.8,[0,0,1],[0,1,0]);v.rotation.set(0,-PI/2,0);const n=G(v,0,0,.2);n.rotation.z=PI/2;put(n,rb(12,6.5,1.5,3,blk,.4),0,0,-.1);put(n,rb(10.6,5,.1,2.3,'#000',0),0,0,1.45);put(n,frame(9,3.2,.5,.35,1.55,nik),0,0,1.5);put(n,rb(6.5,.7,.5,.3,dk,0),0,0,1.5);pt('lvideo',v,{zoom:5,n:[.3,.1,1]});
  const c=G(KIT);put(c,rb(14,3,10,.8,blk,.4),191,80,181.5);put(c,rb(13,33,2,1.2,blk,.4),191.5,64,188.2);put(c,rb(8,3,10,.8,blk,.4),182,71,181.5);put(c,rb(8,3,10,.8,blk,.4),182,53,181.5);const kn=G(c,189.5,51.5,189.8);kn.add(cyl(3.5,6,nik,{top:3.3}));for(let i=0;i<28;i++){const a=i/14*PI,t=box(.35,.45,5.4,k.mat('#6f7476',{metalness:.7,roughness:.5}));t.rotation.z=a;put(kn,t,3.5*Math.cos(a),3.5*Math.sin(a),3)}pt('lvcover',c,{zoom:5.5,at:[190*S,62*S,190*S],n:[-.3,.1,1]});put(KIT,txt('VIDEO',1.7),211,72,188.05)}
 {const g=G(KIT),t=F(g,139,28.2,173,[1,0,0],[0,0,1]);t.rotation.set(PI/2,0,0);t.add(ring(4,3.2,.3,nik));t.add(cyl(3.2,.1,'#000'));pt('l14',g,{zoom:5.5,at:[139*S,28*S,173*S],n:[.1,-1,.5]})}
 /* MC-5U monitor cable, from the monitor through the clamp to the camera */
 {const cm=k.mat('#0d0e0f',{roughness:.6}),g=G(KIT);tube(g,[[172,62,182],[163,60,183],[154,30,190],[134,19,180],[92,30,128],[45,62,70],[14,86,38],[-2,93,28],[-20,90,16],[-44,78,-6],[-62,66,-18],[-64,58,-19],[-58,58.5,-22]],2.3,cm);const p=G(g,177.5,62,181.8);put(p,rb(13,7,10,2.5,cm,.6),0,0,-5);const q=G(g,-56.2,59.5,-24.6);q.rotation.z=-.72;put(q,rb(6.2,11.5,12,2.5,cm,.6),0,0,-2.4);pt('lcable',g,{zoom:9,at:[60*S,55*S,85*S],n:[.1,.2,1]})}}

/* ================= microphone holder ================= */
{const hm=k.mat('#101112',{roughness:.62}),H=G(KIT);k.extra('mic',H);const C=[-56,190.5],Z0=14,Z1=44,rg=(a,b,z0,z1,p0,p1,m)=>{const q=[];for(let i=0;i<=28;i++){const t=p0+(p1-p0)*i/28;q.push([C[0]+a*Math.cos(t),C[1]+a*Math.sin(t)])}for(let i=28;i>=0;i--){const t=p0+(p1-p0)*i/28;q.push([C[0]+b*Math.cos(t),C[1]+b*Math.sin(t)])}return put(H,plate(q,z1-z0,m,.4),0,0,z0)};
 const up=rg(18.2,15,Z0,Z1,.12,PI+.05,hm),lo=rg(18.2,15,Z0,Z1,PI+.08,2*PI+.08,hm);for(const t of [.95,2.19,4.09,5.33]){const b=rb(6,3.5,29,1,rub,.4);b.rotation.z=t+PI/2;put(H,b,C[0]+13.8*Math.cos(t),C[1]+13.8*Math.sin(t),Z0+.5)}
 {const p=k.mesh(new T.CylinderGeometry(2.2*S,2.2*S,30*S,16),hm);p.rotation.x=PI/2;put(H,p,-73.2,190.5,29);const bs=loft([[14.5,0],[43.5,0]].map(([z])=>[[-72.5,186],[-71.5,175],[-69,173],[-43,173],[-40.5,175],[-39,186],[-45,178.5],[-56,174.5],[-67,178.5]].map(([x,y])=>[x,y,z])),hm,{crease:30});H.add(bs);
  const ear=loft([[18,.8],[19,0],[39,0],[40,.8]].map(([z,e])=>[[-41,199-e],[-37,199-e],[-30-e,196],[-29-e,190],[-29-e,185],[-37,180+e],[-41,179+e]].map(([x,y])=>[x,y,z])),hm,{crease:30});H.add(ear);put(H,box(12.5,.5,21.5,bd2),-35,190.4,29);const sk=F(H,-35.5,198.5,29,[-1,0,0],[0,0,1]);sk.add(cyl(2.5,4,nik));put(sk,knurl(5,7,22),0,0,3);pt('mlock',sk,{zoom:5,n:[.2,.7,-.6]})}
 /* sprung frame with rubber bands */
 put(H,rb(17,8,22,1,hm,.5),-56,169,18);put(H,rb(13,8,16,1,hm,.5),-56,162.5,21);put(H,rb(30,7,30,1.5,hm,.6),-56,153.5,14);for(const z of [11.5,45])for(const y of [167.5,155.5])tube(H,[[-71,y+3,z],[-56,y+(y>160?-1:4),z],[-41,y+3,z],[-37.8,y,z],[-41,y-3,z],[-56,y+(y>160?-4:0),z],[-71,y-3,z],[-74.2,y,z]],1.5,rub,1);for(const z of [13,43])for(const x of [-71,-41])for(const y of [167.5,155.5]){const c=cyl(2.3,4,hm);put(H,c,x,y,z-2)}
 const ar=loft([[18,.6],[19,0],[33,0],[34,.6]].map(([z,e])=>[[-41,150+e],[-41,155-e],[-30,152.5-e],[-19,143.5-e],[-12.5,143.5-e],[-12.5,135+e],[-33,135+e],[-34,141],[-37,147+e]].map(([x,y])=>[x,y,z])),hm,{crease:30});H.add(ar);{const q=F(H,-33.5,139.5,26,[0,0,1],[0,1,0]);q.rotation.set(0,-PI/2,0);q.add(cyl(3.6,1.5,nik));const h=k.mesh(new T.CylinderGeometry(1.9*S,1.9*S,.2*S,6),flat('#050506'));h.rotation.x=PI/2;put(q,h,0,0,1.5)}
 {const c=k.mesh(new T.TorusGeometry(4*S,.8*S,8,24,PI*1.55),hm),g=G(H,-55.5,144.3,29);c.rotation.z=1.6;g.add(c);put(g,rb(3,8,8,.8,hm,.3),4.2,1,-4);pt('mclamp',g,{zoom:5,n:[-.4,-.1,1]})}
 pt('micholder',up,{zoom:7,n:[-.4,.2,1]});pt('micholder',lo)}

/* ================= camera grip on the rosette ================= */
{const GR=G(cam);k.extra('grip',GR);const T0=[[69.5,87,103,3,19],[69,85,105.5,0,22],[67.5,82.5,108,-4,25.5],[65,80,110.5,-8.5,29],[60,77.5,113.5,-14.5,33],[54,76,115.7,-20,36],[48,76,117,-26,38],[43.5,77,117.8,-29.3,38.5],[41.5,78,118.2,-30.3,38.5],[39.5,79.5,118.3,-29.8,38.5],[36,82.5,118.4,-28,38.5],[30,84.3,118.6,-25.8,40],[20,84.5,119,-26.5,43],[10,84.5,119,-28.3,44.5],[0,84.5,119,-28.8,45],[-20,84.7,118.7,-29,45],[-38,85,118,-29,44.5],[-44,85.5,117.3,-26.5,44],[-50,90.5,116.3,-18.5,43],[-56,97,115.3,-10,41],[-61.5,103,114.3,-2,38.5],[-63.3,105.5,113,2,36]];
 const sec=([y,a,b,f,r],N=56)=>{const p=[],cw=(a+b)/2,cu=(f+r)/2,hw=(b-a)/2,hu=(r-f)/2,e=2/(y>45?2.35:2.9);for(let i=0;i<N;i++){const t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t);p.push([-(cw+hw*Math.sign(c)*Math.pow(Math.abs(c),e)),y,-(cu+hu*Math.sign(s)*Math.pow(Math.abs(s),e))])}return p};
 const up=T0.slice(0,10),lw=T0.slice(9),us=loft(fine(up.map(q=>sec(q)),2),blk,{crease:60}),ls=loft(fine(lw.map(q=>sec(q)),2),leather,{crease:60});uvs(ls,(x,y,z)=>[Math.atan2(z+8,x+101)*24,y]);GR.add(us);GR.add(ls);pt('grip',us,{zoom:9,at:[-98*S,10*S,-8*S],n:[-.6,.15,1]});pt('grip',ls);
 {const g=loft([41.3,40.3,39.3].map((y,i)=>sec([y,77.5+i,118.7-(i%2?0:.4),-30.7,38.9])),blk,{crease:40});GR.add(g);pt('grip',g)}
 k.scene.updateMatrixWorld(true);const os=(p,d,up=[0,1,0],l=0)=>{const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects([us,ls],false)[0];if(!h){console.log('no grip surface',p);return G(GR,...p)}const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,l);return F(GR,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
 /* front: REC and Grip 3, dial on top */
 {const r=os([-94.5,50.5,80],[0,0,-1],[0,1,0],-.6);r.add(ring(6.6,5.5,.9,blk));r.add(cyl(5.4,2,red,{top:5}));put(r,txt('REC',1.9),0,0,2.06);pt('grec',r,{zoom:5});const b=os([-107.5,46.8,80],[0,0,-1],[0,1,0],-.4);b.add(rnd(b,0,0,0,3.2,3,{h:2.4}));pt('g3',b,{zoom:5});
  const d=os([-96,90,5.5],[0,-1,0],[0,0,-1],-4.6),w=k.mesh(new T.CylinderGeometry(7.2*S,7.2*S,4.2*S,44),btn),o=G(d);w.rotation.z=PI/2;const q=new T.Group;q.add(w);for(let i=0;i<40;i++){const a=i/20*PI,c=box(4.3,.55,.8,bd2);c.rotation.x=a;put(q,c,0,-7.2*Math.sin(a),7.2*Math.cos(a))}o.add(q);put(d,frame(7.5,17,.8,1.4,2.5,blk),0,0,4.3);S1.push(s=>q.rotation.x=(s.gd||0)*.2);pt('gdial',d,{zoom:5,n:[0,-.4,1],at:[0,0,7*S]})}
 /* rear: 1, 2, joystick */
 for(const [w,y,n,id] of [[86,51.5,1,'g1'],[91.6,61.5,2,'g2']]){const b=os([-w,y+18,-90],[0,-.32,1],[0,1,0],-.6);b.add(rnd(b,0,0,.3,3.4,n));pt(id,b,n==1?{zoom:5,az:.91,el:.3}:{zoom:5,az:.44,el:0})}
 {const j=os([-102.5,50.5+18,-90],[0,-.32,1],[0,1,0],-1.2);j.add(cyl(8.3,1.8,blk,{top:7.6}));j.add(ring(6.8,6.2,2.1,bd2));const m=k.mat('#54585b');for(let i=0;i<4;i++){const a=i*PI/2,t=plate([[-.6,-.4],[.6,-.4],[0,.6]],.05,m,0);t.rotation.z=a-PI/2;put(j,t,5.3*Math.cos(a),5.3*Math.sin(a),1.83)}put(j,cyl(4,1.8,btn,{top:3.7}),0,0,1.7);put(j,ring(3.7,2.3,2.3,btn),0,0,1.7);put(j,cyl(2.3,.1,'#1d1f22'),0,0,3.5);pt('gjoy',j,{zoom:5})}
 /* knurled ring of the mount screw, rosette, screw */
 {const d=G(GR,-85,0,-21.5);d.rotation.y=PI/2;const kr=G(d);kr.add(cyl(19.5,1.5,blk));put(kr,cyl(21.3,8.2,btn,{seg:72,top:20.8}),0,0,.8);for(let i=0;i<84;i++){const a=i/42*PI,b=box(.8,.75,7.4,blk);b.rotation.z=a;put(kr,b,21.3*Math.cos(a),21.3*Math.sin(a),4.9)}pt('gscrew',kr,{zoom:6,at:[0,20*S,5*S],n:[-1,.5,.4]});
  const c=G(d,0,0,9);c.add(cyl(18.5,2.5,blk));pt('grip',c);const r=G(d,0,0,11.5);r.add(ring(16.2,9.4,2.5,brz));r.add(cyl(9.5,1.7,brz));for(let i=0;i<72;i++){const a=i/36*PI,t=plate([[-.62,0],[.62,0],[0,1.3]],6.5,brz,0),q=new T.Group;t.rotation.x=PI/2;put(q,t,0,3.25,0);const o=new T.Group;put(o,q,0,12.75,2.45);o.rotation.z=a;r.add(o)}pt('grosette',r,{zoom:6,n:[-.5,.5,.6]})}
 /* connection cable and plug */
 {const cm=k.mat('#0d0e0f',{roughness:.6}),g=G(GR);tube(g,[[-88,-31,-30],[-81,-36,-35],[-76,-40,-44],[-71,-41,-56],[-67,-42,-62],[-64.8,-45,-65]],2,cm);for(let i=0;i<4;i++){const c=k.mesh(new T.CylinderGeometry((3-.2*i)*S,(3-.2*i)*S,1.3*S,16),cm);c.rotation.z=.8;put(g,c,-86.5+i*1.7,-31.8-i*1.4,-30.8-i*1)}pt('gcable',g,{zoom:6,at:[-76*S,-39*S,-45*S],az:-2.62,el:-.05});const p=F(GR,-63.6,-52,-67.8,[.44,0,.9],[0,1,0]);put(p,rb(6.2,17,7.5,1.8,cm,.6),0,1,0);pt('gplug',p,{zoom:5.5,az:-1.5,el:.09})}
 /* grip belt (width and curve judged by eye from the photos) */
 {const BG=G(GR),lb=G(GR,-120.3,43,-30);put(lb,frame(16,13,3.5,2,1.5,blk),0,0,0).rotation.y=-PI/2;pt('belt',lb);
  const Y=[[47,126,7,24],[46,126.7,12,29],[42,129.5,6,34],[34,134,0,39.5],[22,139.5,-5,43],[8,143,-7.5,45],[-6,144.3,-7.5,45],[-20,143,-5.5,44],[-34,139,-1,42],[-46,133,6,39.5],[-54,127,13,37],[-58,123,18,34]],N=10;
  const rows=fine(Y.map(([y,w,a,b])=>{const p=[];for(let i=0;i<=N;i++){const f=i/N*2-1;p.push([-(w-3.8*f*f),y,-((a+b)/2+(b-a)/2*f)])}for(let i=N;i>=0;i--){const f=i/N*2-1;p.push([-(w-3.8*f*f-4.2*(1-.75*f*f)),y-.4,-((a+b)/2+(b-a)/2*f*.97)])}return p}),2);const pad=loft(rows,k.mat('#0d0e0f',{roughness:.5}),{crease:55});BG.add(pad);
  const st=(L0,r=.22)=>tube(BG,L0,r,k.mat('#26292c'));for(const s of [0,1])st(Y.slice(1,-1).map(([y,w,a,b])=>[-(w-3.8*.77+.1),y,-(s?b-(b-a)*.06:a+(b-a)*.06)]));
  const wn=F(BG,-142.9,-6,-19,[0,0,1],[0,1,0]);wn.rotation.set(0,-PI/2,0);put(wn,rb(24,50,.6,9,dk,.1),1,0,.6);put(wn,frame(26,52,1.1,1.8,10,blk),1,0,.6);put(wn,rb(15,46,1,1,bd2,.2),1,0,1.1);put(wn,frame(17.5,22,2.6,2.6,2,blk),1,-2,1.5);put(wn,rb(17.5,3,2.6,1,blk,.3),1,-2,1.7);
  const ribbon=(L0,w)=>{const q=L0.map(([x,y,z],i)=>{const a=L0[Math.max(0,i-1)],b=L0[Math.min(L0.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*.8,ny=dx/l*.8;return [[x+nx,y+ny,z-w/2],[x+nx,y+ny,z+w/2],[x-nx,y-ny,z+w/2],[x-nx,y-ny,z-w/2]]});const o=loft(fine(q,3),k.mat('#101113',{roughness:.85}),{crease:40});BG.add(o)};ribbon([[-120.3,41.5,-30],[-121.5,47,-30],[-124,49.5,-28],[-128,47.5,-25],[-131.5,41,-23]],13);ribbon([[-113.5,-61,-27],[-116,-63.3,-27],[-120,-62,-27],[-124,-57,-26],[-128.5,-51,-25]],13);
  pt('belt',BG,{zoom:9,n:[-1,.15,.1],at:[-136*S,-2*S,-20*S]})}}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={accmount:[.05,1,-.6],top14:[.05,1,-.6],power:[1,1,.1],hshoe:[0,1,.4],mfshoe:[0,1,-.6],shoecover:[0,1,-.6],hook:[1,.7,.3],h14:[.2,1,-.5],focal:[1,.5,.2]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
