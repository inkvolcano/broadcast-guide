/* 3D model of the LDK 4502 TriaxHD base station. 1 unit = 30 mm.
   Sizes: drawing on page 78 (483 mm over the ears, 438 mm body, 88 mm high, 440 mm deep). Front: measured in the drawings on pages 27 and 28, boards on page 46.
   Back: measured in the drawings on pages 69 and 70. Front positions are mm from the left ear and from the top; back positions are pixels of the drawing (3.335 px per mm). */
function LDK4502Model(k){
const S=k.scene,put=k.put,B='#2b2f33',B2='#212529',D='#151719',BK='#090a0b',G='#8d9496',W='#e9eceb',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25});
const DZ=440/60,H=88/30;
put(S,k.box(438/30,H-.06,440/30-.1,B),0,0,0);
const line=(f,a,b,c,d,z=.02,w=.014,col=G)=>{const l=Math.hypot(c-a,d-b),m=k.box(l,w,.008,col);m.rotation.z=Math.atan2(d-b,c-a);put(f,m,(a+c)/2,(b+d)/2,z)};
const E1=k.group(S),E2=k.group(S),E3=k.group(S),KN='#0f1112';
/* ===== front ===== */
{const F=k.face(null,'left',0,0,DZ),x=m=>(m-241.5)/30,y=m=>(44-m)/30,P=(f,o,a,b,z=.03)=>put(f,o,x(a),y(b),z),pl=(f,a,b,c,d,z,t,m,r=.02)=>put(f,k.rbox((b-a)/30-.015,(d-c)/30-.015,t,r,m),x((a+b)/2),y((c+d)/2),z);
 for(const s of [-1,1]){const e=put(F,k.box(16/30,H,.12,B2),s*(241.5-8)/30,0,.04);put(F,k.box(20/30,H,.22,B),s*(241.5-26)/30,0,.04);for(const q of [-1,1])put(F,k.rbox(.36,.18,.02,.08,BK,0),s*(465/2)/30,q*(57/2)/30,.1)}
 pl(F,35.8,446.8,78.4,88,0,.08,B2);
 const clasp=(id,a,b,f=F)=>{const g=new k.T.Group;g.add(k.rbox((b-a)/30,8/30,.08,.02,G));const o=P(f,g,(a+b)/2,83.3,.08);if(id)k.part(id,o,{press:1,zoom:6})};
 clasp('f-clasp',139.9,155.6);clasp(null,256.5,272.2);clasp(null,365.7,381.4);
 const seg=()=>{const g=new k.T.Group;g.add(k.rbox(19/30,14/30,.03,.05,'#50575c'));put(g,k.rbox(16.5/30,11.5/30,.02,.03,BK),0,0,.03);const s=k.screen(.46,.3,200,(c,w,h)=>{c.fillStyle='#090a0b';c.fillRect(0,0,w,h);c.strokeStyle='#5a1a1a';c.lineWidth=h*.07;for(const o of [w*.1,w*.56]){const a=o,b=o+w*.32,t=h*.12,m=h*.5,l=h*.88;c.beginPath();for(const [p,q,r,u] of [[a,t,b,t],[a,m,b,m],[a,l,b,l],[a,t,a,l],[b,t,b,l]]){c.moveTo(p,q);c.lineTo(r,u)}c.stroke()}});put(g,s,0,0,.053);return g};
 /* left front cover (page 28) */
 {const C=new k.T.Group;put(F,C,0,0,0);pl(C,35.8,243.9,.8,78,0,.1,B);k.part('f-seg',P(C,seg(),52.7,30.7,.12),{zoom:6});k.extra('cover',C)}
 /* behind the cover: page 46, 3.6 px per mm, left ear at 155, top at 217 */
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
/* ===== back. px as in the drawing on page 69 ===== */
{const R=k.face(null,'right',0,0,-DZ),x=p=>(p-818.5)/3.335/30,y=p=>(165-p)/3.477/30,on=e=>k.face(e,'right',0,0,-DZ),F=(o,a,b,z=.05,f=R)=>put(f,o,x(a),y(b),z),p=(id,o,a,b,q,f=R)=>k.part(id,F(o,a,b,.05,f),q),t=(s,a,b,h=.075,f=R)=>F(k.text(s,{h}),a,b,.062,f);
 const L=(a,b,c,d,f=R)=>line(f,x(a),y(b),x(c),y(d),.056),pan=(a,b,f=R,m=D)=>F(k.rbox((b-a)/3.335/30-.02,H-.06,.05,.02,m),(a+b)/2,165,0,f),scr=(a,b,f=R)=>F(k.screw(.08),a,b,.05,f);
 pan(88,495);pan(495,799);pan(799,874,R,BK);pan(874,950,R,BK);pan(950,1293);pan(1293,1549);
 for(const [a,b] of [[592,24],[738,24],[594,304],[739,304],[1041,24],[1211,24],[1043,304],[1213,304]])scr(a,b);
 /* in and out marks: a circle with an arrow */
 const mk=(a,b,out,f=R)=>{F(k.ring(.05,.038,.004,W),a,b,.056,f);L(a-11,b,a+(out?0:2),b,f);const s=new k.T.Shape,d=out?-1:1;s.moveTo(.035*d,0);s.lineTo(-.015*d,.024);s.lineTo(-.015*d,-.024);s.closePath();F(k.ext(s,.004,W,0),out?a-11:a,b,.058,f)};
 /* power module */
 {const g=new k.T.Group;g.add(k.rbox(.9,1.94,.04,.3,B));put(g,k.rbox(.75,.86,.06,.05,BK),0,.25,.03);put(g,k.rbox(.12,.26,.01,.01,'#c9cfd0'),0,.39,.09);put(g,k.text('230',{h:.085,color:'#111111'}),0,.39,.105).rotation.z=Math.PI/2;
  {const s=new k.T.Shape;s.moveTo(-.09,0);s.lineTo(.09,0);s.lineTo(0,.09);s.closePath();put(g,k.ext(s,.01,W,0),0,0,.092)}put(g,k.rbox(.2,.07,.04,.01,'#3a4045'),0,-.13,.08);
  put(g,k.rbox(.76,.5,.05,.08,BK),0,-.45,.03);for(const [a,b] of [[-.26,-.37],[.26,-.37],[0,-.49]])put(g,k.box(.06,.2,.2,CH),a,b,.08);for(const b of [.86,-.86])put(g,k.screw(.1),0,b,.045);k.part('r-ac',F(g,144,161,.05),{zoom:7})}
 {const g=new k.T.Group;g.add(k.rbox(.3,.8,.05,.03,CH));for(const b of [.26,-.26]){put(g,k.cyl(.11,.14,CH,{seg:6}),0,b,.05);put(g,k.cyl(.055,.2,CH),0,b,.05)}k.part('r-earth',F(g,210,141,.05),{zoom:7});
  const e=(a,b,r)=>{L(a,b-11,a,b);for(const [w,d] of [[14,0],[9,4],[4,8]])L(a-w,b+d,a+w,b+d);if(r)F(k.ring(.15,.138,.004,W),a,b,.056)};e(244,106);e(244,166,1)}
 for(const [r0,r1] of [[.93,1.03],[.6,.7],[.33,.42]])for(let i=0;i<4;i++){const s=new k.T.Shape,a0=i*Math.PI/2+.07,a1=a0+Math.PI/2-.14;s.absarc(0,0,r1,a0,a1,false);s.absarc(0,0,r0,a1,a0,true);s.closePath();F(k.ext(s,.02,BK,.004),380,170,.05)}
 /* communication module */
 const ds=(n,male)=>{const g=new k.T.Group,a=n==15?1.02:.74;g.add(k.rbox(.4,a,.04,.07,CH));put(g,k.rbox(.27,a-.14,.1,.06,CH),0,0,.02);put(g,k.rbox(.22,a-.2,.03,.05,male?BK:'#1f2224'),0,0,.1);const u=(n+1)/2;for(let i=0;i<n;i++){const l=i<u;put(g,k.cyl(.018,male?.08:.008,male?k.mat('#d9b45a',{metalness:.8}):'#000000',{seg:8}),(l?-.045:.045)*(male?-1:1),((l?i:i-u+.5)-(u-1)/2)*(a-.28)/(u-1),male?.06:.131)}for(const s of [-1,1])put(g,k.cyl(.055,.09,CH,{seg:6}),0,s*(a/2+.08),0);return g};
 p('r-sign',ds(15,1),715,93,{zoom:6});p('r-icom',ds(15,0),765,93,{zoom:6});p('r-aux',ds(9,0),654,254,{zoom:6});t('Sign',712,40);t('I / Com',764,40);t('Aux',690,254);
 {const g=ds(9,1);g.rotation.z=-Math.PI/2;p('r-232',g,727,190,{zoom:6});t('RS232',724,216)}
 const xl=()=>{const g=new k.T.Group;g.add(k.rbox(1.1,.9,.05,.08,B));put(g,k.ring(.43,.37,.1,CH),0,0,.03);put(g,k.ring(.37,.32,.1,'#3a3f42'),0,0,.03);put(g,k.cyl(.32,.02,BK),0,0,.05);for(const [a,b] of [[-.01,.14],[.16,-.02],[0,-.16]])put(g,k.cyl(.035,.16,CH,{seg:14}),a,b,.06);put(g,k.screw(.07),.42,.33,.05);put(g,k.screw(.07),-.42,-.33,.05);return g};
 p('r-a1',xl(),560,147,{zoom:6});p('r-a2',xl(),560,241,{zoom:6});t('1',621,163);t('2',621,227);t('Audio out',526,297);L(559,297,585,297);L(603,297,619,290);L(619,290,619,236);L(619,218,619,172);
 {const g=new k.T.Group;g.add(k.ring(.39,.33,.07,CH));put(g,k.cyl(.33,.05,BK),0,0,0);put(g,k.rbox(.32,.16,.09,.06,CH),0,.38,.02);const j=k.port(.3,.26,CH);put(g,j,0,-.05,.05);k.part('r-net',F(g,644,67,.05),{zoom:6});t('Network',642,115)}
 const bn=(id,a,b,f=R)=>{const g=k.bnc();g.scale.setScalar(.82);p(id,g,a,b,{zoom:7},f)};
 /* monitoring HD module (option) */
 {const f=on(E1);pan(799,874,f);scr(810,24,f);scr(813,304,f);t('Monitoring',847,24,.065,f);bn('r-mout',839,66,f);bn('r-min',839,132,f);mk(810,88,1,f);mk(810,108,0,f);L(803,98,862,98,f);
  const g=new k.T.Group;g.add(k.rbox(.29,.56,.04,.03,CH));put(g,k.rbox(.2,.42,.09,.05,CH),0,0,.02);put(g,k.rbox(.16,.36,.02,.04,'#1c2b57'),0,0,.105);for(let i=0;i<3;i++)for(let j=0;j<5;j++)put(g,k.cyl(.012,.004,'#000000',{seg:8}),(i-1)*.045,(j-2)*.062+(i==1?.02:0),.125);k.part('r-vga',F(g,834,232,.05,f),{zoom:6});t('HDTV',836,277,.065,f)}
 /* external video input module (option) */
 {const f=on(E2);pan(874,950,f);scr(886,24,f);scr(888,304,f);t('External',922,24,.07,f);bn('r-e1i',913,66,f);bn('r-e1o',913,133,f);bn('r-e2i',913,204,f);bn('r-e2o',913,272,f);
  for(const [b,n] of [[98,'1'],[237,'2']]){L(880,b,932,b,f);t(n,940,b,.065,f);mk(886,b-10,0,f);mk(886,b+10,1,f)}}
 /* BNC connector board */
 [[66,'1'],[133,'2'],[204,'3']].forEach(([b,n],i)=>{bn('r-hd',988,b);bn(['r-g','r-r','r-b'][i],1104,b);bn('r-sdi',1180,b);t(n,1020,b-25,.07);t(n,1148,b-25,.07);[['G','Y','CVBS'],['R','Pr','CVBS'],['B','Pb','CVBS']][i].forEach((s,j)=>t(s,j==2?1057:1065,b+(j-1)*12,.062));L(1136,b,1147,b)});
 for(const b of [99,168])for(const a of [1104,1180])L(a,b-4,a,b+4);
 t('HD-SDI',982,24,.06);mk(1012,24,1);L(955,24,966,24);L(1018,24,1030,24);t('SDTV',1097,24,.06);L(1053,24,1080,24);L(1114,24,1200,24);t('SDI',1178,30,.065);mk(1212,176,1);
 bn('r-cv',988,272);t('CVBS',1033,267,.06);t('VIEW',1033,277,.06);mk(1057,272,1);bn('r-text',1180,272);mk(1124,272,1);t('Text',1138,272,.06);
 bn('r-tpi',1252,66);bn('r-tpo',1252,133);bn('r-refi',1252,204);bn('r-refo',1252,272);for(const [b,n] of [[100,'TP'],[239,'Ref']]){L(1220,b,1270,b);t(n,1281,b,.06);mk(1228,b-6,0);mk(1228,b+7,1)}
 /* transmission module: slanted housing with the triax connector. Width from page 69, depth (22 to 42 mm) from the outline on page 78 */
 {const mm=v=>v/30,q=new k.T.Shape;q.moveTo(mm(152),0);q.lineTo(mm(152),mm(22));q.lineTo(mm(207),mm(42));q.lineTo(mm(218),0);q.closePath();
  const hs=k.ext(q,2.0,B,.02),hg=new k.T.Group;hs.rotation.x=Math.PI/2;hs.position.y=1.0;hg.add(hs);put(R,hg,0,0,.03);
  for(const b of [101,227])F(k.box(.12,.22,.1,CH),1327,b,.1);
  const g=k.group(R,mm(180),y(160),.03+mm(32));g.rotation.y=-Math.atan2(20,55);put(g,k.cyl(.86,.05,D),0,0,.02);for(const [a,b] of [[-.42,.62],[.68,0],[-.42,-.62]])put(g,k.screw(.11),a,b,.07);put(g,k.rbox(.95,.9,.12,.44,B2),-.08,0,.05);
  const c=new k.T.Group;c.add(k.ring(.42,.31,.9,CH));put(c,k.ring(.3,.24,.8,'#1b1d1f'),0,0,0);put(c,k.ring(.22,.17,.75,CH),0,0,0);put(c,k.cyl(.17,.55,BK),0,0,0);put(c,k.cyl(.05,.72,k.mat('#d9b45a',{metalness:.8}),{seg:14}),0,0,0);k.part('r-trx',put(g,c,-.12,0,.12),{zoom:7})}}
k.extra('mon',E1);k.extra('ext',E2);k.extra('eng',E3);
/* top, bottom and sides: the guide has only the outline from above */
put(k.face(null,'top',0,H/2-.02,0),k.text('Not confirmed: the guide shows\nonly the outline of this side',{h:.34,color:'#a8b0b2'}),0,0,.02);
}
