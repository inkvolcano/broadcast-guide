/* 3D model of the Intinor Direkt link compact. 1 mm = 0.04 units. Size 187 x 130 x 72 mm (data sheet).
   Positions are measured in Intinor's product photos: front and rear straight on, the two sides from angled photos that were straightened. */
window.IC_BUILD=k=>{
 const T=THREE,mm=.04,q=2.743,b=BM(k,mm/q),W=187,D=130,H=53,Y0=4.5,zF=D/2,xS=W/2,PN=5;   /* H body, feet 8 below, fins 11 above; PN depth of the side panels */
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString();
 const body=b.body('#17191b',{roughness:.62}),panel=b.body('#121416',{roughness:.65}),alu=k.mat('#0f1112',{metalness:.45,roughness:.36,envMapIntensity:.55}),blk=b.body('#0d0f10',{roughness:.5}),dark=b.black(),chrome=k.mat('#9c9f9e',{metalness:1,roughness:.24,envMapIntensity:.62}),gold=k.mat('#dcae45',{metalness:.85,roughness:.27,envMapIntensity:.9}),brush=k.mat('#8f8f8a',{metalness:1,roughness:.4,envMapIntensity:.55});
 const put=(f,o,x,y,z=0)=>k.put(f,o,x*mm,y*mm,z*mm),box=(w,h,d,m)=>k.box(w*mm,h*mm,d*mm,m),rb=(w,h,d,r,m,v=.3)=>k.rbox(w*mm,h*mm,d*mm,r*mm,m,v*mm),cyl=(r,h,m,o={})=>k.cyl(r*mm,h*mm,m,{...o,...(o.top!=null?{top:o.top*mm}:{})}),ring=(a,c,h,m)=>k.ring(a*mm,c*mm,h*mm,m);
 const poly=(P,R)=>{const n=P.length,s=new T.Path;P.forEach((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],r=p[2]??R,u=(v)=>{const L=Math.hypot(v[0]-p[0],v[1]-p[1]);return[(p[0]+(v[0]-p[0])/L*r)*mm,(p[1]+(v[1]-p[1])/L*r)*mm]},A=u(a),C=u(c);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0]*mm,p[1]*mm,...C)});s.closePath();return s};
 const wall=(w,h,d,holes,m=body)=>{const s=k.shape([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(p=>p.map(v=>v*mm)));holes.forEach(p=>s.holes.push(p));return k.ext(s,d*mm,m,.35*mm)};
 const lathe=(p,m,n=32)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*mm,z*mm)),n);g.rotateX(Math.PI/2);m=typeof m=='string'?k.mat(m):m.clone();m.side=T.DoubleSide;return k.mesh(g,m)};
 const hex=(r,h,m,a=0)=>{const g=new T.CylinderGeometry(r*mm,r*mm,h*mm,6);g.rotateX(Math.PI/2);g.rotateZ(a);g.translate(0,0,h/2*mm);return k.mesh(g,m)};
 const txt=(f,t,x,y,h=3,z=.2,o={})=>put(f,k.text(t,{h:h*mm,color:'#eef1f1',w:600,...o}),x,y,z);
 const root=k.group(null,0,Y0*mm,0),F=k.face(root,'left',0,0,zF*mm),R=k.face(root,'right',0,0,-zF*mm),A=k.face(root,'rear',xS*mm,0,0),P=k.face(root,'front',-xS*mm,0,0),U=k.face(root,'top',0,H/2*mm,0),B=k.face(root,'bottom',0,-H/2*mm,0);
 /* ---------- body ---------- */
 const Gb=new T.Group;root.add(Gb);
 for(const x of [-1,1])for(const z of [-1,1]){const sh=new T.Shape;sh.moveTo(0,0);sh.lineTo(5*mm,0);sh.absarc(0,0,5*mm,0,Math.PI/2);const e=new T.ExtrudeGeometry(sh,{depth:H*mm,bevelEnabled:false,curveSegments:16});e.translate(0,0,-H/2*mm);e.rotateX(-Math.PI/2);const c=k.mesh(e,body);c.rotation.y={'11':-Math.PI/2,'1-1':0,'-1-1':Math.PI/2,'-11':Math.PI}[''+x+z];k.put(Gb,c,x*(xS-5)*mm,0,z*(zF-5)*mm)}
 const core=k.box((W-2*PN-.6)*mm,(H-1.6)*mm,(D-3.6)*mm,panel);Gb.add(core);
 const fx=X=>(X-5)/7.66-xS,fy=Y=>H/2-(Y-145)/7.87;
 put(F,wall(W-10,H,1.6,[poly([[fx(55),fy(493)],[fx(1390),fy(493)],[fx(1390),fy(210)],[fx(55),fy(210)]],3.4)]),0,0,-1.6);
 const rx=X=>(X-160)/9.25-xS,ry=Y=>H/2-(Y-165)/9.43;
 const simP=[[222,210],[655,210],[690,262],[655,330],[222,330]],mainP=[[222,350],[640,350],[705,290],[745,243],[1825,243],[1825,590],[222,590]],pt=(l,r)=>poly(l.map(p=>[rx(p[0]),ry(p[1])]).reverse(),r);
 put(R,wall(W-10,H,1.2,[pt(simP,3),pt(mainP,3.2)]),0,0,-1.2);
 const win=()=>poly([[-59,-19],[59,-19],[59,18],[-59,18]],4);
 for(const S of [A,P])put(S,wall(D-10,H,PN,[win()]),0,0,-PN);
 /* lid in the rim, with its seam, and the round-head screws */
 put(U,rb(W-3.4,D-3.4,.4,4,dark,0),0,0,-.1);put(U,rb(W-4.4,D-4.4,.9,3.6,k.mat('#141617',{metalness:.3,roughness:.4,envMapIntensity:.5}),.2),0,0,0);
 const button=()=>{const g=new T.Group;g.add(lathe([[2.75,0],[2.7,.6],[2.2,1.4],[1.5,1.75],[1.35,1.75],[1.35,.9],[0,.9]],k.mat('#4b4744',{metalness:.9,roughness:.28,envMapIntensity:.8}),28));return g};
 for(const x of [-88,0,88])for(const z of [-59.6,59.6]){put(U,button(),x,z,.8);put(B,button(),x,z,0)}
 k.part('housing',Gb,{zoom:11});
 /* heat sink: 24 fins, rounded at the ends, with ribs on both faces */
 {const g=new T.Group,n=24,fw=170,fd=112,pitch=(fd-1)/(n-1),h=10.6,sh=k.shape([[-fw/2,0],[fw/2,0],[fw/2,h-4],[fw/2-.6,h-2.2],[fw/2-1.8,h-.8],[fw/2-3.6,h],[-fw/2+3.6,h],[-fw/2+1.8,h-.8],[-fw/2+.6,h-2.2],[-fw/2,h-4]].map(p=>p.map(v=>v*mm))),fin=new T.ExtrudeGeometry(sh,{depth:1*mm,bevelEnabled:true,bevelSize:.12*mm,bevelThickness:.12*mm,bevelSegments:1}),l=[],r=[];
  const rib=new T.CylinderGeometry(.42*mm,.42*mm,(fw-.4)*mm,6);rib.rotateZ(Math.PI/2);
  for(let i=0;i<n;i++){const z=(-fd/2+i*pitch)*mm;l.push([fin,0,0,z]);for(let j=0;j<4;j++)for(const s of [0,1])r.push([rib,0,(1.4+j*1.9)*mm,z+s*mm])}
  g.add(b.merge(l,alu));g.add(b.merge(r,alu));const base=k.box(fw*mm,.8*mm,fd*mm,alu);k.put(g,base,0,.4*mm,0);k.put(root,g,0,(H/2+.8)*mm,0);k.part('heatsink',g,{zoom:10,el:.6})}
 for(const x of [-51.5,51.5])for(const z of [-47,47]){const g=new T.Group;g.add(lathe([[8.6,0],[8.6,.7],[0,.7]],'#6d6a63'));put(g,lathe([[10.6,0],[10.6,2.2],[10.2,3],[8.6,7.3],[5,7.3],[4.6,5],[0,5]],blk,40),0,0,.7);put(B,g,x,z,0)}
 /* ---------- front ---------- */
 for(const [X,Y,c] of [[174,425,'#19d69a'],[667,274,'#38b6f2'],[1215,425,'#ff3b1e']]){const g=new T.Group;g.add(rb(4.3,4.3,.35,.6,new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}),.1));put(F,g,fx(X),fy(Y),-1.75);k.part('lights',g,{zoom:6})}
 {const g=new T.Group,Y=k.mat(dim('#f6d512',.45),{roughness:.9,envMapIntensity:.1}),Bl=k.mat(dim('#1457bd',.45),{roughness:.9,envMapIntensity:.1});g.add(box(4,18,.5,Bl));put(g,box(4.05,3,.5,Y),0,1.6,.06);put(g,box(1.2,18,.5,Y),1.4,0,.06);put(F,g,fx(1390),fy(357),-.4)}
 /* ---------- rear ---------- */
 const con=(f,i,o,x,y,z,zoom=4.2)=>{put(f,o,x,y,z);k.part(i,o,{zoom})},zr=-1.1;
 const sma=()=>{const g=new T.Group;g.add(cyl(4.9,.9,gold));put(g,hex(4.7,2,gold,.2),0,0,.8);put(g,lathe([[3.1,0],[3.1,.8],[2.85,1],[3.1,1.4],[2.85,1.8],[3.1,2.2],[2.85,2.6],[3.1,3],[2.85,3.4],[3.1,3.8],[3.1,6.6],[2.4,6.8],[2.4,5.6]],gold,36),0,0,2.6);put(g,cyl(2.4,.3,k.mat('#e9e4d2',{roughness:.6,envMapIntensity:.3})),0,0,8);put(g,cyl(.62,.1,gold),0,0,8.3);put(g,cyl(.35,.06,dark),0,0,8.41);return g};
 for(const X of [345,1571]){con(R,'wifi',sma(),rx(X),ry(520),zr);txt(R,'WIFI',rx(X),ry(446),3.2,zr+.3)}
 {const g=new T.Group;g.add(lathe([[11.35,0],[11.35,1],[10.6,2.1],[8.1,2.4],[7.9,1.6]],brush,64));put(g,lathe([[7.75,0],[7.75,1.5],[7.3,1.9],[0,1.9]],brush,64),0,0,.3);con(R,'power',g,rx(557),ry(467),zr,4.6);txt(R,'ON/OFF',rx(557),ry(631),3.2,.2)}
 for(const [X,n] of [[777,'SDI 1'],[961,'SDI 2']]){con(R,'sdi',b.bncs([[0,0]],.92),rx(X),ry(505),zr);txt(R,n,rx(X),ry(407),3.3,zr+.3)}
 const mini=()=>{const g=new T.Group;g.add(lathe([[3.75,0],[3.75,.7],[2.9,.8]],chrome));put(g,lathe([[2.65,0],[2.65,3],[2.35,3.2],[2.35,3.9],[2.6,4.2],[2.6,5.6],[2.05,5.8],[1.95,2.2]],gold),0,0,.6);put(g,cyl(1.95,.2,k.mat('#8b6a22',{roughness:.6})),0,0,2.6);put(g,lathe([[.95,0],[.95,2],[.45,2],[.45,1]],gold,16),0,0,2.7);return g};
 for(const [X,n] of [[1115,'1M'],[1213,'1A'],[1310,'2M'],[1409,'2A']]){con(R,'ant',mini(),rx(X),ry(523),zr);txt(R,n,rx(X),ry(447),3.2,zr+.3)}
 {const g=new T.Group,kn=new T.Group;kn.add(lathe([[6.1,0],[6.1,4.4],[5.6,4.9],[0,4.9]],k.mat('#6e7072',{metalness:.9,roughness:.34,envMapIntensity:.6}),60));const t=[];for(let i=0;i<64;i++){const c=b.bx(.7,.9,4.2*q,0,6.15*q,.1*q);c.rotateZ(i/64*Math.PI*2);t.push([c])}kn.add(b.merge(t,k.mat('#4c4e50',{metalness:.9,roughness:.4,envMapIntensity:.5})));put(g,kn,rx(630),ry(275));txt(g,'SIM-CARDS',rx(450),ry(272),3,.4);const f=rb(43,10.6,.25,2.4,body,.05);put(g,f,rx(425),ry(270),0);put(R,g,0,0,zr+.05);k.part('sim',g,{zoom:5,at:[rx(630)*mm,ry(275)*mm,.2]})}
 /* ---------- side with USB-C, IFB, battery plate and the capped connector: x = mm from the front, y = mm from the top ---------- */
 const ax=x=>x-65,sy=t=>H/2-t*.98,zp=-PN+.2;
 {const g=new T.Group;g.add(rb(3.5,9.4,.12,1.7,dark,0));put(g,k.mesh(new T.ShapeGeometry(k.shape([[-.4,-3.2],[.4,-3.2],[.4,3.2],[-.4,3.2]].map(p=>p.map(v=>v*mm)))),k.mat('#3a3e40')),0,0,.16);g.add(k.frame(3.9*mm,9.8*mm,.2*mm,.25*mm,1.8*mm,panel));con(A,'usbc',g,ax(38.6),sy(26),zp);txt(A,'USB-C',ax(26),sy(20),2.9,zp+.2)}
 const cap=()=>{const g=new T.Group;g.add(lathe([[3.4,0],[3.4,1.1],[3,1.5],[1.7,1.5],[1.7,.4],[0,.4]],b.body('#1d2022',{roughness:.45}),28));return g};put(A,cap(),ax(41),sy(15.7),zp);put(A,cap(),ax(39),sy(37.4),zp);
 for(const [x,y] of [[18.3,26],[46.5,26]])put(A,lathe([[1.1,0],[1.1,.5],[.5,.5],[.5,.1],[0,.1]],k.mat('#a8926a',{metalness:.8,roughness:.35}),14),ax(x),sy(y),zp);
 {const g=new T.Group;g.add(lathe([[4.1,0],[4.1,4.6],[3.7,5]],chrome,40));const t=[];for(let i=0;i<30;i++){const c=b.bx(.9,.9,4.6*q,0,4.15*q,0);c.rotateZ(i/30*Math.PI*2);t.push([c])}g.add(b.merge(t,chrome));put(g,lathe([[3.7,0],[2.95,0],[2.95,3.4],[2.6,3.8],[1.8,3.8],[1.75,0]],chrome,40),0,0,5);put(g,cyl(1.75,.1,dark),0,0,5.4);con(A,'ifb',g,ax(21),sy(37),zp);txt(A,'IFB',ax(24),sy(49.8),2.9,.2)}
 const nut=r=>{const g=new T.Group;g.add(hex(r,4.4,blk,0));put(g,cyl(r*.86,.5,blk),0,0,4.3);return g},thread=(r,z,n)=>{const p=[[r,0]];for(let i=0;i<n;i++)p.push([r,z/n*(i+.35)],[r-.7,z/n*(i+.6)],[r-.7,z/n*(i+.8)],[r,z/n*(i+1)]);return p};
 {const g=nut(13.6);put(g,lathe([...thread(9.4,8,5),[8,8.3]],blk,40),0,0,4.6);put(g,lathe([[7.6,0],[7.6,2.2],[8.1,2.6],[8.1,8.6],[7.7,9],[7,9],[6.8,-4]],blk,40),0,0,12.8);put(g,cyl(7,.2,dark),0,0,9);const t=[];for(let i=0;i<8;i++){const c=b.bx(1.2*q,.5*q,5*q,0,8*q,15.4*q);c.rotateZ(i/8*Math.PI*2+.2);t.push([c])}g.add(b.merge(t,b.body('#202426',{roughness:.5})));con(A,'battery',g,ax(65),sy(33),zp,5.4);txt(A,'BATTERY\nPLATE',ax(65),sy(16),2.7,zp+.25)}
 {const g=nut(15.6);put(g,lathe(thread(11,4,3),blk,40),0,0,4.6);put(g,lathe([[12.1,0],[12.3,.5],[12.3,9.6],[11.6,10.4],[6,10.4],[4.6,11],[4.2,13],[0,13]],b.body('#15181a',{roughness:.45}),48),0,0,6.4);const t=[];for(let i=0;i<12;i++){const c=b.bx(2.2*q,.7*q,8.4*q,0,12.3*q,7.4*q);c.rotateZ(i/12*Math.PI*2);t.push([c])}g.add(b.merge(t,b.body('#1b1f21',{roughness:.45})));put(g,lathe([[3.2,0],[3.2,1.4],[2,1.4]],blk),0,0,18.4);put(g,lathe([[1.6,0],[1.6,1],[1.1,1.8],[0,1.9]],chrome,20),0,0,19.6);
  g.add(k.cable([[0,2.4,19],[-.5,9,20.4],[-1,17,19.8],[-1.4,22.6,14.6],[-1.6,22,7],[-1.4,16.5,2.4]].map(p=>p.map(v=>v*mm)),.85*mm,blk));con(A,'cap',g,ax(104),sy(24),zp,6)}
 /* ---------- side with the power input, USB, video outputs and network: x = mm from the rear ---------- */
 {const g=new T.Group;g.add(lathe([[13.6,0],[13.6,2.6],[13,3.4],[11.8,3.4]],body,48));put(g,lathe([[11.8,0],[12.1,1.6],[11.8,3.2],[10.8,3.8],[9.6,3.2],[9.2,0],[9.2,-5]],k.mat('#a8a49a',{metalness:1,roughness:.24,envMapIntensity:.65}),56),0,0,3.2);put(g,cyl(9.2,.2,b.body('#101214')),0,0,.6);for(const [x,y] of [[-3.6,3.6],[3.6,3.6],[-3.6,-3.6],[3.6,-3.6]])put(g,lathe([[1.1,0],[1.1,3.4],[.7,4.1],[0,4.2]],gold,16),x,y,.8);put(g,box(2,1.4,3,b.body('#1a1d1f')),0,8.4,2.4);con(P,'dc',g,ax(18.4),sy(33),zp,5);txt(P,'POWER\nCHARGER',ax(18),sy(14.2),2.5,zp+.2)}
 const port=(w,h,cut,inner)=>{const g=new T.Group,s=cut?[[-w/2,h/2],[w/2,h/2],[w/2,h/2-h*.55],[w/2-h*.45,-h/2],[-w/2+(cut==2?h*.45:0),-h/2],[-w/2,cut==2?h/2-h*.55:-h/2]].reverse():[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],z=e=>k.shape(s.map(p=>p.map(v=>v*e*mm)));const o=z(1.12);o.holes.push(new T.Path(z(.94).getPoints()));g.add(k.ext(o,.35*mm,chrome,0));const f=k.mesh(new T.ShapeGeometry(z(1)),dark);put(g,f,0,0,.05);put(g,box(w*inner,h*.22,.7,b.body('#2a2e30',{roughness:.6})),0,.1*h,.1);return g};
 for(const t of [15.6,24])con(P,'usb',port(13.1,5.4,0,.8),ax(39.8),sy(t),zp);txt(P,'USB',ax(39.4),sy(31),2.6,zp+.2);
 con(P,'hdmi',port(14,4.8,2,.75),ax(62.6),sy(15.6),zp);txt(P,'HDMI OUT',ax(62.6),sy(21.6),2.5,zp+.2);
 con(P,'dp',port(16,4.9,1,.7),ax(62.6),sy(27.3),zp);txt(P,'DP OUT',ax(62.6),sy(33.6),2.5,zp+.2);
 for(const [x,n,i] of [[83,'IP 1','ip1'],[101,'IP 2','ip2']]){con(P,i,b.rj45(16*q,14*q),ax(x),sy(19.4),zp-1.2);txt(P,n,ax(x),sy(30),2.7,zp+.2)}
};
