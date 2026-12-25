/* HQLM-1720WR in millimetres. Sources: dimension drawing in the maker's catalogue (vector, page 7), external views in the operation manual (printed pages 60 and 61),
   front panel (page 4), rear panel (pages 7 and 8). x from the left edge of the side you look at, y downward from the top of the cabinet, d = depth behind the front. 1 unit = 40 mm. */
window.HQLM_BODY=k=>{
 const T=k.T,q=1/40,RP=RackParts(k,q),{G,NI,GOLD,at:put,bx,rb,cy,ring}=RP,CX=214,CY=154.5,F=k.face(null,'left'),R=k.face(null,'right');
 const at=(f,o,x,y,z=0)=>put(f,o,x-CX,CY-y,z);
 const BLK=k.mat('#0d0e11',{roughness:.8,metalness:0}),BK2=k.mat('#070709',{roughness:.85,metalness:0}),CH=k.mat('#0f1014',{roughness:.8,metalness:0}),SH=k.mat('#0b0c0e',{roughness:.75,metalness:0}),FANP=k.mat('#17171a',{roughness:.7,metalness:.1}),SC=k.mat('#24262a',{metalness:.4,roughness:.45}),HOLE=new T.MeshBasicMaterial({color:'#000000',toneMapped:false}),W='#dfe3e2',BTN=k.mat('#83888b',{roughness:.5,metalness:.1}),RINGM=k.mat('#26292c',{roughness:.5,metalness:.3}),KN=k.mat('#0f1114',{roughness:.6,metalness:0});
 const box=(f,x0,x1,y0,y1,z0,z1,m,r=0)=>at(f,r?rb(x1-x0,y1-y0,z1-z0,r,m,.006):bx(x1-x0,y1-y0,z1-z0,m),(x0+x1)/2,(y0+y1)/2,r?z0:(z0+z1)/2);
 const tx=(f,s,x,y,h,z,o={})=>at(f,k.text(s,{h:h*q,w:600,color:W,...o}),x,y,z);
 const phil=(r=3,m=SC,h=1)=>{const g=G();g.add(cy(r,h,m,{top:r*.8}));put(g,bx(r*1.05,r*.28,.2,'#020202'),0,0,h);put(g,bx(r*.28,r*1.05,.2,'#020202'),0,0,h);return g};
 const inst=(pts,r,seg=12)=>{const m=new T.InstancedMesh(new T.CircleGeometry(r*q,seg),HOLE,pts.length),a=new T.Matrix4;pts.forEach(([x,y],i)=>m.setMatrixAt(i,a.makeTranslation(x*q,y*q,0)));m.frustumCulled=false;return m};
 const holes=(pts,r,seg)=>inst(pts.map(([x,y])=>[x-CX,CY-y]),r,seg);

 /* cabinet: front shell 50.5 mm deep, rear box behind it */
 {box(F,3,425,8.2,305,-145,-50,BLK,4);
  const s=k.shape([[0,0],[428,0],[428,309],[0,309]].map(([x,y])=>[(x-CX)*q,(CY-y)*q])),h=new T.Path;[[10.9,27.9],[417.1,27.9],[417.1,268.3],[10.9,268.3]].forEach(([x,y],i)=>h[i?'lineTo':'moveTo']((x-CX)*q,(CY-y)*q));h.closePath();s.holes.push(h);
  const o=k.ext(s,44.5*q,BLK,.006);o.position.z=-50.5*q;F.add(o);
  /* front faces: top band with the tally light, second band, side strips, band above the controls */
  box(F,0,428,0,16.1,-6.5,0,BLK,.5);box(F,0,428,16.5,27.9,-6.5,1,BLK,.5);box(F,0,428,249.6,268.1,-6.5,1,BLK,.5);for(const x of [0,417.1])box(F,x,x+10.9,28.1,249.4,-6.5,0,BLK,.4);
  box(F,0,428,306.6,309,-6.5,-1,BLK,.4);
  /* sloping inner sides down to the panel */
  const D=9,a=[[10.9,27.9],[417.1,27.9],[417.1,249.6],[10.9,249.6]],b=[[22.5,31],[405.5,31],[405.5,247.4],[22.5,247.4]],V=[],P=([x,y],z)=>[(x-CX)*q,(CY-y)*q,z*q];for(let i=0;i<4;i++){const j=(i+1)%4,A=P(a[i],0),B=P(a[j],0),C=P(b[j],-D),E=P(b[i],-D);V.push(...A,...E,...B,...B,...E,...C)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.computeVertexNormals();F.add(k.mesh(g,BLK));
  const S=G();S.add(k.put(new T.Group,k.screen(383*q,216.4*q,1792,(c,w,h,s)=>HQ_DRAW(c,w,h,s.m))).parent);at(F,S,214,139.2,-D);k.part('screen',S,{zoom:12.5})}
 {const g=G();g.add(rb(51.6,7.6,.15,1.2,'#050506',.001));g.add(rb(50.2,6.2,.7,1,'#c9cdd0',.004));at(F,g,214,8.4,0);k.part('tally',g,{zoom:5})}
 tx(F,'Ikegami',32,8.7,6.2,.08);
 /* top and bottom: screws, M4 and M3 holes, vents */
 const topF=(y,o,x,d)=>{const f=k.face(null,'top',0,(CY-y)*q,0);k.put(f,o,(x-CX)*q,d*q,0)},botF=(y,o,x,d)=>{const f=k.face(null,'bottom',0,-(y-CY)*q,0);k.put(f,o,(x-CX)*q,-d*q,0)};
 for(const [x,d] of [[17.8,44.6],[410.2,44.6],[214,29.5]])topF(0,phil(2.6,SC,.5),x,d);for(const x of [39,214,389])topF(0,cy(2,.06,HOLE),x,39);
 for(const x of [59,159,269,368.4]){topF(8.2,phil(2.6,SC,.8),x,57);botF(305,phil(2.6,SC,.8),x,57.2)}for(const x of [127,301])topF(8.2,cy(1.4,.06,HOLE),x,90.5);
 for(const x of [44,214,384])botF(309,phil(2.6,SC,.5),x,15.6);for(const x of [94,214,334])botF(309,cy(1.4,.06,HOLE),x,30);for(const x of [169,259.4])botF(305,cy(1.5,.06,HOLE),x,119.6);
 for(const x of [12.2,416])botF(305,cy(5.6,3,'#0a0a0b',{top:5}),x,132);
 {const p=[];for(let i=0;i<10;i++)for(let j=0;j<14;j++)p.push([30.5-CX+i*3.55,-(85.5+j*3.5)]);const f=k.face(null,'bottom',0,-(305-CY)*q,0),m=inst(p,1.2);m.position.z=.04*q;f.add(m)}
 /* sides. The manual draws only the left one (seen from the front) with its two vents */
 for(const [s,sg] of [['front',-1],['rear',1]]){const f=k.face(null,s,sg*CX*q,0,0),z=d=>sg*d*q,Yy=y=>(CY-y)*q;for(const [d,y] of [[38.5,18.5],[23.5,154.2],[38.5,290]])k.put(f,phil(2.6,SC,.5),z(d),Yy(y));
  const h=G();for(const y of [55,154.5,254])k.put(h,cy(2,.06,HOLE),z(40),Yy(y),.03*q);f.add(h);k.part('side',h,{zoom:8,at:[z(40),Yy(154.5),0]});
  const e=k.face(null,s,sg*211*q,0,0);for(const [d,y,r] of [[55.7,44.5,3.6],[55.7,74.6,2.8],[55.7,223.7,2.8],[55.7,264,3.6]])k.put(e,phil(r,SC,.8),z(d),Yy(y));
  if(sg<0){const p=[],row=(y0,odd)=>{for(let j=0;j<11;j++)for(let o=0;o<2;o++){const w=o^odd;if(j==10&&o==1)continue;for(let i=0;i<(w?8:9);i++)p.push([-(130-(w?3.5:0)-i*7),CY-(y0+j*6+o*3)])}};row(153,0);row(227.6,1);const m=inst(p,1.7);m.position.z=.05*q;const g=G();g.add(m);e.add(g);k.part('vent',g,{zoom:8,at:[-102*q,(CY-222)*q,0]})}}

 /* control strip, set back 6 mm between two ears; y counted from its top edge */
 const Y=268.4,Z=-6,st=(o,x,y,z=0)=>at(F,o,x,Y+y,Z+z),lb=(s,x,y,h=2,o={})=>tx(F,s,x,Y+y,h,Z+.06,o),fr=(x,y,w,h,r=1,t=.28,c=W)=>st(k.frame(w*q,h*q,.05*q,t*q,r*q,c),x,y,.02),ln=(x0,y0,x1,y1,t=.28)=>{const o=bx(Math.hypot(x1-x0,y1-y0)||t,t,.05,W);o.rotation.z=Math.atan2(y0-y1,x1-x0);st(o,(x0+x1)/2,(y0+y1)/2,.06)};
 box(F,.2,427.8,Y,Y+38.4,Z-3,Z,BLK);
 {const g=G();for(const c of [23.2,404.8]){const o=G();put(o,rb(36,36,.5,.4,BK2,.002),c-CX,CY-Y-19);const p=[];let j=0;for(let y=3.4;y<=35;y+=1.95,j++)for(let x=c-16.6+(j%2?1.12:0);x<=c+16.8;x+=2.24)p.push([x,Y+y]);const h=holes(p,.85,10);h.position.z=.56*q;o.add(h);g.add(o)}g.position.z=Z*q;F.add(g);k.part('speaker',g,{at:[(23.2-CX)*q,(CY-Y-19)*q,.5*q],zoom:5})}
 for(const x of [0,424.2]){box(F,x,x+3.8,Y+.4,Y+38.2,Z,Z+5,BK2,.3);for(const y of [7.6,30.5])st(phil(1.6,SC,.4),x+1.9,y,5)}
 const led=(id,x,y)=>{const g=G();g.add(cy(.9,.25,'#2c2f33',{seg:20}));put(g,cy(.65,.1,'#6d7276',{seg:18}),0,0,.25);st(g,x,y);if(id)k.part(id,g,{zoom:3})};
 const button=(id,x,y,o={})=>{const g=G();g.add(rb(11.9,4.6,.12,.6,'#040405',.001));g.add(rb(11,3.8,1.6,.5,BTN,.01));st(g,x,y);k.part(id,g,{press:1,zoom:3.2,...o})};
 {const g=G();g.add(k.ring(1.7*q,1.35*q,.05*q,W));put(g,bx(1.1,1.3,.06,BLK),0,1.5,.04);put(g,bx(.35,2,.06,W),0,1.2,.08);st(g,48.6,9.2,.03)}
 led('pled',48.6,13.8);{const g=G();g.add(rb(9.2,7.1,.12,.7,'#040405',.001));g.add(rb(8.2,6.1,1.6,.5,BTN,.01));st(g,48.6,23.2);k.part('power',g,{press:1,zoom:3.2})}
 {const g=G();g.add(rb(8,6.2,.4,.4,k.mat('#120608',{roughness:.12,metalness:.1}),.004));st(g,61.7,23.2);k.part('ir',g,{zoom:3.2})}
 led('over',48.6,30.4);lb('OVER RANGE',59.3,30.45,1.75);
 fr(101.7,21.2,61.4,23.5,1.4);fr(152.7,21.2,40.5,23.5,1.4);
 button('menu',79.7,18.1);lb('MENU',79.6,12.8);button('preset',95.3,18.1);lb('PRESET',95.3,12.8);button('ent',79.7,28.5);lb('ENT',79.7,23.4);fr(79.7,23.4,9,3.5,.8,.24,'#c9727f');button('esc',95.3,28.5);lb('ESC',95.3,23.4);
 {const g=G(),cp=(w,h,c,d)=>k.plate((d=='v'?[[-w/2,-h/2+c],[-w/4,-h/2],[w/4,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/4,h/2],[-w/4,h/2],[-w/2,h/2-c]]:[[-w/2,0],[-w/2+c,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2+c,h/2]]).map(p=>p.map(v=>v*q)),1.6*q,BTN,.01);
  const u=G();u.add(cp(6.6,14,3.4,'v'));k.put(g,u,(119.4-CX)*q,(CY-Y-22.9)*q);const l=G();l.add(cp(5.8,6.4,2.4));k.put(g,l,(110.4-CX)*q,(CY-Y-23)*q);const r=G();r.add(cp(5.8,6.4,2.4));r.rotation.z=Math.PI;k.put(g,r,(128-CX)*q,(CY-Y-23)*q);g.position.z=Z*q;F.add(g);k.part('arrows',g,{press:1,zoom:3.4,at:[(119.4-CX)*q,(CY-Y-23)*q,1.6*q]})}
 led('inled',134.9,13.9);lb('SDI',138.7,13.95,1.6);led('inled',134.9,18.6);lb('HDMI',139.5,18.65,1.6);ln(134.9,12.7,134.9,11.5);ln(134.9,11.5,157.6,11.5);ln(157.6,11.5,158.8,12.3);
 {const g=G(),b=()=>rb(11,3.8,1.6,.5,BTN,.01);for(const y of [18.1,28.5]){put(g,rb(11.9,4.6,.12,.6,'#040405',.001),148.8-CX,CY-Y-y);put(g,b(),148.8-CX,CY-Y-y)}g.position.z=Z*q;F.add(g);k.part('insel',g,{press:1,zoom:3.2,at:[(148.8-CX)*q,(CY-Y-23.3)*q,1.6*q]});for(const [y,s] of [[22,1],[24.8,-1]])st(k.plate([[-1.5,-.9*s],[1.5,-.9*s],[0,.9*s]].map(p=>p.map(v=>v*q)),.05*q,W,0),148.8,y,.02)}
 led('chbled',159.4,13.2);lb('CH B',166.2,12.9);button('chb',164.1,18.1);led('testled',159.4,23.4);lb('TEST',165.8,23.4);button('test',164.1,28.5);
 [[181.5,'F1',186.5,185.6],[197,'F2',202.3,201.2],[211.8,'F3',217.3,216.7],[228.4,'F4',233.2,232]].forEach(([l,s,t,b],i)=>{led('fled',l,12.8);lb(s,t,12.8);button('f'+(i+1),b,18.1)});
 led('fled',181.3,23.2);lb('MONO',187.9,23.4);button('mono',185.6,28.5);led('fled',196.9,23.2);lb('APT',202.6,23.4);button('apt',201.2,28.5);lb('SCREEN',216.7,23.4);button('scr',216.7,28.5);lb('MARK',231.9,23.4);button('mark',232,28.5);
 for(const [id,x,s] of [['chroma',258,'CHROMA'],['bright',278,'BRIGHT'],['cont',298,'CONT'],['audio',318,'AUDIO']]){const g=G(),c=G();g.add(ring(8.9,7,.5,RINGM));g.add(cy(7,.3,BK2));c.add(cy(5.6,.6,'#050506'));c.add(k.knob(5*q,6*q,{n:24,m:KN,mark:0}));put(c,cy(4.4,.5,KN,{top:4.1}),0,0,6);g.add(c);st(g,x,23.6);k.part(id,g,{turn:1,press:1,zoom:3.4});lb(s,x,12.6)}
 lb('MANUAL',246.6,9.2,1.8);ln(237.9,10.4,238.9,10.4);ln(238.9,10.4,238.9,7.9);ln(238.9,7.9,240.3,7.9);ln(240.3,7.9,240.3,10.4);ln(240.3,10.4,241.3,10.4);ln(252.4,9.2,298,9.2);for(const x of [258,278,298])ln(x,9.2,x,11.1);
 {const g=G();g.add(k.tube(5.4*q,5.1*q,2*q,1.2*q,BK2));g.add(ring(4,2.6,1.5,k.mat('#5b5f60',{metalness:.6,roughness:.4})));g.add(cy(2,.1,HOLE));st(g,340.5,23.3);k.part('phones',g,{zoom:3})}
 {const g=G(),A=1.9;const m=new T.TorusGeometry(A*q,.16*q,8,32,Math.PI);g.add(k.mesh(m,k.mat(W)));for(const s of [-1,1])put(g,rb(.95,1.9,.08,.3,W,0),s*A,-.7);st(g,340.5,13.3,.05)}
 {const g=G();g.add(k.frame(20.2*q,10*q,1*q,2.2*q,.4*q,BK2));g.add(k.frame(15.8*q,7*q,1.3*q,.7*q,.6*q,k.mat('#b9bdbf',{metalness:.7,roughness:.3})));g.add(rb(14.6,5.8,.2,.2,'#020203',.001));put(g,bx(11.5,1.8,.8,'#8d918e'),0,.2,.5);st(g,366.5,20.7);k.part('usb',g,{zoom:3.2});const X=x=>x-537+366.5,L=(a,b,c,d,t)=>ln(X(a),b-1.2,X(c),d-1.2,t);L(533,14.3,541,14.3,.35);st(cy(.8,.06,W),X(533),13.1,.05);L(535,14.3,536.6,13);L(536.6,13,538.6,13);L(536,14.3,537.4,15.6);L(537.4,15.6,539.4,15.6);st(cy(.5,.06,W),X(538.9),11.8,.05);st(rb(1,1,.06,.05,W,0),X(539.6),14.4,.05);st(k.plate([[0,-.8],[1.6,0],[0,.8]].map(p=>p.map(v=>v*q)),.06*q,W,0),X(541),13.1,.05)}
 lb('HQLM-1720WR',361.8,32.8,2.4);lb('4K',381.4,32.8,2.5);

 /* rear. px = pixel of the catalogue drawing (check/rear.png) */
 const X=p=>(p-30)*.2262,YY=p=>(p-36)*.2262,z0=145,r=(o,x,y,z)=>at(R,o,x,y,z),arrow=(x,y,rot=0)=>{const g=G();put(g,bx(3.2,.5,.05,W),-1.2,0);g.add(k.plate([[0,-1.2],[2.4,0],[0,1.2]].map(p=>p.map(v=>v*q)),.05*q,W,0));g.rotation.z=rot;r(g,x,y,z0+.04)};
 for(const [x,y] of [[36.9,124],[19.9,206.5],[29.6,267],[366.9,43.9],[391.8,43.9],[366.9,289.8],[391.8,289.8]]){r(phil(2.8,SC,1),x,y,z0);arrow(x-8,y)}
 {const h=holes([[176.9,69],[251,69],[176.9,278.7],[251,278.7]],1.5);h.position.z=(z0+.05)*q;R.add(h)}
 [['fan1',64],['fan2',298.8]].forEach(([id,x])=>{const g=G();g.add(rb(81,81,1.5,2.5,FANP,.004));put(g,cy(30,.1,HOLE),0,0,1.5);put(g,cy(10,1,'#1c1d20'),0,0,1.6);for(let i=0;i<7;i++){const b=bx(18,9,.4,'#24262a');b.position.set(19.5*q,0,1.9*q);b.rotation.x=.1;const p=G();p.rotation.z=i/7*Math.PI*2;p.add(b);g.add(p)}
  const wr=k.mat('#b4b8b9',{metalness:.8,roughness:.3});for(const a of [29,23.5,18,12.5,7])put(g,k.mesh(new T.TorusGeometry(a*q,.75*q,8,56),wr),0,0,4.4);for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,b=bx(32,1.5,1.5,wr);b.position.set(Math.cos(a)*19.5*q,Math.sin(a)*19.5*q,3.4*q);b.rotation.z=a;g.add(b);put(g,ring(4.4,2.4,1.4,wr),Math.cos(a)*35.2,Math.sin(a)*35.2,2.6);put(g,phil(3,NI,1.4),Math.cos(a)*35.2,Math.sin(a)*35.2,3);put(g,phil(2.8,SC,1),Math.cos(a)*46.7,Math.sin(a)*46.7,1.5)}r(g,x,64,z0);k.part(id,g,{zoom:7.5})});
 /* wall mount plate, 11.7 mm off the back */
 {const s=k.shape([[152.5,117],[155.5,114.5],[272.5,114.5],[275.5,117],[275.5,230.7],[152.5,230.7]].map(([x,y])=>[(x-CX)*q,(CY-y)*q]));for(const x of [164,264])for(const y of [124,224]){const h=new T.Path;h.absarc((x-CX)*q,(CY-y)*q,2*q,0,Math.PI*2);s.holes.push(h)}
  const g=G();k.put(g,k.ext(s,2*q,SH,.004),0,0,(z0+9.7)*q);for(const [a,b,c,d] of [[152.5,275.5,114.5,116.5],[152.5,275.5,228.7,230.7]])put(g,bx(b-a,d-c,10.2,SH),(a+b)/2-CX,CY-(c+d)/2,z0+5.1);
  put(g,rb(69.8,11.5,2,2,SH,.004),0,CY-109.4,z0);put(g,rb(117.8,12.5,2,2,SH,.004),0,CY-237.4,z0);for(const x of [188.9,238.9])for(const y of [108.6,239])put(g,phil(4.4,SC,1.6),x-CX,CY-y,z0+2);
  R.add(g);k.part('vesa',g,{zoom:10,at:[0,(CY-172)*q,(z0+12)*q]})}
 /* name plate */
 r(k.frame(75.3*q,50*q,.05*q,.35*q,.3*q,W),98,228.8,z0+.03);tx(R,'COLOR MONITOR',76.5,207.3,2.5,z0+.06);tx(R,'MODEL HQLM-1720WR',81.5,212,2.5,z0+.06);
 /* mains: the inlet stands upright, earth contact at its left */
 {const g=G(),b=G();b.rotation.z=Math.PI/2;b.add(k.plate([[-26,0],[-18,-9],[-16,-12.3],[16,-12.3],[18,-9],[26,0],[18,12],[-18,12]].map(p=>p.map(v=>v*q)),1.6*q,'#0d0e0f',.006));put(b,rb(30,24,3,3,'#141617',.01),0,0);put(b,k.plate([[-12.4,-8],[12.4,-8],[12.4,3.5],[7.8,8.8],[-7.8,8.8],[-12.4,3.5]].map(p=>p.map(v=>v*q)),.1*q,HOLE,0),0,0,3);for(const [x,y] of [[-7,2],[7,2],[0,-3]])put(b,bx(2,4.4,1,NI),x,y,3.4);for(const x of [-19.9,19.9])put(b,cy(3.3,2.2,NI,{seg:6}),x,0,1.6);g.add(b);r(g,29,180.5,z0);k.part('acin',g,{zoom:6});
  const w=k.cable([[0,16,4],[14,16,5],[19,16,8],[19,9,8],[23,8.5,8],[26,7,10],[26,-7,10],[23,-8.5,8],[19,-9,8],[19,-16,8],[14,-16,5],[0,-16,4]].map(p=>p.map(v=>v*q)),1.1*q,NI),l=G();l.add(w);r(l,29,180.5,z0);k.part('lock',l,{zoom:6,at:[25*q,0,10*q]});tx(R,'AC IN\n100-120V\n200-240V',53.8,180.5,2.2,z0+.06);
  const s=G();s.add(rb(15.9,21.8,1.6,.8,'#0d0e0f',.006));const t=rb(11,15.4,3.4,.5,'#17191a',.02);t.rotation.x=.1;s.add(t);r(s,35,140,z0);k.part('mainsw',s,{zoom:6,press:1});tx(R,'POWER',53.8,140,2.9,z0+.06)}
 for(const [x,a,b] of [[9.2,160.8,236],[418.7,61,137],[418.7,206,281.4]]){const P=[[a+3,0],[a+3,8],[a+4.5,12.5],[a+9,15.2],[(a+b)/2,15.2],[b-9,15.2],[b-4.5,12.5],[b-3,8],[b-3,0]].map(([y,z])=>[(x-CX)*q,(CY-y)*q,(z0+z)*q]),o=k.cable(P,2.8*q,BK2);R.add(o)}
 /* connector panel */
 const C=(o,x,y,z=0)=>r(o,X(x),YY(y),z0+z),ct=(s,x,y,h=2.7,o={})=>tx(R,s,X(x),YY(y),h,z0+.06,o),cl=(x0,y0,x1,y1,t=.35)=>{const w=Math.max(t,Math.abs(X(x1)-X(x0))),h=Math.max(t,Math.abs(YY(y1)-YY(y0))),n=Math.ceil(Math.max(w,h)/12),v=h>w;for(let i=0;i<n;i++){const u=(i+.5)/n;C(bx(v?w:w/n,v?h/n:h,.05,W),v?(x0+x1)/2:x0+(x1-x0)*u,v?y0+(y1-y0)*u:(y0+y1)/2,.05)}};
 {cl(1540,249,1727,249);cl(1540,249,1540,515);cl(1467,515,1540,515);cl(1467,515,1467,1280);cl(1467,1280,1885,1280);cl(1727,249,1727,1280);cl(1727,369,1885,369);cl(1885,369,1885,1280);for(const y of [515,711,927,1111])cl(1727,y,1885,y);cl(1467,1111,1727,1111);
  for(const [n,x0,y0,x1,y1,l,t] of [['SDI',1540,249,1632,280,1,1],['LAN',1467,1111,1528,1138,1,1],['HDMI',1794,485,1885,515,0,0],['RS-485',1794,711,1885,740,0,1],['AUDIO',1780,1250,1885,1280,0,0]]){const x=l?x1:x0,y=t?y1:y0;cl(x,y0,x,y1);cl(x0,y,x1,y);ct(n,l||n=='RS-485'?(x0+x1)/2:(x0+x1)/2-8,(y0+y1)/2,2.6)}
  for(const [x,y] of [[1660,340],[1660,420],[1660,499],[1660,579],[1652,729],[1652,870],[1652,1012],[1707,938],[1745,430],[1743,1180]])C(phil(2.1,SC,.8),x,y);for(const [x,y] of [[1638,637],[1638,1101],[1750,697]])C(phil(2.8,SC,1),x,y);
  arrow(X(1638)-8,YY(637));arrow(X(1638)-8,YY(1101));arrow(X(1750),YY(697)-8,-Math.PI/2);
  C(rb(19.4,15.2,1,.3,CH,.004),1789,327);C(phil(2.8,SC,1),1760,327,1);
  const bnc=(id,x,ys)=>{const g=G();for(const y of ys)put(g,RP.bnc(),X(x)-CX,CY-YY(y));g.position.z=z0*q;R.add(g);k.part(id,g,{zoom:5.5,at:[(X(x)-CX)*q,(CY-YY((ys[0]+ys[1])/2))*q,10*q]})};
  for(const [id,x,i,o,t] of [['a1',1689,367,447,1636],['b1',1689,527,607,1636],['b2',1670,694,766,1621],['b3',1670,835,908,1621],['b4',1670,977,1048,1621]]){bnc(id,x,[i,o]);const m=(i+o)/2;ct('IN',t,i-2,2.3);ct('OUT',t-3,o+2,2.3);cl(t,i+12,t,o-12,.25);C(k.plate([[-1.7,1.1],[1.7,1.1],[0,-1.5]].map(p=>p.map(v=>v*q)),.05*q,W,0),t,m,.03);ct('CH-'+id.toUpperCase(),id[0]=='a'||id=='b1'?1584:1584,m,2.6)}
  ct('12G/3G/HD',1610,298,2.4);cl(1615,312,1652,312);cl(1615,312,1615,628);cl(1615,628,1636,628);ct('3G/HD',1518,553,2.4);ct('Quad',1522,577,2.4);cl(1552,483,1582,483);cl(1552,483,1552,1073);cl(1552,1073,1617,1073);
  {const g=G();g.add(rb(11.2,20,.9,.2,NI,.004));g.add(k.frame(6.6*q,14.4*q,2.2*q,.6*q,.8*q,NI));put(g,bx(5.2,13,.1,HOLE),0,0,1);put(g,bx(1.7,10.4,1,'#101112'),.3,0,1.4);C(g,1784,430);k.part('hdmi',g,{zoom:5})}
  {const g=G();for(const y of [791,880]){const c=RP.rj(17.4,14.8);c.rotation.z=-Math.PI/2;put(g,c,X(1774)-CX,CY-YY(y))}g.position.z=z0*q;R.add(g);k.part('rs485',g,{zoom:5,at:[(X(1774)-CX)*q,(CY-YY(835))*q,4*q]});ct('IN',1822,791,2.3);ct('OUT',1831,880,2.3)}
  {const g=G(),p=[[-3.9,9.6],[3.9,8.2],[3.9,-8.2],[-3.9,-9.6]].map(a=>a.map(v=>v*q));g.add(rb(12.4,33.4,1,2.4,NI,.006));g.add(k.plate(p,5.6*q,NI,.03));put(g,k.plate(p.map(([x,y])=>[x*.86,y*.93]),.3*q,'#0c0d10',.002),0,0,5.5);for(let c=0;c<3;c++)for(let i=0;i<5;i++){const z=G();z.add(cy(.62,.15,GOLD,{seg:12}));put(z,cy(.35,.05,'#050506',{seg:10}),0,0,.15);put(g,z,-2.3+c*2.3,(i-2)*-2.9+(c==1?-.7:.7),5.75)}for(const y of [-12.6,12.6]){put(g,cy(2.9,5,NI,{seg:6}),0,y);put(g,cy(1.5,.1,'#0b0c0d'),0,y,5)}C(g,1772,1012);k.part('premote',g,{zoom:5});ct('PARALLEL\nREMOTE',1836,1012,1.9)}
  {const o=G(),g=RP.rj(17.4,16);g.rotation.z=-Math.PI/2;o.add(g);C(o,1661,1181);k.part('lan',o,{zoom:5})}
  {const g=G();for(const y of [1150,1212]){const o=G();o.add(cy(6.4,1.2,NI));o.add(cy(4.6,3,'#17181b'));o.add(k.tube(4.2*q,4.2*q,3.5*q,9*q,NI));put(o,cy(3.5,.3,'#17181b'),0,0,6);put(o,cy(1.5,.2,HOLE),0,0,6.3);put(g,o,X(1772)-CX,CY-YY(y))}g.position.z=z0*q;R.add(g);k.part('aout',g,{zoom:5,at:[(X(1772)-CX)*q,(CY-YY(1181))*q,9*q]});ct('L',1809,1150,2.3);ct('R',1812,1210,2.3);ct('OUT',1840,1181,2.3)}}
 /* options drawn in the manual: handle GR-1720 and fixed stand STD-1720 (printed page 61) */
 {const g=G(),d=90.7,h=8.2;const on=(o,x,z,dy)=>{const f=k.face(null,'top',0,(CY-h+dy)*q,0);k.put(f,o,(x-CX)*q,z*q,0);g.add(f)};for(const x of [144.5,283.5]){on(rb(37.5,25,3,3,BK2,.02),x,d,0);on(rb(33,21,3.5,3,BK2,.03),x,d,3)}for(const x of [147.7,280.3])on(phil(4,NI,1.2),x,d,6.5);
  for(let i=0;i<7;i++){const w=[];for(let j=0;j<=10;j++){const u=j/10;w.push([(161+u*106-CX)*q,(CY-h+7+Math.sin(u*Math.PI)*1.6)*q,-(d-8.7+i*2.9)*q])}g.add(k.cable(w,1.5*q,BK2))}k.scene.add(g);k.part('handle',g,{zoom:7,n:[0,.8,.6],at:[0,(CY)*q,-d*q]})}
 {const g=G(),lay=(p,y0,t,hs=[])=>{const s=k.shape(p.map(([x,d])=>[(x-CX)*q,d*q]));for(const [x,d] of hs){const h=new T.Path;h.absarc((x-CX)*q,d*q,3*q,0,Math.PI*2);s.holes.push(h)}const f=k.face(null,'top',0,(CY-y0-t)*q,0);f.add(k.ext(s,t*q,SH,.006));g.add(f)},wall=(d0,d1,y0,y1)=>{const o=bx(300,y1-y0,d1-d0,SH);o.position.set(0,(CY-(y0+y1)/2)*q,-(d0+d1)/2*q);g.add(o)};
  const T0=2.5,c=9;lay([[64,-12+c],[67,-12+3],[73,-12],[108,-12],[121,2],[307,2],[320,-12],[355,-12],[361,-9],[364,-3],[364,28],[64,28]],327-T0,T0,[[89,-4],[339,-4]]);
  lay([[64,118],[364,118],[364,161],[361,167],[355,170],[320,170],[300,150],[128,150],[108,170],[73,170],[67,167],[64,161]],327-T0,T0,[[89,162],[339,162]]);
  wall(25.5,28,309,327);wall(118,120.5,305,327);lay([[64,25.5],[364,25.5],[364,50],[64,50]],309,T0);lay([[64,53],[364,53],[364,120.5],[64,120.5]],305,T0);wall(50,53,305,309+T0);
  k.scene.add(g);k.part('stand',g,{n:[-.3,.4,1],at:[(90-CX)*q,(CY-326)*q,6*q],zoom:9})}
};
