/* Roland VR-50HD MK II in 3D. All numbers are millimetres. Scale: 1/44 unit per mm. Case 437 x 311.4 mm, 115.7 mm high near the back and 54.3 mm at the front edge, plus 6.5 mm feet.
   Positions were measured in Roland's dimension drawing (dimensions.pdf on the product page); printing, colours and small parts from Roland's product photos.
   X = from the left edge (0 to 437), Y = from the rear edge towards you (0 to 311.4), H = height above the bottom plate. */
function buildVR50(k){
 const s=1/44,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-1.1,0),MX=218.5,MY=155.7;let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#1b1b1c',.8,.09),BODY2=dk('#111112',.65,.12),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.55,.18),GLOSS=dk('#08090a',.32,.2),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),SCR=dk('#101011',.45,.2);
 const on=[];k.screens.push(S=>{S=VR50.st(S);cur=S;const L=VR50.lights(S);on.forEach(f=>f(L,S))});const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};


 /* ---------- case: an inner box and the bent cover on top of it ---------- */
 prof([[.8,0],[.8,103],[33.4,114],[309.5,53],[304,28.6],[295.8,27.4],[289.2,.2]],1,435,BODY,.3);
 prof([[0,104.3],[33.4,115.7],[311.4,54.3],[304.7,27.7],[303.6,28],[309.9,53.3],[33.4,114.4],[.4,103.1]],0,437,BODY,.25);
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0),sc=(d,m=SCR)=>{const g=new T.Group;g.add(cy(d/2,.5,m,{top:d/2*.92}));for(const w of [[d*.6,d*.17],[d*.17,d*.6]])put(g,bx(w[0],w[1],.1,HOLE),0,0,.5);return g};
 for(const r of [0,1]){const q=k.face(root,r?'rear':'front',u(r?MX-.4:.4-MX),0,0),X=y=>r?MY-y:y-MY;
  for(const [y,h,d] of [[51.7,91,7.4],[54.1,102.8,6],[168.8,64.8,7.4],[171.8,76.6,6],[286,39.1,7.4],[288.4,50.9,6],...(r?[]:[[26,40,6],[151,40,6]])])put(q,sc(d),X(y),h,.1);
  const g=new T.Group;if(!r){for(let i=0;i<21;i++)slot(g,X(37.8+4.55*i),20,2.4,15.4);put(q,g);k.part('vent',g)}
  else{/* fan guard: a round plate with ring shaped openings and four screws */
   g.add(cy(31.2,1,dk('#17181a',.5,.18)));const FN=k.mat('#2a2c2e',{roughness:.7});for(const R of [12.6,17.6,22.4,27.2])for(let i=0;i<4;i++){const a0=i*Math.PI/2+.25-.12*(R-12.6)/15,a1=(i+1)*Math.PI/2-.25+.12*(R-12.6)/15,sh=new T.Shape;sh.absarc(0,0,u(R+1.5),a0,a1,false);sh.absarc(0,0,u(R-1.5),a1,a0,true);const o=flat(new T.ShapeGeometry(sh,20),HOLE);put(g,o,0,0,1.03);
    if(R<27)for(let b=0;b<2;b++){const w=.18,c=a0+.35+b*.6,z=new T.Shape;z.absarc(0,0,u(R+1.4),c,c+w,false);z.absarc(0,0,u(R-1.4),c+w,c,true);put(g,k.mesh(new T.ShapeGeometry(z,6),FN),0,0,1.05)}}
   for(const a of [-1,1])for(const b of [-1,1])put(g,sc(10.4),25*a,25*b,.9);put(q,g,X(95.2),35.6,0);k.part('fan',g)}}
 const bf=k.face(root,'bottom',0,u(.2),0);for(const [X,Y] of [[31.6,30],[405,30],[218.5,142.3],[31.6,258.7],[405,258.7]]){const g=new T.Group;g.add(cy(14.8,6.5,RUB,{top:12.4}));put(g,cy(10.8,2,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.8);put(bf,g,X-MX,Y-MY,0)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=8,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.32)=>g.fillRect(x0,y-w/2,x1-x0,w),dot=(g,x,y,r=.5)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};


 /* ---------- control panel. p, q = pixel in Roland's straight photo of the panel (2000 px wide, 4.574 px per mm, looking at right angles to the slope) ---------- */
 const tilt=Math.atan(61.4/278),K=4.574,top=k.group(root,0,u(85),u(172.4-MY));top.rotation.x=tilt;const tf=k.face(top,'top'),PX=p=>(p-1000)/K,PY=q=>(806-q)/K,tp=(o,p,q,z=0)=>put(tf,o,PX(p),PY(q),z);
 const ch=i=>i<8?103+100.75*i:918,OR='#e8763a';
 sheet(tf,436,284,.2,g=>{g.scale(1/K,1/K);g.translate(-3,-157);
  const t=(s,x,y,h=11,o)=>tx(g,s,x,y,h,o),l=(a,b,y,w=2)=>g.fillRect(a,y-w/2,b-a,w),vl=(x,a,b,w=1.6)=>g.fillRect(x-w/2,a,w,b-a),d=(x,y,r=2)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()},path=(w,...q)=>{g.lineWidth=w;g.beginPath();q.forEach(([a,...b])=>g[a](...b));g.stroke()};
  t('MULTI-FORMAT AV MIXER',690,216,12,{w:204});t('VR-50HD MK II',892,220,19,{w:176});t('USB MEMORY',204,354,12,{w:109});
  /* audio */
  for(let i=0;i<8;i++){const x=ch(i);if(i<4){t('GAIN',x,541,12,{w:41});d(x-20,523);d(x+20,523)}
   t('SELECT',x,650,12,{w:55});t('SOLO',x,728,12,{w:42});t('MUTE',x,921,12,{w:46});[['OVER',763],['−18',788],['−48',813]].forEach(([n,y])=>t(n,x-15,y,10,{a:'right'}));
   if(i<7)vl(ch(i)+50,i<3?462:i==3?277:i==4?277:i==5?277:388,848);if(i<7)vl(ch(i)+50,858,1352)}
  for(const [n,x,dx] of [['GAIN 5/6',505],['',606]]){d(x-20,338);d(x+20,338)}
  ['MIC 5','MIC 7'].forEach((n,i)=>{const x=ch(4+i)-1;t(n,x,354,12,{w:44});t('GAIN',x,370,12,{w:41})});for(let i=4;i<8;i++){const x=ch(i);l(x-40,x+40,388,1.6);t('INPUT',x,408,12,{w:47})}
  t('SIG/PEAK',758,265,10,{w:63});d(808,268);t('−',780,339,9);t('+',836,339,10);d(789,338);d(827,338);t('USB AUDIO',808,354,12,{w:88});d(898,338);d(937,338);t('PHONES',918,354,12,{w:64});
  [[522,['MIC 5','LINE 1','VIDEO 1'],441],[623,['MIC 7','LINE 2','VIDEO 2'],441],[722,['LINE 3','VIDEO 3'],466],[822,['LINE 4','VIDEO 4'],466]].forEach(([x,n,y0],i)=>{n.forEach((s,j)=>t(s,x-27,y0+25*j,11,{a:'left'}));l(x-29,x+27,520,1.4);t('FOLLOW',x-27,541,11,{a:'left',w:54})});
  g.lineWidth=2;for(const [n,x] of [['L',888],['R',948]]){g.strokeRect(x-8.5,395.5,17,17);t(n,x,404,8)}[['OVER',441],['−6',466],['−18',491],['−30',516],['−48',541]].forEach(([n,y])=>t(n,918,y,10));
  l(52,853,575,1.6);vl(859,388,848,3);vl(859,858,1352,3);t('SELECT',918,650,12,{w:55});t('SOLO',918,728,12,{w:42});t('MUTE',918,921,12,{w:46});g.fillStyle=OR;l(52,972,852.5,2.2);g.fillStyle='#dfe1e0';
  /* fader scales: counted in the photo */
  for(let i=0;i<9;i++){const x=ch(i);t('0',x-44,1092,10);const m=(y,w)=>{l(x-37,x-37+w,y,1.7);l(x+37-w,x+37,y,1.7)};m(1015.4,23);m(1030.6,12);m(1046,12);[1061.6,1069,1077,1084.6].forEach(y=>m(y,12));m(1092.4,23);[1100,1107.6,1115,1122.6].forEach(y=>m(y,12));m(1137.4,12);m(1152.6,12);m(1168,21);m(1183,12);m(1198.4,21);m(1213.6,12);m(1229,21);m(1244.4,12);m(1259.4,21);m(1274.6,12);m(1290,23)}
  [...'1234'].concat(['5/6','7/8','9/10','11/12']).forEach((n,i)=>t(n,ch(i),1373,13));t('MAIN',918,1373,13,{w:48});path(2.2,['moveTo',52,1388],['lineTo',962,1388],['arcTo',977.5,1388,977.5,1372,15],['lineTo',977.5,277]);t('AUDIO MIXER',506,1404,13,{w:119});t('PHONES',185,1437,11,{w:52});
  /* video */
  t('MONITOR',1181,838,13,{w:84});l(1037,1325,853);t('TRANSITION',1515,838,13,{w:106});l(1371,1661,853);t('MULTI-',1055,921,11.5,{w:54});t('VIEW',1055,937,11.5,{w:41});[['INPUT',1139,47],['STILL',1222,40],['PGM',1306,36],['CUT',1390,32],['MIX',1473,30],['WIPE',1557,39]].forEach(([n,x,w])=>t(n,x,921,11.5,{w}));
  g.lineWidth=1.8;g.strokeRect(1377,937,26,16);g.strokeRect(1460,937,26,16);g.strokeRect(1544,937,26,16);path(1.8,['moveTo',1460,937],['lineTo',1477,953],['moveTo',1460,953],['lineTo',1477,937]);g.beginPath();g.moveTo(1486,937);g.lineTo(1473,945);g.lineTo(1486,953);g.fill();g.fillRect(1544,937,9,16);g.fillRect(1553,943.5,8,3);g.beginPath();g.moveTo(1560,940);g.lineTo(1566,945);g.lineTo(1560,950);g.fill();
  t('0.0s',1613,923,9.5);t('4.0s',1685,923,9.5);d(1630,923);d(1669,923);t('TIME',1649,938,11.5,{w:38});t('FREEZE/',1749,921,11.5,{w:65});t('USER LOGO',1749,937,11.5,{w:82});g.lineWidth=2.4;g.beginPath();g.roundRect(1803,832.5,115,129,4);g.stroke();t('OUTPUT FADE',1860,946,12,{w:99});t('HDCP',1892,991,12,{w:43});
  t('AUX',1306,1014,13,{w:36});l(1037,1576,1029);[...'1234'].forEach((n,i)=>t(n,1055+83.6*i,1097,11.5));t('PinP',1390,1097,11.5,{w:34});t('PinP/KEY',1473,1097,11.5,{w:73});t('PGM',1557,1097,11.5,{w:36});
  t('STILL / INPUT SOURCE',1169,1138,13,{w:190});t('BLU:SDI  GRN:HDMI  YEL:RGB',1357,1139,8.5,{w:162});l(1037,1476,1153);[...'1234'].forEach((n,i)=>{t(n,1055+100.7*i,1221,11.5);t(n,1055+100.7*i,1373,13)});t('SELECT',1457,1221,11.5,{w:55});t('RED:STILL',1459,1235,8.5,{w:58});t('GRN:INPUT',1459,1246,8.5,{w:62});t('INPUT',1558,1221,11.5,{w:47});t('ASSIGN',1558,1237,11.5,{w:58});path(1.8,['moveTo',1558,1248],['lineTo',1558,1299],['arcTo',1558,1309,1548,1309,10],['lineTo',1507,1309]);
  t('STILL',1457,1373,13,{w:43});l(1010,1576,1388);t('VIDEO INPUT SELECT',1293,1404,13,{w:176});
  path(2.2,['moveTo',1921,1029],['lineTo',1624,1029],['arcTo',1608,1029,1608,1045,15],['lineTo',1608,1148]);path(2.2,['moveTo',1608,1158],['lineTo',1608,1372],['arcTo',1608,1388,1624,1388,15],['lineTo',1920,1388]);vl(1709,1038,1346,1.6);vl(1809.5,1038,1346,1.6);
  for(const x of [1759,1860]){t('KEY LEVEL',x,1139,11.5,{w:82});d(x-20,1122);d(x+20,1122)}for(const x of [1658,1759,1860])t('SOURCE',x,1221,11.5,{w:63});t('PinP',1658,1373,13,{w:37});t('PinP/KEY',1759,1373,13,{w:80});t('STILL KEY',1860,1373,13,{w:82});t('COMPOSITION',1757,1404,13,{w:124})
 },0);
 /* POWER mark on the sloping strip at the back */
 {const sl=Math.atan(11.4/33.4),b=k.group(root,0,u(110),u(16.7-MY));b.rotation.x=-sl;sheet(k.face(b,'top'),60,10,.5,g=>{g.translate(30,5);tx(g,'POWER',3.6,0,2,{w:10});g.beginPath();g.moveTo(-5.6,1);g.lineTo(-4.3,-1.2);g.lineTo(-3,1);g.fill()});b.position.x=u(406-MX-3)}

 const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const gt=tex(64,g=>{const q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
 /* small lit key: dark well, soft cap, glowing face */
 const sm=(id,key,x,y)=>{const w=7,g=new T.Group;tp(rb(8.2,8.2,.1,1.5,HOLE),x,y);const cap=rb(w,w,1.9,1.5,k.mat('#a6a9aa',{roughness:.35,metalness:0}),.5);g.add(cap);const fc=face(w-1.1,w-1.1,1);put(g,fc,0,0,1.93);tp(g,x,y,.08);k.part(id,g,{press:1});on.push((L,S)=>{const c=col(lit(L[key],S));fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.35)})};
 /* large key with a clear crystal cap: black frame, clear cap with sloping facets, lit field below it */
 const cryst=tex(256,(g,n)=>{const a=30;g.fillStyle='#d9dbdc';g.fillRect(0,0,n,n);const tri=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*n/256,y*n/256):g.moveTo(x*n/256,y*n/256));g.fill()};
  tri([[0,0],[256,0],[226,a],[a,a]],'#9b9ea0');tri([[0,256],[256,256],[226,226],[a,226]],'#b4b7b8');tri([[0,0],[a,a],[a,226],[0,256]],'#c3c6c7');tri([[256,0],[226,a],[226,226],[256,256]],'#a7aaac');
  tri([[0,0],[44,6],[a+4,a+4],[8,44]],'#e9ebeb');tri([[256,0],[212,6],[222,34],[248,44]],'#5d6062');tri([[0,256],[44,250],[34,222],[8,212]],'#6a6d6f');tri([[256,256],[212,250],[222,222],[248,212]],'#eceeee');
  for(const [x,y,w,h] of [[94,8,68,12],[94,236,68,12],[8,94,12,68],[236,94,12,68]]){g.fillStyle='#eef0f0';g.fillRect(x,y,w,h);g.strokeStyle='#707375';g.lineWidth=2;g.strokeRect(x,y,w,h)}
  const q=g.createRadialGradient(128,128,20,128,128,130);q.addColorStop(0,'#fff');q.addColorStop(.7,'#f1f2f2');q.addColorStop(1,'#c4c7c8');g.fillStyle=q;g.fillRect(a,a,256-2*a,256-2*a);g.strokeStyle='rgba(70,74,76,.55)';g.lineWidth=2.5;g.strokeRect(a,a,256-2*a,256-2*a)});
 const frus=(w,h,W,H,z0,z1)=>{const g=new T.BufferGeometry,v=[],uv=[],q=(p)=>{for(const i of [0,1,2,0,2,3]){const [x,y,z]=p[i];v.push(u(x),u(y),u(z));uv.push(x/W+.5,y/H+.5)}},a=W/2,b=H/2,c=w/2,d=h/2;
  q([[-c,-d,z1],[c,-d,z1],[c,d,z1],[-c,d,z1]]);const S=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const m=S[i],n=S[(i+1)%4];q([[m[0]*a,m[1]*b,z0],[n[0]*a,n[1]*b,z0],[n[0]*c,n[1]*d,z1],[m[0]*c,m[1]*d,z1]]);q([[m[0]*a,m[1]*b,0],[n[0]*a,n[1]*b,0],[n[0]*a,n[1]*b,z0],[m[0]*a,m[1]*b,z0]])}
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
 const big=(id,key,x,y,W,H,fw,fh)=>{const g=new T.Group;tp(rb(fw,fh,.9,.5,BODY2,.15),x,y);tp(rb(W+.8,H+.8,.1,.8,HOLE),x,y,.9);const m=new T.MeshPhysicalMaterial({map:cryst,roughness:.12,metalness:0,clearcoat:.5,envMapIntensity:.6,emissiveMap:cryst,emissive:new T.Color(0,0,0)}),c=new T.Mesh(frus(W-3.8,H-3.8,W,H,5.4,7.8),m);c.castShadow=true;g.add(c);tp(g,x,y,.9);k.part(id,g,{press:1});
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==VR50.C.off||v==VR50.C.dark;c.material.color.copy(q).multiplyScalar(o?.36:.4);c.material.emissive.copy(q).multiplyScalar(o?.06:.5)})};
 for(let i=0;i<9;i++){sm(i<8?'chsel':'mainsel','se'+i,ch(i),618);sm(i<8?'solo':'mainsel','so'+i,ch(i),697);sm(i<8?'mute':'mainsel','mu'+i,ch(i),889)}
 for(let i=0;i<4;i++)sm('monitor','mo'+i,1055+83.6*i,889);for(let i=0;i<3;i++)sm('trans','tr'+i,1390+83.6*i,889);sm('freeze','frz',1749,889);for(let i=0;i<7;i++)sm('aux','ax'+i,1055+83.6*i,1065);
 for(let i=0;i<4;i++)sm('srcbtn','si'+i,1055+100.7*i,1189);sm('srcsel','sel',1457.5,1189);sm('iassign','ias',1558,1189);for(let i=0;i<3;i++)sm('csrc','cs'+i,1658+100.7*i,1189);
 for(let i=0;i<5;i++)big('vsel','vi'+i,1055+100.7*i,1310,17.4,17.4,19.2,19.2);big('fade','fade',1860,889,15,15,16.8,16.8);['pinp','pinpkey','skey'].forEach((n,i)=>big(n,'co'+i,1658+100.7*i,1310,15,15,16.8,16.8));
 /* lights */
 const lampOf=(f,key,x,y,w=2.4,h=4.2)=>{const o=flat(new T.BoxGeometry(u(w),u(h),u(.12)),ink('#2c2f31'));put(f,o,x,y,.16);on.push((L,S)=>{const c=lit(L[key],S);o.material.color.copy(col(c=='#4d5052'?'#54585a':c))})},well=(id,p,q0,q1,keys,w=4.3)=>{const g=new T.Group;g.add(rb(w,(q1-q0)/K,.1,.2,HOLE));keys.forEach(([key,q])=>lampOf(g,key,0,((q0+q1)/2-q)/K));tp(g,p,(q0+q1)/2,.1);k.part(id,g)};
 for(let i=0;i<8;i++)well('chmeter',ch(i)+2,746,832,[['l'+i+0,763],['l'+i+1,788],['l'+i+2,814]]);for(const x of [888,948])well('mainmeter',x,423,560,[441,467,492,517,542].map((q,j)=>['m'+j,q]));
 for(let i=0;i<4;i++){const x=[477,577,678,778][i],n=i<2?['MIC','LINE','VIDEO']:['LINE','VIDEO'];well('inlamp',x,i<2?423:448,510,n.map((v,j)=>['in'+i+v,(i<2?441:466)+25*j]));well('followl',x,532,552,[['fo'+i,542]],2.9)}well('sig',757,278,299,[['sig',288.5]],2.9);well('hdcp',1859,981,1001,[['hdcp',991]],2.9);
 /* knobs: black, tapered, with a bright ring at the foot */
 const knob=(id,x,y,h,mark,R=6.4)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);if(mark)tp(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7');put(g,flat(new T.PlaneGeometry(u(.7),u(4.4)),w),0,2.2,h+.03);const l=flat(new T.PlaneGeometry(u(.7),u(h*.42)),w);l.rotation.x=-Math.PI/2+.06;put(g,l,0,5.58*q,h*.78)}
  if(!mark)for(let i=0;i<40;i++){const a=i/40*Math.PI*2,r=bx(.45,.45,h-3.4,RUB);put(g,r,Math.cos(a)*5.85*q,Math.sin(a)*5.85*q,1.4)}
  tp(g,x,y,mark?.05:9);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g},turn=(g,kk)=>on.push((L,S)=>g.rotation.z=-(-150+300*(S.kn?.[kk]??0))*Math.PI/180);
 for(let i=0;i<4;i++)turn(knob('gain',ch(i)-1,491,15.2,1),'g'+i);turn(knob('mgain',505,305,15.2,1),'g4');turn(knob('mgain',606,305,15.2,1),'g5');turn(knob('usbaud',808,305,15.2,1),'usb');knob('phvol',918,305,15.2,1);turn(knob('time',1649,890,15.2,1),'time');turn(knob('klevel',1759,1090,15.2,1),'k1');turn(knob('klevel',1860,1090,15.2,1),'k2');
 /* USB socket for the flash drive */
 {const g=new T.Group;g.add(rb(15.6,7.6,.4,1.4,GLOSS,.1));put(g,P.fr(14.2,6.2,1.1,.4,.5,CHR),0,0,.1);put(g,rb(13,5,.1,.2,HOLE),0,0,.4);put(g,rb(11.1,2.2,.8,.2,k.mat('#e6e7e5')),0,-.6,.3);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,.6,.3);tp(g,204.5,306,.1);k.part('usbmem',g)}
 /* faders */
 {const m=dk('#0c0c0d',.42,.18),cap=()=>{const g=new T.Group,W=11;/* seen from the side: high ends, a scoop on both sides of the white line */
   const pts=[[-11.4,2.6],[-11.4,9.6],[-10.6,10.6],[-9.4,10.6],[-6,8.3],[-3,7.8],[-.9,8.7],[-.5,9.7],[.5,9.7],[.9,8.7],[3,7.8],[6,8.3],[9.4,10.6],[10.6,10.6],[11.4,9.6],[11.4,2.6]],sh=new T.Shape(pts.map(([a,b])=>new T.Vector2(u(a),u(b)))),b=k.ext(sh,u(W),m,u(.5)),w=new T.Group;b.rotation.set(Math.PI/2,Math.PI/2,0);b.position.x=u(-W/2);w.add(b);g.add(w);
   put(g,flat(new T.BoxGeometry(u(W+.15),u(1),u(.25)),ink('#f4f4f4')),0,0,9.72);for(const q of [-1,1])put(g,flat(new T.BoxGeometry(u(.15),u(1),u(4)),ink('#f4f4f4')),q*(W/2+.03),0,7.8);put(g,rb(2.6,6,4,.4,HOLE),0,0,-1);return g};
  for(let i=0;i<9;i++){tp(rb(4.4,73.6,.14,.3,HOLE),ch(i),1153.5);const g=cap();tp(g,ch(i),1290,.2);on.push((L,S)=>g.position.y=u(PY(1290-275*(S.fdr?S.fdr[i]:0))));k.part(i<8?'fader':'mainf',g,{at:[0,0,u(10)]})}}
 /* ---------- raised housing with the touch screen ---------- */
 {const m=dk('#121213',.6,.14),A=[1018,1950,228,805],B=[1024,1945,259,772],H=8.7,c=([x0,x1,y0,y1],z)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([p,q])=>[u(PX(p)),u(PY(q)),u(z)]),a=c(A,0),b=c(B,H),v=[],Q=(...p)=>{for(const i of [0,2,1,0,3,2])v.push(...p[i])};Q(...b);for(let i=0;i<4;i++){const j=(i+1)%4;Q(a[i],a[j],b[j],b[i])}
  const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;tf.add(o);
  const S1=k.mat('#26282a',{roughness:.45,metalness:.3});for(const [x0,x1,y0,y1] of [[1024,1945,259,772],[1812,1920,291,740]]){const w=(x1-x0)/K,h=(y1-y0)/K;tp(P.fr(w,h,.12,.35,.8,S1),(x0+x1)/2,(y0+y1)/2,H+.02)}
  const g=new T.Group;g.add(rb((1797-1073)/K,(741-293)/K,.1,.5,HOLE));put(g,k.screen(u(700/K),u(424/K),1000,(q,w,h,S)=>VR50.draw(q,0,0,w,h,S,[])),0,.2,.16);tp(g,1435,517,H+.02);k.part('lcd',g);
  sheet(tf,24,100,H+.2,q=>{q.translate(12,50);const f=(s,y,w)=>tx(q,s,0,(y-516)/K,2.7,{w});f('MENU',324,10.8);f('EXIT',416,8);f('ENTER',508,11.8);f('VALUE',613,11.6)},PY(516));tf.children[tf.children.length-1].position.x=u(PX(1866));
  for(const [id,y] of [['menub',355],['exit',447],['enter',539]]){const w=new T.Group;tp(rb(11.8,7.8,.1,1,HOLE),1866,y,H+.05);const cp=rb(10.8,6.8,2.4,.9,k.mat('#2b2d30',{roughness:.4,metalness:0}),.6);w.add(cp);tp(w,1866,y,H+.1);k.part(id,w,{press:1});if(id=='menub')on.push((L,S)=>{const l=lit(L.menu,S)==VR50.C.white;cp.material.color.copy(col(l?'#f2f2f2':'#2b2d30'))})}
  knob('value',1866,667,14.6,0,7.9)}

 /* ---------- rear. RX, RH = pixel in the photo of the rear (1680 px wide) ---------- */
 const rf=k.face(root,'right',0,0,u(.8-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z),RX=p=>MX-27.7-(1573-p)/3.847,RH=q=>10.9+(430-q)/3.86,GR='#dfe1e0',DK={c:'#17181a'};
 sheet(rf,434,102,.06,g=>{g.translate(217,102);const t=(s,x,y,h=1.8,o={})=>tx(g,s,RX(x),-RH(y),h,{...o,...(o.w?{w:o.w/3.847}:{})}),l=(...p)=>{g.beginPath();p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](RX(a),-RH(b)));g.stroke()},bar=(a,b,y,s,f,x)=>{const X=RX(a),w=RX(b)-X,Y=-RH(y)-1.55;if(f)g.fillRect(X,Y,w,3.1);else g.strokeRect(X,Y,w,3.1);t(s,x??(a+b)/2,y,1.9,f?DK:{})},frame=(a,b,y0,y1)=>{const r=2,X0=RX(a),X1=RX(b),Y=-RH(y1);g.beginPath();g.moveTo(X0,-RH(y0));g.lineTo(X0,Y-r);g.arcTo(X0,Y,X0+r,Y,r);g.lineTo(X1-r,Y);g.arcTo(X1,Y,X1,Y-r,r);g.lineTo(X1,-RH(y0));g.stroke()};
  g.lineWidth=.3;
  t('POWER',116,202,2,{w:44});t('ON',58,233,2);bar(186,497,185,'REMOTE');frame(178,507,178,278);t('USB',239,267,2);t('LAN',316,267,2);t('RS-232C',431,267,2,{w:48});bar(178,390,315,'DC IN',0,284);t('USE ROLAND PSB-14U',235,333,1.8,{w:115});t('ADAPTOR ONLY',235,344,1.8,{w:85});t('9-16V',354,343,1.9,{w:33});
  t('MODEL: VR-50HD MK II',85,350,2,{w:146});t('MADE IN JAPAN',59,379,1.9,{w:94});t('SER. NO.',38,394,1.9,{w:51});l([12,401],[105,401]);
  /* the pins of the XLR power socket, drawn next to it */
  g.beginPath();g.arc(RX(416.5),-RH(362),3.5,0,7);g.stroke();for(const [a,b] of [[408,361],[425,360],[412,369],[421,368]]){g.beginPath();g.arc(RX(a),-RH(b),.5,0,7);g.stroke()}t('1',398,362,1.6);t('4',435,361,1.6);t('2',403,375,1.6);t('3',432,374,1.6);for(const [n,m,y] of [['pin 1','−',390],['pin 4','+',402]]){g.strokeRect(RX(403),-RH(y-6),42/3.847,12/3.86);t(n,418,y,1.6);t(m,440,y,1.7)}l([434,384],[434,408]);
  l([166,397],[166,412]);l([157,412],[173,412]);for(const x of [159,165,171])l([x,412],[x-3,416]);
  bar(521,870,116,'AUDIO OUT',0,704);t('MAIN',630,131,1.9);l([542,139],[719,139]);t('R',584,147);t('L',677,147);t('R',745,140);t('L',846,140);t('AUX 1',796,186,1.8);t('R',735,194);t('L',856,194);t('AUX 2/MONITOR',796,260,1.8,{w:93});frame(514,877,108,267);
  t('PHANTOM [+48V/14mA]  "See Owner\'s Manual/Voir cahier d\' instructions"',1399,104,1.6,{w:350});bar(892,1640,117,'AUDIO IN',1,1271);frame(884,1647,109,268);
  const num=(n,x,y)=>{g.fillRect(RX(x)-1.8,-RH(y)-1.8,3.6,3.6);t(n,x,y,1.8,DK)};[['12',908,140],['11',1022,140],['10',1050,140],['9',1164,140],['4',1268,140],['3',1377,140],['2',1485,140],['1',1593,140],['8',903,190],['7',1026,190],['6',1046,190],['5',1169,190]].forEach(a=>num(...a));t('LINE 4',965,186,1.8);t('LINE 3',1107,186,1.8);t('LINE 2',965,260,1.8);t('LINE 1',1107,260,1.8);t('(MIC 7)',1035,260,1.8);t('(MIC 5)',1178,260,1.8);
  l([1031,223],[1035,223],[1035,252]);l([1172,223],[1177,223],[1177,252]);for(const [a,b,y] of [[806,814,140+17],[961,969,157],[1103,1111,157]])g.fillRect(RX(a),-RH(y)-1,2,2);for(const [a,b] of [[787,806],[957,977],[1100,1118]])g.fillRect(RX(a),-RH(223.5)-.8,RX(b)-RX(a),1.6);
  bar(521,675,281,'USB STREAMING',0,598);t('USB 3.0/2.0',598,296,1.9,{w:69});frame(514,683,276,367);bar(696,965,281,'RGB/COMPONENT OUT',0,830);t('PGM',757,300,2);t('AUX',904,300,2);frame(690,972,276,367);bar(988,1327,282,'RGB/COMPONENT IN',1,1165);num('2',1080,300);num('1',1249,300);frame(980,1334,276,367);bar(1350,1640,282,'COMPOSITE IN',1,1525);num('2',1403,300);num('1',1519,300);frame(1342,1647,276,367);
  bar(490,751,382,'HDMI OUT',0,574);t('MULTI-VIEW',527,455,1.9,{w:73});t('PGM',622,455,1.9);t('AUX',718,455,1.9);frame(483,759,376,463);bar(775,911,382,'SDI OUT',0,843);t('PGM',807,455,1.9);t('AUX',880,455,1.9);frame(767,918,376,463);bar(934,1229,382,'SDI IN',1,1081);frame(926,1236,376,463);bar(1251,1640,382,'HDMI IN',1,1429);frame(1244,1647,376,463);
  ['4','3','2','1'].forEach((n,i)=>{num(n,941+77*i,453);num(n,1261+96.3*i,454)})
 },51);
 const bnc=()=>{const g=new T.Group;g.add(cy(6.2,2.2,NI2,{seg:8}));put(g,rg(5.6,3.6,1,NI),0,0,2.2);put(g,rg(4.85,3.7,10.2,NI),0,0,3.2);put(g,rg(5.1,3.7,.6,NI),0,0,12.8);put(g,cy(3.8,.3,NI2),0,0,3.2);put(g,cy(3,8,P.WHT),0,0,3.4);put(g,rg(1.1,.5,1.3,P.GOLD),0,0,11);put(g,cy(.5,.2,HOLE),0,0,11.4);for(const q of [-1,1]){const h=new T.Group,p=cy(.95,1.9,NI,{seg:16});p.rotation.y=q*Math.PI/2;h.add(p);put(g,h,q*4.6,0,9.6)}return g};
 const RC=[0,0];for(const [id,xs] of [['hdmiin',[27.7,52.4,77.6,102.3]],['hdmiout',[249.6,274.3]],['mv',[299.6]]])for(const x of xs){const g=new T.Group;put(g,P.hdmi(),0,0,-.2);rp(g,x,10.9);k.part(id,g);rp(sc(5.6),x,19.4)}
 for(const [id,xs] of [['sdiin',[125.6,145.3,165.6,185.4]],['sdiout',[207.6,226.4]]])for(const x of xs){const g=bnc();rp(g,x,11.9);k.part(id,g);rp(sc(3.8,CHR),x-7.4,15.8)}for(const x of [32.6,62.8]){const g=bnc();rp(g,x,38);k.part('cvbs',g);rp(sc(5.6),x-7.9,45.4)}
 const D=(dx)=>{const d=(w,h,t,r)=>{w+=dx;const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};return d};
 const post=(g,dx)=>{for(const a of [-1,1]){const x=a*(12.45+dx/2);put(g,cy(2.9,2.4,NI2,{seg:6}),x,0,0);put(g,rg(2.3,1.35,1.6,CHR),x,0,2.4);put(g,cy(1.35,.2,HOLE),x,0,3)}},dsub=(dx,pins,male)=>{const g=new T.Group,d=D(dx);g.add(P.holed(P.shape(d(20,11.6,2,2.6)),[d(male?17.9:17,male?9.5:8.7,1.75,1.9).reverse()],male?5.4:4.4,CHR,.35));g.add(pl(d(male?18:17.2,male?9.6:8.9,1.75,1.9),male?1.4:3.9,k.mat('#121213',{roughness:.6})));for(const [x,y] of pins)if(male)put(g,cy(.5,3.6,P.GOLD,{seg:14,top:.3}),x,y,1.4);else put(g,cy(.72,.12,HOLE),x,y,3.9);post(g,dx);return g};
 const row=(n,p,y,o=0)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*p+o,y]),R15=[...row(5,2.29,2,.35),...row(5,2.29,0,-.75),...row(5,2.29,-2,.35)];
 for(const [id,x,h,pins,m] of [['rgbin',111.7,36,R15],['rgbin',155.2,36,R15],['rgbout',202.2,36,R15],['rgbout',238.8,36,R15],['rs232',324.8,64.3,[...row(5,2.76,1.5),...row(4,2.76,-1.4)],1]]){const g=dsub(0,pins,m);rp(g,x,h);k.part(id,g)}
 for(const [id,xs] of [['rcain',[[141.4,0],[155.2,1],[178.4,0],[192.3,1]]],['aux1',[[222.4,0],[235.8,1]]]])for(const [x,r] of xs){const g=new T.Group;g.add(cy(5.6,.5,GLOSS));put(g,rg(5.3,4.5,.7,CHR));put(g,rg(4.15,3.45,8.4,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,7.8,k.mat(r?'#b5231d':'#d9d9d2',{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,7,NI),0,0,.6);rp(g,x,81.6);k.part(id,g)}for(const x of [148.3,185.4,229.4])rp(sc(5.6),x,95);
 /* 6.3 mm jack sockets with a hexagonal nut */
 for(const [id,xs] of [['trsin',[139.9,157.2,176.5,194.3]],['aux2',[220.5,238.3]]])for(const x of xs){const g=new T.Group;g.add(cy(7.7,.6,NI2));const n=P.holed(P.shape(Array.from({length:6},(_,i)=>[7.4*Math.cos(i*Math.PI/3+.52),7.4*Math.sin(i*Math.PI/3+.52)])),[Array.from({length:32},(_,i)=>[4.6*Math.cos(-i*Math.PI/16),4.6*Math.sin(-i*Math.PI/16)])],2.2,NI,.3);put(g,n,0,0,.6);put(g,rg(5.5,3.3,1.6,CHR),0,0,2.6);put(g,rg(5,4.9,4,NI2),0,0,.6);put(g,cy(3.35,.2,HOLE),0,0,2.6);rp(g,x,64.3);k.part(id,g)}
 for(const x of [260.5,284.2]){const g=new T.Group;g.add(rg(11.2,8.6,2,BODY2));put(g,rg(10.6,8.9,.35,dk('#1a1a1b',.45,.16)),0,0,2);g.add(cy(8.8,.25,HOLE));put(g,bx(5,1,1.2,RUB),0,7.8,.2);put(g,bx(2,1,1,k.mat('#5a5c5e',{metalness:.5,roughness:.4})),0,-7.6,.2);for(const [a,b] of [[-4,.4],[4,.4],[0,-3.4]])put(g,cy(1.15,1.7,NI,{top:.8}),a,b,.3);rp(g,x,70.2);k.part('mainout',g);for(const q of [-1,1])rp(sc(5.6),x+9.9*q,70.2+9.8*q)}
 for(const x of [30.7,58.3,86.5,114.2]){const g=new T.Group;g.add(rg(12.2,9.9,4,BODY2));put(g,rg(11.4,10,.6,k.mat('#232527',{roughness:.45})),0,0,4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.9,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}
  const W=k.mat('#b4b7b9',{metalness:.7,roughness:.38});put(g,pl([[-4.6,9],[4.6,9],[4.4,10.6],[4.9,12],[4.8,15],[3.8,16.4],[-3.8,16.4],[-4.8,15],[-4.9,12],[-4.4,10.6]],1.2,W,.3),0,0,4.4);put(g,P.text('PUSH',2.1,{color:'#73787c'}),0,13.8,5.65);rp(g,x,73.2);k.part('combo',g);for(const q of [-1,1])rp(sc(5.6),x+10.1*q,73.2+11.4*q)}
 /* power: XLR with four pins, cord holder, ground screw, switch */
 {const g=new T.Group;g.add(rg(11.2,8.6,2,BODY2));put(g,rg(10.6,8.9,.35,dk('#1a1a1b',.45,.16)),0,0,2);g.add(cy(8.8,.25,HOLE));put(g,bx(2,1,1,k.mat('#8a8150',{metalness:.5,roughness:.4})),0,-7.6,.2);for(const [a,b] of [[-4.1,1.2],[4.1,1.9],[-2.2,-2.4],[2.2,-1.8]])put(g,cy(1.05,2.2,P.GOLD,{top:.7}),a,b,.3);rp(g,344.5,19.8);k.part('dc',g);for(const q of [-1,1])rp(sc(5.6),344.5+9.9*q,19.8+9.9*q)}
 {const g=new T.Group;put(g,rb(9.6,16.5,1.6,2,BODY2,.3),0,7.4,0);g.add(cy(10.2,3.4,BODY2,{top:9.4}));put(g,rg(8.6,5.2,3.2,RUB),0,0,3);for(let i=0;i<8;i++){const a=i/8*6.283;put(g,cy(1.5,3,RUB),Math.cos(a)*9.2,Math.sin(a)*9.2,1)}put(g,cy(5.2,.3,HOLE),0,0,3.5);put(g,rg(4.2,1.4,1.2,RUB),0,0,3.6);put(g,sc(5.2),0,12.2,1.7);rp(g,375.7,14.3);k.part('hook',g,{at:[0,0,u(5)]})}
 {const g=new T.Group;g.add(rb(10,24,1.4,.8,BODY2,.3));put(g,sc(6),0,0,1.4);put(g,cy(1.4,2.6,GLOSS),6.6,0,0);rp(g,312.4,37.5)}
 {const g=new T.Group;g.add(rg(4,3.4,.25,CHR));g.add(cy(3.4,2,CHR,{top:2.8}));for(const w of [[3.8,.8],[.8,3.8]])put(g,bx(w[0],w[1],.1,HOLE),0,0,2);rp(g,393.5,22.7);k.part('gnd',g)}
 {const g=new T.Group;g.add(rb(23,30,2.4,1,GLOSS,.4));put(g,rb(16.4,22.6,.1,.6,HOLE),0,0,2.4);const b=rb(14.6,20.6,3,.6,RUB,.5);put(g,b,0,0,1.4);rp(g,406.8,52.4);k.part('power',g);on.push((L,S)=>b.rotation.x=S.pw===0?-.09:.09)}
 {const g=P.rj45(false),w=new T.Group;g.scale.set(.84,1.12,1);w.add(g);rp(w,354.4,63.8);k.part('lan',w);for(const q of [-9.9,9.9])rp(cy(.9,.15,HOLE),354.4+q,60)}
 {const g=new T.Group;g.add(rb(14.4,6.8,.12,.6,HOLE));g.add(P.fr(14,6.4,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.7,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.45,.1);rp(g,374.7,60.5);k.part('usbex',g);rp(sc(5.6),374.7,71)}
 /* USB 3.0 type B */
 {const g=new T.Group,B=k.mat('#1b63b8',{roughness:.5,metalness:0});g.add(rb(12.4,13.8,.2,.4,HOLE));g.add(P.fr(12,13.2,1.2,.7,.5,CHR));put(g,rb(8.2,5.2,1,.4,B),0,-1.6,.2);put(g,rb(6.4,3,1,.3,B),0,4,.2);for(let i=0;i<4;i++)put(g,bx(.7,.15,.5,P.GOLD),-1.8+1.2*i,1.1,.6);rp(g,281.3,36.6);k.part('usbs',g)}
 for(const [x,h] of [[12.9,11.9],[319.8,11.9],[360.9,11.9],[398.4,11.9],[83.5,46],[178,42.5],[264.5,46],[331.2,42.5],[368.8,46],[6.9,69.7],[430.5,69.7],[395.9,78.6],[23.2,93.4],[166.1,93.4],[288.7,93.4],[413.3,93.4]])rp(sc(5.6),x,h);

 /* ---------- front, under the edge ---------- */
 const fg=k.group(root,0,u(13.7),u(292.4-MY));fg.rotation.x=Math.atan(6.6/27.4);const ff=k.face(fg,'left',0,0,u(.3)),fp=(o,x,h)=>put(ff,o,x-MX,h,0);
 for(const [x,R,r] of [[29.9,5.2,3.3],[49.5,3.6,1.9]]){const g=new T.Group;g.add(rg(R,R*.84,.7,CHR));put(g,rg(R*.85,r,1.1,CHR));put(g,cy(r,.1,HOLE),0,0,.1);fp(g,x,4);k.part('phones',g)}
 P.backlight(root);P.finish(root);
}
