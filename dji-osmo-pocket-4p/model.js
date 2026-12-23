/* DJI Osmo Pocket 4P, 3D model. Scale: 0.08 units per mm.
 Overall size 159.5 x 63.3 x 33.5 mm (shop specification, see sources). 159.5 mm is reached with the gimbal turned a quarter.
 Front from the square-on line drawing on p. 10 (1.51 mm per drawing unit). Depth and back from the two angled drawings on p. 7,
 whose viewing angles were computed: the same points come out of both within about 1 mm. The body matches the Osmo Pocket 4 (the
 handles are the same product), 1.8 % larger in this drawing. Colors and lens texts from DJI's product photo.
 y = 0 is the underside of the body, x = 0 its middle, +z the touchscreen side. All numbers below are mm. */
const POCKET4P=(k)=>{
const T=k.T,S=.08,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#222325',.62),MOTOR=q3('#121314',.6),DARK=q3('#131313',.7),GRIP=q3('#201f20',.85),RIB=q3('#2c2b2d',.8),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),SOFT=q3('#19191a',.88),KEY=q3('#28292b',.7),PLATE=q3('#4b4c4e',.5),LINE=q3('#0a0a0b',.9,{envMapIntensity:.2}),HANDLE=q3('#1f1f21',.75),ORANGE=q3('#c4202c',.8,{envMapIntensity:.2});
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||56}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S);
/* smooth skin through rings of [x,y,z] points */
const skin=(rings,m,open)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 if(!open)for(const [r,f] of [[0,1],[rings.length-1,0]]){const o=v.length/3;let cx=0,cy=0,cz=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;cz+=p[2]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,cz*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+(i+1)%n,o+i):ix.push(o+n,o+i,o+(i+1)%n)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
/* cross-section: half width, front z, back z, front and back corner radius */
const sec=(y,w,zf,zb,rf,rb)=>{const p=[],q=(cx,cz,r,a)=>{for(let i=0;i<=10;i++){const t=(a+i*9)*rad;p.push([cx+Math.cos(t)*r,y,cz+Math.sin(t)*r])}};rf=Math.min(rf,w);rb=Math.min(rb,w);q(w-rf,zf-rf,rf,0);q(-w+rf,zf-rf,rf,90);q(-w+rb,zb+rb,rb,180);q(w-rb,zb+rb,rb,270);return p};
const mix=(a,b,t)=>a+(b-a)*t,sm=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
const W=16.5,ZB=-16.75,RB=8.5;
/* front face: thumb area slopes in just below the touchscreen */
const zf=y=>y<31?12.3:y<36?mix(12.3,10.7,sm((y-31)/5)):y<39?mix(10.7,10,sm((y-36)/3)):10;
const px=[[16.5,80],[16.32,84],[15.65,88.2],[14.9,90.5],[13.7,92.5],[12.4,94],[11.65,95],[11.25,96.3]];
const half=y=>{if(y<8.2)return W-8.2+Math.sqrt(8.2**2-(8.2-y)**2);if(y<=px[0][1])return W;for(let i=1;i<px.length;i++)if(y<=px[i][1])return mix(px[i-1][0],px[i][0],(y-px[i-1][1])/(px[i][1]-px[i-1][1]));return px.at(-1)[0]};
const top0=83.6,top1=96.3,zPan=-3;
const base=G(k.scene,0,-66,0),root=G(base);root.scale.set(1.018,1.018,1);
{const ys=[0,.15,.5,1,1.7,2.6,3.6,4.8,6.2,8.2,14,20,28,31,32,33,34,35,36,37,38,39,40,60,80,82,83.6,85.6,87,88.2,89.4,90.5,91.5,92.5,93.3,94,94.6,95,95.7,96.3],R=ys.map(y=>{const w=half(y),t=sm((y-top0)/(top1-top0)),e=y<3?3-Math.sqrt(9-(3-y)**2):0,f=y<5?5-Math.sqrt(25-(5-y)**2):0;return sec(y,w,mix(zf(y)-e,zPan+w,t),mix(ZB+f,zPan-w,t),mix(2.6,w,t),mix(Math.min(RB,w-.2),w,t))});root.add(skin(R,BODY))}
/* seam around the shoulder */
for(const s of [-1,1]){const l=box(.12,.14,17,LINE);put(root,l,s*(W-.12),83.6,-1.5)}
/* -- ribbed grip that follows the rounded back -- */
const ribs=(p,w,y0,y1,rc,zb,skip)=>{const z=(x,o)=>{const a=Math.abs(x)-(W-RB);return a<=0?zb-o:zb+RB-Math.sqrt(Math.max(0,(RB+o)**2-a*a))},inside=(x,y)=>{const ax=Math.abs(x)-(w-rc),ay=Math.max(y0+rc-y,y-y1+rc);return Math.abs(x)<=w&&y>=y0&&y<=y1&&!(ax>0&&ay>0&&ax*ax+ay*ay>rc*rc)&&!(skip&&skip(x,y))};
 const v=[],ix=[],quad=(a,b,c,d)=>{const o=v.length/3;for(const q of [a,b,c,d])v.push(q[0]*S,q[1]*S,q[2]*S);ix.push(o,o+1,o+2,o,o+2,o+3)};
 const bg=[],n=24,rows=[];for(let i=0;i<=8;i++)rows.push(y0+rc*(1-Math.cos(i*11.25*rad)));for(let i=1;i<12;i++)rows.push(mix(y0+rc,y1-rc,i/12));for(let i=8;i>=0;i--)rows.push(y1-rc*(1-Math.cos(i*11.25*rad)));
 const wid=y=>{const d=Math.max(y0+rc-y,y-y1+rc);return d<=0?w:w-rc+Math.sqrt(Math.max(0,rc*rc-d*d))};
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const X=(q,y)=>wid(y)*(2*q/n-1),[a,b]=[rows[j],rows[j+1]];bg.push([[X(i,a),a],[X(i+1,a),a],[X(i+1,b),b],[X(i,b),b]])}
bg.forEach(c=>quad(...c.map(q=>[q[0],q[1],z(q[0],.05)])));const mk=m=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 const g=new T.Group;g.add(mk(GRIP));v.length=0;ix.length=0;
 /* seen from behind the grooves rise to the right, so they rise towards -x. Slope and distance from the square back view on p. 16 */
 const pitch=5.4,hw=2.4,lo=x=>{const d=Math.abs(x)-(w-rc);return d<=0?0:rc-Math.sqrt(Math.max(0,rc*rc-d*d))};
 for(let c=y0-w;c<y1+w;c+=pitch)for(let x=-w;x<w-1e-6;x+=w/40){const x2=x+w/40,at=(x,s)=>Math.max(y0+lo(x),Math.min(y1-lo(x),c-x+s*hw)),a=[at(x,-1),at(x,1)],b=[at(x2,-1),at(x2,1)];if(a[1]-a[0]<.02&&b[1]-b[0]<.02)continue;
  const parts=skip&&Math.abs((x+x2)/2)<skip[1]?[[-1e3,skip[0]-skip[2]],[skip[0]+skip[2],1e3]]:[[-1e3,1e3]];
  for(const [l,h] of parts){const q=v=>Math.max(l,Math.min(h,v)),A=a.map(q),B=b.map(q);if(A[1]-A[0]<.01&&B[1]-B[0]<.01)continue;const f=(x,y,o)=>[x,y,z(x,o)];quad(f(x,A[0],.42),f(x2,B[0],.42),f(x2,B[1],.42),f(x,A[1],.42));quad(f(x,A[0],.05),f(x2,B[0],.05),f(x2,B[0],.42),f(x,A[0],.42));quad(f(x,A[1],.05),f(x2,B[1],.05),f(x2,B[1],.42),f(x,A[1],.42))}}
 g.add(mk(RIB));p.add(g);return g};
ribs(root,13.6,2.2,88.6,5,ZB,[82,1.3,2.1]);
/* -- lower front: plate with a bay around the joystick (p. 9, 10) -- */
{const J=[-8.54,28.76],shape=(g,R)=>{const p=[],arc=(x,y,r,a,b)=>{for(let i=0;i<=12;i++){const t=(a+(b-a)*i/12)*rad;p.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}},x1=12.12+g,y0=4.42-g,y1=32.76+g,x0=-12.13-g,rc=4.6+g*.5;
 arc(x1-rc,y1-rc,rc,0,90);arc(2,y1-2,2,90,175);const a0=Math.atan2(29.6-J[1],R)/rad;for(let i=0;i<=24;i++){const t=(a0-(94+a0)*i/24)*rad;p.push([J[0]+Math.cos(t)*R,J[1]+Math.sin(t)*R])}arc(x0+2,J[1]-R-2.1,2,75,180);arc(x0+rc,y0+rc,rc,180,270);arc(x1-rc,y0+rc,rc,270,360);return p};
 put(root,plate(shape(0,8.3),.45,SOFT,.12),0,0,12);
 const q=shape(.98,7.3);q.push(q[0]);const c=k.cable(q.map(([x,y])=>[x*S,y*S,((y>31?mix(12.3,zf(y),1):12.3)-(y<4?.1:0))*S]),.09*S,'#0f1011');root.add(c)
 const o=k.text('OSMO',{h:3.3*S,color:'#17181a'});put(root,o,0,9.2,12.48)}

/* -- pad behind the touchscreen, with the zoom and custom buttons (p. 7) -- */
{const g=G(root,0,0,10);put(g,rbox(31.6,50.4,.75,4.8,BODY,.15),0,64.9,0);put(g,k.frame(29.4*S,48.4*S,.14*S,.1*S,4*S,LINE),0,65,.7);
 const key=(id,x)=>{const q=G(g,x,48.5,.75);q.add(ring(5.2,3.95,.12,LINE));q.add(ring(5.1,3.95,.2,BODY));q.add(cyl(3.95,.06,LINE));const b=cyl(3.8,.6,KEY,{top:3.65});q.add(b);k.part(id,q,{zoom:6});return q};
 {const q=key('zoom',-7.2),z=G(q,0,0,.62);put(z,ring(1.75,1.35,.05,PLATE),0,.15);z.add(box(1.9,.4,.06,PLATE));z.children[1].position.y=.15*S;put(z,box(.4,1.9,.06,PLATE),0,.15);const t=box(1,.42,.06,PLATE);t.rotation.z=-45*rad;put(z,t,1.5,-1.35)}
 {const q=key('custom',7.2),p=[];for(let i=0;i<=20;i++){const t=(48+i*13.2)*rad;p.push([Math.cos(t)*1.6*S,Math.sin(t)*1.6*S,.66*S])}q.add(k.cable(p,.2*S,'#6d6e70'))}}
/* -- touchscreen: turns 90 degrees on an off-centre pivot -- */
const PV=[3.2,68.8],disp=G(root,PV[0],PV[1],0),dg=G(disp,-PV[0],-PV[1],0);let drawn={};
{const g=new T.Group;dg.add(g);put(g,rbox(31.3,51.2,5.6,4.4,BODY,.5),.06,65.05,11);
 put(g,rbox(27.1,47,.35,2.3,GLOSS,.1),.06,65,16.45);
 put(g,k.screen(24*S,42.2*S,560,(c,w,h,s)=>draw(c,w,h,s)),.06,64.6,16.82);
 k.part('screen',g,{zoom:11})}
/* -- controls under the screen -- */
{const g=G(root,-8.3,36.75,10.45);const l=cyl(.8,.35,k.mat('#35d05a',{emissive:'#0a5c20',roughness:.3}),{seg:24});l.scale.x=1.12;l.userData.led=1;g.add(l);const r=ring(1.05,.85,.25,LINE);g.add(r);g.rotation.x=-.12;k.part('led',g,{zoom:5});g.traverse(m=>{if(m.userData.led)drawn.led=m})}
{const g=G(root,0,36.6,10.35);g.rotation.x=-.12;g.add(rbox(9.8,2.8,.45,1.1,DARK,.1));put(g,rbox(9,1.96,.1,.6,HOLE,0),0,0,.42);for(let i=-4;i<=4;i++)put(g,box(.16,2,.14,RIB),i*.98,0,.45);for(const y of [-.35,.35])put(g,box(8.8,.14,.14,RIB),0,y,.45);k.part('speaker',g,{zoom:5})}
{const g=G(root,-8.54,28.76,11.7);g.add(cyl(6.13,.75,LINE));g.add(ring(6.13,4.75,.95,BODY));const st=G(g,0,0,.5);st.add(cyl(4.55,.7,DARK));put(st,cyl(4.55,1.5,DARK,{top:3.6}),0,0,.7);put(st,cyl(3.47,.3,DARK,{top:3.3}),0,0,2.1);
 for(const r of [45,-45])for(let i=-4;i<=4;i++){const o=i*.66,L=2*Math.sqrt(2.95**2-o*o),b=box(L,.2,.14,RIB);b.rotation.z=r*rad;put(st,b,-Math.sin(r*rad)*o,Math.cos(r*rad)*o,2.42)}k.part('joystick',g,{zoom:6})}
{const g=G(root,6.82,27.4,12.4);g.add(ring(3.95,3.5,.18,SOFT));g.add(cyl(3.5,.12,HOLE));const b=cyl(3.1,.95,DARK,{top:2.95});put(g,b,0,0,.08);put(g,ring(2.36,1.95,.07,ORANGE),0,0,1);k.part('shutter',g,{zoom:6})}
/* -- sides, bottom, back -- */
const slotL=G(root,-W,17.4,9.35);slotL.rotation.y=-Math.PI/2;{const g=new T.Group;slotL.add(g);/* door with a tab at the back, p. 7 */const o=(e,d,m)=>{const x0=-3.55-e,x1=3.55+e,t=-5.4-e,h=7.95+e,q=4.35+e;return plate([[x0+.8,-h],[x1-.8,-h],[x1,-h+.8],[x1,h-.8],[x1-.8,h],[x0+.8,h],[x0,h-.8],[x0,q],[t+.5,q],[t,q-.5],[t,-q+.5],[t+.5,-q],[x0,-q],[x0,-h+.8]],d,m,0)};put(g,o(.18,.12,LINE),0,0,-.04);put(g,o(0,.18,BODY),0,0,0);k.part('sd',g,{zoom:6})}
const mic=(p,x,y,z,ry)=>{const g=G(p,x,y,z);g.rotation.y=ry;const q=new T.Group;g.add(q);q.add(rbox(1,2.1,.12,.5,LINE,.02));put(q,rbox(.62,1.7,.06,.31,HOLE,0),0,0,.11);k.part('mic',q,{zoom:7})};
mic(root,W-.12,81.7,8.8,Math.PI/2);mic(root,-W+.12,81.7,8.8,-Math.PI/2);{const g=G(root,0,82,ZB-.1);g.rotation.y=Math.PI;put(g,rbox(2.4,3.8,.3,1,GRIP,.05));mic(g,0,0,.3,0)}
for(const s of [-1,1]){const g=G(root,s*(W-8.2+8.2*Math.SQRT1_2+.02),8.2-8.2*Math.SQRT1_2,-2.6);g.rotation.set(0,s*Math.PI/2,0);const h=new T.Group;h.rotation.x=45*rad;g.add(h);const q=new T.Group;h.add(q);q.add(rbox(10.4,2.6,.14,.3,LINE,0));put(q,rbox(9.6,1.9,.08,.2,HOLE,0),0,0,.12);put(q,box(9,.5,.1,METAL),0,-.6,.16);k.part(s<0?'qr1':'qr2',q,{zoom:6})}
{const g=G(root,W-.62,12.6,10.2);g.rotation.y=Math.PI/2-.35;const q=new T.Group;g.add(q);put(q,rbox(2.6,10,.4,.9,DARK,.04));for(const y of [2.6,-2.6])put(q,rbox(1.7,4.1,.08,.6,HOLE,0),0,y,.39);k.part('lanyard',q,{zoom:6})}
const usbc=(p,id,x,y,z,rx,ry=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');const q=new T.Group;g.add(q);q.add(k.frame(9.2*S,3.5*S,.3*S,.3*S,1.75*S,METAL));q.add(rbox(8.6,2.9,.1,1.4,HOLE,0));put(q,box(6.6,.7,.25,DARK),0,0,.05);k.part(id,q,{zoom:6});return q};
usbc(root,'usb',0,.02,-2.6,Math.PI/2);
/* -- gimbal: pan, roll, tilt. Local +z is where the camera looks -- */
const pan=G(base,0,98,zPan),RY=37.1;
{const g=new T.Group;pan.add(g);const a=new T.Group;a.rotation.x=-Math.PI/2;g.add(a);a.add(cyl(11.5,6.5,MOTOR));put(a,cyl(11.5,2.1,MOTOR,{top:9.36}),0,0,6.5);put(a,cyl(11,.25,LINE),0,0,-.2);k.part('pan',g,{zoom:8})}
{/* arm from the pan motor to the roll motor, side view in z and y */
 const h=G(pan);h.rotation.y=-Math.PI/2;put(h,plate([[-7,.2],[-10.4,.2],[-12.3,2],[-34.4,23.6],[-34.6,24.8],[-34.6,26.4],[-32.2,28.8],[-24.7,28.8],[-24.7,24.9],[-24,22.6],[-13.4,11.4],[-11.4,9.6],[-7,8]],13.4,MOTOR,.5),0,0,-6.7);
 put(h,plate([[-13,11.4],[-23.6,22.6],[-24.2,22.6],[-13.6,11.4]],12.2,GLOSS,.05),0,0,-6.1)}
{const g=G(pan,0,RY,0),m=new T.Group;g.add(m);m.rotation.y=Math.PI;put(m,cyl(12.4,7.9,BODY),0,0,24.6);put(m,cyl(12.4,2.5,BODY,{top:10.3}),0,0,32.5);put(m,cyl(9.9,.12,SOFT),0,0,34.95);put(m,ring(12.5,12,.16,LINE),0,0,24.5);
 {const c=G(m,-.45,3.9,35.1);c.rotation.z=.06;const q=new T.Group;c.add(q);q.add(rbox(8.4,3,.1,1.4,LINE,0));for(let i=0;i<4;i++)put(q,cyl(.78,.1,METAL,{seg:24}),(i-1.5)*1.95,0,.09);k.part('contacts',q,{zoom:5})}k.part('roll',m,{zoom:8,n:[0,0,-1]})}
const roll=G(pan,0,RY,0);
{/* yoke: back beam seen from above, and two side arms that widen towards the tilt motors */
 const y=plate([[-23.8,11.9],[-12.6,23.8],[12.6,23.8],[23.8,11.9],[17.7,9.6],[9.5,17.4],[-9.5,17.4],[-17.7,9.6]],16,BODY,1),h=G(roll);h.rotation.x=-Math.PI/2;put(h,y,0,0,-8);const b=G(roll);b.rotation.y=Math.PI;put(b,cyl(11.4,3.4,BODY,{top:12.2}),0,0,17.6);put(b,cyl(12.2,3.4,BODY),0,0,21);
 for(const s of [-1,1]){const h=G(roll,s<0?-23.9:17.7);h.rotation.y=Math.PI/2;const up=[[12.2,7.6],[6,8],[2,8.8],[-1,10],[-3.6,10.8],[-8,10.8]];put(h,plate([...up.map(([z,y])=>[z,y]),...up.map(([z,y])=>[z,-y]).reverse()].reverse(),6.2,BODY,.5));
  for(const e of [1])put(roll,box(.12,15.9,.14,LINE),s*23.88,0,-6)}}
const ax=G(roll,0,0,11.33);
for(const s of [-1,1]){const g=G(ax);g.rotation.y=s*Math.PI/2;const q=new T.Group;g.add(q);put(q,cyl(10.87,5.6,MOTOR),0,0,16.7);put(q,cyl(10.87,2.05,MOTOR,{top:9.75}),0,0,22.3);put(q,cyl(9.4,.1,SOFT),0,0,24.28);put(q,ring(10.95,10.5,.12,LINE),0,0,16.5);if(s>0)k.part('tilt',q,{zoom:9,az:-.5})}
const cam=G(ax),head=new T.Group;cam.add(head);
const rr=(w,h,r,n=2.35)=>{/* rounded rectangle with soft corners, 25 points per corner */const p=[];[[1,1],[-1,1],[-1,-1],[1,-1]].forEach(([a,b],q)=>{for(let i=0;i<=24;i++){const t=(a*b>0?i:24-i)/24*Math.PI/2;p.push([a*(w-r+Math.cos(t)**(2/n)*r),b*(h-r+Math.sin(t)**(2/n)*r)])}});return p};
const CY=-2;
{const sect=(w,h,r,z)=>rr(w,h,r).map(([x,y])=>[x,y+CY,z]),R=[];
 for(let i=0;i<=8;i++){const t=i*11.25*rad,c=1-Math.sin(t),z=-18.3+10*(1-Math.cos(t));R.push(sect(16.3-10*c,23.4-10*c,Math.max(6.2,10.5-4.3*c),z))}
 R.push(sect(16.3,23.4,10.5,-4),sect(16.3,23.4,10.5,2.4));head.add(skin(R,BODY));
 const F=[[16.25,23.35,2.4],[16.1,23.2,5],[15.75,22.8,8],[15.3,22.3,10.6]];head.add(skin(F.map(([w,h,z])=>sect(w,h,10.5,z)),BODY));head.add(k.cable(sect(16.33,23.43,10.5,2.4).concat([sect(16.33,23.43,10.5,2.4)[0]]).map(p=>p.map(v=>v*S)),.05*S,'#070708'))}
/* front plate with the two lens windows: the protective lens, or the wide-angle lens (p. 14) */
const WIN=[[11.9,9,6.6,0,7.15,6.05,4.6],[11.9,10.6,6.8,0,7.95,6.5,4.9]];
const face=(wide)=>{const g=new T.Group,sh=k.shape(rr(15.2,22.2,10.2).map(([x,y])=>[x*S,(y+CY)*S]));
 WIN.forEach(([w,h,R],i)=>sh.holes.push(new T.Path(rr(w,h,R).map(([x,y])=>new T.Vector2(x*S,(y+YC[i])*S)))));
 put(g,k.ext(sh,3.4*S,wide?SOFT:FRONT,.5*S),0,0,10.7);
 WIN.forEach(([w,h,R,,gw,gh,gr],i)=>{const out=!!(wide&&i),z1=out?17:13.9,z0=12.5,A=rr(w,h,R),B=rr(gw,gh,gr).map(([x,y])=>[x,y-(i?0:.5)]);
  if(out){g.add(skin([A.map(([x,y])=>[x,y+YC[i],10.8]),A.map(([x,y])=>[x,y+YC[i],16.4]),A.map(([x,y])=>[x*.97,y*.97+YC[i],17]),A.map(([x,y])=>[x*.9,y*.88+YC[i],17]),B.map(([x,y])=>[x*1.1,y*1.1+YC[i],15.2]),B.map(([x,y])=>[x,y+YC[i],14.6])],SOFT,1))}
  else g.add(skin([A.map(([x,y])=>[x,y+YC[i],13.9]),B.map(([x,y])=>[x*1.04,y*1.04+YC[i],12.75]),B.map(([x,y])=>[x,y+YC[i],z0])],wide?SOFT:BEZEL,1));
  const zg=out?14.7:12.55;put(g,plate(B.map(([x,y])=>[x,y+YC[i]]),.12,GLOSS,0),0,0,zg);
  put(g,ring(i?4.9:4.6,i?3.6:3.3,.1,q3('#1d1f20',.35)),0,YC[i],zg+.1);put(g,ring(i?3.5:3.2,i?2.2:2.1,.12,q3('#2c2e2f',.3)),0,YC[i],zg+.1);
  const d=k.mesh(new T.SphereGeometry(3.4*S,36,14,0,Math.PI*2,0,.62),k.mat(i?'#1a2220':'#22443a',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;put(g,d,0,YC[i],zg-2.6)});return g};
const YC=[9.8,-12.1],FRONT=q3('#17181a',.55),BEZEL=q3('#3a3c3e',.55);
{/* tele (3X) above, wide (1-INCH) below */
 const std=face(0);head.add(std);for(const [t,y,h] of [['3X',YC[0]-7.35,1.35],['1-INCH',YC[1]-8.35,1.35]]){const o=k.text(t,{h:h*S,color:'#d6d8d9'});put(std,o,0,y,13.62)}
 const g=G(cam),w=face(1);g.add(w);for(const [t,x,a] of [['15MM',-9.85,-90],['0.75X',9.85,-90]]){const o=k.text(t,{h:1.25*S,color:'#d6d8d9'});o.rotation.z=a*rad;put(w,o,x,YC[1],17.06)}k.extra('wide',g);k.extra('wide',std,true);k.part('wide',w,{zoom:9,az:0});
 const lens=(id,i,h)=>{const q=G(std,0,YC[i],12.5);q.add(k.mesh(new T.PlaneGeometry(23*S,h*S),k.mat('#000',{transparent:true,opacity:0,depthWrite:false})));k.part(id,q,{zoom:8,az:0})};lens('tele',0,18);lens('widecam',1,20.5)}
{/* cooling slots around the back */
 const zb=(x,y)=>{const a=Math.max(0,Math.abs(x)-6.3),b=Math.max(0,Math.abs(y)-13.4);return -8.3-Math.sqrt(Math.max(0,100-a*a-b*b))},strip=(x0,x1,h,o,m,c=0)=>{const n=Math.max(2,Math.ceil((x1-x0)/.5)),K=36,v=[],ix=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,d=Math.max(0,Math.abs(x)-(12-c)),e=c?c-Math.sqrt(Math.max(0,c*c-d*d)):0;for(let j=0;j<=K;j++){const y=(h-e)*(j/K*2-1);v.push(x*S,(y+CY)*S,(zb(x,y)-o)*S);if(i<n&&j<K){const a=i*(K+1)+j;ix.push(a,a+1,a+K+1,a+1,a+K+2,a+K+1)}}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const q=k.mesh(g,m);q.material=m.clone();q.material.side=T.DoubleSide;return q};
 head.add(strip(-12,12,18.4,.28,SOFT,4));for(let i=-3;i<=3;i++){const c=i*3.5;head.add(strip(c-1.15,c+1.15,Math.abs(i)==3?15.8:17.3,.4,HOLE))}}
 k.part('camera',head,{zoom:9,az:0});
/* -- Osmo FrameTap, the remote (p. 7, 25). Size from the DJI specs page of the Osmo Mobile 8P, which comes with the same remote: 53 x 37 x 19 mm with buttons. Front as in that manual, p. 15 -- */
{const g=G(base,64,0,6),q=new T.Group;put(g,q,0,26,0);const o=rr(17.15,25.95,4.6,2.2),se=(e,z)=>o.map(([x,y])=>[x*(1-e/17.15),y*(1-e/25.95),z]);q.add(skin([se(3,-6.75),se(1.2,-6.3),se(.3,-5.2),se(0,-3.6),se(0,4.6),se(.3,6),se(1.1,6.85)],BODY));
 put(q,rbox(32,35.9,.5,2.6,GLOSS,.12),0,6.96,6.7);const sc=k.screen(25.1*S,25.1*S,480,(c,w,h,s)=>{c.save();c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&!s.other)POCKET4P_UI[s.page==='rc'?'rc':'rlive'](c,w,h);c.restore()});put(q,sc,-.1,5.57,7.24);k.part('ft-screen',sc,{zoom:7});
 {const j=G(q,-8.8,-18.3,6.8);j.add(ring(6.7,5.7,.5,BODY));j.add(cyl(5.7,.12,LINE));put(j,cyl(3,2.4,DARK),0,0,0);put(j,cyl(4.9,2.6,DARK,{top:4.5}),0,0,2.1);for(const r of [45,-45])for(let i=-3;i<=3;i++){const o=i*1.1,L=2*Math.sqrt(4**2-o*o),b=box(L,.22,.14,RIB);b.rotation.z=r*rad;put(j,b,-Math.sin(r*rad)*o,Math.cos(r*rad)*o,4.7)}k.part('ft-joystick',j,{zoom:5})}
 {const j=G(q,8.8,-18.3,6.8);j.add(ring(6.2,5,.5,BODY));j.add(cyl(4.85,1,q3('#6a6c6e',.5),{top:4.7}));put(j,ring(3.35,2.75,.12,q3('#c81420',.7)),0,0,.98);k.part('ft-shutter',j,{zoom:5})}
 {const j=G(q,-17.1,-8.2,-.6);j.rotation.y=-Math.PI/2;const p=new T.Group;j.add(p);p.add(rbox(4.2,10.4,.35,2,LINE,.05));put(p,rbox(3.5,9.6,1.1,1.7,BODY,.3),0,0,.1);k.part('ft-function',p,{zoom:5,az:1.1})}
 k.part('frametap',q,{zoom:9});k.extra('frametap',g)}
/* -- handles (p. 9, 10): same section as the body, top hollowed to take it -- */
const handle=(id,H,led)=>{const g=G(root);const inn=new T.Group;g.add(inn);const ys=[],cr=8;for(let i=0;i<=8;i++)ys.push(-H+cr*(1-Math.cos(i*11.25*rad)));ys.push(-H/2,-2.6,-.9);
 const w=y=>{const d=y+H;return d<cr?W-.25-cr+Math.sqrt(Math.max(0,cr*cr-(cr-d)**2)):W-.25};
 inn.add(skin(ys.map(y=>{const e=y+H<3?3-Math.sqrt(Math.max(0,9-(3-y-H)**2)):0;return sec(y,Math.max(8,w(y)),12.3-e,ZB+e,2.8,Math.min(RB,Math.max(8,w(y))-.2))}),HANDLE));
 /* wings that close around the rounded bottom of the body */
 for(const s of [-1,1]){const p=[[7.6,-1.2],[W-.25,-1.2],[W-.25,2.1],[15.4,2.4]];for(let i=0;i<=8;i++){const a=(-32-i*6.8)*rad;p.push([W-8.2+Math.cos(a)*8.35,8.2+Math.sin(a)*8.35])}const o=plate(p.map(([x,y])=>[s*x,y]).slice()[s<0?'reverse':'slice'](),20,HANDLE,.2);put(inn,o,0,0,-9.6);
  const c=G(g,s*(W-.2),-3.2,-2.6);c.rotation.y=s*Math.PI/2;put(c,rbox(10.6,9.6,.3,1.2,SOFT,.1));put(c,rbox(8.4,8.6,.7,.8,DARK,.2),0,.7,0)}
 const plug=G(g,0,-1.4,-2.6);plug.rotation.x=-Math.PI/2;plug.add(rbox(8.2,2.4,5,1.2,METAL,.1));
 put(inn,rbox(25.2,H-5.3,.5,4.2,SOFT,.12),0,-H/2-.55,12);k.part(id,inn,{zoom:9});
 const r=G(g,0,-10,12.45);const q=new T.Group;r.add(q);q.add(k.frame(13*S,10*S,.3*S,.8*S,3*S,LINE));put(q,rbox(11.1,8.2,.8,2.1,DARK,.2));put(q,rbox(4.8,1,.12,.5,PLATE,.02),0,0,.78);k.part(id+'-release',q,{zoom:6});
 if(led){const l=G(g,0,-20.9,12.45);l.add(rbox(2.4,1.2,.15,.35,LINE,0));put(l,rbox(1.8,.7,.12,.2,k.mat('#35d05a',{emissive:'#0a5c20'}),0),0,0,.1);k.part(id+'-led',l,{zoom:5})}
 {const yu=led?-17.6:-24;ribs(g,13.6,-H+2.6,-3.4,4.6,ZB,[yu,6,3.1]);const u=G(g,0,yu,ZB-.05);u.rotation.y=Math.PI;u.add(rbox(12,6.2,.35,3,SOFT,.1));usbc(u,id+'-usb',0,0,.32,0)}
 const t=G(g,0,-H,-2.4);t.rotation.x=Math.PI/2;const th=new T.Group;t.add(th);th.add(ring(4.6,3.2,.2,METAL));th.add(cyl(3.2,.08,HOLE));for(let i=0;i<3;i++)put(th,ring(3.2,2.85-i*.12,.05,METAL),0,0,.05+i*.04);k.part(id+'-thread',th,{zoom:6});
 k.extra(id,g)};
handle('handle',36.2);handle('battery',64.8,1);

/* -- pose of the moving parts, and the touchscreen. Only what the manual draws is shown:
 the camera view (p. 20), the control center (p. 22) and the storage page (p. 33), both with the screen turned. -- */
function pose(s){const on=s.power!==false,turned=s.turned!==false,me=s.facing!=='away';
 disp.rotation.z=turned?-Math.PI/2:0;if(!drawn.ready)return;
 /* the manual does not draw how the gimbal rests when the camera is off, so it stays as it was */if(on)pan.rotation.y=me?0:Math.PI;
 if(drawn.led)drawn.led.material.color.set(!on?'#2a2d2f':s.rec?'#e0202a':'#35d05a').convertSRGBToLinear(),drawn.led.material.emissive.set(!on?'#000000':s.rec?'#5c0a0a':'#0a5c20')}
function draw(c,w,h,s){drawn.state=s;pose(s);c.save();c.fillStyle='#050606';c.fillRect(0,0,w,h);
 if(s.power!==false&&s.turned!==false&&!s.other){c.translate(0,h);c.rotate(-Math.PI/2);POCKET4P_UI[s.page&&s.page!=='rc'&&s.page!=='rlive'?s.page:'live'](c,h,w)}c.restore()}
drawn.ready=1;pose(drawn.state||{});
};
