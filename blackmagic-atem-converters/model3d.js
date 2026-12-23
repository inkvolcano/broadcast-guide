/* 3D models of the ATEM converters. */
const AC_TOOLS=(k,s,b)=>{const T=THREE,o={};
 /* sign on a small transparent plane, z = size in units of s */
 o.sign=(n,z,col)=>{const c=document.createElement('canvas');c.width=c.height=128;AC_DRAW(c.getContext('2d'),n,64,64,120,col);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(z*s*1.07,z*s*1.07),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}));return m};
 /* optical module with two LC openings, w x h. d = how far it stands out */
 o.lc=(w,h,d)=>{const g=new T.Group,al=k.mat('#b7b0a4',{metalness:.75,roughness:.4,envMapIntensity:.6}),bl=k.mat('#3a34b8',{roughness:.5,envMapIntensity:.3});k.put(g,k.box(w*s,h*s,d*s,al),0,0,d/2*s);
  for(const x of [-1,1]){const X=x*w*.24;k.put(g,k.box(w*.36*s,h*.56*s,.5*s,b.body('#8b857b')),X*s,h*.03*s,d*s);k.put(g,k.box(w*.28*s,h*.44*s,.5*s,b.black()),X*s,h*.03*s,(d+.3)*s);k.put(g,k.mesh(b.lathe([[w*.085,0],[w*.085,1],[w*.05,1],[w*.045,.2]],18),b.body('#9a958c')),X*s,h*.03*s,(d+.4)*s);k.put(g,k.box(w*.16*s,h*.12*s,.4*s,b.black()),X*.8*s,-h*.38*s,(d+.1)*s)}
  k.put(g,k.box(w*.66*s,h*.11*s,(d*.5+2)*s,bl),0,h*.52*s,(d*.5+.6)*s);for(const x of [-1,1])k.put(g,k.box(w*.035*s,h*.95*s,w*.035*s,b.nickel()),x*w*.51*s,h*.03*s,(d+.6)*s);return g};
 /* socket for a jack: r outer, i hole */
 o.jack=(r,i,c)=>{const g=new T.Group,m=k.mat(c||'#b9bdbf',{metalness:.7,roughness:.35});m.side=T.DoubleSide;g.add(k.mesh(b.lathe([[r,0],[r,r*.14],[r*.9,r*.24],[i*1.05,r*.24],[i,r*.12],[i,-r*.2]],36),m));k.put(g,k.mesh(new T.CircleGeometry(i*1.02*s,30),b.black()),0,0,.03*r*s);return g};
 return o};
const AC_RACK=m=>k=>{
 const s=11/1324,b=BM(k,s),W=1324,H=m.H,L=m.L,T=THREE,u=1324/482.6,io=b.io(u),P=b.map(0,0,W,H),root=k.group(null,0,0,0),X0=m.X0,X1=m.X1,BW=X1-X0,fc=m.c,rc=m.c,bulge=7,A=AC_TOOLS(k,s,b),tb=m.id=='talkback',ink=tb?'#141718':'#0b0c0d';
 const F=k.group(k.face(root,'left',0,0,0),0,0,L/2*s),R=k.group(k.face(root,'right',0,0,0),0,0,L/2*s),bx0=Math.max(m.rx[0],X0),bw=W-2*bx0;
 k.put(root,k.box(bw*s,(H-2)*s,(L-10)*s,b.body(rc)),0,0,-3*s);
 b.rack(F,P,W,H,[17,106],fc,{d:8,z:-9});const f=k.group(F,0,0,bulge*s);b.dome(f,P,X0,X1,H-1,bulge,9,fc);
 const Z=b.domeZ(H,bulge),tilt=y=>-Math.atan((Z(y+1)-Z(y-1))/2),at=(o,x,y,i,z=0,p={})=>{b.put(f,o,P(x,y),Z(y)+z);if(i)k.part(i,o,{zoom:4.4,...p});return o},fl=(o,x,y,z=.9)=>{at(o,x,y,0,z);o.rotation.x=tilt(y);return o},tx=(t,x,y,h,o={})=>fl(k.text(t,{h:h*s,w:o.w||600,color:o.c||ink,align:o.a}),x,y);
 at(io.xlrf(3),...m.xlr,'xlr',-1);fl(A.sign('mic',13,ink),m.mic[0],m.xlr[1]-2);fl(A.sign('hp',15,ink),m.hp[1],m.xlr[1]);
 at(A.jack(9.4,5.4,tb?'#e3e6e6':'#77716c'),m.mic[1],m.xlr[1]-1,'jmic',0);at(A.jack(tb?11:10.6,6.4,tb?'#e3e6e6':'#77716c'),m.hp[0],m.xlr[1]-1,'jhp',0);
 if(tb){const g=new T.Group,a=k.text('12G',{h:13*s,w:700,color:'#f0a020'}),q=k.text('SDI',{h:10*s,w:700,color:'#c9cfd0'});a.position.x=-11*s;q.position.x=14*s;g.add(a,q);b.put(F,g,P(35,61),.3)}
 const key=(id,t,x,y,sg)=>{const g=b.tile(35,26,sg?'':t,{c:'#c3cacb',h:8,d:5});if(sg)k.put(g,A.sign(sg,17,'#15181a'),0,0,(5+1.9)*s);at(g,x,y,id,-1,{press:1});g.rotation.x=tilt(y);const paint=v=>g.userData.lit({green:'#16a02c',red:'#d8180f',dim:'#7f8a8d'}[v]||'#eef4f4');paint();k.screens.push(st=>paint(st?.keys?.[id]))};
 for(let i=1;i<=m.keys;i++){key('p'+i,''+i,m.k0+(i-1)*m.kp,m.ky[0]);key('l'+i,''+i,m.k0+(i-1)*m.kp,m.ky[1])}key('pgm','',m.pgm,m.ky[0],'spk');key('mute','',m.pgm,m.ky[1],'mute');
 {const [a,c,y1,y2]=m.br;for(const [y,e,t] of [[y1,y1+7,'PRESS TO TALK'],[y2,y2-7,'LOCK TO TALK']]){const M=(a+c)/2,g=k.group(f,0,0,(Math.max(Z(y),Z(e))+.2)*s);b.line(g,P,[[a,e],[a,y],[M-32,y]],ink,.8);b.line(g,P,[[M+32,y],[c,y],[c,e]],ink,.8);tx(t,M,y,7)}}
 /* speaker grille over the full height, with the speaker behind it */
 {const [a,c]=m.gr,g=new T.Group,w=c-a;b.dome(g,(x,y)=>[(x-a-w/2)*s,(H/2-y)*s],a,c,H-1,bulge,3,'#14171a');const pt=6.75,hs=[],n=Math.floor((w-6)/pt),rs=Math.floor((H-9)/pt*2);
  for(let r=0;r<rs;r++)for(let i=0;i<n+(r%2?0:1);i++){const x=(i-n/2+(r%2?.5:0))*pt,y=(r-(rs-1)/2)*pt/2,h=new T.CircleGeometry(1.75*s,8);h.translate(x*s,-y*s,(Z(y+H/2)+.25)*s);hs.push([h])}const ho=b.merge(hs,new T.MeshBasicMaterial({color:'#000'}));ho.castShadow=false;g.add(ho);const p=P((a+c)/2,H/2);k.put(f,g,p[0],0,.5*s);k.part('spk',g,{zoom:5})}
 at(b.spin(m.id=='studio'?25:25.5,21),...m.kn,'vol',-1,{turn:1});fl(A.sign('wedge',16,ink),m.kn[0],m.kn[1]+40.5);
 /* rear, seen from behind */
 const w0=m.rx[0],w1=m.rx[1],r=k.group(R,0,0,0),q=k.group(r,0,0,4.6*s),wm=(w0+w1)/2;b.put(r,k.box((w1-w0)*s,(H-10)*s,9*s,b.body(rc)),P(wm,H/2),0);
 const t=(l,x,y,h=6,o={})=>b.text(q,l,P(x,y),h,{c:'#e9eded',...o}),pt=(o,x,y,i,p={})=>{b.put(q,o,P(x,y),0);if(i)k.part(i,o,{zoom:4.2,...p});return o},tri=(x,y)=>{const g=new T.Mesh(new T.ShapeGeometry(k.shape([[-1.6*s,2*s],[-1.6*s,-2*s],[1.9*s,0]])),new T.MeshBasicMaterial({color:'#e9eded'}));b.put(q,g,P(x,y),.6)},
  num=(n,x,y1,y2)=>{t(''+n,x,17,12,{w:600});b.line(q,P,[[x,y1],[x,y2]],'#aeb6b8',.8)};
 pt(b.iecf(m.iec[2],m.iec[3],1),m.iec[0],m.iec[1],'power');pt(io.rca('#e6e8e6'),m.rca[0],m.rca[2],'rca');{const g=io.rca('#b3161c');pt(g,m.rca[1],m.rca[2],'rca')}t('AUDIO MONITORING',(m.rca[0]+m.rca[1])/2,11.5,5.6);t('L',m.rca[0],m.rca[3],5);t('R',m.rca[1],m.rca[3],5);
 pt(b.dc(10.8),...m.dc,'dc');t('+12V BACKUP',m.dc[0],m.dc[1]+18,5.6);t('POWER',m.dc[0],m.dc[1]+23.5,5.6);pt(io.usbm(),...m.usb,'usb');t(tb?'USB':'USB 2.0',m.usb[0],m.dc[1]+23.5,5.6);
 const io2=(x,o)=>{t('OUT',x-21.5,o?18:17,5.4);tri(x-21,o?23.5:23);t('IN',x-22.5,65.5,5.4);tri(x-21,71)};
 if(!tb)[0,215.4,427.6,642.8].forEach((d,i)=>{const n=i+1;num(n,244.5+d,25,107);pt(b.bncs([[0,0]],.93),275+d,33,'sdi'+n);t('SDI OUT',275+d,60.5,6);pt(A.lc(35,28,9),275+d,88,'opt'+n);t('OPTICAL OUT/IN',275+d,113,6);
  pt(io.xlrm(3),338+d,65.5,'xl'+n);pt(io.xlrm(3),404.8+d,65.5,'xr'+n);t('L',335+d,105.5,5);t('R',405+d,105.5,5);b.bracket(q,P,306.5+d,434+d,113.5,'ANALOG AUDIO OUT',{h:6,tw:62,end:6,c:'#aeb6b8'})});
 else for(let i=0;i<8;i++){const d=i*102.3,n=i+1;num(n,269+d,25,109);pt(b.bncs([[0,0]],.93),294.2+d,38.7,'sdi'+n);t(`SDI ${n} OUT`,294.2+d,12.500,5.6);t('CAM SDI',343.200+d,12.500,5.6);pt(b.bncs([[0,0]],.93),343.200+d,38.700,'co'+n);pt(b.bncs([[0,0]],.93),343.200+d,87.300,'ci'+n);io2(343.200+d,1);
  const g=new T.Group,a=A.lc(35,27,9),c=io.sfp();g.add(a,c);k.extra('sfp',a);k.extra('sfp',c,true);pt(g,294.200+d,85,'opt'+n);t('CAM OPT',294.200+d,105.200,5.400);t('OUT/IN',294.200+d,110.400,5.400)}
 t('AES/EBU TALKBACK LOOPS',(m.loops[1]+m.loops[2])/2,tb?9:7,5);
 m.loops.forEach((x,i)=>{const a=['pgm','mic','hp'][i];pt(b.bncs([[0,0]],.93),x,m.ly[0],a+'o');pt(b.bncs([[0,0]],.93),x,m.ly[1],a+'i');io2(x,tb);b.bracket(q,P,x-22,x+22,tb?113:113.5,['PGM SDI','MIC','H/PHONE'][i],{h:5.6,tw:30,end:6,c:'#aeb6b8'})});
 for(const side of ['front','rear']){const g=side=='front'?1:-1,a=k.group(k.face(root,side,0,0,0),0,0,bw/2*s),x=v=>(L/2-v)*s*g,y=v=>(H/2-v)*s,[v1,v2,w1,w2,pi]=m.side.v,hs=[],ry=pi*.7,nr=Math.round((w2-w1)/ry),nc=Math.round((v2-v1)/pi);
  /* round air holes: rows shifted by half a step */
  for(let r=0;r<=nr;r++)for(let i=0;i<=nc-(r%2);i++){const h=new T.CircleGeometry(pi*.36*s,12);h.translate(x(v1+(i+(r%2)/2)*pi),y(w1+r*ry),.4*s);hs.push([h])}const vt=b.merge(hs,b.black());vt.castShadow=false;a.add(vt);k.part('vent',vt,{zoom:8});
  for(const v of m.side.s.slice(0,2))b.put(a,b.screw(9,1,'#2b2f32'),[x(v),y(m.side.s[2])],.2)}
};
/* Camera Converter, in millimeters: 203 wide, 27.9 high, 113 deep without the optical module. px = pixels of the size picture. */
const AC_CAM=k=>{
 const s=11/203,b=BM(k,s),T=THREE,W=203,H=27.9,D=113,px=203/837,io=b.io(1),root=k.group(null,0,0,0),A=AC_TOOLS(k,s,b),al=k.mat('#757c80',{metalness:.5,roughness:.42,envMapIntensity:.5}),al2=al.clone();al2.side=T.DoubleSide;
 const F=k.face(root,'left',0,0,D/2*s),R=k.face(root,'right',0,0,-D/2*s),top=k.face(root,'top',0,H/2*s,0),base=k.face(root,'bottom',0,-H/2*s,0),FP=(x,y)=>[(x*px-W/2)*s,(H/2-y*px)*s];
 const q=203/1318,RX=x=>(x-1)*q-W/2,RY=y=>H/2-(y-217)*q,B1=RX(262),B2=RX(860);
 /* outline of one level: list of [x, z, nx, nz, tag]; the straight back is split where the raised part of the back sits */
 const N=12,out=(i,r)=>{const a=W/2-i,c=D/2-i,p=[],cor=(cx,cz,a0)=>{for(let n=0;n<=N;n++){const t=a0+n/N*Math.PI/2;p.push([cx+r*Math.cos(t),cz+r*Math.sin(t),Math.cos(t),Math.sin(t)])}};cor(a-r,c-r,0);cor(-a+r,c-r,Math.PI/2);cor(-a+r,-c+r,Math.PI);p.push([-B2,-c,0,-1],[-B1,-c,0,-1]);cor(a-r,-c+r,Math.PI*1.5);return p};
 const gap=3*(N+1),lv=[[0,8.3,9],[4.6,0,15.5],[22,0,15.5],[27.9,10.4,7]].map(([y,i,r])=>[H/2-y,out(i,r)]),pos=[],nor=[];
 for(let j=0;j<3;j++){const [y1,a]=lv[j],[y2,c]=lv[j+1],n=a.length;for(let i=0;i<n;i++){if(i==gap)continue;const e=(i+1)%n,sl=(p,o)=>{const dr=Math.hypot(o[0],o[1])-Math.hypot(p[0],p[1]);return dr},d1=j==0?8.3:j==2?-10.4:0,h=y1-y2,ny=d1/h,N3=p=>{const l=Math.hypot(1,ny);return[p[2]/l,ny/l,p[3]/l]},v=[[a[i],y1],[a[e],y1],[c[e],y2],[c[i],y2]];for(const w of [0,1,2,0,2,3]){const [p,y]=v[w];pos.push(p[0]*s,y*s,p[1]*s);nor.push(...N3(p))}}}
 const cap=(L,y,up)=>{for(let i=1;i<L.length-1;i++)for(const p of up?[L[0],L[i+1],L[i]]:[L[0],L[i],L[i+1]]){pos.push(p[0]*s,y*s,p[1]*s);nor.push(0,up?1:-1,0)}};cap(lv[0][1],H/2,1);cap(lv[3][1],-H/2,0);
 {const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));root.add(k.mesh(g,al2))}
 /* shape with the S-curves at its ends: full band between y1 and y2, raised to a1, a2 in the middle */
 const swell=(xl,xr,c1,c2,l,y1,y2,a1,a2)=>{const g=new T.Shape,X=v=>v*s,C=(xa,ya,xb,yb)=>g.bezierCurveTo(X((xa+xb)/2),X(ya),X((xa+xb)/2),X(yb),X(xb),X(yb));g.moveTo(X(xl),X(y2));g.lineTo(X(c1),X(y2));C(c1,y2,c1+l,a2);g.lineTo(X(c2-l),X(a2));C(c2-l,a2,c2,y2);g.lineTo(X(xr),X(y2));g.lineTo(X(xr),X(y1));g.lineTo(X(c2),X(y1));C(c2,y1,c2-l,a1);g.lineTo(X(c1+l),X(a1));C(c1+l,a1,c1,y1);g.lineTo(X(xl),X(y1));g.closePath();return g};
 const fy=y=>H/2-y*px;k.put(F,k.ext(swell(-90*px*3,90*px*3,95*px-W/2,740*px-W/2,26*px,H/2-4.7,H/2-21.9,fy(14),fy(98)),5*s,al,0),0,0,-4.95*s);
 {const sh=swell(-W/2+16,W/2-16,B1,B2,63*q,H/2-4.7,H/2-21.9,RY(227),RY(387)),x1=RX(306)*s,x2=RX(828)*s,y1=RY(373)*s,y2=RY(240)*s,r=3*s,h=new T.Path;h.moveTo(x1+r,y1);h.lineTo(x2-r,y1);h.absarc(x2-r,y1+r,r,-Math.PI/2,0);h.lineTo(x2,y2-r);h.absarc(x2-r,y2-r,r,0,Math.PI/2);h.lineTo(x1+r,y2);h.absarc(x1+r,y2-r,r,Math.PI/2,Math.PI);h.lineTo(x1,y1+r);h.absarc(x1+r,y1+r,r,Math.PI,Math.PI*1.5);sh.holes.push(h);k.put(R,k.ext(sh,9*s,al,0),0,0,-8.95*s);
  const w=x2-x1,hh=y2-y1,cx=(x1+x2)/2,cy=(y1+y2)/2;k.put(R,k.frame(w+.6*s,hh+.6*s,14*s,.5*s,r,al2),cx,cy,-21.5*s);k.put(R,k.box(w+.4*s,hh+.4*s,1*s,al),cx,cy,-21.5*s)}
 /* line where the two halves meet */
 {const p=[],c=[],o=out(-.04,15.5),y=H/2-13.6;for(let i=0;i<o.length;i++){if(i==gap)continue;const e=o[(i+1)%o.length],a=o[i];for(const w of [[a,.09],[e,.09],[e,-.09],[a,.09],[e,-.09],[a,-.09]])p.push(w[0][0]*s,(y+w[1])*s,w[0][1]*s)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({color:'#6d7377',side:T.DoubleSide}));root.add(m)}
 /* front panel */
 const at=(o,x,y,i,z=0,p={})=>{k.put(F,o,...FP(x,y),z*s);if(i)k.part(i,o,{zoom:3.4,...p});return o};
 at(k.rbox(567*px*s,58*px*s,.35*s,1.6*s,b.body('#292624'),.1*s),418.5,55,0,.05);
 const lamp=(x,y,id,on)=>{const m=k.mesh(new T.CircleGeometry(.62*s,18),new T.MeshBasicMaterial({color:'#1c3a22'}));m.castShadow=false;const g=new T.Group;g.add(m);at(g,x,y,0,.5);const p=st=>m.material.color.set((st?.led?st.led[id]:on)?'#5cf57c':'#1c3a22').convertSRGBToLinear();p();k.screens.push(p);return g};
 {const g=k.group(F,0,0,0);g.add(...[163,173.6,183.7,194].map((x,i)=>{const o=lamp(x,62,'bat'+(i+1),1);return o}));k.put(g,A.sign('bat',4.4,'#e6e3e0'),...FP(179,51),.5*s);k.part('bat',g,{zoom:3})}
 for(const [x,id,t] of [[230,'optical','OPTICAL'],[266.5,'video','VIDEO']]){const g=k.group(F,0,0,0);g.add(lamp(x,62,id,1));k.put(g,k.text(t,{h:2.1*s,w:600,color:'#e6e3e0'}),...FP(x,51),.5*s);k.part(id,g,{zoom:3})}
 for(const [x,id,sg] of [[325,'cpgm'],[382,'vdn','mic'],[439,'vup','mic'],[496,'cpow','power'],[553.5,'cnum','cam'],[610.5,'chp','hp'],[667,'cptt']]){const g=new T.Group,c=k.rbox(39*px*s,41*px*s,1.1*s,1.3*s,b.body('#3b3836',{roughness:.6}),.3*s);c.material=c.material.clone();g.add(k.rbox(41*px*s,43*px*s,.25*s,1.5*s,b.body('#2c2927'),0),c);
  let ic;if(sg){ic=A.sign(sg,id=='cnum'?8:6.6,'#ffffff');k.put(g,ic,(id[0]=='v'?-.6:0)*s,(id[0]=='v'?-.6:0)*s,1.6*s);if(id[0]=='v')k.put(g,k.text(id=='vup'?'+':'–',{h:4*s,w:700,color:'#fff'}),2.9*s,2.6*s,1.6*s)}else{ic=k.text(id=='cpgm'?'PGM':'PTT',{h:2.8*s,w:700,color:'#ffffff'});k.put(g,ic,0,0,1.6*s)}
  ic.material=ic.material.clone();const p=st=>{const v=st?.keys?st.keys[id]:id=='cpow'?1:0;ic.material.color.set(v?id=='cpow'?'#4dff6e':'#ffffff':'#b9b4af').convertSRGBToLinear();c.material.emissive?.set(v&&id!='cpow'?'#7a746e':'#000').convertSRGBToLinear()};p();k.screens.push(p);at(g,x,55,id,.3,{press:1})}
 /* back */
 const rt=(o,x,y,i,z=0,p={})=>{k.put(R,o,RX(x)*s,RY(y)*s,z*s);if(i)k.part(i,o,{zoom:3.2,...p});return o};
 rt(A.jack(5.5,3.4,'#181a1b'),111,302,'al');rt(A.jack(5.5,3.4,'#181a1b'),227,302,'ar');for(const [x,i] of [[357,'csi'],[616,'cso']])rt(b.bncs([[0,0]],1/3.007),x,304,i,-20.8);rt(io.hdmi(),487,321,'chi',-20.8);rt(io.hdmi(),747,321,'cho',-20.8);
 rt(A.jack(3.05,1.9,'#181a1b'),864,329,'cmic');rt(A.jack(3.05,1.9,'#181a1b'),943,329,'chead');rt(A.lc(14,10.4,8.2),1029,313,'copt');rt(io.usbm(),1136,332,'cusb');rt(b.dc(4.3),1220,312,'cdc');
 /* names on the top, read from behind */
 const back=k.group(top,0,0,.05*s);back.rotation.z=Math.PI;const nm=(o,x,dy=0)=>k.put(back,o,RX(x)*s,(-D/2+13+dy)*s,0),L=(t,x,dy)=>nm(k.text(t,{h:2.1*s,w:700,color:'#2b2f31'}),x,dy);
 L('AUDIO IN',169);for(const [t,x] of [['L',112],['R',226]]){L(t,x);const r=new T.Mesh(new T.RingGeometry(1.35*s,1.6*s,24),new T.MeshBasicMaterial({color:'#2b2f31'}));nm(r,x)}L('SDI IN',357);L('HDMI IN',487);L('SDI OUT',616);L('HDMI OUT',747);nm(A.sign('mic',4.200,'#2b2f31'),864);nm(A.sign('hp',4.200,'#2b2f31'),943);L('OPTICAL',1029,1.1);L('OUT / IN',1029,-1.1);nm(A.sign('usb',5,'#2b2f31'),1136);L('POWER',1220,1.100);L('+12V',1220,-1.100);
 /* tally lights on both sides */
 for(const side of ['front','rear']){const f=k.face(root,side,(side=='rear'?W/2:-W/2)*s,0,0),g=new T.Group,m=k.mesh(new T.CircleGeometry(1.75*s,28),new T.MeshBasicMaterial({color:'#4c5153'}));m.castShadow=false;g.add(k.mesh(b.lathe([[2,0],[2,.15],[1.7,.15]],28),b.body('#6b7072')));k.put(g,m,0,0,.2*s);const p=st=>m.material.color.set(st?.tally?'#ff2a20':'#4c5153').convertSRGBToLinear();p();k.screens.push(p);k.put(g,k.text('TALLY',{h:2.6*s,w:700,color:'#202426'}),0,3.900*s,.12*s);k.put(f,g,0,(H/2-13.6)*s,.05*s);k.part('tally',g,{zoom:4})}
 {const g=k.group(base,0,0,0),z=c=>c*113/444-D/2;for(const x of [90*px-W/2,W/2-90*px])for(const c of [90,356])k.put(g,k.mesh(b.lathe([[10.5,0],[10.5,.9],[9.900,1.200],[0,1.200]],36),b.body('#17191a')),x*s,-z(c)*s,0);k.part('cfeet',g,{zoom:9})}
};
/* Microphone Converter: 174.3 x 125 x 36.5 mm housing, 4 mm feet */
const AC_COMBO=(k,b)=>{const T=THREE,s=b.s,g=new T.Group,bl=b.body('#22272a'),dk=b.body('#14181a'),mv=(o,x,y,z=0)=>k.put(g,o,x*s,y*s,z*s);bl.side=T.DoubleSide;
 mv(k.mesh(b.lathe([[11.4,0],[11.4,1.300],[10.8,1.900],[9.7,1.900],[9.400,1.300],[9.400,0]],52),bl),0,0);mv(k.mesh(b.lathe([[9.400,.4],[8.300,.7],[3.700,.7],[3.300,.500],[3.300,-.2]],44),dk),0,0);mv(k.mesh(new T.CircleGeometry(3.350*s,30),b.black()),0,0,.1);
 for(const [x,y,a] of [[-5.3,0,0],[5.3,0,0],[0,-5.300,1]]){const o=k.rbox((a?2.200:2.600)*s,(a?2.600:2.200)*s,.12*s,1*s,b.black(),0);mv(o,x,y,.66)}mv(k.box(2.200*s,1.500*s,.2*s,b.black()),0,8.200,.6);
 mv(k.rbox(9.600*s,4.300*s,2.300*s,1*s,k.mat('#d3d6d5',{metalness:.45,roughness:.35,envMapIntensity:.5}),.3*s),0,14.700,.6);mv(k.box(4.600*s,2.500*s,1.500*s,b.nickel()),0,11.800,.9);mv(k.text('PUSH',{h:2.500*s,w:700,color:'#7b8184'}),0,14.700,3.250);
 for(const [x,y] of [[-8.900,9.400],[10,-10.300]])mv(b.screw(2.300,1,'#2b3033'),x,y,.1);const l=new T.Group;k.put(l,k.mesh(new T.CircleGeometry(.95*s,16),b.black()),0,0,.05*s);mv(l,-11.200,-10.300);return g};
const AC_LEG=(c,W,H)=>{const w='#e9ecec',F=(z,q=700)=>c.font=`${q} ${z}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`,T=(t,x,y,z,a='center')=>{F(z);c.textAlign=a;c.fillText(t,x,y)},x0=W*.09,x1=W*.99,m=(x0+x1)/2;c.clearRect(0,0,W,H);c.textBaseline='middle';c.fillStyle=c.strokeStyle=w;c.lineWidth=5;c.beginPath();c.moveTo(x0+20,4);c.arcTo(x1,4,x1,H,20);c.arcTo(x1,H-4,x0,H-4,20);c.arcTo(x0,H-4,x0,4,20);c.arcTo(x0,4,x1,4,20);c.closePath();c.stroke();T('ATEM',x0+30,34,42,'left');c.fillRect(x0+28,59,(x1-x0)-60,3);T('Microphone Converter',x0+30,86,42,'left');
 let y=H*.122;for(const [t,x] of [['OFF',(x0+m)/2],['ON',(x1+m)/2]]){c.fillRect(x-(m-x0)*.47,y+4,(m-x0)*.94,H*.045);c.fillStyle='#15181a';T(t,x,y+H*.028,32);c.fillStyle=w}y+=H*.053;const g=H*.03,h=(H-4-y-4*g)/8;let n=8;for(let i=4;i;i--){c.fillRect(x0,y,x1-x0,g);c.fillStyle='#15181a';T('INPUT '+i,m,y+g/2+1,24);c.fillStyle=w;y+=g;for(const r of [['PHANTOM PWR','OFF','ON'],['','LINE','MIC']]){T(''+n--,x0-34,y+h/2,32);[(x0+m)/2,(x1+m)/2].forEach((x,j)=>{if(r[0]){T(r[0],x,y+h*.28,22);T(r[1+j],x,y+h*.66,32)}else T(r[1+j],x,y+h/2,32)});c.save();c.setLineDash([6,5]);c.lineWidth=3;c.beginPath();c.moveTo(m,y);c.lineTo(m,y+h);c.stroke();c.restore();y+=h;if(r[0])c.fillRect(x0,y-1.500,x1-x0,3)}}};
const AC_MIC={W:174.3,D:125,H:36.5,s:.055,c:'#1b1e20',ce:'#1b1e20',lh:2.500,dip:1,dipx:.438,dipw:.125,dipy:-6.3,sw:[0,0,0,0,1,1,1,1],screws:[.243,.757],screws2:[.243,.757],scy:-5.6,
 L:[[.17,1],[.39,2],[.61,3],[.832,4]].map(([v,n])=>['q',v,'in'+n,'MIC/LINE '+n,{y:.9,x:5}]),
 R:[['h',.125,'hdmi','MONITOR OUT',{y:-8.6,x:5}],['n',.289,'madio','MADI OUT',{y:-5.8,flat:1,x:5}],['o',.362,'led2','',{y:-9.600}],['n',.436,'madii','MADI IN',{y:-5.8,flat:1,x:5}],['c',.604,'usbc','USB',{y:-11,x:5}],['o',.604,'led1','',{y:-4}],['r',.763,'eth','ETHERNET',{y:-5.600,x:5}],['l',.9,'mdc','POWER +12V',{y:-5.8,x:5}]],
 names:[['ATEM',.276,.414,9.8,'#f7a11a',700,.459],['MICROPHONE',.276,.4976,9.8,'#eef0f0',700,.734],['CONVERTER',.276,.579,9.8,'#eef0f0',700,.686]],
 dsub:(k,b)=>AC_COMBO(k,b),
 extra(k,b,F,P){const s=b.s,g=k.group(F.base,0,0,0),M=(x,v)=>[(174.3/2-x)*s,(125/2-v)*s],T=THREE;g.rotation.z=Math.PI;/* read with the MADI end on the left */
  const f=k.group(g,0,0,0);for(const x of [19.2,155])for(const v of [19.5,105])k.put(f,k.mesh(b.lathe([[10,0],[10,1.500],[7.400,3.900],[6.800,4],[0,4]],40),b.body('#26292b')),(x-174.3/2)*s,(62.5-v)*s,0);k.part('mfeet',f,{zoom:9});
  const m=k.screen(44*s,74*s,700,AC_LEG);m.material.transparent=true;m.material.depthWrite=false;k.put(g,m,(85.300-174.3/2)*s,(62.5-56.500)*s,.12*s);k.part('mleg',m,{zoom:7})}};
const AC_BUILD=m=>m.id=='camera'?AC_CAM:m.id=='mic'?CONV(AC_MIC):AC_RACK(m);
