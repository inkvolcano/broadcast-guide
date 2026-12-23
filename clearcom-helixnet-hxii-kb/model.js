/* HelixNet speaker station HXII-KB, 3D model. Sizes in mm, 1 unit = 20 mm. Published size 209 x 114 x 61 mm (user guide, page 269).
   Places on the front are measured from Clear-Com's line drawing (1979 drawing points = 208.8 mm), shapes and colours from the photos of the HXII-KB,
   the rear from the photo of the HKB-2X, which Clear-Com calls the same in form and fit, and from the rear and side drawings in the datasheet.
   All depths come from that side drawing (413 drawing points = 35.81 mm): the front is slightly curved, 10.1 mm deep in the middle and 6.6 mm at the edges. */
function buildKB(k){
 const {T,S:S0,m,b,NV,lin,mat,steel,blk,at,turn,txt,poly,rr,shp,mv,circ,RD,RH,YD,YH,cap,TK,knob,headset,gooseneck,led,bar,scr}=HX(k);
 const X=d=>(d-1000.5)*.1055,Y=d=>(549.5-d)*.1055,W=208.8,H=113.6,EB=10.1,F=k.group(null,0,0,m(18)),B=k.group(null,0,0,m(18-EB));B.rotation.y=Math.PI;
 const xh=[X(288),Y(765)],gt=[X(288),Y(324)],sc=[[335,160],[1654,160],[335,948],[1654,948]].map(([x,y])=>[X(x),Y(y)]),DM=[X(958.5),Y(402)],PC=[X(956),Y(554.5)];
 /* ---- front plate: a shallow tray with rounded corners; the middle field lies a little deeper ---- */
 {const big=(w,h,q)=>rr(w,h,q).flatMap((p,i,a)=>{const n=a[(i+1)%a.length],d=Math.hypot(n[0]-p[0],n[1]-p[1]);const c=d>20?28:1;return Array.from({length:c},(_,j)=>[p[0]+(n[0]-p[0])*j/c,p[1]+(n[1]-p[1])*j/c])}),s=shp(big(W,H,3.6),[mv(rr(109.4,81.2,4.8),...PC),mv(circ(10.4,56),...xh),mv(circ(8.3,48),...gt),...sc.map(p=>mv(circ(2.3,24),...p)),...HXG]);const pl=k.ext(s,m(2.8),mat(NV),m(.18));pl.material=[pl.material,mat('#0d141e',{envMapIntensity:.08,roughness:.9})];at(F,pl,0,0,-2.8);at(F,k.mesh(new T.ShapeGeometry(s),mat(NV)),0,0,-.3);
  const fr=k.ext(shp(big(W,H,3.6),[big(W-5.4,H-5.4,2.4)]),m(EB-.3),mat(NV),m(.3));at(F,fr,0,0,-EB);
  const f=shp(rr(110.2,82,5),[mv(rr(95.2,33.8,1),DM[0]-PC[0],DM[1]-PC[1])]);at(F,k.ext(f,m(2.2),mat(NV),0),...PC,-2.9);
  /* soft edge of the deeper field */
  const e=[];for(const [w,z] of [[109.4,-.1],[107.8,-.72]])e.push({z:m(z),pts:rr(w,w-28.2,4.8-(109.4-w)/2)});const v=[],ix=[],n=e[0].pts.length;for(const r of e)for(const [a,c] of r.pts)v.push(m(a),m(c),r.z);for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(i,j,n+i,j,n+j,n+i)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();at(F,k.mesh(g,mat(NV)),...PC,0);
  const h=k.group(F,0,0,0);for(const [x,y] of sc){const q=turn([[4.8,.05],[4.4,.3],[3.9,0],[3.6,-2.2],[2.3,-2.6]],mat('#18222f'),36);q.position.set(m(x),m(y),0);h.add(q)}k.part('holes',h,{zoom:9})}
 at(F,k.box(m(30),m(28),m(5),blk()),xh[0]+1,xh[1]+1,-14.4);at(F,k.box(m(24),m(24),m(5),blk()),gt[0],gt[1],-13.6);
 txt(F,'HelixNet',X(1222),Y(118),3.8,{w:700});txt(F,'HXII-KB',X(1402),Y(120),3.5,{w:500});
 headset(F,...xh);gooseneck(F,...gt);
 const K=rr(10,6.8,1.3),G=k.group(F,0,0,m(-.7)),two=n=>s=>s[n]?2:1;
 cap(F,'mic',K,X(225),Y(488),'Mic',2.7,RD,'#ff7a30',two('mic'));cap(F,'shift',K,X(357),Y(488),'Shift',2.7,YD,'#ffb52e',two('shift'));cap(F,'hset',K,X(225),Y(594),'HSet',2.7,RD,'#ff7a30',two('hs'));cap(F,'menu',K,X(357),Y(594),'Menu',2.7,RD,RH,two('menu'));
 /* ---- two displays in one housing that tilts on its middle line ---- */
 {const g=k.group(F,m(DM[0]),m(DM[1]),m(-1)),q=new T.Group;g.userData.flat=1;g.add(q);const M=()=>mat('#0b0d10',{roughness:.5}),pf=[[-16.6,-8],[-16.6,1.6],[-15.6,2.65],[15.6,2.65],[16.6,1.6],[16.6,-8]];/* side profile y,z */
  const c=k.plate(pf.map(([y,z])=>[m(z),m(y)]),m(93.6),M(),m(.3));c.rotation.y=-Math.PI/2;c.position.x=m(46.8);q.add(c);
  for(const i of [0,1]){const x=X(i?1180:738)-DM[0],y=Y(389)-DM[1],u=k.group(q,m(x),m(y),m(2.68));u.add(k.rbox(m(42),m(27.8),m(.3),m(2.6),mat('#2c62b8',{roughness:.3}),m(.1)));u.add(k.rbox(m(41),m(26.8),m(.4),m(2.2),mat('#04060b',{roughness:.2}),m(.1)));const s=k.screen(m(37.2),m(19.9),768,(c,w,h,s)=>hxScreen(c,w,h,s,i));s.position.set(0,m(1.4),m(.47));u.add(s);k.part('disp'+(i+1),u,{zoom:8})}
  k.screens.push(s=>{q.rotation.x=(s.tilt||0)*.17})
  k.part('tilt',c,{zoom:9});const f=k.box(m(97),m(36),m(.4),mat('#05070a'));f.position.z=-m(7);g.add(f)}
 /* ---- lower row ---- */
 const TL=TK.map(([x,y])=>[-x*.95,y]),TR=TK.map(([x,y])=>[x*.95,y]),CL=rr(13.6,8,1.7,3.7),CR=rr(13.6,8,3.7,1.7),t2=i=>s=>s.talk?.[i+(s.shift?2:0)]?2:1,c2=i=>s=>s.call?.[i+(s.shift?2:0)]?2:1;
 cap(G,'talk1',TL,X(558),Y(818),'Talk',3.7,'#c04a46','#ff5a50',t2(0),2.6,-.8);cap(G,'call1',CL,X(730),Y(824),'Call',3.7,YD,YH,c2(0),-.2);cap(G,'call2',CR,X(1188),Y(824),'Call',3.7,YD,YH,c2(1),.2);cap(G,'talk2',TR,X(1358),Y(818),'Talk',3.7,'#c04a46','#ff5a50',t2(1),-2.6,-.8);
 knob(G,'knob1',X(641),Y(704),6,3,16);knob(G,'knob2',X(1269),Y(704),6,3,16);knob(G,'main',X(960),Y(808),8.1,5,16.5);txt(G,'Main',X(959),Y(697),3.4);txt(G,'PGM',X(879),Y(597),3.1);bar(G,'main',X(846),Y(807),5,'main');
 {const g=k.group(G,m(X(879)),m(Y(647)),0),o=[];for(let i=0;i<48;i++){const a=i/48*Math.PI*2,r=i%4<2?2.55:2.2;o.push([r*Math.cos(a),r*Math.sin(a)])}g.add(k.cyl(m(3),m(.1),mat('#0b111c')));const q=new T.Group;g.add(q);q.add(poly(o,1.1,mat('#7f8c9b',{roughness:.5}),.15));const a=poly([[-.35,-1.5],[.35,-1.5],[.35,.1],[1.1,.1],[0,1.5],[-1.1,.1],[-.35,.1]],.1,mat('#121821'));a.position.z=m(1.12);q.add(a);k.part('pgm',g,{turn:1,zoom:5})}
 {const g=k.group(G,m(X(1065)),m(Y(804)),0);led(g,0,0,()=>'#b5e81a');k.part('led',g,{zoom:5})}
 {const g=k.group(F,m(74.8),m(-.2),0),h=k.box(m(46),m(62),m(.05),mat('#05070a'));h.position.z=-m(4.4);g.add(h);k.part('speaker',g,{zoom:9})}

 /* the slight curve of the front: 1.17 mm lower for every (31.6 mm) squared away from the middle line. The displays stay flat */
 {F.updateMatrixWorld(true);const iv=F.matrixWorld.clone().invert(),v=new T.Vector3,done=new Set;F.traverse(o=>{if(!o.isMesh||done.has(o.geometry))return;for(let p=o;p;p=p.parent)if(p.userData.flat)return;done.add(o.geometry);const M=iv.clone().multiply(o.matrixWorld),I=M.clone().invert(),p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);const y=v.y/S0,z=v.z/S0;v.z-=m(.00117*y*y*Math.max(0,Math.min(1,(z+EB)/EB)));v.applyMatrix4(I);p.setXYZ(i,v.x,v.y,v.z)}p.needsUpdate=true})}

 /* ==== rear, seen from behind: tray of cast metal with ribs ==== */
 const x=d=>(d-998)*.1057,y=d=>(548-d)*.1057,cast=()=>mat('#8d8a86',{metalness:.35,roughness:.75}),Z0=-3.6;
 /* floor of the tray behind the plate, open where the loudspeaker and the housing sit */
 at(B,k.ext(shp(rr(W-5,H-5,2.4),[[[x(125),y(870)],[x(1940),y(870)],[x(1940),y(225)],[x(125),y(225)]],...sc.map(p=>mv(circ(2.3,24),-p[0],p[1]))]),m(.2),cast(),0),0,0,Z0);
 const ribV=(a,c,d)=>at(B,k.box(m(1),m(Math.abs(c-d)*.1057),m(3),cast()),x(a),y((c+d)/2),Z0+1.6),ribH=(a,c,d)=>at(B,k.box(m(Math.abs(c-d)*.1057),m(1),m(3),cast()),x((c+d)/2),y(a),Z0+1.6);
 for(const a of [888,1168,1458]){ribV(a,34,188);ribV(a,935,1066)}for(const a of [350,1650]){ribV(a,34,115);ribV(a,985,1066)}for(const a of [250,548,840])ribH(a,40,118);ribH(548,1945,1955);for(const a of [150,470]){ribV(a,178,214);ribV(a,882,916)}
 for(const a of [115,500,1030,1550,1870])for(const c of [95,995])at(B,k.cyl(m(4.1),m(.5),cast()),x(a),y(c),Z0+.1);
 for(const [px,py] of sc){const q=turn([[2.4,0],[2.4,3.6],[4,3.6],[4.7,3],[4.9,0]],mat('#3b4048'),32);at(B,q,-px,py,Z0+.2)}
 /* loudspeaker */
 {const g=k.group(B,m(x(303)),m(y(548)),m(Z0)),Q=.1057,br=(c='#bfa877')=>mat(c,{metalness:.7,roughness:.38}),ov=(w,h)=>rr(w,h,w/2-.01);
  g.add(k.ext(shp(rr(38.6,70,1.4),[ov(31,60)]),m(1.2),br('#b9aeb4'),m(.2)));g.children[0].position.z=m(2.4);
  const lv=[[33,62,3.6],[33,62,4.6],[31,59,5.6],[27,34,15.8],[25,27,16.3],[21,21,16.3]].map(([w,h,z])=>({z:m(z),pts:ov(w,h)})),v=[],ix=[],n=lv[0].pts.length;for(const r of lv)for(const [a,c] of r.pts)v.push(m(a),m(c),r.z);for(let j=0;j<lv.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,c=j*n+(i+1)%n;ix.push(a,c,a+n,c,c+n,a+n)}const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(ix);e.computeVertexNormals();g.add(k.mesh(e,br()));
  const mg=turn([[11.6,16],[11.6,29.4],[11,30.3],[0,30.3]],mat('#aab2b4',{metalness:.75,roughness:.35}),48);mg.position.set(-m(3.6),0,0);g.add(mg);
  const op=(a,c)=>{const q=poly([[-3.4,-4.6],[3,-4.6],[3.6,3.6],[.6,5],[-2.4,2.4]].map(([p,r])=>[p*a,r*c]),.3,mat('#101010'));q.position.set(m(a*9.4-1.6),m(c*22.6),m(11.4));q.rotation.x=-c*.72;g.add(q)};op(1,1);op(-1,1);op(1,-1);op(-1,-1);
  const tb=k.rbox(m(25),m(8),m(2.4),m(.8),mat('#dcd5c4'),m(.3));tb.position.set(-m(1.8),-m(25.2),m(16));g.add(tb);for(const a of [-9.6,7])for(const [r,z] of [[1.9,17.4],[1.1,18.3]]){const c=k.cyl(m(r),m(.8),steel('#d5d5d0'));c.position.set(m(a),-m(25.6),m(z));g.add(c)}
  for(const [a,c] of [[-17,31.6],[16.2,31.6],[-17,-31.2],[16.2,-31.2]])scr(g,a,c,'#c9b98f',2.4,3.6);
  /* the two twisted wires from the terminals to the housing */
  for(const [c,ph] of [['#e3b417',0],['#111315',Math.PI]]){const p=[[-8,-26,19.5],[-1,-31,20],[0,-22,24],[-3,-11,32],[-5,2,32.4],[-7,12.5,30],[-8,22,18],[-2,30,14],[6,29,13],[11,20,14],[13.5,11.6,16]].map((q,i)=>new T.Vector3(...q)),cv=new T.CatmullRomCurve3(p),P=[];for(let i=0;i<=90;i++){const u=i/90,q=cv.getPoint(u),a=ph+u*34,r=1*Math.min(1,u*8,(1-u)*8);P.push([m(q.x+r*Math.cos(a)),m(q.y+r*Math.sin(a)*.5),m(q.z+r*Math.sin(a))])}const w=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(P.map(q=>new T.Vector3(...q))),220,m(.85),8),mat(c));g.add(w)}
  const cn=k.box(m(5.4),m(5.8),m(4),mat('#e9e8e2'));cn.position.set(m(15.6),m(11.2),m(16.4));g.add(cn);k.part('spkrear',g,{n:[0,0,1],zoom:9})}
 /* metal housing of the electronics: perforated cover, label, cut-out for the terminals */
 {const g=k.group(B,0,0,m(Z0)),x0=x(478),x1=x(1942),y0=y(928),y1=y(192),D=38.3,al=(c='#c3c3bf')=>steel(c),cut=[[x0-1,y(885)],[x(618),y(885)],[x(618),y(495)],[x0-1,y(495)]],hx=[];
  for(let c=0;c<14;c++)for(let r=0;r<(c%2?7:8);r++){const a=935+71.9*c,d=278+83*r+(c%2?41.5:0);hx.push(Array.from({length:6},(_,i)=>[x(a)+4*Math.cos(i*Math.PI/3),y(d)+4*Math.sin(i*Math.PI/3)]))}
  const out=[[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y(495)],[x(618),y(495)],[x(618),y(885)],[x0,y(885)]];const f=k.ext(shp(out,hx),m(1.1),al(),m(.1));f.position.z=m(D);g.add(f);
  const wall=(w,h,X,Yy,z,d)=>{const q=k.box(m(w),m(h),m(d),al('#b4b4b0'));q.position.set(m(X),m(Yy),m(z+d/2));g.add(q)};wall(x1-x0,1.1,(x0+x1)/2,y1-.6,1,D);wall(x1-x0,1.1,(x0+x1)/2,y0+.6,1,D);wall(1.1,y1-y0,x1-.6,(y0+y1)/2,1,D);wall(1.1,y1-y(272),x0+.6,(y1+y(272))/2,1,D);wall(1.1,y(415)-y(495),x0+.6,(y(415)+y(495))/2,1,D);wall(1.1,y(272)-y(415),x0+.6,(y(272)+y(415))/2,1,D-16.5);wall(1.1,y(272)-y(415),x0+.6,(y(272)+y(415))/2,D-2.4,2.4);wall(1.1,y(885)-y0,x0+.6,(y(885)+y0)/2,1,D);wall(1.1,y(495)-y(885),x(618),(y(495)+y(885))/2,D-14,14);
  const pc=k.box(m(x1-x0-3),m(y1-y0-3),m(1.2),mat('#123c63',{roughness:.5}));pc.position.set(m((x0+x1)/2),m((y0+y1)/2),m(D-17));g.add(pc);
  k.part('cover',f,{n:[0,0,1],zoom:10});
  for(const [a,c] of [[635,170],[1745,170],[635,935],[1745,935]]){const t=poly(rr(6.6,6.6,3.2),1.2,al());t.position.set(m(x(a)),m(y(c)),m(5));g.add(t);scr(g,x(a),y(c),'#d8d8d4',2.5,6.2)}
  /* label. The text runs downwards, as on the unit */
  const lb=k.group(g,m(x(757)),m(y(572)),m(D+1.15));lb.add(k.rbox(m(28),m(69.4),m(.12),m(1),mat('#25272a'),0));const lt=(t,a,c,h,r=1,o={})=>{const q=k.text(t,{h:m(h),color:'#f1f3f4',w:600,...o});if(r)q.rotation.z=-Math.PI/2;q.position.set(m(x(a)-x(757)),m(y(c)-y(572)),m(.16));lb.add(q)};
  lt('HKB-2X',856,312,2.9);lt('Ethernet',668,436,2.3);lt('Digital Intercom',738,650,2.2);lt('Power',742,838,2.2);['N/C','−V','N/C','+V','0 V'].forEach((t,i)=>{lt(String(i+1),649,548+52*i,2.4,0);lt(t,688,548+52*i,2.4,0)});['0 V','48 V'].forEach((t,i)=>{lt(String(i+1),649,816+52*i,2.4,0);lt(t,692,816+52*i,2.4,0)});
  const fl=(a,c,w,h)=>{const q=k.frame(m(w),m(h),m(.3),m(.8),m(.05),mat('#f1f3f4'));q.position.set(m(x(a)-x(757)),m(y(c)-y(572)),m(.13));lb.add(q)};fl(679,652,9.6,25.8);fl(679,842,9.6,9.4);
  /* terminals */
  const tm=(id,c0,n)=>{const q=k.group(g,m(x(555)),m(y(c0+26*(n-1))),m(D-13.6));q.add(k.box(m(8.4),m(5.08*n+1),m(8),mat('#d9d7cd')));const l=[];for(let i=0;i<n;i++)l.push([b.bx(1.1,1.1,7,0,0,0),0,m(((n-1)/2-i)*5.08),m(3)]);q.add(b.merge(l,mat('#d6b45f',{metalness:.7,roughness:.35})));k.part(id,q,{n:[0,0,1],zoom:6})};tm('term5',528,5);tm('term2',795,2);
  /* network socket in the side wall, facing the loudspeaker */
  const r=k.group(g,m(x0-.2),m((y(272)+y(415))/2),m(D-9.3));r.rotation.y=-Math.PI/2;r.rotation.z=0;const u=b.rj45(14.6,13.4,{led:false});u.rotation.z=-Math.PI/2;r.add(u);k.part('lanport',r,{zoom:6,n:[0,0,1],az:-.6,el:.25})}
}
