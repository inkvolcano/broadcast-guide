/* Canon HJ15ex8.5B KRSE-V S (HDxs, built-in image stabilizer): 3D model. All sizes are in mm, measured in the size drawing of the lens manual (PDF p. 113); colours follow the photos in the maker's brochure.
   The drive unit is the same as on the HJ lenses with IASE S (guide canon-hj-lenses): its outline was laid over the drawing of this lens. Scale: S = 0.06 units per mm. s = distance in front of the lens mount face (z), y = height above the lens axis, u = distance from the axis towards the drive unit (x = -u). */
window.HJ_BUILD=(k,model='hj15')=>{
const T=k.T,S=.06,PI=Math.PI;
const M={hj15:{n:'HJ15ex8.5B',x:'15×',L:239,h:[131.6,102],h0:238.5,hn:229.6,hr:49.4,he:274.3,kn:233.4,kr:58.7,fr:42.5,gl:39.5,ts:0}}[model]||{};
const o=M.o||0,big=M.big,DO=-8.7;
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
/* ================= mount and rear barrel. z numbers without o belong to the mount, the rest moves with the lens ================= */
const bar=G(cam),rear=G(bar);
turn(rear,[[-9.9,14.6],[-9.9,17.1],[-9.5,17.5],[-3.4,17.5]],blk2);turn(rear,[[-6.5,0],[-6.5,14.2],[-9.9,14.6]],dk);
{const g=new T.SphereGeometry(30*S,40,16,0,2*PI,0,Math.asin(13.4/30));g.rotateX(-PI/2);const gl=k.mesh(g,k.mat('#1b2226',{roughness:.08,metalness:.5}));put(rear,gl,0,0,-8.2+26.9)}
turn(rear,[[-3.4,17.5],[-3.4,20.5],[-2.6,21],[-.8,21],[-.8,26.4],[-.3,26.9],[1.2,26.9],[1.6,26.5],[1.6,25.3],[5.2,25.3],[5.3,24.9],[5.9,24.9],[6,25.3],[10.9,25.3],[11,27],[20.6,27],[20.7,24.1],[44,24.1],[48.2,28.2]],blk);
const flan=G(rear);for(const a of [90,210,330]){const b=turn(flan,[[-1,26],[-1,28.6],[-.6,29],[1.2,29],[1.6,28.6],[1.6,26]],blk,20,(a-26)*PI/180,(a+26)*PI/180)}
pt('mount',flan,{zoom:5,n:[.35,.1,-1],at:[1.3,1,0]});
/* eight screws, place read from the rear view */
for(const [x,y] of [[-4.9,21.2],[5,21.2],[-17.2,13.1],[17.4,13.1],[-21.4,-4.2],[21.4,-4.2],[-3.2,-21.5],[3.3,-21.5]]){const g=F(rear,-x,y,-.8,[-1,0,0],[0,1,0]);scr(g,0,0,0,1.9)}
{const p=F(rear,0,23.2,-.8,[-1,0,0],[0,1,0]);p.add(cyl(1.5,2.6,sil,{top:1.2}));pt('pin',p,{zoom:4,n:[-.1,.25,-1]})}
/* flange-back ring: the clamp on top and at the drive side; its lock screw */
const deg=PI/180,fb=G(rear),qf=[[11.4,26.9],[11.4,28.3],[11.8,28.7],[20,28.7],[20.4,28.3],[20.4,26.9]];turn(fb,qf,blk,60,92*deg,232*deg);
const cl=C(fb,15.8,153,28.6);put(cl,rb(15,8,5.4,1,blk2,.4),0,0,-.6);for(const e of [-3.8,3.8])put(cl,rb(5.6,8.6,9,.8,blk2,.4),e,0,-.4);dot(C(fb,16.2,97,28.8),0,0,.5,.06);
pt('fbring',fb,{zoom:5,n:[-.5,.8,-.6],at:[-.5,1.7,.95]});
{const ax=F(rear,-29.2,18.6,15.8,[0,0,1],[-.91,.41,0]);/* z of this frame points down along the drive unit */
 ax.add(cyl(2.6,9,nik));put(ax,cyl(1.9,16,sil),0,0,6);put(ax,cyl(3.6,3.4,blk2),0,0,8.2);const kn=G(ax,0,0,19);kn.add(cyl(4.1,14.6,sil,{seg:28}));for(let i=0;i<26;i++){const a=i/26*2*PI,b=box(.5,.6,13,sil);b.rotation.z=a;put(kn,b,4.15*Math.cos(a),4.15*Math.sin(a),7.3)}put(kn,cyl(4.3,1,sil),0,0,14.4);put(kn,cyl(2.3,.2,dk),0,0,15.4);put(ax,cyl(2,1.8,sil),0,0,-1.8);
 pt('fblock',ax,{zoom:4,n:[-1,.35,-.5],at:[0,0,1.2],press:[0,0,0]})}
/* macro ring with its unlocking button, at 45 degrees on the side of the scales */
const mr=G(rear);turn(mr,[[11.4,26.9],[11.4,28.5],[11.8,28.9],[18.6,28.9],[19,28.5],[19,26.9]],blk2,80,-128*deg,88*deg);
const mb=C(mr,14.4,45,28.4);put(mb,rb(20.5,7.4,3.4,1,blk2,.4),1.8,0,0);for(const x of [-4.6,10])scr(mb,x,0,3.4,1.3);
const mbt=G(mb,3.2,0,3);mbt.add(cyl(3.1,3.2,blk));put(mbt,cyl(2.9,1.2,btn,{top:2.5}),0,0,3.2);{const t=txt('M',2.6,{color:'#f0b43a'});put(mbt,t,0,0,4.46)}
{const c=C(mr,14.6,-31.6,28.9);dot(c,0,0,1.7,.05,'#2a2d2f');line(c,[[-1.4,0],[1.4,0]],.35,.09,'#07080a')}
{const t=C(mr,14.8,-94,28.2);put(t,rb(15.5,6.4,2.8,1,blk2,.4),0,0,0);const e=G(t,1.2,0,2.4);e.add(plate([[-3.6,0],[3.6,0],[2,6.6],[1.2,7.6],[-1.2,7.6],[-2,6.6]],5,blk2,.4));e.rotation.x=PI/2;e.position.y=2.5*S}
pt('macrobtn',mbt,{zoom:3.6});pt('macroring',mr,{zoom:5,n:[.7,.45,-.5],at:[1.72,0,.9]});
if(big){fb.position.z=mr.position.z=2.4*S;k.parts.fblock[0].obj.position.z+=2.4*S}
/* F.B label */
{const c=C(rear,23.4,130,24.1);const pl=rb(10,3,.12,1.5,k.mat('#4a4d4f',{roughness:.6}),.03);c.add(pl);put(c,txt('F  ◇',2,{color:ink}),0,0,.16)}
put(C(rear,23.4,156,24.1),txt('.B',2),0,0,.1);
const dz0=k.mat('#0c0d0e',{roughness:.8});
/* ================= barrel, rings, stabilizer: measured in the size drawing of the HJ15ex8.5B KRSE-V S (manual PDF p. 113) ================= */
/* dimples on the step of the rear barrel */
for(let i=0;i<10;i++){const a=(66+i*36)*deg;if(Math.cos(a)>.55)continue;const g=F(rear,25.4*Math.cos(a),25.4*Math.sin(a),45.6,[-Math.sin(a),Math.cos(a),0],[-.7*Math.cos(a),-.7*Math.sin(a),.7]);const d=cyl(1.9,.12,dk);g.add(d)}
/* ---- stabilizer panel: a curved plate of radius 34.4 on a block, on the side with the scales ---- */
const PR=34.4,isb=G(bar);
{const q=[];for(let a=-63;a<=44.2;a+=2.2)q.push([PR*Math.cos(a*deg),PR*Math.sin(a*deg)]);q.push([16,24.3],[11.4,24.3],[10.4,23.6],[10.4,18],[12,-24],[13,-30]);
 put(isb,plate(q,29.4,blk,.5),0,0,21.5);const e=[];for(let a=-60;a<=41.5;a+=2.2)e.push([(PR+1)*Math.cos(a*deg),(PR+1)*Math.sin(a*deg)]);
 turn(isb,[[23.1,PR-.2],[23.1,PR+.12],[50.2,PR+.12],[50.2,PR-.2]],blk2,60,-61.5*deg,42.6*deg);
 turn(isb,[[50.9,PR-1.4],[51.9,PR-2.6]],blk,40,-55*deg,38*deg);
 const PC=(s,h)=>{const g=C(isb,s,Math.asin(h/PR)/deg,PR+.12),r=G(g);r.rotation.z=-PI/2;return r};/* x to the rear, y up round the barrel */
 for(const s of [45.5,26.2])for(const h of [-29.3,20.8])scr(PC(s,h),0,0,0,1.9);
 /* bulging frame round a switch: a ring that follows the curve */
 const fr2=(g,w,h,t,r,m,z=1.1)=>{const f=plate([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],.1,dz0,.01);put(g,f,0,0,.03);g.add(frame(w+2*t,h+2*t,z,t,r,m))};
 {const g=PC(38.7,-2.8);fr2(g,16.4,8.8,1.6,2,blk2,2.2);const sl=G(g,0,0,.2);sl.add(plate([[-7,-4.4],[-7,4.4],[7,4.4],[7,-4.4]],.6,rb2,.05));
  /* two ridges with three dots between them; the white line on the rear half shows the setting */
  const rid=(x0,x1)=>{const o=loft([[x0,.6],[x0+.7,1.9],[x0+1.8,2.3],[x1-1.8,2.3],[x1-.7,1.9],[x1,.6]].map(([x,z])=>[[x,-4.4,.4],[x,4.4,.4],[x,4.4,z-.3],[x,4,z],[x,-4,z],[x,-4.4,z-.3]]),rb2,{crease:28});sl.add(o)};rid(-5.4,-1.4);rid(.7,8.6-2);
  for(const y of [2.6,.9,-.8])put(sl,cyl(.45,.5,dk),-.4,y-.9,.5);line(sl,[[4.7,-4.2],[4.7,.1]],.7,2.42);
  k.sl_mode=sl;pt('ismode',sl,{zoom:3.6});
  const L=(t,s,h,sz,c)=>put(PC(s,h),txt(t,sz,{color:c||ink}),0,0,.12);
  L('IS MODE',38.1,5.4,2.1);L('PORTABLE',42.5,-14,1.6);L('TRIPOD',29.9,-14,1.6);for(const s of [36.95,33.95])dot(PC(s,-11.1),0,0,.55,.12);
  L('EFFECT',31.2,17.9,2);L('V',33.8,8.5,2);L('V+H',26.6,8.5,2);for(const s of [31.8,30.35])dot(PC(s,9.5),0,0,.5,.12);L('PAN',27.9,-22.9,2.1)}
 {const g=PC(30.95,13.65);fr2(g,12.6,3.9,1.2,1.5,blk2,1.7);const sl=G(g,.7,0,.2);sl.add(plate([[-5.2,-1.9],[-5.2,1.9],[5.2,1.9],[5.2,-1.9]],.5,rb2,.05));for(const x of [-2.9,2.9])put(sl,rb(3.9,3.7,1.7,.7,rb2,.3),x-.1,0,.2);line(sl,[[0,-1.5],[0,1.5]],.7,.62);k.sl_eff=sl;pt('effect',sl,{zoom:3.2})}
 {const g=PC(39.9,-22.9);const c=ring(7.6,6.5,1.2,blk2);g.add(c);const b=G(g);{const q=[];for(let i=0;i<=12;i++){const t=i/12*PI/2;q.push(new T.Vector2(Math.max(.0001,6.4*Math.sin(t))*S,(1.1*Math.cos(t)+.7)*S))}q.push(new T.Vector2(6.4*S,0));const h=new T.LatheGeometry(q,48);h.rotateX(PI/2);const o=k.mesh(h,k.mat('#26292b',{roughness:.7}));o.material.side=T.DoubleSide;b.add(o)}k.b_pan=b;pt('pan',b,{zoom:3.6})}
 {const g=PC(46.2,10.7);g.add(ring(2.3,1.5,.3,blk2));const l=G(g);const ld=cyl(1.5,.45,k.mat('#33443a',{roughness:.3}));l.add(ld);pt('isled',l,{zoom:3});k.led=ld}
 /* side switch seat seen in the drawing between panel and barrel */
}
/* small hole behind the F.B label */
dot(C(rear,23,81.5,24.05),0,0,.5,.05,'#3b3e40');
/* ================= rings ================= */
const fig=(p,s,R,h,q,col)=>{const A={};for(const [t,y,skip] of q){const a=Math.asin(y/R)/deg;A[t]=a;put(C(p,s,a,R),txt(t,h,{color:col||ink}),0,0,.12)}return A};
turn(rear,[[48.2,28],[48.2,30.7],[57.4,30.7],[57.4,30.2]],blk);
const irr=G(bar);turn(irr,[[57.4,30],[57.45,30.7],[60,32.7],[60,33.2],[60.3,33.8],[62.8,33.8],[63.1,33.5],[63.1,32.7],[65.9,32.7],[66,32]],blk);
const iA={C:8.06,16:16.4,11:20.7,8:24.9,5.6:28.7};for(const t in iA){const R=31.75,a=Math.asin(iA[t]/R)/deg;const c=C(irr,58.75,a,R);const g=G(c);g.rotation.x=-.62*0+.665;put(g,txt(t,2.1),0,0,.14);iA[t]=a}
pt('iris',irr,{zoom:5,n:[1,.4,-.2],at:[2,.4,61.5*S]});
turn(bar,[[66.1,32],[66.1,32.65],[73.8,32.65],[73.8,32]],blk);line(C(bar,69.9,43.5,32.65),[[0,-3.4],[0,3.4]],.5,.08);
/* zoom ring; its raised rib leaves a window for the figures */
const zr=G(bar);turn(zr,[[74,32],[74,32.65],[79.9,32.65],[79.9,32.3],[82.3,32.3],[82.4,33.4],[82.8,33.9],[84.4,33.9],[84.7,33.5],[84.7,32.65],[88.2,32.65],[88.3,32]],blk);turn(zr,[[77.9,32.5],[77.9,33.9],[79.8,33.9],[79.8,32.5]],blk);
turn(zr,[[74.3,32.5],[74.3,33.6],[74.6,33.9],[77.95,33.9]],blk,90,58*deg,306*deg);
for(const a of [58.5,305.5]){const g=C(zr,76.1,a,32.6);put(g,rb(1,3.6,1.3,.4,blk,.2),0,0,0)}
const zA=fig(zr,76,32.65,2.9,[['8.5',-24.45],['15',-11.15],['30',2.15],['60',12.6],['128',22.84]]);
pt('zoomring',zr,{zoom:5,n:[1,.35,0],at:[2,.3,77*S]});
{const c=C(zr,77.8,-67.5,32.6);put(c,rb(9.4,7,3,1,blk2,.4),0,0,-.4);const c2=C(zr,77.8,-60,33.4);scr(c2,0,-.2,1.4,1.4);const v=G(c);v.add(cyl(3,3.6,blk2));put(v,cyl(2.5,8,btn,{top:2.3}),0,0,3.2);put(v,cyl(2.3,4,btn,{top:3.9}),0,0,9.6);put(v,cyl(4,3.4,btn),0,0,13.4);const b=k.mesh(new T.SphereGeometry(3.95*S,28,18),btn);put(v,b,0,0,16.8);for(const h of [13.6,14.9,16.2]){const t=k.mesh(new T.TorusGeometry(4*S,.35*S,8,40),blk2);put(v,t,0,0,h)}
 pt('zoomlever',v,{zoom:4,n:[.75,0,.1],at:[0,0,.9]})}
/* fixed band with the index and threaded holes */
turn(bar,[[88.6,32],[88.6,32.6],[95.4,32.6],[95.5,32]],blk);line(C(bar,92,44,32.6),[[0,-3.2],[0,3.2]],.5,.08);
for(const h of [-24,-13.1]){const c=C(bar,92,Math.asin(h/32.6)/deg,32.6);c.add(ring(2.5,1.4,.2,blk2));put(c,cyl(1.35,.04,dk),0,0,.02);for(const y of [-1.8,1.8])put(c,cyl(.3,.05,dk),0,y,.18)}{const c=C(bar,92,Math.asin(11.6/32.6)/deg,32.6);c.add(cyl(2,.06,sil));put(c,cyl(1.2,.05,dk),-.4,0,.05)}
/* ================= focus ================= */
const fr=G(bar);turn(fr,[[95.8,32],[95.8,32.7],[104,32.7],[104.6,33.1],[105.6,33.95],[117,33.95]],blk);
const fA=fig(fr,102.1,32.7,2.9,[['3',-26.86],['4.5',-13.6],['6',-4.75],['12',9.6],['50',19.4],['ft',24.75]]),mA=fig(fr,98.5,32.7,2.9,[['0.8',-30],['1.0',-24.1],['1.3',-15.4],['1.7',-6.8],['2.5',3],['4',10.7],['7',15.9],['∞',22.07],['m',24.75]],ora);
{const w=2*PI,kq=[[117,34.5],[120,34.6],[122.6,35],[124.8,35.7],[126.4,36.3],[127.4,36.7]];relief(fr,kq,117,127.4,26,720,(s,t)=>{let x=((t-PI/2)/w*72)%1;if(x<0)x+=1;x=Math.min(x,1-x);return -.8*smooth(117.3,118,s)*(1-smooth(126.2,126.9,s))*(1-smooth(.27,.34,x))},rub);turn(fr,[[116.95,33.5],[117,34.5]],rub);turn(fr,[[127.4,36.7],[127.45,35]],rub)}
turn(fr,[[127.5,35],[127.5,36.7],[128.1,36.8],[128.4,37.9],[129.1,39],[130.2,39.75],[134.5,41.6],[138.2,43.4],[140.8,45.6],[143.1,48.4],[144,48.5],[144.1,48]],blk,144);
{const w=2*PI/35,q=[[144.1,49.2],[146,50.3],[150.3,52.5],[155.4,54],[160.4,54.9],[162.1,55.2]],a=145.9,b=160.5;relief(fr,q,144.1,162.1,60,35*30,(s,t)=>{let x=((t-PI/2)/w)%1;if(x<0)x+=1;x=Math.min(x,1-x);const e=smooth(a,a+1.6,s)*(1-smooth(b-1.8,b,s)),f=1-smooth(.36,.405,x),g=smooth(a+1.2,a+5.5,s)*(1-smooth(b-6.5,b-1.4,s)),r=(1-smooth(.01,.06,x))*g;return -1.35*e*f+1.05*r*e},rub);turn(fr,[[144.05,48],[144.1,49.2]],rub);turn(fr,[[162.1,55.2],[162.2,55],[164.6,55],[164.7,53.6]],blk,144)}
pt('focus',fr,{zoom:9,n:[1,.35,.1],at:[2.4,.8,153*S]});
/* ================= big barrel with the stabilizer ================= */
turn(bar,[[164.7,53.6],[165.2,53.6],[165.2,55],[166.7,55],[166.8,54.8],[199.7,54.8],[201.4,54.4],[203,53.5],[206.2,50.7],[208.6,48.9],[211.6,47.6],[214.8,46.7],[217.2,46.25],[223.9,46.25],[224,45.5],[225,45.5],[225.1,46.25],[226.9,46.25],[227,45.5]],blk,144);
turn(bar,[[225.02,45.7],[225.1,46.3],[226.8,46.3],[226.9,45.7]],k.mat('#1f7a3a',{roughness:.5}),144);turn(bar,[[226.9,45.6],[227.1,42.5],[232.2,42.5],[232.7,42],[233.7,42],[234.2,42.5],[239,42.5]],blk,120);
for(let i=0;i<8;i++){const a=i*45+0;const c=C(bar,229.1,a,42.5);c.add(cyl(.9,.05,dk));const d=C(bar,222.3,a,46.25);d.add(cyl(.75,.05,dk))}
/* printing: reads from the front to the rear on the side with the scales. The maker's name is left out */
{const g=G(C(bar,182.4,0,54.85));const L=(h,n,sz,c)=>{const a=Math.asin(h/54.85)/deg,q=G(C(bar,182.4,a,54.85));q.rotation.z=-PI/2;put(q,txt(n,sz,{color:c}),0,0,.1)};L(2.4,'IMAGE',2.65,'#d9b24a');L(-2.5,'STABILIZER',2.65,'#d9b24a');
 const q=G(C(bar,182.4,Math.asin(-12.4/54.85)/deg,54.85));q.rotation.z=-PI/2;put(q,plate(rr(11.1,2.4,.8),.15,k.mat('#8d9498',{metalness:.4,roughness:.5}),.03),0,0,-.02);put(q,txt('HDXS',3.2,{color:'#14171a'}),0,0,.18)}
const arc=(p,s,a,r,t,h,col)=>{const c=document.createElement('canvas').getContext('2d');c.font='600 100px "Barlow Semi Condensed",Barlow,Arial,sans-serif';const W=c.measureText(t).width;let x=-W/2;for(const ch of t){const w=c.measureText(ch).width;if(ch!=' '){const q=C(p,s,a+(x+w/2)/100*h*1.62*.8/r/deg,r);put(q,txt(ch,h,{color:col||ink}),0,0,.08)}x+=w}};
arc(bar,220,90,46.27,'CANON HDTV ZOOM LENS',2.7);
put(C(bar,222.3,90,46.27),box(1.2,1.2,.1,'#d2261c'),0,-.2,.02);
/* ---- IS ON lever and IS OFF button, on top ---- */
const TA=(u)=>90+Math.asin(u/54.8)/deg;
{const B=54.8,win=G(bar);const a0=TA(-8.2),a1=TA(33.4);
 /* the window with its low frame, bent round the barrel */
 turn(win,[[175.1,B-.2],[175.1,B+.25],[185.4,B+.25],[185.4,B-.2]],dz0,30,a0*deg,a1*deg);
 for(const s of [175.1,185.1])turn(win,[[s-.25,B-.2],[s-.25,B+.7],[s+.35,B+.7],[s+.35,B-.2]],blk2,30,a0*deg,a1*deg);for(const a of [a0,a1])turn(win,[[175,B-.2],[175,B+.7],[185.4,B+.7],[185.4,B-.2]],blk2,2,(a-.35)*deg,(a+.35)*deg);
 const lv=G(bar);const L0=TA(4.4),L1=TA(31.6),q=(a)=>{const u=(a-L0)/(L1-L0);return u<.18?.6+2*smooth(0,.18,u)*.7:u<.42?2:u<.8?1.95+(Math.floor(u*62)%2?.32:0):1.9-1.1*smooth(.86,1,u)};
 {const v=[],ix=[],n=110,W=[[175.5,0],[175.5,.85],[175.9,1],[184.8,1],[185.1,.85],[185.1,0]];for(let i=0;i<=n;i++){const a=L0+(L1-L0)*i/n,h=i==0||i==n?.25:q(a);for(const [s,f] of W){const r=B+.05+h*f;v.push(r*Math.cos(a*deg)*S,r*Math.sin(a*deg)*S,s*S)}}for(let i=0;i<n;i++)for(let j=0;j<W.length-1;j++){const a=i*W.length+j,b=a+W.length;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,rb2);o.material=o.material.clone();o.material.side=T.DoubleSide;lv.add(o)}
 {const c=C(lv,180.3,TA(20.8),B+2.1);c.add(cyl(2.3,.25,dk))}
 k.islev=lv;pt('ison',lv,{zoom:4,n:[-.35,1,-.25],at:[-20.8*S,51.5*S,180.3*S]});
 const c=C(bar,180.3,TA(38.2),B);c.add(ring(6,4.8,.5,blk2));const b=G(c);b.add(cyl(4.6,1.1,k.mat('#d8dcdd',{roughness:.55}),{top:4.3}));k.b_off=b;pt('isoff',b,{zoom:3.6});
 const P=(s,u,t)=>put(C(bar,s,TA(u),B),txt(t,2.8),0,0,.1);P(193.3,6.2,'IS ON');P(170.9,7.2,'IS OFF');
 const seg=(pts,w=.75)=>{for(let i=1;i<pts.length;i++)for(let j=0;j<6;j++){const p=t=>[pts[i-1][0]+(pts[i][0]-pts[i-1][0])*t,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*t],[s0,u0]=p(j/6),[s1,u1]=p((j+1)/6),m=C(bar,(s0+s1)/2,TA((u0+u1)/2),B),dx=(TA(u1)-TA(u0))*deg*B,dy=s1-s0;line(m,[[-dx/2,-dy/2],[dx/2,dy/2]],w,.1)}};
 seg([[188.3,12],[188.3,.6]],.9);{const m=C(bar,188.3,TA(3),B);const h=new T.Mesh(new T.ShapeGeometry(k.shape([[-2.9,-.4],[2.8,-.4],[2.8,2.5]].map(([x,y])=>[x*S,y*S]))),flat(ink));h.userData.ink=1;put(m,h,0,0,.11)}
 seg([[170.9,16],[170.9,33.8],[171.6,35.4],[174.4,37.2]])}
/* ================= front glass ================= */
{const f=M.fr,g=M.gl,L=M.L,A=M.wave?14:9;const w=M.wave?t=>{let x=Math.abs(((t/(PI/2))%1+1)%1-.5)*2;return -6.6*(1-smooth(.35,.75,x))}:()=>0;
 if(M.wave){const v=[],ix=[],n=144;for(let j=0;j<=n;j++){const t=j/n*2*PI,e=L+w(t);for(const [r,s] of [[f,242-o*.5],[f,e],[f-1.6,e],[f-2.2,L-14]])v.push(r*Math.cos(t)*S,r*Math.sin(t)*S,s*S)}for(let j=0;j<n;j++)for(let i=0;i<3;i++){const a=j*4+i,b=a+4;ix.push(a,b,a+1,a+1,b,b+1)}const h=new T.BufferGeometry;h.setAttribute('position',new T.Float32BufferAttribute(v,3));h.setIndex(ix);h.computeVertexNormals();const ob=k.mesh(h,blk2);bar.add(ob)}
 const zg=L-A-(M.wave?9:0),R=g*2.3,H=R-Math.sqrt(R*R-g*g),st=[[L,f],[L,f-1.4],[L-2,f-1.8]];const n=5,r1=f-2.2;for(let i=0;i<n;i++){const r=r1+(g+.8-r1)*(i+1)/n,rp=r1+(g+.8-r1)*i/n,s=L-2-(A-2)*(i+1)/n;st.push([s,rp],[s,r])}st.push([zg-H-3,g+.7],[zg-H-3,g*.93]);turn(bar,M.wave?st.slice(2).map(([s,r])=>[s-9,r]):st,blk2,120);
 const gg=new T.SphereGeometry(R*S,64,24,0,2*PI,0,Math.asin(g/R));gg.rotateX(PI/2);const front=k.mesh(gg,new T.MeshPhysicalMaterial({color:'#05070a',roughness:.05,metalness:.1,clearcoat:1,clearcoatRoughness:.03,transparent:true,opacity:.62}));put(bar,front,0,0,zg-(R-H)+ -H+.6);
 /* rings seen through the glass, then the coated inner lens */
 const inn=G(bar,0,0,0);for(let i=0;i<7;i++){const r=g*(1-.085*i);turn(inn,[[zg-H-4-i*5,r],[zg-H-9-i*5,r-.4],[zg-H-9-i*5,g*(1-.085*(i+1))-.3]],k.mat(['#0c0c0f','#08090b'][i%2],{roughness:.7}),72)}
 const g2=new T.SphereGeometry(g*1.1*S,48,20,0,2*PI,0,.42);g2.rotateX(PI/2);const e2=k.mesh(g2,k.mat('#18301f',{roughness:.12,metalness:.35}));put(inn,e2,0,0,zg-H-42-g);turn(inn,[[zg-H-43,g*.42],[zg-H-43,g*.6]],dk,48);
 pt('front',front,{zoom:9,n:[.35,.12,1]})}
/* ================= hood ================= */
const hood=G(bar);{const [W,H]=M.h,r0=M.h0-2,r1=M.he,N=288,rc=17,hr=M.hr,rb0=Math.min(W,H)/2-3.2;
 const bx=(t,d=0)=>{const w=W/2-d,h=H/2-d,r=rc-d*.6,c=Math.abs(Math.cos(t)),s=Math.abs(Math.sin(t));let R=Math.min(w/Math.max(c,1e-6),h/Math.max(s,1e-6));const x=R*c,y=R*s;if(x>w-r&&y>h-r){const a=w-r,b=h-r,m=a*c+b*s;R=m+Math.sqrt(m*m-(a*a+b*b-r*r))}return R};
 const cone=s=>rb0+1.24*(s-r0),dent=(s,t)=>{if(!M.dent)return 0;const y=Math.sin(t)*70,a=1-((s-r0-9.5)/8)**2-(y/12.5)**2;return Math.cos(t)<0&&a>0?3.6*Math.sqrt(a)*Math.min(1,a*3):0};
 const edge=t=>{if(!M.wave)return 0;const c=Math.abs(Math.cos(t))/(W/2),s=Math.abs(Math.sin(t))/(H/2);const x=Math.min(c,s)/Math.max(c,s);/* 0 in the middle of a side, 1 at a corner */return x<.45?6+3*smooth(0,.45,x):9*(1-smooth(.5,.95,x))};
 const grid=(rows,m)=>{const v=[],ix=[],n=rows.length;for(const f of rows)for(let j=0;j<=N;j++){const t=j/N*2*PI,[R,s]=f(t);v.push(R*Math.cos(t)*S,R*Math.sin(t)*S,s*S)}for(let i=0;i<n-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);hood.add(o);return o};
 const hm=k.mat('#1d1f20',{roughness:.78,metalness:.02}),hi=k.mat('#0b0c0d',{roughness:.85});
 turn(hood,[[M.hn-2.6,hr-2],[M.hn-2.6,hr-.6],[M.hn-2,hr],[r0+.2,hr]],blk2,120);
 grid([t=>[hr-.5,r0],t=>[(hr+rb0)/2,r0],t=>[rb0,r0]],hm);
 const rows=[];for(let i=0;i<=52;i++){const f=i/52;rows.push(t=>{const e=r1-edge(t)-1.6,s=r0+(e-r0)*f;return [Math.min(bx(t),cone(s))-dent(s,t),s]})}grid(rows,hm);
 grid([t=>[bx(t),r1-edge(t)-1.6],t=>[bx(t,.5),r1-edge(t)-.4],t=>[bx(t,1.5),r1-edge(t)],t=>[bx(t,2.6),r1-edge(t)],t=>[bx(t,3),r1-edge(t)-.6]],hm);
 /* fine ribs inside */
 {const q=[],bk=M.L+ (M.wave?-6:.3),n=Math.round((r1-bk)/.85);for(let i=0;i<=n;i++)q.push(t=>{const e=r1-edge(t)-.6,s=e+(bk-e)*i/n;return [Math.max(M.fr+1,Math.min(bx(t,3),cone(s)-3))+(i%2?.55:0),s]});grid(q,hi);grid([q[n],t=>[M.fr-.6,bk]],hi)}
 for(const a of [22,-22,158,202,55,-55]){const g=G(hood,(M.fr+3)*Math.cos(a*deg),(M.fr+3)*Math.sin(a*deg),M.L+(M.wave?-6:.3)+.05);M.fr+6<H/2-6&&!M.wave&&scr(g,0,0,0,1.1)}
 /* index mark, knob, and the lug it sits on */
 put(C(hood,M.hn+3.2,90,hr),box(1,4.4,.25,'#d2261c'),0,0,0);
 const kg=C(hood,M.kn,180,hr-1),lh=Math.max(3.5,M.kr-hr-9.5);put(kg,rb(17,9.4,lh,1.4,blk2,.5),0,0,0);const kn=G(kg,0,0,lh);kn.add(cyl(2,3,blk2));put(kn,cyl(3.5,8.4,blk2),0,0,1.8);for(let i=0;i<22;i++){const a=i/22*2*PI,b=box(.55,.6,7.4,blk2);b.rotation.z=a;put(kn,b,3.65*Math.cos(a),3.65*Math.sin(a),6)}put(kn,cyl(3,.5,blk2,{top:2.6}),0,0,10.2);
 pt('hoodknob',kn,{zoom:4,n:[0,.3,1]});pt('hood',hood,{zoom:14,n:[.5,.2,1],at:[W/2*S*.8,0,(r1-14)*S]});k.extra('hood',hood,true)}
/* ================= drive unit IASE S: a body lofted through cross-sections, measured in the top, side, front and rear view ================= */
const drv=G(bar,0,0,DO),dz=k.mat('#0f1012',{roughness:.7});
const Tdr=[[160,0],[164,-3],[170.5,-14],[176,-24],[181,-33],[183.7,-38]];
const TIu=[[46,20],[115,22],[118,24],[124,32.6],[131,38],[141,40.4],[153,43],[165,52],[170.6,59],[175.5,53.6],[180,54.2],[183.7,60]],TIy=[[46,-27],[115,-27],[124,-30],[131,-34],[153,-41],[170,-44],[183.7,-45]],
 TBu=[[46,39],[118,40],[131,45],[153,50],[165,57],[170.6,62.6],[175.5,57],[183.7,63]],TBy=[[46,-41],[48,-44],[51,-46.5],[55,-47.7],[66.7,-48.3],[72.5,-51],[81,-54.2],[90,-54.8],[150,-55],[156,-53],[171,-48.5],[178,-50],[183.7,-47]],TBo=[[46,60],[150,61],[170,68],[183.7,69]],
 TR=[[46,34.9],[118,34.9],[126,40],[140,48],[155,56],[170,62],[183.7,64]],
 TE=[[46,37],[58,40],[64,35],[82,35],[95,27.5],[105,26.5],[112,33],[122,42.5],[129,50],[141,56.5],[155,65],[165,68],[175,68],[183.7,67]],TC=[[46,49.6],[119,49.8],[125,51.8],[155,66.8],[165,69.4],[183.7,68.5]],
 Tdu=[[46,8.5],[82,8.5],[95,2],[183.7,1.6]],Tdy=[[46,8.5],[82,8.5],[95,7],[118,9],[150,10],[165,6],[183.7,4]],
 Tuo=[[46,84.4],[60,86],[80,88],[100,88.6],[130,88],[150,85.6],[160,83],[168,80],[176,77],[183.7,75]],
 Tud=[[46,115],[61,114.9],[66,113.8],[70.7,112.3],[74.6,109.6],[80,99.4],[86,94.6],[93,91.9],[111,91.8],[141,88.9],[155,86.7],[165,84.2],[173,82],[179,79.8],[183.7,77]],
 Tyu=[[46,-2.8],[72,-2.8],[80,3],[90,4],[111,2],[141,-6],[155,-13],[165,-19],[175,-31],[183.7,-39.5]],Tyl=[[46,-17.2],[72,-18],[80,-19.5],[141,-24],[155,-30],[166,-36],[183.7,-43]],
 /* lower outside, three points between the outer edge and the bottom */
 Tau=[[46,104],[72,103],[78,95.5],[86,91.6],[100,90.6],[141,87.6],[155,85],[170,81.6],[183.7,76.6]],Tay=[[46,-35.5],[72,-35.5],[86,-32],[141,-33],[155,-37],[170,-42.5],[183.7,-45]],
 Tbu=[[46,84.4],[150,83.4],[170,79],[183.7,74.6]],Tby=[[46,-36.6],[72,-36.8],[86,-43],[141,-44],[155,-46],[183.7,-46.6]],Tcu=[[46,73.6],[150,73.6],[170,74],[183.7,72]],Tcy=[[46,-40],[51,-44],[66,-46.5],[80,-49.5],[150,-51],[170,-48.8],[183.7,-47]];
const top=(s,u)=>25.3-.237*(s-75)-.22*(u-78)+at(Tdr,s),topR=(s,u)=>{const c=at(TC,s);return u<c?top(s,c)-.075*(c-u):top(s,u)};
/* the rear face leans forward above the middle: there the display sits */
const rearZ=y=>48.6+Math.max(0,y-3)*.33;
const sec=(s,d=0)=>{const t=q=>at(q,s),R=t(TR)+.3,E=t(TE),C0=t(TC),uo=t(Tuo),ud=t(Tud),I=[t(TIu),t(TIy)],e=[E,topR(s,E)],l=[E-t(Tdu),e[1]-t(Tdy)],a0=Math.atan2(I[1],I[0]);let a1=Math.atan2(l[1],l[0]);if(Math.hypot(...l)<R){l[0]=R*Math.cos(a1);l[1]=R*Math.sin(a1)}
 const p=[I],r0=Math.max(R,Math.hypot(...I)),r1=Math.hypot(...l);for(const f of [.2,.45,.7,.88]){const a=a0+(a1-a0)*f,r=f<.45?r0+(R-r0)*f/.45:f>.7?R+(r1-R)*(f-.7)/.3:R;p.push([r*Math.cos(a),r*Math.sin(a)])}
 const yo=top(s,uo),yu=t(Tyu),yl=t(Tyl);
 p.push(l,[e[0]-.9,e[1]-1.1],[e[0]+.8,topR(s,e[0]+.8)],[Math.max(C0,e[0]+1.4),topR(s,Math.max(C0,e[0]+1.4))],[(C0+uo)/2+1,top(s,(C0+uo)/2+1)],[uo-1.6,top(s,uo-1.6)],[uo+.2,yo-.9],[uo+Math.min(2.6,(ud-uo)*.5),yo-(yo-yu)*.24]);
 const g=p.at(-1);p.push([g[0]+(ud-g[0])*.5,g[1]+(yu-g[1])*.5+(ud>100?.0:1.6)],[ud-.8,yu+.8],[ud,yu-.8],[ud,yl],[t(Tau),t(Tay)],[t(Tbu),t(Tby)],[t(Tcu),t(Tcy)],[t(TBo),t(TBy)],[t(TBu)+1,t(TBy)],[t(TBu),t(TBy)+1]);
 const m=[60,-8];return p.map(([u,y])=>{if(d){const h=Math.hypot(u-m[0],y-m[1])||1;u-=(u-m[0])/h*d;y-=(y-m[1])/h*d}let z=s;if(s<62.5){const q=rearZ(y);z=q+(s-46)*(62.5-q)/16.5}return [-u,y,z]})};
{const ss=[46,46.3,47.2,50,54,58,61,64,66,68.5,70.7,72.6,74.6,77,80,83,86,90,93,96,100,105,108,112,115,118,121,124,127.5,131,135,141,146,150,153,156,160,163,165,168,170.6,173,175.5,178,180,182,183.2,183.7];
 const b=loft(ss.map((s,i)=>i==0||i==ss.length-1?sec(s,1.3):i==1||i==ss.length-2?sec(s,.4):sec(s)),dru,{crease:34,c0:0});drv.add(b);
 /* rear face in two flat pieces: upright below, leaning above */
 {const q=sec(46,1.3).map(([x,y])=>[x,y]);for(const up of [0,1]){const o=[],in_=v=>up?v[1]>=3:v[1]<=3;q.forEach((a,i)=>{const b=q[(i+1)%q.length];if(in_(a))o.push(a);if(in_(a)!=in_(b)){const f=(3-a[1])/(b[1]-a[1]);o.push([a[0]+f*(b[0]-a[0]),3])}});const tr=T.ShapeUtils.triangulateShape(o.map(v=>new T.Vector2(v[0],v[1])),[]),gm=new T.BufferGeometry;gm.setAttribute('position',new T.Float32BufferAttribute(o.flatMap(v=>[v[0]*S,v[1]*S,rearZ(v[1])*S]),3));gm.setIndex(tr.flat());gm.computeVertexNormals();const ob=k.mesh(gm,dru);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;const nz=gm.attributes.normal;if(nz.getZ(0)>0){gm.setIndex(tr.flatMap(([a,b,c])=>[a,c,b]));gm.computeVertexNormals()}b.add(ob)}}
 pt('drive',b,{zoom:8,n:[-1,.35,-.1],at:[-90*S,-8*S,110*S]})}
/* frames on the top face: x reads away from the lens, y to the front */
const TF=(s,u,y)=>F(drv,-u,y??topR(s,u),s,[-1,u<at(TC,s)?.075:-.22,0],[0,-.237-(at(Tdr,s-1)-at(Tdr,s+1))/2,1]);
/* a domed button in a ring-shaped seat */
const dome=(p,r,m,h=1.5)=>{const q=[];for(let i=0;i<=12;i++){const t=i/12*PI/2;q.push(new T.Vector2(Math.max(.0001,r*Math.sin(t))*S,(h*Math.cos(t)+.7)*S))}q.push(new T.Vector2(r*S,0));const g=new T.LatheGeometry(q,48);g.rotateX(PI/2);const ob=k.mesh(g,m);ob.material=ob.material.clone();ob.material.side=T.DoubleSide;p.add(ob);return ob};
const seat=(p,r)=>{put(p,cyl(r+.9,.3,dz),0,0,-.1);p.add(ring(r+1.5,r+.8,.35,dr2))};
const knob=(id,s,u,r,m,h)=>{const g=TF(s,u);seat(g,r);const b=G(g);dome(b,r,m||btn,h);pt(id,b,{zoom:3.4});return g};
const up=(p,s,h,x,y,c)=>{const t=txt(s,h,{color:c||ink});put(p,t,x,y,.1);return t};
{const a=knob('aux',70.6,43,4.8,k.mat('#5c6165',{roughness:.6}),1);up(a,'AUX',2.2,0,6.2);const m=knob('memo',93.9,42,4.8,blu,1);m.add(ring(3.8,3.4,1.65,k.mat('#8496c4',{roughness:.6})));put(m,cyl(1.5,1.9,k.mat('#8c9dc9',{roughness:.6})),0,0,0);up(m,'MEMO',2.2,0,11.6);line(m,[[0,6.4],[0,9.6]],.35,.1);
 const r=knob('ret',79.5,77.6,4.6);up(r,'RET',2.2,0,-13);r.children.at(-1).position.z=.25*S}
/* fixing screw and the oval recess */
{const g=TF(125.7,55);put(g,cyl(3.3,.12,dz),0,0,0);scr(g,0,0,.05,2.8)}
{const g=TF(100.9,33.2);put(g,plate(rr(4.3,2.8,2.7,10),.14,dz,.02),0,0,.02)}
/* name strip: it reads from the front to the rear */
{const g=TF(91.4,57.9),t=G(g);put(g,plate(rr(3.25,27.7,.7),.16,k.mat('#0c0d0f',{roughness:.85}),.03),0,0,0);if(!M.u4)line(g,[[-3.1,-18],[3.1,-18]],.2,.2);t.rotation.z=-PI/2;/* x now runs to the rear */const a=txt(M.n+' KRSE-V S',1.8),b=txt(M.x,3);if(M.u4){put(t,a,8.9,0,.22);put(t,txt('UHD',2.9),-20.4,0,.22);put(t,txt('XS',2),-14,-.3,.22);line(t,[[-9.6,-2.9],[-9.6,2.9]],.2,.2)}else{put(t,a,-4,0,.22);put(t,b,22.6,0,.22);}pt('model',g,{zoom:5})}
/* zoom rocker */
{const g=TF(109.4,75.4,top(109.4,75.4)),R=G(g);R.scale.set(.93,.96,1);const pf=[[-23.4,.2],[-23.4,10.6],[-22.6,12.6],[-20.4,13.2],[-16,12],[-10,9.7],[-3,8.2],[3,8],[10,9.4],[16,11.8],[20.4,13.4],[22.6,12.8],[23.4,10.8],[23.4,.2]];
 const sh=(w,d,e)=>pf.map(([y,z])=>[w,y*(1-d/40),Math.max(.2,z-(z>1?e:0))]);R.add(loft([sh(-9.5,1.6,2.2),sh(-9.2,.7,1.2),sh(-8.2,.2,.4),sh(-6.6,0,0),sh(6.6,0,0),sh(8.2,.2,.4),sh(9.2,.7,1.2),sh(9.5,1.6,2.2)],rb2,{crease:40}));
 put(g,plate(rr(10.6,24.6,4),.2,dz,.05),0,0,.05);
 const tf=(y,z,t,n)=>{const f=F(R,0,y,z,[1,0,0],[0,1,t]);put(f,txt(n,5,{color:'#f4f6f6'}),0,0,.12)};tf(10.2,9.75,.27,'T');tf(-13.2,10.95,-.33,'W');
 const s1=F(R,9.55,-.4,4.6,[0,1,0],[0,0,1]);scr(s1,0,0,0,1.9);pt('rocker',R,{zoom:4.4,n:[-.25,-.25,1],at:[0,0,.6]})}
/* A/M switch with its scale to the IRIS button */
let amK;{const g=TF(140.4,74.2);put(g,plate(rr(11.6,5.6,1.4),.25,dz,.05),0,0,0);g.add(frame(24.6,12.6,.5,1,2,dr2));put(g,plate(rr(8,5.4,1),.1,rb2,.02),3,0,.2);scr(g,9,0,.2,1.5);
 amK=G(g,-3.6,0,.2);amK.add(loft([[-6.4,.4],[-6,2.6],[-2,2.2],[.6,2.6],[1.6,4.6],[4.4,4.6],[5.4,3],[6.4,.4]].map(([x,z])=>[[x,-4.9,0],[x,4.9,0],[x,4.9,z-.5],[x,4.5,z],[x,-4.5,z],[x,-4.9,z-.5]]),rb2,{crease:25}));for(const x of [-1.6,-.6])put(amK,box(.35,8,.3,dk),x,0,2.3);line(amK,[[-6,0],[-6,3.6]],.45,3);amK.children.at(-1).rotation.y=0;
 pt('am',amK,{zoom:3.6});
 up(g,'A',2.4,-10.6,8.9);up(g,'M',2.4,-7.1,8.9);dot(g,-9.6,7.2,.5,.1);dot(g,-6.4,7.2,.5,.1);line(g,[[-6.4,7.2],[0,7.2]],.3,.1)}
{const g=knob('irisb',155.3,72.5,4.7);const t=up(g,'IRIS',1.9,7.8,2.2);t.rotation.z=0}
/* rubber cap over the iris gain trimmer, on the nose */
{const g=TF(170.6,75.2);put(g,plate([[-4.6,-4.9],[4.2,-4.9],[4.2,3.4],[2.8,4.9],[-3.2,4.9],[-4.6,3.4]],.5,dz,.05),0,0,-.1);const c=G(g);c.add(plate([[-4.2,-4.5],[3.8,-4.5],[3.8,3.2],[2.6,4.5],[-3,4.5],[-4.2,3.2]],1.1,rb2,.35));k.extra('igcap',c,true);pt('ig',c,{zoom:4});
 const h=G(g);h.add(cyl(3,.3,dk));put(h,cyl(2.1,.6,k.mat('#d9d6cc',{roughness:.6})),0,0,.2);line(h,[[-1.4,0],[1.4,0]],.6,.9,'#26282a');const f=G(g,0,-4.9,.6);f.rotation.x=1.9;f.add(plate([[-4,-9],[4,-9],[4,0],[-4,0]],1,rb2,.3));h.add(f);f.position.set(0,-4.9*S,.4*S);k.extra('igcap',h);pt('ig',h,{zoom:4})}
/* ---- display panel on the leaning part of the rear face ---- */
const PF=(u,y,d=0)=>F(drv,-u,y,rearZ(y)-d-.02,[-1,0,0],[0,1,.33]),PC=PF(74,18);
{const q=[[51.4,31.2],[53.4,32.6],[57,33.1],[63,32.2],[72.5,30],[81,27.4],[83.8,26],[85.2,23.8],[85.8,20.8],[88,18],[97.4,10.6],[98,9.2],[95.8,4.4],[93.6,2.6],[91.6,2.4],[80,4.4],[69,5.9],[55,6.6],[52.6,7.8],[51.4,10]].map(([u,y])=>[u-74,(y-18)*1.053]);
 put(PC,plate(q,.35,glo,.08),0,0,-.1);const O2=(u,y)=>[u-74,(y-18)*1.053];
 const [vx,vy]=O2(69,15.9),L=LongLCD(model),sc=k.screen(25*S,13*S,512,(c,w,h,s)=>{if(!s.f&&s.on===undefined)s={on:true,f:L.frame()};if(s.on===false){c.fillStyle='#0b0c0c';c.fillRect(0,0,w,h);return}LongLCD.draw(c,w,h,s.f||L.frame())});L.act('disp');put(PC,sc,vx,vy,.42);pt('lcd',PC,{zoom:4.4,at:[(vx)*S,vy*S,.3*S]});
 const [dx,dy]=O2(57.1,29.3),D=G(PC,dx,dy,.3);D.add(plate(rr(3.6,2.7,2.6,10),.3,dz,.05));const db=G(D);db.add(plate(rr(2.1,1.5,1.3,8),1.6,btn,.4));pt('disp',db,{zoom:3.4});put(D,txt('DISPLAY',1.65),.4,-4,.1);
 const [jx,jy]=O2(90.2,10.1),J=G(PC,jx,jy,.3);J.add(ring(5.6,3.7,.35,dz));const jk=G(J,0,0,.1);jk.add(cyl(3.5,2.2,btn,{top:3.1}));for(let i=0;i<4;i++){const a=i*PI/2,t=new T.Mesh(new T.ShapeGeometry(k.shape([[0,.7],[.65,-.35],[-.65,-.35]].map(([x,y])=>[x*S,y*S]))),flat(ink));t.userData.ink=1;t.rotation.z=a-PI/2;put(jk,t,1.9*Math.cos(a),1.9*Math.sin(a),2.28)}dot(jk,0,0,.5,2.28);pt('key',jk,{zoom:3.4})}
/* ---- rear face ---- */
const RF=(u,y,d=0)=>F(drv,-u,y,rearZ(y)-d,[-1,0,0],[0,1,0]);
{const g=RF(40.2,4.4);const kn=G(g);put(kn,cyl(5.6,2.6,rb2),0,0,-.6);for(let i=0;i<36;i++){const a=i/36*2*PI,b=box(1.1,.45,2.4,rb2);b.rotation.z=a;put(kn,b,5.6*Math.cos(a),5.6*Math.sin(a),.8)}put(kn,cyl(4,.3,btn),0,0,2);dot(kn,0,3.6,.35,2.34);put(kn,txt('Z.S.',2),0,-.4,2.4);pt('speed',kn,{zoom:3.4})}
{const cb=G(drv),h=F(cb,-38.4,-17.5,48.6,[-1,0,0],[0,1,0]);h.add(rb(9,9.4,1.4,1.2,dr2));put(h,cyl(3.4,3.2,rb2,{top:2.9}),0,0,.8);
 const pth=[[-38.4,-17.5,45],[-38.4,-17.5,26],[-39,-18,8],[-41,-22,-10],[-43,-32,-26],[-44,-46,-38]];tube(cb,pth,2.5,rub);
 {const a=pth.at(-2),b=pth.at(-1),d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),n=d.map(v=>v/l),pl=F(cb,b[0],b[1],b[2],[1,0,0],[0,-n[2],n[1]]);put(pl,cyl(4.2,10,rb2,{top:3.4}),0,0,-1);put(pl,cyl(7,14,blk2),0,0,8);put(pl,cyl(7.6,8,blk2),0,0,12);for(let i=0;i<24;i++){const t=i/24*2*PI,q=box(.5,1.2,7,blk2);q.rotation.z=t;put(pl,q,7.7*Math.cos(t),7.7*Math.sin(t),16)}put(pl,ring(6.2,5.6,5,sil),0,0,20);put(pl,cyl(5.6,.5,dz),0,0,20.4)}pt('cable',cb,{zoom:10,n:[-.35,.2,-1],at:[-40*S,-26*S,-10*S]})}
scr(RF(38.4,-7.5),0,0,0,2.9);
{const v=RF(63.9,-9);put(v,plate(rr(5.8,7.4,2),.2,dr2,.05),15.6,-1.1,.02);seat(v,6.8);const vb=G(v);dome(vb,6.6,btn,1.4);pt('vtr',vb,{zoom:3.6});put(v,txt('VTR',2.8),-8,-11,.08);
 const f=RF(105,-21.2),q=G(f);q.rotation.z=-31*deg;put(q,plate(rr(2.1,9.4,2),.16,dr2,.04),0,0,0);put(q,plate(rr(1.4,8.6,1.3),.2,dz,.02),0,0,.05);
 line(RF(0,0),[[37,-46],[44.6,-40],[48.6,-33],[47.6,-24],[43.6,-14],[43,-4],[47,1.6],[53,4.4],[60,5.2],[66,4.8],[84,1],[104,-3],[108.6,-5],[110.6,-9],[110,-13]],.35,.06,'#17181a')}
/* ---- slope towards the lens: change-over knobs and their print ---- */
const FF=(s,y)=>{const L=[at(TIu,s),at(TIy,s)],B=[at(TBu,s),at(TBy,s)+1],f=(y-L[1])/(B[1]-L[1]),u=L[0]+(B[0]-L[0])*f,l=Math.hypot(B[0]-L[0],B[1]-L[1]),t=[(B[0]-L[0])/l,(B[1]-L[1])/l];return F(drv,-u,y,s,[0,0,-1],[t[0],-t[1],0])};
const co={};for(const [id,s,n,ns,ms,ss] of [['zoomk',78.2,'ZOOM',64.7,86.4,70.3]]){const g=FF(s,-33.6);g.add(cyl(8.6,.4,dz));const kb=G(g,0,0,.2);
 if(id=='focusk'){const q=[];for(let i=0;i<=44;i++){const a=.62+i/44*(2*PI-1.24),e=i%2?7.5:8.05;q.push([e*Math.cos(a),e*Math.sin(a)])}q.push([10,0]);kb.add(plate(q,6.2,rb2,.3));put(kb,cyl(5.6,.9,rb2,{top:5.2}),-.6,0,6.1);line(kb,[[6.4,0],[8.4,0]],1,6.3,'#8f9698')}
 else{kb.add(cyl(7.7,5.6,rb2,{top:7.3}));kb.add(loft([[0,.7],[.5,0],[7.4,0],[8,.8]].map(([z,e])=>[[-1+e,1.2],[2,2.9-e],[8.4,2.8-e],[10.8-e,2.2-e],[10.8-e,-2.2+e],[8.4,-2.8+e],[2,-2.9+e],[-1+e,-1.2]].map(([x,y])=>[x,y,z])),rb2,{crease:40}));line(kb,[[7.4,0],[9.8,0]],1,8.1,'#8f9698')}
 kb.rotation.z=-.6;
 co[id]=kb;pt(id,kb,{zoom:4});
 const w=n.length*1.9+1.4,l=FF(ns,-35.2);put(l,plate(rr(w/2,1.75,.5),.1,k.mat('#c9ced0',{roughness:.6}),.01),0,0,.02);put(l,txt(n,2.5,{color:'#1c1e20'}),0,0,.2);put(FF(ms,-42),txt('MANU.',2.1),0,0,.1);put(FF(ss,-42),txt('SERVO',2.1),0,0,.1)}
put(FF(121.8,-46.6),txt('REMOTE1',1.9),0,0,.12);put(FF(109,-46.6),txt('REMOTE2/',1.9),0,0,.12);put(FF(109.8,-48.9),txt('VIRTUAL',1.9),0,0,.12);put(FF(95.5,-48.9),txt('REMOTE3',1.9),0,0,.12);
line(FF(128.2,-49.6),[[0,1.4],[0,-1.2]],.3,.12);line(FF(116.4,-49.6),[[.6,2],[0,2],[0,-.6]],.3,.12);line(FF(102,-50.2),[[0,1],[-1.4,-1.2]],.3,.12);
/* two fixing feet under the barrel */
for(const s of [60,99.3]){const g=F(drv,-20,-29.6,s,[0,0,-1],[-.86,.5,0]);put(g,rb(8,11,5,3,dru,.5),0,1.6,-4.6);scr(g,0,2.6,.4,2.9)}
/* ---- 20-pin connectors on the underside ---- */
const jack=(id,s,u,y,tx,n,big3)=>{const h=F(drv,-u,y,s,[0,0,-1],[1,0,0]);if(tx)h.rotateY(tx);
 if(big3){put(h,rb(19.6,19.4,4.4,2,dru,.5),0,0,-3.2)}else put(h,plate(rr(8.8,8.8,2),.3,dr2,.1),0,0,-.1);const zz=big3?1.2:.2,j=G(h,0,0,zz);j.add(ring(6.7,5.9,2.6,sil));j.add(ring(5.9,5.2,2.2,blk2));put(j,cyl(5.3,.6,dk),0,0,0);put(j,cyl(4.1,1.6,k.mat('#191b1d',{roughness:.7})),0,0,0);for(const a of [90,210,330])put(j,box(1.3,1.3,1.8,dk),5.2*Math.cos(a*deg),5.2*Math.sin(a*deg),.4);for(const [q,m] of [[3,4],[1.5,5],[0,4],[-1.5,5],[-3,2]])for(let i=0;i<m;i++)put(j,cyl(.28,.7,'#b9a35c'),(i-(m-1)/2)*1.45,q*.92,1.6);
 for(const [x,yy] of big3?[[7.4,-7],[-7.4,-7],[7.4,7]]:[[7.4*(id=='rem1'?1:-1),-7.6],[7.6,7.6]])scr(h,x,yy,zz-(big3?0:0),1.2);
 k.extra('caps',j);
 /* rubber caps: a drop with its point towards the lens and the rear */
 const tip=.62,c=G(h,0,0,zz),drop=(r,l,w)=>{const q=[];for(let a=tip+w;a<tip+2*PI-w+.01;a+=(2*PI-2*w)/36)q.push([r*Math.cos(a),r*Math.sin(a)]);q.push([l*Math.cos(tip),l*Math.sin(tip)]);return q};
 if(!big3){c.add(plate(drop(8.8,14.4,.86),3.4,rb2,.6));put(c,cyl(6.6,1.5,rb2,{top:5.6}),0,0,3.3);put(c,txt('20',2,{color:'#050607'}),0,0,4.95)}
 else{c.add(plate(rr(9.4,9.6,3,8),2.6,rb2,.4));c.add(loft([[2.4,1],[6,.97],[7.6,.86],[8.2,.68]].map(([z,e])=>drop(9.2,13.2,.7).map(([a,b])=>[a*e,b*e,z])),rb2,{crease:36}));put(c,cyl(6,.6,rb2,{top:5.4}),-.6,-.4,8.1)}
 k.extra('caps',c,true);pt(id,j,{zoom:4.4});pt(id,c,{zoom:4.4});
 /* an open cap hangs on its strap, on the side of the lens */
 const w=G(h,2,big3?18:16.6,2.4);w.rotation.x=-.45;const f=G(w);f.rotation.z=tip+PI-.35;f.add(plate(big3?drop(9.2,13.2,.7):drop(8.2,13.8,.86),big3?4.6:3,rb2,.6));put(f,cyl(6.4,1.2,rb2,{top:5.6}),0,0,big3?4.6:3);k.extra('caps',w)};
jack('rem1',139.4,48,-55,0,'REMOTE1');jack('rem2',121,48,-55,0,'REMOTE2');jack('rem3',102.6,48,-55,0,'REMOTE3');
for(const s of [82])scr(F(drv,-50,at(TBy,s)-.02,s,[0,0,-1],[1,0,0]),0,0,0,2.6);
/* ================= hand strap ================= */
const strap=G(drv);{const web=k.mat('#141516',{roughness:.95}),wv=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#777';g.fillRect(0,0,64,64);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=(i+j)%2?'#d8d8d8':'#1c1c1c';g.beginPath();g.ellipse(i*8+4,j*8+4,3.7,2.7,0,0,7);g.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();web.bumpMap=wv;web.bumpScale=.03;web.side=T.DoubleSide;web.shadowSide=T.BackSide;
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
 pt('strap',strap,{zoom:8,n:[-1,.1,.1],at:[-108.5*S,-40*S,108*S]});k.extra('strap',strap,true)}
/* ================= movement: rings, levers, switches and lamp follow the practice page ================= */
{const span=(A)=>{const v=Object.values(A);return (Math.max(...v)-Math.min(...v))*deg},zs=span(zA),fs=(mA['∞']-mA['0.8'])*deg,is=(iA['5.6']-iA.C)*deg;
 const B={up:'key',down:'key',left:'key',right:'key',set:'key',disp:'disp',pan:'pan',isoff:'isoff'},z0={};for(const id of ['key','disp','pan','isoff'])z0[id]=k.parts[id][0].obj.position.z;
 const sp=k.parts.speed[0].obj;let lm=null;k.parts.isled[0].obj.traverse(q=>{if(q.isMesh&&!lm)lm=q});lm.material=lm.material.clone();
 k.screens.push(s=>{const x=(s&&s.x)||{};zr.rotation.z=(1-(x.zoom??1))*zs;fr.rotation.z=(x.foc||0)*fs;irr.rotation.z=(x.iris||0)*is;mr.rotation.z=(x.mac||0)*30*deg;
  amK.position.x=(x.am=='M'?5:-3.6)*S;co.zoomk.rotation.z=x.zk=='M'?-(PI-.6):-.6;sp.rotation.z=((x.vol??.5)-.5)*-4.4;
  k.sl_mode.position.x=(x.mode=='P'?-3:0)*S;k.sl_eff.position.x=(x.eff=='V'?-.8:.7)*S;k.islev.rotation.z=(x.lock===0?-12.6:0)*deg;
  const on=!!x.led;lm.material.color.set(on?'#63ff7a':'#33443a');lm.material.emissive&&lm.material.emissive.set(on?'#2bd44a':'#000000');
  const p=B[x.press];for(const id in z0)k.parts[id][0].obj.position.z=z0[id]-(p==id||id=='pan'&&x.hold?.5*S:0);const j=k.parts.key[0].obj;j.rotation.y=x.press=='right'?.22:x.press=='left'?-.22:0;j.rotation.x=x.press=='up'?-.22:x.press=='down'?.22:0});k.screens.at(-1)({})}
/* The side each control faces, for the camera flight. Without a value it is the control's own front; what lies flat on top is seen from behind. */
{k.scene.updateMatrixWorld(true);const Wn={am:[.5,.82,-.35],irisb:[.4,.85,-.35],speed:[-.9,.05,-.8],zoomk:[.5,-.75,-.75]};
for(const id in k.parts)for(const p of k.parts[id]){const pq=p.obj.parent.getWorldQuaternion(new T.Quaternion()).invert();if(Wn[id])p.o.n=new T.Vector3(...Wn[id]).applyQuaternion(pq).toArray();else if(!p.o.n){const v=new T.Vector3(0,0,1).applyQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()));if(v.y>.9)v.set(0,1,-.6);p.o.n=v.applyQuaternion(pq).toArray()}}}
};
