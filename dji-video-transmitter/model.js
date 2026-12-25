/* DJI Video Transmitter (TX). The transmitter and the receiver share one case, 127 mm high (manuals: transmitter p. 11, receiver p. 13).
 All sides are read back in mm from the two isometric drawings on p. 1 (transmitter) and p. 5 (receiver); the adapters from the drawings on p. 3 to 5 of the
 transmitter guide; what the drawings leave open from DJI's product photos. Units are mm: x to the right seen from the front, y up from the underside, z to the front.
 The same file, with another first line, is in the folder of the other device. */
const TRANS=(k,tx=true,UI=VTX_UI)=>{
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
/* rounded outline of the case, inset by i, at depth z */
const root=G(k.scene,0,0,0);base=root;const RED=k.mat('#c0262c',{roughness:.45}),CUT=q('#0d0e0f',.9);
const out=(i,z,r=6.8)=>rrect(82-2*i,127-2*i,Math.max(1.4,r-i*.8),6).map(([x,y])=>[x,y+63.5,z]);
const L=i=>7.1+5.09*i-41,RW=1.36; /* left edge of rib i, 0 to 13 */
/* profile (y, height above the rim line) pulled along x; s = 1 front, -1 back */
const prof=(p,x,w,P,s,m=BODY,b=.18)=>{const g=dirG(p,x,0,0,[1,0,0],[0,1,0]);const Q=P.map(([y,z])=>[-s*(10.25+z),y]);if(Q.reduce((a,c,i)=>{const d=Q[(i+1)%Q.length];return a+c[0]*d[1]-d[0]*c[1]},0)<0)Q.reverse();g.add(pl(Q,w,m,b));return g};
{const c=G(root);
 c.add(skin([out(0,10.25),out(0,-10.25)],SIDE,false));
 for(const s of [1,-1]){const R=[out(0,10.25*s),out(.35,10.9*s),out(1.3,11.3*s),out(2,11.3*s)],I=[out(2,11.3*s),out(2.3,10.6*s),out(3,10.4*s),out(3,7.6*s)];if(s>0){R.reverse();I.reverse()}c.add(skin(R,BODY,false));c.add(skin(I,BODY,false));const f=dirG(c,0,63.5,7.6*s,[0,0,s],[0,1,0]);f.add(pl(rrect(76,121,4.4),.3,CUT,0));f.children[0].position.z=-.3*S}
 for(const s of [1,-1]){const g=G(c),X=s>0?i=>L(i):i=>-L(i)-RW,end=[[3.1,-2.7],[3.1,.4],[6,2.7]],top=[[121,2.7],[123.9,.4],[123.9,-2.7]],band=s>0?[[52.8,2.7],[53.7,1.7],[73,1.7],[73.9,2.7]]:[[29.4,2.7],[29.6,1.7],[48.9,1.7],[50.8,2.7]];
  const full=[...end,...band,...top],side=(a,b)=>[[a,-2.7],[a,2.7],...band,[b,2.7],[b,-2.7]];
  const yp=s>0?30.75:18.85,cut=(P,lo)=>lo?[...end,[yp-4.7,2.7],[yp-4.7,-2.7]]:[[yp+4.7,-2.7],[yp+4.7,2.7],...band,...top];
  for(let i=0;i<14;i++)if(i>3&&i<10){prof(g,X(i),RW,cut(0,1),s);prof(g,X(i),RW,cut(0,0),s)}else prof(g,X(i),RW,i==3||i==10?full:i==2||i==11?side(4.4,122.6):i==0||i==13?side(s>0?15.4:14,s>0?113.2:112):side(s>0?15.4:12.6,s>0?113.2:114.4),s);
  /* flat ground of the outer channels, less deep than the ones in the middle */
  for(const o of [1,-1]){put(g,box(16,120,2.2,q('#151618',.85)),o*(41-10.6),63.5,s*8.65);
   if(s>0)for(const [y,h] of [[15.9,2.6],[112.6,2.6]])put(g,rb(5.6,h,3.1,1,BODY,.2),o*30.7,y,9.85);
   for(const y of [9.4,117.6]){const l=dirG(g,o*(41-9.4),y,0,[0,0,s],[0,1,0]);put(l,rb(13,11.5,2.6,2.6,BODY,.4),0,0,9.35);
    /* M4 screw hole and the recessed case screw */
    const yy=y>60?119.9-y:6.9-y,xh=13.1-9.4,xs=6-9.4,h=G(l,-o*s*xh,yy,11.95);h.add(ring(2.95,2.1,.2,MID));put(h,cyl(2.1,.12,CUT));put(h,ring(2.1,1.75,.16,MET));h.userData.m4=1;(c.userData.m4=c.userData.m4||[]).push(h);
    if(s>0){const w=G(l,-o*xs,y>60?yy+.3:yy-.3,11.95);w.add(ring(3,1.9,.25,BODY));put(w,cyl(1.9,.14,DARK));put(w,cyl(1,.2,BLK,{seg:6}))}}}
  /* wide bridges between the ribs */
  const mid=(y0,y1,a,b,h=2.7)=>{const x0=X(s>0?a:b),x1=X(s>0?b:a)+RW;put(g,rb(x1-x0,y1-y0,h+2.78,.8,BODY,.25),(x0+x1)/2,(y0+y1)/2,s>0?7.55:-13.03+(2.7-h))};
  if(s>0)mid(82.3,111.2,4,9);else mid(65.2,111.4,3,10);
  /* bridge with the opening of the power port */
  const y0=s>0?24.8:12.9,y1=s>0?36.7:24.8,ym=(y0+y1)/2;for(const [a,b] of [[y0,ym-4.6],[ym+4.6,y1]])mid(a,b,3,10);for(const o of [1,-1])put(g,rb(5,y1-y0,5.4,.8,BODY,.25),o*16.7,ym,s>0?7.55:-12.95);
  const P=dirG(g,-.2,ym,s*7.7,[0,0,s],[0,1,0]);P.add(k.frame(29.4*S,9.6*S,3.6*S,1*S,.6*S,MID));P.add(rb(28,8.4,.6,1,DARK,.1));for(let i=0;i<5;i++)for(const y of [-1.65,1.65])put(P,cyl(1,1.6,GOLD,{seg:20}),(i-2)*4.05,y,.5);for(let i=0;i<6;i++)put(P,rb(1.3,s>0?7.4:7,2.6,.5,MID,.2),(i-2.5)*4.05,0,.5);for(const o of [-1,1])put(P,rb(2,6,2.4,1,DARK,.3),o*12.2,0,.5);
  part(s>0?'pout':'pin',P,{zoom:5});
  if(s>0){const C=G(g);const e=dirG(C,-.2,ym,s*10.2,[0,0,s],[0,1,0]);e.add(rb(29.2,9.4,2,1.5,BODY,.3));put(e,rb(2.7,8,.9,1.1,MID,.35),13,0,1.75);k.extra('nocover',C,true)}
  if(s<0){const n=dirG(g,0,88.3,-13.03,[0,0,-1],[0,1,0]);n.add(pl([[-16.5,21.1],[-16.5,-21.1],[12.7,-21.1],[16.5,-17.3],[16.5,21.1]],.06,MID,0));
   const a=G(g);for(let i=4;i<9;i++){const e=dirG(a,-(L(i)+RW+1.86),39.7,-7.75,[0,0,-1],[0,1,0]);e.add(rb(2.6,9.5,.25,1,BLK,.05))}part('intake',a,{zoom:6,n:[0,0,-1]})}}
 /* print on the front */
 {const f=G(c,0,0,13.05);put(f,txt('VIDEO',2.15),0,94,.02);put(f,txt(tx?'TRANSMITTER':'RECEIVER',2.15),0,90.6,.02);if(!tx){const b=G(f,0,86.6,0);b.add(rb(4.6,4,.08,.7,RED,.02));put(b,txt('RX',2.3),0,0,.1)}}
 part('x',c,{zoom:9});for(const h of c.userData.m4)part('m4',h,{zoom:7,n:[0,0,1]})}
/* antennas: length along local z */
{const A=G(root);const one=(x,y,z,d,up)=>{const g=dirG(A,x,y,z,d,up);g.add(ring(6.8,6,.3,tx?MID:RED));put(g,ring(6,5,.5,MID));put(g,cyl(5.2,2.2,ANT));
 put(g,cyl(5.2,3.6,ANT,{top:6.2}),0,0,1.6);put(g,cyl(6.3,4.1,ANT),0,0,5.2);put(g,cyl(6.1,.3,BLK),0,0,9.3);put(g,cyl(6.45,24.6,ANT),0,0,9.6);
 const R=[];for(let i=0;i<=6;i++){const a=i/6*82*rad;R.push(Array.from({length:40},(_,j)=>{const t=j/40*2*Math.PI,r=3.45+3*Math.cos(a);return [Math.cos(t)*r,Math.sin(t)*r,34.2+4*Math.sin(a)]}))}g.add(skin(R,ANT));
 for(const a of [35,145,270]){const h=G(g);h.rotation.z=a*rad;for(let j=0;j<8;j++){const t=(2+j*9)*rad,e=G(h,3.46+3*Math.cos(t),0,34.2+4*Math.sin(t));e.rotation.y=-Math.atan2(3*Math.sin(t),4*Math.cos(t));put(e,box(.1,1.2,.75,BLK),0,0,0)}}return g};
 for(const s of [-1,1]){one(18*s,127,2.05,[0,1,0],[0,0,-1]);one(41*s,107.2,0,[s,0,0],[0,1,0])}
 part('ant',A,{zoom:11,n:[-.4,.4,1]})}
/* top: air vent, status lights on the corner */
{const T0=dirG(root,0,127,2.05,[0,1,0],[0,0,-1]);/* local x = -x... */const v=G(T0);v.add(rb(18.6,9.7,.12,2.4,MID,.02));put(v,rb(16.4,8.2,.16,1.6,BLK,.02));for(let i=0;i<4;i++)put(v,rb(1.3,8,.7,.3,SIDE,.1),(i-1.5)*3.7,0,0);part('vent',v,{zoom:6});
 const lamp=(id,z,m)=>{const g=G(root),sh=(r,w,m,a,b)=>{const o=pl(arc(0,0,r,a,b,12).concat(arc(0,0,5.9,b,a,12)),w,m,.1);put(g,o,34.2,120.2,z-w/2)};sh(6.92,2.6,DARK,17,73);sh(7.02,1.7,m,21,69);part(id,g,{zoom:5,n:[1,1,.3]})};
 lamp('vled',3.6,k.mat('#33c46a',{roughness:.4,emissive:'#17a048',emissiveIntensity:.6}));lamp('lled',-2.4,k.mat('#33c46a',{roughness:.4,emissive:'#17a048',emissiveIntensity:.6}));
 for(const [t,z] of [['VIDEO',3.6],['LINK',-2.4]]){const g=dirG(root,34.6,127,z,[0,1,0],[-1,0,0]);put(g,txt(t,1.25),0,0,.04)}}
/* wing-shaped guard, r = middle radius, up or down */
const guard=(p,s)=>{const O=[],I=[];for(const [x,y] of [[-8.8,11.5],[-7.6,11.8],[-5.8,11.1],[-3.4,10.6],[0,10.9],[3.6,11.6],[5.8,12.3],[7.6,12.5]])O.push([x,y*s]);const w=1.7;for(const [x,y] of O)I.push([x,y-w*s]);const P=O.concat(I.reverse());if(s>0)P.reverse();const g=G(p);g.add(pl(P,7.7,SIDE,.55));const f=pl((()=>{const a=O.map(([x,y])=>[x*.92,y+.8*s]),b=O.map(([x,y])=>[x*.92,y-2.4*s]).reverse();const r=a.concat(b);if(s>0)r.reverse();return r})(),1.3,SIDE,.6);g.add(f);return g};
const usb=(p,x,y)=>{const u=G(p,x,y,.02);u.rotation.z=0;u.add(box(2.8,.22,.06,WHITE));put(u,cyl(.4,.06,WHITE,{seg:16}),-1.5,0,0);put(u,pl([[1.3,-.42],[2.05,0],[1.3,.42]],.06,WHITE,0));for(const s of [-1,1]){const d=box(1,.2,.06,WHITE);d.rotation.z=s*.7;put(u,d,-.2,s*.34,0);put(u,s>0?cyl(.28,.06,WHITE,{seg:12}):box(.48,.48,.06,WHITE),.55,s*.68,0)}};
const btn=(p,y,id,label)=>{const g=G(p,0,y,0);g.add(rb(13.5,7.8,.35,1.9,SIDE,.15));put(g,rb(11.9,6.2,.4,1.3,DARK,.05));const b=G(g,0,0,.3);b.add(rb(11,5.3,.75,1,MID,.25));label(b);part(id,b,{zoom:5,press:.03});return g};
/* side with the connectors; local x runs to the back */
{const R=dirG(root,41,0,0,[1,0,0],[0,1,0]);
 for(const [y,id] of tx?[[84.2,'sdiout'],[64,'sdiin']]:[[84.2,'sdi'],[64,'sdi']]){const g=G(R,0,y,0);g.add(ring(8.05,7.4,.25,SIDE));put(g,cyl(7.4,.12,BLK));const b=G(g);b.add(cyl(5.4,1.3,MET));put(b,cyl(4.5,2.4,MET),0,0,1.2);put(b,ring(4.85,4.2,3.2,MET),0,0,3.2);put(b,cyl(4.2,.1,q('#d8d2c2',.6)),0,0,4);put(b,ring(1.6,.55,1.4,q('#d8d2c2',.6)),0,0,3.6);put(b,cyl(.55,1.5,GOLD,{seg:16}),0,0,3.6);for(const s of [-1,1]){const e=dirG(b,4.5*s,0,2.9,[s,0,0],[0,1,0]);e.add(rb(2.6,3.4,.8,.7,MET,.2));put(e,cyl(.8,1.6,MET,{seg:20}))}part(id,g,{zoom:5})}
 {const g=G(R,0,84.2,0);guard(g,1);const h=G(R,0,64,0);guard(h,-1)}
 put(R,txt(tx?'SDI':'SDI-OUT',1.75),0,73.6,.03);
 {const g=G(R,-1.85,38.2,0);g.add(rb(8.4,17.5,.3,1.9,SIDE,.12));put(g,rb(7,15.9,.34,1.5,DARK,.05));g.add(pl([[-2.6,7],[-2.6,-7],[1.4,-7],[2.8,-5.6],[2.8,5.6],[1.4,7]],.5,MET,0));put(g,pl([[-2.1,6.5],[-2.1,-6.5],[1.2,-6.5],[2.3,-5.4],[2.3,5.4],[1.2,6.5]],.54,BLK,0));put(g,box(.9,11,.9,DARK),-.2,0,.2);part('hdmi',g,{zoom:5});const t=txt('HDMI',1.9);t.rotation.z=Math.PI/2;put(R,t,-7.6,38.2,.03)}
 {const g=G(R,6.75,38.2,0);g.add(rb(4.7,10.5,.25,2.3,SIDE,.1));put(g,rb(3.4,9.1,.3,1.6,BLK,.02));put(g,box(.7,6.4,.5,MET));part('usb',g,{zoom:5});usb(R,6.9,46.2)}
 {const g=G(R,0,16.3,0);g.add(ring(8.75,7.6,.4,DARK));put(g,cyl(7.6,.12,BLK));put(g,ring(7.4,6.2,1.1,MET));put(g,ring(6.2,5.4,.6,MID));put(g,cyl(5.4,.2,BLK));for(const [x,y] of [[-1.7,1.9],[.7,2.2],[-2.3,-.3],[2.3,.3],[-1.6,-2.3],[.9,-2]])put(g,cyl(.42,1,GOLD,{seg:14}),x,y,.1);part('dc',g,{zoom:5});put(R,txt('DC-IN',1.75),0,26.1,.03)}}
/* side with the screen; local x runs to the front */
{const D=dirG(root,-41,0,0,[-1,0,0],[0,1,0]);
 btn(D,94.3,'power',b=>{put(b,pl(arc(0,0,1.5,125,415,18).concat(arc(0,0,1.15,415,125,18)),.05,WHITE,0),0,-.1,.76);put(b,box(.34,1.7,.05,WHITE),0,.9,.78)});
 btn(D,12.6,'back',b=>put(b,txt('BACK',1.75),0,0,.78));
 {const g=G(D,0,69.1,0);g.add(k.frame(18.2*S,38.5*S,.4*S,2.4*S,.7*S,SIDE));put(g,rb(16.9,37.2,.25,1.8,GLASS,.05));put(g,k.screen(10.9*S,21.8*S,409,(c,w,h,st)=>UI.draw(c,w,h,st)),.4,-.6,.28);part('screen',g,{zoom:6})}
 {const g=G(D,0,33.2,0);g.add(cyl(8.8,.8,DARK));const d=G(g,0,0,.8);const r=8.2;d.add(cyl(r,6.4,ANT,{seg:64}));const geo=new T.BoxGeometry(.55*S,.55*S,.55*S),n=56,m=5,im=new T.InstancedMesh(geo,ANT,n*m),M=new T.Matrix4,Q=new T.Quaternion;let ix=0;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=(i+j%2/2)/n*2*Math.PI;Q.setFromEuler(new T.Euler(0,0,a+Math.PI/4));M.compose(V(Math.cos(a)*r*S,Math.sin(a)*r*S,(1.1+j*.95)*S),Q,V(1,1,1));im.setMatrixAt(ix++,M)}d.add(im);put(d,cyl(8.2,.6,ANT,{seg:64,top:7.7}),0,0,6.4);put(d,ring(7.9,7.4,.1,MID),0,0,6.95);part('dial',d,{zoom:6,press:.04});guard(g,1);guard(g,-1)}}
/* underside: 3/8 inch hole between two 1/4 inch holes */
{const B=dirG(root,0,0,0,[0,-1,0],[0,0,1]);const hole=(x,r,id)=>{const g=G(B,x,0,0);g.add(ring(r+.5,r,.25,MET));put(g,cyl(r,.1,BLK));put(g,ring(r,r*.87,.2,MET));part(id,g,{zoom:5})};hole(0,4.5,'h38');hole(-12.5,3.1,'h14');hole(12.5,3.1,'h14')}
/* the adapters. Plane coordinates: x seen from behind (0 at the connector side), y from the underside, z = height above the back rim */
const back=dirG(root,41,0,-10.25,[0,0,-1],[0,1,0]); /* local x: 0 at the connectors, 82 at the dial */
const loft=(p,P0,z0,P1,z1,m)=>p.add(skin([P0.map(a=>[a[0],a[1],z0]),P1.map(a=>[a[0],a[1],z1])],m));
const boltAt=(p,x,y,z)=>{const b=G(p,x,y,z);b.add(cyl(3.5,2.6,BLK,{seg:32}));put(b,cyl(1.7,.1,k.mat('#5d6163',{metalness:.5,roughness:.5}),{seg:6}),0,0,2.6)};
const adapter=(id,bid,np)=>{const E=G(back);base=E;const a=G(E),X=x=>82-x; /* x of the drawings runs from the dial side */
 const plate=(P,z,h,m=BODY,b=.8)=>{let Q=P.map(([x,y])=>[X(x),y]);if(Q.reduce((s,c,i)=>{const d=Q[(i+1)%Q.length];return s+c[0]*d[1]-d[0]*c[1]},0)<0)Q.reverse();return put(a,pl(Q,h,m,b),0,0,z)};
 /* legs at the corners, waist beside the battery */
 plate([[2,3],[2,13],[17.4,28.5],[17.4,88],[3,109],[3,122],[6,125],[14,125],[21,np?112:116],[61,np?112:116],[68,125],[76,125],[79,122],[79,109],[64.6,88],[64.6,28.5],[80,13],[80,3],[77,1],[5,1]],2.6,4.6);
 plate([[10,4],[17.4,28.5],[17.4,92],[12,108],[13,112],[69,112],[70,108],[64.6,92],[64.6,28.5],[72,4]],7,6);
 for(const [x,y] of [[13.1,6.9],[68.9,6.9],[68.9,119.9],...(np?[[13.1,119.9]]:[])])boltAt(a,X(x),y,7.2);
 if(np){const r=rb(11.5,6,4,1.4,MID,.4);put(a,r,X(42.5),115.5,12.6);const t=txt('RELEASE',1.5);t.rotation.z=Math.PI;put(a,t,X(42.5),115.5,16.7)}
 else{put(a,rb(11,6,17,1,MID,.5),X(12.5),118.5,4);const t=txt('RELEASE',1.4);put(a,t,X(12.5),118.5,21.1)}
 part(id,a,{zoom:11,n:[.4,.2,1]});const o=G(E);
 if(np){put(o,rb(38.4,71.5,60,6,q('#4a4c4f',.6),2),X(42.1),66,7);put(o,box(2.6,71.5,1.2,DARK),X(49),66,66.2)}
 else{const g=pl((()=>{const w=21.5,p=[];for(const [x,y] of [[-w,0],[w,0]])p.push([x,y]);return p.concat(arc(w-6,20,6,0,90,6),arc(-w+6,20,6,90,180,6))})(),87,q('#4a4c4f',.6),.8);const h=dirG(o,X(43.5),114,7,[0,-1,0],[0,0,1]);h.add(g);const b=G(o,X(53.5),31.7,33);b.add(rb(7,7,.12,2.1,WHITE,.02));put(b,rb(6.1,6.1,.2,1.7,MID,.03));for(const x of [44.2,40,36,31.6])put(o,rb(1.5,2.7,.12,.5,WHITE,.02),X(x),31.7,33)}
 part(bid,o,{zoom:12,n:[.5,.3,1]});base=root;k.extra(id,E)};
adapter('wb37','wbat',false);adapter('npf','nbat',true);
/* gimbal mounting plate on the front (transmitter) */
if(tx){const F=dirG(root,41,0,10.25,[0,0,1],[0,1,0]),E=G(F);base=E;const a=G(E),P=[[31,51],[26.5,57.7],[26.5,69.7],[1.5,111.7],[1.5,122.5],[4.5,125.5],[16,125.5],[22.5,117],[26,110],[56,110],[59.5,117],[66,125.5],[77.5,125.5],[80.5,122.5],[80.5,111.7],[55.5,69.7],[55.5,57.7],[51,51]].map(([x,y])=>[x-82,y]),Q=P.slice();if(Q.reduce((s,c,i)=>{const d=Q[(i+1)%Q.length];return s+c[0]*d[1]-d[0]*c[1]},0)<0)Q.reverse();
 put(a,pl(Q,6.6,BODY,1.2),0,0,3.2);put(a,rb(19.5,19.5,3.8,4.5,BODY,.6),-41,62.5,10);for(const [x,y,t] of [[-6,-3.8,0],[-3.9,3.7,2],[0,3.4,1],[0,-3.4,1],[3.9,-3.7,2],[6,3.8,0]]){const h=G(a,x-41,62.5+y,13.8);h.add(ring(1.9,1.3,.1,DARK));put(h,cyl(1.3,.12,t==1?MET:BLK,{seg:20}));if(t==2)for(const r of [0,1]){const b=box(1.9,.4,.2,MET);b.rotation.z=r*Math.PI/2;put(h,b,0,0,.1)}}
 put(a,rb(36,10.4,.25,1.2,MID,.1),-41,101.9,9.9);for(const x of [13.1,68.9])boltAt(a,x-82,119.9,7);
 part('gplate',a,{zoom:10});const bl=rb(11.5,6.6,1.6,1,ANT,.4);put(E,bl,-41,88.5,9.8);part('block',bl,{zoom:5,n:[0,0,1]});
 const l=G(E,-41,103,3);l.rotation.z=-.42;put(l,rb(4.4,17,2.4,2,MET,.4),0,8,0);put(l,cyl(3.4,3,MET,{seg:32}),0,16,0);part('lever',l,{zoom:6,n:[0,.4,1]});base=root;k.extra('gimbal',E)}
return {root}};
