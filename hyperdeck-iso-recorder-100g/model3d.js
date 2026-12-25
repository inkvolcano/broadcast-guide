/* 3D model of the HyperDeck ISO Recorder 100G. Measured in millimetres from the top left of the front or rear panel on Blackmagic's square-on drawings and size pictures (19 x 3.48 x 9.45 in, with dial and BNC).
   K = parts.js pixels per mm, M = 3D units per mm. */
window.HDI_KEYS=[['skipb',264.1,34.75,'SKIP'],['rec',282.2,34.75,'REC'],['skipf',300.2,34.75,'SKIP'],['input',318.3,34.75,'INPUT'],['rew',264.1,53.6,'REW'],['play',282.2,53.6,'PLAY'],['ffwd',300.2,53.6,'F FWD'],['stop',318.3,53.6,'STOP']];
window.HDI_BUILD=k=>{
 const T=THREE,K=2.7435,W=1324,HM=88.4,DP=197.2,H=HM*K,s=11/W,M=K*s,b=BM(k,s),C=b.io(K),root=k.group(null,0,0,0),keys={},zF=DP/2*M,grey='#202427',blk='#121516';
 const XC=241.25,YM=HM/2,P=(x,y)=>[(x-241.3)*M,(YM-y)*M],F=k.group(k.face(root,'left',0,0,0),0,0,zF),R=k.group(k.face(root,'right',0,0,0),0,0,zF);
 const EDGE=4.4,MID=10.2,TIP=28.4,face=h=>MID-(MID-EDGE)*Math.abs(h)/YM,on=h=>face(h)+1;
 const at=(f,o,x,y,i,z,p={})=>{b.put(f,o,P(x,y),(z||0)*K);if(i)k.part(i,o,{zoom:3.6,...p})},bd=(w,h,d,c)=>k.box(w*M,h*M,d*M,b.body(c));
 k.put(root,bd(426,HM-1.4,DP-1,'#1f2325'),0,0,0);
 /* ears and the lip of the case around the grille */
 b.rack(F,(x,y)=>[(x-W/2)*s,(H/2-y)*s],W,H,[16.5,226],'#1e2224',{d:7,z:-7});
 for(const h of [1,-1])k.put(F,bd(432.3,.8,EDGE-1,grey),0,h*(YM-.4)*M,(EDGE-1)/2*M);for(const x of [25.8,456.8])k.put(F,bd(1.2,HM,EDGE,grey),P(x,0)[0],0,EDGE/2*M);k.put(F,bd(430,HM-2,.3,'#050607'),0,0,.15*M);
 /* a polygon (x from the left, h above the middle, mm) that follows the angled face */
 const fold=(pts,d,up)=>{const g=k.ext(k.shape(pts.map(([x,h])=>[(x-241.3)*M,h*M])),d*M,b.body(grey),0).geometry,q=g.index?g.toNonIndexed():g,p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+(face(p.getY(i)/M)-d+(up||0))*M);q.computeVertexNormals();return q};
 const clip=(poly,ax,lim,sg)=>{const o=[];poly.forEach((a,i)=>{const c=poly[(i+1)%poly.length],ia=sg*(a[ax]-lim)<=1e-6,ic=sg*(c[ax]-lim)<=1e-6;if(ia)o.push(a);if(ia!=ic){const t=(lim-a[ax])/(c[ax]-a[ax]);o.push([0,1].map(j=>a[j]+(c[j]-a[j])*t))}});return o};
 const lean=.97,bars=[];for(const sx of [-1,1])for(const sy of [-1,1])for(let n=-3;n<13;n++){let q=[[-3.9,0],[3.9,0],[3.9+lean*YM,YM],[-3.9+lean*YM,YM]].map(([u,h])=>[u+n*17.8,h]);q=clip(clip(q,0,0,-1),0,sx<0?214.7:214.9,1);if(q.length>2)bars.push([fold(q.map(([u,h])=>[XC+sx*u,sy*h]),4.4)])}
 F.add(b.merge(bars,b.body(grey)));
 /* honeycomb behind the bars */
 {const w=430,h=HM-2,cv=document.createElement('canvas'),z=4096/w;cv.width=4096;cv.height=Math.round(h*z);const g=cv.getContext('2d');g.fillStyle='#24292c';g.fillRect(0,0,cv.width,cv.height);const r=2.55,dx=5.45,dy=4.72,nr=Math.floor((YM-4)/dy);for(let i=-nr;i<=nr;i++)for(let j=-40;j<=40;j++){const x=(XC-26.3+(j+((i&1)?.5:0))*dx)*z,y=(h/2+i*dy)*z;if(x<0||x>cv.width)continue;g.beginPath();for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;g.lineTo(x+r*z*Math.cos(t),y+r*z*Math.sin(t))}g.closePath();g.fillStyle='#030404';g.fill();g.strokeStyle='#3a4145';g.lineWidth=z*.28;g.stroke()}
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;const pg=new T.PlaneGeometry(w*M,h*M,1,2),p=pg.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.max(.5,face(p.getY(i)/M)-4)*M);F.add(new T.Mesh(pg,new T.MeshBasicMaterial({map:t,toneMapped:false})))}
 /* control panel with its arrow-shaped left end */
 {const h=22.05,x0=259.5,tip=237.5;F.add(b.merge([1,-1].map(q=>[fold([[tip,0],[456.9,0],[456.9,q*h],[x0,q*h]],5,1)]),b.body('#1c2023')))}
 /* transport keys: light caps with dark symbols, REC red and STOP blue */
 const tri=(x,d,r=1)=>[[x-1.6*d*r,1.7*r],[x+1.6*d*r,0],[x-1.6*d*r,-1.7*r]],bar=(x,w=.55,h=1.7)=>[[x-w/2,h],[x+w/2,h],[x+w/2,-h],[x-w/2,-h]],
  SY={skipb:[bar(-1.75),tri(.35,-1)],skipf:[tri(-.35,1),bar(1.75)],rew:[tri(-1.6,-1,.95),tri(1.5,-1,.95)],ffwd:[tri(-1.5,1,.95),tri(1.6,1,.95)],play:[tri(.1,1)],stop:[bar(0,2.9,1.45)],input:[]},
  BASE={rec:'#6e0508',stop:'#042a5c'},LIT={rec:'#c80606',stop:'#0650a8',play:'#ffe2a0'};
 for(const [id,x,y,t] of HDI_KEYS){const g=new T.Group,h=YM-y,ink=k.mat(BASE[id]?'#ffffff':'#17191a',{roughness:.6}),cap=k.mat(BASE[id]||'#8f9292',{roughness:.45,envMapIntensity:.3});g.add(k.rbox(12.2*M,12.2*M,.6*M,1.9*M,b.body('#0b0d0e'),.1*M));const m=k.rbox(11.1*M,11.1*M,2.4*M,1.6*M,cap,.4*M);k.put(g,m,0,0,.4*M);
  for(const q of SY[id]||[])k.put(g,k.mesh(new T.ShapeGeometry(k.shape((q[0][0]<q[1][0]?q.slice().reverse():q).map(p=>p.map(v=>v*M)))),(ink.side=T.DoubleSide,ink)),0,0,3.25*M);if(id=='rec')k.put(g,k.mesh(new T.CircleGeometry(1.35*M,32),ink),0,0,3.25*M);
  g.rotation.x=0;at(F,g,x,y,id,on(Math.abs(h)+5)-.2,{press:1});keys[id]=g;g.userData.cap=c=>m.material.color.set(c||BASE[id]||'#8f9292').convertSRGBToLinear();
  b.put(F,k.text(t,{h:6.6*s,color:'#f0f2f2',w:600}),P(x,y+8.2),on(YM-y-8.2)*K+.4)}
 for(const [t,y,id] of [['SEARCH',32.9,'search'],['MENU',44.1,'menu'],['SET',55.4,'set']]){const g=b.tile(34.5,20.5,t,{c:blk,tc:'#eef1f1',h:6.6,d:5});keys[id]=g;at(F,g,336.9,y,id,on(Math.abs(YM-y)+3)-.3,{press:1})}
 k.screens.push(st=>{const l=st?.lit||{rec:1,play:1};for(const id in keys){const g=keys[id];if(g.userData.cap)g.userData.cap(l[id]?LIT[id]||'#ffffff':null);else if(id!='spkbtn')g.userData.lit(l[id]?'#4b5558':null)}});
 /* display, in a frame that bulges at the left and right */
 {const sh=k.shape([[-24.5,18.2],[-23.3,19.4],[23.3,19.4],[24.5,18.2],[25.7,0],[24.5,-18.2],[23.3,-19.4],[-23.3,-19.4],[-24.5,-18.2],[-25.7,0]].reverse().map(p=>p.map(v=>v*M)));k.put(F,k.ext(sh,2.4*M,b.body('#0b0d0e'),.4*M),P(375.4,0)[0],0,(MID-.6)*M);at(F,b.display(46.4*K+5,34.9*K+5,(c,a,z,st)=>HDI_LCD(c,a,z,st?.lcd||HDI_HOME)),375.4,YM,'lcd',MID+1.85)}
 /* search dial: fixed ring, conical grip with fine ribs, dished cap */
 {const g=new T.Group,tr=new T.Group,z=TIP-on(0);g.add(k.mesh(b.lathe([[16.4*K,0],[16.4*K,1.2*K],[15.9*K,1.7*K],[14.6*K,1.7*K]],72),b.body('#0c0e0f')));
  tr.add(k.mesh(b.lathe([[14.9*K,1*K],[14.2*K,(z-3)*K],[13*K,(z-.6)*K],[12.2*K,z*K],[11.6*K,z*K],[11.2*K,(z-.5)*K],[8*K,(z-1.3)*K],[0,(z-1.7)*K]],80),b.body('#23282b',{roughness:.55})));
  const rib=[];for(let i=0;i<90;i++){const a=i/90*Math.PI*2,g2=new T.BoxGeometry(.35*M,.45*M,(z-5)*M);g2.rotateX(-.05);g2.translate(0,14.6*M,(z/2-.8)*M);g2.rotateZ(a);rib.push([g2])}tr.add(b.merge(rib,b.body('#1a1e20')));g.add(tr);at(F,g,428.1,YM,'dial',on(0),{turn:1})}
 const name=(t,x,x2,y,h,c,z)=>{const q=k.text(t,{h:h*s,color:c,align:'left',w:600});q.scale.x=(x2-x)*M/q.geometry.parameters.width;b.put(F,q,P(x,y),z)};
 /* bar on the left: USB, headphones, speaker button, speaker, name */
 {const sh=k.shape([[32.4,14.7],[167.6,14.7],[174.2,22],[167.6,29.3],[32.4,29.3]].reverse().map(([x,y])=>[(x-241.3)*M,(22-y)*M])),z=MID+1;k.put(F,k.ext(sh,(z-1.5)*M,b.body('#1b1f22'),.5*M),0,0,1.5*M);
  {const g=new T.Group;g.add(k.rbox(9.2*M,3.8*M,.3*M,1.8*M,b.black(),0));g.add(C.usbc());at(F,g,41.1,YM,'usb',z)}
  {const j=new T.Group,n=b.nickel();n.side=T.DoubleSide;j.add(k.mesh(b.lathe([[13,0],[13,2.4],[12,3.4],[9.6,3.4],[8.8,2.4],[8.8,.5]],44),n));k.put(j,k.mesh(new T.CircleGeometry(8.9*s,32),b.black()),0,0,.6*s);at(F,j,57.5,YM,'phones',z)}
  {const g=b.tile(23.5,23.5,' ',{c:blk,d:5}),L=k.mat('#f2f5f5',{roughness:.6}),i=new T.Group;k.put(i,k.ext(k.shape([[-6,-2],[-3.4,-2],[0,-5],[0,5],[-3.4,2],[-6,2]].map(p=>p.map(v=>v*s))),.2*s,L,0),0,0,6.4*s);for(const r of [2.6,4.6,6.6]){const a=k.mesh(new T.RingGeometry((r-.6)*s,(r+.4)*s,20,1,-.75,1.5),L);k.put(i,a,.2*s,0,6.6*s)}i.scale.setScalar(.95);g.add(i);keys.spkbtn=g;at(F,g,73.3,YM,'spkbtn',z-.7,{press:1})}
  {const g=new T.Group;for(const x of [-2.75,0,2.75])k.put(g,k.rbox(1.4*M,6.4*M,.3*M,.7*M,b.black(),0),x*M,0,0);at(F,g,87.8,YM,'speaker',z)}
  name('HyperDeck',95.2,117.6,YM,13,'#f29a1c',z*K+.3);name('ISO Recorder 100G',119,157.8,YM,13,'#f4f6f6',z*K+.3)}
 name('2110',459.5,471.4,YM,11,'#f29a1c',.4);name('IP',472.4,480,YM,11,'#f4f6f6',.4);
 /* rear plate, seen from behind */
 k.put(R,bd(424,HM-2.6,.4,'#191c1e'),0,0,-.2*M);const r=k.group(R,0,0,0);b.line(r,P,[[30.5,1.4],[452,1.4]],'#0b0c0d',1.6);
 {const w=424,cv=document.createElement('canvas'),z=4096/w;cv.width=4096;cv.height=Math.round(HM*z);const g=cv.getContext('2d'),row=(i,x0,x1)=>{const n=Math.round((x1-x0)/4.852);for(let j=0;j<=n;j++){const x=(x0+(x1-x0)*j/n-241.3+w/2)*z,yy=(10.95+4.21*i)*z;g.beginPath();for(const [a,c] of [[0,-2.1],[1.9,-1.1],[1.9,1.1],[0,2.1],[-1.9,1.1],[-1.9,-1.1]])g.lineTo(x+a*z,yy+c*z);g.closePath();g.fillStyle='#010202';g.fill();g.strokeStyle='#33383b';g.lineWidth=z*.18;g.stroke()}};
  for(let i=0;i<9;i++)i%2?row(i,40.1,442.6):row(i,37.7,445.1);for(const i of [9,11]){row(i,103.1,117.6);row(i,204.9,442.6)}for(const i of [10,12]){row(i,100.7,120.1);row(i,202.5,445.1)}row(13,224.4,331.2);row(13,379.6,442.6);row(14,406.2,445.1);row(15,408.6,442.6);row(16,406.2,445.1);
  const t=new T.CanvasTexture(cv);t.encoding=T.sRGBEncoding;t.anisotropy=8;k.put(r,new T.Mesh(new T.PlaneGeometry(w*M,HM*M),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false})),0,0,.05*M)}
 const lab=(t,x,y,h=6.2)=>b.text(r,t,P(x,y),h),br=(x,x2,t)=>b.bracket(r,P,x,x2,84.7,t,{h:6.4,tw:(t.length*3.9+9)/K,end:3,up:true});
 const group=(id,list,mk,o)=>{const g=new T.Group;for(const [x,y] of list)b.put(g,mk(),P(x,y),0);r.add(g);k.part(id,g,{zoom:4.2,...o})};
 group('power',[[48.3,66.6],[80.3,66.6]],()=>b.iecf(29.6*K,32.4*K));
 const rj=()=>b.rj45(17*K,14.4*K);group('mgmt',[[113.7,73.6]],rj);lab('1G MANAGEMENT',113.7,84.7);group('ptp',[[139.7,73.6],[161.3,73.6]],rj);br(128.5,172.3,'2110 PTP CLOCK');group('ctrl',[[187.3,73.6],[208.8,73.6]],rj);br(176.2,220.9,'10G CONTROL');
 group('remote',[[142.9,55.5],[180,55.5]],()=>{const g=b.db9(17.6*K),n=[];for(const x of [-12.5,12.5]){const h=new T.CylinderGeometry(2.8*M,2.8*M,4.6*M,6);h.rotateX(Math.PI/2);n.push([h,x*M,0,2.3*M])}g.add(b.merge(n,b.nickel()));for(const x of [-12.5,12.5])k.put(g,k.mesh(new T.CircleGeometry(1.5*M,20),b.black()),x*M,0,4.7*M);return g});lab('REMOTE IN',142.9,64);lab('REMOTE OUT',179.6,64);
 const q=()=>HDI_QSFP(k,b,M);group('video',[[238.4,75.8],[263.3,75.8]],q);group('eth',[[295.4,75.8],[320.4,75.8]],q);for(const [x,n] of [[238.4,1],[263.3,2],[295.4,1],[320.4,2]]){lab('NETWORK '+n,x,69);b.put(r,C.led(),P(x+12,79.3),.4)}br(224.8,277.5,'100G 2110 IP VIDEO');br(281.3,334.3,'100G ETHERNET');
 {const g=b.bncs([P(347.4,75.1),P(365.2,75.1)]);r.add(g);k.part('sdi',g,{zoom:5})}lab('1',338.2,67.9,6);lab('2',356.3,67.9,6);br(338.1,374.6,'12G-SDI MONITOR');at(r,C.hdmi(),388.6,77.2,'hdmi');lab('HDMI MONITOR',388.8,84.7);
 /* sides, x = mm behind the front of the ears */
 for(const side of ['front','rear']){const n=side=='front'?1:-1,g=k.group(k.face(root,side,0,0,0),0,0,213*M),A=(o,x,y,z)=>b.put(g,o,[(DP/2-x)*M*n,(YM-y)*M],z*K);
  k.put(g,k.box(44*M,(HM-.4)*M,2.6*M,b.body('#1e2224')),(DP/2-21.8)*M*n,0,1.3*M);for(const y of [11.6,76.8])A(b.screw(12,0,'#25292b'),36.5,y,2.6);A(b.screw(12,0,'#25292b'),20.4,YM,2.6);for(const [x,y] of [[180.8,11.8],[187.1,44.2],[180.8,76.8]])A(b.screw(5.6,0,'#17191b'),x,y,.1)}
 return b};
/* QSFP28 socket with its metal cage */
window.HDI_QSFP=(k,b,M)=>{const T=THREE,g=new T.Group,ni=b.nickel(),o=k.shape([[-10.15,-5.05],[10.15,-5.05],[10.15,5.05],[-10.15,5.05]].map(p=>p.map(v=>v*M))),p=new T.Path;[[-9.3,-4],[9.3,-4],[9.3,4.3],[-9.3,4.3]].forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*M,y*M));p.closePath();o.holes.push(p);g.add(k.ext(o,1.4*M,ni,.12*M));k.put(g,k.box(18.8*M,8.5*M,.1*M,b.black()),0,.1*M,.12*M);k.put(g,k.box(16.6*M,3.4*M,.5*M,b.body('#15181a')),0,-1.6*M,.35*M);k.put(g,k.box(18.4*M,1*M,.6*M,k.mat('#5a5652',{metalness:.8,roughness:.45,envMapIntensity:.4})),0,3.7*M,.4*M);
 const gd=k.mat('#e3b34a',{metalness:.8,roughness:.3});for(const y of [-.55,-1.5])g.add(b.merge([...Array(19)].map((_,i)=>[new T.BoxGeometry(.42*M,.7*M,.08*M),(i-9)*.8*M,y*M,.66*M]),gd));for(const x of [-7,7])k.put(g,k.box(1.6*M,.5*M,.5*M,ni),x*M,5.2*M,.5*M);return g};
