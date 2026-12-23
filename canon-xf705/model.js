/* Canon XF705: 3D model. All sizes are in mm. The manual gives the outside sizes only (p. 226), so shape and places were measured from the maker's straight-on side, rear and top photos, set to scale with those sizes, and checked with the part drawings in the instruction manual (p. 11-17).
   Scale: 1 unit = 36 mm (S = 0.028 units per mm). u = distance behind the front of the lens hood, y = height above the lens axis, w = distance from the lens axis towards the grip.
   Front is +z, up is +y, the side with the buttons is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XF705_BUILD=k=>{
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
const cam=G(k.scene,0,-55,205),P3=(u,y,w)=>[-w,y,-u];
const L=F(cam,0,0,0,[0,0,-1],[0,1,0]),  /* side with the buttons: local x = u, z = x */
 R=F(cam,0,0,0,[0,0,1],[0,1,0]),         /* grip side: local x = -u, z = w */
 E=F(cam,0,0,0,[-1,0,0],[0,1,0]),        /* rear: local x = w, z = u */
 U=F(cam,0,0,0,[-1,0,0],[0,0,1]),        /* top, read from behind: local x = w, y = -u, z = height */
 B=F(cam,0,0,0,[1,0,0],[0,0,1]);         /* underside: local x = x, y = -u, z = -height */
const pt=(id,o,x)=>k.part(id,o,x),od=q=>{let A=0;q.forEach((p,i)=>{const n=q[(i+1)%q.length];A+=p[0]*n[1]-n[0]*p[1]});return A<0?q.slice().reverse():q};
const S1=[];/* things that follow the practice screen */
const slide=(id,g,kn,pos,f,o)=>{pt(id,g,o);S1.push(s=>{const [x,y]=pos[f(s)]||pos[0];kn.position.x=x*S;kn.position.y=y*S})};
/* round button in a ring */
const rnd=(p,x,y,z,r,s,o={})=>{const g=G(p,x,y,z);g.add(ring(r+1.1,r+.1,.5,o.rim||blk));const b=G(g);b.add(cyl(r,1.5,btn,{top:r-.4}));put(b,ring(r-.6,r-1.1,.1,k.mat('#212327')),0,0,1.5);if(s){const t=txt(String(s),2.3,{color:o.c||'#050607'});t.rotation.z=o.rot||0;put(b,t,0,0,1.62)}return g};
const icon=(p,s,x,y,z,h=1.9,c=ink)=>{const tri=(X,r,d=1)=>{const o=new T.Mesh(new T.CircleGeometry(r*S,3),flat(c));o.userData.ink=1;o.rotation.z=d>0?0:PI;put(p,o,X,y,z)},bar=(X,w=.5)=>{const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),flat(c));o.userData.ink=1;put(p,o,X,y,z)},r=h*.58;
 if(s=='rew'){tri(x-1,r,-1);tri(x+.9,r,-1)}if(s=='ff'){tri(x-.9,r);tri(x+1,r)}if(s=='play'){tri(x-1.8,r);bar(x+.9);bar(x+2);line(p,[[x-.7,y-.9],[x+.1,y+.9]],.25,z,c)}if(s=='prev'){bar(x-2.4);tri(x-.8,r,-1);tri(x+1.1,r,-1)}if(s=='next'){tri(x-1.1,r);tri(x+.8,r);bar(x+2.4)}if(s=='stop'){const o=new T.Mesh(new T.PlaneGeometry(1.7*S,1.7*S),flat(c));o.userData.ink=1;put(p,o,x,y,z)}};
const lockIcon=(p,x,y,z,open,c=ink)=>{const b=new T.Mesh(new T.PlaneGeometry(2*S,1.5*S),flat(c));b.userData.ink=1;put(p,b,x,y,z);line(p,open?[[x+.7,y+.7],[x+.7,y+1.8],[x+2,y+1.8],[x+2,y+1.1]]:[[x-.6,y+.7],[x-.6,y+1.7],[x+.6,y+1.7],[x+.6,y+.7]],.3,z,c)};
/* ================= lens barrel ================= */
{const bar=lathe(cam,[[49,42],[56,42],[56,45],[59,45],[59,47.2],[59.8,47.6],[67.2,47.6],[67.2,47.1],[69,47.1],[69,47.6],[70.2,47.4],[70.2,47],[85.6,47],[85.6,48.4],[87,48.4],[87.3,47.8],[95.9,47.8],[96.2,46.4],[97,46.4],[97,47],[108.2,47],[113.4,47],[113.4,46.4],[113.8,46.4],[113.8,47],[118.6,47],[118.9,46.2],[119.6,46.2],[119.6,46.6],[127.4,46.6],[127.6,45.6],[131,45.6]],bd2);pt('lens',bar,{zoom:9,n:[.5,.3,1],at:[30*S,30*S,-60*S]});
 const rd=lathe(cam,[[67.2,46.9],[67.2,47.9],[69,47.9],[69,46.9]],k.mat('#d5150f',{roughness:.4}));pt('lens',rd);
 const ribs=(u0,u1,r0,r1,n,f,off,m)=>{const g=new T.BufferGeometry,v=[];for(let i=0;i<n;i++){const a0=(i+off)/n*2*PI,a1=a0+f/n*2*PI,e=.12/r1*2,q=(r,a,u)=>[r*Math.cos(a),r*Math.sin(a),-u],c=[q(r0,a0-e*2,u0-.4),q(r0,a1+e*2,u0-.4),q(r0,a1+e*2,u1+.4),q(r0,a0-e*2,u1+.4),q(r1,a0,u0),q(r1,a1,u0),q(r1,a1,u1),q(r1,a0,u1)];for(const t of [[4,5,6],[4,6,7],[0,1,5],[0,5,4],[2,3,7],[2,7,6],[1,2,6],[1,6,5],[3,0,4],[3,4,7]])for(const j of [t[0],t[2],t[1]])v.push(...c[j].map(z=>z*S))}g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 const fr=G(cam),zr=G(cam),ir=G(cam),rg=k.mat('#1d1e21',{roughness:.55});
 for(const [a,b,o] of [[71.4,77,0],[77.6,83.6,.5]])fr.add(ribs(a,b,47.9,50.2,24,.84,o,rg));lathe(fr,[[70.4,47],[70.4,48.9],[71.2,49.1],[71.2,47]],rg);lathe(fr,[[70.4,47],[70.4,47.9],[85.4,47.9],[85.4,47]],rg);lathe(fr,[[83.8,47],[83.8,49.4],[85.2,49],[85.4,47]],rg);
 lathe(zr,[[97,46.6],[97,47.2],[108.2,47.2],[108.2,46.6]],rg);zr.add(ribs(98.4,106.6,47,48.9,48,.8,0,rg));lathe(zr,[[97,47],[97.2,48.6],[98.2,48.8],[98.2,47]],rg);lathe(zr,[[106.9,47],[106.9,48.8],[107.9,48.6],[108.1,47]],rg);
 ir.add(ribs(120.7,124.7,46.5,48.2,150,.62,0,rg));lathe(ir,[[119.8,46.5],[119.8,47.4],[127,47.4],[127.3,46.5]],rg);
 pt('fring',fr,{zoom:7.5,n:[1,.25,.35],at:[48*S,6*S,-78*S]});pt('zring',zr,{zoom:7.5,n:[1,.25,.35],at:[48*S,6*S,-103*S]});pt('iring',ir,{zoom:7.5,n:[1,.25,.35],at:[48*S,6*S,-123*S]});
 const on=(p,s,u,r,a,h,o)=>{const g=F(p,r*Math.cos(a),r*Math.sin(a),-u,[-Math.sin(a),Math.cos(a),0],[0,0,1]);g.add(txt(s,h,o))},arc=(p,s,u,r,a,h,o)=>{const st=h*.62/r;[...s].forEach((c,i)=>c!=' '&&on(p,c,u,r,(a*PI/180)+(i-(s.length-1)/2)*st,h,o))};
 for(const [s,a] of [['8.3',20.5],['15',38],['30',63],['50',84],['70',96],['124.5',111]])arc(zr,s,111,47.1,a,2.8);
 {const q=22*PI/180,g=F(cam,47.15*Math.cos(q),47.15*Math.sin(q),-116.2,[0,0,-1],[-Math.sin(q),Math.cos(q),0]);line(g,[[-2.4,0],[2.4,0]],.8)}
 arc(cam,'4K VIDEO LENS 15x 8.3-124.5mm',63.3,47.75,72,2.3);arc(cam,'IS 1:2.8-4.5 Ø58',63.3,47.75,137,2.3);
 for(const a of [20.5,-36,160])  {const q=a*PI/180,g=F(cam,47.6*Math.cos(q),47.6*Math.sin(q),-64,[0,0,-1],[-Math.sin(q),Math.cos(q),0]);scr(g,0,0,0,1.7,bd2)}
 k.screens.push(s=>{zr.rotation.z=-(s.zoom||0)*70*PI/180});
 lathe(cam,[[49,42],[51,40],[51,36],[54,35],[54,31],[58,30],[58,26.8],[64,26.8]],k.mat('#0b0c0e',{roughness:.45}));for(const r of [39.4,38.2,37])lathe(cam,[[50.9,r],[50.5,r-.3],[50.9,r-.7]],dk);
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,opacity:op}));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(26.8,.3,'#020304'),0,0,-65);for(const [r,c,h,u,o] of [[12,'#6b3f7a',2.4,64,.55],[18,'#8a4a52',3.5,63.5,.32],[26.6,'#3d4c78',7,63,.34]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]})}

/* ================= lens hood with barrier ================= */
{const N=9,rs=(a,b,r)=>rr(a,b,r,N),ci=r=>rr(r,r,r-.01,N),mix=(p,q,t)=>p.map(([x,y],i)=>[x+(q[i][0]-x)*t,y+(q[i][1]-y)*t]),z=(p,u,dy=0)=>p.map(([x,y])=>[x,y+dy,-u]),C=ci(52.6),W=rs(75,54.6,21);
 const h=new T.Group,out=[z(rs(74.5,55.4,20),0),z(rs(76.5,56.4,21.5),2),z(rs(76.3,56,21.5),8),z(rs(75.4,55.2,21),15.6),z(rs(75.2,55,21),16),z(mix(W,C,.1),24),z(mix(W,C,.27),32),z(mix(W,C,.48),40),z(mix(W,C,.72),47),z(mix(W,C,.95),52),z(ci(50),55),z(ci(46),57.4)],inn=[z(ci(43),57.4),z(ci(43),52),z(rs(56,46,14),48),z(rs(57,47.5,14),38),z(rs(71.5,51.5,17),4),z(rs(73,54,19.5),0)];
 h.add(loft([...out,...inn,out[0]],blk,{c0:0,c1:0,crease:26}));
 for(let i=0;i<9;i++){const t=i/9,a=70.6-13*t,b=50.8-3.2*t,o=rs(a,b,16-2*t),q=rs(a-1.3,b-.8,15-2*t),u=5+i*3.6;h.add(loft([z(o,u),z(q,u),z(q,u+1),z(o,u+1)],dk,{c0:0,c1:0}))}
 const fl=k.mat('#0b0c0e',{roughness:.7});
 for(const x of [1,-1])for(const y of [1,-1]){const hx=mix(W,C,.44),X=Math.max(...hx.map(([a,b],i)=>{const [c,d]=hx[(i+1)%hx.length];return (b-37)*(d-37)<=0&&b!=d?a+(c-a)*(37-b)/(d-b):0})),g=F(h,x*(X-.15),y*37,-39,[-x*.5,0,-x*.87],[-x*y*.45,y*.9*y,0]);const c=k.mesh(new T.SphereGeometry(2.8*S,20,14),dk);c.scale.set(1.35,.9,.5);c.castShadow=false;put(g,c,0,0,-.6)}
 put(h,rb(12,9.5,13,1.5,blk,.5),0,-58.3,-44.4);
 cam.add(h);pt('hood',h,{zoom:12,n:[.5,.25,1],at:[40*S,10*S,-10*S]});k.extra('bare',h,true);
 /* barrier: two flaps that fold away, and the closed barrier */
 const bh=new T.Group;cam.add(bh);k.extra('bare',bh,true);const op=new T.Group;for(const s of [1,-1]){const g=G(op,0,s*46,-24);g.rotation.x=s*.13;g.add(box(83,.9,34,fl));for(let i=0;i<16;i++)put(g,box(80,.3,.6,blk),0,-s*.55,-15+i*2)}bh.add(op);pt('hood',op);k.extra('shut',op,true);
 const cl=new T.Group;for(const [a,b] of [[45,33.4],[33.2,21.6],[21.4,1.6],[-2,-22.4],[-22.6,-34],[-34.2,-45]])put(cl,rb(85.6,a-b,1.2,.4,fl,.15),0,(a+b)/2,-26-(Math.abs(a+b)>50?1.2:0));put(cl,box(85.6,3.6,.9,blk),0,-.2,-26.2);for(const s of [1,-1])put(cl,box(2,92,6,fl),s*43.8,0,-27);bh.add(cl);pt('hood',cl);k.extra('shut',cl);
 /* switch for the barrier */
 const g=F(cam,71.8,-.6,-34,[-.2,0,-.98],[0,1,0]),bs=new T.Group;bs.add(frame(15.5,25,1,1,2.4,blk));put(bs,rb(13.5,23,.2,1.4,dk,0),0,0,.1);for(const [y,open] of [[-5.6,1],[5.6,0]]){const kn=G(bs,0,y,0);kn.add(rb(13,11,2.2,1.8,btn,.4));put(kn,box(9.5,1.1,.6,blk),0,2.6,2);line(kn,[[2.6,-1.3],[5.8,-1.3]],.4,2.25,'#050607');line(kn,[[2.6,1.1],[5.8,1.1]],.4,2.25,'#050607');scr(kn,-2,-.2,2.1,1.8,dk);k.extra('shut',kn,!!open)}g.add(bs);pt('barrier',bs,{zoom:6});k.extra('bare',g,true);
 const tg=F(cam,66.5,0,-46.2,[-.42,0,-.9],[0,1,0]);for(const [s,y] of [['CLOSED',4.6],['OPEN',-5.6]]){put(tg,txt(s,2.2,{align:'left'}),0,y,.75);dot(tg,-1.7,y,.55,.75)}k.extra('bare',tg,true);
 /* lock screw at the grip side */
 const ls=F(cam,-49,0,-50,[0,0,1],[0,1,0]),q=new T.Group;q.add(cyl(3.6,1.6,blk));put(q,cyl(2.9,6.4,met),0,0,1.6);for(let i=0;i<20;i++){const a=i/10*PI;put(q,box(.3,.35,5.4,nik),2.95*Math.cos(a),2.95*Math.sin(a),2.1)}ls.add(q);pt('hoodscrew',q,{zoom:5.5});k.extra('bare',ls,true)}
/* ================= body ================= */
/* The side photo was read with a grid in mm at one depth. Mm(f) sets such a reading right for the real depth of the surface. */
const Mm=f=>(u,y)=>[215+(u-215)*f,61-(61-y)*f],Mh=Mm(1.0136),Mp=Mm(1.0178),Mv=Mm(1.0156),Mf=Mm(1.0124),Ml=Mm(1.0194);
const Q=(m,q)=>q.map(([a,b])=>m(a,b));
const yt=u=>41-(290-u)*.12,XF=40.5,XQ=36.9,RH=48.6;/* height of the shoulder; side face; recessed panel; radius of the housing behind the rings */
/* frame lying on the round housing at (u, y): x = towards the rear, y = up along the curve */
const oc=(u,y,r=RH)=>{const a=Math.asin(Math.max(-.999,Math.min(.999,y/r)));return F(cam,r*Math.cos(a),y,-u,[0,0,-1],[-Math.sin(a),Math.cos(a),0])};
const oh=(ug,yg,r)=>oc(...Mh(ug,yg),r);
{/* housing with the zoom, focus and iris switches */
 const sec=(u,r)=>{const p=[];for(let i=0;i<=40;i++){const a=(-52+i*(202/40))*PI/180;p.push([r*Math.cos(a),r*Math.sin(a)])}p.push([-30,-10],[10,-34]);return p.map(([x,y])=>[x,y,-u])};
 const h=loft([[128.6,44.4],[129.2,45.6],[133.4,48.4],[134.5,RH],[182.6,RH],[185,47.6],[186.4,45.4]].map(q=>sec(...q)),bd2,{crease:24});cam.add(h);pt('body',h,{zoom:12,n:[1,.35,.35],at:[30*S,0,-200*S]});
 /* flat cap under the front post */
 const c=loft([[44,23,130.5,177],[48.6,22,131.5,175],[50.2,20.5,133,172.5]].map(([y,w,a,b])=>[[-w,-a-5],[w,-a-5],[w,-b],[-w,-b]].map(([x,z])=>[x,y,z])),bd2);cam.add(c);pt('body',c);
 for(const u of [140.6,167.6])for(const s of [1,-1]){const g=F(cam,s*21.4,44.6,-u,[0,0,-s],[-s*.42,.9,0]);scr(g,0,0,-.5,1.7,bd2)}}
/* main box */
const bsec=(u,e=0)=>{const t=yt(u);return [[33,-59],[29,-63.4+e],[-40,-63.4+e],[-46,-58],[-47,20],[-46,t-6],[-43,t+3],[-37,t+9],[-30,t+12],[-17,t+15],[17,t+15],[24,-10]].map(([x,y])=>[x,y,-u])};
{const m=loft([186,200,212,235,255,272].map(u=>bsec(u)),blk,{crease:28});cam.add(m);pt('body',m);
 const f=loft([[134,1.5],[135,0],[160,0],[186,0]].map(([u,e])=>[[33-e,-59],[29,-63.4+e],[-40,-63.4+e],[-46,-58],[-46,-30],[-30,-20],[24,-28],[33-e,-37]].map(([x,y])=>[x,y,-u])),blk);cam.add(f);pt('body',f);
 /* roof over the battery, and the floor behind it */
 const r=loft([[271,0],[290,0],[305,1.5]].map(([u,e])=>{const t=yt(u);return [[18.5,40],[18.5,t+13],[17,t+15-e],[-30,t+12-e],[-37,t+9-e],[-37,40],[-26.5,39.5],[-26.5,38.5],[18.5,38.5]].map(([x,y])=>[x,y,-u])}),blk);cam.add(r);pt('body',r)}
/* left block with the panels, card doors and audio cover */
const lsec=(u,uf,i=8,q=1)=>{const t=yt(u),yb=at([[186,-32],[213,-33],[291,-26],[310,-27]],u);return [[i,yb],[34,yb-1],[XF-.6,yb+5],[XF,yb+8],[XF,-4],[XF,t],[38.5,t+3.5],[34,t+7],[29,t+10],[Math.max(i,17),t+15],[i,t+15]].map(([x,y])=>[i+(x-i)*q,y,-(uf?uf(y):u)])};
{const ur=y=>at([[-34,299],[-27,307],[-19,313],[-4,318.4],[20,314.6],[41,311],[46,303.5],[52,300],[58,297]],y);
 const b=loft([lsec(212.6),lsec(250),lsec(271.5)],blk,{crease:20});cam.add(b);pt('body',b);
 const c=loft([lsec(271.5,0,18),lsec(290,0,18),lsec(297,0,18),lsec(300,y=>ur(y)-1.6,18),lsec(300,y=>ur(y)-.4,18,.985),lsec(300,ur,18,.95)],blk,{crease:20});cam.add(c);pt('body',c);
 /* the part in front of the air intake is set back */
 const sp=u=>lsec(u).map(([x,y,z],i)=>i>=2&&i<=4?[XQ,y,z]:i==5?[XQ+1,y-3,z]:[x,y,z]);const a=loft([sp(184),sp(212.8)],blk,{crease:20});cam.add(a);pt('body',a);
 const e=plate(od(Q(Mp,[[186,-28.2],[212.6,-28.2],[212.6,26.8],[186,24.4]])),.4,k.mat('#0b0c0d',{roughness:.6}),.05);put(L,e,0,0,XQ);pt('body',e)}
/* ledge along the bottom */
const XL=33.6;
{const p=plate(od(Q(Ml,[[138.4,-37.8],[183,-36],[212,-36.4],[229,-34.2],[291,-25.6],[298.6,-27.2],[289,-40.5],[281,-49],[270,-53],[236,-59],[222,-60.4],[148,-61],[141,-57.5],[137,-50],[136.6,-41]])),6,blk,1);put(L,p,0,0,XL-6);pt('body',p);
 const q=plate(od(Q(Ml,[[185.6,-35.5],[199.8,-36.2],[199.8,-53.2],[191,-53.4],[188,-51],[186.6,-47]])),.35,blk,.12);put(L,q,0,0,XL);const q2=plate(od(Q(Ml,[[200.2,-36.2],[228.4,-35],[226.6,-49],[224,-52.4],[221,-53.3],[200.2,-53.2]])),.35,blk,.12);put(L,q2,0,0,XL);pt('body',q);pt('body',q2);
 {const [u,y]=Ml(144.8,-54.6);const o=cyl(2.1,.15,'#000');put(L,o,u,y,XL)}}
/* foot of the handle, with the key lock */
const wt=u=>at([[208,46.4],[250,54.6],[284,62]],u);
{const f=loft([[208.5,13],[212,16],[230,16.5],[255,17],[284,18],[300,18]].map(([u,w])=>{const y=wt(u)+(u<209?-3:0);return [[-w,40],[w,40],[w,y-3.5],[w-4,y-.6],[w-7,y],[7-w,y],[4-w,y-.6],[-w,y-3.5]].map(([x,q])=>[x,q,-u])}),blk,{crease:26});cam.add(f);pt('handle',f)}
/* shoulder between the grip and the lens, with the air intake in front */
{const r=(u,e,t)=>[[-30,-63+e],[-58+e,-63+e],[-64+e,-57],[-65+e,-40],[-65+e,t-13],[-63+e,t-6],[-58+e,t-1.5-e*.4],[-52,t-e],[-30,t+2-e]].map(([x,y])=>[x,y,-u]);
 const b=loft([r(113.4,4,27),r(114.4,1.6,27.5),r(116.4,.2,28),r(122,0,28.5),r(150,0,29),r(190,0,29.5),r(225,-1,30)],blk,{crease:28});
 cam.add(b);pt('body',b);
 const g=F(cam,-51.5,-10,-113.2,[1,0,.1],[.1,1,0]),v=new T.Group;put(v,rb(13,56,.4,3,'#000',0),0,0,-.3);for(let i=0;i<14;i++)put(v,box(12.4,1.7,1.6,blk),0,25-i*3.85,0);v.add(frame(15,58,.9,1.1,4,blk));g.add(v);pt('intake2',v,{zoom:7,n:[-.35,0,1]});
 const g2=F(cam,-51,-46.5,-113.2,[1,0,.05],[0,1,0]),v2=new T.Group;put(v2,rb(14,11,.4,2.5,'#000',0),0,0,-.3);for(let i=0;i<4;i++)put(v2,box(13,1.2,1.4,blk),0,4-i*2.7,0);v2.add(frame(16,13,.9,1.1,3,blk));g2.add(v2);put(g2,txt('AIR INTAKE',1.7,{color:gry}),0,-9,.3);pt('intake2',v2)}
/* ================= side with the buttons ================= */
/* print on a surface: group, text, x, y */
const lab=(g,s,x,y,h=2.1,o={})=>put(g,txt(s,h,o),x,y,.14);
/* --- on the round housing. The labels follow the curve, one line at a time. */
const hl=(s,u,y,h=2.2,o={})=>oh(u,y).add(put(G(cam),txt(s,h,o),0,0,.16)),hd=(u,y)=>dot(oh(u,y),0,0,.55,.16);
/* thin plate that follows the round housing: outline in (u, distance along the curve) */
const hp=(ug,yg)=>oh(ug,yg);
{const box2=(s,u,y,w,c)=>{const g=hp(u,y);put(g,txt(s,3.6,{color:c}),0,0,.2);put(g,frame(w,5,.12,.42,1.2,k.mat(c)),0,0,.1)};box2('15x',144.8,37.4,12.4,'#b8352c');box2('4K',160,37.2,13,'#c9cccb');
 /* ND FILTER */
 {const g=new T.Group;cam.add(g);const fr=(y,a,b)=>{const q=hp(142.4,y),n=G(q);g.add(q);return n};
  for(const [id,y,s] of [['ndplus',9.7,'+'],['ndminus',-6.8,'−']]){const q=hp(142.4,y),b=rnd(q,0,0,.2,3.1,'');put(b,txt(s,3.6),0,0,1.75);pt(id,b,{zoom:5})}
  const pts=[];const [u0,yc]=Mh(142.4,1.45),R=RH+.25,H=8.6,W=4.6;for(let i=0;i<48;i++){const t=i/48*2*PI,c=Math.cos(t),n=Math.sin(t),v=yc+(n>0?H:-H)+W*n,a=v/R;pts.push([R*Math.cos(a),R*Math.sin(a),-(u0+W*c)])}const o=tube(cam,pts,.45,blk,1);pt('ndplus',o);
  hl('ND FILTER',142.5,16.3)}
 /* PUSH AF */
 {const g=hp(160.2,25.3);const m=G(g);m.add(frame(16,8.2,.8,.9,2.6,blk));put(m,rb(9.8,4.8,1.9,.8,btn,.35),0,0,0);for(const x of [-2.5,0,2.5])dot(m,x,0,.5,1.96,'#55595c');pt('pushaf',m,{zoom:5.5});hl('PUSH AF',160.3,30.8);const b=hp(160.4,20.6);put(b,rb(12,1.3,.7,.6,blk,.2),0,0,0)}
 /* slide switches with a knob of two halves */
 const sw=(id,y,f)=>{const g=hp(160.1,y);const m=G(g);m.add(frame(16.8,8,.8,.9,2.4,blk));put(m,rb(14.6,6.2,.25,1.6,dk,0),0,0,0);const n=G(m);for(const x of [-3.4,3.4])put(n,rb(4.4,5.6,1.3,.6,btn,.25),x,0,0);put(n,box(2.6,5.4,.7,btn),0,0,0);put(n,box(.7,5.6,1.5,btn),0,0,0);slide(id,m,n,[[-1.7,0],[1.7,0]],f,{zoom:5.5})};
 sw('focussw',9.5,s=>+(s.af!==false));hl('FOCUS',160.1,18);hl('M',156.6,15.4);hl('A',163,15.4);hd(158.9,15);hd(160.9,15);
 sw('irissw',-7,s=>+!!s.irisA);hl('IRIS',160,1.5);hl('M',156.3,-1.3);hl('A',162.7,-1.3);hd(158.7,-1.7);hd(160.7,-1.7);
 sw('zoomsw',-22.4,s=>+!!s.zr);hl('ZOOM',160,-15.1);hl('RING',155.3,-17.6);hl('ROCKER',166.4,-17.6);hd(159.1,-18);hd(161,-18);
 for(const [n,id,s,y,ty,tu] of [[1,'poweredis','POWERED',24.7,31.2,179],[2,'peaking','PEAKING',9.4,16.3,179.8],[3,'zebra','ZEBRA',-6.7,0,180.8],[4,'wfm','WFM',-21.6,-15.9,180.4]]){const g=hp(180.4,y),m=G(g);const u=[];for(let i=0;i<=14;i++){const a=PI/2+i/14*PI;u.push([4.7*Math.cos(a),4.7*Math.sin(a),.2])}tube(m,[[5.4,4.7,.1],...u,[5.4,-4.7,.1]],.45,blk);const b=G(m);b.add(cyl(3,1.7,btn,{top:2.7}));put(b,txt(String(n),2.4,{color:'#050607'}),0,0,1.78);pt(id,m,{zoom:5});hl(s,tu,ty)}
 hl('IS',174.4,29.2)}
/* --- recessed panel with FULL AUTO, INFRARED, AGC and AWB */
{const P=G(L,0,0,XQ+.4),T0=(s,u,y,h,o)=>{const [a,b]=Mp(u,y);lab(P,s,a,b,h,o)},D0=(u,y)=>{const [a,b]=Mp(u,y);dot(P,a,b,.55,.14)};
 for(const [id,t,u,y,f] of [['fullauto','FULL\nAUTO',196.4,-1.3,s=>+!s.full],['agcsw','AGC',196.2,-21.6,s=>+!s.agc],['awbsw','AWB',207.3,-21.6,s=>+!s.awb]]){const g=G(P,...Mp(u,y),0);g.add(frame(5.8,9.8,.6,.7,2.7,blk));put(g,rb(4.4,8.4,.2,2.1,dk,0),0,0,0);const n=G(g);n.add(rb(3.5,4.6,1.1,1.6,btn,.3));put(n,box(3.1,.55,.12,'#dfe3e2'),0,-.2,1.1);slide(id,g,n,[[0,1.5],[0,-1.5]],f,{zoom:5});const big=id=='fullauto';if(big){T0('FULL',196.2,8);T0('AUTO',196.4,5.8)}else T0(t,u+.2,-15.4);T0('ON',u-(big?5.3:4.8),big?1.9:-18.7,1.9);T0('OFF',u-(big?5.5:5),big?-4.7:-25.1,1.9);for(const d of [0,2])D0(u-(big?4.2:3.7),(big?-.3:-20.8)-d)}
 const g=G(P,...Mp(207.5,2),0);g.add(frame(5.8,16.4,.6,.7,1.7,blk));put(g,rb(4.4,15,.2,1.1,dk,0),0,0,0);const n=G(g);n.add(rb(4,7,1.9,.8,btn,.3));for(let i=0;i<3;i++)put(n,box(3.8,.4,.25,dk),0,-1+i,1.9);slide('irsw',g,n,[[0,-3.8],[0,3.8]],s=>+!!s.ir,{zoom:5.5});T0('INFRARED',206.8,15.3);T0('ON',207.7,12,1.9);T0('OFF',207.6,-8.4,1.9);for(const q of [[[205.4,12],[203.3,12],[203.3,5.3]],[[205.4,-8.4],[203.3,-8.4],[203.3,-1.5]]]){line(P,Q(Mp,q),.35,.14);D0(...q[2])}}
/* --- air intake */
{const m=new T.Group,o=Q(Mv,[[213,-32],[224,-32],[233,-29],[238.5,-24],[239.4,-20],[231.5,25],[228,28.8],[220,31],[213,30.6]]),i=Q(Mv,[[214.8,-28],[222,-28],[228.5,-25.4],[230.6,-20],[225.6,19],[223.4,23.5],[219,26],[214.8,26.4]]),sh=k.shape(od(o).map(p=>p.map(v=>v*S))),h=new T.Path;i.forEach(([a,b],n)=>n?h.lineTo(a*S,b*S):h.moveTo(a*S,b*S));h.closePath();sh.holes.push(h);
 const tx=k.mat('#121315',{roughness:.9});put(m,k.ext(sh,1.1*S,tx,.35*S),0,0,XF);put(m,plate(od(i),.3,'#000',0),0,0,XF+.05);
 for(let n=0;n<12;n++){const y=22.5-n*4.35,e=at([[-27,221],[-24,229],[-20,230.2],[19,224.5],[23,223]],y),[a,b]=Mv(214.8,y-1),[c,d]=Mv(e,y);const l=box(c-a,1.6,1.2,blk);l.rotation.z=.1;put(m,l,(a+c)/2,(b+d)/2,XF+.3)}
 const t=txt('AIR INTAKE',1.9,{color:'#3a3d40'});t.rotation.z=PI/2-.16;put(m,t,...Mv(234.4,-3),XF+1.65);L.add(m);pt('intake',m,{zoom:6})}
/* --- card doors. Everything here is tilted a little, as on the camera. */
const K=.13;
{const D1=(q,g)=>{const p=plate(od(Q(Mf,q)),.9,blk,.3);put(g,p,0,0,0);return p},g0=G(L,0,0,XF);
 const wins={A:[[256,25.8],[260.2,26.6],[263,11.4],[258.2,10.8]],B:[[260.2,1.6],[264.4,2.3],[267,-12.6],[262.3,-13.4]]},doors={A:[[245.9,33.4],[247.5,34.6],[261.7,36],[267.6,7.4],[250.6,4.9]],B:[[250.7,4.5],[267.7,7],[271,-20],[269.5,-21.2],[257.8,-23.5],[255.6,-22.2]]};
 for(const s of ['A','B']){const c=new T.Group;D1(doors[s],c);const w=plate(od(Q(Mf,wins[s])),.12,k.mat('#020203',{roughness:.2}),0);put(c,w,0,0,.92);g0.add(c);pt('slot'+s,c,{zoom:6});k.extra('cards',c,true);
  const [a,b]=s=='A'?Mf(251.6,32.3):Mf(260.9,-20);const t=txt('SD CARD',2);t.rotation.z=K;put(c,t,a,b,1.05);const q=rb(2.6,2.5,.05,.3,k.mat('#dfe3e2'),0);q.rotation.z=K;const [e,f]=s=='A'?Mf(258.8,33.2):Mf(267.8,-19);put(c,q,e,f,1);const r=txt(s,1.9,{color:'#111'});r.rotation.z=K;put(c,r,e,f,1.12)}
 /* open: the doors swing out to the front, the cards stand upright in their slots */
 const o=new T.Group;put(o,plate(od(Q(Mf,[[246.5,33],[261.5,35.5],[270.5,-20],[256.4,-22.6]])),.2,pn,0),0,0,.05);
 for(const [s,u,y] of [['A',258.3,19.5],['B',263,-6]]){const g=G(o,...Mf(u,y),.25);g.rotation.z=K;g.add(rb(4.4,25.5,.4,.5,k.mat('#2a2c30'),.1));put(g,box(2.8,24,.3,'#000'),0,0,.3);put(g,rb(2.1,23.6,1.3,.3,k.mat('#26364e'),.1),0,0,.2);pt('slot'+s,g,{zoom:5});const [e,f]=s=='A'?Mf(252.3,28):Mf(257.4,-15);const q=rb(2.6,2.5,.05,.3,k.mat('#dfe3e2'),0);q.rotation.z=K;put(o,q,e,f,.3);const r=txt(s,1.9,{color:'#111'});r.rotation.z=K;put(o,r,e,f,.42)}
 {const t=txt('PUSH EJECT',1.4);t.rotation.z=PI/2+K;put(o,t,...Mf(254.6,7),.4)}
 for(const s of ['A','B']){const [a,b]=s=='A'?[[245.9,33.4],[250.4,5]]:[[250.7,4.4],[255.6,-22.2]];const p=Mf(...a),q=Mf(...b),d=loft([[p,0],[q,0]].map(([v])=>[[XF+.2,0],[XF+16.5,-4.5],[XF+16.8,-3],[XF+.2,1.2]].map(([x,z])=>[x,v[1],-(v[0]+z)])),blk);const hold=G(cam);hold.add(d);k.extra('cards',hold)}
 g0.add(o);k.extra('cards',o);
 /* finger hollow beside the doors */
 const h=plate(od(Q(Mf,[[263.2,33.6],[266,30.5],[268.2,27.5],[273.4,-10],[272,-15.5],[270.6,-17],[267.9,7.2]])),.25,k.mat('#0a0b0c',{roughness:.7}),.05);put(g0,h,0,0,0);const bb=box(3.2,3,.8,blk);bb.rotation.z=K;put(g0,bb,...Mf(268.9,8.3),0);
 for(const [s,q] of [['A',[[263.7,36],[265.5,36.2],[266.7,31.8],[265.6,31.6],[263.8,33.8]]],['B',[[273.6,-16],[274.5,-16],[275.2,-20.7],[273,-20.5],[272.6,-19]]]]){const m=new T.MeshBasicMaterial({color:'#555b5e',toneMapped:false}),l=new T.Group,p=plate(od(Q(Mf,q)),.5,dk,.1);p.material=m;p.userData.ink=1;l.add(p);g0.add(l);pt('cardlamp'+s,l,{zoom:5});S1.push(z=>{let q={};try{q=JSON.parse(z.lcd||'{}')}catch(e){}const sl=q.v?.['rec|Recording Media']||q.slot||'A';m.color.set(z.pw===false||!z.lcd?'#555b5e':z.rec&&s==sl?'#ff3a2a':s==sl?'#33d060':'#555b5e')})}}
/* --- audio panel behind its clear cover */
{const A0=G(L,0,0,XF),fr=Q(Mf,[[269.8,36.6],[298.4,42],[301.5,41],[302.6,38.5],[311,-11.5],[310,-13.8],[307.6,-15],[279.6,-19.8]]);
 const p=plate(od(fr),.3,pn,.05);put(A0,p,0,0,0);pt('audiocover',p,{zoom:7});
 const cv=new T.Group,gl=plate(od(fr),.5,k.mat('#aab4bb',{transparent:true,opacity:.1,roughness:.08,depthWrite:false}),.1);gl.castShadow=false;cv.add(gl);const br=k.mat('#7d868c',{transparent:true,opacity:.45,roughness:.2});for(const [a,b] of [[0,1],[3,4],[6,7],[7,0]]){const [x,y]=fr[a],[X,Y]=fr[b],l=box(Math.hypot(X-x,Y-y),.5,.7,br);l.rotation.z=Math.atan2(Y-y,X-x);l.castShadow=false;put(cv,l,(x+X)/2,(y+Y)/2,0)}put(A0,cv,0,0,3);pt('audiocover',cv,{zoom:7});
 const lil='#c9c6dd',T0=(s,u,y,h=2.3)=>{const [a,b]=Mf(u,y);put(A0,txt(s,h,{color:lil}),a,b,.45)},Lf=q=>line(A0,Q(Mf,q),.3,.42,lil),Df=(u,y)=>dot(A0,...Mf(u,y),.45,.43,lil);
 for(const [n,u,y,su,sy] of [[1,294.5,28.3,282.9,25.6],[2,300.5,-3,288.2,-5.8]]){const g=G(A0,...Mf(u,y),.3),d=new T.Group;d.add(k.knob(6.2*S,2.2*S,{m:btn,n:44,mark:0}));put(d,cyl(5.3,.2,dk),0,0,2.2);const z=2.45;const nu=(s,a,h)=>{const t=txt(s,h,{});t.rotation.z=a-PI/2;put(d,t,3.7*Math.cos(a),3.7*Math.sin(a),z)};nu('0',1.9,2);nu('10',-1.25,1.9);{const a=3.25,b=rb(2,1.7,.06,.2,k.mat('#dfe3e2'),0);put(d,b,-3.7,-.4,z);const t=txt('5',1.7,{color:'#111'});t.rotation.z=a-PI/2;put(d,t,-3.7,-.4,z+.1)}for(const a of [2.25,2.55,2.85,3.75,4.1,4.45]){const t=box(.35,.95,.08,'#dfe3e2');t.rotation.z=a-PI/2;put(d,t,4.2*Math.cos(a),4.2*Math.sin(a),z)}g.add(d);pt('dial'+n,g,{zoom:5});{const [a,b]=Mf(u-1.8,y+7.6),t=box(.7,2,.12,k.mat(lil));put(A0,t,a,b,.35)}
  const s=G(A0,...Mf(su,sy),.3);s.add(frame(5,9.4,.4,.5,2.4,blk));put(s,rb(3.8,8,.2,1.8,dk,0),0,0,0);const kn=G(s);kn.add(rb(3.4,4.2,1,1.6,btn,.2));put(kn,box(2.9,.5,.12,k.mat(lil)),0,0,1);slide('sw'+n,s,kn,[[0,1.6],[0,-1.6]],q=>+(q.ch?q.ch[n-1]=='M'||q.ch[n-1]===false:0),{zoom:5});
  const x=n==1?282:287.2,Y=n==1?31.6:.4;T0('A',x,Y);T0('M',x+1.8,Y-11.6);Lf([[x-1.5,Y],[x-3,Y],[x-2.6,Y-5.2]]);Lf([[x-.2,Y-11.6],[x-1.7,Y-11.6],[x-2.1,Y-7]]);Df(x-2.6,Y-5.2);Df(x-2.2,Y-7)}
 T0('CH1',302,21.5,2.5);T0('CH2',304.5,5.9,2.5);T0('AUDIO\nSTATUS',285.3,10.6);
 {const t=rb(8,2.9,.1,1.4,k.mat(lil),0);t.rotation.z=.08;put(A0,t,...Mf(287.2,37.1),.35);const x=txt('AUDIO',2,{color:'#17181b'});x.rotation.z=.08;put(A0,x,...Mf(287.2,37.1),.5)}
 const a=G(A0,...Mf(297.6,12.5),.3);a.rotation.z=.1;a.add(frame(12.8,7.4,3.9,.8,3.5,blk));put(a,rb(9.6,4.6,4.3,2.2,btn,.4),0,0,0);pt('audiostatus',a,{zoom:5})}
/* --- sloping shoulder. s1: steep strip above the side face, s2: flatter strip with MEDIA and POWER */
{const sl=(x0,dy0,x1,dy1)=>(u,t)=>{const x=x0+(x1-x0)*t,d=dy0+(dy1-dy0)*t;return F(cam,x,yt(u)+d,-u,[0,.12,-1],[x1-x0,dy1-dy0,0])},s1=sl(39.3,2,34,7),s2=sl(29.5,9.8,17,15);
 const L1=(s,u,t,h,o={},f=s1)=>f(u,t).add(put(G(cam),txt(s,h,o),0,0,.2));
 {const g=s1(260.6,.35);g.add(frame(7.6,4.4,.6,.7,2.1,blk));g.add(rb(6.2,3,1.1,1.4,btn,.3));pt('slotsel',g,{zoom:5,n:[.72,.69,0]});L1('SLOT\nSELECT',251.6,.35,1.9)}
 L1('XF705',285,.72,4.6,{color:'#8d9295'});
 {const m=G(s1(206.4,.16),0,0,0);m.add(ring(1.3,1,.06,k.mat('#dfe3e2')));put(m,box(.35,4.4,.06,'#dfe3e2'),0,0,0);m.position.z=1.1*S;pt('plane',m,{zoom:4.5})}
 L1('Wi-Fi   INFRARED',210,.95,2,{color:gry});scr(s1(232.5,.6),0,0,-.1,1.7,bd2);
 {const g=s2(256.5,.4);g.add(frame(10.8,4.8,.6,.7,2.3,blk));g.add(rb(9.4,3.4,1.2,1.6,btn,.3));pt('media',g,{zoom:5,n:[.72,.69,0]});L1('MEDIA',256.5,.8,1.9,{},s2)}
 {const p=s2(279.6,.4),q=G(p);q.add(frame(20.5,5.6,.6,.7,2.7,blk));put(q,rb(19,4.2,.2,2,dk,0),0,0,0);const n=G(q);n.add(rb(7.6,4.1,.9,.7,btn,.2));for(const x of [-3.9,3.9])put(n,box(1.8,4.1,1.5,btn),x,0,0);put(n,rb(1.7,3.2,1.2,.3,k.mat('#13a78c',{roughness:.5}),.1),-.4,0,0);slide('power',q,n,[[-2.2,0],[2.2,0]],s=>s.pw===false?1:0,{zoom:5});
  const t=s2(270.5,.8);put(t,rb(9.8,2.4,.1,1,k.mat('#dfe3e2'),0),0,0,.7);put(t,txt('POWER',1.7,{color:'#111315'}),0,0,.9);const r=s2(281.5,.8);put(r,txt('ON',1.8),-3,0,.2);put(r,txt('OFF',1.8),4.7,0,.2);dot(r,-.3,-.2,.45,.2);dot(r,1.6,-.2,.45,.2);line(s2(265.3,.4),[[-3,0],[3,0]],.25,.1,gry)}
 /* KEY LOCK on the foot of the handle */
 {const f=(u,dx=0)=>F(cam,11.7+dx,wt(u)+.76,-u,[0,.2,-1],[-.72,.66,0]),g=f(232),m=G(g);m.add(frame(13.5,5.6,.5,.7,.9,blk));put(m,rb(12.2,4.3,.15,.6,dk,0),0,0,0);const n=G(m);n.add(rb(7,4.1,1.2,.5,btn,.2));for(const x of [-1.3,1.3])put(n,box(.5,3.8,1.4,btn),x,0,0);slide('keylock',m,n,[[-2.2,0],[2.2,0]],q=>q.lock?0:1,{zoom:5});put(f(219),txt('KEY LOCK',1.9),0,0,.2);const b=F(cam,14.4,wt(236)-1.7,-236,[0,.2,-1],[-.35,.93,0]);lockIcon(b,-10.5,-.2,.25);lockIcon(b,11.5,-.2,.25,1);line(b,[[-8,-.2],[-1.2,-.2]],.3,.25);line(b,[[1.2,-.2],[9,-.2]],.3,.25);dot(b,-1.2,-.2,.45,.25);dot(b,1.2,-.2,.45,.25)}}
/* --- lower row on the ledge */
{const P=G(L,0,0,XL+.02),T0=(s,u,y,h=2,o)=>{const [a,b]=Ml(u,y);put(P,txt(s,h,o),a,b,.42)},X=(u,y,z=.05)=>G(P,...Ml(u,y),z);
 {const s=X(159.8,-46.7);s.add(frame(12,6.8,.6,.7,1.2,blk));put(s,rb(10.6,5.4,.15,.8,dk,0),0,0,0);const n=G(s);n.add(rb(4.2,5.2,1.5,.5,btn,.3));put(n,box(.5,4.8,.12,nik),0,0,1.5);slide('shuttersw',s,n,[[-2.4,0],[0,0],[2.7,0]],q=>q.shut=='On'?1:q.shut=='sel'?2:0,{zoom:5});T0('SHUTTER',159.7,-41.9,2.2);T0('OFF',155.2,-51.9,2.2);T0('SEL',164.1,-51.9,2.2);T0('ON',159.7,-53.7,2.2);for(const u of [158.3,159.8])dot(P,...Ml(u,-51.3),.45,.4);const [a,b]=Ml(161.3,-51.3),t=new T.Mesh(new T.CircleGeometry(.8*S,3),flat(ink));t.userData.ink=1;put(P,t,a,b,.4)}
 pt('pushiris',rnd(P,...Ml(178.5,-47),.05,3.6,''),{zoom:5});T0('PUSH',170.3,-44.6,2.1);T0('AUTO',170,-46.9,2.1);T0('IRIS',170.9,-49.3,2.1);
 const lev=(id,u,f)=>{const g=X(u,-46.9,.35);g.add(frame(3.6,6.6,.4,.4,1.6,blk));put(g,rb(2.8,5.8,.1,1.2,dk,0),0,0,0);const n=G(g);const c=cyl(.75,4,met,{top:.75});n.add(c);const b=k.mesh(new T.SphereGeometry(1.25*S,16,12),met);put(n,b,0,0,4.3);slide(id,g,n,[[0,1.6],[0,0],[0,-1.6]],f,{zoom:4.8})};
 lev('gain',193.7,s=>({L:0,M:1,H:2}[s.lmh]??0));T0('GAIN',193.8,-42.1,2.2);for(const [t,y] of [['L',-45.1],['M',-47.2],['H',-49.3]])T0(t,196.9,y,1.9);
 lev('wbsw',205.4,s=>({B:0,A:1,P:2,PRESET:2}[s.wbs]??2));T0('WHITE BAL.',207.2,-42.5,2.2);T0('B',208.3,-45.1,1.9);T0('A',208.3,-47.2,1.9);T0('PRESET',210.9,-49.3,1.9);line(P,Q(Ml,[[209.4,-44.5],[209.4,-47.5]]),.3,.42);line(P,Q(Ml,[[209.4,-46],[214.6,-46]]),.3,.42);
 pt('wbset',rnd(P,...Ml(220.1,-47.1),.35,3.6,''),{zoom:4.8});{const [a,b]=Ml(220.1,-40.2);line(P,[[a-2.4,b-1.2],[a+2.4,b-1.2]],.3,.42);line(P,[[a-2.4,b-1.2],[a-2.4,b+.4],[a-.5,b-1.2]],.25,.42);line(P,[[a+2.4,b-1.2],[a+2.4,b+.4],[a+.5,b-1.2]],.25,.42);put(P,rb(1.8,1.3,.05,.3,k.mat('#dfe3e2'),0),a,b+.6,.4)}
 /* button 14 looks forward, below the lens */
 const h=loft([133.2,134.2,140,151].map((u,i)=>{const r=[6,7,6.6,1.5][i];return Array.from({length:28},(_,j)=>{const a=j/28*2*PI;return [26.5+(i==3?6:0)+r*Math.cos(a),Math.max(-62.8,-50.5+(i==3?2:0)+r*Math.sin(a)),-u]})}),blk,{crease:40});cam.add(h);pt('body',h);
 pt('assign14',rnd(cam,26.5,-50.5,-133,4.3,14,{c:'#26282b'}),{zoom:5,n:[0,0,1],az:.5,el:.02});
 /* intake below the lens */
 const g=F(cam,-3.5,-54,-133.8,[1,0,0],[0,1,0]),v=new T.Group;put(v,rb(40,15,.3,2.5,'#000',0),0,0,.05);for(let i=0;i<14;i++)put(v,box(1.1,14,1.8,blk),-18.2+i*2.8,0,0);v.add(frame(42,17,.8,1.2,3,blk));g.add(v);pt('intake2',v)}
/* The grip has the same parts as the grip of the XF605, whose manual has a dimension drawing. It was set at the place seen in the XF705 photos. */
{const cam0=cam;{const cam=G(cam0,-9.5,-10.5,-86),R=F(cam,0,0,0,[0,0,1],[0,1,0]);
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
 /* anchors of the hand strap */
 for(const [u,y,w,r] of [[165,-12,95,.35],[58,-38,79.5,0]]){const a=F(cam,-w,y,-u,[0,0,1],[0,1,0]);a.rotation.z+=r;put(a,frame(5,20,2.2,1.6,1.4,blk),0,0,0);pt('belt',a,{zoom:9})}}

}}
/* ================= handle ================= */
{const hr=[[166,97,170,131.4,22],[180,96,181,130.4,22],[188,95.5,190,127.5,20],[197,94,200,121.5,16.5],[206,92.5,210,117.5,14.8],[220,92,222,115.9,14],[250,92,250,115.2,13.9],[272,92,276,115,14],[286,91,292,115.2,14.4],[293,88,305,115.3,15],[297.5,82,318,115.2,16.5],[298.8,75,327.5,92,18],[296,69.5,337,69.5,18.5],[290,65,331,65.5,18.5],[282,60,322,57,18.5],[272,54,313,48,18.5]];
 const rs=hr.map(([u0,y0,u1,y1,hw])=>{const D=Math.hypot(u1-u0,y1-y0),cu=(u0+u1)/2,cy=(y0+y1)/2,du=(u1-u0)/D,dy=(y1-y0)/D;return rr(hw,D/2,3.4,5).map(([x,q])=>[x,cy-dy*q,-(cu-du*q)])});
 const h=loft([...fine(rs.slice(0,11),3).slice(0,-1),...rs.slice(10)],blk,{crease:28,c0:0});cam.add(h);pt('handle',h,{zoom:12,n:[.6,.6,.2],at:[0,105*S,-240*S]});
 /* rubber with finger waves underneath */
 {const lo=[];for(let i=0;i<=36;i++){const u=206+i*2.25;lo.push([u,89.6+1.3*Math.cos((u-222)/11.5*PI)+(i==0||i==36?2:0)])}const g=plate(od([...lo,[287,93.5],[206,94.5]]),24,rub,1.2);put(L,g,0,0,-12);pt('handle',g)}
 /* guard behind the front post */
 {const g=plate(od([[163,97],[196,96.5],[198.4,93],[196,88.5],[194.3,87],[191.5,89.2],[182,89],[176.5,86],[172.5,81],[168.5,69],[166,64.5],[162,66],[159,74],[160,86]]),29,blk,3);put(L,g,0,0,-14.5);pt('handle',g)}
 for(const s of [1,-1]){const f=s>0?L:R;for(const [u,y,z] of [[193.5,107.5,17.6],[257.5,106.7,13.9],[308.5,85.5,17.6]])scr(f,s*u,y,z-.1,1.9,bd2);const l=new T.Group,q=[[247,106.8],[310,105.9],[314.5,101],[325,76],[322,71.5],[301,65]];line(l,q.map(([u,y])=>[s*u,y]),.45,0,'#050607');line(l,[[247,106.8],[250,101.8],[290,101.2],[299,97],[306,85],[304,72],[301,65]].map(([u,y])=>[s*u,y]),.45,0,'#050607');for(const c of l.children)c.position.z+=.02*S;const zs=u=>u<275?14.05:0;l.traverse(o=>{});put(f,l,0,0,14.2)}
 /* zoom speed switch */
 {const g=G(L,231.5,103.8,14.05);g.add(frame(13,4.6,.6,.7,2.2,blk));put(g,rb(11.5,3.4,.15,1.7,dk,0),0,0,0);const n=G(g);n.add(rb(5.6,3.2,1.1,.6,btn,.2));put(n,box(1.3,3,1.5,k.mat('#c9cccb')),0,0,0);slide('zoomspeed',g,n,[[-2.6,0],[0,0],[2.6,0]],s=>({H:0,L:1,OFF:2}[s.zs]??1),{zoom:5});const T0=(s,x,y,h=2.1)=>put(L,txt(s,h),x,y,14.2);T0('ZOOM',221,108.9,1.8);T0('SPEED',221.2,106.3,1.8);T0('H',229.4,109,1.8);T0('L',231.5,109,1.8);T0('OFF',234.6,109,1.8);for(const u of [229.5,231.5,233.6])dot(L,u,106.8,.45,14.15)}
 /* accessory socket */
 const so=G(U,-.8,-284.5,115.2);so.add(plate(od([[-9,9],[7.5,9],[9,7],[9,-13],[7.5,-15],[-9,-15],[-10.5,-13],[-10.5,7]]),.45,blk,.15));so.add(ring(4.4,3.175,.8,nik));so.add(cyl(3.175,.6,'#000'));pt('socket',so,{zoom:5.5});for(const x of [-9.5,9])scr(U,x-.4,-289,115.5,1.9,bd2);
 /* strap mount in front, on the button side */
 {const g=F(cam,23,111.6,-198,[.35,0,-1],[1,0,.35]),m=frame(16.5,8,1.3,1.2,2,met);put(g,m,0,0,0);pt('strap',m,{zoom:6,n:[.7,.7,0]})}}
/* front post */
{const rs=[[90,106,167,14.6],[86.5,111,163,14.6],[84,117,161.5,14.5],[80,124,160.3,14.5],[74,130,159.5,14.5],[66,133.5,161.5,14.6],[58,135.5,164.5,15.2],[50,137,168.8,16.5],[47,136.5,169.5,17]].map(([y,a,b,w])=>rr(w,(b-a)/2,3.5,5).map(([x,q])=>[x,y,-((a+b)/2-q)]));
 const p=loft(fine(rs,3),blk,{crease:30});cam.add(p);pt('handle',p);
 const pl=plate(od([[137,85.5],[148.5,85.5],[151.5,84],[162,53],[161,51.5],[146,52],[143.5,54]]),.5,blk,.2);put(L,pl,0,0,14.7);pt('handle',pl);scr(L,140.5,82,15.15,1.9,bd2);scr(L,147.5,54.7,15.15,1.9,bd2);scr(R,-148,56,15.3,1.7,bd2)}

/* ================= microphone head, decks and audio box ================= */
{const pod=(y,e,back=61)=>{const p=[[23-e,-back]];for(const [w,u] of [[23,28],[22.3,21],[20.3,17.2],[16.5,15],[8.5,13.6],[0,13]])p.push([w-e*(w/23),-(u+e)]);const n=p.slice(0,-1).reverse().map(([x,z])=>[-x,z]);return [...p,...n].map(([x,z])=>[x,y,z])};
 const top=loft([pod(114,1),pod(115,0),pod(127,.2),pod(129.4,1.2),pod(130.4,3.4)],blk,{crease:30});cam.add(top);pt('mic',top,{zoom:7.5,n:[.2,0,1],at:[0,122*S,-14*S]});
 const low=loft([pod(85.8,3,64),pod(87.5,.6,64),pod(92,0,64),pod(94,.4,64)],blk,{crease:30});cam.add(low);pt('dock',low,{zoom:9,n:[0,1,0]});
 /* microphones left and right under a mesh, with a rib between them */
 const H=u=>at([[23,131],[26,134.5],[33,141.3],[38,143],[96,143]],u),rib=loft([23,26,33,38,58].map(u=>[[-4.7,130],[4.7,130],[4.5,H(u)],[-4.5,H(u)]].map(([x,y])=>[x,y,-u])),blk);cam.add(rib);pt('mic',rib);
 const O=u=>at([[23,10],[26,14.5],[33,16],[56,13.5]],u),ms=k.mat('#0c0d0e',{roughness:.7}),wr=k.mat('#3c4043',{metalness:.5,roughness:.5}),g=new T.Group;cam.add(g);
 for(const s of [1,-1]){const pr=u=>{const h=H(u)-131,o=O(u);return [[4.6,h-.3],[8,h-.9],[11,h*.8-.6],[o-1.5,h*.38],[o,0]].map(([x,y])=>[s*x,130.5+Math.max(0,y),-u])};const us=[23.5,26,29.5,33,38,44,50,56],sec=u=>[...pr(u),[s*4.6,130.2,-u]];g.add(loft(us.map(sec),ms,{crease:50}));
  for(let i=0;i<=15;i++){const u=24+i*2.08;tube(g,pr(u).map(([x,y,z])=>[x+s*.12,y+.12,z]),.14,wr)}for(let j=0;j<5;j++)for(const f of j<4?[0,.5]:[0])tube(g,us.map(u=>{const p=pr(u),a=p[j],b=p[j+1]||a;return [a[0]+(b[0]-a[0])*f+s*.12,a[1]+(b[1]-a[1])*f+.12,a[2]]}),.14,wr)}
 pt('mic',g,{zoom:6});
 /* block with the accessory shoe */
 const blkS=(y,a,b,w,w0)=>[[-w0,-a],[w0,-a],[w,-b],[-w,-b]].map(([x,z])=>[x,y,z]);const sb=loft([blkS(130,46,107,17.2,17),blkS(131.5,46,106,17,16.8),blkS(143.2,58,96.5,13.6,12.6),blkS(143.7,58.6,95.8,13,12)],blk,{crease:20});cam.add(sb);pt('shoe',sb,{zoom:6});
 {const g=G(U,0,-77.5,143.7),s=new T.Group;put(s,box(20.5,26,.5,met),0,0,0);for(const x of [-9.7,9.7]){put(s,box(1.3,25,2.3,met),x,0,0);put(s,box(3.7,24,.8,met),x*.9,0,1.6)}for(const [x,y] of [[-3.5,8.5],[3.5,8.5],[-3.5,-7],[3.5,-7]])scr(s,x,y,.5,1.3,nik);put(s,ring(1.4,.9,.2,nik),0,3.5,.5);put(s,cyl(.9,.15,'#000'),0,3.5,.5);g.add(s);pt('shoe',s,{zoom:6});put(U,txt('L',1.8),-6,-62.8,143.85);put(U,txt('R',1.8),6,-62.8,143.85);for(const x of [-6,6])put(U,frame(2.9,2.9,.08,.25,.6,k.mat('#dfe3e2')),x,-62.8,143.75)}
 /* rear tally lamp, on the slope behind the shoe */
 {const m=new T.MeshBasicMaterial({color:'#8d8ab0',toneMapped:false}),g=F(cam,0,140.2,-99,[-1,0,0],[0,.8,.62]),t=new T.Group;t.add(rb(3.4,7.4,.5,.5,dk,.1));const q=rb(2.5,6.6,.4,.4,dk,.1);q.material=m;q.userData.ink=1;put(t,q,0,0,.4);g.add(t);pt('rtally',t,{zoom:5});S1.push(s=>m.color.set(s.tally=='PGM'||(!s.tally&&s.rec)?'#ff2a1c':s.tally=='PVW'?'#2ee05c':'#8d8ab0'))}
 /* front window: remote sensor, infrared light and tally lamp */
 {const g=F(cam,0,121.3,-12.7,[1,0,0],[0,1,0]),w=new T.Group;const arc=x=>-(x*x)/190;const n=14,ws=loft([0,.5].map(d=>Array.from({length:2*n},(_,i)=>{const t=i<n?i/(n-1):1-(i-n)/(n-1),x=-14.5+29*t;return [x,(i<n?-4.2:4.2)*(Math.abs(x)>13.5?.8:1),arc(x)+d]})),k.mat('#0a0a12',{roughness:.12,metalness:.2}),{crease:30});w.add(ws);g.add(w);pt('irlight',w,{zoom:5.5,n:[0,0,1]});
  const im=new T.MeshBasicMaterial({color:'#6a0f1c',toneMapped:false,transparent:true,opacity:0,depthWrite:false}),il=rb(20,7,.1,1.5,dk,0);il.material=im;il.userData.ink=1;il.castShadow=false;put(g,il,1.5,0,.52);S1.push(s=>im.opacity=s.ir&&s.irl?.75:0);
  const m=new T.MeshBasicMaterial({color:'#9aa0a4',toneMapped:false}),t=new T.Group,q=cyl(1.5,.5,dk);q.material=m;q.userData.ink=1;t.add(q);put(g,t,-9.2,.4,.15);pt('ftally',t,{zoom:5,n:[0,0,1]});S1.push(s=>m.color.set(s.tally=='PGM'||(!s.tally&&s.rec)?'#ff2a1c':s.tally=='PVW'?'#2ee05c':'#9aa0a4'))}
 /* upper deck with a lip on both sides */
 const ds=(u,e=0,f=0)=>[[-37+e,117],[37-e,117],[37.5-e,118.5],[37-e,122.5],[33-e,125.2],[23.4-f,126.8],[23-f,130.5],[21.6-f,131.8],[-21.6+f,131.8],[-23+f,130.5],[-23.4+f,127.6],[-36+e,127],[-38+e,125.4],[-38+e,118.5]].map(([x,y])=>[x,y,-u]);
 const dk1=loft([ds(60.8,9),ds(61.5,5.5),ds(63,3),ds(66,.8),ds(70,0),ds(172,0),ds(178,1.5,0),ds(182,5,.4),ds(184,12,.8)],blk,{crease:26});cam.add(dk1);pt('dock',dk1,{zoom:10,n:[.6,1,.2],at:[0,128*S,-120*S]});
 /* rounded block at the rear end of the lip, with the speaker below it */
 {const b=loft([[159.5,1.5],[161,0],[186,0],[190.5,2.5]].map(([u,e])=>[[14,118],[29.5-e,118],[30.5-e,121],[30-e,128],[27.5-e,130.8-e*.6],[14,131.5-e*.6]].map(([x,y])=>[x,y,-u])),blk,{crease:28});cam.add(b);const c=loft([[182.5,.8],[184,0],[189.5,0],[192,2]].map(([u,e])=>[[14,112],[30-e,112],[32.5-e,114],[32.5-e,121],[29-e,128],[14,129]].map(([x,y])=>[x,y,-u])),blk,{crease:28});cam.add(c);pt('dock',b);pt('dock',c);
  const sp=new T.Group;sp.add(ring(6.5,6.1,.12,k.mat('#26282b')));for(const [x,y] of [[0,0],[3,0],[-3,0],[1.5,2.6],[-1.5,2.6],[1.5,-2.6],[-1.5,-2.6]])put(sp,cyl(.75,.15,'#000'),x,y,0);put(B,sp,24,-165,-116.98);pt('speaker',sp,{zoom:4.5,n:[1,0,.4],az:0,el:0})}
 /* lower deck, with the space the screen folds into */
 const ld=(u,h,wl,wr)=>[[-wr,87.5],[-wr+2.5,86],[wl-2.5,86],[wl,87.5],[wl,h-.6],[wl-.8,h],[-wr+.8,h],[-wr,h-.6]].map(([x,y])=>[x,y,-u]);
 const l=loft([ld(60,94,23,23),ld(74,94,31,31),ld(84,94,33,35),ld(94,101.6,33.5,36),ld(168,101.6,33.5,36),ld(170.5,98,30,32)],blk,{crease:28});cam.add(l);pt('dock',l);
 {const t=plate(od([[-34,-98],[32,-98],[32,-166],[-34,-166]]),.3,bd2,.05);const g=F(cam,0,101.6,0,[1,0,0],[0,0,-1]);const q=rb(64,68,.35,1.5,bd2,.1);put(g,q,-1.2,132,0);for(const [x,y] of [[-29,102],[27,102],[-29,162],[27,162]])scr(g,x,y,.3,1.7,bd2);const s=rb(4,3,.2,.3,dk,0);put(L,s,157.8,100.2,33.5)}
 /* audio box on the grip side */
 const bx=loft([[14,0,0],[36.5,0,0],[39.2,.8,1]].map(([w,e])=>[[167-e,101.5],[107+e,101.5],[107+e,92],[112,87.5],[131+e,87.5],[134+e,86],[141+e,63+e],[143,61+e],[159,61+e],[161-e,63+e],[166-e,86]].map(([u,y])=>[-(w-(y<80&&w>30?(80-y)*.12:0)),y,-u])),blk,{crease:28});cam.add(bx);pt('audiobox',bx,{zoom:8,n:[-1,.2,.3]});
 const X1=39.3,ax=F(cam,-X1,82,-148,[0,0,1],[0,1,0]);
 {const cv=new T.Group,q=[[-15.5,18.5],[17,18.5],[17,15],[9.8,-16.5],[7,-19.5],[-8,-19.5],[-10.8,-16.5],[-15.5,14]];cv.add(plate(od(q),1.5,blk,.5));put(cv,txt('INPUT 1',2.2,{color:emb}),0,3,1.62);put(cv,rb(10.5,13,3,2.5,blk,1),-1,-12.5,1);put(cv,rb(5,4,.5,.4,dk,.05),5.5,17,1.2);cv.rotation.x=0;put(ax,cv,0,0,0);pt('xlr1',cv,{zoom:6});k.extra('open',cv,true);
  const o=new T.Group;o.add(plate(od(q.map(([x,y])=>[x*.96,y*.96])),.25,pn,.05));const c=G(o,0,1,.2);c.add(ring(11.2,10.3,1.3,blk));c.add(ring(10.3,8.3,.5,dk));put(c,cyl(8.3,.3,'#050506'),0,0,.05);c.add(ring(8.3,7.5,1.1,nik));put(c,plate([[-6.8,-4.6],[6.8,-4.6],[5,-6.9],[-5,-6.9]].reverse(),.5,met,.1),0,0,.4);for(const [x,y] of [[-4,.4],[4,.4],[0,4.2]])put(c,cyl(1,.15,'#26282b'),x,y,.35);const tb=G(o,0,-14.5,.500);tb.add(rb(8.5,6,1.1,1.2,met,.3));put(tb,box(4.2,5,1,met),0,3.5,0);put(tb,txt('PUSH',1.7,{color:'#333'}),0,0,1.2);put(o,txt('INPUT 1',2),0,15.2,.4);put(ax,o,0,0,0);pt('xlr1',o,{zoom:5.5});k.extra('open',o)}
 {const g=F(cam,-X1,94.5,-118.5,[0,0,1],[0,1,0]),cv=new T.Group;cv.add(plate(od([[-11.5,6.5],[10,6.5],[11.5,5],[11.5,-3],[8,-6],[-10,-6],[-11.5,-4]]),1.5,blk,.5));put(cv,txt('MIC',2.2,{color:emb}),0,.500,1.62);put(cv,rb(9,1.6,1.2,.700,blk,.2),0,-6.5,.300);g.add(cv);pt('micjack',cv,{zoom:6});k.extra('open',cv,true);const o=new T.Group;o.add(rb(21,11,.25,1.5,pn,0));put(o,ring(4.7,4.3,.200,k.mat('#8b9092')),0,-.300,.2);put(o,ring(3.6,1.75,1.2,nik),0,-.300,.2);put(o,cyl(1.75,.5,'#000'),0,-.300,.2);put(o,txt('MIC',1.9),8,2.5,.4);g.add(o);pt('micjack',o,{zoom:5.5});k.extra('open',o)}
 /* INPUT 1 switches on the edge of the upper deck */
 {const W=F(cam,-38.05,121.8,0,[0,0,1],[0,1,0]),TT=(s,u,y,h=1.7,o)=>put(W,txt(s,h,o),-u,y,.12),LL=q=>line(W,q.map(([u,y])=>[-u,y]),.25,.1),sw=(id,u,n,f)=>{const g=G(W,-u,-1.7,0);g.add(frame(n==2?8.5:10,3.8,.5,.6,1.7,blk));put(g,rb(n==2?7.3:8.8,2.7,.12,1.2,dk,0),0,0,0);const kn=G(g);kn.add(rb(3,2.6,1.2,.4,btn,.2));put(kn,box(.7,2.5,1.5,nik),0,0,0);slide(id,g,kn,n==2?[[-1.6,0],[1.6,0]]:[[-2.5,0],[0,0],[2.5,0]],f,{zoom:4.5,az:-.15,el:.1})};
  sw('insw1',165.5,2,s=>s.in1d?0:1);sw('answ1',149,3,s=>s.in1a??1);
  put(W,rb(8,2.3,.06,.5,k.mat('#dfe3e2'),0),-170.3,3.2,.1);TT('AES/EBU',170.3,3.2,1.3,{color:'#111'});TT('ANALOG',160.4,2.2,1.25);dot(W,-166.3,1.3,.35,.1);dot(W,-164.3,1.3,.35,.1);LL([[164.3,1.3],[164.3,2.2],[163.2,2.2]]);
  TT('MIC',154.2,3.7,1.35);TT('LINE',154.5,1.6,1.35);LL([[152.3,3.8],[149,3.8],[149,1.2]]);LL([[152.6,1.6],[151.4,1.6]]);TT('MIC',143.2,3.7,1.35);TT('+48V',142.9,1.6,1.35);LL([[145.3,1.6],[146.5,1.6]]);for(const u of [151.3,149,146.6])dot(W,-u,1.1,.35,.1);
  put(U,txt('INPUT 1',2),31.5,-165.5,127.15).rotation.z=PI/2;put(U,txt('ANALOG',2),31.5,-148,127.15).rotation.z=PI/2}
 for(const u of [100.5,126]){const g=G(R,-u,123.3,38);g.add(ring(2.6,1.7,.5,nik));g.add(cyl(1.7,.15,'#000'));pt('holes',g,{zoom:5});k.extra('bare',g)}
 /* controls on top */
 const TP=131.85,UB=(id,g,o)=>pt(id,g,o||{zoom:5}),V=v=>208+(v-208)*.9864,W=w=>w*.9864;
 for(const [v,ids] of [[113,[['b8','8','rew'],['b9','9','play'],['b10','10','ff']]],[125.7,[['b11','11','prev'],['b12','12','stop'],['b13','13','next']]]]){const y=-V(v),x0=W(.4);put(U,frame(35.5,11,.5,.9,5,blk),x0,y,TP);ids.forEach(([id,n,ic],i)=>{const g=G(U,x0+(i-1)*11.2,y,TP),e=i-1,q=[];const a=e<0?-5.7:-5.5,b=e>0?5.7:5.5;if(e<0){for(let j=0;j<=8;j++){const t=PI/2+j/8*PI;q.push([-1.3+4.3*Math.cos(t),4.4*Math.sin(t)])}q.push([5.4,-4.4],[5.4,4.4])}else if(e>0){q.push([-5.4,4.4],[-5.4,-4.4]);for(let j=0;j<=8;j++){const t=-PI/2+j/8*PI;q.push([1.3+4.3*Math.cos(t),4.4*Math.sin(t)])}}else q.push([-5.4,-4.4],[5.4,-4.4],[5.4,4.4],[-5.4,4.4]);g.add(plate(od(q),.9,btn,.3));put(g,txt(n,1.6),0,2.1,1.02);icon(g,ic,0,-1.4,1.02,1.9);UB(id,g)})}
 UB('hindex',rnd(U,W(-13),-V(141.5),TP,3.3,''));UB('hmenu',rnd(U,W(13.2),-V(141.5),TP,3.3,''));UB('hcancel',rnd(U,W(13.2),-V(154),TP,3.3,''));for(const [s,w,v] of [['INDEX',-13.2,135.3],['MENU',13.2,135.5],['CANCEL',13,147.8]])put(U,txt(s,1.9),W(w),-V(v),TP+.12);
 {const g=G(U,0,-V(145),TP);g.add(loft([[0,8],[.6,7.5]].map(([z,r])=>Array.from({length:40},(_,i)=>[r*Math.cos(i/20*PI),r*Math.sin(i/20*PI),z])),blk));g.add(ring(4.6,4.2,1.1,dk));const s=G(g);s.add(cyl(4,3,btn,{top:3.7}));put(s,txt('SET',1.9),0,0,3.08);UB('hjoy',g)}
 {const pd=[[-13.5,-157],[-11,-155.8],[8,-155.8],[13,-158.5],[17.3,-164],[17.5,-176],[13.5,-179],[13.2,-187],[10.5,-190],[-11,-190],[-13.8,-187]];const p=plate(od(pd),1.6,blk,.6);put(U,p,0,0,TP-.6);pt('dock',p);const Z=TP+.95;
  {const g=G(U,W(-7.5),-V(168.8),Z);g.add(frame(6.2,19,.7,.8,.9,blk));put(g,rb(4.9,17.6,.2,.5,dk,0),0,0,0);const r=G(g);r.add(rb(4.5,17,1.4,.7,btn,.4));for(const y of [-7.3,7.3])put(r,box(4.5,2.2,2.5,btn),0,y,.1);UB('hzoom',g);put(U,txt('T',1.9),W(-7.3),-V(158),Z+.15);put(U,txt('W',1.9),W(-7.3),-V(180.2),Z+.15)}
  const g=G(U,W(6.7),-V(169.2),Z);g.add(ring(7.5,5.2,1.4,blk));const b=G(g);b.add(cyl(4.5,2.9,red,{top:4}));UB('hrec',g,{zoom:4.8});const v=G(g);v.add(ring(7,5.4,2,btn));const a=G(v);put(a,rb(5,6,2.6,.8,btn,.3),0,8.5,0);for(let i=-2;i<=2;i++)put(a,box(.4,4.8,.3,dk),i*.9,8.7,2.6);UB('hlock',v,{zoom:4.8});S1.push(s=>v.rotation.z=s.hl?-2.1:-1.05);v.rotation.z=-1.05;put(U,txt('REC',1.9),0,-V(161.3),Z+.15);lockIcon(U,W(9.5),-V(178.5),Z+.15);dot(U,W(11.8),-V(177.5),.4,Z+.15);
  UB('magn7',rnd(U,W(-.3),-V(184.8),Z,3.3,7));put(U,txt('MAGN.',1.9),W(-.3),-V(178.8),Z+.15)}}

/* ================= screen, open and turned to the rear ================= */
{/* block with the hinge, turned out from below the microphone */
 const hb=loft([[93.8,1.2],[95,0],[111,0],[113.6,.4]].map(([y,e])=>[[-15.8+e,-41],[-15.8+e,2],[-13,5.5-e],[-6,6.5-e],[25,6.5-e],[29.5-e,4],[30-e,-6],[30-e,-22],[20,-24],[4,-41]].map(([x,z])=>[x,y,z])),blk,{crease:28});cam.add(hb);pt('dock',hb);
 const r=cyl(5,22,blk);put(cam,F(cam,0,0,0,[0,0,1],[0,1,0]),0,0,0);{const g=F(cam,26,104,-28,[0,0,1],[0,1,0]);put(g,r,0,0,-4);pt('dock',r)}
 const b=loft([[21.5,3.5,2],[23.5,1,.6],[25,0,0],[28.4,0,0],[28.7,.4,.4],[29.3,.4,.4],[29.6,0,0],[34.6,0,0],[36,1.5,1.5]].map(([u,e,f])=>{const x0=30+f,x1=152-e,y0=73+f,y1=147.5-f,r=8,p=[[x0,y0],[x0,y1]];for(let i=0;i<=8;i++){const a=PI/2-i/8*PI/2;p.push([x1-r+r*Math.cos(a),y1-r+r*Math.sin(a)])}for(let i=0;i<=8;i++){const a=-i/8*PI/2;p.push([x1-r+r*Math.cos(a),y0+r+r*Math.sin(a)])}return p.map(([x,y])=>[x,y,-u])}),blk,{crease:26});cam.add(b);pt('lcd',b,{zoom:7,n:[0,.1,-1],at:[92*S,110*S,-36*S],az:.1});
 const f=G(E,-90,110.2,36);const gl=rb(101,63.5,.35,2.5,k.mat('#050607',{roughness:.15,metalness:.2}),.1);f.add(gl);pt('lcd',gl);f.add(frame(104,66,.5,1.2,4,bd2));const sc=k.screen(88.6*S,49.8*S,1280,(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XF705_LCD.start()}catch(e){q=window.XF705_LCD.start()}c.save();c.setTransform(w/640,0,0,h/360,0,0);window.XF705_LCD(c,q);c.restore()});put(f,sc,0,1.2,.42);const w=new T.Group;f.add(w);w.add(sc);pt('lcd',w,{zoom:6,n:[0,0,1]});
 for(const y of [28,-28])scr(f,-55.5,y,.1,2,bd2);
 /* MIRROR button on the outside of the panel, seen from the front */
 const g=F(cam,45.5,79.8,-21.4,[1,0,0],[0,1,0]);g.add(frame(12.5,6,.5,.6,2.9,blk));g.add(rb(10,3.8,1.2,1.8,btn,.3));pt('mirror',g,{zoom:5,n:[0,0,1]});put(cam,rb(3,5,.4,1,btn,.1),127,110,-21.8);
 put(cam,rb(33,46,1,8,blk,.4),47,110,-22)}

/* ================= viewfinder ================= */
{const jt=(u0,u1,w,y0,y1,r)=>rr(w,(y1-y0)/2,r,7).map(([x,y])=>{const t=(y+(y1-y0)/2)/(y1-y0);return [x,y+(y0+y1)/2,-(u0+(u1-u0)*t)]});
 const v=loft([jt(335,316,16.5,70,114,4),jt(337,318,19.5,69,115,8),jt(343,323.5,22.5,69.8,116.5,9),jt(350.8,331,25.5,71.5,118.2,10),jt(351,331.2,25,72,117.8,10),jt(351.5,331.7,27.8,71.2,118.8,11),jt(360,346,29.5,73.2,119.2,13),jt(367,363,30,75,119.2,14),jt(369.5,369.5,29,76.5,118.2,14)],blk,{crease:24});cam.add(v);pt('vf',v,{zoom:8,n:[.2,.2,-1]});
 const tp=box(19.5,16,1.6,blk);put(cam,tp,-.500,114.6,-310);pt('vf',tp);
 const CY=97.2,n=loft([[368,1.5],[369.5,.2],[371,0],[380.5,0]].map(([u,q])=>rr(33.4-q,24-q,15).map(([x,y])=>[x,CY+y,-u])),rub,{crease:30,c1:0});cam.add(n);pt('vf',n);
 const f=F(cam,.500,CY,-372,[-1,0,0],[0,1,0]);const pl=rb(47,27.5,.5,9.5,dk,.1);f.add(pl);pt('vf',pl);const le=G(f,-.3,-.3,.4);{const q=[];for(let i=0;i<=10;i++){const a=-.86+i/10*1.72;q.push([13.5*Math.cos(a)+.8,13.5*Math.sin(a)])}for(let i=0;i<=10;i++){const a=PI-.86+i/10*1.72;q.push([13.5*Math.cos(a)-.8,13.5*Math.sin(a)])}le.add(plate(od(q.map(([x,y])=>[x*1.17,y*1.05])),.8,blk,.2));put(le,plate(od(q),.35,k.mat('#1b1c33',{roughness:.03,metalness:.4}),.1),0,0,.6)}pt('vf',le,{zoom:6.5});
 {const t=loft([[372,23.5,13.7],[375,26,16.5],[377,28,19]].map(([u,a,b])=>rr(a,b,10).map(([x,y])=>[x,CY+y,-u])),rub,{c0:0,c1:0});cam.add(t)}
 const es=rb(4.7,7.6,.6,.6,k.mat('#120808',{roughness:.1}),.1);put(f,es,-20.5,0,.4);pt('eyesensor',es,{zoom:5});
 /* dioptric lever, underneath. The underside slopes. */
 const d=F(cam,0,74.5,-358,[1,0,0],[0,.2,1]);d.add(rb(19.5,9.6,.6,2.4,blk,.2));put(d,rb(15.5,5.6,.2,1.2,dk,0),0,0,.550);const kn=G(d,2.5,0,.6);kn.add(rb(6,5.2,1.2,.8,btn,.2));for(let i=0;i<3;i++)put(kn,box(.7,5,1.7,btn),-1.8+i*1.8,0,0);pt('diopter',d,{zoom:5.5,n:[.4,-.75,-.5],el:0});
 /* eye cup. Outline of the rim from the rear photo, its depth from the top photo. */
 const rim=[[-52,107,391.5],[-51,116,388],[-45,126,387],[-37,135,386],[-28,140,386],[-10,145,387.5],[5,147,391],[20,148.5,399],[30,147,408],[38,143,417],[43,137,424],[47,127,429.5],[49.5,115,432],[50,105,432],[48,95,430],[44,87,424],[36,80,414],[20,72.5,398],[5,70,390],[-10,69,386],[-20,71,385],[-30,75,385],[-38,82,386],[-46,93,389]].map(([wg,yg,u])=>{const s=1/(.2564-.000165*u);return [-(5.9+(wg-5.9)*4.95/s),(75.5+yg)*4.95/s-75.5,u]});
 const N=72,ang=rim.map(([x,y])=>Math.atan2(y-CY,x)),cur=new T.CatmullRomCurve3(rim.map(([x,y,u])=>new T.Vector3(x,y,u)),true,'catmullrom',.5).getPoints(720).slice(0,-1).map(p=>[Math.atan2(p.y-CY,p.x),p.x,p.y,p.z]);
 const cup=e=>{const rows=[];for(let j=0;j<=10;j++){const t=j/10,row=[];for(let i=0;i<N;i++){const a=-PI+(i+.5)/N*2*PI;let q=cur[0],m=9;for(const c of cur){let d=Math.abs(c[0]-a);d=Math.min(d,2*PI-d);if(d<m){m=d;q=c}}const c=Math.cos(a),s=Math.sin(a),nn=4,rb0=Math.pow(Math.pow(Math.abs(c/33.2),nn)+Math.pow(Math.abs(s/23.8),nn),-1/nn),bx=rb0*c,by=rb0*s,f=Math.sin(t*PI/2)**1.15,R=Math.hypot(q[1],q[2]-CY),k0=(R-e*(j<10?1:.4))/R;row.push([(bx+(q[1]-bx)*f)*k0,CY+(by+(q[2]-CY-by)*f)*k0,-(379.5+(q[3]-379.5)*t)])}rows.push(row)}return rows};
 const e=loft([...cup(0),...cup(1.3).reverse()],rub,{c0:0,c1:0,crease:50}),bk=loft([[378.5,33.9,24.5],[380.8,33.7,24.3],[380.8,29,20]].map(([u,a,b])=>rr(a,b,15,8).map(([x,y])=>[x,CY+y,-u])),rub,{c0:0,c1:0}),grp=new T.Group;cam.add(grp);grp.add(e,bk);pt('eyecup',grp,{zoom:9,n:[.6,.2,-.6],at:[30*S,100*S,-395*S]});k.extra('bare',grp,true)}
/* ================= rear: buttons beside the battery ================= */
{/* the face leans back a little: from (u 311, y 41) to (u 318.4, y -4) */
 const g=F(cam,28.2,18.5,-314.9,[-1,0,0],[0,1,.165]),Y=y=>(y-18.5)*1.013;
 for(const [id,t,y] of [['menu','MENU',40.2],['func','FUNC',28.3],['cp','CUSTOM PICT.',15.5],['status','STATUS',2.7],['disp','DISP',-10.3]]){const z=y>35?-1.6:y<-6?-.5:0,b=G(g,0,Y(y),z+.05);if(y>35)b.rotation.x=-.5;b.add(frame(12.6,6.2,.7,1,2.9,blk));put(b,rb(10.2,4,1.5,1.9,btn,.45),0,0,0);if(y>35)put(b,txt(t,2),0,4.5,.25);else put(g,txt(t,2.3),0,Y(y)+4.9,z+.25);pt(id,b,{zoom:5,az:.2,...(y>25?{el:-.4,n:[0,0,1]}:{})})}
 scr(g,4.9,Y(8.7),.1,1.9,bd2)}

/* ================= battery and its bay ================= */
{const bay=new T.Group;put(E,bay,0,0,272);put(bay,rb(43.5,76,.4,1,pn,.1),4,-.500,0);put(bay,rb(33,31,.3,1,k.mat('#c9cccc'),0),4,-8.5,.4);put(bay,rb(13.5,13.5,.3,.6,k.mat('#c9cccc'),0),4,16.5,.4);for(const [x,s] of [[-7.5,1],[15.5,-1]]){for(const d of [-2.3,2.3]){put(bay,rb(3.6,7.8,.8,1.6,dk,.1),x+d,-30,.4);for(const e of [-1.7,1.7])put(bay,cyl(.9,1.1,gold),x+d,-30+e,.6)}}put(bay,box(2.6,17,1.2,blk),12.3-1.5,-32.5,.4);put(bay,txt('BATTERY',1.7),1.5,-36,.500);for(const s of [-1,1]){put(bay,box(1,58,2,blk),4+s*17,4,.4);for(const y of [24,-4,-32])put(bay,rb(2.3,11,3,.6,blk,.3),4+s*20.5,y,.4)}put(bay,rb(7,5.5,3,1,btn,.3),4,32,.4);
 pt('battery',bay,{zoom:8,n:[0,0,1]});k.extra('batt',bay);
 const bt=new T.Group;put(E,bt,4.1,.900,272);bt.add(rb(41.5,69.7,45.1,3,blk,.8));const z=45.1;put(bt,rb(29,51,.3,2,k.mat('#101113'),0),-.300,-4.5,z);put(bt,rb(7.8,51,.1,1,k.mat('#e6e8e8'),0),10.5,-4.5,z+.35);{const a=txt('BP-A30',4.2,{color:'#111'});a.rotation.z=PI/2;put(bt,a,8.9,-20,z+.5);const b=txt('Intelligent Li-ion Battery',1.7,{color:'#111'});b.rotation.z=PI/2;put(bt,b,8.8,8,z+.5)}put(bt,ring(4.9,4.5,.1,k.mat('#e6e8e8')),.300,12.8,z+.35);{const a=txt('CHECK',1.9);a.rotation.z=PI/2;put(bt,a,-6.5,12.8,z+.45);const b=txt('0',2.2),c=txt('100%',2.2);b.rotation.z=c.rotation.z=PI/2;put(bt,b,.200,-18,z+.45);put(bt,c,.200,3.4,z+.45)}for(let i=0;i<4;i++)dot(bt,.200,-14.3+i*4,.85,z+.45,'#8b9092');{const g=new T.Mesh(new T.CircleGeometry(2*S,3),flat('#e6e8e8'));g.userData.ink=1;g.rotation.z=-PI/2;put(bt,g,.200,-25,z+.45)}put(bt,rb(16.5,8,1.2,2.5,k.mat('#08090a'),.2),.300,29.8,z-.700);put(bt,rb(15.5,1.2,1.6,.5,blk,.2),.300,33.5,z-.600);pt('battery',bt,{zoom:8});k.extra('batt',bt,true);
 /* release button in its hood, between the two legs of the handle */
 const f=F(cam,-1.8,45.5,-316.5,[-1,0,0],[0,.97,.2]),h=loft([[-9,0],[1.2,0],[2.2,.8]].map(([z,e])=>[[-10.5+e,-8+e],[12.2-e,-8+e],[9.8-e,3],[7.5-e,6.5-e],[-6-e*-1,6.5-e],[-8.3+e,3]].map(([x,y])=>[x,y,z])),blk,{crease:30});f.add(h);pt('batrel',h,{zoom:4.5,n:[-.35,0,1],el:-.45});const g=G(f,.300,-2.5,2.2);g.add(frame(10.4,7.2,.5,.7,1.8,blk));g.add(rb(8.2,4.7,1.5,1.2,btn,.3));pt('batrel',g,{zoom:4});put(f,txt('BATTERY\nRELEASE',1.15,{color:'#5b6064'}),.300,2.9,2.25);
 const d=F(cam,-1.5,61,-324,[-1,0,0],[0,.9,-.42]);put(d,rb(22,20,.5,1,k.mat('#070708'),.1),0,0,-.200)}

/* ================= wall and block with the connectors ================= */
{const o=[[262,24],[262,46.5],[266,49],[318.5,78.7],[321.5,79.7],[325.6,78.7],[342,50],[341,47.5],[336,43],[313,37.5],[300,29],[290,26.5]],ty=u=>at([[262,30],[272,37],[277,42],[296,71.5],[299,74.5],[303,75.2],[345,75.2]],u),rg=(f,e=0)=>o.map(([u,w])=>{const cu=318,cw=58;return [-(w+(cw-w)*e),f(u),-(u+(cu-u)*e)]});
 const b=loft([rg(()=>-63.4,.02),rg(()=>-62),rg(()=>-40),rg(()=>20),rg(u=>ty(u)-2),rg(ty,.05)],blk,{crease:22});cam.add(b);pt('body',b);
 for(const [y,u,w] of [[56,302,30.5],[-5,306,33.5],[-31,306,33.5],[-41,306,33.5]])scr(F(cam,-w,y,-u,[-.5,0,-.86],[0,1,0]),0,0,.100,1.7,bd2);
 /* strap mount: a plate that stands on top */
 const m=new T.Group,sh=k.shape(od([[-16.5,-2],[-15.5,5],[-10.5,18.5],[-8,20.5],[8.5,20.5],[11,19],[16,5],[17,-2]].map(p=>p.map(v=>v*S)))),hl=new T.Path;[[-7.5,11.2],[-8.3,12.2],[-8.3,14.2],[-7.5,15.2],[7,15.2],[7.8,14.2],[7.8,12.2],[7,11.2]].forEach(([a,b],i)=>i?hl.lineTo(a*S,b*S):hl.moveTo(a*S,b*S));hl.closePath();sh.holes.push(hl);m.add(k.ext(sh,4*S,blk,.5*S));for(const x of [-13.2+.5,13]){const g=G(m,x*.97,5,4.4);g.add(ring(2.5,1.7,.35,nik));g.add(cyl(1.7,.1,'#000'))}scr(m,0,4.5,4.4,1.7,bd2);
 const q=F(cam,-44.5,74.8,-317.5,[0,0,1],[0,1,0]);q.add(m);pt('strap',m,{zoom:6,n:[.2,.2,1]})}
/* covers. Along the face: s = distance from its left edge. */
{const A=[342,50],D=[325.6,78.7],len=Math.hypot(D[0]-A[0],D[1]-A[1]),dir=[-(D[1]-A[1])/len,0,-(D[0]-A[0])/len],f=F(cam,-A[1],0,-A[0],dir,[0,1,0]);
 /* a cover: outline in (s, y), bevelled towards the left side */
 const cover=(q,d,left)=>{const c=[0,1].map(a=>q.reduce((t,p)=>t+p[a],0)/q.length),r=(z,e,bv=0)=>od(q).map(([x,y])=>{let X=x+Math.sign(c[0]-x)*Math.min(e,.5),Y=y+Math.sign(c[1]-y)*Math.min(e,.5);if(left&&x<0)X=x+bv;return [X,Y,z]});return loft([r(left?-7:-.300,0,0),r(d-2.5,0,left?1.5:0),r(d-.500,0,left?7.2:0),r(d,.5,left?8.2:0)],blk,{crease:24})};
 const gp=.350,cv=(id,q,d,left,s,sx,sy,o={})=>{const g=new T.Group;g.add(cover(q,d,left));if(s)put(g,txt(s,o.h||2.3,{color:emb,...(o.t||{})}),sx,sy,d+(o.z||0)+.120);for(const [x,y,w,h] of o.tab||[])put(g,rb(w,h,.900,.7,blk,.25),x,y,x<0?d-5.5:d-1.2);f.add(g);pt(id,g,{zoom:6,az:o.az??-.22});k.extra('open',g,true);return g},T1=6.5;
 {const g=cv('xlr2',[[-6,48.6],[-6,69],[-2,75],[1,75.7],[28,75],[32,72],[33,68],[33,48.2]],T1,1,'INPUT 2',21.5,62.5,{h:2.4});put(g,rb(15.5,14,3.6,2.6,blk,1),4.5,63.5,T1-1.2)}
 const cap=(g,s,x,y,h)=>{const b=G(g,x,y,T1-.200);b.add(loft([[0,7.5],[2.8,7.4],[3.9,6.7],[4.3,5.5]].map(([z,r])=>Array.from({length:36},(_,i)=>[r*Math.cos(i/18*PI),r*Math.sin(i/18*PI),z])),blk,{crease:40}));put(b,txt(s,h||2.1,{color:emb}),0,0,4.42)};
 {const g=cv('sdi',[[-6,24.9],[-6,47.7],[17.5,47.2],[17.5,29],[13.5,25.2]],T1,1);cap(g,'SDI',10,38)}
 {const g=cv('timecode',[[18.3,28.5],[18.3,47.2],[33,46.3],[33,28]],T1,0);cap(g,'TIME\nCODE',26,38.2)}
 {const g=cv('phones',[[-6,8.6],[-6,24.1],[15.5,23.8],[15.5,8.8]],T1,1),b=G(g,9.5,16.6,T1+.120),a=[];for(let i=0;i<=12;i++){const q=PI*i/12;a.push([1.8*Math.cos(q),1.9*Math.sin(q)+.5])}line(b,a,.35,0,emb);for(const s of [1,-1])put(b,rb(1,2.2,.06,.3,k.mat(emb),0),s*1.7,-.700,0);put(g,rb(2,11,1,.6,blk,.3),-6.2,17,0)}
 {const g=cv('glock',[[16.3,8.6],[16.3,24],[19,27.5],[33,27.2],[33,8.3]],T1,0);cap(g,'G-LOCK/\nSYNC',26,17.3)}
 {const g=cv('remoteb',[[13.3,-9.5],[13.3,7.9],[33,7.5],[33,-11.2],[15,-11]],T1+.900,0,'REMOTE\nB',24,-1.2,{h:2.3})}
 {const g=cv('hdmi',[[-6,-10.8],[-6,7.9],[12.5,7.7],[12.5,-9.6],[11.5,-10.8]],T1+.500,1);g.add(cover([[-6,-26],[-6,-11.6],[10.5,-11.6],[10.5,-26]],T1,1));const t=txt('HDMI',2.6,{color:emb});t.rotation.z=-PI/2;put(g,t,5.8,-18.5,T1+.120)}
 {const g=cv('lan',[[11.4,-41.7],[11.4,-11.8],[33,-12],[33,-43.6],[13.2,-43.4]],T1,0),t=G(g,21.5,-27.5,T1+.120),sq=(x,y)=>line(t,[[x-1.1,y-.8],[x+1.1,y-.8],[x+1.1,y+.8],[x-1.1,y+.8],[x-1.1,y-.8]],.28,0,emb);sq(0,2.3);sq(-1.7,-1.9);sq(1.7,-1.9);line(t,[[0,1.5],[0,.3]],.28,0,emb);line(t,[[-2.7,.3],[2.7,.3]],.28,0,emb);line(t,[[-1.7,-1.1],[-1.7,.3]],.28,0,emb);line(t,[[1.7,-1.1],[1.7,.3]],.28,0,emb)}
 cv('remotea',[[-6,-41.2],[-6,-26.7],[10.5,-26.7],[10.5,-41]],T1,1,'REMOTE\nA',5.7,-33.6,{h:2.1});
 {const g=cv('dcin',[[-1,-63],[-6,-50],[-6,-42.5],[10.8,-42.2],[12.5,-44.2],[33,-44.4],[33,-60],[31,-63]],T1,0,'DC IN\n24V',17.5,-50.2,{h:2.4}),q=G(g,17.5,-55.5,T1+.120);line(q,[[-3,0],[3,0]],.2,0,emb);for(const x of [-3.3,0,3.3])put(q,ring(1,.75,.04,k.mat(emb)),x,0,0)}
 /* what is behind the covers. Places from the part drawing on p. 17. */
 const o=new T.Group;f.add(o);k.extra('open',o);const wall=plate(od([[-5.5,-44],[-5.5,68],[-1,74.8],[28,74.5],[32.5,71],[32.5,-61.5],[1,-61.5]]),.600,pn,.1);put(o,wall,0,0,-.100);pt('body',wall);line(o,[[-5.5,48],[32.5,48]],.25,.620,'#2c2f32');line(o,[[-5.5,-43.8],[32.5,-43.8]],.25,.620,'#2c2f32');
 const sx=p=>-5+(p-72)*.194,sy=p=>75-(p-65)/4.77,add=(id,x,y,g,lab,dx,dy)=>{put(o,g,x,y,.600);pt(id,g,{zoom:4.8});if(lab)put(o,txt(lab,1.7),x+dx,y+dy,.720)};
 {const c=new T.Group;c.add(ring(11.2,10.3,1.3,blk));c.add(ring(10.3,8.3,.5,dk));put(c,cyl(8.3,.3,'#050506'),0,0,.05);c.add(ring(8.3,7.5,1.1,nik));const r=G(c);r.rotation.z=-PI/2;put(r,plate([[-6.8,-4.6],[6.8,-4.6],[5,-6.9],[-5,-6.9]].reverse(),.5,met,.1),0,0,.4);for(const [x,y] of [[-4,.4],[4,.4],[0,4.2]])put(r,cyl(1,.15,'#26282b'),x,y,.35);const tb=G(c,-14,0,.500);tb.add(rb(6,8.5,1.1,1.2,met,.3));put(tb,box(5,4.2,1,met),3.5,0,0);const t=txt('PUSH',1.7,{color:'#333'});t.rotation.z=PI/2;put(tb,t,0,0,1.2);add('xlr2',14.5,60.2,c,'INPUT 2',9.5,-10.5)}
 const bnc=()=>{const g=new T.Group;g.add(cyl(6,.6,dk));g.add(cyl(5.7,.9,met,{seg:6}));g.add(k.tube(4.75*S,4.75*S,3.7*S,9*S,met));put(g,cyl(3.7,.2,'#0a0a0a'),0,0,1);put(g,k.tube(2*S,2*S,1*S,6.5*S,k.mat('#f0f1ef')),0,0,1);put(g,cyl(.65,7,gold),0,0,1);for(const e of [-1,1]){const p=cyl(1,1.2,met);p.rotation.y=e*PI/2;put(g,p,e*4.5,0,6.6)}return g};
 add('sdi',sx(118),sy(243),bnc(),'SDI',0,-8.5);add('timecode',sx(210),sy(240),bnc(),'TIME CODE',0,-8);add('glock',sx(210),sy(347),bnc(),'G-LOCK/SYNC',0,11.1);
 {const g=new T.Group;g.add(ring(4.3,1.75,1.3,nik));g.add(cyl(1.75,.4,'#000'));add('phones',sx(113),sy(353),g);const b=G(o,sx(139),sy(324),.720),a=[];for(let i=0;i<=12;i++){const q=PI*i/12;a.push([1.2*Math.cos(q),1.3*Math.sin(q)])}line(b,a,.25,0);for(const s of [1,-1])put(b,rb(.8,1.5,.06,.3,k.mat(ink),0),s*1.2,-.700,0)}
 {const g=new T.Group;g.add(ring(5.8,4.3,1.8,met));g.add(cyl(4.3,.4,'#101113'));for(let i=0;i<8;i++){const a=i<7?i/7*2*PI+.45:0,r=i<7?2.8:0;put(g,cyl(.45,1,gold),r*Math.cos(a),r*Math.sin(a),.4)}add('remoteb',sx(185),sy(437),g,'REMOTE\nB',9.5,6.5)}
 {const lm=new T.Group;lm.add(ring(1.2,.8,.3,nik));const c=cyl(.8,.3,k.mat('#2b6a3a'));lm.add(c);put(o,lm,sx(176),sy(500),.600);pt('lanlamp',lm,{zoom:4.5});const t=G(o,sx(210),sy(500),.720),sq=(x,y)=>line(t,[[x-.8,y-.6],[x+.8,y-.6],[x+.8,y+.6],[x-.8,y+.6],[x-.8,y-.6]],.22,0);sq(0,1.7);sq(-1.3,-1.5);sq(1.3,-1.5);line(t,[[0,1.1],[0,.1]],.22,0);line(t,[[-2.2,.1],[2.2,.1]],.22,0);line(t,[[-1.3,-.900],[-1.3,.1]],.22,0);line(t,[[1.3,-.900],[1.3,.1]],.22,0)}
 {const w=14,h=16,g=new T.Group,q=G(g);q.rotation.z=-PI/2;q.add(frame(h,w,1.4,1.2,.6,met));put(q,box(h-2.2,w-2.2,.2,'#050505'),0,0,.1);const W=h,H=w,sh=k.shape([[-W/2+1.1,-H/2+1.1],[W/2-1.1,-H/2+1.1],[W/2-1.1,H/2-1.1],[-W/2+1.1,H/2-1.1]].map(p=>p.map(v=>v*S))),hp=new T.Path;[[-5.5,-4.6],[5.5,-4.6],[5.5,1.4],[3,1.4],[3,3.3],[1.8,3.3],[1.8,4.7],[-1.8,4.7],[-1.8,3.3],[-3,3.3],[-3,1.4],[-5.5,1.4]].forEach((p,i)=>i?hp.lineTo(p[0]*S,p[1]*S):hp.moveTo(p[0]*S,p[1]*S));hp.closePath();sh.holes.push(hp);put(q,k.ext(sh,.7*S,dk,0),0,0,.300);for(let i=0;i<8;i++)put(q,box(.45,2.4,.3,gold),-3.5+i*1,-3,.300);add('lan',sx(191),sy(560),g)}
 {const hd=(w,h,e)=>[[-w/2,h/2-e],[-w/2+e*.7,h/2-e*.75],[-w/2+e*1.3,h/2],[w/2-e*1.3,h/2],[w/2-e*.7,h/2-e*.75],[w/2,h/2-e],[w/2,-h/2],[-w/2,-h/2]].reverse(),g=new T.Group,q=G(g);q.rotation.z=-PI/2;q.add(plate(hd(15.5,6.2,2),1.2,met));put(q,plate(hd(13.9,4.6,1.6),.1,k.mat('#000'),0),0,0,1.2);put(q,box(10.6,1,.6,'#2b2d2f'),0,-.1,1.2);put(o,g,sx(109),sy(495),.600);pt('hdmi',g,{zoom:4.8});const t=txt('HDMI OUT',1.5);t.rotation.z=-PI/2;put(o,t,sx(138),sy(492),.720);const a=new T.Mesh(new T.CircleGeometry(.9*S,3),flat(ink));a.userData.ink=1;put(o,a,sx(85),sy(494),.720)}
 {const g=new T.Group;g.add(ring(2.8,1.25,1.2,nik));g.add(cyl(1.25,.4,'#000'));add('remotea',sx(110),sy(587),g,'REMOTE\nA',-.200,5.8)}
 {const g=new T.Group;put(g,rb(12,9.5,.3,.6,dk,0),-2.2,0,0);g.add(ring(4.1,2.5,1.4,blk));g.add(cyl(2.5,.4,'#000'));g.add(cyl(.9,1.3,nik));add('dcin',sx(159),sy(679),g,'DC IN',-10.5,4)}
 /* tabs on the grip side of the covers */
 const hs=F(cam,-79.3,0,-322.6,[.1,0,1],[0,1,0]);for(const [y,h] of [[61,13],[30,15],[-3,15],[-22,12]])put(hs,rb(3.6,h,1,.8,blk,.3),0,y,0);
 /* exhaust vent and INPUT 2 switches on the sloping wall: from (u 266, w 49) to (u 318.5, w 78.7) */
 const dl=Math.hypot(52.5,29.7),X=[29.7/dl*-1*-1,0,52.5/dl],sw=u=>49+(u-266)*.5657,at2=(u,y)=>F(cam,-sw(u),y,-u,[X[0],0,X[2]],[0,1,0]);
 {const g=new T.Group,q=at2(304.5,-10);q.add(g);g.add(frame(12.5,86,1.3,1.2,4,blk));put(g,rb(10.5,84,.2,3,k.mat('#000'),0),0,0,.05);for(let i=0;i<24;i++)if(i!=19)put(g,box(10,1.5,1.2,blk),0,39.5-i*3.45,.1);else put(g,box(12,2.2,1.4,blk),0,39.5-i*3.45,.1);pt('exhaust',g,{zoom:8});const t=txt('EXHAUST VENT',1.9,{color:gry});t.rotation.z=-PI/2;put(q,t,9,-2,.15)}
 {const P=at2(303,50),TT=(s,x,y,h=1.6,o)=>put(P,txt(s,h,o),x,y,.15),LL=q=>line(P,q,.25,.12);TT('INPUT 2',1,13.6,2);const mk=(id,y,n,fn)=>{const g=G(P,0,y,.05);g.add(frame(n==2?7.5:9,3.8,.5,.6,1.7,blk));put(g,rb(n==2?6.3:7.8,2.7,.12,1.2,dk,0),0,0,0);const kn=G(g);kn.add(rb(3,2.6,1.2,.4,btn,.2));put(kn,box(.7,2.5,1.5,nik),0,0,0);slide(id,g,kn,n==2?[[-1.4,0],[1.4,0]]:[[-2.2,0],[0,0],[2.2,0]],fn,{zoom:4.5,n:[0,0,1]})};
  mk('insw2',3.7,2,s=>s.in2d?0:1);mk('answ2',-4.5,3,s=>s.in2a??1);put(P,rb(7.3,2.2,.06,.5,k.mat('#dfe3e2'),0),-5.7,8.3,.1);TT('AES/EBU',-5.7,8.3,1.4,{color:'#111'});TT('ANALOG',6.2,8.3,1.5);LL([[-1.9,8.3],[-1.1,8.3],[-1.1,6.6]]);LL([[1.9,8.3],[1.1,8.3],[1.1,6.6]]);TT('MIC',-7,1);TT('LINE',-7.3,-1.2,1.5);TT('MIC',7,1);TT('+48V',7.3,-1.2,1.5);TT('ANALOG',8,-4.5,1.4);LL([[-4.9,1],[0,1],[0,-1.3]]);LL([[-4.8,-1.2],[-2.4,-1.2],[-2.4,-1.7]]);LL([[4.9,1],[2.4,1],[2.4,-1.3]])}}
/* USB terminal on the front of the grip */
{const g=F(cam,-65.1,-30.5,-132.3,[0,0,1],[0,1,0]),cv=new T.Group;cv.add(rb(13,19,1.8,1.5,blk,.6));const t=G(cv,0,0,1.92);line(t,[[0,-3.6],[0,3.2]],.35,0,emb);dot(t,0,-3.8,.8,0,emb);line(t,[[0,-1.5],[-1.8,0],[-1.8,1.2]],.3,0,emb);line(t,[[0,-.5],[1.8,1],[1.8,2.2]],.3,0,emb);dot(t,-1.8,1.5,.55,0,emb);put(t,rb(1,1,.05,.1,k.mat(emb),0),1.8,2.4,0);g.add(cv);pt('usb',cv,{zoom:5.5,n:[-.1,0,1]});k.extra('open',cv,true);
 const o=new T.Group;o.add(rb(12,18,.3,1,pn,0));const u=G(o,0,-1.5,.3);put(u,plate(od([[-2.3,-3.8],[1.5,-3.8],[2.3,-2.6],[2.3,2.6],[1.5,3.8],[-2.3,3.8]]),.9,met,.1),0,0,0);put(u,plate(od([[-1.6,-3.1],[1.1,-3.1],[1.7,-2.2],[1.7,2.2],[1.1,3.1],[-1.6,3.1]]),.1,'#000',0),0,0,.900);for(let i=0;i<5;i++)put(u,box(1.3,.4,.2,gold),.400,-1.8+i*.900,1);const s=G(o,0,5.7,.45);line(s,[[-3,0],[2.8,0]],.25,0);dot(s,-3.2,0,.6,0);line(s,[[-1.3,0],[-.2,1.2],[.9,1.2]],.25,0);line(s,[[-.5,0],[.6,-1.2],[1.7,-1.2]],.25,0);g.add(o);pt('usb',o,{zoom:5});k.extra('open',o)}

/* ================= underside and shoulder pad ================= */
{const p=plate(od([[-32,-141],[32,-141],[32,-284],[26,-296],[-24,-296],[-32,-270]].map(([x,y])=>[x,y])),.35,bd2,.1);put(B,p,0,0,63.3);pt('body',p);
 const Z=63.65,th=(id,u,r,o)=>{const g=G(B,0,-u,Z);g.add(plate(od([[0,o[0]],[o[1],2],[o[1],-2],[0,-o[0]],[-o[1],-2],[-o[1],2]]),.3,nik,.1));for(const s of [1,-1])put(g,cyl(o[2],.4,'#26282b'),s*(o[0]-o[2]*1.5),0,.1);g.add(ring(r+1,r,.7,nik));g.add(cyl(r,.55,'#000'));pt(id,g,{zoom:6})};
 /* the long side of both plates lies across the camera */
 for(const [id,u,r,L2,H2,c] of [['tripod14',160.2,3.175,7.8,4.6,1.3],['tripod38',186,4.76,13.2,6.5,2.3]]){const g=G(B,0,-u,Z);g.add(plate(od([[L2,0],[L2-2,2.5],[2,H2],[-2,H2],[-L2+2,2.5],[-L2,0],[-L2+2,-2.5],[-2,-H2],[2,-H2],[L2-2,-2.5]]),.3,nik,.1));for(const s of [1,-1])put(g,cyl(c,.4,'#26282b'),s*(L2-c*1.5),0,.1);g.add(ring(r+1,r,.7,nik));g.add(cyl(r,.8,'#000'));pt(id,g,{zoom:6})}
 const ta=new T.Group;B.add(ta);for(const [x,u] of [[13.8,161],[-13.8,161],[13.8,210.7],[-13.8,210.7]]){put(ta,ring(1.7,1.2,.2,nik),x,-u,Z);put(ta,cyl(1.2,.12,'#000'),x,-u,Z)}pt('ta100',ta,{zoom:8,n:[0,0,1],at:[0,-186*S,Z*S]});
 for(const [u,w,h] of [[146.3,6.2,5.2],[172,5,5],[210.3,6.2,5.2]])put(B,rb(h,w,.15,2.4,dk,0),0,-u,Z);put(B,rb(24,4.7,.15,1,dk,0),0,-200.2,Z);
 const sk=new T.Group;B.add(sk);for(const x of [9.9,-16.5+0])put(sk,rb(10.5,5.5,.3,.6,'#000',0),x,-283.3,Z);put(sk,ring(2.4,1.6,.3,nik),0,-262,Z);put(sk,cyl(1.6,.15,'#000'),0,-262,Z);pt('padholes',sk,{zoom:6,n:[0,0,1],at:[0,-272*S,Z*S]});k.extra('bare',sk);
 /* the shoulder pad: two open side frames and a round bar at the rear */
 const pad=new T.Group;cam.add(pad);const o=[[236,-59.5],[243,-61.5],[300,-64.4],[330,-66],[337.5,-62.5],[343,-55],[344.3,-49],[342.5,-43.5],[336,-37.2],[331,-35.8],[318,-37],[293,-41.2],[284,-49.5],[272,-54],[250,-58]],hh=[[290,-59],[288.5,-56.5],[289.5,-53.5],[297,-47.5],[302,-45.6],[331,-42.3],[334.5,-43.5],[338.8,-49.5],[338.3,-52],[333.5,-59],[330.5,-60.6]];
 for(const [x0,d] of [[15.5,5.5],[-26.5,5.5]]){const sh=k.shape(od(o).map(p=>p.map(v=>v*S))),h=new T.Path;hh.forEach(([a,b],n)=>n?h.lineTo(a*S,b*S):h.moveTo(a*S,b*S));h.closePath();sh.holes.push(h);const e=k.ext(sh,(d-1.6)*S,blk,.8*S),g=F(pad,x0+.8,0,0,[0,0,-1],[0,1,0]);g.add(e)}
 const bar=loft([[21.4,.8],[20.5,0],[-26,0],[-27,.8]].map(([x,e])=>[[330,-65.8+e],[337,-62.6+e],[342.5-e,-55],[343.8-e,-51.5],[340,-50.8],[336.5,-55],[331.5,-60.8],[298,-60],[296,-64]].map(([u,y])=>[x,y,-u])),blk,{crease:34});pad.add(bar);const fl=loft([[236,-60.5,-59.8],[245,-65,-61],[300,-65,-61]].map(([u,a,b])=>[[-26,a],[21,a],[21,b],[-26,b]].map(([x,y])=>[x,y,-u])),blk);pad.add(fl);{const g=G(pad,0,-65.1,-262),r=F(g,0,0,0,[1,0,0],[0,0,1]);r.add(ring(6.7,3,.3,blk));r.add(cyl(3,.2,'#000'))}
 pt('shoulder',pad,{zoom:9,n:[.4,.1,-1],at:[0,-50*S,-320*S]});k.extra('bare',pad,true)}
/* ================= microphone holder ================= */
{const m=new T.Group,C=[-64,171.5];cam.add(m);const tb=G(m,C[0],C[1],-127);tb.add(k.tube(18.7*S,18.7*S,14.7*S,30*S,blk));for(let i=0;i<4;i++){const a=PI/4+i*PI/2;for(let j=0;j<4;j++){const b=new T.Mesh(new T.SphereGeometry(3*S,12,8),rub);b.scale.z=1.3;put(tb,b,13*Math.cos(a),13*Math.sin(a),4.5+j*7)}}for(const s of [1,-1])put(tb,box(1.5,.35,30.2,dk),s*18,-.5,15);{const e=cyl(1.9,30,btn);put(tb,e,-19,-.5,0)}
 const bx=(x0,x1,y0,y1,u0,u1,r=1,mt=blk)=>put(m,rb(x1-x0,y1-y0,u1-u0,r,mt,.5),(x0+x1)/2,(y0+y1)/2,-u1);
 bx(-79,-46.5,153,163,97,127,2);{const s=plate(od([[-46.5,154],[-46.5,186],[-41.5,183.5],[-38.5,176],[-38.5,164],[-44,156]]),14,blk,.8);put(m,s,0,0,-121)}
 const sg=new T.Group,sc=cyl(4.5,7.2,met);sc.rotation.x=-PI/2;sg.add(sc);for(let i=0;i<28;i++){const a=i/14*PI;put(sg,box(.45,6.4,.45,nik),4.55*Math.cos(a),3.6,4.55*Math.sin(a))}const sh=cyl(2.3,9,nik);sh.rotation.x=-PI/2;put(sg,sh,0,-8.5,0);put(m,sg,-43.2,186.2,-115);
 bx(-73.5,-54.5,143,153.5,101,124,1.5);bx(-66,-58,134,146,104,122,1);bx(-78,-49,136,143,97,128,1.5);
 for(const z of [-94.5,-131.5]){const p=[];for(const [x,y] of [[-18,4],[-15.5,7],[14,7],[17.5,4],[14,.6],[4.5,-.8],[4.5,-3.6],[14,-5.5],[18,-9],[14.5,-13],[-14.5,-13],[-18,-9],[-14,-5.5],[-4.5,-3.6],[-4.5,-.8],[-14,.6]])p.push([-64+x,153+y,z]);tube(m,p,1.35,rub,1)}
 /* arm and its foot on the side of the upper deck */
 const arm=plate(od([[-62,133.5],[-62,137.5],[-50,137.5],[-43,135],[-37,130.5],[-31.5,129.5],[-27,129.5],[-26,122],[-38.5,121],[-41,124.5],[-44,129.5],[-50,133]]),21,blk,.8);put(m,arm,0,0,-121.5);bx(-43,-38.3,117,130,92,132,2);for(const u of [100.5,126]){const g=F(m,-43,123.3,-u,[0,0,1],[0,1,0]),s=scr(g,0,0,0,3.6,nik);s.children[0].scale.z=2.2}{const g=F(m,-33,130.2,-111,[-1,0,0],[0,0,1]);g.add(frame(10,12,.5,1.2,3,blk));put(g,rb(7,9,.2,2,dk,0),0,0,0)}
 pt('micholder',m,{zoom:8,n:[-.5,.3,1],at:[-64*S,160*S,-100*S]});pt('micscrew',sg,{zoom:5.5,n:[0,.3,1]});k.extra('bare',m,true);
 const cl=new T.Group;tube(cl,[[-57,136,-128],[-57,130,-128],[-60,126,-128],[-65,126.5,-128],[-69,129,-128],[-73.5,127,-128]],.8,nik);tube(cl,[[-57,133.5,-128],[-63,132.5,-128],[-68,133.2,-128],[-73.5,131.2,-128]],.8,nik);for(const z of [-126.5,-129.5])tube(cl,[[-57,136,z],[-57,130,z],[-60,126,z],[-65,126.5,z],[-69,129,z],[-73.5,127,z]],.8,nik);cam.add(cl);pt('micclamp',cl,{zoom:5.5,n:[-.2,0,1]});k.extra('bare',cl,true)}
/* ================= grip belt ================= */
{const b0=G(cam,-9,-10,-72);b0.scale.set(1,1.1,1.1);const b=new T.Group,le=k.mat('#121315',{roughness:.45}),web=k.mat('#0c0d0e',{roughness:.95});
 const w=u=>86+15*Math.sqrt(Math.max(0,1-((u-112)/64)**2)),top=[[161,-14],[153,-2],[145,5],[136,9],[127,10.5],[112,9],[98,5],[84,-2],[73,-10],[65,-20],[62.5,-28]],bot=[[161,-20],[154,-28],[146,-34],[136,-40],[126,-44.5],[112,-49],[98,-51.5],[84,-52.5],[74,-52],[66,-47],[62.5,-36]];
 const row=(d,e)=>top.map(([u,y],i)=>{const v=bot[i];return [[u,y-e],[v[0],v[1]+e]]}),mk=[];top.forEach(([u,y],i)=>{const [U1,v]=bot[i],W=w((u+U1)/2),bulge=1.5;mk.push([[u,y,W-1],[u,y+1,W],[u,y,W+1.5],[u,y-3,W+2.2],[(u+U1)/2,(y*.65+v*.35),W+2.6+bulge],[(u+U1)/2,(y*.35+v*.65),W+2.6+bulge],[U1,v+3,W+2.2],[U1,v,W+1.5],[U1,v-1,W],[U1,v,W-1]].map(([q,yy,ww])=>[-ww,yy,-q]))});
 b.add(loft(mk,le,{crease:40}));
 const strap=(q,h)=>{const r=q.map(([u,y,ww])=>[[u,y+h/2,ww],[u,y+h/2,ww+1.3],[u,y-h/2,ww+1.3],[u,y-h/2,ww]].map(([a,c,d])=>[-d,c,-a]));b.add(loft(r,web,{crease:40}))};
 strap([[168,-9,95.5],[160,-11.5,99],[150,-14,103],[135,-17.5,106.3],[118,-21.5,107.3],[100,-26,106.5],[84,-30.5,103],[72,-34,97.5],[64,-36.5,90],[58,-38,82]],15);
 const bk=F(b,-108.5,-24,-106,[0,.25,1],[-.05,1,-.25]);bk.add(frame(20,23,2.6,2.6,3,blk));put(bk,rb(2.6,20,2.6,1,blk,.3),0,0,0);const bp=rb(14,16,1.2,1,web,.2);put(bk,bp,0,0,.6);
 b0.add(b);pt('belt',b,{zoom:10,n:[-1,.1,.1],at:[-104*S,-20*S,-112*S]});k.extra('bare',b,true);}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
};
