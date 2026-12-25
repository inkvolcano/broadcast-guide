/* MRMC DRS, Dual Rail System: one length (a) or two lengths joined (b). Sizes in mm, scaled by 1/95. y 0 = floor; the rail runs along x; the rack and the track motor are on the +z side.
   Given in the manual (PDF p. 17): rail length and 345 mm height. The rest was measured in the photos on PDF p. 1, 6 to 17 and 20, with the 60 mm pitch of the
   screws in the bearing rails as the ruler. The profile comes out at 120 mm wide with slots at 40 mm, as in the photo of its end on PDF p. 1. */
window.DRS_BUILD=(k,id)=>{
 const T=k.T,PI=Math.PI,two=id=='b',mt=(c,r=.6,x)=>k.mat(c,{roughness:r,metalness:.18,...x}),A=mt('#17191b',.5),B=mt('#222528',.5),R=mt('#0a0b0c',.75),AL=mt('#aab0b1',.35,{metalness:.35}),AD=mt('#7d8486',.45),S=mt('#8f9597',.35),ST=mt('#31373d',.3,{metalness:.4}),OL=mt('#3f3c22',.5),GO=mt('#b9a262',.4),YE=mt('#f0c419',.5),W=mt('#d7dcdc');
 const root=k.group(null,0,-3.6,0);root.scale.setScalar(1/95);const U=root.userData;
 const area=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y))),ccw=q=>area(q)>0?q:q.slice().reverse();
 const shape=(q,hs=[])=>{const s=new T.Shape(ccw(q).map(([x,y])=>new T.Vector2(x,y)));for(const h of hs)s.holes.push(new T.Path(ccw(h).slice().reverse().map(([x,y])=>new T.Vector2(x,y))));return s};
 const bx=(p,x0,x1,y0,y1,z0,z1,m)=>{const o=k.box(x1-x0,y1-y0,z1-z0,m);p.add(o);o.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return o};
 const XZ=(p,q,y,d,m,b=1,hs)=>{const f=k.face(p,'top',0,y,0);f.add(k.ext(shape(q.map(([x,z])=>[x,-z]),hs&&hs.map(h=>h.map(([x,z])=>[x,-z]))),d,m,b));return f};
 const alongX=(p,q,x0,x1,m,b=.4,hs)=>{const g=k.group(p,x0,0,0);g.rotation.y=PI/2;g.add(k.ext(shape(q.map(([z,y])=>[-z,y]),hs&&hs.map(h=>h.map(([z,y])=>[-z,y]))),x1-x0,m,b));return g}; /* points [z,y] */
 const cy=(p,x,y0,y1,z,r,m,o)=>{const f=k.face(p,'top',x,y0,z);f.add(k.cyl(r,y1-y0,m,o));return f};
 const circ=(x,y,r,n=40)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*PI*2)*r,y+Math.sin(i/n*PI*2)*r]);
 const hull=(x0,y0,r0,x1,y1,r1)=>{const d=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0),b=Math.acos((r0-r1)/d),o=[];for(let i=0;i<=24;i++){const t=a-b+2*b*i/24;o.push([x1+Math.cos(t)*r1,y1+Math.sin(t)*r1])}for(let i=0;i<=24;i++){const t=a+b+(2*PI-2*b)*i/24;o.push([x0+Math.cos(t)*r0,y0+Math.sin(t)*r0])}return o};
 const scr=(f,x,y,r=4)=>{k.put(f,k.cyl(r,2.4,S),x,y,0);k.put(f,k.cyl(r*.5,.3,R,{seg:6}),x,y,2.4)};
 const star=(r,h,m)=>{const q=[];for(let i=0;i<72;i++){const a=i/72*PI*2,v=r*(.87+.13*Math.cos(a*6));q.push([Math.cos(a)*v,Math.sin(a)*v])}return k.ext(shape(q),h,m,1.6)};
 const Y=345,L=1000,ends=two?[[-2000,0],[0,2000]]:[[-L,L]];
 /* ---------- one length: profile, bearing rails, rack ---------- */
 const rail=k.group(root,0,0,0),brg=k.group(root,0,0,0),rack=k.group(root,0,0,0),leg=k.group(root,0,0,0),foot=k.group(root,0,0,0);
 const prof=()=>{const o=[],t=(z,up)=>up?[[z-9,Y],[z-9,Y-5],[z+9,Y-5],[z+9,Y]]:[[z+9,Y-40],[z+9,Y-35],[z-9,Y-35],[z-9,Y-40]];o.push([-60,Y-3],[-57,Y]);for(const z of [-40,0,40])o.push(...t(z,1));o.push([57,Y],[60,Y-3],[60,Y-15],[54,Y-15],[54,Y-25],[60,Y-25],[60,Y-37],[57,Y-40]);for(const z of [40,0,-40])o.push(...t(z,0));o.push([-57,Y-40],[-60,Y-37],[-60,Y-25],[-54,Y-25],[-54,Y-15],[-60,Y-15]);return o};
 const oct=z=>[[z-9,Y-10],[z+9,Y-10],[z+14,Y-15],[z+14,Y-25],[z+9,Y-30],[z-9,Y-30],[z-14,Y-25],[z-14,Y-15]];
 const plain=(x0,x1)=>{alongX(rail,prof(),x0,x1,AL,.3,[oct(-20),oct(20),circ(-47,Y-10,2.6,14),circ(47,Y-10,2.6,14),circ(-47,Y-30,2.6,14),circ(47,Y-30,2.6,14)])};
 const teeth=(x0,x1)=>{const n=Math.floor((x1-x0)/6.28),g=new T.BoxGeometry(3.1,14,5),im=new T.InstancedMesh(g,R,n),m=new T.Matrix4();for(let i=0;i<n;i++){m.makeTranslation(x0+3+i*6.28,Y-20,75);im.setMatrixAt(i,m)}im.castShadow=true;rack.add(im)};
 for(const [x0,x1] of ends){const g0=two&&x0==0?150:110,g1=two&&x1==0?150:110;plain(x0,x1);
  for(const z of [-40,40]){alongX(brg,[[z-10,Y-3],[z+10,Y-3],[z+10,Y+4],[z+7,Y+7],[z+7,Y+9],[z+10,Y+12],[z+9,Y+14],[z-9,Y+14],[z-10,Y+12],[z-7,Y+9],[z-7,Y+7],[z-10,Y+4]],x0+g0,x1-g1,ST,.3);for(let x=x0+g0+20;x<x1-g1;x+=60){const f=k.face(brg,'top',x,Y+14,z);k.put(f,k.cyl(4.4,.4,S),0,0,0);k.put(f,k.cyl(2.2,.2,R,{seg:6}),0,0,.4)}}
  bx(rack,x0+30,x1,Y-28,Y-4,60,64,AL);bx(rack,x0+30,x1,Y-28,Y-12,64,73,R);teeth(x0+30,x1);for(let x=x0+90;x<x1;x+=125){const f=k.face(rack,'left',x,Y-8,64);scr(f,0,0,4)}
  /* legs */
  for(const x of [x0+(two&&x0==0?170:90),x1-(two&&x1==0?170:90)]){const g=k.group(leg,x,0,0);const q=[[-20,-20],[-4,-20],[-4,-16],[4,-16],[4,-20],[20,-20],[20,-4],[16,-4],[16,4],[20,4],[20,20],[4,20],[4,16],[-4,16],[-4,20],[-20,20],[-20,4],[-16,4],[-16,-4],[-20,-4]];XZ(g,q,92,Y-132,A,.4);
   alongX(g,[[-82,52],[82,52],[82,92],[-82,92]],-20,20,A,1.4);for(const s of [1,-1]){bx(g,s*20,s*20.6,68,76,-82,82,R);const c=k.face(g,s>0?'left':'right',0,72,s*82);c.add(k.rbox(38,38,2,3,B,.5));
    /* angles: grey sides with a black cap at the foot, plain metal under the rail */
    alongX(g,[[s*20,92],[s*20,132],[s*24,132],[s*60,96],[s*60,92]],-18,18,AD,.6);const f=k.group(g,0,112,s*41);f.rotation.x=s*PI/4;f.add(k.box(38,3,50,B));f.children[0].position.y=3;
    const d=k.group(g,0,0,0);d.rotation.y=PI/2;alongX(d,[[s*20,Y-41],[s*20,Y-80],[s*24,Y-80],[s*58,Y-46],[s*58,Y-41]],-18,18,W,.6);
    bx(foot,x-15,x+15,38,52,s*46,s*128,B);const st=k.group(foot,x,0,s*114),t=k.face(st,'top',0,0,0);k.put(t,k.cyl(25,6,R),0,0,0);k.put(t,k.cyl(25,12,B,{top:9}),0,0,6);k.put(t,k.cyl(5,72,S),0,0,18);k.put(t,k.cyl(10,8,S,{seg:6}),0,0,24);k.put(t,k.cyl(13,6,B),0,0,52);k.put(t,star(21,15,R),0,0,84);k.put(t,k.cyl(10,8,R),0,0,76)}}}
 k.part('rail',rail,{n:[0,1,0],at:[-300,Y,0],zoom:12});k.part('brg',brg,{n:[0,1,0],at:[330,Y+14,-40],zoom:8});k.part('rack',rack,{n:[0,0,1],at:[-420,Y-20,78],zoom:7});
 const lx=two?1910:910;k.part('leg',leg,{n:[0,0,1],at:[-lx,200,20],zoom:9});k.part('foot',foot,{n:[0,1,0],at:[lx,100,114],zoom:6});
 /* ---------- end stops, on the side without the rack ---------- */
 const es=k.group(root,0,0,0),E=two?2000:1000;for(const s of [1,-1]){const g=k.group(es,s*(E-86),0,0);if(s>0)U.es=g;if(s<0)g.rotation.y=0;bx(g,-18,18,Y-30,Y+44,-78,-61,B);const w=alongX(g,[[-78,Y+3],[-24,Y+3],[-24,Y+34],[-34,Y+44],[-78,Y+44]],-18,18,B,1);const f=k.face(g,'right',0,Y-8,-78);for(const y of [-12,12])scr(f,0,y,6);const b=k.face(g,s>0?'front':'rear',-s*18,Y+28,-44);b.add(k.cyl(13,6,R));k.put(b,k.cyl(13,20,R,{top:3}),0,0,6)}
 k.part('stop',es,{n:[0,1,0],at:[E-86,Y+44,-50],zoom:6});
 /* ---------- datum magnet under the rail ---------- */
 const dm=k.group(root,0,0,0);U.dm=dm;bx(dm,-14,14,Y-50,Y-41,22,72,R);bx(dm,-14,14,Y-41,Y-33,62,72,R);{const f=k.face(dm,'bottom',0,Y-50,38);f.add(k.cyl(8,8,S));k.put(f,k.cyl(4,.4,R,{seg:6}),0,0,8);const t=k.face(dm,'left',0,Y-41,72);t.add(k.cyl(4,5,mt('#b8794a',.35,{metalness:.5})))}k.part('datum',dm,{n:[0,0,1],at:[0,Y-41,78],zoom:5});
 if(two){/* ---------- joint ---------- */
  const j=k.group(root,0,0,0);bx(j,-104,-30,Y-32,Y-6,-84,-61,OL);bx(j,-48,-8,Y-42,Y-6,-92,-61,OL);bx(j,8,92,Y-32,Y-6,-76,-61,AL);bx(j,2,18,Y-42,Y-6,-92,-61,AL);{const f=k.face(j,'right',0,Y-19,0);for(const x of [66,88]){const q=k.group(f,x,0,84);q.add(k.cyl(7,7,S));k.put(q,k.cyl(3.5,.4,R,{seg:6}),0,0,7)}for(const x of [-34,-56,-78]){const q=k.group(f,x,0,76);q.add(k.cyl(7,1,S));k.put(q,k.cyl(3.5,.4,R,{seg:6}),0,0,1)}const h=k.face(j,'rear',18,Y-30,-84);h.add(k.cyl(7.5,16,S))}bx(j,-2,2,Y-40,Y,-60,60,R);k.part('join',j,{n:[0,0,-1],at:[-28,Y-22,-92],zoom:6});
  const r=k.group(root,0,0,0);for(const z of [-40,40]){alongX(r,[[z-10,Y-3],[z+10,Y-3],[z+10,Y+4],[z+7,Y+7],[z+7,Y+9],[z+10,Y+12],[z+9,Y+14],[z-9,Y+14],[z-10,Y+12],[z-7,Y+9],[z-7,Y+7],[z-10,Y+4]],-149,149,ST,.3);for(let x=-125;x<=125;x+=50){const f=k.face(r,'top',x,Y+14,z);k.put(f,k.cyl(4.6,1.4,S),0,0,0);k.put(f,k.cyl(2.2,.2,R,{seg:6}),0,0,1.4)}}k.part('rjoin',r,{n:[0,1,0],at:[60,Y+14,-40],zoom:7})}
 /* ---------- carriage ---------- */
 const C=k.group(root,0,0,0);U.c=C;
 {const g=k.group(C,0,0,0),P0=Y+30,plate=[[-95,100],[-95,-30],[-66,-62],[-16,-104],[24,-104],[88,-52],[98,-20],[98,52],[112,60],[112,100],[60,100],[60,84],[-34,84],[-34,100]];
  XZ(g,plate,P0,20,A,1.4,[circ(4,-86,7,24),[[-14,-62],[24,-62],[26,-59],[24,-56],[-14,-56],[-16,-59]]]);const t=k.face(g,'top',0,P0+20,0);for(const [x,z] of [[-22,-76],[34,-76],[-26,-46],[36,-46],[4,-40],[-50,-8],[-34,-8],[-50,34],[-34,34],[50,-8],[66,-8],[50,34],[66,34],[-60,-52],[62,-52]]){k.put(t,k.cyl(4,.4,S),x,-z,0);k.put(t,k.cyl(2,.2,R,{seg:6}),x,-z,.4)}for(const [x,z] of [[-78,72],[-78,-20],[78,-20],[0,66],[0,-10],[-16,-96]])k.put(t,k.cyl(3,.3,R),x,-z,0);
  k.put(t,k.cyl(14,3,S),90,-78,0);k.put(t,k.cyl(10,3,AL),90,-78,3);k.part('plate',g,{n:[0,1,0],at:[-60,P0+20,20],zoom:7});
  const kh=k.group(C,4,P0+20,-70);{const f=k.face(kh,'top',0,.3,16);f.add(k.ring(7.5,6.8,.4,S));}{const f=k.face(kh,'top',1,-6,11);f.add(k.rbox(34,5,8,2,S,.4))}k.part('head',kh,{n:[0,1,0],at:[0,2,0],zoom:6});
  const b=k.group(C,0,0,0);for(const [x,z] of [[-52,40],[-52,-40],[56,-40]]){bx(b,x-34,x+34,Y+6,P0,z-21,z-10.6,R);bx(b,x-34,x+34,Y+6,P0,z+10.6,z+21,R);bx(b,x-34,x+34,Y+15,P0,z-21,z+21,R);for(const e of [1,-1]){const f=k.face(b,e>0?'rear':'front',x+e*34,Y+22,z);k.put(f,k.cyl(3,7,GO),e*8,0,0)}}k.part('blocks',b,{n:[-1,0,0],at:[-93,Y+22,40],zoom:6});
  /* everything that turns with the track motor on the pivot at the corner of the plate */
  const M=k.group(C,90,0,78),m=k.group(M,-90,0,-78);U.m=M;const mo=k.group(m,0,0,0);
  XZ(mo,[[-70,88],[-70,128],[-40,150],[92,150],[108,120],[108,66],[78,66],[70,88]],Y+16,12,A,1);{const f=k.face(mo,'top',0,Y+28,0);for(const [x,z] of [[-10,136],[72,136],[-50,112]])scr(f,x,-z,4)}
  bx(mo,-46,-22,Y-66,Y+16,84,104,A);cy(mo,14,238,Y-32,101,22,A);
  const gr=k.group(m,14,Y-28,101);{const f=k.face(gr,'top',0,0,0),q=[];for(let i=0;i<120;i++){const a=i/120*PI*2;q.push([Math.cos(a)*(21.5+2*Math.cos(a*24)),Math.sin(a)*(21.5+2*Math.cos(a*24))])}f.add(k.ext(shape(q),18,W,.4));k.put(f,k.cyl(7,26,S),0,0,18)}U.g=gr;k.part('gear',gr,{n:[0,1,0],at:[14,20,10],zoom:6});
  const tr=k.group(m,0,0,0);XZ(tr,hull(-84,116,46,52,112,40),190,38,A,4);k.part('belt',tr,{n:[0,0,1],at:[20,208,152],zoom:8});
  const st=k.group(m,-76,0,116);bx(st,-30,30,230,284,-30,30,R);bx(st,-32,32,284,306,-32,32,GO);for(const a of [1,-1])for(const c of [1,-1]){cy(st,a*25,306,311,c*25,4.6,S);cy(st,a*25,226,232,c*25,6,S)}cy(st,0,306,307,0,17,R);{const f=k.face(st,'left',0,258,30);k.put(f,k.rbox(34,34,.5,2,W,.1),0,0,0);k.put(f,k.rbox(30,8,.3,1,mt('#1c8a5a'),.05),0,10,.5)}k.part('motor',st,{n:[0,0,1],at:[0,295,32],zoom:7});
  const bo=k.group(m,0,0,0);{const x0=30,x1=92,f=k.face(bo,'left',(x0+x1)/2,270,112);f.add(k.rbox(x1-x0,122,42,3,A,1.4));for(const a of [1,-1])for(const c of [1,-1])scr(k.group(f,a*24,c*52,42),0,0,3.6);const t=k.face(bo,'top',61,331,133);k.put(t,k.rbox(44,12,.5,1,YE,.1),0,8,0);k.put(t,k.rbox(26,11,.4,1,W,.1),0,-8,0);k.part('box',bo,{n:[0,0,1],at:[61,300,154],zoom:7});
   const l=k.face(m,'front',30,270,133);const led=k.mat('#123a18',{emissive:'#39ff5a',emissiveIntensity:0,roughness:.4});U.led=led;const lg=k.group(l,0,24,0);lg.add(k.ring(3.6,2.4,2,R));lg.add(k.cyl(2.4,2,led));k.put(l,k.text('POWER',{h:4}),0,34,.4);k.part('led',lg,{at:[0,0,3],zoom:4});
   const sm=k.group(l,0,-8,0);sm.add(k.cyl(10,5,S));k.put(sm,k.cyl(8.6,16,S),0,0,5);k.put(sm,k.cyl(9.4,10,AL,{seg:20}),0,0,8);k.put(sm,k.cyl(5,14,R),0,0,21);k.put(l,k.text('S.MOTOR',{h:4}),0,8,.4);k.part('smot',sm,{at:[0,0,20],zoom:5});
   const r=k.face(m,'rear',92,270,133);const pw=k.group(r,0,30,0);pw.add(k.rbox(24,28,2,2,R,.4));k.put(pw,k.cyl(9.6,34,B),0,0,2);k.put(pw,k.cyl(7,14,R,{top:4.4}),0,0,36);k.part('pow',pw,{at:[0,0,26],zoom:6});const nw=k.group(r,0,-12,0);nw.add(k.rbox(22,22,2,2,R,.4));k.put(nw,k.rbox(14,12,26,2,B,.6),0,0,2);k.put(nw,k.cyl(5,12,R,{top:3.4}),0,0,28);k.part('net',nw,{at:[0,0,20],zoom:6})}
  const cb=k.group(m,0,0,0);cb.add(k.cable([[-4,262,133],[-24,258,138],[-50,236,160],[-86,214,166],[-124,226,160]],4.6,R));for(let i=0;i<5;i++){const t=new T.Mesh(new T.TorusGeometry(37+i%2*3,4,8,40),i%2?R:B);t.position.set(-116+i*3,222-i*2,160+i*4);t.rotation.set(.12*i-.2,.15*i-.3,0);cb.add(t)}cb.add(k.cable([[-140,250,162],[-146,300,150],[-120,330,132],[-60,322,122],[-46,290,146],[-46,270,148]],3.6,R));k.part('mcab',cb,{n:[0,0,1],at:[-116,186,172],zoom:7});
  cb.add(k.cable([[142,300,133],[156,296,134],[164,268,138],[166,220,146],[172,150,160],[190,60,170],[230,8,190],[320,6,230]],3.4,R));cy(cb,165,232,262,142,7,R);cb.add(k.cable([[128,258,133],[148,252,134],[176,216,140],[196,140,150],[230,50,160],[290,7,180],[380,5,200]],3,R));
  /* tensioner: star knob on a spring bolt */
  const te=k.group(C,-52,Y+10,96);{const f=k.face(te,'left',0,0,0);k.put(f,k.rbox(30,24,14,3,A,1),0,0,-12);k.put(f,k.cyl(4,52,S),0,0,0);for(let i=0;i<7;i++){const t=new T.Mesh(new T.TorusGeometry(7,1.3,8,24),S);f.add(t);t.position.z=5+i*3.6}k.put(f,k.cyl(9,2.4,S),0,0,30);const h=k.group(f,0,0,34);h.add(k.cyl(9,8,R));k.put(h,star(18,15,R),0,0,7);U.te=h}k.part('tens',te,{at:[0,0,56],zoom:6})}
 k.screens.push(s=>{const x=(s&&s.x)||{},p=x.pos||0;C.position.x=p;U.m.rotation.y=x.off?-.055:0;U.g.children[0].rotation.y=0;U.g.rotation.y=x.off?0:p/21.5;U.es.visible=x.stop!==0;U.te.position.z=x.loose?42:34;U.led.emissiveIntensity=x.pw?1.8:0;U.dm.position.x=x.dm===undefined?-520:x.dm});k.screens.at(-1)({});
 return root;
};
