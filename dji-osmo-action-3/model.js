/* DJI Osmo Action 3, 3D model. Scale: 0.12 units per mm. Overall size from the specifications in the manual (p. 31): 70.5 x 44.2 x 32.8 mm.
 Measured from the square-on drawings in the manual: base p. 4, top and USB-C side p. 10, rear p. 11, and from DJI's product photo of the front. The battery side
 and the inside of both openings are read from the angled drawings on p. 4, 5, 8 and 9.
 All numbers below are mm: x = 0 the middle of the body, y = 0 its underside, z = 0 its middle, +z the lens side. */
const ACTION3=(k)=>{
const T=k.T,S=.12,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#3b3c3d',.85),SIDE=BODY,DARK=q3('#111111',.7),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),LINE=q3('#0a0a0b',.9,{envMapIntensity:.2}),RIM=BODY,LRING=q3('#3b3c3d',.6),FACE=q3('#1a1b1b',.5),FACE2=q3('#242525',.6),LENS=q3('#16232b',.08,{metalness:.3,envMapIntensity:.9}),SEAL=q3('#151616',.95),INK='#c9cecf';
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m);
const W=35.25,H=44.2,RC=5.2,SH=10.5,ZF=13.75;
const arc=(x,y,r,a,b,n=10)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*rad;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
const outline=(x0,x1,y0,y1,r)=>[...arc(x1-r,y1-r,r,0,90),...arc(x0+r,y1-r,r,90,180),...arc(x0+r,y0+r,r,180,270),...arc(x1-r,y0+r,r,270,360)];
/* smooth skin through outlines at several depths */
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,0],[rings.length-1,1]]){const o=v.length/3;let cx=0,cy=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,rings[r][0][2]*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+i,o+(i+1)%n):ix.push(o+n,o+(i+1)%n,o+i)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
const root=G(k.scene,0,-H/2,0);
/* -- body: front plate, rear plate and the middle part with room for the two side covers -- */
const q=t=>1-Math.sqrt(Math.max(0,1-t*t)),sec=(z,l,r,b,t)=>outline(-W+l,W-r,b,H-t,RC-Math.max(l,r,b)*.4).map(p=>[...p,z]);
root.add(skin([0,.2,.4,.6,.75,.88,.96,1].map(t=>sec(SH+(ZF-SH)*t,3.2*q(t),2.4*q(t),2.6*q(t),.5*q(t))),BODY));
root.add(skin([1,.96,.88,.75,.6,.4,.2,0].map(t=>sec(-SH-(ZF-SH)*t,2*q(t),1.6*q(t),1.45*q(t),1.45*q(t))),BODY));
const BX=-W+3,UX=W-3,CH=9.5;
{const c=RC,p=[[29.8,0],[29.8,3.2],[UX,4.4],[UX,20.4],[W,22.5],[W,H-c],...arc(W-c,H-c,c,0,90),[-29,H],[-29,H-1.4],[BX,H-2.6],[BX,2.9],[-W,2.7],...arc(-W+c,c,c,208,270)];put(root,plate(p,2*CH,BODY,0),0,0,-CH);
 for(const z of [-SH,CH+.04])put(root,plate(outline(-W,W,0,H,c),SH-CH-.04,BODY,0),0,0,z);
 for(const z of [-SH,SH]){put(root,box(2*(W-RC),.1,.12,LINE),0,-.01,z);put(root,box(2*(W-RC),.1,.12,LINE),0,H,z)}}
/* face helpers: x to the right and y up when you look at that side */
const face=(p,x,y,z,ry,rx=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');return g};
/* status LED: a small light that follows the practice screen (manual p. 19) */
const led=(p,x,y)=>{const g=G(p,x,y,.2);g.add(rbox(1.3,2.4,.08,.6,LINE,0));put(g,k.screen(.85*S,1.95*S,40,(c,w,h,s)=>{c.fillStyle='#0a0b0b';c.fillRect(0,0,w,h);if(s.power!==false){c.fillStyle=s.rec?'#e0141c':'#04c522';c.beginPath();c.arc(w/2,w/2,w/2,Math.PI,0);c.arc(w/2,h-w/2,w/2,0,Math.PI);c.fill()}}),0,0,.09);k.part('led',g,{zoom:6})};
/* -- front -- */
{const g=G(root,-15.2,22.2,ZF),b=new T.Group;g.add(b);b.add(rbox(31.9,36,.12,1.8,LINE,0));put(b,rbox(31.6,35.7,.22,1.7,GLOSS,.05));put(b,k.screen(25.15*S,25.15*S,563,(c,w,h,s)=>{c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&(!s.page||s.page==='live'))ACTION_UI.front(c,w,h)}),.1,2.3,.26);k.part('frontscreen',b,{zoom:9});led(g,13.6,-15)}
/* printed text, stretched to the measured width and height of the letters */
const print=(p,t,x,y,w,h,col,rz=0)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.font='500 400px Barlow,Arial,sans-serif';const m=g.measureText(t),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;g.setTransform(c.width/mw,0,0,c.height/mh,m.actualBoundingBoxLeft*c.width/mw,m.actualBoundingBoxAscent*c.height/mh);g.fillStyle=col;g.fillText(t,0,0);const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:tx,transparent:true}));o.userData.ink=1;o.rotation.z=rz;return put(p,o,x,y,.24)};
/* the name plate: letters, light sensor in the O, a microphone hole at each side */
{const g=G(root,18.5,7,ZF);g.add(rbox(25.9,6.3,.14,1.8,LINE,0));put(g,rbox(25.6,6,.22,1.7,q3('#161616',.6),.05));
 print(g,'ACTI',-5.65,0,9.5,3,'#b9bcbc');print(g,'N',5.05,0,2.4,3,'#7f8182');print(g,'3',10.75,0,2.35,3.3,'#8a3a05');
 for(const x of [-11.4,8.3]){const m=G(g,x,0,.16);m.add(cyl(.7,.08,HOLE,{seg:24}));k.part('mic',m,{zoom:6})}
 const c=G(g,1.5,0,.2);c.add(ring(1.65,1.25,.05,k.mat('#b9bcbc')));put(c,cyl(1.2,.05,q3('#1d1d1d',.5),{seg:32}));k.part('ct',c,{zoom:6})}
{const L=[20.05,29.2],g=G(root,...L,ZF-.2);const c=new T.Group;g.add(c);c.add(k.tube(15.9*S,16.1*S,15.35*S,.6*S,DARK));
 /* ring with 48 ridges, spaced as in the drawing of the base on p. 4 */{const n=48,a=2*Math.PI/n,p=[];for(let i=0;i<n;i++)for(const [f,r] of [[-.33,15.95],[-.27,16.3],[-.18,16.5],[.18,16.5],[.27,16.3],[.33,15.95]]){const t=(i+f)*a;p.push([Math.cos(t)*r*S,Math.sin(t)*r*S])}const s=k.shape(p),h=new T.Path;h.setFromPoints(Array.from({length:97},(_,i)=>new T.Vector2(Math.cos(-i*Math.PI/48)*15.4*S,Math.sin(-i*Math.PI/48)*15.4*S)));s.holes.push(h);put(c,k.ext(s,4.1*S,LRING,.12*S),0,0,.75)}
 put(c,k.tube(16.4*S,16.1*S,15.4*S,.6*S,LRING),0,0,4.95);
 k.part('cover',c,{zoom:10});const l=G(g);l.add(cyl(15.45,4.6,GLOSS));/* face of the lens as in the product photo: ring with fine grooves, smooth ring, dark glass */
 put(l,cyl(15.35,.12,FACE),0,0,4.6);for(let i=0;i<9;i++)put(l,ring(10.4+i*.42,10.3+i*.42,.04,LINE),0,0,4.72);put(l,cyl(9.05,.1,FACE2),0,0,4.72);put(l,cyl(6.25,.08,LENS),0,0,4.82);put(l,ring(6.35,6.2,.06,DARK),0,0,4.86);put(l,ring(2.15,1.8,.05,FACE),0,0,4.9);put(l,ring(1.05,.85,.05,FACE),0,0,4.9);k.part('lens',l,{zoom:8})}
/* -- rear: glass panel 64 x 37.8 mm, picture 49.8 x 28 mm (2.25 inch, 360 x 640), a little to the right of the middle (p. 11) -- */
{const g=face(root,0,22.1,-ZF,Math.PI),b=new T.Group;g.add(b);b.add(rbox(64,37.8,.12,2.8,LINE,0));put(b,rbox(63.7,37.5,.22,2.7,GLOSS,.05));put(b,k.screen(49.8*S,28*S,1000,(c,w,h,s)=>{c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&s.page!=='other')ACTION_UI[s.page||'live'](c,w,h)}),2.25,0,.26);k.part('rear',b,{zoom:15});led(g,-28.75,14.9)}
/* -- top -- */
{const g=G(root,-18.1,H,0);g.rotation.x=-Math.PI/2;g.add(ring(7.8,7.6,.06,LINE));put(g,cyl(7.65,.5,SIDE,{top:6.65}));const b=new T.Group;g.add(b);put(b,ring(3.65,3.1,.06,LINE),0,0,.5);put(b,cyl(3.05,.12,RIM,{top:2.95}),0,0,.49);k.part('shutter',g,{zoom:8,press:1,n:[0,1,0]})}
{const g=G(root,21.7,H,-3.9);g.rotation.x=-Math.PI/2;for(const x of [-2.05,2.05])put(g,rbox(3.7,1.5,.07,.74,HOLE,0),x,0,0);k.part('speaker',g,{zoom:6,n:[0,1,0]})}
/* -- right side (+x): power button, USB-C cover -- */
{const g=face(root,W,32.2,-.2,Math.PI/2);g.add(rbox(11.6,11.6,.08,2.4,LINE,0));const b=new T.Group;g.add(b);b.add(rbox(11.2,11.2,.35,2.3,SIDE,.2));put(b,rbox(8.8,8.8,.3,1.1,SIDE,.2),0,0,.33);
 const ic=[];for(let i=0;i<=24;i++){const a=(125+i*290/24)*rad;ic.push([Math.cos(a)*1.65*S,(Math.sin(a)*1.65+1.35)*S,.68*S])}const t=k.cable(ic,.15*S,k.mat(INK));b.add(t);put(b,rbox(.3,2,.1,.15,k.mat(INK),0),0,2.3,.63);put(b,k.text('QS',{h:2.1*S,color:INK}),0,-2.3,.68);k.part('power',b,{zoom:7,press:1})}
/* release button: a field with an outlined arrow and a raised ridge at the end where it slides to. d: 1 the ridge is at the top, -1 at the bottom */
const latch=(p,id,w,h,rw,ry,d,ax)=>{const g=new T.Group;p.add(g);g.add(rbox(w,h,.1,1.3,LINE,0));put(g,rbox(w-.35,h-.35,.14,1.15,RIM,0));put(g,rbox(rw,.42,.4,.2,RIM,.1),0,ry,0);const a=plate([[-.75,-.8],[.75,-.8],[0,.95]],.05,k.mat(INK),0);if(d<0)a.rotation.z=Math.PI;put(g,a,0,ax,.14);k.part(id,g,{zoom:6});return g};
/* cover shell that follows the outline of the body, in the frame of its hinge */
const shell=(p,out,z0,z1,m)=>{const inn=out.map(([x,y],i)=>{const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [x-dy/l*1.3,y+dx/l*1.3]});const o=plate([...out,...inn.reverse()],z1-z0,m,.12);return put(p,o,0,0,z0)};
const cover=(hinge,out,lx,ly,ry,id,rid,w,h,up,open)=>{const g=G(root,...hinge,0),c=new T.Group;g.add(c);const L=out.map(([x,y])=>[x-hinge[0],y-hinge[1]]);shell(c,L,-CH+.1,CH-.1,SIDE);const l=face(g,lx-hinge[0],ly-hinge[1],0,ry);up?latch(l,rid,w,h,6,1.85,1,-.75):latch(l,rid,w,h,5,-1.2,-1,.55);
 if(open){/* the seal on the inside: a long rounded pad */const pad=rbox(9.4,up?22:9,1.5,4.6,SEAL,.4),s=face(c,(lx>0?-1:1)*1.25+lx-hinge[0],(up?24:12.4)-hinge[1],0,-ry);s.add(pad);g.rotation.z=Math.PI/2}k.part(id,c,{zoom:12,n:[Math.sign(lx),0,0]});return g};
const uOut=[[29.9,0],...arc(W-RC,RC,RC,270,360),[W,22.3]],bOut=[[-29.1,H],...arc(-W+RC,H-RC,RC,90,180),[-W,2.8]];
for(const o of [0,1]){k.extra('usbopen',cover([W-.6,22.3],uOut,W+.02,8.6,Math.PI/2,'usbcover','usbrelease',8.4,4.9,0,o),!o);k.extra('batopen',cover([-W+.6,2.8],bOut,-W-.02,16.1,-Math.PI/2,'batcover','batrelease',9.7,5.8,1,o),!o)}
/* USB-C side with the cover open */
{const g=face(root,UX,10.8,0,Math.PI/2);g.add(rbox(18.2,12.4,.08,1.6,LINE,0));put(g,frame(18.6,12.8,.35,.35,1.8,SEAL));const u=G(g,2.8,.9,.05);u.add(frame(5.2,10.6,.3,1,2.5,DARK));put(u,frame(3.4,9.1,.4,.25,1.7,METAL));put(u,rbox(2.9,8.6,.1,1.45,HOLE,0));put(u,rbox(.7,6.6,.3,.3,DARK,0));k.part('usb',u,{zoom:11,el:-.3})}
/* battery side with the cover open: battery on the rear side, card slot and card mark beside it */
{const g=face(root,BX,0,0,-Math.PI/2);put(g,frame(18.6,38.2,.12,.12,1.4,LINE),0,22.4,0);const b=G(g,-3,23.5,0);b.add(rbox(12.2,35.4,.1,1.3,LINE,0));put(b,rbox(11.9,35.1,.3,1.2,q3('#161717',.8),.1));put(b,rbox(6.9,13.2,.05,.8,LINE,0),0,7.8,.3);put(b,rbox(6.7,13,.06,.75,q3('#101111',.9),0),0,7.8,.3);put(b,rbox(1.8,1,.05,.5,HOLE,0),4,15,.3);k.part('battery',b,{zoom:13});
 const s=G(g,4.35,28.4,0);s.add(rbox(2.3,12.8,.12,.5,RIM,0));put(s,rbox(1.5,12.2,.16,.4,HOLE,0));k.part('sd',s,{zoom:11});
 put(g,rbox(1.8,1,.06,.5,HOLE,0),4.6,38.5,0);
 const m=G(g,5.6,18.1,.02);m.add(plate([[-1.2,-1.1],[1.2,-1.1],[1.2,1.1],[-.4,1.1],[-1.2,.5]],.05,k.mat(INK),0));put(m,plate([[-.35,-.5],[.5,0],[-.35,.5]],.04,BODY,0),0,-.1,.05)}
/* -- base -- */
{const f=G(root,0,0,0);f.rotation.x=Math.PI/2;/* seen from below: x keeps its sign, y is +z */
 const at=(x,z,h=0)=>G(f,x,z,h);
 {const g=at(0,0);g.add(rbox(36.8,19.5,.05,1.7,LINE,0));put(g,rbox(36.5,19.2,.08,1.6,SIDE,0));for(const x of [14.4,15,-14.4,-15])put(g,box(.14,19.2,.1,LINE),x,0,.05);
  for(const s of [1,-1]){const t=plate([[-1.2*s,-2.6],[1.2*s,-2.2],[1.2*s,2.2],[-1.2*s,2.6]][s>0?'slice':'reverse'](),.35,RIM,.05);put(g,t,16.7*s,0,.05)}}
 /* slanted grooves between the slots, with room for the logo in the middle, which is left out */
 {const g=at(0,0),q=(a,b)=>{const l=(b[0]-a[0])*Math.SQRT2;if(l<.05)return;const o=rbox(l+.84,.84,.05,.41,LINE,0),i=rbox(l+.6,.6,.06,.29,DARK,0);for(const [m,z] of [[o,.09],[i,.1]]){m.rotation.z=Math.PI/4;put(g,m,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
  for(let i=0;i<20;i++){const c=-20.68+2.27*i,x0=Math.max(-12.9,c-8.2),x1=Math.min(12.85,c+8.28);if(x1<=x0)continue;const u=Math.max(-4.1,c-2.9),v=Math.min(4.1,c+2.9);if(u<v){q([x0,x0-c],[u,u-c]);q([v,v-c],[x1,x1-c])}else q([x0,x0-c],[x1,x1-c])}}
 for(const [x,w] of [[20,3.1],[-20.4,4.4]]){const g=at(x,0);g.add(rbox(w,10.5,.09,.4,LINE,0));put(g,rbox(w-.35,10.1,.12,.35,HOLE,0));k.part('slot',g,{zoom:7});k.extra('mount',g,true)}
 {const g=at(25.45,0);g.add(rbox(7.8,19.2,.07,.6,LINE,0));put(g,rbox(7.5,18.9,.1,.5,SIDE,0));k.part('mic',g,{zoom:7})}
 for(const x of [-28.6,-29.9,-30.9])put(f,box(.14,19.4,.06,LINE),x,0,0)}
/* -- quick-release adapter mount (p. 6): same kind of part and drawing as for the Osmo Action 6 -- */
{const g=G(root),m=new T.Group;g.add(m);m.scale.setScalar(.97);const D=20;const a=[...arc(17.3,-3.4,3.4,0,90,8),...arc(-17.3,-3.4,3.4,90,180,8),...arc(-18.1,-7.8,2.6,180,270,6),[-14.2,-10.4],[-13.6,-10.1],[13.6,-10.1],[14.2,-10.4],...arc(18.1,-7.8,2.6,270,360,6)].map(([x,y])=>[Math.max(-20.6,Math.min(20.6,x)),y-.25]);
 put(m,plate(a,D,SIDE,.4),0,0,-D/2);for(const s of [-1,1])for(const z of [1,-1]){const p=cyl(.8,.12,METAL,{seg:24});if(z<0)p.rotation.y=Math.PI;put(m,p,s*17.4,-3.6,z*D/2)}
 for(const s of [-1,1]){const p=[[20.3,-5.1],[22.1,-7],[22.1,-10.4],[21.3,-11.9],[19.4,-11.9],[18.2,-10.4],[20.3,-9.4]].map(([x,y])=>[s*x,y]);put(m,plate(s>0?p.reverse():p,14,RIM,.25),0,0,-7);const c=[[19.7,-3],[19.7,1.1],[17.6,1.1],[17.6,.35],[18.7,.35],[18.7,-3]].map(([x,y])=>[s*x,y]);put(m,plate(s>0?c:c.reverse(),9,RIM,.08),0,0,-4.5)}
 /* two legs, round at the screw */
 for(const [x0,x1] of [[-4.9,-1.9],[1.75,4.9]]){const pts=[[-7.4,-10],...arc(0,-24.1,7,180,360,20),[7.4,-10]],s=k.shape(pts.map(p=>p.map(v=>v*S)));const h=new T.Path;h.absarc(0,-24.1*S,2.5*S,0,Math.PI*2,true);s.holes.push(h);const o=k.ext(s,(x1-x0)*S,SIDE,.2*S);o.rotation.y=Math.PI/2;put(m,o,x0,0,0)}
 k.part('adapter',m,{zoom:11});k.extra('mount',g)}
};
