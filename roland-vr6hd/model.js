/* Roland VR-6HD in 3D. All numbers are millimetres. Scale: 1/42 unit per mm, so 370 x 242 mm, 100 mm high with feet and knobs.
   Positions were measured in the scale drawing on page 158 of the Reference Manual; labels and finish from Roland's product photos.
   X = from the left edge (0 to 370), Y = from the rear edge towards you (0 to 235), H = height above the bottom plate. */
function buildVR6(k){
 const s=1/42,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.9,0);let cur={};
 P.torx=r=>P.cross((r||2.5)+.5);
 const MX=185,MY=117.5;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191b',.78,.1),BODY2=dk('#111113',.62,.13),ALU=k.mat('#b3b5b7',{roughness:.46,metalness:.75}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI;
 const on=[];k.screens.push(S=>{cur=S;const L=VR6.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};
 /* ---------- case ---------- */
 prof([[2.6,.3],[2.6,71],[22,71],[218.8,24.6],[214.7,.3]],5.8,358.4,BODY,.25);
 prof([[2.5,48],[2.5,71.8],[3.4,74.9],[23.5,81.1],[230.8,43],[232.2,41.9],[230.6,25.6],[229.6,24.9],[218,24.9],[210,44],[22,70],[14,68]],8.7,352.6,BODY,.3);
 /* the two metal side plates: a full plate with a raised rim round a sloping hollow */
 const CHA=k.mat('#8d8375',{roughness:.6,metalness:.55}),CHD=k.mat('#5a534a',{roughness:.7,metalness:.45});
 const out=[[.6,76.8],[22,83],[23.5,82.9],[234.6,44.3],[235,43.4],[231,26.6],[221.8,20.3],[220,20.6],[44.2,53],[1.2,48.2],[0,49],[0,76]];
 const rim=[[.6,76.8],[22,83],[23.5,82.9],[234.6,44.3],[235,43.4],[231,26.6],[221.8,20.3],[202.5,24.1],[195,36.5],[190.5,40.4],[50.5,66.9],[44,65.6],[19,53.2],[18.6,50.1],[1.2,48.2],[0,49],[0,76]];
 for(const r of [0,1]){prof(out,r?361.2:1.8,7,CHA,.3);prof(rim,r?368.1:0,1.9,CHA,.35)
  /* the shaded slope along the top of the hollow */
  ;prof([[19,53.2],[44,65.6],[50.5,66.9],[190.5,40.4],[195,36.5],[193.2,35.4],[189.6,38],[50.5,64.2],[44.6,63]],r?367.9:.8,1.3,CHD,.1)}
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),q=k.face(root,r?'rear':'front',u(r?MX-5.8:5.8-MX),0,0),X=y=>r?MY-y:y-MY;
  for(const [y,h] of [[9,54.8],[24.9,74.8],[213.8,28.6],[225.1,37.7]]){const g=new T.Group;g.add(rg(3.55,2.75,.12,CHD));put(g,cy(2.75,.3,k.mat('#8d8478',{metalness:.7,roughness:.45})),0,0,.02);put(g,cy(1.5,.1,HOLE,{seg:6}),0,0,.3);put(f,g,X(y),h,0)}
  const v=new T.Group;if(!r)for(let i=0;i<19;i++)for(const h of [30.4,12.8])slot(v,X(24.5+4.49*i),h,2.4,15.2);else{for(let i=0;i<12;i++)for(const h of [30.4,12.8])slot(v,X(38.1+4.5*i),h,2.4,15.2);for(let i=0;i<5;i++)slot(v,X(96.5+4.5*i),12.8,2.4,15.2)}
  put(q,v);k.part('vents',v)}
 const bf=k.face(root,'bottom',0,u(.3),0);for(const x of [27.6,342.2])for(const y of [23.5,195.4]){const g=new T.Group;g.add(cy(11,4.7,RUB,{top:10.2}));put(g,cy(8.4,2.8,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.7);put(bf,g,x-MX,y-MY,0)}

 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);
 /* ---------- top panel ---------- */
 const tilt=.1826,cs=1/Math.cos(tilt),top=k.group(root,0,u(81.2-(MY-23.5)*.1846),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-MX,(MY-y)*cs,z);
 /* pixel positions in Roland's top view */
 const Xp=p=>p*.2293-.4,Yp=p=>p*.2262-2.25,tq=(o,x,y,z)=>tp(o,Xp(x),Yp(y),z);
 tp(rb(117.6,66.4*cs,.3,.8,GLOSS,.1),263.4,70.2,0);
 sheet(tf,352,206*cs,.09,g=>{g.scale(1,cs);g.translate(-9,-24.5);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,Xp(x),Yp(y),h,o),L=(a,b,y,w)=>ln(g,Xp(a),Xp(b),Yp(y),w),V=(x,a,b,w=.3)=>g.fillRect(Xp(x)-w/2,Yp(a),w,Yp(b)-Yp(a)),dot=(x,y)=>{g.beginPath();g.arc(Xp(x),Yp(y),.45,0,7);g.fill()};
  const neg=(s,x0,x1,y0,y1,h=2)=>{g.fillRect(Xp(x0),Yp(y0),Xp(x1)-Xp(x0),Yp(y1)-Yp(y0));tx(g,s,(Xp(x0)+Xp(x1))/2,(Yp(y0)+Yp(y1))/2,h,{c:'#1a1b1d'})},setup=(x,y)=>neg('SETUP',x-24,x+24,y-7,y+7);
  t('DIRECT STREAMING AV MIXER',1425,158,2.75,{a:'right',w:61.4});t('VR-6HD',1489,154,4.9,{w:25.8});
  /* audio player, outputs, effects */
  t('AUDIO PLAYER',275,160,2.3);L(88,461,173.5);t('AUDIO OUT',658,160,2.3);g.lineWidth=.34;g.beginPath();g.moveTo(Xp(466),Yp(402));g.lineTo(Xp(466),Yp(173.5));g.lineTo(Xp(845),Yp(173.5));g.quadraticCurveTo(Xp(850),Yp(173.5),Xp(850),Yp(179));g.lineTo(Xp(850),Yp(963));g.lineTo(Xp(88),Yp(963));g.moveTo(Xp(466),Yp(295));g.lineTo(Xp(749),Yp(295));g.quadraticCurveTo(Xp(754),Yp(295),Xp(754),Yp(300));g.lineTo(Xp(754),Yp(963));g.moveTo(Xp(88),Yp(408));g.lineTo(Xp(754),Yp(408));g.stroke();
  for(const [x,n,m] of [[130,'LEVEL'],[514,'AUX 1'],[610,'AUX 2'],[706,'USB','STREAM'],[802,'STREAM/','RECORD']]){t('SIG/PEAK',x-14,185,1.95,{a:'left',w:12.2});t('0dB',x+36,211.5,1.65);dot(x+36.5,221);dot(x-16,257.5);dot(x+16,257.5);t(n,x,271.5);if(m)t(m,x,282.5)}
  setup(130,366);t('AUDIO EFFECT',611,305,2.3);t('1',575,320.5,2.2);t('2',645,320.5,2.2);t('3',714,320.5,2.2);setup(505,379);t('AUTO',575,379);t('MIXING',575,391);t('ECHO',645,379);t('CANCEL',645,391);t('REVERB',714,379);
  [['0',333],['\u22126',357],['\u221220',381],['\u221230',405],['\u221250',429]].forEach(([a,y])=>t(a,802,y,1.8));g.lineWidth=.28;for(const [a,x] of [['L',774],['R',830]]){g.strokeRect(Xp(x)-1.3,Yp(458.5)-1.35,2.6,2.7);t(a,x,458.5,1.6)}
  /* channel strips */
  const CH=i=>130+96*i;for(let i=0;i<7;i++){setup(CH(i),466.5);t('SOLO',CH(i),541);t('MUTE',CH(i),615);if(i)V(CH(i)-48,416,960)}setup(802,540.5);t('MUTE',802,615);
  g.fillStyle='#e8871e';L(88,747,632.5,.45);L(760,844,632.5,.45);g.fillStyle='#dfe1e0';
  for(let i=0;i<8;i++){const x=i<7?CH(i):802;for(let j=0;j<=20;j++){const y=688.5+j*(196.5/20),e=j==0||j==20,w=e?.55:.28,l=e?30:j%2?24:30;L(x-31+(30-l),x-10,y,w);L(x+10,x+31-(30-l),y,w)}t(i<6?String(i+1):i<7?'7/8':'MAIN',x,951,2.4)}
  t('AUDIO MIXER',466,975,2.35);
  /* right half */
  t('PinP & KEY 1',1033,492.5,2.3);L(885,1181,504);t('PinP & KEY 2',1033,621.5,2.3);L(885,1181,632.5);t('MONITOR',1312,492.5,2.3);L(1221,1403,504);t('DSK',1310,621.5,2.3);L(1255,1364,632.5);
  for(const y of [588,717]){t('POSITION H',915,y);t('(SIZE)',915,y+12,1.8);t('POSITION V',1006,y);t('(ZOOM)',1006,y+12,1.8)}
  t('PVW',1089,576);t('PGM',1163,576);t('PVW',1089,705);t('PGM',1163,705);t('PVW',1273,705);t('PGM',1347,705);
  [['1  MULTI-VIEW',525],['2  PROGRAM',545],['3  AUDIO LEVEL',565],['4  STILL-VIEW',584]].forEach(([a,y])=>t(a,1258,y,1.95,{a:'left'}));
  neg('MENU',1467,1516,254,268);t('EXIT',1491,349);t('VALUE',1491,477);t('(PUSH) ENTER',1491,488.5,1.75);g.lineWidth=.35;g.strokeRect(Xp(1437),Yp(502),Xp(1545)-Xp(1437),Yp(609)-Yp(502));t('OUTPUT FADE',1491,598.5,2.2);t('PANEL',1491,646);setup(1491,704.5);
  t('MODE',1026,753.5,2.3);L(885,1168,764.5);t('TRANSITION',1312,753.5,2.3);L(1221,1403,764.5);t('INPUT',915,825);t('SELECT',915,836.5);t('AUX',989,825);t('SCENE',1063,825);t('MEMORY',1063,836.5);t('MACRO',1137,825);t('MIX',1238,825);t('WIPE',1312,825);t('SPLIT',1386,825);
  g.lineWidth=.3;g.beginPath();g.moveTo(Xp(896),Yp(796));g.lineTo(Xp(866),Yp(796));g.quadraticCurveTo(Xp(863),Yp(796),Xp(863),Yp(799));g.lineTo(Xp(863),Yp(893));g.quadraticCurveTo(Xp(863),Yp(896),Xp(866),Yp(896));g.lineTo(Xp(871),Yp(896));g.stroke();
  for(let i=0;i<6;i++)t(String(i+1),915+94.2*i,951,2.4);L(872,1429,963);t('VIDEO SWITCHER',1151,975,2.35);neg('CUT',1453,1528,829.5,845.5,2.3);neg('AUTO',1453,1528,942.5,958.5,2.3)
 },(MY-127.5)*cs);

 /* ---------- buttons ---------- */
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
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==VR6.C.off||v==VR6.C.dark;c.material.color.copy(q).multiplyScalar(o?.6:.4);c.material.emissive.copy(q).multiplyScalar(o?.1:.5)})};
 for(let i=0;i<6;i++)big('sw','s'+(i+1),209.4+21.6*i,200.2,17.6,17.4,19.7,19.5);
 big('fade','fade',341.3,121.6,15.2,15.2,17.2,17.2);big('cut','cut',341.3,174.7,15.2,15.2,17.2,17.2);big('auto','auto',341.3,200.3,15.2,15.2,17.2,17.2);
 const at=(id,key,x,y)=>sm(id,key,Xp(x),Yp(y));
 for(let i=0;i<7;i++){at('chset','set'+(i+1),130+96*i,438);at('solo','solo'+(i+1),130+96*i,512);at('mute','mute'+(i+1),130+96*i,587)}
 for(const [id,key,x,y] of [['mset','setm',802,512],['mmute','mutem',802,587],['apset','apset',130,337],['aeset','aeset',505,351],['ae1','ae1',575,351],['ae2','ae2',645,351],['ae3','ae3',714,351],['menub','menu',1491,233],['exit','exit',1491,320],['monb','mon',1376,547],['pset','pset',1491,676],['p1pvw','p1pvw',1089,547],['p1pgm','p1pgm',1163,547],['p2pvw','p2pvw',1089,676],['p2pgm','p2pgm',1163,676],['d1pvw','d1pvw',1273,676],['d1pgm','d1pgm',1347,676],['modein','m_in',915,796],['modeaux','m_aux',989,796],['modemem','m_mem',1063,796],['modemac','m_mac',1137,796],['tmix','t_mix',1238,796],['twipe','t_wipe',1312,796],['tsplit','t_split',1386,796]])at(id,key,x,y);
 /* pads: a dark window with a ring of light and a lit number */
 for(let i=0;i<6;i++){const g=new T.Group,x=Xp(226+96*(i%3)),y=Yp(i<3?229:338),W=17.4,H=14.4;tp(rb(19.6,16.8*cs,.35,2,GLOSS,.12),x,y);tp(rb(18.2,15.2,.1,1.6,HOLE),x,y,.35);
  const c=document.createElement('canvas');c.width=348;c.height=288;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;let was='';const dr=v=>{q.fillStyle='#141516';q.fillRect(0,0,348,288);q.strokeStyle=q.fillStyle=v;q.lineWidth=16;q.lineJoin='round';q.beginPath();q.roundRect(14,14,320,260,18);q.stroke();q.font='600 66px Barlow,Arial,sans-serif';q.textAlign='left';q.textBaseline='middle';q.fillText(i+1,52,76);t.needsUpdate=true};dr('#888');
  g.add(rb(W,H,2.4,1.5,k.mat('#17181a',{roughness:.3,metalness:0}),.5));const fg=new T.ShapeGeometry(P.shape(P.rr(W-.9,H-.9,1.2)),4),p=fg.attributes.position,uv=fg.attributes.uv;for(let j=0;j<p.count;j++)uv.setXY(j,p.getX(j)/u(W-.9)+.5,p.getY(j)/u(H-.9)+.5);put(g,flat(fg,new T.MeshBasicMaterial({map:t,toneMapped:false})),0,0,2.44);
  tp(g,x,y,.45);k.part('pads',g,{press:1});on.push((L,S)=>{const v=lit(L['pad'+(i+1)],S);if(v!=was)dr(was=v)});document.fonts?.load?.('600 44px Barlow').then(()=>was&&dr(was))}
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.5,h+.5,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.1);tp(g,x,y,.1);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 [104,488,584,680,776].forEach((x,i)=>led(i?'sig':'apsig','sig'+i,Xp(x),Yp(185),4.1,2.2));[525,545,565,584].forEach((y,i)=>led('monled','v'+(i+1),Xp(1245),Yp(y),4.1,2.2));
 for(const x of [773.5,830]){const g=new T.Group;g.add(rb(4.4,30*cs,.08,.3,k.mat('#2a2c2e',{roughness:.5})));put(g,rb(3.6,29.2*cs,.1,.2,HOLE),0,0,.04);[329,353,377,401,425].forEach((y,i)=>{const o=flat(new T.BoxGeometry(u(2.1),u(4),u(.1)),ink('#444'));put(g,o,0,(381-y)*.2262*cs,.16);on.push((L,S)=>o.material.color.copy(col(L['lv'+i])))});tp(g,Xp(x),Yp(381),.06);k.part('meter',g)}
 const knob=(id,x,y,h,mark,R=6.9)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);tp(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(4.6)),w);put(g,t,0,2.4,h+.03);const pts=[[6.24,1.4],[5.79,h*.5],[5.34,h-1.2],[5.04,h-.33],[4.5,h+.02]];for(let i=0;i<4;i++){const [a,z]=pts[i],[c,e]=pts[i+1],o=flat(new T.PlaneGeometry(u(.8),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(g,o,0,(a+c)/2+.03,(z+e)/2)}}
  tp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 for(const [id,x] of [['aplev',29.3],['aux1k',117.3],['aux2k',139.3],['usbk',161.3],['strk',183.4]])knob(id,x,49.9,15.5,1,6.6);
 for(const [id,x,y] of [['p1h',209.4,121.4],['p1v',230.4,121.4],['p2h',209.4,150.4],['p2v',230.4,150.4]])knob(id,x,y,14.2,0,7);knob('value',341.6,93.7,14.5,0,8.7);
 /* display */
 const mon=new T.Group;mon.add(rb(100,58*cs,.1,.6,GLOSS,.05));put(mon,k.screen(u(95.2),u(53.4*cs),960,(g,w,h,S)=>VR6.draw(g,w,h,S)),0,0,.2);tp(mon,263.5,70.6,.3);k.part('lcd',mon);

 /* ---------- faders ---------- */
 const cap=(red)=>{const g=new T.Group,W=11.4,D=22,m=red?dk('#38040b',.5,.1):dk('#080809',.6,.1);
  /* seen from the side: high at both ends, a dip with a white line in the middle */
  const pts=[[-11,1.6],[-11,7.2],[-9.6,10.2],[-7.6,10.8],[-4,9.4],[-1.2,8.5],[1.2,8.5],[4,9.4],[7.6,10.8],[9.6,10.2],[11,7.2],[11,1.6]],sh=new T.Shape(pts.map(([a,b])=>new T.Vector2(u(a),u(b)))),b=k.ext(sh,u(W),m,u(.7));b.rotation.set(Math.PI/2,Math.PI/2,0);const w=new T.Group;w.add(b);b.position.x=u(-W/2);g.add(w);
  put(g,flat(new T.BoxGeometry(u(W+.15),u(1),u(.25)),ink('#f4f4f4')),0,0,8.55);for(const q of [-1,1])put(g,flat(new T.BoxGeometry(u(.15),u(1),u(5)),ink('#f4f4f4')),q*(W/2+.03),0,6);put(g,rb(4,3,4,.4,HOLE),0,0,-1.5);return g};
 for(let i=0;i<8;i++){const x=i<7?29.4+22*i:183.5;tp(rb(4.1,53.6*cs,.14,.2,HOLE),x,175.7,0);const g=cap(i==7);tp(g,x,165,.2);const o=g.parent===tf?g:g;on.push((L,S)=>{const f=S.fd?S.fd[i]:0,y=195.5-f*39.6;o.position.y=u((MY-y)*cs)});k.part(i<7?'chf':'mainf',g,{at:[0,0,u(10)]})}

 /* ---------- front ---------- */
 {const lf=k.group(root,0,u(34),u(231.5-MY));lf.rotation.x=.1;const lq=k.face(lf,'left');sheet(lq,350,14,.12,g=>{g.translate(MX-10,7);const X=p=>p*.2203-MX,Y=p=>-((400-p)*.2203-34),t=(s,x,y,h=2.1)=>tx(g,s,X(x),Y(y),h);
  t('PHONES',183,267);g.beginPath();g.moveTo(X(216),Y(271));g.lineTo(X(243),Y(271));g.lineTo(X(243),Y(263));g.fill();t('USB HOST',342,267);
  {const x=X(138),y=Y(264);g.lineWidth=.35;g.beginPath();g.arc(x,y,1.35,Math.PI,0);g.lineTo(x+1.35,y+1.1);g.moveTo(x-1.35,y);g.lineTo(x-1.35,y+1.1);g.stroke();g.fillRect(x-1.75,y+.3,.8,1.6);g.fillRect(x+.95,y+.3,.8,1.6)}
  g.beginPath();g.moveTo(X(462),Y(257));g.lineTo(X(471),Y(257));g.lineTo(X(475),Y(261));g.lineTo(X(475),Y(273));g.lineTo(X(462),Y(273));g.fill();g.fillStyle='#1b1b1d';g.fillRect(X(464),Y(265),X(473)-X(464),Y(271)-Y(265))})}
 const fg=k.group(root,0,u(10),u(216.6-MY));fg.rotation.x=.165;const ff=k.face(fg,'left'),fp=(o,x,h,z=0)=>put(ff,o,x-MX,h-10,z);
 for(let i=0;i<9;i++)fp(rb(10.2,2.2,.12,1.05,HOLE),24.6+12.9*i,20.6,.12);
 {const g=new T.Group;g.add(rg(5.9,4.9,.5,GLOSS));g.add(rg(4.95,3.5,.9,CHR));put(g,cy(3.5,.1,HOLE),0,0,.1);fp(g,31,12.1,.1);k.part('phones',g)}
 {const g=new T.Group;g.add(cy(4.1,.4,GLOSS));put(g,cy(3.5,6.5,RUB,{top:3.2}),0,0,.4);put(g,flat(new T.PlaneGeometry(u(.5),u(2)),ink('#0a0b0b')),0,2,6.93);fp(g,51.5,12.1,.1);k.part('phvol',g,{turn:1})}
 {const g=new T.Group;g.add(rb(14.9,6.4,.1,.6,HOLE));g.add(P.fr(14.5,6,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.6,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.55,.1);for(const x of [-3.4,3.4])for(const y of [-2.5,2.5])put(g,bx(2.2,.5,.9,NI),x,y,.1);fp(g,76.4,9.6,.1);k.part('usbh',g)}
 {const g=new T.Group;g.add(rb(25.5,4,.12,.2,HOLE));put(g,bx(15.5,2.4,.1,k.mat('#1c1d1e',{roughness:.6})),0,.7,.15);for(const x of [-10.8,10.8])put(g,bx(1.8,2.4,.1,k.mat('#1c1d1e',{roughness:.6})),x,.7,.15);fp(g,110,8.4,.1);k.part('sd',g)}

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(2.4-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z);
 sheet(rf,358,70,.12,g=>{g.translate(MX-6,71);const A=p=>p*.2203-MX,y=p=>-(418-p)*.2203,t=(s,x,q,h=1.95,o)=>tx(g,s,A(x),y(q),h,o),D={c:'#1b1c1e'};g.fillStyle=g.strokeStyle='#c4c6c6';
  const box=(a,b,q,f)=>{g.lineWidth=.3;const h=3.1;f?g.fillRect(A(a),y(q)-h/2,A(b)-A(a),h):g.strokeRect(A(a),y(q)-h/2,A(b)-A(a),h)},line=(...p)=>{g.lineWidth=.3;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(A(a),y(b)):g.moveTo(A(a),y(b)));g.stroke()};
  t('RS-232',152,155);box(253,402,137,1);t('CTL/EXP',327,137,2,D);t('2',286,155);t('1',368,155);
  box(432,749,107);t('AUDIO OUT',590,107,2.1);box(762,1606,107,1);t('AUDIO IN',1229,107,2.1,D);t('1/R',573,135);t('1/L',691,135);t('2/L',502,162);t('2/R',502,226);t('7/L',836,162);t('8/R',836,226);[6,5,4,3,2,1].forEach((n,i)=>t(String(n),960+127.2*i,138,2));
  line([426,98],[426,264],[431,270],[757,270]);line([757,98],[757,264]);line([735,410],[735,275],[740,270],[1606,270]);line([965,410],[965,275]);line([1178,275],[1178,410]);
  t('PHANTOM [+48V/14mA]',1397,261,1.85,{w:30});t('\u201cSee Owner\u2019s Manual\u201d',1543,261,1.75,{w:28});
  t('DC IN',260,270);t('USE ROLAND PSB-14U',343,270,1.75,{w:25});t('ADAPTOR ONLY',326,283,1.75,{w:18});t('POWER',374,313);t('TALLY/GPIO',575,313);t('24V',186,388,1.9);g.lineWidth=.25;line([197,386],[212,386]);
  for(const [x,m] of [[183,0],[220,1]]){const X=A(x),Q=y(402);g.beginPath();g.moveTo(X-1.4,Q);g.lineTo(X,Q-1.4);g.lineTo(X+1.4,Q);g.lineTo(X,Q+1.4);g.closePath();g.moveTo(X-.7,Q);g.lineTo(X+.7,Q);if(m){g.moveTo(X,Q-.7);g.lineTo(X,Q+.7)}g.stroke()}line([190,402],[196,402]);line([202,402],[213,402]);g.beginPath();g.arc(A(202),y(402),1.1,-.9,.9,true);g.stroke();g.beginPath();g.arc(A(202),y(402),.45,0,7);g.fill();
  line([191,290],[191,301]);line([181,301],[201,301]);for(const a of [183,191,199])line([a,301],[a-4,307]);
  t('USB STREAM',785,404);t('DIRECT STREAM',889,404);box(972,1168,404);t('VIDEO OUT',1069,404,2.1);box(1184,1606,404,1);t('VIDEO IN',1381,404,2.1,D);t('SCALER',1381,388);line([1184,388],[1350,388]);line([1412,388],[1606,388]);
  const num=(n,x,o)=>{g.lineWidth=.28;g.beginPath();g.roundRect(A(x)-1.65,y(369)-1.65,3.3,3.3,.4);o?g.stroke():g.fill();tx(g,String(n),A(x),y(369),1.85,o?{}:D)};[3,2,1].forEach((n,i)=>num(n,1025+67.6*i,1));[6,5,4,3,2,1].forEach((n,i)=>num(n,1238+68*i))},35.5);
 for(let i=0;i<9;i++){const x=27.9+15*i+(i>5?2:0),g=new T.Group,h=P.hdmi();h.rotation.z=-Math.PI/2;put(g,h,0,0,-.25);rp(g,x,16.6,.1);k.part(i<6?'hin':'hout',g);rp(P.cross(2.7),x-.4,29.3);if(i!=5&&i!=8)put(rf,rb(2.6,15,.12,1.25,HOLE),MX-(x+7.7),22,.1)}
 for(let i=0;i<6;i++){const x=28.8+28*i;const g=new T.Group;g.add(rg(12,9.9,2.4,BODY2));put(g,rg(11,10,.6,k.mat('#26282a',{roughness:.4})),0,0,2.4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.9,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}
  const L=k.mat('#b4b7b9',{metalness:.75,roughness:.38});put(g,pl([[-3,9],[3,9],[3.2,11],[5.1,12.4],[5.1,15.2],[4,16.6],[-4,16.6],[-5.1,15.2],[-5.1,12.4],[-3.2,11]],2.2,L,.35),0,0,.8);put(g,P.text('PUSH',2.1,{color:'#6b7074'}),0,14.1,3.05);rp(g,x,51.2);k.part('axlr',g);rp(P.cross(3),x-10,39.7);rp(P.cross(3),x+10,62.7)}
 for(const [x,id] of [[194.9,'ain7'],[267.9,'arca']]){rp(rb(1.6,14,.3,.3,NI),x,49.7);for(const [h,c] of [[56.7,'#d9d9d2'],[42.7,'#b5231d']]){const g=new T.Group;g.add(cy(5.5,.5,GLOSS));put(g,rg(4.2,3.45,6.3,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,5.4,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,4.8,NI),0,0,.6);rp(g,x,h);k.part(id,g)}}
 for(const x of [243.9,217.9]){const g=P.xlr('m3');rp(g,x,48.6);k.part('oxlr',g)}
 for(const [x,h] of [[208,38.7],[234,38.7],[227.8,58.6],[253.8,58.6],[187.9,49.7],[260.9,49.7],[17.8,67.8],[130.8,67.8],[226.9,67.8],[350,67.8],[17.8,26.6],[159.8,26.6],[269.9,26.6],[360,37],[9.7,42],[196.9,18.2]])rp(P.cross(3),x,h);
 {const g=P.rj45(false),n=g.children.length;const c=k.mat('#7e847f',{roughness:.45});g.children[n-1].traverse(o=>o.isMesh&&(o.material=c));g.children[n-2].traverse(o=>o.isMesh&&(o.material=c));g.scale.set(.92,1.25,1);const w=new T.Group;w.add(g);rp(w,173.3,15);k.part('lan',w)}
 {const g=new T.Group;g.add(rb(14.3,7.6,.12,.4,HOLE));put(g,P.usbc(),0,-.3,.05);rp(g,197,9);k.part('usbc',g)}
 {const g=new T.Group;g.add(rb(9.4,14.6,.6,.5,GLOSS,.2));put(g,rb(7.8,13,3,.6,RUB,.4),0,0,.4);rp(g,287.6,12.4);k.part('power',g)}
 {const g=new T.Group;g.add(cy(10.2,1.4,GLOSS));put(g,rg(9.9,7.7,2.4,BODY2),0,0,1.2);const st=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2,r=6.5+.8*Math.cos(a*6);st.push([Math.cos(a)*r,Math.sin(a)*r])}put(g,pl(st,2.4,dk('#1b1c1e',.45,.25),.2),0,0,1.3);put(g,rg(4,3,.8,GLOSS),0,0,3.9);put(g,cy(3,.1,HOLE),0,0,4);put(g,rg(1.7,1,.9,k.mat('#3a3c3e',{metalness:.6,roughness:.4})),0,0,4);
  put(g,pl([[-4.6,8.5],[4.6,8.5],[4.4,14],[3,16.4],[-3,16.4],[-4.4,14]],1.6,BODY2,.3),0,0,.1);put(g,P.cross(2.8),0,12.6,1.7);rp(g,312.9,14.1);k.part('dc',g)}
 for(const x of [306.9,288.9]){const g=new T.Group;g.add(rg(7.4,4.6,.6,CHR));put(g,cy(6.8,2.2,CHR,{seg:6}),0,0,.6);put(g,rg(5.6,4.4,.2,NI),0,0,2.8);for(let i=0;i<7;i++)put(g,rg(4.9,3.4,.6,i%2?NI:CHR),0,0,2.8+i*.8);put(g,cy(3.35,.2,HOLE),0,0,2.9);rp(g,x,48.7);k.part('ctl',g)}
 {const g=new T.Group;g.add(rg(4.2,2.4,.3,CHR));put(g,cy(3.2,1.4,CHR,{top:2.6}),0,0,.3);put(g,bx(3.4,.8,.1,HOLE),0,0,1.7);put(g,bx(.8,3.4,.1,HOLE),0,0,1.7);rp(g,327.9,32.1);k.part('gnd',g)}
 {const g=new T.Group;g.add(rb(8.8,23.4,5.2,.6,BODY2,.3));put(g,rg(3.8,3.1,.3,GLOSS),0,.6,5.2);put(g,P.cross(3),0,.6,5.2);put(g,rb(4.6,2.4,3.6,1,BODY2,.2),5.6,.6,.4);rp(g,344,11.8);k.part('hook',g)}
 const ds=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 const dsub=(w,n1,n2,male,px)=>{const g=new T.Group,W=k.mat('#b9bbbd',{metalness:.85,roughness:.32});g.add(P.holed(P.shape(ds(w,11.6,2,2.4)),[ds(w-2.4,9.2,1.8,1.8).reverse()],5,W,.35));g.add(pl(ds(w-2.2,9.4,1.8,1.8),male?.6:3.9,k.mat('#101112',{roughness:.6})));
  for(const [n,y] of [[n1,1.4],[n2,-1.4]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.77;if(male)put(g,cy(.5,3.2,k.mat('#d8dadb',{metalness:.8,roughness:.3}),{seg:12}),x,y,.6);else put(g,cy(.75,.08,HOLE,{seg:14}),x,y,3.9)}
  for(const a of [-1,1]){put(g,cy(3.1,4.6,NI,{seg:6}),a*px,0,0);put(g,cy(1.5,.1,HOLE),a*px,0,4.6)}return g};
 {const a=dsub(20.4,5,4,1,12.55),b=dsub(42.4,13,12,0,23.6);rp(a,336.9,48.5);rp(b,243.9,13.8);k.part('rs232',a);k.part('tally',b)}
 /* slots in the sloping strip at the back */
 {const vg=k.group(root,0,u(77.9),u(13.4-MY));vg.rotation.x=-.3;const vt=k.face(vg,'top');for(let i=0;i<7;i++)for(const x of [31.2,248.4])put(vt,rb(10.3,2.1,.12,1,HOLE),x+15*i-MX,4.6,.12)}
 P.backlight(root);P.finish(root);
}
