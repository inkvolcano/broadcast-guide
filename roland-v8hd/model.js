/* Roland V-8HD in 3D. All numbers are millimetres. Scale: 1/30 unit per mm, so 317 x 187 x 52 mm (70 mm high with feet and knobs).
   Positions were measured in the scale drawing on page 98 of the Reference Manual; labels and finish from Roland's product photos.
   X = from the left edge (0 to 317), Y = from the rear edge towards you (0 to 186.8), H = height above the bottom plate. */
function buildV8HD(k){
 const s=1/30,T=k.T,P=HDParts(k,s),{rb,cy,bx,rg,pl,put}=P,u=v=>v*s,root=k.group(null,0,-.55,0),st=()=>cur;let cur={};
 const col=c=>new T.Color(c).convertSRGBToLinear(),ink=c=>{const m=new T.MeshBasicMaterial({color:col(c),toneMapped:false});return m},flat=(g,m)=>{const o=new T.Mesh(g,m);o.userData.ink=1;return o};
 const dk=(c,r,f)=>P.dark(c,r,{reflectivity:f,envMapIntensity:.55}),BODY=dk('#171719',.8,.08),BODY2=dk('#111113',.62,.13),ALU=k.mat('#a3a5a7',{roughness:.48,metalness:.75}),ALU2=k.mat('#9c9ea0',{roughness:.52,metalness:.75}),HOLE=new T.MeshBasicMaterial({color:'#010101',toneMapped:false}),RUB=dk('#161617',.55,.2),GLOSS=dk('#08090a',.3,.2),CHR=P.CHR;
 let late;const on=[];k.screens.push(S=>{cur=S;const L=V8.lights(S);on.forEach(f=>f(L,S))});
 const lit=(c,S)=>Array.isArray(c)?c[S.bl||0]:c;
 /* profile seen from the side, stretched along the width */
 const prof=(pts,x0,w,m,b=.4,holes=[])=>{const f=q=>q.map(([y,h])=>new T.Vector2(u(93.4-y),u(h))),sh=new T.Shape(f(pts));holes.forEach(h=>sh.holes.push(new T.Path(f(h))));const o=k.ext(sh,u(w),m,u(b));o.rotation.y=Math.PI/2;o.position.x=u(x0-158.5);root.add(o);return o};

 /* ---------- case ---------- */
 prof([[1.1,.6],[1.1,37.6],[.4,38.5],[.2,40],[.3,42],[1,43.1],[17,50.6],[18.8,51.2],[21,51.1],[182.2,37.3],[184,36.6],[185,35.2],[185,33.6],[180.9,14.3],[179.4,14.1],[176.4,.6]],7.2,302.8,BODY,.25);
 const zf=(a)=>a.map(([z,h])=>[186.8-z,h]);
 const bar=zf([[.2,33.4],[0,35],[.7,37],[2.4,37.9],[4,38.1],[166.6,52],[168.4,52.1],[170,51.6],[185.6,44.3],[186.6,43.2],[186.8,41.8],[186.8,37.5],[5.2,17.4]]);
 const low=zf([[39.6,0],[184.8,0],[186.8,1.6],[186.8,38],[61.3,24.2]]),win=zf([[62.4,22.6],[162.6,33.6],[164.6,32.8],[164.9,30.9],[149.6,10.9],[147.4,8.7],[144.2,7.6],[52,7.6],[50.2,8.2],[50.4,10]]);
 const wedge=zf([[5.4,17.8],[61.3,24.2],[39.6,0],[13,0],[11,1.6]]);
 for(const r of [0,1]){prof(bar,r?310:0,7,ALU,.5);prof(low,r?310:3.2,3.8,ALU,.35,[win]);prof(wedge,r?310:.9,6.1,ALU2,.4)}
 /* side bolts with a hexagon socket, and the openings in the side walls */
 const slot=(f,x,y,w,h)=>put(f,rb(w,h,.12,Math.min(w,h)/2,HOLE),x,y,0);
 for(const r of [0,1]){const f=k.face(root,r?'rear':'front',u(r?151.5:-151.5),0,0),X=y=>r?93.4-y:y-93.4;
  for(const [y,h,z] of [[10.6,41.1,7],[178.4,31.5,7],[9.15,6.35,3.8],[167,6.35,6.1]]){const b=new T.Group;b.add(rg(3.5,2.9,.15,k.mat('#5f6264',{metalness:.6,roughness:.4})));b.add(cy(2.8,.5,CHR,{top:2.4}));put(b,cy(1.25,.06,HOLE,{seg:6}),0,0,.5);put(f,b,X(y),h,z)}
  if(r){for(let i=0;i<19;i++)slot(f,X(29.7+5.02*i),25.1,2,6.8);for(const y of [38.2,43.2,48.2,53.2,58.3,73.3,123.4,128.4,133.5])slot(f,X(y),14.4,2,6.9)}
  else{for(let i=0;i<19;i++)slot(f,X(30.7+5.07*i),25.2,2,7.2);for(let i=0;i<20;i++)slot(f,X(38.3+5.08*i),14.7,2,7.2)}
  if(r)late=()=>side(f,X)}
 /* front: three screws and 56 openings */
 const fr=k.group(root,0,u(24.5),u(89.75)),ff=k.face(fr,'left');fr.rotation.x=.206;for(const x of [16.5,158.5,300.5]){const g=new T.Group;g.add(cy(2.6,1,k.mat('#26282a',{metalness:.6,roughness:.35}),{top:2.1}));put(g,cy(1.05,.05,HOLE,{seg:6}),0,0,1);put(ff,g,x-158.5,-7.6,0)}
 const gr=k.group(root,0,u(7.3),u(84.6)),gf=k.face(gr,'left');gr.rotation.x=.218;for(let i=0;i<56;i++)slot(gf,19+i*5.06-158.5,.9,1.75,7.4);
 /* feet */
 const bf=k.face(root,'bottom',0,u(.6),0);for(const x of [28.25,288.95])for(const y of [21.7,156]){const g=new T.Group;const cup=k.mesh(new T.LatheGeometry([[0,0],[11,0],[10.9,1.8],[10.3,3.4],[9.2,4.4],[0,4.4]].map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),RUB);cup.rotation.x=Math.PI/2;g.add(cup);put(g,cy(8.5,3.1,k.mat('#0b0c0c',{roughness:1,metalness:0})),0,0,4.3);put(bf,g,x-158.5,y-93.4,0)}

 /* ---------- printing: one sheet per face ---------- */
 const sheet=(f,w,h,z,draw,cy0=0)=>{const q=10,c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=flat(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));o.raycast=()=>{};put(f,o,0,cy0,z);
  const go=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.scale(q,q);g.fillStyle=g.strokeStyle='#eceeed';draw(g);t.needsUpdate=true};go();document.fonts?.load?.('600 44px Barlow').then(()=>{go();k.screens.forEach(f=>f(cur))})};
 const tx=(g,s,x,y,h,o={})=>{g.save();g.fillStyle=o.c||'#eceeed';g.font=`600 ${h/.7}px Barlow,Arial,sans-serif`;g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.translate(x,y+h/2);if(o.w){g.scale(o.w/g.measureText(s).width,1)}g.fillText(s,0,0);g.restore()};
 const ln=(g,x0,x1,y,w=.32)=>g.fillRect(x0,y-w/2,x1-x0,w);

 /* ---------- top panel ---------- */
 const tilt=.0855,top=k.group(root,0,u(44.88),0);top.rotation.x=tilt;const tf=k.face(top,'top'),tp=(o,x,y,z=0)=>put(tf,o,x-158.5,(93.4-y)*1.0037,z);
 /* px,py = pixel in the product photo at 2000 px wide */
 const X=p=>(p-3.1)/6.275,Y=p=>(p-34.7)/6.23;
 sheet(tf,302.8,164,.03,g=>{g.translate(-7.2,0);g.translate(0,82-93.4);
  const t=(s,x,y,h=1.95,o)=>tx(g,s,X(x),Y(y),h,o),l=(a,b,y)=>ln(g,X(a),X(b),Y(y));
  t('HD VIDEO SWITCHER',1757,194,2.95,{a:'right',w:42.6});t('V-8HD',1832,188,4.6,{w:21.6});
  t('OUTPUT FADE',155,250);t('CAPTURE',282,250);t('IMAGE',282,268);t('USER',459,250);l(375,545,266);t('1',409,283);t('2',510,283);t('FREEZE',411,387);t('AUTO',511,387);t('SWITCHING',511,404);t('DSK',808,250,2.15);l(593,1023,266);t('LEVEL',638,387);t('GAIN',763,387);
  for(const y of [387,587])for(const [a,b] of [[889,989],...(y>400?[[413,513]]:[])]){t('PVW',a,y);t('ON',b,y);if(y>400)t('(SOURCE)',a,604,1.75)}
  for(const [n,a,b,c] of [['PinP 1',116,547,331],['PinP 2',595,1023,809]]){t(n,c,451,2.15);l(a,b,467);t('POSITION H',a+44,587);t('(SIZE)',a+44,604,1.75);t('POSITION V',a+170,587);t('(ZOOM)',a+170,604,1.75)}
  t('MODE',219,658,2.15);l(116,321,674);[['AUX',696],['PinP1 SOURCE',722],['PinP2 SOURCE',749],['MEMORY',775]].forEach(([n,y])=>t(n,136,y,1.85,{a:'left'}));t('AUX / PinP SOURCE / MEMORY',952,658,2.15);l(435,1468,674);l(329,429,735);for(let i=0;i<7;i++)l(512+i*137.7,567+i*137.7,735);
  t('TRANSITION',1597,659);t('MIX',1575,682,1.85);t('WIPE',1637,682,1.85);t('A',366,854,3.6);t('PGM',366,877);t('B',367,990,3.6);t('PST',367,1013);t('SPLIT / VFX',230,928,2.15);l(213,249,859);l(213,250,995);
  t('MENU',1794,316);t('EXIT',1793,441);t('VALUE',1791,587);t('(PUSH) ENTER',1791,604,1.75);l(1696,1707,735);l(1698,1721,1032);
  for(const x of [608,667,733,792]){g.beginPath();g.arc(X(x),Y(372),.42,0,7);g.fill()}
  /* scale around OUTPUT FADE */
  const cx=24.2,cy=47.4,r=8.1;g.lineWidth=.36;g.beginPath();g.arc(cx,cy,r,Math.PI*.86,Math.PI*2.14);g.stroke();g.fillRect(cx-.6,cy-r-1.1,1.2,2);for(const q of [-1,1]){const a=q<0?Math.PI*.86:Math.PI*.14,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;g.save();g.translate(x,y);g.rotate(q*.38);g.beginPath();g.moveTo(-.85,-.6);g.lineTo(.85,-.6);g.lineTo(0,1.5);g.fill();g.restore()}
  t('BLACK',114,397,1.85);t('WHITE',200,397,1.85);g.lineWidth=.25;g.strokeRect(X(120),Y(378)-.85,2.5,1.7);g.fillRect(X(179),Y(378)-.85,2.7,1.7)});

 /* a lit key: dark well, soft cap, glowing face. key = name in V8.lights */
 const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,4,32,32,44);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ededed');q.addColorStop(1,'#a6a6a6');g.fillStyle=q;g.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
 const face=(w,h,r)=>{const g=new T.ShapeGeometry(P.shape(P.rr(w,h,r)),4),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/u(w)+.5,p.getY(i)/u(h)+.5);return flat(g,new T.MeshBasicMaterial({map:gt,toneMapped:false}))};
 const keycap=(id,key,x,y,w,h,o={})=>{const [fw,fh]=o.f||[w+1.9,h+1.9],R=o.r||1.9,well=new T.Group,g=new T.Group;put(well,rb(fw+.5,fh+.5,.16,R+1.1,k.mat('#2b2d2f',{roughness:.4,metalness:.3})),0,0,0);put(well,rb(fw-.3,fh-.3,.2,R+.8,GLOSS),0,0,.02);tp(well,x,y);
  const cap=rb(w,h,1.65,R,k.mat('#a6a9aa',{roughness:.35,metalness:0}),.5);put(g,cap,0,0,.1);const fc=face(w-1.3,h-1.3,R-.45);put(g,fc,0,0,1.78);
  if(o.t){const tt=P.text(o.t,o.th,{color:'#141718'});put(g,tt,o.tx||0,o.ty||0,1.82)}
  tp(g,x,y);k.part(id,g,{press:1});on.push((L,S)=>{const c=col(lit(L[key],S));fc.material.color.copy(c);cap.material.color.copy(c).multiplyScalar(.3)});return g};
 const sm=(id,key,x,y,o)=>keycap(id,key,x,y,8.8,8.8,o);
 for(let i=0;i<8;i++){const x=73.3+22.06*i,n=String(i+1);sm('aux','x'+n,x,112.4,{t:n,th:2.7});for(const [r,y] of [['a',132.3],['b',154.3]])keycap('xp'+r,r+n,x,y,17.8,14.8,{f:[20.3,16.8],r:2.4,t:n,th:3.1,tx:-5.6,ty:3})}
 keycap('cut','cut',253.8,132.3,14.8,14.8,{f:[17.2,16.8],r:2.4,t:'CUT',th:2.7,ty:3});keycap('auto','auto',253.8,154.3,14.8,14.8,{f:[17.2,16.8],r:2.4,t:'AUTO',th:2.7,ty:3});
 for(const [id,x,y,key] of [['cap',44.3,47.5],['user1',64.3,47.5],['user2',80.4,47.5],['dskpvw',140.5,47.5],['dskon',156.5,47.5],['p1pvw',64.3,79.4],['p1on',80.4,79.4],['p2pvw',140.5,79.4],['p2on',156.5,79.4],['menub',284.9,37.5,'menu'],['exit',284.9,57.4],['mode',44.3,112.4],['trans',253.8,112.6],['spab',44.3,132.3,'spa'],['spbb',44.3,154.3,'spb']])sm(id,key||id,x,y);
 /* small lights */
 const led=(id,key,x,y)=>{const g=new T.Group;g.add(cy(1.25,.14,HOLE));const o=flat(new T.CylinderGeometry(u(.95),u(1.02),u(.4),20),ink('#8b9499'));o.rotation.x=Math.PI/2;put(g,o,0,0,.25);tp(g,x,y);k.part(id,g);on.push((L,S)=>o.material.color.copy(col(lit(L[key],S))))};
 led('fadeled','l_blk',16.2,55.4);led('fadeled','l_wht',32.2,55.4);['aux','p1','p2','mem'].forEach((n,i)=>led('modeled','l_'+n,18.2,[106,110.2,114.5,118.7][i]));led('tled','l_mix',246.3,103.9);led('tled','l_wipe',255.3,103.9);led('fled','l_a',268.9,112.2);led('fled','l_b',268.9,160.3);
 /* tapered rubber knobs */
 const knob=(id,x,y,h,mark,a)=>{tp(rg(6.9,6.2,.12,BODY2),x,y,.01);const g=new T.Group,p=[[0,.2],[5.95,.2],[6,1],[5.85,3],[5.2,h-1.1],[4.95,h-.35],[4.5,h],[0,h]].map(q=>new T.Vector2(u(q[0]),u(q[1]))),b=k.mesh(new T.LatheGeometry(p,48),RUB);b.rotation.x=Math.PI/2;g.add(b);
  if(mark){const w=ink('#e6e8e7'),t=flat(new T.PlaneGeometry(u(.8),u(2.9)),w);put(g,t,0,3.2,h+.03);const q=flat(new T.PlaneGeometry(u(.8),u(h-1.6)),w);q.material.side=T.DoubleSide;q.rotation.x=-Math.PI/2-.075;put(g,q,0,5.63,h/2+.1);const e=flat(new T.PlaneGeometry(u(.8),u(.75)),w);e.rotation.x=-.75;put(g,e,0,4.82,h-.2)}
  tp(g,x,y);k.part(id,g,{turn:1,at:[0,0,u(h)]});return g};
 const fd=knob('fade',24.2,47.4,13.2,1);on.push((L,S)=>fd.rotation.z=-(S.fade||0)*2.4);knob('dsklev',100.4,47.4,13.2,1);knob('dskgain',120.5,47.4,13.2,1);
 for(const [id,x,y] of [['p1h',24.2,79.4],['p1v',44.3,79.4],['p2h',100.4,79.4],['p2v',120.5,79.4],['value',284.9,79.4],['spak',24.2,132.3],['spbk',24.2,154.3]])knob(id,x,y,12.6);
 /* monitor */
 const mon=new T.Group;mon.add(rb(104.1,60.9,.12,2,BODY2));put(mon,rb(103.3,60.1,.35,1.6,GLOSS,.1),0,0,.02);put(mon,k.screen(u(95.2),u(53.9),960,(g,w,h,S)=>V8.draw(g,w,h,S)),0,-.25,.4);tp(mon,220.75,59.75);k.part('lcd',mon);
 /* video fader */
 const pt=P.rr(19.3,75.2,1.4),sl=P.rr(4.8,53.9,.3).reverse(),pf=new T.Group;pf.add(rb(20.1,76,.1,1.8,BODY2));put(pf,P.holed(P.shape(pt),[sl.map(([x,y])=>[x,y-.15])],.9,dk('#131315',.6,.15),.15),0,0,.05);put(pf,rb(4.8,53.9,.1,.3,k.mat('#2a1208',{roughness:.9})),0,-.15,.08);tp(pf,284.95,136.3);
 const bar2=new T.Group,hd=new T.Group,lt=(pts,m)=>{const o=k.mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(u(q[0]),u(q[1]))),48),m);o.rotation.z=-Math.PI/2;return o};
 for(const q of [-1,1]){const e=lt([[3.45,14.1],[5,14.1],[5.55,13.7],[6,2.1],[0,2.1]].map(([r,x])=>[r,q*x]),k.mat('#c9cbcd',{roughness:.3,metalness:.85,side:T.DoubleSide}));hd.add(e);const en=k.face(hd,q>0?'rear':'front',u(q*11.6),0,0);en.add(cy(3.45,.1,HOLE));put(en,rg(3.55,3.2,2.5,BODY2));put(en,P.cross(2.6),0,0,.1)}
 hd.add(lt([[0,-2.1],[6.02,-2.1],[6.02,2.1],[0,2.1]],RUB));put(bar2,hd,0,0,10);const stem=pl([[-2.1,-1],[2.1,-1],[2.1,9],[-2.1,9]],11,RUB,.3);stem.rotation.x=Math.PI/2;put(bar2,stem,0,5.5,0);tp(bar2,284.95,112.4);k.part('fader',bar2,{at:[0,0,u(12)]});
 on.push((L,S)=>bar2.position.y=u((93.4-(112.4+48*(S.f||0)))*1.0037));

 /* ---------- sloping back edge with 12 vents ---------- */
 const sg=k.group(root,0,u(47.2),u(9.7-93.4));sg.rotation.x=-.414;const sf=k.face(sg,'top');for(const p of [109,204,298,392,486,581,1358,1452,1546,1640,1734,1829])slot(sf,X(p+31)-158.5,4.8,9.9,1.7);

 /* ---------- rear ---------- */
 const rf=k.face(root,'right',0,0,u(1.1-93.4)),rp=(o,x,h,z=0)=>put(rf,o,158.5-x,h,z);
 sheet(rf,302.8,38,.04,g=>{g.translate(151.4,38);const x=p=>p/6.3-158.7,y=p=>-(393-p)/6.3,t=(s,a,b,h=1.75,o)=>tx(g,s,x(a),y(b),h,o);
  const box=(a,b,m,f)=>{const X0=x(a),W=x(b)-X0;g.lineWidth=.28;f?g.fillRect(X0,y(m)-1.45,W,2.9):g.strokeRect(X0,y(m)-1.45,W,2.9)};
  t('(PSB-7U)',218,263);t('DC IN 12-17V',218,359);t('REMOTE',325,372);t('USB MEMORY',489,372);for(const a of [625,773]){t('L',a,178);t('R',a-2,352)}
  box(607,693,372);t('AUDIO OUT',650,372);box(701,788,372,1);t('AUDIO IN',744,372,1.75,{c:'#1b1c1e'});box(836,1062,372);t('OUTPUT',949,372);box(1113,1824,372,1);t('INPUT',1469,372,1.75,{c:'#1b1c1e'});t('MENU',857,352);t('SCALER',1140,352);t('SCALER',1235,352);
  for(let i=0;i<11;i++){const cx=158.5-(31.2+15.04*i),cy=y(174),out=i>7;g.lineWidth=.26;g.beginPath();g.roundRect(cx-1.55,cy-1.45,3.1,2.9,.4);out?g.stroke():g.fill();tx(g,String(out?i-7:i+1),cx,cy,1.8,{c:out?'#dcdedd':'#1b1c1e'})}
  g.beginPath();g.moveTo(x(317),y(166));g.lineTo(x(594),y(166));g.lineTo(x(594),y(181));g.lineTo(x(583),y(170));g.lineTo(x(402),y(170));g.lineTo(x(391),y(182));g.lineTo(x(317),y(182));g.fill();t('CTL/EXP',354,174,1.7,{c:'#1b1c1e'});t('2',401,273);t('1',577,273);
  g.lineWidth=.25;g.beginPath();g.moveTo(x(227),y(204));g.lineTo(x(227),y(222));g.moveTo(x(214),y(222));g.lineTo(x(242),y(222));for(const a of [216,227,239]){g.moveTo(x(a),y(222));g.lineTo(x(a-4),y(230))}g.stroke();
  g.beginPath();for(const a of [191,218,244]){g.moveTo(x(a)+1,y(376));g.arc(x(a),y(376),1,a==218?.7:0,a==218?5.6:7)}g.moveTo(x(198),y(376));g.lineTo(x(218),y(376));g.moveTo(x(225),y(376));g.lineTo(x(237),y(376));g.moveTo(x(188),y(376));g.lineTo(x(194),y(376));g.moveTo(x(241),y(376));g.lineTo(x(247),y(376));g.moveTo(x(244),y(373));g.lineTo(x(244),y(379));g.stroke();g.beginPath();g.arc(x(218),y(376),.4,0,7);g.fill()},19);
 for(let i=0;i<11;i++){const x=31.2+15.04*i,g=new T.Group,h=P.hdmi();h.rotation.z=-Math.PI/2;put(g,h,0,0,-.25);rp(g,x,17.65);k.part(i<6?'in16':i<8?'in78':i<10?'out12':'out3',g);rp(P.cross(2.65),x-.1,30);slot(rf,158.5-(23.3+15.04*i),25.2,2,10)}
 for(const [x,h] of [[192.6,22.3],[206.7,22.3],[239.8,18.35],[265.9,22.5],[11.15,30.15],[305.95,30.15],[23.2,34.6],[159.05,34.6],[293.95,34.6]])rp(P.cross(3.1),x,h);
 for(const [x,id] of [[199.7,'ain'],[213.7,'aout']])for(const [h,c] of [[29.3,'#d9d9d2'],[15.2,'#b5231d']]){const g=new T.Group;g.add(cy(5.5,.5,GLOSS));put(g,rg(4.15,3.45,6.1,CHR),0,0,.4);put(g,cy(3.45,.2,HOLE),0,0,.4);put(g,rg(3.35,1.75,5.2,k.mat(c,{roughness:.45,metalness:0})),0,0,.5);put(g,cy(1.75,.3,HOLE),0,0,.6);put(g,rg(1.7,1.35,4.6,P.NI),0,0,.6);rp(g,x,h);k.part(id,g)}
 for(const x of [230.8,248.8]){const g=new T.Group;g.add(rg(7.5,4.4,.5,CHR));put(g,cy(6.9,.12,k.mat('#55585a',{metalness:.7,roughness:.4}),{seg:6}),0,0,.5);put(g,cy(6.6,2,CHR,{seg:6}),0,0,.6);put(g,rg(5.4,4.4,.1,k.mat('#3c3f41',{metalness:.7,roughness:.4})),0,0,2.6);for(let i=0;i<6;i++)put(g,rg(4.5,3.3,.55,i%2?P.NI:CHR),0,0,2.5+i*.8);put(g,rg(4.3,3.2,5,P.NI),0,0,2.4);put(g,cy(3.25,.2,HOLE),0,0,2.55);rp(g,x,29.3);k.part('ctl',g)}
 {const g=new T.Group;g.add(rb(14.9,6.4,.1,.6,HOLE));g.add(P.fr(14.5,6,1,.4,.5,CHR));put(g,rb(11.1,2.2,.8,.2,k.mat('#1a1b1c')),0,.6,.1);for(let i=0;i<4;i++)put(g,bx(1.1,.1,.75,P.GOLD),-3.6+i*2.4,-.55,.1);for(const x of [-3.4,3.4])for(const y of [-2.5,2.5])put(g,bx(2.2,.5,.9,P.NI),x,y,.1);rp(g,239.75,12.9);k.part('usbm',g)}
 {const g=new T.Group,o=[[-5.15,-4.85],[5.15,-4.85],[5.15,2.6],[3.1,4.85],[-3.1,4.85],[-5.15,2.6]],q=o.map(p=>p.map(v=>v*.86));g.add(pl(o,.08,HOLE));g.add(P.holed(P.shape(o),[q.slice().reverse()],1,CHR,.12));put(g,rb(5.6,3.2,.8,.2,k.mat('#2a2c2e')),0,-.1,.1);for(const x of [-1.3,1.3])for(const y of [-1.75,1.55])put(g,bx(1.1,.15,.75,P.GOLD),x,y,.1);rp(g,265.9,14.45);k.part('remote',g)}
 {const g=new T.Group;g.add(P.fr(9.5,11.5,.6,.7,.5,GLOSS));g.add(rb(8.2,10.2,.1,.3,HOLE));put(g,cy(3.2,.25,k.mat('#17181a')),0,1.5,.1);put(g,rg(3.2,2.5,.4,P.NI2||P.NI),0,1.5,.1);put(g,cy(1,.6,CHR),0,1.5,.2);put(g,bx(6.2,.35,.3,CHR),0,-1.9,.1);rp(g,282.85,14.25);k.part('dc',g)}
 {const g=new T.Group;g.add(rg(3.4,2.9,.2,CHR));g.add(cy(3,1.7,CHR,{top:2.5}));put(g,bx(3.4,.8,.1,HOLE),0,0,1.7);put(g,bx(.8,3.4,.1,HOLE),0,0,1.7);rp(g,281.4,34.4);k.part('gnd',g)}
 {const g=new T.Group;put(g,pl([[-4.8,-12],[4.8,-12],[4.8,12.05],[-4.8,12.05]],1.3,BODY2,.3),0,0,3.7);put(g,rb(9.6,9,3.8,.5,BODY2),0,-7.2,.2);put(g,rb(9.6,2,3.8,.5,BODY2),0,11,.2);put(g,rg(3.7,3,.4,BODY2),0,0,4.9);put(g,P.cross(2.9),0,0,4.9);rp(g,297.4,13.25);k.part('hook',g);rp(rb(4,3,.4,1.4,HOLE),304.3,13.2)}

 /* ---------- right side: headphones and power ---------- */
 function side(f,X){const lab=new T.Group;put(f,lab);
  sheet(f,120,34,.05,g=>{g.translate(60,34);g.save();const q=y=>X(y)-0;const t=(s,y,h,z=1.75)=>tx(g,s,q(y),-h,z);t('PHONES',101.9,18.8);t('POWER',65.2,18.7);t('ON',69.7,16.6,1.5);t('OFF',61.1,16.6,1.5);for(const y of [66.7,64.5]){g.beginPath();g.arc(q(y),-16.6,.4,0,7);g.fill()}ln(g,q(106),q(98),-15,.25);for(const y of [96.2,90.6]){g.beginPath();g.arc(q(y),-10.6,.45,0,7);g.fill()}
   const a=q(117.8);g.lineWidth=.35;g.beginPath();g.arc(a,-15.2,1.3,Math.PI,0);g.lineTo(a+1.3,-14);g.moveTo(a-1.3,-15.2);g.lineTo(a-1.3,-14);g.stroke();g.fillRect(a-1.75,-14.6,.75,1.6);g.fillRect(a+1,-14.6,.75,1.6);g.restore()},17);
  const j=new T.Group;j.add(rg(3.75,2.6,1,GLOSS));j.add(rg(2.7,1.75,.8,dk('#1d1e20',.35,.3)));put(j,cy(1.75,.1,HOLE),0,0,.2);put(f,j,X(110.85),15.05,0);k.part('phones',j);
  const n=new T.Group;n.add(cy(3.75,2.6,RUB,{top:3.4}));n.add(rg(4.05,3.75,.4,P.NI));put(n,flat(new T.PlaneGeometry(u(.5),u(2)),ink('#77797a')),0,2.1,2.63);put(f,n,X(92.85),15,0);k.part('phvol',n,{turn:1});put(f,P.cross(3),X(79.8),13,0);
  const w=new T.Group;w.add(rb(6.4,4.6,.12,.3,HOLE));const nb=new T.Group;nb.add(rb(2.5,3.7,1.7,.25,k.mat('#d3d5d5',{roughness:.45})));for(const x of [-.6,0,.6])put(nb,bx(.2,3.6,.15,HOLE),x,0,1.65);w.add(nb);put(f,w,X(64.8),13.5,0);k.part('power',w);on.push((L,S)=>nb.position.x=u(S.pw===0?1.5:-1.5))}
 late();P.backlight(root);P.finish(root);
}
