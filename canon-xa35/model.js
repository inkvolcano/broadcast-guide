/* Canon XA35 and XA30: 3D model. The manual has no dimension drawing. Its part drawings (p. 14-20) show the same body, hood, handle, viewfinder and buttons in the same places as those of the XA15,
   and both specifications give the same sizes: 109 x 84 x 182 mm for the body, 231 mm long with the hood. So this is our XA15 model with the screen, its two sensors, the prints and the wireless controller of the XA35.
   Prints and colors follow the product photos of the XA35 and XA30 (dealer Adorama).
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). u = distance behind the front of the lens hood, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the screen is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XA35_BUILD=(k,model)=>{
const XA30=model=='xa30';
const T=k.T,S=.04,PI=Math.PI;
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
const cam=G(k.scene,0,-48,115.5);
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* side with the screen: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* grip side: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 U=F(cam,0,0,0,[-1,0,0],[0,0,1]),        /* top, read from behind: local x = w, y = -u, z = height */
 B=F(cam,0,0,0,[1,0,0],[0,0,1]);         /* underside: local x = x, y = -u, z = -height */
const pt=(id,o,x)=>k.part(id,o,x),S1=[];/* S1: things that follow the practice screen */
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
/* rounded outline between straight sides: list of [angle in degrees, distance from the center] */
const conv=(cx,cy,pl,p=14,n=72)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI;let s=0;for(const [d,q] of pl){const c=Math.cos(a-d*PI/180);if(c>0)s+=(c/q)**p}const r=s**(-1/p);return [cx+r*Math.cos(a),cy+r*Math.sin(a)]});
const zz=(p,u)=>p.map(([x,y])=>[x,y,-u]);
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+.9,r+.1,.5,o.rim||blk));const b=G(g);b.add(cyl(r,1.2,btn,{top:r-.35}));if(s){const t=txt(s,o.h||2.4,{color:o.c||'#050607'});put(b,t,0,0,1.32)}return g};


/* ================= lens, ring and lens housing ================= */
{const bar=lathe(cam,[[49,29.5],[49,32.8],[53.2,33],[53.3,32],[61.6,32],[61.7,32.3],[63,32.3],[63.2,31.9],[67.2,31.9],[67.3,30]],bd2);pt('lens',bar,{zoom:9,n:[.3,.3,1],at:[0,18*S,-51*S]});
 const rg=k.mat('#18191b',{roughness:.7}),zr=G(cam);lathe(zr,[[53.4,32],[53.4,33.5],[54,34],[54,33],[60.8,33],[60.8,34],[61.5,33.7],[61.5,32]],rg);
 for(let i=0;i<62;i++){const a=i/62*2*PI,g=F(zr,33.4*Math.cos(a),33.4*Math.sin(a),-57.4,[-Math.sin(a),Math.cos(a),0],[0,0,1]);put(g,rb(2.2,6.8,1.3,.4,rg,.3),0,0,-.55)}
 pt('ring',zr,{zoom:7.5,n:[1,.25,.35],at:[34*S,5*S,-57*S]});S1.push(s=>{zr.rotation.z=(s.zd||0)*.12});
 /* index mark for the hood, underneath */
 {const g=G(B,0,-66.5,31.9);const m=new T.Group;m.add(rb(1.7,4.4,.35,.4,nik,.1));g.add(m);pt('index',m,{zoom:5})}
 lathe(cam,[[49,29.5],[49.8,29],[49.8,27.8],[52,27.5],[52,24.6],[55,24],[55,18.6],[60,18.6]],k.mat('#0b0c0e',{roughness:.4}));
 {const arc=(s,a0,r,h)=>{const st=h*.62/r;[...s].forEach((c,i)=>{if(c==' ')return;const a=a0*PI/180-(i-(s.length-1)/2)*st,t=txt(c,h,{color:'#c9cdcc'});t.rotation.z=a-PI/2;put(cam,t,r*Math.cos(a),r*Math.sin(a),-51.7)})},ar2=(s,a0,r,h)=>{const st=h*.62/r;[...s].forEach((c,i)=>{if(c==' ')return;const a=a0*PI/180+(i-(s.length-1)/2)*st,t=txt(c,h,{color:'#c9cdcc'});t.rotation.z=a+PI/2;put(cam,t,r*Math.cos(a),r*Math.sin(a),-51.7)})};arc('HD VIDEO LENS',80,26,1.9);ar2('20\u00d7 OPTICAL ZOOM',212,26,1.9);ar2('3.67-73.4mm 1:1.8 \u00f858',327,26,1.9)}
 /* Instant AF sensor under the lens */
 {const g=G(cam,0,-26.6,-50.4),m=new T.Group,q=[[-5.6,-3.4],[5.6,-3.4],[5.6,1.6],[4.2,3.4],[-4.2,3.4],[-5.6,1.6]];m.add(plate(q,1.6,k.mat('#0a0a10',{roughness:.12,metalness:.3}),.3));g.add(m);pt('afsensor',m,{zoom:4.8,n:[0,0,1]})}
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,opacity:op}));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(18.6,.3,'#020304'),0,0,-60);for(const [r,c,h,u,o] of [[8,'#6d7a2c',2,59.5,.5],[13,'#2f6b55',3,59,.3],[18.4,'#2f5a4c',4.6,57.6,.3]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]})}

/* ================= lens hood with barrier ================= */
{/* half width, height above and height below the axis at distance u */
 const sec=u=>[at([[0,48],[21,46],[47,42],[49.5,41],[51.5,36]],u),at([[0,42],[46,35.2],[49.5,33.6],[51.5,32.8]],u),at([[0,36.8],[6,36.5],[46,34.4],[49.5,33.6],[51.5,32.8]],u),at([[0,17],[30,20],[47,26],[51.5,32.7]],u)];
 const N=12,base=rr(1,1,.0001,0).length&&(()=>{const o=[];for(let q=0;q<4;q++){const A=[[1,0],[0,1],[-1,0],[0,-1]][q],B2=[[0,1],[-1,0],[0,-1],[1,0]][q];for(let i=0;i<24;i++)o.push([q,i/24])}return o})();
 /* point i of the outline at distance u: straight sides with round corners */
 const P=(u,i,d=0)=>{let [a,t,b,r]=sec(u);a-=d;t-=d;b-=d;r=Math.max(2,r-d);const [q,f]=base[i],h=q<2?t:b,sx=q==0||q==3?1:-1,sy=q<2?1:-1,g=q%2?1-f:f;/* g: 0 at the side, 1 at top or bottom */
  let x,y;const s1=.3,s2=.72;if(g<s1){x=a;y=(h-r)*g/s1}else if(g<s2){const z=(g-s1)/(s2-s1)*PI/2;x=a-r+r*Math.cos(z);y=h-r+r*Math.sin(z)}else{x=(a-r)*(1-g)/(1-s2);y=h}return [sx*x,sy*y]};
 const u0=(x,y)=>y>=0?at([[0,17],[8.5,18],[17,21.5],[21.5,23.2],[25,21],[29.5,10],[33.5,3.5],[36.5,.6],[40,0]],y):at([[0,17],[13,18.8],[20,22.4],[24,23.4],[26.5,21.5],[30.5,13],[35,6.8],[37,6]],-y);
 const n=base.length,rim=d=>Array.from({length:n},(_,i)=>{let u=12;for(let j=0;j<8;j++){const [x,y]=P(u,i,d);u=u0(x,y)}return u}),R0=rim(0),ringAt=(f,d=0,e=0)=>R0.map((u,i)=>{const v=u+(46-u)*f+e,[x,y]=P(v,i,d);return [x,y,-v]}),flatr=(u,d=0)=>R0.map((_,i)=>{const [x,y]=P(u,i,d);return [x,y,-u]});
 const cir=(r,u)=>R0.map((_,i)=>{const [x,y]=P(51.5,i),l=Math.hypot(x,y);return [x/l*r,y/l*r,-u]}),
  rect=(a,b,r,u)=>R0.map((_,i)=>{const [q,f]=base[i],sx=q==0||q==3?1:-1,sy=q<2?1:-1,g=q%2?1-f:f;let x,y;if(g<.36){x=a;y=(b-r)*g/.36}else if(g<.64){const z=(g-.36)/.28*PI/2;x=a-r+r*Math.cos(z);y=b-r+r*Math.sin(z)}else{x=(a-r)*(1-g)/.36;y=b}return [sx*x,sy*y,-u]}),h=new T.Group;
 const out=[0,.12,.3,.55,.8,1].map(f=>ringAt(f)),tail=[flatr(47.5),flatr(49.5),cir(33.4,51.6)],inn=[cir(32.9,51.6),cir(32.9,46.5),rect(28,21,4,46.4),rect(28.3,21.3,4,45.5),rect(40.5,30.5,9,27),ringAt(0,1.5,1.2),ringAt(0,.6,-.05)];
 h.add(loft([...out,...tail,...inn,out[0]],blk,{c0:0,c1:0,crease:28}));
 for(let i=0;i<13;i++){const t=(i+.4)/13,a=40.5-12.2*t,b=30.5-9.2*t,u=27+18.5*t;h.add(loft([rect(a,b,9-5*t,u-.3),rect(a-.8,b-.6,8.2-5*t,u-.2),rect(a-.8,b-.6,8.2-5*t,u+.5),rect(a,b,9-5*t,u+.7)],dk,{c0:0,c1:0}))}
 /* opening in the lower ridges, in front of the Instant AF sensor */
 {const g=F(h,0,-25.5,-36.4,[1,0,0],[0,9.2,-18.5]);g.add(box(11.5,20,1.6,k.mat('#010101',{roughness:1})));for(const s of [1,-1])put(g,box(.5,20,1.9,dk),s*6,0,0)}
 /* the two leaves of the barrier, open */
 for(const s of [1,-1]){const g=G(h,0,s*26.5,-35);g.rotation.x=-s*.45;g.add(box(47,.9,19,bd2));for(let i=0;i<9;i++)put(g,box(45,.35,.8,blk),0,-s*.55,-8+i*2)}
 pt('hood',h,{zoom:12,n:[.5,.25,1],at:[36*S,28*S,-8*S]});cam.add(h);k.extra('bare',h,true);
 /* barrier switch, on the side of the screen */
 const sg=F(cam,43.05,2,-42.6,[-4/26,0,-1],[0,1,0]);const bs=new T.Group;bs.add(frame(9.6,15.4,.8,.5,1.2,blk));put(bs,rb(8.6,14.4,.2,.8,dk,0),0,0,.1);const kn=G(bs);kn.add(rb(8.4,6.6,2.6,.7,btn,.3));for(let i=0;i<4;i++)put(kn,box(7.8,.6,.5,blk),0,-2.2+i*1.4,2.5);sg.add(bs);for(const [t,y] of [['CLOSED',3.4],['OPEN',-4]]){put(sg,txt(t,1.9,{color:emb}),-13.2,y,.3);dot(sg,-6.6,y,.45,.35,emb)}
 slide('barrier',bs,kn,[[0,-3.6]],()=>0,{zoom:6});k.extra('bare',sg,true)}
/* ================= body ================= */
const lpl=u=>{const f=sm((u-72)/12),pl=[[0,at([[68,32],[71,33],[79,33.3],[93,31.5],[94,30.5],[230,30.5]],u)],[42,at([[68,32],[80,36.6],[230,36.6]],u)],[90,32],[180,24],[270,at([[70,32.4],[82,39.4],[230,39.4]],u)],[315,at([[70,32.6],[84,46],[230,46.4]],u)]];return {f,pl}};
const bsec=u=>{const {f,pl}=lpl(u),q=conv(0,0,pl,18);return q.map(([x,y],i)=>{const a=i/72*2*PI,r=Math.hypot(x,y),g=32+(r-32)*f;return [g*Math.cos(a),g*Math.sin(a),-u]})};
{const main=loft([67,70,73,76,79,82,85,89,93,94,110,140,160,178].map(bsec),blk,{crease:26});cam.add(main);pt('body',main,{zoom:12,n:[1,.35,.35],at:[33*S,-34*S,-150*S]});
 /* swelling in front of the screen */
 const bl=[[74,9],[77,7],[80,3.6],[83,1.5],[87,.4],[91,0],[92.9,0]].map(([u,e])=>zz(conv(29,-5,[[0,10.9-e],[180,8],[90,28.8-e*1.6],[270,28.4-e*1.3],[45,23.5-e*1.1],[315,23.5-e*1.1]],9),u)),b1=loft(bl,blk,{crease:28});cam.add(b1);pt('body',b1);
 /* column between the inner wall and the battery, round towards the rear */
 const cl=[[177,30.5,24,-39.4],[184,30.5,24,-38],[188,30.5,24,-34.6],[191,30.3,23.6,-31],[193,28.4,23,-28.3],[195,24.2,21.5,-24.5],[196.7,20,19.5,-19],[197.7,17.6,17,-12]].map(([u,x,t,b])=>zz([[16.6,b],[x-2.5,b],[x-.6,b+1],[x,b+3],[x,t-3],[x-1,t-.8],[x-3,t],[16.6,t]],u)),c1=loft(fine(cl,2),blk,{crease:24});cam.add(c1);pt('body',c1);
 /* block over the battery, under the viewfinder */
 const tp=[[177,0],[192,0],[195.5,1]].map(([u,e])=>zz([[-17,1.6],[17,1.6],[30.5-e*3,14],[30.5-e*3,24-e],[24,29-e],[17,32],[-17,32]],u)),t1=loft(tp,blk,{crease:28});cam.add(t1);pt('body',t1);
 /* raised strip on top */
 const st=[[74,7,31.8],[75.5,9.6,32.8],[79,11,33.8],[88,11.6,34.6],[108,11.6,34.6],[119,11.4,33.2],[126,11.2,32.6],[150,11.2,32.9],[160,11,34],[167,10.8,36],[170,10.8,36.6],[178,11.2,37],[190,11.6,36],[198,11,32.8]].map(([u,w,t])=>[[-w-1.4,28],[w+1.4,28],[w+.5,t-.9],[w-.3,t],[-w+.3,t],[-w-.5,t-.9]].map(([x,y])=>[x,y,-u])),s1=loft(fine(st,2),blk,{crease:30});cam.add(s1);pt('body',s1);
 for(let i=0;i<5;i++){const r=box(.7,.5,17,bd2);r.rotation.x=.065;put(cam,r,8-i*4,33.3,-118)}
 {const ty=u=>at([[74,31.8],[75.5,32.8],[79,33.8],[88,34.6],[108,34.6],[119,33.2],[126,32.6],[150,32.9],[160,34],[167,36]],u),on=(o,u)=>{const g=F(cam,0,ty(u)+.3,-u,[-1,0,0],[0,(ty(u-1)-ty(u+1))/2,1]);g.add(o);return g},W={color:'#dfe3e2'};
  on(txt('OPTICAL',2.5,W),78.2);on(txt('IMAGE',1.3,W),81);on(txt('STABILIZER',1.3,W),83);
  on(txt('HD',6.2,W),143.4);on(txt('CMOS',2.8,W),149.2);const p=on(rb(12.4,3.7,.12,.7,k.mat('#9da3a5'),0),153.6);put(p,txt('PRO',2.5,{color:'#111'}),0,0,.2);on(txt('INFRARED',1.7,W),161.8)}
 /* shoulders beside the handle mount, each with a screw hole */
 const md=[[178,13,33.5],[184,19.5,32.6],[190,21,31.6],[196,20.5,29.5],[198.5,19,27]].map(([u,w,t])=>zz([[-w,10],[w,10],[w,t-2.5],[w-2,t],[-w+2,t],[-w,t-2.5]].map(([x,y])=>[x+.7,y]),u)),m1=loft(fine(md,2),blk,{crease:28});cam.add(m1);pt('body',m1);
 for(const w of [-18.5,16.3]){const g=G(U,w,-191.2,31.2);g.rotation.x=.2;g.add(ring(2.6,1.9,.5,bd2));g.add(cyl(1.9,.35,nik));for(const a of [0,PI/2]){const c=box(2.4,.7,.1,'#050506');c.rotation.z=a;put(g,c,0,0,.35)}}}
const sx=(u,y)=>{const r=bsec(u);let m=0;r.forEach((a,i)=>{const b=r[(i+1)%r.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])m=Math.max(m,a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))});return m},
 onb=(o,u,y,d=.3)=>{const g=F(cam,sx(u,y),y,-u,[sx(u+3,y)-sx(u-3,y),0,-6],[sx(u,y+1.5)-sx(u,y-1.5),3,0]);put(g,o,0,0,d);return g};
/* ================= CUSTOM dial and button ================= */
{const cd=G(cam,24,-31.8,-78),whl=G(cd);put(whl,cyl(6.1,7.6,dk),0,0,0);for(let i=0;i<30;i++){const a=i/30*2*PI;for(let j=0;j<5;j++){const b=box(.8,.65,1,btn);b.rotation.z=a+(j%2)*.1;put(whl,b,6.15*Math.cos(a+(j%2)*.1),6.15*Math.sin(a+(j%2)*.1),.8+j*1.5)}}pt('custdial',cd,{zoom:5,n:[1,-.15,.45],at:[6*S,0,3.5*S]});
 const g=F(cam,27.6,-36.6,-93,[0,0,-1],[-.75,.66,0]),b=rnd(g,0,0,0,2.9,'');b.scale.y=.8;pt('custbtn',g,{zoom:6,n:[1,-.35,.15],az:0});put(onb(new T.Group,109,-34.6,0),txt('CUSTOM',1.9),0,0,.3)}
/* ================= hinge and the wall behind the screen ================= */
{const wl=plate([[94,23.6],[183,23.6],[189,21.5],[192.3,16],[193,9],[193,-20],[191.5,-27],[187.5,-32],[181,-33.6],[94,-33.6]].reverse(),.6,k.mat('#0c0d0f',{roughness:.7}),.15);put(L,wl,0,0,30.2);pt('body',wl);const X=30.8;
 for(let i=0;i<4;i++){const p=[];for(let j=0;j<=20;j++){const a=-PI/2+j/20*PI;p.push([95+(22-i*1.6)*Math.cos(a),-4.5+(27-i*1.6)*Math.sin(a)])}line(L,p,.7,X,i%2?'#1c1e20':'#050506')}
 put(L,rb(8,9,.3,1,dk,.1),103,-1,X);
 for(const [x,y] of [[104.5,21.5],[120,21],[135,21],[176,19.5],[102,-15],[133.5,-19],[178.5,-30.5]])scr(L,x,y,X,1.35,nik);
 const Lw=(s,x,y,h=1.9,o={})=>put(L,txt(s,h,o),x,y,X+.15);
 pt('b5',rnd(L,188,6,X,3.1,5),{zoom:5});{const g=G(L,188,12,X+.12);line(g,[[-1.9,-1],[1.7,-1],[1.9,-.6],[1.9,.8],[1.6,1.1],[-1.6,1.1],[-1.9,.8],[-1.9,.1]],.3);line(g,[[-1.9,0],[.6,0]],.3);line(g,[[0,.7],[.8,0],[0,-.7]],.3)}
 pt('disp',rnd(L,188,-12.2,X,3.1,''),{zoom:5});Lw('DISP.',188,-6.5);Lw('BATT.\nINFO',188,-19.6,1.8);put(L,rb(1.6,26,.5,.7,blk,.15),181,-3.2,X);put(L,rb(2.4,1.6,.5,.4,dk,.1),188,-26,X);
 /* INFRARED switch */
 const g=G(L,145,-17,X);g.add(frame(5.4,17.6,.6,.7,1.2,blk));put(g,rb(4.2,16.4,.2,.6,dk,0),0,0,0);const n=G(g);n.add(rb(3.9,7.6,1.1,.5,btn,.2));for(let i=0;i<4;i++)put(n,box(3.6,.5,.6,blk),0,-2+i*1.3,1);slide('irsw',g,n,[[0,4.2],[0,-4.2]],s=>+!!s.ir,{zoom:5.5});Lw('DOLBY',145.4,16.8,2);Lw('DIGITAL\nSTEREO CREATOR',145,13.2,1);Lw('INFRARED',144.5,-6);Lw('OFF',136.3,-14);Lw('ON',136.8,-20.6);for(const y of [-14,-20.6])dot(L,140.2,y,.45,X+.12);
 /* SD card compartment */
 const c=G(L,164,-15.4,X);Lw('SD CARD',163.7,8.2,2);for(const [s,x] of [['A',-4.7],['B',4.7]]){put(c,rb(2.8,2.8,.1,.4,k.mat('#dfe3e2'),0),x,19.6,.05);put(c,txt(s,1.9,{color:'#111'}),x,19.6,.3)}
 c.add(frame(21,33.6,.5,.7,1.4,blk));put(c,rb(19.6,32.2,.15,1,k.mat('#030303'),0),0,0,.05);
 {const o=new T.Group;c.add(o);for(const [s,x] of [['A',-4.7],['B',4.7]]){const q=G(o,x,-1,.2);q.add(rb(3.6,25.4,.35,.5,k.mat('#24262a'),.1));put(q,box(2.6,24.3,.3,'#000'),0,0,.2);pt('slot'+s,q,{zoom:5})}const t=txt('PUSH\nEJECT',1.2);put(o,t,0,-1.5,.4);line(o,[[-1.3,1.6],[1.3,1.6],[1.3,3.4],[-.5,3.4],[-1.3,2.8],[-1.3,1.6]].map(p=>p),.2,.4);line(o,[[1.2,4.9],[-1.2,4.9],[-.4,5.5]],.2,.4);k.extra('cards',o);
  const u1=new T.Group;put(c,u1,0,13.5,.3);u1.add(plate([[-9.5,-2.6],[9.5,-2.6],[9.5,2.8],[-1,2.8],[-1,1.4],[-9.5,1.4]].reverse(),.6,blk,.15));pt('cardcover',u1);k.extra('cards',u1);
  const cv=new T.Group;c.add(cv);put(cv,plate([[-9.6,-16],[4.5,-16],[4.5,-15],[9.6,-15],[9.6,15.8],[-1,15.8],[-1,14.2],[-9.6,14.2]].reverse(),.9,blk,.2),0,0,.2);put(cv,box(19,.35,.1,dk),0,-.2,1.12);for(const x of [-4.7,4.7])put(cv,rb(3,11,.15,.9,k.mat('#3d4247',{roughness:.25,metalness:.3}),.05),x,-8,1.08);pt('cardcover',cv,{zoom:6});k.extra('cards',cv,true)}
 {const g2=G(L,177.4,-24,X+.12);line(g2,[[0,-3.5],[0,3.5],[-1,1.4]],.35)}
 /* hinge, fixed to the body */
 const hb=rb(11,28.4,10,1.2,blk,.6);put(L,hb,87,-4.8,31.1);pt('lcd',hb,{zoom:8.5});put(L,box(.5,26,.2,dk),92.3,-4.8,40.3)}
/* ================= screen, opened 90 degrees and facing the rear ================= */
const lcdBody=(p,x0,x1,o)=>{const b=loft([[0,1.5],[1,.3],[2,0],[8,0],[9.4,.7]].map(([z,e])=>{const m=o>0?[45,315]:[135,225],pl=[[180,(x1-x0)/2-e],[0,(x1-x0)/2-e],[90,28.9-e],[270,28.9-e],[m[0],54.2-e],[m[1],54.2-e]];return conv((x0+x1)/2,-4.7,pl,44,96).map(([x,y])=>[x,y,z])}),blk,{crease:26});p.add(b);return b};
{/* front of the panel (printed side) looks forward, the screen looks back */
 const g=G(cam,0,0,-94.6);const b=lcdBody(g,41.6,144.6,1);pt('lcd',b,{zoom:8,n:[0,.1,1],at:[92*S,0,9*S],az:.1});
 const T0=(p,z,X0,d)=>{/* prints; X0 = place of the hinge edge, d = reading direction */const q=(u)=>X0+d*(u-93);const T1=(s,u,y,h,o)=>put(p,txt(s,h,o),q(u),y,z);T1('20\u00d7',114,17.6,2.8,{color:'#c23a3a'});put(p,frame(9.4,4.6,.15,.35,1,k.mat('#a83030')),q(114),17.6,z-.25);T1('OPTICAL\nZOOM',125.5,17.6,1.8,{color:'#c23a3a'});T1('HD',167.3,-4.4,7,{color:'#c9cdcc'});T1('AVCHD',116.7,-26.6,2.8);T1('Progressive',131,-26.9,1.5);T1('MP4',144.6,-26.6,2);put(p,frame(8,3.6,.15,.3,.7,k.mat('#8b9092')),q(144.6),-26.6,z-.25);T1('SDXC',155.8,-26.6,2);T1('Wi-Fi',170.7,-26.6,2.3);put(p,frame(13.6,5.4,.15,.35,2.4,k.mat('#c9cdcc')),q(170.7),-26.6,z-.25);};
 T0(g,9.75,41.6,1);
 const f=G(E,-93.1,-4.7,94.65);/* local x = w, so the hinge is at the right */
 const gl=rb(91,53.4,.3,1.5,k.mat('#050607',{roughness:.15,metalness:.2}),.1);put(f,gl,3.6,0,0);pt('lcd',gl);
 const sc=k.screen(77.5*S,43.6*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XA35_LCD.start()}catch(e){q=window.XA35_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.XA35_LCD(c,q);c.restore()});const w=new T.Group;put(f,w,4.7,0,.4);w.add(sc);pt('lcd',w,{zoom:6,n:[0,0,1]});
 for(const [y,i,s] of [[1.3,1,'AF/MF'],[-12.7,2,'PRE REC']]){pt('b'+i,rnd(f,-45.8,y,0,2.8,i,{h:2.2}),{zoom:5});put(f,txt(s,1.3),-46.4,y+4.6,.15)}/* remote sensor and illumination sensor, p. 16 */{const g=G(f,-45.8,13.6,0);g.add(ring(3.3,2.8,.5,blk));g.add(cyl(2.8,.4,k.mat('#120708',{roughness:.12,metalness:.3})));pt('sensor',g,{zoom:4.5});const h=G(f,-45.8,8.9,0);h.add(ring(1.1,.8,.25,blk));h.add(cyl(.8,.2,k.mat('#2a2d30',{roughness:.12,metalness:.3})));pt('lightsensor',h,{zoom:4})}
 const hg=G(cam,38.6,-4.8,-96);hg.add(rb(7,27,6,1.5,blk,.5));pt('lcd',hg);
 k.extra('shut',g,true);k.extra('shut',f,true);k.extra('shut',hg,true);
 /* the same screen folded against the body */
 const q=new T.Group;L.add(q);const c=lcdBody(q,93.3,196.3,1);c.position.z=31*S;T0(q,40.75,93.3,1);put(q,txt(XA30?'XA30':'XA35',3.4),168.6,18.2,40.75);
 {const p=[];for(let i=0;i<=8;i++){const a=PI/2-i/8*PI/2;p.push([174+6.7*Math.cos(a),4+6.7*Math.sin(a)])}for(let i=0;i<=8;i++){const a=-i/8*PI/2;p.push([174+6.7*Math.cos(a),-12.7+6.7*Math.sin(a)])}line(q,[[145,10.7],...p,[145,-19.4]],.35,40.45,'#26282b')}
 pt('lcd',q,{zoom:9,n:[0,0,1],at:[150*S,-5*S,41*S]});k.extra('shut',q)}
/* ================= rear edge: ring switch, buttons 3 and 4 ================= */
{const f=(y,n)=>F(cam,24.35,y,-195.05,[-9.5,0,-4],n||[0,1,0]);const g=f(3.4);
 const r=new T.Group;g.add(r);r.add(frame(5,12.4,.6,.6,2.3,blk));put(r,rb(3.8,11.2,.1,1.8,dk,0),0,0,0);const n=G(r);n.add(rb(3.6,5.6,1.4,1.2,btn,.3));for(let i=0;i<3;i++)put(n,box(3.3,.5,.4,blk),0,-1.3+i*1.3,1.4);slide('ringsw',r,n,[[0,2.4],[0,-2.4]],s=>+(s.ring=='Z'),{zoom:5});
 put(g,txt('FOCUS',1.6),0,8.1,.55);put(g,txt('ZOOM',1.7),0,-8.7,.35);
 pt('b3',rnd(f(-13),0,0,0,2.9,3),{zoom:5});const g4=F(cam,24.6,-24.8,-194,[-9.5,0,-4],[-.12,.86,-.5]);pt('b4',rnd(g4,0,0,.3,2.9,4),{zoom:5})}
/* ================= power switch and lamp on the shoulder ================= */
{const sh=F(cam,25.6,27.45,-168.5,[0,0,-1],[-.67,.74,0]);const pw=plate([[-10.8,-2.6],[-8.4,2.6],[7.8,2.6],[10.8,-2.6]].reverse(),.4,bd2,.12),p=G(sh,0,-.6,-.1);p.add(pw);put(p,plate([[-9.4,-2],[-7.6,2],[7,2],[9.4,-2]].reverse(),.1,dk,0),0,0,.4);const n=G(p);put(n,rb(8,3.6,1,.6,btn,.25),0,0,.4);put(n,rb(1.8,3.6,1.4,.3,btn,.2),0,0,.7);put(n,box(.45,3.1,.1,'#dfe3e2'),0,0,2.1);slide('power',p,n,[[-3.6,0],[0,0],[3.6,0]],s=>s.pw===false||s.pw===0?1:s.mode=='media'?2:0,{zoom:5.5});
 put(sh,txt('CAMERA',1.7),-8,3.6,.35);put(sh,txt('OFF',1.7),.2,5.3,.35);put(sh,txt('MEDIA',1.7),7.7,3.6,.35);for(const x of [-2,0,2])dot(sh,x+.2,3.6,.4,.35);
 const lm=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),lg=F(cam,26.7,26.4,-190,[0,0,-1],[-.67,.74,0]),l=new T.Group,c=rb(4.4,1.8,.6,.6,dk,.1);c.material=lm;c.userData.ink=1;l.add(c);lg.add(l);pt('powerlamp',l,{zoom:4.5});S1.push(s=>lm.color.set((s.pw==null||s.pw)&&s.led!==false?'#2fe06a':'#5b6063'));put(sh,txt('POWER/',1.6),17,3.4,.3);put(sh,txt('CHG',1.6),16,1.2,.3)}
/* ================= grip ================= */
const gsec=u=>{const o=at([[68,39.6],[69.5,41.6],[73,42.2],[80,42.5],[100,43],[120,44.5],[150,46],[172,46.8],[182,47.2],[196,46.5],[198.5,45],[199.6,43]],u),T=at([[68,25],[70,28],[73,29.5],[80,30.5],[130,31.5],[140,33],[165,35],[178,34.4],[186,32],[193,28.5],[198.5,24.5],[199.6,22]],u),b=at([[68,-32],[71,-36],[78,-38],[192,-38],[198.5,-36.5],[199.6,-34]],u),ts=at([[68,10],[73,17],[100,21],[140,26.5],[160,30],[178,30],[190,24],[199.6,17]],u),iw=at([[68,27],[78,25],[84,15]],u),cx=-(iw+o)/2,cy=(T+b)/2,d=(a,x,y)=>Math.cos(a*PI/180)*(x-cx)+Math.sin(a*PI/180)*(y-cy);
 return zz(conv(cx,cy,[[0,(o-iw)/2],[180,(o-iw)/2],[90,(T-b)/2],[270,(T-b)/2],[118,d(118,-o+1,ts)],[222,d(222,-o+2,b+(u<96?2.5:9))]],20),u)};
{const g=loft([68,70,73,76,80,90,100,115,130,140,150,160,170,178,183,186,190,193,196,198.5,199.6].map(gsec),blk,{crease:24});cam.add(g);pt('grip',g,{zoom:11,n:[-1,.3,.2],at:[-47*S,0,-140*S]});
 /* ridges for the fingers on top */
 for(const w of [23,29.5]){const r=box(.6,.5,24,bd2);r.rotation.x=.012;put(cam,r,-w,w<25?31.6:30.6,-122)}
 /* speaker */
 const sp=G(R,-135,3.6,45.6);sp.rotation.y=.05;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=i*1.55+(j%2?.78:0),y=j*1.45;if(Math.hypot(x,y)<5.2)put(sp,cyl(.45,.15,'#000'),x,y,.12)}const s0=cyl(5.8,.1,blk);sp.add(s0);pt('speaker',sp,{zoom:5});
 /* lamp ACCESS on the slope at the rear */
 const lm=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),ag=F(cam,-35.5,30.9,-188.6,[-1,0,0],[0,.42,.9]),l=new T.Group,q=rb(1.7,4.2,.6,.7,dk,.1);q.material=lm;q.userData.ink=1;l.add(q);put(ag,l,0,0,.1);put(ag,txt('ACCESS',1.7),-3.4,-4.8,.5);pt('access',l,{zoom:4.5});S1.push(s=>lm.color.set(s.rec&&s.al!==false?'#ff3a2a':'#5b6063'));
 /* zoom rocker */
 const fr=G(U,35,-160.5,34.4);fr.add(frame(12.4,36.6,1.6,1.2,3.5,blk));put(fr,rb(10.2,34.4,.4,2.5,dk,0),0,0,.1);
 const rk=G(cam,-35,36,-160.5),pr=[[-17,-1.5],[-17.2,1.6],[-15.8,2.8],[-13,3],[-8,2],[0,2.2],[6,3.8],[9.5,6.4],[12.5,6.8],[14.2,4],[16.6,1],[17,-1.5]],bd=plate(pr.slice().reverse(),8.8,btn,.5),bg=G(rk);bd.rotation.y=PI/2;put(bg,bd,-4.4,0,0);for(let i=0;i<4;i++)put(bg,box(8.2,.35,.45,dk),0,2.95,-(-15.5+i*1.1));for(let i=0;i<4;i++)put(bg,box(8.2,.35,.45,dk),0,6.85-i*.1,-(9.6+i*1.1));{const t=F(bg,0,2.35,8.5,[-1,0,0],[0,-.2,1]),t2=F(bg,0,3.95,-5.5,[-1,0,0],[0,.45,1]);put(t,txt('T',2.6,{color:emb}),0,0,.25);put(t2,txt('W',2.6,{color:emb}),0,0,.4)}const gz=new T.Group;cam.add(gz);gz.add(rk);pt('gripzoom',gz,{zoom:5.5,n:[-.2,1,-.2],at:[-35*S,40*S,-160*S]});S1.push(s=>{rk.rotation.x=(s.zd||0)*.05});
 /* mode switch: three positions */
 const mg=G(U,21,-161,34.55);mg.add(frame(4.6,17.2,.5,.5,2.2,blk));put(mg,rb(3.6,16.2,.1,1.7,dk,0),0,0,.05);const kn=G(mg);kn.add(rb(3.4,9.6,1.3,1.4,btn,.2));for(const y of [-1.1,1.1])put(kn,box(3.2,.35,.12,'#dfe3e2'),0,y,1.3);slide('mode',mg,kn,[[0,-2.7],[0,0],[0,2.7]],s=>s.cm==null?1:s.cm,{zoom:5});{const v=(s,h,u,o)=>{const a=txt(s,h,o);a.rotation.z=-PI/2;put(U,a,25.8,-u,35.15);return a};v('CINEMA',1.8,151.4);v('M',2,161.2);const p=rb(2.6,6.4,.08,1.2,k.mat('#1fae8c'),0);put(U,p,25.8,-169,35.05);v('AUTO',1.6,169,{color:'#111'}).position.z=35.3*S;for(const u of [158.3,161,163.7])dot(U,24.1,-u,.4,35)}}
/* rear of the grip: START/STOP, joystick, MENU, strap mount */
{const g=G(E,0,0,199.65);const r=new T.Group;put(g,r,24.7,-3.7,0);r.add(frame(7.4,14,.9,.8,3.6,blk));const b=G(r);b.add(rb(5.4,12,1.9,2.6,btn,.5));put(b,rb(1.6,7.4,.3,.8,red,.1),0,0,1.8);pt('rec',r,{zoom:5});put(g,txt('START/\nSTOP',1.6),23.6,-14.2,.2);
 const j=G(g,36.5,1.4,0);j.add(ring(6,4.7,.8,blk));j.add(cyl(4.8,.3,dk));const s=G(j);s.add(cyl(4.3,1.2,btn,{top:3.9}));s.add(cyl(2.3,2.6,btn,{top:2}));put(s,txt('SET',1.2),0,0,2.7);for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.CircleGeometry(.5*S,3),flat('#9aa0a2'));t.userData.ink=1;t.rotation.z=a;put(s,t,3.2*Math.cos(a),3.2*Math.sin(a),1.35)}pt('joystick',j,{zoom:5});
 pt('func',rnd(g,36.5,-10,0,2.9,''),{zoom:5});put(g,txt('FUNC.',1.7),36.2,-15.3,.2);
 /* tongue that holds the belt, with the strap opening */
 const lug=loft([[181,46,1],[185,53,.5],[190,60,0],[197,61.8,0],[199.4,61.8,1]].map(([u,w,e])=>[[43,4-e],[w-3,2-e],[w,-2-e],[w,-17+e],[w-3,-22+e],[43,-30+e]].map(([x,y])=>[-x,y,-u])),blk,{crease:30});cam.add(lug);pt('strap',lug,{zoom:6,n:[-.35,.15,-1],at:[-56*S,-10*S,-198*S]});const tr=new T.Mesh(new T.CircleGeometry(2.6*S,3),flat('#040405'));tr.userData.ink=1;tr.rotation.z=-PI/2;put(g,tr,47.5,-24.5,.12);
 /* metal ring through which a strap goes */
 const q=F(cam,-66.5,-8,-189,[-.6,0,-1],[0,1,0]),rg=new T.Group;const pp=[];for(let i=0;i<20;i++){const a=i/20*2*PI;pp.push([6.2*Math.cos(a),9.5*Math.sin(a),0])}tube(rg,pp,.8,met,1);q.add(rg);pt('strap',rg,{zoom:6});
 /* cover of DC IN and AV OUT; cover and panel follow the curve of the grip */
 const d=G(R,-185,16,0),cv=new T.Group;d.add(cv);const o=[[-11.7,-.7],[-10.7,2.7],[-7.9,9.3],[-7,10.7],[-5.6,11.4],[-3.1,11.5],[13.75,8],[16,6.7],[17.2,5],[17.4,3.7],[15.5,-4.15],[14.3,-5.8],[12.4,-6.75],[-6.9,-6.75],[-8.8,-6],[-10.4,-4.5],[-11.5,-2.4]],
  gx=(u,y)=>{const r=gsec(u);let m=0;r.forEach((a,i)=>{const b=r[(i+1)%r.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])m=Math.min(m,a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))});return -m},
  wx=(x,y)=>gx(185-x,16+y),
  skin=(q,t,m)=>{const ys=q.map(p=>p[1]),y0=Math.min(...ys),y1=Math.max(...ys),R=[],N=36,M=44;for(let j=0;j<=M;j++){const y=y0+.01+(y1-y0-.02)*(.5-.5*Math.cos(j/M*PI)),xs=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])xs.push(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))});const l=Math.min(...xs),r=Math.max(...xs),f=[],bk=[];for(let i=0;i<=N;i++){const x=l+(r-l)*(.5-.5*Math.cos(i/N*PI)),e=Math.min(1,Math.min(x-l,r-x,y-y0,y1-y)/.5);f.push([x,y,wx(x,y)+t*(.55+.45*e)]);bk.push([x,y,wx(x,y)-.4])}R.push([...f,...bk.reverse()])}return loft(R,m,{crease:36})},
  onc=(p,g,x,y,e)=>{const h=F(p,x,y,wx(x,y)+e,[2,0,wx(x+1,y)-wx(x-1,y)],[0,2,wx(x,y+1)-wx(x,y-1)]);h.add(g);return h},
  pol=(p,x,y,e,c)=>{const g=onc(p,new T.Group,x,y,e);for(const s of [-1,1]){const a=[];for(let i=0;i<=14;i++)a.push([s*3.1+.7*Math.cos(i/7*PI),.7*Math.sin(i/7*PI)]);line(g,a,.18,0,c);line(g,[[s*3.1-.35,0],[s*3.1+.35,0]],.18,0,c);if(s>0)line(g,[[3.1,-.35],[3.1,.35]],.18,0,c)}line(g,[[-1.9,0],[-1,0]],.22,0,c);line(g,[[0,0],[1.9,0]],.22,0,c);dot(g,0,0,.4,0,c);const a=[];for(let i=0;i<=10;i++){const z=(50+260*i/10)*PI/180;a.push([Math.cos(z),Math.sin(z)])}line(g,a,.28,0,c)};
 cv.add(skin(o,1.1,blk));onc(cv,txt('DC IN',1.9,{color:emb}),-2.6,4.4,1.25);onc(cv,txt('8.4V',1.9,{color:emb}),-2.6,1.4,1.25);pol(cv,-2.6,-1.5,1.25,'#24282a');onc(cv,txt('AV OUT',1.9,{color:emb}),8.9,1.4,1.25);onc(cv,rb(9.6,4,.7,.9,blk,.2),6.7,-6.5,.9);pt('dcin',cv,{zoom:6});k.extra('open',cv,true);
 const op=new T.Group;d.add(op);op.add(skin(o.map(([x,y])=>[2.8+(x-2.8)*.95,2.4+(y-2.4)*.95]),.6,pn));k.jk=(r,m=nik)=>{const g=new T.Group;g.add(ring(r+2,r,1.1,m));g.add(cyl(r,.4,'#000'));return g};
 {const g=new T.Group;g.add(ring(3,2,1.1,nik));g.add(cyl(2,.3,'#000'));put(g,cyl(.75,1,nik),0,0,.1);onc(op,g,-4.5,-.8,.6);pt('dcin',g,{zoom:4.8});onc(op,txt('DC IN',1.7),.8,7.1,.85);onc(op,txt('8.4V',1.7),.8,4.7,.85);pol(op,1,2.3,.85,ink);const a=new T.Group;a.add(ring(3.2,1.75,1.1,nik));a.add(cyl(1.75,.4,'#000'));onc(op,a,8.9,-.3,.6);pt('avout',a,{zoom:4.8});onc(op,txt('AV\nOUT',1.35),11.2,4.9,.85)}k.extra('open',op)}
/* terminals in front of the hand */
{const d=G(R,-84,-8,43.1);d.rotation.y=.03;/* local x = 84 - u */
 const shp=[[-15.6,29.8],[-3,27.8],[10,26.6],[13.6,22],[14.6,14],[14.6,-24],[13,-28],[9,-30.5],[-3.5,-30.5],[-3.5,-13],[-5.5,-7],[-9,-4],[-15.6,-2.5]].reverse(),cv=new T.Group;d.add(cv);cv.add(plate(shp,1.3,blk,.5));const l=(s,x,y,h=1.9)=>put(cv,txt(s,h,{color:emb}),x,y+8,1.45);
 {const g=G(cv,-9.6,14,1.45),a=[];for(let i=0;i<=10;i++){const z=PI*i/10;a.push([1.5*Math.cos(z),1.5*Math.sin(z)])}line(g,a,.3,0,emb);for(const s of [1,-1])put(g,rb(.8,1.6,.05,.2,k.mat(emb),0),s*1.5,-.7,0)}l('MIC',2,6.2);{const g=G(cv,-9.6,6,1.45);line(g,[[-3,0],[3,0]],.3,0,emb);line(g,[[-1,0],[.5,1.3],[1.6,1.3]],.3,0,emb);line(g,[[-.5,0],[1,-1.3],[2,-1.3]],.3,0,emb)}l('HDMI',2,-2.2,2.3);l('REMOTE',1.9,-10.6);if(!XA30){put(cv,ring(7.4,6.6,.5,blk),4.2,-18.8,1.2);l('HD/SD\nSDI',4.2,-26.8,1.6)}pt('hdmi',cv,{zoom:6.5});k.extra('open',cv,true);
 const op=new T.Group;d.add(op);op.add(plate(shp.map(([x,y])=>[x*.97,y*.97]),.35,pn,.05));const add=(id,g,x,y,s,dx,dy,rot)=>{put(op,g,x,y+8,.3);pt(id,g,{zoom:4.8});if(s){const t=txt(s,1.5);if(rot)t.rotation.z=PI/2;put(op,t,x+dx,y+8+dy,.5)}};
 {const g=k.jk(1.75);add('phones',g,-8,13.4);const h=G(op,-11.2,25.4,.5),a=[];for(let i=0;i<=10;i++){const z=PI*i/10;a.push([1.2*Math.cos(z),1.2*Math.sin(z)])}line(h,a,.28);for(const s of [1,-1])put(h,rb(.7,1.3,.05,.2,k.mat('#dfe3e2'),0),s*1.2,-.6,0);add('mic35',k.jk(1.75),4,13.4,'MIC',4.8,-2.6)}
 {const o=(w,h,c,n)=>[[-w/2,h/2],[w/2,h/2],[w/2,h/2-n],[w/2-c,h/2-n-c],[w/2-c,-h/2],[-w/2+c,-h/2],[-w/2+c,h/2-n-c],[-w/2,h/2-n]].reverse(),g=new T.Group,i=new T.Group;i.rotation.z=-PI/2;g.add(i);i.add(plate(o(8.2,4.2,.7,1.3),1.2,met,.1));put(i,plate(o(7.1,3.1,.6,1),.1,k.mat('#000'),0),0,0,1.2);put(i,box(4.3,.8,.5,'#2b2d2f'),0,.2,1.2);add('usb',g,-8.5,1.2,'USB',-2,5.3);
  const h=G(op,-9.6,3.1,.5);line(h,[[-3,0],[2.9,0]],.28);const t=new T.Mesh(new T.CircleGeometry(.6*S,3),flat('#dfe3e2'));t.userData.ink=1;put(h,t,3,0,0);dot(h,-3,0,.55,0);line(h,[[-1.6,0],[-.5,1],[.7,1]],.24);dot(h,.8,1,.4,0);line(h,[[-.9,0],[.1,-1],[1.1,-1]],.24);line(h,[[1,-1],[1.5,-1]],.75)}
 {const hd=(w,h,e)=>[[-w/2,h/2-e*.2],[-w/2+e*.2,h/2],[w/2-e*.2,h/2],[w/2,h/2-e*.2],[w/2,-h/2+e],[w/2-e,-h/2],[-w/2+e,-h/2],[-w/2,-h/2+e]].reverse(),g=new T.Group,i=new T.Group;i.rotation.z=PI/2;g.add(i);i.add(plate(hd(11.6,4,1.4),1.2,met,.1));put(i,plate(hd(10.4,2.9,1.1),.1,k.mat('#000'),0),0,0,1.2);put(i,box(8.2,.7,.5,'#2b2d2f'),0,.1,1.2);add('hdmi',g,3.4,.3,'HDMI\nOUT',7,5);const t=new T.Mesh(new T.CircleGeometry(.8*S,3),flat('#dfe3e2'));t.userData.ink=1;put(op,t,0,8.3,.5)}
 {const p=plate([[-3.6,5.6],[7,5.6],[9.5,3],[9.5,-6.5],[-3.6,-6.5]].reverse(),.5,blk,.1);put(op,p,2.5,-4.9,.3);add('remote',k.jk(1.25),3.4,-12.9,'REMOTE',.8,-4.6);op.children.at(-2).position.z=.8*S;op.children.at(-1).position.z=1.05*S}
 if(!XA30){const g=new T.Group;put(g,cyl(6.4,.3,dk),0,0,0);g.add(cyl(6,.6,met,{seg:6}));g.add(k.tube(4.75*S,4.75*S,3.7*S,7*S,met));put(g,cyl(3.7,.2,'#0a0a0a'),0,0,.8);put(g,k.tube(2*S,2*S,1*S,5*S,k.mat('#f0f1ef')),0,0,.8);put(g,cyl(.65,5.5,gold),0,0,.8);for(const e of [-1,1]){const p=cyl(1,1.2,met);p.rotation.y=e*PI/2;put(g,p,e*4.5,0,5)}add('sdi',g,5,-27.2);const s=G(op,5,-19.2,.5);[...'HD/SD-SDI'].forEach((c,i)=>{const a=(-95+i*9.5)*PI/180,t=txt(c,1.4);t.rotation.z=a+PI/2;put(s,t,8*Math.cos(a),8*Math.sin(a),0)})}
 k.extra('open',op)}
/* ================= battery and its bay ================= */
{const bay=new T.Group;put(E,bay,-.2,-19.2,178.05);put(bay,rb(31.4,41,.3,.6,pn,.05),0,0,0);
 /* label with the serial number */
 const lab=k.mat('#c9cccc');const sn=new T.Group;put(bay,sn,5.5,-2,.3);sn.add(rb(4.6,28,.12,.4,lab,.02));put(sn,rb(12,12.5,.1,1,lab,.02),-7,2.5,0);{const s=txt('S/N',1.6,{color:'#111'});s.rotation.z=PI/2;put(sn,s,0,-11,.2)}pt('serial',sn,{zoom:5});
 for(const s of [-1,1])for(const y of [15,4.5,-12.5])put(bay,rb(1.6,5.5,3,.4,blk,.2),s*14.8,y,.3);{const c=G(bay,3,17.5,.3);c.add(rb(8.5,3.4,1.2,.4,dk,.1));for(let i=0;i<5;i++)put(c,box(.7,2.6,.4,gold),-3+i*1.5,0,1.1)}
 {const t=new T.Mesh(new T.CircleGeometry(.9*S,3),flat('#dfe3e2'));t.userData.ink=1;t.rotation.z=PI/2;put(bay,t,-1.5,11.6,.5);for(const x of [1.5,5])dot(bay,x,13.2,.5,.5);line(bay,[[1.5,13.2],[5,13.2]],.25,.45);put(bay,txt('BATTERY',1.7),-2.5,8.2,.5)}
 put(bay,rb(8,2,2,.4,blk,.2),0,-19.6,.3);pt('battery',bay,{zoom:7,n:[0,0,1]});k.extra('batt',bay);
 const bt=new T.Group;put(E,bt,-.2,-18.8,178.3);const bb=rb(30.7,39.4,40.2,1.6,k.mat('#141517',{roughness:.42}),.7);bt.add(bb);{const t=new T.Mesh(new T.CircleGeometry(1.1*S,3),flat('#9aa0a2'));t.userData.ink=1;t.rotation.z=PI/2;put(bt,t,0,17,40.25)}put(bt,ring(2,1.7,.05,k.mat('#6f7577')),0,-11,40.2);put(bt,txt('i',2.5,{color:'#6f7577'}),0,-11,40.35);put(bt,txt('Intelligent Li-ion Battery',1.6,{color:'#6f7577'}),0,-15.2,40.35);pt('battery',bt,{zoom:7,at:[0,0,30*S]});k.extra('batt',bt,true)}
/* ================= viewfinder ================= */
{const sec=(u,hw,y0,y1,r)=>rr(hw,(y1-y0)/2,r,7).map(([x,y])=>[x+.8,y+(y0+y1)/2,-u]);
 const v=loft([sec(192,19.3,4.6,30.8,4),sec(207,18.7,5,30.4,4),sec(213.5,18,5.4,30,4.5),sec(215.4,16.8,6.2,28.8,5)],blk,{crease:26});cam.add(v);pt('vf',v,{zoom:7.5,n:[.2,.3,-1],at:[0,18*S,-214*S]});
 for(const s of [1,-1]){const g=F(cam,.8+s*19.1,16,-203,[0,0,-s],[0,1,0]);g.add(plate([[-6,-5.4],[5.6,-6.4],[5.6,5.6],[-3,5.6],[-6,3.6]].map(([a,b])=>[a*s,b]).sort(()=>0),.5,blk,.2));put(g,rb(2.4,10,1.5,.8,blk,.4),s*7.4,-.5,-.2);pt('vf',g)}
 {const p=G(U,-.5,-208.6,30.4);put(p,txt('PULL',1.8,{color:emb}),0,0,.05);const t=new T.Mesh(new T.CircleGeometry(.8*S,3),flat(emb));t.userData.ink=1;t.rotation.z=-PI/2;put(p,t,0,-2.4,.05)}
 const n=loft([[215.2,1],[217.6,1]].map(([u,f])=>rr(15.8*f,10.6*f,6,8).map(([x,y])=>[x+.4,y+17.6,-u])),rub,{crease:30});cam.add(n);pt('vf',n);
 const f=F(cam,.4,17.6,-217.65,[-1,0,0],[0,1,0]);f.add(rb(22,16,.4,3,dk,.1));const le=G(f,0,0,.2);le.add(rb(15.5,11.5,.7,2,k.mat('#0d1016',{roughness:.08,metalness:.3}),.2));put(le,rb(10.5,8,.3,1.6,k.mat('#1b2338',{roughness:.03,metalness:.4}),.1),0,0,.7);pt('vf',le);
 /* dioptric lever, underneath */
 const dg=G(B,0,-209,-5.1);dg.add(rb(13.6,4.4,.5,1.2,blk,.15));put(dg,rb(12,3,.2,.8,dk,0),0,0,.45);const kn=G(dg,-1.6,0,.5);for(let i=0;i<4;i++)put(kn,box(.8,2.8,1,btn),-2.4+i*1.6,0,0);pt('diopter',dg,{zoom:5,n:[.3,-.7,1]});
 /* eye cup */
 const cup=off=>{const N=64,rows=[];for(let j=0;j<=12;j++){const t=j/12,r=[];for(let i=0;i<N;i++){const a=i/N*2*PI,c=Math.cos(a),s=Math.sin(a),n=2.6,b=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n),q=t<.85?t*.75:.64+(t-.85)*2.4,wx=19.2+6.5*q-off,wy=(s>0?13.4:12.6)+(s>0?5.5:3)*q*1-off*.9,len=(7.2+6.3*Math.abs(c)**2.2);r.push([wx*c*b+.4,17.6+wy*s*b,-(217+t*len)])}rows.push(r)}return rows};
 const o=cup(0),i=cup(1.2).reverse();const e=loft([...o,...i],rub,{c0:0,c1:0,crease:50});cam.add(e);pt('eyecup',e,{zoom:7,n:[.6,.2,-.6],at:[18*S,26*S,-224*S]});k.extra('bare',e,true)}
/* ================= top: shoe, handle mount, microphone ================= */
{const shoe=(g,w,l)=>{const s=new T.Group;put(s,box(w-1.2,l,.5,met),0,0,0);for(const x of [-w/2+.6,w/2-.6]){put(s,box(1.2,l,2.3,met),x,0,0);put(s,box(3.6,l,.8,met),x*.83,0,1.7)}for(const x of [-4.9,4.9])for(const y of [l*.27,-l*.27])put(s,cyl(1.2,.2,nik),x,y,.5);put(s,cyl(1.5,.25,'#101113'),0,l*.03,.5);put(s,cyl(1.1,.25,'#101113'),0,l*.36,.5);g.add(s);return s};k.shoe=shoe;
 const g=G(U,.5,-99.2,34.6);pt('shoe1',shoe(g,20.4,18),{zoom:5.5,n:[0,1,.2]});
 const h=G(U,.6,-191.2,36.3);h.rotation.x=-.18;put(h,rb(17,9.6,.6,1,met,.1),0,0,-.1);for(const x of [-4,4])for(const y of [-2.7,2.7])put(h,cyl(1.1,.2,nik),x,y,.5);pt('rearmount',h,{zoom:5.5});
 /* the two grilles of the microphone, bent over the housing */
 const m=new T.Group;for(const s of [1,-1]){const r0=32.55,W=s>0?[10.2,22.2]:[10.8,22.6],P=(w,u,r)=>{const x=-s*w;return [x,Math.sqrt(r*r-x*x),-u]};/* outline seen from above, front corner cut on the inside */
   const o=[[W[0],66.3],[W[1],66.3],[W[1],75.8],[W[0]+3.5,75.8],[W[0],71.5]];const cx=16,cy=71;const ln=(f,r)=>o.map(([w,u])=>[cx+(w-cx)*f,cy+(u-cy)*f]).flatMap((p,i,a)=>{const q=a[(i+1)%a.length];return [0,.25,.5,.75].map(t=>P(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,r))});
   m.add(loft([ln(1,r0+.45),ln(.9,r0+.45),ln(.9,r0+.1),ln(1,r0-.4),ln(1,r0+.45)],blk,{c0:0,c1:0,crease:20}));
   for(let i=0;i<8;i++)for(let j=0;j<6;j++){const w=W[0]+1.4+i*1.42+(j%2?.7:0),u=67.7+j*1.4;if(w>W[1]-1||(w-W[0])+(75.8-u)*.8<3.3)continue;const p=P(w,u,r0+.05),a=Math.atan2(p[1],p[0]),q=F(m,...p,[Math.sin(a),-Math.cos(a),0],[0,0,1]);q.add(cyl(.5,.1,'#000'))}}
 cam.add(m);pt('mic',m,{zoom:6.5,n:[.2,1,.2],at:[0,32*S,-71*S]})}
/* ================= underside ================= */
{const y=39.4;const p=plate([[-17,-85],[19,-85],[19,-180],[-17,-180]],.4,bd2,.1);put(B,p,0,0,y);pt('body',p);put(B,rb(24,25,.1,1.5,k.mat('#101113'),0),1,-99.5,y+.4);
 put(B,frame(17,33,.3,.5,2,blk),0,-130.5,y+.4);const th=(id,u,r,o)=>{const g=G(B,0,-u,y+.4);g.add(ring(r+1.2,r,.4,nik));g.add(cyl(r,.45,'#000'));if(o)for(let i=1;i<4;i++)g.add(ring(r-.1,r-.4,.46+i*.05,nik));if(id)pt(id,g,{zoom:6})};th('',122.5,2.5);th('tripod',135.7,3.175,1);
 for(const u of [117.2,120.7,124.2,128.8,132.4,136,140,143.8])for(const s of [1,-1]){const n=Math.abs(u-122.5)<3||Math.abs(u-135.7)<4;const len=n?3.4:6;put(B,rb(len,1.7,.3,.7,blk,.05),s*(7.6-len/2),-u,y+.4)}
 const g=G(B,0,-173.5,y+.35);g.add(frame(9.6,17,.5,.6,.8,blk));put(g,rb(8.6,16,.1,.4,dk,0),0,0,.05);const n=G(g,0,-1.5,0);n.add(rb(8.2,11.5,1.4,.6,btn,.2));for(let i=0;i<2;i++)put(n,box(5.5,.7,.4,blk),0,3.4-i*1.6,1.3);{const t=new T.Mesh(new T.CircleGeometry(.9*S,3),flat('#dfe3e2'));t.userData.ink=1;t.rotation.z=PI/2;put(n,t,0,-1.6,1.5)}pt('batrel',g,{zoom:5.5});const t=txt('BATTERY\nRELEASE',1.5);t.rotation.z=PI;put(B,t,12.2,-168.5,y+.55);{const a=G(B,6.3,-170,y+.55);line(a,[[0,3],[0,-3],[-.9,-1.4]],.3)}}
/* ================= handle unit ================= */
{const H=new T.Group;cam.add(H);k.extra('nohandle',H,true);const LH=F(H,0,0,0,[0,0,-1],[0,1,0]),RH=F(H,0,0,0,[0,0,1],[0,1,0]),UH=F(H,0,0,0,[-1,0,0],[0,0,1]);
 /* box in front: height above and below at each distance, half width */
 const HW=27.2,bt=[[27,63.5,71.5],[28.6,60.8,76],[31,57.4,79.2],[34,54.9,81.3],[37.5,53.2,84],[40,52.6,88.5],[42.5,52.3,92.3],[45,52.2,94.2],[50,52.1,94.6],[70,52.1,94.4],[77,52.1,93],[83,52.4,91.4],[86,53.4,90.8],[88.5,55.5,90.4],[91,59.5,90.1],[94,65,89.9],[98,71.5,89.5]],hwu=u=>at([[86,HW],[88.5,25.8],[91,22],[94,17],[98,12.4]],u);
 const bx=bt.map(([u,b,t],i)=>{const o=[],n=(t-b)/2,N=44,sh=at([[27,.6],[38,0],[45,1]],u),wt=at([[27,HW-1],[37,HW-2],[41,20],[45,17],[72,16],[88,13]],u);/* top is narrower than the sides */
  const side=y=>{const f=(y-b)/(t-b),v=u<37?0:sm((y-82)/9);const h=hwu(u);return h-v*(h-Math.min(h,wt))};
  for(let j=0;j<=10;j++){const f=j/10,y=b+(t-b)*f,rn=Math.min(4,(t-b)/3),e=Math.min(y-b,t-y),c=e<rn?rn-Math.sqrt(Math.max(0,rn*rn-(rn-e)**2)):0;o.push([side(y)-c,y])}
  const all=[...o,...o.slice().reverse().map(([x,y])=>[-x,y])];return all.map(([x,y])=>[x,y,-(u+(u<40?(Math.abs(x)/HW)**2.5*(40-u)/13*4.6:0))])});
 const box1=loft(fine(bx,2),blk,{crease:26});H.add(box1);pt('handle',box1,{zoom:13,n:[.6,.6,.2],at:[0,80*S,-110*S]});
 /* front: infrared light and tally lamp */
 {const g=F(H,0,0,0,[1,0,0],[0,1,0]),z=(x,y)=>-(at([[59,30],[60.8,28.9],[63.5,27.3],[68,26.9]],y)+(Math.abs(x)/HW)**2.5*4.6)+.35,W=[[-21,67.4],[13,67.4],[13,66],[11.5,60.4],[9,59.6],[-16,59.6],[-19,60.8],[-21,66]];
  const grid=(m,d,f=1)=>{const v=[],nx=20,ny=6,q=(i,j)=>{const y=59.7+7.7*j/ny,l=at([[59.6,-16],[60.8,-19],[66,-21],[68,-21]],y),r=at([[59.6,9],[60.4,11.5],[66,13],[68,13]],y),x=l+(r-l)*i/nx;return [x*S,y*S,(z(x,y)+d)*S]};for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const [a,b,c,e]=[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)];v.push(...a,...b,...c,...a,...c,...e)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();const o=new T.Mesh(ge,m);return o};
  const w=grid(k.mat('#0a0508',{roughness:.12,metalness:.2}),0),irg=new T.Group;irg.add(w);g.add(irg);pt('irlight',irg,{zoom:5.5,n:[0,0,1],at:[-4*S,63.5*S,-28*S]});const im=new T.MeshBasicMaterial({color:'#6a0f1c',toneMapped:false,transparent:true,opacity:0,depthWrite:false}),il=grid(im,.12);il.userData.ink=1;g.add(il);S1.push(s=>im.opacity=s.irl?.75:0);
  const m=new T.MeshBasicMaterial({color:'#3a1210',toneMapped:false}),t=new T.Group,q=cyl(1.3,.5,dk);q.material=m;q.userData.ink=1;t.add(q);t.add(ring(1.9,1.3,.5,blk));put(g,t,10.2,64.6,z(10.2,64.6)+.1);pt('tally',t,{zoom:4.5,n:[0,0,1]});S1.push(s=>m.color.set(s.rec&&s.tl!==false?'#ff2a1c':'#3a1210'))}
 /* accessory shoe */
 {const g=G(UH,0,-59.5,94.5);pt('shoe2',k.shoe(g,20.4,24),{zoom:6})}
 /* audio panel on the side of the screen */
 const lil='#dfe3e2',X=HW+.05,Lt=(s,x,y,h=1.7,o={})=>put(LH,txt(s,h,{color:lil,...o}),x,y,X+.55),Ln=(...q)=>line(LH,q,.28,X+.5,lil),Ld=(x,y)=>dot(LH,x,y,.5,X+.5,lil);
 {const o=[],arc=(cx,cy,rx,ry,a0,a1,n=10)=>{for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*PI/180;o.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)])}};arc(50,68,17.5,13.6,90,180);arc(50,68,17.5,13.6,180,270);o.push([85,54.4],[86.6,56],[86.6,80],[85,81.6]);const p=plate(o.reverse(),.45,pn,.1);put(LH,p,0,0,X-.05);pt('handle',p);line(LH,[[33.5,68],[86,68]],.3,X+.45,'#26282b');put(LH,frame(20,6.4,.15,.3,3,k.mat('#26282b')),63.5,68,X+.4)}
 for(const [x,y] of [[47.5,79.5],[72.2,79.5],[47.5,56.4],[72.2,56.4]])scr(LH,x,y,X+.35,1.4,nik);
 {const sw=(id,x,y,w,pos,f)=>{const g=G(LH,x,y,X+.4);g.add(frame(w,4.8,.35,.4,2.3,blk));put(g,rb(w-1,3.8,.1,1.8,dk,0),0,0,.02);const n=G(g);n.add(rb(4.4,3.8,1.3,1.4,btn,.2));put(n,box(.8,3.4,.15,nik),0,0,1.25);slide(id,g,n,pos,f,{zoom:4.5})};
  for(const [i,y,s] of [[0,72,1],[1,64.5,-1]]){sw('msrc'+(i+1),45,y,11,[[-3,0],[0,0],[3,0]],s=>({LINE:0,MIC:1,'48V':2})[s.msrc?.[i]]??1);const Y=y+s*3.2;Lt('LINE',37.8,Y);Ln([40.3,Y],[42.8,Y]);Ld(42.8,Y);Ld(45,Y);Ld(47.2,Y);Ln([47.2,Y],[49.7,Y]);Lt('MIC',44.8,Y+s*2);if(s>0){Lt('MIC',52,Y+2);Lt('+48V',52.5,Y)}else{Lt('MIC',52,Y);Lt('+48V',52.5,Y-2)}Lt(String(i+1),35.2,y-.2,1.9);Lt('INPUT',36.2,68+s*1.5,1.5)}
  for(const [i,y,s] of [[0,75.6,1],[1,60.7,-1]]){sw('sw'+(i+1),63,y,9.2,[[-1.9,0],[1.9,0]],s=>+(s.hsw?.[i]=='M'));const Y=y-s*3.1;Lt('A',57.8,Y);Ln([59.2,Y],[62.2,Y]);Ld(62.2,Y);Ld(64.2,Y);Ln([64.2,Y],[67.2,Y]);Lt('M',68.5,Y);Lt('CH'+(i+1),63.3,y+s*4,2)}
  sw('inp',63,68,9.2,[[-1.9,0],[1.9,0]],s=>+(s.inp===0||s.inp===false||s.inp==='0'||s.inp==='OFF'));Lt('ON',55.8,68,2);Lt('OFF',71,68,2)}
 for(const [n,y] of [[1,75.7],[2,61]]){const g=G(LH,81,y,X+.3),dd=new T.Group;dd.add(k.knob(6.3*S,1.8*S,{m:btn,n:44,mark:0}));put(dd,cyl(5.4,.1,dk),0,0,1.8);put(dd,ring(1.3,1,.1,blk),0,0,1.9);const tx=(s,a)=>{const q=a*PI/180,t=txt(s,1.5);t.rotation.z=q-PI/2;put(dd,t,3.8*Math.cos(q),3.8*Math.sin(q),2)};tx('MAX',55);tx('MIN',-55);for(const [a,l] of [[180,1.8],[153,1],[130,1],[108,1],[90,1],[207,1],[230,1],[252,1],[270,1]]){const q=a*PI/180,t=rb(a==180?1:.6,l,.05,.2,k.mat('#dfe3e2'),0);t.rotation.z=q-PI/2+(a==180?PI/2:0);put(dd,t,4.2*Math.cos(q),4.2*Math.sin(q),1.95)}g.add(dd);pt('dial'+n,g,{zoom:5});put(LH,rb(2.2,1.1,.1,.4,k.mat(lil),0),72.5,y,X+.5)}
 /* XLR inputs on the grip side */
 for(const [u,n] of [[46,1],[71.5,2]]){const g=G(RH,-u,67.2,HW),nm=k.mat('#8d8a83',{metalness:.7,roughness:.4});g.add(ring(11.6,10.6,1.6,nm));g.add(ring(10.6,9.2,.8,dk));put(g,cyl(9.2,.3,'#050506'),0,0,.05);g.add(ring(9.2,8,1.9,nm));put(g,cyl(8,.9,'#1c1e20'),0,0,.3);for(const [x,y] of [[-4,.2],[4,.2],[0,4.2]]){const h=G(g,x,y,1.2);h.add(ring(1.8,1.3,.3,k.mat('#3c3f42')));put(h,cyl(1.3,.1,'#000'),0,0,.05)}put(g,rb(4.4,2.8,.2,.3,k.mat('#101112'),0),0,-2.8,1.2);
  put(g,rb(5,4.6,2.2,.6,dk,.2),0,-10.6,0);put(g,rb(4.6,1.8,3,.5,nm,.2),0,-13.4,0);put(g,txt('INPUT '+n,2),-.6,12.7,.25);pt('xlr'+n,g,{zoom:5.5})}
 /* neck and front screw */
 const nk=loft([[66,78,92,12],[60,80,95,13],[56,81.5,99,13.5],[53.5,83,106,13.8],[52,83.5,109,14],[48.7,84.2,109,14],[48.4,85,108.3,13.4]].map(([y,a,b,w])=>rr(w,(b-a)/2,5,5).map(([x,z])=>[x,y,-((a+b)/2+z)])),blk,{crease:28});H.add(nk);pt('handle',nk);
 {const g=new T.Group,up=(o,y)=>{o.rotation.x=-PI/2;put(g,o,0,y,-98.5)};const sd=k.mat('#1b1d1f',{metalness:.5,roughness:.45});up(cyl(8.6,3,sd),45.8);up(cyl(13,3.2,sd),42.9);for(let i=0;i<54;i++){const a=i/27*PI,b=box(.75,3,.7,sd);b.rotation.y=-a;put(g,b,13.1*Math.cos(a),44.5,-98.5+13.1*Math.sin(a))}up(cyl(11.6,7.5,blk,{top:12.8}),35.7);H.add(g);pt('fscrew',g,{zoom:6,n:[1,.2,.2],at:[13*S,44*S,-98*S]})}
 /* grip bar */
 const hr=[[82,91.2,84,66,15],[88,90.3,91,70,14],[96,89.6,97,74.2,12.8],[104,89.2,104,75.2,12],[116,89.1,116,75.3,11.6],[140,89.2,140,75.5,11.5],[165,89.3,165,75.7,11.5],[180,89.2,179,75.5,11.5],[187,87.4,183,73.7,11.6],[193,83,186.3,69.5,11.8],[198.5,76,188.3,65,12],[202.3,69.5,189.1,62,12.4],[203.4,62,187.8,58.5,12.8],[201.5,54.5,184,54.2,13.2],[198.5,47.8,178.5,48.3,13.5],[197,42,174.8,42.5,13.8]];
 const rs=hr.map(([u0,y0,u1,y1,hw])=>{const D=Math.hypot(u1-u0,y1-y0),cu=(u0+u1)/2,cy=(y0+y1)/2,du=(u1-u0)/D,dy=(y1-y0)/D;return rr(hw,D/2,3,5).map(([x,q])=>[x,cy-dy*q,-(cu-du*q)])});
 const bar=loft(fine(rs,3),blk,{crease:28});H.add(bar);pt('handle',bar);
 for(const s of [1,-1]){const f=s>0?LH:RH,c='#26282b',Lq=(q,z)=>line(f,q.map(([a,b])=>[s*a,b]),.35,z,c);Lq([[110,84.6],[178,84.6],[186,83],[193,77],[199.4,65.5],[198,64],[193.5,64.2],[185,79],[178,79.8],[110,79.8],[109,82],[110,84.6]],12.15);Lq([[199,59],[194,59],[183,46],[183.5,44.6],[193.5,44.6],[199.5,58],[199,59]],13.7)}
 for(const x of [-5.5,5.5]){const g=F(H,x,55,-202.4,[-1,0,0],[0,.95,.35]);put(g,cyl(1.5,.2,'#000'),0,0,-.1)}
 /* rear foot with its two screws */
 {const ft=loft([[174.6,12],[177,13.5],[183,15],[188,16.5],[197,16.5]].map(([u,h])=>[[-h,30],[h,30],[h,34.5],[h-1.5,37.5],[Math.min(14.2,h),40],[13.7,44],[-13.7,44],[-Math.min(14.2,h),40],[-h+1.5,37.5],[-h,34.5]].map(([x,y])=>[x,y,-u])),blk,{crease:28});H.add(ft);pt('handle',ft);const g=new T.Group;for(const s of [1,-1]){const c=G(g,s*19.5,34.8,-190.7);c.rotation.z=-s*.55;const b=cyl(5.5,3,met);b.rotation.x=-PI/2;put(c,b,0,2,0);for(let i=0;i<34;i++){const a=i/17*PI,q=box(.5,2.7,.5,nik);put(c,q,5.5*Math.cos(a),3.5,5.5*Math.sin(a))}put(c,box(9.5,.12,1.2,'#26282b'),0,5.05,0);const sf=cyl(3.5,4,blk);sf.rotation.x=-PI/2;put(c,sf,0,-2,0)}H.add(g);pt('rscrews',g,{zoom:6.5,n:[.6,.8,-.2],at:[19.5*S,38*S,-190*S]})}
 /* zoom rocker, START/STOP and its lock */
 {const t=F(H,0,91.25,-92.5,[-1,0,0],[0,.13,1]);{const p=plate([[-13,10],[13,10],[20,5],[21,-6],[14,-12],[-12,-12]].reverse(),3,blk,.6);put(t,p,0,0,-2.7);pt('handle',p)}
  const g=G(t,-5.5,-1,.3);g.add(frame(6.6,18.5,.5,.7,1.2,blk));put(g,rb(5.2,17,.1,.6,dk,0),0,0,.02);const r=G(g);r.add(rb(4.6,16,1,.8,btn,.4));for(const y of [-6.9,6.9])put(r,box(4.5,1.8,1.5,btn),0,y,.2);pt('hzoom',g,{zoom:5});S1.push(s=>{r.rotation.x=-(s.zd||0)*.04});put(t,txt('T',1.9),-10.8,3.5,.45);put(t,txt('W',1.9),-10.8,-6.5,.45);
  const c=G(t,9.5,-2,.3);c.add(ring(6.8,5.2,1,blk));const b=G(c);b.add(cyl(4,2.2,red,{top:3.5}));pt('hrec',c,{zoom:4.8});const v=G(c);v.add(ring(6.2,4.9,1.6,btn));const a=G(v);put(a,rb(3.6,5.5,1.9,.8,btn,.3),0,7.6,0);for(let i=0;i<4;i++)put(a,box(.35,4.2,.3,blk),-1.1+i*.75,7.9,1.8);pt('hlock',v,{zoom:4.8});S1.push(s=>{v.rotation.z=s.lock?-2.4:-.95});put(t,txt('START/\nSTOP',1.4),4.5,7.2,.45);const l=G(t,8.5,-10.8,.45);put(l,rb(2,1.5,.05,.2,k.mat('#dfe3e2'),0),0,0,0);line(l,[[-.65,.7],[-.65,1.6],[.65,1.6],[.65,.7]],.3);dot(l,3,1.5,.4)}
/* ================= microphone holder ================= */
 const m=new T.Group,CW=71,CY=115.5,z0=-77,D=28.6;H.add(m);k.extra('bare',m,true);
 {const g=G(m,-CW,CY,z0);g.add(k.tube(18*S,18*S,14.3*S,D*S,blk));for(let i=0;i<12;i++){if(i%6==0||i%6==5&&0)continue;const a=i/12*2*PI,b=rb(1.3,4,D-3,.5,rub,.2);b.rotation.z=a+PI/2+.45;put(g,b,12.9*Math.cos(a),12.9*Math.sin(a),1.5)}for(const s of [1,-1])put(g,box(4.2,.5,D+.2,dk),s*16.1,0,D/2);
  const hp=cyl(1.5,D-1,btn);put(g,hp,-18.7,0,.5);{const p=cyl(.7,.2,nik);put(g,p,-18.7,0,D-.5)}
  /* ear with the lock screw */
  const lug=loft([[116.3,1],[119,0],[123.5,0],[125.5,1.5]].map(([y,e])=>[[-55,-77],[-30+e+(y>120?2:0),-77],[-30+e+(y>120?2:0),-48.5],[-55,-48.5]].map(([x,z],i)=>{const n=y>118?sm((y-118)/8)*7:0;return [i==1||i==2?x-n:x,y,z+(i==1||i==0?n*.9:-n*.9)]})),blk,{crease:28});m.add(lug);
  const sg=new T.Group;put(m,sg,-39,120,-65.6);const st=cyl(3.2,10,nik),kn=cyl(4.5,6.8,met);st.rotation.x=kn.rotation.x=-PI/2;put(sg,st,0,3.5,0);put(sg,kn,0,9,0);for(let i=0;i<34;i++){const a=i/17*PI;for(let j=0;j<5;j++)put(sg,box(.5,.9,.5,nik),4.45*Math.cos(a+j*.09),9.7+j*1.35,4.45*Math.sin(a+j*.09))}pt('micscrew',sg,{zoom:5.5,n:[.5,.3,1],at:[0,10*S,0]});
  /* arm between the ring and the box */
  const arm=loft([[116,-55,-21],[111,-54,-19],[104,-35,-15],[98,-31,-11.5],[95.5,-33,-11]].map(([y,a,b])=>[[a,y,-76.5],[b,y,-76.5],[b,y,-48],[a,y,-48]]),blk,{crease:30});m.add(arm);const fo=loft([[45,1],[46.5,0],[79,0],[80.5,1]].map(([u,e])=>zz([[-33+e,82.5],[-25,82.5],[-19,90],[-12,93.5],[-12,95.9-e],[-31,95.9-e],[-33+e,94]],u)),blk,{crease:28});m.add(fo);for(const u of [52,73]){const q=G(m,-33,88,-u);q.rotation.y=-PI/2;scr(q,0,0,0,2.4,nik)}
  pt('micholder',m,{zoom:8,n:[-.5,.3,1],at:[-60*S,112*S,-55*S]});
  /* clamp for the microphone cable: two open hooks under the ring */
  const cl=new T.Group;m.add(cl);put(cl,rb(5,3,13,.6,blk,.2),-65,96,-69);for(const s of [1,-1]){const p=[];for(let i=0;i<=12;i++){const a=(s>0?200:-20)*PI/180+(s>0?1:-1)*i/12*230*PI/180;p.push([-65+s*4.6+3.3*Math.cos(a),92.7+3.3*Math.sin(a),-62.5])}for(const z of [-3,0,3])tube(cl,p.map(([x,y,q])=>[x,y,q+z]),.8,blk)}pt('micclamp',cl,{zoom:5.5,n:[-.2,0,1]})}}
/* ================= grip belt ================= */
{const b=new T.Group;cam.add(b);k.extra('bare',b,true);const le=k.mat('#121315',{roughness:.45}),web=k.mat('#0c0d0e',{roughness:.95});
 const W=u=>at([[98,55],[104,62.5],[112,67],[122,71],[135,75],[150,77],[165,77.8],[178,77],[186,74]],u),top=[[98,-6],[103,-2],[112,2],[122,4.5],[135,6],[150,6],[165,3.5],[178,-1],[186,-6]],bot=[[98,-24],[103,-31],[112,-37],[122,-41],[135,-43.5],[150,-43.5],[165,-40],[178,-33],[186,-25]];
 const mk=top.map(([u,y],i)=>{const [U1,v]=bot[i],w=W(u);return [[u,y,w-4.5],[u,y+1,w-2],[u,y,w-.3],[u,y-4,w+.7],[(u+U1)/2,y*.65+v*.35,w+1.4],[(u+U1)/2,y*.35+v*.65,w+1.4],[U1,v+4,w+.7],[U1,v,w-.3],[U1,v-1,w-2],[U1,v,w-4.5],[U1,v*.65+y*.35,w-3.5],[U1,v*.35+y*.65,w-3.5]].map(([q,yy,ww])=>[-ww,yy,-q])});b.add(loft(fine(mk,3),le,{crease:40}));
 for(const [t,f] of [[top,-3],[bot,3]])tube(b,t.slice(1,-1).map(([u,y])=>[-(W(u)+.55),y+f,-u]),.3,k.mat('#232527'));
 const st=(q,h)=>b.add(loft(q.map(([u,y,ww])=>[[u,y+h/2,ww],[u,y+h/2,ww+1.3],[u,y-h/2,ww+1.3],[u,y-h/2,ww]].map(([a,c,d])=>[-d,c,-a])),web,{crease:40}));
 /* front end of the belt goes through a metal eye in the grip */
 st([[98,-13,50],[93,-12.5,52.5],[88,-12,50.5],[86.5,-12,46]],13);tube(b,[[-43,-5,-94],[-49.5,-5,-94],[-49.5,-20,-94],[-43,-20,-94]],.8,met);
 st([[182,-13,73],[188,-11.5,71],[195,-10,66.5],[198,-9.5,63]],13);
 pt('belt',b,{zoom:10,n:[-1,.1,.1],at:[-77*S,-18*S,-140*S]});
}
/* the area that p. 127 marks with a dashed circle: keep it free when Wi-Fi is on */
{const g=F(cam,-26,39.2,-150,[-1,0,0],[0,0,1]);for(let i=0;i<14;i++){const a=i/14*2*PI,o=box(3.4,1.1,.5,flat('#e8b23a'));o.rotation.z=a+PI/2;put(g,o,12*Math.cos(a),12*Math.sin(a),0)}k.extra('ant',g);pt('wifi',g,{zoom:6,n:[-.2,1,-.35]})}
/* ================= wireless controller WL-D89, traced from the drawing on p. 20; its size is not in the manual, so it was judged by eye ================= */
{const R0=new T.Group;R0.position.set(4.5,-2.08,3.2);R0.rotation.set(-.12,.62,0,'YXZ');k.scene.add(R0);k.extra('wl',R0);
 const X=x=>(x-265)*.1064,Y=y=>(443-y)*.1064,bd=k.mat('#1b1c1e',{roughness:.6}),fc=k.mat('#101113',{roughness:.5}),bt=k.mat('#5d6264',{roughness:.6}),mk='#e8ebea',sh=(w,h,r,n=8)=>rr(w/2,h/2,r,n);
 const body=loft([[0,2.2],[1.2,.6],[2.5,0],[7,0],[8.4,.7],[9,2]].map(([z,e])=>sh(45-2*e,85.5-2*e,11-e*.6).map(([x,y])=>[x,y,z])),bd,{crease:26});R0.add(body);pt('wl',body,{zoom:6,n:[0,0,1]});
 put(R0,plate([[X(92),Y(150)],[X(92),Y(590)],[X(110),Y(628)],[X(150),Y(648)],[X(265),Y(657)],[X(380),Y(648)],[X(420),Y(628)],[X(439),Y(590)],[X(439),Y(150)],[X(425),Y(105)],[X(385),Y(86)],[X(265),Y(79)],[X(145),Y(86)],[X(105),Y(105)]],.3,fc,.1),0,0,8.9);
 const P=(id,x,y,o)=>{const g=G(R0,X(x),Y(y),9.1);o.forEach(q=>g.add(q));pt(id,g,{zoom:3.6,n:[0,0,1]});return g},L=(s,x,y,h=1.9)=>put(R0,txt(s,h,{color:mk}),X(x),Y(y),9.3),pill=(w,h)=>rb(w,h,1.3,h/2-.05,bt,.2);
 {const g=P('wrec',158,202,[cyl(3.6,1.4,bt)]);put(g,ring(2.2,1.9,.15,k.mat('#25282a')),0,0,1.35)}L('START/\nSTOP',158,139,1.6);P('wphoto',266,202,[cyl(3.6,1.4,bt)]);L('PHOTO',266,154);
 {const z=new T.Group;R0.add(z);for(const [s,y0,y1] of [['T',168,282],['W',308,420]]){const g=G(z,X(374),Y((y0+y1)/2),9.1);g.add(rb(7.6,12,1.5,2.2,bt,.3));put(g,txt(s,3.6,{color:mk}),0,0,1.7)}pt('wzoom',z,{zoom:4,n:[0,0,1],at:[X(374)*S,Y(294)*S,10*S]})}L('ZOOM',374,154);
 P('windex',157,310,[pill(8.3,4.4)]);{const g=G(R0,X(158),Y(270),9.3);line(g,[[-1.5,-1.2],[1.3,-1.2],[1.3,1],[-1.5,1],[-1.5,-1.2]],.22,0,mk);const t=new T.Mesh(new T.CircleGeometry(.65*S,3),flat(mk));t.userData.ink=1;put(g,t,-.2,-.1,0);for(const e of [-1,1])line(g,[[e*2.3,e*1.2],[e*3,0],[e*2.5,-e*1.2]],.25,0,mk)}
 P('wmenu',267,310,[pill(8.3,4.4)]);L('MENU',266,275);P('wdisp',157,399,[pill(8.3,4.4)]);L('DISP.',158,362);
 {const n=new T.Group;R0.add(n);for(const [x,y,a] of [[267,393,0],[168,482,1],[267,570,2],[365,482,3]]){const g=G(n,X(x),Y(y),9.1);g.rotation.z=a*PI/2;const o=[[-4.2,-2.9],[4.2,-2.9],[4.3,-2.3],[.7,3.7],[-.7,3.7],[-4.3,-2.3]];g.add(plate(o,1.3,bt,.2));line(g,[[-1.7,-1.3],[1.7,-1.3],[0,1.7],[-1.7,-1.3]],.2,1.55,mk)}pt('wnav',n,{zoom:4,n:[0,0,1],at:[X(267)*S,Y(482)*S,10*S]})}
 {const g=P('wset',267,482,[pill(8.3,4.2)]);put(g,rb(5,1.7,.3,.8,bt,.1),0,0,1.3)}L('SET',267,447);
 for(const [id,x,e] of [['wstop',158,1],['wplay',375,-1]]){const o=[];for(let i=0;i<=10;i++){const a=PI/2+PI*i/10;o.push([e*(-1.9+2.2*Math.cos(a)),2.2*Math.sin(a)])}o.push([e*4.1,-2.2],[e*4.1,2.2]);if(e<0)o.reverse();P(id,x,575,[plate(o,1.3,bt,.2)])}
 put(R0,(()=>{const b=box(1.7,1.7,.05,k.mat(mk));return b})(),X(158),Y(538),9.2);{const g=G(R0,X(375),Y(538),9.3),t=new T.Mesh(new T.CircleGeometry(1.1*S,3),flat(mk));t.userData.ink=1;put(g,t,-1.7,0,0);line(g,[[-.2,-1],[.5,1]],.2,0,mk);for(const x of [1.5,2.5])line(g,[[x,-.7],[x,.7]],.55,0,mk)}}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
};
