/* Roland VR-120HD in 3D. All numbers are millimetres. Scale: 1/42 unit per mm, so 437 x 290 mm without connectors, 109 mm high with feet and knobs.
   Positions were measured in the scale drawing on page 171 of the Reference Manual; labels and finish from Roland's product photos.
   X = from the left edge (0 to 437), Y = from the rear edge towards you (0 to 290.5), H = height above the bottom plate. */
function buildVR120(k){
 const s=1/42,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.9,0);let cur={};
 P.torx=r=>P.cross((r||2.5)+.5);
 const MX=218.5,MY=145.25;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191b',.78,.1),BODY2=dk('#111113',.62,.13),ALU=k.mat('#b3b5b7',{roughness:.46,metalness:.75}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI;
 const on=[];k.screens.push(S=>{cur=S;const L=VR120.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};
 /* ---------- case ---------- */
 prof([[1.8,.3],[1.8,72],[30,66],[270,24],[273.2,21.8],[269.9,3.6],[267.7,.3]],3.2,430.6,BODY,.25);
 prof([[2.2,68],[2.2,79],[1.2,79.4],[1.2,84.3],[25.4,91.9],[287.4,45.7],[288.4,44.6],[285.4,27.4],[284.2,26.2],[274,22.8],[262,27],[30,66]],11.6,413.8,BODY,.3);
 /* the two metal side plates, each with a darker cap at the back and the front */
 const CHA=k.mat('#8d8375',{roughness:.6,metalness:.55}),CHD=k.mat('#5a534a',{roughness:.7,metalness:.45});
 for(const r of [0,1]){const x=r?425:0;
  prof([[31.2,92.4],[288,47.1],[288.2,46.8],[284.5,26],[273.6,21.7],[1,69.8],[.6,70.2],[.6,83],[.8,83.1]],x,12,CHA,.35);
  prof([[.7,83.4],[30.2,92.7],[25.6,93.4],[24,92.9],[.7,85.7]],x,12,CHD,.2);prof([[288.5,46.9],[290.7,46.5],[287.2,26.9],[284.9,26.1]],x,12,CHD,.2)}
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),q=k.face(root,r?'rear':'front',u(r?MX-3.2:3.2-MX),0,0),X=y=>r?MY-y:y-MY;
  for(const [y,h] of [[32.6,78.5],[144.4,58.9],[256.9,39.3]])put(f,cy(2.2,.14,HOLE),X(y),h,0);
  for(const [y,h] of [[53.6,74.5],[234.5,42.7]]){const g=new T.Group;g.add(rg(3.45,3.1,.1,CHD));put(g,cy(3.1,.35,k.mat('#8f9091',{metalness:.7,roughness:.4})),0,0,.02);put(g,bx(3.4,.75,.1,HOLE),0,0,.42);put(g,bx(.75,3.4,.1,HOLE),0,0,.42);put(f,g,X(y),h,0)}
  /* cooling slots; the upper row runs on behind the side plate */
  const v=new T.Group;for(let i=0;i<13;i++){const y=89.6+4.5*i;for(const h of [13,30.5])slot(v,X(y),h,2.5,15);slot(v,X(y),48,2.5,15)}
  if(r)for(let i=0;i<5;i++)slot(v,X(174.2+4.5*i),13,2.5,15);
  put(q,v);k.part('vents',v)}
 const bf=k.face(root,'bottom',0,u(.3),0);for(const x of [23.5,413.7])for(const y of [27.6,250.7]){const g=new T.Group;g.add(cy(11,4.7,RUB,{top:10.2}));put(g,cy(8.5,2.8,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.7);put(bf,g,x-MX,y-MY,0)}

 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);
 /* ---------- top panel ---------- */
 const tilt=.1745,cs=1/Math.cos(tilt),top=k.group(root,0,u(92.05-(MY-25.4)*.1763),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-MX,(MY-y)*cs,z);
 /* pixel positions in Roland's top view */
 const Xp=p=>p/3.537-.4,Yp=p=>(p-11.5)/3.578,tq=(o,x,y,z)=>tp(o,Xp(x),Yp(y),z);
 {const g=new T.Group;g.add(rb(166,98.2*cs,.6,1,GLOSS,.3));put(g,rb(163,95.4*cs,.1,.6,HOLE),0,0,.6);tp(g,309.6,89.8,0)}
 tp(rb(23.6,67*cs,.08,.3,GLOSS,.03),410.1,237.3,0);
 sheet(tf,414,260*cs,.12,g=>{g.scale(1,cs);g.translate(-11.5,-30);
  const t=(s,x,y,h=2.05,o)=>tx(g,s,Xp(x),Yp(y),h,o),L=(a,b,y,w)=>ln(g,Xp(a),Xp(b),Yp(y),w),V=(x,a,b,w=.3)=>g.fillRect(Xp(x)-w/2,Yp(a),w,Yp(b)-Yp(a)),dot=(x,y)=>{g.beginPath();g.arc(Xp(x),Yp(y),.45,0,7);g.fill()};
  const neg=(s,x0,x1,y0,y1,h=2)=>{g.fillRect(Xp(x0),Yp(y0),Xp(x1)-Xp(x0),Yp(y1)-Yp(y0));tx(g,s,(Xp(x0)+Xp(x1))/2,(Yp(y0)+Yp(y1))/2,h,{c:'#1a1b1d'})},setup=(x,y)=>neg('SETUP',x-19.5,x+19.5,y-5.5,y+5.5);
  t('DIRECT STREAMING AV MIXER',1364,143.5,2.75,{a:'right',w:61.4});t('VR-120HD',1430,140,4.9,{w:33.2});
  /* audio player, effects, outputs */
  t('AUDIO PLAYER',258,157,2.3);L(64,446,166);t('AUDIO EFFECT',608,157,2.3);L(459,764,166);V(453,168,370);
  g.lineWidth=.34;g.beginPath();g.moveTo(Xp(453),Yp(251.5));g.lineTo(Xp(760),Yp(251.5));g.quadraticCurveTo(Xp(764),Yp(251.5),Xp(764),Yp(255.5));g.lineTo(Xp(764),Yp(981));g.lineTo(Xp(67),Yp(981));g.moveTo(Xp(64),Yp(371.5));g.lineTo(Xp(682),Yp(371.5));g.quadraticCurveTo(Xp(686),Yp(371.5),Xp(686),Yp(375.5));g.lineTo(Xp(686),Yp(981));g.stroke();
  const kn=(x,y,z)=>{t('SIG/PEAK',x-13,y,1.95,{a:'left',w:12.2});if(z)t('0dB',x+30,y+21.5,1.65)},dots=(x,y)=>{dot(x-13,y);dot(x+13,y)};
  kn(101,180.5,1);dots(102,240);dot(127,209);t('LEVEL',102,252);setup(102,328);
  for(const [x,n] of [[491,'AUX 1'],[569,'AUX 2'],[647,'USB OUT']]){kn(x,262,1);dots(x,321);dot(x+25,291);t(n,x,333.5)}kn(725,262,1);dots(725,321);dot(750,291);t('STREAM/',725,335);t('RECORD',725,343.5);
  [['1',550],['2',608],['3',667],['4',725]].forEach(([a,x])=>t(a,x,183,2.2));setup(491,232.5);t('AUTO',550,232.5);t('MIXING',550,242.5);t('LOUDNESS',608,232.5);t('AGC',608,242.5);t('ADAPTIVE',667,232.5);t('NR',667,242.5);t('REVERB',725,232.5);
  [['0',364],['\u22126',384],['\u221220',403.5],['\u221230',422.5],['\u221250',442]].forEach(([a,y])=>t(a,725,y,1.8));g.lineWidth=.28;for(const [a,x] of [['L',702.5],['R',747.5]]){g.strokeRect(Xp(x)-1.3,Yp(466)-1.35,2.6,2.7);t(a,x,466,1.6)}
  /* channel strips */
  const CH=i=>103.5+77.8*i;for(let i=0;i<9;i++){const x=CH(i);if(i<8){kn(x,386);dots(x,445);t('GAIN',x,457.5)}setup(x,519);t('SOLO',x,579);t('MUTE',x,639);if(i&&i<8)V(x-38.8,381,972)}
  g.fillStyle='#e8871e';L(66,680,656.5,.45);L(692,758,656.5,.45);g.fillStyle='#dfe1e0';
  for(let i=0;i<9;i++){const x=CH(i)+1.5,m=(y,l,w)=>{L(x-28,x-28+l,y,w);L(x+28-l,x+28,y,w)};for(let j=0;j<=18;j++){const y=702.7+j*11.722;if(j==0||j==18)m(y,17,.55);else m(y,j%2?8.5:16,.32);if(j>=3&&j<7)for(const q of [1,2])m(y+q*3.907,16,.32)}t('0',x-32.5,761.7,1.7);t(i<6?String(i+1):['7/8','9/10','MAIN'][i-6],x,968,2.4)}
  t('AUDIO MIXER',416,991.5,2.35);
  /* right half */
  t('USER',937,537,2.3);L(804,1070,546.5);t('MONITOR',1255,537,2.3);L(1122,1388,546.5);for(let i=0;i<4;i++){t(String(i+1),880+56.6*i,558.5,2.2);t(String(i+1),1198+56.6*i,558.5,2.2)}
  setup(824,607.5);t('FREEZE',880,607.5);t('AUTO',937,607.5);t('SWITCHING',937,616.5);t('STREAM/',993,607.5);t('RECORD',993,616.5);t('SEQUENCER',1050,607.5);
  setup(1141,607.5);t('MULTI-',1198,607.5);t('VIEW',1198,616.5);t('INPUT-',1254,607.5);t('VIEW',1254,616.5);t('STILL-',1311,607.5);t('VIEW',1311,616.5);t('PROGRAM',1367,607.5);
  for(const [x,n] of [[804,'PinP & KEY '],[1012,'PinP & KEY '],[1220,'DSK ']])for(const j of [0,1]){const y=643+76*j,q=x<1000?1+2*j:x<1200?2+2*j:1+j;t(n+q,x+4,y,2.3,{a:'left'});g.lineWidth=.3;g.beginPath();g.moveTo(Xp(x-8),Yp(y+62));g.lineTo(Xp(x-8),Yp(y+12));g.quadraticCurveTo(Xp(x-8),Yp(y+8.5),Xp(x-4),Yp(y+8.5));g.lineTo(Xp(x+175),Yp(y+8.5));g.stroke();setup(x+20,y+55.5);t('PVW',x+83,y+55.5);t('PGM',x+147,y+55.5)}
  neg('MENU',1433,1472,231,242);t('EXIT',1452,307.5);t('VALUE',1452,407.5);t('(PUSH) ENTER',1452,417.5,1.75);g.lineWidth=.35;g.strokeRect(Xp(1409.5),Yp(428.5),Xp(1493)-Xp(1409.5),Yp(511.5)-Yp(428.5));t('OUTPUT FADE',1451,502.5,2.3);t('AUDIO',1451,550);t('LEVEL',1451,559.5);t('CAPTURE',1451,620.5);t('IMAGE',1451,630);
  /* the Bluetooth sign */
  {const x=Xp(1431),y=Yp(706.5);g.lineWidth=.38;g.beginPath();g.moveTo(x-1.25,y-1.2);g.lineTo(x+1.2,y+1.2);g.lineTo(x,y+2.35);g.lineTo(x,y-2.35);g.lineTo(x+1.2,y-1.2);g.lineTo(x-1.25,y+1.2);g.stroke()}
  t('PANEL',1450,758,2.35);t('OPERATION',1450,769,2.35);L(1411,1489,778);neg('CUT',1419,1479,853.5,866,2.3);neg('AUTO',1418.5,1478.5,962,974,2.3);
  t('MODE',937,807.5,2.3);L(804,1070,816.5);t('TRANSITION',1254,807.5,2.3);L(1122,1388,816.5);setup(824,864);t('INPUT',880,864);t('SELECT',880,873);t('AUX',937,864);t('SCENE',993,864);t('MEMORY',993,873);t('MACRO',1050,864);setup(1141,864);t('MIX',1198,864);t('WIPE',1254,864);t('SPLIT 1',1310,864);t('SPLIT 2',1367,864);
  g.lineWidth=.3;g.beginPath();g.moveTo(Xp(807),Yp(840));g.lineTo(Xp(789),Yp(840));g.quadraticCurveTo(Xp(785.5),Yp(840),Xp(785.5),Yp(844));g.lineTo(Xp(785.5),Yp(920));g.quadraticCurveTo(Xp(785.5),Yp(924),Xp(789),Yp(924));g.lineTo(Xp(793),Yp(924));g.stroke();
  for(let i=0;i<8;i++)t(String(i+1),829+76.2*i,968,2.4);L(795,1395,981);t('VIDEO SWITCHER',1095,991.5,2.35)
 },(MY-160)*cs);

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
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==VR120.C.off||v==VR120.C.dark;c.material.color.copy(q).multiplyScalar(o?.6:.4);c.material.emissive.copy(q).multiplyScalar(o?.1:.5)})};
 for(let i=0;i<8;i++)big('sw','s'+(i+1),234+21.6*i,255.3,17.6,17.4,19.7,19.5);
 big('fade','fade',410.1,126.2,15.2,15.2,17.2,17.2);big('cut','cut',410.1,224.7,15.2,15.2,17.2,17.2);big('auto','auto',410.1,255.3,15.2,15.2,17.2,17.2);
 for(let i=0;i<9;i++){const x=28.45+22.01*i,m=i==8;sm(m?'mset':'chset',m?'setm':'set'+(i+1),x,135.1);sm(m?'msolo':'solo',m?'solom':'solo'+(i+1),x,151.8);sm(m?'mmute':'mute',m?'mutem':'mute'+(i+1),x,168.6)}
 [['apset','apset',28.45,81.9],['aeset','aeset',138.5,55.3],...[1,2,3,4].map(i=>['ae'+i,'ae'+i,138.5+16.5*i,55.3]),['menub','menu',410.1,56.3],['exit','exit',410.1,76],
  ['uset','uset',232.6,159.7],...[1,2,3,4].map(i=>['user','u'+i,232.6+16*i,159.7]),['mnset','mnset',322.6,159.7],...[1,2,3,4].map(i=>['monb','mon'+i,322.6+16*i,159.7]),['alev','alev',410.1,159.7],['cap','cap',410.1,179.4],
  ...[[1,232.6,185.3],[2,291.6,185.3],[3,232.6,206.5],[4,291.6,206.5]].flatMap(([n,x,y])=>[['pinset',`p${n}set`,x,y],['pinpvw',`p${n}pvw`,x+18,y],['pinpgm',`p${n}pgm`,x+36,y]]),
  ...[[1,185.3],[2,206.5]].flatMap(([n,y])=>[['dskset',`d${n}set`,350.6,y],['dskpvw',`d${n}pvw`,368.6,y],['dskpgm',`d${n}pgm`,386.6,y]]),
  ['modeset','mdset',232.6,231.6],['modein','m_in',248.6,231.6],['modeaux','m_aux',264.6,231.6],['modemem','m_mem',280.6,231.6],['modemac','m_mac',296.6,231.6],['tset','tset',322.6,231.6],['tmix','t_mix',338.6,231.6],['twipe','t_wipe',354.6,231.6],['tsplit','t_sp1',370.6,231.6],['tsplit','t_sp2',386.6,231.6]].forEach(a=>sm(...a));
 /* pads: a dark window with a ring of light and a lit number */
 for(let i=0;i<8;i++){const g=new T.Group,x=50.5+22*(i%4),y=i<4?57.3:81.9,W=17.4,H=14.4;tp(rb(19.6,16.6*cs,.35,2,GLOSS,.12),x,y);tp(rb(18.2,15.2,.1,1.6,HOLE),x,y,.35);
  const c=document.createElement('canvas');c.width=348;c.height=288;const q=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;let was='';const dr=v=>{q.fillStyle='#141516';q.fillRect(0,0,348,288);q.strokeStyle=q.fillStyle=v;q.lineWidth=16;q.lineJoin='round';q.beginPath();q.roundRect(14,14,320,260,18);q.stroke();q.font='600 66px Barlow,Arial,sans-serif';q.textAlign='left';q.textBaseline='middle';q.fillText(i+1,52,76);t.needsUpdate=true};dr('#888');
  g.add(rb(W,H,2.4,1.5,k.mat('#17181a',{roughness:.3,metalness:0}),.5));const fg=new T.ShapeGeometry(P.shape(P.rr(W-.9,H-.9,1.2)),4),p=fg.attributes.position,uv=fg.attributes.uv;for(let j=0;j<p.count;j++)uv.setXY(j,p.getX(j)/u(W-.9)+.5,p.getY(j)/u(H-.9)+.5);put(g,flat(fg,new T.MeshBasicMaterial({map:t,toneMapped:false})),0,0,2.44);
  tp(g,x,y,.45);k.part('pads',g,{press:1});on.push((L,S)=>{const v=lit(L['pad'+(i+1)],S);if(v!=was)dr(was=v)});document.fonts?.load?.('600 44px Barlow').then(()=>was&&dr(was))}
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.5,h+.5,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.1);tp(g,x,y,.1);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 led('apsig','sigp',22,47.4);for(let i=0;i<4;i++)led('osig','sigo'+(i+1),132+22*i,70.1);for(let i=0;i<8;i++)led('sig','sig'+(i+1),22+22*i,104.5);led('bt','bt',410.1,194.2,2.3,4);
 for(const x of [198.1,211.1]){const g=new T.Group;g.add(rb(4.4,30*cs,.08,.3,k.mat('#2a2c2e',{roughness:.5})));put(g,rb(3.6,29.2*cs,.1,.2,HOLE),0,0,.04);[364,384,403.5,422.5,442].forEach((y,i)=>{const o=flat(new T.BoxGeometry(u(2.1),u(4),u(.1)),ink('#444'));put(g,o,0,(109.5-Yp(y))*cs,.16);on.push((L,S)=>o.material.color.copy(col(L['lv'+i])))});tp(g,x,109.5,.06);k.part('meter',g)}
 const knob=(id,x,y,h,mark,R=6.9)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);tp(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(4.6)),w);put(g,t,0,2.4,h+.03);const pts=[[6.24,1.4],[5.79,h*.5],[5.34,h-1.2],[5.04,h-.33],[4.5,h+.02]];for(let i=0;i<4;i++){const [a,z]=pts[i],[c,e]=pts[i+1],o=flat(new T.PlaneGeometry(u(.8),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(g,o,0,(a+c)/2+.03,(z+e)/2)}}
  tp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 knob('aplev',28.8,57.6,15.5,1,6.6);['aux1k','aux2k','usbk','strk'].forEach((id,i)=>knob(id,138.8+22*i,80.3,15.5,1,6.6));for(let i=0;i<8;i++)knob('gain',28.7+22.01*i,114.9,15.5,1,6.6);knob('value',410.2,100,15.5,0,8.7);
 /* display */
 {const mon=new T.Group;put(mon,k.screen(u(155.8),u(87.4),1200,(g,w,h,S)=>VR120.draw(g,w,h,S)),0,0,.72);tp(mon,309.6,88.4,0);k.part('lcd',mon)}

 /* ---------- faders ---------- */
 const cap=(red)=>{const g=new T.Group,W=11.4,D=22,m=red?dk('#38040b',.5,.1):dk('#080809',.6,.1);
  /* seen from the side: high at both ends, a dip with a white line in the middle */
  const pts=[[-11,1.6],[-11,7.2],[-9.6,10.2],[-7.6,10.8],[-4,9.4],[-1.2,8.5],[1.2,8.5],[4,9.4],[7.6,10.8],[9.6,10.2],[11,7.2],[11,1.6]],sh=new T.Shape(pts.map(([a,b])=>new T.Vector2(u(a),u(b)))),b=k.ext(sh,u(W),m,u(.7));b.rotation.set(Math.PI/2,Math.PI/2,0);const w=new T.Group;w.add(b);b.position.x=u(-W/2);g.add(w);
  put(g,flat(new T.BoxGeometry(u(W+.15),u(1),u(.25)),ink('#f4f4f4')),0,0,8.55);for(const q of [-1,1])put(g,flat(new T.BoxGeometry(u(.15),u(1),u(5)),ink('#f4f4f4')),q*(W/2+.03),0,6);put(g,rb(4,3,4,.4,HOLE),0,0,-1.5);return g};
 for(let i=0;i<9;i++){const x=28.5+22.01*i;tp(rb(3.6,72*cs,.14,.2,HOLE),x,222.8,0);const g=cap(i==8);tp(g,x,210,.2);on.push((L,S)=>{const f=S.fd?S.fd[i]:0;g.position.y=u((MY-(252.2-f*59))*cs)});k.part(i<8?'chf':'mainf',g,{at:[0,0,u(10)]})}

 /* ---------- front ---------- */
 {const lf=k.group(root,0,u(36),u(287-MY));lf.rotation.x=.171;const lq=k.face(lf,'left');sheet(lq,412,16,.12,g=>{g.translate(MX-12.5,8);const X=p=>p/3.844-MX,Y=p=>-((385-p)/3.844-36),t=(s,x,y,h=2.4)=>tx(g,s,X(x),Y(y),h);
  t('PHONES',168,266);ln(g,X(195),X(261),Y(266),.32);g.beginPath();g.moveTo(X(265),Y(270));g.lineTo(X(288),Y(270));g.lineTo(X(288),Y(262));g.fill();t('USB HOST',372,266);
  {const x=X(134),y=Y(263);g.lineWidth=.4;g.beginPath();g.arc(x,y,1.5,Math.PI,0);g.lineTo(x+1.5,y+1.2);g.moveTo(x-1.5,y);g.lineTo(x-1.5,y+1.2);g.stroke();g.fillRect(x-1.95,y+.3,.9,1.8);g.fillRect(x+1.05,y+.3,.9,1.8)}
  g.beginPath();g.moveTo(X(474),Y(258.5));g.lineTo(X(482),Y(258.5));g.lineTo(X(485),Y(261.5));g.lineTo(X(485),Y(272));g.lineTo(X(474),Y(272));g.fill();g.fillStyle='#1b1b1d';g.fillRect(X(476),Y(263.5),X(483)-X(476),Y(270)-Y(263.5))})}
 const fg=k.group(root,0,u(12),u(271.6-MY));fg.rotation.x=.176;const ff=k.face(fg,'left'),fp=(o,x,h,z=0)=>put(ff,o,x-MX,h-12,z);
 {const g=new T.Group;g.add(rg(5.6,4.6,.5,GLOSS));g.add(rg(4.6,3.35,.9,CHR));put(g,cy(3.35,.1,HOLE),0,0,.1);fp(g,35.1,11.8,.1);k.part('phones',g)}
 {const g=new T.Group;g.add(rg(4.1,2.75,.5,GLOSS));g.add(rg(2.75,1.8,.8,CHR));put(g,cy(1.8,.1,HOLE),0,0,.1);fp(g,53.1,11.8,.1);k.part('phones',g)}
 {const g=new T.Group;g.add(cy(4.1,.4,GLOSS));put(g,cy(3.5,6.5,RUB,{top:3.2}),0,0,.4);put(g,flat(new T.PlaneGeometry(u(.5),u(2)),ink('#0a0b0b')),0,2,6.93);fp(g,73.1,11.8,.1);k.part('phvol',g,{turn:1})}
 {const g=new T.Group;g.add(rb(14.9,6.8,.1,.6,HOLE));g.add(P.fr(14.5,6.4,1,.4,.5,CHR));put(g,rb(11.1,2,.8,.2,k.mat('#0d4f96',{roughness:.5,metalness:0})),0,1,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.05,.1);for(const x of [-3.4,3.4])put(g,bx(2.2,.5,.9,NI),x,-2.6,.1);fp(g,97.8,9,.1);k.part('usbh',g)}
 {const g=new T.Group;g.add(rb(25.5,4,.12,.2,HOLE));put(g,bx(15.5,2.4,.1,k.mat('#1c1d1e',{roughness:.6})),0,.7,.15);for(const x of [-10.8,10.8])put(g,bx(1.8,2.4,.1,k.mat('#1c1d1e',{roughness:.6})),x,.7,.15);fp(g,131.4,8,.1);k.part('sd',g)}

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(1.6-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z);
 const bnc=len=>{const g=new T.Group,V=k.mat('#77736a',{roughness:.6});g.add(cy(6,1.6,CHR,{seg:6}));put(g,cy(5.8,.8,NI),0,0,1.4);put(g,rg(5.1,4.3,len-2,CHR),0,0,2);put(g,rg(5.45,4.3,1.2,NI),0,0,len-1.2);for(let i=0;i<3;i++)put(g,rg(5.3,5,.4,NI),0,0,2.6+i*.8);put(g,cy(4.3,.3,k.mat('#8b867c',{roughness:.6})),0,0,3.2);put(g,rg(4.2,3.2,len-4.5,V),0,0,3.3);put(g,rg(1.1,.5,3,P.GOLD),0,0,3.4);for(const a of [-1,1]){const p=k.mesh(new T.CylinderGeometry(u(.95),u(.95),u(1.5),16),CHR);p.rotation.z=Math.PI/2;put(g,p,a*5.7,0,len-4)}return g};
 sheet(rf,428,79,.12,g=>{g.translate(MX-4.5,79.5);const A=p=>p/3.844-MX,y=p=>-(394-p)/3.855,t=(s,x,q,h=2.05,o)=>tx(g,s,A(x),y(q),h,o),D={c:'#1b1c1e'};g.fillStyle=g.strokeStyle='#c9cbcb';
  const box=(a,b,q,f)=>{g.lineWidth=.3;const h=3.2;f?g.fillRect(A(a),y(q)-h/2,A(b)-A(a),h):g.strokeRect(A(a),y(q)-h/2,A(b)-A(a),h)},line=(...p)=>{g.lineWidth=.3;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(A(a),y(b)):g.moveTo(A(a),y(b)));g.stroke()};
  t('TALLY/GPIO',246,110,2.2);t('RS-232',141,198);box(220,354,198.5,1);t('CTL/EXP',287,198.5,2.05,D);t('2',223,215);t('1',351,215);
  box(377,840,110);t('AUDIO OUT',619,110,2.2);box(852,1624,110,1);t('AUDIO IN',1238,110,2.2,D);t('3/L',423,138);t('3/R',424,241);t('2/R',494,138);t('2/L',594,138);t('1/R',694,138);t('1/L',794,138);t('9/L',862,138);t('10/R',864,241);t('7/L',964,138);t('8/R',964,241);[6,5,4,3,2,1].forEach((n,i)=>t(String(n),1072+107.8*i,138,2.05));
  t('PHANTOM [+48V/14mA]',1051,251,1.85,{w:30});line([994,258],[1140,258]);line([1177,258],[1196,258]);line([1262,258],[1623,258]);t('HOT',1131,258,1.4,{c:'#c9cbcb'});
  g.lineWidth=.3;g.beginPath();g.arc(A(1158),y(258),4.1,0,7);g.stroke();for(const [a,b] of [[1150,254],[1166,254],[1158,266]]){g.beginPath();g.arc(A(a),y(b),.55,0,7);g.stroke()}t('COLD',1158,281,1.5);t('GND',1181,275,1.5);g.strokeRect(A(1200),y(254),A(1222)-A(1200),y(263)-y(254));line([1222,258],[1238,258]);t('HOT',1252,258,1.4);t('GND',1213,272,1.5);t('COLD',1236,272,1.5);
  t('USE ROLAND PSB-14U',107,287,1.75,{w:25.4,a:'left'});t('ADAPTOR ONLY',107,296.5,1.75,{w:18.6,a:'left'});t('DC IN',18,360,1.9,{a:'left'});t('24V',18,369.5,1.9,{a:'left'});line([38,368],[49,368]);
  for(const [x,m] of [[25,0],[57,1]]){const X=A(x),Q=y(381);g.beginPath();g.moveTo(X-1.4,Q);g.lineTo(X,Q-1.4);g.lineTo(X+1.4,Q);g.lineTo(X,Q+1.4);g.closePath();g.moveTo(X-.7,Q);g.lineTo(X+.7,Q);if(m){g.moveTo(X,Q-.7);g.lineTo(X,Q+.7)}g.stroke()}line([31,381],[37,381]);line([43,381],[51,381]);g.beginPath();g.arc(A(42),y(381),1.1,-.9,.9,true);g.stroke();g.beginPath();g.arc(A(42),y(381),.45,0,7);g.fill();
  line([41,272],[41,281]);line([32,281],[50,281]);for(const a of [34,41,48])line([a,281],[a-4,287]);
  t('POWER',160,381);t('USB STREAM',249,381,2.05,{w:16.8});t('DIRECT STREAM',338,381,2.05,{w:21.2});t('THRU',426,313.5);t('IN',487,313.5);t('REFERENCE',457,380.5);
  box(524,704,380.5);t('SDI OUT',610,380.5,2.1);box(716,884,380.5);t('HDMI OUT',796,380.5,2.1);box(894,1247,380.5,1);t('SDI IN',1070,380.5,2.1,D);box(1259,1600,380.5,1);t('HDMI IN',1428,380.5,2.1,D);t('SCALER',1428,368);line([1259,368],[1404,368]);line([1452,368],[1600,368]);
  const num=(n,x,q,o)=>{g.lineWidth=.28;g.beginPath();g.roundRect(A(x)-1.65,y(q)-1.65,3.3,3.3,.4);o?g.stroke():g.fill();tx(g,String(n),A(x),y(q),1.95,o?{}:D)};
  [3,2,1].forEach((n,i)=>{num(n,548+61.5*i,313,1);num(n,760+57.7*i,351.5,1)});[6,5,4,3,2,1].forEach((n,i)=>{num(n,916+61.5*i,313);num(n,1305+57.7*i,351.5)})},40);
 for(let i=0;i<9;i++){const x=i<6?28.5+15*i:215.6+15*(i-6),g=new T.Group,h=P.hdmi();h.rotation.z=-Math.PI/2;put(g,h,0,0,-.25);rp(g,x,17.2,.1);k.part(i<6?'hin':'hout',g);rp(P.cross(2.9),x-.4,29.9)}
 for(let i=0;i<11;i++){const x=i<6?118.5+16.02*i:262.6+16*(i-6),b=bnc(11);rp(b,x,12.9);k.part(i<6?'sin':i<9?'sout':i<10?'refin':'refthru',b);if(!(i%2)&&i<10)rp(P.cross(2.1),x+8,16.9)}
 for(let i=0;i<6;i++){const x=26.5+28*i;const g=new T.Group;g.add(rg(12,9.9,2.4,BODY2));put(g,rg(11,10,.6,k.mat('#26282a',{roughness:.4})),0,0,2.4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.9,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}
  const L=k.mat('#b4b7b9',{metalness:.75,roughness:.38});put(g,pl([[-3,9],[3,9],[3.2,11],[5.1,12.4],[5.1,15.2],[4,16.6],[-4,16.6],[-5.1,15.2],[-5.1,12.4],[-3.2,11]],2.2,L,.35),0,0,.8);put(g,P.text('PUSH',2.1,{color:'#6b7074'}),0,14.1,3.05);rp(g,x,54.2);k.part('axlr',g);rp(P.cross(3),x-10,43.7);rp(P.cross(3),x+10,66.7)}
 for(const [x,id] of [[192.6,'ain7'],[206.6,'ain7'],[333.6,'arca']]){rp(rb(1.6,14,.3,.3,NI),x,53.7);for(const [h,c] of [[60.7,'#d9d9d2'],[46.7,'#b5231d']]){const g=new T.Group;g.add(cy(5.5,.5,GLOSS));put(g,rg(4.2,3.45,6.3,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,5.4,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,4.8,NI),0,0,.6);rp(g,x,h);k.part(id,g)}}
 for(let i=0;i<4;i++){const x=230.6+26*i,g=P.xlr('m3');rp(g,x,52.7);k.part('oxlr',g);rp(P.cross(3),x-9.9,42.8);rp(P.cross(3),x+9.9,62.6)}
 for(const [x,h] of [[185.5,53.7],[199.6,53.7],[326.6,53.7],[17.2,27.6],[156.5,27.6],[296.6,27.6],[426.7,35.6],[7.6,58.6],[429.6,58.6],[9.5,75.5],[148.5,75.5],[288.6,75.5],[427.6,75.5],[372.6,18.8]])rp(P.cross(3),x,h);
 {const g=P.rj45(false),n=g.children.length;const c=k.mat('#7e847f',{roughness:.45});g.children[n-1].traverse(o=>o.isMesh&&(o.material=c));g.children[n-2].traverse(o=>o.isMesh&&(o.material=c));g.scale.set(.92,1.25,1);const w=new T.Group;w.add(g);rp(w,349.6,15.4);k.part('lan',w)}
 {const g=new T.Group;g.add(rb(14,7.5,.12,.4,HOLE));put(g,P.usbc(),0,0,.05);rp(g,372.6,9.7);k.part('usbc',g)}
 {const g=new T.Group;g.add(rb(9.4,14.6,.6,.5,GLOSS,.2));put(g,rb(7.8,13,3,.6,RUB,.4),0,0,.4);rp(g,396.1,13.7);k.part('power',g)}
 {const g=new T.Group;g.add(cy(10.2,1.4,GLOSS));put(g,rg(9.9,7.7,2.4,BODY2),0,0,1.2);const st=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2,r=6.5+.8*Math.cos(a*6);st.push([Math.cos(a)*r,Math.sin(a)*r])}put(g,pl(st,2.4,dk('#1b1c1e',.45,.25),.2),0,0,1.3);put(g,rg(4,3,.8,GLOSS),0,0,3.9);put(g,cy(3,.1,HOLE),0,0,4);put(g,rg(1.7,1,.9,k.mat('#3a3c3e',{metalness:.6,roughness:.4})),0,0,4);
  put(g,pl([[-4.6,8.5],[4.6,8.5],[4.4,14],[3,16.4],[-3,16.4],[-4.4,14]],1.6,BODY2,.3),0,0,.1);put(g,P.cross(2.8),0,12.6,1.7);rp(g,416.1,14.6);k.part('dc',g)}
 for(const x of [353.6,371.6]){const g=new T.Group;g.add(rg(7.4,4.6,.6,CHR));put(g,cy(6.8,2.2,CHR,{seg:6}),0,0,.6);put(g,rg(5.6,4.4,.2,NI),0,0,2.8);for(let i=0;i<7;i++)put(g,rg(4.9,3.4,.6,i%2?NI:CHR),0,0,2.8+i*.8);put(g,cy(3.35,.2,HOLE),0,0,2.9);rp(g,x,40.7);k.part('ctl',g)}
 {const g=new T.Group;g.add(rg(4.2,2.4,.3,CHR));put(g,cy(3.2,1.4,CHR,{top:2.6}),0,0,.3);put(g,bx(3.4,.8,.1,HOLE),0,0,1.7);put(g,bx(.8,3.4,.1,HOLE),0,0,1.7);rp(g,426.7,35.6,.1);k.part('gnd',g)}
 {const g=new T.Group;g.add(rb(9.6,24,5.2,.6,BODY2,.3));put(g,rg(3.8,3.1,.3,GLOSS),0,0,5.2);put(g,P.cross(3),0,0,5.2);put(g,rb(4.6,3,3.6,1,BODY2,.2),6.2,0,.4);rp(g,414.6,62.7);k.part('hook',g)}
 const ds=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 const dsub=(w,n1,n2,male,px)=>{const g=new T.Group,W=k.mat('#b9bbbd',{metalness:.85,roughness:.32});g.add(P.holed(P.shape(ds(w,11.6,2,2.4)),[ds(w-2.4,9.2,1.8,1.8).reverse()],5,W,.35));g.add(pl(ds(w-2.2,9.4,1.8,1.8),male?.6:3.9,k.mat('#101112',{roughness:.6})));
  for(const [n,y] of [[n1,1.4],[n2,-1.4]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.77;if(male)put(g,cy(.5,3.2,k.mat('#d8dadb',{metalness:.8,roughness:.3}),{seg:12}),x,y,.6);else put(g,cy(.75,.08,HOLE,{seg:14}),x,y,3.9)}
  for(const a of [-1,1]){put(g,cy(3.1,4.6,NI,{seg:6}),a*px,0,0);put(g,cy(1.5,.1,HOLE),a*px,0,4.6)}return g};
 {const a=dsub(20.4,5,4,1,12.55),b=dsub(42.4,13,12,0,23.6);rp(a,400.6,40.4);rp(b,373.6,64.5);k.part('rs232',a);k.part('tally',b)}
 P.backlight(root);P.finish(root);
}
