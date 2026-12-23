// AJA Ki Pro Mini, 3D model. s = scene units per millimetre. Middle of the unit = 0,0,0; x to the right, y up, z to the operator.
// Sizes and positions are read from the dimension drawing in the manual (p. 91: 46.2 x 149.98 x 110.6 mm, holes 87.99 x 136.98 mm apart), print and colours from the photos on p. 6, 17 and 20 to 22 and on AJA's product page.
const build=k=>{
 const s=.045,P=AJAParts(k,s),{put,rb,cy,bx,rg,pl,HOLE,NI,NI2}=P,T=k.T,u=P.u,TX=(t,{h,...o})=>P.text(t,h,o),part=(id,g,q={})=>k.part(id,g,{zoom:4.6,...q});
 const M=(c,r,m=.1)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:.5}),paint=M('#1c1f22',.62,.25),rib=M('#2b2e31',.5,.35),pan=M('#1d2023',.8,.15),dark=P.paint('#15171a',.8),INK='#eef1f2',C=c=>new T.Color(c).convertSRGBToLinear();
 const root=k.group(null,0,0,0);root.add(k.put(new T.Group,new T.Group));
 // drawing pixels to millimetres: front, back and side views (6 x enlarged), top and bottom view (7 x)
 const m1=.1101,m2=.0944,fx=X=>(X-301)*m1,fy=Y=>(663-Y)*m1,rx=X=>(X-729)*m1,tx=Y=>(Y-271)*m2,tz=X=>44-(X-129)*m2,sz=X=>(X*1.08-618)*.1105,sy=Y=>(663-Y*1.08)*m1;
 // a profile in the z-y plane, drawn out over the width x0 to x1
 const prof=(pts,x0,x1,m,b=.15)=>{const g=pl(pts.map(([z,y])=>[-z,y]),x1-x0,m,b),q=new T.Group;q.add(g);q.rotation.y=Math.PI/2;q.position.x=u(x0);root.add(q);return q};
 const arc=(z,y,r,a0,a1,n=14)=>Array.from({length:n+1},(_,i)=>{const a=(a0+(a1-a0)*i/n)*Math.PI/180;return [z+Math.cos(a)*r,y+Math.sin(a)*r]});
 const HZ=44,HY=68.49,R=6.35,ccw=l=>{let a=0;l.forEach((p,i)=>{const q=l[(i+1)%l.length];a+=(-p[0])*q[1]-(-q[0])*p[1]});return a<0?l.slice().reverse():l};
 // ---- ribbed aluminium body: the ribs run round the case, one every 2.4 mm
 const W=22.4,top=66.2,bot=-68.5;
 {const h=top-bot,cy0=(top+bot)/2,z0=-32.4,z1=34.6;put(root,rb(2*W-1.4,h-1.4,z1-z0,.8,dark),0,cy0,z0);
  const cols=Array.from({length:12},(_,i)=>26.4-i*4.83),geo=[];for(let z=26.4+1.21+2.415*2;z>z0+.5;z-=2.415)geo.push(z);
  const slots=[-11,9.7],F=2.9;for(const z of geo){for(const q of [-1,1])put(root,bx(1,h,1.4,rib),q*W,cy0,z);
   const L=Math.abs(z)<22.6?[[-W-.4,-11-F],[-11+F,9.7-F],[9.7+F,W+.4]]:[[-W-.4,W+.4]];for(const [a,b] of L)put(root,bx(b-a,.9,1.4,rib),(a+b)/2,top-.4,z);put(root,bx(2*W+.8,.9,1.4,rib),0,bot+.4,z)}
  // openings in the top and the underside
  const G=k.group(root,0,u(top+.08),0);G.rotation.x=-Math.PI/2;const V=new T.Group;for(const z of cols)for(const [a,b] of [[-20.9,-19.4],[-18.2,-16.1],[-6,3.9],[13.4,15.6],[16.7,18.8],[19.7,21.3]]){if(Math.abs(z)>22.8&&(a==13.4))continue;put(V,rb(b-a,1.9,.04,.2,HOLE),(a+b)/2,-z,0)}
  for(const z of cols)for(const x of [-5,2.6])put(V,bx(1.1,2.4,.1,rib),x,-z,.03);G.add(V);part('vents',V,{zoom:7,at:[u(-1),0,0]});
  const g=k.face(root,'bottom',0,u(bot-.08),0),X0=-2.5,Z0=tz(712),vg=new T.Group;
  for(const z of cols)for(const x of [-17.5,-10.5,-3.5,3.5,10.5,17.5]){let a=x-1.55,b=x+1.55;const dz=Math.abs(z-Z0),r=11.6;if(dz<r){const w=Math.sqrt(r*r-dz*dz);if(b>X0-w&&a<X0+w){if(a>=X0-w&&b<=X0+w)continue;if(b>X0+w)a=Math.max(a,X0+w);else b=Math.min(b,X0-w)}}if(b-a>.6)put(vg,rb(b-a,2,.05,.15,HOLE),(a+b)/2,z,0)}
  g.add(vg);part('vents',vg,{zoom:7,at:[0,u(20),0]});
  const v=(X,Y)=>[-(Y-808)*m2,(712-X)*m2],e=P.xlrm([v(753,790),v(736,831),v(693,848),v(668,808)],v(777,749),[v(607,700),v(818,913)]);put(g,e,X0,Z0,.1);part('dc',e,{zoom:4.4,at:[0,0,0]})}
 // ---- top and bottom bars with threaded ends
 {const front=ccw([[34,66.2],[36.5,67.2],[39,70.4],...arc(HZ,HY,R,160,-62,22),[HZ+1.6,61.2],[HZ+1.4,59.6],[HZ+2,58.6],[HZ+3.3,58.2],[47.3,56.6],[50.95,-60],[50.6,-66.5],...arc(HZ,-HY,R,-6,-90,12),[40,-73.2],[36.5,-69.4],[34,-68.4]]);
  prof(front,-21.6,21.6,paint,.1);
  const pb=ccw([[-34,66.2],[-36.5,67.2],[-39,70.4],...arc(-HZ,HY,R,20,250,22),[-HZ-.2,61],[-HZ-.4,59.6],[-HZ-.6,58.9],[-HZ-.6,-58.8],[-34,-58.8]]);prof(pb,-21.6,21.6,paint,.1);
  // the bottom bar at the back is cut away round the lower sound connector and its screw
  const bar=yc=>ccw([[-34,-58.7],[-HZ-.6,-58.7],...(yc<-62.7?[[-HZ-.6,yc],...arc(-HZ,-HY,R,180-Math.asin(Math.max(-1,(yc+HY)/R))*180/Math.PI,270,16)]:[[-HZ-.8,-60.4],...arc(-HZ,-HY,R,115,270,20)]),[-40,-73.2],[-36.5,-69.4],[-34,-68.4]]),cut=x=>{const c=(px,py,r)=>Math.abs(x+px)<r?py-Math.sqrt(r*r-(x+px)**2):0;return Math.min(c(rx(750),fy(1148),11.9),c(rx(658),fy(1240),3.6))};
  {let x0=-21.6,on=0;for(let x=-21.6;x<21.6;x+=.5){const y=cut(x+.25),c=y<-62.7;if(c){if(!on){prof(bar(0),x0,x,paint,0);on=1}prof(bar(y),x,x+.5,paint,0);x0=x+.5}else on=0}prof(bar(0),x0,21.6,paint,0)}
  // side cheeks: the front ones stand out a little further than the panel
  const cf=ccw([[34,66.2],[36.5,67.2],[39,70.4],...arc(HZ,HY,R,160,0,12),[50.5,40],[51.3,-30],[51.8,-60],...arc(HZ+.3,-HY,R+.3,14,-90,16),[40,-73.2],[36.5,-69.4],[34,-68.4]]),cb=ccw([[-34,66.2],[-36.5,67.2],[-39,70.4],...arc(-HZ,HY,R,20,180,12),[-HZ-R,64],[-HZ-.8,59],[-HZ-.8,-59],[-HZ-R,-64],...arc(-HZ,-HY,R,180,270,12),[-40,-73.2],[-36.5,-69.4],[-34,-68.4]]);
  for(const q of [-1,1]){prof(cf,q<0?-23.1:21.3,q<0?-21.3:23.1,paint,.3);prof(cb,q<0?-23.1:21.5,q<0?-21.5:23.1,paint,.3);
   for(const z of [-HZ,HZ])for(const y of [-HY,HY]){const g=k.group(root,u(q*22.9),u(y),u(z));g.rotation.y=q*Math.PI/2;g.add(cy(R,1.2,dark,{top:R-.3}));put(g,rg(4.3,2.7,.35,NI),0,0,1.05);put(g,cy(2.75,.1,HOLE),0,0,1.1);for(let i=0;i<3;i++)put(g,rg(3.2-i*.15,2.7,.12,NI2),0,0,1.12-i*.0);part('mount',g,{zoom:7,at:[0,0,0],n:[q,0,0]})}}}
 // ---- sides: screws, and the blank label on the left
 {const L=k.group(root,u(-W-.55),0,0),Q=k.group(root,u(W+.55),0,0);L.rotation.y=-Math.PI/2;Q.rotation.y=Math.PI/2;
  for(const [X,Y] of [[338,110],[832,181],[828,295],[338,940],[830,940],[338,1131],[828,1131]])put(L,P.screw(2.9,.8),sz(X),sy(Y),0);
  for(const [X,Y] of [[1228,110],[1716,110],[1228,1131],[1716,1131]])put(Q,P.screw(2.9,.8),(X-1482)*.1193,sy(Y),0);
  const lx=(sz(436)+sz(731))/2,lw=sz(731)-sz(436),ly=(sy(304)+sy(940))/2,lh=sy(304)-sy(940);put(L,rb(lw+.6,lh+.6,.2,1.2,HOLE),lx,ly,0);put(L,rb(lw,lh,.4,1,M('#6b7075',.75)),lx,ly,0)}
 // ---- card slots with eject buttons and lights
 [-11,9.7].forEach((x,n)=>{const N=n+1,t=top,S=k.group(root,0,u(t),0);S.rotation.x=-Math.PI/2;const fr=new T.Group,bl=P.paint('#15171a',.55);put(fr,rb(5.6,44.8,.1,.4,HOLE),0,0,.05);
  for(const q of [-1,1]){put(fr,rb(.8,44.8,3.3,.2,bl),q*2.4,0,0);put(fr,rb(5.6,1.2,3.3,.2,bl),0,q*21.8,0)}put(fr,rb(1.3,34,1,.2,M('#2c5a44',.6)),1.1,0,.1);for(let i=0;i<25;i++)put(fr,bx(.5,.55,1,P.GOLD),.2,-15.3+i*1.27,.7);
  put(S,fr,x,0,0);part('slot'+N,fr,{zoom:4.6,at:[0,0,u(3)],n:[0,-.55,.83]});
  // Compact Flash card: 42.8 x 36.4 x 3.3 mm
  const cd=new T.Group;put(cd,rb(3.3,42.8,36.4,.3,P.dk('#1b1d20',.5)),0,0,0);for(const q of [-1,1]){const l=rb(38,24,.12,1,M('#8b9095',.7));l.rotation.y=q*Math.PI/2;put(cd,l,q*1.66,0,15)}put(cd,rb(1.2,30,.1,.3,HOLE),0,0,36.4);put(S,cd,x-.5,0,-32);part('slot'+N,cd,{zoom:4.6,at:[0,0,u(36)],n:[0,-.55,.83]});P.lit.push(L=>{cd.visible=!L.mod||!!L.mod[n]});
  const ej=new T.Group;ej.add(rb(5.2,5.4,.15,.4,HOLE));const ec=rb(4.2,4.4,7.4,.35,P.dk('#24272a',.55),.2);ej.add(ec);put(S,ej,x+.4,27.2,0);part('ej'+N,ej,{press:1,zoom:3.6,at:[0,0,u(6)],n:[0,-.55,.83]});P.lit.push(L=>{ec.position.z=u(!L.mod||L.mod[n]?0:-3.2)});
  const lg=new T.Group;lg.add(rg(2.2,1.9,.3,HOLE));const lm=k.mat('#1f6a45',{roughness:.15,metalness:0}).clone(),lc=cy(1.85,1,lm);lg.add(lc);const e=k.mesh(new T.SphereGeometry(u(1.85),20,10,0,Math.PI*2,0,Math.PI/2),lm);e.rotation.x=Math.PI/2;put(lg,e,0,0,1);put(S,lg,x-.4,-29,0);part('tled'+N,lg,{zoom:3.6,at:[0,0,u(1)],n:[0,-.55,.83]});P.lit.push(L=>{lm.color.copy(C(L.slot?.[n]?'#5cffa0':'#1f6a45'));lm.emissive&&lm.emissive.copy(C(L.slot?.[n]?'#18b060':'#000'))})});
 // ---- operator side: the panel leans back a little at the top
 const F=k.group(root,0,0,u(49.13));F.rotation.x=-Math.atan(3.65/116.6);const fp=(id,g,X,Y,z=.05,q)=>part(id,put(F,g,fx(X),fy(Y),z),q),lab=(t,x,y,h=1.9,q={})=>put(F,TX(t,{h,color:INK,w:500,...q}),x,y,.2);
 {const lx=fx(300),ly=fy(205);put(F,rb(28.4,16.4,.3,2.4,HOLE),lx,ly,-.05);const S0=new MiniSim,lcd=k.screen(u(25.8),u(13.3),1280,(g,q,z,st)=>{Object.assign(S0,st);S0.draw(g);P.setLights(S0.lights())}),g=k.group(F,u(lx),u(ly),u(.3)),bz=P.holed(P.rr(28.2,16.2,2.3),[P.rr(25.9,13.4,.8)],.7,P.dk('#0c0d0f',.35),.15);g.add(lcd);g.add(bz);bz.position.z=u(-.2);lcd.position.z=u(.02);part('lcd',g,{zoom:3.4,at:[0,0,0]});
  const c=document.createElement('canvas');c.width=960;c.height=230;const h=c.getContext('2d');h.fillStyle='#19b9e6';KQ_LOGO(h,480,101,950);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;put(F,new T.Mesh(new T.PlaneGeometry(u(20.6),u(20.6*230/960)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false})),fx(300),fy(316),.15)}
 const key=(id,sim,X,Y,o={})=>{const w=8.9,h=7.1,g=new T.Group,red=id=='rec';g.add(rb(w+1.2,h+1.2,.2,1.8,HOLE));const cap=rb(w,h,1.7,1.3,k.mat(red?'#d01c18':'#eef0f1',{roughness:.42,metalness:0}).clone(),.45);g.add(cap);const f=P.flat(rb(w-1,h-1,1.74,1,P.ink('#e4e5e7')));g.add(f);const gl=P.flat(rb(w+3,h+3,.1,2.6,P.ink(red?'#ff5548':'#dbeaf5')));gl.material.transparent=true;gl.material.opacity=.6;g.add(gl);const ik='#17191b';
  if(o.sym)put(g,P.sym(o.sym,red?'#dfe6ee':ik,o.f||.8),0,0,1.82);else if(o.tri){const d=o.tri,m=k.mesh(new T.ShapeGeometry(k.shape([[-1.95,-1.25*d],[1.95,-1.25*d],[0,1.4*d]].map(p=>p.map(u)))),P.ink(ik));P.flat(m);m.material.side=T.DoubleSide;put(g,m,0,0,1.82)}else o.t.split('\n').forEach((q,i,z)=>put(g,TX(q,{h:o.h||1.75,color:ik,w:500}),0,z[1]?(i?-1.15:1.15):0,1.82));
  P.lit.push(L=>{const on=L.on&&(L.btn?.[sim]||L.all),d=L.on?(L.dim??1):0;f.material.color.copy(C(on?(red?'#ff2b1f':'#ffffff'):red?'#c81d12':'#e4e5e7')).multiplyScalar(on?1:.72+.28*d);gl.visible=!!on});fp(id,g,X,Y,.05,{press:1,zoom:3.6})};
 [['play','play',190,391],['stop','stop',300,391],['rec','rec',408,391],['rev','rev',245,482],['ff','ffwd',354,482]].forEach(([id,sym,X,Y])=>key(id,id,X,Y,{sym,f:id=='rec'?.95:id=='stop'?1:.85}));
 key('status','status',190,572,{t:'STATUS'});key('config','config',190,661,{t:'CONFIG'});key('media','media',190,752,{t:'MEDIA'});key('selup','sel+',300,572,{tri:1});key('seldn','sel-',300,661,{tri:-1});key('adjup','adj+',408,572,{tri:1});key('adjdn','adj-',408,661,{tri:-1});key('del','del',300,752,{t:'DELETE\nCLIP',h:1.7});key('slotb','slot',408,752,{t:'SLOT'});
 lab('SELECT',fx(300),fy(616.5),1.15);lab('ADJUST',fx(408),fy(616.5),1.15);
 // meters: two rows of 7 lights
 {const g=new T.Group,on=['#ff3a20','#ff8c1a','#ff8c1a','#2ee83e','#2ee83e','#2ee83e','#2ee83e'],of=['#5a140b','#5a3410','#5a3410','#14451c','#14451c','#14451c','#14451c'];[841,876,911,946,981,1016,1050].forEach((Y,i)=>[201,288].forEach((X,c)=>{put(g,rb(6,2.9,.2,.2,HOLE),fx(X),fy(Y));const m=P.flat(rb(5.3,2.2,.45,.15,P.ink(of[i])));put(g,m,fx(X),fy(Y));P.lit.push(L=>m.material.color.copy(C(7-i<=(L.vus?.[c]||0)?on[i]:of[i])))}));F.add(g);part('vu',g,{zoom:4.2,at:[u(fx(244)),u(fy(946)),0]});lab('L',fx(192),fy(1050)-3.6,1.9);lab('R',fx(300),fy(1050)-3.6,1.9)}
 // knobs: they pop out when you push them
 [['knobl',190],['knobr',300],['vol',411]].forEach(([id,X],i)=>{const g=new T.Group;g.add(rg(5.9,5.1,.35,HOLE));put(g,cy(5.2,.1,HOLE),0,0,.02);const q=new T.Group;q.add(cy(4.95,9,P.dk('#24282b',.5),{top:4.8}));put(q,P.flat(cy(.85,.08,P.ink(INK))),0,3.2,9);g.add(q);P.lit.push(L=>{q.position.z=u(L.pop?.[i]?-1:-7.4);q.rotation.z=-((L.kn?.[i]??5)-5)*27*Math.PI/180});fp(id,g,X,1150,.02,{zoom:3.6});for(const a of [-4,4])put(F,P.flat(cy(.72,.06,P.ink(INK))),fx(X)+a,fy(1150)-6.1,.08)});
 lab('Mic/Line',fx(245),fy(1150)-9.3,2);lab('Phones',fx(411),fy(1150)-9.3,2);
 {const j=new T.Group;j.add(rg(3.6,1.95,.8,P.dk('#0f1113',.45)));put(j,rg(2.2,1.75,.5,NI2),0,0,.2);put(j,cy(1.8,.1,HOLE),0,0,.12);fp('phones',j,412,1040,.02,{zoom:3.6});put(F,P.sym('phones',INK,1.35),fx(412),fy(1040)+6.4,.1)}
 [[378,-1.6],[436,2]].forEach(([X,d],n)=>{const q=new T.Group;q.add(rg(2.1,1.6,.4,P.dk('#111315',.5)));const m=k.mat('#1f6a45',{roughness:.15,metalness:0}).clone(),e=k.mesh(new T.SphereGeometry(u(1.65),20,10,0,Math.PI*2,0,Math.PI/2),m);e.rotation.x=Math.PI/2;e.scale.y=.6;put(q,e,0,0,.2);const f=P.flat(cy(1.3,.1,P.ink('#4dff8a')));f.material.transparent=true;f.material.opacity=.85;put(q,f,0,0,1.15);P.lit.push(L=>{const v=!!L.slot?.[n];f.visible=v;e.material.color.copy(C(v?'#38e07d':'#1f6a45'))});fp('sled'+(n+1),q,X,822,.05,{zoom:3.4});lab(''+(n+1),fx(X)+d,fy(822)-2.6,1.8)});
 {const g=new T.Group;g.add(cy(4.95,.3,HOLE));put(g,cy(4.45,2.6,k.mat('#e9e8c8',{roughness:.4,metalness:0}),{top:4.2}));const f=P.flat(cy(3.9,.06,P.ink('#fff')));put(g,f,0,0,2.6);put(g,P.sym('power','#3b3d2c',.85),0,0,2.72);P.lit.push(L=>f.material.color.copy(C(L.on?'#f4f08f':'#a4a397')));fp('power',g,408,891,.05,{press:1,zoom:3.6})}
 // ---- connector side
 const B=k.face(root,'right',0,0,u(-HZ-.62)),con=(id,g,X,Y,q)=>part(id,put(B,g,rx(X),fy(Y),0),q),px=X=>(X-748)*.1106,py=Y=>51.2-(Y-405)*.1076,tag=(t,X,Y,h=1.95)=>t.split('\n').forEach((w,i,a)=>put(B,TX(w,{h,color:INK,w:500}),px(X),py(Y)+(a.length/2-.5-i)*2.6,.1));
 con('sdiin',P.bnc(16.7),620,198);con('sdiout',P.bnc(16.7),808,198);con('ltcin',P.bnc(16.7),620,545);tag('SDI\nIn',731,403);tag('SDI\nOut',928,403);tag('LTC\nIn',735,756);
 [['hdmiin',645],['hdmiout',835]].forEach(([id,X])=>{const h=P.hdmi();h.rotation.z=Math.PI/2;const g=new T.Group;g.add(h);con(id,g,X,375)});tag('HDMI\nIn',578,585);tag('HDMI\nOut',773,585);
 [507,602].forEach((Y,i)=>{const j=new T.Group;j.add(rg(2.5,1.35,.9,P.dk('#0f1113',.45)));put(j,rg(1.55,1.25,.3,NI2),0,0,.65);put(j,cy(1.3,.1,HOLE),0,0,.1);con('lanc'+(i+1),j,845,Y,{zoom:3.4})});
 tag('LANC\nloop',917,767);const ink=P.ink(INK),ln=(X0,Y0,X1,Y1)=>put(B,P.flat(bx(Math.max(.3,Math.abs(px(X1)-px(X0))),Math.max(.3,Math.abs(py(Y1)-py(Y0))),.05,ink)),(px(X0)+px(X1))/2,(py(Y0)+py(Y1))/2,.05);
 {const y1=720,y2=808.6;ln(889,y1,918,y1);ln(918,y1,918,736);ln(889,y2,918,y2);ln(918,y2,918,795)}
 {const j=P.rj45(17,14.9,'#2f8f5c','#2f8f5c');j.rotation.z=-Math.PI/2;const g=new T.Group;g.add(j);con('lan',g,612,720);tag('LAN',737,929)}
 {const q=new T.Group;q.add(rb(4.4,11.9,.1,2.2,HOLE));q.add(P.holed(P.rr(4.8,12.3,2.4),[P.rr(3.9,11.4,1.95)],.25,dark));const l=new T.Group;l.add(rb(3.2,4.4,1.7,.5,P.dk('#2c3034',.5),.2));for(let i=0;i<4;i++)put(l,bx(3,.45,.5,P.dk('#3b4045',.5)),0,-1.5+i,1.8);q.add(l);P.lit.push(L=>{l.position.y=u([3.6,0,-3.6][L.sw?.[0]??2])});con('sw',q,818,720,{press:0,zoom:3.6})}
 [['+48V',902,881],['Mic',899,929],['Line',900,976]].forEach(a=>tag(...a));
 [930,1148].forEach((Y,i)=>{const x=P.xlrf([[9.9,-9.9],[-9.9,9.9]]);x.rotation.z=Math.PI/2;const w=rb(8.6,4.6,1.5,1.4,k.mat('#e9ebeb',{roughness:.5,metalness:0}),.4);put(x,w,0,13.6,.9);put(x,TX('PUSH',{h:1.8,color:'#b9bdbf',w:700}),0,13.6,2.46);const g=new T.Group;g.add(x);con(i?'xlrl':'xlrr',g,750,Y,{zoom:4.6})});
 tag('R',575,1133);tag('L',575,1342);tag('Analog\nAudio In',597,1236);
 P.backlight(root)};
function KQ_LOGO(q,x,y,w){const h=w*.205,z=pts=>{q.beginPath();pts.forEach(p=>q.lineTo(x-w/2+p[0]*w,y-h/2+p[1]*h));q.closePath();q.fill()};z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])}
