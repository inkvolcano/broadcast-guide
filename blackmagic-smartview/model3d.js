/* 3D models of the SmartView 4K G3, SmartView 4K, SmartView HD, SmartView Duo and SmartScope Duo 4K. K = parts.js pixels per mm, M = 3D units per mm. */
window.SV_BUILD=m=>k=>{
 const T=THREE,K=2.7435,s=11/1324,M=K*s,b=BM(k,s),C=b.io(K),root=k.group(null,0,0,0),W=482.6,H=m.H,first=SV_START(m);
 const P=(x,y)=>[(x-W/2)*M,(H/2-y)*M],face=(n,z)=>k.group(k.face(root,n,0,0,0),0,0,z*M);
 const at=(f,o,x,y,id,z=0,p={})=>{k.put(f,o,...P(x,y),z*M);if(id)k.part(id,o,{zoom:4,...p});return o};
 const poly=(pts,d,mat,bv=0)=>k.ext(k.shape(pts.map(([x,y])=>P(x,y))),d*M,mat,bv*M);
 const scr=(f,x1,y1,x2,y2,i,z,px)=>{const o=new T.Group,w=(x2-x1),h=(y2-y1);k.put(o,k.box((w+1.6)*M,(h+1.6)*M,.3*M,b.black()),0,0,-.2*M);k.put(o,k.screen(w*M,h*M,px,(c,a,q,st)=>SV_DRAW(c,a,q,st?.mon?.[i]||first[i])),0,0,.1*M);at(f,o,(x1+x2)/2,(y1+y2)/2,m.one?'screen':'screen'+(i+1),z,{zoom:2})};
 /* rounded plate with openings: [x1,y1,x2,y2,r] or slots */
 const plate=(holes,r,d,mat)=>{const rr=(x1,y1,x2,y2,r,C)=>{const p=new C,[a,t]=P(x1,y1),[c,u]=P(x2,y2),q=r*M;p.moveTo(a+q,u);p.lineTo(c-q,u);p.absarc(c-q,u+q,q,-Math.PI/2,0);p.lineTo(c,t-q);p.absarc(c-q,t-q,q,0,Math.PI/2);p.lineTo(a+q,t);p.absarc(a+q,t-q,q,Math.PI/2,Math.PI);p.lineTo(a,u+q);p.absarc(a+q,u+q,q,Math.PI,Math.PI*1.5);return p},sh=rr(0,0,W,H,r,T.Shape);for(const h of holes)sh.holes.push(rr(h[0],h[1],h[2],h[3],h[4],T.Path));return k.ext(sh,d*M,mat,.25*M)};
 const slot=(x,y,w,h)=>[x-w/2,y-h/2,x+w/2,y+h/2,h/2-.01];
 /* free surfaces: quads in mm, x seen from behind, z from the rear plane; n = the side they face */
 const Q=()=>{const pos=[],nor=[];const z0=-m.D/2;return{add(pts,n){const v=pts.map(([x,y,z])=>new T.Vector3((W/2-x)*M,(H/2-y)*M,(z+z0)*M)),u=new T.Vector3().crossVectors(v[1].clone().sub(v[0]),v[2].clone().sub(v[0])).normalize(),N=new T.Vector3(-n[0],n[1],n[2]),f=u.dot(N)<0;if(f)u.negate();for(let i=1;i<v.length-1;i++)for(const q of f?[v[0],v[i+1],v[i]]:[v[0],v[i],v[i+1]]){pos.push(q.x,q.y,q.z);nor.push(u.x,u.y,u.z)}},mesh(mat){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const o=k.mesh(g,mat);root.add(o);return o}}};
 const bnc13=()=>{const g=new T.Group,n=b.nickel();n.side=T.DoubleSide;g.add(k.rbox(12.6*M,12.6*M,1.6*M,1*M,b.black(),.2*M));for(const a of [0,1,2,3]){const c=k.box(2.4*M,2.4*M,1*M,b.body('#16191b'));k.put(g,c,(a%2?1:-1)*5*M,(a<2?1:-1)*5*M,2*M)}
  g.add(k.mesh(b.lathe([[6,1.4],[6,2.6],[4.8,2.6],[4.8,8.7],[5.05,9],[5.05,9.6],[4.7,9.9],[4.1,9.9],[4,9.4],[4,2]].map(p=>p.map(v=>v*K)),30),n));k.put(g,k.mesh(new T.CircleGeometry(4.05*M,30),b.body('#26292b')),0,0,4*M);k.put(g,k.cyl(.55*M,4.6*M,k.mat('#e3b34a',{metalness:.8,roughness:.3})),0,0,4*M);for(const e of [-1,1]){const l=k.cyl(.75*M,1.1*M,n);l.rotation.y=e*Math.PI/2;k.put(g,l,e*4.7*M,0,7.4*M)}return g};
 if(m.keys){
  const fz=64.5-m.D/2,F=face('left',fz),dark=m.k4?'#26292c':'#15181a',ear=m.k4?'#16181a':'#101314',top=z=>13.9-9.7*Math.min(1,z/46.5)-(z>46.5?(z-46.5)*1.1/8.7:0),bot=z=>252.3+10*Math.min(1,z/46.5)+(z>46.5?(z-46.5)*1.1/8.7:0);
  /* front: plate with the ears, then the gently curved panel with its opening for the screen */
  const holes=[];for(const x of [8.7,473.9])for(const y of [37.9,95,170.9,228])holes.push(slot(x,y,9.6,6.9));k.put(F,plate(holes,6.6,3.5,b.body(ear)),0,0,-3.5*M);
  k.put(root,k.box(420*M,259.8*M,2.8*M,b.black()),0,0,(56.75-m.D/2)*M);k.put(root,k.rbox(420*M,(H-1.4)*M,2.7*M,2*M,b.body(ear),.3*M),0,0,(58.3-m.D/2)*M);
  const px=v=>v*K,R=(x1,y1,x2,y2,r)=>b.rr(px(x1),px(y1),px(x2),px(y2),px(r)),bulge=5.2,Z=y=>bulge*(1-Math.pow(Math.abs(y-H/2)/(H/2),2.4)),sk={W:1324,H:px(H),bulge:px(bulge),d:0,off:px(bulge)};
  F.add(b.skin({...sk,out:{y1:.4,y2:px(H)-.4,L:()=>px(25.1),R:()=>px(457.5)},holes:[R(66.7,29.3,415.4,226.7,1)],c:dark}));
  scr(F,68.6,31.5,413.6,224.4,0,.6,1280);
  {const f=t=>[97.8+(t-226.9)*26.2/17.1,383.5-(t-226.9)*25.5/17.1];F.add(b.skin({...sk,off:px(bulge+.25),out:{y1:px(226.9),y2:px(244),L:y=>px(f(y/K)[0]),R:y=>px(f(y/K)[1])},c:m.k4?'#3b3f43':'#24272a'}))}
  for(const [t,x,x2,c] of [['12G',68.6,77.2,'#f0a017'],['SDI',77.8,85.8,'#b9bec1'],['ULTRA',90,104.4,'#f0a017'],['HD',104.8,113.4,'#b9bec1']]){const q=k.text(t,{h:3*M,color:c,w:700,align:'left'});q.scale.x=(x2-x)*M/q.geometry.parameters.width;b.put(F,q,P(x,25.6),(Z(25.6)+.3)*K)}
  const y=235.4,tilt=Math.atan((Z(y-1)-Z(y+1))/2);
  SV_KEYS.forEach(([id,t],i)=>{const g=new T.Group;g.add(k.rbox(11.9*M,11.9*M,1*M,2.1*M,b.body('#0a0b0c'),.2*M));k.put(g,k.rbox(10.7*M,10.7*M,1.8*M,1.8*M,b.body('#191c1e'),.45*M),0,0,.5*M);
   if(id=='pwr'){const q=k.mat('#1fd04a',{emissive:'#17a53a',emissiveIntensity:.9});k.put(g,k.mesh(new T.RingGeometry(1.35*M,1.75*M,28,1,Math.PI*.7,Math.PI*1.6),q),0,-.1*M,2.4*M);k.put(g,k.box(.42*M,1.9*M,.05*M,q),0,1.05*M,2.4*M)}
   else if(id=='up'||id=='down'){const e=id=='up'?1:-1,q=k.shape([[-1.9,-1.5*e],[1.9,-1.5*e],[0,1.7*e]].map(p=>p.map(v=>v*M))),h=new T.Path;[[-1.15,-1.05*e],[1.15,-1.05*e],[0,.85*e]].forEach(([a,c],j)=>h[j?'lineTo':'moveTo'](a*M,c*M));q.holes.push(h);const o=k.mesh(new T.ShapeGeometry(q),new T.MeshBasicMaterial({color:'#e9ecec',side:T.DoubleSide}));k.put(g,o,0,0,2.4*M)}
   else k.put(g,k.text(t,{h:(t.length>5?2:2.1)*M,color:'#eef1f1',w:700}),0,0,2.4*M);
   g.rotation.x=-tilt;at(F,g,157.2+14*i,y,id,Z(y)+.2,{press:1,zoom:4.5})});
  /* rear housing, seen from behind: wings far forward, a middle part that stands out, and the connector bay cut into its right slope */
  const pf=[[31.2,46.8],[35,46.5],[111,44],[159,0],[320,0],[372,44],[447,46.5],[451,46.8]],q=Q(),zs=x=>{for(let i=1;i<pf.length;i++)if(x<=pf[i][0]){const [a,c]=pf[i-1],[d,e]=pf[i];return c+(e-c)*(x-a)/(d-a)}return 46.8},nr=[0,0,-1];
  const strip=(x1,x2,y1,y2)=>{const a=zs(x1),c=zs(x2),t=(v,z,f)=>v==null?f(z):v;q.add([[x1,t(y1,a,top),a],[x2,t(y1,c,top),c],[x2,t(y2,c,bot),c],[x1,t(y2,a,bot),a]],nr)};
  for(let i=1;i<pf.length;i++){const [x1]=pf[i-1],[x2]=pf[i];if(x1!=320)strip(x1,x2);else{strip(320,347.3);for(const [a,c,d,e] of [[347.3,372,null,12.8],[364.3,372,12.8,202],[369.2,372,202,248.8],[347.3,372,248.8,null]])strip(a,c,d,e)}
   for(const [f,ny] of [[top,1],[bot,-1]]){const a=zs(x1),c=zs(x2);q.add([[x1,f(a),a],[x2,f(c),c],[x2,f(46.8),46.8],[x1,f(46.8),46.8]],[0,ny,0]);q.add([[x1,f(46.8),46.8],[x2,f(46.8),46.8],[x2,f(55.2),55.2],[x1,f(55.2),55.2]],[0,ny,0])}}
  for(const [x,n] of [[31.2,-1],[451,1]])q.add([[x,top(46.8),46.8],[x,top(55.2),55.2],[x,bot(55.2),55.2],[x,bot(46.8),46.8]],[n,0,0]);
  const col='#1a1d20';q.mesh(b.body(col));
  {const w=Q(),v=41.6;w.add([[364.3,12.8,zs(364.3)],[364.3,202,zs(364.3)],[364.3,202,v],[364.3,12.8,v]],[-1,0,0]);w.add([[347.3,12.8,zs(347.3)],[364.3,12.8,zs(364.3)],[364.3,12.8,v],[347.3,12.8,v]],[0,-1,0]);w.add([[347.3,248.8,zs(347.3)],[369.2,248.8,v],[347.3,248.8,v]],[0,1,0]);w.add([[347.3,12.8,v],[364.3,12.8,v],[364.3,202,v],[347.3,202,v]],nr);w.add([[347.3,202,v],[369.2,202,v],[369.2,248.8,v],[347.3,248.8,v]],nr);w.add([[364.3,202,zs(364.3)],[369.2,202,zs(369.2)],[369.2,202,v],[364.3,202,v]],[0,-1,0]);w.mesh(b.body('#0d0f10'))}
  const RR=face('right',m.D/2),bp=[[330,17],[347.3,12.8],[347.3,252.3],[325,248.8],[325,206],[330,202]];k.put(RR,k.ext(k.shape(bp.map(([x,y])=>P(x,y)).reverse()),44*M,b.body(col),.3*M),0,0,-44*M+.02*M);
  for(const [x,y] of [[51.7,21.9],[51.7,132.5],[51.7,243.6],[429.9,21.9],[429.9,132.5],[429.9,243.6]])k.put(RR,b.screw(10,1,'#0c0e0f'),...P(x,y),(-zs(x)+.05)*M);
  for(const x of [190.8,290.8])for(const y of [82.4,182.4]){const g=new T.Group;g.add(k.mesh(b.lathe([[5.2,0],[5.2,1],[2.6,1],[2.6,.2]].map(p=>p.map(v=>v*K)),30),b.nickel()));k.put(g,k.mesh(new T.CircleGeometry(2.55*M,24),b.black()),0,0,.3*M);k.put(RR,g,...P(x,y),0);if(x==190.8&&y==82.4)k.part('vesa',g,{zoom:3})}
  /* connectors in the bay. They point to the left side of the monitor */
  const SD=k.group(k.face(root,'front',0,0,0),0,0,(347.3-W/2)*M);
  const pt=(o,z,y,id)=>{k.put(SD,o,(z-m.D/2)*M,(H/2-y)*M,.05*M);k.part(id,o,{zoom:4})},turn=o=>{const g=new T.Group;o.rotation.z=Math.PI/2;g.add(o);return g},py=v=>(v-68)/2.882;
  const g3=()=>{
  pt(turn(b.db9(50)),21.5,py(190),'tally');for(const [id,v] of [['sdiout',276],['sdi1',328],['sdi2',379]])pt(b.bncs([[0,0]],.92),21,py(v),id);
  pt(turn(b.rj45(16*K,14*K)),21,py(453),'net');pt(turn(C.sfp()),23,py(526),'sfp');pt(turn(C.usbc()),26,py(582),'usb');pt(b.dc(5.4*K),24,py(631),'dc');pt(b.iecf(29*K,47*K),21.5,py(713)-1,'ac');
  const L=(t,y,h=5)=>k.put(RR,k.text(t,{h:h*s,color:'#dfe3e3',w:600}),...P(338.6,y),.12*M);L('TALLY',py(190));L('12G-SDI\nOUT',py(276));L('12G-SDI\nIN 1',py(328));L('12G-SDI\nIN 2',py(379));L('10G\n2110 IP',py(489));L('USB',py(582));L('POWER\n+12V',py(631));L('USE ONLY\n250V FUSES',py(713),4.4);
  b.line(RR,(x,y)=>P(x,y),[[343.5,py(425)],[341.6,py(425)],[341.6,py(475)]],'#c9cdcd',.9);b.line(RR,(x,y)=>P(x,y),[[341.6,py(503)],[341.6,py(552)],[343.5,py(552)]],'#c9cdcd',.9)};
  /* the SmartView 4K of 2014: places from the drawing in its specification sheet. No picture shows printed names here */
  const k4=()=>{pt(turn(b.db9(50)),21.1,41.3,'tally');pt(turn(C.sfp()),23.1,69.6,'sfp');for(const [id,y] of [['sdiout',87.1],['sdi1',104.9],['sdi2',122.7]])pt(b.bncs([[0,0]],.92),23.4,y,id);for(const [id,y] of [['net1',141.8],['net2',162.8]])pt(turn(b.rj45(16*K,14*K)),22.1,y,id);pt(turn(C.usbm()),26,180,'usb');pt(b.dc(5.4*K),22.7,195,'dc');pt(b.iecf(29*K,47*K),23.5,223,'ac')};
  m.k4?k4():g3();
  k.screens.push(st=>{/* the picture is drawn by the screen itself */});
 }else{
  const grey='#303437',fz=m.D/2,F=face('left',fz),hd=m.hd,pr=hd?13.4:9.9,bd=m.D-pr,R=face('right',m.D/2-pr),holes=[];for(const x of hd?[8.6,474]:[8.2,474.4])for(const y of hd?[22,95.2,171.6,244.6]:[6.4,127.4])holes.push(slot(x,y,9.8,7));if(hd)holes.push([50.2,25.8,431.9,240,.8]);else holes.push([50,17.3,226.5,115.5,.8],[256.5,17.3,433,115.5,.8]);
  k.put(F,plate(holes,4.6,2,b.body(grey)),0,0,-2*M);if(hd)scr(F,50.5,26.1,431.6,239.7,0,-1.2,1280);else{scr(F,50.3,17.6,226.2,115.2,0,-1.2,960);scr(F,256.8,17.6,432.7,115.2,1,-1.2,960)}
  const by=hd?133.4:(.9+130.5)/2,bh=hd?259.1:129.6,bw=hd?430.4:432.6,box=k.box(bw*M,bh*M,(bd-2)*M,b.body(grey));k.put(root,box,0,(H/2-by)*M,(fz-2-(bd-2)/2)*M);
  /* folded edge lines on the rear */
  b.line(R,P,hd?[[27,4.6],[455.6,4.6]]:[[25.4,1.3],[457.2,1.3]],'#33373a',1);
  for(const e of ['front','rear']){const g=face(e,bw/2),n=e=='front'?1:-1;for(const y of hd?[23,98,167.6,242.4]:[31.8,101])k.put(g,b.screw(7,1,'#26292b'),(fz-9*M/M)*M*n,(H/2-y)*M,.05*M)}
  for(const e of ['top','bottom']){const g=face(e,bh/2+(e=='top'?1:-1)*(H/2-by)),n=e=='top'?-1:1,zc=(fz-2-(bd-2)*.42)*M*n;const xs=hd?[]:[-209.8,0,209.8];if(hd)continue;for(const x of xs)k.put(g,b.screw(7,1,'#26292b'),x*M,zc,.05*M);const sl=[];for(const x0 of [-209.8,0])for(let i=0;i<13;i++){const o=new T.ShapeGeometry(k.shape([...Array(24)].map((_,j)=>{const a=j/24*Math.PI*2,r=1.7;return[(Math.cos(a)*r+(Math.cos(a)>0?2.4:-2.4))*M,Math.sin(a)*r*M]})));sl.push([o,(x0+(1.04+i)*15.35)*M,zc,.06*M])}g.add(b.merge(sl,new T.MeshBasicMaterial({color:'#050606'})))}
  const lab=(t,x,y,h=4.2,o={})=>b.put(R,k.text(t,{h:h*s,color:'#dfe2e2',w:o.w||500,align:o.a}),P(x,y),.25*K),row=hd?201.2:94.2,xt=hd?177:197,xn=hd?[210.7,232.7]:[230.6,252.4],xu=hd?256.7:276.6,xp=hd?277.6:297.5,bnc=()=>{const g=bnc13();if(hd)g.scale.z=1.3;return g};
  if(!hd){lab('MONITOR 2',101,62.8,7.5);lab('MONITOR 1',380,62.8,7.5)}
  if(m.scope){lab('SmartScope Duo 4K',241.5,62.8,10.5,{w:600});for(const [a,c] of [[120,205],[278,361]])b.line(R,P,[[a,62.8],[c,62.8]],'#dfe2e2',.9);for(const x of [120,361])k.put(R,k.mesh(new T.CircleGeometry(.8*M,16),new T.MeshBasicMaterial({color:'#dfe2e2'})),...P(x,62.8),.2*M)}
  for(const [t,x] of [...(hd?[['SDI IN',297.2],['SDI OUT',315.9]]:[['SDI IN',146.5],['SDI OUT',166],['SDI IN',317],['SDI OUT',336.1]]),['TALLY',xt],['IN',xn[0]],['OUT',xn[1]],['USB',xu],['POWER +12V',xp]])lab(t,x,hd?187:80,4);
  if(hd)for(const x of [xu,xp])k.put(R,k.mesh(new T.CircleGeometry(.9*M,18),b.black()),...P(x,192.2),.1*M);
  for(const [x,id] of hd?[[297.2,'sdiin'],[315.9,'sdiout']]:[[146.5,'sdi2in'],[166,'sdi2out'],[317,'sdi1in'],[336.1,'sdi1out']])at(R,bnc(),x,row,id);
  {const g=new T.Group;g.add(k.rbox(31*M,12.6*M,.9*M,1.6*M,b.nickel(),.2*M));k.put(g,b.db9(48),0,0,.9*M);at(R,g,xt,row,'tally')}
  for(const [x,id] of [[xn[0],'netin'],[xn[1],'netout']]){const g=new T.Group;g.add(k.box(16*M,15.6*M,15*M,k.mat('#a39b94',{metalness:.9,roughness:.35,envMapIntensity:.6})));k.put(g,b.rj45(16*K,15.6*K),0,0,7.4*M);at(R,g,x,row,id)}
  {const g=new T.Group;g.add(k.frame(13*M,12*M,2.4*M,.9*M,.8*M,b.nickel()));g.add(k.box(11.4*M,10.4*M,.3*M,b.black()));const o=k.shape([[-4.2,-3.9],[4.2,-3.9],[4.2,2],[2.4,3.9],[-2.4,3.9],[-4.2,2]].map(p=>p.map(v=>v*M))),i=new T.Path;[[-3.6,-3.3],[3.6,-3.3],[3.6,1.8],[2.1,3.3],[-2.1,3.3],[-3.6,1.8]].forEach(([a,c],j)=>i[j?'lineTo':'moveTo'](a*M,c*M));o.holes.push(i);k.put(g,k.ext(o,1.6*M,b.body('#e4e4de'),0),0,0,.3*M);k.put(g,k.box(4.6*M,2.4*M,1.5*M,b.body('#e4e4de')),0,-.2*M,1*M);at(R,g,xu,row,'usb')}
  {const g=new T.Group,n=b.nickel();n.side=T.DoubleSide;g.add(k.rbox(9.4*M,11.4*M,2*M,.5*M,b.black(),.2*M));k.put(g,k.mesh(b.lathe([[3.2,0],[3.2,.3],[2.8,.3],[2.8,0]].map(p=>p.map(v=>v*K)),30),n),0,.4*M,2*M);k.put(g,k.cyl(1*M,.6*M,n),0,.4*M,2*M);const h=new T.TubeGeometry(new T.CatmullRomCurve3([[0,-8,0],[0,-10,4],[0,-14,5.5],[0,-19,4.5]].map(p=>new T.Vector3(...p.map(v=>v*M)))),20,1.1*M,10);g.add(k.mesh(h,b.body('#5a5f62')));at(R,g,xp,row,'dc')}
  (hd?[['TALLY',''],['1','RED'],['2','GREEN'],['3','BLUE'],['4','GND']]:[['TALLY',''],['1','MONITOR 1 RED'],['2','MONITOR 1 GREEN'],['3','MONITOR 1 BLUE'],['4','GND'],['5','GND'],['6','GND'],['7','MONITOR 2 RED'],['8','MONITOR 2 GREEN'],['9','MONITOR 2 BLUE']]).forEach(([n,t],i)=>{const q=(v,x)=>{if(!v)return;const o=k.text(v,{h:3.6*s,color:'#dfe2e2',w:600,align:'left'});b.put(R,o,P(x,(hd?(i?242.9:242.8):102.3)+i*2.6),.25*K)};q(n,hd?35.6:32.7);q(t,hd?39.7:37.2)});
 }
 return b};
