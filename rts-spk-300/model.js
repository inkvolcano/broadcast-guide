/* 3D models of the RTS SPK-300L (a), CM300L (b), WM300L (c) and WMS-300L (d). S = 0.05 units per mm.
   a: 203.2 x 101.6 x 203.2 mm (manual p. 5); front, rear, side and underside measured from the photo on the manual cover and from photos of a used SPK-300 (front 203.2 mm wide = scale). Slope of the top: side photos.
   b: outline and installation drawings OD2993 and ID2993 (manual p. 15, 16), front from figure 3 (p. 12). c: figure 3-1 and installation drawing ID3210 (p. 3-1, 4-2).
   Front toward +z. Needs HDParts and P300. */
function SPK300Model(k,id){
const X=P300(k),{T,S,cy,rb,rg,put,P,mt,HOLE,CHR,SCR,PLT}=X,GRAY=mt(id=='a'?'#9da097':'#a3a69e',{roughness:.7}),DK=new T.MeshBasicMaterial({color:'#3a3c38'}),root=k.group();
const F=k.group(root),B=k.group(root);B.rotation.y=Math.PI;const on=(G,pid,g,x,y,o={})=>put(G,k.part(pid,g,{zoom:6,...o}),x,y,0),T1=(G,L)=>L.forEach(([t,x,y,h,l])=>{const q=X.tx(G,t,h,x,y,.06);if(l){q.geometry.computeBoundingBox();const b=q.geometry.boundingBox;q.position.x=x*S+(b.max.x-b.min.x)/2}});
const mic=s=>s.mic?-1:1,ch=s=>s.ch==2?1:-1,call=s=>s.leds&&s.leds.call,CAP='#bdbcb6';
if(id=='a'){
 /* bottom of the case at y = 0 */
 const W=203.2,D=101.6,H=96.6,FH=52.5,BZ=-33.6,SW=2.6,body=k.group(root,0,0,0),g=new T.Group;F.position.set(0,26.2*S,(D-1.5)*S);B.position.set(0,H/2*S,-(D-1.5)*S);
 const prof=(o,r)=>{const p=[[D+o,0],[D+o,FH+o*.7],[BZ+o*.3,H+o],[-D-o,H+o],[-D-o,0]],s=new T.Shape,n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],u=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1]);return [(w[0]-q[0])/l,(w[1]-q[1])/l]},A=u(b,a),C=u(b,c),e=i==2?.5:r;s[i?'lineTo':'moveTo']((b[0]+A[0]*e)*S,(b[1]+A[1]*e)*S);s.quadraticCurveTo(b[0]*S,b[1]*S,(b[0]+C[0]*e)*S,(b[1]+C[1]*e)*S)}return s};
 const side=(o,r,w,x,m,b=0)=>{const q=k.ext(prof(o,r),w*S,m,b*S);q.rotation.y=-Math.PI/2;q.position.x=x*S;return q};
 g.add(side(-1.5,1.2,W-2*SW-.5,W/2-SW-.25,GRAY));for(const s of [1,-1])g.add(side(0,3.2,SW,s>0?W/2:-W/2+SW,GRAY,.3));
 /* bottom tray lips, front and rear */
 for(const z of [D-1.3,-D+1.3]){const q=k.mesh(new T.BoxGeometry((W-2*SW)*S,2.4*S,2.6*S),GRAY);q.position.set(0,1.2*S,z*S);g.add(q);const l=k.mesh(new T.BoxGeometry((W-2*SW)*S,.5*S,2*S),DK);l.position.set(0,2.65*S,(z-Math.sign(z)*.25)*S);g.add(l)}
 body.add(k.part('case',g,{zoom:22,at:[-60*S,75*S,30*S],n:[0,1,.5]}));
 /* one screw in each side */
 {const h=new T.Group;for(const s of [1,-1]){const q=X.cross(3,SCR,.5);q.rotation.y=s*Math.PI/2;put(h,q,s*(W/2+.3),53,13)}body.add(k.part('screws',h,{zoom:10,at:[W/2*S,53*S,13*S],n:[1,0,0]}))}
 /* speaker openings on the slope */
 const dy=H-FH,dz=D-BZ,L=Math.hypot(dy,dz),sl=k.group(root,0,(H-1.5+FH-.8)/2*S,(BZ+D-1.6)/2*S);sl.rotation.x=-Math.atan2(dz,dy);
 {const h=new T.Group,c=document.createElement('canvas');c.width=164;c.height=140;const q=c.getContext('2d');q.fillStyle='#8d9089';q.fillRect(0,0,164,140);q.fillStyle='#2c2e2b';for(let y=0;y<18;y++)for(let x=0;x<21;x++){q.beginPath();q.arc(4+x*8+(y%2)*4,4+y*8,2.7,0,7);q.fill()}const tx=new T.CanvasTexture(c),M=new T.MeshStandardMaterial({map:tx,color:'#1c1d1b',roughness:.8});
 for(const x of [-38.7,-12.9,12.9,38.7])for(const y of [21.5,-1.5,-24.5]){put(h,rb(20.6,17.6,.05,1.4,HOLE),x,y,.02);const f=k.mesh(new T.PlaneGeometry(19.6*S,16.2*S),M);f.castShadow=false;put(h,f,x,y-.4,.1)}sl.add(k.part('spk',h,{zoom:12}))}
 /* front */
 const slot=[13.1,4.8];on(F,'spkr',X.toggle(s=>s.spkr?-1:1,slot),-77.5,-9.3);on(F,'mic',X.toggle(mic,slot),-57.2,-9.3);on(F,'ch',X.toggle(ch,slot),-36.5,-9.3);
 on(F,'vol',X.knob(11.4,10.9,12,1.2,0),-12,-5.5,{turn:1});{const h=new T.Group;put(h,rg(3,2.5,.15,GRAY));put(h,cy(2.5,.06,HOLE));on(F,'side',h,10.8,-5.2)}
 on(F,'call',X.button(17.9,[['CALL',3,0]],CAP,call),32.3,-5.5,{press:1});on(F,'carb',X.jack(7.6),53,-5.2);on(F,'headset',X.xl(27,35.6,4),81.7,4);
 T1(F,[['RTS',-89.5,15.4,5,1],['TW INTERCOM SYSTEM',-89.5,8.8,2.5,1],['USER STATION MODEL SPK 300L',-89.5,5.2,2.5,1],['SPKR',-77.5,-3.2,2.5],['MIC',-57.2,-3.2,2.5],['CH',-36.5,-3.2,2.5],['ON',-81.8,-15.2,2.4],['OFF',-73.2,-15.2,2.4],['ON',-61.5,-15.2,2.4],['OFF',-52.9,-15.2,2.4],['1',-41,-15.2,2.4],['2',-32,-15.2,2.4],['VOLUME',-12,10.8,2.5],['SIDETONE',11.4,-14.8,2.5],['CARB MIC',53,11,2.4],['HDST',53,7.8,2.4],['DYN MIC  HDST',80,-16.9,2.4]]);
 /* rear, y measured from the middle of the case */
 on(B,'line',X.xl(26.6,35.6,3),-73,-14.4);on(B,'loop',X.xl(22.4,35.6,3,1),-45.5,-14.6);
 const plug=y=>{const h=new T.Group;put(h,cy(9.6,.9,X.BLK,{top:9}));put(h,cy(8.6,.3,X.BLK,{top:7.5}),0,0,.9);return h};on(B,'acc',plug(),9.8,24.8);on(B,'lpwr',plug(),9.8,-13.4);
 put(B,cy(1.9,.05,HOLE),3,2.4,.03);for(const y of [33,-32.8])put(B,cy(2,.05,HOLE),93.5,y,.03);
 {const h=new T.Group;put(h,rb(28.6,18.8,.2,.4,mt('#0d0e10')));X.tx(h,'RTS BY TELEX',3,0,4.4,.24,{color:'#e4e5e6'});put(B,h,78.4,-7.4,0)}
 T1(B,[['J3',-62.5,6.8,2.3],['J4',-36.8,6.8,2.3],['J5',-9,7.2,2.3],['J7',9.4,37.8,2.3],['J6',9.8,-.8,2.3],['ACC',9.6,12.2,2.4],['LOCAL',10.3,-25.2,2.4],['POWER',10.3,-28.4,2.4],['+12 VDC',10.5,-32.4,1.9],['TW INTERCOM',-73,-35.2,2.4],['LINE INPUT',-73,-38.5,2.4],['LOOP/',-45.5,-35.2,2.4],['EXT',-45.5,-38.5,2.4],['PROGRAM',-18.5,-35.2,2.4],['INPUT',-18.5,-38.5,2.4],['TW INTERCOM SYSTEM',31.7,-20.5,2.4,1],['USER STATION MODEL SPK 300L',31.7,-24,2.4,1]]);
 /* four feet */
 {const h=new T.Group;for(const x of [-87,87])for(const z of [88,-88]){const q=cy(6.4,5,X.BLK,{top:5.8});q.rotation.x=Math.PI/2;put(h,q,x,0,z)}root.add(k.part('feet',h,{zoom:9,at:[-87*S,-3*S,88*S],n:[0,-.2,1]}))}
 root.position.y=-H/2*S}
else if(id=='d'){
 /* WMS-300L: front measured from the maker's photo (203.2 mm wide), behind the panel from figure 2-1 (p. 7) and the board drawing AS5079 (p. 14 of the PDF). */
 const W=203.2,H=114.3,t=3.2,g=new T.Group,PCB=mt('#24402c'),AL=k.mat('#7e8183',{metalness:.6,roughness:.45});
 put(g,rb(W,H,t,.3,GRAY,1),0,0,-t);
 const m=new T.Group;for(const x of [-69,69])for(const y of [-41.3,41.3])put(m,X.cross(2.6,SCR,x*.7+y),x,y,0);on(F,'mount',m,0,0,{zoom:9,at:[-69*S,41.3*S,0]});
 {const h=new T.Group,c=document.createElement('canvas');c.width=192;c.height=180;const q=c.getContext('2d');q.fillStyle='#a3a6a8';q.fillRect(0,0,192,180);q.fillStyle='#050505';for(let y=0;y<15;y++)for(let x=0;x<16;x++){q.beginPath();q.arc(6+x*12,6+y*12,3.9,0,7);q.fill()}const tx=new T.CanvasTexture(c);tx.anisotropy=8;const M=new T.MeshStandardMaterial({map:tx,color:'#4a4b4c',roughness:.75});
 for(let i=0;i<5;i++)for(const y of [18.7,-3.8]){const x=-57.4+i*25.37;put(h,rb(20,18.2,.05,1.6,HOLE),x,y,.02);const f=k.mesh(new T.PlaneGeometry(19*S,17.3*S),M);f.castShadow=false;put(h,f,x,y,.1)}on(F,'spk',h,0,0,{zoom:12})}
 {const h=new T.Group;put(h,rg(3,2.55,.12,GRAY));put(h,cy(2.55,.06,HOLE));on(F,'side',h,-81.6,-22.6)}
 on(F,'ch',X.toggle(ch),-57.4,-27.7);on(F,'spkr',X.toggle(s=>s.spkr?-1:1,0,1),-37.4,-28);on(F,'mic',X.toggle(mic,0,1),-16.9,-28);
 on(F,'vol',X.knob(7.2,6.1,15,3,-125),82.4,26.8,{turn:1});on(F,'call',X.button(14.6,[['CALL',2.6,0]],CAP,call),81.9,5.9,{press:1});
 {const h=X.xl(24.9,30.1,4,0,null,16.4);h.rotation.z=Math.PI;const q=new T.Group;q.add(h);on(F,'headset',q,79.3,-20.1)}
 T1(F,[['SIDETONE',-82.5,-16.9,2.4],['CHANNEL',-57.9,-17,2.4],['SPKR',-37.7,-17,2.4],['MIC',-17.6,-17,2.4],['ON',-45.9,-30.6,2.4],['ON',-25.7,-30.6,2.4],['1',-63.2,-34.8,2.4],['2',-52.9,-34.8,2.4],['VOLUME',81.8,40.1,2.4],['DYN MIC',82,-41.9,2.2],['HEADSET',82,-45.1,2.4],['RTS SYSTEMS',10.8,-34.8,3.1,1],['TW INTERCOM SYSTEM',10.5,-39.6,2.4,1],['USER STATION',10.5,-43.1,2.4,1],['MODEL WMS300',10.5,-46.4,2.4,1]]);
 /* loudspeaker: rim, cone and magnet; x and depth from the top view, y from the side view */
 {const L=(rx,ry,z,m,rx2,ry2,z2)=>{const n=64,v=[],ix=[];for(const [a,b,c] of [[rx,ry,z],[rx2,ry2,z2]])for(let i=0;i<n;i++){const q=i/n*6.28318;v.push(Math.cos(q)*a*S,Math.sin(q)*b*S,-c*S)}for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(i,n+i,j,j,n+i,n+j)}const e=new T.BufferGeometry;e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(ix);e.computeVertexNormals();const q=k.mesh(e,m);return q};
  const MT=k.mat('#6d7072',{metalness:.65,roughness:.42,side:T.DoubleSide}),q=new T.Group;put(q,L(73.4,36,t,MT,73.4,36,t+1.6));put(q,L(73.4,36,t+1.6,MT,23,22.4,t+27));put(q,L(23,22.4,t+27,MT,.01,.01,t+27));put(q,L(73.4,36,t+1.6,MT,66,31,t+1.7));put(q,cy(11,15.4,MT,{top:10.4}),0,0,-t-42);put(g,q,-13.1,2.3,0)}
 /* circuit board, lying level under the loudspeaker: px of the board drawing to mm */
 {const b=new T.Group,bx=p=>-88.7+(p-377)/6.735,by=p=>5+(853-p)/6.735,C=(p,q,r,h,c)=>put(b,cy(r,h,mt(c||'#2d3036')),bx(p),by(q),1.6),Rz=(p,q,w,h,c)=>put(b,rb(w,h,2.2,.3,mt(c||'#a48f68'),.4),bx(p),by(q),1.9);
  b.rotation.x=-Math.PI/2;put(b,rb(162.6,48.7,1.6,.4,PCB,0),-7.4,29.4,0);
  for(const [p,q,r,h] of [[1165,643,8.1,12],[1278,645,8.1,12],[1365,620,4,9],[1425,622,4,9],[1364,682,4,9],[1131,729,4,9],[1251,730,4,9],[763,688,3.1,7],[863,714,3.1,7],[790,753,3.1,7],[929,754,3.1,7],[1005,629,2.1,6],[1125,584,2.1,6]])C(p,q,r,h);
  for(const [x,ys] of [[545,[568,585,618,634,651]],[737,[571,587,604,620,637,653]],[859,[654,671]],[945,[573,589,605,621,638,655,672,689]],[1066,[645,662,679,696]]])for(const y of ys)Rz(x,y,5.6,2.1);
  for(let i=0;i<12;i++)Rz(959+i*17.2,797,2.1,5.6);Rz(1177,797,4.3,10.4,'#26282b');Rz(1206,797,4.3,10.4);
  for(const [p,q] of [[864,595],[1062,597]])put(b,rb(6.9,9.6,3.4,.3,X.BLK,.3),bx(p),by(q),1.9);
  put(b,rb(14,10,1.2,.2,AL,0),bx(1369),by(793),1.8);put(b,rb(15.6,8.2,4.4,.4,X.BLK,.3),bx(1340),by(792),3);put(b,X.cross(2,SCR,.4),bx(1371),by(791),7.4);put(b,rb(13.5,4.6,4.6,.3,mt('#2f5c9a'),.2),bx(421),by(774),1.6);
  for(const p of [591,723,857])put(b,rb(12.4,9.4,12,.4,X.BLK,.3),bx(p),by(810),1.6);
  const tb=new T.Group;put(tb,rb(30.6,7.4,10.5,.4,mt('#3a3d40'),.3));for(let i=0;i<6;i++){put(tb,X.cross(1.8,SCR,i*.6),12.9-i*5.1,.8,10.5);const n=X.tx(tb,''+(i+1),1.7,12.9-i*5.1,-2.7,10.56,{color:'#e6e7e8'});n.rotation.z=Math.PI}const tg=new T.Group;tg.rotation.x=-Math.PI/2;put(root,tg,0,-35.4,-t);put(tg,k.part('tb',tb,{zoom:10}),bx(1333),by(562),1.6);put(g,b,0,-35.4,-t)}
 for(const [x,y] of [[-57.4,-27.7],[-37.4,-28],[-16.9,-28]])put(g,cy(5.4,6,AL),x,y,-t-6);put(g,cy(6.6,20,AL),82.4,26.8,-t-20);put(g,rb(15,15,13,.5,X.BLK,0),81.9,5.9,-t-13);put(g,cy(9.6,19,X.BLK),79.3,-20.1,-t-19);for(const [x,y] of [[-3.8,0],[3.8,0],[-2.4,4],[2.4,4]])put(g,cy(.8,7,CHR),79.3+x,-20.1+y,-t-26);
 root.add(k.part('case',g,{zoom:18,at:[-20*S,46*S,0]}));root.position.z=1.2}
else{
 const cm=id=='b',W=cm?152.4:114.3,H=cm?69.85:114.3,t=cm?3.2:3.2,g=new T.Group;put(g,rb(W,H,t,.3,GRAY,2),0,0,-t);
 const mx=cm?68.3:23,my=cm?27:41.65,m=new T.Group;for(const x of [-mx,mx])for(const y of [-my,my])put(m,X.cross(3.6,SCR,x*.7+y),x,y,0);on(F,'mount',m,0,0,{zoom:9,at:[mx*S,my*S,0]});
 const sw=14.4;
 if(cm){on(F,'mic',X.toggle(mic),-37.3,11.9);on(F,'ch',X.toggle(ch),-16.8,12.1);on(F,'vol',X.knob(8.3,7.6,17.2,5,-125),-37.3,-6.1,{turn:1});on(F,'call',X.button(sw,[['CALL',2.8,0]],CAP,call),-16.8,-6.1,{press:1});on(F,'headset',X.xl(28,36,4),10.4,.3);on(F,'carb',X.jack(8.6),40.8,-.2);
  T1(F,[['MIC',-37.3,23.7,2.4],['ON',-41.4,19,2.4],['OFF',-32.4,19,2.4],['CHANNEL',-16.7,23.5,2.4],['1',-22.6,18.8,2.4],['2',-10.9,18.8,2.4],['VOLUME',-37.3,4.4,2.4],['DYN MIC',10.4,26.7,2.4],['HEADSET',10.4,23.2,2.4],['CARB MIC',40.7,-12.4,2.4],['HEADSET',40.7,-15.7,2.4],['RTS SYSTEMS',-62,-18.4,3.1,1],['TW INTERCOM SYSTEM',-62,-23.4,2.4,1],['USER STATION',-62,-26.9,2.4,1],['MODEL CM300L',-62,-30.2,2.4,1]]);
  /* chassis 105.2 x 41.5 mm behind the panel, 162.6 mm in all; flange 124 mm with four studs. Gold chromate on aluminum (manual p. 6) */
  const AU=k.mat('#7d6a3a',{metalness:.6,roughness:.45}),cw=105.2,chh=41.5,L=162.6;put(g,rb(cw,chh,L-t-1,.5,AU,0),0,0,-L+1);put(g,rb(123.9,36,1.6,.4,AU,0),0,0,-t-1.6);for(const x of [-57.5,57.5])for(const y of [-9.7,9.7]){put(g,cy(1.6,9,SCR),x,y,-t-10);put(g,cy(3.9,2.6,SCR,{seg:6}),x,y,-t-4.2)}
  B.position.z=(-L+1)*S;on(B,'line',X.xl(26.7,37.3,3),-22.3,0);on(B,'loop',X.xl(21.8,37.3,3,1),11,0)}
 else{on(F,'mic',X.toggle(mic),-31.2,22.2);on(F,'ch',X.toggle(ch),-2,22.3);on(F,'vol',X.knob(8.3,7.6,17.2,5,-125),30.1,18.3,{turn:1});on(F,'call',X.button(sw,[['CALL',2.8,0]],CAP,call),29.8,-18.1,{press:1});on(F,'headset',X.xl(28,35.8,4),-27.2,-17.9);on(F,'carb',X.jack(8.6),.3,-18.3);
  T1(F,[['MIC',-31.1,29.2,2.8],['ON',-36.7,17,2.8],['OFF',-24.4,17,2.8],['CH',-2,29.3,2.8],['1',-6.7,17,2.8],['2',2.4,17,2.8],['VOLUME',29.8,5.9,2.6],['DYN MIC HDST',-27.5,6.3,2.6],['CARB MIC',.2,6.3,2.6],['HDST',-.1,2.4,2.6],['RTS SYSTEMS',-38,-50.1,2.9],['TW INTERCOM SYSTEM',-1.2,-48.6,2.4,1],['USER STATION MODEL WM300L',-1.2,-52.3,2.4,1]]);
  /* behind the panel: circuit board, terminal strip and cover plate 82.6 x 71.1 mm (rear view and top view, p. 4-2) */
  const PCB=mt('#24402c'),AL=k.mat('#7e8183',{metalness:.6,roughness:.45}),r=new T.Group,cx=0,cyy=-7.4;put(g,P.pl([[-41.3,-43],[6,-43],[11,-36],[17,-30],[41.3,-28],[41.3,28.1],[-41.3,28.1]],1.2,AL,0),0,0,-46);put(g,rb(80,71.1,1.6,.4,PCB,0),cx,cyy,-26);
  for(const [x,y] of [[-31.2,22.2],[-2,22.3]]){put(g,cy(5.6,8,AL),x,y,-11);put(g,rb(11,11,9,.4,X.BLK,0),x,y,-20)}put(g,cy(8,12,AL),30.1,18.3,-18);put(g,cy(9.6,18,X.BLK),-27.2,-17.9,-21);put(g,rb(15,15,13,.5,X.BLK,0),29.8,-18.1,-t-13);put(g,rb(13,16,12,.5,X.BLK,0),.3,-18.3,-t-12);for(const [x,y] of [[-34,-34],[-34,20],[34,20]])put(g,cy(2.4,20,AL),x,y,-45);
  B.position.z=-26*S;const tb=new T.Group;put(tb,rb(29,9.5,9,.4,mt('#3a3d40'),.3));for(let i=0;i<6;i++){put(tb,X.cross(1.9,SCR,i*.6),-12+i*4.8,0,9);X.tx(tb,''+(i+1),2.2,-12+i*4.8,-3.7,9.06,{color:'#e6e7e8'})}on(B,'tb',tb,-26.5,-36,{zoom:9});
  /* corner of the cover plate cut away in the drawing: keep the strip in view */
  }
 root.add(k.part('case',g,{zoom:cm?18:14,at:[-W*.36*S,cm?-29*S:36*S,0]}))}
X.done()}
