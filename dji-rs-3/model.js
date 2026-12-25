/* DJI RS 3 Pro and RS 3, 3D model (the same file is in dji-rs-3-pro and dji-rs-3). Scale: 0.025 units per mm. x = forward (lens side), y = up with
 0 = the underside of the battery grip, z = the right side of the camera (the tilt motor). The pan axis is x = 0, z = 0.
 Heights and depths are read from the square-on side drawings (RS 3 Pro manual p. 5, RS 3 manual p. 6), scaled by the centimetre marks on the lower plate.
 Widths come from the rear drawing on p. 12 of the RS 3 Pro manual and from DJI's straight front photos, scaled by the marks on the tilt arm. */
const RS3=(k,pro)=>{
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

const H=pro?130.2:106,GZ=pro?17.6:16.6;
/* ---------- battery grip ---------- */
{const g=G(root);const q0=(a,b)=>a.map(([y,x0,x1])=>[y,x0,x1,-GZ,GZ,4]);
 g.add(solid(q0([[20.3,-35.2,16.7],[23,-35.2,15.8],[29,-35.1,12.2],[35.3,-35.1,11],[H-58,-35.1,10.9],[H-15,-35.1,10.9],[H-9.7,-36,12.6],[H-6.3,-36.4,16.2],[H-2.7,-37.4,18],[H+.2,-38,18.9]]),RUB));
 for(const s of [-1,1]){put(g,rb(9.7,H-23,1,.5,BODY,.2),-11,(H-23)/2+20.4,s>0?GZ-.8:-GZ-.2)}
 if(pro){const n=Lz(g,-26.5,42.6,-GZ-.05);const t=txt('RONIN',7.6);t.rotation.z=-Math.PI/2;n.add(t)}
 part('grip',g,{zoom:15,n:[1,0,.4]});
 const b=G(root);b.add(solid([[0,-34.8,16.2,-GZ+.6,GZ-.6,4],[2,-35.4,16.9,-GZ-.1,GZ+.1,4],[10,-35.4,16.9,-GZ-.1,GZ+.1,4],[19.9,-35.4,16.9,-GZ-.1,GZ+.1,4]],BODY));
 {const u=dirG(b,0,0,0,[0,-1,0]);u.add(ring(8,3.4,.4,MET));u.add(cyl(3.3,.3,BLK))}
 const l=Lz(b,-14.4,11,-GZ);for(let i=0;i<4;i++)put(l,rb(2.2,4,.35,1,GRN,.1),-5.2+i*3.47,0,.05);part('leds',l,{zoom:7});
 const c=Lz(b,-2,11,-GZ);c.add(rb(8.6,8.5,.5,1.6,BLK,.1));const cc=G(c);put(cc,rb(7.2,7.1,1.1,1.3,MID,.3));part('batbtn',cc,{press:.02,zoom:7});
 const u=dirG(b,16.6,12.2,0,[1,0,0]);u.add(rb(21,11.8,.8,2,DARK,.3));put(u,rb(1.6,5,.5,.7,BLK,.1),8.8,0,.6);part('usbc',u,{zoom:7})}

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
 const s=G(P,-.3,176,8.2);put(s,rb(37,37,.9,4.4,BLK,.3));const d=k.screen(32.8*S,31.1*S,700,(c,w,h,st)=>RS3_UI.draw(c,w,h,st));put(s,d,0,.9,1);part('screen',s,{zoom:8});
 /* joystick, M and the camera control button; z from the drawing on p. 15 */
 const j=G(P,-10.5,141.9,8.2);j.add(ring(11.5,7.6,1.2,DARK));for(let i=0;i<4;i++){const a=i*Math.PI/2,t=box(.4,1.8,.3,LIGHT);t.rotation.z=a;put(j,t,-Math.sin(a)*10.4,Math.cos(a)*10.4,1.2)};j.add(cyl(7.8,.4,BLK));put(j,cyl(3.2,4,DARK));const h=G(j,0,0,3.4);h.add(cyl(5.9,1.6,MID,{top:5.4}));for(let i=-2;i<3;i++)for(let n=-2;n<3;n++)if(i*i+n*n<6)put(h,box(1.1,1.1,.8,KN),i*1.65,n*1.65,1.5);for(let i=0;i<4;i++){const a=i*Math.PI/2,t=rb(4,1.1,.5,.4,BLK,.1);t.rotation.z=a;put(h,t,-Math.sin(a)*4.8,Math.cos(a)*4.8,1.4)}part('joy',j,{zoom:7});
 const mk=(id,x,y,r)=>{const b=G(P,x,y,8.2);b.add(ring(r+1.6,r,.7,DARK));const c=G(b);c.add(cyl(r-.1,1.6,MID));part(id,c,{press:.03,zoom:7});return c};
 put(mk('mbtn',11.7,149.7,4.8),txt('M',3.8),0,0,1.7);{const c=mk('rec',10,134.9,4.6);put(c,cyl(1.5,.3,RED),0,0,1.6);put(c,ring(4.3,3.9,.2,LIGHT),0,0,1.5)}}
/* right side (+z): power button, mode switch, screw */
{const g=head;const pb=G(g,-26.3,154.5,0);put(pb,cyl(8.2,22.3,BODY),0,0,0);const r=G(pb,0,0,22.3);r.add(ring(4.4,3.7,.4,BLK));const b=G(r);b.add(cyl(3.7,1.1,MID));put(b,ring(1.7,1.4,.2,WHITE),0,0,1);put(b,box(1.1,1.2,.3,MID),0,1.5,1.1);put(b,box(.35,1.7,.2,WHITE),0,1.3,1.3);part('power',b,{press:.02,zoom:7});
 const slide=(p,h)=>{p.add(rb(7.3,h,.7,2.6,BLK,.2));const s=G(p,0,0,.5);s.add(rb(5.6,5.4,2.2,.8,MID,.4));for(const y of [-1.9,-1.1,1.1,1.9])put(s,box(4.6,.35,.3,BLK),0,y,2.2);put(s,box(3.8,.5,.3,WHITE),0,0,2.2);return p};
 const m=slide(G(g,-33.8,173,20.70),21);part('mode',m,{zoom:7});['PTF','PF','FPV'].forEach((t,i)=>{const x=txt(t,2);x.rotation.z=0;put(g,x,-27.4,180-i*7,20.52)});
 screw(g,-31.8,191.1,20.50,2.4,DARK);
 {const w=Lz(g,-32,191.3,-20.5);if(pro)screw(w,0,0,0,2.4,DARK);else{w.add(ring(5.4,4.4,.3,DARK));screw(w,0,0,0,3.6,DARK)}}
 /* NATO port and RSA/NATO port, octagons of p. 15 and 16 */
 const oct=[[4.7,12.8],[-4.7,12.8],[-10.4,6.6],[-10.4,-6.6],[-4.7,-12.8],[4.7,-12.8],[10.4,-6.6],[10.4,6.6]];
 for(const s of [1,-1]){const o=(s>0?Rz:Lz)(g,2.5,171,s*24);
  const e=G(o);e.add(pl(oct.map(([x,y])=>[x*.86,y*.9]),6.5,BODY,.3));put(e,pl(oct,3.6,MID,.7),0,0,6.3);for(const y of [-10.3,10.3]){put(e,cyl(2.2,.3,MET),0,y,9.8);put(e,cyl(1.5,.32,BLK),0,y,9.82)}
  put(e,rb(15.4,14.6,.3,1.6,DARK,.1),0,0,9.8);if(pro){put(e,rb(11.8,6.6,.3,.8,BLK,.1),0,0,10);for(const y of [-1.35,1.35])for(let i=0;i<4;i++)put(e,cyl(.95,.6,GOLD,{seg:20}),(i-1.5)*2.5,y,10.1)}for(const m of [1,-1]){const t=txt('M4',1.9);if(m<0)t.rotation.z=Math.PI;put(e,t,0,m*5.2,10.15)}put(e,rb(2.6,5.6,1,.6,MID,.2),s>0?9.4:-9.4,0,9.4);part(s>0?'nato':'rsa',e,{zoom:8})}
 /* grip lever on the left side */
 const v=Lz(g,-19.9,148.8,-20.30);v.add(cyl(6.1,1.6,BODY));v.add(ring(4.6,3.6,3.4,DARK));const w=G(v);put(w,cyl(4,4.4,BODY),0,0,.6);const h=G(w);h.rotation.z=(pro?20:108)*rad;put(h,rb(12,5.2,2.8,1.2,SIL,.6),9.8,0,2.2);for(let i=0;i<4;i++)put(h,box(.5,4,.3,LIGHT),11+i*1.3,0,5);const sb=G(v);put(sb,cyl(2.9,1.2,MET),0,0,5);part('safebtn',sb,{press:.02,zoom:7});part('gripl',w,{zoom:8});
 {const n=Lz(g,-10.5,141,-20.32);padlock(n,-2.6-1.5,2,false,2.8);padlock(n,10,-1.6,true,2.8);const a=arc(3,8.6,10,232,300,16);for(const [x,y] of a)put(n,cyl(.22,.12,WHITE,{seg:6}),x,y,0)}
 {const n=txt('FOCUS/ZOOM',1.9);put(g,n,5.6,131.4,20.34)}
 /* front dial with the red ring, axis leaning 15 degrees back */
 const D=dirG(g,9.6,140.8,0,[-.259,.966,0],[1,0,0]);D.add(knurl(13.4,9.6,72,KN,{w:.6,d:.8,gap:.4}));put(D,cyl(13.2,1.2,MID,{seg:72}),0,0,-1.2);put(D,cyl(13.5,1.1,MID,{seg:72}),0,0,9.7);put(D,cyl(13.7,1.1,RED,{seg:72}),0,0,10.8);put(D,cyl(13.4,1,MID,{seg:72}),0,0,11.9);part('dial',D,{zoom:8,n:[1,0,.35]});
 /* trigger */
 const t=G(g,0,0,-5.5);t.add(pl([[21.6,136.8],[24.8,136.6],[26.2,133.4],[28.2,128.2],[29,127.6],[30.2,125.2],[28.8,124],[26.4,124],[24.2,126.4]],11,MID,.7));{const e=dirG(t,27.3,131.4,5.5,[.93,.36,0]);e.add(rb(6,1.1,.3,.5,BLK,.1))}part('trig',t,{zoom:7,n:[1,0,.3]});put(g,rb(6,12,18,1.5,BODY,.6),20.6,131,-9);part('head',g,{zoom:12,n:[-1,.2,.5]})}


/* carbon for the arms that are extruded */
const CB=CARB.clone();CB.map=CARB.map.clone();CB.map.repeat.set(3,3);CB.map.needsUpdate=true;CB.roughness=.55;CB.envMapIntensity=.35;const ARM=pro?CB:BODY,LEV=k.mat('#54585b',{metalness:.35,roughness:.45});
const win=w=>{const sh=k.shape(w.map(q=>[q[0]*S,q[1]*S]));for(const h of [[[-15,-9.4],[-8.4,8.6],[-6,8.6],[.4,-9.4]],[[-1,8.6],[14.6,8.6],[8.4,-9.4],[6,-9.4]]]){const p=new T.Path;h.forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*S,y*S));p.closePath();sh.holes.push(p)}return sh};
/* lever of the pan and the roll clamp: hub around +y, handle along +x, flat side to +z */
const lever=(p,x,y,z)=>{const g=G(p,x,y,z);const d=dirG(g,0,0,0,[0,1,0]);d.add(cyl(4.7,3,DARK));put(d,cyl(5,8,LEV),0,0,2.6);put(d,cyl(3.4,.4,LEV),0,0,10.4);put(d,cyl(1.7,.3,BLK,{seg:6}),0,0,10.7);
 g.add(pl([[1,3.4],[8,3.4],[13,1.4],[25.4,1.4],[27.6,3.6],[27.6,9.6],[25.4,11.8],[1,11.8]],3.8,LEV,.7));g.children.at(-1).position.z=1.6*S;const w=G(g,18.4,6.6,5.42);w.add(rb(14,7,.2,1.4,DARK,.05));put(g,box(.4,4.6,.1,LIGHT),8.6,7.2,5.44);put(g,pl([[-1,0],[1,0],[0,1.6]],.1,LIGHT,0),8.6,9,5.4);return g};
/* ---------- pan axis ---------- */
const AY=pro?204.2:179.6,AH=pro?16.5:14.7,up=G(root);
{const y0=pro?198.4:174.4,r=dirG(up,-2.4,y0,0,[0,1,0]);r.add(cyl(29,AY-y0,MOT,{seg:96}));put(r,cyl(26.6,1.8,BLK),0,0,-1.3);{const n=Lz(up,3.6,(y0+AY)/2,-28.95);padlock(n,-4.7,0,false,2.6);padlock(n,8,0,true,2.6);arrow(n,1.4,-.4,6.4)}{const e=dirG(up,17,(y0+AY)/2,21.9,[.67,0,.742]);e.add(txt('AUTO LOCK',1.7))}
 const s=G(up,-19.4,AY+5.4,pro?21.5:19.4);put(s,rb(12,3,4,1,BLK,.2),2,-4.4,0);put(s,rb(5,11,6,2,LEV,.6),0,.4,-2.4);for(let i=0;i<5;i++){const e=box(.8,.4,5.2,BLK);put(s,e,-2.5,-2.8+i*1.6,.7);const f=box(4.4,.4,.8,BLK);f.rotation.z=.5;put(s,f,0,-2.8+i*1.6,3.6)}part('panlock',s,{zoom:7,n:[-.5,0,1]});
 const c=G(up),a=G(up);
 if(pro){/* clamp: a bridge with two windows over the arm; seen from the front its left side carries a screw, the right side the lever */
  const w=dirG(c,20.4,0,0,[-1,0,0],[0,1,0]);w.add(pl([[-25.6,AY],[25.6,AY],[25.6,AY+7.4],[18,AY+8.6],[15.6,AY+18],[12,AY+20.2],[-13,AY+20.2],[-20,AY+17.4],[-25.6,AY+11.4]],39.4,BODY,.8));
  {const t=dirG(c,.7,AY+20.25,.5,[0,1,0],[1,0,0]);for(const [q,l] of [[-6.2,30],[6.2,30]]){const e=G(t,q,0,0);e.rotation.z=q>0?.32:-.32;e.add(rb(6.4,l,.3,3.1,BLK,.05))}}screw(dirG(c,20.4,AY+6,19.6,[1,0,0]),0,0,0,2.2,DARK);
  /* arm: carbon, 29 x 16.5 mm */
  const R=26,t=.525*R,cx=-92,cy=AY+AH/2,A=Array.from({length:8},(_,i)=>{const h=i/7*.967;return [cx+t-R*Math.sin(h),cy+R*(1-Math.cos(h))]});a.add(tube([[34,cy],[20,cy],[-40,cy],...A,[-108.5,235.4],[-124,258]],[AH,29]));
  {const e=dirG(a,33.4,cy,0,[1,0,0]);e.add(pl([[-14.8,-8.4],[14.8,-8.4],[14.8,2],[11.6,6.4],[5,8.4],[-5,8.4],[-11.6,6.4],[-14.8,2]],2.2,MID,.6));put(e,txt('RS3',6),0,-.6,2.24)}
  /* fairing under the roll motor */
  put(a,pl([[-122,243],[-126.5,246.6],[-138,247.4],[-145,251],[-139,262],[-125,262]],27,BODY,1.6),0,0,-13.5);
  for(const m of [1,-1]){const n=m>0?Lz(a,0,0,-14.55):G(a,0,0,14.55),f=(x,y)=>[m>0?-x:x,y],L=(P,e=RED)=>n.add(pl(P.map(p=>f(...p)),.12,e,0));L([[-19,213],[-52,213],[-52,216.1],[-19,216.1]]);L([[-79,213],[-82,213],[-89,214.8],[-95.5,219.6],[-108.6,238.4],[-105.9,240.2],[-93,221.6],[-88,217.8],[-82,216.1],[-79,216.1]]);for(let i=0;i<3;i++){const x=-109.3-i*1.4,y=239.5+i*2.03;L([[x,y],[x-.6,y+.9],[x+2.1,y+2.8],[x+2.7,y+1.9]])}
   const T1=txt('RS3',5.4),T2=txt('PRO',4);if(m>0){put(n,T1,59.8,214.2,.1);put(n,T2,71.6,213.6,.1)}}
  for(let i=0;i<9;i++)for(const m of [1,-1])put(a,box(.3,.1,i%2?1.4:2.4,WHITE),-20.8-i*5,AY+AH+.02,m*11);
 }else{/* RS 3: flat arm, 27 mm wide, with a block at its front end */
  put(a,pl([[29,AY],[-49,AY],[-55,AY+.7],[-60.5,AY+3.2],[-65,AY+7.4],[-72,197.4],[-88,219.5],[-92,222],[-98,224.3],[-109.5,226.2],[-108,231],[-94,246],[-84.3,239.3],[-57.5,198.8],[-55,196],[-51.5,AY+AH],[29,AY+AH]],26,BODY,1),0,0,-13);
  {const e=dirG(a,34.9,AY,0,[-1,0,0],[0,1,0]);e.add(pl([[-13.6,0],[13.6,0],[14.4,10],[11.6,14.4],[8,15],[-8,15],[-11.6,14.4],[-14.4,10]],13,MID,2))}
  c.add(solid([[AY-.2,-19,20.4,-25.4,25.4,4],[AY+1.6,-19,20.4,-25.4,25.4,4],[AY+3.4,-18.6,20,-25,25,4]],BODY,64,3));
  for(const m of [1,-1]){const w=dirG(c,27,0,0,[-1,0,0],[0,1,0]);w.add(pl([[m*14.8,AY+2],[m*24,AY+2],[m*23.4,AY+5],[m*18,AY+12.6],[m*14.8,AY+14.4]],m>0?26:46.5,DARK,.4))}
  put(c,rb(16,13,5,1.4,BODY,.6),-13,AY+8.4,-22.8);
  {const t=dirG(a,0,AY+AH,0,[0,1,0],[-1,0,0]);for(let i=0;i<22;i++)for(const s of [-1,1])if(i%4)put(t,box(2,.35,.1,WHITE),s*8.6,-14+i*2.5,.02);else for(const e of [7.4,9.8])put(t,cyl(.5,.1,WHITE,{seg:10}),s*e,-14+i*2.5,.02)}
  for(const m of [1,-1]){const n=m>0?Lz(a,0,0,-13.05):G(a,0,0,13.05),f=(x,y)=>[m>0?-x:x,y];n.add(pl([[-21,AY+.9],[-48.6,AY+.9],[-54.5,AY+1.7],[-59.6,AY+4],[-64,AY+8.1],[-71,197.9],[-86.6,219.8],[-88,218.8],[-72.6,196.8],[-65.6,AY+7],[-60.8,AY+2.6],[-55.1,AY+.2],[-48.6,AY+.1],[-21,AY+.1]].map(p=>f(...p)),.12,RED,0))}
 }
 part('panc',c,{zoom:9,n:[.8,.6,.5]});const l=lever(Lz(up,0,0,0),0,0,0);l.position.set(.6*S,(AY+(pro?7.6:3))*S,(pro?21.4:20.6)*S);l.scale.set(-1,1,1);part('panlev',l,{zoom:8,n:[0,.5,1]});part('panarm',a,{zoom:11,n:[0,0,-1]});
 /* roll lock on the left side of the arm */
 const x=dirG(up,pro?-119:-80.4,pro?249.6:223.6,pro?-14.4:-13,[0,0,-1]);x.rotateZ(-.967);x.add(rb(12,pro?6.4:7.4,.8,2.2,BLK,.2));for(let i=0;i<4;i++)put(x,cyl((pro?3.8:4.1)-i*.7,.9,MID),pro?2.4:2.6,0,.5+i*.85);put(x,cyl(.9,.3,BLK,{seg:6}),pro?2.4:2.6,0,4);part('rolllock',x,{zoom:7});
 {const n=Lz(up,pro?-107.8:-84.6,pro?234.6:217.2,(pro?-14.6:-13.1));const g=G(n);g.rotation.z=.967;if(pro){const t=txt('AUTO LOCK',1.9);put(g,t,-.6,-4.4,0);padlock(g,10.6,-4.4,true,2.6);padlock(g,28,-4,false,2.6)}else{padlock(g,1.4,-2.8,true,2.6);padlock(g,7.4,-2.8,false,2.6)}}}
/* ---------- roll axis: x = u along the axis, y = v, z = z; origin on the outer face of the roll motor ---------- */
const R=G(up,pro?-157.5:-122.8,pro?268:245.2,0);R.rotation.z=Math.atan2(.567,.823);const RM=pro?28.2:24.6,U1=pro?30.8:27.1;
/* three screws in grooves around the motors of the Pro */
const lugs=(g,r,z0,l,A)=>{for(const a of A){const h=G(g);h.rotation.z=a*rad;const e=dirG(h,r-.7,0,z0+l/2+3,[1,0,0],[0,0,1]);e.add(rb(7.6,l,1.4,3.6,BODY,.5));put(e,rb(4.4,l-3.6,.2,2.1,DARK,.05),0,.4,1.35);const s=G(h,r-1,0,z0-.6);s.add(cyl(2.7,3.4,MOT,{seg:28}));put(s,cyl(1.4,.3,BLK,{seg:6}),0,0,-.1)}};
{const m=dirG(R,0,0,0,[1,0,0]),ch=pro?7.7:6.7;put(m,cyl(RM,U1-ch,MOT,{seg:96}),0,0,ch);put(m,cyl(RM-(pro?7:6.6),ch,MOT,{top:RM,seg:96}),0,0,0);const c=dirG(R,.1,0,0,[-1,0,0]);c.add(cyl(pro?17.6:14.8,.4,CAP,{seg:80}));put(c,ring(pro?18.4:15.6,pro?17.6:14.8,.25,BLK),0,0,0);if(pro)lugs(m,RM,ch,13,[90,210,330]);part('rollm',m,{zoom:11,n:[0,0,-1]});
 const g=G(R),r=dirG(g,U1,0,0,[1,0,0]);r.add(cyl(RM-1,.8,BLK,{seg:80}));
 const w=dirG(g,U1+.8,0,0,[1,0,0]);/* local x = -z, y = v */
 if(pro){w.add(pl([...arc(0,0,27.6,-164,-16,40),[26.5,8],[23,15.6],[-23,15.6],[-26.5,8]],2.6,BODY,.6));put(w,pl([...arc(0,0,26.6,-150,-30,30),[22.5,-15.6],[-22.5,-15.6]],14.6,BODY,1),0,0,2);put(w,rb(33,3.4,17.6,1.2,BODY,.6),0,17.2,0);put(w,rb(33,3.4,17.6,1.2,BODY,.6),0,-17,0);
  put(w,k.ext(win([[-16.5,-18.6],[16.5,-18.6],[16.5,18.8],[-16.5,18.8]]),2.2*S,BODY,.4*S),0,0,17.2);for(const s of [-1,1]){const h=G(w,s*22.4,-17.4,9);h.add(cyl(3.6,7.6,BODY));put(h,cyl(2,.4,MET),0,0,7.5);put(h,cyl(1,.3,BLK,{seg:6}),0,0,7.8)}}
 else{w.add(pl([...arc(0,0,24.6,-24,204,40),[-17,-28.8],[17,-28.8]],3.6,BODY,.7));put(w,pl([[-24.4,-15],[24.4,-15],[26.4,-20],[23,-25],[-23,-25],[-26.4,-20]],3.4,BODY,.6),0,0,2);
  /* jaw along the lower front edge of the arm */
  const j=dirG(g,0,0,-24,[0,0,1],[0,1,0]);/* local x = u */j.add(pl([[31,-16.8],[43,-16.8],[46.4,-13.4],[46.4,-6],[49.6,-6],[49.6,-15],[45.4,-20.4],[31,-20.4]],48,BODY,.8));for(const s of [-1,1])screw(dirG(g,48,-17.4,s*12,[.77,-.64,0]),0,0,0,1.7,DARK);put(w,rb(30,3.4,13,1.2,BODY,.6),0,15.8,1.6)}
 part('rollc',g,{zoom:9,n:[.4,.2,-1]});
 {const h=G(R,pro?43.5:39,pro?17.6:14.6,pro?-2:-2);const l=lever(h,0,0,0);l.rotation.y=Math.PI/2;{/* handle to the left (-z), flat side to the rear */l.scale.z=-1}part('rolllev',l,{zoom:8,n:[0,.5,-1]})}
 /* roll arm: across behind the camera, a slanted bend, then along the right side to the tilt motor */
 const a=G(R),v0=pro?-15.3:-16.5,vh=30.6,top=dirG(a,0,v0,0,[0,1,0],[0,0,-1]);
 const out=pro?[[33.9,-52],[48,-52],[48,56],[49.5,60.5],[53,65.5],[92,88.5],[96,90.3],[101,91],[158,91],[158,107],[95,107],[91,105.9],[42,76.9],[37.5,73],[34.6,68],[33.9,62]]:[[31,-36],[44.6,-36],[44.6,48],[46,52],[49,56],[84,83.5],[88,85.6],[93,86.3],[126,86.3],[126,100.6],[88,100.6],[83.5,99.3],[37,62.5],[33,58],[31,53]];
 top.add(pl(out.map(([u,w])=>[u,-w]),pro?vh:28.2,ARM,pro?2.2:1.6));const F0=pro?33.9:31,ZE=pro?-52:-36;
 {const e=dirG(a,(F0+(pro?48:44.6))/2,v0+(pro?vh:28.2)/2,ZE,[0,0,-1]);e.add(rb(pro?13:12.6,pro?29:26.6,1.6,pro?5:4,MID,.6))}
 {const e=dirG(a,F0,-3,pro?1:6,[-1,0,0]);e.add(rb(pro?78:66,5.8,.3,2.9,BLK,.1));put(e,rb(pro?74:62,3,.2,1.5,DARK,.05),0,0,.3)}
 {const o=pro?dirG(a,66.5,0,91.4,[-.51,0,.86]):dirG(a,60.2,-2.4,80.9,[-.62,0,.784]);put(o,txt('RONIN',pro?14.4:15),0,-.6,.1)}
 {const e=dirG(a,0,v0,0,[0,-1,0],[0,0,1]);e.add(pl(pro?[[45.6,-50],[45.6,57.4],[51.2,67.8],[91,91.2],[101,93.6],[134,93.6],[134,98],[100,98],[89,95.2],[48.4,71.4],[41,59.4],[41,-50]]:[[42.8,-33],[42.8,49],[47.4,57.4],[82.4,85.2],[93,88.4],[114,88.4],[114,92.2],[92,92.2],[80.2,88.6],[44.8,60.2],[39,50],[39,-33]],.14,RED,0));for(let i=0;i<3;i++)put(e,box(.9,4,.14,RED),(pro?136:116)+i*1.8,pro?95.8:90.3,.07)}
 {const t=dirG(a,pro?48:44.6,0,0,[1,0,0]);const n=pro?8:5;for(let i=0;i<=n*2;i++)put(t,box(.35,i%2?1.2:2.6,.1,WHITE),(pro?44:29)-i*5,pro?7.6:4,.04);for(let i=0;i<=n;i++){const e=txt(String(i),2.4);e.rotation.z=Math.PI;put(t,e,(pro?44:29)-i*10,pro?11.4:7.8,.04)}}
 /* neck: widens from the arm to the round motor housing */
 {const cu=pro?205.8:160.3,cv=pro?1.1:-1,r=pro?27.6:26.6,z0=pro?91:86.3,w=pro?16:14.3,h1=pro?15.3:11.7,h0=pro?-15.3:-16.5,q=[],s0=cu-(pro?48:42),s1=cu-(pro?33:32);
  for(let i=0;i<=16;i++){const t=i/16;q.push([s0+t*(cu-4-s0),h1+(r+cv-h1)*t*t*(3-2*t)])}for(let i=16;i>=0;i--){const t=i/16;q.push([s1+t*(cu-4-s1),h0+(cv-r-h0)*t*t*(3-2*t)])}put(a,pl(q,w,BODY,1),0,0,z0)}
 part('rollarm',a,{zoom:12,n:[.2,.1,1]})}
/* ---------- tilt axis ---------- */
const TX=pro?11.3:9.7,TY=pro?386:335.7,TR=pro?27.4:26.6,Z0=pro?88.4:85.4,AZ=pro?73:68,AB=pro?283:256.5,X0=pro?-3.5:-5.5,dx=pro?-2.6:-4.6;
{const g=G(up,TX,TY,0),L=pro?31.2:26.4;put(g,cyl(TR,L,MOT,{seg:96}),0,0,Z0);put(g,cyl(TR,3.4,MOT,{top:TR-(pro?7.6:5.4),seg:96}),0,0,Z0+L);const zc=Z0+L+3.4,cp=G(g,0,0,zc);cp.add(cyl(pro?13.4:16.4,.4,CAP,{seg:80}));cp.add(ring(pro?14.2:17.2,pro?13.4:16.4,.25,BLK));if(pro){const h=dirG(g,0,0,Z0+L,[0,0,-1],[0,1,0]);lugs(h,TR,0,16,[35,155,275])}part('tiltm',g,{zoom:11});put(g,cyl(TR-2.4,Z0-AZ-14,DARK,{seg:80}),0,0,AZ+14.6);
 const l=pro?dirG(up,-28.6,380,98,[-.567,.823,0],[.823,.567,0]):dirG(up,-28.8,325,93.4,[-.567,.823,0],[.823,.567,0]);put(l,rb(5.4,11,.8,2.4,BLK,.2),0,-2,-1);for(let i=0;i<4;i++)put(l,cyl(3.9-i*.7,.9,MID),0,0,-.4+i*.85);put(l,cyl(.9,.3,BLK,{seg:6}),0,0,3.1);{const t=txt('AUTO LOCK',1.7);t.rotation.z=Math.PI/2;put(l,t,-.6,-18,-.9);padlock(l,5.4,-6.4,true,2.4);padlock(l,5.4,1.4,false,2.4)}part('tiltlock',l,{zoom:7});
 /* tilt arm: flat bar with a round top; the three ports are on its front */
 const a=G(up),A0=Math.atan2(Math.sqrt(TR*TR-15*15),15)/rad;put(a,pl([[X0,AB],[X0+30,AB],[X0+30,AB+2],...arc(TX,TY,TR-.2,A0,180-A0,20),[X0,AB+2]],14.7,BODY,.8),0,0,AZ);
 {const top=TY-24;put(a,pl([[X0+.4,top],[X0+29.6,top],...arc(TX,TY,TR-.8,A0,180-A0,20)],4,BODY,.8),0,0,AZ+13.6);const s=Lz(a,X0+15,0,AZ-.02);s.add(pl([[-10,AB+14],[10,AB+14],[10,TY+18],...arc(0,TY,TR-3.4,62,118,12),[-10,TY+18]],.25,MID,.05));
  const e=(t,y,h=2)=>{const o=txt(t,h);o.rotation.z=-Math.PI/2;put(s,o,-12.4,y,.05)};e('RSS',TY+13.4);e('II',TY-.4);e('I',TY-15)}
 {const f=dirG(a,X0+30,0,AZ+7.5,[1,0,0]);const z=pro?361:311.2;for(let i=0;i<=(pro?7:5)*2;i++)put(f,box(i%2?1.4:3,.35,.1,WHITE),i%2?4.6:3.8,z-i*5,.02);for(let i=0;i<=(pro?7:5);i++)put(f,txt(String(i),3),-.6,z-i*10,.05);
  if(!pro)put(f,rb(8.6,40,.2,1.4,DARK,.05),1,TY,0);for(const [id,y] of [['rss',TY+(pro?14:13)],['mport',TY+(pro?.8:0)],['cport',TY-(pro?12.2:13.6)]]){const u=G(f,1,y,.1);u.add(k.frame(5*S,11*S,.6*S,.6*S,2.4*S,DARK));put(u,rb(3.8,9.8,.1,1.8,BLK,0),0,0,.1);put(u,box(.8,6.4,.4,MET),0,0,.3);part(id,u,{zoom:7})}}
 {const f=dirG(a,TX+(pro?.7:0),AB,AZ+7.4,[0,-1,0]);f.add(cyl(pro?4.4:3.2,1.4,DARK));put(f,cyl(pro?3.4:2.6,2,MID,{top:pro?2.6:1.8}),0,0,1.2)}if(!pro){const f=Lz(a,TX,261.5,AZ-.02);f.add(ring(3.6,2.8,.5,BLK));f.add(cyl(2.8,.3,MID))}
 part('tiltarm',a,{zoom:11,n:[1,0,-.3]});
 /* clamp of the mounting plate on the tilt arm, with the knob. Heights below are for the Pro; py lowers them for the RS 3 */
 const py=pro?1.4:-16.4,M=G(up,dx,py,0),c=G(M);put(c,rb(8,18.4,46,2,BODY,.8),-4.6,290.9,43);put(c,rb(8.6,18.4,46,2,BODY,.8),33.4,290.9,43);put(c,rb(46,18.4,22,2,BODY,.8),14.4,290.9,43);put(c,rb(46,17,4,2,BODY,.8),14.4,290.9,88.6);
 {const n=dirG(c,-8.7,290.4,76,[-1,0,0]);for(const s of [-1,1])screw(n,s*8,-5,0,2,DARK)}part('tiltc',c,{zoom:9});
 const h=dirG(M,37.8,290.6,AZ+7.5,[1,0,0]);put(h,rb(16.4,14.4,1.2,3,DARK,.3),0,0,-.4);h.add(cyl(7,2.6,SIL));put(h,cyl(6,3,SIL),0,0,2.2);put(h,cyl(2.6,.4,BLK,{seg:24}),0,0,5);put(h,cyl(1.3,.5,MET,{seg:6}),0,0,5.1);put(h,pl([[4,-2.8],[24,-1.6],[27,-2.6],[29.6,0],[27,2.6],[24,1.6],[4,2.8]],2.6,SIL,.5),0,0,2.2);part('tiltlev',h,{zoom:8});
 /* horizontal plate */
 const p=G(M);{const e=dirG(p,-8.4,0,0,[1,0,0]);/* local x = -z */e.add(pl([[-45,282.2],[-45,300],[-36,300],[-14,297.6],[6,295.6],[10,290.4],[52.6,290.4],[52.6,298.4],[61,298.4],[61,282.2]],45,BODY,.8))}
 put(p,rb(45,13.6,8,2,BODY,.8),14.1,287.3,-61.4);
 {const f=dirG(p,36.65,0,0,[1,0,0]);const b=G(f,8,289.4,0);b.add(rb(9.6,5.8,.6,2.7,BLK,.2));const bb=G(b);bb.add(rb(8.4,4.6,2,2.2,SIL,.7));part('platebtn',bb,{press:.03,zoom:5,n:[-.45,-.12,.88]});put(f,box(4.6,.5,.1,WHITE),10,296.6,.02)}
 part('platearm',p,{zoom:11,n:[.6,.7,0]});
 const kn=Lz(M,-1.6,288.6,-61);kn.add(cyl(3.4,2.4,MET));put(kn,knurl(6.2,12.6,44,pro?KN:LEV,{w:.6,d:.6}),0,0,1.8);put(kn,ring(6.7,5.4,.6,MET),0,0,14.2);put(kn,cyl(5.4,.4,DARK),0,0,14.2);part('tiltdknob',kn,{zoom:8});
 const l2=Lz(M,24,295.4,-61.2);l2.add(cyl(4.6,2.6,MID));{const h2=G(l2),s=pro?1:-1;put(h2,cyl(4.6,3,LEV),0,0,2.2);h2.add(pl([[0,4.2],[s*21,4.2],[s*24,2.4],[s*24,-3.6],[s*22,-4.6],[s*18,-4.4],[s*15,-.6],[0,-.6]],3,LEV,.6));h2.children.at(-1).position.z=2.2*S;put(h2,cyl(1.8,.3,MET),0,0,5.2)}part('lowlev',l2,{zoom:8});{const n2=Lz(M,23,287.4,-65.45);padlock(n2,-7.4,0,false,2.8);padlock(n2,6,0,true,2.8);arrow(n2,-.6,-.4,6)}
 /* lower quick-release plate, slides front to rear */
 const Q=G(up,pro?0:-1,pro?0:-17.7,0),q1=G(Q),zq=-29.4;{const e=dirG(q1,-43,0,zq,[1,0,0]);e.add(pl([[-24,292],[24,292],[24,295.4],[16.5,302.6],[-16.5,302.6],[-24,295.4]],128.5,MID,.5))}
 {const t=dirG(q1,55,302.65,zq,[0,1,0],[1,0,0]);t.add(rb(8,42,.2,3.6,BLK,.05));for(const x of [-12,12])put(t,box(.3,46,.1,LIGHT),x,0,0)}
 {const f=dirG(q1,85.55,0,zq,[1,0,0]);for(const x of [-9,0,9])put(f,cyl(2,.3,BLK),x,296.6,0);for(const s of [-1,1]){put(f,txt('M4',2.2),s*4.6,300.2,.05);for(const x of [1.6,7.6])put(f,box(1.4,.25,.1,WHITE),s*x,300.2,.05);put(f,box(.25,1.4,.1,WHITE),s*8.2,299.6,.05)}put(f,box(.25,1.4,.1,WHITE),0,299.6,.05)}
 {const n3=Lz(q1,0,297.4,zq-24.05);for(let i=0;i<=10;i++){put(n3,box(.35,1.4,.1,WHITE),-78.8+i*10,1.6,.02);put(n3,txt(String(i),2.1),-78.8+i*10,-1,.04)}}
 part('lowplate',q1,{zoom:10,n:[1,.6,0]});
 /* holder of the upper plate, the upper plate, its lever and the lens guide */
 const b=G(Q);put(b,rb(8,14,46,1.2,BODY,.6),-39,302,zq-23);put(b,rb(6,6.4,44,1.2,BODY,.6),4.6,305.8,zq-22);put(b,rb(40,3,44,1,BODY,.5),-16,303,zq-22);{const f=Lz(b,-39,298.4,zq-23.1);const s=G(f);s.add(cyl(2.7,1,MID));put(s,ring(3.1,2.7,.4,BLK),0,0,0)}
 const UT=pro?319.4:315.6,SY=pro?311.4:312.4,u=G(Q);{const e=dirG(u,-29.8,0,zq,[1,0,0]);e.add(pl([[-19,303.4],[19,303.4],[19,304],[25.6,309.4],[25.6,UT],[-25.6,UT],[-25.6,309.4],[-19,304]],29.4,MID,.5));const s=Lz(u,-15,0,zq-25.62);for(const x of [-5.6,5.6])put(s,ring(1.8,1.2,.2,BLK),x,SY,0);put(s,ring(2.7,2,.2,BLK),0,SY,0);put(s,txt('FOCUS MOTOR',1.5),0,306.8,-.9)}
 {const e=Lz(u,0,0,zq-19);e.add(pl([[-4.6,303.4],[35,303.4],[35,304.4],[29.8,309.6],[.4,309.6],[-4.6,304.4]],1.2,BODY,.3))}
 {const t=dirG(u,-15.1,UT,zq,[0,1,0],[1,0,0]);for(const s of [-1,1])for(const m of [-1,1]){const w=G(t,s*16.8,m*7.6,0);w.add(rb(16,12,.4,1.4,RUB,.1));for(let i=0;i<7;i++){const x=box(.5,9,.3,BLK);x.rotation.z=-.7;put(w,x,-4.6+i*1.55,0,.3)}}t.add(rb(26,8,.25,3.6,DARK,.05));const c1=G(t);c1.add(cyl(4.6,.8,MET));put(c1,cyl(3.1,6,MET,{seg:24}),0,0,.6);for(let i=0;i<5;i++)put(c1,ring(3.35,3,.35,MET),0,0,1.6+i*1);part('camscrew',c1,{zoom:8,n:[0,0,1]})}
 part('upplate',u,{zoom:9,n:[0,1,0]});
 const w=dirG(Q,-43,308.6,zq+17,[-1,0,0]);w.add(cyl(3.8,2.6,DARK));put(w,cyl(4.4,3.4,LEV),0,0,2);w.add(pl([[0,4.4],[-31,4.4],[-34,1.4],[-34,-3.2],[-30,-3.4],[-25,.2],[0,-3]],3,LEV,.6));w.children.at(-1).position.z=2.2*S;put(w,cyl(1.8,.3,MET),0,0,5.4);part('uplev',w,{zoom:8});part('qrbase',b,{zoom:9,n:[-1,.5,0]});
}
/* ---------- tripod ---------- */
{const g=G(root);const h=dirG(g,-2.6,0,0,[0,-1,0]);h.add(cyl(17.4,3,DARK,{seg:64}));put(h,cyl(17.8,24,BODY,{top:16.8,seg:64}),0,0,2);
 const dn=pro?.2:.13,LL=pro?131:135;for(let i=0;i<3;i++){const a=(i*120+90)*rad,sx=Math.sin(a),cz=Math.cos(a),l=dirG(g,-2.6+sx*15,-19.4,cz*15,[sx,-dn,cz],[0,1,0]),q=pro?1:1.08;
  l.add(skin([[0,-10,10,-6.6,5.6],[12,-12.6,12.6,-6.6,6.6],[60,-13,13,-6.4,6.4],[LL-14,-13,13,-5.6,6.2],[LL-6,-12.4,12.4,-7.6,5.6],[LL,-9.4,9.4,-7.6,2]].map(([w,x0,x1,y0,y1])=>Array.from({length:28},(_,j)=>{const t=j/28*2*Math.PI;return [((x0+x1)/2+pw(Math.cos(t),4)*(x1-x0)/2)*q,(y0+y1)/2+pw(Math.sin(t),4)*(y1-y0)/2,w]})),BODY));
  const tp=dirG(l,0,6.35,LL/2+2,[0,1,0],[0,0,-1]);tp.add(rb(17*q,LL-34,.5,3,pro?MID:RUB,.2));put(l,rb(20,3,14,1.2,RUB,.5),0,-7.8,LL-17);
  if(!pro)for(const s of [-1,1]){const e=dirG(l,s*13.6,-4.4,0,[s,0,0]);for(let n=0;n<13;n++){const b1=box(7.4,.9,.5,BLK);b1.rotation.z=n%2?.7:-.7;put(e,b1,-s*(22+n*6),0,0)}}}
 part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
return {root}};
