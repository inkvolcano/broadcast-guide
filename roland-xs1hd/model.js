/* Roland XS-1HD in 3D. All numbers are millimetres. Scale: 1/30 unit per mm. Case 313 x 112 x 35 mm, plus 3 mm feet; 328 x 117 x 57 mm with knobs, fader, hook and connectors.
   Positions of everything on the top, the rear and the right side, and of the parts that stick out on the left, were measured in Roland's dimension drawing (dimension picture on the product page, 3.556 px per mm); heights on the left side, the front, printing, colours and small parts come from Roland's product photos.
   X = from the left edge (0 to 313), Y = from the rear edge towards you (0 to 112), H = depth below the top plate. */
function buildXS1HD(k){
 const s=1/30,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,XC=156.5,YC=56,Y0=16,root=k.group(null,0,-.35,0);let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#1b1b1c',.62,.13),LID=dk('#111112',.82,.06),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#0e0e0f',.8,.07),KNOB=dk('#121213',.6,.12),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),SM=dk('#2c2c2e',.5,.16),scr=r=>{const g=P.cross(r);g.children[0].material=SM;return g};
 const on=[];k.screens.push(S=>{cur=S;const L=X1.lights(S);on.forEach(f=>f(L,S))});
 const TP=k.face(root,'top',0,u(Y0),0),F=k.face(root,'left',0,u(Y0),u(YC-.6)),B=k.face(root,'right',0,u(Y0),u(-YC+.6)),L_=k.face(root,'front',u(-XC+.6),u(Y0),0),R_=k.face(root,'rear',u(XC-.6),u(Y0),0),UN=k.face(root,'bottom',0,u(Y0-35),0);
 const tp=(o,x,y,z=0)=>put(TP,o,x-XC,YC-y,z),fp=(o,x,h,z=0)=>put(F,o,x-XC,-h,z),bp=(o,x,h,z=0)=>put(B,o,XC-x,-h,z),lp=(o,y,h,z=0)=>put(L_,o,y-YC,-h,z),rp=(o,y,h,z=0)=>put(R_,o,YC-y,-h,z);

 /* ---------- case: top plate, body with round corner columns, feet ---------- */
 const slab=(w,d,r,h0,h1,m,b)=>{const o=k.ext(P.shape(P.rr(w,d,r)),u(h1-h0),m,u(b));put(TP,o,0,0,-h1)};
 slab(313,112,8,0,3.1,LID,.3);slab(312,111,7.6,3.1,3.6,HOLE,0);slab(311.8,110.8,7.5,3.6,35,BODY,.3);
 for(const x of [7.6,305.4])for(const y of [7.6,104.4]){const g=new T.Group;g.add(rb(15,15,2.2,4.5,RUB));put(g,rb(13.4,13.4,.8,4,RUB),0,0,2.2);put(UN,g,x-XC,y-YC,0)}
 const seam=(q,a,w,h=31.2)=>q(rb(w,h,.06,.1,HOLE),a,19.4,.02);for(const x of [10.6,302.4]){seam(bp,x,.35);seam(fp,x,.35)}for(const y of [7,105]){seam(lp,y,.3);seam(rp,y,.3)}
 for(const q of [bp,fp]){for(const x of [17.2,295.6]){q(scr(3.2),x,19);for(const h of [10,28])q(cy(1.75,.1,HOLE),x,h,.02)}q(scr(3.2),156.5,16.2)}
 bp(cy(1.6,.1,HOLE),156.5,26.1,.02);
 const vent=(q,x,h,w,l)=>{const g=new T.Group;g.add(rb(w,l,.12,w/2,HOLE));q(g,x,h,.02);k.part('vents',g)};for(const q of [-1,1])for(let i=0;i<20;i++)vent(fp,XC+q*(24.9+4.98*i),19,2.2,10);
 for(const x of [78.5,104.5,130.5,182.5,208.5])for(const h of [16.2,21.1,26.1])bp(cy(1.6,.12,HOLE),x,h,.02)

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cx=0,cy0=0)=>{const q=10,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,cx,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const W='#eceeee',tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||W;g.font=`${o.b||600} ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 /* X, Y = pixel in Roland's straight photo of the top, 1680 px wide */
 const X=p=>(p-22)/5.27,Y=p=>(p-11)/5.27;
 sheet(TP,312,111,.03,g=>{g.translate(-.5,-.5);const box=(a,b,c,d,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect(X(a),Y(b),X(c)-X(a),Y(d)-Y(b),r);g.fill()},t=(s,a,b,y,h=1.95,o={})=>tx(g,s,(X(a)+X(b))/2,Y(y),h,{w:X(b)-X(a),...o}),ln=(x,y,x1,y1,w=.38,c=W)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(X(x),Y(y));g.lineTo(X(x1),Y(y1));g.stroke()},dot=(x,y)=>{g.fillStyle=W;g.beginPath();g.arc(X(x),Y(y),.5,0,7);g.fill()};
  g.save();g.globalAlpha=.05;for(let i=0;i<900;i++){g.fillStyle=i%3?'#fff':'#000';const y=(i*37.7)%112;g.fillRect((i*91.3)%260,y,40+(i*17)%60,.12)}g.restore();
  g.strokeStyle='#54565a';g.lineWidth=.75;g.beginPath();g.roundRect(X(79),Y(92),X(1612)-X(79),Y(543)-Y(92),3.2);g.stroke();
  box(83,97,898,537,2.4,'#4b4d50');
  t('MULTI-FORMAT MATRIX SWITCHER',1112,1463,72,2.75,{b:700});t('XS-1HD',1477,1600,68,4.4,{b:700});
  [[166,220],[293,348],[420,475],[546,601]].forEach(([a,b],i)=>t('INPUT '+(i+1),a,b,117));t('COLOR',671,720,117);
  [[137,173,155],[211,258,234],[312,358,335],[438,476,456]].forEach(([a,b,y],i)=>{box(147,a,[640,662,662,662][i],b,0,'#0b0b0c');box(94,a,147,b,0,'#0b0b0c');t('XPT'+(i+1),98,134,y,2.05)});
  const G='#c3c7c9',K='#121214';t('OVER',101,132,181,1.65,{c:K});t('−18dB',99,135,261,1.65,{c:K});t('−48dB',97,135,361,1.65,{c:K});t('C:FOLLOW',94,142,483,1.6,{c:K});t('M:MIX',94,125,496,1.6,{c:K});t('Y:MUTE',94,136,509,1.6,{c:K});
  t('OUTPUT POSITION',143,246,191,1.75,{c:G});t('INPUT POSITION',276,368,191,1.75,{c:G});t('PinP VIEW',419,477,191,1.75,{c:G});t('PinP WINDOW',535,616,191,1.75,{c:G});t('OUTPUT COLOR',151,239,270,1.75,{c:G});t('INPUT COLOR',284,360,270,1.75,{c:G});t('KEY',565,586,270,1.75,{c:G});
  t('PinP',632,659,223,1.85);t('KEY',634,657,235,1.85);t('AUX',632,660,247,1.85);t('PGM',631,660,335,1.85);t('PST',634,657,456,1.85);
  [195,322,448,574].forEach((x,i)=>tx(g,String(i+1),X(x),Y(522),2.4,{c:'#aeb3b6'}));t('LEVEL',675,717,522,2,{c:K});
  t('MAIN',792,831,117,2);t('L',785,791,138,1.6);t('R',831,838,138,1.6);t('OVER',799,825,156,1.6);t('−18',801,821,187,1.6);t('−48',801,821,219,1.6);t('TIME',793,829,263,2.05);dot(790,344);dot(831,344);t('0.0',772,791,354,1.75);t('SEC',800,823,359,1.75);t('2.0',831,850,354,1.75);
  box(754,380,870,511,1.3,'#060607');t('AUTO',791,832,396,2.05);t('MAIN',791,832,522,2,{c:K});
  t('MEMORY',930,998,115,2.05);ln(1017,111,1017,184);t('HDCP',1029,1069,115,2.05);ln(1080,111,1080,184);t('SWITCHER',1127,1203,115,2.05);t('SPLIT',1127,1165,147,2.05);t('MATRIX',1127,1184,179,2.05);
  g.strokeStyle=W;g.lineWidth=.38;g.beginPath();g.moveTo(X(1205),Y(116));g.lineTo(X(1218),Y(116));g.lineTo(X(1218),Y(180));g.lineTo(X(1205),Y(180));g.moveTo(X(1218),Y(148));g.lineTo(X(1232),Y(148));g.stroke();t('SCREEN MODE',1236,1342,147,2.05);
  ln(930,217,1147,217);t('SETUP',1149,1195,217,2.05);ln(1198,217,1413,217);ln(930,383,1127,383);t('QUICK EDIT',1130,1213,383,2.05);ln(1216,383,1413,383);
  box(928,234,997,335,.9,'#4b4d50');box(928,400,1081,490,.9,'#4b4d50');t('MENU',942,986,250,2.05);t('(EXIT)',945,982,264,1.85);t('ENTER',1025,1071,263,2.05);t('CURSOR',1161,1220,239,2.05);t('VALUE',1303,1350,239,2.05);t('VIDEO',941,987,419,2.05);t('AUDIO',1024,1072,419,2.05);t('C1',1100,1117,417,2);t('C2',1204,1221,417,2);t('C3',1310,1328,417,2);
  [['H POSITION',1122,1188,479],['BRIGHTNESS',1119,1191,492],['KEY LEVEL',1125,1185,505],['V POSITION',1228,1293,479],['CONTRAST',1229,1291,492],['KEY GAIN',1233,1288,505],['ZOOM',1348,1383,479],['SATURATION',1329,1402,492],['KEY TYPE',1338,1393,505]].forEach(([q,a,b,y])=>t(q,a,b,y,1.75,{c:'#b9bdbf'}));
  t('VIDEO',1053,1098,504,2,{c:'#d0d3d4'});ln(1050,515,1410,515,.3);t('AUDIO',1051,1099,526,2,{c:'#d0d3d4'});t('CH LEVEL',1129,1182,526,1.75);t('MUTE/MIX/FOLLOW',1200,1319,526,1.75);t('MAIN LEVEL',1332,1402,526,1.75);
  g.fillStyle='#64676b';[225,254,283,313,343,372,402,432].forEach((y,i)=>{const h=[1.5,1.15,.8,.5,.5,.8,1.15,1.5][i];for(const [a,b] of [[1443,1465],[1568,1588]])g.fillRect(X(a),Y(y)-h/2,X(b)-X(a),h)})});

 /* ---------- top: lit buttons, lights, knobs, fader. DX, DY = pixel in the dimension drawing ---------- */
 const DX=p=>(p-202)/3.556,DY=p=>(p-534)/3.556;
 const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,4,32,32,46);q.addColorStop(0,'#fff');q.addColorStop(.55,'#f1f1f1');q.addColorStop(1,'#b4b4b8');g.fillStyle=q;g.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
 const btn=(id,key,px,py,w,h)=>{const x=DX(px),y=DY(py),r=w>9.2&&h>9.2?1.5:1.2,g=new T.Group;tp(rb(w+1.1,h+1.1,.1,r+.4,HOLE),x,y,.03);const cap=k.ext(P.shape(P.rr(w-.5,h-.5,r)),u(2.2),k.mat('#a6a9aa',{roughness:.4,metalness:0}),u(.45)),fc=face(w-1.4,h-1.4,r-.35);put(g,cap,0,0,.1);put(g,fc,0,0,2.78);tp(g,x,y,.05);k.part(id,g,{press:1});on.push(L=>{const c=col(L[key]);fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.42)})};
 const CX=[317.5,402.5,488,573.5],RY=[631,684,751.5,833.5];
 RY.forEach((y,r)=>{const h=r<2?9.2:17.5;CX.forEach((x,c)=>btn('xpt'+(r+1),'x'+(r+1)+(c+1),x,y,17.5,h));btn('color','c'+(r+1),655,y,9.1,h)});btn('auto','auto',733.5,833.5,17.5,17.5);
 for(const [id,key,x,y] of [['memory','mem',837,631],['menub','menu',837,729],['enter','ent',893.5,729],['video','vid',837,833.5],['audio','aud',893.5,833.5]])btn(id,key,x,y,9.1,9.1);
 const led=(id,key,px,py)=>{const g=new T.Group;g.add(cy(1.95,.1,HOLE));const o=flat(new T.CylinderGeometry(u(1.5),u(1.55),u(.5),24),ink('#8b989f'));o.rotation.x=Math.PI/2;put(g,o,0,0,.25);tp(g,DX(px),DY(py),.05);k.part(id,g);on.push(L=>o.material.color.copy(col(L[key])))};
 for(const y of [631,652.5,674])for(const x of [717.5,749.5])led('meter','meter',x,y);led('hdcpl','hdcp',893.5,631);led('modes','mSwitcher',936,604);led('modes','mSplit',936,625);led('modes','mMatrix',936,646.5);
 const knob=(id,px,py,r,rt,h,kk)=>{const g=new T.Group,q=[[0,0],[r-.35,0],[r-.35,.9],[r,1],[r,1.5],[r-.35,1.7],[rt+.35,h-1.3],[rt-.25,h-.25],[rt-.8,h],[0,h]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),b=k.mesh(new T.LatheGeometry(q,64),KNOB);b.rotation.x=Math.PI/2;g.add(b);put(g,rg(r+.08,r-.4,.35,k.mat('#8c9093',{metalness:.6,roughness:.3})),0,0,1.05);put(g,cy(rt-1.1,.05,dk('#19191a',.8,.08)),0,0,h-.02);tp(rg(r+.7,r-.6,.05,HOLE),DX(px),DY(py),.03);
  if(kk){const w=ink('#d6d8d9');put(g,flat(new T.PlaneGeometry(u(.75),u(rt-.3)),w),0,rt/2+.15,h+.07);const e=bx(.75,.4,h-2.2,w);e.userData.ink=1;e.rotation.x=Math.atan((r-rt)/(h-2));put(g,e,0,(r+rt)/2-.12,1.9);on.push((L,S)=>g.rotation.z=-(S.kn?.[kk]??0)*Math.PI/180)}tp(g,DX(px),DY(py),.05);k.part(id,g,{turn:1,at:[0,0,u(h)]})};
 knob('time',733.5,734,6.2,5.05,15.1,'kt');knob('cursor',990,726,8.5,7.55,14);knob('value',1082,726,8.5,7.55,14);for(const [i,x] of [[1,965],[2,1036],[3,1107]])knob('c123',x,818.5,6.8,5.85,14);
 /* video fader */
 {const x=DX(1210),y=DY(741),pf=new T.Group,sl=P.rr(5,54.3,.2).reverse();pf.add(P.holed(P.shape(P.rr(19.6,75.3,.9)),[sl],.8,dk('#060607',.72,.07),.12));put(pf,rb(5,54.3,.08,.2,dk('#160605',.95,.02)),0,0,.02);put(pf,rb(1.1,54,.3,.1,HOLE),0,0,.1);tp(pf,x,y,.03);
  const bar=new T.Group,hd=new T.Group,lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.z=-Math.PI/2;return o};
  for(const q of [-1,1]){hd.add(lt([[3.45,14.05],[5,14.05],[5.3,13.7],[6.02,2.1],[0,2.1]].map(([r,x])=>[r,q*x]),k.mat('#c9cbcd',{roughness:.34,metalness:.8,side:T.DoubleSide})));const en=k.face(hd,q>0?'rear':'front',u(q*11.6),0,0);en.add(cy(3.45,.1,HOLE));put(en,rg(3.55,3.2,2.5,GLOSS));put(en,scr(2.6),0,0,.1)}
  hd.add(lt([[0,-2.1],[6.08,-2.1],[6.08,2.1],[0,2.1]],GLOSS));put(bar,hd,0,0,12.9);const stem=pl([[-2,-.9],[2,-.9],[2,12],[-2,12]],6.8,RUB,.3);stem.rotation.x=Math.PI/2;put(bar,stem,0,3.4,0);tp(bar,x,y);k.part('fader',bar,{at:[0,0,u(14)]});on.push((L,S)=>bar.position.y=u(YC-(37+45*(S.fd||0))))}

 /* ---------- rear. PX, PH = pixel in the photo of the rear, 1680 px wide ---------- */
 const PX=p=>313-(p-28)/5.2,PH=p=>(p-94)/5.2;
 sheet(B,290,32,.03,g=>{g.translate(145,-2);const t=(s,a,b,y,h=1.95)=>tx(g,s,XC-(PX(a)+PX(b))/2,PH(y),h,{w:(b-a)/5.2}),l=(a,b,y)=>{g.fillStyle=W;g.fillRect(XC-PX(a),PH(y)-.16,(b-a)/5.2,.32)};
  t('POWER',197,250,147);l(319,507,146);t('VIDEO OUTPUT',510,620,146);l(623,809,146);l(863,1059,145);t('VIDEO INPUT',1062,1157,145);l(1160,1356,145);t('USB MEMORY',1385,1487,144);t('4/PVW(MENU)',306,415,259);t('3/AUX',473,521,259);t('2/PGM',606,658,259);t('1/PGM',743,794,259);[904,1041,1177,1314].forEach((x,i)=>tx(g,String(4-i),XC-PX(x),PH(258),2))},0,-18);
 [['hin',1,435],['hin',2,527.5],['hin',3,620],['hin',4,712.5],['hout1',0,805],['hout2',0,897.5],['hout3',0,989.5],['hout4',0,1082]].forEach(([id,,x])=>{const g=new T.Group;put(g,P.hdmi(),0,0,-.2);bp(g,DX(x),25,.05);k.part(id,g);bp(scr(2.5),DX(x),16.2)});
 {const g=new T.Group;g.add(rb(13.2,5.8,.12,.5,HOLE));g.add(P.fr(13.7,6.2,.8,.4,.5,CHR));put(g,rb(11,2.1,.8,.2,k.mat('#1a1b1c')),0,1,.1);for(let i=0;i<4;i++)put(g,bx(1,.1,.75,P.GOLD),-3.5+i*2.33,-.1,.1);bp(g,DX(353),24.5,.05);k.part('usb',g);bp(scr(2.4),DX(353),18.2)}
 {const g=new T.Group;g.add(rb(8.7,13.8,.12,1,HOLE));const n=new T.Group;n.add(rb(6.4,11.8,3,.9,dk('#1f1f21',.4,.2),.35));put(n,rb(3.8,10.2,.1,.5,dk('#29292c',.35,.24)),0,0,3);put(g,n,0,0,.1);bp(g,DX(1175.5),22.9,.05);k.part('power',g,{at:[0,0,u(3)],press:1})}

 /* ---------- left side. mm from the photo of the left side ---------- */
 sheet(L_,100,34,.03,g=>{g.translate(-6,0);const y=p=>(p-5)/14.96,h=p=>(p-192)/14.96,t=(s,a,b,v,z=2.05)=>tx(g,s,(y(a)+y(b))/2,h(v),z,{w:y(b)-y(a)}),l=(a,b,v)=>{g.fillStyle=W;g.fillRect(y(a),h(v)-.16,y(b)-y(a),.32)};t('AUDIO OUTPUT',253,570,325);t('AUDIO INPUT',699,971,324);l(1107,1186,324);t('PHONES',1190,1358,324);l(1365,1442,324);for(const [s,x] of [['L',308],['R',518],['L',730],['R',941]])tx(g,s,y(x),h(653),2.1);g.fillStyle=W;for(const [a,b] of [[395,428],[816,850]])g.fillRect(y(a),h(507),y(b)-y(a),2);for(const x of [1340,1423]){g.beginPath();g.arc(y(x),h(594),.6,0,7);g.fill()}},0,-17);
 for(const [id,y,c] of [['aout',21.2,'#a9a9a2'],['aout',35.3,'#7e1206'],['ain',49.2,'#a9a9a2'],['ain',63.2,'#7e1206']]){const g=new T.Group;g.add(rg(6,4.2,.35,NI));put(g,rg(4.15,3.45,7.6,CHR),0,0,.2);put(g,cy(3.45,.2,HOLE),0,0,.3);put(g,rg(3.4,1.75,7.1,P.dark(c,.5,.1)),0,0,.4);put(g,cy(1.75,.3,HOLE),0,0,.5);put(g,rg(1.7,1.35,6.4,NI),0,0,.5);lp(g,y,22.1,.05);k.part(id,g,{at:[0,0,u(7)]})}
 lp(scr(2.9),28.2,14.9);lp(scr(2.9),56.2,14.9);
 {const g=new T.Group;g.add(rg(4,2.95,.8,GLOSS));g.add(rg(2.95,1.8,1.1,CHR));put(g,cy(1.85,.1,HOLE),0,0,.05);lp(g,78.2,22.1,.05);k.part('phones',g)}
 {const g=new T.Group;g.add(rg(4.1,3.4,.3,GLOSS));put(g,cy(3.3,4.6,KNOB,{top:3.1}),0,0,.05);for(let i=0;i<24;i++){const a=i/24*Math.PI*2,q=bx(.3,.3,3.4,RUB);put(g,q,Math.cos(a)*3.25,Math.sin(a)*3.25,.6)}put(g,bx(.6,2,.12,HOLE),0,2,4.62);lp(g,92.3,22.1,.05);k.part('phvol',g,{turn:1,at:[0,0,u(4.6)]})}

 /* ---------- right side ---------- */
 sheet(R_,100,34,.03,g=>{g.translate(-6,0);const y=p=>(p-4)/14.64,h=p=>(p-272)/14.64,t=(s,a,b,v,z=2.05)=>tx(g,s,(y(a)+y(b))/2,h(v),z,{w:y(b)-y(a)});t('REMOTE',372,538,473);t('DC IN',1008,1116,446);t('(PSB-7U)',990,1135,492,1.9);g.strokeStyle=W;g.lineWidth=.32;g.beginPath();const q=y(778),v=h(551);g.moveTo(q,h(505));g.lineTo(q,v);g.moveTo(y(752),v);g.lineTo(y(805),v);for(const a of [752,778,805]){g.moveTo(y(a),v);g.lineTo(y(a-12),h(570))}g.stroke()},0,-17);
 {const g=new T.Group,d=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};
  g.add(P.holed(P.shape(d(21.4,11.8,2,2.6)),[d(17.9,9.5,1.75,1.9).reverse()],.9,CHR,.2));put(g,P.holed(P.shape(d(18.6,10.2,1.8,2)),[d(17.7,9.3,1.75,1.9).reverse()],4.6,CHR,.15),0,0,0);g.add(pl(d(18,9.6,1.75,1.9),1.2,dk('#0c0c0d',.6,.1)));for(const [x,y] of [...[-2,-1,0,1,2].map(i=>[i*2.76,1.42]),...[-1.5,-.5,.5,1.5].map(i=>[i*2.76,-1.42])])put(g,cy(.5,3.4,P.GOLD,{seg:14,top:.3}),x,y,1.2);
  for(const a of [-1,1]){put(g,cy(2.95,4.2,NI2,{seg:6}),a*12.8,0,0);put(g,cy(1.5,.1,HOLE),a*12.8,0,4.18)}rp(g,80.2,21.9,.05);k.part('rs232',g)}
 {const g=new T.Group;g.add(rg(2.9,2.4,.3,CHR));g.add(cy(2.7,1.9,CHR,{top:2.2}));for(const w of [[3,.7],[.7,3]])put(g,bx(w[0],w[1],.1,HOLE),0,0,1.9);rp(g,58.4,12.7,.05);k.part('gnd',g)}
 {const g=new T.Group;g.add(rb(9.4,11.6,.5,.4,GLOSS,.15));put(g,cy(3,.1,HOLE),0,1,.5);put(g,rg(3.05,2.6,.25,k.mat('#2a2b2d')),0,1,.45);put(g,cy(1.25,.9,CHR,{top:1.05}),0,1.4,.5);rp(g,39.4,22.8,.05);k.part('dc',g)}
 {const g=new T.Group,m=dk('#141415',.72,.1);put(g,rb(9.8,24,2,.6,m,.3),0,0,4.2);put(g,rb(9.6,5.2,4.4,.4,m,.2),0,0,0);for(const q of [-1,1])put(g,rb(9.8,1.8,2.6,.4,m,.2),0,q*11,1.8);put(g,scr(3),0,0,6.2);rp(g,21.2,23.8,.05);k.part('hook',g,{at:[0,0,u(6)]});const n=rb(5,2.7,1.6,1.2,m,.2);rp(n,14.6,24,.05)}
 P.backlight(root);P.finish(root);
}
