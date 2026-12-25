/* Canon XA10: 3D model. The manual has no dimension drawing. The outlines are measured in its part drawings (p. 15-20), which are orthogonal enough to compare.
   One scale of 0.5 mm per dot of our copy fits all specified sizes: 130 x 177 x 205 mm, the 3.5-inch screen, the 58 mm lens thread, the XLR terminals and the BP-808 battery.
   Prints, colors and rounded shapes follow the product photos of the XA10 (dealer Adorama).
   Scale: 1 unit = 25 mm (S = 0.04 units per mm). u = distance behind the front of the lens hood, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the screen is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XA10_BUILD=k=>{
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
const cam=G(k.scene,0,-48,107);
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
/* ================= lens, focus ring and barrel ================= */
{const bar=lathe(cam,[[46,30],[46,35],[49.6,35.2],[49.7,33.6],[59.6,33.6],[59.7,34.9],[61.2,35.1],[74,34.6],[76,30]],bd2);pt('lens',bar,{zoom:9,n:[.3,.3,1],at:[0,18*S,-48*S]});
 const rg=k.mat('#17181a',{roughness:.72}),zr=G(cam);lathe(zr,[[49.9,33.6],[49.9,35.2],[50.6,35.6],[50.6,35],[58.8,35],[58.8,35.6],[59.5,35.2],[59.5,33.6]],rg);
 for(let i=0;i<72;i++){const a=i/72*2*PI,g=F(zr,35.5*Math.cos(a),35.5*Math.sin(a),-54.7,[-Math.sin(a),Math.cos(a),0],[0,0,1]);put(g,rb(1.9,8.2,1.3,.4,rg,.3),0,0,-.6)}
 pt('ring',zr,{zoom:7.5,n:[1,.25,.35],at:[36*S,5*S,-55*S]});S1.push(s=>{zr.rotation.z=(s.zd||0)*.12});
 lathe(cam,[[46,31],[46.6,30.4],[46.6,29.2],[50,29],[50,24.6],[52,24],[52.4,23.4],[52.4,21.4],[58,20.4]],k.mat('#0b0c0e',{roughness:.42}));
 {const arc=(s,a0,r,h,c0='#a9aeae')=>{const st=h*.62/r;[...s].forEach((c,i)=>{if(c==' ')return;const a=a0*PI/180-(i-(s.length-1)/2)*st,t=txt(c,h,{color:c0});t.rotation.z=a-PI/2;put(cam,t,r*Math.cos(a),r*Math.sin(a),-49.6)})},ar2=(s,a0,r,h,c0='#a9aeae')=>{const st=h*.62/r;[...s].forEach((c,i)=>{if(c==' ')return;const a=a0*PI/180+(i-(s.length-1)/2)*st,t=txt(c,h,{color:c0});t.rotation.z=a+PI/2;put(cam,t,r*Math.cos(a),r*Math.sin(a),-49.6)})};
  ar2('10\u00d7 OPTICAL ZOOM',205,26.8,2);ar2('4.25-42.5mm 1:1.8 \u00f858',325,26.8,2);arc('HD',35,26.8,2.4,'#c0352c')}
 /* Instant AF sensor under the glass */
 {const g=G(cam,0,-24.6,-48.2),m=new T.Group;m.add(rb(10.4,7.6,1.6,1,k.mat('#0a0a10',{roughness:.12,metalness:.3}),.3));for(const s of [1,-1]){const l=new T.Mesh(new T.SphereGeometry(1.9*S,20,12),k.mat('#241a20',{roughness:.05,metalness:.4}));l.scale.z=.4;put(m,l,s*2.4,0,1.6)}g.add(m);pt('afsensor',m,{zoom:4.8,n:[0,0,1]})}
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,opacity:op}));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(20.6,.3,'#020204'),0,0,-59);for(const [r,c,h,u,o] of [[7.5,'#7c6a54',2,58.4,.6],[13,'#8a2a6a',3,57.6,.45],[17,'#a03a2c',3.6,56.8,.3],[20.2,'#a8502c',4.6,56,.3]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]})}
/* ================= lens hood: four petals ================= */
{const N=144,prof=(u,d=0)=>[at([[0,49],[12,48],[22,45.4],[34,41],[42,38.2],[48,36.6]],u)-d,at([[0,39],[24,38],[48,36.4]],u)-d,at([[0,4.2],[20,3.4],[36,2.4],[48,2]],u)];
 const P=(u,i,d=0)=>{const [a,b,n]=prof(u,d),t=i/N*2*PI,c=Math.cos(t),s=Math.sin(t),q=(Math.abs(c/a)**n+Math.abs(s/b)**n)**(-1/n);return [q*c,q*s]};
 const cut=i=>{const t=i/N*2*PI,f=Math.atan2(Math.abs(Math.sin(t)),Math.abs(Math.cos(t)))*180/PI;return at([[0,.6],[13,1],[18,3],[22,7.5],[26,12.2],[29.5,14],[33,12.6],[36.5,7.4],[40,2.6],[43,.6],[47,.1],[90,0]],f)};
 const U0=Array.from({length:N},(_,i)=>cut(i)),rg=(f,d=0,e=0,end=48)=>U0.map((v,i)=>{const u=v+(end-v)*f+e,[x,y]=P(Math.max(0,u),i,d);return [x,y,-u]}),cir=(r,u)=>U0.map((_,i)=>{const t=i/N*2*PI;return [r*Math.cos(t),r*Math.sin(t),-u]});
 const h=new T.Group,out=[0,.04,.12,.25,.45,.7,1].map(f=>rg(f)),inn=[cir(35.4,48.6),cir(31.2,48.6),cir(31.2,40),rg(.72,2.2),rg(.45,1.9),rg(.2,1.6),rg(.06,1.4),rg(0,1.1,.5)];
 h.add(loft([...out,...inn,out[0]],blk,{c0:0,c1:0,crease:36}));
 /* lighter step inside, and fine ridges around the opening */
 const st=k.mat('#1b1c1e',{roughness:.75});h.add(loft([cir(36.2,27),cir(31.4,39.8),cir(31.1,39.8),cir(35.6,27)].map(q=>q.map(([x,y,z])=>{const u=-z,b=prof(u,2.5)[1];return [x,Math.max(-b,Math.min(b,y)),z]})),st,{c0:0,c1:0}));
 for(let i=0;i<6;i++)lathe(h,[[41+i*1.1,31.3],[41+i*1.1,30.7],[41.5+i*1.1,30.7],[41.5+i*1.1,31.3]],dk,72);
 pt('hood',h,{zoom:12,n:[.5,.25,1],at:[40*S,28*S,-10*S]});cam.add(h);k.extra('bare',h,true)}
/* ================= body ================= */
/* outline of the cross section: planes at an angle and distance from (-7,-3); a circle at the front */
const SEC=[[0,35],[62,39.8],[90,33],[126.4,33.9],[146.3,34.4],[180,35],[225,40.4],[270,36],[315,46]];
const bsec=(u,e=0)=>{const f=sm((u-72)/13);return conv(-7*f,-3*f,SEC.map(([a,d])=>[a,34.4+(d-34.4)*f-e]),20,96).map(([x,y])=>[x,y,-u])};
const low=u=>at([[150,-60],[163,-38.4],[170,-36.6],[177,-33.4],[183,-28],[187,-22],[190,-16],[192,-11]],u);
const topY=(u,x)=>{const r=bsec(u);let m=-99;r.forEach((a,i)=>{const b=r[(i+1)%r.length];if((a[0]-x)*(b[0]-x)<=0&&a[0]!=b[0])m=Math.max(m,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))});return m},
 gripX=(u,y)=>{const r=bsec(u);let m=99;r.forEach((a,i)=>{const b=r[(i+1)%r.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])m=Math.min(m,a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))});return m},
 /* place a thing on the sloping top, read from the grip side (s=-1) or from the side of the screen (s=1) */
 onT=(o,u,x,s,d=0)=>{const y=topY(u,x),g=F(cam,x,y,-u,[0,topY(u-2*s,x)-topY(u+2*s,x)?0:0,-s],[-s*2,s>0?topY(u,x-1)-topY(u,x+1):topY(u,x+1)-topY(u,x-1),0]);put(g,o,0,0,d);return g},
 onG=(o,u,y,d=0)=>{const x=gripX(u,y),g=F(cam,x,y,-u,[(gripX(u-1.5,y)-gripX(u+1.5,y)),0,3],[gripX(u,y+1.5)-gripX(u,y-1.5),3,0]);put(g,o,0,0,d);return g};
{const cl=(u,m)=>bsec(u,at([[176,0],[184,.8],[188,2.2],[190.5,4.4],[192,7]],u)).map(([x,y,z])=>{y=Math.max(y,low(u));return m=='g'?[Math.min(x,-17.2),y,z]:m=='s'?[Math.max(x,17.2),y,z]:[Math.max(-17.4,Math.min(17.4,x)),Math.max(y,3),z]});
 const main=loft([70,73,76,79,82,85,90,110,130,150,160.8].map(u=>bsec(u)),blk,{crease:24});cam.add(main);pt('body',main,{zoom:12,n:[1,.35,-.5],at:[28*S,-36*S,-110*S]});
 for(const m of 'gst'){const q=loft([160.8,163,168,173,178,183,186,188,190,191.4,192].map(u=>cl(u,m)),blk,{crease:24});cam.add(q);pt(m=='g'?'grip':'body',q,m=='g'?{zoom:11,n:[-1,.3,.2],at:[-42*S,0,-130*S]}:undefined)}
 /* grip half of the body, a hair above it, so that it can be chosen by itself */
 {const q=loft([84,90,110,130,150,160.6].map(u=>bsec(u,-.12).map(([x,y,z])=>[Math.min(x,-19),y,z])),blk,{crease:24});cam.add(q);pt('grip',q)}
 /* line where the grip starts */
 {const p=[];for(let i=0;i<=24;i++){const a=i/24*PI/2;p.push([118-36*Math.sin(a),-1+0*a,a])}}
 /* raised strip on top with the two humps */
 const tp=[[96,31],[98,33],[112,33.6],[122,34.4],[129,36],[135,38.4],[141,39.4],[145,39],[148,37.9],[150,38.2],[169,38.2],[172,37.2],[175,34.8],[178,31]],wd=u=>at([[96,9],[112,11],[135,13],[150,13.2],[170,12.6],[178,11.6]],u);
 const s1=loft(fine(tp.map(([u,t])=>[[-wd(u)-3.4,27],[wd(u)+3.4,27],[wd(u)+.6,t-1.6],[wd(u)-1.6,t],[-wd(u)+1.6,t],[-wd(u)-.6,t-1.6]].map(([x,y])=>[x,y,-u])),2),blk,{crease:30});cam.add(s1);pt('body',s1);
 /* smooth panel on the first hump */
 {const g=loft(fine([[118,34.2],[124,35.2],[130,36.6],[135,38.7],[141,39.7],[144.5,39.4]].map(([u,t])=>{const w=at([[118,3],[122,6.4],[130,8.4],[141,8.8],[144.5,6]],u);return [[-w,t-1.5],[w,t-1.5],[w-.8,t],[-w+.8,t]].map(([x,y])=>[x,y,-u])}),2),k.mat('#1a1b1d',{roughness:.22,metalness:.25}),{crease:30});cam.add(g);pt('body',g)}
 /* three flat steps between the shoe and the hump, on the side of the screen */
 for(const [u,x,l] of [[94,9,13],[104,6.5,9]]){const g=G(U,-x,-u,at([[90,32.4],[100,33.4],[110,33.9]],u));g.add(rb(11,l,.7,.8,bd2,.2))}}
/* microphone grilles left and right */
{const m=new T.Group;for(const s of [1,-1]){const r0=34.9,P=(t,u,r)=>{const a=(s>0?0:PI)+s*t*PI/180;return [r*Math.cos(a),r*Math.sin(a),-u]},ln=(f,r)=>{const o=[[39,64],[60,64],[62,65.5],[62,73],[60,74.4],[41.5,74.4],[39,72]],cx=50.5,cy=69.2;return o.map(([t,u])=>[cx+(t-cx)*f,cy+(u-cy)*f]).flatMap((p,i,a)=>{const q=a[(i+1)%a.length];return [0,.25,.5,.75].map(t=>P(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,r))})};
  m.add(loft([ln(1,r0-.5),ln(1,r0+.45),ln(.9,r0+.45),ln(.88,r0+.12)],blk,{c0:0,c1:1,crease:20}));
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){const t=42+i*2.4+(j%2?1.2:0),u=65.4+j*1.5;if(t>60)continue;const p=P(t,u,r0+.14),a=Math.atan2(p[1],p[0]),q=F(m,...p,[Math.sin(a),-Math.cos(a),0],[0,0,1]);q.add(cyl(.55,.1,'#000'))}}
 cam.add(m);pt('mic',m,{zoom:6.5,n:[1,.6,.35],at:[25*S,25*S,-69*S]})}
/* POWER button and lamp, on the slope beside the screen */
{const g=new T.Group;g.add(rb(15.5,5.4,.5,2.4,dk,.15));const b=G(g,0,0,.4);b.add(rb(14.2,4.2,1,1.9,btn,.3));put(b,txt('POWER',1.9,{color:'#9aa0a2'}),0,0,1.08);onT(g,165,22.5,1,-.1);pt('power',g,{zoom:5});
 const lm=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),l=new T.Group,c=rb(3.2,1.3,.5,.5,dk,.1);c.material=lm;c.userData.ink=1;l.add(c);onT(l,182.5,24.2,1,.1);pt('powerlamp',l,{zoom:4.5});S1.push(s=>lm.color.set(s.pw===0||s.pw===false?'#5b6063':s.sb?'#ff9a1f':'#2fe06a'));onT(txt('ON/OFF(CHG)',1.3),182,21.6,1,.25)}
/* mode switch and ACCESS lamp, on the slope above the grip */
{const g=new T.Group;g.add(frame(15.4,5,.6,.5,2.4,blk));put(g,rb(14.4,4,.15,1.9,dk,0),0,0,0);const n=G(g);n.add(rb(7.4,3.8,1.4,1.6,btn,.3));for(const x of [-.8,.8])put(n,box(.35,3.4,.12,nik),x,0,1.4);onT(g,165.3,-24,-1,0);slide('mode',g,n,[[-3.4,0],[0,0],[3.4,0]],s=>s.cm==null?1:s.cm,{zoom:5});
 const L1=(o,du)=>onT(o,165.3-du,-19.6,-1,.12);{const p=rb(6,2.2,.08,1,k.mat('#1fae8c'),0);L1(p,-6.4);const t=txt('AUTO',1.5,{color:'#111'});put(p,t,0,0,.16)}for(const x of [-2.2,0,2.4]){const d=new T.Group;dot(d,0,0,.35);L1(d,x)}onT(txt('M',2),165.3,-17.6,-1,.2);L1(txt('CINEMA',1.6),7.4);
 const lm=new T.MeshBasicMaterial({color:'#5b6063',toneMapped:false}),l=new T.Group,q=rb(1.6,2.6,.5,.6,dk,.1);q.material=lm;q.userData.ink=1;l.add(q);onT(l,184.5,-25.6,-1,.1);pt('access',l,{zoom:4.5});S1.push(s=>lm.color.set(s.rec?'#ff3a2a':'#5b6063'));onT(txt('ACCESS',1.4),181,-21.8,-1,.25)}
/* zoom lever on the rear hump, between two walls */
{const g=G(U,0,-160,38.2);g.add(frame(17,14.6,.8,1,3,blk));put(g,rb(15.2,12.8,.2,2,dk,0),0,0,.05);const b=G(g);b.add(rb(9.4,10.4,1.9,1.6,btn,.4));for(let i=-2;i<=2;i++)put(b,box(.7,7.6,.5,blk),i*1.6,0,1.8);put(g,txt('W',2),-5.6,9.4,-.2);put(g,txt('T',2),5.6,9.4,-.2);pt('gripzoom',g,{zoom:5.5,n:[.8,-.55,1]});S1.push(s=>{b.position.x=(s.zd||0)*2.2*S})}
/* ================= wall behind the screen ================= */
{const X=28.15,wl=plate([[86,24],[180,23.4],[187,21],[190.6,15],[191.4,8],[191.2,-9],[188.4,-18],[183,-27],[174,-33.4],[163,-35.6],[86,-35.6]].reverse(),.7,k.mat('#0c0d0f',{roughness:.7}),.15);put(L,wl,0,0,27.5);pt('body',wl);
 /* dark band around the hinge */
 {const q=[];for(let i=0;i<=20;i++){const a=-PI/2+i/20*PI;q.push([87+20.5*Math.cos(a),-4.8+27.6*Math.sin(a)])}for(let i=20;i>=0;i--){const a=-PI/2+i/20*PI;q.push([87+15.6*Math.cos(a),-4.8+22.6*Math.sin(a)])}const b=plate(q,.2,k.mat('#020203',{roughness:1}),.02);put(L,b,0,0,X);pt('body',b)}
 put(L,rb(9,8.6,.25,.8,dk,.05),92,-6,X);
 for(const [x,y] of [[99,20.6],[127.6,18.8],[184,11.4],[180.6,3],[180.6,-10]])scr(L,x,y,X+.05,1.3,nik);put(L,rb(4,2.6,.25,.7,dk,.05),181,19,X);
 const Lw=(s,x,y,h=1.7,o={})=>put(L,txt(s,h,o),x,y,X+.22);
 {const g=G(L,98.6,6.2,X);g.add(ring(1.3,.75,.25,blk));g.add(cyl(.75,.1,'#000'));pt('reset',g,{zoom:4.6,n:[.75,.1,1]});Lw('RESET',92.4,6.2,1.7)}
 pt('campl',rnd(L,112.5,6,X,3.5,''),{zoom:5,n:[.3,.05,1]});{const g=G(L,112.5,12.8,X+.2);line(g,[[-5.2,-.9],[-3.2,-.9],[-3.2,.9],[-5.2,.9],[-5.2,-.9]],.7,0);const t=new T.Mesh(new T.CircleGeometry(.9*S,3),flat(ink));t.userData.ink=1;t.rotation.z=PI;put(g,t,-2.6,0,0);line(g,[[-1.2,.5],[1.2,.5],[.6,1.1]],.25,0);line(g,[[1.2,-.5],[-1.2,-.5],[-.6,-1.1]],.25,0);line(g,[[2.6,-1.2],[5.4,-1.2],[5.4,1.2],[2.6,1.2],[2.6,-1.2]],.25,0);const q=new T.Mesh(new T.CircleGeometry(.7*S,3),flat(ink));q.userData.ink=1;put(g,q,3.9,0,0)}
 pt('disp',rnd(L,125.6,6,X,3.5,''),{zoom:5});Lw('DISP.',125.6,12.6);Lw('BATT.\nINFO',125.6,-1.6,1.5);
 /* double card slot */
 const c=G(L,148.2,-1,X);Lw('SD CARD',148.2,18.8,1.9);for(const [s,x] of [['A',-5],['B',5]]){put(c,rb(2.4,2.4,.1,.3,k.mat('#dfe3e2'),0),x,16.4,.05);put(c,txt(s,1.7,{color:'#111'}),x,16.4,.22)}
 c.add(frame(31,28.6,.4,.7,3,blk));put(c,rb(29.6,27.2,.12,2.4,k.mat('#030303'),0),0,0,.02);
 {const o=new T.Group;c.add(o);for(const [s,x] of [['A',-5.2],['B',5.2]]){const q=G(o,x,0,.12);q.add(rb(4,26.4,.35,.4,k.mat('#26282c'),.1));put(q,box(2.7,25,.3,'#000'),0,0,.2);pt('slot'+s,q,{zoom:5})}const t=txt('PUSH\nEJECT',1.3);put(o,t,0,-2.6,.35);line(o,[[-1.4,2],[1.4,2],[1.4,4],[-.5,4],[-1.4,3.3],[-1.4,2]],.2,.35);line(o,[[1.1,5.6],[-1.1,5.6],[-.3,6.2]],.2,.35);k.extra('cards',o);
  const op=G(c,11.6,0,.15);op.add(rb(8.4,27,1,1.2,blk,.25));pt('cardcover',op);k.extra('cards',op);
  const cv=new T.Group;c.add(cv);put(cv,rb(28,27,.9,2.2,blk,.25),0,0,.15);for(const x of [-6.4,0,6.4])put(cv,rb(5.4,23,.35,.6,bd2,.1),x,0,1);pt('cardcover',cv,{zoom:6});k.extra('cards',cv,true)}
 {const g=G(L,148.2,-18.6,X+.2);line(g,[[-3.4,0],[3.4,0],[1.4,1]],.35)}
 /* INFRARED switch */
 {const g=G(L,143.4,-29.6,X);g.add(frame(15.4,4.6,.5,.5,1.4,blk));put(g,rb(14.4,3.6,.12,.9,dk,0),0,0,0);const n=G(g);n.add(rb(7,3.5,1,.6,btn,.2));for(let i=0;i<4;i++)put(n,box(.45,3,.4,blk),-1.8+i*1.2,0,.9);slide('irsw',g,n,[[-3.5,0],[3.5,0]],s=>+!!s.ir,{zoom:5.5});Lw('INFRARED',143.4,-22);Lw('OFF',137.6,-25.2);Lw('ON',149,-25.2);dot(L,140.6,-25.2,.35,X+.2);dot(L,146.4,-25.2,.35,X+.2)}
 Lw('DOLBY\nDIGITAL',169,-20,1.6);
 /* cover of COMPONENT OUT and AV OUT */
 const d=G(L,111.2,-26.6,X),cv=new T.Group;d.add(cv);put(cv,rb(24.6,15.6,.9,.8,blk,.25),0,0,0);put(cv,plate([[-9.5,-7.2],[9.5,-7.2],[7,-4.6],[-7,-4.6]],.8,blk,.2),0,0,.7);put(cv,txt('COMPONENT\nOUT',1.35),-5.4,1.6,1);put(cv,txt('AV\nOUT',1.35),7.4,1.6,1);pt('avout',cv,{zoom:6});k.extra('open',cv,true);
 const op=new T.Group;d.add(op);op.add(rb(24,15,.3,.8,pn,.05));const j=k.jk(1.75);put(op,j,6.6,-2,.3);pt('avout',j,{zoom:4.8});put(op,txt('AV\nOUT/',1.4),1.2,.9,.5);{const g=G(op,1.6,-4.6,.5),a=[];for(let i=0;i<=10;i++){const z=PI*i/10;a.push([1.1*Math.cos(z),1.1*Math.sin(z)])}line(g,a,.25,0);for(const s of [1,-1])put(g,rb(.6,1.2,.05,.2,k.mat('#dfe3e2'),0),s*1.1,-.6,0)}
 {const q=[[-4,-2],[4,-2],[4,1.2],[2.9,2.2],[-2.9,2.2],[-4,1.2]],g=new T.Group;g.add(plate(q,1.2,met,.1));put(g,plate(q.map(([x,y])=>[x*.84,y*.76]),.1,k.mat('#000'),0),0,0,1.2);put(g,box(4.8,.8,.5,'#2b2d2f'),0,.1,1.2);put(op,g,-6.4,-2,.3);pt('comp',g,{zoom:4.8,n:[.75,.05,1]});const t=new T.Mesh(new T.CircleGeometry(1*S,3),flat(ink));t.userData.ink=1;t.rotation.z=-PI/2;put(op,t,-6.4,2.4,.5)}
 k.extra('open',op);
 /* hinge, fixed to the body */
 const hb=rb(9.6,34,12.4,1.4,blk,.6);put(L,hb,80.4,-12,28);pt('lcd',hb,{zoom:8.5})}
/* ================= screen, opened 90 degrees and facing the rear ================= */
const lcdBody=(p,x0,x1)=>{const b=loft([[0,1.2],[1,.3],[2.4,0],[7.6,0],[10,.7],[11.6,2],[12.2,3.4]].map(([z,e])=>conv((x0+x1)/2,-4.75,[[180,(x1-x0)/2-e*.4],[0,(x1-x0)/2-e],[90,29.75-e],[270,29.75-e],[45,54.6-e],[315,54.6-e]],44,96).map(([x,y])=>[x,y,z])),blk,{crease:26});p.add(b);return b};
{const g=G(cam,0,0,-84.6),b=lcdBody(g,40.8,148.6);pt('lcd',b,{zoom:8,n:[0,.1,1],at:[94*S,0,12*S],az:.1});
 const T0=(p,X0)=>{const T1=(s,x,y,h,c)=>put(p,txt(s,h,{color:c}),X0+x,y,12.25);T1('HD',90,-2.6,7.4,'#d5d8d7');T1('XA10',89.5,13.6,3.8,'#8d9294');T1('AVCHD',46,-24.6,2.6,'#7d8385');T1('BUILT-IN MEMORY 64GB',69,-24.5,1.35,'#7d8385');T1('SDXC',91.5,-21.6,2,'#7d8385');put(p,rb(4.6,33,.5,.8,bd2,.2),X0+4.6,-11,11.7)};
 T0(g,40.8);
 const f=G(E,-94.7,-4.75,84.6);/* local x = w, so the hinge is at the right */
 const gl=rb(98,56.4,.3,1.8,k.mat('#050607',{roughness:.15,metalness:.2}),.1);put(f,gl,4.4,0,0);pt('lcd',gl);
 const sc=k.screen(77.5*S,43.6*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XA10_LCD.start()}catch(e){q=window.XA10_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.XA10_LCD(c,q);c.restore()});const w=new T.Group;put(f,w,8.6,0,.4);w.add(sc);pt('lcd',w,{zoom:6,n:[0,0,1]});
 for(const [y,i] of [[.8,1],[-13.2,2]])pt('b'+i,rnd(f,-45.3,y,0,3.1,i,{h:2.2}),{zoom:5});for(const [s,y,x] of [['AF/MF',6.4,-47],['WEB',-4.6,-47.4],['POWERED\nIS',-19.6,-43.6]])put(f,txt(s,1.3),x,y,.15);for(const y of [8.8,-6.8]){put(f,ring(2.1,1.9,.12,blk),-42.2,y,0);put(f,cyl(1.9,.08,dk),-42.2,y,0)}
 {const g2=G(f,-45.3,14.8,0);g2.add(ring(3.9,3.4,.4,blk));g2.add(cyl(3.4,.4,k.mat('#120708',{roughness:.12,metalness:.3})));pt('sensor',g2,{zoom:4.5});scr(f,-46,21.4,0,1,nik);put(f,rb(4,2.4,.15,.6,dk,.03),-42.6,24.6,0);scr(f,-45,-22,0,1,nik)}
 const hg=G(cam,38.4,-12,-78.6);hg.add(rb(8,33,11,1.6,blk,.5));pt('lcd',hg);
 k.extra('shut',g,true);k.extra('shut',f,true);k.extra('shut',hg,true);
 /* the same screen folded against the body */
 const q=new T.Group;L.add(q);q.position.z=28.2*S;lcdBody(q,85.4,193.2);T0(q,85.4);pt('lcd',q,{zoom:9,n:[0,0,1],at:[140*S,-5*S,12*S]});k.extra('shut',q)}
/* ================= rear: CUSTOM dial and button, START/STOP, DC IN ================= */
{const cd=G(cam,23.6,-22.4,-181.4),wh=G(cd);wh.rotation.y=PI/2;put(wh,cyl(8.2,4,dk),0,0,-2);for(let i=0;i<40;i++){const a=i/40*2*PI,b=box(.75,.7,3.6,btn);b.rotation.z=a;put(wh,b,8.3*Math.cos(a),8.3*Math.sin(a),0)}pt('custdial',cd,{zoom:5,n:[.5,-.25,-1],at:[0,-2*S,-8*S]});
 for(const x of [20.6,26.6]){}
 const g=F(cam,22.6,-9,-191.9,[-1,0,0],[0,1,0]);const b=rnd(g,0,0,0,3,'');pt('custbtn',b,{zoom:6});const t=txt('CUSTOM',1.5);t.rotation.z=-PI/2;put(g,t,-3.4,10.6,.2);
 /* START/STOP: long button with a red line */
 const r=F(cam,-24.2,7.2,-191.2,[-1,0,-.14],[.16,1,0]),h=new T.Group;r.add(h);h.add(frame(8,16,1,.8,3.9,blk));const q=G(h);q.add(rb(6.4,14.4,2,3.1,btn,.6));put(q,rb(2,8.6,.3,.95,red,.1),0,0,1.95);pt('rec',h,{zoom:5,n:[.75,.05,1]});{/* put the text on the rounded rear of the grip */
  const ee=u=>at([[176,0],[184,.8],[188,2.2],[190.5,4.4],[192,7]],u),inn=(u,x,y)=>{const q=bsec(u,ee(u));let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>y)!=(q[j][1]>y)&&x<(q[j][0]-q[i][0])*(y-q[i][1])/(q[j][1]-q[i][1])+q[i][0])c=!c;return c},dep=(x,y)=>{for(let u=192;u>150;u-=.1)if(inn(u,x,y))return u;return 150},x=-32.6,y=8.2,u=dep(x,y);
  put(F(cam,x,y,-u,[-2,0,dep(x+1,y)-dep(x-1,y)],[0,2,dep(x,y-1)-dep(x,y+1)]),txt('START/\nSTOP',1.4),0,0,.5)}
 /* DC IN on the slope below */
 const d=F(cam,-22.6,-27,-184.4,[-1,.1,0],[.08,.72,-.6]),cv=new T.Group;d.add(cv);put(cv,rb(9.4,15,1.1,2,blk,.35),0,0,-.2);{const t=G(cv,0,0,1.05);t.rotation.z=-PI/2;put(t,txt('DC IN',1.8,{color:gry}),0,1.6,0);put(t,txt('8.4V',1.6,{color:gry}),0,-1.6,0)}pt('dcin',cv,{zoom:6});k.extra('open',cv,true);
 const op=new T.Group;d.add(op);op.add(rb(9,14.6,.3,1.8,pn,.05));const j=new T.Group;j.add(ring(3.3,2.2,1.1,nik));j.add(cyl(2.2,.3,'#000'));put(j,cyl(.75,1,nik),0,0,.1);put(op,j,0,-1.6,.2);pt('dcin',j,{zoom:4.8});put(op,txt('DC IN',1.6),0,3.8,.45);k.extra('open',op)}
/* ================= grip side: MIC, speaker, connectors, strap mount ================= */
{/* front foot with the MIC terminal */
 const ft=loft([[70,1.5],[71.6,0],[78,0],[80,1]].map(([u,e])=>conv(-33.6,-30.4,[[0,8],[180,7.6-e],[90,8],[270,8.2-e],[225,8.6-e]],10,40).map(([x,y])=>[x,y,-u])),blk,{crease:28});cam.add(ft);pt('grip',ft);
 const m=F(cam,-41,-31,-75.2,[0,0,1],[0,1,0]);const j=k.jk(1.75,nik);m.add(ring(5,3.9,.7,blk));m.add(j);pt('mic35',m,{zoom:4.8});onG(txt('MIC',1.7),82.4,-22.6,.3);
 const sp=new T.Group;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=i*1.7+(j%2?.85:0),y=j*1.5;if(Math.hypot(x,y)<5.6)put(sp,cyl(.5,.15,'#000'),x,y,.1)}sp.add(cyl(6.2,.1,blk));onG(sp,164.6,-12.6,.05);pt('speaker',sp,{zoom:5});{const s=G(cam,0,0,0);const q=scr(s,0,0,0,1.3,nik);s.remove(q);onG(q,179,-15.6,.05)}
 /* connectors under the belt */
 const c=new T.Group;onG(c,135.2,-20.6,0);const cv=new T.Group;c.add(cv);put(cv,rb(36.4,22,.9,1.2,blk,.25),0,0,-.1);put(cv,rb(4,9,1.3,1.2,blk,.3),19.2,-1.4,-.4);put(cv,txt('REMOTE',1.5,{color:gry}),-10.6,6.2,.85);put(cv,txt('HDMI',1.9,{color:gry}),1.6,6.2,.85);{const g=G(cv,12.6,6.2,.85);line(g,[[-3,0],[2.8,0]],.28,0,gry);dot(g,-3,0,.55,0,gry);line(g,[[-1.6,0],[-.5,1],[.7,1]],.24,0,gry);line(g,[[-.9,0],[.1,-1],[1.1,-1]],.24,0,gry)}pt('hdmi',cv,{zoom:6.5});k.extra('open',cv,true);
 const op=new T.Group;c.add(op);op.add(rb(36,21.6,.35,1.2,pn,.05));const add=(id,g,x,s,h=1.5)=>{put(op,g,x,-5.4,.3);pt(id,g,{zoom:4.8});put(op,txt(s,h),x,1.6,.5)};
 add('remote',k.jk(1.25),-12.4,'REMOTE');
 {const w=11.6,h=4,q=[[-w/2,h/2],[-w/2,-.4],[-w/2+1.5,-h/2],[w/2-1.5,-h/2],[w/2,-.4],[w/2,h/2]],g=new T.Group;g.add(plate(q,1.2,met,.1));put(g,plate(q.map(([x,y])=>[x*.9,y*.74]),.1,k.mat('#000'),0),0,0,1.2);put(g,box(8.2,.7,.5,'#2b2d2f'),0,.2,1.2);add('hdmi',g,-.6,'HDMI OUT');const t=new T.Mesh(new T.CircleGeometry(1*S,3),flat(ink));t.userData.ink=1;t.rotation.z=-PI/2;put(op,t,-.6,-1.4,.5)}
 {const q=[[-4.1,2.1],[-4.1,.6],[-3.2,-2.1],[3.2,-2.1],[4.1,.6],[4.1,2.1]],g=new T.Group;g.add(plate(q,1.2,met,.1));put(g,plate(q.map(([x,y])=>[x*.86,y*.72]),.1,k.mat('#000'),0),0,0,1.2);put(g,box(4.3,.8,.5,'#2b2d2f'),0,.2,1.2);add('usb',g,12.4,'USB');const h=G(op,12.4,4.8,.5);line(h,[[-3,0],[2.8,0]],.28,0);dot(h,-3,0,.55,0);const t=new T.Mesh(new T.CircleGeometry(.6*S,3),flat(ink));t.userData.ink=1;put(h,t,3,0,0);line(h,[[-1.6,0],[-.5,1],[.7,1]],.24,0);dot(h,.8,1,.4,0);line(h,[[-.9,0],[.1,-1],[1.4,-1]],.24,0)}
 k.extra('open',op);
 /* tongue and ring for the belt */
 const lug=loft([[172,38,1],[176,46,.5],[181,52,0],[186,53.6,0],[188,53.6,1]].map(([u,w,e])=>[[35,6-e],[w-3,3-e],[w,0-e],[w,-10+e],[w-3,-14+e],[35,-20+e]].map(([x,y])=>[-x,y,-u])),blk,{crease:30});cam.add(lug);pt('strap',lug,{zoom:6,n:[-.35,.15,-1],at:[-50*S,-5*S,-187*S]});
 const q=F(cam,-56.4,-5,-178,[-.6,0,-1],[0,1,0]),rg=new T.Group,pp=[];for(let i=0;i<20;i++){const a=i/20*2*PI;pp.push([5.6*Math.cos(a),8.6*Math.sin(a),0])}tube(rg,pp,.8,met,1);q.add(rg);pt('strap',rg,{zoom:6})}
/* ================= battery and its bay ================= */
{const bay=new T.Group;put(E,bay,0,-17.6,161);put(bay,rb(34.4,42,.3,.6,pn,.05),0,0,0);for(const s of [-1,1])for(const y of [14,0,-13])put(bay,rb(1.8,5.5,3,.4,blk,.2),s*16,y,.3);
 {const c=G(bay,4,17,.3);c.add(rb(10,3.4,1.2,.4,dk,.1));for(let i=0;i<6;i++)put(c,box(.7,2.6,.4,gold),-4+i*1.6,0,1.1)}
 {const t=new T.Mesh(new T.CircleGeometry(1*S,3),flat(ink));t.userData.ink=1;t.rotation.z=PI/2;put(bay,t,-2,12.4,.5);put(bay,txt('BATTERY',1.7),-2,9.4,.5)}
 {const l=rb(20,12,.1,.8,k.mat('#c9cccc'),.02);put(bay,l,0,-1.6,.3);for(let i=0;i<4;i++)put(bay,rb(16,.6,.03,.1,k.mat('#8b9092'),0),0,1.8-i*2.2,.42)}
 for(const x of [-12.6,12.6])scr(bay,x,-12,.3,1.3,nik);put(bay,rb(8,2,2,.4,blk,.2),0,-19.6,.3);pt('battery',bay,{zoom:7,n:[0,0,1]});k.extra('batt',bay);
 const bt=new T.Group;put(E,bt,0,-17.8,161.3);const bb=rb(30.7,40.2,23.3,1.6,k.mat('#141517',{roughness:.42}),.7);bt.add(bb);{const t=new T.Mesh(new T.CircleGeometry(1.1*S,3),flat('#9aa0a2'));t.userData.ink=1;t.rotation.z=PI/2;put(bt,t,0,15.6,23.4)}put(bt,txt('BP-808',2.6,{color:'#8b9092'}),0,-12.6,23.45);put(bt,txt('Li-ion Battery',1.6,{color:'#6f7577'}),0,-16,23.45);pt('battery',bt,{zoom:7,at:[0,-4*S,23*S]});k.extra('batt',bt,true)}
/* ================= viewfinder ================= */
{const sec=(u,hw,y0,y1,r)=>rr(hw,(y1-y0)/2,r,7).map(([x,y])=>[x,y+(y0+y1)/2,-u]);
 const v=loft([sec(187,17,6,29.6,4),sec(196,16.8,6.2,29.4,4),sec(203,16,6.8,29,4.6),sec(205,14.8,7.6,28,5)],blk,{crease:26});cam.add(v);pt('vf',v,{zoom:7.5,n:[.2,.3,-1],at:[0,18*S,-204*S]});
 const f=F(cam,0,19.6,-205.1,[-1,0,0],[0,1,0]);f.add(rb(23,17,.6,3.6,dk,.1));const le=G(f,0,0,.5);le.add(rb(16.4,12.6,.7,2.4,k.mat('#0d1016',{roughness:.08,metalness:.3}),.2));put(le,rb(11.6,9,.3,1.6,k.mat('#1b2338',{roughness:.03,metalness:.4}),.1),0,0,.7);pt('vf',le);
 const dg=G(E,2,9.4,205);dg.add(rb(10.4,3,.5,.9,dk,.1));const kn=G(dg,-1.6,0,.4);kn.add(rb(3.4,2.4,1.5,.5,btn,.2));pt('diopter',dg,{zoom:5});
 const cup=off=>{const N=64,rows=[];for(let j=0;j<=12;j++){const t=j/12,r=[];for(let i=0;i<N;i++){const a=i/N*2*PI,c=Math.cos(a),s=Math.sin(a),n=2.7,b=(Math.abs(c)**n+Math.abs(s)**n)**(-1/n),q=t<.85?t*.75:.64+(t-.85)*2.4,wx=16.4+8.6*q-off,wy=12.6+(s>0?5.8:4.6)*q-off*.9,len=3.4+5.6*Math.abs(c)**2.2;r.push([wx*c*b,20.6+wy*s*b,-(204.4+t*len)])}rows.push(r)}return rows};
 const e=loft([...cup(0),...cup(1.2).reverse()],rub,{c0:0,c1:0,crease:50});cam.add(e);pt('eyecup',e,{zoom:7,n:[.6,.2,-.6],at:[18*S,28*S,-210*S]});k.extra('bare',e,true)}
/* ================= shoe and handle mount on the camera ================= */
{const shoe=(g,w,l)=>{const s=new T.Group;put(s,box(w-1.2,l,.5,met),0,0,0);for(const x of [-w/2+.6,w/2-.6]){put(s,box(1.2,l,2.3,met),x,0,0);put(s,box(3.6,l,.8,met),x*.83,0,1.7)}for(const x of [-4.9,4.9])for(const y of [l*.27,-l*.27])put(s,cyl(1.2,.2,nik),x,y,.5);g.add(s);return s};k.shoe=shoe;
 const b=loft([[70,34.2],[72,35],[84,33.8],[96,32.6]].map(([u,t])=>zz([[-12,28],[12,28],[11,t],[-11,t]],u)),blk,{crease:30});cam.add(b);pt('body',b);
 const g=G(U,0,-80,34.6);g.rotation.x=.1;pt('shoe1',shoe(g,20,18),{zoom:5.5,n:[0,1,.2]});
 const h=G(U,0,-184,31);h.rotation.x=-.1;h.add(rb(25,10.6,.7,1,bd2,.1));for(const x of [-9.4,9.4]){put(h,ring(2.7,1.9,.5,nik),x,0,.6);put(h,cyl(1.9,.3,'#000'),x,0,.6)}for(let i=0;i<4;i++)put(h,box(10,.7,.4,blk),0,-3+i*2,.7);pt('rearmount',h,{zoom:5.5})}
/* ================= underside ================= */
{const y=39;const p=plate([[-18.5,-69],[20.5,-69],[20.5,-160],[-18.5,-160]],7.7,bd2,.4);put(B,p,0,0,y-7.3);pt('body',p);const Y=y+.45;
 for(const [x,u] of [[16,86.5],[16,150.5],[-16,84],[-13,122],[-13,153.6]])scr(B,x,-u,Y,1.3,nik);
 const sn=new T.Group;put(B,sn,10.6,-116,Y);sn.add(rb(17,51,.1,1,k.mat('#17181a'),.02));for(const v of [-16,-20]){const q=rb(4.6,4.2,.04,.1,k.mat('#c9cccc'),0);put(sn,q,-1,v-.6,.1);for(let i=0;i<14;i++)put(sn,box(.8,.8,.03,'#111'),-1-1.7+(i*5%7)*.56,v-.6-1.5+(i*3%6)*.58,.14)}{const t=txt('S/N',1.5);t.rotation.z=PI/2;put(sn,t,-6.4,7,.2);put(sn,rb(.9,18,.03,.2,k.mat('#8b9092'),0),-6.4,-5,.12)}pt('serial',sn,{zoom:5.5});
 const th=(u,x,r,id)=>{const g=G(B,x,-u,Y);g.add(ring(r+1.1,r,.35,nik));g.add(cyl(r,.3,'#000'));if(id){for(let i=1;i<4;i++)g.add(ring(r-.1,r-.4,.4+i*.05,nik));pt(id,g,{zoom:6})}};th(102.7,-2,2.6);th(110,-2,1.1);th(117.2,-2,3.175,'tripod');
 const g=G(B,.4,-152,Y);g.add(frame(12,21.4,.5,.6,1,blk));put(g,rb(11,20.4,.1,.5,dk,0),0,0,.05);const n=G(g,0,-2,0);n.add(rb(10.6,15.4,1.6,.8,btn,.25));for(let i=0;i<3;i++)put(n,box(7.6,.7,.4,blk),0,5-i*1.8,1.5);{const t=new T.Mesh(new T.CircleGeometry(1.1*S,3),flat(ink));t.userData.ink=1;t.rotation.z=PI/2;put(n,t,0,-3,1.7)}pt('batrel',g,{zoom:5.5});const t=txt('BATTERY\nRELEASE',1.3);t.rotation.z=-PI/2;put(B,t,11.6,-147.6,Y+.1);{const a=G(B,7.8,-146,Y+.1);line(a,[[0,-3],[0,3],[-.9,1.4]],.3)}}
/* ================= handle unit ================= */
{const H=new T.Group;cam.add(H);k.extra('nohandle',H,true);const LH=F(H,0,0,0,[0,0,-1],[0,1,0]),RH=F(H,0,0,0,[0,0,1],[0,1,0]),UH=F(H,0,0,0,[-1,0,0],[0,0,1]);
 const HW=29,bt=[[11,59.5,78],[12.6,56.4,82.4],[15,54,85],[19,52.4,87],[24,51.7,88.4],[28,51.5,92],[31,51.4,93.6],[59,51.4,93.6],[64,51.4,92.8],[70,51.7,91.4],[76,53,91],[79.5,55.5,90.8],[83,60,90.6],[87,67,90.4],[92,73,90.2]],hwu=u=>at([[75,HW],[78.6,28],[81.6,25],[86,18],[92,10.8]],u);
 const bx=bt.map(([u,b,t])=>{const o=[],sh=u,wt=at([[11,HW-1],[23,HW-2.4],[28,19.4],[31,17],[59,16.4],[72,15],[80,13]],u),side=y=>{const v=u<21?0:sm((y-80)/11);const h=hwu(u);return h-v*(h-Math.min(h,wt))};
  for(let j=0;j<=12;j++){const y=b+(t-b)*j/12,rn=Math.min(4,(t-b)/3),e=Math.min(y-b,t-y),c=e<rn?rn-Math.sqrt(Math.max(0,rn*rn-(rn-e)**2)):0;o.push([side(y)-c,y])}
  return [...o,...o.slice().reverse().map(([x,y])=>[-x,y])].map(([x,y])=>[x,y,-(u+(u<24?(Math.abs(x)/HW)**2.5*(24-u)/13*4.6:0))])});
 const box1=loft(fine(bx,2),blk,{crease:26});H.add(box1);pt('handle',box1,{zoom:13,n:[.6,.6,.2],at:[0,80*S,-95*S]});
 /* front: infrared light and tally lamp */
 {const g=F(H,0,0,0,[1,0,0],[0,1,0]),z=(x,y)=>-(at([[55,14.4],[57,12.6],[59.5,11],[78,11]],y)+(Math.abs(x)/HW)**2.5*4.6)+.35;
  const grid=(m,d)=>{const v=[],nx=22,ny=6,q=(i,j)=>{const y=57.4+9*j/ny,l=at([[57.4,-14],[58.6,-16],[66.4,-18]],y),r=-l,x=l+(r-l)*i/nx;return [x*S,y*S,(z(x,y)+d)*S]};for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const [a,b,c,e]=[q(i,j),q(i+1,j),q(i+1,j+1),q(i,j+1)];v.push(...a,...b,...c,...a,...c,...e)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();return new T.Mesh(ge,m)};
  const irg=new T.Group;irg.add(grid(k.mat('#08080a',{roughness:.12,metalness:.25}),0));g.add(irg);pt('irlight',irg,{zoom:5.5,n:[0,0,1],at:[-4*S,62*S,-11*S]});const im=new T.MeshBasicMaterial({color:'#6a0f1c',toneMapped:false,transparent:true,opacity:0,depthWrite:false}),il=grid(im,.12);il.userData.ink=1;g.add(il);S1.push(s=>im.opacity=s.irl?.75:0);
  const m=new T.MeshBasicMaterial({color:'#3a1210',toneMapped:false}),t=new T.Group,q=cyl(1.4,.5,dk);q.material=m;q.userData.ink=1;t.add(q);t.add(ring(2,1.4,.5,blk));put(g,t,12.6,61.8,z(12.6,61.8)+.1);pt('tally',t,{zoom:4.5,n:[0,0,1]});S1.push(s=>m.color.set(s.rec&&s.tl!==false?'#ff2a1c':'#3a1210'))}
 {const g=G(UH,0,-45.5,93.7);pt('shoe2',k.shoe(g,20.4,25),{zoom:6})}
 /* audio panel on the side of the screen */
 const lil='#dfe3e2',X=HW+.05,Lt=(s,x,y,h=1.7,o={})=>put(LH,txt(s,h,{color:lil,...o}),x,y,X+.55),Ln=(...q)=>line(LH,q,.26,X+.5,lil),Ld=(x,y)=>dot(LH,x,y,.42,X+.5,lil);
 {const p=plate(rr(26.6,16.4,7).map(([x,y])=>[x+50.6,y+69.6]),.45,pn,.1);put(LH,p,0,0,X-.05);pt('handle',p);line(LH,[[25,69.6],[40,69.6]],.25,X+.45,gry);line(LH,[[60,69.6],[76,69.6]],.25,X+.45,gry)}
 for(const [x,y] of [[33,83.4],[33,55.8],[59.4,83.2],[59.4,56]])scr(LH,x,y,X+.35,1.3,nik);
 {const sw=(id,x,y,w,pos,f)=>{const g=G(LH,x,y,X+.4);g.add(frame(w,4.8,.35,.4,2.3,blk));put(g,rb(w-1,3.8,.1,1.8,dk,0),0,0,.02);const n=G(g);n.add(rb(4.2,3.8,1.3,1.4,btn,.2));put(n,box(.8,3.4,.15,nik),0,0,1.25);slide(id,g,n,pos,f,{zoom:4.5})};
  for(const [i,y,s] of [[0,73.4,1],[1,65.8,-1]]){sw('msrc'+(i+1),35,y,10.6,[[-2.9,0],[0,0],[2.9,0]],s=>({LINE:0,MIC:1,'48V':2})[s.xm?.[i]]??1);const Y=y+s*3.7;Lt('LINE',29.2,Y+s*.4,1.5);Ln([31.6,Y],[34,Y]);Ld(33,Y);Ld(35,Y);Ld(37,Y);Ln([37,Y],[39,Y]);Lt('MIC',35,Y+s*2,1.5);if(s>0){Lt('MIC',42,Y+2,1.5);Lt('+48V',42,Y,1.5)}else{Lt('MIC',42,Y,1.5);Lt('+48V',42,Y-2,1.5)}Lt('CH'+(i+1),27.4,y,1.7)}
  for(const [i,y,s] of [[0,77.6,1],[1,61.6,-1]]){sw('att'+(i+1),51.6,y,9,[[1.9,0],[-1.9,0]],s=>+(s.att?.[i]==1));const Y=y-s*3.6;Lt('ON',46.2,Y-s*.1,1.5);Ld(50,Y);Ld(53,Y);Ln([50,Y],[53,Y]);Lt('OFF',57.6,Y-s*.1,1.5);Lt('ATT',51.6,y+s*3.7,1.6)}
  sw('extsw',51.6,69.6,9,[[-1.9,0],[1.9,0]],s=>+(s.ext==1));Lt('INT',44.6,69.6,1.8);Lt('EXT',58.8,69.6,1.8)}
 for(const [n,y] of [[1,77.8],[2,61.4]]){const g=G(LH,69.4,y,X+.3),dd=new T.Group;dd.add(k.knob(6.8*S,1.9*S,{m:btn,n:44,mark:0}));put(dd,cyl(5.8,.1,dk),0,0,1.9);const tx=(s,a)=>{const q=a*PI/180,t=txt(s,1.5);t.rotation.z=q-PI/2;put(dd,t,4.1*Math.cos(q),4.1*Math.sin(q),2.1)};tx('MAX',52);tx('MIN',-52);for(const [a,l] of [[180,2],[153,1.1],[130,1.1],[108,1.1],[90,1.1],[207,1.1],[230,1.1],[252,1.1],[270,1.1]]){const q=a*PI/180,t=rb(a==180?1.1:.6,l,.05,.2,k.mat('#dfe3e2'),0);t.rotation.z=q-PI/2+(a==180?PI/2:0);put(dd,t,4.5*Math.cos(q),4.5*Math.sin(q),2.05)}g.add(dd);pt('dial'+n,g,{zoom:5});put(LH,rb(1.8,1.1,.1,.4,k.mat(lil),0),61.2,y,X+.5)}
 /* XLR terminals on the grip side */
 {const p=plate(rr(26.6,17.6,9).map(([x,y])=>[x-49.4,y+68.4]),.45,pn,.1);put(RH,p,0,0,X-.05);pt('handle',p)}
 for(const [u,n] of [[35.4,1],[60.4,2]]){const g=G(RH,-u,69.4,HW+.4),nm=k.mat('#a59a86',{metalness:.75,roughness:.35});g.add(ring(11.6,10.7,1.5,nm));g.add(ring(10.7,9.2,.8,dk));put(g,cyl(9.2,.3,'#050506'),0,0,.05);g.add(ring(9.2,8,1.9,blk));put(g,cyl(8,.9,'#1c1e20'),0,0,.3);for(const [x,y] of [[-4,-.4],[4,-.4],[0,3.8]]){const h=G(g,x,y,1.2);h.add(ring(1.8,1.3,.3,k.mat('#3c3f42')));put(h,cyl(1.3,.1,'#000'),0,0,.05)}
  {const t=rb(7.6,6.4,1.4,1.6,met,.4);put(g,t,0,-13.6,.6);for(let i=0;i<4;i++)for(let j=0;j<3;j++)put(g,cyl(.45,.3,nik),-2.4+i*1.6,-15.2+j*1.6,2)}put(g,txt('CH'+n,2),n==1?10.6:-10.6,-9.6,.2);pt('xlr'+n,g,{zoom:5.5})}
 for(const [u,y] of [[25.6,57.4],[49.4,57],[46,80.6],[71.6,80.6]])scr(RH,-u,y,X+.4,1.5,blk);
 /* neck and front screw */
 const nk=loft([[64,70,92,13],[58,71.4,99,14],[53.5,73,100,14],[51,74,97.2,13],[48.4,74,97,12.4]].map(([y,a,b,w])=>rr(w,(b-a)/2,5,5).map(([x,z])=>[x,y,-((a+b)/2+z)])),blk,{crease:28});H.add(nk);pt('handle',nk);
 {const g=new T.Group,up=(o,y)=>{o.rotation.x=-PI/2;put(g,o,0,y,-85.4)},sd=k.mat('#1b1d1f',{metalness:.5,roughness:.45});up(cyl(9,4,sd),45.8);up(cyl(13.6,4.6,sd),42.6);for(let i=0;i<60;i++){const a=i/30*PI,b=box(.75,4.3,.7,sd);b.rotation.y=-a;put(g,b,13.8*Math.cos(a),44.9,-85.4+13.8*Math.sin(a))}up(cyl(11.8,7.8,blk,{top:13}),34.8);H.add(g);pt('fscrew',g,{zoom:6,n:[1,.2,.2],at:[13*S,44*S,-85*S]})}
 /* grip bar */
 const hr=[[82,90.6,86,72,14],[90,90.8,94,74.6,11.6],[100,91,102,76.4,10.8],[120,91,120,77,10.5],[145,90.8,145,77,10.5],[160,90.4,160,76.8,10.5],[171,89.2,165.6,75.8,10.6],[180,85.6,169.6,74,10.8],[187.4,79.4,172,71.6,11],[192.4,71,173.2,67.6,11.2],[194,63.6,173,62.4,11.5],[191.6,55.6,172,55,12],[188.8,48,171.4,47.6,12.4],[188,40.6,171,40.6,12.6]];
 const rs=hr.map(([u0,y0,u1,y1,hw])=>{const D=Math.hypot(u1-u0,y1-y0),cu=(u0+u1)/2,cy=(y0+y1)/2,du=(u1-u0)/D,dy=(y1-y0)/D;return rr(hw,D/2,3,5).map(([x,q])=>[x,cy-dy*q,-(cu-du*q)])});
 const bar=loft(fine(rs,3),blk,{crease:28});H.add(bar);pt('handle',bar);
 for(const s of [1,-1]){const f=s>0?LH:RH,c='#26282b',Lq=(q,z)=>line(f,q.map(([a,b])=>[s*a,b]),.35,z,c);Lq([[108,86.4],[160,86.2],[170,84.8],[180,79.6],[187,70],[188.4,64],[180,64],[175,75],[166,81],[108,81.6],[107,84],[108,86.4]],11.1);Lq([[187.6,60.6],[178,60.6],[177,46],[184,46],[187.6,60.6]],12.4)}
 /* rear foot with its two screws */
 {const ft=loft([[165,11],[168,13.5],[173,20],[178,23],[185,23.4],[189,22.4]].map(([u,h])=>[[-h+2,28],[h-2,28],[h,31],[h-1,34.6],[Math.min(13.4,h),38.4],[12.6,42],[-12.6,42],[-Math.min(13.4,h),38.4],[-h+1,34.6],[-h,31]].map(([x,y])=>[x,y,-u])),blk,{crease:28});H.add(ft);pt('handle',ft);const g=new T.Group;for(const s of [1,-1]){const c=G(g,s*20,34.4,-181);c.rotation.z=-s*.55;const b=cyl(6,3.2,met);b.rotation.x=-PI/2;put(c,b,0,2,0);for(let i=0;i<36;i++){const a=i/18*PI,q=box(.5,2.8,.5,nik);put(c,q,6*Math.cos(a),3.6,6*Math.sin(a))}put(c,box(10.6,.12,1.4,'#26282b'),0,5.25,0);const sf=cyl(3.8,4,blk);sf.rotation.x=-PI/2;put(c,sf,0,-2,0)}H.add(g);pt('rscrews',g,{zoom:6.5,n:[.6,.8,-.2],at:[20*S,38*S,-181*S]})}
 /* zoom rocker, START/STOP and its lock */
 {const t=F(H,0,91.4,-81,[-1,0,0],[0,.03,1]);{const p=plate([[-13,11],[13,11],[20,6],[21,-6],[14,-14],[-11,-14]].reverse(),3,blk,.6);put(t,p,0,0,-2.7);pt('handle',p)}
  const g=G(t,-3.4,-.6,.3);g.add(frame(6.6,20.6,.5,.7,1.2,blk));put(g,rb(5.2,19,.1,.6,dk,0),0,0,.02);const r=G(g);r.add(rb(4.6,18,1,.8,btn,.4));for(const y of [-7.9,7.9])put(r,box(4.5,1.8,1.5,btn),0,y,.2);pt('hzoom',g,{zoom:5});S1.push(s=>{r.rotation.x=-(s.zd||0)*.04});{for(const [s,y] of [['T',5.6],['W',-7.4]]){const q=txt(s,1.9);q.rotation.z=PI/2;put(t,q,-9.4,y,.45)}}
  const c=G(t,10.6,-.4,.3);c.add(ring(7.2,5.4,1,blk));const b=G(c);b.add(cyl(4.3,2.2,red,{top:3.8}));pt('hrec',c,{zoom:4.8});const v=G(c);v.add(ring(6.6,5.1,1.6,btn));const a=G(v);put(a,rb(3.8,5.5,1.9,.8,btn,.3),0,8,0);for(let i=0;i<4;i++)put(a,box(.35,4.2,.3,blk),-1.1+i*.75,8.3,1.8);pt('hlock',v,{zoom:4.8});S1.push(s=>{v.rotation.z=s.lock?-2.4:-.95});{const q=txt('START/\nSTOP',1.4);q.rotation.z=PI/2;put(t,q,10.6,10,.45)}const l=G(t,12.6,-9.6,.45);put(l,rb(2,1.5,.05,.2,k.mat('#dfe3e2'),0),0,0,0);line(l,[[-.65,.7],[-.65,1.6],[.65,1.6],[.65,.7]],.3)}
/* ================= microphone holder ================= */
 const m=new T.Group,CW=64,CY=119,z0=-64,D=31;H.add(m);k.extra('bare',m,true);
 {const g=G(m,-CW,CY,z0);g.add(k.tube(19.4*S,19.4*S,15.4*S,D*S,blk));for(const a0 of [45,135,225,315])for(let j=0;j<4;j++){const a=(a0-9+j*6)*PI/180,b=rb(1.4,3.6,D-3,.5,rub,.2);b.rotation.z=a+PI/2+.35;put(g,b,14*Math.cos(a),14*Math.sin(a),1.5)}
  const hp=cyl(1.7,D-1,btn);put(g,hp,-19.6,0,.5);put(g,cyl(.8,.2,nik),-19.6,0,D-.5);for(const y of [-.9])put(g,box(4.4,.4,D+.2,dk),-17.2,y,D/2);
  /* arm that carries the ring, and its foot on the side of the box */
  const arm=plate([[-46.5,107],[-40,106],[-36,92.6],[-40,91],[-39.6,81.6],[-28.4,81],[-20,90],[-19.7,94],[-28.6,93.6],[-32.4,108.5],[-36,116],[-36,124.6],[-44.6,125.6],[-47,122]],31,blk,.6);put(m,arm,0,0,z0);
  for(const u of [34.4,61.6]){const q=G(m,-39.6,87.6,-u);q.rotation.y=-PI/2;q.add(cyl(4.6,1.2,blk));const s=scr(q,0,0,1.1,3.3,met)}
  const sg=new T.Group;put(m,sg,-41,124.8,-51);const st=cyl(3.1,8,nik),kn=cyl(4.6,7,met);st.rotation.x=kn.rotation.x=-PI/2;put(sg,st,0,0,0);put(sg,kn,0,6,0);for(let i=0;i<34;i++){const a=i/17*PI;for(let j=0;j<5;j++)put(sg,box(.5,.9,.5,nik),4.55*Math.cos(a+j*.09),6.7+j*1.35,4.55*Math.sin(a+j*.09))}pt('micscrew',sg,{zoom:5.5,n:[.5,.3,1],at:[0,8*S,0]});
  pt('micholder',m,{zoom:8,n:[-.5,.3,1],at:[-60*S,116*S,-40*S]});
  /* clamp for the microphone cable: open hook under the ring */
  const cl=new T.Group;m.add(cl);put(cl,rb(5,3.4,12,.6,blk,.2),-63,98,-54);{const p=[[-66,97.6],[-69,96],[-69.6,93.6],[-68.4,91.6],[-65.6,91],[-62,91],[-59,91.8],[-57.6,90.6]],q=[[-63,97],[-60.6,96],[-58.6,96.8],[-57.4,95.6]];for(const z of [-3.6,-1.2,1.2,3.6])for(const w of [p,q])tube(cl,w.map(([x,y])=>[x,y,-48+z]),.9,blk)}pt('micclamp',cl,{zoom:5.5,n:[-.2,0,1]})}}
/* ================= grip belt: padded part and two straps ================= */
{const b=new T.Group;cam.add(b);k.extra('bare',b,true);const le=k.mat('#121315',{roughness:.42}),web=k.mat('#0c0d0e',{roughness:.95});
 const W=u=>at([[79,64],[84,67.4],[92,70.6],[104,73],[120,74],[138,73.4],[150,71.6],[158,69],[163,66]],u),tp=[[79.5,-3],[81,1.6],[84,4],[92,5.4],[104,6.6],[120,8],[138,9.6],[152,10.8],[158,10.4],[161,8],[162.4,3]],bt=[[79.5,-19],[81,-23.4],[84,-25.6],[92,-25.4],[104,-23],[120,-19.6],[138,-15.8],[152,-12.8],[158,-11.6],[161,-9.4],[162.4,-5]];
 const rows=tp.map(([u,y],i)=>{const v=bt[i][1],w=W(u),d=y-v,e=Math.min(1,Math.min(u-79.5,162.4-u)/2.4);return [[y,w-4.4],[y+.3,w-2],[y-.6,w-.3],[y-3.4,w+.5+.7*e],[y-d*.35,w+.7+1.4*e],[y-d*.65,w+.7+1.4*e],[v+3.4,w+.5+.7*e],[v+.6,w-.3],[v-.3,w-2],[v,w-4.4],[v+d*.33,w-3.4],[v+d*.66,w-3.4]].map(([a,c])=>[-c,a,-u])});
 const pad=loft(fine(rows,3),le,{crease:40});b.add(pad);
 /* stitches along the edge */
 const sew=[...tp.slice(1,-1).map(([u,y])=>[u,y-2.6]),...bt.slice(1,-1).reverse().map(([u,y])=>[u,y+2.6])],pts=new T.CatmullRomCurve3(sew.map(([u,y])=>new T.Vector3(-(W(u)+1.15)*S,y*S,-u*S)),true,'catmullrom',.3).getSpacedPoints(110);
 for(let i=0;i<110;i++){const a=pts[i],c=pts[i+1],o=box(.35,.35,a.distanceTo(c)/S*.62,k.mat('#3a3c3f'));o.position.copy(a).lerp(c,.3);o.lookAt(b.localToWorld(c.clone()));o.quaternion.copy(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),c.clone().sub(a).normalize()));b.add(o)}
 const st=(q,h)=>b.add(loft(q.map(([u,y,w])=>[[u,y+h/2,w],[u,y+h/2,w+1.4],[u,y-h/2,w+1.4],[u,y-h/2,w]].map(([a,c,d])=>[-d,c,-a])),web,{crease:40}));
 /* front strap runs through the slot in the front foot, rear strap through the ring */
 st(fine([[81,-11,62],[76,-12,59],[71.6,-14,52],[70.4,-16,45],[72.4,-17.4,39.6]].map(p=>[p]),4).map(p=>p[0]),13);
 st(fine([[161,-1,63.6],[168,-2,62.6],[174.6,-4,60.4],[178.4,-5,57.4]].map(p=>[p]),4).map(p=>p[0]),12);
 st(fine([[158,-1,59],[168,-2.4,58],[174,-4,56.4],[177.6,-5,54.4]].map(p=>[p]),4).map(p=>p[0]),12);
 pt('belt',b,{zoom:10,n:[-1,.1,.1],at:[-72*S,-8*S,-120*S]})}
/* ================= wireless controller WL-D89, traced from the drawing on p. 21; its size is not in the manual, so it was judged by eye ================= */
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
