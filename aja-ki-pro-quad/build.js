// AJA Ki Pro Quad, 3D model. s = scene units per millimetre. Middle of the unit = 0,0,0; x to the right, y up, z to the operator.
// Sizes and positions are read from the dimension drawing in the manual (p. 84: 72.39 x 149.68 x 115.62 mm, holes 88.01 x 136.98 mm apart), print and colours from the photos on p. 12 and 16 and on AJA's product page.
const build=k=>{
 const s=.045,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,T=k.T,u=P.u,TX=(t,{h,...o})=>P.text(t,h,o),part=(id,g,q={})=>k.part(id,g,{zoom:4.6,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),paint=M('#1c1f22',.62,.25),rib=M('#2b2e31',.5,.35),pan=M('#1d2023',.8,.15),dark=P.paint('#15171a',.8),INK='#eef1f2',C=c=>new T.Color(c).convertSRGBToLinear();
 const root=k.group(null,0,0,0);root.add(k.put(new T.Group,new T.Group));
 // drawing pixels to millimetres: front and back view (6 x enlarged), top view (6 x), side view (4.35 x)
 const m1=.0857,fx=X=>(X-449)*m1,fy=Y=>(898.5-Y)*m1,rx=X=>(X-1346)*m1,tx=Y=>(Y-457)*.0854,tz=X=>50.35-(X-45)*.0854,sz=X=>(X-534.5)*.1179,sy=Y=>(837.5-Y)*.1179;
 // a profile in the z-y plane, drawn out over the width x0 to x1
 const prof=(pts,x0,x1,m,b=.15)=>{const g=pl(pts.map(([z,y])=>[-z,y]),x1-x0,m,b),q=new T.Group;q.add(g);q.rotation.y=Math.PI/2;q.position.x=u(x0);root.add(q);return q};
 const arc=(z,y,r,a0,a1,n=14)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [z+Math.cos(a)*r,y+Math.sin(a)*r]});
 const HZ=44,HY=68.49,R=6.35,ccw=l=>{let a=0;l.forEach((p,i)=>{const q=l[(i+1)%l.length];a+=(-p[0])*q[1]-(-q[0])*p[1]});return a<0?l.slice().reverse():l};
 // ---- ribbed aluminium body: the ribs run round the case, one every 2.4 mm
 {const top=74.7,bot=-68.4,h=top-bot,cy0=(top+bot)/2,z0=sz(240),z1=sz(838);put(root,rb(69.2,h-1.4,z1-z0,.8,dark),0,cy0,z0);
  // the lid with the two storage openings, and the bottom with its grille, are made of bars so that you can look in
  const geo=[];for(let z=z0;z<z1-1;z+=2.4)geo.push(z);
  for(const z of geo){for(const q of [-1,1])put(root,bx(1,h,1.45,rib),q*34.85,cy0,z+.75)}
  const slots=[14.9,26.7],inS=(x,z)=>slots.some(c=>Math.abs(x-c)<3.9)&&z>-29.2&&z<29;
  // top: ribs along x, cut by the slots
  for(const z of geo){const zc=z+.75,L=zc>-29.4&&zc<29.1?[[-35.3,10.8],[18.9,22.7],[30.7,35.3]]:[[-35.3,35.3]];for(const [a,b] of L)put(root,bx(b-a,.9,1.45,rib),(a+b)/2,top-.4,zc);put(root,bx(70.6,.9,1.45,rib),0,bot+.4,zc)}
  // grille openings with the fan behind them
  const G=k.group(root,0,u(top+.08),0);G.rotation.x=-Math.PI/2;const cols=Array.from({length:13},(_,i)=>tz(298+i*56));
  cols.forEach((z,i)=>[158,318,478].forEach((Y,j)=>{if((i==0&&j==0)||(i==12&&j==2))return;put(G,rb(j==1?10.6:10.8,1.9,.04,.3,HOLE),tx(Y),-z,0)}));
  const fan=new T.Group;for(let i=0;i<7;i++){const b=rb(12,3.4,.03,1.2,M('#33373b',.6));b.rotation.z=i/7*Math.PI*2;b.position.set(Math.cos(i/7*6.283)*u(8.5),Math.sin(i/7*6.283)*u(8.5),0);fan.add(b)}fan.add(cy(3.6,.03,M('#33373b',.6)));put(G,fan,tx(318),-tz(690),.05);
  cols.forEach((z,i)=>{if(i<12)put(G,bx(37.5,2.5,.1,rib),tx(318),-(z-2.39),.12)});for(const Y of [238,398])put(G,bx(1.9,66,.08,rib),tx(Y),-tz(634),.1);
  for(const [Y,X] of [[150,297],[470,970]])put(G,P.screw(2.8,.9),tx(Y),-tz(X),.1);for(const [Y,X] of [[217,178],[700,178]])put(G,P.screw(3,.9),tx(Y),-tz(X),.1);
  part('vents',k.group(G,0,0,0).add(rb(.1,.1,.01,.02,HOLE)),{zoom:9,at:[u(-12),u(4),0]});
  const g=k.face(root,'bottom',0,u(bot-.08),0),bxz=(Y)=>(1362-Y)*.0854,X0=-14.3,Z0=tz(790);const vg=new T.Group;
  for(let i=0;i<14;i++){const z=tz(298+i*56);for(const [a,b] of [[1035,1165],[1205,1345],[1385,1520],[1555,1700]]){let x0=bxz(b),x1=bxz(a);const dz=Math.abs(z-Z0),r=12.6;if(dz<r){const w=Math.sqrt(r*r-dz*dz);if(x0<X0+w&&x1>X0-w){if(x1<=X0+w&&x0>=X0-w)continue;if(x1>X0+w)x0=Math.max(x0,X0+w);else x1=Math.min(x1,X0-w)}}if(x1-x0<1.2)continue;put(vg,rb(x1-x0,1.9,.05,.3,HOLE),(x0+x1)/2,z,0)}}
  g.add(vg);part('vents',vg,{zoom:9,at:[u(6),0,0]});
  // 4-pin power connector: pins, key and screws as in the bottom view
  const v=(X,Y)=>[bxz(Y)-X0,tz(X)-Z0],e=P.xlrm([v(740,1530),v(766,1573),v(812,1563),v(838,1520)],v(862,1462),[v(675,1415),v(905,1645)]);put(g,e,X0,Z0,.1);part('dc',e,{zoom:4.4,at:[0,0,0]})}
 // ---- top and bottom bars with threaded ends
 {const front=ccw([[34,74.7],[40,74.8],...arc(HZ,HY,R,90,-62,22),[HZ+1.6,61.2],[HZ+1.4,59.6],[HZ+2,58.6],[HZ+3.3,58.2],[47.3,56.6],[50.95,-60],[50.6,-66.5],...arc(HZ,-HY,R,-6,-90,12),[40,-73.2],[36.5,-69.4],[34,-68.4]]);
  prof(front,-34.4,34.4,paint,.1);
  const back=ccw([[-34,74.7],[-40,74.8],...arc(-HZ,HY,R,90,250,22),[-HZ-.2,61],[-HZ-.4,59.6],[-HZ-.6,58.9],[-HZ-.6,-58.8],[-HZ-.8,-60.4],...arc(-HZ,-HY,R,115,270,20),[-40,-73.2],[-36.5,-69.4],[-34,-68.4]]);prof(back,-34.6,34.6,paint,.1);
  // side cheeks: the front ones stand out a little further than the panel
  const cf=ccw([[34,74.7],[40,74.84],...arc(HZ,HY,R,90,0,12),[50.5,40],[51.3,-30],[51.8,-60],...arc(HZ+.3,-HY,R+.3,14,-90,16),[40,-73.2],[36.5,-69.4],[34,-68.4]]),cb=ccw([[-34,74.7],[-40,74.84],...arc(-HZ,HY,R,90,180,12),[-HZ-R,64],[-HZ-.8,59],[-HZ-.8,-59],[-HZ-R,-64],...arc(-HZ,-HY,R,180,270,12),[-40,-73.2],[-36.5,-69.4],[-34,-68.4]]);
  for(const q of [-1,1]){prof(cf,q<0?-35.2:33.4,q<0?-33.4:35.2,paint,.3);prof(cb,q<0?-35.2:33.6,q<0?-33.6:35.2,paint,.3);
   for(const z of [-HZ,HZ])for(const y of [-HY,HY]){const g=k.group(root,u(q*35),u(y),u(z));g.rotation.y=q*Math.PI/2;g.add(cy(R,1.2,dark,{top:R-.3}));put(g,rg(4.3,2.7,.35,NI),0,0,1.05);put(g,cy(2.75,.1,HOLE),0,0,1.1);for(let i=0;i<3;i++)put(g,rg(3.2-i*.15,2.7,.12,NI2),0,0,1.12-i*.0);part('mount',g,{zoom:7,at:[0,0,0],n:[q,0,0]})}}}
 // ---- sides: screws, and the blank label on the left
 {const L=k.group(root,u(-35.55),0,0),Q=k.group(root,u(35.45),0,0);L.rotation.y=-Math.PI/2;Q.rotation.y=Math.PI/2;
  for(const [X,Y] of [[820,317],[768,338],[268,538],[318,785],[268,1255],[820,1255],[820,1190]])put(L,P.screw(2.7,.8),sz(X),sy(Y),0);
  for(const [X,Y] of [[1175,315],[1728,315],[1175,1255],[1728,1255],[1290,987],[1610,987],[1450,1062]])put(Q,P.screw(2.7,.8),(X-1463)*.1179,sy(Y),0);
  const lx=(sz(383)+sz(673))/2,lw=sz(673)-sz(383);put(L,rb(lw+1.2,sy(490)-sy(1133)+.6,.2,1.2,HOLE),lx,(sy(490)+sy(1133))/2,0);put(L,rb(lw,sy(493)-sy(984),.4,.8,M('#9aa0a6',.7)),lx,(sy(493)+sy(984))/2,0);put(L,rb(lw,sy(988)-sy(1130),.4,.8,M('#7f8489',.7)),lx,(sy(988)+sy(1130))/2,0)}
 // ---- storage modules
 [14.9,26.7].forEach((x,n)=>{const id='slot'+(n+1),zc=0,t=74.75,hole=k.group(root,0,u(t+.12),0);hole.rotation.x=-Math.PI/2;put(hole,rb(8.2,58.6,.05,1,HOLE),x,0,0);put(hole,P.outline(8.6,59,1.2,x,0,.35),0,0,.06).material.color.copy(C('#3a3e42'));part(id,hole,{zoom:6.4,at:[u(x),0,0],n:[0,.5,.86]});
  const g=new T.Group,md=M('#2f3235',.5,.35),w=7,o=[[-28.2,-30],[28.2,-30],[28.2,13.6],[27.3,16],[27.4,19],[28.6,21.2],[28.6,22.4],[-28.6,22.4],[-28.6,21.2],[-27.4,19],[-27.3,16],[-28.2,13.6]].map(([z,y])=>[z,y]);
  const b=pl(ccw(o).map(([z,y])=>[z,y]),w,md,.3);const q=new T.Group;q.add(b);q.rotation.y=Math.PI/2;q.position.x=u(-w/2);g.add(q);
  // right face: logo plate; left face: raised panel
  const rf=new T.Group;rf.rotation.y=Math.PI/2;rf.position.x=u(w/2+.02);for(let i=0;i<11;i++){if(i>1&&i<9)continue;put(rf,bx(.5,21.5,.12,HOLE),-26+i*5.2,11,.02)}put(rf,rb(34.4,22,.25,.3,M('#3b3f43',.5,.35)),0,11.2,0);for(let i=0;i<7;i++){const xx=-13.8+i*4.6;put(rf,rb(2.6,3.6,.05,1.2,dark),xx,2,.26);if(i>0&&i<6)put(rf,rb(2.6,4,.05,1.2,dark),xx,20.4,.26)}for(const a of [-14.2,14.2])put(rf,P.screw(1.9,.4),a,18.6,.25);
  const c=document.createElement('canvas');c.width=960;c.height=230;const h=c.getContext('2d');h.fillStyle='#4aa3ff';KQ_LOGO(h,480,101,950);const tx1=new T.CanvasTexture(c);tx1.encoding=T.sRGBEncoding;tx1.anisotropy=8;put(rf,new T.Mesh(new T.PlaneGeometry(u(32.5),u(32.5*230/960)),new T.MeshBasicMaterial({map:tx1,transparent:true,toneMapped:false})),0,10.6,.32);g.add(rf);
  const lf=new T.Group;lf.rotation.y=-Math.PI/2;lf.position.x=u(-w/2-.02);put(lf,rb(49,30,.3,4,M('#3b3f43',.5,.3)),0,1,0);for(let i=0;i<20;i++)put(lf,bx(.35,5.4,.1,HOLE),-24+i*2.5,19.6,.05);g.add(lf);
  const tp=new T.Group;tp.rotation.x=-Math.PI/2;tp.position.y=u(22.42);put(tp,bx(.2,56,.05,HOLE),0,0,.02);for(const z of [15.4,14.2,-24.4,-25.4])put(tp,bx(6.6,.25,.05,HOLE),0,-z,.02);put(tp,cy(2.5,.12,HOLE),0,-21.7,.02);const led=P.flat(cy(1.3,.35,P.ink('#1c5a33')));put(tp,led,0,-21.7,.05);g.add(tp);P.lit.push(L=>led.material.color.copy(C(L.slot?.[n]?'#2fe36a':'#1c5a33')));
  put(root,g,x,t,zc);part(id,g,{zoom:7.4,at:[0,u(8),0],az:n?.75:-.55,el:.5});P.lit.push(L=>{g.visible=!L.mod||!!L.mod[n]})});
 // ---- operator side: the panel leans back a little at the top
 const F=k.group(root,0,0,u(49.13));F.rotation.x=-Math.atan(3.65/116.6);const fp=(id,g,X,Y,z=.05,q)=>part(id,put(F,g,fx(X),fy(Y),z),q),lab=(t,x,y,h=1.9,q={})=>put(F,TX(t,{h,color:INK,w:500,...q}),x,y,.2);
 {put(F,rb(63.8,49.7,.45,.5,HOLE),0,fy(531),-.1);put(F,rb(63.3,49.2,1,.5,P.dk('#1d2226',.32),.2),0,fy(531),-.1);const S0=new QuadSim,lcd=k.screen(u(49.2),u(36.9),1280,(g,q,z,st)=>{Object.assign(S0,st);S0.draw(g);P.setLights(S0.lights())}),g=k.group(F,0,u(fy(529)),u(1));g.add(lcd);g.add(k.put(rb(50.2,38,.03,.2,HOLE),new T.Group));lcd.position.z=u(.08);part('lcd',g,{zoom:4.4});
  const c=document.createElement('canvas');c.width=960;c.height=230;const h=c.getContext('2d');h.fillStyle='#19b9e6';KQ_LOGO(h,480,101,950);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;put(F,new T.Mesh(new T.PlaneGeometry(u(17.6),u(17.6*230/960)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false})),fx(455),fy(790),1.05)}
 const key=(id,sim,X,Y,o={})=>{const w=8.9,h=7.1,g=new T.Group,red=id=='rec';g.add(rb(w+1.2,h+1.2,.2,1.8,HOLE));const cap=rb(w,h,1.7,1.3,k.mat(red?'#d01c18':'#eef0f1',{roughness:.42,metalness:0}).clone(),.45);g.add(cap);const f=P.flat(rb(w-1,h-1,1.74,1,P.ink('#e4e5e7')));g.add(f);const gl=P.flat(rb(w+3,h+3,.1,2.6,P.ink(red?'#ff5548':'#dbeaf5')));gl.material.transparent=true;gl.material.opacity=.6;g.add(gl);const ik='#17191b';
  if(o.sym)put(g,P.sym(o.sym,red?'#dfe6ee':ik,o.f||.8),0,0,1.82);else if(o.tri){const d=o.tri,m=k.mesh(new T.ShapeGeometry(k.shape([[-1.95,-1.25*d],[1.95,-1.25*d],[0,1.4*d]].map(p=>p.map(u)))),P.ink(ik));P.flat(m);m.material.side=T.DoubleSide;put(g,m,0,0,1.82)}else o.t.split('\n').forEach((q,i,z)=>put(g,TX(q,{h:o.h||1.75,color:ik,w:500}),0,z[1]?(i?-1.15:1.15):0,1.82));
  P.lit.push(L=>{const on=L.on&&(L.btn?.[sim]||L.all),d=L.on?(L.dim??1):0;f.material.color.copy(C(on?(red?'#ff2b1f':'#ffffff'):red?'#c81d12':'#e4e5e7')).multiplyScalar(on?1:.72+.28*d);gl.visible=!!on});fp(id,g,X,Y,.05,{press:1,zoom:3.6})};
 [['rev','rev',172],['play','play',310],['ff','ffwd',450],['stop','stop',588],['rec','rec',726]].forEach(([id,sym,X])=>key(id,id,X,943,{sym,f:id=='rec'?.95:id=='stop'?1:.85}));
 key('status','status',450,1062,{t:'STATUS'});key('config','config',450,1177,{t:'CONFIG'});key('media','media',450,1296,{t:'MEDIA'});key('selup','sel+',588,1062,{tri:1});key('seldn','sel-',588,1177,{tri:-1});key('adjup','adj+',726,1062,{tri:1});key('adjdn','adj-',726,1177,{tri:-1});key('del','del',588,1296,{t:'DELETE\nCLIP',h:1.7});key('slotb','slot',726,1296,{t:'SLOT'});
 lab('SELECT',fx(588),fy(1118.5),1.15);lab('ADJUST',fx(726),fy(1118.5),1.15);
 // meters: two rows of 7 lights
 {const g=new T.Group,on=['#ff3a20','#ff8c1a','#ff8c1a','#2ee83e','#2ee83e','#2ee83e','#2ee83e'],of=['#5a140b','#5a3410','#5a3410','#14451c','#14451c','#14451c','#14451c'];[1103,1147,1192,1237,1281,1326,1370].forEach((Y,i)=>[165,306].forEach((X,c)=>{put(g,rb(6,2.9,.2,.2,HOLE),fx(X),fy(Y));const m=P.flat(rb(5.3,2.2,.45,.15,P.ink(of[i])));put(g,m,fx(X),fy(Y));P.lit.push(L=>m.material.color.copy(C(7-i<=(L.vus?.[c]||0)?on[i]:of[i])))}));F.add(g);part('vu',g,{zoom:4.2,at:[u(fx(235)),u(fy(1240)),0]});lab('L',fx(165),fy(1430),1.9);lab('R',fx(306),fy(1430),1.9)}
 // knobs: they pop out when you push them
 [['knobl',165],['knobr',306],['vol',445]].forEach(([id,X],i)=>{const g=new T.Group;g.add(rg(5.9,5.1,.35,HOLE));put(g,cy(5.2,.1,HOLE),0,0,.02);const q=new T.Group;q.add(cy(4.95,9,P.dk('#24282b',.5),{top:4.8}));put(q,P.flat(cy(.85,.08,P.ink(INK))),0,3.2,9);g.add(q);P.lit.push(L=>{q.position.z=u(L.pop?.[i]?-1:-7.4);q.rotation.z=-((L.kn?.[i]??5)-5)*27*Math.PI/180});fp(id,g,X,1517,.02,{zoom:3.6});for(const a of [-4,4])put(F,P.flat(cy(.72,.06,P.ink(INK))),fx(X)+a,fy(1517)-6.1,.08)});
 lab('Mic/Line',fx(235),fy(1517)-9.3,2);lab('Phones',fx(445),fy(1517)-9.3,2);
 {const j=new T.Group;j.add(rg(3.6,1.95,.8,P.dk('#0f1113',.45)));put(j,rg(2.2,1.75,.5,NI2),0,0,.2);put(j,cy(1.8,.1,HOLE),0,0,.12);fp('phones',j,583,1558,.02,{zoom:3.6});put(F,P.sym('phones',INK,1.35),fx(583),fy(1558)+7,.1)}
 [[681,-1],[770,1.6]].forEach(([X,d],n)=>{const q=new T.Group;q.add(rg(2.1,1.6,.4,P.dk('#111315',.5)));const m=k.mat('#1f6a45',{roughness:.15,metalness:0}).clone(),e=k.mesh(new T.SphereGeometry(u(1.65),20,10,0,Math.PI*2,0,Math.PI/2),m);e.rotation.x=Math.PI/2;e.scale.y=.6;put(q,e,0,0,.2);const f=P.flat(cy(1.3,.1,P.ink('#4dff8a')));f.material.transparent=true;f.material.opacity=.85;put(q,f,0,0,1.15);P.lit.push(L=>{const v=!!L.slot?.[n];f.visible=v;e.material.color.copy(C(v?'#38e07d':'#1f6a45'))});fp('sled'+(n+1),q,X,1400,.05,{zoom:3.4});lab(''+(n+1),fx(X)+d,fy(1400)-3.9,1.8)});
 {const g=new T.Group;g.add(cy(4.95,.3,HOLE));put(g,cy(4.45,2.6,k.mat('#e9e8c8',{roughness:.4,metalness:0}),{top:4.2}));const f=P.flat(cy(3.9,.06,P.ink('#fff')));put(g,f,0,0,2.6);put(g,P.sym('power','#3b3d2c',.85),0,0,2.72);P.lit.push(L=>f.material.color.copy(C(L.on?'#f4f08f':'#a4a397')));fp('power',g,726,1510,.05,{press:1,zoom:3.6})}
 // ---- connector side
 const B=k.face(root,'right',0,0,u(-HZ-.62)),con=(id,g,X,Y,q)=>part(id,put(B,g,rx(X),fy(Y),0),q),tag=(t,x,y,h=2)=>put(B,TX(t,{h,color:INK,w:500,align:'left'}),x,y-(String(t).split('\n').length-1)*h*.7,.1);
 const c1=1213,c2=1397,c3=1583,row=[262,487,711,937],io=(id,X,Y,t,q)=>{con(id,P.bnc(16.7),X,Y,q);tag(t,rx(X)-9.2,fy(Y)-7.9)};
 row.forEach((Y,i)=>{io('sdiin'+(i+1),c1,Y,`SDI\n${i+1} In`);io('sdiout'+(i+1),c2,Y,`SDI\n${i+1} Out`)});io('sdimon',c3,row[0],'SDI\nMonitor');io('ltcin',c3,row[2],'LTC\nIn');io('ref',c1,1191,'Ref\nIn');
 {const h=P.hdmi();h.rotation.z=Math.PI/2;const g=new T.Group;g.add(h);con('hdmi',g,1614,485);tag('HDMI\nMonitor',rx(c3)-9.2,fy(row[1])-7.9)}
 {const o=(w,h,c)=>[[-w/2,h/2],[-w/2,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2]],g=new T.Group;g.add(P.holed(o(6.2,8.6,1.4),[o(4.9,7.3,1.1)],1.2,NI,.12));g.add(pl(o(5,7.4,1.1),.1,HOLE));put(g,rb(1.3,5,1,.2,M('#d6d8d6',.5)),-.1,0,.1);for(let i=0;i<8;i++)put(g,bx(.12,.28,1,P.GOLD),.62,-2+i*.57,.55);con('tb',g,1585,925);
  const z=pl([[1.3,3.3],[-1.7,-.6],[.2,-.2],[-.9,-2.4],[-1.7,-1.8],[-1.5,-3.6],[.1,-2.9],[-.5,-2.6],[1.4,.7],[-.4,.3]].reverse(),.05,P.ink(INK));P.flat(z);z.traverse(m=>{if(m.isMesh){m.material.side=T.DoubleSide;m.userData.ink=1}});put(B,z,28.8,fy(935),.05)}
 {const j=P.rj45(18,14.6,'#a8acaf','#a8acaf');j.rotation.z=Math.PI/2;const g=new T.Group;g.add(j);con('lan',g,1205,1465);tag('LAN',rx(1205)-17.4,fy(1465),2)}
 [1191,1469].forEach((Y,i)=>{const x=P.xlrf([[9.9,-9.9],[-9.9,9.9]]);x.rotation.z=Math.PI/2;const w=rb(8.6,5.4,1.5,1.2,k.mat('#e9ebeb',{roughness:.5,metalness:0}),.4);put(x,w,0,14.1,.9);put(x,TX('PUSH',{h:1.9,color:'#b9bdbf',w:700}),0,14.1,2.46);const g=new T.Group;g.add(x);con('xlr'+(i+1),g,1510,Y,{zoom:5});
  const q=new T.Group,yy=[1277,1560][i];q.add(rb(3.2,7.7,.1,1.6,HOLE));const o=P.holed(P.rr(4.2,8.7,2.1),[P.rr(3,7.5,1.5)],.25,dark);q.add(o);const l=rb(2.2,2.3,1.9,.6,P.dk('#2c3034',.5),.25);q.add(l);P.lit.push(L=>{l.position.y=u([2.3,0,-2.3][L.sw?.[i]??2])});con('sw'+(i+1),q,1681,yy,{zoom:3.4});['+48V','Mic','Line'].forEach((t,n)=>put(B,TX(t,{h:1.9,color:INK,w:500}),rx(1681)+.2,fy(yy)+10.6-n*2.05,.1))});
 ['Analog','Audio','In'].forEach((t,n)=>put(B,TX(t,{h:1.95,color:INK,w:500}),(480-507.5)*.0871,fy(1191)-9.2-n*2.1,.1));
 P.backlight(root)};
function KQ_LOGO(q,x,y,w){const h=w*.205,z=pts=>{q.beginPath();pts.forEach(p=>q.lineTo(x-w/2+p[0]*w,y-h/2+p[1]*h));q.closePath();q.fill()};z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])}
