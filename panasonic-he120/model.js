/* Panasonic AW-HE120, 3D model.
   Scale: 1 unit = 30 mm. Everything is built in millimetres inside one group that is scaled by 1/30.
   The maker's own outline drawings of the AW-HE120 (Basics, page 22) and AW-HE130 (AW-HE130_cad.pdf) show the same housing,
   so the housing comes from the AW-HE130 guide. The rear panel is measured on Basics page 22, the underside on Basics page 35.
   Pairs of numbers are positions on those drawings, turned into millimetres here:
     F  front   S  side   R  rear panel (page 22 at 600 dpi)   B  underside   A  mount bracket
   x to the right as seen from the front, y up from the feet, z towards the lens. The pan axis is x = 0, z = 0. */
window.HE120_BUILD=(k,model)=>{
 const white=model=='white',{T,mt,BODY,PANEL,BLK,GLOSS,DEEP,SEAM,SIL,NI,STEEL,GOLD,WH,MILK,RUB,INK,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,hdmi,rj,jack,arcTx,lz}=PAN_TOOLS(k,white);
 const q=7.216,PI=Math.PI,FX=u=>(u-755)/8.01,FY=v=>2.7+(1838-v)/8.01,SZ=u=>(740-u)/7.656,SY=v=>2.7+(1757-v)/7.656;
 const B=(u,v)=>[(u-566)/6.01,(728-v)/6.01],R=(u,v)=>[(u-697)/q,2.7+(479-v)/q],A=(u,v)=>[(u-498)/4.8,(v-683)/4.8];
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(0,-3.8,.55);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z);

 /* ================= pedestal ================= */
 const rad=y=>90-(y-4)*.0374,TOP=54.6,Zp=-107.4;
 put(lathe([[89,2.7],[90,4],[rad(TOP),TOP],[84.6,TOP]],BODY,-PI/2,PI/2));
 const zr=y=>-109.2-(y-3)*.057;
 for(const s of [1,-1])put(skin([[2.7,89],[4,90],[38.9,rad(38.9)]].map(([y,r])=>[[s*r,y,0],[s*r,mix(y,y-1,y>20?1:0),zr(y)]]),BODY,{flip:s<0}));
 const hoodY=x=>46.6-8.2*(x/83.4)**2,hoodZ=x=>-124.6+13*(x/83.4)**2;
 {const N=16,st=[],F=[[0,0],[.03,.3],[.2,.62],[.48,.77],[.75,.89],[1,1]];
  /* from the ring round the turning part, down to a crease (sides) or to the lip above the connectors (rear) */
  const run=(r,e)=>F.map(([t,d])=>[mix(r[0],e[0],t),mix(r[1],e[1],d),mix(r[2],e[2],t)]);
  for(let i=0;i<=N;i++){const f=i/N,z=-111.6*f,c=[mix(rad(41.1),83.4,f**1.6),mix(41.1,38.4,f**5),z],w=[rad(38.9),mix(38.9,37.9,f),z],a=Math.atan2(-z,c[0]),r=[Math.cos(a)*88.1,TOP,-Math.sin(a)*88.1];st.push({r,row:[w,[mix(w[0],c[0],.5),mix(w[1],c[1],.5),z],...run(r,c).reverse()]})}
  const a0=Math.atan2(-st[N].r[2],st[N].r[0]),hood=[];
  for(let i=0;i<=24;i++){const x=83.4*(1-i/24),a=mix(a0,PI/2,i/24);hood.push(run([Math.cos(a)*88.1,TOP,-Math.sin(a)*88.1],[x,hoodY(x),hoodZ(x)]).reverse())}
  for(const s of [1,-1]){const f=p=>[s*p[0],p[1],p[2]];put(skin(st.map(e=>e.row.map(f)),BODY,{lim:.86,flip:s>0}));put(skin(hood.map(e=>e.map(f)),BODY,{lim:.86,flip:s>0}))}
  put(lathe([[88.1,TOP],[84.6,TOP]],BODY));
  /* rear frame, from the outer edge in to the connector panel */
  const half=[];for(const y of [2.8,10,18,26,33,37.8]){const t=(y-2.8)/35;half.push([[rad(y),y,zr(y)],[mix(88.7,84,t*t),y,zr(y)-.2],[mix(88,81.6,t*t),y,Zp]])}
  for(let i=0;i<=24;i++){const x=83.4*(1-i/24),y=hoodY(x),z=hoodZ(x);half.push([[x,y,z],[x*.99,y-1.6,z+.4],[x*.972,y-3.6,Zp]])}
  for(const s of [1,-1])put(skin(half.map(r=>r.map(([x,y,z])=>[s*x,y,z])),BODY,{lim:.8,flip:s<0}))}
 for(const s of [1,-1])put(tube([[s*90.05,4,0],[s*(rad(38.9)+.05),38.9,0],[s*88.15,TOP-.2,0]],.2,SEAM));
 put(lathe([[84.6,53],[84.6,57]],DEEP));
 const onr=(o,x,y,e=.35)=>{const a=Math.asin(x/90),r=rad(y)+e,g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
 /* dark window round the front, with the status lamp */
 {const w=(r0,h,m)=>{const a0=29.9*PI/180,rows=[];for(let i=0;i<=90;i++){const a=mix(a0,PI-a0,i/90),s=Math.min(a-a0,PI-a0-a)*90,d=s<1.6?1.6-Math.sqrt(Math.max(0,1.6*1.6-(1.6-s)**2)):0;rows.push([-1,1].map(e=>{const y=18.65+e*(h/2-d),r=rad(y)+r0;return [Math.cos(a)*r,y,Math.sin(a)*r]}))}return skin(rows,m)};
  put(w(.05,9,mt(white?'#9aa0a0':'#050506')));k.part('window',put(w(.14,8.2,GLOSS)),{at:[34,18.6,84],zoom:8});
  onr(tx('POWER',2.7),-14.3,18.4);onr(tx('STANDBY',2.7),16.5,18.4);k.part('lamp',onr(rb(10.2,1.6,.5,.8,'#2fbf5a',.1),0,18.6),{zoom:5})}
 /* removable nameplate */
 {const g=G();for(let i=0;i<12;i++){const x=(i-5.5)*3,a=Math.asin(x/90)}
  const surf=(w,h,r0,m)=>{const rows=[];for(let i=0;i<=24;i++){const x=mix(-w/2,w/2,i/24),a=Math.asin(x/90);rows.push([31.4+(14.4-h)/2,31.4+(14.4+h)/2].map(y=>[Math.sin(a)*(rad(y)+r0),y,Math.cos(a)*(rad(y)+r0)]))}return skin(rows,m)};
  g.add(surf(36.4,14.4,.04,mt(white?'#8b9292':'#060607')),surf(35.8,13.8,.12,BODY));const t=tx('AW-HE120',2.7,{color:INK});k.put(g,t,0,33.9,rad(33.9)+.35);k.part('plate',put(g),{at:[0,38.6,89],zoom:6})}
 /* rear light sensor, on the slope above the connectors */
 {const o=rb(18.5,5.4,.8,2.6,GLOSS,.2);o.rotation.x=-PI/2-.17;k.part('sensor2',put(o,0,48.55,-101.5),{zoom:6,n:[0,1,-.9],el:.4})}

 /* ================= underside ================= */
 {const D=[],N=48;for(let i=0;i<=N;i++){const a=PI*i/N;D.push([Math.cos(a)*88.2,Math.sin(a)*88.2])}D.push([-88.2,Zp],[88.2,Zp]);
  const u=k.face(M,'bottom',0,2.7,0),pc=(o,p,z=0)=>k.put(u,o,...p,z);
  pc(k.ext(k.shape(D),.3,PANEL,0),[0,0],-.3);
  put(skin(Array.from({length:N+1},(_,i)=>{const a=PI*i/N,c=Math.cos(a),s=Math.sin(a);return [[c*89,2.7,s*89],[c*88,2.7,s*88],[c*88,2.4,s*88]]}),BODY));
  for(const s of [1,-1])put(skin([[[s*89,2.7,0],[s*88,2.7,0]],[[s*89,2.7,Zp],[s*88,2.7,Zp]]],BODY));
  const poly=(l,m,d=.1)=>pc(k.ext(k.shape(rc(l.map(([x,y,r])=>[...B(x,y),(r||0)/6.01]))),d,m,0),[0,0]);
  for(const p of [[235,487],[897,487],[235,1269],[897,1269]])pc(G([k.cyl(6.5,2.6,RUB,{top:6.2})]),B(...p));
  for(const p of [[175,445],[957,445],[85,1121],[1047,1121]])pc(G([k.ring(3.5,3.2,.14,'#3a3d40')]),B(...p));
  for(const p of [[326,307],[806,307],[85,1190],[1047,1190],[326,1238]])pc(G([k.ring(2.5,2.1,.14,'#3a3d40')],[k.cyl(2.1,.06,'#0a0b0c')]),B(...p));
  for(const p of [[566,445],[566,1010]])pc(G([k.ring(1.5,1.2,.14,'#3a3d40')],[k.cyl(1.2,.06,DEEP)]),B(...p));
  for(const p of [[665,556],[374,779],[706,868]])pc(G([k.ring(9.4,9.1,.14,'#3a3d40')],[k.cyl(6.6,.1,'#0a0b0c')],[k.ring(6.6,6.3,.2,'#3a3d40')],[screw(3.7,SIL,.8)]),B(...p));
  for(const p of [[566,575],[566,880]])k.part('tripod',pc(G([k.ring(5.2,3.3,.35,STEEL)],[k.ring(3.3,2.8,.1,'#5d6365')],[k.cyl(2.8,.04,DEEP)]),B(...p)),{zoom:6});
  /* the three curved holes for the hooks of the bracket, and the openings near the middle */
  const arc=(a0,a1)=>{const o=[];for(let i=0;i<=8;i++){const a=mix(a0,a1,i/8)*PI/180;o.push([Math.cos(a)*41.9,Math.sin(a)*41.9])}for(let i=8;i>=0;i--){const a=mix(a0,a1,i/8)*PI/180;o.push([Math.cos(a)*35.4,Math.sin(a)*35.4])}pc(k.ext(k.shape(o),.1,DEEP,0),[0,0]);const e=[];for(let i=0;i<=8;i++){const a=mix(a0+1,a1-1,i/8)*PI/180;e.push([Math.cos(a)*36.8,Math.sin(a)*36.8,.12])}pc(tube(e,.18,'#3a3d40',.5,20),[0,0])};
  arc(124.5,153.3);arc(240.5,270);arc(-11.2,18);
  const mid=[[457,653],[510,673],[522,680,8],[508,705,14],[503,725,10],[503,752],[456,752],[436,746],[435,715,20],[443,682,20]];poly(mid,'#070708');poly(mid.map(([x,y,r])=>[1132-x,1456-y,r]),'#070708');
  poly([[650,677],[686,677],[686,688],[650,688]],DEEP);poly([[446,768],[482,768],[482,779],[446,779]],DEEP);
  /* clips and slots along the edge */
  for(const [x,y,a] of [[118,467,-.55],[1014,467,.55],[50,1058,0],[1082,1058,0]]){const g=G([rb(4.6,9.6,.12,1.4,'#0c0d0e',0)],[rb(2.2,6,.3,.3,'#2b2d30',0)]);g.rotation.z=-a;pc(g,B(x,y))}
  for(const x of [54,1077])pc(rb(2.4,6,.1,.2,DEEP,0),B(x,1238));
  /* pocket with the screw of the safety wire */
  pc(G([rb(23,33,.1,11.4,'#0a0b0c',0)],[rb(14.2,24.2,.7,7,STEEL,.1)]),B(326,1100));pc(screw(2.8,SIL,.9),B(326,1069),.7);for(const x of [302,350])pc(G([k.ring(2,1.6,.2,'#5d6365')],[k.cyl(1.6,.1,DEEP)]),B(x,1118),.7);}
 /* drop-prevention wire */
 {const [X,Z]=B(326,1112),g=new T.Group;g.add(tube([[X,1.5,Z],[X,1.2,Z-18],[X,1.2,-104],[X,2.6,-116],[X,6,-134],[X,6.4,-150],[X,6,-166]],.75,STEEL),tube([[X,6,-166],[X,7,-172],[X,10.4,-182],[X,10,-190],[X,6,-193.5],[X,2,-190],[X,1.7,-182],[X,5,-172],[X,6,-166]],.75,STEEL,.5));
  for(const z of [-138,-167])k.put(g,k.cyl(2,11,STEEL),X,6.2,z);put(g);k.part('wire',g,{at:[X,6,-180],zoom:8,n:[0,.3,-1]})}
 /* tab at the rear edge with the hole for securing the pedestal */
 {const s=k.shape(rc([[-5,0],[5,0],[5,-21.6,5],[-5,-21.6,5]],10)),h=new T.Path;h.absarc(0,-16.3,1.9,0,PI*2);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false,curveSegments:24}),STEEL);o.rotation.x=PI/2;k.part('m3',put(G([o]),55.4,3.9,Zp),{at:[0,-.5,-15],zoom:6,n:[0,-.35,-1]})}

 /* ================= rear panel ================= */
 {const f=k.face(M,'right',0,0,Zp),at=(o,u,v,z=0)=>k.put(f,o,...R(u,v),z),lab=(s,u,v,h=1.9,o)=>at(tx(s,h,o),u,v,.3);
  const pan=[[-88,2.7],[88,2.7]];for(const y of [10,18,26,33,37.8])pan.push([mix(88,81.6,((y-2.8)/35)**2)+.1,y]);for(let i=1;i<24;i++){const x=83.4*(1-i/12);pan.push([x*.972,hoodY(x)-3.5])}for(const y of [37.8,33,26,18,10])pan.push([-mix(88,81.6,((y-2.8)/35)**2)-.1,y]);
  k.put(f,k.ext(k.shape(pan),1,PANEL,0),0,0,-1);
  /* network sockets: the lamps of the LAN socket are at its lower corners */
  const net=(w,h,led)=>{const g=G([k.frame(w,h,1.2,.5,.4,SIL)],[rb(w-1,h-1,.2,.2,'#0b0c0d',0)],[rect(11.4,6.4,.35,DEEP),0,.9],[rect(6.4,2.6,.35,DEEP),0,-3.4]);for(let i=0;i<8;i++)k.put(g,rect(.55,3.4,.7,GOLD),(i-3.5)*1.15,2.6,.1);if(led)for(const x of [-5.7,5.7])k.put(g,rect(3,1.9,.9,'#b79a3a'),x,-h/2+2.3,.2);return g};
  k.part('rs422',at(net(15.8,13.2),174,338));lab('RS-422',174,257,2.9);
  k.part('lan',at(net(17,14.9,1),310.5,331));lab('LAN',310,257,2.9);lab('ACT',273,403,2.3);lab('LINK',345,403,2.3);
  at(G([k.cyl(3.7,.35,NI)],[k.cyl(3,.3,PANEL),0,0,.3],[screw(2.6,SIL,1.1),0,0,.35]),447,291);
  k.part('hdmi',at(hdmi(16.1,6.7),446,356));lab('HDMI',447,403,2.7);
  /* plate for a security wire, standing on edge, with its hole */
  {const s=k.shape(rc([[0,28.9],[8.6,28.9,1.6],[8.6,39.4,1.6],[0,39.4]])),h=new T.Path;h.absarc(4.6,34,1.9,0,PI*2);s.holes.push(h);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelEnabled:false,curveSegments:24}),STEEL);o.rotation.y=PI/2;const w=new T.Group;w.add(o);k.part('theft',put(w,-R(501,0)[0]-.8,0,Zp),{at:[0,34,-6],zoom:6,n:[.75,.15,-1],az:0})}
  /* service switch and the hole for the screw of the cable cover */
  k.part('service',at(G([k.ring(2.4,1.7,.4,'#3a3d40')],[k.cyl(1.7,.1,DEEP)],[k.cyl(.95,.6,'#26282a')]),597,241),{zoom:5});lab('SERVICE',596,206,2.8);
  k.part('covhole',at(G([k.ring(2.2,1.4,.5,NI)],[k.cyl(1.4,.1,DEEP)]),697,241),{zoom:5});
  /* BNC sockets on their plates; one screw between the first two, one beside the third */
  const bnc=()=>{const g=G([k.cyl(6,.8,NI)],[k.cyl(5.1,3.6,NI),0,0,.8],[k.ring(4.75,3.95,9,NI),0,0,4.4],[k.cyl(3.95,.4,'#efe9da'),0,0,4.5],[k.ring(3.3,2.5,7.2,NI),0,0,4.4],[k.cyl(2.5,6.2,'#efe9da'),0,0,4.4],[k.cyl(.7,.9,GOLD),0,0,10.4]);for(const s of [-1,1]){const c=k.cyl(1,1.2,NI,{seg:16});c.rotation.y=s*PI/2;k.put(g,c,s*4.6,0,11)}return g};
  at(k.ext(k.shape(rc([[-5.9,-4.9,1.6],[5.9,-4.9,1.6],[5.9,.5,.4],[10,.5,.4],[10,-4.9,1.6],[21.7,-4.9,1.6],[21.7,4.9,1.6],[-5.9,4.9,1.6]])),.5,NI,.1),576,346);
  at(k.ext(k.shape(rc([[-5.9,-4.9,1.6],[5.9,-4.9,1.6],[5.9,.8,.4],[9.8,.8,2],[9.8,6.4,2],[5.6,6.4,2],[4.4,4.9,1],[-5.9,4.9,1.6]])),.5,NI,.1),805,346);
  k.part('gl',at(bnc(),576,346));k.part('video',at(bnc(),690,346));k.part('sdi',at(bnc(),805,346));
  lab('G/L IN',563,284,2.6);lab('VIDEO OUT',690,284,2.6);lab('HD/SD',819,257,2.6);lab('SDI OUT',819,284,2.6);
  for(const [u,v] of [[633,318],[855,317]])at(G([k.cyl(2.8,.3,NI)],[screw(2.2,SIL,1)]),u,v,.6);
  /* 15-pin D-sub socket with its two hexagon posts */
  {const D=(w,h,t,r)=>[[-w/2,h/2,r],[w/2,h/2,r],[w/2-t,-h/2,r],[-w/2+t,-h/2,r]],g=G([k.ext(k.shape(rc([[-10.5,-6.2,.6],[10.5,-6.2,.6],[10.5,-3.4,.4],[13.6,-3.6,2.6],[16.4,0,3.4],[13.6,3.6,2.6],[10.5,3.4,.4],[10.5,6.2,.6],[-10.5,6.2,.6],[-10.5,3.4,.4],[-13.6,3.6,2.6],[-16.4,0,3.4],[-13.6,-3.6,2.6],[-10.5,-3.4,.4]])),.7,NI,.1)],[holed(D(16.4,8.4,1.5,2),[D(15.4,7.4,1.4,1.6)],5.4,NI),0,0,.7],[k.ext(k.shape(rc(D(15.2,7.2,1.4,1.6))),4.6,BLK,0),0,0,.7]);
   for(const [y,x0] of [[2.1,0],[0,-1.05],[-2.1,0]])for(let i=0;i<5;i++)k.put(g,G([k.ring(.62,.42,.12,GOLD)],[k.cyl(.42,.06,DEEP)]),(i-2)*2.1+x0,y,5.3);
   for(const x of [-12.8,12.8])k.put(g,G([k.cyl(2.75,3.4,NI,{seg:6})],[k.ring(1.75,1.2,.12,'#5d6365'),0,0,3.4],[k.cyl(1.2,.1,DEEP),0,0,3.4]),x,0,.7);
   k.part('analog',at(g,1005,335))}lab('HD/SD',1006,247,2.8);lab('ANALOG OUT',1005,272,2.8);
  /* 12 V socket and its polarity sign */
  k.part('dc',at(G([k.frame(12.3,13.2,1.4,.6,.4,'#26282a')],[rb(11.3,12.2,.9,.3,BLK,0)],[k.ring(3.7,3.1,1.3,'#2b2e31'),0,.7],[k.cyl(3.1,1,DEEP),0,.7],[k.cyl(1.2,1.6,NI),0,.7,.6]),1185,336));
  {const g=G([tx('12V',2.6),-3.3,0,.2],[tx('IN',2.6),4.4,0,.2],[rect(2.4,.3,.05,WH),.9,.5,.15]);for(const d of [-.9,0,.9])k.put(g,rect(.6,.3,.05,WH),.9+d,-.4,.15);at(g,1185,244,.1)}
  {const g=new T.Group;for(const x of [-3.5,3.5])k.put(g,k.ring(1.15,.9,.05,WH),x,0);k.put(g,k.ring(1.15,.9,.05,WH),0,0);k.put(g,k.cyl(.5,.05,WH),0,0);for(const x of [-1.75,1.75])k.put(g,rect(1.2,.22,.05,WH),x,0);k.put(g,rect(1.2,.22,.05,WH),-3.5,0);k.put(g,rect(1.2,.22,.05,WH),3.5,0);k.put(g,rect(.22,1.2,.05,WH),3.5,0);at(g,1185,268,.15)}
  /* cable clamp: a strap with its anchor under the 12 V socket */
  {const l=k.mesh(new T.TorusGeometry(4.6,.75,10,40),BLK);l.rotation.x=.25;k.part('clamp',at(G([k.cyl(2.6,1.2,BLK)],[k.box(1.6,3,3.4,BLK),0,1.6,2.2],[l,0,-1.6,4.2],[rb(6,4.6,3.6,.6,BLK),0,-7.6,2.6],[rb(2.4,6.3,.8,.3,DEEP,.1),7.1,0]),1185,428),{zoom:6})}
  /* ID switches, both down: CAM1 */
  {const g=G([k.frame(6.1,5.1,.5,.4,.3,'#4a4e50')],[rb(5.5,4.5,.2,.2,DEEP,0)]);for(const x of [-1.35,1.35]){k.put(g,rect(1.8,3.7,.3,'#26282a'),x,0,.1);k.put(g,rect(1.5,1.2,.9,'#cfd2d0'),x,-1.1,.2)}k.part('irid',at(g,1274.5,349.5),{zoom:5});lab('IR ID',1274,313,2.2)}
  /* small round and long holes near the lower edge */
  at(G([rb(3,2,.12,.95,DEEP,0)]),120,431);at(k.cyl(1,.12,DEEP),1275,431);
  /* square holes at both lower corners for the tabs of the cable cover */
  for(const u of [79,1318])k.part('sq',at(G([k.frame(2.6,5.4,.6,.4,.2,'#3a3d40')],[rect(1.8,4.6,.2,DEEP)]),u,452),{zoom:5});
  /* two notches in the lip above, and the two ribs beside them */
  for(const u of [410,985]){const [lx]=R(u,0),x=-lx,o=G([k.frame(9.6,3.8,6,.5,.6,BODY)],[rect(8.6,2.8,5.4,'#0b0c0d')]);k.put(f,o,lx,hoodY(x)-3.2,9.3)}
  for(const u of [482,912]){const [lx]=R(u,0);k.put(f,rb(3.5,3.6,8,1.2,PANEL,.1),lx,hoodY(-lx)-4.6,1)}}

 /* ================= turning part and arm ================= */
 let tiltG;const turn=new T.Group,TY=177.6;put(turn);const tp=(o,x=0,y=0,z=0)=>k.put(turn,o,x,y,z);
 const cone=y=>88-(y-56.1)*.0303;
 tp(lathe([[84.6,56],[88,56.1],[87.7,66.3],[86.9,67.2],[74.2,72.4],[50,73.4],[25,73.95],[.01,74.1]],BODY));
 {const w=y=>lerp(y,[[72.4,69.8],[74.5,66.4],[78.1,62],[85.9,57],[92,54.2],[98.7,52.3],[110.1,50.8],[128.4,47.8],[183.6,39.7]]);
  const I=[[553,1280],[500,1262],[430,1235],[375,1180],[345,1110],[337,1070],[338,975]].map(([u,v])=>[FX(u),FY(v)]),C=[[470,1325],[400,1322],[320,1290],[265,1230],[235,1150],[227,1070],[227,987]].map(([u,v])=>[FX(u),FY(v)]);
  /* smooth curves through the measured points */
  const cr=(l,n)=>{const c=new T.CatmullRomCurve3(l.map(p=>new T.Vector3(p[0],p[1],0)),false,'centripetal'),o=[],m=l.length-1;for(let i=0;i<=m*n;i++){const v=c.getPoint(i/(m*n));o.push([v.x,v.y])}return o};
  const i1=cr(I,4).map(([x,y])=>[x,y,w(y)]),zc=(x,y)=>Math.min(Math.sqrt(Math.max(0,cone(y)**2-x*x)),y>74.4?w(y):999),c1=cr(C,4).map(([x,y])=>[x,y,zc(x,y)]);
  const g=new T.Group,mz=([x,y,z])=>[x,y,-z],both=(rows,o={})=>{g.add(skin(rows,BODY,o));g.add(skin(rows.map(r=>r.map(mz)),BODY,{...o,flip:!o.flip}))};
  both(i1.map((p,i)=>[p,c1[i]]),{lim:.86});
  /* lower outside: follows the round shape of the turning part */
  const K=16;both(c1.map(([x,y,z])=>[[x,y,z],...Array.from({length:K},(_,i)=>{const s=z*(1-(i+1)/K);return [-Math.sqrt(cone(y)**2-s*s),y,s]})]),{lim:.8,flip:true});
  /* the arm above: two folds, a bulging outside and a round top */
  const y0=C.at(-1)[1],xI=FX(338),xc=FX(227),xm=FX(141),zm=y=>mix(39.8,32.1,(y-y0)/(TY-y0)),up=[];
  for(const y of [y0,125,142,160,TY])up.push([[xI,y,w(y)],[xc,y,w(y)],[xm,y,zm(y)]]);
  for(let i=1;i<=18;i++){const a=i/18*PI/2;up.push([[xI,TY+Math.sin(a)*40,Math.cos(a)*40],[xc,TY+Math.sin(a)*39.8,Math.cos(a)*39.8],[xm,TY+Math.sin(a)*32.1,Math.cos(a)*32.1]])}
  both(up.map(r=>[r[0],r[1]]),{lim:.93});both(up.map(r=>[r[1],r[2]]),{lim:.93});
  const X=y=>lerp(y,[[y0,FX(63)],[TY,FX(83)],[FY(350),FX(90)],[FY(285),FX(105)],[FY(233),FX(120)],[FY(180),xm]]);
  both(up.map(r=>{const [x,y,z]=r[2];return Array.from({length:11},(_,i)=>{const t=i/10;return [mix(X(y),x,(1-t)**2),y,z*(1-t)]})}),{lim:.8,flip:true});
  both([[[xc,y0,w(y0)],[xc,y0,zc(xc,y0)]],[[xm,y0,39.8],[-Math.sqrt(cone(y0)**2-39.8**2),y0,39.8]]]);
  /* inner side */
  const ins=[...i1,...up.slice(1).map(r=>r[0])];g.add(skin(ins.map(([x,y,z])=>[-1,-.5,0,.5,1].map(s=>[x,y,-s*z])),BODY,{lim:.9}));
  /* seams of the inner cover */
  const strip=([u,v])=>{const x=FX(u),y=FY(v);return [x,y]};
  for(const s of [1,-1]){const l=[[337,977],[254,983],[257,1070],[275,1150],[310,1220],[370,1280],[430,1303],[480,1312]].map(p=>{const [x,y]=strip(p),z=Math.min(w(y),y<74.4?Math.sqrt(Math.max(0,(74.2+(72.4-y)*2.4)**2-x*x)):99);return [x,y,s*(z+.12)]});g.add(tube(l,.2,SEAM,.1))}
  g.add(tube([[xI+.08,FY(977),-50],[xI+.08,FY(977),50]],.2,SEAM,0,2));
  for(const z of [-42,42]){const y=SY(1042),c=G([k.cyl(5.5,.3,SEAM)],[k.cyl(5,.6,BODY)],[k.box(3.2,1.6,.8,BODY),0,5.4,.3]);c.rotation.y=PI/2;c.rotation.z=0;k.put(g,c,-52,y,z)}
  {const c=k.cyl(24,1.6,DEEP);c.rotation.y=PI/2;k.put(g,c,xI-.2,TY,0)}
  tp(g);k.part('pan',g,{at:[-84,150,20],zoom:14,n:[-.7,.2,1]})}

 /* ================= camera head ================= */
 {const H=tiltG=new T.Group;tp(H,0,TY,0);
  const dome=[];for(let i=0;i<=8;i++){const t=i/8;dome.push([36*(1-t)+.01,-78.1-3.9*(1-(1-t)**2)])}
  const head=G([lz([[47.8,71.2],[48.5,71],[49.3,45],[49.9,18],[50,0],[49.8,-25],[49.3,-48],[48.5,-71],[47.7,-72],[36,-78.1]],BODY)],[lz(dome,BODY)]);
  const hub=k.cyl(40,50.7,BODY,{seg:96});hub.rotation.y=-PI/2;head.add(hub);
  /* seam halfway up both sides and across the back */
  const sd=s=>[[s*48.55,0,70.9],[s*49.35,0,45],[s*50.05,0,0],[s*49.35,0,-48],[s*48.55,0,-71],[s*47.7,0,-72.1],[s*36,0,-78.2]];
  head.add(tube([...sd(1),[24,0,-80.3],[12,0,-81.7],[0,0,-82.1],[-12,0,-81.7],[-24,0,-80.3],...sd(-1).reverse()],.3,SEAM,.02,220));
  H.add(head);k.part('head',head,{at:[49,10,-10],zoom:12,n:[.8,.2,.7]});
  const fr=new T.Group;fr.add(lz([[47.6,71],[47.6,72.2]],DEEP),lz([[47.6,72],[48.4,72.2],[48,80.6],[47.2,81.6],[45.4,82],[43.4,81.4],[42.8,80.6]],white?BODY:mt('#5f6367',{roughness:.45,metalness:.35})),lz([[42.8,80.8],[36.5,79.8],[28.2,77.6]],BLK));
  const st=[];for(let i=0;i<6;i++){const r=28.2-i*.62;st.push([r,77.6-i*1],[r-.5,77.4-i*1])}st.push([24.5,71.4],[23.5,70.6]);fr.add(lz(st,mt('#17181b',{roughness:.3})));
  for(const a of [30,150,270])k.put(fr,G([rect(2,1.4,.5,'#2b2d30')]),Math.cos(a*PI/180)*24.2,Math.sin(a*PI/180)*24.2,71.6);
  arcTx(fr,'Full HD 3MOS',39.2,90,2.8,80.9);arcTx(fr,'20x Optical Zoom',39.4,-27,2.6,80.9);arcTx(fr,'1:1.6-3.4 / 4.5-90 ASPH.',39.4,-151,2.5,80.9);
  k.put(fr,G([k.cyl(1.9,.5,SIL)],[screw(1.6,SIL,.5),0,0,.3]),0,-34,78.9);
  const cap=(r,a,m,z)=>{const g=k.mesh(new T.SphereGeometry(r,48,24,0,PI*2,0,a),m);g.geometry.rotateX(PI/2);return k.put(fr,g,0,0,z)};
  cap(42,.594,mt('#0d1a1c',{roughness:.03,metalness:.55,transparent:true,opacity:.6}),35.8);k.put(fr,k.cyl(23.5,.2,DEEP),0,0,46);fr.add(lz([[23.5,70.4],[21.5,64],[21.3,54],[16.5,53],[16.2,47]],mt('#101214',{roughness:.3})));cap(30,.58,mt('#3a2a30',{roughness:.05,metalness:.75}),22.6);k.put(fr,k.ring(16.4,15.2,.6,'#6b5a2c'),0,0,53);
  H.add(fr);k.part('lens',fr,{at:[0,0,82],zoom:9,az:-.35});
  /* tally lamp in the notch at the top of the front ring */
  k.part('tally',k.put(H,G([rb(3,4,9.6,1.2,MILK,.2)]),0,48.1,72.6),{zoom:5,n:[0,.6,1]})}

 /* ================= cable cover, supplied accessory ================= */
 {const g=new T.Group,E=[[89.7,-109.4],[89.2,-118],[88,-125.4],[84.5,-128.6],[77.5,-133.4],[64,-145],[50,-151.4],[32,-156.2],[15,-158.2],[0,-158.7]],low=z=>lerp(-z,[[109.4,2.8],[126,2.8],[127.2,20.6],[129.3,27],[135.8,33],[146,35.9],[158.7,38.4]]),hi=z=>lerp(-z,[[109.4,37.9],[111.6,38.6],[125,39.6],[145,41.2],[158.7,42.6]]);
  const cv=new T.CatmullRomCurve3(E.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal'),pt=[];for(let i=0;i<=40;i++){const v=cv.getPoint(i/40);pt.push([v.x,v.z])}
  const add=o=>g.add(o);
  for(const s of [1,-1]){const rim=pt.map(([x,z])=>{const y0=low(z),y1=Math.max(hi(z),y0+.5);return [0,.25,.5,.75,1].map(t=>[s*(x-(1-t)*0+(y1-mix(y0,y1,t))*.03*(x/90)),mix(y0,y1,t),z])});add(skin(rim,BODY,{lim:.8,flip:s>0}));
   const roof=pt.map(([x,z],i)=>{const t=i/40,lx=83.4*(1-t)**.92,e=[lx,hoodY(lx)+.15,hoodZ(lx)+.6],o=[x,hi(z),z];return [0,.25,.5,.75,1].map(u=>[s*mix(o[0],e[0],u),mix(o[1],e[1],u)+Math.sin(u*PI)*.5,mix(o[2],e[2],u)])});add(skin(roof,BODY,{lim:.8,flip:s>0}));
   add(k.put(new T.Group,k.box(1.6,5,5,BLK),s*86.2,6.5,-109))}
  /* post with the long screw in the middle */
  {const p=G([k.cyl(4,18.6,BODY)],[k.cyl(3.4,1,SIL),0,0,18.6],[screw(2.7,SIL,2.2),0,0,19.4],[k.box(5,9,14,BODY),0,5,10]);p.rotation.y=PI;k.put(g,p,0,35.8,Zp-1.4)}
  put(g);k.extra('cover',g);k.part('cover',g,{at:[0,42,-145],zoom:14,n:[0,.5,-1],az:.3})}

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
