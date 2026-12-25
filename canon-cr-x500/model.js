/* Canon CR-X500: 3D model. Sizes in mm, measured from the dimension drawings on p. 22 of the instruction manual (scale checked with the printed 356, 244 and 188 mm). Colors: maker photos.
   Scale: S = 0.02 units per mm. y = 0 is the floor, shown 200 mm below the origin. Front (lens) = +z, up = +y, the housing is at -x, the pan axis is x = z = 0, the tilt axis is y = 245, z = 0. */
window.CRX500_BUILD=k=>{
const T=k.T,S=.02,PI=Math.PI,sc=k.scene;
const wht=k.mat('#cfd2d3',{roughness:.55,metalness:.03}),blk=k.mat('#1a1b1d',{roughness:.6}),dk=k.mat('#0c0d0e',{roughness:.75}),pan=k.mat('#d4d7d7',{roughness:.55}),shade=k.mat('#b9bdbd',{roughness:.6}),
 met=k.mat('#c3c8c9',{metalness:.85,roughness:.3}),nik=k.mat('#9aa0a2',{metalness:.8,roughness:.38}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),ink='#2b2e30',groove='#8d9293';
/* ---- helpers in mm ---- */
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),
 frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.2)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),txt=(s,h,o={})=>k.text(s,{h:h*S,color:ink,...o});
const line=(p,pts,w,z=.06,c=ink)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),new T.MeshBasicMaterial({color:c,toneMapped:false}));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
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
const at=(L,y)=>{if(y<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(y<=L[i][0]){const [a,b]=[L[i-1],L[i]];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]||1)}return L.at(-1)[1]};
const rrs=(w,h,r)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=8;i++){const t=(q+i/8)*PI/2;p.push([a*(w/2-r)+r*Math.cos(t),b*(h/2-r)+r*Math.sin(t)])}});return p};
const cam=G(sc,0,-200,0),rr=(w,h,r,n=8)=>{const p=[];[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]].forEach(([a,b,q])=>{for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;p.push([a*(w-r)+r*Math.cos(t),b*(h-r)+r*Math.sin(t)])}});return p};
const tube=(p,pts,r,m,closed)=>{const o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(q[0]*S,q[1]*S,q[2]*S)),!!closed,'catmullrom',.1),pts.length*2,r*S,6,!!closed),m);o.castShadow=false;p.add(o);return o};
/* round-headed screw with a cross (or hexagon) */
const scr=(p,x,y,z,r,o={})=>{const g=G(p,x,y,z);if(o.cup){g.add(ring(o.cup,r*1.02,.35,shade))}g.add(cyl(r,o.h||.8,o.m||nik,{top:r*.86}));if(o.hex)put(g,(()=>{const c=k.cyl(r*.5*S,.12*S,k.mat('#0c0d0e'),{seg:6});return c})(),0,0,o.h||.8);else for(const a of [0,PI/2]){const c=box(r*1.05,r*.3,.1,'#1a1c1d');c.rotation.z=a;put(g,c,0,0,(o.h||.8)+.02)}return g};

const seam='#6f7475',Lp=(a,b,t)=>a+(b-a)*t,smooth=(pts,n=5,closed)=>new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(q[0],q[1],q[2]||0)),!!closed,'centripetal').getPoints(pts.length*n).map(v=>[v.x,v.y,v.z]);
const wire=(p,pts,r=.3,c=seam,closed)=>{const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(q[0]*S,q[1]*S,q[2]*S)),!!closed,'catmullrom',.05),pts.length*3,r*S,5,!!closed),k.mat(c,{roughness:.8}));o.castShadow=false;p.add(o);return o};
const shp=(o,hs=[])=>{const f=q=>new T.Path(q.map(p=>new T.Vector2(p[0]*S,p[1]*S))),s=new T.Shape(o.map(p=>new T.Vector2(p[0]*S,p[1]*S)));s.holes=hs.map(f);return s};
const slab=(o,hs,d,m)=>{const g=new T.ExtrudeGeometry(shp(o,hs),{depth:d*S,bevelEnabled:false});return k.mesh(g,m)};
/* polygon with rounded corners: [x,y,r] */
const rpoly=q=>{const p=[];q.forEach(([x,y,r],i)=>{const a=q[(i+q.length-1)%q.length],b=q[(i+1)%q.length],u=[a[0]-x,a[1]-y],v=[b[0]-x,b[1]-y],lu=Math.hypot(...u),lv=Math.hypot(...v),d=Math.min(r,lu/2,lv/2);if(!r)return p.push([x,y]);const s=[x+u[0]/lu*d,y+u[1]/lu*d],e=[x+v[0]/lv*d,y+v[1]/lv*d];for(let j=0;j<=6;j++){const t=j/6;p.push([(1-t)**2*s[0]+2*t*(1-t)*x+t*t*e[0],(1-t)**2*s[1]+2*t*(1-t)*y+t*t*e[1]])}});return p};
const alu=k.mat('#c9cdcf',{metalness:.75,roughness:.3}),stl=k.mat('#a9aeb0',{metalness:.8,roughness:.3}),blk2=k.mat('#17181a',{roughness:.45});

/* ================= base (does not turn) ================= */
const base=G(cam);
{/* round foot and column, one turned shape: [radius, height]; cut flat at the back (z = -69.5) */
 const prof=[[92.5,0],[92.5,9.8],[91.6,11.6],[90.5,12.3],[62.5,25.4],[60.8,26.6],[60,29.4],[58.6,45],[57.2,60],[55.4,78],[53.8,91],[51.6,104],[50.2,113],[49.2,115.4],[47.4,116.8],[45.5,117.2]],N=96;
 const sec=([r,y])=>{const p=[];for(let i=0;i<N;i++){const a=2*PI*i/N;const x=r*Math.sin(a);p.push([x,y,Math.max(y>12.4&&Math.abs(x)<57?-50:-69.5,r*Math.cos(a))])}return p};
 const b=loft(prof.map(sec),wht,{crease:24});base.add(b);k.part('base',b,{zoom:11,at:[0,60*S,57*S],n:[.3,0,1]});
 const nk=cyl(36.500,3,shade);nk.rotation.x=-PI/2;put(base,nk,0,117,0);
 /* block with the receptacle unit at the back: wider below than above */
 const tz=(z,s=1)=>{const q=rpoly([[-52.6*s,85,9],[-58.8*s,9.6,3],[58.8*s,9.6,3],[52.6*s,85,9]]);return q.map(([x,y])=>[x,y,z])};
 const bl=loft([-22,-48].map(z=>tz(z)),wht,{crease:30});base.add(bl);k.part('base',bl);
 const sh=slab(rpoly([[-52.6,85,9],[-58.8,9.6,3],[58.8,9.6,3],[52.6,85,9]]),[rpoly([[-42,76,5],[-46.5,16.5,5],[46.500,16.500,5],[42,76,5]])],21.500,wht);put(base,sh,0,0,-69.5);k.part('base',sh);
 /* red gasket and the four threaded holes around the opening */
 const ga=slab(rpoly([[-45.8,79.6,7],[-50.6,12.9,7],[50.600,12.900,7],[45.800,79.600,7]]),[rpoly([[-42.5,76.4,5],[-47,16.1,5],[47,16.100,5],[42.500,76.400,5]])],.7,k.mat('#b93417',{roughness:.7}));put(base,ga,0,0,-70.2);
 for(const [x,y] of [[48.4,79.6],[-48.4,79.6],[53.8,14.2],[-53.8,14.2]]){const c=cyl(2,.25,k.mat('#0b0c0d'));c.rotation.y=PI;put(base,c,x,y,-69.55)}
 /* guide pins beside the opening (photo) */
 for(const x of [50.8,-50.8]){const c=cyl(1.9,2.4,k.mat('#e9ebeb',{roughness:.4}),{top:1.6});c.rotation.y=PI;put(base,c,x,46.500,-69.5)}
 /* four bolts M8 on their bosses, 136 x 90 mm */
 const bg=G(base);for(const x of [68,-68])for(const z of [45,-45]){const g=G(bg,x,0,z);g.rotation.x=-PI/2;put(g,cyl(8.7,14.5,wht),0,0,9.8);put(g,cyl(6.6,1,alu),0,0,24.3);put(g,cyl(6.5,7.4,stl,{top:6.2}),0,0,25.3);const h=k.cyl(3.4*S,.2*S,k.mat('#0c0d0e'),{seg:6});put(g,h,0,0,32.6)}k.part('bolts',bg,{zoom:6,at:[68*S,30*S,45*S],n:[.5,.7,1]});
 /* underside: hollow ring and the four pockets of the drawing */
 const un=ring(66,64.5,.4,k.mat(seam));un.rotation.x=PI/2;put(base,un,0,-.05,0);const uc=cyl(64.5,.3,shade);uc.rotation.x=PI/2;put(base,uc,0,-.02,0);
 for(const [a,w] of [[0,.8],[PI/2,.37],[-PI/2,.37]]){const q=[];for(let i=0;i<=24;i++){const t=a-w+2*w*i/24;q.push([87*Math.sin(t),87*Math.cos(t)])}for(let i=24;i>=0;i--){const t=a-w+2*w*i/24;q.push([70*Math.sin(t),70*Math.cos(t)])}const m=slab(q,[],.4,k.mat('#8d9293',{roughness:.7}));m.rotation.x=PI/2;put(base,m,0,.1,0)}
 for(const x of [54,-54]){const c=ring(7,4.6,.5,stl);c.rotation.x=PI/2;put(base,c,x,0,-56.5)}}

/* receptacle unit: plate behind the opening, seen from behind. u to the right, v up. Drawing "Receptacle unit" on p. 22. */
{const f=G(base,0,47.5,-60);f.rotation.y=PI;const pm=k.mat('#b4babf',{roughness:.5,metalness:.35}),ik='#1d2022',LB=(s,x,y,h=2.3)=>put(f,txt(s,h,{color:ik}),x,y,.12);
 put(f,slab([[-46.700,-27.400],[-32,-27.400],[-30.6,-26],[-30.6,-23.200],[30.600,-23.200],[30.600,-26],[32,-27.400],[46.700,-27.400],[46.700,-24.5],[42.800,24.600],[42,26.6],[40,27.600],[-40,27.600],[-42,26.600],[-42.800,24.600],[-46.700,-24.500]],[],1.5,pm),0,0,-1.5);
 put(f,box(100,66,1,dk),0,-1,-9);put(f,box(60.6,.5,3,pm),0,-23.4,-1.4);put(f,box(61,7.2,.3,k.mat('#0c0d0e')),0,-27,-1.9);
 for(const [x,y] of [[-39.900,24.600],[39.900,24.600],[-43.700,-24.500],[43.700,-24.500]])scr(f,x,y,0,2.8,{hex:1,h:1.6,m:stl});
 for(const [x,y] of [[27.700,23.800],[19.600,17.600],[19.600,4.900],[27.700,-1.300]])scr(f,x,y,0,1.75,{h:.8,m:k.mat('#d5d8d9',{metalness:.6,roughness:.35})});
 /* LED */
 {const g=G(f,-33.800,14.500,0);g.add(cyl(3.5,.9,stl,{top:3.1}));put(g,cyl(1.7,.5,k.mat('#101112')),0,0,.9);const m=new T.MeshBasicMaterial({color:'#1f9a3c',toneMapped:false}),l=cyl(1.1,.9,dk);l.material=m;l.userData.ink=1;l.castShadow=false;put(g,l,0,0,1.1);k.part('led',g,{zoom:3.6});k.screens.push(s=>m.color.set(s.on===false?'#26392b':'#1f9a3c'))}
 /* toggle switch, up = START */
 {const g=G(f,-18.800,14.500,0);const hx=k.cyl(4.6*S,1.4*S,alu,{seg:6});hx.rotation.z=0;g.add(hx);put(g,cyl(3.1,2.6,alu),0,0,1.4);put(g,cyl(2.3,.2,dk),0,0,4);const L=G(g,0,0,3.4);put(L,cyl(1.1,7.5,alu,{top:1.4}),0,0,0);const tp=cyl(1.45,.5,alu,{top:1.1});put(L,tp,0,0,7.5);L.rotation.x=-.42;k.part('power',g,{zoom:3.6});k.screens.push(s=>{L.rotation.x=s.on===false?.42:-.42})}
 LB('START',-10.2,18,2.2);LB('STOP',-10.2,11.200,2.2);
 /* DC terminal block */
 {const g=G(f,-25.700,-.4,0);put(g,box(32.2,14,3.4,blk2),0,0,0);for(const x of [-15.4,-7.65,0,7.65,15.4])put(g,box(1.500,14.8,9,blk2),x,0,3);for(const x of [-11.5,-3.8,3.8,11.500]){put(g,box(5.8,10.5,.7,alu),x,0,2.6);scr(g,x,0,3,2.7,{h:1.7,m:stl})}k.part('dcin',g,{zoom:3.8})}
 LB('-',-29.6,-10.4,3);LB('+',-22,-10.4,3);
 /* AUX: 10-pole */
 {const g=G(f,3,11.500,0);g.add(cyl(7.1,1.2,stl));put(g,ring(6.1,4.7,4.4,alu),0,0,1);put(g,cyl(4.7,2.6,dk),0,0,1);for(let i=0;i<8;i++){const a=i/8*2*PI+.39;put(g,cyl(.38,.2,k.mat('#4a4d50')),3.1*Math.cos(a),3.1*Math.sin(a),3.6)}for(const x of [-1.1,1.1])put(g,cyl(.38,.2,k.mat('#4a4d50')),x,0,3.6);k.part('aux',g,{zoom:3.600})}LB('AUX',3,20.800);
 /* CONT.: 12-pole, pins as drawn */
 {const g=G(f,3,-10.500,0);g.add(cyl(10.1,1.4,stl));put(g,ring(8.6,7.6,6,alu),0,0,1.2);put(g,cyl(7.6,2.2,dk),0,0,1);put(g,box(.7,1.6,2.4,alu),7.2,0,3);for(const [x,y] of [[0,5.5],[-3.900,3.900],[3.900,3.900],[-1.850,1.850],[1.850,1.850],[-5.500,0],[5.500,0],[-1.850,-1.850],[1.850,-1.850],[-3.900,-3.900],[3.900,-3.900],[0,-5.500]])put(g,cyl(.45,2.6,gold),x,y,3);k.part('cont',g,{zoom:3.800})}LB('CONT.',3,1.900);
 /* SDI and SYNC, BNC */
 for(const [id,y,fl] of [['sdi',11.250,5.7],['sync',-12.500,6.500]]){const g=G(f,24.100,y,0);g.add(cyl(fl,1.3,stl));put(g,ring(4.8,4,9,alu),0,0,1.2);put(g,cyl(4,2,k.mat('#e4e4de',{roughness:.6})),0,0,1);put(g,ring(1.500,.8,4,k.mat('#e4e4de')),0,0,3);put(g,cyl(.55,4.500,gold),0,0,3);for(const s of [1,-1])put(g,box(1.1,1.900,2,alu),s*5.1,0,6.2);k.part(id,g,{zoom:3.600})}
 LB('SDI',24.100,20.800);LB('SYNC',21.900,-2.100)}

/* side panel with the WASHER and MIC terminals, at +x. u = -z in the drawing. */
{const f=G(base,48,0,0);f.rotation.y=PI/2;const P=rpoly([[-17,90,7],[13,90,7],[29.500,75.5,5],[29.500,27,0],[-17,27,0]]).map(([a,b])=>[-a,b]);
 const pd=slab(P,[],14,wht);f.add(pd);k.part('base',pd);const ip=slab(rpoly([[-15,88,6],[12,88,6],[27.6,74.5,5],[27.600,30.5,4],[-15,30.500,4]]).map(([a,b])=>[-a,b]),[],.9,k.mat('#cfd3d4',{roughness:.45,metalness:.25}));put(f,ip,0,0,14);
 for(const [u,y] of [[10.500,84],[-23.500,73],[-23.500,34],[10.500,34]])scr(f,u,y,14.900,2.400,{hex:1,h:2.600,m:stl});
 {const g=G(f,-3.700,74,14.900);g.add(cyl(5,5.500,alu));put(g,cyl(6.3,6.8,alu),0,0,5.500);for(let i=0;i<12;i++){const a=i/6*PI;put(g,box(1.1,1.1,6,stl),6.1*Math.cos(a),6.1*Math.sin(a),8.9)}put(g,cyl(2.8,1.800,stl),0,0,12.300);k.part('washer',g,{zoom:4.500})}
 {const g=G(f,-3.700,49,14.900);g.add(cyl(11,4,blk2));put(g,cyl(9,6,dk),0,0,4);put(g,cyl(10.700,6.6,blk2),0,0,9.500);for(let i=0;i<24;i++){const a=i/12*PI;put(g,box(1.2,1.2,6,blk2),10.4*Math.cos(a),10.4*Math.sin(a),12.8)}put(g,cyl(1.3,4,stl),0,0,16);put(g,cyl(3.2,1.700,stl),0,0,19);k.part('mic',g,{zoom:4.800})}
 const t=(s,y,h)=>put(f,txt(s,h,{color:'#1d2022'}),-3.700,y,15.05);t('WASHER',85.4,1.900);t('12V      500mA',82.300,1.7);t('MIC',64.800,1.900);t('12V      200mA',61.900,1.700);
 for(const y of [82.300,61.900]){put(f,box(3,.28,.05,k.mat('#1d2022')),-4.300,y+.45,15.05);for(const x of [-5.4,-4.3,-3.2])put(f,box(.7,.28,.05,k.mat('#1d2022')),x,y-.35,15.05)}}

/* waterproof unit with its connector (extra) */
{const c=G(base),b=G(c);const fr=slab(rpoly([[-52.600,84,6],[-58.800,8.500,4],[58.800,8.500,4],[52.600,84,6]]),[],6,wht);put(b,fr,0,0,-76);
 b.add(loft([-76,-121,-123.6,-125,-125.5].map((z,i)=>{const d=[0,0,.8,2.2,4][i];return rpoly([[-46.500+d,79-d,5],[-52+d,13.500+d,5],[52-d,13.500+d,5],[46.500-d,79-d,5]]).map(([x,y])=>[x,y,z])}),wht,{crease:34}));
 for(const [x,y] of [[48.400,79.600],[-48.400,79.600],[53.800,14.200],[-53.800,14.200]]){const g=G(b,x,y,-76);g.rotation.y=PI;put(g,cyl(3.700,4.300,stl),0,0,0);put(g,k.cyl(1.8*S,.1*S,k.mat('#0c0d0e'),{seg:6}),0,0,4.300)}
 k.part('cover',b,{zoom:9,az:PI-.6});
 const n=G(c,0,45.500,-125.500);n.rotation.y=PI;put(n,cyl(28,1.8,blk2),0,0,0);put(n,ring(26,20,39.5,blk2),0,0,1);put(n,cyl(20,.4,dk),0,0,8);for(const z of [12,24,36])put(n,ring(26.8,25,2,blk2),0,0,z);k.part('wpconn',n,{zoom:7,az:PI-.6});k.extra('cover',c)}

/* ================= pan-tilt head (turns around x = z = 0) ================= */
const turn=G(cam);
{/* plan of the head at a height: slightly round front and back, rounded corners. fr/bk = z at the middle of front and back. */
 const F=[[122,137.5],[130,138.5],[165,143],[200,147],[245,150],[300,149.2],[345,147.6]],B=[[122,100],[125,100.5],[160,105],[200,108.5],[245,110],[300,109.5],[348,108]],XL=[[122,56],[245,58],[345,57]],XR=[[122,71.6],[245,74.5],[340,73.6]];
 const plan=(y,s=0,c=5)=>{const xl=-at(XL,y)+s,xr=at(XR,y)-s,f=at(F,y)-s,b=at(B,y)-s,fz=x=>f-.0041*x*x,bz=x=>-(b-.0037*x*x),p=[];
  const cor=(x,z,sx,sz)=>{for(let i=0;i<=5;i++){const t=i/5*PI/2;p.push([x-sx*c+sx*c*Math.sin(t),z-sz*c+sz*c*Math.cos(t)])}},n=14;
  for(let i=0;i<=n;i++){const x=Lp(xl+c,xr-c,i/n);p.push([x,fz(x)])}cor(xr,fz(xr-c),1,1);for(let i=1;i<8;i++)p.push([xr,Lp(fz(xr-c)-c,bz(xr-c)+c,i/8)]);
  {const q=[];for(let i=0;i<=5;i++){const t=i/5*PI/2;q.push([xr-c+c*Math.cos(t),bz(xr-c)+c-c*Math.sin(t)])}p.push(...q)}
  for(let i=0;i<=n;i++){const x=Lp(xr-c,xl+c,i/n);p.push([x,bz(x)])}
  for(let i=0;i<=5;i++){const t=i/5*PI/2;p.push([xl+c-c*Math.sin(t),bz(xl+c)+c-c*Math.cos(t)])}for(let i=1;i<8;i++)p.push([xl,Lp(bz(xl+c)+c,fz(xl+c)-c,i/8)]);
  for(let i=0;i<=5;i++){const t=i/5*PI/2;p.push([xl+c-c*Math.cos(t),fz(xl+c)-c+c*Math.sin(t)])}return p};
 const bot=(x,z)=>120+.00058*z*z,sm=(x,z)=>344-.0012*x*x-.00044*z*z,top=(x,z)=>355.500-.00172*x*x-.00056*z*z;
 const ys=[0,.03,.1,.2,.35,.5,.65,.8,.92,1],ring3=(t,s=0,g=0)=>plan(Lp(121,344,t),s).map(([x,z])=>[x,Lp(bot(x,z),sm(x,z)-g,t),z]);
 const body=loft([ring3(0,3),ring3(.008,.8),...ys.map(t=>ring3(Math.max(.012,t)))],wht,{crease:26});turn.add(body);k.part('head',body,{zoom:13,at:[40*S,230*S,146*S],n:[.5,0,1]});
 /* dark gap and the domed top */
 const gp=loft([1,2.600].map(d=>plan(344,2.5).map(([x,z])=>[x,sm(x,z)-1.5+(d>1?4.500:0),z])),dk,{c0:0,c1:0});turn.add(gp);
 const cr=plan(345),cy=(s,dy)=>cr.map(([x,z])=>[x*s,(s>.995?0:0)+top(x*s,z*s)+dy,z*s]);
 const cap=loft([cr.map(([x,z])=>[x*.985,sm(x,z)+2,z*.985]),cr.map(([x,z])=>[x,sm(x,z)+2,z]),cr.map(([x,z])=>[x,top(x,z)-1.4,z]),cy(.994,-.3),cy(.98,0),cy(.8,0),cy(.6,0),cy(.4,0),cy(.2,0),cy(.05,0)],wht,{crease:30});turn.add(cap);k.part('head',cap);
 /* seam in the middle, all round */
 {const p=[];for(let i=0;i<=14;i++){const t=.012+.985*i/14,y=Lp(121,344,t);p.push([0,Lp(bot(0,at(F,y)),sm(0,at(F,y)),t),at(F,y)+.05])}wire(turn,p);const q=[];for(let i=0;i<=14;i++){const t=.012+.985*i/14,y=Lp(121,344,t);q.push([0,Lp(bot(0,at(B,y)),sm(0,at(B,y)),t),-at(B,y)-.05])}wire(turn,q);const r=[];for(let i=0;i<=16;i++){const z=Lp(-107,146,i/16);r.push([0,top(0,z)+.05,z])}wire(turn,r)}
 /* right side: long slot under the top edge, two cover screws */
 {const g=G(turn,73.900,0,0);g.rotation.y=PI/2;const q=[],c=u=>337.8-.00036*u*u-.004*u;for(let i=0;i<=24;i++){const u=Lp(-117,78,i/24);q.push([u,c(u)+2.300])}for(let i=24;i>=0;i--){const u=Lp(-117,78,i/24);q.push([u,c(u)-2.300])}put(g,slab(q,[],.35,dk),0,0,.3);
  for(const u of [-119,79.500]){put(g,ring(6.3,4.600,.6,shade),u,245,.3);put(g,cyl(4.600,.15,k.mat('#6d7172')),u,245,.5);scr(g,u,245,.6,3.2,{hex:1,h:.8,m:stl})}}
 /* 4K mark */
 {const z=at(F,153)-.0041*27*27,g=G(turn,27,153,z+.35);g.rotation.y=.22;g.rotation.x=.115;const c='#9a9fa1';put(g,txt('4K',7,{color:c}),0,-.2,.3);line(g,[[-8.200,-5],[8.200,-5],[8.200,5],[-8.200,5],[-8.200,-5]],.7,.3,c)}
 /* handle */
 const hp=smooth([[-15.500,350,-60],[-15.500,363,-59.500],[-15.500,373,-56],[-15.500,379.500,-48],[-15.500,383.5,-25],[-15.500,385.400,0],[-15.500,383.500,25],[-15.500,379.500,48],[-15.500,373,56],[-15.500,363,59.500],[-15.500,350,60]],4);
 const h=tube(turn,hp,4.1,alu);h.castShadow=true;k.part('handle',h,{zoom:8,at:[-15.5*S,385*S,0],n:[.4,.4,1]});for(const z of [-60,60]){const c=cyl(5,1.500,wht);c.rotation.x=-PI/2;put(turn,c,-15.500,350,z)}
 /* tilt shaft */
 const sf=cyl(36,6,shade);sf.rotation.y=-PI/2;put(turn,sf,-56,245,0)}

/* ================= camera housing (tilts around y = 245, z = 0) ================= */
const tilt=G(turn,0,245,0),H=G(tilt,0,-245,0);
{const O=[[-80,165],[-70,169],[-65,178],[-63,200],[-62,229],[-62,255],[-62.8,285],[-64.500,315],[-68,328],[-78,336.500],[-105,337],[-135,336],[-165,333],[-190,327.500],[-210,320],[-222,314.500],[-229.500,307],[-235,291],[-240,270],[-243,248],[-244,228],[-242.500,205],[-239,189],[-234,181],[-227,177],[-205,172],[-180,168],[-150,166],[-110,165]],
 I=[[-80,168],[-72,171],[-68.500,182],[-66.500,205],[-65.500,229],[-67,258],[-70,285],[-74,297],[-78,301.500],[-85,302.500],[-110,302.500],[-138,301.500],[-165,300],[-188,297.500],[-205,294.500],[-213,291],[-217,285],[-222,270],[-226,250],[-228,235],[-228.500,220],[-227,200],[-223.500,184],[-220,177.500],[-214,176],[-200,173.500],[-178,171],[-150,169],[-110,168]],
 so=smooth(O,4,1).slice(0,-1),si=smooth(I,4,1).slice(0,-1),FZ=[[165,137],[182,138],[205,147],[212,150],[245,163],[270,172],[300,183],[320,187],[333,189],[337,187]],zf=y=>at(FZ,y);
 /* back: the outline shrinks towards the outer edge, the top and the bottom */
 const Lk=[[137,0],[150,3],[165,11],[178,25],[188,45],[194,65],[198,84]],Tk=[[175,0],[182,7],[188,26],[193,45],[197,75],[198,88]],Bk=[[166,0],[180,6],[187,18],[192,35],[196,58],[198,82]],Rk=[[185,0],[192,2],[198,8]];
 const back=d=>{const l=at(Lk,d),t=at(Tk,d),b=at(Bk,d),r=at(Rk,d);return so.map(([x,y])=>[Lp(-244+l,-62-r,(x+244)/182),Lp(165+b,337-t,(y-165)/172),-d])};
 const rings=[198,197.3,196,194,191,188,184.500,181,178,174,170,165,158,150,143,137,131].map(back);
 for(const f of [0,.5,.8,.97])rings.push(so.map(([x,y])=>[x,y,Lp(80,zf(y)-2,f)]));rings.push(so.map(([x,y])=>[Lp(x,-153,.004),Lp(y,250,.004),zf(y)-.6]),so.map(([x,y])=>[Lp(x,-153,.014),Lp(y,250,.014),zf(y)]));
 const cl=so.map(([x,y],i)=>{const [a,b]=si[i];return [Lp(x,a,.3),Lp(y,b,.16),zf(y)-1]}),md=so.map(([x,y],i)=>{const [a,b]=si[i];return [Lp(x,a,.7),Lp(y,b,.62),Lp(zf(y),137,.35)]});
 rings.push(cl,md,si.map(([x,y])=>[x,y,137]));
 const sh=loft(rings,wht,{c1:0,crease:30});H.add(sh);k.part('housing',sh,{zoom:12,at:[-150*S,255*S,120*S],n:[-1,.3,1]});
 /* seams of the wrap-around cover, one screw at each corner */
 const nrmO=(z)=>so.filter(([x,y])=>!(x>-79&&y>250)&&!(y<200&&x>-176)&&x<-78).map(([x,y])=>{const c=[-150,250],l=Math.hypot(x-c[0],y-c[1]);return [x+(x-c[0])/l*.1,y+(y-c[1])/l*.1,z(y)]});
 const st=q=>{let i=q.findIndex((p,j)=>j&&Math.hypot(p[0]-q[j-1][0],p[1]-q[j-1][1])>40);return i>0?[...q.slice(i),...q.slice(0,i)]:q};
 wire(H,st(nrmO(()=>-131)),.35);wire(H,st(nrmO(y=>113+(y-165)*29/172)),.35);wire(H,[[-78,336.6,-131],[-78,336.600,0],[-78,336.600,142]],.35);wire(H,[[-175,167.300,-131],[-175,167.300,113]],.35);
 for(const [x,y,z,s] of [[-83.500,336.500,-124,1],[-83.500,336.500,134,1],[-181,168.400,-125,-1],[-181,168.400,106,-1]]){const g=G(H,x,y,z);g.rotation.x=-s*PI/2;put(g,cyl(4,.5,shade),0,0,0);scr(g,0,0,.4,2.900,{hex:1,h:2.700,m:stl})}
 /* slots in the back, 4 rows as in the side drawing */
 const rz=y=>y>245?198:198-at([[0,0],[25,1.500],[45,5],[53,7.500],[62,12]],245-y);for(const y of [226,215.500,204,192.500]){const g=G(H,-129.500,y,-rz(y)-.15);g.rotation.y=PI;g.rotation.x=-.13-(226-y)*.006;put(g,rb(65,3.4,1.500,1.6,dk,0),0,0,-.7)}
 /* white plate inside the hood, with the hole for the window */
 const hole=[[-181,281],[-76,281],[-76,208],[-181,208]];put(H,slab(si.map(([x,y])=>[x,y]),[hole],2,wht),0,0,135.200);wire(H,[[-192.500,171.500,137.300],[-192.500,283,137.300]],.3);
 /* black frame around the glass and the black cover above it */
 put(H,slab(rpoly([[-184.500,283,0],[-184.500,186,11],[-72.500,186,11],[-72.500,283,0]]),[hole],5.500,blk),0,0,137.100);
 const up=slab(rpoly([[-209.500,295,3],[-206,287,4],[-198,283.300,4],[-72.500,283.300,0],[-71.500,293,4],[-77,301.500,5],[-110,302.300,0],[-165,299.800,0],[-190,297.200,0]]),[],7.500,blk);put(H,up,0,0,137.100);k.part('wiper',up,{zoom:6.5,at:[-125*S,292*S,8*S],n:[-.1,.05,1]});
 for(const [x,y] of [[-172,289],[-101,287.700]])scr(H,x,y,144.600,1.900,{h:.8,m:stl});for(const [x,y] of [[-172,196],[-85,196]])scr(H,x,y,142.600,2.500,{h:.9,m:stl});
 {const w=G(H),b=slab(rpoly([[-190,297,0],[-160,293.600,0],[-150,292.500,0],[-92,288,0],[-85,285.800,0],[-78,290,3],[-77.500,298,4],[-86,301,3],[-97,298.800,0],[-130,301,0],[-165,299.300,0]]),[],10,blk2);put(w,b,0,0,147);for(const [x,y,r] of [[-92,295,3],[-85,295,3.6],[-82,289,3]])put(w,(()=>{const g=new T.Group;g.add(cyl(r,2.500,alu,{top:r*.9}));put(g,k.cyl(r*.5*S,.1*S,k.mat('#3a3d3f'),{seg:6}),0,0,2.500);return g})(),x,y,157);
  put(w,box(1.4,34,1,blk2),-85,317,158);k.part('wiper',w,{zoom:6.500})}
 /* recess and lens. The depth is judged by eye from the maker's photo. */
 const wl=k.mat('#060607',{roughness:.9});put(H,box(108,76,1,wl),-128.500,244.500,84);for(const [x,y,a,b] of [[-181.500,244.500,1,74],[-75.500,244.500,1,74],[-128.500,281.500,106,1],[-128.500,207.500,106,1]])put(H,box(a,b,52,wl),x,y,110);
 for(const [d,q,c] of [[46,30,'#1c1e20'],[42,27,'#151719']])put(H,frame(d*2,q*2+8,1.400,3,1,k.mat(c)),-128.500,244.500,q+70);
 const L=G(H,-128,252,104);put(L,k.tube(26*S,26*S,23.500*S,26*S,k.mat('#141517',{roughness:.4})),0,0,-4);for(const [r,z] of [[23.500,9],[19.500,5],[16,1]])put(L,k.tube(r*S,r*S,(r-3.5)*S,3*S,k.mat('#0a0b0c',{roughness:.3})),0,0,z);put(L,cyl(23,.3,'#020304'),0,0,-3);
 const dome=(r,c,h,o)=>{const Q=(r*r+h*h)/(2*h),q=new T.SphereGeometry(Q*S,48,24,0,2*PI,0,Math.asin(Math.min(1,r/Q)));q.rotateX(PI/2);q.translate(0,0,(h-Q)*S);const m=k.mesh(q,k.mat(c,{metalness:.2,roughness:.04,transparent:true,...o}));m.castShadow=false;return m};
 put(L,dome(10,'#7a4a86',3,{opacity:.6}),0,0,4);put(L,dome(15.500,'#2a7b6d',4,{opacity:.5}),0,0,7);put(L,dome(22.500,'#3b4f7c',6,{opacity:.42}),0,0,9);k.part('lens',L,{zoom:7,n:[0,0,1]});
 const gl=box(105,73,.8,k.mat('#20282b',{transparent:true,opacity:.2,roughness:.05,metalness:.1}));gl.castShadow=false;put(H,gl,-128.500,244.500,139);k.part('window',gl,{zoom:8,at:[-160*S,-25*S,140*S],n:[-.2,0,1]})}
/* the practice screen moves the camera */
k.screens.push(s=>{turn.rotation.y=(s.pan||0)*PI/180;tilt.rotation.x=-(s.tilt||0)*PI/180});
};
