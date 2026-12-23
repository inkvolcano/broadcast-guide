/* The three color panels. Sizes in mm, x to the right, y from the front edge to the rear, z up from the table.
   Outer shapes from the size pictures and connection drawings on Blackmagic's technical specifications pages, key places from the manuals (see models.js). */
const RP_BUILD=m=>k=>{
 const T=THREE,M=m.id=='micro-color'?.045:m.mini?.034:.038,U=2.7434,b=BM(k,M/U),c=CP(k,{M,b}),{mt,blk,rr}=c,mc=m.id=='micro-color',D=mc?182:m.mini?387.5:257.8;
 const root=k.group(null,0,0,0),G=k.group(root,0,0,D/2*M);G.rotation.x=-Math.PI/2;
 const skin=mt('#1f2123',{roughness:.62,envMapIntensity:.35}),dark=mt('#121314',{roughness:.55}),foot=mt('#0b0c0c',{roughness:.9});
 /* plane on the body: origin y,z, tilt in degrees (0 = flat on top) */
 const plane=(y,z,a)=>{const g=k.group(G,0,y*M,z*M);g.rotation.x=a*Math.PI/180;return g};
 /* faces to the rear, with x to the viewer's right */
 const back=(y,z,lean)=>{const g=k.group(G,0,y*M,z*M);g.rotation.order='ZXY';g.rotation.set(Math.PI/2+lean*Math.PI/180,0,Math.PI);return g};
 const usbc=(F,x,y,id='usbc')=>{const g=k.group(F,x*M,y*M,0);g.add(b.io(U).usbc());k.part(id,g,{zoom:4.6});return g};
 if(mc){
  const zc=31.7,al=4.8,F=plane(91,zc,al),W=364,H=182,out=rr(W,H,14.6,10);
  const slot=[[-163.4,83.6],[-163.4,77.4],[-156.1,70.1],[-33,70.1],[-17.6,65.1],[17.6,65.1],[33,70.1],[156.1,70.1],[163.4,77.4],[163.4,83.6]];
  k.put(F,c.plate(out,6.2,skin,.9,[slot]),0,0,-6.2*M);
  /* groove for the tablet */
  {const g=k.group(F,0,0,0),sl=new T.ExtrudeGeometry(c.sh(slot.map(([x,y])=>[x*1.002,y<75?y-.3:y+.3]),[slot]),{depth:5*M,bevelEnabled:false}),wall=mt('#26292b',{roughness:.4,envMapIntensity:.6});g.add(k.put(g,k.mesh(sl,wall),0,0,-5.6*M));g.add(k.put(g,k.mesh(new T.ShapeGeometry(c.sh(slot)),mt('#0c0d0e',{envMapIntensity:.15})),0,0,-5.4*M));
   const ln=slot.slice(1,9);for(let i=0;i<ln.length-1;i++){const [x,y]=ln[i],[X,Y]=ln[i+1],L=Math.hypot(X-x,Y-y),q=k.box((L+.5)*M,.7*M,.25*M,mt('#33373a',{roughness:.35,envMapIntensity:.8}));q.rotation.z=Math.atan2(Y-y,X-x);k.put(g,q,(x+X)/2*M,((y+Y)/2-.3)*M,.05*M)}
   k.part('slot',g,{zoom:12,at:[0,76*M,0]})}
  /* body below the plate */
  const ca=Math.cos(al*Math.PI/180),sa=Math.sin(al*Math.PI/180),ring=[],top=c.dense(rr(W-2.4,H-2.4,13.6,10),7),n=14,bot=(x,y)=>{const u=x/(W/2),v=(y+H/2)/H;return[u*152,36+v*128]};
  for(let i=0;i<=n;i++){const t=i/n;ring.push(top.map(([x,y])=>{const X0=x,Y0=91+y*ca+6*sa,Z0=zc+y*sa-6*ca,[X1,Y1]=bot(x,y);const e=Math.pow(t,1.9);return[X0+(X1-X0)*e,Y0+(Y1-Y0)*(t*.8+e*.2),Z0+(1.6-Z0)*t]}))}
  G.add(c.loft(ring,skin,1));
  for(const s of [-1,1])for(const y of [46,150])G.add(k.put(G,c.plate(rr(38,8,2,4),1.7,foot,.3),s*122*M,y*M,0));
  /* recess with the Bluetooth button and USB-C */
  {const R=back(174.6,16.9,29.7),g=k.group(R,0,0,0);g.add(k.put(g,k.ring?c.plate(rr(85,23,5,6),1,mt('#26292b'),.3,[rr(83,21,4.4,6)]):blk,0,0,.7*M));g.add(k.put(g,c.plate(rr(84,22,4.6,6),.6,mt('#0e0f10',{envMapIntensity:.15}),0),0,0,.6*M));
   const P=k.group(R,0,0,1.2*M),bt=k.group(P,-27.4*M,.5*M,0);bt.add(c.plate(rr(16.8,10.8,2.6,5),.3,blk,0));k.put(bt,c.plate(rr(15.6,9.6,2.2,5),1.5,mt('#2a2d2f',{roughness:.45}),.5),0,0,.1*M);
   {const p=[[-2,-2],[2,2],[0,4],[0,-4],[2,-2],[-2,2]].map(q=>q.map(v=>v*.8)),l=[];for(let i=0;i<5;i++){const [x,y]=p[i],[X,Y]=p[i+1],q=new T.BoxGeometry(Math.hypot(X-x,Y-y)*M,.4*M,.1*M);q.rotateZ(Math.atan2(Y-y,X-x));l.push([q,(x+X)/2*M,(y+Y)/2*M,1.72*M])}bt.add(b.merge(l,new T.MeshBasicMaterial({color:'#aeb4b4'})))}
   k.part('bt',bt,{press:1,zoom:4.6});k.put(P,k.mesh(new T.CircleGeometry(.6*M,16),new T.MeshBasicMaterial({color:'#000'})),-15*M,.5*M,.05*M);
   usbc(P,0,-.8);c.label(P,'USB-C',0,-5.6,2.1,'#e8ebeb')}
  for(const q of m.keys)c.key(F,q,{});for(const q of m.knobs){c.knob(F,q,{rib:44,h:10.7});c.label(F,q.t,q.x,39.8,1.75)}
  for(const q of m.balls)c.ball(F,q,{ro:36,rm:26.4,ri:18.5,H:8.5,hi:7.2,h0:1.6,top:15.5,swirl:92,tw:9,dp:.42});
  return root}
 /* Micro and Mini: half width at each height, from the rear drawings */
 const hw=z=>{if(m.mini&&z>119.5)return 210-20*Math.pow((z-119.5)/22.8,1.7);if(m.mini&&z>64.5)return 214.6-(z-64.5)*.0836;const t=m.mini?214.6-(64.5-z)*.48:213.2-(60-z)*.48;return z<12?t-17*Math.pow((12-z)/10,2.2):t};
 const arc=(p,n=6)=>{const o=[];p.forEach(q=>{if(q.length<3)return o.push(q);const i=p.indexOf(q),A=p[i-1],B=p[i+1],[x,y,r]=q,d=(P)=>{const l=Math.hypot(P[0]-x,P[1]-y);return[(P[0]-x)/l,(P[1]-y)/l]},a=d(A),e=d(B);for(let j=0;j<=n;j++){const t=j/n,u=(1-t)*(1-t),v=t*t;o.push([x+a[0]*r*u+e[0]*r*v,y+a[1]*r*u+e[1]*r*v])}});return o};
 const fine=(p,s)=>{const o=[];for(let i=0;i<p.length-1;i++){const [x,y]=p[i],[X,Y]=p[i+1],n=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)/s));for(let j=0;j<n;j++)o.push([x+(X-x)*j/n,y+(Y-y)*j/n])}o.push(p[p.length-1]);return o};
 /* skin over a side outline [y,z], from edge to edge */
 const strip=(p,mat,off=0)=>{p=fine(p,4);const pos=[],ix=[],N=14;p.forEach(([y,z])=>{for(let i=0;i<=N;i++)pos.push((i/N*2-1)*(hw(z)+off)*M,y*M,z*M)});for(let j=0;j<p.length-1;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();const q=mat.clone();q.side=T.DoubleSide;G.add(k.mesh(g,q))};
 /* one side wall: closed outline [y,z], bent to the width at each height */
 const wall=(p,off,mat,s)=>{const v=p.map(q=>new T.Vector2(...q));let tr=T.ShapeUtils.triangulateShape(v,[]).map(t=>t.map(i=>[v[i].x,v[i].y]));for(let r=0;r<5;r++)tr=tr.flatMap(([a,d,e])=>{const L=(p,q)=>Math.abs(p[1]-q[1]);if(Math.max(L(a,d),L(d,e),L(a,e))<3)return[[a,d,e]];const h=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],x=h(a,d),y=h(d,e),z=h(a,e);return[[a,x,z],[x,d,y],[z,y,e],[x,y,z]]});
  const pos=[],nor=[];for(const t of tr)for(const [y,z] of t){pos.push(s*(hw(z)+off)*M,y*M,z*M);const g=(hw(z+.4)-hw(z-.4))/.8,l=Math.hypot(1,g);nor.push(s/l,0,-g/l)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));const q=mat.clone();q.side=T.DoubleSide;return k.mesh(g,q)};
 const inset=(p,d)=>p.map((q,i)=>{const a=p[(i+p.length-1)%p.length],e=p[(i+1)%p.length],l=Math.hypot(e[0]-a[0],e[1]-a[1])||1;return[q[0]+(e[1]-a[1])/l*d,q[1]-(e[0]-a[0])/l*d]});
 const alu=mt('#8b9094',{metalness:.7,roughness:.4,envMapIntensity:.4,f:.3}),edge=mt('#c9ced1',{metalness:.85,roughness:.25,envMapIntensity:.6,f:.6});
 /* bare metal side plate with a bright bevel; outline runs clockwise seen with the front at the left */
 const metal=p=>{for(const s of [-1,1]){const i=inset(p,1.7),pos=[],ix=[],n=p.length;G.add(wall(i,1.3,alu,s));p.forEach(([y,z],j)=>{pos.push(s*(hw(z)+.05)*M,y*M,z*M,s*(hw(i[j][1])+1.3)*M,i[j][0]*M,i[j][1]*M)});for(let j=0;j<n;j++){const a=j*2,e=(j+1)%n*2;ix.push(a,e,a+1,e,e+1,a+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);const h=g.toNonIndexed();h.computeVertexNormals();const q=edge.clone();q.side=T.DoubleSide;G.add(k.mesh(h,q))}};
 let F;
 if(!m.mini){
  const o=arc([[4,3],[0,6,3],[0,11,4],[22,42.4,12],[226,58.8,14],[257.4,10,6],[256.4,5,3],[252,2.6]]);strip(o,skin);strip([o[o.length-1],o[0]],dark);const all=o.slice().reverse();for(const s of [-1,1])G.add(wall(o,0,skin,s));
  metal(arc([[8,2.6],[3.6,8,4],[25.6,36.6,8],[222,52.6,14],[251.6,8.6,6],[248,2.6],[130,2.6]]).filter((q,i,a)=>q.length==2));
  F=plane(230,59.3,4.6)}
 else{
  const o=arc([[4,3],[0,6,3],[0,11,4],[24,38.6,12],[278,61.2,8],[294,71,8],[365.2,143,3],[368,141.4,2],[387.4,124.4,4],[338,62,9],[357.6,5,4],[354,2.6]]);strip(o,skin);strip([o[o.length-1],o[0]],dark);for(const s of [-1,1])G.add(wall(o,0,dark,s));
  metal(arc([[8,2.6],[3.6,8,4],[25.6,34,9],[280,55.8,14],[298.4,9,3],[296,2.6],[150,2.6]]).filter(q=>q.length==2));
  metal(arc([[313,2.6],[309.4,7,3],[290.6,51,8],[366.6,139,3],[386,123,4],[337.4,62,9],[356,5.6,3],[353,2.6]]).filter(q=>q.length==2));
  /* raised plate on the back, folded at the waist */
  {const pos=[],ix=[],pl=fine([[381.7,113],[338.9,62],[357,9]],4),N=10,q=mt('#26292b');q.side=T.DoubleSide;const wd=z=>z>62?191-(z-62)*.09:z>32?191-(62-z)*.12:187.4-(32-z)*1.42;pl.forEach(([y,z])=>{for(let i=0;i<=N;i++)pos.push((i/N*2-1)*wd(z)*M,(y+1.1)*M,(z+(z>62?-.6:.3))*M)});for(let j=0;j<pl.length-1;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();G.add(k.mesh(g,q))}
  F=plane(280,61.6,5.085);
  const E=plane(365,143.0,45.32);
  /* screens */
  for(const [i,x] of [[0,(723-946)/3.52],[1,(1171.5-946)/3.52]]){const g=k.group(E,x*M,-54.4*M,.1*M),w=114,h=62;g.add(c.plate(rr(w+1.6,h+1.6,1.2,4),.3,mt('#0a0b0c',{roughness:.2,envMapIntensity:.5}),0));const cv=document.createElement('canvas');cv.width=912;cv.height=496;const tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;k.put(g,k.mesh(new T.PlaneGeometry(w*M,h*M),new T.MeshBasicMaterial({map:tx,toneMapped:false})),0,0,.42*M);let old;const dr=st=>{const key=JSON.stringify([st?.pal,st?.page]);if(key==old)return;old=key;RP_LCD(cv.getContext('2d'),st||{},i);tx.needsUpdate=true};dr({pal:'blur'});k.screens.push(dr);k.part(i?'scrr':'scrl',g,{zoom:6})}
  for(const q of m.top)c.key(E,q.num?{...q,t:q.t}:q);for(const q of m.top.filter(q=>q.num))c.label(E,String(q.num),q.x+5.7,q.y+3.2,1.4,'#c9cdcd').position.z=2.56*M;
  for(const q of m.soft)c.key(E,q);for(const q of m.sknobs)c.knob(E,q,{tall:1,h:14.4});
  /* rear plate and connectors; drawing pixels, 3.08 px per mm */
  const B=back(349.6,33.2,-19),X=x=>(x-661)/3.08,Y=y=>-(y-692)/3.08/Math.cos(18.5*Math.PI/180);
  const ac=k.group(B,X(524)*M,Y(675)*M,0);{const q=b.iec(102/3.08*U,94/3.08*U);q.rotation.z=Math.PI/2;ac.add(q)};k.part('ac',ac,{zoom:4});
  const dc=k.group(B,X(629.5)*M,Y(669)*M,0);dc.add(b.io(U).xlrm(4));k.part('dc',dc,{zoom:4});c.label(B,'+12V',X(629.5),Y(718),2.1,'#e8ebeb');
  for(const [id,x,t] of [['poe',718,'‹···› PoE'],['eth',767,'‹···›']]){const g=k.group(B,X(x)*M,Y(687)*M,0);g.add(b.rj45(48/3.08*U,42/3.08*U,{dark:1}));k.part(id,g,{zoom:3});c.label(B,t,X(x+(id=='poe'?3:0)),Y(718),2,'#e8ebeb')}
  usbc(B,X(830),Y(702));c.label(B,'USB-C',X(830),Y(718),2.1,'#e8ebeb');
  c.label(back(378.6,132,-49),'DAVINCI RESOLVE',0,0,6.4,'#aab0b2');
  const S=(P,x,y)=>P.add(k.put(P,b.screw?b.screw(4.2*U*.8):k.group(P,0,0,0),x*M,y*M,.1*M));for(const x of [187,1134])S(B,X(x),Y(715));
  const B2=back(364.3,92,39.8);for(const x of [149,490,831,1171])S(B2,X(x),28)}
 if(!m.mini){const R=back(245.1,30,32.8);const g=k.group(R,0,0,0);usbc(R,0,.8);R.add(k.put(R,c.plate(rr(16,9.4,2,5),.3,mt('#0e0f10',{envMapIntensity:.2}),0),0,.8*M,-.05*M));c.label(R,'USB-C',0,-7.4,2.1,'#e8ebeb');c.label(R,'DAVINCI RESOLVE',108,.6,7,'#aab0b2')}
 for(const s of [-1,1])for(const [y,l] of m.mini?[[42,48],[262,48]]:[[42,48],[218,48]])G.add(k.put(G,c.plate(rr(17,l,2,4),3,foot,.3),s*(m.mini?172:170)*M,y*M,0));
 for(const q of m.keys)c.key(F,q,q.pts?{zoom:6}:{});for(const q of m.knobs){c.knob(F,q,{tall:1,h:17});c.label(F,q.t,q.x,q.y-13.4,2,'#aeb3b4')}
 for(const q of m.balls)c.ball(F,q,{ro:46.5,ri:22.6,prof:[[46.2,.4],[46.6,1],[46.6,8.2],[45.6,10.6],[43.4,11.9],[40.4,11.9],[36,10.8],[31,8.4],[27,6],[24,4.2],[22.8,3.2],[22.6,1.6]],top:13.6});
 return root};
/* the 5 inch screens of the Mini Panel: the message without Resolve (manual p. 3261) and the one page Blackmagic's product photo shows. Other pages are not drawn, only named. */
const RP_LCD=(g,st,i)=>{const W=912,H=496;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2d3a50');gr.addColorStop(1,'#1a2438');g.fillStyle=gr;g.fillRect(0,0,W,H);g.textAlign='center';const t=(s,x,y,h,c='#fff',w=600)=>{g.fillStyle=c;g.font=`${w} ${h}px "Barlow Semi Condensed",sans-serif`;g.fillText(s,x,y)},X=[...Array(4)].map((_,j)=>W/2+(j-1.5)*224);
 if(st.pal=='blur'){if(!i)['BLUR','SHARPEN','MIST'].forEach((s,j)=>t(s,X[j],66,26,s=='SHARPEN'?'#ffe14d':'#8b97a8'));t('SHARPEN',W/2,192,24,'#b9c2cf');t(i?'H/V Ratio':'Radius',W/2,262,54);t('• •',W/2,314,26,'#c5ccd6');(i?['0.33','0.45','0.58','0.49']:['0.35','0.50','0.65','0.55']).forEach((v,j)=>{t(v,X[j],424,40);t(['RED','GREEN','BLUE','RGB'][j],X[j],458,22,'#b9c2cf');const c=['#d9262b','#1da83a','#1c62d6'];if(j<3){g.fillStyle=c[j];g.fillRect(X[j]-70,474,140,7)}else c.forEach((q,n)=>{g.fillStyle=q;g.fillRect(X[3]-70+n*47,474,46,7)})})}
 else if(!st.pal)t('No connection to DaVinci Resolve',W/2,262,44);
 else t(i?'':(RP_PAL.find(q=>q[0]==st.pal)||[])[4]?.toUpperCase()||'',W/2,262,44)};
