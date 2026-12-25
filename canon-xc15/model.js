/* Canon XC15 and XC10: 3D model. The manual has no dimension drawing. The outlines are measured in the part drawings (XC15 p. 12-17), which are orthogonal.
   One scale of 0.306 mm per dot of our copy fits all specified sizes: 128 x 106 x 122 mm, the 3.0-inch screen and the 58 mm lens.
   Prints, colors and rounded shapes follow the product photos (dealer Adorama).
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). u = distance behind the front of the lens, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the terminals is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XC_BUILD=(k,model)=>{
const XC10=model=='xc10';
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
const cam=G(k.scene,18,0,60);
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


k.jk=(r,m=nik)=>{const g=new T.Group;g.add(ring(r+2,r,1.1,m));g.add(cyl(r,.4,'#000'));return g};
const LS=F(cam,0,0,0,[0,0,-1],[0,1,0]);
const KX=[],kx=(id,o,h)=>{if(!h)KX.push(o);k.extra(id,o,h)};
const sm2=k.mat('#7f8587',{metalness:.7,roughness:.45}),red2=k.mat('#b00806',{roughness:.35});const pad=k.mat('#0b0c0d',{roughness:.95}),gl=k.mat('#050607',{roughness:.12,metalness:.3});
const cv=(cx,cy,pl,p=30,n=144)=>conv(cx,cy,pl,p,n);
/* ================= lens ================= */
{const rg=k.mat('#121315',{roughness:.65}),bk=k.mat('#0a0b0c',{roughness:.45});
 pt('lens',lathe(cam,[[4.4,29.2],[0,29.2],[0,31],[4,31],[4.3,33],[5,34.5],[5,37.2],[5.6,37.8],[9.2,37.8]],bk),{zoom:9,n:[.25,.2,1],at:[0,20*S,0]});
 const rib=(g,r,u0,u1,n,w,h,m)=>{const q=rb(w,u1-u0,h,.25,m,.2),geo=[];q.updateMatrix();const src=q.isMesh?q:q.children[0]||q,I=new T.InstancedMesh(src.geometry,src.material,n),M=new T.Object3D;for(let i=0;i<n;i++){const a=i/n*2*PI,X=new T.Vector3(-Math.sin(a),Math.cos(a),0),Y=new T.Vector3(0,0,1),Z=new T.Vector3().crossVectors(X,Y);M.position.set((r-h+.25)*Math.cos(a)*S,(r-h+.25)*Math.sin(a)*S,-(u0+u1)/2*S);M.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Y,Z));M.updateMatrix();I.setMatrixAt(i,M.matrix)}g.add(I)};
 const fr=G(cam);lathe(fr,[[9.4,36],[9.4,37.7],[10,38],[10,37.4],[18.6,37.4],[18.6,38],[19.2,37.7],[19.2,36]],rg);
 const rbs=(g,r,u0,u1,n,w,m)=>{for(let i=0;i<n;i++){const a=i/n*2*PI,f=F(g,(r-.6)*Math.cos(a),(r-.6)*Math.sin(a),-(u0+u1)/2,[-Math.sin(a),Math.cos(a),0],[0,0,1]);f.add(box(w,u1-u0,.8,m))}};
 rbs(fr,38,10.1,18.5,150,.8,rg);pt('focusring',fr,{zoom:7,n:[1,.3,.3],at:[37*S,9*S,-14*S]});
 lathe(cam,[[19.4,36],[19.4,37.4],[22,37.4],[22,36]],bk);
 const zr=G(cam);lathe(zr,[[22.3,36],[22.3,37.6],[27.6,37.6],[27.8,37],[45.2,37],[45.4,37.5],[46,37.3],[46,36]],bk);rbs(zr,37.7,27.9,45.1,110,1.15,rg);
 /* zoom scale on the top of the ring, read from behind */
 const zt=(s,d,h,c)=>{const a=PI/2-d*PI/180,g=F(zr,37.75*Math.cos(a),37.75*Math.sin(a),-24.9,[-Math.sin(a),Math.cos(a),0],[0,0,1]);const t=txt(s,h,c?{color:c}:{});g.add(t)};
 zt('35mm equiv.',17,1.6,'#9da3a5');[['24',0],['35',-9.5],['50',-19],['80',-33],['135',-49],['200',-63],['240',-79]].forEach(([s,d])=>zt(s,d,2.3));
 {const f=G(cam,0,37.55,-20.7);const l=box(.5,.1,2.6,k.mat('#e9eceb'));f.add(l)}
 pt('zoomring',zr,{zoom:7,n:[.8,.6,.1],at:[30*S,22*S,-36*S]});S1.push(s=>{const z=s.zf||0;zr.rotation.z=-z*79*PI/180});
 lathe(cam,[[46,36],[46.2,36.5],[57,36.5]],bk);{const s='IMAGE STABILIZER',ts=[...s].map(c=>c==' '?null:txt(c,2,{color:'#aeb4b5'})),w=ts.map(t=>t?t.geometry.parameters.width*t.scale.x/S*.92-.25:.8),W=w.reduce((a,b)=>a+b,0);let x=-W/2;ts.forEach((t,i)=>{const a=PI/2+(x+w[i]/2)/36.6;x+=w[i];if(!t)return;const g=F(cam,36.56*Math.cos(a),36.56*Math.sin(a),-51,[-Math.sin(a),Math.cos(a),0],[0,0,1]);g.add(t)})}
 {const g=G(cam,36.6,3,-51);g.rotation.y=PI/2;put(g,txt('10×',3),0,3.2,.1);put(g,txt('OPTICAL\nZOOM',1.45),0,-2.4,.25)}
 /* glass and the prints around it */
 lathe(cam,[[1,29.2],[1.6,28.8],[2.4,28.6],[3,24.2],[3.4,24],[3.4,18.8],[4.4,17.6],[5,17],[8,15]],k.mat('#0b0c0e',{roughness:.42}));
 {const arc=(s,a0,r,h,d,u)=>{const ts=[...s].map(c=>c==' '?null:txt(c,h,{color:'#a9aeae'})),w=ts.map(t=>(t?t.geometry.parameters.width*t.scale.x/S*.98-.1:.8)/r),W=w.reduce((a,b)=>a+b,0);let x=-W/2;ts.forEach((t,i)=>{const a=a0*PI/180-d*(x+w[i]/2);x+=w[i];if(!t)return;t.rotation.z=a-d*PI/2;put(cam,t,r*Math.cos(a),r*Math.sin(a),u)})};
  arc('CANON 4K VIDEO LENS',90,21.4,2.1,1,-3.2);arc('10× OPTICAL ZOOM 8.9-89.0mm  1:2.8-5.6  ø58',270,21.4,2.1,-1,-3.2)}
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,opacity:op}));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(18,.3,'#020204'),0,0,-13);for(const [r,c,h,u,o] of [[6.5,'#5b5a3c',1.6,12.4,.6],[10,'#2f6b43',2.4,11.4,.4],[13.5,'#2a7a78',3,9.6,.3],[16.6,'#8fb6a8',3.6,6.4,.22]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]});
 /* index for the lens hood */
 {const g=G(cam,-31.1,0,-2);const m=box(.2,.7,1.8,k.mat('#e9eceb'));g.add(m)}}
/* ================= body ================= */
const house=(t,l,r,s,b,dx=0)=>[[0,l],[36,s],[90,t],[144,s-1.5],[180,r],[270,b]];
{const sec=(u,pl,p)=>zz(cv(0,0,pl,p),u),mixp=(a,b,t)=>a.map((q,i)=>q.map((v,j)=>v+(b[i][j]-v)*t));
 const H=cv(0,0,house(50.8,39,35,44.5,37.6),26),C=r=>Array.from({length:144},(_,i)=>{const a=i/144*2*PI;return [r*Math.cos(a),r*Math.sin(a)]});
 const rs=[zz(C(38.6),54.6),zz(C(40),55.2),zz(C(40.6),57)];for(const [u,t] of [[59,.3],[61.5,.68],[64,.92],[66,1]])rs.push(zz(mixp(C(41),H,t),u));
 rs.push(zz(H,100),zz(cv(0,0,house(46.5,39,35,43,37.6),22),106),zz(cv(0,0,house(39,38.5,34.5,40,37.6),20),111),zz(cv(0,0,house(35,38,34,38,37.6),20),113));
 const b=loft(rs,blk,{crease:26});cam.add(b);pt('body',b,{zoom:12,n:[.8,.3,.6]})}
/* base */
{const o=[];for(let i=0;i<=16;i++){const a=PI*i/16;o.push([32.6*Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.62,-(66-26*Math.sin(a)**.8)])}
 const ol=[[32.6,-114],...o,[-32.6,-114]],ring1=(y,i,f)=>ol.map(([x,z])=>[x*(1-i/33),y+(f&&z>-72?(z+72)*.1:0),z-(z>-60?i:0)+(z<-100?0:0)]);
 const b=loft([ring1(-51.4,1.2),ring1(-50.4,0),ring1(-42.6,0,0),ring1(-40.6,1.5),ring1(-36,4)],blk,{crease:30});cam.add(b);pt('body',b);
 /* XC print */
 const g=F(cam,32.95,-44.6,-88,[0,0,-1],[0,1,0]);put(g,txt(XC10?'XC10':'XC15',3.4,{i:1}),-3,0,0);put(g,frame(10,6.4,.12,.45,1.4,k.mat('#e4e8e7')),13.500,0,0);put(g,txt('4K',4.4),13.5,0,0);}
/* rear block with the card slots */
{const rear=rb(76,60,3.4,3,bd2,.6);put(E,rear,0,3.5,110.6);
 const bl=rb(65,24.6,3,2.4,blk,.5);put(E,bl,0,-39.2,112);
 const op=G(E,0,0,0),cl=G(E,0,0,0);E.add(op);
 const cover=(p)=>{const c=rb(63.6,23.6,5.4,2.6,blk,.8);put(p,c,0,-39.300,115.2);return c};
 const c=cover(cl);pt('cardcover',c,{zoom:5,n:[0,0,1]});
 {const g=G(cl,-25.5,-36.4,120.7);g.add(cyl(.9,.15,k.mat('#3a1210',{roughness:.3})));put(cl,txt('ACCESS',2),-17.2,-36.4,120.7);pt('access',g,{zoom:3.2})}
 {const g=G(cl,-12,-43.2,120.6);g.add(frame(13.2,7.4,.35,.45,1.6,bd2));g.add(rb(12.4,6.6,.1,1.2,dk,0));const n=rb(7,6,1.1,1.1,btn,.3);put(g,n,1.8,0,0);line(g,[[-5.4,0],[-4,1],[-4,-1],[-5.4,0]],.25,.12);put(cl,txt('CARD\nOPEN',2),-.2,-43.2,120.7);pt('cardopen',g,{zoom:3.6})}
 {const g=G(cl,15.6,-41,120.55);g.add(frame(7.6,12.4,.4,.7,1.8,bd2));g.add(rb(6.2,11,.15,1.5,dk,0))}
 kx('cards',cl,true);
 {const c2=rb(63.6,1.8,23.6,1,blk,.3);put(op,c2,0,-28.400,115.400);const f=G(op,0,-40,115);f.add(rb(61,21.6,.4,1.6,dk,0));
  const s=G(op,1,-38.6,115.4);s.add(frame(43,5,2,.8,.8,k.mat('#1a1c1e')));s.add(box(41,3.6,.4,'#000'));put(s,box(37,1.3,1.6,k.mat('#c9cfd0',{metalness:.7,roughness:.4})),0,-.4,.2);pt('cfast',s,{zoom:3.6});put(op,txt('CFast',1.5),19,-34.4,115.6);
  const d=G(op,6.5,-45.2,115.4);d.add(frame(26,3.2,1.200,.6,.6,k.mat('#1a1c1e')));d.add(box(24.6,2,.3,'#000'));pt('sdslot',d,{zoom:3.6});put(op,txt('SD',1.5),21.4,-45.2,115.6);
  const r=rb(6.4,5,2.6,.8,btn,.3);put(op,r,26.6,-38.6,115.400);pt('cfrel',r,{zoom:3});const a=G(op,-26,-35.8,115.6);a.add(cyl(.9,.15,k.mat('#3a1210')));kx('cards',op)}}
/* cooling vents on both sides */
for(const [sx,x,u,id,w,tx] of [[1,38.8,107.5,'exhaust','EXHAUST VENT',113.4],[-1,34.9,101.5,'intake','AIR INTAKE',107.6]]){const g=F(cam,sx*x,3,-u,[0,0,-sx],[0,1,0]);g.add(rb(sx>0?6.4:8,59,.2,1,dk,0));for(let i=0;i<27;i++)put(g,rb(sx>0?5.6:7,1.15,1.5,.4,bd2,.2),0,-28+i*2.16,0);pt(id,g,{zoom:6,n:[sx,.1,sx>0?0:-1.1],...(sx<0?{xray:1}:{})});
 const t=F(cam,sx*(x+(sx>0?.5:.2)),3,-tx+.8,[0,0,-sx],[0,1,0]),q=txt(w,1.4);q.rotation.z=sx>0?PI/2:-PI/2;t.add(q)}
/* top: microphone, speaker, shoe, strap mounts */
{const g=G(U,0,-72,50.7);g.add(rb(33,10.6,.5,2,bd2,.15));const D=new T.InstancedMesh(new T.CircleGeometry(.36*S,8),flat('#000'),24*8),M=new T.Object3D;let n=0;for(let i=0;i<24;i++)for(let j=0;j<8;j++){M.position.set((-15+i*1.3+(j%2)*.65)*S,(-4.2+j*1.2)*S,.53*S);M.updateMatrix();D.setMatrixAt(n++,M.matrix)}D.userData.ink=1;D.frustumCulled=false;g.add(D);pt('bmic',g,{zoom:5,n:[0,-.6,1]});
 {const s=F(cam,-25.7,44.6,-74.7,[-.8,-.6,0],[0,0,1]);s.add(rb(1,2.2,.12,.45,dk,0));pt('speaker',s,{zoom:3,n:[0,0,1]})}
 const b=G(U,0,-93,50.6);b.add(rb(26,27,1,2.4,blk,.3));const s=new T.Group;put(b,s,0,0,.9);put(s,box(20,25,.4,sm2),0,0,0);for(const x of [-9.8,9.8]){put(s,box(1.3,25,2.3,sm2),x,0,0);put(s,box(3.600,25,.8,sm2),x*.84,0,1.6)}put(s,box(17,1.6,1.4,met),0,12,0);
 if(XC10){put(s,cyl(5,.2,k.mat('#101112')),0,-1,.4);put(s,cyl(1.3,.45,nik),0,0,.5);for(const [x,y] of [[-2.4,-5],[2.4,-5],[-2.4,-7.6],[2.4,-7.6]])put(s,cyl(.75,.4,nik),x,y,.4);put(s,rb(9,8,.1,1,k.mat('#101112'),0),0,-6,.4)}else{put(s,ring(4,2.4,.6,nik),0,0,.4);put(s,cyl(2.400,.4,'#050505'),0,0,.4);for(const x of [-4.6,4.6])for(const y of [7,-7])scr(s,x,y,.4,1.5,nik)}
 pt('shoe',s,{zoom:5,n:[0,-.6,1]});
 for(const sx of [1,-1]){const m=F(cam,sx*31.6,38.6,-97,[0,0,-sx],[-sx*.62,.78,0]);m.add(rb(18.5,6.4,.5,2.4,dk,.1));const r=frame(16,4.8,2.6,1.200,1.600,blk);put(m,r,0,0,.2);pt('strap',m,{zoom:4.500,n:[sx*.8,.6,-.2]})}}
/* left side: FOCUS switch, buttons 1 and 2, terminal covers */
{const P=G(L,73,-1,38.6);P.add(plate(cv(0,0,[[0,10.8],[180,10.8],[90,25],[270,25],[60,24],[300,24]],14,72),3.2,bd2,.6));const z=3.35;
 {const g=G(P,3.4,14.2,z);g.add(frame(10.4,7.2,.5,.5,1.8,blk));g.add(rb(9.4,6.2,.1,1.3,dk,0));const n=G(g);n.add(rb(4.6,5.9,1.6,.8,btn,.3));put(n,box(.55,3.2,.05,'#e9eceb'),0,.8,1.62);slide('focussw',g,n,{1:[-2.2,0],0:[2.2,0]},s=>s.mf?1:0,{zoom:3.6,n:[0,0,1]});put(P,txt('FOCUS',1.6),3.4,22,z);put(P,txt('M  •  •  A',1.5),3.4,19.2,z)}
 for(const [id,y,s,n] of [['b1',.8,'DISP.',1],['b2',-13,'PUSH AF',2]]){const g=G(P,1.6,y,z);g.add(ring(4.6,3.8,.7,blk));const b=G(g);b.add(cyl(3.7,1.3,btn,{top:3.4}));put(b,txt(String(n),2.6),0,0,1.36);pt(id,g,{zoom:3.4,n:[0,0,1]});put(P,txt(s,1.8),1.6,y+6.3,z)}
 const cl=G(L,0,0,0),op=G(L,0,0,0);
 {const m=G(cl,95.2,24,39.4);m.add(rb(15.6,17.6,3.6,2.4,blk,.7));put(m,txt('MIC',1.900,{color:'#7d8385'}),0,0,3.7);pt('termcov',m,{zoom:5,n:[0,0,1]});const d=G(cl,95.2,-5.8,39.4);d.add(rb(15.6,41,3.6,2.4,blk,.7));const c='#7d8385';put(d,txt('HDMI',1.9,{color:c}),0,13,3.7);put(d,txt('USB',1.9,{color:c}),0,2,3.7);put(d,txt('DC IN\n8.4V',1.9,{color:c}),0,-10.500,3.7);pt('termcov',d,{zoom:5,n:[0,0,1]})}
 kx('open',cl,true);
 {const b=G(op,95,3.3,38.800);b.add(rb(17,58,.4,2,dk,0));b.add(frame(17.600,59,1,.7,2.4,bd2));const lb=(s,x,y,r)=>{const t=txt(s,1.500);if(r)t.rotation.z=PI/2;put(b,t,x,y,.5)};
  const J=(id,o,x,y)=>{put(b,o,x,y,.4);pt(id,o,{zoom:3,n:[0,0,1]})};
  J('mic',k.jk(2,gold),-3,20.6);lb('MIC',1.8,16.4);{const h=new T.Group;h.add(frame(3.6,11.2,1,.5,.6,nik));h.add(box(2.6,10,.15,'#000'));put(h,box(.7,8,.5,k.mat('#25282a')),.2,0,.1);J('hdmi',h,-2.6,3.6)}lb('HDMI OUT',2,3.6,1);
  {const h=new T.Group;h.add(frame(4.4,7.8,1,.5,.6,nik));h.add(box(3.4,6.800,.15,'#000'));put(h,box(.9,5,.6,k.mat('#25282a')),.4,0,.1);J('usb',h,-2.6,-10)}lb('USB',2,-10,1);
  {const h=k.jk(2.2,k.mat('#1c1e20'));put(h,cyl(.65,.7,nik),0,0,.4);J('dcin',h,-3.6,-24)}lb('DC IN',3,-20);
  for(const [y,h] of [[20.6,17.6],[-9,41]]){const f=F(op,103.8,y+3.3,41,[.35,0,1],[0,1,0]);put(f,rb(15.6,h,2.6,2.2,blk,.5),9,0,-1.3)}kx('open',op)}
 /* AUDIO terminal of the XC15 */
 if(!XC10){const A=F(cam,30.2,39.6,-78,[0,0,-1],[-.69,.72,0]);A.add(ring(9.8,6.8,1.6,bd2));const c=G(A);c.add(cyl(10,6.2,blk,{top:9.4}));put(c,rb(5,3,5,1,blk,.3),0,-9.8,0);put(c,txt('AUDIO',2,{color:'#7d8385'}),0,0,6.3);pt('audio',c,{zoom:4.5,n:[0,0,1]});kx('open',c,true);kx('ma',c,true);
  const o=G(A);o.add(ring(6.6,5.6,5,met));o.add(cyl(5.6,1.6,'#0a0a0b'));for(let i=0;i<12;i++){const a=i/12*2*PI;put(o,cyl(.42,.5,gold),3.9*Math.cos(a),3.9*Math.sin(a),1.6)}for(let i=0;i<4;i++)put(o,cyl(.42,.5,gold),1.6*Math.cos(i*PI/2),1.6*Math.sin(i*PI/2),1.6);put(o,rb(1.3,1.6,3.4,.3,'#0a0a0b',.1),0,5.1,1.4);pt('audio',o);const cc=F(o,0,-13.6,-1.5,[1,0,0],[0,-.35,-.94]);cc.add(cyl(10,3,blk));kx('open',o);
  const hang=F(A,0,-13.600,-1.5,[1,0,0],[0,-.35,-.94]);hang.add(cyl(10,3,blk));kx('ma',hang)}}
/* ================= screen ================= */
const lcdG=G(E,0,36,117);{const f=G(lcdG,0,-32.5,-2.2),p=rb(83.6,61.2,6.6,3,blk,.8);f.add(p);put(f,rb(68.5,46.4,.25,1.6,gl,.1),0,2.2,6.6);
 const sc=k.screen(64.5*S,42.9*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XC_LCD.start(XC10?'xc10':'xc15')}catch(e){q=window.XC_LCD.start(XC10?'xc10':'xc15')}c.save();c.setTransform(w/640,0,0,h/426,0,0);window.XC_LCD(c,q);c.restore()});const w=G(f,0,2.2,6.95);w.add(sc);pt('lcd',w,{zoom:6,n:[0,0,1]});put(f,txt('Wi-Fi',1.800),-29.5,27.300,6.7);
 pt('panel',p,{zoom:8,n:[0,0,1],at:[-30*S,-28*S,6*S]});
 const t=lcdG.clone(true);E.add(t);t.rotation.x=-PI/2;t.position.set(0,37*S,117*S);kx('tilt',lcdG,true);kx('tilt',t);
 const arms=G(E);for(const x of [-30,30])put(arms,rb(5,9,2.4,1,bd2,.3),x,31,113.5);put(arms,rb(70,50,.6,2,k.mat('#0d0e10',{roughness:.75}),.1),0,3,113.9);kx('tilt',arms)}
/* ================= grip: it turns around the arm ================= */
const gp=G(cam,0,0,-80),GG=G(gp,0,0,80);{const arm=F(cam,0,0,-80,[0,0,1],[0,1,0]);put(arm,cyl(21,6,blk,{top:20}),0,0,33.4);put(arm,cyl(19.6,12,bd2),0,0,38);put(arm,ring(20,19,1,dk),0,0,41);pt('griparm',arm,{zoom:7,n:[0,.5,1],at:[0,18*S,42*S]});
 const Y=[[44.2,64,108,51.5,77.5],[43.4,58,113,48.500,80],[40.5,54,117.4,46.4,81.6],[36,48.5,119,45.600,82.6],[31,43.2,119.4,45.2,83],[26,41.500,119.5,45.2,83],[21,42.6,119.5,45.800,83],[15,47,119.5,46.8,83],[8,49.6,119.4,48.4,83],[0,50.200,119.3,49.4,83],[-20,50.4,119,49,82.8],[-34,51,117.6,48.3,82.5],[-40,53,113.6,48,82.3],[-45,59.5,106.500,48.2,82],[-49,68,98,49,81.300],[-51,74.500,91,50.500,79.8]];
 const sl=(q,d=0)=>{const [y,f,r,a,b]=q,cx=(a+b)/2,cu=(f+r)/2,hw=(b-a)/2+d,hf=(r-f)/2+d,dg=(hw+hf)*.7071;return cv(cx,cu,[[0,hw],[180,hw],[90,hf],[270,hf],[45,dg*.95],[135,dg*.93],[270-32,(hw*.53+hf*.848)*.885],[270+32,(hw*.53+hf*.848)*.885],[205,(hw*.906+hf*.423)*.98],[335,(hw*.906+hf*.423)*.98]],12,144).map(([w,u])=>[-w,y,-u])};
 const rs=fine(Y.map(q=>sl(q)),3),b=loft(rs,blk,{crease:40});GG.add(b);pt('grip',b,{zoom:9,n:[-1,.1,.5],at:[-82*S,0,-80*S]});
 /* rough covering */
 const at2=y=>{for(let i=1;i<Y.length;i++)if(y>=Y[i][0]){const A=Y[i-1],B=Y[i],t=(A[0]-y)/(A[0]-B[0]);return A.map((v,j)=>v+(B[j]-v)*t)}return Y.at(-1)},
  skin=(y0,y1,a0,a1)=>{const q=[],n=14;for(let j=0;j<=n;j++){const y=y0+(y1-y0)*j/n,c=at2(y),e=j==0||j==n?.1:.45,o=sl(c,e),i=sl(c,-1),A=[];for(let s=Math.round(a0*.4);s<=Math.round(a1*.4);s++)A.push(o[(s+144)%144]);const Z=[];for(let s=Math.round(a1*.4);s>=Math.round(a0*.4);s--)Z.push(i[(s+144)%144]);q.push([...A,...Z])}const m=loft(q,pad,{crease:36});GG.add(m);return m};
 pt('grip',skin(24,-41,214,362));pt('grip',skin(1,-31.5,38,122));
 const Eg=F(GG,0,0,0,[-1,0,0],[0,1,0]),Rg=F(GG,0,0,0,[0,0,1],[0,1,0]),Ug=F(GG,0,0,0,[-1,0,0],[0,0,1]);
 put(Eg,rb(15.6,15.600,.7,2.4,pad,.3),60,25,119);
 /* rear: joystick, MENU, MAGN. */
 {const g=G(Eg,57.2,7.4,119.3);g.add(ring(7.2,6.6,.9,bd2));g.add(cyl(6.6,.8,blk,{top:6}));g.add(ring(3.4,2.7,1.6,btn));g.add(cyl(2.6,2.2,btn,{top:2.2}));for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.CircleGeometry(.75*S,3),flat('#c9cecd'));t.userData.ink=1;t.rotation.z=a;put(g,t,4.9*Math.cos(a),4.9*Math.sin(a),.95)}pt('joy',g,{zoom:3.6,n:[0,0,1]})}
 {pt('menu',rnd(Eg,70.2,7.4,119.2,3.7,''),{zoom:3.4,n:[0,0,1]});put(Eg,txt('MENU',2),70.2,13.700,119.55)}
 {const g=F(GG,-73.6,37.2,-114.6,[-1,0,0],[0,.76,.65]);g.translateZ(.4*S);put(g,cyl(6.8,5,blk),0,0,-5);g.add(cyl(6.8,2.8,blk,{top:6}));put(g,ring(4.4,3.8,.7,bd2),0,0,2.6);put(g,cyl(3.7,4.1,btn,{top:3.4}),0,0,0);put(g,txt('3',2.6),0,0,4.16);const t=F(GG,-73.6,28.600,-119.65,[-1,0,0],[0,1,0]);t.add(txt('MAGN.',1.9));pt('b3',g,{zoom:3.4,n:[0,.4,-1]})}
 /* top of the grip */
 {const z=44.2;const q=(id,w,u,s,x)=>{const g=rnd(Ug,w,-u,z,3.4,'');pt(id,g,{zoom:3.4,n:[0,-.6,1]});if(s)put(Ug,txt(s,1.900),w+(x||0),-u+6.2,z+.06);return g};q('onoff',55,83.4,'ON/OFF',-.8);q('play',69.4,83.4);{const f=G(Ug,69.4,-77,z+.05);line(f,[[-1.9,-1.4],[1.9,-1.4],[1.9,1.4],[-1.9,1.4],[-1.9,-1.4]],.25,0);const t=new T.Mesh(new T.CircleGeometry(.85*S,3),flat(ink));t.userData.ink=1;put(f,t,0,0,0)}
 {const g=G(Ug,63.2,-90.4,z);g.add(cyl(.7,.2,k.mat('#0d2b14')));const on=new T.Mesh(new T.CircleGeometry(.62*S,16),flat('#1f7a37'));on.userData.ink=1;put(g,on,0,0,.24);S1.push(s=>on.visible=s.pw!==0);pt('power',g,{zoom:3,n:[0,-.6,1]});put(Ug,txt('POWER/\nCHG',1.6),70.400,-91.5,z+.06)}
 {const g=G(Ug,56.4,-103.2,z-1.4),d=G(g);d.add(k.knob(10.9*S,5.6*S,{m:btn,n:48,mark:0}));put(d,cyl(10,.2,bd2),0,0,5.6);const A={M:128,Av:98,Tv:68,P:38,AUTO:8,SCN:-24};for(const n in A){const a=A[n]*PI/180,t=txt(n,n.length>2?1.700:2.300,n=='AUTO'?{color:'#3fc6a0'}:{});t.rotation.z=a-(n.length>2&&n!='SCN'?0:PI/2);if(n=='SCN')t.rotation.z=a;put(d,t,7.200*Math.cos(a),7.200*Math.sin(a),5.9)}pt('dial',d,{zoom:4,n:[0,-.6,1]});S1.push(s=>d.rotation.z=-(A[s.dial||'M']-0)*PI/180);const b=G(g);b.add(cyl(3.9,7,btn,{top:3.5}));pt('dialbtn',b,{zoom:3,n:[0,-.6,1]});put(Ug,box(2.600,.7,.05,'#e9eceb'),70.2,-103.2,z+.02)}
 {const g=G(Ug,62,-69.8,z);g.add(rb(18,5.4,.2,1.6,dk,0));const w=k.wheel(4*S,16.5*S,{m:btn});put(g,w,0,0,-1.200);pt('cdial',g,{zoom:3.6,n:[0,-.6,1]})}
 {const g=F(GG,-61.8,36.2,-52,[-1,0,0],[0,-.52,.85]);const R=G(g,0,0,0);g.translateZ(1.2*S);put(R,cyl(8.8,5,blk),0,0,-5);R.add(cyl(8.8,3.2,blk,{top:8.2}));put(R,ring(8.1,5.6,.5,bd2),0,0,3.1);const lv=G(g);const n=rb(2.300,4.6,2.2,.8,btn,.4);put(lv,n,0,-8,2);put(lv,box(.5,2.4,.05,'#e9eceb'),0,-8,4.24);pt('mpsw',lv,{zoom:3.6,n:[0,-1.2,1]});S1.push(s=>lv.rotation.z=(s.ph?-1:1)*.44);
  const b=G(g,0,0,3.2);b.add(cyl(5.4,2.2,red2,{top:5}));put(b,cyl(5,.35,red2,{top:4.2}),0,0,2.2);pt('rec',b,{zoom:4,n:[0,-1,1]});
  const c=G(Ug,55.6,-61.8,z-.1);line(c,[[-1.700,-1],[1.7,-1],[1.7,1],[-1.7,1],[-1.7,-1]],.5,.1);dot(c,0,0,.5,.1);dot(c,3.6,.8,.35,.1);const v=G(Ug,69,-62.6,z-.1);line(v,[[-1,-.8],[1.8,-.8],[1.8,.9],[-1,.9],[-1,-.8]],.8,.1);line(v,[[-2.2,-.7],[-2.2,.8]],.6,.1);dot(v,-4.400,.8,.35,.1)}}
 /* outside: headphone terminal */
 {const c=G(Rg,-99.200,18.600,82.7);c.add(rb(14,23,1,2.4,blk,.35));put(c,txt('Ω',3.600,{color:'#7d8385'}),0,0,1.05);pt('phones',c,{zoom:4,n:[0,0,1]});kx('open',c,true);const o=G(Rg,-99.2,18.6,82.700);o.add(frame(14.6,23.6,.6,.5,2.4,bd2));o.add(rb(13.6,22.6,.35,2,dk,0));const j=k.jk(2,nik);put(o,j,0,3.6,.3);pt('phones',j,{zoom:3.4,n:[0,0,1]});put(o,txt('Ω',3),3.2,-4,.45);const f=F(o,-9,-14,1,[.94,-.34,0],[.34,.94,0]);f.add(rb(14,23,1.200,2.4,blk,.35));kx('open',o)}
 /* front: tally lamp and remote sensor */
 {const g=F(GG,-65.6,-26.7,-50.7,[1,0,0],[0,1,0]);g.add(rb(7.6,18,.9,3.700,gl,.3));pt('sensor',g,{zoom:4,n:[0,0,1],at:[0,-4*S,0]});const l=G(g,0,4.4,.9),off=cyl(2.5,.25,k.mat('#3a0f0e',{roughness:.25}));l.add(off);const on=new T.Mesh(new T.CircleGeometry(2.4*S,24),flat('#ff3526'));on.userData.ink=1;put(l,on,0,0,.3);S1.push(s=>on.visible=!!(s.rec&&s.tl!==0));pt('tally',l,{zoom:3.2,n:[0,0,1]})}
 /* underside: battery */
 {const yb=u=>{const q=[[50,-39],[53,-41.4],[59.5,-46.2],[68,-49.7],[75,-51.3],[91,-51.3],[98,-49.7],[106.5,-46],[112,-42]];return at(q,u)},strip=(w0,w1,d,h,m,e=0)=>{const q=[];for(let i=0;i<=22;i++){const u=57+i*(104-57)/22,y=yb(u)-d,t=Math.min(1,.62+i*.09);const a=w0+(1-t)*(w1-w0)*.5,b=w1-(1-t)*(w1-w0)*.5;q.push([[-a,y,-u],[-b,y,-u],[-b,y+h,-u],[-a,y+h,-u]])}return loft(q,m,{crease:30})};
  const c=G(GG);c.add(strip(52,78.6,.6,2.4,blk));pt('battdoor',c,{zoom:5,n:[0,-1,0],at:[-65*S,-50*S,-80*S]});{const g=G(F(GG,0,0,0,[-1,0,0],[0,0,-1]),69,82,51.95);g.add(rb(8,12,.2,1.200,dk,0));const n=rb(2.6,11,1,.6,btn,.2);put(g,n,.6,0,.1);line(g,[[-2.2,0],[-3.4,.9],[-3.4,-.9],[-2.200,0]],.2,.25);const t=txt('BATT.\nOPEN',1.900);put(g,t,0,10,.05);c.add(g.parent);pt('battopen',g,{zoom:3.4,n:[0,0,1]})}kx('batt',c,true);
  const o=G(GG);o.add(strip(52.5,78,.45,1,dk));const B0=F(o,0,0,0,[-1,0,0],[0,0,-1]);{const g=G(B0,66,79,48.6);g.add(rb(21,38.4,3,3,k.mat('#1b1c1f'),.4));for(const y of [-4,-1.5,1,3.5])put(g,box(2.6,1.3,.2,gold),6,y,3);pt('battbay',g,{zoom:4,n:[0,0,1]});const l=rb(7,4.4,4,1,k.mat('#8a5a2a',{roughness:.5}),.3);put(B0,l,59,100.6,47);pt('battlatch',l,{zoom:3.2,n:[0,0,1]})}
  const dr=F(o,-49.4,-51,-80,[.17,-.98,0],[0,0,-1]);dr.add(plate([[2,-22],[16,-20],[24,-12],[26,0],[24,14],[18,23],[2,23]],2,blk,.4));kx('batt',o)}}
/* the grip turned by 90 degrees */
{S1.forEach(f=>f({}));KX.forEach(o=>o.visible=false);const t=gp.clone(true);KX.forEach(o=>o.visible=true);cam.add(t);t.rotation.x=-PI/2;kx('turn',gp,true);kx('turn',t)}
/* the battery next to the camera */
{const g=G(k.scene,-100,-51.2,-36);g.rotation.y=PI+.5;const b=rb(38.4,56.8,21,2.6,k.mat('#1b1c1f',{roughness:.55}),.6);const h=G(g,0,28.4,0);put(h,b,0,0,-10.5);put(h,rb(37.4,6,19.8,2,k.mat('#8d9293',{roughness:.5}),.3),0,-25.600,-9.8);put(h,txt('LP-E6N',4),0,8,10.6);put(h,txt('7.2 V   1865 mAh',2.400,{color:'#a9aeae'}),0,1,10.6);pt('battery',h,{zoom:5,n:[0,.1,1]});kx('batt',g)}
/* underside */
{const b=F(cam,0,-51.45,0,[1,0,0],[0,0,1]);const g=G(b,0,-66.8,0);g.rotation.y=0;const T1=F(cam,0,-51.4,-66.8,[-1,0,0],[0,0,-1]);T1.scale.set(1,1,1);const Q=F(cam,0,-51.4,-66.8,[1,0,0],[0,0,1]);const n=new T.Vector3(0,0,1).applyQuaternion(Q.quaternion);const D=n.y<0?Q:T1;
 const s=G(D);s.add(ring(4.6,3.300,.3,nik));s.add(cyl(3.300,.1,'#000'));pt('tripod',s,{zoom:4,n:[0,0,1]});put(D,ring(3,2.200,.25,bd2),0,(D==Q?1:-1)*13.800,0);for(const [x,y] of [[-6.5,7],[6.5,7],[-6.5,-6],[6.5,-6]])put(D,rb(7,2.200,.15,1,dk,0),x*1.1,y,0);put(D,rb(36,25.500,.15,1,k.mat('#141517',{roughness:.8}),0),0,(D==Q?-1:1)*27,0);for(const [x,y] of [[-24,13],[24,13],[-26,-39],[26,-39]])scr(D,x,y*(D==Q?1:-1),0,1.500,bd2)}
/* ================= lens hood ================= */
{const N=96,sq=(a,b,n,u,d=0)=>Array.from({length:N},(_,i)=>{const t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t),q=(Math.abs(c/a)**n+Math.abs(s/b)**n)**(-1/n);return [q*c,q*s,-u]});
 const h=loft([sq(52,43,9,-38),sq(50,42,8,-22),sq(46,40.5,5,-6),sq(41.500,39.6,3,3),sq(39.4,39.4,2,8),sq(37.9,37.9,2,8),sq(37.9,37.9,2,3),sq(37,37,2.200,-1),sq(44.4,38.9,5,-7),sq(48.6,40.5,8,-22),sq(50.6,41.600,9,-37.4),sq(52,43,9,-38)],k.mat('#0b0c0e',{roughness:.6}),{c0:0,c1:0,crease:34});cam.add(h);
 pt('hood',h,{zoom:9,n:[.7,.3,.8]});kx('hood',h)}
/* ================= viewfinder unit ================= */
{const g=G(E,0,3.5,0),R=(w,h,y,u,p=12)=>cv(0,0,[[0,w],[180,w],[90,h],[270,h]],p,96).map(([a,b])=>[a,b+y,u]);
 const el=(w,h,y,u,b=0)=>Array.from({length:96},(_,i)=>{const t=i/96*2*PI,c=Math.cos(t);return [w*c,h*Math.sin(t)+y,u+b*c*c]});
 const b=loft([R(44.6,33.4,0,116),R(44.6,33.4,0,127),R(43.4,32.4,.4,129),R(38,31.4,3,140,7),R(30,29.500,10,152,5),R(23.5,25.500,17,164,3.5),R(21.6,22.500,21,172,2.6)],blk,{c0:1,crease:26});g.add(b);pt('vf',b,{zoom:10,n:[.8,.3,.6],at:[30*S,10*S,140*S]});
 put(g,rb(80,58,.4,2,dk,0),0,0,115.6);
 const n=loft([el(21.2,22,21,171),el(21.4,22.2,21.6,176),el(21,21.8,22,184)],bd2,{crease:26});g.add(n);
 const ec=loft([el(20.4,21,22,183),el(20.4,21,22,187),el(24.5,22.500,23.5,194,3),el(28.500,24,24.5,196,5),el(27.6,23,24.5,196.8,5),el(22,19.500,23.5,193,2),el(16.5,16.5,22,188),el(16,16,22,185)],rub,{c0:0,crease:40});g.add(ec);pt('eyecup',ec,{zoom:6,n:[.3,.2,1],at:[0,22*S,195*S]});put(g,cyl(16.2,.3,'#030304'),0,22,184.500);{const q=k.mesh(new T.SphereGeometry(13*S,32,16),k.mat('#16203a',{roughness:.05,metalness:.4}));q.scale.z=.25;put(g,q,0,22,184.8)}
 {const d=F(g,0,43.900,177.5,[1,0,0],[0,.05,-1]);d.add(rb(13,4.6,.5,2.200,dk,.1));for(const x of [-4.6,4.6])dot(d,x,0,.4,.56);put(d,rb(3.6,3.600,1.4,1,btn,.3),0,0,.3);pt('diopter',d,{zoom:4,n:[0,1,.9]})}
 {const l=F(g,-44.7,0,121.5,[0,0,1],[0,1,0]);l.add(rb(9,20,2.4,1.600,btn,.5));put(l,rb(5.5,9,.8,.8,bd2,.2),0,2,2.400);for(let i=0;i<4;i++)put(l,box(4.4,.5,.3,dk),0,-.6+i*1.700,3.2);pt('vflatch',l,{zoom:4.500,n:[-1,.1,.3]})}kx('vf',g)}
/* ================= MA-400 microphone adapter ================= */
if(!XC10){const M=G(cam);kx('ma',M);const md=k.mat('#111214',{roughness:.6});
 /* foot, lock wheel and column */
 const Um=F(M,0,0,0,[-1,0,0],[0,0,1]),ft=G(Um,0,-93,54);put(ft,rb(18,22,1.4,1,met,.2),0,0,-2.6);put(ft,k.knob(12.5*S,4.4*S,{m:btn,n:54,mark:0}),0,0,.4);pt('mabase',ft,{zoom:5.5,n:[0,-1,.35]});
 put(Um,rb(30,34,26,5,md,1),0,-89,58.6);
 {const c=G(E,0,0,0);M.add(c);const W=F(M,0,86,-106,[-1,0,0],[0,1,0]);W.add(k.knob(12.5*S,4*S,{m:btn,n:54,mark:0}));put(W,rb(17,20,2.200,1,met,.3),0,0,4.2);for(const y of [-3,3])put(W,cyl(1,.3,dk),0,y,6.5);pt('maclampbase',W,{zoom:5,n:[.3,.2,-1]})}
 /* housing */
 const o=(d,y)=>cv(0,-52,[[0,38+d],[180,38+d],[90,43+d],[270,43+d],[45,53+d],[135,53+d],[225,53+d],[315,53+d]],18,96).map(([x,z])=>[x,y,z]);
 const hs=loft([o(-3.5,79),o(-1,80),o(0,82.500),o(0,106),o(-.4,106.3),o(-.4,107),o(0,107.300),o(-1,122),o(-2.5,125),o(-6,127)],md,{crease:28});M.add(hs);pt('ma400',hs,{zoom:12,n:[.5,.4,1]});
 {const f=F(M,0,97,-8.9,[1,0,0],[0,1,0])}
 /* top panel, read from behind; the dials are on the grip side */
 const P=G(Um,0,-52,126.6);P.add(plate([[-26,-38.500],[20,-38.5],[20,-36.500],[26,-36.500],[26,36.500],[20,36.5],[20,38.5],[-26,38.5]],1.800,bd2,.4));const mx=x=>(x-411)*.31,my=y=>-(y-410)*.31,z=1.86,tx=(s,x,y,h=2.5,al)=>{const t=txt(s,h);put(P,t,mx(x),my(y),z);return t};
 for(const i of [0,1]){const d=i*115,n=i+1;tx('CH'+n,430,316+d);tx('A •',372,320+d);tx('M •',372,336+d);tx('• LINE',398,364+d);tx('• MIC',395,377+d);tx('• MIC+48V',408,390+d);tx('INPUT '+n,411,404+d);
  const sw=(id,x,y,h)=>{const g=G(P,mx(x),my(y),1.8);g.add(frame(8.4,h,.4,.5,4.1,blk));g.add(rb(7.4,h-1,.1,3.600,dk,0));const q=G(g);q.add(rb(6,7.4,1.6,2.6,k.mat('#24272a'),.3));for(const a of [-1,1])put(q,box(5,.6,.4,'#101112'),0,a*1.1,1.500);return [g,q]};
  {const [g,q]=sw('l',397,325+d,14.5);slide('malevel'+n,g,q,{A:[0,3],M:[0,-3]},s=>(s.am||['A','A'])[i],{zoom:4,n:[0,-.6,1]})}{const [g,q]=sw('i',361,376+d,18.500);slide('mainput'+n,g,q,{LINE:[0,5],MIC:[0,0],'48V':[0,-5]},s=>(s.inp||['MIC','MIC'])[i],{zoom:4,n:[0,-.6,1]})}
  {const g=G(P,mx(459),my(354+d),1.8),D=G(g);D.add(k.knob(10.6*S,3.4*S,{m:btn,n:44,mark:0}));put(D,cyl(8.6,.15,md),0,0,3.4);for(const [s,a] of [['0',180],['5',130],['10',60]]){}for(let j=0;j<=10;j++){const a=(262-j*20.4*1.0)*PI/180,l=rb(j%5?.45:.8,j%5?1.3:2,.05,.1,k.mat('#dfe3e2'),0);l.rotation.z=a-PI/2;put(D,l,7.200*Math.cos(a),7.2*Math.sin(a),3.56);if(j%5==0){const t=txt(String(j),2);t.rotation.z=a-PI/2;put(D,t,4.8*Math.cos(a),4.8*Math.sin(a),3.58)}}dot(P,mx(418),my(354+d),.6,z);pt('madial'+n,g,{zoom:4.5,n:[0,-.6,1]})}}
 put(P,rb(11,3.6,.06,1.7,k.mat('#dfe3e2'),0),mx(459),my(411),1.8);put(P,txt('AUDIO',2.400,{color:'#08090a'}),mx(459),my(411),1.9);line(P,[[mx(338),my(411)],[mx(405),my(411)]],.3,1.86);
 /* grip side: INPUT 1, INPUT 2, AUDIO */
 const Rm=F(M,0,0,0,[0,0,1],[0,1,0]);{const b=G(Rm,-47.500,95.5,36.6);b.add(rb(54,29,4,3.500,blk,.8));for(const [n,x] of [[1,13],[2,-13]]){const g=G(b,x,1.500,4);g.add(k.xlr(3,{r:11.600*S,m:nik,a:.52}));put(g,rb(4.400,5,2,.8,nik,.3),0,-11.500,0);put(b,txt('INPUT '+n,2.200),x,-12.900+0*n,4.06);pt('maxlr'+n,g,{zoom:4.5,n:[0,0,1]})}
  const a=G(Rm,-85,91,34.500);a.add(rb(17,22,4,2,blk,.6));const t=G(a,0,0,4);t.add(ring(7.4,6.200,3,nik));t.add(cyl(6.2,.8,'#08090a'));for(let i=0;i<12;i++){const q=i/12*2*PI;put(t,cyl(.45,.5,gold),4.300*Math.cos(q),4.3*Math.sin(q),.8)}pt('maaudio',t,{zoom:4,n:[0,0,1]});const l=txt('AUDIO',1.9);l.rotation.z=-PI/2;put(a,l,-7.200,5,4.05)}
 /* microphone holder at the front of that side */
 {const H=G(Rm,0,0,0);put(H,rb(16,15,12,2,blk,.6),-22,120,34);put(H,rb(13,26,8,2,blk,.6),-20,134,40);const Q=F(M,-70,146,-15,[1,0,0],[0,1,0]);put(Q,rb(24,10,14,2,blk,.6),14,-8,-9);
  const r=new T.Group;r.add(ring(17.500,14.500,25,blk));put(r,ring(14.6,10.4,20,k.mat('#17181a',{roughness:.9})),0,0,2.500);for(let i=0;i<8;i++){const a=i/8*2*PI;put(r,cyl(2.2,20,rub),11*Math.cos(a),11*Math.sin(a),2.5)}put(Q,r,0,0,-12.5);pt('maholder',r,{zoom:7,n:[-.4,.2,1]});
  const s=F(Q,8.500,14.5,0,[1,0,0],[0,0,-1]);s.add(cyl(3,4,nik));put(s,k.knob(4*S,8*S,{m:nik,n:22,mark:0}),0,0,2.500);pt('malock',s,{zoom:4,n:[.3,-1,.4]});const c=G(Q,6,-19,-4);c.add(rb(9,3.4,12,1.600,blk,.5));put(c,rb(3,5,12,1,blk,.4),-5,1.500,0);pt('maclamp',c,{zoom:4.500,n:[-.3,-.6,1]})}
 /* socket under the housing */
 {const d=F(M,0,79,-30,[-1,0,0],[0,0,-1]),nn=new T.Vector3(0,0,1).applyQuaternion(d.quaternion);const q=nn.y<0?d:F(M,0,79,-30,[1,0,0],[0,0,-1]);const s=G(q);s.add(ring(6.500,3.400,.8,nik));s.add(cyl(3.400,.15,'#000'));pt('masock',s,{zoom:4.500,n:[1,0,.25]})}
 /* unit cable UN-5 with its clamp */
 {const c=G(M),bl2=k.mat('#0c0d0e',{roughness:.7}),end=(p,x,y,z,X,Y)=>{const g=F(p,x,y,z,X,Y);g.add(cyl(7.200,8,nik));put(g,cyl(6.400,16,bl2,{top:4.400}),0,0,8);return g};
  const a=F(c,-42.6,91,-85,[0,0,1],[0,1,0]);a.add(cyl(7.2,8,nik));put(a,cyl(6.4,14,bl2,{top:4.4}),0,0,8);
  const b=F(c,31.200,40.5,-78,[0,0,-1],[-.69,.72,0]);b.add(cyl(7.2,9,nik));put(b,cyl(6.4,16,bl2,{top:4.4}),0,0,9);
  pt('maaudio',a);tube(c,[[-62,91,-85],[-76,93,-92],[-80,97,-112],[-62,101,-134],[-24,103,-142],[20,104,-138],[56,104,-122],[70,98,-100],[66,82,-84],[56,66,-79],[48,57,-78]],3.4,bl2);pt('cable',c,{zoom:10,n:[.6,.4,-.7],at:[50*S,90*S,-110*S]});
  const q=G(c,-2,96,-114);put(q,rb(13,26,8,3,blk,.8),0,2,-6);put(q,rb(15,9,17,3.500,blk,.8),0,8,-32);pt('cableclamp',q,{zoom:5,n:[.3,.2,-1]})}}
/* ================= RC-6 remote controller ================= */
{const g=G(k.scene,10,-51.300,92);g.rotation.y=-.25;const m=k.mat('#c9cccc',{roughness:.5}),o=[];for(let i=0;i<48;i++){const t=i/48*2*PI;o.push([15*Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**.8,28*Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**.75])}
 const b=G(g);b.rotation.x=-PI/2;b.add(plate(o,6,k.mat('#1a1b1d'),1.200));put(b,plate(o.map(([x,y])=>[x*.93,y*.95]),.9,m,.4),0,0,5.8);pt('rc6',b,{zoom:7,n:[0,1,.7]});const c=G(b,0,12,6.8);c.add(ring(7.500,6.6,.3,nik));c.add(cyl(6.4,.7,k.mat('#dfe1e0',{roughness:.5}),{top:6}));dot(c,0,0,.8,.76,'#c0352c');pt('rcbtn',c,{zoom:4,n:[0,0,1]});
 const u=G(g,38,0,0);u.rotation.x=-PI/2;u.add(plate(o,6,k.mat('#1a1b1d'),1.200));const s=G(u,0,12,6);s.add(frame(5,9,.3,.4,2.4,bd2));const n=rb(3.8,4,1.2,1.700,nik,.3);slide('rcsw',s,n,{2:[0,2],0:[0,-2]},q=>q.dly==='0'||q.dly===0?0:2,{zoom:3.4,n:[0,0,1]});s.add(n);put(u,txt('2',2.4),5.4,14,6.1);dot(u,5.4,10,.9,6.1);put(u,rb(14,11,.1,.8,k.mat('#26282a'),0),0,-4,6);kx('rc',g)}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
};
