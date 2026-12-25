/* 3D model of the LDK 4583 High-Speed HD Fiber base station. The drawings in its guide are the same as in the LDK 4582 guide. 1 unit = 30 mm.
   Sizes: drawing on page 78 (483 mm over the ears, 438 mm body, 88 mm high, 440 mm deep). Front: measured in the drawings on pages 27 and 28, boards on page 44; same front as the LDK 4502.
   Back: measured in the drawings on pages 67, 68 and 71. Front positions are mm from the left ear and from the top; back positions are pixels of the drawing on page 67 (3.5 px per mm). */
function LDK4583Model(k){
const S=k.scene,put=k.put,B='#2b2f33',B2='#212529',D='#151719',BK='#090a0b',G='#8d9496',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25});
const DZ=440/60,H=88/30;
put(S,k.box(438/30,H-.06,440/30-.1,B),0,0,0);
const line=(f,a,b,c,d,z=.02,w=.014,col=G)=>{const l=Math.hypot(c-a,d-b),m=k.box(l,w,.008,col);m.rotation.z=Math.atan2(d-b,c-a);put(f,m,(a+c)/2,(b+d)/2,z)};
const E3=k.group(S),KN='#0f1112';
/* ===== front ===== */
{const F=k.face(null,'left',0,0,DZ),x=m=>(m-241.5)/30,y=m=>(44-m)/30,P=(f,o,a,b,z=.03)=>put(f,o,x(a),y(b),z),pl=(f,a,b,c,d,z,t,m,r=.02)=>put(f,k.rbox((b-a)/30-.015,(d-c)/30-.015,t,r,m),x((a+b)/2),y((c+d)/2),z);
 for(const s of [-1,1]){const e=put(F,k.box(16/30,H,.12,B2),s*(241.5-8)/30,0,.04);put(F,k.box(20/30,H,.22,B),s*(241.5-26)/30,0,.04);for(const q of [-1,1])put(F,k.rbox(.36,.18,.02,.08,BK,0),s*(465/2)/30,q*(57/2)/30,.1)}
 pl(F,35.8,446.8,78.4,88,0,.08,B2);
 const clasp=(id,a,b,f=F)=>{const g=new k.T.Group;g.add(k.rbox((b-a)/30,8/30,.08,.02,G));const o=P(f,g,(a+b)/2,83.3,.08);if(id)k.part(id,o,{press:1,zoom:6})};
 clasp('f-clasp',139.9,155.6);clasp(null,256.5,272.2);clasp(null,365.7,381.4);
 const seg=()=>{const g=new k.T.Group;g.add(k.rbox(19/30,14/30,.03,.05,'#50575c'));put(g,k.rbox(16.5/30,11.5/30,.02,.03,BK),0,0,.03);const s=k.screen(.46,.3,200,(c,w,h)=>{c.fillStyle='#090a0b';c.fillRect(0,0,w,h);c.strokeStyle='#5a1a1a';c.lineWidth=h*.07;for(const o of [w*.1,w*.56]){const a=o,b=o+w*.32,t=h*.12,m=h*.5,l=h*.88;c.beginPath();for(const [p,q,r,u] of [[a,t,b,t],[a,m,b,m],[a,l,b,l],[a,t,a,l],[b,t,b,l]]){c.moveTo(p,q);c.lineTo(r,u)}c.stroke()}});put(g,s,0,0,.053);return g};
 /* left front cover (page 28) */
 {const C=new k.T.Group;put(F,C,0,0,0);pl(C,35.8,243.9,.8,78,0,.1,B);k.part('f-seg',P(C,seg(),52.7,30.7,.12),{zoom:6});k.extra('cover',C)}
 /* behind the cover: page 44, 3.6 px per mm, left ear at 155, top at 217 */
 {const I=new k.T.Group;put(F,I,0,0,0);k.extra('cover',I,true);
  const X=p=>x((p-155)/3.6),Y=p=>y((p-217)/3.557),R=(a,b,c,d,z,t,m,r=.015,f=I)=>put(f,k.rbox((b-a)/3.6/30,(d-c)/3.557/30,t,r,m),X((a+b)/2),Y((c+d)/2),z);
  R(278,1034,219,504,0,.02,BK,0);R(278,1034,219,245,.02,.12,B2);for(const a of [650,1023])R(a-2,a+2,255,489,.02,.2,G,0);
  const BL='#1b8fd0',GR='#1f9a4e',WH='#cfd4d5',row=(id,u,b,ej,chip)=>{const f=new k.T.Group;R(u,u+25,b-12,b+12,.02,.12,'#3a4045',.015,f);R(u+25,u+(ej?275:275),b+1,b+6,.02,.1,'#3b6b4a',0,f);
   if(ej){R(u+273,u+298,b-11,b+15,.02,.18,ej,.015,f);R(u+298,u+370,b-11,b+15,.02,.2,ej,.015,f)}if(chip)R(u+50,u+259,b-14,b+1,.02,.1,'#30363a',.015,f);I.add(f);if(id)k.part(id,f,{zoom:8})};
  const slot=b=>R(278,303,b-12,b+12,.02,.12,'#3a4045');slot(275);slot(397);
  row('b-data',278,336,WH);row('b-tx',278,457,BL,1);row('b-dig',650,275,BL,1);row('b-sync',650,336,GR,1);row('b-sd',650,397,GR,1);row('b-aud',650,457,WH,1);
  {const s2=seg();s2.scale.set(.98,1.05,1);k.part('f-seg',put(I,s2,X(343.5),Y(324.5),.14),{zoom:6})}
  {const g=new k.T.Group;g.add(k.rbox(.81,.38,.03,.03,'#9aa1a4'));const d=k.dsub(16.5/30,8/30,9);put(g,d,0,0,.02);for(const s of [-1,1])put(g,k.cyl(.035,.05,CH,{seg:10}),s*.33,0,.02);put(I,g,X(438),Y(324.5),.14)}
  {const r=new k.T.Group;r.add(k.rbox(52/3.6/30,.1,.1,.02,'#d5dadb'));for(const a of [-.065,.055])put(r,k.box(.012,.08,.01,D),a,0,.1);k.part('f-rot',put(I,r,X(529),Y(329),.14),{press:1,zoom:6})}}
 /* engineering intercom module (option) */
 {const M=k.group(E3);M.position.set(0,0,0);const f=k.face(M,'left',0,0,DZ);pl(f,244.2,284.6,.8,78,0,.1,B);
  const kn=(id,a,b,r,ri,ptr)=>{const g=new k.T.Group;g.add(k.cyl(r,.05,D));put(g,k.cyl(ri,.32,KN),0,0,.03);put(g,k.ring(ri,ri-.02,.01,G),0,0,.35);if(ptr){const m=k.box(.11,.018,.01,W);m.rotation.z=.7;put(g,m,.07,.05,.355)}k.part(id,P(f,g,a,b,.12),{turn:1,zoom:6})};
  kn('f-sel',254.2,17.4,.25,.235,1);kn('f-vol',254.2,34.5,.25,.2);
  [['Prod',10.3,-1],['Prog',15.2,0],['Cam+Floor',19.8,0],['Eng',24.8,1]].forEach(([n,q,s])=>{const L=(a,b,c,d)=>line(f,x(a),y(b),x(c),y(d),.125);if(s)L(259.6,q-s*2.2,262.3,q);else L(261.6,q,262.3,q);L(262.3,q,267,q);const t=k.text(n,{h:.058});put(f,t,x(269)+.02+n.length*.0145,y(q-.6),.125)});
  {const L=(a,b,c,d)=>line(f,x(a),y(b),x(c),y(d),.125,.018,W);L(267.3,34.8,274.9,34.8);L(274.9,34.8,274.9,29.6);L(274.9,29.6,267.3,34.8)}
  {const g=new k.T.Group,a=new k.T.Mesh(new k.T.TorusGeometry(.075,.01,6,20,Math.PI),k.mat(W));g.add(a);for(const s of [-1,1])put(g,k.box(.03,.09,.01,W),s*.075,-.04,0);const c=k.box(.05,.012,.01,W);put(g,c,.03,-.12,0);const e=k.box(.012,.05,.01,W);e.rotation.z=-.5;put(g,e,.065,-.1,0);P(f,g,277.3,43,.128)}
  {const g=new k.T.Group;g.add(k.ring(.5,.42,.07,CH));g.add(k.ring(.42,.36,.05,'#3a3f42'));put(g,k.cyl(.36,.045,BK),0,0,0);for(const [a,b] of [[-.055,.13],[.075,.135],[.155,0],[.075,-.135],[-.055,-.13]]){put(g,k.cyl(.042,.012,CH,{seg:14}),a,b,.044);put(g,k.cyl(.03,.012,'#000000',{seg:12}),a,b,.047)}put(g,k.rbox(.16,.36,.1,.07,CH),-.42,0,.03);k.part('f-hs',P(f,g,262,59.4,.12),{zoom:6})}}
 pl(F,244.2,284.6,.8,78,-.03,.03,BK,0);
 /* power unit with the lamps and the power switch */
 {const C=F;pl(C,284.9,446.6,.8,78,0,.1,B);P(C,k.text('Camera Base Station',{h:.115}),362.6,61.7,.125);
  const led=(id,a,c)=>k.part(id,P(C,k.cyl(.045,.03,c),a,34.5,.12),{zoom:6}),t=(s,a,b)=>P(C,k.text(s,{h:.058}),a,b,.125);
  led('f-comm',313.8,'#49c763');t('Camera',313.8,38.1);t('Communication',313.8,42);
  led('f-air',329.2,'#d8323a');led('f-air',344.5,'#e8b52c');line(C,x(331.8),y(34.5),x(341.9),y(34.5),.125);t('On Air',337,38.1);
  {const g=new k.T.Group;g.add(k.rbox(20.2/30,12.8/30,.03,.03,BK));const r=put(g,k.rbox(17/30,10.4/30,.09,.02,'#33383c'),0,0,.02);r.rotation.y=.12;put(g,k.box(.01,10/30,.005,G),0,0,.115);k.part('f-main',P(C,g,365.9,35.4,.12),{press:1,zoom:6})}
  led('f-ready',387.5,'#49c763');t('Base',387.5,38.1);t('Station',387.5,42);
  led('f-test',402.8,'#e8b52c');led('f-conn',417.9,'#49c763');line(C,x(405.4),y(34.5),x(415.3),y(34.5),.125);t('Camera',410.4,38.1);t('Test',402.8,42);t('Connected',418.5,42)}}
/* ===== back ===== */
{const R=k.face(null,'right',0,0,-DZ);
 /* power module: same drawing as on the LDK 4502, so the same pixel positions (3.335 px per mm) */
 {const x=p=>(p-818.5)/3.335/30,y=p=>(165-p)/3.477/30,F=(o,a,b,z=.05)=>put(R,o,x(a),y(b),z),L=(a,b,c,d)=>line(R,x(a),y(b),x(c),y(d),.056);
 F(k.rbox((495-88)/3.335/30-.02,H-.06,.05,.02,D),291.5,165,0);
 /* power module */
 {const g=new k.T.Group;g.add(k.rbox(.9,1.94,.04,.3,B));put(g,k.rbox(.75,.86,.06,.05,BK),0,.25,.03);put(g,k.rbox(.12,.26,.01,.01,'#c9cfd0'),0,.39,.09);put(g,k.text('230',{h:.085,color:'#111111'}),0,.39,.105).rotation.z=Math.PI/2;
  {const s=new k.T.Shape;s.moveTo(-.09,0);s.lineTo(.09,0);s.lineTo(0,.09);s.closePath();put(g,k.ext(s,.01,W,0),0,0,.092)}put(g,k.rbox(.2,.07,.04,.01,'#3a4045'),0,-.13,.08);
  put(g,k.rbox(.76,.5,.05,.08,BK),0,-.45,.03);for(const [a,b] of [[-.26,-.37],[.26,-.37],[0,-.49]])put(g,k.box(.06,.2,.2,CH),a,b,.08);for(const b of [.86,-.86])put(g,k.screw(.1),0,b,.045);k.part('r-ac',F(g,144,161,.05),{zoom:7})}
 {const g=new k.T.Group;g.add(k.rbox(.3,.8,.05,.03,CH));for(const b of [.26,-.26]){put(g,k.cyl(.11,.14,CH,{seg:6}),0,b,.05);put(g,k.cyl(.055,.2,CH),0,b,.05)}k.part('r-earth',F(g,210,141,.05),{zoom:7});
  const e=(a,b,r)=>{L(a,b-11,a,b);for(const [w,d] of [[14,0],[9,4],[4,8]])L(a-w,b+d,a+w,b+d);if(r)F(k.ring(.15,.138,.004,W),a,b,.056)};e(244,106);e(244,166,1)}
 for(const [r0,r1] of [[.93,1.03],[.6,.7],[.33,.42]])for(let i=0;i<4;i++){const s=new k.T.Shape,a0=i*Math.PI/2+.07,a1=a0+Math.PI/2-.14;s.absarc(0,0,r1,a0,a1,false);s.absarc(0,0,r0,a1,a0,true);s.closePath();F(k.ext(s,.02,BK,.004),380,170,.05)}
 }
 /* everything else: pixels of page 67 */
 const x=p=>(p-942)/3.5/30,y=p=>(200.5-p)/3.65/30,F=(o,a,b,z=.05)=>put(R,o,x(a),y(b),z),p=(id,o,a,b,q)=>k.part(id,F(o,a,b),q),t=(s,a,b,h=.075)=>F(k.text(s,{h}),a,b,.062),L=(a,b,c,d)=>line(R,x(a),y(b),x(c),y(d),.056);
 const pan=(a,b,m=D)=>F(k.rbox((b-a)/3.5/30-.02,H-.06,.05,.02,m),(a+b)/2,200.5,0);pan(602,924);pan(924,999);pan(999,1438);pan(1438,1708);
 for(const [a,b] of [[704,53],[857,53],[705,349],[858,349],[937,54],[938,347],[1012,54],[1353,53],[1014,349],[1354,349]])F(k.screw(.08),a,b,.05);
 /* in and out marks: a circle with an arrow */
 const mk=(a,b,out)=>{F(k.ring(.045,.034,.004,W),a,b,.056);L(a-11,b,a+(out?0:2),b);const s=new k.T.Shape,d=out?-1:1;s.moveTo(.035*d,0);s.lineTo(-.015*d,.024);s.lineTo(-.015*d,-.024);s.closePath();F(k.ext(s,.004,W,0),out?a-11:a,b,.058)};
 /* communication module */
 const ds=(n,male)=>{const g=new k.T.Group,a=n==15?1.02:.74;g.add(k.rbox(.4,a,.04,.07,CH));put(g,k.rbox(.27,a-.14,.1,.06,CH),0,0,.02);put(g,k.rbox(.22,a-.2,.03,.05,male?BK:'#1f2224'),0,0,.1);const u=(n+1)/2;for(let i=0;i<n;i++){const l=i<u;put(g,k.cyl(.018,male?.08:.008,male?k.mat('#d9b45a',{metalness:.8}):'#000000',{seg:8}),(l?-.045:.045)*(male?-1:1),((l?i:i-u+.5)-(u-1)/2)*(a-.28)/(u-1),male?.06:.131)}for(const s of [-1,1])put(g,k.cyl(.055,.09,CH,{seg:6}),0,s*(a/2+.08),0);return g};
 p('r-sign',ds(15,1),638,139,{zoom:6});p('r-icom',ds(15,0),703,139,{zoom:6});p('r-aux',ds(9,0),756,278,{zoom:6});t('Sign',621,217);t('I/Com',679,217);t('Aux',730,334);
 const bn=(id,a,b)=>{const g=k.bnc();g.scale.setScalar(.8);p(id,g,a,b,{zoom:7})};bn('r-d12',769,94);bn('r-d34',769,169);t('Digital Audio OUT',765,55,.06);t('1+2',733,76,.06);t('3+4',733,147,.06);L(733,60,733,70);L(733,82,733,141);
 const xl=()=>{const g=new k.T.Group;g.add(k.ring(.42,.36,.05,'#3a3f42'));g.add(k.ring(.36,.31,.1,CH));put(g,k.cyl(.31,.03,BK),0,0,0);for(const [a,b] of [[0,.14],[.14,0],[0,-.14]])put(g,k.cyl(.035,.16,CH,{seg:14}),a,b,.03);put(g,k.rbox(.17,.38,.09,.07,CH),-.38,0,.02);return g};
 p('r-a1',xl(),863,118,{zoom:6});p('r-a2',xl(),863,218,{zoom:6});for(const [a,b] of [[909,82],[818,155],[909,181],[818,254]])F(k.screw(.06),a,b,.05);t('1',800,125,.065);t('2',800,219,.065);t('Analog Audio OUT',832,276,.06);L(800,132,800,212);L(800,226,800,269);
 {const g=new k.T.Group;g.add(k.ring(.42,.36,.06,CH));put(g,k.cyl(.36,.04,BK),0,0,0);put(g,k.rbox(.32,.16,.08,.05,CH),0,.4,.02);const j=k.port(.3,.26,CH);put(g,j,0,-.06,.04);k.part('r-net',F(g,662,283,.05),{zoom:6});t('Network',636,334)}
 /* BNC connector board */
 const C=[1040,1117,1240,1320,1397],Rw=[88,161,235,309],ID=[['r-e1i','r-a','r-a','r-sd1','r-tpi'],['r-e1o','r-b','r-b','r-sd2','r-tpo'],['r-e2','r-c','r-c','r-cv','r-refi'],['r-e3','r-live','r-live','r-mon','r-refo']];
 Rw.forEach((b,i)=>C.forEach((a,j)=>bn(ID[i][j],a,b)));
 ['HD-SDI A','HD-SDI B','HD-SDI C','Live/Effect'].forEach((s,i)=>{t(s,1179,Rw[i]-6,.056);L(1157,Rw[i]+1,1202,Rw[i]+1)});
 [['EXT1',1015,125],['EXT2',1015,199],['EXT3',1015,272],['SD-SDI',1281,125],['CVBS+Text',1287,199],['Monitoring',1287,272],['TP',1368,125],['REF',1370,272]].forEach(([s,a,b])=>t(s,a,b,.056));
 for(const [a,b,c] of [[1028,1075,125],[1028,1075,199],[1028,1075,272],[1297,1354,125],[1310,1354,199],[1310,1354,272],[1377,1430,125],[1380,1430,272]])L(a,c,b,c);
 t('1',1353,119,.05);t('2',1353,131.5,.05);mk(1075,118.5,0);mk(1075,131.5,1);mk(1075,205.5,0);mk(1075,278.5,0);mk(1354,205.5,1);mk(1354,278.5,1);mk(1430,118.5,0);mk(1430,131.5,1);mk(1430,266,0);mk(1430,278.5,1);
 /* transmission module: slanted housing with the hybrid fiber connector */
 {const mm=v=>v/30,q=new k.T.Shape;q.moveTo(mm(154),0);q.lineTo(mm(154),mm(22));q.lineTo(mm(205),mm(44));q.lineTo(mm(216),0);q.closePath();
  /* the housing: width from the back view on page 67, depth (22 to 44 mm) from the dashed outline on page 78 */
  const hs=k.ext(q,2.0,B,.02),hg=new k.T.Group;hs.rotation.x=Math.PI/2;hs.position.y=1.0;hg.add(hs);put(R,hg,0,0,.03);
  for(const b of [134,266])F(k.box(.12,.3,.1,CH),1474,b,.1);
  const g=k.group(R,mm(179.5),y(197),.03+mm(33));g.rotation.y=-Math.atan2(22,51);put(g,k.cyl(.86,.05,D),0,0,.02);for(const [a,b] of [[-.42,.62],[.68,0],[-.42,-.62]])put(g,k.screw(.11),a,b,.07);put(g,k.rbox(1.0,1.02,.35,.45,B2),-.1,0,.05);
  const c=new k.T.Group;c.add(k.ring(.42,.34,.55,CH));put(c,k.cyl(.34,.3,BK),0,0,0);put(c,k.ring(.48,.42,.14,CH),0,0,.1);for(const [a,b,m] of [[0,.15,CH],[0,-.15,CH],[.15,0,'#d9b45a'],[-.15,0,'#d9b45a']])put(c,k.cyl(.05,.12,m,{seg:14}),a,b,.28);k.part('r-fib',put(g,c,-.2,0,.4),{zoom:7})}}
k.extra('eng',E3);
/* top, bottom and sides: the guide has only the outline from above */
put(k.face(null,'top',0,H/2-.02,0),k.text('Not confirmed: the guide shows\nonly the outline of this side',{h:.34,color:'#a8b0b2'}),0,0,.02);
}
