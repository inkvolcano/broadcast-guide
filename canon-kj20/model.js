/* Canon KJ20x8.2B, versions IRSD, KRSD and KTS: 3D model. All sizes are in mm. Barrel, rings, extender housing and hood are measured in the size drawings of the manual BT1-D044-A (PDF p. 18, 19) and the KTS drawing of BT1-B011-A (PDF p. 4).
   The drive units have the same outline as those of the KJ13x6B (compared line by line), so their code comes from ../canon-kj13/model.js. Colours follow the maker's photo of the IRSD.
   Scale: 1 unit = 16.7 mm (S = 0.06 units per mm). s = distance in front of the lens mount face (z), h = height above the lens axis (y), u = distance from the axis towards the drive unit (x = -u).
   Made by canon-work/kj20-source/mk.py from body.js and the KJ13 model: edit there. */
window.CKJ20_BUILD=(k,model='irsd')=>{
const T=k.T,S=.06,PI=Math.PI,KTS=model=='kts',IR=model=='irsd',deg=PI/180;
const M={he:IR?247.1:220.9};
const blk=k.mat('#1b1d1f',{roughness:.5,metalness:.3}),blk2=k.mat('#121315',{roughness:.6,metalness:.2}),dk=k.mat('#050506',{roughness:.8}),dru=k.mat('#1b1d1e',{roughness:.96,metalness:0}),dr2=k.mat('#141617',{roughness:.94,metalness:0}),rub=k.mat('#242628',{roughness:.82,metalness:.02}),rb2=k.mat('#101113',{roughness:.75}),btn=k.mat('#1a1b1d',{roughness:.6}),glo=new T.MeshPhongMaterial({color:'#0b0c0d',shininess:50,specular:'#1c1f21'}),
 sil=k.mat('#c3c8ca',{metalness:.85,roughness:.28}),nik=k.mat('#3a3d3f',{metalness:.6,roughness:.4}),blu=k.mat('#5f74a8',{roughness:.6}),grn=k.mat('#12a02a',{roughness:.4}),ora='#e8743c',ink='#e9ecec',gold='#d8c169';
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
const cam=G(k.scene,0,-4,-(M.he/2-6)),pt=(id,ob,x)=>k.part(id,ob,{...x,zoom:x.zoom<6?x.zoom*1.4:x.zoom*1.15});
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
/* ================= mount ================= */
const E=IR?26.2:0;/* the IRSD carries its rings 26.2 mm further from the mount, behind an extender housing */
const bar=G(cam),rear=G(bar),up2=G(bar,0,0,E),gry=k.mat('#2b2d2f',{roughness:.72,metalness:.05}),tl=IR?9:8.5;
turn(rear,[[-tl,14.6],[-tl,16.1],[-tl+.4,16.5],[-2,16.5]],blk2);turn(rear,[[-6,0],[-6,14.2],[-tl,14.6]],dk);
{const g=new T.SphereGeometry(30*S,40,16,0,2*PI,0,Math.asin(13.4/30));g.rotateX(-PI/2);const gl=k.mesh(g,k.mat('#1b2226',{roughness:.08,metalness:.5}));put(rear,gl,0,0,-7.4+26.9)}
turn(rear,[[-2,16.5],[-2,20.6],[-1.6,21],[0,21],[0,25.3],[2.1,25.3],[2.2,24.8]],blk);
turn(rear,[[-.05,16.6],[-.05,24.9]],sil,90);
const flan=G(rear);for(const [a,b] of [[108,192],[-12,72],[229,311]]){turn(flan,[[-.4,25],[-.4,26.6],[0,27],[1.7,27],[2,26.6],[2,25]],sil,40,a*deg,b*deg);for(const e of [a,b]){const q=C(flan,.85,e,25.9);put(q,box(.1,2,2.2,sil),0,0,0)}}
pt('mount',flan,{zoom:5,n:[.35,.1,-1],at:[1.3,1,0]});
/* seven cross-head screws on a circle, read from the rear view */
for(const [u,h] of [[19.3,-9],[18.4,10.6],[5.5,20.4],[-5.4,20.4],[-18.4,10.6],[-19.2,-9],[0,-21.3]])scr(F(rear,-u,h,-.2,[-1,0,0],[0,1,0]),0,0,0,2.1);
{const p=F(rear,0,23,0,[-1,0,0],[0,1,0]);p.add(cyl(1.6,2.4,sil,{top:1.3}));pt('pin',p,{zoom:4,n:[-.1,.25,-1]})}
const mr=G(rear),fb=G(rear);let lever;
const cross=(p,c='#07080a')=>{line(p,[[-1.5,0],[1.5,0]],.35,.09,c);line(p,[[0,-1.5],[0,1.5]],.35,.09,c)};
if(IR){
/* ================= IRSD: macro ring, flange-back clamp, extender housing (size drawing, PDF p. 18) ================= */
turn(rear,[[2.2,24.8],[10.1,24.8],[10.3,24.2],[10.7,24.2],[10.8,25.2],[12.4,25.4],[12.6,29.6]],blk);
turn(mr,[[12.6,29.4],[12.6,29.8],[13,30.1],[20.2,30.1],[20.6,29.7],[20.6,27.4]],blk2);
{const mb=C(mr,16.9,63.8,29.7);put(mb,rb(16.4,7.8,2.8,.8,blk2,.35),0,0,0);for(const x of [-6.6,5.8])scr(mb,x,0,2.8,1.4);
 for(const x of [-4.6,-3.4,2.2,3.6])put(mb,rb(.7,7.6,1.3,.25,blk2,.15),x,0,2.5);
 const b=G(mb,-1,0,2.6);b.add(cyl(2.6,2,btn,{top:2.4}));{const t=txt('M',2.6,{color:'#f0b43a'});t.rotation.z=-PI/2;put(b,t,0,0,2.06)};
 const w=C(mr,18.4,93,30.1);put(w,txt('MACRO',2.3),0,0,.1);const a=C(mr,15.2,93,30.1);line(a,[[-6,0],[6,0],[3.6,1.4]],.35,.1);
 const c=C(mr,17,-12.6,30.1);c.add(cyl(1.75,.3,nik));const q=box(.35,3,.1,'#050506');q.rotation.z=.25;put(c,q,0,0,.32);
 pt('macroring',mr,{zoom:5,n:[.7,.45,-.5],at:[1.8,0,1.02]});pt('macrobtn',b,{zoom:3.6})}
/* the clamp on the side of the drive unit and its long screw */
turn(fb,[[20.6,26.2],[20.6,26.9],[21,27],[21.6,27],[21.7,25.7],[23,25.7],[23.1,25.2],[23.6,25.2]],blk);
turn(fb,[[13.8,29.9],[13.8,30.7],[14.2,31],[20.4,31],[20.8,30.6],[20.8,29.9]],blk2,50,118*deg,178*deg);
{const ax=F(fb,-32.6,0,17.2,[0,0,-1],[-1,.12,0]);for(const z of [-.4,4.6])put(ax,rb(7.4,7.6,3.2,1.6,blk2,.4),0,-1.2,z);put(ax,cyl(2.3,9,sil),0,0,7);
 const kn=G(ax,0,0,15.6);put(kn,cyl(2.6,1.8,blk2,{top:3.6}),0,0,-1.8);kn.add(cyl(3.6,13,blk2,{seg:28}));for(let i=0;i<26;i++){const a=i/26*2*PI,b=box(.5,.6,12.4,blk2);b.rotation.z=a;put(kn,b,3.6*Math.cos(a),3.6*Math.sin(a),6.5)}put(kn,cyl(3.4,2,sil,{top:2.9}),0,0,13);
 pt('fblock',kn,{zoom:4,n:[-1,.35,-.5],at:[0,0,.4],press:[0,0,0]})}
pt('fbring',fb,{zoom:5,n:[-.5,.8,-.6],at:[-1.2,1.35,1.2]});
/* round body: narrow behind, wider at the front */
turn(rear,[[20.6,24],[23.6,24.2],[23.7,25.9],[24.6,26.2],[56.2,26.7],[60.4,32.2],[60.6,32.4],[64.9,32.4],[65,32]],blk);
/* side towards the drive unit, 30.4 mm from the axis at most */
{const sec=(s,d)=>{const p=[];for(let i=0;i<=20;i++){const a=(100+i/20*160)*deg,q=Math.abs(a/deg-180)/80,r=26.3+(4.1-d)*(1-smooth(.35,1,q));p.push([r*Math.cos(a),r*Math.sin(a),s])}for(let i=0;i<=12;i++){const a=(260-i/12*160)*deg;p.push([20*Math.cos(a),20*Math.sin(a),s])}return p};
 rear.add(loft([sec(24.7,.9),sec(25.5,0),sec(56,0),sec(60,-.8)],blk,{crease:34}))}
for(const [a] of [[52.5],[99.8],[134.5]]){const g=C(rear,58.2,a,29.45);g.rotateX(-.92);const o=G(g);o.scale.x=1.1;o.add(ring(2,1.5,.15,blk2));o.add(cyl(1.55,.06,dk))}
{const c=C(rear,26.6,113.5,27.1);line(c,[[-4.4,-1.95],[4.4,-1.95],[4.4,1.95],[-4.4,1.95],[-4.4,-1.95]],.22,.1);put(c,txt('F.B',2.4),0,0,.12)}
/* housing of the 2x element: outline from the rear view, u to the drive unit and h up */
const lob=[[-34.6,12.3],[-36.4,11.2],[-38.6,8.2],[-39.9,3],[-41.3,-12],[-42.1,-25],[-42.1,-33],[-41.2,-38.6],[-38.6,-43.4],[-34,-47.6],[-28.4,-51.4],[-22,-53],[-14.6,-52],[-8,-49.4],[-1.2,-46.1],[5.4,-41.2],[13,-34.1],[17,-28.6],[14,-20],[4,-24],[-8,-22],[-20,-12],[-24,2]],
 mL=[-22,-22],ins=(p,d)=>p.map(([u,h],i)=>{if(i>17)return[u,h];const l=Math.hypot(u-mL[0],h-mL[1]);return[u-(u-mL[0])/l*d,h-(h-mL[1])/l*d]});
const bx=G(rear);{const rs=[[24.9,2.2],[25.2,1.3],[26,.8],[62.6,0],[63.8,.3],[64.6,1.6]].map(([s,d])=>ins(lob,d).map(([u,h])=>[-u,h,s]));const b=loft(rs,blk,{crease:34});bx.add(b);
 /* end cover with its two screws and the lever sign */
 const e=F(bx,0,0,24.95,[-1,0,0],[0,1,0]),cv=[[-34.6,-9],[-37.6,-9.6],[-39.4,-13],[-40.4,-25],[-40.3,-33],[-38.8,-38.4],[-35.4,-42.8],[-30.8,-46.6],[-25.4,-50],[-20.6,-51],[-14.6,-50.2],[-7.4,-46.9],[-1.2,-44],[4.8,-39.3],[11.4,-32.8],[14.4,-28.3],[13.8,-26.6],[6,-27.2],[-26,-14],[-28,-11.4]];
 const q=T.ShapeUtils.area(cv.map(p=>new T.Vector2(...p)))<0?cv.slice().reverse():cv;put(e,plate(q,.35,blk2,.08),0,0,-.2);
 for(const [u,h] of [[-35.9,-15.5],[0,-39.7]])scr(e,u,h,.15,1.3);
 const m=G(e,-28.5,-21,.18);/* sign: a lever that turns up to 1x and down to 2x */m.add(ring(1.7,1.4,.05,ink));m.add(cyl(.7,.05,ink));line(m,[[-1.4,.5],[-4.8,1.8],[-5.4,1],[-4.9,-.2],[-1.6,-.4]],.24,.05);
 line(m,[[-3.4,3.4],[-1.6,5],[-2.2,3.4]],.28,.05);line(m,[[-5.2,-1.6],[-5.9,-4.6],[-4.8,-3.4]],.28,.05);
 {const t=txt('1x',2.1);t.rotation.z=PI/2;put(m,t,.2,5.9,.08);const v=txt('2x',2.1);v.rotation.z=PI/2;put(m,v,-6,-6.6,.08)}
 /* sign plate on the outside: a raised panel and the long HDGC plate */
 const sf=h=>at(lob.slice(0,9).map(([u,h])=>[h,u]).reverse(),h),OF=(h,s)=>{const d=(sf(h+2)-sf(h-2))/4;return F(bx,-sf(h),h,s,[d>0?-0:0,0,-1],[-d,1,0])};
 {const o=OF(-1,44.6);put(o,plate([[-17.2,-9],[17.4,-9],[17.4,6.6],[12,11.8],[-17.2,11.8]],.5,blk2,.3),0,0,-.1);
  const n=OF(-13.8,44.6);n.add(plate(rr(16.1,2.5,1),.35,dk,.08));line(n,[...rr(16.1,2.5,1),rr(16.1,2.5,1)[0]],.18,.42,'#5a6062');put(n,txt('HDGC',2.7),0,0,.48)}
 pt('extbox',b,{zoom:7,n:[1,-.1,-.45],at:[40*S,-20*S,45*S]})}
/* small stop block on the ring in front */
put(rear,box(4,5,3.1,blk2),-21,34,63.4);
/* the lever: a bow around the body with a head that lies over the housing */
{const L=G(rear),bow=[];for(let i=0;i<=16;i++){const a=(-16+i/16*46)*deg;bow.push([29.4*Math.cos(a),29.4*Math.sin(a)])}const o=bow.slice().reverse().map(([x,y])=>[x/29.4*32.8,y/29.4*32.8]);
 const q=[...bow,...o];if(T.ShapeUtils.area(q.map(p=>new T.Vector2(...p)))<0)q.reverse();put(L,plate(q,2.6,blk2,.3),0,0,21.4);
 const H=F(L,34,13.4,21,[0,0,1],[1,.42,0]);/* x to the front, y outwards */
 const hd=[[-1.4,4.4,5.8,.2],[1,5.4,7.2,-1],[4,5.6,7.6,-1.2],[9.6,5.2,7.4,1.2],[11.6,4.4,6.2,2]].map(([s,w,t,b])=>rr(1,1,.45,5).map(([x,y])=>{const Y=b+(y+1)/2*(t-b);return [31.6+Y*.92-x*w*.66*.42,12.2+Y*.42+x*w*.66,21.2+s]}));
 L.add(loft(hd,rub,{crease:40}));line(C(L,26,24,40.6),[[-2.2,-3.6],[2.2,-3.6]],.01,-3);
 lever=L;pt('extl',L,{zoom:4.4,n:[.8,.35,-.6],at:[36*S,13*S,25*S]})}
}else{
/* ================= KRSD and KTS: macro ring and flange-back ring (size drawing, PDF p. 19) ================= */
turn(rear,[[2.2,24.8],[7.2,24.7],[7.4,23.7],[7.9,23.7],[8,24.8],[10.2,24.95]],blk);
turn(mr,[[10.2,24.95],[14.1,29],[14.3,29.2],[22.2,29.3],[22.4,28.4]],blk);
/* pockets between the ribs of the cone */
for(let i=0;i<8;i++){const a=(i*45+22.5)*deg;turn(mr,[[10.3,24.98],[10.3,25.08],[13.7,28.72],[13.7,28.6]],dk,16,a-19*deg,a+19*deg);turn(mr,[[10.4,24.7],[10.4,25.3],[13.6,25.3],[13.6,24.7]],blk2,16,a-19*deg,a+19*deg)}
{const mb=C(mr,19.3,20,29.1),q=rr(5.6,7.8,1.2);mb.rotateZ(PI/2);put(mb,rb(11.2,15.2,3.6,1,blk2,.4),0,0,0);const b=G(mb,-.4,0,3.4);b.add(frame(8.2,11.2,.5,.5,.4,dk));b.add(rb(7.1,10,1,.4,btn,.2));{const t=txt('M',3.4,{color:'#f0b43a'});t.rotation.z=PI;put(b,t,0,0,1.06)}
 const w=C(mr,19.5,90.4,29.3);put(w,txt('MACRO',2.5),0,0,.12);const a=C(mr,16,89.3,29.3);line(a,[[-6.4,0],[6.4,0],[4.4,1.3]],.35,.12);
 /* ribbed finger grip below, block beside the drive unit */
 const t=C(mr,18.6,-90,28.8);put(t,rb(6.2,7.2,3.4,1.4,blk2,.5),0,0,0);for(let i=-3;i<=3;i++)put(t,box(.35,6.4,.3,rb2),i*.9,0,3.5-Math.abs(i)*.09);
 const v=C(mr,18.7,149,28.9);put(v,rb(8.4,8.6,1.5,.7,blk2,.3),0,0,0);scr(v,0,0,1.5,1.7);
 pt('macroring',mr,{zoom:5,n:[.7,.45,-.5],at:[1.5,1.1,1.1]});pt('macrobtn',b,{zoom:3.6})}
turn(fb,[[22.4,28.3],[23,28.3],[23.1,29.3],[24.1,30.4],[32.3,30.8],[32.7,31.4],[33.3,32.2],[34.7,32.4],[34.8,31.3]],blk);
line(C(fb,33.8,45,32.4),[[0,-.7],[0,.7]],.5,.06);
{const c=C(fb,28.5,-20,30.4);c.add(cyl(2.2,1,sil));const kn=G(c,0,0,.8);kn.add(cyl(4.2,3.2,blk2,{top:4.3,seg:32}));for(let i=0;i<30;i++){const a=i/30*2*PI,b=box(.4,.45,2.6,blk2);b.rotation.z=a;put(kn,b,4.25*Math.cos(a),4.25*Math.sin(a),1.6)}put(kn,cyl(3.7,.25,blk2),0,0,3.2);
 pt('fbring',fb,{zoom:5,n:[.6,.6,-.6],at:[1.2,1.4,1.72]});pt('fblock',kn,{zoom:4,n:[1,-.1,-.4],press:[0,0,0]})}
}
/* ================= rings: positions along the lens for the KRSD and KTS; the group moves up2 for the IRSD ================= */
const rS=33.7;
turn(up2,[[34.9,31.4],[35.1,31.4],[35.2,32.3],[39.9,32.4],[40,32.5],[46.6,32.5]],blk);
/* figures: name@height above the axis in mm, turned into an angle on the ring */
const fig=(p,list,s,h,col)=>{const A={};for(const q of list.split(' ')){const [t,x]=q.split('@'),a=Math.asin(x/rS)/deg;A[t]=a;put(C(p,s,a,rS),txt(t,h,{color:col||ink}),0,0,.12)}return A};
const irr=G(up2);turn(irr,[[46.6,32.4],[46.7,33.4],[50.8,33.7],[50.9,32.6]],blk);gear(irr,51,54.3,33.4,34.7,190,rb2,.12);turn(irr,[[50.7,33.5],[50.7,34.4],[51.2,34.5]],rb2);
const iA=fig(irr,'C@-19.8 16@-11.3 11@-6 8@-.7 5.6@4.7 4@10.1 2.8@15.1 1.9@21.3',49.1,2.5);
pt('iris',irr,{zoom:5,n:[1,.4,-.1],at:[2,.3,52*S]});
turn(up2,[[54.3,32],[54.4,33.6],[58.2,33.6],[58.3,32]],blk);line(C(up2,56.3,45,33.6),[[0,-1.8],[0,1.8]],.5,.08);scr(C(up2,56.3,-14.8,33.5),0,0,0,1.5);scr(C(up2,56.3,104.9,33.5),0,0,0,1.5);
const zr=G(up2);turn(zr,[[58.3,32],[58.4,33.6],[64.2,33.6],[64.3,32.5]],blk);gear(zr,64.9,75.7,33.9,35,146,rb2,.15);turn(zr,[[64.2,33.5],[64.3,34.8],[65,34.9]],rb2);turn(zr,[[75.6,33.9],[75.7,33.6],[77.7,33.6],[77.8,32]],blk);
const zA=fig(zr,'8.2@-23.5 20@-6.2 40@5.1 80@13.7 164@23.7',61.4,3);
{const c=C(zr,71.1,-24.9,35);put(c,cyl(2.5,.12,blk2),0,0,0);put(c,cyl(1.9,.08,dk),0,0,.1)}
pt('zoomring',zr,{zoom:5,n:[1,.35,0],at:[2,.3,62*S]});
{const v=C(zr,71.1,-60,34.6);v.add(cyl(3,1.6,blk2,{top:2.6}));v.add(cyl(2.45,9.4,sil));put(v,cyl(2.6,1.2,btn,{top:3.5}),0,0,8.4);for(let i=0;i<4;i++){put(v,cyl(3.6,1,btn,{seg:32}),0,0,9.6+i*1.3);put(v,cyl(3.25,.4,dk),0,0,10.55+i*1.3)}put(v,cyl(3.6,1.4,btn,{top:3.2}),0,0,14.4);
 pt('zoomlever',v,{zoom:4,n:[.75,0,.1],at:[0,0,.7]})}
/* fixed band with the focus index, two screws and a hole */
turn(up2,[[77.9,32],[78,33.8],[78.3,34],[85.9,34],[86.1,33.7],[86.2,32]],blk);
{turn(up2,[[78.5,34],[78.5,34.7],[85.6,34.7],[85.6,34]],blk2,40,-39.5*deg,39.5*deg);line(C(up2,82,45,34),[[0,-3.8],[0,3.8]],.55,.08);for(const a of [-30,31])scr(C(up2,82,a,34.6),0,0,.05,2);const c=C(up2,82,0,34.7);c.add(ring(2.5,2,.15,blk));put(c,cyl(2,.05,dk),0,0,.03);
 const e=C(up2,82,-74.5,34);e.add(ring(1.6,1.3,.1,blk2));e.add(cyl(1.3,.05,dk))}
/* focus ring */
const fr=G(up2);turn(fr,[[86.2,32],[86.3,33.2],[88,33.6],[95,33.6],[95.1,32.5]],blk);
const fA=fig(fr,'4.5@-21.9 6@-10.5 8@-.6 12@9.1 20@16 50@21.6 ft@28.3',93.2,2.7),mA=fig(fr,'1.0@-32.2 1.3@-23.7 1.7@-12.4 2.5@.2 4@10.1 7@17.4 ∞@26.1 m@29.2',90,2.6,ora);
gear(fr,95.1,108.5,34,35,190,rb2,.12);
{const P=[[108.4,35.2],[109.6,36.7],[110.4,37.1],[112,37.6],[114.5,38.6],[116.2,39.9],[117.6,41.5],[118.8,43],[119.6,43.9],[121,44.7],[123,45.2],[125,45.5],[151,45.5],[153.5,45.3],[155.2,44.8],[156.2,44.4],[157.3,44.1],[157.7,43.7]];
 /* 30 pockets, 12 degrees apart, rounded in front and open towards the camera, each with a slim raised rib */
 const h=(s,t)=>{let x=((t/deg)%12+12)%12-6;x=Math.abs(x);const R=at(P,s),w=x*deg*R,W=R*6*deg-1.15,e0=Math.max(0,s-150.4)/3.6,ww=W*Math.sqrt(Math.max(0,1-e0*e0));if(s>154.1||s<110.4)return 0;
  const pk=smooth(ww+.25,ww-.35,w)||0,dp=1-smooth(ww-.45,ww+.25,w),en=smooth(110.4,111.2,s),bar2=smooth(121.4,122,s)*(1-smooth(124.4,125,s)),rw=.62*Math.min(1,Math.max(0,Math.min(s-125.9,149-s)/4)),rib=rw>0?(1-smooth(rw*.6,rw+.25,w)):0;
  return -dp*en*(1.15-.35*bar2-.8*rib)};
 relief(fr,P,108.4,121,30,30*22,h,rub);relief(fr,P,121,157.7,92,30*22,h,rub);turn(fr,[[108.4,33],[108.4,35.2]],rub);turn(fr,[[157.7,43.7],[157.7,41.2]],rub)}
pt('focus',fr,{zoom:9,n:[1,.35,.1],at:[2.4,.8,136*S]});
/* front barrel with the green ring in its groove */
turn(up2,[[157.6,41.2],[158,41.3],[158.1,43.6],[158.8,44.4],[160.2,44.4],[160.3,44],[161.1,44],[161.2,44.4],[162.7,44.4],[163.5,43.95],[164.6,43.55],[166.2,43.4],[166.4,43.6],[166.8,43.9],[168.7,43.9],[169,43.7],[169.1,42.5],[173.9,42.5],[174.5,42],[175.5,42],[176,42.5],[181.3,42.5],[181.8,42],[181.8,41.3]],blk,144);
turn(up2,[[160.35,43.9],[160.4,44.3],[161,44.3],[161.05,43.9]],grn,144);
dot(C(up2,168.1,90,43.92),0,0,.55,.04);
/* ================= glass ================= */
{const g=37.7,z0=171,R=g*2.1,H=R-Math.sqrt(R*R-g*g);turn(up2,[[181.8,41.4],[179,41],[176.6,41],[176.5,40.4],[174.6,40.3],[174.6,39.2],[z0-H,39.2],[z0-H,g],[z0-H-4.2,g]],blk2,120);for(const a of [0,90,180,270])put(G(up2,39.7*Math.cos(a*deg),39.7*Math.sin(a*deg),174.6),cyl(.5,.15,dk),0,0,0);
 const gg=new T.SphereGeometry(R*S,64,24,0,2*PI,0,Math.asin(g/R));gg.rotateX(PI/2);const front=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#05070a',roughness:.05,metalness:.1,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.58}));put(up2,front,0,0,z0-R);
 const inn=G(up2);for(let i=0;i<7;i++){const r=g*(1-.085*i),q=z0-H-4-i*5;turn(inn,[[q,r],[q-5,r-.4],[q-5,g*(1-.085*(i+1))-.3]],k.mat(['#0c0c0f','#08090b'][i%2],{roughness:.7}),72)}
 const g2=new T.SphereGeometry(g*1.1*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);put(inn,k.mesh(g2,k.mat('#18301f',{roughness:.12,metalness:.35})),0,0,z0-H-42-g);turn(inn,[[z0-H-39,g*.41],[z0-H-43,g*.41]],dk,48);turn(inn,[[z0-H-43,g*.3],[z0-H-43,g*.6]],dk,48);
 pt('front',front,{zoom:9,n:[.35,.12,1]})}
/* ================= hood: a round collar that opens into a rounded rectangle, 122 x 102 mm ================= */
const hood=G(up2);{const hm=k.mat('#1f2122',{roughness:.78,metalness:.02}),hi=k.mat('#0c0d0e',{roughness:.88}),N=288,s0=181,s1=220.9;
 const Hw=[[181,49],[183,50.8],[194.6,60.3],[196,60.6],[218,61],[219,60.4],[220.9,59.2]],Hh=[[181,49],[182.4,50],[183.6,50.4],[196,50.6],[218,51],[219,50.5],[220.9,50.1]],rc=s=>49+(11-49)*Math.pow(smooth(181,195,s),.6);
 /* the sides bow outwards by 2.1 and 3.2 mm at the front, as in the front view */
 const bw=(t,s,d=0)=>{const f=smooth(182,194,s),W=at(Hw,s)-d,H=at(Hh,s)-d,r=Math.max(4,Math.min(rc(s),H,W)-d*.5),c=Math.abs(Math.cos(t)),e=Math.abs(Math.sin(t));let R=1e9,w=W,h=H;for(let n=0;n<4;n++){R=Math.min(w/Math.max(c,1e-6),h/Math.max(e,1e-6));const x=R*c,y=R*e;w=W-2.1*f*Math.min(1,y/(H-r+1))**2;h=H-3.2*f*Math.min(1,x/(W-r+1))**2}
  const x=R*c,y=R*e,a=w-r,b=h-r;if(x>a&&y>b){const m=a*c+b*e;R=m+Math.sqrt(Math.max(0,m*m-(a*a+b*b-r*r)))}return R};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[R,s]=f(t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const ob=k.mesh(g,m);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;ob.material.shadowSide=T.BackSide;hood.add(ob);return ob};
 turn(hood,[[169.1,43.4],[169.3,44],[170.2,45.2],[171.4,45.6],[173.6,45.6],[174.6,46.2],[177.4,48.8],[178.4,49],[181,49]],hm,144);
 const rows=[];for(let i=0;i<=40;i++){const s=s0+(220.3-s0)*Math.pow(i/40,1.2);rows.push(t=>[bw(t,s),s])}grid(rows,hm);
 grid([t=>[bw(t,220.3),220.3],t=>[bw(t,220.9,.3),220.8],t=>[bw(t,220.9,.8),220.9],t=>[bw(t,220.9,2.2),220.9],t=>[bw(t,220.9,2.8),220.4]],hm);
 {const q=[],n=46;for(let i=0;i<=n;i++){const s=220.4+(184.5-220.4)*i/n;q.push(t=>[bw(t,s,3)+(i%2?.35:0),s])}grid(q,hi);grid([q[n],t=>[46.6,182],t=>[45.4,182],t=>[42.7,181]],hi)}
 /* boss for the knob on the drive unit side */
 {const s=[[43,8],[46,8],[49.4,7.4],[50,6.4]].map(([r,w])=>rr(w,5.9,2,5).map(([x,y])=>[-r,x,175.1+y]));hood.add(loft(s,hm,{crease:40}))}
 dot(C(hood,171.8,90,45.62),0,0,.8,.05);
 const kg=C(hood,175,180,49),kn=G(kg);kn.add(cyl(1.4,3,sil));put(kn,cyl(2.6,1,blk2,{top:3.5}),0,0,1.6);put(kn,cyl(3.5,5.6,blk2),0,0,2.6);for(let i=0;i<22;i++){const a=i/22*2*PI,b=box(.5,.5,5.2,blk2);b.rotation.z=a;put(kn,b,3.5*Math.cos(a),3.5*Math.sin(a),5.4)}put(kn,cyl(3.5,1,blk2,{top:2.6}),0,0,8.2);
 pt('hood',hood,{zoom:14,n:[.5,.2,1],at:[59*S,0,208*S]});pt('hoodknob',kn,{zoom:4,n:[-.4,.3,.6],at:[0,0,.5]});k.extra('hood',hood,true)}
/* ================= shared: domes, frames, cables ================= */
const drv=G(up2,0,0,KTS?-1.4:-1.5),dz=k.mat('#111214',{roughness:.7});
const dome=(p,r,m,h=1.5)=>{const q=[];for(let i=0;i<=12;i++){const t=i/12*PI/2;q.push(new T.Vector2(Math.max(.0001,r*Math.sin(t))*S,(h*Math.cos(t)+.7)*S))}q.push(new T.Vector2(r*S,0));const g=new T.LatheGeometry(q,48);g.rotateX(PI/2);const ob=k.mesh(g,m);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;p.add(ob);return ob};
const seat=(p,r)=>{put(p,cyl(r+.9,.3,dz),0,0,-.1);p.add(ring(r+1.7,r+.8,.4,dr2))};
/* print laid on the curved case: each point of the text is dropped onto the surface below it */
const rcst=new T.Raycaster,lay=t=>{const w=t.geometry.parameters.width,h=t.geometry.parameters.height,g=new T.PlaneGeometry(w,h,28,8),P=g.attributes.position,ob=[];drv.updateWorldMatrix(true,true);drv.traverse(m=>{if(m.isMesh&&!m.userData.ink)ob.push(m)});
 const d=new T.Vector3(0,0,-1).transformDirection(t.matrixWorld),v=new T.Vector3;for(let i=0;i<P.count;i++){v.set(P.getX(i),P.getY(i),4*S).applyMatrix4(t.matrixWorld);rcst.set(v,d);rcst.far=9*S;const q=rcst.intersectObjects(ob,false)[0];P.setZ(i,q?4*S-q.distance+.1*S:0)}t.geometry=g;t.position.z=Math.max(t.position.z,0);return t};
const up=(p,s,h,x,y,c)=>{const t=txt(s,h,{color:c||ink});put(p,t,x,y,.12);return lay(t)};
const RF=(u,h,s)=>F(drv,-u,h,s,[-1,0,0],[0,1,0]);
/* cable with a round plug, as drawn on p. 7; pins: 'holes' or 'pins' */
const cable=(id,pth,pins)=>{const cb=G(drv);tube(cb,pth,3,rub);put(F(cb,...pth[0],[-1,0,0],[0,1,0]),cyl(3.9,3,rb2),0,0,2);
 const a=pth.at(-2),b=pth.at(-1),d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),n=d.map(v=>v/l),pl=F(cb,b[0],b[1],b[2],[1,0,0],[0,-n[2],n[1]]);put(pl,cyl(4,8,rb2,{top:5.4}),0,0,-1);for(let i=0;i<6;i++)put(pl,cyl(6.6-(i%2)*.7,2,rb2),0,0,6.6+i*2);put(pl,cyl(7.2,10,blk2),0,0,18.6);for(let i=0;i<24;i++){const t=i/24*2*PI,q=box(1,1,8,blk2);q.rotation.z=t;put(pl,q,7.3*Math.cos(t),7.3*Math.sin(t),23.4)}
 put(pl,ring(6.4,5.7,1.6,sil),0,0,28.4);put(pl,cyl(5.7,.3,dz),0,0,28.5);
 pt(id,cb,{zoom:11,n:[-.6,.35,-1],at:[b[0]*S,b[1]*S,b[2]*S]});return pl};
/* print between two measured ends */
const fit=(p,z,s,x0,x1,y,h)=>{const t=txt(s,h);t.scale.x*=(x1-x0)*S/(t.geometry.parameters.width*t.scale.x);put(p,t,(x0+x1)/2,y,z)};
let amK,zkn,dip=[];const swK={};
if(!KTS){
/* ================= KRSD: case lofted through cross-sections measured in the top, side, front and rear drawing ================= */
const Tu0=[[27.4,42.7],[87,42.7],[98.6,45.5],[109.5,50.4],[125,55.8],[130,60.5],[145,65.9],[165,66.7],[170.3,67.4]],Tum=[[27.4,43.6],[29.7,46],[34.4,52.2],[37,57],[39,61.5],[39.5,91.6],[40.6,92.5],[76,92.4],[109.5,91],[130,88.4],[145.8,85.1],[156,82.2],[163.4,79.6],[168.6,75.5],[170.3,71.4]],
 Tht=[[27.4,33.7],[40,34.3],[55,34],[66,32.4],[78,30],[90,27.8],[102,25.5],[114,23],[128,16],[134,13],[140,9],[146,4],[155,-7],[161,-15],[166,-26],[168,-31],[170.3,-37]],Tbo=[[27.4,-26],[29,-26.5],[33,-35],[38.8,-43],[48,-50],[57,-54],[66,-55.5],[93,-56],[98.5,-56.2],[111,-54],[129.5,-51.2],[136,-52.8],[147,-50.7],[160.6,-48.5],[164,-45.7],[167,-42.8],[170.3,-41]],
 AB=[[0,.955],[.02,.99],[.05,1],[.15,1],[.29,.992],[.43,.98],[.54,.966],[.62,.948],[.73,.92],[.82,.89],[.88,.85],[.93,.78],[.965,.7],[.985,.62],[1,.5],[.995,.42],[.965,.33],[.92,.24],[.845,.16],[.75,.093],[.63,.045],[.51,.015],[.4,.003],[.27,0],[.05,0],[0,.02]];
const cut=s=>s>94.2&&s<134.2,sec=(s,d=0)=>{const a=at(Tu0,s)+d,b=at(Tum,s)-d,H=at(Tht,s)-d,B=at(Tbo,s)+d;return AB.map(([p,q])=>{let h=B+q*(H-B);if(cut(s)&&p<=.51)h=Math.max(h,-43.6);return [-(a+p*(b-a)),h,s]})};
const ss=[27.4,28,29,29.7,31,33,34.4,36,37,38,39,39.5,39.9,40.6,44,48,52,57,62,66,72,78,84,90,94.1,94.3,98.6,104,109.5,114,118,122,126,130,134.1,134.3,137,140,143,146,149,152,155,158,161,163.4,166,168,169.4,170.3];
{const b=loft(ss.map((s,i)=>i==0||i==ss.length-1?sec(s,.7):sec(s)),dru,{crease:33});drv.add(b);pt('drive',b,{zoom:8,n:[-1,.35,-.1],at:[-91*S,-8*S,100*S]});
 /* seam between case and base */
 tube(drv,[[-42.6,34.1,40],[-42.6,33.9,60]],.25,dk);}
/* height of the top face, and a frame that lies on it: x away from the lens, y to the front */
const topH=(s,u)=>{const p=sec(s).slice(1,16);for(let i=1;i<p.length;i++)if(-p[i][0]>=u){const f=(u+p[i-1][0])/(p[i-1][0]-p[i][0]||1);return p[i-1][1]+f*(p[i][1]-p[i-1][1])}return p.at(-1)[1]};
const TF=(s,u,nm)=>{const e=2,a=(topH(s,u+e)-topH(s,u-e))/(2*e),b=(topH(s+e,u)-topH(s-e,u))/(2*e);return nm?F(drv,-u,topH(s,u),s,[0,-b,-1],[-1,a,0]):F(drv,-u,topH(s,u),s,[-1,a,0],[0,b,1])};
/* hand rest at the rear, with the slot for the strap */
{const q=[[80,39.2,72,20,-39.5],[88,38.6,72,14.7,-37],[93,38.4,70,11.2,-35],[96,38.2,67,9,-34.6],[100,38,63.4,6.1,-34.2],[105,37.7,61.2,2.5,-33.4],[109,37.5,59.7,-.4,-25.6],[114,37.1,56,-4,-16.2],[116.4,37.2,53.4,-5.8,-12],[117.4,38,51,-7,-9.4]];
 drv.add(loft(q.map(([u,a,b,t,o])=>[[a+1,o],[a,o+1],[a,t-1],[a+1,t],[b-1.4,t],[b,t-1.4],[b,o+1.4],[b-1.4,o]].map(([s,h])=>[-u,h,s])),dru,{crease:32}));
 const f=RF(103.8,-20.5,37.7),g=G(f);g.rotation.z=Math.atan2(-14,-7);put(g,plate(rr(8.6,2.4,2.3),.3,dk,.03),0,0,-.05)}
/* base between case and lens, hollow around the lens */
{const arc=[];const a0=Math.atan2(27,23),a1=Math.atan2(-28.2,19.6);for(let i=0;i<=14;i++){const a=a0+(a1-a0)*i/14;arc.push([35.4*Math.cos(a),35.4*Math.sin(a)])}
 const full=(s,d=0)=>{const B=at(Tbo,s)+d;return [[43.2,33.8-d],[40.9,33.4-d],[23+d,27.2-d],...arc.map(([u,h])=>[u+d*.7,Math.max(h,B)]),[36.8,Math.max(-46+d,B)],[40.3,Math.max(-55.2+d,B)],[43.2,Math.max(-55.2+d,B)]].map(([u,h])=>[-u,h,s])};
 drv.add(loft([27.4,28,29,31,33,36,38.8,43,48,52,57,62,66,72.6,73.2].map((s,i,a)=>full(s,i==0||i==a.length-1?.6:0)),dru,{crease:34}));
 const low=arc.filter(([u,h])=>h<-6),lo=(s,d=0)=>[[43.2,-6-d],[34.9,-6-d],...low.map(([u,h])=>[u+d,h]),[36.8,-46+d],[40.3,-55.2+d],[50,-55.8+d],[50,-6-d]].map(([u,h])=>[-u,h,s]);drv.add(loft([lo(73,0),lo(93.6,0),lo(94.2,.6)],dru,{crease:34}));
 /* arm on top that holds the band of the lens */
 const ih=u=>Math.sqrt(Math.max(0,35.6*35.6-u*u));drv.add(loft([[14.2,78.6,90.6,32.8],[14.8,77.8,91.3,33.4],[20,76.8,92.6,33],[28,75,95.4,31.7],[36,73.2,99,30.8],[43.4,72,104,31]].map(([u,a,b,t])=>[[a+.8,ih(u)-(u>25?4:0)],[a,ih(u)+.6-(u>25?4:0)],[a,t-.8],[a+.8,t],[b-.8,t],[b,t-.8],[b,ih(u)+.6-(u>25?4:0)],[b-.8,ih(u)-(u>25?4:0)]].map(([s,h])=>[-u,h,s])),dru,{crease:34}));
 const g=F(drv,-26.6,32.02,83.4,[-1,.16,0],[0,0,1]);put(g,plate([[-6.4,-4.4],[-3,-5],[6,-6],[8.4,-4],[8.4,4],[6,6],[-3,5],[-6.4,4.4]],.12,dz,.02),0,0,-.02);scr(g,0,0,.1,3)}
/* zoom motor and gear housing between case and lens */
{const m2=k.mat('#17181a',{roughness:.9});
 drv.add(loft([[96,0],[97,1],[131,1],[138,.96]].map(([s,f],i)=>[[45.6,-8.2],[60,-8.2],[62,-10],[62,-28],[60,-30],[47.2,-30],[45.6,-28.4]].map(([u,h])=>[-(i==3?60-(60-u)*.1:u),h-(i==0?.6*Math.sign(h+19):0),s])),m2,{crease:34}));
 put(drv,rb(17,15.6,10,2,m2,.6),-41.5,-35.8,94);put(drv,cyl(8,13,m2),-44.5,-32,104);put(drv,rb(9,8,24,1.4,m2,.5),-52,-37,104);}
/* tab at the front with the strap slot */
{drv.add(loft([[-19,60,64.6,152,164],[-24,57.6,65.6,151.6,167],[-32,55.4,67,151.4,169],[-38,54,68.4,151.6,170],[-44,53.8,68.4,152,170],[-47.6,54.4,68,153,168.6],[-48.8,56,67,154.6,166]].map(([h,a,b,c,d])=>[[a+1.4,c],[a,c+1.4],[a,d-3],[a+3,d],[b-1,d],[b,d-1],[b,c+1],[b-1,c]].map(([u,s])=>[-u,h,s])),dru,{crease:36}));
 put(F(drv,-53.75,-41,160,[0,0,1],[0,1,0]),plate(rr(2,5.4,1.8),.2,dk,.02),0,0,0)}
/* ---- top face ---- */
const knob=(id,s,u,r,m,h)=>{const g=TF(s,u);seat(g,r);const b=G(g);dome(b,r,m||btn,h);pt(id,b,{zoom:3.4});return g};
up(TF(58.6,59.6),'RET',2.9,0,0);knob('ret',58.7,70.5,4.4);up(TF(77.6,59.4),'W',3,0,0);up(TF(103.4,59.4),'T',3,0,0);
for(const [s,u,r] of [[90.8,58.7,1.8],[98.3,50.7,2.9]]){const g=TF(s,u);put(g,cyl(r+.5,.12,dz),0,0,0);scr(g,0,0,.05,r)}
{const g=TF(68.6,48.7,1);put(g,plate([[-22.8,-3],[-22.8,3],[-20.8,4.9],[18.4,4.9],[20.4,3.4],[22.8,-1.4],[22.8,-4],[21.8,-4.9],[-20.8,-4.9]].reverse(),.35,dr2,.1),0,0,.02);line(g,[[-12.7,-4.6],[-12.7,4.6]],.3,.42);fit(g,.46,'HDGC',-21.6,-13.4,0,2.4);fit(g,.46,'KJ20×8.2B',-9.4,3.9,0,2.3);fit(g,.46,IR?'IRSD':'KRSD',5.6,11.8,0,2.3);fit(g,.46,'20 ×',13.7,20.5,0,2.8);pt('model',g,{zoom:5})}
{const g=TF(90,70),R=G(g);put(g,plate(rr(8,24.4,2),.25,dz,.05),0,0,.05);const pf=[[-23.6,.2],[-23.6,7],[-22.8,9.2],[-20.6,9.6],[-13.4,6.4],[-6,5.2],[0,4.9],[6,5.2],[13.4,6.4],[20.6,9.6],[22.8,9.2],[23.6,7],[23.6,.2]];
 const sh=(w,d,e)=>pf.map(([y,z])=>[w,y*(1-d/40),Math.max(.2,z-(z>1?e:0))]);R.add(loft([sh(-7.5,1.6,2),sh(-7.2,.7,1),sh(-6.2,.2,.3),sh(-4.8,0,0),sh(4.8,0,0),sh(6.2,.2,.3),sh(7.2,.7,1),sh(7.5,1.6,2)],rb2,{crease:40}));for(const e of [-1,1])for(let i=0;i<5;i++){const y=e*(15+i*1.25),z=at(pf.slice(3,10).map(p=>[p[0],p[1]]),y);put(R,box(9.6,.35,.35,dk),0,y,z+.05)}
 pt('rocker',R,{zoom:5,n:[-.25,-.25,1],at:[0,0,.6]})}
{const g=TF(121.8,71.4);put(g,plate(rr(11.4,4.9,1.4),.25,dz,.05),0,0,0);g.add(frame(23.6,10.6,.5,.7,1.6,dr2));scr(g,-9.4,0,.2,1.5);
 amK=G(g,1.6,0,.2);amK.add(loft([[-9.2,.3],[-9.2,1],[-8.6,1.5],[-3.6,1.6],[3,1.9],[6.6,3.2],[8.4,3],[9.2,1.6]].map(([x,z])=>[[x,-4.3,0],[x,4.3,0],[x,4.3,z-.4],[x,3.9,z],[x,-3.9,z],[x,-4.3,z-.4]]),rb2,{crease:25}));for(const x of [-3.2,-1.2])put(amK,box(1.1,7.4,.7,rb2),x,0,1.8);put(amK,box(.5,3.6,.1,ink),-6.6,2.3,1.62);
 pt('am',amK,{zoom:3.6});for(const [n,u] of [['A',63.3],['M',66.7]])up(g,n,2.5,u-71.4,7.4);dot(g,63.7-71.4,5.7,.42,.1);dot(g,66.3-71.4,5.7,.42,.1)}
knob('irisb',133.9,72.4,4.1);up(TF(141.6,73.2),'IRIS',2.6,0,0);
/* cover with the iris gain trimmer and the DIP switches */
{const s=153.4,u=73.6,e=5,f=F(drv,-u,topH(s,u)+.15,s,[1,(topH(s,u-3)-topH(s,u+3))/6,0],[0,topH(s-e,u)-topH(s+e,u),-2*e]);
 /* outline and print traced from the front view on p. 21 */
 const cvr=[[3.3,13.4],[4.6,13.2],[5.6,12.4],[5.9,10.8],[5.9,-9.6],[4.9,-11.5],[2.7,-12.9],[0,-13.4],[-1.6,-12.9],[-3.8,-11.4],[-5,-9.3],[-5.7,-5.5],[-5.9,7.6],[-5.4,8.9],[-4.5,10],[1.1,12.4]];
 const c=G(f);c.add(plate(cvr,.8,gry,.25));const lt=(...a)=>fit(c,.92,...a);
 lt('I.G.',-1.9,2.3,8.8,2.5);line(c,[[-4.4,6.5],[4.8,6.5]],.3,.9);
 lt('Shtl',-4.1,-1,4.6,1.9);lt('RET→Shtl',-4.1,3.8,1.8,1.9);lt('VTR→Shtl',-4.1,3.8,-3.8,1.9);lt('SPARE',-4.1,.9,-9.3,1.9);
 [4.6,-1,-6.5,-9.3].forEach((y,i)=>{put(c,cyl(.9,.06,ink),2,y,.86);const t=txt(String(i+1),1.4,{color:'#33383a'});put(c,t,2,y,.95);lt('ON',2.95,4.9,y,1.9)});
 k.extra('cap',c,true);pt('capk',c,{zoom:4.4});
 const o=G(f);o.add(plate(cvr,.15,dz,.03));
 const tr=G(o,.6,8,.1);tr.add(cyl(2,1,k.mat('#d9dcd6',{roughness:.6})));line(tr,[[-1.3,0],[1.3,0]],.45,1.06,'#33383a');line(tr,[[0,-1.3],[0,1.3]],.45,1.06,'#33383a');pt('ig',tr,{zoom:3.4});
 const db=G(o,.8,-2,.1);db.add(rb(6.4,12.4,1.4,.4,k.mat('#26292b'),.1));for(let i=0;i<4;i++){const y=4.4-i*2.9;put(db,box(4,1.8,.2,'#0a0b0c'),.6,y,1.42);const w=box(1.8,1.6,.8,'#e6e8e6');put(db,w,1.6,y,1.7);dip.push(w);put(db,txt(String(i+1),1.7),-2.4,y,1.5)}pt('dip',db,{zoom:4});
 {/* turned over at the top, as in the picture on p. 14 */const l=G(o,0,13.6,.8);l.rotation.x=-150*deg;put(l,plate(cvr,.8,gry,.25),0,-13.4,0)}k.extra('cap',o)}
/* ---- rear face: VTR, Shtl and the rubber patches ---- */
{/* the rear face curves away here, so the button stands on a low round foot */const v=F(drv,-63.8,-7.1,37.9,[-1,0,.185],[0,1,0]);put(v,cyl(9.3,3,dr2),0,0,-2.95);seat(v,7.6);const b=G(v);dome(b,7.4,btn,1.6);pt('vtr',b,{zoom:3.6});const t=RF(63.4,6.4,39.2);put(t,txt('VTR',2.9),0,0,.12);lay(t.children[0]);
 const h=RF(96.3,-10,38);seat(h,5.4);const c=G(h);dome(c,5.2,btn,1.4);put(c,cyl(1.1,.12,dk),0,0,2.06);pt('shtl',c,{zoom:3.4});put(RF(92.9,-22.5,38.3),txt('Shtl',2.9),0,0,.12);
 for(const [u,x] of [[85.4,743],[81.6,737],[77.7,733]]){const g=RF(u,(667-x)/8.43,39);const r=plate(rr(1.45,7.4,1.4),.7,dr2,.2);r.rotation.z=-5*deg;g.add(r)}
 const o=RF(0,0,39),pd=[[400,765],[430,655],[470,565],[525,550],[575,512],[612,462],[640,448],[662,470],[656,500],[620,558],[565,650],[532,770],[515,781],[412,781]].map(([X,Y])=>[(1250-Y)/8.43,(667-X)/8.43]);if(T.ShapeUtils.area(pd.map(p=>new T.Vector2(...p)))<0)pd.reverse();o.add(plate(pd,.5,gry,.15));
 const e=F(drv,-49.7,24,32.7,[-.83,0,.56],[0,1,0]);put(e,plate(rr(6.2,7.8,2.4),.5,gry,.15),0,0,-.1);
 scr(RF(38.2,24,27.4),0,0,0,2.4);scr(RF(37.6,-25.4,28.6),0,0,0,2.4);scr(RF(31.2,-20,27.4),0,0,0,3.2)}
cable('cable',[[-37.7,-10.8,30],[-37.7,-10.8,14],[-38.4,-12.4,0],[-41,-19,-14],[-44,-30,-24],[-46,-42,-30]],'pins');
/* ---- slope towards the lens: change-over knob and its print; two fixing feet ---- */
const FF=(s,h)=>{const lowr=h<-46,u=lowr?36.8+(h+46)/-9.2*3.5:19.6+(h+28.2)/-17.8*17.2,t=lowr?[3.5,-9.2]:[17.2,-17.8],l=Math.hypot(...t);return F(drv,-u,h,s,[0,0,-1],[t[0]/l,-t[1]/l,0])};
{const g=FF(62.5,-37.3);g.add(cyl(10.6,.35,dz));zkn=G(g,0,0,.2);zkn.add(cyl(9.1,3.4,rb2,{top:8.6}));dot(zkn,-5.6,0,.8,3.45,'#9aa2a4');
 zkn.add(loft([[2.6,0],[7.4,0],[8.2,.8]].map(([z,e])=>[[-2.4+e,0],[-1.6+e,-2.8+e],[1,-3.7+e],[10.6,-3.9+e],[13.6-e,-2],[13.6-e,2],[10.6,3.9-e],[1,3.7-e],[-1.6+e,2.8-e]].map(([x,y])=>[x,y,z])),rb2,{crease:36}));line(zkn,[[10.6,0],[13,0]],.9,8.3,'#c9ced0');pt('zoomk',zkn,{zoom:4.6});
 const l=FF(45,-39.4);const w=5.4,q=1.6;line(l,[[-w,-q],[w,-q],[w,q],[-w,q],[-w,-q]],.3,.1);put(l,txt('ZOOM',2.3),0,0,.12);put(FF(54.5,-49.6),txt('MANU.',2.2),0,0,.12);put(FF(71.3,-49.6),txt('SERVO',2.2),0,0,.12);
 for(const s of [43.8,83.6]){const f=F(drv,-22.6,-31.2,s,[0,0,-1],[.72,.69,0]);put(f,rb(8.4,9.4,6,3,dru,.5),0,1.4,-4.2);scr(f,0,2,1.8,2.7)}}
/* ---- underside: connector for a zoom controller, under its cap ---- */
{const g=F(drv,-56.3,-43.6,106.3,[0,0,-1],[1,0,0]);g.add(cyl(8.6,2.2,sil));put(g,cyl(8.2,7,rb2),0,0,2.2);put(g,cyl(9.3,1.2,rb2,{top:8.8}),0,0,9.2);put(g,ring(9.3,8.1,.7,rb2),0,0,8.5);put(g,txt('ZOOM',.01),0,0,-5);pt('remz',g,{zoom:4.6,at:[0,0,10*S]})}
/* ---- lens side: MEMO switch ---- */
{put(drv,rb(5,18,14,1.6,dru,.5),-63.4,-28.5,144);const g=F(drv,-60.8,-28,147,[0,0,-1],[0,1,0]);g.add(cyl(4.6,.8,rb2));const b=G(g,0,0,.7);b.add(cyl(2.6,1.6,btn,{top:2.2}));put(b,ring(1.3,.9,.12,dr2),0,0,1.6);pt('memo',b,{zoom:4,n:[.2,-1,.8]})}
}
else{
/* ================= KTS: square motor unit, s 23 to 118 ================= */
const cov=[[40.6,39.95],[60.4,39.7],[63,38.6],[65.2,36.6],[66.2,34.4],[67.2,24],[68,10],[68.2,0],[68,-10],[67.2,-24],[66.2,-34.4],[65.2,-36.6],[63,-38.6],[60.4,-39.7],[40.6,-39.95]],bas=[[40.2,-39.95],[22,-39.6],[20.3,-38.6],[14.8,-31],[14.7,-29.6]],bar1=[];
{const a0=Math.atan2(-31.4,17),a1=Math.atan2(30.4,19);for(let i=0;i<=16;i++){const a=a0+(a1-a0)*i/16;bar1.push([35.5*Math.cos(a),35.5*Math.sin(a)])}}
const low=[...bas,...bar1,[17.7,28.3],[25.8,39.3],[40.2,39.95]],mid=[45,0],shr=(p,d,m)=>p.map(([u,h])=>{const l=Math.hypot(u-m[0],h-m[1]);return [u-(u-m[0])/l*d,h-(h-m[1])/l*d]});
const L2=(p,m)=>[[23,2],[23.5,.8],[24.8,0],[116.2,0],[117.5,.8],[118,2]].map(([s,d])=>shr(p,d,m).map(([u,h])=>[-u,h,s]));
{const b=loft(L2(cov,[54,0]),dru,{crease:36});drv.add(b);const c=loft(L2(low,[34,0]),dru,{crease:36});drv.add(c);put(drv,box(.9,78.6,92.4,dz),-40.4,0,70.5);
 pt('drive',b,{zoom:8,n:[-1,.35,-.1],at:[-68*S,0,70*S]})}
/* seam that steps outwards, four screws, a hole and the arm with its screw: on both the underside (p. 22) and the upper side (p. 7) */
for(const e of [-1,1]){const g=F(drv,-40.4,e*39.98,70.5,[0,0,-e],[-1,0,0]),q=[[-47,0],[-26.4,0],[-22.8,9.6],[-21,10.8],[21,10.8],[22.8,9.6],[26.4,0],[47,0]];
 if(e<0){put(g,plate([[-26,.4],[26,.4],[22.4,10],[21,10.8],[-21,10.8],[-22.4,10]],.18,dru,.03),0,0,0);line(g,q,.4,.2,'#050606');for(const s of [94.8,50])for(const u of [31.9,46.9])scr(g,s-70.5,u-40.4,u>40?.2:.02,2.1);const h=G(g,100-70.5,24.8-40.4,.02);h.add(ring(3.7,3.3,.12,dr2));h.add(cyl(3.3,.05,dk));}
 else line(g,[[-47,0],[47,0]],.4,.05,'#050606');
 const a=G(g,(83.5-70.5)*-e,21.8-40.4,0);put(a,plate(rr(3.4,8,3.3),.14,dz,.03),0,1.6,0);scr(a,0,0,.1,2.7)}
/* cover print: reads towards the front, as on p. 22 */
{const g=F(drv,-68.25,0,70.3,[0,0,1],[0,1,0]);put(g,plate(rr(37.7,6.4,.9),.3,dr2,.06),0,0,-.1);line(g,[[-22.4,-6],[-22.4,6]],.35,.26);fit(g,.3,'HDGC',-36.2,-24.2,0,3.6);fit(g,.3,'KJ20×8.2B  KTS',-15.1,15.1,0,3.4);fit(g,.3,'20 ×',24.9,34,0,4.4);pt('model',g,{zoom:7})}
/* front: the three A/M switches and the iris gain trimmer */
{const g=F(drv,-57.9,0,118,[0,-1,0],[1,0,0]);/* x points down, y towards the lens */
 put(g,plate(rr(16.5,4,3.9),1.2,k.mat('#0c0d0e',{roughness:.4}),.2),-16.5,0,0);
 for(const [id,h,n] of [['swf',27,'F'],['swz',16.6,'Z'],['swi',6,'I']]){const w=G(g,-h,0,1.2);put(w,rb(8,5.4,.5,.4,k.mat('#2a2d2f'),.1),0,0,0);const kb=G(w,2,0,.5);kb.add(rb(3.2,3.6,1.6,.3,k.mat('#d9dcda',{roughness:.6}),.15));swK[id]=kb;pt(id,w,{zoom:4});
  for(const [t,x] of [['M',-2],['A',2]])up(g,t,2.1,-h+x,5.9);line(g,[[-h-.7,5.9],[-h+.7,5.9]],.3,.12);const b=[-h,9.3];line(g,[[b[0]-1.7,b[1]-1.7],[b[0]+1.7,b[1]-1.7],[b[0]+1.7,b[1]+1.7],[b[0]-1.7,b[1]+1.7],[b[0]-1.7,b[1]-1.7]],.25,.12);const t=up(g,n,2.4,...b);}
 const ig=G(g,30,2.7,0);const c=G(ig);c.add(cyl(4,.9,gry));put(c,txt('I.G.',2.2),0,0,.95);k.extra('cap',c,true);pt('capk',c,{zoom:4});const o=G(ig);o.add(cyl(4,.12,dk));const tr=G(o,0,0,.1);tr.add(cyl(2.2,.6,k.mat('#d9dcd6',{roughness:.6})));line(tr,[[-1.5,0],[1.5,0]],.5,.66,'#33383a');line(tr,[[0,-1.5],[0,1.5]],.5,.66,'#33383a');k.extra('cap',o);pt('ig',tr,{zoom:3.6});
 up(g,'IRIS GAIN',2.4,23.2,0).rotation.z=0;g.children.at(-1).position.set(30*S,9.4*S,.12*S);
 for(const h of [33.5,-33.4])scr(G(g,-h,13.6,0),0,0,0,2)}
/* rear: window with the two cables */
{const w=RF(50,11.9,22.95);put(w,plate([[-10.3,-15],[8.6,-15.6],[10,-14.2],[10,14.2],[8.6,15.6],[-10.3,15.2]],.25,dk,.03),0,0,0);
 for(const h of [18.8,4.8]){const b=RF(51.1,h,22.9);put(b,rb(14.4,13,1.8,1.2,rb2,.4),0,0,0)}
 put(RF(51,30.4,23),txt('CONT.',2.7),0,0,.12);put(RF(51.6,-6.4,23),txt('CAM.',2.7),0,0,.12);for(const h of [33.4,-33.4])scr(RF(44.1,h,23),0,0,0,2.2);scr(RF(31,-20,23),0,0,0,2.9);
 cable('contc',[[-51,18.8,22],[-51,18.8,8],[-54,15,-6],[-60,3,-16],[-65,-12,-22],[-68,-24,-26]],'holes');cable('camc',[[-51,4.8,22],[-51,4.8,8],[-49,1,-6],[-48,-12,-16],[-47,-26,-22],[-47,-38,-26]],'pins')}
}
/* ================= hand strap (KRSD): drawn after the sketches on p. 6 of the manual ================= */
if(!KTS){const strap=G(drv,0,2.4,-3.6);strap.scale.z=.923;{const web=k.mat('#141516',{roughness:.95}),wv=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,64,64);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#d8d8d8':'#1c1c1c';g.beginPath();g.ellipse(i*8+4,j*8+4,3.7,2.7,0,0,7);g.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();web.bumpMap=wv;web.bumpScale=.03;web.side=T.DoubleSide;web.shadowSide=T.BackSide;
 const lea=k.mat('#1b1c1e',{roughness:.7});lea.side=T.DoubleSide;lea.shadowSide=T.BackSide;
 /* a band along points [s, u, y], w wide in height */
 const band=(q,w,th,m,uk=4)=>{const P=new T.CatmullRomCurve3(q.map(([s,u,y])=>new T.Vector3(-u*S,y*S,s*S)),false,'catmullrom',.4).getPoints(q.length*8),v=[],uv=[],ix=[];let L=0;P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=b.clone().sub(a).normalize(),n=new T.Vector3(0,1,0).cross(t).normalize().multiplyScalar(th*S/2),h=new T.Vector3().crossVectors(t,n).normalize().multiplyScalar(w*S/2);if(h.y<0)h.negate();if(i)L+=p.distanceTo(P[i-1]);
   [[1,1],[-1,1],[-1,-1],[1,-1],[1,1]].forEach(([c,d],j)=>{const r=p.clone().addScaledVector(n,d*(n.x>0?-1:1)*1).addScaledVector(h,c);v.push(r.x,r.y,r.z);uv.push(L/S/uk,j*w/uk/1)});if(i){const o=(i-1)*5;for(let j=0;j<4;j++)ix.push(o+j,o+j+5,o+j+1,o+j+1,o+j+5,o+j+6)}});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const ob=k.mesh(g,m);strap.add(ob);return ob};
 const Up=[[52,-42],[53.8,-37],[56.5,-25],[60.3,-13.5],[64,-10.6],[71,-9.5],[108,-10.2],[140,-16],[168,-26],[171.8,-28.8],[173.4,-34]],Lo=[[52,-43],[60,-48],[68.2,-52.7],[102.7,-71.4],[108,-73.2],[114.2,-73.8],[140,-70],[167.5,-60.6],[172,-55],[173.4,-50]],Us=[[50,114.5],[60,115],[80,113],[100,110],[117,106],[140,98.5],[165,88],[174,82.5]];
 const uP=(s,y)=>at(Us,s)-(y<-34?.016*(y+34)**2:0)-(y>-20?.01*(y+20)**2:0);
 const n=64,mm=22,v=[],ix=[];for(const d of [0,4.2])for(let i=0;i<=n;i++){const s=52+(173.4-52)*i/n,a=at(Lo,s),b=at(Up,s);for(let j=0;j<=mm;j++){const y=a+(b-a)*j/mm,e=Math.min(1,Math.min(j,mm-j)/2,Math.min(i,n-i)/1.5);v.push(-(uP(s,y)-2.1+(d-2.1)*(.35+.65*Math.sqrt(e)))*S,y*S,s*S)}}
 const w=mm+1,N0=(n+1)*w;for(let f=0;f<2;f++)for(let i=0;i<n;i++)for(let j=0;j<mm;j++){const a=f*N0+i*w+j,b=a+w;f?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,b,a+1,b+1)}const rim=[];for(let i=0;i<=n;i++)rim.push(i*w);for(let j=1;j<=mm;j++)rim.push(n*w+j);for(let i=n-1;i>=0;i--)rim.push(i*w+mm);for(let j=mm-1;j>0;j--)rim.push(j);rim.forEach((a,i)=>{const b=rim[(i+1)%rim.length];ix.push(a,b,a+N0,a+N0,b,b+N0)});
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const pad=k.mesh(g,lea);strap.add(pad);
 /* seam near the edge */
 {const q=[];for(let i=4;i<=n-3;i+=2){const s=52+(173.4-52)*i/n;q.push([s,at(Up,s)-2.6])}for(let i=n-3;i>=4;i-=2){const s=52+(173.4-52)*i/n;q.push([s,at(Lo,s)+2.8])}tube(strap,q.map(([s,y])=>[-(uP(s,y)+.05),y,s]),.28,k.mat('#050506'),true)}
 band([[49,103,-22],[45,105,-22],[43.4,109,-23],[43.6,115,-24.4],[46.5,118,-25.4],[52,117.6,-26],[60,115.6,-26.4],[66,114.6,-26.8]],21,1.4,web);
 band([[118,107,-38],[126,105.2,-38.4],[136,102.6,-39],[150,97,-39.8],[165,90,-40.8],[176,84.6,-41.2],[184,80,-41.6],[188.6,73,-41.8],[188.6,66,-42.4],[186,62,-43.4],[182.4,62,-45]],20,1.4,web);
 const Bk=F(strap,-106.6,-38,136.2,[.36,0,1],[0,1,.08]);/* buckle: its z points away from the lens */
 {const B=G(Bk,0,0,-1);const bk=k.mat('#1c1d1f',{roughness:.6});const f=frame(37,28,4.6,4.4,4,bk);B.add(f);put(B,box(3.6,21,3.6,bk),-1,0,2);for(const x of [-7,6.4]){const l=k.cyl(4.6*S,20*S,web);l.rotation.x=-PI/2;l.scale.z=1;const h=G(B,x,-10,1.6);h.add(l);h.scale.z=.62}const c=cyl(6,2,bk,{top:5.2});c.scale.y=1.2;put(B,c,18.4,-1,2.6)
  if(new T.Vector3(0,0,1).applyQuaternion(Bk.getWorldQuaternion(new T.Quaternion())).x>0)Bk.rotateY(PI)}
 pt('strap',strap,{zoom:8,n:[-1,.1,.1],at:[-108.5*S,-40*S,108*S]});k.extra('strap',strap,true)}}
/* ================= movement: rings, switches and buttons follow the practice page ================= */
{const sp=(A,a,b)=>(A[a]-A[b])*deg,zs=sp(zA,'164','8.2'),fs=sp(mA,'∞','1.0'),is=sp(iA,'1.9','C');
 const bt={};for(const id of ['ret','irisb','vtr','shtl','memo'])if(k.parts[id]){const o=k.parts[id][0].obj,n=new T.Vector3(0,0,1).applyQuaternion(o.quaternion);bt[id]=[o,o.position.clone(),n]}
 k.screens.push(s=>{const x=(s&&s.x)||{};/* the rings stand as in the drawings: tele, far, open */zr.rotation.z=(1-(x.zoom??1))*zs;fr.rotation.z=(1-(x.foc??1))*fs;irr.rotation.z=(1-(x.iris??1))*is;mr.rotation.z=(x.mac||0)*30*deg;
  if(!KTS){amK.position.x=(x.am=='M'?1.6:-1)*S;zkn.rotation.z=x.zk=='M'?-(PI/2-.82):-(PI/2+.82);dip.forEach((w,i)=>w.position.x=(+(x['d'+(i+1)]??(i==0))?-.4:1.6)*S);
   for(const id in bt){const [o,p,n]=bt[id];o.position.copy(p).addScaledVector(n,x.press==id||x['h_'+id]?-.9*S:0)}k.parts.rocker[0].obj.rotation.x=x.rk=='T'?-.09:x.rk=='W'?.09:0}
  else for(const id of ['swf','swz','swi'])swK[id].position.x=(x[id]=='M'?-2:2)*S});k.screens.at(-1)({})}
/* the side each control faces, for the camera flight */
{k.scene.updateMatrixWorld(true);const Wn={am:[.3,.9,-.35],irisb:[.3,.9,-.3],zoomk:[.6,-.75,-.35],remz:[.3,-1,.1],hoodknob:[-.8,.5,.4],mount:[-.25,.1,-1]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
