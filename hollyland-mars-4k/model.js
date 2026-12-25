/* Hollyland Mars 4K transmitter and receiver, 115 x 65 x 32 mm without antennas (quick guide, PDF p. 12). Measured from the six views on PDF p. 6 (0.1383 mm per pixel at 783 dpi):
   front centre x 589, back centre x 1719, right side centre x 1120, left side centre x 378, y 992 is the middle. Colours and printing: product photos. 1 unit = 11 mm. */
function mars4kScreen(tx){return (c,W,H,s)=>{c.fillStyle='#000';c.fillRect(0,0,W,H);c.fillStyle='#fff';const q=W/494,F=(t,x,y,h,b,w)=>{c.font=(b?'900 ':'400 ')+h*q+'px Arial,Helvetica,sans-serif';c.textAlign='center';c.fillText(t,x*q,y*q,w&&w*q)},bars=(x)=>[12,28,52,70].forEach((h,i)=>c.fillRect((x+i*25)*q,(86-h)*q,13*q,h*q));
 if(tx){bars(17);bars(128);F('1',15,54,46);F('2',128,54,46)}else bars(17);
 c.beginPath();c.moveTo(296*q,24*q);c.lineTo(268*q,24*q);c.quadraticCurveTo(245*q,24*q,245*q,57*q);c.quadraticCurveTo(245*q,90*q,268*q,90*q);c.lineTo(296*q,90*q);c.fill();c.fillRect(303*q,35*q,37*q,44*q);c.fillStyle='#000';c.fillRect(309*q,44*q,25*q,9*q);c.fillRect(309*q,61*q,25*q,9*q);c.fillStyle='#fff';c.fillRect(376*q,29*q,92*q,57*q);c.fillRect(466*q,43*q,9*q,29*q);
 F('NO VIDEO',250,314,76);F('CH1',248,480,146,1);F('HLD_1234567',250,727,51);
 const A=[98,884],B=[76,956],C=[123,956];c.strokeStyle='#fff';c.lineWidth=6*q;c.beginPath();for(const p of [A,B,C,A])c.lineTo(p[0]*q,p[1]*q);c.stroke();for(const p of [A,B,C]){c.beginPath();c.arc(p[0]*q,p[1]*q,13*q,0,7);c.fill()}}}
function buildMars4k(k,id){
 const H=HL(k,1/11),T=k.T,m=H.m,S=.1383,tx=id=='tx',root=H.group(null),Pi=Math.PI,X=x=>(x-589)*S,Y=y=>(992-y)*S,B=x=>(x-1719)*S,D=12.05,P=(a,f=X)=>H.ccw(a.map(([x,y])=>[f(x),Y(y)]));
 const bd=()=>k.mat('#15181a',{roughness:.62}),dk=()=>k.mat('#0f1213',{roughness:.7}),blk='#060707',ink='#c3c8ca',lug=()=>k.mat('#1a1e20',{roughness:.6});
 const mir=a=>a.map(([x,y])=>[1178-x,y]);
 const W=[[422,611],[525,611],[533,620],[533,785],[495,815],[495,1200],[533,1232],[533,1400],[525,1408],[422,1408],[354,1352],[354,1262],[410,1215],[410,800],[354,755],[354,680]];
 /* two halves with an open strip between them, front and back; body in between */
 const wing=(a)=>H.loft([[0,P(a)],[.55,P(a)],[1.95,H.inset(P(a),1.4)]],bd())[0];
 for(const w of [W,mir(W)])H.put(root,wing(w),0,0,D-1.95);
 const body=[[422,612],[756,612],[824,680],[824,755],[812,766],[812,1250],[824,1262],[824,1352],[756,1408],[422,1408],[354,1352],[354,1262],[369,1249],[369,1182],[397,1152],[397,1024],[369,986],[369,768],[354,755],[354,680]];
 root.add(H.loft([[-10.1,P(body)],[10.1,P(body)],[10.9,H.inset(P(body),.5)]],bd())[0]);
 const BW=[...[[354,680],[422,612],[756,612],[824,680],[824,755],[768,800],[768,1215],[824,1262],[824,1352],[756,1408],[422,1408],[354,1352],[354,1262],[410,1215],[410,800],[354,755]]],nt=[[1650,600],[1788,600],[1788,630],[1772,716],[1666,716],[1650,630]];
 {const g=H.group(root,0,0,-10.1);g.rotation.y=Pi;const o=P(BW),i=H.inset(o,1.4);/* seen from behind; the outline is symmetric */const cut=(q,y0)=>q;g.add(H.loft([[0,o],[.55,o],[1.95,i]],bd())[0]);H.put(g,H.plate(P(nt.map(([x,y])=>[x,Math.max(y,622)]),B),.35,dk(),.1),0,0,1.8)}
 /* corner lugs next to the antennas */
 for(const s of [-1,1]){const g=H.plate(P([[357,672],[357,642],[390,577],[420,577],[427,586],[427,640],[400,672]].map(([x,y])=>[s<0?x:1178-x,y])),12,lug(),.5);H.put(root,g,0,0,-7);}
 /* front strip */
 {const f=H.group(root,0,0,10.9);for(const [y0,y1] of [[618,659],[1368,1408]])for(let i=0;i<4;i++)H.put(f,H.box(13*S,(y1-y0)*S,.9,.4,lug(),.2),X(551.5+i*25.2),Y((y0+y1)/2),0);
  const pn=P([[522,803],[552,803],[562,828],[616,828],[626,803],[656,803],[664,812],[664,1205],[656,1215],[626,1215],[616,1190],[562,1190],[552,1215],[522,1215],[514,1205],[514,812]]);f.add(H.plate(pn,.7,lug(),.25));
  const hole=H.group(f);for(const y of [879,1139]){H.put(hole,H.ring(1.5,1.05,.12,'#3a4043'),0,Y(y),.7);H.put(hole,H.cyl(1.05,.05,'#000000'),0,Y(y),.72)}
  if(!tx)for(const L of [[[640,872],[640,960],[545,1010],[545,1130]]])for(let i=0;i<3;i++){const z=k.mat('#7e8486',{metalness:.5,roughness:.4});}
  k.part('mount',hole,{zoom:8,n:[0,0,1]});
  const b=H.group(f,0,Y(1298));b.add(H.plate(H.ccw([[-6.4,5.3],[6.4,5.3],[7,4.7],[7,-4.7],[6.4,-5.3],[-6.4,-5.3],[-7,-4.7],[-7,4.7]]),.6,k.mat('#0a0b0b'),.2));H.put(b,H.box(12.6,9.2,.25,.7,k.mat(tx?'#6d0d12':'#0b2a78',{roughness:.5}),.08),0,0,.6);H.put(b,H.text('4K',5.4,'#ffffff',{weight:800}),0,.9,.92);H.put(b,H.text(tx?'TRANSMITTER':'RECEIVER',1.35,'#ffffff',{weight:700}),0,-3.2,.92);k.part('badge',b,{zoom:7,n:[0,0,1]})}
 const scr=(p,x,y,z)=>{const g=H.group(p,x,y,z);g.add(H.ring(3.65,2.3,.35,dk()));g.add(H.cyl(2.3,.1,'#050606'));g.add(H.cyl(1.7,.6,k.mat('#2b2f31',{metalness:.6,roughness:.4})));H.put(g,H.cyl(.95,.05,'#000000',{seg:6}),0,0,.6)};
 for(const x of [426,752])for(const y of [690,1318])scr(root,X(x),Y(y),D-.05);
 /* right side (+x): display, menu key, power, USB-C */
 {const f=H.face(root,'rear',30.84,0,0),q=(x,y)=>[(x-1120)*S,Y(y)];f.add(H.plate(H.rr(145*S,485*S,.9,0,Y(1007)),.35,dk(),.15));
  const d=H.group(f,...q(1119.5,858.5),.35);d.add(H.box(92*S,168*S,.3,.6,'#050606',.1));H.put(d,k.screen(m(11.2),m(11.2*1000/494),220,mars4kScreen(tx)),0,0,.33);k.part('lcd',d,{zoom:5.5,n:[0,0,1]});
  const r=H.group(f,...q(1115,1036),.35);r.add(H.box(66*S,66*S,.5,.9,lug(),.2));H.put(r,H.box(50*S,50*S,.1,.6,blk,.03),0,0,.5);const kc=H.box(45*S,45*S,1.3,.8,'#17191a',.3);H.put(r,kc,0,0,.5);for(let i=-2;i<3;i++)H.put(r,k.box(m(5),m(.35),m(.3),'#2c3032'),0,i*1.05,1.8);k.part('menu',r,{press:.02,zoom:5,n:[0,0,1]});
  const p=H.group(f,...q(1122,1186),.35);p.add(H.box(48*S,84*S,.4,.7,'#0a0b0b',.1));H.put(p,H.box(27*S,52*S,.1,1.8,'#000000',.02),0,0,.4);H.put(p,H.lathe([[0,0],[1.6,0],[1.5,1.6],[1,2.1],[0,2.2]],'#1d2021',20),0,1,.4);k.part('power',p,{zoom:5,n:[0,0,1]});
  const u=H.group(H.face(root,'rear',32.5,0,0),...q(1118,1300),0);{const c=H.usbc(72*S,29*S);c.rotation.z=Pi/2;u.add(c)}k.part('usbc',u,{zoom:5.5,n:[0,0,1]})}
 /* left side (-x): HDMI, SDI, DC */
 {const q=(x,y)=>[(x-378)*S,Y(y+479)],f=H.face(root,'front',-30.43,0,0),fr=H.face(root,'front',-26.55,0,0),o=H.face(root,'front',-32.5,0,0);
  f.add(H.plate(H.rr(145*S,230*S,.7,0,Y(882)),.3,dk(),.12));const h=H.group(f,...q(384,397),.3);{const c=H.hdmi(116*S,46*S);c.rotation.z=Pi/2;h.add(c)}k.part('hdmi',h,{zoom:6,n:[0,0,1]});
  const s=H.group(fr,...q(388,609),0);s.add(H.ring(60*S,47*S,.6,'#1c2022'));s.add(H.bncG(34*S*1.03,(397-356)*S));k.part('sdi',s,{zoom:6.5,n:[0,0,1]});
  const d=H.group(o,...q(377,828),0);d.add(H.ring(53*S,38*S,.4,'#1c2022'));d.add(H.dcl(28*S,2.2));k.part('dcin',d,{zoom:6,n:[0,0,1]});
  H.put(o,H.text(tx?'TX':'RX',5.2,ink,{weight:500}),(388-378)*S,Y(718),.05);const t=H.text(tx?'HDMI IN':'HDMI OUT',1.7,ink);t.rotation.z=-Pi/2;H.put(f,t,(428-378)*S,Y(876),.33);H.put(f,H.text(tx?'SDI IN':'SDI OUT',1.9,ink),.4,Y(1212),.05);H.put(o,H.text('6-16V-DC',1.6,ink),.2,Y(1376),.05)}
 /* top: antenna sockets */
 {const g=H.group(root),a=H.group(null);for(const x of [475,703]){const f=H.face(g,'top',X(x),Y(612),1.2);f.add(H.sma(3.1,34*S));const n=H.face(null,'top',X(x),Y(609),1.2);n.add(H.lathe([[0,0],[4.4,0],[4.9,1],[4.9,8.4],[5.3,9.4],[5.6,16],[6.9,19.4],[7,20],[7,38],[6.2,39.8],[4,40.5],[0,40.6]],k.mat('#0c0d0d',{roughness:.45}),44));H.put(n,H.cyl(7.06,.75,'#a10f16'),0,0,36.4);H.put(n,H.cyl(7.05,.2,'#050505'),0,0,21);a.add(n)}root.add(a);k.part('antsock',g,{zoom:8,n:[0,1,0]});k.extra('ant',a);k.part('antenna',a,{zoom:12,n:[0,1,0]})}
 /* back: battery plate */
 {const f=H.group(root,0,0,-D);f.rotation.y=Pi;const b=H.group(f),R=(x0,x1,y0,y1,d,r,mt,z=0,bv=.2)=>H.put(b,H.box((x1-x0)*S,(y1-y0)*S,d,r,mt,bv),B((x0+x1)/2),Y((y0+y1)/2),z);
  for(let i=0;i<11;i++){R(1596+i*23.4,1610+i*23.4,733,792,.06,.3,'#000000',0,.01);if(i<3||i>7)R(1596+i*23.4,1610+i*23.4,676,716,.06,.3,'#000000',0,.01)}
  for(let i=0;i<4;i++)R(1674+i*25.6,1687+i*25.6,620,665,.7,.4,lug(),.2);
  for(const s of [0,1]){const M=x=>s?3438-x:x;const rl=P([[1560,806],[1566,797],[1576,797],[1578,830],[1595,836],[1595,868],[1576,870],[1576,975],[1576,1098],[1595,1100],[1595,1136],[1576,1138],[1576,1306],[1560,1306]].map(([x,y])=>[M(x),y]),B);b.add(H.loft([[0,rl],[4.2,rl],[4.84,H.inset(rl,.4)]],bd())[0]);
   for(let i=0;i<3;i++)R(Math.min(M(1612+i*22),M(1625+i*22)),Math.max(M(1612+i*22),M(1625+i*22)),815,1262,2.6,.4,dk());for(const y of [862,993]){const c=H.group(b,B(M(1640)),Y(y),2.6);c.add(H.ring(1.9,1.2,.3,lug()));c.add(H.cyl(1.2,.05,'#000000'))}}
  {const c=H.group(b,B(1728),Y(1137),0);c.add(H.cyl(62*S,.1,'#040505'));c.add(H.ring(45*S,42*S,.5,'#1b1e20'))}
  for(let i=0;i<4;i++)R(1680+i*24,1692+i*24,1030,1262,2.6,.4,dk());
  const ft=P([[1560,1290],[1880,1290],[1880,1390],[1862,1408],[1578,1408],[1560,1390]],B);b.add(H.loft([[0,ft],[6.4,ft],[7.88,H.ccw(ft.map(([x,y])=>[x*.995,y>-42?y+0:y+3.4]))]],bd())[0]);for(let i=0;i<13;i++)R(1566+i*25,1579+i*25,1362,1404,.7,.4,dk(),7);
  for(const s of [0,1])R(s?1824:1580,s?1856:1612,1252,1306,3.4,1.8,lug(),0);
  for(const s of [0,1])R(s?1866:1546,s?1892:1572,1306,1306.1,.1,.1,blk);
  for(const [x,y] of [[1538,660],[1899,660],[1543,1362],[1894,1362]])scr(f,B(x),Y(y),0);
  const u=P([[1500,1005],[1508,998],[1560,978],[1576,978],[1576,1094],[1560,1094],[1508,1074],[1500,1067]],B);H.put(b,H.plate(u,6.4,lug(),.5),0,0,-3.4);H.put(b,H.cyl(4.4,2.6,'#0c0e0f'),B(1540),Y(1035),2.9);H.put(b,H.ring(4.7,4.3,.4,'#2a2f31'),B(1540),Y(1035),2.9);
  k.part('batt',b,{zoom:13,n:[0,0,1]});const v=H.group(f,B(1719),Y(735),.1);v.add(H.box(250*S,6*S,.02,.1,'#101314',.005));k.part('outlet',v,{zoom:9,n:[0,0,1]})}
 /* bottom */
 {const f=H.face(root,'bottom',0,Y(1408),0),g=H.group(f);g.add(H.ring(4.9,3.2,.15,'#0a0b0b'));g.add(H.cyl(3.15,.05,'#000000'));for(let r=0;r<3;r++)H.put(g,H.ring(3.2,2.75,.05,'#4a4f51'),0,0,.02+r*.03);for(const s of [-1,1])H.put(f,H.box(10.1,3.8,.12,.8,dk(),.05),s*11,0,0);k.part('thread',g,{zoom:7,n:[0,0,1]})}
 if(tx){const a=H.group(null,0,Y(1009),D-.4);a.add(H.loft([[0,H.rr(17,44,3)],[3.4,H.rr(17,44,3)],[4.7,H.rr(14.6,41.6,2.4)]],k.mat('#0f1112',{roughness:.6}))[0]);H.put(a,H.lathe([[0,0],[6.1,0],[6.1,5.4],[5.6,6],[1.5,6],[1.5,4.6],[0,4.6]],dk()),0,0,4.6);for(const s of [-1,1]){const q=H.group(a,0,s*18.2,4.5);q.add(H.cyl(2.6,6.4,k.mat('#c9cdcf',{metalness:.7,roughness:.35})));H.put(q,H.box(3.4,.7,.1,.1,'#33373a',.02),0,0,6.4)}root.add(a);k.extra('acc',a);k.part('expand',a,{zoom:8,n:[0,0,1]})}
}
