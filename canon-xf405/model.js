/* Canon XF405 and XF400: 3D model. The manual gives the outer sizes (p. 173, 174) but no dimension drawing, so everything between was measured:
   the button side, top and hood in the maker's straight-on photos (dealer Adorama, 3.98 pixels per mm), the grip side, rear and underside in the part drawings on p. 13 to 16 (3.2 to 3.6 pixels per mm).
   Lens, button side, handle and microphone holder are the same as on the XA55, so they come from that model. The grip side, screen, connectors, vents, card slots, battery and strap are new.
   Scale: 1 unit = 27.8 mm (S = 0.036 units per mm). u = distance behind the front of the lens hood, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the screen is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XF405_BUILD=(k,model)=>{
const XF400=model=='xf400';
const T=k.T,S=.036,PI=Math.PI;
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
const cam=G(k.scene,0,-52,132);
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* side with the screen: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* grip side: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 U=F(cam,0,0,0,[-1,0,0],[0,0,1]),        /* top, read from behind: local x = w, y = -u, z = height */
 B=F(cam,0,0,0,[1,0,0],[0,0,1]);         /* underside: local x = x, y = -u, z = -height */
const pt=(id,o,x)=>k.part(id,o,x),S1=[];/* S1: things that follow the practice screen */
const sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
/* rounded outline between straight sides: list of [angle in degrees, distance from the centre] */
const conv=(cx,cy,pl,p=14,n=72)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI;let s=0;for(const [d,q] of pl){const c=Math.cos(a-d*PI/180);if(c>0)s+=(c/q)**p}const r=s**(-1/p);return [cx+r*Math.cos(a),cy+r*Math.sin(a)]});
const zz=(p,u)=>p.map(([x,y])=>[x,y,-u]);
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+.9,r+.1,.5,o.rim||blk));const b=G(g);b.add(cyl(r,1.2,btn,{top:r-.35}));if(s){const t=txt(s,o.h||2.4,{color:o.c||'#050607'});put(b,t,0,0,1.32)}return g};

/* ================= lens, ring and lens housing ================= */
{const bar=lathe(cam,[[50,31],[50,35.8],[56.6,35.8],[56.7,35],[68.4,35],[68.5,35.6],[75,35.9]],bd2);pt('lens',bar,{zoom:9,n:[.3,.3,1],at:[0,20*S,-52*S]});
 const rg=k.mat('#18191b',{roughness:.7}),zr=G(cam);lathe(zr,[[56.8,35],[56.8,36.8],[57.4,37.2],[57.4,36],[67.6,36],[67.6,37],[68.4,36.6],[68.4,35]],rg);
 for(let i=0;i<40;i++){const a=i/40*2*PI,g=F(zr,36.6*Math.cos(a),36.6*Math.sin(a),-62.5,[-Math.sin(a),Math.cos(a),0],[0,0,1]);put(g,rb(4.5,10,1.4,.8,rg,.4),0,0,-.7)}
 pt('ring',zr,{zoom:7.5,n:[1,.25,.35],at:[37*S,5*S,-62*S]});S1.push(s=>{zr.rotation.z=(s.zd||0)*.12});
 /* index mark for the hood */
 {const g=F(cam,0,35.85,-54,[-1,0,0],[0,0,1]);put(g,box(1,3,.1,'#dfe3e2'),0,0,0)}
 lathe(cam,[[50,31],[50.8,30.4],[50.8,29],[53,28.6],[53,26.5],[56,26],[56,23.4],[60,23.4]],k.mat('#0b0c0e',{roughness:.4}));
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,opacity:op}));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(23.4,.3,'#020304'),0,0,-61);for(const [r,c,h,u,o] of [[10,'#6d7a2c',2.4,60.5,.5],[16,'#2f6b55',3.5,60,.3],[23.2,'#2f5a4c',5.5,58.6,.3]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]})}

/* ================= lens hood with barrier ================= */
{const N=9,rs=(a,b,r)=>rr(a,b,r,N),u0=(x,y)=>1+15.5*sm((Math.abs(x)-33)/20)*(1-.0*y),rim=(a,b,r,d=0)=>rs(a,b,r).map(([x,y])=>[x,y,-(u0(x*57.7/a,y)+d)]),h=new T.Group;
 const out=[rim(57.7,44.6,15),zz(rs(55.4,44.8,18),24),zz(rs(53.4,44.5,19),29),zz(rs(49.7,43.6,22),36),zz(rs(45.6,42.3,26),42.5),zz(rs(42.4,40.8,31),47.5),zz(rs(40.6,39.4,36),50.5),zz(rs(36.6,36.6,36.59),52.3)],
  inn=[zz(rs(35.9,35.9,35.89),52.3),zz(rs(35.9,35.9,35.89),45.5),zz(rs(30.5,23.5,4),45.4),zz(rs(30.8,23.8,4),44.5),zz(rs(51,38.5,9),23.5),rim(55.6,42.5,13,.6),rim(56.8,43.8,14.3,-.15)];
 h.add(loft([...out,...inn,out[0]],blk,{c0:0,c1:0,crease:26}));
 for(let i=0;i<10;i++){const t=(i+.4)/10,a=51-20.2*t,b=38.5-14.7*t,u=23.5+21*t,o=rs(a,b,9-5*t),q=rs(a-.9,b-.7,8.2-5*t);h.add(loft([zz(o,u-.3),zz(q,u-.2),zz(q,u+.7),zz(o,u+.9)],dk,{c0:0,c1:0}))}
 /* the two leaves of the barrier, open */
 for(const s of [1,-1]){const g=G(h,0,s*(s>0?26:-28)*1,-34);g.position.y=s*31.5*S;g.rotation.x=-s*.56;g.add(box(54,.9,23,bd2));for(let i=0;i<11;i++)put(g,box(52,.35,.8,blk),0,-s*.55,-10+i*2)}
 pt('hood',h,{zoom:12,n:[.5,.25,1],at:[40*S,30*S,-10*S]});cam.add(h);k.extra('bare',h,true);
 /* barrier switch, on the side of the screen */
 const sg=F(cam,49.9,-3.2,-36.5,[-.62,0,-1],[0,1,0]);const bs=new T.Group;bs.add(frame(12.6,17.4,.9,.6,1.5,blk));put(bs,rb(11.4,16.2,.2,1,dk,0),0,0,.1);const kn=G(bs);kn.add(rb(11,8,1.7,.8,btn,.3));for(let i=0;i<4;i++)put(kn,box(10.4,.8,.6,blk),0,-2.3+i*1.5,1.6);sg.add(bs);put(sg,txt('CLOSED',1.9,{color:emb}),0,11.6,.35);put(sg,txt('OPEN',1.9,{color:emb}),0,-11.2,.35);put(sg,plate(rr(8,15.5,2).reverse(),.25,blk,.1),0,0,0);
 slide('barrier',bs,kn,[[0,-3.6]],()=>0,{zoom:6});k.extra('bare',sg,true);
 /* release button, on the grip side */
 const rb1=F(cam,-44.3,0,-44.5,[.75,0,1],[0,1,0]),q=new T.Group;q.add(rb(4.6,16,2.4,1,btn,.4));for(const x of [-.7,.7])put(q,box(.4,7,.2,dk),x,0,2.35);rb1.add(q);pt('hoodrel',q,{zoom:5.5});k.extra('bare',rb1,true)}
/* ================= body ================= */
const lpl=(u)=>{/* straight sides of the housing at distance u: [angle, distance from the lens axis] */
 const f=sm((u-73)/17),xr=at([[74,35.8],[92,35],[100,34.5],[103,31],[230,31]],u),yt=at([[74,35.9],[92,36.2],[180,36.2],[205,37.5],[228,34]],u),sh=at([[74,35.9],[92,42],[103,39.2],[205,39.2],[222,38.5],[230,35]],u),yb=at([[74,36.5],[90,47.7],[230,47.7]],u),lc=at([[74,36.5],[90,54],[230,56.5]],u);
 return {f,pl:[[0,xr],[42,sh],[90,yt],[180,29],[270,yb],[315,lc]]}};
const bsec=u=>{const {f,pl}=lpl(u),q=conv(0,0,pl,18);return q.map(([x,y],i)=>{const a=i/72*2*PI,r=Math.hypot(x,y),g=36+(r-36)*f;return [g*Math.cos(a),g*Math.sin(a),-u]})};
{const main=loft([68.5,72,75,78,81,84,87,90,94,98,100,101.5,103,106,120,150,180,195,205,209].map(bsec),blk,{crease:26});cam.add(main);pt('body',main,{zoom:12,n:[1,.35,.35],at:[33*S,-46*S,-150*S]});
 /* right and left of the battery, and above it */
 const col=[[209,0],[219,.2],[224,1.2],[227,3.2],[228.3,5.5]].map(([u,e])=>zz(conv(23.3,-16,[[0,7.7-e],[180,7.7-e*.3],[90,42-e],[270,31.5-(u>212?(u-212)*.55:0)-e*.4]],16),u));const c1=loft(col,blk,{crease:28});cam.add(c1);pt('body',c1);
 const tp=[[209,0],[222,0],[227,1.5],[230,4]].map(([u,e])=>zz(conv(0,19,[[0,30.8-e],[42,28-e],[90,16.5-e*.6],[180,29],[270,16]],16),u)),t1=loft(tp,blk,{crease:28});cam.add(t1);pt('body',t1);
 /* raised strip on top with the shoe */
 const st=[[92,.5,35.8],[95,6,36.5],[99,10.5,36.9],[106,12.5,37.1],[150,12.5,37.1],[175,12.7,37.7],[196,13,40]].map(([u,w,t])=>[[-w-1.2,30],[w+1.2,30],[w+.6,t-.8],[w,t],[-w,t],[-w-.6,t-.8]].map(([x,y])=>[x,y,-u]));const s1=loft(st,blk,{crease:30});cam.add(s1);pt('body',s1);
 for(let i=0;i<5;i++)put(cam,box(.9,.5,17,bd2),-6.5+i*3.25,37.2,-145);
 /* housing of the viewfinder, with the rear mount for the handle */
 const md=[[186,17,36.8],[194,21,40],[200,22.5,42.2],[208,22.8,42.7],[216,22.5,42.5],[222,21.8,41],[228,20.5,37.8],[231,19.6,34.5]].map(([u,w,t])=>zz(conv(0,18,[[0,w],[180,w],[90,t-18],[45,(w+t-18)*.707-2.6],[135,(w+t-18)*.707-2.6],[270,14]],16),u));const m1=loft(md,blk,{crease:28});cam.add(m1);pt('vf',m1,{zoom:7,n:[.3,.35,-1],at:[0,25*S,-240*S]})}
/* how far the housing reaches to the side at (u, y), and a label that lies on it */
const sx=(u,y)=>{const r=bsec(u);let m=0;r.forEach((a,i)=>{const b=r[(i+1)%r.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])m=Math.max(m,a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))});return m},
 onb=(o,u,y,d=.3)=>{const g=F(cam,sx(u,y),y,-u,[sx(u+3,y)-sx(u-3,y),0,-6],[sx(u,y+1.5)-sx(u,y-1.5),3,0]);put(g,o,0,0,d);return g};
const lx=p=>p/6.79,ly=p=>(1111-p)/6.79; /* places in the photo of the button side */
/* ================= front part of the button side ================= */
{/* ND FILTER */
 const g=onb(new T.Group,lx(569),ly(1045),0);put(g,plate(rr(5.5,11.3,5.4).reverse(),.5,blk,.2),0,0,-.1);const w=ring(1,.9,.1,blk);
 for(const [y,s,id] of [[6.3,'+','ndplus'],[-6.3,'\u2212','ndminus']]){const b=rnd(g,0,y,.35,3.3,'');put(b,txt(s,3,{}),0,0,1.32);pt(id,b,{zoom:5})}
 onb(txt('ND FILTER',2),lx(604),ly(954),.25);{const c=onb(new T.Group,lx(503),ly(944),0);scr(c,0,0,0,1.3,bd2)}
 /* FOCUS / ZOOM switch */
 const f=onb(new T.Group,lx(558),ly(1198),0);f.add(frame(13,6.6,.6,.6,3.2,blk));put(f,rb(11.8,5.4,.2,2.6,dk,0),0,0,.05);const n=G(f);n.add(rb(7.6,5,1.3,2.4,btn,.3));for(const x of [-1.2,0,1.2])put(n,box(.6,4,.5,x?blk:nik),x,0,1.2);slide('ringsw',f,n,[[-1.9,0],[1.9,0]],s=>+(s.ring=='Z'),{zoom:5.5,n:[1,.05,.25]});
 onb(txt('FOCUS',2),lx(523),ly(1153),.25);onb(txt('ZOOM',2),lx(595),ly(1153),.25);for(const p of [552,564]){const d=onb(new T.Group,lx(p),ly(1168),.1);dot(d,0,0,.45,.15)}
 /* CUSTOM button and dial */
 const cb=onb(new T.Group,lx(640),ly(1284),0);pt('custbtn',rnd(cb,0,0,0,4,''),{zoom:5});onb(txt('CUSTOM',2),lx(568),ly(1257),.25);
 const cd=G(cam,28.5,-36.5,-79),whl=G(cd);whl.add(put(whl,cyl(6.7,9.5,dk),0,0,-4.7));for(let i=0;i<30;i++){const a=i/30*2*PI;for(let j=0;j<5;j++){const b=box(.9,.7,1.3,btn);b.rotation.z=a;put(whl,b,6.75*Math.cos(a+(j%2)*.1),6.75*Math.sin(a+(j%2)*.1),-3.7+j*1.85)}}pt('custdial',cd,{zoom:5,n:[1,-.1,.6],at:[7*S,0,0]});
 const ck=loft([[84.5,1],[85.5,0],[92,0]].map(([u,e])=>zz(conv(27,-36,[[0,8.5-e],[90,9-e],[180,14],[270,11.5-e],[315,12.5-e]],14),u)),blk,{crease:30});cam.add(ck);pt('body',ck)}
/* ================= hinge and the wall behind the screen ================= */
const XW=31.05;
{const wl=plate([[108,23.8],[208,23.8],[216,20.5],[224,13],[227,7.5],[227,-31],[222,-37.5],[216,-40.5],[108,-40.5]].reverse(),.6,k.mat('#0c0d0f',{roughness:.7}),.15);put(L,wl,0,0,XW-.35);pt('body',wl);const X=XW+.27;
 /* hollow for the hinge, with round ridges */
 for(let i=0;i<4;i++){const p=[];for(let j=0;j<=20;j++){const a=-PI/2+j/20*PI;p.push([109+(23.5-i*1.7)*Math.cos(a)*.92,-8+(30.5-i*1.7)*Math.sin(a)])}line(L,p,.7,X,i%2?'#1c1e20':'#050506')}
 put(L,rb(8,8.5,.3,1,dk,.1),114,-7,X);
 for(const [x,y] of [[122.5,21],[151,20.5],[189,17],[151,-8],[122.5,-36.5],[151,-37],[189,-37.5],[220.5,9],[220.5,-16]])scr(L,x,y,X,1.5,nik);
 const Lw=(s,x,y,h=2,o={})=>put(L,txt(s,h,o),x,y,X+.15);
 pt('b3',rnd(L,213.4,3.5,X,3.3,3),{zoom:5});Lw('PRE REC',208.5,10.3);pt('b4',rnd(L,213.4,-9.5,X,3.3,4),{zoom:5});pt('disp',rnd(L,213.4,-23.3,X,3.3,''),{zoom:5});Lw('DISP',213,-17.2);Lw('BATT.\nINFO',210.5,-31.5,1.9);
 {const g=G(L,213.4,-2.8,X+.1);line(g,[[-1.9,-1],[1.7,-1],[1.9,-.6],[1.9,.8],[1.6,1.1],[-1.6,1.1],[-1.9,.8],[-1.9,.1]],.3);line(g,[[-1.9,0],[.6,0]],.3);line(g,[[0,.7],[.8,0],[0,-.7]],.3)}
 put(L,rb(1.3,17,.4,.6,blk,.1),206.5,-9,X);
 const g=G(L,199.4,-12.8,X);g.add(frame(6,18,.6,.8,1.2,blk));put(g,rb(4.6,16.6,.2,.6,dk,0),0,0,0);const n=G(g);n.add(rb(4.3,8,1.1,.5,btn,.2));for(let i=0;i<3;i++)put(n,box(4,.55,.6,blk),0,-1.3+i*1.3,1);slide('irsw',g,n,[[0,-4.1],[0,4.1]],s=>+!!s.ir,{zoom:5.5});Lw('INFRARED',195,1.7);Lw('ON',191,-7.8);Lw('OFF',190.5,-17);for(const y of [-7.8,-17])dot(L,194.5,y,.42,X+.1);
 /* arm of the hinge, fixed to the body */
 for(const [y0,y1] of [[14,24.4],[-40.4,-27.5]]){const a=loft([[101.6,3.5],[102.5,1],[105,0],[109.5,0]].map(([u,e])=>[[28,y0+(y0<0?e*.8:0)],[40.5-e,y0+(y0<0?e*.8:0)],[40.5-e,y1-(y1>0?e*.8:0)],[28,y1-(y1>0?e*.8:0)]].map(([x,y])=>[x,y,-u])),blk,{crease:30});cam.add(a);pt('lcd',a,{zoom:8.5,n:[.12,.12,-1],at:[93*S,-8*S,-112*S],az:0})}
 const hb=cyl(3.6,41,blk);hb.rotation.x=-PI/2;put(cam,hb,36.5,-27.5,-107);pt('lcd',hb)}
/* ================= screen, opened 90 degrees and facing the rear ================= */
const lcdBody=(p,x0,x1)=>{const b=loft([[0,1.5],[1,.3],[2,0],[8,0],[9,.7]].map(([z,e])=>{const pl=[[180,(x1-x0)/2-e],[0,(x1-x0)/2-e],[90,32.4-e],[270,32.4-e],[45,57.5-e],[315,57.5-e]];return conv((x0+x1)/2,-8,pl,40,96).map(([x,y])=>[x,y,z])}),blk,{crease:26});p.add(b);return b};
{const g=G(cam,0,0,-111);const b=lcdBody(F(g,0,0,0,[-1,0,0],[0,1,0]),-151,-41);b.position.z=0;pt('lcd',b,{zoom:8,n:[0,.1,1],at:[-96*S,0,9*S],az:.1});
 const f=G(E,-93.9,-8,120.05);const gl=rb(90,52.6,.3,1.5,k.mat('#050607',{roughness:.15,metalness:.2}),.1);put(f,gl,1.4,1.1,0);pt('lcd',gl);
 const sc=k.screen(77.5*S,43.6*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XF405_LCD.start()}catch(e){q=window.XF405_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.XF405_LCD(c,q);c.restore()});const w=new T.Group;put(f,w,2.6,1,.4);w.add(sc);pt('lcd',w,{zoom:6,n:[0,0,1]});
 for(const [y,i,s] of [[-.1,1,'AF/MF'],[-14.9,2,'POWERED\nIS']]){pt('b'+i,rnd(f,-49.1,y,0,2.9,i,{h:2.2}),{zoom:5});put(f,txt(s,1.55),-49.1,y+(i==1?5.2:6.4),.15)}
 /* remote sensor */
 {const g=G(f,-49.1,12.2,0);g.add(ring(3.3,2.7,.5,blk));g.add(cyl(2.7,.45,k.mat('#120708',{roughness:.12,metalness:.3})));pt('sensor',g,{zoom:4.5})}
 const lip=G(cam,151.2,-8,-115.5);lip.add(rb(1.6,20,4,.7,blk,.3));pt('lcd',lip);
 const hg=G(cam,42,-7,-114);hg.add(rb(9,29,7,1.5,blk,.5));pt('lcd',hg);
 k.extra('shut',g,true);k.extra('shut',f,true);k.extra('shut',lip,true);k.extra('shut',hg,true);
 /* the same screen folded against the body */
 const q=new T.Group;L.add(q);const c=lcdBody(q,118.5,227.6);c.position.z=33.5*S;put(q,rb(12,28.5,1.2,1,blk,.3),lx(758),-7,41.3);const e=loft([[33.5,0],[41,0],[42.3,1.5]].map(([z,e])=>conv(112,-8,[[180,10.5-e],[0,8],[90,32-e],[270,32-e],[135,24-e],[225,24-e]],14).map(([x,y])=>[x,y,z])),blk,{crease:28});q.add(e);
 const T1=(s,u,y,h,o)=>put(q,txt(s,h,o),u,y,42.7),bx=(u,y,w,h,c,t=.35)=>put(q,frame(w,h,.15,t,1,k.mat(c)),u,y,42.5);
 T1('15x',131.5,17,2.9,{color:'#c23a3a'});bx(131.5,17,9.6,5,'#a83030');T1('OPTICAL\nZOOM',144.5,17,1.9,{color:'#c23a3a'});T1(XF400?'XF400':'XF405',193.5,16.5,3.9);T1('4K',195.5,-7.8,4.8,{color:'#a9aeb0'});bx(195.5,-7.8,14.3,8.5,'#8b9092',.4);T1('SDXC',129.5,-32.8,2.1);T1('MP4',141.1,-32.8,2);bx(141.1,-32.8,9.2,4.3,'#8b9092',.3);T1('Wi-Fi',152.4,-32.8,2.2);T1('INFRARED',165,-32.8,1.9);
 {const o=[[121,10.8],[203,10.8],[208.5,8.5],[211.5,3],[211.5,-20],[209,-25],[204,-27.3],[121,-27.3]];line(q,o,.35,42.56,'#2c2f31')}
 pt('lcd',q,{zoom:9,n:[1,0,0],at:[170*S,-8*S,42*S]});k.extra('shut',q)}
/* ================= rear edge of the button side: joystick, MENU, power ================= */
{const f=F(cam,26,0,-227,[-.9,0,-.44],[0,1,0]);f.position.set(27.15*S,0,-227.2*S);
 const j=G(f,0,-6.7,0);j.add(ring(6,4.7,.8,blk));j.add(cyl(4.8,.3,dk));const s=G(j);s.add(cyl(4.3,1.2,btn,{top:3.9}));s.add(cyl(2.3,2.6,btn,{top:2}));put(s,txt('SET',1.2),0,0,2.7);for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.CircleGeometry(.5*S,3),flat('#9aa0a2'));t.userData.ink=1;t.rotation.z=a;put(s,t,3.2*Math.cos(a),3.2*Math.sin(a),1.35)}pt('joystick',j,{zoom:5,az:-.35});
 pt('menu',rnd(f,-.3,-19.8,0,2.9,''),{zoom:5,az:-.35});put(f,txt('MENU',1.7),-.4,-25.5,.9);
 /* sloping shoulder with the power switch */
 const sh=F(cam,26.7,27.9,-194,[0,0,-1],[-.74,.67,0]);const p=G(sh,0,-1.2,-.35);const pw=plate([[-12.5,-3],[-10,3],[9,3],[12.5,-3]].reverse(),.5,bd2,.15);p.add(pw);put(p,plate([[-11,-2.3],[-9,2.3],[8,2.3],[11,-2.3]].reverse(),.1,dk,0),0,0,.55);const n=G(p);n.add(put(n,rb(9.5,4.2,1,.6,btn,.25),0,0,.5));put(n,rb(2,4.2,1.4,.3,btn,.2),0,0,.8);put(n,box(.5,3.6,.1,'#dfe3e2'),0,0,2.15);slide('power',p,n,[[-4,0],[0,0],[4,0]],s=>s.pw===false||s.pw===0?1:s.mode=='media'?2:0,{zoom:5.5});
 {const lb=G(sh,0,4.5,1.15);put(lb,txt('CAMERA',1.9),-9.3,0,0);put(lb,txt('OFF',1.9),0,2.1,0);put(lb,txt('MEDIA',1.9),8,0,0);for(const x of [-2,0,2])dot(lb,x,0,.4,.05)}
 const lm=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),lg=F(cam,28.3,27.35,-219.5,[.1,0,-1],[-.74,.67,0]),l=new T.Group,c=rb(2.2,3.6,.6,.7,dk,.1);c.material=lm;c.userData.ink=1;l.add(c);lg.add(l);pt('powerlamp',l,{zoom:4.5,az:0});S1.push(s=>lm.color.set((s.pw==null||s.pw)&&s.led!==false?'#2fe06a':'#5b6063'));const pt1=F(cam,28.6,17.5,-222.5,[.12,-.75,-.65],[-.5,.6,-.6]);put(pt1,txt('POWER/\nCHG',1.5),.6,0,3.4)}
const blackM=flat('#050607');
/* ================= grip side: wide, with the fan inside. Measured in the maker's photo from above (3.98 pixels per mm) and in the drawings on p. 13 to 15 (3.2 to 3.6 pixels per mm) ================= */
const corner=(P,n=4)=>P.flatMap(([w,y,r],i)=>{const A=P[(i+P.length-1)%P.length],C=P[(i+1)%P.length],q=(Q)=>{const d=Math.hypot(Q[0]-w,Q[1]-y)||1,l=Math.min(r,d*.48)/d;return [w+(Q[0]-w)*l,y+(Q[1]-y)*l]},a=q(A),c=q(C);return Array.from({length:n+1},(_,j)=>{const t=j/n,s=1-t;return [s*s*a[0]+2*s*t*w+t*t*c[0],s*s*a[1]+2*s*t*y+t*t*c[1]]})});
const go=u=>at([[68.5,55],[70,56.2],[73,57.2],[124,66.7],[150,67.8],[215,67.8],[217.2,76],[236,76],[238.5,74.5],[240,72]],u),
 gpt=u=>{const o=go(u),f=(...L)=>at(L,u),a=f([68.5,25],[73,28.5],[88,30.5],[148,30.8],[163,33],[172,34.5],[185,37],[207,38.3],[217,37.5],[228,35.5],[236,32.5],[240,29.5]),b=f([68.5,24.5],[73,28],[88,30],[148,30.3],[163,33],[172,36],[185,39.8],[207,43.8],[215,43],[225,39.5],[234,35.5],[240,30]),
  c=f([68.5,21.5],[73,25],[88,26],[148,26.3],[163,30],[172,34.8],[185,39.3],[207,43.3],[215,42],[225,38],[234,33.8],[240,29]),d=f([68.5,19],[73,21.5],[88,18.5],[148,18.5],[172,22],[185,26],[207,30],[217,31.5],[232,30],[240,24]),e=f([68.5,13],[85,14],[90,9],[148,8.5],[185,10],[207,14],[217.2,26],[234,25.5],[240,18]),
  g=f([68.5,-28],[120,-30],[150,-20],[207,-9],[217,-17],[240,-15]),h=f([68.5,1.2],[120,2],[150,10],[215,16],[217.2,14],[240,15]),bt=f([68.5,-44.5],[72,-46],[226,-46],[233,-44],[240,-40]),k0=f([68.5,4],[120,5],[150,24],[240,28]);
  return [[27,a,.5],[38.5,a+.4,1],[41,b,2],[o-13,c,5],[o-3,d,6],[o,e,5],[o,g,8],[o-h,bt+(o-h>50&&u<150?4:7),6],[o-k0,bt,5],[27,bt,.5]]},
 gsec=u=>corner(gpt(u)).map(([w,y])=>[-w,y,-u]);
/* height of the top of the grip side at (u, w) */
const gtop=(u,w)=>{const q=corner(gpt(u));let m=-99;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];if((a[0]-w)*(b[0]-w)<=0&&a[0]!=b[0])m=Math.max(m,a[1]+(b[1]-a[1])*(w-a[0])/(b[0]-a[0]))}return m};
/* flat group that lies on that top: x towards the hand, y towards the front */
const ont=(u,w,d=.1)=>{const y=gtop(u,w);return F(cam,-w,y+d,-u,[-2,gtop(u,w+1)-gtop(u,w-1),0],[0,gtop(u-1,w)-gtop(u+1,w),2])};
{const fl=loft([208.5,214,222,230,235,238.5,240].map(u=>{const T=at([[208.5,38.3],[222,36.5],[230,34.5],[236,32.5],[240,29.5]],u),b=at([[222,-46],[230,-45],[235,-43],[240,-40]],u);return zz([[-34,b],[-17,b],[-16.2,b+1],[-16.2,T-3],[-18.5,T-.6],[-34,T-.1]].reverse(),u)}),blk,{crease:24});cam.add(fl);pt('grip',fl)}
{const g=loft([68.5,70,73,80,88,100,112,124,136,148,156,163,168,172,178,185,196,207,211,215,217.2,222,228,234,236,238.5,240].map(gsec),blk,{crease:22});cam.add(g);pt('grip',g,{zoom:12,n:[-1,.3,.2],at:[-66*S,0,-160*S]});
 /* bottom of the grip side, p. 16 */
 {const o=corner([[34,-128,8],[60,-132,10],[56,-226,12],[34,-230,8]],8);for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];line(B,[[-a[0],a[1]],[-b[0],b[1]]],.4,46.12,'#25282a')}}
 /* speaker, behind the hand strap */
 const sp=G(R,-133,-2,go(133)+.05);for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)if(Math.abs(i)+Math.abs(j)<5)put(sp,cyl(.7,.2,'#000'),i*2.3+(j%2?1.1:0),j*2.5,.1);sp.add(cyl(8,.12,blk));pt('speaker',sp,{zoom:7,n:[.3,.1,1]});
 /* sunken strip with the ACCESS lamp and the mode switch */
 const lm=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),ag=ont(217,33),l=new T.Group,q=rb(2.2,4.8,.6,.8,dk,.1);q.material=lm;q.userData.ink=1;l.add(q);ag.add(l);{const t=txt('ACCESS',1.7);t.rotation.z=PI/2;put(ont(217.5,36.3),t,0,0,.15)}pt('access',l,{zoom:4.5,az:3.1,el:.9});S1.push(s=>lm.color.set(s.rec&&s.al!==false?'#ff3a2a':'#5b6063'));
 const mg=ont(201.5,33);mg.add(frame(4.6,9.6,.4,.5,2.2,blk));put(mg,rb(3.6,8.6,.1,1.7,dk,0),0,0,.02);const kn=G(mg);kn.add(rb(3.3,4.6,1.2,1.3,btn,.2));put(kn,box(2.6,.5,.1,'#dfe3e2'),0,0,1.2);slide('mode',mg,kn,[[0,1.9],[0,-1.9]],s=>+!!s.auto,{zoom:5,az:3.1,el:.9});
 {const a=txt('M',2);a.rotation.z=PI/2;put(ont(196.5,37),a,0,0,.15);const g=ont(206.5,37),p=rb(2.6,5.8,.08,1.2,k.mat('#dfe3e2'),0),b=txt('AUTO',1.5,{color:'#111'});b.rotation.z=PI/2;g.add(p);put(g,b,0,0,.3);for(const u of [199.5,202])dot(ont(u,37),0,0,.4,.12)}
 scr(ont(226,31.5),0,0,0,1.3,nik);
 /* rocker, on the slope */
 const gz=ont(190.7,51.2,-.6);const fr=G(gz);fr.add(frame(15.6,37.5,1.7,1.5,3.5,blk));put(fr,rb(13,35,.6,2.5,dk,0),0,0,.05);
 const rk=G(gz,0,0,.8),pr=[[-16.5,-1.5],[-16.5,2.4],[-15,3.6],[-11.5,3.6],[-7,2.2],[0,1.6],[7,2.2],[11.5,3.6],[15,3.6],[16.5,2.4],[16.5,-1.5]],bd=plate(pr.slice().reverse(),12,btn,.5),bg=new T.Group;bd.rotation.set(PI/2,PI/2,0);put(bg,bd,-6,0,0);rk.add(bg);for(const e of [-1,1])for(let i=0;i<4;i++)put(bg,box(11.5,.4,.4,dk),0,e*(11.2+i*1.1),3.5);{const t=txt('T',2.8,{color:emb}),t2=txt('W',2.8,{color:emb});put(bg,t,0,6.5,2.5);put(bg,t2,0,-6.5,2.5)}
 pt('gripzoom',gz,{zoom:6,az:3.4,el:.8});S1.push(s=>{rk.rotation.x=-(s.zd||0)*.06});
 /* ridges behind the card cover, and the printed name of the outlet */
 for(const w of [45,50]){const g=ont(156,w,-.1);g.add(rb(1.3,16,.7,.6,blk,.2))}
 {const t=txt('EXHAUST\nVENT',1.5);t.rotation.z=PI/2;put(ont(229,68),t,0,0,.2)}}
/* card cover, on the slope at the front of the grip side */
{const cv=new T.Group,us=[88,96,104,112,120,128,136,144,148],row=u=>{const o=[];for(let i=0;i<=14;i++){const w=37.5+(go(u)-1.5-37.5)*i/14;o.push([w,gtop(u,w)])}return o};cam.add(cv);
 cv.add(loft(us.map(u=>{const r=row(u);return [...r.map(([w,y])=>[-w-.25,y+.75,-u]),...r.slice().reverse().map(([w,y])=>[-w,y-1,-u])]}),blk,{crease:30}));
 {const g=ont(119,51.5,.8);g.add(plate([[-3,20],[0,22.5],[3.5,21],[3.5,-21],[0,-22.5],[-3,-20]].reverse(),.15,dk,0));cv.attach?cv.attach(g):0;pt('cardcover',g);k.extra('cards',g,true)}
 pt('cardcover',cv,{zoom:7,n:[-.7,1,.1],at:[-52*S,27*S,-118*S]});k.extra('cards',cv,true);
 const op=new T.Group;cam.add(op);const ug=F(op,-50.5,27.5,-118,[-25,-11.5,0],[0,0,1]);put(ug,rb(25,58,5,1.5,pn,.1),0,0,-5);
 for(const [y,s] of [[-14.5,'A'],[14.5,'B']]){const g=G(ug,2,y,.05);g.add(rb(4.5,26.5,.4,.6,k.mat('#24262a'),.1));put(g,box(2.6,24.6,.3,'#000'),0,0,.25);put(g,rb(2.1,24,1.3,.3,k.mat('#26364e'),.1),0,0,.2);pt('slot'+s,g,{zoom:6,n:[.5,0,1]});const b=rb(2.6,2.6,.1,.4,k.mat('#dfe3e2'),0);put(ug,b,-5,y-2,.1);{const t=txt(s,1.7,{color:'#111'});t.rotation.z=PI/2;put(ug,t,-5,y-2,.4)}line(ug,[[-6,y+1],[-4,y+1],[-4,y+3],[-5,y+3.3],[-6,y+3.3],[-6,y+1]],.2,.2)}{const t=txt('PUSH EJECT',1.5);t.rotation.z=PI/2;put(ug,t,7,0,.2)}
 const dr=G(ug,-12.5,0,.2);dr.rotation.y=-1.15;put(dr,rb(24,58,1.4,1.5,blk,.3),12,0,0);pt('cardcover',dr,{zoom:7});k.extra('cards',op);
 /* SD CARD switch, on the side */
 const u=133.8,w=go(u)-1.5,f=F(cam,-w-.1,13,-u,[0,0,1],[3,9.5,0]);const n=G(f);f.add(frame(18,6.5,.7,.7,1.5,blk));put(f,rb(16.6,5.1,.1,1,dk,0),0,0,.05);n.add(rb(11,4.6,1.3,.8,btn,.25));for(let i=0;i<5;i++)put(n,box(.5,4,.5,blk),-1.5+i*1.3,0,1.2);const t=new T.Mesh(new T.CircleGeometry(1*S,3),flat('#dfe3e2'));t.userData.ink=1;t.rotation.z=PI;put(n,t,-3.8,0,1.35);n.position.x=2*S;pt('sdswitch',f,{zoom:6,n:[-1,.3,.2]});{const u=117.8,g=F(cam,-(go(u)-1.5)-.25,13,-u,[.186,0,1],[3,9.5,0]);g.add(txt('SD CARD',1.9))}}
/* side wall in front: air intake and the terminals under their cover */
const wall=(u,y,d=.1)=>F(cam,-go(u)-d,y,-u,[.186,0,1],[0,1,0]);
const vent=(id,g,n,w,h,p,dx=0,o)=>{for(let i=0;i<n;i++){const y=((n-1)/2-i)*p;put(g,rb(w,h,.5,.9,dk,.1),dx*y,y,0);put(g,rb(w-.8,h-.8,.1,.6,blackM,0),dx*y,y,.52)}pt(id,g,o)};
{vent('intake',wall(79.5,1.5,0),5,11.5,3.5,5);const g=F(cam,-48.5,3.5,-68.5,[1,0,0],[0,1,0]);vent('intake',g,5,8,3.5,5,0,{zoom:7,n:[-1,.1,.45],at:[-56*S,2*S,-76*S]});const t=txt('AIR INTAKE',1.5);t.rotation.z=-PI/2+.12;put(wall(88.5,2.5),t,0,0,.15);
 const x=G(R,-229.5,2.5,76);for(let i=0;i<9;i++){const y=(4-i)*5.2;put(x,rb(12.5-Math.abs(i-4)*.2,3.7,.45,1.1,dk,.1),y*.11,y,0);put(x,rb(11.3,2.9,.1,.8,blackM,0),y*.11,y,.47)}pt('exhaust',x,{zoom:8,n:[-.6,.15,1]})}
{const d=wall(93,-28.5,.05),q=u=>(93-u)*1.017,shp=[[q(119),17],[q(70.5),16.2],[q(69.5),2],[q(70),-9],[q(73),-14.5],[q(78),-17],[q(119),-17]].reverse();const cv=new T.Group;d.add(cv);cv.add(plate(shp,1.4,blk,.6));const l=(s,u,y,h=2)=>put(cv,txt(s,h,{color:emb}),q(u),y+28.5,1.52);l('HDMI',103,-18);
 const usb=(g,c)=>{line(g,[[-3,0],[3,0]],.3,0,c);line(g,[[-1,0],[.5,1.3],[1.6,1.3]],.3,0,c);line(g,[[-.5,0],[1,-1.3],[2,-1.3]],.3,0,c);dot(g,-3,0,.7,0,c)},lan=(g,c)=>{for(const [x,y] of [[0,1.5],[-2,-1.5],[2,-1.5]])line(g,[[x-.9,y-.7],[x+.9,y-.7],[x+.9,y+.7],[x-.9,y+.7],[x-.9,y-.7]],.25,0,c);line(g,[[0,.8],[0,0]],.25,0,c);line(g,[[-2,-.8],[-2,0],[2,0],[2,-.8]],.25,0,c)};
 usb(G(cv,q(89.6),10.5,1.52),emb);lan(G(cv,q(103.6),-5.5,1.52),emb);l('MIC',78.1,-18);if(!XF400){put(cv,ring(8.3,7.5,.6,blk),q(80),-5,1.3);put(cv,ring(6,5.7,.4,blk),q(80),-5,1.3);put(cv,txt('SDI\nOUT',1.9,{color:emb}),q(80),-5,1.52)}pt('termcover',cv,{zoom:7,n:[.35,0,1]});k.extra('open',cv,true);
 const op=new T.Group;d.add(op);op.add(plate(shp.map(([x,y])=>[x*.98,y*.96]),.4,pn,.05));const add=(id,g,u,y,s,dx,dy)=>{put(op,g,q(u),y+28.5,.35);pt(id,g,{zoom:4.8,n:[.25,.1,1]});if(s)put(op,txt(s,1.7),q(u)+dx,y+28.5+dy,.55)};const jk=k.jk=(r,m=nik)=>{const g=new T.Group;g.add(ring(r+2,r,1.1,m));g.add(cyl(r,.4,'#000'));return g};
 {const hd=(w,h,e)=>[[-w/2,h/2-e*.2],[-w/2+e*.2,h/2],[w/2-e*.2,h/2],[w/2,h/2-e*.2],[w/2,-h/2+e],[w/2-e,-h/2],[-w/2+e,-h/2],[-w/2,-h/2+e]].reverse(),g=new T.Group;g.add(plate(hd(11.4,4,1.4),1.2,met,.1));put(g,plate(hd(10.2,2.9,1.1),.1,k.mat('#000'),0),0,0,1.2);put(g,box(8.2,.7,.5,'#2b2d2f'),0,.1,1.2);add('hdmi',g,102.7,-18.5,'HDMI OUT',0,-3.7)}
 {const o=(w,h,c,n)=>[[-w/2,h/2],[w/2,h/2],[w/2,h/2-n],[w/2-c,h/2-n-c],[w/2-c,-h/2],[-w/2+c,-h/2],[-w/2+c,h/2-n-c],[-w/2,h/2-n]].reverse(),g=new T.Group;g.add(plate(o(7.7,4.1,.7,1.3),1.2,met,.1));put(g,plate(o(6.7,3.1,.6,1),.1,k.mat('#000'),0),0,0,1.2);put(g,box(4,.8,.5,'#2b2d2f'),0,.2,1.2);add('usb',g,89.6,-18.5,'',0,0);usb(G(op,q(89.6),6.2,.6),'#dfe3e2')}
 add('mic35',jk(1.75),78.1,-18.3,'MIC',-4.6,-4);
 {const g=new T.Group;g.add(rb(15.2,12.6,1.2,.6,met,.15));put(g,rb(13.2,10.8,.15,.3,k.mat('#000'),0),0,0,1.2);put(g,box(6.5,2,.4,'#050506'),0,-5.9,1);for(let i=0;i<8;i++)put(g,box(.55,3.4,.35,gold),-3.5+i,3,1.25);add('eth',g,98.3,-31,'',0,0);const m=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),t=new T.Group,c=cyl(1.1,.4,dk);c.material=m;c.userData.ink=1;t.add(c);t.add(ring(1.5,1.1,.4,nik));add('ethlamp',t,108.9,-30.6,'',0,0);S1.push(s=>m.color.set(s.net=='IP Streaming'&&s.el!==false&&(s.pw==null||s.pw)?'#2fe06a':'#5b6063'));lan(G(op,q(108.9),1.5,.6),'#dfe3e2')}
 if(!XF400){const g=new T.Group;put(g,ring(8.7,8.3,.3,blk),0,0,0);g.add(cyl(6,.6,met,{seg:6}));g.add(k.tube(4.75*S,4.75*S,3.7*S,7*S,met));put(g,cyl(3.7,.2,'#0a0a0a'),0,0,.8);put(g,k.tube(2*S,2*S,1*S,5*S,k.mat('#f0f1ef')),0,0,.8);put(g,cyl(.65,5.5,gold),0,0,.8);for(const e of [-1,1]){const p=cyl(1,1.2,met);p.rotation.x=-e*PI/2;put(g,p,0,e*4.5,5)}add('sdi',g,79,-32.5,'',0,0);const t=txt('SDI OUT',1.7);t.rotation.z=1.1;put(op,t,q(79)+8.5,-9,.55)}
 k.extra('open',op)}
/* rear of the grip side: REC, 5, REMOTE, headphones and DC IN, strap mount */
{const g=G(E,0,0,240.05);const r=new T.Group;put(g,r,39.3,-12,0);r.add(frame(10,18.4,1,1,4.9,blk));const b=G(r);b.add(rb(7,15.4,2.2,3.3,btn,.5));put(b,rb(1.9,9.3,.3,.9,red,.1),0,0,2.15);pt('rec',r,{zoom:5});put(g,txt('REC',1.9),39.3,-1.2,.15);pt('b5',rnd(g,44.9,5.8,0,3.2,5),{zoom:5});put(g,txt('MAGN.',1.8),36.5,9.3,.15);
 const lug=new T.Group;cam.add(lug);tube(lug,[[-74.5,17,-220],[-81.5,17,-220],[-84,6,-220],[-89,-1,-220],[-89,-12,-220],[-80,-18.5,-220],[-74.5,-17,-220]],2,blk);tube(lug,[[-78,15,-220],[-77.5,-15,-220]],1.6,blk);pt('strap',lug,{zoom:6,n:[-.7,.2,-1]});
 /* cover beside the battery */
 const d=G(g,27.2,-20.3,0),cv=new T.Group;d.add(cv);const o=[[-9,20],[5.5,20],[7,18.5],[7,1.5],[9.3,-2],[9.3,-18],[7.5,-20],[-9,-20]].reverse();cv.add(plate(o,1.3,blk,.5));put(cv,rb(3.2,14,.9,1,blk,.2),7.2,-11.5,1.2);put(cv,txt('REMOTE',1.9,{color:emb}),-1,14.5,1.45);
 const hp=(p,x,y,z,c)=>{const h=G(p,x,y,z),a=[];for(let i=0;i<=10;i++){const z=PI*i/10;a.push([1.4*Math.cos(z),1.4*Math.sin(z)])}line(h,a,.28,0,c);for(const s of [1,-1])put(h,rb(.75,1.5,.05,.2,k.mat(c),0),s*1.4,-.6,0)};hp(cv,-1,4.5,1.45,emb);put(cv,txt('DC IN\n8.4V',1.9,{color:emb}),-1,-8,1.45);{const g=G(cv,-1,-13.5,1.45);for(const e of [-1,1]){dot(g,e*3.2,0,.75,0,emb);line(g,[[e*2.4,0],[e*1.2,0]],.25,0,emb)}dot(g,.1,0,.45,0,emb);const a=[];for(let i=0;i<=10;i++){const z=(50+260*i/10)*PI/180;a.push([1.2*Math.cos(z),1.2*Math.sin(z)])}line(g,a,.25,0,emb)}pt('rearcover',cv,{zoom:6});k.extra('open',cv,true);
 const op=new T.Group;d.add(op);op.add(plate([[-8.5,19.5],[7,19.5],[7,-19.5],[-8.5,-19.5]].reverse(),.35,pn,.05));const e=k.jk(1.25);put(op,e,0,11.7,.3);pt('remote',e,{zoom:4.8});put(op,txt('REMOTE',1.8),0,16,.5);const p=k.jk(1.75);put(op,p,-.3,0,.3);pt('phones',p,{zoom:4.8});hp(op,4,5,.55,'#dfe3e2');for(const y of [-4.8,-6])line(op,[[-7.5,y],[6,y]],.2,.45,'#33373a');
 const a=new T.Group;a.add(frame(7.5,11.5,1.1,.7,.6,k.mat('#17181a',{roughness:.45})));put(a,rb(6.3,10.3,.2,.3,dk,0),0,0,0);put(a,ring(2.8,1.9,.9,k.mat('#17181a')),0,-1,.1);put(a,cyl(1.9,.3,'#000'),0,-1,.1);put(a,cyl(.6,.9,nik),0,-1,.1);put(op,a,0,-13,.3);pt('dcin',a,{zoom:4.8});{const t=txt('DC IN',1.7);t.rotation.z=-PI/2;put(op,t,5.6,-12.5,.5)}k.extra('open',op)}
/* ================= battery and its bay ================= */
{const bay=new T.Group;put(E,bay,0,-17.8,209.05);put(bay,rb(31,41,.3,.6,pn,.05),0,0,0);put(bay,rb(8,22,.2,.5,k.mat('#c9cccc'),0),7,-1,.3);put(bay,rb(10,13,.2,.5,k.mat('#16181a'),0),-4,2,.3);for(const x of [-6,6])put(bay,rb(3,5,1,.8,dk,.1),x,-15,.3);for(const x of [-3,-1,1,3])put(bay,box(.7,3.5,1.2,gold),x,15.5,.3);for(const s of [-1,1])for(const y of [13,-8])put(bay,rb(1.6,8,2.6,.4,blk,.2),s*14.6,y,.3);{const t=new T.Mesh(new T.CircleGeometry(1*S,3),flat('#dfe3e2'));t.userData.ink=1;t.rotation.z=PI/2;put(bay,t,-4,11,.5);put(bay,txt('BATTERY',1.5),-4,-7,.5)}{const s=txt('S/N',1.6,{color:'#111'});s.rotation.z=PI/2;put(bay,s,7,-10,.6)}
 pt('battery',bay,{zoom:7,n:[0,0,1]});k.extra('batt',bay);const sn=new T.Group;put(bay,sn,7,-1,.55);sn.add(rb(6.6,21,.05,.4,k.mat('#c9cccc'),0));pt('serial',sn,{zoom:5});
 const bt=new T.Group;put(E,bt,0,-17.85,209.4);const bb=rb(30.7,40.2,55.7,1.6,k.mat('#141517',{roughness:.42}),.7);bt.add(bb);{const t=new T.Mesh(new T.CircleGeometry(1.1*S,3),flat('#9aa0a2'));t.userData.ink=1;t.rotation.z=PI/2;put(bt,t,-.5,16,55.75)}put(bt,ring(2,1.7,.05,k.mat('#6f7577')),-.5,-8,55.7);put(bt,txt('i',2.5,{color:'#6f7577'}),-.5,-8,55.85);put(bt,txt('Intelligent Li-ion Battery',1.7,{color:'#6f7577'}),0,-12.5,55.85);pt('battery',bt,{zoom:7});k.extra('batt',bt,true)}
/* print on top, part drawing on p. 13 */
{const g=G(U,0,-178.5,38.5);g.rotation.x=-.13;put(g,txt('OPTICAL',2.3),0,3,0);put(g,txt('IMAGE',1.3),0,.2,0);put(g,txt('STABILIZER',1.3),0,-1.8,0)}
/* ================= viewfinder ================= */
{const sec=(u,hw,y0,y1,r)=>rr(hw,(y1-y0)/2,r,7).map(([x,y])=>[x+.8,y+(y0+y1)/2,-u]);
 const v=loft([sec(226,18.8,5.5,33,5),sec(231,18.8,5.5,33,5),sec(231.5,18.2,6,32,5),sec(243.5,18.2,6.5,31.5,5),sec(249.5,17.5,7.5,31,5)],blk,{crease:26});cam.add(v);pt('vf',v,{zoom:7.5,n:[.2,.3,-1],at:[0,20*S,-248*S]});
 for(const s of [1,-1]){const g=F(cam,.8+s*18.3,19,-243.5,[0,0,-s],[0,1,0]);g.add(rb(2.6,12.5,1.6,.8,blk,.4));pt('vf',g)}
 put(U,txt('PULL',1.5,{color:emb}),0,-240,32);
 const n=loft([[248.5,1],[251,1],[251.2,.93],[255,.93]].map(([u,f])=>rr(18.5*f,12.8*f,8,8).map(([x,y])=>[x+.4,y+20,-u])),rub,{crease:30});cam.add(n);pt('vf',n);
 const f=F(cam,.4,20,-255.05,[-1,0,0],[0,1,0]);f.add(rb(22,16,.4,3,dk,.1));const le=G(f,0,0,.2);le.add(rb(17,12.5,.6,2.5,k.mat('#0d1016',{roughness:.08,metalness:.3}),.2));put(le,rb(12,9,.3,2,k.mat('#1b2338',{roughness:.03,metalness:.4}),.1),0,0,.6);pt('vf',le);
 /* dioptric lever, underneath */
 const dg=G(B,-.5,-238.5,-6.1);dg.add(rb(14,5.6,.5,1.4,blk,.15));put(dg,rb(12,4,.2,1,dk,0),0,0,.45);const kn=G(dg,0,0,.5);for(let i=0;i<4;i++)put(kn,box(.8,3.6,1.2,btn),-2.4+i*1.6,0,0);pt('diopter',dg,{zoom:5,n:[.3,-.7,1]});
 /* eye cup */
 const cup=(off)=>{const N=64,rows=[];for(let j=0;j<=12;j++){const t=j/12,r=[];for(let i=0;i<N;i++){const a=i/N*2*PI,c=Math.cos(a),s=Math.sin(a),n=2.4,b=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n),q=Math.sin(t*PI/2),wx=17+8.7*q-off,wy=11.8+5*q-off*.9,len=5.5+9.5*Math.abs(c)**2.2;r.push([wx*c*b+.4,20.5+wy*s*b,-(250+t*len)])}rows.push(r)}return rows};
 const o=cup(0),i=cup(1.3).reverse().map(r=>r.map(([x,y,z])=>[x,y,z]));const e=loft([...o,...i],rub,{c0:0,c1:0,crease:50});cam.add(e);pt('eyecup',e,{zoom:7,n:[.6,.2,-.6],at:[18*S,30*S,-258*S]});k.extra('bare',e,true)}
/* ================= top: handle mounts, microphone ================= */
{const shoe=(g,w,l)=>{const s=new T.Group;put(s,box(w-1.2,l,.5,met),0,0,0);for(const x of [-w/2+.6,w/2-.6]){put(s,box(1.2,l,2.3,met),x,0,0);put(s,box(3.2,l,.8,met),x*.83,0,1.7)}for(const x of [-3.2,3.2])for(const y of [l*.27,-l*.27])put(s,cyl(1.3,.2,nik),x,y,.5);put(s,cyl(1.1,.25,'#101113'),0,l*.12,.5);g.add(s);return s};k.shoe=shoe;
 const g=G(U,0,-122,37.15);const p=rb(23.5,22.5,1,1.5,bd2,.2);put(g,p,0,0,-.6);pt('shoe1',shoe(g,20,19),{zoom:5.5,n:[0,1,.2]});for(let i=0;i<5;i++)put(U,box(.9,15,.35,bd2),-8+i*4,-144,37.15);
 const h=G(U,0,-217,42);h.rotation.x=.16;put(h,rb(13,17,.6,1,met,.1),0,0,.2);for(const x of [-3.5,3.5])for(const y of [-5,5])put(h,cyl(1.2,.2,nik),x,y,.8);put(h,cyl(1.1,.25,'#101113'),0,0,.8);for(const s of [-1,1])for(let i=0;i<3;i++)put(h,box(9,.8,.4,bd2),s*15,-5+i*5,.05);pt('rearmount',h,{zoom:5.5});
 /* grille of the microphone, bent over the housing */
 const m=new T.Group,sh=[];for(const u of [71.5,86.5]){const r=[];for(let i=0;i<=16;i++){const a=(90-36+i/16*72)*PI/180;r.push([36.55*Math.cos(a),36.55*Math.sin(a),-u])}for(let i=16;i>=0;i--){const a=(90-36+i/16*72)*PI/180;r.push([35.5*Math.cos(a),35.5*Math.sin(a),-u])}sh.push(r)}m.add(loft(sh,rub,{crease:40}));for(let i=-9;i<=9;i++)for(let j=0;j<8;j++){const a=(90+i*3.7+(j%2?1.85:0))*PI/180;if(Math.abs(a-PI/2)>.61)continue;const g=F(m,36.56*Math.cos(a),36.56*Math.sin(a),-(72.8+j*1.78),[Math.sin(a),-Math.cos(a),0],[0,0,1]);g.add(cyl(.62,.08,'#000'))}cam.add(m);pt('mic',m,{zoom:6.5,n:[1,.55,-.1],at:[14*S,33*S,-79*S]})}
/* ================= underside ================= */
{const y=47.7;const p=plate([[-22,-93],[24,-93],[24,-206],[-22,-206]],.3,bd2,.1);put(B,p,0,0,y);pt('body',p);const lb=rb(24,20,.1,1.5,k.mat('#101113'),0);put(B,lb,2.5,-106,y+.3);
 const th=(id,u,r,o)=>{const g=G(B,0,-u,y+.3);g.add(ring(r+1.2,r,.3,nik));g.add(cyl(r,.35,'#000'));if(o)for(let i=1;i<4;i++)g.add(ring(r-.1,r-.4,.36+i*.05,nik));pt(id,g,{zoom:6})};th('antirot',127.7,2.5);th('tripod',141.7,3.175,1);
 for(let i=0;i<9;i++){const u=122+i*3.3;for(const s of [1,-1]){const len=Math.abs(u-127.7)<4||Math.abs(u-141.7)<5?4.5:7.5;put(B,rb(len,1.3,.25,.6,blk,.05),s*(8.2-len/2+.8),-u,y+.3)}}put(B,rb(16,3,.3,1.4,bd2,.05),0,-188,y+.3);
 const g=G(B,0,-201,y+.25);g.add(frame(11,11.5,.4,.6,.8,blk));put(g,rb(9.8,10.3,.1,.4,dk,0),0,0,.02);const n=G(g,0,.8,0);n.add(rb(9,7.5,1.1,.6,btn,.2));for(let i=0;i<2;i++)put(n,box(6,.7,.4,blk),0,-1+i*-1.5,1);{const t=new T.Mesh(new T.CircleGeometry(.8*S,3),flat('#dfe3e2'));t.userData.ink=1;t.rotation.z=-PI/2;put(n,t,0,1.7,1.2)}pt('batrel',g,{zoom:5.5});const t=txt('BATTERY\nRELEASE',1.5);put(B,t,12,-200,y+.5);
 for(const [x,u] of [[-18,98],[20,98],[-18,180],[20,180],[-18,203],[20,203]])scr(B,x,-u,y+.2,1.5,bd2)}
/* ================= handle unit ================= */
{const H=new T.Group;cam.add(H);k.extra('nohandle',H,true);const LH=F(H,0,0,0,[0,0,-1],[0,1,0]),RH=F(H,0,0,0,[0,0,1],[0,1,0]),UH=F(H,0,0,0,[-1,0,0],[0,0,1]),EH=F(H,0,0,0,[-1,0,0],[0,1,0]),FH=F(H,0,0,0,[1,0,0],[0,1,0]);
 /* box in front: sections from front to rear */
 const bx=[[47.5,-3.5,60,93,3.5],[49.5,-1,58,95.5,1],[54,0,57.2,97,0],[62,0,57.2,100,0],[66,0,57.2,103,0],[102,0,57.2,103,0],[104,0,57.2,102,0],[108,0,57.5,98.3,.5],[116,-1,58,96,2.5],[118.5,-3,60,95,5]].map(([u,e,b,t])=>{const hw=28.8+e;return zz([[-hw+3,b],[hw-3,b],[hw,b+3],[hw,88],[hw-1.5,92.5],u>=62&&u<=104?[14.2,94.5]:[hw-7,Math.min(t,95.5)],[13.5,t-.5],[12,t],[-12,t],[-13.5,t-.5],[-hw+7,Math.min(t,95.5)],[-hw+1.5,92.5],[-hw,88],[-hw,b+3]],u)});
 bx.forEach((r,i)=>r.forEach(p=>{if(i<4)p[2]-=(Math.abs(p[0])/29)**3*(i<3?5:2)}));const box1=loft(bx,blk,{crease:24});H.add(box1);pt('handle',box1,{zoom:13,n:[.6,.6,.2],at:[0,97*S,-170*S]});
 /* front: infrared light and tally lamp */
 {const g=G(H,0,0,-47.3);const pg=[[-19.5,82],[19,82],[19,71],[14.5,69],[-14,69]].reverse();const w=plate(pg,.9,k.mat('#0a0508',{roughness:.12,metalness:.2}),.2);put(g,w,0,0,-.6);pt('irlight',w,{zoom:5.5,n:[0,0,1]});const im=new T.MeshBasicMaterial({color:'#6a0f1c',toneMapped:false,transparent:true,opacity:0,depthWrite:false}),il=plate(pg.map(([x,y])=>[x*.95,75.5+(y-75.5)*.9]),.05,dk,0);il.material=im;il.userData.ink=1;il.castShadow=false;put(g,il,0,0,.36);S1.push(s=>im.opacity=s.irl?.75:0);
  const m=new T.MeshBasicMaterial({color:'#3a1210',toneMapped:false}),t=new T.Group,q=cyl(1.5,.5,dk);q.material=m;q.userData.ink=1;t.add(q);t.add(ring(2.2,1.5,.5,blk));put(g,t,15,75,.2);pt('tally',t,{zoom:4.5,n:[0,0,1]});S1.push(s=>m.color.set(s.rec&&s.tl!==false?'#ff2a1c':'#3a1210'))}
 /* cold shoe */
 {const g=G(UH,0,-84,103);put(g,plate([[-12.5,-16],[12.5,-16],[11,18],[-11,18]],1.2,blk,.3),0,0,-.4);pt('shoe2',k.shoe(put(g,new T.Group,0,0,.8),21,27),{zoom:6})}
 /* audio dials on the sloping top */
 const lil='#d5d9d8';{const pl=plate([[-29.5,-61.5],[-15.5,-61.5],[-15.5,-103.5],[-29.5,-103.5]].reverse(),1.3,pn,.3);const g=G(UH,0,0,95);put(UH,pl,0,0,94.6);pt('handle',pl)}
 for(const [u,n] of [[71,1],[93.5,2]]){const g=G(UH,-22.5,-u,95.9),dd=new T.Group;dd.add(k.knob(6.2*S,2*S,{m:btn,n:40,mark:0}));put(dd,cyl(5.3,.1,dk),0,0,2);const at2=(s,a,h)=>{const q=a*PI/180,t=txt(s,h);t.rotation.z=q;put(dd,t,4*Math.cos(q),4*Math.sin(q),2.2)};{const b=rb(1.9,1.9,.05,.4,k.mat('#dfe3e2'),0);put(dd,b,4,0,2.1);const t=txt('5',1.7,{color:'#111'});put(dd,t,4,0,2.25)}at2('0',-90,1.9);at2('10',90,1.9);for(const a of [-68,-50,-34,34,50,68]){const q=a*PI/180,t=box(.35,1,.05,'#dfe3e2');t.rotation.z=q-PI/2;put(dd,t,4*Math.cos(q),4*Math.sin(q),2.15)}g.add(dd);pt('dial'+n,g,{zoom:5});const m=box(.4,1.3,.1,lil);put(UH,m,-13.9,-u,96.05);{const t=txt('CH'+n,1.7);t.rotation.z=-PI/2;put(UH,t,-15.2,n==1?-78:-86.5,96.05)}}
 {const p=rb(2.8,9,.1,1.3,k.mat(lil),0),t=txt('AUDIO',1.9,{color:'#17181b'});t.rotation.z=-PI/2;put(UH,p,-19.3,-82.3,95.95);put(UH,t,-19.3,-82.3,96.15)}
 /* panel with the switches */
 const X=28.85,P=(x,y)=>[lx(x),ly(y)],Lt=(s,x,y,h=1.8,o={})=>put(LH,txt(s,h,{color:lil,...o}),lx(x),ly(y),X+.4),Sx=(s,x,y)=>{const t=txt(s,1.6,{color:lil});t.scale.x*=.78;put(LH,t,lx(x),ly(y),X+.4)},Ln=q=>line(LH,q.map(([a,b])=>P(a,b)),.25,X+.35,lil),Ld=(x,y)=>dot(LH,lx(x),ly(y),.42,X+.35,lil);
 {const p=rb(43.5,35.5,.3,1,pn,.05);put(LH,p,lx(561),ly(595),X);pt('audiocover',p,{zoom:6.5});put(LH,box(.5,17,.1,lil),lx(561),ly(622),X+.3);scr(LH,lx(561),ly(543),X+.2,1.3,bd2)}
 for(const [i,x0] of [[0,480],[1,630]]){const sw=(id,py,pos,f)=>{const g=G(LH,lx(x0),ly(py),X+.3);g.add(frame(8.8,4.8,.35,.4,2.3,blk));put(g,rb(7.8,3.8,.1,1.8,dk,0),0,0,.02);const n=G(g);n.add(rb(3.6,3.6,1.3,1,btn,.2));put(n,box(.9,3.3,.15,nik),0,0,1.25);slide(id+(i+1),g,n,pos,f,{zoom:4.5})};
  sw('sw',548,[[-1.9,0],[1.9,0]],s=>+(s.hsw?.[i]=='M'));sw('ain',603,[[-1.9,0],[1.9,0]],s=>s.ain?+(s.ain[i]!='INT.MIC'):1);sw('msrc',658,[[-2.2,0],[0,0],[2.2,0]],s=>({LINE:0,MIC:1,'48V':2})[s.msrc?.[i]]??1);
  Lt('A',x0-16,525);Lt('M',x0+22,525);Ld(x0-4,527);Ld(x0+9,527);Sx('INT.MIC/',x0-39,579);Sx('MIC',x0-53,594);Sx('INPUT'+(i+1),x0+51,579);Ln([[x0-14,576],[x0-5,576],[x0-5,583]]);Ln([[x0+28,576],[x0+10,576],[x0+10,583]]);Ld(x0-5,583);Ld(x0+10,583);
  Sx('MIC',x0-51,626);Sx('LINE',x0-50,643);Sx('MIC',x0+50,625);Sx('+48V',x0+54,639);Ln([[x0-34,628],[x0+3,628],[x0+3,636]]);Ln([[x0-33,638],[x0-10,638]]);Ln([[x0+37,628],[x0+16,628],[x0+16,636]]);Ld(x0-10,638);Ld(x0+3,638);Ld(x0+16,638);Lt('INPUT'+(i+1),x0+4,685,1.5)}
 Lt('CH1',526,507,1.9);Lt('CH2',588,507,1.9);Lt('AUDIO IN',561,697,1.7);
 {const cv=new T.Group,gm=k.mat('#aab4bb',{transparent:true,opacity:.1,roughness:.08,depthWrite:false}),gl=rb(44,36.5,.5,1,gm,.1);gl.castShadow=false;put(cv,gl,0,0,1.9);for(const s of [1,-1])put(cv,rb(1.2,36.5,1.7,.4,gm,.1),s*21.4,0,.3);const tp=rb(44,.5,8,.2,gm,.1);tp.castShadow=false;put(cv,tp,0,18,-6);put(LH,cv,lx(561),ly(595),X);pt('audiocover',cv,{zoom:7})}
 for(const x of [384,733]){const s=scr(LH,lx(x),ly(546),X-.05,1.7,nik);pt('handle',s)}
 for(const x of [483,627]){const g=F(H,14.6,97.5,-lx(x),[0,0,-1],[-.75,.65,0]);put(g,rb(.7,2,.1,.3,k.mat(lil),0),0,0,1.9)}
 /* XLR inputs on the grip side */
 for(const [u,n] of [[69,1],[96.5,2]]){const g=G(RH,-u,77.5,X);g.add(ring(12.8,11.5,1.6,blk));g.add(ring(11.5,9.8,1,dk));put(g,cyl(9.8,.3,'#050506'),0,0,.05);g.add(ring(9.2,8.2,1.3,nik));put(g,plate([[-7,-4.8],[7,-4.8],[5,-7.3],[-5,-7.3]].reverse(),.6,met,.1),0,0,.4);for(const [x,y] of [[-3.8,1.5],[3.8,1.5],[0,5]])put(g,cyl(1.3,.15,'#3a3d40'),x,y,.35);const tb=G(g,0,-13,.6);tb.add(rb(7.5,5,1.4,1,btn,.3));pt('xlr'+n,g,{zoom:5.5});put(RH,txt('INPUT '+n,2.1),-u,92.7,X+.3)}
 /* neck and front screw */
 const nk=loft([[62,17,107,125],[57,15.5,109,128],[53,14.5,109,131],[51,14,109.5,132],[49.3,13,110,131.5]].map(([y,w,a,b])=>{const p=rr(w,(b-a)/2,5,5);return p.map(([x,z])=>[x,y,-((a+b)/2+z)])}),blk,{crease:28});H.add(nk);pt('handle',nk);
 {const g=new T.Group,c=cyl(13.3,3.7,blk);c.rotation.x=-PI/2;put(g,c,0,46,-121.7);for(let i=0;i<48;i++){const a=i/24*PI,b=box(.8,3.5,.8,btn);b.rotation.y=-a;put(g,b,13.4*Math.cos(a),47.85,-121.7+13.4*Math.sin(a))}const b=cyl(11,7.5,blk,{top:11.6});b.rotation.x=-PI/2;put(g,b,0,38.7,-121.7);H.add(g);pt('fscrew',g,{zoom:6,n:[1,.2,.2],at:[13*S,47*S,-121*S]})}
 /* grip bar */
 const hr=[[107,98.5,107,80,14.5],[114,98.5,114,80,14],[126,98.3,126,79.6,13.5],[133,97.6,133,79.7,12.5],[141,97.3,141,80,11.8],[160,97.3,160,81.5,11.5],[190,97.3,190,83,11.5],[202,97.3,200,83.3,11.5],[211,97.3,206,82.5,11.5],[217,95.2,210,78.5,11.7],[221,91.8,212.5,73.5,12],[225,84,215.5,68,12.4],[230.5,72,217.5,62,13],[238,57.5,215,59,13.5],[238.7,54.5,208,53.5,14],[234.5,48.5,202.5,49,14.5],[228.5,43.5,198,46,15]];
 const rs=hr.map(([u0,y0,u1,y1,hw])=>{const D=Math.hypot(u1-u0,y1-y0),cu=(u0+u1)/2,cy=(y0+y1)/2,du=(u1-u0)/D,dy=(y1-y0)/D;return rr(hw,D/2,3.5,5).map(([x,q])=>[x,cy-dy*q,-(cu-du*q)])});
 const bar=loft(fine(rs,3),blk,{crease:28});H.add(bar);pt('handle',bar);
 for(const s of [1,-1]){const f=s>0?LH:RH,q=new T.Group;f.add(q);const z=u=>11.6;line(q,[[s*139,91.5],[s*205,91.5],[s*213,88],[s*228,65],[s*222,65]],.35,12.05,'#2a2d2f');line(q,[[s*139,86.5],[s*199,86.5]],.35,11.9,'#2a2d2f');line(q,[[s*233,61],[s*222,61],[s*206,49]],.35,14.2,'#2a2d2f');scr(f,s*121,ly(530),14,1.3,bd2);}{const g=F(H,0,72,-230.7,[-1,0,0],[0,.91,.41]);put(g,rb(17,33,.4,2,bd2,.1),0,-2,-.1);scr(g,-4.5,6,.25,1.3,nik);for(const x of [-5.5,5.5])put(g,rb(4,5,.1,.8,k.mat('#000'),0),x,-14.5,.3)}
 /* rear foot with its two screws */
 {const ft=loft([[197,12],[202,12.5],[211,19.5],[215,24.5],[226,24.5],[228,23]].map(([u,h])=>[[-h,34],[h,34],[h,41],[h-1.5,44],[Math.min(17,h-2),45.5],[Math.min(15.5,h-3),50],[-Math.min(15.5,h-3),50],[-Math.min(17,h-2),45.5],[-h+1.5,44],[-h,41]].map(([x,y])=>[x,y-(u-197)*.12,-u])),blk,{crease:28});H.add(ft);pt('handle',ft);const g=new T.Group;for(const s of [1,-1]){const c=G(g,s*21.5,41,-216.8);c.rotation.z=-s*.32;c.rotation.x=.12;const b=cyl(5.5,3.6,met);b.rotation.x=-PI/2;put(c,b,0,2,0);for(let i=0;i<30;i++){const a=i/15*PI,q=box(.5,3.3,.5,nik);put(c,q,5.5*Math.cos(a),3.8,5.5*Math.sin(a))}put(c,box(9.5,.12,1.2,'#26282b'),0,5.65,0);const sf=cyl(2.3,4,nik);sf.rotation.x=-PI/2;put(c,sf,0,-1.5,0)}H.add(g);pt('rscrews',g,{zoom:6.5,n:[.3,1,-.3],at:[21.5*S,45*S,-217*S]})}
 /* zoom rocker, REC and its lock */
 const Z=99.3;{const p=plate([[-28,-106],[-13.5,-106],[-12,-137],[-14,-139],[-25,-136],[-28.5,-130]].reverse(),6,blk,1);put(UH,p,0,0,91.5);pt('handle',p);const p2=plate([[-13.5,-104],[13,-104],[21,-111],[24,-121],[20,-131],[12,-135.5],[-12,-137],[-13.5,-134]].reverse(),3.5,blk,.6);put(UH,p2,0,0,95.8);pt('handle',p2)}
 {const g=G(UH,-3,-121,Z);g.add(frame(7.8,23.5,.6,.8,1.2,blk));put(g,rb(6.2,21.8,.1,.6,dk,0),0,0,.02);const r=G(g);r.add(rb(5.4,20.5,1.1,.8,btn,.4));for(const y of [-9,9])put(r,box(5.3,2,1.7,btn),0,y,.2);pt('hzoom',g,{zoom:5});S1.push(s=>{r.rotation.x=-(s.zd||0)*.04});put(UH,txt('T',2),-11,-115.5,Z+.15);put(UH,txt('W',2),-11,-125.5,Z+.15)}
 {const g=G(UH,12,-121,Z);g.add(ring(7.6,5.7,1.3,blk));const b=G(g);b.add(cyl(4.3,2.4,red,{top:3.8}));pt('hrec',g,{zoom:4.8});const v=G(g);v.add(ring(6.9,5.3,1.9,btn));const a=G(v);put(a,rb(3.8,6.5,2.2,.8,btn,.3),0,9,0);for(let i=0;i<4;i++)put(a,box(.35,5,.3,blk),-1.2+i*.8,9.5,2.1);pt('hlock',v,{zoom:4.8});S1.push(s=>{v.rotation.z=s.lock?-2.5:-1.05});put(UH,txt('REC',2),12,-109.7,Z+.2);const l=G(UH,12.5,-131.5,Z+.1);put(l,rb(2.2,1.7,.05,.2,k.mat('#dfe3e2'),0),0,0,0);line(l,[[-.7,.8],[-.7,1.8],[.7,1.8],[.7,.8]],.3);dot(l,2.3,1.2,.4)}
/* ================= microphone holder ================= */
 const m=new T.Group,C=[-62,142];H.add(m);k.extra('bare',m,true);
 {const g=G(m,C[0],C[1],-97);g.add(k.tube(18*S,18*S,14.8*S,29*S,blk));for(let i=0;i<6;i++){const a=PI/2+(i-2.5)*.42;for(const s of [1,-1])for(let j=0;j<3;j++){const b=k.mesh(new T.SphereGeometry(2.2*S,10,8),rub);b.castShadow=false;put(g,b,14.3*Math.cos(a),s*14.3*Math.sin(a),6+j*8.5)}}for(const s of [1,-1])put(g,box(3,.4,29.2,dk),s*16.7,0,14.5);
  const ns=(x,y,w,h,z0,z1,r=1,mt=blk)=>put(m,rb(w,h,z1-z0,r,mt,.4),x,y,-z1);ns(-62,125.8,36,6.5,68,97,1.5);ns(-62,117.3,22,12,72,93,1);ns(-62,110,13,6,75,90,1);{const e=cyl(1.9,30,btn);put(m,e,-80.5,142,-97.5)}
  const lug=loft([[126,3],[131,0],[142,0],[152,0],[153.5,1]].map(([y,e])=>rr(6-e*.6,7.5-e,3.5,5).map(([x,z])=>[-42.5+x,y,-86+z])),blk,{crease:30});m.add(lug);
  const sg=new T.Group,sc=cyl(4.5,7.2,met);sc.rotation.x=-PI/2;put(sg,sc,0,0,0);for(let i=0;i<30;i++){const a=i/15*PI;for(let j=0;j<4;j++)put(sg,box(.55,1.2,.55,nik),4.45*Math.cos(a+j*.1),1.2+j*1.6,4.45*Math.sin(a+j*.1))}const sh=cyl(3,9,nik);sh.rotation.x=-PI/2;put(sg,sh,0,-7,0);put(m,sg,-42.5,156.3,-86);pt('micscrew',sg,{zoom:5.5,n:[0,.3,1]});
  for(const u of [66.5,98.5]){const p=[];for(const [x,y] of [[-16,8.5],[-18.5,6],[-16,3],[-5,.6],[-5,-.6],[-16,-3.5],[-18.5,-8],[-15.5,-12],[15.5,-12],[18.5,-8],[16,-3.5],[5,-.6],[5,.6],[16,3],[18.5,6],[16,8.5]])p.push([-62+x,115.5+y,-u]);tube(m,p,1.5,rub,1)}ns(-62,106.5,26,6,65,100,1.5);
  const arm=loft([[-64,106],[-50,105.5],[-40,102.5],[-31,96],[-27.5,90]].map(([x,y])=>[[x-1.5,y-4],[x+1.5,y+4]].flatMap(([a,b],i)=>i?[[a,b,-73],[a,b,-92]]:[[a,b,-92],[a,b,-73]])),blk,{crease:30});m.add(arm);const ft=rb(38,9,4.5,1,blk,.4),fg=F(m,-28.5,93.5,-82.5,[0,0,1],[0,1,0]);fg.add(ft);for(const x of [-13,13])scr(fg,x,0,4.4,2.4,nik);
  pt('micholder',m,{zoom:8,n:[-.5,.3,1],at:[-62*S,150*S,-68*S]});
  const cl=new T.Group;m.add(cl);for(const u of [74,77,80])tube(cl,[[-50,102,-u],[-56,101.5,-u],[-60,97.5,-u],[-65,95,-u],[-71,98,-u]],.9,blk);for(const u of [74,77,80])tube(cl,[[-50,102,-u],[-58,103,-u],[-64,101.5,-u],[-69,102,-u]],.9,blk);pt('micclamp',cl,{zoom:5.5,n:[-.2,0,1]})}}
/* ================= hand strap, traced from p. 13 (side) and the photo from above (depth) ================= */
{const b=new T.Group;cam.add(b);k.extra('bare',b,true);const le=k.mat('#121315',{roughness:.45}),web=k.mat('#0c0d0e',{roughness:.95});
 const W=u=>at([[103,74],[108,77],[118,83],[130,89.5],[145,96],[160,100.5],[180,104],[200,105.5],[216,105]],u),top=[[104,-14],[108,-6.8],[124,2.5],[140,8.5],[155,13.4],[170,18],[181,20.5],[200,19],[215,16.5]],bot=[[104.5,-26],[107,-42.6],[119,-48],[142,-48.9],[160,-46],[180,-41],[194,-35],[206,-27.5],[217,-19.3]];
 const mk=top.map(([u,y],i)=>{const [U1,v]=bot[i],w=(W(u)+W(U1))/2;return [[u,y,w-4],[u,y+1,w-1.5],[u,y,w+.8],[u,y-4,w+2.3],[(u+U1)/2,y*.65+v*.35,w+4],[(u+U1)/2,y*.35+v*.65,w+4],[U1,v+4,w+2.3],[U1,v,w+.8],[U1,v-1,w-1.5],[U1,v,w-4],[U1,v*.65+y*.35,w-3],[U1,v*.35+y*.65,w-3]].map(([q,yy,ww])=>[-ww,yy,-q])});b.add(loft(fine(mk,3),le,{crease:40}));
 for(const [t,f] of [[top,-3.5],[bot,3.5]])tube(b,t.slice(1,-1).map(([u,y])=>[-(W(u)+2.2),y+f,-u]),.3,k.mat('#232527'));
 /* buckle pad in the middle */
 {const w=W(160)+4,g=F(b,-w+1.2,-20,-160,[.16,0,1],[0,1,0]);g.add(rb(38,25,2.5,6,le,1));put(g,rb(24,19,1.5,3,web,.4),4,0,2.3);put(g,rb(1.2,18,.6,.4,le,.2),2,0,3.7)}
 const st=(q,h)=>b.add(loft(q.map(([u,y,ww])=>[[u,y+h/2,ww],[u,y+h/2,ww+1.2],[u,y-h/2,ww+1.2],[u,y-h/2,ww]].map(([a,c,d])=>[-d,c,-a])),web,{crease:40}));
 st([[208,-2,104],[216,-3,103.5],[223,-5,99],[226,-6.5,93],[224,-7,88],[219,-7,85.5]],13);
 /* front loop */
 tube(b,[[-66,-32,-118],[-70,-31.5,-113],[-76,-30.5,-108],[-80,-29,-111],[-81.5,-28,-117]],1.9,web);tube(b,[[-65.5,-31,-121],[-70,-31,-122.5],[-73,-31.5,-118],[-69,-32,-114]],1,nik);
 pt('belt',b,{zoom:11,n:[-1,.1,.1],at:[-106*S,-14*S,-165*S]});
}
/* ================= wireless remote WL-D89, traced from the drawing on p. 18; its size is not in the manual, so it was judged against the battery on p. 27 ================= */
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
