/* 3D model of the Grass Valley XCU UXF in its UXF cradle. 1 unit = 30 mm.
   Sizes: pages 105 and 107 (448 mm wide, 86.5 mm high, 488 mm deep behind the ears, 45 mm in front of them). Front: drawing on the cover and page 60 (3.75 drawing pixels per mm).
   Back: page 87 (3.94 pixels per mm). Shape from above and from the side: page 107. Cradle and unit apart: page 13. */
function UxfModel(k){
const T=k.T,S=k.scene,put=k.put,mm=v=>v/30,H=mm(86.5),W=mm(448),Z0=mm(235),ZB=mm(-178),B='#24282b',B2='#1b1e20',D='#101214',BK='#070809',G='#7d8487',WH='#d5d9d8',CH=k.mat('#b9bfc0',{metalness:.8,roughness:.3}),GO=k.mat('#d9b45a',{metalness:.8,roughness:.3}),OR='#c4560c',BL='#0a5f9e';
const BX=new T.Group,CR=new T.Group;S.add(CR);S.add(BX);
const R=p=>k.face(p,'right',0,0,ZB),U=118.1,u=1/U,x=p=>(p-986)*u,y=p=>(237.5-p)*u;
/* ===== cradle (pages 13, 87, 107) ===== */
for(const s of [-1,1]){put(CR,k.box(mm(3),H,mm(413),B),s*(W/2-mm(1.5)),0,Z0-mm(206.5));put(CR,k.box(mm(12),mm(2),mm(380),B),s*(W/2-mm(8)),-H/2+mm(1),Z0-mm(200));put(CR,k.box(mm(20),H,mm(3),B),s*(W/2+mm(10)),0,Z0-mm(1.5));put(CR,k.box(.012,mm(3),mm(303),BK),s*(W/2+.002),H/2-mm(22),Z0-mm(171));
 /* handles behind the back */
 const g=put(CR,k.box(mm(4),mm(32),mm(73),B2),s*(W/2-mm(5)),0,ZB-mm(36));put(CR,k.box(mm(9),mm(30),mm(6),B2),s*(W/2-mm(7)),0,ZB-mm(70));put(CR,k.box(mm(14),mm(41),mm(4),B2),s*(W/2-mm(9)),0,ZB-mm(2))}
put(CR,k.box(W-.2,mm(2),mm(34),B),0,H/2-mm(1),ZB+mm(17));put(CR,k.box(W-.2,mm(2),mm(34),B),0,-H/2+mm(1),ZB+mm(17));
const P=(F,o,a,b,z=0)=>put(F,o,x(a),y(b),z);
{const F=R(CR);
 /* wall of the cradle with the opening for power and camera cable */
 const w=k.box(1006*u,H-.06,.05,D);P(F,w,1361,237.5,-.05);k.part('m-cradle',w,{zoom:15,n:[0,0,1]});P(F,k.box(95*u,H-.06,.05,D),151,237.5,-.05);P(F,k.box(498*u,48*u,.05,D),449,93,-.05);P(F,k.box(498*u,22*u,.05,D),449,396,-.05);
 const t=(s,a,b,h=.078,r=0,c=WH)=>{const o=P(F,k.text(s,{h,color:c}),a,b,.012);if(r)o.rotation.z=r;return o};
 for(const [a,b] of [[874,107],[874,379],[1769,107],[1769,379]])P(F,k.screw(.09),a,b,0);
 for(const a of [927,1799]){const g=new T.Group;g.add(k.cyl(.15,.07,CH));put(g,k.cyl(.07,.072,BK,{seg:6}),0,0,.002);P(F,g,a,363,0)}
 /* colored bands that join connectors */
 const band=(a,b,c,d,m)=>{const q=k.rbox((c-a+76)*u,(d-b+76)*u,.012,.31,m,0);P(F,q,(a+c)/2,(b+d)/2,.001)};
 band(1094,127,1175,127,OR);band(1094,202,1175,202,OR);band(1094,278,1175,278,OR);band(935,278,1014,278,OR);band(1333,278,1413,278,OR);band(1254,127,1254,127,OR);band(1254,202,1254,202,OR);band(1254,278,1254,278,BL);band(1333,127,1333,202,BL);band(1413,127,1413,202,BL);
 for(const [s,a,b] of [['A',1135,111],['B',1135,186],['C',1135,264],['D',975,264],['E',1373,264]])P(F,k.text(s,{h:.1,color:BK}),a,b,.016);
 /* frame around the monitoring outputs */
 for(const [a,b,c,d] of [[1216,87,1293,89],[1216,87,1218,315],[1216,314,1293,316],[1292,87,1294,150],[1292,172,1294,215],[1292,250,1294,292]])P(F,k.box((c-a)*u,(d-b)*u,.004,WH),(a+c)/2,(b+d)/2,.016);
 const C=[935,1014,1094,1175,1254,1333,1413],RW=[127,202,278],ID=[['r-e1i','r-e2','r-a','r-a','r-mhd','r-tpi','r-refi'],['r-e1o','r-e3','r-b','r-b','r-msd','r-tpo','r-refo'],['r-d','r-d','r-c','r-c','r-mcv','r-sd','r-sd']];
 const bn=(id,a,b)=>{const g=k.bnc();g.scale.setScalar(.74);k.part(id,P(F,g,a,b,.012),{zoom:5,n:[0,0,1]})};
 RW.forEach((b,i)=>C.forEach((a,j)=>bn(ID[i][j],a,b)));bn('r-d12',1568,127);bn('r-d34',1568,202);
 const q=Math.PI/4;[['EXT1',959,157],['IN',972,163],['EXT2',1042,157],['IN',1055,163],['SDI 1',1286,155],['OUT',1299,161],['TP',1364,157],['IN',1376,161],['REF',1444,153],['IN',1455,159],['EXT1',959,234],['OUT',972,240],['EXT3',1042,234],['IN',1055,239],['SDI 2',1288,231],['OUT',1301,237],['TP',1364,234],['OUT',1376,240],['REF',1444,232],['OUT',1456,238],['CVBS',1287,307]].forEach(([s,a,b])=>t(s,a,b,.062,q));
 [['C2IP',1498,104],['ETHERNET',1497,203],['INTERCOM',1474,315],['SIGNALLING',1203,381],['AUX',1588,376],['ANALOG AUDIO OUT',1682,327],['1',1756,154],['2',1756,257]].forEach(([s,a,b])=>t(s,a,b));t('AES 1+2',1606,129,.078,Math.PI/2);t('AES 3+4',1606,202,.078,Math.PI/2);
 [['SIGNALS ON CONNECTORS A TO E DEPEND',1038,341],['ON SELECTED VIDEO MODE',1038,350],["REFER TO THE USER'S GUIDE",1038,373],['FOR SIGNAL DESCRIPTIONS',1038,382]].forEach(([s,a,b])=>t(s,a,b,.052));P(F,k.box(146*u,.01,.004,WH),1038,358,.012);
 const rj=(id,b)=>{const g=k.rj45();g.scale.setScalar(.95);g.rotation.z=Math.PI;k.part(id,P(F,g,1497,b,0),{zoom:5,n:[0,0,1]})};rj('r-c2ip',146);rj('r-eth',244);
 const ds=(n,male)=>{const g=new T.Group,a=n==15?.95:.66,o=k.shape([[-a/2+.05,-.19],[a/2-.05,-.19],[a/2,.19],[-a/2,.19]]);g.add(k.rbox(a+.1,.42,.03,.04,CH));put(g,k.ext(o,.14,CH,.01),0,0,.03);const i=k.shape([[-a/2+.09,-.15],[a/2-.09,-.15],[a/2-.04,.15],[-a/2+.04,.15]]);put(g,k.ext(i,.012,male?BK:'#1f2224',0),0,0,.175);const m=(n+1)/2;for(let j=0;j<n;j++){const top=j<m,c=top?j-(m-1)/2:j-m-(m-2)/2;put(g,k.cyl(.02,male?.06:.008,male?GO:'#000000',{seg:8}),c*(a-.2)/(m-1),top?.06:-.06,.188)}for(const s of [-1,1])put(g,k.cyl(.09,.12,CH,{seg:6}),s*(a/2+.14),0,0);return g};
 k.part('r-sign',P(F,ds(15,1),1202,348),{zoom:5,n:[0,0,1]});k.part('r-icom',P(F,ds(15,0),1477,348),{zoom:5,n:[0,0,1]});{const g=ds(9,0);g.rotation.z=Math.PI/2;k.part('r-aux',P(F,g,1589,304),{zoom:5,n:[0,0,1]})}
 for(const [id,b,s] of [['r-a1',154,[[1728,116],[1633,191]]],['r-a2',257,[[1728,220],[1633,295]]]]){const g=new T.Group;g.add(k.rbox(123*u,102*u,.05,.09,'#50575b'));put(g,k.ring(.41,.35,.14,CH),0,0,.04);put(g,k.cyl(.35,.02,BK),0,0,.05);for(const [a,q] of [[0,.16],[-.15,0],[0,-.16]])put(g,k.cyl(.045,.12,CH,{seg:14}),a+.01,q,.05);for(const [a,q] of s)put(g,k.screw(.06),(a-1680)*u,(b-q)*u,.05);k.part(id,P(F,g,1680,b,0),{zoom:5.5,n:[0,0,1]})}
 /* Media Network bay: a box that stands out of the back */
 {const z=mm(62),g=new T.Group;P(F,g,785,237.5,0);const V=(o,a,b,q=0)=>put(g,o,(a-785)*u,(237.5-b)*u,q);g.add(k.box(148*u,325*u,z,B));for(const s of [-1,1])for(let i=0;i<9;i++)for(let j=0;j<3;j++)put(g,k.box(.005,.13,.13,BK),s*74.2*u,(j-1)*.25+.6,.35+i*.19);
  V(k.box(128*u,316*u,.03,B2),782,237.5,z-.005);
  const slot=(id,n,a,b)=>{const o=new T.Group;o.add(k.frame(54*u,58*u,.05,.03,.02,CH));put(o,k.box(48*u,52*u,.02,BK),0,0,.002);for(const s of [-1,1])put(o,k.box(.1,.1,.02,'#3a4045'),s*.13,-.17,.01);k.part(id,V(o,a,b,z+.02),{zoom:4,n:[0,0,1]})};
  slot('r-pa1','A1',742,138);slot('r-pa2','A2',806,138);slot('r-pb1','B1',742,208);slot('r-pb2','B2',806,208);
  for(const [b,id] of [[138,'r-sled'],[208,'r-sled']]){const o=new T.Group;o.add(k.box(15*u,58*u,.02,'#0b2412'));for(let i=0;i<4;i++){const s=i%2?-1:1,h=new T.Shape;h.moveTo(-.045,-.035*s);h.lineTo(.045,-.035*s);h.lineTo(0,.045*s);h.closePath();put(o,k.ext(h,.006,'#1fae4a',0),0,(21-i*14)*u,.021)}k.part(id,V(o,774,b,z+.025),{zoom:3,n:[0,0,1]})}
  const lb=(s,a,b,c)=>{V(k.rbox(35*u,56*u,.015,.03,'#2f3437',0),a+2,b,z+.024);V(k.text('PORT',{h:.055,color:WH}),a+(c?6:-2),b-9,z+.041);V(k.text(s,{h:.09,color:WH}),a+(c?6:-2),b+5,z+.041);V(k.box(.012,.24,.003,WH),a+(c?-10:13),b,z+.041)};lb('A1',736,279,0);lb('A2',802,279,1);lb('B1',736,349,0);lb('B2',802,349,1)}}
/* ===== XCU unit ===== */
{put(BX,k.box(W-mm(14),H-mm(6),mm(395),'#303538'),0,0,Z0+mm(18-197.5));
 const b=k.group(BX);put(b,k.box(500*u,268*u,mm(35),'#303538'),-x(448),y(251),ZB+mm(19));
 const F=R(BX);P(F,k.rbox(498*u,266*u,.04,.22,'#2b3033'),448,251,-.03);
 for(const b of [159,356]){const g=new T.Group;g.add(k.cyl(.14,.05,CH));put(g,k.cyl(.07,.052,BK,{seg:6}),0,0,.002);P(F,g,605,b,.01)}
 for(let c=0;c<4;c++)for(let r=0;r<8;r++){if(!c&&(r==0||r==7))continue;P(F,k.box((c==3?12:20)*u,20*u,.01,BK),c==3?688:614+c*26-(c?0:0),168+r*25.8,.008)}
 for(const a of [233,286])P(F,k.cyl(.165,.012,'#34393c'),a,163,.01);
 {const g=new T.Group,w=100/U,h=136/U,s=new T.Shape;[[-52,-66],[52,-66],[83,-10],[83,10],[52,66],[-52,66]].forEach(([a,b],i)=>i?s.lineTo(a*u,b*u):s.moveTo(a*u,b*u));s.closePath();g.add(k.ext(s,.05,'#141618',.01));const ic=k.shape([[-.36,-.24],[.36,-.24],[.36,.1],[.24,.22],[-.24,.22],[-.36,.1]]);put(g,k.ext(ic,.012,'#000000',0),0,.22,.06);for(const [a,b] of [[-.21,.13],[0,.25],[.21,.13]])put(g,k.box(.06,.2,.12,CH),a,b+.03,.1);
  put(g,k.rbox(.68,.36,.05,.03,'#3a4045'),0,-.29,.05);for(const s of [-1,1])put(g,k.box(.03,.3,.05,'#4a5054'),s*.4,-.29,.07);put(g,k.screw(.09),70*u,0,.06);k.part('r-ac',P(F,g,252,312,.01),{zoom:6,n:[0,0,1]})}
 {const g=new T.Group,v=1/85;g.add(k.ring(.77,45*v,.1,CH));g.add(k.ring(57*v,45*v,.3,CH));g.add(k.cyl(45*v,.06,BK));put(g,k.cyl(31*v,.26,'#2a2e31'),0,0,0);for(const [a,b,m,r] of [[0,.15,'#e2e5e4',.085],[0,-.135,'#e2e5e4',.085],[-.165,0,GO,.055],[.165,0,GO,.055]])put(g,k.cyl(r,.02,m,{seg:18}),a,b,.255);
  for(const [a,b] of [[-.32,.66],[.68,0],[-.32,-.58]])put(g,k.screw(.09),a,b,.1);k.part('r-fib',P(F,g,450,235,.01),{zoom:6,n:[0,0,1]})}
}
/* ----- front (cover drawing) ----- */
{const F=k.group(BX,0,0,Z0),s=112.7,X=p=>(p-1001)/s,Y=p=>(258-p)/(340/H),Q=(o,a,b,z)=>put(F,o,X(a),Y(b),z),z1=mm(33),z2=mm(41);
 put(F,k.rbox(W-.02,H-.02,z1,.1,B,.02),0,0,0);
 /* air slots along the top and the bottom */
 const sl=(a,b,c)=>Q(k.rbox(.115,Y(b)-Y(c),.02,.05,BK,0),a,(b+c)/2,z1);
 for(let i=0;i<58;i++){const a=218+i*27.2,e=a<395?172:a<420?164:a<447?150:a<470?137:129;sl(a,98,e);if([4,29,30,53,54].includes(i))continue;sl(a,a<395?345:a<420?352:a<447?366:a<470?378:388,418)}
 for(const a of [325,1008,1668])Q(k.screw(.09),a,399,z1);
 /* raised middle with the grip bend at the left */
 {const h=new T.Shape;[[166,176],[395,176],[430,168],[470,140],[510,131],[1828,131],[1828,384],[510,384],[470,374],[430,350],[395,342],[166,342]].forEach(([a,b],i)=>i?h.lineTo(X(a),Y(b)):h.moveTo(X(a),Y(b)));h.closePath();Q(k.ext(h,z2-z1,'#2b2f32',.012),1001,258,z1)}
 const zs=z2+.02;{const fr=k.frame(X(1818)-X(468),Y(162)-Y(354),.035,.05,.12,'#3c4145');Q(fr,1143,258,zs-.03)}
 Q(k.rbox(X(1813)-X(474),Y(166)-Y(350),.02,.1,D,0),1143,258,zs-.02);
 {const e=new T.Mesh(new T.TorusGeometry(.6,.012,8,48),k.mat(WH));e.scale.set(1,.42,1);e.rotation.z=.18;Q(e,315,241,zs);Q(k.text('GV',{h:.34,color:WH}),315,243,zs);Q(k.text('A BELDEN BRAND',{h:.085,color:WH}),321,301,zs)}
 /* USB */
 {const g=new T.Group;g.add(k.frame(.22,.53,.03,.03,.02,G));put(g,k.box(.17,.48,.015,'#000000'),0,0,.005);put(g,k.box(.05,.38,.02,'#d8dcdb'),.03,0,.008);k.part('f-usb',Q(g,525,243,zs),{zoom:4,n:[0,0,1]});
  const m=k.mat(WH),v=new T.Group;v.add(k.box(.012,.3,.004,m));put(v,k.cyl(.03,.005,m),0,-.17,0);for(const [q,yy] of [[-.07,0],[.07,.06]]){put(v,k.box(.012,.08,.004,m),q,yy,0);const l=k.box(.012,.1,.004,m);l.rotation.z=q>0?-.8:.8;put(v,l,q/2,yy-.075,0)}Q(v,525,305,zs)}
 /* display and buttons */
 Q(k.rbox(X(1123)-X(565),Y(180)-Y(337),.045,.13,'#24282b',.012),844,258.5,zs-.005);const zp=zs+.045,dg=new T.Group,w=X(748)-X(613),h=Y(207)-Y(297);dg.add(k.frame(w+.05,h+.05,.03,.03,.02,'#4b5256'));put(dg,k.screen(w-.02,h-.02,540,(c,a,b,st)=>XDISP(c,a,b,st.d)),0,0,.014);k.part('f-disp',Q(dg,680.5,252,zp),{zoom:5.5,n:[0,0,1]});
 for(const [id,a,b,r] of [['f-up',843,214,0],['f-fwd',882,249,-1],['f-down',843,285,2],['f-back',803,249,1]]){const o=new T.Group,q=Math.PI/2*r;o.add(k.ring(.195,.165,.03,'#5b6266'));o.add(k.cyl(.155,.06,'#3f4549'));const t=new T.Shape;[[-.07,-.045],[.07,-.045],[0,.075]].forEach(([x,y],i)=>{const u=x*Math.cos(q)-y*Math.sin(q),v=x*Math.sin(q)+y*Math.cos(q);i?t.lineTo(u,v):t.moveTo(u,v)});t.closePath();put(o,k.ext(t,.004,WH,0),0,0,.062);k.part(id,Q(o,a,b,zp),{press:.03,zoom:4.5,n:[0,0,1]})}
 const GN='#0f7a2a',led=(id,a,b,c)=>k.part(id,Q(k.rbox(.22,.12,.03,.045,c,.01),a,b,zp),{zoom:4.5,n:[0,0,1]}),tr=(s,a,b)=>{const o=k.text(s,{h:.105,color:WH});return Q(o,a-o.geometry.parameters.width/2*s0,b,zp+.004)},s0=s;
 for(const [id,b,t,c] of [['f-comm',200,'Communication',GN],['f-trans',223,'Transmission','#c79a00'],['f-camp',247,'Camera Power',GN],['f-cable',270,'Cable',GN]]){led(id,1082,b,c);tr(t,1066,b)}
 led('f-pow',1082,308,GN);Q(k.text('Power',{h:.1,color:WH}),1082,291,zp+.004);led('f-air',918,308,'#b3121b');led('f-airy',956,308,'#c79a00');led('f-airg',994,308,GN);Q(k.text('On Air',{h:.09,color:WH}),956,292,zp+.004);
 for(const [a,b,c] of [[898,930,898],[982,1014,1014]]){Q(k.box(X(b)-X(a),.01,.004,WH),(a+b)/2,292,zp+.002);Q(k.box(.01,.06,.004,WH),c,296,zp+.002)}
 /* round air holes, with the closed field at the right */
 for(let r=0;r<11;r++)for(let c=0;c<42;c++){const a=1139+c*16.4+(r%2?8.2:0),b=181+r*15.4;if(a>1812||(a>1500&&a<1795&&b>195&&b<256)||(a<1250&&b>276))continue;Q(k.cyl(.052,.012,BK,{seg:10}),a,b,zs)}
 Q(k.rbox(X(1782)-X(1513),Y(204)-Y(247),.012,.02,'#24282b',0),1647,225.5,zs);
 /* power switch */
 {const g=new T.Group,w=X(1217)-X(1151),h=Y(292)-Y(335);g.add(k.frame(w+.05,h+.05,.03,.04,.03,BK));const r=k.rbox(w-.04,h-.04,.07,.02,'#565d61');r.rotation.y=.1;put(g,r,0,0,.01);k.part('f-main',Q(g,1184,313.5,zs),{zoom:5,n:[0,0,1]});Q(k.box(.016,.12,.005,WH),1136,313,zs);const g2=k.group(F,X(1232),Y(314),zs),c=new T.Mesh(new T.TorusGeometry(.045,.008,6,24,Math.PI*1.6),k.mat(WH));c.rotation.z=Math.PI*.7;g2.add(c);put(g2,k.box(.014,.06,.005,WH),0,.045,0)}
 /* locking handles on the ears */
 for(const a of [126,1880]){const e=a<900?-1:1;put(F,k.rbox(mm(17),H-.02,mm(4),.06,B,.01),e*(W/2+mm(9.5)),0,0);const g=new T.Group,q=(w,y0,y1,d,m,r,z)=>put(g,k.rbox(w,Y(y0)-Y(y1),d,r,m,.01),0,Y((y0+y1)/2),z);
  q(.5,192,242,.2,'#4b5256',.03,0);q(.3,184,240,.26,'#3f4549',.02,.02);q(.36,238,276,.2,'#4b5256',.04,0);q(.46,268,381,.24,'#4b5256',.2,0);q(.32,290,360,.02,'#3a4044',.15,.24);q(.14,268,300,.06,CH,.03,.23);put(F,g,X(a),0,mm(4));k.part('f-lock',g,{zoom:7,n:[0,0,1],at:[0,0,.1]})}}
k.extra('box',BX);
}
