/* Roland V-60HD in 3D. All numbers are millimetres. Scale: 1/36 unit per mm. Case 355.4 x 207.8 mm, 69.8 mm high at the back and 40 mm at the front, 95.7 mm with the fader.
   Positions were measured in Roland's dimension drawing (dimension.pdf on the product page); printing, colours and small parts from Roland's product photos.
   X = from the left edge (0 to 355.4), Y = from the rear edge towards you (0 to 207.8), H = height above the bottom plate. */
function buildV60(k){
 const s=1/36,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.8,0),MX=177.7,MY=103.9;let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#1b1b1c',.8,.09),BODY2=dk('#111112',.65,.12),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.55,.18),GLOSS=dk('#08090a',.32,.2),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),SCR=dk('#101011',.45,.2);
 const on=[];k.screens.push(S=>{cur=S;const L=V60.lights(S);on.forEach(f=>f(L,S))});const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* a profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-MX);root.add(o);return o};

 /* ---------- case ---------- */
 prof([[1,.3],[1,58.6],[4,58.8],[4,62],[15,68.4],[206.8,38.9],[204.4,23.4],[196.2,24.8],[191.8,.3]],.8,353.8,BODY,.25);
 prof([[.2,62.8],[14.6,69.8],[207.8,40.1],[205,22.7],[196.4,24.1],[196.6,25.2],[203.9,24],[206.5,39.3],[14.8,68.6],[1.2,61.9]],0,355.4,BODY,.2);
 const slot=(f,x,y,w,h,m)=>put(f,rb(w,h,.12,Math.min(w,h)/2-.01,m||HOLE),x,y,0),sc=(d,m=SCR)=>{const g=new T.Group;g.add(cy(d/2,.5,m,{top:d/2*.92}));for(const w of [[d*.6,d*.17],[d*.17,d*.6]])put(g,bx(w[0],w[1],.1,HOLE),0,0,.5);return g};
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?MX:-MX),0,0),q=k.face(root,r?'rear':'front',u(r?MX-.6:.6-MX),0,0),X=y=>r?MY-y:y-MY;
  for(const [y,h] of [[28.1,60.4],[109.7,47.8],[191,35.1]])put(q,sc(6),X(y),h,.1);for(const [y,h] of [[20.9,53.9],[108.3,40.3],[183.7,28.7]])put(q,cy(2.2,.12,HOLE),X(y),h,0);
  const g=new T.Group,fan=k.mat('#5d6063',{roughness:.7});for(let i=0;i<(r?9:15);i++)for(const h of [33,14.8]){const Y=(r?61.5:35.2)+4.53*i;slot(g,X(Y),h,2.45,15.2);
   /* the hub of the fan can be seen through the right side */
   if(r){const d=Math.abs(Y-79.4);if(d<10.8){const hh=Math.sqrt(121-d*d),a=Math.max(h-7.4,23-hh),b=Math.min(h+7.4,23+hh);if(b-a>1)put(g,bx(2.2,b-a,.1,fan),X(Y),(a+b)/2,.08)}}}
  put(q,g);k.part(r?'intake':'exhaust',g)}
 const bf=k.face(root,'bottom',0,u(.3),0);for(const X of [20.5,334.9])for(const Y of [18.4,172.5]){const g=new T.Group;g.add(cy(10.8,4.6,RUB,{top:10}));put(g,cy(8.5,2.9,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.6);put(bf,g,X-MX,Y-MY,0)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=10,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.32)=>g.fillRect(x0,y-w/2,x1-x0,w),dot=(g,x,y,r=.5)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill()};

 /* ---------- top panel ---------- */
 const tilt=.1527,cs=1/Math.cos(tilt),top=k.group(root,0,u(69.9-(MY-14.6)*.1539),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-MX,(MY-y)*cs,z);
 const plate=(x0,y0,x1,y1,m,z=.12)=>tp(rb(x1-x0,(y1-y0)*cs,z,.6,m),(x0+x1)/2,(y0+y1)/2,0);
 plate(18.7,28.3,199.4,71.1,GLOSS);plate(204,28.5,336,71.4,GLOSS);
 /* TX, TY = pixel in the straight photo of the top, 1500 px wide */
 const TX=p=>(p-22)/4.063,TY=p=>(p-46)/4.063,C8=i=>32.5+21.63*i,OR='#e8763a';
 sheet(tf,350,184*cs,.2,g=>{g.scale(1,cs);g.translate(-2.7,-22);
  const t=(s,x,y,h=2.1,o)=>tx(g,s,TX(x),TY(y),h,o),l=(a,b,y,w)=>ln(g,TX(a),TX(b),TY(y),w),neg=(s,x0,x1,y0,y1,h)=>{g.fillStyle='#b9bbbc';g.fillRect(TX(x0),TY(y0),TX(x1)-TX(x0),TY(y1)-TY(y0));g.fillStyle='#dfe1e0';t(s,(x0+x1)/2,(y0+y1)/2,h,{c:'#17181a'})};
  t('HD VIDEO SWITCHER',1289,146,3.1,{a:'right',w:42.5});t('V-60HD',1390,144,4.5,{a:'right',w:22.8});
  t('AUDIO MIXER',464,174,2.3,{c:OR,w:19.2});g.fillStyle=OR;l(112,816,184.5,.36);g.fillRect(TX(637.5)-.18,TY(194),.36,TY(318)-TY(194));g.fillStyle='#dfe1e0';
  t('COMP/LMT',568,196.5,1.7,{a:'right',w:12.1});t('SIG/PEAK',568,221,1.7,{a:'right',w:10.6});l(112,568,208);l(112,545,317.5);t('AUDIO INPUT LEVEL',328,327,2.3,{w:27.7});
  ['1','2','3','4','5/6'].forEach((n,i)=>{const x=152+88*i;t(n,x,302.5,2.2);t('0dB',x+37,243.5,1.7);dot(g,TX(x+30.5),TY(253));dot(g,TX(x-15.5),TY(288));dot(g,TX(x+15.5),TY(288))});
  t('AUTO',593,303);t('MIXING',593,314.5);t('MASTER',681,303);t('OUTPUT',681,314.5);t('0dB',717,246.5,1.7);dot(g,TX(711.5),TY(254.5));dot(g,TX(665),TY(289));dot(g,TX(697),TY(289));
  [['0',217],['−6',239.5],['−20',262],['−30',284.5],['−50',307]].forEach(([n,y])=>t(n,769,y,1.7));g.lineWidth=.25;for(const [n,x] of [['L',724],['R',814.5]]){g.strokeRect(TX(x)-1.3,TY(207)-1.3,2.6,2.6);t(n,x,207,1.6)}
  neg('MENU',1223.5,1264.5,236.5,250.5,1.9);t('EXIT',1244,305.5);t('VALUE',1333,291.5);t('(PUSH) ENTER',1333.5,306,2,{w:18.5});
  t('COMPOSITION',304,358,2.3);l(112,496,370.5);t('TRANSITION',660,359.5,2.3);l(513,808,371);t('DSK',951,360,2.3);l(825,1077,373);
  t('H/PGM-CTR',152,449.5);t('V/PST-CTR',240,449.5);t('PinP 1',328,450);t('PinP 2',393,450);t('SPLIT',459,450);t('MIX',550,450);t('WIPE 1',615,450);t('WIPE 2',681,450);t('TIME',769,451);t('0.0s',738,440.5,1.8);t('4.0s',799,440.5,1.8);t('LEVEL',865,452);t('GAIN',953,452);t('PVW',1037,452);
  for(const x of [769,865,953])for(const q of [-16,16])dot(g,TX(x+q),TY(440));
  /* small drawings above the buttons */
  g.lineWidth=.3;const ic=(x,f)=>{const a=TX(x)-3,b=TY(387.5)-2;g.strokeRect(a,b,6,4);f(a,b)};ic(328.5,(a,b)=>g.fillRect(a+.5,b+.5,2.6,1.6));ic(393,(a,b)=>g.fillRect(a+2.9,b+.5,2.6,1.6));ic(458.5,(a,b)=>{g.fillRect(a+.5,b+.5,2.3,3);g.fillRect(a+3.2,b+.5,2.3,3)});ic(615,(a,b)=>g.fillRect(a+.5,b+.5,2.3,3));ic(681.5,(a,b)=>g.fillRect(a+.5,b+.5,5,1.2));ic(550,(a,b)=>{g.beginPath();g.moveTo(a+6,b);g.lineTo(a+3.6,b+2);g.lineTo(a+6,b+4);g.fill();g.beginPath();g.moveTo(a+1.2,b);g.lineTo(a+4.8,b+4);g.moveTo(a+1.2,b+4);g.lineTo(a+4.8,b);g.stroke()});
  t('AUX/MEMORY',460,480,2.8);l(112,808,494);t('MODE',909,482,2.3);l(825,993,494.5);t('GREEN : AUX',889,511,1.9,{a:'left',w:15.6});t('BLUE',889,526,1.9,{a:'left'});t(': MEMORY',924,526,1.9,{a:'left',w:13.2});
  for(let i=0;i<7;i++)ln(g,C8(i)+6,C8(i+1)-6,TY(518),.3);ln(g,C8(7)+6,207.5-6,TY(518),.3);
  for(let i=0;i<8;i++){tx(g,String(i+1),C8(i),TY(547),2.4);tx(g,String(i+1),C8(i),TY(668),2.4);tx(g,String(i+1),C8(i),TY(814),2.4)}l(112,808,682.5);t('PGM/A',460,695,2.8);l(112,808,827.5);t('PST/B',460,841,2.8);
  neg('CUT',842,921,811,829.5,2.9);neg('AUTO',929.5,1009,811,829.5,2.9);neg('DSK',1298,1368,812,830,2.9);neg('HDCP',1313,1355,536.5,550.5,2);
  g.lineWidth=.35;g.strokeRect(TX(1285.5),TY(374.5),TX(1384)-TX(1285.5),TY(481.5)-TY(374.5));t('OUTPUT FADE',1334,469,2.2,{w:18.6});
  l(1062,1104,531,.28);l(1062,1104,775,.28);t('PHONES',147,880,2.2);l(176,212,880,.3);g.beginPath();g.moveTo(TX(217),TY(883.5));g.lineTo(TX(241),TY(883.5));g.lineTo(TX(241),TY(876));g.fill()
 },(MY-114)*cs);

 /* small lit key: dark well, soft cap, glowing face. Large key: clear crystal cap over a lit field */
 const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const gt=tex(64,g=>{const q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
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
 const big=(id,key,x,y,W,H,fw,fh)=>{const g=new T.Group;tp(rb(fw,fh,.7,.5,BODY2,.15),x,y);tp(rb(W+.8,H+.8,.1,.8,HOLE),x,y,.7);const m=new T.MeshPhysicalMaterial({map:cryst,roughness:.12,metalness:0,clearcoat:.5,envMapIntensity:.6,emissiveMap:cryst,emissive:new T.Color(0,0,0)}),c=new T.Mesh(frus(W-3.8,H-3.8,W,H,3.4,5.4),m);c.castShadow=true;g.add(c);tp(g,x,y,.7);k.part(id,g,{press:1});
  on.push((L,S)=>{const v=lit(L[key],S),q=col(v),o=v==V60.C.off||v==V60.C.dark;c.material.color.copy(q).multiplyScalar(o?.36:.4);c.material.emissive.copy(q).multiplyScalar(o?.06:.5)})};

 for(let i=0;i<8;i++){sm('aux','x'+(i+1),C8(i),115.8);big('xpa','a'+(i+1),C8(i),139.8,17.4,17.2,19.4,19.2);big('xpb','b'+(i+1),C8(i),175.4,17.4,17.2,19.4,19.2)}
 big('cut','cut',211.4,175.4,17.4,17.2,19.4,19.2);big('auto','auto',233.1,175.4,17.4,17.2,19.4,19.2);big('fade','fade',322.9,92.2,15.4,15.2,17,16.8);big('dskb','dsk',322.9,175.4,15.4,15.2,17,16.8);
 for(const [id,key,x,y] of [['mode','mode',207.5,115.8],['pinp1','pinp1',75.9,92.2],['pinp2','pinp2',91.8,92.2],['split','split',107.8,92.2],['mix','mix',130.5,92.2],['wipe','wipe1',146.3,92.2],['wipe','wipe2',162.2,92.2],['pvw','pvw',249.7,92.2],['am','am',140.5,55.8],['menub','menu',300.4,41.4],['exit','exit',300.4,57.1]])sm(id,key,x,y);
 const led=(id,key,x,y,w=4.1,h=2.1)=>{const g=new T.Group;g.add(rb(w+.5,h+.5,.05,.2,HOLE));const o=flat(new T.BoxGeometry(u(w-.3),u(h-.3),u(.12)),ink('#2c2f31'));put(g,o,0,0,.1);tp(g,x,y,.1);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 for(let i=0;i<5;i++){led('comp','c'+(i+1),C8(i),37.9);led('sig','s'+(i+1),C8(i),43.7)}led('tled','t0',253.2,118.9);led('tled','t1',253.2,178.5);led('hdcp','hdcp',322.9,115.8,2.2,4.4);
 /* level meter: the lights are drawn dark, there is no sound here */
 for(const x of [177.3,190.1]){const g=new T.Group;g.add(rb(4.2,29.8*cs,.1,.3,k.mat('#26282a',{roughness:.5})));put(g,rb(3.4,29*cs,.1,.2,HOLE),0,0,.06);['#5a2320','#5a4a1c','#5a4a1c','#1d4a2b','#1d4a2b'].forEach((c,i)=>put(g,flat(new T.BoxGeometry(u(2),u(4),u(.1)),ink(c)),0,(11.2-5.55*i)*cs,.18));tp(g,x,53.6,.1);k.part('meter',g)}
 /* knobs: black, tapered, with a bright ring at the foot */
 const knob=(id,x,y,h,mark,R=6.9)=>{const g=new T.Group,q=R/6.9,p=[[0,.3],[6.35*q,.3],[6.2*q,1.4],[5.75*q,h*.5],[5.3*q,h-1.2],[5*q,h-.35],[4.5*q,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(p,56),RUB);b.rotation.x=Math.PI/2;g.add(b);tp(rg(R,6.4*q,.35,CHR),x,y,.02);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(4.6)),w);put(g,t,0,2.4,h+.03);}
  tp(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 const turn=(g,kk)=>on.push((L,S)=>g.rotation.z=-(S.kn?.[kk]??-150)*Math.PI/180);
 for(let i=0;i<5;i++)turn(knob('lev',C8(i),53.6,14.6,1,6.3),'k'+(i+1));turn(knob('master',162.2,53.6,14.6,1,6.3),'km');
 knob('hctr',32.5,90.4,14.6,0,6.3);knob('vctr',54.2,90.4,14.6,0,6.3);turn(knob('time',183.9,90.4,14.6,1,6.3),'kt');turn(knob('klev',207.5,90.4,14.6,1,6.3),'kl');turn(knob('kgain',229.2,90.4,14.6,1,6.3),'kg');knob('value',322.9,48.8,14,0,8.7);
 /* built-in display */
 {const g=new T.Group,c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;g.add(rb(65.8,34.2*cs,.08,.4,new T.MeshBasicMaterial({color:'#04050a',toneMapped:false})));const o=flat(new T.PlaneGeometry(u(63.6),u(31.8*cs)),new T.MeshBasicMaterial({map:t,toneMapped:false}));put(g,o,0,0,.14);tp(g,246.6,49.9,.1);k.part('lcd',g);const D=V60.info('     PANEL INFO    |▶',[['PinP 1','1/3'],['PinP 2','1/3'],['SPLIT','V-CENTER'],['MIX','MIX'],['WIPE 1','V-RIGHT'],['WIPE 2','H-DOWN'],['DSK SRC','HDMI/RGB IN 6']]);on.push((L,S)=>{V60.lcd(x,0,0,1024,512,S.lcd?.rows||S.lcd?.none?S.lcd:D,S.pw!==0,S.bk??1);t.needsUpdate=true})}

 /* ---------- video fader ---------- */
 /* housing: a low dome in two halves, narrower towards the top, with the slot between them */
 {const g=new T.Group,n=96,Y0=113.6,LL=70.2,Z=t=>9.3*Math.max(0,1-(2*t-1)**2),half=q=>{const v=[],pt=i=>{const t=i/n,y=Y0+LL*t,z=Z(t),w=17.6-.27*z;return [[q*w,y,z],[q*2.6,y,z],[q*17.6,y,0],[q*2.6,y,0]]},P3=([x,y,z])=>[u(x),u((MY-y)*cs),u(z)],quad=(a,b,c,d)=>{(q>0?[a,b,c,a,c,d]:[a,c,b,a,d,c]).forEach(p=>v.push(...P3(p)))};
   for(let i=0;i<n;i++){const A=pt(i),B=pt(i+1);quad(A[0],A[1],B[1],B[0]);quad(A[2],A[0],B[0],B[2]);quad(A[1],A[3],B[3],B[1])}
   const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const m=dk('#161617',.55,.18);m.side=T.DoubleSide;const o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;return o};
  g.add(half(-1),half(1));put(tf,g,283.8-MX,0,.08);tp(rb(5.2,69.6*cs,.1,.2,HOLE),283.8,148.7,.09)}
 /* arm: turning point worked out from the drawing (grip in the middle) and the photos (grip at the back) */
 const arm=new T.Group,R=66;arm.position.set(u(283.8-MX),u(23.5),u(144.8-MY));root.add(arm);
 {const lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),56),m);o.rotation.z=-Math.PI/2;return o},hd=new T.Group,ALB=k.mat('#c0c2c4',{roughness:.34,metalness:.7,side:T.DoubleSide});
  for(const q of [-1,1])hd.add(lt([[0,1.6],[6.6,1.6],[7,2],[7,27],[6.5,27.5],[0,27.5]].map(([r,x])=>[r,q*x]),ALB));hd.add(lt([[0,-1.6],[6.2,-1.6],[6.2,1.6],[0,1.6]],RUB));hd.position.y=u(R);const st=k.box(u(3),u(46),u(8.4),RUB);st.position.y=u(R-25);const w=new T.Group;w.add(hd,st);arm.add(w);k.part('fader',w,{at:[0,u(R),0]})}
 on.push((L,S)=>arm.rotation.x=.1536-.67+1.34*(S.f||0));

 /* ---------- rear. RX, RH = pixel in the photo of the rear, enlarged two times (3000 px wide) ---------- */
 const rf=k.face(root,'right',0,0,u(.7-MY)),rp=(o,x,h,z=0)=>put(rf,o,MX-x,h,z),RX=p=>(p-25)/8.318-MX,RH=p=>(797-p)/8.318,GR='#c4c6c7',DK={c:'#17181a'};
 sheet(rf,352,58,.06,g=>{g.translate(176,58);const t=(s,x,y,h=2,o)=>tx(g,s,RX(x),-RH(y),h,o),L=y=>y-872,l=(...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](RX(p[i]),-RH(p[i+1]));g.stroke()},bar=(a,b,y0,y1,s,f,x)=>{const X=RX(a),w=RX(b)-X,y=-RH(y0),h=RH(y0)-RH(y1);if(f){g.fillStyle=GR;g.fillRect(X,y,w,h)}else g.strokeRect(X,y,w,h);if(s)tx(g,s,x!=null?RX(x):X+w/2,y+h/2,2,{...(f?DK:{}),...(x!=null?{a:'left'}:{})})};
  g.fillStyle=g.strokeStyle='#dfe1e0';g.lineWidth=.24;
  t('MODEL : V-60HD',163,361,1.7,{a:'left',w:20.4});t('MADE IN JAPAN',163,384,1.7,{a:'left',w:19.5});t('SER. NO.',528,336,1.7);l(585,381,784,381);t('RS-232',524,405);t('TALLY/GPI',942,405);t('DC IN',285,611);t('POWER',432,612);t('(PSB-7U)',285,766);t('USB MEMORY',603,767);t('CONTROL',771,767);t('MULTI-VIEW',956,767);
  l(151,505,151,538);l(134,538,167,538);for(const x of [138,151,164])l(x,538,x-6,549);
  l(1204,323,1204,598);l(865,782,865,602,1500+1398,602);l(1046,602,1046,782);l(1500+190,602,1500+190,782);l(1500+310,L(1250),1500+310,602);
  bar(1220,1500+272,324,354,'AUDIO OUT',0,1236);bar(1074,1387,752,782,'HDMI OUT');bar(1440,1500+172,752,782,'SDI OUT');bar(1500+205,1500+472,L(1624),L(1654),'RGB/COMPONENT IN',1);bar(1500+523,1500+836,L(1624),L(1654),'HDMI IN',1);bar(1500+886,1500+1384,L(1624),L(1654),'SDI IN',1);bar(1500+339,1500+1356,L(1196),L(1227),'AUDIO IN',1,1500+352);
  g.fillStyle='#dfe1e0';for(const x of [1258,1500+374]){g.fillStyle=GR;g.fillRect(RX(x),-RH(x>1400?L(1330):458),RX(x+15)-RX(x),3.2);g.fillStyle='#dfe1e0'}
  t('L',1327,414,2);t('R',1328,531,2);t('5/L',1500+456,L(1287),2);t('6/R',1500+458,L(1404),2);t('R',1500+34,L(1260),2);t('L',1500+267,L(1260),2);[['4',689],['3',922],['2',1153],['1',1386]].forEach(([n,x])=>t(n,1500+x,L(1260),2));
  t('PHANTOM [+48V/14mA]',1500+700,L(1460),1.6,{a:'left',w:22.8});t('"See Owner\'s Manual/',1500+953,L(1460),1.6,{a:'left',w:20.8});t('Voir cahier d\' instructions"',1500+1157,L(1460),1.6,{a:'left',w:24.4});
  t('(SCALER)',1500+339,L(1493),1.6);l(1500+213,L(1501),1500+213,L(1488),1500+292,L(1488));l(1500+386,L(1488),1500+472,L(1488));l(1500+522,L(1488),1500+650,L(1488),1500+650,L(1501));t('(SCALER)',1500+588,L(1542),1.6);t('(SCALER)',1500+770,L(1542),1.6);
  const num=(n,x,y,f)=>{const a=RX(x),b=-RH(y);g.lineWidth=.26;g.beginPath();g.roundRect(a-1.95,b-1.95,3.9,3.9,.45);if(f){g.fillStyle=GR;g.fill();g.fillStyle='#dfe1e0'}else g.stroke();tx(g,n,a,b,2.1,f?DK:{})};num('2',1189,626);num('1',1373,626);num('2',1486,626);num('1',1500+122,626);num('6',1500+498,L(1498),1);num('5',1500+820,L(1498),1);[['4',936],['3',1069],['2',1201],['1',1334]].forEach(([n,x])=>num(n,1500+x,L(1498),1))
 },29);
 const bnc=()=>{const g=new T.Group;g.add(cy(6.2,2.2,NI2,{seg:8}));put(g,rg(5.6,3.6,1,NI),0,0,2.2);put(g,rg(4.85,3.7,10.2,NI),0,0,3.2);put(g,rg(5.1,3.7,.6,NI),0,0,12.8);put(g,cy(3.8,.3,NI2),0,0,3.2);put(g,cy(3,8,P.WHT),0,0,3.4);put(g,rg(1.1,.5,1.3,P.GOLD),0,0,11);put(g,cy(.5,.2,HOLE),0,0,11.4);for(const q of [-1,1]){const h=new T.Group,p=cy(.95,1.9,NI,{seg:16});p.rotation.y=q*Math.PI/2;h.add(p);put(g,h,q*4.6,0,9.6)}return g};
 for(const [id,x] of [['sin',17.4],['sin',33.6],['sin',49.5],['sin',65.4],['sout',163.4],['sout',179.6]]){const g=bnc();rp(g,x,12.4);k.part(id,g)}
 for(const [id,x] of [['hin5',85.6],['hin6',107.6],['hout',199.4],['hout',221.4],['mv',243.5]]){const g=new T.Group;put(g,P.hdmi(),0,0,-.2);rp(g,x,10.6);k.part(id,g);rp(sc(4.6),x,19.7)}
 for(const [x,h] of [[25.5,16.3],[57.7,16.3],[171.5,16.3]])rp(sc(3.8,CHR),x,h);
 for(const [x,h] of [[4.8,41.8],[11.2,54.2],[141.7,54.2],[229.6,54.2],[344.2,54.2],[350.6,41.8],[125.4,39.1],[199.4,39.1]])rp(sc(5.6),x,h);
 const D=(dx)=>{const d=(w,h,t,r)=>{w+=dx;const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};return d};
 const post=(g,dx)=>{for(const a of [-1,1]){const x=a*(12.45+dx/2);put(g,cy(2.9,2.4,NI2,{seg:6}),x,0,0);put(g,rg(2.3,1.35,1.6,CHR),x,0,2.4);put(g,cy(1.35,.2,HOLE),x,0,3)}},dsub=(dx,pins,male)=>{const g=new T.Group,d=D(dx);g.add(P.holed(P.shape(d(20,11.6,2,2.6)),[d(male?17.9:17,male?9.5:8.7,1.75,1.9).reverse()],male?5.4:4.4,CHR,.35));g.add(pl(d(male?18:17.2,male?9.6:8.9,1.75,1.9),male?1.4:3.9,k.mat('#121213',{roughness:.6})));for(const [x,y] of pins)if(male)put(g,cy(.5,3.6,P.GOLD,{seg:14,top:.3}),x,y,1.4);else put(g,cy(.72,.12,HOLE),x,y,3.9);post(g,dx);return g};
 const row=(n,p,y,o=0)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*p+o,y]);
 for(const [id,x,h,dx,pins,m] of [['rs232',295.8,38.8,0,[...row(5,2.76,1.5),...row(4,2.76,-1.4)],1],['tally',245.8,38.7,22,[...row(13,2.76,1.5),...row(12,2.76,-1.4)]],['rgb',137.8,13.9,0,[...row(5,2.29,2,.35),...row(5,2.29,0,-.75),...row(5,2.29,-2,.35)]]]){const g=dsub(dx,pins,m);rp(g,x,h);k.part(id,g)}
 for(const [id,x] of [['arca',132.8],['orca',206.7]])for(const [h,c] of [[46,'#d9d9d2'],[31.7,'#b5231d']]){const g=new T.Group;g.add(cy(5.6,.5,GLOSS));put(g,rg(5.3,4.5,.7,CHR));put(g,rg(4.15,3.45,6.4,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.4,1.75,5.8,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,5.2,NI),0,0,.6);rp(g,x,h);k.part(id,g)}
 for(const x of [154.5,182.7]){const g=new T.Group;g.add(rg(11.2,8.6,2,BODY2));put(g,rg(10.6,8.9,.35,dk('#1a1a1b',.45,.16)),0,0,2);g.add(cy(8.8,.25,HOLE));put(g,bx(5,1,1.2,RUB),0,7.8,.2);put(g,bx(2,1,1,k.mat('#5a5c5e',{metalness:.5,roughness:.4})),0,-7.6,.2);for(const [a,b] of [[-4,.4],[4,.4],[0,-3.4]])put(g,cy(1.15,1.7,NI,{top:.8}),a,b,.3);rp(g,x,38);k.part('oxlr',g);for(const q of [-1,1])rp(sc(5.6),x-9.9*q,38+10.1*q)}
 for(const x of [22.5,50.5,78.6,106.5]){const g=new T.Group;g.add(rg(12.2,9.9,4,BODY2));put(g,rg(11.4,10,.6,k.mat('#232527',{roughness:.45})),0,0,4);g.add(cy(9.9,.6,GLOSS));put(g,rg(8.9,3.9,1,BODY2),0,0,.6);put(g,cy(3.8,.2,HOLE),0,0,1.45);for(const [a,b,r] of [[-4.6,.3,0],[4.6,.3,0],[0,-4.6,1.57]]){const q=bx(3,1.7,.1,HOLE);q.rotation.z=r;put(g,q,a,b,1.6);const v=bx(1.6,.5,.12,P.GOLD);v.rotation.z=r;put(g,v,a,b,1.62)}
  const W=k.mat('#b4b7b9',{metalness:.7,roughness:.38});put(g,pl([[-4.6,9],[4.6,9],[4.4,10.6],[4.9,12],[4.8,15],[3.8,16.4],[-3.8,16.4],[-4.8,15],[-4.9,12],[-4.4,10.6]],1.2,W,.3),0,0,4.4);put(g,P.text('PUSH',2.1,{color:'#73787c'}),0,13.8,5.65);rp(g,x,38.9);k.part('axlr',g);for(const q of [-1,1])rp(sc(5.6),x-10.1*q,38.9+11.5*q)}
 {const g=P.rj45(false),w=new T.Group;g.scale.set(.95,1.2,1);w.add(g);rp(w,265.6,14.2);k.part('lan',w)}
 {const g=new T.Group;g.add(rb(14.4,6.8,.12,.6,HOLE));g.add(P.fr(14,6.4,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.7,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.45,.1);rp(g,285.7,11.6);k.part('usb',g);rp(sc(5.2),285.7,17.4)}
 {const g=new T.Group;g.add(rb(8.6,13.6,1.4,.8,GLOSS,.2));const b=rb(6.6,11.4,2.6,.5,RUB,.4);put(g,b,0,0,.7);rp(g,306.2,12.9);k.part('power',g);on.push((L,S)=>b.rotation.x=S.pw===0?-.08:.08)}
 {const g=new T.Group;g.add(P.fr(9.8,11.2,.7,.8,.5,GLOSS));g.add(rb(8.4,9.8,.1,.3,HOLE));put(g,cy(3.3,.25,k.mat('#17181a')),0,.6,.1);put(g,rg(3.3,2.6,.4,k.mat('#3a3c3e')),0,.6,.1);put(g,cy(1.1,.6,CHR),0,.6,.2);rp(g,323.7,13.1);k.part('dc',g)}
 {const g=new T.Group;g.add(rb(9.7,24,2,.6,BODY2,.3));put(g,rb(9.7,3,5.6,.5,BODY2,.3),0,10.4,.8);put(g,rb(9.7,3,5.6,.5,BODY2,.3),0,-10.4,.8);put(g,cy(4,3.6,BODY2),0,0,1.6);put(g,rg(3.4,2.9,.2,GLOSS),0,0,5.2);put(g,sc(4.6),0,0,5);put(g,rb(3,2.4,2.4,1.1,BODY2,.3),-6,0,.4);rp(g,337.6,12);k.part('hook',g,{at:[0,0,u(5)]})}
 {const g=new T.Group;g.add(rg(3,2.4,.25,CHR));g.add(cy(2.6,1.7,CHR,{top:2.1}));for(const w of [[2.9,.65],[.65,2.9]])put(g,bx(w[0],w[1],.1,HOLE),0,0,1.7);rp(g,339.6,37.3);k.part('gnd',g)}

 /* ---------- front, under the edge ---------- */
 const lean=Math.atan(4.4/24.5),fg=k.group(root,0,u(12.4),u(194.2-MY));fg.rotation.x=lean;const ff=k.face(fg,'left',0,0,0),fp=(o,x)=>put(ff,o,x-MX,0,0);
 {const g=new T.Group;g.add(rg(5.4,4.5,.5,CHR));put(g,rg(4.45,3.4,.8,RUB));put(g,cy(3.4,.1,HOLE),0,0,.1);fp(g,30);k.part('phones',g)}
 {const g=new T.Group;g.add(cy(3.6,.4,GLOSS));put(g,cy(3.1,6.2,RUB,{top:2.9}),0,0,.4);for(let i=0;i<22;i++){const a=i/22*Math.PI*2;put(g,bx(.3,.3,5,RUB),Math.cos(a)*3,Math.sin(a)*3,.8)}put(g,flat(new T.PlaneGeometry(u(.5),u(1.8)),ink('#77797a')),0,1.7,6.65);fp(g,49.4);k.part('phvol',g,{turn:1});on.push((L,S)=>g.rotation.z=-(S.kn?.kp??-150)*Math.PI/180)}
 P.backlight(root);P.finish(root);
}
