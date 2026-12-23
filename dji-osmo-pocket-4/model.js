/* DJI Osmo Pocket 4, 3D model. Scale: 0.08 units per mm.
 Overall size: 144.2 x 44.4 x 33.5 mm (DJI Store UAE product page), reached in the folded storage pose drawn on p. 15.
 Front measured from the square-on line drawings on p. 9 and 10 (1.37 mm per drawing unit, from the folded height), depth and sides
 from the angled drawings on p. 7, which were matched by computing their viewing angle. Colors from DJI's product photo.
 y = 0 is the underside of the body, x = 0 its middle, +z the touchscreen side. All numbers below are mm. */
const POCKET4=(k)=>{
const T=k.T,S=.08,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#222325',.62),MOTOR=q3('#121314',.6),DARK=q3('#131313',.7),GRIP=q3('#201f20',.85),RIB=q3('#2c2b2d',.8),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),SOFT=q3('#19191a',.88),KEY=q3('#28292b',.7),PLATE=q3('#4b4c4e',.5),LINE=q3('#0a0a0b',.9,{envMapIntensity:.2}),HANDLE=q3('#1f1f21',.75),ORANGE=q3('#d4590f',.8,{envMapIntensity:.2});
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||56}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S);
/* smooth skin through rings of [x,y,z] points */
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,1],[rings.length-1,0]]){const o=v.length/3;let cx=0,cy=0,cz=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;cz+=p[2]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,cz*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+(i+1)%n,o+i):ix.push(o+n,o+i,o+(i+1)%n)}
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
const root=G(k.scene,0,-66,0);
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
const PV=[3.2,67.6],disp=G(root,PV[0],PV[1],0),dg=G(disp,-PV[0],-PV[1],0);let drawn={};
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
const slotL=G(root,-W,17.85,7.2);slotL.rotation.y=-Math.PI/2;{const g=new T.Group;slotL.add(g);put(g,rbox(6.5,13.1,.12,1.2,LINE,0),0,0,-.04);put(g,rbox(6.1,12.7,.18,1.1,BODY,0),0,0,0);put(g,rbox(1.4,8,.14,.4,LINE,0),-3.7,0,-.02);put(g,rbox(1.6,10.8,.05,.2,LINE,0),.2,0,.16);put(g,rbox(1.1,10.4,.04,.2,DARK,0),.2,0,.2);k.part('sd',g,{zoom:6})}
const mic=(p,x,y,z,ry)=>{const g=G(p,x,y,z);g.rotation.y=ry;const q=new T.Group;g.add(q);q.add(rbox(1,2.1,.12,.5,LINE,.02));put(q,rbox(.62,1.7,.06,.31,HOLE,0),0,0,.11);k.part('mic',q,{zoom:7})};
mic(root,W-.12,81.7,8.8,Math.PI/2);mic(root,-W+.12,81.7,8.8,-Math.PI/2);{const g=G(root,0,82,ZB-.1);g.rotation.y=Math.PI;put(g,rbox(2.4,3.8,.3,1,GRIP,.05));mic(g,0,0,.3,0)}
for(const s of [-1,1]){const g=G(root,s*(W-8.2+8.2*Math.SQRT1_2+.02),8.2-8.2*Math.SQRT1_2,-2.6);g.rotation.set(0,s*Math.PI/2,0);const h=new T.Group;h.rotation.x=45*rad;g.add(h);const q=new T.Group;h.add(q);q.add(rbox(10.4,2.6,.14,.3,LINE,0));put(q,rbox(9.6,1.9,.08,.2,HOLE,0),0,0,.12);put(q,box(9,.5,.1,METAL),0,-.6,.16);k.part(s<0?'qr1':'qr2',q,{zoom:6})}
{const g=G(root,W-.62,12.6,10.2);g.rotation.y=Math.PI/2-.35;const q=new T.Group;g.add(q);put(q,rbox(2.6,10,.4,.9,DARK,.04));for(const y of [2.6,-2.6])put(q,rbox(1.7,4.1,.08,.6,HOLE,0),0,y,.39);k.part('lanyard',q,{zoom:6})}
const usbc=(p,id,x,y,z,rx,ry=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');const q=new T.Group;g.add(q);q.add(k.frame(9.2*S,3.5*S,.3*S,.3*S,1.75*S,METAL));q.add(rbox(8.6,2.9,.1,1.4,HOLE,0));put(q,box(6.6,.7,.25,DARK),0,0,.05);k.part(id,q,{zoom:6});return q};
usbc(root,'usb',0,.02,-2.6,Math.PI/2);
/* -- gimbal: pan, roll, tilt. Local +z is where the camera looks -- */
const pan=G(root,0,96.3,zPan),V=.97;
{const g=new T.Group;pan.add(g);const a=new T.Group;a.rotation.x=-Math.PI/2;g.add(a);a.add(cyl(11.1,5.8,MOTOR));put(a,cyl(11.1,2.6,MOTOR,{top:9.33}),0,0,5.8);put(a,cyl(10.6,.25,LINE),0,0,-.2);k.part('pan',g,{zoom:8})}
{/* the arm, a slanted plate from pan motor to roll motor */
 const Y=y=>(553-y)*.09167,B=b=>-b*.0891,pts=[[95,553],[116,553],[244,340],[244,228],[165,228],[163,362],[91,473]].map(([b,y])=>[B(b),Y(y)]);const o=plate(pts,13.4,MOTOR,.5);const h=G(pan);h.rotation.y=-Math.PI/2;put(h,o,0,0,-6.7);/* black front face, from the product photo */const fr=plate([[92,470],[164,362],[168,362],[96,470]].map(([b,y])=>[B(b)+.6,Y(y)]),12.2,GLOSS,.05);put(h,fr,0,0,-6.1)}
const RY=126.9-96.3;
{const g=G(pan,0,RY,0);const m=new T.Group;g.add(m);m.rotation.y=Math.PI;put(m,cyl(10.95,4.75,BODY),0,0,14.55);put(m,cyl(10.95,2.45,BODY,{top:9.4}),0,0,19.3);put(m,cyl(8.6,.15,SOFT,{top:8.5}),0,0,21.72);put(m,ring(10.3,9.8,.2,LINE),0,0,14.4);{const c=G(m,1,2.9,21.9);c.rotation.z=.1;const q=new T.Group;c.add(q);q.add(rbox(7,2.7,.1,1.3,LINE,0));for(let i=0;i<4;i++)put(q,cyl(.62,.1,METAL,{seg:24}),(i-1.5)*1.6,0,.09);k.part('contacts',q,{zoom:5})}k.part('roll',m,{zoom:8,n:[0,0,-1]})}
const roll=G(pan,0,RY,0);
{const P=(b,t)=>[t*.0915,b*.0891],o=[[11,-188],[102,-188],[159,-130],[159,130],[102,188],[11,188],[11,139],[48,139],[80,105],[80,-105],[48,-139],[11,-139]].map(q=>P(...q));/* U-shaped yoke, seen from above */
 const y=plate(o,14.2,BODY,.7),h=G(roll);h.rotation.x=-Math.PI/2;put(h,y,0,0,-7.1);const b=G(roll);b.rotation.y=Math.PI;put(b,cyl(11.2,2.6,BODY,{top:12}),0,0,7.1);put(b,cyl(12,4.5,BODY),0,0,9.7)}
const ax=G(roll,0,0,8.15);
for(const s of [-1,1]){const g=G(ax);g.rotation.y=s*Math.PI/2;const q=new T.Group;g.add(q);put(q,cyl(10.4,2.85,MOTOR),0,0,12.75);put(q,cyl(10.4,1.7,MOTOR,{top:9.78}),0,0,15.6);put(q,cyl(9.4,.1,SOFT),0,0,17.25);put(q,ring(10.5,10,.12,LINE),0,0,12.6);if(s>0)k.part('tilt',q,{zoom:8,az:-.5})}
const cam=G(ax),head=new T.Group;cam.add(head);
{/* barrel around the tilt axis, flat at the front */
 const pr=[[10.45,-12.44],[11.15,-12.1],[11.9,-11.3],[12.45,-10.2],[12.76,-8.85],[12.76,0],[12.76,8.85],[12.45,10.2],[11.9,11.3],[11.15,12.1],[10.45,12.44]];head.add(skin(pr.map(([r,x])=>Array.from({length:96},(_,i)=>{const t=i*3.75*rad;return [x,Math.cos(t)*r,Math.min(10.9,Math.sin(t)*r)]})),BODY));
 for(const x of [-8.85,8.85]){const r=new T.Mesh(new T.TorusGeometry(12.76*S,.06*S,6,72),LINE);r.rotation.y=Math.PI/2;put(head,r,x)}
 /* lens window */
 put(head,rbox(22.6,16.4,8.6,4.4,BODY,.5),0,0,3.2);put(head,rbox(21.6,15.54,.45,3.7,GLOSS,.12),0,0,11.55);put(head,k.frame(15.9*S,11.35*S,.1*S,.14*S,2.6*S,k.mat('#a08a68',{metalness:.6,roughness:.4})),0,0,11.97);put(head,rbox(15.6,11.05,.05,2.5,PLATE,0),0,0,11.97);put(head,ring(4.04,2.75,.3,q3('#4a4b4d',.45)),0,0,12);const d=k.mesh(new T.SphereGeometry(4*S,36,14,0,Math.PI*2,0,.74),k.mat('#141718',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;put(head,d,0,0,8.35);
 /* cooling slots at the back */
 const arc=(r,w,a,m)=>{const q=new T.Mesh(new T.CylinderGeometry(r*S,r*S,w*S,36,1,true,Math.PI-a,2*a),m);q.rotation.z=Math.PI/2;q.material=q.material.clone();q.material.side=T.DoubleSide;return q};
 /* cylinder axis is x after the turn; theta PI is -z */
 head.add(arc(12.8,16.9,66*rad,SOFT));for(let i=0;i<8;i++)put(head,arc(12.86,1.05,52*rad,HOLE),(i-3.5)*2.03);
 k.part('camera',head,{zoom:8,az:0})}
/* -- wide-angle lens (p. 14) -- */
{const g=G(cam);put(g,rbox(20.2,14.4,1.6,3.6,DARK,.2),0,0,12.4);put(g,rbox(22.6,17.6,2.8,4.6,SOFT,.4),0,0,13.9);put(g,k.frame(18*S,13.4*S,.35*S,.5*S,3.4*S,DARK),0,0,16.6);const d=k.mesh(new T.SphereGeometry(1*S,36,14,0,Math.PI*2,0,Math.PI/2),k.mat('#0a0b0b',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;d.scale.set(8,.9,5.9);put(g,d,0,0,16.6);k.extra('wide',g);k.part('wide',g,{zoom:8,az:0})}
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
 the camera view (p. 19), the control center (p. 21) and the storage page (p. 29), both with the screen turned. -- */
function pose(s){const on=s.power!==false,turned=s.turned!==false,me=s.facing!=='away';
 disp.rotation.z=turned?-Math.PI/2:0;if(!drawn.ready)return;
 if(on){pan.rotation.y=me?0:Math.PI;roll.rotation.z=0;cam.rotation.x=0}else{pan.rotation.y=-Math.PI/2;roll.rotation.z=Math.PI/2;cam.rotation.x=Math.PI}
 if(drawn.led)drawn.led.material.color.set(!on?'#2a2d2f':s.rec?'#e0202a':'#35d05a').convertSRGBToLinear(),drawn.led.material.emissive.set(!on?'#000000':s.rec?'#5c0a0a':'#0a5c20')}
function draw(c,w,h,s){drawn.state=s;pose(s);c.save();c.fillStyle='#050606';c.fillRect(0,0,w,h);
 if(s.power!==false&&s.turned!==false&&!s.other){c.translate(0,h);c.rotate(-Math.PI/2);POCKET4_UI[s.page||'live'](c,h,w)}c.restore()}
drawn.ready=1;pose(drawn.state||{});
};
