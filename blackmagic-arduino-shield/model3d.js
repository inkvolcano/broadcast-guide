/* 3G-SDI Shield for Arduino. Sizes in mm, x across the board, y from the USB edge to the BNC edge.
   Outline, connectors and chips from the drawing on p. 5 of the manual, scaled by the Arduino pin rows (48.26 mm apart, pins 2.54 mm); shapes and colours from the product photo on p. 1. */
const ARD_BUILD=k=>{
 const T=THREE,mm=.125,U=2.744,b=BM(k,mm/U),root=k.group(null,0,0,0),BW=53.3,BL=74.8,TH=1.6,N=b.nickel(),
  lm=(c,f=.3)=>{const q=new T.MeshLambertMaterial({color:c});q.color.convertSRGBToLinear();q.emissive.copy(q.color).multiplyScalar(.09);q.color.multiplyScalar(f);return q},met=(c,f,o)=>{const q=new T.MeshStandardMaterial({color:c,metalness:.75,roughness:.36,envMapIntensity:.5,...o});q.color.convertSRGBToLinear().multiplyScalar(f);return q},
  green=lm('#0c8a3d'),edge=lm('#a9b56a'),gold=met('#e8b13c',.62,{metalness:.7}),tin=met('#cfd3d2',.5,{metalness:.6}),ic=lm('#2a2c2f',.34),ind=lm('#9a968c'),tan=lm('#a77a58'),lid=met('#d2cec4',.6,{metalness:.5}),bk=lm('#1a1c1e'),blk=b.black(),plate=met('#c9cccc',.55,{roughness:.33,metalness:.85,envMapIntensity:.7});plate.side=T.DoubleSide;
 green.emissive.multiplyScalar(2.4);
 const F=k.group(k.face(root,'top',0,0,0),0,0,0),P=(x,y)=>[(x-BW/2)*mm,(BL/2-y)*mm],on=(o,x,y,z=0,g=F)=>k.put(g,o,...P(x,y),z*mm),bx=(w,d,h,m)=>{const q=k.box(w*mm,d*mm,h*mm,m);q.geometry.translate(0,0,h/2*mm);return q};
 /* pin holes: [x, first y, count] in 2.54 mm steps */
 /* red glow over flat parts that the plain highlight cannot show */
 const glow=(w,d)=>{const q=k.mesh(new T.PlaneGeometry(w*mm,d*mm),new T.MeshLambertMaterial({color:'#000000',transparent:true,opacity:0,depthWrite:false,emissiveIntensity:0}));q.castShadow=q.receiveShadow=false;q.onBeforeRender=()=>{q.material.opacity=q.material.emissiveIntensity*.6};return q};
 const X1=2.45,X2=50.71,ROW={h8a:[X1,4.46,8],h10:[X1,26.3,10],h6:[X2,4.46,6],h8b:[X2,22.24,8]},pins=q=>Array.from({length:q[2]},(_,i)=>[q[0],q[1]+i*2.54]),TEN=[];for(let i=0;i<5;i++)for(const x of [5.3,7.86])TEN.push([x,3.8+i*2.5]);
 const HOLE=[[17.7,2.55],[46.1,2.55],[2.45,53.4],[50.65,54.75]];
 {const a=k.shape([[0,3.3],[1,2.3],[13.3,2.3],[15.6,0],[48.4,0],[50.7,2.3],[BW,2.3],[BW,BL],[0,BL]].map(p=>P(...p))),h=(x,y,r)=>{const q=new T.Path;q.absarc(...P(x,y),r*mm,0,Math.PI*2);a.holes.push(q)};for(const [x,y] of HOLE)h(x,y,1.6);for(const r in ROW)for(const [x,y] of pins(ROW[r]))h(x,y,.5);for(const [x,y] of TEN)h(x,y,.45);const q=k.mesh(new T.ExtrudeGeometry(a,{depth:TH*mm,bevelEnabled:false,curveSegments:12}),[green,edge]);k.put(F,q,0,0,-TH*mm)}
 const rings=(l,r0,r1)=>{const a=[];for(const [x,y] of l)for(const z of [.04,-TH-.04]){const q=new T.RingGeometry(r0*mm,r1*mm,20);if(z<0)q.rotateY(Math.PI);a.push([q,...P(x,y),z*mm])}return b.merge(a,gold.clone())};
 F.add(rings(TEN,.45,.85));F.add(rings(HOLE.slice(0,0),1,2)||k.group(F,0,0,0));
 for(const r in ROW){const q=ROW[r],g=k.group(F,0,0,0);g.add(rings(pins(q),.5,.95));const pad=glow(2.6,q[2]*2.54+.2);on(pad,q[0],q[1]+(q[2]-1)*1.27,.1,g);k.part(r,g,{zoom:4,at:[...P(q[0],q[1]+(q[2]-1)*1.27),.1]})}
 /* mounting holes */
 {const g=k.group(F,0,0,0),l=[];for(const [x,y] of HOLE){const q=new T.RingGeometry(1.6*mm,1.95*mm,28);l.push([q,...P(x,y),.05*mm])}g.add(b.merge(l,lm('#0a6e31')));k.part('mount',g,{zoom:3,at:[...P(...HOLE[1]),.1]})}
 /* chips and small parts */
 const G={},add=(m,geo,x,y,h=0)=>(G[m]??=[]).push([geo,...P(x,y),h*mm]),B=(w,d,h)=>{const q=new T.BoxGeometry(w*mm,d*mm,h*mm);q.translate(0,0,h/2*mm);return q};
 const PART=[['P',23.43,4.21,3.5,3.9],['P',14.04,10.27,5.2,4.6],['L',22.52,12.1,6.8,6.8],['X',13.56,18.13,2.8,4.7],['x',19.12,21.57,2.5,1.9],['P',31.25,16.67,4.8,3.6],['I',34.32,23.51,5.1,5],['I',41.3,19.74,5,5],['P',43.4,11.88,4.7,3.6],['T',41.63,5.96,2.6,2.3],['P',44.27,26.5,4.4,3.5],['T',41.12,34.73,4.4,3.5],['I',30.23,44.23,5.1,5.1],['I',38.71,44.23,5.1,5.1],['T',44.23,42.77,4.2,3.4],['T',45,50.81,4.2,3.4],['P',32.39,50.63,5,3.9],['T',38.86,52.56,4.9,4],['T',44.6,58.63,5,4.2],['Q',9.1,45.44,4.7,3.6],['Q',19.41,48.62,6.7,4.7],['Q',11.88,55.6,3.8,3.7],['Q',25.48,55.71,2.9,2.8]],
  CAP=[[18.2,17,1,3],[28,6.5,1,3],[34.6,12.2,3,1],[27.5,18.6,1,3],[36.8,16.6,1,3],[38.2,25.6,1,3],[29.8,27.2,3,1],[36.4,29.8,3,1],[46.9,17,1,2],[46.9,31,1,3],[41,29.4,2,1],[43.2,38.4,3,1],[27.9,41,1,3],[34.6,46.6,1,3],[8,34,1,4],[8.2,40.6,1,2],[14.5,43.4,3,1],[22,43.4,4,1],[28.2,49.6,1,3],[35.6,56.2,3,1],[40.6,57,1,2],[48,46.6,1,2],[48.3,38.6,1,2],[48,9,1,3],[37.7,8.6,1,3],[13,22.6,1,3],[27.4,23,1,3],[17,45,3,1],[6.6,18.6,1,2],[10.4,16.4,1,3]];
 for(const [t,x,y,w,d] of PART){
  if(t=='P'){add('ic',B(w,d,1.5),x,y,.1);const n=4;for(let i=0;i<n;i++)for(const e of [-1,1])add('tin',B(.42,1,.35),x+(i-1.5)*w/n,y+e*(d/2+.35))}
  if(t=='L'){add('ic',B(w,d,.9),x,y,.08);for(let i=0;i<14;i++)for(const e of [-1,1]){add('tin',B(.24,.4,.12),x+(i-6.5)*.44,y+e*(w/2+.12));add('tin',B(.4,.24,.12),x+e*(w/2+.12),y+(i-6.5)*.44)}}
  if(t=='X'){add('tin',B(w,d,.9),x,y,.08);add('lid',B(w*.8,d*.86,.12),x,y,.98)}if(t=='x'){add('tin',B(w,d,.7),x,y,.08);add('lid',B(w*.8,d*.8,.1),x,y,.78)}
  if(t=='I'){add('ind',B(w,d,2.8),x,y,.3);add('bk',B(w-.5,d-.5,.3),x,y,.05);for(const e of [-1,1])add('tin',B(w*.4,.4,1.2),x,y+e*(d/2+.05))}
  if(t=='T'){add('ic',B(w,d*.82,2),x,y,.15);for(const e of [-1,1])add('tin',B(w*.42,.6,.9),x,y+e*d*.45)}
  if(t=='Q')add('ic',B(w,d,1),x,y,.08)}
 for(const [x,y,nx,ny] of CAP)for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const X=x+(i-(nx-1)/2)*1.9,Y=y+(j-(ny-1)/2)*1.5;add('tan',B(.75,.72,.62),X,Y,.05);for(const e of [-1,1])add('tin',B(.24,.74,.64),X+e*.47,Y,.05)}
 for(const y of [20,27.4,33.6]){add('ic',B(1.3,2.6,.95),7.2-(y-20)*.02,y,.1);for(const [dx,dy] of [[-1,-.8],[-1,.8],[1,0]])add('tin',B(.9,.4,.2),7.2+dx,y+dy,.03)}
 /* the two large chips */
 add('ic',B(15.72,15.8,1.3),18.57,33.26,.35);add('bk',B(15.2,15.2,.35),18.57,33.26,.03);add('ic',B(7.9,12.7,.95),33.08,34.21,.2);
 {const l=lm('#7b8084',.3);k.put(F,k.text('SPARTAN-6',{h:1.5*mm,color:'#8b9094'}),...P(18.57,33),1.68*mm)}
 const mt={ic,tin,ind,tan,lid,bk};for(const n in G)F.add(b.merge(G[n],mt[n]));
 /* six lights with their small round pads */
 const Ld=[];[13.93,15.31,16.63,21.6,22.99,24.31].forEach((x,i)=>{const g=k.group(F,...P(x,22.3),0),off=lm('#d8c98a',.42),tn=tin.clone(),gd=gold.clone(),lit=new T.MeshLambertMaterial({color:'#fffbe0',emissive:'#fff6c8'}),q=bx(.95,1.7,.55,off);g.add(q);for(const e of [-1,1])k.put(g,bx(1,.35,.3,tn),0,e*1*mm,0);const r=k.mesh(new T.CircleGeometry(.42*mm,16),gd);k.put(g,r,0,-1.9*mm,.05*mm);const gl=k.mesh(new T.CircleGeometry(1.7*mm,24),new T.MeshLambertMaterial({color:'#fff3a8',emissive:'#fff3a8',transparent:true,opacity:.5,depthWrite:false}));k.put(g,gl,0,0,.62*mm);k.put(g,glow(1.25,4.4),0,-.7*mm,.66*mm);gl.visible=false;k.part('led'+(i+1),g,{zoom:2.6});Ld.push([q,off,lit,gl])});
 k.screens.push(st=>{const l=st?.leds;Ld.forEach(([q,a,c,gl],i)=>{const v=!!(l?l[i]:0);if(v!==q.userData.v){q.userData.v=v;q.material=v?c:a}gl.visible=v})});
 /* front face for the connectors that stick out over the BNC edge */
 const f=k.group(k.face(root,'left',0,0,BL/2*mm),0,0,0),pf=(x,h)=>[(x-BW/2)*mm,h*mm];
 const BNC=(id,x)=>{const g=k.group(f,...pf(x,0),0),w=14.9,d=13.1,h=14.4,t=1,hb=7.3;
  /* die-cast block, open at the top in front */
  const o=k.shape([[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(p=>p.map(v=>v*mm))),q=new T.Path,z0=-d/2+.9,z1=z0+7.1;[[-w/2+t,z0],[w/2-t,z0],[w/2-t,z1],[-w/2+t,z1]].forEach(([a,c],i)=>i?q.lineTo(a*mm,c*mm):q.moveTo(a*mm,c*mm));q.closePath();o.holes.push(q);
  const top=k.group(g,0,(h-9)*mm,-d/2*mm);top.rotation.x=-Math.PI/2;top.add(k.mesh(new T.ExtrudeGeometry(o,{depth:9*mm,bevelEnabled:false}),plate));k.put(g,k.box(w*mm,(h-9)*mm,d*mm,plate),0,(h-9)/2*mm,-d/2*mm);k.put(g,k.box((w-2*t)*mm,.1*mm,7*mm,lm('#55595b')),0,(h-8.9)*mm,-(.9+3.55)*mm);
  const c=k.group(g,0,hb*mm,0),pr=[[5.2,0]];for(let v=.4;v<9;v+=.95)pr.push([5.35,v],[5.35,v+.3],[4.95,v+.48],[4.95,v+.62]);pr.push([5.2,9.5],[4.65,9.6],[4.65,21.6],[4.4,22.3],[4.05,22.3],[4,21.6],[4,13]);const M2=N.clone();M2.side=T.DoubleSide;c.add(k.mesh(b.lathe(pr.map(p=>p.map(v=>v*U)),40),M2));
  k.put(c,k.mesh(new T.CircleGeometry(4*mm,30),b.body('#d9dad6')),0,0,13.2*mm);const wh=k.cyl(2.5*mm,4*mm,b.body('#dddeda'));k.put(c,wh,0,0,13.2*mm);k.put(c,k.cyl(.7*mm,.5*mm,gold),0,0,17.2*mm);for(const e of [-1,1]){const n=k.cyl(.95*mm,1.1*mm,N);n.rotation.x=-e*Math.PI/2;k.put(c,n,0,e*4.55*mm,17.6*mm)}
  k.part(id,g,{zoom:6,at:[0,hb*mm,12*mm]})};
 BNC('sdiin',10.3);BNC('sdiout',28.76);
 /* 12 V socket: metal shell, black back and rim */
 {const g=k.group(f,...pf(44.95,0),2.2*mm),w=9.4,h=11,L=13.6,sh=k.shape([[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]].map(p=>p.map(v=>v*mm))),q=new T.Path;q.absarc(0,6.3*mm,3.15*mm,0,Math.PI*2);sh.holes.push(q);k.put(g,k.mesh(new T.ExtrudeGeometry(sh,{depth:.5*mm,bevelEnabled:false,curveSegments:30}),plate),0,0,-.5*mm);k.put(g,k.box(w*mm,h*mm,(L-3.2)*mm,plate),0,h/2*mm,-(.6+(L-3.2)/2)*mm);k.put(g,k.box((w+.5)*mm,(h+.3)*mm,2.6*mm,bk),0,h/2*mm,-(L-1.3)*mm);k.put(g,k.box((w+.2)*mm,.7*mm,.4*mm,bk),0,(h-.6)*mm,.05*mm);k.put(g,k.box((w+.2)*mm,.7*mm,.4*mm,bk),0,.35*mm,.05*mm);k.put(g,k.mesh(new T.CircleGeometry(3.15*mm,30),blk),0,6.3*mm,-.45*mm);k.put(g,k.cyl(1.05*mm,.6*mm,N),0,6.3*mm,-.4*mm);
  for(const [e,z] of [[1,-3.4],[1,-7.4],[-1,-3.4],[-1,-7.4]]){k.put(g,k.box(.3*mm,3*mm,1.2*mm,plate),e*(w/2+.15)*mm,1.5*mm,z*mm);k.put(g,k.box(1.4*mm,.3*mm,1.8*mm,gold),e*(w/2+.8)*mm,.15*mm,z*mm)}
  k.part('power',g,{zoom:3.4,at:[0,6*mm,0]})}
 /* small USB socket at the other edge */
 {const r=k.group(k.face(root,'right',0,0,-BL/2*mm),0,0,0),g=k.group(r,-(32.93-BW/2)*mm,0,1.6*mm),w=7.6,h=3.9,o=(s=1)=>[[-w/2,h],[w/2,h],[w/2,h*.42],[w*.37,0],[-w*.37,0],[-w/2,h*.42]].map(([x,y])=>[x*s*mm,(h/2+(y-h/2)*s+.1)*mm]),sh=k.shape(o().reverse()),q=new T.Path;o(.86).forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();sh.holes.push(q);const u2=plate;
  k.put(g,k.mesh(new T.ExtrudeGeometry(sh,{depth:8.4*mm,bevelEnabled:false}),u2),0,0,-8.4*mm);k.put(g,k.box((w-1)*mm,(h-1)*mm,.2*mm,blk),0,(h/2+.1)*mm,-6*mm);k.put(g,k.box(w*mm,(h-.1)*mm,.3*mm,u2),0,(h/2+.1)*mm,-8.3*mm);k.put(g,k.box(4.6*mm,1.1*mm,5.4*mm,bk),0,(h*.62)*mm,-3.4*mm);for(let i=0;i<5;i++)k.put(g,k.box(.4*mm,.12*mm,4.6*mm,gold),(i-2)*.8*mm,(h*.62-.6)*mm,-3.2*mm);for(const e of [-1.6,1.6])k.put(g,k.box(.9*mm,.12*mm,3*mm,blk),e*mm,(h+.12)*mm,-4*mm);
  k.part('usb',g,{zoom:2.8,at:[0,2*mm,0]})}
 /* the four stackable headers that you solder on */
 const H=k.group(F,0,0,0);for(const r in ROW){const q=ROW[r],l=[],c=q[1]+(q[2]-1)*1.27,s=k.shape([[-1.27,-q[2]*1.27],[1.27,-q[2]*1.27],[1.27,q[2]*1.27],[-1.27,q[2]*1.27]].map(p=>p.map(v=>v*mm)));for(let i=0;i<q[2];i++){const y=((q[2]-1)/2-i)*2.54,h=new T.Path;[[-.42,-.42],[.42,-.42],[.42,.42],[-.42,.42]].forEach(([a,d],j)=>j?h.lineTo(a*mm,(y+d)*mm):h.moveTo(a*mm,(y+d)*mm));h.closePath();s.holes.push(h);const n=new T.BoxGeometry(.6*mm,.6*mm,12*mm);l.push([n,...P(q[0],q[1]+i*2.54),-6*mm])}on(k.mesh(new T.ExtrudeGeometry(s,{depth:8.4*mm,bevelEnabled:false}),lm('#1d1f21')),q[0],c,.1,H);on(k.mesh(new T.PlaneGeometry(2.4*mm,q[2]*2.5*mm),blk),q[0],c,5,H);H.add(b.merge(l,N))}
 k.extra('hd',H);
};
