/* The Ikegami Unicam HD body, shared by the HDK-73 (v 73), HDK-99 (v 99), HDK-55, HDK-79GX, HDK-97C, HDK-95C and HDK-65C guides. Returns the function that opens the switch cover.
   v 73 has its own front. FA-55 types (73, 55, 79GX) have an AUX OUT socket at the rear, FA-97 types (99, 97C, 95C, 65C) a cover plate there and grooves on the far side.
   73 and 99 are drawn with the VFL200HD type of viewfinder, the others with the VF421HD (HDK-55 manual pages 25, 115-117).
   Built in millimetres from Ikegami's dimension drawings (HDK-73 manual pages 13-25 and 121-123; HDK-99 pages 13-26 and 127-130): body 138.5 x 270 x 337 mm.
   Scale: 1 unit = 30 mm. X runs front (-) to rear (+), Y is height above the base, Z is towards the operator.
   A() and O() turn positions read off the page 122 and page 121 drawings into X and Y. V() does the same for the front view on page 123 (z, Y),
   and RR() for the rear view on page 21 (x across the panel, Y). */
window.UnicamBody=(k,v)=>{
 const H3=v=='HD300';if(H3)v=73; // HC-HD300 (manual pages 29-41 and 137-140): the HDK-73 body with a 1/3 inch mount, an opticalCON plug and a plain plate at the bottom of the rear
 const N9=v!=73,A97=/^(99|97C|95C|65C)$/.test(v),F5=v!=73&&v!=55,V4=v!=73&&v!=99;let DOOR;
 const T=k.T,q=1/30,A=(x,y)=>[183.5-x,y+275.5],O=(x,y)=>[186.5-x,-y-53.5],V=(x,y)=>[x-88.7,y+275.6],RR=(x,y)=>[(x-531)*.1671,(1640-y)*.1671];
 const B=k.mat('#101213',{roughness:.52,metalness:.2}),B1=k.mat('#0d0f10',{roughness:.62}),B2=k.mat('#090a0b',{roughness:.7}),P=k.mat('#14171a',{roughness:.72,metalness:.05}),RB=k.mat('#060707',{roughness:.9,metalness:0}),G='#8f9698',S=k.mat('#9aa1a3',{metalness:.85,roughness:.32}),DK=k.mat('#1e2224',{metalness:.45,roughness:.45}),INK='#e9eceb';
 const add=o=>{k.scene.add(o);return o};
 /* rounded outline in mm */
 const sh=(pts,r=0)=>{const s=new T.Shape,n=pts.length;pts.forEach((p,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],R=p[2]??r,la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),ra=Math.min(R,la*.48)/la,rb=Math.min(R,lb*.48)/lb,s0=[p[0]+(a[0]-p[0])*ra,p[1]+(a[1]-p[1])*ra],s1=[p[0]+(b[0]-p[0])*rb,p[1]+(b[1]-p[1])*rb];
  i?s.lineTo(s0[0]*q,s0[1]*q):s.moveTo(s0[0]*q,s0[1]*q);if(R)s.quadraticCurveTo(p[0]*q,p[1]*q,s1[0]*q,s1[1]*q)});s.closePath();return s};
 const ex=(pts,d,m,r=2,b=1.2)=>{b=Math.min(b,d/2.5);const s=pts.getPoints?pts:sh(pts,r),g=new T.ExtrudeGeometry(s,{depth:(d-2*b)*q,bevelEnabled:true,bevelSize:b*q,bevelThickness:b*q,bevelOffset:-b*q,bevelSegments:3,curveSegments:7});g.translate(0,0,b*q);return k.mesh(g,m)};
 /* side-view outline, extruded from z0 to z1 */
 const slab=(pts,z0,z1,m,r=2,b=1.2,p=k.scene)=>k.put(p,ex(pts,z1-z0,m,r,b),0,-3,z0*q);
 const v3=(x,y,z)=>new T.Vector3(x*q,y*q-3,z*q);
 const rod=(a,b,r,m,r2=r,seg=36)=>{const d=b.clone().sub(a),g=new T.CylinderGeometry(r2*q,r*q,d.length(),seg),o=k.mesh(g,m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o};
 const pipe=(pts,r,m,seg=40)=>k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>v3(...p)),false,'catmullrom',.25),seg,r*q,12),m);
 const lathe=(prof,m)=>{const g=new T.LatheGeometry(prof.map(([x,r])=>new T.Vector2(r*q,x*q)),56);g.rotateZ(-Math.PI/2);const o=k.mesh(g,m);o.material=k.T&&m.clone();o.material.side=T.DoubleSide;return o};
 const inst=(geo,m,list)=>{const o=new T.InstancedMesh(geo,m,list.length),e=new T.Object3D;list.forEach((l,i)=>{e.position.set(...l.p);e.rotation.set(...(l.r||[0,0,0]));e.updateMatrix();o.setMatrixAt(i,e.matrix)});o.castShadow=o.receiveShadow=true;return o};
 /* faces with mm coordinates */
 const L=z=>k.face(null,'left',0,-3,z*q),R=z=>k.face(null,'right',0,-3,-z*q),F=x=>k.face(null,'front',x*q,-3,0),Rr=x=>k.face(null,'rear',x*q,-3,0);
 const at=(f,o,p,z=0)=>k.put(f,o,p[0]*q,p[1]*q,z*q),rt=p=>[-p[0],p[1]];
 const tx=(f,s,p,h=2.4,z=.2,o={})=>at(f,k.text(s,{h:h*q,...o}),p,z);
 const cy=(r,h,m,o)=>k.cyl(r*q,h*q,m,o),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m)=>k.rbox(w*q,h*q,d*q,r*q,m,.02);
 const screw=(r=3,m='#6d7476')=>{const g=new T.Group;g.add(cy(r*1.25,.5,'#08090a'));g.add(cy(r,1.4,m));const a=bx(r*1.3,r*.32,.4,'#08090a'),b=bx(r*.32,r*1.3,.4,'#08090a');at(g,a,[0,0],1.4);at(g,b,[0,0],1.4);return g};
 const hex=(r=3.2)=>{const g=new T.Group;g.add(cy(r,2,'#4a5053'));at(g,cy(r*.5,.2,'#08090a',{seg:6}),[0,0],2);return g};
 /* round multi-pin socket: contacts as [angle in degrees, distance from the centre 0..1], as on manual pages 125-136 */
 const mp=(r,pins,p=.075)=>{const g=new T.Group;g.add(k.ring(r*q,r*.8*q,3.6*q,S));g.add(cy(r*.8,1.2,'#0c0d0e'));at(g,bx(r*.18,r*.12,3.4,S),[0,r*.75]);for(const [a,d] of pins){const w=a*Math.PI/180;at(g,cy(r*p,.4,'#d9b45a'),[Math.cos(w)*d*r,Math.sin(w)*d*r],1.2)}return g},P12=[...Array(9)].map((_,i)=>[70-i*40,.6]).concat([[90,.05],[-60,.27],[-120,.27]]);
 const push=(r,m='#4a5053')=>{const g=new T.Group;g.add(k.ring(r*1.35*q,r*q,1.2*q,B2));g.add(cy(r*.95,2.2,m));at(g,k.ring(r*.55*q,r*.4*q,.3*q,'#25282a'),[0,0],2.2);return g};
 const kn=(r,h,o={})=>k.knob(r*q,h*q,o),sl=(w,h,o)=>k.slide(w*q,h*q,o);

 // ---- main body: cross-sections along the length, from the front and side outlines
 {const ring=(gx,top,bot=58.5,i=0,pk=0)=>({x:(183.5-gx)*q,pts:[[bot+i,-50+i],[bot+14+i,-64+i],[bot+21,-73+i],[125,-75.5+i],[top-14-i,-73+i],[top-4-i,-64+i],[top-i,-52+i],[top-i,46-i],[top-4-i,54-i],[top-14-i,59-i],[143.5,(pk?60.2:60.4)-i],[142.5,pk?51:60.5-i],[125,pk?51:61.5-i],[76.5,pk?51:58.6-i],[75.5,58.5-i],[bot+14,58-i],[bot+i,49-i]].map(([y,z])=>[y*q-3,z*q])});
  add(k.loft([ring(78,186,72,9),ring(81,194,66,4),ring(87,198,60,1.4),ring(95,198.5),ring(250,198.5),ring(262,196.5),ring(293.9,177.5),ring(294,177.5,58.5,0,1),ring(344,173.3,58.5,0,1),ring(344.1,173.3),ring(349,173),ring(352,172,58.5,2)],B));
  // seam between camera head and adapter
  slab([[208,-73.5],[247,-72.8],[264,-76.8],[280,-87],[296,-97.3],[345,-101.8],[345,-108],[208,-92]].map(p=>A(...p)),-38,42,B,3,1.2);slab([[135,-205],[345,-205],[345,-226],[135,-226]].map(p=>A(...p)),-33,34,B1,1,.6);
  const s=k.loft([ring(209.1,198.5,58.5,-.25),ring(210,198.5,58.5,-.25)],'#050606');add(s)}
 // front casting with cooling fins
 add(at(F(-150),ex([[50,-275],[129,-275],[129,-218],[141,-195],[141,-125],[134,-114],[128,-104],[45,-104],[37,-125],[37,-195],[50,-215]].map(p=>V(...p)),20,B,3,1.5),[0,0]).parent);
 const f0=F(-170);
 if(N9){for(let i=0;i<25;i++){const z=-35.2+i*2.92,a=Math.abs(z),w=(t,b)=>at(f0,bx(1.5,t-b,1.8,B2),[z,(t+b)/2],-.4),arc=Math.sqrt(Math.max(0,37.2**2-a*a));
   w(a>18.2&&a<33?140:158.4,a<17.5?94+arc:a<31?125.8:120);if(a<31)w(a<17.5?94-arc:62.3,a>25.8?53.8:46.6)}
  for(const z of [-25.4,25.6]){at(f0,rb(7,13,3,1.6,B1),[z,146.5],-.2);const g=new T.Group;g.add(cy(6.4,3.2,DK));at(g,cy(5.8,.4,B1),[0,0],3.2);at(f0,g,[z,152.4],-.2)}}
 else{
 {const fins=[];for(let i=0;i<42;i++){const x=59.2+i*1.47;let y0=-148;const d=Math.abs(x-88.7);if(d<18)y0=-(181.6-Math.sqrt(38*38-d*d))-0;fins.push([x,-117,Math.max(y0,-148)]);if(x>63&&x<116||1)fins.push([x,d<18?-(181.6+Math.sqrt(38*38-d*d)):-216,x>63.5&&x<115?-229:-224])}
  for(const [x,a,b] of fins){if(b>=a)continue;if(a==-117&&Math.hypot(x-121,(-132.7)-(-132))<9.6&&0)continue;const h=a-b,c=V(x,(a+b)/2);at(f0,bx(.75,h,1.6,B2),c,-.4)}}
 {const g=new T.Group;g.add(cy(8.8,2.5,DK));at(g,cy(7.7,.4,B1),[0,0],2.5);at(f0,g,V(121,-132.7))}}
 for(const x of [55,123.5])at(f0,screw(4),V(x,-228.5));
 // lens mount
 {const g=k.group(f0,0,(94)*q,0),pl=sh([[-31.5,32],[-18,32,1],[-15,35,1],[0,38.5,16],[15,35,1],[18,32,1],[32,32],[32,18,1],[35,15,1],[37,0,16],[35,-15,1],[32,-18,1],[32,-32],[18,-32,1],[15,-35,1],[0,-38.5,16],[-15,-35,1],[-18,-32,1],[-31.5,-32],[-31.5,-18,1],[-35,-15,1],[-37,0,16],[-35,15,1],[-31.5,18,1]],4);
  const m=new T.Group;m.add(ex(pl,3,DK,0,.6));
  if(H3){const ar=(a,b,r1,r2,d,mt,z)=>{const s=new T.Shape,A=a*Math.PI/180,B=b*Math.PI/180;s.absarc(0,0,r2*q,A,B);s.absarc(0,0,r1*q,B,A,true);at(m,k.mesh(new T.ExtrudeGeometry(s,{depth:d*q,bevelEnabled:false,curveSegments:40}),mt),[0,0],z)},n=[];
   at(m,k.ring(32.3*q,25.4*q,5.8*q,'#25282a'),[0,0],2.4);for(let i=0;i<110;i++){const a=i/110*Math.PI*2;n.push({p:[Math.cos(a)*32.3*q,Math.sin(a)*32.3*q,5.4*q],r:[0,0,a]})}m.add(inst(new T.BoxGeometry(.8*q,.9*q,5*q),k.mat('#25282a'),n));
   at(m,cy(25.4,.6,'#0c0d0e'),[0,0],2.6);at(m,k.ring(22.4*q,15.7*q,3.4*q,S),[0,0],3);for(const [a,b] of [[63,117],[181,240],[300,359]])ar(a,b,20,24.6,3.4,S,3);
   for(const [a,b] of [[51,81],[99,129],[140,168],[12,40],[190,202],[207,265],[275,333],[338,350]])ar(a,b,17.4,21.4,.3,k.mat('#4d5355',{metalness:.5,roughness:.5}),6.3);
   at(m,k.ring(15.7*q,14.9*q,3.8*q,'#25282a'),[0,0],3);at(m,cy(14.9,.5,'#050606'),[0,0],3);at(m,cy(10.4,.6,k.mat('#20343d',{metalness:.7,roughness:.1})),[0,0],3.4);
   at(m,rb(3.4,6,.6,1.6,DK),[0,19.4],6.3);at(m,cy(1.3,1.4,S),[0,20.8],6.6);for(const x of [-16.6,16.6]){at(m,rb(5,4,1.2,1,S),[x,0],6);at(m,screw(1.4),[x,0],6.9)}
   for(const x of [-26.9,26.9])for(const y of [-26.9,26.9])at(m,screw(3),[x,y],2.6);at(m,screw(1.6),[0,-25.8],7.8)}
  else{at(m,k.ring(32.3*q,27.5*q,12*q,'#25282a'),[0,0],2);const n=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2;n.push({p:[Math.cos(a)*32.3*q,Math.sin(a)*32.3*q,8*q],r:[0,0,a]})}m.add(inst(new T.BoxGeometry(.6*q,1.3*q,9*q),k.mat('#25282a'),n));
  at(m,k.ring(27.6*q,20.8*q,8*q,S),[0,0],3);for(const a of [Math.PI/2,Math.PI*7/6,Math.PI*11/6]){const s=new T.Shape,w=.42;s.absarc(0,0,28.2*q,a-w,a+w);s.absarc(0,0,22.5*q,a+w,a-w,true);const o=k.mesh(new T.ExtrudeGeometry(s,{depth:2*q,bevelEnabled:false}),S);at(m,o,[0,0],11)}
  at(m,cy(21,.5,'#050606'),[0,0],2);at(m,cy(14,.6,k.mat('#20343d',{metalness:.7,roughness:.1})),[0,0],2.4);at(m,cy(6.9,.6,k.mat('#4a2f55',{metalness:.7,roughness:.1})),[0,0],3);
  for(const [x,y] of [[62.3,-155.5],[116,-155.5],[62.3,-209],[116,-209]])at(m,hex(),[x-88.7,y+181.6],2.6);at(m,screw(1.5),[0,-29.8],14);}
  k.put(g,m,0,0,0);k.part('mount',m);
  const l=new T.Group;if(N9){at(l,ex([[0,-4.6],[21,-4.6],[21,4.6],[0,4.6]].map((p,i)=>[...p,i==1||i==2?4.6:0]),3,G,0,.5),[0,0]);for(const [x,y] of [[2.5,2.1],[2.5,-2.1]])at(l,screw(1.2),[x,y],3);l.rotation.z=.53;k.put(g,l,22.1*q,13.3*q,13.2*q);k.part('lenslock',l)}else if(H3){l.add(rod(new T.Vector3(0,0,0),new T.Vector3(6*q,0,0),1.7,S));l.add(k.put(l,bx(9.7,6.5,5.4,S),10*q,0,0));l.rotation.z=.38;k.put(g,l,Math.cos(.38)*30.4*q,Math.sin(.38)*30.4*q,5.8*q);k.part('lenslock',l)}else{l.add(k.put(l,rod(new T.Vector3(0,0,0),new T.Vector3(8*q,0,0),2.6,S),4*q,0,0));l.add(k.put(l,rod(new T.Vector3(0,0,0),new T.Vector3(6.5*q,0,0),4.2,G),11.5*q,0,0));l.rotation.z=.53;k.put(g,l,28*q,17*q,9*q);k.part('lenslock',l)}}
 // lens cable clamps
 for(const y of N9?[-133.7]:[-133.7,-185.2]){const g=new T.Group;g.add(rb(12.8,14,3,1,B1));for(const x of [-4.2,4.8])at(g,bx(1.2,14,3,B2),[x,0],3);at(g,bx(3,14,1.5,DK),[.3,0],3);at(g,screw(1.7),[.3,0],4.5);at(f0,g,V(43.4,y));k.part('fclamp',g)}
 // front control box
 {slab([[353,-233],[371,-237],[371,-268],[366,-275],[353,-275]].map(p=>A(...p)),-5,38,B1,3,1.4);slab([[353,-251],[371,-251],[371,-268],[366,-275],[353,-275]].map(p=>A(...p)),-33,-3,B1,3,1.4);
  const c=F(-187.6),pt=(x,y)=>V(x,y);
  const w=(x,y,a,b,r=3)=>{const o=ex([[-a/2,-b/2],[a/2,-b/2],[a/2,b/2],[-a/2,b/2]],1.2,DK,r,.4);at(c,o,pt(x,y),0)};
  w(93,-245,15,14);w(112,-245.5,17,14.5);w(91,-265,16.5,16,5);w(115,-262,17,20,5);
  for(const [x,y] of [[58.5,-252.5],[58.5,-270.5],[124,-237.5],[124,-270.5]])at(c,screw(1.9),pt(x,y));
  k.part('pfunc',at(c,sl(4.4,7.4,{at:0}),pt(94.7,-244.5),1.2),{zoom:4.5});tx(c,'ON\nOFF\nSEL',pt(92,-244.5),1.7,1.4,{align:'right'});tx(c,'P.FUNC',pt(93.5,-254),1.8);
  k.part('vfchar',at(c,push(4.4),pt(110.5,-243.8),1.2),{press:1,zoom:4.5});tx(c,'VF',pt(118.6,-246.8),1.6,1.4);tx(c,'CHAR',pt(116.8,-249.2),1.6,1.4);
  k.part('fmic',at(c,push(4.6),pt(91,-262.3),1.2),{press:1,zoom:4.5});tx(c,'MIC',pt(91.2,-269.6),1.8,1.4);
  {const g=kn(9.8,4,{mark:0,n:36});k.part('rotary',at(c,g,pt(115.8,-260),.8),{turn:1,zoom:4.5});tx(c,'MENU',pt(103.4,-263.3),1.8)}
  {const g=new T.Group;g.add(cy(4.8,2.4,'#5b6265'));at(g,k.text('PUSH\nSET',{h:1.5*q}),[0,0],2.5);k.part('set',at(c,g,pt(115.8,-260),4.4),{press:1,zoom:4.5})}
  // block that carries the lens connector: it points up and outwards
  at(c,ex([[56,-252],[56,-248],[62,-243],[80,-237],[84,-240],[84,-251],[80,-254],[79,-271],[65,-271],[64,-254]].map(p=>V(...p)),23,B1,1.5,.8),[0,0],-18);at(c,rb(14.5,15,.8,1,B2),pt(72,-262.5),5);
  const g=k.group(k.scene,-180*q,(275.6-240.6)*q-3,(68.3-88.7)*q),i=k.group(g,0,0,0);g.rotation.set(-Math.PI/2+.0,0,0);i.rotation.y=-.44;const o=mp(6.6,P12);o.add(at(o,k.ring(6.6*q,5.2*q,6*q,S),[0,0]));at(i,rb(20,15,3,2,B1),[0,0],-3);i.add(o);k.part('lensconn',o,{zoom:5,az:-1,el:-.6});tx(c,'LENS',pt(73.5,-247.5),2,5.2)}
 // wedge under the front, and the rear foot
 slab([[331,-275],[352,-275],[346,-283],[331,-283]].map(p=>A(...p)),-24.6,25,DK,1,.6);
 for(const [a,b] of [[-46,-38.5],[41,49]])slab([[90,-262],[116,-264],[104,-282],[93,-282],[90,-279]].map(p=>A(...p)),a,b,DK,2,1);slab([[70,-262],[128,-266],[122,-275.5],[70,-275.5]].map(p=>A(...p)),-40,40,B2,2,1);
 // ---- shoulder pad and lower castings
 k.part('pad',slab([[103,-64,5],[165,-64,10],[182,-71,14],[205,-78.5,18],[248,-79.5,18],[270,-71,14],[285,-57,8],[302,-54.5,5],[308,-62],[287,-98,10],[262,-111,8],[135,-111]].map(([x,y,r])=>[...O(x,y),r]),-37,38,RB,3,7),{el:-.1,zoom:12});
 slab([[283,-218],[352,-218],[352,-275.5],[309,-275.5],[300,-262]].map(p=>A(...p)),-49.5,50,B,2,1.6);
 slab([[50,-170],[86,-170],[133,-219],[104,-262],[104,-272],[70,-272],[51,-184]].map(p=>A(...p)),-50.5,53,B,2,2);
 // ---- fiber adapter
 slab([[85,-70],[33,-70],[30,-78],[15,-152],[20,-158],[52,-172],[85,-172]].map(p=>A(...p)),-34,43,B,2.5,1.6);
 {const l=L(43.2);at(l,ex([[24,-180],[53,-164],[75,-164],[75,-237],[36,-237]].map(p=>O(...p)),1,B1,2,.4),[0,0]);for(const [x,y] of [[26.5,-180],[72,-167],[72,-233.5],[36.5,-233.5]])at(l,screw(1.7),O(x,y),1);at(l,rb(12,3,.6,1.4,'#050606'),O(71,-240.3))}
 // top deck
 slab([[33,-70],[208,-70],[208,-81],[33,-81]].map(p=>A(...p)),-36,40,B1,1.5,1);slab([[65,-69],[82,-64],[130,-63],[142,-58],[207,-58],[207,-70]].map(p=>A(...p)),-30,32,B,1.5,1.2);slab([[162,-58],[203,-50],[205,-51],[205,-58]].map(p=>A(...p)),-17,18,B1,1,.6);
 for(const s of [-1,1])for(const [a,b] of [[147,158],[190,201]])slab([[a,-68],[b,-68],[b-1,-62],[a+1,-62]].map(p=>A(...p)),s>0?31.6:-30.6,s>0?32.6:-29.6,'#050606',1,.2);
 for(const x of [98,139,178])for(const z of [-32,35])add(k.put(k.scene,bx(27,1,3,'#050606'),(183.5-x)*q,206.2*q-3,z*q));
 // ---- operator side: cover panels, intercom tile, screws
 const l=L(61.2);
 {const inner=[[160,-147],[287,-147],[287,-217],[250,-238],[120,-238],[113,-226],[108,-176],[113,-164],[155,-163]].map(p=>O(...p));at(l,ex(inner,4.6,P,5,1.8),[0,0],-2);
  for(const y of [-177,-187,-197,-207]){const a=O(204.5,y);at(l,rb(153,4.4,1.3,2.1,k.mat('#22262a',{roughness:.6})),a,2.2)}
  at(l,bx(.8,95,.4,'#050606'),O(211.5,-192),2.35);
  at(l,ex([[95,-141],[161,-139.6],[161,-142],[95,-142.6]].map(p=>O(...p)),.8,k.mat('#1b86b8',{roughness:.5}),.2,.1),[0,0]);
  for(const [x,y] of [[94,-118.5],[200.5,-118.5],[222,-118.5],[336,-118.5],[97.5,-244.5],[200.5,-244.5],[222,-244.5]]){const yy=y>-150?-10:-8.5;at(l,rb(7.6,9,5,3,B2),O(x,y),yy);at(l,screw(2.9),O(x,y),yy+5)}}
 {const til=sh([[295,-128],[349,-128],[349,-196],[295,-196]].map(p=>O(...p)),3),rows=[[-185.5,'icphone','INCOM'],[-167,'icpgm','PGM']],el=(y,r=1)=>{const c=O(315.5,y),w=new T.Path;w.absellipse(c[0]*q,c[1]*q,18.6*q*r,8.7*q*r,0,Math.PI*2,true);return w};
  for(const [y] of rows)til.holes.push(el(y));
  const tg=new T.ExtrudeGeometry(til,{depth:11*q,bevelEnabled:false,curveSegments:40}),tm=k.mesh(tg,B1);at(l,tm,[0,0],-9.8);
  for(const [y,id,s] of rows){const c=O(315.5,y),d=k.group(l,c[0]*q,c[1]*q,-4.6*q),pl=k.cyl(q,.4*q,B2);pl.scale.set(18.8,8.9,1);d.add(pl);d.rotation.y=.27;
   k.part(id,at(l,kn(7,8.5,{n:24}),O(327.5,y),-9),{turn:1});const a=k.mesh(new T.RingGeometry(9.7*q,10.7*q,24,1,Math.PI-.75,1.35),new T.MeshBasicMaterial({color:INK}));at(l,a,O(327.5,y),1.3);tx(l,s,O(341.5,y-6.5),2.1,1.35)}
  k.part('icmic',at(l,push(4.4),O(327.5,-150.5),.6),{press:1});tx(l,'MIC',O(340,-154.5),2.1,1.3);tx(l,H3?'HC-HD300':'HDK-'+v,O(322,-136),String(v).length>2||H3?4.6:5.4,1.3)}
 {const g=new T.Group;g.add(cy(6.6,4,S));at(g,cy(4.4,5,S),[0,0],4);at(g,cy(6,1.6,S),[0,0],9);at(g,cy(2.4,.2,'#08090a',{seg:6}),[0,0],10.6);k.part('hook',at(L(43),g,O(57,-246)))}
 {const p=L(53.1);at(p,rb(13.5,16,1.4,4,B2),O(101.5,-88.7));k.part('power',at(p,sl(4.6,9,{at:0}),O(101.5,-88.7),1.4),{zoom:6});tx(p,H3?'BS\nOFF\nEXT':'BS/CCU\nOFF\nEXT',O(90.6,-88.7),2.1,.3,{align:'left'});for(const y of [-84.6,-88.7,-92.9])at(p,cy(.55,.2,INK),O(93,y));tx(p,'POWER',O(92,-76.2),2.8,.3);
  const g=new T.Group;g.add(cy(3.3,.8,B2));at(g,cy(2.2,1.4,'#3fbf5a'),[0,0],.4);k.part('powerled',at(p,g,O(101.5,-101)),{zoom:6});tx(p,'ACTIVE',O(93.8,-102.6),2,.3,{align:'left'});if(!H3)tx(p,'STANDBY',O(93.8,-98.8),2,.3,{align:'left'});at(p,cy(.8,.3,'#3fbf5a'),O(96.3,-102.6));if(!H3)at(p,cy(.8,.3,'#e0303a'),O(96.3,-98.8))
  for(const [x,y] of [[129,-107],[71,-126.5]])at(p,screw(2),O(x,y));const u=L(49.2);for(const x of [97,107.5])at(u,screw(2.7),O(x,-59.5))}
 // switch panel, drawn from the open-cover picture; hinged cover on top
 {const c=O(320,-77),W=k.group(L(50.2),c[0]*q,c[1]*q,0),s=69/129,Wp=(x,y)=>[(x-404)*s,(891-y)*s];
  at(W,ex([[340,848],[468,848],[468,864],[432,934],[340,934]].map(p=>Wp(...p)),1.6,B1,2.2,.6),[0,0]);
  const t=(z,x,y,h=1.7,o)=>tx(W,z,Wp(x,y),h,1.8,o),line=(x,y,w,h)=>at(W,bx(w*s,h*s,.15,INK),Wp(x+w/2,y+h/2),1.55),fr=(x,y,w,h)=>{line(x,y,w,.6);line(x,y+h,w,.6);line(x,y,.6,h);line(x+w,y,.6,h)};
  fr(352,861,19,22);fr(371,861,23,22);fr(346,892,16,23);fr(362,892,21,23);fr(383,892,22,23);fr(405,892,23,23);
  const S1=(id,x,y,a)=>k.part(id,at(W,sl(3.7,7.6,{at:a}),Wp(x,y),1.6),{zoom:4.5});
  S1('shutt',365,872,-1);t('SET\nON\nOFF',360.8,872,1.6,{align:'right'});t('SHUTT/SP-V',360,887,1.8);S1('filthead',388,872,1);t('FIL\nHEAD',383.6,875,1.5,{align:'right'});
  for(const [id,x,a] of [['ccf',409,F5?['A','B','C','D','E']:['A','B','C','D']],['ndf',434,F5?['1','2','3','4','5']:['1','2','3','4']]]){const c0=Wp(x,872);k.part(id,at(W,kn(4.6,5,{n:20}),c0,1.6),{turn:1,zoom:4.5});a.forEach((z,i)=>{const an=(F5?[2.09,1.57,1.05,.49,-.05]:[2.45,1.85,1.27,.68])[i];tx(W,z,[c0[0]+Math.cos(an)*6.5,c0[1]+Math.sin(an)*6.5],1.7,1.8)})}
  t('CC',409,885);t('ND',434,885);t('FILTER',422,889,1.8);k.part('filtled',at(W,cy(1.1,1,'#d7d13c'),Wp(421.5,880),1.6),{zoom:4.5});
  S1('gain',356,903,1);t('0\nM\nH',351.6,903,1.7,{align:'right'});t('GAIN',353,919,1.8);S1('output',378.5,903,1);t('CAM\nBARS',374.1,903,1.6,{align:'right'});t('OUTPUT',373,919,1.8);S1('awbsel',399.5,903,1);t('A\nB\nOFF',395.1,903,1.6,{align:'right'});t('AWB',395,919,1.8);S1('awb',421.5,903,1);t('AWB\nABB',417.1,903,1.6,{align:'right'});
  for(const p of [[345,853],[463,853],[345,929],[428,929]])at(W,screw(1.6),Wp(...p),1.6);
  const h=O(320,-104),H=k.group(L(54),h[0]*q,h[1]*q,0),loc=p=>{const a=O(...p);return[a[0]-h[0],a[1]-h[1]]};
  at(H,ex([[285,-101],[355,-101],[355,-54.5],[310,-54.5]].map(loc),6.5,B,3,2.2),[0,0],0);at(H,ex([[292,-97],[350,-97],[350,-60],[313,-60]].map(loc),.8,B1,3,.4),[0,0],6.2);
  for(const x of [288.5,349])at(H,rb(9,8.5,6,1.6,B1),loc([x,-104.5]),-.5);at(H,rb(44,7,4.5,1,B),loc([319,-104.5]),0);at(H,rb(26,2.4,.5,1,B2),loc([319,-103]),4.5);
  k.part('cover',H,{zoom:10});DOOR=t=>{H.rotation.x=-t*2.2}}
 // ---- far side
 const r=R(75);
 {const inner=[[101,-103,6],[318,-117,5],[319,-201,4],[108,-201.5,8],[98,-192,3],[98,-165,3]].map(([x,y,z])=>[...rt(A(x,y)),z]).reverse();at(r,ex(inner,1.8,B1,4,.7),[0,0],-1);
  at(r,ex([[116,-96],[313,-112],[313,-115],[116,-99.5]].map(p=>rt(A(...p))).reverse(),1.4,DK,.8,.3),[0,0],-1.2);at(r,rb(31,28,.8,2.5,P),rt(A(115.5,-178)),.8);
  at(r,rb(37,9,.8,1,'#050606'),rt(A(245.5,-95.5)),-3.6);at(r,rb(66,9,.8,1,P),rt(A(246,-192)),.8);for(let i=0;i<4;i++)A97?at(r,rb(95,5.6,1.3,2.7,k.mat('#22262a',{roughness:.6})),rt(A(265.5,-148-i*9)),.8):at(r,rb(19,2.2,1.2,.4,'#050606'),rt(A(236.5+i*22.5,-203.6)),-1);
  at(r,ex([[248,-137.6],[313.5,-138.4],[313.5,-140.6],[248,-139.4]].map(p=>rt(A(...p))).reverse(),.8,k.mat('#1b86b8',{roughness:.5}),.2,.1),[0,0],.6);
  at(r,bx(.8,96,.3,'#050606'),rt(A(209.5,-153)),.8);
  for(const [x,y] of [[95.5,-85],[199,-85],[220,-85],[333,-110],[92.5,-210.5],[199,-210.5],[220,-210.5],[333,-210.5]]){const z=y>-150?-10:-21.5;at(r,rb(7.6,9,4.5,3,B2),rt(A(x,y)),z);at(r,screw(2.9),rt(A(x,y)),z+4.5)}}
 {const g=R(49.6),p=(x,y)=>rt(A(x,y));at(g,rb(37.5,13,1.4,6.4,B2),p(317.3,-229.4));k.part('ret1',at(g,push(4),p(312,-229.6),1.4),{press:1});k.part('ret2',at(g,push(4),p(329.4,-229.6),1.4),{press:1});tx(g,'RET-1',p(304.6,-226),1.6,1.6);tx(g,'RET-2\n/MIC',p(321.3,-226.4),1.6,1.6);
  const d=ex([[295,-241.5],[344,-241.5],[344,-259.5],[305,-259.5]].map(a=>p(...a)).reverse(),1.6,DK,2.5,.6);k.part('card',at(g,d,[0,0]),{zoom:6});tx(g,'MEMORY CARD',p(324,-250.5),2.4,1.8);
  for(const [x,y] of [[284.8,-223.4],[341.5,-223.4],[307.5,-271],[348,-271]])at(g,screw(2.1),p(x,y));
  const h=R(50.6),b=new T.Group;b.add(cy(8.2,1.4,DK));at(b,cy(5.6,3.4,'#0c0d0e'),[0,0],1.4);at(b,cy(2,.3,G),[0,0],4.8);k.part('breaker',at(h,b,p(104.2,-237.5)));tx(h,'BREAKER',p(105,-227.6),3);
  at(h,screw(1.9),p(127,-222.4));const e=R(46);for(const x of [95.6,105.5])at(e,screw(2.7),p(x,-269.3));
  // cable clamp at the bottom rear
  const c=new T.Group;c.add(rb(19.5,36,8,1.5,B1));for(let i=-2;i<=2;i++)at(c,bx(1.2,36,1,B2),[i*4,0],8);
  {const o=new T.Shape;o.absarc(0,0,8.7*q,0,Math.PI*2);const w=new T.Path;for(let i=0;i<48;i++){const a=-i/48*Math.PI*2,R=(i%4<2?5.6:3.9)*q;i?w.lineTo(Math.cos(a)*R,Math.sin(a)*R):w.moveTo(Math.cos(a)*R,Math.sin(a)*R)}w.closePath();o.holes.push(w);const m=k.mesh(new T.ExtrudeGeometry(o,{depth:19.5*q,bevelEnabled:false,curveSegments:24}),RB);m.rotation.y=Math.PI/2;c.add(k.put(c,m,-9.75*q,7.5*q,13.6*q));at(c,bx(19.5,21,1.2,DK),[0,-7.5],13.5);at(c,bx(19.5,1.2,8,DK),[0,-17.6],7);at(c,cy(6.3,5.5,B2),[0,-7],14.7);at(c,k.ring(6.4*q,5*q,1*q,DK),[0,-7],20)}
  k.part('camclamp',at(h,c,p(85.3,-248)));
  const m=new T.Group;m.add(rb(10.4,14,5,1,DK));at(m,bx(1,14,1,B2),[.6,0],5);at(m,screw(1.6),[-2.6,0],5);tx(R(76.5),'3',rt(A(115.5,-178)),19,.4);
  k.part('micclamp',at(R(33.6),m,p(70,-157.3)))}
 // CAMERA connector: flange, turning elbow, fiber socket
 {const g=new T.Group,c=A(55.5,-103),p0=v3(c[0],c[1],-33),p1=v3(c[0],c[1],-52),dir=[13,-56];const e=(t,z=-52)=>v3(c[0]+dir[0]*t,c[1]+dir[1]*t,z);
  g.add(rod(v3(c[0],c[1],-33.5),v3(c[0],c[1],-38),24,DK));g.add(rod(p0,p1,16,B1));const s=k.mesh(new T.SphereGeometry(15.4*q,32,20),B1);s.position.copy(p1);g.add(s);g.add(rod(e(0),e(.72),14.2,B1,H3?12.4:12.2));
  if(H3){g.add(rod(e(.7),e(.92),12.4,B1));const w=k.group(null,0,0,0),n=e(1.01),u=new T.Vector3(-dir[0],-dir[1],0).normalize();w.position.copy(n);w.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u);const P=(o,y,z=0,x=0)=>{o.position.set(x*q,y*q,z*q);w.add(o);return o},cyl=(r,h,m)=>k.mesh(new T.CylinderGeometry(r*q,r*q,h*q,40),m);
   P(k.mesh(new T.BoxGeometry(27*q,12.6*q,32*q),B1),0);P(k.mesh(new T.BoxGeometry(26*q,2*q,27*q),DK),-7.3);P(cyl(12,4.6,B2),-9.6);P(cyl(9.8,.4,'#0c0d0e'),-12);P(k.mesh(new T.BoxGeometry(6*q,.6*q,11*q),k.mat('#2a2e30')),-12.2);for(const z of [-3.2,3.2])P(cyl(1.1,.5,'#d9dfdf'),-12.5,z);for(const [x,z] of [[10,-10.6],[-10,10.6]])P(cyl(1.7,.8,'#6d7476'),-8.6,z,x);g.add(w)}
  else{g.add(rod(e(.72),e(.79),14,DK));g.add(rod(e(.79),e(1.24),9.7,S));g.add(rod(e(1.14),e(1.26),10.2,S));g.add(rod(e(1.255),e(1.262),8.6,'#050606'));
  for(const [dx,dy] of [[5,-4],[-5,-4]])g.add(rod(v3(c[0]+dir[0]*1.26+dx,c[1]+dir[1]*1.26,-52+dy),v3(c[0]+dir[0]*1.27+dx,c[1]+dir[1]*1.27,-52+dy),1.5,'#d9b45a'));for(const z of [-47,-57])g.add(rod(v3(c[0]+dir[0]*1.26,c[1]+dir[1]*1.26,z),v3(c[0]+dir[0]*1.275,c[1]+dir[1]*1.275,z),1.9,'#eef2f2'));}
  add(g);k.part('camconn',g,{n:[0,0,-1],zoom:10,az:-.5});
  const h=R(38);for(const [x,y] of [[62,-84],[35,-106.5],[68,-118.5]])at(h,screw(2.7),rt(A(x,y)));
  // clamp carried by the elbow
  const m=new T.Group;m.rotation.z=.22;m.add(k.put(m,bx(24,17,18,B1),-4*q,0,0));for(const y of [-5,0,5])m.add(k.put(m,bx(25,1.4,19,B2),-4*q,y*q,0));const a=rod(new T.Vector3(8*q,0,0),new T.Vector3(16*q,0,0),7,DK);m.add(a);const w=k.group(k.scene,0,0,0),z=A(32,-133);w.add(m);m.position.copy(v3(z[0],z[1],-54));k.part('camclamp',w,{n:[0,0,-1]})}
 // ---- handle
 {const H=[[197.6,-20,6],[209.5,-4.8,7],[320,-11,2],[374,-12,3],[376.5,-15],[376,-24,4],[369,-27.5,6],[349,-33,14],[341,-44,10],[341,-60,1],[328,-60,1],[328,-44,10],[321,-30,8],[212,-31,3],[225,-69,1],[213,-69,1],[203.5,-40,3]].map(([x,y,z])=>[...A(x,y),z]),g=new T.Group;add(g);
  slab(H,-12.4,12.6,B,3,2.6,g);slab([[204,-18,4],[212,-8.8,5],[310,-15.3,6],[319,-24,6],[317,-33.5,3],[302,-39,7],[288,-41.7,8],[238,-37,3],[213,-32,3],[203,-26,3]].map(([x,y,z])=>[...A(x,y),z]),-15.4,15.6,RB,3,4.2,g);
  slab([[212,-68],[240,-69],[240,-74],[205,-74]].map(p=>A(...p)),-20,20,B1,1.5,1,g);k.part('hand',g,{zoom:14});
  const t=k.face(null,'top',0,264.4*q-3,0),plate=rb(53,19,.9,3,B2);at(t,plate,[183.5-349,0],-.6);
  for(const [id,x,s] of [['ret2',356.5,'RET-2/MIC'],['ret1',341.5,'RET-1']]){k.part(id,at(t,push(4),[183.5-x,-1.5],.2),{press:1,zoom:6});tx(t,s,[183.5-x,6.3],1.9,.6)}
  for(const [x,y] of [[327,6],[372,-6]])at(t,screw(1.7),[183.5-x,y],.2)}
 // base block under the handle: viewfinder connector, lock, belt hook and slide rail
 slab([[300,-62],[343,-62],[343,-83],[300,-83]].map(p=>A(...p)),-19,20,B1,2,1.4);slab([[286,-80],[341,-80],[341,-103],[300,-99],[286,-93]].map(p=>A(...p)),-30,31,B,2,1.4);slab([[343,-58],[357,-58],[357,-100],[343,-103]].map(p=>A(...p)),-33,33,B1,1.5,1);slab([[371,-60],[378,-60],[378,-101],[371,-101]].map(p=>A(...p)),-30,30,B1,1,.6);slab([[357,-62],[374,-67],[374,-98],[357,-98]].map(p=>A(...p)),-22,24,B2,1.5,1);
 {const w=k.group(k.scene,0,0,0),a=A(357,-54);w.add(k.put(w,bx(12,5,39.6,DK),a[0]*q,a[1]*q-3,-8.4*q))}
 {const n=R(19),p=(x,y)=>rt(A(x,y)),g=new T.Group;g.add(cy(8,3,DK));at(g,k.ring(7*q,5.6*q,6*q,S),[0,0],2);at(g,cy(5.7,.4,'#0c0d0e'),[0,0],2.6);const pins=[];for(let i=0;i<20;i++)pins.push({p:[(i%5-2)*1.7*q,(1.5-(i/5|0))*1.7*q,3.4*q],r:[Math.PI/2,0,0]});g.add(inst(new T.CylinderGeometry(.42*q,.42*q,1.2*q,8),k.mat('#d9b45a'),pins));k.part('vfconn',at(n,g,p(307.5,-70)),{zoom:6});tx(n,'VF',p(318.5,-77),2.4);
  k.part('vflock',at(R(30),rb(11,4,3.5,1,DK),p(298.5,-79)),{press:1,zoom:6});
  const h=new T.Group;h.add(cy(5.2,6,S));at(h,cy(5.4,1.6,S),[0,0],6);at(h,cy(2,.2,'#08090a',{seg:6}),[0,0],7.6);k.part('hook',at(n,h,p(334.5,-64.5)));
  const c=new T.Group;c.add(rb(14,7,4,1,DK));at(c,bx(14,1.2,3,B2),[0,1.4],4);k.part('vfclamp',at(R(38),c,p(334,-96.5)),{zoom:6});at(R(34),bx(13,6,5,B1),p(334,-96.5))}
 // ---- rear, upper part: intercom panel leaning forward
 const lean=(x,y,a)=>{const f=k.face(null,'rear',x*q,y*q-3,0),i=k.group(f,0,0,0);i.rotation.x=a;return i};
 {const U=lean(161.6,160.5,-.2),y0=160.5,c=Math.cos(.2),P1=(x,y)=>{const a=RR(x,y);return[a[0],(a[1]-y0)/c]},u=(id,o,x,y,opt)=>k.part(id,at(U,o,P1(x,y),1.4),{zoom:5,...opt}),t=(s,x,y,h=1.9,o)=>tx(U,s,P1(x,y),h,1.6,o),line=(x,y,x2,y2)=>{const a=P1(x,y),b=P1(x2,y2);at(U,bx(Math.abs(a[0]-b[0])+.35,Math.abs(a[1]-b[1])+.35,.12,INK),[(a[0]+b[0])/2,(a[1]+b[1])/2],1.45)};
  {const a=P1(501,663);at(U,rb(58.6,64,1.4,2,B2),a);const b=P1(501,437);at(U,rb(70,7,2,1.5,B1),b)}
  for(const [x,y] of [[343,492],[658,492],[343,831],[658,831]])at(U,screw(2.6),P1(x,y),1.4);
  for(const y of [490,820]){const a=P1(372,y),b=P1(630,y),o=k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[a[0],1],[a[0]+1.5,6],[a[0]+5,7.5],[b[0]-5,7.5],[b[0]-1.5,6],[b[0],1]].map(p=>new T.Vector3(p[0]*q,a[1]*q,p[1]*q))),30,1.5*q,8),B1);U.add(o)}
  u('gtally',rb(12,3.6,2.6,1.6,'#2e9c48'),425,437);u('rtally',rb(12,3.6,2.6,1.6,'#b3202a'),590,437);
  const side=a=>{const s=sl(3.2,5.6,{at:a}),g=new T.Group;s.rotation.z=-Math.PI/2;g.add(s);return g};
  u('tallysw',side(1),400,541);t('REAR TALLY',398,521);t('OFF',367,541,1.6);t('ACT',430,541,1.6);
  u('fvr',side(0),505,541);t('INCOM SEL',506,521);t('INC1\nFRONT',472,541,1.5);t('INC2\nFRONT',542,541,1.5);t('REAR',506,559,1.6);
  u('call',cy(3.8,3.4,'#25282a'),592,540,{press:1});t('CALL',640,524,1.9);
  for(const [id,x] of [['ret1s',456],['ret2s',556]]){u(id,kn(4.9,6,{n:22}),x,611,{turn:1});[['1',-37,0],['2',-33,-19],['3',-20,-32],['4',1,-38]].forEach(([s,dx,dy])=>t(s,x+dx,611+dy,1.6))}t('1 — RET — 2',506,646,1.7);
  for(const [n,x] of [['ic1',376],['ic2',627]]){u(n+'vol',kn(4.3,6,{n:20}),x,610,{turn:1});t('INCOM',x,649,1.7);u(n+'p1',kn(4.3,6,{n:20}),x,683,{turn:1});t('PGM1',x,722,1.7);u(n+'p2',kn(4.3,6,{n:20}),x,755,{turn:1});t('PGM2',x,793,1.7)}
  t('INCOM1',375,575,1.6);t('INCOM2',629,575,1.6);
  for(const [n,x] of [['ic1',451],['ic2',551]]){u(n+'mic',sl(3.1,6,{at:0}),x,693);t('ON\nOFF\nPTT',x+10.5,695,1.6,{align:'left'});u('talk',sl(3.1,6,{at:0}),x,767);t('PROD\nBOTH\nENG',x+10.5,767,1.6,{align:'left'});t('MIC',x-24,731,1.6);line(x-23,693,x-12,693);line(x-23,693,x-23,720);line(x-23,742,x-23,767);line(x-23,767,x-12,767)}
  line(333,567,333,803);line(333,803,669,803);line(669,567,669,803);line(333,567,413,567);line(589,567,669,567);line(413,567,413,657);line(589,567,589,657);line(413,657,589,657);line(501,657,501,803);
  // headset connectors on the lip below, facing down and back
  at(U,rb(58.6,6.5,1.4,1.5,B2),P1(501,884));for(const x of [343,658])at(U,screw(1.9),P1(x,881),1.4);t(v==99?'ENG — INCOM — PROD':'1 — INCOM — 2',500,894,2.6);
  const I=lean(153.6,112.4,1.16);at(I,rb(58,31,1.6,2,B2),[(501-531)*.1671,0]);for(const [n,x] of [['ic1',415],['ic2',575]]){const o=k.xlr(5,{r:11.4*q,a:-2.7});k.part(n,at(I,o,[(x-531)*.1671,0],1.6),{zoom:7,el:.45})}for(const x of [343,658])for(const y of [-12.5,12.5])at(I,screw(1.9),[(x-531)*.1671,y],1.6)}
 // ---- rear, lower part: connector panel leaning under
 {const a=.2256,Q=lean(125.3,56,a),c=Math.cos(a),P2=(x,y)=>{const v=RR(x,y);return[v[0],(v[1]-56)/c]},t=(s,x,y,h=2,o)=>tx(Q,s,P2(x,y),h,1.6,o),w=(id,o,x,y,opt)=>k.part(id,at(Q,o,P2(x,y),1.4),{zoom:6,...opt}),line=(x,y,x2,y2)=>{const a=P2(x,y),b=P2(x2,y2);at(Q,bx(Math.abs(a[0]-b[0])+.4,Math.abs(a[1]-b[1])+.4,.12,INK),[(a[0]+b[0])/2,(a[1]+b[1])/2],1.45)};
  at(Q,ex([[252,1055],[752,1055],[762,1205],[815,1210],[832,1235],[832,1540],[815,1556],[735,1556],[728,1490],[330,1490],[322,1556],[230,1556],[212,1535],[212,1235],[225,1210],[250,1200]].map(p=>P2(...p)).reverse(),1.4,B2,1.5,.5),[0,0]);
  const nut=()=>{const g=k.bnc();g.scale.setScalar(.86);g.add(k.ring(.31,.24,.09,DK));return g},blue=(o)=>{o.userData.nub.material=k.mat('#3d6fd1');return o};
  w('qtv',nut(),315,1141);w('qtvsw',blue(sl(4.6,5.6)),427,1121);t('Q-TV/GL',427,1091,1.9);t('MON',427,1150,1.9);line(362,1141,390,1141);line(390,1121,390,1141);line(390,1121,412,1121);
  w('monsdi',nut(),315,1243);t('MON SDI',383,1198,2);
  w('mic1p',blue(sl(4.4,7.2)),389,1264);w('mic2p',blue(sl(4.4,7.2,{at:0})),432,1264);t('+12V',411,1233,1.7);t('+48V',411,1297,1.7);t('OFF',480,1296,1.7);line(448,1264,460,1264);line(460,1264,460,1296);line(389,1286,389,1308);line(300,1308,389,1308);line(432,1286,432,1308);
  {const j=k.jack(3.6*q);j.add(k.ring(4.9*q,3.6*q,1.2*q,DK));w('ear',j,509,1167)}t('EARPHONE',504,1130,1.6);
  w('dcout',mp(6.3,[[135,.4],[45,.4],[-90,.4]],.11),490,1243);t('DC OUT',555,1271,2);w('sdi',nut(),649,1243);t('SDI OUT',583,1196,2);w('io',mp(6.9,P12),660,1135);t('I/O',622,1094,2);
  w('remote',mp(7.9,[[112,.55],[68,.55],[175,.52],[5,.52],[228,.5],[-48,.5],[-90,.6],[0,0]],.08),742,1290);if(A97){at(Q,rb(31.2,31.2,1.4,2,B1),P2(596,1399),1.3);for(const x of [515,673])for(const y of [1323,1476])at(Q,screw(2.4),P2(x,y),2.6)}else{t('REM',801,1331,2.1);w('aux',nut(),600,1402);t('AUX OUT',597,1338,2)}
  for(const [id,x,s] of [['mic1',295,'MIC-1'],['mic2',432,'MIC-2']]){const o=k.xlr(3,{r:10.6*q,a:.52});o.add(k.put(o,k.rbox(9*q,5.5*q,2*q,1*q,S),0,12*q,0));for(const [dx,dy] of [[-7.6,10.4],[7.8,-10.4]])at(o,screw(2),[dx,dy]);w(id,o,x,1402);t(s,x,1476,2.2)}
  {const g=new T.Group;g.add(rb(22.5,24.5,2.4,1.5,G));const o=k.xlr(4,{r:9.6*q,male:1,a:2.9});at(g,o,[.2,.3],2.4);for(const [x,y] of [[8.2,9.4],[-7.9,-9]])at(g,screw(2.1),[x,y],2.4);w('dcin',g,753,1422);t('DC IN',738,1514,2)}
  for(const [x,y] of [[282,1078],[717,1078],[244,1247],[798,1246],[244,1527],[798,1527],...(A97?[]:[[529,1350]])])at(Q,screw(2.6),P2(x,y),1.4);at(Q,cy(1.1,.6,'#050606'),P2(556,1121),1.4);
  // expansion connector under a cover at the bottom
  const e=Rr(114.4),g=new T.Group;g.add(rb(54,17,3,2,B1));if(H3)at(e,g,[0,14.2]);else{at(g,ex([[-19,4.6],[19,4.6],[16.6,-4.6],[-16.6,-4.6]].reverse(),1.6,DK,2,.3),[0,0],3);at(g,ex([[-18,3.8],[18,3.8],[15.8,-3.8],[-15.8,-3.8]].reverse(),.4,'#050606',1.6,.1),[0,0],4.5);for(const x of [-22.6,22.6]){at(g,cy(2,2.4,S,{seg:6}),[x,0],3);at(g,cy(1,.2,'#050606'),[x,0],5.4)}const pn=[];[17,16,17].forEach((n,r)=>{for(let i=0;i<n;i++)pn.push({p:[(i-(n-1)/2)*1.78*q,(1-r)*2.2*q,5.1*q],r:[Math.PI/2,0,0]})});g.add(inst(new T.CylinderGeometry(.42*q,.42*q,.6*q,8),k.mat('#d9b45a'),pn));k.part('exp',at(e,g,[0,14.2]));}for(const x of [337,724])at(e,screw(3.6),[(x-531)*.1671,9.7],0)}
 // ---- viewfinder VFL200HD
 if(!V4){const yc=188.8,xc=-225,W=k.group(null,0,0,0),z0=133;
  slab([[375,-59.8,3],[430,-59.8,6],[445,-71,6],[445,-104,3],[439,-106],[375,-106]].map(([x,y,z])=>[...A(x,y),z]),-53,45,B,3,3,W);slab([[377,-63],[430,-63],[440,-74],[440,-101],[377,-103]].map(p=>A(...p)),-62.5,-52,B1,3,1.6,W);
  // rings, prism housing and eyepiece tube
  const zr=(a,b,r,m,r2)=>W.add(rod(v3(xc,yc,a),v3(xc,yc,b),r,m,r2,48));zr(45,47,34,B1);zr(47,56.5,36.3,B);zr(56.5,69.5,35.6,B1);zr(69.5,77.3,36.3,B);zr(77.8,91.5,37.6,B);zr(91.5,105,37.6,B,26);
  {const o=ex([[-190,88],[-261,88],[-262,112],[-206,169.5],[-190,169.5]].map(([x,z])=>[x,-z]),50,B,5,7);o.rotation.x=-Math.PI/2;W.add(o);o.position.set(0,(yc-25)*q-3,0)}
  const xr=(a,b,r,m,r2)=>W.add(rod(v3(a,yc,z0),v3(b,yc,z0),r,m,r2,48));xr(-218,-191,25,B,37);xr(-191.5,-187,37.4,B);xr(-187,-174,36.6,B1);
  {const n=[];for(let i=0;i<60;i++){const a=i/60*Math.PI*2;n.push({p:[-180*q,(yc+Math.cos(a)*36.6)*q-3,(z0+Math.sin(a)*36.6)*q],r:[a,0,0]})}W.add(inst(new T.BoxGeometry(13*q,1.2*q,1.8*q),B,n))}
  {const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#444';x.fillRect(0,0,32,32);x.strokeStyle='#000';x.lineWidth=5;for(const d of [-32,0,32]){x.beginPath();x.moveTo(d,0);x.lineTo(d+32,32);x.moveTo(d+32,0);x.lineTo(d,32);x.stroke()}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(76,14);const m=new T.MeshStandardMaterial({color:'#1e2022',roughness:.85,bumpMap:t,bumpScale:.02,map:t});m.color.set('#2a2d2f');xr(-172.5,-134,34.2,m)}
  const cup=lathe([[-134,33],[-126,33],[-124,31],[-121.5,33.5],[-118.5,30.5],[-115.5,33.5],[-113,31],[-111,31.5],[-107,33.6],[-102.5,34.2],[-99.6,33.4],[-99,32.4],[-102.5,32.4],[-107,31.4],[-111,28]],RB);
  {const p=cup.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/q;if(x>-111){const s=-p.getZ(i)/q/34,f=(x+111)/12;p.setX(i,(x+f*s*12)*q)}}cup.geometry.computeVertexNormals()}
  W.add(k.put(W,cup,0,yc*q-3,z0*q));xr(-130,-129,30.5,k.mat('#1d3038',{metalness:.7,roughness:.08}));
  {const f=k.face(null,'left',-234.5*q,yc*q-3,140.2*q);f.rotation.y=-.785;at(f,rb(30,17.5,.9,.6,B2),[0,0],-.2)}
  k.part('vfb',W,{zoom:15,n:[-1,0,.5]});
  // front panel
  const p=F(-261.4),pt=(x,y)=>V(x,y);at(p,k.frame(91*q,31.5*q,4*q,2*q,4*q,B1),pt(88.7,-86.3),-.6);at(p,rb(87.5,28,.6,3,B2),pt(88.7,-86.3),-.2);
  for(const [id,x,s] of [['peak',56.3,'PEAKING'],['contr',76.3,'CONTRAST'],['bri',91.2,'BRIGHT']]){at(p,cy(5.6,1.6,DK,{seg:6}),pt(x,-80.9),.3);k.part(id,at(p,kn(4.4,11,{n:14}),pt(x,-80.9),1.6),{turn:1,zoom:5});tx(p,s,pt(x,-74.6),1.7,.6)}
  for(const x of [66.2,83.7])at(p,rb(2.2,8,3.5,1,DK),pt(x,-77.2),.3);
  for(const [i,x] of [[1,71.3],[2,81.2],[3,91.2]]){const g=new T.Group;g.add(cy(1.9,1,G));const s=rod(new T.Vector3(0,0,0),new T.Vector3(0,-2.6*q,6*q),1,S,1.5,12);g.add(s);k.part('fkeys',at(p,g,pt(x,-94.4),.4),{zoom:5});tx(p,'F'+i,pt(x,-88.7),2,.6);tx(p,'OFF',pt(x,-98.4),1.6,.6)}
  {const g=new T.Group;g.add(k.ring(10*q,8.4*q,1*q,DK));g.add(kn(7.4,6,{mark:0,n:26}));at(g,cy(3.2,.8,DK),[0,0],6);k.part('vfmenu',at(p,g,pt(111,-90.9),.4),{turn:1,zoom:5});tx(p,'MENU',pt(111,-78.6),1.7,.6)}
  // guard bar in front of the knobs
  {const y=275.6-91.5;add(pipe([[-259,y,-39],[-272,y,-39],[-286,y,-37],[-290,y,-31],[-290,y,30],[-286,y,37],[-272,y,39],[-259,y,39]],1.9,B1,60))}
  // tally lamps, holder plate, levers, cable
  k.part('ftally',slab([[409,-60],[410,-50,3],[414,-46.5,3],[426,-49,5],[438,-57,4],[440,-64]].map(([x,y,z])=>[...A(x,y),z||0]),27,38.6,k.mat('#eef0ee',{roughness:.35}),2,2),{zoom:7,n:[-1,0,0]});
  // foot on the back and the lamp beside it: HDK-99 manual page 25, HDK-73 page 25 (top and left views). The drawings do not give the lamp's height; it is centred on the foot
  slab([[-192,187],[-192,209.5],[-182,214.5,1],[-182,182,1]],-44.5,29.5,B1,.5,.6);
  {const g=new T.Group;g.add(rb(9.5,12,1.2,.4,k.mat('#e4e6e4',{roughness:.4})));for(let i=0;i<4;i++)at(g,bx(.6,12,.5,G),[-3+i*2,0],1.2);k.part('vrtally',at(Rr(-190.4),g,[-34.2,198]),{zoom:6,az:0,n:[-.3,.7,1]})}
  {const g=new T.Group;g.add(rb(29.5,21.5,2,1.5,DK));at(g,rb(16,13,.6,1,B2),[0,-4.3],2);for(const x of [-8.8,8.8])at(g,screw(2.4),[x,6.4],2);k.part('mich',at(R(62.6),g,rt(A(413,-72.3))))}
  {const d=new T.Group;d.add(rb(4,3,12,.8,DK));for(let i=0;i<8;i++)k.put(d,bx(4.2,.8,.7,B2),0,-1.5*q,(i*1.5+.8)*q);d.position.set(-183.5*q,(yc-37.6)*q-3,(z0-6)*q);W.add(d);k.part('diop',d,{zoom:7,el:-.4})}
  {const h=k.group(k.face(null,'top',-203*q,(yc+27.5)*q-3,115.6*q),0,0,0);h.rotation.x=-.5;h.add(rb(13,9,3,1.5,DK));at(h,rb(9,5,2.4,1.5,G),[0,-1],3);k.part('eyerel',h,{zoom:7})}
  const g0=A(379,-87);add(rod(v3(g0[0],g0[1],-62),v3(g0[0]+4,g0[1],-77),7,B2,4.4));for(let i=0;i<5;i++)add(rod(v3(g0[0]+i*.8,g0[1],-64-i*2.6),v3(g0[0]+i*.8+.3,g0[1],-65.2-i*2.6),7.6-i*.5,RB))}
 // ---- viewfinder VF421HD: side views from the dimension drawings, depth from the top view on page 25
 else{const W=k.group(null,0,0,0),yc=187.7,z0=124.5,zr=(a,b,r,m,r2)=>W.add(rod(v3(-223.8,yc,a),v3(-223.8,yc,b),r,m,r2,48)),xr=(a,b,r,m,r2)=>W.add(rod(v3(a,yc,z0),v3(b,yc,z0),r,m,r2,56));
  slab([[-190,166,12],[-188.5,190,2],[-190,211,16],[-200,216.2,8],[-250,216.2,14],[-265,206,10],[-269.3,192,12],[-265.7,180.5,3],[-257,166,3],[-252,162.6,5],[-200,162.6,12]],-43.4,52.3,B,3,5,W);
  slab([[-189,189.9],[-268.8,189.9],[-268.8,189.4],[-189,189.4]],-43.7,52.6,B2,0,.05,W);
  zr(46,72,27.8,B);zr(72,72.9,28.6,B2);zr(72.8,91,31,B);zr(91,94,31,B,29.3);{const e=k.mesh(new T.SphereGeometry(q,32,20),B);e.scale.set(13,33,7);W.add(k.put(W,e,-225*q,yc*q-3,88*q))}
  // prism housing, seen from above, with the ridge round its middle
  const pr=(pts,y0,y1,b,m=B)=>{const o=ex(pts.map(([x,z,r])=>[x,-z,r]).reverse(),y1-y0,m,3,b);o.rotation.x=-Math.PI/2;W.add(o);o.position.set(0,y0*q-3,0)};
  pr([[-191,87],[-258,87,5],[-258,100,16],[-199,161,8],[-191,161,3]],158.8,217,7);pr([[-191,87],[-258.6,87],[-258.6,101,14],[-199.6,161.8,7],[-191,161.8]],177.6,197.4,1.4);pr([[-191,72.4],[-259.8,86],[-259.8,101.5,14],[-200.5,162.8,7],[-191,162.8]],185.6,189.7,1);
  // eyepiece: base ring, diopter ring, hatched tube, rubber
  xr(-191.6,-187.7,36.8,B);xr(-187.9,-173,36,B1);{const n=[];for(let i=0;i<64;i++){const a=i/64*Math.PI*2;if(Math.abs(a-Math.PI)>.42)n.push({p:[-181*q,(yc+Math.cos(a)*36)*q-3,(z0+Math.sin(a)*36)*q],r:[a,0,0]})}W.add(inst(new T.BoxGeometry(13*q,1.3*q,1.9*q),B,n))}
  xr(-173,-169,32.6,B);
  {const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#555';x.fillRect(0,0,32,32);x.strokeStyle='#000';x.lineWidth=5;x.strokeRect(0,0,32,32);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(72,12);xr(-169.3,-134.6,34.1,new T.MeshStandardMaterial({color:'#2a2d2f',roughness:.85,bumpMap:t,bumpScale:.02,map:t}))}
  {const cup=lathe([[-134.8,34.5],[-133.6,36],[-128.5,36],[-126.8,30.6],[-122.7,35],[-118.8,30.4],[-114,35.2],[-109,36],[-104,36.6],[-100,37],[-99.4,36],[-104,35],[-109,33.6],[-114,32],[-118.8,28]],RB),p=cup.geometry.attributes.position;
   for(let i=0;i<p.count;i++){const x=p.getX(i)/q;if(x>-117.5){const s=-p.getZ(i)/Math.hypot(p.getZ(i),p.getY(i)),h=s>0?Math.min(1,s/.85)**1.25:0,f=(x+117.5)/18.1;p.setX(i,(-117.5+f*(3.5+26*h))*q);const g=1+f*h*(s>.85?.09:.09*s);p.setZ(i,p.getZ(i)*g)}}cup.geometry.computeVertexNormals();W.add(k.put(W,cup,0,yc*q-3,z0*q))}
  xr(-131,-130,30.4,k.mat('#1d3038',{metalness:.7,roughness:.08}));
  k.part('vfb',W,{zoom:15,n:[-1,0,.5]});
  // sloping front panel; heights are read from the front view
  const pf=k.face(null,'front',-261.4*q,173.4*q-3,0),p=k.group(pf,0,0,0),pt=(z,y)=>[z,(y-173.4)*1.166];p.rotation.x=.54;
  at(p,ex([[-34.5,162.4],[42.6,162.4],[40.6,182.8],[-32.6,182.8]].map(a=>pt(...a)),1.4,B2,3.5,.5),[0,0],-.5);
  for(const [id,x,s] of [['peak',-26.5,'PEAKING'],['contr',-6.7,'CONTRAST'],['bri',8.3,'BRIGHT']]){at(p,cy(5,1.2,DK),pt(x,171.4),.9);k.part(id,at(p,kn(3.6,9,{n:16}),pt(x,171.4),2),{turn:1,zoom:5});tx(p,s,pt(x-(s=='CONTRAST'?-1:0),179.6),1.9,1)}
  for(const x of [-16.7,18.1])at(p,rb(2.8,18,8.5,1.2,DK),pt(x,171.6),.6);
  for(const [id,x,s,a,b] of [['zebsw',26.1,'ZEBRA','ON','OFF'],['tallyv',36.1,'TALLY','HIGH','LOW']]){const g=new T.Group;g.add(cy(1.8,1,G));g.add(rod(new T.Vector3(0,0,0),new T.Vector3(0,-2.4*q,6*q),1,S,1.4,12));k.part(id,at(p,g,pt(x,172.8),.9),{zoom:5});tx(p,s,pt(x,179.6),1.9,1);tx(p,a,pt(x,177.2),1.5,1);tx(p,b,pt(x,166.9),1.5,1)}tx(p,'OFF',pt(32,172.6),1.5,1);
  // tally lamps
  slab([[-240,215.4],[-256,216.4],[-266,205,3],[-269.6,196],[-262,196]],24.2,40.8,B1,2,.6);
  k.part('ftally',slab([[-242.5,214],[-247,219.8,3],[-251,221,3],[-257,221,5],[-262,216.4,5],[-267.2,205.6,3],[-268.6,200.6,3],[-262,200]],27.4,37.4,k.mat('#eef0ee',{roughness:.35}),2,2.4),{zoom:7,n:[-1,0,0]});
  {const g=new T.Group;g.add(rb(6,11,1.4,.5,k.mat('#e4e6e4',{roughness:.4})));for(let i=0;i<4;i++)at(g,bx(6,.6,.5,G),[0,-3+i*2],1.4);k.part('vrtally',at(Rr(-188.4),g,[-42.4,200]),{zoom:6,az:0,n:[-.3,.7,1]})}
  // foot on the back that slides on the camera
  slab([[-188,181],[-178.4,177,1],[-178.4,218,1],[-188,211.5]],-34.6,39.4,B1,.5,.6,W);
  // plate for the microphone holder, cable with its bend protector
  {const g=new T.Group;g.add(rb(29,21.5,5.6,1,DK));for(const x of [-9,9])at(g,screw(2.5),[x,6.9],5.6);k.part('mich',at(R(43.6),g,[222.5,200.8]))}
  {const X=-237.4,Y=179.5;add(rod(v3(X,Y,-43),v3(X,Y,-47.5),7,B1));for(let i=0;i<6;i++)add(rod(v3(X,Y,-47.5-i*1.8),v3(X,Y,-48.6-i*1.8),5.8-i*.18,RB));add(rod(v3(X,Y,-47),v3(X,Y,-58),4.6,RB,4));add(rod(v3(X,Y,-57),v3(X,Y,-66),3.4,RB))}
  // diopter lever under the ring, eyepiece release on top
  {const f=k.face(null,'bottom',-181.6*q,(yc-35.6)*q-3,z0*q),w=k.group(null,0,0,0);w.add(k.put(w,bx(13,1.6,14,DK),-181.6*q,(yc-35.8)*q-3,z0*q));w.add(k.put(w,k.rbox(5.6*q,5.4*q,8*q,1*q,S),-186*q,(yc-34.4)*q-3,z0*q));k.part('diop',w,{n:[0,-1,0],zoom:7,el:-.4})}
  {const h=k.group(k.face(null,'top',-194.2*q,(yc+30.4)*q-3,106.8*q),0,0,0);h.add(rb(7,10.4,7.6,1,DK));for(let i=0;i<3;i++)at(h,bx(.7,10,.6,G),[-1.6+i*1.4,0],7.6);k.part('eyerel',h,{zoom:7})}
 }
 // no drawing or photo shows the underside: say so on the model
 {const w=k.group(k.scene,-122*q,-.5*q-3,0);w.rotation.y=Math.PI/2;for(const [t,z] of [['UNDERSIDE',-6],['NOT DOCUMENTED',6]]){const o=k.text(t,{h:7*q});o.rotation.x=Math.PI/2;w.add(k.put(w,o,0,0,-z*q))}}
 return DOOR;
};
