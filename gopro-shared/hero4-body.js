/* The body of the HERO4 (V 'B' Black, 'S' Silver) and, with o.old, of the HERO3+ and HERO3, in millimeters: 59 x 41 x 21 mm, 30 mm with the lens. Positions are measured from the drawings in the
   manuals (parts pages, card page, battery page) and checked against GoPro's product photos.
   Z: front face 10.5, back face -10.5. o.old: 'p' HERO3+, '3' HERO3. o.mic: 'top' or 'side'. o.name3: color of the 3. door.set(v): battery door 0 = closed, 1 = open. */
const BODY4=(k,door,o={})=>{const S=.2,OLD=o.old,g=GP(k,S),{T,put,rb,grp,ringPts,slab,arc,strip,led,SIL}=g,
 SHELL=k.mat('#16181a',{roughness:.62,envMapIntensity:.5}),PLATE=k.mat('#a8a8a2',{roughness:.42,metalness:.25,envMapIntensity:.6}),BLK=k.mat('#07080a',{roughness:.45,envMapIntensity:.45}),DARK=k.mat('#0c0d0e',{roughness:.85,envMapIntensity:.3}),IN=k.mat('#17191b',{roughness:.7,envMapIntensity:.4}),LINE=k.mat('#0b0c0d',{roughness:.9,envMapIntensity:.2}),GOLD=k.mat('#b08a3c',{metalness:.9,roughness:.35}),
 cam=grp(null,0,.5,0),W=29.5,H=20.5,ZF=10.5,ZB=-10.5,SP=6.6;
 /* open surface between rows of points; m gets both sides */
 const sheet=(p,rows,m)=>{const N=rows[0].length,P=rows.flat().flatMap(q=>[q[0]*S,q[1]*S,q[2]*S]),I=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<N-1;i++){const a=j*N+i,b=a+1,c=a+N,d=b+N;I.push(a,b,c,b,d,c)}const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setIndex(I);e.computeVertexNormals();const q=m.clone();q.side=T.DoubleSide;q.shadowSide=T.BackSide;p.add(k.mesh(e,q))};
 /* outline in pieces, so that the side door, the notch and the battery door are real openings. i = inset, r = corner radius */
 const cr=(cx,cy,r,a,b)=>arc(cx,cy,r,a,b,8),OP=[6,-18.3],NO=[15.3,-15],BX=8.9,BY=-17.5,
 seg={a:(i,r)=>[[W-i,OP[0]],...cr(W-i-r,H-i-r,r,0,90),...cr(-W+i+r,H-i-r,r,90,180),[-W+i,NO[0]]],n:i=>[[-W+i,NO[0]],[-W+i,NO[1]]],l:i=>[[-W+i,NO[1]],[-W+i,BY]],b:(i,r)=>[[-W+i,BY],...cr(-W+i+r,-H+i+r,r,180,270),[BX,-H+i]],c:(i,r)=>[[BX,-H+i],...cr(W-i-r,-H+i+r,r,270,360),[W-i,OP[1]]],d:i=>[[W-i,OP[1]],[W-i,OP[0]]]},
 R=2.1,row=(s,z,i)=>seg[s](i,Math.max(.4,R-i)).map(p=>[p[0],p[1],z]),rnd=(z,s,r)=>[0,15,30,45,60,75,90].map(a=>{const t=a*Math.PI/180;return [z+s*r*Math.sin(t)-s*r,r-r*Math.cos(t)]}),
 F=rnd(ZF,1,1.5),Bk=rnd(ZB,-1,1.1).reverse(),Z0=ZF-2.2,draw=(s,z0,z1)=>{const back=z0==null,front=z1==null;const zs=[];if(back)zs.push(...Bk);else zs.push([z0,0]);zs.push([front?Z0:z1,0]);sheet(cam,zs.map(q=>row(s,q[0],q[1])),o.shell||SHELL);if(front)sheet(cam,[[Z0,0],...F].map(q=>row(s,q[0],q[1])),PLATE)};
 draw('a');draw('l');draw('c');draw('n',-SP);if(OLD)draw('b');else{draw('b',4.7);draw('b',null,-8.7)}draw('d',6.6);draw('d',null,-8.1);
 /* faces */
 {const f=ringPts(2*W-3,2*H-3,[.6,.6]);slab(cam,f,ZF-.12,ZF,PLATE);const nb=(i,x)=>{const r=Math.max(.5,R-i),q=[...cr(W-i-r,H-i-r,r,0,90),...cr(-W+i+r,H-i-r,r,90,180),[-W+i,NO[0]],[-W+x,NO[0]],[-W+x,NO[1]],[-W+i,NO[1]],...cr(-W+i+r,-H+i+r,r,180,270),...cr(W-i-r,-H+i+r,r,270,360)];return q};slab(cam,nb(1.1,1.9),ZB,ZB+.12,SHELL,OLD?[ringPts(32,38.8,[.8,.8],-9.7,-.25)]:[]);
  /* notch at the back edge */
  const len=NO[0]-NO[1],my=(NO[0]+NO[1])/2,p=[];for(let j=0;j<=10;j++){const t=j/10*Math.PI/2;p.push([-W+1.8*Math.sin(t),-SP-1.6+1.6*Math.cos(t)])}p.push([-W+1.8,ZB]);sheet(cam,p.map(q=>[[q[0],NO[0],q[1]],[q[0],NO[1],q[1]]]),IN);
  for(const y of NO){const s=k.shape([[-W,-SP],[-W+1.8,-SP],[-W+1.8,ZB],[-W+1.1,ZB],[-W+.3,ZB+.35],[-W,ZB+1.1]].map(q=>[q[0]*S,-q[1]*S])),m=IN.clone();m.side=T.DoubleSide;const e=k.mesh(new T.ShapeGeometry(s),m);e.rotation.x=-Math.PI/2;e.position.y=y*S;cam.add(e)}
  /* groove around the back */
  const gr=(i,x)=>nb(i,x).map(q=>[q[0],q[1]]),A=ringPts(2*W-3.4,2*H-3.2,[1.1,1.1],.7,0),B=ringPts(2*W-4,2*H-3.8,[.9,.9],.7,0);OLD||slab(cam,A,ZB-.03,ZB+.05,LINE,[B])}
 /* ---------- front ---------- */
 const Fr=k.face(cam,'left',0,0,ZF*S);
 if(OLD){const a=grp(Fr,-17,6.6);a.add(k.frame(13.9*S,16.9*S,.4*S,1*S,.28*S,PLATE));put(a,k.screen(13.1*S,16.1*S,480,(c,w,h,q)=>SCR.lcd(c,w,h,q)),0,0,.1);k.part('lcd',a,{});
  const lt=(y,R,id,c,on)=>{const a=grp(Fr,-6.5,y);a.add(k.cyl((R+.12)*S,.04*S,k.mat('#77776f'),{seg:40}));put(a,k.cyl(R*S,.3*S,k.mat(c,{roughness:.25,envMapIntensity:.6}),{seg:40,top:(R-.3)*S}),0,0,.02);on?led(a,id,{}):k.part(id,a,{})};lt(-6.95,2.75,'wled','#b9b8b2');lt(-13.85,2.6,'fled','#a8140e',1)}
 else{const pn=grp(Fr,-16.7,7.52);pn.add(rb(19.6,20.15,.35,1.1,k.mat('#060708',{roughness:.2,envMapIntensity:.6}),.1));
  const s=k.screen(13.1*S,16.1*S,480,(c,w,h,q)=>SCR.lcd(c,w,h,q)),a=grp(pn,1.13,0,.36);a.add(s);k.part('lcd',a,{});
  const lt=(y,id,c,on)=>{const a=grp(pn,-8.15,y,.35);a.add(rb(.95,5.8,.06,.45,k.mat(c,{roughness:.3})));on?led(a,id,{}):k.part(id,a,{})};lt(4.48,'wled','#3a4a68');lt(-4.52,'fled','#5c1512',1)}
 const PWR=k.mat(OLD=='3'?'#101112':'#8d8d88',{roughness:.7});
 {const a=grp(Fr,-17.1,OLD?-10.2:-10.45);a.add(OLD?k.ring(6.1*S,5.9*S,.05*S,k.mat('#4a4a46')):k.ring(6.7*S,5.95*S,.14*S,k.mat('#8f8f8a',{roughness:.5})));const b=grp(a);b.add(k.cyl(5.9*S,.4*S,k.mat('#adada7',{roughness:.38,metalness:.2,envMapIntensity:.6}),{seg:64,top:5.65*S}));
  const m=k.mesh(new T.TorusGeometry(2.25*S,.27*S,8,44,Math.PI*1.6),PWR);m.rotation.z=Math.PI*.7;m.scale.z=.15;put(b,m,0,1.15,.41);put(b,rb(.55,2.6,.03,.25,PWR),0,2.75,.4);put(b,k.text('mode',{h:1.75*S,color:OLD=='3'?'#101112':'#85857f',w:500}),0,-3.1,.44);k.part('mode',a,{press:1})}
 /* lens: flared base cut off at the top and on the right, hood, rings, glass */
 {const l=grp(Fr,14.5,7),cl=(r,z,t=18.4,x=27.5)=>Array.from({length:97},(_,i)=>{const a=i/96*Math.PI*2;const c=Math.cos(a),q=Math.sin(a),l=Math.pow([r,c>.02?(x-14.5)/c:1e3,q>.02?(t-7)/q:1e3].reduce((v,w)=>v+Math.pow(w,-26),0),-1/26);return [c*l,q*l,z]}),HD=k.mat('#0b0c0e',{roughness:.55,envMapIntensity:.5}),BS=k.mat('#0f1012',{roughness:.6,envMapIntensity:.45});
  sheet(l,[cl(15.5,0),cl(15.4,.35),cl(15,.8),cl(14.1,1.4),cl(13.1,2.1),cl(12.3,3),cl(11.8,4),cl(11.5,5.2),cl(11.4,6.2)],BS);
  const pr=[[11.4,6.2],[11.4,8],[11.25,8.5],[10.9,8.8],[10.4,8.9],[9.6,8.75],[9.3,8.4],[9.15,7.6]];sheet(l,pr.map(q=>cl(q[0],q[1],40,60)),HD);
  sheet(l,[[9.15,7.6],[8.6,7.5],[8.4,7.1],[7.3,6.8],[7.1,6.2]].map(q=>cl(q[0],q[1],40,60)),k.mat('#111316',{roughness:.35,envMapIntensity:.6}));
  put(l,k.cyl(7.1*S,.1*S,k.mat('#040405',{roughness:.7}),{seg:64}),0,0,5.2);const e=k.mesh(new T.SphereGeometry(6.6*S,48,24,0,Math.PI*2,0,Math.PI/2),k.mat('#3a1229',{roughness:.05,metalness:.5,envMapIntensity:1}));e.rotation.x=Math.PI/2;e.scale.set(1,.24,1);put(l,e,0,0,5.25);
  put(l,k.ring(4.2*S,4*S,.03*S,k.mat('#1c0915',{roughness:.3})),0,0,6.5);k.part('lens',l,{at:[0,0,8*S]})}
 if(OLD){/* width of the letters from GoPro's photos */const w=(t,h,c,W,x0,x1,y)=>{const a=k.text(t,{h:h*S,color:c,w:W}),b=new T.Box3().setFromObject(a),d=(b.max.x-b.min.x)/S;a.scale.x*=(x1-x0)/d;put(Fr,a,(x0+x1)/2,y,.05)},P=OLD=='p';w('HERO',3.15,'#101112',500,P?4:6.2,P?18.5:21.8,-15.5);w('3',3.15,o.name3||'#101112',700,P?19.2:22.6,P?22.9:26.3,-15.5);if(P)w('+',2.6,'#101112',700,23.7,26.5,-14.4)}else put(Fr,k.text('HERO4',{h:3.4*S,color:'#101112',w:600}),14.8,-14.8,.05);
 /* ---------- top ---------- */
 const U=k.face(cam,'top',0,H*S,0),dot=(p,x,y,r,id)=>{const a=grp(p,x,y);a.add(k.cyl(r*S,.08*S,LINE,{seg:32}));put(a,k.cyl((r-.2)*S,.12*S,k.mat('#4a1310',{roughness:.35}),{seg:32}));led(a,id,{at:[0,0,.05]})};
 dot(U,-24.5,-5,1.4,'tled');
 {const a=grp(U,-17.1,.3);a.add(k.ring(6.6*S,6.2*S,.06*S,LINE));const b=grp(a);b.add(k.cyl(6.15*S,.45*S,k.mat('#101214',{roughness:.5,envMapIntensity:.5}),{seg:64,top:5.9*S}));put(b,k.mesh(new T.TorusGeometry(2.6*S,.2*S,8,48),k.mat('#3b3f42',{roughness:.45})),0,0,.42);k.part('shutter',a,{press:1})}
 const trio=(p,x,y,id,v)=>{const a=grp(p,x,y);a.add(rb(v?2.1:5,v?5:2.1,.05,1,k.mat('#1f2224',{roughness:.7})));for(const i of [-1,0,1])put(a,k.cyl(.52*S,.02,'#000000',{seg:20}),v?0:i*1.5,v?i*1.5:0,.05);k.part(id,a,{n:[0,0,1]})};
 if(OLD){if(o.mic=='top')trio(U,-6.6,-5.4,'mic')}else{const a=grp(U,-7.1,-5.3);for(const [x,y] of [[-.9,.3],[.8,-.3]]){const q=rb(.6,2.3,.05,.3,k.mat('#000000',{roughness:1}));q.rotation.z=-.75;put(a,q,x,y)}k.part('mic',a,{n:[0,0,1]})}
 /* ---------- right side (seen from the front): side door and connectors. On this face x runs to the back ---------- */
 const Rt=k.face(cam,'rear',W*S,0,0),oz=[-6.6,8.1],om=(oz[0]+oz[1])/2,ow=oz[1]-oz[0],oh=OP[0]-OP[1],oy=(OP[0]+OP[1])/2;
 if(OLD){if(o.mic=='side')trio(Rt,-5.5,12.2,'holes',1)}else{const a=grp(Rt,-3.1,8.6);for(const x of [-1.9,0,1.9])put(a,rb(.7,1.5,.04,.35,k.mat('#000000',{roughness:1})),x,0);k.part('beep',a,{})}
 {const D=1.5,wl=(w,h,x,y)=>put(Rt,k.box(w*S,h*S,D*S,IN),x,y,-D/2);wl(.12,oh,oz[0]-.06,oy);wl(.12,oh,oz[1]+.06,oy);wl(ow,.12,om,OP[0]+.06);wl(ow,.12,om,OP[1]-.06);
  const f=grp(Rt,0,0,-D);put(f,k.box(ow*S,oh*S,.1*S,IN),om,oy,-.05);for(const [x0,x1] of [[oz[0],-3.9],[5.2,oz[1]]])put(f,k.box((x1-x0)*S,2*S,(D-.02)*S,o.shell||SHELL),(x0+x1)/2,OP[1]+1,D/2-.01);
  const port=(id,x,y,w,h,pts)=>{const a=grp(f,x,y);a.add(rb(w,h,.05,.8,DARK));slab(a,pts,.05,.5,SIL,[pts.map(p=>[p[0]*.76,p[1]*.9])]);put(a,k.box(.6*S,(h-3.4)*S,.35*S,'#3c4043'),.1,0,.05);k.part(id,a,{})};
  port('hdmi',-3.6,2,3.6,7.3,[[-1.2,2.9],[.7,2.9],[1.25,2.3],[1.25,-2.3],[.7,-2.9],[-1.2,-2.9]]);
  port('usb',-3.5,-9.6,3.8,8,[[-1.4,2],[-1.4,3.4],[1.4,3.4],[1.4,-3.4],[-1.4,-3.4],[-1.4,-2],[-.7,-1.6],[-.7,1.6]]);
  const s=grp(f,1.4,-8.5);s.add(rb(2.1,12.8,.06,.4,k.mat('#8b9092',{metalness:.6,roughness:.4})));put(s,k.box(1*S,11.4*S,.02,'#000000'),0,0,.07);k.part('sd',s,{});const tx=k.text('MICRO SD',{h:1.25*S,color:'#8d9294',w:600});tx.rotation.z=Math.PI/2;OLD||put(f,tx,3.9,-9.5,.03)}
 {const d=grp(Rt,om,oy),dm=o.shell||SHELL;const h=[oz[1]-om-.12,oh/2-.12];slab(d,[[h[0]-.8,h[1]],[-h[0]+.8,h[1]],[-h[0],h[1]-.8],[-h[0],-h[1]+2],[-3.9-om+.12,-h[1]+2],[-3.9-om+.12,-h[1]],[5.2-om-.12,-h[1]],[5.2-om-.12,-h[1]+2],[h[0],-h[1]+2],[h[0],h[1]-.8]],0,1.5,dm);d.position.z=-1.5*S;k.part('sided',d,{at:[0,0,1.5*S]});k.extra('sided',d)}
 /* ---------- left side: Settings/Tag button in a grooved face. On this face x runs to the front ---------- */
 {const L=k.face(cam,'front',-W*S,0,0),c=document.createElement('canvas');c.width=580;c.height=1440;const q=c.getContext('2d'),u=40;q.strokeStyle=OLD?'rgba(6,7,8,.6)':'rgba(6,7,8,.85)';q.lineWidth=(OLD?.3:.42)*u;q.beginPath();for(let i=-40;i<60;i++){q.moveTo(0,i*1.45*u);q.lineTo(14.5*u,(i*1.45+14.5)*u);if(OLD){q.moveTo(0,i*1.45*u);q.lineTo(14.5*u,(i*1.45-14.5)*u)}}q.stroke();q.globalCompositeOperation='destination-out';const hole=(x,y,R)=>{q.beginPath();q.arc((x+6.6)*u,(18.5-y)*u,R*u,0,7);q.fill()};if(OLD){hole(1.4,-11.9,3.1);if(o.mic=='side'){hole(.8,-1.5,1.6);hole(5.3,9.9,2)}else for(const y of [-3,-1.5,0])hole(1,y,1.6)}else hole(-.5,-10.6,4.2);
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=k.mesh(new T.PlaneGeometry(14.5*S,36*S),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.95,envMapIntensity:.2}));m.castShadow=false;put(L,m,.65,.5,.03);
  if(OLD){if(o.mic=='side'){trio(L,5.3,9.9,'mic',1);const h=grp(L,.8,-1.5);h.add(k.cyl(1*S,.05*S,k.mat('#1f2224',{roughness:.7}),{seg:28}));put(h,k.cyl(.7*S,.02,'#000000',{seg:28}),0,0,.05);k.part('beep',h,{})}else trio(L,1,-1.5,'beep',1);
   const a=grp(L,1.4,-11.9);a.add(k.ring(2.75*S,2.5*S,.05*S,LINE));const b=grp(a);b.add(k.cyl(2.45*S,.3*S,k.mat('#2b2e31',{roughness:.5,envMapIntensity:.5}),{seg:48,top:2.3*S}));const wm=k.mat('#0c0d0e',{roughness:.8});for(const R of [.75,1.25,1.75]){const w=k.mesh(new T.RingGeometry((R-.14)*S,(R+.14)*S,24,1,Math.PI*.25,Math.PI/2),wm);put(b,w,0,-1,.32)}put(b,k.mesh(new T.CircleGeometry(.3*S,16),wm),0,-.9,.32);k.part('wifi',a,{press:1})}
  else{const a=grp(L,-.5,-10.6);a.add(k.ring(3.75*S,3.4*S,.05*S,LINE));const b=grp(a);b.add(k.cyl(3.35*S,.3*S,k.mat('#2b2e31',{roughness:.5,envMapIntensity:.5}),{seg:48,top:3.2*S}));const w=grp(b,0,0,.31),wm=k.mat('#0c0d0e',{roughness:.8});w.rotation.z=-.8;w.add(rb(.75,3,.03,.35,wm));for(const s of [1,-1]){const r=k.mesh(new T.RingGeometry(.35*S,.95*S,24,1,s*Math.PI/2+.6,Math.PI*2-1.2),wm);put(w,r,0,s*1.8,.05)}k.part('tag',a,{press:1})}}
 /* ---------- back. On this face x is to the right seen from behind ---------- */
 const B=k.face(cam,'right',0,0,ZB*S);dot(B,OLD?-26.6:-25.3,13.95,1.4,'rled');
 {const a=grp(B,OLD?-26.5:-25.3,0);a.add(rb(3.1,22.2,.04,.5,k.mat('#000000',{roughness:1})));put(a,rb(1.4,20.4,.06,.3,IN),.3,0,.04);for(let i=0;i<30;i++)put(a,k.box(.8*S,.32*S,.03*S,GOLD),.2,(i-14.5)*.66,.12);k.part('hport',a,{at:[0,0,.05]})}
 if(V=='S'){const gl=grp(B,.95,.35);gl.add(rb(47.5,36.5,.5,1.2,k.mat('#050608',{roughness:.12,envMapIntensity:.6}),.12));const s=k.screen(35.6*S,26.7*S,960,(c,w,h,q)=>SCR.touch(c,w,h,q)),a=grp(gl,-.95,-.15,.52);a.add(s);k.part('touch',a,{});
  const b=grp(B,-24.85,-14.65);b.add(rb(4.1,4.7,.3,.5,k.mat('#33373a',{roughness:.55}),.08));put(b,k.frame(1.9*S,1.5*S,.22*S,.02*S,.1*S,LINE),0,0,.31);k.part('sleep',b,{press:1})}
 if(OLD){/* latch, battery room, battery and door at the back; the bottom is plain. On B x is seen from behind */
  const l=grp(B,-12,0);l.add(rb(6.5,12.5,.05,1,k.mat('#0b0c0d',{roughness:.8})));const sl=grp(l,.4,0,.03);sl.add(rb(4.3,10.6,.55,.7,k.mat('#25282a',{roughness:.55}),.08));put(sl,rb(2.2,9,.05,.9,k.mat('#0f1112',{roughness:.7})),-.3,0,.55);k.part('latch',l,{});
  const x0=-6.3,x1=25.7,y0=-19.65,y1=19.15,rx=(x0+x1)/2,ry=(y0+y1)/2,w=(a,b,c,x,y,z)=>put(B,k.box(a*S,b*S,c*S,IN),x,y,z),dz=11;w(32,.12,dz,rx,y1+.06,-dz/2);w(32,.12,dz,rx,y0-.06,-dz/2);w(.12,38.8,dz,x0-.06,ry,-dz/2);w(.12,38.8,dz,x1+.06,ry,-dz/2);w(32,38.8,.12,rx,ry,-dz);
  const bt=grp(B,rx,ry,-1.6);const bb=rb(30.6,37.2,9,.8,k.mat('#22252a',{roughness:.5}),.1);put(bt,bb,0,0,-9);const tb=rb(6,9,.25,1,k.mat('#c9ccce',{roughness:.7}));put(bt,tb,-9.5,-9,.05);k.part('batt',bt,{n:[0,0,1]});
  const pv=grp(B,x1-.2,ry,-.6),pl=rb(31.7,38.5,.9,.8,o.shell||SHELL,.05);put(pv,pl,-(x1-x0)/2+.2,0,-.2);k.part('bdoor',pv,{n:[0,0,1],at:[-12*S,-6*S,.8*S]});
  door.set=v=>{const a=Math.min(1,v*3),b=Math.max(0,(v-.3)/.7);sl.position.x=(.4-1.1*a)*S;pv.rotation.y=b*Math.PI*.6}
  return {cam,g,S}}
 /* ---------- bottom ---------- */
 const D=k.face(cam,'bottom',0,-H*S,0);
 {const c=document.createElement('canvas');c.width=300;c.height=520;const q=c.getContext('2d');q.strokeStyle='#050606';q.lineWidth=17;q.beginPath();for(let i=-8;i<14;i++){q.moveTo(0,i*52+300);q.lineTo(300,i*52)}q.stroke();const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const m=k.mesh(new T.PlaneGeometry(7.6*S,13.2*S),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.95,envMapIntensity:.2}));m.castShadow=false;const a=grp(D,15,-1.5,.03);a.add(m);k.part('grille',a,{});put(D,k.cyl(.8*S,.02,'#000000',{seg:24}),22,-4)}
 /* battery room and battery */
 {const x0=-W+1.5,x1=BX,zc=-2,zw=13.4,m=IN.clone();m.side=T.DoubleSide;const wl=(w,h,d,x,y,z)=>put(cam,k.box(w*S,h*S,d*S,IN),x,y,z);const wp=[[-W+.06,BY],...cr(-W+R,-H+R,R-.06,180,270),[BX,-H+.06],[BX,-14.6],[-27.4,-14.6],[-27.4,BY]];slab(cam,wp,zc+zw/2,zc+zw/2+.12,IN);slab(cam,wp,zc-zw/2-.12,zc-zw/2,IN);wl(.12,6,zw,x1+.06,-H+3.1,zc);wl(x1-x0,.12,zw,(x0+x1)/2,-H+3.6,zc);wl(.12,2.2,zw,x0+.4,-H+4.1,zc);
  const b=grp(cam,-10,-H+3.1,zc);const bb=k.rbox(33*S,9.6*S,2*S,.5*S,k.mat('#22252a',{roughness:.5}),.06);bb.rotation.x=Math.PI/2;put(b,bb,0,0,0);const tab=rb(5,7,.25,.8,k.mat('#c9ccce',{roughness:.7}));tab.rotation.x=-Math.PI/2+.25;put(b,tab,6,-2.15,-1.5);k.part('batt',b,{n:[0,-1,0]})}
 /* battery door: slides to the left, then turns around its right end */
 {const zc=-2,pv=grp(cam,BX,-H+.7,zc),sl=grp(pv,-BX,H-.7,0),out=[[-W,BY-.15],...cr(-W+R,-H+R,R,180,270),[BX-.15,-H]],inn=[[BX-.15,-H+1.3],...cr(-W+R+.5,-H+R+.2,1.2,270,180),[-W+1.3,BY-.15]],s=k.shape([...out,...inn].map(p=>[p[0]*S,p[1]*S])),e=k.mesh(new T.ExtrudeGeometry(s,{depth:13.2*S,bevelEnabled:false}),o.shell||SHELL);put(sl,e,0,0,-6.6);
  const f=k.face(sl,'bottom',0,-H*S,0),th=grp(f,-24,0);th.add(rb(6.6,11,.04,1.2,k.mat('#2f3235',{roughness:.6}),.01));const tr=k.mesh(new T.ShapeGeometry(k.shape([[.7*S,.9*S],[.7*S,-.9*S],[-.9*S,0]])),LINE);put(th,tr,.4,0,.06);k.part('bdoor',sl,{n:[0,-1,0],at:[-12*S,-H*S,0]});
  door.set=v=>{const a=Math.min(1,v*2.5),b=Math.max(0,(v-.4)/.6);sl.position.x=(-BX-1.9*a)*S;pv.rotation.z=b*Math.PI*.62}}
 return {cam,g,S}};
