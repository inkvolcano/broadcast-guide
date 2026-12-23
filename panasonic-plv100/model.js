/* Panasonic AK-PLV100, 3D model.
   Built in millimetres inside one group that is scaled by 1/30. Measured on the maker's full-size drawing (AK-PLV100GSJ_cad.pdf).
   The chassis is the same as that of the AK-UCX100, which the two drawings confirm, so x counts from the same point as in that model:
   x = distance from the lens flange minus 17.6 mm, y up from the underside, z from the optical axis: + is the left side of the camera, - the right side. */
window.PLV_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,G,tx,mix,lerp,screw,bnc,rj,lz}=t,PI=Math.PI,A=Math.atan2;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-165/30,-130/30,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),SW=mt('#9da2a4',{metalness:.7,roughness:.35}),LAMP=mt('#3b4145',{roughness:.25}),BTN=mt('#303337',{roughness:.6}),GRIP=rough('#141518','grip',{roughness:.95,metalness:0});
 /* faces: local x to the right and y up as you look at that side */
 const face=(x,y,z,ry,rx=0)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.order='YXZ';g.rotation.set(rx,ry,0);M.add(g);return g};
 const L=face(0,0,0,0),F=face(0,0,0,-PI/2),B=face(314.6,0,0,PI/2),TOP=(()=>{const g=new T.Group;g.rotation.x=-PI/2;M.add(g);return g})(),BOT=(()=>{const g=new T.Group;g.rotation.x=PI/2;M.add(g);return g})(),R=face(0,0,0,PI);

 /* BNC that ends level with its panel, as on the drawing */
 const flat=()=>G([k.ring(8.1,6.9,2,SIL)],[k.cyl(6.9,.2,DEEP)],[k.ring(4.8,3.9,1.9,NI)],[k.ring(3.3,2.5,1.7,NI)],[k.cyl(2.5,1.4,WH)],[k.cyl(.7,1.7,GOLD)],[rect(1.4,2.2,1.6,NI),0,5],[rect(1.4,2.2,1.6,NI),0,-5]);
 /* put something at p, looking along n, with its own up as close to u as possible */
 const at=(o,p,n,u=[0,1,0],roll=0)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),X=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,X);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,U,N));if(roll)o.rotation.z=roll;h.add(o);M.add(h);return h};
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* the camera flies to the front of a part, which is its own z direction */
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 const cap=(r=3.6)=>G([k.ring(r+.9,r,.3,BODY)],[k.cyl(r,.15,DARK)],[screw(r-.3,SIL,.9),0,0,.15]);

 /* ================= body: core and the two side frames ================= */
 const roof=[[4.5,172],[12,176],[60,180.6],[84,182.7],[165,188.6],[209,190.4],[331,191.6]],top=x=>lerp(x,roof);
 const arch=[[54,10],[60,14],[65,23],[75,38],[88,49.5],[102,55],[112,56.3],[172,56.3],[190,53.5],[205,47],[219,34],[233,12.5],[240,6],[247,3]];
 const core=[[33,14],...arch.slice(1).map(([x,y])=>[x,y+1]),[314.5,4],[314.5,88],[318,93],[350.3,111.8],[336,168.6],[315.5,170],[315.5,189.4],[209,189.2],[165,187.4],[84,181.5],[33,177.2]];
 {const c=k.mesh(new T.ExtrudeGeometry(k.shape(core),{depth:86,bevelEnabled:false}),BODY);t.lay(c.geometry);add(M,c,0,0,-43)}
 const rear=[[314.5,3],[314.5,82,6],[320,93.4,5],[351,111,5],[359,122,7],[343,184,8],[331,191.6,6]];
 const frameL=[[4.5,10],...arch,...rear,...[...roof].reverse().slice(1,-1),[8,175,3],[4.5,169,3]],frameR=[[33,14],[54,14],...arch.slice(1),...rear,...[...roof].reverse().slice(1,-1),[8,175,3],[4.5,169,3],[4.5,78],[33,78]];
 add(M,plate(frameL,6.2,BODY,.6),0,0,43);add(M,plate(frameR,6.2,BODY,.6),0,0,-49.2);

 /* front block with the V-shaped notch for the lens terminal */
 /* the dials sit in shallow pockets, so the panel depends on y and z */
 const fx=(y,z=0)=>y<(z>-8.5&&z<17.5?22:37.4)?lerp(y,[[10,3],[14,-.4],[37,-.6]]):lerp(y,[[22,-4.2],[36,-4.6],[50,-3],[64,0],[76,3],[165,3],[171,5.4],[175,11]]);
 {const sec=[[43,10.6],[43,20],[43,28],[43,37.2],[43,37.6],[43,50],[43,64],[43,76],[43,110],[43,150],[43,165],[43,171],[43,175],[-43,175],[-43,171],[-43,165],[-43,120],[-43,77.8],[-34,67.4],[-17,52.6],[-17,51],[-31,35],[-31,28],[-31,20],[-31,10.6]];
  M.add(skin([sec.map(([z,y])=>[fx(y,z),y,z]),sec.map(([z,y])=>[33,y,z])],BODY,{ring:true,lim:.8}));
  const zs=[-43,-31,-24,-17,-9,-8,8,17,18,43],ys=[10.6,14,17,21.6,22.4,28,33,37,37.8,43,50,57,64,70,76,110,150,165,168,171,173,175],zl=y=>lerp(y,[[10,-31],[35,-31],[51,-17],[52.6,-17],[67.4,-34],[77.8,-43],[176,-43]]);
  M.add(skin(ys.map(y=>zs.map((z,i)=>{const a=zl(y);const q=y<78?Math.max(a,z):z;return [fx(y,q),y,q]})),BODY,{lim:.9}));
  M.add(poly([[[11,175,-43],[33,177.2,-43],[33,177.2,43],[11,175,43]]],BODY))}

 /* ================= left cover ================= */
 const ZL=(x,y)=>lerp(y,[[14,52.6],[25,54.8],[50,57.6],[70,59],[98,60.1],[150,59.6],[172,59]]);
 {const O=[[6,20],[6,160],[9,168],[15,171.6],[60,175.4],[100,178.4],[130,180.6],[170,183.2],[225,186],[231,184],[236,179],[256,145],[275.6,111],[276.8,105],[274,99.6],[268,96.6],[230,88.6],[200,82.4],[160,74],[120,66],[106,61.6],[92,56],[80,49],[69,40],[60,30],[55,21],[50,16],[10,16]],
   I=[[10,24],[10.6,150],[13,155],[18,157.6],[60,161.4],[100,164.3],[130,166.3],[165,168.8],[199,171],[205,168.6],[209,165],[220,146],[232,125.6],[233.4,118.5],[230.6,113.6],[225.6,111],[200,105.8],[180,101.8],[155,96.8],[130,91.6],[116,87.6],[104,82.4],[91,74.4],[77,61],[66.6,45],[59,31],[54,20],[13,20]];
  const lift=([x,y],i)=>i>14&&i<26?50.8:49.2;
  M.add(skin([O.map(p=>[...p,49]),O.map((p,i)=>[...p,lift(p,i)+1]),I.map(([x,y])=>[x,y,ZL(x,y)])],BODY,{ring:true,lim:.95}));
  /* the flat part, row by row from the bottom to the top */
  const sideR=I.slice(12).slice(1,-1).reverse().map(([x,y])=>[y,x]).concat(I.slice(8,13).reverse().map(([x,y])=>[y,x])).sort((a,b)=>a[0]-b[0]),topL=[[20,13],[24,10],[150,10.6],[155,13],[157.6,18],[161.4,60],[164.3,100],[166.3,130],[168.8,165],[171,199]];
  const ys=[20,24,31,45,61,74.4,82.4,87.6,91.6,96.8,101.8,105.8,111,113.6,118.5,125.6,146,150,155,157.6,161.4,164.3,165,166.3,168.6,168.8,171];
  M.add(skin(ys.map(y=>{const a=lerp(y,topL),b=lerp(y,sideR);return [0,.25,.5,.75,1].map(u=>{const x=mix(a,b,u);return [x,y,ZL(x,y)]})}),BODY,{lim:.9}))}
 /* the band with the switches stands out and runs up to the right */
 const yT=x=>74.2+(x-12.3)*.2358,ZB=v=>lerp(v,[[-16.8,58.4],[-15,62.4],[-12,64.9],[-7,64.7],[-3,63.2],[0,60]]);
 {const vs=[0,-1.2,-3,-7,-12,-15,-16.8],row=(x,f,k=1)=>vs.map(v=>[x,yT(x)+v*k,mix(ZL(x,90)+.1,ZB(v),f)]);
  const rows=[row(12.3,1),row(20,1),row(45,1),row(70,1),row(80,.75,.85),row(92,.3,.62),row(118,.06,.4)];M.add(skin(rows,BODY,{lim:.9}));M.add(poly([[...rows[0],[12.3,57.4,57],[12.3,74.2,57]]],BODY));
  /* groove that carries the line on to the rear */
  const gr=plate([[84,90.8],[224.6,120.4,1],[225.6,117.2,1],[118,95],[96,90.6]],.5,PLATE,.1);add(M,gr,0,0,59.9)}
 /* rear block with the power switch */
 {const O=[[314.6,88],[290,86.4],[260,83.4],[230,78.6],[208.6,73],[201,68],[199.2,61],[201.6,54],[206,50],[219,35.6],[233,13.6],[247,4],[314.6,4]],I=[[314.6,74.6],[290,72.8],[260,69],[240,65.4],[232,63],[228.6,60],[227.6,56],[228.4,52.6],[229,51],[240,38],[253,14.6],[262,8.8],[314.6,8.8]];
  M.add(skin([O.map(p=>[...p,49]),O.map(p=>[...p,50]),I.map(p=>[...p,57.8])],BODY,{ring:true,lim:.94}));M.add(add(new T.Group,k.ext(k.shape(I),.01,BODY,0),0,0,57.79))}

 /* ================= right covers ================= */
 const zr=(x,y=115)=>-lerp(x,[[18,65],[27,66.2],[102,72.6],[150,75.6],[225,77.9],[250,78.6]])+(y-115)*lerp(x,[[27,.034],[213,.07]]);
 {const V=(x,y)=>-71+(842.2*(x-229.6)+629*(y-161))/1764;                                       /* the slanted face with the air outlet */
  const Q=[],f=(x,y)=>[x,y,zr(x,y)],v=(x,y)=>[x,y,V(x,y)];
  const I=[f(33,158),f(70,160.8),f(109,163.4),f(160,166.8),f(209,169.4),v(218,166),v(227,160),v(236,142),v(246,122.6),[246.4,117.6,-77.6],[241,113.2,-77.6],f(195,104),f(150,95.4),f(124,90.2),f(90,81.6),f(33.6,67),f(27.6,76),f(27,115),f(26.6,150),f(28.6,155.6)];
  /* flat part as rows */
  const L0=[[67,33.6],[76,27.6],[115,27],[150,26.6],[155.6,28.6],[158,33],[163.4,109],[166.8,160],[169.4,209]],R0=[[67,33.6],[81.6,90],[90.2,124],[95.4,150],[104,195],[113.2,241],[117.6,246.4],[122.6,246],[142,236],[160,227],[166,218],[169.4,209]];
  M.add(skin([67,71,76,81.6,90.2,95.4,104,113.2,117.6,122.6,142,150,155.6,158,160,163.4,166,166.8,169.4].map(y=>{const a=lerp(y,L0),b=lerp(y,R0);return [0,.2,.4,.6,.8,1].map(u=>{const x=mix(a,b,u);return y>116&&x>226?v(x,y).map((q,i)=>i==2?Math.max(q,zr(x,y)-.4):q):f(x,y)})}),BODY,{lim:.92}));
  const p=(x,y,z)=>[x,y,z];
  Q.push([I[18],I[17],I[16],p(18.2,80,-52),p(18.2,165,-52)],[I[0],I[19],I[18],p(18.2,165,-52),p(25.4,173,-51)],[p(18.2,165,-52),p(18.2,80,-52),p(18.2,80,-49),p(18.2,165,-49)]);
  Q.push([I[16],I[15],p(33.2,66,-60),p(18.2,80,-52)]);
  Q.push([I[4],I[3],I[2],I[1],I[0],p(25.4,173,-51),p(60,175.6,-50.6),p(130,180.2,-50),p(245,186.4,-50)],[p(25.4,173,-51),p(18.2,165,-52),p(18.2,165,-49),p(25.4,174,-49)]);
  Q.push([I[6],I[5],I[4],p(245,186.4,-50),p(258,181,-50.3)]);
  Q.push([p(258,181,-50.3),v(296,105),p(300,98,-59),p(302,98,-49),p(262,183,-49),p(245,187,-49)]);
  M.add(poly(Q,BODY,.985));
  /* the slanted face, below the outlet and behind it */
  M.add(poly([[I[6],p(258,181,-50.3),v(296,105),I[9],I[8],I[7]],[I[9],v(296,105),p(295,99,-61),p(289,96.4,-63),I[10]]],BODY,.985));
  /* strip under the flat part, down to the seam */
  const seam=x=>lerp(x,[[33.6,65.4],[90,78.4],[124,84],[130,66.4],[210,82.8],[300,98.2]]);
  M.add(skin([[124,90.2,67],[130,91.4,66.4],[150,95.4,70.4],[195,104,79.7],[241,113.2,88.4],[289,96.4,95.8]].map(([x,y,s],i)=>[[x,y,x>280?-63:zr(x,y)],[x,mix(y,s,.5),x>280?-62.6:zr(x,y)+1.2],[x,s,lerp(x,[[124,-73.4],[241,-73],[289,-62]])]]),BODY,{lim:.93}));
  const rib=[[211,82.8],[284,95.2],[278,97.2],[214,86.4]].map(([x,y])=>[x,y,lerp(x,[[211,-74.6],[241,-74.4],[284,-65]])]);M.add(poly([rib.map(([x,y,z])=>[x,y,z-1])],PLATE));
  /* air outlet: a frame and horizontal slats */
  const n=[842.2,629,-1764],l=Math.hypot(...n),sh=(x,y,d)=>v(x,y).map((q,i)=>q+n[i]/l*d),inn=[[253.4,172.6],[229.6,161],[248,124.6],[284,113.4]],fr=[[253,175.4],[226.8,161.4],[246.6,122.4],[287.6,110.4]];
  M.add(poly([inn.map(([x,y])=>sh(x,y,.12))],DEEP));
  for(let i=0;i<4;i++){const j=(i+1)%4;M.add(poly([[sh(...fr[i],.8),sh(...fr[j],.8),sh(...inn[j],.8),sh(...inn[i],.8)],[sh(...inn[i],.1),sh(...inn[j],.1),sh(...inn[j],.8),sh(...inn[i],.8)],[sh(...fr[i],0),sh(...fr[j],0),sh(...fr[j],.8),sh(...fr[i],.8)]],PLATE,.99))}
  const xa=y=>lerp(y,[[113.4,284],[124.6,248],[161,229.6],[172.6,253.4]]),xb=y=>lerp(y,[[113.4,284],[172.6,253.4]]);
  for(let y=165;y>118;y-=8)M.add(poly([[sh(xa(y),y,1.2),sh(xb(y),y,1.2),sh(xb(y-3.4),y-3.4,.4),sh(xa(y-3.4),y-3.4,.4)],[sh(xa(y),y,1.2),sh(xb(y),y,1.2),sh(xb(y),y,.1),sh(xa(y),y,.1)]],BODY,.99))}
 /* lower cover, from the front edge to the shoulder arch */
 {const st=x=>lerp(x,[[33.2,66.4],[90,81],[123.9,90.2],[130,66.6],[160,72.6],[210,83],[250,89.4],[302,98]]),bt=x=>lerp(x,[[33,15],[52,15],[57,19],[66,30.6],[80,47.6],[92,55.6],[106,60.6],[122,63.6],[140,64.8],[182,64.8],[196,61.6],[210,54],[225,37],[247,13],[262,6],[302,5.4]]),
   zt=x=>-lerp(x,[[33,73],[50,74.8],[75,77],[92,75.2],[110,73.6],[130,73.4],[210,74.4],[241,73],[302,60]]),zf=x=>lerp(x,[[33,1],[80,.55],[110,.2],[302,0]]);
  const rows=[33.2,48,57,66,75,84,92,100,110,123.9].concat([124.4,130,145,165,182,196,208,222,238,260,280,302]).map(x=>{const s=x>124&&x<130?66.8:st(x),b=bt(x),z=zt(x),h=s-b,e=-59.4;return [[x,s,-49],[x,s,z+1.2],[x,s-Math.min(1.2,h*.2),z],[x,mix(b,s,.66),z+1.2*zf(x)],[x,mix(b,s,.34),mix(z,e,.2+.12*zf(x))],[x,mix(b,s,.1),mix(z,e,.6)],[x,b,e],[x,b,-43]]});
  M.add(skin(rows,BODY,{lim:.93}));for(const r of [rows[0],rows.at(-1)])M.add(poly([r],BODY))}
 /* rear block with the LAN cover */
 {const O=[[302.4,87.6,-59.4],[297,87.4,-61],[260,81,-68],[230,75.6,-73.4],[212,72.4,-74],[204.6,67,-72.4],[203.4,61,-68.4],[207,55.6,-62],[216,47,-59.6],[225,37,-59.4],[238,22,-59.4],[247,13,-59.4],[256,6.8,-59.4],[302.4,5.4,-59.4]],
   I=[[302.4,73],[296.6,72.6],[270,68.2],[253.6,65.6],[237,62.2],[231.6,58],[228.4,53],[228,49.6],[230,44.6],[233,40],[241,31],[247,24],[254,16.6],[302.4,16.4]].map(([x,y])=>[x,y,-79.3-(x-232)*.076]);
  M.add(skin([O.map(([x,y,z])=>[x,y,-49]),O,I],BODY,{ring:true,lim:.94}));M.add(poly([I],BODY));
  const w=new T.Group,c=add(R,w,-278.4,44.4,82.9);w.rotation.y=.076;                                                                                        /* rubber cover */
  add(w,plate([[-24,22.4,.6],[24.4,14.8,6],[24.4,-22.6,6],[-24,-22.6,.6]],1.2,GRIP,.4),0,0,0);
  add(w,k.ext(k.shape([[-21,8.6],[-14,7,3],[-8.6,0,6],[-14,-7,3],[-21,-8.6]]),.2,PLATE,.05),0,0,1.2);add(w,tx('LAN',3.4),-4.6,-.6,1.5);part('lan',w,{zoom:8})}

 /* ================= carrying handle ================= */
 {const o=[[25,206],[25,238,6],[21,248,6],[10.4,250,3],[10.4,255,.6],[35,255],[35,258.4,.6],[140,266,14],[154,265.6,12],[166,252,8],[190,210,4],[197,198,6],[209,190.6,2],[165.6,188.6,2],[166,192.8,1],[169,195,3],[168,200,4],[157,217,6],[154.6,223,4],[158,231,8],[156,241,8],[145,244,3],[77,239,4],[70,236,5],[64,239,3],[57,246,8],[45,245,9],[42,235,6],[59,206]];
  M.add(add(new T.Group,plate(o,28.6,BODY,.7),0,0,-14.3));
  const gr=[[53,246.6],[57,246],[64,239.4,3],[70,236.4,5],[77,239.4,4],[145.6,243.8],[145.6,262.4],[53,256]];M.add(add(new T.Group,plate(gr,29.6,GRIP,.8),0,0,-14.8));
  for(const s of [1,-1])for(const d of [0,1]){const r=k.box(67-d*3,.7,.3,'#050506');r.rotation.z=A(4.6,67);r.position.set(109.5+d,243.8-d*2.2,s*15.7);M.add(r)}
  M.add(add(new T.Group,plate([[23,205.4],[23,203],[18.4,192,4],[18.4,176],[86,181],[84,184,1],[74,185.4,2],[62,204,4],[58,205.4]],62,BODY,.6),0,0,-31));                              /* foot under the viewfinder */
  M.add(add(new T.Group,plate([[60,186],[84.6,183.8,1],[86.6,181.4],[60,180]],73,BODY,.4),0,0,-36.5));for(const s of [1,-1])add(TOP,screw(3.6,SIL,1.4),76,-s*29.4,185.2);
  M.add(add(new T.Group,plate([[165,189],[166.4,193.2,1],[205.6,195,1.4],[210,190]],56.6,BODY,.5),0,0,-28.3));for(const s of [1,-1])add(TOP,G([screw(4,SIL,1.6)]),187.6,s*21,194.3)}
 /* light shoe */
 {const g=G([holed([[10.4,-14.4,1],[34.6,-14.4,1],[34.6,14.4,1],[10.4,14.4,1]],[[[10.41,-9],[31,-9,.6],[31,9,.6],[10.41,9]]],3.6,BODY),0,0,255.1],[k.ring(3.4,1.6,.4,SIL),23,0,255.1],[k.cyl(1.6,.1,DEEP),23,0,255.1]);for(const x of [15.4,30.4])for(const y of [-3.5,3.5])add(g,k.cyl(.9,.12,DEEP),x,y,255.1);part('shoe',add(TOP,g),{zoom:6})}
 const dome=(r,o={})=>G([k.ring(r*1.7,r*1.28,.35,BODY)],[k.cyl(r*1.3,.1,DARK)],[k.cyl(r*1.12,1.5,o.m||BTN,{top:r}),0,0,.1],[k.ring(r*.52,r*.4,.12,DARK),0,0,1.55]);
 const hs=y=>lerp(y,[[35,259],[140,266.2]]);
 part('ptt',add(TOP,dome(4.2),47,0,hs(47)),{zoom:6});part('ret',add(TOP,dome(4.2),67,0,hs(67)),{zoom:6});
 for(const [s,x] of [['PTT',56.6],['RET',76.6]]){const q=G([k.frame(11,4.6,.5,.7,.12,WH)],[tx(s,2.8),0,0,.05]);q.rotation.z=PI/2;add(TOP,q,x,0,hs(x)+.35)}
 for(const [x,y] of [[38.4,10],[38.4,-10],[100,0],[145,0]])add(TOP,G([k.ring(2.4,1.9,.2,BODY)],[k.cyl(1.9,.1,SIL)],[k.cyl(.9,.15,DEEP,{seg:6})]),x,y,hs(x)+.35);
 {const g=G([rb(22.6,16.4,.9,3,PLATE,.3)],[k.ring(3.8,2.9,.5,SIL),0,0,.9],[k.cyl(2.9,.95,DEEP)]);part('acc',add(TOP,g,127.6,0,265.2),{zoom:7})}

 /* back tally on the slope of the handle */
 {const n=[.827,.562,0],c=[173.7,241.4,0],g=new T.Group;
  add(g,plate([[-10.5,-19,3],[10.5,-19,3],[10.5,21,4],[-10.5,21,4]],3,BODY,.8));const q=at(g,c,n);
  part('tally',add(g,G([k.frame(14.2,6.6,.7,.6,.5,BLK)],[rb(13,5.4,.7,.4,mt('#3a1417',{roughness:.3}),.15)]),0,8,3),{zoom:6});
  add(g,rb(19.6,12,.4,1.4,PLATE,.2),0,-7.5,3);const s=G([k.ring(4.2,3.4,.4,BODY)],[k.cyl(3.4,.1,DEEP)],[k.cyl(1.2,2.4,SW,{top:1.6}),-1.2]);part('tallysw',add(g,s,0,-9.6,3.4),{zoom:5});add(g,tx('OFF',2.6),-4.7,-4,3.45);add(g,tx('ON',2.6),4.4,-4,3.45)}

 /* ================= viewfinder support ================= */
 {const g=new T.Group;M.add(g);const sec=[[-38,212.4,0],[-38,204.4,8],[38,204.4,8],[38,220.8,8],[-38,220.8,8]];const X=G([plate([[-30,204.4],[30,204.4],[38.2,204.4,8],[38.2,221,8],[-38.2,221,8],[-38.2,204.4,8]],9.4,BODY,.6)]);X.rotation.y=-PI/2;add(g,X,23.4,0,0);
  for(const s of [1,-1]){const b=G([plate([[-8,0,7],[8,0,7],[8,17.6,1],[-8,17.6,1]],16.6,BODY,.5)]);b.rotation.y=-PI/2;add(g,b,40,204.4,s*30);
   const rod=G([k.cyl(4,30,STEEL)],[k.cyl(5,1.4,STEEL),0,0,30]);rod.rotation.y=PI/2;add(g,rod,40,212.4,s*30);const sc=screw(4,SIL,1.2);sc.rotation.y=-PI/2;add(g,sc,14,212.4,s*30);
   const lv=G([k.cyl(6.6,1,DARK),0,0,-.8],[k.cyl(6.6,6,BTN),0,0,.2],[plate([[-19,-2.6,1.6],[-19,2.6,1.6],[-6,5,2],[2,6.4],[2,-6.4],[-6,-5,2]],6.8,BTN,.6)]);for(let i=0;i<4;i++)add(lv,rect(.7,4.6,.5,BODY),-16+i*2.2,0,7.3);const w=tx('LOCK',2.1);add(lv,w,1,1.6,6.3);lv.rotation.x=-PI/2;add(g,lv,31.6,223,s*30);part('vffb',lv,{zoom:7})}
  const ring=new T.Group,rk=k.cyl(16.8,13.4,BLK);ring.add(rk);for(let i=0;i<30;i++){const a=i/30*2*PI,q=rb(2.2,1.6,12.6,.4,BLK,.2);q.position.set(Math.cos(a)*17.2,Math.sin(a)*17.2,.4);q.rotation.z=a+PI/2;ring.add(q)}add(ring,k.cyl(18,1.6,BLK),0,0,13.2);add(ring,k.cyl(17.4,1.5,BLK),0,0,-1.5);const rg=add(g,ring,11.4,215.8,0);rg.rotation.y=-PI/2;part('vflr',rg,{zoom:7});
  const d=G([k.cyl(16.6,4,BLK),0,0,0],[plate([[-14.8,-13.6],[14.8,-13.6],[14.8,13.6],[-14.8,13.6]],2.6,STEEL,.3),0,0,4],[plate([[-14.8,-13.6],[14.8,-13.6],[14.8,-9.4],[-14.8,-9.4]],2,STEEL,.2),0,0,6.6],[plate([[-14.8,9.2],[14.8,9.2],[14.8,13.6],[-14.8,13.6]],2,STEEL,.2),0,0,6.6]);for(const [x,y,r] of [[0,5,3.6],[0,-5,3.6]])add(d,G([k.cyl(r,.5,SIL)],[k.cyl(r*.5,.55,DEEP,{seg:6})]),x,y,6.6);for(const x of [-9,9])add(d,k.ring(2.3,1.4,.3,SIL),x,-2,6.6);d.rotation.y=-PI/2;add(g,d,-1.4,215.8,0)}

 /* ================= left side ================= */
 {const lo=G([rb(4.8,2.4,.5,1.2,DARK,0)],[rb(4,1.6,.7,.8,LAMP,0)]);part('local',add(L,lo,43,202.6,31.4),{zoom:6});part('flocal',add(L,dome(3.4),43,194.4,31.4),{zoom:6});add(L,tx('FILTER',2.6),31.6,195.6,31.65);add(L,tx('LOCAL',2.6),31.6,192.6,31.65)}
 for(const [x,y] of [[39,168.2],[175.8,177.2]]){const s=cap(3.4);at(s,[x,y,x<100?55.2:54.4],[0,.6,.8])}
 for(const [x,y] of [[319.4,183.6],[337.4,116.6]])add(L,cap(3.3),x,y,49.4);
 /* panel with the ND filter buttons */
 {const g=new T.Group;add(L,g,36.4,132.6,59.6);add(g,k.frame(34.6,39.8,1.2,3.4,.9,BODY));add(g,rb(32.4,37.4,.7,2.4,PLATE,.1));add(g,rect(32,.25,.05,'#8f9698'),0,14.4,.72);add(g,tx('ND FILTER',2.6),.6,16.6,.75);
  const b=new T.Group;add(g,b,0,0,.7);for(const [y,s] of [[4.2,1],[-8.4,-1]]){add(b,dome(4),-8.1,y);const a=k.ext(k.shape([[-2.5,-1.2],[0,1.4],[2.5,-1.2],[2,-1.5],[0,.7],[-2,-1.5]]),.05,WH,0);if(s<0)a.rotation.z=PI;add(b,a,-8.1,y+s*7.2,.02)}part('ndsel',b,{zoom:6});
  const d=new T.Group;add(g,d,0,0,.7);['CLEAR','1/4 ND','1/16 ND','1/64 ND'].forEach((s,i)=>{const y=7-6*i;add(d,G([k.ring(1.3,1.05,.15,BLK)],[k.cyl(1.05,.12,LAMP)]),.9,y);add(g,tx(s,2.4,{align:'left'}),3.2,y,.75)});part('ndled',d,{zoom:6})}
 {const g=G([k.ring(2,1.6,.12,WH)],[rect(.4,6,.12,WH)]);part('focal',add(L,g,34.4,105,60),{zoom:6})}
 /* rounded edge beside the lens, where the other model has its filter dials */
 {const h=k.cyl(12.5,5,BODY);h.rotation.y=PI/2;add(M,h,3,147,45)}
 /* switches */
 const slot=(n,at0,h=11)=>G([k.ring(1,.9,.01,DARK)],[rb(5.6,h+2,.5,2.8,PLATE,.2)],[rb(3.4,h-1,.56,1.7,DEEP,0)],[k.cyl(1.35,3.4,SW,{top:1.7}),0,at0*(h/2-3.6),.4]);
 {const put=(o,x,y,h=0,z=ZB(Math.max(-12,Math.min(-3,y-yT(x)))))=>{const g=add(L,o,x,y,z+h);g.rotation.z=.2316;return g},gl=(s,x,y)=>put(tx(s,2.2,{align:'left'}),x,y,.2),up=(s,x,y)=>put(tx(s,2.5),x,y,.2,60);
  for(const [id,x,y,p] of [['disp',24.4,72,0],['gain',41.3,75,-1],['output',54,77.8,-1],['whitebal',68.7,81.2,-1]])part(id,put(slot(3,p,10.4),x,y),{zoom:6});
  gl('OFF',29.4,75.8);gl('ON',30,73.4);gl('CHK',30.6,70.8);gl('L',45.6,78.8);gl('M',46.2,76.6);gl('H',46.6,74.4);gl('CAM',58.4,82.6);gl('BARS',59,80);gl('TEST',59.4,77.6);gl('B',73,86);gl('A',73.4,83.8);gl('PRST',74,81.2);
  up('DISP/',18.4,80.8);up('MODE CHK',23,78.8);up('GAIN',39,82.9);up('OUTPUT',52.1,86);up('WHITE BAL',67.3,89.6);
  const B2=(o,x,y,h=0)=>at(o,[x,y,ZL(x,y)+h],[0,-.1,.995]);
  part('menu',B2(dome(3.9),29,46.8),{zoom:6});part('user2',B2(dome(3.9),47.5,51.2),{zoom:6});B2(tx('MENU',2.6),29,56,.15);B2(tx('USER 2',2.6),47.5,61.8,.15);B2(cap(3),13.5,41.8)}
 /* memory card: the cover, and the lamp and slot behind it */
 {const n=[0,-.16,.987],P=h=>{const g=new T.Group;at(g,[29.7,27.4,55.1+h],n);return g};
  const w=P(0);add(w,holed([[-20.4,9.4,1.4],[20.4,9.4,1.4],[20.4,-9.4,1.4],[-20.4,-9.4,1.4]],[[[-19.4,8.4,1],[19.4,8.4,1],[19.4,-8.4,1],[-19.4,-8.4,1]]],1.4,BODY));add(w,rect(39,17,.1,DEEP),0,0,.05);
  const c=P(0);add(c,rb(38.6,16.6,2.6,1.4,BLK,.6),0,.2,.2);for(const x of [-9.4,9.6])add(c,rect(4.4,3,.3,DARK),x,6.6,2.7);add(c,rect(37,.3,.1,DARK),0,-3.4,2.8);add(c,plate([[-6.8,-5.2,.6],[6.8,-5.2,.6],[5,-10.4,1],[-5,-10.4,1]],1.4,BLK,.4),0,0,2.2);add(c,tx('SD card',2.6),0,1,2.95);part('sd',c,{zoom:7});k.extra('card',c.parent,true);
  const s=P(0);const sl=G([rb(27,3.2,.7,.6,BLK,.1)],[rect(25,1.4,.2,DEEP),0,0,.7]);part('sd',add(s,sl,2.6,0,.2),{zoom:6});part('busy',add(s,G([k.ring(1.5,1.1,.5,BLK)],[k.cyl(1.1,.45,LAMP)]),-14.6,0,.2),{zoom:6});k.extra('card',s.parent)}
 at(cap(3.3),[90,63.4,53.8],[-.2,-.42,.88]);at(cap(3.3),[214,56.2,54],[-.35,0,.93]);at(cap(3.3),[295.6,10.6,57.7],[0,0,1]);
 /* power switch */
 {const g=G([k.frame(20.2,15.8,1,1.4,.5,BODY)],[rb(19,14.6,.2,.8,PLATE,0)],[rb(1.8,13.6,1,.8,BODY,.2),-8.2]);add(L,g,260.2,32,57.8);
  part('plamp',add(g,G([k.ring(1.9,1.5,.4,BODY)],[k.cyl(1.5,.5,LAMP)]),0,4.8,.2),{zoom:6});const s=G([rb(6.6,4,.3,2,DEEP,0)],[k.cyl(1.5,2.6,SW,{top:1.7}),0,0,.2]);part('power',add(g,s,0,-1.6,.2),{zoom:6});
  add(L,tx('POWER',2.6),260.2,41.8,57.95);add(L,tx('CCU',2.5),252.9,22,57.95);add(L,tx('EXT',2.5),267.7,22,57.95)}
 /* blank plate at the rear */
 {add(L,plate([[264.2,170.2,3],[323,170.2,3],[335,123.2,3],[300.8,104.6,3]],.8,PLATE,.25),0,0,49.4);for(const [x,y] of [[266.8,167.4],[321.2,167.4],[332.6,125],[301.8,107]])add(L,screw(1.6,SIL,.6),x,y,50.2)}
 /* strap studs */
 const stud=()=>G([k.cyl(7,4.4,BODY,{top:6.6})],[k.cyl(3.4,5,STEEL),0,0,4.4],[k.cyl(5.6,2.6,STEEL),0,0,9.2],[k.cyl(2.3,.2,DEEP,{seg:6}),0,0,11.75]);
 part('strap',add(L,stud(),304.4,181,49.6),{zoom:7});{const s=add(R,G([k.cyl(7.2,6,BODY)],[stud(),0,0,2.6]),-32.6,246.6,14.4);part('strap',s,{zoom:7})}
 {const s=G([k.cyl(4.8,2.6,BODY)],[k.cyl(3.4,3.2,STEEL),0,0,2.6],[k.cyl(4.8,1.8,STEEL),0,0,5.8],[rect(1.4,9,.15,DEEP),0,0,7.6]);add(R,s,-170.2,225.6,14.4)}

 /* ================= front ================= */
 /* PL mount: grip ring with three wings, flange, and the opening with the sensor window (page 17 of the manual) */
 {const m=new T.Group;add(F,m,0,105,0);const cs=(r,n=64)=>Array.from({length:n},(_,i)=>[Math.cos(i/n*2*PI)*r,Math.sin(i/n*2*PI)*r]);
  add(m,k.ring(44,34,2.6,BODY),0,0,-1);for(const [x,y] of [[0,43],[38,21],[28,-33],[-27.6,-33]])add(m,G([k.cyl(6.4,3,BODY)],[k.ring(4,2.4,1.6,SIL),0,0,3],[k.cyl(2.4,3.6,DEEP,{seg:6})]),x,y,-.6);
  add(m,k.ring(37,31,7,SIL),0,0,1.4);
  const lv=new T.Group;add(m,lv);add(lv,k.ring(42.8,36.2,13,BLK),0,0,7.6);add(lv,k.ring(41.4,36.6,1.8,BLK),0,0,20.5);
  const wing=(()=>{const S=[[36.6,15,8,22.7],[41,11.6,8,23],[43,8.6,8.6,24.4],[45.6,6,11,27.6],[48,5.4,13.2,29.4],[51,5,16,29.8],[53.4,4.4,18.4,29.8],[54.6,3,20.4,28.8]],V=[],I=[];
   for(const [r,h,a,b] of S){const c=1.2;for(const [y,z] of [[h-c,a],[h,a+c],[h,b-c],[h-c,b],[-h+c,b],[-h,b-c],[-h,a+c],[-h+c,a]])V.push([r,y,z])}
   for(let i=0;i<S.length-1;i++)for(let j=0;j<8;j++){const a=i*8+j,b=i*8+(j+1)%8;I.push(a,a+8,b,b,a+8,b+8)}const e=(S.length-1)*8;for(let j=1;j<7;j++)I.push(e,e+j+1,e+j);
   const p=[];for(let i=0;i<I.length;i+=3)for(const q of [I[i],I[i+1],I[i+2]])p.push(...V[q]);const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(p.filter((_,i)=>i%3<2).map(v=>v/20),2));g.computeVertexNormals();return g})(),BL2=(typeof BLK==='string'?k.mat(BLK):BLK).clone();BL2.side=T.DoubleSide;
  for(const a of [45,151,-28]){const w=k.mesh(wing,BL2);w.rotation.z=a*PI/180;add(lv,w,0,0,0)}part('lever',lv,{zoom:9});
  const f=new T.Group;add(m,f);add(f,k.ring(36,27.4,3,STEEL),0,0,14.6);add(f,k.ring(34.6,31.8,.4,SIL),0,0,17.6);
  for(let i=0;i<8;i++){const a=(22.5+45*i)*PI/180;add(f,screw(1.5,SIL,.5),Math.cos(a)*32.4,Math.sin(a)*32.4,17.6)}
  for(const [x,y,z] of [[0,30.4,0],[30.4,0,PI/2]]){const c=G([rb(12,3.4,.3,1.6,BLK,0)],...[-3.6,-1.2,1.2,3.6].map(u=>[k.cyl(.6,.4,GOLD,{seg:10}),u,0,.1]));c.rotation.z=z;add(f,c,x,y,17.6)}
  add(f,k.ring(27.8,27,14.8,BLK),0,0,2.6);add(f,k.ring(27,21,1.4,BLK),0,0,7);add(f,k.ring(21.4,20.8,6,BLK),0,0,2);add(f,k.cyl(21,.6,BLK),0,0,2);
  add(f,holed([[-18,13.4,2],[18,13.4,2],[18,-13.4,2],[-18,-13.4,2]],[[[-15.8,11,1.4],[15.8,11,1.4],[15.8,-11,1.4],[-15.8,-11,1.4]]],1,PLATE),0,0,2.6);add(f,rect(31.6,22,.2,k.mat('#1a2a33',{roughness:.05,metalness:.4})),0,0,2.7);part('mount',f,{zoom:10})}
 {const v=plate([[-33.6,175],[33.6,175],[37,178],[33,189.6,3],[-33,189.6,3],[-37,178]],6,BODY,.5);add(F,v,0,0,-17.6);const w=plate([[-33.4,175.2],[33.4,175.2],[30,189,2],[-30,189,2]],6,BODY,.4);add(F,w,0,0,-11.9);for(const s of [-1,1])add(F,screw(3.3,SIL,1.1),s*23.6,180.4,-5.6)}
 /* cable clamp: two spring loops, open at the front, on a small block (front and top view of the drawing) */
 {const arc=[];for(let i=0;i<=30;i++){const a=(156+252*i/30)*PI/180;arc.push([Math.cos(a)*3.25,Math.sin(a)*3.25])}const inr=arc.map(([x,y])=>[x*.74,y*.74]).reverse(),loop=s=>{const g=new T.Group,up=(pts,h)=>{const m=plate(pts.map(([x,y])=>[s*x,-y]),h,BLK,.12);m.rotation.x=-PI/2;return m};
   add(g,up([...arc,...inr].map(([x,y])=>[x+3.25,y+7]),12.6),0,-6.3,0);const b=k.cyl(.95,12.6,BLK,{seg:16});b.rotation.x=-PI/2;add(g,b,s*5.2,-6.3,9.7);return g};
  const g=G([rb(7,13,2.6,.6,BODY,.2),0,0,.9],[loop(1)],[loop(-1)],[screw(2.3,SIL,1.2),0,0,3.4]);part('cclamp',add(F,g,-40,160,0),{zoom:6})}
 /* lower front panel */
 const N=(y,z)=>{const d=(fx(y+1,z)-fx(y-1,z))/2;return [-1,-d,0].map((v,i)=>i==1?d:v)},on=(o,z,y,h=0)=>{const n=N(y,z),l=Math.hypot(...n);return at(o,[fx(y,z)+n[0]/l*h,y+n[1]/l*h,z],n)};
 {const s=G([k.frame(15.6,26,1.2,2,.9,BODY)],[rb(14,24.6,.25,1.4,DEEP,0)],[rb(12.4,15.4,1.6,1,BTN),0,3.6,.2],[rb(12.4,3,1.2,.6,BTN),0,-5.6,.2],[rb(1.8,3,1.6,.5,BLK),-5,-9,.2],[rb(1.8,3,1.6,.5,BLK),5,-9,.2]);part('shutter',on(s,0,43),{zoom:6});on(tx('SHUTTER',2.6),0,57.8,.15);on(tx('OFF',2.3),12.4,43.8,.15);on(tx('ON',2.3),12.2,40,.15);on(tx('SEL',2.3),12.4,36.4,.15)}
 part('user1',on(dome(4.7),-17.5,28,0),{zoom:6});on(tx('USER 1',2.6),-17.4,39.2,.15);
 {const s=G([rb(17.6,20.4,.6,8,BODY,.3)],[rb(12.6,15,.65,6,PLATE,0)],[rb(4.6,8,.8,2.2,DEEP,0)],[k.cyl(1.4,2.4,SW,{top:1.7}),0,0,.4]);part('wbbal',on(s,33,51),{zoom:6});on(tx('AUTO W/B BAL',2.4),32.4,63.4,.15);on(tx('AWB',2.3),20.4,56.8,.15);on(tx('ABB',2.3),20.8,46.2,.15)}
 {const g=k.knob(7.6,4.4,{n:26,m:BLK,mark:0});add(g,k.cyl(4.8,.5,BTN),0,0,4.3);const h=on(G([k.ring(8.8,7.9,.5,BODY)],[g]),33,28);part('select',h,{zoom:6});on(tx('SELECT',2.5),32.8,39.4,.15)}
 {const h=on(new T.Group,13,18.4),w=new T.Group;h.children[0].add(rect(14.6,6,.2,DEEP));const c=k.cyl(7,2.6,BLK);w.add(c);for(let i=0;i<30;i++){const a=PI+i/29*PI,q=k.box(.7,.7,2.6,'#1b1d1f');q.position.set(Math.cos(a)*7,Math.sin(a)*7,1.3);q.rotation.z=a;w.add(q)}[].forEach(([s,a])=>{const q=tx(s,2);const r=a*PI/180;q.position.set(Math.cos(r)*5,Math.sin(r)*5,2.7);q.rotation.z=r+PI/2;w.add(q)});w.position.set(0,5.2,.2);h.add(w);
  part('incom',w,{zoom:6});on(tx('INCOM LEVEL',2.3),12.6,24.6,.15);on(tx('0',2.2),13,13.6,.3)}
 for(const x of [-9,26])on(cap(3),x,15.2,-.2);
 /* front microphone and lens terminal, in the notch */
 const xlrF=(r,as,h=.14)=>{const g=G([k.ring(r,r*.88,1.4,BLK)],[k.ring(r*.9,r*.76,2,NI)],[k.cyl(r*.78,.3,DEEP)],[k.cyl(r*.68,1.4,'#1f2224')]);for(const a of as)add(g,k.cyl(r*h,.1,'#000000'),Math.cos(a*PI/180)*r*.37,Math.sin(a*PI/180)*r*.37,1.4);return g};
 {const g=G([xlrF(10.8,[0,90,270])],[rb(6,9.4,2.6,1.4,NI,.4),-14.4,0,.4],[rect(5,4,1.4,NI),-10,0,.3],[cap(2.6),-11.2,-8.6],[cap(2.6),11,8.4]);const h=face(32.8,33.6,-43,-PI/2);h.add(g);part('fmic',h,{zoom:6});const s=tx('MIC',2.4);add(R,s,-38,33.6,69.9)}
 {const n=[0,.659,-.752],g=G([rb(26,19,.5,1,PLATE,.2)],[k.ring(6.4,4.9,6,BLK),0,0,.4],[k.cyl(4.9,2,DEEP),0,0,.4],[k.cyl(2.2,4.2,'#1f2224'),0,0,.4],[screw(2,SIL,1),-7,7,.5],[screw(2,SIL,1),7,-7,.5]);for(let i=0;i<12;i++){const a=i<9?i/9*2*PI+PI/2:(i-9)/3*2*PI+PI/2,r=i<9?3.6:1.25;add(g,k.cyl(.35,1.7,GOLD,{seg:8}),Math.cos(a)*r,Math.sin(a)*r,i<9?2.4:2.7)}part('lens',at(g,[14.4,43.4,-24.4],n),{az:.5,el:-.35,zoom:6});
  const u=[0,-.657,-.754];at(G([k.frame(14,5.8,.3,.8,.12,WH)],[tx('LENS',2.4),0,.9,.05],[tx('▽',2),0,-1.6,.05]),[14,67,-34.6],u);at(cap(3.2),[14,59.4,-25.6],u);add(R,cap(3.2),-13.8,165.8,49.4)}

 /* ================= right side ================= */
 {const g=G([k.frame(31,31,1,1.4,.7,BODY)],[rb(29.6,29.6,.12,.8,PLATE,0)],[rect(.8,9,.8,BODY),-14.8],[rect(.8,9,.8,BODY),14.8]);add(g,rb(30.6,30.6,1.4,1.4,BODY,.1),0,0,-1.3);part('camno',at(g,[52.8,114.4,zr(52.8)-1],[-.085,.034,-.995]),{zoom:8})}
 {const g=dome(4.2);part('user3',at(g,[53.4,58,-74.8],[-.06,-.06,-1]),{zoom:7});at(tx('USER 3',2.6),[53.4,66,-74.7],[-.06,-.02,-1]);at(cap(3),[75,56,-74.6],[-.04,-.14,-1]);at(cap(3),[213.6,56.6,-67.6],[-.45,-.2,-1]);at(cap(3.2),[295.6,10.8,-73],[0,-.9,-.6])}
 for(const [x,y] of [[320,183.6],[338,116.6]])add(R,cap(3.3),-x,y,49.4);
 /* viewfinder terminal */
 {const g=G([k.ring(11,8.8,1.4,BODY)],[k.ring(8.8,7.4,3,STEEL)],[k.cyl(7.6,.3,DEEP)],[plate([[-5.4,3.8,1.4],[-3.8,5.4,1.4],[3.8,5.4,1.4],[5.4,3.8,1.4],[5.4,-5,1],[2,-5],[2,-6.6],[-2,-6.6],[-2,-5],[-5.4,-5,1]],1.6,'#1f2224',.2)],[rb(4.4,1.4,2,.3,BLK,.1),0,6.4,.2]);for(let r=0;r<4;r++)for(let c=0;c<5;c++)add(g,k.cyl(.45,.1,GOLD,{seg:8}),(c-2)*1.9,(r-1.5)*2.1+.3,1.85);part('vf',add(R,g,-43.2,192.6,31.4),{zoom:7});add(R,tx('VF',3.6),-58.4,192.4,31.65)}
 /* optical fibre connector on its swivel */
 {const g=new T.Group;add(R,g,-303.6,158,49.4);add(g,k.cyl(23,1.4,BODY));add(g,k.cyl(21.4,3.6,BODY));const w=new T.Group;add(g,w,0,0,4);w.rotation.z=-.424;               /* 24 degrees, as drawn */
  add(w,plate([...Array.from({length:19},(_,i)=>[Math.cos(i/18*PI)*19,Math.sin(i/18*PI)*19]),[-16.4,-31,1.6],[16.4,-31,1.6]],32,BODY,1.4));add(w,rb(30.6,3.4,28,1.4,BODY,.4),0,-33.4,1.6);for(const [x,z] of [[-12,5],[12,5],[-12,26],[12,26]]){const s=screw(2.7,SIL,1.6);s.rotation.x=PI/2;add(w,s,x,-35,z)}
  add(w,tx('OPT FIBER',3.2),0,-25.6,33.5);
  const c=new T.Group;c.rotation.x=PI/2;add(w,c,0,-34.4,16.4);add(c,k.cyl(11.4,15.5,STEEL));for(const [r,z,h,m] of [[12,15.1,4,STEEL],[11.4,19.1,1.4,BLK],[12,20.5,2,STEEL],[11.2,22.5,1.2,BLK],[12,23.7,2,STEEL]])add(c,k.cyl(r,h,m),0,0,z);add(c,k.ring(11.8,8.6,6.6,STEEL,{}),0,0,25.7);add(c,k.cyl(8.6,3,DEEP),0,0,25.7);add(c,k.cyl(5.4,5.6,BLK),0,0,25.7);for(const [x,y,r] of [[0,2.4,1],[0,-2.4,1],[2.6,0,.7],[-2.6,0,.7]])add(c,k.cyl(r,.2,GOLD),x,y,31.3);
  part('opt',g,{zoom:9})}

 /* ================= rear, upper panel ================= */
 {const th=A(14.3,56.8),P=face(343.2,140.4,0,PI/2,-th),c=Math.cos(th),V=y=>(y-140.4)/c,p=(o,x,y,z=.9)=>add(P,o,x,V(y),z),w=(s,x,y,h=2.4,o)=>p(tx(s,h,o),x,y,.97);
  add(P,plate([[-42.4,V(113)],[42.4,V(113)],[42.4,V(168)],[-42.4,V(168)]],.6,PLATE,.2),0,0,.1);add(P,rb(85,2.4,8,.6,BODY,.3),0,V(169),0);
  for(const [x,y] of [[-40,166],[40,166],[-40,115],[40,115]])p(G([k.cyl(1.9,.3,SIL)],[k.cyl(.8,.35,DEEP,{seg:6})]),x,y);
  for(const [x,y,W,H] of [[-16.1,151,40,.25],[-31.6,114.6,9,.25],[-.6,114.6,9,.25],[-36.3,132.8,.25,36],[4.1,132.8,.25,36]])p(rect(W,H,.05,'#8f9698'),x,y);
  const lamp=()=>G([k.ring(1.9,1.45,.4,BLK)],[k.cyl(1.45,.6,LAMP)]),Z={zoom:6};
  const kn=(r,h)=>{const g=k.knob(r,h,{n:30,m:BLK,mark:0});add(g,k.cyl(r*.8,1,BTN,{top:r*.7}),0,0,h);add(g,k.cyl(.55,.1,WH),0,r*.45,h+1);return g};
  const tg=()=>{const s=k.cyl(1.1,8.6,SIL,{top:1.7});return G([k.cyl(2.6,1,SIL,{seg:6})],[k.cyl(2.1,1.8,SIL)],[s,0,0,1])};
  part('optl',p(lamp(),-27,158.8),Z);w('OPT',-27,162.4);part('calll',p(lamp(),23,158.8),Z);p(rect(.25,5.6,.05,'#8f9698'),23,153.8);w('CALL',23,149);part('call',p(dome(4.4),23,141.6),Z);
  part('pgm1',p(kn(5.3,8),-27,141.4),Z);part('pgm2',p(kn(5.3,8),-5,141.4),Z);w('PGM 1',-27,148.6);w('PGM 2',-5,148.6);
  part('level',p(kn(5.3,8),-16,122.4),Z);w('LEVEL',-16,129.4);part('talk',p(tg(),-32,122),Z);w('TALK',-31.2,129,2.4);w('ON',-26.4,124.3,1.9);w('OFF',-26,122,1.9);w('PTT',-26,119.7,1.9);
  part('dest',p(slot(3,0,7),0,122,.8),Z);w('PROD',-7,124.3,1.9);w('BOTH',-7,122,1.9);w('ENG',-6.4,119.7,1.9);w('INTERCOM',-16,114.6)}
 /* pillars and the terminal for the rear viewfinder */
 for(const s of [1,-1])M.add(add(new T.Group,plate([[306,170],[306,189.6,1],[333,184,2],[336,170]],10,BODY,.4),0,0,s>0?32.8:-42.8));
 {const g=G([rb(41,18,4,2,BODY,.5)],[screw(2.8,SIL,1),-16.7,.4,4],[screw(2.8,SIL,1),16.7,.4,4],[holed([[-12,4.4,2],[12,4.4,2],[10.4,-4.4,2],[-10.4,-4.4,2]],[[[-11,3.5,1.6],[11,3.5,1.6],[9.6,-3.5,1.6],[-9.6,-3.5,1.6]]],5,SIL),0,.1,4],[plate([[-10.6,3.2,1.6],[10.6,3.2,1.6],[9.2,-3.2,1.6],[-9.2,-3.2,1.6]],2.6,'#1f2224',.1),0,.1,4]);[[10,1.8,0],[9,0,.0],[10,-1.8,0]].forEach(([n,y])=>{for(let i=0;i<n;i++)add(g,k.cyl(.42,.1,GOLD,{seg:8}),(i-(n-1)/2)*2,y+.1,6.8)});part('rvf',add(B,g,0,178.6,1),{zoom:7})}

 /* ================= rear, facet with the headset terminals, and the bar ================= */
 {const g=new T.Group,n=[.505,-.863,0],P=at(g,[333.4,102,0],n,[.863,.505,0]);
  add(g,rect(84,37,.3,PLATE),0,0,.1);
  for(const [id,s] of [['inter',-1]]){const q=G([rb(29.6,23.6,2,1.4,BLK,.3)],[xlrF(9.6,[90,162,234,306,18],.11),0,0,2],[rb(6.4,8.4,1.4,.8,BODY,.3),0,0,.1]);q.children[2].position.set(s*17.6,-4,.1);for(const [x,y] of [[-11.7,-11],[11.3,7]])add(q,screw(1.7,SIL,.8),x,y,2);part(id,add(g,q,s*20.8,-3.4,.3),{el:.55,zoom:7});}
 }

 /* ================= rear, terminal panel ================= */
 {const b=(o,x,y,z=.6)=>add(B,o,x,y,z),w=(s,x,y,h=2.4,o)=>b(tx(s,h,o),x,y,.68),Z={zoom:6};
  add(B,plate([[-52,8,2],[-52,70,8],[-43,88,6],[-42,89.4],[42,89.4],[43,88,6],[51.4,70,8],[51.4,8,2]],.5,PLATE,.1));
   /* contacts as in the pin drawings of the manual, p. 198-201 */
  const around=(n,r,a0)=>Array.from({length:n},(_,i)=>[Math.cos((a0-360*i/n)*PI/180)*r,Math.sin((a0-360*i/n)*PI/180)*r]),rowsOf=(c,w,h)=>c.flatMap((n,j)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*w,((c.length-1)/2-j)*h]));
  const hir=(r,pins)=>{const g=G([k.ring(r,r*.8,1,SIL)],[k.ring(r*.8,r*.62,3.4,SIL)],[k.cyl(r*.63,.4,DEEP)],[k.cyl(r*.54,2,'#1f2224')]);for(const [x,y] of pins)add(g,k.cyl(Math.min(.7,r*.05),.1,GOLD,{seg:10}),x*r,y*r,2);return g};
  const lm=()=>G([k.frame(10,6,.7,.4,.3,BLK)],[rect(9.4,5.4,.15,DEEP)],[rb(3.6,4.4,1.6,.4,BTN,.2),0,0,.2],[rect(1,3.6,.1,DARK),0,0,2]);
  const bolt=(x,y,r)=>b(cap(r),x,y,.2),boss=(x,y,r=2)=>b(G([k.ring(r+.5,r,.4,BODY)],[k.cyl(r,.2,SIL)]),x,y,.4);
  {const g=G([rb(22.6,24.4,1,1,BLK,.2)],[k.ring(9,8.1,2,NI),0,0,1],[k.cyl(8.1,.15,DEEP),0,0,1],[screw(2.2,SIL,.8),8.1,9,1],[screw(2.2,SIL,.8),-7.9,-9,1]);for(const [x,y] of [[-4,0],[-2,-4],[2,-2],[4,2]])add(g,k.cyl(.9,3,GOLD),x,y,1);part('dcin',b(g,-35.5,27.2),Z);w('DC IN',-35.5,42.7);b(screw(2.4,SIL,1),-21.9,14.6)}
  for(const [id,x,t] of [['mic2sel',-7.8,0],['mic1sel',15.8,1]]){part(id,b(lm(),x,52.2),Z);w('LINE',x-6.2,56.6,2.2);w('MIC',x,58.6,2.2);w('+48V',x+6.6,56.6,2.2)}w('FRONT',15.8,45.8);b(rect(.25,4,.05,'#e9eceb'),-7.8,46.8,.68);
  {const g=G([xlrF(11.2,[180,0,270])],[rb(10,6,3,1,NI,.4),0,14.4,.4],[rect(5.6,4,1.6,NI),0,10.4,.3],[screw(2.7,SIL,1),-7.8,10.8,.1],[screw(2.7,SIL,1),7.8,-10.8,.1]);add(g,tx('PUSH',2.6,{color:'#111'}),0,14.4,3.5);part('mic2',b(g,-7.8,27.2),Z);w('MIC 2',-7.8,12.6)}
  for(const [x,y] of [[-48.3,52],[-48,13.5],[46,52],[46,13.5],[5.4,10],[-29.5,86],[29.5,86]])boss(x,y);boss(-34,87,1);boss(34,87,1)}
 /* SDI terminals at the side */
 {M.add(add(new T.Group,plate([[302.2,5],[315.4,5,1],[315.4,79.6,1],[302.2,79.6]],6.4,BODY,.3),0,0,-55.4));const S=face(302.3,0,0,PI/2);[['sdi1',62.8],['sdi2',43.6],['aux',24.5]].forEach(([id,y])=>part(id,add(S,flat(),63.8,y,0),{zoom:7}));for(const y of [55.2,36.3,17.4])add(S,screw(2,SIL,.8),67.6,y,.1);
  add(R,k.frame(10,57,.3,.8,.1,'#8f9698'),-308.4,37.5,55.45);const w=(s,y)=>add(R,tx(s,2.2,{align:'left'}),-312.2,y,55.55);w('SDI',56);w('OUT 1',53.2);w('(12G)',50.2);w('SDI',37);w('OUT 2',34.2);w('AUX',15);for(const y of [62.8,43.6,24.5])add(R,rect(5.6,.25,.05,'#e9eceb'),-307.4,y,55.5)}

 /* ================= top deck ================= */
 {for(const [x,y] of [[107,39],[176,39],[176,-39]])add(TOP,G([k.ring(2.5,2,.5,BODY)],[k.cyl(2,.3,SIL)],[k.cyl(1,.35,DEEP,{seg:6})]),x,y,top(x)-1);
  for(const [x,y] of [[263,39],[263,-39],[321,39],[321,-39]])add(TOP,G([k.cyl(4.8,1.6,BODY)],[screw(3.8,SIL,2),0,0,1.5]),x,y,190.4);
  const m=G([rb(44.6,22,.8,1.6,PLATE,.2)],[screw(3.8,SIL,2.4),-14,-5,.7],[screw(3.8,SIL,2.4),14,-5,.7]);m.rotation.y=-.06;part('micholes',add(TOP,m,121.4,30,184.6),{zoom:8});const e=rb(44.6,22,.5,1,PLATE,.2);e.rotation.y=-.06;add(TOP,e,121.4,-25.6,184.6);
  const v=new T.Group;add(TOP,v,0,0,187);add(v,rb(49,48,2.2,4,BODY,.4),287,1);add(v,plate([[265.4,-22],[302,-22],[302,21.4],[265.4,21.4]],2.4,PLATE,.3),0,0,2);add(v,plate([[266,8],[297,16.6],[297,21],[266,21]],1.9,STEEL,.2),0,0,4.4);add(v,plate([[266,-8.4],[297,-16.6],[297,-21.4],[266,-21.4]],1.9,STEEL,.2),0,0,4.4);add(v,rb(10,43,2.6,1.6,BODY,.4),303.4,0,3.6);for(const [x,y] of [[269,17.6],[269,-17.4],[292,0]])add(v,screw(3,SIL,1.4),x,y,x>280?4.4:6.2);part('vgroove',v,{zoom:9});
  const l=G([rb(20,22,3,1,BODY,.4),0,2.6],[k.cyl(1.9,.3,SIL),-7.6,7.4,3],[k.cyl(1.9,.3,SIL),7.6,7.4,3],[rb(17,6,4,1.6,BTN,.5),0,-7.6,1],[tx('△',3),0,-7.4,5.15]);part('vlock',add(TOP,l,279.4,-35.2,188.6),{zoom:6});const s=tx('SEE MANUAL',2.6);s.rotation.z=PI/2;add(TOP,s,313.4,-12,189.6)}

 /* ================= underside ================= */
 {const g=G([rb(48,65,8,1.6,PLATE,.6),0,0,0]);add(BOT,g,30,0,-10.4);const pt=new T.Group;add(BOT,pt,30,0,-2.4);add(pt,rb(50,7,2.4,1.4,PLATE,.4),0,29);add(pt,rb(50,7,2.4,1.4,PLATE,.4),0,-29);add(pt,plate([[-22.6,-8],[20,-19],[20,-11,3],[6,-8,3],[-2,0,6],[6,8,3],[20,11,3],[20,18.6],[-22.6,8]],1.8,STEEL,.2));for(const [x,y] of [[-18,-13.4],[-18,13.4],[9,-22.6],[9,22.4],[15.4,-11.6],[15.4,11.4],[-14.8,0]])add(pt,screw(3,SIL,.8),x,y,1.9);add(pt,G([k.ring(5.6,4.7,2,SIL)],[k.cyl(4.7,.2,DEEP)]),12.6,0);part('tripod',add(BOT,pt,30,0,-2.4),{zoom:8});
  const f=new T.Group;add(BOT,f,0,0,-6.2);add(f,plate([[291,-31,2],[318,-31,2],[327,-28,2],[327,28,2],[318,31,2],[291,31,2]],5.4,GRIP,.5));for(let i=0;i<10;i++)for(const s of [0,1])add(f,rb(s?14:11,3.4,.5,.6,PLATE,.1),s?316.6:301,-26.4+i*5.8,5.3);for(const y of [-25,25])add(f,screw(3.2,SIL,1),306.4,y,5.3);
  M.add(add(new T.Group,plate([[217.4,10],[217.4,40],[232,40],[236,10]],80,BODY,.4),0,0,-40));const b=G([rb(17,80,4,1.2,PLATE,.4)],[rect(6,46,.3,DEEP),-3,0,4],[rect(3.4,44,1.4,'#1f2224'),-3,0,4]);for(let i=0;i<22;i++)add(b,rect(.5,1,.2,GOLD),-3,(i-10.5)*1.9,5.4);for(const s of [-1,1])add(b,G([rb(13,13.6,1,.8,BODY,.2)],[screw(1.4,SIL,.5),0,3.6,1],[screw(1.4,SIL,.5),0,-3.6,1]),0,s*31.4,4);add(BOT,b,227,0,-10);for(const y of [-15,15])add(BOT,screw(3,SIL,1.4),238.8,y,-7.4)}
 /* shoulder pad and its lever */
 {const o=[[68,15],[69,11,2],[82,10.4,3],[96,20],[110,27.4],[124,31.6],[138,33],[154,32],[170,27.4],[183,20],[190,15.8,4],[208,15.6,4],[213,21,4],[205,36,4],[196,50,8],[186,54.2],[100,54.2],[88,49,4],[82,40]];const g=new T.Group;add(g,plate(o,99,RUB,1),0,0,-49.5);for(const [x,y,l] of [[131,34.4,9],[141,37.6,10],[153,34.6,10]])for(const s of [1,-1]){const q=rb(l,.9,.3,.4,DEEP,0);q.rotation.z=x==141?0:(x<140?.08:-.08);if(s<0)q.rotation.y=PI;add(g,q,x,y,s*50.5)}M.add(g);part('pad',g,{zoom:10})}
 {const g=G([k.frame(16,13.6,1.6,2,3,PLATE)],[rb(10.4,6,3.4,1,BTN,.4),0,-2.6,.4],[screw(2.2,SIL,1),0,4.4,.6]);part('slide',add(R,g,-140.8,47.4,50.4),{zoom:7})}
 return M};
