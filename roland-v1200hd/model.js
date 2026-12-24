/* Roland V-1200HD in 3D. All numbers are millimetres. Scale: 1/50 unit per mm. Case 430 mm wide, 482 mm with the rack ears, 133 mm high, 344 mm deep up to the front plate.
   Sizes and the places on the front, top and right side were measured in Roland's dimension drawing (Owner's Manual, page 33). The rear comes from Roland's straight photo of the back,
   the left side from a photo at an angle, the feet from page 14 and the cord hook from pages 12 and 17.
   x = from the middle (seen from the front), y = up from the middle of the case, d = distance behind the front plate. */
const V12H0={lk:0,dc:0,ac:0};
function buildV12H(k){
 const s=1/50,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,ZF=172,HH=66.5,W=430,root=k.group(null,0,0,0);
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),COVER=dk('#1a1b1d',.82,.07),PAN=dk('#1d1e20',.75,.08),EAR=dk('#1c1d1f',.85,.06),FRONT=dk('#202124',.8,.07),RUB=dk('#0f1010',.95,.03),HOLE=new T.MeshBasicMaterial({color:'#020202',toneMapped:false}),KEY=dk('#121314',.5,.14),GLOSS=dk('#08090a',.35,.18),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),SIL=k.mat('#c3c5c7',{metalness:.85,roughness:.38});
 const on=[];let cur={};k.screens.push(S=>{cur=S;const L=S.lt||(S.off?V12H0:{lk:1,dc:0,ac:1});on.forEach(f=>f(L,S))});
 const face=(n,x,y,z)=>k.face(root,n,u(x),u(y),u(z));
 const F=face('left',0,0,ZF-17.5),FE=face('left',0,0,ZF-16.1),B=face('right',0,0,ZF-344),TP=face('top',0,HH,0),BT=face('bottom',0,-HH,0),L_=face('front',-215,0,0),R_=face('rear',215,0,0),LX=d=>ZF-d,RX_=d=>d-ZF;
 const block=(w,h,d0,d1,y,m,b)=>{const o=rb(w,h,d1-d0,1,m,b);put(F,o,0,y,17.5-d1);return o};

 /* ---------- case: body, lid that folds over the top, sides and rear edge ---------- */
 block(428,131,18,343.5,0,PAN,0);block(430,132.6,38.8,344,.2,COVER,.5);block(429.4,132.6,17.5,38.3,.2,FRONT,.4);
 const screw=(f,x,y,r=2.9,z=0,m)=>{const g=new T.Group;g.add(cy(r,.55,m||k.mat('#17181a',{metalness:.5,roughness:.4})));put(g,cy(r*.96,.7,m||k.mat('#17181a',{metalness:.5,roughness:.4}),{top:r*.55}),0,0,.55);put(g,bx(r*1.05,r*.28,.12,HOLE),0,0,1.2);put(g,bx(r*.28,r*1.05,.12,HOLE),0,0,1.2);put(f,g,x,y,z);return g};
 for(const x of [-190.2,-65.4,64.8,190.2])screw(TP,x,28.4-ZF,3.3);
 const vent=(f,x,y,w,h)=>{const g=new T.Group;g.add(rb(w,h,.1,Math.min(w,h)/2,HOLE));put(f,g,x,y,0);k.part('vents',g)};
 for(let i=0;i<80;i++){const x=-198+i*5.005;for(const d of [324.1,309])vent(TP,x,d-ZF,1.9,10)}
 for(const [f,X] of [[L_,LX],[R_,RX_]]){for(let i=0;i<40;i++)for(const y of [14,29.05])vent(f,X(320.9-5*i),HH-y,1.9,10);for(let i=0;i<20;i++)for(const y of [44.1,59.2])vent(f,X(225.7-5*i),HH-y,1.9,10);put(f,cy(1.9,.1,HOLE),X(258.5),HH-125.9,0)}
 for(let c=0;c<6;c++)for(let i=0;i<(c%2?9:10);i++){const g=new T.Group;g.add(cy(2.5,.1,HOLE,{seg:20}));put(R_,g,RX_(316-(c%2?3.5:0)-7.02*i),HH-66.2-5.95*c,0);k.part('vents',g)}
 for(let i=0;i<13;i++)for(const y of [65.8,88.3,100.3,112.5])vent(L_,LX(315.9-5*i),HH-y,1.9,8.6);
 /* rack ears: brackets screwed to the sides */
 for(const q of [-1,1]){const g=new T.Group,slot=y=>P.rr(10.3,7.2,3.4,q*(232.65-228),y).reverse();put(g,P.holed(P.shape(P.rr(26,133,1.8)),[slot(44.9),slot(-44.3)],2.4,EAR,.3),q*228,0,-2.4);put(FE,g,0,0,0);k.part('ears',g);
  const f=q<0?L_:R_,X=q<0?LX:RX_,b=new T.Group;b.add(rb(79,133,2.4,1.2,EAR,.3));for(const [d,y] of [[86.3,0],[71.3,45],[71.3,-45],[28.2,40],[28.2,-40]])screw(b,X(d)-X(57.5),y,2.7,2.4);put(f,b,X(57.5),0,0);k.part('ears',b)}
 /* rubber feet */
 for(const x of [-164.6,164.6])for(const d of [83,302.5]){const g=new T.Group;g.add(rb(35,35,6,4,RUB,1.2));put(BT,g,x,ZF-d,0);k.part('feet',g)}

 /* ---------- printing ---------- */
 const sheet=(f,w,h,z,sc,X0,Y0,draw,color='#c9cbcc',bk)=>{const q=6,c=document.createElement('canvas');c.width=Math.round(w*q);c.height=Math.round(h*q);const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,bk||0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.translate(c.width/2,c.height/2);g.scale(q/sc,q/sc);g.translate(-X0,-Y0);g.fillStyle=g.strokeStyle=color;draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 /* h = height of a capital in drawing units; w = width of the whole text */
 const tx=(g,s,x,y,h,o={})=>{g.save();if(o.c)g.fillStyle=o.c;g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const line=(g,...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)i+2<p.length?g.arcTo(p[i],p[i+1],p[i+2],p[i+3],3):g.lineTo(p[i],p[i+1]);g.stroke()};

 /* ---------- front. X, Y = dot in the drawing of page 33 at 600 dpi ---------- */
 const X=p=>(p-943)/3.718,Y=p=>66.5-(p-73)/3.718;
 {const g=new T.Group,c=document.createElement('canvas');c.width=1024;c.height=512;const q=c.getContext('2d');q.fillStyle='#8b8d90';q.fillRect(0,0,1024,512);let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<5200;i++){const v=Math.round(112+rnd()*62);q.fillStyle=`rgba(${v},${v+1},${v+3},.33)`;q.fillRect(rnd()*1024-120,Math.floor(rnd()*512),90+rnd()*260,1)}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.repeat.set(1/u(431),1/u(119));t.offset.set(.5,.5);
  const pts=[],a=(x,y)=>pts.push([X(x),Y(y)]);const o=[[150,73],[144,79],[144,503],[150,509],[1041,509],[1046,506],[1096,438],[1101,435],[1736,435],[1742,429],[1742,79],[1736,73]];o.forEach(p=>a(...p));
  const m=k.mat('#ffffff',{metalness:.45,roughness:.42});const b=pl(pts,4,k.mat('#a4a6a9',{metalness:.7,roughness:.4}),.35);g.add(b);
  const sh=new T.ShapeGeometry(P.shape(pts.map(p=>p)),6),fm=new T.MeshPhysicalMaterial({map:t,color:'#b9bbbf',metalness:.35,roughness:.45,envMapIntensity:.6}),fo=new T.Mesh(sh,fm);fo.receiveShadow=true;put(g,fo,0,0,4.38);
  put(F,g,0,0,13.1);k.part('plate',g,{at:[u(-20),u(8),u(4.5)]});
  for(const [x,y] of [[180,110],[943,110],[1706,110],[1706,400],[180,474.5],[943,474.5]]){put(F,cy(3.4,13.2,NI2),X(x),Y(y),0);const w=new T.Group;w.add(cy(4,1.7,CHR,{top:3.6}));put(w,rg(2.9,2.1,.35,NI2),0,0,1.7);const hx=cy(1.75,.12,HOLE,{seg:6});put(w,hx,0,0,1.72);put(F,w,X(x),Y(y),17.5);k.part('plate',w)}}
 sheet(F,426,130,17.75,3.4855,840,232,g=>{g.fillStyle='#c9662a';tx(g,'MULTI-FORMAT VIDEO SWITCHER',1231,43,8.4,{w:238});tx(g,'V-1200HD',1443,40,17,{w:169})});
 sheet(F,426,131,.12,3.4855,840,232,g=>{const t=(s,x,y,h=8,o)=>tx(g,s,x,y,h,o);t('MENU',1100,373,8,{w:36});t('ENTER',1155.6,373,8,{w:40});t('DEC',1211.5,373,8,{w:25});t('INC',1267,373,8,{w:21});t('LINK',1316,373,8,{w:25});t('FAN',1344.5,373,8,{w:21});t('DC',1372,373,8,{w:16});t('AC',1400,373,8,{w:15});t('USB',1009.5,422.5,8,{w:24});g.lineWidth=1.6;g.beginPath();g.arc(1555,392.5,5.6,-.95,Math.PI+.95);g.stroke();line(g,1555,384,1555,392)});
 const usb=(w=14)=>{const g=new T.Group;g.add(rb(w+1.6,7.2,.12,.6,HOLE));g.add(P.fr(w,5.6,.8,.4,.4,CHR));put(g,rb(w-3,2,.8,.2,k.mat('#17181a')),0,.55,.1);for(let i=0;i<4;i++)put(g,bx(1,.1,.75,P.GOLD),-3.4+i*2.27,-.5,.1);return g};
 {const g=usb();put(F,g,X(1125.5),Y(500.5),0);k.part('usbf',g);screw(F,X(1125),Y(479.5),2.4);const st=new T.Group;put(st,rb(12,4.4,7,.4,SIL,.2),0,0,0);put(st,rb(17,8,34,1.6,dk('#26282b',.5,.15),.6),0,0,7);put(F,st,X(1125.5),Y(500.5),.2);st.traverse(o=>o.raycast=()=>{});on.push((L,S)=>st.visible=!!S.stick)}
 for(const [id,x] of [['menu',1222],['enter',1281.5],['dec',1341],['inc',1400.5]]){const g=new T.Group;put(F,rb(9.6,9.6,.12,1.9,HOLE),X(x),Y(499),.02);const c=k.ext(P.shape(P.rr(7.7,7.7,1.1)),u(2.4),KEY,u(.7));put(g,c,0,0,.05);for(let i=0;i<9;i++){const t=(i-4)/4;put(g,bx(6.2,.62,.1,dk(['#0c0d0e','#17181a','#232528','#2e3033','#35373a','#2e3033','#1d1f21','#121314','#0b0c0d'][i],.45,.1)),0,-t*2.6,3.08)}put(F,g,X(x),Y(499),0);k.part(id,g,{press:1})}
 const lamp=(key,x)=>{const g=new T.Group;g.add(rb(3.1,7,.1,.3,HOLE));const o=flat(new T.PlaneGeometry(u(2.5),u(6.3)),ink('#6d7073'));put(g,o,0,0,.2);put(F,g,X(x),Y(499),0);k.part('leds',g);on.push(L=>o.material.color.copy(col(L[key]?'#12ea52':'#6d7073')))};
 lamp('lk',1453);lamp('fan',1482.5);lamp('dc',1512);lamp('ac',1542);
 {const g=new T.Group,cx=X(1633.5),cyy=Y(496.5);g.add(P.fr(27.2,21.8,1.2,3.4,.8,GLOSS));g.add(rb(26,20.6,.12,.5,HOLE));for(const q of [-1,1])put(g,rb(2.6,20.8,1.8,.5,dk('#1a1b1d',.45,.15),.3),q*11.2,0,0);const c=new T.Group,pr=[];for(let i=0;i<=10;i++){const t=i/10*2-1;pr.push(new T.Vector2(u(t*8.9),u(2.6-1.6*(1-t*t))))}pr.push(new T.Vector2(u(8.9),u(-1)),new T.Vector2(u(-8.9),u(-1)));const cap=k.ext(new T.Shape(pr),u(17),dk('#191a1c',.4,.18),u(.3));cap.rotation.y=Math.PI/2;cap.rotation.z=Math.PI/2;cap.position.set(0,0,0);const w=new T.Group;w.rotation.set(0,0,0);const o=new T.Group;o.add(cap);o.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(o),ct=bb.getCenter(new T.Vector3);cap.position.sub(ct);cap.position.z+=u(1.6);c.add(o);put(g,c,0,.8,.3);put(F,g,cx,cyy,0);k.part('pwr',g,{press:1,at:[0,0,u(3)]});on.push((L,S)=>c.rotation.x=S.pw===0?-.05:.05)}

 /* ---------- rear. RX, RY = pixel in Roland's straight photo of the back, 1680 px wide, 3.917 px per mm ---------- */
 const K=3.917,RX=p=>(p-840)/K,RY=p=>66.5-p/K,bp=(o,x,y,z=0)=>put(B,o,RX(x),RY(y),z);
 {const o=P.rr(430,133,.8),n=[],yT=RY(38),yB=RY(511),xL=RX(36),xR=RX(1645),a=x=>n.push(x);
  /* opening of the lid, with a round notch at the upper screw on both sides */
  a([xL,yB]);a([xR,yB]);a([xR,RY(110)]);a([xR,RY(76)]);a([xR,yT+0]);a([xL,yT]);a([xL,RY(76)]);a([xL,RY(110)]);
  put(B,P.holed(P.shape(o),[n.slice().reverse()],1.2,COVER,.2),0,0,-.4)}
 for(const x of [137,605,1075,1545])screw(B,RX(x),RY(20),2.7,.7);for(const [x,y] of [[22,92],[1657,92],[21,452],[1660,450]]){put(B,cy(4.6,.5,PAN),RX(x),RY(y),.5);screw(B,RX(x),RY(y),2.9,.9)}
 const slot=(x,y)=>{const g=new T.Group;g.add(rb(10,2.5,.1,1.2,HOLE));bp(g,x,y,.02);k.part('vents',g)};
 for(const x of [90,136.7,183.7,230.3,277.3])for(const y of [155,174])slot(x,y);
 for(let i=0;i<18;i++)for(const y of [155,174])slot(800.7+i*46.92,y);for(const y of [193.7,213.3,232.8,252.3])for(const x of [800.7,847.6,894.5,1598.3])slot(x,y);
 for(let i=0;i<8;i++){slot(761.3+i*46.95,313);slot(1242.3+i*46.92,313)}for(const x of [1000,1046.8,1093.7,1226.7,1273.7,1320.7])slot(x,54);
 for(const x of [570,616.5,663])for(const y of [379.6,398.8,418.4,437.8,457,476.8])if(x>600||y<450)slot(x,y);
 sheet(B,412,122,.06,K,840,274,g=>{const G='#b4b6b8',D='#1b1c1e',t=(s,x,y,h=8.4,o)=>tx(g,s,x,y,h,o),l=(...p)=>line(g,...p);g.lineWidth=1.5;g.fillStyle=g.strokeStyle='#c4c6c8';
  g.save();g.lineWidth=2.4;g.strokeStyle='#8e9194';line(g,37,510,37,39,1643,39,1643,510);g.restore();
  const bar=(x0,x1,y0,y1,s,f,o={})=>{if(f){g.fillStyle=G;g.fillRect(x0,y0,x1-x0,y1-y0);g.fillStyle='#c4c6c8'}else g.strokeRect(x0,y0,x1-x0,y1-y0);if(s)t(s,o.x||(x0+x1)/2,(y0+y1)/2,o.h||9.6,{c:f?D:0,w:o.w})};
  const num=(n,x,y,f)=>{const w=n.length>1?20:20;g.beginPath();g.roundRect(x-10,y-7.7,w,15.4,1.5);if(f){g.fillStyle=G;g.fill();g.fillStyle='#c4c6c8'}else g.stroke();t(n,x,y,9.2,{c:f?D:0})};
  t('TALLY/GPIO',176.5,120.7,8.8,{w:83});t('USB',129.5,197.3,8.8,{w:28});t('LAN',235.3,197.3,8.8,{w:28});t('POWER',104.6,337.6,9,{w:51});t('ON',172.7,379.5,8.8,{w:20});
  /* SDI IN */
  l(304.5,46,304.5,145,419,145);line(g,419,145,575,145);l(627,145,667,145);l(720,145,959.5,145,959.5,46);l(575,145,580,145);bar(308,956,46,62,'SDI IN',1,{x:631,w:39});
  l(723,115.3,787,115.3);l(870,115.3,935,115.3);t('Embedded Audio',829,118.5,6.6,{w:78});[346,410,476.6,539.2,605.6,668,734.3,797,863.3,925.7].forEach((x,i)=>num(String(i+1),x,132.3,1));
  /* SDI OUT */
  l(967,46,967,145,1356,145,1356,46);bar(972,1352,46,62,'SDI OUT',0,{x:1161.5,w:56});l(989,115.3,1053,115.3);l(1135,115.3,1200,115.3);t('Embedded Audio',1095,118.5,6.6,{w:78});[1000,1062.6,1129,1191.6,1258,1320.5].forEach((x,i)=>num(String(i+1),x,132.3));
  /* HDMI, upper row */
  l(1364,46,1364,145,1554,145,1554,46);bar(1368,1550,46,62,'HDMI IN',1,{x:1461.5,w:54});num('1',1415,132,1);num('2',1508.5,132,1);t('VIDEO',1461.4,132,9.2,{w:42});
  l(1561.5,46,1561.5,145,1641.5,145,1641.5,46);bar(1566,1639,46,60.5,'',0);t('HDMI',1579,54.2,8.6,{w:24});t('OUT',1627,54.2,8.6,{w:21});bar(1565.5,1639,64,140,'',1);t('4:2:2',1621.5,77.5,7.6,{c:D,w:28});t('MULTI-VIEW 1',1604,129.7,8.8,{c:D,w:67});
  /* XLR */
  l(304.5,288,304.5,157.5,576,157.5);l(624,157.5,674,157.5);l(716,157.5,756.5,157.5,756.5,288);['1: GND','2: HOT','3: COLD'].forEach((s,i)=>t(s,317.5,170+i*11.8,7.6,{a:'left',w:[39,37,46][i]}));t('ANALOG',337.3,222,8,{w:39});t('AES/EBU',338.5,260,8,{w:45});g.lineWidth=1.1;l(320.7,227,320.7,240);l(357.7,240,357.7,254.5);g.beginPath();g.arc(320.7,240.7,2.3,0,7);g.arc(357.7,240.7,2.3,0,7);g.fill();g.lineWidth=1.5;
  t('L/1-2',390,260,7.6,{w:31});t('R/3-4',483.7,260,7.6,{w:33});t('L/1-2',577.8,260,7.6,{w:31});t('R/3-4',671.5,260,7.6,{w:33});bar(308.5,553,273.5,288,'AUDIO OUT',0,{x:430.5,w:77});bar(559,752,273,288.5,'AUDIO  IN',1,{x:655,w:65});
  /* reference */
  t('REFERENCE',984.5,200,9.6,{w:83});l(930,208.5,1039,208.5);t('OUT/',952.5,277.5,8.6,{w:33});t('THRU',952.5,288.7,8.6,{w:34});t('IN',1015.5,288.7,8.6,{w:14});
  /* HDMI, lower row */
  l(1066.8,184,1066.8,294,1169,294,1169,184);bar(1070.5,1164.5,185,200,'HDMI OUT',0,{h:9.4,w:69});bar(1070.5,1164.5,203,290,'',1);t('(MENU)',1090.5,231.3,7.6,{c:D,w:37});t('4:4:4',1147,231.3,7.6,{c:D,w:28});t('MULTI-VIEW 2',1112,281.3,8.8,{c:D,w:78});
  l(1175.5,184,1175.5,294,1368,294,1368,184);bar(1180.5,1363.5,185,200,'HDMI OUT',0,{h:9.4,w:69});num('1',1218.5,281,0);num('2',1320.2,281,0);l(1375.5,184,1375.5,294,1571.5,294,1571.5,184);bar(1379.5,1567,185,200,'HDMI IN',1,{x:1473,h:9.4,w:54});num('3',1422,281,1);num('4',1523.6,281,1);
  /* lower part */
  t('AC IN',273.4,341.6,8.6,{w:35});t('“See Owner’s Manual/',273,355.4,6,{w:103});t('Voir cahier d’instruction.”',274,364.7,6,{w:116});t('DC IN',368,341.8,8.6,{w:36});t('24 V/10 A',368,357,8,{w:52});g.lineWidth=1.4;l(368,366,368,383.4,417,383.4);g.lineWidth=1.5;
  l(403.5,300,403.5,355.3,445,355.3);l(496.5,355.3,536,355.3,536,300);t('RS232',470,356,8.6,{w:41});l(544,300,544,355.3,586,355.3);l(636,355.3,677,355.3,677,300);t('RS422',611,356,8.6,{w:41});
  g.lineWidth=1.2;g.beginPath();g.arc(383.3,451,14,0,7);g.stroke();for(const [x,y] of [[375,451],[379.3,458.7],[388,456.6],[392.6,449.4]]){g.beginPath();g.arc(x,y,2.1,0,7);g.stroke()}t('1',365.7,451,6.4);t('2',369,464.5,6.4);t('3',397,464.5,6.4);t('4',402.5,449.8,6.4);g.strokeRect(357,472.5,53,23);l(357,484,410,484);l(394.5,472.5,394.5,495.5);t('pin 1,3',375.6,478,6.2,{w:31});t('pin 2,4',375.6,490,6.2,{w:31});t('−',402.3,478.5,6);t('+',402.3,490,6);
  l(570.3,487,570.3,498);l(561,498,579,498);for(const x of [562.5,570,577.5])l(x,498,x-3,502);
  t('EXPANSION SLOT A',926,499.5,8.8,{w:135});t('EXPANSION SLOT B',1406.5,499.5,8.8,{w:135});g.strokeStyle='#8e9194';g.strokeRect(690,329.5,473.5,159);g.strokeRect(1171,329.5,471,159)},undefined,-3.4);
 const part=(id,g,x,y,o)=>{bp(g,x,y);k.part(id,g,o)};
 const D=dx=>(w,h,t,r)=>{w+=dx;const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 const row=(n,p,y,o=0)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*p+o,y]);
 const dsub=(dx,pins,male)=>{const g=new T.Group,d=D(dx);g.add(P.holed(P.shape(P.rr(20.4+dx,11.6,2)),[d(17.9,9.5,1.75,1.9).reverse()],1,CHR,.25));put(g,P.holed(P.shape(d(18.3,9.9,1.8,2)),[d(17.1,8.7,1.75,1.9).reverse()],4.6,CHR,.3),0,0,.9);g.add(pl(d(17.4,9,1.75,1.9),male?1.4:4.6,k.mat('#101112',{roughness:.6})));for(const [x,y] of pins)if(male)put(g,cy(.5,3.8,P.GOLD,{seg:14,top:.3}),x,y,1.4);else put(g,cy(.75,.12,HOLE),x,y,4.6);
  for(const a of [-1,1]){const x=a*(12.6+dx/2);put(g,cy(3.1,2.6,NI,{seg:6}),x,0,0);put(g,rg(2.3,1.35,1.4,CHR),x,0,2.6);put(g,cy(1.35,.2,HOLE),x,0,3.1)}return g};
 part('tally',dsub(22.3,[...row(13,2.76,1.4),...row(12,2.76,-1.4)]),176.3,81);
 part('rs232',dsub(0,[...row(5,2.76,1.4),...row(4,2.76,-1.4)],1),468.8,324.2);part('rs422',dsub(0,[...row(5,2.76,1.4),...row(4,2.76,-1.4)]),610.2,324.2);
 const bnc=()=>{const g=new T.Group,o=[];for(let i=0;i<48;i++){const a=i/48*Math.PI*2;o.push([Math.cos(a)*6,Math.max(-5.2,Math.min(5.2,Math.sin(a)*6))])}g.add(pl(o,1.7,NI,.2));put(g,cy(5.3,.8,NI2),0,0,1.7);put(g,rg(4.85,3.95,9.5,NI),0,0,2.5);put(g,rg(5.05,3.95,.6,NI),0,0,11.9);put(g,cy(3.95,.3,NI2),0,0,2.5);put(g,cy(3.35,7.6,k.mat('#cfcdc4',{roughness:.5,metalness:0})),0,0,2.8);put(g,rg(1.1,.5,1,P.GOLD),0,0,10.2);put(g,cy(.5,.2,HOLE),0,0,10.5);for(const q of [-1,1]){const h=new T.Group,p=cy(.95,1.5,NI,{seg:16});p.rotation.y=q*Math.PI/2;h.add(p);put(g,h,q*4.6,0,8.6)}return g},sil=(x,y,r=2.6)=>screw(B,RX(x),RY(y),r,.05,k.mat('#c9ccce',{metalness:.85,roughness:.3}));
 for(const x of [345.7,408,474.3,537.3,603,666,733.3,795.7,862.7,925.3])part('sdiin',bnc(),x,93);for(const x of [1000,1063,1129.7,1191.7,1258,1320.7])part('sdiout',bnc(),x,93);for(const x of [952.3,1016])part('ref',bnc(),x,247.3);
 for(const x of [378.3,508,636.7,765.3,894,1031.3,1160,1289.3])sil(x,75.7);sil(984.3,230);
 for(const [x,y] of [[77.7,129.7],[379,129.7],[766,130],[1161,130],[1556,129],[1166,283.7],[1621,282.7],[66.7,278],[574.7,279],[709.7,282]])screw(B,RX(x),RY(y),2.9,.05);
 for(const [id,x,y] of [['hin12',1414.7,96.7],['hin12',1508.3,96.7],['mv1',1602.3,96.7],['mv2',1117.3,251.7],['hout',1218.3,251.7],['hout',1320.3,251.7],['hin34',1422.3,251.7],['hin34',1523,251.7]]){const g=new T.Group;put(g,P.hdmi(),0,0,.02);part(id,g,x,y);screw(B,RX(x),RY(y<200?62.3:217.3),2.6,.05)}
 for(const [id,kd,x,y] of [['aout','m3',415,211],['aout','m3',508.7,211],['ain','f3',602.7,211],['ain','f3',696.3,211]])part(id,P.xlr(kd),x,y,{at:[0,0,u(4)]});
 {const g=new T.Group;g.add(P.fr(7.4,4.8,1,.7,.4,k.mat('#c9ccce',{metalness:.7,roughness:.35})));g.add(rb(6.4,3.8,.1,.2,HOLE));const o=rb(2.4,3.2,2.2,.3,KEY,.2);put(g,o,0,0,.2);part('asel',g,338.3,240.5);on.push((L,S)=>o.position.x=u(S.aud==='aes'?1.6:-1.6))}
 {const g=usb();part('usbr',g,129.7,244);screw(B,RX(129.3),RY(222.5),2.5,.05)}
 {const g=new T.Group,j=P.rj45(false);j.scale.set(.9,1.17,1);g.add(j);part('lan',g,235.3,234)}
 /* cord hook: a clip with a ring, held by one screw */
 {const g=new T.Group,M=k.mat('#c9ccce',{metalness:.8,roughness:.34});put(g,rb(10.4,17,1.2,2,M,.2),0,1.5,0);const n=36,r=4.6;for(let i=0;i<n;i++){const a=-Math.PI/2+(i+.5)/n*Math.PI*1.82,h=new T.Group;put(h,bx(10.4,r*Math.PI*1.82/n+.1,1.1,M),0,0,-.55);h.rotation.x=a-Math.PI/2;put(g,h,0,9.6+r*Math.cos(a),5.2+r*Math.sin(a))}
  part('hook',g,64.3,217,{at:[0,u(4),u(5)]});const w=screw(g,0,-1.5,3.4,1.2,k.mat('#d6d8da',{metalness:.85,roughness:.28}));}
 /* mains switch, mains inlet, DC inlet, ground */
 {const g=new T.Group;g.add(rb(21.8,30.4,2,.6,GLOSS,.3));for(const q of [-1,1])put(g,rb(2.4,34.4,8,.6,PAN,.4),q*12.8,0,0);put(g,rb(18.6,26,.14,.3,HOLE),0,0,2);const c=new T.Group;put(c,rb(17.8,25,3.6,.6,dk('#141516',.45,.16),.5),0,0,0);put(c,bx(17.2,.4,.1,dk('#2b2d2f',.5,.1)),0,7.6,3.6);put(g,c,0,0,1.5);part('main',g,104,417.5,{at:[0,0,u(6)]});on.push((L,S)=>c.rotation.x=S.sw===0?.12:-.12)}
 {const g=new T.Group,o=[[-10.6,-8.6],[10.6,-8.6],[11.6,-7.6],[11.6,4],[7.6,8.4],[-7.6,8.4],[-11.6,4],[-11.6,-7.6]];g.add(P.holed(P.shape(P.rr(32,22.4,.8)),[o.slice().reverse()],1.6,dk('#141517',.6,.12),.3));put(g,pl(o,.12,HOLE),0,0,.05);put(g,P.holed(P.shape(o.map(p=>p.map(v=>v*1.02))),[o.map(p=>p.map(v=>v*.9)).reverse()],.7,dk('#1b1c1e',.6,.1),.1),0,0,.1);for(const [x,y] of [[-6.9,-.9],[.4,2.8],[7.4,-.9]])put(g,bx(2,4,1.9,NI),x,y,.2);part('ac',g,272.8,417.6);screw(B,RX(188),RY(416),3.9,.05);screw(B,RX(356),RY(418),3.9,.05)}
 {const g=new T.Group,hole=[];for(let i=0;i<40;i++){const a=-i/40*Math.PI*2;hole.push([Math.cos(a)*8.5,Math.sin(a)*8.5])}g.add(P.holed(P.shape(P.rr(25.6,30.6,2.4)),[hole],2,SIL,.4));put(g,rg(11.4,9.4,1.6,SIL),0,0,2);put(g,rg(9.4,8.5,.6,NI2),0,0,2);g.add(cy(8.5,.25,k.mat('#6b6966',{metalness:.6,roughness:.45})));put(g,cy(6.6,.9,dk('#0e0f10',.55,.12)),0,0,.2);put(g,bx(1.9,2.4,1.7,NI),1.2,6.6,.3);for(const [x,y] of [[-4.1,0],[-1.9,-3.6],[2.2,-2.6],[4,1.1]])put(g,cy(.9,1.8,NI,{top:.65}),x,y,1);for(const [x,y] of [[9.3,12],[-9.3,-12]])put(g,cy(2.6,.12,NI2),x,y,2);const m=k.mat('#d0d2d4',{metalness:.85,roughness:.28});screw(g,-9.3,12,2.8,2,m);screw(g,9.3,-12,2.8,2,m);part('dcin',g,468.6,429.2)}
 {const g=new T.Group,m=k.mat('#d6d8da',{metalness:.85,roughness:.28});g.add(cy(4.8,.9,NI2));put(g,cy(3.9,.8,NI),0,0,.9);screw(g,0,0,3.1,1.7,m);part('gnd',g,570.6,468.4)}
 /* expansion slots with their cover plates and thumb screws */
 for(const [x0,x1] of [[691.5,1162],[1172.5,1640.5]]){const g=new T.Group,w=(x1-x0)/K;g.add(rb(w+.3,40.4,.1,.6,HOLE));g.add(rb(w-.5,39.8,1.1,.6,dk('#1b1c1e',.75,.08),.25));for(const q of [-1,1]){const t=new T.Group;t.add(cy(2,8,KEY));put(t,cy(3.2,.8,KEY),0,0,.2);const kn=new T.Group;kn.add(cy(4.1,4.2,dk('#141517',.6,.12),{seg:28}));for(let i=0;i<28;i++){const a=i/28*Math.PI*2,b=bx(.4,.4,3.6,KEY);b.rotation.z=a;put(kn,b,Math.cos(a)*4.1,Math.sin(a)*4.1,.3)}put(t,kn,0,0,6.8);put(t,bx(4.6,.9,.12,HOLE),0,0,11);put(t,bx(.9,4.6,.12,HOLE),0,0,11);put(g,t,q*(w/2-4.7),0,1.1)}part('slot',g,(x0+x1)/2,409)}
 P.backlight(root);P.finish(root);
}
