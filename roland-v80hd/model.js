/* Roland V-80HD in 3D. All numbers are millimetres. Scale: 1/42 unit per mm, so 396 x 240 mm, 103 mm high with feet and fader.
   Positions were measured in the scale drawing on page 168 of the Reference Manual; labels and finish from Roland's product photos.
   X = from the left edge (0 to 396), Y = from the rear edge towards you (0 to 240), H = height above the bottom plate. */
function buildV80(k){
 const s=1/42,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.9,0);let cur={};
 P.torx=r=>P.cross((r||2.5)+.5);
 const MX=198,MY=120;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191b',.78,.1),BODY2=dk('#111113',.62,.13),ALU=k.mat('#b3b5b7',{roughness:.46,metalness:.75}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI;
 const on=[];k.screens.push(S=>{cur=S;const L=V80.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};

 /* ---------- case ---------- */
 prof([[.7,.3],[.7,58.4],[21,60],[226.6,30],[223.9,.3]],1.2,393.6,BODY,.25);
 prof([[1.4,60],[1.2,62.8],[21,69.3],[22,69.4],[238.4,40.5],[239.1,39.6],[237.1,23.6],[236.2,21.2],[228,21],[227,31],[21,61]],1.2,393.6,BODY,.3);
 const edge=[[21,70.4],[.2,64.1],[2.9,46.4],[30.8,50],[238.1,22.3],[239.9,41.2]],cap=[[21,70.4],[.2,64.1],[.5,61.8],[21.2,68],[239.6,38.8],[239.9,41.2]],lip=[[232,24],[238.1,22.3],[239.9,41.2],[234,41]];
 for(const r of [0,1]){prof(edge,r?394.6:0,1.4,ALU,.3);prof(cap,r?386:0,10,ALU,.3);prof(lip,r?386:0,10,ALU,.3)}
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),q=k.face(root,r?'rear':'front',u(r?MX-1.2:1.2-MX),0,0),X=y=>r?MY-y:y-MY;
  for(const [y,h] of [[27.3,58.5],[217.5,33.2]]){const g=new T.Group;g.add(cy(3.1,.35,CHR));put(g,bx(4,.8,.1,HOLE),0,0,.35);put(g,bx(.8,4,.1,HOLE),0,0,.35);g.rotation.z=.6;put(f,g,X(y),h,0)}
  for(const [y,h] of [[31.7,43.4],[145.6,28.2],[210.1,19.6]])put(q,cy(2.4,.12,HOLE),X(y),h,0);
  const v=new T.Group;const fan=k.mat('#8f9193',{roughness:.7});
  for(let i=0;i<13;i++)for(const h of [33.05,15]){const Y=76.7+4.5*i;slot(v,X(Y),h,2.5,15.1);
   /* the fan hub can be seen through the right side */
   if(r){const dx=Math.abs(Y-105.9);if(dx<10.4){const hh=Math.sqrt(108-dx*dx),a=Math.max(h-7.3,26-hh),b=Math.min(h+7.3,26+hh);if(b-a>1)put(v,bx(2.3,b-a,.1,fan),X(Y),(a+b)/2,.08)}}}
  put(q,v);k.part('vents',v)}
 const bf=k.face(root,'bottom',0,u(.3),0);for(const x of [23.05,373])for(const y of [22.2,205.5]){const g=new T.Group;g.add(cy(11,4.7,RUB,{top:10.2}));put(g,cy(8.5,2.8,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.7);put(bf,g,x-MX,y-MY,0)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);

 /* ---------- top panel ---------- */
 const tilt=.1332,cs=1/Math.cos(tilt),top=k.group(root,0,u(69.5-(MY-21)*.134),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-MX,(MY-y)*cs,z);
 /* pixel positions in Roland's top view */
 const Xp=p=>p*.23876-.36,Yp=p=>p*.2371-8.06;
 const plate=(x0,y0,x1,y1,m)=>tp(rb(x1-x0,(y1-y0)*cs,.06,.3,m),(x0+x1)/2,(y0+y1)/2,0);
 plate(23.1,34.6,237.4,71.7,GLOSS);plate(353.2,133.2,378.4,219.8,GLOSS);
 sheet(tf,376,214*cs,.09,g=>{g.scale(1,cs);g.translate(-10,-22.5);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,Xp(x),Yp(y),h,o),L=(a,b,y,w)=>ln(g,Xp(a),Xp(b),Yp(y),w),dot=(x,y)=>{g.beginPath();g.arc(Xp(x),Yp(y),.55,0,7);g.fill()};
  const neg=(s,x0,x1,y0,y1,h)=>{g.fillRect(Xp(x0),Yp(y0),Xp(x1)-Xp(x0),Yp(y1)-Yp(y0));tx(g,s,(Xp(x0)+Xp(x1))/2,(Yp(y0)+Yp(y1))/2,h,{c:'#1a1b1d'})};
  t('DIRECT STREAMING VIDEO SWITCHER',1472,157,3.1,{a:'right',w:76.6});t('V-80HD',1532,153,4.9,{w:25.3});
  /* audio mixer */
  const OR='#f08a1c';t('AUDIO MIXER',563,190,2.4,{c:OR});g.fillStyle=OR;L(109,985,199,.45);g.fillRect(Xp(563.5)-.22,Yp(204),.45,Yp(326)-Yp(204));g.fillStyle='#dfe1e0';
  for(const x of [206,303,399,496,609,705])t('SIG/PEAK',x,215,1.95,{a:'left',w:12.2});
  for(const x of [220,316,412,508,621,718,814]){t('0dB',x+33,241,1.65);dot(x+34,248.5);dot(x-16.5,284.5);dot(x+16.5,284.5)}
  t('1',220,296);t('2',316,296);t('3/4',412,296);t('USB IN',508,296);L(190,536,306.5);t('AUDIO INPUT LEVEL',364,316,2.15);t('AUX 1',621,296);t('AUX 2',718,296);t('MAIN',814,296);neg('SETUP',104,151,290,302,1.95);
  [['0',219],['-6',242],['-20',265],['-30',288],['-50',311]].forEach(([a,y])=>t(a.replace('-','\u2212'),932,y,1.7));g.lineWidth=.3;for(const [a,x] of [['L',884],['R',979]]){g.strokeRect(Xp(x)-1.3,Yp(215)-1.35,2.6,2.7);t(a,x,215,1.6)}
  /* pads and keyers */
  t('ASSIGNABLE PADS',362,350,2.3);L(98,626,360);t('DSK',827,350,2.3);L(656,995,360);t('PinP & KEY 1',463,467,2.3);L(287,626,476);t('PinP & KEY 2',834,467,2.3);L(656,995,476);
  t('LEVEL',685,436);t('GAIN',773,436);for(const x of [685,773])for(const q of [-16,16])dot(x+q,428.5);
  for(const [x,y] of [[849,436],[849,554],[479,554]]){t('SOURCE',x,y);if(y>500)t('(SWAP)',x,565.5,1.8);t('PVW',x+62.5,y);t('(SPOT)',x+62.5,y+11.5,1.8);t('PGM',x+125.5,y);t('(SPOT)',x+125.5,y+11.5,1.8)}
  for(const x of [315,685]){t('POSITION H',x,554);t('(SIZE)',x,565.5,1.8);t('POSITION V',x+88,554);t('(ZOOM)',x+88,565.5,1.8)}
  t('CAPTURE',215,476);t('IMAGE',215,487);neg('SETUP',104,151,545.5,557.5,1.95);t('(+PAD) BANK SELECT',128,565.5,1.9,{w:25.4});
  g.lineWidth=.3;g.beginPath();g.moveTo(Xp(97),Yp(408));g.lineTo(Xp(86),Yp(408));g.quadraticCurveTo(Xp(80.5),Yp(408),Xp(80.5),Yp(414));g.lineTo(Xp(80.5),Yp(511));g.quadraticCurveTo(Xp(80.5),Yp(517),Xp(86),Yp(517));g.lineTo(Xp(109),Yp(517));g.stroke();
  /* monitor and menu */
  t('MONITOR',1212,442,2.35);L(1073,1351,451);[['1',1090,'MULTI-','VIEW'],['2',1171,'INPUT-','VIEW 1'],['3',1253,'INPUT-','VIEW 2'],['4',1334,'PROGRAM']].forEach(([n,x,a,b])=>{t(n,x,465,2.3);t(a,x,524);if(b)t(b,x,535)});t('AUDIO',1416,455);t('LEVEL',1416,466);
  neg('MENU',1511,1557,248.5,261,2.05);t('EXIT',1534,330);t('VALUE',1534,440);t('(PUSH) ENTER',1534,450.5,1.8);
  g.lineWidth=.35;g.strokeRect(Xp(1481),Yp(466),Xp(1586)-Xp(1481),Yp(573)-Yp(466));t('OUTPUT FADE',1534,559.5,2.2);
  /* mode row */
  t('MODE',165,607,2.35);L(100,232,618.5);[['AUX 1',636],['AUX 2',654.5],['MEMORY',673.5],['MACRO',692]].forEach(([a,y])=>t(a,128,y,1.95,{a:'left'}));
  t('AUX / MEMORY / MACRO / PinP & KEY SOURCE / DSK SOURCE / CAMERA PRESET',632.5,606.5,2.35,{w:146});L(275,990,618.5);
  const kx=i=>316+90.4*i;L(234,298,651,.3);for(let i=0;i<7;i++)L(kx(i)+18,kx(i+1)-18,651,.3);for(let i=0;i<8;i++)for(const y of [683,808,946])t(String(i+1),kx(i),y,2.4);
  L(157,196,751,.3);L(157,196,889,.3);t('PGM/A-CENTER',127,789);t('(CENTER-POS)',127,800,1.8);t('SPLIT 1',215,789);t('PST/B-CENTER',127,927);t('(CENTER-POS)',127,938,1.8);t('SPLIT 2',215,927);
  L(275,990,817);t('PGM/A',632.5,827,2.35);L(275,990,955);t('PST/B',632.5,965,2.35);
  t('INPUT',1039,595);t('ASSIGN',1039,606.5);t('TRANSITION',1130,595);t('MIX',1107,607,1.9,{a:'left'});t('WIPE',1158,607,1.9,{a:'left'});
  g.lineWidth=.3;g.beginPath();g.moveTo(Xp(1039.5),Yp(669));g.lineTo(Xp(1039.5),Yp(880));g.quadraticCurveTo(Xp(1039.5),Yp(889),Xp(1031),Yp(889));g.lineTo(Xp(992),Yp(889));g.moveTo(Xp(1039.5),Yp(742));g.quadraticCurveTo(Xp(1039.5),Yp(751),Xp(1031),Yp(751));g.lineTo(Xp(992),Yp(751));g.stroke();
  neg('CUT',1089,1171,800,815.5,2.35);neg('AUTO',1089,1171,938,953.5,2.35);
  /* marks at the two ends of the fader light strip */
  L(1233,1274,650.5,.3);L(1233,1274,901.5,.3);
  /* Bluetooth mark: the light has no other label on the unit */
  {const x=Xp(1219.5),y=Yp(588);g.lineWidth=.45;g.beginPath();g.moveTo(x-1.2,y-1.2);g.lineTo(x+1.2,y+1.2);g.lineTo(x,y+2.4);g.lineTo(x,y-2.4);g.lineTo(x+1.2,y-1.2);g.lineTo(x-1.2,y+1.2);g.stroke()}
  t('SEQUENCER',1534,607,2.45);L(1486,1583,618.5);t('ON',1534,670);t('(Press 2 sec)',1534,682,1.75);neg('PREVIOUS',1498,1570,800,815.5,2.2);neg('NEXT',1498,1570,938,953.5,2.35)
 },(MY-129.5)*cs);
 /* front lip */
 {const lf=k.group(root,0,u(31),u(238.2-MY));lf.rotation.x=.1255;const lq=k.face(lf,'left');sheet(lq,376,17,.12,g=>{g.translate(-10,8.5);const X=p=>p/8.484,Y=p=>-((340-p)/8.484-31),t=(s,x,y,h=2.1)=>tx(g,s,X(x),Y(y),h);
  t('PHONES',333,126);g.beginPath();g.moveTo(X(400),Y(134));g.lineTo(X(449),Y(134));g.lineTo(X(449),Y(120));g.fill();t('USB HOST',638,126);
  {const x=X(257),y=Y(120);g.lineWidth=.35;g.beginPath();g.arc(x,y,1.35,Math.PI,0);g.lineTo(x+1.35,y+1.1);g.moveTo(x-1.35,y);g.lineTo(x-1.35,y+1.1);g.stroke();g.fillRect(x-1.75,y+.3,.8,1.6);g.fillRect(x+.95,y+.3,.8,1.6)}
  g.beginPath();g.moveTo(X(863),Y(108));g.lineTo(X(881),Y(108));g.lineTo(X(888),Y(114));g.lineTo(X(888),Y(137));g.lineTo(X(863),Y(137));g.fill();g.fillStyle='#1b1b1d';g.fillRect(X(867),Y(122),X(884)-X(867),Y(133)-Y(122))})}

 /* small lit key: dark well, soft cap, glowing face */
 const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const gt=tex(64,g=>{const q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
 const sm=(id,key,x,y)=>{const w=7.4,g=new T.Group;tp(rb(8.6,8.6,.1,1.6,HOLE),x,y);const cap=rb(w,w,1.9,1.5,k.mat('#a6a9aa',{roughness:.35,metalness:0}),.5);g.add(cap);const fc=face(w-1.1,w-1.1,1);put(g,fc,0,0,1.93);tp(g,x,y,.08);k.part(id,g,{press:1});on.push((L,S)=>{const c=col(lit(L[key],S));fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.35)})};
 /* large key with a clear crystal cap: black frame, clear cap with sloping facets, lit field below it */
 const cryst=tex(256,(g,n)=>{const a=30;g.fillStyle='#d9dbdc';g.fillRect(0,0,n,n);const tri=(p,c)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*n/256,y*n/256):g.moveTo(x*n/256,y*n/256));g.fill()};
  tri([[0,0],[256,0],[226,a],[a,a]],'#9b9ea0');tri([[0,256],[256,256],[226,226],[a,226]],'#b4b7b8');tri([[0,0],[a,a],[a,226],[0,256]],'#c3c6c7');tri([[256,0],[226,a],[226,226],[256,256]],'#a7aaac');
  tri([[0,0],[44,6],[a+4,a+4],[8,44]],'#e9ebeb');tri([[256,0],[212,6],[222,34],[248,44]],'#5d6062');tri([[0,256],[44,250],[34,222],[8,212]],'#6a6d6f');tri([[256,256],[212,250],[222,222],[248,212]],'#eceeee');
  for(const [x,y,w,h] of [[94,8,68,12],[94,236,68,12],[8,94,12,68],[236,94,12,68]]){g.fillStyle='#eef0f0';g.fillRect(x,y,w,h);g.strokeStyle='#707375';g.lineWidth=2;g.strokeRect(x,y,w,h)}
  const q=g.createRadialGradient(128,128,20,128,128,130);q.addColorStop(0,'#fff');q.addColorStop(.7,'#f1f2f2');q.addColorStop(1,'#c4c7c8');g.fillStyle=q;g.fillRect(a,a,256-2*a,256-2*a);g.strokeStyle='rgba(70,74,76,.55)';g.lineWidth=2.5;g.strokeRect(a,a,256-2*a,256-2*a)});
 const frus=(w,h,W,H,z0,z1)=>{const g=new T.BufferGeometry,v=[],uv=[],q=(p)=>{for(const i of [0,1,2,0,2,3]){const [x,y,z]=p[i];v.push(u(x),u(y),u(z));uv.push(x/W+.5,y/H+.5)}},a=W/2,b=H/2,c=w/2,d=h/2;
  q([[-c,-d,z1],[c,-d,z1],[c,d,z1],[-c,d,z1]]);const S=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const m=S[i],n=S[(i+1)%4];q([[m[0]*a,m[1]*b,z0],[n[0]*a,n[1]*b,z0],[n[0]*c,n[1]*d,z1],[m[0]*c,m[1]*d,z1]]);q([[m[0]*a,m[1]*b,0],[n[0]*a,n[1]*b,0],[n[0]*a,n[1]*b,z0],[m[0]*a,m[1]*b,z0]])}
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g};
 const big=(id,key,x,y,W,H,fw,fh)=>{const g=new T.Group;tp(rb(fw,fh,.7,.5,BODY2,.15),x,y);tp(rb(W+.8,H+.8,.1,.8,HOLE),x,y,.7);const m=new T.MeshPhysicalMaterial({map:cryst,roughness:.12,metalness:0,clearcoat:.5,envMapIntensity:.6,emissiveMap:cryst,emissive:new T.Color(0,0,0)}),c=new T.Mesh(frus(W-3.8,H-3.8,W,H,3.4,5.4),m);c.castShadow=true;g.add(c);tp(g,x,y,.7);k.part(id,g,{press:1});
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==V80.C.off||v==V80.C.dark;c.material.color.copy(q).multiplyScalar(o?.6:.4);c.material.emissive.copy(q).multiplyScalar(o?.1:.5)})};
 for(let i=0;i<8;i++){const x=75.2+21.58*i;sm('aux','x'+(i+1),x,146.2);big('xpa','a'+(i+1),x,169.9,17.6,17.4,19.7,19.5);big('xpb','b'+(i+1),x,202.7,17.6,17.4,19.7,19.5)}
 big('cut','cut',269.6,169.9,17.6,17.4,19.7,19.5);big('auto','auto',269.6,202.7,17.6,17.4,19.7,19.5);big('fade','fade',365.9,113.45,15.6,15.4,17,16.8);big('sqprev','sqprev',365.9,169.9,15.6,15.4,17,16.8);big('sqnext','sqnext',365.9,202.7,15.6,15.4,17,16.8);
 for(const [id,x,y] of [['asetup',30.2,52.9],['psetup',30.2,114.5],['cap',51.3,114.5],['menu',365.9,46],['exit',365.9,63.9],['mon1',260,109.5],['mon2',279.5,109.5],['mon3',299,109.5],['mon4',318.5,109.5],['alev',338,109.5],['mode',51.3,146.2],['inas',247.95,146.2],['trans',269.6,146.2],['split1',51.3,169.9],['split2',51.3,202.7],['sqon',365.9,144.15]])sm(id=='menu'?'menub':id,id,x,y);
 for(const [n,x,y] of [['p1',114.4,114.5],['p2',202.4,114.5],['d1',202.4,86.7]])['src','pvw','pgm'].forEach((q,i)=>sm(n+q,n+q,x+(i?i*15-(i==2?.2:0):0),y));
 /* assignable pads: a dark see-through housing with a lit square under it and the number on top */
 for(let i=0;i<8;i++){const g=new T.Group,x=30.3+16*i;tp(rb(14.1,14.9,.5,1.6,GLOSS,.12),x,88.8);tp(rb(12.2,13.6,.1,1.4,HOLE),x,88.8,.5);
  const rim=rb(11.2,12.65,2.2,1.5,k.mat('#17181a',{roughness:.25,metalness:0}),.5);g.add(rim);const fc=face(8.2,9.4,1);put(g,fc,0,0,2.24);const ed=flat(new T.ShapeGeometry(P.shape(P.rr(10.2,11.6,1.2)),4),new T.MeshBasicMaterial({map:gt,toneMapped:false}));put(g,ed,0,0,2.21);
  const c=document.createElement('canvas');c.width=c.height=96;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const dr=()=>{q.clearRect(0,0,96,96);q.fillStyle='#0c0d0e';q.font='600 70px Barlow,Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(i+1,48,52);t.needsUpdate=true};dr();document.fonts?.load?.('600 44px Barlow').then(dr);
  const nr=flat(new T.PlaneGeometry(u(4.2),u(4.2)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));nr.raycast=()=>{};put(g,nr,0,0,2.3);tp(g,x,88.8,.6);k.part('pads',g,{press:1});
  on.push((L,S)=>{const c=col(lit(L['pad'+(i+1)],S));fc.material.color.copy(c);ed.material.color.copy(c).multiplyScalar(.45);rim.material.color.copy(c).multiplyScalar(.12)})}
 /* small oblong lights */
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.5,h+.5,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.1);tp(g,x,y,.1);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 [46.3,69.2,92.2,115.3,142.2,165.3].forEach((x,i)=>led('sig','sig'+i,x,43.1));['l_aux1','l_aux2','l_mem','l_mac'].forEach((n,i)=>led('modeled',n,27.2,[142.7,147.2,151.6,156.1][i]));led('tled','l_mix',260.9,135.9);led('tled','l_wipe',272.95,135.9);led('bt','l_bt',291,135.9);
 for(const x of [215.7,228.65]){const g=new T.Group;g.add(rb(4.1,29.7*cs,.08,.3,k.mat('#2a2c2e',{roughness:.5})));put(g,rb(3.3,28.9*cs,.1,.2,HOLE),0,0,.04);['#5a2320','#5a4a1c','#5a4a1c','#1d4a2b','#1d4a2b'].forEach((c,i)=>put(g,flat(new T.BoxGeometry(u(1.9),u(3.7),u(.1)),ink(c)),0,(11-5.5*i)*cs,.16));tp(g,x,55.15,.06);k.part('meter',g)}
 /* knobs: black, tapered, with a bright ring at the foot */
 const knob=(id,x,y,h,mark,R=6.9)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);tp(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(4.6)),w);put(g,t,0,2.4,h+.03);const pts=[[6.24,1.4],[5.79,h*.5],[5.34,h-1.2],[5.04,h-.33],[4.5,h+.02]];for(let i=0;i<4;i++){const [a,z]=pts[i],[c,e]=pts[i+1],o=flat(new T.PlaneGeometry(u(.8),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(g,o,0,(a+c)/2+.03,(z+e)/2)}}
  tp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 for(const [id,x] of [['lev1',52.2],['lev2',75.2],['lev34',98.3],['levusb',121.2],['aux1k',148.15],['aux2k',171.2],['mainl',194.2]])knob(id,x,53.3,16.5,1,6.5);
 knob('dlev',163.4,86.5,16.5,1,6.5);knob('dgain',184.35,86.5,16.5,1,6.5);
 for(const [n,x] of [[1,75.2],[2,163.4]]){knob(`p${n}h`,x,114.5,16.5);knob(`p${n}v`,n==1?96.2:184.35,114.5,16.5)}
 knob('cena',30.2,169.9,16.5);knob('cenb',30.2,202.7,16.5);knob('value',365.9,85.85,15.5,0,8.5);
 /* monitor */
 const mon=new T.Group;mon.add(rb(104,59.5*cs,.25,.6,GLOSS,.08));put(mon,k.screen(u(99),u(55.7),960,(g,w,h,S)=>V80.draw(g,w,h,S)),0,0,.45);tp(mon,299,63.5);k.part('lcd',mon);

 /* ---------- video fader ---------- */
 plate(286.2,141.4,339.5,211,GLOSS);tp(rb(5.2,66.7*cs,.12,.5,k.mat('#2b2d2f',{roughness:.5})),291,176,.05);
 {const g=new T.Group;for(let i=0;i<9;i++){const o=flat(new T.BoxGeometry(u(2),u(4.1),u(.1)),ink('#555'));put(g,o,0,(29.8-7.45*i)*cs,.2);on.push((L,S)=>o.material.color.copy(col(L['t'+i])))}tp(g,291,176.2,.05);k.part('fled',g)}
 /* housing: a low dome in two halves, narrower towards the top, with the slot between them */
 {const g=new T.Group,n=26,Z=t=>9.2*Math.max(0,1-(2*t-1)**2);const half=q=>{const v=[],pt=i=>{const t=i/n,y=(141.2+69.4*t),z=Z(t),w=17.4-.5*z;return [[q*w,y,z],[q*3,y,z],[q*17.4,y,0],[q*3,y,0]]},P3=([x,y,z])=>[u(x),u((MY-y)*cs),u(z)],quad=(a,b,c,d)=>{const l=q>0?[a,b,c,a,c,d]:[a,c,b,a,d,c];l.forEach(p=>v.push(...P3(p)))};
   for(let i=0;i<n;i++){const A=pt(i),B=pt(i+1);quad(A[0],A[1],B[1],B[0]);quad(A[2],A[0],B[0],B[2]);quad(A[1],A[3],B[3],B[1])}
   const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const m=dk('#141416',.5,.22);m.side=T.DoubleSide;const o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;return o};
  g.add(half(-1),half(1));put(tf,g,322-MX,0,.08);tp(rb(6,69*cs,.1,.2,HOLE),322,175.9,.09)}
 const arm=new T.Group,py=172.5,ph=31.5,R=57.2;arm.position.set(u(322-MX),u(ph),u(py-MY));root.add(arm);
 {const lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),56),m);o.rotation.z=-Math.PI/2;return o},hd=new T.Group,ALB=k.mat('#c0c2c4',{roughness:.34,metalness:.8,side:T.DoubleSide});
  for(const q of [-1,1])hd.add(lt([[0,1.6],[6.6,1.6],[7,2],[7,27],[6.5,27.5],[0,27.5]].map(([r,x])=>[r,q*x]),ALB));hd.add(lt([[0,-1.6],[5.6,-1.6],[5.6,1.6],[0,1.6]],RUB));hd.position.y=u(R);const st=k.box(u(3),u(46),u(8.4),RUB);st.position.y=u(R-23-2);const w=new T.Group;w.add(hd,st);arm.add(w);k.part('fader',w,{at:[0,u(R),0]})}
 on.push((L,S)=>arm.rotation.x=(-.63+1.26*(S.f||0)));

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(.15-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z),Ra=p=>396-p/8.484,Rb=p=>198-p/8.484,Rh=p=>(494-p)/8.484;
 sheet(rf,393,58,.05,g=>{g.translate(MX-1.5,58);const y=p=>-Rh(p),A=p=>p/8.484-MX,B=p=>p/8.484,t=(s,x,q,h=1.95,o)=>tx(g,s,x,y(q),h,o);
  const box=(a,b,q,f)=>{g.lineWidth=.3;f?g.fillRect(a,y(q)-1.45,b-a,2.9):g.strokeRect(a,y(q)-1.4,b-a,2.8)},D={c:'#1b1c1e'};g.fillStyle=g.strokeStyle='#b9bbbb';
  t('RS-232',A(475),30);t('TALLY/GPIO',A(899),30);t('DC IN',A(71),383);t('24V',A(63),410);t('(PSB-14U)',A(88),469);t('POWER',A(379),309);g.lineWidth=.25;g.beginPath();g.moveTo(A(93),y(406));g.lineTo(A(119),y(406));g.stroke();g.setLineDash([.8,.35]);g.beginPath();g.moveTo(A(93),y(413));g.lineTo(A(119),y(413));g.stroke();g.setLineDash([]);
  for(const [x,m] of [[46,0],[118,1]]){g.beginPath();g.moveTo(A(x)-1.4,y(438));g.lineTo(A(x),y(438)-1.4);g.lineTo(A(x)+1.4,y(438));g.lineTo(A(x),y(438)+1.4);g.closePath();g.moveTo(A(x)-.7,y(438));g.lineTo(A(x)+.7,y(438));if(m){g.moveTo(A(x),y(438)-.7);g.lineTo(A(x),y(438)+.7)}g.stroke()}g.beginPath();g.moveTo(A(58),y(438));g.lineTo(A(73),y(438));g.moveTo(A(83),y(438));g.lineTo(A(106),y(438));g.moveTo(A(89),y(431));g.arc(A(83),y(438),1.2,-.9,.9,true);g.stroke();g.beginPath();g.arc(A(83),y(438),.5,0,7);g.fill();
  g.beginPath();g.moveTo(A(107),y(303));g.lineTo(A(107),y(327));g.moveTo(A(89),y(327));g.lineTo(A(125),y(327));for(const a of [92,107,122]){g.moveTo(A(a),y(327));g.lineTo(A(a-5),y(337))}g.stroke();
  t('R',A(603),216);t('L',A(806),216);t('3/L',A(1039),216);t('4/R',A(1041),423);t('2',A(1258),215);t('1',A(1496),215);t('2',A(1463),40);t('1',B(114),594-554);
  box(A(511),A(901),470);t('AUDIO OUT',A(706),470);box(A(930),A(1519),470,1);t('AUDIO IN',A(1224),470,1.95,D);
  ln(g,A(1455),B(123),y(17),.3);g.beginPath();g.moveTo(A(1566),y(17));g.lineTo(B(12),y(17));g.lineTo(B(-10),y(41));g.lineTo(A(1586),y(41));g.fill();t('CTL/EXP',A(1628),29.5,1.8,D);
  t('PHANTOM [+48V/10mA]',A(1533),237.5,1.75,{a:'left',w:30});t('\u201cSee Owner\u2019s Manual/',A(1533),262,1.65,{a:'left',w:27.8});t('Voir cahier d\u2019 instructions\u201d',A(1533),282,1.65,{a:'left',w:32});t('USB STREAM',A(1628),470);t('DIRECT STREAM',B(143),470);
  box(B(418),B(649),29);t('SDI OUT',B(533),29);box(B(958),B(1467),29,1);t('SDI IN',B(1212),29,1.95,D);box(B(289),B(642),470);t('HDMI OUT',B(465),470);box(B(685),B(1463),470,1);t('HDMI IN',B(1074),470,1.95,D);
  for(const [x,a] of [[735,'THRU'],[871,'4K SCALER'],[1006,'THRU'],[1142,'4K SCALER'],[1277,'SCALER'],[1413,'SCALER']])t(a,B(x),442);
  for(const x of [802,1072]){g.beginPath();g.moveTo(B(x-14),y(397));g.lineTo(B(x+11),y(382));g.lineTo(B(x+11),y(411));g.fill()}
  t('Roland',B(1472),336,2.3,{a:'left',w:9.5});t('FILL+KEY',B(1472),361,2,{a:'left',w:10.8});t('Supported',B(1472),384,2.2,{a:'left',w:12.8});
  const num=(n,x,q,o)=>{g.lineWidth=.28;g.beginPath();g.roundRect(B(x)-1.7,y(q)-1.65,3.4,3.3,.4);o?g.stroke():g.fill();tx(g,String(n),B(x),y(q),1.9,o?{}:D)};
  num(2,466,62,1);num(1,601,62,1);[4,3,2,1].forEach((n,i)=>num(n,1008+135.6*i,62));num(3,330,207,1);num(2,465,207,1);num(1,601,207,1);num(4,805,207);num(3,1076,207);num(2,1279,207);num(1,1415,207);
  g.lineWidth=.3;for(const x of [805,1076]){g.beginPath();g.moveTo(B(x-68),y(222));g.lineTo(B(x-68),y(207));g.lineTo(B(x-15),y(207));g.moveTo(B(x+15),y(207));g.lineTo(B(x+68),y(207));g.lineTo(B(x+68),y(222));g.stroke()}},29);
 const bnc=len=>{const g=new T.Group,V=k.mat('#77736a',{roughness:.6});g.add(cy(6,1.6,CHR,{seg:6}));put(g,cy(5.8,.8,NI),0,0,1.4);put(g,rg(5.1,4.3,len-2,CHR),0,0,2);put(g,rg(5.45,4.3,1.2,NI),0,0,len-1.2);for(let i=0;i<3;i++)put(g,rg(5.3,5,.4,NI),0,0,2.6+i*.8);put(g,cy(4.3,.3,k.mat('#8b867c',{roughness:.6})),0,0,3.2);put(g,rg(4.2,3.2,len-4.5,V),0,0,3.3);put(g,rg(1.1,.5,3,P.GOLD),0,0,3.4);for(const a of [-1,1]){const p=k.mesh(new T.CylinderGeometry(u(.95),u(.95),u(1.5),16),CHR);p.rotation.z=Math.PI/2;put(g,p,a*5.7,0,len-4)}return g};
 for(let i=0;i<9;i++){const x=31+16*i,g=new T.Group,h=P.hdmi();h.rotation.z=-Math.PI/2;put(g,h,0,0,-.25);if(!i)put(g,P.holed(P.shape(P.rr(8.4,17,2.4)),[P.rr(7.4,16,2).reverse()],.9,CHR,.2),0,0,.05);rp(g,x,16.6);k.part(['hin12','hin12','hin34','thru','hin34','thru','hout','hout','hout'][i],g);rp(P.cross(2.7),x-.3,29.3);slot(rf,MX-(39+16*i),22,2.6,15)}
 for(const x of [31,47,63,79,127,143]){const b=bnc(11);rp(b,x,43.9);k.part(x<100?'sin':'sout',b)}
 const chs=(x,p,big)=>{const g=new T.Group;g.add(cy(big||2,.8,CHR,{top:(big||2)*.8}));const w=(big||2)*1.05;put(g,bx(w,w*.25,.1,HOLE),0,0,.8);put(g,bx(w*.25,w,.1,HOLE),0,0,.8);rp(g,x,Rh(p))};
 for(const x of [39,71.1,135])chs(x,494-47.9*8.484);chs(383.3,494-26.6*8.484,2.7);
 for(const [x,h] of [[386,54.8],[389.8,38],[247.8,54.8],[118,54.8],[10,54.8],[5.9,38],[334.8,29.9],[310.9,29.9],[315,10],[291,10],[274,21],[266.9,34],[238.9,34],[247,11],[219,11],[204.1,18.1]])rp(P.cross(3),x,h);
 for(const [x,id] of [[280.9,'arca']])for(const [h,c] of [[28,'#d9d9d2'],[13.9,'#b5231d']]){const g=new T.Group;g.add(cy(5.5,.5,GLOSS));put(g,rg(4.2,3.45,6.3,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,5.4,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,4.8,NI),0,0,.6);rp(g,x,h);k.part(id,g)}
 for(const x of [301,325]){const g=P.xlr('m3');rp(g,x,19.95);k.part('oxlr',g)}
 for(const x of [229,257]){const g=new T.Group;g.add(rg(12,9.9,2.4,BODY2));put(g,rg(11,10,.6,k.mat('#26282a',{roughness:.4})),0,0,2.4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.9,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}
  const L=k.mat('#b4b7b9',{metalness:.75,roughness:.38});put(g,pl([[-3,9],[3,9],[3.2,11],[5.1,12.4],[5.1,15.2],[4,16.6],[-4,16.6],[-5.1,15.2],[-5.1,12.4],[-3.2,11]],2.2,L,.35),0,0,.8);put(g,P.text('PUSH',2.1,{color:'#6b7074'}),0,14.1,3.05);rp(g,x,22.65);k.part('axlr',g)}
 {const g=P.rj45(false),n=g.children.length;const c=k.mat('#7e847f',{roughness:.45});g.children[n-1].traverse(o=>o.isMesh&&(o.material=c));g.children[n-2].traverse(o=>o.isMesh&&(o.material=c));g.scale.set(.92,1.25,1);const w=new T.Group;w.add(g);rp(w,180.9,14.45);k.part('lan',w)}
 {const g=new T.Group;g.add(rb(12.5,6.5,.12,.4,HOLE));const c=P.usbc();put(g,c,0,0,.05);rp(g,204.1,9.1);k.part('usbc',g)}
 {const g=new T.Group;g.add(rb(8.5,13.5,1.5,.5,GLOSS,.2));const b=rb(7,12,3,.6,RUB,.4);put(g,b,0,0,.6);rp(g,351.5,13);k.part('power',g)}
 {const g=new T.Group;g.add(cy(10.2,1.4,GLOSS));put(g,rg(9.9,7.7,2.4,BODY2),0,0,1.2);const st=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2,r=6.5+.8*Math.cos(a*6);st.push([Math.cos(a)*r,Math.sin(a)*r])}put(g,pl(st,2.4,dk('#1b1c1e',.45,.25),.2),0,0,1.3);put(g,rg(4,3,.8,GLOSS),0,0,3.9);put(g,cy(3,.1,HOLE),0,0,4);put(g,rg(1.7,1,.9,k.mat('#3a3c3e',{metalness:.6,roughness:.4})),0,0,4);
  put(g,pl([[-4.6,8.5],[4.6,8.5],[4.4,14],[3,16.4],[-3,16.4],[-4.4,14]],1.6,BODY2,.3),0,0,.1);put(g,P.cross(2.8),0,12.6,1.7);rp(g,371.5,13.9);k.part('dc',g)}
 rp(rg(3.6,3.1,.2,CHR),383.3,26.6);
 {const g=new T.Group;g.add(rb(9.75,24.1,5.2,.6,BODY2,.3));put(g,rg(3.8,3.1,.3,GLOSS),0,-.4,5.2);put(g,P.cross(3),0,-.4,5.2);put(g,rb(4.6,2.8,3.6,1.2,BODY2,.2),-7,0,.4);put(g,rb(3,1.2,.1,.5,HOLE),-7.3,0,4);rp(rg(6.2,5.95,.08,HOLE),367.1,46.9);rp(g,372,46.9);k.part('hook',g)}
 for(const x of [192,216]){const g=new T.Group;g.add(rg(7.4,4.6,.6,CHR));put(g,cy(6.8,2.2,CHR,{seg:6}),0,0,.6);put(g,rg(5.6,4.4,.2,NI),0,0,2.8);for(let i=0;i<7;i++)put(g,rg(4.9,3.4,.6,i%2?NI:CHR),0,0,2.8+i*.8);put(g,cy(3.35,.2,HOLE),0,0,2.9);rp(g,x,48.1);k.part('ctl',g)}
 /* D-sub connectors: 9 pins (male) and 25 holes (female) */
 const ds=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 const dsub=(w,n1,n2,male,px)=>{const g=new T.Group,W=k.mat('#b9bbbd',{metalness:.85,roughness:.32});g.add(P.holed(P.shape(ds(w,11.6,2,2.4)),[ds(w-2.4,9.2,1.8,1.8).reverse()],5,W,.35));g.add(pl(ds(w-2.2,9.4,1.8,1.8),male?.6:3.9,k.mat('#101112',{roughness:.6})));
  for(const [n,y] of [[n1,1.4],[n2,-1.4]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.77;if(male)put(g,cy(.5,3.2,k.mat('#d8dadb',{metalness:.8,roughness:.3}),{seg:12}),x,y,.6);else put(g,cy(.75,.08,HOLE,{seg:14}),x,y,3.9)}
  for(const a of [-1,1]){put(g,cy(3.1,4.6,NI,{seg:6}),a*px,0,0);put(g,cy(1.5,.1,HOLE),a*px,0,4.6)}return g};
 {const a=dsub(20.4,5,4,1,12.55),b=dsub(42.4,13,12,0,23.6);rp(a,340,47.8);rp(b,290,47.8);k.part('rs232',a);k.part('tally',b)}

 /* ---------- front ---------- */
 const ff=k.face(root,'left',0,0,u(225-MY)),fp=(o,x,h,z=0)=>put(ff,o,x-MX,h,z);
 for(const x of [18.9,158.3,257.6,377])fp(cy(3.9,1.6,RUB,{top:3.4}),x,20.6,-1.5);
 {const g=new T.Group;g.add(rg(5.9,4.9,.5,GLOSS));g.add(rg(4.95,3.5,.9,CHR));put(g,cy(3.5,.1,HOLE),0,0,.1);fp(g,31.6,10.8);k.part('phones',g)}
 {const g=new T.Group;g.add(cy(4.1,.4,GLOSS));put(g,cy(3.5,6.5,RUB,{top:3.2}),0,0,.4);put(g,flat(new T.PlaneGeometry(u(.5),u(2)),ink('#0a0b0b')),0,2,6.93);fp(g,51.6,11);k.part('phvol',g,{turn:1})}
 {const g=new T.Group;g.add(rb(14.9,6.4,.1,.6,HOLE));g.add(P.fr(14.5,6,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.6,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.55,.1);for(const x of [-3.4,3.4])for(const y of [-2.5,2.5])put(g,bx(2.2,.5,.9,NI),x,y,.1);fp(g,76.6,9);k.part('usbh',g)}
 {const g=new T.Group;g.add(rb(25.5,4,.12,.2,HOLE));put(g,bx(15.5,2.4,.1,k.mat('#1c1d1e',{roughness:.6})),0,.7,.15);for(const x of [-10.8,10.8])put(g,bx(1.8,2.4,.1,k.mat('#1c1d1e',{roughness:.6})),x,.7,.15);fp(g,110,7.8);k.part('sd',g)}
 P.backlight(root);P.finish(root);
}
