/* DJI High-Bright Remote Monitor (RXD2). Sizes from the user guide v1.6 p. 16. All parts are read back in mm from the two angled drawings on p. 1,
 which are true parallel views (seen from 47.8 degrees to the side and 16.6 degrees above, and from 58 and 11.3 degrees), and from DJI's straight product photo of the back,
 which also shows the expansion plate and the NP-F adapter. Units are mm: x to the right seen from the front, y up from the middle of the monitor, z to the front from the glass. */
const HBMON=k=>{
const T=k.T,S=.05,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#333538',.6),SIDE=q('#3b3d40',.5,{metalness:.2}),ANT=q('#1f2022',.66),DARK=q('#1b1c1e',.7),MID=q('#38393b',.6),BLK=q('#0b0b0c',.85),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),GLASS=q('#050607',.18),INK='#d3d7d9',WHITE=k.mat('#e6e9ea',{roughness:.4});
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g},put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rb=(w,h,d,r,m,b=.4)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||48}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),pl=(p,d,m,b=.4)=>k.plate(p.map(a=>[a[0]*S,a[1]*S]),d*S,m,b*S),wire=(p,r,m)=>k.cable(p.map(a=>a.map(b=>b*S)),r*S,m),txt=(s,h,o={})=>k.text(s,{h:h*S,color:INK,...o});
/* g with +z turned to a direction */
const dirG=(p,x,y,z,d,upv)=>{const g=G(p,x,y,z),n=V(...d).normalize(),u=V(...(upv||(Math.abs(n.y)>.94?[-1,0,0]:[0,1,0]))),X=u.clone().cross(n).normalize(),Yv=n.clone().cross(X);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Yv,n));return g};
const screw=(p,x,y,z,r=2.6,m=MET)=>{const g=G(p,x,y,z);g.add(ring(r,r*.62,.5,BLK));g.add(cyl(r*.62,.35,m,{seg:20}));put(g,cyl(r*.3,.4,BLK,{seg:6}));return g};
const surf=(v,ix,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(a=>a*S),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
const skin=(R,m,caps=true)=>{const v=[],ix=[],n=R[0].length;R.forEach(r=>r.forEach(p=>v.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}if(caps)for(const r of [0,R.length-1]){const o=v.length/3,c=[0,0,0];R[r].forEach(p=>{p.forEach((a,i)=>c[i]+=a/n);v.push(...p)});v.push(...c);for(let i=0;i<n;i++)ix.push(o+n,o+i,o+(i+1)%n)}return surf(v,ix,m)};
const mix=(a,b,t)=>a+(b-a)*t;
const arc=(cx,cy,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=mix(a,b,i/n)*rad;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
/* the kit reads n in the frame of the parent; here n is given in the frame of the part */
/* A part inside another part would light up with the outer one, so each part moves to a holder of its own at the same place. */
let base;const part=(id,o,p={})=>{const P=o.parent;if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
const root=G(k.scene,0,66.4,20);base=root;const CUT=q('#0b0c0d',.9),FR=q('#4b4e52',.45,{metalness:.35}),FR2=q('#3d4043',.5,{metalness:.3}),PLT=q('#2a2b2d',.65);
/* plate with openings: outline and holes in mm */
const hp=(o,hs,d,m,b=0)=>{const s=new T.Shape(o.map(a=>new T.Vector2(a[0]*S,a[1]*S)));for(const h of hs)s.holes.push(new T.Path(h.map(a=>new T.Vector2(a[0]*S,a[1]*S))));return k.ext(s,d*S,m,b*S)};
const ccw=P=>P.reduce((s,c,i)=>{const d=P[(i+1)%P.length];return s+c[0]*d[1]-d[0]*c[1]},0)<0?P.slice().reverse():P;
const rc=(x,y,w,h,r,n)=>rrect(w,h,r,n).map(a=>[a[0]+x,a[1]+y]);
const hex=(p,x,y,z,r)=>{const g=G(p,x,y,z);g.add(ring(r,r*.72,.35,MID));put(g,cyl(r*.72,.25,DARK));put(g,cyl(r*.34,.3,BLK,{seg:6}));return g};
const hole=(p,x,y,z,r,id)=>{const g=G(p,x,y,z);g.add(ring(r+.35,r,.2,MET));put(g,cyl(r,.08,BLK));put(g,ring(r,r*.87,.14,FR2));part(id,g,{zoom:5});return g};
/* the monitor itself: 184 x 120.7 mm, front glass at z = 0 */
{const c=G(root),O=(w,h,r,z,dy=0)=>rrect(w,h,r).map(([x,y])=>[x,y+dy,z]);
 c.add(skin([O(172.4,109.8,5,-.2),O(172.4,109.8,5,.5),O(176.4,114,7.4,.5),O(183,119.6,10.4,-2.4),O(184,120.7,10.6,-3.6),O(184,120.7,10.6,-17.8),O(183.2,119.4,10.4,-18.6),O(175,103.6,9,-23.7),O(174,102.4,9,-24.3)].reverse(),BODY,false));
 put(c,rb(172.4,109.8,.5,5,GLASS,0),0,0,-.5);const B=dirG(c,0,0,-24.3,[0,0,-1],[0,1,0]);
 const slot=rc(0,17.15,100,45.5,4.6),vent=s=>rc(69.1*s,-.3,25.6,92,4);
 const bp=hp(rrect(174,102.4,9),[slot,vent(1),vent(-1)],1.2,BODY);put(B,bp,0,0,-1.2);
 B.add(skin([slot.map(a=>[...a,0]),slot.map(a=>[...a,-12.7])],PLT,false));put(B,rb(100,45.5,.4,4.6,PLT,0),0,17.15,-13);
 /* top: vents at both ends, on a small step */
 for(const s of [-1,1]){const st=G(c);const P=dirG(st,s*67,0,0,[s,0,0],[0,1,0]);const pr=ccw((s>0?[[16,60.4],[20.6,60.4],[21.8,59.2],[21.8,56.6],[16,60]]:[[-16,60.4],[-20.6,60.4],[-21.8,59.2],[-21.8,56.6],[-16,60]]));put(P,pl(pr,28,BODY,.2),0,0,-14);
  const v=dirG(c,s*66.5,60.35,-12.7,[0,1,0],[0,0,-1]);v.add(rb(26,9.4,.12,1.2,BLK,0));for(let i=0;i<12;i++)put(v,rb(.95,9.2,.5,.2,BODY,.08),(i-5.5)*2.1,0,0);part('vent',v,{zoom:6})}
 /* cooling ribs on the back */
 for(const s of [-1,1]){const v=G(B);put(v,rb(25.6,92,.4,4,CUT,0),69.1*s,-.3,-5);v.add(skin([vent(s).map(a=>[...a,0]),vent(s).map(a=>[...a,-5])],BODY,false));const X=i=>s*(-78.9+2.79*i)*-1;
  const rib=(i,a,b,h)=>put(v,rb(1.15,b-a,h+4.6,.35,BODY,.15),X(i),(a+b)/2,-4.7);
  for(let i=0;i<8;i++){const lo=[16.7,-17.3];if(i<2){rib(i,16.7,32.8,-.1);rib(i,-17.3,16.7,-1.1);rib(i,-31.8,-17.3,-.1)}else if(i==2){rib(i,16.7,32.8,-.1);rib(i,-17.3,16.7,-1.1);rib(i,-33,-17.3,-.1)}else{rib(i,38,44.6,-.1);rib(i,32.8,38,-1.1);rib(i,16.7,32.8,-.1);rib(i,-17.3,16.7,-1.1);rib(i,-33,-17.3,-.1);rib(i,-38,-33,-1.1);rib(i,-45.3,-38,-.1)}}
  for(const y of [40.7,-40.9]){put(v,rb(9.6,9.8,4.6,3,BODY,.2),s*76.6,y+(y>0?-.2:.3),-4.8);put(v,cyl(4.7,.5,BODY),s*76.2,y,-.3);hex(v,s*76.2,y,.15,3.4)}
  put(v,rb(4.1,1.2,4.6,.4,BODY,.1),s*77.6,33.2,-4.7);put(v,rb(4.1,1.2,4.6,.4,BODY,.1),s*77.6,-32.2,-4.7);part('ribs',v,{zoom:8,n:[0,0,1]})}
 /* battery slot: contacts, latch, hooks */
 {const b=G(B);const w=-43.5;put(b,rb(6.2,38,12.6,1,PLT,.2),-46.6,17.15,-12.7);const cn=G(b,w,18.5,-9.4);cn.add(box(1.4,14,5.4,DARK));for(let i=0;i<6;i++){put(cn,rb(4.2,1,1.2,.3,GOLD,.1),2,(i-2.5)*2.2,2.6)}
  for(const y of [27.4,6.6])put(b,rb(6.4,2,2,.4,MID,.2),-45.4,y,-1.8);put(b,rb(2.3,24,2,.5,MID,.25),-41,17,-2);put(b,rb(1.6,24,1.4,.5,MID,.2),-43.4,17,-2);
  for(const x of [-34.8,43])put(b,cyl(2.5,.12,BLK),x,22.6,-12.6);
  for(const [x,y,s] of [[-24.5,39.9,1],[1.3,39.9,1],[37,39.9,1],[-25,-5.6,-1],[1,-5.6,-1],[22,-5.6,-1]])put(b,rb(6,3.4,2.2,.3,MID,.2),x,y-s*1.7,-10.6);
  const l=G(b,4.5,18,-12.6);l.add(rb(49,25.7,.12,2.6,q('#1f1b1f',.55),0));put(l,txt('DJI High-Bright Remote Monitor',1.7),0,2,.14);put(l,txt('RXD2',1.7),0,-1.6,.14);
  for(const x of [-22.5,30])for(const y of [28,8.6]){const s=hex(b,x,y,-12.6,1.7);part('m2',s,{zoom:4})}part('slot',b,{zoom:7})}
 {const r=G(B,26,-14.4,0);r.add(k.frame(13.4*S,11.6*S,.5*S,.5*S,2*S,MID));put(r,rb(12.6,10.8,.2,1.8,BLK,0));put(r,rb(11,9.4,2.3,1.6,MID,.35),0,0,.1);put(r,txt('RELEASE',1.45),0,0,2.42);part('release',r,{zoom:4,press:.03})}
 /* cover of the expansion plate port, or the expansion plate */
 const scr=(p,z)=>{for(const x of [-40,40])for(const y of [-28,-46.7])hex(p,x,y,z,2.5)};
 {const C=G(B);base=C;const e=G(C);put(e,rb(88.4,26.8,1,4.4,BODY,.25),0,-37,-.6);put(e,k.frame(88.9*S,27.3*S,.12*S,.3*S,4.6*S,BLK),0,-37,0);scr(e,.45);part('cover',e,{zoom:7});base=root;k.extra('plate',C,true)}
 {const C=G(B);base=C;const e=G(C);put(e,rb(88.4,26.8,1,4.4,BODY,.25),0,-37,-.6);scr(e,.45);
  const R=(x,y0,y1,r,z)=>rrect(2*x,y1-y0,r).map(([a,b])=>[a,b+(y0+y1)/2,z]);e.add(skin([R(36,-51,-24.6,5,.2),R(35.8,-50.8,-25,5,3.6),R(35.2,-50.2,-31.2,4.6,9.6),R(34.4,-49.4,-31.9,4,10.2)],BODY,false));
  const rd=(x,y,r)=>arc(x,y,r,0,360,40).slice(0,40),cy=-40.6,X1=-22.3,X2=22;put(e,hp(rrect(68.8,17.5,4).map(([a,b])=>[a,b-40.65]),[rd(X1,cy,7.7),rd(X2,cy,7.7),rc(0,cy,16.4,7.4,1.2)],1.4,BODY),0,0,8.8);
  const cup=(p,r,d)=>{p.add(skin([rd(0,0,r).map(a=>[...a,0]),rd(0,0,r).map(a=>[...a,-d])],DARK,false));put(p,cyl(r,.2,BLK),0,0,-d)};
  {const g=G(C,X1,cy,10.2);cup(g,7.7,8);put(g,ring(5.3,4.3,8.4,MET),0,0,-7.8);put(g,cyl(4.3,2,BLK),0,0,-6.4);for(let i=0;i<6;i++){const t=(i*60+30)*rad;put(g,cyl(.45,1,GOLD,{seg:12}),Math.cos(t)*2.3,Math.sin(t)*2.3,-4.6)}part('dcin',g,{zoom:4})}
  {const g=G(C,0,cy,9.9);g.add(rb(16.2,7.2,.1,1.2,DARK,0));const P=[[-6.9,2.6],[-6.9,-.4],[-5.3,-2.5],[5.3,-2.5],[6.9,-.4],[6.9,2.6]];put(g,pl(ccw(P),.4,MET,0),0,0,.05);put(g,pl(ccw(P.map(([a,b])=>[a*.93,b*.86])),.42,BLK,0),0,0,.06);put(g,box(10.4,.9,.5,DARK),0,.5,.05);part('hdmiout',g,{zoom:4})}
  {const g=G(C,X2,cy,10.2);cup(g,7.7,8);put(g,cyl(5.4,1.6,MET),0,0,-7.8);put(g,ring(4.85,4.1,7.6,MET),0,0,-6.6);put(g,cyl(4.1,.2,q('#26282a',.7)),0,0,-4);put(g,ring(1.6,.55,2,q('#cfc9ba',.6)),0,0,-4);put(g,cyl(.55,2,GOLD,{seg:16}),0,0,-4);for(const s of [-1,1]){const e2=dirG(g,4.6*s,0,-1.6,[s,0,0],[0,1,0]);e2.add(cyl(.8,1.6,MET,{seg:20}))}part('sdiout',g,{zoom:4})}
  part('plate',e,{zoom:7});base=root;k.extra('plate',C)}
 part('x',c,{zoom:13})
 /* touchscreen */
 const sc=G(root);sc.add(k.screen(150.8*S,94.25*S,1920,(cx,w,h,st)=>HB_UI.draw(cx,w,h,st)));sc.position.z=.05*S;part('screen',sc,{zoom:12})}
/* right side, seen from the front: audio, card, HDMI, USB-C. Local x runs to the back */
{const R=dirG(root,92,0,0,[1,0,0],[0,1,0]);
 {const g=G(R,8.7,38.9,0);g.add(ring(4,3.3,.25,SIDE));put(g,cyl(3.3,.1,DARK));put(g,ring(2.7,1.75,.3,MET));put(g,cyl(1.75,.12,BLK));part('audio',g,{zoom:4});
  const h=G(R,2.9,38.9,.03);put(h,pl(ccw(arc(0,0,1.9,90,270,14).concat(arc(0,0,1.6,270,90,14))),.05,WHITE,0));for(const y of [-1.8,1.8])put(h,rb(1.1,.9,.06,.2,WHITE,0),.35,y,0)}
 {const g=G(R,9.1,17.2,0);g.add(rb(7.1,14.4,.2,1.4,SIDE,.1));put(g,rb(6.3,13.6,.22,1.1,DARK,0));put(g,k.frame(2*S,11.4*S,.35*S,.3*S,.9*S,MET),1.7,0,.1);put(g,rb(1.4,10.8,.3,.5,BLK,0),1.7,0,.02);const t=txt('SD CARD',1.35);t.rotation.z=Math.PI/2;put(g,t,-1.5,1.4,.24);part('sd',g,{zoom:4})}
 {const g=G(R,7.8,-7.9,0);g.add(rb(8.4,17.4,.25,1.6,SIDE,.12));put(g,rb(7,15.9,.28,1.2,DARK,0));const P=[[-2.7,7],[-2.7,-7],[1.3,-7],[2.7,-5.6],[2.7,5.6],[1.3,7]];put(g,pl(ccw(P),.4,MET,0));put(g,pl(ccw(P.map(([a,b])=>[a*.84,b*.94])),.44,BLK,0));put(g,box(.8,10.6,.6,DARK),-.2,0,.1);part('hdmi',g,{zoom:4});const t=txt('HDMI',1.7);t.rotation.z=Math.PI/2;put(R,t,2,-7.9,.03)}
 {const g=G(R,9.4,-29.6,0);g.add(rb(4.4,9.9,.25,2.2,SIDE,.1));put(g,k.frame(3.4*S,9*S,.4*S,.4*S,1.6*S,MET));put(g,rb(2.6,8.2,.3,1.3,BLK,0));put(g,box(.7,5.8,.45,MET));part('usb',g,{zoom:4});
  const u=G(R,3.9,-29.6,.02);u.rotation.z=Math.PI/2;u.add(box(2.8,.22,.06,WHITE));put(u,cyl(.4,.06,WHITE,{seg:16}),-1.5,0,0);put(u,pl(ccw([[1.3,-.42],[2.05,0],[1.3,.42]]),.06,WHITE,0));for(const s of [-1,1]){const d=box(1,.2,.06,WHITE);d.rotation.z=s*.7;put(u,d,-.2,s*.34,0);put(u,s>0?cyl(.28,.06,WHITE,{seg:12}):box(.48,.48,.06,WHITE),.55,s*.68,0)}}}
/* left side: light and power button. Local x runs to the front */
{const D=dirG(root,-92,0,0,[-1,0,0],[0,1,0]);
 {const g=G(D,-11.7,39.7,0);g.add(rb(2.6,3,.15,.7,k.mat('#e9eef0',{roughness:.35,emissive:'#9fb4bd',emissiveIntensity:.5}),0));part('led',g,{zoom:4})}
 {const g=G(D,-12,27.3,0);g.add(rb(10.4,10.6,.3,2.4,SIDE,.12));put(g,rb(9,9.2,.34,2,BLK,0));const b=G(g,0,0,.2);b.add(rb(8.2,8.4,.9,1.7,MID,.3));put(b,pl(ccw(arc(0,0,1.8,125,415,18).concat(arc(0,0,1.35,415,125,18))),.05,WHITE,0),0,-.2,.92);put(b,box(.45,2,.05,WHITE),0,1,.94);part('power',b,{zoom:4,press:.03})}}
/* four antennas */
{const A=G(root);const one=x=>{const g=dirG(A,x,60.35,-9.64,[0,1,0],[0,0,-1]);g.add(ring(6.3,5.4,.5,MID));put(g,cyl(5.2,2.2,ANT));put(g,cyl(5.2,3.6,ANT,{top:6.2}),0,0,1.6);put(g,cyl(6.3,4.1,ANT),0,0,5.2);put(g,cyl(6.1,.3,BLK),0,0,9.3);put(g,cyl(6.45,23.6,ANT),0,0,9.6);
 const R=[];for(let i=0;i<=6;i++){const a=i/6*82*rad;R.push(Array.from({length:40},(_,j)=>{const t=j/40*2*Math.PI,r=3.45+3*Math.cos(a);return [Math.cos(t)*r,Math.sin(t)*r,33.2+4*Math.sin(a)]}))}g.add(skin(R,ANT))};
 for(const x of [-43.95,-14.65,14.65,43.95])one(x);part('ant',A,{zoom:11,n:[0,.2,1]})}
/* expansion-protective frame */
{const F=G(root);base=F;const f=G(F);
 const ext=(P,x,w,s,m=FR,b=.5,hs=[])=>{/* P in (z,y), pulled outwards from x to x+w on side s */const g=dirG(f,s*x,0,0,[s,0,0],[0,1,0]);g.add(hp(ccw(P.map(([z,y])=>[-s*z,y])),hs.map(h=>h.map(([z,y])=>[-s*z,y])),w,m,b));return g};
 const wing=[[-29,24],[-29.6,21],[-31.5,19.2],[-38,17.9],[-44.5,15.2],[-48,12.4],[-50,8]],low=[[-50,-32],[-49,-35],[-46,-37.6],[-33.5,-40.2],[-30.4,-41.8],[-29,-45]],W=[...wing,...low];
 for(const s of [-1,1]){const hl=rc(-11.6,1,14.2,94,4.4);
  ext([[1.2,-50],[1.2,50],[-28,50],[-28,-50]],92.6,2.3,s,FR,.3,[hl]);
  ext([[-19.6,-46],[-1,-50.4],[-1,-52],[-29,-52],...W.slice().reverse(),[-29,52],[-1,52],[-1,51],[-19.6,48],[-19.6,-46]].slice(0,-1),94.6,3.6,s,FR,.6);
  /* thicker rear part with the electronics of the grip port */
  ext([[-22.6,-40.6],[-22.6,18],...W.map(([z,y])=>[z,y])],90.6,4.4,s,FR2,.4);{const g=dirG(f,s*90.4,0,0,[-s,0,0],[0,1,0]);g.add(hp(ccw([[-27,16.5],[-31.5,15.8],[-44,12],[-47.8,10],[-49.2,6],[-49.2,-31],[-48,-34],[-45,-36.2],[-32,-39],[-27,-39.6]].map(([z,y])=>[s*z,y])),[],.5,BODY,.15));hex(g,s*-25.4,14.4,.45,2.1);hex(g,s*-39.5,-35.2,.45,2.1)}
  const cap=(P,z0,z1,m=FR,b=.7)=>{const g=G(f,0,0,z0);g.add(pl(ccw(P.map(([x,y])=>[s*x,y])),z1-z0,m,b))};
  cap([[98.2,49],[98.2,56],[93.8,66.2],[77.9,66.2],[75.3,60.7],[81.4,60.7],...arc(81.4,49.75,10.95,90,0,8),[92.35,49]],-29,1.2,FR);put(f,box(16,.12,.18,BLK),s*85.8,66.24,-8);{const g=G(f,s*76.6,63.5,-8);g.rotation.z=s*1.129;g.add(box(6.1,.12,.18,BLK))}
  cap([[98.2,-49],[92.35,-49],...arc(81.4,-49.75,10.95,0,-88,8),[81.8,-60.7],[81.8,-66.4],[93.8,-66.4],[98.2,-56]],-29,1.2);
  put(f,rb(12.5,3.6,.12,.8,CUT,0),s*84,62.8,1.72);{const t=dirG(f,s*84,66.2,-3.2,[0,1,0],[0,0,-1]);t.add(rb(12.5,6,.1,.8,CUT,0))}
  for(const [y,ny,zz] of [[62.4,1,[-24.3,-9.8]],[-62.6,-1,[-24.5,-5]]])for(const z of zz){const g=dirG(f,s*96,y,z,[s*10.2,ny*4.4,0],[0,1,0]);g.add(ring(3.2,2.4,.3,FR2));put(g,cyl(2.4,.2,BLK));put(g,cyl(1.9,.35,MET,{seg:24}));put(g,cyl(.9,.42,BLK,{seg:6}))}
  put(f,rb(2.6,14,3,.5,FR2,.2),s*92.6,-34,-1.8);if(s>0)put(f,rb(3,15,6,.6,FR2,.2),91.4,-43.5,-26);
  /* loop for the strap of the hood */
  {const l=dirG(f,s*56,-62.8,1.2,[0,-1,0],[0,0,1]);const g=G(F);base=F;const h=dirG(g,s*56,-60.3,0,[0,-1,0],[0,0,1]);h.add(hp(ccw([[-12.5,0],[-9,7.6],[8,7.6],[12.5,2.6],[12.5,0]]),[rc(-.6,4.2,14,2.6,1.3)],2,FR,.25));part('loop',g,{zoom:5,n:[0,0,1]})}
  /* 1/4 inch holes on the sides */
  {const g=dirG(F,s*98.2,0,0,[s,0,0],[0,1,0]);for(const y of [48.5,39.6,30.7,21.9])hole(g,s*24.65,y,0,3.1,'h14')}
  /* port for the hand grip */
  {const g=dirG(F,s*98.8,-12,-34,[s,0,0],[0,1,0]),R=(w,h,r,z,dy=0)=>rrect(w,h,r).map(([x,y])=>[x,y+dy,z]);const U=(w,h,r,iw,t,top)=>[[-w/2,top-1],...arc(-w/2+r,-h/2+r,r,180,270,6),...arc(w/2-r,-h/2+r,r,270,360,6),[w/2,top-1],[w/2-1.6,top],[iw/2+1.4,top],[iw/2,top-4.6],...arc(iw/2-2.4,-h/2+t+2.4,2.4,0,-90,5),...arc(-iw/2+2.4,-h/2+t+2.4,2.4,270,180,5),[-iw/2,top-4.6],[-iw/2-1.4,top],[-w/2+1.6,top]];
   g.add(rb(32.4,40.5,.7,5,FR2,.2));g.add(hp(ccw(U(32.2,40.3,5,18,5.4,20)),[],3.6,FR2,.9));g.add(hp(ccw(U(26.6,36.6,4.6,17,4,17.6)),[],8,FR2,.6));put(g,rb(17.4,33,.4,2,DARK,.05),0,2.4,.6);
   put(g,rb(8.4,5.4,.3,2.5,BLK,0),0,16.6,.9);put(g,rb(7,4.2,.6,2,MET,.2),0,16.6,1);
   const p=G(g,0,5.8,1.9);p.add(rb(13.4,16.4,.5,1.6,BLK,.05));for(const x of [-4.4,0,4.4])for(const y of [-2.4,-6.1])put(p,cyl(1.55,.7,GOLD,{seg:24}),x,y,.4);for(const x of [-2.2,2.2])put(p,rb(1.6,8.8,1.4,.5,MID,.15),x,-3.7,.4);part('grip',g,{zoom:6})}}
 /* bar with the row of holes on the back */
 {const b=dirG(f,0,0,-23,[0,0,-1],[0,1,0]),P=[[-79,42.9],[79,42.9],[82,44.4],[86.6,58],[89,60.8],[92.5,61.5],[92.5,66.2],[77.6,66.2],[74.6,56.4],[72.4,53.8],[-72.4,53.8],[-74.6,56.4],[-77.6,66.2],[-92.5,66.2],[-92.5,61.5],[-89,60.8],[-86.6,58],[-82,44.4]];b.add(pl(ccw(P),6.6,FR,.6));const h=dirG(F,0,0,-30.25,[0,0,-1],[0,1,0]);for(let i=0;i<17;i++)hole(h,(i-8)*8.84,48.6,0,3.1,'h14')}
 /* bar under the monitor, with the wide block at the back */
 {const b=dirG(f,0,-66.4,0,[0,-1,0],[0,0,1]);const P=[[-81.6,1.2],[81.6,1.2],[81.6,-25.5],[38,-25.5],[33,-27],[23.5,-37],[20,-39.7],[-20,-39.7],[-23.5,-37],[-33,-27],[-38,-25.5],[-81.6,-25.5]];
  put(b,hp(ccw(P.map(([x,y])=>[x,y])),[],6,FR,.5),0,0,-6);
  for(const [n,y] of [[-1,-66.4],[1,-60.4]]){const h=dirG(F,0,y,-30,[0,n,0],[0,0,1]);for(const x of [-18,0,18])hole(h,x,0,0,3.1,'h14');for(const x of [-9,9])hole(h,x,0,0,4.55,'h38')}}
 part('frame',f,{zoom:14,n:[.5,.3,-1]});base=root;k.extra('noframe',F,true)}
/* batteries and the NP-F adapter. Local x runs from right to left seen from the front, z = distance behind the back */
const back=dirG(root,0,0,-24.3,[0,0,-1],[0,1,0]);
{const E=G(back);base=E;const o=G(E);const w=21.5,g=pl(ccw([[-w,0],[w,0]].concat(arc(w-6,20.7,6,0,90,6),arc(-w+6,20.7,6,90,180,6))),87,q('#4a4c4f',.6),.8);/* extruded along x */
 const h=dirG(o,43.8,17.4,-12.4,[-1,0,0],[0,0,1]);h.add(g);for(const [y,s] of [[27.2,0]]){put(o,rb(7,7,.12,2.1,WHITE,0),-37.6,y,14.35);put(o,rb(6.1,6.1,.2,1.7,MID,0),-37.6,y,14.36)}for(const y of [18,13.9,9.8,5.5])put(o,rb(2.7,1.5,.12,.5,WHITE,0),-37.6,y,14.35);part('wbat',o,{zoom:8});base=root;k.extra('wb37',E)}
const adapter=(xid,bat)=>{const E=G(back);base=E;const a=G(E);const op=rc(3.65,17.15,75.9,37.7,1.4);
 put(a,hp(rc(3,17.15,94.6,45,4.4),[op],2.4,MID,.2),0,0,-1.9);a.add(skin([op.map(p=>[...p,.4]),op.map(p=>[...p,-10.4])],DARK,false));
 put(a,hp(rc(3.65,17.15,75.9,37.7,1.4),[rc(3.7,16.9,46,20.2,2.4)],.8,DARK,0),0,0,-11.2);
 put(a,rb(8.6,23.6,1.2,1.2,MID,.3),-43.2,17,.2);
 for(const x of [-22.6,29.7])for(const y of [26.4,7.7])hex(a,x,y,-10.4,2);
 put(a,rb(55,3.2,.12,1.4,CUT,0),4,2.3,-10.38);for(const x of [-8.5,27.2])put(a,rb(6.2,2,2,.3,MID,.2),x,-.7,-3);
 put(a,rb(8.6,13.4,3,1.2,MID,.4),37.3,16.8,-8);
 for(const y of [32.7,1.1]){const p=dirG(a,-34.3,y,-4.6,[1,0,0],[0,1,0]);p.add(cyl(.55,3,GOLD,{seg:20}));put(p,cyl(.9,3.6,GOLD,{seg:20,top:.6}),0,0,2.8)}
 part('npf',a,{zoom:8});const r=G(E,45.7,17.1,.6);r.add(rb(4.7,16.6,1.6,2.3,MID,.4));part('npfr',r,{zoom:4,press:.02});
 if(bat){const o=G(E);put(o,rb(70.8,38.4,60,4,q('#4a4c4f',.6),1.4),1.2,17.2,-10.2);put(o,box(56,2.6,.5,DARK),-3,29,49.7);part('nbat',o,{zoom:9})}base=root;k.extra(xid,E)};
adapter('npf',false);adapter('npb',true);
return {root}};
