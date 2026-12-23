/* DJI Action 2, 3D model. Scale: 0.12 units per mm.
 Overall sizes from the manual (p. 21 to 23): camera unit 39 x 39 x 22.3 mm, front touchscreen module 39 x 41.6 x 24.6 mm, power module 39 x 41.6 x 21.4 mm.
 The drawings on p. 5, 6 and 7 are true parallel views, so every part is measured in them and turned back into mm. Lens face, lettering and colors come from DJI's product photo.
 All numbers below are mm: x = 0 the middle, y = 0 the middle of the camera unit, +z the lens side, z = 9.7 the front edge of the camera unit. The modules hang under it. */
const ACTION2=(k)=>{
const T=k.T,S=.12,rad=Math.PI/180;
/* colors read from DJI's product photo (see sources) */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#6d6f71',.66,{metalness:.25}),SLOPE=q3('#3f4143',.5,{metalness:.4}),RINGC=q3('#7d7f80',.5,{metalness:.35}),EDGE=q3('#3c3e40',.6,{metalness:.3}),SIDE=q3('#55575a',.65,{metalness:.25}),DARK=q3('#101111',.7),GLOSS=q3('#070808',.16,{metalness:.2,envMapIntensity:.8}),HOLE=q3('#030303',1,{envMapIntensity:.1}),LINE=q3('#0c0c0d',.9,{envMapIntensity:.2}),KNOB=q3('#6a6c6f',.55,{metalness:.3}),FACE=q3('#121313',.55),FACE2=q3('#2b2c2d',.6),LENS=q3('#0c1c26',.08,{metalness:.3,envMapIntensity:.9}),GOLD=k.mat('#c8a24f',{metalness:.85,roughness:.35}),PLATE=q3('#2a2b2d',.7),INK='#a9adae',LEDG='#1dfc2e';
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g};
const put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.15)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=0)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m);
const arc=(x,y,r,a,b,n=10)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*rad;return [x+Math.cos(t)*r,y+Math.sin(t)*r]});
const outline=(x0,x1,y0,y1,r)=>[...arc(x1-r,y1-r,r,0,90),...arc(x0+r,y1-r,r,90,180),...arc(x0+r,y0+r,r,180,270),...arc(x1-r,y0+r,r,270,360)];
/* smooth skin through outlines at several depths, with the ends closed */
const skin=(rings,m)=>{const v=[],ix=[],n=rings[0].length;rings.forEach(r=>r.forEach(p=>v.push(p[0]*S,p[1]*S,p[2]*S)));
 for(let r=0;r<rings.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n,c=a+n,d=b+n;ix.push(a,b,c,b,d,c)}
 for(const [r,f] of [[0,0],[rings.length-1,1]]){const o=v.length/3;let cx=0,cy=0;rings[r].forEach(p=>{cx+=p[0]/n;cy+=p[1]/n;v.push(p[0]*S,p[1]*S,p[2]*S)});v.push(cx*S,cy*S,rings[r][0][2]*S);for(let i=0;i<n;i++)f?ix.push(o+n,o+i,o+(i+1)%n):ix.push(o+n,o+(i+1)%n,o+i)}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};
const face=(p,x,y,z,ry,rx=0)=>{const g=G(p,x,y,z);g.rotation.set(rx,ry,0,'YXZ');return g};
const W=19.5,ZF=9.7,q=t=>1-Math.sqrt(Math.max(0,1-t*t));
/* rounded edge between z0 and z1: 'o' = how far the outline goes in at z1 */
const edge=(z0,z1,o,H,y0,R,m,n=7)=>{const a=Array.from({length:n+1},(_,i)=>{const t=i/n,d=o*q(t);return outline(-W+d,W-d,y0+d,y0+H-d,R-d*.4).map(p=>[...p,z0+(z1-z0)*t])});return skin(z1>z0?a:a.reverse(),m)};
const light=(p,r,x,y,z)=>put(p,k.screen(2*r*S,2*r*S,48,(c,w)=>{c.fillStyle='#0a0b0b';c.fillRect(0,0,w,w);c.fillStyle=LEDG;c.beginPath();c.arc(w/2,w/2,w/2,0,7);c.fill()}),x,y,z);
/* lettering round the lens */
const text=(p,t,a0,r,h,dir,z)=>{const c=document.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d'),u=1024/30;g.font=`500 ${h*u*1.38}px Barlow,Arial,sans-serif`;g.fillStyle=INK;g.textAlign='center';g.textBaseline='middle';g.translate(512,512);
 let a=a0*rad;const sp=.26;for(const ch of t){const w=(g.measureText(ch).width/u+sp)/r;a-=dir*w/2;g.save();g.rotate(-a);g.translate(r*u,0);g.rotate(dir>0?Math.PI/2:-Math.PI/2);g.fillText(ch,0,0);g.restore();a-=dir*w/2}
 const tx=new T.CanvasTexture(c);tx.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(30*S,30*S),new T.MeshBasicMaterial({map:tx,transparent:true}));o.userData.ink=1;return put(p,o,0,0,z)};
/* groove for the lock clips and lanyard hole, on the rounded lower corner. s = side */
const corner=(p,s,y,z,w,h)=>{const r=5,a=-29*rad,g=G(p,s*(W-r+Math.cos(a)*r),y+r+Math.sin(a)*r,z);g.rotation.set(0,s*Math.PI/2,0);const t=new T.Group;t.rotation.x=29*rad;g.add(t);t.add(rbox(w,h,.06,h*.45,LINE,0));put(t,rbox(w-.35,h-.35,.09,h*.35,HOLE,0));return t};
/* ===== camera unit ===== */
const cam=G(k.scene);
cam.add(edge(ZF-1,ZF,.7,39,-19.5,5,BODY));cam.add(edge(-ZF+1,-ZF,.7,39,-19.5,5,BODY));put(cam,plate(outline(-W,W,-19.5,19.5,5),2*ZF-2,BODY),0,0,-ZF+1);
/* lens: sloping ring, light ring, sunk glass face (p. 5, product photo) */
{const g=G(cam,0,0,ZF-.02);g.add(k.tube(17.9*S,16.1*S,14.5*S,1.75*S,SLOPE));put(g,ring(16.1,14.6,.12,RINGC),0,0,1.66);
 g.add(cyl(14.65,1.45,FACE));const l=G(g,0,0,1.45);l.add(ring(14.5,12.8,.03,GLOSS));l.add(ring(8.7,8.45,.05,FACE2));l.add(cyl(8.45,.05,FACE));put(l,ring(8.4,6.55,.06,FACE2));put(l,cyl(6.5,.1,LENS));put(l,ring(2.7,2.4,.05,FACE2),0,0,.1);put(l,ring(1.5,1.2,.05,FACE2),0,0,.1);
 text(l,'F / 2.8   1/1.7"',208,11.5,1.35,1,.08);text(l,'FOV 155°',19,11.5,1.35,1,.08);k.part('lens',g,{zoom:12});
 const s=G(cam,0,-11.75,ZF+1.45);s.add(ring(2.85,2.65,.07,DARK));s.add(cyl(2.65,.09,q3('#5c5c5b',.45)));k.part('ct',s,{zoom:7})}
{const g=G(cam,-14.5,14.25,ZF);g.add(ring(.82,.62,.04,LINE));light(g,.62,0,0,.05);k.part('led',g,{zoom:7})}
{const g=G(cam,12.95,-14.45,ZF);g.add(cyl(.6,.04,LINE,{seg:28}));g.add(cyl(.48,.06,HOLE,{seg:28}));k.part('mic',g,{zoom:7})}
/* top: button in a shallow dish (p. 5) */
{const g=G(cam,0,19.5,-1.3);g.rotation.x=-Math.PI/2;g.add(ring(5.6,5.45,.05,LINE));g.add(ring(5.45,3.95,.07,SLOPE));const b=new T.Group;g.add(b);b.add(cyl(3.95,.05,LINE));b.add(cyl(3.8,.16,KNOB,{top:3.65}));k.part('power',g,{zoom:9,press:1,n:[0,1,0]});
 }
/* rear: raised glass with a 1.76 inch picture, 32.4 x 30.8 mm */
const SW=32.4,SH=30.8;
{const g=face(cam,0,0,-ZF,Math.PI);g.add(edge(-.1,.55,.35,37.9,-18.95,4.6,EDGE,4));g.children[0].scale.x=37.9/39;put(g,rbox(37.2,37.2,.55,4.3,GLOSS,.3),0,0,.5);put(g,k.screen(SW*S,SH*S,892,(c,w,h,s)=>{const p=!s||s.power!==false?(s&&s.page)||'live':'';if(ACTION_UI[p])ACTION_UI[p](c,w,h);else{c.fillStyle='#050606';c.fillRect(0,0,w,h)}}),0,.9,1.07);k.part('screen',g,{zoom:12,n:[0,0,-1]})}
/* underside: contact plate with two rows of four (p. 5), measured from the front edge: rows at 3.6 and 6.6 mm */
{const g=G(cam,0,-19.5,ZF-5.15);g.rotation.x=Math.PI/2;g.add(rbox(11.4,8.1,.05,.8,LINE,0));g.add(rbox(11.1,7.8,.08,.7,DARK,0));for(const x of [-3.72,-1.24,1.24,3.72])for(const y of [1.5,-1.5]){const c=G(g,x,y,.08);c.add(ring(.92,.72,.05,SLOPE));c.add(cyl(.72,.03,GOLD,{seg:28}))}k.part('port',g,{zoom:9,n:[0,-1,0]})}
{const a=corner(cam,1,-19.5,ZF-8.5,9.3,1.5);k.part('lock',a,{zoom:9,n:[0,0,1],az:.25,el:-.1});corner(cam,-1,-19.5,ZF-8.5,9.3,1.5)}
{const g=corner(cam,1,-19.5,ZF-16,2.6,2.3);put(g,rbox(.55,2.3,.2,.2,BODY,.05),0,0,.02);k.part('lanyard',g,{zoom:7,n:[0,0,1],az:.25,el:-.1})}
{const g=face(cam,-W,10.6,.25,-Math.PI/2);g.add(rbox(1.05,1.55,.04,.5,LINE,0));g.add(rbox(.8,1.25,.06,.4,HOLE,0));k.part('hole',g,{zoom:7,n:[-1,0,0]})}
/* ===== the two modules (p. 6 and 7). Same frame, clips and contact pins ===== */
const module=(kind,dy=0)=>{const ft=kind=='front',root=G(k.scene,0,-38.75-dy,0),H=38.5,y0=-19.25,ZR=ft?-9.9:-9.4,P=(id,o,r)=>k.part((ft?'f':'p')+id,o,r);
 const zr=ft?-13.2:-10.6,off=ft?2.4:1.3;
 root.add(edge(ZF-.7,ZF,.5,H,y0,5,EDGE));root.add(edge(ZR,zr,off,H,y0,5,SIDE));
 /* frame in slices: the clips sit in a pocket on both sides, 6.6 mm above the middle and up */
 const PZ0=-5.2,PZ1=6.5,px=17.5,py=6.4,notch=[];for(const s of [1,-1]){const a=[[s*W,y0+H-13.4+.2],[s*px,py+3],[s*px,12.5],[s*(px-1.4),17],[s*(px-3.6),y0+H]];a[0][1]=py;notch.push(...(s>0?a:a.reverse()))}
 put(root,plate(outline(-W,W,y0,y0+H,5),ZF-.7-PZ1,SIDE),0,0,PZ1);put(root,plate([...notch,...arc(-W+5,y0+5,5,180,270),...arc(W-5,y0+5,5,270,360)],PZ1-PZ0,SIDE),0,0,PZ0);put(root,plate(outline(-W,W,y0,y0+H,5),PZ0-ZR,SIDE),0,0,ZR);
 {const clip=new T.Group;root.add(clip);for(const s of [1,-1]){const c=face(clip,s*17.6,0,ZF-8.5,s*Math.PI/2);/* x along the depth, z outward */
  put(c,rbox(8.8,12,1.5,.6,EDGE,.2),0,16.1,0);const h=box(8.6,1,2.3,EDGE);put(c,h,0,21.85,.35);const tip=box(8.6,.9,.9,EDGE);put(c,tip,0,21.35,-1);
  put(c,rbox(7.3,2.1,.4,1,SIDE,.1),0,11.9,1.5);put(c,rbox(6.3,1.2,.7,.55,KNOB,.2),0,11.9,1.5)}P('clip',clip,{zoom:13,at:[W*S,16*S,1.2*S],n:[1,.15,.35]})}
 /* contact pins and guide pin on top */
 {const g=G(root,0,y0+H,ZF-5.15);g.rotation.x=-Math.PI/2;g.add(rbox(12.5,6.6,.05,1.1,LINE,0));g.add(rbox(12.2,6.3,.08,1,DARK,0));for(const x of [-3.72,-1.24,1.24,3.72])for(const y of [1.5,-1.5]){const c=G(g,x,y,.05);c.add(cyl(.72,.4,DARK,{seg:28}));put(c,cyl(.55,1,GOLD,{seg:28}),0,0,.3);const t=k.mesh(new T.SphereGeometry(.55*S,20,10,0,7,0,Math.PI/2),GOLD);t.rotation.x=Math.PI/2;put(c,t,0,0,1.3)}P('port',g,{zoom:9,n:[0,0,1],el:.55});
  const n=G(root,-.3*(ft?1:0),y0+H,-2.1);n.rotation.x=-Math.PI/2;n.add(cyl(1.35,.1,LINE,{seg:32}));n.add(cyl(1.1,1.2,EDGE,{seg:32,top:.65}))}
 /* grooves on the lower corners */
 {const a=corner(root,1,y0,ZF-8.5,9.3,1.5);corner(root,-1,y0,ZF-8.5,9.3,1.5);P('lock',a,{zoom:9,n:[0,0,1],az:.25,el:-.1})}
 /* front */
 if(ft){const g=G(root,0,0,ZF);put(g,rbox(37.6,37.1,1.2,4.4,GLOSS,.35));put(g,k.screen(SW*S,SH*S,892,(c,w,h,s)=>{const p=!s||s.power!==false?(s&&s.page)||'live':'';if(ACTION_UI[p])ACTION_UI[p](c,w,h);else{c.fillStyle='#050606';c.fillRect(0,0,w,h)}}),0,1,1.22);P('screen',g,{zoom:14})}
 else put(root,rbox(37.6,37.1,.8,4.4,PLATE,.35),0,0,ZF);
 /* side with the button, seen from the back it is on the right (-x) */
 {const g=face(root,-W,-7.4,ft?1.1:.6,-Math.PI/2);g.add(ring(5.35,5.2,.05,LINE));g.add(ring(5.2,4.5,.07,SLOPE));const b=new T.Group;g.add(b);b.add(cyl(4.5,.05,LINE));b.add(cyl(4.35,.2,KNOB,{top:4.2}));P('power',g,{zoom:9,press:1,n:[-1,0,0]})}
 if(ft){const g=face(root,-W,2.75,.65,-Math.PI/2);for(const y of [1.3,-1.3]){put(g,rbox(5.9,1.45,.05,.55,LINE,0),0,y,0);put(g,rbox(5.5,1.05,.08,.4,HOLE,0),0,y,0);put(g,box(5,.12,.12,DARK),0,y+.2,0)}P('speaker',g,{zoom:8,n:[-1,0,0]});
  /* microphones: one at the back, one on each side */
  const slot=(p,w,h)=>{p.add(rbox(w,h,.04,Math.min(w,h)*.45,LINE,0));p.add(rbox(w-.3,h-.3,.06,Math.min(w,h)*.32,HOLE,0));return p};
  P('mic',slot(face(root,-.4,15,zr-.55,Math.PI),1.7,.9),{zoom:7,n:[0,0,-1]});P('mic',slot(face(root,W,10.8,-8.3,Math.PI/2),.9,2),{zoom:7,n:[1,0,0]});P('mic',slot(face(root,-W,10.8,-8.3,-Math.PI/2),.9,2),{zoom:7,n:[-1,0,0]})}
 /* USB-C, on the other side (+x) */
 {const zu=ft?-10.6:-6.4,ph=ft?10.3:9.2,g=face(root,W-(ft?1.1:0),-6.4,zu,Math.PI/2);if(ft)put(g,rbox(5.6,ph+1.4,.95,2.3,SIDE,.35));const u=G(g,0,0,ft?.92:0);u.add(rbox(3.7,ph-1,.05,1.7,LINE,0));put(u,frame(3.5,ph-1.2,.16,.35,1.6,EDGE));put(u,rbox(2.7,ph-2,.08,1.25,HOLE,0));put(u,rbox(.6,ph-3.8,.14,.25,DARK,0));P('usb',g,{zoom:8,n:[1,0,0]})}
 /* back: smooth plate, light, card slot that is open at the lower edge */
 {const g=face(root,0,0,zr,Math.PI),pw=ft?34.2:36.2,ph=ft?33.8:36,y=ft?-.1:0,d=ft?.55:.6,sx=ft?-.7:-.45,sw=12.1,y1=ft?-15.3:-14.8,yb=y-ph/2,x0=sx-sw/2,x1=sx+sw/2,r=ft?3.4:4.3;
  const o=[...arc(pw/2-r,y+ph/2-r,r,0,90),...arc(-pw/2+r,y+ph/2-r,r,90,180),...arc(-pw/2+r,yb+r,r,180,270),[x0,yb],[x0,y1-.5],[x0+.5,y1],[x1-.5,y1],[x1,y1-.5],[x1,yb],...arc(pw/2-r,yb+r,r,270,360)];put(g,plate(o,d,PLATE,.12));
  const s=G(g,sx,(y1+yb)/2,0);put(s,box(sw,y1-yb,.1,HOLE),0,0,.05);put(s,box(sw-1.2,.35,.3,SLOPE),0,(y1-yb)/2-.95,.1);put(s,box(sw-.8,.3,.3,EDGE),0,-(y1-yb)/2+.8,.1);P('sd',s,{zoom:8});
  const l=G(g,ft?-13.4:-14.3,14.75,d+.13);l.add(ring(.82,.62,.04,LINE));light(l,.62,0,0,.05);P('led',l,{zoom:7})}
 return root};
k.extra('front',module('front'));k.extra('pwr',module('power'));k.extra('frontoff',module('front',17));k.extra('pwroff',module('power',17));
};
