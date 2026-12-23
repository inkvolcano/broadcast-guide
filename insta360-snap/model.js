/* Insta360 Snap Selfie Screen with Light, 3D model. Published size 67.5 x 103 x 8.2 mm, cable 80 mm.
   Front: measured in Insta360's front photo (10.2 pixels per mm). Back and the cover's hinge: product photo from behind.
   Raised pads on the cover: Insta360's line drawing of the closed cover, straightened. Bundle parts: Insta360's product photos.
   All numbers are millimetres. 0,0,0 is the middle of the front of the housing, y is up, +z is the front. */
const SN={};
SN.build=k=>{
 const T=k.T,put=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p&&p.add(o);return o},PI=Math.PI,root=k.group(null,0,5.2,0);root.scale.setScalar(.035);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const WHITE=mk('#a6a9ad',{roughness:.45}),RING=mk('#6c7074',{roughness:.6}),STRIP=mk('#7f8389',{roughness:.45}),GLASS=mk('#08080a',{roughness:.12,metalness:.2}),COVER=mk('#8f9399',{roughness:.85,metalness:0}),PAD=mk('#989ca2',{roughness:.85,metalness:0}),PANEL=mk('#6a6f76',{roughness:.5,metalness:.25}),SEAM=mk('#4b4f53',{roughness:.8}),INK=mk('#1f2226'),DARK=mk('#141517'),PIT=mk('#030304',{roughness:1}),STEEL=mk('#8d9094',{metalness:.85,roughness:.3}),ORANGE=mk('#c0440c'),SOFT=mk('#83878d',{roughness:.7}),LED=mk('#d9dcff',{roughness:.3}),YEL=mk('#b8871a',{roughness:.85,metalness:0}),YELP=mk('#bd8f22',{roughness:.85,metalness:0}),YELD=mk('#8d6a14',{roughness:.85,metalness:0}),CARD=mk('#b3a878',{roughness:.55}),GOLD=mk('#a8740b');
 const surf=(pos,idx,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setIndex(idx);g.computeVertexNormals();
  const n=g.attributes.normal,c=[0,1,2].map(i=>pos.reduce((a,p)=>a+p[i],0)/pos.length);let d=0;pos.forEach((p,i)=>d+=(p[0]-c[0])*n.getX(i)+(p[1]-c[1])*n.getY(i)+(p[2]-c[2])*n.getZ(i));if(d<0){for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]];g.setIndex(idx);g.computeVertexNormals()}return k.mesh(g,m)};
 const grid=(rows,m)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}const o=surf(rows.flat(),idx,m),v=o.geometry.attributes.normal;
  /* closed loops: same normal at the first and last point, so no line shows where they meet */
  rows.forEach((r,j)=>{const p=j*n,q=p+n-1;if(Math.hypot(...r[0].map((x,i)=>x-r[n-1][i]))<1e-6){const u=new T.Vector3(v.getX(p)+v.getX(q),v.getY(p)+v.getY(q),v.getZ(p)+v.getZ(q)).normalize();v.setXYZ(p,u.x,u.y,u.z);v.setXYZ(q,u.x,u.y,u.z)}});return o};
 const line=(p,r,m)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)),true,'catmullrom',.02),p.length*2,r,5,true),m);
 /* rounded rectangle, e = 2 is a round corner, a little more is squarer */
 const rr=(w,h,r,e=2,n=14)=>{const o=[],P=(c)=>Math.sign(c)*Math.pow(Math.abs(c),2/e);for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([a*(w/2-r)+r*P(Math.cos(t)),b*(h/2-r)+r*P(Math.sin(t))])}return o};
 const circ=(r,n=72)=>[...Array(n)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n)]);
 const flat=(p,m,z=0,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ShapeGeometry(s,24),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,z);g.computeVertexNormals();return k.mesh(g,m)};
 const lathe=(p,m,n=72)=>grid(p.map(([r,z])=>[...Array(n+1)].map((_,i)=>[r*Math.cos(i*2*PI/n),r*Math.sin(i*2*PI/n),z])),m);
 /* polygon with rounded corners: [x, y, radius] */
 const poly=(p,n=6)=>{const o=[];p.forEach(([x,y,r=0],i)=>{if(!r)return o.push([x,y]);const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length],u=[a[0]-x,a[1]-y],v=[b[0]-x,b[1]-y],lu=Math.hypot(...u),lv=Math.hypot(...v),an=Math.acos((u[0]*v[0]+u[1]*v[1])/lu/lv),d=Math.min(r/Math.tan(an/2),lu*.48,lv*.48),A=[x+u[0]/lu*d,y+u[1]/lu*d],B=[x+v[0]/lv*d,y+v[1]/lv*d];for(let j=0;j<=n;j++){const t=j/n,s=1-t;o.push([s*s*A[0]+2*s*t*x+t*t*B[0],s*s*A[1]+2*s*t*y+t*t*B[1]])}});return o};
 /* plate from an outline, from z0 to z1 with a soft edge b */
 const plate=(p,z0,z1,m,b=.2,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));const g=new T.ExtrudeGeometry(s,{depth:Math.max(.01,z1-z0-2*b),bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:1});g.translate(0,0,z0+b);return k.mesh(g,m)};
 const at=(p,x,y)=>p.map(q=>[q[0]+x,q[1]+y]),loop=(w,h,r,e)=>(i,z)=>{const p=rr(w-2*i,h-2*i,Math.max(r-i,.6),e);return [...p,p[0]].map(q=>[...q,z])};
 const turn=(p,rx=0,ry=0,rz=0)=>{const g=new T.Group;g.rotation.set(rx,ry,rz);p.add(g);return g};
 const TH=6.4;
 /* one selfie screen without its cover. o: width, height, light, glass, display */
 const unit=(G,o)=>{const {W,H}=o,E=2.35,ring=loop(W,H,11.6,E),X=W/2,parts={};
  G.add(grid([[1.6,-TH],[.8,-TH+.12],[.25,-TH+.55],[.02,-TH+1.3],[0,-TH+2],[0,-.9],[.1,-.45],[.32,-.15],[.7,0],[1,0]].map(q=>ring(...q)),WHITE),flat(rr(W-3.2,H-3.2,10,E),WHITE,-TH));
  /* four small pads and the name on the back */
  for(const a of [-1,1])for(const b of [-1,1]){const q=turn(G,0,0,a*b*PI/4);q.position.set(a*(X-11.2),b*(H/2-11.2),0);q.add(plate(rr(4.4,1.9,.9),-TH-.22,-TH+.1,SOFT,.1))}
  const t=put(G,new T.Group,0,0,-TH-.06);t.rotation.y=PI;t.add(k.text(o.back,{h:3.1,color:'#7d8288'}));
  /* side bulge with the two buttons */
  const bt=o.by;G.add(plate(poly([[X-3,bt[0]+4],[X,bt[0]+5.4,3],[X+1,bt[0]+1,3],[X+1,bt[3]-1,3],[X,bt[3]-5.4,3],[X-3,bt[3]-4]]),-TH+.9,-.9,WHITE,.6));
  [[bt[0],bt[1]],[bt[2],bt[3]]].forEach(([a,b],i)=>{const f=put(G,new T.Group,X+.95,(a+b)/2,-TH/2);f.rotation.y=PI/2;const g=new T.Group;f.add(g);g.add(flat(rr(3.5,a-b+.5,1.1),SEAM,.06),plate(rr(2.9,a-b,1),-.2,.9,WHITE,.25));parts['b'+i]=g});
  /* glass and display */
  const s=put(G,new T.Group,0,o.gy,0);s.add(plate(rr(o.gw,o.gh,o.gr,2.2),-.3,.12,GLASS,.1));const d=k.screen(45.7,76.2,900,(c,w,h,st)=>SNS.draw(c,w,h,st));put(s,d,0,o.dy-o.gy,.18);put(s,k.text('Insta360',{h:2.5,color:'#9a9ea3'}),0,o.ny-o.gy,.17);parts.screen=s;
  /* cable to the phone */
  const c=put(G,new T.Group,0,-H/2,-TH/2),sec=(w,t,y)=>{const p=rr(w,t,Math.min(t/2-.05,1.9));return [...p,p[0]].map(q=>[q[0],y,q[1]])};
  c.add(grid([[11.4,4.6,.6],[11.5,4.8,0],[11.5,4.8,-4.2],[11.1,4.5,-5.2],[9.3,3.7,-7.4],[8.9,3.5,-9],[8.9,3.5,-53.5],[9.3,3.8,-55.5],[11.3,5,-59.6],[11.7,5.3,-61],[11.7,5.3,-74.6],[11.2,4.9,-75.2]].map(q=>sec(...q)),WHITE));
  {const e=turn(c,PI/2);e.position.y=-75.2;e.add(flat(rr(11.2,4.9,1.9),WHITE,0));const pl=turn(c,PI/2);pl.position.y=-81.8;const q=(i,z)=>{const p=rr(8.3-2*i,2.5-2*i,1.24-i);return [...p,p[0]].map(a=>[...a,z])};pl.add(grid([q(0,-6.8),q(0,-.1),q(.1,0),q(.32,0),q(.36,-5)],STEEL),flat(rr(7.6,1.8,.85),PIT,-4.9),plate(rr(6.2,.7,.1),-5,-.8,DARK,.05))}
  put(c,flat(rr(5.6,10.5,.3),DARK),0,-68,2.67);{const n=turn(c,0,0,-PI/2);n.position.set(0,-68,2.72);n.add(k.text('Insta360',{h:1.5,color:'#9a9ea3'}))}
  parts.cable=c;return parts};
 const main=k.group(root),W=67.5,H=103,X=W/2,P=unit(main,{W,H,gy:.2,gw:54.8,gh:90.8,gr:5.6,dy:2.9,ny:-40.5,by:[-7.4,-18.5,-20.3,-31.2],back:'Insta360 | AMIRO'});
 k.part('touchscreen',P.screen,{n:[.05,.05,1],at:[0,2.5,.2],zoom:8});
 k.part('power-button',P.b0,{press:1,n:[.9,.1,.55],at:[0,0,.9],zoom:3.2});k.part('mirror-button',P.b1,{press:1,n:[.9,.1,.55],at:[0,0,.9],zoom:3.2});
 k.part('usb-cable',P.cable,{n:[.1,.05,1],at:[0,-68,2.7],zoom:6});
 /* light around the screen */
 {const g=k.group(main),o=rr(W-2,H-2,10.7,2.35),i=rr(55.2,91.2,5.8,2.2).map(q=>[q[0],q[1]+.2]).reverse();g.add(flat(o,RING,.02,[i]));k.part('light',g,{n:[.1,.1,1],at:[30.4,20,.05],zoom:7});
  const on=new T.MeshBasicMaterial({color:'#fffdf2'}),gl=k.group(main);gl.add(flat(o,on,.045,[i]));k.extra('light-on',gl)}
 /* strip with the two light buttons */
 for(const [id,a] of [['color-temperature-button',-1],['light-button',1]]){const g=put(main,new T.Group,a*8.05,-48.1,.05),p=a<0?poly([[-8.05,3],[8.05,3],[8.05,-2.8],[-8.05,-2.8]]):poly([[-8.05,3],[8.05,3],[8.05,-2.8],[-8.05,-2.8]]);g.add(flat(p,STRIP,.02));const s=put(g,new T.Group,a<0?-1.15:.95,0,.05);
  if(a<0){s.add(flat(circ(.85),INK,0),flat(circ(.5),STRIP,.01),put(null,flat(rr(1.05,2.3,.5),INK),0,1),put(null,flat(rr(.55,1.9,.25),STRIP),0,1,.012),flat(circ(.24),INK,.02),put(null,flat(rr(.2,1.3,.09),INK),0,.55,.02))}
  else{s.add(flat(circ(.8),INK,0,[circ(.48).reverse()]));for(let i=0;i<8;i++){const r=turn(s,0,0,i*PI/4);put(r,flat(rr(.26,.55,.12),INK),0,1.42)}}
  k.part(id,g,{press:1,n:[.05,-.1,1],at:[a<0?-1.15:.95,0,.1],zoom:3.2})}
 {const f=put(main,new T.Group,10.6,-H/2,-2.6),g=new T.Group;f.rotation.x=PI/2;f.add(g);g.add(flat(circ(.62),SEAM,.03),flat(circ(.5),LED,.06));k.part('indicator-light',g,{n:[.15,-.8,.6],at:[0,0,.1],zoom:2.6})}
 /* protective cover: strip on the back, side, front leaf and the flap with magnets */
 main.add(put(null,plate(poly([[-34.3,36.7,1],[-28.4,36.7,1.2],[-28.4,-36.7,1.2],[-34.3,-36.7,1]]),-.65,0,COVER,.15),0,0,-TH));
 const sp=put(main,new T.Group,-34.3,0,-TH-.3),lf=put(sp,new T.Group,0,0,TH+1.75),fl=put(lf,new T.Group,67.8,0,-.6);
 sp.add(k.mesh(new T.CylinderGeometry(.42,.42,73.2,16),COVER),k.mesh(new T.CylinderGeometry(.5,.5,73.2,16),COVER));sp.children[1].position.z=TH+1.2;
 {const q=turn(sp,0,PI/2);q.position.z=(TH+1.2)/2;q.add(plate(rr(TH+1.2,73.3,.3),-.35,.35,COVER,.12))}
 {const g=k.group(lf),o=poly([[.1,36.7],[1.1,37.6,.5],[1.1,51.2,10],[67.8,51.2,11],[67.8,-51.2,11],[1.1,-51.2,10],[1.1,-37.6,.5],[.1,-36.7]],12);g.add(plate(o,-1.15,0,COVER,.25));
  /* pads: two stars of six, a square and two bars */
  const pad=(p,h=.75)=>g.add(plate(p,-.1,h,PAD,.38)),cx=41;
  for(const cy of [28.4,-28.4])for(const a of [-1,1]){for(const b of [-1,1])pad(at(poly([[a*1.9,b*18.6,3],[a*21,b*18.6,5],[a*21,b*10.6,1.4],[a*1.9,b*2.9,.8]]),cx,cy));pad(at(poly([[a*4.2,0,1],[a*21,7,1],[a*21,-7,1]]),cx,cy))}
  pad(at(rr(11.6,14.6,2.4),cx,0));for(const a of [-1,1])pad(at(rr(3.2,14.6,1.5),cx+a*19.4,0));
  put(g,plate(circ(.75),-.1,.06,ORANGE,.02),13.2,40);const s=(t,h,y,c)=>{const n=turn(g,0,0,PI/2);n.position.set(13.2,y,.06);n.add(k.text(t,{h,color:c}))};s('Selfie Screen with Light',1.9,24,'#6d7278');s('Insta360 Snap | AMIRO',3,-22.5,'#eef0f2');
  k.part('protective-cover',g,{n:[-.2,.1,1],at:[13,8,.1],zoom:9})}
 {const g=k.group(lf);put(g,plate(rr(39.4,95.7,6.4),-.3,0,PANEL,.12),43,0,-1.14);k.part('anti-touch-area',g,{n:[.1,.05,-1],at:[43,0,-1.5],zoom:9})}
 {const g=k.group(fl);g.add(plate(poly([[-.4,36.7],[7.4,36.7,2],[7.4,1.9,2],[-.4,1.9]]),-.5,.5,COVER,.2));for(const y of [26.2,11.5])g.add(put(null,plate(rr(3,9.6,1.1),.3,1.2,PAD,.35),3.8,y));k.part('magnet-flap',g,{n:[.5,.1,1],at:[3.8,19,1.2],zoom:4.5})}
 SN.door=q=>{sp.rotation.y=-q*PI/2;lf.rotation.y=-q*PI/2;fl.rotation.y=(1-q)*PI/2};
 /* magnetic ring, stuck to the back */
 {const f=put(main,new T.Group,0,20,-TH-.05);f.rotation.y=PI;const g=new T.Group;f.add(g);g.add(plate(circ(27.5,96),0,.6,mk('#8f9398',{roughness:.45}),.12,[circ(21.8,96).reverse()]));k.part('magnetic-ring',g,{n:[.1,.1,1],at:[0,-24.6,.6],zoom:7});k.extra('ring',f)}
 /* selfie screen without light, next to it */
 {const g=put(root,new T.Group,92,0,0);unit(g,{W:60,H:100,gy:0,gw:55.2,gh:95.6,gr:6.4,dy:5.4,ny:-41,by:[-5.9,-17.3,-18.6,-30],back:'Insta360'});g.add(put(null,plate(poly([[-30.4,37,1],[-24.6,37,1.2],[-24.6,-37,1.2],[-30.4,-37,1]]),-.65,0,COVER,.15),0,0,-TH));k.part('screen-without-light',g,{n:[.1,.05,1],at:[0,46,.2],zoom:11});k.extra('no-light',g)}
 /* Inspo Remote Bundle: stand, Card Remote, wireless charger */
 {const B=put(root,new T.Group,0,-138,0);k.extra('bundle',B);
  const st=put(B,new T.Group,98,0,0),th=21*PI/180,L=98,F=45;
  /* panel of the stand: thin edge with a raised middle */
  const panel=(G,w,h,d,hole)=>{const c=[0,h/2],o=at(rr(w,h,11,2.3),0,h/2),i=at(rr(w-9,h-9,7.5,2.3),0,h/2),hl=hole?[hole]:[];G.add(plate(o,-1.6,.2,YEL,.5,hl),plate(i,0,d,YELP,1.1,hl))};
  {const g=put(st,new T.Group,0,98.4,8.5);panel(g,67.5,103,2.8);const r=plate(circ(27,96),2.7,2.88,mk('#a4a6a8'),.05,[circ(21.3,96).reverse()]);put(g,r,0,70);
   const b=turn(g,0,PI);b.position.set(0,0,-1.65);const O=rr(1,1,.1);b.add(put(null,k.text('Insta360',{h:3.2,color:'#6b5010'}),0,70,.05));
   {const a=[];for(let i=0;i<=60;i++){const t=-PI/2+.2+(2*PI-.4)*i/60;a.push([27*Math.cos(t),70+27*Math.sin(t)])}const key=[...a,[-4.6,38],[-4.6,22],[-3.2,19],[0,17.8],[3.2,19],[4.6,22],[4.6,38]];b.add(line(key.map(q=>[...q,.03]),.16,YELD),line(circ(21.3,60).map(q=>[q[0],q[1]+70,.03]),.16,YELD))}
   k.part('inspo-stand',g,{n:[.15,.1,1],at:[0,22,2.9],zoom:11})}
  /* hinge: two rolls with a gap for the cable */
  for(const a of [-1,1]){const r=k.mesh(new T.CylinderGeometry(2.6,2.6,16.5,28),YEL);r.rotation.z=PI/2;put(st,r,a*19-3,96.6,9);const d=k.mesh(new T.CylinderGeometry(2,2,5,20),DARK);d.rotation.z=PI/2;put(st,d,a*19+7.4,96.6,9)}
  {const g=put(st,new T.Group,0,3.6,F);const f=turn(g,-th),hole=at(rr(33,56,1.6),0,43);panel(f,67.5,L,2.6,hole.slice().reverse());
   k.part('stand-leg',g,{n:[.15,.1,1],at:[24,45,-16],zoom:11})}
  {const g=k.group(st),y1=3.6+70*Math.cos(th),z1=F-70*Math.sin(th),z0=F-56,y0=3.6,len=Math.hypot(y1-y0,z1-z0),f=put(g,new T.Group,0,y0,z0);f.rotation.x=Math.atan2(z1-z0,y1-y0);f.add(plate(at(rr(32,len,.6),0,len/2),-.6,.6,YELP,.2),plate(at(rr(33.6,24,1),0,len*.42),-1.9,-.4,YEL,.3));
   const b=turn(g,-PI/2);b.add(plate(rr(67.5,91,9,2.3),2.4,3.6,YEL,.3),plate(rr(62,84,8,2.3),0,2.6,YELP,.8));k.part('card-holder',g,{n:[.3,.4,.8],at:[-20,3.6,-30],zoom:9})}
  /* Card Remote */
  const cr=put(B,new T.Group,206,92,0),hole=at(rr(4.2,2,.95),-22.2,37.3);
  {const g=k.group(cr);g.add(plate(rr(54.6,81,4.4),-1,1,CARD,.25,[hole.slice().reverse()]));const n=turn(g,0,0,PI/2);n.position.set(0,-9.6,1.05);n.add(k.text('[ Card Remote ]',{h:2.3,color:'#8a5e05'}));k.part('card-remote',g,{n:[.1,.05,1],at:[0,-28,1],zoom:7})}
  {const g=put(cr,new T.Group,0,24,1);g.add(flat(circ(6.5),mk('#b3a878',{roughness:.55}),.02));for(const a of [-1,1])for(const b of [-1,1]){const q=turn(g,0,0,a*b*PI/4);q.position.set(a*2.1,b*2.1,0);q.add(plate(rr(2.6,.85,.4),0,.12,GOLD,.04))}k.part('card-button',g,{press:1,n:[.05,.05,1],at:[0,0,.1],zoom:3.6})}
  {const g=put(cr,new T.Group,19.9,25,1);g.add(flat(circ(.55),mk('#7d7452'),.03));k.part('card-light',g,{n:[.05,.05,1],at:[0,0,.1],zoom:3})}
  {const g=k.group(cr),S=mk('#b5b7ba',{roughness:.8}),str=p=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q))),40,.55,8,false),S);
   g.add(str([[-23,37.6,1],[-25.5,36.6,1.7],[-28.4,35,.6],[-40,22,.5],[-52.6,8.4,.5]]),str([[-23,37,-1],[-25.5,36,-1.4],[-28.4,34.2,.3],[-40.6,21.2,.4],[-53.2,7.7,.4]]),str([[-23,37.6,1],[-22.2,37.4,0],[-23,37,-1]]),put(null,k.mesh(new T.SphereGeometry(1.4,16,12),S),-28.6,34.8,.4));
   const b=put(g,new T.Group,-56.2,4,.4);b.rotation.z=-.73;b.add(k.mesh(new T.LatheGeometry([[0,-4.8],[3.9,-4.8],[4.6,-4.3],[4.75,-3.4],[4.1,1.8],[3.4,4.2],[2.8,4.8],[0,4.9]].map(q=>new T.Vector2(...q)),40),CARD));k.part('lanyard',g,{n:[.1,.1,1],at:[-40,21.6,1],zoom:6})}
  /* wireless charger, lying on the table */
  {const c=put(B,new T.Group,206,0,14),f=turn(c,-PI/2);
   {const g=k.group(f);g.add(lathe([[0,0],[48,0],[49.6,.5],[50,1.6],[50,3],[49.5,4.6],[47.6,6.6],[44.5,7.6],[42.5,7.7],[0,7.7]],WHITE,96));const z=flat([[.55,2.9],[-2,-.35],[-.15,-.35],[-.65,-2.9],[2,.45],[.2,.45]],INK,7.76);g.add(z);k.part('wireless-charger',g,{n:[.1,-.5,1],at:[0,12,7.7],zoom:8})}
   {const g=put(f,new T.Group,.8,-35.4,7.7);g.add(flat(circ(.45),DARK,.05));k.part('charger-light',g,{n:[.05,-.5,1],at:[0,0,.1],zoom:3})}
   {const p=put(c,new T.Group,0,2.6,49.9),g=new T.Group;p.add(g);g.add(plate(rr(10,4,1.9),-1.5,.12,WHITE,.05),flat(rr(8.8,3,1.45),SEAM,.14),flat(rr(8.3,2.5,1.2),PIT,.16),flat(rr(6.3,.6,.1),DARK,.18));k.part('charger-port',g,{n:[.1,.1,1],at:[0,0,.2],zoom:3.5})}}
 }
 SN.door(1)};
