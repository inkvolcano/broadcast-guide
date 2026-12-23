/* Roland V-1HD+ in 3D. All numbers are millimetres. Scale: 1/30 unit per mm, so 313 x 113 x 49 mm for the case (316 x 121 x 65 mm with knobs, feet and connectors).
   Positions were measured in the scale drawing on page 67 of the Reference Manual (3.891 px per mm); labels, side openings and finish from Roland's product photos.
   X = from the left edge (0 to 313), Y = from the rear edge towards you (0 to 113), H = height above the bottom plate. */
function buildV1HDP(k){
 const s=1/30,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,XC=156.5,YC=56.5,root=k.group(null,0,-.55,0);let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#1a1a1b',.8,.08),BODY2=dk('#111113',.62,.13),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#161617',.55,.2),KNOB=dk('#141415',.85,.05),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR;
 const on=[];k.screens.push(S=>{cur=S;const L=V1P.lights(S);on.forEach(f=>f(L,S))});const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 const prof=(pts,x0,w,m,b=.4)=>{const sh=new T.Shape(pts.map(([y,h])=>new T.Vector2(u(YC-y),u(h)))),o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-XC);root.add(o);return o};

 /* ---------- case: the lid starts just in front of the rear wall and ends in a step on the front ---------- */
 prof([[0,.6],[0,43.2],[1.3,43.4],[1.3,45.6],[1.8,46.1],[14.2,49],[15.6,49.2],[17.2,48.9],[108.6,35.7],[110.4,35.3],[111.7,34.6],[112.6,33.5],[113,32.2],[112.9,31],[110.6,15.4],[109.5,15.4],[107.2,.8],[106.5,0],[.6,0]],0,313,BODY,.25);
 const slot=(f,x,y,w,h,a=0)=>{const o=rb(w,h,.12,Math.min(w,h)/2,HOLE);o.rotation.z=a;put(f,o,x,y,0);return o},V=(f,x,y,w,h,a,at)=>{const g=new T.Group;g.add(rb(w,h,.12,Math.min(w,h)/2,HOLE));g.rotation.z=a;put(f,g,x,y,0);k.part('vents',g,at?{at:[0,0,0]}:undefined)};
 const L=k.face(root,'front',u(-XC),0,0),R=k.face(root,'rear',u(XC),0,0),LX=y=>y-YC,RX=y=>YC-y;
 for(let i=0;i<17;i++)V(R,RX(96.6-4.97*i),26.4+.71*i,2.1,8.1,.142);for(let i=0;i<16;i++)V(R,RX(92.5-4.97*i),14.8+.71*i,2.1,8.1,.142);for(let i=0;i<10;i++)V(L,LX(52+4.97*i),32.7-.71*i,2.1,8.1,-.142);
 for(const [f,X] of [[L,LX],[R,RX]]){for(const h of [36,9.3])slot(f,X(2),h,2.2,1.6);for(const y of [1.4,105.4])put(f,rb(1.4,1.4,.12,.1,HOLE),X(y),1.8,0)}
 /* front: three screws with a hexagon socket and a row of openings */
 const ff=k.group(root,0,u(23.6),u(111.8-YC)),fl=k.face(ff,'left');ff.rotation.x=.139;for(const x of [17,156.5,296]){const g=new T.Group;g.add(cy(2.7,1.1,k.mat('#2a2c2e',{metalness:.6,roughness:.35}),{top:2.2}));put(g,cy(1.1,.05,HOLE,{seg:6}),0,0,1.1);put(fl,g,x-XC,-3.9,0)}
 const gr=k.group(root,0,u(7.6),u(108.3-YC)),gf=k.face(gr,'left');gr.rotation.x=.155;for(let i=0;i<56;i++)V(gf,18-XC+i*277/55,0,2,7.2,0);
 /* feet */
 const bf=k.face(root,'bottom');for(const x of [21.6,291.4])for(const y of [18,89.8]){const g=new T.Group,cup=k.mesh(new T.LatheGeometry([[0,0],[10,0],[10,3.3],[9.4,3.9],[0,3.9]].map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),RUB);cup.rotation.x=Math.PI/2;g.add(cup);put(bf,g,x-XC,y-YC,0)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cx0=0,cy0=0)=>{const q=10,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,cx0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#d3d5d5';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#d3d5d5';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};

 /* ---------- top panel ---------- */
 const tilt=.1435,CO=Math.cos(tilt),top=k.group(root,0,u(43.25),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-XC,(YC-y)/CO,z);
 /* X, Y = pixel in the product photo of the top, 1680 px wide */
 const X=p=>(p-4)/5.342,Y=p=>(p-37)/5.32,OR='#e8813a';
 sheet(tf,313,96/CO,.03,g=>{g.scale(1,1/CO);g.translate(0,-15.5);const t=(s,x,y,h=1.95,o)=>tx(g,s,X(x),Y(y),h,o),l=(...p)=>{g.beginPath();g.moveTo(X(p[0]),Y(p[1]));for(let i=2;i<p.length;i+=2){if(i+2<p.length)g.arcTo(X(p[i]),Y(p[i+1]),X(p[i+2]),Y(p[i+3]),1);else g.lineTo(X(p[i]),Y(p[i+1]))}g.stroke()},dot=(x,y,r=.5)=>{g.beginPath();g.arc(X(x),Y(y),r,0,7);g.fill()};g.lineWidth=.32;
  t('HD VIDEO SWITCHER',1493,146,2.7,{a:'right',w:42.3});t('V-1HD',1572,141,4.5,{w:20.6});g.fillRect(X(1627),Y(131)-.5,3.4,1);g.fillRect(X(1627)+1.2,Y(131)-1.7,1,3.4);
  l(279,303,279,166,630,166);l(647,303,647,166,1416,166);l(523,577,523,318,1416,318);l(402,560,402,448,505,448);l(427,187,488,187);l(555,187,614,187);l(626,373,639,373,639,506,626,506);l(121,466,121,448,345,448,345,443);l(233,448,233,466);l(748,229,835,229);l(903,229,952,229);l(1021,229,1070,229);l(1138,229,1187,229);l(1446,248,1457,248);l(1446,487,1457,487);
  g.strokeStyle=OR;l(60,580,60,318,115,318);l(242,318,505,318);g.strokeStyle='#d3d5d5';t('AUDIO MIXER',178,318,2.3,{c:OR,w:21.4});
  t('VALUE',120,277);t('(PUSH) ENTER',120,292,1.75);t('MENU',232,277);t('BLACK',308,287,1.8);t('WHITE',381,287,1.8);t('OUTPUT FADE',345,300);t('USER',530,184);t('DSK PVW',457,277);t('DSK ON',585,277);
  t('MODE',713,184);t('HDCP',787,184,1.75,{a:'left'});['1/5','2/6','3/7','4/8'].forEach((n,i)=>t(n,868+117.7*i,183));t('STILL IMAGE',686,277,1.8,{a:'left'});t('MEMORY 1-4',787,277,1.8,{a:'left'});t('PinP SOURCE',686,300,1.8,{a:'left'});t('MEMORY 5-8',787,300,1.8,{a:'left'});t('TRANSITION',1361,183);t('MIX',1333,277,1.8,{a:'left'});t('WIPE',1381,277,1.8,{a:'left'});
  t('GAIN 1',120,422);t('GAIN 2',233,422);t('+48V',147,437,1.75,{a:'left'});t('+48V',259,437,1.75,{a:'left'});t('SETUP',345,422);t('(LINK)',345,437,1.75);t('LIMITER',457,422);t('SIG/PEAK',424,458,1.75,{a:'left'});t('AUDIO IN 1',122,556);t('AUDIO IN 2',234,556);t('LINE IN',345,556);t('MAIN',457,556);
  t('CONTROL 1',585,422);t('(CONTROL 3)',585,437,1.75);t('CONTROL 2',585,556);t('(CONTROL 4)',585,570,1.75);t('SPLIT',713,422);t('PinP',713,556);t('A',778,369,3.7);t('PGM',778,390);t('B',778,506,3.7);t('PST',778,527);for(let i=0;i<4;i++)t(String(i+1),868+117.4*i,439,2.3);t('CUT',1359,431);t('AUTO',1359,564);
  for(const x of [98,143,210,256])dot(x,411);for(const x of [99,144,211,256,323,368,435,480])dot(x,545);g.fillStyle=OR;for(const x of [165,277,389,501])dot(x,497,.55);g.fillStyle='#d3d5d5';
  /* scale around OUTPUT FADE */
  const cx=63.5,cy=36.8,r=8.4;g.lineWidth=.32;g.beginPath();g.arc(cx,cy,r,Math.PI*.9,Math.PI*2.1);g.stroke();g.fillRect(cx-.6,cy-r-1.1,1.2,2);for(const q of [-1,1]){const a=q<0?Math.PI*.9:Math.PI*.1,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;g.save();g.translate(x,y);g.rotate(q*.38);g.beginPath();g.moveTo(-.85,-.6);g.lineTo(.85,-.6);g.lineTo(0,1.5);g.fill();g.restore()}
  g.lineWidth=.25;g.strokeRect(X(313),Y(272)-.85,2.4,1.7);g.fillRect(X(362),Y(272)-.85,2.6,1.7)},0,(YC-63.5)/CO);

 /* a lit key: dark well, soft cap, glowing face. key = name in V1P.lights */
 const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
 const keycap=(id,key,x,y,w,h,o={})=>{const [fw,fh]=o.f||[w+1.9,h+1.9],R=o.r||1.9,well=new T.Group,g=new T.Group;put(well,rb(fw+.5,fh+.5,.16,R+1.1,k.mat('#2b2d2f',{roughness:.4,metalness:.3})),0,0,0);put(well,rb(fw-.3,fh-.3,.2,R+.8,GLOSS),0,0,.02);tp(well,x,y);
  const cap=k.ext(P.shape(P.rr(w,h,R)),u(1.65),k.mat('#a6a9aa',{roughness:.35,metalness:0}),u(.5));put(g,cap,0,0,.1);const fc=face(w-1.3,h-1.3,R-.45);put(g,fc,0,0,1.78);tp(g,x,y);k.part(id,g,{press:1});on.push((L,S)=>{const c=col(lit(L[key],S));fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.3)})};
 const sm=(id,key,x,y)=>keycap(id,key,x,y,8.8,8.8),BX=[161.4,183.5,205.5,227.4];
 for(let i=0;i<4;i++){const n=i+1;sm('small','m'+n,BX[i],36.5);for(const [r,y] of [['a',63.5],['b',88.2]])keycap('xp'+r,r+n,BX[i],y,17,14.5,{f:[19.6,16.2],r:2.4})}
 keycap('cut','cut',253.4,63.5,14.5,14.5,{f:[16.8,16.2],r:2.4});keycap('auto','auto',253.4,88.2,14.5,14.5,{f:[16.8,16.2],r:2.4});
 for(const [id,key,x,y] of [['menub','menu',42.7,36.5],['dskpvw','dpvw',84.6,36.5],['dskon','dpgm',108.5,36.5],['mode','mode',132.6,36.5],['trans','trans',253.4,36.5],['setup','setup',63.5,63.5],['lim','lim',84.6,63.5],['split','split',132.6,63.5],['pip','pip',132.6,88.2]])sm(id,key,x,y);
 /* small lights */
 const led=(id,key,x,y)=>{const g=new T.Group;g.add(cy(1.25,.14,HOLE));const o=flat(new T.CylinderGeometry(u(.95),u(1.02),u(.4),20),ink('#9da0a2'));o.rotation.x=Math.PI/2;put(g,o,0,0,.25);tp(g,x,y);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 for(const [id,key,x,y] of [['userl','l_user',92.5,28.3],['hdcpl','l_hdcp',144.4,28.3],['fadeled','l_blk',55.5,44.5],['fadeled','l_wht',71.4,44.5],['modeled','l_still',125.4,45.5],['modeled','l_pinp',125.4,49.9],['modeled','l_mem1',144.4,45.5],['modeled','l_mem5',144.4,49.9],['tled','l_mix',246.5,45.5],['tled','l_wipe',255.5,45.5],['fled','l_a',267.5,40.1],['fled','l_b',267.5,84.6],['p48','l_48a',24.7,75.3],['p48','l_48b',45.7,75.3],['sig','sig',15.5,79.2],['sig','sig',36.5,79.2],['sig','sig',57.6,79.2],['sigm','sig',76.6,79.2]])led(id,key,x,y);
 /* tapered rubber knobs */
 const knob=(id,x,y,h,mark,kk)=>{tp(rg(6.9,6.2,.12,BODY2),x,y,.01);const g=new T.Group,p=[[0,.2],[5.95,.2],[6,1],[5.85,3],[5.2,h-1.1],[4.95,h-.35],[4.5,h],[0,h]].map(q=>new T.Vector2(u(q[0]),u(q[1]))),b=k.mesh(new T.LatheGeometry(p,48),KNOB);b.rotation.x=Math.PI/2;g.add(b);
  if(mark){const w=ink('#e6e8e7');put(g,flat(new T.PlaneGeometry(u(.8),u(2.9)),w),0,3.2,h+.03);const q=flat(new T.PlaneGeometry(u(.8),u(h-1.6)),w);q.material.side=T.DoubleSide;q.rotation.x=-Math.PI/2-.075;put(g,q,0,5.63,h/2+.1);const e=flat(new T.PlaneGeometry(u(.8),u(.75)),w);e.rotation.x=-.75;put(g,e,0,4.82,h-.2)}
  tp(g,x,y);k.part(id,g,{turn:1,at:[0,0,u(h)]});if(kk)on.push((L,S)=>g.rotation.z=-(S.kn?.[kk]??(/^g/.test(kk)?-150:76))*Math.PI/180);return g};
 const fd=knob('fade',63.5,36.8,12.8,1);on.push((L,S)=>fd.rotation.z=-(S.fd||0)*2.4);knob('value',21.6,36.8,12.8);knob('gain',21.6,63.5,12.8,1,'g1');knob('gain',42.7,63.5,12.8,1,'g2');knob('ain12',21.6,88.2,12.8,1,'k1');knob('ain12',42.7,88.2,12.8,1,'k2');knob('line',63.5,88.2,12.8,1,'kl');knob('main',84.6,88.2,12.8,1,'km');knob('ctl1',108.5,63.5,12.8);knob('ctl2',108.5,88.2,12.8);
 /* video fader */
 const pf=new T.Group,sl=P.rr(4.8,53.5,.3).reverse();pf.add(rb(20,75.4,.1,1.8,BODY2));put(pf,P.holed(P.shape(P.rr(19.4,74.8,1)),[sl],1,dk('#131315',.6,.15),.15),0,0,.05);put(pf,rb(4.8,53.5,.1,.3,dk('#0d0604',.95,.02)),0,0,.08);tp(pf,282.5,62.5);
 const bar=new T.Group,hd=new T.Group,lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.z=-Math.PI/2;return o};
 for(const q of [-1,1]){hd.add(lt([[3.45,14.1],[5,14.1],[5.45,13.7],[5.75,2.1],[0,2.1]].map(([r,x])=>[r,q*x]),k.mat('#c9cbcd',{roughness:.3,metalness:.85,side:T.DoubleSide})));const en=k.face(hd,q>0?'rear':'front',u(q*11.6),0,0);en.add(cy(3.45,.1,HOLE));put(en,rg(3.55,3.2,2.5,BODY2));put(en,P.cross(2.6),0,0,.1)}
 hd.add(lt([[0,-2.1],[5.8,-2.1],[5.8,2.1],[0,2.1]],RUB));put(bar,hd,0,0,10.2);const stem=pl([[-2.1,-1],[2.1,-1],[2.1,9.2],[-2.1,9.2]],9.2,RUB,.3);stem.rotation.x=Math.PI/2;put(bar,stem,0,4.6,0);tp(bar,282.5,38.5);k.part('fader',bar,{at:[0,0,u(12)]});on.push((L,S)=>bar.position.y=u((YC-(38.5+48*(S.f||0)))/CO));

 /* ---------- sloping back edge with 14 vents ---------- */
 const sg=k.group(root,0,u(47.55),u(7.4-YC));sg.rotation.x=-.21;const sf=k.face(sg,'top');for(let i=0;i<7;i++)for(const p of [67,1178])V(sf,X(p+27+64*i)-XC,1.4,10,1.8,0,1);

 /* ---------- rear. px = pixel in the photo of the rear, 1680 px wide ---------- */
 const rf=k.face(root,'right',0,0,u(-YC)),rp=(o,x,h,z=0)=>put(rf,o,XC-x,h,z),RP=p=>(1681.5-p)/5.365,RH=p=>(326.5-p)/5.33;
 sheet(rf,311,44,.04,g=>{g.translate(155.5,44);const x=p=>XC-RP(p),y=p=>-RH(p),t=(s,a,b,h=1.75,o)=>tx(g,s,x(a),y(b),h,o),l=(a,b,c)=>{g.beginPath();g.moveTo(x(a),y(c));g.lineTo(x(b),y(c));g.stroke()};g.lineWidth=.28;
  t('RS-232',237,195);t('TALLY',430,194);t('DC IN 12-17V',146,205);t('(PSB-7U)',146,310);t('ON',222,246);t('OFF',264,246);t('POWER',243,310);t('USB MEMORY',350,310);t('USB',458,310);t('(MENU)',582,300,1.6);t('(SCALER)',819,300,1.6);t('OUTPUT',641,311);t('INPUT',996,311);l(541,608,311);l(673,742,311);l(777,970,311);l(1022,1215,311);t('LINE IN',1092,201);l(1026,1066,201);l(1119,1160,201);t('R',1055,121);t('L',1130,121);t('PHANTOM',1325,115,1.6);t('[+48V/14mA]',1325,126,1.6);t('“See Owner’s Manual/',1428,115,1.6);t('Voir cahier d’instructions”',1440,126,1.6);t('AUDIO OUT',1601,125);t('L',1646,206);t('R',1646,299);t('AUDIO IN 2',1324,310);t('AUDIO IN 1',1474,310);
  for(const p of [238,248]){g.beginPath();g.arc(x(p),y(246),.45,0,7);g.fill()}
  [['2',613],['1',732],['4',850,1],['3',968,1],['2',1086,1],['1',1204,1]].forEach(([n,p,f])=>{g.lineWidth=.3;g.beginPath();g.roundRect(x(p)-1.9,y(242)-1.9,3.8,3.8,.4);f?g.fill():g.stroke();tx(g,n,x(p),y(242),2.3,{c:f?'#1b1c1e':'#d3d5d5'})});
  g.lineWidth=.25;for(const p of [124,169]){g.beginPath();g.arc(x(p),y(221),1.05,0,7);g.moveTo(x(p)-.6,y(221));g.lineTo(x(p)+.6,y(221));if(p==169){g.moveTo(x(p),y(221)-.6);g.lineTo(x(p),y(221)+.6)}g.stroke()}g.beginPath();g.arc(x(147),y(221),1.05,.7,5.6);g.moveTo(x(124)+1.05,y(221));g.lineTo(x(147),y(221));g.moveTo(x(147)+1.05,y(221));g.lineTo(x(169)-1.05,y(221));g.stroke();g.beginPath();g.arc(x(147),y(221),.4,0,7);g.fill();
  g.beginPath();g.moveTo(x(92),y(162));g.lineTo(x(86),y(162));g.lineTo(x(86),y(181));g.moveTo(x(74),y(181));g.lineTo(x(95),y(181));for(const a of [76,85,94]){g.moveTo(x(a),y(181));g.lineTo(x(a-3),y(187))}g.stroke()},0,22);
 [94.6,116.7,138.5,160.6,182.5,204.6].forEach((x,i)=>{const g=new T.Group;put(g,P.hdmi(),0,0,-.25);rp(g,x,10);k.part(i<3?'in13':i<4?'in4':i<5?'out1':'out2',g);rp(P.cross(2.7),x,18.9)});
 for(const x of [83.5,105.4,127.5,149.6,171.4,193.5,217.4,236.5])rp(rb(2,10,.12,1,HOLE),x,12.1);for(const l of [[127.5,132.4,137.5,142.6],[157.5,162.4,167.6,172.7,177.6],[192.5,197.6,202.5,207.7]])for(const x of l){const g=new T.Group;g.add(rb(2,10,.12,1,HOLE));rp(g,x,29.6);k.part('vents',g)}
 for(const [a,b] of [[97,116],[840,116],[1092,122],[1541,118],[686,165],[877,192],[1207,171],[1272,171],[1422,173],[1378,278],[1527,278],[349,239],[456,217]])rp(P.cross(/^(97|840|1541)$/.test(a)?3.2:2.8),RP(a),RH(b));
 for(const [x,c] of [[116.4,'#b5231d'],[102.3,'#d9d9d2']]){const g=new T.Group;g.add(cy(5.5,.5,GLOSS));put(g,rg(5.4,4.9,.7,CHR));put(g,rg(4.15,3.45,7.6,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.35,1.75,7.2,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,6.6,P.NI),0,0,.6);rp(g,x,31.1);k.part('linein',g,{at:[0,0,u(8)]})}
 for(const x of [38.5,66.6]){const g=P.xlr('f3');rp(g,x,19);k.part('xlr',g)}
 for(const h of [11,28.3]){const g=new T.Group;g.add(rg(7.5,4.4,.5,CHR));put(g,cy(6.9,.12,k.mat('#55585a',{metalness:.7,roughness:.4}),{seg:6}),0,0,.5);put(g,cy(6.6,2,CHR,{seg:6}),0,0,.6);put(g,rg(5.4,4.4,.1,k.mat('#3c3f41',{metalness:.7,roughness:.4})),0,0,2.6);for(let i=0;i<6;i++)put(g,rg(4.5,3.3,.55,i%2?P.NI:CHR),0,0,2.5+i*.8);put(g,rg(4.3,3.2,4.9,P.NI),0,0,2.4);put(g,cy(3.25,.2,HOLE),0,0,2.55);rp(g,15.2,h);k.part('aout',g,{at:[0,0,u(7)]})}
 {const g=P.de9();rp(g,232.6,32.9);k.part('tally',g)}
 /* RS-232: the male version, nine pins in an open shell */
 {const d=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]},g=new T.Group;g.add(P.holed(P.shape(d(20,11.6,2,2.6)),[d(17.9,9.5,1.8,2).reverse()],6,CHR,.3));g.add(pl(d(18,9.6,1.8,2),1.4,k.mat('#141414',{roughness:.6})));
  for(let i=0;i<9;i++)put(g,cy(.5,4,P.GOLD,{seg:14,top:.3}),i<5?-5.5+i*2.75:-4.12+(i-5)*2.75,i<5?1.5:-1.4,1.4);for(const a of [-1,1]){put(g,cy(2.9,2.6,P.NI2||P.NI,{seg:6}),a*12.45,0,0);put(g,rg(2.3,1.35,1.5,CHR),a*12.45,0,2.6);put(g,cy(1.35,.2,HOLE),a*12.45,0,3.2)}rp(g,268.3,32.9);k.part('rs232',g)}
 {const g=new T.Group;g.add(rb(14.4,6.6,.1,.6,HOLE));g.add(P.fr(14,6.2,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.6,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.55,.1);for(const x of [-3.4,3.4])for(const y of [-2.5,2.5])put(g,bx(2.2,.5,.9,P.NI),x,y,.1);rp(g,247.5,10.8);k.part('usbm',g)}
 {const g=new T.Group,o=[[-5.15,-4.85],[5.15,-4.85],[5.15,2.6],[3.1,4.85],[-3.1,4.85],[-5.15,2.6]],q=o.map(p=>p.map(v=>v*.86));g.add(pl(o,.08,HOLE));g.add(P.holed(P.shape(o),[q.slice().reverse()],1,CHR,.12));put(g,rb(5.6,3.2,.8,.2,k.mat('#2a2c2e')),0,-.1,.1);for(const x of [-1.3,1.3])for(const y of [-1.75,1.55])put(g,bx(1.1,.15,.75,P.GOLD),x,y,.1);rp(g,227.5,12.1);k.part('usb',g)}
 {const g=new T.Group;g.add(rb(6.4,4.4,.12,.3,HOLE));const nb=new T.Group;nb.add(rb(2.6,3.7,1.4,.25,k.mat('#17181a',{roughness:.5})));for(const x of [-.6,0,.6])put(nb,bx(.2,3.6,.12,k.mat('#3a3d3f')),x,0,1.36);g.add(nb);rp(g,267.5,11.6);k.part('power',g);on.push((L,S)=>nb.position.x=u(S.pw===0?1.5:-1.5))}
 {const g=new T.Group;g.add(P.fr(9.5,11.5,.6,.7,.5,GLOSS));g.add(rb(8.2,10.2,.1,.3,HOLE));put(g,cy(3.2,.25,k.mat('#17181a')),0,.6,.1);put(g,rg(3.2,2.5,.4,P.NI2||P.NI),0,.6,.1);put(g,cy(1,.6,CHR),0,.6,.2);rp(g,285.5,12.1);k.part('dc',g)}
 {const g=new T.Group;g.add(rg(4,3,.25,CHR));g.add(cy(3.1,1.9,CHR,{top:2.6}));put(g,bx(3.4,.8,.1,HOLE),0,0,1.9);put(g,bx(.8,3.4,.1,HOLE),0,0,1.9);rp(g,292.5,31);k.part('gnd',g)}
 {const g=new T.Group;put(g,rb(9.8,24,1.9,.5,BODY2,.3),0,0,5.3);put(g,rb(9.8,2.1,2.3,.5,BODY2),0,-10.9,3.2);put(g,rb(9.8,2.1,2.3,.5,BODY2),0,10.9,3.2);put(g,cy(4.3,5.4,BODY2),0,-.4,0);put(g,rg(3.7,3,.4,BODY2),0,-.4,7.2);put(g,P.cross(2.9),0,-.4,7.2);rp(g,300.4,11);k.part('hook',g,{at:[0,0,u(6)]});rp(rb(5,2.8,.4,1.4,HOLE),307.2,11)}

 /* ---------- left side: MIC/AUX IN and headphones ---------- */
 sheet(L,64,16,.05,g=>{const x=y=>y-40,h=v=>16-v,t=(s,y,v,w=2.1)=>tx(g,s,x(y),h(v),w);t('MIC/AUX IN',53.8,5.3);t('PHONES',85.3,5.3);g.lineWidth=.35;for(const y of [51.4,81.9]){g.beginPath();g.moveTo(x(y),h(13));g.lineTo(x(y+4.8),h(13));g.stroke()}for(const y of [58.5,63.8,88.6,93.9]){g.beginPath();g.arc(x(y),h(8.5),.55,0,7);g.fill()}
  const a=x(77.2);g.lineWidth=.3;g.beginPath();g.arc(a,h(6.4),1.4,Math.PI,0);g.lineTo(a+1.4,h(4.9));g.moveTo(a-1.4,h(6.4));g.lineTo(a-1.4,h(4.9));g.stroke();g.fillRect(a-1.3,h(5.5),.7,1.5);g.fillRect(a+.6,h(5.5),.7,1.5)},LX(72),8);
 for(const [y,id,b] of [[46.5,'mic',1],[77.1,'phones',0]]){const j=new T.Group;j.add(rg(3.8,2.7,1,GLOSS));j.add(rg(2.8,1.75,.8,b?dk('#1d1e20',.35,.3):CHR));put(j,cy(1.75,.1,HOLE),0,0,.2);put(L,j,LX(y),13,0);k.part(id,j)}
 for(const [y,id,kk] of [[61.1,'micvol','kx'],[91.3,'phvol','kp']]){const n=new T.Group;n.add(cy(3.7,3,RUB,{top:3.5}));n.add(rg(3.95,3.7,.4,BODY2));for(let i=0;i<28;i++){const a=i/28*Math.PI*2,r=bx(.35,.35,2.4,RUB);put(n,r,Math.cos(a)*3.62,Math.sin(a)*3.62,.4)}put(n,flat(new T.PlaneGeometry(u(.5),u(1.8)),ink('#77797a')),0,2.3,3.03);put(L,n,LX(y),13,0);k.part(id,n,{turn:1});on.push((_,S)=>n.rotation.z=-(S.kn?.[kk]??(kk=='kp'?-150:76))*Math.PI/180)}
 P.backlight(root);P.finish(root);
}
