/* Clear-Com HME DX121, 3D models. 1 unit = 20 mm. BS121 140 x 41 x 200 mm (operating instructions).
   Positions on the base station are measured on Clear-Com's line drawing, the lights on the picture on PDF page 10.
   No document gives a size for the BP200 and the WH220. The BP200 has the case of the BP300 (86 x 66 x 38 mm, DX300ES datasheet). */
function buildDX(k,id){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),A=k.scene;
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
 if(id=='bs121')base();else if(id=='bp200')pack();else head();
 /* 4-pin mini-DIN socket */
 function din(r=5.7){const g=new T.Group;g.add(turn([[r+.3,0],[r+.3,.7],[r-.2,1],[r-1,.9],[r-1.1,-2.4]],steel('#e8e2d6'),52));const d=k.cyl(m(r-1.05),m(.3),flat('#070809'));d.position.z=-m(2.4);g.add(d);g.add(at(g,turn([[r-1.7,0],[r-1.7,2],[r-2,2.2],[0,2.2]],mat('#22262a',{roughness:.7}),40),0,0,-2.2));
  for(const [x,y] of [[-2,.3],[2,.3],[-1.35,-1.7],[1.35,-1.7]])at(g,k.cyl(m(.48),m(.05),flat('#000000')),x,y,.02);at(g,k.box(m(2.2),m(1.1),m(.05),flat('#000000')),0,2.2,.02);return g}
 function torx(r){const g=new T.Group;g.add(turn([[r,0],[r*.95,.5],[r*.7,.9],[0,1]],steel('#e6e2da'),26));const p=[];for(let i=0;i<48;i++){const a=i/48*6.28318,q=r*(.42+.1*Math.cos(6*a));p.push([q*Math.cos(a),q*Math.sin(a)])}inkShape(g,p,'#141516',1.02);return g}
 function scr(r=2.2,c){const g=new T.Group;g.add(turn([[r,0],[r*.95,.5],[r*.7,.9],[0,1]],c?blk({roughness:.4}):steel('#e6e2da'),26));for(const a of [0,Math.PI/2]){const z=k.box(m(r*1.1),m(r*.28),m(.1),flat('#26282a'));z.rotation.z=a;z.position.z=m(.98);g.add(z)}return g}

 function base(){
 /* BS121: 140 x 41 x 200 mm with its feet. Line drawing: 0.12 mm for each pixel; f = front, r = rear */
 const U=.12,W=140,D=200,F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;
 const f=(x,y)=>[(x-603)*U,(182-y)*U],r=(x,y)=>[(x-803)*U,(225-y)*U],P=(i,o,z=5,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x});
 const gl=(o={})=>mat('#121416',{roughness:.3,envMapIntensity:.5,...o}),body=(o={})=>mat('#1c2023',{roughness:.8,envMapIntensity:.2,...o});
 const arc=(cx,cy,R,a0,a1,n=8)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return[cx+R*Math.cos(a),cy+R*Math.sin(a)]}),Q=Math.PI/2;
 const up=e=>{const h=[[W/2-e,-9],[W/2-.4-e,-2],[W/2-1.4-e,8],[W/2-2.6-e,14.6]],c=arc(W/2-6.4-e,15.4-e,3.9,-.12,Q,8),R=[...h,...c];return [...R,...R.slice().reverse().map(([x,y])=>[-x,y])]},lo=e=>{const R=[...arc(W/2-3.7-e,-15.5,3.7,0,-Q,8)];return [[W/2-e,-10.2],...R,...R.slice().reverse().map(([x,y])=>[-x,y]),[-W/2+e,-10.2]]};
 /* case: two shells with a groove between them, glossy rims at both ends */
 const win=rr(0,-.36,129.4,29.7,.2);
 const ex=(pts,z0,z1,mt,hs=[])=>{const o=k.ext(shp(pts,hs),m(z1-z0),mt,m(.35));o.position.z=m(z0);A.add(o);return o};
 ex(up(.5),-94.6,94.6,body());ex(lo(.5),-94.6,94.6,body());at(A,k.box(m(W-2.4),m(2),m(196),flat('#050607')),0,-9.6,0);
 for(const [a,c] of [[95,100],[-100,-95]]){const cut=(y0,y1)=>[[-64.7,y0],[64.7,y0],[64.7,y1],[-64.7,y1]];
  /* rims as bars around the sunk panel */
  const U1=up(0),top=U1.filter(q=>q[1]>14.45);ex([[66.9,14.45],...top.slice(0,top.length/2).filter(q=>q[1]>14.5),...top.slice(top.length/2).filter(q=>q[1]>14.5),[-66.9,14.45]],a,c,gl());
  for(const s of [-1,1])ex([[s*70,-9],[s*69.6,-2],[s*68.6,8],[s*66.9,14.5],[s*64.7,14.5],[s*64.7,-9]],a,c,gl());
  const L=lo(0).filter(q=>q[1]<-15.25);ex([[W/2,-10.2],...L,[-W/2,-10.2],[-64.7,-10.2],[-64.7,-15.25],[64.7,-15.25],[64.7,-10.2]],a,c,gl())}
 {/* the top plate between two grooves */const g=k.group(A,0,m(19.2),0);g.rotation.x=-Q;for(const s of [-1,1])at(g,k.box(m(.7),m(176),m(.1),flat('#050607')),s*60.5,0,.12);for(const s of [-1,1])at(g,k.rbox(m(7.4),m(188),m(.12),m(.05),body(),0),s*56.4,0,.1)}
 for(const x of [-52,52])for(const z of [-78,78]){const g=k.group(A,m(x),-m(19.2),m(z));g.rotation.x=Q;g.add(turn([[6,0],[5.6,2],[5,2.3],[0,2.3]],mat('#0c0d0e',{roughness:.9}),30))}

 /* ---- front ---- */
 const pz=-1.4,hole=(x,y,R)=>circ(...f(x,y),R,28);
 const port=f(932.5,218.5),pw=43,ph=14.5,wn=f(273,184.5);
 {const o=k.ext(shp(win,[rr(...port,pw,ph,1.4),rr(...wn,8.9,12.6,.7),hole(590,114,1.9),hole(685,114,1.9),hole(590,234,1.9),hole(685,234,1.9),hole(484,258,1.55)]),m(2),body({roughness:.9}),0);o.position.z=m(pz-2);F.add(o);
 const c=k.mesh(new T.ShapeGeometry(shp(win,[rr(...port,pw,ph,1.4),rr(...wn,8.9,12.6,.7),hole(590,114,1.9),hole(685,114,1.9),hole(590,234,1.9),hole(685,234,1.9),hole(484,258,1.55)])),body({roughness:.9}));at(F,c,0,0,pz+.03)}
 at(F,k.box(m(128),m(29),m(.4),flat('#060708')),0,-.4,pz-34);
 const t=(s,x,y,h=2.15,o={})=>{const q=txt(F,s,...f(x,y),h,{z:pz+.1,...o});q.scale.x*=.86;return q};
 {const g=k.group(F,m(f(120,92)[0]),m(f(120,92)[1]),m(pz));at(g,k.text('BATT',{h:m(2.7),color:ink,w:600}),0,1.45,.1);at(g,k.text('PWR',{h:m(2.7),color:ink,w:600}),0,-1.45,.1);P('battpwr',g,4)}
 t('POWER',160,181);t('STATUS',273,262);t('REG',378,176);t('CLR/BND',378,295,2);t('RESET',485,288,2);t('IC',458,119);t('ISO',519,119);t('IN',588,145,2);t('OUT',685,145,2);t('HEADSET',643,176);t('IN',588,265,2);t('OUT',685,265,2);t('4W',636,295);t('RDY',766,116);t('CHG',824,116);
 {const o=k.text('DX121',{h:m(4.5),color:ink,w:600});o.scale.x*=.84;o.geometry.applyMatrix4(new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1));at(F,o,...f(938,102),pz+.1)}
 {/* the maker's sign, left without its letters */const c=f(1068,103);const o=k.ext(shp(circ(...c,7.8,56,4.3)),m(.7),mat('#d6dbe0',{roughness:.3}),m(.25));at(F,o,0,0,pz);inkShape(F,rr(...c,10.4,4.7,.1),'#2a49b4',pz+.98)}
 const key=(i,x,y,c,n)=>{const g=k.group(F,m(f(x,y)[0]),m(f(x,y)[1]),m(pz));g.add(k.rbox(m(10.6),m(10.6),m(.12),m(1),flat('#040505'),0));g.add(k.rbox(m(9.7),m(9.7),m(2.2),m(.6),mat(c,{roughness:.5}),m(.4)));P(i,g,4.4,{press:1})};
 key('power',160,240,'#e8262d');key('reg',378,119,'#1a1d1f');key('clr',378,239,'#1a1d1f');
 const led=(i,x,y,fn)=>{const g=k.group(F,m(x),m(y),m(pz)),o=turn([[1.4,0],[1.35,.4],[.8,.95],[0,1.1]],mat('#3a3f42',{roughness:.3}),26);g.add(o);P(i,g,3.4);k.screens.push(s=>glow(o.material,fn(s)||null,'#3a3f42'))},GR='#37e35c',RD='#ff2a26';
 led('pled',...f(160,146),s=>s.pwr&&RD);led('icL',f(458,0)[0],11.8,s=>s.rx?.IC&&GR);led('isoL',f(519,0)[0],11.8,s=>s.rx?.ISO&&GR);led('rdy',f(766,0)[0],11.6,s=>s.ch=='rdy'&&GR);led('chg',f(824,86)[0],11.6,s=>s.ch=='chg'&&RD);
 {const g=k.group(F,m(wn[0]),m(wn[1]),m(pz));const s=k.screen(m(8.9),m(12.6),224,(c,w,h,s)=>dxDigit(c,w,h,s.disp??' '));s.position.z=-m(1);g.add(s);P('status',g,4)}
 const pot=(i,x,y,R,c)=>{const g=k.group(F,m(f(x,y)[0]),m(f(x,y)[1]),m(pz));g.add(turn([[R+.02,.05],[R,-6]],flat('#08090a'),28));if(c){const o=turn([[R*.85,-3.2],[R*.8,-2.9],[0,-2.9]],mat('#c9ccc8',{roughness:.5}),24);g.add(o);at(g,k.box(m(R*1.5),m(.45),m(.05),flat('#1a1b1c')),0,0,-2.85)}else at(g,k.cyl(m(1),m(.6),mat('#4a4f52')),0,0,-3.6);const pad=k.mesh(new T.RingGeometry(m(R),m(R+.25),32),flat('#040505'));at(g,pad,0,0,.06);P(i,g,3,c?{turn:1}:{press:1})};
 pot('hsin',590,114,1.9,1);pot('hsout',685,114,1.9,1);pot('w4in',590,234,1.9,1);pot('w4out',685,234,1.9,1);pot('reset',484,258,1.55);
 /* charging port, with a battery in it when switched on */
 {const g=k.group(F,m(port[0]),m(port[1]),m(pz));const fr=k.frame(m(pw+.8),m(ph+.8),m(1),m(1.6),m(.7),gl());at(g,fr,0,0,-.4);for(const [w,h,x,y,rx,ry] of [[pw,32,0,ph/2,Q,0],[pw,32,0,-ph/2,-Q,0]]){const o=k.box(m(w),m(h),m(.3),mat('#0c0e0f'));o.rotation.x=rx;at(g,o,x,y,-16)}for(const s of [-1,1])at(g,k.box(m(.3),m(ph),m(32),mat('#0c0e0f')),s*pw/2,0,-16);at(g,k.box(m(pw),m(ph),m(.3),mat('#090a0b')),0,0,-32);
 for(const x of [-6,-2,2,6])at(g,k.box(m(1.4),m(.5),m(5),steel('#d8c08a')),x-3,ph/2-1.2,-24);P('port',g,6)}
 {const g=k.group(F,m(port[0]),m(port[1]),m(pz)),dk=()=>mat('#1d2226',{roughness:.8,envMapIntensity:.2});
  /* 38 mm wide; it stands about 33 mm out of the port, measured on the photo from the side */
  const pr=[[-19,-5.2],[19,-5.2],[19,2.5],[10,3.6],[0,3.9],[-10,3.6],[-19,2.5]],o=k.ext(shp(pr),m(58),dk(),m(.5));o.position.z=m(-26);g.add(o);
  const h=k.rbox(m(40.4),m(1.6),m(30),m(.7),dk(),m(.3));at(g,h,0,-4.6,-24);
  inkShape(g,rr(0,-1.6,14.7,2.6,.2),'#0a0c0d',32.62);inkShape(g,rr(0,-2.3,14.7,1.1,.1),'#000',32.66);
  A.add(g);g.position.z+=m(D/2);k.part('batt',g,{n:[0,.4,1],zoom:7});k.extra('batt',g)}

 /* ---- rear ---- */
 {const o=k.box(m(129.4),m(29.7),m(2),body({roughness:.9}));at(B,o,0,-.36,pz-1)}
 const R=(s,x,y,h=2.1,o={})=>{const g=at(B,k.text(s,{h:m(h*1.27),color:ink,w:600,align:o.align}),...r(x,y),pz+.1);g.scale.x*=.88;if(o.v)g.rotation.z=Q;return g},add=(i,g,x,y,z=5,n={})=>{const [a,c]=r(x,y),q=k.group(B,m(a),m(c),m(pz));q.add(g);k.part(i,q,{n:[0,0,1],zoom:z,...n});return q};
 /* antenna: nickel connector, elbow, ribbed foot, thin tip; lengths from the line drawing */
 const ant=(i,x,tilt)=>{const g=new T.Group,ni=()=>steel('#e3d6bd');g.add(k.cyl(m(8),m(2),ni(),{seg:6}));g.add(turn([[5.8,2],[5.8,7],[5.2,7.4],[4.8,7.4]],ni(),40));const e=blk({roughness:.4});at(g,turn([[5.8,0],[5.8,4]],e,40),0,0,6.5);const a=new T.Group;at(g,a,0,0,15);a.rotation.z=tilt;a.add(k.box(m(12.6),m(12.6),m(11),e.clone()));at(a,turn([[5,0],[5,.5],[0,.5]],e.clone(),40),0,0,5.4);
  const s=turn([[5.4,6],[5.4,6.8],[6.8,6.9],[6.8,24.6],[6.6,24.8],[6.5,43.4],[5.4,43.6],[5.4,44.4],[6.4,44.5],[6.35,46.8],[5.4,46.9],[5.4,47.7],[6.2,47.8],[6.15,50.1],[5.4,50.2],[5.4,51],[6.1,51.1],[4.1,84.1],[3.1,84.3],[3.1,116],[2.9,116.1],[2.9,117],[3.1,117.1],[3.1,122.3],[2.4,124.6],[1.2,125.5],[0,125.6]],blk({roughness:.55}),36);s.rotation.x=-Q;a.add(s);add(i,g,x,246,12)};
 ant('ant1',306,.785);ant('ant2',1277,-.785);
 {const g=new T.Group;g.add(turn([[7.6,0],[7.6,.6],[7.1,.9],[5.9,.9]],blk({roughness:.5}),48));at(g,k.cyl(m(6.2),m(2),steel('#e3d6bd'),{seg:6}),0,0,.4);g.add(turn([[4.5,2.4],[4.5,6.6],[4.1,7],[3.4,7],[3.3,3]],steel('#e3d6bd'),44));at(g,k.cyl(m(3.3),m(.3),flat('#070809')),0,0,2.8);at(g,k.cyl(m(1.1),m(3.4),steel()),0,0,2.8);add('dc',g,821,180.5,4.5)}
 R('12-14 VDC',948,143);{const s=(x0,x1,y)=>at(B,k.box(m((x1-x0)*U),m(.25),m(.03),flat(ink)),...r((x0+x1)/2,y),pz+.1);s(917,945,175);s(963,983,175);R('+',908,175,2);R('-',991,174,2.4);inkShape(B,circ(...r(949,175),.5,16),ink,pz+.12);const c=r(949,175);inkShape(B,strip(Array.from({length:19},(_,i)=>{const a=-2.2+i/18*4.4;return[c[0]+1.7*Math.cos(a),c[1]+1.7*Math.sin(a)]}),.25),ink,pz+.12)}
 /* pin rows, 3.81 mm apart */
 const row=(n,w,h)=>{const g=new T.Group;g.add(k.frame(m(w-1),m(h-1),m(5),m(.4),m(.5),blk({roughness:.5})));at(g,k.box(m(w-1),m(h-1),m(.2),flat('#050607')),0,0,.05);for(let i=0;i<n;i++){const x=(i-(n-1)/2)*3.81;at(g,k.cyl(m(.5),m(4),steel('#d9d4c8'),{seg:12}),x,-.2,.2);at(g,k.box(m(2.6),m(1),m(4.6),mat('#1f2326')),x,h/2-1.2,2.4)}return g};
 add('hs4w',row(10,40.6,8.2),603,274,7);
 [['(–)',460],['(+)',490],['(–)',522],['(+)',552],['(–)',654],['(+)',684],['(–)',715],['(+)',745]].forEach(([s,x])=>R(s.replace('–','-'),x,222,1.75,{v:1}));for(const [s,x,y] of [['SPKR',473,172],['MIC',536,179],['GND',619,208],['OUT',667,177],['IN',728,190]])R(s,x,y,2,{v:1});R('HEADSET/4-WIRE',593,332,2.3);
 {const g=new T.Group;g.add(k.box(m(16),m(4.6),m(.3),steel('#cfc9bd')));at(g,k.box(m(11.4),m(3.9),m(.05),flat('#020303')),0,0,.3);const n=new T.Group;n.add(k.rbox(m(4.6),m(3.7),m(2.6),m(.2),blk(),m(.15)));for(let j=-2;j<3;j++)at(n,k.box(m(.3),m(3.4),m(.3),mat('#3d4347')),j*.8,0,2.6);g.add(n);const u=s=>{n.position.set(m(s.sec?3.2:-3.2),0,m(.3))};u({});k.screens.push(u);add('prisec',g,880,288,4)}
 R('PRI',838,332,2.3);R('SEC',920,332,2.3);
 {const g=row(5,20.4,8.2);add('relay',g,1078,274,5);['N.C.','COM','N.O.','IC SEL','GND'].forEach((s,i)=>{const o=R(s,1078+(i-2)*31.75,[211,209,211,203,210][i],1.8,{v:1})});R('RELAY',1078,332,2.3)}
 {/* green plug from the photo */const g=new T.Group,gr=()=>mat('#3fae3f',{roughness:.5});g.add(k.rbox(m(19.7),m(17.3),m(11),m(.4),gr(),m(.4)));for(let i=0;i<5;i++){const x=(i-2)*3.81;at(g,k.box(m(2.3),m(9.4),m(2),blk({roughness:.5})),x,2.6,11);at(g,k.box(m(.8),m(3.2),m(.05),flat('#000')),x,3.6,12.05);at(g,k.box(m(2.5),m(2.4),m(.1),flat('#041204')),x,-4.6,11.4);at(g,k.box(m(1.7),m(1.2),m(.1),steel('#e0a868')),x,-4.3,11.5)}const q=k.group(B,m(r(1078,287)[0]),m(r(1078,287)[1]),m(pz+2));q.add(g);k.part('relplug',q,{n:[0,0,1],zoom:5});k.extra('relplug',q)}
 }
 function pack(){
 const u=.094,F=A,ZF=19,ZB=-15,bd=(o={})=>mat('#17191c',{roughness:.8,envMapIntensity:.16,metalness:0,...o}),P=(i,o,z=5,n=[0,0,1],e={})=>k.part(i,o,{n,zoom:z,...e});
 const q=(x,y)=>[(x-534)*u,(356-y)*u],b_=(x,y)=>[(x-1473)*u,(360-y)*u];
 const out=(i,w=86,h=66)=>{const a=[],X=w/2-i,Y=h/2-i;for(const [sx,sy,r0,s] of [[1,1,5.5,0],[-1,1,5.5,1],[-1,-1,19.5,2],[1,-1,19.5,3]]){const r=Math.max(.35,r0-i*.8),cx=sx*(X-r),cy=sy*(Y-r);for(let j=0;j<=12;j++){const t=(s+j/12)*Math.PI/2;a.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}}return a};
 {const st=[[1.4,ZB],[.5,ZB+.35],[.1,ZB+1],[0,ZB+1.8]];for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;st.push([7*(1-Math.cos(a)),ZF-6.5+6.5*Math.sin(a)])}const N=52,v=[],ix=[];for(const [i,z] of st)for(const p of out(i))v.push(m(p[0]),m(p[1]),m(z));for(let r=0;r<st.length-1;r++)for(let i=0;i<N;i++){const a=r*N+i,e=r*N+(i+1)%N;ix.push(a,e,a+N,e,e+N,a+N)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();F.add(k.mesh(g,bd()));at(F,k.mesh(new T.ShapeGeometry(shp(out(7))),bd()),0,0,ZF);at(F,k.mesh(new T.ShapeGeometry(shp(out(1.4))),bd()),0,0,ZB)}
 /* seam where the rear plate meets the case */
 {const o=out(-.02);for(const [a,c] of [[0,1]]){const N=o.length,v=[],ix=[];o.forEach(p=>v.push(m(p[0]),m(p[1]),m(ZB+4.6),m(p[0]),m(p[1]),m(ZB+5)));for(let i=0;i<N;i++){const s=i*2,e=(i+1)%N*2;ix.push(s,e,s+1,e,e+1,s+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);const l=k.mesh(g,flat('#050607'));l.castShadow=false;F.add(l)}}
 /* key field with its curved edge */
 {const p=crv([[351,215],[362,165],[400,138],[460,135],[640,135],[840,135],[890,150],[922,190],[930,245],[918,310],[880,362],[820,392],[750,420],[690,460],[640,520],[600,575],[545,606],[490,612],[435,596],[385,550],[358,490],[351,430],[350,320]].map(a=>q(...a)),6,true).slice(0,-1);const o=k.ext(shp(p),m(.3),bd({roughness:.7}),m(.12));at(F,o,0,0,ZF-.1);inkShape(F,strip([...p,p[0]],.35),'#050607',ZF+.05)}
 const BLU='#2b80e2',pad=(i,g,x,y,w,h,c,s,z,n)=>{const o=new T.Group;at(g,o,x,y,z);o.add(k.ext(shp(rr(0,0,w,h,1)),m(.25),mat(c,{roughness:.9,envMapIntensity:.08,metalness:0}),m(.08)));const d=k.cyl(m(4.6),m(.12),mat('#0b0c0e',{roughness:.9,envMapIntensity:.05,metalness:0}),{seg:44});at(o,d,0,0,.26);if(s=='u'||s=='d'){const f=s=='u'?1:-1;inkShape(o,[[-2.6,-2.1*f],[2.6,-2.1*f],[0,2.6*f]],'#f6f7f8',.42)}else at(o,k.text(s,{h:m(s.length>1?2.9:7),color:'#f6f7f8',w:s=='PWR'?600:400}),0,0,.44);k.part(i,o,{n:[0,0,1],zoom:3.6,press:.3})};
 pad('up',F,...q(477,264),16.7,10.3,BLU,'u',ZF+.2);pad('pwr',F,...q(799,264),16.7,10.3,BLU,'PWR',ZF+.2);pad('down',F,...q(478,492),16.7,10.3,BLU,'d',ZF+.2);
 /* top side: seen from the front, X is on the left; the letters stand upright for the person who wears it */
 {const g=k.group(null,0,m(33),0);g.rotation.x=-Math.PI/2;const f=k.ext(shp(rr(0,2.6,69,15.5,.8)),m(.12),bd({roughness:.7}),0);g.add(f);inkShape(g,rr(0,2.6,69.5,16,.9),'#050607',.03,[rr(0,2.6,68.9,15.4,.8)]);const h=new T.Group;h.rotation.z=Math.PI;g.add(h);pad('ic',h,-23,-2.6,15.6,10.6,BLU,'IC',.12);pad('iso',h,23,-2.6,15.6,10.6,BLU,'ISO',.12)}
 /* the two lights at the upper corners of the front */
 for(const [i,s,c] of [['lISO',-1,'ISO'],['lIC',1,'IC']]){const g=new T.Group;at(F,g,s*38.6,28.6,ZF-3.4);const n=new T.Vector3(s*.42,.42,.8).normalize();g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n);const o=turn([[1.7,-.8],[1.6,.2],[1,.55],[0,.7]],mat('#30353a',{roughness:.4}),24);g.add(o);P(i,g,4);k.screens.push(t=>glow(o.material,{g:'#37e35c',r:'#ff3026'}[t.l?.[c]]||null,'#30353a'))}
 /* plain name field at the lower right, and the four posts that shimmer through the case */
 {inkShape(F,rr(26.4,-20,15.8,7.6,.3),'#08090b',ZF+.03);at(F,k.ext(shp(rr(26.4,-20,15.3,7.1,.25)),m(.05),bd({roughness:.7}),0),0,0,ZF+.02);for(const [x,y] of [[-27.4,-21.4],[-28.4,24.4],[28.4,24.4]])at(F,k.cyl(m(1.5),m(.05),mat('#2a2628',{roughness:.6}),{seg:28}),x,y,y>0?ZF-.55:ZF)}
 /* headset socket with its cable clip, on the side of ISO */
 {const g=k.group(null,-m(43),m(4.2),0);g.rotation.y=-Math.PI/2;const s=new T.Group;g.add(s);at(s,k.cyl(m(7.6),m(.1),flat('#050607')),0,0,.05);s.add(at(s,din(5.2),0,0,.6));const gy=()=>mat('#454a52',{roughness:.3,envMapIntensity:.4});const L=[],I=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI;L.push([10.7*Math.cos(a),10.7*Math.sin(a)]);I.unshift([8.6*Math.cos(a),8.6*Math.sin(a)])}s.add(k.ext(shp([[10.7,-3],...L,[-10.7,-3],[-8.6,-3],...I,[8.6,-3]]),m(3.4),gy(),m(.3)));const a2=[],i2=[];for(let i=0;i<=20;i++){const a=(55+i/20*70)*Math.PI/180;a2.push([10.7*Math.cos(a),10.7*Math.sin(a)]);i2.unshift([8.6*Math.cos(a),8.6*Math.sin(a)])}at(s,k.ext(shp([...a2,...i2]),m(3.4),gy(),m(.3)),0,0,3.4);
  for(const x of [-1,1]){at(s,k.ext(shp([[x*8.6,-1.5],[x*10.7,-1.5],[x*10.7,-7.5],[x*7.4,-10.7],[x*5.6,-10.7],[x*8.6,-7]]),m(6.6),gy(),m(.3)),0,0,0)}P('hsock',g,5)}
 /* ---- rear ---- */
 const B=k.group(null,0,0,m(ZB));B.rotation.y=Math.PI;const dk=(o={})=>mat('#121417',{roughness:.6,envMapIntensity:.15,...o});
 at(B,k.mesh(new T.CircleGeometry(m(27.6),64),mat('#0b0d0f',{roughness:.5,envMapIntensity:.12})),...b_(1484,350),.03);inkShape(B,(()=>{const [x,y]=b_(1484,350);return circ(x,y,27.9,80)})(),'#040506',.02);
 {const [x,y]=b_(1402,332);inkShape(B,rr(x,y,61.8,38.6,.6),'#040506',.05)}
 {const p=[],top=crv([[1092,152],[1240,133],[1410,127],[1580,133],[1712,150]].map(a=>b_(...a)),8),lo=crv([[1712,520],[1580,535],[1410,540],[1240,534],[1092,518]].map(a=>b_(...a)),8);const g=new T.Group;at(B,g,0,0,0);const o=k.ext(shp([...top,...lo]),m(3.4),dk({roughness:.85}),m(.6));o.rotation.y=-.022;o.position.z=m(.1);g.add(o);{const n=new T.Group;o.add(n);const [nx,ny]=b_(1440,335);inkShape(n,rr(nx,ny,10.6,21.4,.3),'#050607',4.02);at(n,k.ext(shp(rr(nx,ny,10.1,20.9,.25)),m(.05),dk({roughness:.7}),0),0,0,4.03)}P('battery',g,6)}
 {const g=new T.Group,[cx,cy]=b_(1820,335);at(B,g,cx,cy,0);const l=p=>p.map(a=>{const c=b_(...a);return [c[0]-cx,c[1]-cy]});inkShape(g,l([[1722,205],[1768,205],[1768,222],[1822,222],[1909,335],[1822,440],[1772,440],[1772,522],[1722,522]]),'#040506',.05);g.add(k.ext(shp(l([[1737,255],[1818,255],[1818,238],[1897,335],[1818,430],[1818,404],[1737,404]])),m(1.8),dk({roughness:.7}),m(.3)));for(const x of [1755,1788,1822])at(g,k.box(m(.8),m(11),m(.7),dk()),(x-1820)*u,0,1.7);P('latch',g,4.5)}
 for(const [x,y,r] of [[1150,84,2],[1764,84,2],[1151,580,2],[1766,578,2],[1750,182,1.5],[1750,480,1.5]]){const g=new T.Group;at(B,g,...b_(x,y),.05);g.add(turn([[r*1.45,.02],[r*1.4,.1],[0,.1]],flat('#050607'),30));g.add(torx(r))}
 }

 function head(){
 const P=(i,o,z=6,n=[0,0,1],e={})=>k.part(i,o,{n,zoom:z,...e}),gl=(o={})=>mat('#1c2026',{roughness:.28,envMapIntensity:.5,...o}),dk=()=>mat('#24282b',{roughness:.7}),BL='#3a3a3b';
 /* body: round shell with a neck for the band on top and a foot for the arm below */
 const ang=(a,r)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)],cir=(a0,a1,r,n=20)=>Array.from({length:n+1},(_,i)=>ang(a0+(a1-a0)*i/n,r));
 const shell=[...crv([ang(38,32),[20,24],[14.5,29.5],[11,37],[8,44],[4,46.5],[0,47],[-4,46.5],[-8,44],[-11,37],[-14.5,29.5],[-20,24],ang(142,32)],5),...cir(146,246,32),[-11.5,-32],[-10,-43],[-6,-46.5],[6,-46.5],[10,-43],[11.5,-32],...cir(294,394,32)];
 {const o=k.ext(shp(shell),m(9),gl(),m(1.6));at(A,o,0,0,-3)}
 at(A,turn([[31.6,5.5],[31,8],[29,10.2],[26,11],[0,11]],gl(),64),0,0,0);
 {/* rear shell */const o=k.ext(shp([...cir(0,360,29.5,60)]),m(8),gl({roughness:.45}),m(1.4));at(A,o,0,0,-10);for(const [x,y] of [[-6.5,40],[6.5,40]]){at(A,turn([[2,0],[1.8,.5],[0,.6]],steel(),20),x,y,-3.1).rotation.y=Math.PI}}
 /* key plate with four notches */
 {const n=[19.8,16.8],q=[...crv([[n[0],n[1]],[25,14.8],[29.4,8.5],[31,0],[29.4,-8.5],[25,-14.8],[n[0],-n[1]]],6),...crv([[n[0],-n[1]],[13.5,-22.3],[7,-25.4],[0,-26.3],[-7,-25.4],[-13.5,-22.3],[-n[0],-n[1]]],6),...crv([[-n[0],-n[1]],[-25,-14.8],[-29.4,-8.5],[-31,0],[-29.4,8.5],[-25,14.8],[-n[0],n[1]]],6),...crv([[-n[0],n[1]],[-13.5,22.3],[-7,25.4],[0,26.3],[7,25.4],[13.5,22.3],[n[0],n[1]]],6)].filter((p,i,L)=>Math.hypot(p[0]-L[(i+L.length-1)%L.length][0],p[1]-L[(i+L.length-1)%L.length][1])>.05);
  const o=k.ext(shp(q),m(4),mat(BL,{roughness:.4,envMapIntensity:.35}),m(.7));at(A,o,0,0,10);
  /* fine slanted lines printed on the plate */
  const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#2f2f30';g.fillRect(0,0,512,512);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${i%2?90:20},${i%2?88:20},${i%2?84:20},.1)`;g.fillRect(i*97%512,i*61%512,5,2)}g.strokeStyle='#8f8a80';g.lineWidth=2.4;for(let i=-512;i<512;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+512,512);g.stroke()}const x=new T.CanvasTexture(c);x.wrapS=x.wrapT=T.RepeatWrapping;x.repeat.set(.55,.55);x.encoding=T.sRGBEncoding;x.anisotropy=8;const n2=q.map(([a,c])=>{const l=Math.hypot(a,c);return [a*(l-.5)/l,c*(l-.5)/l]});at(A,k.mesh(new T.ShapeGeometry(shp(n2)),new T.MeshStandardMaterial({map:x,roughness:.4,envMapIntensity:.4,side:T.DoubleSide})),0,0,14.03)}
 const pad=()=>mat('#2b2f33',{roughness:.9}),key=(i,p,cx,cy,s)=>{const g=new T.Group;at(A,g,cx,cy,14);const q=p.map(([a,c])=>[a-cx,c-cy]);inkShape(g,q.map(([a,c])=>{const l=Math.hypot(a,c)||1;return [a+a/l*.55,c+c/l*.55]}),'#1c242d',.02);g.add(at(g,k.ext(shp(q),m(.5),pad(),m(.15)),0,0,0));
  if(s=='^'||s=='v'){const f=s=='^'?1:-1;inkShape(g,strip([[-2,-2.1*f],[0,2.1*f],[2,-2.1*f]],1),ink,.54)}else at(g,k.text(s,{h:m(s.length>1?3.6:4.6),color:ink,w:600}),0,0,.56);P(i,g,4.5,[0,0,1],{press:.4})};
 const L=crv([[-13.4,13.2],[-17,11.4],[-20.3,6.8],[-21.4,0],[-20.3,-6.8],[-17,-11.4],[-13.2,-13],[-11,-11.4],[-8.5,-5.9],[-9.8,-3.4],[-10.2,0],[-9.8,3.4],[-8.6,5.9],[-11.2,12]],5,true),U=crv([[-5.4,9.7],[-5.9,12],[-4.8,17],[-2.4,20.6],[0,21.4],[2.4,20.6],[4.8,17],[5.9,12],[5.4,9.7],[3,9.9],[0,10.6],[-3,9.9]],5,true);
 key('a',L,-15.4,0,'IC1');key('b',L.map(([a,c])=>[-a,c]),15.4,0,'IC2');key('iso',circ(0,0,6.1),0,0,'ISO');key('up',U,0,14.6,'^');key('down',U.map(([a,c])=>[a,-c]),0,-14.6,'v');
 /* power button on the side next to B */
 {const g=new T.Group,a=.24;g.position.set(m(31.6*Math.cos(a)),m(31.6*Math.sin(a)),m(2));g.rotation.set(0,Math.PI/2,0);const w=new T.Group;w.rotation.z=a;w.position.copy(g.position);g.position.set(0,0,0);w.add(g);A.add(w);g.add(turn([[3.4,-.6],[3.3,.6],[2.8,.7]],gl(),30));g.add(turn([[2.7,-.5],[2.6,1.3],[2,1.7],[0,1.8]],mat('#e8322a',{roughness:.4,emissive:lin('#5a0a06')}),30));k.part('pwr',w,{n:[1,0,0],zoom:5})}
 /* round lens at the top of the neck, above the plain name field */
 {const g=new T.Group;at(A,g,0,41.6,7.5);const o=turn([[2.5,-.6],[2.4,.35],[1.6,.7],[0,.8]],mat('#33393f',{roughness:.25}),32);g.add(o);k.screens.push(s=>glow(o.material,{g:'#37e35c',r:'#ff3026'}[s.l?.M]||null,'#33393f'));P('light',g,4.5)}
 {inkShape(A,rr(0,34.4,12.4,6.4,.4),'#07080a',7.62);at(A,k.ext(shp(rr(0,34.4,11.8,5.8,.35)),m(.1),mat('#22262b',{roughness:.45}),0),0,0,7.6)}
 /* battery between the shell and the ear pad, with its blue latch on top */
 {const g=new T.Group;at(A,g,0,0,-14.5);g.add(k.rbox(m(27),m(62),m(5),m(4),dk(),m(1.2)));at(g,k.rbox(m(20),m(6),m(5.2),m(1.5),blk(),m(.6)),0,-33,0);P('battery',g,7,[.6,-.6,-.3])}
 {const g=new T.Group;at(A,g,0,34.5,-12);g.add(k.rbox(m(12),m(5),m(6),m(1.6),mat('#2466cf',{roughness:.4}),m(.7)));P('latch',g,5,[.35,.7,-.6])}
 /* foam ear pad */
 {const o=turn([[12,0],[29,0],[32.2,-2.2],[33,-6],[32,-10.5],[28,-13.5],[20,-14.6],[8,-13.6],[0,-13.2]],mat('#2e3133',{roughness:1,envMapIntensity:.05}),72);const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++){const n=Math.sin(i*12.9898)*43758.5453,f=(n-Math.floor(n)-.5)*.5;q.setZ(i,q.getZ(i)+m(f)*.35)}o.geometry.computeVertexNormals();const g=new T.Group;at(A,g,0,2,-14.5);g.add(o);P('earpad',g,8,[.3,.1,-1])}
 /* metal band, plastic size adjuster, temple rest: the side view of the photo, turned to run front to back */
 {const g=new T.Group;at(A,g,0,0,-2);at(g,k.rbox(m(13),m(5),m(6),m(1.4),gl(),m(.6)),0,46,-2);g.add(sweep([[0,44,0],[0,63,-2],[0,92,-15],[0,114,-36],[0,125,-65],[0,121,-95],[0,101,-120],[0,76,-131],[0,60,-133]],5,.8,steel('#a39d95'),[1,0,0],90));P('band',g,14,[.5,.5,.6])}
 {const g=new T.Group;at(A,g,0,0,-2);g.add(sweep([[0,76,-131.2],[0,60,-134],[0,34,-131.5],[0,14,-123.5],[0,2,-114]],7.6,3.6,mat('#1e2022',{roughness:.45}),[1,0,0],50));const c=k.rbox(m(9),m(3),m(5),m(1),mat('#1e2022',{roughness:.45}),m(.5));at(g,c,0,76.5,-133.6);for(const s of [-1,1])g.add(sweep([[s*2.6,72,-129.6],[s*2.6,58,-132],[s*2.6,34,-129.6],[s*2.6,17,-122.6]],.5,.5,mat('#33373a'),[1,0,0],30));P('adjust',g,10,[.3,.2,-1])}
 {const g=new T.Group;at(A,g,0,-1,-112);const n=26,v=[],ix=[],sec=16;for(let i=0;i<=n;i++){const t=i/n*2-1,f=Math.sqrt(Math.max(.02,1-t*t)),X=t*21,h=6.2*f+.6,w=11*Math.pow(f,.7),dy=-2.4*(1-t*t)+1.6;for(let j=0;j<sec;j++){const a=j/sec*6.28318;v.push(m(X),m(dy+Math.sin(a)*h*(Math.sin(a)>0?.55:1)),m(Math.cos(a)*w))}}for(let i=0;i<n;i++)for(let j=0;j<sec;j++){const a=i*sec+j,e=i*sec+(j+1)%sec;ix.push(a,e,a+sec,e,e+sec,a+sec)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();const o=k.mesh(q,mat('#24282b',{roughness:.55}));o.rotation.x=.55;g.add(o);at(g,k.rbox(m(10),m(6),m(5),m(1.4),mat('#1e2022',{roughness:.45}),m(.6)),0,2,-5).rotation.x=.7;P('temple',g,8,[.5,.35,-1])}
 /* arm and microphone */
 {const g=new T.Group;at(A,g,0,0,0);const ch=()=>steel('#a8a29a');at(g,turn([[7.4,-4],[7.4,1],[6.6,4.4],[4.4,6.6],[0,7.4]],ch(),44),1,-37,7);at(g,k.rbox(m(19),m(9),m(12),m(2.4),gl(),m(1)),0,-31.5,-2);const e=k.cyl(m(3.4),m(9),ch());e.rotation.y=Math.PI/2;e.position.set(m(4),-m(37.6),m(9.6));e.rotation.set(0,Math.PI/2,0);g.add(e);
  const c=new T.CatmullRomCurve3([[11,-37.8,9.6],[24,-43,10.4],[50,-57,8.5],[76,-69,2],[100,-78,-7]].map(V),false,'centripetal');g.add(k.mesh(new T.TubeGeometry(c,60,m(2.1),18),steel('#6f6a66')));P('boom',g,12,[.2,-.2,1])}
 {const g=new T.Group;at(A,g,117.5,-84.5,-14.5);g.rotation.set(0,.4,-.36,'ZYX');const n=30,v=[],ix=[],sec=22;for(let i=0;i<=n;i++){const t=i/n,X=-21+42*t,f=Math.pow(Math.sin(Math.PI*Math.min(1,.12+t*.88)),.62),h=8.6*Math.max(.25,f),w=6.2*Math.max(.3,f);for(let j=0;j<sec;j++){const a=j/sec*6.28318;v.push(m(i==n?21:X),m(Math.sin(a)*(i==n?.2:h)),m(Math.cos(a)*(i==n?.2:w)))}}for(let i=0;i<n;i++)for(let j=0;j<sec;j++){const a=i*sec+j,e=i*sec+(j+1)%sec;ix.push(a,e,a+sec,e,e+sec,a+sec)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat('#2b3440',{roughness:.25,envMapIntensity:.5})));for(const s of [1,-1]){const f=k.rbox(m(12),m(10.5),m(2),m(2),mat('#3a3d3f',{roughness:1,envMapIntensity:.05}),m(.7));at(g,f,4,0,s>0?4.9:-6.9)}{const o=k.cyl(m(.9),m(.2),mat('#c9ced2',{roughness:.3}));at(g,o,-9.5,2.2,5.6);k.screens.push(s=>glow(o.material,{g:'#37e35c',r:'#ff3026'}[s.l?.B]||null,'#c9ced2'))}P('mic',g,7)}
 }
}
