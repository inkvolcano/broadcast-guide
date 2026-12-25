// FOR-A USF-1044UDC converter card. Scale .018 units per mm.
// Card outline, front parts and rear module: vector drawing in the manual, page 59. Chips, heat sink and colors: FOR-A's own photo, positions measured with a perspective fit on the four board holes and two screws.
const USF_BUILD=(k,id)=>{
 const S=.018,T=k.T,INK='#141617',LT='#c4c6ca',HOLE='#070808',ST=k.mat('#7b8082',{metalness:.55,roughness:.4}),PLASTIC='#1b1c1e';
 const matte=c=>{const m=new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();return m};
 const M=v=>v*S,at=(p,o,x,y,z=0)=>k.put(p,o,M(x),M(y),z),grp=(p,x,y,z=0)=>k.group(p,M(x),M(y),z);
 const TC={},txt=(s,o)=>{const q=s+JSON.stringify(o);const t=TC[q]??=k.text(s,o);return t.clone()};
 const tx=(p,s,x,y,h=2.2,o={})=>{const {al,z,...r}=o,t=txt(String(s),{h:M(h),color:LT,...r});if(al){t.geometry.computeBoundingBox();x+=al*(t.geometry.boundingBox.max.x/S)}return k.put(p,t,M(x),M(y),z??.005)};
 const quads=(p,L,col,z)=>{const v=[];for(const [x,y,w,h] of L){const a=M(x-w/2),b=M(x+w/2),c=M(y-h/2),d=M(y+h/2);v.push(a,c,0,b,c,0,b,d,0,a,c,0,b,d,0,a,d,0)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,matte(col));k.put(p,m,0,0,z);return m};
 const holes=(p,pts,r,col=HOLE,n=8)=>{const v=[],o=n==6?Math.PI/6:0;for(const [x,y] of pts)for(let i=0;i<n;i++){const a=o+i/n*Math.PI*2,b=o+(i+1)/n*Math.PI*2;v.push(M(x),M(y),0,M(x+Math.cos(a)*r),M(y+Math.sin(a)*r),0,M(x+Math.cos(b)*r),M(y+Math.sin(b)*r),0)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,matte(col));k.put(p,m,0,0,.004);return m};
 const screw=(p,x,y,r=2.4,z=0)=>{const g=grp(p,x,y,z);g.add(k.cyl(M(r),M(1),ST));for(const a of [0,Math.PI/2]){const b=k.box(M(r*1.3),M(.55),M(.2),INK);b.rotation.z=a;k.put(g,b,0,0,M(1))}return g};
 // connectors on this module have a round foot and no nut: sizes from the drawing, 13.5 mm long
 const bnc=()=>{const g=new T.Group;g.add(k.cyl(M(5.6),M(2.3),ST));at(g,k.cyl(M(4.8),M(11.1),ST),0,0,M(2.3));for(const s of [-1,1]){const b=k.cyl(M(1.1),M(1.1),ST);b.rotation.y=s*Math.PI/2;k.put(g,b,s*M(4.7),0,M(9.2))}at(g,k.cyl(M(3.9),.004,k.mat('#101112',{roughness:.8})),0,0,M(13.4));at(g,k.ring(M(4.8),M(3.9),M(.2),ST),0,0,M(13.4));at(g,k.cyl(M(1.8),.002,k.mat('#6a6a62',{roughness:.7})),0,0,M(13.4)+.005);at(g,k.cyl(M(.7),M(.2),k.mat('#a07c34',{metalness:.6,roughness:.4})),0,0,M(13.4)+.007);return g};
 const glow=(m,hex,i=.9)=>{m.material.emissive.set(hex||'#000000').convertSRGBToLinear();m.material.emissiveIntensity=i};
 const logo=(p,n,x,y,w,c='#9a9da3',z=.005)=>{const [src,pw,ph]=LOGO[n],t=new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,visible:false});if(typeof Image!='undefined'){const im=new Image;im.onload=()=>{const e=document.createElement('canvas');e.width=pw;e.height=ph;e.getContext('2d').drawImage(im,0,0);const q=new T.CanvasTexture(e);for(const m of [o.material]){m.alphaMap=q;m.visible=true;m.needsUpdate=true}k.redraw&&k.redraw()};im.src=src}t.color.convertSRGBToLinear();const o=new T.Mesh(new T.PlaneGeometry(M(w),M(w*ph/pw)),t);o.userData.ink=1;k.put(p,o,M(x),M(y),z);return o};


 /* ------------------------------------------------ card, seen from above: x = 0 is the middle, z runs from the handle (178) to the lower connector (-178), y = 0 is the underside of the board */
 const PCB='#1b3d33',GOLD='#b08d50',MASK='#155238',SILK='#c9d6cf',BLUE='#0a3a78',CHIP='#17191b',GL=()=>matte('#7d6238'),
  C=new T.Group;C.position.y=M(6.2);k.scene.add(C);
 const poly=(p,L,h,mt,y=0)=>{const m=k.ext(k.shape(L.map(([x,z])=>[M(x),M(-z)])),M(h),mt,.002);m.rotation.x=-Math.PI/2;m.position.y=M(y);p.add(m);return m};
 // outline from the drawing on page 59
 const rear=-148.2,nx=q=>(q-312)/4.764,OUT=[[-51.2,161.6],[51.2,161.6],[51.2,rear],[44.7,rear],[44.7,-178],[24.7,-178],[24.7,-171.5],[22.3,-171.5],[22.3,-178],[9.5,-178],[9.5,rear],[-4.7,rear],[-4.7,-155.9],[-24.7,-155.9],[-24.7,-149.5],[-27.1,-149.5],[-27.1,-155.9],[-39.6,-155.9],[-39.6,rear],[-51.2,rear]];
 {const g=k.group(C,0,0,0);poly(g,OUT,1.6,matte(PCB));const t=k.face(g,'top',0,M(1.6),0);
  // gold edge along the sides and the front
  for(const s of [-1,1])at(t,k.box(M(1.5),M(309),.003,GL()),s*50.4,-6.7,.002);at(t,k.box(M(100),M(1.3),.003,GL()),0,-160.9,.002);
  // contact pads of the two edge connectors, on both sides of the board
  const pads=[];for(const [a,b,z] of [[10.4,21.6,-175],[25.4,43.9,-175],[-26.3,-39,-152.9],[-5.5,-24,-152.9]])for(let x=Math.min(a,b);x<=Math.max(a,b);x+=1)pads.push([x,-z,.6,4.6]);
  quads(t,pads,GOLD,.003);const u=k.face(g,'bottom',0,0,0);quads(u,pads.map(([x,y,w,h])=>[x,-y,w,h]),GOLD,.003);
  for(const [x,z] of [[-43.5,31.7],[43.5,31.7],[-43.5,-138],[43.5,-138]]){at(t,k.cyl(M(4),.003,GL()),x,-z,.002);at(t,k.cyl(M(1.7),.004,HOLE),x,-z,.004)}
  k.part('board',g,{zoom:20,az:-28,el:48,at:[0,M(8),0]});
  const e=k.group(C,0,0,0);const te=k.face(e,'top',0,M(1.7),0);for(const [x,w,z] of [[27.1,35.4,-163],[-22.2,34.8,-152]])at(te,k.box(M(w),M(z==-163?28:7),.004,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),x,-z,.004);k.part('edge',e,{zoom:6,az:195,el:42,at:[M(4),M(8),M(-160)]});
 }
 const TP=k.face(C,'top',0,M(1.6),0),pt=(x,z)=>[x,-z],box=(p,x,z,w,d,h,c,o={})=>{const m=at(p,k.rbox(M(w),M(d),M(h),M(o.r??.3),c.isMaterial?c:matte(c)),x,-z,M(o.y||0));if(o.a)m.rotation.z=o.a;return m};
 const sk=(s,x,z,h=1.6,o={})=>{const m=tx(TP,s,x,-z,h,{color:SILK,z:.006});m.rotation.z=o.a??Math.PI;return m};
 const pins=(p,x,z,w,d,n,c='#a9adad')=>{const q=[];for(let i=0;i<n;i++){const t=(i-(n-1)/2)*(w-1)/(n-1);q.push([x+t,-z-d/2-.4,.35,1.2],[x+t,-z+d/2+.4,.35,1.2])}quads(p,q,c,.012)};
 /* ------------------------------------------------ heat sink */
 {const g=grp(TP,14.9,101,0);at(g,k.box(M(40),M(40),M(2.4),matte('#101214')),0,0,M(1.2));at(g,k.box(M(60),M(60),M(2.6),matte(BLUE)),0,0,M(4.2));
  // pins: every second row is shifted by one, as in the photo
  const n=11,st=5.2,L=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){if((i<2&&j<2)||(i>n-3&&j>n-3)||(i<2&&j>n-3&&0))continue;L.push([(i-(n-1)/2)*st,(j-(n-1)/2)*st])}
  const im=new T.InstancedMesh(new T.BoxGeometry(M(2.9),M(1),M(14)),matte('#0b4a90'),L.length),m4=new T.Matrix4;L.forEach(([x,y],i)=>{m4.setPosition(M(x),M(y),M(12.4));im.setMatrixAt(i,m4)});g.add(im);
  for(const s of [-1,1]){const q=grp(g,s*26.5,s*-26.5,M(5.5));for(let i=0;i<4;i++)at(q,k.ring(M(2.5),M(1.8),M(.5),ST),0,0,M(i*1.2));q.add(k.cyl(M(1.4),M(9),ST));at(q,k.cyl(M(2.9),M(3),ST,{seg:6}),0,0,M(5));at(q,k.cyl(M(1.5),M(1.2),ST),0,0,M(8.4));const r=grp(g,s*26.5,s*26.5,M(5.5));r.add(k.cyl(M(1.8),.004,HOLE))}
  k.part('sink',g,{zoom:7,az:-30,el:40,at:[M(15),M(14),M(-101)]})}
 for(const z of [-108.2,-97.2,-86.4])box(TP,-20.5,z,8,9.6,1.1,'#15171a');
 /* ------------------------------------------------ chips */
 {const g=grp(TP,0,0,0),q=[];box(g,14.6,-7.2,16,16,1.7,CHIP,{r:.4});const a=tx(g,'ATMEL',15.6,4.4,2.2,{color:'#8c9194',w:800,z:M(1.7)+.004});a.rotation.z=Math.PI;
  box(g,33.8,-12,8.6,11.6,1.1,CHIP);box(g,33.8,1.6,8.6,11.6,1.1,CHIP);
  for(const [x,z,w,d,n] of [[15.7,-32.3,4.4,9.2,12],[5.2,-27.3,4.4,9.2,12],[-7.1,11.6,4.4,5.6,4],[-24.6,-133.4,4.4,6.6,8],[-24.5,-126.1,4.4,6.6,8],[-39.8,-121.9,4.4,6.4,4],[17.3,-34.5,5,9.6,14],[35.4,-31.5,4.4,6.6,8]]){box(g,x,z,w,d,1.4,CHIP);for(let i=0;i<n;i++){const t=(i-(n-1)/2)*(d-1.1)/(n-1);q.push([x-w/2-.55,-z+t,1.3,.32],[x+w/2+.55,-z+t,1.3,.32])}}
  box(g,-13.8,-5.4,7.4,7.4,1.3,CHIP);for(let i=0;i<14;i++){const t=(i-6.5)*.5;q.push([-13.8+t,5.4-4.4,.22,1.2],[-13.8+t,5.4+4.4,.22,1.2],[-13.8-4.4,5.4+t,1.2,.22],[-13.8+4.4,5.4+t,1.2,.22])}
  quads(g,q,'#9ea3a3',.014);
  for(const [x,z] of [[19.9,5.6],[-6.5,2.2],[-1,-29.4]])box(g,x,z,3.2,5,1.1,k.mat('#b9ab86',{metalness:.6,roughness:.35}),{r:.6});
  for(const [x,z] of [[-26.5,-142.3],[-31.2,-142.2]])box(g,x,z,3.6,3.6,2.4,'#0e0f10');
  k.part('chips',g,{zoom:8,az:-30,el:50,at:[M(12),M(9),M(4)]})}
 // small parts: only where the photo shows them, without a function in the manual
 {const w=[],b=[],R=[[24.5,-8],[24.5,-4],[24.5,3],[22,10],[4.6,-14],[4.6,-10],[4.6,-4],[6,-19],[10,-19],[16,-19],[20,-20],[28,-20],[9.5,-33],[21,-31],[-1,-12],[-4,-9],[-20.5,-9],[-20.5,-3],[-15,2],[-9,-13],[-7.4,-138.9],[-10,-141],[-14,-136.5],[-17.5,-138],[-17,-128],[-30,-127],[-30,-133],[-33,-139],[-36,-128],[24,-30],[28,-36],[12,-36.5],[41,-24],[38,-22]];for(const [x,z] of R){b.push([x,-z,.9,1.5]);w.push([x,-z-.95,.95,.4],[x,-z+.95,.95,.4])}quads(TP,b,'#8d7b60',.02);quads(TP,w,'#c9cccc',.021)}
 // outlines printed on the board
 {const fr=(x,z,w,d)=>quads(TP,[[x,-z-d/2,w,.25],[x,-z+d/2,w,.25],[x-w/2,-z,.25,d],[x+w/2,-z,.25,d]],SILK,.004);fr(6.2,9.8,8,7);fr(.3,137.6,25,5);fr(26,-50,9,22);const q=[];for(let i=0;i<=9;i++)q.push([-34.6,-68-i*3,3,.25]);q.push([-36.1,-81.5,.25,27],[-33.1,-81.5,.25,27]);quads(TP,q,SILK,.004)}
 for(const [t,x,z,a] of [['FAN',19.6,-47.5,Math.PI/2],['JTAG',11.6,10],['MicroSD',40.4,137,Math.PI]])sk(t,x,z,1.7,{a:a??Math.PI});
 /* ------------------------------------------------ voltage modules along one side */
 {const g=grp(TP,0,0,0);[[-37.4,-41.6,1],[-37.6,-20,1],[-39.2,-1.4,0],[-39.2,17,0]].forEach(([x,z,b],i)=>{box(g,x,z,11.6,13.4,1.2,'#1d5a35',{y:.6,r:.2});if(b){box(g,x+.8,z,7.4,10.6,5.4,'#121314',{y:1.8,r:.6});box(g,x+.8,z,6,7.4,.12,'#d9dcda',{y:7.2,r:.8})}else{box(g,x+1.4,z-1,6.4,6.4,3.4,'#55595a',{y:1.8,r:.5});box(g,x+1.4,z-1,5.2,5.2,.12,'#d9dcda',{y:5.2,r:1});for(const [dx,dz] of [[-3.6,-3],[-3.6,1.4],[2,4.6],[-2,4.6]])box(g,x+dx,z+dz,2.2,2.2,1.2,'#141516',{y:1.8})}if(i<3)box(g,x-1,z+10.4,3,4.4,2.6,'#a59468',{r:.3})});
  k.part('volt',g,{zoom:7,az:-60,el:34,at:[M(-38),M(10),M(-12)]})}
 /* ------------------------------------------------ front edge: LEDs, switch, micro SD, handle */
 const led=(id,x,on,f)=>{const g=grp(TP,x,-156.6,0);g.add(k.box(M(1.7),M(2.4),M(.5),matte('#cfd2cc')));const m=at(g,k.box(M(1.6),M(1.3),M(.6),matte('#7d8570')),0,0,M(.45));k.part(id,g,{zoom:2.6,az:0,el:38,at:[M(x),M(8),M(157)]});const l=g.children[1],c0=l.material.color.clone(),c1=new T.Color(on).convertSRGBToLinear(),z=new T.Color(0),on1=s=>{const v=f(s?.usf);l.material.color.copy(v?z:c0);l.material.emissive.copy(v?c1:c0).multiplyScalar(v?.95:0)};on1();k.screens.push(on1)};
 const GN='#5dff57';
 led('l-pow',nx(128.5),GN,()=>1);led('l-ref',nx(179),GN,s=>s?s.ref:1);led('l-cpu',nx(378.5),GN,()=>1);led('l-sd',nx(396.5),GN,s=>s?s.sd:1);led('l-in',nx(415),GN,s=>s?s.uhd:1);led('l-out',nx(434),GN,s=>s?s.o4:1);
 // DIP switch with four levers and the box connector beside it: positions from the photo and the front view on page 6
 {const g=grp(TP,-16,-138.6,0);g.add(k.box(M(6.4),M(6),M(4.8),matte('#111213')));const q=[];for(let i=0;i<4;i++)q.push([(i-1.5)*1.3,-3.5,.5,1.6],[(i-1.5)*1.3,3.5,.5,1.6]);quads(g,q,'#b08d3c',.012);const f=k.group(g,0,0,M(4.8)/2);for(let i=0;i<4;i++){at(f,k.box(M(.8),M(3.4),.004,matte('#050505')),(i-1.5)*1.3,0,M(2.4));at(f,k.box(M(.7),M(1.3),M(.5),matte('#c4c4c0')),(i-1.5)*1.3,.9,M(2.5))}
  k.part('dip',g,{zoom:3,az:0,el:48,at:[M(-16),M(9),M(138.6)]})}
 {const g=grp(TP,-26.3,-139.4,0);g.add(k.box(M(8.4),M(6),M(2.4),matte('#141516')));at(g,k.box(M(8.4),M(.9),M(5.6),matte('#141516')),0,2.6,M(1.4));for(const s of [-1,1])at(g,k.box(M(1),M(6),M(5.6),matte('#141516')),s*3.8,0,M(1.4));for(let i=0;i<5;i++)for(const s of [-1,1])at(g,k.box(M(.45),M(.45),M(5),matte('#8d6c22')),(i-2)*1.25,s*.9,M(3));k.part('pins',g,{zoom:3,az:-20,el:48,at:[M(-26),M(9),M(139)]})}
 sk('Terminal Configuration',-19.5,131,1.3);
 {const x=nx(474),z=178-(328-199)/4.764,g=grp(TP,x,-z,0);g.add(k.box(M(13.4),M(15.6),M(1.9),matte('#66696c')));for(const [a,b] of [[-5.4,-7],[5.4,-7],[-5.4,7],[5.4,7]])at(g,k.box(M(2.2),M(2),M(1.9),matte('#101112')),a,b,M(.1));at(g,k.box(M(11),M(.8),M(1.4),matte('#0c0d0e')),0,-7.9,M(.1));at(g,k.box(M(7),M(.35),.003,matte('#4d5052')),1,-4,M(1.9));k.part('sd',g,{zoom:3.4,az:12,el:42,at:[M(x),M(9),M(z)]})}
 {const L=grp(TP,-43.2,-118,.005);logo(L,'fora',0,0,15,'#c9d6cf',0);L.rotation.z=Math.PI/2;
  for(const [t,x,h] of [['FRONT CARD',-37.6,2.2],['E04296-1',-33.6,2.2],['Made in UK',-30.2,1.3]])sk(t,x,118,h,{a:Math.PI/2});
  const s=grp(TP,-26.6,-117.6,.004);s.add(k.box(M(4.6),M(17),.003,matte('#d5d8d8')));k.part('serial',s,{zoom:3.6,az:-50,el:46,at:[M(-27),M(8),M(117)]});
  at(TP,k.cyl(M(5),.003,matte('#12702c')),-40.4,-137.5,.003)}
 // handle: sheet metal under the board, folded into a grip, with two screws
 {const g=k.group(C,0,0,0),AL=()=>matte('#62666e');for(const s of [-1,1]){poly(g,[[s*51.2,161.8],[s*51.2,171],[s*50.2,174.5],[s*46.8,176.5],[s*35.5,176.5],[s*35.5,171.4],[s*39.6,169.6],[s*41.6,166.2],[s*41.6,161.8]],1.5,AL(),-1.5);poly(g,[[s*51.2,161.8],[s*41.6,161.8],[s*41.6,152],[s*51.2,152]],1.4,AL(),-1.6);
   const q=k.face(g,'top',M(s*46.4),M(1.6),M(156.6));q.add(k.cyl(M(4.7),M(.6),ST));at(q,k.cyl(M(3.6),M(.5),ST),0,0,M(.6));at(q,k.cyl(M(4),M(2.6),ST),0,0,M(1.1));for(const a of [0,Math.PI/2]){const b=at(q,k.box(M(4.4),M(1),M(.12),INK),0,0,M(3.75));b.rotation.z=a}const n=k.face(g,'bottom',M(s*46.4),M(-1.6),M(156.6));n.add(k.cyl(M(1.9),M(1.6),ST))}
  const r=k.rbox(M(71.4),M(5),M(7.8),M(1.6),AL());k.put(g,r,0,M(-.9),M(170.2));k.part('handle',g,{zoom:7,az:-14,el:30,at:[0,M(6),M(170)]});
  const f=k.face(C,'left',M(-20.7),M(-1.05),M(178));f.add(k.box(M(29.4),M(3),.004,matte('#d3d6d6')));tx(f,'USF-1044UDC',0,0,2.1,{color:'#101214',w:600,z:.007});k.part('name',f,{zoom:3.6,az:0,el:8,at:[M(-20),M(5),M(178)]})}
 /* ------------------------------------------------ rear module: X from the left, Y from the top, seen from behind (drawing on page 59) */
 {const zr=-206,H=40.65,g=k.face(null,'right',0,0,M(zr)),X=q=>(1310-q)/10.35-57,Y=q=>H-(q-576)/10.73,p=(a,b)=>[M(X(a)),M(Y(b))];
  const o=[[1310,687],[1310,792],[1248,792],[1248,906],[1310,906],[1310,1012],[192,1012],[192,902],[130,902],[130,792],[192,792],[192,682],[130,682],[130,576],[1248,576],[1248,687]].map(q=>p(...q));
  const sh=k.shape(o);for(const [a,b,r] of [[1273,732,1.6],[1273,952,1.6],[171,618,1.8],[171,838,1.8],[467,984,1.5],[596,984,1.5],[316,980,1],[709,980,1]]){const h=new T.Path;h.absellipse(M(X(a)),M(Y(b)),M(r),M(r),0,Math.PI*2);sh.holes.push(h)}
  const q=k.group(g,0,0,-M(3.2));q.add(k.ext(sh,M(3.2),k.mat('#5f4a2a',{metalness:.3,roughness:.5}),.003));
  // green area on the outside
  const gr=k.shape([[1240,684],[1240,909],[1300,909],[1300,1003],[200,1003],[200,585],[1240,585]].map(a=>p(...a)));for(const [a,b,r] of [[1273,952,2.4],[467,984,1.5],[596,984,1.5],[316,980,2.6],[709,980,1]]){const h=new T.Path;h.absellipse(M(X(a)),M(Y(b)),M(r),M(r),0,Math.PI*2);gr.holes.push(h)}const gm=new T.Mesh(new T.ShapeGeometry(gr),(()=>{const m=k.mat(MASK,{roughness:.4,metalness:.1});return m})());k.put(g,gm,0,0,.003);
  k.part('plate',g,{zoom:9,az:180,el:6,at:[0,M(20),M(zr)]});
  // label strips
  const lb=(x0,y0,x1,y1)=>at(g,k.box(M((x0-x1)/10.35),M((y1-y0)/10.73),.003,k.mat('#8f9396',{roughness:.8})),X((x0+x1)/2),Y((y0+y1)/2),.005),T2=(s,x,y,h)=>tx(g,s,X(x),Y(y),h,{color:'#101214',w:600,z:.012}),ln=(x0,x1,y)=>at(g,k.box(M((x0-x1)/10.35),M(.25),.002,INK),X((x0+x1)/2),Y(y),.008);
  lb(1205,714,599,773);lb(1105,884,404,964);lb(1195,926,762,1007);lb(1227,927,1165,992);
  [[1157,'1'],[986,'2'],[815,'3'],[645,'4']].forEach(([x,t])=>T2(t,x,732,2));ln(1195,955,753);ln(849,610,753);T2('4K IN',900,755,2.2);
  [[945,'1'],[776,'2'],[605,'3'],[433,'4']].forEach(([x,t])=>T2(t,x,928,1.8));ln(1053,868,950);ln(609,415,950);T2('3G/HD/SD SDI OUT',738,953,1.9);T2('IN',1165,952,2.2);T2('USF-1044UDC',1100,991,2.2);
  const B=(id,x,y)=>{const b=grp(g,X(x),Y(y),.004);b.add(bnc());k.part(id,b,{zoom:4,az:180,el:8,at:[M(-X(x)),M(Y(y)),M(zr)]})};
  [1165,994,823,652].forEach((x,i)=>B('k'+(i+1),x,642));B('in',1165,862);[994,823,652,481].forEach((x,i)=>B('o'+(i+1),x,862));
  // connector for the card on the inside; its length and depth are in the drawing
  const c=k.face(null,'left',0,0,M(zr+3.2));at(c,k.box(M(39.7),M(6.4),M(11.7),matte('#0f1011')),X(997)*-1,7,M(5.85));at(c,k.box(M(36),M(1.9),.004,matte('#050606')),X(997)*-1,7,M(11.7));k.part('plug',c,{zoom:6,az:20,el:18,at:[M(26),M(8),M(-190)]})}
};
