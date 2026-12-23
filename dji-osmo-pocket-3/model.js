/* DJI Osmo Pocket 3, 3D model. Scale: 0.08 units per mm.
 Overall size from the DJI specs page: 139.7 x 42.2 x 33.5 mm, reached in the folded storage pose drawn on p. 10.
 Shape measured from the square-on drawings on p. 6, 7, 10 and 13, depth from the angled drawings on p. 5, 9 and 37.
 y = 0 is the underside of the body, x = 0 its middle, +z the touchscreen side. All numbers below are mm. */
const POCKET3=(k)=>{
const T=k.T,S=.08,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#232224',.68),DARK=q3('#131313',.7),GRIP=q3('#201f20',.85),RIB=q3('#2c2b2d',.8),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),SOFT=q3('#222123',.8),LINE=q3('#0a0a0b',.9,{envMapIntensity:.2}),HANDLE=BODY,ORANGE=q3('#d4590f',.8,{envMapIntensity:.2});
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
const W=16.2,ZB=-16.75,RB=8.5;
/* front face: thumb area slopes in just below the touchscreen */
const zf=y=>y<27?12.3:y<34?mix(12.3,11.2,sm((y-27)/7)):y<37?11.2:mix(11.2,12.2,sm((y-37)/3));
const px=[[121,555],[123,563],[135,578],[150,600],[161,622],[169,645],[174,668],[177,692]].map(([w,y])=>[w*.09167,(1569-y)*.09167]).reverse();
const half=y=>{if(y<8.2)return W-8.2+Math.sqrt(8.2**2-(8.2-y)**2);if(y<=px[0][1])return W;for(let i=1;i<px.length;i++)if(y<=px[i][1])return mix(px[i-1][0],px[i][0],(y-px[i-1][1])/(px[i][1]-px[i-1][1]));return px.at(-1)[0]};
const top0=80.4,top1=92.95,zPan=-3;
const root=G(k.scene,0,-66,0);
{const ys=[0,.15,.5,1,1.7,2.6,3.6,4.8,6.2,8.2,14,20,26,28,30,32,34,37,38,39,40,60,80.4,82.4,84.5,86.6,88.7,90.4,91.6,92.4,92.95],R=ys.map(y=>{const w=half(y),t=sm((y-top0)/(top1-top0)),e=y<3?3-Math.sqrt(9-(3-y)**2):0,f=y<5?5-Math.sqrt(25-(5-y)**2):0;return sec(y,w,mix(zf(y)-e,zPan+w,t),mix(ZB+f,zPan-w,t),mix(2.6,w,t),mix(Math.min(RB,w-.2),w,t))});root.add(skin(R,BODY))}
/* seam around the shoulder */
for(const s of [-1,1]){const l=box(.12,.14,17,LINE);put(root,l,s*(W-.02),80.4,.8)}
/* -- ribbed grip that follows the rounded back -- */
const ribs=(p,w,y0,y1,rc,zb,skip)=>{const z=(x,o)=>{const a=Math.abs(x)-(W-RB);return a<=0?zb-o:zb+RB-Math.sqrt(Math.max(0,(RB+o)**2-a*a))},inside=(x,y)=>{const ax=Math.abs(x)-(w-rc),ay=Math.max(y0+rc-y,y-y1+rc);return Math.abs(x)<=w&&y>=y0&&y<=y1&&!(ax>0&&ay>0&&ax*ax+ay*ay>rc*rc)&&!(skip&&skip(x,y))};
 const v=[],ix=[],quad=(a,b,c,d)=>{const o=v.length/3;for(const q of [a,b,c,d])v.push(q[0]*S,q[1]*S,q[2]*S);ix.push(o,o+1,o+2,o,o+2,o+3)};
 const bg=[],n=24,rows=[];for(let i=0;i<=8;i++)rows.push(y0+rc*(1-Math.cos(i*11.25*rad)));for(let i=1;i<12;i++)rows.push(mix(y0+rc,y1-rc,i/12));for(let i=8;i>=0;i--)rows.push(y1-rc*(1-Math.cos(i*11.25*rad)));
 const wid=y=>{const d=Math.max(y0+rc-y,y-y1+rc);return d<=0?w:w-rc+Math.sqrt(Math.max(0,rc*rc-d*d))};
 for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const X=(q,y)=>wid(y)*(2*q/n-1),[a,b]=[rows[j],rows[j+1]];bg.push([[X(i,a),a],[X(i+1,a),a],[X(i+1,b),b],[X(i,b),b]])}
bg.forEach(c=>quad(...c.map(q=>[q[0],q[1],z(q[0],.05)])));const mk=m=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
 const g=new T.Group;g.add(mk(GRIP));v.length=0;ix.length=0;
 /* seen from behind the ribs rise to the right, so they rise towards -x */
 const pitch=2.67,hw=.62;for(let c=y0-w;c<y1+w;c+=pitch){let on=null;const flush=e=>{if(on!=null&&e-on>.8)for(let x=on;x<e-1e-6;x+=.75){const x2=Math.min(e,x+.75),f=(x,s,o)=>[x,c-x+s*hw,z(x,o)];quad(f(x,-1,.42),f(x2,-1,.42),f(x2,1,.42),f(x,1,.42));for(const s of [-1,1])quad(f(x,s,.05),f(x2,s,.05),f(x2,s,.42),f(x,s,.42))}on=null};for(let x=-w;x<=w+.01;x+=.25){const ok=inside(x,c-x-hw)&&inside(x,c-x+hw);if(ok&&on==null)on=x;if(!ok)flush(x-.25)}flush(w)}
 g.add(mk(RIB));p.add(g);return g};
ribs(root,13.1,3.4,84,5,ZB,(x,y)=>Math.abs(x)<1.3&&Math.abs(y-77.9)<2);
/* -- lower front: plate with a bay around the joystick -- */
{const J=[-8.4,26.95],p=[],arc=(x,y,r,a,b)=>{for(let i=0;i<=12;i++){const t=(a+(b-a)*i/12)*rad;p.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}};
 arc(7.4,26.3,4.9,0,90);arc(2.6,29.3,1.9,90,170);for(let i=0;i<=22;i++){const t=(5-(95)*i/22)*rad;p.push([J[0]+Math.cos(t)*8.5,J[1]+Math.sin(t)*8.5])}arc(-10.4,17,1.9,90,180);arc(-7.7,8.4,4.6,180,270);arc(7.7,8.4,4.6,270,360);
 put(root,plate(p,.5,SOFT,.12),0,0,12);
 /* outer edge line */
 const q=[];const a2=(x,y,r,a,b)=>{for(let i=0;i<=10;i++){const t=(a+(b-a)*i/10)*rad;q.push([x+Math.cos(t)*r,y+Math.sin(t)*r])}};q.push([-13.8,21]);a2(-7.8,8.2,6,180,270);a2(7.8,8.2,6,270,360);q.push([13.8,27]);const c=k.cable(q.map(([x,y])=>[x*S,y*S,(12.3-(y<3?.15:0))*S]),.09*S,'#0f1011');root.add(c)}
/* side strip by the lanyard hole */
put(root,box(.1,17.6,.16,LINE),W-.02,17.4,8);put(root,box(.1,.16,3.6,LINE),W-.02,26.2,9.7);
/* -- recessed panel behind the touchscreen -- */
{const g=G(root,0,0,12.05);put(g,rbox(31.6,48.6,.35,4.5,SOFT,.1),0,60.9,0);put(g,rbox(29.7,46.8,.2,4,GRIP,.05),0,61.4,.3);const x0=-13.8,x1=13.8,y0=39.2,y1=83.6;for(let c=y0-x1;c<y1-x0;c+=2.72){let a=Math.max(x0,y0-c),b=Math.min(x1,y1-c);const seg=(a,b)=>{if(b-a<.7)return;const m=(a+b)/2,l=box((b-a)*1.414,1.05,.3,RIB);l.rotation.z=45*rad;put(g,l,m,c+m,.55)};const s0=Math.max(-7,42-c),s1=Math.min(7,47.6-c);if(s0<s1&&s1>a&&s0<b){seg(a,Math.min(b,s0));seg(Math.max(a,s1),b)}else seg(a,b)}
 put(g,rbox(12.8,4.1,.5,.9,SOFT,.1),0,44.85,.3);put(g,k.text('OSMO',{h:2*S,color:'#8b9092'}),0,44.85,.84)}
/* -- touchscreen: turns 90 degrees on an off-centre pivot -- */
const PV=[2.15,62.5+2.15],disp=G(root,PV[0],PV[1],0),dg=G(disp,-PV[0],-PV[1],0);let drawn={};
{const g=new T.Group;dg.add(g);put(g,rbox(31.2,50.7,4,4.2,BODY,.4),-.2,62.5,12.75);
 {const p=[[14,45.6],[15.35,45.6],[16.1,44.4]];for(let i=0;i<=10;i++){const t=-i*9*rad;p.push([11.9+Math.cos(t)*4.2,41.35+Math.sin(t)*4.2])}p.push([11,37.4]);put(g,plate(p.reverse(),3.3,BODY,.25),0,0,12.95)}
 const tri=plate([[0,-.9],[.9,0],[0,.9]],.1,METAL,.02);tri.rotation.y=Math.PI/2;put(g,tri,16.1,42,14.6);
 put(g,rbox(29.4,48.6,.35,3.3,GLOSS,.1),-.1,62.4,16.4);
 put(g,k.screen(24.2*S,42.4*S,560,(c,w,h,s)=>draw(c,w,h,s)),0,62,16.77);
 k.part('screen',g,{zoom:11})}
/* -- controls under the screen -- */
{const g=G(root,-8.35,34.7,11.1);const l=cyl(.8,.35,k.mat('#35d05a',{emissive:'#0a5c20',roughness:.3}),{seg:24});l.scale.x=1.12;l.userData.led=1;g.add(l);const r=ring(1.05,.85,.25,LINE);g.add(r);g.rotation.x=-.12;k.part('led',g,{zoom:5});g.traverse(m=>{if(m.userData.led)drawn.led=m})}
{const g=G(root,0,34.5,11);g.rotation.x=-.12;g.add(rbox(9.7,2.9,.45,1.1,DARK,.1));put(g,rbox(8.8,2,.1,.6,HOLE,0),0,0,.42);for(let i=-4;i<=4;i++)put(g,box(.16,2,.14,RIB),i*.98,0,.45);for(const y of [-.35,.35])put(g,box(8.8,.14,.14,RIB),0,y,.45);k.part('speaker',g,{zoom:5})}
{const g=G(root,-8.4,26.95,12);g.add(ring(6.4,5.75,.75,BODY));g.add(cyl(5.75,.35,LINE));g.add(ring(5.75,4.95,.55,SOFT));const st=G(g,0,0,.35);st.add(cyl(4.9,.55,DARK,{top:4.7}));for(let i=0;i<4;i++){const t=plate([[-.55,0],[.55,0],[0,.8]],.08,HOLE,.01);t.rotation.z=i*Math.PI/2;const a=i*Math.PI/2;put(st,t,-Math.sin(a)*3.7,Math.cos(a)*3.7,.55)}
 put(st,cyl(3.35,1.5,DARK,{top:3.15}),0,0,.5);for(const r of [45,-45])for(let i=-3;i<=3;i++){const o=i*.86,L=2*Math.sqrt(3.1**2-o*o),b=box(L,.2,.16,RIB);b.rotation.z=r*rad;put(st,b,-Math.sin(r*rad)*o,Math.cos(r*rad)*o,2.02)}k.part('joystick',g,{zoom:6})}
{const g=G(root,6.65,25.6,12.4);g.add(ring(3.45,2.35,.35,DARK));g.add(cyl(2.35,.15,LINE));const b=cyl(2.2,1,SOFT,{top:2.05});put(g,b,0,0,.1);put(g,ring(1.42,1.08,.06,ORANGE),0,0,1.08);k.part('shutter',g,{zoom:6})}
/* -- sides, bottom, back -- */
const slotL=G(root,-W,18,7.2);slotL.rotation.y=-Math.PI/2;{const g=new T.Group;slotL.add(g);put(g,rbox(4.2,12.7,.12,.7,LINE,0),0,0,-.04);put(g,rbox(3.8,12.3,.16,.55,DARK,0),0,0,0);put(g,rbox(1.5,11.6,.1,.2,HOLE,0),.3,0,.12);k.part('sd',g,{zoom:6})}
const mic=(p,x,y,z,ry)=>{const g=G(p,x,y,z);g.rotation.y=ry;const q=new T.Group;g.add(q);q.add(rbox(1,2.1,.12,.5,LINE,.02));put(q,rbox(.62,1.7,.06,.31,HOLE,0),0,0,.11);k.part('mic',q,{zoom:7})};
mic(root,W,77.9,8.6,Math.PI/2);mic(root,-W,77.9,8.6,-Math.PI/2);{const g=G(root,0,77.9,ZB-.1);g.rotation.y=Math.PI;put(g,rbox(2.4,3.8,.3,1,GRIP,.05));mic(g,0,0,.3,0)}
{const g=G(root,-W-.03,77.9,.4);g.rotation.y=-Math.PI/2;g.add(k.text('POCKET 3',{h:2.1*S,color:'#8b9092'}))}
for(const s of [-1,1]){const g=G(root,s*(W-8.2+8.2*Math.SQRT1_2+.02),8.2-8.2*Math.SQRT1_2,-2.6);g.rotation.set(0,s*Math.PI/2,0);const h=new T.Group;h.rotation.x=45*rad;g.add(h);const q=new T.Group;h.add(q);q.add(rbox(9.4,2.6,.14,.3,LINE,0));put(q,rbox(8.6,1.9,.08,.2,HOLE,0),0,0,.12);put(q,box(8,.5,.1,METAL),0,-.6,.16);k.part(s<0?'qr1':'qr2',q,{zoom:6})}
{const g=G(root,W-.05,13.1,9.6);g.rotation.y=Math.PI/2;const q=new T.Group;g.add(q);put(q,rbox(1.9,9.6,.2,.9,DARK,.04));for(const y of [2.5,-2.5])put(q,rbox(1.1,3.7,.08,.5,HOLE,0),0,y,.2);k.part('lanyard',q,{zoom:6})}
const usbc=(p,id,x,y,z,rx,ry=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');const q=new T.Group;g.add(q);q.add(k.frame(9.2*S,3.5*S,.3*S,.3*S,1.75*S,METAL));q.add(rbox(8.6,2.9,.1,1.4,HOLE,0));put(q,box(6.6,.7,.25,DARK),0,0,.05);k.part(id,q,{zoom:6});return q};
usbc(root,'usb',0,.02,-2.6,Math.PI/2);
/* -- gimbal: pan, roll, tilt. Local +z is where the camera looks -- */
const pan=G(root,0,93.1,zPan),V=.97;
{const g=new T.Group;pan.add(g);const a=new T.Group;a.rotation.x=-Math.PI/2;g.add(a);a.add(cyl(10.65,4.7,BODY));put(a,cyl(10.65,2.7,BODY,{top:8.9}),0,0,4.7);put(a,cyl(10.1,.25,LINE),0,0,-.2);k.part('pan',g,{zoom:8})}
{/* the arm, a slanted plate from pan motor to roll motor */
 const Y=y=>(553-y)*.09167,B=b=>-b*.0891,pts=[[95,553],[116,553],[244,340],[244,228],[165,228],[163,362],[91,473]].map(([b,y])=>[B(b),Y(y)]);const o=plate(pts,13.2,BODY,.5);const h=G(pan);h.rotation.y=-Math.PI/2;put(h,o,0,0,-6.6);/* black front face, from the product photo */const fr=plate([[92,470],[164,362],[168,362],[96,470]].map(([b,y])=>[B(b)+.6,Y(y)]),12.2,GLOSS,.05);put(h,fr,0,0,-6.1)}
const RY=(553-228.5)*.09167;
{const g=G(pan,0,RY,0);const m=new T.Group;g.add(m);m.rotation.y=Math.PI;put(m,cyl(10.95,4.75,BODY),0,0,14.55);put(m,cyl(10.95,2.45,BODY,{top:9.4}),0,0,19.3);put(m,cyl(8.6,.15,SOFT,{top:8.5}),0,0,21.72);put(m,ring(10.3,9.8,.2,LINE),0,0,14.4);k.part('roll',m,{zoom:8,n:[0,0,-1]})}
const roll=G(pan,0,RY,0);
{const P=(b,t)=>[t*.0915,b*.0891],o=[[11,-188],[102,-188],[159,-130],[159,130],[102,188],[11,188],[11,139],[48,139],[80,105],[80,-105],[48,-139],[11,-139]].map(q=>P(...q));/* U-shaped yoke, seen from above */
 const y=plate(o,13.6,BODY,.7),h=G(roll);h.rotation.x=-Math.PI/2;put(h,y,0,0,-6.8);const b=G(roll);b.rotation.y=Math.PI;put(b,cyl(11.2,2.6,BODY,{top:12}),0,0,7.1);put(b,cyl(12,4.5,BODY),0,0,9.7)}
const ax=G(roll,0,0,8.15);
for(const s of [-1,1]){const g=G(ax);g.rotation.y=s*Math.PI/2;const q=new T.Group;g.add(q);put(q,cyl(9.6,2.7,BODY),0,0,12.75);put(q,cyl(9.6,1.75,BODY,{top:9.1}),0,0,15.45);put(q,cyl(8.7,.1,SOFT),0,0,17.17);put(q,ring(9.75,9.3,.12,LINE),0,0,12.6);if(s>0)k.part('tilt',q,{zoom:8,az:-.5})}
const cam=G(ax),head=new T.Group;cam.add(head);
{/* barrel around the tilt axis, flat at the front */
 const pr=[[9.7,-12.45],[10.6,-11.7],[11.7,-10.4],[12.35,-9.3],[12.6,-8.6],[12.6,0],[12.6,8.6],[12.35,9.3],[11.7,10.4],[10.6,11.7],[9.7,12.45]];head.add(skin(pr.map(([r,x])=>Array.from({length:96},(_,i)=>{const t=i*3.75*rad;return [x,Math.cos(t)*r,Math.min(10.9,Math.sin(t)*r)]})),BODY));
 for(const x of [-8.6,8.6]){const r=new T.Mesh(new T.TorusGeometry(12.6*S,.06*S,6,72),LINE);r.rotation.y=Math.PI/2;put(head,r,x)}
 /* lens window */
 put(head,rbox(22.2,16.4,8.6,4.4,BODY,.5),0,0,3.2);put(head,k.frame(20.6*S,14.8*S,.5*S,.7*S,3.6*S,DARK),0,0,11.55);put(head,rbox(18.6,12.8,.3,2.8,GLOSS,.05),0,0,11.55);put(head,k.frame(15.6*S,11.1*S,.12*S,.18*S,2.4*S,RIB),0,0,11.82);put(head,ring(4.15,2.95,.4,DARK),0,0,11.7);put(head,ring(4.2,4.05,.45,METAL),0,0,11.7);const d=k.mesh(new T.SphereGeometry(4.2*S,36,14,0,Math.PI*2,0,.74),k.mat('#0c2415',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;put(head,d,0,0,8.1);
 /* cooling slots at the back */
 const arc=(r,w,a,m)=>{const q=new T.Mesh(new T.CylinderGeometry(r*S,r*S,w*S,36,1,true,Math.PI-a,2*a),m);q.rotation.z=Math.PI/2;q.material=q.material.clone();q.material.side=T.DoubleSide;return q};
 /* cylinder axis is x after the turn; theta PI is -z */
 head.add(arc(12.66,16.9,66*rad,SOFT));for(let i=0;i<8;i++)put(head,arc(12.72,1.05,52*rad,HOLE),(i-3.5)*2.03);
 k.part('camera',head,{zoom:8,az:0})}
/* -- wide-angle lens (p. 9) -- */
{const g=G(cam);put(g,rbox(20.2,14.4,1.6,3.6,DARK,.2),0,0,12.4);put(g,rbox(22.6,17.6,2.8,4.6,SOFT,.4),0,0,13.9);put(g,k.frame(18*S,13.4*S,.35*S,.5*S,3.4*S,DARK),0,0,16.6);const d=k.mesh(new T.SphereGeometry(1*S,36,14,0,Math.PI*2,0,Math.PI/2),k.mat('#0a0b0b',{roughness:.05,metalness:.5}));d.rotation.x=Math.PI/2;d.scale.set(8,.9,5.9);put(g,d,0,0,16.6);k.extra('wide',g);k.part('wide',g,{zoom:8,az:0})}
/* -- handles (p. 6, 7): same section as the body, top hollowed to take it -- */
const handle=(id,H,led)=>{const g=G(root);const inn=new T.Group;g.add(inn);const ys=[],cr=8;for(let i=0;i<=8;i++)ys.push(-H+cr*(1-Math.cos(i*11.25*rad)));ys.push(-H/2,-2.6,-.9);
 const w=y=>{const d=y+H;return d<cr?W-.25-cr+Math.sqrt(Math.max(0,cr*cr-(cr-d)**2)):W-.25};
 inn.add(skin(ys.map(y=>{const e=y+H<3?3-Math.sqrt(Math.max(0,9-(3-y-H)**2)):0;return sec(y,Math.max(8,w(y)),12.3-e,ZB+e,2.8,Math.min(RB,Math.max(8,w(y))-.2))}),HANDLE));
 /* wings that close around the rounded bottom of the body */
 for(const s of [-1,1]){const p=[[7.6,-1.2],[W-.25,-1.2],[W-.25,2.1],[15.4,2.4]];for(let i=0;i<=8;i++){const a=(-32-i*6.8)*rad;p.push([W-8.2+Math.cos(a)*8.35,8.2+Math.sin(a)*8.35])}const o=plate(p.map(([x,y])=>[s*x,y]).slice()[s<0?'reverse':'slice'](),20,HANDLE,.2);put(inn,o,0,0,-9.6);
  const c=G(g,s*(W-.2),-3.2,-2.6);c.rotation.y=s*Math.PI/2;put(c,rbox(10.6,9.6,.3,1.2,SOFT,.1));put(c,rbox(8.4,8.6,.7,.8,DARK,.2),0,.7,0)}
 const plug=G(g,0,-1.4,-2.6);plug.rotation.x=-Math.PI/2;plug.add(rbox(8.2,2.4,5,1.2,METAL,.1));
 put(inn,rbox(25,H-4,.5,4.2,SOFT,.12),0,-H/2,12);k.part(id,inn,{zoom:9});
 const r=G(g,0,-10,12.45);const q=new T.Group;r.add(q);q.add(k.frame(12.7*S,9.6*S,.3*S,.8*S,2.6*S,LINE));put(q,rbox(10.6,7.6,.8,1.8,DARK,.2));put(q,rbox(4.8,1,.12,.5,METAL,.02),0,0,.78);k.part(id+'-release',q,{zoom:6});
 if(led){const l=G(g,0,-20.5,12.45);l.add(rbox(2.4,1.2,.15,.35,LINE,0));put(l,rbox(1.8,.7,.12,.2,k.mat('#35d05a',{emissive:'#0a5c20'}),0),0,0,.1);k.part(id+'-led',l,{zoom:5})}
 if(!led){const yu=-H*.64;ribs(g,13.1,-H+2.6,-2.4,4.6,ZB,(x,y)=>Math.abs(x)<6.4&&Math.abs(y-yu)<3.6);const u=G(g,0,yu,ZB-.05);u.rotation.y=Math.PI;u.add(rbox(12,6.2,.35,3,SOFT,.1));usbc(u,id+'-usb',0,0,.32,0)}
 const t=G(g,0,-H,-2.4);t.rotation.x=Math.PI/2;const th=new T.Group;t.add(th);th.add(ring(4.6,3.2,.2,METAL));th.add(cyl(3.2,.08,HOLE));for(let i=0;i<3;i++)put(th,ring(3.2,2.85-i*.12,.05,METAL),0,0,.05+i*.04);k.part(id+'-thread',th,{zoom:6});
 k.extra(id,g)};
handle('handle',35.6);handle('battery',63.7,1);

/* -- pose of the moving parts, and the touchscreen. Only what the manual draws is shown:
 the live view (p. 15) and the control menu (p. 16), both with the screen turned. -- */
function pose(s){const on=s.power!==false,turned=s.turned!==false,me=s.facing!=='away';
 disp.rotation.z=turned?-Math.PI/2:0;if(!drawn.ready)return;
 if(on){pan.rotation.y=me?0:Math.PI;roll.rotation.z=0;cam.rotation.x=0}else{pan.rotation.y=-Math.PI/2;roll.rotation.z=Math.PI/2;cam.rotation.x=Math.PI}
 if(drawn.led)drawn.led.material.color.set(!on?'#2a2d2f':s.rec?'#e0202a':'#35d05a').convertSRGBToLinear()}
function draw(c,w,h,s){drawn.state=s;pose(s);c.save();c.fillStyle='#050606';c.fillRect(0,0,w,h);
 if(s.power!==false&&s.turned!==false&&!s.other){c.translate(0,h);c.rotate(-Math.PI/2);POCKET_UI[s.control?'control':'live'](c,h,w)}c.restore()}
drawn.ready=1;pose(drawn.state||{});
};
