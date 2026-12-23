/* Canon XF605: 3D model. All sizes are in mm, measured from the dimension drawings in the instruction manual (p. 244-245). Labels, colours and covers follow the maker's product photos and the part pictures on p. 11-18.
   Scale: 1 unit = 33 mm (S = 0.03 units per mm). u = distance behind the front of the lens, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the buttons is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XF605_BUILD=k=>{
const T=k.T,S=.03,PI=Math.PI;
const blk=k.mat('#0e0f11',{roughness:.62,metalness:.08}),bd2=k.mat('#0a0b0c',{roughness:.7}),dk=k.mat('#040405',{roughness:.8}),pn=k.mat('#060607',{roughness:.5}),btn=k.mat('#0c0d0f',{roughness:.5}),rub=k.mat('#08090a',{roughness:.85}),
 met=k.mat('#a9aeb0',{metalness:.85,roughness:.38}),nik=k.mat('#8f9597',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),red=k.mat('#d8130f',{roughness:.35}),ink='#dfe3e2',gry='#8b9092',emb='#3b3f42';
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
const cam=G(k.scene,0,-38,118),P3=(u,y,w)=>[-w,y,-u];
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* side with the buttons: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* grip side: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 U=F(cam,0,0,0,[-1,0,0],[0,0,1]),        /* top, read from behind: local x = w, y = -u, z = height */
 B=F(cam,0,0,0,[1,0,0],[0,0,1]);         /* underside: local x = x, y = -u, z = -height */
const pt=(id,o,x)=>k.part(id,o,x);
/* ================= lens barrel ================= */
{const bar=lathe(cam,[[0,38],[0,41],[4.5,41],[4.5,46.6],[5.2,47.2],[15,47.2],[15.2,46.8],[17,46.8],[17,48],[31.5,48],[31.5,47.9],[42.6,47.9],[43,47],[55,47],[55.2,47.8],[60,47.8],[60.2,47.2],[65,47.2],[65,46.6],[72,46.6],[72,47.3],[76,47.3]],bd2);pt('lens',bar,{zoom:9,n:[.5,.3,1],at:[30*S,30*S,0]});
 const rd=lathe(cam,[[15.1,46.8],[15.1,47.7],[16.9,47.7],[16.9,46.8]],k.mat('#d5150f',{roughness:.4}));pt('lens',rd);
 /* ribs on the rings: [from, to, inner radius, outer radius, number, share that is raised] */
 const ribs=(u0,u1,r0,r1,n,f,off,m)=>{const g=new T.BufferGeometry,v=[];for(let i=0;i<n;i++){const a0=(i+off)/n*2*PI,a1=a0+f/n*2*PI,e=.12/r1*2,q=(r,a,u)=>[r*Math.cos(a),r*Math.sin(a),-u],c=[q(r0,a0-e*2,u0-.4),q(r0,a1+e*2,u0-.4),q(r0,a1+e*2,u1+.4),q(r0,a0-e*2,u1+.4),q(r1,a0,u0),q(r1,a1,u0),q(r1,a1,u1),q(r1,a0,u1)];for(const t of [[4,5,6],[4,6,7],[0,1,5],[0,5,4],[2,3,7],[2,7,6],[1,2,6],[1,6,5],[3,0,4],[3,4,7]])for(const j of [t[0],t[2],t[1]])v.push(...c[j].map(z=>z*S))}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 const fr=G(cam),zr=G(cam),ir=G(cam),rg=k.mat('#1d1e21',{roughness:.55});
 for(const [a,b,o] of [[17.7,24.1,0],[24.7,31,.5]])fr.add(ribs(a,b,47.9,50.3,24,.84,o,rg));lathe(fr,[[17.1,47],[17.1,49.2],[17.6,49.4],[17.6,47]],rg);lathe(fr,[[31.1,47],[31.1,49.3],[31.5,49.3],[31.5,47]],rg);
 zr.add(ribs(44.6,53.4,47,48.8,48,.8,0,rg));lathe(zr,[[43,47],[43.2,48.6],[44.2,48.8],[44.2,47]],rg);lathe(zr,[[53.8,47],[53.8,48.8],[54.8,48.6],[55,47]],rg);
 ir.add(ribs(65.4,71.6,46.7,48.5,150,.62,0,rg));
 pt('fring',fr,{zoom:7.5,n:[1,.25,.35],at:[48*S,6*S,-24*S]});pt('zring',zr,{zoom:7.5,n:[1,.25,.35],at:[48*S,6*S,-49*S]});pt('iring',ir,{zoom:7.5,n:[1,.25,.35],at:[48*S,6*S,-68*S]});
 /* print on the barrel. An angle of 0 is the side with the buttons, 90 is the top. */
 const on=(p,s,u,r,a,h,o)=>{const g=F(p,r*Math.cos(a),r*Math.sin(a),-u,[-Math.sin(a),Math.cos(a),0],[0,0,1]);g.add(txt(s,h,o))},arc=(p,s,u,r,a,h,o)=>{const st=h*.62/r;[...s].forEach((c,i)=>c!=' '&&on(p,c,u,r,(a*PI/180)+(i-(s.length-1)/2)*st,h,o))};
 for(const [s,a] of [['8.3',20.5],['15',38],['30',63],['50',84],['70',96],['124.5',111]])arc(zr,s,57.6,47.95,a,2.8);
 {const g=F(cam,47.35*Math.cos(20.5*PI/180),47.35*Math.sin(20.5*PI/180),-62.6,[0,0,-1],[-Math.sin(20.5*PI/180),Math.cos(20.5*PI/180),0]);line(g,[[-1.8,0],[1.8,0]],.5)}
 arc(cam,'4K VIDEO LENS 15x IS 8.3-124.5mm 1:2.8-4.5 Ø58',10,47.35,83,2.3);
 for(const a of [20.5,-30])  {const q=a*PI/180,g=F(cam,47.2*Math.cos(q),47.2*Math.sin(q),-12,[0,0,-1],[-Math.sin(q),Math.cos(q),0]);scr(g,0,0,0,1.7,bd2)}
 k.screens.push(s=>{zr.rotation.z=-(s.zoom||0)*70*PI/180});
 /* glass */
 lathe(cam,[[0,38],[2,36.5],[2,30],[5,29.5],[5,27],[9,26.5],[9,23.6],[14,23.6]],k.mat('#0b0c0e',{roughness:.45}));for(const r of [35.2,33.8,32.4,31])lathe(cam,[[1.9,r],[1.5,r-.3],[1.9,r-.7]],dk);
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,opacity:op}));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(23.6,.3,'#020304'),0,0,-16);for(const [r,c,h,u,o] of [[11,'#6b3f7a',2.4,15,.55],[16,'#8a4a52',3.5,14.5,.32],[23.4,'#3d4c78',6,14,.34]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]})}

/* ================= body ================= */
/* one section across the body at distance u: bottom, button side, sloping shoulder, top, grip side */
const bXL=[[74,49.6],[82,49.6],[90,48],[97,42.5],[101,41.3],[172,41.3],[174.5,43.5],[178,49.5],[218,49.5],[228,33]],bYL=[[74,0],[82,8],[97,27],[101,28],[228,27]],bXT=[[74,0],[82,4],[97,18],[104,30],[228,32]],bYT=[[74,50],[97,50],[100,48.5],[104,45],[110,42],[116,41],[228,41]],bB=[[74,1],[90,.9],[104,.25],[168,.2],[174,0],[228,0]];
const bsec=(u,xr=-36,yb=-56.5)=>{const xl=at(bXL,u),yl=at(bYL,u),xt=at(bXT,u),yt=at(bYT,u),b=at(bB,u),low=Math.min(xl,u<82?xl:41.3),p=[];const fr=u<90,xb=at([[74,36],[82,38],[90,41]],u);
 if(u<80)p.push([xr,-34],[-8,-48.2],[13,-47.5],[33,-36.5],[(low+xl)/2,-33.5],[xl,-30.5],[xl,-12]);else{const y0=Math.max(yb,at([[80,-45],[82,-48.5],[85,-53],[88,-56.5]],u));p.push([xr,y0],[Math.min(xb,low)-1.5,y0],[Math.min(xb,low),y0+1.5],[Math.min(fr?xb+2:41.3,low),-36.5],[(low+xl)/2,-33.5],[xl,-30.5],[xl,-12])}
 for(let i=0;i<=10;i++){const t=i/10,a=t*PI/2,cx=xt+(xl-xt)*Math.cos(a),cy=yl+(yt-yl)*Math.sin(a),lx=xl+(xt-xl)*t,ly=yl+(yt-yl)*t;p.push([lx+(cx-lx)*b,ly+(cy-ly)*b])}
 const rt=fr?[[xr*.55,yt*.9],[xr*.85,yt*.72],[xr,yt*.5]]:[[xr+8,yt],[xr+2,yt-1.5],[xr,yt-4]];p.push(...rt);return p.map(([x,y])=>[x,y,-u])};
{const main=loft([74,78,79.9,80,82,85,88,90,94,97,99,101,104,110,116,140,170,172,173.2,174.5,176,178,190,213].map(u=>bsec(u)),blk,{crease:26});cam.add(main);pt('body',main,{zoom:12,n:[1,.35,.35],at:[30*S,0,-90*S]});
 /* card part, left of the battery */
 const xi=21,card=loft([213,218,221,224,228].map(u=>bsec(u,xi)),blk,{crease:30});cam.add(card);pt('body',card);
 const sl=loft([213,230,232].map(u=>[[-24.5,-56.5],[40.5-(u>228?8:0),-56.5],[40.5-(u>228?8:0),-49.5],[-24.5,-49.5]].map(([x,y])=>[x,y,-u])),blk);cam.add(sl);pt('body',sl);
 const up=loft([213,225,228].map(u=>[[-24.5,28.4],[21.5,28.4],[21.5,41],[-24.5,41]].map(([x,y])=>[x,y,-u])),blk);cam.add(up);pt('body',up)}
/* right wall, and the block that slopes out to the terminals */
{const o=[[172,28],[227,73],[232.2,68.7],[243.2,50.2],[239.6,50],[239.6,24.6],[213,24.6],[172,24.6]],ty=u=>u<208?44.5+(u-172)*.219:52.4,rg=(f,e=0)=>o.map(([u,w])=>[-w*(1-e),f(u),-u*(1-e*.2)]);const b=loft([rg(()=>-56.5),rg(()=>-40),rg(()=>20),rg(u=>ty(u)-1.4),rg(ty,.015)],blk,{crease:22});cam.add(b);pt('body',b);
 const t=[[100,52.4],[200,52.4],[205,60],[234,60.4],[240,53],[240,40],[100,40]];
 /* raised base of the strap mount */
 const s=loft([[24,1],[40,1],[52,.98]].map(([w])=>[[204-0*(w-24),52],[207,59.6],[233,60.4],[238,52]].map(([u,y])=>[-(w+(u-204)*.12),y,-u])),blk,{crease:30});cam.add(s);pt('body',s);
 const m=new T.Group,sh=k.shape([[-13,0],[-11,16],[-8,17.6],[8,10.5],[12.5,7.2],[13.5,0]].map(p=>p.map(v=>v*S))),h=new T.Path;[[-7.6,8.2],[-8.2,10.8],[-7,12],[7.6,5.6],[8,3.2],[6.4,2.2]].forEach(([a,b],i)=>i?h.lineTo(a*S,b*S):h.moveTo(a*S,b*S));h.closePath();sh.holes.push(h);
 const e=k.ext(sh,4.5*S,blk,.5*S);m.add(e);const q=F(cam,-33,60,-219,[0,0,-1],[0,1,0]);q.add(m);pt('strap',m,{zoom:6,n:[.5,0,-1],az:0,el:.4})}
/* foot of the rear post and the hollow under the handle */
{const f=loft([[108,41,40,14],[140,43.5,40,17],[170,47,40,20],[186,51,40,22],[194,55,40,23],[200,59.5,40,23.5],[226,59.5,38,24],[229,48,38,24]].map(([u,t,b,w])=>[[-w,b],[w,b],[w,t-5],[w-2,t-1.5],[w-5,t],[5-w,t],[2-w,t-1.5],[-w,t-5]].map(([x,y])=>[x,y,-u])),blk,{crease:26});cam.add(f);pt('handle',f)}

/* ================= grip ================= */
{/* rows: distance u, top, ridge, outer width, bottom */
 const rows=[[52,-4,-9,70,-46],[53.5,0,-6,74.5,-50],[57,6,-1,77,-53],[62,11,1,78,-54],[75,15.5,5,78.6,-53],[90,20.5,9.5,79,-52],[96,26,12,79.3,-51],[102,32,14,79.5,-50],[112,35.5,16.5,79.8,-49],[125,39.5,20,80,-48],[138,43.5,23.5,80.4,-46],[146,46.5,26,80.8,-44]];
 const sk=y=>y>20?-(y-20)*.17:y<-4?-(-4-y)*.2:0,sec=(u,t,r,w,b)=>[[32,b],[w-12,b],[w-3.5,b+4],[w,b+12],[w,-14],[w,-5],[w,r-3],[w-.8,r],[w-3,r+(t-r)*.28],[w-5,r+(t-r)*.62],[w-8,t-1.4],[w-11,t],[50,t],[44,t-.6],[36,t-7],[32,t-14]].map(([a,y])=>[-a,y,-u]);
 const rs=rows.map(q=>sec(...q));
 /* hump behind the hand: silhouette from the front view */
 const hump=[[150,47.8,.12,-43],[154,49,.45,-41],[157,50,.8,-39],[161,50.8,1,-36],[168,51.3,1,-32],[172,51.5,.98,-29],[174.5,50.8,.95,-27],[176,49.5,.9,-26]];
 for(const [u,t,f,b] of hump){const n=sec(u,t,27,81,b),h=[[32,b],[69,b],[78.5,b+3],[86,-20],[93,-8],[98.5,1],[99.5,8],[99,17],[92,23],[84,29.5],[78,36],[75,t-2],[50,t],[44,t-.6],[36,t-7],[32,t-14]];rs.push(n.map(([x,y],i)=>{const X=-x+(h[i][0]+x)*f,Y=y+(h[i][1]-y)*f;return [-X,Y,-(u+sk(Y)*Math.min(1,(u-148)/22)+(u>170?2.5*Math.max(0,1-Math.abs(Y-8)/40):0))]}))}
 {const last=rs.at(-1),C=[-66,8],pu=y=>177.4-Math.max(0,y-20)*.16-Math.max(0,-10-y)*.2;for(const [f,q] of [[.93,.7],[.84,1],[.4,1]])rs.push(last.map(([x,y,z])=>{const Y=C[1]+(y-C[1])*f;return [C[0]+(x-C[0])*f,Y,z+(-pu(Y)-z)*q]}))}
 const nb=rows.length-1,g=loft([...rs.slice(0,nb),...fine(rs.slice(nb,-3),4),...rs.slice(-3)],blk,{crease:34});cam.add(g);pt('grip',g,{zoom:10,n:[-1,.3,.2],at:[-80*S,-5*S,-100*S]});
 /* wall between grip and body */
 /* ribbed rubber under the hand */
 const rbp=new T.Group;for(let i=0;i<13;i++){const y=-19-i*2.35,x0=i<3?94+(3-i)*2.5:88.5,x1=i<3?139.5-(3-i)*3:139.8;const b=box(x1-x0,1.5,1.3,rub);b.rotation.z=.09;put(rbp,b,-(x0+x1)/2,y+(2-i*.0),79.6+(i>9?-(i-9)*1.6:0))}R.add(rbp);pt('grip',rbp)}
/* ================= side with the buttons. Places from the straight-on photo: 9.41 px per mm ================= */
const lx=p=>88.5+(p-115)/9.41,ly=p=>8-(p-394)/9.41,XP=41.35;
const Lt=(s,px,py,h=1.9,o={},x=XP)=>put(L,txt(s,h,o),lx(px),ly(py),x+.12),Ln=(q,w=.25,x=XP,c)=>line(L,q.map(([a,b])=>[lx(a),ly(b)]),w,x+.1,c),Ld=(px,py,r=.42,x=XP,c)=>dot(L,lx(px),ly(py),r,x+.1,c);
/* how far the housing reaches to the button side at (u, y), and a label that lies on it */
const sx=(u,y)=>{const r=bsec(u);let m=0;r.forEach((a,i)=>{const b=r[(i+1)%r.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])m=Math.max(m,a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))});return m},
 onb=(o,u,y,d=.3)=>{const g=F(cam,sx(u,y),y,-u,[sx(u+3,y)-sx(u-3,y),0,-6],[sx(u,y+1.5)-sx(u,y-1.5),3,0]);put(g,o,0,0,d);return g};
const S1=[];/* things that follow the practice screen */
/* knob that slides: list of places, chosen by f(state) */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
{/* raised frame around the panels */
 const fr=[[95,29.5],[97.5,33.5],[101,34.8],[165,34.8],[171,32],[174,27],[174,-28],[171.5,-32.5],[168,-34],[101,-34],[97.5,-32.8],[95.2,-29.5],[94.6,-17]];
 const f=plate(fr.slice().reverse(),1.3,blk,.5);put(L,f,0,0,40.4);pt('body',f);
 const e=plate([[99,27],[101,31],[104,32.6],[142,32.6],[145.5,31],[147.2,27],[147.2,-25.5],[145.5,-29.5],[142,-31],[104,-31],[101,-29.5],[99,-25.5]].reverse(),.4,pn,.1);put(L,e,0,0,41.45);pt('body',e);
 for(const u of [120.6,133.8])put(L,box(.35,63,.25,u<130?nik:dk),u,.8,41.8)}
const X2=41.85;
/* column 1: AF/MF button and three slide switches */
{const g=G(L,108.9,22.3,X2);g.add(frame(16.6,8.8,.6,.8,3.4,blk));const b=G(g,0,0,0);b.add(rb(11,6,1.6,.9,btn,.35));for(const x of [-2.7,0,2.7])dot(b,x,0,.5,1.66,'#4a4e51');pt('pushaf',g,{zoom:5.5});Lt('PUSH AF/MF',306,208,1.9,{},X2);
 const sw=(id,py,a,b,t1,f)=>{const g=G(L,108.9,ly(py),X2);g.add(frame(16.6,8.8,.6,.8,3.4,blk));put(g,rb(14.4,6.6,.2,2.6,dk,0),0,0,0);const n=G(g,0,0,0);n.add(rb(8.6,6.2,1.1,.8,btn,.2));for(const x of [-1.7,0,1.7])put(n,box(.55,6,1.2,btn),x,0,.7);for(const x of [-.85,.85])put(n,box(.25,6,.1,dk),x,0,1.1);slide(id,g,n,[[-2.4,0],[2.4,0]],f,{zoom:5.5});Lt(t1,306,py-81,1.9,{},X2)};
 sw('focussw',403,'M','A','FOCUS',s=>+(s.af!==false));Lt('M',277,350,1.9,{},X2);Lt('A',330,350,1.9,{},X2);Ld(296,354,.42,X2);Ld(313,354,.42,X2);
 sw('irissw',544,'M','A','IRIS',s=>+!!s.irisA);Lt('M',277,491,1.9,{},X2);Lt('A',330,491,1.9,{},X2);Ld(296,495,.42,X2);Ld(313,495,.42,X2);
 sw('zoomsw',685,'','','ZOOM',s=>+!!s.zr);Lt('RING',265,631,1.8,{},X2);Lt('ROCKER',359,631,1.8,{},X2);Ld(297,636,.42,X2);Ld(314,636,.42,X2)}
/* round numbered buttons */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.1,r+.1,.5,o.rim||blk));const b=G(g);b.add(cyl(r,1.5,btn,{top:r-.4}));put(b,ring(r-.6,r-1.1,.1,k.mat('#212327')),0,0,1.5);if(s){const t=txt(s,2.3,{color:'#050607'});t.rotation.z=o.rot||0;put(b,t,0,0,1.62)}return g};
for(const [n,id,s,py,tx,ty] of [[1,'poweredis','POWERED IS',262,475,201],[2,'peaking','PEAKING',403,474,342],[3,'zebra','ZEBRA',544,474,483],[4,'wfm','WFM',685,474,624]]){pt(id,rnd(L,127,ly(py),X2,4,n),{zoom:5});Lt(s,tx,ty,1.8,{},X2)}
for(const [x,y] of [[427,314],[520,463],[427,632]])put(L,cyl(.8,.6,blk),lx(x),ly(y),X2);
/* small vertical switches */
for(const [id,t,py,f] of [['fullauto','FULL\nAUTO',327,s=>+!s.full],['agcsw','AGC',467,s=>+!s.agc],['awbsw','AWB',608,s=>+!s.awb]]){const g=G(L,lx(612),ly(py),X2);g.add(frame(5.6,9.8,.5,.6,2.6,blk));put(g,rb(4.2,8.2,.2,2,dk,0),0,0,0);const n=G(g);n.add(rb(4.1,5,1,1.9,btn,.25));put(n,box(3.4,.5,.12,'#dfe3e2'),0,0,1);slide(id,g,n,[[0,1.5],[0,-1.5]],f,{zoom:5});Lt(t,612,id=='fullauto'?258:py-57,1.8,{},X2);Lt('ON',568,py-26,1.8,{},X2);Lt('OFF',566,py+38,1.8,{},X2);for(const d of [-4,14])Ld(579,py+d,.4,X2)}
/* MENU, FUNC, STATUS, DISP */
for(const [id,t,py,s] of [['menu','MENU',262,''],['func','FUNC',403,'8'],['status','STATUS',544,'9'],['disp','DISP',685,'10']]){const g=G(L,lx(751),ly(py),41.65);g.add(frame(12.6,8.8,.6,.8,3,blk));const b=G(g);b.add(rb(10.8,7,1.4,2.2,btn,.35));if(s)put(b,txt(s,2.4,{color:'#050607'}),0,0,1.5);else put(b,rb(6.4,1,.2,.5,blk,.05),0,0,1.4);pt(id,g,{zoom:5});Lt(t,751,py-55,1.9,{},41.65)}
for(const [x,y] of [[684,403],[819,544]])put(L,cyl(.8,.7,blk),lx(x),ly(y),41.65);
/* infrared switch */
{const g=G(L,lx(871),ly(469),41.65);put(g,rb(11.4,26.5,.7,3,blk,.3),0,0,-.2);g.add(put(g,rb(4.7,15.4,.2,.8,dk,0),0,0,.45));const n=G(g);put(n,rb(3.8,7,2.2,.7,btn,.3),0,0,.5);for(let i=0;i<3;i++)put(n,box(3.6,.4,.2,dk),0,-1+i*1,2.65);slide('irsw',g,n,[[0,-3.8],[0,3.8]],s=>+!!s.ir,{zoom:5.5});Lt('INFRA-\nRED',868,309,1.8,{},42.4);Lt('ON',873,381,1.8,{},42.1);Lt('OFF',873,558,1.8,{},42.1);Ln([[851,381],[842,381],[842,434]],.25,42.1);Ln([[851,558],[842,558],[842,505]],.25,42.1);Ld(842,434,.45,42.1);Ld(842,505,.45,42.1)}
/* ND FILTER */
{const g=G(L),h=onb(g,90,.5,0),pf=[[-7,13.5],[-5.5,16],[6,16],[8,13.5],[8,-13.5],[6,-16],[-5.5,-16],[-8,-13.5]].reverse();const f=plate(pf,.9,blk,.4);put(g,f,0,0,-.1);for(const [y,s] of [[7,'+'],[-7,'−']]){const b=rnd(g,-1,y,.8,3.5,'');put(b,txt(s,3.4,{}),0,0,1.7);pt(y>0?'ndplus':'ndminus',b,{zoom:5})}put(g,rb(8,1.7,.8,.8,btn,.2),-1,0,1.1);pt('ndplus',f,{zoom:5});onb(txt('ND FILTER',1.7),86.4,19.7,.5)}
{const g=onb(txt('15x',3,{color:'#c23a3a'}),87.4,25.7,.7);put(g,frame(11,5.2,.12,.35,1.2,k.mat('#a83030')),0,0,.55);const h=onb(txt('4K',3.4,{color:gry}),86.6,-21,.7);put(h,frame(9.4,5.3,.12,.35,1.2,k.mat('#8b9092')),0,0,.55)}
/* shoulder with MEDIA and POWER: a sloping surface */
{const sh=F(cam,42.2,33.2,-190,[0,0,-1],[-.76,.65,0]),q=(u)=>u-190;
 const g=G(sh,q(178.2),4.3,0);g.add(frame(11,6,.6,.7,2.6,blk));const b=G(g);b.add(rb(9.4,4.6,1.3,2.2,btn,.3));pt('media',g,{zoom:5});put(sh,txt('MEDIA',1.7),q(178.2),8.8,.2);
 const p=G(sh,q(198.2),4.3,0);p.add(frame(21,6.4,.6,.7,2.9,blk));put(p,rb(19.4,4.9,.2,2.3,dk,0),0,0,0);const n=G(p);n.add(rb(8.4,4.8,.9,.7,btn,.2));for(const x of [-3.3,3.3])put(n,box(1.3,4.8,1.6,btn),x,0,.6);const w=k.mat('#13a78c',{roughness:.5});put(n,rb(1.3,2.6,1,.3,w,.1),0,0,.8);slide('power',p,n,[[-2.2,0],[2.2,0]],s=>s.pw===false?1:0,{zoom:5});
 put(sh,txt('ON',1.7),q(194.3),9.2,.2);put(sh,txt('OFF',1.7),q(202.6),9.2,.2);dot(sh,q(196.9),8.9,.4,.2);dot(sh,q(199.1),8.9,.4,.2);{const t=rb(9.6,2.2,.1,1,k.mat('#dfe3e2'),0);const g=F(cam,30.5,41,-198,[0,0,-1],[-1,0,0]);put(g,t,0,0,.12);put(g,txt('POWER',1.5,{color:'#111315'}),0,0,.32)}
 line(sh,[[q(184),4.3],[q(187.5),4.3]],.25,.1,gry);
 const lm=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),l=new T.Group,c=rb(2.2,3.2,.7,.6,dk,.1);c.material=lm;c.userData.ink=1;l.add(c);put(sh,l,q(212.6),8.6,0);pt('powerlamp',l,{zoom:4.5});S1.push(s=>lm.color.set(s.pw===false?'#5b6063':'#2fe06a'));
 const m=new T.Group;m.add(ring(1.15,.85,.06,k.mat('#dfe3e2')));put(m,box(.3,3.8,.06,'#dfe3e2'),0,0,0);onb(m,150.7,37.4,.15);pt('plane',m,{zoom:4.5});
 onb(txt('XF605',2.9,{color:gry}),198,31,.15);
 onb(txt('OPTICAL\nIMAGE\nSTABILIZER',1.3,{color:'#6d7274'}),87,43,.5)}
/* audio panel behind its clear cover */
const XA=49.6;
{const f=frame(41.4,60.5,1.2,1.4,3,blk);put(L,f,196.6,-.7,XA-.9);const p=rb(36.6,57,.3,1.6,pn,.05);put(L,p,198,-.7,XA-.6);pt('audiocover',p,{zoom:7});
 const cv=new T.Group,gl=plate([[178,28.4],[212,28.4],[215.6,25],[215.6,14],[211.8,9],[211.8,-10],[215.6,-15],[215.6,-26],[212,-29.8],[178,-29.8]].reverse(),.5,k.mat('#aab4bb',{transparent:true,opacity:.1,roughness:.08,depthWrite:false}),.1);gl.castShadow=false;cv.add(gl);for(const y of [27.4,-28.6])put(cv,rb(4,1.8,1.3,.5,blk,.2),184,y,0);put(cv,box(1.6,56,.9,blk),180,-.7,0);put(L,cv,0,0,XA+3.2);for(const [px,py] of [[1274,274],[1274,702]])put(L,cyl(1.7,2.8,blk),lx(px),ly(py),XA-.3);pt('audiocover',cv,{zoom:7});
 const xt=XA-.05,lil='#c9c6dd';
 for(const [id,py,n] of [['ch1',345,1],['ch2',628,2]]){const g=G(L,204.2,ly(py),xt),d=new T.Group;d.add(k.knob(6.6*S,3.2*S,{m:btn,n:40,mark:0}));put(d,cyl(5.7,.2,dk),0,0,3.2);const z=3.5;put(d,txt('5',2,{}),0,4.1,z);{const a=txt('10',1.9);a.rotation.z=1.1;put(d,a,-3.9,-.6,z);const b=txt('0',1.9);b.rotation.z=-1.1;put(d,b,3.9,-.6,z)}for(const a of [150,130,110,70,50,30]){const t=box(.35,.95,.08,'#dfe3e2'),q=a*PI/180;t.rotation.z=q-PI/2;put(d,t,4.3*Math.cos(q),4.3*Math.sin(q),z)}g.add(d);pt('dial'+n,g,{zoom:5});put(L,box(.7,2,.12,lil),204.2,ly(py)+7.9,xt);
  const s=G(L,lx(1090),ly(py-8),xt);s.add(frame(5.4,9.8,.4,.5,2.5,blk));put(s,rb(4,8.2,.2,1.9,dk,0),0,0,0);const kn=G(s);kn.add(rb(3.9,4.6,1,1.8,btn,.2));put(kn,box(3.2,.5,.12,lil),0,0,1);slide('sw'+n,s,kn,[[0,1.6],[0,-1.6]],q=>+(q.ch?q.ch[n-1]=='M'||q.ch[n-1]===false:0),{zoom:5});
  const T0=(q,x,y)=>Lt(q,x,y,1.8,{color:lil},xt);T0('A',1090,py-63);T0('M',1090,py+66);T0('CH'+n,1147,py+66);Ln([[1078,py-63],[1057,py-63],[1057,py-8]],.25,xt,lil);Ln([[1078,py+66],[1057,py+66],[1057,py+10]],.25,xt,lil);Ld(1057,py-8,.4,xt,lil);Ld(1057,py+10,.4,xt,lil)}
 {const t=rb(8.6,2.9,.1,1.4,k.mat(lil),0);put(L,t,lx(1141),ly(263),xt);Lt('AUDIO',1141,263,2,{color:'#17181b'},xt+.1)}
 const a=G(L,lx(1109),ly(488),xt);a.add(frame(12.6,8,.6,.7,3.6,blk));put(a,rb(9.6,5,1.3,2.4,btn,.3),0,0,0);pt('audiostatus',a,{zoom:5});Lt('AUDIO\nSTATUS',1213,489,1.9,{color:lil},xt)}
/* lower row on the raised ledge */
{const led=plate([[80.5,-49],[87,-36.8],[166,-38.4],[180,-34.4],[190,-33.8],[212,-39.5],[219,-45],[216,-50],[208,-54.8],[198,-56],[92,-56]].reverse(),1.5,blk,.6);put(L,led,0,0,40.6);pt('body',led);const X3=42.15;
 pt('pushiris',(()=>{const g=rnd(L,lx(296),ly(900),X3,3.8,'');return g})(),{zoom:5});Lt('PUSH AUTO IRIS',297,829,1.7,{},X3);
 put(L,frame(39.4,12,.7,.8,2.4,blk),139.2,ly(905),X3-.1);put(L,rb(37.8,10.4,.25,1.8,pn,0),139.2,ly(905),X3-.1);put(L,box(.4,10.4,.3,blk),lx(527),ly(905),X3+.05);
 const lev=(id,px,f)=>{const g=G(L,lx(px),ly(905),X3+.1);g.add(frame(3.6,8,.5,.5,1.7,blk));put(g,rb(2.6,6.6,.1,1.2,dk,0),0,0,0);const n=G(g);const c=cyl(1,2.6,met,{top:.8});n.add(c);slide(id,g,n,[[0,1.9],[0,0],[0,-1.9]],f,{zoom:4.8});return g};
 lev('isogain',466,s=>({L:0,M:1,H:2}[s.lmh]??2));for(const [t,y] of [['L',886],['M',907],['H',928]])Lt(t,496,y,1.7,{},X3+.15);Lt('ISO/GAIN',466,829,1.7,{},X3);
 lev('wbsw',578,s=>({B:0,A:1,P:2,PRESET:2}[s.wbs]??2));Lt('B',608,886,1.7,{},X3+.15);Lt('A',608,907,1.7,{},X3+.15);Lt('PRESET',633,927,1.7,{},X3+.15);Ln([[619,884],[619,909]],.25,X3+.1);Ln([[619,897],[666,897]],.25,X3+.1);Lt('WHITE BAL.',586,829,1.7,{},X3);
 pt('wbset',rnd(L,lx(713),ly(903),X3,3.6,''),{zoom:4.8});{const c=714,b=836,q=[[693,b],[735,b]];Ln(q,.3,X3);Ln([[693,b],[701,824],[711,b]],.25,X3);Ln([[717,b],[727,824],[735,b]],.25,X3);const m=rb(1.8,1.2,.05,.2,k.mat('#dfe3e2'),0);put(L,m,lx(c),ly(825),X3+.06)}
 const s=G(L,lx(877),ly(888),X3);s.add(frame(10.6,6.6,.6,.7,1.2,blk));put(s,rb(9.2,5.2,.15,.8,dk,0),0,0,0);const n=G(s);n.add(rb(4.2,5,1.3,.6,btn,.25));put(n,box(.4,4.6,.1,nik),0,0,1.3);slide('shuttersw',s,n,[[-2.3,0],[0,0],[2.3,0]],q=>q.shut=='On'?1:q.shut=='sel'?2:0,{zoom:5});Lt('SHUTTER',873,829,1.7,{},X3);Lt('OFF',836,938,1.7,{},X3);Lt('ON',877,953,1.7,{},X3);Lt('SEL',918,938,1.7,{},X3);for(const x of [865,877])Ld(x,930,.4,X3);Ln([[887,930],[895,930]],.3,X3);
 const kk=G(L,lx(1108),ly(906),X3);kk.add(frame(13,7.4,.6,.7,1.6,blk));put(kk,rb(11.6,6,.15,1,dk,0),0,0,0);const m=G(kk);m.add(rb(7,5.7,1.1,.7,btn,.2));for(const x of [-1.6,0,1.6])put(m,box(.6,5.6,1.3,btn),x,0,.6);slide('keylock',kk,m,[[-2,0],[2,0]],q=>q.lock?0:1,{zoom:5});Lt('KEY LOCK',1104,843,1.7,{},X3);
 const lk=(px,open)=>{const x=lx(px),y=ly(856);put(L,rb(2,1.6,.05,.2,k.mat('#dfe3e2'),0),x,y,X3+.05);line(L,open?[[x+.7,y+.8],[x+.7,y+1.9],[x+2,y+1.9],[x+2,y+1.2]]:[[x-.6,y+.8],[x-.6,y+1.8],[x+.6,y+1.8],[x+.6,y+.8]],.3,X3+.05)};lk(1032);lk(1174,1);Ln([[1048,862],[1094,862]],.25,X3);Ln([[1112,862],[1160,862]],.25,X3);Ld(1094,862,.35,X3);Ld(1112,862,.35,X3);
 for(const [x,y] of [[793,956],[1272,905]])scr(L,lx(x),ly(y),X3-.1,1.7,bd2);
 /* button 11 looks forward, below the lens */
 const h=loft([80.6,81.6,88,96].map((u,i)=>{const r=[6.4,7.4,8,7.5][i];return Array.from({length:28},(_,j)=>{const a=j/28*2*PI;return [32.5+r*Math.cos(a),Math.max(-56.4,-47+r*Math.sin(a)),-u]})}),blk,{crease:40});cam.add(h);pt('body',h);
 pt('assign11',rnd(cam,32,-47,-80.3,3.8,11),{zoom:5,n:[0,0,1],az:.7,el:.04})}
/* ================= controls on the grip ================= */
{/* rear: REC, joystick, CANCEL */
 const g=F(cam,-66,6,-177.4,[-1,0,0],[0,1,0]),q=(w,y)=>[w-66,y-6];
 const rec=G(g,q(59.5)[0],q(0,3)[1],0);rec.add(ring(8,6.4,1.4,blk));const b=G(rec);b.add(cyl(6,3.6,red,{top:5.3}));pt('gripREC',rec,{zoom:5,az:.42});put(g,txt('REC',2,{}),q(60)[0],q(0,14)[1],.3);
 const joy=(p,x,y,z)=>{const j=G(p,x,y,z);j.add(ring(6.4,4.7,1.2,blk));j.add(cyl(4.8,.3,dk));const s=G(j);s.add(cyl(4.4,.8,btn,{top:4}));s.add(cyl(1.9,2.6,btn,{top:1.6}));for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.CircleGeometry(.6*S,3),flat('#9aa0a2'));t.userData.ink=1;t.rotation.z=a;put(s,t,3*Math.cos(a),3*Math.sin(a),.86)}return j};k.joy=joy;
 pt('gripjoy',joy(g,q(77)[0],q(0,13)[1],0),{zoom:5,az:.42});pt('gripcancel',rnd(g,q(77.5)[0],q(0,-4)[1],0,3.5,''),{zoom:5,az:.42});put(g,txt('CANCEL',1.9),q(74)[0],q(0,-12)[1],.3);
 /* top: zoom rocker, 5 and 6. This surface slopes up towards the rear. */
 const sl=.262,t=F(cam,-60,51.2,-160,[-1,0,0],[0,Math.sin(-sl),Math.cos(sl)]);
 for(const [n,w,id] of [[6,66,'magn6'],[5,51.5,'review5']]){const c=G(t,w-60,5.2,.2);c.add(ring(6.6,5.5,.4,blk));pt(id,rnd(c,0,0,-.2,3.7,n),{zoom:5})}
 put(t,rb(9.6,1.2,.5,.6,blk,.15),-1.3,5.2,.2);{const m=txt('MAGN.',1.7);put(t,m,6.4,-2.8,.2);const f=G(t,-8.5,-2.8,.2);line(f,[[-1.7,-1.1],[1.7,-1.1],[1.7,1.1],[-1.7,1.1],[-1.7,-1.1]],.2);line(f,[[-1,0],[.7,0]],.25);line(f,[[-.4,.5],[-1,0],[-.4,-.5]],.25)}
 const base=[[-8.8,-42.5],[8.8,-42.5],[8.8,2],[-8.8,2]];
 const rk=F(cam,-68.4,0,0,[0,0,1],[0,1,0]),rock=G(rk);
 const hsg=plate([[-147,41],[-147,44.4],[-140,43.4],[-104,33.4],[-102.8,30.4],[-103,27.6]],17.4,blk,.6);put(rk,hsg,0,0,-8.7);pt('gripzoom',hsg,{zoom:6});
 const top=[[145.4,44.6],[143.6,48.5],[141,50.8],[138,51.2],[135,50],[130,46.2],[125,43.9],[120,43],[114,42.7],[109,43.2],[106,42.8],[104.6,40.5],[103.8,34.8]].map(([u,y])=>[-u,y]),kp=[...top,[-112,34],[-140,41.5]];
 const kb=plate(kp.map(([x,y])=>[x+124,y-42]).reverse(),14,btn,1.1);put(rock,kb,0,0,-7);rock.position.set(-124*S,42*S,0);pt('gripzoom',rock,{zoom:6,n:[-.4,1,.1]});S1.push(s=>{rock.rotation.z=(s.zr||0)*.04});
 for(const u of [137.5,107])for(let i=0;i<3;i++)put(rock,box(.5,.35,13,dk),-(u+i*1.3-1.3)+124,(u>120?51.1:43.05)-42-(u>120?Math.abs(i-1)*.25:0),0);
 {const f=F(cam,-77,40.5,-118,[-1,0,0],[0,-.26,.97]);put(f,txt('T',1.9),0,11,.8);put(f,txt('W',1.9),0,-22,.8)}
 /* REMOTE A cover and terminal, on the outside of the hump */
 const ra=F(cam,-97,11,-165.5,[-.12,.1,1],[.05,1,-.05]);const cv=new T.Group;cv.add(rb(15.5,14,1.6,2.4,blk,.5));put(cv,rb(7,2,1.2,.8,blk,.2),0,7,.6);put(cv,txt('REMOTE A',2.1,{color:emb}),0,-.5,1.72);put(ra,cv,0,0,1.4);pt('remotea',cv,{zoom:5.5});k.extra('open',cv,true);
 const op=new T.Group;op.add(rb(14,12.5,.3,2,pn,0));op.add(ring(3.6,1.35,1,nik));op.add(cyl(1.35,.4,'#000'));put(op,txt('REMOTE A',1.8),0,-4.9,.4);put(ra,op,0,0,1.5);pt('remotea',op,{zoom:5});k.extra('open',op);
 /* anchors of the hand strap */
 for(const [u,y,w,r] of [[165,-12,95,.35],[58,-38,79.5,0]]){const a=F(cam,-w,y,-u,[0,0,1],[0,1,0]);a.rotation.z+=r;put(a,frame(5,20,2.2,1.6,1.4,blk),0,0,0);pt('belt',a,{zoom:9})}}

/* ================= handle ================= */
{const hr=[[81,48,97,48,12.5],[74.5,62,91,62,12.8],[69.5,72,88,72,13.2],[64.5,83,88,80,13.8],[66,97,92.5,86.5,14.4],[80,106,99,88.8,15],[100,107.4,108,89,15],[118,107.6,118,89,15.2],[150,107.4,150,88.6,15.2],[172,106.9,172,88.2,15.5],[187,105.8,182,87,16.4],[204,103.4,190,82.6,18],[217,95,195.5,75,20.5],[223.5,82,198.3,66,22.5],[226.5,70,197.8,59,23.6],[229,55,194,52,24]];
 const rs=hr.map(([u0,y0,u1,y1,hw])=>{const D=Math.hypot(u1-u0,y1-y0),cu=(u0+u1)/2,cy=(y0+y1)/2,du=(u1-u0)/D,dy=(y1-y0)/D;return rr(hw,D/2,3.2,5).map(([x,q])=>[x,cy-dy*q,-(cu-du*q)])});
 const h=loft(fine(rs,3),blk,{crease:28,c0:0,c1:0});cam.add(h);pt('handle',h,{zoom:12,n:[.6,.6,.2],at:[0,100*S,-150*S]});
 const tr=plate([[92,95],[119,93],[113.5,81],[112.5,80.4],[108.5,80.6],[107.2,82],[105.5,85.2],[94,86.4]].map(([u,y])=>[u,y]).reverse(),22,blk,1.4);put(L,tr,0,0,-11);pt('handle',tr);
 for(const s of [1,-1]){const f=s>0?L:R;for(const [u,y,z] of [[81.5,67,13.3],[188,95.6,17.2],[209.5,86,20.6],[221.5,46.5,24]])scr(f,s*u,y,z-.15,1.9,bd2);const l=new T.Group;for(const [a,b] of [[[122,97],[187,97]],[[122,100.2],[187,100.2]],[[121,98],[122.5,100.2]]])line(l,[[s*a[0],a[1]],[s*b[0],b[1]]],.35,0,'#0b0c0d');put(f,l,0,0,15.6)}
 /* headphone cover */
 const hp=F(cam,24.2,61.8,-210.5,[.06,0,-1],[0,1,0]);const hc=new T.Group;hc.add(plate([[-9.8,8.8],[7,8.8],[9,6.5],[11.5,-6.4],[10,-8.8],[-9,-8.8],[-9.6,-6.5],[-8,-1],[-8.6,4]].reverse(),1.1,blk,.3));const ph=G(hc,2,0,1.2);{const a=[];for(let i=0;i<=12;i++){const q=PI*i/12;a.push([1.9*Math.cos(q),1.9*Math.sin(q)+.2])}line(ph,a,.35,0,emb);for(const s of [1,-1])put(ph,rb(1,2,.06,.3,k.mat(emb),0),s*1.8,-.9,0)}put(hp,hc,0,0,-.4);pt('phones',hc,{zoom:5.5});k.extra('open',hc,true);
 const ho=new T.Group;ho.add(rb(17,14.5,.3,2,pn,0));put(ho,ring(4,1.75,1.1,nik),2,0,0);put(ho,cyl(1.75,.4,'#000'),2,0,0);put(hp,ho,0,0,-.1);pt('phones',ho,{zoom:5});k.extra('open',ho);
 /* accessory socket and multi-function shoe */
 const so=G(U,0,-145.7,107.5);so.add(plate([[0,8],[4.8,1.8],[4.8,-1.8],[0,-8],[-4.8,-1.8],[-4.8,1.8]].reverse(),.5,blk,.15));so.add(ring(3.9,3,.7,nik));so.add(cyl(3,.55,'#000'));for(const y of [5.7,-5.7])put(so,cyl(1,.6,nik),0,y,0);pt('socket',so,{zoom:5.5});scr(U,0,-155.5,107.4,1.8,bd2);
 {const b=G(U,0,-177.5,106.4);b.add(rb(27,33,1.6,3.5,blk,.5));const s=G(b,0,0,1.5),mm=new T.Group;s.add(mm);put(mm,rb(19,25,.5,1,met,.1),0,1,0);for(const x of [-9.9,9.9]){put(mm,box(1.4,26,3.2,met),x,1,0);put(mm,box(3.2,26,.9,met),x*.89,1,2.5)}put(mm,rb(13,7,1.2,1.4,dk,.2),0,8.6,.5);for(let i=0;i<21;i++)put(mm,box(.32,2.6,.12,gold),-4.8+i*.48,8.6,1.7);for(const [x,y] of [[-4,-3],[4,-3],[-4,-8],[4,-8]])put(mm,cyl(1.3,.2,nik),x,y,.5);put(mm,cyl(1.9,.25,'#1a1b1d'),0,-2,.5);pt('mfshoe',mm,{zoom:6});k.extra('shoe',mm);
  const cv=new T.Group;cv.add(rb(24,31,3.7,3,blk,.7));put(cv,rb(13,17.5,.5,1,btn,.15),0,4,3.6);for(const y of [-1.2,0,1.2])put(cv,box(8.5,.5,.4,btn),0,4+y,4);b.add(cv);put(cv,box(.1,.1,.1,blk),0,0,0);pt('mfcover',cv,{zoom:6});k.extra('shoe',cv,true)}
 /* control block on top, between screen and handle */
 const ct=loft([[56,106.4,105],[58,107.6,107.6],[94,112,107.6],[102,112,107.6],[106,109,107]].map(([u,t])=>[[-14.8,104],[15,104],[15,t-1],[13.8,t],[-13.6,t],[-14.8,t-1]].map(([w,y])=>[-w,u<62?y-0:y,-u])),blk,{crease:30});
 const TP=112,pad=(q,y0,y1,m=blk)=>{const s=plate(q.map(([u,w])=>[w,-u]),y1-y0,m,.7);put(U,s,0,0,y0);return s},od=q=>{let A=0;q.forEach((p,i)=>{const n=q[(i+1)%q.length];A+=p[1]*-n[0]-n[1]*-p[0]});return A<0?q.slice().reverse():q};
 const mid=pad(od([[64,-13],[66,-14.5],[97,-14.5],[105.5,-8],[105.5,7],[99,13],[88,14.5],[72,14],[66,10],[64,4]]),100,TP);pt('handle',mid);
 const rt=pad(od([[55.5,37.5],[74,36.5],[82,33.5],[88,26],[92,14],[92,-14],[55.5,-14]]),88,108.4);pt('handle',rt);
 const lt=pad(od([[55.5,-37],[72,-37],[84,-34],[95,-30.5],[99,-14],[98,14],[55.5,14]]),85.5,104.8);pt('handle',lt);
 const UB=(id,g,o)=>pt(id,g,o||{zoom:5});
 UB('hmenu',rnd(U,17,-64.5,108.4,3.7,''));UB('hcancel',rnd(U,29,-64.5,108.4,3.7,''));put(U,txt('MENU',1.6),17,-58.2,108.6);put(U,txt('CANCEL',1.6),29,-58.2,108.6);
 UB('hjoy',k.joy(U,27,-79.5,108.4));
 {const g=G(U,6.5,-80,TP);g.add(ring(7.6,5.6,1.3,blk));const b=G(g);b.add(cyl(4.9,2.2,red,{top:4.3}));UB('hrec',g,{zoom:4.8});const v=G(g);v.add(ring(7.4,5.8,1.9,btn));const a=G(v);put(a,rb(4.4,5.5,2.3,.7,btn,.3),0,9,0);v.rotation.z=-.98;UB('hlock',v,{zoom:4.8});put(U,txt('REC',1.7),1.5,-70,TP+.15);
  const l=G(U,16,-88.5,108.6);put(l,rb(1.9,1.5,.05,.2,k.mat('#dfe3e2'),0),0,0,0);line(l,[[-.6,.7],[-.6,1.6],[.6,1.6],[.6,.7]],.28);dot(l,2,.9,.35)}
 {const g=G(U,-7.2,-80,TP);g.add(frame(6.8,20.5,.7,.8,1,blk));put(g,rb(5.4,19,.2,.6,dk,0),0,0,0);const r=G(g);r.add(rb(5,18.4,1.4,.8,btn,.4));for(const y of [-8,8])put(r,box(5,2.4,2.2,btn),0,y,.2);UB('hzoom',g);put(U,txt('T',1.7),-7.2,-67.9,TP+.15);put(U,txt('W',1.7),-7.2,-92.3,TP+.15)}
 UB('magn7',rnd(U,0,-95.2,TP,3.5,7));put(U,txt('MAGN.',1.5),7.6,-93.2,TP+.15);put(U,txt('INDEX',1.5),0,-102.3,TP+.15);
 {const m=new T.MeshBasicMaterial({color:'#5a1512',toneMapped:false}),g=F(cam,0,109.8,-106.2,[-1,0,0],[0,.75,.66]),t=new T.Group;t.add(rb(12.6,4,.8,1.6,dk,.2));const q=rb(11,2.7,.5,1.2,dk,.1);q.material=m;q.userData.ink=1;put(t,q,0,0,.6);g.add(t);pt('rtally',t,{zoom:5});S1.push(s=>m.color.set(s.tally=='PGM'||(!s.tally&&s.rec)?'#ff2a1c':s.tally=='PVW'?'#2ee05c':'#5a1512'))}
 /* strap mount in front, on the button side */
 {const g=F(cam,43,94,-67,[.25,0,-1],[0,1,0]),m=frame(23,7.6,3,2,2,blk);m.rotation.x=-PI/2;g.add(m);pt('strap',m,{zoom:6})}}

/* ================= dock of the screen, microphone head, audio box ================= */
{const dq=(e,s=0)=>[[-9.4+e,62.5],[-9.4+e,-38],[-8+e,-54],[-4,-62+e],[5,-67.2+e],[42,-67.2+e],[51,-62+e],[55.5-e,-54],[56-e,-38],[56-e,62.5]];
 const deck=loft([[85,1.2],[86,0],[97.4,0],[98,.6]].map(([y,e])=>[[-9.4+e,62.5],[-9.4+e,-45],[56-e,-45],[56-e,62.5]].map(([u,w])=>[-w,y,-u])),blk,{crease:30});cam.add(deck);pt('dock',deck,{zoom:9,n:[0,1,0]});
 const hb=loft([[85,3],[86.2,.8],[88.5,0],[107,0],[111,1.2],[113.6,4],[114.4,7]].map(([y,e])=>[[-9.4+e,-46],[-9.4+e,-56],[-6.5+e*.8,-62.5+e*.6],[1,-67.2+e*.9],[46,-67.2+e*.9],[53.5-e*.8,-62.5+e*.6],[56-e,-56],[56-e,-46]].map(([u,w])=>[-w,y,-u])),blk,{crease:26});cam.add(hb);pt('dock',hb);
 for(const u of [3.2,43])put(cam,box(23,30,.5,dk),57,100.5,-u);
 put(U,rb(55,46,.4,3,bd2,.1),17,-23.5,97.9);put(U,cyl(1.6,.9,btn),50,-48,98);
 /* speaker below the dock */
 const sp=new T.Group;sp.add(ring(4.4,4,.15,blk));for(const [x,y] of [[0,0],[2.1,0],[-2.1,0],[1.05,1.8],[-1.05,1.8],[1.05,-1.8],[-1.05,-1.8]])put(sp,cyl(.62,.2,'#000'),x,y,0);put(B,sp,-2.5,2,-85);pt('speaker',sp,{zoom:4.5,n:[0,1,0],az:1.05,el:-.3});
 /* microphone head: section seen from the front */
 const sec=(u,f,hw,dy=0)=>[[-hw+3,85.4+dy],[hw-3,85.4+dy],[hw-.6,87.5+dy],[hw,91+dy],[hw-.8,103],[hw-3.5,106.2-dy],[21,112.4-dy],[14.5,113.6-dy],[-14.5,113.6-dy],[-21,112.4-dy],[-hw+3.5,106.2-dy],[-hw+.8,103],[-hw,91+dy],[-hw+.6,87.5+dy]].map(([x,y])=>[x*f,99+(y-99)*f,-u(x*f)]);
 const uf=(b)=>x=>b+4.4*(x/36)**2,pod=loft([sec(uf(-47),.86,35.5,1.4),sec(uf(-46.4),.93,35.5,.8),sec(uf(-45),.985,35.6,.3),sec(uf(-42.5),1,36),sec(x=>-30,1,36.6),sec(x=>-9,1,38)],blk,{crease:30});cam.add(pod);pt('mic',pod,{zoom:7.5,n:[.2,0,1],at:[0,99*S,46*S]});
 const fz=x=>47.05-4.4*(x/36)**2;for(const s of [1,-1]){const g=F(cam,s*23,99.4,fz(23)+.05,[1,0,-s*.17],[0,1,0]),o=new T.Group,pg=[[-9,-6.5],[6.5,-6.5],[8.4,-4],[8,3.4],[1.5,8.4],[-4,8.6],[-6,6]].map(([x,y])=>[x*s,y]);o.add(plate(s>0?pg:pg.slice().reverse(),.6,rub,.15));for(let i=-4;i<=4;i++)for(let j=-3;j<=4;j++){const x=i*1.75+(j%2?.87:0),y=j*1.7;if(x>-7.4&&x<6.8-(y>2?(y-2)*1.1:0)&&y>-5.8&&(y<4||x>-4.5))put(o,cyl(.48,.1,'#000'),x*s,y,.62)}g.add(o);pt('mic',o,{zoom:5.5})}
 {const g=G(cam,0,0,46.1),w=plate([[-16.8,93],[16.8,93],[13.2,102.8],[-13.2,102.8]],1.2,k.mat('#0a0508',{roughness:.12,metalness:.2}),.2);g.add(w);pt('irlight',w,{zoom:5.5,n:[0,0,1]});const im=new T.MeshBasicMaterial({color:'#6a0f1c',toneMapped:false,transparent:true,opacity:0,depthWrite:false}),il=plate([[-16.4,93.3],[16.4,93.3],[13,102.5],[-13,102.5]],.1,dk,0);il.material=im;il.userData.ink=1;il.castShadow=false;put(g,il,0,0,1.22);S1.push(s=>im.opacity=s.ir&&s.irl?.75:0);
  const m=new T.MeshBasicMaterial({color:'#7d8285',toneMapped:false}),t=new T.Group,q=plate([[-5.4,103.2],[-3.8,100.9],[3.8,100.9],[5.4,103.2]],.6,dk,.1);q.material=m;q.userData.ink=1;t.add(put(t,q,0,0,1));g.add(t);pt('ftally',t,{zoom:5,n:[0,0,1]});S1.push(s=>m.color.set(s.tally=='PGM'||(!s.tally&&s.rec)?'#ff2a1c':s.tally=='PVW'?'#2ee05c':'#7d8285'))}
 /* accessory shoe */
 {const g=G(U,0,25,113.4);g.add(loft([[0,15,17],[1.4,13.4,15.4]].map(([z,a,b])=>[[-a,-b],[a,-b],[a,b],[-a,b]].map(([x,y])=>[x,y,z])),blk));const s=new T.Group;put(s,box(20.5,27,.6,met),0,0,1.2);for(const x of [-9.8,9.8]){put(s,box(1.3,27,2.4,met),x,0,1.2);put(s,box(3.3,27,.8,met),x*.9,0,2.9)}for(const [x,y] of [[-3.5,6],[3.5,6],[-3.5,-8.5],[3.5,-8.5]])put(s,cyl(1.3,.2,nik),x,y,1.8);put(s,cyl(1.4,.25,'#101113'),0,1,1.8);g.add(s);pt('shoe',s,{zoom:6})}
 /* audio box */
 const xs=[[79,57],[79,90],[77.6,93.6],[74.5,95.6],[36,95.6],[36,84],[42,77],[49.5,57.5],[52,55],[56,53.9],[76,53.9],[78.3,54.7]],xb=loft([[-10.4,.96],[-9.4,1],[63.4,1],[64.2,.97]].map(([u,f])=>xs.map(([w,y])=>[-(58+(w-58)*f),75+(y-75)*f,-u])),blk,{crease:28});cam.add(xb);pt('audiobox',xb,{zoom:8,n:[-1,.2,.3]});
 const XR=79;for(const [u,n] of [[29,1],[5,2]]){const g=G(R,-u,70.5,XR);g.add(ring(11.2,10.3,1.3,met));g.add(ring(10.3,8.3,.5,dk));put(g,cyl(8.3,.3,'#050506'),0,0,.05);g.add(ring(8.3,7.5,1.1,nik));put(g,plate([[-6.8,-4.6],[6.8,-4.6],[5,-6.9],[-5,-6.9]].reverse(),.5,met,.1),0,0,.4);for(const [x,y] of [[-4,.4],[4,.4],[0,4.2]])put(g,cyl(1,.15,'#26282b'),x,y,.35);
  const tb=G(g,0,-15.6,1);tb.add(rb(9.4,6.4,1.1,1.4,met,.3));put(tb,box(4.4,5,1,met),0,4,0);for(const [x,y] of [[-7.6,11],[7.6,-10.8]])scr(R,-u+x,70.5+y,XR,1.8,bd2);pt('xlr'+n,g,{zoom:5.5});put(R,txt('INPUT '+n,2.1),-u+(n==1?7:8),84.8,XR+.12)}
 {const g=G(R,-55.5,73.5,XR),cv=new T.Group;put(g,frame(15.2,37,.4,.6,1.5,dk),0,0,0);cv.add(rb(14,35.6,1.3,1.2,blk,.4));put(cv,rb(7.5,1.5,.6,.7,blk,.15),0,13.5,1.2);put(cv,txt('MIC',2.5,{color:emb}),0,8.6,1.42);g.add(cv);pt('micjack',cv,{zoom:6});k.extra('open',cv,true);const o=new T.Group;o.add(rb(13.6,35,.3,1,pn,0));put(o,ring(4.2,1.75,1.2,nik),0,0,.2);put(o,cyl(1.75,.5,'#000'),0,0,.2);put(o,txt('MIC',2.1),0,9,.45);g.add(o);pt('micjack',o,{zoom:5.5});k.extra('open',o)}
 const ER=G(E,0,0,64.3);for(const [w,y,n] of [[58,84.5,1],[63,66.5,2]]){const g=G(ER,w,y,0);g.add(frame(12.5,6.4,.6,.7,2.9,blk));put(g,rb(10.6,4.8,.15,2.2,dk,0),0,0,0);const kn=G(g);for(const x of [-1.8,0,1.8])put(kn,rb(1.6,4.4,1.5,.3,x?btn:nik,.2),x,0,0);g.add(kn);slide('insw'+n,g,kn,[[-2.4,0],[0,0],[2.4,0]],s=>s['in'+n]??1,{zoom:4,az:.55,el:.12});const t=(s,x,yy)=>put(ER,txt(s,1.4),x,yy,.12);t('LINE',w-9,y+3.5);t('MIC',w-9,y+6);t('MIC',w+8.6,y+6);t('+48V',w+8.6,y+3.5);t('INPUT '+n,w,y-5.4);line(ER,[[w-6.7,y+3.5],[w-2.5,y+3.5]],.22,.1);line(ER,[[w-7,y+6],[w-.2,y+6],[w-.2,y+3.6]],.22,.1);line(ER,[[w+6.5,y+5.2],[w+2.4,y+5.2],[w+2.4,y+3.6]],.22,.1)}
 put(ER,txt('AUDIO IN',1.6),64.5,76,.12);for(const [w,y] of [[41,92.5],[70,92.6],[70.5,56.5]])scr(ER,w,y,-.1,1.7,bd2)}

/* ================= screen, open and turned to the rear ================= */
{const g=F(cam,0,0,0,[-1,0,0],[0,1,0]),b=loft([[17,4,3],[19,1.2,1],[21,0,0],[28.8,0,0],[29.8,.8,.8]].map(([u,e,f])=>{const x0=69,x1=179.8-e,y0=73.2+f,y1=136.1-f,r=11,p=[[x0,y0],[x0,y1]];for(let i=0;i<=8;i++){const a=PI/2-i/8*PI/2;p.push([x1-r+r*Math.cos(a),y1-r+r*Math.sin(a)])}for(let i=0;i<=8;i++){const a=-i/8*PI/2;p.push([x1-r+r*Math.cos(a),y0+r+r*Math.sin(a)])}return p.map(([x,y])=>[x,y,-u])}),blk,{crease:26});cam.add(b);pt('lcd',b,{zoom:7,n:[0,.1,-1],at:[124*S,105*S,-30*S],az:.1});
 const f=G(E,-124.5,105.2,29.8);const gl=rb(93,56,.35,2.5,k.mat('#050607',{roughness:.15,metalness:.2}),.1);f.add(gl);pt('lcd',gl);f.add(frame(97,58.5,.5,1.2,4,bd2));const sc=k.screen(77.5*S,43.6*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XF605_LCD.start()}catch(e){q=window.XF605_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.XF605_LCD(c,q);c.restore()});put(f,sc,.3,0,.42);const w=new T.Group;f.add(w);w.add(sc);pt('lcd',w,{zoom:6,n:[0,0,1]});
 for(const y of [20,-20])scr(f,-50.6,y,.1,2,bd2);
 /* hinge arm */
 const a=loft([[13,3],[14.5,1],[17,0],[29,0],[32,1.2],[33.5,3]].map(([u,e])=>[[52,90+e],[69,90+e],[69.4,95],[69.4,109],[66,112.6-e],[60,114.2-e],[54,112.8-e],[52,108]].map(([x,y])=>[x,y,-u])),blk,{crease:30});cam.add(a);pt('dock',a);
 {const r=cyl(6.5,37,blk);r.rotation.y=0;put(cam,r,57.5,101.5,-41.6);pt('dock',r)}
 const gr=G(cam,179.6,105,-24.6);gr.rotation.y=PI/2;for(let i=0;i<8;i++)put(gr,box(4.6,.7,.5,btn),0,-8+i*1.7,0)}

/* ================= viewfinder ================= */
{const ring4=(u0,u1,w,y0,y1,r)=>rr(w,(y1-y0)/2,r,7).map(([x,y])=>{const t=(y+(y1-y0)/2)/(y1-y0);return [x,y+(y0+y1)/2,-(u0+(u1-u0)*t)]});
 const v=loft([ring4(228,217,22,66,103,9),ring4(231,220,24.5,64.6,104.6,11),ring4(233,224,26.5,64.3,106,12),ring4(245,236.5,28,64.4,106.9,13),ring4(256,256,29.6,64.5,107,14),ring4(262,262,29.5,64.7,106.9,14),ring4(269.4,269.4,29,66.4,106.4,14)],blk,{crease:24});cam.add(v);pt('vf',v,{zoom:8,n:[.2,.2,-1]});
 const rs=[rr(27,18.3,12),rr(29.5,20.6,14)];const n=loft([[269,0],[274,0],[274.2,1],[280,1],[284,.8]].map(([u,q])=>{const f=q==.8?.95:1;return rs[q?1:0].map(([x,y])=>[x*f,86.3+y*f,-(u-(u>279?4.5*(1-(x/29.5)**2):0))])}),rub,{crease:30,c1:0});cam.add(n);pt('vf',n);
 const f=F(cam,0,87,-272,[-1,0,0],[0,1,0]);const pl=rb(50,33,.5,10,dk,.1);f.add(pl);pt('vf',pl);const le=G(f,0,0,.4);le.add(rb(29,21,.8,5,k.mat('#0d1016',{roughness:.08,metalness:.3}),.3));put(le,rb(24,17.5,.3,4,k.mat('#1b2338',{roughness:.03,metalness:.4}),.1),0,0,.8);pt('vf',le,{zoom:6.5});
 const es=rb(5,7.2,.6,1,k.mat('#1a0b10',{roughness:.1}),.1);put(f,es,-20.4,0,.4);pt('eyesensor',es,{zoom:5});
 /* dioptric lever, underneath */
 const d=G(B,0,-258.7,-64.4);d.add(rb(9.8,20,.6,2.4,blk,.2));put(d,rb(6.4,16.4,.2,1.6,dk,0),0,0,.55);const kn=G(d,0,-2,.6);for(let i=0;i<4;i++)put(kn,box(5.6,1,1.3,btn),0,-3+i*2,0);d.rotation.z=PI/2;d.rotation.z=0;pt('diopter',d,{zoom:5.5});
 /* eye cup */
 const cup=(u0,off)=>{const N=56,rows=[];for(let j=0;j<=10;j++){const t=j/10,r=[];for(let i=0;i<N;i++){const a=i/N*2*PI,c=Math.cos(a),s=Math.sin(a),n=2.6,q=Math.pow(Math.abs(c),n)+Math.pow(Math.abs(s),n),b=Math.pow(q,-1/n);const wx=30.5+19.5*Math.sin(t*PI/2)-(t>.75?(t-.75)*6:0),wy=21+15.5*Math.sin(t*PI/2)-(t>.75?(t-.75)*4:0),sd=Math.max(0,-c),len=16+46.5*Math.pow(Math.max(0,-c),1.6)+8*Math.max(0,c)**2;r.push([ (wx-off)*c*b*(1-.06*t*sd),86.3+(wy-off)*s*b,-(u0+t*len)])}rows.push(r)}return rows};
 const o=cup(273.5,0),i=cup(274.5,1.4).reverse();const e=loft([...o,...i],rub,{c0:0,c1:0,crease:50});cam.add(e);const bk=loft([rr(30.5,21,12,13).map(([x,y])=>[x,86.3+y,-271.5]),rr(31.3,21.9,12,13).map(([x,y])=>[x,86.3+y,-272.2]),rr(31.3,21.9,12,13).map(([x,y])=>[x,86.3+y,-280])],rub,{c0:0,c1:0});cam.add(bk);const grp=new T.Group;cam.add(grp);grp.add(e,bk);pt('eyecup',grp,{zoom:9,n:[.6,.2,-.6],at:[30*S,100*S,-290*S]});k.extra('bare',grp,true)}
/* ================= rear: card slots ================= */
{/* sloping face between the side (u 218, x 49.5) and the rear (u 228, x 33) */
 const c=F(cam,40.1,-1,-221.5,[-.856,0,-.517],[0,1,0]);/* local x runs towards the battery */
 const dr=new T.Group,q=[[-8,20],[-3,26.5],[8.6,26.5],[8.6,-31.5],[-3,-31.5],[-8,-26]].reverse();dr.add(plate(q,2.6,blk,.6));put(dr,plate([[-9.4,9.5],[-6.6,12],[-5.6,12],[-5.6,-17],[-6.6,-17],[-9.4,-14.5]].reverse(),1,blk,.3),0,0,1.8);for(const s of [1,-1]){const h=plate(s>0?[[-6.4,18],[-1,21.5],[-1,12.5],[-6.4,12.5]].reverse():[[-6.4,-22.5],[-1,-26],[-1,-17],[-6.4,-17]],.5,dk,.1);put(dr,h,0,0,2.4)}for(const x of [2.6,5.6])put(dr,box(.4,57,.2,dk),x,-2.5,2.6);put(dr,box(2,8,.5,btn),-7,-2.5,2.6);c.add(dr);pt('cardcover',dr,{zoom:7});k.extra('cards',dr,true);
 const op=new T.Group;put(op,rb(16.5,57,.4,2,pn,.1),.5,-2.5,-.2);for(const [y,s] of [[12,'A'],[-16.5,'B']]){const g=G(op,-1.5,y,.2);g.add(rb(4.2,25.5,.4,.5,k.mat('#2a2c30'),.1));put(g,box(2.7,24,.3,'#000'),0,0,.3);const cd=rb(2.1,23.6,1.4,.3,k.mat('#26364e'),.1);put(g,cd,0,0,.2);pt('slot'+s,g,{zoom:5,az:-.4});const b=rb(2.6,2.6,.1,.4,k.mat('#dfe3e2'),0);put(op,b,3.8,y+5,.3);put(op,txt(s,1.7,{color:'#111'}),3.8,y+5,.42);line(op,[[2.7,y-2],[4.9,y-2],[4.9,y+.4],[3.9,y+1.4],[2.7,y+1.4],[2.7,y-2]],.2,.42)}put(op,txt('PUSH\nEJECT',1.4),3.8,-2.5,.42);
 /* open door, turned out to the side */
 const od=F(op,8.4,-2.5,.2,[.45,0,.9],[0,1,0]);put(od,rb(15,57,1.6,2,blk,.4),7.5,0,0);pt('cardcover',od,{zoom:7});
 c.add(op);op.position.z=1.5*S;k.extra('cards',op);
 /* lamps, on the edge */
 for(const [y,s] of [[13,'A'],[-19.5,'B']]){const m=new T.MeshBasicMaterial({color:'#555b5e',toneMapped:false}),g=F(cam,49.3,y,-219.2,[-.5,0,-.86],[0,1,0]),l=new T.Group,q=rb(1.5,4,.5,.6,dk,.1);q.material=m;q.userData.ink=1;l.add(q);g.add(l);pt('cardlamp'+s,l,{zoom:5});S1.push(z=>{let q={};try{q=JSON.parse(z.lcd||'{}')}catch(e){}const sl=q.v?.['rec|Recording Media']||q.card||'A';m.color.set(z.pw===false||!z.lcd?'#555b5e':z.rec&&s=='A'?'#ff3a2a':'#555b5e')});const b=rb(2,2.2,.06,.3,k.mat('#c9cccc'),0);put(g,b,0,4,.1);put(g,txt(s,1.6,{color:'#111'}),0,4,.2);put(g,txt('SD',1.4),0,6.6,.12)}
 const ss=F(cam,29.5,31.3,-228,[-1,0,0],[0,1,0]);const g=G(ss);g.add(frame(9,5,.5,.6,2,blk));g.add(rb(7.6,3.6,1.2,1.5,btn,.3));pt('slotsel',g,{zoom:5});const t=F(cam,30.5,36.8,-226.5,[-1,0,0],[0,.95,.3]);put(t,txt('SLOT\nSELECT',1.5),0,0,.55)}

/* ================= battery and its bay ================= */
{const bay=new T.Group;put(E,bay,0,0,213.05);const bw=rb(42,75,.4,1,pn,.1);put(bay,bw,1.5,-11,0);put(bay,rb(32.5,29.5,.3,1,k.mat('#c9cccc'),0),1.3,-14,.4);put(bay,rb(13.5,13.5,.3,.6,k.mat('#c9cccc'),0),1.3,8,.4);for(const x of [-10.7,10.7])for(const d of [-2.2,2.2]){put(bay,rb(3.4,7.6,.8,1.6,dk,.1),x+d+1.3,-34.7,.4);put(bay,box(.8,5,1.6,gold),x+d+1.3,-34.7,.6)}for(const x of [-4,4])put(bay,rb(3,2,2.4,.5,blk,.2),x+1,-41.5,.4);put(bay,box(1,12,1.2,blk),5,-36,.4);for(const s of [-1,1]){put(bay,box(1,53,2,blk),1.5+s*17.6,-3,.4);for(const y of [14,-14,-37])put(bay,rb(2,11,3,.6,blk,.3),1.5+s*20.4,y,.4)}for(const x of [-13,15])scr(bay,x,19.5,.4,2,nik);put(bay,rb(8,6,3,1,btn,.3),8,25.5,.4);
 pt('battery',bay,{zoom:8,n:[0,0,1]});k.extra('batt',bay);
 const bt=new T.Group;put(E,bt,1.5,-11,213);const bb=rb(41,71.5,18.5,3,blk,.8);bt.add(bb);put(bt,rb(32,57.5,.3,2,k.mat('#101113'),0),0,-4,18.45);put(bt,rb(8.4,57.5,.1,1,k.mat('#e6e8e8'),0),11.8,-4,18.85);{const a=txt('BP-A30',4.2,{color:'#111'});a.rotation.z=PI/2;put(bt,a,13.3,-20,19.05);const b=txt('Intelligent Li-ion Battery',1.7,{color:'#111'});b.rotation.z=PI/2;put(bt,b,12.5,8,19.05)}put(bt,ring(5,4.7,.1,k.mat('#e6e8e8')),-1,16,18.85);{const a=txt('CHECK',1.7);a.rotation.z=PI/2;put(bt,a,-8,16,19.05);const b=txt('0',2.2),c=txt('100%',2.2);b.rotation.z=c.rotation.z=PI/2;put(bt,b,-1,-16.5,19.05);put(bt,c,-1,5.5,19.05)}for(let i=0;i<5;i++)dot(bt,-1,-12.5+i*3.3,.8,19.05,'#8b9092');{const g=new T.Mesh(new T.CircleGeometry(2*S,3),flat('#e6e8e8'));g.userData.ink=1;g.rotation.z=-PI/2;put(bt,g,-1,-25,19.05)}put(bt,rb(16.5,7.5,1.5,2.5,blk,.4),-1,33,18);pt('battery',bt,{zoom:8});k.extra('batt',bt,true);
 /* release button in its hood */
 const h=loft([[226,0],[234,0],[237.5,1.5]].map(([u,e])=>[[-8.5+e,44],[-6.5+e,57],[-3.5+e,59.5-e],[15,59.5-e],[18.5-e,57],[22-e,40],[21-e,35.5],[-5+e,35.5]].map(([w,y])=>[-w,y,-u])),blk,{crease:30});cam.add(h);pt('batrel',h,{zoom:4.5,n:[0,0,-1],el:-.2});const g=G(E,7.8,39.7,237.3);g.add(frame(11.5,7.6,.5,.7,1.6,blk));const b=rb(9.8,6,1.5,1.2,btn,.3);g.add(b);pt('batrel',g,{zoom:4,el:-.18});put(E,txt('BATTERY\nRELEASE',1.5,{color:emb}),7.8,47.5,237.62)}

/* ================= rear: terminals ================= */
{const T1=G(E,0,0,240);
 /* the second row stands on a face that is turned towards the grip side: from (u 252.4, w 50) to (u 236, w 75.4) */
 const f2=F(cam,-58.2,0,-239,[-.861,0,.508],[0,1,0]);
 /* recess behind the covers */
  const row1=[['usbc',21.5,52,'USB'],['lan',-3,20.5,''],['hdmi',-34.5,-4,'HDMI']],row2=[['remoteb',26.5,52,'REMOTE B'],['timecode',6.9,25.5,'TIME\nCODE'],['glock',-14.3,5.9,'G-LOCK/\nSYNC'],['sdi',-34.5,-15.3,'SDI\nOUT']];
 const blkc=(p,x0,x1,y0,y1,d)=>{const g=loft([[d>10?-.4:-5,0],[d-6,0],[d-1,5.2],[d,6.2]].map(([z,e])=>[[x0,y0],[x1,y0],[x1,y1-(y1>50?e:0)],[x0,y1-(y1>50?e:0)]].map(([x,y])=>[x<(x0+x1)/2?x+Math.min(e,2.5)*.6:x-Math.min(e,2.5)*.6,y,z])),blk,{crease:30});p.add(g);return g};
 for(const [id,y0,y1,s] of row1){const g=new T.Group;blkc(g,25,49.3,y0,y1,12.6);const t=G(g,34.5,(y0+y1)/2-(y1>50?3:0),12.72);if(s)t.add(txt(s,2.5,{color:emb}));else{const sq=(x,y)=>line(t,[[x-1.2,y-.9],[x+1.2,y-.9],[x+1.2,y+.9],[x-1.2,y+.9],[x-1.2,y-.9]],.28,0,emb);sq(0,2.6);sq(-2.2,-2.6);sq(2.2,-2.6);line(t,[[0,1.7],[0,0]],.28,0,emb);line(t,[[-2.2,-1.7],[-2.2,0],[2.2,0],[2.2,-1.7]],.28,0,emb)}put(g,rb(4.5,Math.min(16,(y1-y0)*.55),.7,.6,blk,.2),47,(y0+y1)/2,11.6);T1.add(g);pt(id,g,{zoom:6});k.extra('open',g,true)}
 for(const [id,y0,y1,s] of row2){const g=new T.Group;blkc(g,-12.4,12.4,y0,y1,8.4);if(id!='remoteb'){const b=G(g,0,(y0+y1)/2,8.3);b.add(loft([[0,8.7],[3,8.6],[4.6,7.6],[5.4,6.4]].map(([z,r])=>Array.from({length:32},(_,i)=>[r*Math.cos(i/16*PI),r*Math.sin(i/16*PI),z])),blk,{crease:40}));put(b,txt(s,2.1,{color:emb}),0,0,5.5)}else put(g,txt(s,2.5,{color:emb}),0,(y0+y1)/2-3,8.52);f2.add(g);pt(id,g,{zoom:6});k.extra('open',g,true)}
 /* one cover for DC IN across both rows */
 {const g=new T.Group,o=(e)=>[[-24.7-0,240],[-24.7,252.4-e],[-50.5,252.4-e],[-73+e*.6,236-e*.6],[-69,232]],b=loft([[-56,3],[-50,.5],[-44,0],[-35.2,0]].map(([y,e])=>o(e).map(([x,u])=>[x,y,-u])),blk,{crease:24});g.add(b);const q=G(g,-34,-42.5,-252.5);q.rotation.y=PI;put(q,txt('DC IN\n24V',2.1,{color:emb}),0,1.5,0);line(q,[[-4,-4],[4,-4]],.2,0,emb);for(const x of [-4,0,4])put(q,ring(1.1,.85,.04,k.mat(emb)),x,-4,0);cam.add(g);pt('dcin',g,{zoom:6,n:[0,0,-1],at:[-36*S,-44*S,-252*S]});k.extra('open',g,true)}
 /* what is behind the covers */
 const o1=new T.Group,o2=new T.Group,wall=rb(24.4,107,.5,1,pn,.1);put(o1,wall,37,-2,-.2);pt('body',wall);T1.add(o1);const w2=rb(24.4,87,.5,1,pn,.1);put(o2,w2,0,9,.1);pt('body',w2);f2.add(o2);k.extra('open',o1);k.extra('open',o2);
 {const w3=loft([[-56,3],[-50,0],[-35,0]].map(([y,e])=>[[-24.7,239],[-24.7,241.5-e],[-50.5,241.5-e],[-70+e,231-e],[-69,230]].map(([x,u])=>[x,y,-u])),blk);cam.add(w3);k.extra('open',w3)}
 const add=(p,id,x,y,g,lab,dy)=>{put(p,g,x,y,.6);pt(id,g,{zoom:4.8});if(lab)put(p,txt(lab,1.7),x,y+dy,.72)};
 {const g=new T.Group,pl=rb(8.9,3.2,1.6,1.55,nik,.1);pl.rotation.z=PI/2;g.add(pl);const h=rb(7.9,2.2,.1,1.05,k.mat('#000'),0);h.rotation.z=PI/2;put(g,h,0,0,1.6);const t=rb(6.2,.8,.5,.3,btn,0);t.rotation.z=PI/2;put(g,t,0,0,1.6);add(o1,'usbc',35.7,29,g,'USB',7)}
 {const w=16,h=14,g=new T.Group;g.add(frame(w,h,1.4,1.2,.6,met));put(g,box(w-2.2,h-2.2,.2,'#050505'),0,0,.1);const f=k.shape([[-w/2+1.1,-h/2+1.1],[w/2-1.1,-h/2+1.1],[w/2-1.1,h/2-1.1],[-w/2+1.1,h/2-1.1]].map(p=>p.map(v=>v*S))),o=new T.Path;[[-5.5,-4.6],[5.5,-4.6],[5.5,1.4],[3,1.4],[3,3.3],[1.8,3.3],[1.8,4.7],[-1.8,4.7],[-1.8,3.3],[-3,3.3],[-3,1.4],[-5.5,1.4]].forEach((p,i)=>i?o.lineTo(p[0]*S,p[1]*S):o.moveTo(p[0]*S,p[1]*S));o.closePath();f.holes.push(o);put(g,k.ext(f,.7*S,dk,0),0,0,.300);for(let i=0;i<8;i++)put(g,box(.45,2.4,.3,gold),-3.5+i*1,-3,.300);g.rotation.z=PI/2*0;add(o1,'lan',39.5,6.5,g);const lm=new T.Group;for(const s of [-1,1])put(lm,box(2.2,1.5,.35,k.mat(s<0?'#3b5b3f':'#6b5a2a')),s*5.1,h/2-2.3,1);g.add(lm);pt('lanlamp',lm,{zoom:4.5});const t=G(o1,28.5,6.5,.720),sq=(x,y)=>line(t,[[x-.8,y-.6],[x+.8,y-.6],[x+.8,y+.6],[x-.8,y+.6],[x-.8,y-.6]],.22,0);sq(0,1.7);sq(-1.3,-1.7);sq(1.3,-1.7);line(t,[[0,1.1],[0,0]],.22,0);line(t,[[-1.3,-1.1],[-1.3,0],[1.3,0],[1.3,-1.1]],.22,0)}
 {const hd=(w,h,e)=>[[-w/2,h/2-e],[-w/2+e*.7,h/2-e*.75],[-w/2+e*1.3,h/2],[w/2-e*1.3,h/2],[w/2-e*.7,h/2-e*.75],[w/2,h/2-e],[w/2,-h/2],[-w/2,-h/2]].reverse(),g=new T.Group,q=G(g);q.rotation.z=PI/2;q.add(plate(hd(15.5,6.2,2),1.2,met));put(q,plate(hd(13.9,4.6,1.6),.1,k.mat('#000'),0),0,0,1.2);put(q,box(10.6,1,.6,'#2b2d2f'),0,-.1,1.2);add(o1,'hdmi',36.5,-19.5,g,'HDMI OUT',10.5)}
 {const g=new T.Group;g.add(ring(5.4,3.3,1.6,blk));g.add(cyl(3.3,.4,'#000'));g.add(cyl(1.15,1.5,nik));add(o1,'dcin',37,-43.5,g);put(o1,txt('DC IN\n24V',1.5),28.7,-42,.72)}
 {const g=new T.Group;g.add(ring(5.8,4.3,1.8,met));g.add(cyl(4.3,.4,'#101113'));for(let i=0;i<8;i++){const a=i<7?i/7*2*PI+.45:0,r=i<7?2.8:0;put(g,cyl(.45,1,gold),r*Math.cos(a),r*Math.sin(a),.4)}add(o2,'remoteb',0,37,g,'REMOTE B',8.2)}
 for(const [id,y,s] of [['timecode',16.3,'TIME CODE'],['glock',-4,'G-LOCK/SYNC'],['sdi',-24.5,'SDI OUT']]){const g=new T.Group;g.add(cyl(6.2,.7,met,{seg:6}));g.add(k.tube(4.75*S,4.75*S,3.7*S,9*S,met));put(g,cyl(3.7,.2,'#0a0a0a'),0,0,1);put(g,k.tube(2*S,2*S,1*S,6.5*S,k.mat('#f0f1ef')),0,0,1);put(g,cyl(.65,7,gold),0,0,1);for(const e of [-1,1]){const p=cyl(1,1.2,met);p.rotation.y=e*PI/2;put(g,p,e*4.5,0,6.6)}add(o2,id,0,y,g,s,8.2)}
 {const g=new T.Group,b=tube(g,[[-5,-4,1],[-5.5,2,2.5],[-3,5,3],[3,5,3],[5.5,2,2.5],[5,-4,1]],1.2,blk);put(g,rb(5,3,2.5,1,blk,.3),0,.5,0);put(E,g,58,-44,236.5);pt('dcclamp',g,{zoom:5});k.extra('open',g)}
 /* hinge tabs on the grip side of the covers */
 const hs=F(cam,-73.5,0,-233,[.35,0,1],[0,1,0]);for(const y of [39,16,-5,-25])put(hs,rb(4.2,Math.abs(y-39)<1?12:11,.7,.6,blk,.2),0,y,1.1);
 /* exhaust vent and USB (HOST) on the sloping wall: from (u 176, w 30) to (u 230, w 75.4) */
 const sw=u=>30+(u-176)*.8407,X=[.644,0,.765];const v=F(cam,-sw(217.5),12.5,-217.5,X,[0,1,0]),g=new T.Group;v.add(g);g.add(frame(13.5,42,1.6,1.2,4,blk));put(g,rb(11.5,40,.2,3,k.mat('#000'),0),0,0,.05);for(let i=0;i<11;i++)put(g,box(10.5,1.7,1.2,blk),0,-17.5+i*3.5,.1);pt('exhaust',g,{zoom:6.5});put(v,txt('EXHAUST\nVENT',1.9,{color:gry}),0,-26,.15);
 const uh=F(cam,-sw(195),38.5,-195,X,[0,1,0]),uc=new T.Group;uc.add(rb(24,13.5,4.2,2.2,blk,1));put(uc,txt('USB\n(HOST)',2.1,{color:emb}),0,0,4.32);put(uc,rb(5,6,2,1,blk,.3),14,-1,0);uh.add(uc);pt('usbhost',uc,{zoom:6});k.extra('open',uc,true);const uo=new T.Group;uo.add(rb(22,12,.3,1.5,pn,0));put(uo,rb(14.5,7,1.2,.6,met,.1),0,1.5,.2);put(uo,box(12.5,5,.2,'#000'),0,1.5,1.3);put(uo,box(11.5,1.8,.3,'#dfe3e2'),0,2.6,1.4);put(uo,txt('USB (HOST)',1.5),0,-4,.42);uh.add(uo);pt('usbhost',uo,{zoom:5});k.extra('open',uo);
 scr(uh,-13.5,6,.1,1.7,bd2);scr(uh,11,-9.5,.1,1.7,bd2)}
/* ================= underside ================= */
{const p=plate([[-28,-86],[-22,-95],[-12,-88],[12,-88],[22,-95],[30,-104],[30,-180],[18.5,-196],[18.5,-212],[-23,-212],[-30,-196],[-32,-104]].reverse(),.35,bd2,.1);put(B,p,0,0,56.5);pt('body',p);
 const th=(id,u,r,o)=>{const g=G(B,0,-u,56.85);if(o){g.add(plate([[0,o[0]],[o[1],2],[o[1],-2],[0,-o[0]],[-o[1],-2],[-o[1],2]].reverse(),.3,nik,.1));for(const s of [1,-1])put(g,cyl(o[2],.4,'#26282b'),0,s*(o[0]-o[2]*1.5),.1);g.add(ring(r+1,r,.7,nik))}else g.add(ring(r+1,r,.2,blk));g.add(cyl(r,.55,'#000'));pt(id,g,{zoom:6})};
 th('tripod14',107.6,3.175,[9,5.5,1.3]);th('tripod38',133.6,4.76,[14.5,7.5,2]);th('antirot',93.5,2.5);th('antirot',158,2.5);th('antirot38',119,2.5);for(const [x,u] of [[22,90.5],[11,90.5],[20,119.5],[26,174],[13,207.5],[-19,207.5],[-16,177.5],[-36,142]])scr(B,x,-u,56.7,1.8,bd2)}

/* ================= air intake: beside the lens on the grip side ================= */
{const g=F(cam,-53,-18,-52.5,[1,0,.12],[.22,1,0]);const v=new T.Group;for(let i=0;i<13;i++)put(v,box(9-(i>9?i-9:0)*.6,1.9,2.4,blk),i*.35,18-i*3.3,0);put(v,box(11,44,.4,'#000'),2,-2,-.4);g.add(v);pt('intake',v,{zoom:7,n:[-.2,0,1]})}

/* ================= lens hood with barrier ================= */
{const N=9,rs=(a,b,r)=>rr(a,b,r,N),ci=r=>rr(r,r,r-.01,N),mix=(p,q,t)=>p.map(([x,y],i)=>[x+(q[i][0]-x)*t,y+(q[i][1]-y)*t]),z=(p,u,dy=0)=>p.map(([x,y])=>[x,y+dy,-u]);
 const A=rs(78.7,55.5,22),h=new T.Group;
 const out=[z(A,-49),z(rs(77.8,55.3,21),-42),z(rs(76.4,54.8,20.5),-33.8),z(rs(76.1,54.6,20.5),-33.2),z(mix(rs(74,54,21),ci(50.6),.08),-26),z(mix(rs(74,54,21),ci(50.6),.3),-17),z(mix(rs(74,54,21),ci(50.6),.62),-7),z(mix(rs(74,54,21),ci(50.6),.9),1),z(ci(50.4),5)],inn=[z(ci(47.3),6.5),z(ci(47.3),-4),z(rs(56,49,14),-9),z(rs(57,49.5,14),-20),z(rs(73.5,51.5,17),-46),z(rs(76.5,53.5,20.5),-49)];
 h.add(loft([...out,...inn,out[0]],blk,{c0:0,c1:0,crease:28}));
 for(let i=0;i<7;i++){const t=i/7,a=73-15*t,b=51.4-1.7*t,o=rs(a,b,16-2*t),q=rs(a-1.3,b-.8,15-2*t);h.add(loft([z(o,-45+i*3.5),z(q,-45+i*3.5),z(q,-44+i*3.5),z(o,-44+i*3.5)],dk,{c0:0,c1:0}))}
 const fl=k.mat('#0b0c0e',{roughness:.7});for(const s of [1,-1]){const g=G(h,0,s*47.3,24);g.rotation.x=s*.07;g.add(box(83,.9,30,fl));for(let i=0;i<14;i++)put(g,box(80,.3,.6,blk),0,-s*.55,-13+i*2);put(h,rb(86,2.2,2,.6,blk,.3),0,s*46.5,40);put(h,box(1.2,92,5,fl),s*43.5,0,8)}
 for(const y of [1,-1])for(const x of [1,-1]){const hx=mix(rs(74,54,21),ci(50.6),.48),X=Math.max(...hx.map(([a,b],i)=>{const [c,d]=hx[(i+1)%hx.length];return (b-38)*(d-38)<=0&&b!=d?a+(c-a)*(38-b)/(d-b):0})),g=F(h,x*(X-.15),y*38,11.3,[-x*.5,0,-x*.87],[-x*y*.45,y*.9*y,0]);g.position.x-=0;const c=k.mesh(new T.SphereGeometry(2.8*S,20,14),dk);c.scale.set(1,1.35,.5);c.castShadow=false;put(g,c,0,0,-.7)}
 cam.add(h);pt('hood',h,{zoom:12,n:[.5,.25,1],at:[40*S,10*S,40*S]});k.extra('bare',h,true);
 /* switch for the barrier */
 const g=F(cam,74.8,0,21,[-.12,0,-1],[0,1,0]),bs=new T.Group;bs.add(frame(15,24,1,1,2,blk));put(bs,rb(13,22,.2,1.2,dk,0),0,0,.1);const kn=G(bs);kn.add(rb(11.5,9.5,2.2,1.5,btn,.4));put(kn,box(9,1,.6,blk),0,3,2);scr(kn,-1,-1,2.1,1.7,nik);g.add(bs);slide('barrier',bs,kn,[[0,-5.5],[0,5.5]],s=>+!!s.barrier,{zoom:6});k.extra('bare',g,true);
 const tg=F(cam,72.5,0,7.5,[-.32,0,-.95],[0,1,0]);for(const [s,y] of [['CLOSED',5.5],['OPEN',-5]]){put(tg,txt(s,1.9,{align:'left'}),-1,y,1.4);dot(tg,-2.4,y,.5,1.4)}k.extra('bare',tg,true);
 /* lock screw at the grip side */
 const ls=F(cam,-52,0,2.5,[0,0,1],[0,1,0]),q=new T.Group;q.add(cyl(3.6,2,blk));put(q,cyl(2.9,6,met),0,0,2);for(let i=0;i<20;i++){const a=i/10*PI;const b=box(.3,.35,5,nik);put(q,b,2.95*Math.cos(a),2.95*Math.sin(a),2.5)}ls.add(q);pt('hoodscrew',q,{zoom:5.5});k.extra('bare',ls,true)}

/* ================= microphone holder ================= */
{const m=new T.Group,C=[-100,143.6];cam.add(m);const tb=G(m,C[0],C[1],-39);tb.add(k.tube(19.3*S,19.3*S,15.6*S,31*S,blk));for(let i=0;i<4;i++){const a=PI/4+i*PI/2;for(let j=0;j<4;j++){const b=new T.Mesh(new T.SphereGeometry(3.2*S,12,8),rub);b.scale.z=1.3;put(tb,b,13.6*Math.cos(a),13.6*Math.sin(a),4.5+j*7.3)}}for(const s of [1,-1])put(tb,box(1.5,.35,31.2,dk),s*18.6,-1,15.5);
 const ns=(x,y,w,h,d,r=1,mt=blk)=>put(m,rb(w,h,d,r,mt,.4),x,y,-23.5-d/2);ns(-100,127,33,9,31,3);{const e=cyl(1.9,31,btn);put(m,e,-119.3,141,-39)}ns(-81.5,140,6,20,14,2);
 const sg=new T.Group,sc=cyl(4.4,8.5,met);sc.rotation.x=-PI/2;sg.add(sc);for(let i=0;i<26;i++){const a=i/13*PI;put(sg,box(.45,7.6,.45,nik),4.45*Math.cos(a),4.3,4.45*Math.sin(a))}const sh=cyl(1.9,8,nik);sh.rotation.x=-PI/2;put(sg,sh,0,-7.5,0);put(m,sg,-80,153.4,-23.5);
 ns(-100,118,13,12,14,1);ns(-100,110.5,30,5,30,1.5);for(const z of [-6,-41]){const p=[];for(const [x,y] of [[-17,3],[-15,6.3],[13,6.3],[17,3],[13,.2],[4,-.8],[4,-3],[13,-4],[17,-7],[13,-10.2],[-13,-10.2],[-17,-7],[-13,-4],[-4,-3],[-4,-.8],[-13,.2]])p.push([-100+x,117.5+y,z]);tube(m,p,1.3,rub,1)}
 const arm=plate([[-96,107],[-87,107],[-78,98],[-62,98],[-62,95.6],[-80,95.6],[-89,104.3],[-96,104.3]].reverse(),27,blk,.5);put(m,arm,0,0,-37);const ft=rb(32,9,3.5,2,blk,.6);const fg=F(m,-79,92.5,-23,[0,0,1],[0,1,0]);fg.add(ft);for(const x of [-12.6,12.6]){const s=scr(fg,x,-.5,3.4,3.5,nik);s.children[0].scale.z=2}
 pt('micholder',m,{zoom:8,n:[-.5,.3,1],at:[-100*S,135*S,-20*S]});pt('micscrew',sg,{zoom:5.5,n:[0,.3,1]});k.extra('bare',m,true);
 const cl=new T.Group;tube(cl,[[-88,101,-23],[-96,100.5,-23],[-100,96.5,-23],[-104,93.5,-23],[-109,96,-23]],.9,blk);tube(cl,[[-88,101,-23],[-97,102.5,-23],[-104,101,-23],[-108,103,-23]],.9,blk);for(const z of [-2,2]){}cam.add(cl);pt('micclamp',cl,{zoom:5.5,n:[-.2,0,1]});k.extra('bare',cl,true)}

/* ================= grip belt ================= */
{const b=new T.Group,le=k.mat('#121315',{roughness:.45}),web=k.mat('#0c0d0e',{roughness:.95});
 const w=u=>86+15*Math.sqrt(Math.max(0,1-((u-112)/64)**2)),top=[[161,-14],[153,-2],[145,5],[136,9],[127,10.5],[112,9],[98,5],[84,-2],[73,-10],[65,-20],[62.5,-28]],bot=[[161,-20],[154,-28],[146,-34],[136,-40],[126,-44.5],[112,-49],[98,-51.5],[84,-52.5],[74,-52],[66,-47],[62.5,-36]];
 const row=(d,e)=>top.map(([u,y],i)=>{const v=bot[i];return [[u,y-e],[v[0],v[1]+e]]}),mk=[];top.forEach(([u,y],i)=>{const [U1,v]=bot[i],W=w((u+U1)/2),bulge=1.5;mk.push([[u,y,W-1],[u,y+1,W],[u,y,W+1.5],[u,y-3,W+2.2],[(u+U1)/2,(y*.65+v*.35),W+2.6+bulge],[(u+U1)/2,(y*.35+v*.65),W+2.6+bulge],[U1,v+3,W+2.2],[U1,v,W+1.5],[U1,v-1,W],[U1,v,W-1]].map(([q,yy,ww])=>[-ww,yy,-q]))});
 b.add(loft(mk,le,{crease:40}));
 const strap=(q,h)=>{const r=q.map(([u,y,ww])=>[[u,y+h/2,ww],[u,y+h/2,ww+1.3],[u,y-h/2,ww+1.3],[u,y-h/2,ww]].map(([a,c,d])=>[-d,c,-a]));b.add(loft(r,web,{crease:40}))};
 strap([[168,-9,95.5],[160,-11.5,99],[150,-14,103],[135,-17.5,106.3],[118,-21.5,107.3],[100,-26,106.5],[84,-30.5,103],[72,-34,97.5],[64,-36.5,90],[58,-38,82]],15);
 const bk=F(b,-108.5,-24,-106,[0,.25,1],[-.05,1,-.25]);bk.add(frame(20,23,2.6,2.6,3,blk));put(bk,rb(2.6,20,2.6,1,blk,.3),0,0,0);const bp=rb(14,16,1.2,1,web,.2);put(bk,bp,0,0,.6);
 cam.add(b);pt('belt',b,{zoom:10,n:[-1,.1,.1],at:[-104*S,-20*S,-112*S]});k.extra('bare',b,true);}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
};
