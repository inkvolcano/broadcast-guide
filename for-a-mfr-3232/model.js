// FOR-A MFR-1616, 1616R, 1616A, 3216, 3216RPS, 3232 and 3232RPS routers. Scale .018 units per mm.
// Rear, front and right side come from FOR-A's outline drawings (4.395 drawing pixels per mm), left side from the manual (pages 115 to 118), front colors from FOR-A's photos.
const MF_BUILD=(k,id)=>{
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



 const one=/^m1616a?$/.test(id),rps=/rps$/.test(id),aes=id=='m1616a',H=one?44:88,W=430,zf=150,zr=-150,NAME={m1616:'MFR-1616',m1616a:'MFR-1616A',m1616r:'MFR-1616R',m3216:'MFR-3216',m3216rps:'MFR-3216RPS',m3232:'MFR-3232',m3232rps:'MFR-3232RPS'}[id];
 const TOP=()=>rps?k.mat('#5d6070',{metalness:.35,roughness:.42}):k.mat('#444d53',{metalness:.35,roughness:.5}),FRONT=rps?'#1b0f10':'#1d1617',INKF='#c4c6ca',B=new T.Group;k.scene.add(B);
 /* case */
 k.put(B,k.box(M(W-.6),M(H-.4),M(zf-zr-7),TOP()),0,M(H/2),-M(3.5));
 {const t=k.face(B,'top',0,M(H-.2),0);at(t,k.box(M(W-1),M(.35),.003,matte('#26292d')),0,-zf+16,.002);if(rps)screw(t,-5,zf-7,2.8);k.part('case',B,{zoom:22,az:-24,el:30,at:[0,M(H),0]})}
 for(const s of [-1,1]){const g=k.face(null,s<0?'front':'rear',s*M(W/2-.3),0,0),SX=s<0?1:-1,at2=(o,v,y,z=0)=>at(g,o,SX*(150-v),y,z);    // v = distance from the front
  screw(g,SX*(150-279),one?6:10,2.6);
  const p=k.box(M(60),M(H-.4),M(.8),TOP());at2(p,30,H/2,M(.4));
  const S1=one?[[33,32],[51,32],[33,12],[51,12]]:rps?[[28,72],[46,72],[28,16],[46,16]]:[[10,72],[28,72],[46,72],[10,16],[28,16],[46,16]];for(const [v,y] of S1)screw(g,SX*(150-v),y,3.7,M(.8));
  if(one){screw(g,SX*140,22,4.2,M(.8));for(const y of [12,32])at2(k.cyl(M(2.3),.004,HOLE),15,y,M(.8)+.003)}
  if(s<0){ // fan openings: two broken rings
   const f=grp(g,SX*(150-(one?179:170)),one?22:53,.004),r=(r0,r1)=>{for(let q=0;q<4;q++){const h=new T.Shape(),a=q*Math.PI/2+.12,b=(q+1)*Math.PI/2-.12;h.absarc(0,0,M(r1),a,b,false);h.absarc(0,0,M(r0),b,a,true);f.add(k.ext(h,.003,matte(HOLE),0))}};r(one?10:9,one?12.4:11.6);r(one?15:14,one?18.3:17);k.part('fan',f,{zoom:6,az:-80,el:6});
   if(rps)at2(k.box(M(92),M(15),.004,'#c9cbce'),300-60,76,.003)}
  else{const q=[];if(one)for(let c=0;c<19;c++)for(const y of [30,15])q.push([SX*(150-(147+c*5)),y,2,10]);else for(let c=0;c<21;c++)for(const y of [70.7,57.4,44.2])q.push([SX*(150-(80+c*5)),y,2,10]);const v=quads(g,q,HOLE,.004);k.part('vent',v,{zoom:7,az:80,el:6,at:[SX*M(150-(one?192:130)),M(one?22:57),0]})}
  k.part('case',g,{zoom:12,az:s*75,el:8,at:[0,M(H/2),0]})}
 {const g=new T.Group;for(const x of [-175,175])for(const z of [-110,110]){const c=k.cyl(M(7),M(6),matte('#0e0f10'));c.rotation.x=Math.PI/2;k.put(g,c,M(x),0,M(z))}k.scene.add(g);k.part('feet',g,{zoom:9,el:-14,az:-25,at:[M(-175),0,M(110)]});k.extra('ears',g,1)}
 for(const s of [-1,1]){const g=grp(null,s*227.5,0,M(zf-2.3)),f=k.shape([[-12.5,0],[12.5,0],[12.5,H],[-12.5,H]].map(a=>a.map(M)));for(const y of [6,H-6]){const e=new T.Path;e.absellipse(M(s*3.5),M(y),M(6),M(3.2),0,Math.PI*2);f.holes.push(e)}g.add(k.ext(f,M(2.3),TOP(),.004));at(g,k.box(M(2.3),M(H),M(60),TOP()),-s*11,H/2,-M(29));const q=k.face(g,s<0?'front':'rear',s*M(-9.8),0,-M(29));for(const x of [-9,9])for(const y of one?[12,32]:[16,72])screw(q,x,y,3.4);k.part('ears',g,{zoom:7,az:s*28,el:10,at:[0,M(H/2),0]});k.extra('ears',g)}
 /* front */
 const F=k.face(null,'left',0,0,M(zf));{const g=grp(F,0,0);at(g,k.rbox(M(W),M(H),M(4),M(1),matte(FRONT)),0,H/2,-M(4));k.part('panel',g,{zoom:20,at:[0,M(H/2),0]})}
 const T3=(s,x,y,h,o={})=>tx(F,s,x,y,h,{color:INKF,w:600,...o});
 const pw=(pid,led,x,y,label,ly,on)=>{const g=grp(F,x,y,.004);g.add(k.rbox(M(26),M(24.5),M(.8),M(1),matte('#0c0d0f')));at(g,k.frame(M(25.4),M(24),M(1.4),M(1),M(.6),matte('#1c1d20')),0,0,M(.8));at(g,k.box(M(.5),M(22),M(.6),matte('#33353a')),-3.2,0,M(1.2));
  const r=k.group(g,M(3.8),0,M(1));r.add(k.rbox(M(10),M(17.5),M(4),M(.8),'#1a1b1d'));k.put(r,k.box(M(.7),M(3.2),M(.2),'#eee'),0,M(3.6),M(4.1));k.put(r,k.ring(M(1.6),M(1.05),M(.2),'#eee'),0,-M(3.6),M(4.1));r.rotation.x=.1;at(g,k.box(M(3),M(22),M(1.6),matte('#141517')),11,0,M(1));
  for(const [s2,yy] of [['ON',5.4],['OFF',-5.4]])tx(g,s2,-7.6,yy,2,{z:M(.8)+.012,color:'#e8e8ea',w:600});const l=grp(g,-7.6,0,M(.8));l.add(k.box(M(5.2),M(5),M(.5),'#0a0b0a'));const m=k.box(M(4.4),M(4.2),M(.6),matte('#071204'));k.put(l,m,0,0,M(.2));k.part(led,l,{zoom:3.4});const lm=l.children[1];lm.material.emissive.set('#5bd414').convertSRGBToLinear();lm.material.emissiveIntensity=.8;
  k.part(pid,g,{zoom:4.4});const t=T3(label,x,ly,2);return [g,t]};
 if(one){const X=v=>(v-97)/2.112-215,Y=v=>H-(v-564)/2.112;logo(F,'fora',X(160),Y(579),28.5,INKF);pw('pw1','led1',X(161),Y(621.5),'POWER',Y(593));T3(NAME,X(964),Y(576.5),3.4,{al:-1,w:700});T3('ROUTING SWITCHER',X(964),Y(586),2,{al:-1})}
 else if(rps){const X=v=>(v-54)/1.953-215,Y=v=>H-(v-628)/1.947;logo(F,'fora',X(111),Y(650),28.5,INKF);pw('pw1','led1',X(137),Y(716),'POWER 1',Y(685));pw('pw2','led2',X(208),Y(716),'POWER 2',Y(685));T3(NAME,X(856),Y(651),4,{al:-1,w:700});T3('ROUTING  SWITCHER',X(856),Y(660),2.7,{al:-1});
  for(const u of [73.5,875]){const g=grp(F,X(u),Y(712.5),.004);g.add(k.cyl(M(6),M(7),k.mat('#8d8b86',{metalness:.7,roughness:.35})));at(g,k.box(M(11),M(.9),M(.3),'#1a1a1a'),0,0,M(6.9)).rotation.z=.5;k.part('thumb',g,{zoom:4.4})}}
 else{const X=v=>(v-72)/2.112-215,Y=v=>H-(v-910)/2.112;logo(F,'fora',X(134),Y(937),28.5,INKF);pw('pw1','led1',X(135),Y(982),'POWER 1',Y(951));const [a,b]=pw('pw2','led2',X(135),Y(1059),'POWER 2',Y(1027));k.extra('ps',a);const m=k.rbox(M(26),M(24),M(.8),M(.6),matte('#241b1c'));const g=grp(F,X(135),Y(1059),.004);g.add(m);k.part('mask',g,{zoom:4.4});k.extra('ps',g,1);T3(NAME,X(942),Y(937),3.4,{al:-1,w:700});T3('ROUTING SWITCHER',X(942),Y(946),2,{al:-1})}
 /* rear: u, v = pixels in FOR-A's drawing */
 const C=id=='m1616a'?[961,1776]:one?[968,1095]:id=='m1616r'?[965,1525]:id=='m3216'||id=='m3216rps'?[964,848]:[965,412],G4=4.395,R=k.face(null,'right',0,0,M(zr)),rx=u=>(u-C[0])/G4,ry=v=>(C[1]-v)/G4,K={color:INK,w:600};
 at(R,k.box(M(W-1),M(H-1),M(1),TOP()),0,H/2,M(.1));const Z=.6,FZ=M(Z),LN='#15181a';
 const put=(i,o,u,v,z=4.4)=>{const g=grp(R,rx(u),ry(v),FZ);g.add(o);k.part(i,g,{zoom:z});return g},lab=(s,u,v,h=2.4,o={})=>tx(R,s,rx(u),ry(v),h,{...K,z:FZ+.006,...o}),ln=(u0,v0,u1,v1)=>at(R,k.box(M(Math.max(.3,Math.abs(u1-u0)/G4)),M(Math.max(.3,Math.abs(v1-v0)/G4)),.002,matte(LN)),rx((u0+u1)/2),ry((v0+v1)/2),FZ+.002),frame=(a,b,c,d)=>{ln(a,b,c,b);ln(a,d,c,d);ln(a,b,a,d);ln(c,b,c,d)},sc=(u,v,r=2.4)=>screw(R,rx(u),ry(v),r,FZ),big=()=>{const g=new T.Group,b=k.bnc();b.scale.set(.42,.42,.6);g.add(b);return g};
 const rjs=w=>{const g=new T.Group,b=k.rj45();b.scale.set(w*.46,w*.44,.5);g.add(b);return g}
 ,pcj=()=>{const g=new T.Group,q=v=>M(v/13.185);g.add(k.rbox(q(264),q(255),M(3),M(.4),'#8f9496'));at(g,k.rbox(q(252),q(243),M(.3),M(.3),'#a9adaf'),0,0,M(2.9));const y=v=>q(947-v),x=v=>q(v-583),h=k.ext(k.shape([[483,998],[683,998],[683,880],[636,880],[636,852],[610,852],[610,840],[556,840],[556,852],[530,852],[530,880],[483,880]].map(([a,b])=>[x(a),y(b)])),.003,matte('#0b0c0d'),0);k.put(g,h,0,0,M(3.2));for(let i=0;i<8;i++)k.put(g,k.box(M(.45),M(3.2),.003,'#c9a544'),M((i-3.5)*1.25),y(968),M(3.3)+.002);return g},tab=(u,v)=>at(R,k.box(M(4.6),M(3),M(.8),'#a9adaf'),rx(u),ry(v),FZ),ds=()=>dsub(16.5,8.4,9),gr=(u,v,s=1)=>{const y=ry(v);for(const [dx,dy,w,h] of [[0,2.6,.3,5],[0,0,5.4,.35]])at(R,k.box(M(w),M(h),.002,matte(LN)),rx(u)+dx,y+dy,FZ+.002);for(const d of [-2.4,0,2.4]){const l=k.box(M(.35),M(2.4),.002,matte(LN));at(R,l,rx(u)+d-.6,y-1,FZ+.002).rotation.z=-.5}};
 if(one){const yo=aes?1634:952,yi=yo+88,L=aes?244:287,Rr=aes?1422:1467,T0=aes?1596:914,Mi=aes?1682:1000,Bo=aes?1767:1085;
  frame(L,T0,Rr,Bo);ln(L,Mi,Rr,Mi);ln(L+22,T0,L+22,Bo);for(const [s,v] of aes?[['AES OUT',1639],['AES IN',1724]]:[['SDI OUT',958],['SDI IN',1044]])lab(s,L+11,v,2.8).rotation.z=Math.PI/2;
  for(let i=0;i<16;i++)for(const [w,v] of [['out',yo],['in',yi]]){const u=(aes?305:348.5)+i*70.45;put(w+(aes?'a':''),bnc(),u,v);lab(i+1,u,v-30,2.2)}
  for(let i=0;i<8;i++)for(const v of [yo,yi])sc((aes?340.5:384)+i*140.8,v-17.5,2.4);
  const s0=aes?135:166;put('serial'+(aes?'a':''),ds(),s0,yo);lab(aes?'RS-232C':'SERIAL',s0,yo-30);put('alarm',ds(),s0,yi);lab('ALARM',s0,yi-30);
  const r0=aes?1472:1511,ry0=aes?1640:958;for(const v of [ry0,ry0+74])put('ref',big(),r0,v);lab('REF IN',r0,ry0-38);at(R,k.cyl(M(1.1),.004,HOLE),rx(r0-25),ry(ry0+37),FZ+.002);sc(r0+31,ry0+37,2.8);
  if(aes){put('pclan',pcj(),1569,1697);lab('PC-LAN',1569,1643);put('mfrlan',rjs(1.05),1673,1696);lab('MFR-LAN',1673,1630);frame(1640,1598,1750,1620);lab('SER. NO.',1695,1610,2.6);at(R,k.cyl(M(2.4),.004,HOLE),rx(1750),ry(1684),FZ+.002);gr(1754,1762)}
  else{put('mfrlan',rjs(1.05),1604,1036);lab('MFR-LAN',1604,991);put('pclan',pcj(),1701,1019);lab('PC-LAN',1701,968);frame(1750,971,1772,1081);lab('SER. NO.',1761,1026,2.6).rotation.z=Math.PI/2;gr(1709,944)}
  {const g=grp(R,rx(aes?1734:1746),ry(aes?1739:936),FZ);screw(g,0,0,4);k.part('gnd',g,{zoom:3.6})}
  const q=inlet(1);q.scale.set(1.16,1.28,1.1);put('ac1',q,aes?1820:1839,aes?1682:1000,5);lab('AC100-240V 50/60Hz IN',aes?1881:1778,aes?1682:1000,2.3).rotation.z=Math.PI/2}
 else{const y0=C[1]-385,V=[53,141,229,317].map(v=>y0+v),cols=[64,137,207.5,280.5,351,423.5,494,566.5],co=[899,972,1042,1115,1185,1258,1328,1401],nI=id=='m1616r'?4:8,nO=/3232/.test(id)?8:4;
  const blk=(w,cc,n,s,wide)=>{const a=cc[0]-28,b=wide?cc[7]+33:cc[n-1]+33;frame(a,y0+18,b,y0+375);ln(a,y0+357,b,y0+357);lab(s,(a+b)/2,y0+366,2.8);for(let i=0;i<n;i++)V.forEach((v,j)=>{put(w,bnc(),cc[i],v,4.4);lab(i*4+j+1,cc[i]-24,v-27,1.9);if(i%2==0)sc(cc[i]+36,v,2.5)})};
  blk('in',cols,nI,'SDI IN');blk('out',co,nO,'SDI OUT',id=='m3216rps');
  if(id=='m3216rps'){const g=grp(R,rx(1286.5),ry(y0+185),FZ);g.add(k.rbox(M(64),M(75),M(1.2),M(1.4),TOP()));at(g,k.rbox(M(64.8),M(75.8),.004,M(1.6),matte('#22262a')),0,0,-.001);for(const u of [-66,77])for(const v of [-132,132])screw(g,u/G4,v/G4,2.6,M(1.2));k.part('cover',g,{zoom:6})}
  for(const u of [697,769])put('ref',bnc(),u,V[0]);lab('REF IN',735,y0+21,2.8);sc(732,V[0],2.5);ln(696,y0+93,768,y0+93);ln(696,y0+80,696,y0+93);ln(768,y0+80,768,y0+93);
  put('alarm',ds(),1576,y0+53);lab('ALARM',1576,y0+23,2.4);put('serial',ds(),1662,y0+214);lab('SERIAL',1662,y0+183,2.4);
  lab('MFR-LAN (CPU 2)',1632,y0+87,1.75);const bl=grp(R,rx(1632),ry(y0+136),FZ);bl.add(k.box(M(15.6),M(12.6),M(.7),TOP()));at(bl,k.box(M(16.2),M(13.2),.004,matte('#22262a')),0,0,.001);at(bl,k.box(M(4.6),M(2.4),M(.7),TOP()),0,7.4,0);k.part('blank',bl,{zoom:4});k.extra('cpu2',bl,1);k.extra('cpu2',put('mfrlan2',rjs(1.05),1632,y0+134));
  put('mfrlan',rjs(1.05),1632,y0+325);lab('MFR-LAN (CPU 1)',1632,y0+280,1.75);tab(1632,y0+290);at(R,k.cyl(M(1.2),.004,HOLE),rx(1696),ry(y0+93),FZ+.002);put('pclan',pcj(),1724,y0+309);lab('PC-LAN',1724,y0+258,2.4);
  lab('TO RS',1721,y0+17,2.4);{const g=grp(R,rx(1721),ry(y0+92),FZ);for(const d of [37,-37]){at(g,k.ring(M(6.9),M(6.5),.004,matte('#22262a')),0,d/G4,.002);at(g,k.cyl(M(6.5),M(.5),TOP()),0,d/G4,0)}k.part('tors',g,{zoom:4})}
  for(const [u,v,r] of [[1555,121,2.6],[1555,247,3],[1555,296,2.6],[1659,261,2.6],[1751,93,3]])sc(u,y0+v,r);{const g=grp(R,rx(1761),ry(y0+192),FZ);screw(g,0,0,4);k.part('gnd',g,{zoom:3.6})}gr(1733,y0+190);frame(1601,y0+355,1711,y0+377);lab('SER. NO.',1656,y0+366,2.6);
  for(const [i,v] of [[1,97],[2,286]]){const q=inlet(1);q.scale.set(1.16,1.28,1.1);put('ac'+i,q,1840,y0+v,5);lab('AC100-240V 50/60Hz IN '+i,1778,y0+v,2.2).rotation.z=Math.PI/2}}
};
