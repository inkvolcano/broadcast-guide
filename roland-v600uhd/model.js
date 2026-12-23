/* Roland V-600UHD in 3D. All numbers are millimetres. Scale: 1/42 unit per mm, so 437 x 283.6 mm, 115 mm high with feet and fader.
   Positions were measured in the scale drawing on page 68 of the Reference Manual; labels and finish from Roland's product photos.
   X = from the left edge (0 to 437), Y = from the rear edge towards you (0 to 283.6), H = height above the bottom plate. */
function buildV600(k){
 const s=1/42,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.9,0);let cur={};
 P.torx=r=>P.cross((r||2.5)+.5);
 const MX=218.5,MY=141.8;
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#19191b',.78,.1),BODY2=dk('#111113',.62,.13),ALU=k.mat('#b3b5b7',{roughness:.46,metalness:.75}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.5,.22),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI;
 const on=[];k.screens.push(S=>{cur=S;const L=V600.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};

 /* ---------- case ---------- */
 prof([[.6,.4],[.6,69.6],[2.1,70],[29.3,82.2],[281,55.7],[281.9,54.3],[279.9,33.2],[244.5,.3],[243.8,0],[1,0]],1.6,433.8,BODY,.15);
 prof([[28.9,83.4],[0,70.6],[.4,69.6],[29.2,82.3],[282.4,55.8],[280.1,32.9],[281.1,32.8],[283.6,56.2],[283.2,56.7]],0,437,BODY,.12);
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0);
 const pan=(r,big)=>{const g=new T.Group;g.add(cy(r,big?2:.45,dk('#101112',.35,.3),{top:r*(big?.72:.94)}));const z=big?2:.45;put(g,bx(r*1.15,r*.27,.1,HOLE),0,0,z);put(g,bx(r*.27,r*1.15,.1,HOLE),0,0,z);g.rotation.z=.35;return g};
 for(const r of [0,1]){const q=k.face(root,r?'rear':'front',u(r?MX-1.5:1.5-MX),0,0),X=y=>r?MY-y:y-MY;
  for(const [y,h] of [[53.7,72.8],[150.8,62.6],[247.8,52.4]])put(q,pan(3.2),X(y),h,0);
  for(const [y,h] of [r?[52.3,61.9]:[28.3,71.5],[149.6,51.6],r?[271.7,45.8]:[247.3,41.8]])put(q,pan(4,1),X(y),h,0);
  put(q,pan(3.1,1),X(257.5),19.9,0);
  const v=new T.Group;
  if(r){for(let i=0;i<30;i++){slot(v,X(20.6+5.0034*i),20,2.5,15);if(i<24)slot(v,X(20.6+5.0034*i),38,2.5,15)}put(q,v,0,0,0);k.part('intake',v)}
  else{const cx=X(43.9),cyy=35.6;for(const [a,b] of [[28,30.8],[23,26.3],[18,21.3]])for(let i=0;i<4;i++){const m=i*Math.PI/2,w=Math.PI/4-(4.6/((a+b)/2)),p=[];for(let j=0;j<=24;j++){const t=m-w+2*w*j/24;p.push([Math.cos(t)*b,Math.sin(t)*b])}for(let j=24;j>=0;j--){const t=m-w+2*w*j/24;p.push([Math.cos(t)*a,Math.sin(t)*a])}put(v,pl(p,.12,HOLE),cx,cyy,0)}
   for(const a of [-25,25])for(const b of [-25,25])put(v,pan(3.2,1),cx+a,cyy+b,0);put(q,v,0,0,0);k.part('exhaust',v);
   const c=document.createElement('canvas');c.width=1000;c.height=560;const g=c.getContext('2d'),tt=new T.CanvasTexture(c);tt.encoding=T.sRGBEncoding;tt.anisotropy=8;const m=flat(new T.PlaneGeometry(u(66),u(36.96)),new T.MeshBasicMaterial({map:tt,transparent:true,depthWrite:false,toneMapped:false}));m.raycast=()=>{};
   const d=()=>{g.clearRect(0,0,1000,560);const G='#8f8c86',B='#1b1b1d',tx=(s,x,y,h,f,w)=>{g.fillStyle=f;g.font='600 '+h+'px Barlow,Arial,sans-serif';g.textAlign='center';g.fillText(s,x,y,w)};g.fillStyle=G;g.fillRect(225,10,550,140);tx('CAUTION',500,56,50,B);g.fillStyle=B;g.fillRect(232,64,536,80);tx('RISK OF ELECTRIC SHOCK',500,99,36,G,500);tx('DO NOT OPEN',500,136,36,G);
    for(const [x,s] of [[95,'z'],[905,'!']]){g.fillStyle=G;g.beginPath();g.moveTo(x-82,150);g.lineTo(x,10);g.lineTo(x+82,150);g.fill();if(s=='!')tx('!',x,138,104,B);else{g.fillStyle=B;g.beginPath();g.moveTo(x+12,42);g.lineTo(x-20,96);g.lineTo(x-2,92);g.lineTo(x-14,140);g.lineTo(x+22,80);g.lineTo(x+4,84);g.fill()}}
    tx('ATTENTION: RISQUE DE CHOC ELECTRIQUE NE PAS OUVRIR.',500,540,40,G,980);tt.needsUpdate=true};d();document.fonts?.load?.('600 44px Barlow').then(d);put(q,m,X(192.5),23.5,.1)}}
 const bf=k.face(root,'bottom',0,0,0);for(const x of [30.6,406.6])for(const y of [30.6,224.1])put(bf,k.rbox(u(30),u(30),u(6.5),u(1),RUB,u(.6)),x-MX,y-MY,0);

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=9,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.34)=>g.fillRect(x0,y-w/2,x1-x0,w);

 /* ---------- top panel ---------- */
 const tilt=Math.atan(26.7/254),cs=1/Math.cos(tilt),top=k.group(root,0,u(83.45-(MY-29.2)*.10512),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-MX,(MY-y)*cs,z);
 /* pixel positions in Roland's top view */
 const Xp=p=>p*.2775-3.8,Yp=p=>p*.2766-8.8;
 sheet(tf,425,250*cs,.09,g=>{g.scale(1,cs);g.translate(-6,-31);
  const t=(s,x,y,h=2.2,o)=>tx(g,s,Xp(x),Yp(y),h,o),L=(a,b,y,w)=>ln(g,Xp(a),Xp(b),Yp(y),w),dot=(x,y)=>{g.beginPath();g.arc(Xp(x),Yp(y),.55,0,7);g.fill()};
  const neg=(s,x0,x1,y0,y1,h)=>{g.fillRect(Xp(x0),Yp(y0),Xp(x1)-Xp(x0),Yp(y1)-Yp(y0));tx(g,s,(Xp(x0)+Xp(x1))/2,(Yp(y0)+Yp(y1))/2,h,{c:'#1a1b1d'})};
  /* frames with round corners; a frame may be open on the left or right */
  const fr=(x0,x1,y0,y1)=>{g.lineWidth=.34;g.beginPath();g.roundRect(Xp(x0),Yp(y0),Xp(x1)-Xp(x0),Yp(y1)-Yp(y0),1.8);g.stroke()};
  const bend=(p,r,close)=>{g.lineWidth=.34;g.beginPath();p=p.map(([x,y])=>[Xp(x),Yp(y)]);g.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)g.arcTo(...p[i],...p[i+1],r);g.lineTo(...p.at(-1));g.stroke()};
  t('USB MEMORY',241.5,301);
  const OR='#e8743b';t('AUDIO',552,176,2.7,{c:OR});g.strokeStyle=OR;bend([[419,189],[728,189],[728,336]],1.8);g.strokeStyle='#dfe1e0';
  t('SIG/PEAK',494.5,213,1.85);t('INPUT',451,301);t('OUTPUT',553,301);for(const x of [451,553]){dot(x-16,282);dot(x+16,282);dot(x+29,249)}
  [['0',217],['-6',237],['-20',257],['-30',276.5],['-50',296]].forEach(([a,y])=>t(a.replace('-','\u2212'),650,y,1.75));g.lineWidth=.3;for(const [a,x] of [['L',627],['R',674]]){g.beginPath();g.roundRect(Xp(x)-2.4,Yp(327)-2.4,4.8,4.8,.6);g.stroke();t(a,x,327,2.3)}
  t('SETUP',871,177,2.7);L(773,967,190);neg('MENU',764,818,294,309,2.4);t('EXIT',871,301);t('VALUE',957.5,301);t('(PUSH) ENTER',957.5,318);
  t('USER',1059,177,2.7);L(1039,1078,190);t('1',1059,253);t('2',1059,318);
  t('MEMORY',1298,177,2.7);bend([[1474,189],[1098,189],[1098,336]],1.8);[1138,1218,1297.5,1377].forEach((x,i)=>{t(String(i+1),x,253);t(String(i+5),x,318)});t('BANK',1457,253);t('STORE',1456,318);
  /* PinP / ROI */
  bend([[82,362],[475,362],[475,502],[193,502]],1.8);t('PinP / ROI SCALING',314.5,376,2.75);L(193,475,389);t('POSITION',146,511);t('SIZE',275.5,476);t('PinP1',354,402,2.6);t('PinP2',434,402,2.6);
  [['GREEN',': PinP WINDOW',466],['RED',': PinP VIEW',478.5],['MAGENTA',': ROI (INPUT)',491]].forEach(([a,b,y])=>{t(a,329.5,y,1.85,{a:'left',c:'#a9abab'});t(b,386.5,y,1.85,{a:'left',c:'#a9abab'})});
  /* composition and DSK */
  for(const [d,h,p,ky,hx] of [[0,'COMPOSITION','PinP1','KEY1',695],[436.5,'DSK','PinP2','KEY2',1134]]){fr(489+d,912+d,362,502);t(h,hx,376,2.7);L(498+d,903+d,389);g.fillRect(Xp(654+d)-.15,Yp(397),.3,Yp(496)-Yp(397));t(p,571+d,402,2.6);t(ky,791+d,402,2.6);
   for(const [n,x,r] of [['1',517,0],['2',595.5,1]]){t(n,x+d,476);const X=Xp(x+d+7.5),Y=Yp(467);g.lineWidth=.42;g.strokeRect(X,Y,7.2,5);g.fillRect(X+(r?3.4:.6),Y+.7,3.2,2.1)}
   t('LEVEL',698+d,476);t('GAIN',791+d,476);t('KEY ON',870+d,476)}
  fr(1394,1515,362,502);t('OUTPUT FADE',1454,476,2.9);
  /* aux row */
  [['RED',': AUX',520],['YELLOW',': COMPOSITION',532.5],['BLUE',': DSK',545]].forEach(([a,b,y])=>{t(a,597,y,1.85,{a:'left',c:'#c9cbcb'});t(b,646,y,1.85,{a:'left',c:'#c9cbcb'})});
  t('AUX/COMPOSITION - DSK',424.5,543,2.75);L(116,731,556.5);const kx=i=>148+79*i;for(let i=0;i<8;i++){t(String(i+1),kx(i),645,2.7);t(String(i+1),kx(i),767.5,2.7);t(String(i+1),kx(i),944,2.7)}
  L(738,809,598.5);fr(817,1001,547,654);t('MODE',909.5,561,2.75);L(826,993,573.5);t('AUX/',869.5,627);t('COMPOSITION',869.5,641.5);t('DSK',949,627);
  t('WIPE PATTERN',909,684,2.75);t('1',869.5,745);t('2',949,745);t('3',869.5,823);t('MIX',948,823);
  L(115,736,780);t('PGM',425,794,2.7);L(115,736,957);t('PST',426.5,970.5,2.7);neg('CUT',816,887,937,951.5,2.6);neg('AUTO',930,1000,937,951.5,2.6);
  neg('HDCP',1427,1481,554.5,569,2.4);neg('COMPOSITION',1400,1500,810,825.5,2.6);neg('DSK',1413,1483,938,952.5,2.6);
  t('4K HDR MULTI-FORMAT VIDEO SWITCHER',1373.5,1010,2.55,{a:'right',w:70.5});t('V-600UHD',1446,1006,4.7,{w:34.4});t('PHONES',282,1031,1.95)
 },(MY-156)*cs);
 /* rear bevel */
 {const bv=k.group(root,0,u(77.05),u(14.6-MY));bv.rotation.x=-Math.atan(12.85/28.9);const bt=k.face(bv,'top');sheet(bt,110,24,.12,g=>{const x=231*.2775-3.8-12,y=8;tx(g,'POWER',x+8,y,1.85,{a:'left',w:10});g.beginPath();g.moveTo(x+3,y+.9);g.lineTo(x+5.4,y+.9);g.lineTo(x+4.2,y-.9);g.fill()},0);bt.children.at(-1).position.x=u(12+55-MX)}

 /* small lit key: dark well, soft cap, glowing face */
 const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const gt=tex(64,g=>{const q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
 const sm=(id,key,x,y)=>{const w=7.4,g=new T.Group;tp(rb(9,9,.1,1.6,HOLE),x,y);const cap=rb(w,w,1.9,1.5,k.mat('#a6a9aa',{roughness:.35,metalness:0}),.5);g.add(cap);const fc=face(w-1.1,w-1.1,1);put(g,fc,0,0,1.93);tp(g,x,y,.08);k.part(id,g,{press:1});on.push((L,S)=>{const v=lit(L[key],S),c=col(v);if(v==V600.C.off)c.multiplyScalar(.42);fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.35)})};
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
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==V600.C.off||v==V600.C.dark;c.material.color.copy(q).multiplyScalar(o?.42:.4);c.material.emissive.copy(q).multiplyScalar(o?.1:.5)})};
 for(let i=0;i<8;i++){const x=37.1+22*i;big('xpa','a'+(i+1),x,189.2,17.6,17.4,19.6,19.5);big('xpb','b'+(i+1),x,238.8,17.6,17.4,19.6,19.5);big('aux','x'+(i+1),x,156.3,15.6,15.4,17,16.9)}
 for(const [id,x,y] of [['fade',400.1,107.2],['comp',400.1,203.1],['dskb',400.1,238.8],['cut',233.1,238.8],['auto',265.1,238.8]])big(id,id,x,y,17.6,17.4,19.6,19.5);
 for(const [id,n,x,y] of [['menub','menu',216.1,61.9],['exit','exit',238.1,61.9],['user','u1',290.1,52.9],['user','u2',290.1,70.8],['bank','bank',400.1,52.9],['store','store',400.1,70.8],['pinp1','s1',95.1,111.6],['pinp2','s2',117.1,111.6],['cpip','c1',144.1,111.6],['cpip','c2',166.1,111.6],['ckey','ck',238.1,111.6],['dpip','d1',265.1,111.6],['dpip','d2',287.1,111.6],['dkey','dk',359.1,111.6],['maux','maux',238.1,156.4],['mdsk','mdsk',260.1,156.4],['wipe','w1',238.1,189.2],['wipe','w2',260.1,189.2],['wipe','w3',238.1,211.1],['mix','w0',260.1,211.1]])sm(id,n,x,y);
 for(let i=0;i<8;i++)sm('mem','m'+(i+1),312.1+22*(i%4),i<4?52.9:70.8);
 /* small oblong lights */
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.5,h+.5,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#8b8d8e'));put(g,o,0,0,.1);tp(g,x,y,.1);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 led('sig','sig',134.1,55.9,2.1,4.1);led('hdcp','hdcp',400.1,156.4,2.1,4.1);
 for(const x of [170.6,183.6]){const g=new T.Group;g.add(rb(4.1,29.8*cs,.08,.3,k.mat('#2a2c2e',{roughness:.5})));put(g,rb(3.3,29*cs,.1,.2,HOLE),0,0,.04);['#5a2320','#5a4a1c','#5a4a1c','#1d4a2b','#1d4a2b'].forEach((c,i)=>put(g,flat(new T.BoxGeometry(u(2.1),u(3.9),u(.1)),ink(c)),0,(11-5.5*i)*cs,.16));tp(g,x,61.8,.06);k.part('meter',g)}
 /* knobs: black, tapered, with a bright ring at the foot */
 const knob=(id,x,y,h,mark,R=6.9)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);tp(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(4.6)),w);put(g,t,0,2.4,h+.03);const pts=[[6.24,1.4],[5.79,h*.5],[5.34,h-1.2],[5.04,h-.33],[4.5,h+.02]];for(let i=0;i<4;i++){const [a,z]=pts[i],[c,e]=pts[i+1],o=flat(new T.PlaneGeometry(u(.8),u(Math.hypot(c-a,e-z))),w);o.material.side=T.DoubleSide;o.rotation.x=-Math.atan2(a-c,e-z)+Math.PI/2;put(g,o,0,(a+c)/2+.03,(z+e)/2)}}
  tp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 knob('ain',122.5,61.6,13.9,1,6.7);knob('aout',150.5,61.6,13.9,1,6.7);knob('size',73,111.3,14.4,0,6.2);
 for(const [id,x] of [['clev',190.1],['cgain',216.1],['dlev',311.1],['dgain',337.1]])knob(id,x,111.3,14.4,0,6.2);knob('value',262.1,61.8,13.9,0,8.7);
 /* stick: a wide dome, a waisted post and a flat cap with four marks */
 {const g=new T.Group,la=(p,m)=>{const o=k.mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(u(a[0]),u(a[1]))),64),m);o.rotation.x=Math.PI/2;return o};g.add(la([[0,.05],[17.5,.05],[17.2,1.2],[15.4,2],[13.5,3.6],[11.5,4.9],[9.5,5.5],[0,5.5]],GLOSS));
  const w=new T.Group;w.add(la([[6.4,5],[5.4,8],[5.2,10.4],[5.4,11.4],[0,11.5]],RUB));w.add(la([[0,10.9],[7.6,10.9],[8.1,11.4],[8.1,13.6],[7.5,14.4],[6.2,14.5],[5.4,14.1],[0,13.9]],RUB));for(let i=0;i<4;i++){const a=i*Math.PI/2,m=flat(new T.CircleGeometry(u(.45),3),ink('#5d6062'));m.rotation.z=a;put(w,m,Math.cos(a)*4.6,Math.sin(a)*4.6,14.15)}g.add(w);tp(g,37.1,111.8,.04);k.part('stick',g)}
 /* USB flap */
 {const g=new T.Group;g.add(rb(24,13.3,.5,.9,dk('#0b0b0c',.6,.15),.15));put(g,rb(22.4,11.8,.7,.8,RUB,.3),0,0,.3);put(g,rb(9,2.4,.5,1,dk('#0a0a0b',.7,.1),.2),0,-4.4,.95);tp(g,64.1,61.4);k.part('usb',g)}

 /* ---------- video fader ---------- */
 {const g=new T.Group,AL=k.mat('#8b8d90',{roughness:.5,metalness:.75,side:T.DoubleSide}),S=(y)=>[[154.3,0],[154.4,4.1],[158,4.8],[170,6.1],[183,6.9],[195,7.35],[207.6,7.3],[220,6.6],[232,5.8],[242,3.9],[248,2.4],[250.5,1.6],[250.8,0]];
  const wall=(x0,x1,b)=>{const p=S().map(([y,h])=>new T.Vector2(u((MY-y)*cs),u(b?Math.min(h,1.6):h))),o=k.ext(new T.Shape(p),u(x1-x0),AL,u(.25));const w=new T.Group;o.rotation.set(Math.PI/2,Math.PI/2,0);w.add(o);w.position.x=u(x0-MX);return w};
  g.add(wall(298.2,312,1),wall(312,335.2),wall(341,357));tp(rb(6,78,.1,.3,HOLE),338.1,197,.4);put(tf,g,0,0,.05);
  tp(rb(9.2,92.5*cs,.2,.8,GLOSS,.08),304.7,202.6,1.66);const bar=flat(new T.BoxGeometry(u(2),u(77),u(.1)),ink('#555'));tp(bar,304.7,202.4,1.95);k.part('fled',bar);on.push((L)=>bar.material.color.copy(col(L.strip)))}
 const arm=new T.Group,py=203.7,ph=44.7,R=57;arm.position.set(u(338.1-MX),u(ph),u(py-MY));root.add(arm);
 {const lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),56),m);o.rotation.z=-Math.PI/2;return o},hd=new T.Group,ALB=k.mat('#c0c2c4',{roughness:.34,metalness:.8,side:T.DoubleSide});
  for(const q of [-1,1])hd.add(lt([[0,1.6],[6.6,1.6],[7,2],[7,27],[6.5,27.5],[0,27.5]].map(([r,x])=>[r,q*x]),ALB));hd.add(lt([[0,-1.6],[5.6,-1.6],[5.6,1.6],[0,1.6]],RUB));hd.position.y=u(R);const st=k.box(u(3),u(46),u(8.4),RUB);st.position.y=u(R-23-2);const w=new T.Group;w.add(hd,st);arm.add(w);k.part('fader',w,{at:[0,u(R),0]})}
 on.push((L,S)=>arm.rotation.x=tilt+(-.8+1.6*(S.f||0)));

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(.55-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z),Hr=p=>64.6-(p-145)*.2627;
 sheet(rf,433,69,.05,g=>{g.translate(216.5,69);g.fillStyle=g.strokeStyle='#c9cbcb';const X=p=>(p-839)*.2604,y=p=>-Hr(p),t=(s,x,q,h=2.4,o)=>tx(g,s,X(x),y(q),h,o),D={c:'#1b1c1e'};
  const box=(s,a,b,q,f)=>{g.lineWidth=.34;f?g.fillRect(X(a),y(q)-1.95,X(b)-X(a),3.9):g.strokeRect(X(a),y(q)-1.8,X(b)-X(a),3.6);t(s,(a+b)/2,q,2.45,f?D:{})},L=(a,b,q)=>ln(g,X(a),X(b),y(q),.34);
  box('AUDIO OUT',57,235,144.5);box('AUDIO IN',269,447,144.5,1);box('MULTI-VIEW',57,177,288.5);box('HDMI OUT',195,471,288.5);box('SDI OUT',512,582,288);box('SDI IN',623,770,288,1);box('HDMI IN',902,1286,287.5,1);box('RGB IN',1219,1334,185,1);
  t('R',126,172);t('L',219,172);t('R',346,171);t('L',439,171);[['3',247],['2',355],['1',462]].forEach(([n,x])=>t(n,x,326));[['4',955],['3',1062],['2',1169],['1',1277]].forEach(([n,x])=>t(n,x,325));t('6',685,326);t('5',786,326);
  t('TALLY/GPI',647,185);L(567,727,191.5);t('REMOTE',1018,185);L(902,1134,191.5);t('LAN',958,205);t('RS-232',1073,205);t('1',1277,205);t('12G/3G',547,377);t('12G/3G/HD',697,377);t('POWER',1445,141);t('ON',1360,205);t('AC IN',1532,324);
  t('THIS DEVICE COMPLIES WITH PART 15 OF THE FCC RULES. OPERATION IS SUBJECT TO THE FOLLOWING TWO',610,139,1.75,{a:'left',w:116.8});t('CONDITIONS: (1) THIS DEVICE MAY NOT CAUSE HARMFUL INTERFERENCE, AND (2) THIS DEVICE MUST ACCEPT',610,148.5,1.75,{a:'left',w:119.7});t('ANY INTERFERENCE RECEIVED, INCLUDING INTERFERENCE THAT MAY CAUSE UNDESIRED OPERATION.',610,158,1.75,{a:'left',w:113.8});
  t('2036-1 Nakagawa, Hosoe-cho, Kita-ku Hamamatsu, Shizuoka 431-1304, JAPAN',14,377.5,1.75,{a:'left',w:84.8});t('\u201cSee Owner\u2019s Manual/Voir cahier d\u2019instruction.\u201d',1332,376.5,1.9,{a:'left',w:59});t('Patent: roland.cm/patents',1659,168,1.9,{a:'right',w:31.7});t('CAN ICES-3 (A)/NMB-3 (A)',1659,185.5,1.8,{a:'right',w:30.7});
  g.lineWidth=.35;g.beginPath();g.moveTo(X(1345),y(341));g.lineTo(X(1345),y(350));g.moveTo(X(1336),y(350));g.lineTo(X(1354),y(350));for(const a of [1337,1345,1353]){g.moveTo(X(a),y(350));g.lineTo(X(a-3),y(356))}g.stroke()},34.5);
  const bnc=len=>{const g=new T.Group,V=k.mat('#77736a',{roughness:.6});g.add(cy(6,1.6,CHR,{seg:6}));put(g,cy(5.8,.8,NI),0,0,1.4);put(g,rg(5.1,4.3,len-2,CHR),0,0,2);put(g,rg(5.45,4.3,1.2,NI),0,0,len-1.2);for(let i=0;i<3;i++)put(g,rg(5.3,5,.4,NI),0,0,2.6+i*.8);put(g,cy(4.3,.3,k.mat('#8b867c',{roughness:.6})),0,0,3.2);put(g,rg(4.2,3.2,len-4.5,V),0,0,3.3);put(g,rg(1.1,.5,3,P.GOLD),0,0,3.4);for(const a of [-1,1]){const p=k.mesh(new T.CylinderGeometry(u(.95),u(.95),u(1.5),16),CHR);p.rotation.z=Math.PI/2;put(g,p,a*5.7,0,len-4)}return g};
for(const [x,id] of [[110.1,'hin'],[138.1,'hin'],[166.1,'hin'],[194.1,'hin'],[322.1,'hout'],[350.1,'hout'],[378.1,'hout'],[406.1,'mv']]){const g=new T.Group;put(g,P.hdmi(),0,0,.05);rp(g,x,11);k.part(id,g);rp(pan(3,1),x,19.9)}
 for(const [x,id] of [[242.6,'sin'],[268.6,'sin'],[294.6,'sout']]){const b=bnc(15);rp(b,x,15.1);k.part(id,b)}
 for(const x of [386.6,410.6]){const g=P.xlr('m3');rp(g,x,44.7);k.part('oxlr',g)}
 for(const x of [321.6,345.6,376.6,400.6])rp(pan(3.1,1),x,x<360?34.7:34.7);for(const x of [341.4,365.4,396.4,420.4])rp(pan(3.1,1),x,54.5);
  for(const x of [331.6,355.6]){const g=new T.Group;g.add(rg(12,9.9,2.4,BODY2));put(g,rg(11,10,.6,k.mat('#26282a',{roughness:.4})),0,0,2.4);g.add(cy(9.9,.6,GLOSS));put(g,cy(8.9,1,BODY2),0,0,.6);for(const [a,b] of [[-4,.2],[4,.2],[0,-3.8]])put(g,cy(1.45,.12,HOLE),a,b,1.58);put(g,bx(1.6,1.6,.12,HOLE),0,6.9,1.5)
  const L=k.mat('#b4b7b9',{metalness:.75,roughness:.38});put(g,pl([[-3,9],[3,9],[3.2,11],[5.1,12.4],[5.1,15.2],[4,16.6],[-4,16.6],[-5.1,15.2],[-5.1,12.4],[-3.2,11]],2.2,L,.35),0,0,.8);put(g,P.text('PUSH',2.1,{color:'#6b7074'}),0,14.1,3.05);rp(g,x,45.7);k.part('axlr',g)}
 /* D-sub connectors: 9 pins (male) and 25 holes (female) */
 const ds=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
 const dsub=(w,n1,n2,male,px)=>{const g=new T.Group,W=k.mat('#b9bbbd',{metalness:.85,roughness:.32});g.add(P.holed(P.shape(ds(w,11.6,2,2.4)),[ds(w-2.4,9.2,1.8,1.8).reverse()],5,W,.35));g.add(pl(ds(w-2.2,9.4,1.8,1.8),male?.6:3.9,k.mat('#101112',{roughness:.6})));
  for(const [n,y] of [[n1,1.4],[n2,-1.4]])for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.77;if(male)put(g,cy(.5,3.2,k.mat('#d8dadb',{metalness:.8,roughness:.3}),{seg:12}),x,y,.6);else put(g,cy(.75,.08,HOLE,{seg:14}),x,y,3.9)}
  for(const a of [-1,1]){put(g,cy(3.1,4.6,NI,{seg:6}),a*px,0,0);put(g,cy(1.5,.1,HOLE),a*px,0,4.6)}return g};
{const g=P.rj45(false),n=g.children.length;const c=k.mat('#1b1c1d',{roughness:.45});g.children[n-1].visible=g.children[n-2].visible=false;g.scale.set(.86,1.08,1);const w=new T.Group;w.add(g);rp(w,187.6,38.4);k.part('lan',w);for(const a of [-9.6,9.6])rp(cy(.8,.1,HOLE),187.6+a,33)}
 {const a=dsub(18.2,5,4,1,12.55),b=dsub(40.4,13,12,0,23.6);rp(a,157.5,38.4);rp(b,268.6,38.4);k.part('rs232',a);k.part('tally',b)}
 /* RGB: high-density 15-pin socket, three rows of five */
 {const g=new T.Group,W=k.mat('#b9bbbd',{metalness:.85,roughness:.32});g.add(P.holed(P.shape(ds(18.2,11.6,2,2.4)),[ds(15.8,9.2,1.8,1.8).reverse()],5,W,.35));g.add(pl(ds(16,9.4,1.8,1.8),4.2,k.mat('#141516',{roughness:.6})));for(let r=0;r<3;r++)for(let i=0;i<5;i++)put(g,cy(.6,.08,HOLE,{seg:14}),(i-2)*2.29+(r==1?-1.1:0),2.1-2.1*r,4.2);for(const a of [-1,1]){put(g,cy(3.1,4.6,NI,{seg:6}),a*12.5,0,0);put(g,cy(1.5,.1,HOLE),a*12.5,0,4.6)}rp(g,104.5,38.4);k.part('rgb',g)}
 for(const [x,h] of [[6,21.9],[431,21.9],[11,64.6],[151,64.6],[286,64.6],[426,64.6],[127.6,36.7],[207.6,41.8]])rp(pan(3.1,1),x,h);
 /* power switch and mains inlet */
 {const g=new T.Group;g.add(rb(35,26,1.6,.8,BODY2,.3));put(g,rb(32,23,.1,.6,HOLE),0,0,1.6);const r=pl([[-11.5,0],[11.5,0],[11.5,1.2],[0,2.6],[-11.5,5.4]],21,RUB,.3);r.rotation.x=-Math.PI/2;const w=new T.Group;w.add(r);put(g,w,0,0,1.5);r.position.set(0,u(10.5),0);r.rotation.x=Math.PI/2;put(g,flat(new T.CircleGeometry(u(1.3),24),ink('#c9cbcb')),0,0,-9);rp(g,60.6,48);k.part('power',g)}
 {const g=P.iec();g.rotation.z=Math.PI/2;const w=new T.Group;w.add(g);g.scale.set(.95,1,1);rp(w,60.6,18);k.part('ac',w)}
 {const g=new T.Group;g.add(cy(4,.6,CHR));put(g,pan(3.4,1),0,0,.6);g.children[1].traverse(o=>{if(o.isMesh&&o.material!==HOLE)o.material=CHR});rp(g,86.6,18);k.part('gnd',g)}
 {const g=new T.Group;g.add(rb(10,29.5,1.6,1,BODY2,.3));put(g,rb(9.5,12,5.4,2,RUB,.8),0,8.4,.8);put(g,cy(3.9,.5,CHR),0,-8.2,1.6);const c=pan(3.2,1);c.children[0].material=CHR;put(g,c,0,-8.2,2.1);rp(g,20.6,23.2);k.part('hook',g)}

 /* ---------- front ---------- */
 const lf=k.group(root,0,u(44.5),u(282.4-MY));lf.rotation.x=.1065;const ff=k.face(lf,'left'),fp=(o,x,h,z=0)=>put(ff,o,x-MX,h-44.5,z);
 {const g=new T.Group;g.add(rg(5.4,4.2,.3,CHR));g.add(rg(4.3,3.2,.9,BODY2));put(g,cy(3.2,.1,HOLE),0,0,.1);fp(g,74.4,42.9,.1);k.part('phones',g)}
 for(const a of [-200,-65,65,200])fp(pan(3,1),MX+a,40.2,0);
 P.backlight(root);P.finish(root);
}
