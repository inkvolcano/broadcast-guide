/* DJI Ronin 4D, 3D model. Scale: 0.04 units per mm. x = 0 to 308 from front to rear, y = 0 the underside of the base plate, +z = the left side
 (the side with the buttons). Overall 309 x 290 x 277 mm (manual p. 72). Measured from the square-on drawings in the manual: side and front p. 72,
 main body p. 25 and 26, base plate, monitor and body p. 73, gimbal p. 18, hand grips p. 27 and 28, top handle p. 29, monitor p. 30.
 Those drawings agree with each other and with the 18 mm hole distance. The 235 mm printed at the main body on p. 73 does not fit them.
 Gimbal frame C: origin on the tilt axis, u forward along the lens, v up, z to the left. */
const RONIN4D=k=>{
const T=k.T,S=.04,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#37393b',.72),DARK=q('#1b1c1d',.8),MID=q('#2b2d2f',.75),FIN=q('#232527',.7),BLK=q('#0b0b0c',.85),RUB=q('#212223',.95),KN=q('#1c1d1e',.7),MON=q('#6b6e70',.6),MOND=q('#565a5c',.65),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),CARB=q('#2a2c2e',.5),LENS=q('#101a1c',.12,{metalness:.2}),GREEN=q('#2f4a35',.18,{metalness:.2}),RED=k.mat('#b3121c',{roughness:.5}),REDR=q('#8e2c25',.5),INK='#c9cdcf',WHITE=k.mat('#e6e9ea',{roughness:.4}),OFF=k.mat('#59605f',{roughness:.5});
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g},put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rb=(w,h,d,r,m,b=.4)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||48}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),pl=(p,d,m,b=.4)=>k.plate(p.map(a=>[a[0]*S,a[1]*S]),d*S,m,b*S),wire=(p,r,m)=>k.cable(p.map(a=>a.map(b=>b*S)),r*S,m),txt=(s,h,o={})=>k.text(s,{h:h*S,color:INK,...o});
/* g with +z turned to a direction */
const dirG=(p,x,y,z,d,upv)=>{const g=G(p,x,y,z),n=V(...d).normalize(),u=V(...(upv||(Math.abs(n.y)>.94?[-1,0,0]:[0,1,0]))),X=u.clone().cross(n).normalize(),Yv=n.clone().cross(X);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(X,Yv,n));return g};
const screw=(p,x,y,z,r=2.6,m=MET)=>{const g=G(p,x,y,z);g.add(ring(r,r*.62,.5,BLK));g.add(cyl(r*.62,.35,m,{seg:20}));put(g,cyl(r*.3,.4,BLK,{seg:6}));return g};
/* knurled cylinder along z */
const knurl=(r,h,n,m,o={})=>{const g=new T.Group;g.add(cyl(r,h,m,{seg:n}));const geo=new T.BoxGeometry((o.w||1.1)*S,(o.d||1.2)*S,(h-(o.gap??1.4))*S),im=new T.InstancedMesh(geo,m,n),M=new T.Matrix4,Q=new T.Quaternion;for(let i=0;i<n;i++){const a=i/n*2*Math.PI;Q.setFromAxisAngle(V(0,0,1),a+Math.PI/2);M.compose(V(Math.cos(a)*r*S,Math.sin(a)*r*S,h/2*S),Q,V(1,1,1));im.setMatrixAt(i,M)}im.castShadow=true;g.add(im);return g};
const surf=(v,ix,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(a=>a*S),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
const skin=(R,m,caps=true)=>{const v=[],ix=[],n=R[0].length;R.forEach(r=>r.forEach(p=>v.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}if(caps)for(const r of [0,R.length-1]){const o=v.length/3,c=[0,0,0];R[r].forEach(p=>{p.forEach((a,i)=>c[i]+=a/n);v.push(...p)});v.push(...c);for(let i=0;i<n;i++)ix.push(o+n,o+i,o+(i+1)%n)}return surf(v,ix,m)};
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),mix=(a,b,t)=>a+(b-a)*t;
/* rings [y,x0,x1,z0,z1,roundness] smoothed to a solid */
const solid=(R,m,n=48,sub=5)=>{const L=[];for(let i=0;i<R.length-1;i++)for(let j=0;j<sub;j++){const t=j/sub,a=R[Math.max(0,i-1)],b=R[i],c=R[i+1],d=R[Math.min(R.length-1,i+2)];L.push(b.map((_,x)=>x?.5*(2*b[x]+(c[x]-a[x])*t+(2*a[x]-5*b[x]+4*c[x]-d[x])*t*t+(3*b[x]-a[x]-3*c[x]+d[x])*t**3):mix(b[0],c[0],t)))}L.push(R.at(-1));return skin(L.map(([y,x0,x1,z0,z1,e])=>Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI;return [(x0+x1)/2+pw(Math.cos(t),e)*(x1-x0)/2,y,(z0+z1)/2-pw(Math.sin(t),e)*(z1-z0)/2]})),m)};
const arc=(cx,cy,r,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=mix(a,b,i/n)*rad;return [cx+Math.cos(t)*r,cy+Math.sin(t)*r]});
/* the kit reads n in the frame of the parent; here n is given in the frame of the part */
const part=(id,o,p={})=>{o.updateMatrix();return k.part(id,o,{...p,n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const root=G(k.scene,-165,-125,0);
const L=(x,y,z=50)=>G(root,x,y,z);                               /* on the left side, faces +z */
const Rt=(x,y,z=50)=>{const g=G(root,x,y,-z);g.rotation.y=Math.PI;return g}; /* on the right side; its x runs to the front */
/* ---------- base plate, p. 73 ---------- */
{const g=G(root);const X=v=>239-v,out=[[252,-18],[252,18],[249,28],[238,40],[228,45.3],[162,45.3],[154,41],[144,24],[138,17],[128,14.6],[100,14.6],[96,18.8],[90,14.6],[78,14.6],[74,18.8],[67.5,13],[67.5,-13],[74,-18.8],[78,-14.6],[90,-14.6],[96,-18.8],[100,-14.6],[128,-14.6],[138,-17],[144,-24],[154,-41],[162,-45.3],[228,-45.3],[238,-40],[249,-28]];
 const s=k.shape(out.map(([x,z])=>[x*S,-z*S]));const h=(x,z,r)=>{const p=new T.Path;p.absarc(x*S,-z*S,r*S,0,7);s.holes.push(p)};
 for(const x of [145,135,126,117,108])h(x,0,x==145?3.6:2.6);for(const x of [88.6,75.8])for(const z of [-4.9,4.9])h(x,z,1.8);for(const z of [-24,-15,15,24])for(const x of [244,235])h(x,z,2.8);h(239,0,2.8);h(221,0,4.2);for(const z of [-1,1]){const p=new T.Path;p.moveTo(107*S,-z*8.6*S+2.6*S);p.lineTo(135*S,-z*8.6*S+2.6*S);p.lineTo(135*S,-z*8.6*S-2.6*S);p.lineTo(107*S,-z*8.6*S-2.6*S);p.closePath();s.holes.push(p)}
 const cut=(sh,a)=>{const p=new T.Path;a.forEach(([x,z],i)=>p[i?'lineTo':'moveTo'](x*S,-z*S));p.closePath();sh.holes.push(p)};
 for(const z of [-1,1]){cut(s,[[229,14.5],[227,12.5],[214,12.5],[212,14.5],[212,33],[214,35.4],[220,35.4],[229,28]].map(p=>[p[0],p[1]*z]));cut(s,[[148.4,8],[139,8],[139,10],[144,18],[148.4,18]].map(p=>[p[0],p[1]*z]))}
 const W=[[204,-34],[199,-39.7],[160.7,-39.7],[152.6,-26.6],[152.6,26.6],[160.7,39.7],[199,39.7],[204,34],[204,5.6],[199,4],[198,0],[199,-4],[204,-5.6]];cut(s,W);
 {const l=k.shape(W.map(([x,z])=>[x*S,-z*S]));cut(l,[[203.6,-29],[200,-32.2],[179,-32.2],[164.6,-15],[153.4,-15],[153.4,15],[164.6,15],[179,32.2],[200,32.2],[203.6,29],[203.6,6.2],[197.6,5],[196.6,0],[197.6,-5],[203.6,-6.2]]);for(const z of [-27,27]){const p=new T.Path;p.absarc(167*S,-z*S,2.6*S,0,7);l.holes.push(p)}const lm=k.ext(l,3*S,MID,0);lm.rotation.x=-Math.PI/2;lm.position.y=4*S;g.add(lm)}
 const m=k.ext(s,7.5*S,BODY,.5*S);m.rotation.x=-Math.PI/2;g.add(m);part('base',g,{zoom:15,n:[0,-1,0]})}
/* lock of the Z-axis: bracket on the plate with a lever on the right side */
{const g=G(root);put(g,rb(16,14,8,1.5,BODY),84,10.5,-22);put(g,rb(16,14,8,1.5,BODY),84,10.5,14);put(g,rb(24,8,28,1,MID),82,4,-14);const c=G(g,84,6,-22);c.rotation.y=Math.PI;c.add(cyl(5.6,6,BODY));put(c,cyl(5.6,6,BODY),0,0,6);put(c,ring(5.2,3.6,.6,MET),0,0,12);put(c,cyl(2.2,.6,BLK,{seg:6}),0,0,12.1);const l=rb(4.5,13,5,1.6,BODY);l.rotation.z=.2;put(c,l,-1.6,8,4);part('zlock',c,{zoom:9,n:[0,0,1]});screw(g,84,6,22.2,4.5)}
/* ---------- main body ---------- */
const body=G(root);
{const z0=-50;/* lower part with the open front, side walls and rear */
 const low=[[157,8.5],[250,8.5],[254,12],[254,147],[235,151.3],[205,153],[205,100],[155,100],[155,14]];
 for(const s of [-1,1]){const w=[...arc(160,14,5,180,270,5),...arc(249,13.5,5,270,360,5),[254,147],[235,151.3],[212,153],...arc(170,125,28,90,212,18),[153,103],[155,99]];const o=pl(w,26,BODY,2);o.position.z=(s>0?24:-50)*S;body.add(o)}
 put(body,box(44,138,50,BODY),232,79,0);put(body,box(3,138,50,MID),163,72,0);put(body,box(56,10,50,BODY),182,13.5,0);
 const t=pl([[196,140],[254,138],[254,147],[235,151.3],[212,153],[196,153]],50,BODY,.3);t.position.z=-25*S;body.add(t);
 part('body',body,{zoom:20,n:[.3,.2,1],at:[215*S,60*S,50*S]})}
/* heat sink at the front between the walls */
{const g=G(root,157.5,0,0);g.rotation.y=-Math.PI/2;put(g,box(92,84,1.4,BLK),0,57,-.5);for(const s of [-1,1]){for(const x of [24,31.5,42])put(g,rb(3.2,58,5,1.2,FIN,.3),s*x,68,0);put(g,rb(6,22,4,2.4,FIN),s*36.5,52,0);const c=screw(g,s*36.5,56,4,4,DARK)}
 for(let i=-5;i<=5;i++){put(g,rb(1.8,30,4,.8,FIN,.2),i*3.7,82,0);put(g,rb(1.8,16,4,.8,FIN,.2),i*3.7+(1.8),58,0);put(g,rb(1.8,16,4,.8,FIN,.2),i*3.7,38,0)}part('body',g,{zoom:15})
 const v=G(root,155,0,0);v.rotation.y=-Math.PI/2;for(const s of [-1,1]){const c=G(v,s*35.6,28.5,0);c.add(cyl(10,2,BODY));put(c,ring(9,7,1,BLK),0,0,1.6);put(c,cyl(6.8,1,BLK),0,0,1.6);const d=cyl(5.4,.8,LENS,{top:3});put(c,d,0,0,2.4)}part('fvis',v,{zoom:12,at:[-35.6*S,28.5*S,4*S]})}
/* shoulders with the motors of the Z-axis */
for(const s of [-1,1]){const g=s>0?L(170,125,50):Rt(170,125,50);g.add(cyl(27.4,4.5,BODY,{top:25.5}));put(g,ring(23.6,18.7,2.6,BODY),0,0,4);put(g,cyl(18.7,1.6,BODY),0,0,4);put(g,ring(19,18.4,.5,BLK),0,0,5.9);put(g,cyl(15.8,.5,MID),0,0,5.6);for(const a of [60,180,300]){const f=s>0?a:180-a,x=Math.cos(f*rad)*24,y=Math.sin(f*rad)*24;put(g,cyl(3.4,3.4,BODY),x,y,2.5);screw(g,x,y,5.9,2.6)}part('zarm',g,{zoom:12})}
/* corner screws */
for(const [x,y] of [[248,139.5],[161.5,15.8]])screw(root,x,y,50,2.6);{const g=Rt(249,139.5);screw(g,0,0,0,2.6);screw(g,3-6,-121,0,2.8);screw(g,88,-124,0,2.8)}
/* left side */
{let g=L(200,141.3);g.add(cyl(1,.5,k.mat('#dfe6e8',{roughness:.3})));part('pwrled',g,{zoom:6});
 g=L(208,133.2);g.add(ring(6.1,5.2,.8,BLK));for(const s of [-1,1])for(let i=-4;i<=4;i++){const a=(90*s+i*8)*rad,b=rb(1.4,1.6,.8,.3,DARK,.1);b.rotation.z=a-Math.PI/2;put(g,b,Math.cos(a)*6.9,Math.sin(a)*6.9,0)}const b=G(g);b.add(cyl(5,1.6,MID));put(b,ring(1.9,1.4,.1,WHITE),0,0,1.6);put(b,box(.5,2,.12,WHITE),0,1.7,1.62);part('power',b,{press:.03,zoom:6});
 g=L(223,133);g.add(rb(9.4,6,.5,3,BLK,.1));const kn=rb(4.6,4.6,1.5,2.2,MID,.3);put(g,kn,-.9,0,.4);put(root,txt('◁ LOCK',2.6),223,139.6,50.1);part('lock',g,{zoom:6});
 g=L(238.6,124.8);g.add(ring(6,5,1.2,k.mat('#8e1019',{roughness:.45})));g.add(cyl(5,1.8,MID));put(g,txt('REC',3),0,0,1.9);part('rec',g,{press:.03,zoom:6});
 g=L(208,115);g.add(ring(5.2,4.5,.6,BLK));const z=G(g);z.add(cyl(4.4,1.5,MID));put(z,txt('4D',2.8),0,0,1.6);part('zsw',z,{press:.03,zoom:6});
 /* dial */
 put(root,txt('MULTI',2.4),242.3,108.6,50.2);put(root,rb(20.4,30.5,.9,3,BODY,.4),242.3,91,49.6);put(root,rb(14.4,22.4,.5,2,BLK,.1),242.3,91.3,50.3);g=L(242.3,91.3,45.5);const d=knurl(9.6,8.6,48,KN,{w:.7});d.rotation.y=Math.PI/2;put(g,d,-4.3,0,0);part('mfdial',g,{zoom:7});
 /* gimbal mode panel */
 put(root,rb(31,57,.7,4.5,BODY,.3),214,70,49.8);put(root,rb(28.6,18,1.6,3.6,BODY,.4),214.2,82.5,49.9);put(root,rb(25.4,13.4,.6,2.8,BLK,.1),214.2,81,51.4);put(root,txt('GIMBAL MODE',2.2),214,94.6,50.6);
 for(const [s,x] of [['OFF',209.2],['LOCK',209.6]])put(root,txt(s,1.7),x,s=='OFF'?85.3:76.4,52.1);for(const [s,y] of [['PF',85.3],['PT',80.9],['FPV',76.4]])put(root,txt(s,1.7),219.2,y,52.1);put(root,k.frame(8.6*S,2.8*S,.1*S,.25*S,.4*S,WHITE),211.8,80.9,52.05);put(root,txt('FOLLOW',1.6),211.8,80.9,52.1);
 g=L(204.8,81,51.6);g.add(rb(4.2,6.4,.6,2,DARK,.1));put(g,cyl(1.9,1.6,WHITE),0,0,.3);const g2=L(223.6,81,51.6);g2.add(rb(4.2,6.4,.6,2,DARK,.1));put(g2,cyl(1.9,1.6,WHITE),0,0,.3);part('gmode',g,{zoom:7});part('gmode',g2,{zoom:7});
 put(root,txt('RECENTER',2),207,71.8,50.6);put(root,txt('Z-MODE',2),220.6,71.8,50.6);for(const [i,x] of [['c1',207.4],['c2',221]]){g=L(x,63.6,50.4);g.add(ring(5.2,4.5,.5,BLK));const b=G(g);b.add(cyl(4.4,1.4,MID));put(b,txt(i.toUpperCase(),2.8),0,0,1.5);part(i,b,{press:.03,zoom:6,az:.4})}
 /* covers */
 g=L(243,65.4);g.add(rb(19.4,16,1.2,1.8,DARK,.3));put(g,rb(4.6,8.4,1.6,1,BODY,.3),9,0,0);const u=G(g,-1,0,1.3);u.add(wire([[-3,0,0],[2.6,0,0]],.2,WHITE));u.add(wire([[-1.5,0,0],[-.4,1.2,0],[1,1.2,0]],.16,WHITE));u.add(wire([[-1,0,0],[.1,-1.2,0],[1.2,-1.2,0]],.16,WHITE));put(u,cyl(.6,.1,WHITE),-3,0,0);part('usb',g,{zoom:7});
 g=L(0,0,50);const cd=pl([...arc(203.4,15.4,4.4,180,270,5),...arc(244.5,17.5,6.5,270,360,6),...arc(248.4,51.4,2.6,0,90,4),...arc(203.4,49.6,4.4,90,180,5)],1.6,BODY,.5);g.add(cd);put(g,rb(3,24,2.4,1,BODY),197.8,33,0);put(g,k.frame(3.8*S,2.5*S,.3*S,.3*S,.6*S,WHITE),206.2,46.1,1.65);put(g,txt('CFexpress',2.7),219.4,46,1.7);put(g,txt('OPEN',2.2),243.2,41,1.7);put(g,rb(7.2,11.4,.5,1.4,BLK,.1),243.2,33.3,1.5);put(g,rb(3.6,9.4,1.6,.8,MID,.2),243.2,33.3,1.6);put(g,txt('RONIN 4D',4.4,{w:400}),217,22.6,1.7);part('media',g,{zoom:10,at:[225*S,30*S,2*S]});
 g=L(206.2,46.1,51.5);g.add(rb(2.6,1.4,.3,.4,OFF,.05));part('cfe',g,{zoom:5,az:.4});
 g=L(165.1,41.8,50);g.add(cyl(1,.15,BLK));part('mic',g,{zoom:7})}
/* right side; x of a Rt group runs to the front */
{let g=Rt(238,125);put(g,rb(21,19,.6,3,BODY,.2));g.add(rb(18.5,16.5,1.3,2,DARK,.3));put(g,rb(4,9,1.8,1,BODY,.3),-9,0,0);g.scale.x=1;put(g,txt('DISP',2.6),0,0,1.4);part('disp',g,{zoom:8});
 g=Rt(241.5,84.5);g.add(rb(20.8,24.6,1.3,2,DARK,.3));put(g,rb(4,12.6,1.8,1,BODY,.3),-9.4,0,0);put(g,txt('MIC',2.8),1,6.2,1.4);put(g,box(5,.4,.1,WHITE),1,0,1.35);{const h=G(g,1,-6.6,1.35);h.add(wire([[-1.4,-1.4,0],[-1.6,.6,0],[0,1.9,0],[1.6,.6,0],[1.4,-1.4,0]],.2,WHITE));for(const s of [-1,1])put(h,box(.7,1.3,.1,WHITE),s*1.2,-1.2,0)}part('audio',g,{zoom:8});
 g=Rt(241.5,58.8);g.add(rb(20.8,22.6,1.3,2,DARK,.3));put(g,rb(4,12.6,1.8,1,BODY,.3),-9.4,0,0);put(g,txt('HDMI',2.6),1,0,1.4);part('hdmi',g,{zoom:8});
 g=Rt(237,31.5);const e=cyl(15,2.4,BODY,{top:12});e.scale.y=.9;put(g,e,6,0,0);put(g,cyl(9.6,5,BODY,{top:8.6}),0,0,0);put(g,ring(7.4,5.6,1.8,MET),0,0,4.4);put(g,cyl(5.6,.4,BLK),0,0,4.4);for(let i=0;i<6;i++){const a=(i*52-40)*rad;put(g,cyl(.75,1.2,GOLD,{seg:12}),Math.cos(a)*3.1,Math.sin(a)*3.1,4.6)}put(g,txt('⎓',3),11,0,2.2);part('dcin',g,{zoom:8,n:[0,0,1]});
 g=Rt(165.1,41.8);g.add(cyl(1,.15,BLK));part('mic',g,{zoom:7});
 put(Rt(182,48),pl([...arc(-24,-44+10,6,180,270,4).map(p=>p),[20,-40],[20,51],[-30,51]].map(p=>[p[0],p[1]]),.35,BODY,.1),0,0,0);
 const b=G(root,0,4,-45.4);b.rotation.y=Math.PI;put(b,txt('RONIN 4D',2.6),-214,0,.1)}
/* grip sockets */
const sock=(g,s)=>{g.add(rb(43,33,1.6,5,BODY,.4));put(g,rb(37,28,.4,3,BLK,.05),0,0,1.5);put(g,rb(21,18,1,2,MID,.2),s*-1,0,1.6);put(g,rb(9,15,.8,1.4,BLK,.1),s*3,0,2.4);for(const x of [-1.9,1.9])for(const y of [-4.4,0,4.4])put(g,cyl(1.2,.5,GOLD,{seg:16}),s*3+x,y,3.1);put(g,rb(4,7,.6,1.8,MID,.1),s*-13,0,1.7)};
{const a=L(176.5,81.5),b=Rt(176.5,81.5);sock(a,1);sock(b,-1);part('socket',a,{zoom:9});part('socket',b,{zoom:9})}
/* underside: sensors and vents, p. 26 */
{const g=dirG(root,0,8.4,0,[0,-1,0],[1,0,0]);/* here x = z of the model mirrored, y = x of the model */
 const u=(x,z)=>[-z,x];const p=put(g,rb(66,48,.8,6,MID),0,179,0);const t=G(g,0,166,.8);t.add(rb(27,8.4,.8,4,BLK,.2));for(const s of [-1,1])put(t,rb(9,6.4,.6,3,LENS,.1),s*6.4,0,.7);part('tof',t,{zoom:9});
 const d=G(g,0,190,.8);d.add(rb(54,13,.8,6,BLK,.2));for(const s of [-1,1]){put(d,ring(6,4.6,1.2,MID),s*16,0,.6);put(d,cyl(4.4,1,LENS,{top:2.4}),s*16,0,.7)}part('dvis',d,{zoom:9});
 for(let i=-9;i<=9;i++)put(g,rb(2,24,.5,.8,BLK,.05),i*3.8,224,-.1)}
/* balance knob and top */
{const g=dirG(root,193,154,0,[0,1,0],[-1,0,0]);put(g,rb(16,45,3,2,BODY),0,9,-1);const n=knurl(7.3,9,30,KN,{w:.9});put(g,n,0,0,2);put(g,ring(6,4,.4,BLK),0,0,11);part('zbal',n,{zoom:8,xray:true});for(const s of [-1,1]){const h=dirG(root,248,148.4,s*37,[.2,1,0]);screw(h,0,0,0,3)}}
/* ---------- battery ---------- */
{const g=G(root);const w=94;const c=pl([...arc(264,17,7,180,270,5),...arc(285,16,6,270,340,4),[293,24],...arc(287,142,6,0,90,5),...arc(264,142,6,90,180,5)],w,BODY,2.4);c.position.z=-w/2*S;g.add(c);put(g,box(6,132,88,BLK),256.5,79,0);
 for(const s of [-1,1]){const f=s>0?G(root,269,57,w/2):Rt(269,57,w/2);f.add(rb(12,51,.5,5.4,BLK,.1));for(let i=0;i<10;i++)put(f,rb(10.4,1.4,1,.5,MID,.1),0,-20.5+i*4.55,.2);g.attach(f)}
 {const f=G(g,294,22,0);f.rotation.y=Math.PI/2;put(f,rb(84,18,1.4,3,MID),0,0,-3);for(let i=-9;i<=9;i++)put(f,rb(1.6,13,1.2,.6,BLK,.1),i*4.2,0,-1.9)}
 part('batmount',g,{zoom:15});
 const r=L(269,109.4,w/2);r.add(ring(8.2,6.4,1.4,MID));r.add(cyl(6,2.4,DARK));part('batrel',r,{zoom:7});
 const t=Rt(279.4,142.6,w/2);t.add(rb(3.4,2,.5,.6,RED,.1));part('tallyb',t,{zoom:7});
 const b=G(root,308,91.3,0),bb=rb(90,114.5,17,6,DARK,2);b.rotation.y=Math.PI/2;put(b,bb,0,0,-17);
 const tri=(p)=>{const o=pl(p,.6,MID,.25);put(b,o,0,0,0)};tri([[-38,42],[36,42],[36,-24]].map(p=>p));tri([[-38,34],[-38,-36],[33,-36]]);part('battery',b,{zoom:13,n:[0,0,1],at:[0,10*S,1*S]});
 const l=G(root,308,91.3-47,0);l.rotation.y=Math.PI/2;const bt=G(l,-33,0,0);bt.add(ring(4,3.2,.8,BLK));bt.add(cyl(3,1,MID));for(let i=0;i<4;i++)put(l,cyl(.8,.4,WHITE,{seg:16}),-20+i*5.2,-1,0);part('batlvl',l,{zoom:7,n:[0,0,1]})}
/* ---------- Z-axis arm: carbon cover and lower link ---------- */
{const g=G(root);
 const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#303335':'#25272a';x.fillRect(i*16,j*16,16,16)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return t})();
 tex.repeat.set(1,1);const CB=CARB.clone();CB.map=tex;CB.color.set('#ffffff');const sk=pl([[178,140],[158,133],[143,115],[92,48.5],[94,46.4],[105,52.6],[115,55],[132,54.4],[141,54.8],[147,58.4],[152,66],[158,77],[176,104]],38,CB,4.5);{const p=sk.geometry.attributes.position,uv=[];for(let i=0;i<p.count;i++)uv.push((p.getX(i)+p.getZ(i)*.6)/S/7,(p.getY(i)-p.getZ(i)*.6)/S/16);sk.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))}put(g,sk,0,0,-19);
 for(const s of [-1,1]){const l=pl([[163,73],[152,76],[104,26],[111,19]],6,MID,1);put(g,l,0,0,s>0?13:-19)}
 {const h=dirG(g,124,77,-18.6,[0,0,-1],[.66,.75,0]);h.rotateZ(0);put(h,txt('RONIN 4D',8,{w:400,color:'#7d8284'}),0,0,1.2)}
 part('zarm',g,{zoom:14,n:[-.6,.3,.7],at:[125*S,72*S,18*S]});
 const b=G(root);for(const s of [-1,1]){const p=pl([[78,11],[79,29],[84,38],[93,50],[99,52.5],[104,51],[106.5,47],[106.5,16],[102,10.5]],5.5,BODY,1);put(b,p,0,0,s>0?17.5:-23);for(const y of [46,20]){const c=s>0?G(b,99,y,23):(()=>{const q=G(b,99,y,-23);q.rotation.y=Math.PI;return q})();c.add(ring(4.4,2.4,.8,MET));c.add(cyl(2.4,.5,BLK,{seg:24}))}}put(b,box(22,18,36,BODY),88,20,0);
 /* lower half of the gimbal connector */
 const c=dirG(root,51,9.8,0,[0,1,0],[-1,0,0]);c.add(cyl(22.5,4.4,BODY,{top:26.8,seg:72}));put(c,cyl(26.8,19.4,BODY,{seg:72}),0,0,4);put(c,cyl(25,.8,BLK,{seg:48}),0,0,23);part('zarm',b);
 const kr=G(c,0,0,23.4);kr.add(cyl(27.4,8,KN,{seg:72}));for(let i=0;i<12;i++){const a=(i+.5)/12*2*Math.PI,f=rb(9.5,7.8,1.6,.8,KN,.4);const h=dirG(kr,Math.cos(a)*26.6,Math.sin(a)*26.6,4,[Math.cos(a),Math.sin(a),0],[0,0,1]);h.add(f)}part('gconn',kr,{zoom:9,n:[0,1,0]});part('gconn',c);
 const b1=G(root,24.4,26,0);b1.rotation.y=-Math.PI/2;b1.add(k.frame(18.4*S,13.6*S,.8*S,1*S,3*S,BLK));b1.add(rb(16,11.4,1.4,2.4,MID,.4));part('grel',b1,{zoom:7,n:[0,0,1]})}
/* ---------- gimbal: pan motor ---------- */
{const g=dirG(root,51,41,0,[0,1,0],[-1,0,0]);/* local x = -z.. y = -x(front) */const st=[[0,3.4,24.8],[3.4,10.2,23.4],[24,28,24.4],[28,34.6,23]];for(const [a,b,r] of st)put(g,cyl(r,b-a,BODY,{seg:72}),0,0,a);const kr=knurl(24.4,14,90,KN,{w:.8,d:.9,gap:.6});put(g,kr,0,0,10);for(let i=0;i<9;i++)put(g,ring(25.2,24.4,.35,BLK),0,0,11.2+i*1.45);
 put(g,cyl(23,16.4,BODY,{seg:72}),0,0,34.6);put(g,cyl(24,1,MID,{seg:72}),0,0,49.2);const f=dirG(g,0,22.6,42.6,[0,1,0],[0,0,1]);f.add(pl([[-13.5,-6],[13.5,-6],[13.5,3],[10,6],[-10,6],[-13.5,3]],1.4,MID,.4));for(const [x,y] of [[9,-12],[-9,-12],[16,6],[-16,6]])screw(g,x,y,50.2,2);
 part('pan',g,{zoom:11,n:[0,1,0],at:[0,24*S,16*S]});
 const r=(()=>{const h=dirG(root,51,82.5,0,[0,0,1]);put(h,cyl(5.4,8,BODY),0,0,22);put(h,cyl(6.4,7,MET),0,0,30);put(h,ring(6.2,4.2,.6,BLK),0,0,37);const l=rb(4,14,7,1.6,MET);put(h,l,3.4,3.5,30);return h})();part('pknob',r,{zoom:8,n:[0,0,1]});
 const p=dirG(root,51,71.4,-23,[0,0,-1]);p.add(rb(13,14,2.4,2,BODY));for(let i=0;i<3;i++)for(let j=0;j<4;j++)put(p,cyl(1.5,1.6,KN,{top:.5,seg:4}),-3+i*3,-4.2+j*2.8,2.2);part('plock',p,{zoom:7,n:[0,0,1]})}
/* tilt axis at 43,179; roll axis leans 35.5 degrees */
const TX=43,TY=179,A=35.5*rad;
/* bent arm to the roll motor: runs to the rear and up */
{const g=G(root);for(const s of [-1,1]){const R=[[60,83],[84,83],[96,86],[106,94.5],[116,107],[124,119]].map(([x,y],i,a)=>{const p=a[Math.max(0,i-1)],n=a[Math.min(a.length-1,i+1)],t=V(n[0]-p[0],n[1]-p[1],0).normalize(),m=[-t.y,t.x],z=[13,11,11,11,10,9][i];return Array.from({length:20},(_,j)=>{const t=j/20*2*Math.PI,a=pw(Math.cos(t),3.4)*7,b=pw(Math.sin(t),3.4)*6;return [x+m[0]*b,y+m[1]*b,s*z+a]})});g.add(skin(R,BODY))}put(g,rb(14,12,22,2,BODY),70,83,-11);part('pan',g,{zoom:13,at:[96*S,88*S,14*S],n:[.4,0,1]})}
const roll=dirG(root,TX,TY,0,[-Math.cos(A),Math.sin(A),0],[Math.sin(A),Math.cos(A),0]); /* z = roll axis to the front, y = up, x = z of the model */
{const g=G(roll);put(g,cyl(25,13,BODY,{seg:72}),0,0,-91);put(g,cyl(25,3,BODY,{top:22,seg:72}),0,0,-78);put(g,cyl(22,5,BODY,{top:25,seg:72}),0,0,-96);put(g,rb(36,30,8,6,BODY,2),0,-2,-103);put(g,ring(25.3,24.6,.6,BLK),0,0,-82);const w=dirG(g,-19.4,-15.6,-85,[-.78,-.62,0],[0,0,1]);part('roll',g,{zoom:12,n:[.6,.2,-.7],at:[18*S,10*S,-85*S]});
 const l=dirG(roll,-20,-15,-84,[-.8,-.6,0],[0,0,1]);l.add(rb(9,13,4,2,BODY));for(let i=0;i<2;i++)for(let j=0;j<4;j++)put(l,cyl(1.5,1.6,KN,{top:.5,seg:4}),-1.6+i*3.2,-4.2+j*2.8,3.8);part('rlock',l,{zoom:7,n:[0,0,1]});
}
/* yoke */
{const g=G(roll);for(const s of [-1,1]){const P=[[0,-76,10,15],[22,-72,9,15],[40,-60,7.5,15],[58,-40,6,15],[68,-22,5.4,16],[70,0,5.6,18]];const R=P.map(([x,z,t,h],i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],d=V(b[0]-a[0],0,b[1]-a[1]).normalize(),m=[d.z,-d.x];return Array.from({length:32},(_,j)=>{const w=j/32*2*Math.PI,q=pw(Math.cos(w),4)*t,r=pw(Math.sin(w),4)*h;return [s*(x+m[0]*q),r,z+m[1]*q]})});g.add(skin(R,BODY));
  for(const [z,y] of [[-46,-8],[-46,8]]){const h=dirG(g,s*61.5,y,z,[s*.72,0,-.69]);screw(h,0,0,0,2.2)}}part('roll',g,{zoom:14,n:[.8,0,-.4],at:[56*S,0,-46*S]})}
/* tilt motors and the brackets with ports and knobs */
for(const s of [-1,1]){const g=dirG(root,TX,TY,0,[0,0,s]);put(g,cyl(23,18,BODY,{seg:72}),0,0,60.5);put(g,cyl(23,1.6,BODY,{top:21,seg:72}),0,0,78.5);put(g,ring(20.6,19.6,.4,MET),0,0,79.8);put(g,cyl(16.8,.5,MID),0,0,80);put(g,ring(17.2,16.8,.6,BLK),0,0,80);put(g,k.frame(8*S,6*S,.3*S,.35*S,1.6*S,MET),0,0,80.4);put(g,txt('6K',3.4,{color:'#9da3a6'}),0,0,80.5);put(g,cyl(22.2,1,BLK,{seg:72}),0,0,59.8);part('tilt',g,{zoom:12,n:[0,0,1],at:[0,0,80*S]})}
/* ---------- camera, level ---------- frame: x = z of the model, y = up, z = forward */
const cam=dirG(root,TX,TY,0,[-1,0,0]);cam.name='cam';/* cam x -> model +z? */
const sx=V(1,0,0).applyQuaternion(cam.quaternion).z>0?1:-1; /* sign so that sx*x points to the left side */
{const oct=(w,h,cx,cy,o=0)=>[[-w+cx,h],[w-cx,h],[w,h-cy],[w,-h+cy*1.1],[w-cx*1.05,-h],[-w+cx*1.05,-h],[-w,-h+cy*1.1],[-w,h-cy]];
 const g=G(cam);const ringOf=(u,w,h,c1,c2,dy=0)=>oct(w,h,c1,c2).map(([x,y])=>[x,y+dy,u]);
 const den=r=>{const o=[];r.forEach((p,i)=>{const n=r[(i+1)%r.length];for(let j=0;j<4;j++){const t=[.03,.35,.65,.97][j];o.push(p.map((a,x)=>mix(a,n[x],t)))}});return o};
 g.add(skin([ringOf(-68,29,34,9,12,-2),ringOf(-66,34,40,11,16,-2),ringOf(-54,40,46,13,20,-1),ringOf(-38,42,50,14,22),ringOf(-30,42,50,14,22),ringOf(-28.4,40.6,48.6,13.6,21.4)].map(den),BODY));
 /* fins at the back */
 for(let i=0;i<9;i++)for(const s of [-1,1]){const f=rb(2,54-Math.abs(i-4)*2,5,.8,FIN,.2);put(g,f,(i-4)*6.2,-2,-71.5)}put(g,box(58,62,.8,BLK),0,-2,-68.8);for(const x of [-26,26])for(const y of [-28,24]){const h=dirG(g,x,y,-69.6,[0,0,-1]);screw(h,0,0,0,2)}
 for(const s of [-1,1]){const h=dirG(g,s*41,24,-49,[s,.0,-.32]);h.add(rb(12,17,.8,3.5,MID,.3));put(h,rb(8.5,13,.4,2.4,BLK,.1),0,0,.7)}
 for(const [x,y] of [[-37.4,26],[37.4,26],[-37.4,-24],[37.4,-24]])screw(g,x,y,-28.4,2.8);
 put(g,txt('ZENMUSE X9',2.8,{w:400}),0,-43.5,-28);
 {const b=dirG(g,0,-50,-46,[0,-1,0]);b.add(rb(44,18,1.4,3,MID));for(const s of [-1,1])screw(b,s*18,0,1.4,1.8)}
 part('camera',g,{zoom:14,n:[.3,.3,1],at:[-30*S,38*S,-28*S]});
 const m=G(cam,0,0,-28.4);m.add(ring(41,38.4,1,REDR));m.add(cyl(38.4,1.4,BODY,{seg:80}));put(m,ring(36,31.4,2.2,MID),0,0,1);for(const a of [180,0,232,308,102,78])screw(m,Math.cos(a*rad)*33.6,Math.sin(a*rad)*33.6,3.2,2);part('mount',m,{zoom:10,n:[0,0,1],at:[-26*S,-26*S,3*S]});
 const c=G(cam,0,0,-25.4);const kn=knurl(29.6,8.6,72,KN,{w:1.2});c.add(kn);put(c,cyl(28.6,.8,DARK,{seg:72}),0,0,8.6);put(c,ring(24,21,.5,MID),0,0,9.2);{const t=pl([[-1.2,0],[1.2,0],[0,2]],.2,WHITE,0);put(c,t,0,25.2,9.4)}part('cap',c,{zoom:10,n:[0,0,1]});
 const b=G(cam,sx*27,31,-26.4);b.rotation.z=-sx*42*rad;b.add(rb(15,9,4.4,2,BODY));put(b,rb(7,7,2.4,1,KN,.3),0,0,4);for(const s of [-1,1])screw(b,s*5.4,-2.6,4.5,1.5);part('lensrel',b,{zoom:8,n:[0,0,1]});
 for(const s of [-1,1]){const h=G(cam,s*50.5,0,0);put(h,rb(13,46,30,2.4,BODY),0,-4,-27);put(h,box(16,18,22,BODY),-s*4,0,-29);put(h,cyl(0.1,.1,BODY));const t=dirG(h,0,20,-12,[0,1,0]);t.add(cyl(5.6,6,BODY));put(t,cyl(6.6,7,MET),0,0,5.6);put(t,ring(6.4,4.6,.4,BLK),0,0,12.6);put(t,rb(5,13,8,1.6,MET),-6,0,4.8);part('tknob',t,{zoom:8,n:[0,0,1]});
  const p=G(h,0,0,2.6);p.add(rb(11.4,23,4,3,BODY));put(p,rb(7.6,18.6,1,2,BLK,.2),0,0,3.6);put(p,rb(6.4,17,1,1.6,MID,.3),0,0,4);part(s==sx?'fmport':'lport',p,{zoom:8,n:[0,0,1]})
  if(s==sx){const l=dirG(h,0,-27,-12,[0,-1,0],[0,0,1]);l.add(rb(14,11,3,2,BODY));for(let i=0;i<5;i++)for(let j=0;j<2;j++)put(l,cyl(1.5,1.6,KN,{top:.5,seg:4}),-5.4+i*2.7,-1.6+j*3.2,2.8);part('tlock',l,{zoom:8,n:[0,0,1]})}
  part('tilt',h)}
 /* LiDAR range finder on its holder */
 const L0=G(cam);const hp=pl([[-14,31],[14,31],[9,45],[-9,45]],3,BODY,.6);put(L0,hp,0,0,-26);const ar=rb(16,5,48,1.5,BODY);put(L0,ar,0,43.6,-26);part('holder',L0,{zoom:10,n:[0,0,1],at:[0,38*S,-22*S]});
 const li=G(cam);const w=27;li.add(skin([[-25,24,58,70],[-20,26,55,73],[6,27,44,73.6],[9,27,42.4,73.6],[35,27,41.6,73.6],[37,26,42.6,72.6]].map(([u,a,y0,y1])=>Array.from({length:40},(_,i)=>{const t=i/40*2*Math.PI;return [pw(Math.cos(t),7)*a,(y0+y1)/2+pw(Math.sin(t),7)*(y1-y0)/2,u]})),BODY));
 for(let i=0;i<8;i++)for(const s of [-1,1])put(li,box(.8,17,1.2,BLK),s*27,58.5,9+i*2.6);for(let i=0;i<9;i++)put(li,box(34,.8,1.4,FIN),0,73.4-Math.max(0,(i-3))*.05,-20+i*2.8);
 const f=G(li,0,0,37);put(f,rb(25.6,25,.9,2.4,BLK,.2),sx*10,59.5,-.3);put(f,rb(24,23.4,.5,1.8,GREEN,.1),sx*10,59.5,.5);put(f,cyl(5,.9,BLK),-sx*9,67,-.2);put(f,cyl(4.3,.4,GREEN),-sx*9,67,.6);for(const y of [69,47.4])screw(f,-sx*21.4,y,-.2,2.6);
 const p=dirG(li,-sx*27,59,20,[-sx,0,0]);p.add(rb(10,8,.8,1.6,BLK,.2));part('lidar',li,{zoom:11,n:[0,0,1],at:[0,58*S,37*S]});
 const kn2=dirG(cam,0,73.4,14,[0,1,0]);kn2.add(knurl(7,6.4,28,KN,{w:.9}));put(kn2,ring(5,3.4,.4,BLK),0,0,6.4);part('lknob',kn2,{zoom:8,n:[0,0,1]});k.extra('nolidar',li,true);k.extra('nolidar',kn2,true)}
/* ---------- top handle ---------- */
{const g=G(root);const prof=[[128,250.5],[128.5,226],[131.5,217.6],[152,218],[156,222],[158.6,232.6],[163,234.6],[236,235.4],[241,233.4],[244.6,227],[245,219.4],[211,178.7],[205,174],[205,168],[238,168],[241,174],[276,215],[276,245.4],[272,249.5],[240,253],[132,253]];const h=pl(prof,29.6,BODY,2.6);h.position.z=-14.8*S;g.add(h);
 const base=pl([[159.8,157],[241,157],[241,167.6],[232,171.5],[206,171.5],[196,168.5],[159.8,167.5]],20,BODY,1.4);for(const s of [-1,1]){const b=base.clone();b.position.set(0,0,(s>0?28:-48)*S);g.add(b)}
 {const y=dirG(g,0,157,0,[0,1,0],[-1,0,0]);const o=pl([[-47,-160],[-47,-194],[-30,-216],[-22,-241],[22,-241],[30,-216],[47,-194],[47,-160],[29,-160],[29,-188],[17,-203],[-17,-203],[-29,-188],[-29,-160]],13.6,BODY,1.4);y.add(o)}
 for(const s of [-1,1]){const b=dirG(g,179.5,162,s*48,[0,0,s]);b.add(rb(12,10.4,7,1.6,BODY,.8));screw(b,0,-.6,6.8,2)}
 for(const s of [-1,1])for(const x of [165.4,192.4]){const b=dirG(g,x,167,s*38.2,[0,1,0]);const n=knurl(7.4,9.4,30,KN,{w:.9});b.add(n);put(b,ring(6,4,.4,BLK),0,0,9.4);part('hscrew',b,{zoom:9,n:[0,0,1]})}
 {const e=G(g,276,232,0);e.rotation.y=Math.PI/2;put(e,rb(26,30,1.4,2.4,BODY),0,0,-.6);for(const x of [-9.6,9.6])for(const y of [-10,10])screw(e,x,y,.7,1.8)}
 for(const s of [-1,1]){const f=dirG(g,137.6,235,s*14.8,[0,0,s]);f.add(rb(16.4,19,1.4,1.6,BODY));for(const x of [-4.4,4.4])for(const y of [-4,4])screw(f,x,y,1.3,2);
  const p=dirG(g,258,231.4,s*14.6,[0,0,s]);p.add(cyl(10.4,2.6,BODY,{top:10}));put(p,cyl(8.8,.4,MID),0,0,2.5);if(s<0){put(p,ring(4,2.6,.5,MET),0,0,2.8);put(p,cyl(2.6,.4,BLK),0,0,2.7);for(const a of [45,135,225,315])put(p,cyl(1.3,.4,BLK,{seg:16}),Math.cos(a*rad)*6.4,Math.sin(a*rad)*6.4,2.6)}else{put(p,rb(11,3.6,.8,1.6,RUB,.2),0,0,2.7);put(p,rb(8,1.4,.6,.6,BLK,.05),0,0,3.2)}part('sidehole',p,{zoom:8,n:[0,0,1]})}
 part('handle',g,{zoom:16,n:[0,.3,1],at:[200*S,244*S,15*S]});
 const top=(x,y=253)=>dirG(root,x,y,0,[0,1,0],[-1,0,0]);
 {const t=top(253,251.6);t.rotateX(.09);t.add(rb(19,25.6,2.6,1.6,BODY,.6));put(t,rb(14.6,20.8,.4,1,MID,.1),0,0,2.5);put(t,ring(5,3.9,.4,MET),0,0,2.8);put(t,cyl(3.9,.5,BLK),0,0,2.6);for(const y of [-7.6,7.6])put(t,cyl(1.9,.5,BLK,{seg:20}),0,y,2.7);part('tophole',t,{zoom:8,n:[0,0,1]})}
 {const t=top(161.5);t.add(ring(5.6,4.8,.5,BLK));const b=G(t);b.add(cyl(4.6,1.3,MID));put(b,txt('M',4.6),0,0,1.4);part('mtop',b,{press:.03,zoom:7,n:[0,0,1]})}
 {const t=top(141.4);t.add(pl([[-9,-9.4],[9,-9.4],[7.4,9.4],[-7.4,9.4]],2.4,BODY,.6));for(const s of [-1,1])put(t,rb(2.4,18,5,1,BODY,.5),s*7.4,0,0);const b=rb(10,15.6,4,1.4,RUB,.8);put(t,b,0,0,1);for(let i=-3;i<=3;i++)i&&put(t,box(8.4,.9,.5,BLK),0,i*2,4.9);part('slider',t,{zoom:7,n:[0,0,1]})}
 for(const x of [186,214,264])screw(top(x),0,0,-.2,1.6);for(const s of [-1,1])screw(top(131.6),s*9.4,0,-.2,1.6)}
/* ---------- main monitor on the left of the handle, screen to the rear ---------- */
{const mg=G(root,138,226,128);/* local frame: x right as seen from behind the camera */mg.rotation.y=Math.PI/2;
 const b=G(mg);const W=146,H=83;put(b,rb(W,H,15,5,MON,2),0,0,-15);put(b,rb(W-3,H-3,.6,4,BLK,.2),0,0,-.2);
 const scr=k.screen(139.6*S,78*S,1000,(c,w,h,s)=>R4D_UI.draw(c,w,h,s));const sg=G(mg,0,0,.7);sg.add(scr);part('screen',sg,{zoom:10,n:[0,0,1]});
 part('monitor',b,{zoom:13,n:[-.4,.3,-1],at:[0,38*S,-15*S]});
 const top=[['b-ei',-37.4],['b-iris',-13.4],['b-sh',10.8],['b-fps',35.4]],bot=[['b-nd',-37.4],['b-wb',-13.4],['b-tc',10.8],['b-res',35.4]];
 for(const [L0,y,d] of [[top,H/2,1],[bot,-H/2,-1]])for(const [i,x] of L0){const g=dirG(mg,x,y,-8,[0,d,0]);g.add(rb(12,5.4,1,1.4,MOND,.3));part(i,g,{zoom:9,n:[0,0,1]})}
 /* block with the dial at the left */
 {const p=pl([[-73,18],[-80.6,14],[-80.6,-14],[-73,-18]],13,MON,1);put(b,p,0,0,-14);const d=G(mg,-76.4,0,-7.6),n=knurl(10.6,6.4,60,KN,{w:.6});n.rotation.y=-Math.PI/2;put(d,n,0,0,0);part('mdial',d,{zoom:8,n:[-1,0,.3],at:[-6*S,0,0]});
  for(const [i,y,t] of [['home',28.2,'HOME'],['playb',-28.6,'▶']]){const g=dirG(mg,-73,y,-7.6,[-1,0,0]);g.add(rb(8,7.6,1,1.2,MOND,.3));put(g,txt(t,1.7,{color:'#2a2c2e'}),0,0,1.1);part(i,g,{zoom:8,n:[0,0,1]})}}
 /* back: x mirrored */
 const r=G(mg,0,0,-15);r.rotation.y=Math.PI;for(const x of [-64,63])for(const y of [33.2,-33.2])screw(r,x,y,0,3);
 {const t=G(r,0,33.6,0);t.add(rb(11,7,.5,2.4,MOND,.1));put(t,rb(7,3.4,.6,.8,RED,.1),0,0,.3);part('mtally',t,{zoom:7,n:[0,0,1]})}
 put(r,rb(57.6,35,1.4,2,MON,.4),-.6,0,-.2);for(const x of [-25,23.8])for(const y of [-13.4,13.4])screw(r,x,y,1.2,1.8);
 {const c=G(r,-30,0,0);put(c,rb(27,19,1.2,3,MOND,.3),0,0,0);put(c,rb(17,14,8,2,DARK,1.4),1,0,1);part('mcable',c,{zoom:9,n:[0,0,1]})}
 {const v=[[-10,0,5]].map(p=>p);}
 for(const [i,y,t] of [['peak',14.8,'PEAK'],['lut',0,'LUT'],['exp',-14.8,'EXP']]){const g=G(r,44.6,y,0);g.add(k.frame(10.4*S,10.4*S,.8*S,.5*S,2*S,BLK));g.add(rb(9.2,9.2,2,1.6,MOND,.5));const w=txt(t,2);w.rotation.z=-Math.PI/2;put(r,w,51.6,y,.3);part(i,g,{press:.03,zoom:7,n:[0,0,1]})}
 put(r,rb(14,40,4.4,2,MON,1.6),66,0,-.4);
 {const g=G(r,.6,-32.4,0);g.add(rb(35,16.4,.8,2.4,MOND,.2));for(const s of [-1,1]){put(g,ring(4.8,2.8,1,MET),s*9,0,.6);put(g,cyl(2.8,.6,BLK),s*9,0,.6)}part('mhole',g,{zoom:8,n:[0,0,1]});
  const h=G(r,-63.6,0,0);h.add(rb(15.6,35,.8,3,MOND,.2));put(h,rb(12,31,4,3.4,MON,1),0,0,.6);for(const s of [-1,1])screw(h,0,s*9,4.6,3.4);part('mhole',h)}
 /* arm: from the plate on the back to the block at the front of the handle */
 const a=G(root,0,0,0);const zc=36,xc=123;const post=dirG(a,xc,212,zc,[0,1,0]);post.add(cyl(9.4,28,MON,{seg:40}));put(post,cyl(9,2,MOND,{top:7}),0,0,28);put(post,cyl(3,.4,BLK,{seg:6}),0,0,30);const h1=dirG(a,xc,226,zc,[0,0,1]);h1.add(cyl(8.6,26,MON,{top:6.6}));put(a,rb(6,14,10,2,MON),119.6,226,57);
 const h2=dirG(a,137,232.5,16,[0,0,1]);const kn=knurl(13.6,6.6,40,KN,{w:1.2});put(h2,kn,0,0,3);h2.add(cyl(8,4,MET));const jt=dirG(a,137,232.5,26,[xc-137,-6.5,zc-26]);jt.add(cyl(8,15,MON,{top:9}));part('monitor',a,{zoom:10,n:[-.6,0,.4],at:[xc*S,226*S,zc*S]});
 /* cable to the display port */
 const cb=G(root);cb.add(wire([[116,226,98-0],[108,222,86],[108,200,72],[120,182,58],[150,178,53],[200,176,55],[246,174,48],[256,172,20],[256,170,-22],[248,166,-48],[224,152,-66],[212,136,-72],[216,127,-70],[230,125.4,-60]].map(p=>p),2,DARK));const pg=Rt(238,125.4,51.4);pg.add(rb(18,11.4,10,2,DARK,.8));put(pg,cyl(3.4,3,KN),-4,0,9.8);part('mcable',cb,{zoom:18,n:[0,0,1],at:[190*S,150*S,-64*S]});part('mcable',pg);
 for(const o of [mg,a,cb,pg])k.extra('nomon',o,true)}
/* ---------- hand grips ---------- x as in the side view on p. 72 plus 17, then turned upright around the socket */
const grip=(s)=>{const g=G(root);/* s=1 left, -1 right. z values are for the left and are mirrored */
 const Z=z=>s*z,m=G(g);m.scale.z=s;const R=[[27.4,146,199,98,129,3],[29,144.6,200.5,97,130,3],[36,143,201,95.6,131.4,3],[48,140.6,199.6,95,132.4,2.8],[62,138,197,95,133,2.8],[78,136,195,95.4,133.4,2.8],[92,136.5,192,95.6,133.4,2.7],[103,135.4,190,94.4,133.2,2.7],[109,128,188.6,88.6,133.4,2.7],[114,122.4,187,83,133.8,2.8],[120,121.4,184.5,80.6,134,2.8],[126,124.6,181,80.6,131,2.7],[130.6,131,177.6,82.6,125,2.6],[133.6,138,172.6,87,121,2.4],[135,142,169,90,118,2.2]];
 const sh=solid(R,BODY);if(s<0){sh.material.side=T.DoubleSide}m.add(sh);
 {const r=[[36.6,143,201,95.6,131.6,3],[37.4,143,201,95.6,131.6,3]].map(a=>a);const w=Array.from({length:49},(_,i)=>{const t=i/48*2*Math.PI;return [172+pw(Math.cos(t),3)*29.1,36.8,113.5-pw(Math.sin(t),3)*18.1]});m.add(wire(w,.25,BLK))}
 part(s>0?'gl':'gr',m,{zoom:14,n:[0,0,s],at:[170*S,70*S,133*S]});
 const at=(x,y,z,d,u)=>dirG(g,x,y,Z(z),[d[0],d[1],s*d[2]],u);
 /* strap loop, trigger, M or focus button */
 {const l=at(175,127,133,[.35,.5,.8]);l.add(cyl(11,5,BODY,{top:9.6}));put(l,ring(9.4,7.4,1.2,MID),0,0,4.6);put(l,rb(13,5,3.4,2,MET,.8),0,0,4.4);put(l,rb(8.6,1.6,.4,.7,BLK,.05),0,0,7.8);const f=at(178,32,131,[.2,-.3,1]);f.add(rb(16,5,2,2,MID,.6));part(s>0?'gl':'gr',l,{zoom:8,n:[0,0,1]});part(s>0?'gl':'gr',f)}
 {const t=at(121.4,114.4,s>0?103.6:102,[-1,.12,0]);t.add(rb(20.4,10.4,4,2.6,MID,1.2));put(t,rb(7.4,1.6,.3,.7,BLK,.05),0,0,4);part(s>0?'ltrig':'rtrig',t,{press:.05,zoom:8,n:[0,0,1]})}
 {const b=at(139.6,96.5,95,[-.75,0,-.66]);b.add(cyl(5.4,2.6,BODY));put(b,cyl(4.4,1.4,MID),0,0,2);put(b,txt(s>0?'M':'AF',2.8),0,0,3.5);part(s>0?'lm':'raf',b,{press:.04,zoom:7,n:[0,0,1]})}
 /* mount: turning joint, lever, dovetail */
 {const j=dirG(g,176.5,82.5,Z(68.6),[0,0,s]);j.add(cyl(20.6,27,BODY,{seg:72}));for(const z of [.6,14.6,15.4])put(j,ring(20.9,20.4,.4,BLK),0,0,z);part(s>0?'gl':'gr',j);
  const l=dirG(g,176.5,103,Z(75.5),[0,1,0]);l.add(rb(17,11,3.4,2,KN,.8));for(let i=0;i<6;i++)put(l,box(15,.8,.6,BLK),0,-4+i*1.6,3.3);part(s>0?'langle':'rangle',l,{zoom:8,n:[0,0,1]});
  const d=dirG(g,176.5,82,Z(53),[0,0,s]);d.add(rb(29,24,9,3,MID,.8));put(d,rb(20,31,8.6,2,BODY,1),0,0,7);const c=dirG(d,-s*0-14.6*1,0,0,[-1,0,0]);const q=at(161.8,82.4,59,[-1,0,0]);for(const r of [4.6,3.4,2.2])q.add(ring(r,r-.5,.6,MET));q.add(cyl(1,.6,MET));part(s>0?'lsafe':'rsafe',q,{zoom:7,n:[0,0,1]});part(s>0?'gl':'gr',d,{zoom:9});
  const v=dirG(g,170,59,Z(63.4),[0,-1,0]);v.add(rb(5.8,9,8,1.4,MID));put(v,rb(5.8,6,9,1.4,MET),0,0,4);part(s>0?'llock':'rlock2',v,{zoom:8,n:[0,1,.25]})}
 if(s>0){/* joystick, two buttons, lock */
  const j=at(155.6,134.4,104,[-.08,1,0],[-1,0,0]);j.add(ring(14,11,1.4,BODY));j.add(cyl(11,.8,BLK));put(j,cyl(4,4.4,DARK),0,0,0);put(j,cyl(6.4,1.4,DARK,{top:6}),0,0,3.6);for(let i=0;i<16;i++){const a=i/16*2*Math.PI;put(j,box(1,1,.7,KN),Math.cos(a)*5.2,Math.sin(a)*5.2,5.2)}put(j,ring(4,2.6,.4,BLK),0,0,4.8);part('joy',j,{zoom:8,n:[0,0,1]});
  const l=at(158,130.6,122.6,[0,.85,.5],[-1,0,0]);l.add(rb(5,7,.8,1.6,BLK,.1));put(l,rb(3.4,3.6,2.2,.8,MET,.4),0,1,.6);part('jlock',l,{zoom:7,n:[0,0,1]});
  for(const [i,z,t] of [['lexp',89.5,'EXP'],['ltrack',101.5,'▣']]){const b=at(183.6,122.6-(z-95)*.06,z,[.86,.5,0]);b.add(cyl(5.9,.8,BLK));const c=cyl(5.2,1.8,MID);const h=G(b);h.add(c);put(h,txt(t,2.6),0,0,1.9);part(i,h,{press:.04,zoom:7,n:[0,0,1]})}
 }else{/* dial, REC, PEAK, MODE */
  const d=at(137.5,134,97,[-.38,.88,-.26],[-1,0,0]);d.add(cyl(21,4,BODY,{top:19.6}));put(d,cyl(19.4,3,BLK),0,0,3);const n=G(d,0,0,5.4);n.add(cyl(19.8,17.6,KN,{seg:72}));for(let i=0;i<44;i++){const a=i/44*2*Math.PI,f=box(1.5,1.3,15.4,RUB);const h=dirG(n,Math.cos(a)*19.8,Math.sin(a)*19.8,8.8,[Math.cos(a),Math.sin(a),0],[0,0,1]);f.rotation.x=Math.PI/2;f.position.set(0,0,0);h.rotateZ(.2);h.add(f)}put(n,cyl(20.4,1.2,MID,{seg:72}),0,0,0);put(n,cyl(20.4,1.4,MID,{seg:72}),0,0,17);put(n,cyl(18.4,.4,MOND,{seg:72}),0,0,18.4);part('rdial',n,{zoom:9,n:[0,0,1]});
  const r=at(172,133.4,104.6,[.5,.86,0],[-1,0,0]);r.add(ring(5.4,4.6,.8,k.mat('#8e1019',{roughness:.5})));const rr=G(r);rr.add(cyl(4.5,1.5,MID));put(rr,ring(2,1.5,.2,WHITE),0,0,1.5);part('rrec',rr,{press:.04,zoom:7,n:[0,0,1]});
  for(const [i,z,t] of [['rmode',89.5,'MODE'],['rpeak',101.5,'PEAK']]){const b=at(183.6,122.6-(z-95)*.06,z,[.86,.5,0]);b.add(cyl(5.9,.8,BLK));const h=G(b);h.add(cyl(5.2,1.8,MID));put(h,txt(t,2),0,0,1.9);part(i,h,{press:.04,zoom:7,n:[0,0,1]})}}
 k.extra('nogrips',g,true)};
grip(1);grip(-1);
return {root,cam};
};
