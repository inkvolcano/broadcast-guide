/* Canon EOS C70: 3D model. All sizes are in mm, measured from the dimension drawings in the instruction manual (p. 233-234). Labels, colours and finish follow the maker's product photos and the part pictures on p. 11-16.
   Scale: 1 unit = 18.2 mm (S = 0.055 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the terminals is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.C70_BUILD=k=>{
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
/* front surface: distance u at (x, y). Flat around the lens mount, a brow above it that stands forward in the middle, a lip with two buttons below it. */
const YE=[[0,44.6],[10,44.3],[16,43.3],[22,41.8],[28,40],[35,38],[42,36.3],[47,33],[60,33]],TI=[[0,-5.4],[8,-5.4],[13,-4.8],[17,-3.9],[20,-2.6],[25,-.8],[30,.5],[35,1.5],[43,2]],
 FC=[[0,0],[.1,.8],[.3,2.2],[.55,4],[.7,6],[.81,8.4],[.92,12],[.97,15.4],[1,19]],FE=[[0,0],[.15,1],[.4,3.3],[.72,6.3],[.9,8],[1,11]],BO=[[-64,6.5],[-62,4],[-58,2.3],[-50,.600],[-42,-1],[-39,.800],[-36,2]],LI=[[-64,4],[-62,.600],[-47,-3],[-45.5,-2.6],[-44.3,-1.2]],LE=[[-64,41],[-52,39.5],[-46.5,36],[-44.5,32]],
 CO=[[46,0],[49,1],[53,4],[57,6.7],[60,8.7]],
 SB=[[-64,43],[-62.5,49],[-60,53.5],[-57,56.3],[-53,58.3],[-48,59.4],[-44,60],[36,60],[40,58.7],[43,57],[46,54.5],[48,52],[49.5,49],[50.5,45.5],[51.7,41],[53.3,36],[56,30],[59,25.5],[62,22],[64.5,19]],
 SG=[[-64,54],[52.7,54],[53.5,41],[54,36],[55.7,30],[58.5,25.5],[61.5,22],[64.5,19]],
 TP=[[0,64.5],[19,64.5],[22,62],[25.5,59],[30,56],[36,53.3],[41,51.7],[47,50.3],[51,48.5],[54,46.3],[57,42.9],[58.7,39.8],[60,36]],TG=[[0,64.5],[19,64.5],[22,61.5],[25.5,58.5],[30,55.7],[36,54],[41,53.5],[54,52.7]];
const uf=(x,y)=>{const a=Math.abs(x),c=x>0?at(CO,a):0,ye=at(YE,a),ti=at(TI,a);let u=at(BO,y);
 if(y>ye-6){const s=Math.min(1,(y-ye+6)/6);u=2+(ti-2)*s*s*(1.6-.600*s)}
 if(y>ye){const s=Math.min(1,(y-ye)/(at(x>0?TP:TG,a)-ye)),t=Math.min(1,a/43),f=(at(FC,s)*(1-t)+at(FE,s)*t)*(a>46?1-(a-46)/14*.750:1);u=ti+f}return u+c};
{const ys=[-64,-63.2,-62,-60,-57,-54,-50,-47.5,-46.5,-45.5,-44.6,-44,-43,-42,-40.5,-39,-37.5,-36,-33,-29,-26,-22,-17,-10,0,10,20,25,30,33,35,36.5,38,39,40,41,42,43,43.8,44.4,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,63.8,64.5],N=110;
 const RX=[45.5,-29.5],REAR=55.6;
 const rows=ys.map((y,r)=>{const e=y<-63.9?2.2:y<-63?.7:0,xb=at(SB,y)-e,xg=-at(SG,y)+e,p=[];for(let i=0;i<=N;i++){const x=xg+(xb-xg)*i/N;p.push([x,y,-(Math.min(50,uf(x,y))+e)])}
  /* down the sides and along the back */
  const ub=y>51?Math.max(40,55.6-(y-51)*.93):REAR;const u1=-p[N][2],u0=-p[0][2];for(const t of [.33,.66,1])p.push([xb,y,-(u1+(ub-u1)*t)]);for(const x of RX)p.push([Math.max(xg+.5,Math.min(xb-.5,x)),y,-ub]);for(const t of [1,.66,.33])p.push([xg,y,-(u0+(ub-u0)*t)]);return p});
 /* holes: the lens throat and the battery compartment */
 const main=loft(rows,blk,{crease:48,open:p=>(-p[2]>REAR-.1&&p[0]<45.6&&p[0]>-29.6&&p[1]<=-17&&p[1]>=-60.01)||(Math.hypot(p[0],p[1])<33&&-p[2]<12)});cam.add(main);pt('body',main,{zoom:15,n:[.4,.3,1]})}

/* lip with the two buttons, below the lens mount */
{const r=[[-64,4],[-63,2],[-62,.600],[-55,-1.2],[-47.6,-3],[-46.5,-3.1],[-45.4,-2.7],[-44.7,-1.8],[-44.3,-.600]].map(([y,u])=>{const a=at(LE,y),b=at(BO,y)+1.5,m=(b+u)/2,p=[[-a-1.4,b],[-a-.200,m],[-a+.700,u+.700],[-a+2.2,u],[0,u],[a-2.2,u],[a-.700,u+.700],[a+.200,m],[a+1.4,b]];return p.map(([x,q])=>[x,y,-q])}),o=loft(r,blk,{crease:45});cam.add(o);pt('body',o)}

/* patch that follows the front surface between a circle and an outline around it */
const poly=(th,q)=>{const c=Math.cos(th),s=Math.sin(th);let R=0;q.forEach(([x1,y1],i)=>{const [x2,y2]=q[(i+1)%q.length],dx=x2-x1,dy=y2-y1,D=c*dy-s*dx;if(Math.abs(D)<1e-9)return;const r=(x1*dy-y1*dx)/D,t=(x1*s-y1*c)/D;if(r>0&&t>=-1e-6&&t<=1+1e-6)R=Math.max(R,r)});return R};
const round=(q,n=2)=>{for(let k0=0;k0<n;k0++)q=q.flatMap((a,i)=>{const b=q[(i+1)%q.length];return [[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});return q};
{const q=round([[46,31],[42,35.3],[35,37.8],[28,40.3],[21,42.7],[14,44.1],[5,44.7],[-5,44.7],[-14,44.1],[-21,42.7],[-28,40.3],[-35,37.8],[-43,36.2],[-50,35.5],[-52,34.5],[-53,31],[-55.5,26],[-57,21],[-57.5,0],[-57.5,-39],[-56,-41.3],[-50,-41.5],[32,-41.5],[41,-39],[45.5,-32],[46.3,0]],1),n=180,rs=[];
 for(const [t,o,cut] of [[0,-.9,0],[.15,-.9,0],[.35,-.9,0],[.55,-.9,0],[.75,-.9,0],[.9,-.9,0],[1,-.9,.8],[1,-.55,.2],[1,.6,0]]){const r=[];for(let i=0;i<n;i++){const a=i/n*2*PI,Rp=poly(a,q)-cut,d=33.5+(Rp-33.5)*t,x=d*Math.cos(a),y=d*Math.sin(a);r.push([x,y,-(uf(x,y)+o)])}rs.push(r)}
 const p=loft(rs,leather,{c0:0,c1:0,crease:40});p.material=leather;uvs(p,(x,y)=>[x,y]);cam.add(p);pt('body',p)}

/* ================= grip ================= */
const gF=[[53,0],[55,0],[57,.33],[59,.58],[62,.77],[66,.9],[70,.97],[75,1],[80,.98],[86,.87],[91,.68],[95,.42],[98,.04]],gD=[[-64,1],[-42.5,1],[-41.5,5],[20,5],[28,2.5],[33,0],[60,0]],
 gU=[[-64,-13],[-62.5,-15],[-60,-16],[-41,-20.3],[8,-20.3],[12,-18.5],[16,-17.2],[25,-17.2],[28,-18.5],[31,-23],[33,-25],[37,-25],[38.5,-24],[41,-21.5],[45,-18.3],[49,-15],[51.3,-12.5],[52.5,-7],[54,-3],[55.5,0],[56.5,3],[57.5,7],[58.3,12]],
 gR=[[-64,40],[-62,42],[-58,44.5],[-48,48],[0,49],[12,50],[28,51],[36,51],[47,49.5],[53,48],[56.5,46.5],[58.3,43]],
 gW=[[-64,91.5],[-62.5,92.5],[-41,98],[37,98],[41,97],[47,95.5],[52,93],[54,91.3],[55.2,90],[56.2,87.5],[56.9,84],[57.6,77],[58.3,70]];
/* one section across the grip: along the front from the body outwards, round the outside and back along the rear */
/* inner edge of the raised top of the grip, that runs round the power dial */
const wl=(y,u)=>y<=52.6?52:52+((u<27?at([[11,57],[13,59],[15,61],[17,62.6],[19.5,64.1],[22,65.1],[24.5,65.7],[27,65.9]],u):65.9)-52)*Math.min(1,(y-52.6)/.9)+(y-52.6)*.12;
const gsec=(y,o=0,wi=y>52.6?Math.min(57.5,52+(y-52.6)*6):52)=>{const W=at(gW,y)+o,f=at(gU,y)-o,b=at(gR,y)+o,p=[],n=26,s=(W-wi)/(98-wi),fu=Math.max(2.5,f);for(let i=0;i<=n;i++){const t=i/n,w0=53+45*t,q=at(gF,w0-at(gD,y)*Math.max(0,1-(w0-53)/30));p.push([-(wi+(w0-53)/45*(W-wi)),y,-(fu+(f-fu)*q)])}
 for(const [a,c] of [[0,.1],[0,.4],[0,.7],[0,.84]])p.push([-(W+a),y,-(fu+(b-fu)*c)]);for(let i=1;i<=6;i++){const t=i/6*PI/2;p.push([-(W-8+8*Math.cos(t)),y,-(b-8+8*Math.sin(t)+0)])}for(const w of [80,70,60])p.push([-Math.max(wl(y,41),wi+(w-53)/45*(W-wi)),y,-b]);for(const u of [43,38,30,27,24.5,22,19.5,17,15,13])p.push([-wl(y,u),y,-Math.min(b,u)]);return p};
/* smooth the outline between the listed points of the section */
{const cap=loft([33.2,34,35.5,37,38.5,40,42,44,46,48,49.5,51,52,52.6,53.5,54,55,56,56.7,57.3,57.9,58.3].map(y=>gsec(y)),blk,{crease:34});cam.add(cap);pt('grip',cap,{zoom:11,n:[-.6,.35,1],at:[-80*S,0,10*S]});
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
{for(const [x,n,id] of [[-27.8,11,'b11'],[27.6,12,'b12']]){const g=snap([x,-55,40],[0,0,-1],[0,1,0],-.3),q=G(g);q.add(cyl(7.4,1.5,blk,{top:6.6}));q.add(rnd(q,0,0,1.3,4.9,n,{red:n==11,h:3}));pt(id,q,{zoom:5})}
 const a=snap([14.7,-49.3,40],[0,0,-1],[0,1,0],.15);a.add(txt('AF LOCK',2.1));
 const mg=new T.Group;cam.add(mg);for(const x of [36.7,-36.7]){const m=snap([x,31.5,40],[0,0,-1],[0,1,0],.05);m.add(rb(4,2.9,.35,1.4,bd2,.05));put(m,rb(2.4,1.2,.1,.55,'#000',0),0,0,.32);mg.attach(m)}pt('mic',mg,{zoom:9,n:[0,.1,1],at:[0,31.5*S,-1*S]});
 const e=snap([42.7,43.3,40],[0,0,-1],[0,1,0],.1);e.add(rb(7.2,7.2,.25,.8,k.mat('#a80805',{roughness:.45}),.05));put(e,txt('C',4.8),0,0,.3);const e2=snap([33,45,40],[0,0,-1],[0,1,0],.15);e2.add(txt('EOS',2.7));
 /* power and tally lamp: a curved strip on the shoulder */
 const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),q=[[8.6,40.8,1],[9.5,42,1.5],[10.8,43.2,1.6],[12.6,44,1.6],[15,44.2,1.6],[17.5,44.2,1.6],[18.7,44.2,1.5],[19.3,44.2,.700]].map(([u,y,h])=>[y+h,y-h].map(v=>{const g=snap([85,v+6,-u],[-1,-.25,0]);return [g.position.x/S,g.position.y/S,g.position.z/S]})),sg=new T.Group,l=loft(q.map(([a,b])=>[[a[0]-1,a[1],a[2]],[a[0]+.45,a[1]+.1,a[2]+.2],[b[0]+.55,b[1]-.1,b[2]+.2],[b[0]-1,b[1],b[2]]]),blk,{crease:60});l.material=lm;l.userData.ink=1;sg.add(l);cam.add(sg);pt('lamp',sg,{zoom:5.5,n:[1,.35,.6],at:[58*S,43*S,-15*S]});
 S1.push(s=>{const [l,q]=(s.tl||'On|Power/Media/Tally In (PGM)').split('|'),red=s.rec&&q!='Tally In (PGM)'||s.tally=='PGM'&&q!='REC';lm.color.set(s.pw==null||!s.pw||l=='Off'?'#6b7073':red?'#ff2a1c':/^Power/.test(q)?'#2ee05c':'#6b7073')})}

/* ================= grip: REC, front dial, buttons on top ================= */
{const top=(id,g,o)=>pt(id,g,o||{zoom:5});
 const r=snap([-72.5,43.7,60],[0,0,-1],[0,1,0],-.2);r.add(ring(7.5,6.2,1,blk));r.add(cyl(5.9,2.6,red,{top:5.1}));top('rec',r);snap([-65.5,49.6,60],[0,0,-1],[0,1,0],.2).add(txt('REC',1.6));{const o=snap([-120,42.9,2.6],[1,0,0],[0,1,0],.15);o.add(txt('ONE-SHOT AF',1.45))}
 const t=snap([-86,42.7,60],[0,0,-1],[0,1,0],-.2);t.add(rnd(t,0,0,0,3.5,10,{h:2.5}));top('b10',t);
 /* front dial: a wheel across the grip */
 const wh=G(cam,-72,44.2,4.7),w=new T.Group;const c=cyl(10.7,4,btn);c.position.z=-2*S;w.add(c);for(let i=0;i<44;i++){const a=i/22*PI,b=box(.75,1,4.1,bd2);b.rotation.z=a-PI/2;put(w,b,10.9*Math.cos(a),10.9*Math.sin(a),0)}wh.add(w);S1.push(s=>w.rotation.z=(s.fd||0)*.14);top('fdial',wh,{zoom:5,n:[0,1,.35]});
 const dn=(w0,u,l=0)=>snap([-w0,90,-u],[0,-1,0],[0,0,1],l);
 const md=dn(71,16.8,-.1);md.add(rnd(md,0,0,0,3.9,''));top('media',md);dn(71.5,8.8,.35).add(txt('MEDIA',1.9));
 const ss=dn(71,32,-.1);ss.add(rnd(ss,0,0,0,3.9,''));top('slotsel',ss);dn(71.3,24.8,.3).add(txt('SLOT SELECT',1.7));
 for(const [w0,s] of [[68.3,'A'],[73.5,'B']]){const b=dn(w0-0,38.1,.15);b.add(rb(2.1,2,.05,.3,k.mat('#dfe3e2'),0));put(b,txt(s,1.4,{color:'#141517'}),0,0,.09)}
 const al=new T.Group;cam.add(al);const lm={A:new T.MeshBasicMaterial({color:'#3a3d3f',toneMapped:false}),B:new T.MeshBasicMaterial({color:'#3a3d3f',toneMapped:false})};for(const [w0,s] of [[68.3,'A'],[73.5,'B']]){const b=dn(w0,41.3,.1);const q=rb(3.2,1.8,.3,.9,dk,.05);q.material=lm[s];q.userData.ink=1;b.add(q);al.attach(b)}pt('access',al,{zoom:4.5,n:[0,1,-.3],at:[-71.5*S,58*S,-41*S]});
 S1.push(s=>{for(const q of ['A','B'])lm[q].color.set(!s.pw||s.led=='Off'?'#3a3d3f':s.rec&&(s.slot||'A')==q?'#ff2a1c':'#2ee05c')});
 scr(dn(78.2,34.6,0),0,0,0,1.7,bd2)}

/* ================= rear unit ================= */
const arc=(cx,cy,a,b,t0,t1,n=9)=>Array.from({length:n},(_,i)=>{const t=(t0+(t1-t0)*i/(n-1))*PI/180;return [cx+a*Math.cos(t),cy+b*Math.sin(t)]});
const EO=[[-53,51.8],...arc(46,36,13.7,15.7,90,0),...arc(43.5,-44,16.2,19.8,0,-90),[-53,-63.8]];
const holed=(o,h,d,m,b=.2)=>{const s=k.shape(o.map(([x,y])=>[x*S,y*S]));if(h)s.holes.push(new T.Path(h.map(([x,y])=>new T.Vector2(x*S,y*S))));return k.ext(s,d*S,m,b*S)};
/* these plates are drawn seen from the front, so they are placed on a face that looks forward */
const slab=(o,h,u0,u1,m=blk,b=.3)=>{const p=holed(o,h,u1-u0,m,b);put(cam,p,0,0,-u1);return p};
{const HB=[[45.5,-17],[45.5,-60],[-29.5,-60],[-29.5,-17]],inn=(q,e)=>q.map(([x,y])=>[x-Math.sign(x)*e,y>0?y-(y>50?e:0):y]);
 const g1=slab(EO.map(([x,y])=>[x-Math.sign(x)*(x>0?1.2:0),Math.min(y,49.7)]),HB,55.5,62.8,blk,0),g2=slab(EO.map(([x,y])=>[x,Math.min(y,x>50?99:50.4)]),HB,62.8,78);pt('body',g1);pt('body',g2);
 const top=loft([[62.8,50.5],[72,51.8],[77.8,51.8],[78,51.5]].map(([u,y])=>[[-53,48],[-53,y],[46,y],[50,y-.600],[52,48],[52,47.5]].map(([x,q])=>[x,Math.max(q,47.5),-u])),blk,{crease:25});cam.add(top);pt('body',top);
 /* lower part, with the finger recess beside the battery */
 const HN=[[45.5,-17],[45.5,-24.5],[50,-27],[52.3,-32],[52.3,-44],[50.5,-49.5],[45.5,-52.5],[45.5,-60],[-29.5,-60],[-29.5,-17]];
 const lo=slab([[-50,-9],[57.5,-9],[59,-12],[59.5,-18],[59.5,-46],[57.5,-54],[52,-60.3],[44,-63.7],[-43.5,-63.8],[-43.5,-36],[-53,-36]],HN,78,84);pt('body',lo);
 const dc=slab([[-53,-38],[-57.9,-42.5],[-57.9,-63.6],[-53,-63.8]],null,55.8,78);pt('body',dc);
 /* hinge side */
 for(const o of [[[47.5,36.2],...arc(46,36,13.6,15.5,1,83)],[[47.5,-8.5],[54,-7],...arc(52,2,7.6,8.5,-60,0,6),[59.6,7.8],[47.5,7.8]]]){const s=slab(o.slice().reverse(),null,78,o[0][1]>0?89.3:88.5,blk,1.2);pt('body',s)}
 for(const [u,y] of [[53.3,1]]){const g=scr(R,-u,y,u>60?53.2:55,1.8,bd2)}
 /* battery compartment */
 const cv=k.mat('#08090a',{roughness:.6}),bx=(w,h,d,x,y,u)=>put(cam,box(w,h,d,cv),x,y,-u);bx(77,44.5,1,8,-38.5,38.5);bx(77,1,41,8,-16.6,58);bx(77,1,41,8,-60.4,58);bx(1,44.5,41,46,-38.5,58);bx(1,44.5,41,-30,-38.5,58);
 const bc=G(E,0,0,39);for(const y of [-24.5,-28.5,-49,-53]){put(bc,rb(7,3.4,.5,1.7,dk,0),-33.5,y,0);for(const x of [35.2,31.9])put(bc,ring(1.2,.6,.8,k.mat('#c9cdca')),-x,y,0)}for(const y of [-33.5,-38.5])put(bc,box(5,2.6,5,nik),-42,y,2.5);put(bc,box(17,3,30,cv),-37,-44,15);put(bc,rb(13,13,.8,.6,k.mat('#15171a'),.1),9.5,-38.5,0);for(const y of [-21.5,-55.5])put(bc,box(55,1.2,1,cv),-1.5,y,.5);for(const y of [-18.5,-59])for(const x of [38,13,-15])put(bc,box(10,1.6,5,cv),-x,y,38);put(bc,box(5,7,3,cv),27,-46.5,20);pt('battbay',bc,{zoom:7,n:[0,.1,1],at:[-8*S,-38*S,2*S]})}

/* face at the rear: local x = w, z = distance behind the mount */
const EF=(p,x,y,u)=>G(p||E,-x,y,u);

/* battery BP-A30N */
{const g=EF(E,9.8,-38.5,38.5);const b=G(g);put(b,rb(69.7,41.5,43.5,2.5,k.mat('#17181a',{roughness:.55}),.6),0,0,1);const fc=G(b,0,0,44.6);put(fc,rb(48,26,.25,1.5,k.mat('#33363a',{roughness:.5}),.05),3,1,0);put(fc,rb(5.5,26,.3,.6,k.mat('#d9dcdb'),.05),-23.5,1,0);const t=new T.Mesh(new T.CircleGeometry(1.5*S,3),flat('#17181a'));t.userData.ink=1;t.rotation.z=PI;put(fc,t,-23.5,1,.42);
 for(let i=0;i<4;i++)put(fc,cyl(.8,.2,k.mat('#c9cdca')),-9+i*4.2,1,.3);put(fc,ring(4.3,3.6,.2,k.mat('#c9cdca')),17.5,1,.3);put(fc,cyl(3.5,.35,k.mat('#24262a')),17.5,1,.3);{const a=txt('CHECK',1.7);put(fc,a,17.5,7.8,.4);put(fc,txt('0',1.8),-13,1,.4);put(fc,txt('100%',1.6),8.6,1,.4)}
 pt('battery',b,{zoom:8,n:[0,.1,1]});k.extra('batt',b,true)}

/* battery release, DC IN */
{const br=G(E,37.3,-40,84);const rec=rb(12.3,43.5,.2,1.5,bd2,.05);br.add(rec);const bt=G(br,-1.5,-7.3,0);bt.add(ring(1,.9,.01,bd2));put(bt,frame(8.5,13.5,.5,.8,2.2,blk),0,0,.1);put(bt,rb(6.4,11.4,1.4,1.7,btn,.4),0,0,.1);const g=G(E,35.8,-47.3,84);g.attach(bt);pt('battrel',g,{zoom:5.5});put(br,txt('BATTERY\nRELEASE',1.65),-.5,5.5,.3);
 const DP=[[43.5,-36.5],[53,-36.5],[57.6,-42.5],[57.6,-54],[50.5,-63.5],[43.5,-63.5]],d=new T.Group;put(d,plate(DP.slice().reverse(),5.7,k.mat('#17181a',{roughness:.7}),.7),0,0,78.1);put(d,txt('DC IN',2),50.8,-49.5,84);E.add(d);pt('dcin',d,{zoom:6,n:[.2,.1,1],at:[50*S,-50*S,84*S]});k.extra('open',d,true);
 const t=new T.Group;put(t,plate(DP.slice().reverse(),.5,pn,.1),0,0,78);{const s=G(t,50.2,-48.5,78.5);s.add(ring(4.3,2.9,3.5,k.mat('#1a1b1d')));s.add(cyl(2.9,.3,'#000'));s.add(cyl(.9,3,nik,{top:.6}));scr(t,49,-57.5,78.5,1.5,bd2);put(t,ring(2,1.6,.1,k.mat('#33363a')),46.5,-41,78.55)}E.add(t);pt('dcin',t,{zoom:5.5,n:[.1,.1,1],at:[50*S,-48.5*S,80*S]});k.extra('open',t)}

/* ================= screen ================= */
{/* hinge */
 const h=G(E,-53.3,22,76.5);h.add(rb(12.5,27.5,12.7,2,blk,1));for(const y of [-11,11])put(h,box(12.7,.5,10,bd2),0,y,.3);pt('hinge',h,{zoom:6});
 const sc=k.screen(76*S,42.75*S,1280,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.C70_LCD.start()}catch(e){q=window.C70_LCD.start()}c.save();c.setTransform(w/640,0,0,H/360,0,0);window.C70_LCD(c,q);c.restore()});let first=1;
 const unit=(d,id)=>{const g=new T.Group,W=100.5,q=[[-W/2,30.3],[W/2-9,30.3],[W/2-4,28.8],[W/2-1.2,25.3],[W/2,21],[W/2,-21],[W/2-1.2,-25.3],[W/2-4,-28.8],[W/2-9,-30.3],[-W/2,-30.3]].map(([x,y])=>[x*d,y]);if(d>0)q.reverse();
  g.add(plate(q,7,blk,.8));const bk=q.map(([x,y])=>[x*.86-d*4,y*.7]),n=q.length;g.add(loft([q.map(([x,y])=>[x,y,0]),bk.map(([x,y])=>[x,y,-3.2])],blk,{crease:20,c0:0}));
  const f=G(g,0,0,7.7);const gl=rb(W-9,52.5,.35,1.8,k.mat('#040506',{roughness:.12,metalness:.25}),.05);put(f,gl,-d*3.2,0,0);for(const y of [-25.5,25.5])scr(f,d*(W/2-4),y*.9,-.1,1.1,bd2);
  const m=first?sc:sc.clone();first=0;put(f,m,-d*3.2,0,.44);pt('lcd',g,{zoom:7.5,n:[0,.05,1]});return g};
 const a=G(E,3.1,21.4,82.25);const u1=unit(1);a.add(u1);k.extra('lcd',u1,true);const b=G(E,-111.4,21.7,82.25),u2=unit(-1);b.add(u2);k.extra('lcd',u2);
 /* audio controls on the panel behind the screen */
 const P=G(E,0,0,78);k.extra('lcd',P);const q=x=>-x;
 {const ar=new T.Group;for(let i=0;i<6;i++){const r=30.8+i*1.1,a=[];for(let j=0;j<=36;j++){const t=(-64+j*128/36)*PI/180;a.push([-53.6+r*Math.cos(t),21.8+r*Math.sin(t)])}line(ar,a.filter(([x,y])=>x>-46&&y>-8.5&&y<51.2),.28,.05,'#050506')}P.add(ar)}
 for(const [x,y] of [[-35.4,49.1],[-13.8,49.1],[37.5,49.1]])scr(P,x,y,0,1.4,bd2);
 {const hp=G(P,-40.3,21.6,0);hp.add(rb(13.2,27.5,.5,1.5,blk,.15));for(const y of [10.5,-10.4])scr(hp,3.3,y,.5,1.9,bd2)}
 {const f=new T.Group;line(f,[[-7.4,-8.6],[-7.4,49.6],[28.4,49.6],[28.4,37],[30,35.5],[37.5,35.5],[40,33],[40,10.5],[37.5,8],[30,8],[28.4,6.5],[28.4,-8.6],[-7.4,-8.6]],.3,.05,'#040405');P.add(f);put(P,rb(3.2,16,.3,1.6,dk,.05),43,21.8,0)}
 [['in1',41.1,'INPUT 1',0],['in2',13.5,'INPUT 2',1]].forEach(([id,y,n,i])=>{const g=G(P,9.1,y,0),s=new T.Group;put(s,rb(10.6,4.6,.3,2.2,dk,.05),0,0,0);const kn=G(s);put(kn,rb(5.8,3.8,1.4,1.7,btn,.3),0,0,.1);for(const q of [-.700,.700])put(kn,box(.45,3,.1,k.mat(ink)),q,0,1.78);g.add(s);slide(id,s,kn,[[-2.2,0],[0,0],[2.2,0]],s=>['LINE','MIC','MIC+48V'].indexOf((s.inp||[])[i]),{zoom:5});
  put(g,txt(n,1.7),-10.5,0,.1);const l=G(g,0,0,.1);for(const x of [-1.9,.150,2.2])dot(l,x,3.25,.250,0);line(l,[[-1.9,3.25],[-1.9,4.2],[-3.9,4.2]],.28);put(l,txt('LINE',1.5),-6.7,4.2,.02);line(l,[[.150,3.25],[.150,5.7],[2.6,5.7]],.28);put(l,txt('MIC',1.5),4.5,5.7,.02);line(l,[[2.2,3.25],[2.2,4.3],[7.8,4.3]],.28);put(l,txt('MIC\n+48V',1.5),11.3,4.7,.02)});
 [['ch1',28.5,'CH1',0],['ch2',1.4,'CH2',1]].forEach(([id,y,n,i])=>{const g=G(P,8.3,y,0),d=new T.Group;put(d,rb(19,14.7,.3,1,dk,.05),-2.9,0,0);const w=G(d);w.add(cyl(6.4,2.4,btn));for(let j=0;j<40;j++){const a=j/20*PI,b=box(.5,.6,2.4,bd2);b.rotation.z=a;put(w,b,6.45*Math.cos(a),6.45*Math.sin(a),1.2)}for(let j=0;j<=10;j++){const a=(-10+j*20)*PI/180;if(j%5==0){if(j==5)put(w,rb(1.7,2.3,.04,.2,k.mat(ink),0),3.9*Math.cos(a),3.9*Math.sin(a),2.42);const t=txt(String(j),j==5?1.7:1.9,j==5?{color:'#141517'}:{});t.rotation.z=a-PI/2;put(w,t,3.9*Math.cos(a),3.9*Math.sin(a),2.5)}else line(w,[[3.9*Math.cos(a),3.9*Math.sin(a)],[4.8*Math.cos(a),4.8*Math.sin(a)]],.3,2.5)}
  put(w,cyl(1.5,.3,blk),0,0,2.4);g.add(d);const mk=G(g);line(mk,[[0,6.9],[0,8.3]],.5,.4);pt(id,d,{zoom:5});put(g,txt(n,1.75),8.2,6.7,.1);
  const a=G(P,20.6,y,0),s=new T.Group;put(s,rb(4.8,9.8,.3,2.3,dk,.05),0,0,0);const kn=G(s);put(kn,rb(3.9,5,1.4,1.8,btn,.3),0,0,.1);for(const q of [-.900,0,.900])put(kn,box(3,.4,.1,k.mat(ink)),0,q,1.78);a.add(s);slide(id+'am',s,kn,[[0,2.2],[0,-2.2]],s=>((s.ch||[])[i]=='M'?1:0),{zoom:5});put(a,txt('A',1.8),4.3,3.3,.1);put(a,txt('M',1.8),4.3,-3.3,.1);for(const q of [1.2,-1.2])dot(a,3.7,q,.25,.1)});
 const g=G(P,32.9,14.9,0);g.add(rnd(g,0,0,0,3.5,13,{h:2.5}));pt('b13',g,{zoom:5});put(P,txt('AUDIO\nSTATUS',1.75),32.9,22.9,.1)}

/* ================= controls at the rear of the grip ================= */
{const rp=(q,u0,u1,b=1.2)=>{const p=plate(round(q,2).slice().reverse(),u1-u0-b,blk,b);put(E,p,0,0,u0+b);cam.updateMatrixWorld(true);solid.push(p);pt('grip',p);return p};
 rp([[52,16.5],[61,16.5],[67.5,14],[70.5,8],[72.5,3.5],[79,1.5],[86.8,-6],[86.8,-18],[80.5,-25.5],[72.5,-28.5],[69.5,-32],[68.5,-36],[59,-44.5],[52,-42]],45,50,1.4);
 rp([[78.5,31.5],[97,31.5],[97.6,26],[96.5,17],[91.5,12.2],[83.5,12.2],[79.7,15.5],[78,24]],44,52.6,2.4);
 rp([[52,31.5],[52,50.5],[58,53],[68,56],[84,55.8],[91.5,52.5],[95.5,46],[97.3,37],[97,31.5],[80,31]],44,51.5,2.2);
 {const j=G(E,85.3,44,49.5);const p=cyl(10.7,3,blk,{top:9.3,seg:48});j.add(p);cam.updateMatrixWorld(true);solid.push(p);pt('grip',p)}
 const at2=(w,y,l=0)=>snap([-w,y,-90],[0,0,1],[0,1,0],l),q=(id,g,o)=>pt(id,g,o||{zoom:5});
 {const j=at2(85.3,44);j.add(ring(7.6,6,1,blk));j.add(cyl(6,.6,dk));const s=G(j,0,0,.4);s.add(cyl(4.7,1.6,btn,{top:4.2}));s.add(ring(4.2,3.3,2.1,btn));for(let l=-3;l<=3;l++)put(s,box(2*Math.sqrt(10.5-l*l*.9),.5,.4,blk),0,l*.9,1.7);q('joy',j)}
 for(const [w,y,n,id] of [[57.6,42.5,7,'b7'],[68.8,42.5,8,'b8'],[86.6,18.3,9,'b9']]){const b=at2(w,y,-.1);b.add(rnd(b,0,0,0,3.5,n));q(id,b)}
 at2(59,36,.12).add(txt('PUSH\nAUTO IRIS',1.45));at2(68.8,48.8,.12).add(txt('INDEX',1.7));at2(68.8,36.3,.12).add(txt('MAGN.',1.7));at2(92.8,23,.12).add(txt('FUNC',1.3));
 {const d=G(E,86.4,27.3,48.2),w=new T.Group;put(d,rb(12.8,4.8,5,.8,dk,.1),0,0,-.5);const c=k.mesh(new T.CylinderGeometry(6.6*S,6.6*S,11.3*S,44),btn);c.rotation.z=PI/2;w.add(c);for(let i=0;i<36;i++){const a=i/18*PI,b=box(11.4,.55,.9,bd2);b.rotation.x=a;put(w,b,0,-6.7*Math.sin(a),6.7*Math.cos(a))}w.scale.set(1,.62,1);const o=G(d);o.add(w);S1.push(s=>w.rotation.x=(s.rd||0)*.17);q('rdial',o,{zoom:5,n:[.1,.1,1],at:[0,0,6*S]})}
 for(const [y,id,n,lx,ly] of [[5.8,'menu','MENU',58,6.5],[-32.1,'cancel','CANCEL',58.5,7]]){const b=at2(61.8,y,-.1);b.add(rnd(b,0,0,0,3.9,''));q(id,b);at2(lx,y+ly,.12).add(txt(n,1.7))}
 {const s=at2(70.8,-13,-.2);s.add(ring(14.5,12.2,.9,blk));const d=G(s);d.add(k.tube(11.5*S,10.3*S,6*S,2.7*S,btn));for(let i=0;i<60;i++){const a=i/30*PI,b=box(3.6,.5,.5,blk);b.rotation.z=a;put(d,b,9*Math.cos(a),9*Math.sin(a),2.65)}for(let i=0;i<60;i++){const a=i/30*PI,b=box(.7,.6,2,blk);b.rotation.z=a;put(d,b,11.2*Math.cos(a),11.2*Math.sin(a),1.2)}S1.push(v=>d.rotation.z=-(v.sd||0)*.2);q('seldial',d,{zoom:5});const c=G(s);c.add(cyl(5.8,1.7,dk));c.add(ring(5.8,5,1.9,btn));c.add(cyl(4.6,2.4,btn,{top:4.3}));put(c,txt('SET',2),0,0,2.5);q('setb',c)}}
/* ================= top ================= */
resolid();
{/* accessory shoe in its raised housing, open towards the rear */
 const h0=G(U,0,0,58),po=plate(round([[-14.5,-46],[-14.5,-21],[-12.5,-17.8],[0,-17.2],[12.5,-17.8],[14.5,-21],[14.5,-46],[11,-46],[11,-21.9],[-11,-21.9],[-11,-46]],0),7.3,blk,.5);put(h0,po,0,0,0);pt('body',po);
 for(const s of [1,-1]){const w=loft([[45,65.8],[47,65.7],[49.3,64.5],[59.3,54.3],[59.7,53.7],[59.8,50]].map(([u,y])=>[[s*11,48],[s*11,y],[s*14,y],[s*14.5,y-.500],[s*14.5,48]].map(([x,q])=>[x,q,-u])),blk,{crease:30});cam.add(w);pt('body',w)}
 const bk=loft([[21,61.7],[52.2,61.7],[53.2,61.1],[58.8,54.6],[59.3,53.7],[59.4,50]].map(([u,y])=>[[-11.2,48],[-11.2,y],[11.2,y],[11.2,48]].map(([x,q])=>[x,q,-u])),blk,{crease:30});cam.add(bk);pt('body',bk);
 const pm=k.mat('#54585b',{metalness:.7,roughness:.42}),ml=k.mat('#8b9093',{metalness:.7,roughness:.5}),am=G(U,0,-35.15,61.7);am.add(rb(21.7,25.3,.7,.4,pm,.05));for(let i=0;i<13;i++){const x=-9+i*1.5,c=Math.abs(x)<5.8;if(!c)put(am,box(.7,24.5,.8,pm),x,0,.8);else for(const s of [1,-1])put(am,box(.7,Math.abs(Math.abs(x)-3.5)<1.9?2.7:6.5,.8,pm),x,s*(Math.abs(Math.abs(x)-3.5)<1.9?11.4:9.2),.8)}
 {const p=[];for(let i=0;i<32;i++){const a=i/16*PI,r=i%2?5.5:4.7;p.push([r*Math.cos(a),r*Math.sin(a)])}put(am,plate(p,.8,pm,.05),0,0,.5)}
 for(const x of [3.5,-3.5])for(const y of [7.45,-7.45]){put(am,cyl(2.2,.7,pm),x,y,.5);scr(am,x,y,1.2,1.7,nik)}
 put(am,ring(3.1,2.3,.9,bd2),0,0,.8);put(am,cyl(2.4,.2,'#000'),0,0,1.42);
 for(const s of [1,-1]){put(am,box(1.5,25,3.9,ml),s*10.2,0,1.95);put(am,box(4.4,24.5,1.3,ml),s*8.7,0,3.45)}pt('accmount',am,{zoom:6,n:[0,1,-.4]});
 /* tape measure hook, focal plane mark */
 const up=[0,0,1],dn=(w,u,l=0)=>snap([-w,90,-u],[0,-1,0],up,l);
 const h=F(cam,41.2,51.2,-19.8,[.97,-.24,0],[0,0,-1]);h.add(cyl(2.7,7.5,btn));put(h,cyl(5,3,btn,{top:4.7}),0,0,6.5);put(h,ring(4.6,2.1,.25,blk),0,0,9.5);pt('hook',h,{zoom:5.5,at:[0,0,8*S],n:[0,1,.35]});
 const fp=dn(-33,19.9,.15);fp.add(ring(1.3,1.05,.03,k.mat(ink)));line(fp,[[-2.3,0],[2.3,0]],.28);fp.children.at(-1).rotation.z=0;pt('focal',fp,{zoom:4.5,n:[0,1,.3]});
 /* POWER dial */
 const pd=F(cam,-52.3,52.5,-25.4,[-1,-.07,0],[0,0,1]);pd.add(cyl(12.3,1.3,blk,{top:11.9}));const w=G(pd,0,0,1);w.add(cyl(9.4,2.7,btn,{top:8.8}));for(let i=0;i<48;i++){const a=i/24*PI,b=box(.8,.55,2.2,blk);b.rotation.z=a;put(w,b,9.35*Math.cos(a),9.35*Math.sin(a),1.1)}put(w,ring(7,6.2,.3,bd2),0,0,2.6);put(w,plate([[-2,9],[2,9],[2,-10],[2.7,-13.3],[-2.7,-13.3],[-2,-10]].reverse(),3.6,btn,.6),0,0,1.5);put(w,rb(.9,2.2,.1,.4,k.mat(ink),0),0,-11.4,5.7);S1.push(s=>w.rotation.z=s.pw===false?0:s.lock?-PI/2:-PI/4);pt('power',pd,{zoom:5.5,n:[0,0,1]});
 {const b=dn(37.4,16.2,.550);b.add(rb(8.2,2.3,.05,.4,k.mat(ink),0));put(b,txt('POWER',1.55,{color:'#141517'}),0,0,.1);dn(35.6,35.9,.950).add(txt('CAMERA',1.7));dn(49.7,41.9,.300).add(txt('OFF',1.55));
  for(const [a,b2] of [[42.8,35.5],[52.7,40.5],[38.9,25.3]])dot(dn(a,b2,.12),0,0,.4);const l=dn(35.9,25.1,.15);l.add(rb(2.6,1.9,.05,.2,k.mat(ink),0));line(l,[[-.7,.9],[-.7,2],[.7,2],[.7,.9]],.35)}
 {const a=dn(46,31,0),p=[];for(let i=0;i<=10;i++){const t=(178+i*44/10)*PI/180;p.push([-(52.3-46)*-1+13.4*Math.cos(t),5.6+13.4*Math.sin(t)])}line(a,p.map(([x,y])=>[x,y]),.25,.16)}
 /* name, 4K, strap loop */
 {const n=dn(-35.5,67.3,.12);n.add(txt('EOS C70',2.9));const f=dn(33.3,67.3,.12);f.add(txt('4K',2.7));line(f,[[-3.4,-2.2],[3.4,-2.2],[3.8,-1.8],[3.8,1.8],[3.4,2.2],[-3.4,2.2],[-3.8,1.8],[-3.8,-1.8],[-3.4,-2.2]],.25)}
 const sl=G(L,43.9,54.7,0),st=new T.Group;put(st,rb(20.4,1.6,5.6,.7,blk,.3),0,-2.9,39.2);put(st,frame(16.2,8.4,3.4,2,2.6,blk),0,0,40.3);sl.add(st);pt('strapl',st,{zoom:6,at:[0,0,43*S],n:[0,.4,1]})}

/* ================= side with the terminals ================= */
{const LX=60,P=G(L,0,0,LX);
 /* ND FILTER, buttons 1 and 2 */
 put(P,plate(round([[9.7,24],[13,29.3],[24.3,29.3],[24.3,-35.8],[13.5,-35.8],[9.7,-31]],1).reverse(),.5,blk,.2),0,0,-.1);
 const od=G(P,18,9.9,.4);od.add(plate(rr(4.9,12.3,4.85).map(p=>p),.7,bd2,.25));for(const [y,s,id] of [[7.3,'+','ndp'],[-7.3,'−','ndm']]){const b=G(od,0,y,.6);b.add(cyl(3.9,1.5,btn,{top:3.5}));line(b,[[-1.5,0],[1.5,0]],.45,1.56);if(s=='+')line(b,[[0,-1.5],[0,1.5]],.45,1.56);pt(id,b,{zoom:5})}put(od,rb(5.5,1.3,.4,.5,blk,.1),0,0,.6);put(P,txt('ND\nFILTER',1.7),18,25.8,.55);
 for(const [u,y,n,id,s] of [[18,-14.5,1,'b1','WB'],[18,-29.5,2,'b2',0],[54,-36,3,'b3','PEAKING'],[54,-50.3,4,'b4','WFM'],[67,-28.5,5,'b5','DISP'],[67,-42.5,6,'b6','ZEBRA']]){const g=G(P,u,y,u<20?.35:u>60?-.6:-.1);g.add(rnd(g,0,0,0,3.5,n,{red:n==4}));pt(id,g,{zoom:5});if(s)put(P,txt(s,1.65),u,y+6.7,u<20?.55:u>60?.12:.1)}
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
 {const g=new T.Group,ys=[-61.3,-61,-60,-59,-58,-57,-55,-53,-50,-46,-40,-36.6,-36.1],sx=y=>at(SB,Math.min(-36,y))-60,ed=y=>y<-57?20.5+(-57-y)*.8:y>-37.5?20.5+(37.5+y)*1:20.5;g.add(loft(ys.map((y,i)=>{const e=i==0||i==ys.length-1?.4:0,a=ed(y),x=sx(y);return [[a,y,x-1],[a,y,x+1.3-e],[a+.5,y,x+1.7-e],[45,y,x+1.7-e],[45.5,y,x+1.3-e],[45.5,y,x-1]]}),cvm,{crease:30}));put(g,txt('HDMI',2.5),33,-41.5,1.78);P.add(g);pt('hdmi',g,{zoom:6,at:[33*S,-48*S,0]});k.extra('open',g,true)}
 /* what is behind the covers */
 const o=(id,x,y,f,z=5.5)=>{const g=G(P,x,y,.35);f(g);pt(id,g,{zoom:z});k.extra('open',g)};
 const bp=new T.Group;bp.add(plate([[25,43],[28,46.5],[49,46.5],[52.5,42],[52.5,-6.8],[60,-6.8],[62.8,-10],[62.8,-18],[60.5,-21.5],[49,-25.5],[46,-28],[45.5,-35.8],[45.5,-56],[20.5,-56],[20.5,-36.1],[25,-36.1]].reverse(),.4,pn,.05));P.add(bp);pt('body',bp);k.extra('open',bp);for(const [u,y] of [[27.5,43.5],[45,43],[50.5,24.5],[27,22.5],[50,3],[27,-7.5],[44,-9.5],[60.5,-10],[58,-18.5],[43,-28],[43,-32.5],[24,-54.5]])put(bp,cyl(1.15,.1,'#000'),u,y,.42);
 for(const [y,n] of [[33.4,1],[11.8,2]])o('input'+n,37,y,g=>{g.add(ring(7.3,6.2,1.5,nik));g.add(k.tube(6*S,6*S,5.2*S,1.8*S,met));g.add(cyl(5.2,.3,'#050506'));for(const [x,q] of [[-2,1.2],[2,1.2],[0,-2]])put(g,cyl(.65,1.5,gold,{top:.45}),x,q,.2);put(g,rb(3.6,5,1.8,.8,nik,.3),8.2,0,.2);{const t=txt('PUSH',1);t.rotation.z=-PI/2;put(g,t,11.3,0,.15)}{const t=txt('INPUT\n'+n,1.5);t.rotation.z=PI/2;put(g,t,-9.2,-1.5,.15)}});
 const jack=(g,R0,r,m,s,x,y)=>{g.add(ring(R0,r,1,m));g.add(cyl(r,.3,'#000'));put(g,txt(s,1.5),x,y,.15)};
 o('micin',33,-4.2,g=>jack(g,3.7,1.8,k.mat('#1c1d20'),'MIC',-3.5,-5));o('phones',32.3,-19.3,g=>{jack(g,4,1.8,nik,'',0,0);const a=[];for(let i=0;i<=12;i++){const t=PI*i/12;a.push([1.2*Math.cos(t),6+1.4*Math.sin(t)])}line(g,a,.28,.15)});o('remote',33.4,-31.3,g=>jack(g,2.5,1.25,k.mat('#1c1d20'),'REMOTE',6,3.3));
 o('usb',50.5,-15,g=>{g.add(rb(11,5.2,.6,2.4,k.mat('#26282b'),.1));put(g,frame(9,3.2,.5,.35,1.55,nik),0,0,.6);put(g,rb(8.3,2.5,.1,1.2,'#000',0),0,0,.6);put(g,rb(6.5,.7,.5,.3,dk,0),0,0,.7);put(g,txt('USB',1.5),0,4.6,.15)});
 o('hdmi',31.5,-50,g=>{const q=[[-2.3,7.2],[1,7.2],[2.3,5.7],[2.3,-5.7],[1,-7.2],[-2.3,-7.2]].reverse();g.add(plate(q.map(([x,y])=>[x*1.25,y*1.07]),.7,nik,.1));put(g,plate(q,.1,'#000',0),0,0,.72);put(g,box(1,10.5,.5,dk),-.4,0,1);const t=txt('HDMI OUT',1.5);t.rotation.z=PI/2;put(g,t,6.5,0,.15)});}

/* ================= grip side: strap mount with air outlet, card door, time code ================= */
{const b=loft([[14,2],[14.8,.6],[16.5,0],[40.5,0],[42.2,.6],[43,2]].map(([u,e])=>[[79+e,56.2],[82,58-e*.4],[86,57.6-e],[90.5,56-e],[93.7,53.3-e],[96.2-e,49],[98-e,44],[98.5-e,39.7+e],[90,39.7+e],[80,45]].map(([w,y])=>[-w,y,-u])),blk,{crease:36});cam.add(b);
 const s=G(U,84.9,-28.6,57.65);s.rotation.y=.12;put(s,rb(2.8,17,.2,1.3,dk,.03),0,0,0);const f=F(cam,-96.9,47,-28.6,[0,0,1],[.32,1,0]),q=new T.Group;put(q,frame(26,14.5,1,2,3.5,blk),0,0,-.1);put(q,rb(22.5,11,.3,2.5,dk,0),0,0,.05);for(let i=0;i<5;i++)put(q,box(1.3,10.5,.9,blk),-8.5+i*4.25,0,.3);f.add(q);
 pt('exhaust',q,{zoom:6});pt('strapr',b,{zoom:6,at:[-88*S,57*S,-28*S],n:[-.4,1,0]});pt('strapr',s);
 const t=G(R,-28.6,36.4,98);t.add(plate([[-9,3],[9,3],[8,-2.5],[6,-3.8],[-6,-3.8],[-8,-2.5]].reverse(),.4,blk,.1));scr(t,0,0,.4,1.8,bd2);put(R,txt('EXHAUST VENT',1.7,{color:emb}),-27,31.3,98.32);
 /* card compartment */
 const dm=k.mat('#101113',{roughness:.65}),YS=[-35.7,-35.3,-28,-18,-8,0,4,6.3,6.7],cd=new T.Group;cam.add(cd);cd.add(lid(YS,80.8,2.3,.7,1.5,dm));cd.add(lid([-13.9,-13.5,-8.3,-7.9],86.5,-6.5,1.05,.6,dk));pt('carddoor',cd,{zoom:7,at:[-97*S,-14*S,12*S],n:[-1,.1,.5]});k.extra('cards',cd,true);
 const op=new T.Group;R.add(op);for(const y of [-36.2,7.2])put(op,box(21,.5,15,dk),7.5,y,90.3);put(op,box(.5,43,15,dk),-2.6,-14.3,90.3);put(op,box(21,43,.6,pn),7.5,-14.3,85.5);put(op,box(.6,43,6,pn),17.3,-14.3,83.5);for(const [x,n] of [[3.2,'B'],[10,'A']]){const g=G(op,x,-14.3,85.8);g.add(rb(4.4,31,5.5,1,k.mat('#1d1e21'),.2));put(g,rb(1.9,26,.1,.5,'#000',0),0,0,5.5);const c=G(op,x,3.9,86.1);line(c,[[-1.2,1.7],[.5,1.7],[1.2,1],[1.2,-1.7],[-1.2,-1.7],[-1.2,1.7]],.28);const lb=G(op,x,-32.7,86.05);lb.add(rb(2.2,2.4,.04,.3,k.mat(ink),0));put(lb,txt(n,1.8,{color:'#141517'}),0,0,.08);pt('slot'+n.toLowerCase(),g,{zoom:6})}
 const dr=G(op,29.5,-14.3,90);dr.add(rb(14,43,2.2,1.2,k.mat('#101113'),.3));for(let i=0;i<5;i++)put(dr,box(12,.6,.8,blk),0,-17+i*8.5,2.5);for(const x of [-4,3])put(dr,box(.6,40,.8,blk),x,0,2.5);put(dr,rb(9,10,.3,1.2,k.mat('#e6e8e7'),0),1,3.6,2.9);for(const y of [-19.5,19.5])put(dr,box(14,1.8,1.4,blk),-12,y,1);pt('carddoor',dr);k.extra('cards',op);
 /* TIME CODE under its cover on the foot of the grip */
 const tl=F(cam,-94,-50.3,11.3,[0,0,1],[.25,1,0]),TY=[-59.7,-59.3,-55,-50,-46,-43,-42.5],tm=k.mat('#17181a',{roughness:.7});const c=new T.Group;cam.add(c);c.add(lid(TY,72.3,3,.8,1.5,tm));const tt=txt('TIME\nCODE',1.9),tg=snap([-120,-52,11.5],[1,0,0],[0,1,0],1.05);tg.add(tt);c.attach(tg);pt('timecode',c,{zoom:6,at:[-96*S,-50*S,10*S],n:[-1,0,.5]});k.extra('open',c,true);
 const oo=new T.Group;put(oo,rb(15.5,15,2.6,2.5,pn,.2),0,0,.1);const n=G(oo,.2,0,2.7);n.add(ring(6,4.9,.5,nik));n.add(k.tube(4.8*S,4.8*S,3.9*S,3*S,met));n.add(cyl(3.9,.4,k.mat('#d8d6cf')));n.add(cyl(1.8,2,k.mat('#d8d6cf')));put(n,cyl(.6,.2,gold),0,0,2);for(const s of [1,-1]){const b=cyl(1,1.2,met);b.rotation.y=s*PI/2;put(n,b,s*4.5,0,1.7)}tl.add(oo);pt('timecode',oo,{zoom:5.5});k.extra('open',oo);
 /* speaker: two slots in the side of the rear unit */
 {const q=G(R,-66.3,-23.2,58);for(const x of [-1.3,1.3])put(q,rb(1.3,4.2,.1,.6,"#000",0),x,0,0);pt("speaker",q,{zoom:6})}
 }

/* ================= underside ================= */
{const Z=64,ba=G(B,0,0,Z-.1);put(ba,plate(round([[45.5,-11.5],[45.5,-49],[41,-52.5],[-47,-52.5],[-47,-9],[-38.7,-7.5],[-36.7,-6],[37,-6],[38.7,-8.5],[42.5,-8.8]],1),.35,bd2,.1),0,0,0);
 const ex=[[14,22,4],[24.5,40,14],[46.3,53,13]],si=[[24,41.5,5.2]];
 for(let i=0;i<28;i++){const x=-34.5+i*2.556,a=Math.abs(x),u0=7.1;let seg=[[u0,51.8]];const cut=(p,q)=>{seg=seg.flatMap(([s,t])=>q<=s||p>=t?[[s,t]]:[[s,p],[q,t]].filter(([m,n])=>n-m>1.5))};for(const [p,q,h] of ex)if(a<h){const f=h>10&&p>20&&p<30?(a/h)*4:p<0?(a/h)*2.5:0;cut(p+f,q-f)}for(const [p,q,h] of si){const d=Math.abs(a-25.4);if(d<h)cut(p+d*.8,q-d*.8)}if(Math.abs(a-14)<2.6)cut(5,12);for(const [s,t] of seg)put(ba,rb(1.15,t-s,.45,.55,blk,.12),x,-(s+t)/2,.3)}
 const br=k.mat('#3b3733',{metalness:.6,roughness:.5});
 const th=(id,x,u,r,q,sc0,rot,sp)=>{const g=G(B,x,-u,Z+.3);g.rotation.z=rot?PI/2:0;if(q)g.add(plate(q.slice().reverse(),.6,br,.15));for(const s of sc0)scr(g,s[0],s[1],.55,1.8,br);g.add(ring(r+.9,r,.85,q?nik:blk));g.add(cyl(r,.7,'#000'));pt(id,g,{zoom:6})},dia=(a,b)=>[[a,2],[2.5,b],[-2.5,b],[-a,2],[-a,-2],[-2.5,-b],[2.5,-b],[a,-2]].reverse();
 th('tripod38',0,32,4.76,[[14,3],[5,7.3],[-5,7.3],[-14,3],[-14,-3],[-5,-7.3],[5,-7.3],[14,-3]].reverse(),[[9.5,0],[-9.5,0]]);for(const x of [25.4,-25.4])th('tripod14',x,32.8,3.175,dia(8.5,5),[[5.9,0],[-5.9,0]],1);th('antirot',0,18,2.8,null,[]);
 put(ba,rb(25,5.5,.4,1.8,bd2,.1),0,-49.2,.35);put(B,rb(70,26.5,.15,3,k.mat('#101113',{roughness:.75}),.05),0,-68,63.7);
 for(const [x,u] of [[14.1,9.3],[-13.7,9.3],[41.6,12.8],[41.6,32.1],[41.6,42.1],[-43.5,12.8],[-37,32.1],[-40.2,50.1],[50.5,78.3]])scr(B,x,-u,u>70?63.4:Z+.2,1.7,bd2);for(const [w,u] of [[75.5,-7],[80,13.3],[84.8,30]])scr(B,-w,-u,64,1.7,bd2);
 /* air outlet and power cord clamp under the grip */
 const v=G(B,-63,-26,63.9);v.add(rb(29,25,.3,3,'#000',0));for(let i=0;i<4;i++)put(v,rb(28,2.3,1,.5,blk,.2),0,6.3-i*3.7,0);put(v,rb(5,4.5,1.2,1.8,blk,.2),-2.5,0,.6);pt('exhaustb',v,{zoom:7});const cc=G(B,-68.5,-36,64);cc.add(rb(16,3.6,1.5,1,k.mat('#17181a'),.4));put(cc,rb(13,1.2,.3,.5,dk,.05),0,0,1.5);pt('cordclamp',cc,{zoom:6});
 {const t=G(B,-64.5,-11.6,64.12);t.rotation.z=PI;t.add(txt('EXHAUST VENT',1.6,{color:emb}))}
 /* loop for the belt in the foot */
 const lp=G(R,-13,-58.8,91.8);lp.rotation.x=-.24;lp.rotation.z=0;lp.add(rb(19,9.5,1.3,1.5,dk,.2));put(lp,rb(17,2.2,1.5,.8,blk,.3),0,-2.8,.8);pt('beltloop',lp,{zoom:7});put(B,rb(18,5,.3,1,'#000',0),0,0,0).position.set(-86*S,-13*S,64*S)}

/* ================= grip belt (its shape follows the drawing on p. 12, thickness judged by eye) ================= */
{const q=round([[26,53],[4,38],[-12,0],[-16,-30],[-11,-52],[3,-62],[23,-59],[46,-43],[61,-20],[68,8],[64,32],[48,46]],2),cu=25,cy=-6,le=k.mat('#101113',{roughness:.7}),web=k.mat('#0b0c0d',{roughness:.95}),bg=new T.Group,W=(u,y)=>{const t=Math.max(0,1-((y-0)/72)**2);return 98.5+17*t-Math.max(0,Math.abs(u-cu)-20)*.1};
 const rg=(f,e)=>q.map(([u,y])=>{const a=cu+(u-cu)*f,b=cy+(y-cy)*f;return [-(W(a,b)+e),b,-a]});bg.add(loft([rg(.97,-1.5),rg(1,0),rg(.97,1.5),rg(.85,3),rg(.6,4),rg(.3,4.3),rg(.02,4.4)],le,{crease:50,c0:0,c1:0}));bg.add(loft([rg(.97,-1.5),rg(.6,-1.5),rg(.02,-1.5)],le,{crease:50,c0:0,c1:0}));
 const st=(pts,h)=>{bg.add(loft(pts.map(([u,y,w])=>[[u-h/2,w],[u+h/2,w],[u+h/2,w+1.3],[u-h/2,w+1.3]].map(([a,c])=>[-c,y,-a])),web,{crease:40}))};st([[28,59,85],[28,57.8,90.5],[27.5,54,99],[27,44,110],[25.5,28,119],[24,10,121.5],[22,-10,121.5],[19,-30,119],[15,-48,111],[13,-58,102],[13,-62,95]],17);
 const bk=F(bg,-122.4,-4,-22.5,[0,.05,1],[0,1,0]);bk.add(frame(22,17,2.5,2.5,2,blk));put(bk,rb(22,2.6,2.6,1,blk,.3),0,0,0);cam.add(bg);pt('belt',bg,{zoom:11,n:[-1,.15,.2],at:[-110*S,-5*S,-24*S]});k.extra('belt',bg)}

/* ================= handle unit: x = distance behind the mounting screw, y above its foot ================= */
{const HU=new T.Group;cam.add(HU);const H=G(HU,0,66.92,-35.15);H.rotation.y=PI/2;const hm=k.mat('#101113',{roughness:.62});
 const HW=[[0,14.3],[5,13.7],[10,13.2],[20,12.4],[30,12],[78,12]],flare=o=>{const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)*at(HW,p.getY(i)/S)/12);p.needsUpdate=true;o.geometry.computeVertexNormals();return o};
 const o=[[28,0],[33.5,2.5],[37,7],[40,16],[41,22],[39.5,26.5],[32.5,46.5],[28,54.5],[23,61],[16,66.5],[8,70],[0,71.2],[-61,71.2],[-65,72],[-69,74.2],[-77,74.2],[-79,75.7],[-112,75.7],[-113.3,74.5],[-115.5,51],[-112,42.5],[-109.5,38.5],[-105,35.5],[-62,15.5],[-36,3.3],[-31,1.5],[-24,0]].reverse(),w=[[-33,14.5],[-46,18],[-90,38],[-94,41],[-95,44.5],[-92.5,51.5],[-89.5,55],[-84,56.5],[0,56.5],[7,55],[13,51],[18,43.5],[24.5,26],[25.3,22.5],[23,17],[19,14.5]];
 {const b=holed(round(o,1).reverse(),round(w,1),23,hm,.500);b.geometry.translate(0,0,-11.5*S-(b.geometry.computeBoundingBox(),0));b.geometry.computeBoundingBox();const bb=b.geometry.boundingBox;b.geometry.translate(0,0,-(bb.min.z+bb.max.z)/2);flare(b);H.add(b);pt('handle',b,{zoom:14,n:[.1,.3,1],at:[-30*S,45*S,0]})}
 /* thumb rest: the wide part on top */
 {const wp=[[-68,8],[-66.5,12.5],[-62.5,16.5],[-60,17],[-45,17],[-42,15.5],[-38,12.3],[-35.3,11.5]],q=[...wp,...wp.slice().reverse().map(([x,y])=>[x,-y])],p=plate(q,3.5,hm,.8),g=G(H,0,67.6,0);g.rotation.x=-PI/2;g.add(p);pt('handle',g)}
 /* channels on both sides. Terminal side: one long channel and a pocket. Grip side: a channel, two pockets, a triangle and the sockets. */
 const strip=(g,p,h,z,m)=>{for(let i=1;i<p.length;i++){const [a,c]=[p[i-1],p[i]],l=Math.hypot(c[0]-a[0],c[1]-a[1]),b=rb(l+h,h,.25,h/2-.01,m,.02);b.rotation.z=Math.atan2(c[1]-a[1],c[0]-a[0]);put(g,b,(a[0]+c[0])/2,(a[1]+c[1])/2,z)}};
 {const g=G(H);strip(g,[[-109.5,59.8],[0,59.8],[8,58],[15,53.5],[20,47],[22.5,42],[28.3,27]],4,11.95,dk);put(g,rb(36.5,6.5,.25,1.2,dk,.02),-91.5,68,11.98);for(const x of [-105,-79])put(g,cyl(3.6,.4,hm),x,65.5,12.05);put(g,box(10,6,.3,hm),-92,68,12.2);pt('handle',g);
  const r=G(H);r.rotation.y=PI;const X=q=>q.map(([x,y])=>[-x,y]);strip(r,X([[-69,66.2],[0,66.2],[9,64.5],[17,60],[23.5,53],[27,46],[33.3,27.5]]),3.7,11.95,dk);for(const y of [69.7,59.2])put(r,rb(20.5,4,.25,1,dk,.02),92,y,11.98);put(r,plate([[95.5,54],[112,54],[108.5,43],[98.5,43]].reverse(),.3,dk,.02),0,0,11.95);pt('handle',r);
  const sk=new T.Group;r.add(sk);for(const x of [78.95,105.15]){put(sk,ring(3,2.05,.6,nik),x,64.78,11.9);put(sk,cyl(2.05,.1,'#000'),x,64.78,12)}pt('msockets',sk,{zoom:6.5,n:[0,.1,1],at:[92*S,64.5*S,12*S]})}
 for(const [x,h,b] of [[-60.5,5,5],[-34.5,4,4.5],[-9.5,4,4.5]]){const p=plate([[-b,0],[b,0],[1.2,-h],[-1.2,-h]].reverse(),15,hm,.4);put(H,p,x,56.5,-7.5);pt('handle',p)}
 {const l=Math.hypot(82,38.5),g=G(H,-66,17,0);g.rotation.z=Math.atan2(-38.5,82);for(const z of [-6.7,0,6.7])put(g,box(l,.5,4.4,dk),0,-.950,z);pt('handle',g)}
 /* shoe */
 const se=F(H,-92.8,75.7,0,[0,0,-1],[1,0,0]),as=new T.Group;const bm=k.mat('#1a1b1d',{metalness:.5,roughness:.45});as.add(rb(21,24,.4,.5,bm,.1));for(const s of [1,-1]){put(as,box(1.2,24,2,bm),s*9.8,0,1);put(as,box(4.2,24,.7,bm),s*8.2,0,1.9)}put(as,ring(4.6,4.2,.1,dk),0,.8,.4);put(as,cyl(4.2,.1,dk),0,.8,.38);for(const x of [3.5,-3.5])for(const y of [8.3,-6.7])scr(as,x,y,.4,1.5,nik);put(as,box(6,1.2,1.2,bm),0,-11.4,.8);se.add(as);pt('hshoe',as,{zoom:7});
 /* locking knob, toothed foot and screw */
 const kn=G(H,0,0,0);kn.rotation.x=-PI/2;const kg=G(kn),pr=[];for(let i=0;i<128;i++){const a=i/64*PI,t=Math.pow(Math.abs(Math.cos(2*a)),3)*(Math.cos(4*a)>-1?1:0),r=10.5+6.5*Math.min(1,t*1.6);pr.push([r*Math.cos(a),r*Math.sin(a)])}put(kg,plate(pr,5.2,btn,.8),0,0,17);put(kg,ring(9.5,8.3,.4,blk),0,0,22.1);put(kg,cyl(3.175,30,met),0,0,-12.7);pt('lockknob',kg,{zoom:7,n:[0,-.4,1],at:[0,0,20*S]});
 {const ft=G(H,0,-2.2,0);ft.add(box(19.5,4.2,11.8,hm));for(let i=0;i<8;i++)put(ft,box(19,.8,.7,met),0,-2.3,-5.2+i*1.48);pt('handle',ft)}
 /* cable clamp */
 const cl=(p,x,y,z,ry)=>{const g=G(p,x,y,z);g.rotation.y=ry;const pts=[[0,0],[0,14.5],[.8,15.3],[1.5,14.5],[1.3,9],[2.2,7.2],[1.8,5],[3,2.5],[6,1.7],[8.5,3],[9.2,5.5],[8.3,8],[6.8,14.5],[7.5,15.3],[8.3,14.7],[10.2,8],[10.9,5],[10,2],[7.5,0]].reverse();const m=plate(pts,13.2,btn,.2);put(g,m,0,0,-6.6);return g};
 const c1=cl(H,41,24.5,0,0);c1.rotation.z=.32;pt('hclamp',c1,{zoom:6,n:[.6,.4,.5]});
 k.extra('handle',HU);
 /* microphone holder: front view, x to the side with the terminals, z forward */
 const M=G(HU,2.7,-8.6,57),tb=G(M,-54.5,191.5,-15);const mh=new T.Group;mh.add(k.tube(18.3*S,18.3*S,15*S,30*S,hm));tb.add(mh);for(let i=0;i<4;i++){const a=PI/4+i*PI/2;put(mh,k.put(new T.Group,box(1,1,1,rub)),0,0,0).visible=false;const r=rb(5,3.5,28,1.2,rub,.3);r.rotation.z=a-PI/2;put(mh,r,14.2*Math.cos(a),14.2*Math.sin(a),1)}put(mh,cyl(2.3,30,btn),-18,-.5,0);put(mh,box(37,.4,30.2,dk),0,0,15);pt('micholder',mh,{zoom:9,n:[.3,.2,1],at:[0,0,15*S]});
 const lg=plate([[17,11],[26,7],[26,-8],[15,-13]].reverse(),12,hm,.5);put(tb,lg,0,0,9);pt('micholder',lg);const ls=G(tb,20.5,8,15);ls.rotation.x=-PI/2;ls.add(cyl(3.5,6,met));put(ls,cyl(5,7.3,btn),0,0,4.7);for(let i=0;i<30;i++){const a=i/15*PI,b=box(.5,.6,6.8,blk);b.rotation.z=a;put(ls,b,5*Math.cos(a),5*Math.sin(a),8.3)}pt('mlock',ls,{zoom:6.5,n:[0,-.5,1],at:[0,0,10*S]});
 const lo=new T.Group;M.add(lo);put(lo,rb(31,9,39,1.5,hm,.5),-54.5,180.5,-19.5);const band=(y0,y1,z)=>{const pts=[];const h=(y1-y0)/2,cy=(y0+y1)/2;for(let i=0;i<=8;i++){const t=PI/2-i/8*PI;pts.push([13+h*Math.cos(t),cy+h*Math.sin(t)])}for(let i=0;i<=8;i++){const t=-PI/2-i/8*PI;pts.push([-13+h*Math.cos(t),cy+h*Math.sin(t)])}const inn=pts.map(([x,y])=>[x*.9,cy+(y-cy)*.62]).reverse();put(lo,holed(pts.slice().reverse(),inn,6,rub,.3),-54.5,0,z)};for(const z of [-19.5,13.5]){band(164,176,z);band(152,164,z)}put(lo,rb(21,8,24,1,hm,.4),-54.5,170,-12);put(lo,rb(19,6,26,1,hm,.4),-54.5,158,-13);
 const ar=loft([[-46,154,160],[-38,154,158.5],[-30,152,155.5],[-22,146.5,150],[-15.5,144,147]].map(([x,a,b])=>[[x,a,-8],[x,b,-8],[x,b,8],[x,a,8]]),hm,{crease:30});lo.add(ar);put(lo,rb(18,9,16,1.5,hm,.5),-24.5,141.5,-8);{const kc=cyl(4.3,5,btn);kc.rotation.y=-PI/2;put(lo,kc,-30,141.5,0)}pt('micholder',lo);
 const c2=G(M,-62,150.5,0);const c3=cl(c2,0,0,0,0);c3.rotation.z=-PI/2;pt('mclamp',c2,{zoom:6.5,at:[7*S,-6*S,6*S]})}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={fdial:[-.15,.6,1],accmount:[.05,1,-.6],power:[-.05,1,-.6],hshoe:[0,1,.4],hclamp:[-.9,.4,.6],strapr:[-1,1.1,0],hook:[0,1,-.6],focal:[0,1,-.6]};
for(const [i,a] of [["joy",.4],["menu",.45],["cancel",.45],["b7",.95]])for(const p of k.parts[i])p.o.az=a;
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
