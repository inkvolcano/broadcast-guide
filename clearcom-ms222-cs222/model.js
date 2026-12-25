/* MS-222 (rack) and CS-222 (portable) main stations, 3D models. 1 unit = 25 mm.
   MS-222: 483 x 89 x 254 mm, CS-222: 206 x 76 x 254 mm (manuals, technical specifications). Measured on the line drawings
   (MS-222 PDF page 6, CS-222 page 5). Colours, vents, screws and shapes from dealer photos. */
function buildM2(k,model){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line,cs,glow}=L,A=k.scene,ms=model=='ms222';
 const D=254,W=ms?483:206,H=ms?88.9:74,FZ=D/2,F=k.group(null,0,0,m(FZ)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;
 const G=p=>k.group(p||F,0,0,0),P=(i,o,z=4,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),K='#17181a';
 const grey=(o={})=>mat(ms?'#c6c6c8':'#cfcdc4',{roughness:.7,envMapIntensity:.18,...o}),gold=(o={})=>mat('#b98f58',{metalness:.45,roughness:.6,envMapIntensity:.34,...o});
 const tx=(p,t,x,y,h=2,o={})=>L.txt(p,t,x,y,h,{color:K,w:600,...o}),Q=s=>s||{};
 const cap=(p,t,x,y,h=2)=>t.split('|').forEach((q,i)=>tx(p,q,x,y-i*h*1.75,h));
 /* ---- front coordinates: a, b = the two halves of the MS-222 drawing, c = the CS-222 drawing ---- */
 const a=(x,y)=>[(x/2-11)*.278-241.5,44.45-(y/2-15)*.278],b=(x,y)=>[(x/2+849)*.278-241.5,44.45-((y-674)/2-15.5)*.278],c=(x,y)=>[(x-1069.5)*.1383,37-(y-55)*.1396];
 const FL=ms?-1:-5;/* how far the control panel sits back */
 const pn=k.group(F,0,0,m(FL));
 if(ms){
  const sl=[a(80,76),a(81,627),b(1717,752),b(1720,1301)].map(([x,y])=>rr(x,y,9.8,6.5,3.2)),x0=a(297,0)[0],x1=b(1502,0)[0],y0=a(0,96)[1],y1=a(0,604)[1],hole=rr((x0+x1)/2,(y0+y1)/2,x1-x0,y0-y1,.4);
  const p=k.ext(shp(rr(0,0,W,H,.6),[...sl,hole]),m(3.2),grey(),m(.2));p.position.z=-m(3.2);F.add(p);at(pn,k.box(m(x1-x0+2),m(y0-y1+2),m(1.4),grey()),(x0+x1)/2,(y0+y1)/2,-.72);
  {const g=G();for(const [x,y] of [b(1717,752),b(1720,1301)])at(g,k.frame(m(10),m(6.7),m(.05),m(.25),m(3.2),mat('#a9a9ab')),x,y,0);P('ear',g,9)}
  for(const [x,y] of [a(205,166),a(206,534),b(1593,843),b(1593,1210)]){const g=turn([[4,0],[4,.6],[3.6,1.1],[1.7,1.1],[1.6,.1],[0,.1]],blk({roughness:.4}),30);at(F,g,x,y,.05)}
 }else at(pn,k.box(m(W-4),m(H-3),m(1.4),grey()),0,-.7,-.72);
 const at2=(q,x,y)=>q(x,y),U=(p,x,y)=>p(x,y);
 /* top line and names */
 {const [lx,ly]=ms?a(305,127):c(352,101),[ex]=ms?b(1225,0):c(1523,0);line(pn,lx,ly,ex,ly,ms?.7:1.4,K);const [nx,ny]=ms?b(1355,804):c(1652,105);
  const o=k.text('CLEAR-COM',{h:1,color:K,w:700}),q=k.text('CLEAR-COM',{h:m(ms?35:35)/o.geometry.parameters.width,color:K,w:700});at(pn,q,nx,ny,.1);if(ms)line(pn,b(1487,0)[0],ly,b(1497,0)[0],ly,.7,K);
  cap(pn,'2 Channel|Main Station',nx,ny-4.9,1.9);const [mx,my]=ms?b(1123,1220):c(1708,547);tx(pn,ms?'MS-222':'CS-222',mx,my,2)}
 /* ---- small parts ---- */
 const knob=(i,x,y,v)=>{const g=k.group(pn,m(x),m(y),0),n=new T.Group;g.add(turn([[6.9,0],[6.9,.4],[6.6,.6]],blk(),40));const fl=[];for(let j=0;j<72;j++){const t=j/72*6.28318,r=j%4<2?6.3:6;fl.push([r*Math.cos(t),r*Math.sin(t)])}n.add(k.ext(shp(fl),m(12.5),blk({roughness:.5}),m(.5)));at(n,k.box(m(.9),m(5),m(.12),flat('#f4f4f2')),0,3.3,13.1);at(n,k.box(m(.9),m(.12),m(5),flat('#f4f4f2')),0,6.35,9.5);g.add(n);const f=s=>{n.rotation.z=(135-270*(s.kn?.[v]??5)/10)*Math.PI/180};f({});k.screens.push(f);k.part(i,g,{n:[0,0,1],zoom:3.4,turn:1})};
 const trim=(i,x,y,r=2.6)=>{const g=k.group(pn,m(x),m(y),0);g.add(turn([[r+.5,0],[r+.4,.25],[r,.25],[r-.1,.05]],blk(),28));at(g,k.cyl(m(r-.1),m(.3),mat('#3a2f2a')),0,0,.05);const z=k.box(m(r*1.5),m(.6),m(.1),flat('#080808'));z.rotation.z=.8;at(g,z,0,0,.24);k.part(i,g,{n:[0,0,1],zoom:2.6})};
 const push=(i,x,y,r,col,ring,h=5)=>{const g=k.group(pn,m(x),m(y),0),n=new T.Group;if(ring){const R=r+1.9;g.add(turn([[R,0],[R,1.4],[R-.4,1.7],[R-.4,5],[R-.8,5.4],[r+.2,5.4],[r+.2,1]],ring=='s'?nk():blk({roughness:.4}),44));}else g.add(turn([[r+.7,0],[r+.7,.4],[r,.5]],blk(),36));n.add(turn([[r,.2],[r,h+(ring?2.6:0)],[r*.85,h+.7+(ring?2.6:0)],[0,h+1+(ring?2.6:0)]],mat(col,{roughness:.45,envMapIntensity:.15}),40));g.add(n);k.part(i,g,{n:[0,0,1],zoom:2.8,press:.05});return g};
 const lever=(p,i,x,y,pos,o={})=>{const g=k.group(p,m(x),m(y),0),n=new T.Group,h=o.h||7.4,w=o.w||3.4;at(g,k.box(m(w),m(h),m(.12),flat('#0b0b0c')),0,0,.04);const st=(h-w)/2;n.add(turn([[w*.44,0],[w*.44,4],[w*.32,4.7],[0,4.8]],o.white?mat('#eeeeea'):nk(),24));g.add(n);const f=s=>{n.position.y=m(pos(s)*st)};f({});k.screens.push(f);k.part(i,g,{n:[0,0,1],zoom:2.8})};
 /* ---- channel blocks, in mm from the middle of the block; the drawing of the CS-222 is the source ---- */
 const block=(n,ox,oy)=>{const d=n=='A'?1:-1,X=v=>ox+d*(v-791)*.1383,Y=v=>oy-(v-147)*.1396,g=G(pn);
  const x0=X(562),x1=X(1020),yt=Y(147),yb=Y(560),lx=X(791),bw=28.8;line(g,x0,yt,lx-d*bw/2,yt,.3,K);line(g,lx+d*bw/2,yt,x1,yt,.3,K);line(g,x0,yb,x1,yb,.3,K);line(g,x0,yt,x0,yb,.3,K);line(g,x1,yt,x1,yb,.3,K);ink(g,rr(lx,yt,bw,5.6,.1),K,.06,[rr(lx,yt,bw-.6,5,.1)]);tx(g,'CHANNEL '+n,lx,yt,2.9);
  const bx=X(660),by=Y(446.5);ink(g,rr(bx,by,24.3,24.1,.2),ms?'#8f908d':'#a5abb4',.05);
  tx(g,'Program',X(661),Y(381),1.9);tx(g,'On',X(684),Y(417),1.9);tx(g,'Off',X(721),Y(466),1.9);tx(g,'Intrpt',X(683),Y(515),1.9);tx(g,'Send',X(607),Y(429),1.9);tx(g,'Level',X(609),Y(499),1.9);
  cap(g,'Remote|Mic Kill',X(675),Y(290));cap(g,'Side|Tone',X(792),Y(290));cap(g,'Listen|Level',X(907),Y(290));tx(g,'Call',X(798),Y(536));tx(g,'Talk',X(925),Y(536));
  push('rmk'+n,X(675),Y(226),4.3,'#d8222b','b',4);trim('side'+n,X(792),Y(227));knob('lis'+n,X(907),Y(226),'lis'+n);trim('send'+n,X(609),Y(464),1.7);
  lever(pn,'prog'+n,X(684),Y(467),s=>({on:1,off:0,int:-1})[Q(s.prog)[n]||'off'],{white:!ms});push('call'+n,X(798),Y(469),4.1,'#1b1c1e',0,4);
  {const t=k.group(pn,m(X(925)),m(Y(437)),0),q=new T.Group;t.add(k.ext(shp(rr(0,0,18.4,18.4,.8)),m(2.4),mat('#d8d8d4',{roughness:.4}),m(.2)));t.add(k.frame(m(18.4),m(18.4),m(3.4),m(.7),m(.8),mat('#8e9092')));q.add(k.ext(shp(rr(0,0,15.6,15.6,.8)),m(6.4),mat('#f0f0ec',{roughness:.35}),m(.7)));t.add(q);const o=q.children[0];const f=s=>{const v=s.pwr===0?0:Q(s.call)[n]?2:Q(s.talk)[n]?1:0;glow(o.material,v?(v==2?'#fff0b0':'#f3cf86'):null,'#f0f0ec',v==2?1.1:.32)};f({});k.screens.push(f);k.part('talk'+n,t,{n:[0,0,1],zoom:3.2,press:.05})}};
 if(ms){const [xa,ya]=a(1499,168),[xb]=b(260,842);block('A',xa,ya);block('B',xb,ya)}else{const [xa,ya]=c(791,147),[xb]=c(1270,150);block('A',xa,ya);block('B',xb,ya)}
 /* program monitor, stage announce, link, supply lights */
 {const [px,py]=ms?b(570,920):c(1575,227),[sx,sy]=ms?b(705,920):c(1710,227);knob('pmon',px,py,'pm');cap(pn,'Program|Monitor',px,py-9.4);push('sa',sx,sy,2.9,'#1a1b1d','s',3);cap(pn,'Stage|Announce',sx,sy-9.4);
  const [lx,ly]=ms?b(545,1172):c(1548,469);lever(pn,'link',lx,ly,s=>s.link?1:-1,{h:9});tx(pn,'A+B',lx+5.6,ly+2.4,1.9);tx(pn,'Off',lx+5,ly-2.6,1.9);tx(pn,'Link',lx,ly-6.8,1.9);
  const [dx,dy]=ms?b(705,1121):c(1710,431);tx(pn,'DC Supply',dx,dy+4.6,1.9);tx(pn,'Short',dx-4.9,dy-5,1.9);tx(pn,'Ok',dx+4.9,dy-5,1.9);for(const [i,x,col,off] of [['short',-4.9,'#ff2a20','#5a1c20'],['ok',4.9,'#18c93c','#2f5b4c']]){const g=k.group(pn,m(dx+x),m(dy),0),o=k.ext(shp(rr(0,0,8,3.4,.3)),m(.9),mat(off,{roughness:.35}),m(.2));g.add(o);const f=s=>glow(o.material,Q(s.led)[i]?col:null,off,.22);f({});k.screens.push(f);P(i,g,2.4)}}
 /* headset, 4 pins, on a metal plate */
 {const [x,y]=ms?a(658,344):c(451,320),g=k.group(pn,m(x),m(y),0);g.add(k.ext(shp(rr(0,0,22,36.8,.5),[circ(0,0,8.2)]),m(1.6),steel('#c9c6bd'),m(.5)));for(const s of [-1,1])cs(g,0,s*13.6,1.9,2.6,steel());g.add(turn([[8.2,2.2],[7.7,2.4],[7.6,.3],[0,.3]],blk({roughness:.6}),44));for(const [u,v] of [[-5,.2],[5,.8],[-2.4,-4],[2.6,-3]])at(g,turn([[.95,.3],[.95,1.5],[.4,2],[0,2]],nk(),14),u,v);at(g,k.box(m(6),m(1.6),m(1.8),blk()),0,4.6,1.1);P('headset',g,4);const [hx,hy]=ms?a(658,500):c(451,165);tx(pn,'Headset',hx,hy)}
 {const [x,y]=ms?a(1164,512):c(449,491),g=k.group(pn,m(x),m(y),0);g.add(turn([[3.9,0],[3.9,1.3],[3.5,1.6],[1.9,1.6],[1.8,.1],[0,.1]],nk(),36));at(g,k.cyl(m(1.85),m(.1),flat('#060606')),0,0,1.5);P('ear2',g,2.4);const [hx,hy]=ms?a(1167,558):c(449,535);tx(pn,'Earphone',hx,hy)}
 if(ms){
  {const [x,y]=a(447,345),g=k.group(pn,m(x),m(y),0);g.add(turn([[11,0],[11,1],[10.2,1.8],[8.4,3.4],[8.1,7.4],[7.4,8],[4.9,8],[4.6,7.4],[4.6,.2],[0,.2]],nk(),56));at(g,k.cyl(m(4.6),m(.1),flat('#040405')),0,0,.4);P('goose',g,3.6)}
  for(const [i,x,t1,t2,t3,f] of [['micsel',846,'Headset','Panel','Mic Select',s=>s.mic=='panel'?-1:1],['spk',1011,'On','Off','Speaker',s=>s.spk===0?-1:1]]){const [p,q]=a(x,488);lever(pn,i,p,q,f,{white:1});const l=(t,y)=>tx(pn,t,p+2.9,y,1.9,{align:'left'});l(t1,q+2.3);l(t2,q-2.1);tx(pn,t3,p+3.4,q-6.8,1.9)}
  {const [x0,y0]=b(899,893),[x1,y1]=b(1377,1155),x=(x0+x1)/2,y=(y0+y1)/2,w=x1-x0,h=y0-y1,g=k.group(pn,m(x),m(y),0),hs=[];for(let r=0;r<11;r++)for(let i=0;i<(r%2?21:20);i++)hs.push(circ((i-(r%2?10:9.5))*3.18,(5-r)*3.18,.95,10));at(g,k.box(m(w-1),m(h-1),m(.1),flat('#08090a')),0,0,.04);g.add(k.ext(shp(rr(0,0,w,h,3)),m(.02),flat('#08090a'),0));const p=k.ext(shp(rr(0,0,w,h,3),hs),m(.7),steel('#c4c4c2'),0);at(g,p,0,0,.12);P('speaker',g,5.5)}
 }
 /* ---- case ---- */
 const sheet=(o)=>ms?gold(o):grey({roughness:.95,envMapIntensity:.08,...o});
 if(ms){const bw=409.6,bh=71.4,y=1;at(A,k.box(m(bw),m(bh),m(D-3.4),gold()),0,y,-1.7);const z=FZ-3.3;for(const s of [-1,1]){at(A,k.box(m(35),m(bh-3.4),m(1.4),gold()),s*(bw/2+17.3),y-1.4,z-.6);
   const n=G(A);n.rotation.y=Math.PI;for(const v of [25.6,-25.6]){const h=L.hex(5.2,3,0),g=k.group(n,m(s*(bw/2+22.4)),m(v),-m(z-1.4));g.add(h);at(g,k.cyl(m(2.2),m(2.4),steel('#8b8a85')),0,0,3.6)}}
  for(const s of [-1,1]){const g=k.group(A,m(s*bw/2),m(y-17),0);g.rotation.y=s*Math.PI/2;for(const zz of [-103,95])cs(g,-s*zz,0,0,2.6,steel())}
  {const g=k.group(A,0,m(y+bh/2),0);g.rotation.x=-Math.PI/2;for(const x of [-101,101])for(const zz of [-112,112])cs(g,x,-zz,0,2.6,steel());k.part('cover',g,{n:[0,1,0],zoom:16})}}
 else{const R0=shp([[-W/2,-H/2],[-W/2,H/2-3],[-W/2+.9,H/2-.9],[-W/2+3,H/2],[W/2-3,H/2],[W/2-.9,H/2-.9],[W/2,H/2-3],[W/2,-H/2],[W/2-1.6,-H/2],[W/2-1.6,H/2-3.4],[W/2-3.4,H/2-1.6],[-W/2+3.4,H/2-1.6],[-W/2+1.6,H/2-3.4],[-W/2+1.6,-H/2]]);
  /* top is one bent sheet; the sides have 20 slots each */
  const top=k.group(A,0,0,-m(D/2));at(top,k.box(m(W-5),m(1.6),m(D),sheet()),0,H/2-.8,D/2);for(const s of [-1,1]){const hs=[];for(let i=0;i<20;i++)hs.push(rr(D/2-50.5-i*8.5,9.9,1.7,27.2,.8));const o=k.ext(shp([[-D/2,-H/2],[D/2,-H/2],[D/2,H/2-2.4],[-D/2,H/2-2.4]],hs),m(1.6),sheet(),0),g=k.group(A,m(s>0?W/2-1.6:-W/2),0,0);g.rotation.y=Math.PI/2;g.add(o);
   const e=k.mesh(new T.CylinderGeometry(m(2.5),m(2.5),m(D),12,1,true,s>0?0:-Math.PI/2,Math.PI/2),sheet());e.rotation.x=-Math.PI/2;e.position.set(m(s*(W/2-2.5)),m(H/2-2.5),0);e.rotation.set(-Math.PI/2,0,0);A.add(e);
   const q=k.group(A,m(s*W/2),m(-25),0);q.rotation.y=s*Math.PI/2;for(const zz of [-96,89])cs(q,-s*zz,0,0,2.6,steel())}
  at(A,k.box(m(W-3.4),m(1.6),m(D-6),grey()),0,-H/2+.8,0);at(A,k.box(m(W-3.5),m(H-10),m(D-22),flat('#0b0c0d')),0,0,0);
  {const g=k.group(A,0,m(H/2),0);g.rotation.x=-Math.PI/2;for(const zz of [-108,112])cs(g,0,-zz,0,2.6,steel());k.part('cover',g,{n:[0,1,0],zoom:12})}
  {const g=G(A);for(const x of [-75.6,75.6])for(const zz of [-95,95]){const f=k.mesh(new T.CylinderGeometry(m(5.7),m(4),m(6),28),blk({roughness:.8}));f.position.set(m(x),m(-H/2-3),m(zz));g.add(f)}P('feet',g,14)}
  /* strap on the left side */
  {const g=k.group(A,m(-W/2),m(4),0),st=[[0,-104],[4,-104],[6.4,-86],[7.4,-60],[7.8,0],[7.4,60],[6.4,86],[4,104],[0,104],[0,96],[2.4,95],[4.6,80],[5.4,50],[5.7,0],[5.4,-50],[4.6,-80],[2.4,-95],[0,-96]].map(([x,z])=>[-x,z]);const o=k.ext(shp(st),m(23.5),blk({roughness:.7}),m(.3));o.rotation.x=Math.PI/2;o.position.y=m(11.7);g.add(o);k.part('handle',g,{n:[-1,0,0],zoom:12})}}
 /* ---- rear ---- */
 const ra=(x,y)=>[(x/2-12.5)*.278-241.5,44.45-(y/2-20)*.278],rb=(x,y)=>[(x/2+847.5)*.278-241.5,44.45-((y-664)/2-20)*.278],rc=(x,y)=>[(x-1066.5)*.138,37-(y-717)*.1394];
 if(!ms)at(B,k.box(m(W-3.4),m(H-1.8),m(1.4),grey()),0,-.8,-1.6);
 const R=k.group(B,0,0,ms?m(.02):-m(.88)),rl=(x0,y0,x1,y1)=>line(R,x0,y0,x1,y1,.35,K,.05),rt=(t,x,y,h=2,o)=>tx(R,t,x,y,h,o);
 /* power entry: rocker, inlet, fuse block */
 {const [mx,my]=ms?ra(581,357):rc(520,991),y1=ms?ra(0,235)[1]:rc(0,862)[1],y2=ms?ra(0,383)[1]:rc(0,1014)[1],y3=ms?ra(0,507)[1]:rc(0,1139)[1];at(R,k.box(m(29.4),m(69.6),m(1.6),blk({roughness:.5})),mx,my,.8);
  for(const [x,y] of ms?[ra(437,360),ra(726,358)]:[rc(375,989),rc(662,989)])cs(R,x,y,0,2.7,steel());
  {const g=k.group(R,m(mx),m(y1),m(1.6));g.add(k.frame(m(24.5),m(23.6),m(.6),m(1.8),m(.8),blk()));const n=k.group(g,0,0,m(.6));n.add(k.ext(shp(rr(0,0,19.4,18,1)),m(2.4),mat('#1c1d1f',{roughness:.35}),m(.4)));at(n,k.box(m(.7),m(3.2),m(.1),flat('#e9e9e6')),0,5,2.9);at(n,turn([[1.5,0],[1.5,.08],[.95,.08],[.95,0]],flat('#e9e9e6'),24),0,-5,2.86);const f=s=>{n.rotation.x=(s.pwr===0?1:-1)*.12};f({});k.screens.push(f);P('power',g,3)}
  {const g=k.group(R,m(mx),m(y2),m(1.6)),o=[[-12,7.6],[12,7.6],[12,-2.6],[7.4,-7.6],[-7.4,-7.6],[-12,-2.6]];g.add(k.ext(shp(o),m(.1),flat('#030404'),0));g.add(k.ext(shp(o.map(([x,y])=>[x*.76,y*.74])),m(1.4),blk(),m(.1)));for(const [x,y] of [[-6.8,1.8],[6.8,1.8],[0,-2.2]])at(g,k.box(m(1.7),m(4.2),m(1.6),steel('#cfcac0')),x,y,2);P('ac',g,3)}
  {const g=k.group(R,m(mx),m(y3),m(1.6));g.add(k.ext(shp(rr(0,0,24.6,15.6,.4)),m(1),mat('#202224',{roughness:.5}),m(.2)));tx(g,'115-120V',0,-5,1.7,{color:'#e8e8e4',z:1.35});P('fuse',g,3)}}
 /* XLR on a black plate with two screws */
 const xlr=(x,y,fem)=>{const g=k.group(R,m(x),m(y),0);g.add(k.ext(shp(rr(0,0,25.8,31,2.4),[circ(0,.6,10.2)]),m(2),blk({roughness:.55}),m(.4)));for(const s of [-1,1]){at(g,turn([[2.7,0],[2.7,.7],[2,1.1],[.9,1.1],[.8,.4],[0,.4]],nk(),24),s*9.6,-s*12.4,2.2)}
  g.add(turn([[11.8,2.3],[11.6,3.2],[10.4,3.2],[10.1,2.6]],blk({roughness:.4}),52).translateY(m(.6)));const pins=[[-4,.5],[4,.5],[0,-3.6]];
  if(fem){g.add(turn([[10.1,.2],[8.9,.2],[8.8,2.6],[0,2.6]],mat('#1a1b1d',{roughness:.6}),48).translateY(m(.6)));for(const [u,v] of pins)at(g,k.cyl(m(1.5),m(.1),flat('#000')),u,v+.6,2.62);at(g,k.box(m(6.6),m(3),m(2.4),mat('#2a2c2e',{roughness:.4})),0,11.4,2.2)}
  else{g.add(turn([[10.2,2.4],[10.1,.1],[0,.1]],flat('#060707'),44).translateY(m(.6)));for(const [u,v] of pins)at(g,turn([[1.2,0],[1.2,1.9],[.7,2.5],[0,2.6]],nk(),16),u,v+.6,.1);at(g,k.box(m(2.6),m(2),m(2),blk()),0,9.6,1.2)}return g};
 const xs=ms?[ra(1460,0)[0],ra(1650,0)[0],rb(120,0)[0]]:[794,984,1173].map(v=>rc(v,0)[0]),yA=ms?ra(0,235)[1]:rc(0,866)[1],yB=ms?ra(0,479)[1]:rc(0,1115)[1],x4=ms?rb(372,0)[0]:rc(1422,0)[0];
 for(const [n,y] of [['A',yA],['B',yB]]){const g=G(R);xs.forEach(x=>{const q=xlr(x,y);g.add(q)});P('ch'+n,g,6);const x=ms?ra(1336,0)[0]:rc(672,0)[0];cap(R,'CH|'+n,x-.4,y+1.8,1.9);rl(x,y+12.4,x,y+5);rl(x,y+12.4,x+3.4,y+12.4);rl(x,y-5,x,y-12.4);rl(x,y-12.4,x+3.4,y-12.4)}
 {const q=xlr(x4,yA);P('annc',q,3.4);P('progin',xlr(x4,yB,1),3.4)}
 {const x=ms?rb(246,0)[0]:rc(1297,0)[0];for(const [n,y] of [['A',yA],['B',yB]]){lever(R,'term'+n,x,y,s=>Q(s.term)[n]===0?-1:1,{h:8,w:4.6});rt('On',x,y+7,1.9);rt('Off',x,y-7.6,1.9)}const o=k.text('Term.',{h:m(2.5),color:K,w:600});o.rotation.z=Math.PI/2;at(R,o,x,(yA+yB)/2,.1)}
 {const X0=x4-13.1,X1=X0+48.4,yt=yA+17.4,yb=yB-17.4,ym=(yA+yB)/2;for(const [p,q,r,s] of [[X0,yt,X1,yt],[X1,yt,X1,yb],[X1,yb,X0,yb],[X0,ym,X1,ym]])rl(p,q,r,s);const x=X0+36.6;rt('Annc. Out',x,yA+12,1.9);rt('N/O',x-5.4,yA-13,1.9);rt('C',x,yA-13,1.9);rt('N/C',x+5.4,yA-13,1.9);
  const g=k.group(R,m(x),m(yA-.4),0),gr=()=>mat('#2f9a4a',{roughness:.55});g.add(k.ext(shp(rr(0,0,16.4,18.8,.2)),m(6.6),gr(),m(.2)));for(const i of [-1,0,1]){at(g,k.cyl(m(1.7),m(.1),flat('#0d1a10')),i*5.1,3,6.85);const z=k.box(m(2.6),m(.6),m(.12),steel());z.rotation.z=.7;at(g,z,i*5.1,3,6.9);at(g,k.box(m(3.6),m(5),m(.1),flat('#08110a')),i*5.1,-4.2,6.85)}P('relay',g,3.2);
  const sx=X0+30.4;lever(R,'gain',sx,yB,s=>s.gain=='line'?-1:1,{h:9,w:4.6});cap(R,'Program|Input',x-2,yB+11.6,1.9);rt('Mic',sx+7.6,yB+2.2,1.9);rt('Line',sx+7.8,yB-2.8,1.9)}
}
