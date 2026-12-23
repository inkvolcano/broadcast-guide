/* Roland V-4EX in 3D. All numbers are millimetres. Scale: 1/26 unit per mm. Case 225 x 296 x 101 mm on 4 mm feet.
   Positions were measured in the scale drawing on page 58 of the Owner's Manual (2.822 px per mm); labels, colours and finish from Roland's product photos.
   X = from the left edge (0 to 225), Y = from the rear towards you (0 to 296), H = height above the bottom plate. */
function buildV4EX(k){
 const s=1/26,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put,CHR,NI,GOLD}=P,u=v=>v*s,XC=112.5,YC=148,root=k.group(null,0,-1.9,0);let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),LID=dk('#131416',.68,.16),BODY=dk('#141415',.7,.1),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),GLOSS=dk('#08090a',.35,.18),KNOB=dk('#141415',.8,.06),RUB=dk('#1a1a1b',.9,.05),SILV=k.mat('#7d7f83',{metalness:.4,roughness:.5});
 const on=[];k.screens.push(S=>{if(!S.A)S=V4.start();cur=S;const L=V4.lights(S);on.forEach(f=>f(L,S))});const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 const prof=(pts,x0,w,m,b=.2)=>{const o=k.ext(new T.Shape(pts.map(([y,h])=>new T.Vector2(u(YC-y),u(h)))),u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-XC);root.add(o);return o};
 const T1=.3696,T2=.0868,H1=y=>63.8+(107.9-y)*T1,H2=y=>63.8-(y-107.9)*T2;
 /* case: one bent plate over the back edge, the top and the front, on a black box */
 prof([[-.5,88.3],[3.9,99.6],[5.2,100.9],[6.9,H1(6.9)],[107.9,63.8],[293.6,H2(293.6)],[295.6,46.6],[296,45],[293,1.5],[290.5,1.5],[290.5,2.7],[291.8,2.7],[294.7,44.8],[293.4,H2(293.4)-1.3],[107.6,62.4],[6.4,99.8],[5,98.9],[.7,88]],0,225,LID,.15);
 prof([[0,.2],[0,89],[5.4,99],[107.6,62.2],[293.2,46.2],[290.4,1],[289.6,.2]],.6,223.8,BODY,.1);
 const R=k.face(root,'rear',u(225-.6-XC),0,0),Lf=k.face(root,'front',u(.6-XC),0,0),bf=k.face(root,'bottom'),screwS=()=>{const g=new T.Group;g.add(rg(3.3,2.7,.3,HOLE));g.add(P.cross(2.7));return g};
 for(const [y,h] of [[37.7,81.1],[123,54.6],[252.5,43.2]]){put(R,screwS(),YC-y,h);put(Lf,screwS(),y-YC,h)}
 for(const x of [25,199.8])for(const y of [24.8,260]){const g=cy(9.9,4,RUB,{top:9.7});put(bf,g,x-XC,y-YC,0)}

 /* ---------- printing ---------- */
 const canv=(w,h,q)=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return {c,g,t}};
 const ready=go=>{go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const sheet=(f,w,h,z,c0,draw,x0=0,y0=0,q=10)=>{const {c,g,t}=canv(w,h,q),o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,x0,y0,z);
  ready(()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle=c0;draw(g);t.needsUpdate=true})};
 const tx=(g,s,x,y,h,o={})=>{g.save();if(o.c)g.fillStyle=o.c;g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const line=(g,p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()},poly=(g,p,c)=>{g.save();if(c)g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill();g.restore()};
 const INK='#d9dbdf',BLK='#08090b';

 /* ---------- two sloping parts of the top ---------- */
 const a1=Math.atan(T1),a2=Math.atan(T2),C1=Math.cos(a1),C2=Math.cos(a2);
 const g1=k.group(root,0,u(H1(57)),u(57-YC));g1.rotation.x=a1;const f1=k.face(g1,'top'),p1=(o,x,y,z=0)=>put(f1,o,x-XC,(57-y)/C1,z);
 const g2=k.group(root,0,u(H2(200)),u(200-YC));g2.rotation.x=a2;const f2=k.face(g2,'top'),p2=(o,x,y,z=0)=>put(f2,o,x-XC,(200-y)/C2,z);
 /* upper part: pixel in the photo of the top, enlarged 2.5 times */
 {const X=p=>20.2+(p-186)/8.676,Y=p=>(34.5+(p-273)/9.17-57)/C1+53;
 sheet(f1,225,106,.08,INK,g=>{const t=(q,x,y,h=2.1,o)=>tx(g,q,X(x),Y(y),h,o),l=(a,b,y)=>line(g,[[X(a),Y(y)],[X(b),Y(y)]]);g.lineWidth=.32;
  t('▲POWER',1742,44,2.2,{w:16.2});g.save();g.fillStyle=BLK;g.beginPath();g.roundRect(X(88),Y(80),X(1885)-X(88),Y(783)-Y(80),2);g.fill();g.restore();poly(g,[[X(640),Y(780)],[X(690),Y(827)],[X(1280),Y(827)],[X(1330),Y(780)]],BLK);
  t('INPUT',252,142,2.5,{w:12.6});l(132,372,163);t('VIDEO',183,208,2.3,{w:10.8});t('AUDIO',323,208,2.3,{w:11.2});g.beginPath();g.roundRect(X(418),Y(162),X(523)-X(418),Y(306)-Y(162),1);g.stroke();t('HDCP',472,208,2.2,{w:10});
  g.beginPath();g.roundRect(X(124),Y(456),X(255)-X(124),Y(499)-Y(456),.6);g.fill();t('MENU',189,479,2.6,{c:BLK,w:12.2});t('VALUE',420,481,2.3,{w:11.2});t('(PUSH)',422,700,2.1,{w:10.4});t('ENTER',422,729,2.2,{w:11.4});
  g.save();g.fillStyle='#27282b';g.fillRect(X(120),Y(403),X(562)-X(120),1.4);g.fillRect(X(1410),Y(403),X(1852)-X(1410),1.4);for(const p of [262,288,314,515,539])g.fillRect(X(p),Y(566),1.8,5);for(const p of [780,917,1053,1191])g.fillRect(X(p)-2.8,Y(713),5.6,1.5);g.restore();
  t('MONITOR',1642,142,2.5,{w:20});l(1438,1848,162);t('OUTPUT',1507,256,2.3,{w:13.6});t('INPUT',1645,255,2.3,{w:11});t('INPUT',1786,199,2.2,{w:11});t('+',1787,226,2);t('OUTPUT',1787,255,2.3,{w:15});g.beginPath();g.roundRect(X(1481),Y(183),6.6,4.6,.4);g.fill();for(const a of [0,3.4])for(const b of [0,2.45]){g.beginPath();g.roundRect(X(1620)+a,Y(183)+b,3,2.1,.3);g.fill()}
  t('FREEZE',1503,470,2.4,{w:14.4});l(1440,1568,490);t('OUTPUT FADE',1720,470,2.4,{w:29.2});l(1591,1849,490);t('BLACK',1636,548,2.1,{w:10.8});t('WHITE',1805,548,2.1,{w:10});
  t('TRANSITION',777,755,2.3,{w:15.8});t('EFFECTS',916,755,2.3,{w:11.3});t('TRANSFORMER',1057,755,2.3,{w:18.7});t('BPM',1190,755,2.3,{w:6.2});
  const cx=197.4,c=Y(652),r=11;g.lineWidth=.4;g.beginPath();g.arc(cx,c,r,Math.PI*.83,Math.PI*2.17);g.stroke();g.fillRect(cx-.5,c-r-2.6,1,2.6);for(const q of [-1,1]){const a=q<0?Math.PI*.83:Math.PI*.17,x=cx+Math.cos(a)*r,y=c+Math.sin(a)*r;g.save();g.translate(x,y);g.rotate(q*.6);poly(g,[[-.8,-.8],[.8,-.8],[0,1.3]]);g.restore()}g.strokeRect(X(1658),Y(728),2,1.5);g.fillRect(X(1752),Y(728),2.2,1.6)},0,(57-57)/C1+0)}
 /* the monitor in its light frame */
 {const g=new T.Group,fw=97.1,fh=63.7/C1;put(g,rb(fw,fh,.5,2,k.mat('#8b8e95',{roughness:.45,metalness:.15})),0,0,0);p1(g,112.5,49.2,.1);const b=new T.Group;b.add(P.holed(P.shape(P.rr(79.7,62.6,1.2)),[P.rr(71.2,53.4,.3).reverse()],2.2,GLOSS,.5));
  const c=canv(320,240,3),m=flat(new T.PlaneGeometry(u(71.4),u(53.6)),new T.MeshBasicMaterial({map:c.t,toneMapped:false}));put(b,m,0,0,.5);p1(b,112.5,49.4,.5);k.part('mon',b);on.push((L,S)=>{V4.lcd(c.g,960,S);c.t.needsUpdate=true})}
 const hue=(key,ms,off)=>{let last='';on.push((L,S)=>{const C=lit(L[key],S),dark=!C||C==V4.OFFC;if(C==last)return;last=C;for(const m of ms){const c=col(dark?off:C);if(!dark&&C=='#ff9a1f')c.setRGB(1,.2,0);else c.convertSRGBToLinear();m.material.color.copy(c).multiplyScalar(dark?1:.12);if(m.material.emissive)m.material.emissive.copy(c).multiplyScalar(dark?0:.5)}})};
 const cap=o=>k.mat('#4d525a',{roughness:.85,metalness:0,...o});
 /* small rectangular buttons */
 const sq=(id,key,x,y)=>{const g=new T.Group;g.add(rb(12.3,8.7,.1,1.6,HOLE));const q=k.ext(P.shape(P.rr(10.9,7.3,1.2)),u(3),cap(),u(.35));g.add(q);p1(g,x,y,.1);k.part(id,g,{press:1});if(key)hue(key,[q],'#4d525a')};
 sq('video','',20.2,34.5);sq('audio','',36.4,34.5);sq('menub','',20.2,69.3);sq('m_out','m_OUTPUT',172.4,39.2);sq('m_in','m_INPUT',188.4,39.2);sq('m_both','m_BOTH',204.5,39.2);sq('freeze','freeze',172.6,66.6);
 /* round buttons */
 const rd=(id,key,x,y,p,o={})=>{const g=new T.Group;g.add(cy(4.75,.15,HOLE));const ring=k.mesh(new T.LatheGeometry([[0,0],[4.45,0],[4.4,2.2],[4.1,2.6],[0,2.6]].map(q=>new T.Vector2(u(q[0]),u(q[1]))),40),cap()),q=cy(3.1,.3,cap(),{top:2.9});ring.rotation.x=Math.PI/2;g.add(ring);put(g,q,0,0,2.6);p(g,x,y,.1);k.part(id,g,{press:1});hue(key,[ring,q],'#3f444c')};
 rd('s_tr','s_TRANSITION',88.2,95.8,p1);rd('s_fx','s_EFFECTS',104.3,95.8,p1);rd('s_tf','s_TRANSFORMER',120.5,95.8,p1);rd('s_bpm','s_BPM',136.4,95.8,p1);
 const led=(id,key,x,y,off)=>{const g=new T.Group;g.add(cy(1.9,.15,HOLE));const o=flat(new T.SphereGeometry(u(1.35),20,12),ink(off));o.scale.z=.6;put(g,o,0,0,.4);p1(g,x,y,.1);k.part(id,g);on.push((L,S)=>{const c=lit(L[key],S);o.material.color.copy(col(c==V4.OFFC?off:c))})};
 led('hdcp','hdcp',53.5,33.6,'#4a1512');led('fadeled','fade',197.4,61.6,'#39401c');
 const lathe=(p,m)=>{const o=k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.x=Math.PI/2;return o};
 /* VALUE: ribbed dial you can push */
 {const g=new T.Group;g.add(cy(8.6,.15,HOLE));g.add(lathe([[0,0],[7.6,0],[7.5,1.4],[6.9,2],[6.6,12.3],[6,13.2],[0,13.2]],KNOB));for(let i=0;i<30;i++){const a=i/30*6.283,q=bx(.55,.55,9.5,KNOB);q.rotation.z=a;put(g,q,Math.cos(a)*6.75,Math.sin(a)*6.75,2.5)}p1(g,46.8,70.2,.1);k.part('value',g,{turn:1})}
 /* knobs with a skirt, a silver top and a white mark */
 const knob=(id,x,y,p,h,f)=>{const g=new T.Group;g.add(lathe([[0,0],[8.9,0],[8.9,1.2],[8.2,2.2],[6.2,3.4],[5.4,5],[4.75,h],[0,h]],KNOB));put(g,cy(4.35,.25,k.mat('#7e8084',{metalness:.5,roughness:.5})),0,0,h);const w=ink('#eceef0');put(g,flat(new T.PlaneGeometry(u(.8),u(2)),new T.MeshBasicMaterial({color:0x050505})),0,3.3,h+.3);const q=flat(new T.PlaneGeometry(u(.8),u(2.3)),w);q.rotation.x=-.7;put(g,q,0,7.4,2.95);p(g,x,y,.1);k.part(id,g,{turn:1});on.push((L,S)=>g.rotation.z=f(S))};
 knob('fade',197.4,75.4,p1,14,S=>-(S.fd||0)*2.35);

 /* ---------- lower part: pixel in the photo of the top, enlarged 2.4 times ---------- */
 {const X=p=>20.4+(p-191)*.122,Y=p=>(138.6+(p-167)/8.2-108)/C2,EDGE=188;
 sheet(f2,225,EDGE,.08,INK,g=>{const t=(q,x,y,h=2.2,o)=>tx(g,q,X(x),Y(y),h,o),bk=(a,b,c,d,e=0)=>{g.save();g.fillStyle=BLK;g.beginPath();g.roundRect(X(a),Y(b),X(c)-X(a),Y(d)-Y(b),1);g.fill();g.restore()};
  bk(113,2,763,150);bk(820,2,1075,278);bk(1133,2,1778,150);bk(680,268,1212,690);
  for(const [a,b,n] of [[236,641,440],[1250,1660,1455]]){poly(g,[[X(a),Y(2)],[X(a+40),Y(44)],[X(b-40),Y(44)],[X(b),Y(2)]],'#2c2d30');t('INPUT SELECT',n,27,2.9,{w:41})}
  [191,356,521,684,1208,1372,1536,1700].forEach((x,i)=>t(String(i%4+1),x,70,3.2,{w:2.9}));t('MEMORY',947,27,2.8,{w:19.4});[[855,200],[855,151],[880,108],[921,84],[971,84],[1014,108],[1038,151],[1038,200]].forEach(([x,y],i)=>t(String(i+1),x,y,2.9));
  g.lineWidth=.45;for(const m of [0,1]){const q=x=>m?1893-x:x;line(g,[[X(q(116)),Y(1048)],[X(q(116)),Y(282)],[X(q(128)),Y(270)],[X(q(643)),Y(270)],[X(q(655)),Y(282)],[X(q(655)),Y(692)]]);poly(g,[[X(q(240)),Y(270)],[X(q(275)),Y(305)],[X(q(500)),Y(305)],[X(q(535)),Y(270)]]);t('EFFECTS',q(387),288,2.6,{c:'#2c2d30',w:24.4});t('CONTROL',m?1370:525,m?353:356,2.2,{w:17.8});
   const cx=X(m?1373:521),c=Y(487);for(let i=0;i<9;i++){const a=Math.PI/2+(150-i*37.5)*Math.PI/180;const x=cx+Math.cos(a)*11,y=c-Math.sin(a)*11,s=i==0||i==4||i==8?2:1.4;g.fillRect(x-s/2,y-s/2,s,s)}}
  [['1',355],['2',487],['3',619],['4',749]].forEach(([n,y])=>{t(n,258,y,3.1);t(n,1637,y-1,3.1)});[['FEEDBACK',358,356,17.2],['NEGATIVE',351,488,15.6],['COLORIZE',353,619,16.3],['MULTI',332,750,10.8]].forEach(([n,x,y,w])=>t(n,x,y,2.4,{w}));
  t('FLIP',1580,354,2.3,{w:7.4});t('CHROMA',1555,472,2.1,{w:14});t('-KEY',1562,498,2.1,{w:7});t('LUMINANCE',1543,604,2.1,{w:17.8});t('-KEY',1543,629,2.1,{w:7});t('P in P',1574,747,2.3,{w:9.3});
  t('TRANSITION',946,322,3,{w:33.4});t('1',718,416,2.7);t('MIX',768,416,2.4,{w:6.2});t('2',840,416,2.7);t('WIPE',893,416,2.4,{w:9});t('3',980,416,2.7);t('EFX',1030,416,2.4,{w:6.3});t('BPM',1143,391,2.4,{w:7.6});t('SYNC',1143,416,2.4,{w:9.6});
  g.beginPath();g.roundRect(X(1094),Y(436),X(1194)-X(1094),Y(535)-Y(436),.8);g.fill();for(const [y,h] of [[543,16],[567,18],[592,18],[618,16],[640,12]])g.fillRect(X(1115),Y(y),7,h/8.2);
  t('A',197,979,7,{w:10.2});t('B',1709,975,7,{w:9});t('TRANSFORMER',343,1069,2.3,{w:26.8});t('TRANSFORMER',1554,1065,2.3,{w:26.8});for(const m of [0,1]){const c=X(m?1555:343),y=Y(868);g.fillRect(m?c+2:c-2.5,y-2,.6,4);poly(g,m?[[c-2.6,y-2],[c-2.6,y+2],[c+1.8,y]]:[[c+2.6,y-2],[c+2.6,y+2],[c-1.8,y]])}
  poly(g,[[X(530),Y(958)],[X(530),Y(998)],[X(551),Y(978)]]);poly(g,[[X(930),Y(1396)],[X(970),Y(1396)],[X(950),Y(1376)]]);
  t('V-4EX',1555,1276,8,{w:50});t('4-CHANNEL VIDEO MIXER',1472,1353,2.8,{w:76})},0,(200-108)/C2-EDGE/2)}
 /* input selectors */
 for(const [b,xs] of [['a',[20.6,40.45,60.5,80.4]],['b',[144.6,164.45,184.5,204.5]]])xs.forEach((x,i)=>{const g=new T.Group;g.add(rb(19.9,17.2,.1,.4,HOLE));put(g,k.ext(P.shape(P.rr(19.2,16.5,.5)),u(4),k.mat('#7f7b79',{roughness:.5,metalness:0}),u(.4)),0,0,.2);put(g,rb(15.2,2.7,.12,.2,dk('#3a3b3f',.5,.2)),0,6,4.2);const l=flat(new T.PlaneGeometry(u(14.8),u(2.3)),ink('#55585e'));put(g,l,0,6,4.36);p2(g,x,138.6,.1);k.part(b+'bus',g,{press:1});on.push((L,S)=>{const c=lit(L[b+(i+1)],S);l.material.color.copy(col(!c||c==V4.OFFC?'#55585e':c))})});
 [161.8,177.7,193.7,209.2].forEach((y,i)=>{rd('afx','ea'+(i+1),20.2,y,p2);rd('bfx','eb'+(i+1),204.5,y,p2)});
 rd('t1','t1',88.2,177.7,p2);rd('t2','t2',104.3,177.7,p2);rd('t3','t3',120.5,177.7,p2);rd('sync','sync',136.4,177.7,p2);
 knob('memory',112.5,139.5,p2,14,S=>1.85-((S.mem||1)-1)*3.7/7);knob('ctla',60.2,177.7,p2,14,S=>2.6-(S.ca??.5)*5.2);knob('ctlb',164.4,177.7,p2,14,S=>2.6-(S.cb??.5)*5.2);
 for(const [id,x] of [['tfa',38.4],['tfb',186.4]]){const g=new T.Group;g.add(rb(19.9,17.2,.1,.4,HOLE));put(g,k.ext(P.shape(P.rr(19,16.3,.5)),u(3.6),k.mat('#30343b',{roughness:.85,metalness:0}),u(.4)),0,0,.2);p2(g,x,237.2,.1);k.part(id,g,{press:1})}
 /* round plate with the tilting fader */
 {const g=new T.Group;g.add(cy(48.3,.1,HOLE,{seg:96}));put(g,cy(47.8,1,SILV,{seg:96,top:47.4}));sheet(g,95,95,1.06,'#0a0b0c',q=>{q.translate(47.5,47.5);const X=p=>(p-947)*.122,Y=p=>(p-977)/8.2;for(const [x,y,s] of [[783,777,1.4],[781,823,1.8],[779,869,2.3],[1117,1050,2.3],[1115,1096,1.8],[1113,1142,1.4],[771,1053,4.1],[770,1099,4.5],[768,1145,4.9],[1128,775,4.9],[1126,821,4.5],[1125,866,4.1],[1123,912,3.9],[773,1010,3.9]])q.fillRect(X(x)-s/2,Y(y)-s/2,s,s);tx(q,'A',X(768),Y(1145),2.8,{c:'#dfe1e4'});tx(q,'B',X(1128),Y(775),2.8,{c:'#dfe1e4'});poly(q,[[X(929),Y(1335)],[X(967),Y(1335)],[X(948),Y(1355)]])},0,0,12);
  for(const x of [-30.5,30.5])for(const y of [-30.3,30.3]){put(g,cy(3.2,.1,HOLE),x,y,1);put(g,cy(2.7,.5,CHR,{top:2.3}),x,y,1);put(g,bx(2.8,.6,.08,HOLE),x,y,1.5);put(g,bx(.6,2.8,.08,HOLE),x,y,1.5)}
  const HH=11,RR=(35*35+HH*HH)/(2*HH),arc=(r,d,n=64)=>{const a=Math.asin(35/RR);return Array.from({length:n+1},(_,i)=>{const t=-a+2*a*i/n;return [Math.sin(t)*r,Math.max(0,Math.cos(t)*r-(RR-HH)-d)]})};
  /* the two silver cheeks: the sides lean inward towards the top */
  for(const q of [-1,1]){const m=k.ext(new T.Shape(arc(RR,0).map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(14.4),k.mat('#8a8c90',{metalness:.35,roughness:.45,side:T.DoubleSide}),0),b=m.geometry.attributes.position;m.geometry.computeBoundingBox();const z0=m.geometry.boundingBox.min.z,z1=m.geometry.boundingBox.max.z;for(let i=0;i<b.count;i++){const h=b.getY(i)/u(HH),t=(b.getZ(i)-z0)/(z1-z0);b.setZ(i,q*(u(3.3)+t*(u(14.4)-u(4.2)*h)))}m.geometry.computeVertexNormals();const w=new T.Group;m.rotation.y=Math.PI/2;m.position.set(0,0,0);w.add(m);const f=new T.Group;f.rotation.x=Math.PI/2;f.add(w);put(g,f,0,0,1)}
  {const m=k.ext(new T.Shape(arc(RR,1.6).map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(6.6),GLOSS,0);m.geometry.computeBoundingBox();m.geometry.translate(0,0,-(m.geometry.boundingBox.min.z+m.geometry.boundingBox.max.z)/2);m.rotation.y=Math.PI/2;const f=new T.Group;f.rotation.x=Math.PI/2;f.add(m);put(g,f,0,0,1)}
  p2(g,112.5,237.2,.05);k.part('plate',g);
  const piv=new T.Group,arm=new T.Group,lx=(p,m)=>{const o=k.mesh(new T.LatheGeometry(p.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.z=-Math.PI/2;return o},RB=dk('#1d1e20',.55,.16);
  arm.add(lx([[3.4,-28],[6.2,-28],[6.7,-27.4],[7.4,-14],[8.7,-4],[8.95,0],[8.7,4],[7.4,14],[6.7,27.4],[6.2,28],[3.4,28]],RB));for(const q of [-1,1]){const e=k.face(arm,q>0?'rear':'front',u(q*26.4),0,0);e.add(cy(3.6,.1,HOLE));put(e,rg(3.5,1.6,.4,NI),0,0,.1);const w=lx([[3.4,q*26],[3.4,q*28]],GLOSS);w.material.side=T.DoubleSide;arm.add(w)}
  put(piv,arm,0,0,71.4);const st=pl([[-2.9,33],[2.9,33],[2.9,60],[5,66],[-5,66],[-2.9,60]],8,RB,.3);st.rotation.x=Math.PI/2;st.position.set(0,u(4),0);piv.add(st);p2(piv,112.5,237.2,-30.6);k.part('fader',piv,{at:[0,0,u(76)]});on.push((L,S)=>piv.rotation.x=.61-1.22*(S.f||0))}

 /* ---------- rear. p = pixel in the photo of the rear, enlarged 2 times ---------- */
 {const e=k.group(root,0,u(94),u(1.75-YC));e.rotation.x=.37;const f=k.face(e,'right',0,0,0);for(const x of [17.4,112.7,207.7])put(f,P.cross(3.2),XC-x,-1.1,.35)}
 const rf=k.face(root,'right',0,0,u(-YC-.1)),rp=(o,x,h,z=0)=>put(rf,o,XC-x,h,z);
 sheet(rf,225,88,.05,INK,g=>{const x=p=>62.4+(p-932)/14.9,y=p=>88-(15.9+(1262-p)/14.7),r=1640,t=(s,a,b,h=2.2,o)=>tx(g,s,x(a),y(b),h,o),bx_=(a,b,c,d)=>{g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(d)-y(b),1.6);g.stroke()},ln=(...p)=>line(g,p.map(q=>[x(q[0]),y(q[1])])),bar=(a,b,c,d)=>g.fillRect(x(a),y(b),x(c)-x(a),y(d)-y(b));g.lineWidth=.35;
  {const X=x(311),Y=y(382);g.fillRect(X-2,Y-1.4,4,3.2);g.beginPath();g.arc(X,Y-1.6,1.4,Math.PI,0);g.lineWidth=.6;g.stroke();g.lineWidth=.35}
  t('OUT/',118,512,2.3,{w:9.6});t('THRU',118,556,2.3,{w:9.6});t('MIDI',447,532,2.4,{w:7.7});ln([314,532],[384,532]);ln([510,532],[578,532]);t('IN',743,532,2.4,{w:3.4});
  bx_(806,380,1072,928);bar(806,380,1072,443);t('AUDIO IN',938,411,2.5,{c:BLK,w:15.8});t('L',846,475,2.2);t('R',846,684,2.2);
  g.beginPath();[[1100,381],[r+265,381],[r+265,926],[1598,926],[1598,1406],[1282,1406],[1282,928],[1100,928]].forEach(([a,b],i)=>i?g.lineTo(x(a),y(b)):g.moveTo(x(a),y(b)));g.closePath();g.stroke();ln([1100,440],[r+265,440]);t('OUTPUT',1498,411,2.5,{w:14.4});t('VIDEO',1229,568,2.2,{w:9.6});for(const a of [1624,r+543]){t('RGB/',a,570,2.2,{w:8.6});t('COMPONENT',a,614,2.2,{w:20.6})}
  bx_(966,957,1253,1406);ln([966,1018],[1253,1018]);t('STREAMING',1109,988,2.4,{w:17.4});t('USB',1109,1365,2.3,{w:6.4});t('HDMI',1438,1035,2.2,{w:8.2});
  bx_(1628,957,r+265,1406);ln([1628,1018],[r+265,1018]);t('PVW OUT',r+124,988,2.4,{w:16.4});
  g.strokeRect(x(r+293),y(262),x(r+1653)-x(r+293),y(1408)-y(262));bar(r+293,262,r+1653,327);t('INPUT',r+973,295,2.6,{c:BLK,w:10.6});ln([r+298,384],[r+580,384]);t('INPUT 4',r+680,384,2.3,{w:12});ln([r+782,384],[r+1032,384],[r+1032,592]);t('S-VIDEO',r+903,571,2.2,{w:13});ln([r+1077,383],[r+1262,383]);t('VIDEO',r+1339,383,2.3,{w:9.7});ln([r+1419,383],[r+1602,383]);t('2',r+1090,437,2.4);t('1',r+1583,437,2.4);t('4',r+1088,860,2.4);t('3',r+1583,860,2.4);poly(g,[[x(r+885),y(632)],[x(r+921),y(632)],[x(r+903),y(648)]]);
  ln([r+1068,648],[r+1202,648],[r+1202,672]);ln([r+1202,874],[r+1202,958],[r+650,958],[r+650,1405]);t('HDMI',r+485,1035,2.2,{w:8.2});ln([r+695,1037],[r+928,1037]);t('HDMI (480p/576p)',r+1142,1037,2.2,{w:27.2});ln([r+1358,1037],[r+1590,1037]);t('4',r+595,1175,2.4);t('3',r+923,1175,2.4);t('2',r+1252,1175,2.4);t('1',r+1582,1175,2.4);
  t('POWER',334,1100,2.4,{w:12.8});t('DC IN',632,1048,2.4,{w:9.4});t('USE ROLAND',611,1370,1.9,{w:14.5});t('PSB-1U',611,1404,1.9,{w:8});t('ADAPTOR ONLY',611,1440,1.9,{w:17.4});
  {const Y=y(1100),c=(a,p)=>{g.beginPath();g.arc(x(a),Y,1.15,0,7);g.stroke();line(g,[[x(a)-.65,Y],[x(a)+.65,Y]]);if(p)line(g,[[x(a),Y-.65],[x(a),Y+.65]])};c(550,1);c(714);line(g,[[x(550)+1.15,Y],[x(632)-1.1,Y]]);line(g,[[x(632),Y],[x(714)-1.15,Y]]);g.beginPath();g.arc(x(632),Y,1.1,.7,5.6);g.stroke();g.beginPath();g.arc(x(632),Y,.45,0,7);g.fill()}
  ln([170,1290],[170,1348]);ln([140,1348],[200,1348]);for(const a of [142,161,180,198])ln([a,1348],[a-10,1366])},0,44,10);
 const HS=(x,h)=>rp(P.cross(2.8),x,h);[16.3,38.3,60.2,82.2,106.3,128.3].forEach((x,i)=>{const g=new T.Group;g.add(P.hdmi());rp(g,x,15.9);k.part(['ihdmi','ihdmi','ihdmi','i4hdmi','pvw','ohdmi'][i],g);HS(x,24.8)});HS(150.2,26.2);HS(24.5,57.4);HS(47.5,57.4);HS(134.3,57.4);HS(155.6,55.6);HS(182.1,64.8);HS(208,64.8);
 const bnc=()=>{const g=new T.Group;g.add(cy(7,.8,k.mat('#8f918f',{metalness:.7,roughness:.4})));put(g,rg(6.7,5.2,1.6,NI),0,0,.8);put(g,rg(5.2,4.1,11,NI),0,0,.8);for(const a of [0,Math.PI]){const b=cy(1,1.6,NI);b.rotation.y=Math.PI/2;b.rotation.x=0;put(g,b,Math.cos(a)*5.1-(a?1.6:0),0,7.5)}put(g,cy(4.1,.2,HOLE),0,0,1);put(g,rg(2.3,.7,9,k.mat('#9a9890',{roughness:.5})),0,0,1);put(g,cy(.7,8.4,GOLD),0,0,1);return g};
 for(const [x,h,id] of [[16.3,65.9,'ivideo'],[34.4,65.9,'ivideo'],[16.3,48.9,'ivideo'],[34.4,48.9,'ivideo'],[142.5,50.3,'ovideo']]){const g=bnc();rp(g,x,h);k.part(id,g)}
 for(const [x,id] of [[78.3,'i4rgb'],[115.5,'orgb']]){const g=new T.Group,sh=(w,h)=>[[-w/2+1,h/2],[w/2-1,h/2],[w/2,h/2-1],[w/2-1.6,-h/2+1],[w/2-2.6,-h/2],[-w/2+2.6,-h/2],[-w/2+1.6,-h/2+1],[-w/2,h/2-1]].reverse();g.add(pl(sh(20,12.2),.9,NI,.1));put(g,pl(sh(17.8,9.8),4.6,CHR,.3),0,0,.8);put(g,pl(sh(16.4,8.4),.15,dk('#101113',.6,.1)),0,0,5.75);for(const [y,o] of [[2.3,0],[0,-1.1],[-2.3,0]])for(let i=0;i<5;i++)put(g,cy(.55,.05,HOLE,{seg:12}),-4.6+i*2.3+o,y,5.92);for(const q of [-1,1]){put(g,cy(2.9,4.4,NI,{seg:6}),q*12.5,0,0);put(g,cy(1.4,.06,HOLE),q*12.5,0,4.4)}rp(g,x,48.9);k.part(id,g)}
 {const g=new T.Group;g.add(rg(6.6,5.9,.5,GLOSS));g.add(cy(5.9,.1,HOLE));put(g,rg(5.9,5.1,1.2,CHR));put(g,cy(4.3,.7,dk('#17181a',.6,.1)),0,0,.1);for(const [a,b] of [[-2.2,1.1],[2.2,1.1],[-2.5,3],[2.5,3]])put(g,cy(.5,.05,HOLE),a,b-1.2,.8);put(g,bx(2.6,1.6,.06,HOLE),0,-2.4,.8);put(g,bx(3.4,1.6,1,HOLE),0,4.6,.2);rp(g,54.6,50.3);k.part('i4sv',g)}
 for(const [h,c] of [[62.7,'#e2e2dd'],[48.9,'#c22a1d']]){const g=new T.Group;put(g,rg(5,3.9,1,CHR));put(g,rg(4.2,3.5,7.6,CHR));put(g,cy(3.5,.2,HOLE));put(g,rg(3.45,1.8,6.7,k.mat(c,{roughness:.45,metalness:0})),0,0,.2);put(g,cy(1.8,.3,HOLE),0,0,.2);put(g,rg(1.75,1.4,6,NI),0,0,.2);rp(g,162.6,h);k.part('ain',g)}
 for(const [x,id] of [[208,'midiout'],[182.1,'midiin']]){const g=new T.Group;g.add(rg(8.6,7.7,1.6,k.mat('#b9bbbd',{metalness:.6,roughness:.4})));g.add(cy(7.7,.6,GLOSS));put(g,rg(7.7,6.6,1.1,GLOSS),0,0,.4);put(g,bx(2.6,1.6,1,HOLE),0,6,.65);for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/4+.0,X=Math.cos(a)*4.4,Y=Math.sin(a)*4.4;put(g,cy(.9,.06,HOLE),X,Y*.9+.4,.62)}rp(g,x,52.1);k.part(id,g)}
 {const g=new T.Group;g.add(rb(11.8,11,.5,.4,NI));put(g,pl([[-5.2,-4.9],[5.2,-4.9],[5.2,2.6],[3,4.9],[-3,4.9],[-5.2,2.6]].reverse(),.1,HOLE),0,0,.5);put(g,rb(5.6,3.4,.9,.2,dk('#2a2b2e',.6,.1)),0,-.4,.5);for(const [a,b] of [[-1.3,1.4],[1.3,1.4],[-1.3,-2.2],[1.3,-2.2]])put(g,bx(.9,.2,.7,GOLD),a,b,.5);rp(g,150.2,18.4);k.part('usb',g)}
 {const g=new T.Group;put(g,rb(9.9,24,3.4,.8,dk('#2b2d31',.5,.25)),0,0,1.6);put(g,cy(3.6,1.7,dk('#111214',.5,.15)));put(g,cy(3.7,.1,HOLE),0,0,5);put(g,P.cross(3),0,0,5);const p=cy(1.5,8,dk('#2b2d31',.5,.25));p.rotation.y=Math.PI/2;put(g,p,3,0,3);rp(g,169.7,16.8);k.part('hook',g)}
 {const g=new T.Group;g.add(rb(9.7,11.8,1,.4,GLOSS));put(g,rg(3.5,3,.4,dk('#1b1c1e',.4,.2)),0,0,1);put(g,cy(3,.06,HOLE),0,0,1);put(g,cy(.9,1,CHR),0,0,1);rp(g,182.5,18);k.part('dc',g)}
 {const g=new T.Group;g.add(rb(8.6,13.5,.3,.8,HOLE));const b=rb(6.6,11.8,2.4,.4,dk('#0b0c0d',.35,.3));put(g,b,0,0,.2);rp(g,202.3,17.7);k.part('power',g,{press:1})}
 {const g=new T.Group;g.add(rg(2.9,2.3,.3,CHR));g.add(cy(2.6,1.9,CHR,{top:2.3}));put(g,bx(3,.7,.1,HOLE),0,0,1.9);put(g,bx(.7,3,.1,HOLE),0,0,1.9);rp(g,213.3,17);k.part('gnd',g)}
 {const g=new T.Group;g.add(rb(3.8,8,.15,1.9,GLOSS));put(g,rb(2.7,6.8,.1,1.35,HOLE),0,0,.15);rp(g,197,75.5);k.part('lock',g)}
 P.backlight(root);P.finish(root);
}
