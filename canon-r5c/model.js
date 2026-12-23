/* Canon EOS R5 C: 3D model. All sizes are in mm, measured from the dimension drawings in the manual (p. 251). Labels, colours and finish follow the maker's product photos and the part pictures on p. 12-14.
   Scale: 1 unit = 16.7 mm (S = 0.06 units per mm). u = distance behind the lens mount plane, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the terminals is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.R5C_BUILD=k=>{
const T=k.T,S=.06,PI=Math.PI;
const blk=k.mat('#111214',{roughness:.55,metalness:.12}),bd2=k.mat('#0a0b0c',{roughness:.7}),dk=k.mat('#040405',{roughness:.8}),pn=k.mat('#060607',{roughness:.5}),btn=k.mat('#0c0d0f',{roughness:.5}),rub=k.mat('#08090a',{roughness:.85}),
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
const cam=G(k.scene,17,-6,28);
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
const holed=(o,h,d,m,b=.2)=>{const s=k.shape(o.map(([x,y])=>[x*S,y*S]));if(h)s.holes.push(new T.Path(h.map(([x,y])=>new T.Vector2(x*S,y*S))));return k.ext(s,d*S,m,b*S)};
/* plate between two depths, outline as seen from the front (x, y) */
const slab=(o,h,u0,u1,m=blk,b=.3)=>{const p=holed(o,h,u1-u0,m,b);put(cam,p,0,0,-u1);return p};
const round=(q,n=2)=>{for(let k0=0;k0<n;k0++)q=q.flatMap((a,i)=>{const b=q[(i+1)%q.length];return [[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});return q};
/* depth of the back of the grip side, left drawing */
const BK=[[-44.3,41],[-43.4,44],[-42,46.3],[-38,47.4],[-30,48],[-20,48.6],[-10,49.6],[0,50.8],[10,51.8],[15,52],[20,51.5],[25,50]],LX=50.8,Y1=25;
{/* block behind the lens mount, from the terminal side to the grip, covered like the grip */
 const A=[[LX,50],[LX,30],[LX,12],[50.4,9.3],[49,7.5],[45,6.5],[34,6.15],[28,6],[21,5.8],[14,5.75],[7,5.7],[0,5.7],[-7,5.7],[-14,5.75],[-21,5.8],[-28,6.1],[-34,6.35],[-46,6.8],[-52,8.5],[-57,9],[-57,40],[-57,46],[0,50]],
  Z=[[49.3,48],[49.2,32],[48.9,22],[47.3,15.5],[43.5,11.5],[37,9.3],[32,8.5],[27,7.8],[20.5,7],[14,6.6],[7,6.3],[0,6.2],[-7,6.2],[-14,6.3],[-21,6.5],[-28,6.8],[-34,7.1],[-46,7.8],[-52,9.2],[-57,10],[-57,38],[-57,41],[0,42]],
  row=(y,e=0)=>{const t=y>-27?0:Math.min(1,(-27-y)/15),q=t*t*(3-2*t);return A.map(([x,u],i)=>[x+(Z[i][0]-x)*q-(x>40?e:0),y,-(u+(Z[i][1]-u)*q+(u<30?e:-e))])};
 const m=loft([-41.9,-41.4,-38,-34,-30,-27,-23,-19,-15,-10,-5,0,5,10,15,20,24.6,25].map((y,i)=>row(y,i==0||i==17?.3:0)),leather,{crease:34,open:p=>Math.hypot(p[0],p[1])<34.5&&-p[2]<9});m.material=leather;uvs(m,(x,y,z)=>[x>41&&z<-9.5?60-z:x,y],30);cam.add(m);pt('body',m,{zoom:13,n:[.4,.3,1]});
 const ft=loft([[-44.3,1.8],[-43.7,.700],[-42.6,.200],[-41.9,.200]].map(([y,e])=>row(y,e)),blk,{crease:30});cam.add(ft);pt('body',ft);
 /* smooth wedge under the mount */
 {const w=plate([[-14,-33],[14,-33],[14,-38],[16.5,-41.6],[-16.5,-41.6],[-14,-38]].reverse(),.5,blk,.1);put(cam,w,0,0,-6.3);w.rotation.x=0;pt('body',w)}
 /* upper part: foot outline at y = 25 (x, u) and outline on top (x, u); e = how long the side stays upright. The tops are planes, one on each side of the viewfinder, and the front of the grip stands higher */
 const HA=(x,u)=>37.5-.1*(-x-52.5)-.080*(u-20),HB=(x,u)=>39.6-.190*(x-23)-.020*(u-20),HC=(x,u)=>40.4-.0056*(-x-56)*(-x-56)*(x<-56?1:.4),RR=[[0,0],[.04,.02],[.25,.22],[.5,.46],[.72,.7],[.86,.86],[.95,.96],[1,1]];
 const upp=(P,H)=>{const rs=RR.map(([s,t])=>P.map(([x,u,X,W,e])=>{const q=Math.pow(t,e),h=H(X,W);return [x+(X-x)*q,Y1+(h-Y1)*s,-(u+(W-u)*q)]})),o=loft(rs,blk,{crease:20});cam.add(o);pt('body',o);return o};
 upp([[LX,50,46,50,3],[LX,42,46.5,42,3],[LX,20,46.5,20,3],[50.5,11,46,14,3],[49,8,43,12,3],[44,6.5,38,10.5,3],[34,6.3,30,10,3],[15,5.8,15,9.5,3],[15,50,15,50,3]].reverse(),HB);
 upp([[-15,50,-15,50,3],[-15,5.8,-15,9.5,3],[-22,6,-22,9.5,3],[-40,7,-40,10.5,3],[-46,7.5,-46,12,3],[-54,14,-54,14,3],[-70,14,-70,14,3],[-87.2,14,-81,16,1],[-87.2,38,-81,37,1],[-86,45,-80.5,40.5,1],[-83,49.2,-78,42.5,1],[-78,51.2,-74,43.5,1],[-70,51,-70,43.7,1],[-50,50,-50,43.7,1],[-24,50,-24,43.7,1]].reverse(),HA);
 const gp=upp([[-45.5,8,-48.5,9.5,2],[-47.3,4.5,-49.5,6.5,2],[-49,-2,-52.5,-.500,1.3],[-51.2,-10,-54,-6.5,1.1],[-54,-15.3,-55.7,-9,1],[-58,-18.7,-59,-10,1],[-63,-20.3,-63,-9.8,1],[-68,-19.8,-67,-8.6,1],[-74,-17.3,-71,-6.3,1],[-80,-12.3,-75,-2.5,1],[-84.5,-5,-78,2.5,1],[-86.6,3,-80,8,1],[-87.2,15,-79.5,13,1.2],[-74,14.5,-74,11.5,3],[-62,14,-62,10.5,3],[-50,13.5,-50,10,3]].reverse(),HC);pt('grip',gp)}

/* ================= grip ================= */
const gF=[[50,0],[50.3,.25],[51,.55],[52.5,.8],[55,.93],[59,.99],[63,1],[67,.985],[70,.95],[75,.87],[78,.8],[82.5,.63],[85,.42],[86.7,.2],[87.7,0]],
 gU=[[-44.3,-16.3],[-42,-18.7],[-20,-18.2],[-5,-17.6],[0,-17.1],[5,-15.4],[8,-14.5],[11.5,-14.1],[15,-14.6],[18,-16.5],[21,-19],[23,-20.1],[25,-20.3]],
 gW=[[-44.3,85],[-43.4,86.5],[-42,87.2],[25,87.2]],gI=[[-44.3,56.5],[-42,56],[8,56],[12,55.5],[16,54],[20,51],[25,48]];
const gb=(y,w)=>{const t=Math.max(0,Math.min(1,(w-62)/12));return 47.3+(at(BK,y)-47.3)*t*t*(3-2*t)-(y<-40?(-40-y)*1.2*(1-t):0)};
/* one section across the grip: along the front from the body outwards, round the outside and back along the rear */
const gsec=(y,o=0)=>{const W=at(gW,y)+o,wi=at(gI,y)-o*.5,f=at(gU,y)-o,p=[[-wi,y,-12]],n=30,M=w=>wi+(w-50)/37.7*(W-wi);for(let i=0;i<=n;i++){const w0=50+37.7*(i/n);p.push([-M(w0),y,-(3-(3-f)*at(gF,w0))])}
 const b=gb(y,84);for(const c of [.3,.6,.85,1])p.push([-W,y,-(3+(b-9-3)*c)]);for(let i=1;i<=6;i++){const t=i/6*PI/2;p.push([-(W-7+7*Math.cos(t)),y,-(b-9+(9+o)*Math.sin(t))])}for(const w of [78,75,72,69,66,63,60])p.push([-M(w),y,-(gb(y,w)+o)]);p.push([-wi,y,-46]);return p};
{const mid=loft([-41.9,-41.5,-38,-33,-27,-20,-12,-5,0,3,6,9,12,14,16,18,20,22,23.5,24.6,25].map(y=>gsec(y,y<-41.6||y>24.8?-.4:0)),leather,{crease:40});mid.material=leather;const Q=new Map,ar=y=>{const h=y.toFixed(1);if(!Q.has(h)){const r=gsec(y);let t=0;Q.set(h,r.map((p,i)=>(i&&(t+=Math.hypot(p[0]-r[i-1][0],p[2]-r[i-1][2])),[p[0],p[2],t])))}return Q.get(h)};uvs(mid,(x,y,z)=>{let b=1e9,t=0;for(const q of ar(y)){const d=(q[0]-x)**2+(q[1]-z)**2;if(d<b){b=d;t=q[2]}}return [t,y]},30);cam.add(mid);pt('grip',mid,{zoom:10,n:[-.7,.3,1],at:[-75*S,0,10*S]});
 const ft=loft([[-44.3,-.6],[-43.7,-.2],[-42.5,0],[-41.9,-.05]].map(([y,o])=>gsec(y,o)),blk,{crease:34});cam.add(ft);pt('grip',ft)}
/* thin smooth cover that follows the outside of the grip from u0, round the corner, to w1 on the rear */
const lid=(ys,u0,w0,o,t,m,g=cam)=>{const row=(y,e)=>{const w1=w0.length?at(w0,y):w0,W=at(gW,y)+e,b=gb(y,84),a=[[-W,y,-u0]];for(const c of [.25,.5,.75,1])a.push([-W,y,-(u0+(b-9-u0)*c)]);for(let i=1;i<=6;i++){const t=i/6*PI/2;a.push([-(W-7+7*Math.cos(t)),y,-(b-9+(9+e)*Math.sin(t))])}for(const c of [.5,1]){const w=80.2+(w1-80.2)*c;a.push([-w,y,-(gb(y,w)+e)])}return a};return loft(ys.map(y=>{const a=row(y,o),b=row(y,o-t);return [...a,...b.reverse()]}),m,{crease:36})};
/* smooth shoulder above the card door, front edge as in the left drawing */
{const u=lid([14.2,14.6,18,22,25.3],16.5,[[14,75.5],[18,75],[22,71],[25.3,66]],.25,.8,blk);cam.add(u);pt('grip',u)}

/* ================= viewfinder ================= */
{const CR=[[.8,37.5],[3,40.6],[4.5,44],[6,47],[8,49.7],[12,51.5],[15,52.3],[21,53.2],[30,53.2],[40,52],[47,50.6],[53,50.1]],WH=[[30,26],[38,24],[40.5,23],[43,21.3],[46,19.6],[50,17.9],[51.6,16.6],[52.7,14.5],[53.2,11]],TW=[[.8,.58],[3,.7],[5,.8],[8,.91],[12,.97],[20,1],[53,1]];
 const sec=u=>{const c=at(CR,u),t=at(TW,u),p=[];for(const f of [0,.3,.45,.56,.69,.8,.88,.94,.975,1]){p.push([at(WH,30+23.2*f)*t,30+(c-30)*f,-u])}return [...p,...p.slice().reverse().map(([x,y,z])=>[-x,y,z])]};
 const h=loft([.8,1.8,3,4.5,6,8,10,12,15,18,21,25,30,35,40,44,47,50,53].map(sec),blk,{crease:30});cam.add(h);pt('body',h);
 const Q=[[23,30],[22.7,36],[21.6,41],[19.5,45.5],[16.5,48.5],[11.5,49.8],[5,50.1],[0,50.2]],B0=[[22.7,25],[21.5,21],[18.5,18.6],[14,18]],half=[...Q.slice().reverse(),...B0],full=round([...half,...half.slice(1).reverse().map(([x,y])=>[-x,y])],1);
 const tb=(u,s=1,d=0)=>full.map(([x,y])=>[x*s,34+(y-34)*s+d,-u]);
 const f=loft([tb(44,.93),tb(50,.97),tb(56,.99),tb(64,1),tb(77.3,.99),tb(77.6,.975)],blk,{crease:30});cam.add(f);pt('evf',f,{zoom:8,n:[.5,.3,-1],at:[0,34*S,-68*S]});
 const f2=loft([tb(77.6,.96),tb(78,.98),tb(82.8,.96),tb(84,.9)],blk,{crease:30});cam.add(f2);pt('evf',f2);
 /* rubber eyecup: outline of the rim, bent backwards at the sides */
 const E0=[[0,49.6],[10,49.3],[15,47.5],[18.8,43],[21,36],[22.5,30],[21.8,25],[19,20.8],[15,18.7]],rim=round([...E0,...E0.slice(1).reverse().map(([x,y])=>[-x,y])],2),zz=(x,y)=>87.2+3.3*(x/22)**2-(y<27?(27-y)*.17:0),
  ri=(s,d)=>rim.map(([x,y])=>{const X=x*s,Y=34+(y-34)*s;return [X,Y,-(d==null?zz(x,y):typeof d=='function'?d(x,y):d)]}),rb2=k.mat('#0a0a0b',{roughness:.9});
 const ec=loft([ri(.8,82),ri(.84,84.5),ri(.88,(x,y)=>zz(x,y)-2.2),ri(1,(x,y)=>zz(x,y)-.700),ri(1.005,null),ri(.95,(x,y)=>zz(x,y)+.100),ri(.86,(x,y)=>zz(x,y)-1.5),ri(.76,85)],rb2,{crease:40,c0:0,c1:0});cam.add(ec);pt('eyecup',ec,{zoom:6,n:[0,.05,-1],at:[0,34*S,-88*S]});
 const X=G(E,0,0,0);put(X,rb(33,29,.4,3,rb2,.1),0,33,84.5);put(X,frame(25.5,27,1.5,1.8,2,blk),0,32,84.7);put(X,rb(22,24,.3,2,dk,.05),0,32,84.9);
 const gl=k.mat('#1a0f20',{roughness:.06,metalness:.6}),ey=G(X,0,35,85.1);ey.add(frame(20,15,.7,1,2.5,blk));put(ey,rb(18.5,13.5,.3,2,gl,.05),0,0,.1);pt('eyepiece',ey,{zoom:5,n:[0,0,1]});
 const es=G(X,0,23.3,85.2);es.add(rb(10,5,.5,1,k.mat('#060607',{roughness:.12,metalness:.3}),.1));pt('eyesensor',es,{zoom:4.8,n:[0,0,1]});
 /* housing with the dioptric knob on the grip side */
 const hs=loft([[57,1],[59,4],[63,6.2],[76,6.4],[77.8,5.8]].map(([u,d])=>[[-21,23.2],[-21-d*.8,23.5],[-21.5-d,26],[-21.5-d,36.5],[-21-d*.75,39.5],[-19,40]].map(([x,y])=>[x,y,-u])),blk,{crease:36});cam.add(hs);pt('evf',hs);
 const kn=G(E,18.7,30.7,78.6);kn.add(cyl(6.3,2.9,btn,{top:6.2}));for(let i=0;i<36;i++){const a=i/18*PI,b=box(.7,.5,2.7,bd2);b.rotation.z=a;put(kn,b,6.35*Math.cos(a),6.35*Math.sin(a),1.45)}pt('dioptric',kn,{zoom:5,n:[.9,.15,.7],at:[6*S,0,1.5*S]});}

/* find the surface: start point and direction in mm, up = direction of the print. Returns a group that lies on the surface. */
const RC=new T.Raycaster,solid=[];const resolid=()=>{solid.length=0;cam.children.forEach(o=>o.isMesh&&solid.push(o))};resolid();
const snap=(p,d,up=[0,1,0],lift=0)=>{k.scene.updateMatrixWorld(true);const o=new T.Vector3(...p).multiplyScalar(S).add(cam.position),v=new T.Vector3(...d).normalize();RC.set(o,v);const h=RC.intersectObjects(solid,false)[0];if(!h){console.log('no surface',p,d);return G(cam,...p)}
 const q=h.point.clone().sub(cam.position).divideScalar(S),n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.dot(v)>0)n.negate();const x=new T.Vector3().crossVectors(new T.Vector3(...up),n);q.addScaledVector(n,lift);return F(cam,q.x,q.y,q.z,x.toArray(),new T.Vector3().crossVectors(n,x).toArray())};
const S1=[];/* things that follow the practice screen */
/* round button in a ring, with its number */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.3,r+.15,.8,o.rim||blk));const b=G(g);b.add(cyl(r,1.3,btn,{top:r-.35}));if(o.red){const c=ring(r-.25,r-.75,.14,red);put(b,c,0,0,1.28)}else put(b,ring(r-.35,r-.7,.08,k.mat('#26282c')),0,0,1.3);if(s){const t=txt(s,o.h||2.7);t.rotation.z=o.rot||0;put(b,t,0,0,1.42)}return g};

/* tally lamp on the front shoulder: green ready, red recording, p. 51 */
const tally=s=>!s||!s.pw||s.tl=='Off'?'#6b7073':s.rec?'#ff2a1c':'#35d05a';

/* ================= lens mount ================= */
{const m=G(cam);const sil=k.mat('#c4c8ca',{metalness:.9,roughness:.32});lathe(m,[[8,37.5],[5.6,37.1],[5.1,36.4],[5,34.5]],blk);
 const sr=lathe(m,[[5.9,34.6],[.700,34.6],[.250,34.2],[0,33.2],[0,27.5],[.3,27.2],[2,27.2]],sil);pt('mount',sr,{zoom:8,n:[.2,.15,1],at:[0,0,0]});
 lathe(m,[[1.5,27.2],[1.5,25.9],[3,25.8],[9,25.3],[9.5,24.8],[19.5,24.8]],dk);
 for(let i=0;i<3;i++){const a=PI/2+i*2*PI/3+.5,g=G(m);for(let j=-6;j<=6;j++){const q=a+j*.045;const b=box(1.8,1.3,1.1,sil);b.rotation.z=q;put(g,b,26.3*Math.cos(q),26.3*Math.sin(q),-2.4)}}
 for(const [x,y] of [[18.6,23.4],[-18.6,23.4],[25.2,-16],[-25.2,-16],[0,-29.8]])scr(m,x,y,-.05,1.9,k.mat('#a5a9ab',{metalness:.85,roughness:.35}));
 const ix=put(m,rb(1.5,3.6,.25,.7,red,0),0,29.8,0);pt('index',ix,{zoom:5});
 const pin=G(m,29.7,0,0);pin.add(ring(1.7,1.2,.12,dk));pin.add(cyl(1.15,1.3,sil,{top:.9}));pt('lockpin',pin,{zoom:5});
 const c=G(m);for(const [x,y] of [[-12.6,-18.7],[-10.3,-20.1],[-8.2,-21],[-5.7,-21.9],[-2.3,-22.5],[0,-22.6],[2.2,-22.5],[4.5,-22.1],[6.7,-21.6],[8.8,-20.8],[10.9,-19.8],[12.8,-18.6]])put(c,cyl(.7,1.2,gold,{top:.5}),x,y,-5.5);{const a=[],b=[];for(let i=0;i<=20;i++){const t=(-128+i*76/20)*PI/180;a.push([24.7*Math.cos(t),24.7*Math.sin(t)]);b.unshift([20.3*Math.cos(t),20.3*Math.sin(t)])}put(c,plate([...a,...b],4,dk,.1),0,0,-9.6)}pt('contacts',c,{zoom:5.5,at:[0,-21*S,-4*S],n:[0,.1,1]});
 /* light trap and sensor window. The sensor lies in the focal plane, 20 mm behind the mount. */
 put(m,rb(50,50,.5,2,dk,0),0,0,-20.6);put(m,frame(46,35,1.5,3.35,1,dk),0,0,-19.5);
 const sm=new T.MeshStandardMaterial({color:new T.Color('#0f3f45').convertSRGBToLinear(),metalness:.75,roughness:.18}),sn=box(39.2,28.3,.3,sm);sn.material=sm;put(m,sn,0,0,-19.85);pt('sensor',sn,{zoom:6.5,n:[0,0,1]})}
/* lens release */
{const g=G(cam,0,0,-7.2),mir=q=>[...q,...q.slice().reverse().map(([x,y])=>[x,-y])];const f=plate(mir([[33.5,16.5],[37,15],[43,11],[49,8.5],[50.3,6]]).reverse(),1.3,blk,.5);put(g,f,0,0,-.6);pt('body',f);g.add(plate(mir([[33.8,9.2],[42.9,6.7],[45.4,5.3],[46.5,3.2]]).reverse(),1.3,dk,.3));const b=plate(mir([[33.8,7.7],[42.2,5.5],[44.2,4.2],[45,2.6]]).reverse(),1.6,btn,.5);put(g,b,0,0,.3);pt('release',b,{zoom:5.5,at:[42*S,0,2*S],n:[.5,.1,1]})}
/* front: assignable button 12, lamp, microphone, badge */
{const q=G(cam,-36.2,-29.8,-7);q.add(cyl(6.6,1.7,blk,{top:6.2}));put(q,ring(5.3,4.3,.9,blk),0,0,1.6);const b=G(q,0,0,1.5);b.add(cyl(4.15,2,btn,{top:3.9}));put(b,txt('12',2.7),0,0,2.1);pt('b12',q,{zoom:4.8});
 const fr=(x,y,l=0)=>snap([x,y,20],[0,0,-1],[0,1,0],l);
 {const l=fr(-38,33,-.1);l.add(ring(2.7,2.15,.35,blk));l.add(cyl(2.15,.25,k.mat('#17181a',{roughness:.12,metalness:.3})));pt('aflamp',l,{zoom:4.6})}
 {const l=fr(-28.7,35.5,.02);l.add(rb(1.7,.8,.1,.4,'#000',0));const h=G(l);h.add(ring(1.3,1.1,.02,bd2));pt('mic',l,{zoom:4.5})}
 {const s=fr(-68.3,-6.2,-.05);s.add(cyl(3.6,.3,k.mat('#0c0d0f',{roughness:.15,metalness:.2}),{top:3.45}));pt('rcsensor',s,{zoom:5})}
 {const g=snap([37.3,23.4,20],[0,0,-1],[0,1,0],-1.2);const bd=F(cam,37.3,23.4,-6.3,[1,0,-.2],[0,1,0]);cam.remove(g);bd.add(rb(12.5,13,1.2,2.5,blk,.6));put(bd,rb(8.6,9,.8,1.1,k.mat('#a80805',{roughness:.45}),.15),0,0,1);put(bd,frame(9.2,9.6,.35,.5,1.3,blk),0,0,1);put(bd,txt('C',5.2),0,0,1.9);const e=F(cam,37,30.9,-5.6,[1,0,-.2],[0,1,-.05]);e.add(txt('EOS',2.2));pt('body',bd)}
 /* tally lamp */
 {const l=snap([27.5,60,-11.2],[0,-1,0],[0,0,-1],-.500);const lm=new T.MeshBasicMaterial({color:'#6b7073',toneMapped:false}),m=rb(3.1,4.6,1.3,.7,dk,.4);l.add(rb(3.9,5.4,.7,1,blk,.1));m.material=lm;m.userData.ink=1;put(l,m,0,0,.1);pt('lamp',l,{zoom:4.8,n:[.2,.3,1]});S1.push(s=>lm.color.set(tally(s)))}
 /* rubber cover of the remote control terminal */
 {const g=G(cam,0,0,-11.5),o=round([[19.5,-41.3],[19.5,-36],[21.5,-33.8],[25.5,-30],[28.5,-26.8],[31.5,-25.6],[34,-25.7],[37,-27.6],[39.2,-31],[39.7,-35],[39.7,-41.3]].reverse(),1),rm=k.mat('#0d0e0f',{roughness:.85});const w=plate(o,4.5,blk,.3);g.add(w);const c=plate(o.map(([x,y])=>[30.2+(x-30.2)*.93,-34.5+(y+34.5)*.93]),1.3,rm,.6);put(g,c,0,0,4.4);put(g,cyl(5,1.5,rm,{top:4.3}),30.7,-34.7,5.6);for(let i=0;i<3;i++)put(g,rb(.5,4,.5,.2,rm,.1),36.6+i*.8,-37.5,5.7);pt('remote',g,{zoom:5.5,at:[30*S,-34*S,6*S],n:[.2,0,1]})}
 /* flap over the opening for the DC coupler cord, on the inside of the grip */
 {const g=G(cam,-56,-34.3,2);g.rotation.y=PI/2;g.add(rb(10,17.5,.8,.8,k.mat('#0d0e0f',{roughness:.85}),.2));line(g,[[-4.7,2.7],[4.7,2.7]],.3,.86,'#050506');pt('dchole',g,{zoom:5.5,n:[-.35,-.1,1]})}}

/* ================= grip top ================= */
{/* REC button on the slope */
 const n0=[0,.618,.786],r=F(cam,-64,33.3,15.6,[1,0,0],[0,.786,-.618]);r.add(cyl(6.1,.8,blk,{top:5.5}));const b=G(r,0,0,.2);b.add(cyl(5.05,1.7,red,{top:4.7}));pt('rec',b,{zoom:4.8,n:[0,0,1]});
 /* grip dial: a wheel standing across the grip in a raised housing */
 const hs=loft([[-5,38.6],[-4.3,39.7],[-3,40.8],[7,41.2],[8.3,40.7],[9.8,39.2]].map(([u,h])=>[[-62,36],[-62.3,h-.8],[-63.1,h],[-71,h-.3],[-71.9,h-1.1],[-72.2,36]].map(([x,y])=>[x,y,-u])),blk,{crease:28});cam.add(hs);pt('grip',hs);
 const wh=G(cam,-67.2,34.2,-3.5),w=G(wh);w.add(cyl(8.4,4.5,btn));for(let i=0;i<54;i++){const a=i/27*PI;for(let j=0;j<4;j++){const b=box(.5,.7,.95,bd2);b.rotation.z=a+(j%2)*.058;put(w,b,8.5*Math.cos(a+(j%2)*.058),8.5*Math.sin(a+(j%2)*.058),.65+j*1.05)}}S1.push(s=>w.rotation.z=-(s.dg||0)*.2);put(cam,box(17.3,3,5.3,bd2),-67.2,38.2,-1.25);pt('gdial',wh,{zoom:5,n:[0,1,.5],at:[0,8*S,2.3*S]});
 resolid();const f=snap([-57.3,60,5.9],[0,-1,0],[0,0,-1],-.35);f.add(rnd(f,0,0,0,1.85,''));pt('b11',f,{zoom:4.6,n:[0,.4,1]});
 const lay=(x,u,s,h=1.5)=>snap([x,60,-u],[0,-1,0],[0,0,-1],.12).add(txt(s,h));lay(-63.2,-6.2,'M-Fn',1.5);lay(-56,-1.8,'FUNC',1.5);lay(-55,1,'11',1.5)}

/* ================= rear unit with the screen ================= */
const PX0=45.2,PX1=-37;/* the screen panel, terminal side and grip side */
{const add=(o,id='body')=>{cam.add(o);pt(id,o);return o};
 /* cooling unit between the body and the screen */
 add(loft([[40,2.5],[41,.500],[43,0],[65,0],[66,.8]].map(([u,e])=>[[52,-43.9+e],[52,19.2-e],[-37.7+e,19.2-e],[-37.7+e,-43.9+e]].map(([x,y])=>[x,y,-u])),blk,{crease:20}));
 /* column with the exhaust and the hinge */
 const col=(y,e)=>[[45.7,45],[LX-e,44],[LX+.9-e,48],[53.5-e,57],[53.6-e,66],[53.5-e,70.5],[52.6-e,73],[50.5-e,74.3-e],[45.7,74.5-e]].map(([x,u])=>[x,y,-u]);
 add(loft([[-44,3.5],[-43,1.8],[-41,.6],[-37,0],[-20,0],[0,0],[14,0],[18.5,.2]].map(([y,e])=>col(y,e)),blk,{crease:28}));
 /* sloping deck with the buttons RATE and MENU */
 const D=[[20,39,36.8,31.6],[30,37,34.8,30.8],[40,35,32.6,29.9],[47,33.2,30.9,29],[50.5,31.5,29,27],[52.5,27,25,23],[53.5,22,20.5,19.5]];
 add(loft(D.map(([x,a,b,c])=>[[42,17],[42,a],[57.5,b],[68.7,c],[70,c-1.6],[Math.min(74.3,73.8),18.3],[73.8,17]].map(([u,y])=>[x,y,-u])),blk,{crease:26}));
 /* corner block under the grip edge of the screen */
 add(loft([[45,0],[72.3,0],[73.3,.8]].map(([u,e])=>[[-36.9,-43.9+e],[-36.9,-29],[-38,-28.6],[-40.5,-30.5],[-42.3+e,-34],[-42.8+e,-42.5+e],[-41.5+e,-43.9+e]].map(([x,y])=>[x,y,-u])),blk,{crease:30}));
 /* air intake on the grip side of the cooling unit */
 {const v=G(R,-55.2,-13.3,37);v.add(rb(11.5,36,.3,1.5,'#000',.05));for(let i=0;i<8;i++)put(v,rb(10.8,1.7,1.2,.6,blk,.3),0,15.3-i*4.35,.1);put(v,box(1,36,1.1,blk),-5.5,0,.5);pt('intake',v,{zoom:6,n:[1,.05,-.35]});const t=txt('AIR INTAKE',1.7);t.rotation.z=-PI/2;put(R,t,-63.9,-12.8,37.78)}
 /* recess behind the screen: arcs and speaker side */
 const P=G(E,0,0,66);put(P,rb(80.5,59.5,.12,1.5,k.mat('#101113',{roughness:.75}),0),-4.1,-13.4,0);for(let r=17;r<=22;r+=1.25){const a=[];for(let i=0;i<=30;i++){const t=(-75+i*150/30)*PI/180;a.push([-45+r*1.25*Math.cos(t),-13.3+r*1.35*Math.sin(t)])}line(P,a.filter(([x])=>x>-42),.45,.18,'#050506')}for(const y of [2,-36])put(P,rb(2.2,8.5,.2,1,dk,0),34.5,y,.1);k.extra('lcd',P);
 /* hinge */
 const h=G(E,-49.9,-13.3,66);h.add(rb(8.3,24.3,8.7,1.2,blk,.6));pt('hinge',h,{zoom:5.5,n:[-.5,.1,1]});
 /* the screen, closed with the picture outwards, and swung open. The shooting picture is 16:9, the menu page fills the 3:2 screen */
 const sc=k.screen(66.65*S,44.43*S,1280,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.R5C_LCD.start()}catch(e){q=window.R5C_LCD.start()}c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle='#000';c.fillRect(0,0,w,H);const z=w/640;c.setTransform(z,0,0,z,0,q.scr=='menu'?0:(H-360*z)/2);window.R5C_LCD(c,q);c.restore()});let first=1;
 const unit=cl=>{const g=new T.Group;g.add(rb(82.2,61.2,7.8,1.8,blk,.6));put(g,rb(76,58,.25,1.5,k.mat('#040506',{roughness:.12,metalness:.25}),.05),cl?1.3:-1.3,.2,7.75);const m=first?sc:sc.clone();first=0;put(g,m,cl?1.4:-1.4,cl?2.5:-2.5,8.04);const e=G(g,cl?41.1:-41.1,0,3.9);e.rotation.y=(cl?1:-1)*PI/2;const f=cl?1:-1;for(const [y,l] of [[24.5,11.5],[-.3,21]])put(e,rb(2.6,l,.25,1,dk,.05),0,f*y,-.05);for(const y of [14.3,-14.2])scr(e,0,f*y,.05,1.3,nik);pt('lcd',g,{zoom:7,n:[0,.05,1]});return g};
 const a=G(E,-4.1,-13.4,66.3),u1=unit(1);a.add(u1);k.extra('lcd',u1,true);const b=G(E,-94.7,-13.3,66.3),u2=unit(0);b.add(u2);k.extra('lcd',u2)}

/* ================= rear of the grip ================= */
resolid();
{const pl=(o,u0,u1,b=1)=>{const p=slab(o.map(([w,y])=>[-w,y]),null,u0,u1,blk,b);cam.updateMatrixWorld(true);solid.push(p);pt('grip',p);return p};
 pl([[21,15],[21,27],[37,27],[37,15]],44,50.5,.3);
 pl(round([[35.5,21],[52.5,21],[53,10],[60.5,8],[63.5,4.5],[67,-5],[70.3,-15],[70.3,-19],[68,-30],[66.8,-41],[65.5,-42.5],[35.5,-42.5]],1),45,49.3,.8);
 pl(round([[31,33],[39,37],[47,33.5],[55.5,32],[58.5,28],[56.5,22],[50,19.5],[44,18.5],[36,17.5],[31,22]],2),42,49.8,2);
 const q=(id,g,o)=>pt(id,g,o||{zoom:4.6}),A=(w,y,l=0)=>snap([-w,y,-90],[0,0,1],[0,1,0],l),lb=(w,y,s,h=1.45)=>A(w,y,.300).add(txt(s,h));
 {const j=A(39.3,26.6,-.3);j.add(ring(8.4,5.7,.7,blk));const s=G(j,0,0,.1);s.add(cyl(4.3,1.6,dk));put(s,cyl(5.4,1.7,btn,{top:4.9}),0,0,1.3);for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)if(Math.hypot(x,y)<3.7)put(s,box(.75,.75,.4,blk),x*1.2,y*1.2,2.95);q('joy',j)}
 for(const [w,y,n,id] of [[53,26.5,1,'b1'],[69.8,25.7,'','b5'],[77.8,24.3,'','b6']]){const b=A(w,y,id=='b6'?.5:-.4);b.add(rnd(b,0,0,0,n?2.9:2.6,n,{h:2.4}));q(id,b);if(id=='b5')for(let i=0;i<3;i++){const c=Math.cos(i*PI/3+PI/6)*1.5,s=Math.sin(i*PI/3+PI/6)*1.5;line(b,[[-c,-s],[c,s]],.28,1.4)}if(id=='b6'){line(b,[[-1.5,1.1],[1.5,1.1],[1.5,-1.1],[-1.5,-1.1],[-1.5,1.1]],.22,1.4);for(const [x,y] of [[0,.45],[0,-.45],[-.8,0],[.8,0],[0,0]])dot(b,x,y,.18,1.4)}}
 for(const [w,y,s,id] of [[46.3,13.8,'','b2'],[46.3,2.7,'INFO','b3'],[57.5,2.3,'','b4'],[51,-37,'','media'],[60.3,-37,'','cancel']]){const b=A(w,y,-.2);b.add(rnd(b,0,0,0,2.75,s,{h:1.35}));const i=G(b,0,0,1.42);
  if(id=='b2'){i.add(ring(1.15,.9,.03,k.mat(ink)));line(i,[[.8,-.8],[1.8,-1.8]],.4)}if(id=='b4'){line(i,[[-1.4,1.4],[1.4,1.4],[1.4,-1.4],[-1.4,-1.4],[-1.4,1.4]],.25);i.add(txt('Q',1.5))}
  if(id=='media'){line(i,[[-1.6,1.15],[1.6,1.15],[1.6,-1.15],[-1.6,-1.15],[-1.6,1.15]],.25);const t=new T.Mesh(new T.CircleGeometry(.75*S,3),flat(ink));t.userData.ink=1;put(i,t,0,0,.05)}
  if(id=='cancel'){line(i,[[-1.45,1],[1.45,1]],.28);line(i,[[-.5,1.45],[.5,1.45]],.28);line(i,[[-1.05,1],[-.85,-1.55],[.85,-1.55],[1.05,1]],.28);for(const x of [-.35,.35])line(i,[[x,.4],[x,-1]],.2)}q(id,b)}
 lb(50.5,31.3,'AF-ON',1.05);lb(40.3,16.9,'MAGN.',1.3);lb(41.2,14.3,'2',1.9);lb(41.7,7.2,'DISP',1.3);lb(41.2,4.6,'3',1.9);lb(61.5,-1,'4',1.9);lb(60.2,-3.4,'MENU',1.4);for(const [w,y,t] of [[70,32.7,'AUTO'],[70,31.1,'IRIS'],[77.5,32.6,'AF'],[77.5,31,'LOCK']])A(w,y,w>75?1.3:.7).add(txt(t,1.1));A(73.6,21.9,1.8).add(txt('5',1.9));A(80.3,21.1,1.8).add(txt('6',1.9));lb(51,-31.5,'MEDIA',1.25);lb(60.2,-31.5,'CANCEL',1.25);
 {const s=A(55.4,-18.2,-.2);s.add(ring(12.5,11.7,.6,blk));const d=G(s);d.add(k.tube(11.5*S,10.5*S,6.2*S,2.8*S,btn));for(let i=0;i<48;i++){const a=i/24*PI,b=box(3.6,.55,.5,blk);b.rotation.z=a;put(d,b,8.8*Math.cos(a),8.8*Math.sin(a),2.7);const c=box(.7,.7,2,blk);c.rotation.z=a;put(d,c,11.15*Math.cos(a),11.15*Math.sin(a),1.1)}S1.push(v=>d.rotation.z=-(v.ds||0)*.26);q('seldial',d,{zoom:5});const c=G(s);c.add(cyl(6.1,1.4,dk));c.add(ring(6.1,4.9,1.7,btn));c.add(cyl(4.15,2.2,btn,{top:3.85}));put(c,txt('SET',1.7),0,0,2.3);q('setb',c)}
 /* access indicator, a leaf-shaped lamp, and the microphone for voice memos */
 {const l=A(66.2,-31.3,.02),lm=new T.MeshBasicMaterial({color:'#3a3d3f',toneMapped:false}),m=plate([[1.3,3.2],[1.6,-2.4],[.2,-1.9],[-1.7,-.6],[-1.7,.6],[-.2,2]].reverse(),.25,dk,.05);m.material=lm;m.userData.ink=1;l.add(m);q('access',l);S1.push(s=>lm.color.set(!s||!s.pw||!s.rec||s.led=='Off'?'#3a3d3f':'#ff2a1c'))}
 {const l=A(44.7,-37.1,.03);l.add(rb(.9,1.6,.08,.45,'#000',0));q('vmic',l,{zoom:4.4})}}
/* buttons left of the viewfinder */
{resolid();const q=(w,y,l=0)=>snap([-w,y,-90],[0,0,1],[0,1,0],l);
 for(const [w,id,s] of [[-39,'b13','RATE'],[-30,'menu','MENU']]){const b=q(w,24.2,-.4);b.add(rnd(b,0,0,0,2.75,s,{h:1.25,red:id=='b13'}));pt(id,b,{zoom:4.6})}
 q(-43.6,25.9,.400).add(txt('13',1.7));{const g=q(-43.5,20.9,.300);line(g,[[-2.3,-.9],[-2.3,.6],[-.5,-.9],[-2.3,-.9]],.22);line(g,[[2.3,-.9],[2.3,.6],[.5,-.9],[2.3,-.9]],.22);line(g,[[-.7,1.2],[.7,1.2],[.7,-.1],[-.7,-.1],[-.7,1.2]],.25)}
 {const g=q(-35,21.5,.300);line(g,[[0,1.3],[0,-.2]],.9);const a=[];for(let i=0;i<=10;i++){const t=PI+i*PI/10;a.push([1.1*Math.cos(t),-.1+1.1*Math.sin(t)])}line(g,a,.22);line(g,[[0,-1.2],[0,-1.8]],.22);line(g,[[-.7,-1.8],[.7,-1.8]],.22)}}

/* ================= top ================= */
{resolid();const dn=(w,u,l=0,up=[0,0,1])=>snap([-w,90,-u],[0,-1,0],up,l),q=(id,g,o)=>pt(id,g,o||{zoom:4.6});
 /* small display panel */
 {const g=dn(36.2,26.7,.02);g.add(rb(24.5,25.5,.5,1.8,blk,.2));put(g,rb(22,23,.15,1.2,k.mat('#040506',{roughness:.1,metalness:.3}),.03),0,0,.5);const m=k.screen(19.6*S,19.6*S,520,(c,w,H,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.R5C_LCD.start()}catch(e){q=window.R5C_LCD.start()}q.shv=s.shv||'180.00°';q.tct=s.tct||'00:00:00.00 P';c.save();c.setTransform(w/130,0,0,H/130,0,0);window.R5C_TOP(c,q);c.restore()});put(g,m,0,.300,.720);q('toplcd',g,{zoom:5})}
 {const g=dn(61.8,35,-.200);g.add(ring(11.7,10.4,.8,blk));const d=G(g);d.add(cyl(10.1,3.5,btn,{seg:80}));for(let i=0;i<72;i++){const a=i/36*PI;for(let j=0;j<3;j++){const b=box(.6,.6,.8,bd2);b.rotation.z=a+j%2*.044;put(d,b,10.15*Math.cos(a+j%2*.044),10.15*Math.sin(a+j%2*.044),.9+j*1)}}put(d,ring(9.5,4.7,.35,k.mat('#2b2d30',{metalness:.75,roughness:.35})),0,0,3.45);S1.push(s=>d.rotation.z=-(s.dt||0)*.2);q('tdial',d,{zoom:5.5});const b=G(g,0,0,3.2);b.add(cyl(4.4,.7,btn));put(b,txt('7',2.3),0,1.3,.8);put(b,txt('MODE',1.25),0,-1.5,.8);q('b7',b)}
 for(const [w,u,n,id] of [[52.5,21.7,8,'b8'],[68,17.6,9,'b9']]){const g=dn(w,u,-.350);g.add(rnd(g,0,0,0,2.7,n,{h:2.3}));q(id,g)}
 {const g=G(U,55.5,-12.6,39);g.rotation.y=.080;put(g,cyl(5.9,3.5,blk,{top:5.3}),0,0,-2.3);g.add(rnd(g,0,0,1,3.3,10,{red:1,h:2.2}));q('b10',g)}
 dn(70.5,22.5,.14).add(txt('LOCK',1.5));
 {const g=dn(57.8,20.2,.14);g.add(ring(.95,.72,.03,k.mat(ink)));line(g,[[-.35,-.9],[-.35,-1.7],[.35,-1.7],[.35,-.9]],.22);for(const a of [0,.8,1.57,2.35,3.14])line(g,[[1.3*Math.cos(a),1.3*Math.sin(a)],[1.85*Math.cos(a),1.85*Math.sin(a)]],.25)}
 /* power switch */
 {const g=dn(-32.3,37,-.300);g.add(cyl(6.4,1.3,blk,{top:6.2}));const w=G(g,0,0,1);w.add(cyl(5.6,1.8,btn,{top:5.2}));put(w,rb(2.9,13,3,1,btn,.5),0,-1.9,.800);put(w,box(.7,3,.1,k.mat(ink)),0,2.7,3.85);S1.push(s=>w.rotation.z=s.psw=='photo'?.430:s.psw=='off'?0:-.430);pt('power',g,{zoom:5});
  const l=(w,u,s,h=1.5)=>dn(w,u,.16).add(txt(s,h));l(-32.4,25.6,'OFF',1.35);l(-35.9,28.6,'PHOTO',1.25);l(-29.1,28.6,'VIDEO',1.25);line(dn(-32.4,28.6,.16),[[0,-1.3],[0,1.3]],.25);for(const w of [-35.3,-29.3])dot(dn(w,30.3,.14),0,0,.35)}
 {const f=dn(-36.5,20.2,.14);f.add(ring(1.05,.82,.03,k.mat(ink)));line(f,[[-2.1,0],[2.1,0]],.26);q('focal',f,{zoom:4.6,n:[0,1,-.4]})}
 {const s=dn(-30,19.3,.03);for(const [x,y] of [[0,1.4],[0,-1.4],[1.35,0],[-1.35,0]])put(s,cyl(.45,.04,'#000',{seg:12}),x,y,0);q('speaker',s,{zoom:4.5})}
 /* strap mounts: a bar in an opening of the edge */
 for(const [x0,x1,xb,sx,u0,u1,id] of [[39.8,49.5,45.9,42.2,17.5,36,'strapl'],[-74.3,-83.5,-80.6,-76.9,17.5,35,'strapr']]){const s=Math.sign(x0),Y=id=='strapl'?33.8:33.7,c=(x0+x1)/2,uc=(u0+u1)/2,g=G(cam,c,Y,-uc),a=s*(s>0?-.27:-.2);g.rotation.z=a;const fr=G(g);fr.rotation.x=-PI/2;put(fr,frame(Math.abs(x1-x0),u1-u0,2.4,1.3,3,blk),0,0,.2);put(fr,rb(Math.abs(x1-x0)-2,u1-u0-2,.3,2.5,dk,.05),0,0,.300);const b=k.mesh(new T.CylinderGeometry(1*S,1*S,(u1-u0-2)*S,14),met);b.rotation.x=PI/2;put(g,b,(xb-c),2,0);scr(fr,sx-c,0,.6,1.8,nik);pt(id,g,{zoom:5.5,n:[s*.5,.9,0]});const o=F(cam,s>0?LX-.3:-83.9,31,-uc,s>0?[0,0,-1]:[0,0,1],[0,1,0]);o.rotation.y+=0;o.add(rb(14.5,4.6,.6,2.2,dk,.1));pt(id,o)}
 /* print and ribs behind the shoe */
 {const n=snap([33.7,90,-64],[0,-1,0],[0,0,1],.500);n.add(txt('EOS R5 C',2.6))}
 for(const x of [-4.5,0,4.5]){const g=G(U,x,-62.3,49.85);g.add(rb(1.7,14.5,.7,.8,dk,.2))}
 /* multi-function shoe in its recess */
 {const w=slab([[-12.5,46],[-12.5,52],[-11.9,53.5],[11.9,53.5],[12.5,52],[12.5,46]].reverse(),null,21.5,47,blk,.5);pt('body',w);const bk=loft([[47,12.3,53.3],[50.5,11.5,51],[53.8,9,50.3]].map(([u,w,y])=>[[-w,45],[-w,y],[w,y],[w,45]].map(([x,v])=>[x,v,-u])),blk,{crease:28});cam.add(bk);pt('body',bk);
  const sh=G(U,0,-34.5,53.5),mm=new T.Group,mt=k.mat('#c2c6c8',{metalness:.85,roughness:.34});put(mm,rb(21.6,25.5,.3,.6,k.mat('#26282b'),.05),0,0,0);put(mm,box(20.4,4,1.5,mt),0,10.5,.6);for(const s of [1,-1]){put(mm,box(1.3,24,1.9,mt),s*9.9,0,.8);put(mm,box(3.3,22,.6,mt),s*8.6,-1,1.5)}put(mm,rb(11.5,13,.7,.8,dk,.1),0,-3.5,.200);put(mm,cyl(1.1,.4,nik),0,6.5,.3);put(mm,cyl(1.5,.5,nik),0,0,.9);for(const x of [-1.7,1.7])for(const y of [-3.3,-6.2])put(mm,cyl(.75,.4,nik),x,y,.9);sh.add(mm);pt('mfshoe',mm,{zoom:5.5});k.extra('shoe',mm);
  const cv=new T.Group;put(cv,plate([[-10.3,11],[10.3,11],[10.3,-12.5],[-10.3,-12.5]].reverse(),1.8,k.mat('#17181a',{roughness:.7}),.4),0,0,.2);put(cv,plate([[-6.2,4.2],[6.2,4.2],[6.2,-5],[7.3,-12.2],[-7.3,-12.2],[-6.2,-5]].reverse(),.3,blk,.1),0,0,2);{const h=G(cv,0,-12.3,.2);h.rotation.x=.620;put(h,plate([[-10.3,0],[10.3,0],[10.3,-4],[8.2,-7.5],[-8.2,-7.5],[-10.3,-4]].reverse(),1.8,k.mat('#17181a',{roughness:.7}),.4),0,0,0)}for(const y of [-1.8,0,1.8])put(cv,box(7.4,.8,.5,btn),0,-3.7+y,2.3);sh.add(cv);pt('shoecover',cv,{zoom:5.5});k.extra('shoe',cv,true)}}

/* ================= side with the terminals ================= */
{const P=G(L,0,0,LX),cvm=k.mat('#151618',{roughness:.78});
 const cov=(id,o,f,at0)=>{const g=new T.Group;put(g,plate(o.slice().reverse(),.6,cvm,.25),0,0,0);if(f)f(g);P.add(g);[].concat(id).forEach(i=>pt(i,g,{zoom:5.5,at:[at0[0]*S,at0[1]*S,0]}));k.extra('open',g,true)},
  hp=(g,x,y,z,q=1)=>{const h=G(g,x,y,z),a=[];for(let i=0;i<=14;i++){const t=PI*i/14;a.push([1.7*q*Math.cos(t),2*q*Math.sin(t)])}line(h,a,.32*q);for(const s of [1,-1])put(h,rb(1*q,1.9*q,.03,.3*q,k.mat(ink),0),s*1.6*q,-.8*q,0)},
  us=(g,x,y,z)=>{const h=G(g,x,y,z);line(h,[[-3.7,0],[2.8,0]],.35);const t=new T.Mesh(new T.CircleGeometry(.9*S,3),flat(ink));t.userData.ink=1;put(h,t,3.5,0,.06);dot(h,-3.8,0,.85);line(h,[[-2,0],[-.8,1.5],[.6,1.5]],.3);dot(h,.9,1.5,.55);line(h,[[-.6,0],[.4,-1.5],[1.5,-1.5]],.3);put(h,box(1,1,.02,k.mat(ink)),1.8,-1.5,.05)},
  bolt=(g,x,y,z,q=1)=>{const h=G(g,x,y,z);put(h,plate([[-.1,2.7],[.9,2.7],[.35,.75],[1.5,.75],[.9,-1],[1.6,-1],[-.2,-2.9],[-.7,-1],[.100,-1],[.35,-.3],[-1,-.3]].map(([a,b])=>[a*q,b*q]).reverse(),.02,k.mat(ink),0),0,0,0)};
 cov(['mic35','phones'],[[9.6,19],[11,21.5],[13.5,22.3],[23.6,22.3],[23.9,-3.8],[21.5,-5],[21.5,-18.7],[9.6,-18.7],[9.6,-11.2],[11,-8.5],[13.7,-3.5],[14.1,0],[13.3,3.7],[11,7.3],[9.6,10.5]],g=>{put(g,txt('MIC',2.1),16.7,11.4,.75);hp(g,16.5,-11.3,.75)},[17,2]);
 cov('pc',[[9.6,-19.5],[21.4,-19.5],[21.4,-34.5],[15,-34.7],[11.6,-33.2],[9.4,-29.5],[9.3,-26.5],[9.7,-24]],g=>bolt(g,15.2,-26.7,.75),[15.5,-27]);
 cov(['usb','hdmi'],[[25.5,16],[25.3,21.7],[28.5,22.8],[38.5,22.8],[40,21.2],[39.4,16],[39.4,-18.8],[25.3,-18.8]],g=>{us(g,32.9,7.9,.75);put(g,txt('HDMI',1.9),32.4,-6.3,.75);line(g,[[25.5,16.3],[39.3,16.3]],.3,.75,'#050506')},[32.5,1]);
 {const f=plate([[25.4,-22.6],[39,-22.6],[39,-30],[38,-33.5],[35.5,-35.8],[25,-35.8]].reverse(),.3,leather,.05);uvs(f,(x,y)=>[x,y],30);P.add(f);pt('body',f)}
 /* what lies behind the covers, from the part picture on p. 13 */
 const bp=new T.Group;put(bp,plate([[9.2,20],[12,22.8],[24,22.8],[25,23],[39.7,23],[39.7,-19.3],[24.3,-19.3],[24.3,-34],[21.8,-35.2],[13.5,-35.2],[8.9,-30],[8.9,-13]].reverse(),.2,pn,.05),0,0,0);P.add(bp);pt('body',bp);k.extra('open',bp);put(bp,cyl(1.3,.1,'#000'),30.7,18.4,.2);for(const [u,y] of [[22.3,19],[15.3,6.2]])scr(bp,u,y,.2,1.2,nik);
 const o=(id,x,y,f,z=4.8)=>{const g=G(P,x,y,.18);f(g);pt(id,g,{zoom:z});k.extra('open',g)},jack=(g,R0,r,m)=>{g.add(ring(R0,r,.8,m));g.add(ring(r+.500,r,.900,gold));g.add(cyl(r,.2,'#000'))},jm=k.mat('#1c1d20');
 o('mic35',15.2,11.9,g=>{jack(g,3.6,1.75,jm);const t=txt('MIC',1.7);t.rotation.z=PI/2;put(g,t,5.7,-5.6,.12)});
 o('phones',15.2,-13.3,g=>{jack(g,3.6,1.75,jm);hp(g,1.5,6.3,.12,.8)});
 o('pc',14.5,-28.5,g=>{g.add(ring(4.7,3.9,.6,jm));g.add(ring(3.4,2.6,.9,nik));g.add(cyl(2.6,.2,'#000'));g.add(cyl(.7,.8,nik));bolt(g,3.8,7,.12,.6)});
 o('usb',33.5,6.6,g=>{const r=G(g);r.rotation.z=PI/2;r.add(rb(10.5,4.6,.4,2.2,k.mat('#26282b'),.1));put(r,frame(9,3.2,.5,.35,1.55,nik),0,0,.3);put(r,rb(8.3,2.5,.1,1.2,'#000',0),0,0,.3);put(r,rb(6.5,.7,.5,.3,dk,0),0,0,.4);const h=G(g,-4.2,0,0);h.rotation.z=PI/2;h.scale.setScalar(.6);us(h,0,0,.12)});
 o('hdmi',33.5,-8.3,g=>{const q=[[-1.45,3.2],[.6,3.2],[1.45,2.3],[1.45,-2.3],[.6,-3.2],[-1.45,-3.2]].reverse();g.add(plate(q.map(([x,y])=>[x*1.35,y*1.18]),.5,nik,.1));put(g,plate(q,.1,'#000',0),0,0,.52);put(g,box(.6,4.5,.3,dk),-.2,0,.6);const t=txt('HDMI OUT',1.5);t.rotation.z=PI/2;put(g,t,-4,0,.12)});
 /* TIME CODE in the upper corner */
 {const q=[[41.3,31],[45,35],[54.3,35],[57.2,32.3],[57.2,23.5],[54.5,20.7],[46,20.7],[41.3,27]].flatMap((a,i,l)=>{const p=l[(i+7)%8],n=l[(i+1)%8],m=(c,t)=>[a[0]+(c[0]-a[0])*t/Math.hypot(c[0]-a[0],c[1]-a[1]),a[1]+(c[1]-a[1])*t/Math.hypot(c[0]-a[0],c[1]-a[1])];return [m(p,1.3),[(m(p,.5)[0]+m(n,.5)[0])/2,(m(p,.5)[1]+m(n,.5)[1])/2],m(n,1.3)]}),q2=q.map(([a,b])=>[49.6+(a-49.6)*.84,28+(b-28)*.84]),T0=G(P,0,0,.2);
  const c=new T.Group;put(c,plate(q.slice().reverse(),1.7,blk,.5),0,0,-.3);put(c,plate(q2.slice().reverse(),1.1,cvm,.4),0,0,1.4);put(c,txt('TIME\nCODE',1.75),49.3,28,2.95);T0.add(c);pt('timecode',c,{zoom:5.5,at:[49.5*S,28*S,0]});k.extra('open',c,true);
  const t=new T.Group;put(t,plate(q.slice().reverse(),.500,blk,.2),0,0,-.200);{const g=G(t,48.3,28,.300);g.add(ring(4.3,3.5,.5,nik));g.add(k.tube(3.3*S,3.3*S,2.5*S,2*S,met));g.add(cyl(2.5,.2,k.mat('#d8d6cf')));g.add(cyl(1.1,1.2,k.mat('#d8d6cf')));put(g,cyl(.45,.2,gold),0,0,1.2)}T0.add(t);pt('timecode',t,{zoom:4.8,at:[48.3*S,28*S,0]});k.extra('open',t)}
 /* exhaust on the slanted side */
 {const g=F(cam,53,-8.8,-50.7,[.2,0,-1],[0,1,0]);put(g,rb(11.7,58.6,.5,3,'#000',.05),0,0,-.200);for(let i=0;i<13;i++){const b=rb(10.6,2.3,.8,.3,blk,.2);put(g,b,0,25.7-i*4.45,.15)}put(g,frame(12.6,59.5,.7,.8,3.2,blk),0,0,-.05);pt('exhaust',g,{zoom:7});const t=txt('EXHAUST VENT',1.7);t.rotation.z=PI/2;put(L,t,59.3,-8.8,53.72);for(const y of [12.3,-30])scr(L,60.4,y,53.65,2,nik)}
 /* smooth end of the column: groove above the hinge */
}
/* ================= grip side ================= */
{const dm=k.mat('#121315',{roughness:.6}),cd=new T.Group;cam.add(cd);cd.add(lid([-32.3,-31.9,-28,-20,-10,0,8,13.6,14],16,75.5,.150,1,dm));{const h=G(cd);h.rotation.y=-PI/2;const f=G(h,0,-9,87.2);put(f,rb(19.5,23.5,.25,2.5,dk,.05),-25.8,0,-.05);put(f,rb(8.3,22,1.3,.8,dm,.3),-20.3,0,-.3);put(f,rb(8.5,22,.9,2.2,dm,.3),-30.5,0,-.2);for(const [u,y] of [[30.6,6],[30.6,3],[30.6,0],[30.6,-3],[30.6,-6],[33.1,4.5],[33.1,1.5],[33.1,-1.5],[33.1,-4.5]])put(f,cyl(.65,.5,dm),-u,y,.7);const t=txt('CARD OPEN',1.7,{color:gry});t.rotation.z=-PI/2;put(f,t,-39,-1.8,.08);const a=new T.Mesh(new T.CircleGeometry(1.3*S,3),flat(gry));a.userData.ink=1;a.rotation.z=PI;put(f,a,-39,8.5,.08)}pt('carddoor',cd,{zoom:6.5,at:[-87.5*S,-9*S,-33*S],n:[-1,.1,0]});k.extra('cards',cd,true);
 const op=new T.Group;R.add(op);put(op,rb(33,46,.3,1,pn,.05),-34,-9,87.35);for(const [u,n,id,w,h] of [[42.5,1,'slot1',5.2,40],[35.5,2,'slot2',3.2,26]]){const g=G(op,-u,-8.5,87.65);g.add(rb(w,h,.7,.6,k.mat('#1d1e21'),.15));put(g,rb(w-1.7,h-2,.12,.4,'#000',0),0,0,.700);pt(id,g,{zoom:5});k.extra('cards',g.parent)}const ej=rb(3.2,5.5,1.6,.5,k.mat('#8b9092',{roughness:.5}),.2);put(op,ej,-47.3,-27,87.65);pt('eject',ej,{zoom:4.8});
 const dr=G(op,-15,-9,87.7);dr.rotation.y=-1.75;const dp=G(dr,-17.5,0,-1.5);dp.add(rb(35,46,3,1.5,dm,.5));for(const x of [-10,2,12])put(dp,box(1,40,.6,blk),x,0,3);for(const y of [-15,15])put(dp,box(30,1,.6,blk),0,y,3);pt('carddoor',dr);k.extra('cards',op)}

/* ================= underside ================= */
{const Z=44.3,rec=k.mat('#050506',{roughness:.8});for(const [u,a,b] of [[12.6,-11.5,11.5],[15,-10,-4.5],[15,4.5,10],[17.5,-12,-5.5],[17.5,5.5,12],[20,-13,-5],[20,5,13],[22.5,-13,-3],[22.5,3,13],[25,-13,13],[27.5,-13,13],[29.9,-13,13],[32.4,-13,13]])put(B,rb(b-a,1.2,.12,.55,rec,0),(a+b)/2,-u,Z);
 {const g=G(B,0,-18.2,Z);g.add(ring(4.2,3.175,.4,nik));g.add(cyl(3.175,.15,'#000'));pt('tripod',g,{zoom:5})}{const g=G(B,36.3,-21,Z);g.add(ring(2.2,1.7,.15,bd2));g.add(cyl(1.7,.1,'#000'));pt('antirot',g,{zoom:5})}
 {const l=put(B,rb(18.5,16.3,.15,1.8,k.mat('#0c0d0e',{roughness:.75}),.03),-24.7,-25,Z);pt('serial',l,{zoom:5.5})}put(B,rb(46,14,.15,1.5,k.mat('#0c0d0e',{roughness:.75}),.03),7,-51,Z-.1);
 for(const [x,u] of [[-36.3,15],[-12.8,15],[12.8,15],[35.5,16.5],[-27.3,37],[0,37],[36,37]])scr(B,x,-u,Z,1.7,bd2);for(const [x,u] of [[-40.7,18.7],[-55.5,12.5],[41,16.5],[41,35],[-36,63],[45,63]]){const g=G(B,x,-u,Z);g.add(cyl(1.6,.5,rub,{top:1.3}))}
 /* battery cover on the foot of the grip */
 const q=round([[14.7,43.5],[34.7,43.5],[34.7,56],[36,57],[37.9,58],[38,74.5],[35.5,79],[31,82],[24,83.5],[1,83.5],[-7,81],[-12.5,76.5],[-15.5,70],[-16.2,64],[-14,61],[-10,59.5],[0,58.7],[14.7,57.7]].flatMap((a,i,l)=>{const b=l[(i+1)%l.length];return Math.hypot(b[0]-a[0],b[1]-a[1])>8?[a,[a[0]*.9+b[0]*.1,a[1]*.9+b[1]*.1],[a[0]*.1+b[0]*.9,a[1]*.1+b[1]*.9]]:[a]}),1).map(([u,w])=>[-w,-u]),area=o=>o.reduce((s,a,i)=>{const b=o[(i+1)%o.length];return s+a[0]*b[1]-b[0]*a[1]},0);if(area(q)<0)q.reverse();
 const door=()=>{const g=new T.Group;g.add(plate(q,.8,k.mat('#0d0e0f',{roughness:.6}),.25));const l=new T.Group;put(l,rb(8,13,.12,1.5,rec,0),-75.5,-9,.8);put(l,rb(2.8,11,.9,1.3,btn,.3),-75.2,-9,.100);g.add(l);const t=txt('BATT.OPEN',1.9,{color:gry});t.rotation.z=PI/2;put(g,t,-68.5,-9,.9);const a=new T.Mesh(new T.CircleGeometry(1.2*S,3),flat(gry));a.userData.ink=1;put(g,a,-65.5,-9,.9);put(g,box(1.2,19.5,.1,rec),-47,-24.7,.8);return [g,l]};
 const [c,l]=door();put(B,c,0,0,Z-.350);pt('battdoor',c,{zoom:7,at:[-68*S,-10*S,0]});pt('battlock',l,{zoom:5,at:[-75*S,-9*S,0]});k.extra('batt',c,true);
 const o=new T.Group;B.add(o);put(o,plate(q,.15,pn,0),0,0,Z);const [c2]=door(),h=G(o,-44.5,0,Z);h.rotation.y=2.05;put(h,c2,44.5,0,-.8);pt('battdoor',c2);
 const bt=G(o,-70,-10,Z);bt.add(rb(23.5,41,.3,1.5,'#000',0));put(bt,rb(21,38.4,.9,1.8,k.mat('#1b1c1f',{roughness:.55}),.3),0,0,.1);for(let i=0;i<5;i++)put(bt,box(1.6,2.2,.12,gold),-5.5,-9.5+i*3.2,1);const lk=rb(2.5,7,1.6,.6,k.mat('#8b9092'),.2);put(bt,lk,12.9,4,.1);pt('battery',bt,{zoom:6});k.extra('batt',o)}

/* ================= supplied body cap and remote cover ================= */
{const bc=G(cam),m=k.mat('#141517',{roughness:.62});lathe(bc,[[0,34.2],[-6.5,34.3],[-7.6,33.3],[-8,30],[-7.2,28.5],[-7,0]],m);for(let i=0;i<120;i++){const a=i/60*PI;if(Math.abs(Math.sin(a))<.12)continue;const b=box(.9,.6,6,m);b.rotation.z=a;put(bc,b,34.4*Math.cos(a),34.4*Math.sin(a),3.5)}put(bc,rb(1.3,3.2,.2,.6,red,0),0,31.3,8);pt('bodycap',bc,{zoom:8,n:[.2,.15,1],at:[0,0,8*S]});k.extra('cap',bc)}

/* follow the practice screen */
k.screens.push(s=>S1.forEach(f=>f(s||{})));S1.forEach(f=>f({}));
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={intake:[-.95,.05,-.31],vmic:[-.67,.1,-.74],dchole:[.74,-.5,.67]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
