// FOR-A FA-505 frame synchronizer. Scale .018 units per mm.
// Places and colors come from FOR-A's own front and rear photos, sizes and option cards from the outline drawings in the manual (pages 138 to 142).
const FA5_BUILD=(k,id)=>{
 const S=.018,T=k.T,INK='#141617',LT='#c4c6ca',HOLE='#070808',ST=k.mat('#c3c8c9',{metalness:.7,roughness:.32}),PLASTIC='#1b1c1e';
 const matte=c=>{const m=new T.MeshLambertMaterial({color:c});m.color.convertSRGBToLinear();return m};
 const M=v=>v*S,at=(p,o,x,y,z=0)=>k.put(p,o,M(x),M(y),z),grp=(p,x,y,z=0)=>k.group(p,M(x),M(y),z);
 const TC={},txt=(s,o)=>{const q=s+JSON.stringify(o);const t=TC[q]??=k.text(s,o);return t.clone()};
 const tx=(p,s,x,y,h=2.2,o={})=>{const {al,z,...r}=o,t=txt(String(s),{h:M(h),color:LT,...r});if(al){t.geometry.computeBoundingBox();x+=al*(t.geometry.boundingBox.max.x/S)}return k.put(p,t,M(x),M(y),z??.005)};
 const quads=(p,L,col,z)=>{const v=[];for(const [x,y,w,h] of L){const a=M(x-w/2),b=M(x+w/2),c=M(y-h/2),d=M(y+h/2);v.push(a,c,0,b,c,0,b,d,0,a,c,0,b,d,0,a,d,0)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,matte(col));k.put(p,m,0,0,z);return m};
 const holes=(p,pts,r,col=HOLE,n=8)=>{const v=[],o=n==6?Math.PI/6:0;for(const [x,y] of pts)for(let i=0;i<n;i++){const a=o+i/n*Math.PI*2,b=o+(i+1)/n*Math.PI*2;v.push(M(x),M(y),0,M(x+Math.cos(a)*r),M(y+Math.sin(a)*r),0,M(x+Math.cos(b)*r),M(y+Math.sin(b)*r),0)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=new T.Mesh(g,matte(col));k.put(p,m,0,0,.004);return m};
 const screw=(p,x,y,r=2.4,z=0)=>{const g=grp(p,x,y,z);g.add(k.cyl(M(r),M(1),ST));for(const a of [0,Math.PI/2]){const b=k.box(M(r*1.3),M(.55),M(.2),INK);b.rotation.z=a;k.put(g,b,0,0,M(1))}return g};
 const bnc=()=>{const g=new T.Group,b=k.bnc();b.scale.set(.36,.36,.56);g.add(b);return g};
 const dsub=(w,h,n)=>{const g=new T.Group;g.add(k.dsub(M(w),M(h),n));for(const s of [-1,1]){const q=grp(g,s*(w/2+3.6),0);q.add(k.cyl(M(2.7),M(4),ST,{seg:6}));k.put(q,k.cyl(M(1.2),M(.2),HOLE),0,0,M(4))}return g};
 const inlet=v=>{const g=new T.Group,Q=(w,h,c)=>(v?[[-w/2,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2,h/2]]:[[-h/2,-w/2],[h/2,-w/2],[h/2,w/2-c],[h/2-c,w/2],[-h/2+c,w/2],[-h/2,w/2-c]]).map(a=>a.map(M));g.add(k.plate(Q(21,28,5),M(3),PLASTIC,.008));k.put(g,k.plate(Q(16.5,23.5,4.4),M(.2),HOLE,0),0,0,M(3));for(const [a,b] of [[-2.3,6.8],[1.8,0],[-2.3,-6.8]])k.put(g,v?k.box(M(4.6),M(2),M(1.6),ST):k.box(M(2),M(4.6),M(1.6),ST),M(v?a:b),M(v?b:a),M(3.2));return g};
 const rocker=(w,h)=>{const g=new T.Group;g.add(k.frame(M(w),M(h),M(3),M(2.2),M(1),PLASTIC));g.add(k.box(M(w-4),M(h-4),M(.6),HOLE));const r=k.group(g,0,0,M(2.4));r.add(k.rbox(M(w*.64),M(h*.74),M(4),M(.8),'#26282a'));k.put(r,k.box(M(.7),M(3.4),M(.2),'#eee'),0,M(h*.12),M(4.1));k.put(r,k.ring(M(1.7),M(1.1),M(.2),'#eee'),0,-M(h*.2),M(4.1));r.rotation.x=.1;return g};
 const rj=()=>{const g=new T.Group,b=k.rj45();b.scale.set(.46,.46,.8);g.add(b);return g};
 const glow=(m,hex,i=.9)=>{m.material.emissive.set(hex||'#000000').convertSRGBToLinear();m.material.emissiveIntensity=i};
 const logo=(p,n,x,y,w,c='#9a9da3',z=.005)=>{const [src,pw,ph]=LOGO[n],t=new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,visible:false});if(typeof Image!='undefined'){const im=new Image;im.onload=()=>{const e=document.createElement('canvas');e.width=pw;e.height=ph;e.getContext('2d').drawImage(im,0,0);const q=new T.CanvasTexture(e);for(const m of [o.material]){m.alphaMap=q;m.visible=true;m.needsUpdate=true}k.redraw&&k.redraw()};im.src=src}t.color.convertSRGBToLinear();const o=new T.Mesh(new T.PlaneGeometry(M(w),M(w*ph/pw)),t);o.userData.ink=1;k.put(p,o,M(x),M(y),z);return o};


 /* ------------------------------------------------ case: 430 wide, 44 high, 400 deep; y = 0 is the underside */
 const H=44,W=430,zf=200,zr=-200,TOP=()=>k.mat('#5a5e6d',{metalness:.35,roughness:.42}),GRAY=()=>k.mat('#59636b',{metalness:.3,roughness:.5}),SIL=()=>k.mat('#666a78',{metalness:.45,roughness:.55}),TEAL='#1a282f',B=new T.Group;k.scene.add(B);
 k.put(B,k.box(M(W-.8),M(H-.4),M(zf-zr-9),TOP()),0,M(H/2),-M(4));
 {const t=k.face(B,'top',0,M(H-.2),0);screw(t,0,185,2.6);for(const x of [-90,90])screw(t,x,-160,2.6);at(t,k.box(M(W-1),M(.35),.003,matte('#3b3d46')),0,-181.5,.002);k.part('case',B,{zoom:22,az:-24,el:30,at:[0,M(H),0]})}
 // sides: air slots at the back, bracket plate with its screws at the front
 for(const s of [-1,1]){const g=k.face(null,s<0?'front':'rear',s*M(W/2-.4),0,0),X=v=>s<0?v-200:200-v;       // v = distance from the back
  const q=[];for(let r=0;r<18;r++)for(let c=0;c<3;c++)if(!(r<2&&c==2)&&!(r<2&&c==0&&s<0))q.push([X(12+r*5),34.5-c*12,1.7,9.4]);const h=quads(g,q,HOLE,.004);k.part('sidevent',h,{zoom:8,az:s*78,el:6,at:[0,M(22),M(s<0?-145:145)*0]});
  for(const [v,y] of [[11,36],[120,36]])screw(g,X(v),y,2.5);for(const v of [110,290])at(g,k.cyl(M(1.9),.004,HOLE),X(v),22,.003);
  const p=k.box(M(60),M(H-.4),M(.8),TOP());at(g,p,X(369),22,M(.4));for(const v of [366,384])for(const y of [12,32])screw(g,X(v),y,3.4,M(.8));screw(g,X(389),22,2.8,M(.8));for(const y of [12,32])at(g,k.cyl(M(2.2),.004,HOLE),X(348),y,M(.8)+.003);
  k.part('case',g,{zoom:12,az:s*75,el:8,at:[0,M(22),0]})}
 {const g=new T.Group;for(const x of [-175,175])for(const z of [-160,160]){const c=k.cyl(M(7),M(7.5),matte('#0e0f10'));c.rotation.x=Math.PI/2;k.put(g,c,M(x),0,M(z))}k.scene.add(g);k.part('feet',g,{zoom:9,el:-14,az:-25,at:[M(-175),0,M(160)]});k.extra('ears',g,1)}
 for(const s of [-1,1]){const g=grp(null,s*227.5,0,M(zf-8)),f=k.shape([[-12.5,0],[12.5,0],[12.5,H],[-12.5,H]].map(a=>a.map(M)));for(const y of [6,38]){const e=new T.Path;e.absellipse(M(s*3.5),M(y),M(6.2),M(3.4),0,Math.PI*2);f.holes.push(e)}g.add(k.ext(f,M(2.3),TOP(),.004));at(g,k.box(M(2.3),M(H),M(60),TOP()),-s*11,22,-M(29));const q=k.face(g,s<0?'front':'rear',s*M(-9.8),0,-M(29));for(const x of [-9,9])for(const y of [12,32])screw(q,x,y,3.4);k.part('ears',g,{zoom:7,az:s*28,el:10,at:[0,M(22),0]});k.extra('ears',g)}
 /* ------------------------------------------------ front: u, v = pixels in the photo, 4.186 per mm */
 const F=k.face(null,'left',0,0,M(zf-3)),fx=u=>u/4.186-215,fy=v=>H-v/4.186,GT='#6d7f89';
 {const g=grp(F,0,0);at(g,k.box(M(W-16),M(H),M(6),matte(TEAL)),0,H/2,-M(3));k.part('panel',g,{zoom:20,at:[0,M(22),0]});
  for(const s of [-1,1]){const e=new T.Shape();e.moveTo(0,0);e.lineTo(M(8.6),0);e.lineTo(M(8.6),M(5.4));e.quadraticCurveTo(M(6),M(8.2),0,M(8.6));const m=k.ext(e,M(H+.6),SIL(),.004);m.rotation.x=-Math.PI/2;const q=grp(F,0,0,0);q.add(m);
   m.rotation.set(-Math.PI/2,0,0);m.scale.y=-1;m.position.set(M(s<0?-206.6:206.6),M(-.3),-M(6));m.scale.x=s;k.part('ends',q,{zoom:6,at:[M(s*211),M(22),0]})}
  const v=grp(F,0,0),oval=(x,y,d)=>{const h=new T.Shape(),w=4.2;h.moveTo(M(-w),0);h.quadraticCurveTo(M(-w*.6),M(d*1.55),0,M(d*1.6));h.quadraticCurveTo(M(w*.6),M(d*1.55),M(w),0);k.put(v,new T.Mesh(new T.ShapeGeometry(h),(()=>{const m=matte('#05090b');m.side=T.DoubleSide;return m})()),M(x),M(y),.004)};
  for(let i=0;i<28;i++){oval(-159.4+i*12,44,-1.7);oval(-159.4+i*12,0,1.7)}k.part('edgevent',v,{zoom:9,at:[0,M(42),0]})}
 // power switch in a raised frame
 {const g=grp(F,fx(130),fy(107));g.add(k.frame(M(21.5),M(24),M(5),M(2.4),M(1),matte('#191719')));g.add(k.box(M(19),M(21.5),M(.6),matte('#0d0c0d')));const r=rocker(12.6,18.4);r.position.z=M(.6);g.add(r);k.part('power',g,{zoom:4.6})}
 logo(F,'fora',fx(144),fy(27),28,GT);
 const t2=(s,x,y,h,o={})=>tx(F,s,x,y,h,{color:GT,w:600,...o});
 const HW={std:['','','',''],audio:['BL','UBL','UBLC','ANA'],video:['DO','DO','GPI','']}[id];
 const lamp=(pid,x,y,on,off,f)=>{const g=grp(F,x,y,.004);g.add(k.box(M(3.3),M(3.3),.002,matte('#0c1114')));const m=k.box(M(2.7),M(2.7),M(.5),matte(off));k.put(g,m,0,0,.002);k.part(pid,g,{zoom:3});const ms=g.children[1],c1=new T.Color(on).convertSRGBToLinear(),c0=ms.material.color.clone(),ck=new T.Color(0);const on1=s=>{const n=f(s?.f5);ms.material.color.copy(n?ck:c0);ms.material.emissive.copy(n?c1:c0).multiplyScalar(n?.62:0)};on1();k.screens.push(on1);return g};
 const YE='#e8dc10',LI='#b4ee12';
 [['l-dc','DC POWER 1',316,64,()=>1],['l-dc','DC POWER 2',316,97,()=>1],['l-fan','FAN ALARM',316,130,()=>0],['l-gen','GENLOCK',408,64,s=>s?s.gen:1],['l-ltc','LTC IN',408,130,s=>s?s.ltc:0]].forEach(([i,s,u,v,f])=>{lamp(i,fx(u),fy(v),YE,i=='l-fan'?'#1c0c0e':'#26291a',f);t2(s,fx(u-15),fy(v),2.3,{al:-1})});
 const panel=(x0,x1,s,ts,cols,rows)=>{at(F,k.box(M((x1-x0)/4.186),M(26),M(.3),matte('#19191d')),fx((x0+x1)/2),fy(94.5),M(.1));t2(s,fx(ts),fy(31),2.3);cols.forEach(([n,u])=>t2(n,fx(u),fy(48),2.1,{z:M(.3)+.006,color:'#85888f'}));rows.forEach(([n,pid,v,f])=>{t2(n,fx(cols[0][1]-14),fy(v),2.3,{al:-1,z:M(.3)+.006,color:'#85888f'});cols.forEach(([,u],i)=>{const g=lamp(pid,fx(u),fy(v),LI,'#2b2d33',s=>f(s,i));g.position.z=M(.3)+.004})})};
 panel(443,671,'SDI IN',561,[515,548,582,615,649].map((u,i)=>[i+1,u]),[['BY-PASS','l-byp',64,(s,i)=>s?.byp[i]],['VIDEO','l-vid',97,(s,i)=>s?s.vid[i]:1],['AUDIO','l-aud',130,(s,i)=>s?s.aud[i]:i<4]]);
 panel(872,1076,'OPTION SLOT',974,[955,988,1021,1054].map((u,i)=>['ABCD'[i],u]),[['INSTALL','l-ins',64,(s,i)=>!!HW[i]],['VIDEO IN','l-ovid',97,()=>0],['AUDIO IN','l-oaud',130,()=>0]]);
 {const g=grp(F,fx(1129),fy(129),.004);g.add(k.cyl(M(2.1),.004,matte('#020303')));k.part('init',g,{zoom:3.6});t2('INITIALIZATION',fx(1129),fy(112),2.1)}
 {const g=grp(F,0,0),q=[];for(let c=0;c<18;c++)for(let r=0;r<7;r++)q.push([fx(1461.5+c*14.62),fy(55.5+r*14.5),2.25,2.25]);quads(g,q.map(([x,y])=>[x,y-.12,2.65,2.75]),'#24343b',.003);quads(g,q,'#020406',.006);k.part('grille',g,{zoom:5,at:[M(fx(1586)),M(fy(98)),0]})}
 t2('FA-505',fx(1714),fy(20),4.4,{al:-1,w:700});t2('FRAME SYNCHRONIZER',fx(1714),fy(34.5),2.8,{al:-1,w:700});
 /* ------------------------------------------------ rear: u, v = pixels in the photo */
 const R=k.face(null,'right',0,0,M(zr)),rx=u=>(u-900)/4.186,ry=v=>H-(v-576)/4.186,K={color:INK,w:600};
 at(R,k.box(M(W-1),M(H-1),M(1),GRAY()),0,22,M(.1));const Z=.6,FZ=M(Z);
 const put=(i,o,x,y,z=4.4,d=Z)=>{const g=grp(R,x,y,M(d));g.add(o);k.part(i,g,{zoom:z});return g},lab=(s,x,y,h=2.2,o={})=>tx(R,s,x,y,h,{...K,z:FZ+.006,...o}),ln=(u0,v0,u1,v1)=>at(R,k.box(M(Math.max(.22,Math.abs(u1-u0)/4.186)),M(Math.max(.22,Math.abs(v1-v0)/4.186)),.002,matte('#23292d')),rx((u0+u1)/2),ry((v0+v1)/2),FZ+.002),sc=(u,v,r=2.3)=>screw(R,rx(u),ry(v),r,FZ);
 // tabs of the cover along both edges
 {const q=[];for(let i=0;i<30;i++)for(const y of [43.1,.9]){const x=rx(262+i*45.5);if(i%7!=3&&(y<9||![303,605,908,1210].some(u=>Math.abs(x-rx(u)-34)<6)))q.push([x,y,7,.9])};quads(R,q,'#14181b',FZ+.003)}
 // power inlets with cut corners at the left
 for(const [i,u] of [['ac2',78],['ac1',1718]]){const o=inlet(1);o.rotation.z=Math.PI;o.scale.set(1.12,1.24,1.1);put(i,o,rx(u),ry(664),5)}
 lab('AC100-240V  50/60Hz  IN 2',rx(138),ry(664),2.1).rotation.z=-Math.PI/2;lab('AC100-240V  50/60Hz  IN 1',rx(1660),ry(650),2.1).rotation.z=-Math.PI/2;
 for(const u of [20,1780])for(const v of [598,732]){at(R,k.ring(M(2.3),M(1),M(.4),ST),rx(u),ry(v),FZ);at(R,k.cyl(M(1),.004,HOLE),rx(u),ry(v),FZ+.004)}
 for(const s of [-1,1]){const g=k.cyl(M(2.7),.005,HOLE);at(R,g,s*211.6,ry(662),FZ+.002);at(R,k.box(M(3),M(5.4),.005,HOLE),s*213,ry(662),FZ+.002)}
 put('ltc',bnc(),rx(184),ry(620));lab('LTC  IN/OUT',rx(185),ry(588));sc(213,605,1.9);
 {const o=rj();o.scale.set(1.05,.98,1);const g=new T.Group;g.add(o);put('lan',g,rx(186),ry(695),4.4);lab('LAN',rx(186),ry(656))}
 {const v=grp(R,0,0,FZ);quads(v,[253,1550].flatMap(u=>[0,1,2,3,4].map(i=>[rx(u),ry(597+i*16.4),10,2])),HOLE,.004);k.part('rearvent',v,{zoom:5,at:[M(rx(253)),M(ry(630)),0]})}
 // five inputs, each with two outputs; the hole between the outputs has a rubber cap
 ln(235,671,1580,671);ln(235,671,235,732);ln(1580,590,1580,740);ln(1645,590,1645,740);ln(1580,590,1645,590);for(const u of [500,770,1039,1308])ln(u,671,u,732);
 {const b=k.box(M(1344/4.186),M(3.8),.003,matte('#17191b'));at(R,b,rx(907),ry(738),FZ+.002);lab('3G/HD/SD-SDI',rx(904),ry(737.5),2.5,{color:'#d9dcde',z:FZ+.01})}
 [[264,331,398,466],[533,600,667,737],[803,871,940,1007],[1073,1140,1210,1277],[1342,1412,1480,1547]].forEach((q,i)=>{const n=i+1,y=ry(704);[['in'+n,'IN'+n,q[0]],['out'+n,`OUT${n}a`,q[1]],['out'+n+'b',`OUT${n}b`,q[3]]].forEach(([p,s,u])=>{put(p,bnc(),rx(u),y);lab(s,rx(u),ry(677),2)});
  const c=new T.Group;c.add(k.cyl(M(7),M(4.2),matte('#3a3c3f')));k.put(c,k.cyl(M(5.6),M(.5),matte('#4a4d51')),0,0,M(4.2));const tb=k.rbox(M(4.4),M(8),M(2),M(1.8),matte('#3a3c3f'));tb.rotation.z=-.62;k.put(c,tb,M(4.6),M(5.6),0);const ho=k.cyl(M(1),M(.2),matte('#59636b'));k.put(c,ho,M(5.7),M(7),M(2.05));put('cap',c,rx(q[2]),y,4);sc(q[0]+35,686,1.9);sc(q[1]+34,686,1.9);if(i<4)sc(q[3]+34,686,1.9)});
 for(const v of [627,697])put('genlock',bnc(),rx(1616),ry(v));lab('GENLOCK IN',rx(1610),ry(738),1.75);sc(1644,662,1.9);
 {const g=grp(R,rx(1660),ry(732),FZ);g.add(k.ring(M(3.4),M(2.4),M(.5),ST));screw(g,0,0,2.8,M(.4));k.part('gnd',g,{zoom:3.6});for(const [x,y,w] of [[1680,740,4],[1678,744,1]])ln(x-w,y,x+w,y)}
 // option slots: 73 x 19.5 mm plates with stepped corners (manual, pages 139 to 142)
 const PL=[[0,0],[71,0],[71,9.9],[73,9.9],[73,19.5],[2.1,19.5],[2.1,9.6],[0,9.6]].map(([x,y])=>[M(x),M(-y)]).reverse();
 [['A',303],['B',605],['C',908],['D',1210]].forEach(([s,u],i)=>{const g=grp(R,rx(u)-3,ry(600)+3,FZ),c=HW[i],kd={BL:'aesbl',UBL:'aesubl',UBLC:'aesublc',ANA:'ana',DO:'do',GPI:'gpi'}[c];const bk=k.plate(PL,.004,matte('#394147'),0);bk.scale.set(1.012,1.035,1);k.put(g,bk,-M(.4),M(.35),.001);k.put(g,k.plate(PL,M(1),c?k.mat('#878d92',{metalness:.45,roughness:.45}):GRAY(),.003),0,0,.004);screw(g,3,-3,2.5,M(1)+.004);screw(g,70,-15.4,2.5,M(1)+.004);
  k.part('slot'+s.toLowerCase(),g,{zoom:5.2,at:[M(36),-M(10),0]});lab(s,rx(u)+34,42.35,1.9);
  if(c){const z=M(1)+.012,T2=(t,x,y,h=1.7,o={})=>tx(g,t,x,y,h,{...K,z,...o}),q=grp(g,0,0,M(1)+.004);
   if(/BL|ANA|GPI/.test(c)&&!/UBL/.test(c)){at(q,dsub(40,10.4,25),35.5,-10.4);T2({BL:'DIGITAL AUDIO',ANA:'ANALOG AUDIO',GPI:'GPI'}[c],36,-2.9)}
   else{const L=c=='DO'?['1c','1d','2c','2d']:['1/2','3/4','5/6','7/8'];L.forEach((t,j)=>{at(q,bnc(),11.5+j*15.95,-11.3);T2(t,18.4+j*15.95,-6)});T2({UBL:'DIGITAL AUDIO IN/OUT',UBLC:'DIGITAL AUDIO OUT',DO:'3G/HD/SD-SDI OUTPUT'}[c],36,-2.9)}
   k.part(kd,q,{zoom:4.4,at:[M(36),-M(10),0]})}});
};
