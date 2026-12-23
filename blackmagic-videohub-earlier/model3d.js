/* 3D models of the earlier Videohub routers. Scale: 11 units = 482.6 mm. Positions are pixels of a 1324 px wide front (1324 px = 482.6 mm),
   measured from the vector drawings in the Videohub manual (February 2020, pages 5, 10, 26, 33, 39, 41 to 43) and the size pictures in Blackmagic's specification sheets. */
window.VE_KEYCOL={w:'#dfe6ea',r:'#ff3a30'};
window.VE_BUILD=(id,M)=>k=>{
 const s=11/1324,b=BM(k,s),T=THREE,W=1324,keys={},root=k.group(null,0,0,0);
 const H={'smart-40x40':243,'compact':243,'studio':243,'broadcast':975,'universal-72':607,'universal-288':2194}[id]||121,P=b.map(0,0,W,H);
 const cards=M.kind=='cards',DP=M.kind=='lcd'?366:{broadcast:180,studio:180,'universal-72':369,'universal-288':368}[id]||58,zF=DP/2*s;
 const F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,zF),r=k.group(R,0,0,1*s);
 const at=(f,o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),z);if(i)k.part(i,o,{zoom:4.2,...p});return o};
 const t=(a,x,y,h=5.4,o={})=>b.text(r,a,P(x,y),h,o),vt=(a,x,y,h=5.4,c)=>{const g=k.text(a,{h:h*s,w:600,color:c||'#e4e8e8'});g.rotation.z=Math.PI/2;return b.put(r,g,P(x,y),.6)};
 const cols=(x,n,p)=>[...Array(n)].map((_,i)=>x+p*i),grey='#3b4346',dark='#33393b';
 k.screens.push(st=>{const l=st?.lit||{};for(const n in keys)keys[n].userData.lit(VE_KEYCOL[l[n]]||null)});
 /* geometry helpers, collected per material so that hundreds of sockets stay fast */
 const cyl=(R1,h,seg,z=0)=>{const g=new T.CylinderGeometry(R1*s,R1*s,h*s,seg);g.rotateX(Math.PI/2);g.translate(0,0,(h/2+z)*s);return g},bx=(w,h,d,x=0,y=0,z=0)=>{const g=new T.BoxGeometry(w*s,h*s,d*s);g.translate(x*s,y*s,(z+d/2)*s);return g};
 const ext=(pts,d,z=0,hole)=>{const sh=k.shape(pts.map(p=>p.map(v=>v*s)));if(hole){const h=new T.Path;hole.forEach(([x,y],i)=>i?h.lineTo(x*s,y*s):h.moveTo(x*s,y*s));h.closePath();sh.holes.push(h)}const g=new T.ExtrudeGeometry(sh,{depth:d*s,bevelEnabled:false});g.translate(0,0,z*s);return g};
 const N=()=>{const m=b.nickel();m.side=T.DoubleSide;return m},gold=()=>k.mat('#e3b34a',{metalness:.8,roughness:.3});
 const many=(pts,sets,z=0)=>{const g=new T.Group;for(const [geo,m] of sets)g.add(b.merge(pts.flatMap(p=>geo.map(x=>[x,...P(...p),z*s])),m));return g};
 /* light socket, square = flange with four lobes (3G routers), otherwise a round nut (interface cards) */
 const bnc=(pts,sq,q=1)=>{const S=p=>p.map(([a,z])=>[a*q,z*q]),seg=pts.length>200?16:22;
  const lobe=[...Array(48)].map((_,i)=>{const a=i/48*Math.PI*2,e=(16+4.2*Math.pow(Math.abs(Math.sin(2*a)),6))*q;return[Math.cos(a)*e,Math.sin(a)*e]});
  const shell=b.lathe(S(sq?[[14.6,4],[14.6,7],[13.6,8],[13.2,8],[13.2,34],[14.2,35],[14.2,37.5],[13.2,38.5],[12,38.5],[11.6,37],[11.6,20]]:[[16.8,1],[16.8,6],[13.4,7],[13.4,31],[14.3,32],[14.3,34.5],[13.4,35.5],[12.2,35.5],[11.7,34],[11.7,18]]),seg);
  const lug=[-1,1].map(d=>{const c=new T.CylinderGeometry(1.9*q*s,1.9*q*s,3*q*s,8);c.translate(0,d*14.2*q*s,(sq?29:27)*q*s);return c});
  return many(pts,[[[sq?ext(lobe,4*q):cyl(18.6*q,3*q,6)],sq?b.body('#15181a',{roughness:.5}):N()],[[shell,...lug],N()],[[cyl(11.6*q,.8,seg,20*q)],k.mat('#3b3e40',{roughness:.7,envMapIntensity:.3})],[[cyl(1.6*q,9*q,8,20*q)],gold()]])};
 /* D connector: w = shell width, kind = f9, f15, f25, p3 or p5. Horizontal; vert turns it with the long row to the left */
 const dsub=(pts,w,kind,vert,hx)=>{const h=kind[0]=='p'?w*.31:kind=='f25'?14:w*.5>26?26:w*.5,a=w/2,c=h/2,e=kind[0]=='p'?h*.12:h*.2,D=q=>{const o=[[-a*q,c*.86*q],[a*q,c*.86*q],[(a-e)*q,-c*.86*q],[-(a-e)*q,-c*.86*q]];return o.reverse()},A=[],B=[],C=[];
  const rim=D(1),inn=D(kind[0]=='p'?.9:.88);A.push(ext(D(1.16),2.2),ext(rim,8,2.2,inn));B.push(ext(inn,.8,kind[0]=='p'?3:8));
  if(kind[0]=='p'){const n=+kind[1],p=w*(n==3?.25:.165);for(let i=0;i<n;i++){C.push((()=>{const g=cyl(w*(n==3?.058:.045),6,14,3.4);g.translate((i-(n-1)/2)*p*s,0,0);return g})())}}
  else{const n=+kind.slice(1),u=Math.ceil(n/2),p=w*.72/u;for(let i=0;i<n;i++){const g=cyl(Math.min(1.5,p*.24),.4,6,8.8);g.translate(((i<u?i-(u-1)/2:i-u-(u-2)/2))*p*s,(i<u?1:-1)*h*.16*s,0);C.push(g)}}
  for(const d of [-1,1]){const g=cyl(kind=='f25'?3.6:6.4,6,6);g.translate(d*(hx||w*.66)*s,0,0);A.push(g);const i=cyl(kind=='f25'?1.5:3,.4,10,6.1);i.translate(d*(hx||w*.66)*s,0,0);B.push(i)}
  if(vert)for(const l of [A,B,C])l.forEach(g=>g.rotateZ(Math.PI/2));
  return many(pts,[[A,N()],[B,b.black()],[C,kind[0]=='p'?gold():b.body('#5b523f')]])};
 const usbb=()=>{const g=new T.Group;g.add(k.mesh(ext([[-18,-18],[18,-18],[18,18],[-18,18]],5,0,[[-14,-14],[-14,8],[-8,14],[8,14],[14,8],[14,-14]]),k.mat('#a39b94',{metalness:.9,roughness:.35,envMapIntensity:.6})));k.put(g,k.box(30*s,30*s,.4*s,b.black()),0,0,.5*s);k.put(g,k.box(14*s,10*s,4*s,b.body('#d8dcda')),0,-1*s,2.4*s);return g};
 const led=(x,y,i)=>{const g=many([[x,y]],[[[cyl(2.6,.5,14)],b.black()]]);r.add(g);if(i)k.part(i,g,{zoom:3})};
 const R2=pts=>pts.map(p=>[p[0],p[1]]);
 /* chassis, front sheet with ears */
 const bodyX={lcd:[78,1246],keys:[79,1247],thin:[79,1247],deck:[81,1243],cards:[89,1235]}[M.kind],bw=bodyX[1]-bodyX[0],bc=(bodyX[0]+bodyX[1]-W)/2*s;
 k.put(root,k.box(bw*s,(H-3)*s,DP*s,b.body(dark)),bc,0,0);
 const holes={'smart-40x40':[16,227],compact:[17,226],studio:[17,226],broadcast:[102,346,625,869],'universal-72':[59,224,382,547],'universal-288':[...Array(9)].map((_,i)=>109+245*i)}[id]||[17,105];
 b.rack(F,P,W,H,holes,M.kind=='lcd'?'#343c3f':'#3a4144',{d:8,z:M.kind=='lcd'?-3:-4});
 const front=(i,x,y,h,l)=>{let X=x;for(const [a,w,c] of l){const g=k.text(a,{h:h*s,w,color:c||'#eef1f1',align:'left'});b.put(FT,g,P(X,y),0);X+=g.geometry.parameters.width/s+h*.28}},FT=k.group(F,0,0,(M.kind=='lcd'?8+9:5.4)*s);
 k.put(R,k.box((bw-4)*s,(H-5)*s,1.4*s,b.body(M.kind=='lcd'?'#4a4d4d':dark)),bc,0,0);

 if(M.kind=='lcd'){
  const big=id=='smart-40x40',f=k.group(F,0,0,16*s);b.dome(F,P,68,1256,H-.5,7,8,grey);F.children[F.children.length-1].position.z=16*s;
  front(0,103,big?122:60.5,14.5,[['Smart Videohub',700],[M.in+' x '+M.in,400,'#dfe5e6']]);
  const K=(n,x,y,i)=>{const g=b.tile(35.6,25.6,n);if(n)keys[n]=g;at(f,g,x,y,i,-1,{press:1,...(n?{}:{})})},fn={SRC:'src',DEST:'dest',CLEAR:'clear',MENU:'menu',VIDEO:'video',TAKE:'take'};
  if(big){for(let n=0;n<42;n++)K(n<40?''+(n+1):'',354+42.1*(n/6|0),39.3+33.07*(n%6),'num');['MENU','VIDEO','SRC','DEST','CLEAR','TAKE'].forEach((a,n)=>K(a,658,39.3+33.07*n,fn[a]));at(f,b.display(302.5,165.5,(c,a,z,st)=>VH_LCD(c,a,z,{old:1,src:'Input 1',dst:'Output 1',...st}),1400),856.7,122,'lcd',-1,{zoom:5.4});at(f,b.knob(28,30),1064,122,'knob',-2,{turn:1})}
  else{const c0=M.in==20?488.8:615.5;for(let n=0;n<(M.in==20?21:12);n++)K(n<M.in?''+(n+1):'',c0+42.2*(n/3|0),[27.5,60.8,94][n%3],'num');['SRC','DEST','CLEAR'].forEach((a,n)=>K(a,792.3,[27.5,60.8,94][n],fn[a]));['MENU','VIDEO','TAKE'].forEach((a,n)=>K(a,834.8,[27.5,60.8,94][n],fn[a]));
   at(f,b.display(128.6,97,(c,a,z,st)=>VH_LCD(c,a,z,{old:1,src:'Input 1',dst:'Output 1',...st})),942.5,61,'lcd',-1);at(f,b.knob(28,30),1057.5,60.8,'knob',-2,{turn:1})}
  b.line(r,P,[[80,4],[1244,4],[1244,H-3],[80,H-3],[80,4]],'#1b1d1d',2);
  const one=(i,x,y)=>at(r,b.bncs([[0,0]]),x,y,i,0,{zoom:3.6}),blk=(i,l,z)=>{const g=b.bncs(l.map(a=>P(...a)));r.add(g);k.part(i,g,{zoom:z})},n=M.in,rows=big?4:2,Y=big?[51.3,101,150.3,199.3]:[33,81.5],nc=n/rows,xi=cols(281.8,nc,49.06),xo=cols(281.8+49.06*nc,nc,49.06),z=big?9:n==20?8:6;
  blk('sdiin',xi.flatMap(x=>Y.map(y=>[x,y])),z);blk('sdiout',xo.flatMap(x=>Y.map(y=>[x,y])),z);for(const l of [xi,xo])l.forEach((x,c)=>Y.forEach((y,j)=>t(c*rows+j+1+' ▸',x-17,y-20,4.6)));
  const by=H-13.5,e=xi[nc-1]+23;b.bracket(r,P,263,e,by,'SD/HD/3G/6G-SDI IN',{h:5});b.bracket(r,P,e+5,xo[nc-1]+23,by,'SD/HD/3G/6G-SDI OUT',{h:5});
  if(big){at(r,b.iecf(82,94),127,70.7,'power');at(r,b.iecf(82,94),127,178.7,'power');at(r,b.hole(3),168,116,null,.5);at(r,b.hole(3),168,224,null,.5);at(r,b.db9(54),213,102.7,'rs422',0,{zoom:3.6});t('RS-422',213,124);t('CNTRL',213,130.5);at(r,b.rj45(49,34),203.5,153.3,'eth',0,{zoom:3.6});at(r,b.usb(22,12),246,163,'usb',0,{zoom:3.2});t('ETHERNET',203.5,175);t('USB',246,175);one('refin',190.7,199);one('refout',236,199);t('REF IN',191,224.5);t('REF OUT',238,224.5)}
  else{at(r,b.iecf(85,94),133,60.6,'power');at(r,b.hole(3.4),179.5,46.6,null,.5);one('refin',201.5,33);at(r,b.rj45(32,34,{led:false}),243.8,35,'rs422',0,{zoom:3.6});at(r,b.rj45(49,34),203.5,83.7,'eth',0,{zoom:3.6});at(r,b.usb(21,12),246,94.6,'usb',0,{zoom:3.4});t('REF IN',203.5,59);t('RS-422',243.8,56.5);t('CNTRL',243.8,62.6);t('ETHERNET',203.5,106);t('USB 2.0',246,106)}
  for(const side of ['front','rear']){const g=k.group(k.face(root,side,0,0,0),0,0,bw/2*s),A=(o,x,y,z)=>b.put(g,o,[(DP/2-x)*s*(side=='front'?1:-1),(H/2-y)*s],z),cx=side=='front'?-bc:bc;g.position.z+=0;
   const [x0,y0,nx,ny,px,py]=big?[87,25,23,21,6.95,7.1]:[105.5,28,8,5,6.05,6.2],dots=[];for(let j=0;j<ny;j++)for(let i=0;i<nx-(j%2);i++)dots.push([cyl(2.6,.3,10),(DP/2-(x0+(j%2)*px/2+i*px))*s*(side=='front'?1:-1),(H/2-y0-j*py)*s,.2*s]);const m=b.merge(dots,b.black());m.castShadow=false;g.add(m);if(side=='front')k.part('vent',m,{zoom:4});else k.part('vent',m,{zoom:4});
   A(b.screw(8.5,1),29,big?222:101,.4);A(b.screw(8.5,1),325,big?222:101,.4)}
 }

 if(M.kind=='keys'||M.kind=='thin'){
  const two=n=>String(n).padStart(2,'0'),big=id=='compact',Y=big?[42.4,83.6,124.6,165.2,206]:[39.7,79],nin=M.in,wi=cols(big?112.7:113.3,8,42.05),wo=cols(big?919.3:918,8,42.05),row=c=>Y.flatMap(y=>c.map(x=>[x,y]));
  const a=bnc(row(wi),1),o=bnc(row(wo),1);r.add(a);r.add(o);k.part('sdiin',a,{zoom:6});k.part('sdiout',o,{zoom:6});
  for(const c of [wi,wo])Y.forEach((y,j)=>c.forEach((x,i)=>t(two(j*8+i+1),x,big?y-20:j?103:17,7.4)));
  const B=(x,q,y1,y2)=>b.line(r,P,[[x-q,y1],[x,y1],[x,y2],[x-q,y2]]);
  if(big){B(430,6,23,224);B(896,-6,23,224);t('SDI IN',449,123.5,6.4);t('SDI OUT',872,123.5,6.4);
   const g=new T.Group;g.add(k.rbox(363*s,97*s,18*s,3*s,b.body('#141718'),1.2*s));const sl=[];for(let i=0;i<19;i++)for(const y of [45,73,100])if(!((i==3||i==15)&&y==73))sl.push([bx(4.4,24,.5),(494+17.6*i-652.5)*s,(72.5-y)*s,18.2*s]);g.add(b.merge(sl,b.black()));for(const x of [547,758])k.put(g,b.screw(8,1,'#a9adad'),(x-652.5)*s,-.5*s,18*s);at(r,g,652.5,72.5,'heat',0,{zoom:5});
   at(r,bnc([[W/2,H/2]],1),556.7,165.2,'refin',0,{zoom:3.4});t('REF IN',556.7,144);at(r,dsub([[W/2,H/2]],51,'f9'),557,201,'rs422',0,{zoom:3.6});t('RS-422 CONTROL',557,224.5);at(r,usbb(),623.3,201.5,'usb',0,{zoom:3.4});t('USB CONTROL',623.3,177.5);at(r,b.rj45(48,44),672,199,'eth',0,{zoom:3.6});t('ETHERNET',672,170);
   at(r,dsub([[W/2,H/2]],74,'p3',0,46),755.3,161,'power',0,{zoom:3.8});at(r,dsub([[W/2,H/2]],74,'p3',0,46),755.3,201,'power',0,{zoom:3.8});t('MAIN  POWER',755.3,136.5);[['GND',736],['+12V',755.3],['GND',775]].forEach(([q,x])=>t(q,x,224.5));led(745,136.5)}
  else{B(429,7,17,103);B(895,-7,17,103);t('SDI IN',449,60,6.4);t('SDI OUT',872,60,6.4);
   at(r,bnc([[W/2,H/2]],1),556.7,39.7,'refin',0,{zoom:3.4});t('REF IN',556.7,20.5);at(r,dsub([[W/2,H/2]],51,'f9'),557,75,'rs422',0,{zoom:3.6});t('RS-422 CONTROL',557,99);at(r,usbb(),623.3,76,'usb',0,{zoom:3.4});t('USB CONTROL',623.3,53);at(r,b.rj45(48,44),672,72.5,'eth',0,{zoom:3.6});t('ETHERNET',672,44.5);at(r,dsub([[W/2,H/2]],74,'p3',0,46),755.3,75,'power',0,{zoom:3.8});t('MAIN',741,49);t('POWER',767,49);led(752.7,49);[['GND',736],['+12V',755.3],['GND',775]].forEach(([q,x])=>t(q,x,99))}
  if(id=='micro')front(0,215,62,21,[['Micro',400],['Videohub',700]]);
  if(M.kind=='keys'){front(0,63,60,13.5,[['Smart',400],['Videohub',700]]);const f=k.group(F,0,0,5*s);for(let i=0;i<32;i++){const o=i>15,j=i%16,g=b.key(38,'',{d:9,c:'#8d9396'});keys[(o?'O':'I')+(j+1)]=g;at(f,g,(o?722:239.3)+52.1*(j%8),j>7?82:38,o?'dst':'src',0,{press:1})}}
 }

 if(M.kind=='deck'){
  const br=id=='broadcast',xl=cols(br?116:116,br?9:8,46.56),xr=cols(br?834:881.3,br?9:8,46.56),xs=[...xl,...xr],nb=br?4:1,bh=234,oy=br?0:-19,mon=[],out=[],inn=[],rem=[],ln=[],per=xs.length,ink=[];
  for(let q=0;q<nb;q++)xs.forEach((x,i)=>{const n=q*per+i+1,Y=v=>v+oy+q*bh,m=n+(br?72:16),mo=br?m>=118:true;mon.push([x,Y(55.3)]);out.push([x,Y(97)]);inn.push([x,Y(138)]);rem.push([x,Y(br?213:208)]);
   const L=x-20.5;t(String(n).padStart(2,'0'),x,Y(35.5),7.6);ink.push([L+3,Y(35.5),6,6],[L,Y(142),1,218]);for(const v of [75,117,160,250])ink.push([L+1.5,Y(v),3,4]);
   t('SDI OUT ('+m+')',x,Y(mo?73.6:75.4),3.9);if(mo)t('for monitoring',x,Y(78.6),3.7,{w:500});t('SDI OUT',x,Y(117.3),4.2);t('SDI IN',x,Y(159.8),4.2);vt('REMOTE',L,Y(214),4)});
  {const m=b.merge(ink.map(([x,y,w,h])=>[new T.PlaneGeometry(w*s,h*s),...P(x,y),.5*s]),new T.MeshBasicMaterial({color:new T.Color('#c9cdcd').convertSRGBToLinear()}));m.castShadow=false;r.add(m)}
  for(const [i,l] of [['sdimon',mon],['sdiout',out],['sdiin',inn]]){const g=bnc(l,1);r.add(g);k.part(i,g,{zoom:br?9:6})}{const g=dsub(rem,54,'f9',1,34.8);r.add(g);k.part('remote',g,{zoom:br?9:6})}
  if(br){const D=(x,i)=>{at(r,dsub([[W/2,H/2]],74,'p3',1,46),x,901,i,0,{zoom:4});led(x,837)};D(535,'power');D(581.5,'power');t('MAIN',535,825);t('POWER',535,830.5);t('BACKUP',581.5,825);t('POWER',581.5,830.5);[['GND',882],['+12V',901],['GND',920]].forEach(([q,y])=>t(q,609,y));at(r,usbb(),668.5,901,'usb',0,{zoom:3.6});t('USB CONTROL',668.5,868);led(668.5,876);at(r,bnc([[W/2,H/2]],1),778.5,901,'refin',0,{zoom:3.6});t('REF IN',778.5,868);
   {const g=new T.Group;g.add(k.rbox(264*s,193*s,34*s,3*s,b.body('#3d4548'),1.4*s));for(const x of [-114,114])for(const y of [-55,55])k.put(g,b.screw(7.4),x*s,y*s,34*s);at(r,g,661.2,108,'fan',0,{zoom:5})}
   for(const y0 of [213,492]){const g=new T.Group,w=274,h=275;g.add(k.rbox(w*s,h*s,3*s,3*s,b.body('#1b1f20'),.6*s));const f=[],cut=(x,y)=>Math.abs(x)>w/2-28&&Math.abs(y)>h/2-28;for(let i=0;i<21;i++)for(let j=0;j<10;j++){const x=(i-10)*13.02,y=(j-4.5)*27.4;if(!cut(x,y))f.push([bx(6.6,24,26,0,0,3),x*s,y*s,0])}g.add(b.merge(f,b.body('#23282a')));for(const x of [-123.5,123.5])for(const y of [-125,125])k.put(g,b.screw(7,1),x*s,y*s,3*s);at(r,g,661.2,y0+h/2,'heat',0,{zoom:6})}
  }else{at(r,dsub([[W/2,H/2]],74,'p3',1,46),489.3,177,'power',0,{zoom:3.8});t('MAIN',489.3,97);t('POWER',489.3,102);led(489.3,114);at(r,usbb(),741.3,187.5,'usb',0,{zoom:3.6});t('USB CONTROL',741.3,152);led(741.3,163.5);at(r,bnc([[W/2,H/2]],1),788.7,187.5,'refin',0,{zoom:3.6});t('REF IN',788.7,152);at(r,dsub([[W/2,H/2]],74,'f15',1,46),835.3,177,'expand',0,{zoom:3.8});t('EXPANSION',835.3,97);t('PORT',835.3,102);led(835.3,114)}
 }

 if(cards){
  const big=id=='universal-288',oy=big?51:43.5,x0=big?129:124,cw=48.55,xr=big?763:761.3,nr=big?4:1,CH=big?488:486,opt=[],sdi=[],tops=[],plates=[],scr=[],db=[],lights=[],notch=[],ox=big?25.6:27;
  for(let q=0;q<nr;q++)for(let c=0;c<18;c++){const x=(c<9?x0:xr)+cw*(c%9),y=oy+CH*q,o=(big?q==3:true)&&c<3;plates.push([bx(cw-1.6,CH-2,3),...P(x+cw/2,y+CH/2)]);scr.push([x+cw/2,y+10],[x+cw/2,y+CH-9]);db.push([x+(big?18.5:20),y+244.5]);lights.push([x+11.5,y+41]);notch.push([bx(1.2,CH-66,.3),...P(x+3.4,y+CH/2),3*s]);
   const up=[60.6,101.2,142,182.6],dn=[308.6,349,389.4,430];if(o)[91,155,344,407].forEach(v=>opt.push([x+23,y+v]));else{up.forEach(v=>tops.push([x+ox,y+v]));dn.forEach(v=>sdi.push([x+ox,y+v]))}}
  const pm=k.mat('#a9aba8',{metalness:.35,roughness:.5,envMapIntensity:.5}),cd=b.merge(plates,pm);r.add(cd);k.part('card',cd,{zoom:big?16:9});r.add(b.merge(notch,b.body('#3a3e3f')));
  const Zq=k.group(r,0,0,3*s),ad=(i,g,z)=>{Zq.add(g);if(i)k.part(i,g,{zoom:z||(big?14:8)})};
  ad('sdiout',bnc(tops,0,.92));ad('sdiin',bnc(sdi,0,.92));ad('deck',dsub(db,53,'f25',1,33.5));ad('act',many(lights,[[[cyl(1.9,.4,10)],b.black()]]));
  ad(null,many(scr,[[[cyl(7.6,2.6,16)],b.body('#1c1f20',{roughness:.5})],[[bx(9,2,.3,0,0,2.7),bx(2,9,.3,0,0,2.7)],b.black()]]));
  /* optical modules: two LC openings in one cage, coloured latch on the right side */
  ad('opt',many(opt,[[[ext([[-13,-20],[13,-20],[13,20],[-13,20]],22,0),bx(20,4,30,0,0,0)],k.mat('#b9b3a6',{metalness:.4,roughness:.45,envMapIntensity:.5})],[[bx(17,14,.5,-1,9.5,22),bx(17,14,.5,-1,-9.5,22)],b.body('#2b2e2f')],[[cyl(4.4,2,14,22.4),cyl(4.4,2,14,22.4)].map((g,i)=>g.translate(-1*s,(i?-9.5:9.5)*s,0)),k.mat('#cfcac0',{roughness:.5})],[[bx(2.4,34,24,13.6,0,0)],k.mat('#3b36a8',{roughness:.5})]]),big?6:5);
  const blk=(x,y,w,h)=>k.put(r,k.box((w-1.6)*s,(h-2)*s,3*s,b.body('#0e1011')),...P(x+w/2,y+h/2),1.5*s),z3=k.group(r,0,0,3*s),T3=(a,x,y,h=4.6,o={})=>b.text(z3,a,P(x,y),h,o),S3=(x,y)=>b.put(z3,b.screw(7.6,1),P(x,y),0),L3=(x,y,i)=>{const g=many([[x,y]],[[[cyl(2.1,.4,12)],b.body('#2b1010')]],0);z3.add(g);if(i)k.part(i,g,{zoom:3})},C3=(o,x,y,i,z=3.6)=>{b.put(z3,o,P(x,y),0);k.part(i,o,{zoom:z})};
  const turned=o=>{const g=new T.Group;o.rotation.z=Math.PI/2;g.add(o);return g},one=[[W/2,H/2]];
  if(!big){const px=560.7,cx=660.7;blk(px,43.5,100,486);blk(cx,43.5,100.6,486);S3(610,54);S3(610,519);T3('MAIN POWER',609.3,81,6.6);
   for(const y of [165.5,287,409]){C3(dsub(one,79,'p3',1,45.5),598,y,'power',4);L3(582,y-59.5);[['GND',-19.3],['+12V',0],['GND',19.3]].forEach(([a,d])=>T3(a,626,y+d,4.4));const g=k.text('150W',{h:4.4*s,w:600,color:'#e4e8e8'});g.rotation.z=Math.PI/2;b.put(z3,g,P(572,y),.6)}
   for(const d of [1,-1]){const g=new T.Group,Bk=b.body('#15181a',{roughness:.45});k.put(g,k.rbox(59*s,30*s,10*s,2*s,Bk,.8*s),0,d*22*s,0);const l=k.box(59*s,92*s,6*s,Bk);k.put(g,l,0,d*-4*s,38*s);l.rotation.x=d*.78;k.put(g,b.screw(7,1),0,d*22*s,10*s);b.put(z3,g,P(711,d>0?95:480),0);k.part('handle',g,{zoom:4})}
   [['ALARM',148],['POWER OVERLOAD',175],['REF IN',202]].forEach(([a,y])=>{L3(682,y,'status');T3(a,694,y,4.6,{align:'left'})});C3(bnc(one,0,.92),698,228.5,'refin',3.4);C3(dsub(one,53,'f9',1,35),696.7,299,'rs422');T3('RS-422',721,296,4.4,{align:'left'});T3('CONTROL',721,302,4.4,{align:'left'});C3(turned(b.usb(20,9)),685.3,362,'usb',3.2);T3('USB DIAGNOSTIC',699,362,4.2,{align:'left'});C3(turned(b.rj45(46,40)),699.3,405,'eth');T3('ETHERNET',727,405,4.2,{align:'left'});
   for(const [x,a] of [[107,'001 TO 036'],[1217,'037 TO 072']])vt(a,x,287,6)
  }else for(const d of [0,98.7]){blk(566+d,51,98.7,1466);blk(566+d,1519,98.7,488);
   for(const [y,m] of [[165,1],[1400,-1]]){const g=new T.Group,Bk=b.body('#15181a',{roughness:.45});g.add(k.rbox(55*s,195*s,8*s,2*s,Bk,.8*s));k.put(g,k.frame(33*s,82*s,14*s,4*s,5*s,Bk),0,-m*18*s,8*s);k.put(g,k.box(55*s,12*s,18*s,Bk),0,m*89*s,12*s);k.put(g,b.screw(7,1),0,m*52*s,8*s);b.put(z3,g,P(615.5+d,y),0);k.part('handle',g,{zoom:6})}
   [['ALARM',952],['POWER OVERLOAD',978],['REF IN',1004]].forEach(([a,y])=>{L3(585.5+d,y,'status');T3(a,597+d,y,4.4,{align:'left'})});C3(bnc(one,0,.92),602+d,1031.7,'refin',3.6);C3(dsub(one,53,'f9',1,34),600+d,1100.5,'rs422');T3('RS-422',622+d,1097.5,4,{align:'left'});T3('CONTROL',622+d,1103,4,{align:'left'});C3(turned(b.usb(20,9)),589+d,1163.5,'usb');T3('USB DIAGNOSTIC',602+d,1163.5,3.8,{align:'left'});C3(turned(b.rj45(44,38)),601.7+d,1205,'eth');T3('ETHERNET',628+d,1205,3.8,{align:'left'});
   {const g=new T.Group,c=b.body('#1d2123');g.add(k.rbox(23*s,48*s,14*s,1.4*s,c,.6*s));for(let i=0;i<4;i++){k.put(g,k.box(13*s,7.6*s,.4*s,b.black()),1*s,(16.5-11*i)*s,14.1*s);k.put(g,k.box(5*s,4*s,.6*s,gold()),1*s,(16.5-11*i)*s,14.3*s)}C3(g,594.5+d,1264.5,'gpi');T3('ALARM',612+d,1264.5,4,{align:'left'})}
   S3(614+d,1535);S3(614+d,1990);T3('MAIN POWER',614+d,1554,6);T3('+12V 800W',614+d,1563,6);L3(585.5+d,1684);C3(dsub(one,112,'p5',1,64),599.5+d,1761,'power',5);[['GND',-40],['+12V',-21],['+12V',-3],['+12V',16],['GND',38.5]].forEach(([a,v])=>T3(a,626+d,1761+v,4.2))}
  /* fan tray: the three screws below the cards, and the fan openings under the chassis */
  const fy=big?2150:574,fs=many(big?[[137,fy],[664,fy],[1187,fy]]:[[134,fy],[661.5,fy],[1189,fy]],[[[cyl(8.5,3,18)],b.body('#141718')],[[bx(10,2.2,.3,0,0,3.1),bx(2.2,10,.3,0,0,3.1)],b.black()]]);r.add(fs);k.part('fan',fs,{zoom:big?14:8});
  if(!big){const g=k.group(k.face(root,'top',0,0,0),0,0,(H/2-1.2)*s);for(let i=0;i<3;i++){const c=new T.Group,d=[];for(let a=-11;a<=11;a++)for(let e=-9;e<=9;e++){const x=(a+(e%2)/2)*11.5,y=e*10;if(Math.abs(x)/140+Math.abs(y)/125<1)d.push([cyl(3.6,.3,8),x*s,y*s,0])}c.add(b.merge(d,b.black()));k.put(g,c,(i-1)*330*s,20*s,.2*s);k.part('vent',c,{zoom:7})}}
  front(0,big?211:213,big?1113:303,big?17:19,[['Universal',400],['Videohub',700],[big?'288':'72',400,'#c6ccce']]);
 }
 return b};
