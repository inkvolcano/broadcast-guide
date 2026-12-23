/* Clear-Com DX410 wireless intercom, 3D models. 1 unit = 20 mm. BS410 483 x 44 x 435 mm, BP410 114 mm wide (datasheets).
   Positions are measured on Clear-Com's own line drawings; shapes, colours and texts come from its photos.
   No document gives a size for the WH410: its proportions come from the drawing and the photos. */
function buildDX(k,id){
 const T=k.T,S=.05,m=v=>v*S,b=BM(k,S),A=k.scene;
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.42),envMapIntensity:o.metalness>.5?.85:.25,roughness:.65,metalness:.05,side:T.DoubleSide,...o});
 const steel=(c='#d6d1c7')=>mat(c,{metalness:.88,roughness:.26}),blk=(o={})=>mat('#141618',o),ink='#f0f3f4';
 const at=(g,o,x,y,z=0)=>k.put(g,o,m(x),m(y),m(z)),turn=(p,mt,n=44)=>k.mesh(b.lathe(p,n),mt),txt=(g,t,x,y,h,o={})=>at(g,k.text(t,{h:m(h*1.27),color:ink,w:600,...o}),x,y,o.z??.08);
 const ccw=p=>p.reduce((a,q,i)=>{const r=p[(i+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0)<0?p.slice().reverse():p,shp=(p,hs=[])=>{const s=k.shape(ccw(p).map(q=>q.map(m)));hs.forEach(h=>{const a=new T.Path;ccw(h).slice().reverse().forEach((q,i)=>i?a.lineTo(m(q[0]),m(q[1])):a.moveTo(m(q[0]),m(q[1])));a.closePath();s.holes.push(a)});return s};
 const rr=(x,y,w,h,r)=>{const o=[];for(const [cx,cy,a] of [[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]])for(let i=0;i<=8;i++){const t=(a+i/8)*Math.PI/2;o.push([x+cx+r*Math.cos(t),y+cy+r*Math.sin(t)])}return o},circ=(x,y,r,n=48,ry=r)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*6.28318),y+ry*Math.sin(i/n*6.28318)]);
 const crv=(p,n=8,cl=false)=>new T.CatmullRomCurve3(p.map(q=>new T.Vector3(q[0],q[1],0)),cl,'centripetal').getPoints(n*(p.length-(cl?0:1))).map(v=>[v.x,v.y]);
 const V=p=>new T.Vector3(...p.map(m)),glow=(mt,c,off)=>{mt.color.copy(lin(c||off)).multiplyScalar(c?.8:.42);mt.emissive.copy(lin(c||'#000000'));mt.emissiveIntensity=c?.8:0};
 const flat=(c)=>new T.MeshBasicMaterial({color:lin(c),side:T.DoubleSide}),inkShape=(g,p,c=ink,z=.06,hs=[])=>{const o=k.mesh(new T.ShapeGeometry(shp(p,hs)),flat(c));o.castShadow=false;o.userData.ink=1;return at(g,o,0,0,z)};
 /* a groove or strip along a line of points, w wide */
 const strip=(p,w)=>{const L=[],R=[];p.forEach((q,i)=>{const a=p[Math.max(0,i-1)],c=p[Math.min(p.length-1,i+1)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,nx=-(c[1]-a[1])/l*w/2,ny=(c[0]-a[0])/l*w/2;L.push([q[0]+nx,q[1]+ny]);R.push([q[0]-nx,q[1]-ny])});return [...L,...R.reverse()]};
 /* a flat band swept along points in space; 'across' is its wide direction */
 const sweep=(pts,w,t,mt,across=[1,0,0],n=64,scale)=>{const c=new T.CatmullRomCurve3(pts.map(V),false,'centripetal'),P=c.getPoints(n),v=[],ix=[],ax=new T.Vector3(...across);P.forEach((p,i)=>{const d=P[Math.min(n,i+1)].clone().sub(P[Math.max(0,i-1)]).normalize(),nn=new T.Vector3().crossVectors(d,ax).normalize(),f=scale?scale(i/n):1;for(const [a,e] of [[1,1],[-1,1],[-1,-1],[1,-1]]){const q=p.clone().addScaledVector(ax,a*m(w)/2*f).addScaledVector(nn,e*m(t)/2);v.push(q.x,q.y,q.z)}if(i<n)for(let j=0;j<4;j++){const a=i*4+j,e=i*4+(j+1)%4;ix.push(a,a+4,e,e,a+4,e+4)}});ix.push(0,1,2,0,2,3);const l=n*4;ix.push(l,l+2,l+1,l,l+3,l+2);let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g=g.toNonIndexed();g.computeVertexNormals();return k.mesh(g,mt)};
 if(id=='bs410')base();else if(id=='bp410')pack();else head();

 function base(){
 const W=436.4,HF=43.9,HB=42.6,D=435,FT=3.2,U=.1204,F=k.group(null,0,0,m(D/2)),B=k.group(null,0,0,-m(D/2));B.rotation.y=Math.PI;
 const BL='#2b3b50',P=(i,o,z=5,x={})=>k.part(i,o,{n:[0,0,1],zoom:z,...x});
 /* drawing pixels to mm: l = left half, r = right half, front and rear */
 const fl=(x,y)=>[(x-2004)*U,(192-y)*U],fr=(x,y)=>[x*U,(591-y)*U],bl=(x,y)=>[(x-2004)*U,(186-y)*U],br=(x,y)=>[x*U,(586-y)*U];
 const slots=[];for(const s of [-1,1])for(const y of [15.5,-15.4])slots.push(rr(s*230.3,y,11.3,7.5,3.5));
 const win=fl(758,190),rs=fl(591,274),na=fl(1735,241),nb=fr(139,640);
 {const w=241.3,h=HF/2,p=k.ext(shp(rr(0,0,2*w,2*h,.8),[...slots,rr(...win,13.3,20,.3),circ(...rs,1.15,24),circ(...na,1.1,24),circ(...nb,1.1,24),circ(...fr(1563,524),5.3,40)]),m(FT),mat(BL,{roughness:.85,envMapIntensity:.14}),m(.25));p.position.z=-m(FT);F.add(p)}
 const t=(q,s,x,y,h=1.75,o)=>txt(F,s,...q(x,y),h,o);
 t(fl,'POWER',384,313,2.3);t(fl,'DIGITAL RADIO CONTROLS',762,40,2.05);t(fl,'CLR/BND',598,165);t(fl,'RESET',592,307);t(fl,'STATUS',758,296);t(fl,'UNLATCH',932,171);t(fl,'REG',932,347);t(fl,'RECEIVE',1073,40,2);
 for(const [s,y] of [['A',91],['B',194],['ISO',297]])t(fl,s,1085,y,1.75,{align:'left'});
 for(const [q,x0,s,y0] of [[fl,1735,'A',0],[fr,139,'B',399]]){t(q,'SELECT',x0-5,39+y0,1.75);t(q,'2-W',x0-118,71+y0,1.7);t(q,'4-W',x0+114,71+y0,1.7);t(q,'INPUT',x0-2,188+y0,1.4);t(q,'AUTO',x0-46,241+y0,1.4);t(q,'NULL',x0+49,241+y0,1.4);t(q,'OUTPUT',x0-2,292+y0,1.4);t(q,s,x0-1,336+y0,3.3)}
 t(fr,'SELECT',489,438);t(fr,'SELECT',759,438);t(fr,'IN',651,470,1.7);t(fr,'OUT',881,470,1.7);t(fr,'A',447,580,1.75);t(fr,'B',531,580,1.75);t(fr,'INPUT ASSIGN',489,664,1.4);t(fr,'INPUT',652,642,1.4);t(fr,'OUTPUT',883,642,1.4);t(fr,'AUXILIARY',648,734,2.35);
 t(fr,'A',1022,524,1.75);t(fr,'B',1022,622,1.75);t(fr,'ISO',1022,721,1.75);t(fr,'VOLUME',1260,616,1.85);t(fr,'SEL',1139,731,1.75);t(fr,'HEADSET',1259,730,2.25);t(fr,'TALK',1374,731,1.75);t(fr,'MIC LEVEL',1566,722,1.6);t(fr,'DX410',1809,585,4.7,{w:500});
 /* the four curved lines */
 for(const [q,x,y0] of [[fl,1515,0],[fl,1923,0],[fr,345,399],[fr,948,399],[fr,1656,399]]){const c=(d)=>crv([[x,20+y0],[x+d*.55,100+y0],[x+d,191+y0],[x+d*.55,282+y0],[x,362+y0]].map(p=>q(...p)),10);inkShape(F,[...c(25),...c(18).reverse()])}
 /* power rocker */
 {const g=new T.Group;at(F,g,...fl(380,197));g.add(k.rbox(m(15),m(20.5),m(1.6),m(.8),blk(),m(.3)));g.add(at(g,k.box(m(10.6),m(15),m(.2),blk({color:lin('#000000')})),0,0,1.6));const r=k.rbox(m(10),m(14.4),m(3.2),m(.6),mat('#1b1d1f',{roughness:.45}),m(.4));at(g,r,0,0,1.2);const w=k.box(m(6.2),m(2),m(.12),mat('#4a4f52'));at(r,w,0,3.4,3.2);const f=s=>{r.rotation.x=(s.pwr?-1:1)*.13;glow(w.material,s.pwr?'#ff2a22':null,'#4a4f52')};f({});k.screens.push(f);P('power',g)}
 /* square keys and lights */
 const key=(i,q,x,y,c='#1a1c1e')=>{const g=new T.Group;at(F,g,...q(x,y));g.add(k.rbox(m(10.6),m(10.6),m(.12),m(.6),flat('#050607'),0));g.add(k.rbox(m(9.7),m(9.7),m(3.6),m(.4),mat(c,{roughness:.6}),m(.4)));P(i,g,4,{press:1})};
 const led=(i,q,x,y,f)=>{const g=new T.Group;at(F,g,...q(x,y));g.add(turn([[2.75,0],[2.6,.25],[2.3,.25]],blk(),30));const o=turn([[2.35,.1],[2.2,.7],[1.5,1.2],[0,1.4]],mat('#7d8486',{roughness:.35}),30);g.add(o);P(i,g,3.6);k.screens.push(s=>glow(o.material,f(s)||null,'#7d8486'))};
 const X='#f3ecd2',C={g:'#35e05a',r:'#ff2f26',a:'#ffa51e',x:X};
 key('clr',fl,599,102);key('unlatch',fl,932.5,102);key('reg',fl,932.5,281.5);['A','B','ISO'].forEach((c,i)=>led('rx'+c,fl,1048,[88,191,295][i],s=>s.rx?.[c]&&X));
 for(const [c,q,x,y] of [['A',fl,1729.5,0],['B',fr,135.5,399]]){key('sel'+c,q,x,102+y);led('l2'+c,q,x-113.5,111+y,s=>C[s.w2?.[c]]);led('l4'+c,q,x+119.5,111+y,s=>s.w4?.[c]&&X)}
 key('auxasg',fr,489,501.5);key('auxsel',fr,758.5,501.5);led('auxA',fr,448,619,s=>s.asg?.A&&C.g);led('auxB',fr,532,619,s=>s.asg?.B&&C.g);led('auxInL',fr,651,510,s=>s.aux?.i&&C.g);led('auxOutL',fr,881,510,s=>s.aux?.o&&C.g);
 key('hsel',fr,1139.5,671.5);key('talk',fr,1376,671.5,'#e8242c');led('hsA',fr,1022,484,s=>s.hs?.A&&X);led('hsB',fr,1022,582,s=>s.hs?.B&&X);led('hsISO',fr,1022,681,s=>s.hs?.ISO&&X);led('talkL',fr,1376,582,s=>s.talk&&X);
 /* knobs: fluted skirt with a raised grip across it, and a scale of ten dots */
 const knob=(i,q,x,y,r,h)=>{const [cx,cy]=q(x,y),n=r>6?28:22,p=[];for(let j=0;j<n*4;j++){const a=j/(n*4)*6.28318,d=[0,.12,1,.12][j%4]*r*.055;p.push([(r-d)*Math.cos(a),(r-d)*Math.sin(a)])}const g=new T.Group;at(F,g,cx,cy);g.add(k.cyl(m(r*.97),m(.4),flat('#050607')));g.add(k.ext(shp(p),m(h*.62),blk({roughness:.5}),m(.3)));g.add(turn([[r*.9,h*.6],[r*.82,h*.7],[0,h*.7]],blk({roughness:.5}),40));
  const o=new T.Group;o.rotation.z=-.78;g.add(o);const w=r*.36,L=r*.83,s=[];for(let j=0;j<=16;j++){const a=Math.acos(w/L)+(Math.PI-2*Math.acos(w/L))*j/16;s.push([L*Math.cos(a),L*Math.sin(a)])}const grip=[...s,...s.map(([a,e])=>[-a,-e])];o.add(at(o,k.ext(shp(grip),m(h*.42),blk({roughness:.42}),m(.35)),0,0,h*.6));o.add(at(o,k.box(m(r*.11),m(L*1.8),m(.06),mat('#d9dde0')),0,0,h*1.02));P(i,g,4.5,{turn:1});
  for(let j=0;j<10;j++){const a=(225-j*30)*Math.PI/180,R=r*(r>6?1.29:1.27),e=k.mesh(new T.CircleGeometry(m((r>6?.55:.24)+j*(r>6?.075:.045)),14),flat(ink));e.castShadow=false;e.userData.ink=1;at(F,e,cx+R*Math.cos(a),cy+R*Math.sin(a),.06)}};
 for(const [c,q,x,y] of [['A',fl,1737.5,0],['B',fr,141,399]]){knob('in2'+c,q,x-116.5,188+y,4.5,9);knob('in4'+c,q,x+116.5,188+y,4.5,9);knob('out2'+c,q,x-116.5,291+y,4.5,9);knob('out4'+c,q,x+116.5,291+y,4.5,9)}
 knob('auxin',fr,652,582,4.5,9);knob('auxout',fr,883,582,4.5,9);knob('hvol',fr,1262,513,8.7,17);knob('micl',fr,1566,662,4.5,9);
 /* recessed buttons, seen through small holes */
 for(const [i,p] of [['reset',rs],['nullA',na],['nullB',nb]]){const g=new T.Group;at(F,g,...p);const c=k.cyl(m(1.1),m(.6),mat('#b9a88a'));c.position.z=-m(3.4);g.add(c);g.add(turn([[1.5,0],[1.5,.1],[1.12,.1],[1.12,-3]],mat('#8f989c'),24));P(i,g,2.6)}
 /* status display */
 {const g=new T.Group;at(F,g,...win);const s=k.screen(m(13.3),m(20),224,(c,w,h,s)=>dxDigit(c,w,h,s.disp??' '));s.position.z=-m(2.4);g.add(s);const f=k.frame(m(14),m(20.7),m(2.6),m(.5),m(.4),flat('#060505'));f.position.z=-m(2.6);g.add(f);P('status',g,4)}
 /* headset socket: 4-pin mini-DIN with a slot for the lug of the plug */
 {const g=new T.Group;at(F,g,...fr(1563,524));inkShape(g,[[-3,-5],[3,-5],[3,-8.9],[-3,-8.9]],'#050607',.05);g.add(turn([[6.4,0],[6.4,.5],[6,.8],[5.4,.8],[5.2,.3],[5.1,-3]],blk({roughness:.45}),52));const d=k.cyl(m(5.2),m(.3),flat('#070809'));d.position.z=-m(3);g.add(d);g.add(at(g,turn([[4.1,0],[4.1,2.2],[3.7,2.4],[0,2.4]],mat('#25282b',{roughness:.7}),40),0,0,-2.9));
  for(const [x,y] of [[-2,.3],[2,.3],[-1.45,-1.6],[1.45,-1.6]])at(g,k.cyl(m(.5),m(.05),flat('#000000')),x,y,-.49);at(g,k.box(m(2.4),m(1.4),m(.05),flat('#000000')),0,2.3,-.48);P('headset',g,4)}

 /* ---- case ---- */
 const dk=()=>mat('#1f2326',{roughness:1,envMapIntensity:.05,metalness:0}),L=D-FT,zc=-FT/2;
 const slab=(w,h,d,x,y,z)=>at(A,k.box(m(w),m(h),m(d),dk()),x,y,z);slab(W,1.2,L,0,HB/2-.6,zc);slab(W,1.2,L-2,0,-HB/2+.6,zc);for(const s of [-1,1])slab(1.2,HB,L-2,s*(W/2-.6),0,zc);slab(W-3,HB-2,.6,0,0,D/2-FT-6);
 const cs=(g,x,y,z,r=2.6)=>{const o=new T.Group;o.add(turn([[r,0],[r*.9,.6],[r*.55,1.05],[0,1.15]],mat('#17191b',{roughness:.4}),26));for(const a of [.3,.3+Math.PI/2]){const c=k.box(m(r*1.05),m(.5),m(.1),flat('#030404'));c.rotation.z=a;c.position.z=m(1.12);o.add(c)}return at(g,o,x,y,z)};
 {const g=k.group(A,0,m(HB/2),0);g.rotation.x=-Math.PI/2;for(const x of [-190,0,190])cs(g,x,-(D/2-16),0,2.2)}
 for(const s of [-1,1]){const g=k.group(A,m(s*W/2),0,0);g.rotation.y=s*Math.PI/2;for(const [d,y] of [[8,12],[8,-14],[100,12]])cs(g,s*(D/2-d),y,0);cs(g,-s*(D/2-60),11,0)}
 {/* the panel ends are the rack ears */const g=s=>{const o=k.frame(m(12.4),m(8.6),m(.05),m(.5),m(3.9),mat(BL,{roughness:.9}));return at(F,o,s*230.3,15.5,.02)};k.part('ear',g(1),{n:[0,0,1],zoom:8});k.part('earl',g(-1),{n:[0,0,1],zoom:8})}

 /* ---- rear ---- */
 {const p=k.rbox(m(W-3),m(HB-3),m(1.2),m(.5),mat('#1b1e21',{roughness:.9,envMapIntensity:.14}),0);at(B,p,0,-.2,-.4);const lip=k.box(m(W+1),m(2),m(4),dk());at(B,lip,0,HB/2-1,-1)}
 const R=(q,s,x,y,h=2.2,o={})=>txt(B,s,...q(x,y),h,{z:.9,...o}),line=(q,x0,y0,x1,y1,w=.45)=>{const a=q(x0,y0),c=q(x1,y1),o=k.box(m(Math.abs(a[0]-c[0])+w),m(Math.abs(a[1]-c[1])+w),m(.04),flat(ink));o.castShadow=false;return at(B,o,(a[0]+c[0])/2,(a[1]+c[1])/2,.86)};
 const add=(i,o,q,x,y,z=5.5,n={})=>{const [a,c]=q(x,y),g=k.group(B,m(a),m(c),m(.8));g.add(o);k.part(i,g,{n:[0,0,1],zoom:z,...n});return g};
 const sc=(g,x,y,c)=>{const o=new T.Group;o.add(turn([[2.45,0],[2.4,.7],[1.8,1.4],[0,1.7]],c?steel():blk({roughness:.4}),26));for(const a of [0,Math.PI/2]){const z=k.box(m(2.6),m(.55),m(.1),flat('#020303'));z.rotation.z=a;z.position.z=m(1.68);o.add(z)}at(g,o,x,y)};
 const ring=()=>turn([[10.9,0],[10.9,1.9],[10.3,2.5],[9.5,2.5],[9.3,1.5]],blk({roughness:.45}),60),push=g=>{at(g,k.rbox(m(9.5),m(5.1),m(1.9),m(2.2),steel('#e0ddd5'),m(.5)),0,14.2,.7);at(g,k.text('PUSH',{h:m(2.2),color:'#6a6a66',w:600}),0,13.9,2.66);at(g,k.box(m(5),m(2),m(1.7),steel()),0,11.1,.6)},scr=g=>{sc(g,-9.8,9.9);sc(g,9.3,-9.6)};
 const fem=()=>{const g=new T.Group;g.add(ring());g.add(turn([[9.3,1.4],[8.6,.7],[7.9,1.7],[0,1.7]],mat('#2a2e31',{roughness:.7}),48));for(const [x,y] of [[-3.9,.1],[3.9,.1],[0,-3.8]]){at(g,turn([[1.75,0],[1.75,.12],[1.3,.12]],mat('#4b5257'),24),x,y,1.7);at(g,k.cyl(m(1.35),m(.06),flat('#000000')),x,y,1.72)}push(g);scr(g);return g};
 const mal=()=>{const g=new T.Group;g.add(turn([[10.9,0],[10.9,1.6],[10.3,2.3],[9,2.3],[8.7,1.6]],mat('#2a2e31',{roughness:.5}),60));g.add(turn([[8.8,1.8],[8.5,.3],[0,.3]],flat('#060708'),48));at(g,k.rbox(m(5.4),m(1.5),m(1.4),m(.4),steel(),m(.2)),0,8.1,.6);for(const [x,y] of [[-3.3,.1],[3.3,.1],[0,-3.8]])at(g,turn([[1.15,0],[1.15,1.2],[.7,1.8],[0,1.9]],steel('#e8c36a'),18),x,y,.3);scr(g);return g};
 const eth=()=>{const g=new T.Group;g.add(ring());g.add(turn([[9.3,1.4],[8.7,.6],[0,.6]],mat('#1a1d1f',{roughness:.75}),48));const o=k.ext(shp([[-6,3.6],[6,3.6],[6.5,3],[6.5,-1.2],[5.9,-1.2],[5.9,-3.6],[3.1,-3.6],[3.1,-4.9],[1.9,-4.9],[1.9,-6],[-1.9,-6],[-1.9,-4.9],[-3.1,-4.9],[-3.1,-3.6],[-5.9,-3.6],[-5.9,-1.2],[-6.5,-1.2],[-6.5,3]]),m(.12),flat('#000000'),0);at(g,o,0,0,.62);const pn=[];for(let i=0;i<8;i++)pn.push([b.bx(.45,3,.2),m((i-3.5)*1.05),m(1.9),m(.76)]);g.add(b.merge(pn,mat('#8d7a45',{metalness:.7,roughness:.4})));for(const s of [-1,1])at(g,k.box(m(1.1),m(4.6),m(.7),steel('#dddad0')),s*7,-.4,.7);push(g);scr(g);return g};
 const combo=()=>{const g=new T.Group;g.add(ring());g.add(turn([[9.3,1.4],[8.7,.7],[7.9,1.7],[0,1.7]],mat('#2a2e31',{roughness:.7}),48));for(const [x,y,r] of [[0,0,3.6],[-4,.2,1.45],[4,.2,1.45],[0,-3.8,1.45]])at(g,k.cyl(m(r),m(.06),flat('#000000')),x,y,1.72);push(g);scr(g);return g};
 /* the connector and its antenna: elbow, thick ribbed foot, thin tip */
 const ant=(i,q,x,y,tilt)=>{const g=new T.Group,ni=()=>steel('#e3d6bd');g.add(k.cyl(m(8.8),m(3),ni(),{seg:6}));g.add(turn([[6.3,3],[6.3,9],[5.6,9.4],[5,9.4]],ni(),44));const e=blk({roughness:.55});at(g,turn([[6.2,0],[6.2,6],[5.6,7.4],[0,7.4]],e,40),0,0,8.6);const a=new T.Group;at(g,a,0,0,13);a.rotation.z=tilt;const s=turn([[0,-6],[4.9,-5],[5.4,-2],[5.4,14],[5,15],[5.4,16],[5,17],[5.4,18],[5,19],[5.4,20],[5,21],[5.3,22],[3.6,58],[2.5,60],[2.4,102],[1.9,104],[0,104.6]],blk({roughness:.55}),36);s.rotation.x=-Math.PI/2;a.add(s);
  const r=add(i,g,q,x,y,11);return r};
 ant('ant1',bl,380,167,.785);ant('ant2',br,1637,566,-.785);
 const sl=(i,q,x,y,f)=>{const g=new T.Group;g.add(k.rbox(m(9.9),m(4.9),m(.5),m(.4),blk({roughness:.5}),m(.1)));at(g,k.box(m(8.6),m(3.6),m(.06),flat('#000000')),0,0,.5);const n=new T.Group;n.add(k.rbox(m(4.1),m(3.4),m(1.6),m(.2),mat('#2b2f32'),m(.15)));for(let j=-2;j<3;j++)at(n,k.box(m(.25),m(3),m(.3),mat('#454b4f')),j*.75,0,1.6);g.add(n);const u=s=>{n.position.set(m(f(s)?2.1:-2.1),0,m(.3))};u({});k.screens.push(u);add(i,g,q,x,y,3.6)};
 sl('prisec',bl,546,257,s=>s.sec);R(bl,'PRIMARY',446,263,1.5);R(bl,'SECONDARY',656,263,1.5);
 add('w4A',eth(),bl,804,182);add('w2Am',mal(),bl,1099,182);add('w2Af',fem(),bl,1350,186);
 {const g=new T.Group;g.add(turn([[4.9,0],[4.9,.5],[4.5,.5]],blk(),36));const p=turn([[4.3,-1],[4.3,3.6],[3.9,4],[0,4.1]],mat('#e4252b',{roughness:.4}),40);g.add(p);const f=s=>p.position.z=s.rts?-m(2.6):0;k.screens.push(f);add('rts',g,bl,1534,228,3.6)}
 R(bl,'CLEAR-COM',1534,99,1.7);R(bl,'RTS',1534,334,1.7);
 {const bars=(x,y,w,h)=>{const [a,c]=bl(x,y);inkShape(B,rr(a,c,w,h,.05),ink,.86)};bars(1534,137,2.5,4.7);bars(1534,165,8.2,2.1);bars(1534,293,2.5,2);bars(1534,310,8.2,2.1)}
 add('w2Bf',fem(),bl,1728,186);add('w2Bm',mal(),bl,1976,182);add('w4B',eth(),br,274,578);
 R(bl,'A',1074,57,2.6);R(bl,'B',2000,57,2.6);for(const [a,c] of [[702,758],[850,1025],[1115,1290],[1412,1452]])line(bl,a,55,c,55);for(const [a,c] of [[1628,1688],[1774,1950]])line(bl,a,55,c,55);for(const [a,c] of [[40,216],[322,377]])line(br,a,455,c,455);
 R(bl,'4-W',802,331,2.7);R(bl,'2-W',1222,331,2.7);R(bl,'2-W',1845,324,2.7);R(br,'4-W',266,723,2.7);R(br,'AUX IN',735,723,2.7);R(br,'AUX OUT',1011,723,2.7);R(br,'RELAY',1263,451,3);R(br,'ISO',1259,566,3);line(br,1155,450,1192,450);line(br,1332,450,1370,450);
 sl('chan',br,542,657,s=>s.dual);R(br,'CHANNEL',542,617,1.8);R(br,'SINGLE',443,658,1.8);R(br,'DUAL',627,658,1.8);
 add('auxI',combo(),br,740,557);add('auxO',mal(),br,1001,577);
 {const g=new T.Group;g.add(k.frame(m(21.9),m(7.6),m(5.6),m(.6),m(.3),blk()));g.add(k.box(m(21),m(6.8),m(.4),flat('#030404')));for(let j=0;j<5;j++){const x=(j-2)*3.92;at(g,k.box(m(2.9),m(1.6),m(3.8),mat('#26292c')),x,2,2);at(g,k.cyl(m(.6),m(4.6),steel('#d9c48e'),{seg:12}),x,-.4,.4)}add('relay',g,br,1266,645,5)}
 '12345'.split('').forEach((c,i)=>R(br,c,1193+i*32.6,704,1.9,{w:400}));
 {const g=new T.Group;g.add(k.cyl(m(6.6),m(2.4),steel('#e3d6bd'),{seg:6}));g.add(turn([[6,2.4],[6,2.8],[5.2,7.4],[4.2,7.6],[4,1]],steel('#e3d6bd'),44));g.add(at(g,k.cyl(m(4),m(.4),flat('#060708')),0,0,2.6));at(g,k.cyl(m(1.1),m(4),steel()),0,0,2.8);add('dc',g,br,1471,603,4.5)}
 R(br,'12-14V',1421,541,1.65);R(br,'1A',1505,541,1.65);line(br,1458,537,1486,537,.2);for(const x of [1460,1472,1484])line(br,x-3,544,x+3,544,.2);
 {const q=(x,y)=>br(x,y);line(br,1544,560,1544,570,.25);line(br,1539,565,1549,565,.25);line(br,1540,660,1549,660,.25);line(br,1544,576,1544,600,.25);line(br,1544,622,1544,648,.25);const [a,c]=q(1544,610);inkShape(B,circ(a,c,1.1,20),ink,.86);inkShape(B,circ(a,c,2.05,30),ink,.855,[circ(a,c,1.75,30)])}
 R(br,'CAUTION',1604,439,1.35);R(br,'TO AVOID POWER FAULTS, TIGHTEN',1604,461,1.35);R(br,'POWER LOCKING RING SECURELY!',1604,483,1.35);
 {const g=new T.Group;g.add(turn([[4.2,0],[4,.6],[2.4,.7]],steel(),30));sc(g,0,0,1);add('gnd',g,br,1724,677,3.6);R(br,'GND',1724,723,1.7);line(br,1727,597,1727,620,.3);line(br,1709,622,1745,622,.35);for(const x of [1709,1727,1743]){const [a,c]=br(x-5,629),o=k.box(m(.35),m(1.9),m(.04),flat(ink));o.rotation.z=-.7;at(B,o,a,c,.86)}}
 for(const p of [bl(445,318),br(125,720),br(1569,720)])at(B,(()=>{const o=new T.Group;sc(o,0,0);return o})(),...p,.8);
 R(bl,'www.clearcom.com',305,329,1.4,{w:400});
 }

 function pack(){
 const u=.1284,x=v=>(v-445)*u,y=v=>(238.5-v)*u,Q=p=>p.map(([a,c])=>[x(a),y(c)]),F=A,DZ=15.2,P=(i,o,z=6,n=[0,0,1],e={})=>k.part(i,o,{n,zoom:z,...e});
 const bd=(o={})=>mat('#282c30',{metalness:0,envMapIntensity:.08,...o,roughness:.95}),dk=(o={})=>mat('#1b1f22',{metalness:0,envMapIntensity:.1,...o,roughness:Math.max(.8,o.roughness||0)});
 /* outline of the soft case, as in the front drawing */
 const half=[[445,2],[390,2],[330,9],[268,15],[210,9],[158,5],[95,34],[45,88],[12,155],[1,238],[12,320],[45,388],[95,440],[158,472],[210,473],[268,467],[330,471],[390,475],[445,471]],right=half.slice(1,-1).reverse().map(([a,c])=>[890-a,c]);
 const out=crv([...half,...right],6,true).slice(0,-1),O=Q(out);
 const eye=(cx)=>circ(x(cx),y(240),37*u,40,105*u),inset=(p,d)=>{const c=ccw(p),n=c.length;return c.map((q,i)=>{const a=c[(i+n-1)%n],e=c[(i+1)%n],l=Math.hypot(e[0]-a[0],e[1]-a[1])||1;return [q[0]-(e[1]-a[1])/l*d,q[1]+(e[0]-a[0])/l*d]})};
 /* front half: rounded edge, one open eye on the side of the headset plug */
 {const bev=3.7;
  /* wall: rings from back to front, the last ones pulled in */
  const c=ccw(O),rings=[],N=c.length;const steps=[[0,-3]];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;steps.push([bev*(1-Math.cos(a)),DZ-bev+bev*Math.sin(a)-.0])}
  const v=[],ix=[];for(const [d,z] of steps){const r=inset(c,d);rings.push(r);r.forEach(q=>v.push(m(q[0]),m(q[1]),m(z)))}for(let r=0;r<steps.length-1;r++)for(let i=0;i<N;i++){const a=r*N+i,e=r*N+(i+1)%N;ix.push(a,e,a+N,e,e+N,a+N)}
  const w=new T.BufferGeometry;w.setAttribute('position',new T.Float32BufferAttribute(v,3));w.setIndex(ix);w.computeVertexNormals();F.add(k.mesh(w,bd()));
  const face=new T.ShapeGeometry(shp(rings[rings.length-1],[eye(77.5)]));F.add(at(F,k.mesh(face,bd()),0,0,DZ));const bk=new T.ShapeGeometry(shp(c,[eye(77.5)]));F.add(at(F,k.mesh(bk,bd()),0,0,-3));
  const e=eye(77.5),hv=[],hx=[];e.forEach(q=>{hv.push(m(q[0]),m(q[1]),m(DZ),m(q[0]),m(q[1]),-m(3))});e.forEach((_,i)=>{const a=i*2,n=(i+1)%e.length*2;hx.push(a,a+1,n,n,a+1,n+1)});const h=new T.BufferGeometry;h.setAttribute('position',new T.Float32BufferAttribute(hv,3));h.setIndex(hx);h.computeVertexNormals();F.add(k.mesh(h,bd()))}
 /* round ends: a raised rim field and, on the battery side, a closed eye */
 const lens=s=>{const a=crv(Q([[93,65],[128,130],[146,190],[149,245],[146,300],[128,352],[93,417]]),8).map(([c,d])=>[s*c,d]);return a};
 for(const s of [1,-1])inkShape(F,strip(lens(s),.5),'#0c0e10',DZ+.03);
 {const o=k.ext(shp(eye(813.5)),m(.5),mat('#33383c',{roughness:.85}),m(.2));at(F,o,0,0,DZ-.3);inkShape(F,strip([...eye(813.5),eye(813.5)[0]],.5),'#0c0e10',DZ+.05)}
 /* the sloping creases */
 for(const p of [[[165,42],[195,72],[236,101]],[[725,42],[695,72],[655,101]],[[165,442],[195,412],[236,382]],[[725,442],[695,412],[655,382]]])inkShape(F,strip(crv(Q(p),6),.45),'#101316',DZ+.03);
 /* window of the case with the front of the unit in it */
 {const w=[],R=250*u,cy=y(238.5),lim=203*u;for(let i=0;i<96;i++){const a=i/96*6.28318;w.push([R*Math.cos(a),cy+Math.max(-lim,Math.min(lim,R*Math.sin(a)))])}inkShape(F,w,'#07090a',DZ+.02);const i2=inset(w,.8);const o=k.ext(shp(i2),m(.9),dk({roughness:.7}),m(.3));at(F,o,0,0,DZ-.2);
  /* two fields with a fine pattern above and below the smooth middle */
  const top=crv(Q([[243,118],[340,163],[442,175],[545,163],[640,118]]),8),lo=crv(Q([[243,372],[340,332],[442,319],[545,332],[640,372]]),8);const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#2a2f33';g.fillRect(0,0,64,64);g.fillStyle='#1a1e21';for(let a=0;a<4;a++)for(let e=0;e<4;e++){g.beginPath();g.arc(a*16+(e%2?8:0)+4,e*16+8,5,0,7);g.fill()}const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(5,5);tx.encoding=T.sRGBEncoding;
  for(const [e,sg] of [[top,1],[lo,-1]]){const arc=i2.filter(q=>sg*(q[1]-(sg>0?y(118):y(372)))>=-.2&&Math.abs(q[0])<=x(655)).sort((a,b)=>b[0]-a[0]);const f=k.mesh(new T.ShapeGeometry(shp([...e,...arc])),new T.MeshStandardMaterial({map:tx,roughness:.9,envMapIntensity:.1,side:T.DoubleSide}));at(F,f,0,0,DZ+.74);inkShape(F,strip(e,.35),'#0a0c0d',DZ+.76)}
  const mid=k.ext(shp([...top,...lo.slice().reverse()]),m(.5),mat('#1d2125',{metalness:0,roughness:.92,envMapIntensity:.06}),m(.2));at(F,mid,0,0,DZ+.5);
  for(const [a,e] of [[296,48],[586,48],[296,437],[586,437]])at(F,k.cyl(m(1.3),m(.3),flat('#050607')),x(a),y(e),DZ-.05)}

 /* rear half, seen from behind: x runs the other way */
 const B=k.group(null,0,0,0);B.rotation.y=Math.PI;const bx=v=>(v-445)*u,by=v=>(822-v)*u,G=p=>p.map(([a,c])=>[bx(a),by(c)]);
 const OB=ccw(O.map(([a,c])=>[-a,c])),cut=[[900,806],[866,800],[790,800],[768,812],[766,830],[718,832],[718,878],[768,881],[768,910],[742,928],[742,975],[754,1020],[749,1080],[900,1080]];
 /* outline without the corner where the headset plug goes in */
 const inC=(p)=>{const c=G(cut);let r=false;for(let i=0,j=c.length-1;i<c.length;j=i++)if((c[i][1]>p[1])!=(c[j][1]>p[1])&&p[0]<(c[j][0]-c[i][0])*(p[1]-c[i][1])/(c[j][1]-c[i][1])+c[i][0])r=!r;return r};
 const st=OB.findIndex((q,i)=>!inC(q)&&inC(OB[(i+OB.length-1)%OB.length])),keep=[];for(let i=0;i<OB.length;i++){const q=OB[(st+i)%OB.length];if(inC(q))break;keep.push(q)}
 /* keep runs counterclockwise from the right end over the top to the bottom */
 const cutIn=G([[749,1055],[754,1020],[742,975],[742,928],[768,910],[768,881],[718,878],[718,832],[766,830],[768,812],[790,800],[866,800]]);
 {const o=k.ext(shp([...keep,...cutIn]),m(DZ-3-2.4),bd(),0);at(B,o,0,0,3)}
 /* the rim of the soft case; open on the battery side and at the plug */
 {const inn=inset(OB,1.7),n=OB.length,gap=q=>(q[0]<bx(44)&&q[1]<by(672)&&q[1]>by(980))||inC(q);let run=[];const fl=()=>{if(run.length>1){const a=run.map(i=>OB[i]),c=run.map(i=>inn[i]).reverse();at(B,k.ext(shp([...a,...c]),m(2.6),bd(),m(.4)),0,0,DZ-2.6)}run=[]};const s0=OB.findIndex((q,i)=>!gap(q)&&gap(OB[(i+n-1)%n]));for(let i=0;i<n;i++){const j=(s0+i)%n;gap(OB[j])?fl():run.push(j)}fl()}
 const zb=DZ-2.4;
 for(const p of [[[307,645],[304,624],[162,621],[108,640],[75,668],[52,712],[55,720],[182,728],[232,738],[258,690]],[[307,1004],[304,1029],[162,1032],[110,1012],[75,985],[50,940],[55,933],[182,928],[232,916],[258,965]],[[575,645],[578,624],[720,621],[790,655],[840,715],[862,798],[790,800],[768,828],[718,830],[718,880],[668,880],[668,800],[640,710]]]){const o=k.ext(shp(G(p)),m(.7),dk({roughness:.8}),m(.2));at(B,o,0,0,zb-.1)}
 /* battery: slides in from the end */
 {const o=k.ext(shp(crv(G([[232,740],[180,729],[60,724],[44,770],[40,830],[44,890],[60,929],[180,926],[232,914]]),5)),m(1.1),dk({roughness:.5}),m(.3));const g=new T.Group;g.add(at(g,o,0,0,0));at(B,g,0,0,zb-.1);const e=k.ext(shp(crv(Q([[868,120],[884,180],[892,238],[884,296],[868,356],[858,356],[858,120]]).map(([a,c])=>[-a,c]),6)),m(7),dk(),m(.4));g.add(at(g,e,0,0,-8));inkShape(g,strip(crv(G([[74,720],[60,770],[56,830],[60,890],[74,934]]),6),.4),'#08090a',1.14);P('battery',g,6,[-1,0,.35])}
 for(const [a,c] of [[774,761],[622,945]]){const [p,q]=G([[a,c]])[0];at(B,turn([[4.3,0],[4.1,.5],[3.2,-.3],[0,-.3]],dk(),32),p,q,zb+.6);at(B,turn([[2.2,0],[2,.5],[0,.6]],steel(),24),p,q,zb+.3);at(B,k.cyl(m(.85),m(.08),flat('#050505'),{seg:6}),p,q,zb+.88)}
 /* belt clip on its round plate */
 {const g=new T.Group;at(B,g,0,0,zb);const [cx,cy]=G([[441,832]])[0];at(g,turn([[29,0],[29,1.5],[28.4,2.1],[0,2.1]],bd({roughness:.7}),72),cx,cy);const c=k.ext(shp(G([[350,602],[531,602],[531,625],[526,1000],[518,1016],[364,1016],[357,1000],[349,625]])),m(2.2),bd({roughness:.6}),m(.6));at(g,c,0,0,6.6);const hk=k.box(m(23),m(3),m(6),bd());at(g,hk,cx,by(612),4.6);const [,ly]=G([[0,790]])[0];const la=k.rbox(m(10),m(6),m(3),m(1.6),mat('#d92a26',{roughness:.45}),m(.5));at(g,la,cx,ly-1,2.9);
  const tt=(s,v,h)=>at(g,k.text(s,{h:m(h),color:'#767d82',w:700}),bx(441),by(v),8.86);tt('RELEASE',770,3.9);tt('PUSH',832,2.9);tt('BATTERY',895,3.9);inkShape(g,rr(bx(441),by(831),11,8.6,3.2),'#767d82',8.84,[rr(bx(441),by(831),10.5,8.1,3)]);P('clip',g,8)}
 /* socket for the headset plug, deep in the open corner */
 {const g=new T.Group,[p,q]=G([[766,925]])[0];at(B,g,p,q-3.6,8);g.rotation.y=Math.PI/2;g.add(turn([[4.6,0],[4.6,.7],[4,.9],[3.8,.3],[0,.3]],blk({roughness:.4}),40));g.add(at(g,turn([[2.9,0],[2.9,.6],[0,.6]],mat('#2c3033'),30),0,0,.2));for(const [a,c] of [[-1.3,.2],[1.3,.2],[-.95,-1.1],[.95,-1.1]])at(g,k.cyl(m(.36),m(.05),flat('#000000')),a,c,.82);P('hsock',g,5,[.8,-.5,.6])}

 /* the keys on both long sides */
 const side=(up)=>{const g=k.group(null,0,m(up?y(15.5):y(466)),0);g.rotation.x=up?-Math.PI/2:Math.PI/2;return g};
 const BLU='#3f86ea',keys=(g,list,yy)=>{for(const [i,xx,s,rd] of list){const h=new T.Group;at(g,h,xx,yy,rd?1.5:0);const o=rd?circ(0,0,7.9):rr(0,0,15.6,12.4,3),n=rd?circ(0,0,6.3):rr(0,0,12,9.6,2);h.add(k.ext(shp(o,[n]),m(1.3),bd(),m(.5)));at(h,k.ext(shp(n),m(.5),dk({roughness:.35}),m(.1)),0,0,.1);const r1=rd?circ(0,0,5.45):rr(0,0,11.6-.9,9.4-1,1.6),r2=rd?circ(0,0,5):rr(0,0,11.6-1.8,9.4-1.9,1.3);inkShape(h,r1,BLU,.64,[r2]);
   if(s=='u'||s=='d'){const q=s=='u'?1:-1;inkShape(h,[[-2.4,-2*q],[2.4,-2*q],[0,2.2*q]],BLU,.64)}else at(h,k.text(s,{h:m(s.length>1?3.4:5.6),color:BLU,w:s.length>1?500:600}),0,0,.66);k.part(i,h,{n:[0,0,1],zoom:4.5,press:1})}};
 /* top side: the letters stand upright when the front of the unit points up in the picture */
 {const g=side(1);const h=new T.Group;h.rotation.z=Math.PI;g.add(h);keys(h,[['a',-22.3,'A'],['iso',0,'ISO',1],['b',22.3,'B']],.6)}
 {const g=side(0);const h=new T.Group;h.rotation.z=Math.PI;g.add(h);keys(h,[['up',-22.3,'u'],['pwr',0,'PWR',1],['down',22.3,'d']],-2.6)}
 /* the two lights at the corners beside A and B */
 for(const [i,s] of [['lA',1],['lB',-1]]){const g=new T.Group;at(A,g,s*38.5,y(8.5),8.6);const n=new T.Vector3(s*.22,.95,.2).normalize();g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),n);const o=turn([[1.5,-.5],[1.4,.3],[.8,.6],[0,.7]],mat('#33383c',{roughness:.5}),24);g.add(o);k.part(i,g,{n:[0,0,1],zoom:5});const key=i[1];let on=true,c=null;k.screens.push(s=>{c=s.l?.[key];glow(o.material,c=='g'||c=='gb'?'#37e35c':c=='r'||c=='rb'?'#ff3026':null,'#33383c')})}
 }

 function head(){
 const P=(i,o,z=6,n=[0,0,1],e={})=>k.part(i,o,{n,zoom:z,...e}),gl=(o={})=>mat('#1c2026',{roughness:.28,envMapIntensity:.5,...o}),dk=()=>mat('#24282b',{roughness:.7}),BL='#43566b';
 /* body: round shell with a neck for the band on top and a foot for the arm below */
 const ang=(a,r)=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)],cir=(a0,a1,r,n=20)=>Array.from({length:n+1},(_,i)=>ang(a0+(a1-a0)*i/n,r));
 const shell=[...crv([ang(38,32),[20,24],[14.5,29.5],[11,37],[8,44],[4,46.5],[0,47],[-4,46.5],[-8,44],[-11,37],[-14.5,29.5],[-20,24],ang(142,32)],5),...cir(146,246,32),[-11.5,-32],[-10,-43],[-6,-46.5],[6,-46.5],[10,-43],[11.5,-32],...cir(294,394,32)];
 {const o=k.ext(shp(shell),m(9),gl(),m(1.6));at(A,o,0,0,-3)}
 at(A,turn([[31.6,5.5],[31,8],[29,10.2],[26,11],[0,11]],gl(),64),0,0,0);
 {/* rear shell */const o=k.ext(shp([...cir(0,360,29.5,60)]),m(8),gl({roughness:.45}),m(1.4));at(A,o,0,0,-10);for(const [x,y] of [[-6.5,40],[6.5,40]]){at(A,turn([[2,0],[1.8,.5],[0,.6]],steel(),20),x,y,-3.1).rotation.y=Math.PI}}
 /* key plate with four notches */
 {const n=[19.8,16.8],q=[...crv([[n[0],n[1]],[25,14.8],[29.4,8.5],[31,0],[29.4,-8.5],[25,-14.8],[n[0],-n[1]]],6),...crv([[n[0],-n[1]],[13.5,-22.3],[7,-25.4],[0,-26.3],[-7,-25.4],[-13.5,-22.3],[-n[0],-n[1]]],6),...crv([[-n[0],-n[1]],[-25,-14.8],[-29.4,-8.5],[-31,0],[-29.4,8.5],[-25,14.8],[-n[0],n[1]]],6),...crv([[-n[0],n[1]],[-13.5,22.3],[-7,25.4],[0,26.3],[7,25.4],[13.5,22.3],[n[0],n[1]]],6)].filter((p,i,L)=>Math.hypot(p[0]-L[(i+L.length-1)%L.length][0],p[1]-L[(i+L.length-1)%L.length][1])>.05);
  const o=k.ext(shp(q),m(4),mat(BL,{roughness:.5,envMapIntensity:.2}),m(.7));at(A,o,0,0,10)}
 const pad=()=>mat('#2b2f33',{roughness:.9}),key=(i,p,cx,cy,s)=>{const g=new T.Group;at(A,g,cx,cy,14);const q=p.map(([a,c])=>[a-cx,c-cy]);inkShape(g,q.map(([a,c])=>{const l=Math.hypot(a,c)||1;return [a+a/l*.55,c+c/l*.55]}),'#1c242d',.02);g.add(at(g,k.ext(shp(q),m(.5),pad(),m(.15)),0,0,0));
  if(s=='^'||s=='v'){const f=s=='^'?1:-1;inkShape(g,strip([[-2,-2.1*f],[0,2.1*f],[2,-2.1*f]],1),ink,.54)}else at(g,k.text(s,{h:m(s.length>1?3.6:4.6),color:ink,w:600}),0,0,.56);P(i,g,4.5,[0,0,1],{press:.4})};
 const L=crv([[-13.4,13.2],[-17,11.4],[-20.3,6.8],[-21.4,0],[-20.3,-6.8],[-17,-11.4],[-13.2,-13],[-11,-11.4],[-8.5,-5.9],[-9.8,-3.4],[-10.2,0],[-9.8,3.4],[-8.6,5.9],[-11.2,12]],5,true),U=crv([[-5.4,9.7],[-5.9,12],[-4.8,17],[-2.4,20.6],[0,21.4],[2.4,20.6],[4.8,17],[5.9,12],[5.4,9.7],[3,9.9],[0,10.6],[-3,9.9]],5,true);
 key('a',L,-15.4,0,'A');key('b',L.map(([a,c])=>[-a,c]),15.4,0,'B');key('iso',circ(0,0,6.1),0,0,'ISO');key('up',U,0,14.6,'^');key('down',U.map(([a,c])=>[a,-c]),0,-14.6,'v');
 /* power button on the side next to B */
 {const g=new T.Group,a=.24;g.position.set(m(31.6*Math.cos(a)),m(31.6*Math.sin(a)),m(2));g.rotation.set(0,Math.PI/2,0);const w=new T.Group;w.rotation.z=a;w.position.copy(g.position);g.position.set(0,0,0);w.add(g);A.add(w);g.add(turn([[3.4,-.6],[3.3,.6],[2.8,.7]],gl(),30));g.add(turn([[2.7,-.5],[2.6,1.3],[2,1.7],[0,1.8]],mat('#e8322a',{roughness:.4,emissive:lin('#5a0a06')}),30));k.part('pwr',w,{n:[1,0,0],zoom:5})}
 /* light in the neck, as the drawing of the user guide marks it */
 {const g=new T.Group;at(A,g,0,34.5,6);g.add(k.rbox(m(5),m(2.6),m(.5),m(1.1),mat('#3a414a',{roughness:.3}),m(.2)));P('light',g,5)}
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
 {const g=new T.Group;at(A,g,0,0,0);const ch=()=>steel('#a8a29a');at(g,turn([[7.4,-4],[7.4,1],[6.6,4.4],[4.4,6.6],[0,7.4]],ch(),44),1,-37,7);at(g,k.rbox(m(19),m(9),m(12),m(2.4),gl(),m(1)),0,-31.5,-2);const e=k.cyl(m(3.4),m(9),ch());e.rotation.y=Math.PI/2;e.position.set(m(4),-m(37.6),m(9.6));g.add(e);
  const c=new T.CatmullRomCurve3([[11,-37.8,9.6],[40,-39.5,9.8],[72,-41,5.5],[104,-42.5,-5]].map(V),false,'centripetal');g.add(k.mesh(new T.TubeGeometry(c,60,m(2.1),18),steel('#6f6a66')));P('boom',g,12,[.2,-.2,1])}
 {const g=new T.Group;at(A,g,122,-43.4,-12.5);g.rotation.y=.4;const n=30,v=[],ix=[],sec=22;for(let i=0;i<=n;i++){const t=i/n,X=-21+42*t,f=Math.pow(Math.sin(Math.PI*Math.min(1,.12+t*.88)),.62),h=8.6*Math.max(.25,f),w=6.2*Math.max(.3,f);for(let j=0;j<sec;j++){const a=j/sec*6.28318;v.push(m(i==n?21:X),m(Math.sin(a)*(i==n?.2:h)),m(Math.cos(a)*(i==n?.2:w)))}}for(let i=0;i<n;i++)for(let j=0;j<sec;j++){const a=i*sec+j,e=i*sec+(j+1)%sec;ix.push(a,e,a+sec,e,e+sec,a+sec)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,mat('#2b3440',{roughness:.25,envMapIntensity:.5})));for(const s of [1,-1]){const f=k.rbox(m(12),m(10.5),m(2),m(2),mat('#3a3d3f',{roughness:1,envMapIntensity:.05}),m(.7));at(g,f,4,0,s>0?4.9:-6.9)}P('mic',g,7)}
 }
}
