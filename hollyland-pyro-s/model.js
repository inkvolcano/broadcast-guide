/* Hollyland Pyro S transmitter and receiver, 112 x 71.2 x 34.1 mm without antennas (quick guide, PDF p. 19). Front: measured from the drawing on PDF p. 11 (0.1251 mm per pixel, centre x 735.5, y 937).
   Side and back: product photos, checked with the drawing on PDF p. 9. 1 unit = 12 mm. */
function pyroSScreen(tx){return (c,W,H)=>{const q=W/591,X=x=>(x-440)*q,Y=y=>(y-282)*q,ink='#e1e1e1',bg='#0d0d0d';c.fillStyle=bg;c.fillRect(0,0,W,H);
 const R=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();const a=X(x),b=Y(y),w1=w*q,h1=h*q,z=r*q;c.moveTo(a+z,b);c.arcTo(a+w1,b,a+w1,b+h1,z);c.arcTo(a+w1,b+h1,a,b+h1,z);c.arcTo(a,b+h1,a,b,z);c.arcTo(a,b,a+w1,b,z);c.fill()},F=(t,x,y,s,f=ink,b='600',al='center')=>{c.fillStyle=f;c.font=b+' '+s*q+'px Arial,Helvetica,sans-serif';c.textAlign=al;c.fillText(t,X(x),Y(y))};
 c.fillStyle=ink;c.fillRect(X(663),0,2*q,H);c.fillRect(X(664),Y(382),W,2*q);c.fillRect(X(664),Y(511),W,2*q);
 R(461,328,66,37,7,ink);R(464,331,60,31,5,bg);R(466,333,52,27,3,'#63c832');R(527,342,5,9,2,ink);R(577,319,55,55,9,tx?'#ea2a36':'#ea2a36');F('A',604.5,361,40,'#fff');
 R(462,413,56,55,9,ink);F('HD',490,451,29,bg);if(tx){R(577,413,55,55,9,ink);F('4',604.5,457,46,bg,'500')}else{F('1',583,440,24);[[592,14],[604,24],[615,36],[626,50]].forEach(([x,h])=>R(x-3,467-h,8,h,1,ink))}
 R(462,516,50,37,9,'#fff');R(511,524,16,22,2,'#fff');R(514,528,10,12,1,bg);R(472,528,3,14,1,bg);R(577,507,55,55,9,ink);F('R4',604.5,548,35,bg,'500');
 F('4K30',847,358,34,ink,'400');F('CH1',772,478,88,ink,'700');F('AUTO',968,477,33);F('HLD_1XXXXXX',850,560,33,ink,'400')}}
function buildPyroS(k,id){
 const H=HL(k,1/12),T=k.T,m=H.m,S=.1251,tx=id=='tx',root=H.group(null),Pi=Math.PI,X=x=>(x-735.5)*S,Y=y=>(937-y)*S,P=a=>H.ccw(a.map(([x,y])=>[X(x),Y(y)]));
 const bd=()=>k.mat('#151d1a',{roughness:.58}),dk=()=>k.mat('#0c100f',{roughness:.7}),lug=()=>k.mat('#1b2421',{roughness:.55}),blk='#050606',ink='#c3c8c6',col=k.mat(tx?'#8c0f14':'#0d4aa0',{roughness:.5});
 const O=[[330,678],[430,678],[455,697],[1016,697],[1041,678],[1141,678],[1183,716],[1183,785],[1164,805],[1164,1080],[1183,1106],[1183,1180],[1141,1222],[330,1222],[288,1180],[288,1140],[329,1098],[329,1000],[306,972],[306,805],[288,785],[288,716]],o=P(O);
 root.add(H.loft([[-11.6,H.inset(o,2.1)],[-9.4,o],[9.3,o],[11.35,H.inset(o,2.1)]],bd())[0]);
 for(const s of [-1,1]){const a=[[290,720],[288,693],[330,652],[398,652],[406,660],[406,690],[330,700],[300,730]].map(([x,y])=>[s<0?x:1471-x,y]);H.put(root,H.plate(P(a),9.5,lug(),.6),0,0,-4.8)}
 const scr=(p,x,y,z,r=2.5)=>{const g=H.group(p,x,y,z);g.add(H.ring(r*1.65,r*1.15,.3,dk()));g.add(H.ring(r,r*.62,.5,k.mat('#262e2c',{metalness:.5,roughness:.4})));g.add(H.cyl(r*.63,.35,blk));H.put(g,H.cyl(r*.35,.06,'#000000',{seg:6}),0,0,.35)};
 /* ---- front */
 {const up=[[351,761],[387,725],[437,725],[463,744],[1003,744],[1030,725],[1084,725],[1120,761],[1120,836],[1047,905],[980,905],[964,918],[506,918],[490,902],[420,902],[351,836]],lo=[[351,1068],[420,995],[490,995],[506,979],[964,979],[980,995],[1042,995],[1120,1070],[1120,1139],[1084,1174],[1034,1174],[1010,1156],[461,1156],[438,1174],[387,1174],[351,1139]];
  for(const w of [up,lo]){const p=P(w);H.put(root,H.loft([[-1,p],[.1,p],[1.6,H.inset(p,2.1)]],bd())[0],0,0,11.35)}
  const f=H.group(root,0,0,11.35);for(const x of [411,1060])for(const y of [785,1114])scr(f,X(x),Y(y),1.55);
  for(const [a,b,c,d] of [[327,741,350,718],[1121,718,1144,741],[327,1160,350,1183],[1144,1160,1121,1183]]){const g=H.group(f);const u=H.capsule(X(a),Y(b),X(c),Y(d),1.35,.2,dk());g.add(u);const v=H.capsule(X(a),Y(b),X(c),Y(d),.85,.3,col);g.add(v)}
  const oc=P([[601,859],[870,859],[914,899],[914,1003],[870,1041],[601,1041],[556,1003],[556,899]]),ic=P([[606,876],[863,876],[893,906],[893,996],[863,1025],[606,1025],[578,996],[578,906]]),d=H.group(f);d.add(H.loft([[0,oc],[1.4,oc],[2.1,ic]],lug())[0]);H.put(d,H.plate(ic,.15,k.mat('#070808',{roughness:.25}),.04),0,0,2.05);H.put(d,k.screen(m(34),m(18.3),592,pyroSScreen(tx)),0,Y(950.5),2.24);k.part('lcd',d,{zoom:6,n:[0,0,1]});
  const b=H.group(f,X(444),Y(950));b.add(H.plate(H.inset(P([[395,906],[493,906],[502,915],[502,985],[493,994],[395,994],[386,985],[386,915]].map(([x,y])=>[x+291.5,y-13])),0),1.5,dk(),.3));H.put(b,H.box(13.4,10,.25,1.2,col,.08),0,0,1.4);H.put(b,H.text('4K',5.4,'#f2f4f4',{w:700}),0,1.2,1.7);H.put(b,H.text(tx?'TRANSMITTER':'RECEIVER',1.35,'#f2f4f4',{w:700}),0,-3.2,1.7);k.part('badge',b,{zoom:6,n:[0,0,1]});
  const key=()=>k.mat('#212b28',{roughness:.7}),tri=(g,z,s)=>{const p=[[-1.5,-1.1],[1.5,-1.1],[0,1.5]];for(let i=0;i<3;i++){const a=p[i],c=p[(i+1)%3];const e=H.capsule(a[0],s*a[1],c[0],s*c[1],.1,.04,ink);e.position.z=m(z);g.add(e)}};
  for(const s of [1,-1]){const y=s>0?865:1034,sh=a=>P(a.map(([x,q])=>[x-1004.5+735.5,s*(q-865)+937])),h=H.group(f,X(1004.5),Y(y));h.add(H.plate(sh([[975,827],[1034,827],[1040,834],[1046,888],[1040,900],[968,900],[962,888],[969,834]]),1.5,dk(),.3));const g=H.group(h,0,0,1.4);g.add(H.plate(sh([[987,843],[1022,843],[1027,848],[1036,878],[1031,887],[978,887],[973,878],[982,848]]),1.1,key(),.35));tri(g,1.12,s);k.part(s>0?'up':'down',g,{press:.03,zoom:5,n:[0,0,1]})}
  {const h=H.group(f,X(1004.5),Y(950));h.add(H.box(8,7,1.2,1.2,dk(),.3));const g=H.group(h,0,0,1);g.add(H.box(6.6,5.7,1.1,1,key(),.35));const r=H.ring(2.3,2.05,.05,ink);H.put(g,r,0,0,1.08);k.part('menu',g,{press:.03,zoom:5,n:[0,0,1]})}
  H.put(root,k.box(m(40),m(.6),m(.3),dk()),0,Y(1203),10.4)}
 /* ---- left side (-x): HDMI and SDI */
 {const f=H.face(root,'front',-53.75,0,0),r=H.face(root,'front',-50.9,0,0),e=H.face(root,'front',-56.05,0,0);const h=H.group(f,.8,6.4);h.add(H.box(8,18.4,.15,1.2,dk(),.05));const c=H.hdmi(15.3,6);c.rotation.z=Pi/2;H.put(h,c,0,0,.1);k.part('hdmi',h,{zoom:6,n:[0,0,1]});const t=H.text(tx?'HDMI IN':'HDMI OUT',1.6,ink);t.rotation.z=-Pi/2;H.put(f,t,6.4,6.4,.05);
  const s=H.group(r,.9,-15.1);s.add(H.ring(8.1,5.9,.8,dk()));s.add(H.bncG(4.7,(329-290)*S));k.part('sdi',s,{zoom:6,n:[0,0,1]});H.put(e,H.text(tx?'SDI IN':'SDI OUT',1.7,ink),.4,-28.6,.05);H.put(e,H.text(tx?'TX':'RX',4.4,'#e6e9e8',{w:500}),0,23,.05)}
 /* ---- right side (+x): power, USB-C, DC */
 {const f=H.face(root,'rear',53.65,0,0);const s=H.group(f,-1,11.5);s.add(H.plate(H.rr(5,9.5,.5),.4,dk(),.1));H.put(s,H.box(2.4,6,.1,1.2,'#000000',.02),0,0,.4);H.put(s,H.lathe([[0,0],[1.1,0],[1,2],[.6,2.4],[0,2.45]],k.mat('#252d2b'),18),0,1.2,.35);k.part('power',s,{zoom:5,n:[0,0,1]});
  const u=H.group(f,-1,-.8);{u.add(H.box(5,10.6,.15,2.2,dk(),.05));const c=H.usbc(9,3.4);c.rotation.z=Pi/2;H.put(u,c,0,0,.1)}k.part('usbc',u,{zoom:5,n:[0,0,1]});
  const d=H.group(f,-1,-16.6);d.add(H.ring(6.8,4.9,.5,dk()));d.add(H.cyl(4.9,.2,'#090c0b'));H.put(d,H.dcl(4,2.1),0,0,.1);k.part('dcin',d,{zoom:6,n:[0,0,1]})}
 /* ---- top: antenna sockets, vents, antennas */
 {const f=H.face(root,'top',0,Y(697),0),g=H.group(f),a=H.group(null);for(const x of [503,735.5,967]){H.put(g,H.ring(4.6,3.9,.25,dk()),X(x),0,0);H.put(g,H.sma(3.1,4.6),X(x),0,0);const n=H.face(null,'top',X(x),Y(690),0),bk=k.mat('#0c0e0d',{roughness:.5}),q=[[34,0],[34,36],[37.5,38],[37.5,56],[48.5,86],[48.5,396],[42,408],[35,410],[0,410]];n.add(H.lathe([[0,0],...q.map(([r,z])=>[r*S,z*S])],bk,40));H.put(n,H.cyl(37.8*S,.35,'#050606'),0,0,40*S);H.put(n,H.cyl(48.8*S,.3,'#050606'),0,0,86*S);for(let i=0;i<8;i++){const w=i*Pi/4+Pi/8,z=H.cyl(.6,.3,'#050606',{seg:12});z.position.set(m(48*S*Math.cos(w)),m(48*S*Math.sin(w)),m(393*S));z.rotation.set(0,Pi/2,0);z.rotation.order='ZYX';z.rotation.z=w;n.add(z)}a.add(n)}
  root.add(a);k.part('antsock',g,{zoom:10,n:[0,1,0]});k.extra('ant',a);k.part('antenna',a,{zoom:15,n:[0,1,0]});
  const v=H.group(f);for(const s of [-1,1])for(let i=0;i<8;i++)H.put(v,H.box(1.1,8.5,.06,.4,'#000000',.01),s*14.5+(i-3.5)*1.9,0,0);k.part('outlet',v,{zoom:9,n:[0,1,0]})}
 /* ---- back, seen from behind; photo: 0.2066 mm per pixel, centre 1541, 272 */
 {const K=.2066,A=x=>(x-1541)*K,E=y=>(272-y)*K,f=H.group(root,0,0,-11.6);f.rotation.y=Pi;const b=H.group(f),R=(x0,x1,y0,y1,d,r,mt,z=0,bv=.2)=>H.put(b,H.box((x1-x0)*K,(y1-y0)*K,d,r,mt,bv),A((x0+x1)/2),E((y0+y1)/2),z);
  const fr=H.ccw([[1322,172],[1342,150],[1392,150],[1404,164],[1700,164],[1716,150],[1762,150],[1782,172],[1782,384],[1762,402],[1716,402],[1700,388],[1404,388],[1392,402],[1342,402],[1322,384]].map(([x,y])=>[A(x),E(y)]));b.add(H.loft([[-.6,fr],[.8,fr],[1.7,H.inset(fr,.9)]],bd())[0]);
  for(const [x,y] of [[1302,143],[1781,143],[1302,415],[1781,415]])scr(f,A(x),E(y),-.4,2.1);
  for(let i=0;i<13;i++){R(1330,1386,166+i*17,174+i*17,.1,.7,'#000000',1.65,.02)}
  R(1392,1716,176,382,.35,.6,dk(),1.6);
  for(const s of [0,1]){const M=y=>s?558-y:y,Q=(x0,x1,y0,y1,...r)=>R(x0,x1,Math.min(M(y0),M(y1)),Math.max(M(y0),M(y1)),...r);Q(1392,1720,181,189,3.8,.4,bd(),1.7);for(const [a,c] of [[1392,1430],[1552,1590]])Q(a,c,189,198,1.2,.3,bd(),4.3);Q(1404,1518,212,220,.5,.7,lug(),1.9);Q(1562,1606,212,220,.5,.7,lug(),1.9);const c=H.group(b,A(1540),E(M(224)),1.9);c.add(H.ring(1.2,.8,.4,lug()));c.add(H.cyl(.8,.05,'#000000'));Q(1404,1600,232,236,.4,.2,lug(),1.9);Q(1682,1718,196,203,1,.5,H.gold(),2.2)}
  R(1398,1595,249,318,.12,.5,'#101413',1.9,.04);
  {const c=H.group(b,A(1656),E(278),1.9);c.add(H.ring(48*K,45*K,.4,lug()));c.add(H.cyl(45*K,.1,dk()));for(let i=0;i<3;i++){const g=k.mesh(new T.RingGeometry(m(33*K),m(40*K),24,1,i*2*Pi/3+.3,1.5),k.mat('#000000'));H.put(c,g,0,0,.13)}}
  {const ft=H.ccw([[1720,168],[1762,168],[1776,180],[1776,376],[1762,388],[1720,388]].map(([x,y])=>[A(x),E(y)]));b.add(H.loft([[1.6,ft],[8.4,ft],[9.1,H.inset(ft,.6)]],bd())[0]);const s=H.face(b,'rear',A(1776),0,0);for(let i=0;i<10;i++){const z=H.box(4.6,1.5,.12,.6,'#000000',.02);s.add(z);z.position.set(m(-5.6),m((i-4.5)*3.9),m(.0))}}
  {const u=H.ccw([[1505,372],[1567,372],[1567,404],[1554,425],[1518,425],[1505,404]].map(([x,y])=>[A(x),E(y)]));H.put(b,H.plate(u,5.4,lug(),.5),0,0,-.6);H.put(b,H.ring(18*K,16.4*K,.4,'#2b3431'),A(1536),E(402),4.7);H.put(b,H.cyl(16.4*K,2.6,'#0a0d0c'),A(1536),E(402),4.7)}
  k.part('batt',b,{zoom:13,n:[0,0,1]})}
 /* ---- bottom */
 {const f=H.face(root,'bottom',0,Y(1222),0),g=H.group(f);g.add(H.ring(5,3.2,.15,'#0a0d0c'));g.add(H.cyl(3.15,.05,'#000000'));for(let r=0;r<3;r++)H.put(g,H.ring(3.2,2.75,.05,'#4a5150'),0,0,.02+r*.03);for(const s of [-1,1]){H.put(f,H.box(8.4,3.6,.1,1.7,dk(),.04),s*9.9,0,0);for(let i=0;i<10;i++){const z=H.box(1.1,8,.06,.4,'#000000',.01);z.rotation.z=-.25;H.put(f,z,s*(19+i*2.3),0,0)}}k.part('thread',g,{zoom:7,n:[0,0,1]})}
}
