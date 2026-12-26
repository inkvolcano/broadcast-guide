/* Sachtler Ace XL fluid head, alone or on its tripod (MS = mid-level spreader, GS = ground spreader). Sizes in mm.
   Head: x = rear, y = up, z = left-hand side; y 0 = top of the camera plate, x and z 0 = pan axis. Measured in the side drawing of the manual (PDF p. 2, picture 7), which gives the 139 mm height and 140 mm depth of the data table at one scale. Widths, the right-hand side and the colours come from dealer photos of the same head, the overall width of 154 mm from the data table.
   Tripod: the manual gives no sizes. Solved from the cover photo as a parallel projection (feet 120 degrees apart), with the head as the scale; the parts follow picture 2. */
window.ACE_BUILD=(k,id)=>{
 const T=k.T,Q=window.SUP(k),{m,lathe,sm,arc}=Q,{A,B,R,W,S}=Q,PI=Math.PI,rd=PI/180,HEAD=id=='head',GS=id=='gs';
 const RED='#c41f1c',SIL=m('#8b9295',.36,{metalness:.45}),SI=m('#aab0b2',.3),FLOOR=-1190,sc=HEAD?1/14:1/50;
 const root=k.group(null,0,HEAD?-12+198/14:-12-FLOOR/50,0);root.scale.setScalar(sc);
 const f=sc*14,part=(i,o,x={})=>k.part(i,o,{...x,zoom:Math.max(2.4,(x.zoom||8)*(x.big?1:f))});
 const AY=-59.6,head=k.group(root,0,0,0),up=k.group(head,0,AY,0),V=k.group(up,0,-AY,0),U=root.userData;
 const ccw=q=>T.ShapeUtils.area(q.map(([x,y])=>new T.Vector2(x,y)))>0?q:q.slice().reverse();
 const slot=(p,r,h,x,y,z,a=0)=>{k.put(p,k.cyl(r,h,SI,{top:r-.5}),x,y,z);const s=k.box(r*2.1,1.5,.5,m(R));k.put(p,s,x,y,z+h);s.rotation.z=a};
 const rod=(p,q,r,mt,r2,seg)=>{const a=new T.Vector3(...p),b=new T.Vector3(...q),o=k.cyl(r,a.distanceTo(b),mt,{top:r2||r,...(seg?{seg}:{})});o.position.copy(a);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),b.clone().sub(a).normalize());const w=new T.Group;w.add(o);return w};
 const tube=(pts,r,mt,closed)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)),!!closed),70,r,10,!!closed),mt);
 /* surface from a grid of points */
 const surf=(N,M,fn,mt)=>{const v=[],ix=[];for(let j=0;j<=M;j++)for(let i=0;i<=N;i++)v.push(...fn(i/N,j/M));for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,mt);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 /* finger dimple: 1 in the middle, 0 outside; open towards one edge */
 const dim=(s,t,hw,t0)=>{const d=Math.hypot(s,Math.min(0,t-t0-hw))/hw;return d>=1?0:Math.sqrt(1-d*d)};
 const wrap=a=>((a+540)%360+360)%360-180;
 /* ---- camera plate ---- */
 const pl=k.group(V,0,0,0),top=k.face(pl,'top',0,0,0);
 {const b=k.group(pl,1.6,0,0),h=k.group(b,-69.6,0,0);h.rotation.y=PI/2;h.add(k.plate(ccw([[-20.5,0],[20.5,0],[23.4,-7.6],[23.4,-10],[21,-11.4],[8,-11.4],[8,-8.6],[-8,-8.6],[-8,-11.4],[-21,-11.4],[-23.4,-10],[-23.4,-7.6]]),139.2,m('#1f2225',.55),.8));
  const t=k.group(top,1.6,0,.3);k.put(t,k.rbox(104,9.4,.4,4.6,m(R),.05),0,0,-.1);k.put(t,k.rbox(98,3,.3,1.4,m('#2e3235',.5),.05),0,0,.25);
  for(const s of [1,-1])for(const x of [-35,35])k.put(t,k.rbox(60,8.6,1.1,4.2,m('#33383b',.9),.4),x,s*13,-.4);
  const e=k.face(b,'left',0,-3.8,22);e.rotation.order='YXZ';e.rotation.x=-.36;for(const x of [-28,0,28])k.put(e,k.box(.5,1.8,.12,m(W)),x-1.6,-2.4,.3);k.put(e,k.text('M',{h:3}),-1.6,.9,.3);
  part('plate',b,{n:[0,1,0],at:[56,0,-13],zoom:12});
  const g=k.group(top,-4.5,0,.5);k.put(g,k.rbox(29,10.6,1,5,SI,.2),0,0,0);k.put(g,k.cyl(2.5,5.6,SI,{top:2}),-7.4,0,.8);k.put(g,k.cyl(3.1,5.6,SI,{top:2.8}),6.9,0,.8);for(let i=0;i<4;i++)k.put(g,k.ring(3.35,2.8,.4,m('#6d7476',.4)),6.9,0,1.9+i*1.15);part('screws',g,{n:[0,0,1],at:[7,0,6],zoom:7})}
 /* ---- platform with its side covers ---- */
 const P=[[-48,-2.6],[-51.3,-11.5],[-54,-15],[-53.8,-18],[-52,-20],[-33.6,-33.4],[-32.6,-36],[-33.6,-42],...arc(0,AY,36.4,PI*.93,PI*2.06,46),[38.2,-50],[40,-39.5],[46.4,-25],[60,-22],[64.6,-19.6],[65.6,-17.4],[61,-11.5],[52.4,-3.8],[49,-2.6]];
 {const c=k.group(V,0,0,0);k.put(c,k.box(108,8.6,62,m(A)),3,-16.4,0);part('head',c,{n:[0,.2,1],at:[-40,-10,45],zoom:13});
  for(const s of [1,-1]){const g=k.group(c,0,0,s*28.4);g.rotation.y=s>0?0:PI;g.add(k.plate(ccw(P.map(([x,y])=>[x*s,y])),16.9,m(A,.7),1.8));
   k.put(g,k.plate(ccw([[-47.6,-3],[-51,-11.6],[-53,-15],[-53,-19],[62,-19],[64,-17],[60.4,-11.5],[52,-4],[49,-3]].map(([x,y])=>[x*s,y])),7,m(A,.7),.8),0,0,-4.6);
   const t=k.face(c,'top',0,-2.6,0);for(const x of [-37,24]){k.put(t,k.cyl(4,.3,m(R)),x,-s*37,-.02);k.put(t,k.cyl(2.7,.3,m('#5c6265',.4)),x,-s*37,.06);k.put(t,k.cyl(1.5,.3,m(R),{seg:6}),x,-s*37,.12)}
   for(const [x,y,w,h] of [[-22,33.6,30,.4],[-7,36.4,.4,6],[4.6,39.2,23,.4],[16,36.4,.4,6],[32,33.6,32,.4]])k.put(t,k.box(w,h,.15,m('#050606')),x,-s*y,.02)}
  /* scale beside the plate */
  const t=k.face(V,'top',0,-2.5,28);for(let i=-8;i<=8;i++)k.put(t,k.box(.45,i%2?1.6:2.4,.15,m(W)),i*5,2.6,.02);for(let i=-4;i<=4;i++)k.put(t,k.text(Math.abs(i),{h:2.6}),i*10,-.9,.04);part('scale',t,{n:[0,0,1],at:[0,0,.2],zoom:8});
  /* smooth and dotted fields, badges */
  const F=s=>{const g=k.group(V,0,0,s*45.3);g.rotation.y=s>0?0:PI;return g},L=F(1),Rr=F(-1),dots=(g,s,ok)=>{const q=[];for(let y=-94;y<-26;y+=2.1)for(let x=-34;x<40;x+=2.1){const u=x+(Math.round(y/2.1)%2?1:0);if(ok(u,y))q.push([u*s,y])}const o=new T.InstancedMesh(new T.SphereGeometry(.62,8,6),m('#2c3033',.5),q.length),M=new T.Matrix4;q.forEach(([x,y],i)=>o.setMatrixAt(i,M.makeTranslation(x,y,0)));g.add(o)};
  const field=(x,y)=>{const d=Math.hypot(x,y-AY);return d<32&&(d>22||x>12&&d>22)&&y<(x<0?-44:-34+ (x-8)*.27)&&!(x<-12&&y>-60)||(x>16&&x<37-(-29-y)*.12&&y<-29-(39-x)*.22&&y>-60&&d>22)};
  dots(L,1,field);const d=k.group(L,0,AY,0);d.add(k.cyl(17.6,.9,m('#0b0c0d',.35)));d.add(k.ring(16.9,16.1,1.1,m(W,.4)));k.put(d,k.text('Ace XL',{h:5}),0,0,1);
  k.put(L,k.text('Ace',{h:6}),-39,-11.5,.1);
  dots(Rr,-1,(x,y)=>{const q=Math.hypot(x,y-AY);return q<32&&q>17&&(y<-62||x<-12&&y<-44)});k.put(Rr,k.text('Ace XL',{h:6}),-34,-11.5,.1);
  part('badge',d,{at:[0,-8,1],zoom:8})}
 /* clamping wing screw, left */
 {const w=k.group(V,5.8,-11,45),i=k.group(w,0,0,0);w.add(k.cyl(8,3.4,m(B)));k.put(i,k.cyl(7.6,8,m(B),{top:6}),0,0,3.2);k.put(i,k.plate(ccw(sm([[-4.6,-3.2],[4.6,-3.2],[4.2,3.4],[-4,3.6],[-15,2.6],[-17.6,0],[-15,-2.4]],50)),10,m(B),1.8),0,0,11);k.put(i,k.box(9.6,5.6,14,m(B)),0,0,11);part('clamp',i,{at:[-3,2,21],n:[-.2,.1,1],zoom:7});U.cl=i}
 /* red release button */
 {const b=k.group(V,0,0,45.2);b.add(k.plate(ccw([[31.4,-8.4],[45.5,-8],[48,-9.2],[55.2,-16.4],[54.6,-19],[34,-20.6],[32.4,-19.6]]),4,m(RED,.5),1));for(const [x,l] of [[35,8],[41,9],[47,7]]){const r=k.plate([[0,-l],[4.6,-l+.4],[.6,0]],1.6,m('#e04a41',.5),.5);k.put(b,r,x-1.4,-10.4,3.8);k.put(b,k.plate([[3.2,-l],[5.2,-l+.6],[.4,.2]],.6,m('#7f0f0e'),.1),x-.6,-10.4,3.9)}part('release',b,{n:[0,0,1],at:[43,-14,5],zoom:7});U.rl=b}
 /* spare screws under the rear */
 {const g=k.group(V,50,-20.8,0);g.rotation.x=PI/2;for(const y of [21,-26]){k.put(g,k.cyl(8,4.6,SIL),0,y,0);for(let i=0;i<30;i++){const a=i/30*PI*2;k.put(g,k.box(.5,.5,4,m('#7b8285')),Math.cos(a)*8,y+Math.sin(a)*8,2.4)}const s=k.box(16,2,.8,m(R));k.put(g,s,0,y,4.6);s.rotation.z=1.4}part('spare',g,{n:[.9,0,.5],at:[7,21,3],zoom:8,el:-.15})}
 /* vertical brake lever */
 const lever=()=>{const g=new T.Group,i=new T.Group;g.add(k.cyl(10,3.4,m(A)));i.add(k.put(i,k.cyl(8.2,8.4,m(B),{top:7.6}),0,0,3));k.put(i,k.cyl(4.6,.5,m('#33383b',.5)),0,0,11.2);const p=k.plate(ccw([...arc(0,0,7.8,-.35,PI,18),[-9.4,-10],[-8.8,-20],[-6.6,-24],[-2.8,-24.8],[-1.6,-23.4],[1.4,-8]]),7.4,m(B),1.6);k.put(i,p,0,0,3.4);p.rotation.x=-.12;const q=k.plate(ccw([[-9,-9],[-8.6,-20],[-6.6,-24],[-2.8,-24.6],[-1.7,-23],[.6,-9]]),6,m(B),1.6);k.put(i,q,0,0,8);q.rotation.x=-.12;for(let n=0;n<8;n++)k.put(q,k.box(.9,.8,5,m('#070808')),.35-n*.24,-10.4-n*1.6,3);g.add(i);g.userData.i=i;return g};
 const tb=lever();k.put(V,tb,-16.9,-34.4,45);part('tiltbrake',tb,{at:[-3,-12,15],zoom:7});
 /* ---- pan bar, right ---- */
 {const g=k.group(V,3,-57,-45.2),c=k.group(g,0,0,0);c.rotation.y=PI;c.add(k.cyl(17,3,m(A)));k.put(c,k.cyl(14.4,4,m('#4a4f52',.45)),0,0,3);for(let i=0;i<36;i++){const a=i/36*PI*2;k.put(c,k.box(1.3,1.3,3.4,m(R)),Math.cos(a)*14.4,Math.sin(a)*14.4,4.8)}part('mount',c,{at:[8,10,6],n:[.4,.3,1],zoom:7});
  const b=k.group(g,0,0,0),z=-15.5;const cp=k.cyl(12.6,14,m(B));cp.rotation.y=PI;k.put(b,cp,0,0,-7);const u=new T.Vector2(.94,.34);b.add(rod([0,0,z],[34*u.x,34*u.y,z],11,m(B),10.4));const sl=k.group(b,0,0,-21);sl.rotation.y=PI;sl.add(k.cyl(9.4,2.4,m('#2f3437',.5)));k.put(sl,k.box(18,1.7,.5,m(R)),0,0,2.4).rotation.z=1.4;
  const o=new T.Vector3(92,-2,z),d=new T.Vector3(.78,-.62,0).normalize(),at=(a)=>o.clone().addScaledVector(d,a).toArray();b.add(tube([[24,8.6,z],[40,13.6,z],[56,14.6,z],[74,9,z],at(0),at(30),at(60),at(118)],8,m('#17191a',.35)));
  /* grip: ribbed, wider in the middle, open slot on the upper side */
  const h=k.group(b,...at(112));h.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);{const g0=[[0,8],[1,11.6],[4,12.4],[20,12.4],[24,11.4],[50,11.8],[80,13],[120,13.8],[138,13.6],[147,11.6],[151,7],[152,0]],q=[[8,0]],rr=y=>{let i=1;while(i<g0.length-1&&g0[i][0]<y)i++;const a=g0[i-1],b=g0[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])};for(let y=0;y<=152;y+=y>=24&&y<138?.85:1)q.push([Math.max(0,rr(y)-(y>=24&&y<138&&Math.floor((y-24)/1.7)%2?.7:0)),y]);h.add(lathe(q,m('#26292b',.9)))}k.put(h,k.rbox(9,100,3,3,m('#17191a',.9),.6),0,82,11);part('bar',b,{n:[0,0,-1],at:[180,-72,z-8],zoom:18});
  /* wing knob under the bar */
  const n=k.group(g,9,-15,-9);n.rotation.y=PI;n.add(k.cyl(9.5,12,m(B)));const w=k.group(n,0,0,12);w.add(k.cyl(8,4,m(B)));k.put(w,k.plate(ccw(sm([[-20,3.4],[-19,6.4],[-8,8],[7,7],[14,4],[14,-4],[7,-7],[-8,-7.6],[-19,-4]],50)),12.4,m(B),2.4),0,0,3.4);part('barclamp',w,{n:[0,0,1],at:[-6,0,15],zoom:7})}
 /* ---- middle: stays level ---- */
 const md=k.group(head,0,0,0);
 {const f1=k.group(md,0,0,-29.6);f1.add(k.plate(ccw([...arc(0,AY,38.7,-.28,PI*1.02,48),[-32.7,-80],[-32.7,-99],[40.8,-99],[39.4,-74]]),40.4,m(A,.7),1));const f2=k.face(md,'rear',38.75,AY,8);k.put(f2,k.rbox(4,1.3,.3,.5,m(W),.05),0,0,0)}
 /* vertical drag ring: 0 to 3, dimples between the numbers */
 const st=19*rd,td=k.group(md,0,AY,0);{const R0=38.4,D=[.5,-.5,-1.5,-2.5];td.add(surf(420,26,(u,v)=>{const a=u*360,z=10.9+v*17.4;let r=R0-(v<.05?.6:0);for(const e of [0,180])for(const q of D)r-=3.6*dim(wrap(a-e-q*19)*rd*R0,z,4.7,17.4);const t=a*rd;return [Math.cos(t)*r,Math.sin(t)*r,z]},SIL));const s=k.cyl(30,17,m(R));k.put(td,s,0,0,10.9);
  for(let n=0;n<=3;n++){const o=k.group(td,0,0,14.4);o.rotation.z=-n*st;const g=k.group(o,R0+.06,0,0);g.rotation.y=PI/2;k.put(g,k.text(n,{h:3.8,color:'#101213'}),0,0,0)}part('tiltdrag',td,{n:[1,0,.3],at:[37,-6,20],zoom:7,az:.4})}
 /* counterbalance knob, 1 to 8 */
 {const g=k.face(md,'rear',39.6,-85.4,-8);k.put(g,k.cyl(19,4,m(A,.7),{top:18}),0,0,-2.2);k.put(g,k.rbox(1.4,3.6,.3,.5,m(W),.05),0,20.4,-.1);k.put(g,k.box(12,7,3,m(A,.7)),0,18.6,-3.2);
  const kn=k.group(g,0,0,1.6),p=[];for(let i=0;i<120;i++){const a=i*3;let r=16.4;for(const q of [62,187,307]){const w=wrap(a-q);r-=3.6*Math.max(0,1-(w/27)**2)}p.push([Math.sin(a*rd)*r,Math.cos(a*rd)*r])}k.put(kn,k.cyl(16.6,3,m(B)),0,0,0);k.put(kn,k.plate(ccw(p),8.4,m(B),2.2),0,0,1.2);k.put(kn,k.cyl(4.3,.4,m('#2f3437',.45)),0,0,9.6);
  for(let n=1;n<=8;n++){const a=(n-1)*36*rd,t=k.text(n,{h:3.2});t.rotation.z=-a;k.put(kn,t,Math.sin(a)*9.4,Math.cos(a)*9.4,9.7)}part('balance',kn,{at:[0,2,10],zoom:7});U.kn=kn}
 /* ---- base: turns with the pan ---- */
 {const b=k.group(head,0,0,0),sco=x=>Math.abs(x)<42?AY-Math.sqrt(42*42-x*x):AY,hy=x=>Math.min(x>0?-94.4:-100.4,sco(x)),R1=41.8;
  b.add(surf(180,8,(u,v)=>{const a=u*2*PI,x=Math.cos(a)*R1,t=hy(x)-1.2;return [x,t+(-117.2-t)*v,Math.sin(a)*R1]},m(A,.7)));b.add(surf(180,40,(u,v)=>{const a=u*2*PI,q=v*(R1-1.2),x=Math.cos(a)*q;return [x,hy(x),Math.sin(a)*q]},m(A,.7)));b.add(surf(180,1,(u,v)=>{const a=u*2*PI,q=R1-1.2+v*1.2,x=Math.cos(a)*q;return [x,hy(x)-v*1.2,Math.sin(a)*q]},m(A,.7)));part('base',b,{n:[-.5,0,-.8],at:[-26,-109,-32],zoom:12});
  /* compartment with the light button, on the curved wall */
  const w=k.group(head,0,-110,0);w.rotation.y=58*rd*-1;const L=28,H=5.4,pt=(x,y,r)=>[Math.cos(x/41.8)*r,y,-Math.sin(x/41.8)*r],hh=x=>{const e=Math.abs(x)-(L-H);return e>0?Math.sqrt(Math.max(0,H*H-e*e)):H},cap=(off,sh,mt)=>surf(70,6,(u,v)=>{const x=(2*u-1)*(L-sh),h=Math.max(0,hh(Math.abs(x)+sh)-sh);return pt(x,(2*v-1)*h,41.8+off)},mt);
  w.add(cap(.12,-.5,m('#050606')));const c=k.group(w,0,0,0);c.add(cap(.7,.2,m(B,.6)));part('battery',c,{n:[1,0,0],at:[41,0,-15],zoom:7,az:0});const l=k.group(w,42.4,0,0);l.rotation.y=PI/2;l.add(k.cyl(4.2,.5,m(R)));l.add(k.cyl(3.6,1.3,m('#34393c',.5)));part('light',l,{at:[0,0,1.4],zoom:5});w.rotation.y=-58*rd;U.w=w}
 {const g=k.face(head,'top',27,-94.3,21);g.add(k.ring(6.8,5.2,.9,m(R)));const l=k.cyl(5.2,.6,k.mat('#a6cf3f',{roughness:.15,emissive:'#3c5a08'}));g.add(l);k.put(g,k.ring(2.9,2.4,.12,m('#0c0d0e')),0,0,.6);k.put(g,k.cyl(1.7,.12,m('#eefad2',.1)),.3,.2,.62);U.l=l;part('bubble',g,{at:[0,0,1],zoom:5})}
 /* horizontal brake, front left: upright hub, arm with a ribbed end */
 {const g=k.group(head,-27,-100.4,16);g.rotation.y=-2.45;g.add(lathe([[0,0],[7.4,0],[7.4,3],[6.8,4],[6.8,12],[5,14.6],[0,14.6]],m(B)));const i=k.group(g,0,0,0);const a=k.plate(ccw(sm([[-6.4,0],[0,6.4],[10,5.8],[17,4.6],[17,-4.6],[10,-5.8],[0,-6.4]],50)),6,m(B),1.6);a.rotation.x=-PI/2;k.put(i,a,0,8.6,0);const p=k.plate(ccw([[-5.2,3],[-5,17.6],[5,17.6],[5.2,3]]),4,m(B),1.2);const q=k.group(i,14.6,0,0);q.rotation.y=PI/2;q.add(p);for(let n=0;n<6;n++)k.put(q,k.box(.7,12,.5,m('#070808')),-3.8+n*1.5,9.6,4);U.pb=i;part('panbrake',i,{at:[10,12,0],n:[1,.5,0],zoom:7})}
 /* ---- horizontal drag ring and flange: stay with the tripod ---- */
 const pd=k.group(root,0,0,0),MK=[-58,62,182];{const D=[-30,-10,10,30];pd.add(surf(720,30,(u,v)=>{const a=u*360,y=-117.2-v*16.6;let r=y>-121.4?38.6+(-117.2-y)/4.2*2.9:41.5+(-121.4-y)*.035;const s=wrap(((a%120)+120)%120-60)-0;for(const q of D)r-=3.4*dim(wrap((a%120)-60-q+0)*rd*41.5,-y,4.4,0)*0;const e=wrap(a%120>90?a%120-120:a%120);let t=0;for(const q of D)t=Math.max(t,dim((e-q)*rd*41.5,y,4.3,-129));r-=3.4*t;const ab=a%120;if(ab>42&&ab<78&&y<-120)r-=Math.floor((ab-42)/1.8)%2?.55:0;const c=a*rd;return [Math.cos(c)*r,y,-Math.sin(c)*r]},SIL));
  for(const e of [0,120,240])for(let n=0;n<=3;n++){const g=k.group(pd,0,-131.2,0);g.rotation.y=(e-(n-1)*20)*rd;const q=k.group(g,42.05,0,0);q.rotation.y=PI/2;q.add(k.text(n,{h:3.4,color:'#101213'}))}part('pandrag',pd,{n:[.6,0,.8],at:[25,-125,33],zoom:9})}
 {const g=k.group(root,0,0,0);g.add(lathe([[0,-133.8],[41.6,-133.8],[41.9,-134.6],[41.4,-139],[39.6,-140],[37.5,-140]],m(A)));for(const a of MK){const o=k.group(g,0,-136.6,0);o.rotation.y=a*rd;const q=k.group(o,41.8,0,0);q.rotation.y=PI/2;k.put(q,k.rbox(1.3,3.4,.3,.5,m(W),.05),0,0,-.1)}
  const q=[];for(let i=0;i<=16;i++){const y=-141-25*i/16;q.push([Math.sqrt(Math.max(0,37.5**2-(y+141)**2)),y])}g.add(lathe([[37.5,-140],...q,[0,-166]],m(A)));for(let i=0;i<3;i++){const n=k.group(g,0,-150,0);n.rotation.y=i*PI*2/3+.5;const v=k.group(n,36.2,0,0);v.rotation.set(0,PI/2,0);v.rotateX(.24);const e=k.cyl(9,.5,m('#101213'));e.scale.set(1,.72,1);v.add(e);k.put(v,k.cyl(3.4,1.2,m(S,.4)),0,0,.2);k.put(v,k.cyl(1.8,.3,m(R),{seg:6}),0,0,1.3)}
  part('ball',g,{n:[-.5,0,.8],at:[-18,-150,30],zoom:10});
  const s=k.group(root,0,0,0);const nut=k.cyl(8.6,6,m(S,.4),{seg:6});nut.rotation.x=PI/2;k.put(s,nut,0,-166,0);s.add(lathe([[0,-172],[11,-172],[11,-173.4],[0,-173.4]],m(S,.4)));const th=[[0,-172],[4.8,-172]];for(let y=-174;y>-194;y-=1.2)th.push([5,y],[4.4,y-.6]);s.add(lathe([...th,[4.2,-194.4],[4.2,-196],[0,-196]],m('#a4abad',.3)));part('pin',s,{n:[0,0,1],at:[0,-186,5],zoom:7})}
 /* ================= tripod ================= */
 U.legs=[];if(!HEAD){const AZ=[60,180,300],HY=-178,HR=52,TB=m('#23272a',.5),LT=m('#747b7e',.38,{metalness:.4}),D={mo:536,c1:290,c2:820,full:1053};
  const G=k.group(root,0,FLOOR,0),tp=k.group(root,0,0,0),yaw=(p,a)=>{const g=k.group(p,0,0,0);g.rotation.y=-a*rd;return g};
  /* crown */
  {const c=k.group(tp,0,0,0),lv=[[-140.4,43,43],[-143,46,46],[-152,55,56],[-176,58,54],[-181,55,50]];c.add(surf(240,24,(u,v)=>{const q=v*(lv.length-1),i=Math.min(lv.length-2,Math.floor(q)),t=q-i,g=j=>lv[i][j]+(lv[i+1][j]-lv[i][j])*t,a=u*360;let r=1e9;for(let n=0;n<6;n++){const w=Math.cos(wrap(a-n*60)*rd);if(w>.2)r=Math.min(r,g(n%2?1:2)/w)}r=Math.min(r,g(1)*1.12);return [Math.cos(a*rd)*r,g(0),Math.sin(a*rd)*r]},m(A,.75)));c.add(lathe([[38.6,-152],[39.4,-140.4],[43.4,-140.2]],m('#33383b',.5)));c.add(lathe([[16,-181],[54,-181]],m(B)));
   for(const a of [0,120,240]){const g=yaw(c,a),o=new T.InstancedMesh(new T.SphereGeometry(.8,8,6),m('#2c3033',.5),70),M=new T.Matrix4;for(let i=0;i<70;i++){const y=-144.4-(i/14|0)*1.7;o.setMatrixAt(i,M.makeTranslation(-97-y,y,(i%14-6.5)*3))}g.add(o)}
   part('bowl',c,{n:[1,.5,0],at:[54,-152,0],zoom:12});
   const h=k.group(yaw(c,0),38,-181,0);h.add(rod([0,0,0],[0,-7,0],3,m(S)));h.add(tube(arc(0,-14,7,0,PI*2,16).slice(0,-1).map(([x,y])=>[0,y,x]),2,m(S,.4),1));part('hook',h,{at:[2,-14,0],n:[1,-.1,0],zoom:7})}
  /* handle of the bowl clamp */
  {const h=k.group(tp,0,-183,0);h.add(surf(120,30,(u,v)=>{const a=u*360,y=-v*124,w=v<.06?14+v*60:17.6+(v-.06)*8,r=(w-(w*.2)*(.5+.5*Math.cos(3*a*rd)))*(v>.97?1-(v-.97)*9:1);return [Math.cos(a*rd)*r,y,Math.sin(a*rd)*r]},m('#1d1f21',.75)));k.put(h,k.cyl(16,1,m('#1d1f21')),0,-121.6,0).rotation.x=PI/2;for(const a of [60,180,300]){const g=yaw(h,a);for(const y of [-78,-96]){const p=k.group(g,21,y,0);p.rotation.y=PI/2;p.add(k.plate(ccw([[-9,8],[9,1],[9,-4],[-2,-8]]),1,m('#0b0c0d'),.2))}}part('bowlclamp',h,{at:[20,-70,0],n:[1,0,.4],zoom:12});U.bc=h}
  const wing=(p)=>{const g=k.group(p,0,0,0);g.add(k.cyl(8,7,m(B)));k.put(g,k.plate(ccw(sm([[-6.4,10],[0,15],[6.4,10],[7.4,0],[5.6,-14],[0,-20],[-5.6,-14],[-7.4,0]],50)),11,m('#1b1d1f',.55),2.6),0,0,6);return g};
  /* rubber loop at a foot */
  const loop=p=>{const g=k.group(p,0,0,0);const s=new T.Shape(sm([[-15,0],[-17,30],[-13,58],[0,68],[13,58],[17,30],[15,0],[0,-8]],60).map(([x,y])=>new T.Vector2(x,y)));s.holes.push(new T.Path(sm([[-7,30],[-6,52],[0,57],[6,52],[7,30],[0,24]],40).map(([x,y])=>new T.Vector2(x,y))));const o=k.mesh(new T.ExtrudeGeometry(s,{depth:8,bevelEnabled:true,bevelThickness:1.4,bevelSize:1.4,bevelSegments:2,curveSegments:16}),m('#17191a',.85));o.position.z=-4;g.add(o);return g};
  AZ.forEach((a,i)=>{const o=yaw(tp,a),L=k.group(o,HR,HY,0),mid=k.group(L,0,0,0),low=k.group(L,0,0,0),z0=i==0,pt=(n,ob,x)=>part(n,ob,{...x,big:1,zoom:x.zoom});
   {const y=k.group(L,0,0,0);k.put(y,k.rbox(76,36,24,4,m(B),2),0,0,0).rotation.y=PI/2;y.children.at(-1).position.set(-10,-10,0);for(const s of [1,-1])y.add(rod([0,-4,s*23],[0,-48,s*23],12.6,m(B)));pt('yoke',y,{at:[14,-10,0],n:[1,.1,0],zoom:7})}
   for(const s of [1,-1]){const t=rod([0,-40,s*23],[0,-D.mo-6,s*23],6.8,LT);L.add(t);pt('uppertube',t,{at:[4,-190,s*28],n:[1,0,s*.6],zoom:12})}
   /* moulding at the lower end of the two tubes */
   {const c=k.group(L,0,-D.mo,0);for(const s of [1,-1])c.add(rod([0,14,s*23],[0,-18,s*23],11.4,m(B)));k.put(c,k.rbox(50,32,28,4,m(B),2),0,0,0).rotation.y=PI/2;c.children.at(-1).position.set(-14,-2,0);pt('moulding',c,{at:[14,0,12],n:[1,0,.3],zoom:8})}
   /* second stage: clamp on the upper tubes, thick middle tube, lower clamp */
   {const c=k.group(mid,0,-D.c1,0);for(const s of [1,-1])c.add(rod([0,24,s*23],[0,-26,s*23],12.6,m(B)));k.put(c,k.rbox(48,50,30,4,m(B),2),0,0,0).rotation.y=PI/2;c.children.at(-1).position.set(-15,-1,0);const g=k.group(c,14,0,0);g.rotation.y=PI/2;const w=wing(g);(U.k1=U.k1||[]).push(w);pt('knob1',w,{at:[0,0,17],zoom:7});
    const t=rod([0,-D.c1,0],[0,-D.c2,0],11.2,TB);mid.add(t);pt('middle',t,{at:[8,-D.mo-120,8],n:[1,0,.6],zoom:12});
    const e=k.group(mid,0,-D.c2,0);e.add(rod([0,24,0],[0,-24,0],16,m(B)));k.put(e,k.rbox(22,30,10,3,m(B),1.5),0,0,0).rotation.y=PI/2;e.children.at(-1).position.set(12,0,0);const h=k.group(e,21,0,0);h.rotation.y=PI/2;const w2=wing(h);(U.k2=U.k2||[]).push(w2);pt('knob2',w2,{at:[0,0,17],zoom:7})}
   {const t=rod([0,-D.c2+6,0],[0,-D.full,0],8.4,TB);low.add(t);pt('lower',t,{at:[8,-D.full+120,4],n:[1,0,.4],zoom:10});low.add(rod([0,-D.full+46,0],[0,-D.full-4,0],11.4,m(B)))}
   /* foot: a round rubber pad, or the end of the ground spreader */
   const F=k.group(yaw(G,a),460,0,0);U.legs.push({L,mid,low,F});
   if(!GS){F.add(lathe([[0,0],[25,0],[27,3],[26,8],[20,13],[0,17]],m('#4a4f52',.9)));for(const s of [1,-1])k.put(F,k.plate([[-13,8],[13,8],[8,46],[-8,46]],5,m(B),1),0,0,s*15-2.5);F.add(rod([0,40,-21],[0,40,21],5,m(S)));const q=k.group(F,16,30,0);q.rotation.set(0,PI/2,0);q.rotateX(.12);loop(q);pt('foot',F,{at:[24,30,8],n:[1,.5,.4],zoom:8})}
   else{k.put(F,k.plate([[-40,0],[26,0],[30,8],[22,20],[-10,28],[-40,20]],44,m(B),2),0,0,-22);for(const s of [1,-1])k.put(F,k.plate([[-13,18],[13,18],[8,48],[-8,48]],5,m(B),1),0,0,s*15-2.5);F.add(rod([0,40,-21],[0,40,21],5,m(S)));const q=k.group(F,18,28,0);q.rotation.set(0,PI/2,0);q.rotateX(.16);loop(q);pt('foot',F,{at:[26,26,10],n:[1,.5,.4],zoom:8})}});
  /* ---- ground spreader ---- */
  if(GS){U.arm=AZ.map(a=>{const g=yaw(G,a),o=k.group(g,0,0,0),s=k.group(F0(g),0,0,0);k.put(o,k.box(252,16,48,m('#2a2e31',.55)),152,14,0);k.put(o,k.box(252,1,1.2,m(R)),152,22.3,20);k.put(o,k.box(252,1,1.2,m(R)),152,22.3,-20);k.put(s,k.box(250,9,36,m('#3a3f42',.5)),305,13,0);const n=k.group(o,268,22,0);n.rotation.x=-PI/2;n.add(k.cyl(19,5,m(B)));const w=k.group(n,0,0,5);w.add(k.cyl(8,5,m(B)));k.put(w,k.plate(ccw(sm([[-17,-3.4],[-18,3.4],[-6,5],[6,5],[18,3.4],[17,-3.4],[6,-5],[-6,-5]],50)),12,m('#1b1d1f',.55),2.4),0,0,3);part('spreadlock',w,{big:1,at:[0,0,15],n:[0,-.4,1],zoom:7});part('spreader',o,{big:1,at:[150,22,0],n:[0,1,0],zoom:15});return{s,w}});
   const c=k.group(G,0,0,0);c.add(lathe([[34,5],[34,22],[24,26],[0,26]],m(B),6));const r=tube(arc(0,0,15,0,PI*2,18).slice(0,-1).map(([x,y])=>[x,y*1.35+44,0]),2.4,m(S,.4),1);c.add(r);part('ring',c,{big:1,at:[0,58,0],n:[.5,1,.6],zoom:8})}
  /* ---- mid-level spreader ---- */
  else{const c=k.group(root,0,0,0);U.hub=c;c.add(lathe([[0,-14],[24,-14],[28,-8],[28,8],[20,13],[0,13]],m(B)));const r=tube(arc(0,0,13,0,PI*2,18).slice(0,-1).map(([x,y])=>[x,y+28,0]),2.4,m(S,.4),1);c.add(r);part('ring',c,{big:1,at:[0,38,0],n:[.5,1,.6],zoom:8});
   U.ma=AZ.map(a=>{const g=yaw(c,a),p=k.group(g,22,0,0),b=k.box(1,13,24,m('#2a2e31',.55)),s=k.box(1,9,17,m('#3a3f42',.5));p.add(b,s);const n=k.group(p,0,-7,0);n.rotation.x=PI/2;n.add(k.cyl(11,4,m(B)));const w=k.group(n,0,0,3);w.add(k.cyl(7,5,m(B)));k.put(w,k.plate(ccw(sm([[-15,-3],[-16,3],[-6,4.6],[6,4.6],[16,3],[15,-3],[6,-4.6],[-6,-4.6]],50)),11,m('#1b1d1f',.55),2.2),0,0,3);part('spreadlock',w,{big:1,at:[0,0,13],n:[0,.9,.5],zoom:7});part('spreader',p,{big:1,at:[70,8,0],n:[0,1,.2],zoom:14});const e=k.group(p,0,0,0);k.put(e,k.box(20,13,20,m(B)),-6,0,0);e.add(rod([2,0,-15],[2,0,15],3.4,m(S)));return{p,b,s,n,w,e}})}
  U.D=D;U.tp=tp;U.G=G}
 function F0(g){return g}
 k.screens.push(s=>{const x=(s&&s.x)||{};up.rotation.z=(x.ang||0)*rd;head.rotation.y=-(x.pan||0)*rd;tb.userData.i.rotation.z=x.tb===0?.75:0;U.pb.rotation.y=x.pb===0?.7:0;td.rotation.z=(x.td||0)*st;pd.rotation.y=(MK[0]+((x.pd||0)-1)*20)*rd;U.kn.rotation.z=((x.bal||1)-1)*36*rd;U.l.material.emissive.set(x.lit?'#7fd61a':'#3c5a08');U.l.material.emissiveIntensity=x.lit?1.6:.12;U.cl.rotation.z=(x.cl||0)*1.3;pl.position.x=(x.sl||0)*25;
  if(U.legs.length){const a=x.hi?1:0,D=U.D,L=D.full-a*450,R0=x.sp?340:460,ph=Math.asin((R0-52)/L),H=40+L*Math.cos(ph),dy=H+FLOOR+178;
   head.position.y=dy;/* the two head views follow the height */for(const v of window.ACE_VIEWS||[])v.t[1]=10.6+dy/50;pd.position.y=dy;U.tp.position.y=dy;for(const c of root.children)if(c!=U.G&&c!=U.hub&&c.userData.k0==null&&c!=head&&c!=pd&&c!=U.tp)c.position.y=dy;
   for(const q of U.legs){q.L.rotation.z=ph;q.mid.position.y=a*260;q.low.position.y=a*450;q.F.position.x=R0}
   for(const w of [...U.k1,...U.k2])w.rotation.z=0;
   if(U.arm)for(const q of U.arm)q.s.position.x=R0-460;
   if(U.hub){const r=52+D.mo*Math.sin(ph)-14*Math.cos(ph)-10,y=dy-178-D.mo*Math.cos(ph)-14*Math.sin(ph);U.hub.position.y=y+24;const l=Math.hypot(r-22,24);for(const q of U.ma){q.p.rotation.z=-Math.atan2(24,r-22);const i=Math.min(150,l*.62);q.b.scale.x=i;q.b.position.x=i/2;q.s.scale.x=l-20;q.s.position.x=l/2+4;q.n.position.x=i-14;q.e.position.x=l}}}});k.screens.at(-1)({});
 return root;
};
