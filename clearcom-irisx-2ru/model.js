/* V-Series IrisX 2RU panels, 3D model. Sizes in mm, 1 unit = 20 mm. 482.6 x 88.1 mm, 117.3 mm deep (24R) or 115.3 mm (32L), from the user guide and datasheet.
   Front: X, Y = mm from the left and top edge, measured in the square-on photos: user guide page 18 (24R), and the product page of the VI-PNLB-32L.
   Rear: line drawing in the datasheet, page 5. The lower half is the same as on the 1RU panels. */
function buildIrisX2(k,model){
 const T=k.T,U=.05,m=v=>v*U,TY=model=='vi32l'?'L':'R',COLS=TY=='L'?8:6,REP=TY=='L'?24:18,H=88.1,LO=-22.25,ZF=12,ZK=8.6,ZR=ZF-(TY=='L'?115.3:117.3);
 const X=p=>p-241.3,Y=p=>H/2-p,qx=p=>(p-788)/3.234,qy=p=>(169-p)/3.234;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.75:.42),envMapIntensity:o.metalness>.5?.85:.14,roughness:.7,metalness:.05,side:T.DoubleSide,...o});
 const nick=()=>mat('#cfccc4',{metalness:.85,roughness:.3}),blk=(o={})=>mat('#0f1113',{roughness:.6,envMapIntensity:.07,...o}),dark=()=>new T.MeshBasicMaterial({color:lin('#050607'),side:T.DoubleSide}),BLUE='#364252',CASE='#2c343d',INK='#eef2f4';
 const F=k.group(null,0,0,0),R=k.group(null,0,m(LO),m(ZR));R.rotation.y=Math.PI;
 const at=(g,o,x,yy,z=0)=>k.put(g,o,m(x),m(yy),m(z)),pts=a=>{const s=a.map(p=>p.map(m)),r=s.reduce((q,p,i)=>{const n=s[(i+1)%s.length];return q+p[0]*n[1]-n[0]*p[1]},0);return r<0?s.reverse():s};
 const poly=a=>k.shape(pts(a)),rnd=(a,r)=>{const P=pts(a),s=new T.Shape,n=P.length;r=m(r);P.forEach((p,i)=>{const q=P[(i+n-1)%n],e=P[(i+1)%n],d=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1]),f=v=>{const l=Math.min(r,d(p,v)*.45)/d(p,v);return [p[0]+(v[0]-p[0])*l,p[1]+(v[1]-p[1])*l]},A=f(q),B=f(e);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(p[0],p[1],...B)});s.closePath();return s};
 const hole=(s,x,yy,r)=>{const c=new T.Path;c.absarc(m(x),m(yy),m(r),0,Math.PI*2);s.holes.push(c)},rect=(s,x,yy,w,h)=>{const c=new T.Path;[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](m(x+a),m(yy+b)));c.closePath();s.holes.push(c)};
 const lathe=(p,mt,seg=36)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const txt=(g,t,x,yy,h,z,o={})=>at(g,k.text(t,{h:m(h),w:700,color:INK,...o}),x,yy,z);
 const box=(g,w,h,d,mt,x,yy,z)=>at(g,k.box(m(w),m(h),m(d),mt),x,yy,z);
 const flat=(sh,mt)=>{const o=k.mesh(new T.ShapeGeometry(sh,20),mt);o.castShadow=false;return o};
 const Z=[0,0,1],P=(id,o,z=5,x={})=>k.part(id,o,{n:Z,zoom:z,...x});
 /* a light that follows the working copy */
 const glow=(o,f,base)=>{const q=o.material;k.screens.push(s=>{const c=f(s);q.color.copy(lin(c||base)).multiplyScalar(c?.8:.42);q.emissive.copy(lin(c||'#000000'));q.emissiveIntensity=c?.85:0});return o};


 /* ---- case: the lid covers the top and the upper part of the rear ---- */
 {const L=ZF-ZR-13,w=436,LE=Y(51.3);box(k.scene,w,H-1.4,L-9,mat(CASE),0,0,ZR+L/2+4.9);box(k.scene,w,1,L,mat(CASE),0,-H/2+1.2,ZR+L/2+.4);for(const e of [-1,1])box(k.scene,1,H-1.4,L,mat(CASE),e*(w/2-.5),0,ZR+L/2+.4);box(k.scene,w+1.4,1,L+2.6,mat(CASE),0,H/2-.5,ZR+L/2);
  const G=k.group(null,0,0,m(ZR));G.rotation.y=Math.PI;const lid=poly([[-w/2-.7,LE],[w/2+.7,LE],[w/2+.7,H/2],[-w/2-.7,H/2]]);
  /* hexagonal vents, 12 columns of 4 */
  for(let c=0;c<12;c++)for(let r=0;r<4;r++){const x=(113+c*14.36-553)/2.118,yy=Y(12.3+(c%2)*3.75+r*7.55),h=new T.Path;for(let i=0;i<6;i++)h[i?'lineTo':'moveTo'](m(x+3.5*Math.cos(i*Math.PI/3)),m(yy+3.5*Math.sin(i*Math.PI/3)));h.closePath();lid.holes.push(h)}
  const q=k.ext(lid,m(1),mat(CASE),0);q.position.z=m(.2);G.add(q);at(G,k.box(m(90),m(38),m(.2),dark()),(192-553)/2.118,Y(25.5),.1);
  for(const p of [368,1127]){const x=qx(p),t=k.ext(rnd([[-8,2],[8,2],[8,-3],[7,-4.4],[-7,-4.4],[-8,-3]],1),m(1),mat(CASE),0);at(G,t,x,LE,.2);const g=k.group(G,m(x),m(LE-.4),m(1.2));g.add(lathe([[2.6,0],[2.4,.7],[1.5,1.1],[0,1.1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(2.5),m(.5),m(.05),dark());c.position.z=m(1.14);c.rotation.z=a;g.add(c)}}
  const s=poly([[-w/2+1,-21.8+1.2],[w/2-1,-21.8+1.2],[w/2-1,16.8],[-w/2+1,16.8]]);hole(s,qx(837),qy(190),6.3);rect(s,qx(982),qy(201),12.6,5.4);R.add(k.ext(s,m(.4),mat('#a4a9ac',{metalness:.55,roughness:.6,envMapIntensity:.42}),0));
  /* rack ears behind the end caps */
  for(const e of [-1,1]){const h=poly([[e*217,-H/2+.4],[e*241,-H/2+.4],[e*241,H/2-.4],[e*217,H/2-.4]]);for(const yy of [38.1,-38.1]){const c=new T.Path,Q=m(e*232.4),V=m(yy),r=m(3.7),l=m(2.6);c.absarc(Q+l,V,r,-Math.PI/2,Math.PI/2);c.absarc(Q-l,V,r,Math.PI/2,Math.PI*1.5);c.closePath();h.holes.push(c)}const q=k.ext(h,m(2.4),mat(CASE),0);q.position.z=-m(2.4);F.add(q)}}

 /* ---- front: black key field, with the bar between the two halves ---- */
 const X0=X(TY=='L'?70:76),X1=X(TY=='L'?412:380),KX=c=>X(TY=='L'?78.5+c*41.35:86.6+c*47.55),KT=[3,23,47.3,67.5].map((v,i)=>Y(TY=='L'?[3.4,23.3,47,66.9][i]:v));
 {const s=poly([[X0,-H/2+.3],[X1,-H/2+.3],[X1,H/2-.3],[X0,H/2-.3]]);F.add(k.ext(s,m(ZK),mat('#0b0c0f',{roughness:.35,envMapIntensity:.22}),m(.4)));const b=TY=='L'?[41.8,45.6]:[41.6,46.2];box(F,X1-X0,b[1]-b[0],1.6,mat('#1d2024',{roughness:.6}),(X0+X1)/2,Y((b[0]+b[1])/2),ZK+.3)}
 /* ---- end caps with ribs ---- */
 for(const e of [-1,1]){const V=p=>-e*X(p);let s;
  if(TY=='R')s=rnd([[V(.4),Y(.5)],[V(19),Y(.5)],[V(19),Y(18.2)],[V(26.6),Y(21)],[V(26.6),Y(67.6)],[V(19),Y(70.3)],[V(19),Y(87.6)],[V(.4),Y(87.6)]],.9);
  else s=rnd([[V(.3),Y(.5)],[V(18.8),Y(.5)],[V(18.2),Y(22)],[V(18),Y(45)],[V(18.6),Y(68)],[V(19.6),Y(87.6)],[V(.3),Y(87.6)]],.6);
  F.add(k.ext(s,m(10.6),mat(BLUE),m(.7)));
  if(TY=='L'){const q=k.ext(rnd([[V(13),Y(.7)],[V(18.4),Y(.7)],[V(17.6),Y(45)],[V(19.2),Y(87.4)],[V(13),Y(87.4)]],.5),m(1.4),mat(BLUE),m(.4));q.position.z=m(10.3);F.add(q)}
  const n=TY=='R'?28:26,y0=TY=='R'?19.1:18.7,st=TY=='R'?1.86:2.03;for(let i=0;i<n;i++){const yy=Y(y0+i*st),a=V(.9),b=V(TY=='L'?12.8:i<1||i>n-2?20:25.8),q=k.cyl(m(TY=='R'?.6:.7),m(Math.abs(a-b)),mat(BLUE),{seg:10});q.rotation.y=Math.PI/2;q.position.set(m(Math.min(a,b)),m(yy),m(10.7));F.add(q)}}

 /* ---- left module ---- */
 let LM,MIC,HS,USB,RST,BT;
 if(TY=='R'){LM=rnd([[X(19.7),Y(.2)],[X(77.2),Y(.2)],[X(80.9),Y(5)],[X(80.9),Y(38.6)],[X(78),Y(43)],[X(78),Y(45.6)],[X(80.9),Y(50.4)],[X(80.9),Y(83.8)],[X(77.6),Y(87.9)],[X(19.7),Y(87.9)],[X(19.7),Y(70.8)],[X(27.3),Y(68.1)],[X(27.3),Y(20.5)],[X(19.7),Y(17.7)]],1.2);MIC=[X(41.6),Y(11.3)];HS=[X(40.5),Y(32.3)];USB=[X(66.2),Y(35.2)];RST=[X(67.2),Y(26.7)];
  BT=[['micon',60.7,11.7,55.7,5.8,'MIC ON',62,5.6],['shiftkey',73.4,11.7,68.4,5.8,'SHIFT',74.4,5.6],['hsel',60.7,24.3,55.7,18.5,'H/S',60.4,18],['menukey',73.4,24.3,68.4,18.5,'MENU',74.4,18]]}
 else{LM=rnd([[X(19.4),Y(.2)],[X(71.6),Y(.2)],[X(71.2),Y(45)],[X(72.4),Y(87.9)],[X(20.2),Y(87.9)],[X(19.2),Y(68)],[X(18.6),Y(45)],[X(18.8),Y(22)]],.8);MIC=[X(34.5),Y(11.5)];HS=[X(34),Y(35)];USB=[X(56.8),Y(41.6)];RST=[X(60),Y(21.4)];
  BT=[['micon',55,12.4,55.2,5.5,'MIC ON',54.7,17.8],['shiftkey',65,12.4,65.3,5.5,'SHIFT',64.9,17.8],['hsel',55,28.6,55.1,21.5,'H/S',54.6,34],['menukey',65,28.6,65.2,21.5,'MENU',64.7,34]];
  F.add(k.ext(rnd([[X(60),Y(.3)],[X(74.3),Y(.3)],[X(73.8),Y(45)],[X(74.6),Y(87.8)],[X(60),Y(87.8)]],.5),m(10.2),mat(BLUE),m(.6)))}
 hole(LM,...MIC,TY=='R'?9.4:8.8);hole(LM,...HS,TY=='R'?9.4:8.4);rect(LM,...USB,13.4,6.2);hole(LM,...RST,.75);
 F.add(k.ext(LM,m(ZF),mat(BLUE),m(.9)));if(TY=='R')at(F,k.box(m(55),m(H-3),m(.4),dark()),X(51),0,.4);
 if(TY=='R')box(F,40,.35,.06,mat('#26303b'),X(57),Y(45),ZF+.02);
 {const g=k.group(F,m(MIC[0]),m(MIC[1]),m(ZF));if(TY=='R')g.rotation.z=Math.PI;else g.scale.set(.925,.925,1);g.add(lathe([[9.4,-10],[9.4,.8],[9,1.5],[8,1.5],[7,.2],[6.7,-8]],nick(),56));const c=k.cyl(m(6.8),m(4.4),blk());c.position.z=-m(6.4);g.add(c);for(const [a,b] of [[0,4.1],[-4.1,0],[4.1,0]]){const h=k.cyl(m(.85),m(.05),dark());h.position.set(m(a),m(b),-m(1.97));g.add(h);const r=k.ring(m(1.15),m(.85),m(.08),mat('#2c2f33'));r.position.set(m(a),m(b),-m(2));g.add(r)}const q=k.box(m(2.6),m(1.9),m(.06),dark());q.position.set(0,-m(4.7),-m(1.96));g.add(q);P('panelmic',g)}
 /* headset: 4-pin male, key on the left (pin drawing on page 48). The lever panel has a wide metal ring around it */
 {const g=k.group(F,m(HS[0]),m(HS[1]),m(ZF));g.add(lathe([[9.4,-10],[9.4,.8],[9.2,1.6],[8.5,1.6],[8.3,.6],[8.2,-10]],nick(),56));const c=k.cyl(m(8.3),m(.4),mat('#587a6c'));c.position.z=-m(10);g.add(c);for(const [a,b] of [[-.5,4.7],[4.2,3.2],[4.7,-3.2],[0,-4.8]]){const q=lathe([[1.1,-9.7],[1.1,-2.4],[.6,-1.4],[0,-1.3]],nick(),18);q.position.x=m(a);q.position.y=m(b);g.add(q)}const kw=k.box(m(3.2),m(4.2),m(8.6),blk());kw.position.set(-m(6.6),0,-m(5.4));g.add(kw);if(TY=='L'){g.scale.set(.89,.89,1);const f=lathe([[8.6,.2],[8.8,1.5],[9.4,2],[12.2,2],[12.8,1.5],[12.8,0]],nick(),64);g.add(f)}P('headset',g)}
 /* four blue buttons, each with a light */
 const LB=TY=='R'?1:.89,LF={micon:s=>s.mic&&'#ff2b20',shiftkey:s=>s.shift&&'#ff2b20',hsel:s=>s.hs&&'#ff2b20',menukey:s=>s.menu&&'#3f8dff'},
  lamp=(id,a,b,f,r)=>{const l=k.group(F,m(X(a)),m(Y(b)),m(ZF));l.scale.set(r,r,1);l.add(lathe([[2.05,0],[1.95,.25],[1.6,.25]],mat('#2b3644'),24));l.add(glow(lathe([[1.6,0],[1.5,.5],[.9,.85],[0,.95]],mat('#7f8b95',{roughness:.35}),24),f,'#a7b2ba'));P(id,l,4.5)};
 for(const [id,bx,by,lx,ly,t,tx,ty] of BT){const g=k.group(F,m(X(bx)),m(Y(by)),m(ZF));g.scale.set(LB,LB,1);g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#2b3644'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],mat('#4a6cbd',{roughness:.45}),36));P(id,g,4.5,{press:1});lamp(id,lx,ly,LF[id],TY=='R'?1:.86);txt(F,t,X(tx),Y(ty),TY=='R'?1.75:1.85,ZF+.06)}
 {const g=k.group(F,m(RST[0]),m(RST[1]),m(ZF));g.add(k.ring(m(1.1),m(.75),m(.06),mat('#2b3644')));const h=k.cyl(m(.75),m(.05),dark());h.position.z=-m(2);g.add(h);P('reset',g,3)}
 const usb=(id,G,x,yy,z)=>{const g=k.group(G,m(x),m(yy),m(z));g.add(k.frame(m(13.2),m(5.9),m(1.2),m(.55),m(.4),nick()));const i=k.box(m(11.4),m(2),m(1),mat('#e4e6e4'));i.position.set(0,m(1),0);if(id=='usbf')i.material=blk();g.add(i);const b=k.box(m(12.1),m(4.8),m(.2),dark());b.position.z=-m(.6);g.add(b);for(let j=0;j<4;j++){const c=k.box(m(1.1),m(.35),m(.9),mat('#cda54c',{metalness:.8,roughness:.3}));c.position.set(m((j-1.5)*2.2),-m(.25),0);g.add(c)}P(id,g,4)};
 usb('usbf',F,...USB,ZF-.8);
 /* dial pad */
 const PAD=TY=='R'?['123#','4560','789*']:['1231','4562','7893','*0#4'];
 PAD.forEach((r,j)=>[...r].forEach((c,i)=>{const L=TY=='L',fn=L&&i==3,g=k.group(F,m(X(L?[26,37.3,48.7,59.9][i]:[42.5,52.5,62.4,72.4][i])),m(Y(L?53.5+j*9.23:57+j*10.15)),m(ZF));g.scale.set(L?1.25:1,L?.94:1,1);
  g.add(lathe([[4.5,0],[4.4,.35],[3.8,.35]],mat('#1b232c'),36));g.add(lathe([[3.75,0],[3.75,1.7],[3.4,2.2],[0,2.35]],L&&!fn?mat('#1c1d20',{roughness:.5}):mat('#4a6cbd',{roughness:.45}),36));const o=new T.Group;o.scale.set(L?.8:1,L?1.064:1,1);o.position.z=m(2.45);g.add(o);if(c=='*')for(const a of [0,1,2]){const q=k.box(m(.6),m(2.6),m(.08),new T.MeshBasicMaterial({color:lin(INK)}));q.rotation.z=a*Math.PI/3;o.add(q)}else o.add(k.text((fn?'F':'')+c,{h:m(3.1),w:700,color:INK}));P(fn?'fkeys':'dialpad',g,6,{press:1});
  if(fn)lamp('fkeys',67.9,53.5+j*9.23,s=>s.f?.[j]&&'#ff2b20',.86)}));

 /* ---- right module: loudspeaker openings follow the photo ---- */
 let RM;const cone=(x,y,r)=>{const g=k.group(F,m(X(x)),m(Y(y)),m(ZF));g.add(lathe([[r,-7],[r*.5,-9.6],[0,-10]],new T.MeshBasicMaterial({color:lin('#15181b'),side:T.DoubleSide}),56));return g};
 if(TY=='R'){RM=rnd([[X(462.9),Y(.2)],[X(377.4),Y(.2)],[X(373.8),Y(4.8)],[X(373.8),Y(39)],[X(376.7),Y(43.6)],[X(373.8),Y(48.8)],[X(373.8),Y(84)],[X(377),Y(87.9)],[X(462.9),Y(87.9)],[X(462.9),Y(70.8)],[X(455.3),Y(68.1)],[X(455.3),Y(20.5)],[X(462.9),Y(17.7)]],1.2);
  const CX=X(412.1),CY=Y(40.3),D=Math.PI/180,arc=(a,b,t0,t1,th)=>{const n=26,p=new T.Path,o=[],i=[],e=th/2;for(let j=0;j<=n;j++){const t=t0+(t1-t0)*j/n,c=Math.cos(t),s=Math.sin(t);o.push([CX+(a+e)*c,CY+(b+e)*s]);i.push([CX+(a-e)*c,CY+(b-e)*s])}
    const cap=(u,v)=>{const q=[],mx=(u[0]+v[0])/2,my=(u[1]+v[1])/2,r=Math.hypot(u[0]-v[0],u[1]-v[1])/2,A=Math.atan2(u[1]-my,u[0]-mx);for(let j=1;j<6;j++)q.push([mx+r*.6*Math.cos(A+j*Math.PI/6)*(j>1&&j<5?1:1.35),my+r*.6*Math.sin(A+j*Math.PI/6)*(j>1&&j<5?1:1.35)]);return q};
    const L=[...o,...cap(o[n],i[n]),...i.slice().reverse(),...cap(i[0],o[0])];L.forEach(([x,yy],j)=>p[j?'lineTo':'moveTo'](m(x),m(yy)));p.closePath();RM.holes.push(p)},both=(a,b,t0,t1,th=2.3)=>{arc(a,b,t0,t1,th);arc(a,b,Math.PI-t1,Math.PI-t0,th)};
  [[15,7.3],[19.6,11.2],[23.3,15.3],[26.8,19.6],[30.8,24],[34.6,27.9],[38.7,32.1],[42.2,36.1]].forEach(([a,b],i)=>{const gv=Math.asin(1.9/a),td=Math.atan(.637*a/b),g=1.75/Math.hypot(a*Math.sin(td),b*Math.cos(td)),up=[0,0,0,0,0,10.6,20,26.8][i];
   if(i<5)both(a,b,-(td-g),Math.PI/2-gv);else both(a,b,Math.asin(up/b),Math.PI/2-gv);if(i==5)both(a,b,-(td-g),-Math.asin(11/b));
   both(a,b,-Math.PI/2+gv,i==7?-70.5*D:i==6?-40*D:-(td+g))});
  for(const p of [393.1,431]){const c=new T.Path;c.absellipse(m(X(p)),m(Y(81.6)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}
  F.add(k.ext(RM,m(ZF),mat(BLUE),m(.3)));at(F,k.box(m(80),m(H-3),m(.4),dark()),X(415),0,.4);
  const g=cone(412.1,40.3,33);for(const e of [-1,1]){const a=[e*8,4.8],b=[e*29,16.9],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=k.box(m(l),m(1),m(1.6),mat('#33414f'));q.position.set(m((a[0]+b[0])/2),m((a[1]+b[1])/2),-m(3));q.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);g.add(q)}
  /* plain oval badge: the logo is left out */
  const oval=(a,b)=>k.shape([...Array(72)].map((_,i)=>[m(a*Math.cos(i*Math.PI/36)),m(b*Math.sin(i*Math.PI/36))])),z=new T.Group;z.position.set(m(.4),-m(.2),0);g.add(z);z.add(k.ext(oval(13.3,5.9),m(.9),mat('#2f3b48'),m(.2)));const b=k.ext(oval(12.6,5.2),m(.5),mat('#dfe5ee',{roughness:.35}),m(.2));b.position.z=m(.75);z.add(b);P('speaker',g,9)}
 else{RM=rnd([[X(462.6),Y(.2)],[X(410.9),Y(.2)],[X(411.4),Y(45)],[X(410.4),Y(87.9)],[X(462),Y(87.9)],[X(463.2),Y(68)],[X(463.7),Y(45)],[X(463.4),Y(22)]],.8);F.add(k.ext(rnd([[X(413),Y(.3)],[X(408.2),Y(.3)],[X(408.8),Y(45)],[X(408),Y(87.8)],[X(413),Y(87.8)]],.5),m(10.2),mat(BLUE),m(.6)));
  /* rows of slots: [top left, top right, bottom left, bottom right]; the lower six mirror the upper six */
  const S=[[[424.4,445,423.1,446.1]],[[420.9,448.6,419.9,449.4]],[[418.9,423.7,418,422.8],[425.3,444,424.7,444.7],[445.6,450.9,446.4,451.3]],[[416.9,424.9,416,424],[426.6,442.7,425.9,443.4],[444.4,452.6,445.2,453.3]],[[415.4,426.2,414.8,425.3],[428.1,441.5,427.3,442.1],[443.1,454.2,443.9,454.7]],[[414.9,427.6,414.2,426.6],[429.3,440.2,428.6,440.9],[441.8,454.7,442.7,455.3]]];
  for(let r=0;r<12;r++)for(const [a,b,c,d] of S[r<6?r:11-r]){const y=10.9+r*4.79,f=r<6?1.55:-1.55;const sh=rnd([[X(a),Y(y-f)],[X(b),Y(y-f)],[X(d),Y(y+f)],[X(c),Y(y+f)]],.5),h=new T.Path(sh.getPoints(4));RM.holes.push(h)}
  for(const p of [430,439.3]){const c=new T.Path;c.absellipse(m(X(p)),m(Y(80)),m(1.95),m(5),0,Math.PI*2);RM.holes.push(c)}
  F.add(k.ext(RM,m(ZF),mat(BLUE),m(.3)));at(F,k.box(m(50),m(H-3),m(.4),dark()),X(437),0,.4);
  const g=cone(434.7,37.2,24);const d=lathe([[7,-8.6],[5,-7.2],[0,-6.6]],mat('#1b1d20',{roughness:.3}),36);g.add(d);
  /* the click area is the grille itself */
  const f=flat(k.shape([[-20,6],[-12,28],[12,28],[20,6],[20,-6],[12,-28],[-12,-28],[-20,-6]].map(p=>p.map(m))),new T.MeshBasicMaterial({color:lin('#0c0e10')}));f.position.z=-m(11);g.add(f);P('speaker',g,9)}
 const knob=(R0,h,c,o={})=>{const g=new T.Group,n=100,v=[],ix=[],pr=[[1,0],[1,h*.35],[.99,h*.62],[.9,h*.9],[.8,h]];pr.forEach(([r,z],j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2+1.57,f=((i+n/10)%(n/5))/(n/5)-.5,d=j>1?Math.max(0,1-(f/.34)**2)*[0,0,.1,.26,.3][j]:0;v.push(Math.cos(a)*m(R0*(r-d)),Math.sin(a)*m(R0*(r-d)),m(z))}});for(let j=0;j<4;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const b=v.length/3;v.push(0,0,m(h));for(let i=0;i<n;i++)ix.push(4*(n+1)+i,4*(n+1)+i+1,b);
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat(c,o)));return g};
 const KN=TY=='R'?[['mainvol',382.2,78.9,393.1,81.6,s=>s.ml],['auxvol',442.4,79.1,431,81.6,s=>s.al]]:[['mainvol',420,79,430,80,s=>s.ml],['auxvol',449.6,79,439.3,80,s=>s.al]];
 for(const [id,p,py,q,ly,f] of KN){const w=k.group(F,m(X(p)),m(Y(py)),m(ZF));w.add(lathe([[7.3,.05],[7,.5],[6.7,.1]],mat('#3a4a5b'),40));if(TY=='L')w.scale.set(.88,.88,1);const g=new T.Group;w.add(g);g.add(TY=='R'?knob(6.5,8,'#4a555f',{roughness:.32,envMapIntensity:.22}):knob(6.7,10,'#2c343d',{roughness:.5}));if(TY=='L'){const c=lathe([[2.1,10],[1.9,10.7],[0,10.9]],mat('#46525f',{roughness:.45}),28);g.add(c)}P(id,g,5,{turn:1,press:1});
  const l=k.group(F,m(X(q)),m(Y(ly)),m(ZF-1.2)),e=k.shape([...Array(48)].map((_,i)=>[m(1.8*Math.cos(i*Math.PI/24)),m(4.7*Math.sin(i*Math.PI/24))]));l.add(glow(k.ext(e,m(1.6),mat('#4a5058',{roughness:.35}),m(.5)),f,'#4a5058'));P(id+'led',l,4)}
 if(TY=='R'){for(const [id,x,f,t] of [['lscut',382.1,s=>s.cut&&'#ff2b20','LS CUT'],['info',442.2,()=>0,'INFO']]){const g=k.group(F,m(X(x)),m(Y(67.4)),m(ZF));g.add(lathe([[2,0],[1.9,.25],[1.6,.25]],mat('#1b232c'),24));g.add(glow(lathe(id=='info'?[[1.6,0],[1.5,.6],[0,.75]]:[[1.6,0],[1.4,.4],[0,.6]],mat('#39434d'),24),f,'#39434d'));P(id,g,4,id=='info'?{press:1}:{});txt(F,t,X(x+.2),Y(70.7),1.6,ZF+.06)}}
 for(const [t,x,y,wx,wy] of TY=='R'?[['MAIN',399.8,84.6,400.1,82.7],['AUX',424.5,84.6,424.5,82.7]]:[['MAIN',419.9,71,420.2,69],['AUX',449.7,71,449.8,69]]){txt(F,t,X(x),Y(y),1.75,ZF+.06);at(F,flat(poly([[-2.8,-.65],[2.8,-.65],[2.8,.65]]),new T.MeshBasicMaterial({color:lin(INK)})),X(wx),Y(wy),ZF+.04)}

 /* ---- keysets, four rows ---- */
 const GR=()=>new T.MeshBasicMaterial({color:lin('#8d9092')}),COL={r:'#ff3a2c',g:'#46e05a',a:'#ffa52a',dr:'#7a201c',dg:'#1f6e30',da:'#7d5418',b:'#4b86ff'};
 for(let i=0;i<COLS*4;i++){const x=KX(i%COLS),t=KT[i/COLS|0],first=i==REP?'reply':null,p1=i==0,on=s=>s.keys?.[i],reg=(id,o,z,e={})=>P(first||id,o,z,p1||first?e:{});
  const ln=(a,b,c,d)=>{const q=box(F,Math.abs(c-a)+.62,Math.abs(d-b)+.62,.05,GR(),x+(a+c)/2,t+(b+d)/2,ZK+.04);q.castShadow=false};
  if(TY=='R'){ln(.6,0,43.8,0);ln(0,-.5,0,-1.5);ln(44.3,-.5,44.3,-15.4);ln(31.4,-16,43.8,-16);const q=box(F,2.2,.62,.05,GR(),x+12.5,t-15.4,ZK+.04);q.rotation.z=-.6;q.castShadow=false}
  else{ln(.6,0,35.6,0);ln(0,-.5,0,-6);ln(36.1,-.5,36.1,-15.2);ln(.3,-12.2,.3,-16.7);ln(.9,-17.2,4,-17.2)}
  {const c=document.createElement('canvas');c.width=312;c.height=100;const g=c.getContext('2d'),tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.encoding=T.sRGBEncoding;const d=k.mesh(new T.PlaneGeometry(m(TY=='R'?26:27.4),m(TY=='R'?8.33:7.9)),new T.MeshBasicMaterial({map:tx}));d.castShadow=false;const dg=k.group(F,m(x+(TY=='R'?30.2:20.9)),m(t-(TY=='R'?5.1:4.8)),m(ZK+.05));dg.add(d);let was;
   const f=s=>{const q=on(s)||{},sig=JSON.stringify([q.n,q.c,q.v,q.ty,q.lt,q.ll,q.inv,q.two]);if(sig==was)return;was=sig;const bg=q.inv?'#e8ecee':'#040507',fg=q.inv?'#0a0c0e':q.c||'#f4f6f6';g.fillStyle=bg;g.fillRect(0,0,312,100);g.fillStyle=fg;g.font='500 38px Arial,sans-serif';g.textBaseline='alphabetic';
     if(q.two){g.textAlign='center';g.fillText(q.two[0],80,42);g.fillText(q.two[1],230,42)}else{g.textAlign='left';const w=g.measureText(q.n||'').width;g.save();if(w>290)g.scale(290/w,1);g.fillText(q.n||'',q.v!=null?14:8,42);g.restore()}
     if(q.v!=null){g.fillRect(4,10,6,58);for(let j=0;j<20;j++){g.fillStyle=j<q.v?(j<11?'#57d64a':j<15?'#e3c52f':'#d1342b'):'#2c1512';g.fillRect(14+j*7,56,5,8)}g.fillStyle=fg;g.font='600 17px Arial,sans-serif';g.fillText(q.ty||'',162,67);if(q.lt||q.ll){g.fillText((q.ll?'▲':'')+(q.lt?'▼':''),14,92)}}tx.needsUpdate=true};
   f({});k.screens.push(f);reg('disp',dg,4)}
  if(TY=='R'){const w=k.group(F,m(x+5),m(t-8.95),m(ZK)),g=new T.Group;w.add(g);g.add(knob(5.85,9.5,'#2a3350',{roughness:.3,envMapIntensity:.25}));const l=k.cyl(m(1.75),m(.35),mat('#22262d',{roughness:.4}));l.position.z=m(9.4);g.add(l);glow(l,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#22262d');reg('knob',g,4,{turn:1,press:1});
   const b=k.group(F,m(x+22.6),m(t-15.5),m(ZK));b.add(k.rbox(m(18),m(5.4),m(.3),m(2.6),blk(),0));const q=k.rbox(m(17.2),m(4.6),m(2),m(2.28),mat('#9ba1a8',{roughness:.35,envMapIntensity:.3}),m(.6));b.add(q);const z=k.rbox(m(4.6),m(3.2),m(.2),m(1.55),mat('#9ba1a8',{roughness:.35}),m(.05));k.put(b,z,m(5.6),0,m(1.95));glow(z,s=>{const q=on(s);return q&&(COL[q.tc]||null)},'#9ba1a8');reg('talk',b,4,{press:1})}
  if(TY=='L'){const g=k.group(F,m(x-.5),m(t-8.4),m(ZK)),a=new T.Group;g.add(a);box(g,8.6,5.4,.12,blk(),0,0,.05);
    /* flat paddle that sticks out of the panel */
    const e=k.rbox(m(7.4),m(2.6),m(10),m(.6),mat('#1b1c1f',{roughness:.6}),m(.4));a.add(e);k.screens.push(s=>{const q=on(s);a.rotation.x=q?.pos=='t'?.2:q?.pos=='l'?-.2:0});reg('lever',g,4,{});
    const by=-17.75,l=k.group(F,m(x),m(t+by),m(ZK)),b=k.ext(poly([[5.5,0],[18.5,0],[15.1,3],[9,3]]),m(.6),mat('#8b9095',{roughness:.4}),m(.12));l.add(glow(b,s=>{const q=on(s);return q&&(COL[q.lc]||null)},'#8b9095'));reg('status',l,3.4);
    F.add((q=>(q.position.set(m(x),m(t+by),m(ZK)),q))(k.ext(poly([[23.3,0],[27,0],[30.5,2.8],[27,2.8]]),m(.12),mat('#8b8d8a',{roughness:.5}),0)));
    for(const [c,d] of [[20.8,-1],[32.8,1]]){const u=k.group(F,m(x+c),m(t+by+1.45),m(ZK));u.add(k.ext(poly([[-3,-d*1.4],[3,-d*1.4],[0,d*1.4]]),m(1.1),mat('#5a78d6',{roughness:.45}),m(.3)));reg('updn',u,3.4,{press:1})}}}

 /* ---- rear: connectors ---- */
 const IK='#23272b',rt=(s,a,b,h=1.7,o={})=>txt(R,s,qx(a),qy(b),h,.46,{color:IK,...o}),rl=(a,b,c,d)=>{const q=box(R,Math.abs(qx(c)-qx(a))+.3,Math.abs(qy(d)-qy(b))+.3,.03,new T.MeshBasicMaterial({color:lin(IK)}),(qx(a)+qx(c))/2,(qy(b)+qy(d))/2,.44);q.castShadow=false};
 rt('V-Series Panel',126,220);rt('12V 5.0A MAX',837,226,1.6);rt('LAN',910,226,1.6);rt('USB 2.0',982,226,1.6);rt('GPIO',1102,226,1.6);rt('Aux. Audio',1287,226,1.6);rt('Expansion',1416,226,1.6);rt('Matrix (Analog)',1412,124,1.5);rt('1',949,150,1.6);rt('2',949,196,1.6);
 rl(951,160,951,184);rl(951,204,951,226);rl(926,226,951,226);rl(812,168,812,174);rl(812,168,820,168);rl(861,168,861,174);rl(853,168,861,168);
 {const g=k.group(R,m(qx(837)),m(qy(190)),m(.4));g.add(lathe([[7.4,0],[7.4,.6],[6.9,1],[6.4,1],[6.2,-7]],nick(),40));const c=k.cyl(m(6.2),m(.4),blk());c.position.z=-m(5);g.add(c);for(const [a,b] of [[-2,2],[2,2],[-2,-2],[2,-2]]){const q=lathe([[.6,-4.7],[.6,-1],[0,-.7]],nick(),14);q.position.x=m(a);q.position.y=m(b);g.add(q)}P('dc',g,4)}
 const rj=(id,a,b)=>{const g=k.group(R,m(qx(a)),m(qy(b)),m(.4));g.add(k.frame(m(15.6),m(13),m(1.4),m(1.3),m(.4),nick()));const c=k.box(m(13.2),m(10.8),m(.3),dark());g.add(c);const s=new T.Shape;pts([[-6.6,5],[6.6,5],[6.6,-2.6],[3.4,-2.6],[3.4,-5],[-3.4,-5],[-3.4,-2.6],[-6.6,-2.6]].map(([u,v])=>[u,-v])).forEach(([u,v],i)=>s[i?'lineTo':'moveTo'](u,v));const ri=k.frame(m(13.4),m(11),m(1.2),m(.5),m(.2),blk());g.add(ri);for(const e of [-1,1]){const n=k.box(m(3),m(2.6),m(1.1),blk());n.position.set(m(e*5),m(4),m(.5));g.add(n)}for(let i=0;i<8;i++){const q=k.box(m(.45),m(3),m(.5),mat('#cda54c',{metalness:.8,roughness:.3}));q.position.set(m((i-3.5)*1.02),-m(2.6),m(.35));g.add(q)}P(id,g,4)};
 rj('lan',912,151);rj('lan',912,197);rj('matrix',1416,152);rj('expansion',1416,198);
 rl(1378,124,1385,124);rl(1378,124,1378,176);rl(1440,124,1455,124);rl(1455,124,1455,176);
 usb('usbr',R,qx(982),qy(201),.4);
 for(const [a,b,c,d,t] of [[983,1070,127,170,'MAC\nADDRESSES'],[1234,1336,140,160,'SERIAL NUMBER']]){const w=(b-a)/3.234,h=(d-c)/3.234,g=k.group(R,m(qx((a+b)/2)),m(qy((c+d)/2)),m(.42));g.add(k.rbox(m(w),m(h),m(.08),m(1),mat('#c9cdd0'),0));t.split('\n').forEach((s,i,l)=>k.put(g,k.text(s,{h:m(1.9),w:700,color:IK}),0,m((l.length/2-.5-i)*2.6),m(.12)));if(a==983)P('mac',g,4)}
 for(const [id,a,fe] of [['gpio',1102,1],['auxaudio',1288,0]]){const g=k.group(R,m(qx(a)),m(qy(200)),m(.4));const w=fe?38.8:38.3,o=[[-w/2,4.4],[w/2,4.4],[w/2-1.5,-4.4],[-w/2+1.5,-4.4]];const s=rnd(o,1.6);const h=new T.Path(rnd(o.map(([u,v])=>[u*.955,v*.8]),1.3).getPoints(8));s.holes.push(h);g.add(k.ext(rnd([[-26.5,6.2],[26.5,6.2],[26.5,-6.2],[-26.5,-6.2]],1),m(.8),nick(),m(.15)));const q=k.ext(s,m(5.6),nick(),m(.2));g.add(q);const c=k.ext(rnd(o.map(([u,v])=>[u*.95,v*.79]),1.2),m(fe?5.2:1.6),blk(),0);g.add(c);
  for(let i=0;i<25;i++){const r=i<13?0:1,u=(r?i-13-5.5:i-6)*2.76,v=r?-1.42:1.42;const z=fe?k.cyl(m(.62),m(.04),dark()):lathe([[.5,1.6],[.5,4.6],[0,5]],mat('#d9b75c',{metalness:.8,roughness:.3}),12);z.position.set(m(fe?u:-u),m(v),fe?m(5.22):0);g.add(z);if(fe){const y1=k.ring(m(.85),m(.6),m(.03),mat('#cda54c',{metalness:.7}));y1.position.set(m(u),m(v),m(5.2));g.add(y1)}}
  for(const e of [-1,1]){const n=k.cyl(m(2.6),m(4.6),nick(),{seg:6});n.position.set(m(e*23.6),0,m(.6));g.add(n);const i=k.cyl(m(1.4),m(.05),dark());i.position.set(m(e*23.6),0,m(5.22));g.add(i)}P(id,g,5)}
 /* bracket for the power supply: comes off, adds 56.1 mm */
 {const g=k.group(R,m(qx(465)),m(qy(171)),m(.4)),w=(642-288)/3.234,h=41.4;box(g,w,h-2,1.2,mat(CASE),0,0,.6);const pb=(x0,x1,yy)=>box(g,(x1-x0)/3.234,1.2,56.1,mat(CASE),((x0+x1)/2-465)/3.234,yy,28);pb(288,345,h/2);pb(535,642,h/2);pb(288,395,-h/2);pb(533,642,-h/2);for(const p of [279,652])box(g,1.2,15,56.1,mat(CASE),(p-465)/3.234,-h/2+7,28);for(const p of [352,577]){const n=k.group(g,m((p-465)/3.234),m((171-182)/3.234),m(1.2));n.add(lathe([[2.6,0],[2.4,.6],[1.5,1],[0,1]],nick(),24));for(const a of [0,1.571]){const c=k.box(m(2.5),m(.5),m(.05),dark());c.position.z=m(1.03);c.rotation.z=a;n.add(c)}}
  P('bracket',g,9);k.extra('bracket',g)}}
