/* AJA OG-X-FR frame. Drawn in millimetres and scaled by OGX.S: 1 unit = 40 mm. Same frame as the Ross openGear OGX-FR, so this file starts from ../ross-opengear-ogx/model.js.
   Size: 482.6 x 88.9 x 449.58 mm (manual, page 42). Front print, badge and display: measured in AJA's product photo (3600 px wide, 1557 px = 482.6 mm).
   Front, interior and rear: Figures 2, 3 and 4 (pages 9 to 11). MFC-8322-S: Figure 8 (page 30) and the photo in the Ross controller card guide. MFC-OGX-N: photo in the same guide. */
const OGX={S:1/40,H:88.9,D:450,BW:432.6};
window.OGX_BUILD=(k,D)=>{
 const T=k.T,{H,BW}=OGX,root=k.group(null,0,0,0);root.scale.setScalar(OGX.S);
 const zE=OGX.D/2-22,zC=163,zM=-185,zR=-195,HOLE='#050606',up=Math.PI/2;
 const BLK=k.mat('#08090a',{metalness:0,roughness:.98}),BAR=k.mat('#0a0b0c',{metalness:0,roughness:.8}),INN=k.mat('#17181a',{metalness:0,roughness:.9}),ALU=k.mat('#83888a',{metalness:.2,roughness:.6}),MOD=k.mat('#a0a4a5',{metalness:.15,roughness:.65}),MET=k.mat('#8d9395',{metalness:.7,roughness:.35}),GRN=k.mat('#0e5a30',{metalness:0,roughness:.7}),WHT=k.mat('#e6e8e8',{roughness:.7}),GOLD=k.mat('#d2ad55',{metalness:.75,roughness:.35}),GRY=k.mat('#6d7173',{roughness:.6}),TIN=k.mat('#b9bdbe',{metalness:.4,roughness:.45});
 const P=(id,p,o,x=0,y=0,z=0,opt={})=>k.part(id,k.put(p,o,x,y,z),opt);
 /* many equal holes in one mesh */
 const holes=(par,pts,r,z,o={})=>{const c=new T.CylinderGeometry(r,r,.3,o.seg||6);c.rotateX(up);if(!o.flat)c.rotateZ(o.rot??up/3*1);const m=new T.InstancedMesh(c,new T.MeshBasicMaterial({color:o.c||'#020303'}),pts.length),q=new T.Matrix4;pts.forEach(([x,y],i)=>m.setMatrixAt(i,q.makeTranslation(x,y,0)));const g=new T.Group;g.add(m);return k.put(par,g,0,0,z)};
 /* printing: one see-through sheet in millimetres from the top left corner */
 const ink=(w,h,draw,ppm=9)=>{const c=document.createElement('canvas');c.width=Math.min(4096,Math.round(w*ppm));const s=c.width/w;c.height=Math.round(h*s);const g=c.getContext('2d');g.scale(s,s);g.textAlign='center';g.textBaseline='middle';draw(g,(t,x,y,z,col='#141617',a=0,wt=600,al='center')=>{g.save();g.translate(x,y);g.rotate(a);g.scale(z/29,z/29);g.font=wt+' 40px "Barlow Semi Condensed",Barlow,Arial,sans-serif';g.textAlign=al;g.fillStyle=col;g.fillText(t,0,0);g.restore()});
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));m.userData.ink=1;return m};
 const phil=(r,m=MET)=>{const g=new T.Group;g.add(k.cyl(r,1,m,{seg:24}));for(const a of [0,1]){const q=k.box(r*1.2,r*.28,.15,HOLE);q.rotation.z=.785+a*up;k.put(g,q,0,0,1)}return g};
 const led=(c,w=1.6,h=.9)=>new T.Mesh(new T.BoxGeometry(w,h,.8),new T.MeshBasicMaterial({color:new T.Color(c).convertSRGBToLinear(),toneMapped:false}));

 /* ---- chassis ---- */
 const L=zE-(-OGX.D/2),zc=(zE-OGX.D/2)/2;
 for(const s of [-1,1]){const sd=k.group(root,s*(BW/2-.8),0,0);
  const pl=k.plate([[-OGX.D/2,-H/2+9],[-OGX.D/2+7,-H/2],[zE,-H/2],[zE,H/2],[-OGX.D/2+7,H/2],[-OGX.D/2,H/2-9]].map(([z,y])=>[z,y]),1.6,BLK,.2);pl.rotation.y=-up;pl.position.x=.8;sd.add(pl);k.part('chassis',sd,{at:[0,20,60],n:[s,0,0]});
  /* perforations towards the rear */
  const pts=[];for(let i=0;i<19;i++)for(let j=0;j<20;j++)pts.push([(i-9)*6.4,(j-9.5)*3.3+(i%2?1.65:0)]);
  const v=holes(root,pts,1.35,0,{seg:12,flat:1});v.rotation.y=s*up;v.position.set(s*(BW/2+.05),0,-118);k.part('vents',v,{at:[0,0,1]});
  /* studs for the rear support bars */
  for(const [z,y] of [[-197,24],[-183,14],[-197,-24],[-183,-26]]){const g=new T.Group;g.add(k.cyl(1.3,4,MET,{seg:14}));k.put(g,k.cyl(2.5,1.2,MET,{seg:18}),0,0,4);g.rotation.y=s*up;P('studs',root,g,s*BW/2,y,z,{at:[0,0,5]})}
  /* rack ears */
  const q=new T.Shape,x0=BW/2-.8,x1=241.3;q.moveTo(x0,-H/2);q.lineTo(x1-3,-H/2);q.quadraticCurveTo(x1,-H/2,x1,-H/2+3);q.lineTo(x1,H/2-3);q.quadraticCurveTo(x1,H/2,x1-3,H/2);q.lineTo(x0,H/2);q.closePath();
  for(const y of [-38.1,38.1]){const h=new T.Path,cx=233,w=3.2,r=3.3;h.moveTo(cx-w,y-r);h.absarc(cx+w,y,r,-up,up,false);h.absarc(cx-w,y,r,up,up*3,false);q.holes.push(h)}
  const e=k.ext(q,2.4,BLK,.2);if(s<0){e.scale.x=-1;e.traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.side=T.DoubleSide}})}k.part('ears',k.put(root,e,0,0,zE-2.4),{at:[s*230,16,2.4]})}
 for(const s of [-1,1])k.part('chassis',k.put(root,k.box(BW-1.6,1.6,zE-zR,BLK),0,s*(H/2-.8),(zE+zR)/2),{at:[0,s,0],n:[0,s,0]});

 /* ---- interior, Figure 3: pixels to mm ---- */
 const IX=x=>(x-910.5)*.2508,IY=y=>(249-y)*.2824;
 k.put(root,k.box(BW-3,H-3,1.5,k.mat('#26282a',{metalness:0,roughness:.9})),0,0,zM);
 {const col=[[332,363],[313,184],[376,184],[313,242],[358,242],[313,300],[358,300],[394,135],[394,363]],p=[];for(let m=0;m<10;m++)for(const [x,y] of col)p.push([IX(x+m*123.6),IY(y)]);k.part('slots',holes(root,p,2.5,zM+.9,{seg:16,flat:1}),{at:[0,0,2]})}
 for(const s of [-1,1])k.put(root,k.box(1.6,H-4,zC-zM,INN),s*(BW/2-46),0,(zC+zM)/2);
 {const sl=[326,383,450,507,574.5,631,695,752,819.5,876.5,944,1001,1068,1125,1192.5,1249,1313.5,1370,1437.5,1494.5].map(IX),g=k.group(root,0,0,0);
  k.put(g,k.box(BW-98,2,5,ALU),0,-H/2+3,zC-6);k.put(g,k.box(BW-98,2,5,INN),0,H/2-3,zC-6);
  for(const x of sl)for(const y of [-1,1])for(const s of [-1,1])k.put(g,k.box(.8,2.2,zC-zM-24,y<0?GRY:INN),x+s*1.7,y*(H/2-4.4),(zC+zM)/2+3);
  k.part('slots',g,{at:[0,-H/2+8,zC],zoom:9})}
 /* power supplies. Left is PS1, the one that comes with the frame */
 const psu=(id,x)=>{const g=k.group(root,x,0,zC),w=42,X=v=>(v-361.5)*w/447,Y=v=>(497.5-v)*84/795;
  k.put(g,k.box(w,84,zC-zM-4,GRY),0,0,-(zC-zM)/2);k.put(g,k.rbox(w,84,1.2,.6,ALU,.2),0,0,0);
  const p=[];const row=(y,n,x0,st=55)=>{for(let i=0;i<n;i++)p.push([X(x0+i*st),Y(y)])};
  [[196,3,306],[239,4,278],[282,7,196],[325,8,168],[368,7,196],[411,8,188,49.4],[453,4,306],[496,4,278],[539,5,251],[582,4,278],[624,5,251],[667,8,168],[710,7,196],[752,8,168],[795,7,196],[838,4,278],[880,3,306]].forEach(r=>row(...r));
  k.part(id,holes(g,p,2.25,1.15,{flat:1,rot:0}),{at:[0,-18,2]});
  k.part(id,g,{at:[0,-18,2]});
  const sw=k.group(g,X(207),Y(178),1.2);k.put(sw,k.box(4.8,11.8,1.2,HOLE),0,0,.6);const r=k.box(3.8,10.4,2.6,'#1c1e20');r.rotation.x=.16;k.put(sw,r,0,0,1.6);k.part('psu-sw',sw,{at:[0,0,3],zoom:4,el:0,az:0});
  const st=k.group(g,X(160),Y(208),1.2);k.put(st,k.box(2.4,5.2,.3,HOLE),0,0,.1);for(const s of [-1,1])k.put(st,k.box(1.5,1.8,.5,'#8f9698'),0,s*1.2,.3);k.part('psu-led',st,{at:[0,0,1],zoom:4,el:0,az:0});
  const pr=ink(w,84,(c,t)=>{t('ON',X(271)+w/2,42-Y(145),3.2);t('STAT',X(161)+w/2,42-Y(150),2,'#141617',up)},16);k.put(g,pr,0,0,1.25);
  /* the handle runs from the upper right to the lower left */
  const a=[X(502),Y(196)],b=[X(187),Y(512)],len=Math.hypot(a[0]-b[0],a[1]-b[1]),h=k.group(g,(a[0]+b[0])/2,(a[1]+b[1])/2,0);h.rotation.z=Math.atan2(a[1]-b[1],a[0]-b[0]);k.put(h,k.rbox(len+3.4,3.4,3.4,1.7,'#232527',.8),0,0,6);for(const s of [-1,1])k.put(h,k.cyl(1.5,7,'#232527',{seg:14}),s*len/2,0,.8);k.part('psu-handle',h,{at:[0,0,9]})};
 psu('psu1',IX(140));psu('psu2',IX(1680.5));

 /* ---- cards. In the card's own frame x runs to the front, y up and z out of the side with the parts ---- */
 const DIPS=[],Q=.18,chip=(g,x,y,w,h,z=1.4,c='#101213')=>k.put(g,k.box(w*Q,h*Q,z,c),x,y,z/2);
 const dip=(g,x,y)=>{const d=k.group(g,x,y,0);k.put(d,k.box(6.6,13,3,WHT),0,0,1.5);for(let i=0;i<4;i++){const v=(1.5-i)*2.7;k.put(d,k.box(3.6,1.5,.2,'#3b3f42'),0,v,3);const q=k.box(1.4,1.3,.9,'#fafafa');k.put(d,q,-1,v,3.2);(DIPS[i]=DIPS[i]||[]).push(q)}k.part('c-dip',d,{at:[0,0,3.6],zoom:3});return d};
 const mute=(g,x,y)=>{const d=k.group(g,x,y,0);k.put(d,k.box(6,4.4,2.6,TIN),0,0,1.3);k.put(d,k.box(2.4,2,2,'#141617'),3.6,0,1.3);k.part('c-mute',d,{at:[2,0,2.6],zoom:3})};
 const jump=(g,x,y)=>{const d=k.group(g,x,y,0);k.put(d,k.box(6.8,7.2,2.6,'#0b0c0d'),1,0,1.3);for(const v of [-2.3,0,2.3]){k.put(d,k.box(3.4,.7,.7,TIN),-4,v,.5);k.put(d,k.box(3,.7,.7,GOLD),5.6,v,1.3)}k.put(d,k.box(4,4.4,2.9,'#1f2224'),5,1.15,1.35);k.part('c-jump',d,{at:[4,0,2.8],zoom:3})};
 const lock=(g,x,y)=>P('c-lock',g,k.rbox(11,7.6,2.4,1,MET,.4),x,y,0,{at:[0,0,2.4],zoom:3});
 const brk=(g,x,y,h)=>{const m=k.mat('#d9dee0',{roughness:.25,transparent:true,opacity:.35});k.put(g,k.box(12,h,1.2,m),x,y,.6);k.put(g,k.box(1.4,h,12,m),x+6.6,y,6);for(const s of [-1,1])k.put(g,phil(2.4),x-1,y+s*(h/2-5),1.2)};
 const fing=(g,x,y0,y1,n,front)=>{for(let i=0;i<n;i++)k.put(g,k.box(front?6.6:5,front?2:.45,.2,GOLD),x,y0+(y1-y0)*(i+.5)/n,.05)};
 function cardN(){ /* MFC-OG3-N */
  const g=new T.Group,X=z=>(1720+(z-630)/2.009-1950)*Q,Y=z=>(428-z)/2.009*Q,CX=v=>(v-1950)*Q,CY=v=>(235-v)*Q;
  const o=[[712,27],[750,66],[1092,66],[1092,355],[945,355],[945,740],[933,752],[808,752],[797,740],[797,610],[640,610],[640,828]].map(([x,y])=>[X(x),Y(y)]);
  const b=k.plate([[CX(78),CY(435)],[CX(78),CY(428)],[CX(27),CY(428)],[CX(27),CY(87)],[CX(78),CY(87)],[CX(78),CY(35)],...o].reverse(),1.6,GRN,.1);b.position.z=-1.6;g.add(b);
  fing(g,CX(39),CY(424),CY(92),60);fing(g,X(1050),Y(340),Y(75),6,1);
  chip(g,CX(262),CY(257),170,165,2.4);k.put(g,k.cyl(11,.4,'#8f9698',{seg:32}),CX(262),CY(257),2.4);
  [[655,210,92,90],[883,182,76,48],[520,325,55,40],[890,292,44,40],[430,220,46,46],[430,362,46,46],[825,360,44,60],[755,367,36,34],[700,367,24,34],[265,370,28,30],[345,373,36,34],[1195,210,42,42],[1340,210,42,42]].forEach(c=>chip(g,CX(c[0]),CY(c[1]),c[2],c[3]));
  [[1168,133],[1318,133],[1160,295],[1210,295],[1310,295],[1370,295]].forEach(([x,y])=>chip(g,CX(x),CY(y),38,44,4,'#54585a'));
  [[1127,142],[1280,142],[1127,300],[1245,300],[1280,300],[1405,300]].forEach(([x,y])=>chip(g,CX(x),CY(y),14,58,2.4,'#3b3f42'));
  [[975,125,28,106],[978,222,28,38],[980,295,28,54],[980,365,28,54]].forEach(([x,y,w,h])=>{chip(g,CX(x),CY(y),w,h,2,'#1a1c1e');for(let i=0;i<h/14;i++)for(const s of [-1,1])k.put(g,k.cyl(.35,6,TIN,{seg:6}),CX(x)+s*1.3,CY(y)+(i-(h/14-1)/2)*2.5,1)});
  {const s=k.group(g,CX(1047),CY(135),0);k.put(s,k.box(13.6,14.4,1.4,TIN),0,0,.7);k.put(s,k.box(9,.8,.3,HOLE),0,-6.4,1.4);k.part('c-sd',s,{at:[0,0,1.6],zoom:3})}
  brk(g,X(118),Y(428),66);
  const sl=k.group(g,X(322),0,0);for(let i=0;i<20;i++)k.put(sl,led('#e8c21a',2.6,.9),0,Y(183+i*16.53),.4);k.part('c-slotled',sl,{at:[0,Y(340),1],zoom:3.4});
  const cp=k.group(g,X(322),0,0);[514,531,548].forEach(y=>k.put(cp,led('#e8c21a',2.6,.9),0,Y(y),.4));k.part('c-cpu',cp,{at:[0,Y(531),1],zoom:3});
  P('c-ok',g,led('#35d05a',2.4,2),X(920),Y(528),.4,{zoom:3});
  P('c-can',g,led('#e8c21a',2.4,1.1),X(612),Y(722),.4,{zoom:3});P('c-eth',g,led('#e8c21a',2.4,1.1),X(612),Y(746),.4,{zoom:3});
  dip(g,X(630),Y(157));mute(g,X(905),Y(614));jump(g,X(890),Y(692));lock(g,X(710),Y(672));
  {const r=k.group(g,X(455),Y(338),0);k.put(r,k.box(4.4,4.4,1.4,TIN),0,0,.7);k.put(r,k.cyl(1.1,2.2,'#2a2c2e',{seg:16}),0,0,0);k.part('c-reset',r,{at:[0,0,2],zoom:3})}
  P('c-buzz',g,k.rbox(8.6,8.6,4,1.6,TIN,.4),X(562),Y(522),0,{at:[0,0,4],zoom:3});
  chip(g,X(455),Y(98),50,30,2,'#54585a');chip(g,X(625),Y(302),26,46,2,'#8f9698');chip(g,X(484),Y(222),30,28);chip(g,X(549),Y(328),22,30);
  k.put(g,ink(86,72,(c,t)=>{const x=v=>X(v)+86,y=v=>36-Y(v),w='#e8ecea';t('MFC-OG3-N',x(780),y(377),3.6,w,0,600);t('openGear',x(795),y(420),2.4,w);t('FRAME CONTROLLER',x(803),y(465),2,w);['SW1','SW2','SW3','SW4'].forEach((s,i)=>t(s,x(536),y(130+i*27),1.7,w));t('RESET',x(455),y(382),1.7,w);t('LOCK',x(587),y(648),1.8,w);t('ENABLED',x(702),y(522),1.6,w);t('DISABLED',x(705),y(555),1.6,w);t('1 2',x(798),y(522),1.6,w);t('2 3',x(798),y(555),1.6,w);t('ALARM CONFIG',x(731),y(591),1.6,w);t('OK',x(925),y(500),1.5,w);t('ALARM',x(908),y(571),1.5,w);t('ALARM',x(838),y(607),1.4,w);t('MUTE',x(838),y(625),1.4,w);t('CAN',x(560),y(724),1.4,w);t('ETHERNET',x(566),y(746),1.4,w);
   for(let i=0;i<20;i++)t('SLOT '+(i+1),x(372),y(183+i*16.53),1.1,w);['RJ45','CPU 0','CPU 1'].forEach((s,i)=>t(s,x(364),y(514+i*17),1.1,w));
   c.strokeStyle=w;c.lineWidth=.15;const R=(a,b,d,e)=>c.strokeRect(x(a),y(b),x(d)-x(a),y(e)-y(b));R(785,95,960,213);R(785,217,928,295);t('OFF(0) \u2192 ON(1)',x(858),y(80),1.5,w);['SW1 SW2','0   0   User','0   1   DHCP','1   0   192.168.2.1','1   1   10.1.2.1'].forEach((s,i)=>t(s,x(792),y(108+i*22),1.3,w,0,600,'left'));['SW3','0  User Pwd','1  None','SW4 Unused'].forEach((s,i)=>t(s,x(792),y(226+i*20),1.3,w,0,600,'left'))},30),-43,0,.06);
  return g}
 function cardS(){ /* MFC-8322-S */
  const g=new T.Group,X=v=>(v-1912)*Q,Y=v=>(215-v)*Q;
  const b=k.plate([[X(72),Y(415)],[X(72),Y(410)],[X(18),Y(410)],[X(18),Y(65)],[X(72),Y(65)],[X(72),Y(13)],[X(1715),Y(13)],[X(1735),Y(37)],[X(1912),Y(37)],[X(1912),Y(180)],[X(1860),Y(180)],[X(1860),Y(372)],[X(1854),Y(378)],[X(1781),Y(378)],[X(1775),Y(372)],[X(1775),Y(303)],[X(1690),Y(303)],[X(1690),Y(415)]].reverse(),1.6,GRN,.1);b.position.z=-1.6;g.add(b);
  fing(g,X(32),Y(406),Y(70),56);fing(g,X(1891),Y(176),Y(41),6,1);
  [[435,285,85,85],[245,300,44,44],[380,190,30,28],[783,103,26,28],[1150,93,26,28],[1040,75,24,26],[355,372,20,24],[160,265,26,28]].forEach(c=>chip(g,X(c[0]),Y(c[1]),c[2],c[3]));
  [[205,78,58,16],[275,77,38,22],[680,102,58,14],[742,77,28,14],[838,82,36,28],[845,128,14,60],[880,128,22,46],[633,77,46,26],[1213,102,40,26]].forEach(c=>chip(g,X(c[0]),Y(c[1]),c[2],c[3],2.2,'#6f7375'));
  k.put(g,k.cyl(6.4,4,'#1b1d1f',{seg:24}),X(790),Y(155),0);k.put(g,k.rbox(5,12,3,2.4,TIN,.4),X(537),Y(247),0);chip(g,X(286),Y(355),32,30,2,'#b9bdbe');
  {chip(g,X(940),Y(257),34,104,2,'#1a1c1e');for(let i=0;i<8;i++)for(const s of [-1,1])k.put(g,k.cyl(.35,6,TIN,{seg:6}),X(940)+s*1.4,Y(257)+(i-3.5)*2.3,1);chip(g,X(780),Y(243),44,34,2,'#1a1c1e');for(const a of [-1,0,1])for(const s of [-1,1])k.put(g,k.cyl(.35,6,TIN,{seg:6}),X(780)+a*2.4,Y(243)+s*1.4,1)}
  k.put(g,k.box(24,4,.1,'#d5d8d8'),X(1188),Y(253),.05);
  brk(g,X(1416),Y(190),58);
  {const u=k.group(g,X(1838),Y(207),0);k.put(u,k.box(7.4,7.6,3.8,TIN),0,0,1.9);k.put(u,k.box(.2,5.6,2.2,HOLE),3.75,0,1.9);k.part('c-usb',u,{at:[2,0,4],zoom:3})}
  P('c-alarm',g,led('#4a1010',2.4,1.6),X(1828),Y(262),.4,{zoom:3});P('c-ok',g,led('#35d05a',2.4,1.6),X(1828),Y(277),.4,{zoom:3});
  P('c-can',g,led('#e8c21a',2.4,1.1),X(1665),Y(361),.4,{zoom:3});P('c-eth',g,led('#e8c21a',2.4,1.1),X(1665),Y(379),.4,{zoom:3});
  dip(g,X(1685),Y(84));mute(g,X(1838),Y(308));jump(g,X(1812),Y(347));lock(g,X(1725),Y(366));
  {const r=k.group(g,X(838),Y(292),0);k.put(r,k.box(4.4,4.4,1.4,TIN),0,0,.7);k.put(r,k.cyl(1.1,2.2,'#2a2c2e',{seg:16}),0,0,0);k.part('c-reset',r,{at:[0,0,2],zoom:3})}
  P('c-buzz',g,k.rbox(8.8,8.8,4,1.6,TIN,.4),X(1633),Y(258),0,{at:[0,0,4],zoom:3});
  k.put(g,ink(100,72,(c,t)=>{const x=v=>X(v)+100,y=v=>36-Y(v),w='#e8ecea';t('MFC-8322-S',x(1788),y(152),2.6,w);t('openGear',x(1788),y(170),2,w);t('FRAME',x(1690),y(156),1.7,w);t('CONTROLLER',x(1703),y(169),1.7,w);['SW1','SW2','SW3','SW4'].forEach((s,i)=>t(s,x(1640),y(65+i*13.5),1.6,w));t('OFF(0) \u2192 ON(1)',x(1685),y(44),1.5,w);t('RESET',x(868),y(292),1.6,w);t('LOCK',x(1670),y(315),1.6,w);t('ENABLED 1 2',x(1720),y(260),1.5,w);t('DISABLED 2 3',x(1720),y(277),1.5,w);t('ALARM CONFIG',x(1728),y(295),1.5,w);t('ALARM',x(1805),y(250),1.4,w);t('OK',x(1805),y(268),1.4,w);t('ALARM',x(1795),y(302),1.3,w);t('MUTE',x(1795),y(312),1.3,w);t('CAN',x(1595),y(366),1.5,w);t('ETHERNET',x(1593),y(383),1.5,w);
   c.strokeStyle=w;c.lineWidth=.15;c.strokeRect(x(1758),y(45),x(1826)-x(1758),y(140)-y(45));['SW1 SW2','0 0 User','0 1 DHCP','1 0 192.168.2.1','1 1 10.1.2.1','SW3','0 User Pwd','1 None','SW4 Unused'].forEach((s,i)=>t(s,x(1761),y(50+i*10.7),1,w,0,600,'left'))},30),-50,0,.06);
  return g}
 const xN=IX(1569),place=c=>{const g=new T.Group;c.rotation.y=-up;g.add(c);g.position.set(xN,-1.5,zC);return g};
 /* in its slot: the edge that you see when the door is open */
 {const g=place(cardS());g.traverse(m=>{m.userData.part=undefined});const a=k.group(root,0,0,0);a.add(g);for(const id of Object.keys(k.parts))k.parts[id]=k.parts[id].filter(q=>{let n=q.obj;while(n){if(n==g)return false;n=n.parent}return true});for(const id of Object.keys(k.parts))if(!k.parts[id].length)delete k.parts[id];k.part('ctrl',a,{at:[xN,-10,zC+2],n:[0,0,1]});k.extra('n',a,true);k.extra('s',a,true)}
 const out=[];for(const [id,f] of [['s',cardS],['n',cardN]]){const a=k.group(root,0,0,0),g=place(f());a.add(g);out.push(g);k.extra(id,a)}
 /* reference card: only its front edge and the latch are shown by Ross */
 {const g=k.group(root,IX(251),-1.5,zC);k.put(g,k.box(1.6,74,zC-zM-6,GRN),0,0,-(zC-zM)/2+2);k.put(g,k.rbox(2.6,9,7,.8,MET,.3),-1.6,-28,-3);k.part('gfc',g,{at:[0,8,2]})}

 /* ---- rear, Figure 4: pixels to mm ---- */
 const R=k.group(root,0,0,zR);R.rotation.y=Math.PI;const X=x=>(x-979.5)*.2318,Y=y=>(291.5-y)*.2318,h4=(x,y)=>[X(x/1.192),Y((y+72.6)/1.192)],h4b=(x,y)=>[X((x-561+1851.3)/1.192),Y((y+72.6)/1.192)];
 k.put(R,k.box(BW-3,H-3,1,INN),0,0,-1);
 const plate=(a,b,m)=>k.rbox((b-a)*.2318-.3,362*.2318,1.4,.3,m,.15);
 P('panel2',R,plate(55,263,ALU),X(159),Y(293),0,{at:[8,-6,2]});P('panel1',R,plate(1708,1903,ALU),X(1805.5),Y(293),0,{at:[10,20,2]});
 for(let m=0;m<10;m++){const x=264+m*144.3,g=k.group(R,X(x+72.1),Y(293),0);g.add(plate(0,144.3,MOD));const rx=v=>(v-264-72.1)*.2318,ry=v=>(293-v)*.2318;
  holes(g,[[384,160],[289,217],[362,217],[289,284],[341,284],[289,351],[341,351],[311,426],[384,426]].map(([a,b])=>[rx(a),ry(b)]),2.4,1.35,{seg:18,flat:1});k.put(g,phil(2.4),0,ry(123),1.4);k.part('modules',g,{at:[0,0,2]})}
 for(const x of [172,220,1745,1825])k.put(R,phil(2.3),X(x),Y(123),1.4);
 {const a=[];for(let i=0;i<8;i++){a.push(h4(216,134+i*28),h4(241.5,148+i*28))}for(const y of [288,316,344])a.push(h4(190,y));for(const y of [234,262,290])a.push(h4(89,y));a.push(h4(115,275),h4(140,288),h4(165,275));k.part('rvent',holes(R,a,2.55,1.35,{flat:1}),{at:[X(181),Y(240),2]});
  const b=[];for(let i=0;i<4;i++)b.push(h4b(924,320+i*28));for(let i=0;i<5;i++)b.push(h4b(950,306+i*28));k.part('rvent',holes(R,b,2.55,1.35,{flat:1}),{at:[X(1868),Y(365),2]})}
 const iec=(id,x,s)=>{const g=k.group(R,X(x),Y(196),1.4),b=k.mat('#0b0c0d',{roughness:.7,metalness:0});
  g.add(k.plate([[-10.4,8.4],[-4,10.4],[0,14.6],[4,10.4],[10.4,8.4],[10.4,-9],[4,-10.8],[0,-14.6],[-4,-10.8],[-10.4,-9]].reverse(),2,b,.3));
  k.put(g,k.frame(21,18,5,1.6,2.4,b),0,-.2,1.6);k.put(g,k.box(18,15,.4,HOLE),0,-.2,1.8);for(const [a,c] of [[-4.6,1.8],[4.6,1.8],[0,-3.4]])k.put(g,k.box(1.5,4,4,TIN),a,c,3.4);
  for(const v of [12,-12])k.put(g,phil(1.9),0,v,2);
  k.part(id,g,{at:[0,0,6]});
  const w=k.group(R,X(x),Y(196),0),q=[[0,11.6,4],[0,7.4,9],[s*11.4,5.4,13],[s*12.4,4.6,13],[s*12.4,-4.6,13],[s*11.4,-5.6,13],[0,-7.6,9],[0,-11.6,4]];
  const c=new T.CurvePath;for(let i=1;i<q.length;i++)c.add(new T.LineCurve3(new T.Vector3(...q[i-1]),new T.Vector3(...q[i])));w.add(k.mesh?k.mesh(new T.TubeGeometry(c,80,.8,8),MET):new T.Mesh(new T.TubeGeometry(c,80,.8,8),MET));k.part('plock',w,{at:[s*12.4,0,13.5]})};
 iec('ps2',118,1);iec('ps1',1787,-1);
 {const g=k.group(R,X(98.5),Y(390.5),1.4);g.add(k.frame(14,12.4,1.8,.9,.5,TIN));g.add(k.box(12.4,11,.3,HOLE));k.put(g,k.box(4.4,1.8,.4,'#232527'),0,3.6,.1);for(let i=0;i<8;i++)k.put(g,k.box(.5,3,.3,GOLD),-3.6+i*1.02,-2.8,.2);for(const s of [-1,1])k.put(g,k.box(2.8,1.7,.5,'#d9dcdc'),s*4.4,4.3,1.3);k.part('eth',g,{at:[0,0,2]});k.put(R,k.box(13.8,3.8,.15,'#eef0f0'),X(98.5),Y(436),1.45)}
 const bnc=(id,x,y)=>{const g=new T.Group;g.add(k.cyl(6.4,1.6,MET,{seg:28}));k.put(g,k.cyl(4.8,11,MET,{seg:28}),0,0,1);k.put(g,k.cyl(3.6,.1,HOLE,{seg:24}),0,0,12);k.put(g,k.ring(2.4,1.2,.6,WHT),0,0,12);k.put(g,k.cyl(.7,.8,GOLD,{seg:10}),0,0,12);for(const s of [-1,1])k.put(g,k.cyl(.9,1.4,MET,{seg:10}),s*5,0,8).rotation.y=up;P(id,R,g,X(x),Y(y),1.4,{at:[0,0,12.6]})};
 bnc('ref1',1740,281);bnc('ref1',1739,428);bnc('ref2',1798,326);bnc('ref2',1799,392);
 k.put(R,ink(BW,H,(c,t)=>{const x=v=>X(v)+BW/2,y=v=>H/2-Y(v),W=c;c.fillStyle='#0b0c0d';for(const [a,b,h] of [[1739,320,28],[1739,388,30],[1798,358,30]])c.fillRect(x(a)-2.6,y(b)-h*.1159,5.2,h*.2318);
   t('PS2',x(239),y(149),2.4,undefined,0,700);t('PS1',x(1873),y(149),2.4,undefined,0,700);t('openGear',x(230),y(217),2.9,undefined,-up,500);t('OGX-FR',x(246),y(217),3.3,undefined,-up,700);
   t('CAUTION',x(220),y(338),1.35,undefined,-up);t('RISK OF SHOCK',x(228),y(338),1.35,undefined,-up);t('DO NOT OPEN',x(236),y(338),1.35,undefined,-up);t('100-240V~50-60Hz 600W',x(249),y(343),1.05,undefined,-up);
   t('ETHERNET',x(162),y(437),1.85,undefined,0,700);t('REF 1',x(1739),y(347),1.7,undefined,0,700);t('LOOP',x(1739),y(358),1.7,undefined,0,700);t('REF 2',x(1831),y(429),1.7,undefined,0,700);t('LOOP',x(1831),y(440),1.7,undefined,0,700);
   t('CAUTION: RISK OF SHOCK',x(1862),y(228),1.35,undefined,-up);t('DO NOT OPEN',x(1871),y(228),1.35,undefined,-up);t('100-240V~50-60Hz 600W',x(1887),y(233),1.85,undefined,-up);
   c.strokeStyle='#141617';c.lineWidth=.3;for(const [a,b] of [[234,298],[234,391],[1818,288],[1841,288]]){c.beginPath();c.moveTo(x(a),y(b)-2);c.lineTo(x(a)+2,y(b)+1.6);c.lineTo(x(a)-2,y(b)+1.6);c.closePath();c.stroke();c.fillStyle='#141617';c.fillRect(x(a)-.15,y(b)-.8,.3,1.2);c.fillRect(x(a)-.15,y(b)+.7,.3,.3)}}),0,0,1.46);

 /* ---- door, Figure 2: pixels to mm ---- */
 const FX=x=>(x-946.5)*.2415,FY=y=>(214.5-y)*.2415,dr=k.group(root,0,0,zE),F=k.group(dr,0,0,0),W=449,fh=86.2;
 k.part('door',k.put(F,k.box(BW-6,80,34,BLK),0,0,-17.5),{at:[120,40,0],n:[0,1,0]});
 {const m=k.mat('#7d4a33',{metalness:.5,roughness:.5});k.part('fans',k.put(F,k.box(BW-8,78,1.4,INN),0,0,-35.2),{at:[0,0,-1],n:[0,0,-1]});for(const s of [-1,1])k.put(F,k.box(BW-6,1,8,m),0,s*40.3,-30);for(const s of [-1,1]){k.put(F,k.box(1,80,8,m),s*(BW/2-2.5),0,-30);const c=k.cyl(9,.4,INN,{seg:28});c.rotation.x=-up;k.put(F,c,s*160,40,-15)}}
 k.part('door',k.put(F,k.rbox(W,fh,10,.8,BLK,.4),0,0,0),{at:[0,-30,10]});
 {const hx=[];for(let n=0;n<=68;n++){const x=77+25.6*n,ed=n<5||n>63;for(let y=n%2?360:375;y>150;y-=29.5){if(ed&&y<284)continue;const arc=165-22*(1-((x-946.5)/776)**2);if(y-13<arc+6&&y<arc+13)continue;if(Math.abs(x-946.5)<46&&y>318)continue;if(Math.abs(Math.abs(x-946.5)-690)<12&&(Math.abs(y-183)<13||Math.abs(y-360)<13))continue;hx.push([FX(x),FY(y)])}}
  k.part('grille',holes(F,hx,3.2,9.98,{flat:1,c:'#030404'}),{at:[-60,-14,1]});}
 for(const x of [256.5,1636.5])for(const y of [183,360])P('dscrew',F,phil(2.6,k.mat('#1b1c1e',{roughness:.6})),FX(x),FY(y),9.4,{zoom:4});
 {const t=ink(40,40,(c)=>{c.translate(20,20);const q=9.0,p=3.6;c.beginPath();
   /* outline of the big X, measured in the photo: 36 x 36 mm */
   const X0=17.2,d=4.6;[[-X0,-X0+d],[-X0+d,-X0],[0,-d*1.05],[X0-d,-X0],[X0,-X0+d],[d*1.05,0],[X0,X0-d],[X0-d,X0],[0,d*1.05],[-X0+d,X0],[-X0,X0-d],[-d*1.05,0]].forEach(([x,y],i)=>i?c.lineTo(x*.52,y*.52):c.moveTo(x*.52,y*.52));c.closePath();c.fillStyle='#0a0b0c';c.fill();c.lineJoin='round';c.lineWidth=1.5;c.strokeStyle='#eef0f0';c.stroke()},16);k.put(F,t,0,FY(355),10.3)}
 /* upper bar with its curved lower edge */
 {const p=[[17,36],[17,180],[170,180],[170,166]];for(let i=1;i<48;i++){const x=170+i*1552/48;p.push([x,166-22*(1-((x-946)/776)**2)])}p.push([1722,166],[1722,180],[1876,180],[1876,36]);k.part('door',k.put(F,k.plate(p.map(([x,y])=>[FX(x),FY(y)]),12,BAR,.7),0,0,10),{at:[-150,30,12.5]});
  const a=[],b=[];for(let i=0;i<=48;i++){const x=174+i*1544/48,y=166-22*(1-((x-946)/776)**2);a.push([FX(x),FY(y-3)]);b.push([FX(x),FY(y+6.5)])}
  var glow=new T.Mesh(new T.ShapeGeometry(k.shape([...a,...b.reverse()])),new T.MeshBasicMaterial({color:'#4aa9f5',toneMapped:false,side:T.DoubleSide}));k.part('glow',k.put(F,glow,0,0,10.6),{at:[60,FY(152),.4],zoom:8,el:-.12});
  const c=document.createElement('canvas');c.width=128;c.height=64;const g=c.getContext('2d'),l=g.createLinearGradient(0,0,0,64);l.addColorStop(0,'rgba(255,255,255,.55)');l.addColorStop(.35,'rgba(255,255,255,.16)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,128,64);g.globalCompositeOperation='destination-in';const h=g.createLinearGradient(0,0,128,0);[[0,0],[.08,1],[.92,1],[1,0]].forEach(([p,a])=>h.addColorStop(p,`rgba(0,0,0,${a})`));g.fillStyle=h;g.fillRect(0,0,128,64);
  var wash=new T.Mesh(new T.PlaneGeometry(FX(1700)*2,28),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false,toneMapped:false}));wash.userData.ink=1;k.put(F,wash,0,FY(156)-14,10.45)}
 /* print on the bar: strokes measured in AJA's photo, in half pixels of 0.155 mm */
 const CY='#19d3ea',WH='#eef1f1',strokes=(c,L,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';for(const l of L){c.beginPath();l.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}};
 k.put(F,ink(72,26,c=>{c.translate(36,1);c.scale(.155,.155);c.translate(-320,-20);
   strokes(c,[[[261,108],[249,93]].slice(0,0),[[249,92],[257,59]],[[261,110],[270,64]],[[279,80],[287,46]],[[287,101],[298,50]],[[302,110],[312,62]],[[317,100],[326,62]],[[334,92],[344,31]],[[345,98],[354,52]],[[361,92],[372,42]],[[375,95],[381,66]]].filter(l=>l.length),CY,5);
   const e=x=>[[x+48,158],[x+4,158],[x+2,156],[x+2,128],[x+4,126],[x+44,126],[x+46,128],[x+46,142],[x+4,142]];
   strokes(c,[[[112,126],[152,126],[155,129],[155,155],[152,158],[112,158],[110,155],[110,129],[112,126]],[[166,170],[166,129],[168,126],[206,126],[209,129],[209,155],[206,158],[168,158]],e(218),[[275,158],[275,129],[277,126],[313,126],[317,129],[317,158]],[[376,120],[334,120],[330,123],[330,155],[333,158],[374,158],[377,155],[377,140],[352,140]],e(383),[[441,126],[481,126],[484,129],[484,158],[443,158],[440,155],[440,145],[443,142],[482,142]],[[496,158],[496,130],[499,126],[533,126]]],WH,6)},16),FX(946),FY(36)-13.5,22.05);
 k.put(F,ink(26,8,c=>{c.translate(13,4);c.scale(.155,.155);c.translate(-774,-173);strokes(c,[[[723,161],[751,161],[754,164],[754,183],[751,186],[723,186],[720,183],[720,164],[723,161]],[[795,157],[766,157],[763,160],[763,183],[766,186],[792,186],[795,183],[795,171],[778,171]]],WH,5);strokes(c,[[[806,164],[827,186]],[[827,164],[806,186]]],CY,4)},22),188,18.4,22.05);
 {const g=k.group(F,158,28.4,22);k.put(g,k.box(11.6,.6,.1,WHT),9.4,0,.03)}
 {const g=k.group(F,-205.5,26,22);g.add(k.rbox(25.6,25.6,1.4,1.4,k.mat('#f3f4f4',{roughness:.5}),.3));k.put(g,ink(24,8,q=>{const aja=(q,x,y,w)=>{/* AJA word mark, x,y = middle */const h=w*.205,z=(pts)=>{q.beginPath();pts.forEach(p=>q.lineTo(x-w/2+p[0]*w,y-h/2+p[1]*h));q.closePath();q.fill()};z([[0,1],[.2,0],[.27,0],[.42,1],[.31,1],[.27,.72],[.17,.72],[.2,.5],[.245,.5],[.225,.3],[.11,1]]);z([[.47,0],[.565,0],[.565,.86],[.53,1.08],[.43,1.08],[.43,.84],[.47,.8]]);z([[.58,1],[.78,0],[.85,0],[1,1],[.89,1],[.85,.72],[.75,.72],[.78,.5],[.825,.5],[.805,.3],[.69,1]])};q.fillStyle='#3f86c9';aja(q,12,4,21.6)},20),-.3,.9,1.46);k.put(g,k.text('VIDEO SYSTEMS',{h:1.2,w:600,color:'#26282a'}),5.6,-3.2,1.45)}
 {const g=k.group(F,155,28.4,22);g.add(k.ring(3.9,3.1,.4,WHT));g.add(k.cyl(3.1,.2,HOLE,{seg:28}));g.add(k.cyl(2,1.4,'#4a4e50',{seg:24}));k.part('toggle',g,{press:1,at:[0,0,2],zoom:4})}
 /* door tabs */
 for(const s of [-1,1]){const g=k.group(F,s*(946.5-111)*.2415,FY(220),10);g.add(k.rbox(29.2,16.8,1.2,.4,BLK,.2));const rib=k.group(g,s*-1*(-1)*5.6,0,1);k.put(rib,k.plate([[-4.7,0],[4.7,0],[4.7,7],[-4.7,10]],16.4,BLK,.3),0,0,0);const q=rib.children[0];q.rotation.x=up;q.position.set(0,8.2,0);if(s>0)q.scale.x=1;for(let i=0;i<11;i++)k.put(rib,k.box(.35,15.8,.4,'#26282a'),-4+i*.8,0,10.1-(i*.8+.7)*.32);k.part('tabs',g,{at:[s*5.6,0,10],zoom:4})}
 /* display */
 let st=null;{const w=37.2,h=11.2,g=k.group(F,188,28.4,22);g.add(k.frame(w+1.4,h+1.4,.5,.7,.5,BLK));k.put(g,k.box(w,h,.2,'#1a2a80'),0,0,0);
  const s=k.screen(w,h,560,(c,cw,ch,v)=>{st=v||st;const q=st||{};DIPS.forEach((l,i)=>l.forEach(o=>o.position.x=q.dip&&q.dip[i]?1:-1));{const q=c.createLinearGradient(0,0,0,ch);q.addColorStop(0,'#4a7fe0');q.addColorStop(.7,'#62abfb');c.fillStyle=q;c.fillRect(0,0,cw,ch)}c.fillStyle='#f4f7ff';c.font='600 '+ch*.31+'px "Courier New",monospace';c.textBaseline='middle';c.textAlign='left';const l=q.lcd||['AJA OG-X Frame',''];c.fillText(l[0],cw*.035,ch*.29);c.fillText(l[1],cw*.035,ch*.73);
   const on=q.glow===undefined?'#4aa9f5':q.glow;for(const m of [glow,wash]){const b=m==wash;m.visible=!b||!!on;m.material.color.set(on||'#17181a').convertSRGBToLinear()}});k.put(g,s,0,0,.25);k.part('lcd',g,{at:[0,0,1],zoom:4})}
 /* arms that keep the open door on the frame */
 const arms=[-1,1].map(s=>{const a=k.group(root,s*(BW/2-7),0,0),b=new T.Group;b.add(k.frame(100,17,1.4,4.6,2,k.mat('#d5d8d9',{roughness:.5})));b.children[0].position.x=50;a.add(b);b.rotation.y=-up;k.part('arms',a,{at:[s,0,70],n:[s,0,0]});return a});
 const set=t=>{F.position.set(0,-88*t,120*t);F.rotation.x=-.1*t;const y=-60*t,z=95*t,l=Math.hypot(y,z);for(const a of arms){a.position.set(a.position.x,8,zE-14);a.rotation.x=Math.atan2(-y,z);a.scale.z=Math.max(.01,l/100);a.visible=t>.02}for(const g of out)g.position.z=zC+250*t};
 D.door.set=set;set(0);
};
