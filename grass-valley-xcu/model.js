/* 3D model of the Grass Valley XCU in its cradle. 1 unit = 30 mm.
   Sizes: page 59 (482 mm over the ears, 438 mm body, 88 mm high, 400 mm deep). Front: drawing on the cover and page 33. Shape from above: page 59.
   Back: pages 49 (XCU) and 50 (cradle), 3.375 drawing pixels per mm. Cradle and box apart: page 12. */
function XcuModel(k){
const T=k.T,S=k.scene,put=k.put,mm=v=>v/30,H=mm(88),W=mm(438),Z0=mm(200),ZB=mm(-180),ZE=mm(-200);
const B='#2b2f33',B2='#212529',D='#141618',BK='#090a0b',G='#8d9496',WH='#d5d9d8',CH=k.mat('#c9cfd0',{metalness:.8,roughness:.25}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3});
const BX=new T.Group,CR=new T.Group;S.add(BX);S.add(CR);
/* ===== cradle: two sides, front ears, back with connector box (page 12) ===== */
for(const s of [-1,1]){put(CR,k.box(mm(3),H,mm(400),B),s*(W/2-mm(1.5)),0,0);put(CR,k.box(mm(14),mm(2),mm(385),B),s*(W/2-mm(8)),-H/2+mm(1),0);put(CR,k.box(mm(22),H,mm(3),B),s*(W/2+mm(11)),0,Z0-mm(1.5))}
put(CR,k.box(W-.2,mm(3),mm(10),B),0,H/2-mm(1.5),ZB+mm(5));put(CR,k.box(W-.2,mm(3),mm(10),B),0,-H/2+mm(1.5),ZB+mm(5));
{const c=k.group(CR,-W/2+mm(22.2+117.9),0,ZB+mm(14));c.add(k.box(mm(235.6),H-mm(6),mm(28),B2));for(const x of [-52,52])put(c,k.box(mm(85),mm(7),.02,BK),mm(x),mm(-27),mm(14.2));k.part('m-cradle',c,{zoom:14,n:[0,0,1]})}
/* ===== XCU box ===== */
{const b=k.group(BX);put(b,k.box(W-mm(10),H-mm(5),mm(344),'#3a3f43'),0,0,mm(-180+36+172));put(b,k.box(mm(200),H-mm(5),mm(36),'#3a3f43'),W/2-mm(105),0,mm(-162))}
/* ----- front ----- */
{const F=k.group(BX,0,0,Z0),X=p=>(p-960.5)/3.72/30,Y=p=>(242-p)/3.477/30,P=(o,a,b,z)=>put(F,o,X(a),Y(b),z),zf=mm(35);
 const slab=(a,b,c,d,m,z=zf,t=.1)=>P(k.rbox(X(b)-X(a)-.02,Y(c)-Y(d)-.02,t,.02,m,.01),(a+b)/2,(c+d)/2,z-t);
 /* body behind the front */
 put(F,k.box(W-.04,H-.04,zf-.12,B2),0,0,(zf-.12)/2);
 slab(440,1711,89,351,B);slab(1715,1776,89,351,B);
 {/* left part: the top view on page 59 shows it swelling out toward the grip */
  const q=new T.Shape;q.moveTo(X(148),0);q.lineTo(X(148),mm(19));q.quadraticCurveTo(X(270),mm(36),X(411),mm(41));q.lineTo(X(430),mm(36));q.lineTo(X(436),mm(34));q.lineTo(X(436),0);q.closePath();
  const e=k.ext(q,Y(89)-Y(351)-.02,B,.01);e.rotation.x=Math.PI/2;put(F,e,0,Y(89)-.01,0);
  const at=p=>{const t=(p-148)/(411-148);return mm(19+22*(1.55*t-.55*t*t))};
  const lg=new T.Group;lg.add(k.rbox(.91,.55,.012,.05,BK,0));put(lg,k.text('GV',{h:.36,color:WH}),0,0,.016);lg.rotation.y=-.15;P(lg,250,195,at(250)+.075);
  P(k.rbox(X(411)-X(391),Y(104)-Y(338),.05,.05,'#6f777b',.01),401,221,mm(41)-.02);const ln=k.box(X(356)-X(175),.012,.01,G);ln.rotation.y=-.17;P(ln,265,108,at(265)+.03)}
 P(k.box(X(1766)-X(1731),.012,.006,G),1748,108,zf);
 /* air slots along the bottom */
 slab(148,1776,353,395,D,zf-.06,.08);
 for(const [a,b,n] of [[172,284,7],[338,412,5],[561,934,21],[988,1583,33],[1638,1694,4]])for(let i=0;i<n;i++)P(k.rbox(.05,Y(353)-Y(380),.03,.02,'#4a5054',0),a+(b-a)*i/(n-1),366.5,zf-.05);
 /* round air holes */
 [[169,0,0],[190,1,0],[211,0,0],[231,1,0],[251,0,5],[271,1,5],[292,0,6]].forEach(([y,o,c0])=>{for(let c=c0;c<(o?24:25);c++){if(y==231&&c>=5&&c<5)continue;P(k.cyl(.072,.012,BK,{seg:12}),1115+o*12+c*23.8,y,zf)}});
 /* navigation panel */
 {const g=new T.Group;P(g,0,0,0);g.position.set(0,0,0);const R=(o,a,b,z)=>put(g,o,X(a),Y(b),z);
  R(k.rbox(X(1094)-X(466),Y(118)-Y(323),.06,.22,'#3c4246',.02),780,220.5,zf-.01);R(k.rbox(X(1080)-X(480),Y(134)-Y(307),.03,.13,D,.005),780,220.5,zf+.045);R(k.box(.012,Y(134)-Y(307),.006,G),541,220.5,zf+.078);
  R(k.frame(X(521)-X(499),Y(183)-Y(238),.03,.025,.02,G),510,210.5,zf+.07);R(k.box(X(521)-X(499)-.04,Y(183)-Y(238)-.04,.01,'#000000'),510,210.5,zf+.075);
  const z=zf+.078,dg=new T.Group,w=X(715)-X(604),h=Y(183)-Y(258);dg.add(k.frame(w+.03,h+.03,.03,.025,.02,'#6f777b'));put(dg,k.screen(w-.02,h-.02,300,(c,a,b,s)=>XSEG(c,a,b,s.d??'28')),0,0,.012);R(dg,659.5,220.5,z);k.part('f-seg',dg,{zoom:6,n:[0,0,1]});
  for(const [id,a,b,r] of [['f-up',813,183,0],['f-sel',851,217,-1],['f-down',813,251,2],['f-back',776,217,1]]){const o=new T.Group,q=Math.PI/2*r;o.add(k.cyl(.15,.06,'#4b5256'));const t=new T.Shape;[[-.07,-.045],[.07,-.045],[0,.075]].forEach(([x,y],i)=>{const u=x*Math.cos(q)-y*Math.sin(q),v=x*Math.sin(q)+y*Math.cos(q);i?t.lineTo(u,v):t.moveTo(u,v)});t.closePath();put(o,k.ext(t,.004,WH,0),0,0,.062);R(o,a,b,z);k.part(id,o,{press:.03,zoom:5,n:[0,0,1]})}
  const led=(id,a,b,c)=>{const o=k.rbox(.25,.13,.03,.035,c,.01);R(o,a,b,z);k.part(id,o,{zoom:5,n:[0,0,1]})},GN='#0f7a2a';
  const tr=(s,a,b)=>{const o=k.text(s,{h:.115,color:WH});R(o,a-o.geometry.parameters.width/2*111.6,b,z+.004)};
  [['f-comm',169,'Communication'],['f-trans',190,'Transmission'],['f-camp',214,'Camera Power'],['f-cable',235,'Cable']].forEach(([id,y,t])=>{led(id,1041,y,GN);tr(t,1022,y)});
  led('f-pow',1041,280,GN);R(k.text('Power',{h:.105,color:WH}),1041,263,z+.004);led('f-air',882,280,'#b3121b');led('f-airy',919,280,'#c79a00');led('f-airg',957,280,GN);R(k.text('On Air',{h:.095,color:WH}),919,263,z+.004);
  for(const [a,b,c] of [[868,896,868],[943,971,971]]){R(k.box(X(b)-X(a),.01,.004,WH),(a+b)/2,263,z+.002);R(k.box(.01,.05,.004,WH),c,266,z+.002)}}
 /* power switch */
 {const g=new T.Group,w=X(1189)-X(1132),h=Y(268)-Y(305);g.add(k.frame(w+.05,h+.05,.03,.03,.02,BK));const r=k.rbox(w-.03,h-.03,.07,.02,'#6b7276');r.rotation.y=.1;put(g,r,0,0,.01);P(g,1160.5,286.5,zf);k.part('f-main',g,{zoom:6,n:[0,0,1]});P(k.box(.016,.1,.005,WH),1114,287,zf);
  const s=k.group(F,X(1211),Y(289),zf);const c=new T.Mesh(new T.TorusGeometry(.055,.008,6,24,Math.PI*1.6),k.mat(WH));c.rotation.z=Math.PI*.7;s.add(c);put(s,k.box(.016,.07,.005,WH),0,.055,0)}
 /* locking handles on the ears */
 for(const a of [103,1816]){const s=a<900?-1:1;put(F,k.box(mm(21),H-.02,mm(3),B),s*(W/2+mm(11)),0,mm(2));const g=new T.Group;
  const q=(w,y0,y1,d,m,r,z)=>put(g,k.rbox(w,Y(y0)-Y(y1),d,r,m,.01),0,Y((y0+y1)/2),z);q(.52,165,215,.16,'#5b6266',.03,0);q(.2,161,206,.2,'#4b5256',.02,.02);q(.34,207,240,.17,'#5b6266',.04,0);q(.46,237,352,.18,'#5b6266',.17,0);q(.32,270,334,.02,'#495054',.15,.18);q(.13,241,268,.06,CH,.03,.17);put(F,g,X(a),0,mm(4));k.part('f-lock',g,{zoom:8,n:[0,0,1],at:[0,0,.1]})}}
/* ===== back ===== */
const R=(p)=>k.face(p,'right',0,0,ZB);
{/* XCU: mains, fiber, triax (page 49) */
 const F=R(BX),x=p=>(p-1079)/3.375/30-W/2,y=p=>(206.5-p)/3.375/30,P=(o,a,b,z=0)=>put(F,o,x(a),y(b),z);
 {const g=new T.Group,w=97/101.25,h=110/101.25;g.add(k.rbox(w,h,.05,.06,'#1a1c1e'));const ic=k.shape([[-.36,-.2],[.36,-.2],[.36,.12],[.24,.24],[-.24,.24],[-.36,.12]]),bi=put(g,k.ext(ic,.012,'#000000',0),0,.2,.05);for(const [a,b] of [[-.21,.12],[0,.24],[.21,.12]])put(g,k.box(.06,.2,.12,CH),a,b,.1);
  put(g,k.rbox(.62,.34,.05,.03,'#3a4045'),0,-.27,.05);for(const s of [-1,1])put(g,k.box(.03,.3,.05,'#4a5054'),s*.4,-.27,.07);k.part('r-ac',P(g,1215.5,261,0),{zoom:6,n:[0,0,1]})}
 {const g=new T.Group,u=1/101.25;g.add(k.ring(64*u,45*u,.1,CH));g.add(k.ring(57*u,45*u,.3,CH));g.add(k.cyl(45*u,.06,BK));put(g,k.cyl(31*u,.26,'#2a2e31'),0,0,0);for(const [a,b,m,r] of [[0,.135,'#e2e5e4',.075],[0,-.125,'#e2e5e4',.075],[-.165,0,GO,.045],[.165,0,GO,.045]])put(g,k.cyl(r,.02,m,{seg:18}),a,b,.255);
  for(const a of [Math.PI/2,Math.PI*1.12,Math.PI*1.88])put(g,k.box(.09,.09,.02,BK),Math.cos(a)*.52,Math.sin(a)*.52,.3);k.part('r-fib',P(g,1333,165),{zoom:6,n:[0,0,1]})}
 {const g=new T.Group,u=1/101.25;g.add(k.cyl(77*u,.06,'#50575b'));g.add(k.ring(48*u,38*u,.42,CH));put(g,k.cyl(38*u,.05,BK),0,0,.06);put(g,k.ring(28*u,22*u,.34,CH),0,0,.06);put(g,k.cyl(22*u,.08,'#e2e5e4'),0,0,.06);put(g,k.cyl(7*u,.3,GO),0,0,.06);for(const [a,b] of [[-33.5,58],[67.5,0],[-33.5,-58]])put(g,k.screw(.1),a*u,b*u,.06);k.part('r-triax',P(g,1477.5,253),{zoom:6,n:[0,0,1]})}
}
{/* cradle connector panel (page 50) */
 const F=R(CR),u=1/101.25,x=p=>W/2-(995-p)*u,y=p=>(186-p)*u,P=(o,a,b,z=.05)=>put(F,o,x(a),y(b),z),t=(s,a,b,h=.078,r=0)=>{const o=P(k.text(s,{h,color:WH}),a,b,.056);if(r)o.rotation.z=-Math.PI/2*r;return o};
 P(k.rbox(795*u,281*u,.05,.01,D,.005),522.5,191,0);
 for(let r=0;r<11;r++)for(const c of [76,99])P(k.box(18*u,18*u,.01,BK),c,77+r*22.2,0);P(k.box(46*u,262*u,.01,B2),87.5,188,-.01);
 for(const [a,b] of [[137,75],[137,308],[908,75],[908,308]])P(k.screw(.1),a,b,.05);for(const a of [183,933]){const g=new T.Group;g.add(k.cyl(.14,.06,CH));put(g,k.cyl(.07,.062,BK,{seg:6}),0,0,.002);P(g,a,294,a>920?0:.05)}
 P(k.box(68*u,281*u,.03,B),956,191,-.02);
 const C=[190,259,327,396,464,533,601],RW=[91,157,222],ID=[['r-e1i','r-e2','r-a','r-a','r-mhd','r-tpi','r-refi'],['r-e1o','r-e3','r-b','r-b','r-msd','r-tpo','r-refo'],['r-d','r-d','r-c','r-c','r-mcv','r-sd','r-sd']];
 const bn=(id,a,b)=>{const g=k.bnc();g.scale.setScalar(.76);k.part(id,P(g,a,b),{zoom:5,n:[0,0,1]})};
 RW.forEach((b,i)=>C.forEach((a,j)=>bn(ID[i][j],a,b)));bn('r-d12',732,91);bn('r-d34',732,157);
 [['Ext 1 in',224,62],['Ext 2 in',293,62],['--A--',364,62],['HD-SDI',499,62],['TP in',567,62],['Ref in',632,62],['1+2',764,62],['Ext 1 out',223,128],['Ext 3 in',293,128],['--B--',364,128],['SDI',499,128],['TP out',567,128],['Ref out',625,125],['3+4',764,176],['--D--',220,191],['--C--',364,191],['CVBS',496,191],['--SDI Out--',565,191],['Live-Effect',220,251],['HD Video out',361,251],['Signalling',416,308],['Intercom',658,308],['C2IP',663,143],['Ethernet',663,227],['AUX',785,278],['1',898,113],['2',898,200]].forEach(([s,a,b])=>t(s,a,b));
 t('Monitoring',432.5,150,.08,-1);t('Digital Audio OUT',767,122,.07,1);t('Analog Audio OUT',898,157,.07,1);
 /* frame around the monitoring connectors */
 {const l=(a,b,c,d)=>P(k.box(Math.max(.01,(c-a)*u),Math.max(.01,(d-b)*u),.004,WH),(a+c)/2,(b+d)/2,.052);l(429,58,501,58);l(429,254,501,254);l(429,58,429,128);l(429,172,429,254);l(501,70,501,120);l(501,136,501,183);l(501,199,501,254)}
 const rj=(id,b)=>{const g=k.rj45();g.scale.setScalar(.9);g.rotation.z=Math.PI;k.part(id,P(g,667,b),{zoom:5,n:[0,0,1]})};rj('r-c2ip',107);rj('r-eth',192);
 const ds=(n,male)=>{const g=new T.Group,a=n==15?.95:.7,o=k.shape([[-a/2+.05,-.19],[a/2-.05,-.19],[a/2,.19],[-a/2,.19]]);g.add(k.rbox(a+.1,.42,.03,.04,CH));put(g,k.ext(o,.14,CH,.01),0,0,.03);const i=k.shape([[-a/2+.09,-.15],[a/2-.09,-.15],[a/2-.04,.15],[-a/2+.04,.15]]);put(g,k.ext(i,.012,male?BK:'#1f2224',0),0,0,.175);const m=(n+1)/2;for(let j=0;j<n;j++){const top=j<m,c=top?j-(m-1)/2:j-m-(m-2)/2;put(g,k.cyl(.02,male?.06:.008,male?GO:'#000000',{seg:8}),c*(a-.2)/(m-1),top?.06:-.06,.188)}for(const s of [-1,1])put(g,k.cyl(.09,.12,CH,{seg:6}),s*(a/2+.14),0,0);return g};
 k.part('r-sign',P(ds(15,1),420,282),{zoom:5,n:[0,0,1]});k.part('r-icom',P(ds(15,0),657,282),{zoom:5,n:[0,0,1]});{const g=ds(9,0);g.rotation.z=Math.PI/2;k.part('r-aux',P(g,753,243),{zoom:5,n:[0,0,1]})}
 for(const [id,b,s] of [['r-a1',114,[[872,82],[790,147]]],['r-a2',204,[[872,171],[790,236]]]]){const g=new T.Group;g.add(k.rbox(104*u,86*u,.05,.08,'#50575b'));put(g,k.ring(.41,.35,.14,CH),0,0,.04);put(g,k.cyl(.35,.02,BK),0,0,.05);for(const [a,q] of [[0,.14],[-.14,0],[0,-.14]])put(g,k.cyl(.04,.12,CH,{seg:14}),a,q,.05);for(const [a,q] of s)put(g,k.screw(.06),(a-831)*u,(b+(id=='r-a1'?.5:0)-q)*u,.05);k.part(id,P(g,831,b),{zoom:5.5,n:[0,0,1]})}
}
k.extra('box',BX);
}
