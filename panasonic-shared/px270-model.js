/* Panasonic AJ-PX270 and AJ-PX230, one 3D model for both.
   Built in millimetres inside one group that is scaled by 1/30. Measured on the drawing with dimensions in the AJ-PX270 operating instructions
   (page 212) and on the figures on pages 19 to 25; print, colours and materials from the photos in the maker's two brochures.
   x = distance from the front of the lens hood towards the rear, y up from the underside, z from the lens axis: + is the control side, - the grip side. */
window.PX270_BUILD=(k,opt={})=>{const P23=!!opt.p23;
 const t=PAN_TOOLS(k,false),{T,mt,rough,BODY,BLK,GLOSS,DEEP,SIL,NI,STEEL,GOLD,WH,RUB,solid,skin,rc,rb,rect,holed,tube,G,tx,mix,lerp,screw,bnc,jack,lz}=t,PI=Math.PI;
 const plate=(...a)=>{const m=t.plate(...a);m.traverse(o=>o.geometry&&t.lay(o.geometry));return m};
 const M=new T.Group;M.scale.setScalar(1/30);M.position.set(-200/30,-88/30,0);k.scene.add(M);
 const PLATE=rough('#25272b','plate',{roughness:.55,metalness:.2}),DARK=mt('#0c0d0f',{roughness:.75}),BTN=mt('#26292c',{roughness:.55}),RIB=mt('#17191b',{roughness:.7}),RED=mt('#7e1020',{roughness:.34,metalness:.45}),LAMP=mt('#4a1c1c',{roughness:.25}),PAD=rough('#1b1d20','pad',{roughness:.95,metalness:0}),BAND=mt('#5f6265',{roughness:.34,metalness:.6}),FACET=rough('#33363a','facet',{roughness:.5,metalness:.25}),REDB=mt('#a3282a',{roughness:.45}),W1='#e9eceb';
 /* black body, as in the photos */
 for(const [q,f] of [[BODY,.5],[PLATE,.62],[NI,.72],[FACET,.75]])q.color.multiplyScalar(f);
 const face=(x,y,z,ry)=>{const g=new T.Group;g.position.set(x,y,z);g.rotation.y=ry;M.add(g);return g};
 const F=face(0,0,0,-PI/2);                                   // seen from the front: local x = z, local z = -x
 const add=(g,o,x=0,y=0,z=0)=>k.put(g,o,x,y,z);
 /* put something at p, looking along n, with its own up as close to u as possible */
 const at=(o,p,n,u=[0,1,0],home=M)=>{const h=new T.Group,N=new T.Vector3(...n).normalize(),X=new T.Vector3().crossVectors(new T.Vector3(...u),N).normalize(),U=new T.Vector3().crossVectors(N,X);h.position.set(...p);h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,U,N));h.add(o);home.add(h);return h};
 const part=(id,o,q={})=>k.part(id,o,{n:new T.Vector3(0,0,1).applyQuaternion(o.quaternion).toArray(),...q});
 const poly=(fs,m,lim=.97)=>solid(fs.flatMap(f=>{const v=[];for(let i=1;i<f.length-1;i++)v.push(...f[0],...f[i],...f[i+1]);return v}),m,lim);
 /* a prism along x: outline in [z,y], from x0 to x1 */
 const px=(pts,x0,x1,m,b=.6)=>{const g=add(F,plate(pts,x1-x0,m,b),0,0,-x1);return g};
 const dot=(r,z=.1)=>k.cyl(r,z,DEEP);
 /* outline moved inwards by d */
 const inset=(p,d)=>{const n=p.length,dir=p.reduce((a,q,i)=>{const b=p[(i+1)%n];return a+q[0]*b[1]-b[0]*q[1]},0)>0?1:-1,e=(u,v)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1])||1;return [(v[0]-u[0])/l,(v[1]-u[1])/l]};return p.map((q,i)=>{const s=e(p[(i+n-1)%n],q),t=e(q,p[(i+1)%n]),c=dir*d/Math.max(.3,1+s[0]*t[0]+s[1]*t[1]);return [q[0]-(s[1]+t[1])*c,q[1]+(s[0]+t[0])*c]})};
 const X=[1,0,0],Z=[0,0,1],Y=[0,1,0];

 const NZ=[0,0,-1],FW=[-1,0,0],DN=[0,-1,0],OR='#c98a2e',YEL='#c9a23a';
 const seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>mix(a,b,i/n));

 /* ================= control wall ================= */
 const zw=(x,y)=>lerp(y,[[0,38],[26,42.6],[36,44],[50,44.6],[62,44.4],[75,42.8],[88,38.6],[95,34.6],[101.5,29.8],[108,23]])-(x>207?1.6:0);
 const tilt=(x,y)=>{const e=.5,d=(zw(x,y+e)-zw(x,y-e))/(2*e);return [0,-d,1]};
 const wall=(o,x,y,d=0)=>at(o,[x,y,zw(x,y)+d],tilt(x,y));
 const bent=(x0,x1,y0,y1,d,m,n=1)=>{const ys=seq(y0,y1,12),xs=seq(x0,x1,n),g=new T.Group,P=(x,y,e)=>[x,y,zw(x,y)+e];g.add(skin([ys.map(y=>P(x0,y,d-1)),...xs.map(x=>ys.map(y=>P(x,y,d))),ys.map(y=>P(x1,y,d-1))],m,{lim:.8}));for(const y of [y0,y1])for(let i=0;i<n;i++)g.add(poly([[P(xs[i],y,d-1),P(xs[i+1],y,d-1),P(xs[i+1],y,d),P(xs[i],y,d)]],m));M.add(g);return g};
 {/* front part around the lens */
  const ys=[20,26,31,36,43,50,56,62,68.5,75,81.5,88,91.5,95,98,101.5,105,107],lo=x=>x<141?19:0,ring=(x,e=0)=>{const top=lerp(x,[[181,108],[191,103.7]]),Q=y=>Math.min(Math.max(lo(x),y),top);return [...ys.map(Q).map(y=>[x,mix(y,63,e),mix(zw(x,y),0,e)]),...[[108,22],[108,12],[108,-12],[106,-29],[100,-36],[60,-36],[3,-36],[0,-32],[0,0],[0,22],[4,30]].map(([y,z])=>[x,mix(Q(y),63,e),mix(z,0,e)])]};
  M.add(skin([ring(118.5,.03),ring(120,.004),ring(140.9),ring(141),ring(165),ring(181),ring(190.6),ring(190.8,.02),ring(196,.02)],BODY,{ring:true,lim:.8}));
  const f=ring(118.5,.03);M.add(solid(f.flatMap((p,i)=>[...p,...f[(i+1)%f.length],118.5,63,0]),BODY));
  /* two small screws in the upper edge */
  for(const x of [135.6,176.4])wall(G([k.ring(2,1.4,.3,PLATE)],[screw(1.4,SIL,.2)]),x,98.6,.05)}
 /* silver band between the lens part and the rear part, with fine turned lines */
 {const ys=seq(36,102,22),r=(x,d)=>ys.map(y=>[x,y,Math.sqrt(Math.max(0,50**2-(y-63)**2))-6.6+d]);const g=skin([r(188,-1.4),r(188.4,0),r(211,0),r(211.6,-1.4)],BAND,{lim:.6});M.add(g);
  for(let i=0;i<17;i++){const x=192.6+i;M.add(skin([r(x,.03),r(x+.28,.03)],k.mat(i%2?'#4e5154':'#777a7d',{roughness:.4,metalness:.6}),{lim:.5}))}}

 const btn=(w=9.4,h=6.4,n)=>{const g=G([k.frame(w+2,h+2,.9,1,2.2,PLATE)],[rb(w-1.2,h-1.2,1.7,1.4,BTN,.35),0,0,.1]);return g};
 const lab=(s,x,y,h=1.7,o)=>wall(tx(s,h,o),x,y,.8);
 /* ---- ND FILTER, IRIS and the two columns of buttons ---- */
 bent(121.8,142.8,39.6,95,.55,PLATE,2);bent(143,164.7,39.6,95,.55,PLATE,2);
 {const g=G([k.frame(11.6,21,1.1,1.1,2.4,PLATE)],[rb(9.2,18.6,.4,1.6,DARK,.1)],[rb(8.6,7.4,2.4,1,BTN,.4),0,3.4,.3]);for(const i of [-1,0,1])add(g,rect(7,.35,.15,DEEP),0,3.4+i*1.7,2.7);part('nd',wall(g,131.5,74.2,.3),{zoom:5});lab('ND\nFILTER',131.4,89.2,1.8);['1/64','1/16','1/4','OFF'].forEach((s,i)=>lab(s,140.2,81.2-i*4.7,1.7))}
 part('iris',wall(G([k.ring(5.8,4.8,1,PLATE)],[k.cyl(4.6,1.7,BTN)]),131.5,46.6,.2),{zoom:5});lab('IRIS',131.5,54.6);
 [['fassist','FOCUS\nASSIST',151.6,85,'1',1.6],['macro','MACRO',151.6,73,'2'],['focus','FOCUS',151.6,60,''],['pushaf','PUSH AUTO',151.6,46.6,'',1.5],['ois','OIS',172.5,85,'3'],['zebra','ZEBRA',172.5,73,'4'],['wfm','WFM',172.5,60,'5'],['airis','A.IRIS LEVEL',172.5,46.6,'6',1.4]].forEach(([id,s,x,y,n,h])=>{
  let g;if(id=='focus'){g=G([k.frame(11.4,9.4,1,1,2.2,PLATE)],[rb(9,7,.4,1.2,DARK,.1)],[rb(8.6,3.8,2.4,.9,BTN,.4),0,1,.3]);for(const i of [-.6,.6])add(g,rect(7,.3,.15,DEEP),0,1+i,2.7)}else{g=btn();if(id=='pushaf')for(const i of [-1.7,0,1.7])add(g,k.cyl(.4,.3,SIL),i,0,1.75);if(id=='wfm')add(g,k.cyl(.45,.3,SIL),0,0,1.75)}
  part(id,wall(g,x,y,.2),{zoom:5});lab(s,x,y+(s.includes('\n')?7.4:6.2)+(id=='focus'?.6:0),h||1.7);if(n)lab(n,x+7.6,y-.4,1.6,{color:YEL})});
 {const x=161.4;lab('A',x+.4,64.8,1.7);lab('M',x+.4,61.4,1.7);lab('∞',x+.4,57.4,1.9);wall(rect(.25,1.6,.1,W1),x+.4,59.4,.8);wall(rb(3.2,.9,.5,.3,BTN,.1),x,67.6,.6);for(const y of [64.8,61.4])wall(rect(.7,.25,.08,W1),x-1.8,y,.8)}
 for(const [w,h,x,y] of [[.28,13.4,143.9,53.4],[1.2,.28,144.4,60],[1.2,.28,144.4,46.8]])wall(rect(w,h,.08,W1),x,y,.72);
 /* ZOOM switch, in front of the lower strip */
 {const g=G([k.frame(13.4,6.4,1,1,1.6,PLATE)],[rb(11,4,.3,.8,DARK,.05)],[rb(5,3.6,2.2,.7,BTN,.3),-2.8,0,.2]);for(const i of [-1,0,1])add(g,rect(.3,2.8,.15,DEEP),-2.8+i,0,2.4);part('zoomsw',wall(g,128.5,30,.2),{zoom:5});wall(tx('ZOOM',1.7),128.5,35.8,.15);wall(tx('SERVO',1.3),131,24.6,.15);wall(tx('MANUAL',1.3),129.4,22.2,.15)}

 /* ================= lower strip with the silver line ================= */
 const yt=x=>lerp(x,[[225,23.8],[233,25],[245,29.4],[255,30.9]]),bz=x=>lerp(x,[[225,0],[240,-3],[255,-4.8]]),zs=(x,y)=>lerp(y,[[0,39],[2.4,42.4],[8,45.4],[14,47],[23,48.8],[31,48.8]])+bz(x);
 {const r=(fx)=>{const L=[[-34,0],[-34,20],[20,20]],x1=fx(44,24),Y=yt(x1);L.push([40,x1<141?20:Math.max(Y,x1<240?30:Y)],[43.4,x1<141?20:Y+(x1<238?6.4:.6)],[zs(x1,Y),Y+.4],[zs(x1,Y)+.2,Y-.8],[zs(x1,14),14],[zs(x1,8),8],[zs(x1,2.4),2.4],[zs(x1,0),0]);return L.map(([z,y])=>[fx(z,y),y,z])};
  const fr=(z,y)=>lerp(Math.min(y,20),[[0,113],[2.4,111],[20,107]])+Math.max(0,z-30)*1.9,xe=(z,y)=>lerp(y,[[0,318],[2.4,319.6],[10,321.5],[20,324.6],[31,324.6]])-Math.max(0,z-34)*.35;
  const a=r(fr),b=r(xe);M.add(skin([a,...[142,150,170,200,225,229,233,238,239,245,250,255,300].map(x=>r(()=>x)),b],BODY,{ring:true,lim:.86}));M.add(solid(a.flatMap((p,i)=>[...p,...a[(i+1)%a.length],109.3,10,-4]),BODY));M.add(solid(b.flatMap((p,i)=>[...p,...b[(i+1)%b.length],321,15,10]),BODY));
  const pts=[[137.6,29.6,42.6],[139,27.6,45.6],[141.6,24.8,48.4],[146,yt(146),49]];for(const x of [160,185,205,220,228,234,240,246,254,270,290,308])pts.push([x,yt(x),zs(x,yt(x))+.2]);pts.push([315,30.9,42.6]);M.add(tube(pts,.75,k.mat('#c3c7ca',{roughness:.28,metalness:.7}),.35,120));
  /* the lower part of the strip steps back behind this curve */
  M.add(tube([[206,1.4,42.4],[212,3,43.4],[221,9,45.6],[230,16.6,46.4],[240,22.4,45.6],[252,25.4,44],[285,25.6,43.8],[318,25,42]],.35,PLATE,.4,60))}
 const low=(o,x,y,d=0)=>at(o,[x,y,zs(x,y)+d],[0,-(zs(x,y+1)-zs(x,y-1))/2,1]);
 /* sloping ledge above the line: three toggles, the dial and MODE/MENU CANCEL */
 const LN=[0,.66,.75],led=(o,x,y,d=0)=>at(o,[x,y,48.8-(y-23.8)*.88+d],LN);
 led(rb(43.5,6.6,.5,1,PLATE,.1),163.2,28);
 [['disp',149.8,['OFF','ON','CHK'],0],['gain',162.4,['L','M','H'],0],['wb',176.4,['B','A','PRST'],0]].forEach(([id,x,L])=>{const g=G([rb(5.4,5.8,.4,.8,DARK,.05)],[rb(1.7,3.4,3.4,.8,BTN,.3),0,0,.2],[k.cyl(.5,.3,SIL),0,.5,3.6]);k.part(id,led(g,x,28,.55),{n:[0,.5,.87],zoom:4.6});L.forEach((s,i)=>led(tx(s,1.05),x+(s.length>2?4.8:4.2),30.1-i*1.75,.6))});
 {const g=G([k.frame(11,9,1,1,1.4,PLATE)],[rb(8.8,6.8,.3,.8,DARK,.05)]),w=k.cyl(5.2,6.2,BTN);w.rotation.y=PI/2;add(g,w,-3.1,0,-2.4);for(let i=0;i<28;i++){const a=i/28*PI*2;for(const x of [-2,0,2]){const b=k.box(1.7,.5,.5,'#1a1c1e');add(g,b,x,Math.sin(a)*5.3,-2.4+Math.cos(a)*5.3);b.rotation.x=-a}}k.part('dial',led(g,198,28.6,.3),{n:[0,.4,.9],zoom:4.6});k.part('mode',led(btn(9.6,3.4),210.6,28.4,.3),{n:[0,.4,.9],zoom:4.6})}
 wall(tx('SEL/PUSH SET',1.3),199,39.2,.15);wall(tx('MODE/\nMENU CANCEL',1.2),224.6,33.8,.2);
 {const g=G([k.frame(13.6,7,1,1.1,1.6,PLATE)],[rb(11.4,4.8,.3,.8,DARK,.05)]),w=k.cyl(4,6.4,BTN);w.rotation.y=PI/2;add(g,w,-3.2,0,-2.6);for(let i=0;i<22;i++){const a=i/22*PI*2,b=k.box(6,.4,.4,'#1a1c1e');add(g,b,0,Math.sin(a)*4.05,-2.6+Math.cos(a)*4.05);b.rotation.x=-a}add(g,k.text('4',{h:2,color:W1}),0,0,1.75);part('faudio',low(g,169.5,8,.1),{zoom:4.6});low(tx('F.AUDIO LEVEL',1.7),169.5,14,.12)}
 part('menu',low(btn(9.6,6.6),198,9.6,.1),{zoom:4.6});low(tx('MENU',1.7),198,15.8,.12);low(rect(.25,4.6,.06,W1),198,19.6,.12);
 low(tx('DISP/\nMODE CHK',1.7),150.6,18.6,.12);low(tx('GAIN',1.7),163,20,.12);low(tx('WHITE BAL',1.7),177.6,20,.12);
 {const g=G([k.frame(15,7.4,1,1,1.8,PLATE)],[rb(12.8,5.2,.3,1,DARK,.05)],[rb(5.4,4.8,2.3,.8,BTN,.3),-1.8,0,.2]);for(const i of [-1.3,0,1.3])add(g,rect(.35,3.8,.15,DEEP),-1.8+i,0,2.5);part('auto',low(g,273.8,12,.1),{zoom:4.6});low(rb(7,2.3,.1,.3,W1,0),267,4.6,.12);low(k.text('AUTO',{h:1.5,color:'#14171a'}),267,4.6,.28);low(tx('MANUAL',1.6),278.8,4.6,.12);for(const s of [-1.8,1.6])low(rect(.5,1,.06,W1),273.8+s,7,.12)}
 part('slotsel',low(btn(10,5.4),295.5,12,.1),{zoom:4.6});low(tx('SLOT SEL',1.6),295,4.6,.12);low(tx('7',1.7,{color:YEL}),303.6,12,.12);

 /* ================= rear part ================= */
 const xe=y=>lerp(y,[[0,318.5],[10,321.5],[20,325],[47,329],[70,328.5],[85,326.5],[95,322],[100,319],[106,314],[111,308]]),PL=[[16.4,0],[25,-1],[32,-5],[37.4,-11],[40.8,-18],[42.9,-28]],cor=(y,j,d=0)=>[xe(y)+PL[j][1]-d*(j<3?1:.4),y,PL[j][0]*(j?zw(290,y)/42.9:1)-(j>2?d:0)];
 const cy=[24,31,33,40,50,60,70,80,90,95.6,99,104,107];
 {const w=(x,y)=>[x,y,zw(x,y)];
  /* side wall and the corner, left open where the cards go in */
  M.add(skin([209.6,212,240,270,297].map(x=>cy.map(y=>w(x,y))),BODY,{lim:.8}));M.add(poly([cy.map(y=>w(209.6,y)).concat([[209.6,107,0],[209.6,24,0]])],BODY));
  for(const [a,b] of [[0,2],[9,12]])M.add(skin([cy.slice(a,b+1).map(y=>w(297,y)),...[5,4,3,2,1,0].map(j=>cy.slice(a,b+1).map(y=>cor(y,j)))],BODY,{lim:.7}));
  /* top deck, with the raised part below the viewfinder */
  M.add(skin([[209.6,107],[255,107],[266,108],[276,115.6],[306,115.6],[312,111]].map(([x,y])=>[[y-.4,zw(290,107)],[y,18],[y,0],[y,-31]].map(([q,z])=>[x,q,z])),BODY,{lim:.8}));
  M.add(poly([[[312,111,17],[312,111,-31],[318,101,-31],[318,101,17]],[[266,108,22],[276,115.2,21.4],[306,115.2,21.4],[312,110.6,21.4],[297,107,21.4]]],BODY));
  /* well of the battery: back, floor, ceiling, wall towards the cards */
  M.add(poly([[[284,5,16.4],[284,101,16.4],[284,101,-31],[284,5,-31]]],DARK));add(M,rb(33,47.4,5.4,1,BODY,.4),0,0,0).visible=false;
  M.add(poly([[[284,6,16.4],[284,6,-31],[318,6,-31],[318,6,16.4]],[[284,101,-31],[284,101,16.4],[318,101,16.4],[318,101,-31]],[[318,6,16.4],[318,6,-31],[317,0,-31],[317,0,16.4]]],BODY));
  const wl=[[284,0],[318.5,0],...cy.map(y=>[xe(y),y]),[306,113],[284,113]];M.add(solid(wl.flatMap((p,i)=>{const q=wl[(i+1)%wl.length];return [p[0],p[1],16.4,q[0],q[1],16.4,290,50,16.4]}),BODY));M.add(solid(wl.flatMap((p,i)=>{const q=wl[(i+1)%wl.length];return [p[0],p[1],14.8,q[0],q[1],14.8,290,50,14.8]}),PLATE));M.add(skin([wl.map(([x,y])=>[x,y,14.8]),wl.map(([x,y])=>[x,y,16.4])],BODY,{lim:.8}))}
 {/* Hinge, latch and the door over the audio panel */
  bent(211.6,285,33.4,95,.7,BODY,3);add(M,rb(5,30,3,1,PLATE,.5),212.4,63,42);bent(286,291.6,50.6,76,.35,DARK);wall(rb(3.4,20,.6,1,BTN,.2),288.6,63.4,.3);
  for(const y of [86.8,40.2]){wall(k.frame(10,8.4,.7,.5,.8,PLATE),304.6,y,.1);wall(rb(8.4,7,.4,.4,DARK,.05),304.6,y,.1);wall(rect(2,.7,.1,'#c98a2e'),304.6,y+(y>60?5.6:-5.6),.15)}
  bent(216.4,281.6,41.2,85.2,.95,PLATE,3);bent(217.6,280.4,42.4,84,1.05,DARK,3)}
 const on=(o,x,y,d=0)=>wall(o,x,y,1.1+d);
 [[72.6,82.4,'INT(L)',1],[53.2,62.6,'INT(R)',2]].forEach(([y,yt,s,n])=>{const sw=(c,p)=>{const g=G([k.frame(3.8,8.6,.6,.45,.7,PLATE)],[rb(2.9,7.7,.3,.4,DEEP,.05)],[rb(2.6,2.6,1.4,.4,BTN,.2),0,p,.2]);for(const i of [-.5,.5])add(g,rect(1.9,.22,.1,DEEP),0,p+i,1.65);return g};
  part('in'+n,on(sw(3,2.5),227,y,.05),{zoom:3.6});part('sel'+n,on(sw(3,2.5),241.6,y,.05),{zoom:3.6});part('cha'+n,on(sw(2,2.5),255.8,y,.05),{zoom:3.6});
  on(tx('INPUT '+n,1.4),223,yt-2,.08);on(tx('CH'+n+' SELECT',1.4),238.4,yt-2,.08);on(tx('CH '+n,1.4),255,yt-2,.08);
  ['LINE','MIC','+48V'].forEach((q,i)=>on(tx(q,1.2),221.6,y+2.6-i*2.6,.08));[s,'INPUT1','INPUT2'].forEach((q,i)=>on(tx(q,1.2),235.6,y+2.6-i*2.6,.08));['AUTO','MANU'].forEach((q,i)=>on(tx(q,1.2),250.4,y+2.6-i*2.6,.08));
  for(const x of [224.3,239])for(const i of [-1,0,1])on(rect(.45,.4,.05,W1),x,y+i*2.6,.08);for(const i of [1,0])on(rect(.45,.4,.05,W1),253.3,y+i*2.6,.08);
  on(rect(.22,3.2,.05,W1),218.7,y-1.3,.08);for(const q of [.3,-2.9])on(rect(.7,.22,.05,W1),219,y+q,.08);
  /* level dial with the white pointer */
  const g=G([k.ring(7.6,6.8,.9,PLATE)],[k.cyl(6.8,.3,DEEP)],[k.cyl(6.2,2.2,BTN),0,0,.2]);for(let i=0;i<24;i++){const a=i/24*PI*2,b=k.box(1,.5,2,'#1a1c1e');add(g,b,Math.cos(a)*6.1,Math.sin(a)*6.1,.3);b.rotation.z=a}add(g,plate([[-4.6,0],[3.4,3.2],[3.4,-3.2]],.5,W1,.1),0,0,2.4);part('lv'+n,on(g,270,y+.6,.05),{zoom:3.8});
  for(let i=0;i<=10;i++){const a=(225-i*27)*PI/180;on(k.cyl(i%5?.26:.4,.08,W1),270+Math.cos(a)*8.6,y+.6+Math.sin(a)*8.6,.08)}on(tx('CH '+n,1.3),n<2?277.6:277.6,n<2?81.6:44.4,.08)});
 on(tx('AUDIO LEVEL',1.3),268.6,63.3,.08);on(rb(1.7,.8,.4,.2,PLATE,.1),245.6,63.2,.05);
 {const cl=k.mat('#cfd6dc',{roughness:.1,metalness:0,transparent:true,opacity:.07,depthWrite:false}),ys=seq(42.6,83.8,10),q=skin([218,280].map(x=>ys.map(y=>[x,y,zw(x,y)+4.2])),cl,{lim:.5});q.traverse(o=>{o.castShadow=false;o.renderOrder=3;o.raycast=()=>{}});M.add(q)}

 /* ---- card compartment behind the door in the rear corner ---- */
 {const rx=306,at2=(o,y,z,x=rx)=>at(o,[x,y,z],X),lip=y=>[[rx,y,16.4],...[0,1,2,3,4,5].map(j=>cor(y,j,1.2)),[rx,y,29]],ys=seq(33,96,9);M.add(poly([[[rx,33,16.4],[rx,96,16.4],[rx,96,29.6],[rx,33,38]],lip(33),lip(95.8)],DARK));M.add(skin([ys.map(y=>[rx,y,mix(38,29.6,(y-33)/63)]),ys.map(y=>[297,y,zw(297,y)-1])],DARK,{lim:.6}));
  [['slot1',78,1],['slot2',47.6,2]].forEach(([id,y,n])=>{part(id,at2(G([k.frame(4,26.6,2.4,.5,.7,PLATE)],[rb(3.2,25.4,.3,.4,DEEP,.02)],[rect(1.2,24.6,.5,RIB),.4]),y,30.6),{zoom:4.6});part('led'+n,at2(G([k.ring(1.5,1.1,.6,PLATE)],[k.cyl(1.1,.9,k.mat(n<2?'#c9871e':'#6b3a14',{roughness:.3}))]),y+9.6,26.8),{zoom:4});at2(tx(String(n),1.6),y,26.9,rx+.1)});
  if(!P23){part('p2',at2(G([k.frame(7,57,3.2,.8,1,PLATE)],[rb(5.4,55.4,.3,.6,DEEP,.02)],[rect(1.4,53,.4,RIB),-1.6],[rect(1.4,53,.4,RIB),1.6]),62.4,21.8),{zoom:5});part('ledp2',at2(rb(3.2,2,.8,.4,k.mat('#6b3a14',{roughness:.3}),.15),31.6+33-30,27),{zoom:4});part('p2eject',at2(G([k.frame(5.4,4.4,1,.6,.7,PLATE)],[rb(4,3,2.2,.6,BTN,.3)]),93.4,23.4),{zoom:4})}
  /* the door: black frame with a clear window that runs around the corner */
  const D=new T.Group;M.add(D);const J=[0,1,2,3,4],R=(ys,d)=>J.map(j=>ys.map(y=>cor(y,j,d))),fy=seq(33.2,95.4,12),cl=k.mat('#23262b',{roughness:.08,metalness:0,transparent:true,opacity:.46,depthWrite:false});
  const pane=skin(R(seq(39,90,10),.2),cl,{lim:.6});pane.traverse(o=>{o.castShadow=false;o.renderOrder=3});D.add(pane);for(const ys of [[33.2,36,39],[90,93,95.4]])D.add(skin(R(ys,0),BODY,{lim:.6}));
  D.add(skin([4,5].map(j=>fy.map(y=>cor(y,j))),BODY,{lim:.7}));D.add(skin([[0,.05],[0,.6]].map(([j,q])=>fy.map(y=>{const a=cor(y,0),b=cor(y,1);return [mix(a[0],b[0],q)+.15,y,mix(a[2],b[2],q)]})),PLATE,{lim:.6}));const tri=plate([[-1.2,1],[1.2,1],[0,-1.4]],.1,W1,0);tri.rotation.z=-PI/2;const h=new T.Group;h.add(tri);D.add(at(h,[xe(62)+.2,62,18.6],X,Y,D));k.part('door',D,{n:[.8,0,.6],zoom:8});k.extra('cards',D,true);
  /* the same door swung open to the control side */
  const O=new T.Group;M.add(O);O.add(at(G([rb(24,62,3,3,BODY,.8)],[rb(17,51,.4,2,k.mat('#15171a',{roughness:.1}),.05),0,0,3]),[318,64.3,57],[1,0,.12],Y,O));for(const y of [88,40])O.add(at(rb(14,2.4,2,.6,BTN,.3),[312,y,43],[1,0,-.8],Y,O));k.extra('cards',O)}
 /* rear tally lamp on the foot below the door */
 part('tallyr',at(rb(3.6,3.6,.8,.6,LAMP,.2),[321.8,11.4,23],X),{zoom:5});at(rb(1.6,4,.4,.3,LAMP,.1),[316,11.4,43.4],[.25,0,1]);

 /* ---- battery holder ---- */
 {const P=new T.Group;M.add(P);const pz=-7.4;P.add(at(rb(42,88,1.4,2,PLATE,.4),[284,54,pz],X,Y,P));P.add(at(rb(30,74,1.6,1.6,BLK,.4),[285.4,52,pz],X,Y,P));for(const y of [82,65,32])for(const s of [1,-1])P.add(at(rb(5,7,7,.8,BLK,.6),[285,y,pz+s*19],X,Y,P));P.add(at(rb(18,5,8,.6,BLK,.3),[285.4,13,pz],X,Y,P));for(let i=0;i<5;i++)P.add(at(rect(1,3.2,.4,GOLD),[293.5,13,pz+7-i*3.5],X,Y,P));for(const [y,r] of [[60,2.6],[41,2]])P.add(at(G([k.ring(r,r-.8,.4,PLATE)],[k.cyl(r-.8,.2,DEEP)]),[287,y,pz],X,Y,P));for(const z of [11.6,-26.4])for(const y of [82,14])P.add(at(screw(1.7,SIL,.4),[285.5,y+(y>50?3:-3),z],X,Y,P));k.part('batt',P,{n:X,zoom:9});
  k.part('battrel',at(G([k.frame(11,8,1.6,1.2,1.6,PLATE)],[rb(8.6,5.6,3.6,1.2,BTN,.6)],[k.text('PUSH',{h:1.7,color:'#dfe2e3'}),0,0,3.7]),[312,92.4,-20.6],X),{n:X,zoom:5});M.add(at(rb(23,9,26,1.4,BODY,.6),[286,92.4,-20],X))}

 /* ================= terminals: rear column and block on the grip side ================= */
 const RX=y=>lerp(y,[[0,314],[8,319],[30,324.4],[62,325],[90,323.6],[99,319]]),rear=(o,z,y,d=0)=>{const s=(RX(y+4)-RX(y-4))/8;return at(o,[RX(y)-3.4+d,y,z],[1,-s,0])};
 {const ys=[0,8,20,30,46,62,76,90,97,101];M.add(skin([ys.map(y=>[240,y,-31]),...[-31,-60].map(z=>ys.map(y=>[RX(y)-3.4,y,z])),ys.map(y=>[lerp(y,[[38,262],[60,281]]),y,-60])],BODY,{lim:.7}));M.add(poly([[[240,0,-31],[310.6,0,-31],[310.6,0,-60],[240,0,-60]]],BODY));
  for(const z of [-32,-59.4])M.add(skin([z-.7,z+.7].map(q=>ys.map(y=>[RX(y),y,q])),BODY,{lim:.7})),M.add(skin([ys.map(y=>[RX(y)-4,y,z-.7]),ys.map(y=>[RX(y),y,z-.7])],BODY)),M.add(skin([ys.map(y=>[RX(y),y,z+.7]),ys.map(y=>[RX(y)-4,y,z+.7])],BODY))}
 {const zc=-46,L=(s,y,h=1.5,z=-37.4)=>rear(tx(s,h),z,y,.1);
  if(!P23){{const g=G([k.frame(7,15.4,1.6,.6,.8,SIL)],[rb(5.6,14,.2,.4,DEEP,.02)],[rect(1.9,12,1.2,k.mat('#2456b8',{roughness:.5})),1]);part('usb3',rear(g,zc-1,79.6),{zoom:4.4});L('USB\n3.0\nHOST',79)}}
  {const g=G([k.frame(4.4,8.6,1.4,.6,1.2,SIL)],[rb(3.2,7.4,.2,.8,DEEP,.02)],[rect(1,5,1,BLK),.2]);part('usbdev',rear(g,zc,62.6),{zoom:4.4});L('USB\n2.0\nDEVICE',62.4,1.4)}
  part('hdmi',rear((()=>{const h=t.hdmi(15,6.4);h.rotation.z=-PI/2;return G([rb(8.6,17.4,.5,1,BLK,.1)],[h,0,0,.3])})(),zc-1,44),{zoom:4.4});L('HDMI',44,1.7,-37);
  if(!P23){part('lan',rear((()=>{const h=t.rj(16,14,false);h.rotation.z=PI/2;return h})(),zc-2.4,25.6),{zoom:4.4});L('LAN',25.6,1.5,-35.6)}
  part('dcin',rear(G([k.ring(4.4,3.2,1.4,BLK)],[k.cyl(3.2,.2,DEEP)],[k.ring(1.8,1.1,1.2,BLK)],[k.cyl(.7,1.3,GOLD)]),zc,8.6,1.3),{zoom:4.4});rear(tx('DC\nIN\n12V',1.3),-53.6,9,.5);
  /* three covers */
  const D=new T.Group;M.add(D);const c=(y0,y1,s)=>{const q=seq(y0,y1,6);D.add(skin([q.map(y=>[RX(y)-3,y,-33]),q.map(y=>[RX(y)-.6,y,-33.4]),q.map(y=>[RX(y)+.2,y,-46]),q.map(y=>[RX(y)-.6,y,-58]),q.map(y=>[RX(y)-3,y,-58.6])],PLATE,{lim:.7}));for(const y of [y0,y1])D.add(poly([[[RX(y)-3,y,-33],[RX(y)-.6,y,-33.4],[RX(y)+.2,y,-46],[RX(y)-.6,y,-58],[RX(y)-3,y,-58.6]]],PLATE));D.add(at(rb(4,8,1.6,1,BTN,.4),[RX((y0+y1)/2)-.6,(y0+y1)/2,-56.6],X,Y,D));s.forEach(([w,y])=>D.add(at(tx(w,1.4,{color:'#8d9294'}),[RX(y)+.35,y,-43.4],X,Y,D)))};
  c(65.6,96.4,P23?[]:[['USB 3.0\nHOST',86]]);c(23,64.6,[['HDMI',44]].concat(P23?[]:[['LAN',30]]));c(1.6,21.8,[['DC IN 12V',12]]);k.extra('covers',D,true)}
 /* side block */
 const zb=-84,sq=(o,x,y,d=0)=>at(o,[x,y,zb-d],NZ);
 {const o=[[279.7,99.6,3],[322.4,99.6,2],[325,80],[325,60],[322,30],[316,1.6,3],[262,1.6,2],[262,36,4],[270,50,3],[279.7,61,3]],g=plate(o,23.4,BODY,1.2);add(M,g,0,0,zb);
  M.add(sq(plate([[-277.6,2.4],[-277.6,45,2],[-320,45,2],[-315,2.4]].map(([x,y,r])=>[x+299,y-24,r||.01]),.8,PLATE,.2),299,24,-.1));
  /* sloping lid above it with the headphones terminal, AUDIO OUT beside it */
  M.add(skin([[282,101],[286,115],[309,115],[318,101]].map(([x,y])=>[[y,-31],[y,-58],[mix(99.6,y,.55),-72],[99.6,-83.6]].map(([q,z])=>[x,q,z])),BODY,{lim:.85}));M.add(poly([[[282,99.6,-83.6],[282,101,-31],[282,99,-31]],[[318,99.6,-83.6],[318,101,-31],[318,99,-31]]],BODY));for(const i of [0,1,2,3,4])at(rb(3.2,1.2,.6,.3,DEEP,.02),[312.6,109.8-.3*i,-37-i*3.4],[.84,.54,0]).visible=false}
 const xlr=(lev,sc)=>{const g=G([k.ring(11,9.4,1.2,NI)],[k.ring(9.4,8,2.2,NI)],[k.cyl(8,.6,BLK)],[k.ring(8,7.4,1.8,BLK)]);for(const i of [0,1,2]){const b=-PI/2+(i-1)*PI/2+PI+PI;add(g,k.ring(1.7,1.05,1,SIL),Math.cos(b)*4.2,Math.sin(b)*4.2,.5);add(g,k.cyl(1.05,.2,DEEP),Math.cos(b)*4.2,Math.sin(b)*4.2,.6)}add(g,G([rb(9.4,6,2.4,1,NI,.5)],[k.text('PUSH',{h:1.8,color:'#2a2d30'}),0,0,2.5]),0,lev,.2);for(const s of [0,1]){const b=sc+s*PI;add(g,rb(5.4,5.4,.8,2.6,NI,.2),Math.cos(b)*12.6,Math.sin(b)*12.6);add(g,screw(1.9,SIL,.6),Math.cos(b)*13,Math.sin(b)*13,.8)}return g};
 part('xlr2',sq(xlr(13.2,PI*.74),304,79.6),{zoom:6});sq(tx('AUDIO\nINPUT 2',1.7),285.6,93,.1);
 {const jk=(r)=>G([k.ring(r+1.4,r,1.2,SIL)],[k.cyl(r,.2,DEEP)]);
  {const h=sq(bnc(false,10),305,51.4,0);part('sdi',h,{zoom:4.4});k.extra('covers',h)};sq(tx('SDI OUT',1.6),290.6,51.4,.1);
  if(!P23){{const h=sq(bnc(false,10),305,33.2,.6);part('tc',h,{zoom:4.4});k.extra('covers',h)};{const h=sq(bnc(false,10),305,15.2,.6);part('genlock',h,{zoom:4.4});k.extra('covers',h)};sq(tx('TC IN/\nOUT',1.4),291.6,36.6,.8);sq(tx('GENLOCK IN/\nVIDEO OUT',1.1),290.4,7.4,.8);
   part('iosw',sq(G([k.frame(4.6,6.6,.6,.5,.7,PLATE)],[rb(3.6,5.6,.3,.4,DEEP,.03)],[rb(3.2,2.6,1.4,.4,BTN,.2),0,1.2,.2]),290.6,25,.6),{zoom:4});sq(tx('IN',1.3),290.6,30.4,.8);sq(tx('OUT',1.3),290.6,19.6,.8)}
  part('focir',sq(jk(1.9),273.6,32,.3),{zoom:4});part('zoomss',sq(jk(1.4),278,17.4,.3),{zoom:4});sq(tx('FOCUS IRIS',1.25),272.6,26,.3);sq(tx('ZOOM S/S',1.25),273,23.4,.3);sq(tx('CAM REMOTE',1.35),272.4,10.4,.3);
  /* rubber covers with the three round lids */
  const D=new T.Group;M.add(D);const add2=(o,x,y,d)=>D.add(at(o,[x,y,zb-d],NZ,Y,D));add2(plate([[-277,0],[-277,43.6,2],[-321,43.6,2],[-315.6,0,2]].map(([x,y,r])=>[x+299,y-22,r||.01]),3,PLATE,.7),299,24,.2);add2(plate([[-263,0,2],[-263,33,4],[-270,43.6,3],[-276,43.6,1],[-276,0]].map(([x,y,r])=>[x+269,y-22,r||.01]),3,PLATE,.7),269,24,.2);add2(plate([[-280.4,46.6],[-280.4,59.6,2],[-321.4,59.6,2],[-320.6,46.6,1]].map(([x,y,r])=>[x+300,y-53,r||.01]),3,PLATE,.7),300,53,.2);
  for(const y of P23?[51.4]:[51.4,33.2,15.2])add2(G([k.ring(5.9,5.3,.7,BLK)],[k.cyl(5.3,.9,PLATE)]),305,y,3.1);add2(rb(16,20,1.2,7,BTN,.5),286,34,3);k.extra('covers',D,true)}
 /* headphones terminal in the slope and AUDIO OUT below the viewfinder */
 {const n=[0,.86,-.5];k.part('phones',at(G([k.ring(3.6,2.1,.8,SIL)],[k.cyl(2.1,.9,DEEP)]),[305.6,107.4,-72],n,[-1,0,0]),{n:[0,.6,-.8],zoom:5});const s=G([k.ring(1.7,1.4,.08,W1)],[rect(3.4,1.5,.1,PLATE),0,-1.1],[rect(.8,1.4,.1,W1),-1.6,-.6],[rect(.8,1.4,.1,W1),1.6,-.6]);at(s,[298,107.4,-72],n,[-1,0,0]).position.y+=.1;
  if(!P23){const m=[.84,.54,0];k.part('aout',at(G([k.ring(3.4,2.1,.8,SIL)],[k.cyl(2.1,.9,DEEP)]),[312.4,109.8,-38],m,[-.54,.84,0]),{n:[1,.35,-.1],zoom:5});at(tx('AUDIO\nOUT',1.5),[312.5,109.9,-47],m,[-.54,.84,0])}}
 /* SD card slot under its lid, busy lamp */
 M.add(poly([[[206,0,-50],[206,105,-50],[281,105,-50],[281,60,-50],[262,38,-50],[262,0,-50]],[[206,105,-50],[206,107,-31],[283,107,-31],[283,105,-50]]],BODY));M.add(poly([[[281,105,-50],[281,60,-50],[281,60,-62],[281,99,-62]],[[262,0,-62],[262,38,-62],[262,38,-50],[262,0,-50]]],BODY));
 {const s=(o,x,y,d=0)=>at(o,[x,y,-50-d],NZ);part('sd',s(G([k.frame(30,16,.8,1,1.6,PLATE)],[rb(28,14,.3,1,DARK,.05)],[k.frame(26.4,4.6,1.2,.6,.6,SIL),0,-3.4],[rb(25,3.4,.4,.3,DEEP,.02),0,-3.4,.2],[rb(4,4,1.4,.5,BTN,.3),-6,3.6],[rb(4,4,1.4,.5,BTN,.3),6,3.6]),254,95,.4),{zoom:5});part('sdlamp',s(G([rb(5,11,.5,.8,PLATE,.15)],[k.cyl(1.2,.9,k.mat('#6b3a14',{roughness:.3}))]),272.6,93),{zoom:4.4});
  const D=new T.Group;M.add(D);D.add(at(G([rb(28.6,15.6,2,1.4,BODY,.6)],[rb(9,3.4,2.8,1,BTN,.6),0,-8]),[254,95,-50.6],NZ,Y,D));k.extra('covers',D,true)}

 /* ================= lens ================= */
 const ly=63.2;
 {const L=add(F,new T.Group,0,ly,0),ribs=(id,x0,x1,r,n,m,gap,sl=0)=>{const g=new T.Group;g.add(lz([[r-1.2,-x1],[r-.7,-x1],[r-.7,-x0],[r-1.2,-x0]],m));for(let i=0;i<n;i++){const a=i/n*PI*2;if(gap&&gap(a))continue;const b=k.box(1.5,2*PI*r/n*.52,x1-x0-.6,m);add(g,b,Math.cos(a)*(r-.55),Math.sin(a)*(r-.55),-(x0+x1)/2);b.rotation.order='ZXY';b.rotation.set(sl,0,a)}L.add(g);k.part(id,g,{n:[1,.1,.12],zoom:9});return g};
  L.add(lz([[36,-119],[42.4,-118.6],[42.4,-115],[41.6,-114.6],[41.6,-108.2],[42.6,-107.8],[42.6,-100],[41.8,-99.6],[41.8,-88.6],[42.8,-88.2],[42.8,-80],[44,-79.6],[44,-62.4],[43.4,-62],[43.4,-58],[41,-54]],BLK,.85));
  ribs('irisr',108.6,114.2,43.6,150,RIB);
  /* zoom ring: ribs with five smooth windows that carry the scale, and the pin */
  const W=[[52,'16'],[33,'8'],[13,''],[-8,'3.9'],[-30,'']],Z=ribs('zoomr',88.9,99.3,44.2,110,RIB,a=>W.some(([d])=>Math.abs(((a*180/PI-d+540)%360)-180)<4.6));
  for(const [d,s] of W){const a=d*PI/180,b=rb(9.6,6.8,.7,.6,BLK,.1),h=new T.Group;h.add(b);if(s)add(h,k.text(s,{h:2.4,color:OR}),0,0,.8);h.rotation.z=0;const o=at(h,[94.1,ly+Math.sin(a)*43.6,Math.cos(a)*43.6],[0,Math.sin(a),Math.cos(a)],[-1,0,0]);o.children[0].children.forEach((c,i)=>{if(!i)c.rotation.z=PI/2})}
  {const a=-30*PI/180,p=at(G([k.cyl(2.4,.8,BTN)],[k.cyl(1.9,8.4,BTN)]),[94.1,ly+Math.sin(a)*43.8,Math.cos(a)*43.8],[0,Math.sin(a),Math.cos(a)]);k.parts.zoomr?.push?.(...[])}
  ribs('focusr',62.6,79.2,46,84,RIB,null,.09);L.add(lz([[45.4,-62.4],[46.4,-62.2],[46.4,-60.8],[45.4,-60.6]],RED,.9));
  /* print around the barrel */
  for(const [s,q,h] of [['22x',-40,2.1],['OPTICAL',-31,2.1],['ZOOM',-19.6,2.1],['Φ72mm',-9,2.1],['f=3.9-86mm',7,2.1],['1:1.6-3.2',24,2.1]]){const a=q*PI/180;at(tx(s,h),[86,ly+Math.sin(a)*42.95,Math.cos(a)*42.95],[0,Math.sin(a),Math.cos(a)],[-1,0,0])}
  at(rect(4,.5,.1,OR),[104,ly+42.7*Math.sin(.85),42.7*Math.cos(.85)],[0,Math.sin(.85),Math.cos(.85)]);
  /* front glass inside the hood */
  L.add(lz([[43,-54],[38,-54],[37.6,-57],[36,-57],[35.8,-60],[31,-62],[30.6,-66]],PLATE,.9));k.part('lens',add(L,lz([[30.6,-66],[25,-62.6],[16,-60],[8,-58.8],[0,-58.4]],k.mat('#2b3120',{roughness:.05,metalness:.4}),.5)),{n:[0,0,1],zoom:9});L.add(lz([[20,-61.2],[19.3,-60.9]],k.mat('#4a4a2c',{roughness:.1})))}
 for(const [s,q] of [['22x OPTICAL ZOOM',2.45],['Φ72mm',1.75]]){[...s].forEach((c,i)=>{if(c==' ')return;const a=q-i*.062,o=new T.Group;o.add(k.text(c,{h:2,color:'#b9bdbf'}));o.rotation.z=a-PI/2;const h=add(F,o,Math.cos(a)*33.4,ly+Math.sin(a)*33.4,-60.6)})}

 /* ================= lens hood ================= */
 {const H=new T.Group;M.add(H);const oct=(w,y0,y1,c)=>[[w-c,y1],[w,y1-c],[w,(y0+y1)/2],[w,y0+c],[w-c,y0],[0,y0],[c-w,y0],[-w,y0+c],[-w,(y0+y1)/2],[-w,y1-c],[c-w,y1],[0,y1]];
  const dense=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length];return [0,.25,.5,.75].map(u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)])}),row=(x,p)=>p.map(([z,y])=>[x,y,z]);
  const O=[[1.4,77.4,11.4,115.4,13],[18.2,77,12,114.8,13],[18.6,76,13,113.8,13],[27,74.6,14,113,13.6],[33,72.4,14.8,112.4,15]].map(([x,...a])=>[x,dense(oct(...a))]);
  const base=O[0][1],cir=(r,p=base)=>p.map(([z,y])=>{const a=Math.atan2(y-ly,z);return [Math.cos(a)*r,ly+Math.sin(a)*r]});
  const rows=[row(0,dense(oct(76.4,12.4,114.4,12.6))),...O.map(([x,p])=>row(x,p))],c=cir(46.8);for(const [x,u,v] of [[42,.4,.1],[49,.68,.24],[54,.86,.5],[58.6,.97,.9],[60.4,1,1]])rows.push(O[4][1].map(([z,y],i)=>[x,mix(y,c[i][1],v),mix(z,c[i][0],u)]));
  H.add(skin(rows,BODY,{ring:true,lim:.86}));
  const win=dense(oct(41,37,89.4,3)),inr=dense(oct(67,24,102.4,4));H.add(skin([rows[0],row(0,inr)],PLATE,{ring:true}));const FN=k.mat('#0a0b0c',{roughness:.95}),fr=[row(0,inr)],n=17;for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,p=inr.map((a,j)=>[mix(a[0],win[j][0],v),mix(a[1],win[j][1],v)]);fr.push(row(u*25+1.4,inr.map((a,j)=>[mix(a[0],win[j][0],u),mix(a[1],win[j][1],u)])),row(v*25+.2,p))}H.add(skin(fr,FN,{ring:true,lim:.8}));H.add(skin([row(25.2,win),row(30,win),row(53,cir(42,win))],DEEP,{ring:true}));
  /* the two leaves of the lens cover, closed: an extra */
  {const g=new T.Group;for(const s of [1,-1]){g.add(at(rb(81,25.4,1.2,.6,BLK,.2),[29,ly+s*13.2,0],FW,Y,g));g.add(at(rect(81,.5,.2,PLATE),[27.6,ly+s*13,0],FW,Y,g))}H.add(g);k.extra('lcover',g)}
  for(const [z,y] of [[50.8,107.6],[-50.8,107.6],[50.8,18.6],[-50.8,18.6]])add(H,at(G([k.cyl(1.9,.3,DEEP)],[screw(1.4,SIL,.4)]),[0,y,z],FW));
  /* recess and lever of the lens cover, on the control side */
  {const zc=x=>lerp(x,[[33,72.4],[42,62],[49,54.9],[54,50.4],[58.6,47.6]]),n=[.82,0,.57],w=(o,x,y,d=0)=>at(o,[x+n[0]*d,y,zc(x)+n[2]*d],n,Y,H);w(rb(11,28,.6,1,PLATE,.1),50,63.2,0);w(rb(7,18,.4,.8,DEEP,.05),50,63.2,.6);k.part('cover',w(G([rb(6,8,4.4,1.2,BTN,.6)],...[-2,-1,0,1,2].map(i=>[rect(4.8,.35,.2,DEEP),0,i*1.4,4.4])),50,58,.8),{n:[.55,0,.83],zoom:6});w(tx('OPEN',1.5),50,79,.6);w(tx('CLOSE',1.5),50,47.4,.6)}
  k.extra('nohood',H,true);k.part('hood',H,{n:[-1,.1,.5],zoom:16})}

 /* ================= hand grip ================= */
 const gs=[[107,[[-34,56],[-44,60],[-54,58],[-59,50],[-59,34],[-56,16],[-49,5],[-32,3]]],[113,[[-30,66],[-46,72],[-58,68],[-65,58],[-63,40],[-59,13],[-50,3],[-30,2]]],[120,[[-28,76],[-48,83],[-62,78],[-71,66],[-66,45],[-60,10],[-50,1.4],[-28,1]]],[132,[[-26,88],[-49,95.4],[-64,89],[-73,76],[-69,51],[-61,8],[-50,0],[-26,.5]]],[144,[[-26,95],[-51,102],[-67,96],[-76,83],[-71,56],[-61,6],[-50,0],[-26,.5]]],[160,[[-26,101],[-53,107.4],[-69,101],[-80,88],[-72,60],[-61,6],[-50,0],[-26,.5]]],[178,[[-26,107],[-54,113],[-73,107],[-84,93],[-73,63],[-61,6],[-50,0],[-26,.5]]],[196,[[-26,112],[-55,117.4],[-77,111],[-89,97],[-74,65],[-61,6],[-50,0],[-26,.5]]],[212,[[-26,114],[-55,119.4],[-82,113],[-97,98],[-74,66],[-61,6],[-50,0],[-26,.5]]],[222,[[-26,113],[-55,118],[-82,111],[-97,96],[-73,65],[-61,6],[-50,0],[-26,.5]]]];
 {const rows=gs.map(([x,p])=>p.map(([z,y])=>[x,y,z]));rows.push([[228,109,-28],[231,114,-55],[232,107,-79],[230,94,-92],[229,64,-71],[230,8,-60],[232,0,-50],[232,0,-28]],[[234,104,-34],[238,107,-56],[239,102,-72],[237,92,-82],[235,66,-66],[236,8,-57],[238,0,-50],[238,0,-34]]);M.add(skin(rows,BODY,{ring:true,lim:.45}));M.add(solid(rows[0].flatMap((p,i)=>[...p,...rows[0][(i+1)%8],107,36,-48]),BODY));const e=rows[rows.length-1];M.add(solid(e.flatMap((p,i)=>[...p,...e[(i+1)%8],234,60,-50]),BODY))}
 const gz=(x,y)=>{const p=i=>lerp(x,gs.map(([a,q])=>[a,q[i][1]])),q=i=>lerp(x,gs.map(([a,r])=>[a,r[i][0]]));return y>p(4)?mix(q(4),q(3),(y-p(4))/(p(3)-p(4))):mix(q(5),q(4),(y-p(5))/(p(4)-p(5)))},gside=(o,x,y,d=0,q={})=>{const e=1.5,n=[(gz(x+e,y)-gz(x-e,y))/(2*e),(gz(x,y+e)-gz(x,y-e))/(2*e),-1];return at(o,[x,y,gz(x,y)-d],n)};
 /* cover with its OPEN button, for the wireless module */
 {const g=new T.Group;M.add(g);g.add(skin(seq(137,184,6).map(x=>seq(9,50,6).map(y=>[x,y,gz(x,y)-.5])),PLATE,{lim:.6}));k.part('usbhost',g,{n:[0,-.1,-1],zoom:8});part('openb',gside(G([k.frame(14,12,1,1.4,3,PLATE)],[rb(11,9,1.8,2.2,BTN,.4)],[tx('OPEN',1.6),0,0,1.9]),160.4,79,.1),{zoom:5});for(const [x,y] of [[131,86],[134,66]])gside(G([k.ring(2,1.4,.3,PLATE)],[screw(1.4,SIL,.2)]),x,Math.min(y,74),0)}
 /* zoom lever, IRIS and REC CHECK on top of the grip */
 {const p=[167.4,111.6,-60.6],n=[-.3,.94,-.14],g=new T.Group;add(g,rb(54,17,14,4,BODY,.3),0,0,-13.8);add(g,k.frame(53,15.4,1.4,1.3,5,PLATE));add(g,rb(50.4,12.8,.4,4,DARK,.1));const s=[[-20,5.2],[-18,6.8],[-14,6.6],[-9,4.6],[0,3.6],[9,4.6],[14,6.6],[18,6.8],[20,5.2]],w=add(g,plate([[-20,.6],...s.map(q=>[q[0],q[1],1]),[20,.6]],10,BTN,.8),0,5,.2);w.rotation.x=PI/2;at(g,p,n,[0,0,-1]);k.part('zoomg',w,{n:[.35,.8,-.45],az:0,el:.35,zoom:6});add(g,tx('T',2),-29,0,.2);add(g,tx('W',2),29,0,.2).visible=false;
  const q=[-.12,.97,-.2],b=(id,x,z,y)=>k.part(id,at(G([k.ring(4.4,3.5,1,PLATE)],[k.cyl(3.4,1.7,BTN)]),[x,y,z],q,[-1,0,0]),{n:[-.1,.85,-.5],zoom:5});b('iris8',202,-67.4,115.6);b('reccheck',205.4,-55,118.6);at(tx('IRIS',1.4),[196,115.6,-67.4],q,[-1,0,0]);at(tx('8',1.5,{color:YEL}),[208.4,114.4,-69],q,[-1,0,0]);at(tx('REC CHECK',1.2),[212,120,-59],q,[0,0,-1]).visible=false}
 /* power switch around the REC button, seen from behind */
 {const n=[.93,.2,-.3],c=[235.6,86,-78],g=G([k.cyl(12,1.2,PLATE)]),w=plate([[-6,4.4,3],[-1,7.2,3],[9,9.4,1.4],[11.4,3,3],[11.4,-3,3],[9,-9.4,1.4],[-1,-7.2,3],[-6,-4.4,3]],3.2,BTN,.7);add(g,w,1,0,1);add(g,rb(5.6,2.6,1,1.2,k.mat('#c9cdd0',{roughness:.5}),.3),8,0,4.1);const o=at(g,c,n);k.part('power',o,{n,zoom:5});add(o,tx('ON',1.7),-10,8,1.4);add(o,tx('OFF',1.7),-11.4,-6,1.4);for(const [x,y] of [[-7.6,5],[-8.4,-3]])add(o,rect(1.4,.35,.08,W1),x,y,1.25);
  const r=G([k.ring(5.2,4.6,1,PLATE)],[k.cyl(4.5,1.9,REDB)]),h=at(r,c,n);r.position.z=4;part('rec1',h,{zoom:5})}
 /* hand strap */
 {const st=[[227,96,233,62,-88],[219,96,226,56,-102],[208,92,217,47,-110],[193,85,204,38,-111.5],[177,76.6,189,30,-109.5],[161,68.4,173,23,-107],[146,60,157,16.6,-104],[133,51,143,12,-99.5],[122,42,131,12,-92]],L=st.length-1;
  const pr=[[0,-2.6],[.02,-.6],[.09,.5],[.13,.2],[.17,.9],[.33,1.7],[.5,2],[.67,1.7],[.83,.9],[.87,.2],[.91,.5],[.98,-.6],[1,-2.6],[.7,-2.2],[.5,-2],[.3,-2.2]],P=(q,u,b)=>[mix(q[0],q[2],u),mix(q[1],q[3],u),q[4]-b+(2*u-1)**2*3];
  const B=new T.Group;B.add(skin(st.map(q=>pr.map(([u,b])=>P(q,u,b))),PAD,{ring:true,lim:.7}));B.add(poly([pr.map(([u,b])=>P(st[0],u,b)),pr.map(([u,b])=>P(st[L],u,b))],PAD));
  /* red stitching along both edges, as in the photo */
  for(const u of [.1,.9])for(let i=1;i<L-1;i++)for(let j=0;j<8;j++){const e=v=>P(st[i].map((n,m)=>mix(n,st[i+1][m],v)),u,1),a=new T.Vector3(...e((j+.2)/8)),b=new T.Vector3(...e((j+.75)/8)),c=k.box(.4,.4,a.distanceTo(b),'#8f2f33');c.position.copy(a).lerp(b,.5);c.up.set(0,1,0);c.lookAt(b);B.add(c)}
  const bl=[[128,40,137,20,-94],[120,34.6,128,15.6,-86],[113,30,121,11,-76]];B.add(skin(bl.map(([a,b,c,d,z])=>[[a,b,z],[a,b,z-1.7],[c,d,z-1.7],[c,d,z]]),PLATE,{ring:true,lim:.8}));B.add(at(G([k.frame(7,25,2.6,1.6,2,BLK)]),[230,79,-81],[.4,0,-1],[-.2,1,0]));B.add(at(G([k.frame(7,24,2.6,1.6,2,BLK)]),[115,21,-74],[-.35,0,-1],[-.38,.92,0]));B.add(at(rb(6,18,14,1.4,BLK,.3),[116,22,-60],[-.35,0,-1],[-.38,.92,0]));
  M.add(B);k.part('belt',B,{n:[-.1,.1,-1],zoom:10})}

 /* ================= handle ================= */
 {const o=[[118,140],[129,136,8],[143.6,120,4],[148,106],[176,106],[170,108],[277,108],[312,108],[319,111],[297.6,157,4],[294.6,163.2,2],[182,163.4],[141.4,167.6],[141.4,156],[118,156]],h=[[153,131.4,6],[154.6,141,5],[161,145.6,5],[173,143.6,7],[184,141.8,3],[252,141.8,8],[263,133,5],[272.6,119,4],[268,113,3],[258,110,8],[172,110,2],[166,113,4]];
  const w=new T.Shape(rc(o).map(p=>new T.Vector2(...p)));w.holes.push(new T.Path(rc(h).map(p=>new T.Vector2(...p))));const g=new T.ExtrudeGeometry(w,{depth:23,bevelEnabled:true,bevelSize:3,bevelThickness:3,bevelOffset:-3,bevelSegments:4,curveSegments:12});t.soften(g.index?g.toNonIndexed():g,.8);t.lay(g);add(M,k.mesh(g,BODY),0,0,-11.5);
  /* raised lines and the flat field at the rear, on both sides */
  for(const s of [1,-1]){const z=s*14.4;M.add(tube([[150,158.6,z],[190,154.6,z],[230,152.6,z],[262,152.4,z],[276,150.4,z],[288,129,z],[290,121.4,z]],.7,PLATE,.2,60));M.add(tube([[172,146.6,z],[190,145,z],[250,145,z],[262,140,z],[274,124,z]],.7,PLATE,.2,40));const f=plate([[262,157.4,1],[277,157.4,2],[299,124,2],[296.6,117.6,2],[284.6,117.6,1],[284,124,2],[270,146.6,3],[262,148.4,2]],.7,PLATE,.2);if(s>0)add(M,f,0,0,14.2);else add(M,f,0,0,-14.9)}
  for(let i=0;i<7;i++)at(rb(6,2,.4,.4,DEEP,.02),[292-i*0+mix(0,12,i/6),146-i*4.6,-14.6],NZ);
  const foot=skin([[143.6,109.6],[146.4,111],[172,111],[176,109.6]].map(([x,y])=>[[x,y-4,16],[x,y,15.4],[x,y,-15.4],[x,y-4,-16]]),BODY,{lim:.8});M.add(foot)}
 const top=(id,o,x,z,y,q={})=>{const h=at(o,[x,y,z],Y,[0,0,-1]);if(id)k.part(id,h,{n:Y,zoom:5,...q});return h},ty=x=>lerp(x,[[141,167.6],[182,163.4],[292,163.2]]);
 /* plate with the two threaded holes */
 {const g=new T.Group;g.add(at(rb(41,18,1,2.6,PLATE,.3),[256,163.2,0],Y,NZ,g));for(const [x,r,q] of [[248.6,5,3.1],[263,6.2,4.7]])g.add(at(G([k.ring(r,q,.8,PLATE)],[k.ring(q+.4,q-.3,1,SIL)],[k.cyl(q,.12,DEEP)]),[x,164.2,0],Y,NZ,g));g.add(at(screw(1.8,SIL,.3),[274,164.1,0],Y,NZ,g));M.add(g);k.part('hholes',g,{n:Y,zoom:6})}
 /* REC button with its hold ring and the zoom lever on the handle */
 {const tn=[.1,1,0],u=(o,x,z,d=0)=>at(o,[x,ty(x)+d,z],tn,NZ);k.part('rech',u(G([rb(27,16.6,1.2,2.4,PLATE,.4)],[rb(25,14.6,.3,2,DARK,.05),0,0,1.2],[k.ring(6.6,4.8,1.6,BLK),1,0,1.2],[k.cyl(4.7,1.7,REDB),1,0,1.4],[rb(3.4,11,1.4,1.2,BTN,.4),-9,0,1.3]),157.6,-9.2),{n:[0,1,0],zoom:6});
  const z=G([k.frame(30,11.6,1.6,1.2,2.4,PLATE)],[rb(27.8,9.6,.5,1.8,DARK,.1)]),w=plate([[-11.4,.4],[-11.4,3.6,1.6],[-6,2.6,2],[6,2.6,2],[11.4,3.6,1.6],[11.4,.4]],7.4,BTN,.6);add(z,w,0,3.7,.6);w.rotation.x=PI/2;k.part('zoomh',u(z,164.4,9),{n:[0,1,0],zoom:6});for(let i=0;i<7;i++)u(rect(.45,4,.1,W1),155.4+i*3.4,17.4-3.4,.0).visible=false;u(tx('T',1.6),146.6,9,.2);u(tx('W',1.6),182,9,.2)}
 /* HANDLE ZOOM switch on the control side */
 {const g=G([k.frame(11,6,.9,.8,1,PLATE)],[rb(9.2,4.2,.3,.6,DARK,.05)],[rb(3.4,3.8,1.9,.5,BTN,.3)]);for(const i of [-.7,.7])add(g,rect(.3,2.8,.15,DEEP),i,0,2);part('hzoom',at(g,[200,158,14.4],Z),{zoom:4.6});at(tx('HANDLE ZOOM',1.2),[184.6,158.4,14.45],Z).visible=false;['FIX','VAR','OFF'].forEach((s,i)=>at(tx(s,1.1),[196.4+i*3.8,162,14.45],[0,.15,1]).visible=true)}
 /* strap mounts */
 {const lug=()=>holed([[-13,-3.4],[-13,3.4,2.4],[13,3.4,2.4],[13,-3.4]],[[[-10,-.6,1],[-10,1.9,1],[10,1.9,1],[10,-.6,1]]],4,BTN),a=lug();a.rotation.x=PI/2;const g=new T.Group;add(g,a,159,156.6,18);M.add(g);k.part('strap',g,{n:[0,.5,1],zoom:6});const b=lug();b.scale.x=.62;b.rotation.x=-PI/2;const g2=new T.Group;add(g2,b,273,157,-18);M.add(g2);k.part('strap',g2,{n:[0,.6,-1],zoom:6})}

 /* ---- head: microphone, light shoe, operation panel, monitor ---- */
 {const oc=(x,w,y0,y1,c)=>[[x,y0,-w+c],[x,y0+c,-w],[x,y1-c,-w],[x,y1,-w+c],[x,y1,w-c],[x,y1-c,w],[x,y0+c,w],[x,y0,w-c]];
  M.add(skin([oc(43,27.6,146,170,8),oc(44.4,29.2,144.6,171.4,8.6),oc(70,29.2,144.6,171.4,8.6),oc(70.8,28,146,170.4,8),oc(78,28,144,170.4,8)],BODY,{ring:true,lim:.86}));const f=oc(43,27.6,146,170,8);M.add(solid(f.flatMap((p,i)=>[...p,...f[(i+1)%8],43,158,0]),PLATE));
  const m=new T.Group;for(const s of [1,-1])for(let i=0;i<4;i++)for(let j=0;j<6;j++){const y=164.4-j*2.6-(i%2)*1.3;if(y<150)continue;add(m,k.cyl(.85,.3,DEEP,{seg:12}),s*(15.4+i*2.5),y)}k.part('mic',add(F,m,0,0,-42.9),{n:[.15,.1,1],zoom:7});
  part('lsens',at(rb(6,2.2,.4,.5,k.mat('#3a3e42',{roughness:.2}),.1),[42.9,163.4,0],FW),{zoom:5});part('tallyf',at(rb(6,2.2,.5,.5,LAMP,.1),[42.9,152.6,0],FW),{zoom:5});
  /* light shoe */
  {const g=G([rb(26,26,.8,1,PLATE,.2)],[rb(20,20,.3,.6,STEEL,.05),0,0,.8]);for(const s of [1,-1]){add(g,rect(23,1.4,2.6,PLATE),0,s*11.4,.8);add(g,rb(22,4,1,.8,PLATE,.2),0,s*10,3)}for(const [x,y] of [[-6,4],[-6,-4],[6,4],[6,-4],[6,0]])add(g,G([k.ring(1.6,1.1,.2,SIL)],[screw(1.1,SIL,.2)]),x,y,1.1);top('shoe',g,58.6,0,171)}
  /* body of the head */
  const S=[[-53,141],[-53,158,2],[48,158,1],[48,170,3],[52,171.4,3],[64.4,171.4,6],[64.4,147,4],[58,141,6]];px(S,77.6,139,BODY,1.6);add(M,rb(66,14,.6,3,PLATE,.2),0,0,0).visible=false;
  px([[-53,158],[-53,162,1],[-46,162,1],[-46,158]],79,82,BODY,.4);
  /* speaker below */
  part('speaker',at((()=>{const g=G([rb(26,18,.4,3,PLATE,.1)]);for(let i=-4;i<5;i++)add(g,rb(1.1,13-Math.abs(i),.15,.5,DEEP,0),i*2.4,0,.4);return g})(),[108,141,4],DN,[0,0,1]),{n:[-.2,-1,.4],zoom:8});
  /* operation panel, read from behind the camera */
  const y0=158,pn=(id,o,x,z,q={})=>{const h=at(o,[x,y0+.3,z],Y,FW);if(id)k.part(id,h,{n:[.5,.85,0],az:0,el:.5,zoom:5,...q});return h},u=(s,x,z,h=1.25,o)=>pn(0,tx(s,h,o),x,z).position.y=y0+.62,sm=(w=6,h=4.4)=>G([k.frame(w+1.6,h+1.6,.8,.8,1.4,PLATE)],[rb(w-.6,h-.6,1.5,1,BTN,.3)]),rd=()=>G([k.ring(3.6,2.9,.8,PLATE)],[k.cyl(2.8,1.6,BTN)]);
  pn(0,plate([[-46,-26,3],[-46,26,3],[46,26,3],[46,-26,3],[20,-26,6],[0,-20,14],[-20,-26,6]].map(([a,b,r])=>[a,b,r]),.35,DARK,.05),108.6,-2.6).position.y=y0;
  [['rew',19.9],['stop',3.4],['ff',-12.8],['play',-29.4]].forEach(([id,z],i)=>{pn(id,sm(10.4,6),90.6,z);const ic=new T.Group,tr=(x,s=1)=>add(ic,plate([[-1.1*s,1.2],[1.1*s,0],[-1.1*s,-1.2]],.08,W1,0),x);if(!i){tr(-1.1,-1);tr(1.1,-1)}else if(i==1)add(ic,rect(2.2,2.2,.08,W1));else if(i==2){tr(-1.1);tr(1.1)}else{tr(-2.2);add(ic,rect(.22,2.6,.08,W1),0);add(ic,rect(.7,2.3,.08,W1),1.4);add(ic,rect(.7,2.3,.08,W1),2.8)}pn(0,ic,84.6,z).position.y=y0+.4});
  {const g=G([sm(6,4),6,0],[sm(6,4),-6,0]),z=-29.5;pn('amon',g,103.8,z);u('−',103.8,z+11.6,1.6);u('+',103.8,z-11.4,1.6);u('AUDIO MON/ADV',98.6,z)}
  pn('bars',sm(),116,-29.7);u('BARS',111.4,-29.7);pn('lcdbl',sm(),127.7,-29.7);u('LCD BACKLIGHT',122.9,-28.6,1.15);
  pn('counter',sm(),113,17.9);u('COUNTER',108.4,17.9);pn('reset',sm(),124.7,17.9);u('RESET',120.2,17.9);
  pn('thumb',rd(),110,6.4);u('THUMBNAIL',104.8,6.4);pn('shift',G([k.ring(4.2,3.7,.8,PLATE)],[rd()]),110,-11.6);u('SHIFT',113,-18.4,1.25,{color:OR});pn('exit',rd(),128,6.4);u('EXIT',123.6,8.6);u('CANCEL',133,6.6,1.25,{color:OR});pn('menu2',rd(),128,-11.6);u('MENU',123.6,-14);
  pn('stick',G([k.ring(6.6,5.8,.9,PLATE)],[k.cyl(5.6,1.2,BLK)],[lz([[0,4.4],[2.6,4.2],[3,3.4],[2.6,2],[2.8,1]],BTN,.6)]),118.8,-2.6);u('TOP',107,-2.6,1.2,{color:OR});u('BOTTOM',131,-2.4,1.1,{color:OR});for(const [x,z,r] of [[110.2,-2.6,0],[127.4,-2.6,PI],[118.8,5.8,PI/2],[118.8,-11,-PI/2]]){const q=new T.Group,p=plate([[-1,-.8],[1,-.8],[0,1]],.08,W1,0);p.rotation.z=r;q.add(p);pn(0,q,x,z).position.y=y0+.4}
  for(const [x,z] of [[81.6,-48],[134.6,-48],[82,43],[134.6,43]])pn(0,screw(1.8,SIL,.4),x,z).position.y=y0;
  /* monitor: opened to the side and turned towards the operator */
  const slab=(sc)=>{const b=G([rb(102,66,10.4,4,BODY,1.4),0,0,-5.2],[rb(97,61,.6,2,GLOSS,.1),0,0,5]);if(sc)add(b,k.screen(81.6,51,900,(c,w,h)=>{c.fillStyle='#050607';c.fillRect(0,0,w,h)}),-1.6,0,5.7);return b};
  const L=new T.Group;M.add(L);const hg=k.cyl(5,16,BLK);add(L,hg,108,163.6,58);const b=slab(1),p=new T.Group;p.add(b);b.rotation.y=PI/2;add(L,p,108,163.6,64.7+51);p.rotation.z=.12;k.part('lcd',b,{n:[1,.12,.3],zoom:12});k.extra('lcdin',L,true);
  /* the same monitor closed over the panel */
  const I=add(M,G([rb(101,65,10.4,4,BODY,1.4),0,0,-.6]),108.4,161.4,-3.4),J=I.children[0];I.rotation.x=0;I.children.forEach(o=>{o.rotation.set(-PI/2,0,PI/2)});k.extra('lcdin',I)}

 /* ================= AUDIO INPUT 1 box with the mount for the microphone holder ================= */
 {const s=[[-53,143.6],[-53,167],[-56,170,2],[-59,189.6,2],[-62.4,191,1],[-73,178.6,2],[-82,177.6,3],[-86.4,172,3],[-86.4,147,3],[-82,143.4,3]];px(s.map(([z,y,r])=>[z,Math.min(y,178),r]),95,140,BODY,1);
  add(M,plate([[-15.6,0],[-15.6,14,2],[15.6,14,2],[15.6,0]].map(([a,b,r])=>[a,b,r||.01]),4.6,BODY,.7),124.4,176.4,-64.4);add(M,plate([[0,0],[13,0],[0,8.6]],20,BODY,.3),0,0,0).visible=false;
  for(const x of [115.8,133.4])k.part('mholder',at(G([k.ring(3.6,2.6,.5,PLATE)],[k.ring(2.6,1.8,.5,SIL)],[k.cyl(1.8,.15,DEEP)]),[x,185.8,-64.5],NZ),{n:[0,.1,-1],zoom:6});for(const x of [115.8,133.4])at(G([k.ring(2,1.4,.3,PLATE)],[screw(1.4,SIL,.2)]),[x,152,-86.5],NZ);
  part('xlr1',at(xlr(13.4,PI*.74),[140,159,-70],X),{zoom:6});at(tx('AUDIO INPUT 1',1.5),[140.1,145.4,-70],X);
  /* clamp for the microphone cable */
  const C=G([rb(13,14,.9,1,PLATE,.3)],[k.cyl(2.6,2,BTN)],[screw(2,SIL,.4),0,0,2]);for(const s of [1,-1]){const p=[];for(let i=0;i<=20;i++){const a=.62+i/20*(2*PI-1.24);p.push([Math.cos(a)*3.5,Math.sin(a)*3.5])}for(let i=20;i>=0;i--){const a=.7+i/20*(2*PI-1.4);p.push([Math.cos(a)*2.6,Math.sin(a)*2.6])}const l=plate(p,7,BLK,.2);l.rotation.y=-PI/2;C.add(l);l.position.set(3.5,s*4,4.8)}
  k.part('cclamp',at(C,[124.2,167,-86.4],NZ),{n:[.3,.2,-1],zoom:5});
  part('pinhold',at(G([k.ring(2.6,1.7,1.6,PLATE)],[k.cyl(1.7,1,DEEP)]),[82,148,-53],NZ),{zoom:4.6})}

 /* ================= viewfinder ================= */
 {const V=new T.Group;M.add(V);const N=48,cy=143.2,se=(x,w,h,c,e)=>Array.from({length:N},(_,i)=>{const a=i/N*PI*2,p=Math.cos(a),s=Math.sin(a);return [x,c+Math.sign(s)*Math.abs(s)**(2/e)*h,Math.sign(p)*Math.abs(p)**(2/e)*w]}),sk=(x0,x1,w,h,e)=>se(0,w,h,cy,e).map(([,y,z])=>[mix(x1,x0,(y-cy+h)/(2*h)),y,z]);
  V.add(skin([sk(293,316,13.6,20,6),sk(298,320,15.6,20,6),sk(309,326,22.4,20,6),sk(318,331,26.6,20,6),se(345.6,27,20,cy,6)],BODY,{ring:true,lim:.8}));
  const E=G();V.add(E);E.add(skin([se(345.6,26,19.2,cy,6),se(346,27.2,20.2,cy,5.6),se(368,27.2,20.2,cy,4.4),se(368.6,24,18.4,cy,2.3),se(362,23,17.6,cy,2.3)],BODY,{ring:true,lim:.8}));E.add(solid(se(362,23,17.6,cy,2.3).flatMap((p,i,a)=>[...p,...a[(i+1)%N],362,cy,0]),DARK));k.part('eyepiece',E,{n:[.35,.1,-1],zoom:8});
  at(G([rb(32,24,1,1.4,PLATE,.2)],[rb(24.6,18,.4,1,GLOSS,.05),0,0,1]),[362,cy,0],X,Y,V);k.part('vf',at(rb(24,17.4,.3,.8,k.mat('#0b1a24',{roughness:.08,metalness:.3}),.05),[363.3,cy,0],X,Y,V),{n:X,zoom:5});k.part('eyes',at(G([rb(4.6,8.6,.8,2,GLOSS,.2)],[rb(2.8,6.4,.3,1.2,k.mat('#2a1016',{roughness:.15}),.05),0,0,.8]),[362.4,cy,19.4],X,Y,V),{n:X,zoom:4.5});at(G([k.ring(1.4,.9,.2,PLATE)],[k.cyl(.9,.1,DEEP)]),[362.2,cy,-19.6],X,Y,V);
  k.part('diop',at(G([rb(14,9,.8,2,DARK,.2)],[rb(6,3.6,2.6,1,BTN,.6),0,0,.4]),[348.4,cy-20,1],DN,[0,0,1],V),{n:[0,-1,.3],zoom:5});
  /* eye cup: rim from the rear and top views, depth from the side view */
  const rim=Array.from({length:N},(_,i)=>{const a=i/N*PI*2,z=Math.cos(a)*(Math.cos(a)>0?40.5:41.5),y=cy+.8+Math.sin(a)*36;return [lerp(z,[[-41.5,425.6],[-34,419],[-22,410],[-10,404],[0,401],[12,398],[24,394.6],[33,392],[40.5,390.6]]),y,z]});
  const b=se(369,28.6,21.6,cy,2.8),fl=se(374,33.6,28,cy,2.2),nk=se(377.6,31,25,cy,2.2),inn=se(378,26,20,cy,2.2),R=(u)=>rim.map((p,i)=>{const q=nk[i],g=Math.sin(Math.min(1,u*1.12)*PI/2);return [mix(q[0],p[0],u),mix(q[1],p[1],g),mix(q[2],p[2],g)]}),I=u=>rim.map((p,i)=>{const q=inn[i],g=Math.sin(u*PI/2);return [mix(q[0],p[0],u)+.2,mix(q[1],cy+(p[1]-cy)*.95,g),mix(q[2],p[2]*.95,g)]});
  const C=new T.Group;V.add(C);C.add(skin([se(368.6,25,19,cy,2.8),b,se(372,32,26.4,cy,2.3),fl,se(375.4,33,27.4,cy,2.2),nk,R(.12),R(.28),R(.45),R(.62),R(.8),R(1),I(1),I(.8),I(.6),I(.4),I(.2),I(0),se(370,25,19.4,cy,2.5),se(364,24.6,19,cy,2.5)],RUB,{ring:true,lim:.6}));k.part('eyecup',C,{n:[1,.1,.6],zoom:10})}

 /* focal plane mark on the top deck */
 k.part('focal',at(G([k.ring(1.75,1.35,.1,W1)],[rect(.35,5.6,.12,W1)]),[200,103.9,-24.6],Y,NZ),{n:Y,zoom:4});add(M,rb(30,20,1,2,BODY,.2),0,0,0).visible=false;
 M.add(poly([[[180,103.7,24],[180,103.7,-50],[212,103.7,-50],[212,103.7,24]]],BODY));

 /* ================= front below the lens: REC and AWB ================= */
 {const n=[-.97,-.22,.05];k.part('recf',at(G([k.ring(6.6,5.2,1,PLATE)],[k.cyl(4.9,1.6,REDB)]),[105.6,10,-54],[-.95,0,-.3]),{n:[-1,-.75,-.3],zoom:7});k.part('awb',at(G([k.ring(5.4,4.4,1,PLATE)],[k.cyl(4.2,1.7,BTN)]),[109.2,10.4,26],n),{n:[-1,-.75,.3],zoom:7});at(tx('AWB',1.7),[107.4,18.4,26],[-1,0,.05]);for(const z of [-5,8])at(G([k.ring(2,1.4,.2,PLATE)],[screw(1.4,SIL,.2)]),[109,11,z],n)}

 /* ================= underside ================= */
 {const dn=(o,x,z,y=0)=>at(o,[x,y,z],DN,[0,0,1]);const hole=(r,x)=>dn(G([k.ring(r+1.6,r,.6,SIL)],[k.ring(r,r-.5,.3,STEEL)],[k.cyl(r-.4,.12,DEEP)]),x,0,-.7),g=G();M.add(g);for(const [r,x] of [[4.7,170],[3.1,183],[3.1,196]])g.add(hole(r,x));k.part('tripod',g,{n:[0,-1,.3],zoom:7});/* the manual shows only the holes of this side */dn(k.text('Not confirmed: the manual\ndoes not show the rest',{h:4,color:'#e9eceb'}),250,0,-.6)}
 return M};
