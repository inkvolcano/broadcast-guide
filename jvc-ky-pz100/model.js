/* 3D model of the JVC KY-PZ100 (KY-PZ100BU/BE black, KY-PZ100WU/WE white) with its infrared remote control.
   Scale: 1 unit = 28 mm. Millimetres: x to the right seen from the front, y up from the bottom plate, z towards the viewer, 0 at the pan axis.
   Outlines measured from the dimension drawings on page 109 (154 x 200.7 x 191 mm), connectors from page 21, underside from page 20, remote from page 22. */
const U=1/28,OX=-30,OY=98;
function buildCam(k,id){
 const T=k.T,PI=Math.PI,white=/^w/.test(id),root=k.group(null,OX*U,-OY*U,0);
 const M=(c,r=.5,e=.6)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:0});
 const body=white?M('#aeb0ae',.5):M('#161719',.48,.55),cone=white?M('#94979a',.42,.8):M('#232527',.42,.8),dark=M('#101113',.5,.6),line=white?M('#6f7577',.6):M('#050606',.6,.3),met=k.mat('#b9bfc0',{metalness:.85,roughness:.28}),band=k.mat(white?'#c3c7c8':'#8e9294',{metalness:.9,roughness:.25}),gold=k.mat('#d9b45a',{metalness:.8,roughness:.3}),blk=M('#050606',.7,.2);
 const put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),P=(i,o,x)=>k.part(i,o,x);
 /* normals: smooth inside 32 degrees, sharp beyond */
 const geo=(pos,idx,m)=>{if(pos.some(v=>!(v==v)))console.log('NaN skin',pos.length,pos.slice(0,3).join());const n=idx.length/3,fn=[],near={};const key=i=>[0,1,2].map(d=>Math.round(pos[i*3+d]*50)).join();const A=new T.Vector3,B=new T.Vector3,C=new T.Vector3;
  for(let f=0;f<n;f++){const [a,b,c]=[idx[f*3],idx[f*3+1],idx[f*3+2]];A.fromArray(pos,a*3);B.fromArray(pos,b*3);C.fromArray(pos,c*3);const v=B.sub(A).cross(C.sub(A));fn.push(v.clone());for(const i of [a,b,c])(near[key(i)]??=[]).push(f)}
  const u=fn.map(v=>v.clone().normalize()),P2=[],N=[],cos=Math.cos(32*PI/180);
  for(let f=0;f<n;f++){if(fn[f].lengthSq()<1e-9)continue;for(let j=0;j<3;j++){const i=idx[f*3+j],s=new T.Vector3;for(const q of near[key(i)])if(u[q].dot(u[f])>cos)s.add(fn[q]);s.normalize();P2.push(pos[i*3]*U,pos[i*3+1]*U,pos[i*3+2]*U);N.push(s.x,s.y,s.z)}}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(P2,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return k.mesh(g,m)};
 /* closed rings [x,y,z], all with the same number of points; caps 1 first, 2 last */
 const skin=(R,m,caps=3)=>{const pos=[],idx=[],n=R[0].length;R.forEach(r=>r.forEach(p=>pos.push(...p)));for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const q=(j+1)%n,a=i*n,b=a+n;idx.push(a+j,a+q,b+j,a+q,b+q,b+j)}
  const cap=(i,f)=>{const pl=R[i],ax=pl.every(p=>Math.abs(p[1]-pl[0][1])<.01)?[0,2]:[0,1];const c=pl.map(p=>new T.Vector2(p[ax[0]],p[ax[1]]));T.ShapeUtils.triangulateShape(c,[]).forEach(t=>{const q=t.map(v=>i*n+v);const [A,B,C]=q.map(v=>new T.Vector3().fromArray(pos,v*3));const N=B.clone().sub(A).cross(C.clone().sub(A)),d=ax[1]==2?N.y:N.z;idx.push(...((d>0)==f?q:[q[0],q[2],q[1]]))})};
  if(caps&1)cap(0,false);if(caps&2)cap(R.length-1,true);return geo(pos,idx,m)};
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const txt=(s,h,o={})=>k.text(s,{h:h*1.2*U,...o});
 const FF=k.face(root,'left',0,0,0),FR=k.face(root,'right',0,0,0),FU=k.face(root,'bottom',0,0,0);
 const F=(o,x,y,z)=>put(FF,o,x,y,z),R=(o,x,y,z)=>put(FR,o,x,y,z),UN=(o,x,y,z)=>put(FU,o,x,z,y);   /* R: x as seen from behind. UN: y = distance below 0 */



 const circ=(r,y,n=120)=>Array.from({length:n},(_,i)=>{const t=2*PI*i/n;return [r*Math.sin(t),y,r*Math.cos(t)]});
 const lathe=(l,m,caps=3)=>skin(l.map(([y,r])=>circ(r,y)),m,caps);

 /* ---------- fixed base: round front, connector box behind. Side walls lean in 2 mm ---------- */
 const cR=y=>77-.8*y/48,cW=y=>74-2*y/48;
 {const out=(y,e=0)=>{const r=cR(Math.min(48,y))-e,w=cW(Math.min(48,y))-e,a=Math.asin(w/r),o=[];for(let i=0;i<=84;i++){const t=-(PI-a)+2*(PI-a)*i/84;o.push([r*Math.sin(t),y,r*Math.cos(t)])}
   for(let i=1;i<=10;i++)o.push([w,y,-r*Math.cos(a)+(-94.4+r*Math.cos(a))*i/10]);for(let i=0;i<=16;i++)o.push([(w-.6)*(1-i/8),y,-95+e]);for(let i=0;i<10;i++)o.push([-w,y,-94.4+(-r*Math.cos(a)+94.4)*i/10]);return o};
  const bs=skin([[0,1],[.4,.3],[1.1,0],[12,0],[24,0],[36,0],[47,0],[47.7,.3],[48,1]]
   .map(([y,e])=>out(y,e)),body);root.add(bs);P('base',bs,{at:[-50*U,20*U,58*U],n:[-.6,0,.8],zoom:10});
  /* the box is arched on top, from 48 mm at the sides to 53.2 mm in the middle, with a round clearance for the turning part */
  const H=x=>48+5.2*(1-(x/71)**2),n=48,xs=Array.from({length:n+1},(_,i)=>-71+142*i/n),pos=[],idx=[],V=(x,y,z)=>(pos.push(x,y,z),pos.length/3-1),q=(a,b,c,d)=>idx.push(a,b,c,a,c,d);
  const zf=x=>-Math.sqrt(76.4**2-x*x);const L=xs.map(x=>({f0:V(x,47.5,zf(x)),f1:V(x,H(x),zf(x)),b1:V(x,H(x),-94.4),b2:V(x,H(x)-.6,-95),b0:V(x,47.5,-95)}));
  for(let i=0;i<n;i++){const a=L[i],b=L[i+1];q(a.f0,b.f0,b.f1,a.f1);q(a.f1,b.f1,b.b1,a.b1);q(a.b1,b.b1,b.b2,a.b2);q(a.b2,b.b2,b.b0,a.b0)}root.add(geo(pos,idx,body));
  for(const s of [-1,1])for(const [d,w] of [[0,.35],[1.7,.25]]){const l=box(w,46,.15,line);l.rotation.z=s*.041*-1;R(l,s*(71.6-d),24,95)}
  const l=box(143,.3,.15,line);R(l,0,47.6,95)}
 /* front window with the sensor and the lamp behind it */
 const bend=(half,wd,off,m,yc,rad)=>{const pos=[],idx=[],n=60,q=6,W=wd/2;for(let i=0;i<=n;i++){const u=-Math.cos(PI*i/n),x=u*W,e=Math.max(0,Math.abs(x)-(W-half)),h=Math.sqrt(Math.max(0,half*half-e*e));for(let j=0;j<=q;j++){const y=yc-h+2*h*j/q,r=rad(y)+off,a=x/r;pos.push(r*Math.sin(a),y,r*Math.cos(a))}}
  for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*(q+1)+j,b=a+q+1;idx.push(a,b,a+1,b,b+1,a+1)}return geo(pos,idx,m)};
 root.add(bend(7.6,39.8,.06,line,35.5,cR));{const w=bend(7.2,39,.14,M('#060708',.18,.6),35.5,cR);root.add(w)}
 {const w=bend(6.4,17,.2,M('#120d10',.25,.6),35.5,cR);w.rotation.y=-10/77;root.add(w);P('ir',w,{at:[-10*U,35.5*U,77*U],n:[0,0,1],zoom:6})}
 const lampM=M('#12c455',.6,.2);let lampO,tallyO;const tint=(o,c)=>o.traverse(q=>q.isMesh&&q.material.color.set(c).convertSRGBToLinear());   /* the kit gives each part its own copy of a material */
 {const w=lampO=bend(.75,3.6,.26,lampM,37,cR);root.add(w);P('power',w,{at:[0,37*U,77*U],n:[0,0,1],zoom:5})}

 /* ---------- turning part ---------- */
 const pan=k.group(root,0,0,0);
 pan.add(lathe([[48,60],[49.2,60]],dark,0));pan.add(lathe([[49.2,75],[49.4,75.5],[56.8,75.5],[57,75.2]],band,1));pan.add(lathe([[57,75.2],[57.3,74.9],[64.8,64.6],[65,64.3]],cone,2));
 const tallyM=M('#c4060e',.6,.2);
 {const g=new T.Group;g.add(bend(1.95,16,.05,line,53,()=>75.5));g.add(tallyO=bend(1.55,15.2,.14,tallyM,53,()=>75.5));pan.add(g);P('tally',g,{at:[0,53*U,75.6*U],n:[0,0,1],zoom:6})}
 /* yoke: turned shape, cut out 72 mm wide for the lens section */
 const yr=h=>h<=141?64.3-1.6*(h-65)/76:62.7*Math.sqrt(Math.max(0,1-((h-141)/57.4)**2)),yk=new T.Group;pan.add(yk);
 const slot=x=>84-15.8*Math.max(0,1-(Math.abs(x)/36)**3)**(1/3);
 {const C=[];for(let i=0;i<=30;i++){const x=36*Math.sin(i/30*PI/2),h=slot(x);C.push([Math.asin(Math.min(1,x/yr(h))),h])}
  for(let i=1;i<=40;i++){const h=84+(188-84)*Math.sin(i/40*PI/2)**1.15;C.push([Math.asin(Math.min(1,36/yr(h))),h])}
  const Q=C.length,rows=26,pos=[],idx=[],quad=(sx,sz)=>{const o=pos.length/3;C.forEach(([a,top])=>{for(let j=0;j<=rows;j++){const u=j/rows,h=65+(top-65)*(1-(1-u)**1.5),r=yr(h);pos.push(sx*r*Math.sin(a),h,sz*r*Math.cos(a))}});
    for(let i=0;i<Q-1;i++)for(let j=0;j<rows;j++){const a=o+i*(rows+1)+j,b=a+rows+1,t=[a,b,a+1,b,b+1,a+1];if(sx*sz<0)for(let q=0;q<6;q+=3)[t[q+1],t[q+2]]=[t[q+2],t[q+1]];idx.push(...t)}};
  for(const x of [-1,1])for(const z of [-1,1])quad(x,z);yk.add(geo(pos,idx,body));
  /* inside of the cut-out: trim edge, side walls and the trough under the lens section */
  const prof=[];for(let i=0;i<=30;i++){const h=84+(187.9-84)*Math.sin(i/30*PI/2);prof.push([Math.sqrt(Math.max(0,yr(h)**2-36**2)),h])}
  const loop=[...prof,...[...prof].reverse().slice(1).map(([z,h])=>[-z,h])];
  for(const s of [-1,1]){const pos=[],idx=[];loop.forEach(([z,h])=>pos.push(s*36,h,z));loop.forEach(([z,h])=>pos.push(s*35.2,h-.25,z*.992));const n=loop.length;for(let i=0;i<n-1;i++){const t=[i,i+1,n+i,i+1,n+i+1,n+i];if(s<0)for(let q=0;q<6;q+=3)[t[q+1],t[q+2]]=[t[q+2],t[q+1]];idx.push(...t)}yk.add(geo(pos,idx,M('#0b0c0d',.8,.15)));
   const sh=new T.Shape(loop.map(([z,h])=>new T.Vector2(z*.992*U,(h-.25)*U)));const w=k.mesh(new T.ShapeGeometry(sh),k.mat('#0b0c0d',{side:T.DoubleSide,roughness:.9,metalness:0,envMapIntensity:.12}));w.rotation.y=PI/2;w.position.x=s*35.2*U;yk.add(w)}
  {const pos=[],idx=[],nx=36,nz=16,trim=k.mat('#141618',{side:T.DoubleSide,roughness:.85,metalness:0,envMapIntensity:.25});for(const sz of [1,-1]){const o=pos.length/3;for(let i=0;i<=nx;i++){const x=36*Math.sin((i/nx*2-1)*PI/2),y0=slot(x),r=yr(y0),z0=Math.sqrt(r*r-x*x),y1=84.9+7.1*(x/36)**2,z1=34-7*(x/36)**2;for(let j=0;j<=nz;j++){const u=j/nz;pos.push(x,y0+(y1-y0)*u,sz*(z0+(z1-z0)*u))}}for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const a=o+i*(nz+1)+j,b=a+nz+1;idx.push(a,b,a+1,b,b+1,a+1)}}yk.add(geo(pos,idx,trim))}P('head',yk,{at:[-50*U,120*U,40*U],n:[-.6,0,.8],zoom:9})}

 /* ---------- lens section: a 62.5 mm ball cut to 68 mm wide, flat in front ---------- */
 const tilt=k.group(pan,0,137*U,0),lens=new T.Group;tilt.add(lens);
 {const R0=62.5,pos=[],idx=[],nx=30,na=96,f=56.7;for(let i=0;i<=nx;i++){const x=34*Math.sin((i/nx*2-1)*PI/2),r=Math.sqrt(R0*R0-x*x);for(let j=0;j<na;j++){const a=2*PI*j/na;pos.push(x,r*Math.sin(a),Math.min(f,r*Math.cos(a)))}}
  const hole=v=>pos[v*3+2]>0&&Math.hypot(pos[v*3],pos[v*3+1])<25;for(let i=0;i<nx;i++)for(let j=0;j<na;j++){const q=(j+1)%na,a=i*na,b=a+na;if([a+j,a+q,b+j,b+q].every(hole))continue;idx.push(a+j,b+j,a+q,b+j,b+q,a+q)}
  for(const [i,s] of [[0,-1],[nx,1]]){const c=pos.length/3;pos.push(s*34,0,0);for(let j=0;j<na;j++){const q=(j+1)%na,a=i*na;s>0?idx.push(c,a+q,a+j):idx.push(c,a+j,a+q)}}
  lens.add(geo(pos,idx,body));
  /* seam at the height of the lens axis, front and rear */
  for(const sz of [1,-1]){const p=[],x2=[];for(let i=0;i<=40;i++){const x=-34+68*i/40,z=Math.min(sz>0?f:99,Math.sqrt(R0*R0-x*x))+.07;p.push(x,-.28,sz*z,x,.28,sz*z)}for(let i=0;i<40;i++){if(sz>0&&Math.abs(-34+68*(i+.5)/40)<24.5)continue;const a=i*2;x2.push(a,a+2,a+1,a+2,a+3,a+1)}lens.add(geo(p,x2,k.mat('#070808',{side:T.DoubleSide})))}}
 {const g=new T.Group,Z=(o,z)=>put(g,o,0,0,z),b=M('#0b0c0d',.4,.7);lens.add(g);Z(ring(25.1,23.6,.7,M('#050606',.5,.3)),56.6);Z(ring(24.6,18.2,1,b),56.6);
  for(let i=0;i<6;i++)Z(ring(18.4-i*.3,17.9-i*.3,1.2,M(i%2?'#1a1c1e':'#0a0b0c',.5)),56.3-i*.75);
  Z(cyl(16.8,.4,M('#07090c',.15,.9)),51);for(const [r,z] of [[13.5,51.45],[10,51.6],[6,51.7]])Z(ring(r,r-.5,.1,M('#22262c',.3)),z);
  const gl=k.mesh(new T.SphereGeometry(40*U,48,16,0,2*PI,0,Math.asin(16.6/40)),k.mat('#26313f',{roughness:.05,metalness:.1,envMapIntensity:1.6,transparent:true,opacity:.45}));gl.rotation.x=PI/2;Z(gl,51.4-40*Math.cos(Math.asin(16.6/40)));P('lens',g,{at:[0,0,57*U],n:[0,0,1],zoom:7})}
 k.screens.push(s=>{const q=s&&s.ptz;if(q){pan.rotation.y=-q.pan*PI/180;tilt.rotation.x=-q.tilt*PI/180}if(s&&s.lamp)tint(lampO,{red:'#d80a14',green:'#12c455',orange:'#e07800'}[s.lamp]);if(s&&s.tally!=null)tint(tallyO,s.tally?'#c4060e':'#3a0b0d')});

 /* ---------- rear panel: millimetres measured in the drawing on page 21, seen from behind ---------- */
 const shell=(pts,d,m)=>k.plate(pts.map(([a,b])=>[a*U,b*U]),d*U,m,.12*U),at=(i,o,x,y,z=95,t={})=>{R(o,x,y,z);P(i,o,{zoom:4.5,...t});return o};
 const scr=(x,y,r=2.1)=>{const g=new T.Group;g.add(cyl(r,1.2,met,{top:r*.8}));put(g,box(r*1.1,.35,.1,blk),0,0,1.2);put(g,box(.35,r*1.1,.1,blk),0,0,1.2);R(g,x,y,95);return g};
 scr(-65.3,41.5);scr(64.6,41.8);scr(44.2,8.7,2.6);scr(35,5.3,2.6);R(cyl(.9,.1,blk),-65.3,34.9,95);
 {let g=new T.Group;g.add(rbox(3.4,6.9,.25,.4,line,.05));put(g,box(2.5,6,.1,blk),0,0,.25);at('theft',g,-33.7,40);
  const rj=()=>{const g=new T.Group,W=15.2,H=12.8;g.add(k.frame?rbox(W,H,.6,.5,met,.15):rbox(W,H,.6,.5,met,.15));put(g,shell([[-5.9,4.2],[5.9,4.2],[5.9,-3.2],[3.4,-3.2],[3.4,-4.8],[-3.4,-4.8],[-3.4,-3.2],[-5.9,-3.2]],.15,blk),0,-.2,.55);for(let i=0;i<8;i++)put(g,box(.45,2,.12,gold),-3.5+i,2.6,.72);for(const [s,c] of [[-1,'#7a8a2a'],[1,'#9a6a20']])put(g,box(2,1.6,.15,k.mat(c)),s*5.7,-5,.6);return g};
  at('lan',rj(),-33.7,26.2);at('rs422',rj(),17.2,26.2);
  g=new T.Group;g.add(rbox(11.9,2.3,.25,.3,line,.05));put(g,box(11,1.3,.12,blk),0,0,.22);at('sd',g,-51,34.6);
  g=new T.Group;g.add(ring(1.4,1,.12,line));g.add(cyl(1,.08,blk));at('reset',g,-59.5,31.8);
  g=new T.Group;g.add(rbox(9.5,10,.8,.5,blk,.15));put(g,ring(3.1,2.7,.15,line),0,0,.8);put(g,cyl(2.7,.06,M('#020202',.9,.1)),0,0,.8);put(g,cyl(.95,.6,met),0,0,.75);at('dc',g,-57.4,12.1);
  g=new T.Group;g.add(ring(2.9,2.5,.15,line));g.add(cyl(2.5,.08,blk));at('clamp',g,-33.5,11.8);
  g=new T.Group;g.add(ring(3.7,1.5,1.4,body));g.add(cyl(1.5,.1,blk));put(g,ring(3.75,3.45,.12,line),0,0,1.32);at('hdmifix',g,-15.4,47.1,95);
  g=new T.Group;{const o=[[-7.6,3],[7.6,3],[7.6,-.6],[5.2,-3],[-5.2,-3],[-7.6,-.6]];g.add(shell(o,.9,met));put(g,shell(o.map(([x,y])=>[x*.88,y*.76]),.2,blk),0,0,.85);put(g,box(10.4,1.2,.45,M('#26282a')),0,.2,1);for(let i=0;i<10;i++)put(g,box(.45,.3,.4,gold),-4.5+i,1,1.1)}at('hdmi',g,-15.4,37.6);
  g=new T.Group;g.add(cyl(3.3,.9,met));put(g,ring(3,2.1,.15,line),0,0,.88);put(g,cyl(1.9,.08,blk),0,0,.9);at('audio',g,.9,30.8);
  g=new T.Group;g.add(rbox(14.4,7,.9,.5,met,.15));put(g,box(12.6,5.2,.1,blk),0,0,.88);put(g,box(11.2,1.9,.5,M('#e8e8e4')),0,1,.92);for(let i=0;i<4;i++)put(g,box(1.1,.15,.5,gold),-3.5+i*2.333,0,.95);at('usb',g,50.8,38.5);
  g=new T.Group;g.add(cyl(7.2,1.2,met));put(g,cyl(4.85,8.8,met),0,0,1.2);put(g,ring(4.9,4.1,.2,met),0,0,9.9);put(g,cyl(4.1,.1,blk),0,0,9.98);put(g,cyl(1.6,.25,M('#e6e6e0')),0,0,10);put(g,cyl(.55,.15,gold),0,0,10.2);for(const s of [-1,1]){const p=cyl(1,1.4,met);p.rotation.x=-s*PI/2;put(g,p,0,s*4.6,6.8)}at('sdi',g,52.1,15.3);
  g=new T.Group;g.add(rbox(13.6,9.8,.3,.4,line,.1));put(g,rbox(13,9.2,.25,.3,M('#120d10',.2,.7),.08),0,0,.2);at('irrear',g,15.9,9.8);
  const md=()=>{const g=new T.Group;g.add(cyl(6.1,1,met));put(g,cyl(5.1,.1,blk),0,0,1);put(g,ring(5.2,4.7,.35,met),0,0,.95);
    /* pin places of the socket figure on page 21: 3 above, 3 in the middle, 2 below */
    for(const [x,y] of [[-2.3,2],[0,2],[2.3,2],[-2.6,0],[0,0],[2.6,0],[-1,-2.2],[1,-2.2]])put(g,cyl(.42,.15,M('#8d9496',.4)),x,y,1.02);put(g,box(1.8,.9,.12,M('#3a3e41')),0,3.7,1.02);return g};
  at('rs232in',md(),-17.4,13);at('rs232out',md(),.1,13);for(const x of [-17.4,.1])scr(x,22.4,1.9)}

 /* ---------- underside, measured in the drawing on page 20 ---------- */
 for(const [x,z] of [[-44,45],[44.4,45],[-63.6,-84.8],[63.4,-84.8]]){const f=cyl(4.6,1.2,M('#0c0d0e',.9,.3));UN(f,x,0,z);P('feet',f,{zoom:12})}
 const hole=(x,z,r,m=line)=>{const g=new T.Group;g.add(ring(r+.5,r,.12,m));g.add(cyl(r,.06,blk));UN(g,x,0,z);return g};
 for(const [x,z] of [[-21.6,59.3],[21.8,59.3],[-58.4,16],[60.7,0]]){const g=new T.Group;g.add(ring(Math.abs(x)>50?6.6:4.9,Math.abs(x)>50?6.2:4.5,.12,line));g.add(cyl(3.3,.2,met));put(g,box(3,.5,.1,blk),0,0,.2);put(g,box(.5,3,.1,blk),0,0,.2);UN(g,x,0,z)}
 hole(-1.8,49.3,5.5);hole(-38,-28.8,4.2);hole(39.4,-23,4.2);hole(0,14,2.2);
 {const g=new T.Group;g.add(ring(3.7,3.1,.3,met));g.add(cyl(3.1,.08,blk));UN(g,0,0,0);P('tripod',g,{zoom:7})}
 const px=x=>(x-491.5)/4.786,py=y=>(347-y)/4.786,cut=(pts,x0,y0,m=blk)=>{const s=pts.map(([a,b])=>[(px(a)-px(x0)),(py(b)-py(y0))]);const g=new T.Group;g.add(shell(s.map(([a,b])=>[a*1.0,b]),.1,m));UN(g,px(x0),0,py(y0));return g};
 {const w=cut([[625,338],[634,338],[634,413],[625,413],[625,402],[609,402],[609,418],[614,424],[612,433],[604,435],[599,428],[599,394],[625,394]],617,385);P('wire',w,{zoom:7});
  for(const p of [[[252,329],[266,329],[267,360],[272,392],[287,440],[250,450],[236,410],[230,381],[254,375]],[[698,253],[735,243],[746,278],[753,313],[731,318],[733,365],[715,365],[714,325],[708,290]]]){const c=[p.reduce((a,q)=>a+q[0],0)/p.length,p.reduce((a,q)=>a+q[1],0)/p.length];P('slots',cut(p,...c),{zoom:8})}}
 {const g=new T.Group;g.add(rbox(48.5,8.4,.25,1,line,.05));put(g,rbox(46,6,.2,.4,M('#1a1c1e',.7),.05),0,0,.15);for(const s of [0,1])for(let i=0;i<8;i++){const x=px(565+s*115.5+i*12.2)-36.3;put(g,box(1.5,4.2,.1,M('#d8dad8',.7)),x,0,.32);put(g,box(1.3,1.7,.15,M('#33373a',.6)),x,-1.1,.38)}UN(g,36.3,0,-37.3);P('dip',g,{zoom:7})}
 {const l=rbox(91.3,42.2,.12,.3,M('#c9ccca',.7),.03);UN(l,-7.7,0,-66.5);P('label',l,{zoom:9})}
 {const pts=[[-5,0],[-5,-16.3]];for(let i=0;i<=16;i++){const t=PI+i/16*PI;pts.push([5*Math.cos(t),-16.3+5*Math.sin(t)])}pts.push([5,0]);const g=new T.Group,s=new T.Shape(pts.map(([a,b])=>new T.Vector2(a*U,b*U))),h=new T.Path;h.absarc(0,-16.6*U,1.7*U,0,2*PI);s.holes.push(h);g.add(k.mesh(new T.ExtrudeGeometry(s,{depth:.6*U,bevelEnabled:false,curveSegments:16}),met));UN(g,-55.3,-.6,-92.7);P('fix',g,{at:[0,-12*U,0],zoom:7})}

 /* ---------- infrared remote control, standing next to the camera ---------- */
 const rem=k.group(root,0,0,0);rem.position.set(122*U,30*U,30*U);k.extra('remote',rem);
 {const cs=M('#1b1d20',.5),kb=M('#d3d7d7',.6),ink='#15181a',W='#e9eceb',X=p=>(p-1434)/7.115,Y=p=>45+(395-p)/7.115;
  /* outline of page 22: straight sides with a round top and a rounder bottom */
  const oc=[];const pt=[[1285,330],[1285,170],[1287,140],[1298,115],[1322,97],[1360,83],[1400,76],[1434,75],[1468,76],[1508,83],[1546,97],[1570,115],[1581,140],[1584,170],[1584,330],[1584,600],[1575,638],[1552,672],[1515,698],[1474,711],[1434,715],[1394,711],[1353,698],[1316,672],[1293,638],[1285,600]].map(([a,b])=>new T.Vector3(X(a),Y(b),0));new T.CatmullRomCurve3(pt,true,'catmullrom',.35).getPoints(110).slice(0,-1).forEach(v=>oc.push([v.x,v.y]));
  const rg=(e,z)=>oc.map(([x,y])=>[x*(1-e/21),45+(y-45)*(1-e/45),z]).reverse(),c=new T.Group;rem.add(c);c.add(skin([rg(3,-14.6),rg(.8,-12.5),rg(0,-9),rg(0,-2.5),rg(.6,-1),rg(2,0)],cs));P('remote',c,{at:[0,3*U,0],zoom:7});
  const K=(i,s,x,y,w,h,r,o={})=>{const g=new T.Group;g.add(rbox(w,h,1.2,r,kb,.2));if(s)put(g,txt(s,o.h||1.7,{color:ink}),0,o.dy||0,1.45);put(rem,g,X(x),Y(y),0);P(i,g,{press:1,zoom:4.5});return g};
  {const g=K('r-zoom','',1372,167,9.8,12.8,2.2);put(g,txt('T',2.1,{color:ink}),0,3,1.45);put(g,txt('W',2.1,{color:ink}),0,-3.2,1.45)}
  const C=(i,s,x,y,r,h)=>K(i,s,x,y,2*r,2*r,r*.985,{h});C('r-onoff','ON/OFF',1495,154,4.1,1.25);C('r-af','AF',1339,242,3.05,1.7);C('r-mf','MF',1339,387,3.05,1.7);C('r-focus','F',1529,242,3.05,1.7);C('r-focus','N',1529,387,3.05,1.7);C('r-menu','MENU',1364,633,3.6,1.3);C('r-rec','REC',1504,633,3.6,1.5);
  put(rem,ring(15,14.6,.12,M('#4a4f53')),0,Y(315),0);put(rem,ring(12.2,11.7,.5,M('#33373a')),0,Y(315),0);
  for(let q=0;q<4;q++){const a0=q*PI/2,p=[];for(let i=0;i<=12;i++){const t=a0-.7+1.4*i/12;p.push([11.4*Math.cos(t)*U,11.4*Math.sin(t)*U])}for(let i=0;i<=8;i++){const t=a0+.6-1.2*i/8;p.push([6.2*Math.cos(t)*U,6.2*Math.sin(t)*U])}
   const g=new T.Group;g.add(k.plate(p,1.2*U,kb,.2*U));const ar=k.plate([[-1*U,-1.3*U],[1*U,0],[-1*U,1.3*U]],.12*U,k.mat(ink),.01*U);ar.rotation.z=a0;put(g,ar,8.9*Math.cos(a0),8.9*Math.sin(a0),1.4);put(rem,g,0,Y(315),0);P('r-arrows',g,{press:1,zoom:5})}
  C('r-set','SET',1434,315,3.9,1.7);
  const t=txt('FOCUS',1.35,{color:W});put(rem,t,X(1529),Y(213),.12);put(rem,box(.15,(387-242)/7.115,.1,M(W)),X(1561),Y(314.5),.02);for(const y of [242,387])put(rem,box(.9,.15,.1,M(W)),X(1557.5),Y(y),.02);
  K('r-slow','SLOW',1366,436,10.7,3.5,1.7);K('r-fast','FAST',1502,436,10.7,3.5,1.7);
  [1354,1434,1514].forEach((x,i)=>{K('r-cam','CAM'+(i+1),x,484,7.7,3.8,1.85,{h:1.5});K('r-number',String(i+1),x,532,7.7,3.8,1.85,{h:2});K('r-number',String(i+4),x,579,7.7,3.8,1.85,{h:2})});
  K('r-preset','PRESET',1434,626,7.7,3.8,1.85,{h:1.2})}
}
