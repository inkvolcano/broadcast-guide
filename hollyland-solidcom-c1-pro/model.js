/* Solidcom C1 Pro Hub: 259.9 x 180.5 x 65.5 mm (user manual p. 21), 1 unit = 20 mm. Front and back measured from the vector drawings on pages 2 and 3
   (0.2631 and 0.2742 mm per pixel), depth from the side photo and the perspective drawings in the Hub8S and wired headset manuals. Headsets: ../hollyland-shared/headset.js */
function buildC1Pro(k,id){return id=='headset'?HLHeadset(k,{type:'single'}):id=='double'?HLHeadset(k,{type:'double'}):id=='wired'?HLHeadset(k,{type:'wired'}):hubC1(k)}
function hubC1(k){
 const H=HL(k,.05),T=k.T,S=.26306,X=p=>(p-903)*S,Y=p=>(868-p)*S,root=H.group(null),D=90.25,B=Y(981),ink='#dde2e4',Pi=Math.PI;
 const body=()=>k.mat('#12181a',{roughness:.55}),pan=()=>k.mat('#141617',{roughness:.7}),dk='#0b0d0e',blk='#070809';
 /* outline from above: x, z(front = +) */
 const half=[[112.5,D],[130,D-17.5],[130,D-33],[126.6,D-37],[126.6,-D+42],[130,-D+38],[130,-D+17.5],[112.5,-D]],O=H.ccw([...half,...half.slice().reverse().map(([x,z])=>[-x,z])].map(([x,z])=>[x,-z])),ins=d=>H.inset(O,d);
 const up=H.group(root,0,B,0);up.rotation.x=-Pi/2;/* local z = up, local y = -z */
 up.add(H.loft([[0,ins(5.2)],[5,O],[53.6,O],[53.6,ins(.7)],[54.3,ins(.7)],[54.3,O],[59.2,ins(5.3)]],body(),{front:false})[0]);
 const slot=s=>H.rr(46,82,1.5,s*82,38,2),slots=[slot(-1),slot(1)];
 {const g=H.plate(ins(5.2),9,body(),.1,slots);H.put(up,g,0,0,50.2)}
 {const a=[[110,D-14],[110,-D+10],[-110,-D+10],[-110,D-14]].map(([x,z])=>[x,-z]),g=H.plate(H.ccw(a),3.4,k.mat('#151b1d',{roughness:.6}),1.4,slots);H.put(up,g,0,0,59.2)}
 for(const s of [-1,1]){H.put(up,H.box(46,82,.6,.5,dk,.05),s*82,38,49.8)}
 /* NP-F slots: rails with hooks, contact pin, release button */
 {const g=H.group(up);for(const s of [-1,1]){const f=H.group(g,s*82,38,50.4);for(const q of [-1,1]){H.put(f,H.box(4,76,3.4,.5,'#121516',.2),q*18,0,0);for(const y of [-20,14]){H.put(f,H.box(5,8,4,.6,'#1a1e20',.3),q*17.4,y,3.2);H.put(f,H.box(8,6,1.6,.5,'#1a1e20',.2),q*15.6,y,7)}}
   for(const x of [-7.2,7.2]){const c=H.cyl(1.4,6,H.gold());c.rotation.x=Pi/2;H.put(f,c,x,40.5,5)}H.put(f,H.box(30,40,.5,1,'#0e1011',.1),0,-6,.2);
   const b=H.group(g,s*106,30,62.4);b.add(H.box(6.8,13,3.6,1,'#1c2123',.7));}k.part('npf',g,{zoom:15,n:[0,0,1]})}
 /* battery plate for V-mount or G-mount */
 {const g=H.group(up,-.5,0,62.6),z0=-63.3,z1=67.8,L=z1-z0,cy=(z0+z1)/2;H.put(g,H.box(85,L+4,1.4,4,'#0f1213',.4),0,cy,0);H.put(g,H.box(81.5,L,8.8,3,'#14181a',.8),0,cy,1.2);H.put(g,H.box(76,L-6,.6,2,'#101314',.1),0,cy,9.9);
  const top=10.4;for(const s of [-1,1])for(let j=0;j<4;j++)H.put(g,k.box(H.m(.35),H.m(100),H.m(.3),'#050606'),s*(27+j*1.1),cy-4,top+.05);
  H.put(g,H.box(46,14.6,11,1.6,'#121617',.6),3,z1-8,top-.5);H.put(g,H.box(38,5,2,.6,'#191e20',.3),3,z1-16,top);for(let j=0;j<5;j++)H.put(g,H.box(2.2,2.2,3,.2,H.gold(),.1),-9+j*6,z1-16.4,top+1.4);
  for(const [x,y,h] of [[-37.6,z0+6,5.6],[-37.6,20,6],[37.6,20,6],[-24,z0+4,5]])H.put(g,H.box(4,9,h+2,.8,'#171b1d',.6),x,y,top-1.5);
  /* V receiver */
  const v=H.group(g,3,-2,top);v.add(H.plate([[-19,14],[-8,16],[-5,-6],[5,-6],[8,16],[19,14],[12,-16],[-12,-16]],5.4,'#1b2022',.6));H.put(v,H.box(16,30,1,1,'#0b0d0e',.1),0,0,0);{const c=H.cyl(1.7,1.4,H.gold());H.put(v,c,0,-11,5.2);H.put(v,H.ring(3,2,.6,H.steel()),0,-11,5.2)}
  for(const [x,y] of [[-30,-46],[30,-46],[-30,8],[30,34],[-30,44]])H.put(g,H.cyl(3.6,.2,'#0c0f10'),x,y,top);H.put(g,H.box(17,24,.2,.6,'#0d1011',.03),-3,-42,top);
  const r=H.group(g,42,-22,3.4);{const c=H.cyl(1.8,7,H.steel());c.rotation.y=Pi/2;r.add(c)}H.put(r,H.box(6,12,7.4,1.4,'#1b2022',.7),7.6,0,-3.6);k.part('vlock',g,{zoom:14,n:[0,0,1]})}
 /* ---- front */
 const fr=H.group(root,0,0,D);{const w=(1320-486)*S,h=(953-785)*S,cy=Y(869),a=H.rr(w,h,3,0,cy),b=H.inset(a,.9);fr.add(H.plate(a,.5,'#1b2224',.15,[b]));fr.add(H.plate(b,.28,pan(),.05))}
 const txt=(g,s,h,x,y,z=.35,c=ink)=>H.put(g,H.text(s,h,c),x,y,z);
 {const g=H.group(fr,X(569),Y(869),.3),arc=(a0,a1)=>{const me=new T.Mesh(new T.RingGeometry(H.m(13.1),H.m(14.6),24,1,a0*Pi/180,(a1-a0)*Pi/180),new T.MeshBasicMaterial({color:'#eef1f2',toneMapped:false}));me.userData.ink=1;H.put(g,me,0,0,.06)};
  for(const [a,b] of [[231,234],[222,227],[212,218.5],[199,208],[182,195],[160,178],[133,156],[97,129],[52,93],[4,48],[-50,0]])arc(a,b);
  const n=H.group(g);n.add(H.cyl(11.5,1,dk));const cap=k.mat('#1b1d1e',{roughness:.6});n.add(H.lathe([[11.3,.4],[11.3,11],[10.6,11.8],[9.2,12],[9,11.2],[0,11.2]],cap,60));for(let i=0;i<60;i++){const t=i/60*Pi*2,b=k.box(H.m(.45),H.m(.6),H.m(9.6),'#101213');b.position.set(H.m(11.3*Math.cos(t)),H.m(11.3*Math.sin(t)),H.m(6));b.rotation.z=t;n.add(b)}
  const p=k.box(H.m(1.5),H.m(3.6),H.m(.4),'#d3332c');p.position.set(H.m(-5.1),H.m(-8.8),H.m(11.9));p.rotation.z=-30*Pi/180;n.add(p);k.part('vol',g,{zoom:8,n:[0,0,1]})}
 {const g=H.group(fr,X(781.5),Y(869),.3);g.add(H.box(195*S,148*S,.7,1.6,'#101213',.2));H.put(g,H.box(190*S,143*S,.3,1.2,'#040505',.05),0,0,.6);H.put(g,k.screen(H.m(183*S),H.m(137.6*S),640,(c,w,h,s)=>C1Screen.hub(c,w,h,s.hub)),0,0,.93);k.part('lcd',g,{zoom:8,n:[0,0,1]})}
 /* four direction keys around the round key */
 {const q=[[966,807],[971,809],[989,822],[991,827],[978,840],[974,843],[966,841]],R=[...q.map(([x,y])=>[x-965.5,825-y])],shp=[...R,...R.slice().reverse().map(([x,y])=>[-x,y])],rot=(l,a)=>l.map(([x,y])=>[(x*Math.cos(a)-y*Math.sin(a)),(x*Math.sin(a)+y*Math.cos(a))]);
  for(const [id,a,x,y] of [['up',0,965,825],['right',-Pi/2,1009,869],['down',Pi,965,913],['left',Pi/2,921,869]]){const g=H.group(fr,X(x),Y(y),.3);g.add(H.plate(H.ccw(rot(shp,a)).map(([x,y])=>[x*S,y*S]),1.7,blk,.4));const c=H.group(g,0,0,1.72);c.rotation.z=a;c.add(H.capsule(-1.5,-.9,0,.5,.24,.05,ink));c.add(H.capsule(1.5,-.9,0,.5,.24,.05,ink));k.part(id,g,{press:.04,zoom:6,n:[0,0,1]})}
  const g=H.group(fr,X(965),Y(869),.3);g.add(H.ring(5.1,4.7,.5,'#0d0f10'));g.add(H.lathe([[0,1.5],[3,1.55],[4.1,1.8],[4.6,1.5],[4.6,0]],'#1a1d1e'));k.part('ok',g,{press:.04,zoom:6,n:[0,0,1]})}
 const lit=(g,w,h,key,draw,r)=>{const t=k.screen(H.m(w),H.m(h),160,(c,W,HH,s)=>{const on=(s.hub||{})[key];c.clearRect(0,0,W,HH);c.fillStyle='#141617';c.fillRect(0,0,W,HH);c.fillStyle=on?'#ffb400':'#eceeee';c.fillRect(0,0,W,HH);draw(c,W,HH)});if(r)t.geometry=new T.CircleGeometry(H.m(w/2),48);return t};
 for(const [id,x,l] of [['ga',1078,'A'],['gb',1155,'B']]){const g=H.group(fr,X(x),Y(844.5),.3);g.add(H.box(52*S,33*S,1.6,.6,'#c9cdce',.2));H.put(g,lit(g,51*S,32*S,l.toLowerCase(),(c,w,h)=>{c.fillStyle='#222';c.font='500 '+h*.6+'px Barlow,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(l,w/2,h*.53)}),0,0,1.62);k.part(id,g,{press:.03,zoom:6,n:[0,0,1]})}
 txt(fr,'GROUP',1.9,X(1119),Y(871));for(const x of [1085.5,1152.5])H.put(fr,k.box(H.m(29*S),H.m(.28),H.m(.03),ink),X(x),Y(871),.33);
 {const g=H.group(fr,X(1116),Y(911.5),.3);g.add(H.ring(7.1,5.2,1.4,k.mat('#d5d9da',{metalness:.5,roughness:.35})));g.add(H.cyl(5.2,.3,'#0a0b0b'));H.put(g,H.ring(4.9,4.2,1,H.steel()),0,0,.1);H.put(g,H.cyl(3.7,.7,'#d9c79a'),0,0,.2);H.put(g,k.box(H.m(1.6),H.m(1),H.m(1),'#0a0b0b'),0,4.6,1);for(let j=0;j<8;j++){const t=(j+.5)/8*Pi*2;H.put(g,H.cyl(.36,.12,'#5a4310',{seg:10}),2.5*Math.cos(t),2.5*Math.sin(t),.9)}for(const y of [.85,-.85])H.put(g,H.cyl(.36,.12,'#5a4310',{seg:10}),0,y,.9);k.part('headset',g,{zoom:6,n:[0,0,1]});txt(fr,'HEADSET',1.9,X(1118),Y(944.5))}
 {const g=H.group(fr,X(1247),Y(844),.3);g.add(H.cyl(7.1,1.7,'#c9cdce'));H.put(g,lit(g,13.9,13.9,'ann',(c,w,h)=>{const u=w/54;c.strokeStyle='#1b1b1b';c.fillStyle='#1b1b1b';c.lineWidth=2*u;c.lineCap='round';c.beginPath();c.moveTo(27*u,18*u);c.lineTo(27*u,26*u);c.lineWidth=9*u;c.stroke();c.lineWidth=1.8*u;c.beginPath();c.arc(27*u,26*u,8*u,0,Pi);c.moveTo(27*u,34*u);c.lineTo(27*u,38*u);c.moveTo(22*u,38*u);c.lineTo(32*u,38*u);c.stroke()},1),0,0,1.72);k.part('announce',g,{press:.03,zoom:6,n:[0,0,1]});txt(fr,'ANNOUNCE',1.8,X(1249),Y(879))}
 {const g=H.usba(52*S,22*S);H.put(fr,g,X(1246.5),Y(912),.3);k.part('usb',g,{zoom:6,n:[0,0,1]});txt(fr,'USB',1.9,X(1249),Y(930.5))}
 /* ---- back */
 {const R=.27416,bk=H.face(root,'right',0,0,-D),x=p=>(p-1106)*R,y=p=>B+(1002-p)*R,box=(a,b,c,d)=>[(a+c)/2,(b+d)/2,(c-a)*R,(d-b)*R];
  {const a=H.rr((1503-709)*R,(972-818)*R,2.6,0,y(895)),b=H.inset(a,.9);bk.add(H.plate(a,.5,'#1b2224',.15,[b]));bk.add(H.plate(b,.28,pan(),.05))}
  const tnc=H.group(bk),ro=H.group(bk);for(const px of [758.5,1452.5]){const g=H.group(tnc,x(px),y(895),.2);g.add(H.box(72*R,72*R,.3,4,blk,.05));g.add(H.plate(H.rr(72*R,72*R,4),.8,'#101314',.2,[H.rr(62*R,62*R,3)]));H.put(g,H.lathe([[0,0],[5.4,0],[5.4,9],[4.2,9.4],[3.7,9.4],[3.7,3],[0,3]],k.mat('#b9ab7c',{metalness:.8,roughness:.35})),0,0,.2);H.put(g,H.cyl(.8,8,H.gold()),0,0,.3);txt(bk,'TNC',2.4,x(px),y(944));
   const a=H.group(ro,x(px),y(895),0),gl=()=>k.mat('#101213',{roughness:.5});a.add(H.lathe([[0,2],[7,2],[7.2,3],[7.2,12],[6.4,12.6],[6.4,17],[0,17]],gl()));for(let j=0;j<30;j++){const t=j/30*Pi*2,b=k.box(H.m(.4),H.m(.5),H.m(8),'#1b1e1f');b.position.set(H.m(7.2*Math.cos(t)),H.m(7.2*Math.sin(t)),H.m(7.4));b.rotation.z=t;a.add(b)}
   /* the folded-up rod: round foot, then a tapering blade */
   const up2=H.group(a,0,-9.6,23.5);up2.rotation.x=-Pi/2;H.put(a,H.box(9.4,9.4,8,2,gl(),.6),0,-1,14.5);{const c=H.cyl(1.4,14.6,'#2a2e30');c.rotation.y=Pi/2;H.put(a,c,-7.3,0,23)}
   const rd=(w,d)=>H.rr(w,d,Math.min(w,d)*.48,0,0,8),bl=(w,d)=>H.ccw([[-w/2,-d/2],[-w/2+w*.16,-d/2],[w/2-w*.16,-d/2],[w/2,-d/2],[w/2,d*.1],[w*.12,d/2],[-w*.12,d/2],[-w/2,d*.1]]);
   up2.add(H.loft([[0,H.inset(rd(14.2,14.2),1)],[1,rd(14.2,14.2)],[64,rd(14,14)]],gl())[0]);up2.add(H.loft([[64,bl(13.7,13.7)],[170,bl(10.6,13.2)],[181,bl(10,12.8).map(([a,b])=>[a,b,b<0?0:-11*(b>0?1:.0)])]],gl())[0])}
  k.part('tnc',tnc,{zoom:9,n:[0,0,1]});k.extra('rods',ro);k.part('rods',ro,{zoom:34,n:[0,0,1]});
  {const g=H.group(bk,x(842),y(869),.3);g.add(H.box(38*R,54*R,1.6,.8,'#0e1011',.3));const r=H.box(24*R,40*R,2.6,.5,'#1c2022',.3);r.rotation.x=.16;H.put(g,r,0,0,.4);k.part('power',g,{zoom:6,n:[0,0,1]});const t=H.text('ON/OFF',2.3,ink);t.rotation.z=Pi/2;H.put(bk,t,x(875),y(867),.35)}
  {const g=H.group(bk,x(841),y(932),.3);g.add(H.ring(6.4,3.6,.6,H.steel()));g.add(H.cyl(5.6,1.8,H.steel(),{seg:6}));H.put(g,H.ring(4.4,3.3,1.4,H.steel()),0,0,1.8);H.put(g,H.cyl(3.4,.1,'#030404'),0,0,1.85);H.put(g,H.cyl(.7,1.6,H.steel()),0,0,1.8);k.part('dc',g,{zoom:6,n:[0,0,1]});const t=H.text('POWER',2.3,ink);t.rotation.z=Pi/2;H.put(bk,t,x(875),y(930),.35)}
  for(const [id,px,n] of [['pgm',944.5,'PGM IN'],['w2',1074.5,'2 WIRE']]){const g=H.xlr3f(101*R,121*R,43*R);H.put(bk,g,x(px),y(901.5),.3);k.part(id,g,{zoom:7,n:[0,0,1]});txt(bk,n,2.3,x(px),y(828))}
  for(const [id,a,n] of [['lan',1163,'RJ45'],['lan',1243,'RJ45'],['w4',1323,'4 WIRE']]){const g=H.group(bk,x(a+30.5),y(858.5),.3),w=61*R,h=50*R;g.add(H.plate(H.rr(w,h,.4),1,k.mat('#c4c9ca',{metalness:.7,roughness:.35}),.1,[H.rr(w-2.4,h-2.4,.3)]));H.put(g,H.box(w-2.2,h-2.2,.3,.2,'#0b0c0d',.03),0,0,0);const o=[[-22,18],[22,18],[22,-14],[8,-14],[8,-20],[-8,-20],[-8,-14],[-22,-14]].map(([a,b])=>[a*R,-b*R]);H.put(g,H.plate(H.ccw(o),.25,'#26292b',.03),0,0,.3);H.put(g,H.plate(H.inset(H.ccw(o),.8),.1,'#010101',.02),0,0,.55);for(let i=0;i<8;i++)H.put(g,k.box(H.m(.45),H.m(2.6),H.m(.2),H.gold()),(i-3.5)*1.2,-3,.7);k.part(id,g,{zoom:id=='lan'?8:6,n:[0,0,1]});txt(bk,n,2.2,x(a+30.5),y(891))}
  {const g=H.usbc(35*R,12*R);H.put(bk,g,x(1355),y(933),.3);k.part('uac',g,{zoom:5.5,n:[0,0,1]});txt(bk,'USB-C',2.1,x(1354),y(947.5))}}
 /* ---- underside */
 {const f=H.face(root,'bottom',0,B,0);for(const s of [1,-1]){const l=[[108,D-7],[120,D-19],[120,D-31],[76,D-31],[66,D-40],[-66,D-40],[-76,D-31],[-120,D-31],[-120,D-19],[-108,D-7]].map(([x,z])=>[x,z*s]);f.add(H.plate(H.ccw(l),.8,k.mat('#0a0b0b',{roughness:.95}),.3))}
  for(const x of [-117,117]){const g=H.group(f,x,3,.1);g.add(H.ring(3.4,1.9,.6,'#0b0d0d'));g.add(H.cyl(1.9,.2,'#020202'));}
  H.put(f,H.box(56,34,.15,.8,'#0c0e0f',.03),0,3,.02);txt(f,'MODEL: Solidcom C1 Pro',2.4,0,3,.2)}
}
