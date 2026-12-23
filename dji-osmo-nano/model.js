/* DJI Osmo Nano with Multifunctional Vision Dock, 3D model. Scale: 0.11 units per mm.
 Sizes from the DJI specs page: camera 57.3 x 29.5 x 28 mm, dock 59.1 x 42.2 x 22.3 mm.
 Measured from the square-on drawings: camera front and base p. 20, camera rear p. 19 and 20, dock screen side p. 9 and 19, mount p. 8.
 Sides, top and rear of the dock: read back from the angled drawings on p. 5 (parallel projection).
 mm everywhere. Dock: y = 0 its underside, +z the screen side. Camera: y = 0 its underside, +z the lens side. */
const NANO=(k)=>{
const T=k.T,S=.11,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#29292a',.6),DOCK=q3('#1b1b1c',.72),DARK=q3('#0f0f10',.7),LRING=q3('#121212',.6),FACE=q3('#191a19',.45),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),LINE=q3('#080808',.9,{envMapIntensity:.2}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),SEAL=q3('#141515',.95),INK='#c9cecf';
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g},put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),wire=(p,r,m)=>k.cable(p.map(q=>q.map(v=>v*S)),r*S,m);
const face=(p,x,y,z,ry,rx=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');return g};
const corner=(cx,cy,rx,ry,q,N=2.3,n=16)=>Array.from({length:n+1},(_,i)=>{const t=(q+i/n)*Math.PI/2,c=Math.cos(t),s=Math.sin(t);return [cx+Math.sign(c)*Math.pow(Math.abs(c),2/N)*rx,cy+Math.sign(s)*Math.pow(Math.abs(s),2/N)*ry]});
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,0],[rings.length-1,1]]){const o=v.length/3;let cx=0,cy=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,rings[r][0][2]*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+i,o+(i+1)%n):ix.push(o+n,o+(i+1)%n,o+i)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
const q=t=>1-Math.sqrt(Math.max(0,1-t*t)),TT=[0,.2,.4,.6,.75,.86,.94,.985,1];
/* printed text, stretched to the measured size */
const print=(p,t,w,h,col)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.font='500 400px Barlow,Arial,sans-serif';const m=g.measureText(t),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;g.setTransform(c.width/mw,0,0,c.height/mh,m.actualBoundingBoxLeft*c.width/mw,m.actualBoundingBoxAscent*c.height/mh);g.fillStyle=col;g.fillText(t,0,0);const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshStandardMaterial({map:tx,transparent:true,roughness:.7}));o.userData.ink=1;p.add(o);return o};
const root=G(k.scene,0,-34.2,0);
/* ---------- Vision Dock ---------- */
const HW=28.55,HD=39.4,ZD=11.15,D=G(root);
/* right half of the outline, from the middle of the underside up */
const half=[...corner(HW-7.8,8,7.8,8,3,2.3),[HW,20],[HW,28],[28.5,31],[28.3,33],[27.8,34.9],[27,35.8],[26.2,36.3],[25.2,37],[24.6,37.6],[24.2,38.3],[23.85,39.4]];
const DO=[...half,...half.map(([x,y])=>[-x,y]).reverse()],inset=(o,l)=>o.map(([x,y])=>[x*(1-l/HW),HD/2+(y-HD/2)*(1-l/(HD/2))]);
const sx=y=>{for(let i=1;i<half.length;i++){const [x0,y0]=half[i-1],[x1,y1]=half[i];if(y>=y0&&y<=y1&&y1>y0)return x0+(x1-x0)*(y-y0)/(y1-y0)}return HW};
const UZ0=-8.55,UZ1=5.95,UT=28.6;
D.add(skin(TT.map(t=>inset(DO,2.4*q(t)).map(p=>[...p,ZD-2.4+2.4*t])),DOCK));D.add(skin([...TT].reverse().map(t=>inset(DO,2.4*q(t)).map(p=>[...p,-ZD+2.4-2.4*t])),DOCK));
/* middle: solid, with room for the USB-C cover on the right */
{const add=(o,z0,z1)=>put(D,plate(o,z1-z0,DOCK,0),0,0,z0);add(DO,UZ1,ZD-2.4);add(DO,-ZD+2.4,UZ0);
 const i0=DO.findIndex(([x,y])=>x>23.6),i1=DO.findIndex(([x,y])=>y>UT);add([...DO.slice(0,i0),[23.6,1.6],[26.6,4.4],[26.6,UT],[sx(UT),UT],...DO.slice(i1)],UZ0,UZ1)}
/* screen side: glass and touchscreen, 1.96 inch */
{const g=G(D,0,19.2,ZD);g.add(rbox(52.6,33.9,.1,5.4,LINE,0));put(g,rbox(52.3,33.6,.25,5.3,GLOSS,.06));put(g,k.screen(43.9*S,24.8*S,1000,(c,w,h,s)=>{c.fillStyle='#050606';c.fillRect(0,0,w,h);if(s.power!==false&&s.page!=='other')NANO_UI[s.page||'live'](c,w,h)}),0,0,.29);k.part('screen',g,{zoom:12})}
/* other side: smooth panel and the air hole */
{const g=face(D,0,19.2,-ZD,Math.PI);g.add(rbox(52.6,33.9,.06,5.4,LINE,0));put(g,rbox(52.3,33.6,.12,5.3,DOCK,.05));const h=G(g,20.8,6.9-19.2,.12);h.add(cyl(1.05,.05,LINE,{seg:32}));put(h,cyl(.8,.07,HOLE,{seg:32}));k.part('air',h,{zoom:6})}
const dome=(p,id)=>{const g=new T.Group;p.add(g);g.add(ring(6.25,5.95,.08,LINE));const o=k.mesh(new T.LatheGeometry([[5.9,0],[5.75,.45],[5.3,.75],[4.4,.95],[3.85,.95],[3.7,.8],[0,.95]].map(([r,z])=>new T.Vector2(r*S,z*S)),64),DARK);o.rotation.x=Math.PI/2;g.add(o);put(g,ring(3.9,3.7,.06,LINE),0,0,.92);k.part(id,g,{zoom:7,press:1});return g};
/* both ends: quick-release button in its field; on the left also the dock button */
for(const s of [-1,1]){const g=G(D),e=[],P=(y,z)=>[s*(sx(y)+.04),y,z];const y0=29.7,y1=37.6,zb=6.8,zt=6;for(let i=0;i<=10;i++)e.push(P(y0,-zb+i*zb*.2));for(let i=1;i<=12;i++){const y=y0+(y1-y0)*i/12;e.push(P(y,zb+(zt-zb)*i/12))}for(let i=1;i<=10;i++)e.push(P(y1,zt-i*zt*.2));for(let i=1;i<=12;i++){const y=y1-(y1-y0)*i/12;e.push(P(y,-(zt+(zb-zt)*i/12)))}g.add(wire(e,.13,LINE));
 const b=face(g,s*26.55,33.05,0,s*Math.PI/2);b.add(rbox(8.2,3.9,3,1.3,DARK,.35));put(b,frame(9,4.7,.05,.3,1.6,LINE),0,0,1.8);k.part('release',b,{zoom:7,press:1})}
dome(face(D,-HW,15,.2,-Math.PI/2),'dockbtn');
/* USB-C side with the cover open: port and card slot */
{const g=face(D,26.6,0,0,Math.PI/2);put(g,frame(13.6,23.6,.2,.25,2.2,LINE),1.2,15.4,0);const u=G(g,-1.25,15.5,0);u.add(frame(3.5,9.6,.35,.3,1.7,METAL));put(u,rbox(2.9,9,.1,1.4,HOLE,0));put(u,rbox(.7,6.6,.3,.3,DARK,0));k.part('usb',u,{zoom:9});
 const c=G(g,-4.9,15.2,0);c.add(rbox(1.5,12.9,.12,.4,LINE,0));put(c,rbox(1,12.3,.15,.2,HOLE,0));k.part('sd',c,{zoom:9})}
/* the cover: straight along the side, round at the lower corner. s 0 closed, 1 open */
const cover=o=>{const hx=HW-.5,hy=UT-.3,g=G(D,hx,hy,0),c=new T.Group;g.add(c);const out=[...DO.filter(([x,y])=>x>23.6&&y<UT-.2),[HW,UT-.1]],inn=out.map(([x,y],i)=>{const a=out[Math.max(0,i-1)],b=out[Math.min(out.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;return [x-dy/l*1.4,y+dx/l*1.4]});
 put(c,plate([...out,...inn.reverse()].map(([x,y])=>[x-hx,y-hy]),UZ1-UZ0-.2,DOCK,.12),0,0,UZ0+.1);for(const z of [UZ0,UZ1])c.add(wire(out.map(([x,y])=>[x-hx+.02,y-hy,z]),.09,LINE));
 if(o){const p=face(c,HW-1.4-hx,15.4-hy,(UZ0+UZ1)/2,-Math.PI/2);p.add(rbox(11.6,20,1.5,2.4,SEAL,.4));g.rotation.z=103*rad}k.part('usbcover',c,{zoom:o?13:10,n:o?[0,.6,1]:[1,0,0]});return g};
k.extra('usbopen',cover(0),true);k.extra('usbopen',cover(1));
/* top: panel, contacts, two locking clips */
const FR=(w,h,r)=>{const f=frame(w,h,.05,.12,r,LINE);return f};
const clips=(p,y,cz=-.63)=>{const U=G(p,0,y,cz);for(const s of [-1,1]){const g=G(U);const w=box(8.4,.06,11.3,HOLE);put(g,w,s*18.8,0,0);
  const ho=[[20.1,-1],[20.9,2.45],[20.5,2.75],[18.3,3.15],[17.75,2.95],[17.75,2.45],[19.25,1.85],[19.35,1.5],[18.9,-1]].map(([x,v])=>[s*x,v]);put(g,plate(s>0?ho.reverse():ho,10.3,DARK,.12),0,0,-5.15);
  const ca=[[18.2,-.3],[17.9,1.1],[16.1,1.1],[15.4,-.3]].map(([x,v])=>[s*x,v]);put(g,plate(s>0?ca:ca.reverse(),4.8,DARK,.05),0,0,-2.4);k.part('clip',g,{zoom:8,el:.5})}
 const c=G(U);c.rotation.x=-Math.PI/2;c.add(rbox(11,13.85,.35,1.7,DARK,.1));for(const x of [-2.8,0,2.8])for(const v of [-4.2,-1.4,1.4,4.2])put(c,cyl(.95,.08,METAL,{seg:28}),x,v,.35);k.part('contacts',c,{zoom:7,n:[0,1,.5]});return U};
{const f=G(D,0,HD+.01,-.63);f.rotation.x=-Math.PI/2;f.add(FR(46.6,14.9,2.4))}
clips(D,HD);
/* ---------- camera ---------- */
const CW=28.5,CH=28.4,CZ=11.75,cam=G(root,0,HD,0);
/* l, r, v: how far the outline goes in on the left, on the right, and at top and bottom */
const CO=(l,r,v)=>{const x0=-CW+l,x1=CW-r,a=8.2-l*.35,b=10-v*.5;return [...corner(x1-8.2,CH-v-b,8.2,b,0),...corner(x0+a,CH-v-b,a,b,1),...corner(x0+a,v+b,a,b,2),...corner(x1-8.2,v+b,8.2,b,3)]};
cam.add(skin(TT.map(t=>CO(6.4*q(t),.6*q(t),.5*q(t)).map(p=>[...p,CZ-4+4*t])),BODY));put(cam,plate(CO(0,0,0),2*CZ-6.4,BODY,0),0,0,-CZ+2.4);cam.add(skin([...TT].reverse().map(t=>CO(6*q(t),6*q(t),1.6*q(t)).map(p=>[...p,-CZ+2.4-2.4*t])),BODY));
{const o=CO(0,0,-.02);cam.add(wire([...o,o[0]].map(([x,y])=>[x,y,-CZ+2.4]),.07,LINE))}
/* lens with its protective cover */
{const g=G(cam,14.4,14.1,CZ),c=new T.Group;g.add(c);const lathe=(p,m)=>{const o=k.mesh(new T.LatheGeometry(p.map(([r,z])=>new T.Vector2(r*S,z*S)),96),m);o.rotation.x=Math.PI/2;const h=new T.Group;h.add(o);return h};
 c.add(lathe([[13.7,0],[14.25,.4],[14,3.7],[13.6,4.05],[12.7,4.05],[12.5,3.7]],LRING));for(let i=0;i<54;i++){const a=i*Math.PI/27,t=rbox(1,.4,2.6,.18,LRING,.05);t.rotation.z=a;put(c,t,-Math.sin(a)*14.05,Math.cos(a)*14.05,.6)}k.part('cover',c,{zoom:8});
 /* inside, from the product photo: grey ring, black window, small lens; clear dome 0.4 mm proud */
 const l=G(g);l.add(cyl(12.6,3.6,FACE));put(l,cyl(7.8,.08,GLOSS),0,0,3.6);put(l,ring(7.9,7.7,.05,DARK),0,0,3.66);put(l,ring(3.1,2.9,.05,FACE),0,0,3.68);put(l,ring(1.3,1.05,.05,FACE),0,0,3.68);const d=[];for(let i=0;i<=16;i++){const r=12.6*(1-i/16);d.push([r,4.42-.5*(r/12.6)**2])}const dm=lathe(d,q3('#10160f',.05,{transparent:true,opacity:.22,envMapIntensity:1}));dm.children[0].castShadow=false;l.add(dm);k.part('lens',l,{zoom:8})}
const hole=(p,r)=>{const g=new T.Group;p.add(g);g.add(cyl(r,.05,LINE,{seg:32}));put(g,cyl(r*.8,.07,HOLE,{seg:32}));return g};
k.part('mic',hole(G(cam,-15.45,14.2,CZ),.65),{zoom:6});
/* status LED: upright bar. The clear window around it is from the product photo */
{const g=G(cam,-22.5,14.2,CZ-.35);g.add(frame(4,7.4,.5,.12,1.3,LINE));put(g,k.screen(.95*S,3.9*S,64,(c,w,h,s)=>{c.fillStyle=s.power===false?'#1c1e1e':s.rec?'#ff2a2a':'#1ec654';c.fillRect(0,0,w,h)}),0,0,.46);k.part('led',g,{zoom:6})}
{const g=G(cam,-11.1,CH,0);g.rotation.x=-Math.PI/2;dome(g,'cambtn');g.traverse(o=>{if(o.material==DARK)o.material=BODY})}
{const g=face(cam,CW,14.2,0,Math.PI/2);k.part('mic',hole(G(g,-3.6),.75),{zoom:6});k.part('buzzer',hole(G(g,4.2),.75),{zoom:6})}
put(cam,(()=>{const g=new T.Group;print(g,'NANO',22.8,5.4,INK);g.rotation.y=Math.PI;return g})(),0,14.2,-CZ-.04);
/* underside: recessed plate, two slots and the contacts */
{const f=G(cam,0,0,0);f.rotation.x=Math.PI/2;const at=(x,z,h=0)=>G(f,x,z,h);put(f,FR(47.7,14.95,2.5),0,-.63,0);for(const s of [-1,1]){const g=at(s*18.6,-.66);g.add(rbox(8.6,11.4,.05,.8,LINE,0));put(g,rbox(8.2,11,.07,.7,HOLE,0));put(g,box(.2,11,.1,DARK),s*.8,0,.05);const t=plate([[-1.25,-2.1],[1.25,-2.6],[1.25,2.6],[-1.25,2.1]],.3,DARK,.05);if(s>0)t.rotation.z=0;else t.rotation.z=Math.PI;put(g,t,s*-.45,0,.06);k.part('slot',g,{zoom:8,n:[0,1,.95]})}
 const c=at(0,-.63);c.add(rbox(11,13.85,.1,1.7,DARK,.03));for(const x of [-2.8,0,2.8])for(const v of [-4.2,-1.4,1.4,4.2])put(c,cyl(.95,.06,METAL,{seg:28}),x,v,.1);k.part('camcontacts',c,{zoom:8,n:[0,1,.95]})}
/* the two switches above the model move the camera */
{const m=new T.Group,n=new T.Group;root.add(m,n);m.addEventListener('added',()=>cam.rotation.y=Math.PI);m.addEventListener('removed',()=>cam.rotation.y=0);n.addEventListener('added',()=>cam.position.y=(HD+22)*S);n.addEventListener('removed',()=>cam.position.y=HD*S);k.extra('turn',m);k.extra('apart',n)}
/* ---------- magnetic ball-joint adapter mount, p. 8 ---------- */
{const g=G(root,0,0,0),m=new T.Group;g.add(m);const Z=15,a=[[20,-9.8],[20,-4.2],...corner(16,-4.2,4,4.2,0,2),...corner(-16,-4.2,4,4.2,1,2),[-20,-9.8]];put(m,plate(a.reverse(),Z,DOCK,.3),0,0,-Z/2-.63);
 for(const s of [-1,1]){const p=[[19,-2.2],[20.4,-2.9],[21.6,-4.2],[21.6,-9.3],[19,-9.3]].map(([x,y])=>[s*x,y]);put(m,plate(s>0?p.reverse():p,9,DARK,.2),0,0,-5.1);for(const z of [1,-1]){const c=G(m,s*17.05,-3.35,z*Z/2-.63+z*.02);if(z<0)c.rotation.y=Math.PI;c.add(ring(.75,.45,.06,METAL))}}
 const t=G(m,0,-4.15,Z/2-.63+.06);print(t,'OSMO',13.8,3.3,INK);
 const up=(r,h,mt,y,o)=>{const c=cyl(r,h,mt,o);c.rotation.x=-Math.PI/2;return put(m,c,0,y,-.63)};up(4.1,13.2,DARK,-23);const b=k.mesh(new T.SphereGeometry(4.1*S,32,20),DARK);put(m,b,0,-23,-.63);
 /* socket with a round notch at the front and back */
 {const v=[],ix=[],N=240;for(let i=0;i<=N;i++){const u=i/N*2*Math.PI,x=Math.sin(u)*12.6,in_=Math.abs(x)<6.35,t=in_?-22.4-Math.sqrt(Math.max(0,6.35**2-x*x)):-17.8,c=in_?0:1.5;for(const [r,y] of [[12.6,-39.6],[12.6,t-c],[12.6-c,t],[9.6,t],[9.6,-39.6]])v.push(Math.sin(u)*r*S,y*S,Math.cos(u)*r*S)}for(let i=0;i<N;i++)for(let j=0;j<4;j++){const a=i*5+j,b=a+5;ix.push(a,b,a+1,b,b+1,a+1)}
  let ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge=ge.toNonIndexed();ge.computeVertexNormals();const o=k.mesh(ge,DOCK);o.material=o.material.clone();o.material.side=T.DoubleSide;put(m,o,0,0,-.63);up(9.6,.3,HOLE,-29)}
 up(8.6,.01,DARK,-39.7);const cup=k.mesh(new T.LatheGeometry([[0,-39.6],[8.6,-39.6],[9.2,-42.3],[10,-43],[25.8,-53.6],[26.1,-54.1],[25.8,-54.5],[0,-54.5]].map(([r,y])=>new T.Vector2(r*S,y*S)),72),SEAL);cup.material=cup.material.clone();cup.material.side=T.DoubleSide;put(m,cup,0,0,-.63);k.part('mount',m,{zoom:15});k.extra('mount',g)}
};
