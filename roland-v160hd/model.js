/* Roland V-160HD in 3D. All numbers are millimetres. Scale: 1/42 unit per mm, so 437 x 239 mm, 103 mm high with feet and fader.
   Positions were measured in the scale drawing on page 133 of the Reference Manual; labels and finish from Roland's product photos.
   X = from the left edge (0 to 437), Y = from the rear edge towards you (0 to 239.4), H = height above the bottom plate. */
function buildV160(k){
 const s=1/42,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.9,0);let cur={};
 P.torx=r=>P.cross((r||2.5)+.5);
 const MX=218.5,MY=119.7;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191b',.78,.1),BODY2=dk('#111113',.62,.13),ALU=k.mat('#b3b5b7',{roughness:.46,metalness:.75}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI;
 const on=[];k.screens.push(S=>{cur=S;const L=V160.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};

 /* ---------- case ---------- */
 prof([[.4,.3],[.4,58.4],[21,60],[226.6,30],[224,.3]],2,433,BODY,.25);
 prof([[1.4,60],[1.2,62.4],[21,69.2],[22,69.3],[237.6,40.4],[238.3,39.6],[235.8,24],[227.6,20.2],[227,31],[21,61]],2,433,BODY,.3);
 const edge=[[21.4,70.3],[1,64],[1.2,51],[27.4,45.4],[47.7,51.7],[193.3,32.2],[211.7,20.7],[227,18.7],[236.6,23.6],[239.2,41.2]],cap=[[21.4,70.3],[1,64],[1.1,61.6],[21.4,68],[239,38.8],[239.2,41.2]];
 for(const r of [0,1]){prof(edge,r?435:0,2,ALU,.3);prof(cap,r?427:0,10,ALU,.3)}
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),q=k.face(root,r?'rear':'front',u(r?MX-2:2-MX),0,0),X=y=>r?MY-y:y-MY;
  for(const [y,h] of [[20.4,60.2],[226.4,32.8]]){const g=new T.Group;g.add(cy(3.1,.35,CHR));put(g,bx(4,.8,.1,HOLE),0,0,.35);put(g,bx(.8,4,.1,HOLE),0,0,.35);g.rotation.z=.6;put(f,g,X(y),h,0)}
  for(const [y,h] of [[21.4,52.2],[138.5,46],[213.4,26.5]])put(f,cy(2.4,.12,HOLE),X(y),h,0);
  const v=new T.Group;const fan=k.mat('#8f9193',{roughness:.7});
  for(let i=0;i<13;i++)for(const h of [34.15,16.15]){const Y=67.55+4.5*i;slot(v,X(Y),h,2.5,14.9);
   /* the fan hub can be seen through the right side */
   if(r){const dx=Math.abs(Y-95);if(dx<10.4){const hh=Math.sqrt(108-dx*dx),a=Math.max(h-7.2,26.7-hh),b=Math.min(h+7.2,26.7+hh);if(b-a>1)put(v,bx(2.3,b-a,.1,fan),X(Y),(a+b)/2,.08)}}}
  put(q,v);k.part('vents',v)}
 const bf=k.face(root,'bottom',0,u(.3),0);for(const x of [28.4,408.3])for(const y of [25,202]){const g=new T.Group;g.add(cy(11,4.7,RUB,{top:10.2}));put(g,cy(8.5,2.8,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.7);put(bf,g,x-MX,y-MY,0)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);

 /* ---------- top panel ---------- */
 const tilt=.1332,cs=1/Math.cos(tilt),top=k.group(root,0,u(69.4-(MY-21.4)*.134),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-MX,(MY-y)*cs,z);
 /* pixel positions in Roland's top view, enlarged two times and cut in four: left/right half, upper/lower half */
 const Xl=p=>p/7.69,Xr=p=>218.5+p/7.69,Yu=p=>p/7.72-8.8,Yd=p=>p/7.72+110.6;
 const plate=(x0,y0,x1,y1,m)=>tp(rb(x1-x0,(y1-y0)*cs,.06,.3,m),(x0+x1)/2,(y0+y1)/2,0);
 plate(18,34,200,71.1,GLOSS);plate(396,133.3,420.8,219.4,GLOSS);
 sheet(tf,417,214*cs,.09,g=>{g.scale(1,cs);g.translate(-10,-22.5);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,x,y,h,o);
  t('STREAMING VIDEO SWITCHER',Xr(1322),Yu(292),3.15,{a:'right',w:60.5});t('V-160HD',Xr(1446),Yu(286),4.9,{w:28.7});
  /* audio mixer */
  const OR='#f08a1c';t('AUDIO MIXER',Xl(808),Yu(349),2.5,{c:OR});g.fillStyle=OR;ln(g,Xl(164),Xl(1513),Yu(367),.45);g.fillRect(Xl(809)-.22,Yu(378),.45,Yu(607)-Yu(378));g.fillStyle='#dfe1e0';
  for(const p of [203,365,527,884,1045])t('SIG/PEAK',Xl(p),Yu(400),1.95,{a:'left'});
  for(const c of [226,388,549,907,1068,1230]){t('0dB',Xl(c+61),Yu(447),1.7);for(const [a,b] of [[-30,528],[30,526],[58,461]]){g.beginPath();g.arc(Xl(c+a),Yu(b),.55,0,7);g.fill()}}
  t('1',Xl(226),Yu(550));t('2',Xl(387),Yu(550));t('3/4',Xl(549),Yu(550));ln(g,Xl(175),Xl(601),Yu(570));t('AUDIO INPUT LEVEL',Xl(388),Yu(588),2.25);t('AUTO',Xl(711),Yu(551));t('MIXING',Xl(711),Yu(571));t('AUX',Xl(907),Yu(551));t('USB',Xl(1068),Yu(551));t('STREAM',Xl(1068),Yu(571));t('MASTER',Xl(1229),Yu(551));t('OUTPUT',Xl(1229),Yu(571));
  [['OVER',407],['-6',449],['-20',492],['-30',534],['-50',577]].forEach(([a,y])=>t(a,Xl(1415),Yu(y),1.75));g.lineWidth=.3;for(const [a,x] of [['L',1327],['R',1501]]){g.strokeRect(Xl(x)-1.3,Yu(400)-1.35,2.6,2.7);t(a,Xl(x),Yu(400),1.6)}
  /* keyers */
  for(const [n,x0,y] of [[1,0,0],[2,681,0],[3,0,215],[4,681,215]]){const a=p=>Xl(p+x0);t('PinP & KEY '+n,a(495),Yu(647+y),2.4);ln(g,a(178),a(788),Yu(664+y));[['POSITION H','(SIZE)',226],['POSITION V','(ZOOM)',388],['SOURCE','(SWAP)',526],['PVW','(SPOT)',642],['PGM','(SPOT)',757]].forEach(([p,q,x])=>{t(p,a(x),Yu(806+y));t(q,a(x),Yu(827+y),1.8)})}
  for(const [n,y] of [[1,0],[2,215]]){t('DSK '+n,Xr(176),Yu(647+y),2.4);ln(g,Xl(1540),Xr(468),Yu(664+y));t('LEVEL',Xl(1587),Yu(806+y));t('GAIN',Xr(69),Yu(806+y));for(const c of [Xl(1587),Xr(69)])for(const q of [-3.9,3.9]){g.beginPath();g.arc(c+q,Yu(790+y),.55,0,7);g.fill()}[['SOURCE','(SWAP)',207],['PVW','(SPOT)',322],['PGM','(SPOT)',437]].forEach(([p,q,x])=>{t(p,Xr(x),Yu(806+y));t(q,Xr(x),Yu(827+y),1.8)})}
  t('CAPTURE',Xl(1640),Yu(402));t('IMAGE',Xl(1640),Yu(423));t('USER',Xr(265),Yu(377),2.25);ln(g,Xr(61),Xr(468),Yu(394));[['1',92,'FREEZE'],['2',207,'AUTO','SWITCHING'],['3',322,'REC','CONTROL'],['4',437,'CAMERA','CONTROL']].forEach(([n,x,a,b])=>{t(n,Xr(x),Yu(421),2.3);t(a,Xr(x),Yu(528));if(b)t(b,Xr(x),Yu(549))});
  /* monitor and menu */
  t('MONITOR',Xr(945),Yu(815),2.4);ln(g,Xr(615),Xr(1276),Yu(832));[['1',646,'MULTI-VIEW'],['2',845,'16 INPUT-VIEW'],['3',1045,'16 STILL-VIEW'],['4',1245,'PROGRAM']].forEach(([n,x,a])=>{t(n,Xr(x),Yu(859),2.3);t(a,Xr(x),Yu(966))});
  const neg=(s,x0,x1,y0,y1,h)=>{g.fillRect(x0,y0,x1-x0,y1-y0);t(s,(x0+x1)/2,(y0+y1)/2,h,{c:'#1a1b1d'})};
  neg('MENU',Xr(1418),Xr(1503),Yu(466),Yu(489),2.1);t('EXIT',Xr(1460),Yu(612));t('VALUE',Xr(1460),Yu(811));t('(PUSH) ENTER',Xr(1460),Yu(832),1.8);
  g.lineWidth=.4;g.strokeRect(Xr(1366),Yu(857),Xr(1556)-Xr(1366),Yd(128)-Yu(857));t('OUTPUT FADE',Xr(1460),Yd(109),2.3);
  /* mode row */
  t('MODE',Xl(302),Yd(197),2.4);ln(g,Xl(174),Xl(419),Yd(218));[['AUX',250],['MEMORY',288],['MACRO',327]].forEach(([a,y])=>t(a,Xl(228),Yd(y),1.95,{a:'left'}));
  t('AUX / MEMORY / MACRO / PinP & KEY SOURCE / DSK SOURCE / CAMERA PRESET',(Xl(758)+Xr(198))/2,Yd(196),2.4,{w:Xr(198)-Xl(758)});ln(g,Xl(502),Xr(458),Yd(218));
  const kx=i=>74.4+21.6*i;ln(g,Xl(427),Xl(533),Yd(277),.3);for(let i=0;i<9;i++)ln(g,kx(i)+5,kx(i+1)-5,Yd(277),.3);for(let i=0;i<10;i++)for(const y of [338,563,817])t(String(i+1),kx(i),Yd(y),2.4);
  ln(g,Xl(282),Xl(350),Yd(462),.3);ln(g,Xl(282),Xl(350),Yd(715),.3);t('PGM/A-CENTER',Xl(226),Yd(529));t('(CENTER-POS)',Xl(226),Yd(551),1.8);t('SPLIT 1',Xl(388),Yd(529));t('PST/B-CENTER',Xl(226),Yd(783));t('(CENTER-POS)',Xl(226),Yd(805),1.8);t('SPLIT 2',Xl(388),Yd(783));
  ln(g,Xl(502),Xr(458),Yd(581));t('PGM/A',Xl(1318),Yd(602),2.4);ln(g,Xl(502),Xr(458),Yd(835));t('PST/B',Xl(1318),Yd(857),2.4);
  t('INPUT',Xr(553),Yd(176));t('ASSIGN',Xr(553),Yd(196));t('TRANSITION',Xr(719),Yd(176));t('MIX',Xr(697),Yd(197),1.95);t('WIPE',Xr(793),Yd(197),1.95);
  g.lineWidth=.3;g.beginPath();g.moveTo(Xr(553),Yd(316));g.lineTo(Xr(553),Yd(702));g.quadraticCurveTo(Xr(553),Yd(715),Xr(540),Yd(715));g.lineTo(Xr(470),Yd(715));g.moveTo(Xr(553),Yd(448));g.quadraticCurveTo(Xr(553),Yd(461),Xr(540),Yd(461));g.lineTo(Xr(470),Yd(461));g.stroke();
  neg('CUT',Xr(652),Xr(786),Yd(549),Yd(577),2.4);neg('AUTO',Xr(652),Xr(786),Yd(803),Yd(831),2.4);
  /* Bluetooth mark: the light has no other label on the unit */
  {const x=Xr(884),y=Yd(161);g.lineWidth=.45;g.beginPath();g.moveTo(x-1.2,y-1.2);g.lineTo(x+1.2,y+1.2);g.lineTo(x,y+2.4);g.lineTo(x,y-2.4);g.lineTo(x+1.2,y-1.2);g.lineTo(x-1.2,y+1.2);g.stroke()}
  t('SEQUENCER',Xr(1460),Yd(196),2.6);ln(g,Xr(1370),Xr(1550),Yd(218));t('ON',Xr(1460),Yd(314));t('(Press 2sec)',Xr(1460),Yd(335),1.75);t('AUTO',Xr(1460),Yd(453));t('SEQUENCE',Xr(1460),Yd(473));t('PREVIOUS',Xr(1460),Yd(590));neg('NEXT',Xr(1393),Xr(1527),Yd(803),Yd(831),2.4);
  /* front edge */
  t('PHONES',Xl(357),Yd(961),2.2);ln(g,Xl(411),Xl(480),Yd(961),.3);g.beginPath();g.moveTo(Xl(490),Yd(968));g.lineTo(Xl(535),Yd(968));g.lineTo(Xl(535),Yd(954));g.fill();t('USB MEMORY',Xl(711),Yd(961),2.2);
  {const x=Xl(292),y=Yd(961);g.lineWidth=.4;g.beginPath();g.arc(x,y-.2,1.4,Math.PI,0);g.lineTo(x+1.4,y+1);g.moveTo(x-1.4,y-.2);g.lineTo(x-1.4,y+1);g.stroke();g.fillRect(x-1.9,y+.2,.9,1.7);g.fillRect(x+1,y+.2,.9,1.7)}
 },(MY-129.5)*cs);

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
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==V160.C.off||v==V160.C.dark;c.material.color.copy(q).multiplyScalar(o?.6:.4);c.material.emissive.copy(q).multiplyScalar(o?.1:.5)})};
 for(let i=0;i<10;i++){const x=74.4+21.6*i;sm('aux','x'+(i+1),x,146.25);big('xpa','a'+(i+1),x,170,17.6,17.4,19.6,19.4);big('xpb','b'+(i+1),x,202.7,17.6,17.4,19.6,19.4)}
 big('cut','cut',311.9,170,17.6,17.4,19.6,19.4);big('auto','auto',311.9,202.7,17.6,17.4,19.6,19.4);big('fade','fade',408.3,113.6,15.6,15.4,17,16.8);big('sqnext','sqnext',408.3,202.7,15.6,15.4,17,16.8);
 for(const [id,x,y] of [['automix',92.4,53.15],['cap',213.3,53.15],['user1',230.3,53.15],['user2',245.3,53.15],['user3',260.3,53.15],['user4',275.3,53.15],['menub',408.3,46.25,'menu'],['exit',408.3,64.05],['mon1',302.3,109.65],['mon2',328.3,109.65],['mon3',354.3,109.65],['mon4',380.3,109.65],['mode',50.4,146.25],['inas',290.3,146.25],['trans',311.9,146.25],['split1',50.4,170.05],['split2',50.4,202.75],['sqon',408.3,144.25],['sqauto',408.3,162.15],['sqprev',408.3,179.95]].map(a=>a))sm(id,id=='menub'?'menu':id,x,y);
 for(const [n,x,y] of [[1,68.4,86.85],[2,156.9,86.85],[3,68.4,114.55],[4,156.9,114.55]])['src','pvw','pgm'].forEach((q,i)=>sm(`p${n}${q}`,`p${n}${q}`,x+15*i,y));
 for(const [n,y] of [[1,86.85],[2,114.55]])['src','pvw','pgm'].forEach((q,i)=>sm(`d${n}${q}`,`d${n}${q}`,245.3+15*i,y));
 /* small oblong lights */
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.5,h+.5,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.1);tp(g,x,y,.1);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 [21.4,42.4,63.4,109.8,130.8].forEach((x,i)=>led('sig','sig'+i,x+2.05,43.25));['l_aux','l_mem','l_mac'].forEach((n,i)=>led('modeled',n,26.45,142.85+4.9*i));led('tled','l_mix',303.35,136);led('tled','l_wipe',315.25,136);led('bt','l_bt',333.2,136);
 for(const x of [177.45,190.45]){const g=new T.Group;g.add(rb(4.1,29.7*cs,.08,.3,k.mat('#2a2c2e',{roughness:.5})));put(g,rb(3.3,28.9*cs,.1,.2,HOLE),0,0,.04);['#5a2320','#5a4a1c','#5a4a1c','#1d4a2b','#1d4a2b'].forEach((c,i)=>put(g,flat(new T.BoxGeometry(u(1.9),u(3.7),u(.1)),ink(c)),0,(11-5.5*i)*cs,.16));tp(g,x,55.15,.06);k.part('meter',g)}
 /* knobs: black, tapered, with a bright ring at the foot */
 const knob=(id,x,y,h,mark,R=6.9)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);tp(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(4.6)),w);put(g,t,0,2.4,h+.03);const pts=[[6.24,1.4],[5.79,h*.5],[5.34,h-1.2],[5.04,h-.33],[4.5,h+.02]];for(let i=0;i<4;i++){const [a,z]=pts[i],[c,e]=pts[i+1],o=flat(new T.PlaneGeometry(u(.8),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(g,o,0,(a+c)/2+.03,(z+e)/2)}}
  tp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 for(const [id,x] of [['lev1',29.8],['lev2',50.8],['lev34',71.8],['auxk',118.3],['usbk',139.3],['master',160.2]])knob(id,x,52.5,16.5,1,6.6);
 for(const [n,y] of [[1,86.2],[2,114]]){knob(`d${n}lev`,206.7,y,16.5,1,6.6);knob(`d${n}gain`,227.7,y,16.5,1,6.6)}
 for(const [n,x,y] of [[1,29.4,86.8],[2,117.9,86.8],[3,29.4,114.6],[4,117.9,114.6]]){knob(`p${n}h`,x,y,16.5);knob(`p${n}v`,x+21,y,16.5)}
 knob('cena',29.4,170,16.5);knob('cenb',29.4,202.7,16.5);knob('value',408.3,85.9,15.5,0,8.7);
 /* monitor */
 const mon=new T.Group;mon.add(rb(104,59.6*cs,.25,.6,GLOSS,.08));put(mon,k.screen(u(99),u(55.7),960,(g,w,h,S)=>V160.draw(g,w,h,S)),0,0,.45);tp(mon,341.3,63.4);k.part('lcd',mon);

 /* ---------- video fader ---------- */
 plate(329,141.4,382,211,GLOSS);tp(rb(5.2,66.7*cs,.12,.5,k.mat('#2b2d2f',{roughness:.5})),333.3,176,.05);
 {const g=new T.Group;for(let i=0;i<9;i++){const o=flat(new T.BoxGeometry(u(2),u(4.1),u(.1)),ink('#555'));put(g,o,0,(29.8-7.45*i)*cs,.2);on.push((L,S)=>o.material.color.copy(col(L['t'+i])))}tp(g,333.3,176.2,.05);k.part('fled',g)}
 /* housing: a low dome in two halves, narrower towards the top, with the slot between them */
 {const g=new T.Group,n=26,Z=t=>9.2*Math.max(0,1-(2*t-1)**2);const half=q=>{const v=[],pt=i=>{const t=i/n,y=(141.2+69.4*t),z=Z(t),w=17.4-.5*z;return [[q*w,y,z],[q*3,y,z],[q*17.4,y,0],[q*3,y,0]]},P3=([x,y,z])=>[u(x),u((MY-y)*cs),u(z)],quad=(a,b,c,d)=>{const l=q>0?[a,b,c,a,c,d]:[a,c,b,a,d,c];l.forEach(p=>v.push(...P3(p)))};
   for(let i=0;i<n;i++){const A=pt(i),B=pt(i+1);quad(A[0],A[1],B[1],B[0]);quad(A[2],A[0],B[0],B[2]);quad(A[1],A[3],B[3],B[1])}
   const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const m=dk('#141416',.5,.22);m.side=T.DoubleSide;const o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;return o};
  g.add(half(-1),half(1));put(tf,g,364-MX,0,.08);tp(rb(6,69*cs,.1,.2,HOLE),364,175.9,.09)}
 const arm=new T.Group,py=172.5,ph=31.5,R=57.2;arm.position.set(u(364-MX),u(ph),u(py-MY));root.add(arm);
 {const lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),56),m);o.rotation.z=-Math.PI/2;return o},hd=new T.Group,ALB=k.mat('#c0c2c4',{roughness:.34,metalness:.8,side:T.DoubleSide});
  for(const q of [-1,1])hd.add(lt([[0,1.6],[6.6,1.6],[7,2],[7,27],[6.5,27.5],[0,27.5]].map(([r,x])=>[r,q*x]),ALB));hd.add(lt([[0,-1.6],[5.6,-1.6],[5.6,1.6],[0,1.6]],RUB));hd.position.y=u(R);const st=k.box(u(3),u(46),u(8.4),RUB);st.position.y=u(R-23-2);const w=new T.Group;w.add(hd,st);arm.add(w);k.part('fader',w,{at:[0,u(R),0]})}
 on.push((L,S)=>arm.rotation.x=(-.63+1.26*(S.f||0)));

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(.15-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z),Ra=p=>437-p/7.69,Rb=p=>218.5-p/7.69,Rh=p=>(690-p)/7.69;
 sheet(rf,433,58,.05,g=>{g.translate(MX-2,58);const y=p=>-Rh(p),A=p=>p/7.69-MX,B=p=>p/7.69,t=(s,x,q,h=1.95,o)=>tx(g,s,x,y(q),h,o);
  const box=(a,b,q,f)=>{g.lineWidth=.3;f?g.fillRect(a,y(q)-1.45,b-a,2.9):g.strokeRect(a,y(q)-1.4,b-a,2.8)},D={c:'#1b1c1e'};g.fillStyle=g.strokeStyle='#b9bbbb';
  t('RS-232',A(484),267);t('TALLY/GPIO',A(891),267);t('DC IN',A(70),586);t('24V',A(56),610);t('(PSB-14U)',A(79),665);t('POWER',A(344),519);g.lineWidth=.25;g.beginPath();g.moveTo(A(83),y(607));g.lineTo(A(107),y(607));g.stroke();g.setLineDash([.8,.35]);g.beginPath();g.moveTo(A(83),y(613));g.lineTo(A(107),y(613));g.stroke();g.setLineDash([]);
  for(const [x,m] of [[41,0],[107,1]]){g.beginPath();g.moveTo(A(x)-1.4,y(637));g.lineTo(A(x),y(637)-1.4);g.lineTo(A(x)+1.4,y(637));g.lineTo(A(x),y(637)+1.4);g.closePath();g.moveTo(A(x)-.7,y(637));g.lineTo(A(x)+.7,y(637));if(m){g.moveTo(A(x),y(637)-.7);g.lineTo(A(x),y(637)+.7)}g.stroke()}g.beginPath();g.moveTo(A(52),y(637));g.lineTo(A(74),y(637));g.moveTo(A(83),y(637));g.lineTo(A(96),y(637));g.moveTo(A(82),y(630));g.arc(A(74),y(637),1.3,-.9,.9,true);g.stroke();g.beginPath();g.arc(A(74),y(637),.5,0,7);g.fill();
  g.beginPath();g.moveTo(A(97),y(520));g.lineTo(A(97),y(538));g.moveTo(A(84),y(538));g.lineTo(A(112),y(538));for(const a of [86,97,109]){g.moveTo(A(a),y(538));g.lineTo(A(a-5),y(546))}g.stroke();
  t('L',A(535),435);t('R',A(666),435);t('L',A(851),435);t('R',A(536),623);t('3/L',A(1060),435);t('4/R',A(1062),623);t('2',A(1259),435);t('1',A(1482),435);t('2',A(1230),279);t('1',A(1530),279);
  box(A(441),A(950),665);t('AUDIO OUT',A(695),665);box(A(962),A(1503),665,1);t('AUDIO IN',A(1232),665,1.95,D);
  ln(g,A(1222),A(1537),y(260),.3);g.beginPath();g.moveTo(A(1322),y(260));g.lineTo(A(1437),y(260));g.lineTo(A(1417),y(281));g.lineTo(A(1342),y(281));g.fill();t('CTL/EXP',A(1380),271,1.8,D);
  t('REFERENCE',B(-6),262);t('THRU',A(1623),284);t('IN',B(66),284);t('PHANTOM [+48V/14mA]',B(-172),455,1.8,{a:'left',w:30});t('“See Owner’s Manual/',B(-172),477,1.7,{a:'left',w:27.6});t('Voir cahier d’ instructions”',B(-172),495,1.7,{a:'left',w:32});t('USB STREAM',A(1603),665);t('LAN CONTROL',B(85),665);
  box(B(186),B(507),265);t('SDI OUT',B(346),265);box(B(546),B(1500),265,1);t('SDI IN',B(1023),265,1.95,D);box(B(186),B(507),665);t('HDMI OUT',B(346),665);box(B(546),B(1497),665,1);t('HDMI IN',B(1021),665,1.95,D);t('MENU',B(223),641);for(let i=0;i<4;i++)t('SCALER',B(591+123*i),641);
  const num=(n,x,q,o)=>{g.lineWidth=.28;g.beginPath();g.roundRect(x-1.65,y(q)-1.6,3.3,3.2,.4);o?g.stroke():g.fill();tx(g,String(n),x,y(q),1.9,o?{}:D)};
  for(let i=0;i<11;i++){const o=i<3;num(o?3-i:11-i,B(223+123*i),295,o);num(o?3-i:11-i,B(270+123.4*i),612,o)}},29);
 const bnc=len=>{const g=new T.Group,V=k.mat('#77736a',{roughness:.6});g.add(cy(6,1.6,CHR,{seg:6}));put(g,cy(5.8,.8,NI),0,0,1.4);put(g,rg(5.1,4.3,len-2,CHR),0,0,2);put(g,rg(5.45,4.3,1.2,NI),0,0,len-1.2);for(let i=0;i<3;i++)put(g,rg(5.3,5,.4,NI),0,0,2.6+i*.8);put(g,cy(4.3,.3,k.mat('#8b867c',{roughness:.6})),0,0,3.2);put(g,rg(4.2,3.2,len-4.5,V),0,0,3.3);put(g,rg(1.1,.5,3,P.GOLD),0,0,3.4);for(const a of [-1,1]){const p=k.mesh(new T.CylinderGeometry(u(.95),u(.95),u(1.5),16),CHR);p.rotation.z=Math.PI/2;put(g,p,a*5.7,0,len-4)}return g};
 for(let i=0;i<11;i++){const x=29.4+16*i,g=new T.Group,h=P.hdmi();h.rotation.z=-Math.PI/2;put(g,h,0,0,-.25);rp(g,x,16.45);k.part(i<4?'hin14':i<8?'hin58':i<10?'hout12':'hout3',g);rp(P.cross(2.7),x-.3,28.6);slot(rf,MX-(22-.7+16*i),23.9,2.1,10);const b=bnc(11);rp(b,x,43.9);k.part(i<8?'sin':'sout',b)}
 {const a=bnc(11),b=bnc(11);rp(a,209.8,46.3);rp(b,225.8,46.3);k.part('refin',a);k.part('refthru',b)}
 const chs=(x,p,big)=>{const g=new T.Group;g.add(cy(big||2,.8,CHR,{top:(big||2)*.8}));const w=(big||2)*1.05;put(g,bx(w,w*.25,.1,HOLE),0,0,.8);put(g,bx(w*.25,w,.1,HOLE),0,0,.8);rp(g,x,Rh(p))};
 for(const p of [285,523,653,900,1145,1391])chs(Rb(p),326);chs(Rb(6),306);chs(Ra(1603),570,2.7);
 for(const [x,h] of [[Ra(103),273],[Ra(46),403],[Ra(1180),274],[Ra(540),530],[Ra(1058),532],[Rb(1577),272],[Rb(1633),402],[Rb(422),273],[Ra(1110),430],[Ra(1264),608],[Ra(1327),430],[Ra(1480),608]])rp(P.cross(3),x,Rh(h));
 for(const [x,id] of [[306.3,'arca'],[374.3,'orca']])for(const [h,c] of [[28.1,'#d9d9d2'],[14.1,'#b5231d']]){const g=new T.Group;g.add(cy(5.5,.5,GLOSS));put(g,rg(4.2,3.45,6.3,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,5.4,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,4.8,NI),0,0,.6);rp(g,x,h);k.part(id,g)}
 for(const x of [326.3,350.3]){const g=P.xlr('m3');rp(g,x,20.3);k.part('oxlr',g)}
 for(const x of [254.3,282.3]){const g=new T.Group;g.add(rg(12,9.9,2.4,BODY2));put(g,rg(11,10,.6,k.mat('#26282a',{roughness:.4})),0,0,2.4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.9,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}
  const L=k.mat('#b4b7b9',{metalness:.75,roughness:.38});put(g,pl([[-3,9],[3,9],[3.2,11],[5.1,12.4],[5.1,15.2],[4,16.6],[-4,16.6],[-5.1,15.2],[-5.1,12.4],[-3.2,11]],2.2,L,.35),0,0,.8);put(g,P.text('PUSH',2.1,{color:'#6b7074'}),0,14.1,3.05);rp(g,x,22.3);k.part('axlr',g)}
 {const g=P.rj45(false),n=g.children.length;const c=k.mat('#7e847f',{roughness:.45});g.children[n-1].traverse(o=>o.isMesh&&(o.material=c));g.children[n-2].traverse(o=>o.isMesh&&(o.material=c));g.scale.set(.92,1.25,1);const w=new T.Group;w.add(g);rp(w,207.4,14.75);k.part('lan',w)}
 {const g=new T.Group;g.add(rb(12.5,6.5,.12,.4,HOLE));const c=P.usbc();put(g,c,0,0,.05);rp(g,228.35,9.2);k.part('usbc',g)}
 {const g=new T.Group;g.add(rb(8.5,13.5,1.5,.5,GLOSS,.2));const b=rb(7,12,3,.6,RUB,.4);put(g,b,0,0,.6);rp(g,392.25,13);k.part('power',g)}
 {const g=new T.Group;g.add(cy(10.2,1.4,GLOSS));put(g,rg(9.9,7.7,2.4,BODY2),0,0,1.2);const st=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2,r=6.5+.8*Math.cos(a*6);st.push([Math.cos(a)*r,Math.sin(a)*r])}put(g,pl(st,2.4,dk('#1b1c1e',.45,.25),.2),0,0,1.3);put(g,rg(4,3,.8,GLOSS),0,0,3.9);put(g,cy(3,.1,HOLE),0,0,4);put(g,rg(1.7,1,.9,k.mat('#3a3c3e',{metalness:.6,roughness:.4})),0,0,4);
  put(g,pl([[-4.6,8.5],[4.6,8.5],[4.4,14],[3,16.4],[-3,16.4],[-4.4,14]],1.6,BODY2,.3),0,0,.1);put(g,P.cross(2.8),0,12.6,1.7);rp(g,412.3,14.1);k.part('dc',g)}
 {const g=new T.Group;g.add(rg(4,3.4,.2,CHR));g.add(cy(3.6,1.9,CHR,{top:3}));put(g,bx(4,.9,.1,HOLE),0,0,1.9);put(g,bx(.9,4,.1,HOLE),0,0,1.9);g.rotation.z=.5;const w=new T.Group;w.add(g);rp(w,Ra(97),Rh(490));k.part('gnd',w)}
 {const g=new T.Group;g.add(rb(23.6,9.1,5.2,.6,BODY2,.3));put(g,rg(3.8,3.1,.3,GLOSS),0,0,5.2);put(g,P.cross(3),0,0,5.2);put(g,rb(2.8,4.6,3.6,1.2,BODY2,.2),0,-6,.4);put(g,rb(1.2,3,.1,.5,HOLE),0,-6.4,4);rp(g,Ra(184),Rh(367));k.part('hook',g)}
 for(const x of [245.3,269.3]){const g=new T.Group;g.add(rg(7.4,4.6,.6,CHR));put(g,cy(6.8,2.2,CHR,{seg:6}),0,0,.6);put(g,rg(5.6,4.4,.2,NI),0,0,2.8);for(let i=0;i<7;i++)put(g,rg(4.9,3.4,.6,i%2?NI:CHR),0,0,2.8+i*.8);put(g,cy(3.35,.2,HOLE),0,0,2.9);rp(g,x,48.1);k.part('ctl',g)}
 /* D-sub connectors: 9 pins (male) and 25 holes (female) */
 const ds=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 const dsub=(w,n1,n2,male,px)=>{const g=new T.Group,W=k.mat('#b9bbbd',{metalness:.85,roughness:.32});g.add(P.holed(P.shape(ds(w,11.6,2,2.4)),[ds(w-2.4,9.2,1.8,1.8).reverse()],5,W,.35));g.add(pl(ds(w-2.2,9.4,1.8,1.8),male?.6:3.9,k.mat('#101112',{roughness:.6})));
  for(const [n,y] of [[n1,1.4],[n2,-1.4]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.77;if(male)put(g,cy(.5,3.2,k.mat('#d8dadb',{metalness:.8,roughness:.3}),{seg:12}),x,y,.6);else put(g,cy(.75,.08,HOLE,{seg:14}),x,y,3.9)}
  for(const a of [-1,1]){put(g,cy(3.1,4.6,NI,{seg:6}),a*px,0,0);put(g,cy(1.5,.1,HOLE),a*px,0,4.6)}return g};
 {const a=dsub(20.4,5,4,1,12.55),b=dsub(42.4,13,12,0,23.6);rp(a,373.7,47.8);rp(b,320.8,47.8);k.part('rs232',a);k.part('tally',b)}

 /* ---------- front ---------- */
 const ff=k.face(root,'left',0,0,u(224.4-MY)),fp=(o,x,h,z=0)=>put(ff,o,x-MX,h,z);
 {const g=new T.Group;g.add(rg(5.6,4.7,.5,GLOSS));g.add(rg(4.75,3.4,.9,CHR));put(g,cy(3.4,.1,HOLE),0,0,.1);fp(g,48.1,11.4);k.part('phones',g)}
 {const g=new T.Group;g.add(cy(3.9,.4,GLOSS));put(g,cy(3.5,6.5,RUB,{top:3.2}),0,0,.4);put(g,flat(new T.PlaneGeometry(u(.5),u(2)),ink('#77797a')),0,2,6.93);fp(g,67.6,11.4);k.part('phvol',g,{turn:1})}
 {const g=new T.Group;g.add(rb(14.9,6.4,.1,.6,HOLE));g.add(P.fr(14.5,6,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.6,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.55,.1);for(const x of [-3.4,3.4])for(const y of [-2.5,2.5])put(g,bx(2.2,.5,.9,NI),x,y,.1);fp(g,93.7,9.5);k.part('usbm',g)}
 P.backlight(root);P.finish(root);
}
