/* Datavideo SE-700 in 3D. All numbers are millimetres, scale 1/40 unit per mm.
   Outside: 432.6 mm wide, 81 mm high at the rear, feet 5 mm (manual, page 52). The side profile, buttons and rear parts were measured in the drawings on pages 52, 10 and 9.
   Colours: photos of the device. X = from the middle, F = distance in front of the rear panel, H = height above the bottom plate. */
function buildSE700(k){
 const s=1/40,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,u(-38),0),LL=306.5;
 const HOLE=new T.MeshBasicMaterial({color:'#020203',toneMapped:false}),dk=(c,r=.78,f=.12)=>{const m=P.dark(c,r,{reflectivity:f,envMapIntensity:.45});m.color.convertSRGBToLinear();return m};
 const col=c=>new T.Color(c).convertSRGBToLinear(),BODY=dk('#1c1d22'),PANEL=dk('#191a1f',.85,.1),CHEEK=dk('#1c1d1e',.72),REAR=dk('#34373e',.85,.1),SEAM=k.mat('#0b0c0f',{roughness:1,metalness:0}),BLK=dk('#0f1012',.7),STEEL=k.mat('#c9ccce',{metalness:.85,roughness:.34}),FRONT=dk('#1b1b1d',.85,.08);
 const on=[];k.screens.push(S=>on.forEach(f=>f(S||{})));
 /* side view of page 52, in the pixels of that drawing: w(x,y) gives [F,H] */
 const MM=.757,wq=(x,y)=>{const a=x-614.5,b=y-182,n=207,e=[-28.5/n,205/n];return [(a*e[0]+b*e[1])/MM,(-a*e[1]+b*e[0])/MM]},V=p=>new T.Vector2(u(LL/2-p[0]),u(p[1])),A=Math.atan(28.5/205);
 const TOP=[[571,394],[569.8,408.6],[568.5,409.8],[565,409.4],[562.4,408],[561,405.5],[560.5,402],[560.5,214.5],[559.8,212.6],[558,211.3],[555.4,210.3],[553.8,208.8],[553,206],[553,182.5],[553.8,181],[560,174],[561.5,173.4]].map(p=>wq(...p));
 const prism=(pts,x0,x1,m,b=.6)=>{const o=k.ext(new T.Shape(pts.map(V)),u(x1-x0),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0);root.add(o);return o};
 /* shell between the cheeks, closed at the rear above the connector plate */
 prism([...TOP,[-3.2,71],[-3.2,63.4],[1.5,63.2],[1.5,45]],-201.6,201.6,BODY,.25);
 /* lower case: sheet metal, wedge shaped */
 prism([[1.6,0],wq(586,387),wq(571,394),[LL-46,34],[1.6,62.6]],-201,201,REAR,.25);
 prism([[0,.4],[1.8,.4],[1.8,62.4],[0,62.4]],-200,200,REAR,.1);
 /* cheeks, above the slanted seam; 0.85 mm wider at the rear than at the front */
 const cheek=[wq(570.9,394),...TOP.slice(1),wq(587,172.4),wq(588.2,173.4),wq(588,177)];
 for(const q of [-1,1]){const o=prism(cheek,q<0?-216.3:202.2,q<0?-202.2:216.3,CHEEK,1.1),g=o.geometry.attributes.position;for(let i=0;i<g.count;i++){const F=LL/2-g.getX(i)/s,z=g.getZ(i)/s,out=q<0?z<3:z>11;if(out)g.setZ(i,g.getZ(i)-q*u(.85*Math.max(0,F)/LL))}g.needsUpdate=true}
 /* screws in the side of the lower case and feet */
 for(const q of [-1,1])for(const [x,y] of [[589.5,220],[583.5,296],[577.5,371]]){const p=wq(x,y),c=P.cross(2.2);c.rotation.y=q*Math.PI/2;c.position.set(u(q*201.2),u(p[1]),u(p[0]-LL/2));root.add(c)}
 {const bf=k.face(root,'bottom');for(const x of [-170,170])for(const y of [[614,217],[593,370]]){const F=wq(...y)[0];put(bf,cy(13,5,k.mat('#0d0e10',{roughness:.95,metalness:0}),{top:11.5}),x,F-LL/2,0)}}

 /* ---------- control surface, tilted 7.9 degrees. tp(tx,ty) = position in the drawing on page 10 ---------- */
 const yc=290,o0=wq(560.5,yc),top=k.group(root,0,u(o0[1]),u(o0[0]-LL/2));top.rotation.x=-Math.PI/2+A;
 const S0=.2857,X=t=>(t-714.8)*S0,Y=t=>(yc-245)/MM-(t-80)*S0,tp=(o,tx,ty,z=0)=>put(top,o,X(tx),Y(ty),z);
 const line=(x0,y0,x1,y1,w=.7)=>{const o=bx(Math.abs(X(x1)-X(x0))+w,Math.abs(Y(y1)-Y(y0))+w,.08,SEAM);o.castShadow=false;tp(o,(x0+x1)/2,(y0+y1)/2,.27)};
 const L0=9,L1=1420.6,sheetp=(a,b,c,d,m)=>{const o=rb(X(c)-X(a)-.5,Y(b)-Y(d)-.5,.6,.3,m,.12);tp(o,(a+c)/2,(b+d)/2,-.3)};
 sheetp(L0,6,493,268,PANEL);sheetp(493,6,1125,268,PANEL);sheetp(1125,6,L1,268,PANEL);sheetp(L0,268,951,576,PANEL);sheetp(951,268,L1,576,PANEL);
 {const y1=80+((408.6-yc)/MM+(yc-245)/MM)/S0-24;sheetp(L0,576,L1,y1,FRONT)}

 /* ---------- printing ---------- */
 const INK='#d5d7d9',tx=(g,t,x,y,h,o={})=>{g.save();g.fillStyle=o.c||INK;g.font=`${o.b||700} ${h/.72}px "Barlow",Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);const m=g.measureText(t).width;g.scale(o.w?o.w/m:1.3,1);g.fillText(t,0,0);g.restore()};
 const sheet=(f,w,h,z,cx,cy_,draw,q=8)=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2})));o.raycast=()=>{};put(f,o,cx,cy_,z);let cur;k.screens.push(S=>cur=S||cur);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.strokeStyle=g.fillStyle=INK;draw(g);t.needsUpdate=true;k.screens.forEach(f=>f(cur))};go();document.fonts?.load?.('700 44px Barlow').then(go);return o};
 {const a=20,b=1400,c=20,d=575;sheet(top,X(b)-X(a),Y(c)-Y(d),.36,(X(a)+X(b))/2,(Y(c)+Y(d))/2,g=>{const x=t=>(t-a)*S0,y=t=>(t-c)*S0;g.lineWidth=.3;
  const box=(p,q,r,t)=>{g.beginPath();g.roundRect(x(p),y(q),x(r)-x(p),y(t)-y(q),2);g.stroke()},ln=(...v)=>{g.beginPath();g.moveTo(x(v[0]),y(v[1]));for(let i=2;i<v.length;i+=2)g.lineTo(x(v[i]),y(v[i+1]));g.stroke()},ti=(t,X_,Y_,w)=>{const m=w*S0;g.clearRect(x(X_)-m/2-1,y(Y_)-1.2,m+2,2.4);tx(g,t,x(X_),y(Y_),2.1,{w:m})};
  box(57,41,260,176);box(57,176,260,248);ti('USER',159,41,44);
  g.beginPath();g.arc(x(364),y(160),101*S0,0,7);g.stroke();g.clearRect(x(338),y(56),x(390)-x(338),y(64)-y(56));
  g.lineJoin='round';g.beginPath();g.moveTo(x(780),y(41));g.lineTo(x(521)+2,y(41));g.arcTo(x(521),y(41),x(521),y(60),2);g.arcTo(x(521),y(246),x(540),y(246),2);g.arcTo(x(844),y(246),x(844),y(230),2);g.arcTo(x(844),y(176),x(830),y(176),2);g.lineTo(x(780),y(176));g.stroke();box(780,41,913,176);ti('WIPES',654,41,50);ti('BORDER',844,41,66);
  g.beginPath();g.moveTo(x(941)+2,y(41));g.arcTo(x(1073),y(41),x(1073),y(60),2);g.arcTo(x(1073),y(110),x(1050),y(110),2);g.arcTo(x(1005),y(110),x(1005),y(130),2);g.arcTo(x(1005),y(178),x(990),y(178),2);g.arcTo(x(941),y(178),x(941),y(160),2);g.arcTo(x(941),y(41),x(960),y(41),2);g.stroke();box(1008,114,1073,178);ti('FRAME STORE',1007,41,104);
  box(1173,41,1375,248);ln(1243,41,1243,248);ln(1306,41,1306,248);ti('PIP',1210,41,26);ti('KEYER',1274,41,46);ti('DSK',1337,41,34);
  box(114,297,861,389);ti('PROGRAM',488,297,80);box(114,408,861,499);ti('PRESET',488,408,64);box(1161,351,1372,417);ti('SPEED',1267,351,52);box(1161,487,1372,567);ti('TAKE',1267,487,42)})}

 /* ---------- buttons: frosted silver caps, lit from inside ---------- */
 const RIM={r:'#a0100c',g:'#0a7a30',b:'#1c2bb0',0:'#55575a'},MID={r:'#b85a54',g:'#5cae78',b:'#5a66c0',0:'#808284'};
 const pat=(i,w)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#0d0e10';g.strokeStyle='#0d0e10';g.lineWidth=12;g.strokeRect(6,6,116,116);const R=(...a)=>g.fillRect(...a);
  [()=>R(6,6,58,116),()=>R(46,6,36,116),()=>R(6,6,58,58),()=>{g.lineWidth=17;g.beginPath();g.moveTo(8,8);g.lineTo(120,120);g.moveTo(120,8);g.lineTo(8,120);g.stroke()},()=>R(6,6,116,58),()=>R(6,46,116,36),()=>R(6,64,58,58),()=>{R(55,6,18,116);R(6,55,116,18)},()=>R(40,40,48,48),()=>{g.beginPath();g.moveTo(64,22);g.lineTo(106,64);g.lineTo(64,106);g.lineTo(22,64);g.fill()},()=>{g.beginPath();g.arc(64,64,26,0,7);g.fill()},()=>{g.beginPath();g.moveTo(64,102);g.bezierCurveTo(-4,54,36,14,64,42);g.bezierCurveTo(92,14,132,54,64,102);g.fill()}][i]();
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return P.flat(new T.Mesh(new T.PlaneGeometry(u(w),u(w)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false})))};
 const btn=(id,part,t,a,b,w,hs)=>{const g=new T.Group;tp(rb(w+1.2,w+1.2,.08,1.6,HOLE),a,b,.3);const cap=k.rbox(u(w),u(w),u(3.4),u(1.5),k.mat(col(RIM[0]),{roughness:.35,metalness:.1}),u(.7));g.add(cap);const fc=rb(w*.7,w*.7,.3,.9,k.mat(col(MID[0]),{roughness:.5,metalness:.05}),.08);put(g,fc,0,0,3.3);
  if(typeof t=='number')put(g,pat(t,w*.56),0,0,3.66);else{const o=P.text(t,hs,{color:'#0d0e10'});o.scale.x=1.18;put(g,o,0,0,3.66)}
  tp(g,a,b,0);k.part(part,g,{press:1});const cm=cap.material,fm=fc.material;on.push(S=>{const c=(S.lamp||{})[id]||0;cm.color.copy(col(c?RIM[c]:RIM[0]));if(c)cm.color.multiplyScalar(.55);cm.emissive.copy(col(c?RIM[c]:'#000'));cm.emissiveIntensity=.9;fm.color.copy(col(MID[c]||MID[0]));fm.emissive.copy(col(c?RIM[c]:'#000'));fm.emissiveIntensity=.15})};
 const sm=(id,part,t,a,b,hs=1.75)=>btn(id,part,t,a,b,13.1,hs),yy=[80,143,207];
 for(let i=0;i<6;i++)sm('u'+(i+1),'user','USER\n'+(i+1),[90,164,227][i%3],yy[i/3|0]);for(let i=0;i<3;i++)sm('f'+(i+1),'fkeys','F'+(i+1),[90,164,227][i],207,2);
 sm('menu','menu','MENU',364,59);sm('enter','enter','ENTER',364,171,1.6);
 for(const [id,a,b,r] of [['up',364,115,0],['dn',364,227,2],['lt',301,171,1],['rt',427,171,3]]){btn(id,'arrows',' ',a,b,13.1,1);const m=P.flat(new T.Mesh(new T.ShapeGeometry(k.shape([[-1.7,-1.3],[1.7,-1.3],[0,1.6]].map(p=>p.map(u)))),new T.MeshBasicMaterial({color:'#0d0e10',toneMapped:false})));m.rotation.z=r*Math.PI/2;tp(m,a,b,3.68);k.part('arrows',m)}
 for(let i=0;i<12;i++)sm('w'+(i+1),'wsel',i,[559,622,685,749][i%4],yy[i/4|0]);
 sm('bon','bdr','BDR\nON/OFF',812,80,1.5);sm('bso','bdr','BDR\nSOFT',875,80,1.6);sm('bco','bdr','BDR\nCOLOR',812,143,1.5);sm('bsi','bdr','BDR\nSIZE',875,143,1.6);sm('rev','rev','REV',812,207,2);sm('grab','grab','GRAB',875,207,1.8);
 sm('fs1','fs','FS1',975,80,2);sm('fs2','fs','FS2',1038,80,2);sm('fs3','fs','FS3',975,143,2);sm('bg','bg','TRANS\nBG',1038,143,1.5);
 [['p','pip','PIP',1210],['k','keyer','KEYER',1273],['d','dsk','DSK',1337]].forEach(([q,part,n,a])=>['pg','pv','se'].forEach((e,i)=>sm(q+e,part,n+'\n'+['PGM','PVW','SETUP'][i],a,yy[i],1.5)));
 for(const [r,b,part] of [['p',344,'pgm'],['q',455,'pst']])['BLK','1','2','3','4','STILL','FREEZE','BKG'].forEach((t,i)=>btn(r+i,part,t,163.5+92.8*i,b,18.6,i%5&&i<5?2.8:i==6?2.1:2.4));
 btn('ftb','ftb','FTB',1267,310,16.3,2.3);[1,2,3].forEach((n,i)=>sm('s'+n,'speed',''+n,[1197,1267,1337][i],387,2.3));sm('pt','pt','PVW\nTRANS',1197,449,1.5);sm('mix','mix','MIX',1267,449,2);sm('wipe','wipe','WIPE',1337,449,1.9);btn('cut','cut','CUT',1214,528,16.3,2.4);btn('auto','auto','AUTO',1320,528,16.3,2.3);
 /* two small windows next to the T-bar */
 for(const b of [335,475]){const g=new T.Group;g.add(k.frame(u(6.8),u(4.4),u(.5),u(.5),u(.4),BLK));g.add(rb(5.8,3.4,.3,.2,k.mat(col('#0a1c11'),{roughness:.35,metalness:0})));tp(g,1133,b,.3);k.part('lights',g)}

 /* ---------- T-bar: arched cover with a slot, round hubs, turning arm, silver handle ---------- */
 {const R=40.4,p=k.group(top,u(X(1043.5)),u(Y(405)),0),CV=dk('#1d1e23',.65),arch=(h,hc)=>{const o=[];for(let i=0;i<=28;i++){const y=-h+2*h*i/28;o.push([y,hc+Math.sqrt(R*R-y*y)])}return o.concat([[h,-.5],[-h,-.5]])},side=(pts,x,w,m,b=.3)=>{const o=k.ext(new T.Shape(pts.map(q=>new T.Vector2(u(-q[0]),u(q[1])))),u(w),m,u(b));/* shape x = towards the front, y = up */o.rotation.set(Math.PI/2,Math.PI/2,0,'XYZ');o.position.x=u(x);p.add(o);return o};
  const hc=15-R,full=arch(31.2,hc);side(full,-17,14.4,CV);side(full,2.6,14.4,CV);const cut=(a,b)=>{const q=full.slice(0,29).filter(v=>v[0]>=a&&v[0]<=b);return q.concat([[q[q.length-1][0],-.5],[q[0][0],-.5]])};side(cut(-31.2,-22),-2.8,5.6,CV,.1);side(cut(22,31.2),-2.8,5.6,CV,.1);put(p,bx(5,46,.2,HOLE),0,0,.3);
  const hub=[];for(let i=0;i<=20;i++){const y=-12.1+24.2*i/20;hub.push([y,8.6-12.9+Math.sqrt(12.9*12.9-y*y)])}hub.push([12.1,-.5],[-12.1,-.5]);side(hub,-20.4,3.4,BLK);side(hub,17,3.4,BLK);
  const bar=k.group(p,0,0,u(-20)),g=new T.Group,lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.z=-Math.PI/2;return o},AL=k.mat('#8f9193',{metalness:.7,roughness:.42,side:T.DoubleSide});
  for(const q of [-1,1])g.add(lt([[0,1.6],[9.4,1.6],[9.6,1.9],[9.6,17.5],[8.2,24.6],[7.6,25.4],[0,25.4]].map(([r,x])=>[r,q*x]),AL));g.add(lt([[0,-1.7],[8.8,-1.7],[8.8,1.7],[0,1.7]],BLK));g.position.z=u(57);bar.add(g);
  const arm=pl([[-4.2,8],[4.2,8],[5.6,52],[-5.6,52]],2.2,STEEL,.2);arm.rotation.set(Math.PI/2,Math.PI/2,0,'XYZ');arm.position.x=u(-1.1);bar.add(arm);k.part('tbar',bar,{at:[0,0,u(60)]});on.push(S=>bar.rotation.x=.61*(1-2*(S.bar||0)))}

 /* ---------- name on the hood ---------- */
 sheet(top,390,14,9.95,0,(yc-191.7)/MM,g=>{const c=195,y=7;tx(g,'datavideo',c-171,y,5,{w:42});g.fillStyle='#8cc3e6';g.fillRect(c+103,y-2.4,28,4.8);tx(g,'SE-700',c+117,y,2.7,{w:20,c:'#1d2128'});tx(g,'DIGITAL VIDEO SWITCHER',c+164,y,2.6,{w:62})});

 /* ---------- rear. rp(px,py) = position in the drawing on page 9 ---------- */
 const re=k.group(root,0,0,u(-LL/2));re.rotation.y=Math.PI;const rx=p=>-180.7+(p-40)*.365,ry=p=>51.9-(p-23)*.375,rp=(o,a,b,z=.1)=>put(re,o,rx(a),ry(b),z);
 const cross=(r,m=BLK)=>{const g=new T.Group;g.add(cy(r,r*.4,m,{top:r*.75}));for(const a of [0,1]){const q=bx(r*1.15,r*.24,.08,HOLE);q.rotation.z=.785+a*1.571;put(g,q,0,0,r*.4)}return g};
 sheet(re,400,62,.16,0,31,g=>{const x=p=>rx(p)+200,y=p=>62-ry(p),t=(q,a,b,w,h=1.9)=>tx(g,q,x(a),y(b),h,w?{w:w*.365}:{}),box=(a,b,c,d)=>{g.lineWidth=.35;g.beginPath();g.roundRect(x(a),y(b),x(c)-x(a),y(d)-y(b),1.2);g.stroke()},cut=(q,a,b,w)=>{g.clearRect(x(a)-w*.365/2-1,y(b)-1.3,w*.365+2,2.6);t(q,a,b,w,2)},ln=(a,b,c,d,w=1)=>{g.lineWidth=w;g.beginPath();g.moveTo(x(a),y(b));g.lineTo(x(c),y(d));g.stroke()};
  box(12,61,261,133);cut('VIDEO IN',136.5,61,46);box(382,61,570,133);cut('VIDEO OUT',476,61,58);box(632,28,806,133);cut('AUDIO IN',719,29,48);
  t('F/W UPGRADE',75,22,75);for(const [q,a,w] of [['HDMI 1',40,30],['HDMI 2',109,33],['SDI 1',177.6,24],['SDI 2',233,25],['SDI 1',411,24],['SDI 2',466,25],['HDMI',536,26]])t(q,a,75,w);
  t('CH 1',707,61,20);t('CH 2',790,61,22);t('GPI',821,81,18);t('ETHERNET',869,81,58);t('TALLY',955,81,31);t('POWER',955,8.5,39);t('DC IN',1042,130,29);t('12V 23W',1036,139,46);
  g.strokeStyle='#c4c7c9';for(const a of [40,108.5,534.5])ln(a,93,a,108);ln(178,107,232,107);ln(411,107,465,107);ln(820.5,88,820.5,115);ln(955,88,955,96);g.strokeStyle=INK;
  ln(65,9.5,84,9.5,.35);g.beginPath();g.arc(x(66),y(9.5),.85,0,7);g.fill();ln(70,9.5,75,5.8,.3);ln(72,9.5,77,13,.3);g.fillRect(x(77),y(12),.9,.9);
  ln(1018,23,1026,23,.35);ln(1018,23,1018,33,.4);ln(1011,33,1025,33,.4);ln(1014,36,1022,36,.4);ln(1016.5,39,1019.5,39,.4);
  t('CE',305,124,22,5);g.lineWidth=.45;g.strokeRect(x(327),y(118),3.6,4.6);ln(325,117,340,117,.45);ln(322,113,343,132,.4);ln(343,113,322,132,.4);g.fillRect(x(325),y(133.5),5.5,1.1)});
 const hdmi=(id,a)=>{const g=new T.Group;g.add(P.hdmi());put(g,cross(2.6),0,9.6,0);const z=new T.Group;z.add(rb(21,7.2,1.2,.8,BLK,.2));for(const q of [-6,6])put(z,cross(2.3,STEEL),q,-.4,1.2);
  const hs=[[0,8.5,5.4,3.6],[0,15.6,5.4,3.6]].map(q=>P.rr(q[2],q[3],.3,q[0],q[1]-10,3).reverse()),w=10.5,sh=[[-w,-10],[w,-10],[w,-3.3],[w-2,-3.3],[w-2,.3],[w,.3],[w,3.8],[w-2,3.8],[w-2,7.4],[w,7.4],[w,10],[-w,10],[-w,7.4],[-w+2,7.4],[-w+2,3.8],[-w,3.8],[-w,.3],[-w+2,.3],[-w+2,-3.3],[-w,-3.3]],h=new T.Group;h.add(P.holed(P.shape(sh),hs,1.2,BLK,.1));h.rotation.x=Math.PI/2;put(z,h,0,3.6,10);
  for(const q of [-1,1]){const e=pl([[0,0],[20,0],[20,-3.6],[0,-7]],1,BLK,.1);e.rotation.y=-Math.PI/2;put(z,e,q<0?-9.5:10.5,3.6,0)}put(g,z,0,-9.9,0);rp(g,a,115);k.part(id,g,{at:[0,0,u(2)]})};
 hdmi('in1',40);hdmi('in2',108.5);hdmi('hout',534.5);
 for(const [id,a] of [['in3',177.6],['in4',232.5],['out1',411],['out2',465.6]]){const g=P.bnc(20);rp(g,a,107);k.part(id,g)}
 for(const [id,a] of [['xlr1',677.6],['xlr2',760.5]]){const g=P.xlr('f3');rp(g,a,91);k.part(id,g)}
 {const g=new T.Group;g.add(k.frame(u(15.4),u(7),u(1),u(.7),u(.6),STEEL));g.add(rb(14,5.8,.1,.3,HOLE));put(g,rb(11.6,1.9,.8,.2,k.mat('#e9ebec',{roughness:.5})),0,.8,.1);for(let i=0;i<4;i++)put(g,bx(1.3,.2,.1,P.GOLD),-3.9+i*2.6,-.3,.8);for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*14.4,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*14.4,0,2.6);put(g,cy(1.35,.2,HOLE),a*14.4,0,3.2)}rp(g,74,41);k.part('usb',g)}
 {const g=new T.Group,r=18;g.add(cy(r,.12,k.mat('#17191d',{roughness:.9})));const geo=new T.CircleGeometry(u(.8),6),pts=[];for(let i=-11;i<=11;i++)for(let c=-10;c<=10;c++){const a=c*2.1+(i&1),b=i*1.82;if(Math.hypot(a,b)<r-1.4)pts.push([a,b])}const im=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:'#000',toneMapped:false}),pts.length),m=new T.Matrix4;pts.forEach((p,i)=>{m.makeTranslation(u(p[0]),u(p[1]),u(.18));im.setMatrixAt(i,m)});g.add(im);put(g,rg(r+.2,r-.5,.3,BLK));for(const a of [-16,16])for(const b of [-16,16])put(g,cross(2.9),a,b,0);rp(g,321.6,55);k.part('fan',g);rp(cross(2.9),567,12.5)}
 {const g=new T.Group;g.add(rg(2.9,1.8,.9,BLK));put(g,rg(2.1,1.75,1,STEEL));g.add(cy(1.75,.1,HOLE));rp(g,820.5,117);k.part('gpi',g)}
 {const g=P.rj45();g.scale.set(.9,1.12,1);rp(g,868,107);k.part('lan',g)}
 {const g=new T.Group,sh=(w,h,t,r)=>{const a=w/2,b=h/2;return [[-a+r,b],[a-r,b],[a-r*.3,b-r*.3],[a,b-r],[a-t,-b+r],[a-t-r*.35,-b+r*.35],[a-t-r,-b],[-a+t+r,-b],[-a+t+r*.35,-b+r*.35],[-a+t,-b+r],[-a,b-r],[-a+r*.3,b-r*.3]]};g.add(P.holed(P.shape(sh(20,11.6,2,2.6)),[sh(17,8.7,1.7,1.8).reverse()],3.6,P.CHR,.35));g.add(pl(sh(17.2,8.9,1.7,1.8),3,k.mat('#141414',{roughness:.6})));for(let r=0;r<3;r++)for(let i=0;i<5;i++){const a=-4.6+i*2.3-(r==1?1.15:0),b=2.1-r*2.05;put(g,rg(.75,.4,.2,P.GOLD),a,b,3);put(g,cy(.4,.1,HOLE),a,b,3)}for(const a of [-1,1]){put(g,cy(2.9,2.6,STEEL,{seg:6}),a*12.45,0,0);put(g,rg(2.3,1.35,1.5,P.CHR),a*12.45,0,2.6);put(g,cy(1.35,.2,HOLE),a*12.45,0,3.2)}rp(g,955,108);k.part('tally',g)}
 /* rocker lying on its side: OFF left, ON right, as in the drawing. Shown pressed at ON */
 {const g=new T.Group,red=k.mat(col('#7a171b'),{roughness:.5,metalness:0});g.add(rb(21.2,15.1,1.3,.6,BLK,.3));put(g,rb(16.4,10.6,.1,.4,HOLE),0,0,1.3);const o=k.ext(new T.Shape([[-7.9,0],[7.9,0],[7.9,1.3],[-.2,2.2],[-7.9,5]].map(p=>new T.Vector2(u(p[0]),u(p[1])))),u(9.8),red,u(.25));o.rotation.x=Math.PI/2;put(g,o,0,4.9,1);
  const t1=P.text('ON',2.4,{color:'#f3f3f1'}),t2=P.text('OFF',2.4,{color:'#f3f3f1'}),lay=(t,a,x,z)=>{const h=new T.Group;t.rotation.z=Math.PI/2;h.add(t);h.rotation.y=a;put(g,h,x,0,z)};lay(t1,.11,3.9,2.98);lay(t2,.33,-4.2,4.98);rp(g,955,36);k.part('power',g)}
 {const g=new T.Group,m=k.mat('#1b1d20',{metalness:.4,roughness:.45});g.add(cy(2.2,3,STEEL));put(g,cy(4.8,9.6,m,{seg:40}),0,0,2.4);for(let i=0;i<32;i++){const a=i/32*Math.PI*2;put(g,bx(.5,.5,8.6,m),Math.cos(a)*4.85,Math.sin(a)*4.85,7.2)}rp(g,1040,23);k.part('gnd',g)}
 {const g=new T.Group;g.add(cy(5.8,1.8,STEEL,{seg:6}));for(let i=0;i<4;i++)put(g,rg(4.3,2.9,.5,STEEL),0,0,1.8+i*.8);g.add(cy(2.9,2.2,HOLE));put(g,cy(.9,4,STEEL));rp(g,1040,108);k.part('dc',g)}
}
