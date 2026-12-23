/* DJI Pocket 2, 3D model. Scale: 0.08 units per mm.
 Overall size from the manual: 124.7 x 38.1 x 30 mm.
 Shape measured from the square-on front drawing in DJI's Mini Control Stick guide (p. 3) and the square-on side drawing in the manual (p. 4);
 underside, tripod mount and handle from the angled drawings (manual p. 14 and 15, handle guide p. 2), with the known width and depth of the body.
 y = 0 is the underside of the base, x = 0 the middle of the body, +z the touchscreen side. All numbers below are mm. */
const POCKET2=(k)=>{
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

const W=14.35,ZF=11.35,ZB=-11.35,ZP=.5,CU=1.3;
const root=G(k.scene,0,-62.35,0);
const poly=(...a)=>{const p=[];for(const q of a){if(q.length==2)p.push(q);else{const [x,y,r,t0,t1]=q;for(let i=0;i<=10;i++){const t=(t0+(t1-t0)*i/10)*rad;p.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}}}return p};
const half=(d,r=6.3)=>d<r?W-r+Math.sqrt(r*r-(r-d)**2):W;
/* bottom end: half width, front and back run round towards the underside at y0 */
const low=(y,y0)=>{const d=y-y0,w=half(d),e=d<1.8?1.8-Math.sqrt(1.8**2-(1.8-d)**2):0,f=d<4?4-Math.sqrt(16-(4-d)**2):0;return sec(y,w,ZF-e,ZB+f,Math.min(2.2,w),Math.min(1.4,w),CU)};
const bott=y0=>[0,.12,.4,.8,1.3,1.9,2.6,3.4,4.3,5.3,6.3].map(d=>y0+d);
/* -- body, from the base seam up to the round neck under the pan motor -- */
const sh=[[14.35,81.2],[14.2,82.4],[13.8,83.9],[13.1,85.4],[12.2,86.8],[11.2,88],[10.4,88.9],[10.3,89.2]];
{const w=y=>{if(y<=81.2)return W;for(let i=1;i<sh.length;i++)if(y<=sh[i][1])return mix(sh[i-1][0],sh[i][0],(y-sh[i-1][1])/(sh[i][1]-sh[i-1][1]));return 10.3};
 const z=y=>mix(0,1,sm((y-84.8)/4.3));
 root.add(skin([10.3,10.5,30,50,70,79.6,81.2,82.4,83.2,83.9,84.7,85.4,86.1,86.8,87.4,88,88.5,88.9,89.2].map(y=>{const t=z(y),h=w(y);return sec(y,h,mix(ZF,ZP+10.1,t),mix(ZB,ZP-10.1,t),mix(2.2,Math.min(h,9.9),t),mix(1.4,Math.min(h,9.9),t),CU*(1-t))}),BODY))}
/* seam of the top part, on both sides */
for(const s of [-1,1])put(root,box(.1,.16,19.5,LINE),s*W,79.6,-.4);
/* line of the back panel (p. 4, side drawing) */
for(const s of [-1,1])put(root,box(.1,72,.16,LINE),s*(W-.08),47.5,-10);
/* -- detachable base -- */
const base=new T.Group;root.add(base);
{base.add(skin([...bott(0),8,9.9,10.1].map(y=>low(y,0)),BODY));put(base,plate(poly([-12.2,9.6],[-6.1,8.6,6.1,180,270],[6.1,8.6,6.1,270,360],[12.2,9.6]).filter((p,i,a)=>!i||p[0]!=a[i-1][0]||p[1]!=a[i-1][1]),.35,SOFT,.1),0,0,ZF-.12);k.part('base',base,{zoom:8,el:-.1})}
put(root,rbox(27.9,.3,22,.1,HOLE,0),0,10.2,-11);
const usbc=(p,id,x,y,z,rx,ry=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');const q=new T.Group;g.add(q);q.add(k.frame(10.2*S,3.7*S,.3*S,.3*S,1.85*S,LINE));q.add(k.frame(9.5*S,3.1*S,.22*S,.2*S,1.55*S,METAL));q.add(rbox(8.9,2.6,.1,1.3,HOLE,0));put(q,box(6.6,.7,.2,DARK),0,0,.05);k.part(id,q,{zoom:6});return q};
usbc(base,'usb',0,.02,5.4,Math.PI/2);
/* -- touchscreen -- */
let drawn={};
{const g=new T.Group;root.add(g);put(g,plate(poly([-11.9,55.4,1,180,270],[11.9,55.4,1,270,360],[6.7,78.4,6.2,0,90],[-6.7,78.4,6.2,90,180]),.45,GLASS,.12),0,0,ZF-.15);put(g,k.screen(20.8*S,19.4*S,560,(c,w,h,s)=>draw(c,w,h,s)),0,66.45,ZF+.33);k.part('screen',g,{zoom:9})}
/* -- universal port: recess, contacts, cover -- */
put(root,rbox(28.2,14.6,.2,.3,LINE,0),0,46.8,ZF-.1);
{const g=new T.Group;root.add(g);put(g,rbox(18,10.6,.25,.3,DARK,.04),-5.2,47.4,ZF);
 for(const x of [-10.2,-7.7,-2.5,0])for(const y of [49.4,45.4]){put(g,ring(.95,.5,.12,LINE),x,y,ZF+.22);put(g,cyl(.62,.2,GOLD,{seg:24}),x,y,ZF+.22)}
 put(g,k.frame(2.4*S,2.2*S,.35*S,.12*S,.5*S,RIB),-5.5,47.4,ZF+.24);put(g,rbox(1.7,1.5,.06,.3,HOLE,0),-5.5,47.4,ZF+.25);
 /* rails and stops beside the contacts */
 for(const y of [52.9,41.8])put(g,box(17.6,.3,.5,BODY),-5.3,y,ZF+.2);for(const y of [52,42.7])put(g,rbox(1.3,1.3,.6,.35,BODY,.1),3.1,y,ZF+.25);
 k.part('port',g,{zoom:7})}
put(root,rbox(7.2,10.9,.6,.4,BODY,.1),8.2,47.4,ZF-.1);
{const g=G(root,0,47.4,ZF);const o=new T.Group;g.add(o);put(o,rbox(16.6,11.4,.85,.5,SOFT,.12),-4.9,0,0);put(o,box(.16,10.9,.1,LINE),-11.9,0,.82);
 /* raised grip at the open end, with its two ears */
 const p=[[-15.4,-5.2],[-15.6,-6.4],[-15,-7],[-14.3,-6.5],[-13.9,-5.6],[-12.6,-5.5],[-12.6,5.5],[-13.9,5.6],[-14.3,6.5],[-15,7],[-15.6,6.4],[-15.4,5.2]];put(o,plate(p,1.35,BODY,.12),0,0,-.1);
 const e=new T.Group;root.add(e);e.add(g);k.part('cover',o,{zoom:7});
 k.extra('open',root.children[0]&&e,true);k.extra('stick',e,true)}
/* -- status LED, microphone, buttons on the lower panel -- */
put(root,rbox(24.6,30.1,.35,.8,SOFT,.1),0,25.8,ZF-.15);
{const g=G(root,-9.4,38.75,ZF+.2);g.add(rbox(3.1,1.7,.1,.6,LINE,0));const l=rbox(2.3,.8,.1,.3,k.mat('#35d05a',{emissive:'#0a5c20',roughness:.3}),0);put(g,l,0,0,.06);l.userData.led=1;k.part('led',g,{zoom:5});g.traverse(m=>{if(m.userData.led)drawn.led=m})}
const mic=(p,x,y,z,ry,w,h)=>{const g=G(p,x,y,z);g.rotation.y=ry;const q=new T.Group;g.add(q);q.add(rbox(w,h,.1,.6,LINE,.02));put(q,rbox(w-.8,h-.8,.05,.3,HOLE,0),0,0,.09);k.part('mic',q,{zoom:7})};
mic(root,-2.3,38.75,ZF+.2,0,2.3,1.6);
for(const [id,x] of [['shutter',-5.9],['fn',5.75]]){const g=G(root,x,32.7,ZF+.2);g.add(ring(4.7,3.85,.3,BODY));g.add(cyl(3.85,.06,LINE));const b=cyl(3.75,.75,DARK,{top:3.55});g.add(b);if(id=='shutter')put(g,cyl(.95,.08,RED,{seg:32}),0,0,.76);k.part(id,g,{zoom:6})}
/* -- sides. Power button and lanyard hole on +x, card slot on -x -- */
mic(root,W,77.9,7.1,Math.PI/2,1.4,2.2);mic(root,-W,77.9,7.1,-Math.PI/2,1.4,2.2);
{const g=G(root,W-.02,59.25,3.75);g.rotation.y=Math.PI/2;const q=new T.Group;g.add(q);q.add(k.frame(7.6*S,9.6*S,.12*S,.25*S,2*S,LINE));q.add(rbox(7,9,.08,1.7,SOFT,0));put(q,rbox(5.7,8,.45,1.1,DARK,.12));k.part('power',q,{zoom:6})}
{const g=G(root,W-.02,15.3,8.45);g.rotation.y=Math.PI/2;const q=new T.Group;g.add(q);q.add(rbox(2.4,7.4,.1,.7,LINE,.02));for(const y of [1.9,-1.9])put(q,rbox(1.4,2.6,.06,.3,HOLE,0),0,y,.09);put(q,rbox(1.9,.9,.2,.2,BODY,.03),0,0,.06);k.part('lanyard',q,{zoom:6})}
{const g=G(root,-W+.02,19.7,8.2);g.rotation.y=-Math.PI/2;const q=new T.Group;g.add(q);q.add(rbox(1.9,12.4,.1,.5,LINE,.02));put(q,rbox(.95,11.4,.06,.2,HOLE,0),-.15,0,.09);k.part('sd',q,{zoom:6})}
{const g=G(root,0,79.9,ZB+.05);g.rotation.y=Math.PI;const q=new T.Group;g.add(q);put(q,k.ring(1.5*S,1.25*S,.08*S,LINE));/* position only: see "not confirmed" */k.part('mic',q,{zoom:7})}
/* -- heat dissipation area: the neck around the pan motor -- */
{const g=G(root,0,88.95,ZP);g.rotation.x=-Math.PI/2;const q=new T.Group;g.add(q);q.add(ring(10.65,9.6,.4,LINE));put(q,ring(10.5,9.6,.75,BODY));k.part('heat',q,{zoom:7,el:.2,n:[0,-1,0]})}
/* -- gimbal: pan, roll, tilt. Local +z is where the camera looks -- */
const pan=G(root,0,89.7,ZP);
{const g=new T.Group;pan.add(g);const a=new T.Group;a.rotation.x=-Math.PI/2;g.add(a);a.add(cyl(9.95,4.5,BODY));put(a,cyl(9.95,1.1,BODY,{top:9.7}),0,0,4.5);put(a,cyl(9.7,1.4,BODY,{top:8.3}),0,0,5.6);put(a,ring(10,9.8,.14,LINE),0,0,4.4);k.part('pan',g,{zoom:8})}
const h2=G(pan);h2.rotation.y=-Math.PI/2;
{/* arm: (forward, up) from the side drawing, seen from the +x side; here the first number is -z */
 const p=[[-6.5,6.6],[-7.9,7.1],[-8.6,8.3],[-12.4,14.9],[-12.4,16.5],[-19.7,16.5],[-19.7,15.8],[-10.7,-.3],[-8.4,-.3],[-6.5,1]].map(([a,b])=>[a,b]);
 const o=plate(p.slice().reverse().map(([a,b])=>[a,b]),12.1,BODY,.4),h=G(pan);h.rotation.y=-Math.PI/2;put(h,o,0,0,-6.05)}
const RY=25.1;
{const g=G(pan,0,RY,0),m=new T.Group;g.add(m);m.rotation.y=Math.PI;put(m,cyl(9.4,5.8,BODY),0,.7,12.45);put(m,cyl(9.4,1.6,BODY,{top:8.3}),0,.7,18.25);put(m,cyl(7.9,.1,SOFT),0,.7,19.83);put(m,ring(9.45,9.2,.14,LINE),0,.7,12.4);k.part('roll',m,{zoom:8,n:[0,0,-1]})}
const roll=G(pan,0,RY,0);
const Z0=7.5; /* tilt axis in front of the pan axis */
{const b=G(roll);b.rotation.y=Math.PI;put(b,cyl(10,2.5,BODY),0,0,9.7);put(b,cyl(6.6,3,BODY,{top:10}),0,0,6.7);
 /* yoke from above: two arms from the roll motor to the tilt motors */
 const t=[[-9.6,-9],[-6.8,-13.6],[-3,-15.1],[12-4.5,-15.1],[12-4.5,-10.9],[-1.2,-10.9],[-4.4,-8.6],[-6,-5],[-6,5],[-4.4,8.6],[-1.2,10.9],[7.5,10.9],[7.5,15.1],[-3,15.1],[-6.8,13.6],[-9.6,9]].map(([z,x])=>[x,-z]);
 const h=G(roll);h.rotation.x=-Math.PI/2;put(h,plate(t.reverse(),12.6,BODY,.5),0,0,-6.3)}
const ax=G(roll,0,0,Z0);
for(const s of [-1,1]){const g=G(ax);g.rotation.y=s*Math.PI/2;const q=new T.Group;g.add(q);put(q,cyl(9.5,1.9,BODY),0,0,10.5);put(q,cyl(9.4,2.4,BODY,{top:9.1}),0,0,12.4);put(q,cyl(9.1,.35,BODY,{top:8.6}),0,0,14.8);put(q,cyl(8.3,.08,SOFT),0,0,15.13);put(q,ring(9.6,9.3,.12,LINE),0,0,12.3);if(s>0)k.part('tilt',q,{zoom:8,az:-.5})}
const cam=G(ax),head=new T.Group;cam.add(head);
{/* barrel: outline from the side drawing, (forward, up) */
 const up=[[10.9,6.9],[10.9,7],[9.2,7.75],[7.2,8.6],[5,9.4],[2.6,9.85]],pr=[...up,...Array.from({length:35},(_,i)=>{const t=(80+i*(200/34))*rad;return [Math.cos(t)*10,Math.sin(t)*10]}),...up.map(([a,b])=>[a,-b]).reverse()],n=pr.length;
 head.add(skin([[-10.3,.95],[-9.9,.985],[-9.4,1],[9.4,1],[9.9,.985],[10.3,.95]].map(([x,f])=>pr.map(([z,y])=>[x,y*f,z>0?z*(f<1?f*.985:1):z*f])),BODY));
 put(head,rbox(17.4,13.4,3.4,4.2,GLASS,.35),0,0,8.6);put(head,k.frame(16.3*S,12.3*S,.35*S,.14*S,3.7*S,RED),0,0,11.92);put(head,rbox(14.4,10.4,.12,3,GLOSS,.03),0,0,11.92);put(head,k.frame(11.6*S,8.6*S,.35*S,.16*S,2.6*S,RIB),0,0,11.98);put(head,ring(3.4,2.5,.3,DARK),0,0,11.98);const d=k.mesh(new T.SphereGeometry(3.4*S,36,14,0,Math.PI*2,0,.8),k.mat('#0c1526',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;d.scale.y=.35;put(head,d,0,0,11.2);
 k.part('camera',head,{zoom:8,az:0})}
/* -- wide-angle lens (p. 16) -- */
{const g=new T.Group;cam.add(g);put(g,rbox(16.6,12.6,2.4,3.8,DARK,.2),0,0,12.1);put(g,rbox(18.6,15.4,3.4,3.6,SOFT,.5),0,0,14.4);put(g,k.frame(16*S,12.8*S,.3*S,.9*S,2.8*S,DARK),0,0,17.75);const d=k.mesh(new T.SphereGeometry(S,36,14,0,Math.PI*2,0,Math.PI/2),k.mat('#0a0b0d',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;d.scale.set(7,1,5.4);put(g,d,0,0,17.7);k.extra('wide',g);k.part('wide',g,{zoom:8,az:0})}
/* -- Mini Control Stick in the universal port -- */
{const e=new T.Group;root.add(e);const g=G(e,-1.25,47.4,ZF);const o=new T.Group;g.add(o);put(o,rbox(26.3,10.3,3.9,1.6,BODY,.35),0,0,0);put(o,rbox(12.4,12.9,1.1,1,BODY,.2),-4.6,0,0);put(o,rbox(23,7.2,.3,.6,SOFT,.08),0,0,3.75);
 const st=G(g,-6.35,0,3.95),q=new T.Group;st.add(q);q.add(cyl(4.4,.7,DARK,{top:4.2}));put(q,cyl(3.2,.8,DARK,{top:2.9}),0,0,.7);for(let i=0;i<4;i++)put(q,ring(2.75-i*.65,2.5-i*.65,.12,RIB),0,0,1.48);const w=G(g,6.75,0,3.95),v=new T.Group;w.add(v);v.add(ring(3.45,2.95,.3,BODY));v.add(cyl(2.85,.8,DARK,{top:2.7}));
 k.extra('stick',e);k.part('stick',o,{zoom:7});k.part('joy',q,{zoom:6});k.part('switch',v,{zoom:6})}
/* -- tripod mount (p. 14) and Do-It-All Handle (handle guide p. 2) replace the base -- */
const thread=(p,id,y,z)=>{const t=G(p,0,y,z);t.rotation.x=Math.PI/2;const th=new T.Group;t.add(th);th.add(ring(4.7,3.2,.2,METAL));th.add(cyl(3.2,.08,HOLE));for(let i=0;i<3;i++)put(th,ring(3.2,2.85-i*.12,.05,METAL),0,0,.05+i*.04);k.part(id,th,{zoom:6})};
const lower=(id,y0,pan0)=>{const e=new T.Group;root.add(e);const g=new T.Group;e.add(g);g.add(skin([...bott(y0),y0+(10-y0)/2,9.9,10.1].map(y=>low(y,y0)),BODY));put(g,plate(poly([-12.2,9.6],[-6.1,y0+8.6,6.1,180,270],[6.1,y0+8.6,6.1,270,360],[12.2,9.6]),.35,SOFT,.1),0,0,ZF-.12);k.extra(id,e);k.extra(id,base,true);k.part(id,g,{zoom:9});return e};
{const e=lower('mount',-8.1);const g=G(e,0,-8.05,5.6);g.rotation.x=Math.PI/2;const q=new T.Group;g.add(q);q.add(k.frame(13.6*S,8.6*S,.25*S,.4*S,1.4*S,LINE));q.add(rbox(12.6,7.6,.08,1,HOLE,0));k.part('mountusb',q,{zoom:6});thread(e,'mountthread',-8.1,-4.7)}
{const e=lower('handle',-40.8),F=ZF+.2;
 {const g=G(e,0,-3.2,F),q=new T.Group;g.add(q);q.add(k.frame(9*S,8.4*S,.2*S,.3*S,1.2*S,LINE));q.add(rbox(8.3,7.7,.06,.9,DARK,0));put(q,rbox(7.6,3,.6,.5,BODY,.12),0,.7,.03);k.part('hlock',q,{zoom:6})}
 {const g=G(e,0,-15.5,F);g.add(rbox(2.4,1.1,.12,.35,LINE,0));put(g,rbox(1.8,.6,.1,.2,k.mat('#35d05a',{emissive:'#0a5c20'}),0),0,0,.08);k.part('hled',g,{zoom:5})}
 {const g=G(e,0,-31,F);g.add(rbox(8.9,2.7,.12,.9,LINE,.02));for(let i=-4;i<=4;i++){const b=box(.35,2.3,.12,HOLE);b.rotation.z=-20*rad;put(g,b,i*.9,0,.14)}k.part('hspeaker',g,{zoom:6})}
 {const g=G(e,0,0,ZB);g.rotation.y=Math.PI;{const n=24,rows=24,v=[],ix=[],hw=y=>{const d=y+39.6;return d<6.2?12.2-6.2+Math.sqrt(Math.max(0,38.44-(6.2-d)**2)):12.2};for(let j=0;j<=rows;j++){for(let i=0;i<=n;i++){const x=hw(-39.6+40*Math.cos(j/rows*Math.PI/2))*(2*i/n-1);v.push(x*S,(-39.6+40*Math.cos(j/rows*Math.PI/2))*S,(-CU*(x/12.95)**2+.06)*S)}}for(let j=0;j<rows;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;ix.push(a,b,a+1,a+1,b,b+1)}const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.setIndex(ix);q.computeVertexNormals();g.add(k.mesh(q,SOFT))};const l=k.text('OSMO',{h:3.1*S,color:'#7d8182'});put(g,l,0,5.4,.06)}
 {const g=new T.Group;e.add(g);usbc(g,'husb',0,-29.8,ZB-.22,0,Math.PI)}
 {const g=G(e,-W+.02,-16.1,2.8);g.rotation.y=-Math.PI/2;const q=new T.Group;g.add(q);q.add(ring(3,2.3,.25,LINE));q.add(ring(2.35,1.75,.3,METAL));q.add(cyl(1.75,.05,HOLE));k.part('haudio',q,{zoom:6})}
 thread(e,'hthread',-40.8,0)}
/* -- pose and touchscreen. Only the live view is drawn in the manual -- */
function pose(s){const on=s.power!==false,me=s.facing!=='away';if(!drawn.ready)return;pan.rotation.y=me?0:Math.PI;
 if(drawn.led)drawn.led.material.color.set(!on?'#2a2d2f':s.rec?'#e0202a':'#35d05a').convertSRGBToLinear()}
function draw(c,w,h,s){drawn.state=s;pose(s);c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&!s.other)POCKET_UI.live(c,w,h)}
drawn.ready=1;pose(drawn.state||{});
};
