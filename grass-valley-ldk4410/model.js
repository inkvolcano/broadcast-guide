/* 3D model of the LDK 4410 3G Fiber base station. 1 unit = 30 mm.
   Sizes: drawing on page 79 (483 mm over the ears, 438 mm body, 88 mm high, 440 mm deep; only the front has ears). Front: measured in the drawings on pages 22 and 39.
   Back: measured in the drawings on pages 65, 66 and 68. Front positions below are mm from the left ear and from the top; back positions are pixels of the drawing (2.7 px per mm). */
function LDK4410Model(k){
const S=k.scene,put=k.put,B='#2b2f33',B2='#212529',D='#151719',BK='#090a0b',G='#8d9496',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25});
const DZ=440/60,H=88/30;
put(S,k.box(438/30,H-.06,440/30-.1,B),0,0,0);
const line=(f,a,b,c,d,z=.02,w=.014,col=G)=>{const l=Math.hypot(c-a,d-b),m=k.box(l,w,.008,col);m.rotation.z=Math.atan2(d-b,c-a);put(f,m,(a+c)/2,(b+d)/2,z)};
/* ===== front ===== */
{const F=k.face(null,'left',0,0,DZ),x=m=>(m-241.5)/30,y=m=>(44-m)/30,P=(f,o,a,b,z=.03)=>put(f,o,x(a),y(b),z);
 for(const s of [-1,1]){const e=put(F,k.box(17/30,H,.12,B2),s*(241.5-8.5)/30,0,.04);put(F,k.box(8/30,H,.3,B),s*(241.5-21)/30,0,.05);for(const q of [-1,1]){const h=k.rbox(.4,.21,.02,.1,BK,0);put(F,h,s*(465/2)/30,q*(57/2)/30,.1)}}
 put(F,k.box(433/30,2.6/30,.22,B2),0,y(1.3),.06);
 const cover=new k.T.Group;put(F,cover,0,0,0);
 /* the front comes off as one piece (page 22), with the green line and the display window */
 const L=k.group(cover,0,0,.12);put(L,k.rbox(63/30,85/30,.1,.03,B2),x(56.5),y(45.5),-.05);put(L,k.box(5.2/30,72/30,.03,k.mat('#3fae4a',{roughness:.3})),x(74.5),y(40),.05);
 /* the lamps and the mains switch */
 {const C=k.group(cover,0,0,.12);put(C,k.rbox(369/30,72/30,.1,.03,B2),x(272.5),y(39.5),-.05);put(C,k.rbox(369/30,11/30,.1,.03,B),x(272.5),y(81.5),-.05);
  for(const a of [143,377]){const s=new k.T.Shape;s.moveTo(-.3,.13);s.quadraticCurveTo(-.05,.12,.02,-.14);s.quadraticCurveTo(.05,-.2,.14,-.2);s.lineTo(.3,-.2);s.lineTo(.3,.2);s.lineTo(-.02,.18);s.closePath();k.part('f-clasp',put(C,k.ext(s,.12,G,.03),x(a),y(81),.05),{press:1})}
  const t=k.text('LDK CAMERA BASE STATION',{h:.07});P(C,t,358,11.5,.056);P(C,k.text('3G FIBER',{h:.105}),410,11.3,.056);
  const led=(id,a,b,c,s,yy=39,h=.055)=>{k.part(id,P(C,k.cyl(.045,.03,c),a,b,.05),{zoom:6});if(s)P(C,k.text(s,{h}),a,yy,.056)};
  led('f-comm',329.4,33.5,'#49c763','Camera\nCommunication');led('f-air',340.3,33.5,'#d8323a');led('f-air',351.2,33.5,'#e8b52c');P(C,k.text('On Air',{h:.055}),345.8,38,.056);line(C,x(342),y(33.5),x(349.5),y(33.5),.056);
  led('f-pow',373.7,22,'#49c763');P(C,k.text('Power On',{h:.055}),382.5,22,.056);
  {const g=new k.T.Group;g.add(k.rbox(18.5/30,12.6/30,.03,.04,BK));const r=put(g,k.rbox(16/30,10/30,.1,.03,'#33383c'),0,0,.02);r.rotation.y=.12;k.part('f-main',P(C,g,374,34,.05),{press:1,zoom:6});P(C,k.box(.025,.08,.006,W),361.5,33.5,.055);P(C,k.ring(.05,.037,.004,W),386.8,33.5,.055);P(C,k.text('Mains',{h:.055}),374,43,.056)}
  led('f-ready',396.5,33.5,'#49c763','Base\nStation\nReady',40);led('f-test',407.5,33.5,'#e8b52c','Test',38);led('f-conn',418.4,33.5,'#49c763','Connected',38,.045);line(C,x(404),y(41),x(422),y(41),.056);P(C,k.text('Camera',{h:.055}),413,43.5,.056)}
 k.extra('cover',cover);
 const seg=()=>{const g=new k.T.Group;g.add(k.rbox(19/30,14/30,.03,.05,'#50575c'));put(g,k.rbox(16.5/30,11.5/30,.02,.03,BK),0,0,.03);const s=k.screen(.46,.3,200,(c,w,h)=>{c.fillStyle='#090a0b';c.fillRect(0,0,w,h);c.strokeStyle='#5a1a1a';c.lineWidth=h*.07;for(const o of [w*.1,w*.56]){const a=o,b=o+w*.32,t=h*.12,m=h*.5,l=h*.88;c.beginPath();for(const [p,q,r,u] of [[a,t,b,t],[a,m,b,m],[a,l,b,l],[a,t,a,l],[b,t,b,l]]){c.moveTo(p,q);c.lineTo(r,u)}c.stroke()}});put(g,s,0,0,.053);return g};
 k.part('f-seg',put(L,seg(),x(40.7),y(33),.05),{zoom:6});
 /* behind the cover: pixels of the drawing on page 22, enlarged so that 483 mm = 1595 px; the ear starts at 15, the top is 388 */
 const I=new k.T.Group;put(F,I,0,0,0);k.extra('cover',I,true);
 const X=p=>x((p-15)/3.302),Y=p=>y((p-388)/3.46),R=(a,b,c,d,z,t,m,r=.02)=>put(I,k.rbox((b-a)/3.302/30,(d-c)/3.46/30,t,r,m),X((a+b)/2),Y((c+d)/2),z);
 R(110,1530,392,688,.02,.02,BK,0);
 for(const a of [495,882])R(a-3,a+3,426,670,.03,.3,G,0);
 for(const [u,w] of [[110,494],[497,882]])[453,513,579,641].forEach((b,i)=>{R(u+1,u+23,b-17,b+7,.03,.14,'#3a4045');R(u+23,w-103,b-2,b+2,.03,.1,'#3b6b4a',0);const c=u==110&&i==1?w-91:w-103;R(c,w-1,b-13,b+15,.03,.16,G);if(u==497)R(547,764,b-20,b-2,.03,.1,'#3a4045');else if(i==3)R(160,377,b-20,b-2,.03,.1,'#3a4045')});
 k.part('f-seg',put(I,seg(),X(176),Y(500),.12),{zoom:6});
 {const g=k.dsub(16.5/30,8.4/30,9);put(I,g,X(274.5),Y(499),.12)}
 {const r=new k.T.Group;r.add(k.rbox(52/3.302/30,11/3.46/30,.1,.02,'#d5dadb'));put(r,k.box(.03,.12,.02,D),0,0,.09);k.part('f-rot',put(I,r,X(369),Y(505),.12),{press:1,zoom:6})}
 R(1042,1520,397,685,.03,.1,'#3a4045');R(1102,1436,466,520,.13,.02,B2);R(1219,1271,487,515,.15,.02,D);R(1042,1520,576,578,.13,.01,G,0);R(1042,1520,633,635,.13,.01,G,0);R(1473,1493,649,684,.13,.04,W);R(1475,1491,663,673,.17,.03,BK)}
/* ===== back. px as on page 65 ===== */
{const R=k.face(null,'right',0,0,-DZ),x=p=>(p-1048)/2.7/30,y=p=>(803.5-p)/2.76/30,F=(o,a,b,z=.05)=>put(R,o,x(a),y(b),z),p=(id,o,a,b,q)=>k.part(id,F(o,a,b),q),t=(s,a,b,h=.075,o={})=>F(k.text(s,{h,...o}),a,b,.062);
 const pan=(a,b)=>F(k.rbox((b-a)/2.7/30-.02,H-.06,.05,.02,D),(a+b)/2,803.5,0);pan(440,787);pan(787,1035);pan(1035,1093);pan(1093,1431);pan(1431,1656);
 for(const [a,b] of [[498,690],[712,690],[498,913],[712,913],[866,690],[983,690],[866,913],[983,913],[1045,690],[1045,913],[1103,690],[1365,690],[1365,913]])F(k.screw(.07),a,b,.05);
 /* power supply unit */
 {const g=new k.T.Group;g.add(k.rbox(1.0,1.12,.05,.08,B));put(g,k.rbox(.72,.36,.04,.03,D),0,.31,.05);put(g,k.box(.5,.12,.03,'#3a4045'),0,.31,.09);put(g,k.rbox(.84,.62,.06,.06,BK),0,-.2,.04);for(const [a,b] of [[-.2,-.13],[.2,-.13],[0,-.27]])put(g,k.box(.07,.2,.22,CH),a,b,.08);k.part('r-ac',F(g,520,769,.05),{zoom:7})}
 {F(k.rbox(.96,.34,.05,.03,CH),501,853,.05);for(const a of [480,526]){const q=k.cyl(.13,.16,CH,{seg:6});F(q,a,853,.1);F(k.cyl(.06,.24,CH),a,853,.1)}
  const e=(a,b,c)=>{F(k.box(.014,.1,.006,W),a,b-3.5,.055);for(const [w,d] of c)F(k.box(w,.014,.006,W),a,b+d,.055)};e(480,889,[[.13,1],[.08,4],[.04,7]]);F(k.ring(.13,.118,.004,W),480,889,.055);e(526,889,[[.15,1]]);for(const d of [-5,0,5]){const l=k.box(.06,.012,.006,W);l.rotation.z=.8;F(l,526+d,893,.055)}}
 F(k.ring(.18,.13,.08,CH),583,878,.05);F(k.cyl(.13,.05,D),583,878,.05);F(k.box(.2,.03,.02,G),583,878,.1);
 for(const [r0,r1] of [[.95,1.04],[.72,.8],[.52,.6],[.3,.37]])for(let i=0;i<4;i++){const s=new k.T.Shape,a0=i*Math.PI/2+.1,a1=a0+Math.PI/2-.2;s.absarc(0,0,r1,a0,a1,false);s.absarc(0,0,r0,a1,a0,true);s.closePath();F(k.ext(s,.02,BK,.004),693,808,.05)}
 /* communication module */
 const ds=(n,male)=>{const g=new k.T.Group,a=n==15?1.02:.74;g.add(k.rbox(.4,a,.04,.07,CH));put(g,k.rbox(.27,a-.14,.1,.06,CH),0,0,.02);put(g,k.rbox(.22,a-.2,.03,.05,male?BK:'#1f2224'),0,0,.1);const u=(n+1)/2;for(let i=0;i<n;i++){const l=i<u;put(g,k.cyl(.018,male?.08:.008,male?k.mat('#d9b45a',{metalness:.8}):'#000000',{seg:8}),(l?-.045:.045)*(male?-1:1),((l?i:i-u+.5)-(u-1)/2)*(a-.28)/(u-1),male?.06:.131)}for(const s of [-1,1])put(g,k.cyl(.055,.09,CH,{seg:6}),0,s*(a/2+.08),0);return g};
 p('r-sign',ds(15,1),814.5,755,{zoom:6});p('r-icom',ds(15,0),865,755,{zoom:6});p('r-aux',ds(9,0),904.5,863,{zoom:6});t('Sign',814,824);t('I/Com',862,824);t('Aux',893,911);
 const bn=(id,a,b)=>{const g=k.bnc();g.scale.setScalar(.8);p(id,g,a,b,{zoom:7})};bn('r-d12',915,722);bn('r-d34',915,779);t('Digital Audio OUT',935,697,.06);t('1+2',893,713,.065);t('3+4',893,769,.065);
 const xl=()=>{const g=new k.T.Group;g.add(k.ring(.42,.36,.05,'#3a3f42'));g.add(k.ring(.36,.31,.1,CH));put(g,k.cyl(.31,.03,BK),0,0,0);for(const [a,b] of [[0,.14],[.14,0],[0,-.14]])put(g,k.cyl(.035,.16,CH,{seg:14}),a,b,.03);put(g,k.rbox(.17,.38,.09,.07,CH),-.38,0,.02);return g};
 p('r-a1',xl(),989,740,{zoom:6});p('r-a2',xl(),989,816,{zoom:6});t('1',938,752);t('2',938,826);t('Analog Audio OUT',986,868,.06);line(R,x(888),y(700),x(888),y(757),.056);line(R,x(938),y(760),x(938),y(818),.056);
 {const g=new k.T.Group;g.add(k.ring(.42,.36,.06,CH));put(g,k.cyl(.36,.04,BK),0,0,0);put(g,k.rbox(.32,.16,.08,.05,CH),0,.4,.02);const j=k.port(.3,.26,CH);put(g,j,0,-.06,.04);k.part('r-net',F(g,833,866,.05),{zoom:6});t('Network',833,911)}
 /* BNC connector board */
 const C=[1123,1183,1278,1339,1399],Rw=[716,772,829,887],ID=[['r-e1','r-a','r-a','r-sd1','r-tp'],['r-e1','r-b','r-b','r-sd2','r-tp'],['r-e2','r-c','r-c','r-cv','r-ref'],['r-e3','r-live','r-live','r-mon','r-ref']];
 Rw.forEach((b,i)=>C.forEach((a,j)=>bn(ID[i][j],a,b)));
 ['HD-SDI A','HD-SDI B','HD-SDI C','Live/Effect'].forEach((s,i)=>t(s,1230.5,Rw[i],.062));
 [['EXT1',1118,744],['EXT2',1118,801],['EXT3',1118,858],['SD-SDI 1 2',1339,744],['CVBS+Text',1336,801],['Monitoring',1336,858],['TP',1392,744],['REF',1392,858]].forEach(([s,a,b])=>t(s,a,b,.06));
 for(const [a,b,c] of [[1112,1160,744],[1112,1160,801],[1112,1160,858],[1325,1366,744],[1335,1366,801],[1335,1366,858],[1386,1428,744],[1386,1428,858]])line(R,x(a),y(c-7),x(b),y(c-7),.056);
 /* transmission module: slanted housing with the hybrid fiber connector */
 {const mm=v=>v/30,q=new k.T.Shape;q.moveTo(mm(154),0);q.lineTo(mm(154),mm(22));q.lineTo(mm(205),mm(44));q.lineTo(mm(216),0);q.closePath();
  /* the housing: width from the back view on page 65, depth (22 to 44 mm) from the dashed outline on page 79 */
  const hs=k.ext(q,2.0,B,.02),hg=new k.T.Group;hs.rotation.x=Math.PI/2;hs.position.y=1.0;hg.add(hs);put(R,hg,0,0,.03);
  for(const b of [752,856])F(k.box(.12,.3,.1,CH),1459,b,.1);
  const g=k.group(R,mm(179.5),y(800),.03+mm(33));g.rotation.y=-Math.atan2(22,51);put(g,k.cyl(.86,.05,D),0,0,.02);for(const [a,b] of [[-.42,.62],[.68,0],[-.42,-.62]])put(g,k.screw(.11),a,b,.07);put(g,k.rbox(1.0,1.02,.35,.45,B2),-.1,0,.05);
  const c=new k.T.Group;c.add(k.ring(.42,.34,.55,CH));put(c,k.cyl(.34,.3,BK),0,0,0);put(c,k.ring(.48,.42,.14,CH),0,0,.1);for(const [a,b,m] of [[0,.15,CH],[0,-.15,CH],[.15,0,'#d9b45a'],[-.15,0,'#d9b45a']])put(c,k.cyl(.05,.12,m,{seg:14}),a,b,.28);k.part('r-fib',put(g,c,-.2,0,.4),{zoom:7})}}
/* top, bottom and sides: the guide has only the outline from above */
put(k.face(null,'top',0,H/2-.02,0),k.text('Not confirmed: the guide shows\nonly the outline of this side',{h:.34,color:'#a8b0b2'}),0,0,.02);
}
