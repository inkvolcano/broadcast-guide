/* NewTek Spark converters. All sizes in mm inside a group that is scaled: 1 mm = .07 units.
   Connect Spark SDI and HDMI: 127 x 89 x 28 mm (Adorama), measured in the FCC's photos with rulers. Spark Pro: 5.37 x 3.32 x .92 inch (Adorama), photos of CVP.
   Spark Plus 4K: 120 x 90 x 22 mm, the size of the same housing in the TriCaster Mini User Guide, page 223. Spark Plus IO: 110 x 95 x 28 mm, measured in the drawings of its manual, pages 6 and 7. */
function spBuild(k,id){
 const T=k.T,R=new T.Group;R.scale.setScalar(.07);k.scene.add(R);
 const PH=(c,sp='#141414',sh=40)=>{const q=new T.MeshPhongMaterial({color:c,specular:sp,shininess:sh});q.color.convertSRGBToLinear();return q};
 const B='#050606',W='#e6e9e9',BLUE='#3f9fd8',MET=k.mat('#6a6f72',{metalness:.7,roughness:.36}),GOLD=k.mat('#d2a648',{metalness:.7,roughness:.32}),lit=(c,e,i=.6)=>k.mat(c,{emissive:e,emissiveIntensity:i}),G=()=>new T.Group;
 const cy=(r,h,m,o)=>k.cyl(r,h,m,o);
 /* a face with its helpers; pr = a part that you can tap */
 const face=(side,x,y,z)=>{const f=k.face(R,side,x,y,z);return {f,put:(o,x,y,z=0)=>k.put(f,o,x,y,z),pr:(i,o,x,y,z=.2,q={})=>k.part(i,k.put(f,o,x,y,z),{zoom:3.4,az:-.15,el:.12,...q}),tx:(s,x,y,h,o={})=>k.put(f,k.text(s,{h,color:o.c||W,...(o.w?{w:o.w}:{})}),x,y,o.z||.25)}};
 /* connectors */
 const HD=[[-7.4,2.7],[7.4,2.7],[7.4,-.6],[5.4,-2.8],[-5.4,-2.8],[-7.4,-.6]],
 hdmi=()=>{const g=G();g.add(k.plate(HD,.8,MET,.12));k.put(g,k.plate(HD.map(([a,c])=>[a*.91,c*.82]),.2,B,.03),0,0,.75);k.put(g,k.box(10.6,.7,.35,'#3a3d3f'),0,.35,.85);return g},
 bnc=()=>{const g=G();g.add(cy(8.2,1.6,MET,{seg:6}));k.put(g,k.ring(7.2,5,1,MET),0,0,1.6);k.put(g,cy(6.2,4,MET),0,0,1.6);for(let i=0;i<4;i++)k.put(g,k.ring(6.5,5.6,.4,MET),0,0,2+i*.9);k.put(g,k.ring(4.9,3.9,15,MET),0,0,5);k.put(g,k.ring(3.9,1.5,9,'#e4e4e0'),0,0,5);k.put(g,cy(.7,9.6,GOLD),0,0,5);for(const s of [-1,1]){const p=cy(1,2.2,MET);p.rotation.x=s*Math.PI/2;k.put(g,p,0,-s*4.3,16.5)}return g},
 rj=(w=16.6,h=13.4,up=0,l='#4fb050',r='#c9a63a')=>{const g=G(),i=G();i.add(k.frame(w,h,1.1,.8,.4,MET));i.add(k.box(w-1.4,h-1.4,.3,'#0a0b0b'));for(let n=0;n<8;n++)k.put(i,k.box(.4,2.6,.3,GOLD),-3.2+n*.91,h/2-2.4,.3);k.put(i,k.box(w-5,1.2,.35,'#2b2e30'),0,-h/2+3.6,.2);for(const s of [-1,1])k.put(i,k.box(3.2,1.8,.5,lit(s*(up?-1:1)<0?l:r,s*(up?-1:1)<0?l:r,.25)),s*(w/2-2.4),-h/2+1.7,.4);if(up)i.rotation.z=Math.PI;g.add(i);return g},
 usbC=()=>{const g=G();g.add(k.frame(9.4,3.5,.7,.45,1.7,MET));g.add(k.rbox(8.6,2.7,.25,1.2,B,0));k.put(g,k.box(5.8,.6,.4,'#5a5f62'),0,0,.2);return g},
 jack=(r=2.7)=>{const g=G();g.add(k.ring(r,1.8,.8,'#1c1e20'));g.add(cy(1.8,.15,'#000000'));k.put(g,k.ring(2,1.8,.25,MET),0,0,.75);return g},
 cross=r=>{const g=G();g.add(cy(r,.7,'#2a2d2f',{top:r*.75}));for(const a of [0,1])k.put(g,k.box(a?r*.32:r*1.2,a?r*1.2:r*.32,.12,'#050606'),0,0,.68);return g},
 usign=(s=1,c=W)=>{const u=G(),b=(w,h,x,y,r=0)=>{const q=k.put(u,k.box(w,h,.1,c),x,y,0);q.rotation.z=r};b(6,.32,0,0);k.put(u,cy(.65,.1,c),-3.1,0,0);const t=k.put(u,cy(.7,.1,c,{seg:3}),3.2,0,0);t.rotation.z=-Math.PI/2;b(1.9,.3,-.9,.6,.75);b(1.2,.3,.35,1.25);k.put(u,cy(.45,.1,c),1.1,1.25,0);b(1.9,.3,.2,-.6,-.75);b(1,.3,1.3,-1.25);b(.8,.8,1.9,-1.25);u.scale.setScalar(s);return u},
 arc=(r,t,c,a=Math.PI/2)=>k.mesh(new T.RingGeometry(r-t,r,20,1,Math.PI/2-a/2,a),c),
 wifi=(c=W)=>{const u=G();for(const r of [1.3,2.4,3.5])u.add(arc(r,.5,c));k.put(u,cy(.45,.06,c),0,.2,0);return u},
 line=(f,x,y,w,h,c=W,z=.2)=>f.put(k.box(w,h,.1,c),x,y,z),
 /* text with its left edge (side -1) or right edge (side 1) on x, whatever the font */
 edge=(s,h,x,side,o={})=>{const t=k.text(s,{h,color:o.c||W,...(o.w?{w:o.w}:{})}),b=new T.Box3().setFromObject(t);t.position.x=x-(side<0?b.min.x:b.max.x);const g=G();g.add(t);return g},
 /* the NewTek sign: white oval with a blue N, a thin line, the name. h = height of the oval */
 logo=(h,c=W,oval='#f2f4f4',n='#2f7fd6')=>{const u=G(),o=cy(h/2,.12,oval);o.scale.x=.62;o.rotation.z=.12;k.put(u,o,-h*1.55,0,0);k.put(u,k.text('N',{h:h*.8,color:n,w:700}),-h*1.55,0,.2);if(c)k.put(u,k.box(h*.03,h,.1,c),-h*1.1,0,0);k.put(u,edge('NewTek',h*.72,-h*.98,-1,{c:c||'#fff',w:700}),0,0,.1);return u},
 /* the white oval of the newer boxes */
 logo1=h=>{const u=G(),o=k.ring(h/2,h*.41,.12,W);o.scale.x=.8;k.put(u,o,-h*1.6,0,0);k.put(u,k.text('N',{h:h*.7,color:W,w:700}),-h*1.6,0,.2);k.put(u,edge('NewTek',h*.8,-h*1.1,-1,{w:700}),0,0,.1);return u};
 const small=o=>{o.traverse(m=>{m.castShadow=false});return o};

 if(id=='sdi'||id=='hdmi'){
  const S=id=='sdi',BK=PH('#0b0c0d'),PL=PH('#090a0b'),w=127,h=28,d=89;
  {const g=G();k.put(g,k.rbox(w,h,d-3,1.2,BK,.4),0,0,-(d-3)/2);for(const z of [-d/2,d/2-1.5])k.put(g,k.rbox(w-.8,h-.8,1.5,.8,PL,.2),0,0,z);for(const s of [-1,1])for(const y of [-1,1])k.put(g,k.box(.35,.2,d-3,'#000000'),s*(w/2-3.2),y*(h/2),0);R.add(g);k.part('c-case',g,{at:[-40,14,-20],n:[0,1,.4],el:.7,zoom:13})}
  /* front, as numbers of the photo: x and y in mm from the middle */
  const F=face('left',0,0,d/2);
  for(const x of [-60,60])for(const y of [-9.6,9.6])F.put(cross(1.7),x,y,0);
  {const g=G();g.add(cy(5.4,1.4,MET,{seg:6}));k.put(g,k.ring(4.7,3,3.2,MET),0,0,1.4);k.put(g,k.ring(3,2.75,3,'#15171a'),0,0,1.4);k.put(g,cy(2.75,.2,'#000000'),0,0,1.5);k.put(g,cy(.9,2.6,MET),0,0,1.6);F.pr('c-dc',g,-49.5,-.6)}F.tx('12V',-49.5,7.4,2.5);
  {const u=G();u.add(k.ring(1.4,1.05,.1,W));u.add(cy(.6,.1,W));k.put(u,k.box(2,.25,.1,W),-2.2,0,0);k.put(u,k.box(2.2,.25,.1,W),1.9,0,0);F.put(u,-49.3,-9.3,.2);F.tx('−',-53.4,-9.3,1.8);F.tx('+',-45.4,-9.3,1.8)}
  {const g=G(),s=[[-3.8,1.6],[3.8,1.6],[3.8,-.2],[2.8,-1.9],[-2.8,-1.9],[-3.8,-.2]];g.add(k.plate(s,.7,MET,.1));k.put(g,k.plate(s.map(([a,c])=>[a*.84,c*.74]),.15,B,.02),0,0,.65);k.put(g,k.box(4.4,.8,.3,'#6a6f72'),0,.1,.7);F.pr('c-usbm',g,-37.1,-4.6)}F.put(usign(.85),-37.1,.8,.2);
  {const g=G();for(let i=0;i<4;i++)k.put(g,cy(.8,.15,'#16181a'),i*4.5,0,0);F.pr('c-dots',g,-33.6,6,.05,{at:[-27,6,.4],n:[0,0,1],zoom:4})}
  F.pr('c-out',jack(),-26,-4.2);F.tx('OUT',-26.4,.8,2.4);F.pr('c-in',jack(),-16.8,-4.2);F.tx('IN',-16.8,.8,2.4);
  if(S){F.pr('c-sdi',bnc(),.6,.2,.1,{zoom:4});F.tx('IN',-.2,10.6,2.2);F.pr('c-sloop',bnc(),19.3,.2,.1,{zoom:4});F.tx('LOOP',19,10.6,2.2)}
  else{F.pr('c-hloop',hdmi(),-2.2,-4.3);F.tx('LOOP',-2.2,2,2.4);F.pr('c-hdmi',hdmi(),18.7,-4.3);F.tx('IN',18.9,2,2.4)}
  F.pr('c-net',rj(),40,-.4,.1);
  [['c-pw','#8a0f12','#ff2020',6.7],['c-sg','#0d5a1c','#1fd040',1.4],['c-run','#0d5a1c','#1fd040',-3.9]].forEach(([i,c,e,y])=>{const g=G(),q=k.mesh(new T.SphereGeometry(1.35,16,12),lit(c,e,.45));k.put(g,q,0,0,.3);F.pr(i,g,52.2,y,.1,{zoom:3})});
  /* the other side */
  const N=face('right',0,0,-d/2);
  for(const x of [-60,60])for(const y of [-9.8,9.6])N.put(cross(1.7),x,y,0);
  const ant=(x)=>{const g=G();g.add(cy(4.6,1.8,GOLD,{seg:6}));k.put(g,cy(3.1,8,GOLD),0,0,1.6);for(let i=0;i<5;i++)k.put(g,k.ring(3.35,2.9,.6,GOLD),0,0,3.4+i*1.2);N.pr('c-ant',g,x,5.6,.1,{zoom:4});
   /* the blue antenna of the product photos, folded up */
   const a=G(),bl=k.mat('#063c80',{roughness:.6});k.put(a,cy(4.6,9,bl),0,0,5);k.put(a,k.rbox(9.6,10,8,2,bl,.5),0,2,13);const sh=k.ext(k.shape([[-5.4,0],[5.4,0],[4,132],[3.4,133],[-3.4,133],[-4,132]]),6,bl,1);k.put(a,sh,0,3,14);k.part('c-antb',k.put(N.f,a,x,5.6,.1),{zoom:20,at:[x,80,18],n:[0,0,1],el:.1})};
  ant(-47);ant(46);N.put(wifi(),-38.4,4.6,.2);N.put(wifi(),54.4,5.4,.2);
  for(const x of [-21.4,18.9]){const g=G();g.add(k.frame(14.4,6.4,1.1,.6,.5,MET));g.add(k.box(13.2,5.2,.2,B));k.put(g,k.box(11.2,1.9,.6,'#d8dada'),0,.7,.2);for(const s of [-1,1])k.put(g,k.box(1.9,.8,.4,MET),s*3.4,-1.7,.5);N.pr('c-usba',g,x,5.8)}
  line(N,-7.7,5.7,9,.35);line(N,6.4,5.7,9,.35);for(const x of [-12.4,11])N.put(cy(.7,.1,W),x,5.7,.2);N.put(usign(.85),-.7,5.7,.2);
  {const g=G();g.add(k.box(14.4,1.7,.12,'#000000'));N.pr('c-card',g,0,-6,.05)}
  {const u=G();u.add(k.frame(3.4,3.9,.1,.3,.4,W));for(let i=0;i<3;i++)k.put(u,k.box(.35,1,.1,W),-.8+i*.8,1.1,0);N.put(u,11.4,-6,.2)}
  {const g=G();g.add(k.box(9.6,5.2,.15,'#020303'));k.put(g,k.box(4.2,4.4,2.4,'#17191b'),2,0,0);for(let i=0;i<4;i++)k.put(g,k.box(.4,4.4,.3,'#2c2f32'),.6+i*.95,0,2.35);N.pr('c-sw',g,29.7,-2.8,.05)}
  {const u=G();const q=k.mesh(new T.RingGeometry(1.35,1.7,24,1,Math.PI*.64,Math.PI*1.72),W);u.add(q);k.put(u,k.box(.35,1.7,.1,W),0,1.2,0);N.put(u,38,-2.6,.25)}
  {const g=G();g.add(cy(.9,.15,'#000000'));k.put(g,k.ring(1.1,.9,.12,'#1d2022'),0,0,0);N.pr('c-reset',g,43.6,-2.9,.05,{zoom:2.6})}
  {const u=G();u.add(k.ring(2.1,1.8,.1,W));N.put(u,49.8,-2.6,.2);N.tx('R',49.8,-2.6,2.2)}
  /* air holes, 3 rows of 9 */
  for(const [sd,x] of [['rear',w/2],['front',-w/2]]){const q=face(sd,x,0,0),g=G();for(let r=0;r<3;r++)for(let i=0;i<9;i++)k.put(g,cy(.95,.12,'#000000',{seg:14}),-26.5+(r==0?5.6:r==1?2.8:0)+i*5.9+1,1.8-r*2.7,0);k.put(q.f,small(g),0,0,.02);k.part('c-holes',g,{at:[0,0,.3],n:[0,0,1],zoom:8})}
  /* top print */
  const P=face('top',0,h/2,0);P.pr('c-print',logo(16),1.5,13.9,.12,{zoom:9,at:[0,13,.2],n:[0,0,1],el:.9,az:0});
  {P.put(edge('Connect',8.2,6,1,{w:500}),0,-4.3,.2);P.put(edge('Spark',8.2,8.6,-1,{w:500,c:'#3a84e0'}),0,-4.3,.2)}
  P.put(wifi(),-35,-39,.15);if(S){P.tx('4G',-29,-37.8,2.6,{z:.15});for(const r of [1,1.8])P.put(arc(r,.35,W),-27,-37.6,.15).rotation.z=-.8}else{const u=G();u.add(k.frame(2.8,3.3,.06,.3,.3,W));P.put(u,-29,-37.8,.12)}
  {const u=G();u.add(k.frame(4.6,2.2,.06,.3,1,W));k.put(u,k.ring(1.4,1.1,.06,W),-.2,1,0);k.put(u,k.box(.4,2.2,.08,W),0,-.4,.05);P.put(u,-22,-38,.12)}
  {const u=G();u.add(k.box(1,1.2,.06,W));const c=k.put(u,cy(1.3,.06,W,{seg:3}),1,0,0);c.rotation.z=Math.PI/2;k.put(u,k.box(1.8,.3,.06,W),3.3,0,0);P.put(u,-17,-37.8,.12)}
  P.put(edge('NDI',4,0,1,{w:700}),0,-37.8,.15);P.put(k.box(.25,4.2,.06,W),.6,-37.8,.12);P.put(edge('HX',3.4,1.3,-1,{w:400}),0,-37.8,.15);P.tx(S?'SDI':'HDMI',26,-37.8,3.6,{z:.15});
  ['POWER','SIGNAL','RUN'].forEach((s,i)=>{P.put(edge(s,2.1,52.4,1),0,-31.2-i*3.6,.15);P.put(cy(.35,.08,W),53.5,-31.2-i*3.6,.12)});
  const U=face('bottom',0,-h/2,0);for(const x of [-59,59])for(const y of [-28,28])U.put(cross(1.7),x,y,0);
  {const g=G();g.add(k.rbox(60,34,.15,2,'#c9cbcb',.03));k.put(g,k.text(S?'SDI/Wireless\nH.264 Encoder':'H.264 Encoder',{h:3.2,color:'#16181a',w:500}),9,10,.2);k.put(g,k.text('NewTek',{h:3,color:'#16181a',w:600}),-20,5,.2);k.put(g,k.text('SN:',{h:2.8,color:'#16181a'}),-24,-1.5,.2);k.put(g,k.text('DTE:',{h:2.8,color:'#16181a'}),-24,-10.5,.2);for(const y of [-1.5,-10.5])for(let i=0;i<34;i++)k.put(g,k.box(i%3?.45:.8,4,.06,'#16181a'),-17+i*1.25,y,.14);k.put(U.f,g,0,2,.05);k.part('c-label',g,{at:[0,2,.3],n:[0,0,1],zoom:9,el:-1.2})}
  return}

 if(id=='pro'){
  const w=84.3,h=23.4,d=136.4,BK=PH('#0c0d0e'),GL=PH('#060708','#0a0a0a',60);
  {const g=G(),b=k.rbox(w,d,h-2,7,BK,.6);b.rotation.x=-Math.PI/2;k.put(g,b,0,-h/2,0);const t=k.rbox(w-1.6,d-1.6,2,6.4,GL,.5);t.rotation.x=-Math.PI/2;k.put(g,t,0,h/2-2,0);R.add(g);k.part('p-case',g,{at:[-30,h/2,10],n:[0,1,.3],el:.8,zoom:14})}
  const P=face('top',0,h/2,0);
  for(const x of [-34.5,34.5])for(const y of [-60.5,60.5]){const g=G();g.add(k.ring(3.7,2.6,.35,'#5f6466'));g.add(cy(2.5,.3,'#1b1d1f'));k.put(g,cy(1.3,.1,'#000000',{seg:6}),0,0,.28);P.put(g,x,y,0)}
  P.pr('p-logo',logo(13),0,0,.1,{zoom:9,el:1,az:0});
  const tal=(i,s,y,c,e,n,bd)=>{const g=G();g.add(k.rbox(30,11,.12,.3,(q=>{q.emissive.set(e);q.emissiveIntensity=n;return q})(PH(c,'#000000')),.02));k.put(g,k.frame(27.4,8.6,.05,.3,.1,bd),0,0,.12);k.put(g,k.text(s,{h:4.3,color:bd,w:600}),0,0,.24);P.pr(i,g,0,y,.05,{zoom:6,el:1,az:0})};
  tal('p-pgm','PROGRAM',44,'#3c0406','#ff1010',.06,'#160203');tal('p-pvw','PREVIEW',-40,'#046a08','#10ff20',.3,'#04300a');
  /* the end with the network socket */
  const F=face('left',0,0,d/2);F.put(k.box(.3,h-3,.12,'#000000'),-31,-.6,0);F.put(k.box(.3,h-10,.12,'#000000'),31.5,3.5,0);F.put(k.box(63,.3,.12,'#000000'),0,h/2-2.3,0);
  F.pr('p-net',rj(16,14,1,'#1fd040','#e02020'),-20.4,-1.4,.05);{const g=G();g.add(k.rbox(11,4.4,.15,2,'#1b1d1f',.02));k.put(g,usbC(),0,0,0);F.pr('p-usbc',g,-1.2,-.6,.05)}
  {const g=jack(4.1);F.pr('p-un',g,12.4,-.8,.05)}{const g=jack(4.1);F.pr('p-tally',g,23.6,-.8,.05)}
  /* the other end: no picture found, so only a sign */
  const N=face('right',0,0,-d/2);{const g=G();g.add(k.rbox(72,14,.2,1,'#5d6365',.03));k.put(g,k.text('HDMI IN, AUDIO IN and RESET\nare on this end. No picture found.',{h:3.1,color:'#ffffff'}),0,0,.4);N.pr('p-end',g,0,0,.05,{zoom:6})}
  return}

 if(id=='p4'){
  const w=120,h=22,d=90,AL=k.mat('#3a3d47',{metalness:.45,roughness:.5}),s=.1245;
  {const g=G();k.put(g,k.rbox(w,h,d,3.6,AL,.7),0,0,-d/2);R.add(g);k.part('u-case',g,{at:[-20,11,0],n:[0,1,.4],el:.7,zoom:13})}
  const F=face('left',0,0,d/2),f=(x,y)=>[(x-484)*s,(1480-y)*s];{const q=k.rbox(115.4,17.6,.35,2.4,PH('#070808','#1a1a1a',80),.08);F.put(q,0,0,0)}
  F.put(logo(5.6),-43.1,3.3,.4);F.put(edge('Spark',7,.6,1,{c:BLUE,w:500}),0,-1,.5);F.put(edge('Plus',7,3.6,-1,{w:500}),0,-1,.5);
  {const g=G();for(const x of [363,412,460,509,557,606])k.put(g,k.rbox(3.1,1.4,.25,.5,lit('#1c7a10','#38ff20',.6),.05),...f(x,1435),0);F.pr('u-tally',g,0,0,.35,{at:[0,5.6,.5],n:[0,0,1],zoom:4})}
  {const g=G();for(const y of [1435,1455])k.put(g,k.rbox(2.9,1.4,.25,.5,lit('#1c7a10','#38ff20',.6),.05),...f(827,y),0);F.pr('u-leds',g,0,0,.35,{at:[...f(827,1445),.5],n:[0,0,1],zoom:3})}
  {const u=G();const q=k.mesh(new T.RingGeometry(.7,.95,20,1,Math.PI*.64,Math.PI*1.72),W);u.add(q);k.put(u,k.box(.25,1,.1,W),0,.7,0);F.put(u,...f(803,1435),.5)}
  {const u=G();for(const [x,y] of [[0,.7],[-.8,-.6],[.8,-.6]])k.put(u,k.frame(.9,.8,.1,.18,.05,W),x,y,0);F.put(u,...f(800,1455),.5)}
  F.tx('NDI',...f(885,1444),4.6,{w:600,z:.5});
  const N=face('right',0,0,-d/2),r=(x,y)=>[(x-1464)*s,(1476-y)*s];N.put(k.rbox(115.4,18.4,.3,2.6,k.mat('#24272a',{roughness:.7}),.05),0,0,0);
  for(const x of [1019,1910])for(const y of [1432,1523])N.put(cross(2),...r(x,y),.3);
  {const g=G();g.add(cy(.85,.12,'#000000'));N.pr('u-reset',g,...r(1096,1483),.3,{zoom:2.6})}N.pr('u-net',rj(16,11.4),...r(1215,1462),.3);N.pr('u-in',hdmi(),...r(1390,1480),.3);N.pr('u-loop',hdmi(),...r(1565,1480),.3);N.pr('u-aud',jack(2.8),...r(1709,1472),.3);N.pr('u-pow',usbC(),...r(1809,1464),.3);
  const L=(t,x,y,q=1.75)=>N.tx(t,...r(x,y),q,{c:'#b9bdbf',z:.4});L('RESET',1097,1525);N.put(edge('NDI',2.8,r(1199,0)[0],1,{c:'#b9bdbf'}),0,r(0,1525)[1],.4);N.put(k.box(.18,2.8,.1,'#b9bdbf'),...r(1202,1525),.4);N.put(edge('ETHERNET',1.75,r(1205,0)[0],-1,{c:'#b9bdbf'}),0,r(0,1525)[1],.4);L('IN',1391,1525);L('LOOP',1566,1525);L('AUDIO',1706,1525);L('5V/2A\nPOWER',1806,1516,1.9);
  return}

 /* Spark Plus IO: io3 (3G-SDI), io12 (12G-SDI), ioh (HDMI). Ribs left, right, above and below, with a flat band in the middle */
 const w=110,h=28,d=95,I=id=='io12',AL=k.mat(I?'#34383b':'#4d5e61',{metalness:.35,roughness:.5}),DK=PH(I?'#1a1c1e':'#262d2f','#222222',30),SD=id!='ioh';
 {const g=G();k.put(g,k.rbox(w-3,h-3,d-4,5,DK,.4),0,0,-(d-4)/2);for(const z of [-d/2,d/2-2])k.put(g,k.rbox(w-1,h-1,2,5,AL,.35),0,0,z);
  for(const y of [-1,1]){k.put(g,k.box(33,1.2,d-4,DK),0,y*(h/2-1),0);for(const s of [-1,1])for(let i=0;i<8;i++){const c=cy(1.55,d-4,AL,{seg:16});c.scale.y=.75;k.put(g,c,s*(18.9+i*4.1),y*(h/2-1.3),-(d-4)/2)}}
  for(const s of [-1,1])for(let i=0;i<4;i++){const c=cy(1.8,d-4,AL,{seg:16});c.scale.x=.7;k.put(g,c,s*(w/2-1.4),-7.6+i*5,-(d-4)/2)}
  R.add(g);k.part('i-case',g,{at:[-36,14,-10],n:[0,1,.4],el:.7,zoom:13})}
 /* slots low on the sides */
 for(const [sd,s] of [['rear',1],['front',-1]]){const q=face(sd,s*w/2,0,0),g=G();for(let i=0;i<4;i++)k.put(g,k.box(11,1.5,.3,'#000000'),-27+i*18,-5.1,0);k.put(q.f,g,0,0,-.75);k.part('i-slots',g,{at:[0,-5.1,.3],n:[0,0,1],zoom:8})}
 {const P=face('top',0,h/2,0),l=logo1(9);l.rotation.z=Math.PI/2;P.put(l,0,2,-.3)}
 {const U=face('bottom',0,-h/2,0);{const g=G();g.add(k.ring(4.4,3.1,.25,MET));for(let i=0;i<3;i++)k.put(g,k.ring(3.1,2.7,.06,'#5a5f62'),0,0,.02+i*.07);g.add(cy(2.7,.04,'#000000'));U.pr('i-mount',g,-.8,0,-.35,{zoom:4,el:-1.1})}
  {const g=G();g.add(cy(.9,.12,'#000000'));U.pr('i-reset',g,11.8,15.5,-.35,{zoom:3,el:-1.1})}
  U.put(logo1(5),0,37,-.3);if(id=='ioh')U.tx('NSP4KIO\nDC5~18V',-1.5,17.5,3.4,{z:-.25});U.tx('RoHS  FC\nCE',2,-18,5.4,{z:-.25})}
 const F=face('left',0,0,d/2);F.put(k.rbox(105.5,23.6,.35,3.6,PH('#070808','#1a1a1a',80),.08),0,0,0);
 const tally=(tw,th,x,y)=>{const g=G();g.add(k.rbox(tw,th,.4,th/2-.05,lit('#035206','#00c814',.32),.08));F.pr('i-tally',g,x,y,.35,{zoom:4.5})},
 leds=(X,y,yi,dim)=>{const g=G();for(const x of X)k.put(g,k.rbox(3,1,.25,.45,dim?'#3a3e40':lit('#c9cccc','#ffffff',.3),.05),x,y,0);F.pr('i-leds',g,0,0,.35,{at:[X[1],y,.5],n:[0,0,1],zoom:3.4});const c='#8b9092',a=k.mesh(new T.RingGeometry(.65,.85,20,1,Math.PI*.64,Math.PI*1.72),c);F.put(a,X[0],yi,.45);F.put(k.box(.2,.8,.06,c),X[0],yi+.6,.45);for(const s of [-1,1]){const q=F.put(k.frame(1.2,.75,.06,.18,.35,c),X[1]+s*.38,yi+s*.38,.42);q.rotation.z=.78}for(const s of [0,1]){const q=k.mesh(new T.RingGeometry(.65,.85,16,1,s*Math.PI+.3,Math.PI*.75),c);F.put(q,X[2],yi,.45)}};
 if(I){const f=(x,y)=>[(x-285)*.194,(140-y)*.205];F.tx('I/O',...f(32,98),2.1,{c:'#9aa0a2',z:.5});F.put(usign(1),...f(87,106),.45);F.pr('i-usbf',usbC(),...f(87,131),.35);F.put(edge('Spark',4.1,f(27,0)[0],-1,{c:BLUE,w:500}),0,f(0,170)[1],.5);F.put(edge('Plus',4.1,f(166,0)[0],1,{w:500}),0,f(0,170)[1],.5);tally(27,5.1,...f(285,119));leds([449,477,505].map(x=>f(x,0)[0]),f(0,114)[1],f(0,104)[1],1);F.tx('NDI',...f(476,163),4.4,{w:600,z:.5});F.tx('12G-SDI',...f(475,181),2.6,{w:600,z:.5});
  for(let i=0;i<6;i++){const q=F.put(k.rbox(2,7,.12,.95,'#17191b',.02),...f(221+i*26,170),.33);q.rotation.z=.75}}
 else{const f=(x,y)=>[(x-1218)*.1305,(1686-y)*.14];F.tx('I/O',...f(848,1629),2.3,{c:'#9aa0a2',z:.5});F.pr('i-usbf',usbC(),...f(926,1668),.35);F.put(usign(1),...f(924,1705),.45);tally(27,5.4,...f(1219,1647));F.put(edge('Spark',6.6,1.2,1,{c:BLUE,w:500}),0,-2.6,.5);F.put(edge('Plus',6.6,3.6,-1,{w:500}),0,-2.6,.5);leds([1461,1503,1545].map(x=>f(x,0)[0]),f(0,1636)[1],f(0,1621)[1]);F.tx('NDI',...f(1503,1678),4.8,{w:600,z:.5});F.tx(SD?'3G-SDI':'4K UHD',...f(1503,1705),2.7,{w:500,z:.5})}
 const N=face('right',0,0,-d/2),n=(x,y)=>[(x-435)*.1294,(1338-y)*.1366],c='#e8eded',ps=k.mat(I?'#2b2e30':'#596b6d',{metalness:.35,roughness:.5});N.put(k.rbox(105.5,23.6,.3,3.6,ps,.06),0,0,0);
 for(const x of [57,814])N.put(cross(2.7),...n(x,1338),.25);
 N.pr('i-net',rj(17,12.6),...n(162,1317),.3);N.put(edge('NDI',3.2,n(166,0)[0],1,{w:700,c}),0,n(0,1392)[1],.4);N.put(k.box(.2,3.4,.1,c),...n(169,1392),.35);N.put(edge('PoE',2.5,n(173,0)[0],-1,{c}),0,n(0,1392)[1],.4);
 const m=[['i-out','OUT',334],['i-in','IN',504]];
 if(SD)for(const [i,s,x] of m){N.pr(i,bnc(),...n(x,1357),.25,{zoom:4});N.tx(s,...n(x,1273),2.1,{c,z:.4})}else for(const [i,s,x] of [['i-hin','IN',320],['i-hout','OUT',498]]){N.pr(i,hdmi(),...n(x,1335),.3);N.tx(s,...n(x,1390),2.2,{c,z:.4})}
 N.pr('i-aud',jack(2.9),...n(637,1326),.3);{const u=G(),q=new T.TorusGeometry(1.35,.16,6,24,Math.PI);u.add(k.mesh(q,c));for(const s of [-1,1])k.put(u,k.rbox(.8,1.5,.12,.3,c),s*1.35,-.6,0);const t=k.mesh(new T.TorusGeometry(1.1,.13,6,16,Math.PI*.5),c);t.rotation.z=-Math.PI/2;k.put(u,t,.2,-1.2,0);N.put(u,...n(637,1389),.4)}
 N.pr('i-pow',usbC(),...n(744,1318),.3);N.tx('DC5~18V',...n(744,1391),2,{c,z:.4});
 if(SD){const g=G();g.add(cy(.8,.3,lit('#07800a','#0fd014',.4)));N.pr('i-tlight',g,...n(817,1306),.3,{zoom:3});N.tx('Tally',...n(815,1288),1.7,{c,z:.4})}
}
