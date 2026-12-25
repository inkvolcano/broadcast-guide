// FOR-A MFR-6000 routing switcher, MFR-GPI interface unit and MFR-TALM tally manager unit. Scale .018 units per mm.
// Places come from the drawings in the MFR-6000 operation manual (pages 11, 14, 21, 22, 26, 27, 36, 67 to 73), colors from FOR-A's product photos.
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
 /* ------------------------------------------------ MFR-6000: 430 wide (480 with ears), 576 high, 400 deep */
 const H=576,W=430,zr=-200,zf=200,SV=()=>k.mat('#8a8c92',{metalness:.35,roughness:.42}),B=new T.Group;k.scene.add(B);
 // case: closed at the back, open at the front, so the inside shows without the front panel
 {const c=SV(),L=zf-zr;k.put(B,k.box(M(W),M(2),M(L),c),0,M(H-1),0);k.put(B,k.box(M(W),M(2),M(L),c),0,M(1),0);for(const s of [-1,1])k.put(B,k.box(M(2),M(H),M(L),c),s*M(W/2-1),M(H/2),0);k.put(B,k.box(M(W),M(H),M(2),c),0,M(H/2),M(zr+1));k.put(B,k.box(M(W-4),M(H-4),M(4),matte('#0b0c0d')),0,M(H/2),M(20));
  k.part('case',B,{zoom:30,az:-30,el:24,at:[0,M(H),0]})}
 // sides: screws, air holes, round covers and two folding handles
 for(const s of [-1,1]){const sg=s<0?1:-1,f=k.face(B,s<0?'front':'rear',s*M(W/2),0,0),X=v=>sg*(v-200),Y=v=>H-v;for(const [x,y] of [[30,6],[317,6],[353,24],[372,28],[355,64],[47,105],[220,123],[355,182],[47,283],[372,285],[355,387],[47,461],[220,447],[16,561],[355,506],[372,542]])screw(f,X(x),Y(y),2.2);
  const hs=[];for(const y0 of [18,310])for(let j=0;j<7;j++)for(let i=0;i<11;i++)hs.push([X(255+i*7+(j%2?3.5:0)),Y(y0+j*5)]);k.part('vent',(()=>{const g=new T.Group;f.add(g);holes(g,hs,2.6,HOLE,6);return g})(),{zoom:9,az:s*75,el:6,at:[M(X(290)),M(Y(35)),0]});
  for(const y of [94,129,164,406,440,475]){const c=grp(f,X(368),Y(y));c.add(k.cyl(M(13),M(.8),SV()));c.add(k.ring(M(13.4),M(12.9),M(.9),INK))}
  for(const x of [112.5,288.5]){const g=grp(f,X(x),Y(245.5));g.add(k.frame(M(111),M(73),M(2),M(1),M(4),ST));k.put(g,k.box(M(107),M(69),M(.6),matte('#3a3c40')),0,0,0);k.put(g,k.box(M(105),M(17),M(3),ST),0,M(24),0);g.add(k.cable([[M(-46),M(14),M(4)],[M(-46),M(-14),M(6)],[M(-36),M(-25),M(7)],[M(36),M(-25),M(7)],[M(46),M(-14),M(6)],[M(46),M(14),M(4)]],M(3.6),matte('#2a2c2e')));k.put(g,k.box(M(96),M(8),M(6),ST),0,M(14),M(3));for(const q of [-35,35])screw(g,q,24,2.8,M(3));k.part('handle',g,{zoom:9,az:s*75,el:6,at:[0,0,0]})}}
 // rack ears with four slots each
 for(const s of [-1,1]){const g=grp(null,s*228,0,M(zf)),f=k.shape([[-13,0],[13,0],[13,H],[-13,H]].map(a=>a.map(M)));for(const y of [538.5,392.5,183.5,37.5]){const e=new T.Path;e.absellipse(M(s*3.5),M(y),M(6),M(3.2),0,Math.PI*2);f.holes.push(e)}g.add(k.ext(f,M(4),matte('#17181a'),.004));k.part('ears',g,{zoom:9,az:s*25,el:8,at:[0,M(H/2),0]})}
 const F=k.face(null,'left',0,0,M(zf)),fx=p=>(p-773.5)/1.7646,fy=p=>H-(p-193)/1.7646,ix=p=>(p-578)/2.4,iy=p=>H-(p-8)/2.32;
 // ---- inside, after the photos on pages 36 and 69 to 73
 const I=k.group(F,0,0,-M(26)),IN=()=>k.mat('#6b7073',{metalness:.4,roughness:.5}),BG=()=>k.mat('#74766f',{metalness:.35,roughness:.5}),GRN=()=>matte('#143524'),bx=(p,x0,x1,y0,y1,d,m,z=0)=>at(p,k.box(M(Math.abs(x1-x0)),M(Math.abs(y1-y0)),M(d),m),(x0+x1)/2,(y0+y1)/2,M(z+d/2)),bi=(x0,x1,y0,y1,d,m,z)=>bx(I,ix(x0),ix(x1),iy(y0),iy(y1),d,m,z);
 bx(I,-212,212,3,H-3,2,matte('#0d0e0f'),-60);
 bi(90,102,20,1310,8,IN(),-8);bi(1052,1066,75,1310,8,IN(),-8);bi(236,255,165,1300,5,BG(),-6);bi(258,1045,152,164,6,IN(),-4);bi(258,1045,233,243,6,IN(),-4);bi(130,1030,730,739,6,IN(),-4);bi(110,1045,1300,1312,6,IN(),-4);bi(108,240,848,1016,3,BG(),-4);
 {const h=[];for(let i=0;i<34;i++)for(let j=0;j<2;j++)h.push([ix(290+i*22),iy(185+j*24)]);holes(I,h,3,'#24272a').position.z=-M(30)}
 // CPU cards, upright: CPU1 left, CPU2 right
 [[1,122],[2,170]].forEach(([n,x])=>{const g=grp(I,ix(x),iy(190));k.put(g,k.box(M(1.8),M(136),M(60),GRN()),M(4),0,-M(30));k.put(g,k.box(M(6),M(124),M(3),IN()),0,M(3),M(1.5));k.put(g,k.box(M(20),M(8),M(3),IN()),M(4),-M(65),M(1.5));k.put(g,k.box(M(18),M(5),M(2),IN()),M(4),M(68),M(1));screw(grp(g,10,-65,M(3)),0,0,2.6);k.put(g,k.box(M(5),M(9),M(3),'#c8c4b4'),M(8),-M(14),M(-1));const l=grp(g,6,-50);k.put(l,k.cyl(M(1.4),M(2),'#1d2a20'),0,0,M(1));k.screens.push(s=>glow(l.children[0],(s?.cpu||1)==n?'#39d84a':0));k.part('cpu',g,{zoom:7,at:[0,0,0]})});
 // matrix board, lying between the two rows
 {const g=grp(I,ix(580),iy(790));g.add(k.box(M(374),M(4),M(8),IN()));g.children[0].position.y=-M(14);k.put(g,k.box(M(372),M(2),M(60),GRN()),0,-M(10),-M(28));for(const [x,w] of [[-130,86],[60,60],[140,70]])k.put(g,k.box(M(w),M(12),M(40),matte('#202326')),M(x),M(3),-M(20));for(const x of [-30,80])k.put(g,k.box(M(10),M(7),M(5),'#c8c4b4'),M(x),-M(6),0);k.part('matrix',g,{zoom:12})}
 // two rows of 16 cards, seen from the front: inputs and outputs run from right to left
 const CX=[[290,335,383,432,499,545,590,635,683,728,773,818,882,932,978,1022],[285,332,378,422,486,532,577,622,667,713,757,803,865,908,960,1003]];
 for(let r=0;r<2;r++)for(let i=0;i<16;i++){const g=grp(I,ix(CX[r][i]),iy(r?1070:485)),io=i<4||i>11?'cardi':'cardo',d=r?-1:1,h=192,q=(w,hh,x,y,z=0)=>k.put(g,k.box(M(w),M(hh),M(2.4),IN()),M(x),M(y*d),M(z));k.put(g,k.box(M(1.8),M(h),M(50),GRN()),M(5),0,-M(27));q(13,34,-1,h/2-18);q(4,h-60,5,8);q(13,21,-1,-h/2+12);const l=k.cable([[M(5),M(d*(-h/2+48)),0],[M(5.4),M(d*(-h/2+46)),M(9)],[M(5.4),M(d*(-h/2+26)),M(9)],[M(5),M(d*(-h/2+24)),0]],M(1.1),ST);g.add(l);k.part(io,g,{zoom:12})}
 for(const x of [460,844])bi(x-5,x+5,250,722,8,IN(),-6);for(const x of [460,833])bi(x-5,x+5,848,1298,8,IN(),-6);
 for(const [y,x1] of [[354,1045],[1205,1026]]){const g=grp(I,ix((245+x1)/2),iy(y),M(4)),w=(x1-245)/2.4;g.add(k.box(M(w),M(14.5),M(2.4),IN()));screw(g,-w/2-1.5,0,3.6,M(.6));k.part('stopper',g,{zoom:12})}
 // power supplies, one above the other
 [[1,185,526],[2,189,1113]].forEach(([n,x,y])=>{const g=grp(I,ix(x),iy(y)),w=40,h=80;g.add(k.box(M(w),M(h),M(3),BG()));const q=grp(g,-1,0,M(1.6));q.add(k.rbox(M(31),M(70),M(.3),M(15),matte('#101112'),0));for(const r of [15.2,11.5,8])k.put(q,k.frame(M(r*2),M(r*2+38),M(.8),M(1.2),M(r),BG()),0,0,M(.3));k.put(q,k.box(M(30),M(3),M(1),BG()),0,0,M(.4));k.put(q,k.box(M(3.4),M(25),M(1),'#d8d8d0'),0,0,M(1));k.put(g,k.box(M(5),M(9),M(4),matte('#5a86c4')),M(w/2-2),-M(12),M(2.4));g.add(k.cable([[-M(w/2),M(38),M(2)],[-M(w/2+2),M(34),M(7)],[-M(w/2+2),-M(34),M(7)],[-M(w/2),-M(38),M(2)]],M(1.5),matte('#5a86c4')));
  [-22,-28].forEach(yy=>{const l=grp(g,w/2-3,yy,M(1.6));const m=k.cyl(M(1.2),M(.8),'#1d2a20');l.add(m);k.screens.push(s=>glow(m,n==1||s?.ps2!==0?'#39d84a':0));k.part('psled',l,{zoom:4})});k.part(n==1?'ps1':'ps2',g,{zoom:6});
  const f=grp(I,ix(x+61),iy(y-8),M(1));f.add(k.box(M(9),M(26),M(2.4),BG()));screw(f,0,2,2.8,M(1.2));k.part('fix',f,{zoom:5})});
 k.extra('cover',I,1);
 // display unit; the same display is seen through the front panel
 const D=k.group(F,0,0,-M(6)),dx=fx(596.5),dy=fy(250.5);
 {const g=grp(F,(ix(225)+ix(530))/2,iy(90),-M(13));g.add(k.rbox(M(127),M(53),M(5),M(1),IN()));for(const [x,y] of [[-32,22],[24,22],[-55,-22],[24,-22],[59,-21]])screw(g,x,y,2.6,M(2.6));k.part('dunit',g,{zoom:5})}
 {const g=grp(D,dx,dy);g.add(k.rbox(M(89),M(40),M(1.4),M(1),matte('#6f7577')));k.put(g,k.box(M(81),M(32),M(.4),matte('#0a0b0c')),0,0,M(.8));const sc=k.screen(M(79.5),M(30.2),960,(c,w,h,s)=>MFR_LCD(c,w,h,s));k.put(g,sc,0,0,M(1.4)+.006);k.part('lcd',g,{zoom:4.6})}
 [[40,0],[72,0],[102,'status','STATUS'],[130,'cancel','CANCEL']].forEach(([y,pid])=>{const g=grp(D,ix(501),iy(y),-M(2));g.add(k.rbox(M(7.6),M(7.6),M(5),M(.8),'#8d9090'));k.put(g,k.rbox(M(5.6),M(5.6),M(2.4),M(.6),matte('#7f8484')),0,0,M(3));if(pid){const m=g.children[1];k.screens.push(q=>glow(m,q?.[pid]?'#e8b020':0,.6));k.part(pid,g,{press:1,zoom:4})}else k.part('nobtn',g,{zoom:4})});
 {const g=grp(D,ix(540),iy(62),-M(16));g.add(k.cyl(M(4),M(4),ST));k.put(g,k.knob(M(6),M(11)),0,0,M(3));k.part('control',g,{turn:.6,zoom:4})}
 [[218,'pwr'],[261,'cpu1'],[282,'cpu2']].forEach(([y,n])=>{const g=grp(D,fx(685.5),fy(y),M(1));g.add(k.ring(M(2.9),M(2),M(1.2),'#8d9093'));const m=k.cyl(M(2),M(1),'#1b2a1d');g.add(m);k.screens.push(q=>glow(m,n=='pwr'?'#39d84a':(q?.cpu||1)==(n=='cpu1'?1:2)?'#39d84a':0));k.part('led-'+n,g,{zoom:4})});
 {const g=grp(D,ix(463),iy(73),-M(1));g.add(k.box(M(7),M(9),M(1.4),GRN()));k.put(g,k.box(M(5),M(5),M(2),matte('#111')),0,0,M(1));k.put(g,k.box(M(1.4),M(2.4),M(.4),'#eee'),0,0,M(2.1));k.part('dip',g,{zoom:4})}
 // power switches, each on a black plate
 [[1,fy(696)],[2,fy(1160)]].forEach(([n,y])=>{const g=grp(F,fx(463.5),y,-M(5));g.add(rocker(24,33));k.part('sw'+n,g,{zoom:5});const p=grp(F,fx(463.5)+2,y,-M(9));p.add(k.box(M(56),M(43),M(4),matte('#141517')));k.part(n==1?'ps1':'ps2',p,{zoom:6})});
 // ---- front panel, comes off as one piece
 {const g=k.group(F,0,0,0),bl=matte('#191a1c'),sh=k.shape([[-214,1],[214,1],[214,H-1],[-214,H-1]].map(a=>a.map(M))),hole=(x,y,w,h)=>{const p=new T.Path;p.moveTo(M(x-w/2),M(y-h/2));p.lineTo(M(x+w/2),M(y-h/2));p.lineTo(M(x+w/2),M(y+h/2));p.lineTo(M(x-w/2),M(y+h/2));p.closePath();sh.holes.push(p)};
  for(const y of [696,1160])hole(fx(463.5),fy(y),26.4,35.4);hole(dx,dy,80,31);for(const y of [218,261,282]){const c=new T.Path;c.absarc(M(fx(685.5)),M(fy(y)),M(3),0,Math.PI*2);sh.holes.push(c)}
  g.add(k.ext(sh,M(3),bl,.004));const G=k.group(g,0,0,M(3)+.002);
  // square air openings
  const mesh=[],sq=(x,y)=>{at(G,k.rbox(M(12.3),M(12.3),.004,M(1.6),matte('#0b0c0d'),0),x,y,0);for(let a=0;a<5;a++)for(let b=0;b<(a%2?4:5);b++)mesh.push([x-4.6+b*2.3+(a%2?1.15:0),y+4.4-a*2.2])},st=24.7,grid=(x,y,c,r)=>{for(let j=0;j<r;j++)for(let i=0;i<c;i++)sq(fx(x+st*i),fy(y+st*j))};
  grid(789,233,14,3);grid(425,323,6,4);grid(425,620,6,1);grid(425,1084,6,1);grid(1061,373,3,10);grid(1061,812,3,13);
  const mv=new T.Group,hm=holes(mv,mesh,.95,'#000000',6);hm.position.z=.008;G.add(mv);k.part('vent',mv,{zoom:12,at:[M(fx(950)),M(fy(258)),0]});
  for(const [n,y] of [[1,696],[2,1160]]){tx(G,'POWER '+n,fx(465),fy(y-37),2.6);tx(G,'ON',fx(493),fy(y-16),2.3);tx(G,'OFF',fx(494),fy(y+16),2.3)}for(const [s,y] of [['POWER',210],['CPU1',253],['CPU2',274]])tx(G,s,fx(685.5),fy(y),2.3);
  k.part('front',g,{zoom:27,az:14,el:8,at:[0,M(H/2),0]});
  // the big cover plate with a silver band
  const P=L=>L.map(([x,y])=>[M(fx(x)),M(fy(y))]),C=k.group(g,0,0,M(3)),gm=()=>k.mat('#484a4d',{metalness:.55,roughness:.42});
  C.add(k.plate(P([[561,301],[1122,301],[1122,346],[1040,429],[1040,533],[1122,616],[1122,657],[561,657]]),M(11),gm(),.02));C.add(k.plate(P([[561,658],[1122,658],[1122,745],[561,745]]),M(11),k.mat('#9da0a2',{metalness:.6,roughness:.38}),.02));C.add(k.plate(P([[561,746],[1122,746],[1122,788],[1040,870],[1040,1063],[1122,1146],[1122,1190],[561,1190]]),M(11),gm(),.02));
  const S1=k.group(C,0,0,M(11)+.003);logo(S1,'fora',fx(620),fy(327),46,'#c8cacd');tx(S1,'MFR-6000',fx(1070),fy(321),4.4,{w:700,color:'#b4b7bb'});tx(S1,'ROUTING SWITCHER',fx(1062),fy(328),2.6,{color:'#b4b7bb'});{const t=tx(S1,'MFR',fx(905),fy(1150),44,{w:700,color:'#d0d3d6'});t.geometry=t.geometry.clone();t.geometry.computeBoundingBox();t.scale.x=M(150)/(t.geometry.boundingBox.max.x*2)}
  const strip=(a,b,m)=>{const v=[];for(let i=0;i<a.length-1;i++){const [p,q,r,s]=[a[i],a[i+1],b[i],b[i+1]].map(([x,y])=>[M(fx(x)),M(fy(y)),0]);v.push(...p,...r,...q,...q,...r,...s)}const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();const o=new T.Mesh(ge,new T.MeshBasicMaterial({color:m,side:T.DoubleSide}));o.userData.ink=1;S1.add(o)},bz=(p0,p1,p2,n=26)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return [0,1].map(j=>u*u*p0[j]+2*u*t*p1[j]+t*t*p2[j])});
  strip(bz([663,1160],[790,925],[1040,781]),bz([663,1185],[803,940],[1040,782]),'#c4c7ca');
  for(let i=0;i<4;i++){const e=[663-i*5,1185],q=[655-i*6,1010+i*20],s=[567,910+i*19];strip(bz(e,q,s),bz([e[0]+2.4,e[1]],[q[0]+2.6,q[1]-1.8],[s[0],s[1]-3]),'#a9acaf')}
  k.part('front',C,{zoom:27,az:14,el:8,at:[0,M(H/2),0]});
  for(const s of [-1,1])for(const y of [H-14,14]){const c=grp(g,s*220.5,y,M(3));c.add(k.rbox(M(37),M(20),M(4),M(1),k.mat('#a9acb0',{metalness:.5,roughness:.35}),.006));const t=grp(c,s*5,0,M(4));t.add(k.cyl(M(6),M(12),ST));k.put(t,k.box(M(11),M(1.5),M(.3),INK),0,0,M(12));k.part('clamp',c,{zoom:5.5,az:s*20,el:10})}
  k.extra('cover',g)}
 // ---- rear: drawing on page 14
 const R=k.face(null,'right',0,0,M(zr)),rx=p=>(p-857)/2.107,ry=p=>(1184-p)/2.107,K={color:INK},p=(i,o,x,y,z=5,d=1)=>{const g=grp(R,rx(x),ry(y),M(d));g.add(o);k.part(i,g,{zoom:z});return g},lab=(s,x,y,h=2.2,o={})=>tx(R,s,rx(x),ry(y),h,{...K,z:M(1.2)+.005,...o}),plate=(a,b,c,d,z,m)=>at(R,k.box(M((b-a)/2.107),M((d-c)/2.107),M(z),m||SV()),rx((a+b)/2),ry((c+d)/2),M(z/2)),scr=(L,z=1)=>{for(const [x,y] of L)screw(R,rx(x),ry(y),2.6,M(z))};
 // control section and network ports
 plate(628,840,-22,86,1.1);plate(843,1091,-22,86,1.1);scr([[639,-12],[831,-12],[639,76],[831,76],[849,-12],[1080,-12],[849,76],[1080,76]],1.1);
 p('serial',dsub(17.5,9.4,9),950,7,4.6);lab('SERIAL',950,59,2.4);lab('232C',934,48,2);lab('422',964,48,2);{const g=new T.Group;g.add(k.box(M(6.4),M(3.4),M(1),HOLE));k.put(g,k.box(M(2.8),M(2.6),M(1.8),'#e8e8e8'),M(1.6),0,M(.6));p('sersw',g,950,48,4)}
 for(const x of [1009,1042])p('ref',bnc(),x,10,4.6);lab('REF IN',1025,-8,2.2);p('alarmc',dsub(17.5,9.4,9),1025,42,4.6);lab('ALARM',1025,28,2.2);
 [[2,1204],[1,1248]].forEach(([n,x])=>{for(const [i,s,y] of [['plan','PC-LAN',25],['mlan','MFR-LAN',76]]){const r=rj();r.rotation.z=Math.PI/2;p(i+n,r,x,y,4.4);lab(s,x+20,y,1.8).rotation.z=-Math.PI/2}lab('CPU'+n,x+2,1,2.3)});scr([[1165,-9],[1165,103],[1298,36],[416,14],[416,160],[622,146],[876,146],[1129,146]],0);
 // fans: a wide box with fans 5 to 1, and two single ones that stand out further
 const fan=(x,y,w,h,z,n)=>{const g=grp(R,rx(x),ry(y),M(z)),hs=[];for(let j=0;j*5.6<h-6;j++)for(let q=0;q*6.5<w-9;q++)hs.push([-w/2+4+q*6.5+(j%2?3.2:0),h/2-4-j*5.6]);g.add(k.box(M(1),M(1),M(.1),SV()));holes(g,hs,2.9,HOLE,6).position.z=.006;k.part('fan',g,{zoom:7});return g};
 plate(428,1285,542,724,27);[512,683,854,1025,1196].forEach((x,i)=>{fan(x,630,76,79,27);screw(R,rx(x-73),ry(553),3.6,M(27));screw(R,rx(x+77),ry(703),3.6,M(27))});scr([[416,554],[416,711],[1298,554],[1298,711],[440,735],[668,735],[895,735],[1123,735],[416,792]],0);
 for(const [a,b,c,d,q] of [[452,582,2,142,[[440,13],[594,13],[440,130],[594,130]]],[1161,1301,138,270,[[1171,128],[1289,128],[1171,280],[1289,280]]]]){plate(a,b,c,d,36);const f=fan((a+b)/2,(c+d)/2,(b-a)/2.107-6,(d-c)/2.107-10,36);for(const [x,y] of q){plate(x-10,x+10,y-8,y+8,1.4);screw(R,rx(x),ry(y),2.6,M(1.4))}screw(R,rx(a+13),ry(a<500?c+18:d-14),3.6,M(36));screw(R,rx(b-13),ry(a<500?d-18:c+14),3.6,M(36))}
 plate(1153,1308,292,498,1.1);at(R,k.box(M(57),M(15),.01,'#e4e6e6'),rx(1231),ry(366),M(1.1)+.006);scr([[1164,302],[1298,302],[1164,487],[1298,487]],1.1);
 // cards: two rows, numbers 1 to 8 above and 9 to 16 below
 const bar=(a,b,y,s,hat)=>{plate(a,b,y,y+15,1.2,'#dfe2e2');tx(R,s,rx((a+b)/2),ry(y+4),2.4,{...K,z:M(1.3)+.005});if(hat)for(let x=a+5;x<b-3;x+=9)if(Math.abs(x-(a+b)/2)>20){const q=k.box(M(.3),M(3.6),.003,'#555');q.rotation.z=-.8;at(R,q,rx(x),ry(y+4),M(1.2)+.004)}};
 [[172,0],[815,8]].forEach(([y,n])=>{const X=n?[443,632,803,993]:[459,648,820,1009];[[437,594,'INPUT'],[625,783,'OUTPUT',1],[797,955,'OUTPUT',1],[986,1144,'INPUT']].forEach(([a,b,s,hat],q)=>{bar(a,b,y,s,hat);for(let i=0;i<4;i++){const x=X[q]+42.8*i,io=hat?'out':'in',num=n+(q==1||q==0?1:5)+i,cx=n?x+9:x-7,c=grp(R,rx(cx),ry(n?1001:345));c.add(k.box(M(19.4),M(147),M(1.2),SV()));c.children[0].position.z=M(.6);k.part(io+'card',c,{zoom:9});tx(R,num,rx(a+(b-a)/8*(2*i+1)),ry(y+11.5),2.1,{...K,z:M(1.3)+.005});for(let r=0;r<9;r++){const by=(n?849:218)+33.5*r;p(io,bnc(),x,by,4.6,1.2);lab(r+1,n?x+14:x-15,n?by-7:by+9,2.1);screw(R,rx(n?x+13:x-14),ry(n?by+12:by-11),2,M(1.2))}}})});
 scr([[440,170],[610,170],[784,170],[800,170],[970,170],[1144,170],[437,533],[609,533],[781,533],[797,533],[969,533],[1141,533],[439,803],[610,803],[783,803],[799,803],[970,803],[1143,803],[436,1167],[609,1167],[780,1167],[797,1167],[970,1167],[1140,1167]],0);
 // power section
 plate(1183,1288,730,980,1.1);scr([[1193,740],[1277,740],[1193,970],[1277,970]],1.1);scr([[1164,508],[1174,531],[1298,519],[1298,817],[1164,828],[1298,857],[1164,985],[1164,1132],[1298,1131]],0);
 {const g=grp(R,0,0,M(1)),hs=[];for(const [y,L] of [[989,[1243,1269]],[996,[1230,1256,1282]],[1099,[1227,1253,1279]],[1106,[1240,1266]],[1114,[1227,1253,1279]]])for(const x of L)hs.push([rx(x),ry(y)]);holes(g,hs,3,HOLE,6);k.part('psvent',g,{zoom:6,at:[M(rx(1240)),M(ry(1050)),0]})}
 [['2',1200],['1',1264]].forEach(([n,x])=>{p('ac'+n,inlet(1),x,1049,4.8,1.2);lab(n,x-20,1003,3);lab('AC100-240V 50/60Hz IN',x+31,1049,2).rotation.z=-Math.PI/2});p('gnd',screw(new T.Group,0,0,4),1206,1123,4.4,1.2);lab('⏚',1187,1125,4);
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
