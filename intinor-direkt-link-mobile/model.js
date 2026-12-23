/* 3D model of the Intinor Direkt link mobile. 1 mm = 0.033 units. Size 240 x 160 x 90 mm with the battery plate (data sheet).
   Positions are measured in Intinor's product photos: front and rear straight on, the two sides from angled photos with a fitted camera. */
window.IL_BUILD=k=>{
 const T=THREE,mm=.033,q=2.743,b=BM(k,mm/q),W=216,D=160,H=83,XB=-11,zF=D/2,xS=W/2;   /* W = body without the battery plate; XB centres the whole */
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString();
 const body=b.body('#17191b',{roughness:.62}),panel=b.body('#121416',{roughness:.65}),alu=k.mat('#0f1112',{metalness:.45,roughness:.36,envMapIntensity:.55}),blk=b.body('#0d0f10',{roughness:.5}),dark=b.black(),chrome=k.mat('#9c9f9e',{metalness:1,roughness:.24,envMapIntensity:.62}),gold=k.mat('#dcae45',{metalness:.85,roughness:.27,envMapIntensity:.9}),brush=k.mat('#8f8f8a',{metalness:1,roughness:.4,envMapIntensity:.55});
 const put=(f,o,x,y,z=0)=>k.put(f,o,x*mm,y*mm,z*mm),box=(w,h,d,m)=>k.box(w*mm,h*mm,d*mm,m),rb=(w,h,d,r,m,v=.3)=>k.rbox(w*mm,h*mm,d*mm,r*mm,m,v*mm),cyl=(r,h,m,o={})=>k.cyl(r*mm,h*mm,m,{...o,...(o.top!=null?{top:o.top*mm}:{})}),ring=(a,c,h,m)=>k.ring(a*mm,c*mm,h*mm,m);
 const poly=(P,R)=>{const n=P.length,s=new T.Path;P.forEach((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],r=p[2]??R,u=(v)=>{const L=Math.hypot(v[0]-p[0],v[1]-p[1]);return[(p[0]+(v[0]-p[0])/L*r)*mm,(p[1]+(v[1]-p[1])/L*r)*mm]},A=u(a),C=u(c);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0]*mm,p[1]*mm,...C)});s.closePath();return s};
 const wall=(w,h,d,holes,m=body)=>{const s=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*mm)));holes.forEach(p=>s.holes.push(p));return k.ext(s,d*mm,m,.35*mm)};
 const lathe=(p,m,n=32)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*mm,z*mm)),n);g.rotateX(Math.PI/2);m=typeof m=='string'?k.mat(m):m.clone();m.side=T.DoubleSide;return k.mesh(g,m)};
 const hex=(r,h,m,a=0)=>{const g=new T.CylinderGeometry(r*mm,r*mm,h*mm,6);g.rotateX(Math.PI/2);g.rotateZ(a);g.translate(0,0,h/2*mm);return k.mesh(g,m)};
 const txt=(f,t,x,y,h=3,z=.2,o={})=>put(f,k.text(t,{h:h*mm,color:'#eef1f1',w:600,...o}),x,y,z);
 const sma=()=>{const g=new T.Group;g.add(cyl(4.9,.9,gold));put(g,hex(4.7,2,gold,.2),0,0,.8);put(g,lathe([[3.1,0],[3.1,.8],[2.85,1],[3.1,1.4],[2.85,1.8],[3.1,2.2],[2.85,2.6],[3.1,3],[2.85,3.4],[3.1,3.8],[3.1,6.6],[2.4,6.8],[2.4,5.6]],gold,36),0,0,2.6);put(g,cyl(2.4,.3,k.mat('#e9e4d2',{roughness:.6,envMapIntensity:.3})),0,0,8);put(g,cyl(.62,.1,gold),0,0,8.3);put(g,cyl(.35,.06,dark),0,0,8.41);return g};
 const mini=()=>{const g=new T.Group;g.add(lathe([[3.75,0],[3.75,.7],[2.9,.8]],chrome));put(g,lathe([[2.65,0],[2.65,3],[2.35,3.2],[2.35,3.9],[2.6,4.2],[2.6,5.6],[2.05,5.8],[1.95,2.2]],gold),0,0,.6);put(g,cyl(1.95,.2,k.mat('#8b6a22',{roughness:.6})),0,0,2.6);put(g,lathe([[.95,0],[.95,2],[.45,2],[.45,1]],gold,16),0,0,2.7);return g};
 const root=k.group(null,XB*mm,0,0),F=k.face(root,'left',0,0,zF*mm),R=k.face(root,'right',0,0,-zF*mm),A=k.face(root,'rear',xS*mm,0,0),P=k.face(root,'front',-xS*mm,0,0),U=k.face(root,'top',0,H/2*mm,0),B=k.face(root,'bottom',0,-H/2*mm,0);
 const fx=X=>(X-863.5)*.1265,fy=Y=>H/2-(Y-95)*.1265,rx=X=>(X-942)*.1265,ry=Y=>H/2-(Y-110)*.1284,ax=x=>x-80,ty=t=>H/2-t;
 const con=(f,i,o,x,y,z,zoom=4.6)=>{put(f,o,x,y,z);k.part(i,o,{zoom})},ink=k.mat('#e9ecec',{roughness:.8,envMapIntensity:.15});
 const screw=(r=2.7,m)=>{const g=new T.Group;g.add(lathe([[r,0],[r,.35],[r*.45,.45],[r*.45,.1]],m||k.mat('#3d3f41',{metalness:.7,roughness:.45,envMapIntensity:.5}),26));put(g,hex(r*.45,.12,dark),0,0,0);return g};
 /* ---------- body: sheet metal with a recessed lid and a rear panel set inside the shell ---------- */
 const Gb=new T.Group;root.add(Gb);
 k.put(Gb,rb(W,H,D-.3,1.8,body,.5),0,0,(-D/2+.3)*mm);
 put(U,box(203,136,.3,dark),0,0,-.05);
 for(const x of [-92,-31,31,92])put(U,screw(),x,-74.5,0);
 for(const x of [-104.3,104.3])for(const y of [-37,37])put(U,screw(),x,y,0);
 for(const x of [-xS+.6,xS-.6])for(const y of [-1,1])put(R,box(3,.7,.25,dark),x-Math.sign(x)*1.2,y*(H/2-4),-.1);
 for(const x of [293,1312])for(const z of [-56,56])put(B,lathe([[7.7,0],[7.7,1],[7.2,3.3],[0,3.3]],blk,40),fx(x+61),z,0);
 k.part('housing',Gb,{zoom:12});
 /* heat sink: 32 fins along the width with rounded ends and ribbed faces */
 {const g=new T.Group,n=32,fw=189.5,fd=133,pitch=(fd-1.2)/(n-1),h=9,sh=k.shape([[-fw/2,0],[fw/2,0],[fw/2,h-5],[fw/2-.7,h-2.8],[fw/2-2.3,h-.9],[fw/2-5,h],[-fw/2+5,h],[-fw/2+2.3,h-.9],[-fw/2+.7,h-2.8],[-fw/2,h-5]].map(p=>p.map(v=>v*mm))),fin=new T.ExtrudeGeometry(sh,{depth:1.2*mm,bevelEnabled:true,bevelSize:.12*mm,bevelThickness:.12*mm,bevelSegments:1}),l=[],r=[],rib=new T.CylinderGeometry(.5*mm,.5*mm,(fw-.5)*mm,6);rib.rotateZ(Math.PI/2);
  for(let i=0;i<n;i++){const z=(-fd/2+i*pitch)*mm;l.push([fin,0,0,z]);for(let j=0;j<3;j++)for(const s of [0,1.2])r.push([rib,0,(1.4+j*1.9)*mm,z+s*mm])}
  g.add(b.merge(l,alu));g.add(b.merge(r,alu));k.put(g,box(fw,.8,fd,alu),0,.4*mm,0);k.put(root,g,0,(H/2-1.2)*mm,0);k.part('heatsink',g,{zoom:12,el:.6})}
 /* ---------- front ---------- */
 for(const [X,Y,c] of [[460,478,'#23d67c'],[930,325,'#cfeaff'],[1445,478,'#ff3b1e']]){const g=rb(4.6,4.6,.4,.6,new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}),.1);put(F,g,fx(X),fy(Y),.05);k.part('lights',g,{zoom:6})}
 {const g=new T.Group;g.add(rb(79.5,13.3,1.5,1.2,body,.3));for(const X of [968,1469])put(g,screw(),(X-1219)*.1265,0,1.5);txt(g,'3G/4G\nSIM',0,0,3.2,1.62);con(F,'simfront',g,fx(1219),fy(692.5),0,6)}
 /* ---------- rear ---------- */
 const RP=new T.Group;put(R,RP,0,0,0);RP.add(rb(W-3,H-3,.3,1,body,.1));
 const rt=(t,X,Y,h=3.3,o)=>txt(R,t,rx(X),ry(Y),h*1.16,.42,o);
 /* vents: hexagon holes in the measured fields, with the blank areas around sockets and labels */
 {const l=[],p=1.93,R0=.86,hx=new T.CircleGeometry(R0*mm,6);hx.rotateZ(Math.PI/6);
  const inn=(X,Y)=>(X>240&&X<1032&&Y>150&&Y<425)||(X>122&&X<226&&Y>346&&Y<425),cut=(X,Y)=>(X>262&&X<553&&Y>186&&Y<264)||(X>318&&X<492&&Y>132&&Y<186)||(X>236&&X<575&&Y>264&&Y<346&&!(X>560))||(X>236&&X<398&&Y>=340)||(X>427&&X<575&&Y>=340)||(X>226&&X<240);
  for(let j=0,Y=156;Y<424;Y+=p*.866/.1284,j++)for(let X=128+(j%2)*p/.2530;X<1030;X+=p/.1265)if(inn(X,Y)&&!cut(X,Y))l.push([hx,rx(X)*mm,ry(Y)*mm,0]);
  const m=b.merge(l,b.body('#020303'));m.castShadow=false;put(R,m,0,0,.36)}
 for(const [X,Y] of [[175,297],[1690,300]]){con(R,'wifi',sma(),rx(X),ry(Y),.3);rt('Wifi\nant.',X,X<900?193:190,3.4)}
 con(R,'gps',sma(),rx(1105),ry(297),.3);rt('GPS\nant.',1093,190,3.4);
 {const g=new T.Group,pl=k.mat('#e8e4d6',{roughness:.55,envMapIntensity:.3}),w=22.5,h=7.6;const sh=k.shape([[-w/2,h/2],[-w/2+.8,-h/2],[w/2-.8,-h/2],[w/2,h/2]].map(p=>p.map(v=>v*mm)));g.add(rb(38,9.6,.6,1.4,chrome,.1));put(g,k.ext(sh,3.4*mm,chrome,.4*mm),0,0,.3);const s2=k.shape([[-w/2+1,h/2-.9],[-w/2+1.6,-h/2+.9],[w/2-1.6,-h/2+.9],[w/2-1,h/2-.9]].map(p=>p.map(v=>v*mm)));put(g,k.ext(s2,.4*mm,pl,0),0,0,3.8);const l=[];for(let i=0;i<8;i++)for(let j=0;j<3;j++)l.push([b.bx(1.05*q,1.05*q,.2*q),(-8.6+i*1.9)*mm,(1.9-j*1.9)*mm,0]);for(const [x,y] of [[7,1.4],[9.1,1.4],[7,-1.4],[9.1,-1.4]])l.push([b.bx(1*q,1*q,.2*q),x*mm,y*mm,0]);l.push([b.bx(4.6*q,.45*q,.2*q),8.05*mm,0,0]);l.push([b.bx(.45*q,4.6*q,.2*q),8.05*mm,0,0]);put(g,b.merge(l,dark),0,0,4.25);
  for(const x of [-15.5,15.5]){const n=new T.Group;n.add(hex(2.9,3.2,chrome,.2));put(n,lathe([[1.9,0],[1.9,.5],[1.3,.6],[1.3,-1]],chrome,20),0,0,3.2);put(n,cyl(1.3,.1,dark),0,0,3.2);put(g,n,x,0,.5)}con(R,'dvi',g,rx(408),ry(225),.3);rt('DVI out',404,159,3.4)}
 const port=(pts,m,tongue)=>{const g=new T.Group,z=e=>k.shape(pts.map(p=>[p[0]*mm+(e?Math.sign(p[0])*e*mm:0),p[1]*mm+(e?Math.sign(p[1])*e*mm:0)])),o=z(.65);o.holes.push(new T.Path(z(0).getPoints()));g.add(k.ext(o,.7*mm,m,0));put(g,k.mesh(new T.ShapeGeometry(z(0)),dark),0,0,.06);put(g,box(tongue[0],tongue[1],.7,b.body('#23272a',{roughness:.6})),0,tongue[2],.1);return g},hdm=()=>port([[-7,2.4],[-7,-.6],[-5.4,-2.4],[5.4,-2.4],[7,-.6],[7,2.4]].reverse(),k.mat('#77736a',{metalness:.9,roughness:.35,envMapIntensity:.55}),[10.6,1.1,.5]);
 con(R,'dp',port([[-8,-2.4],[8,-2.4],[8,2.4],[-6,2.4],[-8,.6]],k.mat('#77736a',{metalness:.9,roughness:.35,envMapIntensity:.55}),[12.4,1.1,-.4]),rx(325),ry(390),.3);rt('DP out',318,335,3.3);
 con(R,'hdmiout',hdm(),rx(500),ry(392),.3);rt('HDMI out',518,335,3.3);
 {const mt=k.mat('#b9b6ae',{metalness:.9,roughness:.3,envMapIntensity:.6}),bl=k.mat(dim('#1463c4',.3),{roughness:.6,envMapIntensity:.25}),usb=()=>{const g=new T.Group;g.add(box(13.2,5.7,.3,dark));put(g,box(11.6,2.5,.9,bl),0,.7,.3);put(g,box(11.6,.35,.5,mt),0,-1.2,.3);return g};
  for(const [X,n,i] of [[1321,'IP1','ip1'],[1488,'IP2','ip2']]){const f=new T.Group;put(f,rb(16.6,28.4,.9,.5,mt,.15),0,0,0);put(R,f,rx(X),ry(302),.2);k.part('usb',f,{zoom:5});
   const j=b.rj45(15.4*q,13*q);put(R,j,rx(X+3),ry(240),.95);k.part(i,j,{zoom:4.6});if(i=='ip2'){const c=rb(11.8,10.2,1.2,.4,b.body('#0c0e0f',{roughness:.5}),.2);put(R,c,rx(X+1),ry(247),3.0);k.part('ip2',c,{zoom:4.6})}
   for(const Y of [323,388])con(R,'usb',usb(),rx(X),ry(Y),1.12,5);rt(n,X,160,3.5)}rt('USB',1197,347,3.5)}
 [135,210,285,360,435,510,586,662].forEach((X,i)=>{con(R,'ant',mini(),rx(X),ry(528),.3,5.4);rt((i>>1)+1+(i%2?'a':'m'),X+4,470,3.3)});rt('3G/4G  ant.',828,527,3.3);
 {const br=k.mat('#b9ab86',{metalness:.8,roughness:.35});[[377,657,1,1],[782,660,1,2],[439,685,-1,3],[722,687,-1,4]].forEach(([X,Y,e,n])=>{const g=new T.Group;g.add(rb(18.6,1.7,.5,.4,b.body('#050606',{roughness:.5}),.1));put(g,box(17.2,.45,.12,b.body('#33373a',{roughness:.6})),0,.1,.5);put(g,box(1.3,1.2,.5,br),e*8.4,0,.25);con(R,'sim',g,rx(X),ry(Y),.3,5.4)});for(const [n,X,Y] of [[1,273,655],[2,887,657],[3,337,694],[4,828,694]])rt(String(n),X,Y,3.4);rt('3G/4G\nSIM',580,675,3.4);
  /* printed drawing of the card directions */
  const g=new T.Group,ol=(x,y,w,h)=>{const f=k.frame(w*mm,h*mm,.05*mm,.28*mm,.05*mm,ink);put(g,f,rx(x),ry(y),.03)};ol(1008,645,14,1.5);ol(1052,665,14,1.5);ol(1238,645,14,1.5);ol(1188,665,14,1.5);
  const card=(X,Y,f)=>{const c=k.mesh(new T.ShapeGeometry(k.shape([[-2.9,2.3],[2.9,2.3],[2.9,1.1],[1.7,-2.3],[-1.7,-2.3],[-2.9,1.1]].map(p=>[p[0]*mm,p[1]*f*mm]))),ink);c.material=c.material.clone();c.material.side=T.DoubleSide;put(g,c,rx(X),ry(Y),.05);for(const s of [-1,1])put(g,box(.7,1.9,.03,dark),rx(X)+s*.8,ry(Y),.07)};card(1004,604,1);card(1236,602,1);card(1048,705,-1);card(1192,705,-1);put(R,g,0,0,.35)}
 for(const [X,n] of [[1398,1],[1512,2]]){const h=hdm();h.rotation.z=Math.PI/2;const g=new T.Group;g.add(h);for(const Y of [493,697])put(g,screw(2.4),0,(595-Y)*.1284,0);con(R,'hdmiin',g,rx(X),ry(595),.3,5);rt(String(n),X-46,472,3.5)}
 {const v=k.text('HDMI in',{h:3.5*mm,color:'#eef1f1',w:600});v.rotation.z=Math.PI/2;put(R,v,rx(1452),ry(592),.42);const u=k.text('SDI in',{h:3.5*mm,color:'#eef1f1',w:600});u.rotation.z=Math.PI/2;put(R,u,rx(1594),ry(572),.42);rt('1',1597,492,3.5);rt('2',1594,680,3.5)}
 for(const Y of [500,670])con(R,'sdi',b.bncs([[0,0]],1),rx(1690),ry(Y),.3);
 /* ---------- side with power: x = mm from the rear, t = mm from the top ---------- */
 for(const t of [10.5,73]){put(P,cyl(1.9,3.4,blk),ax(4),ty(t),0);put(A,cyl(1.9,3.4,blk),ax(156),ty(t),0)}
 put(P,box(.45,80,.06,ink),ax(75),ty(43),.02);const pt=(t,x,y=42.5)=>txt(P,t,ax(x),ty(y),2.9,.12);
 {const g=new T.Group;g.add(lathe([[4.1,0],[4.1,4.6],[3.7,5]],chrome,40));const t=[];for(let i=0;i<30;i++){const c=b.bx(.9,.9,4.6*q,0,4.15*q,0);c.rotateZ(i/30*Math.PI*2);t.push([c])}g.add(b.merge(t,chrome));put(g,lathe([[3.7,0],[1.9,0],[1.75,-.4]],chrome,40),0,0,5);put(g,cyl(1.8,.1,dark),0,0,4.7);con(P,'ifb',g,ax(37),ty(22),0);pt('IFB',37)}
 {const ni=k.mat('#b3aea2',{metalness:1,roughness:.3,envMapIntensity:.6}),g=new T.Group;g.add(hex(9.4,2.6,ni,.1));put(g,lathe([[7.4,0],[7.4,1],[6.6,1.4],[6.6,2.4],[7.4,2.8],[7.4,15],[6.9,15.6],[5.7,15.6],[5.5,9]],ni,48),0,0,2.6);put(g,cyl(5.6,.4,b.body('#0f1112')),0,0,12);put(g,lathe([[3.9,0],[3.9,3.2],[3.5,3.6],[0,3.6]],b.body('#15181a',{roughness:.5}),32),0,0,12.2);con(P,'tally',g,ax(62),ty(22),0,5);pt('4-wire\nTally',62)}
 {const g=new T.Group;g.add(rb(26,26,8,2.6,body,.5));for(const [x,y] of [[-10,10],[10,10],[-10,-10],[10,-10]])put(g,screw(1.7),x,y,8);put(g,lathe([[11.4,0],[11.4,8.6],[11,9.2],[9,9.2],[8.7,8.6],[8.7,-7]],b.body('#141719',{roughness:.45}),56),0,0,8);put(g,cyl(8.7,.2,dark),0,0,8.1);for(const [x,y] of [[-3.6,3.6],[3.6,3.6],[-3.6,-3.6],[3.6,-3.6]])put(g,lathe([[1.1,0],[1.1,5],[.7,5.7],[0,5.8]],gold,16),x,y,8.2);con(P,'dc',g,ax(93.5),ty(21),0,5.4);pt('Power\nCharge',93.5)}
 {const g=new T.Group;g.add(lathe([[12.25,0],[12.25,1],[11.4,2.2],[9.2,2.5],[8.9,1.7]],brush,64));put(g,lathe([[8.75,0],[8.75,1.5],[8.2,1.9],[0,1.9]],brush,64),0,0,.3);con(P,'power',g,ax(129),ty(21),0,5);pt('On / Off',129)}
 /* ---------- battery plate: d = mm from the front, t = mm from the top, both from the angled photo ---------- */
 {const g=new T.Group,pl=b.body('#191b1d',{roughness:.6}),px=d=>d-80,at=(o,d,t,z)=>put(g,o,px(d),ty(t),z),slab=(d1,d2,t1,t2,h,m=pl,r=1.2)=>rb(d2-d1,t2-t1,h,r,m,.4),add=(d1,d2,t1,t2,z,h,r,m)=>at(slab(d1,d2,t1,t2,h,m,r),(d1+d2)/2,(t1+t2)/2,z);
  add(7,147,2.7,79,.4,12.9,3);add(7,35,21,61,13,9.5,1.5);add(29,120,9,72,13,3,1);
  /* narrow key hooks above and below, and the two holders in the middle */
  add(36,56,.2,3.4,12,11.5,.8);add(43,57,70.6,74.4,12,11.5,.8);
  const L=(d1,d2,t1,t2,up)=>{add(d1,d2,t1,t2,15.9,7.6,.6);add(d1-6,d1+3,up?t2-1:t1-1.4,up?t2+7:t1+1.4,15.9,7.6,.5)};L(62,86,16.5,20.5,1);L(72,92,46,49,0);
  add(74,79,40.5,43.2,15.9,2.4,.6,chrome);
  for(const [d,t] of [[26,8],[29,77],[129,7.5],[134,77]]){const s=new T.Group;s.add(cyl(2.4,.12,dark));put(s,cyl(1.4,.2,k.mat('#4a4d50',{metalness:.8,roughness:.4})),0,-.3,.05);at(s,d,t<20?t+2:t-2,13.25)}
  for(const t of [18.5,70])at(lathe([[3,0],[3,2.4],[2.4,3.8],[1.2,4.6],[0,4.8]],blk,28),22,t,13.2);
  for(const [d,t] of [[76,24],[78,55]])at(screw(2.2),d,t,15.95);
  k.part('battery',g,{zoom:7.6});A.add(g);
  const v=new T.Group;const st=rb(7,22,2.8,.5,blk,.2);put(v,st,0,0,0);const hd=rb(16,4.6,8,1.6,blk,.8);put(v,hd,2,12,-1.6);put(A,v,px(100),ty(1.5),10.5);k.part('latch',v,{zoom:5})}
};
