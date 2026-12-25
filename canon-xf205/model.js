/* Canon XF205 and XF200: 3D model. All sizes are in mm. Shape and places were measured in the straight-on part drawings of the instruction manual (p. 14-21), set to scale with the outer sizes on p. 235-243 (160 x 201 x 353 mm). Surfaces, depths between the views and colors follow product photos of both models.
   The drawing of the top (p. 18) shows a narrower lens hood than the one of the front (p. 16). The front view fits the width of 160 mm, so the model follows that one.
   Scale: 1 unit = 36 mm (S = 0.028 units per mm). u = distance behind the front of the lens hood, y = height above the lens axis, w = distance from the lens axis toward the grip.
   Front is +z, up is +y, the side with the buttons is at +x, so a point (u, y, w) sits at x = -w, z = -u. */
window.XF205_BUILD=(k,model)=>{const LO=model=='xf200';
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
const cam=G(k.scene,0,-40,177),P3=(u,y,w)=>[-w,y,-u];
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
/* ================= lens barrel, p. 14 ================= */
{const bar=lathe(cam,[[52,31],[53,40],[60,40],[60.4,39.6],[74.6,39.6],[75,40],[79.6,40],[80,39.4],[93,39.4],[93.4,38.8],[97,38.8],[97.4,40],[102,40],[102.6,39],[104.4,39]],bd2);pt('lens',bar,{zoom:9,n:[.5,.3,1],at:[28*S,28*S,-56*S]});
 const fr=G(cam),zr=G(cam),ir=G(cam);
 fr.add(ribs(61.2,73.4,40,41.8,44,.82,0,rg));lathe(fr,[[60.6,39.4],[60.6,41.4],[61.4,41.9],[61.4,39.4]],rg);lathe(fr,[[73.2,39.4],[73.2,41.9],[74.2,41.4],[74.2,39.4]],rg);for(const u of [65.6,69])lathe(fr,[[u-.35,41.9],[u,41.2],[u+.35,41.9]],dk);
 zr.add(ribs(81.2,91.4,39.6,41.4,40,.8,0,rg));lathe(zr,[[80,39],[80,41.2],[80.8,41.4],[80.8,39]],rg);lathe(zr,[[91.8,39],[91.8,41.4],[92.8,41.2],[92.8,39]],rg);
 ir.add(ribs(97.6,101.4,39.8,41.2,120,.6,0,rg));
 const O=(id,g,u)=>pt(id,g,{zoom:7,n:[1,.25,.35],at:[42*S,0,-u*S]});O('fring',fr,67);O('zring',zr,86.5);O('iring',ir,99.5);
 k.screens.push(s=>{zr.rotation.z=-(s.zp||0)*66*PI/180;ir.rotation.z=(s.ir||0)*.06});
 arc(cam,'HD VIDEO LENS 20×',56.6,40.1,18,2.3);
 lathe(cam,[[52,31],[53,29.4],[56,29],[56,26],[60,24.5],[60,21]],k.mat('#0b0c0e',{roughness:.45}));for(const r of [28.2,27])lathe(cam,[[56,r],[55.6,r-.3],[56,r-.6]],dk);
 const cap=(r,c,h,u,op)=>{const Rr=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Rr*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Rr)));q.rotateX(PI/2);q.translate(0,0,(h-Rr)*S);const m=k.mesh(q,gls(c,op));m.castShadow=false;const g=G(cam,0,0,-u);g.add(m);return g};
 put(cam,cyl(25,.3,'#020304'),0,0,-61);for(const [r,c,h,u,o] of [[9,'#8a6a3a',1.8,60.4,.5],[15,'#1f5a55',2.6,60.2,.32],[21.5,'#2c4a7c',5.4,59.8,.34]])pt('lens',cap(r,c,h,u,o),{zoom:7,n:[0,0,1]});
 /* instant autofocus sensor, below the front glass, p. 16 */
 {const g=G(cam,-.5,-24.4,-56),m=new T.Group;m.add(rb(14.6,7.6,3.4,1.8,blk,.4));put(m,rb(12,5,.3,1.2,k.mat('#1a0f16',{roughness:.12,metalness:.4}),.05),0,0,3.4);g.add(m);pt('afsensor',m,{zoom:6,n:[0,0,1]})}}
/* ================= lens hood with barrier, p. 14 and 16 ================= */
{const N=9,ci=r=>rr(r,r,r-.01,N),mix=(p,q,t)=>p.map(([x,y],i)=>[x+(q[i][0]-x)*t,y+(q[i][1]-y)*t]);
 /* the front edge is cut back at the sides: at the top and bottom it stands 13 mm further forward */
 const lip=(p,h,u0,u1)=>p.map(([x,y])=>{const t=Math.min(1,Math.max(0,(h-Math.abs(y))/9.5));return [x,y,-(u0+(u1-u0)*Math.sin(t*PI/2)**.8)]}),z=(p,u)=>p.map(([x,y])=>[x,y,-u]);
 const A=rr(57.5,49.3,17,N),A1=rr(56.4,48.2,16,N),C=ci(44.6),D=rr(46,42.6,30,N);
 const out=[lip(A1,48.2,0,13.2),lip(A,49.3,.8,14),z(rr(57.3,49.2,17,N),20.6),z(rr(56.8,48.8,17,N),21),z(mix(rr(56.8,48.8,17,N),D,.42),34),z(D,49),z(ci(42.4),50.4),z(ci(41.6),54)],inn=[z(ci(39),54),z(rr(40,37,18,N),50),z(rr(50,42.5,11,N),30),z(rr(54.6,46.4,14.5,N),15.5),lip(A1.map(([x,y])=>[x*.982,y*.978]),47.2,.4,13.6)];
 const h=new T.Group;h.add(loft([...out,...inn,out[0]],blk,{c0:0,c1:0,crease:26}));
 for(let i=0;i<15;i++){const t=i/15,a=53-12*t,b=45-7*t,r=13.5+4*t,o=rr(a,b,r,N),q=rr(a-.8,b-.6,r-.4,N),u=17+i*2.1;h.add(loft([z(o,u),z(q,u),z(q,u+.6),z(o,u+.6)],dk,{c0:0,c1:0}))}
 /* foot under the hood */
 put(h,rb(24,2.2,11,.8,blk,.4),0,-49.6,-28);
 /* wall inside, with the opening for the picture and the dark curved edge below it */
 {const w=od([[-47,29.5],[-44,30.5],[44,30.5],[47,29.5],[47,-27.5],[31,-28],[31,-31],[0,-39],[-31,-31],[-31,-28],[-47,-27.5]]),sh=new T.Shape(rr(46,40.5,13,N).map(([x,y])=>new T.Vector2(x*S,y*S)));sh.holes.push(new T.Path(w.map(([x,y])=>new T.Vector2(x*S*.86,y*S*.96))));const m=k.mesh(new T.ShapeGeometry(sh),blk);m.material=m.material.clone();m.material.side=T.DoubleSide;put(h,m,0,0,-45)}
 cam.add(h);pt('hood',h,{zoom:11,n:[.5,.25,1],at:[40*S,10*S,-10*S]});k.extra('bare',h,true);
 /* barrier: two plates that lie against the top and bottom, or close in front of the lens */
 {const bw=G(cam),op=G(bw),cl=G(bw),bm=k.mat('#121316',{roughness:.5}),lf=h=>plate([[-30,0],[30,0],[30,h-3],[27,h],[-27,h],[-30,h-3]],1.4,bm,.3);
  {const a=F(op,0,31.5,-43.6,[1,0,0],[0,.36,.93]);a.add(put(G(a),lf(19),0,0,0));const b=F(op,0,-31,-43.6,[-1,0,0],[0,-.36,.93]);b.add(put(G(b),lf(22),0,0,0))}
  put(cl,plate(od([[-29.6,-19.8],[-29.6,17],[-25.6,20.4],[0,21.2],[25.6,20.4],[29.6,17],[29.6,-19.8]]),1.6,bm,.4),0,0,-43.4);for(const s of [1,-1])put(cl,plate(od([[s*29.6,-16],[s*26.4,-19.8],[s*26.8,-23],[s*29.6,-23]]),1.4,blk,.2),0,0,-43.2);
  pt('barrier',op,{zoom:9,n:[0,0,1],at:[0,0,-40*S]});pt('barrier',cl,{zoom:9,n:[0,0,1],at:[0,0,-40*S]});k.extra('bare',bw,true);k.extra('shutter',op,true);k.extra('shutter',cl);
  /* switch on the button side */
  const v=F(cam,50.6,.2,-39.6,[-.52,0,-1],[0,1,0]),m=G(v),kn=(y,x)=>{const g=G(m,0,y,0);g.add(rb(11.4,7.4,1.7,2.2,btn,.35));for(const q of [-1.6,0,1.6])put(g,box(8.4,.35,.25,dk),0,q,1.7);k.extra('shutter',g,x);return g};m.add(frame(13.6,16.6,.7,.7,3,blk));put(m,rb(12.4,15.4,.2,2.3,dk,0),0,0,0);kn(-3.6,true);kn(3.6);
  put(v,txt('CLOSED',2.3),0,10.8,.3);put(v,txt('OPEN',2.3),0,-10.8,.3);pt('barsw',m,{zoom:6});k.extra('bare',v,true)}
 /* lock screw on the grip side */
 {const g=F(cam,-42,0,-48.6,[0,0,1],[0,1,0]),m=new T.Group;m.add(cyl(10.5,1,blk,{top:9.6}));const n=G(m,0,0,1);n.add(cyl(3.9,6.4,k.mat('#2a2c30'),{top:3.7}));for(let i=0;i<20;i++){const a=i/10*PI;put(n,box(.45,.4,5.8,blk),3.95*Math.cos(a),3.95*Math.sin(a),3.2)}put(n,cyl(2.6,.2,nik),0,0,6.4);g.add(m);pt('hoodscrew',m,{zoom:5.5});k.extra('bare',g,true)}}
/* ================= body, p. 14-19 ================= */
const yT=u=>at([[142,41],[160,43],[188,46.5],[210,50],[225,52],[241,50.4],[262,50]],u);
{pt('body',lathe(cam,[[103.6,37],[104,40.6],[105,41.2],[142.6,41.2],[143,37]],blk));
 const lo=u=>[[36.4,-30],[36.2,-31],[33.4,-49],[32,-49.8],[-34,-49.8],[-39,-46],[-41,-38],[-41,-10],[-30,-20],[30,-20]].map(([x,y])=>[x,y,-u]);
 const f=loft([[[24,-33],[22,-46],[14,-49.6],[-22,-49.6],[-34,-46],[-36,-36],[-34,-26],[-24,-28],[0,-30],[18,-30]].map(([x,y])=>[x,y,-112.6]),[[34.4,-31],[34.2,-32],[31.8,-48.6],[30.4,-49.8],[-34,-49.8],[-39,-46],[-41,-38],[-41,-10],[-30,-20],[28,-22]].map(([x,y])=>[x,y,-121]),lo(127),lo(143)],blk,{crease:24});cam.add(f);pt('body',f);
 const sc=u=>{const t=yT(u);return [[31,-30],[31,28.8],[21,37.2],[18,Math.max(38,t-1)],[13,t],[-20,t+.4],[-34,t-1.5],[-39,t-6],[-41,t-12],[-41,-38],[-39,-46],[-34,-49.8],[32,-49.8],[33.4,-49],[36.2,-31],[36.4,-30]].map(([x,y])=>[x,y,-u])};
 const m=loft([124,142,160,188,210,225,238,241.5].map(sc),blk,{crease:26});cam.add(m);pt('body',m,{zoom:12,n:[1,.35,.35],at:[31*S,0,-190*S]});
 /* soft shoulder toward the grip */
 const e=loft([[142,30,38],[160,34,41],[190,36,44],[222,36,48],[232,34,47]].map(([u,w,y])=>[[-w,-30],[-w-7,-20],[-w-7.6,y-22],[-w-4,y-10],[-w,y-4]].map(([x,q])=>[x,q,-u])),blk,{crease:40});cam.add(e);pt('body',e);
 /* edge around the space for the screen */
 line(L,[[143.4,-29.6],[143.4,28.4],[240,28.4]],.35,31.06,'#050607')}
const L2=(u,y,x=31.05)=>F(cam,x,y,-u,[0,0,-1],[0,1,0]),bd=(u,y)=>F(cam,36.15+.155*(y+31),y,-u,[0,0,-1],[.155,1,0]),st=(u,t=.42)=>F(cam,31-10*t+.06,28.8+8.4*t+.07,-u,[0,0,-1],[-10,8.4,0]),oc=(u,y,r=41.25)=>{const a=Math.asin(Math.max(-.999,Math.min(.999,y/r)));return F(cam,r*Math.cos(a),r*Math.sin(a),-u,[0,0,-1],[-Math.sin(a),Math.cos(a),0])};
const lt=(p,s,h=2.2,o={},x=0,y=0,z=.14)=>{const t=txt(s,h,o);put(p,t,x,y,z);return t},hl=(s,u,y,h=2.2,o)=>lt(oc(u,y),s,h,o),bl=(s,u,y,h=2.2,o)=>lt(bd(u,y),s,h,o),fl=(s,u,y,h=2.2,o)=>lt(L2(u,y),s,h,o);
const tri=(p,x,y,z,r,a,c=ink)=>{const t=new T.Mesh(new T.CircleGeometry(r*S,3),flat(c));t.userData.ink=1;t.rotation.z=a;put(p,t,x,y,z);return t};
/* oval slide switch: frame, dark slot and knob with grooves */
const sws=(g,w,h,kw,o={})=>{const m=G(g);m.add(frame(w,h,.7,.6,h/2-.1,blk));put(m,rb(w-1.2,h-1.2,.2,h/2-.7,dk,0),0,0,0);const n=G(m);n.add(rb(kw,h-1.6,o.t||1.5,h/2-.9,btn,.3));for(const x of [-1.2,0,1.2])put(n,box(.35,h-2.4,.25,o.c||dk),x,0,o.t||1.5);return [m,n]};
/* ---- round part behind the rings ---- */
{hl('OPTICAL',116,34.2,2.9);hl('IMAGE',116,31.4,1.7);hl('STABILIZER',116,29.4,1.7);
 {const g=oc(132.4,34.6);lt(g,'20×',3.4,{color:'#c8302a'});put(g,frame(10.6,5,.12,.4,1.1,k.mat('#c8302a')),0,0,.1)}
 {const g=oc(116.2,16.6),m=G(g);m.add(frame(13.6,6.6,.8,.7,2,blk));put(m,rb(9,4.4,1.7,1.2,btn,.35),-.4,0,0);for(const x of [-1.8,1])put(m,ring(.6,.3,.1,k.mat('#6b7073')),x,0,1.7);put(m,rb(9.4,1.5,.7,.6,blk,.2),0,-5,0);pt('pushaf',m,{zoom:5});hl('PUSH AF',116.2,22.6)}
 const sq=(id,y,f)=>{const g=oc(116.6,y),m=G(g);m.add(frame(15,8,.8,.8,2,blk));put(m,rb(13.4,6.4,.2,1.4,dk,0),0,0,0);const n=G(m);n.add(rb(11,5.6,1.5,1.1,btn,.35));for(const x of [-1.4,0,1.4])put(n,box(.4,5,.3,dk),x,0,1.5);slide(id,m,n,[[-1.1,0],[1.1,0]],f,{zoom:5})};
 sq('focussw',.2,s=>+(s.sw?.focus!='M'));hl('FOCUS',116.4,8.8);hl('M',113.2,5.9);hl('A',119,5.9);sq('irissw',-17.4,s=>+(s.sw?.iris!='M'));hl('IRIS (ND)',116.2,-8.8);hl('M',113.2,-11.6);hl('A',119,-11.6);for(const y of [5.7,-11.9])for(const u of [115,117])dot(oc(u,y),0,0,.4,.14)}
/* START/STOP button low at the front, p. 16 */
{const g=F(cam,29.4,-41,-117,[.72,0,-.7],[0,1,0]),m=new T.Group;m.add(ring(6.6,4.8,1.2,blk));m.add(cyl(4.4,3,red,{top:4}));put(g,m,0,0,.4);pt('frec',m,{zoom:5.5});lt(bd(125,-34.6),'START\nSTOP',2)}
/* ---- hinge of the screen ---- */
{const h=loft([[-29.4,2],[-27,.4],[0,0],[27,.4],[29,2]].map(([y,e])=>[[30,126.6],[39-e,127],[42-e,131],[42.4-e,142.6],[30,142.6]].map(([x,u])=>[x,y,-u])),blk,{crease:26});cam.add(h);pt('oled',h)}
/* ---- strip above the panels: access lamps, POWER SAVE, POWER ---- */
{for(const [s,u] of [['A',164.8],['B',180.4]]){const m=new T.MeshBasicMaterial({color:'#8b8f8c',toneMapped:false}),g=st(u),c=new T.Group,l=rb(3.2,1.7,.4,.7,dk,.1);l.material=m;l.userData.ink=1;c.add(l);c.add(frame(4.2,2.6,.3,.35,1.2,blk));g.add(c);pt('cflamp'+s,c,{zoom:4.5});const q=st(u-5.4);lt(q,'CF',2.1,{},-1.6);put(q,rb(2.6,2.7,.06,.3,k.mat('#dfe3e2'),0),1.5,0,.06);lt(q,s,2,{color:'#111'},1.5,0,.18);S1.push(z=>{const v=z.cfl?.['AB'.indexOf(s)];m.color.set(v=='red'?'#ff3a2a':v=='green'?'#33d060':'#8b8f8c')})}
 {const g=st(201),m=G(g);m.add(frame(9.6,4.2,.6,.6,2,blk));m.add(rb(7.4,2.5,1.1,1.2,btn,.3));pt('psave',m,{zoom:5});lt(st(192.6),'POWER\nSAVE',1.7)}
 {const t=st(212.4);put(t,rb(9.4,2.8,.1,1,k.mat('#dfe3e2'),0),0,0,.05);lt(t,'POWER',1.9,{color:'#111315'},0,0,.2);const g=st(228.6),q=G(g);q.add(frame(24.6,5.6,.7,.7,2.7,blk));put(q,rb(23,4.2,.2,2,dk,0),0,0,0);const n=G(q);n.add(rb(20,4,1.3,1.9,btn,.35));for(const x of [-4.6,4.6])put(n,box(.4,3.6,.3,dk),x,0,1.3);put(n,rb(4.4,2,1.9,.9,k.mat('#13a78c',{roughness:.5}),.2),0,0,.2);slide('power',q,n,[[-1.7,0],[0,0],[1.7,0]],s=>s.pw===false?1:s.md=='media'?2:0,{zoom:5});for(const [s,x] of [['CAMERA',-7.6],['OFF',.4],['MEDIA',8]])lt(g,s,2,{},x,4.6);for(const x of [-2.4,.4,3])dot(g,x-.2,3.2,.38,.14)}
 {const m=new T.MeshBasicMaterial({color:'#5b6064',toneMapped:false}),g=F(cam,28.6,32,-247.6,[-.3,0,-1],[-.6,1,0]),c=new T.Group,l=rb(4,2,.5,.9,dk,.1);l.material=m;l.userData.ink=1;c.add(l);c.add(frame(5,3,.3,.4,1.4,blk));g.add(c);pt('pwrlamp',c,{zoom:5});S1.push(s=>m.color.set(s.pw===false||s.pl=='Off'?'#5b6064':s.ps?'#ff9a2a':'#33d060'))}}
/* ---- INFRARED switch, between the hinge and the card covers ---- */
{const g=L2(148.4,.2),m=G(g);m.add(frame(5.6,17.4,.6,.6,1.4,blk));put(m,rb(4.4,16.2,.2,.9,dk,0),0,0,0);const n=G(m);n.add(rb(3.9,6.6,1.4,.7,btn,.25));for(const y of [-1.4,0,1.4])put(n,box(3.4,.35,.25,dk),0,y,1.4);slide('irsw',m,n,[[0,4.4],[0,-4.4]],s=>s.sw?.ir=='ON'?1:0,{zoom:5,az:.4});fl('INFRARED',150.2,11,1.9);fl('OFF',154,5.6,1.7);fl('ON',154,-5.4,1.7);dot(L2(152.7,3.4),0,0,.35,.1);dot(L2(152.7,-3),0,0,.35,.1)}
/* ---- CF card slots with their covers ---- */
{const shut=G(cam),op=G(cam);k.extra('cards',shut,true);k.extra('cards',op);
 for(const [s,u] of [['A',164.5],['B',179.4]]){
  {const g=F(shut,31,0,-u,[0,0,-1],[0,1,0]),c=new T.Group;g.add(c);c.add(plate(od([[-7.3,-34.8],[-7.3,28.6],[7.3,28.6],[7.3,-34.8]]),1.2,blk,.4));put(c,frame(6.2,16,.3,.3,1.6,bd2),0,-17.6,1.2);if(s=='A'){const a=[];for(let i=0;i<=8;i++)a.push([-6+1.7*Math.sin(i/8*PI)-.4,-7+i*1.6,1.25]);tube(c,a,.3,dk)}lt(c,'CF',2.1,{},-1.4,23,1.32);put(c,rb(2.7,2.8,.06,.3,k.mat('#dfe3e2'),0),1.9,23,1.24);lt(c,s,2,{color:'#111'},1.9,23,1.36);pt('cfcov'+s,c,{zoom:6.5});
   const w=G(g,0,13.6,1.2),n=G(w,0,1.4,.1);w.add(frame(7.4,14.6,.5,.5,1.4,blk));put(w,rb(6.4,13.6,.15,1,dk,0),0,0,0);n.add(rb(5.9,6.4,1.4,1.4,btn,.3));put(n,box(5.4,.35,.3,dk),0,1.7,1.4);tri(n,0,-.8,1.5,1.2,-PI/2);n.position.y=-1.4*S;pt('cfsw'+s,w,{zoom:5})}
  {const g=F(op,31.1,0,-u,[0,0,-1],[0,1,0]);put(g,rb(14.4,58,.2,.6,pn,0),0,0,0);const sl=G(g,2.4,-2.6,.2);sl.add(rb(5.5,43.4,.8,.8,k.mat('#25272a'),.15));put(sl,box(3.4,41,.2,'#000'),0,0,.75);const cd=rb(2.4,39,3,.4,k.mat('#26364e'),.1);put(sl,cd,0,0,.4);pt('slot'+s,sl,{zoom:6});
   const e=G(g,2.4,22.4,.2);e.add(rb(5,5.2,2.4,.9,btn,.3));pt('cfej'+s,e,{zoom:4.8});put(g,frame(3.2,8.6,.15,.25,1,blk),-3.4,10,.2);{const c=G(g,-3.6,-1.2,.2);line(c,[[-1.6,-2.2],[-1.6,2.2],[1.6,2.2],[1.6,-2.2],[-1.6,-2.2]],.2,.05);const t=txt('CF',1.9);t.rotation.z=-PI/2;put(c,t,0,.2,.1)}
   const d=G(g,0,-29.8,1.6);d.rotation.x=1.95;d.add(plate(od([[-7.2,0],[-7.2,58],[7.2,58],[7.2,0]]),1.3,blk,.4));put(d,rb(10,46,.4,1,bd2,.1),0,29,-.4);pt('cfcov'+s,d,{zoom:7})}}}
/* ---- operation panel 2, p. 20 ---- */
{const Z=.05;for(const [y,ids] of [[19.6,[['b5','5','rew'],['b6','6','play'],['b7','7','ff']]],[6.4,[['b8','8','prev'],['b9','9','stop'],['b10','10','next']]]]){put(L2(222,y),frame(33,8.8,.6,.7,4.3,blk),0,0,0);ids.forEach(([id,n,ic],i)=>{const e=i-1,g=L2(222+e*10.1,y),q=[],r=3.7;if(e){for(let j=0;j<=8;j++){const t=PI/2+j/8*PI;q.push([-1.5+r*Math.cos(t),r*Math.sin(t)])}q.push([4.8,-r],[4.8,r]);if(e>0)q.forEach(p=>p[0]*=-1)}else q.push([-4.8,-r],[4.8,-r],[4.8,r],[-4.8,r]);g.add(plate(od(q),1.4,btn,.3));lt(g,n,1.9,{},0,1.5,1.52);icon(g,ic,0,-1.4,1.52,1.7);pt(id,g,{zoom:5})})}
 const B2=(id,u,y,n)=>{const g=L2(u,y);pt(id,rnd(g,0,0,Z,3.7,n,{c:'#aab0b2'}),{zoom:5});return g};
 B2('slotsel',210.4,-8.8,'');B2('dispb',234,-8.8,'');{const g=B2('index',222.1,-8.8,''),q=G(g,0,0,1.75);line(q,[[-1.6,-1],[-1.6,1],[1.6,1],[1.6,-1],[-1.6,-1]],.22,0);line(q,[[-.8,.1],[.8,.1]],.22,.02);tri(q,-.5,-.5,.02,.5,PI)}
 fl('SLOT\nSELECT',210.4,-1.4,1.9);fl('INDEX',222.1,-2.6,1.9);fl('DISP.',234,-2.6,1.9);
 put(L2(216.2,-22.4),frame(21,9.4,.5,.5,4.6,blk),0,0,0);B2('b11',210.4,-22.4,11);B2('b12',222.1,-22.4,12);B2('b13',234,-22.4,13);fl('HEADPHONE',216.4,-16.2,1.9);fl('+',205.8,-17.2,3);fl('−',226.8,-17.2,3);fl('WFM',234,-16.2,1.9)}
/* ---- lower band: PEAKING to white balance ---- */
{for(const [n,t,u] of [[1,'PEAKING',137.2],[2,'ZEBRA',149.4]]){const g=bd(u,-37.6),m=G(g);pt('b'+n,rnd(m,0,0,.05,3.3,n,{c:'#aab0b2'}),{zoom:5});for(const r of [5.2,6]){const a=[];for(let i=0;i<=8;i++){const q=-PI/2-.5+i/8;a.push([r*Math.cos(q),r*Math.sin(q),.1])}if(n==1)tube(g,a,.2,btn)}bl(t,u,-31.9,2)}
 for(const [id,s,u,f] of [['fullauto','FULL AUTO',164,s=>s.sw?.full=='ON'?0:1],['shuttersw','SHUTTER',181,s=>s.sw?.shut=='ON'?0:1]]){const g=bd(u,-41.8),[m,n]=sws(g,10,4.8,7);slide(id,m,n,[[-1.2,0],[1.2,0]],f,{zoom:5});bl(s,u,-37.4,2.1);bl('ON',u-3.4,-46.2,1.8);bl('OFF',u+3.6,-46.2,1.8);for(const x of [-.9,.8])dot(bd(u+x,-46),0,0,.32,.14);if(id=='fullauto')for(const s of [1,-1]){const a=[];for(let i=0;i<=8;i++){const q=-.5+i/8;a.push([s*(1.4+5.4*Math.cos(q)),5.4*Math.sin(q),.1])}tube(g,a,.25,btn)}}
 {const g=bd(214,-37.6);g.add(frame(40.4,11.2,.4,.4,2.4,blk));put(g,box(.3,10,.3,'#050607'),-7.4,0,0)}
 const lev=(id,u,f)=>{const g=bd(u,-37.6),m=G(g);m.add(frame(3.8,7,.4,.4,1.7,blk));put(m,rb(3,6.2,.1,1.3,dk,0),0,0,0);const n=G(m);n.add(cyl(.8,3,met));put(n,k.mesh(new T.SphereGeometry(1.25*S,16,12),met),0,0,3.3);slide(id,m,n,[[0,1.8],[0,0],[0,-1.8]],f,{zoom:4.8})};
 lev('gain',198.6,s=>({L:0,M:1,H:2})[s.sw?.gain]??0);for(const [t,y] of [['L',-35.4],['M',-37.6],['H',-39.8]])bl(t,202,y,1.9);bl('GAIN',199.6,-45.4,2.1);
 lev('wbsw',210.4,s=>({B:0,A:1,PRESET:2})[s.sw?.wb]??2);for(const [t,y,d] of [['B',-35.4,0],['A',-37.6,0],['PRESET',-40,2.6]])bl(t,213.8+d,y,1.9);bl('WHITE BAL.',213.4,-45.4,2.1);line(bd(217.6,-36.4),[[-2,1.2],[-2,-1.2]],.3,.12);line(bd(217.6,-36.4),[[-2,0],[2.2,0]],.3,.12);
 pt('wbset',rnd(bd(225.2,-37.6),0,0,.05,3.6,''),{zoom:5});{const g=bd(236.4,-38);line(g,[[-2.4,-1],[2.4,-1]],.3,.15);line(g,[[-2.4,-1],[-2.4,.6],[-.4,-1]],.25,.15);line(g,[[2.4,-1],[2.4,.6],[.4,-1]],.25,.15);put(g,rb(1.7,1.2,.05,.3,k.mat('#dfe3e2'),0),0,.9,.1)}}
/* ---- rear corner with MENU, joystick, CANCEL and POWERED IS, p. 17 ---- */
{const pd=(y,d,e=0)=>[[16,240],[36.4-e,240],[36-e,244-d],[30-e*.6,250.4-d],[16,255-d]].map(([x,u])=>[x,y,-u]);const m=loft([pd(-29.6,1.6),pd(-26,.5),pd(-12,0),pd(8,0),pd(22,.6,1),pd(30,2,2.4),pd(37,4,8),pd(41,6,14)],blk,{crease:28});cam.add(m);pt('body',m);
 const b=loft([[240,0],[246,.6],[248.6,3]].map(([u,e])=>[[14,-30+e*.2],[34-e,-30],[34.4-e,-36],[33-e,-46],[31-e,-49.4],[14,-49.4]].map(([x,y])=>[x,y,-(u-(y<-40?3:0))])),blk,{crease:28});cam.add(b);pt('body',b);
 const n=[14,0,0],P=(w,y,d=0)=>{const x=-w,X=[-14,0,-4.6];return F(cam,x+.1,y,-(255-d-(x-16)*4.6/14)-.12,X,[0,1,0])};
 pt('menu',rnd(P(-23.4,20.6,.5),0,0,0,3.4,''),{zoom:5,az:.1});lt(P(-23.4,26.8,.9),'MENU',2.1);
 {const g=P(-25.4,6),m=new T.Group;m.add(cyl(6.4,1,btn,{top:6}));m.add(ring(3.9,3.4,1.5,dk));const s=G(m);s.add(cyl(3.1,2.9,btn,{top:2.8}));put(s,ring(1.8,1.5,.1,k.mat('#6b7073')),0,0,2.9);for(let i=0;i<4;i++)tri(m,5*Math.cos(i*PI/2),5*Math.sin(i*PI/2),1.08,.7,i*PI/2);g.add(m);pt('joystick',m,{zoom:5,az:.1})}
 {const g=P(-23,-10),m=G(g);m.add(frame(10,6,.6,.7,2.9,blk));m.add(rb(7.6,3.7,1.4,1.8,btn,.35));pt('cancel',m,{zoom:5,az:.1});lt(P(-22.4,-4.8),'CANCEL',2)}
 pt('b3',rnd(P(-23.2,-22.6,.5),0,0,0,3.4,3,{c:'#aab0b2'}),{zoom:5,az:.1});lt(P(-23.2,-16.4,.2),'POWERED\nIS',1.8)}
/* ---- battery compartment and SD card slot ---- */
{const Q=F(cam,0,0,-241.6,[-1,0,0],[0,1,0]);const o=G(Q);k.extra('nobatt',o);
 /* open compartment */
 {const c=new T.Group;o.add(c);c.add(plate(od([[-14.6,-30],[-14.6,45.6],[23.6,45.6],[23.6,-30]]),.5,pn,.1));put(c,rb(32,43,.5,1.2,bd2,.1),4.4,10,.5);for(const x of [2.4,6.8])put(c,rb(1.7,5,.8,.4,gold,.1),x,-14.4,.4);put(c,rb(4,8,.5,.6,dk,.1),4.6,37,.4);for(const x of [-11.4,20.4])put(c,rb(3.4,6.8,1,1.4,btn,.2),x,-17,.4);lt(c,'BATTERY',2.8,{},4.8,-20.4,.6);lt(c,'+',3,{},-7,-17,.6);lt(c,'−',3,{},16.4,-17,.6);line(c,[[-10.6,-23.4],[19.6,-23.4]],.25,.6);tri(c,4.8,-26,.6,1.1,-PI/2);pt('battbay',c,{zoom:7,az:.1})}
 for(const x of [-14.4,23.4])for(const y of [34,8,-4,-24])put(Q,rb(1.6,6,4,.4,blk,.2),x,y,.3);
 /* battery in place */
 {const b=new T.Group;put(Q,b,4.6,10.6,.6);k.extra('nobatt',b,true);b.add(rb(38.2,70.5,43,2.6,k.mat('#17181b'),.8));put(b,rb(26,40,.15,1,k.mat('#0c0d0f'),0),0,-10,43);lt(b,'BP-955',4,{},0,-2,43.3);lt(b,'7.4 V',2.6,{},0,-9,43.3);const s=F(b,-19.15,0,30,[0,0,1],[0,1,0]);s.rotation.set(0,-PI/2,0);lt(s,'BP-955',3,{},-1,-16);lt(s,'CHECK',1.8,{},5,20);put(s,ring(2.6,2.2,.08,k.mat('#dfe3e2')),5,24,.05);for(let i=0;i<4;i++)dot(s,-6,6+i*5,.7,.1,'#8b9092');pt('battery',b,{zoom:8})}
 /* ledge with the SD card slot */
 const l=loft([[241,0],[256.6,0],[258,1.2]].map(([u,e])=>[[15.4,-30.6-e*.4],[-24.4,-30.6-e*.4],[-24.4,-49.4+e],[15.4,-49.4+e]].map(([x,y])=>[x,y,-u])),blk);cam.add(l);pt('body',l);
 const R0=F(cam,-4.8,-38.6,-258.05,[-1,0,0],[0,1,0]);
 {const c=new T.Group;R0.add(c);c.add(plate(od([[-18.4,-7],[-18.4,7],[18.4,7],[18.4,-7],[9.4,-7],[8,-6],[-8,-6],[-9.4,-7]]),1.6,blk,.4));put(c,frame(25,3.4,.2,.25,.8,dk),0,-2.6,1.6);lt(c,'SD CARD',2.3,{},0,2,1.72);pt('sdcover',c,{zoom:6,az:.1});k.extra('sd',c,true)}
 {const o2=G(R0);k.extra('sd',o2);o2.add(plate(od([[-18.4,-7],[-18.4,7],[18.4,7],[18.4,-7]]),.2,pn,0));const s=G(o2,0,-2.6,.2);s.add(rb(25,4.8,.5,.8,k.mat('#25272a'),.1));put(s,box(23,2.4,.3,'#000'),0,0,.35);pt('sdslot',s,{zoom:5,az:.1});{const i=G(o2,0,3.2,.25);line(i,[[-1.4,-1.2],[-1.4,1.2],[.7,1.2],[1.3,.6],[1.3,-1.2],[-1.4,-1.2]],.2,0);line(i,[[2.2,-1],[2.2,1]],.22,0)}const d=G(o2,0,6.6,.4);d.rotation.x=-1.35;d.add(plate(od([[-18.4,0],[-18.4,-13.8],[-9.4,-13.8],[-8,-12.8],[8,-12.8],[9.4,-13.8],[18.4,-13.8],[18.4,0]]),1.6,blk,.4));pt('sdcover',d,{zoom:6})}
 {const m=new T.MeshBasicMaterial({color:'#5b6064',toneMapped:false}),g=F(cam,18.2,-40,-249.4,[-1,0,0],[0,1,0]),c=new T.Group,q=rb(5,2,2.2,.7,dk,.2);q.material=m;q.userData.ink=1;c.add(q);g.add(c);pt('sdlamp',c,{zoom:4.8,az:.1});S1.push(s=>m.color.set(s.sdl?'#ff3a2a':'#5b6064'))}}
/* ---- rear block with the terminals ---- */
{const pg=(y,e=0)=>[[24,240],[34,229],[42,228.6],[48,233.6],[59,244.4],[60.6,247],[61,254],[55,262.4],[52,263.6],[24,263.6]].map(([w,u])=>[-(24+(w-24)*(1-e)),y,-(240+(u-240)*(1-e*.35))]);
 const m=loft([pg(-49.6,.22),pg(-48,.13),pg(-43,.05),pg(-37),pg(-10),pg(20),pg(46),pg(49),pg(50.6,.05)],blk,{crease:28});cam.add(m);pt('body',m);
 /* four large screws and a seam on the grip side */
 for(const [u,y] of [[238,44],[237,16],[236.5,-40]])scr(F(cam,-(48+(u-233.6)*1.02)-.05,y,-u,[.7,0,.71],[0,1,0]),0,0,0,.9,dk);
 /* battery release lever on top */
 {const g=F(cam,-32,50.7,-250,[-1,0,0],[0,0,1]),m=G(g);m.add(plate(od([[-4,-9.4],[-4,8.4],[2,11.6],[4,11.6],[4,-9.4]]),.3,dk,0));const n=G(m);n.add(plate(od([[-3.8,-9.2],[-3.8,3],[1.6,6],[3.8,6],[3.8,-9.2]]),2,btn,.4));for(const y of [-7,-5.2])put(n,box(6,.45,.3,dk),0,y,2);pt('batrel',m,{zoom:5,n:[0,1,0],az:0});const t=txt('BATTERY\nRELEASE',1.8);put(F(cam,-33,yT(234)+1,-236,[-1,0,0],[0,0,1]),t,0,0,0);line(g,[[-6.6,-2],[-6.6,3.6],[-5.4,1.8]],.3,.2)}
 /* row of BNC terminals on the slanted corner, XF205 only */
 
 if(!LO){for(const [y0,y1,caps] of [[11,48.6,[['G-LOCK\nSYNC',37.6,'genlock'],['TIME\nCODE',19.6,'timecode']]],[-25.6,10.6,[['MON.',2,'mon'],['3G/HD\nSDI',-16,'sdi']]]]){const c=loft([y0,y0+.8,y1-.8,y1].map((y,i)=>[[58,246.6],[62.4,246.8],[63,255.6],[57.2,263.4],[54,266],[50.4,266],[50.4,262]].map(([w,u])=>[-(w-(i%3?0:.5)),y,-u])),blk,{crease:26}),g=new T.Group;cam.add(g);g.add(c);line(F(g,-62.9,0,-251.4,[0,0,1],[0,1,0]),[[0,y0+1],[0,y1-1]],.35,.05,'#050607');k.extra('open',g,true);for(const [s,y,id] of caps){const q=G(F(g,-60.6,y,-260,[-.75,0,.66],[0,1,0])),h=new T.Group;h.add(cyl(6.6,3.4,blk,{top:6.2}));h.add(ring(6.4,5.2,3.6,bd2));lt(h,s,1.7,{color:'#7b8083'},0,0,3.55);q.add(h);pt(id,h,{zoom:5});}}
  const o=G(cam);k.extra('open',o);const wl=F(o,-60.4,0,-256.2,[-.72,0,.69],[0,1,0]);wl.add(plate(od([[-7.4,-25],[-7.4,48],[7.6,48],[7.6,-25]]),1,pn,.1));
  const bnc=()=>{const g=new T.Group;g.add(cyl(6,.6,dk));g.add(cyl(5.7,.9,met,{seg:6}));g.add(k.tube(4.75*S,4.75*S,3.7*S,9*S,met));put(g,cyl(3.7,.2,'#0a0a0a'),0,0,1);put(g,k.tube(2*S,2*S,1*S,6.5*S,k.mat('#f0f1ef')),0,0,1);put(g,cyl(.65,7,gold),0,0,1);for(const e of [-1,1]){const p=cyl(1,1.2,met);p.rotation.y=e*PI/2;put(g,p,e*4.5,0,6.6)}return g};
  for(const [id,y] of [['genlock',37.6],['timecode',19.6],['mon',2],['sdi',-16]]){const g=bnc();put(wl,g,0,y,1);pt(id,g,{zoom:5})}
  for(const [y0,d] of [[48.6,1],[-25.6,-1]]){const g=F(o,-60,y0,-255,[-.72*d,0,.69*d],[0,d,.0001]);const q=plate(od([[-7,1],[-7,33],[7,33],[7,1]]),2.4,blk,.5);put(g,q,0,0,.8);for(const y of [9,26])put(g,ring(5,3.6,2,dk),0,y,3)}
  for(const [s,y] of [['GENLOCK/\nSYNC OUT',37.6],['TIME\nCODE',19.6],['MON.',2],['3G/\nHD-SDI',-16]]){const g=F(cam,-53.6,y,-239.2,[.7,0,.71],[0,1,0]);lt(g,s,1.9,{},0,0,.2)}}
 /* rear column: headphones, AV OUT, HDMI OUT, DC IN, LAN */
 const Q=F(cam,0,0,-263.7,[-1,0,0],[0,1,0]),cv=(id,q,s,o={})=>{const g=new T.Group;g.add(plate(od(q),2.6,blk,.7));for(const [t,x,y,h,r] of s){const m=lt(g,t,h||2.3,{color:'#7b8083'},x,y,2.72);if(r)m.rotation.z=r}put(Q,g,0,0,0);if(o.tab)put(g,rb(2.4,o.tab[1],1.4,.8,blk,.3),42.4,o.tab[0],.3);pt(id,g,{zoom:6,az:.12});k.extra('open',g,true);return g};
 {const g=cv('phones',[[26,30.4],[26,44.6],[27.4,45.6],[40,44.4],[41.6,42.6],[41.6,30.4]],[],{tab:[35,7]}),b=G(g,33.6,37.4,2.72),a=[];for(let i=0;i<=12;i++){const q=PI*i/12;a.push([1.7*Math.cos(q),2*Math.sin(q)+.6])}line(b,a,.35,0,'#7b8083');for(const s of [1,-1])put(b,rb(.9,2.1,.06,.3,k.mat('#7b8083'),0),s*1.6,-.7,-.04)}
 cv('hdmi',[[26,-6],[26,30],[41.6,30],[41.6,-6]],[['AV OUT',33.4,21.8,2.2],['HDMI',33.2,7.6,3,PI/2]],{tab:[12,12]});
 {const g=cv('dcin',[[26,-16.6],[26,-6.4],[41.6,-6.4],[41.6,-20.6],[33,-20.6],[31,-19.6],[30.4,-16.6]],[['DC IN\n8.4V',33.4,-10,2]]);line(g,[[30.6,-14],[36.6,-14]],.2,2.72,'#7b8083');for(const x of [30.4,33.6,36.8])put(g,ring(.9,.65,.05,k.mat('#7b8083')),x,-14,2.66)}
 {const g=cv('lan',[[26,-17],[30,-17],[30.6,-20],[33,-21],[41.6,-21],[43.4,-25],[44.4,-46],[42,-47.6],[27,-47.6],[26,-46]],[]);put(g,rb(6,12,1.2,1.4,blk,.4),43,-32.6,1);const i=G(g,33.4,-31.4,2.68);for(const [x,y] of [[0,1.8],[-2.4,-1.6],[2.4,-1.6]])line(i,[[x-.9,y-.6],[x+.9,y-.6],[x+.9,y+.6],[x-.9,y+.6],[x-.9,y-.6]],.22,.03,'#7b8083');line(i,[[0,1.2],[0,0]],.22,.03,'#7b8083');line(i,[[-2.4,-1],[-2.4,0],[2.4,0],[2.4,-1]],.22,.03,'#7b8083')}
 {const o=G(Q);k.extra('open',o);o.add(plate(od([[25.6,-47],[25.6,45],[36.6,45],[36.6,36.6],[41,36.4],[41,-23],[43.4,-27],[43.4,-45],[36.6,-45],[36,-47]]),.4,pn,.05));put(o,rb(6.4,6,2.4,.8,blk,.3),31.4,44.4,.2);
  const add=(id,x,y,g)=>{put(o,g,x,y,.4);pt(id,g,{zoom:4.8,az:.12})},T0=(s,x,y,h=1.9)=>lt(o,s,h,{},x,y,.52);
  {const g=new T.Group;g.add(ring(4,1.75,1.3,nik));g.add(cyl(1.75,.4,'#000'));add('phones',34,30.8,g);const b=G(o,28.8,34.6,.5),a=[];for(let i=0;i<=12;i++){const q=PI*i/12;a.push([1.2*Math.cos(q),1.5*Math.sin(q)])}line(b,a,.25,0);for(const s of [1,-1])put(b,rb(.7,1.5,.06,.3,k.mat(ink),0),s*1.2,-.7,0)}
  {const g=new T.Group;g.add(ring(3,1.75,1.2,nik));g.add(cyl(1.75,.4,'#000'));add('av',33.4,18.4,g);T0('AV OUT',31.4,23)}
  {const hd=(w,h,e)=>[[-w/2,h/2-e],[-w/2+e*.7,h/2-e*.75],[-w/2+e*1.3,h/2],[w/2-e*1.3,h/2],[w/2-e*.7,h/2-e*.75],[w/2,h/2-e],[w/2,-h/2],[-w/2,-h/2]].reverse(),g=new T.Group,q=G(g);q.rotation.z=PI/2;q.add(plate(hd(15,6,2),1.2,met));put(q,plate(hd(13.6,4.6,1.6),.1,k.mat('#000'),0),0,0,1.2);put(q,box(10.4,1,.6,'#2b2d2f'),0,-.1,1.2);add('hdmi',34.4,1.6,g);const t=T0('HDMI OUT',29.6,1.6);t.rotation.z=-PI/2;tri(o,39,1.8,.52,.8,PI)}
  {const g=new T.Group;g.add(rb(6.8,9.4,.8,.5,k.mat('#1a1b1e'),.1));put(g,ring(2.5,1.7,.6,dk),0,.4,.8);put(g,cyl(1.7,.3,'#000'),0,.4,.6);put(g,cyl(.7,.9,nik),0,.4,.8);add('dcin',34.6,-16.2,g);T0('DC IN',29.2,-9.6)}
  {const g=new T.Group;g.add(ring(1.4,1,.4,blk));g.add(cyl(1,.5,'#5b6064'));add('lanlamp',28.6,-25,g);T0('LAN',33.2,-25)}
  {const g=new T.Group;g.add(rb(13,15.4,1.2,.4,met,.1));put(g,rb(8,11,.2,.2,'#000',0),1,0,1.2);put(g,rb(3,6,.2,.2,'#000',0),-4,0,1.2);for(let i=0;i<8;i++)put(g,box(2.6,.45,.12,gold),3.4,-3.7+i*1.05,1.4);add('lan',34.8,-35.6,g)}}}
/* ================= grip, p. 15-18 ================= */
{const rows=[[73.6,66,76,17,-20],[76,62.6,80,20,-26],[80,60.6,82.4,21,-30.6],[90,55.6,84,23.4,-35],[103,50.4,85,26.4,-39],[118,45.4,85.6,29,-42],[130,42.8,86,32.4,-42.8],[137,42,86.4,35.6,-42.8],[145,41,87,36.4,-42.6],[160,41,88,37.4,-41.4],[176,41,89,38,-39],[189,41.6,90,38.6,-35],[196,46,90,38.4,-30],[198.6,52,88,37.4,-26]];
 const s=([u,wi,wo,t,b])=>{const h=t-b;return [[-wi,b+2],[-wi-5,b],[-(wo-13),b+h*.12],[-(wo-4),b+h*.27],[-wo,b+h*.42],[-wo,t-h*.24],[-(wo-2),t-h*.12],[-(wo-7),t-1.4],[-(wo-11),t],[-wi-7,t],[-wi-2,t-1.4],[-wi,t-5]].map(([x,y])=>[x,y,-u])},rs=rows.map(s);const g=loft(fine(rs,2),blk,{crease:36});cam.add(g);pt('grip',g,{zoom:10,n:[-1,.3,.1],at:[-86*S,0,-140*S]});
 /* wall between the grip and the body */
 const j=loft([[128,0],[150,0],[189,0],[193,3]].map(([u,e])=>[[-32,30-e],[-46,30-e],[-46,-36+e],[-32,-40+e]].map(([x,y])=>[x,y,-u])),blk);cam.add(j);pt('grip',j);
 const top=u=>at(rows.map(q=>[q[0],q[3]]),u),so=u=>at(rows.map(q=>[q[0],q[2]]),u);
 /* speaker on the side of the grip that faces the lens */
 {const g=F(cam,-52.6,8,-97.6,[.93,0,.0-.37],[0,1,0]),m=new T.Group,H=k.mat('#000'),q=[[0,1]];g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(.35,0,-.94),new T.Vector3(0,1,0),new T.Vector3(.94,0,.35)));m.add(cyl(11,.3,bd2));for(const [r,n,d] of [[2.4,6,.45],[4.4,10,.55],[6.4,14,.75],[8.6,12,1]])for(let i=0;i<n;i++){const a=i/n*2*PI;q.push([r,d,a])}for(const [r,d,a=0] of q)put(m,cyl(d,.1,H),r*Math.cos(a),r*Math.sin(a),.3);put(g,m,0,0,.4);pt('speaker',m,{zoom:6,n:[-.6,.55,.54],az:0})}
 /* back: START/STOP and UNLOCK */
 {const b=F(cam,-66,6.6,-198.9,[-1,0,0],[0,1,0]),m=new T.Group;m.add(ring(8.2,6,1,blk));m.add(cyl(5.7,3,red,{top:5.2}));b.add(m);pt('grec',m,{zoom:5.5,az:.45});lt(b,'START/\nSTOP',2.1,{},0,13);
  const c=F(cam,-56,-15,-198.7,[-1,0,0],[0,1,0]),q=new T.Group;q.add(frame(7.4,11.6,.6,.7,3.6,blk));put(q,rb(6,10.2,.2,2.9,dk,0),0,0,0);const n=G(q,0,-1.4,0);n.add(rb(5.4,7,1.6,2.6,btn,.35));put(n,box(4.8,.35,.3,dk),0,0,1.6);c.add(q);pt('unlock',q,{zoom:5,az:.45});lt(c,'UNLOCK',2.1,{},0,8.4)}
 /* top: zoom rocker and MAGN. */
 const tp=(u,w,d=0)=>F(cam,-w,top(u)+d,-u,[-1,0,0],[0,.05,1]);
 {const X=G(cam,-70,0,0),RR=F(X,0,0,0,[0,0,1],[0,1,0]),h=plate(od([[-143,35],[-143,37.4],[-180,39.8],[-180,37]]),13,blk,.6);put(RR,h,0,0,-6.5);pt('gripzoom',h,{zoom:6});
  const q=[[-145,36],[-145.6,41.4],[-147,42.8],[-150,43],[-156,41],[-161,40.4],[-167,41.4],[-172,44],[-175,44.6],[-177,43.4],[-178,39]],r=plate(od(q),10.6,btn,1);put(RR,r,0,0,-5.3);pt('gripzoom',r,{zoom:6,n:[-.4,1,.1]});for(const [u,y] of [[148.6,43],[174.2,44.5]])for(let i=-1;i<=1;i++)put(RR,box(.45,.35,9.6,dk),-(u+i*1.3),y-Math.abs(i)*.14,0);
  for(const [s,u,y,a] of [['T',153.6,41.9,.3],['W',168.4,42.2,-.42]]){const t=lt(F(cam,-70,y+.12,-u,[0,-a,1],[1,0,0]),s,2.8);}
  const b=tp(187,68.4,.3);pt('b4',rnd(b,0,0,0,3.2,4,{c:'#aab0b2',rot:0}),{zoom:5,n:[0,0,1]});lt(F(cam,-79.4,top(187)+.2,-186,[0,0,1],[1,0,0]),'MAGN.',2)}
 /* REMOTE terminal */
 {const g=F(cam,-so(185)-.1,20.6,-185,[0,0,1],[0,1,0]),c=new T.Group;c.add(cyl(4.8,1.6,blk,{top:4.4}));put(c,rb(7,3.4,1.4,1.6,blk,.4),-4.4,1.6,0);g.add(c);pt('remote',c,{zoom:5});k.extra('open',c,true);const o=new T.Group;o.add(ring(4.4,2.7,.5,blk));o.add(ring(2.7,1.25,1.1,nik));o.add(cyl(1.25,.3,'#000'));put(o,cyl(4.6,1.4,blk),-10,3,0);put(o,rb(7,3,1.2,1.4,blk,.3),-6,2.4,0);g.add(o);pt('remote',o,{zoom:5});k.extra('open',o);lt(g,'REMOTE',2,{},11,-.4)}
 /* anchors for the belt */
 for(const [u,y,w,r] of [[190,-3,91,.2],[81,-8,83,0]]){const a=F(cam,-w,y,-u,[0,0,1],[0,1,0]);a.rotation.z+=r;put(a,frame(4.4,18,2.4,1.4,1.3,blk),0,0,0);pt('belt',a,{zoom:9})}
 /* air intake on the body, behind and below the grip */
 {const g=G(cam);for(let i=0;i<10;i++)put(F(g,-39.9,-42.2,-(139.6+i*4.8),[0,0,1],[-.35,1,0]),rb(2.7,8.6,.5,.8,'#000',.1),0,0,0);const t=F(cam,-41.3,-31.6,-197,[0,0,1],[0,1,0]);lt(t,'AIR\nINTAKE',2);pt('intake',g,{zoom:7,n:[-1,-.4,-.3],at:[-41*S,-42*S,-172*S]})}}
/* ================= grip belt ================= */
{const b=new T.Group,le=k.mat('#121315',{roughness:.45}),web=k.mat('#0c0d0e',{roughness:.95}),W=u=>86+20*Math.sqrt(Math.max(0,1-((u-138)/56)**2)),tp=[[184,-1],[178,9],[165,14.5],[150,16.5],[130,14.5],[112,10],[97,4.6],[88,-1],[84.4,-8]],bo=[[185,-26],[176,-36],[165,-41.4],[150,-45.4],[130,-46],[112,-42.4],[97,-35],[88,-27],[84,-20]];
 const mk=tp.map(([u,y],i)=>{const [U1,v]=bo[i],w=W((u+U1)/2),q=w-3.4;return [[u,y,w-1],[u,y+1,w],[u,y,w+1.6],[u,y-3,w+2.4],[(u+U1)/2,y*.65+v*.35,w+2.6],[(u+U1)/2,y*.35+v*.65,w+.4],[U1,v+3,q-1],[U1,v,q-2],[U1,v-1,q-3],[U1,v,q-4]].map(([a,c,d])=>[-d,c,-a])});b.add(loft(mk,le,{crease:40}));
 {const e=tp.map(([u,y])=>[-W(u)-2.6,y-3.4,-u]),f=bo.map(([u,y])=>[-W(u)+1.2,y+3.6,-u]);tube(b,e,.25,k.mat('#2a2c30'));tube(b,f,.25,k.mat('#2a2c30'))}
 const strap=(q,h)=>b.add(loft(q.map(([u,y,w])=>[[u,y+h/2,w],[u,y+h/2,w+1.4],[u,y-h/2,w+1.4],[u,y-h/2,w]].map(([a,c,d])=>[-d,c,-a])),web,{crease:40}));
 strap([[228,-6,98],[214,-5,97],[200,-5.6,94],[190,-7.4,96],[182,-10,102],[170,-13,107.4],[150,-17.4,109.6],[132,-19.6,109.2],[114,-19.4,106.2],[98,-17,99],[88,-13,91],[80,-10.6,84.4]],13);
 const bk=F(b,-110.8,-18.6,-138,[0,.09,1],[-.12,1,-.09]);bk.add(frame(24,17,2.6,2.4,3,blk));put(bk,rb(2.4,15.6,2.4,1,blk,.3),0,0,0);put(bk,rb(18,12.6,1,1,web,.2),0,0,.6);
 cam.add(b);pt('belt',b,{zoom:10,n:[-1,.1,.1],at:[-106*S,-14*S,-138*S]});k.extra('bare',b,true)}
/* ================= handle, p. 14 and 18 ================= */
{const hr=[[111,98,116,68,13.4],[120,95,124,74.4,13.8],[128,91.8,134,74.2,14],[140,91,140,72.5,14],[170,91,170,72.5,14],[196,91,194,72.5,14.6],[212,90.6,203.4,71.8,16.4],[224,90.2,209.6,67,18.6],[231.4,85,211.4,61.4,19.5],[236,74,210.6,56.4,19.5],[240,64,206.6,51.6,19.5],[245.4,54.6,198,48.6,19.5],[249,49.6,186,45.4,19.5],[247,41,176,38,19]];
 const rs=hr.map(([u0,y0,u1,y1,hw])=>{const D=Math.hypot(u1-u0,y1-y0),cu=(u0+u1)/2,cy=(y0+y1)/2,du=(u1-u0)/D,dy=(y1-y0)/D;return rr(hw,D/2,2.8,5).map(([x,q])=>[x,cy-dy*q,-(cu-du*q)])});
 const h=loft(fine(rs,3),blk,{crease:28,c0:0});cam.add(h);pt('handle',h,{zoom:11,n:[.6,.6,.2],at:[0,82*S,-170*S]});
 /* foot along the top of the body */
 {const f=loft([[126,1.6],[128,0],[160,0],[200,0],[214,1]].map(([u,d])=>{const y=yT(u)+1.4-d;return [[-15,y-7],[14.6,y-7],[14.6,y-1.4],[13.4,y],[-13.4,y],[-15,y-1.4]].map(([x,q])=>[x,q,-u])}),blk,{crease:26});cam.add(f);pt('handle',f)}
 /* front post */
 const fp=[[76,101,118,12],[70,103.4,117.2,11.4],[62,105.4,116,10.8],[52,108.4,119.2,10.8],[40,112.4,123.6,11.6],[36,113.4,126,12]].map(([y,a,b,w])=>rr(w,(b-a)/2,2.2,5).map(([x,q])=>[x,y,-((a+b)/2-q)]));const p=loft(fp,blk,{crease:30});cam.add(p);pt('handle',p);
 /* rubber line and curved seams on both sides */
 for(const s of [1,-1]){const f=s>0?L:R;line(f,[[126,87],[134,89],[214,87],[222,84],[229,72]].map(([u,y])=>[s*u,y]),.35,15.2,'#050607');put(f,rb(48,3,.3,1.4,bd2,.1),s*184,82.6,14)}
 {const g=F(cam,14.05,81.2,-145.4,[0,0,-1],[0,1,0]),[m,n]=sws(g,14,5,8.4,{});slide('zoomspeed',m,n,[[-2.4,0],[0,0],[2.4,0]],s=>({H:0,L:1,OFF:2})[s.sw?.zs]??0,{zoom:5});lt(g,'H',2,{},-3.2,4.4);lt(g,'L',2,{},-.2,4.4);lt(g,'OFF',2,{},3.6,4.4);for(const x of [-3,-.2,2.6])dot(g,x,3,.34,.14);lt(g,'ZOOM\nSPEED',1.9,{},11.2,1.6)}
 /* exhaust vents on the button side */
 {const g=G(L,0,0,19.55),V=new T.Group;g.add(V);const pl=(q,o,m=dk)=>V.add(put(G(V),plate(od(q),.35,m,.05),0,0,o));pl([[219.4,65.4],[229.6,67.2],[232,60],[231,58.4],[222.4,56.8],[220.6,58]],0);pl([[205,41.6],[208.6,46.4],[218,49.6],[221.4,54.2],[232,56.6],[232.6,54.6],[230.6,49.4],[220,47.4],[214.6,45.2],[211.4,41.8]],0);for(const [a,b] of [[[219.8,63.4],[230.6,65.4]],[[220.2,61],[231.4,63]],[[220.8,58.8],[231.6,60.6]],[[219,52.4],[232,55]],[[216.4,49.8],[231,52.6]],[[209.6,46.6],[230.4,50.6]],[[207,43.6],[213.4,45]]]){const c=Math.hypot(b[0]-a[0],b[1]-a[1]),q=box(c,.8,.5,blk);q.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(V,q,(a[0]+b[0])/2,(a[1]+b[1])/2,.4)}pt('exhaust',V,{zoom:7,n:[1,.1,-.1],at:[220*S,54*S,0]});const t=lt(g,'EXHAUST\nVENT',1.9,{},226,45.4,.12);t.rotation.z=.12}
 /* thread on top of the handle */
 {const g=G(U,0,-164.4,91);put(g,rb(15.6,21.6,.6,2.4,blk,.25),0,0,0);const s=G(g,0,0,.6);s.add(ring(5,3.2,.5,blk));s.add(ring(3.7,3.2,.7,nik));s.add(cyl(3.2,.3,'#000'));pt('socket',s,{zoom:5.5})}
 /* strap mounts */
 {const g=F(cam,11.4,50,-113,[0,.94,.34],[0,-.34,.94]);const m=new T.Group;m.add(rb(19,4.4,.5,1.8,blk,.2));put(m,rb(16,2.2,.2,1,'#000',0),0,0,.5);g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,.94,.34),new T.Vector3(0,-.34,.94).negate().negate(),new T.Vector3(1,0,0)));g.add(m);pt('strap',m,{zoom:6,n:[.15,0,1],az:0})}
 {const g=F(cam,-22.6,58,-226,[0,.23,1],[1,0,0]);const m=new T.Group;m.add(put(G(m),rb(17,6.6,3,1.4,blk,.4),0,0,-1.6));put(m,rb(13.4,2.6,.2,1.2,'#000',0),0,-1.4,1.4);g.add(m);pt('strap',m,{zoom:6,n:[-.4,1,0]})}
 /* USB terminal on the grip side of the front post */
 {const g=F(cam,-11.5,52,-114.2,[0,.34,.94],[0,.94,-.34]);g.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,.34,.94).normalize(),new T.Vector3(0,.94,-.34).normalize(),new T.Vector3(-1,0,0)));const U1=(p,c,z)=>{const t=G(p,0,0,z);t.rotation.z=PI/2;line(t,[[-2.8,0],[2.2,0]],.28,0,c);dot(t,-3,0,.7,0,c);line(t,[[-1.4,0],[-.2,1.3],[.9,1.3]],.24,0,c);dot(t,1.1,1.3,.45,0,c);line(t,[[-.6,0],[.5,-1.3],[1.4,-1.3]],.24,0,c)},c=new T.Group;c.add(rb(7.4,18,1.6,2,blk,.4));put(c,rb(2,13,1.2,.8,blk,.3),-3.6,-1,.9);U1(c,'#7b8083',1.68);g.add(c);pt('usb',c,{zoom:5});k.extra('open',c,true);const o=new T.Group;o.add(rb(7,17,.2,1.6,pn,0));put(o,plate(od([[-1.6,-3.6],[1.1,-3.6],[1.9,-2.4],[1.9,2.4],[1.1,3.6],[-1.6,3.6]]),1,met,.1),0,-1.6,.2);put(o,plate(od([[-1,-3],[.8,-3],[1.3,-2],[1.3,2],[.8,3],[-1,3]]),.1,'#000',0),0,-1.6,1.2);U1(G(o,0,5.4,0),ink,.25);const f=G(o,0,-9,.6);f.rotation.x=.5;put(f,rb(7.4,16,1.6,2,blk,.4),0,-8.4,0);g.add(o);pt('usb',o,{zoom:5});k.extra('open',o)}}
/* ================= front part of the handle: microphones, sound controls, inputs ================= */
{const H=u=>at([[39.4,89],[41,92],[45,95.6],[50,98],[58,100],[70,101],[100,101],[104,100],[112,97.6],[118,95]],u),W=u=>at([[39.4,11],[41,18],[44,25],[48,29],[52,30],[103.6,30],[108,25],[113,18],[118,14]],u),Lo=u=>at([[39.4,71],[42,67],[48,65],[56,63.8],[104,63.4],[110,69],[118,75]],u);
 const us=[39.4,40.4,42,44,46,48,50,52,58,64,80,100,103.6,106,108,113,118],m=loft(us.map(u=>{const w=W(u),h=H(u),l=Lo(u),c=Math.min(14,w-2);return [[c,h],[w-(w-c)*.16-.4,h-4.4*Math.min(1,(w-c)/12)-.4],[w,h-6.4*Math.min(1,(w-c)/12)-1.4],[w,l+3],[w-2.4,l],[-w+2.4,l],[-w,l+3],[-w,h-6.4*Math.min(1,(w-c)/12)-1.4],[-(w-(w-c)*.16-.4),h-4.4*Math.min(1,(w-c)/12)-.4],[-c,h]].map(([x,y])=>[x,y,-u])}),blk,{crease:28});cam.add(m);pt('unit',m,{zoom:9,n:[.7,.5,.8],at:[16*S,90*S,-60*S]});
 /* front: the two microphones beside the middle strip, window for the remote sensor and the infrared light */
 const ax=x=>{const L0=[[0,38.8],[11,39.4],[18,41],[25,44],[29,48],[30,52],[30,56]];return at(L0,Math.abs(x))},ms=k.mat('#0a0b0c',{roughness:.85}),g=new T.Group;cam.add(g);
 for(const s of [1,-1]){const xs=[12.4,16,19,22,24.6,27,28.6,29.4],o=xs.map((x,i)=>{const u=ax(x)-1,e=i==0||i==7?1:0;return [[s*x,73.4+e,-u],[s*x,81,-u],[s*x,88.6-e+(x-12)*-.06,-u],[s*(x-1),88.6-e,-u-2],[s*(x-1),73.4+e,-u-2]]});g.add(loft(o,ms,{crease:50}));const wr=k.mat('#2c2f32',{metalness:.4,roughness:.6});for(let y=75;y<88;y+=1.5)tube(g,xs.map(x=>[s*x,y,-(ax(x)-1.1)]),.12,wr);for(let i=0;i<xs.length-1;i++)for(const t of [0,.5]){const x=xs[i]+(xs[i+1]-xs[i])*t,q=xs[i+1]*t+xs[i]*(1-t),u=ax(xs[i])*(1-t)+ax(xs[i+1])*t-1.1;tube(g,[[s*q,73.8,-u],[s*q,81,-u],[s*q,88.2,-u]],.12,wr)}}
 pt('mic',g,{zoom:6,n:[.2,.1,1],at:[0,81*S,-40*S]});
 {const w=F(cam,0,76.2,-37.4,[1,0,0],[0,1,0]),gl=k.mat('#0a0a12',{roughness:.1,metalness:.3}),q=[[-11.8,-3.4],[-11.8,3.6],[11.4,3.6],[11.4,-3.4],[0,-4.2]],a=plate(od(q),1.2,gl,.2);put(w,a,0,0,-.6);const r=G(w,5.6,-.3,.65),i=G(w,-5.6,-.3,.65);r.add(cyl(2.6,.12,k.mat('#1c1420',{roughness:.1})));pt('remsensor',r,{zoom:5,n:[0,0,1]});const lm=new T.MeshBasicMaterial({color:'#2a1218',toneMapped:false}),l=cyl(2.6,.14,dk);l.material=lm;l.userData.ink=1;i.add(l);pt('irlight',i,{zoom:5,n:[0,0,1]});S1.push(s=>lm.color.set(s.irl?'#8a1226':'#2a1218'));put(cam,rb(23.4,12.6,1.2,.6,blk,.3),0,86.4,-39.6)}
 for(const [s,x] of [['L',21.4],['R',-21.4]]){const f=F(cam,x*.86,97.3,-49.6,[-1,0,0],[0,.3,.95]);put(f,frame(3.2,3.2,.08,.3,.7,k.mat('#dfe3e2')),0,0,.35);lt(f,s,2,{},0,0,.45)}
 /* tally lamps */
 const tl=(id,g,w,h,n)=>{const m=new T.MeshBasicMaterial({color:'#7d3a3a',toneMapped:false}),t=new T.Group;t.add(frame(w+1,h+1,.5,.5,h/2+.4,blk));const q=rb(w,h,.45,h/2-.05,dk,.1);q.material=m;q.userData.ink=1;t.add(q);g.add(t);pt(id,t,{zoom:5});S1.push(s=>m.color.set(s.rec&&s.tl?.[n]!='Off'?'#ff2a1c':'#7d3a3a'))};
 tl('ftally',F(cam,0,95.3,-44.2,[1,0,0],[0,.8,-.6]),6,3.4,0);tl('rtally',F(cam,0,101.2,-98.6,[-1,0,0],[0,.9,.44]),6,2.4,1);
 /* accessory shoe */
 {const sm=k.mat('#3c4043',{metalness:.75,roughness:.42}),g=G(U,0,-77.6,101.2),s=new T.Group;put(s,rb(23.4,30,1.2,1.2,blk,.3),0,0,-.4);put(s,box(19.4,26,.5,sm),0,0,.8);for(const x of [-9.7,9.7]){put(s,box(1.3,26,3.8,sm),x,0,.8);put(s,box(4.2,25.4,.9,sm),x*.87,0,4)}put(s,box(20,1.4,2,sm),0,13,.8);put(s,ring(1.6,1,.2,nik),0,0,1.3);put(s,cyl(1,.15,'#000'),0,0,1.3);g.add(s);pt('shoe',s,{zoom:6})}
 /* START/STOP with its lock lever, and the zoom rocker */
 {const hz=H(110)-2.4,f=(u,w,d=0)=>F(cam,-w,d,-u,[-1,0,0],[0,.42,.9]),pl=plate(od([[-13,-125],[-13.4,-106],[-8,-101.6],[13,-101.6],[16,-106],[14,-125]]),3,blk,.8);const P=F(cam,0,98.4,0,[-1,0,0],[0,0,1]);
  const V=F(cam,0,97.8,-114,[-1,0,0],[0,.2,.98]);put(V,plate(od([[-13.6,-11],[-13.6,8],[-10,11.6],[11,11.6],[15.4,8],[14,-11]]),1.6,blk,.5),0,0,-1.4);
  const g=G(V,7,-2.2,.2);g.add(ring(7,5.2,1.3,blk));const b=G(g);b.add(cyl(4.4,2.8,red,{top:4}));pt('hrec',b,{zoom:4.8});const v=G(g);v.add(ring(6.6,4.9,1.9,btn));const a=G(v);put(a,rb(5.4,7.4,2.6,.8,btn,.3),0,7.6,0);for(let i=-2;i<=2;i++)put(a,box(.4,6,.3,dk),i,7.8,2.6);pt('hlock',v,{zoom:4.8});S1.push(s=>v.rotation.z=s.lk?-2.1:-.75);const t=lt(V,'START/\nSTOP',2,{},5.4,9.4,.35);
  lockIcon(V,8.4,-13,.35);dot(V,10.6,-11.6,.4,.35);
  const z=G(V,-7,-3,.2);z.add(frame(7,19.6,.7,.8,1.4,blk));put(z,rb(5.4,18,.2,.8,dk,0),0,0,0);const r=G(z);r.add(rb(5,16.4,1.5,.8,btn,.4));for(const y of [-6.6,6.6])put(r,box(4.6,.4,.3,dk),0,y,1.5);pt('hzoom',z,{zoom:5});lt(V,'T',2.2,{},-7,8.6,.35);lt(V,'W',2.2,{},-7,-14.6,.35)}
 /* ---- sound controls on the button side, p. 20 ---- */
 {const g=G(L,0,0,30),b=plate(od([[58.4,64],[58.4,92],[61.4,97.6],[63,98.6],[99,98.6],[100.6,97.6],[103,92],[103,64]]),.7,bd2,.15);g.add(b);pt('unit',b);const Z=.75,tx=(s,u,y,h=1.7,o)=>lt(g,s,h,o,u,y,Z+.08);
  for(const [i,u] of [[1,70],[2,92]]){const o=u-70;
   {const d=F(cam,21.6,96.4,-(u-.3),[1,0,0],[0,0,-1]);d.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(-1,0,0),new T.Vector3(0,1,0)));const t=G(d);t.add(k.knob(6.4*S,3.4*S,{m:btn,n:34,mark:0}));for(const [s,a] of [['0',PI*.75],['5',PI/2],['10',PI*.25]]){const q=txt(s,1.8);q.rotation.z=a-PI/2;put(t,q,4.4*Math.cos(a),4.4*Math.sin(a),3.55)}t.add(put(G(t),ring(1.5,1.2,.1,k.mat('#6b7073')),0,0,3.45));pt('dial'+i,d,{zoom:5,n:[.45,1,0],az:0});S1.push(s=>t.rotation.z=((s.lv?.[i-1]??5)-5)*.157);put(cam,ring(7.4,6.8,.3,blk).rotateX(-PI/2),21.6,96.6,-(u-.3));}
   const S3=(id,y,w,kw,pos,f)=>{const [m,n]=sws(G(g,u,y,Z),w,4.6,kw);slide(id,m,n,pos,f,{zoom:4.8})};
   S3('al'+i,86.2,9.4,6,[[-1.5,0],[1.5,0]],s=>s.sw?.al?.[i-1]=='M'?1:0);tx('A',u-3.4,89.6);tx('M',u+3.4,89.6);dot(g,u-1.8,89.5,.3,Z+.05);dot(g,u+1.4,89.5,.3,Z+.05);
   S3('ain'+i,78.4,9.4,6,[[-1.5,0],[1.5,0]],s=>s.sw?.ain?.[i-1]=='EXT'?1:0);tx('INT.MIC/\nMIC',u-6.6,81.4,1.5);tx('INPUT'+i,u+6,82.2,1.5);dot(g,u-1.4,81.6,.3,Z+.05);dot(g,u+.8,81.6,.3,Z+.05);
   S3('msrc'+i,70.6,11,6,[[-2.2,0],[0,0],[2.2,0]],s=>({LINE:0,MIC:1,'MIC+48V':2})[s.sw?.xlr?.[i-1]]??1);tx('MIC',u-7,75.4,1.5);tx('LINE',u-7,73.4,1.5);tx('MIC\n+48V',u+6.4,74.6,1.5);line(g,[[u-5,75.4],[u-.6,75.4],[u-.6,74.4]],.18,Z+.05);line(g,[[u-4.8,73.6],[u-2.6,73.6]],.18,Z+.05);for(const x of [-2.2,-.6,1.4])dot(g,u+x,73.6,.28,Z+.05);tx('INPUT'+i,u-1,66.9,1.6);tx('CH'+i,u+(i==1?6:-6),93,2)}
  tx('AUDIO IN',80.6,65.6,2);put(g,rb(1,16,.5,.4,blk,.1),80.8,75.4,Z);
  /* clear cover over these controls */
  const cm=k.mat('#1c2433',{roughness:.08,metalness:.15,transparent:true,opacity:.42}),q=od([[58,63],[58,91],[61,97.4],[63,99],[99,99],[100.8,97.4],[103.4,91],[103.4,63]]);const c=new T.Group,p=plate(q,1.4,cm,.3);p.castShadow=false;put(c,p,0,0,2.6);put(c,rb(1.2,17,.6,.5,blk,.1),80.8,82,4);g.add(c);pt('acover',c,{zoom:7,n:[1,0,0],at:[80*S,81*S,3*S]});k.extra('audio',c,true);
  const o=G(g,0,63,3);k.extra('audio',o);o.rotation.x=0;const p2=plate(od(q.map(([a,y])=>[a,-(y-63)])),1.4,k.mat('#1c2433',{roughness:.08,metalness:.15,transparent:true,opacity:.6}),.3);p2.castShadow=false;put(o,p2,0,0,0);put(o,rb(1.2,17,.6,.5,blk,.1),80.8,-16,1.4);pt('acover',o,{zoom:7,n:[1,0,0],at:[80*S,-18*S,1*S]})}
 /* ---- INPUT terminals and MIC on the grip side ---- */
 {const g=G(R,0,0,30);{const b=plate(od([[-46.4,72],[-46.4,90],[-52,96],[-104,96],[-104,70],[-98,64.6],[-52,64.6]]),.4,bd2,.15);g.add(b);pt('unit',b)}
  for(const [i,u] of [[1,70],[2,93.4]]){const f=G(g,-u,78.6,.4),c=new T.Group;c.add(ring(10.9,9.8,1.2,met));c.add(ring(9.8,8.2,.6,dk));put(c,cyl(8.2,.3,'#050506'),0,0,.05);c.add(ring(8.2,7.5,1,nik));for(const [x,q] of [[0,3.8],[-3.8,-.4],[3.8,-.4]])put(c,cyl(1.15,.15,'#2b2d31'),x,q,.35);put(c,rb(4.6,6.6,1.6,1,met,.35),0,-11.4,0);put(c,rb(3.2,3,.6,.4,btn,.15),0,-12.6,1.6);f.add(c);pt('xlr'+i,c,{zoom:5.6});lt(f,'INPUT '+i,1.9,{},8.4,-12.6);for(const [x,y] of [[-10,8.6],[10,8.6]])scr(f,x,y,0,1,dk)}
  const f=F(cam,-22.6,79,-110.4,[.66,0,.75],[0,1,0]),c=new T.Group;f.setRotationFromMatrix(new T.Matrix4().makeBasis(new T.Vector3(-.75,0,.66),new T.Vector3(0,1,0),new T.Vector3(-.66,0,-.75)));c.add(cyl(4,.4,blk));c.add(ring(3.3,1.75,1.2,k.mat('#c22a22',{roughness:.4})));put(c,cyl(1.75,.3,'#000'),0,0,.4);put(f,c,0,0,.6);pt('micin',c,{zoom:5});lt(f,'MIC',2.1,{},0,5.6,.8);
  /* threads for the microphone holder */
  {const q=new T.Group;for(const u of [70,93.4]){const h=F(q,-29.2,95.4,-u,[0,0,1],[.5,.86,0]);h.add(ring(2.6,1.7,.4,nik));h.add(cyl(1.7,.15,'#000'))}cam.add(q);pt('holdsock',q,{zoom:6,n:[-.8,.6,0],at:[-29*S,95*S,-82*S]})}}}
/* ================= OLED screen ================= */
{const draw=(c,w,h,s)=>{let q;try{q=s.lcd?JSON.parse(s.lcd):window.XF205_LCD.start(LO)}catch(e){q=window.XF205_LCD.start(LO)}if(q.psv)q.pw=0;c.save();c.setTransform(w/640,0,0,h/360,0,0);window.XF205_LCD(c,q);c.restore()};
 const sh=(e,t,z)=>{const p=[];for(const [cx,cy,a0,r] of [[52-7,29-7,0,7],[-52+2,29-2,1,2],[-52+2,-29+2,2,2],[52-7,-29+7,3,7]])for(let i=0;i<=6;i++){const a=(a0+i/6)*PI/2;p.push([cx+(r-e)*Math.cos(a)-(cx>0?e*0+2.6*(cy/29)**2*0:0),cy+(r-e)*Math.sin(a)])}return p.map(([x,y])=>[x*S*0+x-(x>40?3.4*(y/29)**2:0),y,z])};
 /* open: turned to the rear, beside the camera */
 const o=F(cam,97,0,-136.4,[-1,0,0],[0,1,0]);k.extra('shut',o,true);{const g=G(o);const M=(q)=>q.map(([x,y,z])=>[-x,y,z]);const b=loft([sh(2.4,0,-6),sh(.4,0,-4.6),sh(0,0,-3),sh(0,0,3.4),sh(.8,0,4.4)].map(M),blk,{crease:30});g.add(b);put(g,rb(89,49,.2,1,bd2,.05),2.6,2,4.4);const gl=rb(84,47.6,.3,.8,k.mat('#050607',{roughness:.15,metalness:.2}),.1);put(g,gl,2.6,2,4.5);const w=new T.Group;put(w,k.screen(77.5*S,43.6*S,1280,draw),2.6,2,4.9);g.add(w);pt('oled',w,{zoom:6,n:[0,0,1]});for(const y of [-25,25])scr(g,-46,y*.86,4.4,.8,dk);pt('oled',g,{zoom:7,n:[0,.1,1]});
  const j=cyl(7.6,8,blk);j.rotation.y=-PI/2;put(o,j,56,0,-1.4);const j2=cyl(6.4,48,blk);j2.rotation.x=-PI/2;put(o,j2,56.6,-24,-1.4)}
 /* closed: against the side */
 const c=F(cam,36.8,0,-190.4,[0,0,-1],[0,1,0]);k.extra('shut',c);{const b=loft([sh(1,0,-5.2),sh(0,0,-4),sh(0,0,3.4),sh(.6,0,4.6),sh(2.6,0,5.4)],blk,{crease:30});c.add(b);put(c,rb(96,48,.25,3,k.mat('#0c0d0f',{roughness:.45}),.1),-2,0,5.3);lt(c,'XF20'+(LO?0:5),3.4,{},38,23,5.6);lt(c,'HD',6.4,{},40,0,5.6);lt(c,'Wi-Fi',2.6,{},38,-22,5.6);pt('oled',c,{zoom:8})}}
/* ================= viewfinder ================= */
{const CY=71.4,sl=(uT,uB,w,y0,y1,r)=>{const hh=(y1-y0)/2;return rr(w,hh,r,7).map(([x,y])=>[x,y+(y0+y1)/2,-(uB+(uT-uB)*(y+hh)/(2*hh))])},j=G(cam);
 {const b=loft([sl(213,229,10.4,62,91.4,3),sl(230,247,10.4,56,91.4,3)],blk);j.add(b)}
 const v=loft([sl(229.4,249.6,17,51.4,90.4,5),sl(232,251.4,19.4,50.4,91.2,6),sl(244,257,22,50,91.2,8),sl(256,264,24.4,50,91.2,9),sl(256.3,264.3,23.8,50.4,90.8,9),sl(256.8,264.8,24.8,50,91.8,9),sl(270,270,25.6,50,91.8,9),sl(280,281,26,51,91.2,9),sl(283,283,25.6,51.6,90.8,9)],blk,{crease:24});j.add(v);pt('vf',v,{zoom:8,n:[.4,.2,-1]});pt('vf',j.children[0]);
 /* rubber edge with the eyepiece */
 const n=loft([[282.6,1.4],[283.4,0],[291,0],[293,1],[294,3.4]].map(([u,q])=>rr(29.2-q,23.4-q,9).map(([x,y])=>[x,CY+y,-u])),rub,{crease:30,c1:0});j.add(n);pt('vf',n);
 {const t=loft([[294,25.8,20],[290,23,17.4],[285,20,14.4]].map(([u,a,b])=>rr(a,b,8,8).map(([x,y])=>[x,CY+y,-u])),rub,{c0:0,c1:0});j.add(t);const f=F(j,0,CY,-285,[-1,0,0],[0,1,0]);f.add(rb(39,28,.3,7,dk,.05));const le=rb(23,16,.7,4.6,k.mat('#1b1c33',{roughness:.03,metalness:.4}),.2);put(f,le,0,0,.4);put(f,frame(25.4,18.4,1.1,1.5,5.4,blk),0,0,.2);pt('vf',le,{zoom:6.5})}
 /* dioptric lever underneath */
 {const d=F(j,0,49.9,-271,[-1,0,0],[0,0,-1]);d.add(frame(17.6,8,.5,.4,2,blk));d.add(rb(15.4,6,.2,1.2,dk,.05));const q=G(d,0,0,.2);q.add(rb(8,5.4,1.4,.9,btn,.25));for(const x of [-1.4,1.4])put(q,box(.4,5,.3,dk),x,0,1.4);pt('diopter',d,{zoom:5.5,n:[.6,-.1,-.8],az:0,el:0,xray:1})}
 /* large eye cup, drawn for the right eye as in the manual */
 const N=64,cup=e=>{const rows=[];for(let j=0;j<=9;j++){const t=j/9,row=[];for(let i=0;i<N;i++){const a=-PI+(i+.5)/N*2*PI,c=Math.cos(a),s=Math.sin(a),r0=Math.pow(Math.pow(Math.abs(c/29.6),4)+Math.pow(Math.abs(s/23.8),4),-1/4),R0=[48,34.6],r1=Math.pow(Math.pow(Math.abs(c/R0[0]),2.2)+Math.pow(Math.abs(s/R0[1]),2.2),-1/2.2)-e,dep=10+(c<0?47*(-c)**1.5:12*c**1.5),f=Math.sin(t*PI/2)**1.1,r=(r0-e*.4)*(1-f)+r1*f;row.push([r*c,CY+r*s,-(293+dep*t)])}rows.push(row)}return rows},e=loft([...cup(0),...cup(1.4).reverse()],rub,{c0:0,c1:0,crease:50}),gp=new T.Group;j.add(gp);gp.add(e);pt('eyecup',gp,{zoom:9,n:[.6,.2,-.6],at:[30*S,CY*S,-306*S]});k.extra('cup',gp)}
/* ================= underside, p. 19 ================= */
{const Z=49.85;{const p=plate(od([[25,-131],[28,-134],[28,-232],[-26,-236],[-26,-131]]),.7,bd2,.2);put(B,p,0,0,Z-.3);pt('body',p)}
 const g=G(B,0,-153.8,Z+.4),tb=new T.Group;tb.add(rb(22.2,38,.8,2,k.mat('#3a3d41',{metalness:.7,roughness:.45}),.2));
 /* long grooves of the plate */
 for(const [y,x,w,h] of [[8.4,-6,5.4,2.6],[8.4,6,5.4,2.6],[2,-6.6,6,2.6],[2,6.6,6,2.6],[-3.4,0,18,2.6],[-8.4,-6.6,4.6,2.6],[-8.4,6.6,4.6,2.6],[14.4,0,6,2.6],[-15.6,0,6,2.6]])put(tb,rb(w,h,.1,1.25,'#050506',0),x,y,.8);
 put(tb,ring(3.6,2.9,.3,nik),0,5.4,.8);put(tb,cyl(2.9,.12,'#17181a'),0,5.4,.8);g.add(tb);pt('tripodbase',tb,{zoom:7});
 {const s=G(g,0,-8.6,.8);s.add(ring(4.3,3.175,.4,nik));s.add(cyl(3.175,.15,'#000'));pt('tripod',s,{zoom:5.5})}
 {const s=new T.Group;for(const [x,y] of [[-6.8,14.8],[6.8,14.8],[-6.8,-14.6],[6.8,-14.6]]){const q=G(s,x,y,.8);q.add(cyl(2.3,.4,nik));for(const a of [PI/4,-PI/4]){const c=box(3,.55,.12,'#111');c.rotation.z=a;put(q,c,0,0,.4)}}g.add(s);pt('basescrews',s,{zoom:7,n:[0,0,1],at:[0,0,0]})}
 {const s=new T.Group;for(const [x,u] of [[-13.8,137.6],[14.2,137.6],[-13.8,187],[14.2,187]]){const q=G(s,x,-u,Z+.4);q.add(ring(2.2,1.5,.2,nik));q.add(cyl(1.5,.12,'#000'))}B.add(s);pt('ta100',s,{zoom:8,n:[0,0,1],at:[0,-162*S,Z*S]})}
 put(B,rb(41,15.6,.25,2,bd2,.05),-3,-200,Z+.4);put(B,rb(23,4.4,.25,1.6,rub,.05),-3,-212,Z+.4);put(B,rb(23,5,.25,2.3,bd2,.05),0,-129.4,Z-.1);
 const v=new T.Group,vb=k.mat('#1d1f22',{roughness:.6});for(let i=0;i<10;i++){const e=i==0||i==9,l=e?9:14.6,X=-(e?31:28.4),Y=-(137.6+i*4.9);put(v,rb(l,3.4,.12,1.6,'#000',0),X,Y,Z);put(v,frame(l+1.2,4.4,.3,.5,2,vb),X,Y,Z-.02)}for(let i=0;i<10;i++)put(v,rb(1.6,2.8,.12,.5,'#000',0),-37.4,-(137.6+i*4.9),Z-1.2);B.add(v);pt('intake',v,{zoom:7,n:[0,0,1],at:[-28*S,-160*S,Z*S]})}
/* ================= microphone holder, p. 16 ================= */
{const m=new T.Group,C=[-65,129];cam.add(m);const tb=G(m,C[0],C[1],-96);tb.add(k.tube(18.2*S,18.2*S,14.6*S,29.6*S,blk));for(let i=0;i<4;i++){const a=PI/4+i*PI/2,q=F(tb,13.6*Math.cos(a),13.6*Math.sin(a),14.8,[-Math.sin(a),Math.cos(a),0],[0,0,1]);put(q,rb(7.6,27,1.8,1,rub,.4),0,0,-1.2);for(const y of [-9,-3,3,9])put(q,rb(7.2,1.6,.9,.4,rub,.2),0,y,-1.9)}put(tb,cyl(2.4,29.6,blk),-18.6,0,0);put(tb,cyl(1,30,nik),-18.6,0,-.2);
 const s=plate(od([[-50.4,141],[-48,140],[-39.4,135],[-38.4,129.4],[-50,129.4]]),26,blk,.8);put(m,s,0,0,-94);
 const arm=plate(od([[-50,129],[-39.4,129],[-36,126],[-30.6,106.8],[-22.4,106.8],[-22,104],[-27.4,102.4],[-30.4,94],[-37,94],[-36.6,107],[-41.8,119],[-50,119]]),29.6,blk,.8);put(m,arm,0,0,-96);put(m,rb(6.4,12.6,31.6,1.6,blk,.5),-37.2,100.4,-97);
 for(const u of [70,93.4]){const g=F(m,-40.2,99.6,-u,[0,0,1],[0,1,0]);g.add(cyl(4,2.6,k.mat('#c9ccce',{metalness:.8,roughness:.35}),{top:3.7}));for(const a of [0,PI/2]){const c=box(3.8,1,.1,'#111');c.rotation.z=a;put(g,c,0,0,2.6)}}
 const sg=new T.Group,sc=cyl(5,7.6,k.mat('#8f9597',{metalness:.7,roughness:.45}));sc.rotation.x=-PI/2;sg.add(sc);for(let i=0;i<34;i++){const a=i/17*PI;put(sg,box(.4,7,.4,nik),4.95*Math.cos(a),3.8,4.95*Math.sin(a))}const h=cyl(3.4,8,nik);h.rotation.x=-PI/2;put(sg,h,0,-6.6,0);put(m,sg,-44,140.6,-84.6);
 pt('micholder',m,{zoom:8,n:[-.5,.3,1],at:[-60*S,125*S,-70*S]});pt('micscrew',sg,{zoom:5.5,n:[0,.3,1]});k.extra('bare',m,true);
 const cl=new T.Group,z=-69;for(const dz of [0,2.4,4.8]){tube(cl,[[-60,109.4,z-dz],[-63,108.4,z-dz],[-67,109.8,z-dz],[-70,108,z-dz],[-70,104.6,z-dz],[-67,103.6,z-dz],[-62.6,105.4,z-dz],[-59.4,103.8,z-dz]],.8,blk)}put(cl,rb(5,2.4,7,.6,blk,.3),-65.6,110.6,z-6);cam.add(cl);pt('micclamp',cl,{zoom:5.5,n:[-.2,0,1]});k.extra('bare',cl,true)}
/* ================= wireless controller WL-D6000, p. 21 ================= */
{const g=F(cam,178,-49.3,-150,[1,0,0],[0,.12,-1]),m=new T.Group;g.add(m);k.extra('wl',g);const X=x=>(x-929)*.36,Yy=y=>-(y-331)*.36,o=[];for(let i=0;i<=16;i++){const a=PI*i/16;o.push([21.4*Math.cos(a)*(1-.02*Math.sin(a)),46+5.4*Math.sin(a)])}for(let i=0;i<=16;i++){const a=PI+PI*i/16;o.push([20.4*Math.cos(a),-42+9.6*Math.sin(a)])}m.add(plate(od(o),8,k.mat('#1a1b1e',{roughness:.6}),1.6));pt('wl',m,{zoom:9});
 put(m,frame(39,79,.2,.35,7,k.mat('#8b9092')),0,8.5,8);const z=8.1,b=(id,x,y,w,h,r,s,o={})=>{const q=G(m,X(x),Yy(y),z);q.add(rb(w,h,1,r,k.mat(o.c||'#3a3d42'),.3));if(o.i)icon(q,o.i,0,0,1.06,1.6);pt(id,q,{zoom:5.5});if(s)put(m,txt(s,1.9),X(o.tx||x),Yy(y)+(o.dy||3.6),z+.05);return q};
 {const q=G(m,X(898),Yy(235),z);q.add(cyl(3.4,1,k.mat('#3a3d42')));put(q,ring(1.6,1.2,.1,k.mat('#dfe3e2')),0,0,1);pt('wen',q,{zoom:5.5});const r=G(m,X(929),Yy(235),z);r.add(cyl(4.1,1.1,k.mat('#8a1f1c')));pt('wrec',r,{zoom:5.5});put(m,txt('START/STOP',1.9),X(929),Yy(217),z+.05);put(m,txt('ZOOM',1.9),X(929),Yy(207),z+.05)}
 for(const [s,y] of [['T',242],['W',281]]){const q=b('wzoom',962,y,7,12,2.6,'');put(q,txt(s,2.8),0,0,1.1)}
 b('wshot',898,267,7.6,4,1.4,'SHOT1');b('wphoto',930,267,7.6,4,1.4,'PHOTO');b('wcancel',898,293,7.6,4,1.4,'CANCEL');b('windex',898,345,7.6,4,1.4,'INDEX');b('wmenu',961,345,7.6,4,1.4,'MENU');b('wset',929,318,7.4,4,1.8,'SET');
 {const q=G(m,X(929),Yy(318),z);for(let i=0;i<4;i++){const a=i*PI/2,t=G(q,(i%2?0:11.4)*(i==2?-1:1),(i%2?9.4:0)*(i==3?-1:1),0);const c=plate(od([[-2.4,-2.9],[2.8,0],[-2.4,2.9]]),1,k.mat('#3a3d42'),.3);c.rotation.z=a;t.add(c)}pt('wnav',q,{zoom:6})}
 b('wff',898,371,7.6,4,1.4,'',{i:'rew'});b('wplay',929,371,7.6,4,1.6,'',{i:'play'});b('wff',961,371,7.6,4,1.4,'',{i:'ff'});b('wstep',898,401,7.6,4,1.4,'',{i:'prev'});b('wstop',929,401,7.6,4,1.6,'',{i:'stop'});b('wstep',961,401,7.6,4,1.4,'',{i:'next'});put(m,txt('WL-D6000',2.2),0,-34.5,z+.05)}
k.screens.push(s=>S1.forEach(f=>f(s)));S1.forEach(f=>f({}));
};
