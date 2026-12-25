/* DJI RS 4 and RS 4 Pro, 3D model (the same file is in dji-rs-4 and dji-rs-4-pro). Scale: 0.025 units per mm. x = forward (lens side), y = up with
 0 = the underside of the battery grip, z = the right side of the camera (the tilt motor). The pan axis is x = 0, z = 0.
 RS 4: measured from the square-on drawings in the manual, rear p. 16 and left side p. 17. At the scale of the 370 mm height, the width of the drawing is
 191.5 mm, as in the specifications. The head has the same side view as the RS 5. RS 4 Pro: p. 7 and DJI's photos, at the ruler on the arms. */
const RS4=(k,pro)=>{
const T=k.T,S=.025,V=(x,y,z)=>new T.Vector3(x,y,z),rad=Math.PI/180;
const env=.5,q=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o});
const BODY=q('#303234',.6),MOT=q('#36393b',.42,{metalness:.25}),CAP=q('#2b2d2f',.35,{metalness:.25}),DARK=q('#1d1e20',.7),MID=q('#292b2d',.65),RUB=q('#26282a',.95),BLK=q('#0b0b0c',.85),KN=q('#1b1c1d',.75),MET=k.mat('#9da3a6',{metalness:.75,roughness:.35}),SIL=k.mat('#c9ced1',{metalness:.45,roughness:.35}),GOLD=k.mat('#c9a040',{metalness:.7,roughness:.35}),RED=k.mat('#b3121c',{roughness:.45}),MET2=k.mat('#6d7275',{metalness:.6,roughness:.4}),LENS=q('#101a1c',.12,{metalness:.2}),LIGHT=q('#8b9093',.5),INK='#d3d7d9',WHITE=k.mat('#e6e9ea',{roughness:.4}),GRN=k.mat('#36d070',{roughness:.4,emissive:'#17a048',emissiveIntensity:.7});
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
/* carbon weave */
const CARB=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%4<2?'#2b2e30':'#191b1c';g.fillRect(x*16,y*16,16,16)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;return new T.MeshStandardMaterial({map:t,roughness:.38,metalness:.25,envMapIntensity:.6})})();
/* rounded tube along a path; size = [height, width]. The path lies in the x-y plane (tube) or in the x-z plane (tubeZ) */
const sweep=(P,sz,flat)=>{const L=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=i==0?2:6;for(let j=0;j<n;j++){const t=j/n;L.push([0,1].map(x=>.5*(2*b[x]+(c[x]-a[x])*t+(2*a[x]-5*b[x]+4*c[x]-d[x])*t*t+(3*b[x]-a[x]-3*c[x]+d[x])*t**3)))}}L.push(P.at(-1));
 const N=40,v=[],uv=[],ix=[];let len=0;L.forEach((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l;if(i)len+=Math.hypot(p[0]-L[i-1][0],p[1]-L[i-1][1]);for(let j=0;j<=N;j++){const t=j/N*2*Math.PI,q=pw(Math.cos(t),6)*sz[flat?1:0]/2,w=pw(Math.sin(t),6)*sz[flat?0:1]/2;const x=p[0]+nx*q,y=p[1]+ny*q;v.push(...(flat?[x,w,y]:[x,y,w]).map(e=>e*S));uv.push(len/9,j/N*12)}});
 for(let i=0;i<L.length-1;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const m=CARB.clone();m.side=T.DoubleSide;m.shadowSide=T.FrontSide;return k.mesh(g,m)};
const tube=(P,sz)=>sweep(P,sz,false),tubeZ=(P,sz)=>sweep(P,sz,true);
const root=G(k.scene,0,-200,0);base=root;
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};

const H=pro?128.7:107.8,GZ=pro?17.6:16.6;
/* ---------- battery grip ---------- */
{const g=G(root);const q0=(a,b)=>a.map(([y,x0,x1])=>[y,x0,x1,-GZ,GZ,4]);
 g.add(solid(q0([[20.3,-35.2,16.7],[23,-35.2,15.8],[29,-35.1,12.2],[35.3,-35.1,11],[H-58,-35.1,10.9],[H-15,-35.1,10.9],[H-9.7,-36,12.6],[H-6.3,-36.4,16.2],[H-2.7,-37.4,18],[H+.2,-38,18.9]]),RUB));
 for(const s of [-1,1]){put(g,rb(9.7,H-23,1,.5,BODY,.2),-11,(H-23)/2+20.4,s>0?GZ-.8:-GZ-.2)}
 if(pro){const n=Lz(g,-26.5,52,-GZ-.05);const t=txt('RONIN',6);t.rotation.z=-Math.PI/2;n.add(t)}
 part('grip',g,{zoom:15,n:[1,0,.4]});
 const b=G(root);b.add(solid([[0,-34.8,16.2,-GZ+.6,GZ-.6,4],[2,-35.4,16.9,-GZ-.1,GZ+.1,4],[10,-35.4,16.9,-GZ-.1,GZ+.1,4],[19.9,-35.4,16.9,-GZ-.1,GZ+.1,4]],BODY));
 {const u=dirG(b,0,0,0,[0,-1,0]);u.add(ring(8,3.4,.4,MET));u.add(cyl(3.3,.3,BLK))}
 const l=Lz(b,-14.2,12.1,-GZ);for(let i=0;i<4;i++)put(l,rb(2.2,4,.35,1,GRN,.1),-5.2+i*3.47,0,.05);part('leds',l,{zoom:7});
 const c=Lz(b,-1.7,12.4,-GZ);c.add(rb(8.6,8.5,.5,1.6,BLK,.1));const cc=G(c);put(cc,rb(7.2,7.1,1.1,1.3,MID,.3));part('batbtn',cc,{press:.02,zoom:7});
 const u=dirG(b,16.6,12.2,0,[1,0,0]);u.add(rb(21,11.8,.8,2,DARK,.3));put(u,rb(2,8,.6,.8,BLK,.1),8.6,0,.7);put(u,txt('USB-C',2.4),-1,0,.86);part('usbc',u,{zoom:7})}

/* ---------- control head: rear p. 16, left side p. 17 ---------- */
const head=G(root,0,H-128.7,0);
{const g=head;g.add(solid([[127.4,-37,19.6,-19.9,19.9,5],[128.9,-38,20,-20.1,20.1,5],[133,-38,22.4,-20.2,20.2,4.5],[136,-38,24,-20.3,20.3,4],[137.6,-38,24.3,-20.3,20.3,4],[137.9,-38,-3,-20.3,20.3,5]],BODY,64,3));
 g.add(solid([[137.6,-38,-2.6,-20.3,20.3,7],[148,-38,-4.6,-20.4,20.4,7],[157.4,-38,-4.6,-20.5,20.5,7]],BODY,48,3));
 {const roof=[[-8,151],[-4,152.3],[21,159],[24.5,163],[-12,163]];put(g,pl(roof,40,BODY,1),0,0,-20)}
 /* pocket behind the front dial */
 put(g,rb(1,17,35,.3,BLK,.2),-4.2,147,-17.5);
 g.add(solid([[156.5,-38,20.4,-20.5,20.5,2.8],[159,-38,23,-21.2,21.2,2.6],[163.5,-36,25.9,-24.6,24.6,2.2],[167.2,-30,27.2,-26.2,26.2,2]],BODY,64,3));
 const m=dirG(g,0,167.1,0,[0,1,0]);m.add(cyl(27.2,29.7,MOT,{seg:96}));part('panm',m,{zoom:10,n:[-.5,-1,.1]});
 /* rear housing with the screen */
 put(g,rb(20.6,66,40.8,2.5,BODY,1.2),-31,163.7,-20.4);
 const P=dirG(g,-33.5,0,.4,[-1,0,0]);const c=[[-19.6,131],[-16.6,127.4],[-12,122.8],[-8,120.9],[0,120.3],[8,120.9],[12,122.8],[16.6,127.4],[19.2,131],[19.6,142],[20.4,152],[20.6,192],[16,196.8],[-16,196.8],[-20.6,192],[-20.4,152],[-21.2,143],[-20.6,136]];P.add(pl(c,8.3,BODY,1.6));
 /* touchscreen */
 const s=G(P,-.3,176,8.2);put(s,rb(37,37,.9,4.4,BLK,.3));const d=k.screen(32.8*S,31.1*S,700,(c,w,h,st)=>RS4_UI.draw(c,w,h,st));put(s,d,0,.9,1);part('screen',s,{zoom:8});
 /* joystick, M and the camera control button; z from the drawing on p. 15 */
 const j=G(P,-10.5,141.9,8.2);j.add(ring(11.5,7.6,1.2,DARK));for(let i=0;i<4;i++){const a=i*Math.PI/2,t=box(.4,1.8,.3,LIGHT);t.rotation.z=a;put(j,t,-Math.sin(a)*10.4,Math.cos(a)*10.4,1.2)};j.add(cyl(7.8,.4,BLK));put(j,cyl(3.2,4,DARK));const h=G(j,0,0,3.4);h.add(cyl(5.9,1.6,MID,{top:5.4}));for(let i=-2;i<3;i++)for(let n=-2;n<3;n++)if(i*i+n*n<6)put(h,box(1.1,1.1,.8,KN),i*1.65,n*1.65,1.5);for(let i=0;i<4;i++){const a=i*Math.PI/2,t=rb(4,1.1,.5,.4,BLK,.1);t.rotation.z=a;put(h,t,-Math.sin(a)*4.8,Math.cos(a)*4.8,1.4)}part('joy',j,{zoom:7});
 const mk=(id,x,y,r)=>{const b=G(P,x,y,8.2);b.add(ring(r+1.6,r,.7,DARK));const c=G(b);c.add(cyl(r-.1,1.6,MID));part(id,c,{press:.03,zoom:7});return c};
 put(mk('mbtn',11.7,149.7,4.8),txt('M',3.8),0,0,1.7);{const c=mk('rec',10,134.9,4.6);put(c,cyl(1.5,.3,RED),0,0,1.6);put(c,ring(4.3,3.9,.2,LIGHT),0,0,1.5)}}
/* right side (+z): power button, mode switch, screw */
{const g=head;const pb=G(g,-26.3,154.5,0);put(pb,cyl(8.2,22.3,BODY),0,0,0);const r=G(pb,0,0,22.3);r.add(ring(4.4,3.7,.4,BLK));const b=G(r);b.add(cyl(3.7,1.1,MID));put(b,ring(1.7,1.4,.2,WHITE),0,0,1);put(b,box(1.1,1.2,.3,MID),0,1.5,1.1);put(b,box(.35,1.7,.2,WHITE),0,1.3,1.3);part('power',b,{press:.02,zoom:7});
 const slide=(p,h)=>{p.add(rb(7.3,h,.7,2.6,BLK,.2));const s=G(p,0,0,.5);s.add(rb(5.6,5.4,2.2,.8,MID,.4));for(const y of [-1.9,-1.1,1.1,1.9])put(s,box(4.6,.35,.3,BLK),0,y,2.2);put(s,box(3.8,.5,.3,WHITE),0,0,2.2);return p};
 const m=slide(G(g,-33.8,173,20.70),21);part('mode',m,{zoom:7});['PTF','PF','FPV'].forEach((t,i)=>{const x=txt(t,2);x.rotation.z=0;put(g,x,-27.4,180-i*7,20.52)});
 screw(g,-31.8,191.1,20.50,2.4,DARK);
 const l=slide(Lz(g,-33.5,176,-20.70),14.6);part('jmode',l,{zoom:7});screw(Lz(g,-31.8,191.6,-20.50),0,0,0,3.3,DARK);
 /* marks for joystick zoom (Q) and gimbal (arrows) next to the switch */
 {const n=Lz(g,-27,0,-20.52);put(n,ring(1.1,.8,.12,WHITE),0,180.5,0);const h=box(1.1,.35,.12,WHITE);h.rotation.z=-.8;put(n,h,1.1,179.3,0);for(const a of [0,90]){const e=box(3,.3,.12,WHITE);e.rotation.z=a*rad;put(n,e,0,171.5,0)}}
 /* NATO port and RSA/NATO port, octagons of p. 15 and 16 */
 const oct=[[4.7,12.8],[-4.7,12.8],[-10.4,6.6],[-10.4,-6.6],[-4.7,-12.8],[4.7,-12.8],[10.4,-6.6],[10.4,6.6]];
 for(const s of [1,-1]){const o=(s>0?Rz:Lz)(g,3,170.8,s*24);if(!pro){const L=rb(15.4,17,3.4,2.6,BODY,.4);put(o,L,0,14.4,1);put(o,rb(12.6,8,.4,1.8,DARK,.1),0,18.2,4.3)}
  const pins=pro||s<0,e=G(o);e.add(pl(oct.map(([x,y])=>[x*.86,y*.9]),6.5,BODY,.3));put(e,pl(oct,3.6,MID,.7),0,0,6.3);for(const y of [-10.3,10.3]){put(e,cyl(2.2,.3,MET),0,y,9.8);put(e,cyl(1.5,.32,BLK),0,y,9.82)}
  put(e,rb(15.4,14.6,.3,1.6,DARK,.1),0,0,9.8);if(pins){put(e,rb(11.8,6.6,.3,.8,BLK,.1),0,0,10);for(const y of [-1.35,1.35])for(let i=0;i<4;i++)put(e,cyl(.95,.6,GOLD,{seg:20}),(i-1.5)*2.5,y,10.1);put(e,txt('M4',1.9),0,5.2,10.15);{const t=txt('M4',1.9);t.rotation.z=Math.PI;put(e,t,0,-5.2,10.15)}put(e,rb(2.6,5.6,1,.6,MID,.2),s>0?9.4:9.4,0,9.4)}else put(e,rb(9.5,9.5,.3,1,BLK,.1),0,0,10);part(s>0?'nato':'rsa',e,{zoom:8})}
 /* grip lever on the left side */
 const v=Lz(g,-19.9,148.8,-20.30);v.add(cyl(6.1,1.6,BODY));v.add(ring(4.6,3.6,3.4,DARK));const w=G(v);put(w,cyl(4,4.4,BODY),0,0,.6);const h=G(w);h.rotation.z=37*rad;put(h,rb(12,5.2,2.8,1.2,SIL,.6),9.8,0,2.2);for(let i=0;i<4;i++)put(h,box(.5,4,.3,LIGHT),11+i*1.3,0,5);const sb=G(v);put(sb,cyl(2.9,1.2,MET),0,0,5);part('safebtn',sb,{press:.02,zoom:7});part('gripl',w,{zoom:8});
 {const n=Lz(g,-10.5,141,-20.32);padlock(n,-2.6-1.5,2,false,2.8);padlock(n,10,-1.6,true,2.8);const a=arc(3,8.6,10,232,300,16);for(const [x,y] of a)put(n,cyl(.22,.12,WHITE,{seg:6}),x,y,0)}
 {const n=txt('FOCUS/ZOOM',1.9);put(g,n,5.6,131.4,20.34)}
 /* front dial with the red ring, axis leaning 15 degrees back */
 const D=dirG(g,9.6,140.8,0,[-.259,.966,0],[1,0,0]);D.add(knurl(13.4,9.6,72,KN,{w:.6,d:.8,gap:.4}));put(D,cyl(13.2,1.2,MID,{seg:72}),0,0,-1.2);put(D,cyl(13.5,1.1,MID,{seg:72}),0,0,9.7);put(D,cyl(13.7,1.1,RED,{seg:72}),0,0,10.8);put(D,cyl(13.4,1,MID,{seg:72}),0,0,11.9);part('dial',D,{zoom:8,n:[1,0,.35]});
 /* trigger */
 const t=G(g,0,0,-5.5);t.add(pl([[21.6,136.8],[24.8,136.6],[26.2,133.4],[28.2,128.2],[29,127.6],[30.2,125.2],[28.8,124],[26.4,124],[24.2,126.4]],11,MID,.7));{const e=dirG(t,27.3,131.4,5.5,[.93,.36,0]);e.add(rb(6,1.1,.3,.5,BLK,.1))}part('trig',t,{zoom:7,n:[1,0,.3]});put(g,rb(6,12,18,1.5,BODY,.6),20.6,131,-9);part('head',g,{zoom:12,n:[-1,.2,.5]})}


/* clamp plate of the RS 4 Pro with its two windows */
const win=w=>{const sh=k.shape(w.map(q=>[q[0]*S,q[1]*S]));for(const h of [[[-15,-9.4],[-8.4,8.6],[-6,8.6],[.4,-9.4]],[[-1,8.6],[14.6,8.6],[8.4,-9.4],[6,-9.4]]]){const p=new T.Path;h.forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*S,y*S));p.closePath();sh.holes.push(p)}return sh};
/* ---------- pan axis ---------- */
const up=G(root,0,pro?20.9:0,0); /* heights below are those of the RS 4 */
{const r=dirG(up,0,176.7,0,[0,1,0]);r.add(cyl(26.9,4.6,MOT,{seg:96}));put(r,cyl(25.6,1.4,BLK),0,0,-1.1);put(r,cyl(24,2.4,BLK),0,0,4.2);{const n=Lz(up,3.5,179,-27);padlock(n,-4.7,0,false,3);padlock(n,5.6,0,true,3);arrow(n,.4,-.4,6)}put(up,txt('AUTO LOCK',1.7),0,179,27);
 const s=G(up,-20.6,184.9,20.6);put(s,rb(12,3,4,1,BLK,.2),2,-4.4,0);put(s,rb(5,11,6,2,MID,.6),0,.4,-2.4);for(let i=0;i<5;i++)put(s,box(1.2,.5,5.2,BLK),2.1,-2.4+i*1.6,.7);part('panlock',s,{zoom:7,n:[0,0,1]});
 const ruler=(t,n0,sgn,w)=>{};
 const c=G(up),a=G(up);
 if(!pro){/* RS 4: clamp around a flat arm, rounded front end */
  c.add(solid([[181.6,-19,23.6,-24.6,24.6,4],[183,-19.6,24,-25.4,25.4,4],[190,-19.4,24,-25,25,4],[192.8,-19,23.4,-24.4,24.4,4]],BODY,64,3));for(const s of [-1,1])put(c,rb(30,5,9,1.6,BODY,.6),4,193.6,s>0?12.6:-21.4);part('panc',c,{zoom:9,n:[.8,.4,-.5]});
  put(a,solid([[181.7,23.6,33,-22,22,3.4],[184,23.6,33.6,-22.6,22.6,3.4],[191,23.6,33.4,-22.4,22.4,3.4],[196.2,23.6,29.6,-19,19,3.4]],BODY,48,3));
  const p=pl([[26,181.6],[-56,181.6],[-60.6,182],[-65,184.2],[-69,188],[-78,200.6],[-88.4,215.4],[-91.6,219.6],[-96,222.8],[-100.4,224.7],[-107,226],[-114,228],[-112,238],[-98,248],[-86.6,240.4],[-57.6,201.2],[-55,198.2],[-51,196.9],[24.6,196.9],[26,195.6]],27,BODY,1);put(a,p,0,0,-13.5);
  const t=dirG(a,0,196.9,0,[0,1,0],[-1,0,0]);for(let i=0;i<26;i++)for(const s of [-1,1])put(t,cyl(.32,.1,WHITE,{seg:8}),s*11.4,-12+i*2.5,.02);for(let i=0;i<7;i++)for(const s of [-1,1])put(t,box(2.2,.3,.1,WHITE),s*10.6,-12+i*10,.03)
  const n=Lz(a,-52.4,188,-13.6);put(n,txt('RS4',6.4))
  const e=G(a,0,0,-13.6);put(e,pl([[-61.7,193],[-73,208.2],[-73,199.7],[-69.2,193]],.12,RED,0));put(e,pl([[-60.8,192],[-68.6,191.6],[-65,187.8],[-60.8,185]],.12,RED,0));
  const l=Lz(up,2.6,194.6,-23.6);put(l,cyl(4,4.4,BODY),0,-2,-1.4);put(l,rb(29,10.6,3.2,2.4,SIL,.8),12.4,0,.2);put(l,rb(13.4,7,.4,1.8,LIGHT,.1),17.4,0,3.2);part('panlev',l,{zoom:8})
 }else{/* RS 4 Pro: open clamp with triangles around a carbon tube of 23 x 33 mm */
  c.add(solid([[181.6,-19.6,25,-25.6,25.6,3],[184.6,-19.6,25,-25.6,25.6,3],[186.2,-19,24.4,-25,25,3]],BODY,64,3));
  put(c,rb(41,20,3.4,2,BODY,.8),1,193,-20.6);{const w=dirG(c,1,0,0,[-1,0,0],[0,1,0]);w.add(pl([[17.2,184],[24.8,184],[25,203],[22,209],[14,213.4],[-1,215],[-1,212.6],[13,210.4],[17.2,206]],41,BODY,.8));w.position.x=21.5*S}
  {const w=dirG(c,1,208,-11.4,[0,.842,-.54],[0,.54,.842]);w.add(k.ext(win([[-20.4,-12.6],[20.4,-12.6],[20.4,12.6],[-20.4,12.6]]),1.8*S,BODY,.4*S))}
  part('panc',c,{zoom:9,n:[.8,.6,.5]});
  a.add(tube([[42,196.6],[-40,196.6],[-64,196.6]].concat(Array.from({length:8},(_,i)=>{const t=i/7*.916;return [-69.4-14*Math.sin(t),210.6-14*Math.cos(t)]}),[[-84,207.4],[-106.3,236],[-113,244]]),[23.8,33]));{const e=dirG(a,42,196.6,0,[1,0,0]);e.add(rb(33.2,24,3.6,6.5,MET2,.8));put(e,txt('RS4',7),0,0,3.7)}
  const q=(x,y)=>[7-(x-238)/2.886,372.55-y/2.886]; /* points read in DJI's left side photo, 2.886 px per mm */
  put(a,pl([q(530,394),q(556,372),q(640,300),q(690,405),q(660,427),q(625,427),q(602,419),q(572,432)],30,BODY,1.6),0,0,-15);
  for(const m of [1,-1]){const t=dirG(a,0,207.75,m*13.7,[0,.93,m*.368],[0,-.368*m,.93]);for(let i=0;i<=28;i++){const L=i%4==0;put(t,box(.3,L?2.4:1.4,.1,WHITE),-35+i*2.5,m*-(L?0:.5),.05)}for(let i=0;i<=7;i++)put(t,txt(String(i),2.3),-35+i*10,m*2.7,.05)}
  const n=Lz(a,q(425,0)[0],q(0,531)[1],-16.55);put(n,txt('RS4',4.9),6,0,0);put(n,txt('PRO',3.1),16.8,-.8,0);const e=G(a,0,0,-16.55);put(e,pl([q(496,505),q(537,473),q(537,486),q(522,519),q(496,519)],.14,RED,0));put(e,pl([q(495,521),q(520,521),q(495,535)],.14,RED,0));
  const l=Lz(up,-1,195.8,-25.6);put(l,cyl(4.6,5,BODY),0,0,-3);put(l,cyl(4.8,3.4,SIL),0,0,1);put(l,rb(26,6.6,3,2.4,SIL,.8),-13,-1.2,1.2);put(l,cyl(2,.3,MET),0,0,4.3);part('panlev',l,{zoom:8})}
 part('panarm',a,{zoom:11,n:[0,0,-1]});
 const x=dirG(up,pro?-105.3:-82.9,pro?226.4:229.6,pro?-16.4:-13.4,[0,0,-1]);x.rotateZ(-.95);x.add(rb(12,4.8,1,2.2,BLK,.2));put(x,cyl(4,3.6,MID),pro?2:2,0,.8);put(x,ring(2.6,1.6,.3,LIGHT),2,0,4.3);put(x,ring(3.4,3,.3,DARK),2,0,4.3);part('rolllock',x,{zoom:7});
 {const n=Lz(up,pro?-97.8:-79,pro?208:212.6,pro?-16.66:-13.56);const t=txt('AUTO LOCK',1.8);t.rotation.z=.95;n.add(t);const g=G(n);g.rotation.z=.95;padlock(g,8.4,0,true,2.8);padlock(g,17,0,false,2.8)}}
/* ---------- roll axis: x = u along the axis, y = v, z = z; origin on the outer face of the roll motor ---------- */
const R=G(up,pro?-155:-126.4,pro?249.5:246,0);R.rotation.z=Math.atan2(.567,.823);const RM=pro?28:27;
{const m=dirG(R,0,0,0,[1,0,0]);put(m,cyl(RM,21.4,MOT,{seg:96}),0,0,8);put(m,cyl(pro?24:20.4,8,MOT,{top:RM,seg:96}),0,0,0);const c=dirG(R,.1,0,0,[-1,0,0]);c.add(ring(pro?21:19,pro?19:17.4,.4,DARK));c.add(cyl(pro?18.6:15.6,.5,CAP,{seg:80}));if(!pro)for(const a of [90]){const e=G(m,0,0,0)}
 {const e=dirG(R,18,-8,-RM+.6,[0,0,-1]);put(e,rb(17,7,.8,3.4,DARK,.3),0,0,-.4)}part('rollm',m,{zoom:11,n:[0,0,-1]});
 const g=G(R);const u0=pro?32:29.6,u1=46.8;const r=dirG(g,27.6,0,0,[1,0,0]);r.add(cyl(RM-1.2,pro?4.6:2.4,DARK,{seg:80}));
 if(!pro){g.add((()=>{const p=pl([[u0,-RM+1],[u0+3.4,-RM+1],[u0+4,-RM+6],[u1,-RM+6.6],[u1,-11],[u1-3,-11],[u1-3,11],[u1,12],[u1-4,16],[u0+2,22.6],[u0,22.6]],44,BODY,1);p.position.z=-22*S;return p})());
 for(const s of [-1,1])put(g,rb(16,19,3,3,BODY,1),u0+9,-1,s>0?20.6:-23.6);{const n=Lz(g,u0+3,-RM+3,-22-.02);screw(n,0,0,0,1.7,DARK)}}
 else{/* open clamp with windows, DJI photo of the front of the roll axis */
  const w=dirG(g,u0,0,0,[1,0,0]);/* local x = -z, y = v */
  w.add(pl(Array.from({length:49},(_,i)=>{const t=-2.62+i/48*2.1;return [Math.cos(t)*26,Math.sin(t)*26]}).concat([[22.5,-15],[-22.5,-15]]),22.6,BODY,.8));put(w,rb(40,4,22,1.4,BODY,.6),0,18.8,0);
put(w,k.ext(win([[-20,-13],[20,-13],[20,15],[15.4,20],[-15.4,20],[-20,15]]),2.6*S,BODY,.4*S),0,1.6,20.4);
  for(const m of [-1,1]){const h=G(w,m*24,-16.5,8);h.add(rb(6,6,8,2.4,BODY,.8));put(h,cyl(1.9,.4,MET),0,0,7.9);put(w,rb(3,29,21,1,BODY,.5),m*19.6,3,0)}}
 part('rollc',g,{zoom:9,n:[.4,.2,-1]});
 const l=dirG(R,u0+10,17,-1,[0,1,0],[1,0,0]);l.add(cyl(4.8,5,BODY));put(l,cyl(4.6,2.6,SIL),0,0,4.2);put(l,cyl(2,.3,MET),0,0,6.8);const h=G(l,0,0,5.4);h.rotation.y=-.42;put(h,rb(25,8,2.8,2.6,SIL,.8),13,0,-1.4);put(h,rb(11,4.6,.4,1.6,LIGHT,.1),18,0,1.2);part('rolllev',l,{zoom:8,n:[0,0,1]});
 /* roll arm: across behind the camera, a slanted bend, then along the right side to the tilt motor */
 const a=G(R),top=dirG(a,0,pro?-16.5:-14,0,[0,1,0],[0,0,-1]);/* local x = u, y = -z */
 const LB=t=>{const c=G(top);c.add(t);return t},CB=CARB.clone();CB.map=CARB.map.clone();CB.map.repeat.set(3,3);CB.map.needsUpdate=true;CB.roughness=.55;CB.envMapIntensity=.35;
 if(!pro){const out=[[32.7,-37],[36,-39.4],[44.3,-39.4],[44.3,58],[46,62],[82,86],[87,87.4],[150,87.4],[150,100.6],[90,100.6],[85,99],[37,72],[33.6,68],[32.7,64]];top.add(pl(out.map(([u,w])=>[u,-w]),26,BODY,1.2));
  /* red and the name run over the bend: rear p. 16 and DJI's photos */
  const o=dirG(a,61,-1,85.6,[-.49,0,.872]);put(o,pl([[-27,-12.2],[-27,12.4],[13,12.4]],.12,RED,0),0,0,.72);put(o,txt('RO',17.5),13.5,-.6,.86);
  const f=G(a,0,0,100.66);put(f,txt('NIN',17.5),107.5,-1.6,.05);
  {const t=dirG(a,0,12.1,0,[0,1,0],[0,0,-1]);t.add(pl([[40,-73],[85.4,-98.4],[90.6,-100],[112,-100],[88,-95.6],[62,-80]],.12,RED,0))}
  {const t=dirG(a,44.36,0,0,[1,0,0]);for(let i=0;i<20;i++)for(const s of [-1,1])put(t,cyl(.34,.1,WHITE,{seg:8}),30-i*3.4,s*8.6,.02)}}
 else{const out=[[34,-52],[50,-52],[50,56],[50.6,59.5],[52,62.6],[54.6,65.6],[81.6,87],[84.4,89],[88,90.5],[92,91],[162,91],[162,107],[92,107],[88,106.6],[84,105],[81,103],[40,75],[37,72],[35,68.6],[34,64]];top.add(pl(out.map(([u,w])=>[u,-w]),33,CB,5));
  {const e=dirG(a,42,0,-52,[0,0,-1]);e.add(rb(16.4,33.2,3.6,6,MET2,.8))}
  const o=dirG(a,62,0,90,[-.563,0,.826]);put(o,pl([[-25,-15],[-25,15],[1,15],[-3,-15]],.14,RED,0),0,0,.05);put(o,txt('R',19.5),17,0,.1);
  const f=G(a,0,0,107.05);put(f,txt('ONIN',19.5),117.4,0,.05);
  {const t=dirG(a,50.05,0,0,[1,0,0]);for(let i=0;i<=32;i++)for(const s of [-1,1]){const L=i%4==0;put(t,box(.3,L?2.6:1.6,.1,WHITE),50-i*2.5,s*(13-(L?1.3:.8)),.02)}for(let i=0;i<=8;i++)put(t,txt(String(i),2.4),50-i*10,8.4,.04)}}
 /* neck: widens from the arm to the round motor housing */
 {const cu=pro?207:171,r=pro?28:26.4,z0=pro?91:87.4,w=pro?16:13.2,h1=pro?16.5:12,h0=pro?-16.5:-14,q=[],s0=cu-(pro?54:42);
  for(let i=0;i<=16;i++){const t=i/16;q.push([s0+t*(cu-4-s0),h1+(r-h1)*t*t*(3-2*t)])}for(let i=16;i>=0;i--){const t=i/16;q.push([s0+t*(cu-4-s0),h0+(-r-h0)*t*t*(3-2*t)])}
  put(a,pl(q,w,BODY,1),0,0,z0);if(pro){const n=G(a,163,1,z0+w);n.add(rb(26,19,.3,4,DARK,.1))}}
 part('rollarm',a,{zoom:12,n:[.2,.1,1]})}
/* ---------- tilt axis ---------- */
const TX=pro?15.5:14.1,TY=pro?367.1:343.5,TR=pro?28:26.4,Z0=pro?92:85;
{const g=G(up,TX,TY,0);put(g,cyl(TR,pro?28:20.6,MOT,{seg:96}),0,0,Z0);if(pro){put(g,cyl(TR,2,MOT,{top:TR-1.6,seg:96}),0,0,Z0+28);for(const a of [32,150,268]){const h=G(g,Math.cos(a*rad)*(TR-1.6),Math.sin(a*rad)*(TR-1.6),Z0+27.4);h.add(cyl(3,2.6,MOT));put(h,cyl(1.8,.3,BLK),0,0,2.6)}}
 else{put(g,cyl(TR,4.6,MOT,{top:TR-1,seg:96}),0,0,Z0+20.6);put(g,cyl(TR-1,4.4,MOT,{top:20.4,seg:96}),0,0,Z0+25.2)}
 const zc=Z0+(pro?30:29.6),cp=G(g,0,0,zc);cp.add(ring(pro?21:19,pro?19:17.4,.4,DARK));cp.add(cyl(pro?18.6:15.6,.6,CAP,{seg:80}));{const e=dirG(g,-TR+1.2,12,Z0+7,[-1,.4,0]);e.add(rb(17,8,1.6,3.8,DARK,.4))}part('tiltm',g,{zoom:11});put(g,cyl(TR-3.4,8,DARK,{seg:80}),0,0,Z0-7);
 const l=pro?dirG(up,-41.1,348.7,96,[-.567,.823,0],[.823,.567,0]):dirG(up,-20.7,336.4,90.5,[-.567,.823,0],[.823,.567,0]);put(l,rb(4.8,12,1,2.2,BLK,.2),0,0,-.8);put(l,cyl(4,3.8,MID),0,2.4,-.6);put(l,ring(2.6,1.6,.3,LIGHT),0,2.4,3.1);{const t=txt('AUTO LOCK',1.7);t.rotation.z=Math.PI/2;put(l,t,6.2,-10,-.72)}part('tiltlock',l,{zoom:7});
 /* tilt arm */
 const top=370+(pro?25.1:0),bot=pro?269:260.4,AZ=pro?68:64,a=G(up);put(a,rb(29.8,top-bot,15,2,BODY,.8),14.1,(top+bot)/2,AZ);put(a,rb(30.6,7,21.6,2,BODY,.8),14.1,top-3.4,AZ);put(a,rb(27,50,7,3,DARK,.8),14.1,top-29,AZ+14.4);{const n=Lz(a,14.1,top-34,AZ);n.add(rb(23,52,.3,3,MID,.1))}
 for(const y of pro?[[8,5],[20,5]]:[[14.1,5]])put(a,ring(3.6,2.5,.3,MET),y[0],bot+y[1],AZ+15);if(pro){const n=G(a,6.4,302,AZ+15);n.add(rb(11,44,.25,1.4,DARK,.1))}
 {const f=dirG(a,29.05,0,AZ+7.5,[1,0,0]);for(let i=0;i<=30;i++){const L=i%5==0;if((top-57-i*2)>bot+2)put(f,box(L?3:1.8,.28,.1,WHITE),-7+(L?1.5:.9),top-57-i*2,.02)}for(let i=0;i<=6;i++)if(top-57-i*10>bot+2)put(f,txt(String(i),2.3),-2,top-57-i*10,.05);
  for(const [id,y] of [['mport',top-17.5],['cport',top-31]]){const u=G(f,2.4,y,0);u.add(k.frame(5.4*S,10.6*S,.5*S,.7*S,2.5*S,DARK));put(u,rb(3.6,9,.1,1.7,BLK,0),0,0,.1);put(u,box(.7,6.2,.35,MET),0,0,.3);part(id,u,{zoom:7})}}
 {const f=dirG(a,-.85,0,AZ+7.5,[-1,0,0]);const u=G(f,.2,top-21.4,0);u.add(k.frame(5.4*S,10.6*S,.5*S,.7*S,2.5*S,DARK));put(u,rb(3.6,9,.1,1.7,BLK,0),0,0,.1);put(u,box(.7,6.2,.35,MET),0,0,.3);part('rss',u,{zoom:7});const t=txt('RSS',1.9);t.rotation.z=Math.PI/2;put(f,t,4.8,top-21.4,.05)}
 part('tiltarm',a,{zoom:11,n:[1,0,-.3]});
 /* clamp of the mounting plate on the tilt arm, with the knob */
 const py=pro?19:0,c=G(up);put(c,rb(16.4,18.4,46,2,BODY,.8),-9.2,290.9+py,41);put(c,rb(16.4,18.4,46,2,BODY,.8),37.4,290.9+py,41);put(c,rb(60,18.4,22,2,BODY,.8),14.1,290.9+py,41);put(c,rb(60,17,6,2,BODY,.8),14.1,290.9+py,82);
 const n=dirG(c,-17.4,290.4+py,54.6,[-1,0,0]);n.add(cyl(6.6,3.6,BODY));put(n,cyl(3.4,.4,MET),0,0,3.5);put(n,cyl(1.7,.5,BLK,{seg:6}),0,0,3.6);
 for(const y of [285,297])screw(c,37.4,y+py,88,2,DARK);part('tiltc',c,{zoom:9});
 const h=dirG(up,45.6,290.6+py,70,[1,0,0]);h.add(cyl(7.4,2,DARK));put(h,cyl(6.6,4.6,SIL),0,0,1.8);put(h,cyl(3.2,.4,BLK,{seg:6}),0,0,6.3);put(h,rb(24,5.6,3,2.4,SIL,.8),14.6,-.4,2.4);part('tiltlev',h,{zoom:8});
 const s=dirG(up,45.6,290.6+py,48,[1,0,0]);s.add(rb(7.6,5.6,.6,2,BLK,.2));const ss=G(s);ss.add(rb(6.4,4.4,2.4,1.6,MID,.6));part('hplbtn',ss,{press:.03,zoom:7});
 /* horizontal plate */
 const p=G(up);{const e=dirG(p,-13,py,0,[1,0,0]);/* local x = -z */e.add(pl([[-43,282.2],[-43,300],[-34,300],[-14,297.6],[6,295.6],[10,290.4],[52.6,290.4],[52.6,298.4],[61,298.4],[61,282.2]],54,BODY,.8))}
 put(p,rb(48,13.6,8,2,BODY,.8),13.8,287.3+py,-61.4);
 {const f=dirG(p,41.05,py,0,[1,0,0]);for(let i=0;i<9;i++){const L=i%4==0;put(f,box(.3,L?2.6:1.6,.1,WHITE),-36+i*2.5,285.4,.02)}padlock(f,54.5,291,true,3.4);const b=G(f,-10,289.4,0);b.add(rb(9,5.6,.6,2.6,BLK,.2));const bb=G(b);bb.add(rb(7.8,4.4,2.6,2.1,MID,.7));part('platebtn',bb,{press:.03,zoom:7})}
 part('platearm',p,{zoom:11,n:[.6,.7,0]});
 const kn=Lz(up,-4.3,288+py,-61);kn.add(cyl(3.4,2.4,MET));put(kn,knurl(5.7,12.2,40,pro?KN:KN,{w:.6,d:.6}),0,0,1.8);put(kn,ring(6.2,5,.6,MET),0,0,13.8);put(kn,cyl(5,.4,DARK),0,0,13.8);part('tiltdknob',kn,{zoom:8});
 const l2=Lz(up,24,295.4+py,-61.2);l2.add(cyl(4.6,2.6,MID));const h2=G(l2);put(h2,cyl(4.4,3,SIL),0,0,2.2);put(h2,rb(27,6.4,3,2.8,SIL,.8),pro?12.4:-12.4,.6,2.2);put(h2,cyl(1.8,.3,MET),0,0,5.2);part('lowlev',l2,{zoom:8});{const n2=Lz(up,24,285.4+py,-61.45);padlock(n2,-7,0,false,3);padlock(n2,7,0,true,3);arrow(n2,0,-.4,7)}
 /* lower quick-release plate, slides front to rear */
 const q1=G(up,0,py,0),zq=-29.4;{const e=dirG(q1,pro?-64:-48,0,zq,[1,0,0]);e.add(pl([[-24,290.6],[24,290.6],[24,294],[16.5,301],[-16.5,301],[-24,294]],pro?129:113,MID,.5))}
 {const t=dirG(q1,34,301.05,zq,[0,1,0],[1,0,0]);t.add(rb(8,50,.2,3,BLK,.05));for(const x of [-12,12])put(t,box(.3,48,.1,LIGHT),x,0,0);put(t,cyl(1.6,.2,BLK),0,26.6,0)}
 {const f=dirG(q1,65.05,0,zq,[1,0,0]);for(const x of [-9,0,9])put(f,cyl(2,.3,BLK),x,295.4,0);put(f,txt('M4',2.4),-4.5,295.4,.05);put(f,txt('M4',2.4),4.5,295.4,.05)}
 {const n3=Lz(q1,0,295.4,zq-22.75);n3.rotation.set(-.815,Math.PI,0,'YXZ');for(let i=0;i<=(pro?40:36);i++){const L=i%4==0;put(n3,box(.3,L?2.4:1.4,.1,WHITE),-57+i*2.5,.9,.12)}for(let i=0;i<=(pro?10:9);i++)put(n3,txt(String(i),2),-57+i*10,-1.7,.14)}
 part('lowplate',q1,{zoom:10,n:[1,.6,0]});
 /* holder of the upper plate, the upper plate, its lever and the lens guide */
 const b=G(up,0,py,0);put(b,rb(7,12,42,1.2,BODY,.6),-41,307,zq-21);put(b,rb(6,9,42,1.2,BODY,.6),-3.6,305.6,zq-21);put(b,rb(36,4,42,1,BODY,.5),-22,303,zq-21);screw(Lz(b,-28,297.6,zq-24.2),0,0,0,2.2,MET);
 const u=G(up,0,py,0);{const e=dirG(u,-36.6,0,zq,[1,0,0]);e.add(pl([[-19,305.4],[19,305.4],[19,308],[17,310.4],[28,310.4],[28,317.4],[-28,317.4],[-28,310.4],[-17,310.4],[-19,308]],29.6,MID,.5))}
 {const t=dirG(u,-21.8,317.4,zq,[0,1,0],[1,0,0]);for(const s of [-1,1]){const w=G(t,s*20,0,0);w.add(rb(14,26,.5,1.4,RUB,.1));for(let i=0;i<9;i++){const x=box(13,.7,.4,BLK);x.rotation.z=.5;put(w,x,0,-11+i*2.8,.4)}}t.add(rb(20,26,.3,1.4,DARK,.1));const c1=G(t);c1.add(cyl(6.6,.9,MET));put(c1,cyl(3.1,6.6,MET,{seg:24}),0,0,.8);for(let i=0;i<5;i++)put(c1,ring(3.35,3,.35,MET),0,0,2+i*1.1);part('camscrew',c1,{zoom:8,n:[0,0,1]})}
 {const e=G(u);put(e,rb(22,2.2,12,1,BODY,.4),0,315.4,zq-6);put(e,rb(3.2,10,17,1.2,BODY,.6),9.4,320,zq-8.5);part('guide',e,{zoom:8,n:[1,.6,0]})}
 part('upplate',u,{zoom:9,n:[0,1,0]});
 const w=dirG(up,-45,311+py,zq+12,[-1,0,0]);w.add(cyl(3.8,2.6,DARK));put(w,rb(27,6.8,2.8,2.2,pro?SIL:BODY,.7),-12,-.6,1.8);part('uplev',w,{zoom:8});part('qrbase',b,{zoom:9,n:[-1,.5,0]});
}
/* ---------- tripod: rear p. 16, left side p. 17 ---------- */
{const g=G(root);const h=dirG(g,-2,0,0,[0,-1,0]);h.add(cyl(17.6,4,BODY,{seg:64,top:17.8}));put(h,cyl(17.8,21,BODY,{top:16.6,seg:64}),0,0,4);
 const dn=.232;for(let i=0;i<3;i++){const a=(i*120+90)*rad+Math.PI,sx=Math.sin(a),cz=Math.cos(a),l=dirG(g,-2+sx*15,-18.6,cz*15,[sx,-dn,cz],[0,1,0]);
  l.add(skin([[0,-10,10,-6.6,5.6],[12,-13.6,13.6,-6.6,6.6],[60,-14,14,-6.4,6.4],[104,-14,14,-5.6,6.2],[112,-13.4,13.4,-7.6,5.6],[117,-10,10,-7.6,3]].map(([w,x0,x1,y0,y1])=>Array.from({length:28},(_,j)=>{const t=j/28*2*Math.PI;return [(x0+x1)/2+pw(Math.cos(t),4)*(x1-x0)/2,(y0+y1)/2+pw(Math.sin(t),4)*(y1-y0)/2,w]})),BODY));
  put(l,rb(21,3.4,84,1.2,RUB,.4),0,-7.4,8);put(l,rb(22,4,14,1.2,RUB,.5),0,-7.8,97)}
 part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
return {root}};
