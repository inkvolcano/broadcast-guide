/* EVS XHub3, 1U hub. Scale: u = 0.03 units per mm.
   Sizes: drawings in the XHub3 technical reference 4.01, pages 2 and 3 (482.6 over the ears, 43.65 high, body 300.5 deep, 357.5 with the handles).
   Front and rear: measured from the line drawings on pages 3 and 6, kept here as px of those drawings at 535 dpi (see Q and P). */
window.X3model=k=>{
 const T=k.T,u=.03,H=43.65,HH=H/2,W=447,ZF=150,ZR=-150.5;
 const root=k.group(null,0,0,0),M=(c,r,m,e)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:e});
 const sheet=M('#7f8385',.45,.4,.5),blk=M('#0d0e0f',.6,.1,.25),dark=M('#050506',.9,0,.05),steel=M('#9da2a4',.3,.8,.8),lens=M('#c9cccb',.4,0,.4),cream='#e6dcc4';
 const box=(w,h,d,m,x,y,z,p=root)=>k.put(p,k.box(w*u,h*u,d*u,m),x*u,y*u,z*u);
 const art=(w,h,px,draw)=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),px/w);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*u,h*u),new T.MeshStandardMaterial({map:t,roughness:.65,metalness:.05,envMapIntensity:.25}));o.receiveShadow=true;return o};
 const BG='#262625',INK='#f1f1ef';
 /* drawing helper: x0,y0 = px of the top left corner, s = mm per px */
 const pen=(g,q,x0,y0,s)=>{const X=x=>(x-x0)*s*q,Y=y=>(y-y0)*s*q;return {X,Y,q,
  t:(t,x,y,h=2.2,rot=0,al='center')=>{g.save();g.translate(X(x),Y(y));g.rotate(rot);g.font=`600 ${h*1.35*q}px "Barlow Semi Condensed","Arial Narrow",Arial`;g.fillStyle=INK;g.textAlign=al;g.textBaseline='middle';g.fillText(t,0,0);g.restore()},
  b:(a,b,c,d,r=9)=>{const R=r*s*q,x=X(a),y=Y(b),x1=X(c),y1=Y(d);g.beginPath();g.moveTo(x+R,y);g.arcTo(x1,y,x1,y1,R);g.arcTo(x1,y1,x,y1,R);g.arcTo(x,y1,x,y,R);g.arcTo(x,y,x1,y,R);g.closePath();g.strokeStyle=INK;g.lineWidth=.45*q;g.stroke()}}};
 const led=()=>{const g=new T.Group;g.add(k.ring(1.85*u,1.4*u,.5*u,dark));g.add(k.cyl(1.4*u,.7*u,lens,{seg:20}));return g};
 const slide=(w,h,up)=>{const g=new T.Group;g.add(k.box(w*u,h*u,.3*u,dark));k.put(g,k.box((w-1)*u,h*.45*u,2.6*u,M('#d9dad8',.5,0,.4)),0,(up?1:-1)*h*.24*u,.3*u);return g};
 /* case */
 k.part('case',box(W,H,300.5,sheet,0,0,(ZF+ZR)/2));
 {const tp=k.face(root,'top',0,(HH+.02)*u,0);for(const [x,y] of [[449,20],[830,20],[1211,20],[222,91],[1439,91],[222,408],[1439,408],[222,726],[1439,726]]){const g=new T.Group;g.add(k.cyl(3*u,.8*u,M('#4a4d4f',.4,.6,.5),{seg:20}));k.put(g,k.cyl(1.2*u,.1*u,dark,{seg:6}),0,0,.8*u);
  k.part('case',k.put(tp,g,(x-830.5)*.3545*u,(150.5-(y-3)*.3545)*u,0))}}
 /* left side: air holes (only the left side is drawn in the manual) */
 {const pl=art(300,40,2400,(g,q)=>{g.fillStyle='#8b8f91';g.fillRect(0,0,300*q,40*q);g.fillStyle='#0c0d0e';for(let r=0;r<9;r++)for(let c=0;c<10;c++){const x=(64+c*25.7+(r%2?12.8:0)-3)*.3536,y=(149+r*7.3-117)*.3536;if(x>105)continue;g.beginPath();for(let a=0;a<6;a++)g.lineTo((x+Math.cos(a*Math.PI/3)*2.3)*q,(y+Math.sin(a*Math.PI/3)*2.3)*q);g.fill()}
   g.strokeStyle='#5b5f61';g.lineWidth=.6*q;g.beginPath();g.moveTo(289*q,4*q);g.lineTo(289*q,40*q);g.stroke()});
  const F=k.face(root,'front',(-W/2-.05)*u,0,(ZF+ZR)/2*u);k.part('vents',k.put(F,pl,0,0,0),{zoom:12});const s=k.cyl(4*u,1*u,steel);k.put(F,s,((781-3)*.3536-150.2)*u,0,0)}
 /* ears and handles */
 for(const s of [-1,1]){const w=17.7,sh=k.shape([[-w/2,-HH],[w/2,-HH],[w/2,HH],[-w/2,HH]].map(p=>p.map(v=>v*u)));for(const y of [-16.3,16.3]){const h=new T.Path,a=4,b=1.3;h.absarc(-b*u,y*u,a*u,Math.PI/2,Math.PI*1.5);h.absarc(b*u,y*u,a*u,-Math.PI/2,Math.PI/2);sh.holes.push(h)}
  k.part('ears',k.put(root,k.ext(sh,3*u,sheet,.01),s*(241.3-w/2)*u,0,ZF*u),{zoom:9});
  const D=57,r=8.5,p=[[0,-HH],[D-r,-HH]];for(let i=1;i<=8;i++){const a=(-90+i*11.25)*Math.PI/180;p.push([D-r+Math.cos(a)*r,-HH+r+Math.sin(a)*r])}for(let i=0;i<=8;i++){const a=i*11.25*Math.PI/180;p.push([D-r+Math.cos(a)*r,HH-r+Math.sin(a)*r])}p.push([0,HH]);
  const hs=k.shape(p.map(q=>q.map(v=>v*u))),h=new T.Path,cx=38.9*u,R=12.4*u;h.absarc(cx,3.5*u,R,0,Math.PI);h.absarc(cx,-3.5*u,R,Math.PI,Math.PI*2);hs.holes.push(h);const m=k.ext(hs,7.2*u,sheet,.01);m.rotation.y=-Math.PI/2;const g=new T.Group;g.add(m);k.part('handles',k.put(root,g,(s<0?-216.3:223.5)*u,0,ZF*u),{zoom:9,az:s*.5})}
 /* ---- front: px of the drawing on page 3 ---- */
 {const F=k.group(root,0,0,ZF*u),s=.1333,Q=(x,y)=>[(x-1719)*s,(191-y)*s],at=(o,x,y,z=0)=>{const [a,b]=Q(x,y);return k.put(F,o,a*u,b*u,z*u)},w=432.4,h=42.8;
  const pl=art(w,h,3600,(g,q)=>{g.fillStyle=BG;g.fillRect(0,0,w*q,h*q);const d=pen(g,q,1719-w/2/s,191-h/2/s,s);
   g.fillStyle='#5d5957';g.fillRect(d.X(620),d.Y(199),531*s*q,115*s*q);d.t('XHub3',885,258,8.4);
   d.b(1286,70,1361,245);d.t('STATUS',1323.5,159,2);d.b(1361,70,1437,245);d.t('SPEED',1399,159,2);d.b(1437,70,1780,245);d.t('BRANCH STATUS',1591,99);for(let i=0;i<8;i++)d.t(i+1,1474+38.2*i,159);
   d.b(1810,70,1897,245);d.t('MASTER',1854,151,2);d.t('SLAVE',1854,233);d.b(1960,70,2049,245);d.t('VER',2005,151);d.t('PSU 1',2843,68);d.t('PSU 2',3077,68);
   const x=d.X(2196),y=d.Y(124),z=s*q;g.strokeStyle=g.fillStyle=INK;g.lineWidth=.45*q;g.beginPath();g.moveTo(x-26*z,y);g.lineTo(x+26*z,y);g.moveTo(x-12*z,y);g.lineTo(x-2*z,y-11*z);g.lineTo(x+8*z,y-11*z);g.moveTo(x-4*z,y);g.lineTo(x+5*z,y+10*z);g.lineTo(x+13*z,y+10*z);g.stroke();g.beginPath();g.arc(x-27*z,y,5*z,0,7);g.arc(x+9*z,y-11*z,3.4*z,0,7);g.fill();g.fillRect(x+12*z,y+7*z,6*z,6*z);g.beginPath();g.moveTo(x+24*z,y-5*z);g.lineTo(x+33*z,y);g.lineTo(x+24*z,y+5*z);g.fill()});
  k.part('case',k.put(F,pl,0,0,.15*u));
  k.part('status',at(led(),1323,191,.2),{zoom:4});k.part('speed',at(led(),1398,191,.2),{zoom:4});for(let i=0;i<8;i++)k.part('branch',at(led(),1474+38.2*i,191,.2),{zoom:5});
  k.part('ms',at(slide(4.4,6.8,1),1853.5,190.5,.2),{zoom:4});k.part('ver',at(slide(4.4,6.8,0),2003.5,190.5,.2),{zoom:4});
  {const g=new T.Group;g.add(k.box(12.8*u,12.9*u,.2*u,dark));const sh=[[-4.2,-3.9],[4.2,-3.9],[4.2,1.9],[2.6,3.9],[-2.6,3.9],[-4.2,1.9]].map(p=>p.map(v=>v*u)),o=[[-6,-6],[6,-6],[6,6],[-6,6]].map(p=>p.map(v=>v*u)),S=k.shape(o);S.holes.push(new T.Path(sh.map(p=>new T.Vector2(...p))));g.add(k.ext(S,1.6*u,steel,.006));k.put(g,k.box(5.6*u,3.2*u,1.2*u,'#dfe0de'),0,-.8*u,.2*u);k.part('usb',at(g,2196,190.5,.2),{zoom:4})}
  for(const [id,x] of [['pw1',2843.5],['pw2',3077]]){const g=new T.Group;g.add(k.box(19.4*u,28.4*u,1.4*u,blk));const r=k.box(15.6*u,23.4*u,4*u,M('#17181a',.35,.1,.4));r.rotation.x=.1;k.put(g,r,0,0,1.2*u);k.part(id,at(g,x,192,.2),{zoom:5})}}
 /* ---- rear: px of the drawing on page 6 ---- */
 {const s=.13284,R=k.face(root,'right',0,0,ZR*u),at=(o,x,y,z=0)=>k.put(R,o,(x-1718.5)*s*u,(203-y)*s*u,z*u),x0=57,x1=3367,y0=54,y1=352,w=(x1-x0)*s,h=(y1-y0)*s;
  const BX=[1933,2116,2297,2479,2660,2843,3024,3207];
  const pl=art(w,h,3600,(g,q)=>{g.fillStyle=BG;g.fillRect(0,0,w*q,h*q);const d=pen(g,q,x0,y0,s),V=-Math.PI/2;
   d.t('PSU 2',134,81);d.t('PSU 1',497,81);d.t('85 - 264VAC',76,203,2.2,V);d.t('47 - 63Hz',97,203,2.2,V);d.t('0.5A - 0.15A',118,203,2.2,V);
   d.b(873,98,927,271,2);d.t('XHUB [3]',900,188,2.4,V);d.t('PN',900,293,2.4,V);d.b(1271,98,1325,271,2);d.t('SN',1297,293,2.4,V);d.t('Made in',1087,225,2.4);d.t('Belgium',1087,254,2.4);
   d.b(1352,74,1547,178);d.t('CONFIG',1450,162);d.b(1570,74,1676,178);d.t('STATUS',1623,162);d.b(1676,74,1790,178);d.t('SPEED',1730,162);d.b(1447,179,1790,290);for(let i=0;i<8;i++)d.t(i+1,1483+39.4*i,205);d.t('BRANCH STATUS',1619,273);d.t('LINK',1391,298);
   BX.forEach((x,i)=>{d.t('IN '+(i+1),x-69,87);d.t('OUT '+(i+1),x-79,328)});d.t('SDTI',3323,128,2.8);d.t('IN',3323,155,2.8);d.t('SDTI',3323,262,2.8);d.t('OUT',3323,288,2.8);
   /* fan openings: one shape, four times a quarter turn */
   for(let i=0;i<4;i++){g.save();g.translate(d.X(1083),d.Y(203));g.rotate(i*Math.PI/2);g.scale(s*q,s*q);g.beginPath();g.moveTo(-138,22);g.quadraticCurveTo(-146,20,-145,0);g.arc(0,0,145,Math.PI,Math.PI+1.2);g.quadraticCurveTo(-49,-138,-44,-130);g.lineTo(-4,-96);g.quadraticCurveTo(2,-88,-8,-86);g.quadraticCurveTo(-44,-82,-62,-60);g.lineTo(-130,18);g.quadraticCurveTo(-134,24,-138,22);g.fillStyle='#0a0b0b';g.fill();g.strokeStyle='#4a4b4b';g.lineWidth=2;g.stroke();g.restore()}});
  k.part('case',at(pl,(x0+x1)/2,(y0+y1)/2,.15));
  const fan=new T.Group;for(const a of [-121,121])for(const b of [-121,121])k.put(fan,k.cyl(2.2*u,1*u,steel,{seg:20}),a*s*u,b*s*u,0);k.part('fan',at(fan,1083,204,.2),{zoom:7});
  const bnc=()=>{const g=new T.Group;g.add(k.cyl(7.6*u,2.4*u,steel,{seg:6}));g.add(k.tube(5.6*u,5.6*u,4.4*u,13*u,steel));k.put(g,k.cyl(4.4*u,.2*u,cream),0,0,6*u);k.put(g,k.cyl(2.2*u,4*u,'#efe9da'),0,0,6*u);k.put(g,k.cyl(.8*u,5*u,dark),0,0,6*u);for(const a of [-1,1])k.put(g,k.cyl(1*u,2.2*u,steel,{seg:12}),a*5.4*u,0,8.6*u).rotation.y=a*Math.PI/2;return g};
  BX.forEach((x,i)=>{k.part(i?'sin':'in1',at(bnc(),x,139,.2),{zoom:6});k.part(i?'sout':'out1',at(bnc(),x,273,.2),{zoom:6})});
  for(const [x,id] of [[311,'mains2'],[674,'mains1']]){const g=new T.Group,q=[[-13.2,9],[13.2,9],[13.2,-4],[8.6,-9],[-8.6,-9],[-13.2,-4]];g.add(k.box(28.2*u,32.2*u,1.4*u,blk));k.put(g,k.plate(q.map(p=>p.map(v=>v*u)),1.8*u,M('#1b1c1e',.5,.1,.3),.008),0,0,1.4*u);k.put(g,k.plate(q.map(p=>p.map(v=>v*.88*u)),.1*u,'#000',0),0,0,3.2*u);for(const [a,b] of [[-7,1.6],[7,1.6],[0,-3]])k.put(g,k.box(2*u,5*u,1.4*u,M('#c9c5b8',.3,.8,.8)),a*u,b*u,3.2*u);k.part(id,at(g,x,203,.2),{zoom:6});for(const e of [-137,136])at(k.cyl(2.1*u,1*u,steel,{seg:20}),x+e,203,.2)}
  {const g=new T.Group;g.add(k.box(22.7*u,7.7*u,2*u,M('#1c1d1f',.5,0,.3)));for(let i=0;i<8;i++){k.put(g,k.box(1.5*u,4.6*u,.1*u,'#5a5c5e'),(i-3.5)*2.6*u,0,2*u);k.put(g,k.box(1.4*u,1.8*u,.9*u,'#e8e8e4'),(i-3.5)*2.6*u,1.3*u,2*u)}k.part('dip',at(g,1449.5,115,.2),{zoom:5})}
  k.part('link',at((()=>{const g=new T.Group;g.add(k.ring(3.1*u,2*u,.8*u,steel));g.add(k.cyl(2*u,.2*u,dark));return g})(),1391,254,.2),{zoom:5});
  k.part('status',at(led(),1622,105,.2),{zoom:4});k.part('speed',at(led(),1729,105,.2),{zoom:4});for(let i=0;i<8;i++)k.part('branch',at(led(),1483+38.4*i,238,.2),{zoom:5})}
};
