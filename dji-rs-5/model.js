/* DJI RS 5, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the underside of the battery grip, z = the right side of the camera
 (the tilt motor). The pan axis is x = 0, z = 0. Measured from the square-on drawings of the grip and head (manual p. 7, 15, 16), and for the arms from
 DJI's straight photos of the right, left and front side. Check: 421 mm tall and 195 mm wide in the model, 418.8 and 192.2 mm on the specs page. */
const RS5=k=>{
const T=k.T,S=.025,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#303234',.6),MOT=q('#36393b',.42,{metalness:.25}),CAP=q('#2b2d2f',.35,{metalness:.25}),DARK=q('#1d1e20',.7),MID=q('#292b2d',.65),RUB=q('#26282a',.95),BLK=q('#0b0b0c',.85),KN=q('#1b1c1d',.75),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),SIL=k.mat('#c9ced1',{metalness:.45,roughness:.35}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),RED=k.mat('#b3121c',{roughness:.45}),LENS=q('#101a1c',.12,{metalness:.2}),LIGHT=q('#8b9093',.5),INK='#d3d7d9',WHITE=k.mat('#e6e9ea',{roughness:.4}),GRN=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.7});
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
/* A part inside another part would light up with the outer one, so each part moves to a holder of its own at the same place. */
let base;const part=(id,o,p={})=>{const P=o.parent;if(P&&P!==base){P.updateWorldMatrix(true,false);base.updateWorldMatrix(true,false);const h=new T.Group;new T.Matrix4().copy(base.matrixWorld).invert().multiply(P.matrixWorld).decompose(h.position,h.quaternion,h.scale);base.add(h);h.add(o)}o.updateMatrix();return k.part(id,o,{...p,n:V(...(p.n||[0,0,1])).normalize().applyQuaternion(o.quaternion).toArray()})};
const root=G(k.scene,0,-200,0);base=root;
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};

/* ---------- battery grip, p. 7 ---------- */
const grip=G(root);
{const g=grip;g.add(solid([[28.9,-34.6,14.6,-21.6,21.6,4],[32,-34.8,13.3,-21.4,21.4,4],[39,-35,12.2,-21.2,21.2,4],[60,-35,12.2,-21.2,21.2,4],[96,-35,12.2,-21.2,21.2,4],[114,-35.4,11.3,-21.4,21.4,4],[119,-36,12.6,-21.6,21.6,4],[122.4,-36.6,16.2,-22,22,4],[126,-37.4,18,-22,22,4],[128.9,-38,18.9,-22,22,4]],RUB));
 for(const s of [-1,1])put(g,rb(7,103,1,.4,BODY,.2),-21.1,76.5,s>0?20.7:-21.7);
 part('grip',g,{zoom:15,n:[1,0,.4]});
 const b=G(root);b.add(solid([[0,-36,18,-22.6,22.6,4],[1.2,-36.6,18.6,-23.2,23.2,4],[10,-36.6,18.6,-23.2,23.2,4],[18,-36.6,18.6,-23.2,23.2,4],[23,-36,17,-22.8,22.8,4],[28.7,-35.3,14.9,-22,22,4]],BODY));
 /* thread for the tripod in the underside */
 {const u=dirG(b,0,0,0,[0,-1,0]);u.add(ring(8,3.4,.4,MET));u.add(cyl(3.3,.3,BLK))}
 const l=Lz(b,-3.95,10.2,-23.1);for(let i=0;i<4;i++)put(l,rb(2.2,4,.35,1,GRN,.1),-5.2+i*3.45,0,0);part('leds',l,{zoom:7});
 const c=Lz(b,-21.3,10.2,-22.6);c.add(rb(10,8.3,.5,1.6,BLK,.1));const cc=G(c);put(cc,rb(8.6,6.9,1.1,1.3,MID,.3));part('batbtn',cc,{press:.02,zoom:7});
 const u=dirG(b,18.2,10.2,0,[1,0,0]);u.add(rb(25,11.5,.8,2,DARK,.3));put(u,rb(2,8,.6,.8,BLK,.1),10.5,0,.7);const y=txt('USB-C',2.4);put(u,y,0,0,.86);part('usbc',u,{zoom:7})}

/* ---------- control head, p. 15 and 16 ---------- */
const head=G(root);
{const g=head;g.add(solid([[127.4,-37,19.6,-22,22,5],[128.9,-38,20,-22.2,22.2,5],[133,-38,22.4,-22.3,22.3,4.5],[136,-38,24,-22.4,22.4,4],[137.6,-38,24.3,-22.4,22.4,4],[137.9,-38,-3,-22.4,22.4,5]],BODY,64,3));
 g.add(solid([[137.6,-38,-2.6,-22.4,22.4,7],[148,-38,-4.6,-22.5,22.5,7],[157.4,-38,-4.6,-22.6,22.6,7]],BODY,48,3));
 {const roof=[[-8,151],[-4,152.3],[21,159],[24.5,163],[-12,163]];put(g,pl(roof,44,BODY,1),0,0,-22)}
 /* pocket behind the front dial */
 put(g,rb(1,17,38,.3,BLK,.2),-4.2,147,-19);
 g.add(solid([[156.5,-38,20.4,-22.6,22.6,2.8],[159,-38,23,-23.4,23.4,2.6],[163.5,-36,25.9,-25.6,25.6,2.2],[167.2,-30,27.2,-27,27,2]],BODY,64,3));
 const m=dirG(g,0,167.1,0,[0,1,0]);m.add(cyl(27.2,29.7,MOT,{seg:96}));part('panm',m,{zoom:10,n:[-.5,-1,.1]});
 /* rear housing with the screen */
 put(g,rb(20.6,66,45,2.5,BODY,1.2),-31,163.7,-22.5);
 const P=dirG(g,-33.5,0,.4,[-1,0,0]);const c=[[-22.1,131],[-19.5,126.6],[-13,123],[-6,121.3],[0,121],[6,121.3],[13,123],[19.5,126.6],[22.1,131],[22.1,145],[22.1,160],[22.1,192],[19,196.6],[-19,196.6],[-22.4,192],[-22.6,165],[-24.4,150],[-24.6,142],[-23.4,134]];P.add(pl(c,8.3,BODY,1.6));
 /* touchscreen */
 const s=G(P,-1,178.2,8.2);put(s,rb(44,35.6,.9,6,BLK,.3));const d=k.screen(33.4*S,31.6*S,700,(c,w,h,st)=>RS5_UI.draw(c,w,h,st));put(s,d,0,0,1);part('screen',s,{zoom:8});
 /* joystick, M and the camera control button; z from the drawing on p. 15 */
 const j=G(P,-11,143,8.2);j.add(ring(12,7.8,1.2,DARK));j.add(cyl(7.8,.4,BLK));put(j,cyl(3.2,4,DARK));const h=G(j,0,0,3.4);h.add(cyl(5.9,1.6,MID,{top:5.4}));for(let i=-2;i<3;i++)for(let n=-2;n<3;n++)if(i*i+n*n<6)put(h,box(1.1,1.1,.8,KN),i*1.65,n*1.65,1.5);for(let i=0;i<4;i++){const a=i*Math.PI/2,t=rb(4,1.1,.5,.4,BLK,.1);t.rotation.z=a;put(h,t,-Math.sin(a)*4.8,Math.cos(a)*4.8,1.4)}part('joy',j,{zoom:7});
 const mk=(id,x,y,r)=>{const b=G(P,x,y,8.2);b.add(ring(r+1,r,.7,DARK));const c=G(b);c.add(cyl(r-.1,1.6,MID));part(id,c,{press:.03,zoom:7});return c};
 put(mk('mbtn',16.2,150.1,5.5),txt('M',4.2),0,0,1.7);{const c=mk('rec',11.3,134.8,5.6);put(c,cyl(1.5,.3,RED),0,0,1.6);put(c,ring(5.1,4.6,.2,LIGHT),0,0,1.5)}}
/* right side (+z): power button, mode switch, screw */
{const g=head;const pb=G(g,-26.3,154.5,0);put(pb,cyl(8.2,24.4,BODY),0,0,0);const r=G(pb,0,0,24.4);r.add(ring(4.4,3.7,.4,BLK));const b=G(r);b.add(cyl(3.7,1.1,MID));put(b,ring(1.7,1.4,.2,WHITE),0,0,1);put(b,box(1.1,1.2,.3,MID),0,1.5,1.1);put(b,box(.35,1.7,.2,WHITE),0,1.3,1.3);part('power',b,{press:.02,zoom:7});
 const slide=(p,h)=>{p.add(rb(7.3,h,.7,2.6,BLK,.2));const s=G(p,0,0,.5);s.add(rb(5.6,5.4,2.2,.8,MID,.4));for(const y of [-1.9,-1.1,1.1,1.9])put(s,box(4.6,.35,.3,BLK),0,y,2.2);put(s,box(3.8,.5,.3,WHITE),0,0,2.2);return p};
 const m=slide(G(g,-33.8,173,22.8),21);part('mode',m,{zoom:7});['PTF','PF','FPV'].forEach((t,i)=>{const x=txt(t,2);x.rotation.z=0;put(g,x,-27.4,180-i*7,22.62)});
 screw(g,-31.8,191.1,22.6,2.4,DARK);
 const l=slide(Lz(g,-33.5,176,-22.8),14.6);part('jmode',l,{zoom:7});screw(Lz(g,-31.8,191.6,-22.6),0,0,0,3.3,DARK);
 /* marks for joystick zoom (Q) and gimbal (arrows) next to the switch */
 {const n=Lz(g,-27,0,-22.62);put(n,ring(1.1,.8,.12,WHITE),0,180.5,0);const h=box(1.1,.35,.12,WHITE);h.rotation.z=-.8;put(n,h,1.1,179.3,0);for(const a of [0,90]){const e=box(3,.3,.12,WHITE);e.rotation.z=a*rad;put(n,e,0,171.5,0)}}
 /* NATO port and RSA/NATO port, octagons of p. 15 and 16 */
 const oct=[[4.7,12.8],[-4.7,12.8],[-10.4,6.6],[-10.4,-6.6],[-4.7,-12.8],[4.7,-12.8],[10.4,-6.6],[10.4,6.6]];
 for(const s of [1,-1]){const o=(s>0?Rz:Lz)(g,3.3,170.3,s*24),L=rb(15.4,17,3.4,2.6,BODY,.4);put(o,L,0,14.4,1);put(o,rb(12.6,8,.4,1.8,DARK,.1),0,18.2,4.3);put(o,rb(10.6,4.8,.3,.7,BLK,.1),0,18.6,4.6);
  const e=G(o);e.add(pl(oct.map(([x,y])=>[x*.86,y*.9]),6.5,BODY,.3));put(e,pl(oct,3.6,MID,.7),0,0,6.3);for(const y of [-10.1,10.1]){put(e,cyl(1.75,.3,MET),0,y,9.8);put(e,cyl(1.2,.32,BLK),0,y,9.82)}
  if(s>0){put(e,rb(13.4,13.4,.3,2.6,DARK,.1),0,0,9.8);put(e,rb(9.5,9.5,.3,1,BLK,.1),0,0,10);part('nato',e,{zoom:8})}
  else{put(e,rb(15.4,14.4,.3,1.6,BLK,.1),0,0,9.8);[[0,1],[-1,0,1,2],[-1,0,1,2]].forEach((r,j)=>r.forEach(i=>put(e,cyl(.95,.6,GOLD,{seg:20}),-(i-.5)*2.7,(1-j)*3.1,10)));put(e,txt('M4',2),5.2,8.9,9.95);part('rsa',e,{zoom:8})}}
 /* grip lever on the left side */
 const v=Lz(g,-19.9,148.8,-22.4);v.add(cyl(6.1,1.6,BODY));v.add(ring(4.6,3.6,3.4,DARK));const w=G(v);put(w,cyl(4,4.4,BODY),0,0,.6);const h=G(w);h.rotation.z=37*rad;put(h,rb(12,5.2,2.8,1.2,SIL,.6),9.8,0,2.2);for(let i=0;i<4;i++)put(h,box(.5,4,.3,LIGHT),11+i*1.3,0,5);const sb=G(v);put(sb,cyl(2.9,1.2,MET),0,0,5);part('safebtn',sb,{press:.02,zoom:7});part('gripl',w,{zoom:8});
 {const n=Lz(g,-10.5,141,-22.42);padlock(n,-2.6-1.5,2,false,2.8);padlock(n,10,-1.6,true,2.8);const a=arc(3,8.6,10,232,300,16);for(const [x,y] of a)put(n,cyl(.22,.12,WHITE,{seg:6}),x,y,0)}
 {const n=txt('FOCUS/ZOOM',1.9);put(g,n,5.6,131.4,22.44)}
 /* front dial with the red ring, axis leaning 15 degrees back */
 const D=dirG(g,9.6,140.8,0,[-.259,.966,0],[1,0,0]);D.add(knurl(13.4,9.6,72,KN,{w:.6,d:.8,gap:.4}));put(D,cyl(13.2,1.2,MID,{seg:72}),0,0,-1.2);put(D,cyl(13.5,1.1,MID,{seg:72}),0,0,9.7);put(D,cyl(13.7,1.1,RED,{seg:72}),0,0,10.8);put(D,cyl(13.4,1,MID,{seg:72}),0,0,11.9);part('dial',D,{zoom:8,n:[1,0,.35]});
 /* trigger */
 const t=G(g,0,0,-5.5);t.add(pl([[21.6,136.8],[24.8,136.6],[26.2,133.4],[28.2,128.2],[29,127.6],[30.2,125.2],[28.8,124],[26.4,124],[24.2,126.4]],11,MID,.7));{const e=dirG(t,27.3,131.4,5.5,[.93,.36,0]);e.add(rb(6,1.1,.3,.5,BLK,.1))}part('trig',t,{zoom:7,n:[1,0,.3]});put(g,rb(6,12,18,1.5,BODY,.6),20.6,131,-9);part('head',g,{zoom:12,n:[-1,.2,.5]})}

/* ---------- pan axis: ring, clamp, knob, lever, arm ---------- */
{const g=G(root);const r=dirG(g,0,197.6,0,[0,1,0]);r.add(cyl(26.9,4.9,MOT,{seg:96}));put(r,cyl(25.6,1.4,BLK),0,0,-1.1);put(r,cyl(25.4,1.2,BLK),0,0,4.6);{const n=Lz(g,0,199.9,-27.05);padlock(n,-4.7,0,false,3);padlock(n,5.6,0,true,3);arrow(n,.4,-.4,6)}{const n=txt('AUTO LOCK',1.7);put(g,n,0,199.9,27.05)}
 const c=G(root);c.add(solid([[202.6,-19,27,-26,26,3],[204,-19,27.4,-26.6,26.6,3],[214,-19,27.4,-26.6,26.6,3],[218.4,-18.6,26.8,-26,26,3.2],[220.4,-17.4,25,-24.6,24.6,3.6]],BODY,64,3));put(c,rb(32,1,42,3,MID,.3),3,220.6,-21);
 part('panc',c,{zoom:9,n:[.8,.3,.7]});
 const k1=dirG(root,27,210.6,-5.5,[1,0,0]);k1.add(cyl(4,2,DARK));put(k1,knurl(8.8,9.6,48,KN,{w:.7,d:.7}),0,0,1.7);put(k1,cyl(9,2.4,MID,{top:7.6}),0,0,11.3);put(k1,ring(4.6,3,.4,BLK),0,0,13.6);put(k1,cyl(2.6,.4,BLK),0,0,13.6);part('panknob',k1,{zoom:8});
 const l=Lz(root,-1,215.4,-26.4);put(l,cyl(4.3,3.6,DARK),0,0,0);l.children[0].rotation.x=0;put(l,rb(31,8,3.6,2.4,BODY,.8),-12.2,0,1.6);put(l,rb(19,4.4,.4,1.4,DARK,.1),-16,0,5.1);part('panlev',l,{zoom:8});
 /* pan lock: slider at the right rear */
 const s=G(root,-20.6,205.4,22);put(s,rb(12,3,4,1,BLK,.2),2,-4,0);put(s,rb(5,9.4,6.4,2,MID,.6),0,0,-1);for(let i=0;i<5;i++)put(s,box(1.2,.5,5.6,BLK),2,-2.6+i*1.5,2.3);part('panlock',s,{zoom:7,n:[0,0,1]});
 /* pan arm, 29 mm wide */
 const a=G(root);a.add((()=>{const p=pl([[8,203],[-57,202.8],[-62.6,203],[-68,204.8],[-73,209],[-77.5,215.4],[-91.6,237.6],[-96,242.6],[-101,245.8],[-106,247.7],[-120,251.7],[-125,262],[-104,276],[-93,264.6],[-70,225.6],[-67.4,221.6],[-63.4,219.4],[-59,218.8],[8,218.8]],29,BODY,1);put(a,p,0,0,-14.5);return p})());
 {const t=dirG(a,0,218.8,0,[0,1,0],[-1,0,0]);for(let i=0;i<13;i++){const L=i%5==0;for(const s of [-1,1])put(t,box(L?3:1.8,.3,.1,WHITE),s*(13.6-(L?1.5:.9)),23+i*2.5,.02)}for(let i=0;i<3;i++)put(t,txt(String(i),2.2),8.6,23+i*12.5,.05)}
 {const n=Lz(a,-52,210.6,-14.55);put(n,txt('RS5',6.4))}
 part('panarm',a,{zoom:11,n:[0,0,-1]});
 /* roll lock on the arm */
 const x=dirG(root,-89,250,-13.6,[0,0,-1]);x.rotateZ(-.86);x.add(rb(12,4.6,1,2,BLK,.2));put(x,cyl(3.5,3.6,MID),-2,0,.8);put(x,ring(2.4,1.6,.3,LIGHT),-2,0,4.3);part('rolllock',x,{zoom:7});
 {const n=Lz(root,-82,238,-14.56);n.rotation.set(0,Math.PI,0);const t=txt('AUTO LOCK',1.8);t.rotation.z=-1.02;n.add(t)}
 /* cover plate with four screws on the inner side of the arm */
 const c2=dirG(root,-91,247,0,[.86,-.5,0].map(v=>v),[.5,.86,0]);c2.rotateZ(0)}

/* ---------- roll axis. R: x = u along the axis, y = v, z = z; origin on the outer face of the roll motor ---------- */
const R=G(root,-134.6,271.4,0);R.rotation.z=Math.atan2(.505,.863);
{const m=dirG(R,0,0,0,[1,0,0]);put(m,cyl(25,24.4,MOT,{seg:96}),0,0,1.6);put(m,cyl(23.6,1.8,MOT,{top:25,seg:96}),0,0,0);const c=dirG(R,.2,0,0,[-1,0,0]);c.add(cyl(20.4,.7,CAP,{top:19.6,seg:80}));c.add(ring(21.4,20.6,.3,BLK));for(const a of [45,165,285]){const h=G(c,Math.cos(a*rad)*22.6,Math.sin(a*rad)*22.6,-.3);h.add(cyl(1.5,.5,BLK))}part('rollm',m,{zoom:11,n:[0,0,-1]});
 const g=G(R);const r=dirG(g,26,0,0,[1,0,0]);r.add(cyl(23.8,3.2,DARK,{seg:80}));
 g.add((()=>{const p=pl([[28.4,-23],[46,-23],[49.6,-19],[49.6,20],[46,24.6],[31,24.6],[28.4,21]],50,BODY,1.4);p.position.z=-25*S;return p})());
 {const e=dirG(g,49.7,0,-3,[1,0,0]);e.add(rb(33,37,.6,4,MID,.2))}
 {const n=Lz(g,33,-7,-25.1);n.rotation.z=0;const t=G(n);t.rotation.z=Math.PI/2;padlock(t,-5,0,false,3);padlock(t,5,0,true,3);arrow(t,0,-.2,5);screw(n,0,-10,0,2,DARK);screw(n,-12,14,0,2,DARK)}
 part('rollc',g,{zoom:9,n:[.4,0,-1]});
 const kn=Lz(R,40,.6,-25);kn.add(cyl(4,4,DARK));put(kn,knurl(8,9,44,KN,{w:.7,d:.7}),0,0,3.6);put(kn,cyl(8.2,2.8,MID,{top:7.2}),0,0,12.6);put(kn,ring(4.4,3,.4,BLK),0,0,15.3);put(kn,cyl(2.6,.4,BLK),0,0,15.3);part('rollknob',kn,{zoom:8});
 const l=dirG(R,41,24.6,8,[0,1,0],[1,0,0]);l.add(cyl(5.4,3,DARK));put(l,cyl(4.2,3,BODY),0,0,2.6);put(l,cyl(2,.3,MET),0,0,5.5);const h=G(l);h.rotation.z=0;put(h,rb(27,7.4,3,3,BODY,.8),13,0,3);put(h,rb(12,3.8,.3,1.4,DARK,.1),18,0,6);part('rolllev',l,{zoom:8});
 /* roll arm: across behind the camera, then along the right side */
 const a=G(R);const top=dirG(a,0,-15,0,[0,1,0],[0,0,-1]);/* local x = u, y = -z */
 {const z=v=>-v,out=[[30,-24],[42,-24],...arc(56,83,14,180,90,14),[150,97],[150,109.6],...arc(54,85.6,24,90,180,18)];const sh=out.map(([u,w])=>[u,z(w)]);const p=pl(sh,31,BODY,1.4);top.add(p)}
 /* widening towards the tilt motor */
 {const p=pl([[96,-15],[118,-14.4],[136,-12.4],[152,-15],[168,-15],[168,38],[150,34],[138,24],[120,17.6],[96,16]],12.2,BODY,1.2);put(a,p,0,0,97.4)}
 {const t=dirG(a,36,0,20,[1,0,0]);for(let i=0;i<9;i++)for(const s of [-1,1]){const L=i%4==0;put(t,box(.3,L?3:1.8,.1,WHITE),30-i*2.5-60+0,s*(12.4-(L?1.5:.9)),6.05)}}
 {const f=G(a,0,0,109.75);put(f,txt('RONIN',13),102,0,0);put(f,pl([[50,14.6],[82,14.6],[62,-14.6],[50,-14.6]],.12,LIGHT,0),0,0,-.06);put(f,txt('5',23,{color:'#303234'}),59,1,.12)}
 part('rollarm',a,{zoom:12,n:[.2,.1,1]})}

/* ---------- tilt axis ---------- */
{const g=G(root,8.8,369,0);put(g,cyl(26.3,30.4,MOT,{seg:96}),0,0,96.6);put(g,cyl(26.3,2,MOT,{top:24.6,seg:96}),0,0,127);const c=G(g,0,0,129);c.add(cyl(20.6,.4,BLK,{seg:80}));c.add(cyl(20,.9,CAP,{top:19.4,seg:80}));c.add(ring(16.6,16.2,1,MID));for(const a of [32,150,268]){const h=G(g,Math.cos(a*rad)*24.6,Math.sin(a*rad)*24.6,126.6);h.add(cyl(3,2.2,MOT));put(h,cyl(1.8,.3,BLK),0,0,2.2)}part('tiltm',g,{zoom:11});put(g,cyl(22,5,DARK,{seg:80}),0,0,92.4);
 /* tilt lock on the top edge of the roll arm */
 const l=dirG(root,-36.6,357,99,[-.505,.863,0],[.863,.505,0]);put(l,rb(4.6,12,1,2,BLK,.2),0,0,-1.4);put(l,cyl(3.4,3.4,MID),0,3,-1);put(l,ring(2.3,1.5,.3,LIGHT),0,3,2.3);{const t=txt('AUTO LOCK',1.7);t.rotation.z=Math.PI/2;put(l,t,0,-13,-.75)}part('tiltlock',l,{zoom:7});
 /* tilt arm: 30 x 17 mm profile with a cm ruler */
 const a=G(root);put(a,rb(30.4,129,17,1.6,BODY,.8),8.2,354.5,76);{const t=dirG(a,8.2,419,84.5,[0,1,0],[1,0,0]);t.add(rb(13,28,1.6,1.6,MID,.4));put(t,rb(7,11,.4,1,DARK,.1),0,0,1.5)}
 {const n=Lz(a,8.2,379,76);n.add(rb(23,54,.3,3,MID,.1))}
 {const f=dirG(a,23.45,0,84.5,[1,0,0]);for(let i=0;i<=16;i++){const L=i%5==0;put(f,box(L?3.2:1.9,.28,.1,WHITE),-6.6+(L?1.6:.95),361-i*2,.02)}for(let i=0;i<5;i++)if(i*10<34)put(f,txt(String(i),2.3),-1.2,361-i*10,.05);
  for(const [id,y,t] of [['mport',400,'POWER'],['cport',387.4,'CAMERA']]){const u=G(f,1,y,0);u.add(k.frame(5.4*S,10.6*S,.5*S,.7*S,2.5*S,DARK));put(u,rb(3.6,9,.1,1.7,BLK,0),0,0,.1);put(u,box(.7,6.2,.35,MET),0,0,.3);part(id,u,{zoom:7})}}
 part('tiltarm',a,{zoom:11,n:[1,0,-.3]});
 /* clamp at the lower end */
 const tc=G(root);put(tc,rb(26,27,23,2,BODY,.8),-2.8,303.5,72);put(tc,rb(15,27,23,2,BODY,.8),33,303.5,72);put(tc,rb(57,8,23,2,BODY,.8),12.4,294,72);put(tc,rb(57,27,4,2,BODY,.6),12.4,303.5,71.4);put(tc,rb(14,20,3,1,MID,.4),8,303,92);
 for(const [x,y] of [[-11.6,312.6],[36.4,312.6],[-11.6,294.6],[36.4,294.6]])screw(tc,x,y,95,2.3,DARK);screw(tc,6,301,95,1.8,MET);screw(tc,10,296.4,95,1.8,MET);part('tiltc',tc,{zoom:9});
 const h=dirG(root,40.6,309,83,[1,0,0]);h.add(rb(13,14,1.6,2,MID,.4));put(h,cyl(4.6,3.6,BODY),0,0,1.4);put(h,cyl(2.2,.3,MET),0,0,5);put(h,rb(6.6,29,2.8,2.6,BODY,.7),0,-13.6,1.8);put(h,rb(3.2,13,.3,1.2,DARK,.1),0,-17,4.6);part('tiltlev',h,{zoom:8});
 const n=dirG(root,8.3,290.4,82,[0,-1,0]);n.add(cyl(4,2,DARK));put(n,knurl(8.7,9,48,KN,{w:.7,d:.7}),0,0,1.6);put(n,cyl(8.9,1.4,MID,{top:8}),0,0,10.6);part('tiltknob',n,{zoom:8,n:[.5,0,.6]})}

/* ---------- camera plate arm, quick-release plates ---------- */
{const g=G(root);{const s=dirG(g,-17,0,0,[1,0,0]);/* local x = -z */s.add(pl([[-73,295.6],[-73,313],[-52,313],[-40,310.6],[-17,302.6],[14,299],[54,299],[54,295.6]].map(p=>p),57,BODY,.8))}
 put(g,rb(57,17.4,10,2,BODY,.8),11.5,304.3,-55);
 {const f=dirG(g,40.05,0,0,[1,0,0]);for(let i=0;i<8;i++){const L=i%2==0;put(f,box(.3,L?2.6:1.6,.1,WHITE),-57+i*2.5,298.2,.02)}padlock(f,47.5,304,true,3.4);const b=G(f,-14,301,0);b.add(rb(9,5.6,.6,2.6,BLK,.2));const bb=G(b);bb.add(rb(7.8,4.4,3,2.1,MID,.7));part('platebtn',bb,{press:.03,zoom:7})}
 part('platearm',g,{zoom:11,n:[.6,.7,0]});
 const kn=Lz(root,-11.7,305,-55);kn.add(cyl(3.4,2,DARK));put(kn,knurl(5.7,9,36,KN,{w:.6,d:.6}),0,0,1.5);put(kn,cyl(5.9,1.6,MID,{top:5}),0,0,10.5);part('tiltdknob',kn,{zoom:8});
 const l=Lz(root,14,306.4,-55.2);l.add(cyl(3.8,2.4,MID));const h=G(l);put(h,rb(31,6.4,2.8,2.8,SIL,.8),-13.4,0,1.8);put(h,rb(6,3,.3,1.2,LIGHT,.1),-22,0,4.6);part('lowlev',l,{zoom:8});{const n=Lz(root,14,299,-55.15);padlock(n,-7,0,false,3);padlock(n,5,0,true,3);arrow(n,-1.2,-.4,6)}
 /* lower quick-release plate, slides front to rear */
 const p=G(root),zc=-20;{const e=dirG(p,-53,0,zc,[1,0,0]);e.add(pl([[-24,299.6],[24,299.6],[24,303],[16.5,311.4],[-16.5,311.4],[-24,303]],113,MID,.5));}
 {const f=dirG(p,60.05,0,zc,[1,0,0]);for(const x of [-9,0,9]){put(f,cyl(2,.3,BLK),x,305,0)}put(f,txt('M4',2.6),-4.5,305,.05);put(f,txt('M4',2.6),4.5,305,.05)}
 {const s=G(p);const n=Lz(s,0,304.9,zc-22.35);n.rotation.set(-.73,Math.PI,0,'YXZ');for(let i=0;i<=40;i++){const L=i%4==0;put(n,box(.3,L?2.4:1.4,.1,WHITE),-56+i*2.5,.8,.12)}for(let i=0;i<=10;i++)put(n,txt(String(i),2),-56+i*10,-1.8,.14)}
 part('lowplate',p,{zoom:10,n:[1,.6,0]});
 /* camera plate: catch, side lever, 1/4 inch screw and lens guide */
 const b=G(root);put(b,rb(8,11,50,1.2,BODY,.6),-46,317,zc-25);put(b,rb(8,11,50,1.2,BODY,.6),-9,317,zc-25);put(b,rb(36,4,50,1,BODY,.5),-27.5,313.4,zc-25);
 const u=G(root);{const e=dirG(u,-45,0,zc,[1,0,0]);e.add(pl([[-20,315.6],[20,315.6],[20,319],[17,326],[-17,326],[-20,319]],38,MID,.5))}{const t=dirG(u,-27,326,zc,[0,1,0],[1,0,0]);t.add(rb(30,34,.5,2,RUB,.1));const c=G(t);c.add(cyl(7,1,MET));put(c,cyl(3.1,7,MET,{seg:24}),0,0,.8);for(let i=0;i<5;i++)put(c,ring(3.35,3,.35,MET),0,0,2+i*1.1);part('camscrew',c,{zoom:8,n:[0,0,1]})}
 {const e=G(u);put(e,rb(34,2.4,9,1,BODY,.4),4,324,zc-4.5);put(e,rb(3,9,22,1,BODY,.5),20.5,327.4,zc-11);part('guide',e,{zoom:8,n:[1,.6,0]})}
 part('upplate',u,{zoom:9,n:[0,1,0]});
 const w=Lz(root,-40,320.6,zc-25.4);w.add(cyl(3.6,2.4,DARK));put(w,rb(20,5,2.8,2,BODY,.7),7,0,1.8);part('uplev',w,{zoom:8});part('qrbase',b,{zoom:9,n:[-1,.5,0]});
}

/* ---------- tripod, extra ---------- */
{const g=G(root);const h=dirG(g,0,0,0,[0,-1,0]);h.add(cyl(17,9,BODY));put(h,cyl(17,19,BODY,{top:13}),0,0,9);
 for(let i=0;i<3;i++){const a=(i*120+90)*rad,l=dirG(g,Math.sin(a)*11,-14,Math.cos(a)*11,[Math.sin(a)*.88,-.47,Math.cos(a)*.88]);l.add(solid([[0,-8,8,-4.6,4.6,3],[10,-8,8,-4.6,4.6,3],[70,-7,7,-4,4,3],[128,-6.4,6.4,-3.6,3.6,3]].map(r=>r),BODY,28,4));l.children[0].rotation.x=Math.PI/2;put(l,rb(12,8,9,2,RUB,1),0,0,127)}
 part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
/* ---------- Enhanced Intelligent Tracking Module, extra: 17.5 x 36.3 x 38.2 mm ---------- */
{const E=G(root);base=E;const g=G(E,8,0,84.5);put(g,rb(28,4,15,1,DARK,.4),0,422,-7.5);{const f=dirG(g,14,428,0,[1,0,0]);f.add(rb(10,10,1.6,1.4,LIGHT,.4))}
 put(g,rb(38.2,36.3,17.5,2.4,BODY,1),-3,442,-8.75);const f=dirG(g,16.1,450,0,[1,0,0]);const r=G(f);r.add(ring(8.5,6.4,.9,GRN));part('ringled',r,{zoom:7});const L=G(f);L.add(cyl(6.4,.6,DARK));put(L,ring(4.6,3.4,.8,MID),0,0,.4);put(L,cyl(3.4,.7,LENS),0,0,.4);part('modcam',L,{zoom:7});
 part('module',g,{zoom:9,n:[1,0,.4]});k.extra('module',E);base=root}
return {root}};
