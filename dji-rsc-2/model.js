/* DJI RSC 2, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the underside of the grip, z = the right side of the camera (the tilt motor).
 The pan axis is x = 0, z = 0. Sizes come from the diagram on p. 5, the front view on p. 9 and the rear and left views on p. 11 of the manual,
 scaled by the centimetre marks on the lower plate and the printed size of 400 x 185 x 175 mm. */
const RSC2=(k)=>{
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
const root=G(k.scene,0,-200,0);base=root;
const Rz=(p,x,y,z)=>G(p,x,y,z),Lz=(p,x,y,z)=>{const g=G(p,x,y,z);g.rotation.y=Math.PI;return g}; /* Lz faces -z, its x runs to the rear */
const rrect=(w,h,r,n=6)=>[[1,1,0],[-1,1,90],[-1,-1,180],[1,-1,270]].flatMap(([a,b,s])=>arc(a*(w/2-r),b*(h/2-r),r,s,s+90,n));
/* open or closed padlock, as printed on the gimbal */
const padlock=(p,x,y,open,h=3.4)=>{const g=G(p,x,y,0);put(g,box(h*.62,h*.55,.12,WHITE),0,-h*.2,0);const w=.35,r=h*.2;for(const a of arc(0,0,r,0,180,8))put(g,cyl(w/1.6,.12,WHITE,{seg:6}),a[0]+(open?-h*.34:0),a[1]+h*.18,-.06);return g};
const arrow=(p,x,y,l,ends=2)=>{const g=G(p,x,y,0);put(g,box(l,.35,.12,WHITE));for(const s of ends==2?[-1,1]:[1]){const a=pl([[0,.8],[1.8,0],[0,-.8]],.12,WHITE,0);if(s<0)a.rotation.z=Math.PI;put(g,a,s*l/2,0,-.06)}return g};

const LEV=k.mat('#54585b',{metalness:.35,roughness:.45});
/* arm with a constant many-sided section, swept along a path in the x-y plane; section points = [across (z), height] */
const beam=(P,sec,m)=>{const L=[];for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);L.push([P[i],-(b[1]-a[1])/l,(b[0]-a[0])/l])}
 const g=new T.Group,n=sec.length;for(let j=0;j<n;j++){const a=sec[j],b=sec[(j+1)%n],v=[],ix=[];L.forEach(([p,nx,ny],i)=>{for(const s of [a,b])v.push(p[0]+nx*s[1],p[1]+ny*s[1],s[0]);if(i){const k=i*2;ix.push(k-2,k-1,k,k-1,k+1,k)}});g.add(surf(v,ix,m))}
 for(const e of [0,L.length-1]){const [p,nx,ny]=L[e],v=[p[0],p[1],0];sec.forEach(s=>v.push(p[0]+nx*s[1],p[1]+ny*s[1],s[0]));const ix=[];for(let i=0;i<n;i++)ix.push(0,1+i,1+(i+1)%n);g.add(surf(v,ix,m))}return g};
const bend=(cx,cy,R,a)=>{const t=Math.tan(a/2)*R;return Array.from({length:10},(_,i)=>{const h=i/9*a;return [cx+t-R*Math.sin(h),cy+R*(1-Math.cos(h))]})};
const vknob=(r,h)=>{const g=knurl(r,h,40,KN,{w:.6,d:.7,gap:.5});put(g,ring(r-1,r-2.4,.5,MET),0,0,h);put(g,cyl(r-2.4,.2,DARK),0,0,h);return g};
/* ---------- grip with the battery ---------- */
{const g=G(root),GZ=17.4,q0=a=>a.map(([y,x0,x1])=>[y,x0,x1,-GZ,GZ,3.4]);
 g.add(solid(q0([[15.4,-27.7,23],[17,-27.7,22.4],[21,-27.6,19],[25,-27.6,18],[60,-27.6,18],[96,-27.6,18],[102,-28,19.4],[106,-29.4,23],[109,-31,27],[111.6,-32,28.4]]),RUB));for(const s of [-1,1])put(g,rb(8,88,1,.5,BODY,.2),-6.2,62,s>0?GZ-.8:-GZ-.2);
 {const t=txt('RONIN',7.2);t.rotation.z=-Math.PI/2;Lz(g,-19,37,-GZ-.05).add(t)}
 g.add(solid([[0,-27,22.8,-GZ+.6,GZ-.6,3.2],[2,-27.7,23.5,-GZ-.1,GZ+.1,3.2],[8,-27.7,23.5,-GZ-.1,GZ+.1,3.2],[15,-27.7,23.5,-GZ-.1,GZ+.1,3.2]],BODY));{const u=dirG(g,0,0,0,[0,-1,0]);u.add(ring(8,3.4,.4,MET));u.add(cyl(3.3,.3,BLK))}part('grip',g,{zoom:15,n:[1,0,.4]})}
/* ---------- control head ---------- */
{const g=G(root);g.add(solid([[109.4,-33,28.4,-19.6,19.6,4],[112,-34,28.8,-20.2,20.2,4],[121,-34,27,-20.6,20.6,4],[122.4,-34,17,-20.6,20.6,4],[140,-34,17,-21,21,4],[142,-34,30,-21.4,21.4,3.6],[150,-33,34,-22.4,22.4,3],[160,-31,33,-23.4,23.4,2.6],[167,-28,28.6,-25.2,25.2,2.2],[171,-26.4,26.4,-26.2,26.2,2],[174,-26.2,26.2,-26.2,26.2,2]],BODY,72,4));
 const m=dirG(g,0,173.6,0,[0,1,0]);m.add(cyl(26.2,13.4,MOT,{seg:96}));put(m,cyl(25.2,1,BLK,{seg:96}),0,0,13.2);{const t=dirG(m,24.4,-9.4,8,[.932,-.362,0],[0,0,1]);t.add(txt('RONIN-SC2',3.4))}part('panm',m,{zoom:10,n:[-.4,-1,.1]});
 /* rear housing */
 const P=dirG(g,-33,0,0,[-1,0,0]);P.add(pl([[-17,172],[17,172],[20.6,168.4],[20.6,144],[21.4,138],[21.4,122],[19.6,117],[12,110.6],[6,109],[-6,109],[-12,110.6],[-19.6,117],[-21.4,122],[-21.4,138],[-20.6,144],[-20.6,168.4]],2.6,BODY,.9));
 const s=G(P,-1.5,157,2.6);put(s,rb(29,21.6,.9,2.6,BLK,.3));const d=k.screen(24*S,12*S,800,(c,w,h,st)=>RSC2_UI.draw(c,w,h,st));put(s,d,0,-1,1);part('screen',s,{zoom:7});
 const j=G(P,-8,130.4,2.6);j.add(ring(11.6,7.4,1.2,DARK));for(let i=0;i<4;i++){const a=i*Math.PI/2,t=box(.4,1.8,.3,LIGHT);t.rotation.z=a;put(j,t,-Math.sin(a)*10.4,Math.cos(a)*10.4,1.2)}j.add(cyl(7.6,.4,BLK));put(j,cyl(3,3.6,DARK));{const h=G(j,0,0,3);h.add(cyl(5.4,1.6,MID,{top:5}));for(let i=-2;i<3;i++)for(let n=-2;n<3;n++)if(i*i+n*n<6)put(h,box(1,1,.7,KN),i*1.55,n*1.55,1.5)}part('joy',j,{zoom:7});
 const mk=(id,x,y)=>{const b=G(P,x,y,2.6);b.add(ring(6.6,5,1,DARK));const c=G(b);c.add(cyl(4.8,3,MID,{top:4.5}));part(id,c,{press:.03,zoom:7});return c};mk('rec',14.6,138.6);put(mk('mbtn',14,123.4),txt('M',3.8),0,0,3.1);
 /* left side: side dial and back button */
 {const l=Lz(g,-18.8,151,-20.6);l.add(rb(8.6,24,.6,3.6,DARK,.2));const w=dirG(l,-2.6,0,-5.4,[1,0,0],[0,1,0]);w.add(cyl(8.8,5.2,KN,{seg:36}));for(let i=0;i<32;i++){const a=i/32*2*Math.PI,b=box(.7,1,5,KN);b.rotation.z=a+Math.PI/2;put(w,b,Math.cos(a)*8.9,Math.sin(a)*8.9,2.6)}part('sdial',w,{zoom:7,n:[-.9,.1,.3]})}
 {const l=Lz(g,-18.6,131,-20.7);l.add(cyl(6.6,1.4,BODY));put(l,ring(5,4,.5,BLK),0,0,1.3);const b=G(l,0,0,1.2);b.add(cyl(3.9,1.1,MID));put(b,box(3,.45,.2,WHITE),.3,.8,1.1);put(b,pl([[-1,0],[.6,1.2],[.6,-1.2]],.15,WHITE,0),-1.3,.8,1.1);put(b,box(.45,1.8,.2,WHITE),1.6,0,1.1);put(b,box(2.4,.45,.2,WHITE),.6,-.8,1.1);part('back',b,{press:.02,zoom:7})}
 /* right side: USB-C and power button */
 {const r=G(g,-24.6,160,22.2);r.add(k.frame(5*S,11.6*S,.6*S,.6*S,2.4*S,DARK));put(r,rb(3.8,10.4,.2,1.8,BLK,0),0,0,.1);put(r,box(.8,6.4,.5,MET),0,0,.3);part('usbc',r,{zoom:7})}
 {const r=G(g,-21.4,143.6,20.6);r.add(cyl(7,2.6,BODY));put(r,ring(4.6,3.8,.5,BLK),0,0,2.5);const b=G(r,0,0,2.4);b.add(cyl(3.7,1.1,MID));put(b,ring(1.7,1.4,.2,WHITE),0,0,1);put(b,box(1.1,1.2,.3,MID),0,1.5,1.1);put(b,box(.35,1.7,.2,WHITE),0,1.3,1.3);part('power',b,{press:.02,zoom:7})}
 /* M4/NATO ports */
 const oct=[[4.7,12.8],[-4.7,12.8],[-10.2,6.6],[-10.2,-6.6],[-4.7,-12.8],[4.7,-12.8],[10.2,-6.6],[10.2,6.6]];
 for(const s of [1,-1]){const e=(s>0?G:Lz)(g,0,156,s*20);e.add(pl(oct.map(([x,y])=>[x*.84,y*.88]),6.6,BODY,.3));put(e,pl(oct,4,MID,.7),0,0,6.4);put(e,ring(7,6.4,.3,BLK),0,0,10.3);put(e,cyl(6.3,.4,MET2),0,0,10.2);put(e,box(12,1.5,.3,BLK),0,0,10.6);for(const m of [1,-1]){put(e,cyl(1.7,.3,BLK),0,m*10.2,10.3);put(e,ring(2.3,1.7,.3,MET),0,m*10.2,10.3);put(e,txt('M4',1.7),s*4.7,m*8,10.45)}part(s>0?'nato':'rsa',e,{zoom:8})}
 /* front dial and trigger */
 const D=dirG(g,18.2,124.4,0,[-.2,.98,0],[1,0,0]);D.add(knurl(11.4,11.4,64,KN,{w:.6,d:.8,gap:.4}));put(D,cyl(11,1,MID,{seg:72}),0,0,-1);put(D,cyl(11.2,2.4,MID,{seg:72}),0,0,11.6);part('dial',D,{zoom:8,n:[1,0,.35]});
 const t=G(g,0,0,-6);t.add(pl([[27,122],[28.6,121.6],[31.4,111.6],[33,110],[32.6,107],[30.4,106.4],[27,109]],12,MID,.7));{const e=dirG(t,30.8,115.6,6,[.95,.3,0]);e.add(rb(6,1.1,.3,.5,BLK,.1))}part('trig',t,{zoom:7,n:[1,0,.3]});
 {const n=txt('FOCUS/ZOOM',2.1);put(g,n,12,115.4,20.4)}
 /* fold hinge at the front with the lock knob */
 {const h=G(g);h.add(pl([[24,168.6],[37,168],[44,165],[48,157],[47,148],[42,142.6],[34,141],[24,143]],46,BODY,3));h.children.at(-1).position.z=-23*S;put(h,cyl(11.4,59,BODY,{seg:72}),37,156,-31);const c=G(h,37,156,28);c.add(cyl(9.4,1.6,CAP,{seg:64}));put(c,ring(10.2,9.4,1,BLK),0,0,0);
  const L=Lz(g,37,156,-31.4);L.add(cyl(10.6,1.2,DARK));const w=G(L,0,0,1.2);w.add(cyl(10,10.4,MID,{seg:64}));put(w,rb(5.4,24,13,1.6,MID,.7),0,12.4,-1.4);put(w,cyl(3,.3,MET),0,0,10.4);put(w,cyl(1.4,.5,BLK,{seg:6}),0,0,10.4);for(let i=0;i<22;i++){const a=(200+i*6)*rad;put(w,cyl(.25,.1,WHITE,{seg:6}),Math.cos(a)*6.4,Math.sin(a)*6.4,10.4)}padlock(G(w,0,0,10.4),-6.8,.4,true,2.4);padlock(G(w,0,0,10.4),7,.4,false,2.4);part('foldknob',w,{zoom:8,n:[.5,.15,.9]})}
 part('head',g,{zoom:12,n:[-1,.2,.5]})}
/* ---------- pan axis ---------- */
const up=G(root),A2=.967;
{const sec=[[-9,-6],[9,-6],[15.3,-2.6],[15.3,3],[11.5,6],[-11.5,6],[-15.3,3],[-15.3,-2.6]],a=G(up),cy=195;a.add(beam([[39.4,cy],[20,cy],...bend(-43.6,cy,24,A2),[-60.5,219.5],[-74,239.1]],sec,BODY));
 {const e=dirG(a,39.45,cy,0,[1,0,0]);e.add(pl(sec.map(([z,y])=>[z*.86,y*.8]),.8,MID,.2))}for(let i=0;i<6;i++)for(const m of [1,-1])put(a,box(.35,.1,i%2?1.4:2.6,WHITE),-21.5-i*2.5,cy+6.05,m*8);for(const x of [24,28,32])put(a,cyl(.8,.1,WHITE,{seg:12}).rotateX(-Math.PI/2),x,cy+6,0);
 {const e=dirG(a,-66.6,228.4,0,[-.567,.823,0],[.823,.567,0]);e.add(rb(35,16,25,3,BODY,1));put(e,rb(31,23,10,3,BODY,1),0,-3,19);for(const s of [-1,1]){const q=dirG(e,s*6.6,7.9,13,[0,1,0],[0,0,1]);q.add(cyl(3.2,1,DARK));put(q,cyl(2.3,1.2,MET),0,0,.8);put(q,cyl(1.1,.3,BLK,{seg:6}),0,0,2);put(e,rb(.6,1.4,20,.2,DARK,.05),s*17.4,0,3)}}part('panarm',a,{zoom:11,n:[0,0,-1]});
 const c=G(up);c.add(pl([[-20,188.4],[20,188.4],[20,200.6],[17.6,203],[-17.6,203],[-20,200.6]],44,BODY,1));c.children[0].position.z=-22*S;{const r=dirG(c,0,186.8,0,[0,1,0]);r.add(cyl(25.8,2.2,BODY,{seg:96}))}
 {const t=dirG(c,0,203.05,0,[0,1,0],[1,0,0]);t.add(rb(26,24,.3,3,BLK,.05));for(const s of [-1,1]){const e=pl(s<0?[[-11,-9],[4,-9],[-11,8]]:[[11,9],[-4,9],[11,-8]],.3,CAP,.05);put(t,e,0,0,.3)}}part('panc',c,{zoom:9,n:[.8,.6,.5]});
 const kn=Lz(up,0,196.4,-22);kn.add(cyl(4,3,DARK));put(kn,vknob(8.6,10),0,0,2);part('panlev',kn,{zoom:8});
 const s=G(up,-2,195.2,22);put(s,rb(26,10.4,.6,1.6,DARK,.2));put(s,rb(6,9.4,.7,2.8,BLK,.2),5,0,.3);for(let i=0;i<4;i++)put(s,cyl(2.8-i*.35,.9,MID),5,1.6,.9+i*.85);padlock(G(s,0,0,.6),-3,2.2,true,2.6);padlock(G(s,0,0,.6),-3,-2.6,false,2.6);part('panlock',s,{zoom:7,n:[0,.25,1]})}
/* ---------- roll axis ---------- */
const TX=22,TY=352,RV=7.7,R=G(up,-108,253,0);R.rotation.z=Math.atan2(.567,.823);
{const m=dirG(R,0,0,0,[1,0,0]);put(m,cyl(26.6,17.4,MOT,{seg:96}),0,0,7.4);put(m,cyl(21,7.4,MOT,{top:26.6,seg:96}));const c=dirG(R,.1,0,0,[-1,0,0]);c.add(cyl(14.4,.4,CAP,{seg:80}));c.add(ring(21,19.8,.3,BLK));for(const a of [90,210,330]){const h=G(m);h.rotation.z=a*rad;const e=dirG(h,26,0,20,[1,0,0],[0,0,1]);e.add(rb(7.4,12,1.2,3.6,BODY,.5));put(e,rb(4,8,.2,2,DARK,.05),0,.4,1.15)}part('rollm',m,{zoom:11,n:[0,0,-1]});
 const g=G(R);{const r=dirG(g,24.8,0,0,[1,0,0]);r.add(cyl(25.8,1,BLK,{seg:80}));put(r,cyl(26.6,3.4,BODY,{seg:96}),0,0,1)}const w=dirG(g,39,0,0,[1,0,0]);const sh=k.shape([[-13,-19],[13,-19],[20,-12],[20,12],[13,19],[-13,19],[-20,12],[-20,-12]].map(p=>p.map(a=>a*S)));for(const h of [[[-12,12],[4,12],[-12,-6]],[[12,-12],[-4,-12],[12,6]]]){const q=new T.Path;h.forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x*S,y*S));q.closePath();sh.holes.push(q)}w.add(k.ext(sh,3.4*S,BODY,.4*S));for(const [x,y] of [[-15.4,13.6],[15.4,13.6],[-15.4,-13.6],[15.4,-13.6]])screw(w,x,y,3.7,2.1,DARK);for(const s of [-1,1])put(g,rb(12,5,40,1.4,BODY,.6),34,s*16.4,-20);part('rollc',g,{zoom:9,n:[.9,.3,-.3]});
 const kn=dirG(R,34,18.6,0,[0,1,0]);kn.add(cyl(4,3,DARK));put(kn,vknob(8.6,10),0,0,2);part('rolllev',kn,{zoom:8,n:[0,-1,.5]});
 /* roll arm: across behind the camera, a slanted bend, then along the right side up to the tilt motor */
 const a=G(R),sec=[[29.6,-41,38.4,-41,0],[29.6,46,38.4,43,0],[31.4,52,40.4,48,.5],[38,59.5,46,51.8,1.8],[62,80.5,68,71,6],[69,86.8,74,75.6,7],[76,89.4,79,77.3,RV],[130,89.4,130,77.3,RV]],hv=13.4;
 const strip=(f0,f1)=>{for(let i=0;i<sec.length-1;i++){const p=[f0(sec[i]),f1(sec[i]),f0(sec[i+1]),f1(sec[i+1])];a.add(surf(p.flat(),[0,1,2,1,3,2],BODY))}},o1=(s,q)=>[s[0],s[4]+q*hv,s[1]],i1=(s,q)=>[s[2],s[4]+q*hv,s[3]];strip(s=>o1(s,-1),s=>o1(s,1));strip(s=>i1(s,-1),s=>i1(s,1));strip(s=>o1(s,1),s=>i1(s,1));strip(s=>o1(s,-1),s=>i1(s,-1));{const s=sec[0];a.add(surf([o1(s,-1),o1(s,1),i1(s,-1),i1(s,1)].flat(),[0,1,2,1,3,2],BODY));const e=dirG(a,34,0,-41,[0,0,-1]);e.add(rb(8,25,1.2,3,MID,.5))}
 {const e=dirG(a,38.5,0,0,[1,0,0]);for(let i=0;i<=11;i++)for(const y of [-6,6])put(e,box(.35,i%2?1.4:2.6,.1,WHITE),27-i*5,y,.02);for(const x of [-28,28])put(dirG(a,29.55,-2,x*1.07,[-1,0,0]),rb(20,6,.3,2.8,BLK,.1),0,0,0)}
 {const dx=62-38,dz=80.5-59.5,l=Math.hypot(dx,dz),o=dirG(a,51.5,4.2,71.2,[-dz/l,0,dx/l],[-.12,1,0]);put(o,txt('RONIN',13.4),0,0,.15)}
 /* neck around the arm, up to the motor */
 {const cu=164.2,q=[];const s0=cu-54;q.push([s0,RV-14.6],[s0,RV+14.6]);for(let i=0;i<=14;i++){const t=i/14;q.push([s0+18+t*(cu-6-s0-18),RV+14.6+12*t*t*(3-2*t)])}for(let i=14;i>=0;i--){const t=i/14;q.push([s0+18+t*(cu-6-s0-18),RV-14.6-12*t*t*(3-2*t)])}put(a,pl(q,15,BODY,1.2),0,0,76);const e=G(a,cu-34,RV,91);e.add(rb(24,20,.5,3,BODY,.2));for(const v of [7,-7]){const s=dirG(a,s0+9,RV+v,75.9,[0,0,-1]);s.add(cyl(3.2,.6,DARK));put(s,cyl(2.3,.8,MET),0,0,.4);put(s,cyl(1.1,.3,BLK,{seg:6}),0,0,1.1)}}
 part('rollarm',a,{zoom:12,n:[-.2,.1,1]});
 const l=dirG(R,31.6,-6,-25.4,[.2,-.35,-.92],[0,.93,-.35]);put(l,rb(5.6,11,.8,2.6,BLK,.2));for(let i=0;i<4;i++)put(l,cyl(3.6-i*.6,.9,MID),0,1.6,.7+i*.85);put(l,cyl(.8,.3,BLK,{seg:6}),0,1.6,4.2);part('rolllock',l,{zoom:7})}
/* ---------- tilt axis ---------- */
{const g=G(up,TX,TY,0);put(g,cyl(26.6,18,MOT,{seg:96}),0,0,81);put(g,cyl(26.6,7,MOT,{top:20,seg:96}),0,0,99);put(g,cyl(13.4,.4,CAP,{seg:80}),0,0,106);put(g,ring(20,18.8,.3,BLK),0,0,105.9);put(g,cyl(25.6,1,BLK,{seg:96}),0,0,80);for(const a of [60,180,300]){const h=G(g);h.rotation.z=a*rad;const e=dirG(h,26,0,83,[1,0,0],[0,0,-1]);e.add(rb(6.4,11,1.2,3.1,BODY,.5));put(e,rb(3.4,7.4,.2,1.7,DARK,.05),0,.4,1.15)}part('tiltm',g,{zoom:11});
 const c=G(up,TX,TY,0);put(c,cyl(26.6,6.6,BODY,{seg:96}),0,0,73.4);const A=arc(0,0,26.8,-49,49,16),B=arc(0,0,26.8,131,229,16),sh=k.shape([...A,...B].map(p=>p.map(a=>a*S)));for(const h of [[[-11,13],[8.4,13],[-11,-7]],[[11,-13],[-8.4,-13],[11,7]]]){const q=new T.Path;h.forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x*S,y*S));q.closePath();sh.holes.push(q)}put(c,k.ext(sh,2.6*S,BODY,.3*S),0,0,61);
 for(const s of [-1,1])put(c,pl((s>0?arc(0,0,26.8,-49,49,16):arc(0,0,26.8,131,229,16)).concat(s>0?[[13.4,20.2],[13.4,-20.2]]:[[-13.4,-20.2],[-13.4,20.2]]),9.6,BODY,.3),0,0,63.8);for(const [x,y] of [[-18.6,13],[18.6,13],[-18.6,-13],[18.6,-13]])screw(Lz(c,x,y,60.7),0,0,0,2.1,DARK);part('tiltc',c,{zoom:9,n:[-.3,.1,-1]});
 const kn=dirG(up,TX+26,TY,67.4,[1,0,0]);kn.add(cyl(4,3,DARK));put(kn,vknob(8.6,11),0,0,2);part('tiltlev',kn,{zoom:8,n:[-.5,.1,1]});
 const l=dirG(up,TX-25.6,TY+6,68.4,[-.97,.24,0],[.24,.97,0]);put(l,rb(11.4,5.6,.8,2.6,BLK,.2),0,0,0);for(let i=0;i<4;i++)put(l,cyl(3-i*.4,.9,MID),-2.6,0,.6+i*.85);put(l,cyl(.8,.3,BLK,{seg:6}),-2.6,0,4);padlock(G(l,0,0,.4),-2.6,-6.6,true,2.6);padlock(G(l,0,0,.4),3,-6.6,false,2.6);part('tiltlock',l,{zoom:7,n:[-.2,.2,1]});
 /* tilt arm: goes down beside the camera and bends to under it */
 const a=G(up),X0=TX-12.5,L=[[68.2,399],[68.2,320],...Array.from({length:12},(_,i)=>{const h=i/11*Math.PI/2;return [68.2-30*(1-Math.cos(h)),320-33*Math.sin(h)]}),[-4,287]],q=dirG(a,X0,0,0,[1,0,0],[0,1,0]);/* local x = -z */
 {const o=[],n=[];L.forEach((p,i)=>{const u=L[Math.max(0,i-1)],v=L[Math.min(L.length-1,i+1)],l=Math.hypot(v[0]-u[0],v[1]-u[1]),nx=-(v[1]-u[1])/l*5.2,ny=(v[0]-u[0])/l*5.2;o.push([-(p[0]+nx),p[1]+ny]);n.push([-(p[0]-nx),p[1]-ny])});q.add(pl([...o,...n.reverse()],25,BODY,1))}
 {const n=Lz(a,TX,0,62.95);for(let i=0;i<=16;i++)for(const s of [-1,1])put(n,box(i%2?2:3,.35,.1,WHITE),s*4.4,391-i*5,.02);for(let i=0;i<=8;i++)put(n,txt(String(i),2.6),0,391-i*10,.05)}
 {const e=dirG(a,X0,0,0,[1,0,0],[0,1,0]);put(e,pl([[-73.4,314],[-62,292],[-50,281.6],[-44,281.6],[54,281.6],[54,274.4],[-47,274.4],[-54,276],[-61,281],[-73.4,297]],27,BODY,1),0,0,-1);
  const s=G(a,TX,309,73.4);s.add(rb(21,28,1.2,2.4,BODY,.4));for(const x of [-7,7])screw(s,x,10.4,1.2,1.7,DARK);const t1=txt('Antenna inside',1.7),t2=txt('Do not obstruct',1.7);for(const [t,x] of [[t1,2],[t2,5]]){t.rotation.z=Math.PI/2;put(s,t,x,-3,1.25)}}
 const f=dirG(a,X0+26,278,0,[1,0,0],[0,1,0]);for(const [id,z,t] of [['rss',32,'RSS'],['mport',16.4,'II'],['cport',1,'I']]){const u=G(f,-z,0,.1);u.add(k.frame(11.4*S,5*S,.6*S,.6*S,2.4*S,DARK));put(u,rb(10.2,3.8,.1,1.8,BLK,0),0,0,.1);put(u,box(6.4,.8,.4,MET),0,0,.3);const x=txt(t,2);put(f,x,id=='rss'?-z-9.6:-z+8.6,0,.12);part(id,u,{zoom:7})}
 part('tiltarm',a,{zoom:11,n:[-.4,.1,-1]});
 /* camera mounting plate on the arm */
 const p=G(up);put(p,rb(53,11.4,30,2,BODY,.8),17.3,288.8,-31);put(p,rb(34,11.4,36,2.4,BODY,.8),17.3,288.2,-66);{const e=dirG(p,17.3,288.2,-66,[0,0,-1]);e.add(rb(33,10.6,1.4,4,MID,.5))}
 {const e=dirG(p,-9,0,0,[1,0,0]);e.add(pl([[1,283],[1,300.6],[5.4,300.6],[8,294.6],[50,294.6],[53,298.8],[63.6,298.8],[63.6,283]],53,BODY,.7))}
 {const b=G(p,30,291.6,-1.2);b.add(cyl(3.2,1,DARK));put(b,cyl(2.7,7,SIL,{top:2.4}));part('platebtn',b,{press:.03,zoom:6,n:[.55,.2,1]})}part('platearm',p,{zoom:11,n:[-.4,.5,-.8]});
 const l2=Lz(up,9,300,-57);l2.add(cyl(4.6,2,MID));{const h2=G(l2);put(h2,cyl(4.4,3,LEV),0,0,1.4);h2.add(pl([[0,3.4],[-29,3.4],[-32,1.4],[-32,-3],[-29,-3.8],[-24,-3.4],[-20,-.8],[0,-.8]],3,LEV,.6));h2.children.at(-1).position.z=1.4*S;put(h2,cyl(1.8,.3,MET),0,0,4.4)}part('lowlev',l2,{zoom:8,n:[0,.15,1]});{const n2=Lz(up,6,290,-63.7);padlock(n2,-7.4,0,false,2.8);padlock(n2,6,0,true,2.8);arrow(n2,-.6,-.4,6)}
 const l3=dirG(up,2,282.8,-30,[0,-1,0],[0,0,1]);l3.add(cyl(5,3,MID));{const h=G(l3);put(h,cyl(4.6,3.4,LEV),0,0,2);h.add(pl([[0,3.6],[0,-3.6],[24,-2.4],[26,-6],[28,-6],[28,2.4],[24,3.6]].map(([x,y])=>[-x,y]),3,LEV,.6));h.children.at(-1).position.z=2.2*S;put(h,cyl(1.7,.3,MET),0,0,5.4)}l3.updateWorldMatrix(true,true);part('botlev',l3,{zoom:8,n:[-.3,-.4,1]});
/* lower quick-release plate, slides front to rear */
 const Q=G(up,8.7,2.4,0),q1=G(Q),zq=-29.4;{const e=dirG(q1,-43,0,zq,[1,0,0]);e.add(pl([[-24,292],[24,292],[24,295.4],[16.5,302.6],[-16.5,302.6],[-24,295.4]],128.5,MID,.5))}
 {const t=dirG(q1,55,302.65,zq,[0,1,0],[1,0,0]);t.add(rb(8,42,.2,3.6,BLK,.05));for(const x of [-12,12])put(t,box(.3,46,.1,LIGHT),x,0,0)}
 {const f=dirG(q1,85.55,0,zq,[1,0,0]);for(const x of [-9,0,9])put(f,cyl(2,.3,BLK),x,296.6,0);for(const s of [-1,1]){put(f,txt('M4',2.2),s*4.6,300.2,.05);for(const x of [1.6,7.6])put(f,box(1.4,.25,.1,WHITE),s*x,300.2,.05);put(f,box(.25,1.4,.1,WHITE),s*8.2,299.6,.05)}put(f,box(.25,1.4,.1,WHITE),0,299.6,.05)}
 {const n3=Lz(q1,0,297.4,zq-24.05);for(let i=0;i<=10;i++){put(n3,box(.35,1.4,.1,WHITE),-78.8+i*10,1.6,.02);put(n3,txt(String(i),2.1),-78.8+i*10,-1,.04)}}
 part('lowplate',q1,{zoom:10,n:[1,.6,0]});
 /* holder of the upper plate, the upper plate, its lever and the lens guide */
 const b=G(Q);put(b,rb(8,14,46,1.2,BODY,.6),-39,302,zq-23);put(b,rb(6,6.4,44,1.2,BODY,.6),4.6,305.8,zq-22);put(b,rb(40,3,44,1,BODY,.5),-16,303,zq-22);{const f=Lz(b,-39,298.4,zq-23.1);const s=G(f);s.add(cyl(2.7,1,MID));put(s,ring(3.1,2.7,.4,BLK),0,0,0)}
 const UT=true?319.4:315.6,SY=true?311.4:312.4,u=G(Q);{const e=dirG(u,-29.8,0,zq,[1,0,0]);e.add(pl([[-19,303.4],[19,303.4],[19,304],[25.6,309.4],[25.6,UT],[-25.6,UT],[-25.6,309.4],[-19,304]],29.4,MID,.5));}
 {const e=Lz(u,0,0,zq-19);e.add(pl([[-4.6,303.4],[35,303.4],[35,304.4],[29.8,309.6],[.4,309.6],[-4.6,304.4]],1.2,BODY,.3))}
 {const t=dirG(u,-15.1,UT,zq,[0,1,0],[1,0,0]);for(const s of [-1,1])for(const m of [-1,1]){const w=G(t,s*16.8,m*7.6,0);w.add(rb(16,12,.4,1.4,RUB,.1));for(let i=0;i<7;i++){const x=box(.5,9,.3,BLK);x.rotation.z=-.7;put(w,x,-4.6+i*1.55,0,.3)}}t.add(rb(26,8,.25,3.6,DARK,.05));const c1=G(t);c1.add(cyl(4.6,.8,MET));put(c1,cyl(3.1,6,MET,{seg:24}),0,0,.6);for(let i=0;i<5;i++)put(c1,ring(3.35,3,.35,MET),0,0,1.6+i*1);part('camscrew',c1,{zoom:8,n:[0,0,1]})}
 part('upplate',u,{zoom:9,n:[0,1,0]});
 const w=dirG(Q,-43,308.6,zq+17,[-1,0,0]);w.add(cyl(3.8,2.6,DARK));put(w,cyl(4.4,3.4,LEV),0,0,2);w.add(pl([[0,4.4],[-31,4.4],[-34,1.4],[-34,-3.2],[-30,-3.4],[-25,.2],[0,-3]],3,LEV,.6));w.children.at(-1).position.z=2.2*S;put(w,cyl(1.8,.3,MET),0,0,5.4);{const f=dirG(Q,-43,301,zq-16,[-1,0,0]);f.add(ring(3.4,2.9,.4,BLK));const s=G(f);s.add(cyl(2.8,1.4,MID));part('uplock',s,{press:.02,zoom:7})}part('uplev',w,{zoom:8});put(b,rb(.1,.1,.1,.02,BODY,0),-39,302,zq);part('qrbase',b,{zoom:9,n:[-1,.5,0]});
}
/* ---------- tripod ---------- */
{const g=G(root);const h=dirG(g,-2.6,0,0,[0,-1,0]);h.add(cyl(17.4,3,DARK,{seg:64}));put(h,cyl(17.8,14.4,BODY,{top:16.8,seg:64}),0,0,2);
 const dn=true?.2:.13,LL=true?131:135;for(let i=0;i<3;i++){const a=(i*120+1)*rad,sx=Math.sin(a),cz=Math.cos(a),l=dirG(g,-2.6+sx*15,-10,cz*15,[sx,-dn,cz],[0,1,0]),q=true?1:1.08;
  l.add(skin([[0,-10,10,-6.6,5.6],[12,-12.6,12.6,-6.6,6.6],[60,-13,13,-6.4,6.4],[LL-14,-13,13,-5.6,6.2],[LL-6,-12.4,12.4,-7.6,5.6],[LL,-9.4,9.4,-7.6,2]].map(([w,x0,x1,y0,y1])=>Array.from({length:28},(_,j)=>{const t=j/28*2*Math.PI;return [((x0+x1)/2+pw(Math.cos(t),4)*(x1-x0)/2)*q,(y0+y1)/2+pw(Math.sin(t),4)*(y1-y0)/2,w]})),BODY));
  const tp=dirG(l,0,6.35,LL/2+2,[0,1,0],[0,0,-1]);tp.add(rb(17*q,LL-34,.5,3,true?MID:RUB,.2));put(l,rb(20,3,14,1.2,RUB,.5),0,-7.8,LL-17);
  if(false)for(const s of [-1,1]){const e=dirG(l,s*13.6,-4.4,0,[s,0,0]);for(let n=0;n<13;n++){const b1=box(7.4,.9,.5,BLK);b1.rotation.z=n%2?.7:-.7;put(e,b1,-s*(22+n*6),0,0)}}}
 part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
return {root}};
