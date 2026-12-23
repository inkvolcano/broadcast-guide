/* Clear-Com Gateway CG-X1, CG-X4 and the rack kit CG-X42-RU, 3D models.
   Outside sizes: manual p.20 (CG-X1 137.2 x 35.6 x 162.6 mm, CG-X4 144.8 x 35.6 x 330.2 mm).
   Every position is measured on Clear-Com's own photos (front, rear, sides, top). Rack kit: 19 in wide, depth measured on the photo from above. */
function buildGW(k,id){
 const T=k.T,S=id=='rack'?.03:id=='x4'?.045:.06,m=v=>v*S,b=BM(k,S),A=k.scene;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.42),envMapIntensity:o.metalness>.5?.85:.25,roughness:.65,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#d6d1c7')=>mat(c,{metalness:.88,roughness:.26}),blk=(o={})=>mat('#141618',o),ink='#f0f3f4';
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(p,mt,n=44)=>k.mesh(b.lathe(p,n),mt),txt=(g,t,x,y,h,o={})=>at(g,k.text(t,{h:m(h*1.27),color:ink,w:600,...o}),x,y,o.z??.08);
 const ccw=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)<0?p.slice().reverse():p,shp=(p,hs=[])=>{const s=k.shape(ccw(p).map(q=>q.map(m)));hs.forEach(h=>{const a=new T.Path;ccw(h).slice().reverse().forEach((q,i)=>i?a.lineTo(m(q[0]),m(q[1])):a.moveTo(m(q[0]),m(q[1])));a.closePath();s.holes.push(a)});return s};
 const rr=(x,y,w,h,r)=>{const o=[];for(const [cx,cy,a] of [[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]])for(let i=0;i<=8;i++){const t=(a+i/8)*Math.PI/2;o.push([x+cx+r*Math.cos(t),y+cy+r*Math.sin(t)])}return o},circ=(x,y,r,n=48,ry=r)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*6.28318),y+ry*Math.sin(i/n*6.28318)]);
 const crv=(p,n=8,cl=false)=>new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q[0],q[1],0)),cl,'centripetal').getPoints(n*(p.length-(cl?0:1))).map(v=>[v.x,v.y]);
 const V=p=>new T.Vector3(...p.map(m)),glow=(mt,c,off)=>{mt.color.copy(lin(c||off)).multiplyScalar(c?.25:.42);mt.emissive.copy(lin(c||'#000000'));mt.emissiveIntensity=c?.75:0};
 const flat=(c)=>new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide}),inkShape=(g,p,c=ink,z=.06,hs=[])=>{const o=k.mesh(new T.ShapeGeometry(shp(p,hs)),flat(c));o.castShadow=false;o.userData.ink=1;return at(g,o,0,0,z)};
 /* a groove or strip along a line of points, w wide */
 const strip=(p,w)=>{const L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l*w/2,ny=(c[0]-a[0])/l*w/2;L.push([q[0]+nx,q[1]+ny]);R.push([q[0]-nx,q[1]-ny])});return [...L,...R.reverse()]};
 /* a flat band swept along points in space; 'across' is its wide direction */
 const sweep=(pts,w,t,mt,across=[1,0,0],n=64,scale)=>{const c=new T.CatmullRomCurve3(pts.map(V),false,'centripetal'),P=c.getPoints(n),v=[],ix=[],ax=new T.Vector3(...across);P.forEach((p,i)=>{const d=P[Math.min(n,i+1)].clone().sub(P[Math.max(0,i-1)]).normalize(),nn=new T.Vector3().crossVectors(d,ax).normalize(),f=scale?scale(i/n):1;for(const [a,e] of [[1,1],[-1,1],[-1,-1],[1,-1]]){const q=p.clone().addScaledVector(ax,a*m(w)/2*f).addScaledVector(nn,e*m(t)/2);v.push(q.x,q.y,q.z)}if(i<n)for(let j=0;j<4;j++){const a=i*4+j,e=i*4+(j+1)%4;ix.push(a,a+4,e,e,a+4,e+4)}});ix.push(0,1,2,0,2,3);const l=n*4;ix.push(l,l+2,l+1,l,l+3,l+2);let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g=g.toNonIndexed();g.computeVertexNormals();return k.mesh(g,mt)};
 function scr(r=2.2,c){const g=new T.Group;g.add(turn([[r,0],[r*.95,.5],[r*.7,.9],[0,1]],c?blk({roughness:.4}):steel('#e6e2da'),26));for(const a of [0,Math.PI/2]){const z=k.box(m(r*1.1),m(r*.28),m(.1),flat('#26282a'));z.rotation.z=a;z.position.z=m(.98);g.add(z)}return g}
 /* black brushed aluminium */
 const alu=(o={})=>mat('#202326',{roughness:.98,metalness:0,envMapIntensity:.06,...o,...(o.roughness?{roughness:.95}:{})}),dark=(o={})=>mat('#0c0e10',{roughness:.9,envMapIntensity:.08,...o});
 const phil=(r=2.7)=>{const g=new T.Group;g.add(turn([[r,-.6],[r,.15],[r*.9,.35],[0,.4]],mat('#1a1c1e',{roughness:.45,metalness:.3,envMapIntensity:.4}),30));for(const a of [0,Math.PI/2]){const z=k.box(m(r*1.15),m(r*.26),m(.08),flat('#000000'));z.rotation.z=a+.3;z.position.z=m(.42);g.add(z)}const o=k.mesh(new T.RingGeometry(m(r),m(r+.35),30),flat('#050607'));o.position.z=m(.06);g.add(o);return g};
 const side=(x,y,z,r,p=A)=>{const g=new T.Group;g.position.set(m(x),m(y),m(z));g.rotation.y=r;p.add(g);return g};
 if(id=='rack')rack();else unit(id=='x4');

 function unit(x4){
 const W=x4?144.8:137.2,D=x4?330.2:162.6,HW=W/2,HD=D/2,FT=2.6,H=35.6-FT,BW=HW-1.9,FW=HW-.4,FD=8.5,G=new T.Group;G.position.y=m(FT);A.add(G);
 const F=side(0,0,HD,0,G),B=side(0,0,-HD,Math.PI,G),R=side(BW,0,0,Math.PI/2,G),L=side(-BW,0,0,-Math.PI/2,G);
 const P=(i,o,z=5,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),C=x=>(x-968)*.075,Y=y=>(445-y)*.075,N=x4?8:2,pc=i=>(i-(N-1)/2)*14.1;
 /* ---- front plate: folded over the top and round both sides ---- */
 const bw=N*14.1+3.6,by=[9.4,22.5],win=[C(966),Y(118)],hole=[0,Y(368)],led=[];for(let i=0;i<N;i++)led.push(pc(i)-2.95,pc(i)+2.95);
 {const o=[[-FW,1.4],[-FW+1.6,0],[FW-1.6,0],[FW,1.4],[FW,H-1.2],[FW-1.2,H],[-FW+1.2,H],[-FW,H-1.2]],hs=[rr(0,(by[0]+by[1])/2,bw,by[1]-by[0],.3),rr(win[0],win[1],5.1,1.6,.2),circ(hole[0],hole[1],1.35,28),...led.map(x=>rr(x,Y(350),2.7,1.9,.15))];
  const pl=k.ext(shp(o,hs),m(1.3),alu(),m(.25));at(F,pl,0,0,-1.6);
  /* fold on the top, with the two corner notches behind it */
  const t=k.rbox(m(W-3),m(1.2),m(4.4),m(.5),alu(),m(.2));at(F,t,0,H-.65,-4.6);
  for(const s of [-1,1]){const w=k.ext(shp([[0,2.2],[1.4,.4],[FD,.4],[FD,H-.6],[0,H-.6]].map(q=>[s>0?q[0]:FD-q[0],q[1]])),m(1.2),alu(),m(.15)),g=side(s*(FW-1.2),0,HD-(s>0?0:FD),s*Math.PI/2,G);g.add(w);const f=side(s*(FW+.15),x4?13.5:12.9,HD-4.6,s*Math.PI/2,G);f.add(phil(2.5))}
  at(F,k.box(m(FW*2-3),m(H-2),m(.2),flat('#040506')),0,H/2,-13.5);
  const bk=k.box(m(1),m(H-4),m(12),dark());for(const s of [-1,1])at(F,bk.clone(),s*(FW-3),H/2,-7.5)}
 /* ---- body: bottom tray, side walls with vent holes ---- */
 const n=x4?23:12,pitch=x4?11.01:10.82,v0=x4?45.5:16.9,vh=[];for(let i=0;i<n;i++)vh.push([v0+i*pitch,22],[v0+(i+.28)*pitch,16.4]);
 const rv=(x4?[57.4,166.8,276.8]:[31.2,139.4]);
 for(const [g,s] of [[R,1],[L,-1]]){/* d counts from the rear; the local x axis points to the rear on the right side and to the front on the left */
  const X=d=>s*(HD-d);const w=k.mesh(new T.ShapeGeometry(shp([[X(0),1],[X(D-FD),1],[X(D-FD),H-1],[X(0),H-1]],vh.map(q=>circ(X(q[0]),q[1],1.45,22)))),alu());g.add(w);
  at(g,k.box(m(D-14),m(H-4),m(.3),flat('#030404')),0,H/2,-3.4);
  for(const d of rv){const q=new T.Group;q.add(turn([[2.1,-.1],[2.1,.35],[1.7,.6],[1.2,.6],[1.1,.1],[0,.1]],steel('#b4b0a8'),26));at(g,q,X(d),4.8,0)}
  k.part(s>0?'ventR':'ventL',at(g,(()=>{const o=k.box(m(n*pitch+3),m(10),m(.02),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));o.castShadow=o.receiveShadow=false;return o})(),X(v0+(n-1)*pitch/2+1.5),19.2,.05),{n:[0,0,1],zoom:x4?14:9})}
 at(G,k.box(m(BW*2),m(1),m(D-FD),alu()),0,.6,-FD/2);
 /* ---- lid with overhanging lips at both sides, and a flap down the rear ---- */
 {const LD=D-5.6,t=1.15,o=[[-HW,H-6.5],[-HW+t,H-6.5],[-HW+t,H-t-.3],[HW-t,H-t-.3],[HW-t,H-6.5],[HW,H-6.5],[HW,H-1.2],[HW-.4,H-.35],[HW-1.2,H],[-HW+1.2,H],[-HW+.4,H-.35],[-HW,H-1.2]];
  const cut=D-FD-.4,lid=k.ext(shp(o),m(cut),alu({roughness:.7,color:lin('#2b2f33').multiplyScalar(.42)}),0);at(G,lid,0,0,-HD);
  const top=k.box(m(W-10),m(t),m(FD-5.2),alu({roughness:.7}));at(G,top,0,H-t/2,HD-FD-.4+(FD-5.2)/2);
  /* rear flap with the two cut-outs */
  const f=side(0,0,-HD-.05,Math.PI,G),bx=x=>(x-965)*.0752*(W/144.8),y0=16.6,q=(x0,x1)=>{const r=1.8,o=[[x0,H-.5],[x1,H-.5],[x1,y0+r]];for(let i=1;i<=6;i++){const a=i/6*Math.PI/2;o.push([x1-r+r*Math.cos(a),y0+r-r*Math.sin(a)])}for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;o.push([x0+r-r*Math.sin(a),y0+r-r*Math.cos(a)])}return o};
  for(const [p,w] of [[82,662],[862,1084],[1266,1850]])f.add(k.ext(shp(q(bx(p),bx(w))),m(1),alu({roughness:.55}),m(.12)))}
 /* ---- rear ---- */
 const bx=x=>(x-965)*.0752*(W/144.8),byy=y=>(970-y)*.0752,dc=[bx(757),byy(675)],us=[bx(1168),byy(666)];
 {const o=[[-BW,1],[-BW+1,.2],[BW-1,.2],[BW,1],[BW,H-1.4],[-BW,H-1.4]];at(B,k.ext(shp(o,[circ(dc[0],dc[1],5,40),rr(us[0],us[1],12.4,11.8,.3)]),m(1),alu(),m(.1)),0,0,-1.1)}
 at(B,k.box(m(BW*2-4),m(H-4),m(.2),flat('#040506')),0,H/2,-14);
 {const g=new T.Group;for(const [x,y] of [[350,683],[1592,670]]){const q=new T.Group,r=5.9,p=[];for(let j=0;j<144;j++){const a=j/144*6.28318,d=[0,.08,.38,.08][j%4];p.push([(r-d)*Math.cos(a),(r-d)*Math.sin(a)])}const bl=mat('#17191b',{roughness:.38,metalness:.45,envMapIntensity:.5});at(q,k.ext(shp(p),m(4.6),bl,m(.3)),0,0,1.1);q.add(turn([[5.1,6],[4.7,6.6],[4.2,6.7],[4,6.2],[0,6.2]],bl,44));for(const [w,a] of [[6.6,.2],[4.2,1.77]]){const z=k.box(m(w),m(.85),m(.12),flat('#000000'));z.rotation.z=a;at(q,z,0,0,6.24)}at(g,q,bx(x),byy(y))}
  B.add(g);k.part('thumb',g,{n:[0,0,1],zoom:12})}
 {const g=new T.Group;g.add(turn([[7,0],[7,.9],[6.6,1.1],[5,1.1]],steel('#a8a49c'),54));const nut=k.ext(shp(Array.from({length:6},(_,i)=>[6.3*Math.cos(i*Math.PI/3+.35),6.3*Math.sin(i*Math.PI/3+.35)]),[circ(0,0,4,36)]),m(2),steel('#a8a49c'),m(.2));at(g,nut,0,0,1.1);g.add(turn([[4.5,2],[4.5,4.7],[4.2,5],[3.7,5],[3.5,4.6],[3.5,-5]],steel('#a8a49c'),48));for(let z=3.4;z<4.8;z+=.45)g.add(at(g,k.mesh(new T.TorusGeometry(m(4.5),m(.13),8,48),steel('#a8a49c')),0,0,z));at(g,k.cyl(m(3.5),m(.2),flat('#070809')),0,0,-4.8);g.add(turn([[3.4,-1],[2.6,-1.2],[2.4,-4.6]],dark(),36));const pin=turn([[1.05,-4.6],[1.05,1.6],[.7,2.1],[0,2.2]],steel('#d9b45c'),22);g.add(pin);at(B,g,...dc);P('dc',g,5)}
 {const g=new T.Group,wd=12.4,hh=11.8,out=rr(0,0,wd,hh,.5),inn=rr(0,0,wd-1.1,hh-1.1,.3),keyh=(w,h,c)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c]];
  at(g,k.ext(shp(out,[inn]),m(10),steel('#a8a49c'),m(.1)),0,0,-9.3);const wt=mat('#d5d3cb',{roughness:.9,envMapIntensity:.05});at(g,k.ext(shp(rr(0,0,wd-1.1,hh-1.1,.3),[keyh(8.9,8.2,2)]),m(8),wt,m(.1)),0,0,-8.1);at(g,k.box(m(9.4),m(9),m(.2),mat('#75726a',{roughness:.95,envMapIntensity:.05})),0,0,-7.8);at(g,k.rbox(m(5.6),m(3.2),m(7.6),m(.2),wt,m(.1)),0,0,-7.8);
  for(const [x,y] of [[-1.25,1.9],[1.25,1.9],[-1.25,-1.9],[1.25,-1.9]])at(g,k.box(m(1),m(.6),m(6),steel('#dcb861')),x,y,-7.6);at(B,g,...us);P('usb',g,5)}
 for(const [x,y] of [[117,790],[565,845],[1365,840],[1815,780]])at(B,phil(2.6),x<500||x>1500?Math.sign(x-965)*(BW-5.2):bx(x),byy(y),.05);
 for(const [x,y] of [[372,845],[1555,838]]){const q=turn([[1.8,-.2],[1.8,.35],[1.3,.6],[0,.65]],mat('#6e7276',{roughness:.6}),26);at(B,q,bx(x),byy(y),0)}
 {const g=new T.Group,l=k.rbox(m(16.4),m(5.2),m(.12),m(1),mat('#eceae4',{roughness:.8}),0);g.add(l);at(B,g,HW-17,4.9,.05);P('serial',g,6)}
 /* ---- RJ45 row ---- */
 {const gy=mat('#4a5258',{roughness:.6,envMapIntensity:.15}),mid=(by[0]+by[1])/2,U=y=>Y(y)-mid,ow=6.45,op=i=>[[-ow,U(270)],[-ow,U(178)],[ow,U(178)],[ow,U(270)],[4.7,U(270)],[4.7,U(288)],[3.15,U(288)],[3.15,U(305)],[-3.15,U(305)],[-3.15,U(288)],[-4.7,U(288)],[-4.7,U(270)]].map(q=>[q[0]+pc(i),q[1]]);
  const fr=k.ext(shp(rr(0,0,bw-.4,by[1]-by[0]-.4,.3),Array.from({length:N},(_,i)=>op(i))),m(1.6),gy,m(.15));at(F,fr,0,mid,-1);
  for(let i=0;i<N;i++){const g=new T.Group;at(F,g,pc(i),mid,0);const w=flat('#0b0e10');at(g,k.box(m(13.6),m(12.4),m(.2),flat('#030404')),0,0,-11);
   for(const [bw2,bh,x,y] of [[.3,12,6.75,0],[.3,12,-6.75,0],[13.5,.3,0,U(178)+.2],[4.2,.3,4.7,U(270)-.25],[4.2,.3,-4.7,U(270)-.25],[6.6,.3,0,U(305)-.2]])at(g,k.box(m(bw2),m(bh),m(10),w),x,y,-6);
   for(let j=0;j<8;j++){const c=k.box(m(.42),m(.35),m(6.4),steel('#d8c078'));c.rotation.x=-.42;at(g,c,(j-3.5)*1.02,U(178)-1.9,-6.4)}
   at(g,k.box(m(12.6),m(.7),m(.6),gy),0,U(178)-.35,-1.6);
   const hit=k.box(m(13.4),m(12.6),m(.02),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.castShadow=hit.receiveShadow=false;at(g,hit,0,0,.75);P('p'+(i+1),g,4)}}
 /* ---- lights ---- */
 const gl=(o,c)=>glow(o,c,'#6b6656');
 for(let i=0;i<N;i++){const g=new T.Group;at(F,g,pc(i),Y(350),0);for(const [j,s] of [[0,-1],[1,1]]){at(g,k.box(m(2.7),m(1.9),m(.2),flat('#060707')),s*2.95,0,-1.5);const o=k.box(m(2.1),m(1.15),m(.8),mat('#6b6656',{roughness:.45}));at(g,o,s*2.95,.1,-1.3);k.screens.push(st=>gl(o.material,st.led?.[i*2+j]||null))}
   const hit=k.box(m(9.4),m(2.6),m(.02),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.castShadow=hit.receiveShadow=false;at(g,hit,0,0,.12);P('l'+(i+1),g,4)}
 {const g=new T.Group,o=k.box(m(4.9),m(1.4),m(.7),mat('#14211d',{roughness:.3}));at(g,o,0,0,-1.2);at(F,g,win[0],win[1],0);const h2=k.box(m(5.1),m(1.6),m(.02),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));at(g,h2,0,0,.1);k.screens.push(st=>glow(o.material,st.pwr?'#35e05a':null,'#14211d'));P('pled',g,4)}
 {const g=new T.Group;g.add(turn([[1.35,.05],[1.35,-5]],dark({side:T.DoubleSide}),26));at(g,k.cyl(m(1.35),m(.1),flat('#000000')),0,0,-5);at(F,g,hole[0],hole[1],0);const h2=k.cyl(m(1.35),m(.02),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));at(g,h2,0,0,.05);P('hole',g,4)}
 for(let i=0;i<N;i++)txt(F,String(i+1),pc(i)+.75,Y(407),2,{w:700,z:.12});
 for(let i=1;i<N;i++){const y1=i==N/2?Y(387):Y(362);inkShape(F,strip([[pc(i)-7.05,y1],[pc(i)-7.05,Y(424)]],.5),ink,.1)}
 {const rt=(t,y,h,w,mw)=>{const o=k.text(t,{h:m(h*1.27),color:ink,w}),wd=o.geometry.parameters.width/S;o.scale.x=Math.min(1,mw/wd);at(F,o,FW-2.2-wd*o.scale.x/2,y,.1)};rt('Gateway CG-X'+(x4?4:1),Y(68),3.3,700,31.5);rt(N+' Port',Y(120),2.5,400,10)}
 /* ---- top: strip with the port names, grain ---- */
 {const g=new T.Group;g.position.set(0,m(H),m(HD-5.6-4.2));g.rotation.x=-Math.PI/2;G.add(g);const w=N*14.2+(x4?3:2.6),h=x4?4.4:3.6;g.add(at(g,k.rbox(m(w),m(h),m(.1),m(.1),mat('#aeb6bb',{roughness:.6}),0),0,0,.02));const cw=(w-3)/N;for(let i=0;i<N;i++){const x=(i-(N-1)/2)*cw;const q=(a)=>inkShape(g,strip(a,.18),'#22282c',.14);const y=h/2-.7;q([[x-cw/2,-y],[x-cw/2,y]]);q([[x+cw/2,-y],[x+cw/2,y]]);q([[x-cw/2,y],[x+cw/2,y]]);q([[x-cw/2,-y],[x+cw/2,-y]]);at(g,k.text('Port '+(i+1),{h:m(2.2),color:'#22282c',w:500}),x,0,.15)}k.part('names',g,{n:[0,0,1],zoom:x4?9:6,az:0,el:55})}
 for(const s of [-1,1])at(G,k.box(m(3),m(.15),m(1.4),flat('#020303')),s*(HW-4.4),H+.02,HD-5.6);
 at(G,k.box(m(W-12),m(.1),m(.55),flat('#020303')),0,H+.02,HD-5.1);
 /* ---- feet ---- */
 for(const x of [-1,1])for(const z of [-1,1]){const f=k.ext(shp([[-6.9,0],[6.9,0],[5.4,-FT],[-5.4,-FT]]),m(13.4),dark(),m(.2));at(G,f,x*(BW-10.4),.1,z*(HD-(z>0?13:12))-6.7)}
 }

 /* ================= rack kit ================= */
 function rack(){
 const W=432,HW=W/2,D=353,HD=D/2,H=43.2,G=new T.Group;A.add(G);const F=side(0,0,HD,0,G),fx=x=>(x-976.5)*.2471,fy=y=>(1538-y)*.2471,top=x=>(x-535)*.485,dep=y=>177-(y-435)*.495,zz=y=>HD-dep(y);
 const P=(i,o,z=6,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),TV={az:0,el:62};
 /* front plate with two openings */
 const bays=[[fx(170),fx(748)],[fx(1200),fx(1782)]],yb=[fy(1520),fy(1384)];
 {const g=new T.Group;g.add(k.ext(shp([[-HW,0],[HW,0],[HW,H],[-HW,H]],bays.map(([a,c])=>rr((a+c)/2,(yb[0]+yb[1])/2,c-a,yb[1]-yb[0],.4))),m(1.4),alu(),m(.2)));g.children[0].position.z=-m(1.5);at(g,k.box(m(W),m(1.4),m(11),alu()),0,H-.7,-6);F.add(g);
  const mid=new T.Group;at(mid,k.box(m(bays[1][0]-bays[0][1]-1),m(yb[1]-yb[0]),m(.02),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false})),(bays[0][1]+bays[1][0])/2,(yb[0]+yb[1])/2,.12);F.add(mid);P('plate',mid,14);
  bays.forEach(([a,c],i)=>{const q=new T.Group,h=k.box(m(c-a),m(yb[1]-yb[0]),m(.02),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));h.castShadow=h.receiveShadow=false;at(q,h,0,0,.1);at(F,q,(a+c)/2,(yb[0]+yb[1])/2,0);P('bay'+(i+1),q,14)})}
 /* ears: angle pieces, long side outside the tray */
 {const g=new T.Group;F.add(g);for(const s of [-1,1]){const x0=HW+1,x1=241.3,p=[[x0,0],[x1,0],[x1,H],[x0,H]].map(q=>[s*q[0],q[1]]),sl=[fy(1387),fy(1514)].map(y=>rr(s*231.4,y,12.3,6.8,3.39));at(g,k.ext(shp(p,sl),m(1.5),alu(),m(.15)),0,0,-6.2);at(g,k.box(m(1.5),m(H),m(160),alu()),s*(HW+1),H/2,-85)}k.part('ears',g,{n:[0,0,1],zoom:26})}
 /* floor, sides, low lip at the rear */
 at(G,k.box(m(W-2),m(1.2),m(D-3),mat('#3a3536',{roughness:.97,metalness:0,envMapIntensity:.05})),0,.6,-1);for(const s of [-1,1])at(G,k.box(m(1.3),m(H),m(D-3),alu()),s*(HW-.7),H/2,-1);at(G,k.box(m(W-3),m(5),m(1.2),alu()),0,2.5,-HD+.8);
 for(const s of [-1,1])for(const y of [236,498,762])for(const h of [11,31]){const g=side(s*(HW-1.4),h,zz(y),-s*Math.PI/2,G);g.add(scr(3.4))}
 /* rails: angle pieces screwed to the floor, keyhole slots in both sides */
 const rail=(g,xf,s,y0,y1,ys)=>{/* xf = position of the upright, s = side to which the foot points */const d0=dep(y1),d1=dep(y0),l=d1-d0,z=HD-(d0+d1)/2,q=new T.Group;q.position.set(m(xf),m(1.2),m(z));g.add(q);at(q,k.box(m(15),m(1.2),m(l),alu()),s*7.5,.6,0);
  const u=side(0,0,0,Math.PI/2,q),c=6.6;at(u,k.ext(shp([[-l/2,0],[l/2,0],[l/2,12.4],[-l/2,12.4]],(l>150?[-.36,-.13,.13,.36]:[-.27,.27]).map(t=>circ(t*l,c,2.3,26))),m(1.2),alu(),0),0,0,-.6);
  for(const y of ys){const n=scr(2.6);n.rotation.x=-Math.PI/2;n.position.set(m(s*8),m(1.3),m(zz(y)-z));q.add(n)}
  for(const e of [-1,1]){const o=k.cyl(m(1.9),m(.1),flat('#030303'));o.rotation.x=-Math.PI/2;o.position.set(m(s*8),m(1.25),m(e*(l/2-10)));q.add(o)}};
 {const a=new T.Group,c=new T.Group;G.add(a,c);rail(a,top(132),-1,517,770,[626]);rail(a,top(420),1,517,770,[626]);rail(c,top(650),-1,257,720,[367,625]);rail(c,top(935),1,257,720,[367,625]);k.part('railL',a,{n:[0,1,0],zoom:16,...TV});k.part('railR',c,{n:[0,1,0],zoom:18,...TV})}
 /* power supplies with straps */
 const rb=()=>mat('#1f2123',{roughness:.95,metalness:0,envMapIntensity:.08}),tube=(p,r,mt=rb(),n=140)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(V),false,'centripetal'),n,m(r),10,false),mt),pt=(x,y,h)=>[top(x),h,zz(y)];
 const psu=(i,y0,y1,s0,s1)=>{const g=new T.Group;G.add(g);const X=top(533),l=(y1-y0)*.495,z=(zz(y0)+zz(y1))/2,q=new T.Group;q.position.set(m(X),m(1.2),m(z));g.add(q);
  const c=k.rbox(m(50),m(l),m(29),m(4),rb(),m(1.4));c.rotation.x=-Math.PI/2;q.add(c);for(let j=0;j<6;j++){const r=k.box(m(1.6),m(.5),m(20),mat('#2a2d30'));r.rotation.y=.7;r.position.set(m(-19+j*7.4),m(29.1),m(-l/2+18));q.add(r)}
  const w=zz(s1)-zz(s0),sz=(zz(s0)+zz(s1))/2-z,st=mat('#141517',{roughness:.9,metalness:0,envMapIntensity:.08});at(q,k.box(m(56),m(1.2),m(w),st),0,30.2,sz);for(const s of [-1,1]){at(q,k.box(m(1.2),m(30),m(w),st),s*27.6,15.2,sz);at(q,k.box(m(9),m(1.2),m(w-6),st),s*32,.6,sz);const n=scr(2.8);n.rotation.x=-Math.PI/2;n.position.set(m(s*33),m(1.2),m(sz));q.add(n)}
  /* mains plug at the rear end of the supply, low-voltage cable at the other end */
  const ie=k.ext(shp([[-12,-6],[-10,-11],[10,-11],[12,-6],[12,11],[-12,11]]),m(9),rb(),m(.8));ie.rotation.y=Math.PI;at(q,ie,0,14.5,-l/2+.5);const cone=k.ext(shp(rr(0,0,19,17,3)),m(17),rb(),m(1));cone.rotation.y=Math.PI;at(q,cone,0,14.5,-l/2-8.5);for(let j=0;j<5;j++){const r=k.mesh(new T.TorusGeometry(m(5.2-j*.25),m(1),8,24),rb());at(q,r,0,14.5,-l/2-27-j*3)}
  for(let j=0;j<5;j++){const r=k.mesh(new T.TorusGeometry(m(3.6-j*.2),m(.9),8,20),rb());at(q,r,0,12,l/2+2+j*3)}return g};
 const p1=psu(1,187,368,247,302),p2=psu(2,532,708,598,660);
 /* cables as they lie on the photo from above */
 const coil=(g,cx,cy,a,b2,rot,n,r,h0)=>{for(let j=0;j<n;j++){const p=[];for(let i=0;i<=24;i++){const t=i/24*6.28318,e=1-.05*(j%4)+.03*Math.sin(3*t+j),x=a*e*Math.cos(t),y=b2*(1-.09*(j%3))*Math.sin(t);p.push([top(cx)+x*Math.cos(rot)-y*Math.sin(rot),h0+3+2.6*(j%3)+1.8*Math.sin(2*t+j*1.7),zz(cy)+x*Math.sin(rot)+y*Math.cos(rot)])}const c=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(V),true,'centripetal'),120,m(r),8,true),rb());g.add(c)}};
 const plug=(g,x,y,rot)=>{const q=new T.Group;q.position.set(m(top(x)),m(13),m(zz(y)));q.rotation.y=rot;g.add(q);at(q,k.rbox(m(24),m(18),m(22),m(4),rb(),m(1.2)),0,0,0);const wh=mat('#dfe3e4',{roughness:.35});for(const [a,h] of [[-6.4,4],[6.4,4]])at(q,k.rbox(m(7.4),m(9),m(19),m(1.2),wh,m(.4)),a,h-1,21.5);at(q,k.cyl(m(3.4),m(21),wh),0,-5.2,22)};
 const dcp=(g,x,y,rot)=>{const q=new T.Group;q.position.set(m(top(x)),m(18),m(zz(y)));q.rotation.y=rot;g.add(q);q.add(turn([[0,-14],[3.4,-14],[3.4,-2],[5.2,-2],[5.2,5],[4.6,5.4],[2.7,5.4],[2.7,14],[0,14]],steel('#a8a49c'),30))};
 {const g=new T.Group;G.add(g);g.add(tube([pt(533,120,16),pt(530,92,18),pt(505,72,17),pt(470,72,14),pt(436,100,9),pt(428,150,7),pt(424,190,6),pt(395,240,6),pt(350,270,6),pt(312,310,8)],3.7));coil(g,290,412,72,38,.78,6,3.6,1);g.add(tube([pt(533,430,10),pt(515,436,6),pt(480,410,4),pt(445,340,4),pt(424,260,4),pt(428,170,5),pt(405,146,4),pt(375,170,4),pt(345,220,4),pt(312,280,5),pt(290,350,20)],1.6));coil(g,300,430,56,30,.95,3,1.6,12);plug(g,268,300,Math.PI);dcp(g,335,505,.6);p1.add(g);k.part('psu1',p1,{n:[0,1,0],zoom:20,...TV})}
 {const g=new T.Group;G.add(g);g.add(tube([pt(533,455,16),pt(536,420,22),pt(560,380,34),pt(600,340,33),pt(622,290,18),pt(630,200,9),pt(640,140,8),pt(690,117,8),pt(745,130,8),pt(785,165,8),pt(795,220,8)],3.7));coil(g,757,325,72,34,-1.05,6,3.6,1);g.add(tube([pt(545,752,8),pt(580,745,4),pt(630,690,4),pt(662,600,4),pt(662,520,4),pt(625,440,14),pt(618,360,14),pt(625,250,5),pt(637,175,5),pt(660,130,5),pt(700,128,5),pt(760,170,6),pt(790,220,18)],1.6));coil(g,765,320,58,28,-1.2,3,1.6,12);plug(g,788,440,0);dcp(g,735,450,.3);p2.add(g);k.part('psu2',p2,{n:[0,1,0],zoom:20,...TV})}
 {const g=new T.Group;G.add(g);const wh=mat('#e9ecec',{roughness:.5});for(const [x,y] of [[432,178],[630,172]]){at(g,k.rbox(m(16),m(9),m(3),m(1),wh,m(.3)),top(x),12.5,zz(y)-1.5);at(g,k.rbox(m(7),m(2),m(14),m(.8),wh,m(.3)),top(x)+3,2.4,zz(y)+8)}k.part('clips',g,{n:[0,1,0],zoom:10,...TV})}
 }
}
