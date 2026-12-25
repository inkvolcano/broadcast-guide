/* Building blocks for the Fujinon lens models, sizes in mm. S = units per mm.
   s = distance in front of the lens mount face (z), h = height above the lens axis (y), u = distance from the axis towards the drive unit (x = -u). */
window.FUJI3D=(k,S=.05)=>{
const T=k.T,PI=Math.PI,deg=PI/180,ink='#e9ecec';
const nik=k.mat('#3a3d3f',{metalness:.6,roughness:.4}),dk=k.mat('#050506',{roughness:.8});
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
/* on the turned body: a frame at distance s, angle a (degrees, 0 = the side with the scales, 90 = top, 180 = drive unit), radius r. Its z points outwards, y to the front, x along the turn */
const C=(p,s,a,r)=>{const t=a*PI/180;return F(p,r*Math.cos(t),r*Math.sin(t),s,[-Math.sin(t),Math.cos(t),0],[0,0,1])};
/* turned part from [s, r] pairs; corners sharper than about 30 degrees stay sharp */
const turn=(p,q,m,seg=120,a0=0,a1=2*PI)=>{const v=[],n=[],ix=[],N=q.length,sg=[];for(let i=0;i<N-1;i++){const d=[q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]],l=Math.hypot(...d)||1;sg.push([-d[1]/l,d[0]/l])}
 const avg=(a,b)=>{const c=a[0]*b[0]+a[1]*b[1];if(c<.86)return null;const s=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...s);return [s[0]/l,s[1]/l]};
 for(let i=0;i<N-1;i++){const A=(i&&avg(sg[i-1],sg[i]))||sg[i],B=(i<N-2&&avg(sg[i],sg[i+1]))||sg[i],b0=v.length/3;for(let j=0;j<=seg;j++){const t=a0+(a1-a0)*j/seg,c=Math.cos(t),e=Math.sin(t);for(const [z,nn] of [[q[i],A],[q[i+1],B]]){v.push(z[1]*c*S,z[1]*e*S,z[0]*S);n.push(nn[1]*c,nn[1]*e,nn[0])}}for(let j=0;j<seg;j++){const a=b0+2*j;ix.push(a,a+2,a+1,a+1,a+2,a+3)}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);const ob=k.mesh(g,m);p.add(ob);return ob};
/* turned part with a relief: h(s, angle) in mm is added to the radius */
const relief=(p,q,s0,s1,ns,na,h,m)=>{const v=[],ix=[];for(let i=0;i<=ns;i++){const s=s0+(s1-s0)*i/ns,r=at(q,s);for(let j=0;j<=na;j++){const t=j/na*2*PI,R=r+h(s,t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}}
 for(let i=0;i<ns;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const ob=k.mesh(g,m);p.add(ob);return ob};
/* ring of teeth: n teeth, radius r at the root and R at the top */
const gear=(p,s0,s1,r,R,n,m,c=.25)=>{const q=[];for(let i=0;i<n;i++)for(const [d,e] of [[.02,r],[.18,R],[.62,R],[.78,r]]){const t=(i+d)/n*2*PI;q.push([e*Math.cos(t),e*Math.sin(t)])}const g=k.ext(k.shape(q.map(([x,y])=>[x*S,y*S])),(s1-s0)*S,m,c*S);return put(p,g,0,0,s0)};
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};

/* closed outline [u,h] pushed along s, with small bevels: list of [s, inset] */
const slab=(p,q,ss,m,o={})=>{const c=[0,1].map(a=>(Math.max(...q.map(p=>p[a]))+Math.min(...q.map(p=>p[a])))/2),ob=loft(ss.map(([s,d])=>q.map(([u,h])=>{const l=Math.hypot(u-c[0],h-c[1])||1;return [-(u-(u-c[0])/l*(d||0)),h-(h-c[1])/l*(d||0),s]})),m,o);p.add(ob);return ob};
/* outline in the plan [s,u] with thickness from h0 to h1 */
const plan=(p,q,h0,h1,m,b=.8,o={})=>{const c=[0,1].map(a=>q.reduce((t,p)=>t+p[a],0)/q.length),sh=(d)=>q.map(([s,u])=>{const l=Math.hypot(s-c[0],u-c[1])||1;return [s-(s-c[0])/l*d,u-(u-c[1])/l*d]}),f=typeof h1=='function'?h1:()=>h1,ob=loft([[0,h0],[0,0],[b,1]].map(([d,t],i)=>sh(d).map(([s,u])=>[-u,i==0?h0:f(s,u)-(i==1?b:0),s])),m,o);p.add(ob);return ob};
/* knurled round knob along z */
const knurl=(r,h,n,m,t=.5)=>{const g=new T.Group;g.add(cyl(r,h,m,{seg:40}));for(let i=0;i<n;i++){const a=i/n*2*PI,b=box(t,t*1.1,h-.8,m);b.rotation.z=a;put(g,b,r*Math.cos(a),r*Math.sin(a),h/2)}return g};
/* ring of slot-shaped ribs: n of them, from s0 to s1, on the profile q; w wide, e = depth of the groove around each */
const ribs=(p,q,s0,s1,n,w,m,{d=.7,gw=.55,ns=36}={})=>{const L=(s1-s0)/2,c=(s0+s1)/2;return relief(p,q,s0-1.2,s1+1.2,ns,n*20,(s,t)=>{const r=at(q,s);let x=(t/(2*PI)*n)%1;if(x<0)x+=1;x=(Math.min(x,1-x))*2*PI*r/n;const y=Math.max(0,Math.abs(s-c)-(L-w/2)),D=Math.hypot(Math.min(x,99),y)-w/2;/* raised rib with an inner groove */
 return d*(1-smooth(-.25,.35,D))-.45*d*(1-smooth(gw-.2,gw+.3,Math.abs(D+w*.24)))*(D<0?1:0)},m)};
/* 12-pin round connector, looking along +z into the socket */
const hr10=(r,h,{pins=12,m,sil,male}={})=>{const g=new T.Group,b=m||dk;g.add(cyl(r,h*.45,b));put(g,ring(r,r-1.1,h*.55,b),0,0,h*.45);put(g,cyl(r-1.1,.2,dk),0,0,h*.45);put(g,ring(r-1.5,r-2.1,h*.4,sil||nik),0,0,h*.45);const pr=male?.5:.45,mt=k.mat('#b99a4e',{metalness:.8,roughness:.3}),rows=pins==12?[[9,r*.42,90],[3,r*.16,90]]:pins==20?[]:[[pins,r*.4,90]];if(pins==20)[1,4,5,5,4,1].forEach((n,q)=>{for(let i=0;i<n;i++)put(g,cyl(pr*.8,.15,mt,{seg:8}),(i-(n-1)/2)*r*.23,(2.5-q)*r*.2,h*.45+.2)});for(const [n,R,a0] of rows)for(let i=0;i<n;i++){const a=(a0+i*360/n)*deg;put(g,cyl(pr,male?h*.3:.15,mt,{seg:10}),R*Math.cos(a),R*Math.sin(a),h*.45+.2)}return g};
/* print squeezed between two ends */
const fit=(p,z,s,x0,x1,y,h,o)=>{const t=txt(s,h,o);t.scale.x*=(x1-x0)*S/(t.geometry.parameters.width*t.scale.x);put(p,t,(x0+x1)/2,y,z);return t};
/* print laid on a curved case */
const rcst=new T.Raycaster,layOn=(root,t)=>{const w=t.geometry.parameters.width,h=t.geometry.parameters.height,g=new T.PlaneGeometry(w,h,28,8),P=g.attributes.position,ob=[];root.updateWorldMatrix(true,true);root.traverse(m=>{if(m.isMesh&&!m.userData.ink)ob.push(m)});
 const d=new T.Vector3(0,0,-1).transformDirection(t.matrixWorld),v=new T.Vector3;for(let i=0;i<P.count;i++){v.set(P.getX(i),P.getY(i),5*S).applyMatrix4(t.matrixWorld);rcst.set(v,d);rcst.far=11*S;const q=rcst.intersectObjects(ob,false)[0];P.setZ(i,q?5*S-q.distance+.12*S:0)}t.geometry=g;return t};
/* scale figures: [['24',30],...] name and angle, on a ring of radius r at distance s */
const figs=(p,list,s,r,h,col)=>{const A={};for(const [t,a] of list){A[t]=a;const o=txt(t,h,{color:col||ink});put(C(p,s,a,r),o,0,0,.13)}return A};
/* the side each control faces, for the camera flight */
const facing=(Wn={})=>{k.scene.updateMatrixWorld(true);for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}};
return {T,S,PI,deg,ink,nik,dk,G,put,box,rb,cyl,ring,frame,plate,txt,flat,line,dot,F,loft,rr,at,tube,lathe,scr,fine,C,turn,relief,gear,smooth,slab,plan,knurl,ribs,hr10,fit,layOn,figs,facing};
};
