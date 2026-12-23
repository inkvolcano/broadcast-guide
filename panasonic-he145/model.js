/* Panasonic AW-HE145, 3D model.
   Scale: 1 unit = 30 mm. Everything is built in millimetres inside one group that is scaled by 1/30.
   Overall 213 x 266.6 x 219.6 mm, as on the maker's appearance drawing (installation instructions, page 22). The shell has the same
   measurements as the AW-UE150A, so it uses the same surfaces; the rear panel, the underside and the bracket are measured for this camera.
   Pairs of numbers are positions on the drawings, turned into millimetres here:
     F  front (300 dpi)   S  side     R  rear panel (page 22, 900 dpi)   B  underside (operating instructions page 15, 400 dpi)
     A  mount bracket (installation instructions page 9, 400 dpi)
   x to the right as seen from the front, y up from the feet, z towards the lens. The pan axis is x = 0, z = 0. */
window.HE145_BUILD=(k,model)=>{
 const T=k.T,P=5.9055,q=10.03,white=model=='white';
 const FX=u=>(u-763)/P,FY=v=>(1655-v)/P,SZ=u=>(583-u)/P,SY=v=>(1605-v)/P;
 const b=4.198,B=(u,v)=>[-(u-806)/b,90.9-(1477-v)/b],R=(u,v)=>[(u-943)/q,2.4+(753-v)/q],A=(u,v)=>[(u-498)/4.8,(v-683)/4.8];
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(.5,-4.45,.55);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z);

 /* ---- finishes ---- */
 const grain=(()=>{const c=document.createElement('canvas'),n=c.width=c.height=256,g=c.getContext('2d');let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;g.fillStyle='#808080';g.fillRect(0,0,n,n);
  for(let i=0;i<6000;i++){const v=95+rnd()*100|0,x=rnd()*n,y=rnd()*n,r=.6+rnd()*1.4;g.fillStyle=`rgb(${v},${v},${v})`;for(const a of [-n,0,n])for(const b of [-n,0,n]){if(x+a<-3||x+a>n+3||y+b<-3||y+b>n+3)continue;g.beginPath();g.arc(x+a,y+b,r,0,7);g.fill()}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(.045,.045);t.anisotropy=8;return t})();
 const mt=(c,o)=>k.mat(c,o),rough=(c,n,o)=>{const m=mt(c,{roughness:.6,metalness:.1,name:n,...o});m.bumpMap=grain;m.bumpScale=.004;return m};
 const BODY=white?rough('#e4e7e7','body'):rough('#1d1f23','body',{roughness:.5,metalness:.25}),PANEL=mt('#17181b',{roughness:.6}),BLK=mt('#0f1012',{roughness:.45}),GLOSS=mt('#08090b',{roughness:.12,metalness:.2}),DEEP=mt('#040405'),SEAM=white?'#8b9292':'#060607',
  SIL=mt('#c4c8c9',{metalness:.85,roughness:.32}),NI=mt('#d8d3c4',{metalness:.7,roughness:.35}),STEEL=mt('#a9aeb0',{metalness:.8,roughness:.4}),GOLD=mt('#d9b45a',{metalness:.85,roughness:.3}),WH=mt('#f2f4f4',{roughness:.4}),MILK=mt('#f4f8f8',{roughness:.25,emissive:'#000000'}),RUB=mt('#26282a',{roughness:.95}),INK=white?'#2a2d2f':'#e9eceb';

 /* ---- shape tools ---- */
 /* average the normals where the surface runs on, keep the folds sharp */
 const soften=(g,lim=.9)=>{g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,h={},s=n.array.slice();for(let i=0;i<p.count;i++)(h[[p.getX(i),p.getY(i),p.getZ(i)].map(x=>x.toFixed(2))]??=[]).push(i);
  for(const l of Object.values(h))for(const i of l){let x=0,y=0,z=0;for(const j of l){const d=s[3*i]*s[3*j]+s[3*i+1]*s[3*j+1]+s[3*i+2]*s[3*j+2];if(d>lim){x+=s[3*j];y+=s[3*j+1];z+=s[3*j+2]}}const w=Math.hypot(x,y,z)||1;n.setXYZ(i,x/w,y/w,z/w)}return g};
 const lay=g=>{const {position:p,normal:n}=g.attributes,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i)),c=Math.abs(n.getY(i)),e=Math.abs(n.getZ(i));u[2*i]=a>c&&a>e?p.getZ(i):p.getX(i);u[2*i+1]=c>=a&&c>e?p.getZ(i):p.getY(i)}g.setAttribute('uv',new T.Float32BufferAttribute(u,2));return g};
 const solid=(v,m,lim)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));soften(g,lim);lay(g);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 /* a surface through rows of points; every row has the same number of points */
 const skin=(rows,m,{ring=false,lim,flip=false}={})=>{const v=[],n=rows[0].length;for(let r=0;r<rows.length-1;r++)for(let i=0;i<(ring?n:n-1);i++){const j=(i+1)%n,a=rows[r][i],b=rows[r][j],c=rows[r+1][i],d=rows[r+1][j];flip?v.push(...a,...c,...b,...b,...c,...d):v.push(...a,...b,...c,...b,...d,...c)}return solid(v,m,lim)};
 const fan=(pts,c,m,flip)=>{const v=[];for(let i=0;i<pts.length-1;i++)flip?v.push(...c,...pts[i+1],...pts[i]):v.push(...c,...pts[i],...pts[i+1]);return solid(v,m)};
 const lathe=(p,m,a0=0,a1=Math.PI*2,n=96)=>{const rows=p.map(([r,y])=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [Math.sin(a)*r,y,Math.cos(a)*r]}));return skin(rows,m,{lim:.93})};
 const rc=(pts,n=6)=>pts.flatMap((p,i)=>{const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length],r=p[2]||0;if(!r)return [[p[0],p[1]]];const to=t=>{const l=Math.hypot(t[0]-p[0],t[1]-p[1]),d=Math.min(r,l*.49)/l;return [p[0]+(t[0]-p[0])*d,p[1]+(t[1]-p[1])*d]},u=to(a),w=to(b);return Array.from({length:n+1},(_,j)=>{const t=j/n,s=1-t;return [0,1].map(c=>s*s*u[c]+2*s*t*p[c]+t*t*w[c])})});
 const plate=(pts,d,m,b=.3)=>k.ext(k.shape(rc(pts)),d,m,b),rb=(w,h,d,r,m,b=.2)=>k.rbox(w,h,d,r,m,b),rect=(w,h,d,m)=>k.put(new T.Group,k.box(w,h,d,m),0,0,d/2);
 const holed=(pts,holes,d,m)=>{const s=k.shape(rc(pts));for(const h of holes)s.holes.push(new T.Path(rc(h).map(p=>new T.Vector2(...p))));return k.mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:24}),m)};
 const tube=(pts,r,m,s=.1,n=80)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),false,'catmullrom',s),n,r,8),m);
 const G=(...o)=>{const g=new T.Group;for(const [x,a=0,b=0,c=0] of o)k.put(g,x,a,b,c);return g};
 const tx=(s,h,o={})=>k.text(s,{h,color:'#e9eceb',...o}),mix=(a,b,t)=>a+(b-a)*t,lerp=(t,a)=>{let i=1;while(i<a.length-1&&t>a[i][0])i++;const [p,u]=a[i-1],[r,w]=a[i];return mix(u,w,Math.max(0,Math.min(1,(t-p)/(r-p))))};
 const screw=(r,m=SIL,h=1.6)=>{const g=G([k.cyl(r,h,m,{top:r*.78})]);for(const a of [0,1]){const b=k.box(r*.95,r*.24,.12,'#26282a');b.rotation.z=a*Math.PI/2;k.put(g,b,0,0,h)}return g};

 /* ================= pedestal ================= */
 const rad=y=>90.9-(y-4.4)*.0357,N=48;
 /* front half: slightly tapered half round, with the small chamfer at the bottom */
 const ped=[[89.8,2.4],[90.9,4.4],[rad(59.6),59.6],[88.5,73.6],[87.8,74.3],[84,74.3]];
 put(lathe(ped,BODY,-Math.PI/2,Math.PI/2));
 /* side walls, back to the rear frame */
 const zr=y=>-111.3-(y-3.9)*.0592;
 for(const s of [1,-1])put(skin([[2.4,89.8],[4.4,90.9],[59.6,rad(59.6)]].map(([y,r])=>[[s*r,y,0],[s*r,y,zr(y)]]),BODY,{flip:s<0}));
 /* shoulder and hood: wall edge, crease, middle, ring */
 const hoodY=x=>69-6.9*(x/77)**2,hoodZ=x=>-125.6+13.9*(x/91)**2;
 {const st=[];for(let i=0;i<=16;i++){const z=-114.6*i/16,x=mix(88.9,80.8,(i/16)**1.4),y=mix(61,62.9,i/16);st.push({w:[rad(59.6),59.6,z],c:[x,y,z]})}
  for(const e of st){const z=e.w[2],f=Math.min(1,-z/98.5),a=Math.atan2(-z,e.c[0])*mix(1,.93,f),r=[Math.cos(a)*88.2,74.2,-Math.sin(a)*88.2];e.r=r;const d=[.25,.5,.75].map(t=>[mix(r[0],e.c[0],t),mix(r[1],e.c[1],t)-Math.sin(t*Math.PI)*2.2*f,mix(r[2],e.c[2],t)]);e.row=[e.w,[mix(e.w[0],e.c[0],.35),60.7,z],e.c,d[2],d[1],d[0],r]}
  const aEnd=Math.atan2(-st[16].r[2],st[16].r[0]),hood=[];for(let i=0;i<=24;i++){const x=80.8*(1-i/24),a=mix(aEnd,Math.PI/2,i/24),r=[Math.cos(a)*88.2,74.2,-Math.sin(a)*88.2],e=[x,hoodY(x)-(i?0:.0),hoodZ(x)],n=[Math.cos(a)*92.5,mix(71.6,71,i/24),-Math.sin(a)*92.5-(i/24)*0];hood.push([e,[mix(e[0],n[0],.33),mix(e[1],n[1],.36),mix(e[2],n[2],.33)],[mix(e[0],n[0],.67),mix(e[1],n[1],.72),mix(e[2],n[2],.67)],n,r])}
  for(const s of [1,-1]){const f=p=>[s*p[0],p[1],p[2]];put(skin(st.map(e=>e.row.map(f)),BODY,{lim:.86,flip:s>0}));put(skin(hood.map(e=>e.map(f)),BODY,{lim:.86,flip:s>0}))}
  /* rear frame: from the outer edge in to the connector panel */
  const half=[];for(const y of [3.9,14,24,34,44,53,59.5]){const t=(y-3.9)/55.6;half.push([[rad(y),y,zr(y)],[mix(88.6,79.5,t**2),y,zr(y)-.3],[mix(87.9,77.9,t**2),y+.2,-108.2]])}
  half.push([[84.5,61.5,-117],[82,60.6,-115.6],[77.2,59.9,-108.2]]);
  for(let i=0;i<=20;i++){const x=80.8*(1-i/20),y=hoodY(x),z=hoodZ(x);half.push([[x,y,z],[x*.985,y-1.5,z+.3],[x*.955,59.9+(1-(x*.955/77.2)**2)*5.6,-108.2]])}
  for(const s of [1,-1])put(skin(half.map(r=>r.map(([x,y,z])=>[s*x,y,z])),BODY,{lim:.8,flip:s<0}))}
 /* seam between the front and rear shells */
 for(const s of [1,-1])put(tube([[s*90.95,4.4,0],[s*(rad(59.6)+.03),59.6,0],[s*88.4,74,0]],.22,SEAM));
 /* dark gap under the turning part */
 put(lathe([[84.5,73],[84.5,77]],DEEP));
 /* dark window all round the front, with its lamp */
 {const w=(r0,h,m)=>{const a0=19.8*Math.PI/180,rows=[];for(let i=0;i<=90;i++){const a=mix(a0,Math.PI-a0,i/90),s=Math.min(a-a0,Math.PI-a0-a)*90,d=s<1.6?1.6-Math.sqrt(Math.max(0,1.6*1.6-(1.6-s)**2)):0;rows.push([-1,1].map(e=>{const y=40.5+e*(h/2-d),r=rad(y)+r0;return [Math.cos(a)*r,y,Math.sin(a)*r]}))}return skin(rows,m)};
  put(w(.05,12,mt(white?'#9aa0a0':'#050506')));k.part('window',put(w(.14,11.1,GLOSS)));
  const onr=(o,x,y)=>{const a=Math.asin(x/90),r=rad(y)+.35;const g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
  onr(tx('POWER',2.4),-9.3,41.4);onr(tx('STANDBY',2.4),10.1,41.4);k.part('lamp',onr(rb(10.4,1.9,.5,.95,'#2fbf5a',.1),0,38.5),{zoom:5})}
 /* light sensor window on the hood */
 {const o=rb(19.4,7,.8,3,GLOSS,.2);o.rotation.x=-Math.PI/2+.06;k.part('sensor2',put(o,0,70.15,-93.9),{zoom:6,n:[0,1,-.9],el:.4})}

 /* ================= underside ================= */
 {const D=[];for(let i=0;i<=N;i++){const a=Math.PI*i/N;D.push([Math.cos(a)*89.8,Math.sin(a)*89.8])}D.push([-89.8,-108.2],[89.8,-108.2]);
  const u=k.face(M,'bottom',0,2.4,0),pc=(o,p,z=0)=>k.put(u,o,...p,z);
  pc(k.ext(k.shape(D),.3,PANEL,0),[0,0],-.3);
  const rim=D.slice(0,N+1).map(([x,y])=>[[x,2.4,y],[x*.978,2.4,y*.978],[x*.978,2.1,y*.978]]);put(skin(rim,BODY));
  const poly=(l,m,d=.1)=>pc(k.ext(k.shape(rc(l.map(([x,y,r])=>[...B(x,y),(r||0)/b]))),d,m,0),[0,0]);
  /* rounded pockets of the four cover screws, open to the edge */
  const slot=(x,y,dx,dy,r,l,m,d)=>poly([[x-dy*r+dx*l,y+dx*r+dy*l],[x-dy*r-dx*r,y+dx*r-dy*r,r],[x+dy*r-dx*r,y-dx*r-dy*r,r],[x+dy*r+dx*l,y-dx*r+dy*l]],m,d);
  for(const [x,y,dx,dy,l] of [[462,819,-1,0,26],[1148,819,1,0,28],[529,1296,-.8,.6,26],[1081,1296,.8,.6,26]]){slot(x,y,dx,dy,33,l,'#0c0d0e',.06);slot(x,y,dx,dy,16,l+6,'#1f2124',.1);pc(screw(2.8,SIL,.6),B(x,y),.1)}
  for(const p of [[574,719],[1035,719],[596,1325],[1015,1325]])pc(G([k.ring(7.4,6.4,.14,'#2b2d30')],[k.cyl(6.2,2.35,RUB,{top:5.9})]),B(...p));
  for(const p of [[708,998],[938,1059],[736,1215]])pc(G([k.ring(8.2,7.9,.14,'#3a3d40')],[k.cyl(5.5,.1,'#0a0b0c')],[screw(3.8,SIL,.8)]),B(...p));
  for(const p of [[806,990],[806,1202]])k.part('tripod',pc(G([k.ring(4.4,3.17,.35,STEEL)],[k.ring(3.17,2.75,.1,'#5d6365')],[k.cyl(2.75,.04,DEEP)]),B(...p)),{zoom:6});
  /* the three curved holes that take the hooks of the bracket, and the two larger ones near the middle */
  const Z=(l,m)=>poly(l.map(([x,y,r])=>[440+x/2.5,900+y/2.5,r||0]),m||DEEP);
  Z([[915,50],[975,52,40],[1050,72,40],[1127,107],[1092,168],[1030,140,40],[970,125,40],[915,124]]);
  Z([[485,402],[555,415],[545,480,40],[549,545,40],[564,601],[493,626],[474,550,40],[474,470,40]]);
  Z([[1244,655],[1308,685],[1275,745,40],[1225,805,40],[1164,853],[1120,791],[1160,760,40],[1205,712,40]]);
  Z([[724,360],[846,403],[812,445,30],[805,480,20],[805,535],[726,535],[686,520],[682,470,30],[698,405,30]],'#070708');
  Z([[1022,445],[1103,445],[1142,460],[1147,510,30],[1132,570,30],[1105,619],[982,577],[1014,540,30],[1022,505,20]],'#070708');
  Z([[1059,403],[1125,403],[1125,422],[1059,422]]);Z([[703,558],[769,558],[769,576],[703,576]]);
  /* pocket with the screw of the safety wire */
  poly([[922,818,50],[1022,818,50],[1022,960,50],[922,960,50]],'#0a0b0c',.08);poly([[943,838,29],[1002,838,29],[1002,940,29],[943,940,29]],STEEL,.9);pc(screw(3.6,SIL,.9),B(972,913),.9);for(const x of [955,989])pc(G([k.ring(1.9,1.5,.2,'#5d6365')],[k.cyl(1.5,.1,DEEP)]),B(x,876),.9)}
 /* drop-prevention wire */
 {const [X,x]=B(972,876),g=new T.Group;g.add(tube([[X,1.2,x],[X,.9,x-20],[X,.9,-100],[X,2.6,-116],[X,6,-134],[X,6.4,-150],[X,6,-166]],.75,STEEL),tube([[X,6,-166],[X,7,-172],[X,10.4,-182],[X,10,-190],[X,6,-193.5],[X,2,-190],[X,1.7,-182],[X,5,-172],[X,6,-166]],.75,STEEL,.5));
  for(const z of [-142,-156]){const c=k.cyl(2,11,STEEL);k.put(g,c,X,6.2,z-11+(z<-150?0:4))}put(g);k.part('wire',g,{at:[X,6,-180],zoom:8,n:[0,.3,-1]})}
 /* flat tab at the rear edge with the hole for the locking screw */
 {const [x]=B(573,578),s=k.shape(rc([[-4.6,0],[4.6,0],[4.6,-20.5,4.6],[-4.6,-20.5,4.6]],10)),h=new T.Path;h.absarc(0,-16.3,1.8,0,Math.PI*2);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false,curveSegments:24}),PANEL);o.rotation.x=Math.PI/2;k.part('m3',put(G([o]),x,3.6,-108.2),{at:[0,-.5,-15],zoom:6,n:[0,-.35,-1]})}

 /* ================= rear panel ================= */
 {const f=k.face(M,'right',0,0,-108.2),at=(o,u,v,z=0)=>k.put(f,o,...R(u,v),z),lab=(s,u,v,h=1.9,o)=>at(tx(s,h,o),u,v,.3);
  const pan=[[-87.9,2.4],[87.9,2.4]];for(const y of [14,24,34,44,53,59.7])pan.push([mix(87.9,77.6,((y-3.9)/55.6)**2)+.2,y]);for(let i=0;i<=24;i++){const x=77.2*(1-i/12);pan.push([x,60+(1-(x/77.2)**2)*5.6])}for(const y of [59.7,53,44,34,24,14])pan.push([-mix(87.9,77.6,((y-3.9)/55.6)**2)-.2,y]);
  /* the opening behind the fan grille */
  const c=R(892,477),hole=[];for(let i=0;i<48;i++){const a=i/48*Math.PI*2;hole.push([c[0]+Math.cos(a)*19.4,c[1]+Math.sin(a)*19.4])}
  k.put(f,holed(pan,[hole],1,PANEL),0,0,-1);
  const vis=G([k.cyl(19.6,.2,DEEP),0,0,-16],[k.cyl(8,12,BLK),0,0,-15]);for(let i=0;i<7;i++){const b=k.box(11,7,.8,'#1c1e20'),w=G([b,13.2,0,0]);b.rotation.x=.7;w.rotation.z=i/7*Math.PI*2;k.put(vis,w,0,0,-6)}
  const arc=(r0,r1,a0,a1)=>{const o=[],n=12;for(let i=0;i<=n;i++){const a=mix(a0+.9/r1,a1-.9/r1,i/n);o.push([Math.cos(a)*r1,Math.sin(a)*r1])}for(let i=n;i>=0;i--){const a=mix(a0+.9/r0,a1-.9/r0,i/n);o.push([Math.cos(a)*r0,Math.sin(a)*r0])}return o},slots=[];
  for(let i=0;i<6;i++){const a=(109+i*60)*Math.PI/180;slots.push(arc(14.8,18.6,a,a+Math.PI/3),arc(8.6,13.1,a+.03,a+Math.PI/3+.03))}
  const circ=[];for(let i=0;i<64;i++){const a=i/64*Math.PI*2;circ.push([Math.cos(a)*19.8,Math.sin(a)*19.8])}
  k.part('fan',at(G([holed(circ,slots,1,SIL)],[k.cyl(7.6,.25,WH),0,0,1],[k.ring(19.8,19,.35,SIL),0,0,1],[vis]),892,477,-.4),{zoom:6});
  /* BNC sockets, each with its own screw */
  const bnc=()=>{const g=G([k.cyl(6.3,1,NI)],[k.cyl(6.3,1.4,NI,{seg:6}),0,0,.4],[k.cyl(5.1,3.4,NI),0,0,1.4],[k.ring(4.8,3.95,8.4,NI),0,0,4.8],[k.cyl(3.95,.4,'#efe9da'),0,0,4.9],[k.ring(3.3,2.5,6.6,NI),0,0,4.8],[k.cyl(2.5,5.6,'#efe9da'),0,0,4.8],[k.cyl(.7,.9,GOLD),0,0,10.3]);for(const s of [-1,1]){const c=k.cyl(1,1.4,NI,{seg:16});c.rotation.y=s*Math.PI/2;k.put(g,c,s*4.6,0,10.6)}return g};
  for(const [id,u] of [['sdi3',1433],['gl',1593]]){at(k.ext(k.shape(rc([...Array.from({length:19},(_,i)=>{const a=(80+i*(290/18))*Math.PI/180;return [Math.cos(a)*6.9,Math.sin(a)*6.9]}),[9.4,1.4,2],[9.6,6.4,2.4],[5.6,6.8,2]])),.5,NI,.1),u,343);k.part(id,at(bnc(),u,343));at(screw(1.7,SIL,1),u+73,303,.6)}lab('3G SDI OUT',1438,266);lab('G/L IN',1598,266);
  /* HDMI */
  {const o=[[-8,3.3,.6],[8,3.3,.6],[8,-1.2,.6],[5.9,-3.3,.8],[-5.9,-3.3,.8],[-8,-1.2,.6]],i=o.map(([x,y,r])=>[x*.9,y*.8,r]);k.part('hdmi',at(G([holed(o,[i],1.2,SIL)],[k.ext(k.shape(rc(i)),.1,DEEP,0)],[rect(10.8,1.4,.9,'#26282a'),0,.4],[rect(10,.25,1,GOLD),0,-.4]),1233,357));lab('HDMI',1236,208,2)}
  /* service switches, all OFF: the levers are down */
  {const g=G([k.frame(11.1,5.5,.5,.4,1,'#6d7375')],[rb(10.4,4.8,.2,.8,'#4a4f51',0)]);for(let i=0;i<4;i++){k.put(g,rect(1.7,3.4,.3,'#1c1e20'),(i-1.5)*2.45,0,.1);k.put(g,rect(1.3,1.3,.9,'#e6dcc0'),(i-1.5)*2.45,-.85,.2)}k.part('service',at(g,1093,177),{zoom:5});lab('SERVICE',974,176)}
  /* wireless remote ID, CAM1: both down */
  {const g=G([k.frame(6,5,.5,.4,.3,'#4a4e50')],[rb(5.4,4.4,.2,.2,DEEP,0)]);for(const x of [-1.3,1.3]){k.put(g,rect(1.7,3.6,.3,'#26282a'),x,0,.1);k.put(g,rect(1.4,1.2,.9,'#cfd2d0'),x,-1.1,.2)}k.part('irid',at(g,461,584),{zoom:5});lab('IR ID',465,529)}
  /* RJ-45 sockets */
  const rj=(w,h,led)=>{const g=G([k.frame(w,h,1.2,.5,.4,SIL)],[rb(w-1,h-1,.2,.2,'#0b0c0d',0)],[rect(11.6,6,.35,DEEP),0,-1.2],[rect(5.6,3.2,.35,DEEP),0,3]);for(let i=0;i<8;i++)k.put(g,rect(.55,4,.7,GOLD),(i-3.5)*1.15,-2.6,.1);if(led)for(const [x,c] of [[-6.6,'#d8a424'],[6.6,'#35c25a']])k.put(g,rect(3.4,1.9,.9,c),x,5,.2);return g};
  k.part('lan',at(rj(17.6,14.4,1),291,321));lab('LAN',297,194);lab('LINK',247,224);lab('ACT',351,224);k.part('rs422',at(rj(15.6,12.2),533,333));lab('RS-422',537,228);
  /* 12 V input: four-pin XLR on its plate, with an ear for one more screw */
  {const pl=[[-11.7,-12.6,1],[11.7,-12.6,1],[11.7,12.6,1],[-11.7,12.6,1],[-11.7,-9],[-14.8,-8.2,2],[-18.8,-10,3.4],[-18.6,-15.6,3.4],[-14,-16.2,3]];
   const g=G([k.ext(k.shape(rc(pl)),.9,NI,.15)],[k.ring(8.6,7.8,1.4,'#17181a'),0,0,.6],[k.cyl(7.9,.1,DEEP),0,0,1.1]);for(const [u,v] of [[252,579],[340,562],[321,605],[284,620]])k.put(g,k.cyl(1.05,5,SIL,{top:.8,seg:18}),(u-291)/q,(578-v)/q,1);k.put(g,rect(3.6,1,.5,SIL),0,6.6,1.1);k.put(g,screw(1.9,SIL,.8),(373-291)/q,(578-488)/q,1);k.put(g,screw(1.9,SIL,.8),(212-291)/q,(578-671)/q,1);k.put(g,screw(2.9,SIL,1),(138-291)/q,(578-699)/q,1);k.part('dc',at(g,291,578));
   lab('12 V',255,426);lab('IN',331,426);const x=R(297,0)[0],y=R(0,424)[1];k.put(f,rect(3.4,.28,.1,'#e9eceb'),x,y+.5,.2);for(const d of [-1.25,0,1.25])k.put(f,rect(.85,.28,.1,'#e9eceb'),x+d,y-.4,.2)}
  k.part('audio',at(G([k.ring(3,1.75,1.4,BLK)],[k.cyl(1.75,.1,DEEP)]),581,601),{zoom:5});lab('AUDIO IN',585,543);
  /* ground plate and screw */
  {const l=[[473,753],[473,700],[478,668,20],[508,652,20],[545,650,20],[572,662,14],[662,662,8],[662,753]].map(([u,v,r])=>[...R(u,v),(r||0)/q]);k.put(f,k.ext(k.shape(rc(l)),.6,SIL,.1),0,0,0)}
  k.part('gnd',at(G([k.cyl(3.9,.6,SIL)],[screw(3.7,SIL,2.4),0,0,.6]),525,699,.6),{zoom:5});at(tx('SIGNAL GND',1.9),798,726,.3);
  {const g=new T.Group;k.put(g,rect(4.6,.3,.05,WH),0,0);k.put(g,rect(.3,2.4,.05,WH),0,1.2);for(const x of [-2.1,0,2.1]){const b=rect(.3,2,.05,WH);b.rotation.z=-.45;k.put(g,b,x-.45,-.9)}at(g,693,722,.1)}
  for(const [u,v] of [[418,185],[1508,185]])at(G([k.ring(3.9,3.5,.15,'#3a3d40')],[screw(2.9)]),u,v);at(screw(2.8,SIL,1.2),1233,269);for(const [u,v] of [[623,475],[1164,475],[1184,702],[1746,702]])at(G([k.cyl(3.3,.4,SIL)],[screw(2.6),0,0,.4]),u,v)}

 /* ================= turning part and arm ================= */
 let tiltG;const turn=new T.Group;put(turn);const tp=(o,x=0,y=0,z=0)=>k.put(turn,o,x,y,z);
 tp(lathe([[84.6,76.4],[88.4,76.5],[87.8,94.3],[76.7,111.6],[75.6,112.1],[0,112.1]],BODY));
 {const w=y=>lerp(y,[[94.3,79.2],[103,75],[111.6,71],[114,69.2],[119,66.4],[128,62.9],[141,60.9],[149,59.9],[219,52.2]]),wm=y=>lerp(y,[[94.3,61.9],[104,63],[115,60],[126,56],[144,50],[171,46],[219,39.4]]);
  const pt=([u,v],f)=>{const y=FY(v);return [FX(u),y,f(y)]},O=([u,v])=>[FX(u),FY(v),0];
  const low=[[[590,996],[540,1098],[395,1098],[243,1098]],[[530,989],[470,1080],[345,1035],[205,1031]],[[478,960],[400,1045],[290,972],[168,966]],[[441,915],[330,988],[225,900],[130,900]],[[421,865],[276,920],[170,828],[93,835]],[[415,815],[250,850],[125,745],[62,765]],[[415,760],[247,800],[100,670],[46,690]],[[415,650],[247,650],[97,600],[43,600]],[[415,500],[247,500],[97,480],[43,480]],[[415,357],[247,357],[97,357],[43,357]]]
   .map(([i,c,m,o])=>[pt(i,w),pt(c,y=>w(y)-.5),pt(m,wm),O(o)]);low[0][1][2]=79.2;low[0][2][2]=61.9;low[0][0][2]=70.9;
  const cap=[];for(let i=1;i<=18;i++){const a=mix(6.3,90,i/18)*Math.PI/180,c=(x,r)=>[x,213+Math.sin(a)*r,Math.cos(a)*r];cap.push([c(-58.9,52.5),c(-87.2,51.5),c(-112.8,39.6),O([43,357])])}
  const full=[...low,...cap],mir=full.slice(0,-1).reverse().map(r=>r.map(([x,y,z])=>[x,y,-z])),all=[...full,...mir];
  /* from the second fold to the middle the surface bulges */
  const rows=all.map(([i,c,m,o])=>[i,c,m,...[.2,.4,.6,.8,1].map(t=>[mix(m[0],o[0],1-(1-t)**2),mix(m[1],o[1],t),mix(m[2],o[2],t)])]);
  const g=new T.Group;g.add(skin(rows,BODY,{lim:.9}));
  /* the inner side */
  g.add(skin(low.map(r=>{const [x,y,z]=r[0];return [[x,y,z],[x,y,z/2],[x,y,0],[x,y,-z/2],[x,y,-z]]}),BODY,{flip:true}));const top=[...low.slice(-1),...cap],tr=[...top,...top.slice(0,-1).reverse().map(r=>r.map(([x,y,z])=>[x,y,-z]))].map(r=>r[0]);g.add(fan(tr,[-58.9,219,0],BODY));
  /* seam of the inner cover, front and rear */
  for(const s of [1,-1]){const line=[[415,774],[399,776],[398,830],[407,880],[430,925],[470,970],[520,998],[570,1010],[600,1013]].map(([u,v])=>{const y=FY(v);return [FX(u),y,s*(Math.min(w(y),y<111.6?Math.sqrt(Math.max(0,(76.7+(111.6-y)*.647)**2-FX(u)**2)):99)+.12)]});line.push([FX(602),94.3,s*Math.sqrt(88**2-27.3**2)],[FX(604),76.6,s*Math.sqrt(88.5**2-26.9**2)]);g.add(tube(line,.22,SEAM))}
  /* two round covers low on the inner side */
  for(const u of [297,869]){const c=G([k.cyl(5.5,.3,SEAM)],[k.cyl(5,.6,BODY)],[k.box(3.2,1.6,.8,BODY),0,5.4,.3]);c.rotation.y=Math.PI/2;k.put(g,c,-58.9,SY(772),SZ(u))}
  tp(g);k.part('pan',g,{at:[-110,190,30],zoom:14,n:[-.7,.2,1]})}

 /* ================= camera head ================= */
 {const H=tiltG=new T.Group;tp(H,0,212.9,0);const n=72;
  /* outline of the head: round above, straight for a bit below the seam, then round again */
  const ring=(r,d,z)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2+Math.PI/n*0,s=Math.sin(a);return [Math.cos(a)*r,s*r-(s<0?d*Math.min(1,-s*8):0),z]});
  const body=skin([ring(51.4,0,75.9),ring(52.4,0,75.4),ring(52.5,0,67.9),ring(52.5,3.8,57.9),ring(52.5,7.6,47.9),ring(52.5,7.6,0),ring(52.5,7.6,-76.6),ring(51.6,7.6,-77.8),ring(40.6,7.7,-85.5)],BODY,{ring:true,lim:.88,flip:true});
  const dome=[];for(let j=0;j<=8;j++){const t=j/8;dome.push(ring(40.6*(1-t)+.01,7.7*(1-t),-85.5-4.6*(1-(1-t)**2)))}
  const head=G([body],[skin(dome,BODY,{ring:true,flip:true})]);
  const hub=k.cyl(52.4,57.4,BODY,{seg:96});hub.rotation.y=-Math.PI/2;head.add(hub);const gap=k.cyl(22.5,2.2,DEEP);gap.rotation.y=-Math.PI/2;k.put(head,gap,-57.2,0,0);
  /* seam along the sides and round the back */
  head.add(tube([[52.55,-.2,75],[52.6,-.2,0],[52.55,-.2,-77],[40.7,-.2,-85.6],[30,-.2,-87.6],[15,-.2,-89.6],[0,-.2,-90.2],[-15,-.2,-89.6],[-30,-.2,-87.6],[-40.7,-.2,-85.6],[-52.55,-.2,-77],[-52.6,-.2,-54]],.2,SEAM,.02,200));
  H.add(head);k.part('head',head,{at:[52,10,-10],zoom:13,n:[.8,.2,.7]});
  /* front ring */
  const fr=new T.Group,lz=(p,m)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r,z)),96);g.rotateX(Math.PI/2);soften(g.toNonIndexed(),.9);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
  fr.add(lz([[50.6,75.4],[50.6,76.4]],DEEP),lz([[51.2,76.2],[52,76.6],[52.2,85.6],[51,86.9],[49.6,86.9]],BODY),lz([[49.6,86.9],[48.8,86.4],[42.8,86.4],[42.4,85.6]],BLK));
  const step=[];for(let i=0;i<6;i++){const r=42.4-i*.68;step.push([r,85.6-i*1.1],[r-.55,85.4-i*1.1])}step.push([38.5,78],[33.2,78],[33,76.8],[27.8,75.6],[27,75]);fr.add(lz(step,BLK));
  /* three bayonet tabs for the hood */
  for(const a of [90-10,210-10,330-10]){const s=new T.Shape,a0=(a+3)*Math.PI/180,a1=(a+52)*Math.PI/180;s.absarc(0,0,39,a0,a1,false);s.absarc(0,0,35.6,a1,a0,true);k.put(fr,k.mesh(new T.ExtrudeGeometry(s,{depth:1.4,bevelEnabled:false,curveSegments:16}),mt('#1a1b1e',{roughness:.35})),0,0,79)}
  for(const x of [-1,1])k.put(fr,k.cyl(1.5,.1,WH),x*30.4,-1,76.5);k.put(fr,G([k.ring(2.1,1.5,.3,'#2c2e31')],[k.cyl(1.5,.05,DEEP)]),0,-46,86.4);
  const arcTx=(s,r,mid,h)=>{const w=[...s].map(c=>({c,w:({' ':.5,'/':.42,'-':.42,'.':.27,':':.27,'1':.42,'f':.38,'=':.6,'m':.9,'M':.82,'×':.6,'I':.28}[c]||.6)*h*1.18})),tot=w.reduce((a,x)=>a+x.w,0);let p=-tot/2;for(const x of w){const a=mid*Math.PI/180-(p+x.w/2)/r;p+=x.w;if(x.c==' ')continue;const o=tx(x.c,h);k.put(fr,o,Math.cos(a)*r,Math.sin(a)*r,86.6);o.rotation.z=a-Math.PI/2}};
  arcTx('UHD/FHD',45.2,90,2.9);arcTx('20× OPTICAL ZOOM',45.2,-32,2.7);arcTx('f=8.8-176mm 1:2.8-4.5',45.2,-148.5,2.7);
  /* glass */
  const gl=k.mesh(new T.SphereGeometry(46,48,24,0,Math.PI*2,0,.627),mt('#0d1a1c',{roughness:.03,metalness:.55,transparent:true,opacity:.62}));gl.geometry.rotateX(Math.PI/2);k.put(fr,gl,0,0,37.6);
  k.put(fr,k.cyl(27,.2,DEEP),0,0,50);fr.add(lz([[27,75],[24.5,68],[24.3,58],[19,57],[18.6,51]],mt('#101214',{roughness:.3})));const g2=k.mesh(new T.SphereGeometry(34,40,20,0,Math.PI*2,0,.58),mt('#1d5c4c',{roughness:.05,metalness:.75}));g2.geometry.rotateX(Math.PI/2);k.put(fr,g2,0,0,25.2);k.put(fr,k.ring(18.9,17.6,.6,'#6b5a2c'),0,0,57);
  H.add(fr);k.part('lens',fr,{at:[0,0,87],zoom:9,az:-.35});
  /* tally lamp on top of the front ring */
  {const s=new T.Shape,a=8.5*Math.PI/180;s.absarc(0,0,54.1,Math.PI/2+a*.88,Math.PI/2-a*.88,true);s.absarc(0,0,49.3,Math.PI/2-a,Math.PI/2+a,false);const o=k.ext(s,11.1,MILK,.5);k.part('tally',k.put(H,o,0,0,76.2),{zoom:7,n:[0,.6,1]})}}

 /* ================= mount bracket, supplied accessory ================= */
 {const g=new T.Group,u=k.face(g,'bottom',0,-2,0),PI=Math.PI,Q=(x,y,r=0)=>[...A(x,y),r/4.8],out=[],pol=(d,r)=>[Math.cos(d*PI/180)*r,Math.sin(d*PI/180)*r];
  for(let i=0;i<=44;i++)out.push(pol(180*i/44,88.1));
  out.push(Q(78,640),Q(84,595),Q(100,540),Q(232,164,22),Q(452,164,14),Q(452,126),Q(545,126),Q(545,164,14),Q(741,164,8),Q(741,126),Q(789,126),Q(789,164,8),Q(922,164,17));
  const s=k.shape(rc(out)),hole=l=>s.holes.push(new T.Path(rc(l).map(p=>new T.Vector2(...p)))),round=(x,y,r)=>{const p=new T.Path;p.absarc(...A(x,y),r,0,PI*2);s.holes.push(p)};
  for(const [x,y] of [[388,483],[609,483],[388,884],[609,884]])round(x,y,2.25);hole([Q(358,1018,3),Q(364,1052,3),Q(388,1030,3)]);
  k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:24}),STEEL),0,0,0);
  /* raised three-armed middle: outline and pressed-up top. Negative z is towards the camera */
  const car=(R0,w,len)=>{const o=[],a=Math.asin(w/R0)*180/PI,e=Math.asin(w/len)*180/PI;for(const m of [-90,30,150]){for(let i=0;i<=6;i++)o.push(pol(m-e+i*e/3,len));for(let i=0;i<=8;i++)o.push(pol(m+a+(120-2*a)*i/8,R0))}return o};
  k.put(u,k.ext(k.shape(car(39,17.4,56.4)),1,STEEL,.4),0,0,-1.1);k.put(u,k.ext(k.shape(car(32,15,55.8)),1.6,mt('#b6bbbd',{metalness:.8,roughness:.4}),.4),0,0,-2.5);
  const top=-2.95;
  for(const d of [0,120,240]){const a=new T.Group;a.rotation.z=d*PI/180;k.put(u,a,0,0,0);for(const x of [-16.4,16.4]){const l=rb(2.8,27,1.6,1.3,STEEL,.3);k.put(a,l,x,-43.4,-2.9)}
   /* window and the hook that goes into the camera */
   k.put(a,rb(14.6,10,.1,1.2,DEEP,0),0,-40.8,top);k.put(a,k.box(10.8,1.4,5,STEEL),0,-37.6,top-2.4);k.put(a,k.box(10.8,4.6,1.4,STEEL),0,-39.4,top-4.6)}
  for(const s of [1,-1]){const a=new T.Group;a.rotation.z=s>0?0:PI;k.put(u,a,0,0,0);const L=[[402,630,6],[442,630,6],[442,664,3],[451,664],[451,672,3],[430,672,3],[430,700,3],[451,700,3],[451,712,4],[402,712,6]].map(p=>Q(...p));k.put(a,k.ext(k.shape(rc(L)),.1,DEEP,0),0,0,top);const [x,y]=A(416,664);k.put(a,k.box(3.8,11,1.2,STEEL),x,y,top-.8)}
  for(const [x,y] of [[470,645],[527,645],[470,722],[527,722],[498,683]])k.put(u,k.cyl(1.4,.1,DEEP),...A(x,y),top-.02);
  /* two folded tabs at the rear: the wire hook and the hole for the locking screw */
  const tab=(l,h,z)=>{const s=k.shape(rc(l.map(p=>Q(...p)),10));for(const [x,y,r] of h){const p=new T.Path;p.absarc(...A(x,y),r,0,PI*2);s.holes.push(p)}const [,y0]=A(0,126),o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:20}),STEEL),w=new T.Group;k.put(w,o,0,-y0,0);w.rotation.x=z;k.put(u,w,0,y0,0);return w};
  const w=tab([[452,127],[452,95],[466,82],[466,32,33],[531,32,33],[533,50],[545,50,4],[545,68,4],[530,70],[530,84,4],[510,84,6],[506,58,6],[491,58,6],[491,84,4],[545,95,4],[545,127]],[[489,104,.8],[517,104,1.3]],-.22);
  tab([[741,127],[741,62,24],[789,62,24],[789,92],[812,92,4],[812,111,4],[789,111],[789,127]],[[765,86,1.6]],-.22);
  put(g,0,-46,0);k.extra('bracket',g);k.part('bracket',g,{at:[0,-2,10],zoom:15,n:[.5,.35,1]})}

 /* the simulator turns the head and lights the lamps */
 const own=id=>{const o=k.parts[id][0].obj;let m=o.isMesh?o:null;o.traverse(q=>{if(!m&&q.isMesh)m=q});return m.material=m.material.clone()},lampM=own('lamp'),talM=own('tally'),col=(m,c)=>m.color.set(c).convertSRGBToLinear();
 k.screens.push(s=>{if(s.pan!=null){turn.rotation.y=-s.pan*Math.PI/180;tiltG.rotation.x=-s.tilt*Math.PI/180}col(lampM,{orange:'#ff8a1c',green:'#23d45c',off:'#20262a'}[s.lamp]||'#23d45c');col(talM,{red:'#ff2222',green:'#22dd55'}[s.tally]||'#f4f8f8')});
};
