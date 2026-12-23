/* DJI Osmo Action 6, 3D model. Scale: 0.12 units per mm. Overall size from the DJI specs page: 72.8 x 47.2 x 33.1 mm.
 Front measured from the square-on drawing on p. 7, base from the square-on drawing on p. 6. Rear, top and sides: camera position solved from the
 body corners in the angled drawings on p. 1, 6 and 11, then each part read back on its own face. Mount: p. 7, its depth from p. 8.
 All numbers below are mm: x = 0 the middle of the body, y = 0 its underside, z = 0 its middle, +z the lens side. */
const ACTION6=(k)=>{
const T=k.T,S=.12,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#1f2124',.78),SIDE=BODY,DARK=q3('#111111',.7),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),LINE=q3('#0a0a0b',.9,{envMapIntensity:.2}),RIM=BODY,LRING=q3('#201e1b',.5),FACE=q3('#1a1b1a',.45),SEAL=q3('#151616',.95),INK='#c9cecf',DARKINK='#070707';
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m);
const W=35.7,H=46.3,RC=5.3,SH=10.75,ZF=13.8;
const arc=(x,y,r,a,b,n=10)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*rad;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
const outline=(x0,x1,y0,y1,r)=>[...arc(x1-r,y1-r,r,0,90),...arc(x0+r,y1-r,r,90,180),...arc(x0+r,y0+r,r,180,270),...arc(x1-r,y0+r,r,270,360)];
/* smooth skin through outlines at several depths */
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,0],[rings.length-1,1]]){const o=v.length/3;let cx=0,cy=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,rings[r][0][2]*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+i,o+(i+1)%n):ix.push(o+n,o+(i+1)%n,o+i)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
const root=G(k.scene,0,-H/2,0);
/* -- body: front plate, rear plate and the middle part with room for the two side covers -- */
const q=t=>1-Math.sqrt(Math.max(0,1-t*t)),sec=(z,l,r,y)=>outline(-W+l,W-r,y,H-y,RC-Math.max(l,r,y)*.4).map(p=>[...p,z]);
root.add(skin([0,.2,.4,.6,.75,.88,.96,1].map(t=>sec(SH+(ZF-SH)*t,3.3*q(t),.35*q(t),.35*q(t))),BODY));
root.add(skin([1,.96,.88,.75,.6,.4,.2,0].map(t=>sec(-SH-(ZF-SH)*t,1.6*q(t),1.6*q(t),.5*q(t))),BODY));
const BX=-W+4.6,UX=W-4.2;
{const c=RC,p=[[29.9,0],[29.9,3.2],[UX,4.4],[UX,20.4],[W,21.8],[W,H-c],...arc(W-c,H-c,c,0,90),[-29.6,H],[-29.6,H-1.4],[BX,H-3.4],[BX,3.5],[-W,3.5],...arc(-W+c,c,c,200,270)];const o=plate(p,2*SH,BODY,0);put(root,o,0,0,-SH);
 for(const z of [-SH,SH]){const l=box(2*(W-RC),.1,.12,LINE);put(root,l,0,-.01,z);put(root,box(2*(W-RC),.1,.12,LINE),0,H,z)}}
/* face helpers: x to the right and y up when you look at that side */
const face=(p,x,y,z,ry,rx=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');return g};
/* -- front -- */
{const g=G(root,-16.5,25.3,ZF);g.add(rbox(32,33.6,.12,2.3,LINE,0));put(g,rbox(31.7,33.3,.22,2.2,GLOSS,.05));k.part('frontscreen',g,{zoom:9})}
/* printed text, stretched to the measured width and height of the letters */
const print=(t,x,y,w,h)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.font='500 400px Barlow,Arial,sans-serif';const m=g.measureText(t),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;g.setTransform(c.width/mw,0,0,c.height/mh,m.actualBoundingBoxLeft*c.width/mw,m.actualBoundingBoxAscent*c.height/mh);g.fillStyle=DARKINK;g.fillText(t,0,0);const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:tx,transparent:true}));o.userData.ink=1;return put(root,o,x,y,ZF+.03)};
print('ACTION',-22.6,4.3,18.8,3.8);print('6',26.2,5.7,5.6,7.6);
const mhole=(p,w,h,o)=>{const g=new T.Group;p.add(g);g.add(rbox(w,h,.08,Math.min(w,h)/2,LINE,0));put(g,rbox(w-.45,h-.45,.1,Math.min(w,h)/2-.22,HOLE,0));k.part('mic',g,{zoom:6,...o});return g};
mhole(G(root,-11.2,4.4,ZF-.01),1.6,3);
{const g=G(root,-5.35,4.55,ZF);g.add(rbox(8.3,5.9,.1,2,LINE,0));put(g,rbox(7.9,5.5,.2,1.85,GLOSS,.05));put(g,rbox(4.7,3.2,.06,1,q3('#c4c4c0',.6),0),.95,0,.2);k.part('ct',g,{zoom:6})}
{const L=[19.4,30.35],g=G(root,...L,ZF-.2);const c=new T.Group;g.add(c);c.add(k.tube(16.1*S,16.8*S,15.2*S,1*S,DARK));put(c,k.tube(16.8*S,16.8*S,15.2*S,3.6*S,LRING),0,0,1);put(c,k.tube(16.8*S,15.9*S,15.2*S,1*S,LRING),0,0,4.6);for(let i=0;i<48;i++){const a=i*7.5*rad,t=rbox(1.3,.45,2.4,.2,LRING,.05);t.rotation.z=a;put(c,t,-Math.sin(a)*16.75,Math.cos(a)*16.75,.3)}
 k.part('cover',c,{zoom:8});const l=G(g);l.add(cyl(15.2,4.9,GLOSS));/* face of the lens as in the product photo: grey ring with three texts, black window, small lens */
 put(l,cyl(15,.12,FACE),0,0,4.86);put(l,cyl(8.4,.1,GLOSS),0,0,4.96);put(l,ring(8.45,8.3,.06,DARK),0,0,5.02);put(l,ring(1.95,1.75,.05,FACE),0,0,5.05);put(l,ring(.9,.75,.05,FACE),0,0,5.05);
 {const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),u=1024/30;x.fillStyle='#d8dad8';x.font=`500 ${1.9*u}px Barlow,Arial,sans-serif`;x.textAlign='center';x.textBaseline='middle';for(const [t,m] of [['F2.0 - 4.0',0],['1/1.1"',120],['FOV155°',-120]]){let w=0;const ws=[...t].map(q=>x.measureText(q).width+.12*u),W=ws.reduce((a,b)=>a+b);[...t].forEach((q,i)=>{const a=(w+ws[i]/2-W/2)/(12.9*u);w+=ws[i];x.save();x.translate(512,512);x.rotate(m*rad+a);x.fillText(q,0,-12.9*u);x.restore()})}
  const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(30*S,30*S),new T.MeshStandardMaterial({map:tx,transparent:true,roughness:.7}));o.userData.ink=1;put(l,o,0,0,5.02)}k.part('lens',l,{zoom:8})}
/* -- rear: glass panel 64 x 39.4 mm, picture 55.5 x 31.2 mm (2.5 inch, 400 x 712) -- */
let shown={};
{const g=face(root,1.8,22,-ZF,Math.PI);g.add(rbox(64,39.4,.12,2.6,LINE,0));put(g,rbox(63.7,39.1,.22,2.5,GLOSS,.05));put(g,k.screen(55.5*S,31.2*S,1000,(c,w,h,s)=>{shown=s;c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&s.page!=='other')ACTION_UI[s.page||'live'](c,w,h)}),0,0,.26);k.part('rear',g,{zoom:15,n:[0,0,-1]})}
/* -- top -- */
{const g=G(root,-18.7,H,-.6);g.rotation.x=-Math.PI/2;g.add(ring(9.05,8.85,.06,LINE));put(g,cyl(8.85,.85,SIDE,{top:6.6}));const b=new T.Group;g.add(b);put(b,ring(4.95,4.7,.06,LINE),0,0,.85);put(b,cyl(4.7,.1,RIM,{top:4.5}),0,0,.84);k.part('shutter',g,{zoom:8,press:1,n:[0,1,0]})}
{const g=G(root,-7.8,H,-1.3);g.rotation.x=-Math.PI/2;const p=new T.Group;g.add(p);p.add(cyl(.75,.06,LINE,{seg:24}));put(p,cyl(.5,.08,HOLE,{seg:24}));k.part('pressure',p,{zoom:5})}
{const g=G(root,21.4,H,-6);g.rotation.x=-Math.PI/2;mhole(g,8.2,1.7)}
/* -- right side (+x): power button, USB-C cover -- */
{const g=face(root,W,33.5,-.1,Math.PI/2);g.add(rbox(15.4,15.3,.08,3.2,LINE,0));const b=new T.Group;g.add(b);b.add(rbox(15,14.9,.65,3,SIDE,.35));
 const ic=[];for(let i=0;i<=24;i++){const a=(125+i*290/24)*rad;ic.push([Math.cos(a)*1.9*S,(Math.sin(a)*1.9+2.6)*S,.68*S])}const t=k.cable(ic,.24*S,k.mat(INK));b.add(t);put(b,rbox(.48,2.5,.1,.24,k.mat(INK),0),0,4.2,.65);put(b,k.text('QS',{h:3*S,color:INK}),0,-3.6,.68);k.part('power',b,{zoom:7,press:1})}
/* latch: sunk field, sliding tab, arrow and line. up: line above the field; seen from outside, tab left, arrow to the right */
const latch=(p,id,w,h,up)=>{const g=new T.Group;p.add(g);g.add(rbox(w,h,.1,1.7,LINE,0));put(g,rbox(w-.4,h-.4,.12,1.5,HOLE,0));put(g,rbox(w*.4,h-1,.42,1,RIM,.15),-w*.24,0,0);put(g,plate([[-.75,-1],[.9,0],[-.75,1]],.06,k.mat(INK),0),w*.32,0,.12);put(p,rbox(w*.66,.55,.08,.27,k.mat(INK),0),-w*.02,up?h/2+1.7:-h/2-1.5,0);k.part(id,g,{zoom:6});return g};
/* cover shell that follows the outline of the body, in the frame of its hinge */
const shell=(p,out,z0,z1,m)=>{const inn=out.map(([x,y],i)=>{const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [x-dy/l*1.3,y+dx/l*1.3]});const o=plate([...out,...inn.reverse()],z1-z0,m,.12);return put(p,o,0,0,z0)};
const cover=(hinge,out,lx,ly,ry,id,rid,w,h,up,open)=>{const g=G(root,...hinge,0),c=new T.Group;g.add(c);const L=out.map(([x,y])=>[x-hinge[0],y-hinge[1]]);shell(c,L,-10.6,10.6,SIDE);const l=face(g,lx-hinge[0],ly-hinge[1],up?-.75:0,ry);latch(l,rid,w,h,up);
 if(open){/* the seal on the inside: a long rounded pad */const pad=rbox(9.4,up?23:9,1.5,4.6,SEAL,.4),s=face(c,(lx>0?-1:1)*1.25+lx-hinge[0],(up?24:12.4)-hinge[1],0,-ry);s.add(pad);g.rotation.z=Math.PI/2}k.part(id,c,{zoom:12,n:[Math.sign(lx),0,0]});return g};
const uOut=[[29.9,0],...arc(W-RC,RC,RC,270,360),[W,21.6]],bOut=[[-29.6,H],...arc(-W+RC,H-RC,RC,90,180),[-W,3.6]];
for(const o of [0,1]){k.extra('usbopen',cover([W-.6,21.6],uOut,W+.02,10,Math.PI/2,'usbcover','usbrelease',10.4,6.2,0,o),!o);k.extra('batopen',cover([-W+.6,3.6],bOut,-W-.02,16.4,-Math.PI/2,'batcover','batrelease',11.5,7.2,1,o),!o)}
/* USB-C side with the cover open */
{const g=face(root,UX,12.4,0,Math.PI/2);g.add(rbox(19.6,13.4,.08,2,LINE,0));put(g,frame(20.2,14,.35,.4,2.2,SEAL));const u=G(g,2.1,-.7,.05);u.add(frame(3.6,9.4,.35,.3,1.8,METAL));put(u,rbox(3,8.8,.1,1.5,HOLE,0));put(u,rbox(.7,6.6,.3,.3,DARK,0));k.part('usb',u,{zoom:11,el:-.3})}
/* battery side with the cover open: battery on the rear side, card slot beside it */
{const g=face(root,BX,24.6,0,-Math.PI/2);const b=G(g,-4.6,.1,0);b.add(rbox(10,37.6,.1,1.2,LINE,0));put(b,rbox(9.4,37,.14,1,HOLE,0));k.part('battery',b,{zoom:13});const s=G(g,3,-8.7,0);s.add(rbox(2.6,12,.12,.4,RIM,0));put(s,rbox(1.3,11.2,.16,.2,HOLE,0));k.part('sd',s,{zoom:11})}
/* -- base -- */
{const f=G(root,0,0,0);f.rotation.x=Math.PI/2;/* seen from below: x keeps its sign, y is +z */
 const at=(x,z,h=0)=>G(f,x,z,h);
 {const g=at(24.8,0);for(const z of [-3.6,-1.1,1.35,3.85])put(g,rbox(3.2,1.35,.08,.67,HOLE,0),0,z,0);k.part('speaker',g,{zoom:6})}
 {const g=at(-.85,0);g.add(rbox(35,18.7,.05,1.7,LINE,0));put(g,rbox(34.6,18.3,.08,1.6,SIDE,0));for(const x of [13.55,-13.55])put(g,box(.16,18.2,.1,LINE),x,0,.05)}
 for(const [x,w,px] of [[18.65,4.1,14.95],[-19.7,2.8,-16.6]]){const g=at(x,0);g.add(rbox(w,10.2,.09,.5,LINE,0));put(g,rbox(w-.4,9.8,.12,.4,HOLE,0));const e=Math.sign(x);put(g,plate([[-1.25*e,-1.9],[1.25*e,-2.6],[1.25*e,2.6],[-1.25*e,1.9]].slice()[e>0?'slice':'reverse'](),.35,RIM,.05),px-x,0,.05);k.part('slot',g,{zoom:7})}
 {const g=at(-24.6,0);g.add(rbox(7,18.4,.07,.8,LINE,0));put(g,rbox(6.7,18.1,.1,.7,SIDE,0));for(const z of [-3,2.9]){const m=G(g,0,z,.1);const r=new T.Group;m.add(r);r.add(cyl(2.3,.05,DARK));put(r,cyl(1.9,.07,HOLE));k.part('mic',r,{zoom:6})}}
 const l=box(.14,18.8,.06,LINE);put(f,l,-29.8,0,0)}
/* -- quick-release adapter mount (p. 7) -- */
{const g=G(root),m=new T.Group;g.add(m);const D=20;const a=[...arc(17.3,-3.4,3.4,0,90,8),...arc(-17.3,-3.4,3.4,90,180,8),...arc(-18.1,-7.8,2.6,180,270,6),[-14.2,-10.4],[-13.6,-10.1],[13.6,-10.1],[14.2,-10.4],...arc(18.1,-7.8,2.6,270,360,6)].map(([x,y])=>[Math.max(-20.6,Math.min(20.6,x)),y-.25]);
 put(m,plate(a,D,SIDE,.4),0,0,-D/2);for(const s of [-1,1])for(const z of [1,-1]){const p=cyl(.8,.12,METAL,{seg:24});if(z<0)p.rotation.y=Math.PI;put(m,p,s*17.4,-3.6,z*D/2)}
 for(const s of [-1,1]){const p=[[20.3,-5.1],[22.1,-7],[22.1,-10.4],[21.3,-11.9],[19.4,-11.9],[18.2,-10.4],[20.3,-9.4]].map(([x,y])=>[s*x,y]);put(m,plate(s>0?p.reverse():p,14,RIM,.25),0,0,-7);const c=[[19.7,-3],[19.7,1.1],[17.6,1.1],[17.6,.35],[18.7,.35],[18.7,-3]].map(([x,y])=>[s*x,y]);put(m,plate(s>0?c:c.reverse(),9,RIM,.08),0,0,-4.5)}
 /* two legs, round at the screw */
 for(const [x0,x1] of [[-4.9,-1.9],[1.75,4.9]]){const pts=[[-7.4,-10],...arc(0,-24.1,7,180,360,20),[7.4,-10]],s=k.shape(pts.map(p=>p.map(v=>v*S)));const h=new T.Path;h.absarc(0,-24.1*S,2.5*S,0,Math.PI*2,true);s.holes.push(h);const o=k.ext(s,(x1-x0)*S,SIDE,.2*S);o.rotation.y=Math.PI/2;put(m,o,x0,0,0)}
 k.part('adapter',m,{zoom:11});k.extra('mount',g)}
};
