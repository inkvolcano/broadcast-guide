/* Canon EOS C80: 3D model. All sizes are in mm, measured from the dimension drawings in the instruction manual (p. 254-256). Labels, colours and finish follow the maker's product photos and the part pictures on p. 11-16.
   Scale: 1 unit = 18.2 mm (S = 0.055 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the terminals is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C80_BUILD=k=>{
const T=k.T,S=.055,PI=Math.PI;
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
const cam=G(k.scene,19,-5,33);
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* side with the terminals: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* grip side: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 U=F(cam,0,0,0,[-1,0,0],[0,0,1]),        /* top, read from behind: local x = w, y = -u, z = height */
 B=F(cam,0,0,0,[1,0,0],[0,0,1]);         /* underside: local x = x, y = -u, z = -height */
const pt=(id,o,x)=>k.part(id,o,x);
/* grained covering of the grip and the plate around the lens mount */
const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#3a3a3a';g.fillRect(0,0,512,512);let q=7;const rn=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<2600;i++){const x=rn()*512,y=rn()*512,r=6+rn()*9,a=rn()*PI,e=.55+rn()*.45;for(const dx of [-512,0,512])for(const dy of [-512,0,512]){if(x+dx<-20||x+dx>532||y+dy<-20||y+dy>532)continue;g.save();g.translate(x+dx,y+dy);g.rotate(a);g.scale(1,e);const f=g.createRadialGradient(0,0,0,0,0,r);f.addColorStop(0,'#d8d8d8');f.addColorStop(.6,'#b0b0b0');f.addColorStop(.92,'#606060');f.addColorStop(1,'#2a2a2a');g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t})();
const lea=k.mat('#0b0c0d',{roughness:.68,metalness:.05});const leather=lea.clone();leather.bumpMap=grain;leather.bumpScale=.035;leather.side=T.DoubleSide;leather.shadowSide=T.BackSide;
/* texture coordinates from the position: ax names the two axes used, one repeat per `per` mm */
const uvs=(o,f,per=34)=>{const p=o.geometry.attributes.position,a=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const [s,t]=f(p.getX(i)/S,p.getY(i)/S,p.getZ(i)/S);a[2*i]=s/per;a[2*i+1]=t/per}o.geometry.setAttribute('uv',new T.BufferAttribute(a,2));return o};

/* ================= camera body in front of the rear unit ================= */
/* front surface: distance u at (x, y). The part around the mount lies back, the brow above it and the lip below it stand forward. */
const PY=[[-64,-7.2],[-60,-8.3],[-54,-7.8],[-46.5,-6],[-42,-3],[-38,0],[-33,1.6],[-26,2.5],[20,2.6],[30,2.2],[38,1.4],[44,0],[48,-2.5],[53,-6],[60,-4],[65,-1.8],[68,.6],[70,2.8],[71.5,6]],
 CL=[[0,0],[18,.6],[24,2],[35,4.6],[44,7.8],[50,10.6],[55,14],[58,17],[60,20.5]],CM=[[0,0],[35,0],[44,.6],[50,2.4],[55,4.8],[58,6.8],[60,10]],CG=[[0,0],[18,.6],[24,2],[35,5],[45,8],[60,10]],
 SB=[[-64,46],[-62,52.5],[-58,57],[-52,59.5],[-46,60],[40,60],[43,59.6],[46,58.5],[49,56.5],[51,53],[52.5,49],[55,42.5],[57,37.5],[60,32.5],[63,27.7],[66,23.2],[68,20.5],[70,18.8],[71.5,17.5]],
 SG=[[-64,54],[55.5,54],[56.5,49],[57.5,43],[59.5,38],[62,32],[65,25.5],[67.5,21.5],[70,18.8],[71.5,17.5]],
 TP=[[0,71.5],[17.5,71.5],[18.8,70],[23.2,66],[27.7,63],[32.5,60],[37.5,57],[42.5,55],[49,52.5],[53,51],[56.5,49],[58.5,46],[60,43]],TG=[[0,71.5],[17.5,71.5],[18.8,70],[25.5,65],[32,62],[38,59.5],[43,57.5],[49,56.5],[60,56]];
const uf=(x,y)=>{const a=Math.abs(x),p=at(PY,y),m=Math.max(0,Math.min(1,(p+(y>0?6:8))/8.6)),lip=at(x>0?CL:CG,a),c=lip+(at(CM,a)-lip)*(y>53?0:m);let r=0;if(a>17.5){const d=at(x>0?TP:TG,a)-y,q=Math.max(0,1-d/11);r=9*q*q*Math.min(1,(a-17.5)/8)}return p+c+r};
{const ys=[-64,-63.2,-62,-60,-57,-54,-50,-46.5,-44,-42,-40,-38,-35.5,-33,-29,-26,-22,-17,-10,0,10,20,25,30,34,38,41,43,44.5,46,47.5,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,70.8,71.5],N=56;
 const RX=[45.5,-29.5],REAR=55.9;
 const rows=ys.map((y,r)=>{const e=y<-63.9?2.2:y<-63?.7:0,xb=at(SB,y)-e,xg=-at(SG,y)+e,p=[];for(let i=0;i<=N;i++){const x=xg+(xb-xg)*i/N;p.push([x,y,-(Math.min(50,uf(x,y))+e)])}
  /* down the sides and along the back */
  const ub=y>57?Math.max(24,56-(y-57)*.95):REAR;const u1=-p[N][2],u0=-p[0][2];for(const t of [.33,.66,1])p.push([xb,y,-(u1+(ub-u1)*t)]);for(const x of RX)p.push([Math.max(xg+.5,Math.min(xb-.5,x)),y,-ub]);for(const t of [1,.66,.33])p.push([xg,y,-(u0+(ub-u0)*t)]);return p});
 /* holes: the lens throat and the battery compartment */
 const main=loft(rows,blk,{crease:48,open:p=>(-p[2]>REAR-.1&&p[0]<45.6&&p[0]>-29.6&&p[1]<=-17&&p[1]>=-60)||(Math.hypot(p[0],p[1])<33&&-p[2]<12)});cam.add(main);pt('body',main,{zoom:15,n:[.4,.3,1]})}

/* patch that follows the front surface between a circle and an outline around it */
const poly=(th,q)=>{const c=Math.cos(th),s=Math.sin(th);let R=0;q.forEach(([x1,y1],i)=>{const [x2,y2]=q[(i+1)%q.length],dx=x2-x1,dy=y2-y1,D=c*dy-s*dx;if(Math.abs(D)<1e-9)return;const r=(x1*dy-y1*dx)/D,t=(x1*s-y1*c)/D;if(r>0&&t>=-1e-6&&t<=1+1e-6)R=Math.max(R,r)});return R};
const round=(q,n=2)=>{for(let k0=0;k0<n;k0++)q=q.flatMap((a,i)=>{const b=q[(i+1)%q.length];return [[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});return q};
{const q=round([[47.5,35],[44,41],[34,46],[21,51.5],[19.5,51.7],[0,52.3],[-19.5,51.7],[-21,51.5],[-34,46],[-44,41],[-47.5,35],[-47.8,0],[-47.8,-32],[-44.5,-39],[-34,-43.8],[-21,-46.6],[-19,-46.8],[19,-46.8],[21,-46.6],[34,-43.8],[44,-39],[47,-32],[47.5,0]],2),n=180,rs=[];
 for(const [t,o,cut] of [[0,-.9,0],[.15,-.9,0],[.35,-.9,0],[.55,-.9,0],[.75,-.9,0],[.9,-.9,0],[1,-.9,.8],[1,-.55,.2],[1,.6,0]]){const r=[];for(let i=0;i<n;i++){const a=i/n*2*PI,Rp=poly(a,q)-cut,d=33.5+(Rp-33.5)*t,x=d*Math.cos(a),y=d*Math.sin(a);r.push([x,y,-(uf(x,y)+o)])}rs.push(r)}
 const p=loft(rs,leather,{c0:0,c1:0,crease:40});p.material=leather;uvs(p,(x,y)=>[x,y]);cam.add(p);pt('body',p)}

/* ================= grip ================= */
const gF=[[53,0],[55,0],[57,.33],[59,.58],[62,.77],[66,.9],[70,.97],[75,1],[80,.98],[86,.87],[91,.68],[95,.42],[98,.04]],
 gU=[[-64,-13],[-62.5,-15],[-60,-16],[-41,-20.3],[8,-20.3],[12,-18.5],[16,-17.2],[25,-17.2],[28,-18.5],[31,-22],[33.5,-25],[36.5,-25],[40,-23],[45,-19],[50,-14.5],[53,-9],[55,-4],[57,0],[58,3],[59.2,7],[60,12]],
 gR=[[-64,39],[-62,41],[-48,48],[0,48.5],[12,49],[28,50],[36,51],[47,49.5],[55,48],[58,46.5],[60,43]],
 gW=[[-64,91.5],[-62.5,92.5],[-41,98],[38,98],[41,97.3],[45,96.2],[50,94],[53,91.8],[55,89.5],[57,86],[58.3,82],[59.2,77],[60,71]];
/* one section across the grip: along the front from the body outwards, round the outside and back along the rear */
const gsec=(y,o=0,wi=52)=>{const W=at(gW,y)+o,f=at(gU,y)-o,b=at(gR,y)+o,p=[],n=26,s=(W-wi)/(98-wi),fu=Math.max(2.5,f);for(let i=0;i<=n;i++){const t=i/n,w0=53+(98-53)*(1-Math.cos(t*PI/2))*0+45*t,q=at(gF,w0);p.push([-(wi+(w0-53)/45*(W-wi)),y,-(fu+(f-fu)*q)])}
 for(const [a,c] of [[0,.1],[0,.4],[0,.7],[0,.84]])p.push([-(W+a),y,-(fu+(b-fu)*c)]);for(let i=1;i<=6;i++){const t=i/6*PI/2;p.push([-(W-8+8*Math.cos(t)),y,-(b-8+8*Math.sin(t)+0)])}for(const w of [80,70,60])p.push([-(wi+(w-53)/45*(W-wi)),y,-b]);p.push([-wi,y,-b]);return p};
/* smooth the outline between the listed points of the section */
{const cap=loft([33.2,34,36.5,38,40,42,44,46,48,50,51.5,53,54,55,56,57,58,58.6,59.2,59.7,60].map(y=>gsec(y)),blk,{crease:34});cam.add(cap);pt('grip',cap,{zoom:11,n:[-.6,.35,1],at:[-80*S,0,10*S]});
 const mid=loft([-41,-40.7,-38,-36,-30,-20,-10,0,4,7,8,10,12,14,16,20,25,27,28,29.5,31,32.3,33.2].map((y,i)=>gsec(y,y<-40.8?-.6:0)),leather,{crease:40,c0:0,c1:0,open:p=>p[1]<=7.001&&p[1]>=-36.001&&-p[2]<2.6&&-p[0]>80});mid.material=leather;{const Q=new Map,ar=y=>{const e=y<-40.8?-.6:0,h=y.toFixed(1);if(!Q.has(h)){const r=gsec(y,e);let t=0;Q.set(h,r.map((p,i)=>(i&&(t+=Math.hypot(p[0]-r[i-1][0],p[2]-r[i-1][2])),[p[0],p[2],t])))}return Q.get(h)};uvs(mid,(x,y,z)=>{let b=1e9,t=0;for(const q of ar(y)){const d=(q[0]-x)**2+(q[1]-z)**2;if(d<b){b=d;t=q[2]}}return [t,y]})};cam.add(mid);pt('grip',mid);
 const ft=loft([-64,-63.6,-62.5,-60,-52,-46,-42,-41.2,-41].map((y,i)=>gsec(y,i==0?-1.2:i==1?-.4:0)),blk,{crease:34});cam.add(ft);pt('grip',ft)}
/* thin lid that follows the grip, from w0 on the front round to u1 on the outside */
const lid=(ys,w0,u1,o,t,m)=>{const row=(y,e)=>{const r=gsec(y,e),W=Math.max(...r.map(p=>-p[0])),f=r.slice(0,27).filter(p=>-p[0]>=w0);let a=[];if(f.length){const i=r.indexOf(f[0]),A=r[i-1],B=f[0],q=(w0+A[0])/(A[0]-B[0]);a.push([-w0,y,A[2]+(B[2]-A[2])*q])}if(u1<0){const g=f.filter(p=>-p[2]<=u1),n=f[g.length]||f.at(-1),l=g.at(-1),q=(u1+l[2])/((l[2]-n[2])||1);return [...a,...g,[l[0]+(n[0]-l[0])*q,y,-u1],[l[0]+(n[0]-l[0])*q-.01,y,-u1-.01]]}a=[...a,...f.slice(0,-1),[-(W-.3),y,-(-f.at(-1)[2]<u1?Math.max(-f.at(-1)[2],-2):u1)],[-W,y,-(u1-.01+1)*1]];a[a.length-1][2]=-u1;return a};
 return loft(ys.map(y=>{const a=row(y,o),b=row(y,o-t);return [...a,...b.reverse()]}),m,{crease:38})};
/* smooth strip on the outside of the grip */
{const o=[[-28.5,33],[-28.5,-37],[-24.7,-41],[-11.8,-41],[-8,-37],[-8,33]],p=plate(o,.5,blk,.15);put(R,p,0,0,97.7);pt('grip',p);
 for(let i=0;i<8;i++){const u=26.5-i*2.37;const cut=u>11&&u<21,rib=(a,b)=>put(R,rb(1.15,b-a,.55,.55,blk,.2),-u,(a+b)/2,98);if(cut){rib(u>13&&u<19?9:6.5,24.5);rib(-36,u>13&&u<19?-8:-5.5)}else rib(-36,24.5)}
 const g=G(R,-16,.5,98);g.add(plate([[-4.3,2.5],[-1.8,8],[1.8,8],[4.3,2.5],[4.3,-2.5],[1.8,-8],[-1.8,-8],[-4.3,-2.5]].reverse(),.9,bd2,.2));for(const y of [5.9,-5.9])scr(g,0,y,.9,1.7,k.mat('#5b5650',{metalness:.7,roughness:.45}));g.add(ring(3.9,3.175,1.3,nik));put(g,cyl(3.175,.2,'#000'),0,0,.92);pt('sidehole',g,{zoom:6});
 {const q=plate([[-43,33.1],[-5,33.1],[-5,31],[-8.2,27.7],[-29,27.7],[-31,28.7],[-43,28.7]].reverse(),.5,blk,.15);put(R,q,0,0,97.72);pt('grip',q)}
 for(const [u,y,w] of [[11,32,97.9],[13,-50,94.9]]){const s=scr(R,-u,y,w,1.8,bd2);if(y<0)s.rotation.x=-.26}}

/* find the surface: start point and direction in mm, up = direction of the print. Returns a group that lies on the surface. */
const RC=new T.Raycaster,solid=[];const resolid=()=>{solid.length=0;cam.children.forEach(o=>o.isMesh&&solid.push(o))};resolid();
const snap=(p,d,up=[0,1,0],lift=0)=>{k.scene.updateMatrixWorld(true);const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects(solid,false)[0];if(!h){console.log('no surface',p,d);return G(cam,...p)}
 const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone();if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,lift);return F(cam,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
const S1=[];/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring, with its number */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.3,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.3,btn,{top:r-.35}));if(o.red){const c=ring(r-.35,r-.9,.14,red);put(b,c,0,0,1.28)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.3);if(s){const t=txt(s,o.h||2.7);t.rotation.z=o.rot||0;put(b,t,0,0,1.42)}return g};

/* ================= lens mount ================= */
{const m=G(cam);lathe(m,[[4,38.6],[.7,38.5],[.5,38.2],[.5,36],[1.3,35.9],[1.3,34.8],[.9,34.6],[.9,33.9]],bd2);
 const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.5,33.9],[.2,33.9],[0,33.6],[0,27.3],[.3,27],[2,27]],sil);pt('mount',sr,{zoom:9,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.5,27],[1.5,25.8],[3,25.7],[9,25.2],[9.5,24.3],[19.5,24.3]],dk);
 for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3+.5,g=G(m);for(let j=-6;j<=6;j++){const q=a+j*.045;const b=box(1.8,1.3,1.1,sil);b.rotation.z=q;put(g,b,26.2*Math.cos(q),26.2*Math.sin(q),-2.4)}}
 for(const [x,y] of [[18.5,23],[-18.5,23],[25,-16],[-25,-16],[0,-30]])scr(m,x,y,-.05,1.9,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,rb(1.5,3.6,.25,.7,red,0),0,30,0);pt('index',ix,{zoom:5.5});
 const pin=G(m,29.5,0,0);pin.add(ring(1.9,1.2,.12,dk));pin.add(cyl(1.15,1.1,sil,{top:.8}));pt('lockpin',pin,{zoom:5.5});
 for(const x of [1,-1])for(const y of [1,-1]){const g=G(m,x*30.5,y*25,-3.5);g.rotation.z=Math.atan2(y*25,x*30.5);g.add(rb(11,9.5,2.6,3.2,blk,.5));g.add(ring(2.7,1.4,3,bd2));const h=k.mesh(new T.CylinderGeometry(1.5*S,1.5*S,.2*S,6),dk);h.rotation.x=PI/2;put(g,h,0,0,2.62)}
 const c=G(m);for(const [x,y] of [[-12.5,-18.7],[-10.2,-20],[-8.1,-21],[-5.6,-21.9],[-2.2,-22.4],[0,-22.5],[2.3,-22.4],[4.5,-22],[6.7,-21.5],[8.8,-20.8],[10.9,-19.8],[12.8,-18.5]])put(c,cyl(.7,1.2,gold,{top:.5}),x,y,-5.5);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-128+i*76/20)*PI/180;a.push([24.3*Math.cos(t),24.3*Math.sin(t)]);b.unshift([20.3*Math.cos(t),20.3*Math.sin(t)])}put(c,plate([...a,...b],4,dk,.1),0,0,-9.6)}pt('contacts',c,{zoom:6,at:[0,-21*S,-4*S],n:[0,.1,1]});
 /* light trap and sensor. The sensor lies in the focal plane, 20 mm behind the mount. */
 const w=rb(50,50,.5,2,dk,0);put(m,w,0,0,-20.6);const tr=G(m,0,0,-19.5);tr.add(frame(44,32,1.5,2.8,1,dk));
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18}),sn=box(36.2,19.1,.3,sm);sn.material=sm;put(m,sn,0,0,-20+.15);pt('sensor',sn,{zoom:7,n:[0,0,1]});
 const gl=k.mesh(new T.PlaneGeometry(38*S,26*S),new T.MeshStandardMaterial({color:0x061018,transparent:true,opacity:.35,roughness:.05,metalness:.3}));gl.castShadow=false;put(m,gl,0,0,-19.2);
 const cp=G(m,0,0,.2),cb=new T.Group;cb.add(cyl(35.5,5.5,k.mat('#17181a',{roughness:.7}),{top:34.5,seg:80}));put(cb,ring(30,29,.5,bd2),0,0,5.5);for(let i=0;i<72;i++){const a=i/36*PI,b=box(1,1.2,4.5,blk);b.rotation.z=a;put(cb,b,35.3*Math.cos(a),35.3*Math.sin(a),2.5)}cp.add(cb);pt('bodycap',cb,{zoom:9});k.extra('cap',cp)}
/* lens release */
{const g=G(cam,0,0,-2.6),mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])];const o=mir([[36,12],[38,12],[45.5,9.8],[48.5,8],[50.3,5.5],[51,2.5]]).reverse();g.add(plate(o,2.6,blk,.7));const b=G(g,0,0,1.3);b.add(plate(mir([[37.5,6.8],[43.5,5.6],[45.4,4.4],[46.3,2]]).reverse(),2.7,btn,.7));pt('release',g,{zoom:6,at:[43*S,0,2*S],n:[.5,.1,1]})}
/* front: assignable buttons 11 and 12, microphone, lamp */
{for(const [x,n,id] of [[-28,11,'b11'],[28,12,'b12']]){const g=snap([x,-55,40],[0,0,-1],[0,1,0],-.3),q=G(g);q.add(cyl(7.2,1.3,blk,{top:6.5}));q.add(rnd(q,0,0,1.1,4.9,n,{red:n==11,h:3}));pt(id,q,{zoom:5})}
 const a=snap([39,-49.5,40],[0,0,-1],[0,1,0],.15);a.add(txt('AF LOCK',2.1));
 const m=snap([37,32,40],[0,0,-1],[0,1,0],.1);m.add(rb(3.6,2.2,.25,1.05,blk,.05));put(m,rb(2.6,1.2,.1,.55,dk,0),0,0,.22);pt('mic',m,{zoom:5});
 const e=snap([43.3,47.3,40],[0,0,-1],[0,1,0],.1);e.add(rb(7,7,.2,.8,k.mat('#a80805',{roughness:.45}),.05));put(e,txt('C',4.5),0,0,.24);const e2=snap([34.5,50.2,40],[0,0,-1],[.35,1,0],.12);e2.add(txt('EOS',3));
 /* power and tally lamp: a curved strip on the shoulder */
 const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),q=[[10.3,40.7,1.1],[11.5,41.8,1.5],[13,42.7,1.6],[15,43.3,1.6],[17,43.5,1.6],[18.6,43.5,1.6],[19.4,43.4,.7]].map(([u,y,h])=>[y+h,y-h].map(v=>{const g=snap([85,v+6,-u],[-1,-.25,0]);return [g.position.x/S,g.position.y/S,g.position.z/S]})),sg=new T.Group,l=loft(q.map(([a,b])=>[[a[0]-1,a[1],a[2]],[a[0]+.45,a[1]+.1,a[2]+.2],[b[0]+.55,b[1]-.1,b[2]+.2],[b[0]-1,b[1],b[2]]]),blk,{crease:60});l.material=lm;l.userData.ink=1;sg.add(l);cam.add(sg);pt('lamp',sg,{zoom:5.5,n:[1,.35,.6],at:[58*S,43*S,-15*S]});
 S1.push(s=>{const [l,q]=(s.tl||'On|Power/Media/Tally In (PGM)').split('|'),red=s.rec&&q!='Tally In (PGM)'||s.tally=='PGM'&&q!='REC';lm.color.set(s.pw==null||!s.pw||l=='Off'?'#6b7073':red?'#ff2a1c':/^Power/.test(q)?'#2ee05c':'#6b7073')})}

/* ================= grip: REC, front dial, buttons on top ================= */
{const top=(id,g,o)=>pt(id,g,o||{zoom:5});
 const r=snap([-73,44.5,60],[0,0,-1],[0,1,0],-.2);r.add(ring(7.5,6.2,1,blk));r.add(cyl(5.9,2.6,red,{top:5.1}));top('rec',r);
 const t=snap([-86.3,43.5,60],[0,0,-1],[0,1,0],-.2);t.add(rnd(t,0,0,0,3.5,10,{h:2.5}));top('b10',t);
 /* front dial: a wheel across the grip */
 const wh=G(cam,-72.5,44.7,5.2),w=new T.Group;const c=cyl(10.7,4,btn);c.position.z=-2*S;w.add(c);for(let i=0;i<44;i++){const a=i/22*PI,b=box(.75,1,4.1,bd2);b.rotation.z=a-PI/2;put(w,b,10.9*Math.cos(a),10.9*Math.sin(a),0)}wh.add(w);S1.push(s=>w.rotation.z=(s.fd||0)*.14);top('fdial',wh,{zoom:5,n:[0,1,.35]});
 const dn=(w0,u,l=0)=>snap([-w0,90,-u],[0,-1,0],[0,0,1],l);
 const md=dn(71.5,16.5,-.1);md.add(rnd(md,0,0,0,3.9,''));top('media',md);dn(71.5,8.8,.35).add(txt('MEDIA',1.9));
 const ss=dn(71.5,32,-.1);ss.add(rnd(ss,0,0,0,3.9,''));top('slotsel',ss);dn(71.3,24.8,.3).add(txt('SLOT SELECT',1.7));
 for(const [w0,s] of [[69,'A'],[74.2,'B']]){const b=dn(w0-0,38.7,.15);b.add(rb(2.1,2,.05,.3,k.mat('#dfe3e2'),0));put(b,txt(s,1.4,{color:'#141517'}),0,0,.09)}
 const al=new T.Group;cam.add(al);const lm={A:new T.MeshBasicMaterial({color:'#3a3d3f',toneMapped:false}),B:new T.MeshBasicMaterial({color:'#3a3d3f',toneMapped:false})};for(const [w0,s] of [[69,'A'],[74.2,'B']]){const b=dn(w0,41.8,.1);const q=rb(3.2,1.8,.3,.9,dk,.05);q.material=lm[s];q.userData.ink=1;b.add(q);al.attach(b)}pt('access',al,{zoom:4.5,n:[0,1,-.3],at:[-71.5*S,58*S,-41*S]});
 S1.push(s=>{for(const q of ['A','B'])lm[q].color.set(!s.pw||s.led=='Off'?'#3a3d3f':s.rec&&(s.slot||'A')==q?'#ff2a1c':'#2ee05c')});
 scr(dn(78.7,34.5,0),0,0,0,1.7,bd2)}

/* ================= rear unit ================= */
const EO=[[-53,60],[46,60],[52.5,58.6],[57,54.5],[59.3,47],[59.5,-46],[57.5,-54],[52,-60.3],[44,-63.7],[-53,-63.8]];
const holed=(o,h,d,m,b=.2)=>{const s=k.shape(o.map(([x,y])=>[x*S,y*S]));if(h)s.holes.push(new T.Path(h.map(([x,y])=>new T.Vector2(x*S,y*S))));return k.ext(s,d*S,m,b*S)};
/* these plates are drawn seen from the front, so they are placed on a face that looks forward */
const slab=(o,h,u0,u1,m=blk,b=.3)=>{const p=holed(o,h,u1-u0,m,b);put(cam,p,0,0,-u1);return p};
{const HB=[[45.5,-17],[45.5,-60],[-29.5,-60],[-29.5,-17]],inn=(q,e)=>q.map(([x,y])=>[x-Math.sign(x)*e,y>0?y-(y>50?e:0):y]);
 const g1=slab(EO.map(([x,y])=>[x-Math.sign(x)*(x>0?1.2:0),Math.min(y,55.5)]),HB,55.8,63,blk,0),g2=slab(EO.map(([x,y])=>[x,Math.min(y,57.3)]),HB,63,78);pt('body',g1);pt('body',g2);
 const top=loft([[63,57],[72,60],[77.7,60],[78,59.7]].map(([u,y])=>[[-53,56],[-53,y],[45,y],[51.5,y-1.3],[56,56],[56,55.5]].map(([x,q])=>[x,Math.max(q,55.5),-u])),blk,{crease:25});cam.add(top);pt('body',top);
 /* lower part, with the finger recess beside the battery */
 const HN=[[45.5,-17],[45.5,-24.5],[50,-27],[52.3,-32],[52.3,-44],[50.5,-49.5],[45.5,-52.5],[45.5,-60],[-29.5,-60],[-29.5,-17]];
 const lo=slab([[-53,-2],[57.5,-2],[59,-8],[59.5,-18],[59.5,-46],[57.5,-54],[52,-60.3],[44,-63.7],[-43.5,-63.8],[-43.5,-36],[-53,-36]],HN,78,84);pt('body',lo);
 const dc=slab([[-53,-38],[-57.9,-42.5],[-57.9,-63.6],[-53,-63.8]],null,55.8,78);pt('body',dc);
 /* hinge side */
 for(const [a,b] of [[43.7,60],[-1.8,15.3]]){const o=a>0?[[47.2,43.7],[59.5,43.7],[59.3,47],[57,54.5],[52.5,58.6],[47.2,60]]:[[47.2,-1.8],[57.5,-1.8],[59.5,4],[59.5,15.3],[47.2,15.3]];const s=slab(o.slice().reverse(),null,78,a>0?87:86,blk,.8);pt('body',s)}
 for(const [u,y] of [[75,-1],[73.5,-29],[53,1.5]]){const g=scr(R,-u,y,u>60?53.2:55,1.8,bd2)}
 /* battery compartment */
 const cv=k.mat('#08090a',{roughness:.6}),bx=(w,h,d,x,y,u)=>put(cam,box(w,h,d,cv),x,y,-u);bx(77,44.5,1,8,-38.5,38.5);bx(77,1,41,8,-16.6,58);bx(77,1,41,8,-60.4,58);bx(1,44.5,41,46,-38.5,58);bx(1,44.5,41,-30,-38.5,58);
 const bc=G(E,0,0,39);for(const y of [-24.5,-28.5,-49,-53]){put(bc,rb(7,3.4,.5,1.7,dk,0),-33.5,y,0);for(const x of [35.2,31.9])put(bc,ring(1.2,.6,.8,k.mat('#c9cdca')),-x,y,0)}for(const y of [-33.5,-38.5])put(bc,box(5,2.6,5,nik),-42,y,2.5);put(bc,box(17,3,30,cv),-37,-44,15);put(bc,rb(13,13,.8,.6,k.mat('#15171a'),.1),9.5,-38.5,0);for(const y of [-21.5,-55.5])put(bc,box(55,1.2,1,cv),-1.5,y,.5);for(const y of [-18.5,-59])for(const x of [38,13,-15])put(bc,box(10,1.6,5,cv),-x,y,38);put(bc,box(5,7,3,cv),27,-46.5,20);pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[-8*S,-38*S,2*S]})}

/* face at the rear: local x = w, z = distance behind the mount */
const EF=(p,x,y,u)=>G(p||E,-x,y,u);

/* battery BP-A30N */
{const g=EF(E,9.8,-38.5,38.5);const b=G(g);put(b,rb(69.7,41.5,43.5,2.5,k.mat('#17181a',{roughness:.55}),.6),0,0,1);const fc=G(b,0,0,44.6);put(fc,rb(48,26,.25,1.5,k.mat('#33363a',{roughness:.5}),.05),3,1,0);put(fc,rb(5.5,26,.3,.6,k.mat('#d9dcdb'),.05),-23.5,1,0);const t=new T.Mesh(new T.CircleGeometry(1.5*S,3),flat('#17181a'));t.userData.ink=1;t.rotation.z=PI;put(fc,t,-23.5,1,.42);
 for(let i=0;i<4;i++)put(fc,cyl(.8,.2,k.mat('#c9cdca')),-9+i*4.2,1,.3);put(fc,ring(4.3,3.6,.2,k.mat('#c9cdca')),17.5,1,.3);put(fc,cyl(3.5,.35,k.mat('#24262a')),17.5,1,.3);{const a=txt('CHECK',1.7);put(fc,a,17.5,7.8,.4);put(fc,txt('0',1.8),-13,1,.4);put(fc,txt('100%',1.6),8.6,1,.4)}
 pt('battery',b,{zoom:8,n:[0,.1,1]});k.extra('batt',b,true)}

/* battery release, Ethernet, DC IN */
{const br=G(E,36.3,-45,84);const rec=rb(12,30,.2,1.5,bd2,.05);br.add(rec);const bt=G(br,0,-2,0);bt.add(ring(1,.9,.01,bd2));put(bt,frame(8.5,13.5,.5,.8,2.2,blk),0,0,.1);put(bt,rb(6.4,11.4,1.4,1.7,btn,.4),0,0,.1);const g=G(E,36.3,-47,84);g.attach(bt);pt('battrel',g,{zoom:5.5});put(br,txt('BATTERY\nRELEASE',1.65),0,11,.3);
 const et=G(E,43,-16,84),c=new T.Group;c.add(rb(20,24,3.6,2.8,k.mat('#17181a',{roughness:.7}),.8));{const ic=G(c,0,0,3.68),w=k.mat(ink);for(const [x,y] of [[0,3],[-3.2,-2.6],[0,-2.6],[3.2,-2.6]]){const f=1.9;line(ic,[[x-f/2,y-f/2],[x+f/2,y-f/2],[x+f/2,y+f/2],[x-f/2,y+f/2],[x-f/2,y-f/2]],.3)}line(ic,[[0,2],[0,-1.6]],.3);line(ic,[[-3.2,-1.6],[-3.2,.3],[3.2,.3],[3.2,-1.6]],.3)}
 et.add(c);pt('ethernet',c,{zoom:6});k.extra('open',c,true);
 const j=new T.Group;j.add(rb(19,23,.3,2,pn,0));put(j,rb(15.5,14.5,.8,.5,k.mat('#8f9597',{metalness:.7,roughness:.4}),0),0,1,0);put(j,box(12,8.5,.3,'#000'),0,.5,.7);put(j,box(6.5,3,.3,'#000'),0,-5,.7);for(let i=0;i<8;i++)put(j,box(.45,3,.2,gold),-3.57+i*1.02,2.5,.95);for(const x of [-5.5,5.5])put(j,box(2,1.5,.2,k.mat('#33363a')),x,-5.2,.75);et.add(j);pt('ethernet',j,{zoom:5.5});k.extra('open',j);
 const DP=[[43.5,-36.5],[53,-36.5],[57.6,-42.5],[57.6,-54],[50.5,-63.5],[43.5,-63.5]],d=new T.Group;put(d,plate(DP.slice().reverse(),5.7,k.mat('#17181a',{roughness:.7}),.7),0,0,78.1);put(d,txt('DC IN\n24V',1.9),50.2,-46.5,84);{const s=G(d,50.2,-52.8,84);for(const x of [-3,3]){s.add(put(new T.Group,ring(1.25,1,.02,k.mat(ink)),x,0,0))}s.add(ring(1.35,1.05,.02,k.mat(ink)));dot(s,0,0,.5);line(s,[[-1.8,0],[-1.3,0]],.25);line(s,[[1.3,0],[1.8,0]],.25);line(s,[[-3.6,0],[-2.4,0]],.25);line(s,[[2.4,0],[3.6,0]],.25);line(s,[[3,.6],[3,-.6]],.25)}E.add(d);pt('dcin',d,{zoom:6,n:[.2,.1,1],at:[50*S,-50*S,84*S]});k.extra('open',d,true);
 const t=new T.Group;put(t,plate(DP.slice().reverse(),.5,pn,.1),0,0,78);{const s=G(t,50.2,-48.5,78.5);s.add(ring(4.3,2.9,3.5,k.mat('#1a1b1d')));s.add(cyl(2.9,.3,'#000'));s.add(cyl(.9,3,nik,{top:.6}));scr(t,49,-57.5,78.5,1.5,bd2);put(t,ring(2,1.6,.1,k.mat('#33363a')),46.5,-41,78.55)}E.add(t);pt('dcin',t,{zoom:5.5,n:[.1,.1,1],at:[50*S,-48.5*S,80*S]});k.extra('open',t)}

/* ================= screen ================= */
{/* hinge */
 const h=G(E,-53.3,29.5,77.5);h.add(rb(12.5,27.5,10.5,2,blk,1));for(const y of [-11,11])put(h,box(12.7,.5,10,bd2),0,y,.3);pt('hinge',h,{zoom:6});
 /* panel lock under the screen */
 const pl=G(E,0,-2.5,84);const p=plate([[-7.5,3],[-6.5,5.5],[6.5,5.5],[7.5,3],[7.5,-2],[4.5,-5.3],[-4.5,-5.3],[-7.5,-2]].reverse(),3.2,k.mat('#17181a',{roughness:.6}),.8);pl.add(p);put(pl,box(9,.8,.5,blk),0,-1.5,3.2);pt('lcdlock',pl,{zoom:6});
 const sc=k.screen(76*S,42.75*S,1280,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C80_LCD.start()}catch(e){q=window.C80_LCD.start()}c.save();c.setTransform(w/640,0,0,H/360,0,0);window.C80_LCD(c,q);c.restore()});let first=1;
 const unit=(d,id)=>{const g=new T.Group,W=101.2,q=[[-W/2,30.3],[W/2-9,30.3],[W/2-4,28.8],[W/2-1.2,25.3],[W/2,21],[W/2,-21],[W/2-1.2,-25.3],[W/2-4,-28.8],[W/2-9,-30.3],[-W/2,-30.3]].map(([x,y])=>[x*d,y]);if(d>0)q.reverse();
  g.add(plate(q,7,blk,.8));const bk=q.map(([x,y])=>[x*.86-d*4,y*.7]),n=q.length;g.add(loft([q.map(([x,y])=>[x,y,0]),bk.map(([x,y])=>[x,y,-3.2])],blk,{crease:20,c0:0}));
  const f=G(g,0,0,7.7);const gl=rb(W-9,52.5,.35,1.8,k.mat('#040506',{roughness:.12,metalness:.25}),.05);put(f,gl,-d*3.2,0,0);for(const y of [-25.5,25.5])scr(f,d*(W/2-4),y*.9,-.1,1.1,bd2);
  const m=first?sc:sc.clone();first=0;put(f,m,-d*3.2,0,.44);pt('lcd',g,{zoom:7.5,n:[0,.05,1]});return g};
 const a=G(E,3,29,80.7);const u1=unit(1);a.add(u1);k.extra('lcd',u1,true);const b=G(E,-111,29,80.7),u2=unit(-1);b.add(u2);k.extra('lcd',u2);
 /* audio controls on the panel behind the screen */
 const P=G(E,0,0,78);k.extra('lcd',P);const q=x=>-x;
 {const ar=new T.Group;for(let r=20;r<=33;r+=1.6){const a=[];for(let i=0;i<=24;i++){const t=(-58+i*116/24)*PI/180;a.push([-46+r*Math.cos(t)-10,29+r*Math.sin(t)])}line(ar,a.filter(([x,y])=>x>-46&&y>1&&y<57),.28,.05,'#050506')}P.add(ar)}
 for(const [x,y] of [[45,46],[45,12],[40,38],[40,20],[-50,55],[-50,31],[-50,8]])scr(P,-x,y,0,1.4,bd2);
 {const f=new T.Group;line(f,[[-11,58],[-11,1]],.3,.05,'#040405');line(f,[[43,58],[43,1]],.3,.05,'#040405');line(f,[[23,46],[34,46],[37,43],[37,16],[34,13],[23,13]],.3,.05,'#040405');P.add(f);put(P,rb(3.2,15,.3,1.6,dk,.05),39.5,29.5,0)}
 [['in1',49.2,'INPUT1',0],['in2',23,'INPUT2',1]].forEach(([id,y,n,i])=>{const g=G(P,7,y,0),s=new T.Group;put(s,rb(12.5,4.5,.3,2.2,dk,.05),0,0,0);const kn=G(s);put(kn,rb(6,3.6,1.4,1.6,btn,.3),0,0,.1);put(kn,box(.8,3.2,.1,k.mat(ink)),0,0,1.78);g.add(s);slide(id,s,kn,[[-2.2,0],[0,0],[2.2,0]],s=>['LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i]),{zoom:5});
  put(g,txt(n,1.75),-10.8,0,.1);const l=G(g,0,0,.1);line(l,[[-2.2,2.9],[-2.2,4.2],[-8.5,4.2]],.28);put(l,txt('LINE',1.5),-11.2,4.2,.02);line(l,[[0,2.9],[0,5.6],[2.2,5.6]],.28);put(l,txt('MIC',1.5),4.7,5.6,.02);line(l,[[2.2,2.9],[2.2,4.2],[7.5,4.2]],.28);put(l,txt('MIC\n+48V',1.5),10.9,4.7,.02)});
 [['ch1',36.8,'CH1',0],['ch2',10.6,'CH2',1]].forEach(([id,y,n,i])=>{const g=G(P,6,y,0),d=new T.Group;put(d,rb(18.5,13.5,.3,.8,dk,.05),-3,0,0);const w=G(d);w.add(cyl(6.8,2.4,btn));for(let j=0;j<40;j++){const a=j/20*PI,b=box(.5,.6,2.4,bd2);b.rotation.z=a;put(w,b,6.85*Math.cos(a),6.85*Math.sin(a),1.2)}for(let j=0;j<=10;j++){const a=(-50+j*28)*PI/180,R1=5;if(j%5==0){const t=txt(String(j),1.9);t.rotation.z=a-PI/2;put(w,t,4.7*Math.cos(a),4.7*Math.sin(a),2.5)}else line(w,[[4.3*Math.cos(a),4.3*Math.sin(a)],[5.5*Math.cos(a),5.5*Math.sin(a)]],.3,2.5)}
  put(w,cyl(1.7,.3,blk),0,0,2.4);g.add(d);const mk=G(g);line(mk,[[0,7.4],[0,8.8]],.5,.1);pt(id,d,{zoom:5});put(g,txt(n,1.75),8.3,7.8,.1);
  const a=G(P,18,y,0),s=new T.Group;put(s,rb(4.5,8.5,.3,2.2,dk,.05),0,0,0);const kn=G(s);put(kn,rb(3.6,4,1.4,1.5,btn,.3),0,0,.1);put(kn,box(3,.7,.1,k.mat(ink)),0,1,1.78);a.add(s);slide(id+'am',s,kn,[[0,1.9],[0,-1.9]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:5});put(a,txt('A',1.8),4.2,3.3,.1);put(a,txt('M',1.8),4.2,-3.3,.1);for(const q of [-1.1,0,1.1])dot(a,4.2,q,.25,.1)});
 const g=G(P,29.7,23.7,0);g.add(rnd(g,0,0,0,3.4,13,{h:2.5}));pt('b13',g,{zoom:5});put(P,txt('AUDIO\nSTATUS',1.6),29.7,31,.1)}

/* ================= controls at the rear of the grip ================= */
{const rp=(q,u0,u1,b=1.2)=>{const p=plate(round(q,2).slice().reverse(),u1-u0-b,blk,b);put(E,p,0,0,u0+b);cam.updateMatrixWorld(true);solid.push(p);pt('grip',p);return p};
 rp([[53,17],[62,17.5],[68,13],[70,6],[73,3],[80,.5],[86.5,-7],[86.5,-17],[80.5,-24.5],[72.5,-27.5],[69.5,-31],[69,-37],[61,-43],[53,-43]],45,50,1.4);
 rp([[78.5,37],[96.5,37],[97.7,30],[96.5,17],[91,12.7],[83,12.7],[79.5,17],[77.5,28]],44,53.3,2.6);
 rp([[53,33.5],[53,52],[58,54.5],[68,57.5],[84,57.5],[92,54],[96,46],[96.5,36],[82,34.5],[76,33.5]],44,50.6,2.2);
 const at2=(w,y,l=0)=>snap([-w,y,-90],[0,0,1],[0,1,0],l),q=(id,g,o)=>pt(id,g,o||{zoom:5});
 {const j=at2(61.5,43.5);j.add(ring(7.5,6,1,blk));j.add(cyl(6,.6,dk));const s=G(j,0,0,.4);s.add(cyl(5.4,1.6,btn,{top:4.9}));s.add(ring(5,4,2.1,btn));for(let i=0;i<4;i++)for(let l=-3;l<=3;l++)i<1&&put(s,box(7.6*Math.sqrt(1-(l/4.2)**2),.55,.4,blk),0,l,1.7);S1.push(v=>{s.rotation.x=0});q('joy',j)}
 for(const [w,y,n,id] of [[76.5,47.5,7,'b7'],[87.5,45,8,'b8'],[86.5,19,9,'b9']]){const b=at2(w,y,-.1);b.add(rnd(b,0,0,0,3.5,n));q(id,b)}
 at2(75.5,55,.35).add(txt('PUSH\nAUTO IRIS',1.45));at2(88.5,50.8,.12).add(txt('MAGN.',1.75));at2(88.5,39,.12).add(txt('INDEX',1.75));at2(93,23.3,.12).add(txt('FUNC',1.3));
 {const d=G(E,86,28,49),w=new T.Group;put(d,rb(12.8,4.8,5,.8,dk,.1),0,0,-.5);const c=k.mesh(new T.CylinderGeometry(6.6*S,6.6*S,11.5*S,44),btn);c.rotation.z=PI/2;w.add(c);for(let i=0;i<36;i++){const a=i/18*PI,b=box(11.6,.55,.9,bd2);b.rotation.x=a;put(w,b,0,-6.7*Math.sin(a),6.7*Math.cos(a))}w.scale.set(1,.62,1);const o=G(d);o.add(w);S1.push(s=>w.rotation.x=(s.rd||0)*.17);q('rdial',o,{zoom:5,n:[.1,.1,1],at:[0,0,6*S]})}
 for(const [y,id,n] of [[6.5,'menu','MENU'],[-31,'cancel','CANCEL']]){const b=at2(61.5,y,-.1);b.add(rnd(b,0,0,0,3.9,''));q(id,b);at2(57,y+7,.12).add(txt(n,1.7))}
 {const s=at2(70.5,-12,-.2);s.add(ring(14.5,12.2,.9,blk));const d=G(s);d.add(k.tube(11.5*S,10.3*S,6*S,2.7*S,btn));for(let i=0;i<60;i++){const a=i/30*PI,b=box(3.6,.5,.5,blk);b.rotation.z=a;put(d,b,9*Math.cos(a),9*Math.sin(a),2.65)}for(let i=0;i<60;i++){const a=i/30*PI,b=box(.7,.6,2,blk);b.rotation.z=a;put(d,b,11.2*Math.cos(a),11.2*Math.sin(a),1.2)}S1.push(v=>d.rotation.z=-(v.sd||0)*.2);q('seldial',d,{zoom:5});const c=G(s);c.add(cyl(5.8,1.7,dk));c.add(ring(5.8,5,1.9,btn));c.add(cyl(4.6,2.4,btn,{top:4.3}));put(c,txt('SET',2),0,0,2.5);q('setb',c)}}

/* ================= top ================= */
resolid();
{const Y=71.5;
 /* accessory mount with its toothed plate */
 const fr=G(U,0,-23,Y);put(fr,plate([[-16,19.5],[16,19.5],[16,-18.5],[-16,-18.5]].reverse(),.5,blk,.2),0,0,-.1);
 const pm=k.mat('#303234',{metalness:.55,roughness:.5}),am=G(U,0,-15.5,Y+.4);am.add(rb(26,19.5,.7,.8,pm,.1));for(let i=0;i<12;i++){const y=8.7-i*1.58;for(const s of [1,-1])put(am,k.put(new T.Group,box(Math.abs(y)<5?8.3:12.3,.75,.75,pm)),s*(Math.abs(y)<5?8.5:6.4),y,1)}
 {const p=[];for(let i=0;i<32;i++){const a=i/16*PI,r=i%2?5.6:4.6;p.push([r*Math.cos(a),r*Math.sin(a)])}put(am,plate(p,.7,pm,.05),0,0,.65)}
 for(const x of [7.5,-7.5])for(const y of [3.5,-3.5]){put(am,cyl(2.3,.7,pm),x,y,.65);scr(am,x,y,1.3,1.75,nik)}
 put(am,ring(3.3,2.4,.9,bd2),0,0,.8);put(am,cyl(2.5,.2,'#000'),0,0,1.42);pt('accmount',am,{zoom:6,n:[0,1,-.4]});
 for(let i=0;i<12;i++){const x=-10.45+i*1.9,s=Math.abs(Math.abs(x)-5.7)<2;put(U,rb(1.05,s?4.5:13,.5,.5,blk,.12),x,s?-37.3:-33,Y+.35);if(s)put(U,rb(1.05,3.8,.5,.5,blk,.12),x,-28.3,Y+.35)}for(const x of [5.7,-5.7])scr(U,x,-33.7,Y+.4,1.9,bd2);
 /* base of the multi-function shoe, rising out of the slope behind the hump */
 const bs=loft([[40,13,71.3,71.6],[42,13.3,69.5,70],[44,13.5,67,68],[50,13.7,60,68],[72,13.7,57,68],[74.5,13,57,67],[78,11,59,63.5],[81,9.5,60,63.4]].map(([u,w,a,b])=>[[-w-1,a],[-w,b-3],[-w+1.5,b],[w-1.5,b],[w,b-3],[w+1,a]].map(([x,y])=>[x,y,-u])),blk,{crease:28});cam.add(bs);pt('body',bs);
 const sh=G(U,0,-62.5,68);const mm=new T.Group,met2=k.mat('#c2c6c8',{metalness:.85,roughness:.34});put(mm,rb(21.5,22,.4,.8,k.mat('#26282b'),.05),0,0,0);put(mm,box(21.5,4.5,1.6,met2),0,8.7,.9);for(const s of [1,-1]){put(mm,box(1.3,22,2.6,met2),s*10.1,0,1.3);put(mm,box(4,17.5,.8,met2),s*8.7,-1.7,2.3)}
 put(mm,rb(12.5,9,.9,.8,dk,.1),0,1.5,.4);for(let i=0;i<21;i++)put(mm,box(.3,3,.12,gold),-4.5+i*.45,4.6,1.35);for(const [x,y] of [[-4.7,-6.5],[4.7,-6.5],[-5.7,.5],[5.7,.5]])put(mm,cyl(1,.3,nik),x,y,.8);put(mm,cyl(1.3,.35,nik),0,1,1.3);sh.add(mm);pt('mfshoe',mm,{zoom:6});k.extra('shoe',mm);
 const cv=new T.Group;put(cv,plate([[-10.7,11],[10.7,11],[10.7,-12],[8,-16],[-8,-16],[-10.7,-12]].reverse(),2.7,k.mat('#17181a',{roughness:.7}),.6),0,0,.2);put(cv,rb(13.5,15,.4,1.2,blk,.15),0,2,2.9);for(const y of [-1.5,0,1.5])put(cv,box(6,.6,.5,btn),0,3+y,3.4);sh.add(cv);pt('shoecover',cv,{zoom:6});k.extra('shoe',cv,true);
 /* tape measure hook, focal plane mark */
 const up=[0,0,1],dn=(w,u,l=0)=>snap([-w,90,-u],[0,-1,0],up,l);
 const h=F(cam,-28.8,61.5,-20,[.92,.39,0],[0,0,-1]);h.add(cyl(3,8,btn));put(h,cyl(5,2.7,btn,{top:4.7}),0,0,7.5);put(h,ring(4.7,2.1,.25,blk),0,0,10.2);pt('hook',h,{zoom:5.5,at:[0,0,8*S],n:[0,1,.35]});
 const fp=dn(24,20,.15);fp.add(ring(1.3,1.05,.03,k.mat(ink)));line(fp,[[0,-2.4],[0,2.4]],.28);fp.children.at(-1).rotation.z=0;pt('focal',fp,{zoom:4.5,n:[0,1,.3]});
 /* POWER dial */
 const pd=F(cam,-52.5,57.3,-26.5,[-1,-.1,0],[0,0,1]);pd.add(cyl(12.6,1.3,blk,{top:12}));const w=G(pd,0,0,1);w.add(cyl(11.3,2.3,btn,{top:10.5}));for(let i=0;i<48;i++){const a=i/24*PI,b=box(.8,.55,2,blk);b.rotation.z=a;put(w,b,11.1*Math.cos(a),11.1*Math.sin(a),1)}put(w,ring(8.5,7.6,.3,bd2),0,0,2.2);put(w,plate([[-2,8],[2,8],[2.3,-13],[1.2,-14],[-1.2,-14],[-2.3,-13]].reverse(),3.8,btn,.6),0,0,1.5);put(w,box(.9,3,.1,k.mat(ink)),0,-11.5,5.9);S1.push(s=>w.rotation.z=s.pw===false?0:s.lock?-PI/2:-PI/4);pt('power',pd,{zoom:5.5,n:[0,0,1]});
 {const b=dn(39.3,15.6,.15);b.add(rb(7.2,2.3,.05,.4,k.mat(ink),0));put(b,txt('POWER',1.55,{color:'#141517'}),0,0,.1);dn(36,39.6,.15).add(txt('CAMERA',1.7));dn(48.7,43.6,.15).add(txt('OFF',1.55));
  for(const [a,b2] of [[42.5,35.8],[52.5,41.2],[39.3,26.5]])dot(dn(a,b2,.12),0,0,.4);const l=dn(35.9,26.5,.15);l.add(rb(2,1.6,.05,.2,k.mat(ink),0));line(l,[[-.6,.7],[-.6,1.7],[.6,1.7],[.6,.7]],.3)}
 /* speaker, name, strap loop */
 const sp=G(U,0,0,55.55);for(const [u,q] of [[57.7,[-23.6,-25.3,-27.1,-28.9]],[59.1,[-24.5,-26.2,-28]],[60.5,[-23.6,-25.3,-27.1,-28.9]]])for(const w of q)put(sp,cyl(.6,.05,'#000',{seg:12}),w,-u,0);pt('speaker',sp,{zoom:5.5,at:[-26*S,-59*S,0],n:[0,-.4,1]});
 {const n=dn(-28.3,67.6,.12);const a=txt('EOS C80',3);n.add(a)}
 const sl=G(L,61,60.3,-1);const st=new T.Group;put(st,frame(17,8.5,3.2,2,2.6,blk),0,0,43);sl.add(st);pt('strapl',st,{zoom:6,at:[0,0,45*S],n:[0,.4,1]});
 /* SDI OUT housing */
 const hs=loft([[19.8,28,47,55,70.5],[21,25.5,49.5,53,72.8],[23,24.2,50.7,51.8,73.6],[43.5,24.2,50.7,51.6,73.6]].map(([x,a,b,c,d])=>rr((b-a)/2,(d-c)/2,4.5,5).map(([p,q])=>[x,(c+d)/2+q,-(a+b)/2+p])),blk,{crease:32});cam.add(hs);pt('sdiout',hs,{zoom:6,at:[60*S,64*S,-37*S],n:[1,.1,.1]});
 const fl=G(L,37.3,62.6,43.5);put(fl,rb(25.5,21.2,7.3,4,blk,.8),0,0,.2);pt('sdiout',fl);const sc=new T.Group;put(sc,rb(18.5,17,2.5,3,k.mat('#17181a',{roughness:.7}),.6),-.3,.7,7.5);put(sc,cyl(8,8,k.mat('#17181a',{roughness:.7}),{top:7.4}),-.3,1.2,9);put(sc,txt('SDI\nOUT',2.2),-.3,1.2,17.1);fl.add(sc);pt('sdiout',sc);k.extra('open',sc,true);
 const so=new T.Group,bn=G(so,-.3,1.2,7.5);put(so,rb(18.5,17,.3,3,pn,.05),-.3,.7,7.5);bn.add(ring(6,5,1.5,nik));bn.add(k.tube(4.85*S,4.85*S,3.9*S,9.5*S,met));for(const s of [1,-1]){const b=cyl(1,1.6,met);b.rotation.y=s*PI/2;put(bn,b,s*4.6,0,6.5)}bn.add(cyl(3.9,.8,k.mat('#d8d6cf')));bn.add(cyl(1.9,6,k.mat('#d8d6cf')));put(bn,cyl(.6,.3,gold),0,0,6);put(so,txt('SDI OUT',1.5),-5,-6.7,7.9);for(const x of [-7,6.5])scr(so,x,7.8,7.9,1.1,nik);fl.add(so);pt('sdiout',so,{zoom:5.5});k.extra('open',so)}

/* ================= side with the terminals ================= */
{const LX=60,P=G(L,0,0,LX);
 /* ND FILTER, buttons 1 and 2 */
 put(P,plate(round([[9.7,24],[13,29.3],[24.3,29.3],[24.3,-35.8],[13.5,-35.8],[9.7,-31]],1).reverse(),.5,blk,.2),0,0,-.1);
 const od=G(P,18,9.9,.4);od.add(plate(rr(4.9,12.3,4.85).map(p=>p),.7,bd2,.25));for(const [y,s,id] of [[7.3,'+','ndp'],[-7.3,'−','ndm']]){const b=G(od,0,y,.6);b.add(cyl(3.9,1.5,btn,{top:3.5}));line(b,[[-1.5,0],[1.5,0]],.45,1.56);if(s=='+')line(b,[[0,-1.5],[0,1.5]],.45,1.56);pt(id,b,{zoom:5})}put(od,rb(5.5,1.3,.4,.5,blk,.1),0,0,.6);put(P,txt('ND\nFILTER',1.7),18,25.8,.55);
 for(const [u,y,n,id,s] of [[18,-14.5,1,'b1','WB'],[18,-29.5,2,'b2',0],[54,-36,3,'b3','PEAKING'],[54,-50.3,4,'b4','WFM'],[67,-28.5,5,'b5','DISP'],[67,-42.5,6,'b6','ZEBRA']]){const g=G(P,u,y,u<20?.35:u>60?-.6:-.1);g.add(rnd(g,0,0,0,3.5,n,{red:n==4}));pt(id,g,{zoom:5});if(s)put(P,txt(s,1.65),u,y+6.7,u<20?.55:u>60?-.4:.1)}
 {const g=G(P,18,-22.6,.55),w=k.mat(ink);const a=plate([[-2.6,1],[-.2,1],[-.2,-1],[-2.6,-1]].reverse(),.03,w,0);g.add(a);for(const s of [1,-1]){const t=new T.Mesh(new T.CircleGeometry(1*S,3),flat(ink));t.userData.ink=1;t.rotation.z=PI/2;put(g,t,s*2.1,-.6,.06)}dot(g,1,.8,.55)}
 {const a=[];for(let i=0;i<=12;i++){const t=PI+i/12*PI;a.push([5.8*Math.cos(t),5.8*Math.sin(t)])}for(let i=12;i>=0;i--){const t=PI+i/12*PI;a.push([4.9*Math.cos(t),4.9*Math.sin(t)])}put(P,plate(a,.9,blk,.15),54,-50.5,-.1);put(P,cyl(1.1,.4,blk),61,-36,-.4)}
 /* INTAKE */
 const ai=G(L,0,0,59.3);ai.add(plate([[56.4,41],[71,41],[71,5],[65,-5],[56.4,-5]].reverse(),.5,dk,.05));put(ai,plate([[56.4,41],[71,41],[71,5],[65,-5],[56.4,-5]].reverse(),.3,'#000',0),0,0,.35);for(let i=0;i<12;i++){const y=39-i*3.79,x1=y<5?71-(5-y)*.6:71;put(ai,rb(x1-56.4,1.8,1,.4,blk,.15),(x1+56.4)/2,y,.45)}pt('intake',ai,{zoom:7,at:[64*S,18*S,0]});{const t=txt('AIR INTAKE',1.6);t.rotation.z=PI/2;put(L,t,73.7,28,59.9)}scr(L,70,-5.5,59.5,1.7,bd2);
 /* terminal covers */
 const cvm=k.mat('#17181a',{roughness:.72}),cov=(id,q,f,at0,b=.4)=>{const g=new T.Group;put(g,plate(q.slice().reverse(),1.7,cvm,b),0,0,0);if(f)f(g);P.add(g);pt(id,g,{zoom:6,at:[at0[0]*S,at0[1]*S,0]});k.extra('open',g,true)},tab=(g,u,y)=>put(g,plate([[-5.8,4],[-4,5.9],[5.8,5.9],[5.8,-5.9],[-4,-5.9],[-5.8,-4]].reverse(),1.5,cvm,.6),u,y,1.5);
 cov('input1',[[25,43],[28,46.5],[49,46.5],[52.5,42],[52.5,21.7],[25,21.7]],g=>{tab(g,47.7,31.7);put(g,txt('INPUT 1',2),34,31.7,1.78)},[39,33]);
 cov('input2',[[25,21.2],[52.5,21.2],[52.5,3.4],[25,3.4]],g=>{tab(g,47.7,11);put(g,txt('INPUT 2',2),34,11,1.78)},[39,12]);
 cov('micin',[[25,2.9],[52.5,2.9],[52.5,-6.6],[44,-6.6],[41,-8.5],[41,-10.3],[25,-10.3]],g=>put(g,txt('MIC',2),33.5,-3.7,1.78),[37,-4]);
 cov('phones',[[25,-10.8],[40.7,-10.8],[40.7,-25.4],[25,-25.4]],g=>{const h=G(g,33,-18,1.78),a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.9*Math.cos(t),2.2*Math.sin(t)])}line(h,a,.35);for(const s of [1,-1])put(h,rb(1,2,.03,.3,k.mat(ink),0),s*1.8,-.9,0)},[33,-18]);
 cov('usb',[[44,-7.2],[60,-7.2],[62.8,-10],[62.8,-18],[60.5,-21.5],[49,-25.5],[47,-25.7],[41.2,-25.7],[41.2,-19],[43.7,-16.5],[43.7,-8]],g=>put(g,txt('USB',2),53,-14.5,1.78),[52,-16]);
 cov('remote',[[25,-25.9],[46,-25.9],[47.5,-27],[45.3,-31],[45.3,-35.6],[25,-35.6]],g=>put(g,txt('REMOTE',2),34.5,-30.8,1.78),[35,-31]);
 cov('hdmi',[[22.5,-36.1],[45.5,-36.1],[45.5,-61],[24,-61],[20.5,-58],[20.5,-38.5]],g=>put(g,txt('HDMI',2.5),33,-41.5,1.78),[33,-48]);
 /* what is behind the covers */
 const o=(id,x,y,f,z=5.5)=>{const g=G(P,x,y,.35);f(g);pt(id,g,{zoom:z});k.extra('open',g)};
 const bp=new T.Group;bp.add(plate([[25,43],[28,46.5],[49,46.5],[52.5,42],[52.5,-6.8],[60,-6.8],[62.8,-10],[62.8,-18],[60.5,-21.5],[49,-25.5],[46,-28],[45.5,-35.8],[45.5,-61],[22,-61],[20.5,-58],[20.5,-36.1],[25,-36.1]].reverse(),.4,pn,.05));P.add(bp);pt('body',bp);k.extra('open',bp);for(const [u,y] of [[27.5,43.5],[45,43],[50.5,24.5],[27,22.5],[50,3],[27,-7.5],[44,-9.5],[60.5,-10],[58,-18.5],[43,-28],[43,-32.5],[24,-57]])put(bp,cyl(1.15,.1,'#000'),u,y,.42);
 for(const [y,n] of [[33.4,1],[11.8,2]])o('input'+n,37,y,g=>{g.add(ring(7.3,6.2,1.5,nik));g.add(k.tube(6*S,6*S,5.2*S,1.8*S,met));g.add(cyl(5.2,.3,'#050506'));for(const [x,q] of [[-2,1.2],[2,1.2],[0,-2]])put(g,cyl(.65,1.5,gold,{top:.45}),x,q,.2);put(g,rb(3.6,5,1.8,.8,nik,.3),8.2,0,.2);{const t=txt('PUSH',1);t.rotation.z=-PI/2;put(g,t,11.3,0,.15)}{const t=txt('INPUT\n'+n,1.5);t.rotation.z=PI/2;put(g,t,-9.2,-1.5,.15)}});
 const jack=(g,R0,r,m,s,x,y)=>{g.add(ring(R0,r,1,m));g.add(cyl(r,.3,'#000'));put(g,txt(s,1.5),x,y,.15)};
 o('micin',33,-4.2,g=>jack(g,3.7,1.8,k.mat('#1c1d20'),'MIC',-3.5,-5));o('phones',32.3,-19.3,g=>{jack(g,4,1.8,nik,'',0,0);const a=[];for(let i=0;i<=12;i++){const t=PI*i/12;a.push([1.2*Math.cos(t),6+1.4*Math.sin(t)])}line(g,a,.28,.15)});o('remote',33.4,-31.3,g=>jack(g,2.5,1.25,k.mat('#1c1d20'),'REMOTE',6,3.3));
 o('usb',50.5,-15,g=>{g.add(rb(11,5.2,.6,2.4,k.mat('#26282b'),.1));put(g,frame(9,3.2,.5,.35,1.55,nik),0,0,.6);put(g,rb(8.3,2.5,.1,1.2,'#000',0),0,0,.6);put(g,rb(6.5,.7,.5,.3,dk,0),0,0,.7);put(g,txt('USB',1.5),0,4.6,.15)});
 o('hdmi',31.5,-50,g=>{const q=[[-2.3,7.2],[1,7.2],[2.3,5.7],[2.3,-5.7],[1,-7.2],[-2.3,-7.2]].reverse();g.add(plate(q.map(([x,y])=>[x*1.25,y*1.07]),.7,nik,.1));put(g,plate(q,.1,'#000',0),0,0,.72);put(g,box(1,10.5,.5,dk),-.4,0,1);const t=txt('HDMI OUT',1.5);t.rotation.z=PI/2;put(g,t,6.5,0,.15)});}

/* ================= grip side: strap mount with air outlet, card door, time code ================= */
{const b=loft([[14,2],[14.8,.6],[16.5,0],[40.5,0],[42.2,.6],[43,2]].map(([u,e])=>[[79+e,57.5],[82,59.3-e*.4],[86,58.8-e],[91,57.2-e],[95,54-e],[97.3-e,49.5],[98.6-e,44],[98.6-e,39.7+e],[90,39.7+e],[80,45]].map(([w,y])=>[-w,y,-u])),blk,{crease:36});cam.add(b);
 const s=G(U,85.3,-28.2,58.9);s.rotation.y=.12;put(s,rb(2.8,17,.2,1.3,dk,.03),0,0,0);const f=F(cam,-97.2,48,-28.3,[0,0,1],[.17,1,0]),q=new T.Group;put(q,frame(26,14.5,1,2,3.5,blk),0,0,-.1);put(q,rb(22.5,11,.3,2.5,dk,0),0,0,.05);for(let i=0;i<5;i++)put(q,box(1.3,10.5,.9,blk),-8.5+i*4.25,0,.3);f.add(q);
 pt('exhaust',q,{zoom:6});pt('strapr',b,{zoom:6,at:[-90*S,58*S,-28*S],n:[-.4,1,0]});pt('strapr',s);
 const t=G(R,-28.3,37,98);t.add(plate([[-9,3],[9,3],[8,-2.5],[6,-3.8],[-6,-3.8],[-8,-2.5]].reverse(),.4,blk,.1));scr(t,0,0,.4,1.8,bd2);put(R,txt('EXHAUST VENT',1.7,{color:emb}),-27,31.3,98.32);
 /* card compartment */
 const dm=k.mat('#101113',{roughness:.65}),YS=[-35.7,-35.3,-28,-18,-8,0,4,6.3,6.7],cd=new T.Group;cam.add(cd);cd.add(lid(YS,80.8,2.3,.7,1.5,dm));cd.add(lid([-13.9,-13.5,-8.3,-7.9],86.5,-6.5,1.05,.6,dk));pt('carddoor',cd,{zoom:7,at:[-97*S,-14*S,12*S],n:[-1,.1,.5]});k.extra('cards',cd,true);
 const op=new T.Group;R.add(op);for(const y of [-36.2,7.2])put(op,box(21,.5,15,dk),7.5,y,90.3);put(op,box(.5,43,15,dk),-2.6,-14.3,90.3);put(op,box(21,43,.6,pn),7.5,-14.3,85.5);put(op,box(.6,43,6,pn),17.3,-14.3,83.5);for(const [x,n] of [[3.2,'B'],[10,'A']]){const g=G(op,x,-14.3,85.8);g.add(rb(4.4,31,5.5,1,k.mat('#1d1e21'),.2));put(g,rb(1.9,26,.1,.5,'#000',0),0,0,5.5);const c=G(op,x,3.9,86.1);line(c,[[-1.2,1.7],[.5,1.7],[1.2,1],[1.2,-1.7],[-1.2,-1.7],[-1.2,1.7]],.28);const lb=G(op,x,-32.7,86.05);lb.add(rb(2.2,2.4,.04,.3,k.mat(ink),0));put(lb,txt(n,1.8,{color:'#141517'}),0,0,.08);pt('slot'+n.toLowerCase(),g,{zoom:6})}
 const dr=G(op,29.5,-14.3,90);dr.add(rb(14,43,2.2,1.2,k.mat('#101113'),.3));for(let i=0;i<5;i++)put(dr,box(12,.6,.8,blk),0,-17+i*8.5,2.5);for(const x of [-4,3])put(dr,box(.6,40,.8,blk),x,0,2.5);put(dr,rb(9,10,.3,1.2,k.mat('#e6e8e7'),0),1,3.6,2.9);for(const y of [-19.5,19.5])put(dr,box(14,1.8,1.4,blk),-12,y,1);pt('carddoor',dr);k.extra('cards',op);
 /* TIME CODE under its cover on the foot of the grip */
 const tl=F(cam,-94,-50.3,11.3,[0,0,1],[.25,1,0]),TY=[-59.7,-59.3,-55,-50,-46,-43,-42.5],tm=k.mat('#17181a',{roughness:.7});const c=new T.Group;cam.add(c);c.add(lid(TY,72.3,3,.8,1.5,tm));const tt=txt('TIME\nCODE',1.9),tg=F(cam,-97.35,-46.5,7,[.12,0,1],[.25,1,0]);tg.add(tt);c.attach(tg);pt('timecode',c,{zoom:6,at:[-96*S,-50*S,10*S],n:[-1,0,.5]});k.extra('open',c,true);
 const oo=new T.Group;put(oo,rb(15.5,15,2.6,2.5,pn,.2),0,0,.1);const n=G(oo,.2,0,2.7);n.add(ring(6,4.9,.5,nik));n.add(k.tube(4.8*S,4.8*S,3.9*S,3*S,met));n.add(cyl(3.9,.4,k.mat('#d8d6cf')));n.add(cyl(1.8,2,k.mat('#d8d6cf')));put(n,cyl(.6,.2,gold),0,0,2);for(const s of [1,-1]){const b=cyl(1,1.2,met);b.rotation.y=s*PI/2;put(n,b,s*4.5,0,1.7)}tl.add(oo);pt('timecode',oo,{zoom:5.5});k.extra('open',oo);
 /* DC cable clamp behind the grip */
 const cl=G(R,-61.5,-50,57.9);const cg=new T.Group;put(cg,rb(11,16,3,1,blk,.3),0,0,0);for(const s of [1,-1])put(cg,box(2.7,4,10,blk),s*4.1,-5,7);put(cg,box(5,2,8,blk),0,-6.5,5);put(cg,rb(10.8,3.5,2.5,.8,blk,.3),0,-5,10.3);scr(cg,0,1.5,3,2,bd2);cl.add(cg);pt('dcclamp',cg,{zoom:6})}

/* ================= underside ================= */
{const Z=64,ba=G(B,0,0,Z-.1);put(ba,plate(round([[44,-8],[44,-49],[41,-52.5],[-44,-52.5],[-48,-49],[-46,-3],[-36,0],[-22,5.5],[-16,6.3],[16,6.3],[22,5.5],[36,-2]],1),.35,bd2,.1),0,0,0);
 const ex=[[-6,6,9.3],[14,22,4],[24.5,40,14],[46.3,53,13]],si=[[24,41.5,5.2]];
 for(let i=0;i<28;i++){const x=-34.5+i*2.556,a=Math.abs(x),u0=a<16?-5:-5+(a-16)*.53;let seg=[[u0,51.8]];const cut=(p,q)=>{seg=seg.flatMap(([s,t])=>q<=s||p>=t?[[s,t]]:[[s,p],[q,t]].filter(([m,n])=>n-m>1.5))};for(const [p,q,h] of ex)if(a<h){const f=h>10&&p>20&&p<30?(a/h)*4:p<0?(a/h)*2.5:0;cut(p+f,q-f)}for(const [p,q,h] of si){const d=Math.abs(a-25.4);if(d<h)cut(p+d*.8,q-d*.8)}if(Math.abs(a-14)<2.6)cut(-1,4.6);for(const [s,t] of seg)put(ba,rb(1.15,t-s,.45,.55,blk,.12),x,-(s+t)/2,.3)}
 const br=k.mat('#3b3733',{metalness:.6,roughness:.5});
 const th=(id,x,u,r,q,sc0,rot,sp)=>{const g=G(B,x,-u,Z+.3);g.rotation.z=rot?PI/2:0;if(q)g.add(plate(q.slice().reverse(),.6,br,.15));for(const s of sc0)scr(g,s[0],s[1],.55,1.8,br);g.add(ring(r+.9,r,.85,q?nik:blk));g.add(cyl(r,.7,'#000'));pt(id,g,{zoom:6})},dia=(a,b)=>[[a,2],[2.5,b],[-2.5,b],[-a,2],[-a,-2],[-2.5,-b],[2.5,-b],[a,-2]].reverse();
 th('tripodf',0,0,3.175,dia(9,5.2),[[5.9,0],[-5.9,0]]);th('tripod38',0,32,4.76,[[14,3],[5,7.3],[-5,7.3],[-14,3],[-14,-3],[-5,-7.3],[5,-7.3],[14,-3]].reverse(),[[9.5,0],[-9.5,0]]);for(const x of [25.4,-25.4])th('tripod14',x,32.8,3.175,dia(8.5,5),[[5.9,0],[-5.9,0]],1);th('antirot',0,18,2.8,null,[]);
 put(ba,rb(25,5.5,.4,1.8,bd2,.1),0,-49.2,.35);put(B,rb(70,26.5,.15,3,k.mat('#101113',{roughness:.75}),.05),0,-68,63.7);
 for(const [x,u] of [[14,1.8],[-14,1.8],[41.3,12.5],[41.3,31.8],[41.3,42],[-43.7,12.5],[-37.2,32],[-40.5,50],[50.3,78]])scr(B,x,-u,u>70?63.4:Z+.2,1.7,bd2);for(const [w,u] of [[75.5,-7],[80,13.3],[84.8,30]])scr(B,-w,-u,64,1.7,bd2);
 /* air outlet and power cord clamp under the grip */
 const v=G(B,-63,-26,63.9);v.add(rb(29,25,.3,3,'#000',0));for(let i=0;i<4;i++)put(v,rb(28,2.3,1,.5,blk,.2),0,6.3-i*3.7,0);put(v,rb(5,4.5,1.2,1.8,blk,.2),-2.5,0,.6);pt('exhaustb',v,{zoom:7});const cc=G(B,-68.5,-36,64);cc.add(rb(16,3.6,1.5,1,k.mat('#17181a'),.4));put(cc,rb(13,1.2,.3,.5,dk,.05),0,0,1.5);pt('cordclamp',cc,{zoom:6});
 {const t=G(B,-64.5,-11.6,64.12);t.rotation.z=PI;t.add(txt('EXHAUST VENT',1.6,{color:emb}))}
 /* loop for the belt in the foot */
 const lp=G(R,-13,-58.8,91.8);lp.rotation.x=-.24;lp.rotation.z=0;lp.add(rb(19,9.5,1.3,1.5,dk,.2));put(lp,rb(17,2.2,1.5,.8,blk,.3),0,-2.8,.8);pt('beltloop',lp,{zoom:7});put(B,rb(18,5,.3,1,'#000',0),0,0,0).position.set(-86*S,-13*S,64*S)}

/* ================= grip belt (its shape follows the drawing on p. 12, thickness judged by eye) ================= */
{const q=round([[26,53],[4,38],[-12,0],[-16,-30],[-11,-52],[3,-62],[23,-59],[46,-43],[61,-20],[68,8],[64,32],[48,46]],2),cu=25,cy=-6,le=k.mat('#101113',{roughness:.7}),web=k.mat('#0b0c0d',{roughness:.95}),bg=new T.Group,W=(u,y)=>{const t=Math.max(0,1-((y-0)/72)**2);return 98.5+17*t-Math.max(0,Math.abs(u-cu)-20)*.1};
 const rg=(f,e)=>q.map(([u,y])=>{const a=cu+(u-cu)*f,b=cy+(y-cy)*f;return [-(W(a,b)+e),b,-a]});bg.add(loft([rg(.97,-1.5),rg(1,0),rg(.97,1.5),rg(.85,3),rg(.6,4),rg(.3,4.3),rg(.02,4.4)],le,{crease:50,c0:0,c1:0}));bg.add(loft([rg(.97,-1.5),rg(.6,-1.5),rg(.02,-1.5)],le,{crease:50,c0:0,c1:0}));
 const st=(pts,h)=>{bg.add(loft(pts.map(([u,y,w])=>[[u-h/2,w],[u+h/2,w],[u+h/2,w+1.3],[u-h/2,w+1.3]].map(([a,c])=>[-c,y,-a])),web,{crease:40}))};st([[28,60.5,85],[28,59,91],[27.5,54,99],[27,44,110],[25.5,28,119],[24,10,121.5],[22,-10,121.5],[19,-30,119],[15,-48,111],[13,-58,102],[13,-62,95]],17);
 const bk=F(bg,-122.4,-4,-22.5,[0,.05,1],[0,1,0]);bk.add(frame(22,17,2.5,2.5,2,blk));put(bk,rb(22,2.6,2.6,1,blk,.3),0,0,0);cam.add(bg);pt('belt',bg,{zoom:11,n:[-1,.15,.2],at:[-110*S,-5*S,-24*S]});k.extra('belt',bg)}

/* ================= handle unit: x = distance behind the mounting screw ================= */
{const HU=new T.Group;cam.add(HU);const H=G(HU,0,73.1,-15.5);H.rotation.y=PI/2;const hm=k.mat('#101113',{roughness:.62});
 const o=[[16,.3],[-8,.2],[-16,1],[-21,3],[-84,28],[-92,33.5],[-96,40.5],[-97.6,48],[-96.3,62],[-93,69.5],[-88,73.8],[-80,75],[-34,75],[-33,75.7],[28,75.7],[40,74.5],[54,70],[61,66.3],[64.3,61],[64.5,55.5],[62.5,52.3],[59.5,51.7],[46,55.8],[34,57.7],[-20,57.7],[-24,56.5],[-26.2,53],[-26.2,46],[-28,38],[-30.6,31.5],[-29.5,28],[-27,26],[-12,20.5],[-2.5,16.3],[4,10.5],[15.5,10],[17,8.5]],w=[[-66,58],[-43,58],[-38.5,55.5],[-36.5,51.5],[-36.5,46],[-38,40],[-44,28],[-67,37],[-72.5,40.5],[-74.7,45.5],[-74.7,52],[-72,56.5]];
 const b=holed(round(o,2).reverse(),round(w,2),24.5,hm,1.5);put(H,b,0,0,-12.2);pt('handle',b,{zoom:14,n:[.1,.3,1],at:[-15*S,45*S,0]});
 for(const s of [1,-1]){const g=G(H);const p=s>0?[[-71,70],[30,70],[42,68],[52,65],[59.5,62.2]]:[[-70,62],[34,62],[45,60],[54,57],[60,55]],z=s>0?14:-14;for(let i=1;i<p.length;i++){const [a,c]=[p[i-1],p[i]],l=Math.hypot(c[0]-a[0],c[1]-a[1]),m=rb(l+3.3,3.3,.3,1.6,dk,.02);m.rotation.z=Math.atan2(c[1]-a[1],c[0]-a[0]);put(g,m,(a[0]+c[0])/2,(a[1]+c[1])/2,z-.15)}pt('handle',g)}
 for(const x of [-9.3,-3.1,3.1,9.3]){const l=Math.hypot(54,21.4),m=box(l,1,3.6,dk);const g=G(H,-49,14.6,x);g.rotation.z=Math.atan2(-25,63);g.add(m);put(g,m,0,-1.2,0);pt('handle',g);}
 /* shoe */
 const bl=loft([[-93.5,69,78.5],[-92.8,69,79],[-66,69,79],[-60,73,75.3]].map(([x,a,t])=>[[x,a,-12],[x,t-1,-12],[x,t,-11],[x,t,11],[x,t-1,12],[x,a,12]]),hm,{crease:25});H.add(bl);pt('handle',bl);
 const se=F(H,-78,79,0,[0,0,-1],[1,0,0]),as=new T.Group;const bm=k.mat('#1a1b1d',{metalness:.5,roughness:.45});as.add(rb(21,24,.4,.5,bm,.1));for(const s of [1,-1]){put(as,box(1.2,24,2,bm),s*9.8,0,1);put(as,box(4.2,24,.7,bm),s*8.2,0,1.9)}put(as,ring(4.6,4.2,.1,dk),0,0,.4);put(as,cyl(4.2,.1,dk),0,0,.38);for(const x of [3.5,-3.5])for(const y of [7.5,-7.5])scr(as,x,y,.4,1.5,nik);put(as,box(6,1.2,1.2,bm),0,-11.4,.8);se.add(as);pt('hshoe',as,{zoom:7});
 /* sockets for the microphone holder, on the grip side */
 const ms=new T.Group;put(ms,plate([[-93,74],[-91,76],[-57,76],[-54,74],[-52.3,72],[-52.3,66],[-55,64.5],[-57,62],[-62,62],[-65,65],[-68,65],[-70,62],[-89,62],[-93,65]].map(([x,y])=>[-x,y]),1.3,hm,.4),0,0,13.5);const mf=G(H);mf.rotation.y=PI;mf.add(ms);const sk=new T.Group;mf.add(sk);for(const x of [59.9,86.1]){put(sk,ring(3.5,2.2,.5,nik),x,68.3,14.7);put(sk,cyl(2.2,.2,'#000'),x,68.3,14.7)}put(ms,rb(19.5,2.6,.2,.8,dk,.02),72.7,73,14.75);pt('handle',ms);pt('msockets',sk,{zoom:6.5,n:[0,.1,1],at:[73*S,68*S,14*S]});
 /* locking knob and screw */
 const kn=G(H,0,0,0);kn.rotation.x=-PI/2;const kg=G(kn);const pr=[];for(let i=0;i<120;i++){const a=i/60*PI,t=Math.cos(6*a),r=16.5-3.8*Math.pow(Math.max(0,-t),.7);pr.push([r*Math.cos(a),r*Math.sin(a)])}put(kg,plate(pr,4.2,btn,.7),0,0,23.3);put(kg,ring(10.5,9.3,.6,blk),0,0,27.9);put(kg,cyl(9.2,1,blk,{top:8.5}),0,0,27.5);put(kg,cyl(3.175,31,met),0,0,-7.5);pt('lockknob',kg,{zoom:7,n:[0,-.4,1],at:[0,0,26*S]});put(H,box(9,13,16,hm),-1,16,0);
 /* cable clamp */
 const cl=(p,x,y,z,ry)=>{const g=G(p,x,y,z);g.rotation.y=ry;const pts=[[0,0],[0,14.5],[.8,15.3],[1.5,14.5],[1.3,9],[2.2,7.2],[1.8,5],[3,2.5],[6,1.7],[8.5,3],[9.2,5.5],[8.3,8],[6.8,14.5],[7.5,15.3],[8.3,14.7],[10.2,8],[10.9,5],[10,2],[7.5,0]].reverse();const m=plate(pts,13.2,btn,.2);put(g,m,0,0,-6.6);return g};
 const c1=cl(H,-2.3,.3,-15.2,PI/2);pt('hclamp',c1,{zoom:6,n:[.6,.4,.5]});
 k.extra('handle',HU);
 /* microphone holder: front view, x to the side with the terminals, z forward */
 const M=G(HU,0,0,57),tb=G(M,-54.5,191.5,-15);const mh=new T.Group;mh.add(k.tube(18.3*S,18.3*S,15*S,30*S,hm));tb.add(mh);for(let i=0;i<4;i++){const a=PI/4+i*PI/2;put(mh,k.put(new T.Group,box(1,1,1,rub)),0,0,0).visible=false;const r=rb(5,3.5,28,1.2,rub,.3);r.rotation.z=a-PI/2;put(mh,r,14.2*Math.cos(a),14.2*Math.sin(a),1)}put(mh,cyl(2.3,30,btn),-18,-.5,0);put(mh,box(37,.4,30.2,dk),0,0,15);pt('micholder',mh,{zoom:9,n:[.3,.2,1],at:[0,0,15*S]});
 const lg=plate([[17,11],[26,7],[26,-8],[15,-13]].reverse(),12,hm,.5);put(tb,lg,0,0,9);pt('micholder',lg);const ls=G(tb,20.5,8,15);ls.rotation.x=-PI/2;ls.add(cyl(3.5,6,met));put(ls,cyl(5,7.3,btn),0,0,4.7);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.5,.6,6.8,blk);b.rotation.z=a;put(ls,b,5*Math.cos(a),5*Math.sin(a),8.3)}pt('mlock',ls,{zoom:6.5,n:[0,-.5,1],at:[0,0,10*S]});
 const lo=new T.Group;M.add(lo);put(lo,rb(31,9,39,1.5,hm,.5),-54.5,180.5,-19.5);const band=(y0,y1,z)=>{const pts=[];const h=(y1-y0)/2,cy=(y0+y1)/2;for(let i=0;i<=8;i++){const t=PI/2-i/8*PI;pts.push([13+h*Math.cos(t),cy+h*Math.sin(t)])}for(let i=0;i<=8;i++){const t=-PI/2-i/8*PI;pts.push([-13+h*Math.cos(t),cy+h*Math.sin(t)])}const inn=pts.map(([x,y])=>[x*.9,cy+(y-cy)*.62]).reverse();put(lo,holed(pts.slice().reverse(),inn,6,rub,.3),-54.5,0,z)};for(const z of [-19.5,13.5]){band(164,176,z);band(152,164,z)}put(lo,rb(21,8,24,1,hm,.4),-54.5,170,-12);put(lo,rb(19,6,26,1,hm,.4),-54.5,158,-13);
 const ar=loft([[-46,154,160],[-38,154,158.5],[-30,152,155.5],[-22,146.5,150],[-15.5,144,147]].map(([x,a,b])=>[[x,a,-8],[x,b,-8],[x,b,8],[x,a,8]]),hm,{crease:30});lo.add(ar);put(lo,rb(18,9,16,1.5,hm,.5),-24.5,141.5,-8);{const kc=cyl(4.3,5,btn);kc.rotation.y=-PI/2;put(lo,kc,-30,141.5,0)}pt('micholder',lo);
 const c2=G(M,-62,150.5,0);const c3=cl(c2,0,0,0,0);c3.rotation.z=-PI/2;pt('mclamp',c2,{zoom:6.5,at:[7*S,-6*S,6*S]})}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={fdial:[-.15,.6,1],accmount:[.05,1,-.6],power:[-.05,1,-.6],hshoe:[0,1,.4],hclamp:[-.9,.4,.6],strapr:[-1,1.1,0],mfshoe:[0,1,-.6],shoecover:[0,1,-.6],speaker:[0,1,-.6],hook:[0,1,-.6],focal:[0,1,-.6]};
for(const [i,a] of [["joy",.4],["menu",.45],["cancel",.45]])for(const p of k.parts[i])p.o.az=a;
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
