/* Panasonic VariCam 35 and VariCam HS: 3D model of the camera module (AU-V35C1 or AU-V23HS1) with the recording module AU-VREC1.
   Built in millimetres inside one group scaled by 1/20. Measured on the part figures of the operating instructions (pages 10 to 16), on the dimension drawing (page 172 of the VariCam 35 manual),
   and compared with the photos in the manuals (pages 42 to 53, 91 to 98) and in the maker's brochure.
   The handle, the battery holder and the face of the control panel are the same as on the VariCam LT, so these blocks come from that model.
   x = distance from the front of the handle towards the rear, y up from the underside, z from the lens axis: + is the operator side, - the connector side.
   window.VC35_HS picks the camera module of the VariCam HS. */
window.VC35_BUILD=k=>{
 const HS=!!window.VC35_HS;
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,DEEP,SIL,NI,STEEL,GOLD,GLOSS,RUB,solid,skin,rc,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/20);M.position.set(-173/20,-115/20,0);k.scene.add(M);
 const CAM=new T.Group,REC=new T.Group;M.add(CAM);M.add(REC);let H0=CAM;
 const PLATE=rough('#24262a','plate',{roughness:.62,metalness:.15}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#26292c',{roughness:.55}),RED=mt('#d8163f',{roughness:.4,emissive:'#3a0410'}),LEDW=mt('#f6f8f8',{roughness:.3,emissive:'#8a8f90'}),LAMP=mt('#2b3a30',{roughness:.3}),INS=mt('#cfd2d2',{metalness:.75,roughness:.35}),KNOB=mt('#d8231c',{roughness:.5}),WHT='#e9eceb';
 for(const [q,f] of [[BODY,.72],[PLATE,.72]])q.color.multiplyScalar(f);
 const X=[1,0,0],Z=[0,0,1],Y=[0,1,0],Rn=[0,0,-1],Fn=[-1,0,0],Dn=[0,-1,0];
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 const at=(o,p,n,u=[0,1,0],home=H0)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),A=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,A);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(A,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>{o.updateWorldMatrix(true,false);const w=o.getWorldQuaternion(new T.Quaternion);return k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(w).toArray(),...q})};
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const dot=(r,z=.1,m=DEEP)=>k.cyl(r,z,m);
 const hole=(ro,ri,m=INS,h=.35)=>G([k.ring(ro,ri,h,m)],[dot(ri,.08)],[k.ring(ri,ri*.82,.2,STEEL)],[k.ring(ri*.7,ri*.58,.16,'#33373a')]);
 const cross=(r)=>G([k.ring(r*1.32,r*1.04,.25,PLATE)],[dot(r*1.04,.06)],[screw(r*.86,BLK,.5)]);
 const hexb=(r,m=BLK)=>G([k.cyl(r,2,m)],[k.cyl(r*.5,.1,DEEP,{seg:6}),0,0,2]);
 const stud=()=>G([k.cyl(2.4,1,STEEL)],[k.cyl(2.4,5,STEEL),0,0,.6],[k.ring(4,2.3,1.2,STEEL),0,0,2],[k.cyl(4.2,3,STEEL,{top:4}),0,0,5.4]);
 /* flat outline [a, b] pulled along the third axis: map gives the point for (a, b, d) */
 const pull=(o,ds,map,m,lim=.9)=>{const rows=ds.map(([d,f])=>o.map(([a,b],i)=>map(...(f?f(a,b,i):[a,b]),d)));const g=new T.Group;g.add(skin(rows,m,{ring:true,lim}));for(const r of [rows[0],rows.at(-1)]){const c=T.ShapeUtils.triangulateShape(r.map((p,i)=>new T.Vector2(...o[i])),[]);g.add(solid(c.flatMap(f=>f.flatMap(i=>r[i])),m,.97))}return g};
 /* figures to millimetres. Camera module: L left, F front, B rear, R right, T top, U underside */
 const S=5.8,Lx=p=>(p-84)/S,Ly=p=>(1433-p)/S,Fz=p=>(p-613)/S,Fy=p=>(1410-p)/S,Rx=p=>(1077-p)/S,Ry=p=>(1427-p)/S,Tx=p=>(p-104)/S,Tz=p=>(p-579)/S,Ux=p=>(p-357)/5.83+46.9,Uz=p=>(509-p)/S;

 /* ================= camera module: body ================= */
 {const sh=x=>lerp(x,[[83,0],[143,7.2]]),s2=x=>lerp(x,[[83,0],[150,4.3]]);
  const front=[[48,143],[52,142.4],[66.7,116],[70.3,104],[72.6,84],[73,62],[71.2,45],[66.7,27],[55.5,3],[52,.6],[48,0]],rec=[[48,143],[52,142.4],[67.6,113.5],[67.7,111],[67.7,84],[67.7,62],[67.7,45],[67.7,30],[55.5,3],[52,.6],[48,0]],con=[[-48,0],[-55,3],[-62,15],[-62,127],[-55.7,140.5],[-52,142.6]];
  const sec=(x,r,i=0)=>[...(r?rec:front).map(([z,y])=>[z-sh(x)-i,y]),...con.map(([z,y])=>[z+s2(x)+i,y])].map(([z,y])=>[x,Math.max(i,Math.min(143-i,y)),z]);
  const st=[sec(46.9,0,1.2),sec(48.4,0),sec(65,0),sec(83,0),sec(100,0),sec(115,0),sec(130.2,0),sec(133,1),sec(152,1),sec(171.6,1),sec(172.6,1,1)];
  CAM.add(skin(st,BODY,{ring:true,lim:.93}));CAM.add(poly([st[0],st.at(-1)],BODY));
  const v=(y0,y1)=>{};
  /* point and normal on the operator side, seen at x, y */
  var side=(x,y,rcs=x>131.6)=>{const o=(rcs?rec:front),s=sh(x);for(let i=1;i<o.length-2;i++){const a=o[i],b=o[i+1];if(y<=a[1]&&y>=b[1]){const w=(a[1]-y)/((a[1]-b[1])||1),z=mix(a[0],b[0],w)-s,dz=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dz,dy),q=(sh(x+1)-sh(x-1))/2;return {p:[x,y,z],n:[q,dz/l,-dy/l]}}}return {p:[x,y,70],n:Z}};
 }
 const onS=(o,px,py,d=0,r)=>{const {p,n}=side(Lx(px),Ly(py),r);const l=Math.hypot(...n);return at(o,p.map((e,i)=>e+n[i]/l*d),n)};
 const lab=(s,px,py,h=1.8,o,d=.15)=>onS(tx(s,h,o),px,py,d);
 for(const [x,y] of [[499,661],[1028,661],[499,1374],[1032,1374]])onS(cross(3.4),x,y,.1);
 /* ND filter list, flange back hole */
 {const g=onS(new T.Group,HS?442:425,863,.12);if(!HS){['CLEAR','0.6ND','1.2ND','1.8ND'].forEach((s,i)=>{const y=5.4-i*3.5;add(g,rb(2.2,2.2,.05,.2,WHT,0),-8.4,y);add(g,k.text(''+(i+1),{h:1.6,color:'#14171a'}),-8.4,y,.08);add(g,tx(s,1.8,{align:'left'}),-6.6,y);add(g,rect(1.6,.25,.06,WHT),4,y)});add(g,rect(.25,10.7,.06,WHT),4.8,.15);add(g,tx('FILTER',1.8,{align:'left'}),6,.2)}else{add(g,rb(25.7,16.6,.3,.8,PLATE,.1),0,0,-.1);add(g,rect(3,15,.06,'#c4c7c6'),-10.8,0,.2);add(g,rect(9.6,15,.06,'#5d6060'),-4.3,0,.2);add(g,rect(11.4,15,.06,'#a8761a'),6.5,0,.2)}}   /* white, grey and yellow filter table: the photo in the manual is too small to read its text */
 if(!HS)part('flange',onS(G([k.frame(7.4,17.4,.7,.7,1.4,PLATE)],[rb(6,16,.5,1,BTN,.2)],[k.frame(4,2.4,.5,.4,.5,DEEP),0,6,.4]),539,863,0),{zoom:6});else onS(G([k.frame(7.4,17.4,.7,.7,1.4,PLATE)],[rb(6,16,.5,1,BTN,.2)]),539,863,0);
 const lock2=()=>G([k.frame(15,10,.9,1,5,PLATE)],[rb(13,8,.2,4,DARK,.05)],[rb(8,5.4,1.8,2.6,BTN,.5),1.4,0,.1],[rb(1,3.4,.2,.4,DEEP,.05),1.4,0,1.9]);
 const pad=(o,c=WHT)=>{const a=[];for(let i=0;i<=(o?8:10);i++){const u=i/10*PI;a.push([Math.cos(u)*.7,Math.sin(u)*.8,0])}return G([rb(2.1,1.7,.08,.2,c,0)],[tube(a,.18,mt(c),.5,16),o?.95:0,.85,.04])};
 part('lock',onS(lock2(),782,863,.05),{zoom:6});lab('LOCK',782,823,2.1);onS(pad(1),726,823,.15);onS(pad(0),830,823,.15,false);
 /* USER 1 to 3 with ribs between them */
 [['user1','1',483],['user2','2',632],['user3','3',780]].forEach(([id,n,x])=>part(id,onS(G([k.ring(8.3,6.2,.8,PLATE)],[k.cyl(6.2,.3,DARK)],[k.ring(5.6,4.5,1.7,LEDW)],[k.cyl(4.6,1.9,BLK)],[tx(n,2.8),0,0,1.95]),x,1017),{zoom:6}));
 for(const x of [557,706])onS(rb(3.2,14.4,2.4,1.6,PLATE,.6),x,1017,-.2);
 part('focusl',onS(stud(),417,1088,-.4),{zoom:6});onS(G([k.ring(1.7,1.35,.1,WHT)],[rect(.35,5.4,.1,WHT)]),417,1088,8.05);
 const recb=(r,h=2.9)=>{const g=G([k.ring(r+2.6,r+1,1,PLATE)],[k.cyl(r+1,.4,DARK)],[k.ring(r+.7,r,2.2,LEDW)],[k.cyl(r,h,RED)],[tx('REC',r*.42),0,0,h+.05]);for(const s of [-1,1]){const a=[];for(let i=0;i<=14;i++){const u=(s>0?0:PI)-.72+i/14*1.44;a.push([Math.cos(u)*(r+3.7),Math.sin(u)*(r+3.7),1.8])}add(g,tube(a,1.6,PLATE,.5,24))}return g};
 part('rec',onS(recb(7.3),483,1172,0),{zoom:6});
 [['shutter','SHUTTER',605],['ei','EI',693],['wb','WB',780]].forEach(([id,s,x])=>{part(id,onS(G([plate([[-7.2,7.6,1],[7.2,7.6,1],[7.2,-7.6,1],[-7.2,-7.6,1]],1,PLATE,.4)],[rb(4.4,7,.2,2.2,DARK,.05),0,-.8,1],[k.ring(2.1,1.5,.4,BLK),0,-.8,1.1],[k.cyl(1.2,2.2,SIL,{top:1.4}),0,-.8,1.1]),x,1167,0),{zoom:6});lab(s,x,1108,2)});
 /* air inlet: louvres in the recess and four slots below */
 {const g=new T.Group;CAM.add(g);H0=g;for(let i=0;i<6;i++)onS(G([rb(30.2,6,.3,1,DEEP,.05)],[rb(29.6,1.4,1.6,.4,PLATE,.4),0,2.4],[rb(29.6,1,.9,.3,PLATE,.3),0,-2.4]),951,1009+i*44.4,.05,1);for(const x of [655,839])for(const y of [1325,1371])onS(G([k.frame(25.2,4.2,.5,.6,2,PLATE)],[rb(24.6,3.6,.2,1.7,DEEP,.05)]),x,y,.05);H0=CAM;k.part('fanin',g,{n:Z,zoom:9})}

 /* ================= camera module: front ================= */
 const F=(o,z,y,x)=>at(o,[x,y,z],Fn),FF=(o,px,py,x)=>F(o,Fz(px),Fy(py),x);
 {const P=[[335,578],[308,582],[262,650],[225,828],[225,1040],[284,1100],[284,1320],[335,1405],[890,1405],[918,1400],[985,1252],[1015,1010],[985,800],[918,588],[890,578]].map(([a,b])=>[Fz(a),Fy(b)]),sc=(f)=>P.map(([z,y])=>[z*f,71.5+(y-71.5)*f]);
  CAM.add(skin([P.map(([z,y])=>[47.6,y,z]),sc(.995).map(([z,y])=>[44.4,y,z]),sc(.975).map(([z,y])=>[43.1,y,z])],BODY,{ring:true,lim:.9}));CAM.add(poly([sc(.975).map(([z,y])=>[43.1,y,z])],BODY));
  const w=(y0,y1,a,d0,d1)=>{const r=(y,d)=>[[43.2,y,-a-4.6],[43.2-d,y,-a],[43.2-d,y,a],[43.2,y,a+4.6]];CAM.add(skin([r(y0,d0),r(y1,d1)],BODY,{lim:.9}))};if(HS){w(139,96,31.6,.3,1);w(17,1,31.6,1,.3)}else{w(139,96,31.6,.6,4);w(17,1,31.6,2,.4)}
  FF(rb(27,4.4,1.6,.6,PLATE,.4),613,593,43);
  for(const [x,y] of HS?[[375,637],[850,637],[375,1353],[850,1353]]:[[375,637],[850,637],[375,1353],[850,1353]])FF(cross(3.3),x,y,43);
  const C=(o,x)=>F(o,0,60.9,x);
  if(!HS){
   C(lz([[60.4,0],[60,1.4],[53.4,3.4]],BODY),43.2);C(lz([[53,0],[53,3],[47.4,3.4],[47.4,2]],PLATE),41.6);
   for(const [x,y] of [[613,767],[863,912],[359,1203],[614,1348]])FF(G([k.cyl(6,2.2,PLATE)],[hexb(3.6),0,0,2.2]),x,y,40.4);
   const g=new T.Group;add(g,lz([[47.4,0],[45.6,1.6],[43,1.6],[43,9.6],[36,9.8],[36,16.4],[42,23],[42,27],[41.2,27.2],[41.2,27.8],[42,28],[42,33]],PLATE));add(g,k.ring(42,35.4,.8,PLATE),0,0,33);
   /* bright front ring of the PL mount with its four openings */
   add(g,k.ring(35.4,26.2,1.4,mt('#d6d9d6',{metalness:.6,roughness:.3})),0,0,31.4);add(g,lz([[27,31.6],[27,14],[26,2],[25,-10]],DARK));for(let i=0;i<4;i++){const a=PI/4+i*PI/2,b=rb(8,8,.5,1,DEEP,.1);add(g,b,Math.cos(a)*27.6,Math.sin(a)*27.6,32.5);b.rotation.z=a}
   for(let i=0;i<8;i++){const a=(i+.5)/8*2*PI+.12;add(g,screw(1.6,SIL,.4),Math.cos(a)*31.6,Math.sin(a)*31.6,32.8)}
   for(let i=0;i<4;i++)add(g,k.cyl(.7,.8,GOLD),-24.2+i*.4,-9+i*2.2,4);
   add(g,rect(54,54,.4,DEEP),0,0,.2);add(g,k.frame(37,23,2,2.4,2,mt('#1c1c1e',{roughness:.7})),0,0,.6);add(g,rect(28,15.4,.2,k.mat('#1f5a4c',{roughness:.12,metalness:.35})),0,0,.8);
   for(const [x,y] of [[300,954],[303,1295]]){const h=at(G([k.cyl(1.7,.3,DEEP)]),[Lx(x),Ly(y),43*Math.cos(Math.asin((Ly(y)-60.9)/43))],[0,(Ly(y)-60.9)/43,Math.cos(Math.asin((Ly(y)-60.9)/43))])}
   k.part('mount',C(g,43),{n:Fn,zoom:10});
   /* locking ring with three grips and a small plate */
   const l=new T.Group;add(l,lz([[42,0],[42,14],[41.4,14.6],[37,14.6]],PLATE));for(const a of [153.6,45,-25.7]){const u=a*PI/180,h=G([pull([[36,-11],[38.6,-13],[41.6,-11],[46,-7.2],[51,-6],[52.4,-4],[52.4,4],[51,6],[46,7.2],[41.6,11],[38.6,13],[36,11]],[[0,(p,q)=>[Math.min(p,43),q]],[9,(p,q)=>[Math.min(p,44),q]],[15,(p,q)=>[p-.4,q]],[21.6,(p,q)=>[p,q*.96]]],(p,q,d)=>[p,q,d],PLATE,.8)]);for(const s of [-1,1])add(h,screw(1.8,BLK,.5),39.6,s*7.4,21.6);h.rotation.z=u;add(l,h,0,0,0)}
   {const h=G([rb(5,14,1.4,1,PLATE,.3)],[screw(1.8,BLK,.5),0,4.2,1.4],[screw(1.8,BLK,.5),0,-4.2,1.4]);h.rotation.z=-135*PI/180;add(l,h,Math.cos(-135*PI/180)*39,Math.sin(-135*PI/180)*39,14.4)}
   k.part('lever',C(l,15.2),{n:Fn,zoom:10});
   const c=G([lz([[35,0],[35,6],[32.6,6.4],[32,8],[26.2,8],[25.6,7],[0,7]],PLATE)]);for(let i=0;i<8;i++){const a=(i+.5)/8*2*PI;add(c,rb(5,3,5,.8,PLATE,.6),0,0,0);c.children.at(-1).position.set(Math.cos(a)*33,Math.sin(a)*33,3);c.children.at(-1).rotation.z=a}
   add(c,plate([[-16.4,11.6,2],[-6,11.6,1],[.2,2.6,1],[5.6,9.6,3],[16.4,11.6,2],[16.4,7.4,2],[6.4,-2.8,1],[16.2,-3.4,2],[16.2,-11.3,2],[-13.6,-11.3,1],[-16.6,-5.4,2],[-15,-3.4,1],[-6.6,-2.8,1],[-15.6,7.4,2]],7,PLATE,.8),0,0,7);const h=C(c,9.4);k.extra('cap',h);k.part('cap',h,{n:Fn,zoom:9});
   /* filter dial */
   {const g=G([lz([[14,0],[13.6,2.4],[11.6,3],[10.4,3]],PLATE)],[k.cyl(10.4,.6,DARK)],[lz([[8.6,0],[8.4,10.6],[7.6,12.6],[0,12.6]],BTN)]);for(let i=0;i<16;i++){const a=i/16*PI*2,b=rb(1.3,1.3,9.6,.3,BTN,.3);add(g,b,Math.cos(a)*8.6,Math.sin(a)*8.6,.8);b.rotation.z=a}add(g,k.cyl(7,.4,BTN),0,0,12.6);add(g,tx('1',4.6),0,0,13.1);add(g,k.cyl(2.4,4.6,PLATE),-10.2,0,0);part('filter',FF(g,857,767,43.2),{zoom:7})}
  }else{
   /* 2/3-inch bayonet mount, page 11 and the photos on page 28 of the VariCam HS manual */
   const pol=(r,a)=>[Math.cos(a*PI/180)*r,Math.sin(a*PI/180)*r];
   C(lz([[56,0],[55.5,.9],[53.1,.9],[52.7,.3],[43.7,.3],[43.3,.9],[33,.9]],PLATE),43.1);
   FF(G([k.cyl(2.8,.4,PLATE)],[hexb(1.8),0,0,0]),613,766,42.6);
   for(const a of [45,135,225,315]){const [x,y]=pol(38.4,a);F(G([k.cyl(3.8,.8,PLATE)],[hexb(2.3),0,0,.4]),x,60.9+y,42.4)}
   const g=new T.Group;add(g,lz([[31,.4],[31,3],[25.8,3],[25.8,7.4],[24.6,7.4],[24.6,1],[22,-2],[20,-14]],DARK));add(g,k.ring(24.6,23.4,.7,mt('#c9ccca',{metalness:.8,roughness:.25})),0,0,6.6);
   for(let i=0;i<8;i++){const b=rb(2,1,.6,.2,mt('#c9ccca',{metalness:.8,roughness:.25}),.1),a=i*45+22;add(g,b,...pol(25,a),7);b.rotation.z=a*PI/180}
   add(g,k.cyl(20,.4,DEEP),0,0,-13.8+14.2);add(g,k.frame(26,20,4,3,1.4,DARK),0,0,.7);add(g,rb(20,14.4,.3,1,k.mat('#4b2a9a',{roughness:.1,metalness:.4}),.05),0,0,.8);
   add(g,screw(2,BLK,.5),...pol(29.1,210),9);
   k.part('mount',C(g,43),{n:Fn,zoom:10});
   /* lever ring with its three openings for the lens and one thumb lever */
   const sh=[];for(let a=-20;a<340;a+=4){const n=((a+360)%360);sh.push(pol(33.3,a))}
   const inn=[];for(let a=0;a<360;a+=3){const q=(a>108&&a<190)||a<71||a>349||(a>230&&a<311);inn.push(pol(q?28.4:26.2,a))}
   const shp=new T.Shape(sh.map(p=>new T.Vector2(...p)));shp.holes.push(new T.Path(inn.map(p=>new T.Vector2(...p))));
   const l=new T.Group,ge=new T.ExtrudeGeometry(shp,{depth:5.4,bevelThickness:.5,bevelSize:.5,bevelOffset:-.5,bevelSegments:2,curveSegments:1});add(l,new T.Mesh(ge,BLK),0,0,3.4);
   {const o=[[29,-13],[33,-12.6],[38,-9.6],[43,-6],[47.4,-4.6],[48.6,-2.4],[48.4,2.4],[47,4.2],[42.6,5.2],[38,7.6],[33.6,12.4],[29,13]].map(([a,b])=>new T.Vector2(a,b)),h=new T.Mesh(new T.ExtrudeGeometry(new T.Shape(o),{depth:4,bevelThickness:.5,bevelSize:.5,bevelOffset:-.5,bevelSegments:2}),BLK);h.rotation.z=-26*PI/180;add(l,h,0,0,3.6)}
   for(const m of l.children)m.traverse(o=>o.geometry&&t.lay&&t.lay(o.geometry));
   k.part('lever',C(l,43),{n:Fn,zoom:10});
   const c=G([lz([[26,0],[26,1],[25.4,1.6],[20,1.6],[19.5,1],[19.5,-1.4],[0,-1.4]],PLATE)],[k.cyl(6,5,PLATE,{top:5.8}),0,0,-1.4]);for(const a of [90,210,330]){const b=rb(14,2.4,3,.4,PLATE,.3);add(c,b,...pol(12.8,a),-1.4);b.rotation.z=a*PI/180}
   for(const a of [149,30,270]){const o=[];for(let i=-36;i<=36;i+=6)o.push(pol(27.8,a+i));for(let i=36;i>=-36;i-=6)o.push(pol(25,a+i));add(c,new T.Mesh(new T.ExtrudeGeometry(new T.Shape(o.map(p=>new T.Vector2(...p))),{depth:1.2,bevelEnabled:false}),PLATE),0,0,-.2)}
   const h=C(c,34.9);k.extra('cap',h);k.part('cap',h,{n:Fn,zoom:9});
   /* double filter dial: a knob in front and a wider ring behind it */
   {const px=375+(1077-524)*.768,py=637+(335-167)*.7674,g=new T.Group;
    const st=[];for(let a=90;a<=270;a+=6){const [x,y]=pol(15,a);st.push([x,y])}for(let a=-90;a<=90;a+=6){const [x,y]=pol(15,a);st.push([x+11.7,y])}
    const rim=new T.Shape(st.map(p=>new T.Vector2(...p)));rim.holes.push(new T.Path(st.map(([x,y])=>new T.Vector2(x>5?11.7+(x-11.7)*.92:x*.92,y*.92))));add(g,new T.Mesh(new T.ExtrudeGeometry(rim,{depth:.9,bevelEnabled:false}),PLATE),0,0,.1);
    add(g,lz([[11.3,0],[11.3,1.6],[10.8,2.7],[8.6,2.7],[6.2,3]],BTN));for(let i=0;i<24;i++){const b=rb(1,1.4,1.6,.3,BTN,.3);add(g,b,...pol(11.2,i*15),.2);b.rotation.z=i*15*PI/180}
    add(g,k.cyl(6.2,5,DARK),0,0,2.6);{const q=at(G([dot(1.1,.3,STEEL)]),[0,0,0],[0,0,1],[0,1,0],g);q.position.set(4.4,4.4,5);q.rotation.set(-PI/4,PI/4,0)}
    add(g,lz([[6.2,7.2],[7.6,7.4],[8,7.8],[8,10.4],[7.5,11],[0,11]],BTN));add(g,k.ring(8.05,7.5,.5,mt('#8d9092',{metalness:.7,roughness:.3})),0,0,10.5);for(let i=0;i<30;i++){const b=rb(.7,.8,2.4,.2,BTN,.2);add(g,b,...pol(8,i*12),7.9);b.rotation.z=i*12*PI/180}
    part('filter',FF(g,px,py,43.1),{zoom:7})}
  }
  /* cable clamp */
  {const g=G([rb(13.4,13,1.6,.8,PLATE,.3)],[screw(2.2,BLK,.5),0,0,1.6],[rb(2.4,13,3,.5,PLATE,.3),5.4]);for(const s of [-1,1]){const a=[];for(let i=0;i<=16;i++){const u=-1.9+i/16*4.6;a.push([s*(4+Math.cos(u)*3),0,5.2+Math.sin(u)*3])}const p=[0,1,2,3].map(j=>tube(a.map(([x,,z])=>[x,j*3.4-5.1,z]),1,PLATE,.5,24));p.forEach(q=>g.add(q))}part('clamp',FF(g,252,953,42.6),{zoom:6})}
 }

 /* ================= camera module: connector side ================= */
 const R=(o,px,py,z)=>at(o,[Rx(px),Ry(py),-z],Rn);
 {const o=[[156,117.6],[59,117.6],[59,92],[48.4,92],[48.4,76.5],[87.4,76.5],[87.4,4],[156,4]],inn=f=>(a,b)=>[a>150?a-f*.6:a<50?a+f*.3:a,b>110?b-f*.25:b<8?b+f*2.6:b];
  CAM.add(pull(o,[[-57],[-61,inn(0)],[-78,inn(1.4)],[-80.6,inn(2)],[-81.4,inn(4)]],(a,b,d)=>[a,b,d],BODY,.86));
  /* box of the VF connector */
  const vf=[[-60,127.6],[-66,127.4],[-86,124.8],[-87.6,123.6],[-92,107],[-90.8,104.6],[-88,103],[-80,101],[-60,101]];CAM.add(pull(vf,[[59.4,(z,y)=>[z+(z<-80?1:0),y]],[60.4],[75.4],[91.6,(z,y)=>[Math.max(z,-85.6+(y>120?2.6:0)),y]]],(z,y,d)=>[d,y,z],BODY,.86));
  /* box of the MIC IN and LENS connectors */
  const lb=[[-60,58],[-81.6,58],[-91.4,54.4],[-92.4,53],[-92.4,34.6],[-84.6,8],[-82.6,6],[-60,3.6]];CAM.add(pull(lb,[[87.2,(z,y)=>[z+(z<-80?1:0),y]],[88.2],[109],[118.6,(z,y)=>[Math.max(z,-89.4),y]]],(z,y,d)=>[d,y,z],BODY,.86));
  /* front connectors */
  const cir=(r,n)=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI;return [Math.cos(a)*r,Math.sin(a)*r]});
  part('vf',F(G([k.ring(8,6.8,2,NI)],[k.cyl(6.8,.8,BLK)],...cir(4.7,9).map(([x,y])=>[k.cyl(.45,1,GOLD),x,y,.8]),...cir(2.2,5).map(([x,y])=>[k.cyl(.45,1,GOLD),x,y,.8])),Fz(156),Fy(756),59.3),{zoom:6});
  {const g=G([rb(25,22,.6,4,PLATE,.2)],[k.ring(10.9,8.8,2.4,BLK)],[k.cyl(8.8,.8,BLK)],[rb(5,10,2,1,STEEL,.5),-13.6,0,0]);for(const [x,y] of [[-4.6,1.4],[-2.8,-3.8],[2.8,-3.8],[4.6,1.4],[0,4.4]]){add(g,k.ring(1.5,.9,.4,SIL),x,y,.8);add(g,dot(.9,.12),x,y,.8)}add(g,screw(2.4,BLK,.5),9.8,9.8,.6);add(g,screw(2.4,BLK,.5),-10,-10,.6);part('micin',F(g,Fz(177),Fy(1180),87.1),{zoom:7})}
  {const g=G([k.ring(7.2,5.4,3.6,NI)],[k.cyl(5.4,1,BLK)],...cir(3.9,9).map(([x,y])=>[k.cyl(.45,.9,GOLD),x,y,1]),...cir(1.5,3).map(([x,y])=>[k.cyl(.45,.9,GOLD),x,y,1]));for(const [x,y] of [[-8.8,5],[8.4,-5]])add(g,screw(1.8,BLK,.5),x,y,.1);part('lens',F(g,Fz(185),Fy(1308),87.1),{zoom:6})}
  at(tx('VF',2),[66,115,-91],[0,.26,-.97]);at(tx('MIC IN\n+48V',1.8),[94,44,-92.6],Rn);at(tx('LENS',1.8),[93.6,21,-88.8],[0,-.29,-.96]);
  /* VF SDI and DC OUT */
  part('vfsdi',R(G([k.ring(8.4,7.6,.6,PLATE)],[dot(7.6,.2)],[k.ring(4.8,3.95,2.4,NI)],[k.cyl(3.95,.6,'#efe9da')],[k.ring(3.3,2.5,1.8,NI)],[k.cyl(2.5,1.4,'#1a1b1d')],[k.cyl(.7,1.8,GOLD)],[k.cyl(1,1.6,NI),5.2,0],[k.cyl(1,1.6,NI),-5.2,0]),649,907,81.4),{zoom:6});R(tx('VF SDI',1.8),716,868,81.5);
  CAM.add(pull(rc([[49,77],[88,77],[88,63.4],[69.6,63.4],[66,60.6],[61,63.4],[49,63.4]].map(([a,b])=>[a+0,b])),[[-60],[-72.4],[-73,(a,b)=>[mix(a,68,.02),b]]],(a,b,d)=>[a,b,d],BODY,.86));
  part('dcout',R(G([k.cyl(4.8,.5,NI)],[k.ring(4.6,3.5,1.7,NI)],[dot(3.5,.7,BLK)],[k.cyl(.5,.7,GOLD),-1.4,0,.7],[k.cyl(.5,.7,GOLD),1.4,0,.7]),649,1038,73),{zoom:6});R(tx('DC OUT\n12V 1A',1.7),718,1026,73.1);
  /* air outlet */
  {const g=G([k.frame(55,54.6,1.4,1.4,1.6,PLATE)],[rb(47.4,46.6,.2,1,DEEP,.05)]);for(let i=0;i<6;i++){const y=(921-805-i*44.8)/S;add(g,rb(46.6,1,1.6,.3,PLATE,.3),0,y+3);const b=k.box(46.4,3.4,.6,PLATE);add(g,b,0,y-.4,1);b.rotation.x=.55;add(g,rb(46.6,1,1.6,.3,PLATE,.3),0,y-2.9)}for(const x of [-8,8])add(g,rb(1.6,45,2,.6,PLATE,.4),x,0);add(g,rb(51.4,1.4,1.4,.4,PLATE,.3),0,24.6);add(g,rb(51.4,1.4,1.4,.4,PLATE,.3),0,-24.6);part('fanout',R(g,370,921,81.3),{zoom:9})}
  part('user4',R(G([k.ring(8.1,5.4,.9,PLATE)],[k.cyl(5.4,.3,DARK)],[k.ring(5,3.9,1.4,LEDW)],[k.cyl(4,1.6,BLK)],[tx('4',2.6),0,0,1.65]),283,1254,81.3),{zoom:6});
  {const g=new T.Group;CAM.add(g);H0=g;R(G([k.ring(7.6,5,1,PLATE)],[hole(5,3.4,INS,.8)]),148,816,72);R(G([k.ring(7.4,5,1,PLATE)],[hole(5,3.4,INS,.8)]),757,939,81);R(G([k.ring(7.4,5,1,PLATE)],[hole(5,3.4,INS,.8)]),135,1224,72);H0=CAM;k.part('holesr',g,{n:Rn,zoom:10})}
  for(const [x,y] of [[160,105],[162.4,35]])CAM.add(pull([...Array(20)].map((_,i)=>[x+Math.cos(i/10*PI)*7.7,y+Math.sin(i/10*PI)*7.7]),[[-56],[-72.4]],(a,b,d)=>[a,b,d],PLATE,.8));
  const sl=[0,.42,-.91];part('focusr',at(stud(),[Rx(742),135.7,-57.6],sl),{zoom:6});at(G([k.cyl(5.2,3,PLATE)],[hexb(3.6),0,0,3]),[Rx(560),135.7,-57],sl);for(const [x,y,z] of [[146,656,-56.6],[661,656,-59]])at(cross(3.3),[Rx(x),Ry(y)+1,z],sl);for(const x of [123,661])at(cross(3.3),[Rx(x),Ry(1365),x<300?-55.6:-59.4],[0,-.45,-.89]);
  {const h=at(G([rb(8,8,7,3,PLATE,.5)],[hole(3.2,2.2,INS,7.2)]),[Rx(312),117,-62.6],Y,X);k.part('cphole',h,{n:Y,zoom:8});CAM.add(pull([[128,130],[136,130],[136,112],[128,112]],[[-56],[-66.6]],(a,b,d)=>[a,b,d],PLATE))}
  /* release lever of the recording module: ribbed slide with its red knob */
  {const g=new T.Group;CAM.add(g);H0=g;at(rb(6.2,45,3,1,BLK,.4),[171.4,116.5,-56.6],Rn);for(let i=0;i<22;i++)at(rb(6.4,.8,1,.2,BLK,.2),[171.4,95.6+i*2,-59.6],Rn);at(G([plate([[-3,10.4,1],[3.8,9,1],[5.4,-10,1.4],[-5.4,-10,1.4],[-5.4,6,1]],7,KNOB,.8)]),[168.6,83.6,-55],Rn);H0=CAM;k.part('relever',g,{n:Rn,zoom:8})}
 }

 /* ================= camera module: rear, seen without the recording module ================= */
 {const W=(o,px,py,x)=>at(o,[x,(1417-py)/S,(514-px)/S],X),r=172.7;
  W(plate([[-35,59,2],[41,59,2],[41,-51,2],[35,-54,2],[-33,-54,2],[-35,-50,2]],1.4,PLATE,.4),514+S*(-2),1008,r);
  part('lockplate',W(G([plate([[-16.6,9.4,2],[16.6,9.4,2],[16.6,-9.4,2],[-16.6,-9.4,2]],3.4,STEEL,.4)],[screw(3.9,BLK,.7),-9.2,-4.6,3.4],[screw(3.9,BLK,.7),9,-4.6,3.4],[rb(3.6,5,.3,1,DEEP,.05),0,8.4,3.4]),514,685,r+1.4),{zoom:7});
  W(G([plate([[-25,24.6,2],[25,24.6,2],[13.2,-24.6,2],[-12.2,-24.6,2]],3.2,PLATE,.6)],[plate([[-16.4,18.4,1],[16.4,18.4,1],[8,-13,1],[-8,-13,1]],5.8,STEEL,.6),0,0,3],[rb(13,9,.5,1.4,DEEP,.1),0,13.6,8.6],[plate([[-9.8,6.8,1],[9.8,6.8,1],[5.6,-13,1],[-5.2,-13,1]],1,PLATE,.3),0,0,8.8]),514,1045,r+1.2);
  part('camterm',W(G([k.frame(50,16,1.4,2.2,3,PLATE)],[k.frame(43.6,8.8,1,1.2,.8,SIL),0,.2,1.2],[rb(42,6.6,.6,2,DARK,.2),0,.2,1],[rb(36,1.6,1,.4,GOLD,.2),0,.2,1.4]),514,1294,r+1.2),{zoom:7});
  for(const x of [348,716])W(G([k.ring(4.8,3.8,2.4,STEEL)],[k.cyl(3.7,3.6,STEEL)]),x,1203,r+1.2);for(const [x,y] of [[339,644],[688,644],[330,1362],[713,1362]])W(cross(3.1),x,y,r+.2);
  W(G([rb(18.4,13.2,1.6,1,PLATE,.3)],[rb(8.4,12.4,3,1,BTN,.4),-4.6,0,1.4],[rb(2.4,4.6,.4,1,DEEP,.1),-3,0,4.4]),365,1082,r+1.2);
  W(G([plate([[5,30,3],[9,22,3],[9,-18,4],[4,-30,4],[-3,-29,4],[-9,-10,3],[-5,-2,2],[-5,14,3]],2,PLATE,.4)],[screw(3.8,BLK,.7),2.4,4,2],[screw(3.8,BLK,.7),2.4,-22,2]),806,788,r+.2)}

 /* ================= camera module: top and underside ================= */
 const H=(o,px,py,y=143)=>at(o,[Tx(px),y,Tz(py)],Y,Fn);
 {const o=[[Tx(431),-48.6],[Tx(575),-48.6],[Tx(830),-44.8],[Tx(1087),-44.6],[Tx(1087),40.4],[Tx(930),40.6],[Tx(585),47.8],[Tx(431),47.8]];CAM.add(pull(o,[[142.4],[143.2]],(a,b,d)=>[a,d,b],BODY));
  const grp=(id,a,mk)=>{const g=new T.Group;for(const [x,y] of a)g.add(H(mk(),x,y,143.2));CAM.add(g);k.part(id,g,{n:Y,zoom:9})};
  grp('vfholes',[[491,375],[491,783]],()=>hole(4.8,3.6));grp('michold',[[584,375],[748,375]],()=>G([k.ring(4.3,3.6,.5,PLATE)],[k.cyl(4,2,BLK)],[screw(3.2,BLK,.3),0,0,2]));for(const [x,y] of [[539,344],[1031,369],[539,808],[745,782],[1028,768]])H(cross(2.4),x,y,143.2);H(G([k.frame(16.2,53.4,.3,.5,.8,PLATE)],[rb(15.6,52.8,.1,.6,'#1a1c1f',0)]),952,579,143.2);
  const gp=k.mesh(new T.PlaneGeometry(48,43.6),k.mat('#5ec8d0',{transparent:true,opacity:.16,depthWrite:false}));gp.castShadow=gp.receiveShadow=false;at(gp,[Tx(730),144,0],Y,X);k.part('gps',gp,{n:[0,1,.2],zoom:9});
  const D=(o,px,py,y=0)=>at(o,[Ux(px),y,Uz(py)],Dn,Fn),g=new T.Group;for(const [x,r] of [[582,6],[728,6],[873,6],[655,4],[801,4],[946,4]])g.add(D(hole(r,r*.8,INS,.4),x,509,-.1));CAM.add(g);k.part('tripod',g,{n:Dn,zoom:10});
  for(const [x,y] of [[487,274],[487,747],[1004,316],[1004,724]])D(rb(7.4,17.4,1,3.6,RUB,.3),x,y);for(const [x,a,b] of [[731,287,463],[913,287,478],[983,346,492]])D(rb((b-a)/S,4.2,.3,2,DEEP,.05),x,(a+b)/2)}

 /* ================= handle, as on the VariCam LT ================= */
 {const S=3.862,Lx=p=>(p-70)/S,Ly=p=>(997-p)/S,Fy=p=>(925-p)/S,Tx=p=>(p-82)/S,Tz=p=>(p-425)/S,LP=a=>a.map(([x,y,r])=>[Lx(x),Ly(y),r]);
 {const V=new T.Group;CAM.add(V);const c=[[10.7,230.5],[12.6,227.6],[14.4,223.4],[15.1,220.5],[14.4,217.4],[12.6,213.2],[10.7,210.5],[-10.7,210.5],[-12.6,213.2],[-14.4,217.4],[-15.1,220.5],[-14.4,223.4],[-12.6,227.6],[-10.7,230.5]],row=(x,w)=>c.map(([z,y])=>[x,y,Math.max(-w,Math.min(w,z))]);
  const xs2=[[0,15.1],[Lx(362),15.1],[Lx(374),12.3],[Lx(456),12.3],[Lx(470),15.1],[Lx(552),15.1],[Lx(566),12.3],[Lx(652),12.3],[Lx(666),15.1],[Lx(715),15.1]],rs=xs2.map(([x,w])=>row(x,w)),bar=skin(rs,BODY,{ring:true,lim:.92});V.add(bar);V.add(poly([rs[0].slice().reverse(),rs.at(-1)],BODY));
  const post=(pts,x,tp,bt)=>{const p=LP(pts);for(const s of [-1,1])V.add(add(new T.Group,plate(p,7.4,BODY,.4),0,0,s>0?3.6:-11));V.add(add(new T.Group,plate(LP(tp),8,BODY,0),0,0,-4));V.add(add(new T.Group,plate(LP(bt),8,BODY,0),0,0,-4))};
  post([[195,183],[238,183],[238,285,4],[250,301,3],[336,327,5],[350,345,4],[350,446],[308,446],[308,362,4],[296,345,4],[208,319,4],[195,302,4]],0,[[195,183],[238,183],[238,216],[195,216]],[[308,408],[350,408],[350,446],[308,446]]);
  post([[670,183],[713,183],[713,446],[670,446]],0,[[670,183],[713,183],[713,216],[670,216]],[[670,408],[713,408],[713,446],[670,446]]);
  for(const x of [329,691.5]){V.add(at(rb(48.4,10.8,9.8,.8,BODY,.4),[Lx(x),143.1,0],Y,X,V));for(const s of [-1,1])V.add(at(hexb(4),[Lx(x),152,s*18.6],Y,X,V))}
  k.part('handle',V,{n:[0,.3,1],zoom:13});
  const g=new T.Group;for(const s of [-1,1])for(const x of [411,608])g.add(at(hole(5,3.6,BLK,.5),[Lx(x),Ly(146),s*12.3],[0,0,s],Y,g));g.add(at(hole(4,3.4,BLK,.4),[0,Fy(72),0],[-1,0,0],Y,g));for(const [x,r] of [[179,3.3],[303,3.6],[375,4.8],[473,4.8],[522,3.4],[572,4.8],[621,3.4],[670,4.8]])g.add(at(hole(r,r*.8,BLK,.3),[Tx(x),230.5,0],Y,X,g));V.add(g);k.part('holes38',g,{n:[0,.5,1],zoom:10});
  for(const x of [229,703])for(const y of [401,450])V.add(at(hexb(3.8),[Tx(x),229,Tz(y)],Y,X,V));V.add(at(dot(1.7),[Tx(425),230.5,0],Y,X,V));
  V.add(at(stud(),[Lx(290),230.2,0],Y,X,V));
  k.extra('nohandle',V,true)} }

 /* ================= recording module ================= */
 H0=REC;
 const s=5.99,x0=173.9,lx=p=>x0+(p-58)/s,ly=p=>(906-p)/s,rx=p=>x0+(1097-p)/s,ry=p=>(908-p)/s,bz=p=>(490-p)/6,by=p=>(920-p)/6,vx=p=>x0+(p-63)/s,vz=p=>(p-643.5)/s,ux=p=>x0+(p-71)/s,uz=p=>(456-p)/s;
 {const con=[[-41.6,0],[-44.4,.6],[-48.6,4],[-57.3,26.7],[-57.3,117],[-47.7,139.5],[-44.4,143]],A=[[48,143],[51,142],[60,118],[60.4,114],[60.4,57],[57,56],[57,26],[54.4,11.6],[52,11],[49,0]],
  row=(x,o,i=0)=>[...o,...con].map(([z,y])=>[x,Math.max(i,Math.min(143-i,y)),z-Math.sign(z)*i]);const B=[[48,143],[52,142],[59.6,118],[60.4,112],[60.4,57],[60.4,40],[60.4,27],[56,13],[52,5],[49,0]];
  const st=[row(x0+.2,A,.6),row(x0+1,A),row(180,A),row(315.6,A),row(316.2,B),row(329.6,B),row(332.4,B,2.4)];REC.add(skin(st,BODY,{ring:true,lim:.93}));REC.add(poly([st[0],st.at(-1)],BODY))}
 /* doors of the card slots, closed */
 const door=(xa,xb,id,lat,mk)=>{const D=new T.Group;REC.add(D);const o=[[56.6,55.4],[62.4,55.4],[63.4,54.4],[63.4,26.6],[59.4,8],[58.4,7],[52,7]];D.add(pull(o,[[xa,(z,y)=>[z-.6,y]],[xa+.7],[xb-.7],[xb,(z,y)=>[z-.6,y]]],(z,y,d)=>[d,y,z],PLATE,.86));const P=(o,x,y,z=63.4)=>at(o,[lx(x),ly(y),z],Z,Y,D);
  const l=P(G([plate([[-11.4,6.4],[11.4,6.4],[8.4,0,1],[-8.4,0,1]],.3,DEEP,0)],[rb(16.4,9.6,1.6,1,PLATE,.5),0,-1.4,.2],[rb(16,2,1,.6,BTN,.4),0,2.6,1.6],[rb(.6,2.4,.6,.2,BTN,.1),-5,-4.6,1.6],[rb(.6,2.4,.6,.2,BTN,.1),0,-4.6,1.6],[rb(.6,2.4,.6,.2,BTN,.1),5,-4.6,1.6]),lat,612);k.part(id,l,{n:Z,zoom:7});mk(P,D);k.extra('open',D,true);return D};
 const win=(w,h)=>G([k.frame(w+1.4,h+1.4,.4,.6,.8,PLATE)],[rb(w,h,.25,.5,mt('#33373c',{roughness:.15,metalness:.2}),.05)]);
 door(lx(78),lx(663),'mainopen',371,(P,D)=>{P(plate([[-11.4,16,1],[11.4,16,1],[11.4,-.6,1],[7,-13,1],[-11.4,-13,1]],.7,PLATE,.2),178,744);P(win(9,5),178,680,64.1);P(win(9,5),178,780,64.1);for(const x of [219,514])at(rb(14,5,3,1,PLATE,.5),[lx(x),5,55.6],[0,-.3,1],Y,D)});
 door(lx(667),lx(910),'subopen',806,(P,D)=>{for(const y of [680,780])P(G([rb(9.6,8.2,.8,1.4,PLATE,.3)],[rb(4.8,5,.2,.6,'#33373c',.05),0,0,.8]),708,y);at(rb(14,5,3,1,PLATE,.5),[lx(768),5,55.6],[0,-.3,1],Y,D)});
 /* card compartments and the open doors */
 {const O=new T.Group;REC.add(O);const ox=p=>x0+(p-87)/5.815,oy=p=>(387-p)/5.815,b=(w,h,d,m,x,y,z)=>add(O,k.box(w,h,d,m),x,y,z),P=(o,x,y,z)=>at(o,[ox(x),oy(y),z],Z,Y,O);
  /* the body is closed at z = 57, so the compartments are drawn as frames in front of it */
  for(const [a,c] of [[122,663],[685,897]]){const w=(c-a)/5.815,x=ox((a+c)/2);b(w,44,.5,DARK,x,32,57.2);b(w,1.4,5.6,PLATE,x,54,60);b(w,1.4,5.6,PLATE,x,10.4,59);for(const e of [ox(a),ox(c)])b(1.4,44,5.6,PLATE,e,32,60)}
  const slot=(w,h,n)=>{const g=G([k.frame(w,h,1,.8,3,PLATE)],[rb(w-1.6,h-1.4,.3,.3,DEEP,.02),0,0,.4]);for(let i=0;i<n;i++)add(g,rect(.5,.5,.3,GOLD),-w/2+3+i*(w-6)/(n-1),h*.16,.7);return g};
  const two=(id,xs,ys,z,mk)=>{const g=new T.Group;O.add(g);ys.forEach((y,i)=>g.add(at(mk(i),[ox(xs),oy(y),z],Z,Y,g)));k.part(id,g,{n:Z,zoom:7})};
  two('mainslot',400,[168,262],57.4,()=>slot(47,6.4,40));two('ledmain',212,[166,262],57.5,()=>G([rb(4,4.6,1.4,.8,PLATE,.3)],[k.cyl(1.3,.5,LAMP),0,0,1.4]));
  two('lockmain',150,[166,262],57.5,()=>G([rb(7,8,1,.8,DARK,.1)],[rb(3,6,3,.6,SIL,.4),-1.2,0,.6],[rb(2,2,2.4,.4,SIL,.3),2,0,.6]));at(G([tx('LOCK',1.8)],[plate([[1.3,0],[-.9,1.1],[-.9,-1.1]],.05,WHT,0),4.6]),[ox(160),oy(214),58],Z,Y,O);
  for(const y of [166,262])P(G([rb(14.6,6.6,1.6,1,PLATE,.3)],[rb(12,4.6,2,.6,BTN,.3),0,0,.6]),596,y,57.4);
  two('sdslot',812,[128],57.4,()=>slot(24,4.6,9));two('subslot',812,[188,283],57.4,()=>slot(24.6,4.4,2));two('ledsub',714,[166,262],57.5,()=>G([rb(3.4,4.6,1.4,.8,PLATE,.3)],[k.cyl(1.2,.5,LAMP),0,0,1.4]));
  /* doors hanging down, hinge at the lower edge */
  for(const [a,c,m] of [[110,668,0],[680,912,1]]){const D=new T.Group,w=(c-a)/5.815;O.add(D);D.position.set(ox((a+c)/2),7,57);D.rotation.x=.42;D.add(k.put(new T.Group,rb(w,45,4,2,PLATE,.6),0,-24,-1));D.add(k.put(new T.Group,rb(w-4,40,.4,1.4,DARK,.1),0,-24,3.1));const q=m?0:-3;D.add(k.put(new T.Group,plate([[-11,14,1],[11,14,1],[9,6,1],[9,-8,1],[12,-14,1],[-12,-14,1],[-9,-8,1],[-9,6,1]],1.2,SIL,.2),q,-24,3.4));for(const e of [-1,1])for(const y of [10,-11])D.add(k.put(new T.Group,screw(1.2,STEEL,.3),q+e*7.6,-24+y,4.6));if(!m){D.add(k.put(new T.Group,rb(8,5,4,1,BTN,.6),23,-14,3.4));D.add(k.put(new T.Group,rb(9,6,4,1,BTN,.6),26,-32,3.4));for(const y of [-20,-32])D.add(k.put(new T.Group,rb(9,4.6,.4,.6,'#33373c',.05),-33,y,3.4))}for(const e of m?[0]:[-.28,.28])D.add(k.put(new T.Group,rb(14,5,5,2,PLATE,.5),e*w,-1,.6))}
  k.extra('open',O)}
 /* rear strip on this side: power switch, cable clamp */
 {const g=G([plate([[-6,8,2],[5,8,2],[6,0,3],[6,-10,6],[0,-16,8],[-6,-15,2]],1.2,PLATE,.4)],[k.ring(5,3.4,2,STEEL),0,1,1],[k.cyl(3.4,2.4,STEEL,{seg:6}),0,1,1]);const l=k.cyl(1.3,5,SIL,{top:1.8});add(g,l,0,1,2);l.rotation.x=.3;part('power',at(g,[lx(950),ly(251),60.2],Z),{zoom:6});at(tx('ON',2),[lx(950),ly(190),60.6],Z);at(tx('OFF',2),[lx(950),ly(352),60.6],Z);
  const c=G([rb(13.4,15.4,1.4,1,PLATE,.4)],[screw(1.8,BLK,.4),3.4,0,1.4]);for(const y of [-5,0,5]){const a=[];for(let i=0;i<=16;i++){const u=2.6+i/16*4.2;a.push([-3+Math.cos(u)*3.2,y,4.2+Math.sin(u)*3.2])}add(c,tube(a,1.1,PLATE,.5,24))}part('cableclamp',at(c,[lx(970),ly(515),60.3],Z),{zoom:6});at(cross(3.4),[lx(954),ly(838),56.6],[0,-.3,.95])}

 /* ---------- connector side ---------- */
 const R2=(o,px,py,z)=>at(o,[rx(px),ry(py),-z],Rn);
 for(const [x,y] of [[190,117],[1045,92],[184,838],[1039,845]])at(cross(3.4),[rx(x),ry(y),y<500?-53.6:-53.4],[0,y<500?.4:-.36,-.92]);
 part('usbhost',R2(G([rb(38.6,66,1,1.6,PLATE,.4)],[rb(10,62.6,.3,1.4,'#1a1c1f',.1),4.6,0,1],[rb(5,1,.8,.3,BLK,.2),-15,32.4,.6],[rb(5,1,.8,.3,BLK,.2),-15,-32.4,.6]),256,457,57.2),{zoom:9});at(rb(4.4,14,3,1,BLK,.4),[332.4,ry(457),-53.4],X);
 /* air outlet with the LAN and USB covers below it */
 {const o=[[177.4,116.6],[238,116.6],[242.6,90],[244.4,60],[243,57.4],[177.4,57.4]],f=i=>(a,b)=>[a<180?a+i*.4:a-i*.4,b>110?b-i*.8:b];REC.add(pull(o,[[-56],[-76,f(1)],[-82.6,f(3)],[-83.6,f(5)]],(a,b,d)=>[a,b,d],BODY,.86));REC.add(pull([[177.6,58],[239,58],[239,41.4],[177.6,41.4]],[[-56],[-73.4],[-74.6,(a,b)=>[a<200?a+1:a-1,b<50?b+1:b]]],(a,b,d)=>[a,b,d],BODY,.86));
  const g=G([k.frame(57.4,57.4,1.4,1.4,1.6,PLATE)],[rb(47.6,46.4,.2,1,DEEP,.05)]);for(let i=0;i<6;i++){const y=(380-263-i*46.5)/s;add(g,rb(46.6,1,1.6,.3,PLATE,.3),0,y+3);const b=k.box(46.4,3.4,.6,PLATE);add(g,b,0,y-.4,1);b.rotation.x=.55;add(g,rb(46.6,1,1.6,.3,PLATE,.3),0,y-2.9)}for(const x of [-8,8])add(g,rb(1.6,45,2,.6,PLATE,.4),x,0);add(g,k.ring(9,2,.2,'#15171a'),0,0,.3);for(const y of [25.4,-25.4])add(g,rb(52,1.8,1.4,.4,PLATE,.3),0,y);part('fanout2',R2(g,901,384,83.2),{zoom:9});
  /* connectors that face down, cover folded up */
  part('lan',at(t.rj(16,14,false),[rx(837),41.3,-65.6],Dn,Z),{zoom:7,n:[0,-.8,-.6]});part('usbdev',at(G([k.frame(12.4,11.4,1.2,.8,1,SIL)],[rb(10.6,9.6,.3,.6,DEEP,.05)],[rb(6,4,1,.4,'#2b2e31',.1)],...[-1,1].map(i=>[rect(1,.6,1.1,GOLD),i*1.6,2.2,0])),[rx(958),41.3,-65.6],Dn,Z),{zoom:7,n:[0,-.8,-.6]});
  R2(G([rb(42,6.6,1.6,.8,PLATE,.4)],[rb(9,1.6,.6,.5,DEEP,.1),0,2.4,1.4]),900,664,74.6);at(tx('LAN',1.8),[rx(837),47,-74.9],Rn);at(tx('USB\nDEVICE',1.7),[rx(958),47.4,-74.9],Rn);
  for(const x of [807,994])R2(G([k.ring(2,1.2,2,PLATE)],[dot(1.2,.4)]),x,700,56.8);REC.add(pull([[185,41.4],[227.6,41.4],[227.6,11],[185,11]],[[-56],[-58]],(a,b,d)=>[a,b,d],PLATE));
  const h=at(G([rb(8,8,7,3,PLATE,.5)],[hole(3.2,2.2,INS,7.2)]),[rx(984),118,-60.4],Y,X);k.part('cphole',h,{n:Y,zoom:8});REC.add(pull([[189,130],[196.6,130],[196.6,112],[189,112]],[[-52],[-64.6]],(a,b,d)=>[a,b,d],PLATE))}
 /* connector housing: the ribbed underside and the two slanted columns */
 {const A=[225,-48],B=[244.4,-83.5],C=[247.7,-88.7],D=[279,-103],E1=[272.7,-97],E2=[278.6,-84],F1=[286,-81.5],F2=[294.6,-48],o=[A,B,C,[271,-99.6],E1,E2,F1,F2];
  REC.add(pull(o,[[3.6,(a,z)=>[a,z>-60?z:z+2]],[6.6],[136.4],[138.6,(a,z)=>[a,z>-60?z:z+2]]],(a,z,d)=>[a,z>-50?d:d+(d<70?1:-1)*Math.min(3,(-z-48)*.06),z],BODY,.86));
  /* guard plate, with four openings and two notches */
  const n=[-.42,0,-.907],c=[263.6,70,-96.6],W=[10,-20.8],q=y=>(478-y)/s,op=(a,b)=>rc([[-8.6,q(a),2.4],[-13.6,q(a),2.4],[-13.6,q(b),2.4],[-8.6,q(b),2.4]]),g=holed([[W[0],q(118),1.4],[W[1],q(118),1.4],[W[1],q(425),3],[W[1]+4,q(455),2],[W[1]+4,q(482),2],[W[1]+1.4,q(500),2],[W[1]+1.4,q(640),2],[W[1]+4,q(655),2],[W[1]+4,q(690),2],[W[1],q(705),3],[W[1],q(838),1.4],[W[0],q(838),1.4]],[op(155,273),op(310,420),op(527,620),op(726,802)],2.6,PLATE);
  at(g,c,n);const L=(z,x,y)=>at(z,[c[0]-.907*x-.42*2.7,c[1]+q(y),c[2]+.42*x-.907*2.7],n);
  for(const [x,y] of [[4.6,189],[5.4,480],[4.6,767]])L(screw(2.6,BLK,.5),x,y);[['SDI OUT 1',140],['SDI OUT 2',240],['SDI OUT 3',334],['SDI OUT 4',432],['TC IN/\nOUT',525],['GENLOCK\nIN',618],['MON OUT 1',716],['MON OUT 2',818]].forEach(([s,y])=>L(tx(s,1.7),-2+(y==525||y==618?.6:0),y));
  const Nb=[.91,0,-.41],Nx=[.968,0,-.25];
  [['sdi1',140],['sdi2',237],['sdi3',334],['sdi4',430],['tc',525],['genlock',621],['mon1',719],['mon2',815]].forEach(([id,y])=>part(id,at(bnc(true,13),[275.8,ry(y),-90.4],Nb),{zoom:6}));for(const y of [200,392,588,780])at(screw(1.4,BLK,.5),[277.6,by(y),-87],Nb);
  const P=(o,z,y,d=.05)=>{const w=(-48-z)/33.5;return at(o,[294.6-8.6*w+Nx[0]*d,y,z+Nx[2]*d],Nx)};
  const xlr=()=>{const g=G([k.ring(10.6,8.9,1.8,SIL)],[k.ring(8.9,7.8,1.4,BLK)],[k.cyl(7.8,.7,BLK)]);for(const [x,y] of [[-3.8,1.6],[3.8,1.6],[0,-3.6]]){add(g,k.ring(1.6,1,.4,SIL),x,y,.7);add(g,dot(1,.12),x,y,.7)}add(g,rb(9.6,7,3,1,SIL,.6),0,13.4,.2);add(g,tx('PUSH',1.6,{color:'#3a3f41'}),0,13.6,3.25);add(g,rb(5.6,4,2,.6,SIL,.4),0,9.4,.4);for(const [x,y] of [[-7.6,10.4],[7.4,-10.6]])add(g,screw(1.4,BLK,.5),x,y,.1);return g};
  part('in1',P(xlr(),-69.2,by(282)),{zoom:7});part('in2',P(xlr(),-69.2,by(548)),{zoom:7});
  const sw=()=>G([k.frame(7.4,5.4,.8,.6,.8,PLATE)],[rb(6.6,4.6,.2,.4,DEEP,.05)],[rb(2.4,4,1.8,.3,mt('#e2622a',{roughness:.5}),.2),-1.6],[rb(2.6,4,2.4,.3,WHT,.2),1.4]),lm=new T.Group;REC.add(lm);H0=lm;for(const y of [145,409])P(sw(),-68.8,by(y));H0=REC;k.part('linemic',lm,{n:Nx,zoom:7});
  for(const [i,y] of [[1,145],[2,409]]){P(tx('LINE',1.6),-64.4,by(y-24),.15);P(tx('MIC',1.6),-72.6,by(y-24),.15);P(tx('AUDIO\nIN '+i,1.7),-77.4,by(y+34),.15)}
  part('phones',P(G([k.ring(5.4,3.6,1.6,NI)],[jack(3.6),0,0,.2]),-73.5,by(671)),{zoom:6});P(tx('PHONES',1.7),-66,by(640),.15);
  part('dcoutrs',P(G([k.cyl(6,.8,NI)],[k.ring(5.5,4.1,5.6,NI)],[dot(4.1,2,BLK)],...[0,1,2,3].map(i=>[k.cyl(.5,1,GOLD),Math.cos(PI/4+i*PI/2)*1.9,Math.sin(PI/4+i*PI/2)*1.9,2])),-61.7,by(703)),{zoom:6});P(tx('DC OUT/RS\n12V 1A',1.25),-73.4,by(724),.15);P(tx('DC IN',1.4),-80,by(738),.15);
  {const g=G([plate([[-11.8,11,1],[11.8,11,1],[11.8,-11,1],[-11.8,-11,1]],.7,SIL,.2)],[k.ring(8.8,7.8,1.6,STEEL)],[k.cyl(7.8,.8,BLK)]);for(const [x,y] of [[-2.8,3.6],[3.2,2.4],[2.2,-3.6],[-3.4,-1.8]])add(g,k.cyl(1.1,5,SIL,{top:.8}),x,y,.8);for(const [x,y] of [[-8.6,8.2],[8.8,-8]])add(g,screw(1.6,STEEL,.4),x,y,.7);part('dcin',P(g,-69.5,by(811)),{zoom:7})}}
 /* loudspeaker on the rear */
 {const g=new T.Group;REC.add(g);H0=g;for(const [x,y] of [[180,494],[205,494],[229,494],[193,512],[217,512],[169,512],[205,530],[180,530],[229,530],[193,548],[217,548],[169,548],[180,566],[205,566],[229,566]])at(G([k.ring(1.7,1.3,.2,PLATE)],[dot(1.3)]),[332.45,by(y),bz(x)],X);H0=REC;k.part('speaker',g,{n:[1,0,.5],zoom:7})}

 /* ---------- top and underside ---------- */
 const H2=(o,px,py,y=143)=>at(o,[vx(px),y,vz(py)],Y,Fn);
 {for(const [x,y,r] of [[346,445,3.3],[647,445,3.3],[885,441,3],[885,845,3],[196,550,1.7],[196,662,1.7],[196,773,1.7],[759,550,1.7],[759,662,1.9],[759,773,1.7],[121,619,2.6],[121,705,2.6],[936,845,1.7]])H2(hole(r,r*.8,BLK,.3),x,y);
  H2(G([k.frame(53,34,.3,.6,1,PLATE)],[rb(52.4,33.4,.1,.8,'#1a1c1f',0)]),497,629);const e=H2(G([rb(58.4,25.4,.8,.6,PLATE,.3)],[cross(3),-24,-3,.8],[cross(3),24.2,-3,.8]),919,643);k.part('extterm',e,{n:Y,zoom:8});H2(cross(3.6),936,441);
  part('release',at(G([plate([[-10,6],[10,6],[14.6,-5],[-14.6,-5]],.6,PLATE,.2)],[rb(20,5,.3,.8,DEEP,.05),0,2.6,.6],[rb(19,2.2,1.4,.6,BTN,.4),0,1.4,.6],[tx('RELEASE',1.7),0,-2.4,.65]),[vx(497),143,vz(874)],Y,[0,0,-1]),{zoom:7});
  const D=(o,px,py,y=0)=>at(o,[ux(px),y,uz(py)],Dn,Fn),g=new T.Group;for(const [x,r] of [[311,4.8],[461,4.8],[611,4.8],[384,3.3],[534,3.3],[686,3.3]])g.add(D(hole(r,r*.8,INS,.4),x,457,-.1));REC.add(g);k.part('tripod',g,{n:Dn,zoom:10});
  for(const [x,y] of [[157,268],[157,680],[832,268],[832,680]])D(rb(7.8,18,1,3.8,RUB,.3),x,y);for(let i=0;i<5;i++)for(const y of [342,562,616])D(G([k.frame(6,11,.4,.4,2.8,PLATE)],[rb(5.4,10.4,.1,2.6,DEEP,0)]),479+i*90.6,y);D(rb(13,13.6,.8,.8,PLATE,.3),920,457);
  for(let i=0;i<7;i++)for(const y of [785,821])at(dot(2,.2),[ux(489+i*39),6.2,uz(y)],Dn)}

 /* ---------- front, seen without the camera module ---------- */
 {const W=(o,px,py,x=173.9)=>at(o,[x,(900-py)/s,(px-686)/s],Fn);
  W(G([rb(78,126,.5,2,PLATE,.2)]),686,503,174.2);part('lockangle',W(G([plate([[-16,5,1],[16,5,1],[15,-4.8,1],[-15,-4.8,1]],3.4,STEEL,.5)],[rb(29,6,.4,.6,PLATE,.1),0,0,3.4]),705,95),{zoom:7});
  W(G([plate([[-24.4,24,1.6],[24.2,24,1.6],[12.6,-23.6,1.6],[-12.4,-23.6,1.6]],.4,DEEP,0)],[plate([[-21,23,1],[-17,23,1],[-4.6,-22.6,1],[-9,-22.6,1]],1,STEEL,.2),0,0,.3],[plate([[17,23,1],[21,23,1],[8.8,-22.6,1],[4.6,-22.6,1]],1,STEEL,.2),0,0,.3],[rb(10.4,12,1,1,BTN,.3),0,10,.3]),705,512);
  part('recterm',W(G([k.frame(48,17,1.4,2.4,3.4,PLATE)],[k.frame(41,6.4,.8,1.2,.8,SIL),0,0,1.2],[rb(39,4.6,.6,1.6,DARK,.2),0,0,1],[rb(36,.6,1,.2,GOLD,.1),0,.9,1.2],[rb(36,.6,1,.2,GOLD,.1),0,-.9,1.2]),705,771),{zoom:7});
  for(const x of [495,878])W(G([k.ring(5.8,3.4,.6,PLATE)],[k.ring(3.4,1.9,1,STEEL)],[dot(1.9,.4)]),x,678);for(const [x,y] of [[505,107],[890,107],[487,853],[884,853]])W(cross(3.3),x,y);W(rb(12.4,8,3,1.4,STEEL,.4),848,554)}

 /* ---------- battery holder, as on the VariCam LT, 100 mm further back ---------- */
 {const M=new T.Group;M.position.x=99.6;REC.add(M);H0=M;const S=3.862,By=p=>(932-p)/S,Bz=p=>(469-p)/S,Rx=p=>(1111-p)/S,Ry=p=>(970-p)/S,W=(o,px,py,x)=>at(o,[x,By(py),Bz(px)],X);
 {const b=new T.Group;M.add(b);const q=(o,px,py,d=0)=>b.add(at(o,[247+d,By(py),Bz(px)],X,Y,b));b.add(at(rb(76.6,119.6,7.4,4,PLATE,.5),[233.6,By(656.5),0],X,Y,b));b.add(at(plate([[-38.3,59.8,4],[38.3,59.8,4],[38.3,-59.8,4],[-38.3,-59.8,4],[-38.3,-24.8,2],[-19.2,-24.8,1],[-19.2,20.4,1],[-38.3,20.4,2]],6.4,PLATE,.6),[240.6,By(656.5),0],X,Y,b));
  for(let i=0;i<26;i++){const y=436+i*18.4;if(i>3&&i<8)continue;const w=k.box(46.6,1.5,1.4,PLATE);const h=at(w,[247.4,By(y+6),Bz(525)],X,Y,b);w.rotation.z=.165;if(y+6>870||y<440)w.scale.x=.55,w.position.x=y<440?9:-9}
  q(rect(.5,118,.8,DEEP),437,656);for(const [x,y] of [[595,447],[595,865]])q(G([k.cyl(3.9,1.4,PLATE)],[screw(3.2,BLK,.5),0,0,1.2]),x,y);for(const [x,y] of [[344,556],[344,776]])q(screw(2.9,BLK,.8),x,y,.3);
  q(plate([[-7,0],[-5,5,2],[0,7,3],[5.4,4.4,1],[6.6,3.4],[14.6,3.4,2],[14.6,-3.4,2],[6.6,-3.4],[5.4,-4.4,1],[0,-7,3],[-5,-5,2]],.3,DEEP,0),527,664,1);q(k.ring(7.8,6.9,1.2,PLATE),527,664,.4);
  for(const y of [497,842])q(plate([[-7,2.6,2],[1,3.4,1],[4,6.4,2],[8.4,3,3],[8.4,-3,3],[4,-6.4,2],[1,-3.4,1],[-7,-2.6,2]],.3,DEEP,0),358,y,.3);
  M.add(b);k.part('batt',b,{n:X,zoom:11})}
 {const g=G([rb(18.6,44.6,.4,1,DARK,.1)],[rb(3,34,5.4,.8,BLK,.5),8.4,0,.2]);for(const y of [14,-14.6]){add(g,rb(13,1.6,2.6,.4,GOLD,.3),0,y,1.6)}part('battcont',W(g,360,665,241),{zoom:7})}
 part('battrel',W(G([plate([[8.6,-13,3],[-1,-8,3],[-1,13,1],[2.4,13,1],[4,2,3]].map(([x,y,r])=>[-x,y,r]),4,PLATE,1),0,0,0]),318,474,240),{zoom:7});
 {const g=G([k.frame(16,10,1,1,1,PLATE)],[rb(14,8,.3,.6,DARK,.05)]);for(const s of [-1,1]){add(g,k.cyl(1.9,.7,GOLD),0,s*3.4-0,.2);add(g,dot(1.1,.1),0,s*3.4,.9)}g.scale.x=.62;g.scale.y=1.6;const h=at(g,[Rx(185),Ry(596),-38.4],Rn);part('light',h,{zoom:6})}
 part('lightsw',at(G([k.cyl(4.4,2,PLATE,{top:3.4})],[k.cyl(1.4,9.4,SIL,{top:1.1}),0,0,1]),[240.6,By(888),Bz(536)],[0,-1,0],X),{zoom:6,n:[.6,-.7,0]});
 W(rb(17,4,4,.6,PLATE,.4),419,895,233);
 H0=REC}

 /* ---------- control panel: the same unit as on the VariCam LT, here fixed on the operator side ---------- */
 {const V=new T.Group;REC.add(V);V.rotation.y=-PI/2;V.position.set(245.4,-112.7,63.3-265.9);M.updateMatrixWorld(true);H0=V;
  const pr=[[236,255.6],[252.4,255.6],[264.4,234],[265.9,230.6],[266,177],[262,171],[254,168.6],[236,168.6]],row=(z,i)=>pr.map(([x,y])=>[mix(x,250,i),mix(y,214,i*.35),z]),u=[row(-71.2,.06),row(-70,0),row(70,0),row(71.2,.06)];V.add(skin(u,BODY,{ring:true,lim:.9}));V.add(poly([u[0].slice().reverse(),u[3]],BODY));
  const cz=p=>(513-p)/7.2,cy=p=>257.2-p/7.2,nS=[.905,0,0],SL=[.892,.452,0],on=(o,p,r,d=0)=>{const y=cy(r),z=cz(p),up=y>231,x=up?mix(265.4,253,(y-231)/26.2):265.9,n=up?SL:X;return at(o,[x+n[0]*d,y+n[1]*d,z],n,Y,V)};
  const pb=(id,o,p,r,z=6)=>part(id,on(o,p,r),{zoom:z});
  /* display */
  V.add(at(k.frame(91.4,58.4,3,2.6,2.6,PLATE),[265.6,cy(330),cz(475)],X,Y,V));V.add(at(rb(88,55,.6,1.4,GLOSS,.1),[266,cy(330),cz(475)],X,Y,V));V.add(at(rb(91,12,12,2,PLATE,.6),[254,cy(162),cz(475)],X,Y,V));
  const L=k.screen(86.1,52.4,620,window.VC35_LCD);const lh=at(L,[266.75,cy(331.5),cz(475)],X,Y,V);part('lcd',lh,{zoom:9});
  const wb=s=>G([k.ring(6.8,5.9,.8,PLATE)],[k.cyl(5.9,.4,DARK)],[k.ring(5.5,4.4,1.8,LEDW)],[k.cyl(4.5,2,BLK)],[tx(s,2),0,0,2.05]);
  for(const [id,s,p,r] of [['p-home','HOME',95,84],['p-play','PLAY',91,245],['p-tc','TC',91,350],['p-info','INFO',91,456],['p-view','VIEW',95,562]])pb(id,wb(s),p,r);
  {const g=G([k.ring(9.6,8,1.2,PLATE)],[k.ring(8,7.2,3.2,LEDW)],[k.cyl(7.2,3.6,RED)],[tx('REC',3),0,0,3.65]);for(const s of [0,PI]){const a=[];for(let i=0;i<=14;i++){const v=s-.8+i/14*1.6;a.push([Math.cos(v)*11,Math.sin(v)*11,2])}add(g,tube(a,1.6,PLATE,.5,24))}pb('p-rec',g,904,90)}
  for(const [id,s,p] of [['p-menu','MENU',846],['p-exit','EXIT',946]]){pb(id,G([k.ring(4.7,3.4,1,BLK)],[dot(3.4,.2)],[k.cyl(3,2,BTN,{top:2.7})]),p,246,5);on(tx(s,2.1),p,200,.15)}
  {const g=G([k.ring(12.4,11.6,.8,PLATE)],[k.cyl(11.6,2,BLK)],[lz([[10.6,0],[10.2,8],[9.2,9.6],[7.4,9.8],[7,9],[0,9]],BTN)]);for(let i=0;i<16;i++){const a=i/16*PI*2,b=rb(2.2,2.4,7.4,.6,BTN,.5);add(g,b,Math.cos(a)*10,Math.sin(a)*10,.6);b.rotation.z=a}pb('p-jog',g,894,407,7);const a=[];for(let i=0;i<=18;i++){const v=-.86+i/18*1.72;a.push([Math.cos(v)*15.6,Math.sin(v)*15.6,2.4])}on(tube(a,1.5,PLATE,.5,34),894,407)}
  pb('p-lock',G([k.frame(13.6,9,.8,1.2,4.4,BLK)],[rb(11.4,7,.2,3.4,DARK,.05)],[rb(7.4,5,2,2.4,BTN,.5),.8,0,.1],[rb(.9,3,.2,.4,DEEP,.05),.8,0,2.1]),896,568,5);on(tx('LOCK',2.1),896,521,.15);
  for(const [p,o] of [[837,1],[956,0]]){const a=[];for(let i=0;i<=(o?8:10);i++){const w=i/10*PI;a.push([Math.cos(w)*.75,Math.sin(w)*.85,0])}on(G([rb(2.2,1.7,.08,.2,'#e9eceb',0)],[tube(a,.2,mt('#e9eceb'),.5,16),o?.9:0,.8,.04]),p,526,.12)}
  /* six operation buttons around the display */
  for(const [id,r] of [['p-top',76],['p-bot',579]]){const g=new T.Group;V.add(g);for(const p of [291,475,657]){g.add(on(G([plate(id=='p-top'?[[-7.2,-6.4],[-7.2,5.4,2],[7.2,5.4,2],[7.2,-6.4]]:[[-6.2,5.4],[6.2,5.4],[6.2,-4.4,1],[-6.2,-4.4,1]],1.4,PLATE,.4)],[rb(9.2,6.4,1.4,.8,LEDW,.4),0,0,1.2]),p,r))}k.part(id,g,{n:id=='p-top'?[0,.45,.9]:Z,zoom:8})}
  for(const p of [381,565])on(rb(12.8,7,.8,1,PLATE,.3),p,566);
 H0=REC}
 k.extra('norec',REC,true);k.extra('nocam',CAM,true);
 return M};
