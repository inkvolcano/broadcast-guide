/* Canon XF105 and XF100: 3D model. All sizes are in mm. Shape and places were measured in the straight-on part drawings of the instruction manual (p. 13-20), set to scale with the outer sizes on p. 176 (121 x 148 x 250 mm without hood, microphone holder and belt). Surfaces, depths between the views and colors follow product photos.
   Scale: 1 unit = 36 mm (S = 0.028 units per mm). u = distance behind the front of the lens hood, y = height above the lens axis, w = distance from the lens axis toward the grip.
   Front is +z, up is +y, the side with the buttons is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XF105_BUILD=(k,model)=>{const LO=model=='xf100';
const T=k.T,S=.028,PI=Math.PI;
const blk=k.mat('#0e0f11',{roughness:.62,metalness:.08}),bd2=k.mat('#0a0b0c',{roughness:.7}),dk=k.mat('#040405',{roughness:.8}),pn=k.mat('#060607',{roughness:.5}),btn=k.mat('#0c0d0f',{roughness:.5}),rub=k.mat('#08090a',{roughness:.85}),
 met=k.mat('#a9aeb0',{metalness:.85,roughness:.38}),nik=k.mat('#8f9597',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),red=k.mat('#d8130f',{roughness:.35}),ink='#dfe3e2',gry='#8b9092',emb='#3b3f42';
/* ---- helpers in mm ---- */
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.36*S,color:ink,...o});t.scale.x*=.62;t.traverse(q=>{const m=q.material;if(m){m.polygonOffset=true;m.polygonOffsetFactor=0;m.polygonOffsetUnits=-5000}});return t};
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
const cam=G(k.scene,0,-38,133),P3=(u,y,w)=>[-w,y,-u];
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* side with the buttons: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* grip side: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 U=F(cam,0,0,0,[-1,0,0],[0,0,1]),        /* top, read from behind: local x = w, y = -u, z = height */
 B=F(cam,0,0,0,[1,0,0],[0,0,1]);         /* underside: local x = x, y = -u, z = -height */
const pt=(id,o,x={})=>{const q=o.quaternion;if(!x.n&&Math.abs(q.w)<.9999){const v=new T.Vector3(0,0,1).applyQuaternion(q);if(v.z<.999)x={...x,n:v.toArray()}}return k.part(id,o,x)},od=q=>{let A=0;q.forEach((p,i)=>{const n=q[(i+1)%q.length];A+=p[0]*n[1]-n[0]*p[1]});return A<0?q.slice().reverse():q};
const S1=[];/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.1,r+.1,.5,o.rim||blk));const b=G(g);b.add(cyl(r,1.5,btn,{top:r-.4}));put(b,ring(r-.6,r-1.1,.1,k.mat('#212327')),0,0,1.5);if(s){const t=txt(String(s),2.3,{color:o.c||'#050607'});t.rotation.z=o.rot||0;put(b,t,0,0,1.62)}return g};
const icon=(p,s,x,y,z,h=1.9,c=ink)=>{const tri=(X,r,d=1)=>{const o=new T.Mesh(new T.CircleGeometry(r*S,3),flat(c));o.userData.ink=1;o.rotation.z=d>0?0:PI;put(p,o,X,y,z)},bar=(X,w=.5)=>{const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),flat(c));o.userData.ink=1;put(p,o,X,y,z)},r=h*.58;
 if(s=='rew'){tri(x-1,r,-1);tri(x+.9,r,-1)}if(s=='ff'){tri(x-.9,r);tri(x+1,r)}if(s=='play'){tri(x-1.8,r);bar(x+.9);bar(x+2);line(p,[[x-.7,y-.9],[x+.1,y+.9]],.25,z,c)}if(s=='prev'){bar(x-2.4);tri(x-.8,r,-1);tri(x+1.1,r,-1)}if(s=='next'){tri(x-1.1,r);tri(x+.8,r);bar(x+2.4)}if(s=='stop'){const o=new T.Mesh(new T.PlaneGeometry(1.7*S,1.7*S),flat(c));o.userData.ink=1;put(p,o,x,y,z)}};
const lockIcon=(p,x,y,z,open,c=ink)=>{const b=new T.Mesh(new T.PlaneGeometry(2*S,1.5*S),flat(c));b.userData.ink=1;put(p,b,x,y,z);line(p,open?[[x+.7,y+.7],[x+.7,y+1.8],[x+2,y+1.8],[x+2,y+1.1]]:[[x-.6,y+.7],[x-.6,y+1.7],[x+.6,y+1.7],[x+.6,y+.7]],.3,z,c)};
const rg=k.mat('#1b1c1f',{roughness:.6}),gls=(c,o,m={})=>k.mat(c,{metalness:.2,roughness:.05,transparent:true,opacity:o,...m});
/* ribs around a ring: from u0 to u1, between two radii */
const ribs=(u0,u1,r0,r1,n,f,off,m)=>{const g=new T.BufferGeometry,v=[];for(let i=0;i<n;i++){const a0=(i+off)/n*2*PI,a1=a0+f/n*2*PI,e=.12/r1*2,q=(r,a,u)=>[r*Math.cos(a),r*Math.sin(a),-u],c=[q(r0,a0-e*2,u0-.4),q(r0,a1+e*2,u0-.4),q(r0,a1+e*2,u1+.4),q(r0,a0-e*2,u1+.4),q(r1,a0,u0),q(r1,a1,u0),q(r1,a1,u1),q(r1,a0,u1)];for(const t of [[4,5,6],[4,6,7],[0,1,5],[0,5,4],[2,3,7],[2,7,6],[1,2,6],[1,6,5],[3,0,4],[3,4,7]])for(const j of [t[0],t[2],t[1]])v.push(...c[j].map(z=>z*S))}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
/* print around a ring, letters run up the button side */
const onr=(p,s,u,r,a,h,o)=>{const g=F(p,r*Math.cos(a),r*Math.sin(a),-u,[-Math.sin(a),Math.cos(a),0],[0,0,1]);g.add(txt(s,h,o))},arc=(p,s,u,r,a,h,o)=>{const st=h*.62/r;[...s].forEach((c,i)=>c!=' '&&onr(p,c,u,r,(a*PI/180)+(i-(s.length-1)/2)*st,h,o))};
const lt=(p,s,h=2.2,o={},x=0,y=0,z=.14)=>{const t=txt(s,h,o);put(p,t,x,y,z);return t};
const tri=(p,x,y,z,r,a,c=ink)=>{const t=new T.Mesh(new T.CircleGeometry(r*S,3),flat(c));t.userData.ink=1;t.rotation.z=a;put(p,t,x,y,z);return t};
/* oval slide switch: frame, dark slot and knob with grooves */
const sws=(g,w,h,kw,o={})=>{const m=G(g);m.add(frame(w,h,.7,.6,h/2-.1,blk));put(m,rb(w-1.2,h-1.2,.2,h/2-.7,dk,0),0,0,0);const n=G(m);n.add(rb(kw,h-1.6,o.t||1.5,h/2-.9,btn,.3));for(const x of [-1.2,0,1.2])put(n,box(.35,h-2.4,.25,o.c||dk),x,0,o.t||1.5);return [m,n]};
/* letters around a round terminal: d=1 above, -1 below */
const arc2=(p,s,r,d)=>{const st=1.5/r;[...s].forEach((c,i)=>{if(c==' ')return;const q=d>0?PI/2-(i-(s.length-1)/2)*st:-PI/2+(i-(s.length-1)/2)*st,t=txt(c,1.5);t.rotation.z=d>0?q-PI/2:q+PI/2;put(p,t,r*Math.cos(q),r*Math.sin(q),.35)})};
/* ================= lens barrel, p. 13-15 ================= */
{const bar=lathe(cam,[[36,29],[36.5,36],[49.6,36],[50,37],[67,37],[67.4,36],[96,36]],bd2);pt('lens',bar,{zoom:9,n:[.5,.3,1],at:[25*S,25*S,-45*S]});
 const mr=G(cam);mr.add(ribs(51.6,65.4,36.4,38,38,.8,0,rg));lathe(mr,[[50.4,36],[50.4,37.6],[51.4,38],[51.4,36]],rg);lathe(mr,[[65.6,36],[65.6,38],[66.6,37.6],[66.6,36]],rg);for(const u of [55,58.5,62])lathe(mr,[[u-.3,38],[u,37.3],[u+.3,38]],dk);
 pt('mring',mr,{zoom:7,n:[1,.25,.35],at:[39*S,0,-58.5*S]});k.screens.push(s=>{mr.rotation.z=-(s.mr||0)*.14});
 arc(cam,'HD VIDEO LENS',46.6,36.1,2,2.1);arc(cam,'10× ZOOM 4.25-42.5mm IS 1:1.8-2.8 ⌀58',46.6,36.1,180,2.1);
 lathe(cam,[[36,29],[37,28.6],[40,28],[40,25],[44,23.4],[44,21]],k.mat('#0b0c0e',{roughness:.45}));for(const r of [27.4,26.2])lathe(cam,[[40,r],[39.6,r-.3],[40,r-.6]],dk);
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,gls(c,op));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(24,.3,'#020304'),0,0,-49);for(const [r,c,h,u,o] of [[8,'#c98f45',1.8,46.4,.55],[12,'#b07c3c',2.4,46,.35],[16.4,'#2c5a7c',4.6,45.4,.36]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]});
 lathe(cam,[[43.6,21.4],[43,20.6],[43,17],[45.4,16.4]],bd2);
 {const g=G(cam,0,-23.4,-41.4),m=new T.Group;m.add(rb(9.6,7.8,2.4,1,blk,.3));put(m,rb(7.8,6.2,.3,.6,k.mat('#1a0f16',{roughness:.12,metalness:.4}),.05),0,0,2.4);g.add(m);pt('afsensor',m,{zoom:6,n:[0,0,1]})}}
/* ================= lens hood, p. 13-18 ================= */
{const N=9,ci=r=>rr(r,r,r-.01,N),z=(p,u)=>p.map(([x,y])=>[x,y,-u]),mx=(p,q,t)=>p.map(([x,y],i)=>[x+(q[i][0]-x)*t,y+(q[i][1]-y)*t]),A=rr(54.6,40.6,15,N),D=ci(36.6);
 const out=[z(rr(54,40,14.6,N),0),z(A,.8),z(rr(54.4,40.4,15,N),11),z(rr(53.8,40,15,N),11.4),z(mx(rr(53.8,40,15,N),D,.3),21),z(mx(rr(53.8,40,15,N),D,.86),33),z(D,36.6),z(ci(36.4),41)],inn=[z(ci(35),41),z(rr(37,35,31,N),37),z(rr(47,36.6,12,N),19),z(rr(52.4,38.6,13.4,N),1)];
 const h=new T.Group;h.add(loft([...out,...inn,out[0]],blk,{c0:0,c1:0,crease:26}));
 for(let i=0;i<20;i++){const t=i/20,o=rr(52.2-13.6*t,38.4-3*t,13+14*t,N),q=o.map(([x,y])=>[x*.984,y*.982]),u=2.6+i*1.65;h.add(loft([z(o,u),z(q,u),z(q,u+.5),z(o,u+.5)],dk,{c0:0,c1:0}))}
 cam.add(h);pt('hood',h,{zoom:11,n:[.5,.25,1],at:[40*S,10*S,-10*S]});k.extra('bare',h,true);
 const g=F(cam,-28.4,-34.6,-39,[0,0,1],[.78,-.62,0]),m=new T.Group;g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(-.77,.64,0),new T.Vector3(-.0,0,0).crossVectors(new T.Vector3(0,0,1),new T.Vector3(-.77,.64,0))));put(m,rb(9,8,6,1.4,blk,.5),0,0,-7);const n=G(m);n.add(cyl(3.4,6,nik,{top:3.2}));for(let i=0;i<20;i++){const a=i/10*PI;put(n,box(.4,.4,5.4,met),3.35*Math.cos(a),3.35*Math.sin(a),3)}g.add(m);pt('hoodscrew',m,{zoom:6.5,n:[.35,0,1],az:0});k.extra('bare',g,true)}
/* ================= front of the body, p. 13 and 15 ================= */
const nk=k.mat('#0f1012',{roughness:.55});
{const f=loft([[76.6,1.6],[78,0],[96,0]].map(([u,e])=>[[10,-26+e],[27,-27+e],[33.6-e,-24],[36.2-e,-18],[36.2-e,25.6],[34.2-e,29.4-e],[27,35.4-e],[10,37.4-e],[-12,37.4-e],[-26,33-e],[-30,-24]].map(([x,y])=>[x,y,-u])),blk,{crease:30});cam.add(f);pt('body',f);
 const lo=loft([[77,2],[78.6,0],[98,0]].map(([u,e])=>[[8.4-e,-22],[8.4-e,-44],[4,-48.6+e],[-40+e,-47+e],[-46+e,-36],[-46+e,-10],[-20,-10]].map(([x,y])=>[x,y,-u])),blk,{crease:30});cam.add(lo);pt('body',lo);
 /* INFRARED switch */
 {const g=F(cam,-9,-42.6,-76.9,[1,0,0],[0,1,0]),[m,n]=sws(g,14,5,7);slide('irsw',m,n,[[-3.2,0],[3.2,0]],s=>s.sw?.ir=='ON'?0:1,{zoom:6.5,n:[.1,-.75,1],az:0,el:-.05});lt(g,'ON',2,{},-4.6,4.2);lt(g,'OFF',2,{},5,4.2);dot(g,-1.8,3.6,.35);dot(g,1.8,3.6,.35);lt(g,'INFRA-\nRED',1.8,{},11.6,0)}
 const P1=(u,y)=>F(cam,36.28,y,-u,[0,0,-1],[0,1,0]);
 lt(F(cam,29.2,33.7,-85.4,[0,0,-1],[-.768,.64,0]),'OPTICAL',2.6);lt(F(cam,32.4,31,-85.4,[0,0,-1],[-.768,.64,0]),'IMAGE\nSTABILIZER',1.4);
 {const g=P1(84.4,18),m=G(g);m.add(frame(16.6,6,.7,.7,1.6,blk));put(m,rb(15.2,4.8,.2,1.2,dk,0),0,0,0);const n=G(m);n.add(rb(7.6,4,1.5,1,btn,.3));for(const x of [-1.4,0,1.4])put(n,box(.4,3.6,.3,dk),x,0,1.5);slide('ringsw',m,n,[[-3.4,0],[0,0],[3.4,0]],s=>({FOCUS:0,ZOOM:1,IRIS:2})[s.sw?.ring]??0,{zoom:5});lt(g,'FOCUS',1.7,{},-5.4,4.4);lt(g,'ZOOM',1.7,{},0,6.3);lt(g,'IRIS(ND)',1.7,{},5.6,4.4);for(const x of [-2,0,2])dot(g,x,4,.3)}
 {const g=P1(85,7.2);lt(g,'10×',3,{color:'#c8302a'});put(g,frame(9.4,4.6,.12,.35,1,k.mat('#c8302a')),0,0,.05)}
 pt('afmf',rnd(P1(85.3,-12.4),0,0,.05,3.6,''),{zoom:5});lt(P1(85.3,-5),'AF/MF',2);lt(P1(86,-23.4),'CUSTOM',2);
 /* CUSTOM dial with the button in front, p. 13 and 15 */
 {const g=G(cam,21,-38.8,-92.4),d=G(g);d.add(cyl(9.6,11.4,btn));for(let i=0;i<44;i++){const a=i/22*PI,q=G(d);q.rotation.z=a;for(let j=0;j<5;j++)put(q,rb(.9,.9,1.7,.2,btn,.15),9.6,0,1+j*2)}d.add(put(G(d),ring(9.6,6.4,.8,blk),0,0,11.4));pt('cdial',d,{zoom:5.5,n:[1,.1,.5]});k.screens.push(s=>{d.rotation.z=(s.cd||0)*.25});const b=G(g,0,0,11.4);b.add(cyl(5.8,1.5,btn,{top:5.4}));put(b,ring(3.8,3.4,.1,k.mat('#2a2d31')),0,0,1.5);pt('cbtn',b,{zoom:5,n:[1,-.12,.55]});put(cam,cyl(9,6,blk),21,-38.8,-97.6)}}
/* ================= body, p. 13-16 ================= */
const yT=u=>at([[94,36.4],[140,37.6],[190,40],[206,39.6],[213,36.6],[218,28],[222,16],[224.4,0]],u);
{const sc=u=>{const t=yT(u),b=u<100?-48.4:u>210?-51.3+(u-210)*.35:-51.3,c=Math.min(24,t-6);return [[27,b+3],[27,c],[21,Math.min(36,t-1)],[17,t],[-24,t],[-31,t-1.4],[-33,t-8],[-33,b+4],[-29,b],[24,b]].map(([x,y])=>[x,y,-u])};
 const m=loft([95,100,120,150,190,206,210,213,216,218.6,221,223,224.4].map(sc),blk,{crease:26});cam.add(m);pt('body',m,{zoom:12,n:[1,.35,.35],at:[27*S,0,-160*S]});
 /* band low on the side: higher at the front */
 const f=loft([[93.6,1.4],[95,0],[138,0],[142,3.6]].map(([u,e])=>[[20,-31.6],[27,-31.6],[31.2-e,-33.6],[31.4-e,-47],[29-e*.5,-50.4],[20,-50.4]].map(([x,y])=>[x,y,-u])),blk,{crease:26});cam.add(f);pt('body',f);
 const f2=loft([[142,0],[205,0],[216,.6]].map(([u,e])=>[[20,-31.6],[27,-31.6],[27.9-e,-33],[27.9-e,-47],[27-e,-50.4],[20,-50.4]].map(([x,y])=>[x,y,-u])),blk,{crease:26});cam.add(f2);pt('body',f2)}
const L2=(u,y,x=27.06)=>F(cam,x,y,-u,[0,0,-1],[0,1,0]),fl=(s,u,y,h=2.1,o)=>lt(L2(u,y),s,h,o),b1=(u,y)=>L2(u,y,31.46),b2=(u,y)=>L2(u,y,27.98),
 st=(u,t=.42)=>F(cam,27-6*t+.05,24+12*t+.05,-u,[0,0,-1],[-6,12,0]);
/* ---- round recess and hinge of the screen ---- */
{const g=L2(114,-1);put(g,cyl(27.6,.2,dk),0,0,-.1);for(const r of [28.4,25.6,23])put(g,ring(r,r-.5,.25,bd2),0,0,.05);
 const h=loft([[-33,2],[-30,.4],[0,0],[23,.4],[26,2]].map(([y,e])=>[[26,97],[36-e,99+e*.5],[39-e,102],[39-e,110],[36-e,112.6-e*.5],[26,113]].map(([x,u])=>[x,y,-u])),blk,{crease:26});cam.add(h);pt('lcd',h,{zoom:9,n:[.25,.05,-1],az:0,at:[86*S,0,-105*S]})}
/* ---- CF card slots, their covers and lamps, p. 13 ---- */
{const shut=G(cam),op=G(cam);k.extra('cards',shut,true);k.extra('cards',op);
 for(const [s,u,q] of [['A',150.7,-1],['B',173,1]]){
  {const g=F(shut,27,0,-u,[0,0,-1],[0,1,0]),c=new T.Group;g.add(c);c.add(plate(od([[-11,-30.8],[-11,24.4],[11,24.4],[11,-30.8]]),2,blk,.5));put(c,frame(7.4,39.6,.3,.35,3.6,bd2),2*-q,-1.2,2);put(c,frame(4.6,36,.3,.3,2.2,bd2),2*-q,-1.2,2);lt(c,'CF',2.1,{},-6.4*-q-1.4,-25.6,2.1);put(c,rb(2.7,2.8,.06,.3,k.mat('#dfe3e2'),0),-6.4*-q+1.9,-25.6,2.04);lt(c,s,2,{color:'#111'},-6.4*-q+1.9,-25.6,2.16);pt('cfcov'+s,c,{zoom:6.5})}
  {const g=F(op,27.1,0,-u,[0,0,-1],[0,1,0]);put(g,rb(21.8,55,.2,.6,pn,0),0,-3.2,0);const sl=G(g,q<0?4.4:.6,0,.2);sl.add(rb(5.6,46,.8,.8,k.mat('#25272a'),.15));put(sl,box(3.4,43.4,.2,'#000'),0,0,.75);put(sl,rb(2.6,40,2.4,.4,k.mat('#26364e'),.1),0,0,.4);pt('slot'+s,sl,{zoom:6});
   const e=G(g,q<0?4.4:.6,-26.6,.2);e.add(rb(5.4,4.8,2.4,.7,btn,.3));pt('cfej'+s,e,{zoom:4.8});{const c=G(g,q<0?-.8:-4.6,3,.2);line(c,[[-1.6,-2.6],[-1.6,2.6],[1.6,2.6],[1.6,-2.6],[-1.6,-2.6]],.2,.05);const t=txt('CF',1.9);t.rotation.z=-PI/2;put(c,t,0,.2,.1)}
   /* the covers fold out to the front and to the rear */
   const d=G(g,q*11,-3.2,1.4);d.rotation.y=q*1.15;d.add(put(G(d),plate(od([[0,-27.6],[0,27.6],[-q*22,27.6],[-q*22,-27.6]]),1.7,blk,.4),0,0,0));d.rotation.y=q*PI*.62;pt('cfcov'+s,d,{zoom:7})}
  /* switch beside the cover: it slides away from the cover */
  {const w=L2(q<0?131.6:192.4,-25.6),n=G(w,q*1.4,0,.1);w.add(frame(13.2,7.6,.6,.6,2.4,blk));put(w,rb(12,6.4,.15,2,dk,0),0,0,0);n.add(rb(5.6,5.6,1.5,1.4,btn,.3));for(const x of [-1,1])put(n,box(.35,4.4,.25,dk),x,0,1.5);const t=tri(w,q*-4.2,0,.2,1,q<0?PI:0);t.rotation.z=q<0?0:PI;pt('cfsw'+s,w,{zoom:5,n:[1,0,q<0?-.8:-.3],az:0});k.extra('cards',w,true)}
  {const m=new T.MeshBasicMaterial({color:'#8b8f8c',toneMapped:false}),g=st(q<0?152.4:170.8),c=new T.Group,l=rb(4,1.8,.4,.8,dk,.1);l.material=m;l.userData.ink=1;c.add(l);c.add(frame(5,2.8,.3,.35,1.3,blk));g.add(c);pt('cflamp'+s,c,{zoom:4.5});const f=st(q<0?146:164.4);lt(f,'CF',2,{},-1.4);put(f,rb(2.6,2.7,.06,.3,k.mat('#dfe3e2'),0),1.6,0,.06);lt(f,s,1.9,{color:'#111'},1.6,0,.18);S1.push(z=>{const v=z.cfl?.['AB'.indexOf(s)];m.color.set(v=='red'?'#ff3a2a':v=='green'?'#33d060':'#8b8f8c')})}}}
/* ---- POWER switch and lamp ---- */
{const t=st(183.6);put(t,rb(9.4,2.8,.1,1,k.mat('#dfe3e2'),0),0,0,.05);lt(t,'POWER',1.9,{color:'#111315'},0,0,.2);const g=st(202.2),q=G(g);q.add(frame(24.6,6,.7,.7,2.8,blk));put(q,rb(23,4.6,.2,2.2,dk,0),0,0,0);const n=G(q);n.add(rb(20,4.4,1.3,2.1,btn,.35));for(const x of [-4.4,4.4])put(n,box(.4,4,.3,dk),x,0,1.3);put(n,rb(4,2.2,1.9,.8,k.mat('#13a78c',{roughness:.5}),.2),0,0,.2);slide('power',q,n,[[-1.7,0],[0,0],[1.7,0]],s=>s.pw===false?1:s.md=='media'?2:0,{zoom:5});for(const [s,x] of [['CAMERA',-8],['OFF',0],['MEDIA',8]])lt(g,s,2,{},x,s=='OFF'?5.6:4.6);for(const x of [-3,0,3])dot(g,x,3.7,.35,.14);
 const m=new T.MeshBasicMaterial({color:'#5b6064',toneMapped:false}),h=F(cam,24.6,28.4,-217.9,[-.45,0,-1],[-.5,1,-.3]),c=new T.Group,l=rb(4,2,.5,.9,dk,.1);l.material=m;l.userData.ink=1;c.add(l);c.add(frame(5,3,.3,.4,1.4,blk));h.add(c);pt('pwrlamp',c,{zoom:5});S1.push(s=>m.color.set(s.pw===false?'#5b6064':s.ps?'#ff9a2a':'#33d060'))}
/* ---- operation panel 2 and the buttons below it ---- */
{for(const [y,ids] of [[18.2,[['b5','5','rew'],['b6','6','play'],['b7','7','ff']]],[7.4,[['b8','8','prev'],['b9','9','stop'],['b10','10','next']]]]){put(L2(203.2,y),frame(33,8.8,.6,.7,4.3,blk),0,0,0);ids.forEach(([id,n,ic],i)=>{const e=i-1,g=L2(203.2+e*9.6,y),q=[],r=3.6;if(e){for(let j=0;j<=8;j++){const t=PI/2+j/8*PI;q.push([-1.6+r*Math.cos(t),r*Math.sin(t)])}q.push([4.6,-r],[4.6,r]);if(e>0)q.forEach(p=>p[0]*=-1)}else q.push([-4.6,-r],[4.6,-r],[4.6,r],[-4.6,r]);g.add(plate(od(q),1.4,btn,.3));lt(g,n,1.9,{},0,1.5,1.52);icon(g,ic,0,-1.4,1.52,1.7);pt(id,g,{zoom:5})})}
 const B2=(id,u,y)=>{const g=L2(u,y);pt(id,rnd(g,0,0,.05,3.7,''),{zoom:5});return g};
 B2('slotsel',192,-15.5);B2('index',203.4,-15.5);B2('dispb',214.4,-15.5);fl('SLOT\nSELECT',192.2,-7.6,1.9);fl('INDEX',203.4,-9.4,1.9);fl('DISP./BATT.',214,-9.4,1.7);
 {const g=L2(203.4,-22.2);g.add(frame(3.8,2.4,.08,.2,.5,k.mat('#dfe3e2')));line(g,[[1,-.3],[-.9,-.3]],.22,.1);tri(g,-.7,-.3,.1,.5,PI)}
 {const g=L2(211,-23.4),c=new T.Group;c.add(ring(1.9,1.1,.3,k.mat('#8b9092')));c.add(cyl(1.1,.12,'#000'));put(c,cyl(.6,.3,btn),0,0,0);g.add(c);pt('reset',c,{zoom:4.6});lt(g,'RESET',1.9,{},5.4,0)}
 /* pictures and buttons on the low band */
 for(const [id,s,u] of [['irisb','IRIS',106.6],['gainb','GAIN',119.5],['shutb','SHUTTER',132.6]]){const g=b1(u,-41.4);const r=rnd(g,0,0,.05,3.2,'');if(id=='gainb')put(r,k.mesh(new T.SphereGeometry(.7*S,12,8),btn),0,0,1.6);pt(id,r,id=='irisb'?{zoom:5}:{zoom:5.5,n:[.8,-.25,1],az:0,el:0});lt(b1(u,-35.2),s,2)}
 put(b1(119.6,-41.4),frame(35,9.6,.35,.35,4.7,bd2),0,0,0);
 {const g=b2(162.4,-41.8),[m,n]=sws(g,12,4.8,6.4);slide('camsw',m,n,[[-2.6,0],[0,0],[2.6,0]],s=>({'FULL AUTO':0,M:1,LOCK:2})[s.sw?.cam]??1,{zoom:5});lt(g,'FULL AUTO',1.9,{},-8.4,4.9);lt(g,'M',1.9,{},0,4.9);lockIcon(g,4,4.2,.14);for(const x of [-2,0,2])dot(g,x,3.1,.3);lt(g,'CAMERA',1.9,{},0,-4.2)}
 put(b2(174,-41.6),frame(2.4,9.4,.35,.4,1.2,bd2),0,0,0);
 put(b2(190.5,-41.6),frame(26.4,9.6,.35,.35,4.7,bd2),0,0,0);pt('wbb',rnd(b2(182.4,-41.6),0,0,.05,3.4,''),{zoom:5});lt(b2(182.4,-35.4),'WB',2);const r=rnd(b2(198.7,-41.6),0,0,.05,3.4,'');put(r,k.mesh(new T.SphereGeometry(.7*S,12,8),btn),0,0,1.6);pt('wbset',r,{zoom:5});
 {const g=b2(198.7,-36);line(g,[[-2.2,-.8],[2.2,-.8]],.3,.05);line(g,[[-2.2,-.8],[-2.2,.7],[-.4,-.8]],.25,.05);line(g,[[2.2,-.8],[2.2,.7],[.4,-.8]],.25,.05);put(g,rb(1.6,1.1,.05,.3,k.mat('#dfe3e2'),0),0,.9,.02)}}
/* ================= rear, p. 16 ================= */
{const Q=F(cam,0,0,-222.4,[-1,0,0],[0,1,0]);const pl=loft([[-31,1.4],[-28,0],[40,0],[48.6,0],[50.4,3]].map(([y,e])=>[[13.4,206],[13.4,223.4-e],[-31.4,223.4-e],[-31.4,206]].map(([x,u])=>[x,y,-u])),blk);cam.add(pl);pt('body',pl);
 const o=G(Q,0,0,1);k.extra('nobatt',o);
 {const c=new T.Group;o.add(c);c.add(plate(od([[-12.4,-29.4],[-12.4,48],[29.4,48],[29.4,-29.4]]),.5,pn,.1));put(c,rb(32,40,.6,1,bd2,.1),7.6,6,.5);for(const [x,y] of [[-2.4,43.6],[7.6,37.6]])put(c,rb(4,7,.7,.6,dk,.1),x,y,.4);for(const y of [33,10,-22])for(const x of [-11.4,27.4])put(c,rb(1.7,7,3.4,.4,blk,.2),x,y,.4);for(const x of [5.2,9.6])put(c,rb(2,5.4,.8,.4,gold,.1),x,-17,.4);for(const x of [-9.4,23.8])put(c,rb(3.2,6.6,1,1.4,btn,.2),x,-19.6,.4);lt(c,'BATTERY',2.6,{},7.4,-23.8,.6);lt(c,'+',2.8,{},-5,-20,.6);lt(c,'−',2.8,{},19,-20,.6);line(c,[[-9,-26.8],[25,-26.8]],.25,.6);pt('battbay',c,{zoom:7})}
 {const b=new T.Group;put(Q,b,7.6,6.6,1);k.extra('nobatt',b,true);b.add(rb(38.2,68,17.4,2.4,k.mat('#17181b'),.8));put(b,rb(26,60,.15,2,k.mat('#3a3d42'),0),0,0,17.4);lt(b,'BP-925',4,{},0,-8,17.7);tri(b,0,24,17.7,1.4,PI/2);put(b,ring(3.6,3.1,.08,k.mat('#dfe3e2')),0,-20,17.55);lt(b,'CHECK',1.8,{},0,-20,17.8);for(let i=0;i<4;i++)dot(b,-6,0+i*5,.7,17.65,'#8b9092');pt('battery',b,{zoom:8})}
 {const g=G(Q,-9.4,54.2,-9),h=G(g);put(Q,rb(8.6,7,9,1.4,blk,.4),-9.4,53.6,-8.6);h.position.z=9.6*S;h.add(rb(6.2,4.4,2,1.1,btn,.35));for(const y of [-.9,.9])put(h,box(4.6,.35,.2,dk),0,y,2);pt('brel',h,{zoom:5,n:[-.75,-.1,1],az:0,el:.05});lt(Q,'BATT. RELEASE',2,{},-3,60,-3.6)}
 /* column with four buttons */
 const w=loft([[-31,1.6],[-27,0],[20,0],[26,1.6],[34,8]].map(([y,e])=>[[13,208],[27-e*.3,212],[27-e*.3,221-e],[26-e*.3,222.4-e],[13,223-e]].map(([x,u])=>[x,y,-u])),blk,{crease:28});cam.add(w);pt('body',w);
 const C=(id,y,s,n)=>{const g=F(cam,20.4,y,-222.86,[-1,0,-.05],[0,1,0]);pt(id,rnd(g,0,0,0,3.4,n,{c:'#aab0b2'}),{zoom:5});lt(g,s,1.8,{},0,s.includes('\n')?6.9:5.9,.1)};C('psave',16.3,'POWER\nSAVE','');C('b1',2.8,'POWERED IS',1);C('b2',-10.9,'ZEBRA',2);C('b3',-24.6,'WFM',3);
 /* cover over the lower terminals */
 {const h=loft([[-51,2],[-49.6,0],[-34,0],[-31.6,1]].map(([y,e])=>[[18.6-(y<-40?1.6:0),208],[18.6-(y<-40?1.6:0),226.6-e],[-31.8+(y<-40?1.6:0),226.6-e],[-31.8+(y<-40?1.6:0),208]].map(([x,u])=>[x,y,-u])),blk);cam.add(h);pt('body',h);
  const g=F(cam,-6.6,-41.4,-226.7,[-1,0,0],[0,1,0]),q=od([[-23.4,-8],[-24.6,8.4],[-9,8.4],[-7.6,5.6],[7.6,5.6],[9,8.4],[24.6,8.4],[23.4,-8]]),c=new T.Group;g.add(c);k.extra('open',c,true);c.add(plate(q,1.9,blk,.5));const hp=(p,x,y,z)=>{const a=[];for(let i=0;i<=8;i++){const t=i/8*PI;a.push([x+1.5*Math.cos(t),y+1.3*Math.sin(t)])}line(p,a,.25,z);for(const s of [1,-1])line(p,[[x+s*1.5,y],[x+s*1.2,y-1.3]],.5,z)};hp(c,-13.4,0,2);lt(c,'AV',2.1,{},.4,0,2);lt(c,'DC IN\n8.4V',2,{},12.6,1.4,2);lt(c,'⊖-⊙-⊕',2,{},12.6,-4.4,2);pt('rcover',c,{zoom:6});
  const o=G(g);k.extra('open',o);o.add(plate(od([[-23.4,-8],[-24.6,8.4],[24.6,8.4],[23.4,-8]]),.2,pn,0));const J=(id,x,y,r,h,c)=>{const t=G(o,x,y,.2);t.add(ring(r,h,1,c));t.add(cyl(h,.2,'#000'));pt(id,t,{zoom:4.8})};J('hp',-15,.2,3.7,1.8,nik);J('av',-.2,-2.4,3,1.75,k.mat('#c9a227',{roughness:.4}));{const t=G(o,15.4,-1.6,.2);t.add(rb(11,7.6,.3,1,blk,.05));put(t,ring(2.8,1.1,1,dk),0,0,.3);put(t,cyl(1,.9,met),0,0,.3);pt('dcin',t,{zoom:4.8})}hp(o,-9,5,.3);lt(o,'AV',2,{},1.6,4.4,.3);lt(o,'DC IN 8.4V',2,{},15.4,5.2,.3);
  const d=G(o,0,-8.6,.6);d.rotation.x=1.9;d.add(plate(od(q.map(([x,y])=>[x,y+8])),1.8,blk,.5));pt('rcover',d,{zoom:6})}}
/* ================= grip, p. 14-18 ================= */
const gT=[[74,14],[78,18.4],[96,21],[113,23],[124,27.4],[138,29.6],[151,31.4],[175,35],[192,38],[204,40],[209,39.4],[214,36],[218,31]],gW=[[74,50],[78,53],[96,54.4],[120,56],[151,58],[175,60],[204,62],[210,63],[214,62],[218,56]],gB=[[74,0],[96,1],[120,3],[151,7],[175,13],[192,17],[204,18.4],[210,17],[214,13],[218,6]];
const top=u=>at(gT,u),
 /* sloping face of the grip that carries the SD card cover: distance from the lens axis, and a frame on it */
 sf=(u,y)=>{const t=top(u);return at(gW,u)-2.4+(t-6-y)/(t-9)*(at(gB,u)+2.4)},sF=(p,u,y,d=0)=>{const a=(sf(u-3,y)-sf(u+3,y))/6,b=(sf(u,y+3)-sf(u,y-3))/6,X=new T.Vector3(-a,0,1).normalize(),Y=new T.Vector3(-b,1,0),n=new T.Vector3().crossVectors(X,Y).normalize();return F(p,-sf(u,y)+n.x*d,y+n.y*d,-u+n.z*d,X.toArray(),Y.toArray())};
{const s=u=>{const t=at(gT,u),w=at(gW,u),b=at(gB,u),e=u<76?4:u>214?(u-214)*1.4:0;return [[27,t],[w-15,t],[w-7,t-2],[w-2.4,t-6],[w-2.4+(b+2.4)*.5,t-6-(t-9)*.5],[w+b,3],[w+b*.92,-2],[w+b*.55,-10],[w-1-b*.2,-24+e],[46,-38+e],[35,-46+e],[27,-49+e]].map(([x,y])=>[-x,y,-u])},m=loft(fine([74,78,96,113,124,138,151,175,192,204,210,214,218].map(s),2),blk,{crease:38});cam.add(m);pt('grip',m,{zoom:10,n:[-1,.3,.1],at:[-62*S,0,-150*S]});
 /* pod with the BNC terminals; on the XF100 this is a plain block */
 const pr=(e,x)=>rr(11.2-e,21.4-e,5-e*.6,6).map(([a,y])=>[x,y-7.4,-79.2+a]),pd=loft([pr(0,-34),pr(0,-56.4),pr(.6,-58),pr(2,-58.8)],blk,{crease:30});cam.add(pd);pt('grip',pd);
 if(!LO){const g=F(cam,-58.8,-7.4,-79.2,[0,0,1],[0,1,0]);const B=[['sdi',10,'HD/SD\nSDI'],['genlock',-9.4,'GEN-\nLOCK/\nTC']];for(const [id,y,s] of B){const c=new T.Group;put(g,c,0,y,0);k.extra('open',c,true);c.add(cyl(8,2.6,blk,{top:7.4}));put(c,ring(6.6,6.2,.1,bd2),0,0,2.6);lt(c,s,1.9,{},0,0,2.7);put(c,rb(4,3,1.4,1,blk,.3),7.6,0,0);pt(id,c,{zoom:5});const o=new T.Group;put(g,o,0,y,0);k.extra('open',o);o.add(ring(6.4,5.6,.3,bd2));o.add(ring(4.8,3.9,6.6,nik));put(o,cyl(3.9,2,'#0a0a0a'),0,0,0);put(o,ring(2.6,1.7,5,k.mat('#d8d8d2')),0,0,1);put(o,cyl(.6,5,gold),0,0,1);for(const s of [1,-1]){const q=cyl(.8,1.3,nik);q.rotation.y=s*PI/2;put(o,q,s*4.7,0,4.6)}pt(id,o,{zoom:5});arc2(o,id=='sdi'?'HD/SD SDI':'GENLOCK/TC',7.4,id=='sdi'?1:-1)}
  /* the rubber covers hang from a strip at the rear edge */
  const h=G(g,-11.6,0,.6);k.extra('open',h);for(const [id,y] of [['sdi',10],['genlock',-9.4]]){const c=new T.Group;put(h,c,-9,y,0);c.add(cyl(8,2.4,blk,{top:7.4}));pt(id,c,{zoom:5})}}
 /* SD card slot with its cover */
 {const yb=4,yt=u=>u<143?27-(143-u)*.5:u<156?27:27-(u-156)*.16-(u>183?(u-183)*.8:0),us=[137.8,139.4,143,150,156,165,175,183,187],pl=(p,d0,d1,m)=>{const o=loft(us.map((u,i)=>{const e=i==0||i==8?1.4:0,a=yb+e,b=yt(u)-e*.4,S=(y,d)=>{const x=sf(u,y);return [-(x+d),y+d*.3,-u]};return [S(a,d0),S(a,d1-.3),S(a+.4,d1),S((a*2+b)/3,d1),S((a+b*2)/3,d1),S(b-.4,d1),S(b,d1-.3),S(b,d0)]}),m,{crease:34});p.add(o);return o};
 const c=new T.Group;cam.add(c);pl(c,-.6,1.2,blk);{const q=sF(c,160.6,24.4,1.15);put(q,rb(18,4.6,.3,2.2,bd2,.05),0,0,0);const i=sF(c,162.6,14,1.32);line(i,[[-1.7,-2],[-1.7,2],[.8,2],[1.7,1.1],[1.7,-2],[-1.7,-2]],.3,0);lt(i,'SD',2.4,{},4.6,0,.02)}pt('sdcover',c,{zoom:6,n:[-.9,.4,0],at:[-62*S,15*S,-162*S]});k.extra('sd',c,true);
 const o=new T.Group;cam.add(o);k.extra('sd',o);pl(o,-.6,.25,pn);const s=sF(o,162.4,8.6,.3),m=G(s);m.add(rb(28,3.6,.6,.8,k.mat('#25272a'),.1));put(m,box(25,1.7,.3,'#000'),0,0,.4);pt('sdslot',m,{zoom:5.5});lt(sF(o,162.4,18.6,.35),'SD CARD',2.1);{const i=sF(o,162.4,14,.35);line(i,[[-1.2,-1.5],[-1.2,1.5],[1.2,1.5],[1.2,-1.5],[-1.2,-1.5]],.2,0)}const d=sF(o,162.4,4,.8),e=G(d);e.rotation.x=1.2;e.add(plate(od([[-24,0],[-24,17],[-20,19],[6,19],[24,16],[24,0]]),1.6,blk,.5));pt('sdcover',e,{zoom:6})}
 {const m=new T.MeshBasicMaterial({color:'#5b6064',toneMapped:false}),g=sF(cam,190.4,16.6,0),c=new T.Group,q=cyl(1.1,.5,dk);q.material=m;q.userData.ink=1;c.add(q);c.add(ring(1.7,1.1,.6,blk));g.add(c);pt('sdlamp',c,{zoom:4.8});S1.push(s=>m.color.set(s.sdl?'#ff3a2a':'#5b6064'))}
 /* REMOTE terminal */
 {const g=sF(cam,198.6,24.4,.1),c=new T.Group;g.add(c);k.extra('open',c,true);c.add(cyl(5,1.8,blk,{top:4.6}));put(c,rb(6.4,3.4,1.4,1.6,blk,.4),-4,3,0);pt('remote',c,{zoom:5});const o=new T.Group;g.add(o);k.extra('open',o);o.add(ring(4.6,2.7,.8,blk));o.add(ring(2.7,1.25,1.3,nik));put(o,cyl(1.25,.3,'#000'),0,0,.4);put(o,cyl(4.8,1.6,blk),-9.4,5,.6);pt('remote',o,{zoom:5})}
 /* zoom rocker and MAGN. on top */
 {const g=F(cam,-48,top(166.6)+.2,-166.6,[0,.12,1],[1,0,0]);g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,-.148,-1).normalize().negate(),new T.Vector3(1,0,0),new T.Vector3(0,1,-.148).normalize()));put(g,rb(37,15.4,1.4,3.4,blk,.5),0,0,0);const r=G(g,0,0,1.2),q=[[-17,0],[-17.4,4.4],[-15.6,6.6],[-12,6.4],[-7,3.6],[0,2.8],[7,3.6],[12,6.4],[15.6,6.6],[17.4,4.4],[17,0]],h=F(r,0,0,0,[1,0,0],[0,0,1]),b=plate(od(q),11.4,btn,.9);put(h,b,0,0,-5.7);for(const s of [1,-1])for(let i=0;i<3;i++)put(h,box(.4,.35,10.4,dk),s*(11.6+i*1.5),6.75,0);pt('gripzoom',g,{zoom:6});for(const [s,x] of [['T',7.6],['W',-7.6]]){const t=lt(r,s,2.6,{},x,0,4.2);t.rotation.z=PI/2}
  S1.push(s=>{r.rotation.y=(s.gzt||0)*.12});
  const m=F(cam,-47,top(195)+.1,-195,[0,0,1],[1,0,0]);m.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,.1,1).normalize(),new T.Vector3(1,0,0),new T.Vector3(0,1,-.1).normalize()));const n=rnd(m,0,0,0,3.5,4,{c:'#aab0b2',rot:PI/2});pt('b4',n,{zoom:5});const t=lt(m,'MAGN.',1.9,{},6.4,0,.2);t.rotation.z=PI/2}
 /* START/STOP on the back of the grip */
 {const g=F(cam,-44,5,-218.05,[-1,0,0],[0,1,0]),m=new T.Group;m.add(ring(9,6.3,1.2,blk));m.add(cyl(6,3.2,red,{top:5.6}));g.add(m);pt('grec',m,{zoom:5.5,az:.2});lt(g,'START/\nSTOP',2.1,{},0,13);lt(F(cam,-55,27,-218.2,[-1,0,0],[0,1,0]),'REMOTE',1.9)}
 /* cover of the terminals behind the belt */
 {const g=F(cam,-52.4,-29.6,-161,[0,0,1],[-.62,.78,0]);const q=od([[-34,-2],[-31,6],[-24,9],[26,5.6],[33,3],[34,-4],[31,-9],[8,-10],[-27,-8],[-33,-5]]),c=new T.Group;g.add(c);k.extra('open',c,true);put(c,plate(q,3.2,blk,.6),0,0,-.8);lt(c,'HD/SD\nCOMPONENT\nOUT',1.8,{},-18.6,0,2.5);{const u=G(c,0,-1,2.5);line(u,[[-3,0],[2.6,0]],.28,0);dot(u,-3.2,0,.7,0);line(u,[[-1.4,0],[-.2,1.3],[.9,1.3]],.24,0);line(u,[[-.6,0],[.5,-1.3],[1.4,-1.3]],.24,0)}lt(c,'HDMI',2.8,{},19.6,-1.4,2.5);pt('gcover',c,{zoom:6.5,n:[0,-.4,1],az:0,el:-.12});
  const o=G(g,0,0,.4);k.extra('open',o);o.add(plate(q,.6,pn,.05));const T3=(id,x,y,s,f)=>{const t=G(o,x,y,.6);f(t);pt(id,t,{zoom:5.5,n:[0,-.4,1],az:0,el:-.12});lt(o,s,1.7,{},x,y+(id=='hdmi'?-5:5.8),.75)};
  T3('component',-18,-1.4,'HD/SD\nCOMPONENT OUT',t=>{t.add(rb(7.4,4.8,1,.8,met,.15));put(t,rb(6,3.4,.2,.5,'#000',0),0,0,1);put(t,rb(4,1,.3,.1,k.mat('#8b9092'),0),0,.4,1.1)});
  T3('usb',-4.6,-1.8,'USB',t=>{t.add(plate(od([[-4,2.2],[4,2.2],[4,0],[2.8,-2.2],[-2.8,-2.2],[-4,0]]),1,met,.15));put(t,plate(od([[-3.2,1.5],[3.2,1.5],[3.2,.1],[2.3,-1.5],[-2.3,-1.5],[-3.2,.1]]),.15,'#000',0),0,0,1);put(t,rb(3.6,.9,.2,.1,k.mat('#8b9092'),0),0,.4,1.1)});
  T3('hdmi',18,-1,'HDMI OUT',t=>{t.add(plate(od([[-7.4,2.6],[7.4,2.6],[7.4,-.6],[5.4,-2.6],[-5.4,-2.6],[-7.4,-.6]]),1,met,.15));put(t,plate(od([[-6.6,1.9],[6.6,1.9],[6.6,-.3],[5,-1.9],[-5,-1.9],[-6.6,-.3]]),.15,'#000',0),0,0,1);put(t,rb(9.6,1,.3,.1,k.mat('#2b2d31'),0),0,.2,1.1)});
  const d=G(o,-4,-10,.6);d.rotation.x=2.1;d.add(put(G(d),plate(od(q.map(([x,y])=>[x+4,y+10])),2,blk,.5),0,0,0));pt('gcover',d,{zoom:6})}
 for(const [u,y,w,r] of [[208,-10,79,.2],[93,-28,54.6,0]]){const a=F(cam,-w,y,-u,[0,0,1],[0,1,0]);a.rotation.z+=r;put(a,frame(4.4,20,2.4,1.4,1.3,blk),0,0,0);pt('belt',a,{zoom:9})}
 {const g=F(cam,-83.4,-10,-212,[0,.3,1],[-.4,1,0]),r=k.mesh(new T.TorusGeometry(9*S,1.1*S,10,36),nik);r.scale.y=1.25;g.add(r);pt('strap',r,{zoom:6,az:.4})}}
/* ================= grip belt ================= */
{const b=new T.Group,le=k.mat('#121315',{roughness:.42}),web=k.mat('#0c0d0e',{roughness:.95}),W=u=>60+31*Math.sqrt(Math.max(0,1-((u-158)/62)**2)),tp=[[200,-8],[192,.6],[180,5],[165,6.4],[148,5.6],[130,2.6],[116,-2],[107,-9],[104,-16]],bo=[[200,-28],[192,-38],[180,-43],[165,-46.4],[148,-46.6],[130,-44],[116,-38],[107,-30],[104,-22]];
 const mk=tp.map(([u,y],i)=>{const [U1,v]=bo[i],w=W((u+U1)/2),q=w-4;return [[u,y,w-1],[u,y+1,w],[u,y,w+1.6],[u,y-3,w+2.6],[u,y*.65+v*.35,w+3.4],[u,y*.35+v*.65,w+1],[U1,v+3,q],[U1,v,q-1.4],[U1,v-1,q-2.6],[U1,v,q-3.6]].map(([a,c,d])=>[-d,c,-a])});b.add(loft(fine(mk,2),le,{crease:44}));
 tube(b,tp.map(([u,y])=>[-W(u)-2.7,y-3,-u]),.25,k.mat('#33363a'));tube(b,bo.map(([u,y])=>[-W(u)+3.2,y+4,-u]),.25,k.mat('#33363a'));
 const strap=(q,h)=>b.add(loft(q.map(([u,y,w])=>[[u,y+h/2,w],[u,y+h/2,w+1.4],[u,y-h/2,w+1.4],[u,y-h/2,w]].map(([a,c,d])=>[-d,c,-a])),web,{crease:40}));
 strap([[224,-13,82],[216,-13,84],[206,-14,82],[198,-16,82],[190,-18,88]],13);strap([[112,-24,82],[104,-25.6,75],[96,-27,64],[90,-28,55]],13);
 cam.add(b);pt('belt',b,{zoom:10,n:[-1,.1,.1],at:[-90*S,-20*S,-152*S]});k.extra('bare',b,true)}
/* ================= handle, p. 13 and 17 ================= */
{const cr=(p,r)=>p.map(([x,y])=>new T.Vector2(x*S,y*S)),
 /* rounded corner path: every corner gets its own radius */
 rp=(pts,P)=>{const n=pts.length;pts.forEach(([x,y,r=1],i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],la=Math.hypot(a[0]-x,a[1]-y),lb=Math.hypot(b[0]-x,b[1]-y),t=Math.min(r,la*.49,lb*.49),p=[x+(a[0]-x)/la*t,y+(a[1]-y)/la*t],q=[x+(b[0]-x)/lb*t,y+(b[1]-y)/lb*t];i?P.lineTo(p[0]*S,p[1]*S):P.moveTo(p[0]*S,p[1]*S);P.quadraticCurveTo(x*S,y*S,q[0]*S,q[1]*S)});P.closePath();return P};
 const sh=rp([[90,87,2],[112,86.3,2],[212.6,86.3,6],[216.8,58,2],[214,38,1],[214,33,1],[92,33,1],[92,37,1],[84.4,58,1],[84.4,78,2]],new T.Shape());
 sh.holes.push(rp([[94.6,71,4],[118,71.3,4],[187,71.6,12],[192.4,54,10],[182,44.6,10],[160,41.4,8],[128,39.6,8],[122,37.2,2],[106.4,37.2,1.6],[95,63,2]],new T.Path()));
 const g=new T.ExtrudeGeometry(sh,{depth:22*S,bevelEnabled:true,bevelThickness:2.4*S,bevelSize:2*S,bevelOffset:-2*S,bevelSegments:4,curveSegments:10}),h=k.mesh(g,blk),H=F(cam,0,0,0,[0,0,-1],[0,1,0]);put(H,h,0,0,-11);pt('handle',h,{zoom:11,n:[-.1,.4,.7],at:[150*S,66*S,13*S]});
 /* wider foot at the rear */
 {const f=loft([[34,19,15.4,190,215],[42,17.4,15,196,215.4],[52,16,14.4,201,216.6],[60,14.4,14,204,216.8]].map(([y,a,b,u0,u1])=>[[a,u0+3],[a,u1-2],[a-2,u1],[-b+2,u1],[-b,u1-2],[-b,u0+3],[-b+3,u0],[a-3,u0]].map(([x,u])=>[x,y,-u])),blk,{crease:30});cam.add(f);pt('handle',f)}
 {const f=loft([[36,15,100,190],[38.6,14.6,103,187],[40.4,13.6,108,184]].map(([y,w,a,b])=>[[w,a],[w,b],[-w-2,b],[-w-2,a]].map(([x,u])=>[x,y,-u])),blk,{crease:30});cam.add(f);pt('handle',f)}
 for(const s of [1,-1]){const f=s>0?L:R;for(const [a,b] of [[117.4,146.4],[153,187.6]])put(f,rb(b-a,1.7,.25,.8,bd2,.05),s*(a+b)/2,80,13.4);tube(cam,[[s*13.5,65,-203],[s*13.5,68,-206],[s*13.5,66,-209.6],[s*13.5,52,-209.4],[s*13.5,46,-205],[s*13.5,45,-199.6],[s*13.5,48,-199],[s*13.5,56,-203]],.35,bd2,true)}
 /* strap mount: slot in the front post */
 {const m=new T.Group,g=F(cam,13.5,50.4,-94.6,[0,.92,.36],[0,-.36,.92]);m.add(frame(24,5,.6,.7,2,blk));put(m,rb(22.4,3.4,.2,1.4,'#000',0),0,0,0);put(m,rb(4,3.4,1,.4,blk,.2),-3,0,0);g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,.93,.37).normalize(),new T.Vector3(0,.37,-.93).normalize().negate(),new T.Vector3(1,0,0)));g.add(m);pt('strap',m,{zoom:6})}
 /* 1/4 inch thread on top */
 {const g=G(U,0,-147,86.2);put(g,rb(16,21.6,.6,2.2,blk,.25),0,0,0);const s=G(g,0,0,.6);s.add(ring(5,3.175,.5,blk));s.add(ring(3.7,3.175,.7,nik));s.add(cyl(3.175,.3,'#000'));pt('socket',s,{zoom:5.5})}}
/* ================= front part of the handle: microphones, sound controls, inputs ================= */
{const Hh=u=>at([[17.4,82],[19,86.6],[22,89],[30,90.6],[84,91.6],[92,90],[104,87.4],[112,86]],u),Ww=u=>at([[17.4,20],[19,25],[22,29],[27,31],[82,31],[88,27],[96,21],[104,15.6],[112,13]],u),Lo=u=>at([[17.4,63],[19,59.6],[23,57],[30,56],[84,55.6],[90,60],[98,69],[112,72]],u);
 const m=loft([17.4,18,19,20.5,22,24,27,32,50,70,82,85,88,92,96,100,104,108,112].map(u=>{const w=Ww(u),h=Hh(u),l=Lo(u),c=Math.min(17,w-2),q=Math.min(1,(w-c)/12);return [[c,h],[w-1.6,h-5*q-.4],[w,h-7*q-1.6],[w,l+3],[w-3,l],[-w+3,l],[-w,l+3],[-w,h-7*q-1.6],[-w+1.6,h-5*q-.4],[-c,h]].map(([x,y])=>[x,y,-u])}),blk,{crease:28});cam.add(m);pt('unit',m,{zoom:9,n:[.7,.5,.8],at:[16*S,80*S,-45*S]});
 /* microphones beside the middle, window of the remote sensor and the infrared light */
 const ax=x=>at([[0,17.2],[12,17.4],[20,17.8],[25,19],[28,21],[30,24.4],[31,28]],Math.abs(x)),ms=k.mat('#0a0b0c',{roughness:.85}),g=new T.Group;cam.add(g);
 for(const s of [1,-1]){const xs=[10.4,14,18,22,25,27.4,29.2],yb=x=>x<13?63:61.6,yt=x=>x<12?79:x<16?83.4:83,o=xs.map((x,i)=>{const u=ax(x)-.9,e=i==0||i==6?1:0;return [[s*x,yb(x)+e,-u],[s*x,73,-u],[s*x,yt(x)-e,-u-.4],[s*(x-1),yt(x)-e,-u-2.6],[s*(x-1),yb(x)+e,-u-2.6]]});g.add(loft(o,ms,{crease:50}));const wr=k.mat('#2c2f32',{metalness:.4,roughness:.6});for(let y=64;y<82;y+=1.5)tube(g,xs.map(x=>[s*x,y,-(ax(x)-1)]),.12,wr);for(let i=0;i<xs.length-1;i++)for(const t of [0,.5]){const q=xs[i+1]*t+xs[i]*(1-t),u=ax(q)-1;tube(g,[[s*q,62.6,-u],[s*q,73,-u],[s*q,yt(q)-1,-u-.3]],.12,wr)}}
 pt('mic',g,{zoom:6,n:[.2,.1,1],at:[0,73*S,-18*S]});
 {const w=F(cam,0,70.6,-16.9,[1,0,0],[0,1,0]),gl=k.mat('#0a0a12',{roughness:.1,metalness:.3});put(w,rb(17,8.4,1.4,4,gl,.2),0,0,-.8);const r=G(w,3.8,0,.65),i=G(w,-3.8,0,.65);r.add(cyl(2.4,.12,k.mat('#1c1420',{roughness:.1})));pt('remsensor',r,{zoom:5,n:[0,0,1]});const lm=new T.MeshBasicMaterial({color:'#2a1218',toneMapped:false}),l=cyl(2.4,.14,dk);l.material=lm;l.userData.ink=1;i.add(l);pt('irlight',i,{zoom:5,n:[0,0,1]});S1.push(s=>lm.color.set(s.irl?'#8a1226':'#2a1218'))}
 for(const [s,x] of [['L',11.4],['R',-11.4]]){const f=F(cam,x,89.5,-25.4,[-1,0,0],[0,.18,.98]);put(f,frame(3.2,3.2,.08,.3,.7,k.mat('#dfe3e2')),0,0,.35);lt(f,s,2,{},0,0,.45)}
 /* tally lamps */
 const tl=(id,g,w,h,n)=>{const m=new T.MeshBasicMaterial({color:'#7d3a3a',toneMapped:false}),t=new T.Group;t.add(frame(w+1,h+1,.5,.5,h/2+.4,blk));const q=rb(w,h,.45,h/2-.05,dk,.1);q.material=m;q.userData.ink=1;t.add(q);g.add(t);pt(id,t,{zoom:5});S1.push(s=>m.color.set(s.rec&&s.tl?.[n]!='Off'?'#ff2a1c':'#7d3a3a'))};
 tl('ftally',F(cam,0,91.6,-38.4,[1,0,0],[0,.9,-.3]),3.8,3.4,0);tl('rtally',F(cam,0,92.4,-77.6,[-1,0,0],[0,.6,.8]),3.8,3.4,1);
 put(cam,rb(28,2.2,44,2,blk,.6).translateY(0),0,91.2,-79);
 /* accessory shoe */
 {const sm=k.mat('#3c4043',{metalness:.75,roughness:.42}),g=G(U,0,-58,92.3),s=new T.Group;put(s,rb(23.4,29,1.2,1.2,blk,.3),0,0,-.4);put(s,box(19.4,26,.5,sm),0,0,.8);for(const x of [-9.7,9.7]){put(s,box(1.3,26,3.4,sm),x,0,.8);put(s,box(4.2,25.4,.9,sm),x*.87,0,3.7)}put(s,box(20,1.4,1.8,sm),0,12.6,.8);put(s,cyl(1,.2,'#000'),0,1.6,1.3);g.add(s);pt('shoe',s,{zoom:6})}
 /* START/STOP with its lock lever, and the zoom rocker */
 {const V=F(cam,0,89.6,-94.4,[-1,0,0],[0,.13,.99]);put(V,plate(od([[-13.4,-13],[-13.4,15],[13.4,15],[13.4,-13],[9.4,-15.4],[-9.4,-15.4]]),2.6,blk,.7),0,0,-1.6);
  const g=G(V,6.2,-.6,1);g.add(ring(7.4,5.4,1.3,blk));const b=G(g);b.add(cyl(4.7,2.8,red,{top:4.3}));pt('hrec',b,{zoom:4.8});const v=G(g);v.add(ring(6.9,5.1,1.9,btn));const a=G(v);put(a,rb(5.4,7.4,2.6,.8,btn,.3),0,8,0);for(let i=-2;i<=2;i++)put(a,box(.4,6,.3,dk),i,8.2,2.6);pt('hlock',v,{zoom:4.8});S1.push(s=>v.rotation.z=s.lk?-1.9:-.6);const t=lt(V,'START/\nSTOP',2,{},4.6,11.4,1.1);lockIcon(V,7.4,-11.6,1.12);dot(V,10.8,-9.4,.4,1.12);
  const z=G(V,-6.8,.3,1);z.add(frame(5.8,20.4,.7,.8,1.4,blk));put(z,rb(4.4,19,.2,.8,dk,0),0,0,0);const r=G(z);r.add(rb(4,17.6,1.5,.8,btn,.4));for(const y of [-6.6,-5.6,5.6,6.6])put(r,box(3.6,.35,.3,dk),0,y,1.5);pt('hzoom',z,{zoom:5});S1.push(s=>r.rotation.x=(s.hzt||0)*.08);lt(V,'T',2.2,{},-6.8,12.4,1.1);lt(V,'W',2.2,{},-6.8,-12,1.1)}
 /* ---- sound controls on the button side, p. 19 ---- */
 {const g=G(L,0,0,31);const b=plate(od([[36,57],[36,87],[39,91.4],[80,91.4],[83,87],[83,57]]),.7,bd2,.15);g.add(b);pt('unit',b);const Z=.75,tx=(s,u,y,h=1.7,o)=>lt(g,s,h,o,u,y,Z+.08);
  for(const [i,u] of [[1,49.4],[2,69.7]]){
   {const d=G(cam);d.position.set(22*S,89.4*S,-u*S);d.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(-1,0,0),new T.Vector3(0,1,0)));const t=G(d);t.add(k.knob(6.3*S,3.8*S,{m:btn,n:34,mark:0}));for(const [s,a] of [['0',PI*.25],['5',PI/2],['10',PI*.75]]){const q=txt(s,1.8);q.rotation.z=a-PI/2;put(t,q,4.4*Math.cos(a),4.4*Math.sin(a),3.95)}pt('dial'+i,d,{zoom:5,n:[.45,1,0],az:0});S1.push(s=>t.rotation.z=((s.lv?.[i-1]??5)-5)*.157)}
   const S3=(id,y,w,kw,pos,f)=>{const [m,n]=sws(G(g,u,y,Z),w,4.4,kw);slide(id,m,n,pos,f,{zoom:4.8})};
   S3('al'+i,79,9,6,[[-1.4,0],[1.4,0]],s=>s.sw?.al?.[i-1]=='M'?1:0);tx('A',u-3.4,82.6);tx('M',u+3.2,82.6);dot(g,u-1.2,82.4,.3,Z+.05);dot(g,u+.8,82.4,.3,Z+.05);
   S3('xlrsw'+i,71,11,6,[[-2.4,0],[0,0],[2.4,0]],s=>({LINE:0,MIC:1,'MIC+48V':2})[s.sw?.xlr?.[i-1]]??1);tx('MIC',u-7.6,75.6,1.5);tx('LINE',u-7.6,73.8,1.5);tx('MIC\n+48V',u+6.6,74.8,1.5);line(g,[[u-5.6,75.6],[u,75.6],[u,74.6]],.18,Z+.05);line(g,[[u-5.4,74],[u-3,74]],.18,Z+.05);line(g,[[u+4.4,75.6],[u+2.4,75.6],[u+2.4,74.6]],.18,Z+.05);for(const x of [-2.4,0,2.4])dot(g,u+x,74,.28,Z+.05);
   S3('ain'+i,63.4,9,6,[[-1.4,0],[1.4,0]],s=>s.sw?.ain?.[i-1]=='EXT'?1:0);tx('INT',u-6,67.2,1.5);tx('EXT',u+5.8,67.2,1.5);dot(g,u-1.2,66.8,.28,Z+.05);dot(g,u+1.2,66.8,.28,Z+.05);tx('CH'+i,u+(i==1?-7:7),58.9,2)}
  tx('AUDIO IN',59.6,58.9,2);put(g,rb(1,17,.5,.4,blk,.1),59.6,71,Z);
  /* clear cover over these controls */
  const cm=k.mat('#1c2433',{roughness:.08,metalness:.15,transparent:true,opacity:.42}),q=od([[34.6,55],[34.6,86],[38,92.4],[81,92.4],[84.6,86],[84.6,55]]);const c=new T.Group,p=plate(q,1.4,cm,.3);p.castShadow=false;put(c,p,0,0,2.8);put(c,rb(1.2,17,.6,.5,blk,.1),59.6,74,4.2);g.add(c);pt('acover',c,{zoom:7,n:[1,0,0],at:[60*S,74*S,3*S]});k.extra('audio',c,true);
  const o=G(g,0,55.4,3.4);k.extra('audio',o);const p2=plate(od(q.map(([a,y])=>[a,-(y-55)*.92])),1.4,k.mat('#1c2433',{roughness:.08,metalness:.15,transparent:true,opacity:.6}),.3);p2.castShadow=false;put(o,p2,0,0,3.4);put(o,rb(1.2,17,.6,.5,blk,.1),59.6,-16,4.8);for(const u of [36.6,82.4])put(o,rb(3,6,4,.8,blk,.3),u,-1,.4);pt('acover',o,{zoom:7,n:[1,0,0],at:[60*S,-18*S,1*S]})}
 /* ---- XLR and MIC terminals on the grip side, p. 14 ---- */
 {const g=G(R,0,0,31);{const b=plate(od([[-37.6,60],[-37.6,84],[-40,87],[-84,87],[-84,62],[-80,56],[-40,56]]),1,bd2,.2);g.add(b);pt('unit',b)}
  for(const [i,u] of [[1,48.4],[2,71.8]]){const f=G(g,-u,70.8,1),c=new T.Group;c.add(ring(10.8,9.8,1.2,met));c.add(ring(9.8,8.2,.6,dk));put(c,cyl(8.2,.3,'#050506'),0,0,.05);c.add(ring(8.2,7.5,1,nik));for(const [x,q] of [[0,4],[-3.9,-.2],[3.9,-.2]])put(c,cyl(1.3,.15,'#000'),x,q,.35),put(c,ring(1.7,1.3,.15,'#2b2d31'),x,q,.35);put(c,rb(5,4,1.6,1,met,.35),0,-11,0);const tb=cyl(4,2,met);put(c,tb,0,-13.6,.2);f.add(c);pt('xlr'+i,c,{zoom:5.6});lt(f,'CH'+i,1.9,{},i==1?11.8:-11.8,-7)}
  const f=F(cam,-15.2,77,-98.7,[.4,0,.9],[0,1,0]),c=new T.Group;f.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(0,1,0),new T.Vector3(-1,0,0)));f.position.x=-15*S;put(f,cyl(5,6,blk),0,0,-5);c.add(ring(4.2,3.4,1.4,blk));c.add(ring(3.4,1.75,1.4,k.mat('#c22a22',{roughness:.4})));put(c,cyl(1.75,.3,'#000'),0,0,.4);put(f,c,0,0,.9);pt('micin',c,{zoom:5});lt(f,'MIC',2.1,{},-8.4,3,.1)}}
 /* speaker under this part */
 {const g=F(cam,3,55.8,-40,[1,0,0],[0,0,1]);g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,-1,0)));const m=new T.Group,H=k.mat('#000');m.add(cyl(6.4,.25,bd2));for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(i*i+j*j<11)put(m,cyl(.55,.1,H),i*1.55,j*1.55,.25);put(g,m,0,0,.1);pt('speaker',m,{zoom:5.5,n:[-1,.1,.42],az:0,el:0})}
/* ================= LCD screen ================= */
{const draw=(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XF105_LCD.start(LO)}catch(e){q=window.XF105_LCD.start(LO)}if(q.psv)q.pw=0;c.save();c.setTransform(w/640,0,0,h/360,0,0);window.XF105_LCD(c,q);c.restore()};
 /* outline: straight at the hinge, bowed at the free end with the buttons */
 const sh=(e,z)=>{const p=[];for(let i=0;i<=5;i++){const a=i/5*PI/2;p.push([50.6-1.6+(1.6-e)*Math.sin(a),28-1.6+(1.6-e)*Math.cos(a)])}for(let i=0;i<=5;i++){const a=i/5*PI/2;p.push([50.6-1.6+(1.6-e)*Math.cos(a),-28+1.6-(1.6-e)*Math.sin(a)])}for(let i=0;i<=12;i++){const y=-28+3.4+(i-1.5)/9*49.2;if(i<2){const a=i/2*PI/2;p.push([-49+4-4*Math.sin(a)-0+e*Math.sin(a),-28+4-(4-e)*Math.cos(a)])}else if(i>10){const a=(12-i)/2*PI/2;p.push([-49+4-4*Math.sin(a)+e*Math.sin(a),28-4+(4-e)*Math.cos(a)])}else p.push([-49+e-2.6*(1-(y/28)**2),y])}return p.map(([x,y])=>[x,y,z])};
 const inner=(g)=>{put(g,rb(87,52.6,.25,1,bd2,.05),6,0,5);put(g,rb(84.6,50.6,.3,.8,k.mat('#050607',{roughness:.15,metalness:.2}),.1),6.4,0,5.1);const w=new T.Group;put(w,k.screen(75.8*S,43.2*S,1280,draw),5,-.6,5.45);g.add(w);pt('lcd',w,{zoom:6,n:[0,0,1]});
  pt('menu',rnd(g,-45,14.6,5,3.3,''),{zoom:5});lt(g,'MENU',2,{},-44.4,20.6,5.1);{const m=new T.Group;m.add(cyl(6.8,1,btn,{top:6.4}));m.add(ring(4.1,3.6,1.5,dk));const s=G(m);s.add(cyl(3.2,2.4,btn,{top:2.8}));put(s,ring(1.8,1.5,.1,k.mat('#6b7073')),0,0,2.4);for(let i=0;i<4;i++)tri(m,5.3*Math.cos(i*PI/2),5.3*Math.sin(i*PI/2),1.08,.8,i*PI/2);put(g,m,-44.8,-1.4,5);pt('joystick',m,{zoom:5})}{const m=G(g,-44.8,-17.6,5);m.add(frame(9.4,6.6,.6,.7,3.1,blk));m.add(rb(7.4,4.4,1.4,2.1,btn,.35));pt('cancel',m,{zoom:5});lt(g,'CANCEL',2,{},-44.6,-12.3,5.1)}
  put(g,rb(2.4,16,4,.8,blk,.4),-52.4,-.6,-1)};
 /* open: turned to the rear, beside the camera */
 const o=F(cam,91,-1.4,-105,[-1,0,0],[0,1,0]);k.extra('shut',o,true);{const g=G(o);const b=loft([sh(1.4,-5.4),sh(.2,-4.4),sh(0,-3),sh(0,4),sh(.7,5)],blk,{crease:30});g.add(b);pt('lcd',g,{zoom:8,n:[0,.1,1]});inner(g);put(o,rb(4,52,9,1.4,blk,.5),52.4,0,-5)}
 /* closed: against the side */
 const c=F(cam,34.4,-1.4,-163.6,[0,0,-1],[0,1,0]);k.extra('shut',c);{const M=q=>q.map(([x,y,z])=>[-x,y,z]);const b=loft([sh(1.4,-6.6),sh(0,-5.6),sh(0,2.8),sh(.6,3.8),sh(1.8,4.4)].map(M),k.mat('#0b0c0e',{roughness:.28,metalness:.1}),{crease:30});c.add(b);put(c,rb(13,40,.25,.6,blk,.05),-43.6,0,4.35);lt(c,'HD',6.4,{},36,1.4,4.6);lt(c,'XF10'+(LO?0:5),3.4,{},36,19,4.6);pt('lcd',c,{zoom:8})}}
/* ================= viewfinder ================= */
{const CY=71,s=(u,w,h,r,dy=0)=>rr(w,h,r,7).map(([x,y])=>[x,CY+dy+y,-u]),v=loft([s(208,14.6,13.4,3),s(214,14.8,13.8,3),s(232,18,14.6,4),s(234.6,18.6,14.8,4.4),s(235,19.2,15.2,5),s(247,19.5,15,5),s(248.4,19.2,14.6,5),s(248.6,18.4,13.8,5)],blk,{crease:24});cam.add(v);pt('vf',v,{zoom:8,n:[.4,.2,-1]});
 /* rubber eye cup: bowed at the edge */
 const N=9,e1=(u,w,h,r,b)=>rr(w,h,r,N).map(([x,y])=>[x,CY+y,-(u+b*(Math.abs(x)/w)**2)]),e=loft([e1(248.2,18.6,14,6,0),e1(249,20.4,16,7,0),e1(254,21.6,17,8,0),e1(258.4,24,19,9,1),e1(260,26.6,20.6,10,4.6),e1(260.6,27.4,21,10,6),e1(259.4,26,19.8,9.6,5.6),e1(257.4,22.4,17.4,9,1.6),e1(252.4,19.4,14.8,7,0),e1(251,17,12.4,5,0)],rub,{c0:0,c1:0,crease:36});cam.add(e);pt('vf',e);
 const f=F(cam,0,CY,-250.6,[-1,0,0],[0,1,0]);f.add(rb(36,27,.6,5,dk,.05));const le=rb(19,14,.7,3.6,k.mat('#1b1c33',{roughness:.03,metalness:.4}),.2);put(f,le,0,0,.6);put(f,frame(21.4,16.4,1.1,1.5,4.4,blk),0,0,.4);pt('vf',le,{zoom:6.5});
 /* dioptric lever underneath */
 {const d=F(cam,0,CY-15.1,-241,[-1,0,0],[0,0,-1]);d.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,-1,0)));d.add(frame(13.4,6.4,.5,.4,1.8,blk));put(d,rb(12.4,5.4,.2,1.2,dk,.05),0,0,-.1);const q=G(d,-2.6,0,.1);q.add(rb(6.6,4.8,1.6,.9,btn,.25));for(const x of [-1.8,-.6,.6,1.8])put(q,box(.35,4.2,.3,dk),x,0,1.6);pt('diopter',d,{zoom:5.5,n:[.7,-.75,-.35],az:0,el:0})}}
/* ================= underside, p. 18 ================= */
{const Z=51.3;{const p=plate(od([[26,-98],[28,-101],[28,-219],[-18.4,-219],[-18.4,-166],[-15.4,-161],[-15.4,-100],[-13,-97.6]]),.6,bd2,.2);put(B,p,0,0,Z-.2);pt('body',p)}
 const g=G(B,0,-125.6,Z+.4),tb=new T.Group;tb.add(rb(22.4,38,.8,1.8,k.mat('#3a3d41',{metalness:.7,roughness:.45}),.2));
 for(const [y,x,w,h] of [[9.4,-6.6,6,2.6],[9.4,6.6,6,2.6],[2.8,-7,5,2.6],[2.8,7,5,2.6],[-2.6,0,18,2.4],[-8.4,-7.6,4,2.6],[-8.4,7.6,4,2.6],[14.4,0,6,2.6],[-15.6,0,6,2.6]])put(tb,rb(w,h,.1,1.2,'#050506',0),x,y,.8);
 put(tb,ring(3.6,2.9,.3,nik),0,5.6,.8);put(tb,cyl(2.9,.12,'#17181a'),0,5.6,.8);g.add(tb);pt('tripodbase',tb,{zoom:7});
 {const s=G(g,0,-8.6,.8);s.add(ring(4.3,3.175,.4,nik));s.add(cyl(3.175,.15,'#000'));pt('tripod',s,{zoom:5.5})}
 {const s=new T.Group;for(const [x,y] of [[-6.8,14.8],[6.8,14.8],[-6.8,-14.6],[6.8,-14.6]]){const q=G(s,x,y,.8);q.add(cyl(2.3,.4,nik));for(const a of [PI/4,-PI/4]){const c=box(3,.55,.12,'#111');c.rotation.z=a;put(q,c,0,0,.4)}}g.add(s);pt('basescrews',s,{zoom:7,n:[0,0,1],at:[0,0,0]})}
 {const s=new T.Group;for(const [x,u] of [[-13.8,109.2],[13.9,109.2],[-13.8,159.2],[13.9,159.2]]){const q=G(s,x,-u,Z+.4);q.add(ring(2,1.4,.2,nik));q.add(cyl(1.4,.12,'#000'))}B.add(s);pt('ta100',s,{zoom:8,n:[0,0,1],at:[0,-134*S,Z*S]})}
 put(B,rb(17,42,.25,2,bd2,.05),.2,-184.4,Z+.4);put(B,rb(23,5,.25,2.3,bd2,.05),-1,-101.4,Z+.4);put(B,rb(11,27,.3,1.6,bd2,.05),-34.6,-111.4,46.6)}
/* ================= microphone holder, p. 14-17 ================= */
{const m=new T.Group,C=[-66.6,122];cam.add(m);const tb=G(m,C[0],C[1],-74.6);tb.add(k.tube(18.4*S,18.4*S,14.8*S,30*S,blk));for(let i=0;i<4;i++){const a=PI/4+i*PI/2,q=F(tb,13.8*Math.cos(a),13.8*Math.sin(a),15,[-Math.sin(a),Math.cos(a),0],[0,0,1]);put(q,rb(7.6,27,1.8,1,rub,.4),0,0,-1.2);for(const y of [-9,-3,3,9])put(q,rb(7.2,1.6,.9,.4,rub,.2),0,y,-1.9)}put(tb,cyl(2.4,30,blk),-18.8,0,0);put(tb,cyl(1,30.4,nik),-18.8,0,-.2);
 put(m,plate(od([[-52,132.6],[-49.6,133],[-40,129],[-39,122.6],[-51,122.6]]),29.6,blk,.8),0,0,-74.4);
 put(m,plate(od([[-51,122],[-39.6,122],[-36.6,119],[-30.6,98.6],[-22,98.6],[-22,95.6],[-28,94],[-31.4,87],[-32.4,85.4],[-41,85.4],[-41,97],[-37.4,98.4],[-43,112.4],[-51,112.4]]),29.6,blk,.8),0,0,-74.4);put(m,rb(6.4,12,42,1.6,blk,.5),-37.6,91,-81);
 for(const u of [48.4,71.8]){const g=F(m,-40.8,91,-u,[0,0,1],[0,1,0]);g.add(cyl(4,2.4,k.mat('#c9ccce',{metalness:.8,roughness:.35}),{top:3.7}));for(const a of [0,PI/2]){const c=box(3.8,1,.1,'#111');c.rotation.z=a;put(g,c,0,0,2.4)}}
 const sg=new T.Group,sc=cyl(5.2,7.8,k.mat('#8f9597',{metalness:.7,roughness:.45}));sc.rotation.x=-PI/2;sg.add(sc);for(let i=0;i<34;i++){const a=i/17*PI;put(sg,box(.4,7,.4,nik),5.15*Math.cos(a),3.9,5.15*Math.sin(a))}const h=cyl(3.4,8,nik);h.rotation.x=-PI/2;put(sg,h,0,-7,0);put(m,sg,-45,134,-63.8);
 pt('micholder',m,{zoom:8,n:[-.5,.3,1],at:[-55*S,115*S,-50*S]});pt('micscrew',sg,{zoom:5.5,n:[0,.3,1]});k.extra('bare',m,true);
 const cl=new T.Group,z=-49;for(const dz of [0,2.4,4.8]){tube(cl,[[-60.6,102,z-dz],[-63,100.8,z-dz],[-67,102,z-dz],[-71,100.8,z-dz],[-71.4,97,z-dz],[-68,95.6,z-dz],[-64,97.4,z-dz],[-60.6,95.8,z-dz]],.8,blk)}put(cl,rb(5,3.4,7,.6,blk,.3),-66.4,102.8,z-6);cam.add(cl);pt('micclamp',cl,{zoom:5.5,n:[-.2,0,1]});k.extra('bare',cl,true)}
/* ================= wireless controller WL-D6000, p. 21 ================= */
{const g=F(cam,172,-51,-150,[1,0,0],[0,.12,-1]),m=new T.Group;g.add(m);k.extra('wl',g);const X=x=>(x-929)*.36,Yy=y=>-(y-331)*.36,o=[];for(let i=0;i<=16;i++){const a=PI*i/16;o.push([21.4*Math.cos(a)*(1-.02*Math.sin(a)),46+5.4*Math.sin(a)])}for(let i=0;i<=16;i++){const a=PI+PI*i/16;o.push([20.4*Math.cos(a),-42+9.6*Math.sin(a)])}m.add(plate(od(o),8,k.mat('#1a1b1e',{roughness:.6}),1.6));pt('wl',m,{zoom:9});
 put(m,frame(39,79,.2,.35,7,k.mat('#8b9092')),0,8.5,8);const z=8.1,b=(id,x,y,w,h,r,s,o={})=>{const q=G(m,X(x),Yy(y),z);q.add(rb(w,h,1,r,k.mat(o.c||'#3a3d42'),.3));if(o.i)icon(q,o.i,0,0,1.06,1.6);pt(id,q,{zoom:5.5});if(s)put(m,txt(s,1.9),X(o.tx||x),Yy(y)+(o.dy||3.6),z+.05);return q};
 {const q=G(m,X(898),Yy(235),z);q.add(cyl(3.4,1,k.mat('#3a3d42')));put(q,ring(1.6,1.2,.1,k.mat('#dfe3e2')),0,0,1);pt('wen',q,{zoom:5.5});const r=G(m,X(929),Yy(235),z);r.add(cyl(4.1,1.1,k.mat('#8a1f1c')));pt('wrec',r,{zoom:5.5});put(m,txt('START/STOP',1.9),X(929),Yy(217),z+.05);put(m,txt('ZOOM',1.9),X(929),Yy(207),z+.05)}
 for(const [s,y] of [['T',242],['W',281]]){const q=b('wzoom',962,y,7,12,2.6,'');put(q,txt(s,2.8),0,0,1.1)}
 b('wshot',898,267,7.6,4,1.4,'SHOT1');b('wphoto',930,267,7.6,4,1.4,'PHOTO');b('wcancel',898,293,7.6,4,1.4,'CANCEL');b('windex',898,345,7.6,4,1.4,'INDEX');b('wmenu',961,345,7.6,4,1.4,'MENU');b('wset',929,318,7.4,4,1.8,'SET');
 {const q=G(m,X(929),Yy(318),z);for(let i=0;i<4;i++){const a=i*PI/2,t=G(q,(i%2?0:11.4)*(i==2?-1:1),(i%2?9.4:0)*(i==3?-1:1),0);const c=plate(od([[-2.4,-2.9],[2.8,0],[-2.4,2.9]]),1,k.mat('#3a3d42'),.3);c.rotation.z=a;t.add(c)}pt('wnav',q,{zoom:6})}
 b('wff',898,371,7.6,4,1.4,'',{i:'rew'});b('wplay',929,371,7.6,4,1.6,'',{i:'play'});b('wff',961,371,7.6,4,1.4,'',{i:'ff'});b('wstep',898,401,7.6,4,1.4,'',{i:'prev'});b('wstop',929,401,7.6,4,1.6,'',{i:'stop'});b('wstep',961,401,7.6,4,1.4,'',{i:'next'});put(m,txt('WL-D6000',2.2),0,-34.5,z+.05)}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
};
