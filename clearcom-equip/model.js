/* Clear-Com EQUIP wireless headset system, 3D models. 1 unit = 20 mm.
   Base station and transceiver: positions from Clear-Com's line drawings, sizes from the datasheets, depth steps from the photos.
   Inside of the base station: figures 4, 5, 6 and 10 of the installation guide.
   Headset: side and front view in the installation guide (figure 3), scaled to the sizes in the datasheet.
   Charger: photo from above and the mounting drawing in the datasheet, scaled by its 50.8 mm between the holes. */
function buildEQ(k,id){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),A=k.scene;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.42),envMapIntensity:o.metalness>.5?.85:.22,roughness:.65,metalness:.04,...o});
 const blk=(o={})=>mat('#1b1c1e',o),steel=(c='#d6d3cc')=>mat(c,{metalness:.88,roughness:.28}),flat=c=>new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide}),ink='#eef1f2';
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),sh=(p,hs=[])=>{const s=k.shape(p.map(q=>q.map(m)));hs.forEach(h=>s.holes.push(new T.Path(h.slice().reverse().map(q=>new T.Vector2(m(q[0]),m(q[1]))))));return s};
 const rr=(x,y,w,h,r,n=8)=>{const o=[];for(const [cx,cy,a] of [[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]])for(let i=0;i<=n;i++){const t=(a+i/n)*Math.PI/2;o.push([x+cx+r*Math.cos(t),y+cy+r*Math.sin(t)])}return o};
 const circ=(x,y,r,n=32)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return [x+r*Math.cos(a),y+r*Math.sin(a)]});
 const geo=(v,ix)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g};
 /* walls through a row of outlines (same number of points, seen from +z counterclockwise, z rising); a repeated outline gives a sharp edge */
 const skin=(R,mt,front=1,back=1,hs=[])=>{const v=[],ix=[],g=new T.Group;R.forEach(([p,z],r)=>{const n=p.length;p.forEach(q=>v.push(m(q[0]),m(q[1]),m(q[2]==null?z:q[2])));if(r)for(let i=0;i<n;i++){const a=(r-1)*n+i,a1=(r-1)*n+(i+1)%n;ix.push(a,a1,a1+n,a,a1+n,a+n)}});g.add(k.mesh(geo(v,ix),mt));
  if(front){const [p,z]=R[R.length-1],f=k.mesh(new T.ShapeGeometry(sh(p,hs)),mt);f.position.z=m(z);g.add(f)}if(back){const [p,z]=R[0],f=k.mesh(new T.ShapeGeometry(sh(p.map(q=>[-q[0],q[1]]).reverse())),mt);f.rotation.y=Math.PI;f.position.z=m(z);g.add(f)}return g};
 const turn=(p,mt,n=40)=>{const g=new T.LatheGeometry(p.map(q=>new T.Vector2(m(q[0]),m(q[1]))),n);g.rotateX(Math.PI/2);const o=k.mesh(g,mt);o.material.side=T.DoubleSide;return o};
 const plate=(p,d,mt,bv=.2,hs=[])=>k.ext(sh(p,hs),m(d),mt,m(bv)),inkS=(g,p,c=ink,z=.06,hs=[])=>{const o=k.mesh(new T.ShapeGeometry(sh(p,hs)),flat(c));o.castShadow=false;o.userData.ink=1;o.position.z=m(z);g.add(o);return o};
 const txt=(g,s,x,y,h,o={})=>at(g,k.text(s,{h:m(h*1.27),color:ink,w:600,...o}),x,y,o.z??.08);
 const strip=(p,w)=>{const L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l*w/2,ny=(c[0]-a[0])/l*w/2;L.push([q[0]+nx,q[1]+ny]);R.push([q[0]-nx,q[1]-ny])});return R.concat(L.reverse())};
 const glow=(mt,c,off)=>{mt.color.copy(lin(c||off)).multiplyScalar(c?.3:.42);mt.emissive.copy(lin(c||'#000000'));mt.emissiveIntensity=c?.85:0};
 const V=p=>new T.Vector3(...p.map(m)),sweep=(pts,w,t,mt,wide=[1,0,0],n=80,f)=>{const c=new T.CatmullRomCurve3(pts.map(V),false,'centripetal'),P=c.getPoints(n),v=[],ix=[],ax=new T.Vector3(...wide),K=16;
  P.forEach((p,i)=>{const d=P[Math.min(n,i+1)].clone().sub(P[Math.max(0,i-1)]).normalize(),u=ax.clone().addScaledVector(d,-ax.dot(d)).normalize(),q=new T.Vector3().crossVectors(d,u),s=f?f(i/n):[1,1];for(let j=0;j<K;j++){const a=j/K*Math.PI*2,C=Math.cos(a),D=Math.sin(a),e=.45,X=Math.sign(C)*Math.abs(C)**e*w/2*s[0],Y=Math.sign(D)*Math.abs(D)**e*t/2*s[1];const o=p.clone().addScaledVector(u,m(X)).addScaledVector(q,m(Y));v.push(o.x,o.y,o.z)}});
  for(let i=0;i<n;i++)for(let j=0;j<K;j++){const a=i*K+j,e=i*K+(j+1)%K;ix.push(a,e,a+K,e,e+K,a+K)}for(const [r,s] of [[0,1],[n,0]]){const o=v.length/3,p=P[r];v.push(p.x,p.y,p.z);for(let j=0;j<K;j++){const x=r*K+j,y=r*K+(j+1)%K;s?ix.push(o,y,x):ix.push(o,x,y)}}const g=k.mesh(geo(v,ix),mt);g.material.side=T.DoubleSide;return g};
 const keyhole=(x,y,r,s,u)=>{const o=[],a0=Math.asin(s/r);for(let i=0;i<=22;i++){const a=Math.PI/2+a0+i/22*(2*Math.PI-2*a0);o.push([x+r*Math.cos(a),y+r*Math.sin(a)])}for(let i=0;i<=10;i++){const a=i/10*Math.PI;o.push([x+s*Math.cos(a),y+u+s*Math.sin(a)])}return o};
 const scr=(r=2.4,c)=>{const g=new T.Group;g.add(turn([[r,0],[r*.95,.6],[r*.7,1],[0,1.1]],c||blk({roughness:.4,envMapIntensity:.5}),24));for(let i=0;i<3;i++){const z=k.box(m(r*1.05),m(r*.26),m(.06),flat('#050606'));z.position.z=m(1.12);z.rotation.z=i*Math.PI/3;g.add(z)}return g};
 ({base,tcvr,head,charger})[id]();

 function base(){
 const P=(i,o,z=9,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),X=x=>(x-1328.5)*.13137,Y=y=>(1076.75-y)*.13137,cs=()=>blk({roughness:.72}),W=319.5,H=193.6;
 /* ---- front cover ---- */
 const C=new T.Group;A.add(C);
 {const R=[],q=(i,z)=>[rr(0,0,W-2*i,H-2*i,Math.max(3,13-i)),z];R.push(q(1,0),q(0,1),q(0,34));for(let i=1;i<=8;i++){const a=i/8*Math.PI/2;R.push(q(8*(1-Math.cos(a)),34+8*Math.sin(a)))}R.push(q(8,42));
  const rec=rr(0,0,X(1977)-X(680.5),Y(675.5)-Y(1479),2.5);C.add(skin(R,cs(),1,1,[rec]));
  /* recess with the display */
  const i0=rr(0,0,170.3,105.6,2.5),i1=rr(0,0,166.5,101.8,2);const w=skin([[i1,38.4],[i0,42]].map(r=>[r[0].slice().reverse(),r[1]]).map(r=>r),blk({side:T.DoubleSide,roughness:.6}),0,0);C.add(w);
  const g=new T.Group;at(C,g,0,0,38.4);const f=k.mesh(new T.ShapeGeometry(sh(i1)),blk({roughness:.35,envMapIntensity:.35}));g.add(f);
  const sc=k.screen(m(154.3),m(87.8),1200,(c,w,h,s)=>eqUI(c,w,h,s.ui||EQ0));sc.position.z=m(.12);g.add(sc);P('screen',g,11)}
 {const o=plate(rr(X(416.75),Y(561.75),40.4,20.3,.6),.5,blk({roughness:.45}),.12);o.position.z=m(41.8);C.add(o)}
 /* pairing ring */
 {const g=new T.Group;at(C,g,X(2269.5),Y(1525),42);g.add(turn([[25.1,-.05],[24.7,.12],[23.5,.12],[23,-.1],[21,-.1]],blk({roughness:.5}),72));const rg=turn([[20.9,.02],[20.9,.35],[19.3,.35],[19.3,.02]],mat('#2b6fd6'),72);g.add(rg);const seg=[];for(let i=0;i<8;i++){const p=[];for(let j=0;j<=6;j++){const a=(i+j/6*.6)/8*Math.PI*2;p.push([20.1*Math.cos(a),20.1*Math.sin(a)])}const o=inkS(g,strip(p,1.7),'#ffffff',.42);seg.push(o)}
  const d=k.cyl(m(19.2),m(.12),blk({roughness:.5}),{seg:72});g.add(d);P('ring',g,8);const mt=rg.material;k.screens.push(s=>{const r=s.ring||{c:'#1f7bff'};glow(mt,r.w?null:r.c,'#17181a');seg.forEach((o,i)=>{o.visible=!!r.w;o.material.color.copy(lin(r.c))})})}
 k.extra('cover',C);
 /* ---- box behind the cover ---- */
 const B=new T.Group;A.add(B);const u=.1604,IX=x=>(x-1001)*u,IY=y=>(600.5-y)*u,gr=(o={})=>mat('#3a3b3d',{roughness:.7,...o});
 {const o=rr(0,0,305,181,13),i=rr(0,0,293,168,10);const usb=[];B.add(skin([[rr(0,0,302,178,12),-36],[o,-34.5],[o,-.2]],cs(),1,0,[i]));
  B.add(skin([[i.slice().reverse(),-33],[i.slice().reverse(),-.2]].reverse(),blk({side:T.DoubleSide,roughness:.7}),0,0));
  const win=(x0,x1,y0,y1)=>rr((IX(x0)+IX(x1))/2,(IY(y0)+IY(y1))/2,(x1-x0)*u,(y1-y0)*u,4.5),hs=[win(1545,1882,145,410),win(1545,1882,478,779),win(1545,1882,845,1110)];
  const fl=plate(rr(0,0,302,178,12),3,gr(),.2,hs);fl.position.z=-m(36);B.add(fl);
  for(const y of [444,812])for(const x of [1600,1716,1827])at(B,turn([[2.1,0],[2.1,.5],[1.5,1.1],[0,1.2]],gr({roughness:.45}),20),IX(x),IY(y),-33)}
 /* mounting feet with keyholes */
 {const g=new T.Group;B.add(g);for(const x of [170,1832])for(const y of [221,1031]){const cx=IX(x),cy=IY(y),kh=keyhole(cx,cy-1.5,3.3,1.6,5.2);const f=plate(rr(cx,cy,16.5,26,2.6),4,cs(),.4,[kh]);f.position.z=-m(32.8);g.add(f);const r=rr(cx+Math.sign(cx)*3.5,cy,23,26,3),n=skin([[r.map(q=>[q[0]-Math.sign(cx)*.5,q[1]*.995+cy*.005]),-51],[r,-50],[r,-36]],cs(),0,0);g.add(n);const bk=k.mesh(new T.ShapeGeometry(sh(rr(-(cx+Math.sign(cx)*3.5),cy,23,26,3),[keyhole(-cx,cy-1.5,3.3,1.6,5.2)])),cs());bk.rotation.y=Math.PI;bk.position.z=-m(50.9);g.add(bk);const dk=k.mesh(new T.ShapeGeometry(sh(rr(-(cx+Math.sign(cx)*3.5),cy,20,23,2.4))),flat('#08090a'));dk.rotation.y=Math.PI;dk.position.z=-m(47);g.add(dk)}k.part('mount',g,{n:[0,0,-1],zoom:20,az:.35,el:.25})}
 /* USB-C on the left side, in a cut in the wall */
 {const g=new T.Group;g.position.set(-m(152.5),m(40),-m(17));g.rotation.y=-Math.PI/2;B.add(g);const f=k.mesh(new T.ShapeGeometry(sh(rr(0,0,26,30,2))),flat('#0a0b0c'));f.position.z=m(.06);g.add(f);at(g,plate(rr(0,0,24.4,28.4,1.6),.3,blk({roughness:.8}),.1),0,0,.05);const c=k.usbc();c.scale.setScalar(m(9)/.36);c.rotation.z=Math.PI/2;at(g,c,0,0,.35);k.part('usbc',g,{n:[-1,0,.25],zoom:7,az:0,el:.1})}
 /* ---- circuit board, from the figures in the installation guide ---- */
 {const zb=-25,bd=plate([[210,980],[210,1108],[1536,1108],[1536,139],[210,139],[210,267],[160,267],[160,980]].map(q=>[IX(q[0]),IY(q[1])]),1.6,mat('#8b95b4',{roughness:.55}),.05,[[1209,177],[295,330],[223,509],[809,840],[248,993],[571,993],[1038,483]].map(q=>circ(IX(q[0]),IY(q[1]),2,18)));bd.position.z=m(zb-1.6);
  const G=new T.Group;B.add(G);G.add(bd);const lb=(s,x,y,h=3.2,o={})=>txt(G,s,IX(x),IY(y),h,{color:'#14161a',w:500,z:zb+.06,...o});
  const O=(i,o,z=6)=>k.part(i,o,{n:[0,0,1],zoom:z,el:.25});
  const cell=(x,y,n,vert,name,lx,ly)=>{const g=new T.Group;B.add(g);for(let i=0;i<n;i++){const cx=vert?x:x+i*25.5,cy=vert?y+i*25.5:y;at(g,k.box(m(3.9),m(3.9),m(3),mat('#d6d6d4',{roughness:.6})),IX(cx),IY(cy),zb+1.5);at(g,k.box(m(.7),m(.7),m(3.4),steel('#d9b45a')),IX(cx),IY(cy),zb+4)}lb(name,lx,ly)};
  cell(224,662,5,1,'J200',277,665);cell(224,815,6,1,'J600',277,818);cell(418,942,8,0,'J201',508,907);cell(648,942,8,0,'J800',738,907);cell(878,942,8,0,'J801',955,907);cell(1145,912,6,1,'J802',1201,915);cell(1095,556,5,1,'J804',1044,556);cell(1095,403,5,1,'J803',1044,403);
  {const l=(x0,x1,y0,y1)=>{const p=strip([[x0,y0],[x1,y0],[x1,y1],[x0,y1],[x0,y0]].map(q=>[IX(q[0]),IY(q[1])]),.35);inkS(G,p,'#e8ecf2',zb+.05)};l(848,1001,471,827)}
  for(const y of [479,638,822]){at(G,turn([[1.9,0],[1.9,1],[1.3,2],[0,2.4]],mat('#c8123c',{roughness:.3}),18),IX(1140),IY(y),zb)}
  at(G,k.box(m(4),m(16.4),m(4),mat('#c9ccd4')),IX(810),IY(598),zb+2);lb('J2003',808,524);lb('Serial\nDebug',742,598);at(G,k.box(m(17.6),m(2.2),m(3),mat('#c9ccd4')),IX(1049),IY(375),zb+1.5);lb('J3000',950,375);
  {const g=new T.Group;B.add(g);at(g,k.box(m(16.4),m(4.2),m(6),steel('#c6c8c8')),IX(389),IY(713),zb+3);at(g,k.box(m(10.6),m(2),m(.1),flat('#0b0c0d')),IX(389),IY(713),zb+6.1);lb('USB',391,677);lb('J?301',482,713);O('usba',g,5)}
  /* RJ45 sockets, open to the right */
  const rj=(i,x0,y0,y1,n,t)=>{const g=new T.Group;B.add(g);const w=(1536-x0)*u,h=(y1-y0)*u,cx=(IX(x0)+IX(1536))/2,cy=(IY(y0)+IY(y1))/2;at(g,k.box(m(w-.4),m(h),m(13.4),steel('#d5d3cf')),cx-.2,cy,zb+6.7);const f=new T.Group;f.position.set(m(IX(1536)-6.2),m(cy),m(zb+6.7));f.rotation.y=Math.PI/2;f.rotation.order='YXZ';g.add(f);const r=b.rj45(13,h-.5,{led:false});r.position.z=m(.12);f.add(r);lb(n,x0-52,(y0+y1)/2);txt(g,t,cx,cy,3,{color:'#15171a',w:500,z:zb+13.6});k.part(i,g,{n:[1,0,.8],zoom:7,el:.25})};
  rj('lan',1382,156,280,'J1400','Ethernet');rj('x4',1408,288,384,'J3200','Remote\nXCVR 4');rj('x3',1408,408,504,'J3400','Remote\nXCVR 3');rj('x2',1408,533,629,'J3600','Remote\nXCVR 2');rj('x1',1408,653,749,'J3800','Remote\nXCVR 1');
  /* green plug-in terminals: number strip, wire openings, black levers */
  const tb=(i,x0,x1,y0,y1,n,vert,num,lx,ly,nm)=>{const g=new T.Group;B.add(g);const w=(x1-x0)*u,h=(y1-y0)*u,cx=(IX(x0)+IX(x1))/2,cy=(IY(y0)+IY(y1))/2;at(g,k.rbox(m(w),m(h),m(11),m(.6),mat('#86c06c',{roughness:.5}),m(.3)),cx,cy,zb);for(let j=0;j<n;j++){const t=(j+.5)/n,X0=vert?x0:x0+(x1-x0)*t,Y0=vert?y0+(y1-y0)*t:y0;
    if(vert){at(g,k.box(m(9.4),m(3),m(3.4),blk({roughness:.4})),IX(x0)+2.6,IY(Y0),zb+11.6);at(g,k.box(m(4.4),m(2.6),m(.1),flat('#0b0c0c')),IX(x1)-4.4,IY(Y0),zb+11.06);txt(g,num[j],IX(x0)+9.6,IY(Y0),2.6,{color:'#142013',z:zb+11.1}).rotation.z=Math.PI/2}
    else{at(g,k.box(m(3),m(8.6),m(3.4),blk({roughness:.4})),IX(X0),IY(y1)+3,zb+11.6);at(g,k.box(m(2.6),m(4),m(.1),flat('#0b0c0c')),IX(X0),IY(y0)-4.2,zb+11.06);txt(g,num[j],IX(X0),IY(y0)-9,2.6,{color:'#142013',z:zb+11.1}).rotation.z=Math.PI}}if(nm)lb(nm,lx,ly,3.2,{color:'#eef1f6'});O(i,g,6)};
  tb('j4500',997,1159,139,240,6,0,['6','5','4','3','2','1'],1230,215,'J4500');tb('j805',1009,1114,681,906,8,1,['8','7','6','5','4','3','2','1'],1160,722,'J805');
  /* power input J1 */
  {const g=new T.Group;B.add(g);at(g,k.rbox(m(14),m(27.9),m(13),m(.8),blk({roughness:.45}),m(.3)),IX(1493),IY(935),zb);[['GND',875],['DC -',925],['DC +',976]].forEach(([t,y],j)=>{const yy=[888,940,990][j];at(g,k.box(m(.3),m(5.6),m(7),flat('#050606')),IX(1536)+.02,IY(yy),zb+6);const s=turn([[2.2,0],[2.2,.3],[0,.35]],steel(),20);at(g,s,IX(1490),IY(yy),zb+13);at(g,k.box(m(3.4),m(.6),m(.06),flat('#111')),IX(1490),IY(yy),zb+13.4);lb(t,1410,y,3.2,{color:'#f3f5f9'})});lb('J1',1495,829,3.2,{color:'#f3f5f9'});O('dcin',g,7)}
 }}

 function tcvr(){
 const X=x=>(x-1328.5)*.13155,Y=y=>(1076.75-y)*.13155*170.31/171.9,W=181.8,H=170.31,F=39.6,cs=(o={})=>blk({roughness:.6,envMapIntensity:.3,...o}),P=(i,o,z=8,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x});
 /* outline with the round bite for the screw at both sides; d = how far the outline lies inside the outer edge */
 const ny=Y(788),out=(d,bite)=>{const w=W/2-d,h=H/2-d,r=Math.max(9,22.3-d*.85),p=[],side=s=>{const cx=84.6,R=6.9,n=18,o=[];for(let i=0;i<=n;i++){const t=i/n;const a=Math.PI/2+t*Math.PI,by=R*Math.sin(a),bx=cx+R*Math.cos(a);let q=bite&&bx<w?bx:w;const lead=bite?Math.max(0,1):0;o.push([s*Math.min(w,q),ny+by*(bite?1+.9*Math.max(0,(bx-(cx-R))/R)**2*(w>cx?1:.4):1)])}return o};
  for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;p.push([w-r+r*Math.cos(a),h-r+r*Math.sin(a)])}for(let i=0;i<=8;i++){const a=(1+i/8)*Math.PI/2;p.push([-w+r+r*Math.cos(a),h-r+r*Math.sin(a)])}side(-1).forEach(q=>p.push(q));for(let i=0;i<=8;i++){const a=(2+i/8)*Math.PI/2;p.push([-w+r+r*Math.cos(a),-h+r+r*Math.sin(a)])}for(let i=0;i<=8;i++){const a=(3+i/8)*Math.PI/2;p.push([w-r+r*Math.cos(a),-h+r+r*Math.sin(a)])}side(1).reverse().forEach(q=>p.push(q));return p};
 const G=new T.Group;A.add(G);const z0=-F/2;
 {const R=[[out(1.2,1),z0+4],[out(0,1),z0+4.6],[out(0,1),z0+22]];for(let i=1;i<=9;i++){const t=i/9,a=t*Math.PI/2;R.push([out(9.75*(.55*t+.45*(1-Math.cos(a))),1),z0+22+(F-22)*(.35*t+.65*Math.sin(a))])}R.push(R[R.length-1].slice());G.add(skin(R,cs(),1,0))}
 const fr=new T.Group;at(G,fr,0,0,F/2);const dk=(o={})=>mat('#0c1015',{roughness:.35,envMapIntensity:.45,...o});
 {const a=X(926.5),bq=X(1729.5),t=Y(673.5),l=Y(1478.5),r=15,p=[[bq,Y(1174)]];for(let i=0;i<=10;i++){const q=i/10*Math.PI/2;p.push([bq-r+r*Math.cos(q),t-r+r*Math.sin(q)])}for(let i=0;i<=10;i++){const q=(1+i/10)*Math.PI/2;p.push([a+r+r*Math.cos(q),t-r+r*Math.sin(q)])}for(let i=0;i<=10;i++){const q=(2+i/10)*Math.PI/2;p.push([a+r+r*Math.cos(q),l+r+r*Math.sin(q)])}p.push([X(1431),l]);const o=k.mesh(new T.ShapeGeometry(sh(strip(p,2.9))),dk({side:T.DoubleSide}));o.position.z=m(.07);fr.add(o)}
 at(fr,plate(rr(0,0,40.4,20.3,.6),.5,blk({roughness:.42}),.12),0,0,-.1);
 const cx=X(1636.5),cy=Y(1384),R0=17.4;
 {const g=new T.Group;at(fr,g,cx,cy);for(let q=0;q<4;q++){const p=[];for(let i=0;i<=16;i++){const a=(q*90+45+9.5+i/16*71)*Math.PI/180;p.push([R0*Math.cos(a),R0*Math.sin(a)])}const o=k.mesh(new T.ShapeGeometry(sh(strip(p,3.4))),dk({side:T.DoubleSide}));o.position.z=m(.07);g.add(o)}
  const L=[];[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,y],i)=>{const q=turn([[2.1,0],[2.1,.3],[1.5,.7],[0,.9]],mat('#6d7175',{roughness:.3}),24);at(g,q,x*12.4,y*12.4);txt(g,String(i+1),x*18.2,y*18.2,3.8,{color:'#4b4f53',w:700});L.push(q)});P('ports',g,7);const c=new T.Group;at(fr,c,cx,cy);const o=turn([[2.1,0],[2.1,.3],[1.5,.7],[0,.9]],mat('#6d7175',{roughness:.3}),24);c.add(o);const hit=k.cyl(m(9),m(.05),blk({roughness:.6,envMapIntensity:.3}));c.add(hit);P('state',c,6);
  k.screens.push(s=>{const t=s.tc||{c:'#1fd06a',p:[1,0,0,0]};glow(o.material,t.c,'#6d7175');L.forEach((q,i)=>glow(q.material,t.p[i]?(t.pc||'#1fd06a'):null,'#6d7175'))})}
 /* ---- back ---- */
 const K=new T.Group;K.rotation.y=Math.PI;K.position.z=m(z0);A.add(K);const BX=x=>X(600+x*1.474),BY=y=>Y(100+y*1.474);
 const pk=rr((BX(155)+BX(556))/2,(BY(753)+BY(1035))/2,BX(556)-BX(155),BY(753)-BY(1035),4),po=rr((BX(103)+BX(606))/2,(BY(703)+BY(1040))/2,BX(606)-BX(103),BY(703)-BY(1040),9);
 {const bpl=(d,z,t,hs)=>{const o=plate(out(d,0),t,cs({roughness:.75}),.3,hs);o.position.z=m(z);K.add(o)};const kh=[58,931].map(x=>keyhole(BX(x),BY(497),2.45,1.45,4.6));bpl(1.8,-4.2,3,[pk,...kh]);
  /* raised rim that follows the sides, with the wall behind it */
  const wav=(d)=>{const l=[],xs=[[63,350],[70,378],[86,404],[104,434],[107,470],[107,505],[104,530],[86,558],[70,585],[63,616]];return xs.map(([x,y])=>[BX(x)+d,BY(y)])};const w1=wav(0),rim=(i)=>{const o=[],a=BX(63)+i,t=BY(254)-i,bt=BY(1068)+i,r=11-i*.6;for(let q=0;q<=8;q++){const e=q/8*Math.PI/2;o.push([-a-r+r*Math.cos(e),t-r+r*Math.sin(e)])}for(let q=0;q<=8;q++){const e=(1+q/8)*Math.PI/2;o.push([a+r+r*Math.cos(e),t-r+r*Math.sin(e)])}wav(i).forEach(q=>o.push(q));for(let q=0;q<=8;q++){const e=(2+q/8)*Math.PI/2;o.push([a+r+r*Math.cos(e),bt+r+r*Math.sin(e)])}for(let q=0;q<=8;q++){const e=(3+q/8)*Math.PI/2;o.push([-a-r+r*Math.cos(e),bt+r+r*Math.sin(e)])}wav(i).reverse().forEach(q=>o.push([-q[0],q[1]]));return o};
  const ro=rim(0),ri=rim(6);const o1=plate(ro,1.4,cs({roughness:.75}),.3,[ri]);o1.position.z=-m(1.4);K.add(o1);
  /* cable pocket */
  const sl=skin([[pk.map((q,i)=>[po[i][0]*.35+q[0]*.65,po[i][1]*.35+q[1]*.65]),-1.2],[pk,-1.25]].map(r=>[r[0].slice().reverse(),r[1]]).reverse(),blk({side:T.DoubleSide}),0,0);
  const pw=skin([[pk.slice().reverse(),-1.25],[pk.slice().reverse(),-21]],blk({side:T.DoubleSide,roughness:.7}),0,0);K.add(pw);const fl=k.mesh(new T.ShapeGeometry(sh(pk)),blk({roughness:.75}));fl.position.z=-m(21);K.add(fl)}
 {const o=k.mesh(new T.ShapeGeometry(sh(rr((BX(298)+BX(692))/2,(BY(315)+BY(676))/2,BX(692)-BX(298),BY(315)-BY(676),.4))),mat('#c9cccd',{roughness:.8}));o.position.z=-m(1.13);K.add(o);
  for(const x of [674,806]){inkS(K,[[x,711],[x-39,747],[x-13,747],[x-13,787],[x+13,787],[x+13,747],[x+39,747]].map(q=>[BX(q[0]),BY(q[1])]).reverse(),'#5c6166',-1.12)}txt(K,'THIS SIDE UP',(BX(614)+BX(853))/2,BY(843),4.4,{color:'#5c6166',w:700,z:-1.1})}
 {const g=new T.Group;K.add(g);for(const [x,y] of [[82,273],[494,249],[907,273],[55,660],[934,660],[82,1047],[495,1074],[907,1047]]){at(g,turn([[4.1,-4],[4.1,-.2],[2.6,-.2],[2.6,-1.4],[0,-1.4]],cs({roughness:.7}),30),BX(x),BY(y));at(g,scr(1.9,steel('#a9a7a1')),BX(x),BY(y),-1.5)}
  }
 {const g=new T.Group;K.add(g);for(const x of [58,931]){const r=plate(rr(BX(x),BY(487),10.5,18,4),.6,cs({roughness:.6}),.15,[keyhole(BX(x),BY(497),2.5,1.5,4.6)]);at(g,r,0,0,-1.3)}k.part('wall',g,{n:[0,0,1],zoom:16,az:.2,el:.15})}
 {const g=new T.Group;K.add(g);const h=BY(880)-BY(992),r=b.rj45(15,h,{led:false});r.position.set(m(BX(547)+4.6),m(BY(936)),-m(11.5));r.rotation.y=-Math.PI/2;g.add(r);at(g,k.box(m(BX(556)-BX(540)),m(h+1),m(15.4),blk()),BX(552),BY(936),-11.5);k.part('rj',g,{n:[0,0,1],zoom:6.5,az:-.5,el:.2})}
 {const g=new T.Group;K.add(g);for(const y of [908,974]){at(g,turn([[4.1,-21],[4.1,-6],[2.3,-6],[2.3,-10],[0,-10]],blk({roughness:.6}),28),BX(311),BY(y))}for(const [x,y,w,h] of [[311,872,1.3,(941-834)*.194/1.05],[344,908,8.4,1.2],[344,974,8.4,1.2],[288,908,3.6,1.2],[288,974,3.6,1.2]])at(g,k.box(m(w),m(h),m(14),blk()),BX(x),BY(y),-14);k.part('relief',g,{n:[0,0,1],zoom:7,az:.2,el:.2})}
 }

 function head(){
 /* side view of the guide: x to the front of the head, y up; z = away from the head. 1 px in the figure = .245 mm */
 const q=.245,X=x=>(x-367)*q,Y=y=>(1000-y)*q,P=(i,o,z=5,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x}),G=new T.Group;A.add(G);
 const sil=()=>mat('#b9bcbe',{metalness:.7,roughness:.42,envMapIntensity:.7}),gl=(o={})=>mat('#131416',{roughness:.28,envMapIntensity:.5,...o}),crv=(p,n=10)=>new T.CatmullRomCurve3(p.map(v=>new T.Vector3(v[0],v[1],0)),true,'centripetal').getPoints(n*p.length).slice(0,-1).map(v=>[v.x,v.y]);
 const half=[[367,906],[392,912],[420,932],[441,960],[452,1000],[453,1040],[453,1080],[451,1113],[440,1134],[418,1146],[392,1151]],bodyP=crv([...half,...half.slice(1).reverse().map(([x,y])=>[734-x,y])].map(([x,y])=>[X(x),Y(y)]).reverse());
 const ins=(p,d)=>p.map((c,i)=>{const a=p[(i+p.length-1)%p.length],e=p[(i+1)%p.length],l=Math.hypot(e[0]-a[0],e[1]-a[1])||1;return [c[0]-(e[1]-a[1])/l*d,c[1]+(e[0]-a[0])/l*d]});
 /* body: rear shell with the battery, silver seam, front shell */
 {G.add(skin([[ins(bodyP,1.2),0],[bodyP,.8],[bodyP,1.1]],gl(),1,1));G.add(skin([[ins(bodyP,-.25),1.1],[ins(bodyP,-.25),1.8]],sil(),1,1));const R=[[bodyP,1.8],[bodyP,6]];for(let i=1;i<=6;i++){const a=i/6*Math.PI/2;R.push([ins(bodyP,3*(1-Math.cos(a))),6+3.4*Math.sin(a)])}R.push(R[R.length-1].slice());G.add(skin(R,gl(),1,0))}
 const zf=9.4,ky=(o={})=>mat('#1d1e20',{roughness:.42,envMapIntensity:.35,...o});
 /* key area: silver bezel */
 const kh=[[367,931],[392,936],[414,954],[429,982],[434,1015],[434,1060],[434,1100],[432,1126]],bz=[...kh.slice().reverse(),...kh.slice(1).map(([x,y])=>[734-x,y])].map(([x,y])=>[X(x),Y(y)]),bzc=new T.CatmullRomCurve3(bz.map(v=>new T.Vector3(v[0],v[1],0)),false,'centripetal').getPoints(90).map(v=>[v.x,v.y]);
 {const f=k.mesh(new T.ShapeGeometry(sh(bzc)),ky());f.position.z=m(zf+.04);G.add(f);const o=plate(strip(bzc,.95),.7,sil(),.2);o.position.z=m(zf);G.add(o);const d=plate(strip([[X(367),Y(931)],[X(367),Y(982)]],.95),.7,sil(),.2);d.position.z=m(zf);G.add(d)}
 const dots=(g,p)=>p.forEach(([x,y])=>at(g,turn([[.75,0],[.75,.5],[.5,.95],[0,1.1]],sil(),16),X(x),Y(y),zf+.4));dots(G,[[307,968],[420,957],[427,968],[433,1037],[433,1048],[433,1059]]);
 const rib=(x0,y0,x1,y1,z=7.4)=>{const o=plate(strip([[X(x0),Y(y0)],[X(x1),Y(y1)]],.7),.8,gl(),.2);o.position.z=m(zf-.35);G.add(o)};
 /* keys: areas of one foil */
 const key=(i,p,sx,sy,sym)=>{const g=new T.Group;G.add(g);const o=plate(p.map(([x,y])=>[X(x),Y(y)]),.35,ky({roughness:.38}),.12);o.position.z=m(zf+.06);g.add(o);if(typeof sym=='string')txt(g,sym,X(sx),Y(sy),3.2,{color:'#9a9ea2',w:600,z:zf+.45});else sym(g);P(i,g,3.2,{press:1})};
 const w=(p)=>crv(p.map(([x,y])=>[x,y]),6);const cw=p=>{const a=p.reduce((s,c,i)=>{const e=p[(i+1)%p.length];return s+X(c[0])*Y(e[1])-X(e[0])*Y(c[1])},0);return a<0?p.slice().reverse():p},mir=p=>p.map(([x,y])=>[734-x,y]);
 const k2=w([[373,940],[392,944],[408,957],[421,980],[427,1009],[408,1009],[392,1003],[390,985],[379,976],[373,965]]),kG=w([[393,1022],[410,1016],[428,1019],[428,1050],[427,1074],[415,1083],[400,1072],[393,1066]]);
 key('ch2',cw(k2),405,977,'2');key('ch1',cw(mir(k2)),329,977,'1');
 const line=(g,p,c='#9a9ea2',wd=.42)=>inkS(g,strip(p.map(([x,y])=>[X(x),Y(y)]),wd),c,zf+.46);
 key('group',cw(kG),0,0,g=>{for(const [x,y] of [[412,1040],[404,1053],[420,1053]]){inkS(g,circ(X(x),Y(y-2.5),.62,16),'#9a9ea2',zf+.46);inkS(g,rr(X(x),Y(y+3.4),2.6,1.1,.4),'#9a9ea2',zf+.46)}});
 key('action',cw(mir(kG)),0,0,g=>{inkS(g,circ(X(321),Y(1048),2.3,28),'#9a9ea2',zf+.46,[circ(X(321),Y(1048),1.8,28)]);inkS(g,circ(X(321),Y(1048),.95,20),'#9a9ea2',zf+.46)});
 {const ov=rr(X(366),(Y(980)+Y(1074))/2,9.6,Y(980)-Y(1074)+1.2,4.75),iv=rr(X(366),(Y(980)+Y(1074))/2,8,Y(980)-Y(1074)-.4,3.95),o=plate(ov,.9,sil(),.25,[iv]);o.position.z=m(zf);G.add(o);
  for(const [i,y,s] of [['up',1002,1],['down',1051,-1]]){const g=new T.Group;G.add(g);const o=k.cyl(m(3.85),m(.5),ky({roughness:.35}),{seg:32});at(g,o,X(366),Y(y),zf+.04);line(g,[[361,y+3*s],[366,y-3.5*s],[371,y+3*s]],'#9a9ea2',.6).position.z=m(zf+.6);P(i,g,2.8,{press:1})}}
 {const o=plate(rr(X(366),Y(1092),12.6,6,.3),.3,ky({roughness:.5}),.1);o.position.z=m(zf);G.add(o)}
 /* status light in the neck */
 {const g=new T.Group;G.add(g);const o=turn([[2,0],[2,.35],[1.4,.8],[0,1]],mat('#33373b',{roughness:.3}),26);at(g,o,X(366),Y(917),8.9);P('status',g,3);k.screens.push(s=>glow(o.material,s.st,'#33373b'))}
 /* neck and headband */
 {const g=new T.Group;G.add(g);g.add(skin([[[[355,886],[379,886],[381,896],[392,908],[404,918],[330,918],[342,908],[353,896]].map(([x,y])=>[X(x),Y(y)]).reverse(),1.4],[[[355,886],[379,886],[381,896],[392,908],[404,918],[330,918],[342,908],[353,896]].map(([x,y])=>[X(x),Y(y)]).reverse(),5.2]],sil(),1,1));
  /* front view of the guide: circle with centre (1200,870) and radius 232; the key side lies at x = 933 */
  const Z=x=>(972-x)*q+1,band=[],arm=[];band.push([X(367),Y(894),Z(969)+2]);for(let i=0;i<=22;i++){const a=(176-i/22*172)*Math.PI/180;band.push([X(367),Y(866-229*Math.sin(a)),Z(1201+231*Math.cos(a))])}g.add(sweep(band,4.4,1,steel('#dfe0df'),[1,0,0],140));P('band',g,17,{n:[.55,.25,.8]});
  const h=new T.Group;G.add(h);const a=[[1431,846],[1434,872],[1428,915],[1412,970],[1383,1025],[1345,1055],[1312,1070],[1288,1080]].map(([x,y])=>[X(367),Y(y),Z(x)]);h.add(sweep(a,8,4.6,blk({roughness:.55}),[1,0,0],70,t=>[.8+.3*Math.sin(Math.PI*t),1-.25*t]));const sl=sweep([[1430,842],[1433,862],[1432,888]].map(([x,y])=>[X(367),Y(y),Z(x)]),9,6,blk({roughness:.45}),[1,0,0],12);h.add(sl);
  /* temple rest: a frame with two openings */
  const r=new T.Group;r.position.set(0,m(Y(1084)),m(Z(1272)));r.rotation.set(1.05,0,0);h.add(r);const fr=plate(rr(0,0,33,14.5,7),6,blk({roughness:.7}),1.2,[rr(-9,0,8.5,7,3),rr(9,0,8.5,7,3)]);fr.position.z=-m(3);r.add(fr);at(r,k.rbox(m(9),m(12),m(8),m(2),blk({roughness:.5}),m(.8)),0,0,-6);const pin=k.cyl(m(2),m(10),steel('#8f9294'));pin.rotation.y=Math.PI/2;pin.position.set(-m(5),0,-m(5.6));r.add(pin);P('rest',h,14,{n:[.6,.1,-.8]})}
 /* power button on the front edge, battery latch, vents */
 {const g=new T.Group;G.add(g);const o=k.rbox(m(3),m(5),m(1.6),m(1),mat('#1590e0',{roughness:.35,emissive:lin('#0a5f9c'),emissiveIntensity:.35}),m(.4));o.rotation.y=Math.PI/2;o.position.set(m(X(441)-.2),m(Y(964)),m(4));g.add(o);k.part('power',g,{n:[1,.1,.35],zoom:4,press:0})}
 for(const y of [1037,1048,1059]){const o=k.box(m(1),m(.7),m(3.4),gl());o.position.set(m(X(453)-.05),m(Y(y)),m(4));G.add(o)}
 /* back: battery, ear pad */
 const pz=Z=>-Z;
 {const p=rr(X(367),(Y(940)+Y(1122))/2,38,Y(940)-Y(1122),7);const hs=skin([[ins(p,1.6),-9.4],[p,-7.6],[p,0]],gl({roughness:.4}),1,1);G.add(hs);
  const g=new T.Group;G.add(g);const bp=crv([[-18.5,-1],[-18.5,-20],[-17,-27.5],[-8,-30.2],[0,-30.9],[8,-30.2],[17,-27.5],[18.5,-20],[18.5,-1],[17.5,1],[0,1],[-17.5,1]].reverse(),6);const bt=skin([[ins(bp,.8),-10.4],[bp,-9.6],[bp,-4.6]],blk({roughness:.55}),1,1);g.add(bt);k.part('battery',g,{n:[.35,-.75,-.55],zoom:7});
  const l=new T.Group;G.add(l);at(l,k.rbox(m(9),m(4.6),m(2.6),m(1),sil(),m(.5)),0,Y(938),-9.6);k.part('latch',l,{n:[.3,.75,-.6],zoom:5});
  const e=new T.Group;e.position.set(0,m(Y(1040)),-m(10.6));e.rotation.x=-.06;G.add(e);e.add(turn([[20,1],[20,-2.4]],blk(),50));const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#8a8a8a';x.fillRect(0,0,256,256);for(let i=0;i<5200;i++){x.fillStyle=`rgba(${i%2?'255,255,255':'0,0,0'},${.16+.2*((i*7919%97)/97)})`;const a=(i*7919%4093)/4093*256,d=(i*6151%4099)/4099*256;x.beginPath();x.arc(a,d,1.1+(i%3)*.5,0,7);x.fill()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(9,4);
  const pr=[];for(let i=0;i<=24;i++){const a=-Math.PI/2+i/24*Math.PI;pr.push([20+7.2*Math.cos(a),-9.6-7.2*Math.sin(a)])}pr.push([10,-17.2],[0,-17.4]);const f=turn([[0,-2.2],...pr],mat('#1a1b1c',{roughness:1,envMapIntensity:.05,bumpMap:t,bumpScale:.03}),72);e.add(f);k.part('ear',e,{n:[.25,.1,-1],zoom:9})}
 /* boom: turns on the round joint */
 {const J=new T.Group;at(G,J,X(367),Y(1145),zf-1.4);const seat=turn([[9.4,-7.6],[9.4,0],[8.6,1]],gl(),40);J.add(seat);at(G,turn([[8.6,-1.6],[8.6,-9.6],[7.4,-10.6],[0,-10.8]],blk({roughness:.5}),40),X(367),Y(1145),zf-1.4);
  const g=new T.Group;g.rotation.z=-.44;J.add(g);g.add(turn([[7.4,.6],[7.4,5],[6.4,6.6],[4,7.4],[0,7.6]],sil(),44));
  g.add(sweep([[3,0,4.2],[12,0,4.4],[30,0,3.2],[52,0,-2.5],[74,0,-13],[92,0,-25],[99.5,0,-31]],6.4,4.2,sil(),[0,1,0],90,t=>[t>.965?1-.45*((t-.965)/.035)**2:1,1]));g.add(sweep([[7,0,1.6],[30,0,.6],[52,0,-5],[73,0,-15.2],[90,0,-26.8]],5.4,1.6,blk({roughness:.5}),[0,1,0],70));
  /* end of the boom: light openings on the outside, microphone on the inside */
  const dir=new T.Vector3(7.5,0,-6).normalize(),nn=new T.Vector3(-dir.z,0,dir.x),e=new T.Group,L=[];g.add(e);const bs=(t,o)=>new T.Vector3(m(88),0,-m(22.2)).addScaledVector(dir,m(t)).addScaledVector(nn,m(o)),q4=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(dir,new T.Vector3(0,1,0),nn));
  for(let i=0;i<3;i++){const o=k.mesh(new T.ShapeGeometry(sh(rr(0,0,1,2.6,.45))),mat('#33373b',{side:T.DoubleSide}));o.position.copy(bs(-6+i*2,2.28));o.quaternion.copy(q4);e.add(o);L.push(o)}k.part('boomled',e,{n:[.55,.05,.85],zoom:4});k.screens.push(s=>L.forEach(o=>glow(o.material,s.bm,'#33373b')));
  const mc=new T.Group;g.add(mc);const pp=k.rbox(m(11),m(4.8),m(1.4),m(2),gl(),m(.3));pp.position.copy(bs(5,-3.4));pp.quaternion.copy(q4);mc.add(pp);for(let i=0;i<3;i++){const o=k.mesh(new T.ShapeGeometry(sh(rr(0,0,.7,2.8,.3))),flat('#020303'));o.position.copy(bs(3+i*1.5,-3.46));o.quaternion.copy(q4);mc.add(o)}k.part('boom',g,{n:[.3,-.1,1],zoom:12})}
 }

 function charger(){
 /* top view: x to the right, y to the back; photo scale .1376 mm per px, centre (336,1453) */
 const X=x=>(x-336)*.1376,Y=y=>(1453-y)*.1376,G=new T.Group;G.rotation.x=-Math.PI/2;G.position.y=-m(22);A.add(G);const W=91.5,L=127.6,P=(i,o,z=6,x={})=>k.part(i,o,{n:[0,1,0],zoom:z,az:0,el:-.6,...x});
 const st=(d,n=20)=>{const r=W/2-d,s=L/2-W/2,o=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI;o.push([r*Math.cos(a),s+r*Math.sin(a)])}for(let i=0;i<=n;i++){const a=Math.PI+i/n*Math.PI;o.push([r*Math.cos(a),-s+r*Math.sin(a)])}return o};
 const cs=(o={})=>mat('#202225',{roughness:.6,envMapIntensity:.35,...o}),lo=(o={})=>mat('#34383c',{roughness:.75,...o});
 const px=[133,273,414,553].map(X),opn=px.map(x=>rr(x,(Y(1210)+Y(1505))/2,11.4,40.6,1.8)),pit=px.map(x=>rr(x,(Y(1175)+Y(1610))/2,13.6,(1610-1175)*.1376,6.8));
 {const R=[[st(4.4),20],[st(4.6),25]];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;R.push([st(4.6+3.2*(i/8*.35+.65*(1-Math.cos(a)))),30+14.4*(.45*i/8+.55*Math.sin(a))])}R.push(R[R.length-1].slice());G.add(skin(R,cs(),1,0,pit))}
 /* rim and lower part */
 G.add(skin([[st(2),17.6],[st(.3),18.6],[st(0),19.4],[st(.3),20.2],[st(3),21.2]],mat('#2a2d31',{roughness:.2,envMapIntensity:.7}),1,0));G.add(skin([[st(8),0],[st(7),1],[st(5.6),17.8]],lo(),0,1));
 /* storage slots, two on each side */
 {const g=new T.Group;G.add(g);/* the openings follow the rounded side: u = distance along the outline from the middle of the side */
  const on=(sd,u,z)=>{const d=7-1.4*(z-1)/16.8-.12,r=W/2-d,h=L/2-W/2,a=Math.abs(u),q=Math.sign(u)||1;const x=a<=h?r:r*Math.cos((a-h)/r),y=a<=h?u:q*(h+r*Math.sin((a-h)/r));return [m(sd*x),m(y),m(z)]};
  for(const sd of [-1,1])for(const c of [-23,23]){const v=[],ix=[],N=36;for(let i=0;i<=N;i++){const e=i/N*40.8,u=c-20.4+e,k1=Math.min(1,Math.min(e,40.8-e)/3.4),zt=12.2+3*k1;v.push(...on(sd,u,6.4),...on(sd,u,zt));if(i)ix.push(2*i-2,2*i,2*i-1,2*i,2*i+1,2*i-1)}const o=k.mesh(geo(v,ix),flat('#060708'));o.castShadow=false;g.add(o)}
  for(const s of [-1,1]){const o=new T.Group;o.position.set(m(s*(W/2-6.75)),0,m(3.4));o.rotation.order='ZYX';o.rotation.set(Math.PI/2-.07,0,s*Math.PI/2);G.add(o);txt(o,'Battery Storage Not for Charging',0,0,2.7,{w:600,z:.35})}k.part('store',g,{n:[1,.25,.1],zoom:14})}
 /* charging ports */
 const pg=new T.Group;G.add(pg);px.forEach((x,i)=>{const fl=k.mesh(new T.ShapeGeometry(sh(pit[i],[opn[i]])),cs({roughness:.4}));fl.position.z=m(43.2);pg.add(fl);pg.add(skin([[pit[i].slice().reverse(),43.2],[pit[i].slice().reverse(),44.4]],cs({side:T.DoubleSide,roughness:.4}),0,0));pg.add(skin([[opn[i].slice().reverse(),22],[opn[i].slice().reverse(),43.2]],mat('#0c0d0f',{side:T.DoubleSide}),0,0));const f=k.mesh(new T.ShapeGeometry(sh(opn[i])),mat('#0a0b0d'));f.position.z=m(22);pg.add(f);
  at(pg,k.box(m(9.4),m(13.4),m(1),mat('#123a55',{roughness:.5})),x,Y(1392),23);for(let j=0;j<4;j++)at(pg,k.box(m(5.2),m(1.5),m(1.6),steel(j==3?'#d9b45a':'#d8d6d0')),x+(x<0?1.6:-1.6),Y(1366+j*18),24.2)});P('cports',pg,10);
 {const g=new T.Group;G.add(g);const D=px.map((x,i)=>{const o=turn([[2.2,0],[2.2,.6],[1.6,1.4],[0,1.8]],mat('#4a4f54',{roughness:.25}),26);at(g,o,x,Y(1561),43.2);txt(G,String(i+1),x,Y(1636),3.2,{color:'#5d6267',w:600,z:44.5});return o.material});P('leds',g,8);k.screens.push(s=>D.forEach((q,i)=>glow(q,s.port?.[i],'#4a4f54')))}
 /* battery standing in port 1: how it goes in is shown in Clear-Com's photo */
 {const g=new T.Group;G.add(g);const w=k.group(g,m(px[0]),m((Y(1210)+Y(1505))/2),m(24.4));w.rotation.set(Math.PI/2,Math.PI/2,0);const bp=[[-20.3,0],[20.3,0],[20.3,36],[19,41.5],[10,44.8],[0,45.7],[-10,44.8],[-19,41.5],[-20.3,36]],o=plate(bp,6.1,blk({roughness:.6}),.5);o.position.z=-m(3.05);w.add(o);const l=k.mesh(new T.ShapeGeometry(sh(rr(0,20,32.5,33,.6))),mat('#1567b5',{roughness:.5}));l.position.z=m(3.1);w.add(l);txt(w,'BAT70',0,33,3.6,{z:3.18});txt(w,'3.7 V  770 mAh  2.85 Wh',0,8,2.1,{z:3.18});k.part('bat',g,{n:[.6,.75,.5],zoom:9});k.extra('bat',g)}
 /* legend at the front */
 {const g=new T.Group;G.add(g);const r=W/2-11.5,s=L/2-W/2,yc=Y(1668),p=[];const a0=Math.asin(Math.min(1,(-yc-s)/r));for(let i=0;i<=30;i++){const a=Math.PI+a0+i/30*(Math.PI-2*a0);p.push([r*Math.cos(a),-s+r*Math.sin(a)])}const o=plate(p,.3,mat('#25272a',{roughness:.45,envMapIntensity:.4}),.05);o.position.z=m(44.35);g.add(o);
  const star=(x,c,ray)=>{inkS(g,circ(x,Y(1704),1.6,24),c,44.75);if(ray)for(let i=0;i<8;i++){const a=i/8*Math.PI*2;inkS(g,strip([[x+2*Math.cos(a),Y(1704)+2*Math.sin(a)],[x+2.9*Math.cos(a),Y(1704)+2.9*Math.sin(a)]],.22),ink,44.75)}},t=(q,x,w)=>{const o=txt(g,q,X(x),Y(1739),2.5,{z:44.76});o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;o.scale.x=Math.min(1,m(w)/(b.max.x-b.min.x))};star(X(166),'#1ed38a');star(X(271),'#1ed38a',1);star(X(352),'#ff5f57',1);star(X(397),'#ffe11a',1);star(X(497),'#ff5f57',1);t('Charged',166,11.3);t('Charging',271,12);t('Fault',374,6.6);t('Incompatible',497,17.2);P('legend',g,7)}
 {const o=plate(rr(X(337),Y(1099),23.6,10,.3),.4,cs({roughness:.5}),.1);o.position.z=m(44.25);G.add(o)}
 /* power socket at the back */
 {const g=new T.Group;g.position.set(0,m(L/2-6.6),m(10.4));g.rotation.x=-Math.PI/2;g.rotation.z=Math.PI;G.add(g);g.add(turn([[8,-1],[8,.7],[6.6,1.3],[5.6,1.3],[5.2,.4],[3.1,.4],[2.9,-7]],lo({roughness:.4}),40));const d=k.cyl(m(3),m(.2),flat('#040505'));d.position.z=-m(6.5);g.add(d);at(g,k.cyl(m(.9),m(6),steel()),0,0,-6.4);k.part('dc',g,{n:[0,.15,-1],zoom:7})}
 /* underside: two keyholes 50.8 mm apart */
 {const g=new T.Group;g.rotation.y=Math.PI;G.add(g);for(const y of [25.4,-25.4]){at(g,plate(rr(0,y,13.6,23,6.7),.5,lo(),.12,[keyhole(0,y-1.8,4.6,2.3,7)]),0,0,.02);inkS(g,rr(0,y,12,21,6),'#050606',.05)}k.part('wallc',g,{n:[0,-1,0],zoom:14,el:.5})}
 }
}
