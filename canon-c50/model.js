/* Canon EOS C50: 3D model. All sizes are in mm, measured from the dimension drawings in the manual (p. 252, 253). Labels, colours and finish follow the maker's product photos and the part pictures on p. 12-17.
   Scale: 1 unit = 16.7 mm (S = 0.06 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the terminals is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C50_BUILD=k=>{
const T=k.T,S=.06,PI=Math.PI;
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
const cam=G(k.scene,17,2,23);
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

/* ================= camera body ================= */
let topPlate;const holed=(o,h,d,m,b=.2)=>{const s=k.shape(o.map(([x,y])=>[x*S,y*S]));if(h)s.holes.push(new T.Path(h.map(([x,y])=>new T.Vector2(x*S,y*S))));return k.ext(s,d*S,m,b*S)};
/* plate between two depths, outline as seen from the front (x, y) */
const slab=(o,h,u0,u1,m=blk,b=.3)=>{const p=holed(o,h,u1-u0,m,b);put(cam,p,0,0,-u1);return p};
/* depth of the back of the body and of the grip */
const BK=[[-44.3,46],[-42,46.5],[-33,49],[-28,50],[-10,50.5],[0,52],[14,54.2],[26,54.5],[30,52],[33.5,47.5],[36,45],[40,41]];
const LX=53.6;
{/* block behind the lens mount, from the terminal side to the grip */
 const row=(y,e)=>{const xs=LX-e-(y<-36?(-36-y)*.10*(-36-y)*.6:0),ub=Math.min(48,at(BK,y));return [[-41,2.7],[-20,2.7],[0,2.7],[20,2.7],[40.5,2.7],[46,4.3],[xs,8.3],[xs,28],[xs,ub],[20,ub],[-20,ub],[-56,ub],[-56,24],[-56,9],[-46,8.6]].map(([x,u])=>[x,y,-(u<9?u+e*.8:u-e*.3)])};
 const m=loft([[-44.3,1.4],[-43.6,.5],[-42,0],[-36,0],[-20,0],[0,0],[20,0],[33,0]].map(([y,e])=>row(y,e)),blk,{crease:26,open:p=>Math.hypot(p[0],p[1])<33&&-p[2]<4});cam.add(m);pt('body',m,{zoom:14,n:[.4,.3,1]});
 /* upper deck: outline at the foot and outline on top */
 const lo=[[54,8.3],[54,34],[54,46],[41,47],[0,47],[-28,45],[-34,42],[-36.5,36],[-42,31],[-50,28.3],[-85.5,28.3],[-87.7,14],[-86.6,2],[-83,-7.5],[-78,-12.5],[-72,-15.5],[-66,-16],[-59,-14.5],[-54,-9.5],[-51,-2],[-49.5,6],[-46,8.6],[-41,2.7],[0,2.7],[40.5,2.7],[46,4.3]],
  hi=[[42,6],[42,34],[42,40],[40,41],[0,41],[-28,41],[-33,38.5],[-34.8,34.5],[-40.5,29.3],[-50,26],[-75,25],[-77,14],[-76.5,9],[-75.5,6.5],[-74,5],[-70,4],[-66,3.7],[-60,4],[-57,4.6],[-54,6],[-51,8.5],[-46.5,10.2],[-41,4],[0,4],[38,4],[40.5,4.6]];
 const mix=t=>lo.map((a,i)=>[a[0]+(hi[i][0]-a[0])*t,a[1]+(hi[i][1]-a[1])*t]),R=[[33,0,0],[35.5,.36,.34],[37.8,.68,.64],[39.3,.9,.86],[40,1,1]];
 /* front edge stays upright, the shoulders slope */
 const rs=R.map(([y,t,q])=>mix(t).map(([x,u],i)=>[x,y,-u])),top=loft(rs,blk,{crease:22,c1:0});cam.add(top);pt('body',top);
 const cover=holed(hi.slice().reverse(),[[-11,17],[11,17],[11,41],[-11,41]],.6,blk,0),cg=G(cam,0,39.42,0);cg.rotation.x=-PI/2;cg.add(cover);
 pt('body',cover);topPlate=cover;
 /* lower deck behind the three buttons, around the top dial */
 const ld=loft([[33,0],[35.2,.5],[36,1.5]].map(([y,e])=>[[-27,26],[-88+e,24],[-88+e,36],[-86.5+e,41],[-83+e,45-e*1.5],[-76,47.4-e*1.7],[-27,47.4-e*1.7]].map(([x,u])=>[x,y,-u])),blk,{crease:34});cam.add(ld);pt('body',ld)}

/* ================= grip ================= */
const gF=[[50,.02],[50.4,.12],[51.5,.49],[53,.67],[55,.84],[58,.92],[63,.985],[67,1],[72,.97],[76,.88],[80,.71],[83,.5],[85.5,.22],[87.7,0]],
 gU=[[-44.3,-17],[-42,-19],[-33,-20],[-20,-20.5],[-5,-20],[5,-18],[12,-15.3],[16,-15.3],[20.5,-18.5],[23,-23],[26,-24],[29.5,-24],[31,-21.5],[33,-16]],
 gW=[[-44.3,86],[-42,87],[-33,87.7],[33,87.7]],gI=[[-44.3,55.8],[-10,55.8],[3,55.2],[12,54.2],[18,52.5],[23,50.2],[33,49.6]];
const gb=(y,w)=>{const t=Math.max(0,Math.min(1,(w-63)/11));return 48+(at(BK,y)-48)*t*t*(3-2*t)-(y<-36?(-36-y)*.25:0)};
/* one section across the grip: along the front from the body outwards, round the outside and back along the rear */
const gsec=(y,o=0)=>{const W=at(gW,y)+o,wi=at(gI,y)-o*.5,f=at(gU,y)-o,p=[[-wi,y,-12]],n=30,M=w=>wi+(w-50)/37.7*(W-wi);for(let i=0;i<=n;i++){const w0=50+37.7*(i/n);p.push([-M(w0),y,-(3-(3-f)*at(gF,w0))])}
 const b=gb(y,82);for(const c of [.3,.6,.85,1])p.push([-W,y,-(3+(b-10-3)*c)]);for(let i=1;i<=6;i++){const t=i/6*PI/2;p.push([-(W-7.5+7.5*Math.cos(t)),y,-(b-10+(10+o)*Math.sin(t))])}for(const w of [77,74,71,68,65,62,59])p.push([-M(w),y,-(gb(y,w)+o)]);p.push([-wi,y,-46]);return p};
const lth=[];
{const cap=loft([22.2,23,24,25,26,28,29.5,30.3,31,32,33].map(y=>gsec(y)),blk,{crease:34});cam.add(cap);pt('grip',cap,{zoom:10,n:[-.7,.3,1],at:[-75*S,0,10*S]});
 const mid=loft([-41,-40.6,-38,-33,-27,-20,-12,-5,0,3,6,9,12,14,16,18,20.5,21.8,22.2].map(y=>gsec(y,y<-40.7||y>22?-.5:0)),leather,{crease:40,c0:0,c1:0});mid.material=leather;const Q=new Map,ar=y=>{const h=y.toFixed(1);if(!Q.has(h)){const r=gsec(y,y<-40.7||y>22?-.5:0);let t=0;Q.set(h,r.map((p,i)=>(i&&(t+=Math.hypot(p[0]-r[i-1][0],p[2]-r[i-1][2])),[p[0],p[2],t])))}return Q.get(h)};uvs(mid,(x,y,z)=>{let b=1e9,t=0;for(const q of ar(y)){const d=(q[0]-x)**2+(q[1]-z)**2;if(d<b){b=d;t=q[2]}}return [t,y]},30);cam.add(mid);pt('grip',mid);
 const ft=loft([[-44.3,-1.3],[-43.7,-.4],[-42.5,0],[-41,0]].map(([y,o])=>gsec(y,o)),blk,{crease:34});cam.add(ft);pt('grip',ft)}
/* thin smooth cover that follows the outside of the grip from u0, round the corner, to w1 on the rear */
const lid=(ys,u0,w1,o,t,m)=>{const row=(y,e)=>{const W=at(gW,y)+e,b=gb(y,82),a=[[-W,y,-u0]];for(const c of [.25,.5,.75,1])a.push([-W,y,-(u0+(b-10-u0)*c)]);for(let i=1;i<=6;i++){const t=i/6*PI/2;a.push([-(W-7.5+7.5*Math.cos(t)),y,-(b-10+(10+e)*Math.sin(t))])}for(const c of [.5,1]){const w=80.2+(w1-80.2)*c;a.push([-w,y,-(gb(y,w)+e)])}return a};return loft(ys.map(y=>{const a=row(y,o),b=row(y,o-t);return [...a,...b.reverse()]}),m,{crease:36})};
{const u=lid([13.9,14.3,18,22,22.6],9.3,75.5,.35,.8,blk);cam.add(u);pt('grip',u)}
const round=(q,n=2)=>{for(let k0=0;k0<n;k0++)q=q.flatMap((a,i)=>{const b=q[(i+1)%q.length];return [[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});return q};
/* find the surface: start point and direction in mm, up = direction of the print. Returns a group that lies on the surface. */
const RC=new T.Raycaster,solid=[];const resolid=()=>{solid.length=0;cam.children.forEach(o=>o.isMesh&&solid.push(o))};resolid();
const snap=(p,d,up=[0,1,0],lift=0)=>{k.scene.updateMatrixWorld(true);const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects(solid,false)[0];if(!h){console.log('no surface',p,d);return G(cam,...p)}
 const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,lift);return F(cam,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};

const S1=[];/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring, with its number */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.3,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.3,btn,{top:r-.35}));if(o.red){const c=ring(r-.35,r-.9,.14,red);put(b,c,0,0,1.28)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.3);if(s){const t=txt(s,o.h||2.7);t.rotation.z=o.rot||0;put(b,t,0,0,1.42)}return g};

/* tally lamps: i 0 front, 1 rear (also the green power indicator), 2 handle */
const tally=(s,i)=>{const off='#6b7073';if(!s||!s.pw)return off;const [on,set='']=(s.tl||'On,On,On|Power/Media/Tally In (PGM)').split('|');
 const red=(/^(Power|REC)/.test(set)&&s.rec)||(/Tally In/.test(set)&&s.tally=='PGM');
 return red&&on.split(',')[i]!='Off'?'#ff2a1c':i==1?'#35d05a':off};

/* ================= lens mount ================= */
resolid();solid.push(topPlate);
{const m=G(cam);lathe(m,[[3,36.4],[1.8,36.3],[1.5,34.9],[.7,34.7],[.5,34.2],[.5,32.5]],bd2);
 const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32}),sr=lathe(m,[[1.5,32.5],[.2,32.5],[0,32.2],[0,27.5],[.3,27.2],[2,27.2]],sil);pt('mount',sr,{zoom:8,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.5,27.2],[1.5,25.9],[3,25.8],[9,25.3],[9.5,24.8],[19.5,24.8]],dk);
 for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3+.5,g=G(m);for(let j=-6;j<=6;j++){const q=a+j*.045;const b=box(1.8,1.3,1.1,sil);b.rotation.z=q;put(g,b,26.3*Math.cos(q),26.3*Math.sin(q),-2.4)}}
 for(const [x,y] of [[18.7,23.4],[-18.7,23.4],[25.2,-16],[-25.2,-16],[0,-29.9]])scr(m,x,y,-.05,1.9,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,rb(1.5,3.6,.25,.7,red,0),0,30,0);pt('index',ix,{zoom:5});
 const pin=G(m,29.7,0,0);pin.add(ring(1.7,1.2,.12,dk));pin.add(cyl(1.15,1.7,sil,{top:.8}));pt('lockpin',pin,{zoom:5});
 const lp=new T.Group;m.add(lp);for(const x of [1,-1])for(const y of [1,-1]){const g=G(lp,x*30,y*24.7,-2.8);g.rotation.z=Math.atan2(y*24.7,x*30);put(g,rb(12.5,9.5,1.9,3.2,blk,.5),-.5,0,0);g.add(ring(2.9,1.7,2,bd2));const h=k.mesh(new T.CylinderGeometry(1.6*S,1.6*S,.2*S,6),dk);h.rotation.x=PI/2;put(g,h,0,0,1.95)}pt('lockplate',lp,{zoom:6,at:[30*S,24.7*S,0]});
 const c=G(m);for(const [x,y] of [[-12.6,-18.7],[-10.3,-20.1],[-8.2,-21],[-5.7,-21.9],[-2.3,-22.5],[0,-22.6],[2.2,-22.5],[4.5,-22.1],[6.7,-21.6],[8.8,-20.8],[10.9,-19.8],[12.8,-18.6]])put(c,cyl(.7,1.2,gold,{top:.5}),x,y,-5.5);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-128+i*76/20)*PI/180;a.push([24.7*Math.cos(t),24.7*Math.sin(t)]);b.unshift([20.3*Math.cos(t),20.3*Math.sin(t)])}put(c,plate([...a,...b],4,dk,.1),0,0,-9.6)}pt('contacts',c,{zoom:5.5,at:[0,-21*S,-4*S],n:[0,.1,1]});
 /* light trap and sensor window. The sensor lies in the focal plane, 20 mm behind the mount. */
 put(m,rb(50,50,.5,2,dk,0),0,0,-20.6);put(m,frame(46,35,1.5,3.35,1,dk),0,0,-19.5);
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18}),sn=box(39.2,28.3,.3,sm);sn.material=sm;put(m,sn,0,0,-19.85);pt('sensor',sn,{zoom:6.5,n:[0,0,1]})}
/* lens release */
{const g=G(cam,0,0,-2.7),mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])];g.add(plate(mir([[35.5,9],[41,8.5],[45,6.6],[47,4.5],[48,2.5]]).reverse(),1.2,blk,.4));put(g,plate(mir([[35.5,6.3],[43,5.7],[45.8,4.4],[46.8,2]]).reverse(),2.4,btn,.7),0,0,-.3);put(cam,plate(mir([[40,8],[45,6.3],[47.5,4.5],[48,2.5]]).reverse(),4,blk,.2),0,0,-6.5);pt('release',g,{zoom:5.5,at:[42*S,0,2*S],n:[.5,.1,1]})}
/* front: assignable buttons 12 and 13, lamps, badge */
{for(const [x,n,id] of [[-39.1,12,'b12'],[39.1,13,'b13']]){const q=G(cam,x,-35,-3.4);q.add(cyl(6.3,2.3,blk,{top:5.9}));q.add(rnd(q,0,0,1.9,3.6,n,{red:n==13,h:2.6}));pt(id,q,{zoom:4.6});const l=G(cam,x<0?-26.5:28.8,-37.8,-2.62);l.add(txt(n==12?'AF LOCK':'REC',2))}
 put(cam,rb(82,79,.35,1.5,blk,.1),0,-.2,-2.75).visible=false;
 const l=G(cam,-40.1,31,-2.5);l.add(ring(3.9,2.9,.9,blk));l.add(cyl(2.9,.7,k.mat('#5f6566',{roughness:.25}),{top:2.5}));pt('aflamp',l,{zoom:4.6});
 const bd=F(cam,47.3,20.2,-5.2,[1,0,-.36],[0,1,0]);bd.add(rb(8,8.6,.7,1,k.mat('#a80805',{roughness:.45}),.15));put(bd,frame(8,8.6,.25,.5,1,blk),0,0,.6);put(bd,txt('C',5),0,0,.95);const e=F(cam,47.3,27,-4.1,[1,0,-.36],[0,1,0]);e.add(txt('EOS',2.4));
 /* tally and charge lamp in the shoulder */
 const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),t=new T.Group;cam.add(t);const s=loft([[33.9,46.2],[36.5,46],[38.8,45]].map(([y,x])=>[[x-2.3,y,-9],[x-2.3,y,-(3.6+(y-34)*.15)],[x,y,-(4.0+(y-34)*.15)],[x,y,-9]]),blk,{crease:40});s.material=lm;s.userData.ink=1;t.add(s);pt('lamp',t,{zoom:4.6,n:[.4,.4,1],at:[45*S,36.5*S,-4*S]});
 S1.push(s=>lm.color.set(tally(s,0)));
 /* air intake between the grip and the mount */
 const v=F(cam,-51,-17.7,-8.8,[1,0,0],[0,1,0]);v.add(rb(8.9,23.5,.5,1.3,'#000',.05));for(let i=0;i<8;i++)put(v,rb(8.3,1.15,1.1,.4,blk,.15),0,10-i*2.9,.2);pt('intake',v,{zoom:5.5,n:[.35,0,1]})}

/* ================= grip top ================= */
{/* REC button inside the zoom lever */
 const r=F(cam,-66.7,33.3,13.6,[1,0,0],[0,.4,-.916]);const zl=G(r);zl.add(cyl(8,2.2,blk,{top:7.7}));const lv=G(zl,0,0,1.2);lv.add(cyl(7.3,2.5,btn,{top:6.7}));put(lv,plate([[-3.2,-5],[3.2,-5],[2.6,-9.3],[-2.6,-9.3]],3.4,btn,.6),0,0,-.9);for(const x of [-1.7,-.55,.6,1.75])put(lv,box(.5,2.6,3.6,blk),x,-8.6,-.7);pt('zoom',zl,{zoom:5,n:[0,-.6,1],at:[0,-3*S,3*S]});S1.push(s=>{});
 const b=G(r,0,0,2);b.add(cyl(5.3,3.2,red,{top:4.6}));pt('rec',b,{zoom:4.6,n:[0,-.6,1]});
 const lay=(x,y,s,h=1.5,rot=0)=>{const q=snap([x,60,-y],[0,-1,0],[0,0,-1],.15),t=txt(s,h);t.rotation.z=rot;q.add(t)};lay(-59.2,-10,'W');lay(-75.4,-9.5,'T');
 /* dial for the index finger: a wheel standing across the grip in a raised housing */
 const hs=loft([[-4,37.3],[-3,41],[-1.8,42],[9,42],[10,41],[10.6,39]].map(([u,h])=>[[-60.3,36],[-60.5,h-.8],[-61.3,h],[-72.3,h],[-73.1,h-.8],[-73.3,36]].map(([x,y])=>[x,y,-u])),blk,{crease:28});cam.add(hs);pt('grip',hs);
 const wh=G(cam,-66.7,34.2,-4.7),w=G(wh);w.add(cyl(9,4.7,btn));for(let i=0;i<56;i++){const a=i/28*PI;for(let j=0;j<4;j++){const b=box(.55,.7,1,bd2);b.rotation.z=a+(j%2)*.056-PI/2;put(w,b,9.15*Math.cos(a+(j%2)*.056),9.15*Math.sin(a+(j%2)*.056),.7+j*1.1)}}S1.push(s=>w.rotation.z=-(s.dg||0)*.2);put(cam,box(18.8,3,5.5,bd2),-66.7,38.8,-2.3);pt('gdial',wh,{zoom:5,n:[0,1,.5],at:[0,8*S,2.3*S]});
 const f=snap([-81.3,60,8.4],[0,-1,0],[-.55,0,-1],-.35);f.add(rnd(f,0,0,0,3.3,11,{h:2.3}));pt('b11',f,{zoom:4.6,n:[0,.4,1]});{const q=snap([-80.4,60,1.8],[0,-1,0],[-.55,0,-1],.18);q.add(txt('FUNC M-Fn',1.1))}}

/* ================= rear unit with the screen ================= */
const PX0=45.3,PX1=-34.7;/* the screen panel, terminal side and grip side */
{slab([[LX,-44.3],[LX,33],[52,35.5],[-28,35.5],[-34.8,24],[-39.8,-19.5],[-39.8,-44.3]],null,44,61.5);const base=cam.children.at(-1);pt('body',base);
 /* housing above the screen */
 const tp=loft([[61.4,LX,35.4],[63.5,LX,35.3],[66.5,52.6,34.4],[68,51.4,31],[69.3,50,26.5],[69.7,49.6,23.9]].map(([u,x,y],i)=>{const xr=[-28,-27.6,-25.5,-23,-21,-20][i];return [[x,23.7],[x,y-2.5],[x-2.5,y],[10,y],[xr+3,y],[xr,y-2.5],[xr,23.7]].map(([a,b])=>[a,Math.max(b,23.6),-u])}),blk,{crease:26});cam.add(tp);pt('body',tp);
 {const f=slab([[-20,23.7],[-20,29],[-26,33.5],[-34.3,33.5],[-34.3,23.7]].reverse(),null,60,63.5,blk,.6);pt('body',f);scr(E,38,28.6,55.4,1.9,bd2);const q=slab([[-28.3,26],[-28.3,32.8],[-39.5,32.8],[-41.8,30.5],[-41.8,26]].reverse(),null,46,55.5,blk,.7);pt('body',q)}
 /* strip beside the hinge, and the part under the screen */
 const sd=(o,u0,u1,b=.8)=>{const s=slab(o,null,u0,u1,blk,b);pt('body',s);return s};
 for(const [a,b] of [[6.4,24],[-38,-18.4]])sd([[PX0+.4,a],[LX,a],[LX,b],[PX0+.4,b]],61.4,70);
 const lw=loft([[61.4,-36.9,-44.3],[66,-36.9,-44],[68,-36.9,-42.5],[69.6,-36.9,-39]].map(([u,a,b])=>[[LX,a],[LX,b+1.5],[LX-1.5,b],[-38.3,b],[-39.8,b+1.5],[-39.8,a]].map(([x,y])=>[x,y,-u])),blk,{crease:26});cam.add(lw);pt('body',lw);
 const rs=sd([[-35.2,-36.9],[-35.2,-21],[-36.5,-19.8],[-38,-20],[-39.8,-22.5],[-39.8,-36.9]].reverse(),61.4,69.6,.5);
 /* air intake at the rear */
 const v=G(E,16.1,-39.2,68.6);v.add(rb(24.5,6.4,.6,.6,'#000',.05));for(const x of [-8.4,-4.1,.200,4.5,8.8])put(v,rb(2.3,6.2,1.2,.5,blk,.2),x,0,.3);v.rotation.x=.12;scr(v,6.4,-1,.7,1.3,nik);pt('intakeb',v,{zoom:5.5,n:[0,-.2,1]});
 /* recess behind the screen: screws, arcs and speaker */
 const P=G(E,0,0,61.5);put(P,rb(80,60.2,.12,1.5,k.mat('#131416',{roughness:.7}),0),-5.3,-6.5,0);
 for(let r of [25,27]){const a=[];for(let i=0;i<=24;i++){const t=(-62+i*124/24)*PI/180;a.push([-45+r*Math.cos(t),-6+r*Math.sin(t)])}line(P,a,.3,.16,'#1a1b1d')}for(const [x,y] of [[-32.5,18.5],[8,18]])scr(P,x,y,.1,1.5,bd2);
 const sp=G(P,19.5,-3.3,.14);for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=i*1.3+(j%2?.65:0),y=j*1.15;if(Math.hypot(x,y)<4)put(sp,cyl(.5,.04,'#000',{seg:10}),x,y,0)}pt('speaker',sp,{zoom:4.6,n:[0,0,1]});for(const y of [14,-28.5])put(P,rb(2.2,7,.2,1,dk,0),30.5,y,.1);k.extra('lcd',P);
 /* hinge */
 const h=G(E,-49.7,-6,61.5);h.add(rb(7.6,23.6,8.6,1.2,blk,.6));pt('hinge',h,{zoom:5.5,n:[-.5,.1,1]});
 /* the screen, closed with the picture outwards, and swung open */
 const sc=k.screen(63.2*S,42.15*S,1280,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C50_LCD.start()}catch(e){q=window.C50_LCD.start()}c.save();c.setTransform(w/640,0,0,H/427,0,0);window.C50_LCD(c,q);c.restore()});let first=1;
 const unit=()=>{const g=new T.Group;g.add(rb(80,60.2,7.6,1.6,blk,.7));put(g,rb(76.8,56.2,.3,1.2,k.mat('#040506',{roughness:.12,metalness:.25}),.05),-.200,.4,7.5);const m=first?sc:sc.clone();first=0;put(g,m,-.250,.350,7.9);pt('lcd',g,{zoom:7,n:[0,.05,1]});return g};
 const a=G(E,-5.3,-6.5,62.3);const u1=unit();a.add(u1);k.extra('lcd',u1,true);const b=G(E,-93.2,-6.5,62.3),u2=unit();b.add(u2);k.extra('lcd',u2)}
/* buttons above the screen, lamp */
{const q=slab([[28,24.5],[48.5,24.5],[48.5,34.5],[28,34.5]],null,66,68.3,blk,1.5);pt('body',q);
 for(const [x,n,id,s,h] of [[43.5,14,'b14','COLOR',2.3],[33.5,'MENU','menu','',1.35]]){const g=G(E,-x,28.9,68.2);g.add(rnd(g,0,0,0,3,n,{h:h*.92}));pt(id,g,{zoom:4.6})}{const t=G(E,-38.5,33.5,68.35);t.add(txt('COLOR',1))}
 resolid();solid.push(topPlate);const l=snap([0,29.5,-95],[0,0,1],[0,1,0],.05);l.add(rb(5.8,2.8,.3,1.2,blk,.05));const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),m=rb(4.3,1.5,.3,.7,dk,.05);m.material=lm;m.userData.ink=1;put(l,m,0,0,.150);pt('lampb',l,{zoom:4.6});
 S1.push(s=>lm.color.set(tally(s,1)))}

/* ================= rear of the grip ================= */
resolid();solid.push(topPlate);
{const pl=(o,u0,u1,b=1)=>{const p=slab(o.map(([w,y])=>[-w,y]),null,u0,u1,blk,b);cam.updateMatrixWorld(true);solid.push(p);pt('grip',p);return p};
 pl(round([[40,33],[60,33],[63.5,31],[63.5,17],[64.7,14],[64.7,-3],[69,-9],[69,-25],[65,-31],[65,-41.5],[40,-41.5]],1),46,48.7,.4);
 pl(round([[35,26],[43,26.5],[52.2,23],[52.2,13],[46.5,10],[35,7]],2),46,52.5,1.5);
 pl(round([[54,17],[64,17],[64,7],[54,7]],1),46,49.3,.6);
 const q=(id,g,o)=>pt(id,g,o||{zoom:4.6}),A=(w,y,l=0)=>snap([-w,y,-90],[0,0,1],[0,1,0],l),lb=(w,y,s,h=1.45)=>A(w,y,.15).add(txt(s,h));
 {const j=A(43.7,17.5);j.add(ring(6,5,.9,blk));const s=G(j,0,0,.2);s.add(cyl(3.6,2.5,dk));put(s,cyl(5,2.2,btn,{top:4.7}),0,0,2.2);for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)if(Math.hypot(x,y)<3.7)put(s,box(.75,.75,.5,blk),x*1.2,y*1.2,4.35);q('joy',j)}
 for(const [w,y,n,id] of [[56,26.3,1,'b1'],[59,12,2,'b2'],[57,1.9,3,'b3'],[44,0,4,'b4']]){const b=A(w,y,-.1);b.add(rnd(b,0,0,0,3.2,n,{h:2.4}));q(id,b)}
 {const b=snap([-80,21.2,-90],[0,0,1],[0,1,0],-.2);b.add(rnd(b,0,0,0,3,5,{h:2.3}));q('b5',b)}
 lb(47.8,29.6,'AF-ON');lb(57.3,18.6,'MAGN.');lb(43,5.7,'DISP');lb(50.5,5.7,'MENU');lb(43.5,-5.8,'INFO',1.3);lb(79.7,15.7,'AUTO IRIS',1.25);lb(48,-31.2,'MEDIA',1.05);lb(58.5,-31.2,'CANCEL',1.05);
 {const g=A(52.7,8.5,.15);g.add(ring(1.05,.8,.03,k.mat(ink)));line(g,[[.75,-.75],[1.7,-1.7]],.35);const h=A(50.6,-3.5,.15);line(h,[[-1.2,1.2],[1.2,1.2],[1.2,-1.2],[-1.2,-1.2],[-1.2,1.2]],.25);h.add(txt('Q',1.3))}
 {const s=A(55,-16.5,-.2);s.add(ring(13.3,12.6,.7,blk));const d=G(s);d.add(k.tube(12.5*S,11.3*S,6*S,3*S,btn));for(let i=0;i<48;i++){const a=i/24*PI,b=box(3.8,.55,.5,blk);b.rotation.z=a;put(d,b,9.4*Math.cos(a),9.4*Math.sin(a),2.9);const c=box(.7,.7,2.2,blk);c.rotation.z=a;put(d,c,12.1*Math.cos(a),12.1*Math.sin(a),1.2)}S1.push(v=>d.rotation.z=-(v.ds||0)*.26);q('seldial',d,{zoom:5});const c=G(s);c.add(cyl(5.9,1.6,dk));c.add(ring(5.9,5,1.9,btn));c.add(cyl(4.2,2.4,btn,{top:3.9}));put(c,txt('SET',1.9),0,0,2.5);q('setb',c)}
 for(const [w,id] of [[48.6,'media'],[58,'cancel']]){const b=A(w,-36.2,-.1);b.add(rnd(b,0,0,0,3.2,''));const i=G(b,0,0,1.42);if(id=='media'){line(i,[[-1.7,1.2],[1.7,1.2],[1.7,-1.2],[-1.7,-1.2],[-1.7,1.2]],.25);const t=new T.Mesh(new T.CircleGeometry(.8*S,3),flat(ink));t.userData.ink=1;i.add(t)}else{line(i,[[-1.5,1],[1.5,1]],.28);line(i,[[-.5,1.5],[.5,1.5]],.28);line(i,[[-1.1,1],[-.9,-1.6],[.9,-1.6],[1.1,1]],.28);for(const x of [-.4,.4])line(i,[[x,.4],[x,-1]],.2)}q(id,b)}}

/* ================= top ================= */
{const dn=(w,u,l=0,up=[0,0,1])=>snap([-w,90,-u],[0,-1,0],up,l),q=(id,g,o)=>pt(id,g,o||{zoom:4.6}),hole=(p,r=3.175,m=nik)=>{p.add(ring(r+.85,r,.35,m));p.add(cyl(r,.12,'#000'))};
 for(const [w,n,id,s] of [[50,8,'b8','LOCK'],[62.2,9,'b9','PEAKING'],[74.2,10,'b10','WFM']]){const g=G(U,w,-18.5,39.5);g.add(rnd(g,0,0,0,3.3,n,{h:2.3}));q(id,g)}
 for(const [w,s] of [[50,'LOCK'],[62.2,'PEAKING'],[74,'WFM']])dn(w,12.6,.14).add(txt(s,1.5));{const g=dn(69.5,24,.14);for(const x of [-1.1,1.1])line(g,[[x-.9,.9],[x+.9,.9],[x+.9,-.9],[x-.9,-.9],[x-.9,.9]],.22)}
 {const g=G(U,67.7,-39.3,35.7);g.add(cyl(6.3,1.2,blk,{top:5.9}));g.add(rnd(g,0,0,.700,3.6,7,{red:1,h:2.3}));q('b7',g);dn(67.7,30.6,.14).add(txt('REC',1.5))}
 {const g=G(U,45.7,-37.4,35.4);const d=G(g);d.add(cyl(9.3,4.1,btn,{seg:72}));for(let i=0;i<72;i++){const a=i/36*PI;for(let j=0;j<3;j++){const b=box(.55,.55,.9,bd2);b.rotation.z=a+j%2*.044;put(d,b,9.3*Math.cos(a+j%2*.044),9.3*Math.sin(a+j%2*.044),1+j*1.1)}}put(d,ring(8.6,4.7,.4,blk),0,0,4);S1.push(s=>d.rotation.z=-(s.dt||0)*.2);q('tdial',d,{zoom:5});const b=G(g,0,0,3.7);b.add(cyl(4.3,.7,btn));put(b,txt('6',2.3),0,.7,.8);put(b,txt('MODE',1.3),0,-1.9,.8);q('b6',b)}
 /* mounting holes, focal plane mark, microphones, screws */
 const th=new T.Group;U.add(th);for(const w of [29,-29]){const g=G(th,w,-17.7,40.05);hole(g);g.add(ring(5.1,4,.3,blk))}pt('tophole',th,{zoom:7,at:[29*S,-17.7*S,40*S]});for(const w of [17,-17])scr(U,w,-11.7,40,1.9,bd2);
 {const f=dn(-46,17,.14);f.add(ring(1.2,.95,.03,k.mat(ink)));line(f,[[0,-2.2],[0,2.2]],.26);q('focal',f,{zoom:4.6,n:[0,1,-.4]})}
 const mc=new T.Group;U.add(mc);for(const w of [20.7,-20.7]){const g=G(mc,w,-34.3,40.02);g.add(rb(3.4,2.2,.15,1,blk,.05));put(g,rb(2.5,1.3,.1,.6,'#000',0),0,0,.120)}pt('mic',mc,{zoom:6.5,at:[0,-34.3*S,40*S]});
 /* multi-function shoe in its recess */
 {put(U,box(21.9,30,.4,dk),0,-32,35.5);for(const s of [1,-1])put(U,box(.3,24,3.9,bd2),s*10.85,-29,37.4);put(U,box(21.9,.3,3.9,bd2),0,-17.2,37.4);
  const fr=[[-14.5,-14.8],[14.5,-14.8],[14.5,-46],[10,-50.3],[-10,-50.3],[-14.5,-46]].reverse(),ho=[[-11,-17],[11,-17],[11,-50.2],[-11,-50.2]];
  for(const s of [1,-1]){const b=loft([[39,14.6],[46,14.6],[50.5,11.2]].map(([u,w])=>[[10.9,35.3],[w,35.3],[w,39.7],[w-.5,40.1],[10.9,40.1]].map(([x,y])=>[s*x,y,-u])),blk,{crease:28});cam.add(b);pt('body',b)}
  const sh=G(U,0,-29,35.8),mm=new T.Group,mt=k.mat('#c2c6c8',{metalness:.85,roughness:.34});put(mm,rb(21,23,.3,.6,k.mat('#26282b'),.05),0,0,0);put(mm,box(21,4,2.4,mt),0,9.7,1.2);for(const s of [1,-1]){put(mm,box(1.3,24,3.6,mt),s*9.9,0,1.8);put(mm,box(3.6,22,.8,mt),s*8.7,-1,3.5)}put(mm,rb(11,12,.9,.8,dk,.1),0,-1.5,.3);for(let i=0;i<21;i++)put(mm,box(.28,2.6,.12,gold),-4.2+i*.42,3.3,1.25);for(const [x,y] of [[-4.5,-4.5],[4.5,-4.5],[0,6.5]])put(mm,cyl(1,.3,nik),x,y,.4);sh.add(mm);pt('mfshoe',mm,{zoom:5.5});k.extra('shoe',mm);
  const cv=new T.Group;put(cv,plate([[-10.5,11.7],[10.5,11.7],[10.5,-15],[7.8,-19],[-7.8,-19],[-10.5,-15]].reverse(),3.9,k.mat('#17181a',{roughness:.7}),.5),0,0,.2);put(cv,plate([[-6.2,4.5],[6.2,4.5],[6.2,-5],[7.6,-11.9],[-7.6,-11.9],[-6.2,-5]].reverse(),.4,blk,.1),0,0,4);for(const y of [-1.5,0,1.5])put(cv,box(7,.8,.5,btn),0,-4+y,4.4);sh.add(cv);pt('shoecover',cv,{zoom:5.5});k.extra('shoe',cv,true)}
 /* ribs in front of the lamp */
 for(let i=0;i<7;i++){const x=-8.4+i*2.8,short=i==3;put(U,rb(1.3,short?3.3:7.3,.5,.6,dk,.1),x,short?-57:-54.8,35.45)}scr(U,0,-54,35.5,1.7,bd2);
 /* power switch */
 {const g=G(U,-20,-59.5,35.3);g.add(cyl(6.6,2.2,blk,{top:6.3}));const w=G(g,0,0,1.2);w.add(cyl(5.2,2.6,btn,{top:4.7}));put(w,rb(3.2,13,4.2,1,btn,.6),0,-1.2,.8);put(w,box(.7,4,.1,k.mat(ink)),0,2.5,5.03);S1.push(s=>w.rotation.z=s.psw=='photo'?PI/4:s.psw=='off'?0:s.psw=='video'||s.pw!==0?-PI/4:0);pt('power',g,{zoom:5});
  const l=(w,u,s,h=1.35)=>dn(w,u,.16).add(txt(s,h));l(-20,47.8,'OFF');l(-24.2,50.4,'PHOTO',1.2);l(-15.9,50.4,'VIDEO',1.2);line(dn(-20,50.7,.16),[[0,-1.1],[0,1.1]],.25);for(const w of [-24.7,-15.3])dot(dn(w,53,.14),0,0,.35)}
 {const e=slab([[27.5,35.3],[27.5,36.9],[29,37.6],[48,37.6],[50.5,35.3]].reverse(),null,43,58.5,blk,.8);pt('body',e);cam.updateMatrixWorld(true);solid.push(e);const n=dn(-39,51,.14);n.add(txt('EOS C50',3));
  const w=dn(-41,63.9,.14);w.add(plate([[-2.2,.4],[-.3,.4],[-.3,-1.1],[-2.2,-1.1]].reverse(),.03,k.mat(ink),0));for(const s of [1,-1]){const t=new T.Mesh(new T.CircleGeometry(.9*S,3),flat(ink));t.userData.ink=1;t.rotation.z=PI/2;put(w,t,s*1.9,-.7,.06)}dot(w,0,1,.55)}
 /* strap mounts */
 for(const [s,x,u,id] of [[1,49.2,30,'strapl'],[-1,-83.2,33,'strapr']]){const g=G(cam,x,33.5,-u);g.add(rb(4,1,13,.4,blk,.1));put(g,box(1,1,1,blk),0,0,0).visible=false;const f=G(g,s*1.7,1.3,0);f.rotation.y=PI/2;put(f,frame(17,7,1.2,1.7,2,blk),0,.700,-.6);const b=G(g,-s*1.5,.700,0);b.rotation.x=-PI/2;b.add(rb(5.5,13.5,1.8,1.2,blk,.4));scr(b,0,0,1.8,1.8,bd2);pt(id,g,{zoom:5.5,n:[s,.9,0]})}}

/* ================= side with the terminals ================= */
{const P=G(L,0,0,LX),cvm=k.mat('#17181a',{roughness:.72});
 {const g=G(P,16.7,26.6,0);g.add(ring(4.9,3.175,.6,blk));g.add(ring(3.9,3.175,.75,nik));g.add(cyl(3.175,.3,'#000'));pt('sideholel',g,{zoom:5});scr(P,12.7,21.5,0,1.8,bd2);scr(P,62,-35.5,.05,1.8,bd2)}
 const cov=(id,o,f,at0)=>{const g=new T.Group;put(g,plate(o.slice().reverse(),.6,cvm,.2),0,0,0);if(f)f(g);P.add(g);pt(id,g,{zoom:5.5,at:[at0[0]*S,at0[1]*S,0]});k.extra('open',g,true)},
  hp=(g,x,y,z,q=1)=>{const h=G(g,x,y,z),a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.7*q*Math.cos(t),2*q*Math.sin(t)])}line(h,a,.32*q);for(const s of [1,-1])put(h,rb(1*q,1.9*q,.03,.3*q,k.mat(ink),0),s*1.6*q,-.8*q,0)},
  us=(g,x,y,z)=>{const h=G(g,x,y,z);line(h,[[-3.2,0],[2.4,0]],.35);const t=new T.Mesh(new T.CircleGeometry(.9*S,3),flat(ink));t.userData.ink=1;put(h,t,3,0,.06);dot(h,-3.3,0,.85);line(h,[[-1.7,0],[-.7,1.3],[.6,1.3]],.3);dot(h,.8,1.3,.5);line(h,[[-.6,0],[.4,-1.3],[1.4,-1.3]],.3);put(h,box(.9,.9,.02,k.mat(ink)),1.7,-1.3,.05)},
  rm=(g,x,y,z)=>{const h=G(g,x,y,z);line(h,[[-1.9,2.2],[.1,2.2],[.1,-2.5],[-1.9,-2.5],[-1.9,2.2]],.35);line(h,[[-.9,2.2],[-.9,3.3],[1.9,3.3],[1.9,.6]],.35);put(h,rb(.9,1.7,.03,.3,k.mat(ink),0),1.9,-.4,0);dot(h,-.9,1,.4)};
 cov('mic35',[[10.3,18],[11.5,18.9],[23.5,18.9],[23.5,-18],[10,-18]],g=>{put(g,txt('MIC',2),17,9,.68);hp(g,17,-7,.66)},[17,0]);
 cov('usb',[[26.2,18.9],[40,18.9],[42.9,17.2],[42.9,-9.2],[26.2,-9.2]],g=>us(g,34.5,5,.66),[34.5,5]);
 cov('hdmi',[[26.2,-10.3],[42.9,-10.3],[42.9,-36.7],[26.2,-36.7]],g=>put(g,txt('HDMI',2.3),34.5,-23.5,.68),[34.5,-23]);
 cov('remote',[[10,-19],[23.5,-19],[23.5,-36.2],[10.5,-32.6]],g=>rm(g,17,-26.5,.66),[17,-27]);

 const bp=new T.Group;put(bp,plate([[9.7,18],[11.5,19.3],[40,19.3],[43.3,17.3],[43.3,-37],[24,-37],[9.7,-33]].reverse(),.3,pn,.05),0,0,0);P.add(bp);pt('body',bp);k.extra('open',bp);for(const [u,y] of [[17.3,16.5],[28,16.5],[15.5,-1.8],[17.3,-32.7]])scr(bp,u,y,.3,1.3,nik);for(const [u,y] of [[13,16.3],[41,16.3],[29.5,-6],[29.5,-11.3],[13,-20.5],[39.7,-34]])put(bp,cyl(1.25,.1,'#000'),u,y,.3);line(bp,[[10.5,-21.5],[22,-21.5],[22.3,-22],[22.3,-34],[21,-34.5]],.25,.33,'#3a3d3f');
 const o=(id,x,y,f,z=4.8)=>{const g=G(P,x,y,.28);f(g);pt(id,g,{zoom:z});k.extra('open',g)},jack=(g,R0,r,m)=>{g.add(ring(R0,r,.8,m));g.add(ring(r+.500,r,.900,gold));g.add(cyl(r,.2,'#000'))};
 o('mic35',16.7,8.2,g=>{jack(g,3.2,1.75,k.mat('#1c1d20'));put(g,txt('MIC',1.7),3.7,5,.12)});o('phones',15.7,-12.6,g=>{jack(g,4.4,1.75,k.mat('#1c1d20'));for(let i=0;i<24;i++){const a=i/12*PI,b=box(.7,.5,.8,blk);b.rotation.z=a;put(g,b,4.5*Math.cos(a),4.5*Math.sin(a),.4)}hp(g,4.7,6.3,.12,.8)});
 o('remote',17.2,-26.7,g=>{jack(g,2.4,1.25,k.mat('#1c1d20'));rm(g,-4.2,-.3,.12)});
 o('usb',33.2,11.9,g=>{const r=G(g);r.rotation.z=PI/2;r.add(rb(10.2,4.3,.5,2,k.mat('#26282b'),.1));put(r,frame(9,3.2,.5,.35,1.55,nik),0,0,.4);put(r,rb(8.3,2.5,.1,1.2,'#000',0),0,0,.4);put(r,rb(6.5,.7,.5,.3,dk,0),0,0,.5);us(g,0,-7.7,.12)});
 o('hdmi',31.6,-25.3,g=>{const q=[[-2.3,7.2],[1,7.2],[2.3,5.7],[2.3,-5.7],[1,-7.2],[-2.3,-7.2]].reverse();g.add(plate(q.map(([x,y])=>[x*1.35,y*1.08]),.7,nik,.1));put(g,plate(q,.1,'#000',0),0,0,.72);put(g,box(1,10.5,.5,dk),-.4,0,.8);put(g,txt('HDMI\nOUT',1.7),6.2,9.5,.12);const t=new T.Mesh(new T.CircleGeometry(.7*S,3),flat(ink));t.userData.ink=1;put(g,t,-4.5,0,.12)});
 /* TIME CODE in the upper corner */
 {const c=new T.Group;const q=[[39.7,22],[39.7,33.8],[41,35.2],[57.5,35.2],[59.3,33.8],[59.3,19.2],[45,19.2]];put(c,plate(q.slice().reverse(),1.1,cvm,.4),0,0,-.5);put(c,txt('TIME CODE',1.8),49.5,26.8,.68);P.add(c);pt('timecode',c,{zoom:5.5,at:[49.5*S,27*S,0]});k.extra('open',c,true);
  const t=new T.Group;put(t,plate(q.slice().reverse(),.5,pn,.1),0,0,-.25);{const g=G(t,48.7,28.7,.25);g.add(ring(4.3,3.5,.5,nik));g.add(k.tube(3.3*S,3.3*S,2.5*S,2*S,met));g.add(cyl(2.5,.2,k.mat('#d8d6cf')));g.add(cyl(1.1,1.2,k.mat('#d8d6cf')));put(g,cyl(.45,.2,gold),0,0,1.2)}put(t,txt('TIME CODE',1.5),48,22,.35);for(const [u,y] of [[56.2,31.7],[56.5,22.3]])scr(t,u,y,.25,1.5,nik);put(t,cyl(1.15,.1,'#000'),57,27,.25);P.add(t);pt('timecode',t,{zoom:4.8,at:[48.7*S,28*S,0]});k.extra('open',t)}
 /* exhaust */
 {const g=new T.Group;put(g,box(11.4,60.5,.3,'#000'),52.4,-12.1,0);for(let i=0;i<13;i++){const b=rb(10.9,2.6,.7,.3,blk,.15);put(g,b,52.4,16-i*5,.1);put(g,box(10.7,.35,.5,bd2),52.4,13.9-i*5,.15)}for(const u of [46.3,58.3])put(g,box(1,60.5,.5,blk),u,-12.1,.1);P.add(g);pt('exhaust',g,{zoom:7,at:[52.4*S,-12*S,0]})}
 /* opening for the DC coupler cord, on the inside of the grip */
 {const g=G(cam,-55.2,-35,-1.5);g.rotation.y=PI/2;g.add(rb(8.5,17,.5,.6,cvm,.15));line(g,[[-4,5.5],[4,5.5]],.3,.52,'#050506');pt('dchole',g,{zoom:5.5,n:[.35,-.1,1]})}}

/* ================= grip side ================= */
{const g=G(R,-16.2,26.7,87.7);g.add(ring(6.7,3.9,.6,blk));g.add(ring(4,3.175,.750,nik));g.add(cyl(3.175,.3,'#000'));pt('sideholer',g,{zoom:5});
 const al=new T.Group,lm=[0,1].map(()=>new T.MeshBasicMaterial({color:'#3a3d3f',toneMapped:false}));R.add(al);put(al,rb(12.7,3.3,.3,1.6,blk,.05),-36.9,17.2,88);for(const [u,i] of [[41,0],[32.8,1]]){const q=rb(3,1.4,.3,.65,dk,.05);q.material=lm[i];q.userData.ink=1;put(al,q,-u,17.2,88.15)}pt('access',al,{zoom:4.8,at:[-37*S,17*S,88*S]});put(R,txt('CFexpress',1.7),-41.3,20.7,88.13);put(R,txt('SD',1.7),-32.5,20.7,88.13);
 S1.push(s=>[0,1].forEach(i=>{const on=s.sd?i==1:i==0;lm[i].color.set(!s.pw||s.led=='Off'?'#3a3d3f':on||s.two?s.rec?'#ff2a1c':'#2ee05c':'#3a3d3f')}));
 const dm=k.mat('#101113',{roughness:.65}),cd=new T.Group;cam.add(cd);cd.add(lid([-32.5,-32.1,-28,-20,-10,0,8,13.5,13.9],16.8,76.5,.45,1.2,dm));{const f=G(R,0,-9,88.15);put(f,rb(16,25.5,.2,2,dk,.05),-30.5,0,-.05);put(f,rb(8.5,24,1.5,.8,dm,.3),-20.9,.300,-.3);for(const u of [31,33.2,35.5])put(f,rb(1.2,18.5,.7,.5,dm,.2),-u,0,.1);const t=txt('CARD OPEN',1.7);t.rotation.z=-PI/2;put(f,t,-41.5,-1.5,.08);const a=new T.Mesh(new T.CircleGeometry(.9*S,3),flat(ink));a.userData.ink=1;a.rotation.z=PI;put(f,a,-41.5,7.5,.08);R.remove(f);const h=G(cd);h.rotation.y=-PI/2;h.add(f)}pt('carddoor',cd,{zoom:6.5,at:[-88*S,-9*S,-33*S],n:[-1,.1,0]});k.extra('cards',cd,true);
 const op=new T.Group;R.add(op);put(op,rb(35,46.3,.3,1,pn,.05),-34.7,-9.3,87.9);for(const [u,n,id,w,h] of [[41.5,1,'slot1',5,34],[36,2,'slot2',3,31]]){const g=G(op,-u,-4.5+(n==1?0:.5),88.2);g.add(rb(w,h,.7,.6,k.mat('#1d1e21'),.15));put(g,rb(w-1.7,h-2.5,.12,.4,'#000',0),0,0,.700);pt(id,g,{zoom:5});k.extra('cards',g.parent)}put(op,rb(6.5,5,1,.5,k.mat('#45494b',{roughness:.5}),.2),-41,-28,88.2);put(op,txt('1',2.2),-46.5,7.5,88.32);put(op,txt('2',2.2),-33.3,-24.5,88.32);
 const dr=G(op,-14.5,-9.3,88.3);dr.rotation.y=-1.75;const dp=G(dr,-18.5,0,-1.5);dp.add(rb(37,46.3,3,1.5,dm,.5));for(const x of [-10,2,12])put(dp,box(1,40,.6,blk),x,0,3);for(const y of [-15,15])put(dp,box(32,1,.6,blk),0,y,3);pt('carddoor',dr);k.extra('cards',op)}

/* ================= underside ================= */
{const Z=44.3,rec=k.mat('#050506',{roughness:.8});for(const x of [-14.4,-10.8,-7.2,-3.6,0,3.6,7.2,10.8,14.4]){let seg=[[10,50]];const a=Math.abs(x);const cut=(p,q)=>seg=seg.flatMap(([s,t])=>q<=s||p>=t?[[s,t]]:[[s,p],[q,t]].filter(([m,n])=>n-m>1.5));if(a<4.5){cut(14-(4-a)*.3,22.5);cut(38.5+a*.3,45.5)}for(const [s,t] of seg)put(B,rb(1.7,t-s,.12,.8,rec,0),x,-(s+t)/2,Z)}
 const br=k.mat('#3b3733',{metalness:.6,roughness:.5}),th=(id,u,r,o)=>{const g=G(B,0,-u,Z);g.add(ring(r+1.1,r,.4,o||nik));g.add(cyl(r,.15,'#000'));pt(id,g,{zoom:5})};th('tripod',18.2,3.175);th('antirot',42.2,2.7,blk);
 put(B,rb(24,32.5,.15,1.2,k.mat('#101113',{roughness:.75}),.03),29,-40.7,Z);put(B,rb(24,4.9,.35,1.8,bd2,.1),0,-54.5,Z);
 for(const [x,u] of [[40.7,14.4],[46.7,33.5],[41.7,60.5],[6.6,60.5],[13,12.3],[-12.7,12.3],[-31,12.3],[-32,60],[-41.3,40.5]])scr(B,x,-u,Z,1.7,bd2);for(const [x,u] of [[36.5,21],[-40.6,18.7]]){const g=G(B,x,-u,Z);g.add(ring(1.9,1.5,.1,rec))}
 /* battery cover on the foot of the grip */
 const q=round([[14.5,43.7],[35,43.7],[35,56.5],[37,57],[38,59],[38,75],[35,80],[27,83.3],[0,83.3],[-10,79.5],[-15.5,72.5],[-16.3,65],[-14.7,61],[-11,59.3],[14.5,57.5]].flatMap((a,i,l)=>{const b=l[(i+1)%l.length];return Math.hypot(b[0]-a[0],b[1]-a[1])>8?[a,[a[0]*.9+b[0]*.1,a[1]*.9+b[1]*.1],[a[0]*.1+b[0]*.9,a[1]*.1+b[1]*.9]]:[a]}),1).map(([u,w])=>[-w,-u]),area=o=>o.reduce((s,a,i)=>{const b=o[(i+1)%o.length];return s+a[0]*b[1]-b[0]*a[1]},0);if(area(q)<0)q.reverse();
 const door=()=>{const g=new T.Group;g.add(plate(q,.8,k.mat('#0d0e0f',{roughness:.6}),.25));const l=new T.Group;put(l,rb(8.5,13,.12,1.5,rec,0),-75.8,-9,.8);put(l,rb(3.5,10.5,1.1,1.4,btn,.3),-74.7,-9,.8);g.add(l);const t=txt('BATT.OPEN',1.7);t.rotation.z=-PI/2;put(g,t,-66.5,-9,.9);const a=new T.Mesh(new T.CircleGeometry(1.1*S,3),flat(ink));a.userData.ink=1;put(g,a,-63.5,-9,.9);put(g,box(1.5,20,.1,rec),-47.2,-24.7,.8);return [g,l]};
 const [c,l]=door();put(B,c,0,0,Z-.350);pt('battdoor',c,{zoom:7,at:[-68*S,-10*S,0]});pt('battlock',l,{zoom:5,at:[-75*S,-9*S,0]});k.extra('batt',c,true);
 const o=new T.Group;B.add(o);put(o,plate(q,.15,pn,0),0,0,Z);const [c2]=door(),h=G(o,-44.5,0,Z);h.rotation.y=2.05;put(h,c2,44.5,0,-.8);pt('battdoor',c2);
 const bt=G(o,-68,-10,Z);bt.add(rb(23.5,41,.3,1.5,'#000',0));put(bt,rb(21,38.4,.9,1.8,k.mat('#1b1c1f',{roughness:.55}),.3),0,0,.1);for(let i=0;i<5;i++)put(bt,box(1.6,2.2,.12,gold),-5.5,-9.5+i*3.2,1);const lk=rb(2.5,7,1.6,.6,k.mat('#8b9092'),.2);put(bt,lk,12.9,4,.1);pt('battery',bt,{zoom:6});k.extra('batt',o)}

/* ================= handle unit: x = distance behind the two mounting screws ================= */
{const HU=new T.Group;cam.add(HU);const H=G(HU,0,40,-17.7);H.rotation.y=PI/2;const hm=k.mat('#101113',{roughness:.62}),q=(id,g,o)=>pt(id,g,o||{zoom:5});
 const arc=(o,n=1)=>round(o.flatMap((a,i)=>{const b=o[(i+1)%o.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return l>14?[a,[a[0]+(b[0]-a[0])*2.5/l,a[1]+(b[1]-a[1])*2.5/l],[b[0]-(b[0]-a[0])*2.5/l,b[1]-(b[1]-a[1])*2.5/l]]:[a]}),n);
 const oo=arc([[-9,.2],[-16,1.2],[-23,5.2],[-61,33.5],[-66.5,39.5],[-68,46],[-68,60],[-60,78.3],[38,78.6],[47,76.5],[60,67.5],[65,61.5],[66,55],[66,40.5],[62,32],[39,5.5],[34,1.7],[28,.3]]),
  ho=arc([[-48.3,45],[-48.3,56],[-45.5,61],[-40,62.8],[37,62.8],[43.5,61],[49.5,56.5],[51,53],[51,47],[48.5,42.5],[31,23],[26.5,18],[20,16],[-10,16.2],[-15,17.5],[-44,38.5],[-47.3,41.8]]);
 {const b=holed(oo.slice().reverse(),ho,33.4,hm,3);put(H,b,0,0,-16.7);pt('handle',b,{zoom:13,n:[.1,.3,1],at:[-20*S,45*S,0]});for(const s of [1,-1])for(const [x,y] of [[-27.2,71],[11.5,71],[51,66.2],[58.1,37.3],[-58.4,38.9],[-17,7.8],[27.5,6.8]]){const g=scr(H,x,y,s*16.65,2,bd2);if(s<0)g.rotation.y=PI;pt('handle',g)}
  const w=plate(arc([[-46,58],[46,58],[44,62.9],[-46,62.9]].reverse(),0),15,hm,1.5);put(H,w,0,0,-7.5);pt('handle',w);const t=plate([[2.5,78.2],[41,78.3],[41,79],[2.5,79]],21,bd2,.2);put(H,t,0,0,-10.5);pt('handle',t);const ft=plate([[-2.5,15],[30,15],[31.5,23.9],[-1,23.9],[-2.5,22.5]],20,hm,1);put(H,ft,0,0,-10);pt('handle',ft)}
 {const n=plate([[-27.5,58.5],[-17,58.5],[-20,54.3],[-24.5,54.3]].reverse(),13,hm,.6);put(H,n,0,0,-6.5);pt('handle',n);const b=box(8,2.3,7,hm);put(H,b,-87,44.5,-20.5);pt('handle',b)}
 /* foot with the plug for the multi-function shoe, side blocks and locking knobs */
 {const f=plate([[-11,0],[35.5,0],[35.5,-4.3],[26,-4.3],[20,-.6],[-11,-.6]].reverse(),28,hm,.3);put(H,f,0,0,-14);pt('hplug',f,{zoom:7,n:[1,.12,.45]});const p=new T.Group;put(p,box(20,2.4,18.5,met),18,-2.7,0);put(p,box(6,2.8,14,bd2),6,-2.3,0);H.add(p);pt('hplug',p);
  for(const s of [1,-1]){const sb=loft([[15.5,-9.5,11.5,11],[17.5,-9.3,11.3,11],[34,-9.7,11.3,10.5],[36.6,-7.5,9,9.3],[37,-6.5,8,8.5]].map(([z,a,b,h])=>[[a,.1],[a+.3,h-1],[a+1.5,h],[b-1.5,h],[b-.6,h-1],[b,.1]].map(([x,y])=>[x,y,s*z])),hm,{crease:30});H.add(sb);pt('handle',sb);
   const kn=G(H,0,0,s*29);kn.rotation.x=-PI/2;const kg=G(kn);put(kg,cyl(8.1,3.5,btn,{top:8}),0,0,11.5);put(kg,cyl(7.7,7.7,btn,{top:7.3}),0,0,14.9);for(let i=0;i<30;i++){const a=i/15*PI,b=rb(.9,.9,7,.25,blk,.1);b.rotation.z=a;put(kg,b,7.55*Math.cos(a),7.55*Math.sin(a),15.2)}put(kg,ring(5,3,.25,blk),0,0,22.6);{const h=k.mesh(new T.CylinderGeometry(2.8*S,2.8*S,.2*S,6),dk);h.rotation.x=PI/2;put(kg,h,0,0,22.65)}put(kg,cyl(3.175,17,met),0,0,-5.7);pt('lockknob',kg,{zoom:5.5,n:[0,-.6,1],at:[0,0,18*S]})}}
 /* 1/4 inch holes */
 {const hl=(g)=>{g.add(plate(round([[-3.8,3],[0,8.3],[3.8,3],[4.7,0],[3.8,-3],[0,-8.3],[-3.8,-3],[-4.7,0]],1).reverse(),.5,bd2,.1));for(const y of [5.8,-5.8])scr(g,0,y,.45,1.5,nik);put(g,ring(3.9,3.175,.3,nik),0,0,.45);put(g,cyl(3.175,.1,'#000'),0,0,.5);pt('hhole',g,{zoom:6})},a=F(H,19.8,78.9,0,[1,0,0],[0,0,-1]);hl(a);const b=F(H,66,49.1,0,[0,1,0],[0,0,1]);hl(b)}
 /* box at the front */
 {const sec=(x,z,y0,y1,c)=>[[-z,y0+c],[-z+c,y0],[z-c,y0],[z,y0+c],[z,y1-c],[z-c*1.6,y1],[-z+c*1.6,y1],[-z,y1-c]].map(([a,b])=>[x,b,a]);const b=loft([sec(-120.5,25.5,53,79,2),sec(-119.5,28.5,48.5,80.5,3),sec(-117.5,32,45.7,82.5,4),sec(-112.5,32.3,45.5,87.5,4.2),sec(-108,32.3,45.5,89.5,4.3),sec(-71.2,32.3,45.5,89.5,4.3),sec(-71.1,32.3,45.5,82,4),sec(-52.6,32.3,45.5,82,4),sec(-51.6,31.5,46.5,81,4)],hm,{crease:18});H.add(b);pt('handle',b);
  const dp=o=>o.map(([x,z])=>[x,-z]),t=holed(dp([[-71,-17],[-66,-20.5],[-46,-20.5],[-39,-17],[-31,-9.5],[-31,9.5],[-41,19.5],[-49,23],[-62,22.5],[-71,17]]),null,13,hm,1.2);const g=G(H,0,70,0);g.rotation.x=-PI/2;g.add(t);pt('handle',t);
  for(const s of [1,-1]){const w=loft([[-71.3,89.5,25.4],[-65.5,89.5,25.4],[-52.8,83.5,27],[-51.6,82.3,27.5]].map(([x,y,e])=>[[21.5,81],[21.5,y],[e,y],[32.3,Math.min(y,85.2)-(y<85?1.5:0)],[32.3,78]].map(([z,q])=>[x,q,s*z])),hm,{crease:20});H.add(w);pt('handle',w)}
  /* tally lamp */
  const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),l=F(H,-110.3,88.55,0,[1,.36,0],[0,0,-1]);l.add(rb(7.3,2.2,.3,1,blk,.05));const m=rb(6.3,1.3,.4,.6,dk,.05);m.material=lm;m.userData.ink=1;put(l,m,0,0,.12);pt('hlamp',l,{zoom:5,n:[-.8,0,1]});S1.push(s=>lm.color.set(tally(s,2)))}
 /* accessory shoe */
 {const b=loft([[-103.5,13,89],[-101.5,12.5,93],[-74.5,12.5,93],[-71,14.5,89]].map(([x,z,y])=>[[x,88.5,-z-1],[x,y,-z],[x,y,z],[x,88.5,z+1]]),hm,{crease:25});H.add(b);pt('handle',b);const as=F(H,-87,92.8,0,[0,0,-1],[-1,0,0]),bm=k.mat('#1a1b1d',{metalness:.5,roughness:.45}),g=G(as);g.add(rb(22,28,.3,.5,bm,.1));for(const s of [1,-1]){put(g,box(1.2,28,1.4,bm),s*10.7,0,.6);put(g,box(4.5,24,.6,bm),s*8.6,-1,1.1)}put(g,ring(1.7,1.3,.1,dk),0,2,.3);for(const x of [3.5,-3.5])for(const y of [7,-8])scr(g,x,y,.3,1.5,nik);pt('hshoe',g,{zoom:6,n:[0,-.5,1]})}
 /* REC button with its lock lever, and the zoom rocker */
 {const g=F(H,-53.7,82.8,-5.5,[0,0,-1],[-1,0,0]),z=G(g);z.add(cyl(8.2,.9,blk,{top:7.9}));const lv=G(z);const a=[];for(let i=0;i<=10;i++){const t=(-40+i*80/10)*PI/180;a.push([12*Math.cos(t),12*Math.sin(t)])}for(let i=10;i>=0;i--){const t=(-40+i*80/10)*PI/180;a.push([7*Math.cos(t),7*Math.sin(t)])}put(z,plate(a,.5,dk,.1),0,0,.1);const nb=[];for(const [r,f] of [[11.5,1],[7,-1]])for(let i=0;i<=4;i++){const t=f*(-13+i*26/4)*PI/180;nb.push([r*Math.cos(t),r*Math.sin(t)])}lv.add(k.tube(7*S,6.7*S,5.4*S,1.9*S,btn));put(lv,plate(nb,2,btn,.3),0,0,.3);for(const t of [-.15,0,.15]){const b=box(3,.5,.4,blk);b.rotation.z=t;put(lv,b,9.5*Math.cos(t),9.5*Math.sin(t),2.3)}S1.push(s=>lv.rotation.z=s.hl?-.42:.42);q('hreclock',lv,{zoom:5,at:[8*S,0,1*S],n:[0,-.5,1]});const b=G(g);b.add(cyl(5,1.9,red,{top:4.5}));q('hrec',b,{zoom:4.8,n:[0,-.5,1]});
  const r=F(H,-53.5,82.8,8,[0,0,-1],[-1,0,0]),w=G(r);w.add(rb(9.5,22.5,.5,2.5,dk,.15));put(w,rb(6.5,18.5,2.2,1.5,btn,.8),0,0,.1);put(w,box(6.2,.4,.3,blk),0,0,2.2);q('hzoom',w,{zoom:5,n:[0,-.5,1]});for(const [y,s] of [[13.3,'T'],[-13.3,'W']])put(r,txt(s,1.6),0,y,.1).visible=false}
 /* INPUT 1 and 2 on the grip side */
 const gs=G(H,0,0,-32.3);gs.rotation.y=PI;/* local x runs forward */
 {const sk=new T.Group;put(sk,plate([[66.5,88.8],[66.5,81.5],[69,79],[105,79],[107.5,81.5],[107.5,88.8]],1.3,hm,.3),0,0,-1);for(const x of [73.5,99.7]){put(sk,ring(2.3,1.6,.500,nik),x,83.7,.300);put(sk,cyl(1.6,.2,'#000'),x,83.7,.350)}put(sk,box(20,2.5,.3,dk),86.6,87.5,.3);gs.add(sk);pt('msockets',sk,{zoom:6,at:[86.6*S,83.7*S,0],n:[0,.2,1]});
  for(const [x,n] of [[71.5,2],[98,1]]){for(const [a,b] of [[-10,10],[10.2,-9.8]])scr(gs,x+a,63.2+b,0,2,nik);const l=G(gs,x+3,76.4,.05);l.add(rb(9,2.6,.1,.4,k.mat('#c9cdce'),0));put(l,txt('INPUT '+n,1.42,{color:'#141517'}),0,0,.14);
   const c=G(gs,x,63.2,0);c.add(cyl(11.3,2.7,hm,{top:11}));put(c,cyl(10.4,1.5,hm,{top:5}),0,0,2.7);const tb=G(c,-.5,-14,1.5);tb.add(rb(10,5,1.5,2.3,k.mat('#a9adae',{roughness:.6}),.3));{const t=txt('PUSH',1.5,{color:'#33363a'});t.rotation.z=PI;put(tb,t,0,0,1.56)}put(c,rb(3.5,14,1.5,.8,hm,.3),-10.5,-10.5,.2);pt('input'+n,c,{zoom:5.5,n:[0,0,1]});k.extra('open',c,true);
   const o=G(gs,x,63.2,0);o.add(ring(11.3,8.8,1.3,hm));o.add(k.tube(8.8*S,8.8*S,7.7*S,1.7*S,met));o.add(cyl(7.7,.3,'#050506'));for(const [a,b] of [[-2.9,1.8],[2.9,1.8],[0,-3]])put(o,cyl(.95,1.5,gold,{top:.7}),a,b,.2);pt('input'+n,o,{zoom:5});k.extra('open',o);const op=G(o,0,-15,1.5);op.rotation.x=1.9;put(op,cyl(11,2.5,hm),0,-11,0);pt('input'+n,op)}}
 /* audio panel on the terminal side, under a clear lid */
 {const P=G(H,0,0,32.3),X=p=>-100.2+(p-210)/12,Y=p=>86-(p-25)/12;put(P,plate([[-112.3,47],[-112.3,79],[-106.5,83.5],[-61.5,83.5],[-55.7,78.5],[-55.7,47]].reverse(),.25,pn,.05),0,0,0);
  const tx=(s,px,py,h=1.62,o)=>put(P,txt(s,h,o),X(px),Y(py),.36),li=(pts,w=.3)=>line(P,pts.map(([a,b])=>[X(a),Y(b)]),w,.34);li([[300,72],[535,72]]);li([[420,72],[420,245]]);
  [0,1].forEach(i=>{const d=i*340,n=i+1;{const t=G(P,X(250+d),Y(72),.3);t.add(rb(9,2.7,.05,.7,k.mat(ink),0));put(t,txt('INPUT '+n,1.52,{color:'#141517'}),0,0,.1)}
   const sw=(px,py,w)=>{const g=G(P,X(px),Y(py),.25);g.add(rb(w,5,.3,2.3,dk,.05));const kn=G(g);put(kn,rb(6,4.1,1.5,1.9,btn,.3),0,0,.1);put(kn,box(.6,3.3,.1,k.mat(ink)),0,0,1.83);return [g,kn]};
   let [g,kn]=sw(250+d,125,11.3);slide('in'+n,g,kn,[[-2.2,0],[0,0],[2.2,0]],s=>['LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i]),{zoom:4.8});[g,kn]=sw(250+d,223,8.7);slide('ch'+n+'am',g,kn,[[-1.2,0],[1.2,0]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:4.8});
   tx('LINE',148+d,157);tx('MIC',152+d,190);tx('MIC\n+48V',350+d,161);li([[178+d,164],[225+d,164]]);li([[178+d,181],[250+d,181],[250+d,165]]);li([[304+d,181],[273+d,181],[273+d,165]]);for(const x of [225,250,273])dot(P,X(x+d),Y(164),.4,.35);
   tx('A',176+d,224);tx('M',326+d,224);li([[326+d,246],[326+d,288],[272+d,288]]);for(const x of [237,262])dot(P,X(x+d),Y(262),.35,.35);li([[250+d,278],[250+d,293]],.55);tx('CH'+n,(i?685:152),315);
   const w=G(P,X(248+d),Y(392),0),ro=G(w);w.add(cyl(6.7,.4,dk));ro.add(cyl(6.2,2.3,btn));for(let j=0;j<40;j++){const a=j/20*PI,b=box(.5,.55,2.2,bd2);b.rotation.z=a;put(ro,b,6.25*Math.cos(a),6.25*Math.sin(a),1.2)}for(let j=0;j<=10;j++){const a=(170-j*16)*PI/180,v=10-j;if(j%5==0){const t=txt(String(v),1.7,v==5?{color:'#141517'}:{});if(v==5)put(ro,rb(1.5,2.3,.05,.3,k.mat(ink),0),0,4.3,2.32);t.rotation.z=a-PI/2;put(ro,t,4.3*Math.cos(a),4.3*Math.sin(a),2.42)}else line(ro,[[4*Math.cos(a),4*Math.sin(a)],[4.7*Math.cos(a),4.7*Math.sin(a)]],.4,2.36)}pt('ch'+n,w,{zoom:5})});
  {const g=G(P,X(418),Y(345),.28);g.add(frame(12.3,16.3,.05,.2,1,k.mat(ink)));put(g,rb(12.3,5,.06,.8,k.mat(ink),0),0,5.65,0);put(g,txt('HANDLE\nINPUT 1/2',1.5,{color:'#141517'}),0,5.65,.14);const s=G(g,-1.9,-2.7,.02);s.add(rb(4.5,9,.3,2.1,dk,.05));const kn=G(s);put(kn,rb(3.7,4.2,1.5,1.5,btn,.3),0,0,.1);put(kn,box(3,.6,.1,k.mat(ink)),0,0,1.83);slide('hin',s,kn,[[0,-1.5],[0,1.5]],s=>+(s.ion??1),{zoom:4.8});put(g,txt('ON',1.6),3.6,-.200,.1);put(g,txt('OFF',1.6),3.6,-5,.1);dot(g,1.3,-1.5,.35,.1);dot(g,1.3,-3.7,.35,.1)}
  const lm=new T.MeshStandardMaterial({color:0xaab4b8,transparent:true,opacity:.13,roughness:.05,metalness:.1,depthWrite:false}),mk=()=>{const g=new T.Group,p=k.mesh(new T.PlaneGeometry(1,1),lm);p.geometry=k.plate([[-112,54],[-112,79.5],[-106.5,83.3],[-61.5,83.3],[-56,79.5],[-56,54],[-73.5,54],[-77,48],[-90,48],[-93.5,54]].map(([x,y])=>[x*S,y*S]).reverse(),.9*S,'#000',.1*S).geometry;p.material=lm;p.castShadow=false;p.userData.ink=1;g.add(p);return g},hg=y=>{};
  const lh=new T.Group;for(const x of [-100.2,-68.5]){const b=rb(6.7,6.3,3.5,.8,blk,.4);put(lh,b,x,86,-1)}put(lh,rb(25,3.5,2,1,hm,.4),-84.3,86,-.500);P.add(lh);pt('audlid',lh,{zoom:6.5,n:[0,0,1]});const a=mk();put(P,a,0,0,3.2);pt('audlid',a,{zoom:6.5,at:[-84*S,66*S,0]});k.extra('audl',a,true);const b=G(P,0,86,1.5),b2=mk();put(b,b2,0,-86,1);b.rotation.x=-2.3;pt('audlid',b);k.extra('audl',b)}
 k.extra('handle',HU);
 /* microphone holder: x to the side with the terminals, y above the lens axis, z forward */
 const M=G(HU,-65.6,0,71.9),tb=G(M,0,174.5,-14.8);{const mh=new T.Group;mh.add(k.tube(18.5*S,18.5*S,14.8*S,29.6*S,hm));tb.add(mh);for(let i=0;i<4;i++){const a=(i<2?1:-1)*(i%2?.95:PI-.95),r=rb(6.5,3.2,27,1.2,rub,.3);r.rotation.z=a-PI/2;put(mh,r,13.6*Math.cos(a),13.6*Math.sin(a),1.3)}put(mh,cyl(2.7,29.6,btn),-17.4,0,0);pt('micholder',mh,{zoom:8,n:[.3,.2,1],at:[0,0,15*S]});
  const lg=plate([[16,11],[26,6.5],[26.7,0],[26.7,-7.5],[15,-13.5]].reverse(),15,hm,.5);put(tb,lg,0,0,7.3);pt('micholder',lg);const ls=G(tb,20.5,7,18.2);ls.rotation.x=-PI/2;ls.add(cyl(3.5,6,met));put(ls,cyl(5,7.5,btn),0,0,5.1);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.5,.6,6.9,blk);b.rotation.z=a;put(ls,b,5*Math.cos(a),5*Math.sin(a),8.8)}pt('mlock',ls,{zoom:5.5,n:[0,-.5,1],at:[0,0,9*S]});
  const lo=new T.Group;M.add(lo);put(lo,rb(31.5,11,30,1.2,hm,.5),0,163,-15);const band=(y0,y1,z,w)=>{const h=(y1-y0)/2,cy=(y0+y1)/2,p=[];for(let i=0;i<=8;i++){const t=PI/2-i/8*PI;p.push([w-h+h*Math.cos(t),cy+h*Math.sin(t)])}for(let i=0;i<=8;i++){const t=-PI/2-i/8*PI;p.push([-w+h+h*Math.cos(t),cy+h*Math.sin(t)])}const inn=p.map(([x,y])=>[x*.89,cy+(y-cy)*.62]).reverse();put(lo,holed(p.slice().reverse(),inn,3.2,rub,.3),0,0,z)};for(const z of [-20,16.8]){band(149.5,158.7,z,19);band(135,147,z,17.5);put(lo,rb(12,5,3.2,1,rub,.3),0,148,z)}put(lo,rb(25,9,32,1,hm,.4),0,152.5,-16);put(lo,rb(18,6,34,1,hm,.4),0,140.8,-17);
  /* arm to the two sockets on the handle */
  const ar=loft([[8,136,142],[15,135.5,140.5],[27,133.5,138.5],[31,130,135],[36.5,127.5,129.5]].map(([x,a,b])=>[[x,a,-8],[x,b,-8],[x,b,8],[x,a,8]]),hm,{crease:30});lo.add(ar);put(lo,rb(3.5,9,32,1,hm,.4),31.5,123.7,-18.7);for(const z of [10.4,-15.8]){const c=cyl(3.2,1.5,nik);c.rotation.y=-PI/2;put(lo,c,29.7,123.7,z)}pt('micholder',lo);
  const pts=[[-8,-.5],[-8.7,-1.5],[-7.5,-2.3],[-2,-2.2],[0,-3],[2.5,-1.9],[6,-3.3],[6.8,-5.6],[5.5,-8],[2.5,-8.9],[-.5,-7.3],[-3,-6.9],[-7,-5.2],[-8.5,-6.3],[-8,-7.3],[-2,-9.3],[2.5,-10.3],[6,-9.4],[8,-6.5],[7.5,-2.5],[4.5,-.7],[2,.3],[-3,.2]],c=G(M,0,135,0),m=plate(pts.slice().reverse(),13,btn,.2);put(c,m,0,0,-6.5);pt('mclamp',c,{zoom:5.5,n:[.2,-.2,1],at:[0,-5*S,6*S]})}}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
