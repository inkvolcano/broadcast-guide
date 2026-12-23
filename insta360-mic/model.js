/* Insta360 Mic, 3D model of the transmitter, the receiver and the charging case. Scale: 0.1 unit per mm.
   Sizes as published: transmitter 38 mm across and 12.2 mm thick, receiver 55.8 x 27.65 x 21 mm, charging case 122 x 42.2 x 61.9 mm.
   Positions are measured in the square-on drawings on the manual pages "Transmitter (TX)", "Receiver (RX)" and "Charging Case"; colors from product photos of the Mic Pro, whose receiver, case and accessories are the same.
   All numbers are millimetres. +z is the side with the screen. */
const MP={door:{open:'Open the charging case',close:'Close the charging case',set(){}}};
MP.build=k=>{
 const T=k.T,put=k.put,PI=Math.PI,root=k.group(null,0,0,0);root.scale.setScalar(.1);
 const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const mk=(c,o)=>{const m=new T.MeshStandardMaterial({color:c,roughness:.6,metalness:.15,side:T.DoubleSide,shadowSide:T.BackSide,...o});m.color.convertSRGBToLinear();return m};
 const noise=canvas(256,256,(g,w,h)=>{const d=g.createImageData(w,h);let s=7;for(let i=0;i<d.data.length;i+=4){s=s*16807%2147483647;const v=110+s%70;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)});
 const BODY=mk('#161719',{roughness:.55,metalness:.3}),EDGE=mk('#202225',{roughness:.45,metalness:.45}),SHELL=mk('#111214',{roughness:.6}),INNER=mk('#0c0d0e',{roughness:.8}),SEAM='#050506',PIT=k.mat('#020203',{roughness:1,metalness:0,envMapIntensity:0}),GLASS=mk('#050506',{roughness:.12,metalness:.1,envMapIntensity:.45}),PIN=k.mat('#c9b27a',{metalness:.9,roughness:.3}),RED=mk('#b3141a',{roughness:.4,metalness:.3});
 const surf=(pos,idx,m,uv)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(uv||new Array(pos.length*2).fill(0),2));g.setIndex(idx);g.computeVertexNormals();return k.mesh(g,m)};
 const grid=(rows,m,uvs)=>{const n=rows[0].length,idx=[];for(let j=0;j<rows.length-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;idx.push(a,a+n,a+1,a+1,a+n,a+n+1)}return surf(rows.flat(),idx,m,uvs?.flat(2))};
 const line=(pts,r=.1,m=SEAM,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed,'catmullrom',.02),Math.max(24,pts.length*2,Math.min(700,Math.round(pts.reduce((s,p,i)=>i?s+Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1],p[2]-pts[i-1][2]):0,0)/.5))),r,5,!!closed),m);
 const rr=(w,h,r,x=0,y=0,n=10)=>{const o=[];for(const [a,b,q] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let i=0;i<=n;i++){const t=(q+i/n)*PI/2;o.push([x+a*(w/2-r)+r*Math.cos(t),y+b*(h/2-r)+r*Math.sin(t)])}return o};
 const shape=(p,holes=[])=>{const s=new T.Shape(p.map(q=>new T.Vector2(...q)));for(const h of holes)s.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));return s};
 /* solid between z=z1 (front) and z=z0 (back) with a small rounded edge */
 const ext=(p,z0,z1,b,m,holes,seg=3)=>{const g=new T.ExtrudeGeometry(shape(p,holes),{depth:z1-z0-2*b,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:seg,curveSegments:24});g.translate(0,0,z0+b);return k.mesh(g,m)};
 const flat=(p,m,z=0,holes)=>{const g=k.mesh(new T.ShapeGeometry(shape(p,holes),24),m);g.position.z=z;return g};
 const side=(g,rx,ry,x,y,z)=>{const f=new T.Group;f.position.set(x,y,z);f.rotation.set(rx,ry,0);g.add(f);return f};
 const lathe=(p,m,n=96)=>{const e=new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);e.rotateX(PI/2);return k.mesh(e,m)};
 const ring=(p,z,m,r=.09)=>line(p.filter((q,i,a)=>!i||Math.hypot(q[0]-a[i-1][0],q[1]-a[i-1][1])>.02).map(q=>[q[0],q[1],z]),r,m,1);

 /* ---------------- transmitter. Middle at 0, screen towards +z ---------------- */
 const R=19,ZT=4.5,ZB=-4.1;
 const grille=canvas(368,140,(g,w,h)=>{g.fillStyle='#2b2d30';g.fillRect(0,0,w,h);g.fillStyle='#050506';for(let y=5;y<h;y+=10)for(let x=5+(y/10&1)*5;x<w;x+=10){g.beginPath();g.arc(x,y,3,0,7);g.fill()}});
 const TX=(named)=>{const g=new T.Group,P=(id,o,q)=>named?k.part(id,o,q):o;
  g.add(lathe([[R,ZB],[R,ZT]],BODY),lathe([[R,ZT],[18.85,5.1],[18.2,5.75],[17.2,6.08],[16,6.1],[15.8,5.95]],EDGE),lathe([[10.6,-6.1],[14.6,-5.95],[17,-5.45],[18.4,-4.75],[19,ZB]],BODY));
  g.add(ring([...Array(97)].map((_,i)=>[19.01*Math.cos(i*PI/48),19.01*Math.sin(i*PI/48)]).slice(0,96),ZT,SEAM,.07),ring([...Array(96)].map((_,i)=>[19.01*Math.cos(i*PI/48),19.01*Math.sin(i*PI/48)]),ZB,SEAM,.07));
  {const s=new T.Group,c=[];s.add(put(new T.Group,k.mesh(new T.CircleGeometry(15.8,96),GLASS),0,0,0).parent);
   const a0=-Math.asin(10.4/14.95);for(let i=0;i<=80;i++){const a=a0+(PI-2*a0)*i/80;c.push([14.95*Math.cos(a),14.95*Math.sin(a)])}
   const low=new T.CatmullRomCurve3([[-10.75,-10.4],[-9.4,-10.95],[-8,-10.3],[-6.3,-9.4],[-4.6,-9.6],[-2.4,-10.6],[0,-10.95],[2.4,-10.6],[4.6,-9.6],[6.3,-9.4],[8,-10.3],[9.4,-10.95],[10.75,-10.4]].map(p=>new T.Vector3(p[0],p[1],0))).getPoints(60).map(p=>[p.x,p.y]);
   s.add(flat([...c,...low.slice(1,-1)],mk('#191922',{roughness:.75,metalness:0,envMapIntensity:.2}),.03));
   put(s,k.text('Insta360',{h:4.6,color:'#c4c4cc'}),0,.6,.06);put(g,s,0,0,6.02);P('e-ink-screen',s,{zoom:6});
   const ic=new T.Group,G='#8b8d92';put(ic,k.ring(1.02,.8,.03,G),0,0,0);put(ic,k.box(.75,.7,.03,'#050506'),0,.85,.01);put(ic,k.box(.2,1.05,.03,G),0,.62,.03);put(s,ic,-6,-11.75,.04);const i2=new T.Group;i2.add(k.ring(1.02,.84,.03,G),k.cyl(.55,.03,G));put(s,i2,5.95,-11.75,.04)}
  /* side parts: angle counted from the right, against the clock */
  const on=(a,z=.2)=>{const f=new T.Group;f.position.set(R*Math.cos(a),R*Math.sin(a),z);f.rotation.set(PI/2,a+PI/2,0,'ZXY');f.rotation.set(0,0,0);const m=new T.Matrix4,n=new T.Vector3(Math.cos(a),Math.sin(a),0),zz=new T.Vector3(0,0,1),t=new T.Vector3().crossVectors(zz,n);m.makeBasis(t,zz,n);f.quaternion.setFromRotationMatrix(m);g.add(f);return f};
  const patch=(a,w,h,off,m,z=.2,r=1.5)=>{const rows=[];for(let j=0;j<=20;j++){const u=j/20*2-1,y=u*h/2,ins=Math.max(0,Math.abs(y)-(h/2-r)),x0=w/2-r+Math.sqrt(Math.max(0,r*r-ins*ins)),row=[];for(let i=0;i<=30;i++){const x=(i/15-1)*x0,b=a+x/R;row.push([(R+off)*Math.cos(b),(R+off)*Math.sin(b),z+y])}rows.push(row)}return grid(rows,m,rows.map((q,j)=>q.map((_,i)=>[i/30,j/20])))};
  {const o=new T.Group;o.add(patch(PI/2,18.3,6.2,.02,mk('#0c0d0e')),patch(PI/2,17.1,5.2,.06,mk('#8a8a8a',{map:grille,roughness:.6}),.2,1.1));g.add(o);P('microphones',o,{zoom:6,n:[0,1,0],at:[0,19,.2]})}
  const but=(id,x,m,sym)=>{const a=-PI/2+Math.asin(x/R),f=on(a),o=new T.Group;o.add(k.ring(3.45,3.2,.2,mk('#0a0b0c')));o.add(lathe([[3.2,-.6],[3.2,.35],[2.95,.6],[2.4,.62],[1.9,.5],[0,.45]],m,48));if(sym){put(o,k.ring(1.15,.92,.03,'#a9abb0'),0,0,.55);put(o,k.box(.8,.6,.03,'#232427'),0,.95,.56);put(o,k.box(.22,1.1,.03,'#a9abb0'),0,.7,.6)}f.add(o);P(id,o,{press:1,zoom:5});return f};
  but('tx-power-button',-11.1,mk('#232427',{roughness:.5}),1);but('record-button',11.1,RED);
  {const f=on(-PI/2),o=new T.Group;o.add(flat(rr(11,4.3,2.1),mk('#0a0b0c'),.08));const u=k.usbc();u.scale.setScalar(8.94/.36);u.scale.z=3;put(o,u,0,0,.1);f.add(o);P('tx-usb-port',o,{zoom:6})}
  /* two short slots on each side: the upper one is the light. The card slot is on the side of the power button */
  const slot=(a,m)=>{const o=new T.Group;o.add(patch(a,3.5,1.5,.02,mk('#08090a'),-2.4,.74),patch(a,3.05,1.05,.06,m,-2.4,.52));g.add(o);return o};
  const LG=mk('#1fc05a',{emissive:'#1fc05a',emissiveIntensity:.5}),LR=mk('#e0242b',{emissive:'#e0242b',emissiveIntensity:.45});
  for(const q of [-1,1]){const A=y=>q>0?Math.asin(y/R):PI-Math.asin(y/R),v=y=>({zoom:5,n:q>0?[.8,.2,1]:[-1,.12,0],at:[q*19,y,-2.4]});P(q<0?'function-light':'recording-light',slot(A(3.4),q<0?LG:LR),v(3.4));P('side-slots',slot(A(-2.1),mk('#030303')),v(-2.1))}
  {const o=new T.Group,z=1.14;o.add(patch(PI,9.9,4,.02,mk('#050506'),z,1.05),patch(PI,9.55,3.65,.07,mk('#1d1f22',{roughness:.5,metalness:.3}),z,.9),patch(PI,9.3,1.1,.1,mk('#08090a'),.6,.3));g.add(o);P('card-slot',o,{zoom:5,n:[-1,.12,0],at:[-19,0,z]})}
  /* back */
  {const b=side(g,0,PI,0,0,-6.1),o=new T.Group;b.add(o);o.add(k.mesh(new T.CircleGeometry(10.62,72),mk('#1d1e21',{roughness:.6})),k.ring(10.6,10.25,.05,SEAM));
   for(const q of [-1,1])o.add(flat([[q*5.5,7.6],[q*6.7,7.6],[q*7.7,6.2],[q*7.7,-6],[q*6.6,-7.6],[q*5.5,-7.6],[q*5.5,.8],[q*6.6,.8],[q*6.6,2],[q*6.6,7.4]].slice(1,8).concat([[q*6.4,.9]]),PIT,.04));P('clip-slots',o,{zoom:6});
   const c=new T.Group;[-3.3,-1.1,1.1,3.3].forEach((x,i)=>{put(c,k.ring(.85,.72,.05,SEAM),x,-13.6+(Math.abs(x)>2?.35:0),.2);put(c,k.cyl(.72,.1,PIN),x,-13.6+(Math.abs(x)>2?.35:0),.16)});b.add(c);P('tx-contacts',c,{zoom:5})}
  return g};
 const tx=TX(1);put(root,tx,-102,19.4,6);

 /* ---------------- receiver. x from the middle, y=0 at its underside, z=0 at the front ---------------- */
 const rx=new T.Group;put(root,rx,97,5.6,16);const DX=21.8,DY=12.8,HB=17.6;
 {const full=rr(55.4,HB,5.4,0,HB/2);
  rx.add(ext(full,-27.65,-3.9,.8,BODY,[],4));
  /* front plate with the round notch for the dial */
  const nr=6.75,F=[];const y1=DY-Math.sqrt(nr*nr-(27.7-DX)**2),x1=DX-Math.sqrt(nr*nr-(HB-DY)**2);const a1=Math.atan2(y1-DY,27.7-DX),a2=Math.atan2(HB-DY,x1-DX);
  for(const [x,y] of full)if(!(Math.hypot(x-DX,y-DY)<nr||x>DX&&y>DY))F.push([x,y]);
  /* start at the top left, go round over the left, the bottom and the right, then follow the notch */
  const L=F.filter(p=>p[0]<0||p[1]<DY).map(p=>p),ord=L.sort((p,q)=>{const f=p=>{let a=Math.atan2(p[1]-HB/2,p[0]);if(a<1)a+=2*PI;return a};return f(p)-f(q)});
  const notch=[];for(let i=0;i<=24;i++){const a=a1-(a1-a2+2*PI)*i/24;notch.push([DX+nr*Math.cos(a),DY+nr*Math.sin(a)])}
  rx.add(ext([[x1,HB],...ord.filter(p=>p[1]<HB-.001||p[0]<x1),[27.7,y1],...notch.slice(1,-1)],-4.4,0,.4,BODY,[],3));
  /* glass and touchscreen */
  const s=new T.Group;s.add(ext(rr(41.2,15.3,4.7),-.2,.18,.12,GLASS));const d=k.screen(41,15.1,1280,MPS.draw);d.traverse(o=>{if(o.geometry?.type==='PlaneGeometry'){const e=new T.ShapeGeometry(shape(rr(41,15.1,4.6)),12),p=e.attributes.position,u=e.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/41+.5,p.getY(i)/15.1+.5);o.geometry=e}});put(s,d,0,0,.2);put(rx,s,-6,8.75,0);k.part('touchscreen',s,{zoom:8});
  /* dial */
  const g=new T.Group,O=[],n=20;for(let i=0;i<n;i++)for(const [u,r] of [[.04,5.3],[.2,5.85],[.55,5.85],[.72,5.3]]){const a=(i+u)/n*2*PI;O.push([r*Math.cos(a),r*Math.sin(a)])}
  g.add(ext(O,-3,.5,.15,mk('#17181a',{roughness:.5,metalness:.4})),lathe([[5,.5],[4.75,.75],[4.2,.78],[3.95,.62]],k.mat('#a7abb1',{metalness:.8,roughness:.3})),put(new T.Group,k.cyl(3.95,.1,mk('#1d1e21')),0,0,.5).parent);put(rx,g,DX,DY,0);k.part('dial',g,{turn:1,zoom:5});
  /* top cover: a low hill with flat top */
  const q=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)},hh=(x,z)=>HB-.12+3.1*Math.min(q(x,-23,-13.7),q(-x,-24,-14.7))*Math.min(q(-z,2.6,5.8),q(z,-26.6,-20.2)),tl=new T.Group,X=[...Array(61)].map((_,i)=>-22.9+i*46.8/60),Z=[...Array(41)].map((_,i)=>-2.7-i*23.6/40);
  tl.add(grid(Z.map(z=>X.map(x=>[x,hh(x,z),z])),SHELL));const seg=(a,b)=>line([...Array(17)].map((_,i)=>{const x=a[0]+(b[0]-a[0])*i/16,z=a[1]+(b[1]-a[1])*i/16;return [x,hh(x,z)+.03,z]}),.1),T1=[[6.25,-4.4],[6.25,-19.4],[7,-20.1],[10.8,-20.1],[10.8,-25.4]];
  for(const w of [1,-1])for(let i=0;i<T1.length-1;i++)tl.add(seg([w*T1[i][0],T1[i][1]],[w*T1[i+1][0],T1[i+1][1]]));tl.add(seg([-6.25,-4.4],[6.25,-4.4]));const ds=line([[-4.3,hh(0,-18.1)+.15,-18.1],[4.3,hh(0,-18.1)+.15,-18.1]],.32,'#1d1e21');tl.add(ds);rx.add(tl);k.part('slot-cover',tl,{zoom:7,n:[0,1,0],at:[0,HB+3,-14]});
  /* right end: power button. Left end: two jacks */
  {const f=side(rx,0,PI/2,27.7,10,-13.8),o=new T.Group;o.add(k.ring(0,0,0,SEAM));o.clear();o.add(flat(rr(8.4,4.3,1.6),mk('#08090a'),.03));const b=ext(rr(8,3.9,1.4),-.4,.85,.3,EDGE);o.add(b);f.add(o);k.part('rx-power-button',o,{press:1,zoom:6})}
  {const f=side(rx,0,-PI/2,-27.7,9.5,-14.55),o=new T.Group;o.add(flat(rr(18.7,7.8,3.85),mk('#0f1012'),.04));f.add(o);const jack=(id,x,m)=>{const j=new T.Group;j.add(lathe([[3.35,.02],[3.35,.45],[2.95,.5],[2.05,.42],[1.8,.1],[1.75,-3]],m,56));put(j,k.cyl(1.76,.1,PIT),0,0,.05);put(f,j,x,0,.05);k.part(id,j,{zoom:5})};jack('camera-output',-5.45,RED);jack('headphone-jack',5.45,mk('#0b0c0d',{roughness:.4}));}
  /* back: USB-C, contacts for the adapter, charging contacts */
  {const f=side(rx,0,PI,0,0,-27.65),u=new T.Group;u.add(flat(rr(9.9,3.7,1.8),mk('#08090a'),.03));const c=k.usbc();c.scale.setScalar(8.94/.36);c.scale.z=3;put(u,c,0,0,.05);put(f,u,-15.4,10.7,0);k.part('rx-usb-port',u,{zoom:6});
   const p=new T.Group;p.add(flat(rr(10.3,2.5,1.2),mk('#08090a'),.03));for(let i=0;i<4;i++)put(p,k.cyl(.8,.12,PIN),(i-1.5)*2.68,0,.06);put(f,p,14.8,11.1,0);k.part('rx-contacts',p,{zoom:6});
   const a=new T.Group;a.add(flat([...rr(10.9,16.4,1.6,0,8.3)],mk('#151618'),.04));a.add(line([[-5.45,.5,.05],[-5.45,15,.05],[-5,16.1,.05],[-3.9,16.5,.05],[3.9,16.5,.05],[5,16.1,.05],[5.45,15,.05],[5.45,.5,.05]],.09));put(a,k.cyl(1.1,.1,PIN),0,11.1,.06);for(const x of [-3.55,3.55])for(const y of [8.3,11.1,14])put(a,k.cyl(.62,.1,PIN),x,y,.06);f.add(a);k.part('expansion-interface',a,{zoom:6});
   /* USB-C adapter */
   const ad=new T.Group,bd=ext(rr(11,22,2.4,0,5.6),0,4.4,.7,mk('#141517'));ad.add(bd);ad.add(ring(rr(8,18,1.6,0,6.2),4.42,'#26282b',.12));const tr=flat([[-1.1,13],[1.1,13],[0,14.6]],k.mat('#8b8d92'),4.45);ad.add(tr);const pl=ext(rr(8.25,2.4,1.18),0,6.6,.15,k.mat('#c3c7cc',{metalness:.85,roughness:.28}));pl.rotation.x=PI/2;put(ad,pl,0,-5.4,2.2);const hole=flat(rr(6.9,1.2,.58),PIT,0);hole.rotation.x=PI/2;put(ad,hole,0,-12.04,2.2);put(f,ad,0,.6,.1);k.part('usb-c-adapter',ad,{zoom:7});k.extra('adapter',ad);
   const up=new T.Object3D;f.add(up);k.extra('adapter',up);up.addEventListener('added',()=>{rx.position.y=13.2});up.addEventListener('removed',()=>{rx.position.y=5.6})}
  /* back clip under the receiver */
  {const c=new T.Group;put(c,k.box(11.4,1.2,16,mk('#1b1c1f')),0,-.6,-11);for(const z of [-8,-13.6,-18])put(c,k.box(9,1.8,1,'#101113'),0,-1.9,z);const hg=k.cyl(.75,11.6,'#8b8f95');hg.rotation.y=PI/2;put(c,hg,-5.8,-1.9,-8);const pl=k.mesh(ext(rr(18.6,20.2,2.4),-1,1,.5,mk('#1f2023')).geometry,mk('#1f2023'));pl.rotation.x=PI/2-.085;put(c,pl,0,-3.95,-12.3);rx.add(c);k.part('rx-clip',c,{zoom:7,n:[0,-1,0],at:[0,-5,-12]})}
 }

 /* ---------------- charging case. x from the middle, y=0 at the bottom, z=0 in the middle ---------------- */
 const cs=new T.Group;put(root,cs,0,0,0);const W=122,H=61.9,CR=18.5,ZF=21.1,ZR=-21.1,YS=23.7,ZP=14.4,out=(e=0)=>rr(W-2*e,H-2*e,CR-e,0,H/2,36);
 {/* front half: rim and dark glossy panel */
  const f=new T.Group;f.add(ext(out(),ZP,ZF,1.6,SHELL,[],5));const pn=ext(out(3),ZF-.5,ZF+.12,.3,mk('#08090a',{roughness:.16,metalness:.2,envMapIntensity:.5}));f.add(pn);cs.add(f);k.part('case-front',f,{zoom:16,n:[0,0,1],at:[0,H/2,ZF]});
  /* four lights on the right edge */
  const l=new T.Group;for(let i=0;i<4;i++){const y=20.2-i*3.3,yy=Math.max(0,CR-y),x=61-CR+Math.sqrt(CR*CR-yy*yy);const o=k.cyl(.62,.25,k.mat('#dfe6ea',{emissive:'#dfe6ea',emissiveIntensity:.5}));o.rotation.y=PI/2;o.rotation.order='ZYX';o.rotation.z=-Math.asin(yy/CR);put(l,o,x-.05,y,18.1)}cs.add(l);k.part('case-lights',l,{zoom:8,n:[1,0,.4],at:[60,15,18]});
  /* wall of a half: an open outline swept to the back, rounded at the back edge */
  const half=(lo)=>{const o=out().filter(p=>lo?p[1]<YS:p[1]>YS),edge=[[61,YS],[-61,YS]];let a;if(lo){const i=o.findIndex((p,j)=>j&&p[0]>0&&o[j-1][0]<0);a=[[-61,YS],...o.sort((p,q)=>Math.atan2(p[1]-YS-.01,p[0])-Math.atan2(q[1]-YS-.01,q[0])),[61,YS]]}else a=[[61,YS],...o,[-61,YS]];return a};
  const inset=(p,e)=>{const x=Math.sign(p[0])*Math.max(0,Math.abs(p[0])-(61-CR)),y=p[1]<CR?p[1]-CR:p[1]>H-CR?p[1]-H+CR:0,cx=p[0]-x,cy=p[1]-y,r=Math.hypot(x,y)||1;if(Math.abs(p[1]-YS)<.001)return [p[0]-Math.sign(p[0])*e,p[1]];return [cx+x*(1-e/r),cy+y*(1-e/r)]};
  const shell=(g,A,m,mi,zf)=>{const AR=[...Array(9)].map((_,i)=>i*PI/16),st=[[0,zf],...AR.map(a=>[5-5*Math.cos(a),ZR+5-5*Math.sin(a)])],at=(e,z)=>A.map(p=>[...inset(p,e),z]);g.add(grid(st.map(s=>at(...s)),m));const bk=at(5,ZR),c=[0,A===LID?H/2+8:YS/2+2,ZR];g.add(surf([c,...bk,[...bk[0]]],[...bk.keys()].flatMap(i=>i<bk.length-1?[0,i+2,i+1]:[0,1,i+1]),m));
   const si=[[2,zf],...AR.map(a=>[6-4*Math.cos(a),ZR+6.2-4*Math.sin(a)])];g.add(grid(si.map(s=>at(...s)).map(r=>r.slice().reverse()),mi));const bi=at(6,ZR+2.2),d=[c[0],c[1],ZR+2.2];g.add(surf([d,...bi],[...bi.keys()].flatMap(i=>i<bi.length-1?[0,i+1,i+2]:[0,i+1,1]),mi));g.add(grid([at(2,zf),at(0,zf)],m));
   /* the cut edge along the split */
   for(const e of [0,A.length-1]){const cut=m=>{m.castShadow=false;m.receiveShadow=false;g.add(m)};const q=[...st.map(s=>[...inset(A[e],s[0]),s[1]])],w=[...si.map(s=>[...inset(A[e],s[0]),s[1]])];const L=q.length;cut(surf([...q,...w],[...Array(L-1).keys()].flatMap(i=>{const a=[i,i+1,L+i],b=[L+i,i+1,L+i+1];return (e?[a,b]:[a.reverse(),b.reverse()]).flat()}),m))}};
  const LOW=half(1),LID=half(0),base=new T.Group;cs.add(base);shell(base,LOW,SHELL,INNER,ZP);
  /* deck with the hollows for the two transmitters and the receiver */
  const nest=[[-40,7.9,36.8,12.6,2],[40,7.9,36.8,12.6,2],[0,-8.4,57.5,19,5.4]],dk=flat(rr(117.6,ZP-ZR-3,.5,0,-(ZP+ZR+3)/2),mk('#0f1012',{roughness:.7}),0,nest.map(([x,z,w,d,r])=>rr(w,d,r,x,-z,6).reverse()));dk.rotation.x=-PI/2;put(base,dk,0,YS-.4,0);
  nest.forEach(([x,z,w,d,r],i)=>{const g=new T.Group,c=new T.Group;let dep;
   if(i<2){dep=16.2;const X=[...Array(41)].map((_,j)=>(j/20-1)*w/2),y=q=>Math.min(0,3.8-Math.sqrt(400-q*q));g.add(grid([-d/2,d/2].map(e=>X.map(q=>[q,y(q),e])),INNER));for(const e of [-d/2,d/2])g.add(grid([X.map(q=>[q,0,e]),X.map(q=>[q,y(q),e])],INNER))}
   else{dep=19;const P=rr(w,d,r,0,0,6);P.push(P[0]);g.add(grid([0,-dep].map(y=>P.map(p=>[p[0],y,p[1]])),INNER));const b=flat(P,mk('#0c0d0e'),0);b.rotation.x=-PI/2;put(g,b,0,-dep,0)}
   for(let j=0;j<4;j++){const o=k.cyl(.7,.6,PIN);o.rotation.x=-PI/2;put(c,o,(j-1.5)*2.4+(i==2?-14.8:0),-dep+.1,0)}g.add(c);put(base,g,x,YS-.4,z);k.part(i<2?'nest-tx':'nest-rx',g,{zoom:12,n:[0,1,.16],at:[0,0,0]})});
  /* USB-C port and lower part of the hinge plate on the back */
  const bk=side(cs,0,PI,0,0,ZR),u=new T.Group;u.add(flat(rr(12,4.1,2),mk('#08090a'),.03));const c=k.usbc();c.scale.setScalar(8.94/.36);c.scale.z=3;put(u,c,0,0,.05);put(bk,u,0,7.9,0);k.part('case-usb-port',u,{zoom:7});
  const lowP=rr(100,37.2,9,0,31.5,8),cut=[[-50,23.7],[-38.2,23.7],[-38.2,28.6],[38.2,28.6],[38.2,23.7],[50,23.7]],h1=new T.Group;h1.add(flat([...lowP.filter(p=>p[1]<23.7).sort((a,b)=>Math.atan2(a[1]-23.8,a[0])-Math.atan2(b[1]-23.8,b[0])),...cut.slice().reverse()],mk('#141517',{roughness:.5}),.12));h1.add(ring([...lowP.filter(p=>p[1]<23.7).sort((a,b)=>Math.atan2(a[1]-23.8,a[0])-Math.atan2(b[1]-23.8,b[0])),...cut.slice().reverse()],.14,SEAM,.12));bk.add(h1);k.part('case-hinge',h1,{zoom:14});
  for(const x of [-46,46]){const p=k.rbox(12,24,.8,3,'#0b0c0d',.2);p.rotation.x=PI/2;put(cs,p,x*.62,-.1,-2)}
  /* lid, turning on the hinge */
  const lid=new T.Group,HY=26.2,HZ=ZR+.6;put(cs,lid,0,HY,HZ);const li=new T.Group;put(lid,li,0,-HY,-HZ);shell(li,LID,SHELL,INNER,ZP-.15);
  const lb=side(li,0,PI,0,0,ZR),up=[...lowP.filter(p=>p[1]>23.7).sort((a,b)=>Math.atan2(a[1]-23.6,a[0])-Math.atan2(b[1]-23.6,b[0]))],U=[...up,...cut];lb.add(flat(U,mk('#141517',{roughness:.5}),.12),ring(U,.14,SEAM,.12));
  {const s=side(li,-PI/2,0,0,H,ZP-8.2),o=new T.Group;o.add(flat(rr(26,9,4),mk('#0e0f10'),.03),ring(rr(26,9,4),.04,SEAM,.1));const b=ext(rr(22,4.2,2),0,.5,.2,mk('#26272a'));put(o,b,0,-1.6,0);s.add(o);k.part('case-switch',o,{zoom:9})}
  /* inside of the lid: the two back clips and the tray in the middle */
  const inn=new T.Group;li.add(inn);for(const x of [-41,41]){const c=new T.Group,p=ext(rr(17,19,5.5),0,5,1,mk('#1c1d20'));c.add(p);put(inn,c,x,43,ZR+2.2);k.part('lid-clips',c,{zoom:9,n:[0,0,1],at:[0,0,5]})}
  {const t=new T.Group,w=44,hh=17;for(const x of [-w/2,0,w/2])put(t,k.box(1.4,hh,11,INNER),x,0,5.5);for(const y of [-hh/2,hh/2])put(t,k.box(w+1.4,1.4,11,INNER),0,y,5.5);put(inn,t,0,46,ZR+2.2);k.part('lid-tray',t,{zoom:9,n:[0,0,1],at:[0,0,11]})}
  /* second transmitter, stored on the right, and the adapter in its corner */
  const t2=TX(0);put(cs,t2,40,YS+3.4,7.9);k.part('stored-tx',t2,{zoom:12,n:[.2,1,.16],at:[0,19,0]});
  MP.door.set=v=>{lid.rotation.x=-1.8*v;inn.visible=v>.02;t2.visible=v>.02;dk.visible=v>.02};MP.door.set(0)}
 /* back clip on the transmitter */
 {const c=new T.Group;const b1=ext(rr(13,18,6),-1.6,0,.4,mk('#17181a')),pl=ext(rr(15,31,7.4),-2.2,0,.6,mk('#1f2023'));c.add(b1);pl.rotation.x=-.11;put(c,pl,0,-2.2,-4.2);const hg=k.cyl(.8,11,'#8b8f95');hg.rotation.y=PI/2;put(c,hg,-5.5,7,-2.6);for(const y of [3,-1])put(c,k.box(8,1,2.6,'#101113'),0,y,-2.8);put(tx,c,0,0,-6.1);k.part('tx-clip',c,{zoom:7,n:[0,0,-1],at:[0,0,-7]});k.extra('clip',c)}
 /* windshield: a band over the top half with fur */
 {const w=new T.Group,N=48,rows=[-5,-4,4,5].map((z,i)=>[...Array(N+1)].map((_,j)=>{const a=-.32+(PI+.64)*j/N,r=R+(i==0||i==3?.3:1.5);return [r*Math.cos(a),r*Math.sin(a),z]}));w.add(grid(rows,mk('#17181a')));for(const a of [-.26,PI+.26]){const b=k.box(2.4,3.2,8.6,mk('#101113'));b.rotation.z=a;put(w,b,(R+1.1)*Math.cos(a),(R+1.1)*Math.sin(a),0)}
  let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647,pos=[],idx=[];for(let i=0;i<5200;i++){const a=.35+(PI-.7)*rnd(),z=-4.6+9.2*rnd(),l=4+6*rnd(),da=(rnd()-.5)*.35,dz=z*.5+(rnd()-.5)*5,r=R+1.4,n=pos.length,t=.13;pos.push([r*Math.cos(a-t/R*2),r*Math.sin(a-t/R*2),z],[r*Math.cos(a+t/R*2),r*Math.sin(a+t/R*2),z+.1],[(r+l)*Math.cos(a+da),(r+l)*Math.sin(a+da),z+dz]);idx.push(n,n+1,n+2)}
  w.add(surf(pos,idx,mk('#2a2b2e',{roughness:1,metalness:0})));tx.add(w);k.part('windshield',w,{zoom:8,n:[0,1,.6],at:[0,22,0]});k.extra('windshield',w)}
};
