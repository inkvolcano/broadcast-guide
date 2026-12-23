/* DJI Osmo Action (2019), 3D model. Scale: 0.12 units per mm. Overall size from DJI's support page: 65 x 42 x 35 mm.
 Measured from the square-on drawings in the manual: base p. 4, side p. 6 and 7, top p. 7, rear p. 8, and from DJI's product photo of the front.
 The speaker side is read from the angled drawing on p. 4, the battery from the drawing on p. 5.
 All numbers below are mm: x = 0 the middle of the body, y = 0 its underside, z = 0 halfway its depth without the lens, +z the lens side. */
const ACTION1=(k)=>{
const T=k.T,S=.12,rad=Math.PI/180;
/* colors read from DJI's own product photo (see sources) */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#4f5153',.8),DARK=q3('#101111',.7),GLOSS=q3('#060707',.14,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a7adb0',{metalness:.8,roughness:.32}),LINE=q3('#0c0c0d',.9,{envMapIntensity:.2}),RIM=q3('#484a4c',.75),KNOB=q3('#3d3f41',.6),FACE=q3('#1a1b1b',.5),FACE2=q3('#242525',.6),LENS=q3('#13241f',.08,{metalness:.3,envMapIntensity:.9}),SEAL=q3('#151616',.95),BAT=q3('#484a4c',.8),INK='#c9cecf',LEDG='#04c522',LEDR='#e8323c';
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m);
const W=32.2,H=41,RC=4.6,ZF=13;
const arc=(x,y,r,a,b,n=10)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*rad;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
const outline=(x0,x1,y0,y1,r)=>[...arc(x1-r,y1-r,r,0,90),...arc(x0+r,y1-r,r,90,180),...arc(x0+r,y0+r,r,180,270),...arc(x1-r,y0+r,r,270,360)];
/* smooth skin through outlines at several depths */
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,0],[rings.length-1,1]]){const o=v.length/3;let cx=0,cy=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,rings[r][0][2]*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+i,o+(i+1)%n):ix.push(o+n,o+(i+1)%n,o+i)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
const root=G(k.scene,0,-H/2,0);
const face=(p,x,y,z,ry,rx=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');return g};
/* -- body: outlines at several depths. The lens side stays wide, the other edges are rounded (top drawing p. 7, side drawing p. 7) -- */
const q=t=>1-Math.sqrt(Math.max(0,1-t*t)),sec=(z,l,r,b,t)=>outline(-W+l,W-r,b,H-t,RC-Math.min(1.5,Math.max(l,r,b,t)*.35)).map(p=>[...p,z]);
const BX0=-26.6,BX1=12.8,BZ0=-9.4,BZ1=6.1,UZ0=-9.3,UZ1=7.8,UH=21.9;
root.add(skin([0,.25,.45,.62,.76,.88,.96,1].map(t=>sec(8.05+(ZF-8.05)*t,3.9*q(t),.35*t,Math.max(0,(t-.45)/.55)*3.1,.5*t)),BODY));
root.add(skin([1,.97,.9,.78,.6,.4,.2,0].map(t=>sec(-9.3-3.7*t,1.5*q(t),1.5*q(t),1.6*q(t),1*t)),BODY));
/* middle part, in slices so that the battery compartment and the USB-C corner can stay open */
{const c=RC,UX=W-3.6,top=[...arc(W-c,H-c,c,0,90),...arc(-W+c,H-c,c,90,180)];
 const full=[[BX1,0],[W-c-.1,0],[W-c-.1,2],[UX,2.2],[UX,UH],[W,UH],...top,...arc(-W+c,c,c,180,270),[BX0,0],[BX0,34],[BX1,34]];
 put(root,plate(full,BZ1-UZ0,BODY,0),0,0,UZ0);
 put(root,plate([[W-c-.1,0],[W-c-.1,2],[UX,2.2],[UX,UH],[W,UH],...top,...arc(-W+c,c,c,180,270)],UZ1-BZ1,BODY,0),0,0,BZ1);
 put(root,plate(outline(-W,W,0,H,c),8.1-UZ1,BODY,0),0,0,UZ1);
 for(const z of [-9.32,8.06]){put(root,box(2*(W-RC),.1,.12,LINE),0,H,z)}
 put(root,box(2*(W-RC),.1,.1,LINE),0,-.01,8.85);put(root,box(BX1-BX0,34,.1,HOLE),(BX0+BX1)/2,17,BZ0+.15);put(root,box(BX1-BX0,34,.1,HOLE),(BX0+BX1)/2,17,BZ1-.03)}
/* printed text, stretched to the measured width and height of the letters */
const print=(p,t,x,y,w,h,col,rz=0)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const g=c.getContext('2d');g.font='500 400px Barlow,Arial,sans-serif';const m=g.measureText(t),mw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,mh=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;g.setTransform(c.width/mw,0,0,c.height/mh,m.actualBoundingBoxLeft*c.width/mw,m.actualBoundingBoxAscent*c.height/mh);g.fillStyle=col;g.fillText(t,0,0);const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:tx,transparent:true}));o.userData.ink=1;o.rotation.z=rz;return put(p,o,x,y,.24)};
/* -- front screen: glass 29.6 x 31.7 mm, picture 24.9 mm square (1.4 inch) -- */
{const g=G(root,-12.8,20.3,ZF),b=new T.Group;g.add(b);b.add(rbox(29.9,32,.12,2.5,LINE,0));put(b,rbox(29.6,31.7,.22,2.4,GLOSS,.05));put(b,k.screen(24.9*S,24.9*S,563,(c,w,h,s)=>ACTION1_UI.front(c,w,h,s)),0,.6,.26);k.part('frontscreen',b,{zoom:9})}
/* -- name plate, status LED and vent under the lens -- */
{const g=G(root,16,9.4,ZF);g.add(rbox(19.4,3,.2,.35,q3('#141515',.6),.05));print(g,'OSMO ACTION',0,0,18.3,1.75,'#d3d6d6');
 const l=G(root,26.85,9.35,ZF);l.add(rbox(1.5,2.75,.1,.5,LINE,0));put(l,k.screen(1.1*S,2.4*S,40,(c,w,h)=>{c.fillStyle='#0a0b0b';c.fillRect(0,0,w,h);c.fillStyle=LEDG;c.beginPath();c.arc(w/2,w/2,w/2,Math.PI,0);c.arc(w/2,h-w/2,w/2,0,Math.PI);c.fill()}),0,0,.13);k.part('led2',l,{zoom:6});
 const v=G(root,16.9,5.75,ZF);v.add(rbox(21.2,3.1,.14,.4,HOLE,0));put(v,frame(21.2,3.1,.24,.3,.4,DARK));for(let i=0;i<14;i++)put(v,rbox(.42,2.3,.2,.1,RIM,.05),-9.85+i*1.515,0,.04);k.part('vent',v,{zoom:8})}
/* -- lens: boss, turning cap with ridges, glass -- */
{const g=G(root,17.65,26,ZF-.3);g.add(k.tube(14.6*S,14.1*S,13*S,1.7*S,BODY));const c=G(g,0,0,1.7);
 const n=32,a=2*Math.PI/n,p=[];for(let i=0;i<n;i++)for(const [f,r] of [[-.36,14.75],[-.29,15.4],[.29,15.4],[.36,14.75]]){const t=(i+f)*a;p.push([Math.cos(t)*r*S,Math.sin(t)*r*S])}
 const s=k.shape(p),h=new T.Path;h.setFromPoints(Array.from({length:97},(_,i)=>new T.Vector2(Math.cos(-i*Math.PI/48)*14*S,Math.sin(-i*Math.PI/48)*14*S)));s.holes.push(h);put(c,k.ext(s,6.1*S,KNOB,.12*S),0,0,.7);
 c.add(k.tube(14.3*S,14.75*S,14*S,.7*S,KNOB));put(c,k.tube(14.75*S,14.35*S,14*S,.75*S,KNOB),0,0,6.8);
 put(c,cyl(14.05,7.25,GLOSS));k.part('cap',c,{zoom:10});
 const l=G(c,0,0,7.25);l.add(cyl(12.6,.06,FACE));for(let i=0;i<9;i++)put(l,ring(9.05+i*.41,8.95+i*.41,.04,LINE),0,0,.06);put(l,cyl(8.8,.08,FACE2));put(l,cyl(7.2,.12,LENS));put(l,ring(7.3,7.15,.13,DARK));put(l,ring(2.6,2.45,.05,FACE),0,0,.12);put(l,ring(1.65,1.4,.05,FACE),0,0,.12);k.part('lens',l,{zoom:8})}
/* -- rear: glass 60.9 x 37.9 mm, picture 49.8 x 28 mm (2.25 inch, 640 x 360), a little to the left of the middle (p. 8) -- */
{const g=face(root,0,20.5,-ZF,Math.PI),b=new T.Group;g.add(b);b.add(rbox(60.9,37.6,.12,3,LINE,0));put(b,rbox(60.6,37.3,.22,2.9,GLOSS,.05));put(b,k.screen(49.8*S,28*S,900,(c,w,h)=>{c.fillStyle='#0b0d0e';c.fillRect(0,0,w,h)}),-2.2,.1,.26);k.part('rear',b,{zoom:15})}
/* -- top. The drawing on p. 7 looks down with the lens side up, so the lettering faces the lens -- */
{const f=G(root,0,H,0);f.rotation.set(-Math.PI/2,0,Math.PI,'XYZ');/* x to the left, y to the lens */
 const s=G(f,20.4,-.55,0);s.add(ring(5.75,5.6,.05,LINE));s.add(cyl(5.6,.75,RIM,{top:4.95}));const b=new T.Group;s.add(b);put(b,cyl(4.75,.4,BODY,{top:4}),0,0,.72);put(b,ring(3.95,3.8,.04,LINE),0,0,1.11);put(b,ring(.98,.8,.05,k.mat(INK)),0,0,1.1);put(b,cyl(.24,.05,k.mat(INK),{seg:20}),0,0,1.1);k.part('shutter',s,{zoom:8,press:1});
 const p=G(f,-21.4,-.55,0);p.add(rbox(10.4,10.4,.05,1.7,LINE,0));p.add(rbox(10.1,10.1,.75,1.6,RIM,.35));const d=new T.Group;p.add(d);put(d,rbox(8.4,8.4,.42,1.15,BODY,.2),0,0,.7);const ic=[];for(let i=0;i<=24;i++){const a=(115+i*310/24)*rad;ic.push([Math.cos(a)*1.45*S,(Math.sin(a)*1.45-1.45)*S,1.15*S])}d.add(k.cable(ic,.2*S,k.mat(INK)));put(d,rbox(.32,1.3,.06,.15,k.mat(INK),0),0,-.05,1.11);const t=print(d,'DISP',0,1.85,5.1,1.85,INK);t.position.z=1.14*S;k.part('power',p,{zoom:8,press:1});
 const m=G(f,-.3,0,0);m.add(rbox(25.5,2.6,.05,1.3,LINE,0));put(m,rbox(25.1,2.2,.09,1.1,RIM,0));
 const h=G(m,-11.4,0,.09);h.add(cyl(.62,.05,LINE,{seg:24}));put(h,cyl(.5,.07,HOLE,{seg:24}));k.part('mic1',h,{zoom:6});
 const l=G(m,10.75,0,.09);l.add(rbox(2.7,1.2,.05,.55,LINE,0));put(l,k.screen(2.3*S,.85*S,60,(c,w,h)=>{c.fillStyle='#0a0b0b';c.fillRect(0,0,w,h);c.fillStyle=LEDG;c.beginPath();c.arc(h/2,h/2,h/2,Math.PI/2,Math.PI*1.5);c.arc(w-h/2,h/2,h/2,-Math.PI/2,Math.PI/2);c.fill()}),0,0,.07);k.part('led',l,{zoom:6})}
/* -- side beside the lens (+x): Quick Switch button and USB-C cover -- */
{const g=face(root,W,30.4,-.5,Math.PI/2);g.add(rbox(9.8,9.8,.06,1.8,LINE,0));const b=new T.Group;g.add(b);b.add(rbox(9.5,9.5,.25,1.7,RIM,.15));put(b,rbox(8,8,.3,1.4,BODY,.15),0,0,.22);const t=print(b,'QS',0,0,3.9,2.35,INK);t.position.z=.55*S;k.part('qs',b,{zoom:7,press:1})}
/* cover: hinged at its top edge, swings out and up (p. 4) */
const uOut=[...arc(W-RC,RC,RC,270,360),[W,UH-.15]];
for(const o of [0,1]){const hx=W-.7,hy=UH-.3,g=G(root,hx,hy,0),c=new T.Group;g.add(c);const L=uOut.map(([x,y])=>[x-hx,y-hy]),inn=L.map(([x,y],i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return [x-dy/l*1.3,y+dx/l*1.3]});put(c,plate([...L,...inn.reverse()],UZ1-UZ0-.2,BODY,.12),0,0,UZ0+.1);
 for(const z of [UZ0,UZ1])put(c,box(.06,UH-RC,.12,LINE),W-hx,(UH+RC)/2-hy,z);put(c,box(.06,.12,UZ1-UZ0,LINE),W-hx,-.02+UH-.15-hy,(UZ0+UZ1)/2);
 const l=face(c,W-hx,8.6-hy,-.6,Math.PI/2),r=new T.Group;l.add(r);r.add(frame(8.5,5,.08,.18,1.6,LINE));put(r,rbox(7.6,4,.16,1.2,RIM,.05));k.part('usbrelease',r,{zoom:6});
 if(o){const pad=face(c,W-1.35-hx,10.6-hy,-.7,-Math.PI/2);pad.add(rbox(13.8,11.6,1.2,2,SEAL,.3));g.rotation.z=Math.PI/2}
 k.part('usbcover',c,{zoom:11,n:[1,0,0]});k.extra('usbopen',g,!o)}
/* behind the cover: hinge, seal, USB-C port and card slot (p. 6 and 7) */
{const g=face(root,W-3.6,0,0,Math.PI/2),z0=-(-13+(278.9-256.25)*.549);g.add(rbox(10.3,3.6,1.2,.3,DARK,.1));g.children[0].position.set(.2*S,19.9*S,0);
 const d=G(g,.55,11,0);d.add(frame(14.1,11.9,.5,.35,2,SEAL));put(d,rbox(13.5,11.3,.08,1.8,DARK,0));
 const u=G(g,.55,13.1,.1);u.add(frame(9,4.5,.35,.5,1.8,DARK));put(u,frame(6.6,1.75,.45,.2,.6,METAL));put(u,rbox(6.2,1.4,.1,.5,HOLE,0));put(u,rbox(4.1,.32,.35,.1,DARK,0));k.part('usb',u,{zoom:9});
 const s=G(g,.55,8.4,.1);s.add(frame(11.7,4.1,.3,.16,.3,RIM));put(s,box(11.5,.14,.25,RIM),0,-.65,.1);put(s,rbox(11.4,1.4,.1,.1,HOLE,0),0,-1.3,.02);put(s,plate([[-.75,1.25],[-.75,-.2],[-.45,-.5],[-.45,-1.25],[.95,-1.25],[.95,1.25]].reverse(),.06,k.mat(INK),0),0,.75,.08);k.part('sd',s,{zoom:9})}
/* -- the other side (-x): one groove with microphone, pressure hole and speaker (p. 4) -- */
{const g=face(root,-W,0,-.4,-Math.PI/2);put(g,rbox(3.5,27.6,.05,1.75,LINE,0),0,20,0);put(g,rbox(3.2,27.3,.08,1.6,RIM,0),0,20,0);put(g,rbox(1.9,25.6,.1,.95,LINE,0),0,20.1,0);put(g,rbox(1.7,25.4,.12,.85,DARK,0),0,20.1,0);
 const m=G(g,0,32,.12);m.add(cyl(.5,.06,HOLE,{seg:20}));m.add(ring(.62,.5,.05,RIM));k.part('mic2',m,{zoom:6});
 const h=G(g,0,27.2,.12);h.add(rbox(1.5,5.4,.02,.7,DARK,0));k.part('hole',h,{zoom:6});
 const s=G(g,0,15.9,.12);s.add(rbox(1.5,16.2,.02,.7,DARK,0));for(let i=0;i<14;i++)put(s,cyl(.42,.05,HOLE,{seg:18}),0,-7.6+i*1.17,0),put(s,ring(.52,.42,.04,RIM),0,-7.6+i*1.17,0);k.part('speaker',s,{zoom:7});
 /* battery release button I, on the lower edge */
 const r=face(root,-W+.3,3.3,-.6,-Math.PI/2,.34),b=new T.Group;r.add(b);b.add(rbox(9.9,6.2,.3,.9,LINE,.05));put(b,rbox(9.5,5.8,.34,.8,DARK,.05));put(b,rbox(2.7,4.7,.75,.5,RIM,.12),-.1,0);for(let i=0;i<4;i++)put(b,box(.12,4.3,.06,LINE),-1.05+i*.63,0,.78);put(b,rbox(2.2,.42,.06,.2,k.mat(INK),0),3,0,.34);put(b,plate([[-.45,-.42],[.45,0],[-.45,.42]].map(([x,y])=>[-x,y]).reverse(),.06,k.mat(INK),0),-3.2,0,.34);k.part('batrel1',b,{zoom:6})}
/* -- base, seen from below with the lens side up -- */
{const f=G(root,0,0,0);f.rotation.x=Math.PI/2;/* x keeps its sign, y is +z */const at=(x,z,h=0)=>G(f,x,z,h);
 for(const x of [-27.3,27.3])put(f,box(.14,17.3,.06,LINE),x,-.65,0);put(f,box(14,.12,.06,LINE),20.3,-9.3,0);
 /* the same lines go round the lower corners */for(const [s,z] of [[-1,8],[1,8],[-1,-9.2],[1,-9.2]])f.parent.add(k.cable(arc(s*(W-RC),RC,RC,s>0?272:268,s>0?325:215,8).map(p=>[p[0]*S,p[1]*S,z*S]),.06*S,LINE));put(f,box(13.7,.12,.06,LINE),20.4,5.95,0);put(f,box(.14,15.2,.06,LINE),13.6,-1.7,0);
 const g=at(19.95,-1.7);g.add(frame(9.4,9.4,.1,.16,1.7,LINE));put(g,rbox(9,9,.08,1.6,RIM,0));put(g,rbox(4.7,7.7,.1,1,LINE,0),1.3,0);put(g,rbox(4.4,7.4,.13,.9,DARK,0),1.3,0);const b=new T.Group;g.add(b);put(b,rbox(2.4,7,.6,1.1,RIM,.15),.35,0,.1);for(let i=-4;i<=4;i++)for(const a of [1,-1]){const l=box(2.3,.14,.05,LINE);l.rotation.z=a*.75;put(b,l,.35,i*.68,.7)}
 for(const y of [.55,-.55])put(g,rbox(2.3,.42,.06,.2,k.mat(INK),0),-2.95,y,.08);put(g,plate([[-.45,-.5],[.5,0],[-.45,.5]],.06,k.mat(INK),0),2.6,0,.13);k.part('batrel2',g,{zoom:7})}
/* battery: a wide end that closes the base, and a narrower block (p. 5) */
for(const o of [0,1]){const g=G(root,(BX0+BX1)/2,o?-37:0,(BZ0+BZ1)/2+.05),b=new T.Group;g.add(b);
 const c=rbox(39.1,10.8,15.2,.25,BAT,.1);put(b,c,0,5.45,-7.6);put(b,rbox(34.6,22,11.8,.8,DARK,.3),-.3,21.6,-5.9);put(b,rbox(6.6,2.2,11.8,.4,DARK,.2),13.4,33,-5.9);k.part('battery',b,{zoom:13,n:[0,-1,0]});k.extra('batout',g,!o)}
};
