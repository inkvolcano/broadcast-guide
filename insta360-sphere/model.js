/* Insta360 Sphere drone camera, 3D model. Published size 110 x 125 x 63 mm.
   Outline: measured in Insta360's product photos of five sides (P() turns a pixel of the photo into millimetres, 14.2 pixels per mm)
   and in the drawing of the open bracket in the official booklet, page 7 (open angle 12.9 degrees, lever 18.7 degrees).
   0,0,0 is the middle between the two lenses. x: battery is on the left, lenses on the right. y is up. +z is the side with the buttons;
   -z is the side that goes to the front of the drone. */
const SP={};
SP.build=k=>{
 const T=k.T,put=(p,o,x=0,y=0,z=0)=>{o.position.set(x,y,z);p&&p.add(o);return o},PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.04);
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.1,side:T.DoubleSide,shadowSide:T.DoubleSide,...o});m.color.convertSRGBToLinear();return m};
 const BODY=mk('#121315',{roughness:.62}),CASE=mk('#151618',{roughness:.55}),EDGE=mk('#1e2022',{roughness:.35}),PANEL=mk('#1b1d20',{roughness:.3,metalness:.25}),PAD=mk('#111214',{roughness:.9}),SEAM=mk('#050506',{roughness:.9}),DARK=mk('#0a0a0b'),PIT=mk('#020203',{roughness:1}),KEY=mk('#222427',{roughness:.6}),STEEL=mk('#a9acb0',{metalness:.8,roughness:.3}),RED=mk('#b3050c'),INK=mk('#b9bcc0'),LEDG=mk('#0a7a34',{roughness:.3}),LEDO=mk('#55595e',{roughness:.4}),GLOSS=mk('#0c0d0e',{roughness:.12,metalness:.3}),CLEAR=mk('#9fb4c4',{transparent:true,opacity:.2,roughness:.05,metalness:.2,depthWrite:false}),DOME=mk('#20382f',{transparent:true,opacity:.34,roughness:.03,metalness:.35,depthWrite:false});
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
 const P=(x,y)=>[(x-820)/14.2,(900-y)/14.2],ln=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 /* ring of a box seen from the side: y from a to b, z from c to d, corner radius r, at x */
 const ring=(x,a,b,c,d,r)=>{const p=poly([[a,c,r],[b,c,r],[b,d,r],[a,d,r]]).map(q=>[x,...q]);return [...p,p[0]]};
 const cap=(rg,m)=>{const g=flat(rg.slice(0,-1).map(q=>[-q[2],q[1]]),m,0);g.rotation.y=PI/2;g.position.x=rg[0][0];return g};
 /* curved band: stations [outer px, outer py, inner px, inner py, z rear, z front], smoothed */
 const band=(st,m,n=6)=>{const o=[];st=st.map(s=>[...P(s[0],s[1]),...P(s[2],s[3]),s[4],s[5]]);for(let i=0;i<st.length-1;i++)for(let j=0;j<n;j++){const t=j/n,a=st[Math.max(0,i-1)],b=st[i],c=st[i+1],d=st[Math.min(st.length-1,i+2)];o.push(b.map((v,q)=>v+.5*t*((c[q]-a[q])+t*((2*a[q]-5*b[q]+4*c[q]-d[q])+t*(3*(b[q]-c[q])+d[q]-a[q])))))}o.push(st[st.length-1]);
  const A=o.map(s=>[s[0],s[1],s[4]]),B=o.map(s=>[s[0],s[1],s[5]]),C=o.map(s=>[s[2],s[3],s[4]]),D=o.map(s=>[s[2],s[3],s[5]]),g=new T.Group;
  g.add(grid([A,B],m),grid([C,D],m),grid([A,C],m),grid([B,D],m),grid([[A[0],B[0]],[C[0],D[0]]],m));const e=o.length-1;g.add(grid([[A[e],B[e]],[C[e],D[e]]],m));return g};
 const inner=(st,py)=>{for(let i=0;i<st.length-1;i++)if(st[i][3]<=py&&st[i+1][3]>=py)return P(st[i][2]+(st[i+1][2]-st[i][2])*(py-st[i][3])/(st[i+1][3]-st[i][3]),py)[0];return 0};
 const px=(...a)=>a.map(([x,y,r])=>[...P(x,y),r||0]),plug=(p,r,m,x,y,z,s)=>{const f=flat(circ(r),m,.04);if(s<0)f.rotation.y=PI;return put(p,f,x,y,z)};
 const bar=(p,r,m,x,y,a,b)=>{const g=put(p,new T.Group,x,y,0),c=[...circ(r,32)];c.push(c[0]);g.add(grid([a,b].map(z=>c.map(q=>[...q,z])),m),flat(circ(r,32),m,a),flat(circ(r,32),m,b));return g};
 const LX=36.9,HL=P(420,1400),HR=P(988,1400),TC=-8.17;

 /* ---------- the half with the core and the lenses ---------- */
 const CS=[[708,405,708,445,-14.2,16.6],[860,405,860,447,-14.2,16.6],[980,405,985,462,-14.2,16.6],[1060,408,1035,490,-13.6,17],[1085,430,1048,545,-11,19],[1105,540,1060,600,-6.5,27],[1118,600,1068,640,-3.6,34.5],[1130,640,1080,700,-3,42],[1140,800,1097,800,-3,42],[1145,900,1107,900,-3,42],[1140,1000,1104,1000,-3,42],[1130,1100,1094,1100,-3,42],[1120,1170,1078,1200,-3,42],[1113,1215,1070,1250,-3.2,40.5],[1106,1262,1060,1290,-5,31],[1095,1340,1050,1340,-9.5,25],[1080,1400,1038,1385,-13,20.8],[1062,1432,1026,1432,-15,17]];
 const R=k.group(root);
 {const g=k.group(R);g.add(band(CS,BODY));
  /* arms under the top lens and over the lower lens, with the ribs along their edges */
  const up=[[1083,404,1112,560,-11,19],[1096,392,1117,512,-12.5,18],[1112,372,1150,484,-14,17.5],[1200,366,1200,466,-15.5,17.5],[1300,364,1300,440,-16.5,17.5],[1440,364,1440,404,-17.2,17.4],[1580,364,1580,370,-17.5,17.4]];
  const dn=[[1080,1432,1108,1232,-11,24],[1096,1434,1117,1290,-12.5,20],[1112,1435,1150,1317,-14,18],[1200,1436,1200,1332,-15.5,17.5],[1300,1436,1300,1360,-16.5,17.5],[1440,1436,1440,1396,-17.2,17.4],[1580,1436,1580,1432,-17.5,17.4]];
  g.add(band(up,BODY),band(dn,BODY));
  for(const [s,d] of [[up,7],[dn,-7]])for(const [a,b] of [[0,1.1],[1,1.1]])g.add(band(s.slice(2).map(q=>{const z=a?q[5]-.1:q[4]+.1;return [q[2],q[3],q[2],q[3]+d*(1580-q[2])/430+d*.12,a?z-b:z,a?z:z+b]}),EDGE));
  /* hinge lugs */
  for(const [a,b] of [[-15.3,-9],[13.6,16.6]]){g.add(plate(poly(px([950,1400,1],[960,1368,1.6],[1000,1366,1.6],[1050,1372],[1062,1432],[985,1434,2.2],[958,1428,1.5])),a,b,BODY,.25))}
  plug(g,.72,INK,...HR,16.62,1);plug(g,.72,INK,...HR,-15.34,-1);
  k.part('mounting-bracket',g,{n:[-.2,.75,.6],at:[14.5,34.8,8],zoom:11})}
 /* hook that the lever grips */
 {const g=k.group(R);g.add(plate(poly(px([950,406],[950,383,.6],[933,360,.6],[930,322,.7],[873,322,.6],[873,338,.5],[908,340,.5],[908,406])),-8,10,BODY,.15));k.part('lever-hook',g,{n:[-.5,.4,.8],at:[7.2,37,10],zoom:5})}
 /* core */
 {const B0=-20.1,B1=20.4,Z0=-3,Z1=42,yn=(x,i,r)=>{const a=B0+i,b=B1-i,c=Z0+i,d=Z1-i,roof=Math.max(B0+4,a+.02);const p=poly([[a,c,r],[b,c,r],[b,d,r],[a,d,r],[a,32,.01],[roof,32,.8],[roof,5.5,.8],[a,5.5,.01]]).map(q=>[x,...q]);return [...p,p[0]]};
  const g=k.group(R),X=q=>P(q,0)[0];
  g.add(grid([ring(X(1118),B0,B1,Z0,Z1,4.3),ring(26.1,B0,B1,Z0,Z1,4.3)],CASE),cap(ring(26.1,B0,B1,Z0,Z1,4.3),DARK));
  g.add(grid([yn(26.1,0,4.3),yn(30.45,0,4.3)],CASE),grid([yn(30.45,0,4.3),yn(30.46,.3,4.1),yn(30.79,.3,4.1),yn(30.8,0,4.3)],SEAM),grid([yn(30.8,0,4.3),yn(31.1,.6,4),yn(33.3,4,3.4),yn(33.8,4.8,3.2)],CASE));
  const fr=[33.8,34.05,34.05,33.55];g.add(grid([ring(33.8,B0+4.6,B1-4.6,1.7,37.3,3.2),ring(34.05,B0+5,B1-5,2.1,36.9,3),ring(34.05,B0+6.3,B1-6.3,3.4,35.6,2.2),ring(33.7,B0+6.4,B1-6.4,3.5,35.5,2.1)],CASE));
  const pan=(sx,y0,y1,z0,z1,az,m,hx)=>{const p=poly([[y0,z0,1.6],[y1,z0,1.6],[y1,z1,1.6],[y0,z1,1.6]]),ym=(y0+y1)/2,h=(y,z)=>{const yy=Math.min((y-y0)/(ym-y0),(y1-y)/(y1-ym)),zz=(z-z0)/(az-z0),r=Math.min(yy,zz);const e=z>az?1-.55*(z-az)/(z1-az):1;return Math.max(0,Math.min(1,Math.min(yy*e,zz)))};
   const G=new T.Group,A=[hx+sx*1.05,ym,az],E=[hx+sx*.45,ym,z1],c=[[hx,y0,z0],[hx,y1,z0],[hx,y1,z1],[hx,y0,z1]];
   for(const t of [[c[0],c[1],A],[c[1],c[2],E,A],[c[3],c[0],A,E]]){const f=t.flat(),i=t.length==3?[0,1,2]:[0,1,2,0,2,3];const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(f,3));q.setIndex(i);q.computeVertexNormals();const nn=q.attributes.normal;if(nn.getX(0)*sx<0){i.reverse();q.setIndex(i);q.computeVertexNormals()}G.add(k.mesh(q,m))}return G};
  SP.pan=pan;g.add(pan(1,B0+6.4,B1-6.4,3.5,35.5,16,PANEL,33.75));
  k.part('core',g,{n:[1,.2,.5],at:[34.6,3,24],zoom:9});
  const at0=[(X(1138)+X(1215))/2];
  const fc=k.group(R,0,0,Z1);for(const y of [850,953,1055])fc.add(put(null,plate(rr(6.3,.75,.35),-.2,.05,SEAM,.02),P(1177,0)[0],P(0,y)[1]));
  const pl=px([1252,655],[1226,662,1],[1222,680,1],[1140,692,1],[1130,712,1],[1128,1085,1],[1136,1108,1],[1222,1122,1],[1226,1140,1],[1252,1146]),pp=poly(pl);for(let i=0;i<pp.length-1;i++){const [a,b]=[pp[i],pp[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.02)continue;const s=flat([[0,-.07],[L,-.07],[L,.07],[0,.07]],SEAM,.03);s.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(fc,s,...a)}
  for(const [id,y0,y1] of [['shutter-button',865,938],['power-button',970,1043]]){const b=put(R,new T.Group,...P(1176.5,(y0+y1)/2),Z1);b.add(flat(rr(5.75,5.45,.75),SEAM,.03),plate(rr(5.35,5.05,.6),-.5,.55,KEY,.2));
   if(id[0]=='s')b.add(flat(circ(1.86),RED,.58,[circ(1.6).reverse()]));else{const a=[];for(let i=0;i<=30;i++){const t=PI/2+.62+i/30*(2*PI-1.24);a.push([1.45*Math.cos(t),1.45*Math.sin(t)])}for(let i=30;i>=0;i--){const t=PI/2+.62+i/30*(2*PI-1.24);a.push([1.1*Math.cos(t),1.1*Math.sin(t)])}b.add(flat(a,INK,.58),flat(at(rr(.36,1.5,.05),0,1),INK,.58))}
   k.part(id,b,{press:1,n:[.15,.1,1],at:[0,0,.6],zoom:3})}
  {const f=put(R,new T.Group,26.2,10,Z0);f.rotation.y=PI;const g=k.group(f);g.add(flat(rr(1.9,3.9,.95),SEAM,.03),plate(rr(1.5,3.4,.74),-.2,.12,LEDO,.06));k.part('status-indicator',g,{n:[.15,.1,1],at:[0,0,.15],zoom:3})}
  /* card slot in the notch on the underside */
  {const g=put(R,new T.Group,28.6,B0+4,23.2);g.add((()=>{const f=flat(rr(12.4,1.7,.25),SEAM,.05);f.rotation.set(PI/2,0,PI/2);const w=new T.Group;w.add(f);const e=flat(rr(11.6,1.05,.15),PIT,.08);e.rotation.set(PI/2,0,PI/2);w.add(e);return w})());k.part('microsd-slot',g,{n:[.45,-1,.35],at:[0,-.1,0],zoom:4})}
  {const g=put(R,new T.Group,28.6,B0+1.2,23.2),w=turn(g,0,PI/2,0);w.add(plate(poly([[-5.5,-7.5,.6],[5.5,-7.5,.6],[5.5,-1.6,.5],[4.8,-.9,.3],[4.8,1.2,.3],[5.5,1.9,.3],[5.5,5.5,.5],[4,7.5,.5],[-5.5,7.5,.5]].map(q=>[-q[0],q[1],q[2]]).reverse()),-.35,.35,mk('#33363a'),.08));const t=k.text('microSD',{h:1.15,color:'#c9ccd0'});put(w,t,0,-3,.4);k.part('microsd-card',g,{n:[1,-.3,.3],at:[.4,-3,0],zoom:4.5});k.extra('card',g)}}
 /* pads and screws on the inside of a half */
 const pads=(p,st,s,l,scr)=>{const g=k.group(p);for(const [y0,y1,z0,z1] of l){const f=st=>st,a=inner(st,y0),b=inner(st,y1);const w=band([[0,0,0,0,z0,z1]].concat([]).length?[[y0,a],[(y0+y1)/2,inner(st,(y0+y1)/2)],[y1,b]].map(([y,x])=>{const X=x*14.2+820;return [X+s*6,y,X-s*22,y,z0,z1]}):[],PAD,3);g.add(w)}
  for(const [y,z] of scr||[]){const f=put(g,new T.Group,inner(st,y)-s*.05,P(0,y)[1],z);f.rotation.y=-s*PI/2;f.add(flat(circ(1.25),SEAM,.05),flat(rr(1.5,.35,.05),EDGE,.08),flat(rr(.35,1.5,.05),EDGE,.08))}return g};
 {const g=pads(R,CS,1,[[592,668,12.6,29],[830,892,-1.5,12.6],[1102,1192,1,24]],[[744,38],[1077,38],[1127,1]]);k.part('pads',g,{n:[-.55,.2,1],at:[17.6,.5,20],zoom:8})}
 /* lenses */
 for(const s of [1,-1]){const L=k.group(R,LX,0,0);if(s<0)L.rotation.x=PI;const W=34,Dp=38.6,Y=q=>(900-q)/14.2,lp=(i,q)=>{const p=rr(W-2*i,Dp-2*i,Math.max(5.4-i,.8),2.3);return [...p,p[0]].map(e=>[e[0],Y(q),e[1]])};
  const b=k.group(L);b.add(grid([[.4,368],[0,363],[0,279],[.14,277.5],[0,276],[0,192],[.12,175],[.5,158],[1.1,146],[1.75,140]].map(q=>lp(...q)),CASE),grid([[1.75,140],[1.85,133],[1.55,130],[1.55,104],[2.3,99],[3.1,97]].map(q=>lp(...q)),EDGE));
  {const f=flat(rr(W-.8,Dp-.8,5,2.3),CASE,0);f.rotation.x=-PI/2;f.position.y=Y(368);b.add(f)}
  b.add(grid([lp(3.1,97),lp(3.3,90)],SEAM));const top=flat(rr(W-6.6,Dp-6.6,2.6,2.3),CASE,0,[circ(12.4).reverse()]);top.rotation.x=-PI/2;top.position.y=Y(89);b.add(top);
  const tb=[[-14.6,90],[-17.2,96],[-18.9,106],[-19.75,124],[-19.8,203]],m=13.1,sec=(z,q)=>[[-m,Y(q)-1.6,z+.9],[-m+.7,Y(q),z],[m-.7,Y(q),z],[m,Y(q)-1.6,z+.9]].map(e=>[e[0],q>120?Y(q):e[1],e[2]]);b.add(grid(tb.map(q=>sec(...q)),GLOSS));
  k.part(s>0?'lens-1':'lens-2',b,{n:[.35,s*.55,.75],at:[4,46,19.3],zoom:9});
  const o=put(L,new T.Group,0,Y(89),0),a=turn(o,-PI/2);a.add(lathe([[12.4,-.05],[12.2,.5],[11.5,.9],[11,.95],[10.85,.6]],EDGE,96),lathe([[10.85,.6],[9.4,-.6],[8.2,-1.1]],GLOSS,96),lathe([[8.2,-1.1],[7.2,-.5],[6.8,-.5],[6.4,-1.4]],mk('#3a4045',{metalness:.6,roughness:.3}),96),lathe([[6.4,-1.4],[4.7,-1.8],[4.5,-1.6],[4.2,-1.6],[3.9,-2.2],[2.7,-2.5]],GLOSS,96),lathe([[2.7,-2.5],[2,-2],[1,-1.6],[0,-1.5]],mk('#2b1533',{roughness:.08,metalness:.4}),64));
  const D=[];for(let i=0;i<=16;i++){const r=10.85*(1-i/16);D.push([r,.6+Math.sqrt(16.1**2-r*r)-Math.sqrt(16.1**2-10.85**2)])}a.add(lathe(D,DOME,96));k.part(s>0?'lens-1':'lens-2',a,{n:[.1,-.15,1],at:[0,-6,3.4],zoom:7});
  /* sticky lens guard */
  const gp=put(L,new T.Group,0,Y(89)+.35,0),h=turn(gp,-PI/2),bite=x=>[[x*8.6,17.1,.9],[x*7.4,14.6,1.5]],ol=poly([[14.6,17.1,1.6],[9,17.1,1],[7.8,14.4,1.6],[-7.8,14.4,1.6],[-9,17.1,1],[-14.6,17.1,1.6],[-14.6,-17.1,1.6],[-9,-17.1,1],[-7.8,-14.4,1.6],[7.8,-14.4,1.6],[9,-17.1,1],[14.6,-17.1,1.6]]);
  h.add(plate(ol,0,.9,CLEAR,.2,[circ(11.9).reverse()]));const E=[];for(let i=0;i<=16;i++){const r=11.9*(1-i/16);E.push([r,.9+Math.sqrt(17.4**2-r*r)-Math.sqrt(17.4**2-11.9**2)])}h.add(lathe(E,CLEAR,96));
  for(const u of [-1,1]){h.add(put(null,plate(rr(.9,28,.3),-2,.8,CLEAR,.2),u*14.55,0));for(const v of [-1,1])h.add(put(null,plate(rr(4.4,.9,.3),-2,.8,CLEAR,.2),u*11.6,v*17))}
  k.part(s>0?'lens-guard-1':'lens-guard-2',gp,{n:[.4,.8,.6],at:[11,1,12],zoom:9});k.extra('guards',gp)}

 /* ---------- tray under the drone ---------- */
 {const g=put(R,new T.Group,TC,0,0),y0=P(0,1432)[1],y1=P(0,1404)[1],e=(p,a,b,m,bv,h)=>{const w=turn(g,-PI/2);w.add(plate(p.map(q=>[q[0],-q[1]]).reverse(),a,b,m,bv,h&&h.map(c=>c.map(q=>[q[0],-q[1]]))));return w};
  const ol=poly([[-5.8,29.4,2],[5.8,29.4,2],[13.4,16.4,1.5],[17.2,13.6,1],[17.4,-5,1],[12.4,-5.2,1.4],[12.2,-25,1.8],[-12.2,-25,1.8],[-12.4,-5.2,1.4],[-17.4,-5,1],[-17.2,13.6,1],[-13.4,16.4,1.5]]);
  e(ol,y0,y1,BODY,.25,[at(circ(7),0,15.2),at(circ(6.7),0,-8.3)]);
  e(poly([[-12.3,5.3,.5],[12.3,5.3,.5],[12.3,.9,.5],[-12.3,.9,.5]]),y0-.7,y0+.3,EDGE,.3);for(const s of [-1,1])e(poly([[s*12.3,5.3],[s*18.4,7],[s*18.4,-1.2],[s*12.3,.9]]),y0-.45,y0+.2,BODY,.15);
  for(const s of [-1,1]){const w=turn(put(g,new T.Group,s*9.3,0,0),0,-PI/2);w.add(plate(poly([[-25,y1-.2],[-25,-30.3,.4],[-19.6,-30.3,.5],[-18,-31.6,.5],[14,-31.6,.4],[14,y1-.2]]),-1.15,1.15,BODY,.15));
   for(const z of [5,.6]){const c=put(g,new T.Group,s*14.6,y1-.1,z);c.rotation.x=-PI/2;c.add(lathe([[1.2,0],[1.2,.9],[.85,1.5],[0,1.7]],EDGE,28))}
   bar(g,1.9,BODY,s*20,P(0,1400)[1],-8.8,13.4);e(poly([[s*16.8,13.4],[s*20.2,13.4],[s*20.2,-8.8],[s*16.8,-5]]),y0+.35,y1-.2,BODY,.1)}
  e(poly([[-9,-25.05],[9,-25.05],[9,-23.6],[-9,-23.6]]),y1-.2,-32.2,BODY,.1);
  k.part('connection-buckle',g,{n:[.15,.75,-.8],at:[0,-32.2,-24.8],zoom:9})}
 /* spring clips at the hinges */
 {const g=k.group(R);for(const s of [-1,1]){const w=put(g,new T.Group,TC,0,0);w.scale.x=s;const X=q=>P(q,0)[0]-TC,Y=q=>P(0,q)[1],strip=(p,z0,z1,t)=>{const a=[],b=[];p.forEach((q,i)=>{const u=p[Math.max(0,i-1)],v=p[Math.min(p.length-1,i+1)],l=Math.hypot(v[0]-u[0],v[1]-u[1]),n=[-(v[1]-u[1])/l*t/2,(v[0]-u[0])/l*t/2];a.push([q[0]+n[0],q[1]+n[1]]);b.push([q[0]-n[0],q[1]-n[1]])});w.add(plate([...a,...b.reverse()],z0,z1,KEY,.12))};
   const c=new T.CatmullRomCurve3([[1056,1300],[1032,1326],[1005,1331],[955,1331],[941,1340],[938,1372]].map(q=>new T.Vector3(X(q[0]),Y(q[1]),0)),false,'catmullrom',.35).getPoints(26).map(q=>[q.x,q.y]);strip(c,-.6,4.8,1.1);
   strip([[X(966),Y(1422)],[X(972),Y(1440)],[X(1006),Y(1462)]],-3.8,8.4,1.2)}
  k.part('spring-clips',g,{n:[-.3,.5,.85],at:[P(955,0)[0],P(0,1329)[1],4.8],zoom:6})}

 /* ---------- the half with the battery ---------- */
 const BS=[[705,405,705,445,-14.2,16.6],[560,405,560,447,-14.2,16.6],[440,405,440,472,-14.2,16.6],[375,410,398,500,-13.8,17],[345,440,365,545,-11,19],[318,525,345,592,-6.5,27],[295,598,331,640,-3.8,34.5],[285,640,322,690,-3,42],[270,800,305,790,-3,42],[262,900,297,900,-3,42],[265,1000,300,1000,-3,42],[275,1100,312,1100,-3,42],[288,1190,328,1200,-3,42],[300,1235,340,1252,-3.2,41],[322,1262,348,1290,-5,31],[338,1340,366,1340,-9.5,25],[352,1400,378,1385,-13,20.8],[366,1432,394,1432,-15,17]];
 const hp=put(root,new T.Group,HL[0],HL[1],0),H=put(hp,new T.Group,-HL[0],-HL[1],0);
 {const g=k.group(H);g.add(band(BS,BODY));
  for(const [a,b] of [[-15.3,-9],[13.6,16.6]])g.add(plate(poly(px([458,1400,1],[448,1368,1.6],[408,1366,1.6],[358,1372],[346,1432,1],[423,1434,2.2],[450,1428,1.5])),a,b,BODY,.25));
  plug(g,.72,INK,...HL,16.64,1);plug(g,.72,INK,...HL,-15.36,-1);
  /* base of the lever, reaches over the gap */
  g.add(plate(poly(px([612,407],[612,392,.4],[826,392,.4],[826,407])),-9,11.8,BODY,.12));for(const [a,b] of [[-8.8,-6.2],[8.8,11.4]])g.add(plate(poly(px([700,398],[718,318,2],[762,302,2],[800,398])),a,b,BODY,.2));
  k.part('mounting-bracket',g,{n:[-.5,.7,.5],at:[-33,30,10],zoom:11})}
 {const g=pads(H,BS,-1,[[592,668,15.6,31],[830,892,1,13],[1102,1204,-1,34]]);k.part('pads',g,{n:[.8,.3,.55],at:[-35.4,.5,7],zoom:9})}
 {const g=k.group(H),X=q=>P(q,0)[0],Y=q=>P(0,q)[1],B0=Y(1207),B1=Y(740);
  g.add(grid([ring(X(296),B0,B1,-2.8,42.6,3.6),ring(X(121),B0,B1,-2.8,42.6,3.6),ring(X(120.5),B0+.12,B1,-2.68,42.48,3.5),ring(X(118),B0+.12,B1,-2.68,42.48,3.5),ring(X(117.5),B0,B1,-2.8,42.6,3.6),ring(X(110),B0,B1,-2.8,42.6,3.6)],CASE));
  g.add(cap(ring(X(296),B0,B1,-2.8,42.6,3.6),DARK));
  g.add(grid([ring(X(110),B0,B1,-2.8,42.6,3.6),ring(X(104),B0+.7,B1,-2.2,42,3.3),ring(X(66),B0+6.2,B1,1.2,38.8,2.6),ring(X(63),B0+7,B1,1.9,38.2,2.4),ring(X(61.5),B0+7.1,B1,2.1,38,2.4),ring(X(61.5),B0+9,B1,4,36.1,1.6),ring(X(66),B0+9.1,B1,4.1,36,1.6)],CASE));
  g.add(SP.pan(-1,B0+9.1,9.8,4.1,36,16,PANEL,X(65.5)));
  /* step with the USB port */
  g.add(plate(poly([[X(190),B0+.5],[X(190),Y(1248),.6],[X(322),Y(1255),.6],[X(330),B0+.5]]),-2.4,41.4,CASE,.9));
  k.part('battery-compartment',g,{n:[-.6,.1,.8],at:[-44,-8,42.6],zoom:10});
  /* bay */
  const bay=turn(H,-PI/2);bay.add(flat(poly([[X(116),2,1.5],[X(286),2,1.5],[X(286),-41.4,1.5],[X(116),-41.4,1.5]]),EDGE,B1+.03),flat(poly([[X(124),.8,1],[X(278),.8,1],[X(278),-40.2,1],[X(124),-40.2,1]]),PIT,B1+.06));
  {const f=put(H,new T.Group,-41.4,Y(1252)-.02,12.3);f.rotation.x=PI/2;f.rotation.order='XYZ';const q=k.group(f);q.add(flat(rr(4,9.6,1.95),STEEL,.05),flat(rr(3.2,8.8,1.55),PIT,.09),flat(rr(.8,6.4,.3),EDGE,.12));k.part('usb-c-port',q,{n:[-.3,.2,1],at:[0,0,.12],zoom:3.6})}
  /* slope with the button and the four lights */
  const sl=put(H,new T.Group,X(85),B0+3.45,0),nn=new T.Vector3(-5.5,-2.68,0).normalize(),yy=new T.Vector3(2.68,-5.5,0).normalize().multiplyScalar(-1),xx=new T.Vector3().crossVectors(yy,nn);sl.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(xx,yy,nn));const Z=q=>(q-418)/14.28,dir=xx.z;
  {const b=put(sl,new T.Group,dir*Z(578),.2,.05);b.add(flat(rr(9,4,1.9),SEAM,.03),plate(rr(7.9,3,1.45),-.2,.5,KEY,.2),flat(rr(3.8,.85,.4),LEDO,.53));for(const a of [-1.55,1.55])b.add(put(null,plate(rr(.55,3,.25),0,.12,SEAM,.03),a*dir,3.1));k.part('battery-display-button',b,{press:1,n:[.1,.1,1],at:[0,0,.5],zoom:3.2})}
  {const g=k.group(sl);[686,752,817,881].forEach((z,i)=>g.add(put(null,flat(rr(1.75,3.5,.87),SEAM,.03),dir*Z(z),.2),put(null,plate(rr(1.3,3,.64),-.1,.16,LEDO,.05),dir*Z(z),.2)));k.part('battery-indicator',g,{n:[.1,.1,1],at:[dir*Z(785),.2,.1],zoom:4});
   const on=k.group(sl);[686,752,817].forEach(z=>on.add(put(null,flat(rr(1.3,3,.64),LEDG,.2),dir*Z(z),.2)));k.extra('level',on)}
  /* battery door: turns on two pins */
  const DP=P(80,829),door=(parent)=>{const g=k.group(parent),o=poly(px([63,846],[82,846,.8],[96,822,1],[104,780,1],[112,746,.5],[240,740,1.4],[258,712,1.4],[288,622,.6],[118,617,1.2],[106,628,1],[66,700,1.2],[63,742]));
   g.add(plate(o,-3,42.8,CASE,.7));
   for(const x of [-47.9,-46.4,-44.9]){const f=turn(g,-PI/2);f.position.set(x,Y(617.5)+.02,19.9);f.add(flat(rr(.6,9.8,.25),SEAM,.03))}
   for(const s of [0,1]){const c=put(g,new T.Group,...DP,s?42.82:-3.02);if(!s)c.rotation.y=PI;c.add(flat(circ(.85),SEAM,.03),flat(circ(.5),INK,.05))}return g};
  const c=door(H);k.part('battery-door',c,{n:[-.3,1,.5],at:[-43,20,34],zoom:7});
  const dp=put(H,new T.Group,...DP,0);const d2=door(put(null,new T.Group,-DP[0],-DP[1],0));dp.add(d2.parent);dp.rotation.z=50*PI/180;const w=k.group(H);w.add(dp);
  const bt=put(w,new T.Group,-43.6,42,19.8);bt.add((()=>{const q=turn(bt,0,0,0);q.add(plate(rr(10.4,40,1),-18.5,18.5,mk('#2b2d31',{roughness:.6}),.6));for(let i=0;i<4;i++)q.add(put(null,plate(rr(6,1.4,.1),-.4,.05,mk('#a8740b',{metalness:.7,roughness:.3}),.02),-1.5,-19.2,18.5));return q})());
  k.part('battery',bt,{n:[.7,.3,.7],at:[0,0,18.6],zoom:9});k.part('battery-door',d2,{n:[-.3,1,.5],at:[-43,20,34],zoom:7});k.extra('battery',w);k.extra('battery',c,true)}
 /* lock lever: a link that turns on the base, and the lever that turns on the link */
 {const P1=P(745,324),P2=P(618,347),lp=put(H,new T.Group,P1[0],P1[1],0),A=put(lp,new T.Group,-P1[0],-P1[1],0),g=k.group(A),F=16.6,B=-14.2,t0=43.2;
  g.add(plate(poly(px([415,404,.4],[415,302,1.3],[432,286,1.2],[524,286,1.2],[545,300,.8],[545,404,.4])),B,F,BODY,.35));
  const top=turn(g,-PI/2),nt=(a,b)=>[[-11.1,-a],[-5.2,-a],[-5.2,-b],[-11.1,-b]],hole=[...nt(-6,-1.6),...[]];
  top.add(plate(poly([[-26,9.4],[-3.2,9.4,.6],[-3.2,6.1,.4],[-11,6.1,.6],[-11,1.7,.6],[-3.2,1.7,.4],[-3.2,-4,.4],[-11,-4,.6],[-11,-8.4,.6],[-3.2,-8.4,.4],[-3.2,-12.2,.6],[-26,-12.2]]),t0-3,t0,BODY,.25));
  for(const [a,b] of [[-9.4,-6.2],[-1.6,4],[8.5,12.2]]){bar(g,1.7,BODY,-4,t0-1.75,a+.15,b-.15)}
  for(const [a,b] of [[-6,-1.7],[4.1,8.4]]){bar(g,1.9,EDGE,-4.6,t0-2.4,a+.25,b-.25)}
  g.add(plate(poly(px([540,404],[540,310],[600,310],[600,404])),-9,11.6,DARK,.1));
  const pk=turn(g,-PI/2);pk.position.set(-17.6,t0,1.5);pk.add(flat(rr(10.6,11.4,1.3),SEAM,.03),flat(rr(9.9,10.7,1.1),DARK,.05));{const a=flat([[-4,0],[-2.7,1],[-2.7,-1]],INK,.07);pk.add(a)}
  k.part('lock-lever',g,{n:[-.2,.9,.5],at:[-25,t0,10],zoom:9});
  {const s=k.group(turn(put(g,new T.Group,-17,t0,1.5),-PI/2));s.add(plate(rr(4.3,10.2,.5),0,.55,KEY,.15));for(const x of [-1.35,0,1.35])s.add(put(null,plate(rr(.75,9.4,.3),.4,1,EDGE,.15),x,0));k.part('lever-slider',s,{n:[-.1,-.4,1],at:[0,0,1],zoom:4.5})}
  const vp=put(A,new T.Group,P2[0],P2[1],0),V=k.group(vp,-P2[0],-P2[1],0);
  const side=poly(px([578,404,4.1],[578,287,4.1],[952,284,2],[990,312,1.4],[990,372,1.2],[958,403,1.2]));V.add(plate(side,F-2.3,F,BODY,.35),plate(side,B,B+2.3,BODY,.35));
  const lt=turn(V,-PI/2);lt.add(plate(poly([[-16,13.4],[10.4,13.4],[10.4,-16],[-16,-16],[-16,-12.6],[-1.2,-12.6,1.2],[-1.2,9.7,1.2],[-16,9.7]]),t0-2,t0+.1,BODY,.2));
  V.add(plate(poly(px([940,284.5],[952,284,2],[990,312,1.4],[990,372,1.2],[972,389,.6],[966,372],[966,322,1],[940,312])),B+1.5,F-1.5,BODY,.15));
  const tx=turn(put(V,new T.Group,5.4,t0+.14,-1.2),-PI/2);tx.add(turn(tx,0,0,PI/2));tx.children[0].add(k.text('Insta360',{h:2.3,color:'#5d6166'}));
  plug(V,.95,INK,...P2,F+.02,1);plug(V,.95,INK,...P2,B-.02,-1);k.part('lock-lever',V,{n:[.1,.9,.5],at:[4,t0,12],zoom:9});
  SP.door=q=>{const s=Math.min(1,q/.55),h=Math.max(0,(q-.35)/.65),d=PI/180;lp.rotation.z=-29*s*d;vp.rotation.z=47.7*s*d;hp.rotation.z=12.9*h*d}}
 SP.door(0)};
