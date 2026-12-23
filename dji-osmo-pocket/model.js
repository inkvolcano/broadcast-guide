/* DJI Osmo Pocket (first model, 2018), 3D model. Scale: 0.08 units per mm.
 Overall size from the manual: 121.9 x 36.9 x 28.6 mm.
 Front measured from the square-on drawings in DJI's Controller Wheel guide (p. 3) and the manual (p. 5).
 Depth from the angled drawing in the manual (p. 4), which is a true parallel view.
 y = 0 is the underside, x = 0 the middle of the body, +z the touchscreen side. All numbers below are mm. */
const POCKET1=(k)=>{
const T=k.T,S=.08,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources) */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#2b2c2d',.7),SOFT=q3('#252627',.88),DARK=q3('#1c1d1e',.7),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),GLASS=q3('#0b0c0c',.3,{envMapIntensity:.6}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),GOLD=k.mat('#c9a24e',{metalness:.8,roughness:.35}),LINE=q3('#101112',.9,{envMapIntensity:.2}),RIB=q3('#3d3e40',.75),RED=q3('#b3201c',.7,{envMapIntensity:.2});
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||56}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S);
/* smooth skin through rings of [x,y,z] points */
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,1],[rings.length-1,0]]){const o=v.length/3;let cx=0,cy=0,cz=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;cz+=p[2]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,cz*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+(i+1)%n,o+i):ix.push(o+n,o+i,o+(i+1)%n)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
/* cross-section: half width, front z, back z, front and back corner radius, and how far the curved back comes out in the middle */
const sec=(y,w,zf,zb,rf,rb,cu=0)=>{const p=[],q=(cx,cz,r,a)=>{for(let i=0;i<=10;i++){const t=(a+i*9)*rad;p.push([cx+Math.cos(t)*r,y,cz+Math.sin(t)*r])}};rf=Math.min(rf,w);rb=Math.min(rb,w);zb+=cu;q(w-rf,zf-rf,rf,0);q(-w+rf,zf-rf,rf,90);q(-w+rb,zb+rb,rb,180);const e=w-rb;for(let i=1;i<12;i++){const x=-e+2*e*i/12;p.push([x,y,zb-cu*(1-(x/Math.max(e,.01))**2)])}q(w-rb,zb+rb,rb,270);return p};
const mix=(a,b,t)=>a+(b-a)*t,sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};

const W=14.3,ZF=9.75,ZB=-11,ZP=-1.3,CU=.6;
const root=G(k.scene,0,-60.95,0);
const poly=(...a)=>{const p=[];for(const q of a){if(q.length==2)p.push(q);else{const [x,y,r,t0,t1]=q;for(let i=0;i<=10;i++){const t=(t0+(t1-t0)*i/10)*rad;p.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}}}return p};
const half=(d,r=6.3)=>d<r?W-r+Math.sqrt(r*r-(r-d)**2):W;
/* bottom end: half width, front and back run round towards the underside at y0 */
const low=(y,y0)=>{const d=y-y0,w=half(d),e=d<1.8?1.8-Math.sqrt(1.8**2-(1.8-d)**2):0,f=d<4?4-Math.sqrt(16-(4-d)**2):0;return sec(y,w,ZF-e,ZB+f,Math.min(2.2,w),Math.min(1.4,w),CU)};
const bott=y0=>[0,.12,.4,.8,1.3,1.9,2.6,3.4,4.3,5.3,6.3].map(d=>y0+d);
/* -- body in one piece -- */
const sh=[[14.3,79],[14.15,80.2],[13.8,81.5],[13.2,82.9],[12.3,84.4],[11.2,85.9],[10.4,87],[10.2,87.6]];
{const w=y=>{if(y<=79)return W;for(let i=1;i<sh.length;i++)if(y<=sh[i][1])return mix(sh[i-1][0],sh[i][0],(y-sh[i-1][1])/(sh[i][1]-sh[i-1][1]));return 10.2};
 const z=y=>sm((y-80.5)/6.7);
 root.add(skin([...bott(0).map(y=>low(y,0)),...[12,30,50,70,79,80.2,81,81.5,82.2,82.9,83.6,84.4,85.1,85.9,86.5,87,87.6].map(y=>{const t=z(y),h=w(y);return sec(y,h,mix(ZF,ZP+10,t),mix(ZB,ZP-10,t),mix(2.2,Math.min(h,9.8),t),mix(1.4,Math.min(h,9.8),t),CU*(1-t))})],BODY))}
/* seam of the top part, on both sides (photo and p. 4) */
for(const s of [-1,1])put(root,box(.1,.16,17,LINE),s*W,77.5,-.3);
const usbc=(p,id,x,y,z,rx,ry=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');const q=new T.Group;g.add(q);q.add(k.frame(10*S,3.6*S,.3*S,.3*S,1.8*S,LINE));q.add(k.frame(9.3*S,3*S,.22*S,.2*S,1.5*S,METAL));q.add(rbox(8.7,2.5,.1,1.25,HOLE,0));put(q,box(6.6,.7,.2,DARK),0,0,.05);k.part(id,q,{zoom:6});return q};
usbc(root,'usb',0,.02,4.75,Math.PI/2);
/* -- touchscreen -- */
let drawn={};
{const g=new T.Group;root.add(g);put(g,plate(poly([-12,54.4,1,180,270],[12,54.4,1,270,360],[7,78.4,6,0,90],[-7,78.4,6,90,180]),.45,GLASS,.12),0,0,ZF-.15);put(g,k.screen(20.9*S,17.5*S,560,(c,w,h,s)=>draw(c,w,h,s)),0,66.1,ZF+.33);k.part('screen',g,{zoom:9})}
/* -- universal port: recess, contacts, cover -- */
put(root,rbox(28.1,12.7,.2,.3,LINE,0),0,46.4,ZF-.1);
{const g=new T.Group;root.add(g);put(g,rbox(18,10.8,.25,.3,DARK,.04),-5.2,46.4,ZF);
 for(const x of [-10.1,-7.9,-3.1,-.8])for(const y of [48.2,44.4]){put(g,ring(.95,.5,.12,LINE),x,y,ZF+.22);put(g,cyl(.62,.2,GOLD,{seg:24}),x,y,ZF+.22)}
 put(g,k.frame(1.8*S,2*S,.35*S,.12*S,.5*S,RIB),-5.5,46.4,ZF+.24);put(g,rbox(1.1,1.3,.06,.3,HOLE,0),-5.5,46.4,ZF+.25);
 for(const y of [52,40.8])put(g,box(17.6,.3,.5,BODY),-5.3,y,ZF+.2);for(const y of [51.2,41.6])put(g,rbox(1.2,1.4,.6,.35,BODY,.1),3.6,y,ZF+.25);
 k.part('port',g,{zoom:7})}
put(root,rbox(7.5,10.9,.6,.4,BODY,.1),8.05,46.4,ZF-.1);
{const g=G(root,0,46.4,ZF);const o=new T.Group;g.add(o);put(o,rbox(16.9,11.2,.85,.5,SOFT,.12),-4.7,0,0);put(o,box(.16,10.7,.1,LINE),-11.9,0,.82);
 const p=[[-15.4,-5.2],[-15.6,-6.4],[-15,-7],[-14.3,-6.5],[-13.9,-5.6],[-12.6,-5.5],[-12.6,5.5],[-13.9,5.6],[-14.3,6.5],[-15,7],[-15.6,6.4],[-15.4,5.2]];put(o,plate(p,1.35,BODY,.12),0,0,-.1);
 const e=new T.Group;root.add(e);e.add(g);k.part('cover',o,{zoom:7});
 k.extra('open',e,true);k.extra('wheel',e,true)}
/* -- status LED, microphone, buttons on the lower panel -- */
put(root,plate(poly([-6.6,8.2,6.6,180,270],[5.9,8.2,6.6,270,360],[12.1,39,.5,0,90],[-12.8,39,.5,90,180]).map(([x,y])=>[x,y]),.35,SOFT,.1),0,0,ZF-.15);
{const g=G(root,-9.4,37.8,ZF+.2);g.add(rbox(2.8,1.5,.1,.5,LINE,0));const l=rbox(2.1,.8,.1,.25,k.mat('#35d05a',{emissive:'#0a5c20',roughness:.3}),0);put(g,l,0,0,.06);l.userData.led=1;k.part('led',g,{zoom:5});g.traverse(m=>{if(m.userData.led)drawn.led=m})}
{const g=G(root,-2.3,37.8,ZF+.2),q=new T.Group;g.add(q);q.add(rbox(1.9,1.4,.1,.5,LINE,.02));put(q,rbox(1.1,.7,.05,.3,HOLE,0),0,0,.09);k.part('mic',q,{zoom:6})}
{const g=G(root,-10,.32,6.15),q=new T.Group;g.rotation.set(Math.PI/2,-.33,0,'ZXY');g.rotation.order='ZXY';g.add(q);q.add(rbox(2.4,1,.1,.45,LINE,.02));put(q,rbox(1.7,.5,.05,.24,HOLE,0),0,0,.09);k.part('mic',q,{zoom:6,el:-.7})}
for(const [id,x] of [['shutter',-5.9],['fn',5.9]]){const g=G(root,x,31.7,ZF+.2);g.add(ring(4.5,3.75,.3,BODY));g.add(cyl(3.75,.06,LINE));const b=cyl(3.65,.7,SOFT,{top:3.5});g.add(b);if(id=='shutter')put(g,cyl(.9,.08,RED,{seg:32}),0,0,.71);k.part(id,g,{zoom:6})}
/* -- microSD slot on -x -- */
{const g=G(root,-W+.02,19,6.65);g.rotation.y=-Math.PI/2;const q=new T.Group;g.add(q);q.add(rbox(1.9,12.8,.1,.5,LINE,.02));put(q,rbox(.95,11.8,.06,.2,HOLE,0),-.15,0,.09);k.part('sd',q,{zoom:6})}
/* -- ventilation area: the neck around the pan motor -- */
{const g=G(root,0,87.4,ZP);g.rotation.x=-Math.PI/2;const q=new T.Group;g.add(q);q.add(ring(10.55,9.6,.4,LINE));put(q,ring(10.4,9.6,.75,BODY));k.part('heat',q,{zoom:7,el:.2,n:[0,-1,0]})}
/* -- gimbal: pan, roll, tilt. Local +z is where the camera looks -- */
const pan=G(root,0,88.2,ZP);
{const g=new T.Group;pan.add(g);const a=new T.Group;a.rotation.x=-Math.PI/2;g.add(a);a.add(cyl(9.95,4.5,BODY));put(a,cyl(9.95,2.3,BODY,{top:8.5}),0,0,4.5);put(a,cyl(8.1,1,BODY,{top:8}),0,0,6.8);put(a,ring(10,9.8,.14,LINE),0,0,4.4);k.part('pan',g,{zoom:8})}
const h2=G(pan);h2.rotation.y=-Math.PI/2;
{/* arm: (forward, up) from the side drawing, seen from the +x side; here the first number is -z */
 const p=[[-6.5,6.6],[-7.9,7.1],[-8.6,8.3],[-12.4,14.4],[-12.4,16],[-19.9,16],[-19.9,15.3],[-10.7,-.3],[-8.4,-.3],[-6.5,1]].map(([a,b])=>[a,b]);
 const o=plate(p.slice().reverse().map(([a,b])=>[a,b]),12.1,BODY,.4),h=G(pan);h.rotation.y=-Math.PI/2;put(h,o,0,0,-6.05)}
const RY=24.05;
{const g=G(pan,0,RY,0),m=new T.Group;g.add(m);m.rotation.y=Math.PI;put(m,cyl(9.25,6,BODY),0,.6,12.45);put(m,cyl(9.25,1.6,BODY,{top:8.2}),0,.6,18.45);put(m,cyl(7.8,.1,SOFT),0,.6,20.03);put(m,ring(9.3,9.1,.14,LINE),0,.6,12.4);k.part('roll',m,{zoom:8,n:[0,0,-1]})}
const roll=G(pan,0,RY,0);
const Z0=5.75; /* tilt axis in front of the pan axis */
{const b=G(roll);b.rotation.y=Math.PI;put(b,cyl(10,2.5,BODY),0,0,9.7);put(b,cyl(6.6,3,BODY,{top:10}),0,0,6.7);
 /* yoke from above: two arms from the roll motor to the tilt motors */
 const t=[[-9.6,-9],[-6.8,-12.8],[-3,-14.2],[5.75,-14.2],[5.75,-10.4],[-1.2,-10.4],[-4.4,-8.6],[-6,-5],[-6,5],[-4.4,8.6],[-1.2,10.4],[5.75,10.4],[5.75,14.2],[-3,14.2],[-6.8,12.8],[-9.6,9]].map(([z,x])=>[x,-z]);
 const h=G(roll);h.rotation.x=-Math.PI/2;put(h,plate(t.reverse(),12.6,BODY,.5),0,0,-6.3)}
const ax=G(roll,0,0,Z0);
for(const s of [-1,1]){const g=G(ax);g.rotation.y=s*Math.PI/2;const q=new T.Group;g.add(q);put(q,cyl(9.4,1.6,BODY),0,0,10.3);put(q,cyl(9.3,2,BODY,{top:9}),0,0,11.9);put(q,cyl(9,.35,BODY,{top:8.5}),0,0,13.9);put(q,cyl(8.2,.08,SOFT),0,0,14.22);put(q,ring(9.5,9.2,.12,LINE),0,0,11.8);if(s>0)k.part('tilt',q,{zoom:8,az:-.5})}
const cam=G(ax),head=new T.Group;cam.add(head);
{/* barrel: outline from the side drawing, (forward, up) */
 const up=[[10.4,7.3],[10.4,7.4],[9.2,8.1],[7.2,8.9],[5,9.55],[2.6,9.95]],pr=[...up,...Array.from({length:35},(_,i)=>{const t=(80+i*(200/34))*rad;return [Math.cos(t)*10.15,Math.sin(t)*10.15]}),...up.map(([a,b])=>[a,-b]).reverse()],n=pr.length;
 head.add(skin([[-10.1,.95],[-9.7,.985],[-9.2,1],[9.2,1],[9.7,.985],[10.1,.95]].map(([x,f])=>pr.map(([z,y])=>[x,y*f,z>0?z*(f<1?f*.985:1):z*f])),BODY));
 put(head,rbox(18,14.1,3.4,4.2,BODY,.35),0,0,7.7);put(head,k.frame(17.2*S,13.3*S,.3*S,.3*S,3.9*S,LINE),0,0,11);put(head,rbox(16.4,12.5,.12,3.4,GLOSS,.03),0,0,11.02);put(head,ring(3.3,2.6,.12,DARK),0,0,11.12);put(head,ring(1.9,1.5,.12,RIB),0,0,11.12);const d=k.mesh(new T.SphereGeometry(1.6*S,30,12,0,Math.PI*2,0,Math.PI/2),k.mat('#101a24',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;d.scale.y=.25;put(head,d,0,0,11.1);
 k.part('camera',head,{zoom:8,az:0})}
/* -- Controller Wheel in the universal port (its guide, p. 2 and 3) -- */
{const e=new T.Group;root.add(e);const o=new T.Group;e.add(o);const L=(i,rr)=>poly([-31.2+i+rr,39.5+i+rr,rr,180,270],[13.5-i-rr,39.5+i+rr,rr,270,360],[13.5-i-rr,53.4-i-rr,rr,0,90],[-14.4-i,53.4-i],[-14.4-i-rr,69.4-i-rr,rr,0,90],[-31.2+i+rr,69.4-i-rr,rr,90,180]);
 put(o,plate(L(0,3.6),3.9,BODY,.45),0,0,ZF+.1);put(o,plate(L(2,2.2),.25,SOFT,.08),0,0,ZF+3.9);put(o,rbox(16.4,29.4,8,3.6,BODY,.5),-22.9,54.45,ZF-7.8);
 {const g=G(e,-22.95,57.4,ZF+4.1),q=new T.Group;g.add(q);q.add(k.frame(5.4*S,16.8*S,.35*S,.4*S,1.6*S,LINE));q.add(rbox(4.5,16,.05,1.3,HOLE,0));const w=new T.Group;w.rotation.y=Math.PI/2;put(q,w,-1.6,0,-5.9);w.add(plate(poly([0,0,7.6,98,262]),3.2,DARK,.05));for(let i=18;i<47;i++){const a=i*Math.PI/32,b=box(.28,.34,3.2,RIB);b.rotation.z=a;put(w,b,Math.cos(a)*7.65,Math.sin(a)*7.65,1.6)}k.part('dial',q,{zoom:6})}
 {const g=G(e,-22.9,45.3,ZF+4.1),q=new T.Group;g.add(q);q.add(rbox(5.1,3.5,.12,1.7,LINE,.02));put(q,cyl(1.35,.8,RIB,{seg:32}),-.95,0,.1);k.part('axis',q,{zoom:6})}
 for(const [id,x] of [['wb1',-6.2],['wb2',5.55]]){const g=G(e,x,46.1,ZF+4.1),q=new T.Group;g.add(q);q.add(ring(4.4,3.85,.3,BODY));q.add(cyl(3.7,.7,DARK,{top:3.55}));k.part(id,q,{zoom:6})}
 k.extra('wheel',e);k.part('wheel',o,{zoom:8})}
/* -- pose and touchscreen. Only the live view is drawn in the manual -- */
function pose(s){const on=s.power!==false,me=s.facing!=='away';if(!drawn.ready)return;pan.rotation.y=me?0:Math.PI;
 if(drawn.led)drawn.led.material.color.set(!on?'#2a2d2f':s.rec?'#e0202a':'#35d05a').convertSRGBToLinear()}
function draw(c,w,h,s){drawn.state=s;pose(s);c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&!s.other)POCKET_UI.live(c,w,h)}
drawn.ready=1;pose(drawn.state||{});
};
