/* Panasonic AW-RP200, 3D model in millimetres at 1:28. Every place is measured in the maker's drawing (AW-RP200_cad.pdf, scale 1:2):
   x to the right as you sit at the unit, y away from you (0 is the middle of the unit), z up from the table.
   The top panel (group P) slopes 5 degrees, the screen 25 degrees. Colours, and which buttons are lit, follow the maker's product photos. */
window.RP200_BUILD=k=>{const R=ROP_TOOLS(k),{T,m,mt,put,tx,sq,btn,trap,dial,line,rb,rect,plate,rc,G,screw,lz,skin,fan,tube,holed,bnc,rj,NI,STEEL,GOLD,DEEP,dull,PI,CAP}=R;
 const M=new T.Group;M.scale.setScalar(1/28);M.position.set(0,-2,0);M.rotation.x=-PI/2;k.scene.add(M);
 const A=5*PI/180,P=new T.Group;P.position.set(0,0,63.1);P.rotation.x=A;M.add(P);
 const on=(o,x=0,y=0,z=0)=>put(P,o,x,y,z),N={n:[0,-.24,.97]},part=(id,o,p={})=>k.part(id,o,{...N,...p}),mix=(a,b,t)=>a+(b-a)*t;
 const SHELL=R.rough('#121316','rp2',{roughness:.75,metalness:.1,envMapIntensity:.32});SHELL.bumpScale=.002;
 const DARK=dull('#070809',{roughness:.85,envMapIntensity:.1}),GLASS=mt('#000001',{roughness:.5,metalness:0,envMapIntensity:.06}),PAD=dull('#17171a',{roughness:.8,envMapIntensity:.15}),NB=mt('#85898c',{metalness:.75,roughness:.35,envMapIntensity:.5});

 /* ---- top shell: a slab of 16.7 mm with a sloping front lip ---- */
 const HW=182,HL=122,drop=y=>y<-110?-(-110-y)/12*4.6:0;
 const ring=(i,n=9)=>{const w=HW-i,h=HL-i,r=Math.max(1,11-i),o=[],arc=(cx,cy,s)=>{for(let j=0;j<=n;j++){const q=s+j/n*PI/2;o.push([cx+r*Math.cos(q),cy+r*Math.sin(q)])}},ln=(x0,y0,x1,y1,c)=>{for(let j=1;j<c;j++)o.push([mix(x0,x1,j/c),mix(y0,y1,j/c)])};
  arc(w-r,h-r,0);ln(w-r,h,-(w-r),h,60);arc(-(w-r),h-r,PI/2);ln(-w,h-r,-w,-(h-r),20);arc(-(w-r),-(h-r),PI);ln(-(w-r),-h,w-r,-h,12);arc(w-r,-(h-r),PI*1.5);ln(w,-(h-r),w,h-r,20);return o};
 {const low=(x,y)=>y>120?-mix(8.2,16.6,Math.max(0,Math.min(1,(Math.abs(x)-71)/14))):-16.6,o=ring(0),row=(i,z)=>ring(i).map(([x,y],j)=>[x,y,typeof z=='function'?z(o[j][0],o[j][1]):z+drop(y)]);
  P.add(skin([row(4,low),row(.4,low),row(0,(x,y)=>low(x,y)+.6),row(.7,-2.2),row(1.6,-.6),row(3.7,0)],SHELL,{ring:true,lim:.72,flip:true}));
  const lip=[];for(const y of [-108.5,-110,-112,-114.5,-116.6,-118.3]){const e=y+118.3,r=7.3,ins=e<r?r-Math.sqrt(Math.max(0,r*r-(r-e)**2)):0,w=178.3-ins;lip.push([-w,-w/2,0,w/2,w].map(x=>[x,y,drop(y)]))}P.add(skin(lip,SHELL,{lim:.96}));
  P.add(skin([110,-119].map(y=>[-179,179].map(x=>[x,y,-15.8])),DARK));
  const S=(x,y)=>{const s=screw(2.9,STEEL,1.2);s.rotation.x=PI;on(s,x,y,-15.9)};for(const x of [-174.5,174.5])for(const y of [101,-3,-98])S(x,y);for(const x of [-144,-.5,144])S(x,-115)}
 on(k.ext(k.shape(rc([[-178.3,-109,3],[178.3,-109,3],[178.3,117,8],[-178.3,117,8]],6)),.3,DARK,.05));

 /* ---- lower case ---- */
 {const b=k.ext(k.shape([[-106,2.5],[115,2.5],[115,66.5],[104,68],[-109,48],[-109,36]]),341,m.BODY,.6);b.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));put(M,b,-170.5,0,0);
  for(const [x,y] of [[-142,90],[142,90],[-142,-86],[142,-86]])put(M,k.cyl(6.5,2.5,m.KN),x,y,0);
  const U=new T.Group;U.rotation.x=PI;U.position.set(0,0,2.5);M.add(U);for(const [x,y] of [[126,95],[83,95],[-26,109],[69,79],[19,79],[-162,98],[-117,79],[163,68],[-78,59],[2,39],[-162,39],[19,14],[-130,8],[2,-21],[-76,-21],[-162,-21],[163,-37],[69,-51],[19,-51]])put(U,G([k.ring(3.6,2.9,.1,m.EDGE)],[screw(2.6,m.BLKS,.4)]),x,-y,0);
  put(U,G([k.ext(sq(26,26,4),.1,m.EDGE,.02)],[k.ext(sq(18,18,2),.15,m.RIM,.02)],[k.cyl(1.4,.2,m.HOLE)]),-24,-89,0);
  /* vents, USB-A and bracket holes */
  const vent=(nx,ny,p,s)=>{const I=new T.InstancedMesh(new T.BoxGeometry(s,s,.12),m.HOLE,nx*ny),Q=new T.Matrix4;for(let i=0;i<nx*ny;i++){Q.makeTranslation((i%nx-(nx-1)/2)*p,((i/nx|0)-(ny-1)/2)*p,.03);I.setMatrixAt(i,Q)}return G([I])};
  const Fr=new T.Group;Fr.rotation.x=PI/2+.095;Fr.position.set(0,-106.75,18.6);M.add(Fr);part('vent',put(Fr,vent(10,4,4.45,3.2),-130.6,0,.62),{n:[0,0,1],zoom:4});
  const side=s=>{const g=new T.Group;g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,s,0),new T.Vector3(0,0,1),new T.Vector3(s,0,0)));g.position.set(s*170.5,0,0);M.add(g);for(const [y,z] of [[84,41],[-75,28]])part('bracket',put(g,G([k.ring(2.3,1.5,.15,m.EDGE)],[k.cyl(1.5,.08,m.HOLE)]),s*y,z,.6),{n:[0,0,1],zoom:4});return g},LS=side(-1);side(1);
  part('vent',put(LS,vent(16,5,4.5,3.2),-29.7,16.3,.62),{n:[0,0,1],zoom:4});
  part('usba',put(LS,G([k.frame(14.4,7,1,.9,.5,NI)],[rb(12.6,5.2,.2,.2,m.HOLE,0)],[rect(11.4,1.9,.7,mt('#e6e8ea')),0,1],[rect(9,.2,.8,GOLD),0,0]),-78.5,14.8,.6),{n:[0,0,1],zoom:3});put(LS,screw(2.6,m.BLKS,.8),-79,20.3,.6);put(LS,tx('USB 2.0',2.4),-78.5,26,.65)}

 /* ---- screen housing ---- */
 const B=25*PI/180,Q=new T.Group;Q.position.set(0,-3,64);Q.rotation.x=B;M.add(Q);const c25=Math.cos(B),qy=y=>(y+3)/c25;
 {const o=k.shape(rc([[-95.5,-2,8],[95.5,-2,8],[95.5,129.5,8],[-95.5,129.5,8]],7)).getPoints().slice(0,-1).map(p=>[p.x,p.y]),w=(x,y,d)=>[x,-3+y*c25-d*Math.sin(B)*0,64+y*Math.sin(B)-d];
  const cx=(p,i)=>{const h=63.75,f=[Math.sign(p[0])*Math.max(0,Math.abs(p[0])-i),63.75+Math.sign(p[1]-h)*Math.max(0,Math.abs(p[1]-h)-i)];return f};
  const top=o.map(p=>w(...cx(p,1.4),0)),edge=o.map(p=>w(...cx(p,.3),.6)),e2=o.map(p=>w(...p,1.8)),bot=o.map(p=>{const q=w(...p,0),t=Math.max(0,Math.min(1,(q[1]+3)/116));return [q[0]*(1+.028*t),q[1]+t*6,52+t*14]});
  M.add(skin([bot,e2,edge,top],SHELL,{ring:true,lim:.6}));Q.add(k.ext(k.shape(o.map(p=>cx(p,1.4))),.02,SHELL,0))}
 put(Q,k.ext(sq(188,123.6,6),.5,GLASS,.2),0,qy(55),0);
 {const s=k.screen(154,92.7,1000,(g,w,h,st)=>RP2_LCD.draw(g,w,h,st));part('lcd',put(Q,G([s,0,0,.02]),0,qy(57),.72),{n:[0,-.1,1],zoom:5.4})}
 /* the foot of the housing with the four dials */
 on(k.ext(k.shape(rc([[-96,-21,13],[96,-21,13],[96,2],[-96,2]],8)),1.1,SHELL,.3),0,0,.1);

 /* ---- printing ---- */
 const t=(s,x,y,h=2.5,o)=>on(tx(s,h,o),x,y,.37),l=(x0,y0,x1,y1,w=.45)=>on(line(w,x0,y0,x1,y1),(x0+x1)/2,(y0+y1)/2,.32),tri=(x,y,a)=>{const g=new T.Group;for(const [p,q,r,s] of [[-1.1,-1.1,1.1,-1.1],[-1.1,-1.1,0,1.3],[1.1,-1.1,0,1.3]]){const e=rect(Math.hypot(r-p,s-q),.25,.05,m.WHT);e.rotation.z=Math.atan2(s-q,r-p);put(g,e,(p+r)/2,(q+s)/2)}g.rotation.z=a;on(g,x,y,.33)},dk={color:'#121417',w:600};
 const B1={w:6.6,h:6.6,r:.8,rim:2.4,z:2.2},guard=(x,y)=>on(holed([[-6.8,-5,1],[6.8,-5,1],[6.8,6.3,1.2],[-6.8,6.3,1.2]],[[[-5,-4.5,.6],[5,-4.5,.6],[5,4.7,.8],[-5,4.7,.8]]],2.9,m.KN),x,y,.3),b=(id,x,y,c='white',o={})=>{if(o.guard)guard(x,y);return part(id,on(btn(c,{...B1,...o,guard:false}),x,y,.3),{press:.8,zoom:3.6})},gu={guard:1};
 const box=(x0,y0,x1,y1,yb,r=1.6)=>{on(k.ext(sq(x1-x0,y1-y0,r),.05,m.WHT,.01),(x0+x1)/2,(y0+y1)/2,.3);on(k.ext(sq(x1-x0-.9,y1-yb-.45,r-.4),.05,DARK,.01),(x0+x1)/2,(y1-.45+yb)/2,.36)},frame=(x,y,w,h,r=.7)=>on(holed([[-w/2,-h/2,r],[w/2,-h/2,r],[w/2,h/2,r],[-w/2,h/2,r]],[[[-w/2+.4,-h/2+.4,r*.7],[w/2-.4,-h/2+.4,r*.7],[w/2-.4,h/2-.4,r*.7],[-w/2+.4,h/2-.4,r*.7]]],.05,m.WHT),x,y,.32);
 t('AW-RP200',-120,109.7,2.7);
 part('lpower',on(G([k.ring(2.5,1.8,.4,m.RIM)],[k.cyl(1.8,.35,mt('#49d66a',{emissive:'#1f9c3b',emissiveIntensity:.7,roughness:.3}))]),-158,99,.3),{zoom:3.4});part('lalarm',on(G([k.ring(2.5,1.8,.4,m.RIM)],[k.cyl(1.8,.35,mt('#5b5f63',{roughness:.3}))]),-136,99,.3),{zoom:3.4});t('POWER',-158,94.4);t('ALARM',-136,94.4);

 /* ---- white and black balance, shortcut buttons ---- */
 b('bars',-114,99.2,'white',gu);b('awb',-158,82.1,'white',gu);b('wb',-136,82.1);b('abb',-114,82.1,'white',gu);b('gain',-158,65.2);b('shutter',-136,65.2);b('ped',-114,65.2);b('dtl',-158,48.3);b('zois',-136,48.3);b('pant',-114,48.3);b('pmem',-114,31.3);
 box(-121.6,6,-106.4,21.8,9.8);b('en1',-114,14.4,'amber',gu);on(tx('ENABLE',2.4,dk),-114,7.9,.4);
 t('BARS',-114,92.6);t('AWB',-158,75.6);t('WHITE',-136,75.8);t('BALANCE',-136,72.8);t('ABB',-114,75.6);t('GAIN',-158,58.7);t('SHUTTER/ND',-136,58.7);t('PED',-114,58.7);t('DTL/DNR',-158,41.8);t('ZOOM/OIS',-136,41.8);t('PAN/TILT',-114,41.8);t('PMEM',-114,25);

 /* ---- L-joystick ---- */
 on(tube([[-176,34.7,.35],[-152,34.7,.35],[-143,33],[-136,28.5],[-131.5,22],[-129,13.5],[-127,6],[-124.5,2],[-120.5,.4],[-117,.2],[-98.6,.2]].map(p=>[p[0],p[1],.33]),.24,m.WHT,.5,120));l(99,.2,175.6,.2);
 part('lstick',on(G([k.ring(14.4,12.9,1.3,m.KN)],[k.cyl(13,.3,m.RIM)],[lz([[12.6,.3],[11.6,3.4],[9.2,5.8],[6.6,6.8],[4.4,7.4],[2.9,8]],m.KN)],[k.cyl(2.7,4,STEEL),0,0,6.6],[k.ext(k.shape(rc([[-5.5,-3.2,2],[-2.6,-6.6,2],[2.6,-6.6,2],[5.5,-3.2,2],[5.5,3.2,2],[2.6,6.6,2],[-2.6,6.6,2],[-5.5,3.2,2]],5)),14,m.KN,.7),0,0,8.6],[lz([[4.1,.05],[3.7,.5],[.01,.9]],m.EDGE),0,0,22.6]),-150,14.2,.3),{zoom:4});
 tri(-150,31.2,0);tri(-150,-2.4,PI);tri(-166.6,14.2,PI/2);tri(-133.2,14.2,-PI/2);

 /* ---- focus, zoom, iris ---- */
 box(-121.6,-21.5,-106.4,-5.7,-17.7);b('en2',-114,-13.1,'amber',gu);on(tx('ENABLE',2.4,dk),-114,-19.6,.4);
 part('iris',on(dial(10.1,9.4,11.4,{n:46}),-158,-35,.3),{turn:1,zoom:3.8});l(-147.6,-34.6,-140.7,-34.6);b('iauto',-136,-34.6);t('AUTO',-136,-41.4);t('IRIS',-158,-47);
 const spd=(id,x,y)=>{part(id,on(dial(6.1,5.4,11.4,{n:28,mark:'line'}),x,y,.3),{turn:1,zoom:3.6});for(let i=1;i<8;i++){const a=(225-i*33.75)*PI/180;on(k.cyl(.3,.05,m.WHT,{seg:12}),x+Math.cos(a)*7.6,y+Math.sin(a)*7.6,.33)}for(const s of [-1,1])on(k.ring(.65,.4,.05,m.WHT),x+s*3.8,y-6.4,.33);t('LOW',x-7.4,y-6.6);t('HIGH',x+8.2,y-6.6);t('SPEED',x,y-9.8)};spd('lspeed',-114,-34.7);spd('fspeed',-87,-34.7);spd('pspeed',82,-94.9);
 l(-127,-34.6,-122.8,-34.6);l(-127,-34.6,-127,-59);l(-87,-47.8,-87,-76);l(-91.6,-56.8,-82.4,-56.8);
 b('fauto',-96,-56.7);b('otaf',-78,-56.7);t('AUTO',-96,-63.4);t('ONE TOUCH',-77.6,-63.4,2.1);t('AF',-78,-66.4);
 part('focus',on(dial(15.1,14.1,11.2,{n:64}),-87,-90.6,.3),{turn:1,zoom:4.2});t('FOCUS',-104.8,-103.3);
 {const g=new T.Group,q=k.ext(k.shape([[-20.7,0],[20.7,0],[20.7,5.6],[19.4,7.2],[14.5,6.1],[8,4.2],[0,3.4],[-8,4.2],[-14.5,6.1],[-19.4,7.2],[-20.7,5.6]]),11.6,m.KN,.5);q.rotation.x=PI/2;put(g,q,0,5.8,0);g.add(k.ext(sq(42.4,13.4,1.6),.5,m.RIM,.1));for(const [x,z] of [[-13.6,6.3],[-11.2,5.7],[11.2,5.7],[13.6,6.3]]){const r=rb(.9,10,.7,.3,m.KN,.2);r.rotation.y=(x<0?1:-1)*.25;put(g,r,x,0,z-.1)}g.rotation.z=-35.8*PI/180;part('lrock',on(g,-131,-64.3,.3),{zoom:4})}
 t('TELE',-152.6,-62.7);t('ZOOM',-140.6,-72.4,2.8);t('WIDE',-126.4,-81.4);

 /* ---- dials F1 to F4 ---- */
 for(let i=0;i<4;i++){const x=-57+38*i;on(k.ring(7.2,6.2,.5,m.RIM),x,-13.2,1.1);part('f'+(i+1),on(dial(5.9,5.5,11.2,{n:30}),x,-13.2,1.1),{turn:1,zoom:3.6});t('F'+(i+1),x,-23.8,2.6)}

 /* ---- modes and multi select switches; lit as in the maker's photo ---- */
 on(k.ext(sq(135.4,79.5,6),.05,PAD,.02),0,-66.6,.3);
 t('MODE',-53.4,-33.5);for(let i=0;i<5;i++){const x=-39+19.5*i;b('mode'+(i+1),x,-33.3,i==4?'amber':'white',{w:11.8,h:6.6});t(String(i+1),x,-39.8,2.4)}
 l(-59.4,-41.9,48.4,-41.9);l(-59.4,-72.1,48.4,-72.1);t('A',-53,-57.1,3.4);t('B',-53,-87.3,3.4);t('CAMERA/PMEM/MACRO SELECTION',0,-103.7,2.5);
 {const K={o:'#c04e08',g:'#2f3238',b:'#30241a',y:'#c49c04',n:'#0a1022'},gl=mt('#000',{});const mk=(c,s)=>G([k.ext(sq(17.6,13,1.2),2.4,m.RIM,.4)],[k.ext(sq(14.8,10.2,.8),.7,mt(K[c],{roughness:.28,metalness:0,envMapIntensity:.4}),.25),0,0,2.2],[tx(s,3.3,{color:c=='y'||c=='o'?'#20201c':c=='n'?'#8d99b8':'#f2f4f4',w:600}),0,-.1,3.2]);
  for(let i=0;i<20;i++){const r=i/5|0,x=-39+19.5*(i%5),y=[-49.7,-64.4,-79.8,-94.5][r];part(r<2?'multiA':'multiB',on(mk(i==0?'o':i<10?'g':i==12?'y':i<15?'b':'n',i<10?'C'+(i+1):'M'+(i-9)),x,y,.3),{press:.8,zoom:4.4})}}
 b('shA',59.5,-56.7);t('SHIFT A',59.6,-63.3);t('/PREV',59.6,-66.3);b('shB',59.5,-86.8);t('SHIFT B',59.6,-93.4);t('/NEXT',59.6,-96.4);

 /* ---- menu section ---- */
 box(106.2,65.1,122,106.8,72.4,2);part('osdsel',on(dial(6.1,5.6,10.8,{n:30}),114,98.6,.4),{turn:1,zoom:3.6});t('SELECT',114,91.3);b('osd',114,82.1,'white',gu);t('ON/OFF',114,75.5);on(tx('CAMERA',2.4,dk),114,70.2,.4);on(tx('OSD',2.4,dk),114,67.2,.4);
 box(106.4,39.9,121.6,55.7,43.7);b('en3',114,48.2,'amber',gu);on(tx('ENABLE',2.4,dk),114,41.8,.4);
 for(const [id,y,d] of [['up',31.2,1],['down',14.3,-1]]){const g=trap(d,{a:1.7,b:3.8,h:7.4,z:2.2});g.traverse(o=>{if(o.isMesh&&o.material==CAP.white)o.material=CAP.amber});part(id,on(g,114,y,.3),{press:.8,zoom:3.6})}
 [['paint',99.2,['PAINT']],['camset',82.1,['CAMERA','SETTING']],['rpmenu',65.2,['RP MENU']],['mpmt',48.3,['PMEM/TMEM','/MACRO']],['connect',31.3,['CONNECT']],['video',14.4,['VIDEO/WFM']]].forEach(([id,y,s])=>{b(id,136.3,y,'white',id=='video'?gu:{});s.forEach((q,i)=>t(q,136.3,y-6.6-3*i))});
 for(let i=0;i<5;i++){const y=99.2-17*i;b('user'+(i+1),158.1,y);t('USER '+(i+1),157.2,y-6.7);t(String(i+6),165.2,y-6.7,2.3);frame(165.2,y-6.7,3.9,3.5)}b('ushift',158.1,14.4);t('SHIFT',158.1,7.4);frame(158.1,7.4,10,3.6);

 /* ---- pan and tilt ---- */
 box(150.5,-24.4,165.7,-5.7,-17.8);b('en4',158.1,-13.1,'amber',gu);on(tx('ENABLE',2.4,dk),158.1,-19.6,.4);on(tx('/CROP',2.4,dk),158.1,-22.5,.4);
 tri(119.6,-10.8,0);tri(119.6,-98.6,PI);tri(75.6,-54.6,PI/2);tri(163.8,-54.6,-PI/2);t('PAN',170.2,-54.5,2.8);t('TILT',119.6,-103.3,2.8);
 {const g=G([k.ring(41.2,39.7,1.6,m.RIM)],[k.ring(39.8,30,1.1,m.KN)],[lz([[30.4,1.1],[29.6,1.9],[27,2.6],[26,3.4],[25.4,2]],m.KN)],[k.cyl(27,1.2,m.RIM)]);for(const x of [-25,25])for(const y of [-25,25])put(g,G([k.cyl(3.9,.3,m.RIM)],[k.cyl(2.8,1.5,m.BLKS)],[k.cyl(1.4,.05,m.HOLE,{seg:6}),0,0,1.5]),x,y,1.1);on(g,119.6,-54.6,.3);
  const J=new T.Group;P.add(J);J.position.set(119.6,-54.6,.3);
  J.add(lz([[25.6,1.6],[25.2,3.6],[23.2,4.8],[21.4,5.4],[22.2,7],[21.8,9.2],[20.2,10.4],[21,12.4],[20.4,14.6],[18.6,15.8],[19.2,17.8],[18.4,20],[15,21.6],[.01,21.8]],mt('#08090a',{roughness:.7,envMapIntensity:.25}),.7));
  /* the grip leans 10 degrees away from you; s runs down from its top, d from its back to its front */
  const gr=new T.Group;P.add(gr);const th=10.2*PI/180;
  /* back edge of the top in the drawing: y -24.5, z 170; turned into the sloping panel's own axes */
  const wy=-24.5,wz=170-63.1;gr.position.set(119.6,wy*Math.cos(A)+wz*Math.sin(A),-wy*Math.sin(A)+wz*Math.cos(A));gr.rotation.x=-(th+A);
  const sec=(s,d0,d1,w)=>{const c=(d0+d1)/2,h=(d1-d0)/2,n=56;return Array.from({length:n},(_,i)=>{const a=i/n*2*PI,q=Math.cos(a),r=Math.sin(a),e=.62;return [Math.sign(q)*Math.abs(q)**e*w,-(c+Math.sign(r)*Math.abs(r)**e*h),-s]})};
  const GR=R.rough('#0e0f11','grip',{roughness:.55,metalness:.05,envMapIntensity:.35});GR.bumpScale=.0006;
  gr.add(skin([sec(97,5,30,14),sec(92,1,34,16.6),sec(86,0,39,17.4),sec(60,0,39,17.6),sec(20,0,39,17.6),sec(12,0,39,17.4),sec(5,.2,34.2,17.2),sec(-.6,.6,30.6,16.6),sec(-1.9,2,29,15.4),sec(-2.3,5,26,12.5)],GR,{ring:true,lim:.86,flip:true}));gr.add(fan([...sec(-2.3,5,26,12.5),sec(-2.3,5,26,12.5)[0]],[0,-15.5,2.5],GR));
  part('rstick',gr,{n:[0,-.6,.8],zoom:8});
  const ub=G([k.ext(sq(12.6,7.2,1.2),.8,m.RIM,.2)],[k.ext(sq(10.6,5.4,.9),1.2,m.KN,.4),0,0,.6]);ub.rotation.x=52*PI/180;part('stickbtn',put(gr,ub,0,-36.6,-5.2),{n:[0,-.79,.62],az:-.3,zoom:3.8});
  const q=k.ext(k.shape([[-24.7,0],[24.7,0],[24.2,5.8],[21.5,7.4],[14.5,6.1],[7,3.6],[0,2.6],[-7,3.4],[-14.5,4.9],[-21.5,7],[-24.4,5.2]]),11,m.KN,.6),rg=new T.Group;q.rotation.x=PI/2;put(rg,q,0,5.5,0);rg.add(k.ext(sq(51,13,2.5),.6,m.RIM,.2));const rw=new T.Group;rw.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0)));rw.add(rg);part('rrock',put(gr,rw,0,.1,-41.5),{n:[0,1,.1],az:.5,zoom:4.6});
  for(const x of [-6,6]){const h=G([k.ring(2.8,2,.3,m.RIM)],[k.cyl(2,.1,m.HOLE)]);h.rotation.x=-PI/2;put(gr,h,x,.05,-81)}}

 /* ---- rear: x as in the drawing, v = the drawing's height from the top of the grip ---- */
 {const X=new T.Group;X.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(-1,0,0),new T.Vector3(0,0,1),new T.Vector3(0,1,0)));X.position.set(0,115.6,0);M.add(X);
  const r=(o,x,v,z=0)=>put(X,o,-x,176.6-v,z),RP={n:[0,0,1],zoom:3.4},p=(id,o,x,v,q)=>part(id,r(o,x,v),{...RP,...q}),s=(q,x,v,h=2.5,o)=>r(tx(q,h,o),x,v,.05),strip=(q,x0,x1,v0,v1,top=170.6)=>{r(rect(x1-x0,v1-v0,.05,m.WHT),(x0+x1)/2,(v0+v1)/2);r(tx(q,2.7,{...dk}),(x0+x1)/2,(v0+v1)/2,.07);for(const x of [x0+.2,x1-.2])r(rect(.4,top-v1,.05,m.WHT),x,(v1+top)/2)};
  strip('POWER',140.4,167,120.2,124.2,142.4);strip('12 V ⎓ IN',140.4,167,143.6,147.4);strip('GPIO 2',14.5,74.5,131.4,135.4,148.4);strip('GPIO 1',14.5,74.5,149.1,153.1);strip('LAN',-18.7,7.6,143.9,147.8);strip('RS-422',-113.6,-56.8,143.9,147.8);strip('3G SDI',-147.2,-114.4,143.9,147.8);strip('USB 2.0',-164.2,-147.2,150.1,153.9);
  p('power',G([k.frame(21.4,15.4,1.6,1,1,m.RIM)],[rb(19.2,13.2,.6,.6,m.KN,.1)],(()=>{const o=G([rb(15,10.2,2,.5,m.KN,.3)]);o.rotation.y=.12;return [o,0,0,.6]})()),153.5,134.8);s('ON',160.6,125.8);
  p('dc',G([k.ext(sq(24.2,22.2,.8),1.6,mt('#8f9394',{metalness:.7,roughness:.45,envMapIntensity:.5}),.3)],[k.cyl(8.4,.1,m.HOLE),0,0,1.6],[k.ring(8.9,8.1,.9,m.BLKS),0,0,1.6],...[[3.8,-2],[0,-4],[1.8,2],[-2,4]].map(([x,z])=>[k.cyl(.95,3,GOLD,{seg:16}),x,z,1.6]),[screw(2.2,STEEL,.8),9,-8,1.7],[screw(2.2,STEEL,.8),-9,8,1.7]),153.5,159.5);
  {const g=G([k.cyl(20,.05,m.BODY)]),arc=(r0,r1,a0,a1)=>{const o=[];for(let i=0;i<=10;i++){const a=a0+(a1-a0)*i/10;o.push([Math.cos(a)*r1,Math.sin(a)*r1])}for(let i=10;i>=0;i--){const a=a0+(a1-a0)*i/10;o.push([Math.cos(a)*r0,Math.sin(a)*r0])}return k.ext(k.shape(o),.05,m.HOLE,0)};for(let i=0;i<6;i++){const a=(i*60+18)*PI/180;g.add(put(g,arc(14.9,19.3,a+.055,a+PI/3-.055),0,0,.06),put(g,arc(8.8,13.4,a+.3,a+PI/3+.12),0,0,.06))}p('fan',g,105,151.2,{zoom:4})}
  const bn=()=>{const o=bnc(true,13.6);o.traverse(q=>{if(q.isMesh&&q.material.metalness>.5&&q.material.color.r-q.material.color.b<.2)q.material=NB});return o},d25=()=>{const o=(a,h,q)=>rc([[-a,h,q],[-a+1.7,-h,q],[a-1.7,-h,q],[a,h,q]].reverse(),5),NK=mt('#8d9194',{metalness:.75,roughness:.35,envMapIntensity:.55}),g=G([k.ext(sq(41.6,10.6,.8),1,NK,.2)],[k.ext(k.shape(o(19.6,4.2,1.8)),5.4,NK,.3)],[k.ext(k.shape(o(18.8,3.6,1.5)),.3,m.KN,.05),0,0,5.3]);for(let i=0;i<25;i++)put(g,k.cyl(.62,.05,m.HOLE,{seg:14}),i<13?(i-6)*2.76:(i-18.5)*2.76,i<13?1.4:-1.4,5.65);for(const e of [-1,1])put(g,G([k.cyl(2.9,5,NK,{seg:6})],[k.cyl(1.5,.05,m.HOLE),0,0,5]),e*23.6,0,0);return g};p('gpio1',d25(),44.5,159.6);p('gpio2',d25(),44.5,142.1);
  p('lan',rj(19,13.8,true),-5.3,159);s('LINK',.6,150.4);s('ACT',-10.2,150.4);
  p('rs422',rj(15.6,13.6),-103.6,160.4);p('rs422',rj(15.6,13.6),-85.6,160.4);p('rs422',rj(15.6,13.6),-67.6,160.4);['1','2','3'].forEach((q,i)=>s(q,-103.6+18*i,150.4));s('Do not connect PoE',-75.4,141.6);s('请不要连接 PoE',-101,141.6,2);
  p('sdiin',bn(),-138.5,161);p('sdiout',bn(),-122.5,161);s('IN',-138.5,150.4);s('OUT',-122.5,150.4);r(screw(2.6,m.BLKS,.8),-130.5,157);
  p('gnd',G([k.cyl(5,.6,NI)],[screw(4.4,NI,2),0,0,.6]),-130.5,138.6);s('SIGNAL',-119.6,128.7,2.2);s('GND',-122,131.8,2.2);{const g=new T.Group;for(const [w,y] of [[5,1],[3.2,0],[1.5,-1]])put(g,rect(w,.4,.05,m.WHT),0,y);put(g,rect(.4,3,.05,m.WHT),0,2.4);r(g,-130.5,130.6,.03)}
  r(G([k.ext(sq(16,12.2,3.4),.12,m.EDGE,.03)],[k.ext(sq(12.4,8.6,1.6),.16,m.RIM,.03)],[k.ext(sq(7.4,3.2,.9),.2,m.HOLE,.02)]),-155.6,138.6);
  p('usbc',G([k.ext(sq(9.6,3.8,1.8),1,NI,.2)],[k.ext(sq(8.4,2.6,1.25),1.05,m.HOLE,.01)],[rect(6.4,.7,1.12,m.BLKS)]),-155.6,163.7);r(G([k.ring(1.1,.6,.12,m.EDGE)],[k.cyl(.6,.1,m.HOLE)]),-155.6,157.2);
  for(const x of [-60,60])r(screw(2.9,m.BLKS,1),x,116.4)}
 const px=(x,y,z)=>[x/28,z/28-2,-y/28];return {px}};
window.RP200_VIEWS={hero:{n:'Whole unit',az:-17,el:42,d:21.5,t:[0,.1,0]},top:{n:'Panel',az:0,el:76,d:18.5,t:[0,0,0]},left:{n:'Left controls',az:-8,el:60,d:9.5,t:[-4.3,.3,.4]},right:{n:'Joystick and menus',az:14,el:52,d:11,t:[3.7,1,.2]},side:{n:'Side',az:-90,el:5,d:17,t:[0,.8,0]},rear:{n:'Rear',az:180,el:10,d:22,t:[0,.7,0]}};
