/* 3D model shared by the Panasonic AW-UE20 and AW-HE20. The maker gives one drawing for both (cad_data/AW-UE20_HE20_cad.pdf, real size); colours and print come from the maker's product photos.
   Scale: 1 unit = 24 mm, built in millimetres. x to the right as seen from the front, y up from the bottom of the base, z towards the lens. Pan axis x = 0, z = 0; tilt axis y = 134.7.
   On the rear panel a runs to the right as seen from behind, b up. */
window.UE20_BUILD=k=>{
 const t=PAN_TOOLS(k,false),{T,mt,BODY,PANEL,BLK,GLOSS,DEEP,SEAM,SIL,NI,STEEL,GOLD,WH,RUB,skin,fan,lathe,rc,plate,rb,rect,holed,tube,G,tx,mix,lerp,screw,lz}=t;
 const PI=Math.PI,AX=134.7,M=new T.Group;M.scale.setScalar(1/24);M.position.set(0,-3.9,0);k.scene.add(M);
 const put=(o,x=0,y=0,z=0,g=M)=>k.put(g,o,x,y,z),hyp=(r,x)=>Math.sqrt(Math.max(0,r*r-x*x)),lin=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
 /* flat work seen from below (x to the right, y to the front, z down) or from above (x to the left, y to the front, z up) */
 const flat=(down,y,g=M)=>{const o=new T.Group,m=new T.Matrix4;m.makeBasis(new T.Vector3(down?1:-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,down?-1:1,0));o.quaternion.setFromRotationMatrix(m);return k.put(g,o,0,y,0)};

 /* ================= base ================= */
 const PZ=-77.5,side=f=>{const a=[[mix(81.9,74.6,f),0],[mix(82.5,75.2,f),.6]];for(const y of [8,17,26,33.9])a.push([mix(lerp(y,[[.6,82.5],[33.9,80.5]]),lerp(y,[[.6,75.2],[33.9,73.4]]),f),y]);
   const z=-8.1-71.4*f,xe=f==0?77.4:z>-42.8?hyp(79.2,z):mix(66.9,63.1,(-42.8-z)/36.7),ye=37.3+1.7*Math.min(1,f*2.15),p=a.at(-1),q=[mix(80.3,72.7,f),mix(37,38.6,Math.min(1,f*1.6))];
   for(const s of [.15,.3,.45,.6,.75,.88,1])a.push([0,1].map(i=>(1-s)*(1-s)*p[i]+2*s*(1-s)*q[i]+s*s*[xe,ye][i]));return a};
 const zEnd=y=>-80.3+y*.055;
 {const col=[[77.6,37.3],[77.1,37.8],[76.4,38.6],[75.9,39.4],[75.6,40.3],[75.5,40.6],[71.7,40.65]];
  /* front half, a little past the middle */
  const b=Math.acos(-8.1/82.4),fr=[[81.9,0],[82.5,.6],[82,8],[81.5,17],[81,26],[80.8,33.9],[80.5,35.2],[79.7,36.3],[78.6,36.9],...col];
  put(skin(fr.map(([r,y])=>lin(-b,b,110).map(q=>[Math.sin(q)*r,y,Math.cos(q)*r])),BODY,{lim:.88}));
  /* rear part of the collar, standing on the flat deck */
  put(skin([[79.6,36.4],[79.3,37.6],[79,38.7],[78,39],...col.slice(2)].map(([r,y])=>lin(b,PI*2-b,72).map(q=>[Math.sin(q)*r,y,Math.cos(q)*r])),BODY,{lim:.88}));
  const st=lin(0,1,30).map(f=>side(f).map(([x,y])=>[x,y,f==1?zEnd(y):-8.1-71.4*f]));for(const s of [1,-1])put(skin(st.map(r=>r.map(([x,y,z])=>[s*x,y,z])),BODY,{lim:.86,flip:s<0}));
  /* small filler where the round front meets the straight sides */
  for(const s of [1,-1])put(skin([st[0].slice(-9).map(([x,y,z])=>[s*x,y,z]),st[0].slice(-9).map(([x,y,z])=>[s*(x-3),y-.2,z+2])],BODY,{flip:s>0}));
  const hood=x=>-83+3.7*(x/66)**2,dk=st.map(r=>{const [x,y,z]=r.at(-1);return lin(-x,x,40).map(v=>[v,y,z])}),lip=lin(-63.4,63.4,40).map(x=>[x,39,hood(x)]);dk.push(lip);
  put(skin(dk,BODY,{lim:.9,flip:true}));put(skin([lip,lip.map(([x,,z])=>[x,38.8,z-.1]),lip.map(([x,,z])=>[x,36.5,z-.1]),lip.map(([x])=>[x,36.2,PZ])],BODY,{lim:.8,flip:true}));
  for(const s of [1,-1]){const e=hood(63.4);put(skin([[[s*63.4,39,e],[s*64.8,38.85,-78]],[[s*63.4,36.5,e-.1],[s*64.8,36.15,-78]],[[s*63.4,36.2,PZ],[s*64.8,36.1,PZ]]],BODY,{flip:s>0}))}
  /* frame round the rear panel */
  const O=side(1),I=[[72.9,0],[72.87,.6],[72.4,8],[72,17],[71.5,26],[71.1,33.4],[70.7,34],[70,34.6],[69,35.2],[67.8,35.7],[66.4,36],[65.2,36.15],[64.3,36.2]];
  for(const s of [1,-1])put(skin(O.map(([x,y],i)=>[[s*x,y,zEnd(y)],[s*mix(x,I[i][0],.35),mix(y,I[i][1],.35),zEnd(y)-.5],[s*I[i][0],I[i][1],zEnd(y)+1],[s*I[i][0],I[i][1],PZ]]),BODY,{lim:.75,flip:s<0}));
  put(skin([lin(-64.3,64.3,2).map(x=>[x,36.2,-79]),lin(-64.3,64.3,2).map(x=>[x,36.2,PZ])],BODY));
  put(lathe([[71.7,40.4],[71.7,42.3]],DEEP));
  /* ventilation slots, two pairs on both sides */
  const wx=(z,y)=>{const f=(-8.1-z)/71.4;return mix(lerp(y,[[.6,82.5],[33.9,80.5]]),lerp(y,[[.6,75.2],[33.9,73.4]]),f)};
  for(const s of [1,-1]){const g=new T.Group;for(const y of [31.3,27.4,7.7,3.7]){const z0=-31.9,z1=-75.6,w=z0-z1,zc=(z0+z1)/2,o=G([rb(w,2.4,.06,.7,'#030304',0)],[rb(2.2,1.3,.1,.3,BODY,0),0,.62]);o.rotation.order='YXZ';o.rotation.y=s*(PI/2)+s*Math.atan((wx(z0,y)-wx(z1,y))/w);k.put(g,o,s*(wx(zc,y)+.04),y,zc)}k.part('vent',put(g),{zoom:9,n:[s,.1,-.2],at:[s*77,18,-54]})}
  const rad=y=>lerp(y,[[.6,82.5],[8,82],[17,81.5],[26,81],[33.9,80.8]]);
  /* dark window round the front, lamp and print */
  const [ze,y0,y1]=[40.8,8.5,19.8],c=(y0+y1)/2,w=(r0,h,m)=>{const a0=Math.asin(ze/rad(c)),rows=[];for(let i=0;i<=90;i++){const a=mix(a0,PI-a0,i/90),e=Math.min(a-a0,PI-a0-a)*82,d=e<1.6?1.6-Math.sqrt(Math.max(0,2.56-(1.6-e)**2)):0;rows.push([-1,1].map(v=>{const y=c+v*(h/2-d),r=rad(y)+r0;return [Math.cos(a)*r,y,Math.sin(a)*r]}))}return skin(rows,m,{flip:true})};
  put(w(.05,11.3,mt('#050506')));k.part('sensor',put(w(.14,10.5,GLOSS)),{at:[52,c,62],zoom:8,n:[.7,.1,.8]});
  const onr=(o,x,y,q=.3)=>{const a=Math.asin(x/82),r=rad(y)+q,g=G([o]);g.rotation.y=a;return put(g,Math.sin(a)*r,y,Math.cos(a)*r)};
  onr(tx('POWER',1.85),-7.2,16.6);onr(tx('STANDBY',1.85),8.4,16.6);k.part('lamp',onr(rb(9,2.1,.5,.4,mt('#63b010',{emissive:'#3f7a00',emissiveIntensity:.35}),.1),0,12.8,.1),{zoom:4.5});}

 /* ================= underside ================= */
 {const u=flat(true,.2),pc=(o,z,a,d=0)=>k.put(u,o,-a,z,d),e=lin(0,PI,60).map(q=>[Math.cos(q)*80.8,Math.sin(q)*80.8]);e.push([-80.6,-8],[-73.8,PZ+1],[73.8,PZ+1],[80.6,-8]);
  pc(k.ext(k.shape(e),.3,PANEL,0),0,0,-.3);
  const rim=[...lin(-PI/2-.098,PI/2+.098,80).map(q=>[Math.sin(q),Math.cos(q)])];put(skin([81.9,80.8].map(r=>rim.map(([x,z])=>[x*r,r>81?0:-.2,z*r])),BODY));for(const s of [1,-1])put(skin([[[s*81.5,0,-8],[s*74.6,0,-80]],[[s*80.4,-.2,-8],[s*73.6,-.2,-78]]],BODY));
  for(const p of [[47.9,50],[47.9,-50],[-52,50],[-52,-50]]){pc(k.ring(7.6,7.3,.06,'#33363a'),...p);pc(k.cyl(6.2,1.7,RUB,{top:6}),...p)}
  for(const [z,a,q] of [[35,-63,5.8],[35,63,5.8],[-49,-68.5,5.8],[-49,68.5,5.8],[-16.9,-32.4,4.9],[26.9,24.7,4.9]])pc(G([k.ring(q,q*.52,.06,'#0b0c0d')],[k.ring(q+.1,q-.15,.09,'#3a3d40')],[screw(2.4,SIL,.5)]),z,a);
  for(const p of [[0,78],[0,-78],[78,0],[-72,71.3],[-72,-71.3]])pc(G([k.ring(.9,.5,.1,STEEL)],[k.cyl(.5,.08,DEEP)]),...p);
  for(const [z,a,r] of [[9.5,-35.7,1.6],[-18,31.1,1]])pc(G([k.ring(r+.6,r,.2,STEEL)],[k.cyl(r,.08,DEEP)]),z,a);
  pc(k.cyl(2.1,.08,DEEP),13,0);
  const trip=()=>G([k.ring(4.2,3.2,.3,STEEL)],[k.ring(3.2,2.6,.12,'#5d6365')],[k.cyl(2.6,.08,DEEP)]);k.part('tripod',pc(trip(),0,0),{zoom:6});k.part('tripod',pc(trip(),-15,0),{zoom:6});
  /* the bars that the wire clips on to */
  for(const s of [1,-1])k.part('wire',pc(G([rb(10.5,5,.08,.8,DEEP,0)],[rect(6.4,1.6,.7,STEEL),0,0,.05]),0,s*15.2),{zoom:6});
  /* slots for the hooks of the mount bracket: angles as in the drawing, seen from below */
  const tp=(px,py)=>[-(py-907)*.09525,(913-px)*.09525];for(const [a,b] of [[[600,722],[715,607]],[[1236,727],[1273,887]],[[1250,1025],[1152,1178]],[[913,1270],[755,1228]]]){const p=tp(...a),q=tp(...b);let a0=Math.atan2(p[1],p[0]),a1=Math.atan2(q[1],q[0]);if(a1-a0>PI)a1-=2*PI;if(a0-a1>PI)a0-=2*PI;if(a0>a1)[a0,a1]=[a1,a0];
   const s=new T.Shape;s.absarc(0,0,36.2,a0,a1,false);s.absarc(0,0,32.4,a1,a0,true);k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false,curveSegments:16}),DEEP),0,0,0)}
  /* tab with the hole for the main unit mounting screw */
  const s=k.shape(rc([[5,0],[5,-14.5,5],[-5,-14.5,5],[-5,0]],10)),h=new T.Path;h.absarc(0,-9.5,2.25,0,PI*2);s.holes.push(h);k.part('m4',k.put(u,G([k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false,curveSegments:20}),STEEL)]),52,PZ,-1),{at:[0,-10,0],zoom:6,n:[0,-.45,-1]})}

 /* ================= rear panel ================= */
 {const f=k.face(M,'right',0,0,PZ);f.rotation.y=PI;const at=(o,a,b,z=0)=>k.put(f,o,a,b,z),lab=(s,a,b,h=1.75,o)=>at(tx(s,h,o),a,b,.12);
  at(plate([[-72.9,.2],[72.9,.2],[71.1,33.4,2],[70,34.6,2],[64.3,36.2],[-64.3,36.2],[-70,34.6,2],[-71.1,33.4,2]],1,PANEL,0),0,0,-1);
  /* network and serial sockets */
  const sock=(w,h,up,led)=>{const g=G([k.frame(w,h,1.3,.6,.5,SIL)],[rb(w-1.2,h-1.2,.2,.3,'#0b0c0d',0)]),s=up?1:-1;k.put(g,rect(12,6.4,.3,DEEP),0,-s*.9);k.put(g,rect(6.2,3,.3,DEEP),0,s*(h/2-2.6));for(let i=0;i<8;i++)k.put(g,rect(.5,3.2,.7,GOLD),(i-3.5)*1.02,-s*2.9,.1);if(!up)for(const x of [-1,1])k.put(g,rect(3.2,2.2,.9,SIL),x*(w/2-2.4),-h/2+1.6,.2);if(led)for(const [x,c] of [[-5.4,'#c9a02a'],[5.4,'#4c9a45']])k.put(g,rect(3.2,1.9,1,mt(c,{roughness:.3})),x,h/2-2,.2);return g};
  k.part('lan',at(sock(17,13.4,true,true),-60.1,19.7),{zoom:5.5});lab('LAN',-60.1,30.9);lab('LINK',-65.6,28.3);lab('ACT',-55,28.3);
  k.part('rs422',at(sock(16.4,12.5,false,false),-40.5,18.9),{zoom:5.5});lab('RS-422',-40.6,28.3);
  {const g=at(G([k.ext(k.shape(rc([[-13,-3.2,1],[13,-3.2,1],[13,3.2,1],[-13,3.2,1]])),.08,mt('#c9cecf',{roughness:.7}),0)],[tx('Do not connect PoE',2,{color:'#1c1e20'}),0,.2,.14],[rect(.4,2.8,.08,mt('#c9cecf')),5.3,4.3]),-46,8.6);k.part('poe',g,{zoom:6})}
  /* mini DIN sockets. The pin places follow the figure on page 22 of the operations manual. */
  const din=()=>{const g=G([k.ring(5.9,4.75,1.5,NI)],[k.cyl(4.75,.5,'#1b1c1f')]);for(const [x,y] of [[-2.7,0],[-.3,0],[2.7,0],[-1,2.3],[1.1,2.3],[-2.1,-2],[0,-2],[2.1,-2]])k.put(g,G([k.ring(.72,.5,.1,'#2c2e32')],[k.cyl(.5,.06,DEEP)]),x,y,.5);k.put(g,rect(1.8,.9,.2,DEEP),0,-3.8,.45);return g};
  k.part('rs232in',at(din(),-15.6,25.6),{zoom:5});lab('RS-232C IN',-15.7,33.7);k.part('rs232out',at(din(),32.2,25.6),{zoom:5});lab('RS-232C OUT',32.2,33.7);
  k.part('sensor2',at(G([k.cyl(2.45,.4,mt('#0a0708',{roughness:.12}))],[(o=>(o.scale.z=.45,o))(k.mesh(new T.SphereGeometry(2.3,28,16),mt('#120809',{roughness:.08,metalness:.2}))),0,0,.3]),3,26.4),{zoom:5});
  {const g=G([k.frame(6.1,9.1,.25,.12,.6,'#2a2c30')],[rb(5.9,8.9,.08,.5,DEEP,0)]);for(const x of [-1.25,1.25])k.put(g,rect(1.6,5.4,.12,'#1a1b1e'),x,-.1,.08),k.put(g,rb(1.35,3,.9,.2,WH,.12),x,-.9,.15);k.part('service',at(g,14.5,27),{zoom:5});lab('SERVICE',14.4,33.7);lab('ON',8.9,30.3);lab('OFF',8.2,24.3);lab('SW1',10.8,21.3);lab('SW2',18,21.3)}
  k.part('audio',at(G([k.ring(3.3,1.75,1.4,BLK)],[k.cyl(1.75,.12,DEEP)],[k.ring(1.75,1.5,.6,'#3c3f42')]),-3.2,16.5),{zoom:5});lab('AUDIO IN',-3.1,10.3,2);
  {const a=[[-7.9,3.1,.7],[7.9,3.1,.7],[7.9,-1.2,.7],[5.6,-3.1,.8],[-5.6,-3.1,.8],[-7.9,-1.2,.7]],b=a.map(([x,y,r])=>[x*.91,y*.82,r]);k.part('hdmi',at(G([holed(a,[b],1.3,SIL)],[k.ext(k.shape(rc(b)),.1,DEEP,0)],[rect(10.6,1.2,1,'#2b2d31'),0,.2],[rect(9.6,.22,1.05,GOLD),0,-.4]),14.7,16.4),{zoom:5});lab('HDMI',14.7,10.4,2)}
  k.part('usb',at(G([k.frame(9.5,3.7,1.4,.5,1.8,SIL)],[rb(8.4,2.7,.12,1.3,DEEP,0)],[rb(6.2,.9,1,.3,'#26282a',.05)]),32.3,14.6),{zoom:5});
  {const g=new T.Group,ln=p=>k.put(g,tube(p.map(q=>[...q,0]),.13,WH,.02,12));ln([[-2.6,0],[2.4,0]]);ln([[-1.2,0],[-.3,1],[1,1]]);ln([[-.4,0],[.5,-1],[1.2,-1]]);k.put(g,k.cyl(.6,.08,WH),-2.9);k.put(g,k.cyl(.42,.08,WH),1.2,1);k.put(g,rect(.7,.7,.08,WH),1.5,-1);k.put(g,k.mesh(new T.ConeGeometry(.45,1,3),WH),2.9).rotation.z=-PI/2;at(g,32.2,10.5,.12)}
  {const g=G([k.cyl(5.8,1.6,NI)],[k.cyl(4.75,2.6,NI),0,0,1.2],[k.ring(4.75,4,9.2,NI),0,0,3.8],[k.ring(4,1.5,.4,'#a8976c'),0,0,3.8],[k.cyl(1.5,3.6,'#b9aa80'),0,0,3.8],[k.cyl(.5,4,GOLD),0,0,3.9],[k.cyl(2.7,1.1,NI),6.9,4.1],[k.box(5,3.4,1.1,NI),4.6,2.7,.55],[screw(2.2,SIL,.9),6.9,4.1,1.1]);for(const s of [-1,1]){const c=k.cyl(1,1,NI,{seg:16});c.rotation.y=s*PI/2;k.put(g,c,s*4.7,0,9.6)}k.part('sdi',at(g,46.3,17.6),{zoom:5});lab('3G SDI OUT',45.8,26)}
  k.part('dc',at(G([rb(12,12.8,1.6,.6,BLK,.5)],[k.ring(4.5,3.7,.12,'#26282b'),0,.8,1.6],[k.cyl(3.7,.1,DEEP),0,.8,1.6],[k.cyl(1.1,1.4,SIL,{top:.8}),0,.8,1.6]),62.5,19.2),{zoom:5});lab('DC IN',60.6,33.6);lab('12 V',59.7,30.9);
  {const g=G([tube([[-3.4,0,0],[3.4,0,0]],.12,WH)]);for(const [x,s] of [[-3.5,1],[0,0],[3.5,2]]){if(s){const q=k.frame(1.95,1.95,.1,.18,.1,WH);q.rotation.z=PI/4;k.put(g,rb(1.7,1.7,.06,.1,PANEL,0),x).rotation.z=PI/4;k.put(g,q,x);k.put(g,rect(1.1,.2,.1,WH),x);if(s==2)k.put(g,rect(.2,1.1,.1,WH),x)}else{k.put(g,k.cyl(1.1,.07,PANEL),x);k.put(g,k.ring(1.15,.93,.1,WH),x);k.put(g,k.cyl(.45,.1,WH),x)}}at(g,62.7,27.9,.1)}
  k.part('lock',at(G([k.frame(7.8,3.7,.12,.25,1,'#2a2c30')],[rb(7.4,3.3,.08,.9,DEEP,0)]),-23,9),{zoom:5});
  /* slotted tab */
  {const s=k.shape(rc([[-7.5,0],[7.5,0],[7.5,16,3],[-7.5,16,3]],8));s.holes.push(new T.Path(rc([[-5.1,8.4,1.2],[5.1,8.4,1.2],[5.1,13.8,1.2],[-5.1,13.8,1.2]]).map(p=>new T.Vector2(...p))));const o=k.mesh(new T.ExtrudeGeometry(s,{depth:1.2,bevelEnabled:false,curveSegments:16}),STEEL);o.rotation.x=PI/2;k.part('tab',at(G([o]),0,6.1),{at:[0,-.6,10],zoom:6})}
  k.part('cfix',at(G([k.cyl(1.7,.12,'#3a3d40')],[k.ring(1.7,1.2,.25,STEEL)],[k.cyl(1.2,.16,DEEP)]),60.6,6),{zoom:5});at(rect(1.3,5,.12,mt('#9aa0a2')),56,6);
  for(const p of [[-26.9,27.5],[67.9,6]])at(G([k.ring(3,2.5,.12,'#74797b')],[screw(2.4,SIL,1.2)]),...p);for(const p of [[66.9,31.8],[-68,3.5]])at(k.cyl(1.35,.3,mt('#b9bfc0',{roughness:.6})),...p);
  /* cable fixing bracket, supplied: shape from the drawing, screwed on at the bottom right */
  const c=G([k.ext(k.shape(rc([[-5.2,-2.5,.4],[-2.2,-2.9,1],[3.4,-3.2,1.5],[4.7,1,1.5],[5.2,3,.5],[5,8.8,.4],[-2.4,8.8,.4],[-4,2.6,.3],[-5.2,2.6,.4]])),1,STEEL,.1)],[screw(2.3,SIL,1.1),0,0,1.1],[k.box(1,6.2,17,STEEL),-2.6,6,9],[k.box(1,6.2,17,STEEL),5,6,9],[k.box(8.4,1,13,STEEL),1.2,8.6,11.5]);
  at(c,60.6,6,.2);k.extra('cable',c);k.part('cbracket',c,{at:[1,6,10],zoom:6})}

 /* ================= turning part ================= */
 const Y=h=>AX+h,R=h=>70.5+(2.2-Math.max(-89,h))*.0517;
 /* rows down the front: inner edge zi, fold A between front and bevel, fold B between bevel and side */
 const arch=lin(PI/2,Math.asin(2.2/25.95),16),rows=[];
 for(const q of arch){const s=Math.sin(q),c=Math.cos(q);rows.push({h:25.95*s,zi:25.95*c,A:[57.8,25*s+(q<.2?.1:0),25*c],B:[68.4+.1*c,16.6*s+(q<.2?.8:0),16.6*c]})}
 for(const [h,zi,ax,az,bx,bh] of [[-20,27.8,57.8,26.9,68.9,-20],[-40,29.5,57.8,28.6,69.3,-40],[-59.4,31.15,57.8,30.2,69.7,-59.4],[-61,31.3,57.8,30.35,69.7,-61],[-63,31.45,57.8,30.5,69.75,-63],[-65,31.6,57.8,30.7,69.8,-65],[-67,31.8,57.8,30.9,69.8,-67],[-68.4,32,57.8,31.1,69.8,-68.6],[-69.4,32.35,57.8,31.4,69.9,-70],[-71.8,33.4,57.4,32.4,69.7,-72.5],[-74.7,35.6,55.9,34.7,69.2,-75.6],[-77.2,38.6,53.2,38,67.5,-79],[-78.6,42.4,49.6,42,65,-82.8],[-79.5,48.3,42.7,48.2,59.5,-86.2]])rows.push({h,zi,A:[ax,h,az],B:[bx,bh]});
 for(const [z,bx,bh] of [[53,53,-87.6],[56,45.5,-88.1],[58.6,38,-88.4],[60.8,30,-88.6],[62.5,21.5,-88.8],[63.7,13,-88.95],[64.3,5,-89],[64.45,.01,-89]]){const h=-79.55-(z-48.3)*.046;rows.push({h,zi:z,A:[hyp(64.45,z),h,z],B:[bx,bh]})}
 for(const r of rows)r.B[2]??=hyp(R(r.B[1]),r.B[0]);
 const xo=h=>h>=-59.4?40.4:h>=-69.4?30.4+hyp(10,-59.4-h):0;
 {const g=new T.Group;put(g);const add=o=>(g.add(o),o),W=(x,h,z)=>[x,Y(h),z],flr=rows.findIndex(r=>r.h<=-69.4);
  for(const e of [1,-1]){/* e: front or rear */
   for(const s of [1,-1]){add(skin(rows.slice(0,flr+1).map(r=>lin(0,1,12).map(q=>{const x=mix(xo(r.h),r.A[0],q),v=Math.max(0,(x-40.4)/17.4);return W(s*x,mix(r.h,r.A[1],v),e*mix(r.zi,r.A[2],v))})),BODY,{lim:.93,flip:s*e<0}));
    /* bevel */
    add(skin(rows.map(r=>lin(0,1,4).map(q=>W(s*mix(r.A[0],r.B[0],q),mix(r.A[1],r.B[1],q),e*mix(r.A[2],r.B[2],q)))),BODY,{lim:.95,flip:s*e<0}))}
   add(skin(rows.slice(flr).map(r=>lin(-1,1,48).map(q=>W(q*r.A[0],mix(r.h,r.A[1],q*q),e*mix(r.zi,r.A[2],Math.max(0,(Math.abs(q)*r.A[0]-40.4)/17.4))))),BODY,{lim:.93,flip:e<0}))}
  /* outer sides */
  const xc=h=>lerp(h,[[2.2,70.5],[9.2,69.8],[13,69.2],[16.6,68.4]]);
  for(const s of [1,-1])add(skin(rows.map(({B:[x,h,z]})=>{if(h>2.3)return lin(0,1,40).map(q=>{const v=Math.cos(q*PI);return W(s*(x+(xc(h)-x)*(1-v*v)),h,z*v)});const r=R(h),a=Math.atan2(x,z);return lin(a,PI-a,40).map(q=>W(s*Math.sin(q)*r,h,Math.cos(q)*r))}),BODY,{lim:.9,flip:s<0}));
  add(lathe([[75.2,Y(-89)],[75.4,Y(-92.4)],[75.2,Y(-92.6)],[71.5,Y(-92.6)]],BODY));
  /* inside of the U: walls, round corners, floor */
  const wall=[...lin(Math.asin(2.2/25.95),PI-Math.asin(2.2/25.95),40).map(q=>[Math.cos(q)*25.95,Math.sin(q)*25.95]),[-31.15,-59.4],[31.15,-59.4]];
  for(const s of [1,-1]){add(fan([...wall,wall[0]].map(([z,h])=>W(s*40.4,h,z)),W(s*40.4,-10,0),BODY,s<0));add(skin(lin(0,PI/2,12).map(q=>{const h=-59.4-10*Math.sin(q),x=30.4+10*Math.cos(q),z=lerp(-h,[[59.4,31.15],[65,31.6],[69.4,32.35]]);return [W(s*x,h,-z),W(s*x,h,z)]}),BODY,{lim:.8,flip:s<0}))}
  add(skin([-30.4,30.4].map(x=>[W(x,-69.4,-32.35),W(x,-69.4,32.35)]),BODY,{flip:true}));
  /* joints of the front and rear cover */
  const sm=l=>add(tube(l,.14,SEAM,.02,90));for(const e of [1,-1])for(const s of [1,-1]){sm([[40.6,-59.2,31.2],[57.75,-59.2,30.25],[57.8,-64,30.7],[57.8,-68.4,31.15],[57.4,-71.8,32.5],[55.9,-74.7,34.8],[56.4,-79,40.1],[57,-83,44.6],[57.7,-87,48.2]].map(([x,h,z])=>W(s*x,h,e*(z+.1))));sm([[57.7,-87,48.2],[57.8,-92.5,48.5]].map(([x,h,z])=>W(s*x,h,e*z)))}
  /* the round spot in front of the lens; the drawing has one at the rear as well */
  for(const e of [1,-1]){const o=k.cyl(5,.12,mt('#24262a',{roughness:.35}));o.rotation.x=-PI/2+e*.046;const p=k.put(g,o,0,Y(-79.9)+.02,e*55.4);if(e>0)k.part('spot',p,{zoom:7,n:[0,1,.6]})}
  k.part('pan',g,{at:[0,Y(-75),58],zoom:15,n:[.6,.3,1]});}

 /* ================= camera head ================= */
 {const H=new T.Group;put(H,0,AX,0);const r=38.4,dp=z=>{const q=Math.abs(z);return q>42.5?r:q>22.3?r+(42.5-q)*.2574:43.6},zs=[47.6,47.3,42.5,36,29.7,22.3,10,0,-10,-22.3,-29.7,-36,-42.5,-52.6,-53];
  const ring=(z,q,d)=>lin(0,PI*2,120).map(a=>{const s=Math.sin(a);return [Math.cos(a)*q,s*(s<0?d:q),z]});
  const hd=G([skin(zs.map((z,i)=>{const e=i==0||i==zs.length-1?.4:0;return ring(z,r-e,dp(z)-e)}),BODY,{lim:.9,flip:true})],[lz([[37.8,48.6],[37.8,47.4]],DEEP)],[lz([[37.9,-52.9],[37.9,-53.6]],DEEP)],
   [lz([[37.8,-53.5],[38,-53.8],[32.6,-60.2],[32.2,-60.5],...lin(1,0,10).map(q=>[32.2*q,-63.2+2.7*q*q])],BODY,.9)],
   /* front ring with the black stepped mouth */
   [lz([[37.4,48.4],[38.1,48.5],[38.4,48.8],[38.4,55],[38,55.5],[35.2,55.5]],BODY,.8)]);
  /* round shoulders on the tilt axis */
  for(const s of [1,-1]){const o=G([k.cyl(26,9.6,BODY,{seg:96}),0,0,29],[k.cyl(25.6,.4,BODY,{seg:96}),0,0,38.6],[k.cyl(22.1,1.6,DEEP,{seg:72}),0,0,38.9]);o.rotation.y=s*PI/2;hd.add(o)}
  const sm=l=>hd.add(tube(l,.13,SEAM,.02,60));for(const s of [1,-1]){sm([[s*38.42,0,47.6],[s*38.42,0,26.4]]);sm([[s*38.42,0,-26.4],[s*38.42,0,-53]]);sm([[s*38,0,-53.8],[s*32.5,0,-60.4]])}sm(lin(-32.2,32.2,16).map(x=>[x,0,-63.25+2.7*(x/32.2)**2]));
  H.add(hd);k.part('head',hd,{at:[0,38,-10],zoom:12,n:[.5,.8,-.4]});
  const MB=mt('#0d0e10',{roughness:.42}),fr=new T.Group,st=[[35.2,55.45],[34.9,55.1],[33.2,54.3]];for(const [i,q] of [33,32.1,31.1,30.2,29.4,28.6,27.7,27].entries()){const z=54.2-i*.85;st.push([q,z],[q-.18,z-.55],[q-.5,z-.6])}st.push([26.4,46.8],[26.3,30]);fr.add(lz(st,MB,.8));
  const st2=[[26.3,42]];for(let i=0;i<7;i++){const q=25.6-i*1.05;st2.push([q,41.5-i*1.7],[q-.3,40.4-i*1.7])}st2.push([18.6,28.5],[17.6,28.2],[17.4,24]);fr.add(lz(st2,mt('#0b0c0e',{roughness:.35}),.8));
  const cap=(q,a,m,z)=>{const g=k.mesh(new T.SphereGeometry(q,56,28,0,PI*2,0,a),m);g.geometry.rotateX(PI/2);return k.put(fr,g,0,0,z)};
  k.put(fr,k.cyl(17.6,.3,DEEP),0,0,12);fr.add(lz([[17.4,24],[14.6,21.5],[14.2,16.5],[10.5,15.5],[10.2,12.5]],mt('#101114',{roughness:.3}),.8));k.put(fr,k.ring(10.4,9.7,.4,'#5c5240'),0,0,15.4);
  cap(30,.6,mt('#0b1517',{roughness:.02,metalness:.5,transparent:true,opacity:.5}),-3);cap(18,.52,mt('#2b1512',{roughness:.05,metalness:.75}),0);cap(9,.5,mt('#17324a',{roughness:.05,metalness:.8}),8);
  H.add(fr);k.part('lens',fr,{at:[0,0,52],zoom:9,az:-.3});
  /* tally lamp on top of the front ring */
  const s=k.ext(k.shape([[-4.5,-1.6],[4.5,-1.6],[4.5,1.2],[3.5,2.9],[-3.5,2.9],[-4.5,1.2]]),6,mt('#6f80d2',{roughness:.2,transparent:true,opacity:.92}),.3);k.part('tally',k.put(H,s,0,37.1,48.9),{zoom:5,n:[.2,.7,1]})}

 /* ================= mount bracket, supplied ================= */
 {const g=new T.Group,u=flat(false,-4.8,g),P=(px,py,q)=>[(px-881)*.10636,(880-py)*.10636,q],e=lin(PI,0,60).map(q=>[Math.cos(q)*81,Math.sin(q)*81]);
  e.push(P(1639,950),P(1580,1595,2.5),P(576,1595,1.5),P(576,1811),P(472,1811),P(472,1595,1.7),P(440,1595,1.7),P(440,1745,5),P(346,1745,5),P(346,1595,1.5),P(185,1595,2.5),P(181,1530),P(123,950));
  const s=k.shape(rc(e,8)),rd=(x,y,q)=>{const p=new T.Path;p.absarc(x,y,q,0,PI*2);s.holes.push(p)};for(const x of [-41.75,41.75])for(const y of [-23,23])rd(x,y,2.25);for(const x of [-13.5,13.5])for(const y of [-11.5,11.5])rd(x,y,2.1);rd(0,0,1.5);rd(-52,-87,1.7);rd(-38,-87,1.7);rd(20.9,77.4,2.4);
  k.put(u,k.mesh(new T.ExtrudeGeometry(s,{depth:1.5,bevelEnabled:false,curveSegments:20}),STEEL),0,0,0);
  for(const x of [-15.2,15.2])k.put(u,G([k.frame(10,8.4,.7,.8,.4,STEEL)],[k.box(8.6,2,.8,STEEL),0,0,1]),x,0,1.5);for(const x of [-43,-32.9])k.put(u,k.box(1.5,4.5,5,STEEL),x,-96.8,3.4);
  /* raised three-armed ring with the hooks that go into the camera */
  const car=[];for(const m of [0,120,240]){const L=(x,y,q)=>{const a=m*PI/180;return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),q]};car.push(L(37.5,-18,4),L(50.4,-18,1.5),L(50.4,-15.2,1.2));for(const q of lin(-17,17,8))car.push(L(51*Math.cos(q*PI/180),51*Math.sin(q*PI/180)));car.push(L(50.4,15.2,1.2),L(50.4,18,1.5),L(37.5,18,4));for(const q of lin(32,88,10))car.push(L(40*Math.cos(q*PI/180),40*Math.sin(q*PI/180)))}
  const cs=k.shape(rc(car,5)),c0=new T.Path;c0.absarc(0,0,24.4,0,PI*2);cs.holes.push(c0);const wins=[];for(const m of [0,120,240]){const a=m*PI/180,q=(x,y,w)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a),w];cs.holes.push(new T.Path(rc([q(32,-7.3,1.5),q(42,-7.3,1.5),q(42,7.3,1.5),q(32,7.3,1.5)]).map(p=>new T.Vector2(p[0],p[1]))));wins.push(a)}
  const CM=mt('#b6bbbd',{metalness:.8,roughness:.4});k.put(u,k.mesh(new T.ExtrudeGeometry(cs,{depth:1.5,bevelEnabled:false,curveSegments:24}),CM),0,0,3.1);for(const y of [-25,25])k.put(u,rb(8,4.2,3,.8,CM,.2),0,y,1.6);k.put(u,k.ring(26,24.4,1.7,CM),0,0,1.5);
  for(const a of wins){const h=G([k.box(1.5,11,3.9,CM),0,0,1.9],[k.box(4.4,11,1.2,CM),1.6,0,3.3]);h.rotation.z=a;k.put(u,h,33.6*Math.cos(a),33.6*Math.sin(a),4.5)}
  put(g);k.extra('bracket',g);k.part('bracket',g,{at:[0,-4,-60],zoom:15,n:[.35,.5,-.9]})}
};
