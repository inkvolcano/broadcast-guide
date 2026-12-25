/* The older EVS server cases: XT3, XS, XTnano and XT2+. Scale: u = 0.02 units per mm.
   Sizes: dimension drawings in the technical references (XT3 14.00 pages 6 to 9, XS 12.05, XTnano 14.00, XT2+ 10.05 pages 2 and 3): 482.6 wide over the ears, 445 body, 265.9 (6U) or 177 (4U) high, 675 deep.
   Rear panels: measured from the square-on rear drawing of each manual; the numbers below are pixels of that drawing (6U: 2000 wide, 4U: 1800 wide, XT2+: 853 wide).
   Front: the photos and front drawings in the same manuals. */
window.EVSOLDBOX=(k,o)=>{
 const T=k.T,u=.02,U6=o.U!=4,HH=U6?132.95:88.5,ZF=336,ZE=282,ZR=-339;
 const root=k.group(null,0,0,0),HM={xt3:'#0b2c3f',xt2:'#0d1f3a',xs:'#1c1c1c',nano:'#71808c'}[o.front];
 const M=(c,r,m,e)=>k.mat(c,{roughness:r,metalness:m,envMapIntensity:e});
 const grey=M('#96989a',.62,.1,.35),sheet=M('#7c8080',.5,.3,.4),door=M(HM,.6,.15,.2),blk=M('#0b0c0d',.6,.1,.2),zinc=M('#8f9294',.5,.35,.5),steel=M('#9da2a4',.3,.8,.8),nick=M('#b9bcba',.38,.55,.7),gold=k.mat('#a87719',{roughness:.3,metalness:.75}),dark=M('#050506',.7,0,.1);
 const rb=(w,h,d,r,m,b)=>{const p=[];[[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]].forEach(([x,y,a])=>{for(let i=0;i<=6;i++){const t=(a+i*15)*Math.PI/180;p.push([x*(w/2-r)+Math.cos(t)*r,y*(h/2-r)+Math.sin(t)*r])}});return k.plate(p,d,m,b)};
 const box=(w,h,d,m,x,y,z,p=root)=>k.put(p,k.box(w*u,h*u,d*u,m),x*u,y*u,z*u);
 const merge=g=>{const out=new T.Group,by={};g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert();
  g.traverse(q0=>{if(!q0.isMesh)return;const met=q0.material.metalness>.5?1:0,b=by[met]??={p:[],n:[],c:[]};const q=(q0.geometry.index?q0.geometry.toNonIndexed():q0.geometry.clone()).applyMatrix4(inv.clone().multiply(q0.matrixWorld)),P=q.attributes.position.array,N=q.attributes.normal.array,c=q0.material.color;for(let i=0;i<P.length;i++){b.p.push(P[i]);b.n.push(N[i])}for(let i=0;i<P.length/3;i++)b.c.push(c.r,c.g,c.b)});
  for(const met in by){const b=by[met],q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(b.p,3));q.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));q.setAttribute('color',new T.Float32BufferAttribute(b.c,3));const m=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:met==1?.32:.6,metalness:met==1?.75:.1,envMapIntensity:met==1?.9:.3}));m.castShadow=m.receiveShadow=true;out.add(m)}return out};
 const art=(w,h,px,draw,m={})=>{const c=document.createElement('canvas');c.width=px;c.height=Math.round(px*h/w);draw(c.getContext('2d'),c.width,c.height);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const q=new T.Mesh(new T.PlaneGeometry(w*u,h*u),new T.MeshStandardMaterial({map:t,roughness:.6,metalness:.1,envMapIntensity:.35,...m}));q.receiveShadow=true;return q};
 const SEMI='"Barlow Semi Condensed","Arial Narrow",Arial';

 /* ---- case: open at the back ---- */
 {const L=ZE-ZR,zc=(ZE+ZR)/2,B=222.5,s=1.6;k.part('case',box(445,s,L,sheet,0,HH-s/2,zc));k.part('case',box(445,s,L,sheet,0,-HH+s/2,zc));
  const side=art(L,HH*2,1552,(g,W,H)=>{const q=W/L;g.fillStyle='#84888a';g.fillRect(0,0,W,H);g.fillStyle='#17191a';
   if(o.front=='nano'){/* slanted slots: three pairs of columns, in EVS's photo */for(const x0 of [205,247,325,365,452,494])for(let y=30;y<150;y+=11.2){g.save();g.translate((x0+15)*q,y*q);g.rotate(-.96);g.beginPath();g.roundRect(-15.5*q,-2.9*q,31*q,5.8*q,2.9*q);g.fill();g.restore()}}
   else{const r=2.3*q,st=6.1*q;let j=0;for(let y=20*q+r;y<(HH*2-20)*q;y+=st*.866,j++)for(let x=203*q+r+(j%2?st/2:0);x<584*q;x+=st){g.beginPath();g.arc(x,y,r,0,7);g.fill()}}});
  k.part('vents',box(1.6,HH*2,L,sheet,-B+.8,0,zc));k.part('vents',box(1.6,HH*2,L,sheet,B-.8,0,zc));
  const F=k.face(root,'front',(-B-.15)*u,0,zc*u),R=k.face(root,'rear',(B+.15)*u,0,zc*u);k.part('vents',k.put(F,side,0,0,0),{zoom:17});const s2=side.clone();s2.material=side.material.clone();s2.geometry=side.geometry.clone();const uv=s2.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i));k.part('vents',k.put(R,s2,0,0,0),{zoom:17})}

 /* ---- front ---- */
 {const F=k.group(root,0,0,0);
  for(const s of [-1,1]){const w=17.8,sh=k.shape([[-w/2,-HH],[w/2,-HH],[w/2,HH],[-w/2,HH]].map(p=>p.map(v=>v*u)));for(const y of [5.95-HH,37.7-HH,HH-37.7,HH-5.95]){const h=new T.Path,a=3.3,b=1.7;h.absarc((s*.1-b)*u,y*u,a*u,Math.PI/2,Math.PI*1.5);h.absarc((s*.1+b)*u,y*u,a*u,-Math.PI/2,Math.PI/2);sh.holes.push(h)}k.part('ears',k.put(F,k.ext(sh,2.5*u,grey,0),s*232.4*u,0,(ZE-2.5)*u),{zoom:12})}
  for(const s of [-1,1]){const D=54,p=[],r=8;p.push([0,-HH],[D-r,-HH]);for(let i=1;i<=6;i++){const a=(-90+i*15)*Math.PI/180;p.push([D-r+Math.cos(a)*r,-HH+r+Math.sin(a)*r])}for(let i=0;i<=6;i++){const a=i*15*Math.PI/180;p.push([D-r+Math.cos(a)*r,HH-r+Math.sin(a)*r])}p.push([0,HH]);
   const sh=k.shape(p.map(q=>q.map(v=>v*u))),h=new T.Path,cx=(D-19.8)*u,R=13*u;h.absarc(cx,(HH-41)*u,R,0,Math.PI);h.absarc(cx,(-HH+43)*u,R,Math.PI,Math.PI*2);sh.holes.push(h);
   const m=k.ext(sh,7.5*u,grey,.012);m.rotation.y=-Math.PI/2;const g=new T.Group;g.add(m);k.part('handles',k.put(F,g,(s<0?-216:223.5)*u,0,ZE*u),{zoom:12,az:s*.5})}
  /* door with the name of the server */
  const DB=-HH+24,DT=HH-(U6?28:20),dh=DT-DB,dc=(DT+DB)/2;
  const nm=art(200,56,1000,(g,W,H)=>{const q=W/200;g.fillStyle='#'+door.color.getHexString();g.fillStyle=HM;g.fillRect(0,0,W,H);g.textBaseline='middle';g.textAlign='left';const t=(s,x,h,c,w=600)=>{g.font=`${w} ${h*q}px "Barlow Semi Condensed",Arial`;g.fillStyle=c;g.fillText(s,x*q,29*q);return g.measureText(s).width/q};
   if(o.front=='xt3'){let x=54;x+=t('XT',x,46,'#c9ced2')+4;g.fillStyle='#e8551c';g.fillRect(x*q,23*q,10*q,10*q);t('3',x+14,46,'#c9ced2')}
   if(o.front=='xt2'){let x=58;x+=t('XT2',x,42,'#d5d8da')+2;g.fillStyle='#e8551c';g.fillRect(x*q,6*q,13*q,13*q);g.fillStyle='#fff';g.fillRect((x+3)*q,11.3*q,7*q,2.4*q);g.fillRect((x+5.3)*q,9*q,2.4*q,7*q)}
   if(o.front=='xs')t('XS',72,50,'#e2e4e6',700);
   if(o.front=='nano'){let x=36;x+=t('XT',x,42,'#3e4658')+5;g.fillStyle='#d4391f';g.beginPath();g.roundRect(x*q,10*q,70*q,33*q,4*q);g.fill();t('nano',x+6,28,'#fff')}},{roughness:.6,metalness:.15,envMapIntensity:.2});
  const dg=new T.Group;k.put(dg,k.box(430*u,(dh+26)*u,6*u,door),0,(dc+8)*u,-3.2*u);k.put(dg,nm,(U6?14:14)*u,(U6?8:4)*u,.012);k.part('door',k.put(F,dg,0,0,300*u),{zoom:U6?15:13});
  /* top cover: 6U edge as in the photos, 4U edge as in the front drawing; the XTnano has a shallow point */
  const S=HH-(U6?0:0),edge=o.front=='xs'&&U6?[[-215.8,24.95],[-107,24.95],[-88,25.45],[-74,26.45],[-58,29.95],[-46,34.45],[-38,37.95],[-32,39.95],[36,39.95],[42,37.95],[50,34.45],[62,29.95],[78,26.45],[92,25.45],[111,24.95],[215.8,24.95]]:o.front=='nano'?[[-215.8,16],[-185,16.5],[-150,18.5],[-110,22],[-60,28],[-8,34],[8,34],[60,28],[110,22],[150,18.5],[185,16.5],[215.8,16]]:Array.from({length:25},(_,i)=>{const x=-215.8+i*431.6/24;return[x,(U6?28:24)+(U6?19:17)*(x/215.8)**2]});
  const tc=k.plate([[215.8,HH-.5],[-215.8,HH-.5],...edge.map(([x,y])=>[x,S-y])].map(p=>p.map(v=>v*u)),24*u,grey,.03);k.part('door',k.put(F,tc,0,0,305*u));box(431.6,2,24,grey,0,HH-1.2,294,F);
  const br=k.cyl(11.5*u,431*u,door,{seg:40});br.rotation.y=Math.PI/2;br.position.x=-215.5*u;const bg=new T.Group;bg.add(br);k.put(bg,k.box(431*u,21*u,20*u,k.mat('#0b0c0f',{roughness:.9,metalness:0,envMapIntensity:.05})),0,-1.5*u,-10*u);k.part('door',k.put(F,bg,0,(-HH+14)*u,318*u));
  const pw=new T.Group;pw.add(rb(22*u,30*u,2.5*u,2*u,blk,.006));const rk=rb(16*u,24*u,6*u,1.5*u,k.mat('#141517',{roughness:.4}),.012),rg=new T.Group;rg.add(rk);k.put(rg,k.ring(2.2*u,1.5*u,.004,'#e9ebeb'),0,6.5*u,6*u);k.put(rg,k.box(1*u,4.6*u,.004,'#e9ebeb'),0,-6.5*u,6*u);rg.rotation.x=.12;k.put(pw,rg,0,0,2*u);k.part('power',k.put(F,pw,190.5*u,(U6?-71:-36)*u,300*u+.022),{zoom:7})}

 /* ---- rear ---- */
 const XT2=/^xt2/.test(o.rear),FR=XT2?{w:853,x0:187,y0:o.rear=='xt2-c'?673:364,h:493}:U6?{w:2000,x0:0,y0:131,h:1170}:{w:1800,x0:0,y0:122,h:702};
 FR.sx=445/FR.w;FR.sy=HH*2/FR.h;
 const N=XT2?1:0;                                     // XT2+ numbers are those of the drawing with the V3X rear
 const P=(x,y)=>[(x-FR.x0-FR.w/2)*FR.sx,(FR.y0+FR.h/2-y)*FR.sy];
 const RF=k.face(root,'right',0,0,(ZR+24)*u);          // the panels sit 24 mm inside the edge of the case
 const at=(q,x,y,z=0)=>{const [a,b]=P(x,y);return k.put(RF,q,a*u,b*u,z*u)};
 box(441,HH*2-4,2,sheet,0,0,ZR+32);
 const pen=(g,x0,y0,q)=>{const r=FR.sy/FR.sx,X=x=>(x-x0)*q,Y=y=>(y-y0)*q*r;return{X,Y,
  r:(a,b,c,d,f)=>{g.fillStyle=f;g.fillRect(X(a),Y(b),(c-a)*q,(d-b)*q*r)},
  b:(a,b,c,d,w=3,f='#0a0a0a')=>{g.strokeStyle=f;g.lineWidth=w*q;g.strokeRect(X(a),Y(b),(c-a)*q,(d-b)*q*r)},
  p:(f,...p)=>{g.fillStyle=f;g.beginPath();p.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.fill()},
  l:(a,b,c,d,w=2,f='#0a0a0a')=>{g.strokeStyle=f;g.lineWidth=w*q;g.beginPath();g.moveTo(X(a),Y(b));g.lineTo(X(c),Y(d));g.stroke()},
  t:(s,x,y,h,f='#111',al='center',w=600)=>{g.font=`${w} ${h*q*1.3}px ${SEMI}`;g.fillStyle=f;g.textAlign=al;g.textBaseline='middle';g.fillText(s,X(x),Y(y)+q)},
  v:(s,x,y,h,f)=>{g.save();g.translate(X(x),Y(y));g.rotate(-Math.PI/2);g.font=`600 ${h*q*1.3}px ${SEMI}`;g.fillStyle=f;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0);g.restore()},
  c:(x,y,R,f)=>{g.fillStyle=f;g.beginPath();g.arc(X(x),Y(y),R*q,0,7);g.fill()},
  h:(a,b,c,d,f,bg,st,w)=>{g.save();g.beginPath();g.rect(X(a),Y(b),(c-a)*q,(d-b)*q*r);g.clip();g.fillStyle=bg;g.fillRect(X(a),Y(b),(c-a)*q,(d-b)*q*r);g.strokeStyle=f;g.lineWidth=w*q;for(let i=-40;i<60;i++){g.beginPath();g.moveTo(X(a+i*st),Y(b));g.lineTo(X(a+i*st)+(d-b)*q*r,Y(d));g.stroke()}g.restore()}}};
 const PL='#a4a8a8',K='#0a0a0a',W='#fff';
 const panel=(paint,x0,y0,x1,y1,z,px,back=1)=>{const w=(x1-x0)*FR.sx,h=(y1-y0)*FR.sy,cx=(x0+x1)/2,cy=(y0+y1)/2,pl=art(w,h,px,(g,W0,H0)=>{g.fillStyle=PL;g.fillRect(0,0,W0,H0);paint(pen(g,x0,y0,W0/(x1-x0)))});if(back)at(k.box(w*u,h*u,2*u,sheet),cx,cy,z-1.05);at(pl,cx,cy,z);return pl};

 /* connectors */
 const bncG=(m,hx)=>{const g=new T.Group;g.add(k.cyl(8.6*u,1.6*u,hx,{seg:6}));g.add(k.cyl(7*u,3*u,m));g.add(k.tube(5.4*u,5.4*u,4.3*u,13*u,m));k.put(g,k.cyl(4.3*u,.2*u,'#e6dcc4'),0,0,6*u);k.put(g,k.cyl(2.1*u,4*u,'#efe9da'),0,0,6*u);k.put(g,k.cyl(.8*u,5*u,dark),0,0,6*u);for(const s of [-1,1])k.put(g,k.cyl(1*u,2.2*u,m,{seg:12}),s*5.2*u,0,8.6*u).rotation.y=s*Math.PI/2;return merge(g)};
 const proto=bncG(nick,nick),bnc=()=>proto.clone();
 const ds=(n,W,male,rows=2)=>{const g=new T.Group,h=10,s=1.5,q=(w,hh)=>[[-w/2,hh/2],[-w/2+s,-hh/2],[w/2-s,-hh/2],[w/2,hh/2]].map(p=>p.map(v=>v*u));g.add(rb((W+13)*u,11*u,1*u,2*u,steel,.004));g.add(k.plate(q(W,h),5*u,steel,.012));k.put(g,k.plate(q(W-1.8,h-1.8),.4*u,male?'#3a3d40':'#101113',0),0,0,4.8*u);const c=rows==3?[5,5,5]:[Math.ceil(n/2),Math.floor(n/2)];c.forEach((m,r)=>{for(let j=0;j<m;j++)k.put(g,k.cyl(.62*u,(male?1.6:.15)*u,male?gold:dark,{seg:8}),((j-(m-1)/2)*(rows==3?2.3:2.77)+(rows==3&&r==1?.8:0))*u,(rows==3?(1-r)*2.3:(r?-1.5:1.5))*u,5.15*u)});for(const x of [-1,1])k.put(g,k.cyl(2.6*u,4.6*u,steel,{seg:6}),x*(W/2+4.6)*u,0,0);return merge(g)};
 const rj=(b=steel)=>{const g=new T.Group;g.add(k.frame(15.6*u,14*u,2.5*u,1.6*u,.6*u,b));g.add(k.box(12.6*u,11*u,.2*u,dark));for(let i=0;i<8;i++)k.put(g,k.box(.5*u,2.6*u,.2*u,gold),(i-3.5)*1.1*u,-3.4*u,.25*u);return merge(g)};
 const xlr=(kind,r=12.4)=>{const g=new T.Group;g.add(k.ring((r+1)*u,(r-1.2)*u,1.4*u,zinc));g.add(k.ring(r*u,(r-1.7)*u,2.6*u,blk));g.add(k.cyl((r-1.6)*u,.3*u,'#121314'));
  if(kind=='rj'){k.put(g,k.box(17*u,15*u,1.4*u,'#1b1d1f'),0,0,.7*u);k.put(g,k.box(12.6*u,10.5*u,.2*u,dark),0,.5*u,1.5*u);for(const [s,c] of [[-1,'#b5a21c'],[1,'#1f9b4b']])k.put(g,k.box(2.6*u,1.4*u,.3*u,c),s*5*u,-6.4*u,1.5*u)}
  else if(kind=='cap')k.put(g,k.cyl((r-1.4)*u,2.4*u,'#2b2d2f'),0,0,.2*u);
  else{const male=kind=='m';if(!male){k.put(g,k.cyl((r-3.2)*u,2*u,'#1d1f21'),0,0,.2*u);k.put(g,rb(9*u,6*u,3*u,1*u,steel,.006),0,(r+.6)*u,0)}for(const a of [150,30,270]){const t=a*Math.PI/180;k.put(g,k.cyl(1.2*u,(male?4:.2)*u,male?gold:dark,{seg:14}),Math.cos(t)*5*u,(Math.sin(t)*5+.6)*u,(male?.3:2.2)*u)}}
  return merge(g)};
 const usb=()=>{const g=new T.Group;g.add(k.frame(15*u,7.4*u,2.4*u,1*u,.4*u,steel));g.add(k.box(13*u,5.6*u,.2*u,dark));k.put(g,k.box(11*u,1.8*u,1.4*u,'#33373a'),0,1.2*u,.2*u);return merge(g)};
 const sasC=()=>{const g=new T.Group;g.add(k.frame(22*u,9.4*u,2.4*u,1*u,.5*u,steel));g.add(k.box(20*u,7.4*u,.2*u,dark));k.put(g,k.box(16*u,1.6*u,1.4*u,'#26292b'),0,0,.2*u);return merge(g)};
 const part=(id,q,x,y,z=.1,zoom=8)=>k.part(id,at(q,x,y,z),{zoom});
 const screw=(x,y,r=3.4,z=0)=>{const g=new T.Group;g.add(k.cyl(r*u,1.3*u,steel,{seg:20}));for(const a of [0,Math.PI/2]){const b=k.put(g,k.box(r*1.2*u,.7*u,.1*u,'#3a3d40'),0,0,1.35*u);b.rotation.z=a}return at(merge(g),x,y,z)};

 /* the network module: raised plate with SD card, 1GbE and the place for 10GbE */
 const gbe=(x0,y0,x1,y1,f)=>{const X=a=>x0+(x1-x0)*a,Y=a=>y0+(y1-y0)*a,s=(x1-x0)/727;
  panel(d=>{d.r(x0,y0,x1,y1,'#9da1a1');for(const [cx,cy] of [[.017,.14],[.044,.24],[.072,.14],[.056,.42],[.088,.42],[.185,.14],[.21,.24],[.237,.14],[.265,.24],[.22,.42],[.25,.42],[.27,.14],[.1,.24],[.54,.24],[.565,.14],[.565,.42],[.54,.44],[.62,.14],[.62,.33],[.62,.53]])d.c(X(cx),Y(cy),9.5*s,'#2a2c2d');
   d.r(x0,Y(.86),x1,y1,'#1b1c1d');for(const c of [.288,.595])d.r(X(c)-s,y0,X(c)+s,Y(.86),K);d.t('SD Card',X(.18),Y(.935),12*s,W);d.t('1GbE',X(.41),Y(.935),12*s,W);d.t('10GbE (option)',X(.796),Y(.935),12*s,W);d.t('1GbE-1',X(.355),Y(.13),13*s);d.t('1GbE-2',X(.467),Y(.13),13*s)},x0,y0,x1,y1,2.4,1500);
  const ng=new T.Group;ng.add(k.ring(4.4*u,3*u,1.6*u,steel));ng.add(k.cyl(3*u,.2*u,dark));at(merge(ng),X(.13),Y(.21),2.5);
  const g=new T.Group;g.add(k.box(30*u,3.6*u,.6*u,dark));k.put(g,k.box(26*u,1.2*u,1.4*u,'#33373a'),0,-.4*u,0);part('sd',merge(g),X(.18),Y(.72),2.5,7);
  part('gbe1',rj(),X(.355),Y(.5),2.5,7);part('gbe1',rj(),X(.467),Y(.5),2.5,7);k.part('gbe10',at(k.box(88*s*FR.sx*2.6*u,70*s*FR.sy*u*.9,.3*u,M('#8b8f90',.5,.3,.4)),X(.8),Y(.42),2.45),{zoom:8});
  screw(X(.035),Y(.61),2.4,2.45);screw(X(.94),Y(.61),2.4,2.45);screw(x0-12*s,Y(.35),4.4,1);screw(x1+11*s,Y(.35),4.4,1)};

 /* hot-swap power supply with round guard. all in px of the drawing, second one dy lower */
 const psu=(x0,y0,x1,y1,fx,fy,R,inl,lamp,h,scr)=>{const w=(x1-x0)*FR.sx,H=(y1-y0)*FR.sy,cx=(x0+x1)/2,cy=(y0+y1)/2,[cX,cY]=P(cx,cy),g=new T.Group,rel=(x,y)=>{const [a,b]=P(x,y);return[a-cX,b-cY]},add=(m,x,y,z=0)=>{const [a,b]=rel(x,y);return k.put(g,m,a*u,b*u,z*u)};
  const sh=k.shape([[-w/2,-H/2],[w/2,-H/2],[w/2,H/2],[-w/2,H/2]].map(p=>p.map(v=>v*u))),[a0,b0]=rel(fx,fy);
  const arc=(r0,r1,m,d)=>{const q=new T.Path,cl=v=>Math.max(-H/2+1,Math.min(H/2-1,v));const n=12;for(let i=0;i<=n;i++){const t=(m-d/2+d*i/n)*Math.PI/180;q[i?'lineTo':'moveTo']((a0+Math.cos(t)*r1)*u,cl(b0+Math.sin(t)*r1)*u)}for(let i=n;i>=0;i--){const t=(m-d/2+d*i/n)*Math.PI/180;q.lineTo((a0+Math.cos(t)*r0)*u,cl(b0+Math.sin(t)*r0)*u)}q.closePath();sh.holes.push(q)};
  for(let i=0;i<10;i++)arc(R*.775,R,90+i*36,32);for(let i=0;i<4;i++){arc(R*.49,R*.725,45+i*90,80);arc(R*.24,R*.455,i*90,66);const t=i*Math.PI/2,q=new T.Path;q.absarc((a0+Math.cos(t)*R*.14)*u,(b0+Math.sin(t)*R*.14)*u,R*.065*u,0,Math.PI*2);sh.holes.push(q)}
  g.add(k.ext(sh,1.6*u,zinc,0));add(k.cyl(R*1.02*u,.4*u,'#0a0b0c'),fx,fy,-9);add(k.cyl(R*.36*u,6*u,'#26282a'),fx,fy,-8.6);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,bl=k.box(R*.56*u,11*u,1*u,'#17191a');bl.position.set((a0+Math.cos(a)*R*.66)*u,(b0+Math.sin(a)*R*.66)*u,-5*u);bl.rotation.set(.35,0,a);g.add(bl)}
  for(const [x,y] of scr)add(k.cyl(3.6*u,1.2*u,steel,{seg:20}),x,y,1.6);
  k.part('psu',at(merge(g),cx,cy,8),{zoom:10});
  /* handle */
  const p0=P(h[0],h[2]),p1=P(h[1],h[3]),z1=36,pts=[[p0[0],p0[1],0],[p0[0],p0[1],z1-6],[p0[0],p0[1]-6,z1],[p0[0],p1[1]+9,z1],[p0[0]+9,p1[1],z1],[p1[0]-9,p1[1],z1],[p1[0],p1[1]+9,z1],[p1[0],p0[1]-6,z1],[p1[0],p0[1],z1-6],[p1[0],p0[1],0]].map(p=>new T.Vector3(...p.map(v=>v*u))),hd=new T.Group;
  hd.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',.12),120,4*u,12),k.mat('#1d1e1f',{metalness:.1,roughness:.5})));for(const a of [p0[0],p1[0]])k.put(hd,k.cyl(5*u,2*u,steel),a*u,p0[1]*u,0);k.put(RF,hd,0,0,9.6*u);k.part('psuhandle',hd,{zoom:10,at:[(p0[0]+p1[0])/2*u,p1[1]*u,z1*u]});
  const ie=new T.Group;ie.add(k.plate([[-26.5,0],[-14.5,12.6],[14.5,12.6],[26.5,0],[14.5,-12.6],[-14.5,-12.6]].map(p=>p.map(v=>v*u)),4*u,blk,.02));inlet(ie,4);for(const s of [-1,1])k.put(ie,k.cyl(2.8*u,.6*u,steel,{seg:20}),s*20*u,0,4*u);k.part('mains',at(merge(ie),inl[0],inl[1],9.6),{zoom:7});
  const ld=new T.Group;ld.add(k.ring(4.2*u,3*u,1*u,'#6b6f6e'));ld.add(k.cyl(3*u,1.4*u,k.mat('#0c5a1c',{emissive:'#0a6a1c',emissiveIntensity:.5})));k.part('psuled',at(ld,lamp[0],lamp[1],9.6),{zoom:7})};
 const inlet=(ie,z)=>{k.put(ie,k.plate([[-12,8],[12,8],[12,-3],[7,-8],[-7,-8],[-12,-3]].map(p=>p.map(v=>v*u)),.3*u,'#000000',0),0,0,z*u);for(const [x,y] of [[-7,2.4],[7,2.4],[0,-2]])k.put(ie,k.box(2*u,5.5*u,2*u,k.mat('#c9c2a6',{metalness:.8,roughness:.3})),x*u,y*u,z*u)};
 /* earlier power supply: wire guard with rings and four arms, light handle, no lamp */
 const psuX=(x0,y0,x1,y1,fx,fy,R,inl,sc,h)=>{const w=(x1-x0)*FR.sx,H=(y1-y0)*FR.sy,cx=(x0+x1)/2,cy=(y0+y1)/2,[cX,cY]=P(cx,cy),g=new T.Group,rel=(x,y)=>{const [a,b]=P(x,y);return[a-cX,b-cY]},add=(m,x,y,z=0)=>{const [a,b]=rel(x,y);return k.put(g,m,a*u,b*u,z*u)};
  const sh=k.shape([[-w/2,-H/2],[w/2,-H/2],[w/2,H/2],[-w/2,H/2]].map(p=>p.map(v=>v*u))),[a0,b0]=rel(fx,fy),q=new T.Path,cl=.955,n=64;for(let i=0;i<n;i++){const t=i/n*Math.PI*2,x=a0+Math.max(-R*cl,Math.min(R*cl,Math.cos(t)*R*1.06)),y=b0+Math.max(-R*cl,Math.min(R*cl,Math.sin(t)*R*1.06));q[i?'lineTo':'moveTo'](x*u,y*u)}q.closePath();sh.holes.push(q);
  g.add(k.ext(sh,1.6*u,zinc,0));add(k.cyl(R*1.06*u,.4*u,'#0a0b0c'),fx,fy,-9);add(k.cyl(R*.33*u,6*u,'#26282a'),fx,fy,-8.6);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,bl=k.box(R*.6*u,11*u,1*u,'#17191a');bl.position.set((a0+Math.cos(a)*R*.64)*u,(b0+Math.sin(a)*R*.64)*u,-5*u);bl.rotation.set(.35,0,a);g.add(bl)}
  for(const f of [.3,.44,.6,.78,.93]){const t=new T.Mesh(new T.TorusGeometry(R*f*u,1.1*u,8,48),steel);const [a,b]=rel(fx,fy);k.put(g,t,a*u,b*u,3.4*u)}
  for(const [x,y] of sc){const [a,b]=rel(x,y),L=Math.hypot(a-a0,b-b0)-R*.2,an=Math.atan2(b-b0,a-a0),r=k.box(L*u,2.2*u,2.2*u,steel);r.position.set((a0+Math.cos(an)*(R*.2+L/2))*u,(b0+Math.sin(an)*(R*.2+L/2))*u,3.4*u);r.rotation.z=an;g.add(r);k.put(g,k.ring(5*u,2.4*u,2*u,steel),a*u,b*u,1.8*u);k.put(g,k.cyl(3.6*u,2.6*u,steel,{seg:20}),a*u,b*u,1.8*u)}
  k.part('psu',at(merge(g),cx,cy,8),{zoom:10});
  const p0=P(h[0],h[2]),p1=P(h[1],h[3]),z1=36,pts=[[p0[0],p0[1],0],[p0[0],p0[1],z1-6],[p0[0],p0[1]-6,z1],[p0[0],p1[1]+9,z1],[p0[0]+9,p1[1],z1],[p1[0]-9,p1[1],z1],[p1[0],p1[1]+9,z1],[p1[0],p0[1]-6,z1],[p1[0],p0[1],z1-6],[p1[0],p0[1],0]].map(p=>new T.Vector3(...p.map(v=>v*u))),hd=new T.Group;
  hd.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',.12),120,4*u,12),k.mat('#a3a6a7',{metalness:.35,roughness:.4})));for(const a of [p0[0],p1[0]])k.put(hd,k.cyl(5*u,2*u,steel),a*u,p0[1]*u,0);k.put(RF,hd,0,0,9.6*u);k.part('psuhandle',hd,{zoom:10,at:[(p0[0]+p1[0])/2*u,p1[1]*u,z1*u]});
  const ie=new T.Group;ie.add(k.plate([[-14,9.6],[14,9.6],[14,-4],[8.6,-9.6],[-8.6,-9.6],[-14,-4]].map(p=>p.map(v=>v*u)),2.4*u,blk,.02));inlet(ie,2.4);k.part('mains',at(merge(ie),inl[0],inl[1],9.6),{zoom:7})};
 /* label plate at the upper right */
 const label=(d,x0,y0,x1,y1,s)=>{};
 EVSOLDREAR[o.rear]({k,T,u,d3:{bnc,ds,rj,xlr,usb,sasC},part,at,panel,gbe,psu,psuX,screw,merge,steel,zinc,sheet,dark,P,FR,PL,K,W,o});
 return root;
};
