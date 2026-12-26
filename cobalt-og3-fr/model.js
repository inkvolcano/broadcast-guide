/* Cobalt OG3-FR frame, in millimetres, 1 unit = 40 mm. Started from the model of the same openGear 3.0 frame in aja-og-3-fr/model.js and checked against Cobalt's manual OG3FR-OM V1.1:
   size p. 41, front p. 18, rear p. 19, open door p. 40, edge of the controller card p. 33. */
const OG3={S:1/40,H:88.9,D:450,BW:432.6};
window.OG3_BUILD=(k,D)=>{
 const T=k.T,{H,BW}=OG3,root=k.group(null,0,0,0);root.scale.setScalar(OG3.S);
 const zE=OG3.D/2-22,zC=163,zM=-185,zR=-195,HOLE='#050606',up=Math.PI/2;
 const BLK=k.mat('#0b0c0f',{metalness:0,roughness:.9}),SIDE=k.mat('#8b9093',{metalness:.35,roughness:.5}),BAR=k.mat('#0a0b0c',{metalness:0,roughness:.8}),INN=k.mat('#17181a',{metalness:0,roughness:.9}),ALU=k.mat('#83888a',{metalness:.2,roughness:.6}),MOD=k.mat('#a0a4a5',{metalness:.15,roughness:.65}),MET=k.mat('#8d9395',{metalness:.7,roughness:.35}),GRN=k.mat('#0e5a30',{metalness:0,roughness:.7}),WHT=k.mat('#e6e8e8',{roughness:.7}),GOLD=k.mat('#d2ad55',{metalness:.75,roughness:.35}),GRY=k.mat('#6d7173',{roughness:.6}),TIN=k.mat('#b9bdbe',{metalness:.4,roughness:.45});
 const P=(id,p,o,x=0,y=0,z=0,opt={})=>k.part(id,k.put(p,o,x,y,z),opt);
 /* many equal holes in one mesh */
 const holes=(par,pts,r,z,o={})=>{const c=new T.CylinderGeometry(r,r,.3,o.seg||6);c.rotateX(up);if(!o.flat)c.rotateZ(o.rot??up/3*1);const m=new T.InstancedMesh(c,new T.MeshBasicMaterial({color:o.c||'#020303'}),pts.length),q=new T.Matrix4;pts.forEach(([x,y],i)=>m.setMatrixAt(i,q.makeTranslation(x,y,0)));const g=new T.Group;g.add(m);return k.put(par,g,0,0,z)};
 /* printing: one see-through sheet in millimetres from the top left corner */
 const ink=(w,h,draw,ppm=9)=>{const c=document.createElement('canvas');c.width=Math.min(4096,Math.round(w*ppm));const s=c.width/w;c.height=Math.round(h*s);const g=c.getContext('2d');g.scale(s,s);g.textAlign='center';g.textBaseline='middle';draw(g,(t,x,y,z,col='#141617',a=0,wt=600,al='center')=>{g.save();g.translate(x,y);g.rotate(a);g.scale(z/29,z/29);g.font=wt+' 40px "Barlow Semi Condensed",Barlow,Arial,sans-serif';g.textAlign=al;g.fillStyle=col;g.fillText(t,0,0);g.restore()});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;return m};
 const phil=(r,m=MET)=>{const g=new T.Group;g.add(k.cyl(r,1,m,{seg:24}));for(const a of [0,1]){const q=k.box(r*1.2,r*.28,.15,HOLE);q.rotation.z=.785+a*up;k.put(g,q,0,0,1)}return g};
 const led=(c,w=1.6,h=.9)=>new T.Mesh(new T.BoxGeometry(w,h,.8),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}));

 /* ---- chassis ---- */
 const L=zE-(-OG3.D/2),zc=(zE-OG3.D/2)/2;
 for(const s of [-1,1]){const sd=k.group(root,s*(BW/2-.8),0,0);
  const pl=k.plate([[-OG3.D/2,-H/2+9],[-OG3.D/2+7,-H/2],[zE,-H/2],[zE,H/2],[-OG3.D/2+7,H/2],[-OG3.D/2,H/2-9]].map(([z,y])=>[z,y]),1.6,SIDE,.2);pl.rotation.y=-up;pl.position.x=.8;sd.add(pl);k.part('chassis',sd,{at:[0,20,60],n:[s,0,0]});
  /* perforations towards the rear */
  const pts=[];/* 17 columns of 10 and 9, counted on the product photo */for(let i=0;i<17;i++)for(let j=0;j<(i%2?10:9);j++)pts.push([(i-8)*6.5*s,(i%2?28:24.25)-j*7.5]);
  const v=holes(root,pts,2.95,0,{seg:16,flat:1});v.rotation.y=s*up;v.position.set(s*(BW/2+.3),0,-88);k.part('vents',v,{at:[0,0,1]});
  /* studs for the rear support bars */
  for(const [z,y] of [[-207,14],[-161,14],[-207,-26],[-161,-26]]){const g=new T.Group;g.add(k.cyl(1.3,4,MET,{seg:14}));k.put(g,k.cyl(2.5,1.2,MET,{seg:18}),0,0,4);g.rotation.y=s*up;P('studs',root,g,s*BW/2,y,z,{at:[0,0,5]})}
  /* rack ears */
  const q=new T.Shape,x0=BW/2-.8,x1=241.3;q.moveTo(x0,-H/2);q.lineTo(x1-3,-H/2);q.quadraticCurveTo(x1,-H/2,x1,-H/2+3);q.lineTo(x1,H/2-3);q.quadraticCurveTo(x1,H/2,x1-3,H/2);q.lineTo(x0,H/2);q.closePath();
  for(const y of [-38.1,38.1]){const h=new T.Path,cx=233,w=3.2,r=3.3;h.moveTo(cx-w,y-r);h.absarc(cx+w,y,r,-up,up,false);h.absarc(cx-w,y,r,up,up*3,false);q.holes.push(h)}
  const e=k.ext(q,2.4,BLK,.2);if(s<0){e.scale.x=-1;e.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.side=T.DoubleSide}})}k.part('ears',k.put(root,e,0,0,zE-2.4),{at:[230,16,2.4]})}
 for(const s of [-1,1])k.part('chassis',k.put(root,k.box(BW-1.6,1.6,zE-zR,BLK),0,s*(H/2-.8),(zE+zR)/2),{at:[0,s,0],n:[0,s,0]});

 
 /* ---- interior, Figure 3.8: pixels to mm ---- */
 const IX=x=>(x-914.5)*.2713,IY=y=>(198.5-y)*.272;
 k.put(root,k.box(BW-3,H-3,1.5,k.mat('#4a4d50',{metalness:.2,roughness:.7})),0,0,zM);
 {const p=[],m0=k.mat('#7b7f81',{metalness:.2,roughness:.65});for(let m=0;m<10;m++){const X0=272+m*124.2;k.put(root,k.box(124.2*.2713-.4,224*.272,.8,m0),IX(X0+62.1),IY(178),zM+1);for(const [x,y] of [[282,76],[344,76],[308,122],[380,122],[320,177],[380,177],[320,235],[380,235]])p.push([IX(x+m*124.2),IY(y)])}
  k.part('slots',holes(root,p,2,zM+1.5,{seg:16,flat:1,c:'#e4e8e8'}),{at:[0,0,2]})}
 const SL=[289,351,414,476,538,600,663,724,787,849,911,972,1036,1097,1160,1221,1284,1345,1408,1469].map(IX);
 for(const x of SL){const g=k.group(root,x,IY(314),zM+1);k.put(g,k.box(5.4,12,8,'#1c1e20'),0,0,4);k.put(g,k.box(2.2,10,1,HOLE),0,0,8)}
 for(const s of [-1,1])k.put(root,k.box(1.6,H-4,zC-zM,INN),s*(BW/2-39.5),0,(zC+zM)/2);
 {const g=k.group(root,0,0,0);k.put(g,k.box(BW-82,2,5,ALU),0,-H/2+3,zC-6);k.put(g,k.box(BW-82,2,5,INN),0,H/2-3,zC-6);
  for(const x of SL)for(const y of [-1,1])for(const s of [-1,1])k.put(g,k.box(.8,2.2,zC-zM-24,GRY),x+s*1.7,y*(H/2-4.4),(zC+zM)/2+3);
  k.part('slots',g,{at:[0,-H/2+8,zC],zoom:9})}
 /* power supplies: switch and light at the top left, two fans behind a hexagon grille, bar as handle */
 const psu=(id,x)=>{const g=k.group(root,x,0,zC),w=31,U=v=>(v-178)*.2713,V=IY;
  k.put(g,k.box(w,82,zC-zM-4,GRY),0,0,-(zC-zM)/2);k.put(g,k.rbox(w,82,1.2,.6,ALU,.2),0,0,0);
  for(const cy of [167,287]){k.put(g,k.cyl(13.6,.1,'#5a5e61',{seg:48}),U(175),V(cy),1.2);const p=[],r=1.85,dx=3.45,dy=r*2.16;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const X=i*dx,Y=j*dy+(i%2?dy/2:0);if(Math.hypot(X,Y)<12)p.push([U(175)+X,V(cy)+Y])}k.part(id,holes(g,p,r,1.35,{flat:1}),{at:[0,-18,2]})}
  k.part(id,g,{at:[0,-18,2]});
  const sw=k.group(g,U(143),V(96),1.2);k.put(sw,k.box(4,7,1.2,HOLE),0,0,.6);const r=k.box(3,6,2.4,'#1c1e20');r.rotation.x=.16;k.put(sw,r,0,0,1.4);k.part('psu-sw',sw,{at:[0,0,3],zoom:4,el:0,az:0});
  const st=k.group(g,U(137),V(65),1.2);k.put(st,k.box(2.2,4.8,.3,HOLE),0,0,.1);k.put(st,k.box(1.3,2.6,.5,'#8f9698'),0,0,.3);k.part('psu-led',st,{at:[0,0,1],zoom:4,el:0,az:0});
  k.put(g,ink(w,82,(c,t)=>{t('ON',U(143)+w/2,41-V(115),1.8);t('STAT',U(137)+w/2,41-V(53),1.6)},16),0,0,1.25);
  for(const [a,b] of [[128,213],[218,332]])k.put(g,k.cyl(2.8,1.4,'#d9dcdc',{seg:22}),U(a),V(b),1);
  const a=[U(218),V(126)],b=[U(128),V(244)],len=Math.hypot(a[0]-b[0],a[1]-b[1]),h=k.group(g,(a[0]+b[0])/2,(a[1]+b[1])/2,0);h.rotation.z=Math.atan2(a[1]-b[1],a[0]-b[0]);k.put(h,k.rbox(len+4,4,4,2,'#1b1c1e',.9),0,0,7);for(const s of [-1,1])k.put(h,k.cyl(1.5,7,'#1b1c1e',{seg:14}),s*len/2,0,.8);k.part('psu-handle',h,{at:[0,0,9]})};
 psu('psu1',IX(178)+.6);psu('psu2',IX(1655)-1.7);
 /* reference card at the left, controller card at the right: only the front edges, as in the figure */
 {const g=k.group(root,IX(257),-1.5,zC);k.put(g,k.box(1.6,74,zC-zM-6,GRN),0,0,-(zC-zM)/2+2);k.put(g,k.rbox(2.6,9,7,.8,MET,.3),-1.6,-28,-3);k.part('gfc',g,{at:[0,8,2]})}
 {const g=k.group(root,IX(1573),-1.5,zC),v=y=>38-(y-64)*.19,lamp=(c)=>new T.Mesh(new T.BoxGeometry(1.3,1.1,1),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}));
  k.put(g,k.box(1.6,76,zC-zM-6,GRN),0,0,-(zC-zM)/2+2);
  for(const [y,h] of [[173,30],[258,26]])k.put(g,k.box(5.4,h*.272,9,'#101214'),-3.4,IY(y),-16);
  {const a=k.group(g,-2.9,v(90),0);k.put(a,k.box(4,6.4,7,'#d3d6d6'),0,0,-3.4);for(let i=0;i<4;i++)k.put(a,k.box(1.6,.9,.5,'#2a2d2f'),(i%2?.7:-.7),2.2-i*1.45,.2);k.part('mfc-dip',a,{at:[0,0,1],zoom:3,az:-14,el:6})}
  {const a=k.group(g,-1.5,0,0);for(let i=0;i<20;i++)k.put(a,lamp('#d8b52a'),0,v(87+i*12.3),1);k.part('mfc-slots',a,{at:[0,v(204),1.6],zoom:3,az:0,el:0})}
  {const a=k.group(g,-1.5,0,0);for(const y of [332,343,363,375,400])k.put(a,lamp('#8a7a35'),0,v(y),1);k.part('mfc-cpu',a,{at:[0,v(343),1.6],zoom:3,az:0,el:0})}
  {const a=k.group(g,-1.5,v(352),1);a.add(lamp('#35d05a'));k.part('mfc-ok',a,{at:[0,0,.8],zoom:3,az:0,el:0})}
  {const a=k.group(g,-1.5,0,0);for(const y of [433,444])k.put(a,lamp('#d8b52a'),0,v(y),1);k.part('mfc-net',a,{at:[0,v(438),1.6],zoom:3,az:0,el:0})}
  {const a=k.group(g,-2.4,v(387),0);k.put(a,k.box(3.2,3,4,'#3a3e40'),0,0,-1.6);k.put(a,k.cyl(.6,1.2,'#0c0d0e',{seg:14}),0,0,.4);k.part('mfc-mute',a,{at:[0,0,1.6],zoom:3,az:-14,el:0})}
  {const a=k.group(g,-2.6,v(416),0);k.put(a,k.box(2.4,5,2,'#17191a'),0,0,-3);for(const y of [-1.7,0,1.7])k.put(a,k.box(.4,.4,4,GOLD),0,y,-.8);k.put(a,k.box(2,3.4,3,'#24476f'),0,.85,-.2);k.part('mfc-jump',a,{at:[0,0,1.6],zoom:3,az:-14,el:0})}
  k.put(g,k.rbox(2.6,9,7,.8,MET,.3),2.6,-26,-3);k.part('ctrl',g,{at:[0,34,2]})}

 /* ---- rear, Figure 2.6: pixels to mm ---- */
 const R=k.group(root,0,0,zR);R.rotation.y=Math.PI;const X=x=>(x-987.5)*.223,Y=y=>(318-y)*.2318;
 k.put(R,k.box(BW-3,H-3,1,INN),0,0,-1);
 const plate=(a,b,m)=>k.rbox((b-a)*.223-.3,371*.2318,1.4,.3,m,.15);
 P('panel2',R,plate(27,253,ALU),X(140),0,0,{at:[8,-6,2]});P('panel1',R,plate(1739,1948,ALU),X(1843.5),0,0,{at:[10,20,2]});
 for(let m=0;m<10;m++){const g=k.group(R,X(253+(m+.5)*148.6),0,0);g.add(plate(0,148.6,MOD));
  holes(g,[[378,184],[275,246],[354,246],[275,318],[332,318],[275,391],[332,391],[299,471],[378,471]].map(([a,b])=>[(a-327.3)*.223,Y(b)]),2.45,1.35,{seg:18,flat:1});k.put(g,phil(2.3),0,Y(145),1.4);k.part('modules',g,{at:[0,0,2]})}
 for(const x of [153,205,1775,1862])k.put(R,phil(2.3),X(x),Y(145),1.4);
 {const a=[[71,326],[95,339],[118,326]];[211,237,263,288,313,339,364,389].forEach(y=>a.push([187,y]));[198,224,250,275,301,326,352,377].forEach(y=>a.push([164,y]));[339,364,389].forEach(y=>a.push([141,y]));[288,314,339].forEach(y=>a.push([48,y]));
  k.part('rvent',holes(R,a.map(([x,y])=>[X(x),Y(y)]),2.75,1.35,{flat:1}),{at:[X(187),Y(300),2]});
  const b=[];[368,393,418,444].forEach(y=>b.push([1896,y]));[355,380,406,431,457].forEach(y=>b.push([1919,y]));k.part('rvent',holes(R,b.map(([x,y])=>[X(x),Y(y)]),2.75,1.35,{flat:1}),{at:[X(1908),Y(406),2]})}
 const iec=(id,x,s)=>{const g=k.group(R,X(x),Y(223),1.4),b=k.mat('#0b0c0d',{roughness:.7,metalness:0});
  g.add(k.plate([[-10.4,8.4],[-4,10.4],[0,14.6],[4,10.4],[10.4,8.4],[10.4,-9],[4,-10.8],[0,-14.6],[-4,-10.8],[-10.4,-9]].reverse(),2,b,.3));
  k.put(g,k.frame(21,18,5,1.6,2.4,b),0,-.2,1.6);k.put(g,k.box(18,15,.4,HOLE),0,-.2,1.8);for(const [a,c] of [[-4.6,1.8],[4.6,1.8],[0,-3.4]])k.put(g,k.box(1.5,4,4,TIN),a,c,3.4);
  for(const v of [12,-12])k.put(g,phil(1.9),0,v,2);
  k.part(id,g,{at:[0,0,6]});
  const w=k.group(R,X(x),Y(223),0),q=[[0,11.6,4],[0,7.4,9],[s*11.4,5.4,13],[s*12.4,4.6,13],[s*12.4,-4.6,13],[s*11.4,-5.6,13],[0,-7.6,9],[0,-11.6,4]];
  const c=new T.CurvePath;for(let i=1;i<q.length;i++)c.add(new T.LineCurve3(new T.Vector3(...q[i-1]),new T.Vector3(...q[i])));w.add(k.mesh?k.mesh(new T.TubeGeometry(c,80,.8,8),MET):new T.Mesh(new T.TubeGeometry(c,80,.8,8),MET));k.part('plock',w,{at:[s*12.4,0,13.5]})};

 iec('ps2',95,1);iec('ps1',1820,-1);
 {const g=k.group(R,X(74),Y(433),1.4);g.add(k.frame(14,12.4,1.8,.9,.5,TIN));g.add(k.box(12.4,11,.3,HOLE));k.put(g,k.box(4.4,1.8,.4,'#232527'),0,3.6,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,3,.3,GOLD),-3.6+i*1.02,-2.8,.2);for(const s of [-1,1])k.put(g,k.box(2.8,1.7,.5,'#d9dcdc'),s*4.4,4.3,1.3);k.part('eth',g,{at:[0,0,2]});k.put(R,k.box(14.6,4.2,.15,'#eef0f0'),X(74),Y(482),1.45)}
 const bnc=(id,x,y)=>{const g=new T.Group;g.add(k.cyl(6.4,1.6,MET,{seg:28}));k.put(g,k.cyl(4.8,11,MET,{seg:28}),0,0,1);k.put(g,k.cyl(3.6,.1,HOLE,{seg:24}),0,0,12);k.put(g,k.ring(2.4,1.2,.6,WHT),0,0,12);k.put(g,k.cyl(.7,.8,GOLD,{seg:10}),0,0,12);for(const s of [-1,1])k.put(g,k.cyl(.9,1.4,MET,{seg:10}),s*5,0,8).rotation.y=up;P(id,R,g,X(x),Y(y),1.4,{at:[0,0,12.6]})};
 bnc('ref1',1769,315);bnc('ref1',1769,474);bnc('ref2',1833,364);bnc('ref2',1833,436);
 k.put(R,ink(BW,H,(c,t)=>{const x=v=>X(v)+BW/2,y=v=>H/2-Y(v);c.fillStyle='#0b0c0d';for(const [a,b,h] of [[1769,357,30],[1769,430,30],[1833,400,18]])c.fillRect(x(a)-2.7,y(b)-h*.1159,5.4,h*.2318);
   const n=undefined;t('PS2',x(227),y(172),2.4,n,0,700);t('PS1',x(1914),y(172),2.4,n,0,700);t('openGear',x(212),y(246),2.9,n,-up,600);t('OG3-FR',x(236),y(246),3,n,-up,700);
   ['CAUTION','RISK OF SHOCK','DO NOT OPEN'].forEach((s,i)=>t(s,x(206+i*9),y(383),1.4,n,-up));t('100-240V~47-63Hz 450W',x(238),y(383),1.1,n,-up);t('CAUTION: RISK OF SHOCK',x(1903),y(250),1.4,n,-up);t('DO NOT OPEN',x(1912),y(250),1.4,n,-up);t('100-240V~47-63Hz 450W',x(1928),y(255),1.9,n,-up);
   t('ETHERNET',x(143),y(483),1.9,n,0,700);t('REF 1',x(1769),y(387),1.8,n,0,700);t('LOOP',x(1769),y(399),1.8,n,0,700);t('REF 2',x(1886),y(475),1.8,n,0,700);t('LOOP',x(1886),y(487),1.8,n,0,700);t('CE',x(226),y(480),3.4,n,0,600);t('CE',x(1868),y(292),3.4,n,0,600);
   c.strokeStyle='#141617';c.lineWidth=.3;for(const [a,b] of [[217,331],[217,436],[1852,319],[1881,319]]){c.beginPath();c.moveTo(x(a),y(b)-2);c.lineTo(x(a)+2.2,y(b)+1.7);c.lineTo(x(a)-2.2,y(b)+1.7);c.closePath();c.stroke();c.fillStyle='#141617';c.fillRect(x(a)-.15,y(b)-.8,.3,1.2);c.fillRect(x(a)-.15,y(b)+.7,.3,.3)}}),0,0,1.46);

 /* ---- door, Figure 2.5: pixels to mm ---- */
 const FX=x=>(x-912.5)*.2719,FY=y=>(276-y)*.276,dr=k.group(root,0,0,zE),F=k.group(dr,0,0,0),W=442,fh=86.2,FACE=k.mat('#1c1f26',{metalness:.1,roughness:.75});
 k.part('door',k.put(F,k.box(BW-6,80,34,BLK),0,0,-17.5),{at:[120,40,0],n:[0,1,0]});
 k.part('fans',k.put(F,k.box(BW-8,78,1.4,INN),0,0,-35.2),{at:[0,0,-1],n:[0,0,-1]});
 k.part('door',k.put(F,k.rbox(W,fh,10,.8,FACE,.4),0,0,0),{at:[0,-38,10]});
 {const hx=[],add=(x,y)=>hx.push([FX(x),FY(y)]);for(let n=0;n<54;n++){const x=282+22.72*n;for(let y=n%2?183:170;y<394;y+=26.1){
   const top=x<1380?0:x<1410?180:x<1432?192:x<1455?205:x<1475?218:231,bot=x<330?327+(x-282)*.55:x<372?352+(x-327)*.75:400;if(y<top||y>bot+2)continue;if(x>790&&x<1002&&y<190)continue;if(Math.abs(x-896)<14&&y<200)continue;add(x,y)}}
  for(const [a,L] of [[146,0],[168.5,1],[191,0],[214,1],[237,0],[260,1],[1560,1],[1583,0],[1606,1],[1629,0],[1652,1],[1676,0]])(L?[353,379]:[340,366,392]).forEach(y=>add(a,y));
  k.part('grille',holes(F,hx,3.05,9.98,{flat:1,c:'#030404'}),{at:[-60,-14,1]})}
 for(const [x,y] of [[232,170],[1427,170],[309,385],[1533,385]])P('dscrew',F,phil(2.4,k.mat('#101113',{roughness:.6})),FX(x),FY(y),9.4,{zoom:4});
 /* print */
 k.put(F,ink(56,16,(c,t)=>{const w='#eef1f1';c.fillStyle=w;c.textBaseline='alphabetic';c.textAlign='left';c.save();c.translate(3.4,8.6);c.font='500 7px "Barlow",Arial,sans-serif';c.fillText('open',0,0);const a=c.measureText('open').width;c.font='800 8.6px "Barlow Semi Condensed",Impact,"Arial Narrow",sans-serif';c.fillText('Gear 3',a+1.6,0);const b=c.measureText('Gear 3').width;c.font='800 6.4px "Barlow Semi Condensed",Impact,"Arial Narrow",sans-serif';c.fillText('.0',a+1.6+b,0);c.restore();
   c.strokeStyle=w;c.lineWidth=.5;c.beginPath();c.moveTo(3,9.6);c.quadraticCurveTo(3,11.2,4.6,11.2);c.lineTo(26,11.2);c.lineTo(28,13);c.lineTo(30,11.2);c.lineTo(51.4,11.2);c.quadraticCurveTo(53,11.2,53,9.6);c.stroke()},18),FX(896),FY(161)+1.4,10.06);
 k.put(F,ink(54,6,(c)=>{c.fillStyle='#eef1f1';c.textBaseline='alphabetic';c.textAlign='left';let x=1;for(const [b,s] of [['H','IGH '],['P','OWER 22 '],['S','LOT']]){for(const [t,z] of [[b,4.6],[s,3.7]]){c.font=`800 ${z}px Barlow,Arial,sans-serif`;c.fillText(t,x,4.6);x+=c.measureText(t).width}}},18),FX(1595)+1,FY(417),10.06);
 {const g=k.group(F,FX(165.5),FY(180),10);g.add(k.rbox(25.6,25.6,1.4,1.4,k.mat('#121314',{roughness:.5}),.3));k.put(g,k.text('ROSS',{h:5,w:700,color:'#e8492c'}),0,0,1.46)}

 {const g=k.group(F,FX(1499),FY(198),10);g.add(k.ring(3.1,2.3,.4,WHT));g.add(k.cyl(2.3,.2,HOLE,{seg:28}));g.add(k.cyl(1.6,.9,'#3a3e40',{seg:24}));k.put(g,k.box(6.8,.6,.1,WHT),FX(1523)-FX(1499),0,.03);k.part('toggle',g,{press:1,at:[0,0,2],zoom:4})}
 var lamp;{const g=k.group(F,FX(1519),FY(282),10);g.add(k.cyl(2.9,.5,k.mat('#101113'),{seg:28}));lamp=new T.Mesh(new T.SphereGeometry(2.3,24,12),new T.MeshBasicMaterial({color:'#35d05a',toneMapped:false}));lamp.scale.z=.5;k.put(g,lamp,0,0,.5);k.part('status',g,{at:[0,0,2],zoom:4})}
 /* door tabs: a black recess with a ribbed slider */
 for(const s of [-1,1]){const g=k.group(F,FX(s<0?169.5:1655),FY(277),10);g.add(k.rbox(29.2,16.8,1.2,.4,BLK,.2));const rib=k.group(g,s*-1*(-1)*1,0,1);k.put(rib,k.plate([[-4.7,0],[4.7,0],[4.7,7],[-4.7,10]],16.4,BLK,.3),0,0,0);const q=rib.children[0];q.rotation.x=up;q.position.set(0,8.2,0);if(s>0)q.scale.x=1;for(let i=0;i<11;i++)k.put(rib,k.box(.35,15.8,.4,'#26282a'),-4+i*.8,0,10.1-(i*.8+.7)*.32);k.part('tabs',g,{at:[0,0,10],zoom:4})}
 /* display */
 let st=null;{const w=35.6,h=9.6,g=k.group(F,FX(1607.5),FY(197),10);g.add(k.frame(w+1.2,h+1.2,.5,.7,.5,BLK));k.put(g,k.box(w,h,.2,'#1a2a80'),0,0,0);
  const s=k.screen(w,h,560,(c,cw,ch,v)=>{st=v||st;const q=st||{},on=q.lcd!==null;c.fillStyle=on?'#4c58c4':'#10142c';c.fillRect(0,0,cw,ch);if(on){c.fillStyle='#e6eaff';c.font='600 '+ch*.33+'px "Courier New",monospace';c.textBaseline='middle';c.textAlign='left';const l=q.lcd||['OG3-FR Frame 2',''];c.fillText(l[0],cw*.035,ch*.29);c.fillText(l[1],cw*.035,ch*.73)}
   lamp.material.color.set(q.led===undefined?'#35d05a':q.led||'#1c2420').convertSRGBToLinear()});k.put(g,s,0,0,.25);k.part('lcd',g,{at:[0,0,1],zoom:4})}
 /* arms that keep the open door on the frame */
 const arms=[-1,1].map(s=>{const a=k.group(root,s*(BW/2-7),0,0),b=new T.Group;b.add(k.frame(100,17,1.4,4.6,2,k.mat('#d5d8d9',{roughness:.5})));b.children[0].position.x=50;a.add(b);b.rotation.y=-up;k.part('arms',a,{at:[s,0,70],n:[s,0,0]});return a});
 const set=t=>{F.position.set(0,-88*t,120*t);F.rotation.x=-.1*t;const y=-60*t,z=95*t,l=Math.hypot(y,z);for(const a of arms){a.position.set(a.position.x,8,zE-14);a.rotation.x=Math.atan2(-y,z);a.scale.z=Math.max(.01,l/100);a.visible=t>.02}};
 D.door.set=set;set(0);
};
