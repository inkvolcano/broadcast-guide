/* Small metal-sleeve converters (Micro, Mini). CONV(spec) returns a build function. Needs parts.js.
   All numbers are millimetres. W = length between the two connector ends, D = depth (top edge to bottom edge of the printed top), H = height, s = units per mm.
   L and R list what sits on the left and right end: [type, v, controlId, label, options]; v = distance from the top edge of the printed side as a part of D.
   Types: b recessed BNC, n BNC with hex nut, x long 12G BNC, h HDMI, j 1/4" jack, u Mini-B USB, c USB-C, d 12 V jack, l locking DC, f SFP with fiber module, g empty-front SFP module, o small light, t label only,
   r RJ45, s empty SFP cage, k 5-pin XLR socket with PUSH tab, m locking DC with a black collar, w cross-head screw, q a connector that the guide draws itself (S.dsub). S.extra(k, b, faces, P) adds printed marks. dipw, dipy: width (part of W) and height of the switch window. scy: height of the side screws. o.y moves b to w up or down.
   vents {e: end, u: mm per unit, r: hole radius, rows: [[y from top, first x from left, count, pitch]]} cuts hexagonal holes. side {x, y, w, h, keys: [[x, w, h, text, controlId]]} cuts a window with buttons in the long front side. */
window.CONV=S=>k=>{
 const T=THREE,{W,D,H,s}=S,b=BM(k,s),q=1/3.007,root=k.group(null,0,0,0),P=(x,v)=>[(x-W/2)*s,(D/2-v)*s];
 /* fine powder coat */
 const cv=document.createElement('canvas');cv.width=cv.height=256;{const c=cv.getContext('2d'),d=c.createImageData(256,256);let r=7;for(let i=0;i<65536;i++){r=r*16807%2147483647;const a=222+r%34;d.data.set([a,a,a,255],i*4)}c.putImageData(d,0,0)}
 const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(1/(22*s),1/(22*s));tx.encoding=T.sRGBEncoding;
 const coat=c=>{const m=b.body(c).clone();m.map=tx;return m},paint=coat(S.c||'#3f4244'),end=coat(S.ce||'#35383a');
 const F={top:k.face(root,'top',0,H/2*s,0),base:k.face(root,'bottom',0,-H/2*s,0),L:k.face(root,'front',-W/2*s,0,0),R:k.face(root,'rear',W/2*s,0,0),back:k.face(root,'right',0,0,-D/2*s),fore:k.face(root,'left',0,0,D/2*s)};
 const U=(e,v)=>(e=='L'?v*D-D/2:D/2-v*D)*s;
 /* sleeve: cut out the switch window by building it from four sides when there is one */
 const sl=k.frame(D*s,H*s,W*s,1.2*s,1.7*s,paint);
 const dy=S.dipy||0,w0=S.dip?[W*(S.dipx||.326),W*((S.dipx||.326)+(S.dipw||.221)),-3.1+dy,3.1+dy]:null;
 if(S.side){const t=1.2,a=D/2,c=H/2,r=1.7,q=S.side,g=new T.Shape,A=(x,y)=>[-x*s,y*s];
  /* sleeve without its front wall, then a front wall with a window */
  g.moveTo(...A(a-r,-c));g.lineTo(...A(-a,-c));g.lineTo(...A(-a,c));g.lineTo(...A(a-r,c));g.lineTo(...A(a-r,c-t));g.lineTo(...A(-a+t,c-t));g.lineTo(...A(-a+t,-c+t));g.lineTo(...A(a-r,-c+t));g.closePath();k.put(F.R,k.ext(g,W*s,paint,.01),0,0,-W*s);
  for(const y of [1,-1]){const e=new T.Shape,cx=(-a+r)*s,cy=(c-r)*y*s;e.moveTo(cx,cy);e.absarc(cx,cy,r*s,y>0?Math.PI/2:Math.PI,y>0?Math.PI:Math.PI*1.5);e.closePath();k.put(F.R,k.ext(e,W*s,paint,0),0,0,-W*s)}
  const R=(w,h,d,cx=0,cy=0,P=T.Shape)=>{const g=new P,a=w/2,c=h/2,X=v=>(cx+v)*s,Y=v=>(cy+v)*s;g.moveTo(X(-a+d),Y(-c));g.lineTo(X(a-d),Y(-c));g.absarc(X(a-d),Y(-c+d),d*s,-Math.PI/2,0);g.lineTo(X(a),Y(c-d));g.absarc(X(a-d),Y(c-d),d*s,0,Math.PI/2);g.lineTo(X(-a+d),Y(c));g.absarc(X(-a+d),Y(c-d),d*s,Math.PI/2,Math.PI);g.lineTo(X(-a),Y(-c+d));g.absarc(X(-a+d),Y(-c+d),d*s,Math.PI,Math.PI*1.5);return g};
  const wx=q.x-W/2,wall=k.shape([[-W/2,-c+r],[W/2,-c+r],[W/2,c-r],[-W/2,c-r]].map(p=>p.map(v=>v*s)));wall.holes.push(R(q.w,q.h,1.6,wx,q.y,T.Path));k.put(F.fore,k.ext(wall,t*s,paint,0),0,0,-t*s);
  const tray=k.group(F.fore,wx*s,q.y*s,-3.4*s),tr=R(q.w+1.4,q.h+1.4,2);tr.holes.push(R(q.w,q.h,1.6,0,0,T.Path));tray.add(k.ext(tr,2.4*s,b.body('#121416'),0));k.put(tray,k.ext(R(q.w+.4,q.h+.4,1.6),.4*s,b.body('#1b1e20'),0),0,0,-.4*s);
  for(const [x,w,h,l,id] of q.keys){const g=new T.Group;k.put(g,k.rbox((w+1)*s,(h+1)*s,.2*s,1.4*s,b.black(),0),0,0,0);k.put(g,k.rbox(w*s,h*s,1.6*s,1*s,b.body('#25292c'),.35*s),0,0,.1*s);k.put(g,k.text(l,{h:(l.length>1?1.75:2)*s,color:'#e6e9e9',w:600}),0,0,2.2*s);k.put(tray,g,(x-q.x)*s,0,0);k.part(id,g,{zoom:4.2})}}
 else if(!w0)k.put(F.R,sl,0,0,-W*s);
 else{const pts=[];/* open sleeve without its back wall, then a back wall with a window */
  const rr=(w,h,r)=>{const g=new T.Shape,a=w/2,c=h/2;g.moveTo(-a,-c);g.lineTo(a-r,-c);g.absarc(a-r,-c+r,r,-Math.PI/2,0);g.lineTo(a,c-r);g.absarc(a-r,c-r,r,0,Math.PI/2);g.lineTo(-a,c);return g};
  /* on this face x runs from the front edge to the back edge, so the back wall is at +x */
  const t=1.2,a=D/2,c=H/2,r=1.7,g=new T.Shape,A=(x,y)=>[x*s,y*s];
  g.moveTo(...A(a-r,-c));g.lineTo(...A(-a+r,-c));g.absarc((-a+r)*s,(-c+r)*s,r*s,-Math.PI/2,-Math.PI,true);g.lineTo(...A(-a,c-r));g.absarc((-a+r)*s,(c-r)*s,r*s,Math.PI,Math.PI/2,true);g.lineTo(...A(a-r,c));g.lineTo(...A(a-r,c-t));g.lineTo(...A(-a+t,c-t));g.lineTo(...A(-a+t,-c+t));g.lineTo(...A(a-r,-c+t));g.closePath();
  k.put(F.R,k.ext(g,W*s,paint,.01),0,0,-W*s);
  for(const [y,a0] of [[c-r,0],[-c+r,-Math.PI/2]]){const e=new T.Shape;e.moveTo((a-r)*s,y*s);e.absarc((a-r)*s,y*s,r*s,a0,a0+Math.PI/2);e.closePath();k.put(F.R,k.ext(e,W*s,paint,0),0,0,-W*s)}
  const wall=k.shape([[-W/2,-c+r],[W/2,-c+r],[W/2,c-r],[-W/2,c-r]].map(p=>A(...p))),h=new T.Path,X=x=>W/2-x,cr=.7;const [x1,x2]=[X(w0[1]),X(w0[0])],[y1,y2]=[w0[2],w0[3]];
  h.moveTo(...A(x1+cr,y1));h.lineTo(...A(x2-cr,y1));h.absarc((x2-cr)*s,(y1+cr)*s,cr*s,-Math.PI/2,0);h.lineTo(...A(x2,y2-cr));h.absarc((x2-cr)*s,(y2-cr)*s,cr*s,0,Math.PI/2);h.lineTo(...A(x1+cr,y2));h.absarc((x1+cr)*s,(y2-cr)*s,cr*s,Math.PI/2,Math.PI);h.lineTo(...A(x1,y1+cr));h.absarc((x1+cr)*s,(y1+cr)*s,cr*s,Math.PI,Math.PI*1.5);wall.holes.push(h);
  k.put(F.back,k.ext(wall,t*s,paint,0),0,0,-t*s);
  /* eight way switch block; ON is towards the base */
  const g8=k.group(F.back,(x1+x2)/2*s,dy*s,-6.2*s);k.put(g8,k.box((x2-x1+1)*s,8.6*s,1*s,k.mat('#05286e',{roughness:.6,envMapIntensity:.3})),0,-.4*s,.4*s);k.put(g8,k.box((x2-x1+1)*s,1.4*s,3.6*s,k.mat('#05286e',{roughness:.6,envMapIntensity:.3})),0,-2.4*s,1.6*s);
  const lv=[];for(let i=1;i<=8;i++){const x=(i-4.5)*2.54;k.put(g8,k.box(1.5*s,3.4*s,.6*s,k.mat('#020d28',{roughness:.7,envMapIntensity:.2})),x*s,.75*s,1.1*s);const l=k.put(g8,k.box(1.3*s,1.5*s,1.8*s,k.mat('#dfe3e2',{roughness:.5,envMapIntensity:.4})),x*s,1.6*s,2*s);lv[i]=l;k.put(g8,k.text(''+i,{h:1.5*s,color:'#e8ebea',w:600}),x*s,-2.35*s,3.45*s)}
  const on=k.text('↓ON',{h:.8*s,color:'#e8ebea',w:600});k.put(g8,on,-10.15*s,-2.9*s,3.46*s);
  const set=a=>lv.forEach((l,i)=>{l.position.y=(a?.[i-1]?-.1:1.6)*s});set(S.sw);k.screens.push(st=>set(st?.sw||S.sw));k.part('dip',g8,{zoom:4.5,el:.12})}
 /* screws in the long sides */
 for(const [f,xs,m] of [[F.fore,S.screws||[.235,.735],1],[F.back,S.screws2||S.screws||[.249,.783],-1]])for(const x of xs){const g=b.screw(2.5,1);k.put(f,g,(x*W-W/2)*m*s,(S.scy||0)*s,(S.flush?-1:-.1)*s);for(const a of [Math.PI/4]){const h=k.box(1.9*s,.5*s,.3*s,b.black());h.rotation.z=a;k.put(g,h,0,0,1.25*s);const h2=k.box(.5*s,1.9*s,.3*s,b.black());h2.rotation.z=a;k.put(g,h2,0,0,1.25*s)}}
 /* parts that this family adds */
 const circ=(h,x,y,r)=>{const p=new T.Path;p.absarc(x,y*s,r*s,0,Math.PI*2,true);h.push(p)},poly=(h,x,y,l)=>{const p=new T.Path;l.forEach(([a,c],i)=>i?p.lineTo(x+a*s,(y+c)*s):p.moveTo(x+a*s,(y+c)*s));p.closePath();h.push(p)};
 const HD=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h*.08],[w*.375,-h/2],[-w*.375,-h/2],[-w/2,-h*.08]],box=(w,h,y=0)=>[[-w/2,h/2+y],[w/2,h/2+y],[w/2,-h/2+y],[-w/2,-h/2+y]];
 const ring=(o,i,d,m)=>{const g=k.shape(o.slice().reverse().map(p=>p.map(v=>v*s))),p=new T.Path;i.forEach(([a,c],n)=>n?p.lineTo(a*s,c*s):p.moveTo(a*s,c*s));p.closePath();g.holes.push(p);return k.ext(g,d*s,m,0)};
 const hdmi=()=>{const g=new T.Group;g.add(ring(HD(15.2,6),HD(14.1,4.9),4.4,b.nickel()));k.put(g,k.box(14.4*s,5.2*s,.4*s,b.black()),0,0,.2*s);k.put(g,k.box(11.6*s,1.5*s,3.6*s,b.body('#101213')),0,.35*s,2*s);g.add(b.merge([...Array(10)].map((_,i)=>[b.bx(.42,.16,3),(i-4.5)*1*s,-.48*s,.7*s]),k.mat('#e3b34a',{metalness:.8,roughness:.3})));return g};
 const usbm=()=>{const g=new T.Group,o=(w,h)=>[[-w/2,h/2],[w/2,h/2],[w/2,-h*.1],[w*.4,-h/2],[-w*.4,-h/2],[-w/2,-h*.1]];g.add(ring(o(7.4,3.7),o(6.7,3),3.4,b.nickel()));k.put(g,k.box(6.8*s,3.1*s,.3*s,b.black()),0,0,.2*s);k.put(g,k.box(4.6*s,.9*s,2.6*s,b.body('#15181a')),0,.3*s,1.5*s);return g};
 const usbc=()=>{const g=new T.Group;g.add(k.frame(8.9*s,3.3*s,3*s,.4*s,1.65*s,b.nickel()));k.put(g,k.rbox(8.2*s,2.6*s,.3*s,1.2*s,b.black(),0),0,0,.2*s);k.put(g,k.rbox(5.6*s,.75*s,2.2*s,.2*s,b.body('#15181a'),0),0,0,.4*s);return g};
 const jack=()=>{const g=new T.Group,br=k.mat('#c9973a',{metalness:.85,roughness:.35,envMapIntensity:.6});br.side=T.DoubleSide;const bl=b.body('#131516');bl.side=T.DoubleSide;g.add(k.mesh(b.lathe([[4.9,-3],[4.9,2.1],[4.7,2.2],[4.55,2.2]],36),bl));g.add(k.mesh(b.lathe([[4.55,2],[4.55,3.3],[4.3,3.6],[3.4,3.6],[3.2,3.4],[3.2,-6]],36),br));k.put(g,k.mesh(new T.CircleGeometry(3.2*s,28),b.black()),0,0,-4*s);return g};
 const dc=()=>{const g=new T.Group,bl=b.body('#1a1d1e');bl.side=T.DoubleSide;g.add(k.mesh(b.lathe([[4.6,0],[4.6,-.5],[4.1,-.6],[4.1,-8]],36),bl));k.put(g,k.mesh(new T.CircleGeometry(4.2*s,28),b.black()),0,0,-7.5*s);g.add(k.mesh(b.lathe([[1.05,-7.4],[1.05,-1.6],[.7,-1.2],[0,-1.1]],16),b.nickel()));k.put(g,k.box(.6*s,2.4*s,4*s,b.nickel()),-3.2*s,0,-5*s);return g};
 const lock=()=>{const g=new T.Group,n=new T.CylinderGeometry(6.6*s,6.6*s,2.2*s,6);n.rotateX(Math.PI/2);n.rotateZ(.26);k.put(g,k.mesh(n,b.nickel()),0,0,1.5*s);g.add(k.mesh(b.lathe([[7,0],[7,.5],[5,.5]],36),b.nickel()));const th=[[4.9,2.4]];for(let z=2.6;z<6;z+=.75)th.push([4.4,z+.2],[4.05,z+.55]);const m=b.nickel();m.side=T.DoubleSide;g.add(k.mesh(b.lathe([...th,[4.2,6.2],[3.6,6.2],[3.5,0]],32),m));k.put(g,k.mesh(new T.CircleGeometry(3.6*s,28),b.black()),0,0,1.2*s);g.add(k.mesh(b.lathe([[1.5,1.2],[1.5,4.6],[1.1,4.8],[1,3]],18),m));g.add(k.mesh(b.lathe([[.5,1.2],[.5,4.4],[0,4.6]],12),b.nickel()));return g};
 const sfp=(d,w)=>{const g=new T.Group,al=k.mat('#b9bcbb',{metalness:.8,roughness:.4,envMapIntensity:.6});g.add(ring(box(w,9.6),box(w-1,8.6),d,al));k.put(g,k.box((w-1.2)*s,8.8*s,(d>5?d-1.4:1)*s,b.body(d>5?'#2a2f33':'#d8dbda')),0,0,(d>5?d-1.4:1)/2*s);const z=d>5?d-1.4:1;for(const x of [-3.15,3.15]){k.put(g,k.box(5*s,6*s,.3*s,k.mat('#0b3f8c',{roughness:.5,envMapIntensity:.3})),x*s,0,(z+.1)*s);k.put(g,k.box(4.2*s,5*s,.3*s,b.black()),x*s,0,(z+.3)*s);k.put(g,k.mesh(b.lathe([[1.25,0],[1.25,1.1],[.65,1.1],[.62,.2]],16),b.body('#e9ebe8')),x*s,-.5*s,(z+.4)*s)}if(d>5){const h=k.frame((w-.6)*s,8.2*s,1*s,1*s,1*s,k.mat('#0b3f8c',{roughness:.5,envMapIntensity:.3}));h.rotation.x=0;k.put(g,h,0,-.4*s,(d+.1)*s)}return g};
 const light=c=>{const g=new T.Group;k.put(g,k.mesh(new T.CircleGeometry(1.05*s,20),b.black()),0,0,.06*s);k.put(g,k.mesh(new T.CircleGeometry(.62*s,16),b.body(c||'#3a4143')),0,0,.1*s);return g};
 const plug=()=>{const g=new T.Group,m=b.nickel(),bl=b.body('#101213');m.side=T.DoubleSide;g.add(k.mesh(b.lathe([[5.3,0],[5.3,.7],[5,1],[3.8,1],[3.8,-2]],40),bl));const th=[[3.75,.6]];for(let z=.9;z<2.4;z+=.6)th.push([3.75,z+.15],[3.4,z+.42]);g.add(k.mesh(b.lathe([...th,[3.6,2.7],[3.1,2.7],[3,-1]],34),m));k.put(g,k.mesh(new T.CircleGeometry(3.1*s,28),b.black()),0,0,-.6*s);g.add(k.mesh(b.lathe([[1.5,-.5],[1.5,1.6],[1.1,1.8],[1,0]],18),m));g.add(k.mesh(b.lathe([[.5,-.5],[.5,1.4],[0,1.6]],12),b.nickel()));return g};
 const cage=()=>{const g=b.io(1).sfp();return g},xl5=()=>b.io(1).xlrf(5);
 for(const e of ['L','R']){const f=k.group(F[e],0,0,-.8*s),hs=[];
  const add=(o,v,y,z,id,p={})=>{k.put(f,o,U(e,v),(y||0)*s,z*s);if(id)k.part(id,o,{zoom:4.2,...p})};
  for(const [t,v,id,lab,o={}] of S[e]||[]){const x=U(e,v),y=o.y||0;
   if(t=='b'){poly(hs,x,0,box(14.6,18.2,.9));add(b.bncs([[0,0]],q),v,0,-3.8,id);const fl=k.ext(k.shape([[-6.9,-4.6],[-4.6,-6.9],[4.6,-6.9],[6.9,-4.6],[6.9,4.6],[4.6,6.9],[-4.6,6.9],[-6.9,4.6]].map(p=>p.map(n=>n*s))),1.1*s,b.nickel(),.2*s);add(fl,v,0,1.6,id)}
   if(t=='n'){if(!o.flat)poly(hs,x,0,box(16,H-4,.2));add(b.bncs([[0,0]],q),v,y,o.flat?0:.6,id)}
   if(t=='x'){poly(hs,x,0,box(17.4,H-4,.2));add(b.bncs([[0,0]],q),v,0,4.6,id);const g=new T.Group,n=new T.CylinderGeometry(8.6*s,8.6*s,3*s,6);n.rotateX(Math.PI/2);n.rotateZ(.2);k.put(g,k.mesh(n,b.nickel()),0,0,2.2*s);const th=[[6.9,0]];for(let z=3.6;z<10;z+=.8)th.push([6.9,z+.2],[6.4,z+.6]);g.add(k.mesh(b.lathe([...th,[6.8,10.4],[6.4,10.8],[4.6,10.8]],36),b.nickel()));add(g,v,0,0,id)}
   if(t=='h'){poly(hs,x,y,HD(17,7.6));add(hdmi(),v,y,-4.4,id)}
   if(t=='j'){circ(hs,x,0,5.2);add(jack(),v,0,.8,id)}
   if(t=='u'){poly(hs,x,y,box(8.2,4.6));add(usbm(),v,y,-3.4,id)}
   if(t=='c'){poly(hs,x,y,box(9.8,4));add(usbc(),v,y,-3,id)}
   if(t=='d'){circ(hs,x,y,o.ring?3.75:4.7);const g=dc();if(o.ring){const m=b.nickel();m.side=T.DoubleSide;g.add(k.mesh(b.lathe([[3.7,-.6],[3.7,.15],[3.05,.15],[3.05,-6]],40),m));for(let i=0;i<6;i++){const a=i*Math.PI/3,q=k.box(1*s,.9*s,4*s,m);q.rotation.z=a;k.put(g,q,Math.cos(a)*2.75*s,Math.sin(a)*2.75*s,-3*s)}}add(g,v,y,0,id)}
   if(t=='q'){add(S.dsub(k,b),v,y,.8,id)}
   if(t=='r'){poly(hs,x,y,box((o.rw||16.4)+.5,(o.rh||13.5)+.5));const g=b.rj45(o.rw||16.4,o.rh||13.5,o);if(o.flip)g.rotation.z=Math.PI;g.traverse(o=>{if(o.isMesh)o.castShadow=false});add(g,v,y,-5.6,id)}
   if(t=='s'){poly(hs,x,y,box(15.4,11.2));add(cage(),v,y,-.6,id)}
   if(t=='k'){circ(hs,x,y,10.4);add(xl5(),v,y,0,id)}
   if(t=='m')add(plug(),v,y,0,id);
   if(t=='w'){const g=b.screw(o.r||2,1);for(const [w,h] of [[1.9,.5],[.5,1.9]]){const c=k.box(w*s,h*s,.3*s,b.black());c.rotation.z=o.a||0;k.put(g,c,0,0,1.2*s)}add(g,v,y,-.5,0)}
   if(t=='l')add(lock(),v,y,0,id);
   if(t=='f'){poly(hs,x,0,box(15.6,10.4));add(sfp(11.6,14.4),v,0,0,id)}
   if(t=='g'){poly(hs,x,0,box(15.6,10.4));add(sfp(2.7,14.4),v,0,0,id)}
   if(t=='o')add(light(o.c),v,y,0,id);
   if(t=='p')b.text(f,lab,[U(e,v),y*s],1.35,{z:.1});
   if(lab&&t!='p'){const ls=lab.split('\n'),h=o.h||S.lh||1.55;const m=k.text(lab,{h:h*s*(ls.length>1?1:1),color:'#e6e9e9',align:e=='L'?'left':'right',w:600});k.put(F.top,m,...(e=='L'?P(o.x??3,(o.lv??v)*D):P(W-(o.x??3),(o.lv??v)*D)),.12*s);if(id)k.part(id,m,{zoom:4.2})}
  }
  for(const V of S.vents||[])if(V.e==e)for(const [vy,x0,n,p] of V.rows)for(let i=0;i<n;i++)poly(hs,((x0+i*p)*V.u-D/2)*s,H/2-vy*V.u,[...Array(6)].map((_,j)=>{const a=Math.PI/6+j*Math.PI/3;return[Math.cos(a)*V.r,Math.sin(a)*V.r]}));
  const sh=k.shape(box(D-2.6,H-2.6).reverse().map(p=>p.map(n=>n*s)));hs.forEach(h=>sh.holes.push(h));k.put(f,k.ext(sh,1*s,end,0),0,0,-1*s);if(S.vents)k.put(f,k.frame((D-2.6)*s,(H-2.6)*s,7.8*s,.3*s,1*s,b.black()),0,0,-8.9*s);const bk=k.mesh(new T.PlaneGeometry((D-2.6)*s,(H-2.6)*s),b.black().clone());/* pushed back by its slope, so it never shows as a hairline through the sleeve when seen edge-on */Object.assign(bk.material,{polygonOffset:true,polygonOffsetFactor:2,polygonOffsetUnits:2});bk.castShadow=false;k.put(f,bk,0,0,-9*s)}
 /* slot in the top for securing the power cable */
 if(S.slot){const g=k.rbox(2.6*s,4.9*s,.1*s,1.2*s,b.black(),0);k.put(F.top,g,...P(W-4.6,S.slot*D),.02*s);const n=k.mesh(new T.CircleGeometry(1.7*s,20,Math.PI,Math.PI),b.black());k.put(F.R,n,U('R',S.slot),(H/2-1.5)*s,-.74*s)}
 /* printed names: [text, x, v, height, colour, weight, end x] end x as parts of W and D; a list of [text,colour,weight] runs on in one line. rule = [x1, x2, v, colour] */
 for(const [t,x,v,h,c,w,x2] of S.names||[]){const g=new T.Group;let at=0;(Array.isArray(t)?t:[[t,c,w]]).forEach(([a,c1,w1],i)=>{const m=k.text(a,{h:h*s,color:c1||'#eef0f0',align:'left',w:w1||600});if(i)at+=/^Mini$/.test(t[i-1][0])?0:h*.24*s;m.position.x=at;g.add(m);at+=m.geometry.parameters.width});
  if(x2)g.scale.x=(x2-x)*W*s/at;k.put(F.top,g,...P(x*W,v*D),.12*s)}
 if(S.rule)b.line(F.top,P,[[S.rule[0]*W,S.rule[2]*D],[S.rule[1]*W,S.rule[2]*D]],S.rule[3],.28);
 if(S.extra)S.extra(k,b,F,P);
 /* switch legend printed on the base */
 if(S.legend){const w=W-7,h=D-8,m=k.screen(w*s,h*s,1500,(c,a,z)=>CONV_LEGEND(c,a,z,S.legend));m.material.transparent=true;m.material.depthWrite=false;k.put(F.base,m,0,0,.1*s);k.part('legend',m,{zoom:9.5})}
};
/* Draws the switch legend: rows 8 to 1 with their OFF and ON meaning, and the table for switches that work together. */
window.CONV_LEGEND=(c,W,H,L)=>{c.clearRect(0,0,W,H);const w='#e8ebeb',x0=W*(L.x0??.075),x1=W*(L.x1??.53),y0=H*(L.y0??.03),top=H*(L.top??.2),y1=H*(L.y1??.965),rh=(y1-top)/8,mid=(x0+x1)/2,F=(z,b=700)=>c.font=`${b} ${z}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`;c.strokeStyle=c.fillStyle=w;c.lineWidth=W*.0035;c.textBaseline='middle';
 const rr=(x,y,a,b,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+a,y,x+a,y+b,r);c.arcTo(x+a,y+b,x,y+b,r);c.arcTo(x,y+b,x,y,r);c.arcTo(x,y,x+a,y,r);c.closePath()};
 const fit=(t,x,y,z,m,al='center')=>{c.textAlign=al;F(z);const n=c.measureText(t).width;if(n>m)F(z*m/n);c.fillText(t,x,y)};
 rr(x0,y0,x1-x0,y1-y0,W*.02);c.stroke();F(W*.034,600);c.textAlign='left';c.fillText(L.brand||'Mini Converter',x0+W*.02,y0+H*.035);c.fillRect(x0+W*.02,y0+H*.06,(x1-x0)*.72,2);fit(L.n,x0+W*.02,y0+H*.088,W*.038,(x1-x0)*.9,'left');
 for(const [a,t] of [[x0,'OFF'],[mid,'ON']]){rr(a+W*.006,top-H*.047,mid-x0-W*.012,H*.04,W*.012);c.fill();c.globalCompositeOperation='destination-out';fit(t,(a+a+mid-x0)/2,top-H*.026,W*.024,200);c.globalCompositeOperation='source-over'}
 for(let i=0;i<8;i++){const y=top+rh*i,r=L.rows[i];c.fillRect(x0,y,x1-x0,2.4);fit(''+(8-i),x0-W*.03,y+rh/2,W*.03,99);if(!r||Array.isArray(r)){c.setLineDash([5,5]);c.lineWidth=2;c.beginPath();c.moveTo(mid,y);c.lineTo(mid,y+rh);c.stroke();c.setLineDash([])}
  const T=(t,x,m)=>{const l=t.split('\n');l.forEach((q,j)=>fit(q,x,y+rh/2+(j-(l.length-1)/2)*W*.021,W*.0195,m))};if(Array.isArray(r)){T(r[0],(x0+mid)/2,(mid-x0)*.93);T(r[1],(mid+x1)/2,(mid-x0)*.93)}else if(r)T(r,mid,(x1-x0)*.8)}
 for(const [B,ty,ye] of L.tables||(L.table?[[L.table,L.ty??.14]]:[])){const Y1=ye?H*ye:y1,two=B.rows.length>12,bx=W*.575,bw=W*.405,by=H*ty,bh=Y1-by;c.lineWidth=W*.0035;rr(bx,by,bw,bh,W*.018);c.stroke();c.beginPath();c.moveTo(x1,top+rh*(8-B.from));c.lineTo(bx,by+W*.03);c.stroke();let hy=by;if(B.t){fit(B.t,bx+bw/2,by+H*.03,W*.022,bw*.9);hy=by+H*.055;c.fillRect(bx,hy,bw,2)}
 const n=two?Math.ceil(B.rows.length/2):B.rows.length,sh=(Y1-hy-H*.012)/n;B.rows.forEach((r,i)=>{const cx=two&&i>=n?1:0,y=hy+H*.008+sh*(two?i%n:i),z=Math.min(sh*.2,W*.0125),gx=two?bx+bw*(.13+.49*cx):bx+bw*(B.long?.2:.5),cw=two?bw*.042:bw*.052;
  if(r[2]!=null){fit(r[2],bx+bw*.13,y+sh*.4,W*.017,bw*.2);fit(r[0],bx+bw*.31,y+sh*.4,W*.017,bw*.18)}else if(two||B.long)fit(r[0],gx,y+sh*.12,z*1.35,bw*.72,'left');else fit(r[0],bx+bw*.38,y+sh*.4,W*.019,bw*.34,'right');
  const yy=y+(two||B.long?sh*.26:sh*.1),ch=sh*.21;['ON','OFF'].forEach((t,j)=>fit(t,gx-3,yy+ch*(j+.5)+j*2,z*.95,99,'right'));for(let q=8;q>=1;q--)for(const j of [0,1]){const X=gx+3+(8-q)*cw,Y=yy+j*(ch+2),v=r[1][q],f=v!=null&&(v?j==0:j==1);c.lineWidth=1.6;c.strokeRect(X,Y,cw*.84,ch);if(f)c.fillRect(X,Y,cw*.84,ch);if(j)fit(''+q,X+cw*.42,Y+ch+z*.8,z*.95,99)}})}};
