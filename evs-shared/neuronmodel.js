/* EVS Neuron NFR2001 frame with two processing boards. Scale: u = 0.025 units per mm.
   Sizes: dimension drawings in the NFR2001 manual 4.2, pages 13 and 14 (482 over the ears, 446.8 body, 588.35 deep, 44 high).
   Faces: measured from the square-on photos on pages 2, 3, 4 and 7. o.v 'bc' = broadcast version (power supplies in front, connectors at the back), 'dc' = datacenter version (connectors in front). o.b 'std' or 'shuffle' (no SDI row). */
window.NEURONBOX=(k,o)=>{
 const T=k.T,u=.025,dc=o.v=='dc',HH=22,ZF=294,ZR=-294,root=k.group(null,0,0,0);
 const M=(c,r,m,e)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:e});
 const sheet=M('#8b8e8f',.42,.45,.6),steel=M('#a3a7a9',.3,.8,.8),nick=M('#c0c3c2',.3,.65,.8),black=M('#101214',.6,.15,.2),paint=M('#17191c',.55,.2,.25),dark=M('#030304',.8,0,.05),brass=M('#b58a2a',.3,.75,.7),gold=M('#a87719',.3,.75,.7);
 const box=(w,h,d,m)=>k.box(w*u,h*u,d*u,m);
 const merge=g=>{const out=new T.Group,by={};g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert();
  g.traverse(q0=>{if(!q0.isMesh)return;const met=q0.material.metalness>.5?1:0,b=by[met]??={p:[],n:[],c:[]};const q=(q0.geometry.index?q0.geometry.toNonIndexed():q0.geometry.clone()).applyMatrix4(inv.clone().multiply(q0.matrixWorld)),P=q.attributes.position.array,N=q.attributes.normal.array,c=q0.material.color;for(let i=0;i<P.length;i++){b.p.push(P[i]);b.n.push(N[i])}for(let i=0;i<P.length/3;i++)b.c.push(c.r,c.g,c.b)});
  for(const met in by){const b=by[met],q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(b.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));q.setAttribute('color',new T.Float32BufferAttribute(b.c,3));const m=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:met==1?.32:.6,metalness:met==1?.75:.1,envMapIntensity:met==1?.9:.3}));m.castShadow=m.receiveShadow=true;out.add(m)}return out};
 const art=(w,h,px,draw,m={})=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),px/w);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const q=new T.Mesh(new T.PlaneGeometry(w*u,h*u),new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.1,envMapIntensity:.3,...m}));q.receiveShadow=true;return q};
 /* faces: F looks at the front, R at the back. Both use x to the right as seen by the person who looks at it */
 const F=k.group(root,0,0,ZF*u),R=k.face(root,'right',0,0,ZR*u),IO=dc?F:R,PS=dc?R:F;
 const put=(f,q,x,y,z=0)=>k.put(f,q,x*u,y*u,z*u);

 /* ---- case ---- */
 {const L=ZF-ZR,B=223.4,hexr=(g,x,y,r)=>{g.beginPath();for(let i=0;i<6;i++){const a=(i*60+30)*Math.PI/180;g[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fill()};
  k.part('case',k.put(root,box(446.8,1.2,L,sheet),0,-(HH-.6)*u,0));
  k.part('case',k.put(root,box(446.8,1.2,L,sheet),0,(HH-.8)*u,0));
  const top=art(446.8,L,1500,(g,q)=>{g.fillStyle='#a5a8a9';g.fillRect(0,0,2e3,3e3);g.fillStyle='#1b1d1f';/* two vent fields, near the back */for(const x0 of [20.5,265])for(let r=0;r<18;r++)for(let i=0;i<20;i++){g.beginPath();g.arc((x0+i*8.2+(r%2?4.1:0))*q,(81+r*4.85)*q,2*q,0,7);g.fill()}
   g.fillStyle='#6a6e70';for(const [x,y] of [[190,30],[256.5,30],[190,313],[256.5,313],[190,441],[256.5,441],[190,556],[256.5,556],[223.4,8],[223.4,579]]){g.beginPath();g.arc(x*q,y*q,3.2*q,0,7);g.fill()}},{roughness:.45,metalness:.3});
  top.rotation.x=-Math.PI/2;k.part('case',k.put(root,top,0,(HH+.05)*u,0));
  const sd=()=>art(L,44,1600,(g,q)=>{g.fillStyle='#9a9d9e';g.fillRect(0,0,2e3,2e3);g.fillStyle='#1b1d1f';for(let r=0;r<3;r++)for(let i=0;i<10+(r==1);i++)hexr(g,(66+i*8.8-(r==1?4.4:0))*q,(22+r*6.4)*q,3.9*q);g.fillStyle='#6a6e70';for(const [x,y] of [[67,7],[184,7],[356,7],[519,7],[51,35],[197,35],[343,35],[436,35]]){g.beginPath();g.arc(x*q,y*q,2.6*q,0,7);g.fill()}},{roughness:.45,metalness:.3});
  for(const s of [-1,1]){k.part('case',k.put(root,box(1.4,44,L,sheet),s*(B-.7)*u,0,0));const f=k.face(root,s<0?'front':'rear',s*(B+.06)*u,0,0),a=sd();if(s>0){const uv=a.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i))}k.part('vents',k.put(f,a,0,0,0),{zoom:9,at:[(s<0?-1:1)*4.6,0,0]})}
  k.put(root,box(440,40,4,dark),0,0,(ZF-24)*u);k.put(root,box(440,40,4,dark),0,0,(ZR+24)*u)}
 /* ---- ears: always at the front ---- */
 for(const s of [-1,1]){const w=17,m=dc?sheet:paint,sh=k.shape([[-w/2,-HH],[w/2,-HH],[w/2,HH],[-w/2,HH]].map(p=>p.map(v=>v*u)));for(const y of [-15.9,15.9]){const h=new T.Path;h.absarc(-1.9*u,y*u,3.5*u,Math.PI/2,Math.PI*1.5);h.absarc(1.9*u,y*u,3.5*u,-Math.PI/2,Math.PI/2);sh.holes.push(h)}
  k.part('ears',put(F,k.ext(sh,2*u,m,0),s*232.4,0,-2.5),{zoom:8});k.part('ears',k.put(root,box(2,44,54,m),s*224.6*u,0,(ZF-28)*u),{zoom:8})}

 /* ---- parts ---- */
 const thumb=()=>{const g=new T.Group;g.add(k.cyl(4.7*u,2.4*u,black));k.put(g,k.cyl(3.6*u,3*u,steel),0,0,1*u);for(let i=0;i<6;i++){const a=i*Math.PI/3;k.put(g,k.cyl(.5*u,.12*u,dark,{seg:8}),Math.cos(a)*1.3*u,Math.sin(a)*1.3*u,4*u)}k.put(g,k.cyl(1.2*u,.14*u,dark),0,0,4*u);return merge(g)};
 const bncP=(()=>{const g=new T.Group;g.add(k.tube(2.6*u,2.6*u,1.95*u,9*u,nick));g.add(k.cyl(3.3*u,1.4*u,nick,{seg:6}));k.put(g,k.cyl(1.95*u,.2*u,'#e9e2cd'),0,0,5*u);k.put(g,k.cyl(.55*u,3*u,gold),0,0,5*u);for(const s of [-1,1])k.put(g,k.box(1*u,1*u,1.2*u,nick),s*2.8*u,0,7*u);return merge(g)})();
 const rj=()=>{const g=new T.Group;g.add(k.frame(15.6*u,13.4*u,4*u,1.4*u,.4*u,steel));g.add(box(13,10.8,.3,dark));for(let i=0;i<8;i++)k.put(g,box(.5,2.4,.3,gold),(i-3.5)*1.1*u,3.4*u,.3*u);k.put(g,box(3.4,2,.5,'#c8b01c'),-5.2*u,6*u,3.8*u);k.put(g,box(3.4,2,.5,'#1f9b5b'),5.2*u,6*u,3.8*u);return merge(g)};
 const cage=(w,h,q)=>{const g=new T.Group;g.add(k.frame(w*u,h*u,5*u,1*u,.3*u,steel));g.add(box(w-2,h-2,.3,dark));if(q)k.put(g,box(w-5,2.4,1,'#26282a'),0,0,.3*u);else k.put(g,box(5,1.2,2.2,steel),0,-(h/2-1.6)*u,2.6*u);return merge(g)};
 const holes=(b,xs,y,id)=>{const g=new T.Group;for(const x of xs)k.put(g,k.cyl(1.1*u,.2*u,dark,{seg:16}),x*u,0,0);k.part(id,put(b,merge(g),0,y,6.3))};
 /* one processing board. px of the photo on page 2, relative to the middle of the board */
 const S=.2593,X=x=>(x-519)*S,Y=y=>(240-y)*.262;
 const board=cx=>{const b=k.group(IO,cx*u,0,0),w=190;
  k.part('board',put(b,box(w,42,1.2,sheet),0,0,5));if(o.b!='shuffle')k.part('board',put(b,box(w-1,21,1.4,M('#9b9e9f',.35,.6,.7)),0,11,5.4));k.part('board',put(b,box(w,.8,2.4,steel),0,.6,6));
  for(const [x,y] of [[172,187],[865,192]])k.part('bscrew',put(b,thumb(),X(x),Y(y),6),{zoom:6});
  if(o.b!='shuffle')for(let i=0;i<20;i++)for(const r of [0,1])k.part(i<4?'sdiin':i<8?'sdiout':'sdibi',put(b,bncP.clone(),X(215+i*32),Y(r?210:180),6),{zoom:7});
  for(const x of [172,204])for(const y of [255,286])k.part('ref',put(b,bncP.clone(),X(x),Y(y),6),{zoom:6});
  [['gpio',259],['ctl',321],['gbe',381],['gbe',443]].forEach(([id,x])=>k.part(id,put(b,rj(),X(x),Y(274),5.6),{zoom:6}));
  [517,573,628,683].forEach(x=>k.part('sfp',put(b,cage(14.4,10.4),X(x),Y(283),5.6),{zoom:6}));[753,825].forEach(x=>k.part('qsfp',put(b,cage(18.8,9.6,1),X(x),Y(284),5.6),{zoom:6}));
  holes(b,[500,526,555,580,610,635,665,690].map(X),Y(243),'sfp');holes(b,[727,743,759,775,803,818,834,849].map(X),Y(253),'qsfp');
  const lb=put(b,box(49,3.1,.2,'#e8eae8'),X(320),Y(309),5.8);k.part('mac',lb,{zoom:6})};
 board(-122);board(122);

 /* ---- power supply fronts ---- */
 const hex=(x,y,r)=>{const p=new T.Path;for(let i=0;i<=6;i++){const a=(i*60+30)*Math.PI/180;p[i?'lineTo':'moveTo']((x+Math.cos(a)*r)*u,(y+Math.sin(a)*r)*u)}return p};
 const psu=(cx,i)=>{const g=k.group(PS,cx*u,0,0),q=.2444,ox=472,XX=x=>(x-ox)*q,w=197.5;
  const sh=k.shape([[-w/2,-14.5],[w/2,-14.5],[w/2,14.5],[-w/2,14.5]].map(p=>p.map(v=>v*u))),step=7.15,ry=6.5;
  const row=(x0,x1,y,off)=>{for(let x=x0+off;x<=x1+.1;x+=step)sh.holes.push(hex(x,y,3.55))};
  for(const [a,b] of [[173,262],[322,612],[680,783]]){row(XX(a),XX(b),7.4,0);row(XX(a)-step/2,XX(b)+step/2+.5,1,0);row(XX(a),XX(b),-5.4,0)}
  k.part('psu',put(g,k.ext(sh,1.4*u,paint,0),0,0,9),{zoom:8});
  for(const s of [-1,1]){const pl=box(w,7.8,1.4,paint),h=new T.Group;h.add(pl);h.rotation.x=-s*.42;k.part('psu',put(g,h,0,s*17.8,8.6),{zoom:8});}
  k.part('psu',put(g,box(w,29,.8,dark),0,0,1.5));
  for(const x of [232,395,572,741]){const f=new T.Group;f.add(k.ring(3.6*u,2.7*u,3*u,brass));f.add(k.cyl(1*u,3*u,steel));for(let j=0;j<3;j++){const r=box(2.4,.9,2.4,brass);r.position.set(Math.cos(j*2.094+1.57)*1.9*u,Math.sin(j*2.094+1.57)*1.9*u,1.6*u);r.rotation.z=j*2.094+1.57;f.add(r)}for(let j=0;j<7;j++){const a=j/7*Math.PI*2,bl=box(7,4,.5,'#0c0d0e');bl.position.set(Math.cos(a)*7.4*u,Math.sin(a)*7.4*u,.6*u);bl.rotation.set(.4,0,a);f.add(bl)}k.part('psu',put(g,merge(f),XX(x),-.6,3.4))}
  for(const x of [290,647])put(g,k.cyl(2.6*u,.6*u,black),XX(x),1.4,10.4);
  for(const x of [88,844])k.part('pscrew',put(g,thumb(),XX(x),1.4,9.6),{zoom:6});
  k.part('psuled',put(g,k.cyl(1.4*u,2*u,k.mat('#0d6a22',{emissive:'#0a7a22',emissiveIntensity:.7})),XX(480),-6.2,5),{zoom:6})};
 psu(-126,1);psu(126,2);

 /* ---- middle plates ---- */
 {const w=53,q0=.2444;const pl=(f)=>{k.part('case',put(f,box(w,43,1.6,black),0,0,10.5))};pl(F);pl(R);
  const a=art(w,43,900,(g,q)=>{g.fillStyle='#1a1c1f';g.fillRect(0,0,2e3,2e3);const t=(s,x,y,h,c='#cfd2d4')=>{g.font=`600 ${h*q}px "Barlow Semi Condensed","Arial Narrow",Arial`;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x*q,y*q)};t('NFR2001',26.5,17.5,4.6);for(const x of [8.4,44.1]){t('SLOT',x,25.2,2);t('STATUS',x,27.8,2)}g.fillStyle='#cfd2d4';g.fillRect(17*q,32.4*q,13*q,3.4*q);t('NEURON',23.5,34.2,3,'#1a1c1f');g.strokeStyle='#cfd2d4';g.lineWidth=.6*q;for(let i=0;i<4;i++){g.beginPath();g.moveTo((31+i*1.6)*q,35.8*q);g.lineTo((32.6+i*1.6)*q,32.4*q);g.stroke()}});
  k.part('slot',put(F,a,0,0,11.45),{zoom:6});for(const x of [-18.1,17.6])k.part('slot',put(F,k.cyl(1.7*u,1*u,k.mat('#137a2c',{emissive:'#0c8a26',emissiveIntensity:.8})),x,-10.7,11.4),{zoom:6});
  const b=art(w,43,900,(g,q)=>{g.fillStyle='#53585d';g.fillRect(0,0,2e3,2e3);const t=(s,x,y,h)=>{g.font=`600 ${h*q}px "Barlow Semi Condensed","Arial Narrow",Arial`;g.fillStyle='#e8eaec';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x*q,y*q)};for(const y of [5.2,23.6]){t('-48V',16.6,y,2.8);t('PE',26.7,y,2.8);t('GND',37,y,2.8)}for(const [s,y] of [['PSU1',14],['PSU2',32.4]])for(const x of [3.4,49.6]){g.save();g.translate(x*q,y*q);g.rotate(-Math.PI/2);g.font=`600 ${2.8*q}px "Barlow Semi Condensed",Arial`;g.fillStyle='#e8eaec';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0);g.restore()}});
  k.part('power',put(R,b,0,0,11.45),{zoom:6});
  for(const y of [7.6,-10.8]){const g=new T.Group;g.add(k.plate([[-20,0],[-17,5.2],[17,5.2],[20,0],[17,-5.2],[-17,-5.2]].map(p=>p.map(v=>v*u)),.8*u,steel,.003));g.add(k.plate([[-13.4,4.8],[13.4,4.8],[12,-4.8],[-12,-4.8]].map(p=>p.map(v=>v*u)),6*u,steel,.01));k.put(g,k.plate([[-12.4,3.9],[12.4,3.9],[11.1,-3.9],[-11.1,-3.9]].map(p=>p.map(v=>v*u)),.3*u,dark,0),0,0,6*u);for(const [x,r] of [[-7.4,1.7],[0,2.7],[7.4,1.7]])k.put(g,k.cyl(r*u,1.4*u,brass),x*u,0,6*u);for(const s of [-1,1])k.put(g,k.cyl(2.4*u,5*u,steel,{seg:6}),s*17.4*u,0,0);k.part('power',put(R,merge(g),0,y,11.6),{zoom:6})}}
 return root;
};
