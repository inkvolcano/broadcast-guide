/* Roland V-1200HDR in 3D. All numbers are millimetres. Scale: 1/50 unit per mm. 520 x 237 mm, 106 mm high plus 5 mm feet.
   Size, slopes, screens, keys and fader come from the vector drawing on page 13 of the Owner's Manual; printing, colours and small parts from Roland's product photos.
   Y = from the rear edge towards you (0 to 237), H = height above the bottom plate. PX, PY = pixels in Roland's straight photo of the top, 3.2308 per mm. */
function buildV12R(k){
 const s=1/50,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-1,0),MY=118.5;let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#1d1e20',.8,.09),BLACK=dk('#0a0a0b',.7,.08),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#131314',.55,.18),GLOSS=dk('#08090a',.32,.2),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),SCR=dk('#101011',.45,.2),ALU=k.mat('#b9bbbd',{metalness:.55,roughness:.42});
 const on=[];k.screens.push(S=>{S=S&&S.lit?S:V12R0;cur=S;on.forEach(f=>f(S.lit,S))});
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(MY-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0);root.add(o);return o};

 /* ---------- case ---------- */
 prof([[1.4,84.3],[9.6,97.4],[12.4,98],[101.5,42.3],[235.4,30.4],[237,28.4],[235.6,12.4],[232.3,10.8],[225.5,.1],[14.1,.1],[12.6,1.6],[12.6,48],[1.8,81.3]],-257,514,BODY,.3);
 /* side plates: two bent strips of bare aluminium with screws */
 for(const x of [-260,257]){prof([[1.1,84.1],[9.6,97.8],[12.4,98.5],[102.3,42.4],[90.1,26.2],[1.8,81.3]],x,3,ALU,.25);prof([[102.6,42.3],[104.2,42.2],[235.5,30.7],[237.3,28.4],[236,12.4],[233.8,10.6],[95.9,22.6],[90.5,26.2]],x,3,ALU,.25)}
 const cross=(d=6.4,m=SCR)=>{const g=new T.Group;g.add(cy(d/2,.6,m,{top:d/2*.9}));for(const w of [[d*.6,d*.17],[d*.17,d*.6]])put(g,bx(w[0],w[1],.1,HOLE),0,0,.6);return g},hex=()=>{const g=new T.Group;g.add(cy(3.25,.5,SCR,{top:3}));put(g,rg(2.1,1.5,.15,NI2),0,0,.45);put(g,cy(1.35,.1,HOLE,{seg:6}),0,0,.5);return g};
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?260:-260),0,0),X=y=>r?MY-y:y-MY,g=k.face(root,r?'rear':'front',u(r?257:-257),0,0);for(const [y,h] of [[25.7,78.3],[76.5,46.4],[123.1,30.4],[212.8,22.5]])put(f,hex(),X(y),h);put(g,cross(6),X(20),24)}
 const bf=k.face(root,'bottom',0,u(.1),0);for(const x of [-204,204])for(const y of [39.2,200.5]){const g=new T.Group;g.add(cy(12.2,4.9,RUB,{top:11}));put(g,cy(8.6,.1,BLACK),0,0,4.9);put(bf,g,x,y-MY)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=8,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#dfe1e0';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#dfe1e0';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};

 const tex=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 const gt=tex(64,g=>{const q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64)});
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};

 /* ---------- the two sloping halves of the top. Y runs up the slope from the bend ---------- */
 const K=3.2308,at=(y,h,a)=>{const g=k.group(root,0,u(h),u(y-MY));g.rotation.x=a;return k.face(g,'top')},A1=Math.atan(55.2/88.3),A2=Math.atan(11.9/133.9),UF=at(101.5,42.3,A1),LF=at(101.5,42.3,A2),PX=x=>(x-840)/K,PY=y=>(365-y)/K,up=(o,x,y,z=0)=>put(UF,o,PX(x),PY(y),z),lo=(o,x,y,z=0)=>put(LF,o,PX(x),PY(y),z);
 {const o=bx(514,.5,.1,HOLE);put(UF,o,0,.1,.08)}
 const ORG='#e2703f',print=(f,w,h,cy0,draw)=>sheet(f,w,h,.12,g=>{g.translate(w/2,h/2+cy0);g.scale(1/K,1/K);g.translate(-840,-365);const t=(s,x,y,z=8.6,o)=>tx(g,s,x,y,z,o),box=(a,b,c,d,q=1.4)=>{g.lineWidth=q;g.strokeRect(a,b,c-a,d-b)},l=(a,b,y,w=1.4)=>g.fillRect(a,y-w/2,b-a,w),bar=(s,a,b,c,d,z=11,w)=>{g.fillRect(a,b,c-a,d-b);t(s,(a+c)/2,(b+d)/2,z,{c:'#17181a',w})};draw(g,{t,box,l,bar})},cy0);
 print(UF,512,104,53,(g,{t,box})=>{
  t('PHONES',127,34,8.6,{w:48});g.fillRect(156,33.3,30,1.3);g.beginPath();g.moveTo(191,30);g.lineTo(191,38);g.lineTo(219,38);g.fill();t('USB MEMORY',1201,33,8.6,{w:78});
  t('VALUE',1240.5,93,10,{w:44});t('AUDIO',1369.5,93.5,9.6,{w:37});box(1331,86,1408.5,101);t('LAYOUT',1370,167,9.6,{w:45});box(1331,159.5,1408.5,174.5);t('POSITIONER',1505.5,93,10,{w:83});t('Z',1589,136,9);
  [['1',1344,184],['2',1396,184],['3',1344,242],['4',1396,242]].forEach(a=>t(...a,9));t('EXIT',1215.5,242,9,{w:26});t('ENTER',1267,242,9,{w:38});
  t('PROCESSOR',1563.5,251,9,{w:71});g.lineWidth=1.5;g.beginPath();g.moveTo(1525,251);g.lineTo(1509,251);g.arcTo(1506,251,1506,254,3);g.lineTo(1506,293);g.arcTo(1506,296,1509,296,3);g.lineTo(1618,296);g.arcTo(1621.5,296,1621.5,293,3);g.lineTo(1621.5,254);g.arcTo(1621.5,251,1618,251,3);g.lineTo(1602,251);g.stroke();
  [['LINK',1525,23],['FAN',1551,19],['DC',1577,15],['AC',1602,14]].forEach(([n,x,w])=>t(n,x,288,8,{w}));t('CONTROL SURFACE',1406,336,10,{c:ORG,w:131});t('V-1200HDR',1555,334.5,14,{c:ORG,w:157});
  /* dots around the AUDIO knob */
  g.lineWidth=1.8;for(let i=0;i<11;i++){const a=(-150+30*i)*Math.PI/180;g.beginPath();g.moveTo(1370+Math.sin(a)*21,130-Math.cos(a)*21);g.lineTo(1370+Math.sin(a)*25,130-Math.cos(a)*25);g.stroke()}});
 /* gloss black fields under the keys */
 const field=(a,b,c,d)=>lo(rb((c-a)/K,(d-b)/K,.1,.3,GLOSS),(a+c)/2,(b+d)/2,.02);field(74,445,1125,526);field(1128,445,1244,740);field(1270,380,1388,485);field(1270,487,1396,760);field(1394.5,380,1634,760);
 print(LF,512,130,-66,(g,{t,box,l,bar})=>{
  t('AUX',588,454,11,{w:33});bar('PGM/A',74,532,1105,549,11,56);bar('PST/B',74,723,1105,740,11,50);for(let i=0;i<16;i++)t(i+1,i<8?104+61.7*i:638+61.95*(i-8),635,11);
  t('DELEGATION',1186.5,453,10,{w:87});t('COMPOSITION',1186.5,470,8.4,{w:70});l(1138,1149,470);l(1224,1235,470);[['1',1157,484],['2',1215,484],['3',1157,545],['4',1215,545],['1',1157,619],['2',1215,619],['1',1157,687],['2',1215,687]].forEach(a=>t(...a,8.4));t('AUX',1186.5,607,9,{w:25});l(1138,1172,607);l(1201,1235,607);t('USER',1186.5,675,9,{w:31});l(1138,1169,675);l(1204,1235,675);
  t('TRANSITION',1329,403.5,9.4,{w:71});box(1281,396,1377.5,411);t('M/E1',1300,427,9,{w:30});t('M/E2',1358,427,9,{w:31});t('NEXT TRANSITION',1329,499,8.8,{w:89});box(1281,492,1377.5,506.5);t('BKGD',1300,518,8.6,{w:33});t('COMPOSITION',1357.5,518,8,{w:62});t('TRANSITION TYPE',1329,567,8.8,{w:89});box(1281,559.5,1377.5,574);t('MIX',1299.5,586,8.6,{w:21});t('WIPE',1358,586,8.6,{w:29});
  bar('CUT',1279.5,725,1338,741.5,11,32);bar('AUTO',1349,725,1407.5,741.5,11,44);
  g.fillStyle='#8a8c8d';for(const [y,q] of [[391,-1],[750.5,1]]){g.beginPath();g.moveTo(1449.5,y-6.5*q);g.lineTo(1464.5,y-6.5*q);g.lineTo(1457,y+6.5*q);g.fill()}});

 /* ---------- the raised frame with the two touch screens ---------- */
 prof([[17.1,95.2],[18,96.8],[25.6,104.6],[27.4,104.8],[120.4,47.2],[122.9,45.2],[123.4,43.4],[121.6,40.7],[100,42.5]],-250.9,346.5,dk('#161719',.62,.12),.8);
 {const n=13.95,L=[[-160.6,'left',0],[5.3,'right',1]];for(const [x,,i] of L){const g=new T.Group;put(UF,rb(158,96.8,.14,2.4,BLACK),x,40.7,n+.02);g.add(rb(156.4,95,.2,1.6,GLOSS,.06));const c=document.createElement('canvas');c.width=1200;c.height=720;const x_=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(153.6),u(92.1)),new T.MeshBasicMaterial({map:t,toneMapped:false}));put(g,o,0,0,.28);put(UF,g,x,40.7,n+.1);k.part('lcd',g);
   if(!i){const w=new T.Group,q=flat(new T.PlaneGeometry(u(153.6),u(7.9)),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));w.add(q);put(UF,w,x,40.7-42.1,n+.5);k.part('xpd',w)}
   on.push((L,S)=>{x_.setTransform(1,0,0,1,0,0);x_.fillStyle='#000';x_.fillRect(0,0,1200,720);if(S.pw!==0&&S.M&&S.M[i])V12S.draw(x_,0,0,1200,720,S.M[i],[]);t.needsUpdate=true})}}

 /* ---------- keys ---------- */
 const mixc=(c,q)=>{const o=col(c);return o.lerp(col('#ffffff'),q)};
 /* large key: clear crystal cap over a white block, the whole key glows when lit */
 const big=(id,key,x,y,w,h=w)=>{const g=new T.Group;lo(rb(w+1,h+1,.12,.6,HOLE),x,y,.13);const cm=new T.MeshPhysicalMaterial({color:'#cfd3d6',roughness:.12,metalness:0,reflectivity:.4,transparent:true,opacity:.34,depthWrite:false}),cap=k.ext(P.shape(P.rr(w,h,2)),u(7.6),cm,u(2.4)),core=k.ext(P.shape(P.rr(w-3.2,h-3.2,1.4)),u(5.6),k.mat('#c9cccd',{roughness:.5,metalness:0}),u(.7)),fc=face(w-5,h-5,1.6);cap.castShadow=false;put(g,core,0,0,.2);put(g,cap,0,0,.2);put(g,fc,0,0,7.86);fc.material.transparent=true;fc.material.opacity=.94;
  const e=[P.holed(P.shape(P.rr(w-4.2,h-4.2,1.9)),[P.rr(w-5,h-5,1.6).reverse()],.05,k.mat('#f0f2f2',{roughness:.3,metalness:0}),0)];put(g,e[0],0,0,7.8);for(const [a,b,c,d] of [[0,h/2-1.1,4.4,.9],[0,1.1-h/2,4.4,.9],[w/2-1.1,0,.9,4.4],[1.1-w/2,0,.9,4.4]])put(g,bx(c,d,.6,k.mat('#f0f2f2',{roughness:.35,metalness:0})),a,b,5);
  lo(g,x,y,.13);k.part(id,g,{press:1});on.push((L,S)=>{const c=L[key],q=c?.45+.55*(S.dm??7)/7:1;core.material.color.copy(c?col(c).multiplyScalar(.6*q):col('#c9cccd').multiplyScalar(.36));cap.material.color.copy(c?col(c).multiplyScalar(.28):col('#cfd3d6').multiplyScalar(.6));cap.material.opacity=c?.55:.34;fc.material.color.copy(c?mixc(c,.05).multiplyScalar(q):col('#d3d6d7'))})};
 for(let i=0;i<16;i++){const x=i<8?103.5+62.35*i-.65*i:637+62.3*(i-8);big('aux','x'+i,x,488,16.4);big('pgm','g'+i,x,586,17.9,18.4);big('pst','s'+i,x,689,17.9,18.4)}big('cut','cut',1307.5,689,18.6);big('auto','auto',1378,689,18.6);
 const GR='#a4a6a8';
 /* small keys: a rounded bar cap in a black well */
 const sm=(put_,id,key,x,y,w,h,c0,z=.13)=>{const g=new T.Group;put_(rb(w+1.7,h+1.7,.1,1.8,HOLE),x,y,z);const m=k.mat(c0,{roughness:.32,metalness:0}),cap=k.ext(P.shape(P.rr(w,h,1.5)),u(3.4),m,u(1.1));g.add(cap);const hl=face(w-2.6,h*.42,.8);put(g,hl,0,0,3.44);hl.material.transparent=true;put_(g,x,y,z);k.part(id,g,{press:1});on.push((L,S)=>{const m=cap.material,c=L[key],q=c?.45+.55*(S.dm??7)/7:1;m.color.copy(c?col(c).multiplyScalar(.14*q):col(c0).multiplyScalar(c0==GR?.24:.1));if(m.emissive)m.emissive.copy(c?col(c).multiplyScalar(.6*q):col('#000'));hl.material.color.copy(c?mixc(c,.12).multiplyScalar(q):col(c0).lerp(col('#fff'),c0==GR?.1:.02));hl.material.opacity=c?.9:.6})};
 [['exit','exit',1215.5,264],['enter','enter',1267,264],['layout','y0',1344,206.5],['layout','y1',1396,206.5],['layout','y2',1344,264],['layout','y3',1396,264]].forEach(([i,q,x,y])=>sm(up,i,q,x,y,7.6,7.4,'#4a4c4f',.05));
 [['delc','dC1',1156.5,505],['delc','dC2',1214.5,505],['delc','dC3',1156.5,566],['delc','dC4',1214.5,566],['dela','dA1',1156.5,641],['dela','dA2',1214.5,641],['delu','dU1',1156.5,708],['delu','dU2',1214.5,708],['me','me0',1298.5,449],['me','me1',1357,449],['next','bk',1298.5,540],['next','cm',1356.5,540],['type','mix',1298.5,607],['type','wipe',1356.5,607]].forEach(([i,q,x,y])=>sm(lo,i,q,x,y,11,7.3,GR));

 /* ---------- knobs, stick, lights on the upper half ---------- */
 const la=(p,m,n=64)=>{const o=k.mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(u(a[0]),u(a[1]))),n),m);o.rotation.x=Math.PI/2;return o};
 {const g=new T.Group;g.add(la([[0,.1],[13.4,.1],[13.4,1.2],[13.1,1.6],[13.1,10.4],[12.3,11.8],[11.2,12],[0,12]],RUB));for(let i=0;i<72;i++){const a=i/72*Math.PI*2,o=bx(.6,.5,8.6,RUB);o.rotation.z=a;put(g,o,-Math.sin(a)*13.1,Math.cos(a)*13.1,1.6)}up(g,1240.5,168,.05);k.part('value',g,{turn:1,at:[0,0,u(12)]})}
 const knob=(id,x,y,r,h,mark)=>{const g=new T.Group;g.add(la([[0,.1],[r,.1],[r,1],[r*.93,1.4],[r*.84,h-1.2],[r*.78,h-.3],[r*.7,h],[0,h]],RUB));for(let i=0;i<20;i++){const a=i/20*Math.PI*2,o=bx(.5,.45,h*.62,RUB);o.rotation.z=a;put(g,o,-Math.sin(a)*r*.9,Math.cos(a)*r*.9,h*.12)}if(mark)put(g,flat(new T.PlaneGeometry(u(.8),u(2.6)),ink('#e6e8e7')),0,r*.5,h+.04);up(g,x,y,.05);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};knob('audio',1370,130,5.6,11.3,1);knob('zknob',1590,112,5.4,10.4,0);
 {const g=new T.Group;g.add(la([[0,.05],[17.5,.05],[17.2,1.3],[15.6,2],[14.2,2.2],[13.2,3.6],[11.3,4],[10.2,3.4],[0,3.4]],GLOSS));const w=new T.Group;w.add(la([[9.4,3.2],[8.6,5],[6,8],[5.2,10.4],[5.4,11.4],[0,11.5]],RUB));w.add(la([[0,10.9],[7.6,10.9],[8.3,11.6],[8.3,14.8],[7.6,15.6],[6,15.7],[5.2,15.2],[0,15]],RUB));for(let i=0;i<4;i++){const a=i*Math.PI/2,m=flat(new T.CircleGeometry(u(.5),3),ink('#5d6062'));m.rotation.z=a;put(w,m,Math.cos(a)*6.2,Math.sin(a)*6.2,15.75)}g.add(w);up(g,1505,165,.04);k.part('stick',g)}
 [['link',1524],['fan',1549.5],['dc',1575],['ac',1600.5]].forEach(([id,x],i)=>{const g=new T.Group;g.add(rb(2.9,6.6,.1,.5,HOLE));const o=P.flat(rb(2.3,5.9,.5,.4,ink('#54575a')));put(g,o,0,0,.1);up(g,x,269,.06);k.part('lamps',g);on.push((L,S)=>o.material.color.copy(col(S.pw!==0&&(i==0||i==3)?'#12e23c':'#54575a')))});

 /* ---------- video fader ---------- */
 {const g=new T.Group,q=(a,b,z)=>[[-a,-b,z],[a,-b,z],[a,b,z],[-a,b,z]],Y0=-((212.7+115)/2-101.5),box=(l0,l1,m)=>{const v=[],Q=(a,b,c,d)=>[a,b,c,a,c,d].forEach(p=>v.push(...p.map(u)));for(let i=0;i<4;i++){const j=(i+1)%4;Q(l0[i],l0[j],l1[j],l1[i])}Q(...l1);const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;return o},FR=dk('#141517',.55,.16);
  g.add(box(q(28,48.9,0),q(28,48.9,3),FR));g.add(box(q(28,48.9,3),q(23.9,40.3,9.6),FR));put(LF,g,212,Y0,.12);
  /* dome in two halves with the slot between them */
  const n=26,Z=t=>13.4*Math.max(0,1-(2*t-1)**2),half=e=>{const v=[],pt=i=>{const t=i/n,y=35-70*t,z=Z(t),w=17.7-.36*z;return [[e*w,y,z],[e*2.6,y,z],[e*17.7,y,0],[e*2.6,y,0]]},qd=(a,b,c,d)=>{(e>0?[a,b,c,a,c,d]:[a,c,b,a,d,c]).forEach(p=>v.push(...p.map(u)))};for(let i=0;i<n;i++){const A=pt(i),B=pt(i+1);qd(A[0],A[1],B[1],B[0]);qd(A[2],A[0],B[0],B[2]);qd(A[1],A[3],B[3],B[1])}const G=new T.BufferGeometry;G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.computeVertexNormals();const m=dk('#141517',.85,.07);m.side=T.DoubleSide;const o=new T.Mesh(G,m);o.castShadow=o.receiveShadow=true;return o},h=new T.Group;h.add(half(-1),half(1));put(h,rb(5.2,70,.06,.2,HOLE),0,0,0);put(LF,h,212,Y0-1.8,9.75)}
 const arm=new T.Group,R=76;arm.position.set(u(212),u(10.2),u(162.4-MY));root.add(arm);
 {const lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),56),m);o.rotation.z=-Math.PI/2;return o},hd=new T.Group,AL=k.mat('#c0c2c4',{roughness:.34,metalness:.8,side:T.DoubleSide});for(const q of [-1,1])hd.add(lt([[0,2],[6.6,2],[7,2.4],[7,26.9],[6.5,27.4],[0,27.4]].map(([r,x])=>[r,q*x]),AL));hd.add(lt([[0,-2],[5.4,-2],[5.4,2],[0,2]],RUB));hd.position.y=u(R);const st=k.box(u(3.2),u(40),u(8),RUB);st.position.y=u(R-22);const w=new T.Group;w.add(hd,st);arm.add(w);k.part('fader',w,{at:[0,u(R),0]})}
 on.push((L,S)=>arm.rotation.x=.4-.8*(S.fd||0));

 /* ---------- rear lip: a strip at a right angle to the upper half ---------- */
 const RL=(()=>{const g=k.group(root,0,u(90.95),u(5.35-MY));g.rotation.x=-(Math.PI/2-A1)+Math.PI/2;return k.face(g,'right')})(),rx=p=>(p-840)/K;
 {const g=new T.Group;put(RL,rb(14.4,7.4,.1,.4,HOLE),rx(480),0,.02);g.add(P.fr(13.2,5.9,.9,.4,.4,CHR));put(g,rb(11.2,2.1,.8,.2,k.mat('#1a1b1c')),0,.9,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.3,.1);put(RL,g,rx(480),0,.05);k.part('usbm',g);for(const x of [434,524])put(RL,cross(5),rx(x),.6,.05)}
 {const g=new T.Group;g.add(la([[0,.1],[5.5,.1],[5.4,1.2],[5,8],[4.6,9.6],[4,10],[0,10]],RUB));put(g,flat(new T.PlaneGeometry(u(.8),u(3)),ink('#e6e8e7')),0,2.9,10.05);put(RL,g,rx(1474),0,.05);k.part('phvol',g,{turn:1,at:[0,0,u(10)]})}
 {const g=new T.Group;g.add(rg(5.4,3.6,1.2,CHR));put(g,cy(3.6,.2,HOLE),0,0,.1);put(g,rg(3.6,3.2,.8,NI2),0,0,.1);put(RL,g,rx(1551),0,.05);k.part('phones',g)}
 /* the black sloping band under the lip */
 {const g=k.group(root,0,u(64.65),u(7.2-MY)),a=Math.atan(10.8/33.3);g.rotation.x=-a;const f=k.face(g,'right');put(f,rb(513.4,33.6,.12,.2,BLACK),0,0,.02);for(const x of [67,583,1097,1612])put(f,cross(5.4),rx(x),9.4,.14)}

 /* ---------- rear panel ---------- */
 const RF=k.face(root,'right',0,0,u(12.6-MY)),RY=p=>(336-p)/K,rp=(o,x,y,z=.03)=>put(RF,o,rx(x),RY(y),z);
 sheet(RF,512,48,.06,g=>{g.translate(256,48);g.scale(1/K,1/K);g.translate(-840,-336);const t=(s,x,y,z=8,o)=>tx(g,s,x,y,z,o),l=(a,b,y)=>g.fillRect(a,y-.6,b-a,1.2);
  t('CAN ICES-3 (B)/NMB-3 (B)',99,236.5,5.6,{w:104});t('SER. NO.',64,256,5.6,{w:34});g.lineWidth=.8;g.strokeRect(47,262,78,22);t('MODEL',64,301,6,{w:33});t('V-1200HDR',115,300.5,8,{w:60});t('MADE IN JAPAN',82,313,6,{w:69});t('Roland Corporation',101.5,325,7.4,{w:109});
  t('POWER',306,263,8,{w:42});t('DC IN',418,217,8,{w:31});l(340,398,220);l(438,496,220);t('USE ROLAND PSB-7U',377,228.5,6.4,{w:74});t('ADAPTOR ONLY',377,237,6.4,{w:56});t('9-16V',459,229,6.4,{w:23});
  g.lineWidth=1;g.beginPath();g.arc(420,319,11,0,7);g.stroke();[[-6,-1],[-3,5],[3,5],[6,-1]].forEach(([x,y])=>{g.beginPath();g.arc(420+x,319+y,1.6,0,7);g.stroke()});[['1',404,320],['2',410,332],['3',431,332],['4',435,311]].forEach(([n,x,y])=>t(n,x,y,6));g.strokeRect(443,313,36,9);g.strokeRect(443,322,36,9);g.strokeRect(466,313,13,18);t('pin 1',454.5,317.5,5.6);t('pin 4',454.5,326.5,5.6);t('–',472.5,317,6);t('+',472.5,326.5,6);
  t('USB',626,251,8,{w:23});t('LAN',703,251,8,{w:23});t('HDMI IN 2',793,251,8,{w:51});t('HDMI IN 1',875,251,8,{w:49});t('HDMI OUT',958,251,8,{w:53});
  g.lineWidth=1.1;for(const [a,b,c,d] of [[1025,306,1025,313],[1018,313,1032,313],[1021,313,1018,318],[1026,313,1023,318],[1031,313,1028,318]]){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
  /* padlock beside the security slot */
  g.fillRect(218,248,9,8);g.beginPath();g.arc(222.5,247,3,Math.PI,0);g.stroke()},24);
 {const g=new T.Group;g.add(rb(3,8,.2,1.4,HOLE));put(g,P.holed(P.shape(P.rr(3.8,8.8,1.8)),[P.rr(3,8,1.45).reverse()],.12,k.mat('#3a3c3e',{roughness:.5}),0),0,0,.02);rp(g,191,247);k.part('lock',g)}
 {const g=new T.Group;g.add(rb(9.4,14,.9,.6,SCR,.2));const o=k.ext(P.shape(P.rr(7.6,12,.4)),u(1.8),RUB,u(.4));o.rotation.x=.1;put(g,o,0,0,.4);rp(g,306.5,294);k.part('power',g,{press:1})}rp(cross(5.6),266,297);
 {const g=new T.Group;g.add(rb(10,11.6,.4,.5,SCR,.1));put(g,rg(3.4,2.7,.5,NI2),0,0,.4);put(g,cy(2.7,.15,HOLE),0,0,.42);put(g,cy(.75,1,CHR,{top:.5}),0,0,.5);rp(g,378.5,292);k.part('dcin',g)}
 {const g=P.xlr('m4');rp(g,462.5,270);k.part('xlr',g)}
 {const g=new T.Group;g.add(rb(9.6,24,.5,.5,SCR,.12));put(g,cross(5.6),.6,0,.5);put(g,rb(9,1.6,3.4,.7,RUB,.3),-3.6,.2,.2);rp(g,558,298);k.part('hook',g)}
 {const g=new T.Group;g.add(rb(12.8,13.2,.12,.4,HOLE));g.add(P.holed(P.shape([[-5.4,5.6],[-3.6,7],[3.6,7],[5.4,5.6],[5.4,-5.6],[-5.4,-5.6]].map(([x,y])=>[x,y*.88])),[[[-4.4,-4.2],[4.4,-4.2],[4.4,4],[3,5],[-3,5],[-4.4,4]]],1.2,CHR,.15));g.add(rb(8.8,8.6,.3,.2,HOLE));put(g,rb(5.4,3.4,1,.3,k.mat('#e6e6e2',{roughness:.5})),0,0,.2);for(const y of [-1.9,1.9])for(const x of [-1.4,1.4])put(g,bx(.9,.2,.9,P.GOLD),x,y,.3);rp(g,627,295);k.part('usbb',g);rp(cross(4.8),625,268)}
 {const g=P.rj45(false);g.scale.set(.84,1.16,1);const w=new T.Group;w.add(g);rp(w,703,291);k.part('lan',w)}
 for(const [id,x] of [['hin',793],['hin',875],['hout',958]]){const g=P.hdmi();rp(g,x,298);k.part(id,g);rp(cross(4.8),x,273)}
 {const g=new T.Group;g.add(cy(3.4,.4,NI2));put(g,cy(2.9,1.6,NI,{top:2.6}),0,0,.4);for(const w of [[3.4,.8],[.8,3.4]])put(g,bx(w[0],w[1],.1,HOLE),0,0,2);rp(g,1025,297);k.part('gnd',g)}
 P.backlight(root);P.finish(root);
}
/* what the model shows until the practice panel has started: off */
const V12R0={pw:0,lit:{},dm:7,M:[],fd:0};
