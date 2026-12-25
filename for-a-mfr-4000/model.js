// FOR-A MFR-4000 routing switcher, MFR-GPI interface unit and MFR-TALM tally manager unit. Scale .018 units per mm.
// Places come from the drawings in the MFR-4000 operation manual (pages 11, 13, 20, 21, 25, 26, 31, 60 to 62), colors from FOR-A's product photos.
const MFR_BUILD=(k,id)=>{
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
 const hdmi=()=>{const hd=new T.Group;hd.add(k.plate([[-7.6,2.8],[7.6,2.8],[7.6,-.6],[5.6,-2.8],[-5.6,-2.8],[-7.6,-.6]].map(a=>a.map(M)),M(1.6),ST,.004));k.put(hd,k.plate([[-6.7,2],[6.7,2],[6.7,-.4],[5,-2],[-5,-2],[-6.7,-.4]].map(a=>a.map(M)),M(.2),HOLE,0),0,0,M(1.5));k.put(hd,k.box(M(10),M(.8),M(.4),'#2a2c2e'),0,M(.6),M(1.8));return hd};
 const usba=(c='#e8e8e8',w=13.4,h=5.8)=>{const g=new T.Group;g.add(k.frame(M(w),M(h),M(1.2),M(.6),M(.4),ST));g.add(k.box(M(w-1),M(h-1),M(.3),HOLE));k.put(g,k.box(M(w-3),M(1.8),M(.8),c),0,M(.9),M(.3));return g};
 const glow=(m,hex,i=.9)=>{m.material.emissive.set(hex||'#000000').convertSRGBToLinear();m.material.emissiveIntensity=i};
 const led=(p,pid,x,y,on,off,r=1.6,z=4.5,f)=>{const g=grp(p,x,y);g.add(k.ring(M(r+.8),M(r),M(.8),matte('#2b2d31')));const m=k.cyl(M(r),M(1),off);g.add(m);if(pid)k.part(pid,g,{zoom:z});k.screens.push(s=>glow(m,f(s)?on:0));return g};
 const line=(p,x0,x1,y,s,h=2.2,c=LT)=>{const w=s?String(s).length*h*.24+2:0,m=(x0+x1)/2;for(const [a,b] of s?[[x0,m-w],[m+w,x1]]:[[x0,x1]])if(b>a)at(p,k.box(M(b-a),M(.4),.004,c),(a+b)/2,y,.004);if(s)tx(p,s,m,y,h,{color:c})};
 const logo=(p,n,x,y,w,c='#9a9da3',z=.005)=>{const [src,pw,ph]=LOGO[n],t=new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false,visible:false});if(typeof Image!='undefined'){const im=new Image;im.onload=()=>{const e=document.createElement('canvas');e.width=pw;e.height=ph;e.getContext('2d').drawImage(im,0,0);const q=new T.CanvasTexture(e);for(const m of [o.material]){m.alphaMap=q;m.visible=true;m.needsUpdate=true}k.redraw&&k.redraw()};im.src=src}t.color.convertSRGBToLinear();const o=new T.Mesh(new T.PlaneGeometry(M(w),M(w*ph/pw)),t);o.userData.ink=1;k.put(p,o,M(x),M(y),z);return o};

 const hexes=(x0,x1,y0,y1,r)=>{const o=[],s=r*1.9,v=s*.87;for(let y=y0,j=0;y<=y1;y+=v,j++)for(let x=x0+(j%2?s/2:0);x<=x1;x+=s)o.push([x,y]);return o};
 const DARK=()=>matte('#141216'),GAL=()=>k.mat('#7d8285',{metalness:.35,roughness:.5}),LAV=()=>k.mat('#4d4f5c',{metalness:.3,roughness:.5});
 // a ring of light around nothing: small DC socket with a lock
 const dc=()=>{const g=new T.Group;g.add(k.ring(M(4.2),M(2.6),M(5),ST));g.add(k.cyl(M(2.6),M(.6),HOLE));k.put(g,k.cyl(M(.8),M(4),ST),0,0,0);return g};
 if(id=='mu'){
 /* ------------------------------------------------ MFR-4000: 430 wide (482 with ears), 265 high, 400 deep */
 const H=265,W=430,zr=-200,zf=186,P=M(1),SV=()=>k.mat('#8a8c92',{metalness:.35,roughness:.42}),B=new T.Group;k.scene.add(B);
 // case: closed at the back, open at the front, so the inside shows without the front panel
 {const c=SV(),L=zf-zr,zz=(zf+zr)/2;k.put(B,k.box(M(W),M(2),M(L),c),0,M(H-1),M(zz));k.put(B,k.box(M(W),M(2),M(L),c),0,M(1),M(zz));for(const s of [-1,1])k.put(B,k.box(M(2),M(H),M(L),c),s*M(W/2-1),M(H/2),M(zz));k.put(B,k.box(M(W),M(H),M(2),c),0,M(H/2),M(zr+1));k.put(B,k.box(M(W-4),M(H-4),M(4),matte('#0b0c0d')),0,M(H/2),M(20));
  k.part('case',B,{zoom:20,az:-30,el:30,at:[0,M(H),0]})}
 for(const s of [-1,1]){const f=k.face(B,s<0?'front':'rear',s*M(W/2),0,0);for(const [z,y] of [[-150,40],[-150,225],[0,40],[0,225],[120,60],[120,205]])screw(f,(s<0?1:-1)*z,y,2)}
 // rack ears with four slots each
 for(const s of [-1,1]){const g=grp(null,s*228,0,M(zf)),f=k.shape([[-13,0],[13,0],[13,H],[-13,H]].map(a=>a.map(M)));for(const y of [227,170,94,37]){const e=new T.Path;e.absellipse(M(s*5),M(y),M(6),M(3.4),0,Math.PI*2);f.holes.push(e)}g.add(k.ext(f,M(4),matte('#17181a'),.004));k.part('ears',g,{zoom:7,az:s*25,el:8,at:[0,M(H/2),0]})}
 const F=k.face(null,'left',0,0,M(zf)),fx=p=>(p-627)/1.954,fy=p=>H-(p-166)/1.954,ix=p=>(p-558.5)/2.185,iy=p=>132.5+(308-p)/2.185;
 // ---- inside
 const I=k.group(F,0,0,-M(26)),IN=()=>k.mat('#6b7073',{metalness:.4,roughness:.5}),bx=(p,x0,x1,y0,y1,d,m,z=0,r=0)=>{const o=r?k.rbox(M(x1-x0),M(Math.abs(y1-y0)),M(d),M(r),m,.004):k.box(M(x1-x0),M(Math.abs(y1-y0)),M(d),m);return at(p,o,(x0+x1)/2,(y0+y1)/2,M(z)+(r?0:M(d/2)))};
 bx(I,-212,212,3,262,2,matte('#0d0e0f'),-60);
 // CPU cards
 [[1,86,128],[2,43,85]].forEach(([n,a,b])=>{const g=grp(I,ix(258),iy((a+b)/2)),w=ix(405)-ix(108);const c=k.box(M(w-14),M(1.8),M(60),matte('#143524'));k.put(g,c,-M(6),-M(5),-M(30));k.put(g,k.box(M(w-26),M(7.5),M(3),IN()),-M(8),M(2),M(1.5));k.put(g,k.box(M(9),M(15),M(3),IN()),M(w/2-7),0,M(1.5));screw(k.group(g,M(w/2-7),M(3),M(3)),0,0,2.4);const l=grp(g,-w/2+6,-1);k.put(l,k.cyl(M(1.4),M(2),'#1d2a20'),0,0,M(2));k.screens.push(s=>glow(l.children[0],(s?.cpu||1)==n?'#39d84a':0));k.part('cpu',g,{zoom:7,at:[0,0,0]})});
 // matrix board and the back plane above the cards
 {const g=grp(I,(ix(425)+ix(1005))/2,iy(82));const w=ix(1005)-ix(425);g.add(k.box(M(w),M(3),M(10),IN()));k.put(g,k.box(M(w),M(2),M(60),matte('#143524')),0,-M(13),-M(28));for(const [a,b] of [[425,617],[808,998]])k.put(g,k.box(M(ix(b)-ix(a)),M(10.5),M(4),matte('#202326')),M((ix(a)+ix(b))/2-(ix(425)+ix(1005))/2),0,M(6));k.put(g,k.box(M(18),M(13),M(6),matte('#2a2e33')),M(ix(657)-(ix(425)+ix(1005))/2),0,M(2));k.part('matrix',g,{zoom:8})}
 // 16 card slots, seen from the front: outputs 8 to 1 on the left, inputs 8 to 1 on the right
 for(let i=0;i<16;i++){const x=ix(303+44.2*(i+.5)),out=i<8,n=out?8-i:16-i,g=grp(I,x,iy(351)),h=iy(132)-iy(570);g.add(k.box(M(1.8),M(h),M(50),matte('#143524')));g.children[0].position.z=-M(27);
  const e=k.shape([[-9,h/2],[7,h/2],[7,h/2-46],[2,h/2-50],[2,-h/2+47],[7,-h/2+43],[7,-h/2],[-9,-h/2]].map(a=>a.map(M)));k.put(g,k.ext(e,M(3),IN(),.004),0,0,-M(1));k.put(g,k.box(M(1),M(22),M(.6),HOLE),-M(2),M(h/2-38),M(2.2));k.part(out?'cardo':'cardi',g,{zoom:8});}
 {const g=grp(I,(ix(302)+ix(1024))/2,iy(490),M(6));g.add(k.box(M(ix(1024)-ix(302)),M(17.6),M(2.4),IN()));const t=grp(g,ix(287)-(ix(302)+ix(1024))/2,0,M(-1));t.add(k.box(M(11),M(24),M(2),IN()));screw(t,0,0,2.7,M(1));k.part('stopper',g,{zoom:9})}
 // power supplies
 [[1,105,193],[2,202,291]].forEach(([n,a,b])=>{const g=grp(I,ix((a+b)/2),iy(378)),w=ix(b)-ix(a)-1,h=74;g.add(k.box(M(w),M(h),M(3),IN()));const q=grp(g,-1.5,0,M(1.6));q.add(k.rbox(M(31),M(67),M(.3),M(15),matte('#101112'),0));for(const r of [15.2,11.5,8])k.put(q,k.frame(M(r*2),M(r*2+36),M(.8),M(1.2),M(r),IN()),0,0,M(.3));k.put(q,k.box(M(33),M(11),M(6),matte('#17181a')),0,0,M(1));
  const xl=w/2-3.4;[['DC',6],['AC',-4]].forEach(([s,y])=>{const l=grp(g,xl-.4,y,M(1.6));const m=k.cyl(M(1.2),M(.8),'#1d2a20');l.add(m);k.screens.push(s=>glow(m,n==1||s?.ps2!==0?'#39d84a':0));tx(l,s,-4.4,0,2.2,{color:INK});k.part('psled',l,{zoom:4})});k.part(n==1?'ps1':'ps2',g,{zoom:6})});
 {const g=grp(I,ix(196),iy(470),M(3));g.add(k.box(M(50),M(13.7),M(2),IN()));screw(g,0,-7.2,2.6,M(1.4));k.part('fix',g,{zoom:5})}
 k.extra('cover',I,1);
 // display unit; the same display is seen through the front panel
 const D=k.group(F,0,0,-M(6));
 {const g=grp(F,ix(193),iy(210),-M(13));g.add(k.rbox(M(90),M(70),M(5),M(1),matte('#1d2023')));k.part('dunit',g,{zoom:5})}
 {const g=grp(D,-164.6,182);g.add(k.rbox(M(84),M(35),M(2),M(1),matte('#0a0b0c')));const sc=k.screen(M(79.5),M(30.4),960,(c,w,h,s)=>MFR_LCD(c,w,h,s));k.put(g,sc,0,0,M(2)+.004);k.part('lcd',g,{zoom:4.6})}
 [[114,'-',0],[136,'-',0],[158,'STATUS','status'],[226,'CANCEL','cancel']].forEach(([x,s,pid])=>{const g=grp(D,ix(x),iy(257),-M(1));g.add(k.rbox(M(8.4),M(8.4),M(3.4),M(.8),matte(pid?'#7a7d7c':'#3a3d3f')));if(pid){const m=g.children[0];k.screens.push(q=>glow(m,q?.[pid]?'#e8b020':0,.6));k.part(pid,g,{press:1,zoom:4});tx(D,s,ix(x),iy(272),2.2)}else k.part('nobtn',g,{zoom:4})});
 {const g=grp(D,ix(260),iy(265),-M(6));g.add(k.cyl(M(6),M(1),ST));k.put(g,k.knob(M(4.6),M(9)),0,0,M(1));k.part('control',g,{turn:.6,zoom:4});tx(D,'CONTROL',ix(262),iy(284),2.2)}
 // status lights: on the display unit, behind the holes of the front panel
 [[280,'pwr','POWER'],[342,'cpu1','CPU1'],[360,'cpu2','CPU2']].forEach(([x,n,s])=>{const g=grp(D,fx(x),fy(280),M(2));g.add(k.ring(M(2.9),M(2),M(1.2),'#8d9093'));const m=k.cyl(M(2),M(1),'#1b2a1d');g.add(m);k.screens.push(q=>glow(m,n=='pwr'?'#39d84a':(q?.cpu||1)==(n=='cpu1'?1:2)?'#39d84a':0));k.part('led-'+n,g,{zoom:4})});
 {const g=grp(D,ix(192),iy(154));g.add(k.box(M(5),M(4.4),M(2),matte('#2c4f86')));k.put(g,k.box(M(1.4),M(2.4),M(.4),'#eee'),0,0,M(1.2));k.part('dip',g,{zoom:4})}
 // power switches
 [[1,-183],[2,-148.5]].forEach(([n,x])=>{const g=grp(F,x,39,-M(5));g.add(rocker(21.5,29));k.part('sw'+n,g,{zoom:5})});
 {const g=grp(F,(-183-148.5)/2,39,-M(9));g.add(k.box(M(76),M(44),M(4),IN()));k.part('dunit',g)}
 // ---- front panel, comes off as one piece
 {const g=k.group(F,0,0,0),bl=matte('#191a1c'),sh=k.shape([[-214,1],[214,1],[214,264],[-214,264]].map(a=>a.map(M))),hole=(x,y,w,h)=>{const p=new T.Path;p.moveTo(M(x-w/2),M(y-h/2));p.lineTo(M(x+w/2),M(y-h/2));p.lineTo(M(x+w/2),M(y+h/2));p.lineTo(M(x-w/2),M(y+h/2));p.closePath();sh.holes.push(p)};
  hole(-183,39,24,32);hole(-148.5,39,24,32);
  {const e=new T.Path;e.absellipse(M(fx(304)),M(fy(326)),M(44),M(38.5),0,Math.PI*2);sh.holes.push(e)}
  g.add(k.ext(sh,M(3),bl,.004));
  // light oval with the window of the display and three lamp holes
  const o=k.shape(Array.from({length:72},(_,i)=>[M(45.5)*Math.cos(i/36*Math.PI),M(40)*Math.sin(i/36*Math.PI)]));{const p=new T.Path,X0=M(-164.6-39.8-fx(304)),X1=M(-164.6+39.8-fx(304)),Y0=M(182-15.2-fy(326)),Y1=M(182+15.2-fy(326));p.moveTo(X0,Y0);p.lineTo(X1,Y0);p.lineTo(X1,Y1);p.lineTo(X0,Y1);p.closePath();o.holes.push(p);for(const x of [280,342,360]){const c=new T.Path;c.absarc(M(fx(x)-fx(304)),M(fy(280)-fy(326)),M(3),0,Math.PI*2);o.holes.push(c)}}
  const ov=grp(g,fx(304),fy(326),M(3)-.01);ov.add(k.ext(o,M(1.5),k.mat('#8f9296',{metalness:.25,roughness:.5}),.004));for(const [x,s] of [[280,'POWER'],[341,'CPU1'],[361,'CPU2']])tx(ov,s,fx(x)-fx(304),fy(270)-fy(326),1.6,{color:INK,z:M(1.5)+.006});
  const G=k.group(g,0,0,M(3)+.002);
  // square air openings: 6 by 5 left, and right behind the cover
  const mesh=[],sq=(x,y)=>{at(G,k.rbox(M(12),M(12),.004,M(1.6),matte('#0b0c0d'),0),x,y,0);for(let a=0;a<5;a++)for(let b=0;b<(a%2?4:5);b++)mesh.push([x-4.6+b*2.3+(a%2?1.15:0),y+4.4-a*2.2])};
  for(let j=0;j<5;j++)for(let i=0;i<6;i++)sq(fx(243+27*i),fy(437+27*j));for(let j=0;j<5;j++)for(let i=0;i<3;i++)sq(fx(944+27*i),fy(527+27*j));const mv=new T.Group;const hm=holes(mv,mesh,.95,'#000000',6);hm.position.z=.008;G.add(mv);k.part('vent',mv,{zoom:7,at:[M(-161),M(70),0]});
  for(const [n,x] of [[1,-183],[2,-148.5]]){tx(G,'POWER '+n,x,58.5,2.3);tx(G,'ON',x+16,49,2.1);tx(G,'OFF',x+16.4,30,2.1)}
  k.part('front',g,{zoom:17,az:14,el:8,at:[0,M(H/2),0]});
  // the big cover plate
  const C=k.group(g,0,0,M(3)),pts=[[393,178],[1016,178],[1016,227],[923,319],[923,532],[1016,625],[1016,672],[393,672]].map(([x,y])=>[M(fx(x)),M(fy(y))]);C.add(k.plate(pts,M(9),k.mat('#484a4d',{metalness:.55,roughness:.42}),.02));
  const S1=k.group(C,0,0,M(9)+.003);logo(S1,'fora',fx(430),fy(200),23,'#c8cacd');tx(S1,'MFR-4000',fx(985),fy(196),3.4,{w:700,color:'#a4a7ab'});tx(S1,'ROUTING SWITCHER',fx(975),fy(205),2.1,{color:'#a4a7ab'});{const t=tx(S1,'MFR',fx(808),fy(598),39,{w:700,color:'#a9acaf'});t.geometry=t.geometry.clone();t.geometry.computeBoundingBox();t.scale.x=M(150)/(t.geometry.boundingBox.max.x*2)}
  // swoosh lines: one that grows thinner to the top right, five arcs on the left
  const strip=(a,b,m)=>{const v=[];for(let i=0;i<a.length-1;i++){const [p,q,r,s]=[a[i],a[i+1],b[i],b[i+1]].map(([x,y])=>[M(fx(x)),M(fy(y)),0]);v.push(...p,...r,...q,...q,...r,...s)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();const o=new T.Mesh(ge,new T.MeshBasicMaterial({color:m,side:T.DoubleSide}));o.userData.ink=1;S1.add(o)},bz=(p0,p1,p2,n=26)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(j=>u*u*p0[j]+2*u*t*p1[j]+t*t*p2[j])});
  for(const d of [0,5,10])strip(bz([508-d*.2,668],[640+d*.3,400-d],[925,216]),bz([511-d*.2,668],[643.5+d*.3,401.5-d],[925,216.6]),'#c4c7ca');
  for(let i=0;i<5;i++){const e=[506-i*4,668],c=[498-i*5,480+i*18],s=[394,360+i*20];strip(bz(e,c,s),bz([e[0]+2.2,e[1]],[c[0]+2.4,c[1]-1.6],[s[0],s[1]-2.6]),'#a9acaf')}
  k.part('front',C,{zoom:17,az:14,el:8,at:[0,M(H/2),0]});
  // four clamps with the fixing screws
  for(const s of [-1,1])for(const y of [H-10.5,10.5]){const c=grp(g,s*221,y,M(3));c.add(k.rbox(M(38),M(20.5),M(4),M(1),k.mat('#a9acb0',{metalness:.5,roughness:.35}),.006));const t=grp(c,s*8,0,M(4));t.add(k.cyl(M(6),M(7),ST));k.put(t,k.box(M(11),M(1.5),M(.3),INK),0,0,M(7));k.part('clamp',c,{zoom:5.5,az:s*20,el:10})}
  k.extra('cover',g)}
 // ---- rear
 const R=k.face(null,'right',0,0,M(zr)),rx=p=>(p-531)/2.302,ry=p=>(644-p)/2.302-.5,K={color:INK},p=(i,o,x,y,z=5,d=1)=>{const g=grp(R,rx(x),ry(y),M(d));g.add(o);k.part(i,g,{zoom:z});return g},lab=(s,x,y,h=2.2,o={})=>tx(R,s,rx(x),ry(y),h,{...K,z:M(1.2)+.005,...o}),plate=(a,b,c,d,z,m)=>at(R,k.box(M((b-a)/2.302),M((d-c)/2.302),M(z),m||SV()),rx((a+b)/2),ry((c+d)/2),M(z/2));
 // control section
 plate(718,1020,34,262,1.1);
 [[2,55],[1,103]].forEach(([n,y])=>{const m=rj(),q=rj();p('mlan'+n,m,917,y,4.4);p('plan'+n,q,972,y,4.4);lab('MFR-LAN',917,y+21,1.7);lab('PC-LAN',972,y+21,1.7);lab('CPU'+n,888,y,2.3).rotation.z=Math.PI/2;const l=grp(R,rx(944),ry(y-9),M(1.1));l.add(k.cyl(M(1.3),M(.6),'#1d2a20'));k.part('rled',l,{zoom:4})});
 p('alarmc',dsub(17.5,9.4,9),945,148,4.6);lab('ALARM',945,131,2.1);p('serial',dsub(17.5,9.4,9),862,187,4.6);lab('SERIAL',862,142,2.1);lab('232C',845,155,2);lab('422',877,155,2);{const g=new T.Group;g.add(k.box(M(6.4),M(3.4),M(1),HOLE));k.put(g,k.box(M(2.8),M(2.6),M(1.8),'#e8e8e8'),M(1.6),0,M(.6));p('sersw',g,862,155,4)}
 for(const x of [926,963])p('ref',bnc(),x,189,4.6);lab('REF IN',944,170,2.1);
 at(R,k.box(M(57),M(15),.01,'#e4e6e6'),rx(793.5),ry(83.5),M(1.1)+.006);
 for(const [x,y] of [[872,77],[872,115],[731,120],[1007,120],[731,218],[1007,232],[1013,68],[47,80],[47,218]])screw(R,rx(x),ry(y),2.4,M(1.1));
 // fans
 {plate(78,716,67,212,6,SV());for(const [a,b] of [[82,104],[398,420],[690,712]])for(const y of [53,224])screw(R,rx((a+b)/2),ry(y),2.4,M(1));[172,322,472,622].forEach((x,i)=>{const g=grp(R,rx(x),ry(138),M(6));const hs=[];for(let j=0;j<11;j++)for(let q=0;q<(j%2?5:5);q++)hs.push([-23.5+q*11.2+(j%2?5.6:0)-1,26-j*5.2]);g.add(k.box(M(1),M(1),M(.1),SV()));holes(g,hs,3,HOLE,6).position.z=.006;const f=k.group(g,0,0,.004);k.part('fan',g,{zoom:7});tx(R,'FAN'+(4-i),rx(x),-99,2)});}
 // cards
 const strip2=(a,b,s,hat)=>{plate(a,b,242,257,1.2,'#dfe2e2');const m=(rx(a)+rx(b))/2;tx(R,s,m,ry(245.5),2.4,{...K,z:M(1.3)+.005});if(hat)for(let x=a+4;x<b;x+=9)if(Math.abs(x-(a+b)/2)>34){const q=k.box(M(.3),M(3.4),.003,'#555');q.rotation.z=-.8;at(R,q,rx(x),ry(245.5),M(1.2)+.004)}};strip2(58,420,'INPUT');strip2(432,796,'OUTPUT',1);
 for(let i=0;i<16;i++){const x0=(i<8?65+46.8*i:440+46.8*(i-8)),io=i<8?'in':'out';const c=grp(R,rx(x0+9),ry(441));c.add(k.box(M(19.6),M((614-267)/2.302),M(1.2),SV()));c.children[0].position.z=M(.6);k.part(io+'card',c,{zoom:7});tx(R,i%8+1,rx(x0+9),ry(253.5),2.1,{...K,z:M(1.3)+.005});for(let r=0;r<9;r++){const y=280+37.5*r;p(io,bnc(),x0,y,4.6,1.2);lab(r+1,x0+16,y-9,2.1);screw(R,rx(x0+15),ry(y+13.5),1.9,M(1.2))}}
 for(const x of [59,235,412,433,610,787])screw(R,rx(x),ry(632),2.4,0);for(const x of [72,222,384,438,630,813])screw(R,rx(x),ry(x==813?256:228),2.4,0);
 // power inlets
 plate(802,1022,266,641,1.4);{const g=grp(R,rx(908),ry(409),M(1.4));const hs=[];for(let j=0;j<11;j++)for(let q=0;q<(j%2?11:12)*.5*2;q++)hs.push([-34+q*6.3+(j%2?3.1:0),30-j*6]);holes(g,hs,3,HOLE,6);k.part('psvent',g,{zoom:7})}
 [['2',872],['1',974]].forEach(([n,x])=>{const c=inlet(1);p('ac'+n,c,x,568,4.8,1.4);lab(n,x-22,515,3);lab('AC100-240V 50/60Hz IN',x+34,568,2).rotation.z=-Math.PI/2});p('gnd',screw(new T.Group,0,0,4),921,609,4.4,1.4);for(const [x,y] of [[814,291],[1006,291],[814,469],[1006,469],[814,617],[1006,617],[880,316],[977,316],[880,502],[977,502]])screw(R,rx(x),ry(y),2.4,M(1.4));
 // handles on both sides, folded down
 for(const s of [-1,1]){const f=k.face(null,s<0?'front':'rear',s*M(W/2),0,M(-120)),g=grp(f,0,0);k.put(g,k.box(M(44),M(9),M(4),ST),0,M(184),M(2));const l=k.cable([[M(-52),M(180),M(6)],[M(-52),M(150),M(7)],[M(-44),M(139),M(8)],[M(44),M(139),M(8)],[M(52),M(150),M(7)],[M(52),M(180),M(6)]],M(3),matte('#2a2c2e'));g.add(l);for(const x of [-52,52])k.put(g,k.box(M(12),M(12),M(8),ST),M(x),M(182),M(4));k.part('handle',g,{zoom:7,az:s*(s<0?78:78),el:6,at:[0,M(160),0]})}
 }else if(id=='gpi'){
 /* ------------------------------------------------ MFR-GPI: 430 x 44 x 110 */
 const H=44,W=430,DD=110,B=new T.Group;k.scene.add(B);k.put(B,k.box(M(W),M(H),M(DD-6),LAV()),0,M(H/2),-M(3));k.part('case',B,{zoom:14,az:-25,el:35,at:[0,M(H),0]});
 for(const s of [-1,1]){const f=k.face(B,s<0?'front':'rear',s*M(W/2),0,0),q=[];for(const a of [-40,-22])for(let j=0;j<7;j++)q.push([(s<0?1:-1)*a,9+j*4.2,13,1.6]);k.part('vent',quads(f,q,HOLE,.004),{zoom:5,az:s*75,el:8,at:[M((s<0?1:-1)*-31),M(22),0]});for(const [z,y] of [[8,34],[8,10],[30,34],[30,10]])screw(f,(s<0?1:-1)*z,y,2)}
 const F=k.face(null,'left',0,0,M(DD/2-6)),fx=p=>(p-383.5)/1.472,fy=p=>(122-p)/1.472;{const f=k.group(F,0,0,0);k.put(f,k.rbox(M(W),M(H),M(6),M(.8),matte('#1a1318'),.01),0,M(H/2),0);k.part('front',f,{zoom:10,az:10,el:8,at:[0,M(H/2),0]})}
 const f=k.group(F,0,0,M(6)+.002),TT={color:'#c9c6cb'};logo(f,'fora',fx(102),fy(69),27,'#c9c6cb');tx(f,'GPI UNIT',fx(634),fy(64),2.1,TT);tx(f,'MFR-GPI',fx(662),fy(63),3.3,{...TT,w:600});
 const L=[['POWER',96,'lpwr',2.2],['BUSY',112,'lbusy',2.2],['GPI',129,'lgpi',1.6],['1',138,'lser',1.6],['2',147,'lser',1.6],['3',156,'lser',1.6],['4',165,'lser',1.6]];L.forEach(([s,x,i,r])=>{led(f,i,fx(x),fy(104),'#a8f020','#20241a',r,4,()=>i!='lbusy');tx(f,s,fx(x),fy(98),1.9,TT)});line(f,fx(136),fx(167),fy(93),'SERIAL',1.9,'#c9c6cb');{const g=grp(f,fx(181),fy(105));g.add(k.ring(M(1.6),M(1),M(.4),'#55505a'));g.add(k.cyl(M(1),.004,HOLE));k.part('reset',g,{zoom:4});tx(f,'RESET',fx(181),fy(98),1.9,TT)}
 const R=k.face(null,'right',0,0,-M(DD/2)),rx=p=>(p-1228)/1.465,ry=p=>(109.5-p)/1.465,K={color:INK},p=(i,o,x,y,z=4.6)=>{const g=grp(R,rx(x),ry(y),M(.4));g.add(o);k.part(i,g,{zoom:z});return g},lab=(s,x,y,h=2)=>tx(R,s,rx(x),ry(y),h,K);
 p('service',dsub(17.5,9.4,9),951,65);lab('SERVICE',953,53.5);[1007,1064,1121,1178].forEach((x,i)=>{p('serials',dsub(17.5,9.4,9),x,65);lab(i+1,x,53.5)});line(R,rx(1020),rx(1168),ry(53.5),'SERIAL',2,INK);
 {const g=p('mlan',rj(),961,91);lab('MFR-LAN',959,104.5)}[1036,1149,1262,1375].forEach((x,i)=>{p('gpi',dsub(56,9.4,37),x,91,5.4);lab('GPI '+(i+1),x,104.5)});
 at(R,k.box(M(56),M(13.6),.006,'#e4e6e6'),rx(1272),ry(65),.004);[[2,1462],[1,1493]].forEach(([n,x])=>p('dcin',dc(),x,90,4));lab('2  - DC12V IN -  1',1477,104.5);
 {const g=grp(R,rx(1522),ry(91),0);for(const [x,s] of [[-5,'⊖'],[0,'⊙'],[5,'⊕']])tx(g,s,x,0,2.6,K)}for(const x of [1455,1470,1485,1500]){const h=k.cyl(M(1),M(.2),HOLE);k.put(R,h,M(rx(x)),M(ry(64)),.002)}for(const [x,y] of [[1222,54],[1537,53],[920,103],[1534,103]])screw(R,rx(x),ry(y),2.2);
 // rack brackets, 480 mm over both
 for(const s of [-1,1]){const g=new T.Group;k.scene.add(g);const w=25,sh=k.shape([[-w/2,0],[w/2,0],[w/2,H],[-w/2,H]].map(a=>a.map(M)));for(const y of [6,38]){const e=new T.Path;e.absellipse(M(s*3.5),M(y),M(5.5),M(3.3),0,Math.PI*2);sh.holes.push(e)}const m=matte('#1a1318');k.put(g,k.ext(sh,M(2.5),m,.004),s*M(227.5),0,M(DD/2-2.5));k.put(g,k.box(M(2),M(H),M(32),m),s*M(216.2),M(H/2),M(DD/2-16));k.extra('ears',g);k.part('ears',g,{zoom:5,az:s*28,el:12,at:[s*M(228),M(H/2),M(DD/2)]})}
 }else{
 /* ------------------------------------------------ MFR-TALM: 212 x 44 (feet below) x 161 */
 const H=44,W=212,DD=161,B=new T.Group;k.scene.add(B);k.put(B,k.box(M(W),M(H),M(DD-5),LAV()),0,M(H/2),-M(2.5));k.part('case',B,{zoom:11,az:-25,el:35,at:[0,M(H),0]});
 for(const s of [-1,1]){const f=k.face(B,s<0?'front':'rear',s*M(W/2),0,0),q=[];for(const a of [-58,-40])for(let j=0;j<7;j++)q.push([(s<0?1:-1)*a,9+j*4.2,13,1.6]);if(s<0)for(const a of [32,50])for(let j=0;j<7;j++)q.push([a,9+j*4.2,13,1.6]);k.part('vent',quads(f,q,HOLE,.004),{zoom:5,az:s*75,el:8,at:[M((s<0?1:-1)*-49),M(22),0]});for(const [z,y] of [[66,34],[66,10],[10,34],[10,10]])screw(f,(s<0?1:-1)*z,y,2.2)}
 for(const x of [-84.8,84.8])for(const z of [-60,58]){const f=k.face(B,'bottom',M(x),0,M(z));f.add(k.cyl(M(8),M(3.6),'#121314',{top:M(7)}))}
 const F=k.face(null,'left',0,0,M(DD/2-5)),fx=p=>(p-369)/2.443,fy=p=>(520-p)/2.443;{const f=k.group(F,0,0,0);k.put(f,k.rbox(M(W),M(H),M(5),M(.8),matte('#1a1318'),.01),0,M(H/2),0);k.part('front',f,{zoom:7,az:10,el:8,at:[0,M(H/2),0]})}
 const f=k.group(F,0,0,M(5)+.002),TT={color:'#c9c6cb'};logo(f,'fora',fx(161),fy(428),27,'#c9c6cb');tx(f,'MFR-TALM',fx(580),fy(424),3.6,{...TT,w:700});tx(f,'TALLY MANAGER UNIT',fx(572),fy(433),2.3,TT);
 [['POWER',251,'lpwr',2.4],['BUSY',281,'lbusy',2.4],['REF IN',312,'lref',2.4],['GPI',348,'lgpi',1.7],['1',374,'l422',1.7],['2',398,'l422',1.7],['3',422,'l422',1.7],['4',446,'l422',1.7]].forEach(([s,x,i,r])=>{led(f,i,fx(x),fy(486),'#a8f020','#20241a',r,4,()=>i!='lbusy');tx(f,s,fx(x),fy(s.length==1?472:458.5),2.4,TT)});line(f,fx(368),fx(452),fy(458.5),'RS-422',2.4,'#c9c6cb');{const g=grp(f,fx(485),fy(488));g.add(k.ring(M(1.9),M(1.1),M(.4),'#77727c'));g.add(k.cyl(M(1.1),.004,HOLE));k.part('reset',g,{zoom:4});tx(f,'RESET',fx(485),fy(458.5),2.4,TT)}
 {const h=[],g=new T.Group;f.add(g);for(let j=0;j<6;j++)for(let i=0;i<4;i++)h.push([87+i*4.2,27.5-j*4.2]);holes(g,h,1.6,'#000000',12);k.part('fvent',g,{zoom:4,at:[M(93),M(17),0]})}
 const R=k.face(null,'right',0,0,-M(DD/2)),rx=p=>(p-1189)/2.443,ry=p=>(507-p)/2.443,K={color:INK},p=(i,o,x,y,z=4.4,d=.4)=>{const g=grp(R,rx(x),ry(y),M(d));g.add(o);k.part(i,g,{zoom:z});return g},lab=(s,x,y,h=2.1)=>tx(R,s,rx(x),ry(y),h,{...K,z:M(1)+.004});
 at(R,k.box(M((1414-1042)/2.443),M(15.6),M(1),LAV()),rx(1228),ry(427),M(.5));[1088,1181,1274,1367].forEach((x,i)=>{p('rs422',dsub(17.5,9.4,9),x+13,427,4.4,1);lab(i+1,x-31,414)});lab('RS-422',1026,414);
 {const g=rj();g.scale.set(1.2,1.2,1);p('plan',g,1013,460)}lab('PC-LAN',1011,491);p('mlan',rj(),1064,466);lab('MFR-LAN',1062,491);p('ref',bnc(),1108,470);lab('REF IN',1107,491);p('gpi',dsub(56,9.4,37),1226,467,5);lab('GPI',1226,491);[[1,1342],[2,1397]].forEach(([n,x])=>{p('dcin',dc(),x,466,4);lab(n,x,451)});lab('DC12V IN',1366,452,1.9);lab('⊖⊙⊕',1368,461,2);at(R,k.box(M(25),M(4.6),.006,'#e4e6e6'),rx(1280),ry(497),.003);lab('SER. NO.',1280,496,1.7);
 for(const x of [1326,1358,1381,1413]){const h=k.cyl(M(1.4),M(.2),HOLE);k.put(R,h,M(rx(x)),M(ry(494)),.002)}
 }
};
