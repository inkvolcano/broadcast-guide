/* Roland XS-82H, XS-83H and XS-84H in 3D. All numbers are millimetres. Scale: 1/50 unit per mm. Case 430 mm wide, 481 mm with the rack ears, 88 mm high, 353 mm deep.
   Places and sizes on the front, top and side come from Roland's dimension drawing (Owner's Manual, page 36). The printing, the rear and the side slots come from Roland's straight photos,
   the feet from page 13. x = from the middle (seen from the front), y = up from the middle of the front, d = distance behind the front plate. X8N outputs: a cover plate closes the places that stay empty. */
function buildX8(k){
 const s=1/50,T=k.T,X=X8MENU.X,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,ZF=176.5,root=k.group(null,0,0,0);
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>new T.MeshBasicMaterial({color:col(c),toneMapped:false}),flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),COVER=dk('#18191b',.85,.06),FRONT=dk('#1b1c1f',.82,.07),EAR=dk('#141516',.85,.06),RUB=dk('#0f1010',.95,.03),HOLE=new T.MeshBasicMaterial({color:'#020202',toneMapped:false}),GLOSS=dk('#060708',.4,.16),BLK=dk('#0e0f10',.5,.14),PANEL=dk('#0c0d0f',.7,.08),CHR=P.CHR,NI=P.NI,NI2=k.mat('#9d9c98',{metalness:.9,roughness:.36}),EDGE=k.mat('#c5cccf',{metalness:.8,roughness:.35});
 const on=[];let cur={};k.screens.push(S=>{cur=S;const L=X8.lights(S);on.forEach(f=>f(L,S))});
 const fc=(n,x,y,z)=>k.face(root,n,u(x),u(y),u(z)),F=fc('left',0,0,ZF),B=fc('right',0,0,ZF-353),TP=fc('top',0,43.9,0),BT=fc('bottom',0,-42,0),L_=fc('front',-215,0,0),R_=fc('rear',215,0,0),LX=d=>ZF-d,RX_=d=>d-ZF;
 const block=(w,h,d0,d1,y,m,b)=>put(F,rb(w,h,d1-d0,1,m,b),0,y,-d1);
 const screw=(f,x,y,r=2.9,z=0,m)=>{m=m||k.mat('#17181a',{metalness:.5,roughness:.4});const g=new T.Group;g.add(cy(r,.55,m));put(g,cy(r*.96,.7,m,{top:r*.55}),0,0,.55);put(g,bx(r*1.05,r*.28,.12,HOLE),0,0,1.2);put(g,bx(r*.28,r*1.05,.12,HOLE),0,0,1.2);put(f,g,x,y,z);return g};
 /* ---------- case ---------- */
 block(427.4,87.4,0,30,0,FRONT,.6);block(430,85.9,30.6,353,.95,COVER,.6);block(428,84,29,32,.9,HOLE,0);put(BT,rb(424,318,.8,1,k.mat('#8f9496',{metalness:.8,roughness:.45})),0,ZF-194,0);
 for(const x of [-190,-65,65,190])for(const d of [24.4,347.7])screw(TP,x,d-ZF>0?-(d-ZF):ZF-d,3.1,d<30?-.2:0);
 const vent=(f,x,y,w,h)=>{const g=new T.Group;g.add(rb(w,h,.1,Math.min(w,h)/2,HOLE));put(f,g,x,y,.02);k.part('vents',g)};
 for(let i=0;i<20;i++)for(const d of [57.9,42.9])vent(TP,-83+5*i,ZF-d,1.9,10);
 for(const [f,q] of [[L_,LX],[R_,RX_]]){for(let i=0;i<20;i++)for(const y of [11,65])vent(f,q(253.9-5*i),43.9-y,1.9,10);screw(f,q(347.7),43.9-52,2.7);for(const d of [228.7,129])screw(f,q(d),43.9-81,2.7)}
 for(const q of [-1,1]){const g=new T.Group,sl=y=>P.rr(10.3,6.8,3.3,q*232.5-q*227.8,y).reverse();put(g,P.holed(P.shape(P.rr(25.4,88,1.2)),[sl(37.9),sl(-37.9)],2.2,EAR,.3),q*227.8,0,-1.4);put(F,g,0,0,0);k.part('ears',g);
  const f=q<0?L_:R_,qx=q<0?LX:RX_,b=new T.Group,c=qx(25.6);b.add(rb(50.8,87.6,2,2,EAR,.3));for(const [d,y] of [[12.7,30],[12.7,-30],[43,0]])screw(b,qx(d)-c,y,4.1,2);put(f,b,c,0,0);k.part('ears',b)}
 for(const [x,d] of [[-187,52],[187,52],[0,189],[-187,325],[187,325]]){const g=new T.Group;g.add(rb(25,25,2.8,3,RUB,.8));put(BT,g,x,ZF-d,.8);k.part('feet',g)}

 /* ---------- printing. Coordinates = dots of Roland's straight photos, 1680 wide ---------- */
 const sheet=(f,w,h,z,sc,X0,Y0,draw,color='#d9dcdc')=>{const q=6,c=document.createElement('canvas');c.width=Math.round(w*q);c.height=Math.round(h*q);const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.translate(c.width/2,c.height/2);g.scale(q/sc,q/sc);g.translate(-X0,-Y0);g.fillStyle=g.strokeStyle=color;draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 /* h = height of a capital; w = width of the whole text; c = colour */
 const tx=(g,s,x,y,h,o={})=>{g.save();if(o.c)g.fillStyle=o.c;g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w)g.scale(o.w/g.measureText(s).width,1);g.fillText(s,0,0);g.restore()};
 const box=(g,x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);f?g.fill():g.stroke()},ln=(g,...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};

 /* ---------- front ---------- */
 const KF=3.493,fx=p=>(p-840)/KF,fy=p=>43.9-(p-2)/KF,low=[186,238,291][X-2],D='#101214';
 {const a=(x0,y0,x1,y1)=>put(F,rb((x1-x0)/KF,(y1-y0)/KF,.35,1,GLOSS,.1),fx((x0+x1)/2),fy((y0+y1)/2),0);a(341,19,1131,low);a(1153,19,1418,291)}
 sheet(F,428,87,.42,KF,840,155.3,g=>{const t=(s,x,y,h=8,o)=>tx(g,s,x,y,h,o);
  t(X8MENU.name,181,33.4,16.5,{w:131});t('MULTI-FORMAT MATRIX SWITCHER',216.5,58,9.4,{w:204});
  for(const [s,x0,x1,y,f] of [['HDMI',115,167,71.5,1],['RGB',172,221,71.5,1],['COMPONENT',225.5,319,71.5,1],['COMPOSITE',115,195,90.5,1],['AUDIO',200,249,90.5,1],['HDBaseT',254,319,90.5,0]]){g.lineWidth=1.1;box(g,x0,y,x1-x0,13.6,1,f);t(s,(x0+x1)/2,y+6.9,8.2,{c:f?D:0,w:(x1-x0)*.78})}
  t('USB MEMORY',184.5,204,7.6,{w:75});t('USB WLAN',279,195,7.6,{w:59});t('ADAPTOR',279,204.3,7.6,{w:54});
  g.lineWidth=1.1;t('SWITCHING',380,58,7.6,{w:56});t('MODE',380,68,7.6,{w:33});ln(g,350.5,58,347,58,347,171,413.5,171,413.5,58,410,58);['YEL:V&A','GRN:VIDEO','RED:AUDIO','BLU:PRESET'].forEach((s,i)=>t(s,352,128+i*11.2,7,{a:'left',w:[44,54,55,58][i]}));
  t('INPUT STATUS',645,28.2,7.6,{w:78});ln(g,440,28.2,604,28.2);ln(g,686,28.2,850,28.2);
  for(let i=0;i<8;i++){const x=449.5+i*55.8;box(g,x-21,50.4,42,17.6,1,1);t(String(i+1),x,59.3,9.8,{c:D})}
  box(g,933.5,50.8,41,17,1);t('OFF',954,59.4,9,{w:26});t('AUDIO',1075.5,59.6,8.8,{w:43});
  for(let r=0;r<X;r++){const y=97+r*52.2;g.fillStyle='#34373a';for(let i=0;i<8;i++){const x=449.5+i*55.8;g.fillRect(x+21,y-9.5,i<7?14:93,18)}g.fillStyle='#d9dcdc';box(g,989.6,y-8.6,48.5,17,1);t('OUT '+(r+1),1014,y,8.6,{w:39});t('−48',1053,y-17.5,6.4,{w:14});t('−18',1074.5,y-17.5,6.4,{w:14});t('OVER',1096.5,y-17.5,6.4,{w:20})}
  t('MENU',1213.5,181,8.4,{w:36});t('EXIT',1276,181,8.4,{w:27});t('VALUE',1357.5,181,8.4,{w:39});t('(PUSH)',1360,265.5,7.4,{w:37});t('ENTER',1360,278,8.4,{w:40});
  g.beginPath();g.moveTo(1175,263.5);g.lineTo(1187.5,257);g.lineTo(1187.5,270);g.fill();g.beginPath();g.moveTo(1315,263.5);g.lineTo(1302.5,257);g.lineTo(1302.5,270);g.fill();
  {const cx=1360.5,cy_=227,a0=Math.PI,a1=Math.PI*2+.05;g.beginPath();g.arc(cx,cy_,33.3,a0,a1);g.arc(cx-.8,cy_+.9,30.8,a1,a0,true);g.closePath();g.fill();g.beginPath();g.arc(cx,cy_,33.3,-Math.PI/3,.05);g.lineTo(cx+27.5,cy_+1);g.arc(cx,cy_,28.2,.05,-Math.PI/3,true);g.closePath();g.fill()}
  g.lineWidth=1.5;g.beginPath();g.arc(1497,176,5.6,-1,Math.PI+1);g.stroke();ln(g,1497,167.5,1497,175)});
 /* clear buttons with a lit face */
 const grad=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,8,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.6,'#f1f1f1');q.addColorStop(1,'#bdbdbd');g.fillStyle=q;g.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
 const bl=c=>Array.isArray(c)?c[cur.bl||0]:c,btn=(id,key,x,y)=>{const g=new T.Group;put(F,rb(12,12,.2,1.4,BLK),x,y,.4);const m=k.mat('#77797b',{roughness:.22,metalness:0}).clone(),cap=k.ext(P.shape(P.rr(10.6,10.6,1.2)),u(3.7),m,u(.5));put(g,cap,0,0,.5);const f=flat(new T.PlaneGeometry(u(8.3),u(8.3)),new T.MeshBasicMaterial({map:grad,toneMapped:false}));put(g,f,0,0,5.02);for(const q of [-1,1]){put(g,bx(1.6,.5,.1,k.mat('#4a4c4e')),q*3.4,4.6,4.75);put(g,bx(.5,1.6,.1,k.mat('#4a4c4e')),q*4.6,3.4,4.75)}put(F,g,x,y,0);k.part(id,g,{press:1,at:[0,0,u(5)]});on.push(L=>{const c=col(bl(L[key]));f.material.color.copy(c);const o=cap.material||cap.children[0]?.material;cap.traverse(o=>o.material&&o.material.color&&o.material.color.copy(c).multiplyScalar(.13))})};
 btn('sw','sw',-132,16.3);const CX=i=>-112+16*i-(i>6?.05:0),RY_=r=>16.3-15*r;for(let r=0;r<X;r++){for(let i=0;i<8;i++)btn('xp','c'+(r+1)+(i+1),CX(i),RY_(r));btn('off','o'+(r+1),32.9,RY_(r))}
 btn('menu','menu',106.9,-16.2);btn('exit','exit',124.9,-16.2);btn('cur','left',106.9,-31.2);btn('cur','right',124.9,-31.2);
 const lamp=(id,key,x,y,w,h)=>{const g=new T.Group;g.add(rb(w+.7,h+.7,.12,.4,HOLE));const o=flat(new T.PlaneGeometry(u(w),u(h)),ink('#333'));put(g,o,0,0,.25);put(F,g,x,y,.38);k.part(id,g);typeof key=='string'?on.push(L=>o.material.color.copy(col(L[key]))):key(o)};
 for(let i=0;i<8;i++)lamp('ist','i'+(i+1),-112+16*i,32.3,6,2.6);lamp('pwr','pwr',188.9,2.3,6,2.6);
 for(let r=0;r<X;r++)['#1fd35c','#e39a17','#e02545'].forEach((c,j)=>lamp('meter',o=>on.push((L,S)=>o.material.color.copy(col(S.pw===0?'#2b2d2f':c)).multiplyScalar(S.pw===0?1:.55)),61.9+6*j,RY_(r),2.6,5.2));
 /* display */
 {const g=new T.Group;g.add(P.fr(67.5,35.5,1.4,1.2,.5,BLK));g.add(rb(66,34,.4,.6,HOLE));const c=document.createElement('canvas');c.width=1024;c.height=512;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(64.8),u(32.4)),new T.MeshBasicMaterial({map:t,toneMapped:false}));put(g,o,0,0,1.45);put(F,g,127.9,18.8,.35);k.part('lcd',g);on.push((L,S)=>{X8.lcd(c.getContext('2d'),0,0,1024,512,S.lcd||{top:4,md:'MATRIX',v:100,s:0,e:0,fd:Array(9).fill(100)},S.pw!==0,S.bk??7);t.needsUpdate=true})}
 /* knob: 15 mm wide, 12 mm out */
 {const g=new T.Group,q=[[0,0],[7.5,0],[7.5,.6],[7,.8],[6.95,10.2],[6.6,11.4],[5.9,11.9],[5.2,12],[0,12]].map(a=>new T.Vector2(u(a[0]),u(a[1]))),M=dk('#2b2d30',.65,.12),b=k.mesh(new T.LatheGeometry(q,64),M);b.rotation.x=Math.PI/2;g.add(b);for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=bx(.42,.36,8.6,M);r.rotation.z=a;put(g,r,Math.cos(a)*7,Math.sin(a)*7,1.3)}put(F,g,148.9,-20.7,.4);k.part('value',g,{turn:1,press:1,at:[0,0,u(12)]});on.push((L,S)=>g.rotation.z=-(S.mo?.3:0))}
 /* power button: frame with a rocker */
 {const g=new T.Group;g.add(P.fr(27,21.6,2.6,1.4,2.3,k.mat('#2a2c2e',{roughness:.45})));for(const q of [-1,1])put(g,rb(4.6,18,3.4,.6,k.mat('#2f3133',{roughness:.45}),.4),q*11,.6,0);put(g,rb(17.4,17.4,.12,.3,HOLE),0,.9,.1);const c=new T.Group;put(c,rb(16.6,16.6,3,.7,dk('#101113',.4,.18),.5),0,0,0);put(g,c,0,1.5,.8);put(F,g,188.9,-22.6,0);k.part('power',g,{press:1,at:[0,0,u(4)]});on.push((L,S)=>c.rotation.x=S.pw===0?-.05:.05)}
 const usb=()=>{const g=new T.Group;g.add(rb(15.4,7.4,.12,.6,HOLE));g.add(P.fr(13.8,6,.9,.4,.45,CHR));put(g,rb(11,2,.9,.2,k.mat('#17181a')),0,.6,.1);for(let i=0;i<4;i++)put(g,bx(1,.1,.8,P.GOLD),-3.4+i*2.27,-.45,.1);return g};
 for(const [id,x] of [['usbm',-188],['usbw',-161]]){const g=usb();put(F,g,x,-25.6,0);k.part(id,g);screw(F,x,-20,2.9)}

 /* ---------- rear ---------- */
 const K=3.856,rx=p=>(p-839)/K,ry=p=>43.9-(p-5)/K,at=(o,x,y,z=0)=>put(B,o,rx(x),ry(y),z),part=(id,g,x,y,o)=>{at(g,x,y);k.part(id,g,o)};
 {const o=P.rr(430,85.9,.6),n=P.rr(rx(1656)-rx(18),ry(12)-ry(328),.6,(rx(1656)+rx(18))/2,(ry(12)+ry(328))/2-.95).reverse();put(B,P.holed(P.shape(o),[n],1.1,EDGE,.2),0,.95,-.2);put(B,rb(rx(1656)-rx(18)-.6,ry(12)-ry(328)-.6,.14,.4,PANEL),(rx(1656)+rx(18))/2,(ry(12)+ry(328))/2,0)}
 const AO=[[1,609],[2,515.5],[3,375],[4,229]],AI=[[1,1552.5],[2,1438],[3,1324.5],[4,1215],[5,1071.5],[6,955],[7,838.5],[8,729.5]],VG=[1570.5,1430,1290,1150,1010,870,729,590.5],HI=[1598.5,1512.5,1427,1341.5,1256.5,1170.5,1085,1000],OUT=[[1,840,914.5],[2,692.5,766.5],[3,545,619.5],[4,398,472]];
 sheet(B,424,85,.3,K,839,174.3,g=>{const W='#e3e8e8',t=(s,x,y,h=7.6,o)=>tx(g,s,x,y,h,o),num=(n,x,y,f)=>{g.lineWidth=1.3;box(g,x-8.5,y-8.3,17,16.6,2.6,f);t(String(n),x,y,10.4,{c:f?D:0})};g.fillStyle=g.strokeStyle=W;
  t('POWER',77,28,9.4,{w:51});t('ON',24,68.5,8.6,{w:13});t('AC IN',118.5,174.5,8.8,{w:37});t('“See Owner’s Manual/Voir cahier d’instruction.”',119,187.4,6.6,{w:183});['- Laite on liitettävä suojamaadoituskoskettimilla varustettuun pistorasiaan.','- Apparatet må tilkoples jordet stikkontakt.','- Apparaten skall anslutas till jordat uttag.'].forEach((s,i)=>t(s,20,302+i*10.6,6.6,{a:'left',w:[319,183,179][i]}));
  t('PHANTOM [+48V/14mA]',1287,19,6.8,{w:101});t('“See Owner’s Manual/Voir cahier d’ instructions”',1448.5,19,6.8,{w:201});t('+:HOT  −:COLD',1598.5,18.5,8,{w:73});t('CAN ICES-3 (A)/NMB-3 (A)',1578.5,322.5,6.8,{w:122});t('RS-232C',343.5,145,8.8,{w:51});t('LAN',464,137,8.8,{w:25});
  /* audio out */
  g.lineWidth=1.6;g.beginPath();g.moveTo(156.5,26.5);g.lineTo(665.5,26.5);g.lineTo(665.5,112);g.arcTo(665.5,119,658,119,7);g.lineTo(164,119);g.arcTo(156.5,119,156.5,112,7);g.closePath();g.stroke();ln(g,156.5,41.5,665.5,41.5);t('AUDIO OUTPUT',411,34.4,9,{w:94});g.lineWidth=1.3;
  for(const [i,x] of [[1,563],[2,461],[3,314]])if(X>i)ln(g,x,41.5,x,119);
  const pins=(x,mic)=>{t('L',x-20,60.5,8.4);t(mic?'R/MIC':'R',x+(mic?36:20.5),60.5,8.4,{w:mic?39:7});['+','−','G','+','−'].forEach((s,i)=>t(s,x-28+i*14,72,s=='G'?7.4:11))};
  for(const [i,x] of AO)if(i<=X){num(i,x,54);pins(x)}
  /* audio in */
  g.lineWidth=1.6;g.beginPath();g.moveTo(673.5,26.5);g.lineTo(1639,26.5);g.lineTo(1639,112);g.arcTo(1639,119,1631,119,7);g.lineTo(681,119);g.arcTo(673.5,119,673.5,112,7);g.closePath();g.stroke();g.fillRect(673,26,966.5,16);t('AUDIO INPUT',1144.5,34,9,{c:D,w:81});g.lineWidth=1.3;for(const x of [784,897.5,1014,1144,1270.5,1383.5,1509])ln(g,x,41.5,x,119);
  for(const [i,x] of AI){num(i,x,54,1);pins(x,i<3);if(i<3){t('(PHANTOM)',x+44,49.5,6.8,{w:43});t('+48V',x+55,107.6,7,{w:22})}}
  /* analog video */
  g.lineWidth=1.6;g.beginPath();g.moveTo(522.5,124.5);g.lineTo(1639,124.5);g.lineTo(1639,197);g.arcTo(1639,203.5,1631,203.5,6);g.lineTo(530,203.5);g.arcTo(522.5,203.5,522.5,197,6);g.closePath();g.stroke();g.fillRect(522,124,1117.5,15);t('RGB/COMPONENT/COMPOSITE/YC INPUT',1080,131.4,9,{c:D,w:261});g.lineWidth=1.3;for(const x of [661,801,940.5,1080,1219.5,1360,1500])ln(g,x,139,x,203.5);[1625,1484,1344,1204,1064,924.5,784.5,645].forEach((x,i)=>num(i+1,x,150.3,1));
  /* outputs */
  g.lineWidth=1.6;g.beginPath();g.moveTo(360,208.5);g.lineTo(953.5,208.5);g.lineTo(953.5,304);g.arcTo(953.5,311,946,311,7);g.lineTo(368,311);g.arcTo(360,311,360,304,7);g.closePath();g.stroke();ln(g,360,224,953.5,224);t('OUTPUT',659.5,216.4,9,{w:50});g.lineWidth=1.3;for(const [i,x] of [[1,803],[2,655],[3,508]])if(X>i)ln(g,x,224,x,311);for(const [i,a,b] of OUT)if(i<=X){t('HDBaseT',a+.5,243,6.8,{w:43});num(i,a+38.5,238.4);t('HDMI',b,233.6,8.6,{w:32})}
  /* hdmi in */
  g.lineWidth=1.6;g.beginPath();g.moveTo(961.5,208.5);g.lineTo(1639,208.5);g.lineTo(1639,304);g.arcTo(1639,311,1631,311,7);g.lineTo(969,311);g.arcTo(961.5,311,961.5,304,7);g.closePath();g.stroke();g.fillRect(961,208,678.5,16);t('HDMI INPUT',1300,216.4,9,{c:D,w:73});g.lineWidth=1.3;for(const x of [1042.5,1128,1214,1299.5,1384.5,1470,1557])ln(g,x,224,x,311);[1625,1540.5,1454.5,1369,1283.5,1198,1112.5,1027].forEach((x,i)=>num(i+1,x,238.4,1));
  /* marks */
  g.lineWidth=1.3;box(g,250,218,13,17,1);ln(g,242,211,271,241);ln(g,271,211,242,241);g.fillRect(245,246.5,24,6);g.beginPath();g.moveTo(256,268);g.lineTo(270,289);g.lineTo(242,289);g.closePath();g.stroke();t('C E',293,277.5,18,{w:28})});
 const euro=()=>{const g=new T.Group,G=k.mat('#2f9a55',{roughness:.55,metalness:0}),G2=k.mat('#1b5c33',{roughness:.7});g.add(P.fr(19.6,7.8,2.2,.4,.6,G));g.add(rb(19,7.2,.3,.3,G2));for(let i=0;i<5;i++){put(g,bx(.9,.9,1.9,NI),-7.5+3.75*i,-1.2,.2);if(i<4){put(g,bx(.55,5.6,1.7,G),-5.6+3.75*i,-.6,.2)}put(g,bx(1.5,1.4,1.8,G),-5.6+3.75*Math.min(i,3),2.8,.2)}return g};
 for(const [i,x] of AO)if(i<=X)part('aout',euro(),x,97);for(const [i,x] of AI)part('ain',euro(),x,97);
 for(const [i,x] of [[1,1606],[2,1493]]){const g=new T.Group;g.add(cy(1.9,1.2,NI2));const o=flat(new T.SphereGeometry(u(1.55),20,12),ink('#0f6b2c'));put(g,o,0,0,1);part('ph',g,x,91);on.push(L=>o.material.color.copy(col(L['ph'+i]=='#2a2c2e'?'#0b5a26':'#22f05c')))}
 const Ds=dx=>(w,h,t,r)=>{w+=dx;const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]},row=(n,p,y,o=0)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*p+o,y]);
 const dsub=(pins,male)=>{const g=new T.Group,d=Ds(0);g.add(P.holed(P.shape(P.rr(20.4,12,2)),[d(17.9,9.5,1.75,1.9).reverse()],1,CHR,.25));put(g,P.holed(P.shape(d(18.3,9.9,1.8,2)),[d(17.1,8.7,1.75,1.9).reverse()],4.6,CHR,.3),0,0,.9);g.add(pl(d(17.4,9,1.75,1.9),male?1.4:4.6,k.mat('#0a0b0e',{roughness:.6})));for(const [x,y] of pins)if(male)put(g,cy(.5,3.8,P.GOLD,{seg:14,top:.3}),x,y,1.4);else put(g,cy(.6,.12,HOLE),x,y,4.6);for(const a of [-1,1]){const x=a*12.6;put(g,cy(3.1,2.6,NI,{seg:6}),x,0,0);put(g,rg(2.3,1.35,1.4,CHR),x,0,2.6);put(g,cy(1.35,.2,HOLE),x,0,3.1)}return g};
 for(const x of VG)part('vin',dsub([...row(5,2.29,1.98,.5),...row(5,2.29,0,-.6),...row(5,2.29,-1.98,.5)]),x,176);part('rs',dsub([...row(5,2.76,1.4),...row(4,2.76,-1.4)],1),342.5,176);
 {const g=new T.Group;g.add(P.rj45(0));part('lan',g,464,175)}
 for(const [i,a,b] of OUT)if(i<=X){const g=new T.Group,j=P.rj45(true);g.add(j);part('hdbt',g,a,278);const h=new T.Group;put(h,P.hdmi(),0,0,.02);part('hout',h,b,290)}
 for(const x of HI){const h=new T.Group;put(h,P.hdmi(),0,0,.02);part('hin',h,x,290)}
 const sm=k.mat('#7e8284',{metalness:.85,roughness:.3}),ring=(x,y,r=2.7)=>{at(rg(r+1.5,r-.2,.16,k.mat('#dfe5e5',{roughness:.6})),x,y,.12);screw(B,rx(x),ry(y),r,.15,sm)};
 for(const [x,y] of [[156,93.5],[669.5,93.5],[1143.5,93.5],[1639,93],...HI.map(x=>[x,255.5]),...OUT.filter(o=>o[0]<=X).map(o=>[o[2],255])])ring(x,y);if(X>2)ring(434.5,72);if(X>3)ring(286.5,72);ring(37,237.5,4.1);ring(205,237.5,4.1);
 const slot=(x,y)=>{const g=new T.Group;g.add(rb(9.6,2,.1,1,HOLE));at(g,x,y,.34);k.part('vents',g)};for(const x of [407,485,563.5,758,836,914,992,1077.5,1163.5,1421,1506.5,1592.5])slot(x,216.5);for(const x of [992,1077.5,1163.5,1249.5,1335,1421,1506.5,1592.5])slot(x,232.5);
 /* cover plates where an output is missing: XS-83H and XS-82H */
 if(X<4){const w=(id,x0,x1,y0,y1,sc)=>{const g=new T.Group;g.add(rb((x1-x0)/K,(y1-y0)/K,1,.3,dk('#17181a',.7,.08),.2));part('blank',g,(x0+x1)/2,(y0+y1)/2);for(const [x,y] of sc)screw(B,rx(x),ry(y),2.7,1,sm)};
  w('a',176,X>2?321:469,41,125,X>2?[[286,71]]:[[286,71],[434,71]]);w('v',362,X>2?506:652,222,314,X>2?[[472,254]]:[[472,254],[619,254]]);
  const cx=X>2?411:559,c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.lineJoin='round';g.fillStyle=g.strokeStyle='#d4d7d8';g.lineWidth=16;g.beginPath();g.moveTo(128,22);g.lineTo(236,226);g.lineTo(20,226);g.closePath();g.fill();g.stroke();g.strokeStyle='#17191b';g.lineWidth=7;g.beginPath();g.moveTo(128,38);g.lineTo(224,218);g.lineTo(32,218);g.closePath();g.stroke();g.fillStyle='#17191b';g.beginPath();g.moveTo(142,78);g.lineTo(100,150);g.lineTo(126,146);g.lineTo(118,184);g.lineTo(108,182);g.lineTo(122,208);g.lineTo(140,186);g.lineTo(130,184);g.lineTo(156,124);g.lineTo(130,130);g.closePath();g.fill();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const o=flat(new T.PlaneGeometry(u(17.4),u(17.4)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.raycast=()=>{};at(o,cx,275.5,2.4)}
 /* POWER switch and mains inlet */
 {const g=new T.Group;g.add(rb(21.4,28,2,.6,GLOSS,.3));for(const q of [-1,1])put(g,rb(2.4,30,6.6,.6,PANEL,.4),q*11.4,0,0);put(g,rb(17.6,24,.14,.3,HOLE),0,0,2);const c=new T.Group;put(c,rb(14.6,20.6,3.4,.6,dk('#141516',.45,.16),.5),0,0,0);put(c,bx(14,.4,.1,dk('#2b2d2f',.5,.1)),0,6.4,3.4);put(g,c,0,0,1.5);part('main',g,75,100,{at:[0,0,u(6)]});on.push((L,S)=>c.rotation.x=S.main===0?.12:-.12)}
 {const g=new T.Group,o=[[-10.6,-8.4],[10.6,-8.4],[11.6,-7.4],[11.6,3.9],[7.6,8.2],[-7.6,8.2],[-11.6,3.9],[-11.6,-7.4]];g.add(P.holed(P.shape(P.rr(32,21.6,.8)),[o.slice().reverse()],1.6,dk('#141517',.6,.12),.3));put(g,pl(o,.12,HOLE),0,0,.05);put(g,P.holed(P.shape(o.map(p=>p.map(v=>v*1.02))),[o.map(p=>p.map(v=>v*.9)).reverse()],.7,dk('#1b1c1e',.6,.1),.1),0,0,.1);for(const [x,y] of [[-6.9,-.9],[.4,2.8],[7.4,-.9]])put(g,bx(2,4,1.9,NI),x,y,.2);part('ac',g,121,237.5)}
 P.backlight(root);P.finish(root);
}
