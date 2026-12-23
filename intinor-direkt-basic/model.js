/* 3D models of the Intinor Direkt link/router NDI basic and the Direkt router lite.
   Intinor publishes no size for these units. All numbers are pixels of Intinor's straight front and rear photos, scaled to 1900 px wide,
   so the model has the right proportions but no real scale. The depth is worked out from the angled photos (basic: about 0.62 x the width, lite: about 0.79). */
window.IB_BUILD=(k,m)=>{
 const T=THREE,lite=m=='lite',P=lite?.0036:.004,mm=lite?.0454:.0448,b=BM(k,mm/2.743);
 const dim=(c,f)=>'#'+new T.Color(c).convertSRGBToLinear().multiplyScalar(f).convertLinearToSRGB().getHexString();
 const col=(c,f=.45)=>k.mat(dim(c,f),{roughness:.85,envMapIntensity:.12}),body=b.body('#222527'),black=b.black(),pit=b.body('#0a0b0c'),chrome=k.mat('#a3a5a3',{metalness:1,roughness:.26,envMapIntensity:.62}),gold=k.mat('#dcae45',{metalness:.85,roughness:.27,envMapIntensity:.9}),blk=b.body('#15181a',{roughness:.45}),blue=col('#0a5bd0',.36),white='#eef1f1';
 const put=(f,o,x,y,z=0)=>k.put(f,o,x*P,y*P,z*P),box=(w,h,d,c)=>k.box(w*P,h*P,d*P,c),rb=(w,h,d,r,c,v=1)=>k.rbox(w*P,h*P,d*P,r*P,c,v*P),cyl=(r,h,c)=>k.cyl(r*P,h*P,c),frame=(w,h,d,t,r,c)=>k.frame(w*P,h*P,d*P,t*P,r*P,c);
 const lathe=(p,c,n=36)=>{const g=new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*P,z*P)),n);g.rotateX(Math.PI/2);c=c.clone();c.side=T.DoubleSide;return k.mesh(g,c)};
 const hex=(r,h,c,a=0)=>{const g=new T.CylinderGeometry(r*P,r*P,h*P,6);g.rotateX(Math.PI/2);g.rotateZ(a);g.translate(0,0,h/2*P);return k.mesh(g,c)};
 const sh=p=>k.shape(p.map(q=>q.map(v=>v*P))),hole=p=>new T.Path(p.map(q=>new T.Vector2(q[0]*P,q[1]*P)));
 const rr=(x,y,w,h,r)=>{const o=[];for(const [cx,cy,a] of [[x+w/2-r,y+h/2-r,0],[x-w/2+r,y+h/2-r,1],[x-w/2+r,y-h/2+r,2],[x+w/2-r,y-h/2+r,3]])for(let i=0;i<=5;i++){const t=(a+i/5)*Math.PI/2;o.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return o};
 const flat=(p,holes,d,c)=>{const s=sh(p);holes.forEach(q=>s.holes.push(hole(q)));return k.ext(s,d*P,c,0)};
 const txt=(f,t,x,y,h,o={})=>put(f,k.text(t,{h:h*.8*P,color:white,w:700,...o}),x,y,1.2);
 const line=(f,pts,t=5)=>{const l=[];for(let i=0;i<pts.length-1;i++){const [a,c]=pts[i],[d,e]=pts[i+1],L=Math.hypot(d-a,e-c),g=new T.PlaneGeometry((L+t)*P,t*P);g.rotateZ(Math.atan2(e-c,d-a));l.push([g,(a+d)/2*P,(c+e)/2*P,1.2*P])}const o=b.merge(l,new T.MeshBasicMaterial({color:white,toneMapped:false}));o.castShadow=false;f.add(o);return o};
 const arc=(x,y,r,a,e,n=20)=>Array.from({length:n+1},(_,i)=>{const t=a+(e-a)*i/n;return[x+r*Math.cos(t),y+r*Math.sin(t)]});
 const sym={usb(f,x,y,w=70){line(f,[[x-w/2,y],[x+w/2,y]],4);line(f,[[x+w/2-9,y+6],[x+w/2,y],[x+w/2-9,y-6]],4);line(f,arc(x-w/2+3,y,4,0,6.3,10),7);line(f,[[x-w*.24,y],[x-w*.08,y+13],[x+w*.1,y+13]],4);line(f,[[x-w*.05,y],[x+w*.08,y-13],[x+w*.2,y-13]],4);line(f,arc(x+w*.12,y+13,2.5,0,6.3,8),5);line(f,[[x+w*.2,y-13],[x+w*.24,y-13]],9)},
  power(f,x,y,r,c){const a=line(f,arc(x,y,r,Math.PI/2+.75,Math.PI*2.5-.75,30),c?9:3.4),d=line(f,[[x,y+r*.15],[x,y+r*1.12]],c?9:3.4);if(c)for(const o of [a,d])o.material.color.set(c).convertSRGBToLinear()}};
 const root=k.group(null,0,0,0);
 /* USB-A socket in its opening */
 const usba=(w,h,c)=>{const g=new T.Group;g.add(box(w,h,1,black));put(g,frame(w,h,6,5,4,chrome),0,0,0);put(g,box(w*.8,h*.3,9,c||blk),0,c?-h*.12:-h*.02,1);const t=[];for(let i=0;i<4;i++)t.push([b.bx(1.6,.9,1),(i-1.5)*w*.17*P,h*.2*P,10*P]);g.add(b.merge(t,k.mat('#8a7a4a',{metalness:.7,roughness:.4})));return g};
 const usbc=(w=80,h=30)=>{const g=new T.Group;g.add(rb(w,h,1,h*.48,black,0));g.add(frame(w,h,6,4,h*.48,chrome));put(g,rb(w*.62,h*.24,5,2,b.body('#3a3f42'),0),0,0,1);return g};
 const trap=(w,h,c,both)=>{const p=both?[[-w/2,h/2],[w/2,h/2],[w/2,-h*.02],[w/2-h*.36,-h/2],[-w/2+h*.36,-h/2],[-w/2,-h*.02]]:c,s=e=>p.map(([x,y])=>[x*e,y*(1-(1-e)*w/h)]),g=new T.Group;g.add(flat(p.slice().reverse(),[],1,black));g.add(flat(p.slice().reverse(),[s(.93).reverse()],7,chrome));put(g,box(w*.72,h*.2,8,b.body('#2a2e30')),0,h*.06,1);return g};
 const rj=(w,h,tab,led)=>{const g=new T.Group,iw=w*(tab?.455:.41),ih=h*(tab?.45:.42),nw=tab?w*.24:w*.27,o=[[-iw,ih],[iw,ih],[iw,-ih*.35],[nw,-ih*.35],[nw,-ih],[-nw,-ih],[-nw,-ih*.35],[-iw,-ih*.35]].reverse();g.add(box(w*.96,h*.96,1,black));g.add(flat(rr(0,0,w,h,2),[o],9,k.mat(tab?'#85888a':'#a19f99',{metalness:.9,roughness:.36,envMapIntensity:.5})));const c=[];for(let i=0;i<8;i++)c.push([b.bx(.7,4.4,1),(i-3.5)*w*.07*P,ih*.62*P,2*P]);g.add(b.merge(c,gold));if(led)for(const [x,q] of [[-1,'#8c8a84'],[1,'#d8a514']])put(g,box(w*.25,h*.17,11,col(q,.6)),x*w*.345,-h*.38,0);return g};
 const jack=r=>{const g=new T.Group,chrome=k.mat('#6f7172',{metalness:.95,roughness:.35,envMapIntensity:.5});g.add(lathe([[r,0],[r,10],[r*.9,14],[r*.72,14],[r*.7,2],[0,2]],chrome));put(g,lathe([[r*.2,0],[r*.2,11],[r*.1,13],[0,13]],gold,16),0,0,1);return g};
 const cross=(r,c=blk)=>{const g=new T.Group;g.add(lathe([[r,0],[r,2],[r*.86,6],[r*.5,8],[0,8.4]],c));for(const a of [0,1])put(g,box(a?r*.2:r*.9,a?r*.9:r*.2,.6,black),0,0,8.2);return g};
 const part=(f,id,o,x,y,z=0,zoom=4)=>{put(f,o,x,y,z);k.part(id,o,{zoom})};

 if(!lite){
  const D=1140,Y=y=>364.5-y,X=x=>x-928.5,Q=10,F=k.face(root,'left',0,0,D/2*P),R=k.face(root,'right',0,0,-D/2*P),A=k.face(root,'rear',924.5*P,0,0),rx=x=>(x-950)*.978,ry=y=>Y((y-100)*.978+97);
  /* cross section of the housing, read off the front photo: 30 fins on top, seven slots in each side */
  const pt=[],arcp=(cx,cy,r,a,e)=>{for(let i=0;i<=6;i++){const t=a+(e-a)*i/6;pt.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}};
  const side=s=>{const l=[];l.push([s*880,Y(632)],[s*880,Y(626)],[s*908,Y(626)],[s*908,Y(542)]);for(let i=6;i>=0;i--){const c=Y(271+42.3*i);l.push([s*(i==6?908:922),c-13]);for(let j=0;j<=6;j++){const t=-Math.PI/2+Math.PI*j/6;l.push([s*(886-11*Math.cos(t)),c+13*Math.sin(t)])}l.push([s*922,c+13])}l.push([s*924.5,Y(240)]);return l};
  const L=side(-1),Rr=side(1);pt.push(...Rr);
  const n=30,pitch=62.6,fx=i=>-907.7+i*pitch,ft=15.5,top=Y(97);
  for(let i=n-1;i>=0;i--){const x=fx(i),t0=ft*.72,w=i==n-1?924.5-x:ft,v=i==0?x+924.5:ft;
   arcp(x+w-8,top-8,8,0,Math.PI/2);arcp(x-v+8,top-8,8,Math.PI/2,Math.PI);
   if(i>0){const c=(x+fx(i-1))/2,r=pitch/2-ft,bt=Y(i==1||i==n-1?207:i==2||i==n-2?184:i==3||i==n-3?207:216)+r;for(let j=0;j<=8;j++){const t=-Math.PI*j/8;pt.push([c+r*Math.cos(t),bt+r*Math.sin(t)])}}}
  pt.push(...L.reverse());
  const G=new T.Group,win=rr(X(929),Y(434),1718,376,8),rwin=rr(rx(948),ry(444),1756*.978,384*.978,10);root.add(G);
  const core=flat(pt,[],D-2*Q,body);k.put(G,core,0,0,(-D/2+Q)*P);const ff=flat(pt,[win],Q,body);k.put(G,ff,0,0,(D/2-Q)*P);const rf=flat(pt,[rwin.map(([x,y])=>[-x,y]).reverse()],Q,body);k.put(G,rf,0,0,-D/2*P);
  k.part('housing',G,{zoom:11});
  /* fine grooves along the outer fins, visible in the angled photos */
  {const g=new T.Group,l=[];for(const s of [-1,1])for(let i=0;i<13;i++){const e=new T.BoxGeometry(2.4*P,2.6*P,(D-4)*P);l.push([e,s*924.6*P,Y(118+i*9.4)*P,0])}g.add(b.merge(l,b.body('#222527')));root.add(g);k.part('heatsink',g,{zoom:10,el:.6})}
  {const h=new T.Mesh(new T.BoxGeometry(1840*P,112*P,(D-6)*P),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.position.set(0,Y(155)*P,0);h.castShadow=false;const g=new T.Group;g.add(h);root.add(g);k.part('heatsink',g,{zoom:10,el:.6})}
  /* ---------- front ---------- */
  const usb=[[614,379],[614,473],[1547,379],[1547,473]],cc=[[438,374],[1012,377]],st=m=='routerbasic'?blue:b.body('#262220');
  put(F,flat(win.map(p=>p),[...usb.map(([x,y])=>rr(X(x),Y(y),160,82,20)),...cc.map(([x,y])=>rr(X(x),Y(y),109,56,20)),rr(X(307),Y(374),85,75,20)],8,st),0,0,-Q+1);
  put(F,box(1700,360,1,pit),X(929),Y(434),-Q);
  usb.forEach(([x,y],i)=>part(F,i<2?'usbf3':'usbf2',usba(146,62,i<2?col('#35aed0',.42):null),X(x),Y(y),-Q+1));
  cc.forEach(([x,y])=>part(F,'usbc',usbc(),X(x),Y(y),-Q+1));
  {const g=new T.Group;g.add(rb(72,64,1.5,14,black,0));g.add(lathe([[27,0],[27,5],[21,5],[19,1]],b.body('#1f2224'),30));for(const [x,y] of [[0,-16],[-15,8],[13,12]])put(g,box(10,10,4,gold),x,y,1);part(F,'ifb',g,X(307),Y(374),-Q+1)}
  txt(F,'IFB',X(307),Y(316),31);txt(F,m=='routerbasic'?'DIREKT\nROUTER BASIC':'DIREKT\nLINK BASIC',X(187),Y(487),37,{align:'left'});
  /* fabric flag in the seam beside the front */
  {const g=new T.Group,yl=k.mat(dim('#f6d512',.45),{roughness:.9,envMapIntensity:.1}),bl=k.mat(dim('#1457bd',.45),{roughness:.9,envMapIntensity:.1});g.add(box(107,172,5,bl));put(g,box(107.6,22,6,yl),0,24,0);put(g,box(22,172.6,6,yl),4,0,0);put(F,g,X(1842),Y(396),.5)}
  /* ---------- rear ---------- */
  put(R,box(1750*.978,380*.978,1,pit),rx(948),ry(444),-Q);
  const dbx=rx(405),dby=ry(552),sock=[[921,393],[921,485]];
  put(R,flat(rwin,[...sock.map(([x,y])=>rr(rx(x),ry(y),147,64,4)),rr(rx(1673),ry(574),78,38,14)],6,b.body('#1d1f20',{roughness:.7})),0,0,-Q+1);const z=-Q+7;
  for(const [x,y] of [[111,287],[107,583],[1787,290],[1798,588]])put(R,cross(27),rx(x),ry(y),z);
  for(const x of [147,1752]){const g=new T.Group;g.add(lathe([[40,0],[40,2],[34,8],[20,13],[0,15]],b.body('#0c0d0e',{roughness:.35})));part(R,'ant',g,rx(x),ry(402),z);txt(R,'ANT',rx(x+2),ry(483),44,{w:500})}
  txt(R,'POWER',rx(426),ry(333),37,{w:500});txt(R,'COM',rx(401),ry(469),42,{w:500});txt(R,'HDMI',rx(1150),ry(336),37,{w:500});
  {const g=new T.Group;for(const y of [378,427])put(g,lathe([[17,0],[17,3],[13,5],[0,5]],col('#6f6a68',.25)),rx(352),ry(y));put(R,g,0,0,z);k.part('leds',g,{zoom:4,at:[rx(352)*P,ry(402)*P,.1]})}
  {const x=rx(313),y=ry(377);line(R,[[x-9,y+7],[x-9,y-8],[x+9,y-8],[x+9,y+7]],3);line(R,arc(x,y+7,9,0,6.3).map(([a,c])=>[a,y+7+(c-y-7)*.45]),3)}sym.power(R,rx(314),ry(427),11);
  part(R,'power',(()=>{const g=new T.Group;g.add(lathe([[34,0],[34,1.5],[31,1.5]],black));g.add(lathe([[29.5,0],[29.5,8],[26,11],[0,11]],b.body('#121415',{roughness:.5})));return g})(),rx(429),ry(402),z);
  part(R,'dc',jack(39),rx(740),ry(405),z);{const x=rx(672),y=ry(404);line(R,[[x-10,y+14],[x+10,y+14],[x+10,y-5],[x,y-15],[x-10,y-5],[x-10,y+14]],3.2);line(R,[[x-5,y+15],[x-5,y+23]],3.6);line(R,[[x+5,y+15],[x+5,y+23]],3.6);line(R,[[x,y-15],[x,y-28]],3.2);line(R,[[x+3,y+9],[x-3,y],[x+3,y],[x-3,y-8]],2.6)}
  sock.forEach(([x,y])=>part(R,'usbr',usba(143,60),rx(x),ry(y),-Q+1));sym.usb(R,rx(920),ry(335));sym.usb(R,rx(920),ry(549));
  part(R,'hdmi',trap(155,54,0,1),rx(1152),ry(392),z);part(R,'dp',trap(180,57,[[-90,28],[72,28],[90,8],[90,-28],[-90,-28]]),rx(1152),ry(520),z);
  {const x=rx(1153),y=ry(463);line(R,[[x-14,y+13],[x+4,y+13],...arc(x+4,y,13,Math.PI/2,-Math.PI/2,10),[x-14,y-13],[x-14,y+13]],3);line(R,[[x-5,y-7],[x-5,y+6],[x+3,y+6],[x+6,y+2],[x+3,y-2],[x-5,y-2]],3)}
  for(const [x,id] of [[1363,'ip1'],[1535,'ip2']])part(R,id,rj(171,114,0,1),rx(x),ry(430),z);
  {const g=new T.Group;g.add(rb(384*.978,112*.978,1.5,2,b.body('#231e1b',{roughness:.4}),0));put(R,g,rx(1455),ry(319),z);for(const [x,t] of [[1350,'IP1'],[1560,'IP2']])put(R,k.text(t,{h:37*P,color:white,w:700}),rx(x),ry(318),z+2.4)}
  {const g=new T.Group,d=(w,h,q)=>[[-w/2,h/2],[w/2,h/2],[w/2-q,-h/2],[-w/2+q,-h/2]].reverse();g.add(flat(d(205,104,18),[d(178,82,15)],22,chrome));put(g,flat(d(178,82,15),[],6,col('#0f5fc0',.3)),0,0,1);const l=[];for(let i=0;i<9;i++){const c=new T.CylinderGeometry(4*P,4*P,14*P,10);c.rotateX(Math.PI/2);const r=i<5;l.push([c,(r?(i-2)*31:(i-6.5)*31)*P,(r?16:-15)*P,12*P])}g.add(b.merge(l,gold));
   g.add(flat(rr(0,0,325,56,24),[],2,chrome));for(const x of [-139,139]){put(g,hex(29,20,chrome,.5),x,0,1);put(g,cyl(13,.6,black),x,0,21)}part(R,'com',g,dbx,dby,z,5)}
  part(R,'gnd',cross(38,b.body('#0d0e0f',{roughness:.35})),rx(646),ry(567),z);{const x=rx(732),y=ry(567);line(R,arc(x,y,26,0,6.3,30),3.4);line(R,[[x,y+18],[x,y]],3.4);for(const [w,d] of [[17,0],[11,-7],[5,-14]])line(R,[[x-w,y+d],[x+w,y+d]],3.4)}
  {const g=new T.Group;g.add(frame(78,38,3,3,14,black));part(R,'lock',g,rx(1673),ry(574),z);const h=new T.Mesh(new T.PlaneGeometry(78*P,38*P),pit);put(g,h,0,0,-5);const x=rx(1602),y=ry(580);const s=k.mesh(new T.ShapeGeometry(sh(rr(0,0,28,26,3))),new T.MeshBasicMaterial({color:white,toneMapped:false}));put(R,s,x,y,z+.8);line(R,arc(x,y+14,8,0,Math.PI,12),4).position.z=z*P;put(R,k.text('K',{h:24*P,color:'#17191a',w:700}),x,y,z+1.6)}
  /* printed marks sit on the rear plate, not on the housing */
 }else{
  const W=1888,D=1490,Y=y=>307-y,X=x=>x-949,F=k.face(root,'left',0,0,D/2*P),R=k.face(root,'right',0,0,-D/2*P),U=k.face(root,'top',0,Y(13)*P,0),B=k.face(root,'bottom',0,Y(560)*P,0),rx=x=>(x-950),ry=y=>Y(y-13);
  /* solid with rounded upright corners: outline in side-to-side and height, corners rounded by the bevelled steps in depth */
  const slab=(p,z0,z1,c,r=22,e=3)=>{const g=new T.Group,N=6,L=[];/* stack of slices: the ends get narrower along a quarter circle */
   const w=q=>{const xs=q.map(a=>a[0]),l=Math.min(...xs),h=Math.max(...xs);return s=>q.map(([x,y])=>[x<l+1?x+s:x>h-1?x-s:x,y])},f=w(p);
   const add=(s,a,d)=>{const o=flat(f(s),[],d,c);k.put(g,o,0,0,a*P);};add(0,z0+(e&1?r:0),z1-z0-(e&1?r:0)-(e&2?r:0));
   for(let i=0;i<N;i++){const t=(i+1)/N,s=r*(1-Math.sqrt(1-t*t)),h=r/N;if(e&2)add(s,z1-r+i*h,h);if(e&1)add(s,z0+r-(i+1)*h,h)}return g};
  const x0=X(5),x1=X(1893),step=[[X(537),Y(97)],[X(453),Y(51)]],G=new T.Group;root.add(G);
  const up=(d,q=0)=>[[x1-q,Y(97+d+4)],[X(537)-d*.3,Y(97+d+4)],[X(453)-d*.3,Y(51+d+4)],[x0+q,Y(51+d+4)]];
  G.add(slab([[x0,Y(540)],[x1,Y(540)],...up(4)],-D/2,D/2-32,body,22,1));
  G.add(slab([[x0+9,Y(562)],[x1-9,Y(562)],[x1,Y(552)],[x1,Y(540)],[x0,Y(540)],[x0,Y(552)]],-D/2+1,D/2-1,body,22));
  k.part('housing',G,{zoom:11});
  /* blue front that wraps around both corners */
  {const g=slab([[x0,Y(540)],[x1,Y(540)],...up(4)],D/2-32,D/2,blue,22,2);root.add(g);k.part('housing',g,{zoom:11})}
  root.add(slab([[x0+8,Y(300)],[x1-8,Y(300)],...up(-5,8)],-D/2+8,D/2-8,black,18));
  /* lid with 26 fins */
  {const g=new T.Group;g.add(slab([[x0,Y(51)],[X(453),Y(51)],[X(537),Y(97)],[x1,Y(97)],[x1,Y(57)],[X(545),Y(55)],[X(545),Y(24)],[X(529),Y(13)],[x0+6,Y(13)],[x0,Y(19)]],-D/2,D/2,body,22));
   const l=[],f=new T.ExtrudeGeometry(sh([[-8,0],[8,0],[7.5,34],[5,37],[-5,37],[-7.5,34]]),{depth:(D-22)*P,bevelEnabled:false});for(let i=0;i<26;i++)l.push([f,X(588+i*50.45)*P,Y(56)*P,(-D/2+11)*P]);g.add(b.merge(l,b.body('#141618')));root.add(g);k.part('heatsink',g,{zoom:10,el:.6})}
  {const w=486,g=new T.Group;g.add(rb(w,D-70,1.6,10,new T.MeshLambertMaterial({color:new T.Color('#2f62d0').convertSRGBToLinear().multiplyScalar(.42)}),0));put(U,g,X(14+w/2),0,.2)}
  /* feet: the front pair is measured, the rear photo shows a pair at the same places */
  for(const [x,z] of [[X(212),1],[X(1684),1],[X(212),-1],[X(1684),-1]]){const o=lathe([[122,0],[122,12],[114,20],[0,20]],b.body('#101112'),44);put(B,o,x,z*(D/2-190),0);k.part('feet',o,{zoom:8})}
  /* ---------- front ---------- */
  {const g=new T.Group;g.add(lathe([[57,0],[57,3],[53,4],[51,2],[0,2]],black,48));g.add(lathe([[50,1],[50,5],[47,7],[0,7]],b.body('#1b1d1a',{roughness:.4}),48));const s=new T.Group;s.position.z=6.4*P;g.add(s);sym.power(s,0,-2,28,'#b9bd45');part(F,'power',g,X(162),Y(234),0,5)}
  {const o=k.text('DIREKT\nROUTER LITE',{h:33*P,color:white,w:600,align:'left'});put(F,o,X(108),Y(430),1.2)}
  /* ---------- rear: the photo's rear is 1890 px wide, its zero height is the top of the fins ---------- */
  const z=0,rim=(w,h,r)=>{const g=new T.Group;g.add(rb(w,h,1,r,pit,0));g.add(frame(w,h,4,5,r,blk));return g},yy=y=>Y(y-588-7);
  {const g=new T.Group;g.add(hex(74,16,chrome,.3));put(g,lathe([[58,0],[58,22],[54,26],[43,26],[41,4],[0,4]],chrome,44),0,0,14);put(g,cyl(41,1,b.body('#3b1512')),0,0,17);put(g,lathe([[13,0],[13,16],[6,18],[0,18]],chrome,20),0,0,18);part(R,'dc',g,rx(317),yy(925),z)}
  for(const y of [889,1000]){put(R,rim(190,94,14),rx(520),yy(y));part(R,'usbr',usba(166,74,col('#1060d4',.32)),rx(521),yy(y),1.4)}
  put(R,rim(214,86,20),rx(768),yy(875));part(R,'hdmi',trap(184,64,0,1),rx(768),yy(877),1.4);
  put(R,cross(36),rx(767),yy(1006));
  for(const [x,id] of [[1007,'ip1'],[1250,'ip2']]){put(R,rim(194,144,12),rx(x),yy(930));part(R,id,rj(176,124,1),rx(x),yy(930),1.4)}
  {const g=new T.Group;g.add(rb(446,128,1.2,2,b.body('#0a0b0b',{roughness:.35}),0));put(R,g,rx(1131),yy(1081));for(const [x,t] of [[1005,'IP1'],[1252,'IP2']])put(R,k.text(t,{h:42*P,color:white,w:700}),rx(x),yy(1085),2.2)}
  txt(R,'DC-IN 12V',rx(319),yy(1078),31);txt(R,'HDMI',rx(769),yy(1084),39);sym.usb(R,rx(522),yy(1082),76);
  {const y=yy(1028);for(const x of [270,372])line(R,arc(rx(x),y,12,0,6.3),3);line(R,[[rx(265),y],[rx(275),y]],3);line(R,[[rx(367),y],[rx(377),y]],3);line(R,[[rx(372),y-5],[rx(372),y+5]],3);line(R,[[rx(282),y],[rx(300),y]],4);line(R,arc(rx(322),y,20,.9,5.4),4);line(R,arc(rx(322),y,6,0,6.3),9);line(R,[[rx(324),y],[rx(360),y]],4)}
 }
};
