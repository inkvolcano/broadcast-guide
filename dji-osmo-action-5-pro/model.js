/* DJI Osmo Action 5 Pro, 3D model. Scale: 0.12 units per mm. Overall size from the DJI specs page: 70.5 x 44.2 x 32.8 mm.
 Measured from the square-on drawings in the manual: front p. 9, rear p. 18, top and USB-C side p. 17, base p. 8. The battery side and the inside of both
 openings are read from the angled drawings on p. 8, 13 and 14. Lens face, lettering and front screen come from DJI's product photo.
 All numbers below are mm: x = 0 the middle of the body, y = 0 its underside, z = 0 its middle, +z the lens side. */
const ACTION5=(k)=>{
const T=k.T,S=.12,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#1f2020',.8),SIDE=BODY,DARK=q3('#111111',.7),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),LINE=q3('#0a0a0b',.9,{envMapIntensity:.2}),RIM=BODY,LRING=q3('#151515',.55),FACE=q3('#1a1b1b',.4),RED=q3('#8a0f1b',.6),SEAL=q3('#151616',.95),INK='#c9cecf';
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
{const c=RC,p=[[29.5,0],[29.5,3.2],[UX,4.4],[UX,20.4],[W,21.9],[W,H-c],...arc(W-c,H-c,c,0,90),[-29,H],[-29,H-1.4],[BX,H-2.6],[BX,2.9],[-W,2.7],...arc(-W+c,c,c,208,270)];put(root,plate(p,2*CH,BODY,0),0,0,-CH);
 for(const z of [-SH,CH+.04])put(root,plate(outline(-W,W,0,H,c),SH-CH-.04,BODY,0),0,0,z);
 for(const z of [-SH,SH]){put(root,box(2*(W-RC),.1,.12,LINE),0,-.01,z);put(root,box(2*(W-RC),.1,.12,LINE),0,H,z)}}
/* face helpers: x to the right and y up when you look at that side */
const face=(p,x,y,z,ry,rx=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');return g};
/* -- front -- */
{const g=G(root,-14.3,22.2,ZF);g.add(rbox(32,33.8,.12,2,LINE,0));put(g,rbox(31.7,33.5,.22,1.9,GLOSS,.05));put(g,k.screen(26.4*S,26.4*S,563,(c,w,h,s)=>{c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&(!s.page||s.page==='live'))ACTION_UI.front(c,w,h)}),0,1.05,.26);k.part('frontscreen',g,{zoom:9})}
/* printed text, stretched to the measured width and height of the letters */
const print=(p,t,x,y,w,h,col,rz=0)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.font='500 400px Barlow,Arial,sans-serif';const m=g.measureText(t),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;g.setTransform(c.width/mw,0,0,c.height/mh,m.actualBoundingBoxLeft*c.width/mw,m.actualBoundingBoxAscent*c.height/mh);g.fillStyle=col;g.fillText(t,0,0);const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:tx,transparent:true}));o.userData.ink=1;o.rotation.z=rz;return put(p,o,x,y,.24)};
/* the name plate: letters, light sensor in the O, two long slots */
{const g=G(root,18.75,6.65,ZF);g.add(rbox(28.4,7.5,.14,1.8,LINE,0));put(g,rbox(28.1,7.2,.22,1.7,q3('#181919',.6),.05));
 print(g,'ACTI',-7.05,-.25,10.7,4.1,'#a9abac');print(g,'N',5.5,-.25,3.1,4.1,'#a9abac');print(g,'5',9.15,-.1,3.2,4.4,'#78070f');print(g,'PRO',12.2,-.45,4.4,1.5,'#78070f',-Math.PI/2);
 for(const y of [3.55,-3.75])put(g,rbox(22,.75,.12,.37,HOLE,0),.55,y,.16);
 for(const x of [-9.4,8.2]){const m=G(g,x,-.3,.03);const p=rbox(4.6,4.6,.1,2.2,q3('#181919',.6),0);m.add(p);k.part('mic',m,{zoom:6})}
 const c=G(g,1.45,-.25,.2);c.add(ring(2.05,1.6,.05,k.mat('#a9abac')));put(c,cyl(1.25,.1,q3('#c9cbcc',.7),{seg:32}));k.part('ct',c,{zoom:6})}
{const L=[19.9,28.9],g=G(root,...L,ZF-.2);const c=new T.Group;g.add(c);c.add(k.tube(15.4*S,16*S,14.6*S,1*S,DARK));
 /* faceted edge */{const n=20,v=[],P=(r,z,i)=>{const a=i*2*Math.PI/n;return [Math.cos(a)*r*S,Math.sin(a)*r*S,z*S]},t=(a,b,d)=>v.push(...a,...b,...d);for(let i=0;i<n;i++){const A=P(16.1,.9,i),B=P(16.1,.9,i+1),C=P(16.35,2.9,i+.5),D=P(16.35,2.9,i+1.5),E=P(15.75,5.2,i),F=P(15.75,5.2,i+1),H1=P(14.75,5.65,i),I=P(14.75,5.65,i+1);t(A,B,C);t(B,D,C);t(E,C,F);t(F,C,D);t(E,F,H1);t(F,I,H1)}
  const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(v,3));q.computeVertexNormals();c.add(k.mesh(q,q3('#1a1a1a',.6,{flatShading:true,side:T.DoubleSide,shadowSide:T.FrontSide})))}
 put(c,ring(14.8,14.3,.4,LRING),0,0,5.2);
 k.part('cover',c,{zoom:10});const l=G(g);l.add(cyl(14.7,5.1,GLOSS));/* face of the lens as in the product photo: dark ring with a red line and three texts, black window, small lens */
 put(l,cyl(14.4,.12,FACE),0,0,5.06);put(l,ring(14.15,13.85,.07,RED),0,0,5.14);put(l,cyl(8,.1,GLOSS),0,0,5.16);put(l,ring(8.05,7.9,.06,DARK),0,0,5.22);put(l,ring(1.9,1.7,.05,FACE),0,0,5.25);put(l,ring(.9,.75,.05,FACE),0,0,5.25);
 {const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),u=1024/30;x.fillStyle='#8b8d8d';x.font=`500 ${1.9*u}px Barlow,Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';for(const [t,m] of [['F 2.8',0],['1/1.3"',121],['FOV 155°',-121]]){let w=0;const ws=[...t].map(q=>x.measureText(q).width+.12*u),W=ws.reduce((a,b)=>a+b);[...t].forEach((q,i)=>{const a=(w+ws[i]/2-W/2)/(11.9*u);w+=ws[i];x.save();x.translate(512,512);x.rotate(m*rad+a);x.fillText(q,0,-11.9*u);x.restore()})}
  const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(30*S,30*S),new T.MeshStandardMaterial({map:tx,transparent:true,roughness:.7}));o.userData.ink=1;put(l,o,0,0,5.2)}k.part('lens',l,{zoom:8})}
/* -- rear: glass panel 63.9 x 37.4 mm, picture 55.5 x 31.2 mm (2.5 inch, 400 x 712) -- */
let shown={};
{const g=face(root,0,22.1,-ZF,Math.PI);g.add(rbox(63.9,37.4,.12,2.9,LINE,0));put(g,rbox(63.6,37.1,.22,2.8,GLOSS,.05));put(g,k.screen(55.5*S,31.2*S,1000,(c,w,h,s)=>{shown=s;c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&(s.page==='control'||s.page==='storage'))ACTION_UI[s.page](c,w,h)}),0,0,.26);k.part('rear',g,{zoom:15,n:[0,0,-1]})}
/* -- top -- */
{const g=G(root,-18,H,.1);g.rotation.x=-Math.PI/2;g.add(ring(7.8,7.6,.06,LINE));put(g,cyl(7.65,.75,SIDE,{top:6.65}));const b=new T.Group;g.add(b);put(b,ring(3.75,3.5,.06,LINE),0,0,.75);put(b,cyl(3.5,.1,RIM,{top:3.3}),0,0,.74);k.part('shutter',g,{zoom:8,press:1,n:[0,1,0]})}
{const g=G(root,21.9,H,-4.6);g.rotation.x=-Math.PI/2;for(const x of [-3,-1,1,3]){const o=rbox(1.3,2.2,.07,.64,HOLE,0);put(g,o,x,0,0)}k.part('speaker',g,{zoom:6,n:[0,1,0]})}
/* -- right side (+x): power button, USB-C cover -- */
{const g=face(root,W,32,0,Math.PI/2);g.add(rbox(11.6,11.6,.08,2.4,LINE,0));const b=new T.Group;g.add(b);b.add(rbox(11.2,11.2,.35,2.3,SIDE,.2));put(b,rbox(8.8,8.8,.3,1.1,SIDE,.2),0,0,.33);
 const ic=[];for(let i=0;i<=24;i++){const a=(125+i*290/24)*rad;ic.push([Math.cos(a)*1.65*S,(Math.sin(a)*1.65+1.35)*S,.68*S])}const t=k.cable(ic,.15*S,k.mat(INK));b.add(t);put(b,rbox(.3,2,.1,.15,k.mat(INK),0),0,2.3,.63);put(b,k.text('QS',{h:2.1*S,color:INK}),0,-2.3,.68);k.part('power',b,{zoom:7,press:1})}
/* release button: a field with an outlined arrow and a raised ridge at the end where it slides to. d: 1 the ridge is at the top, -1 at the bottom */
const latch=(p,id,w,h,rw,ry,d,ax)=>{const g=new T.Group;p.add(g);g.add(rbox(w,h,.1,1.3,LINE,0));put(g,rbox(w-.35,h-.35,.14,1.15,RIM,0));put(g,rbox(rw,.42,.4,.2,RIM,.1),0,ry,0);const a=plate([[-.75,-.8],[.75,-.8],[0,.95]],.05,k.mat(INK),0);if(d<0)a.rotation.z=Math.PI;put(g,a,0,ax,.14);k.part(id,g,{zoom:6});return g};
/* cover shell that follows the outline of the body, in the frame of its hinge */
const shell=(p,out,z0,z1,m)=>{const inn=out.map(([x,y],i)=>{const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [x-dy/l*1.3,y+dx/l*1.3]});const o=plate([...out,...inn.reverse()],z1-z0,m,.12);return put(p,o,0,0,z0)};
const cover=(hinge,out,lx,ly,ry,id,rid,w,h,up,open)=>{const g=G(root,...hinge,0),c=new T.Group;g.add(c);const L=out.map(([x,y])=>[x-hinge[0],y-hinge[1]]);shell(c,L,-CH+.1,CH-.1,SIDE);const l=face(g,lx-hinge[0],ly-hinge[1],0,ry);up?latch(l,rid,w,h,6,1.85,1,-.75):latch(l,rid,w,h,5,-1.2,-1,.55);
 if(open){/* the seal on the inside: a long rounded pad */const pad=rbox(9.4,up?22:9,1.5,4.6,SEAL,.4),s=face(c,(lx>0?-1:1)*1.25+lx-hinge[0],(up?24:12.4)-hinge[1],0,-ry);s.add(pad);g.rotation.z=Math.PI/2}k.part(id,c,{zoom:12,n:[Math.sign(lx),0,0]});return g};
const uOut=[[29.6,0],...arc(W-RC,RC,RC,270,360),[W,21.7]],bOut=[[-29.1,H],...arc(-W+RC,H-RC,RC,90,180),[-W,2.8]];
for(const o of [0,1]){k.extra('usbopen',cover([W-.6,21.7],uOut,W+.02,8.4,Math.PI/2,'usbcover','usbrelease',8,4.5,0,o),!o);k.extra('batopen',cover([-W+.6,2.8],bOut,-W-.02,16.1,-Math.PI/2,'batcover','batrelease',9.7,5.8,1,o),!o)}
/* USB-C side with the cover open */
{const g=face(root,UX,10.8,0,Math.PI/2);g.add(rbox(18.2,12.4,.08,1.6,LINE,0));put(g,frame(18.6,12.8,.35,.35,1.8,SEAL));const u=G(g,2.8,.9,.05);u.add(frame(5.2,10.6,.3,1,2.5,DARK));put(u,frame(3.4,9.1,.4,.25,1.7,METAL));put(u,rbox(2.9,8.6,.1,1.45,HOLE,0));put(u,rbox(.7,6.6,.3,.3,DARK,0));k.part('usb',u,{zoom:11,el:-.3})}
/* battery side with the cover open: battery on the rear side, card slot and card mark beside it */
{const g=face(root,BX,0,0,-Math.PI/2);put(g,frame(18.6,38.2,.12,.12,1.4,LINE),0,22.4,0);const b=G(g,-3,23.5,0);b.add(rbox(12.2,35.4,.1,1.3,LINE,0));put(b,rbox(11.9,35.1,.3,1.2,q3('#161717',.8),.1));put(b,rbox(6.9,13.2,.05,.8,LINE,0),0,7.8,.3);put(b,rbox(6.7,13,.06,.75,q3('#101111',.9),0),0,7.8,.3);k.part('battery',b,{zoom:13});
 const s=G(g,4.35,28.4,0);s.add(rbox(2.3,12.8,.12,.5,RIM,0));put(s,rbox(1.5,12.2,.16,.4,HOLE,0));k.part('sd',s,{zoom:11});
 const m=G(g,5.6,18.1,.02);m.add(plate([[-1.2,-1.1],[1.2,-1.1],[1.2,1.1],[-.4,1.1],[-1.2,.5]],.05,k.mat(INK),0));put(m,plate([[-.35,-.5],[.5,0],[-.35,.5]],.04,BODY,0),0,-.1,.05)}
/* -- base -- */
{const f=G(root,0,0,0);f.rotation.x=Math.PI/2;/* seen from below: x keeps its sign, y is +z */
 const at=(x,z,h=0)=>G(f,x,z,h);
 {const g=at(0,0);g.add(rbox(36.8,19.3,.05,1.5,LINE,0));put(g,rbox(36.5,19,.08,1.4,SIDE,0));for(const x of [14.45,-14.45])put(g,box(.16,19,.1,LINE),x,0,.05);
  for(const s of [1,-1]){const t=plate([[-1.25*s,-2.65],[1.25*s,-2.2],[1.25*s,2.2],[-1.25*s,2.65]][s>0?'slice':'reverse'](),.35,RIM,.05);put(g,t,16.7*s,0,.05)}}
 for(const [x,w] of [[19.9,3],[-20.5,4.1]]){const g=at(x,0);g.add(rbox(w,10.5,.09,.4,LINE,0));put(g,rbox(w-.35,10.1,.12,.35,HOLE,0));k.part('slot',g,{zoom:7});k.extra('mount',g,true)}
 {const g=at(25.45,0);g.add(rbox(8.2,19.2,.07,.8,LINE,0));put(g,rbox(7.9,18.9,.1,.7,SIDE,0));for(const z of [-3.5,3.5]){const m=G(g,0,z,.1);m.add(rbox(5.6,5.6,.05,2.75,SIDE,0));k.part('mic',m,{zoom:6})}}
 {const g=at(-25.3,0);g.add(cyl(.78,.06,HOLE,{seg:24}));k.part('pressure',g,{zoom:5})}
 const l=box(.14,19.4,.06,LINE);put(f,l,-28.5,0,0)}
/* -- quick-release adapter mount (p. 9): same part and drawing as for the Osmo Action 6 -- */
{const g=G(root),m=new T.Group;g.add(m);m.scale.setScalar(.97);const D=20;const a=[...arc(17.3,-3.4,3.4,0,90,8),...arc(-17.3,-3.4,3.4,90,180,8),...arc(-18.1,-7.8,2.6,180,270,6),[-14.2,-10.4],[-13.6,-10.1],[13.6,-10.1],[14.2,-10.4],...arc(18.1,-7.8,2.6,270,360,6)].map(([x,y])=>[Math.max(-20.6,Math.min(20.6,x)),y-.25]);
 put(m,plate(a,D,SIDE,.4),0,0,-D/2);for(const s of [-1,1])for(const z of [1,-1]){const p=cyl(.8,.12,METAL,{seg:24});if(z<0)p.rotation.y=Math.PI;put(m,p,s*17.4,-3.6,z*D/2)}
 for(const s of [-1,1]){const p=[[20.3,-5.1],[22.1,-7],[22.1,-10.4],[21.3,-11.9],[19.4,-11.9],[18.2,-10.4],[20.3,-9.4]].map(([x,y])=>[s*x,y]);put(m,plate(s>0?p.reverse():p,14,RIM,.25),0,0,-7);const c=[[19.7,-3],[19.7,1.1],[17.6,1.1],[17.6,.35],[18.7,.35],[18.7,-3]].map(([x,y])=>[s*x,y]);put(m,plate(s>0?c:c.reverse(),9,RIM,.08),0,0,-4.5)}
 /* two legs, round at the screw */
 for(const [x0,x1] of [[-4.9,-1.9],[1.75,4.9]]){const pts=[[-7.4,-10],...arc(0,-24.1,7,180,360,20),[7.4,-10]],s=k.shape(pts.map(p=>p.map(v=>v*S)));const h=new T.Path;h.absarc(0,-24.1*S,2.5*S,0,Math.PI*2,true);s.holes.push(h);const o=k.ext(s,(x1-x0)*S,SIDE,.2*S);o.rotation.y=Math.PI/2;put(m,o,x0,0,0)}
 k.part('adapter',m,{zoom:11});k.extra('mount',g)}
};
