/* DJI Ronin-S, 3D model. Scale: 0.025 units per mm. x = forward (lens side), y = up with 0 = the underside of the grip, z = the right side of the camera (the tilt motor).
 The pan axis is x = 0, z = 0. Sizes come from the side view on p. 10, the rear view on p. 9, both views on p. 4 and the focus wheel drawings on p. 27 and 28 of the manual,
 scaled by the centimetre marks on the camera plate. */
const RONINS=(k)=>{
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
const lathe=(P,m)=>{const g=new T.LatheGeometry(P.map(([r,y])=>new T.Vector2(Math.max(r,1e-5),y)),72);g.rotateX(Math.PI/2);const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;return o};
const LEVM=k.mat('#a9aeb1',{metalness:.6,roughness:.38});
/* twist lever along +z: neck, round head and a handle that points at angle a */
const lever=(p,a,h=11,neck=4,L=16)=>{const g=new T.Group;p.add(g);g.add(cyl(3.4,neck+1,MET2));const w=G(g,0,0,neck);w.add(cyl(5.6,h-neck,LEVM));const s=Math.sin(a),c=Math.cos(a),P=[[0,-4],[8,-1.9],[L-2.2,-1.9],[L-.6,-1.3],[L,0],[L-.6,1.3],[L-2.2,1.9],[8,1.9],[0,4]].map(([x,y])=>[x*c-y*s,x*s+y*c]);put(w,pl(P,h-neck-1.6,LEVM,.7),0,0,.6);put(w,ring(4.4,3.3,.3,MET2),0,0,h-neck);put(w,cyl(3.2,.25,DARK),0,0,h-neck);for(const r of [.5,.5+Math.PI/2]){const b=box(3.6,.7,.2,MET);b.rotation.z=r;put(w,b,0,0,h-neck+.3)}return g};
const cutout=(P,holes,d,m,b=.3)=>{const sh=k.shape(P.map(p=>p.map(a=>a*S)));for(const h of holes){const q=new T.Path;h.forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x*S,y*S));q.closePath();sh.holes.push(q)}return k.ext(sh,d*S,m,b*S)};
const pill=(x0,x1,r,y=0)=>[...arc(x1,y,r,-90,90,8),...arc(x0,y,r,90,270,8)];
const smooth=(P,r=6)=>P.flatMap((p,i)=>{if(!i||i==P.length-1)return [p];const a=P[i-1],b=P[i+1],la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),q=Math.min(r,la*.48),s=Math.min(r,lb*.48),A=[p[0]+(a[0]-p[0])*q/la,p[1]+(a[1]-p[1])*q/la],B=[p[0]+(b[0]-p[0])*s/lb,p[1]+(b[1]-p[1])*s/lb];return Array.from({length:7},(_,j)=>{const t=j/6;return [(1-t)**2*A[0]+2*t*(1-t)*p[0]+t*t*B[0],(1-t)**2*A[1]+2*t*(1-t)*p[1]+t*t*B[1]]})});
const mscrew=(p,r,l)=>{for(const a of l)screw(p,Math.cos(a*rad)*r,Math.sin(a*rad)*r,0,2.5,MET2)};
/* ---------- grip with the battery ---------- */
{const g=G(root),W=17.4;
const E0=2.3;g.add(solid([[0,-32.6,17,-17.6,17.6,E0],[1.6,-33.5,18,-18.4,18.4,E0],[21,-33.5,18,-18.4,18.4,E0],[24,-33.3,17,-18.2,18.2,E0],[30,-32.6,13.9,-W,W,E0],[34,-32.5,13.6,-W,W,E0],[150,-32.5,13.9,-W,W,E0]],BODY,72));
 g.add(solid([[5.6,-33.65,18.15,-18.55,18.55,E0],[6.1,-33.65,18.15,-18.55,18.55,E0]],BLK,72));
 /* a panel on the curved skin: from angle a0 to a1, between two heights, d = how far it stands out */
 const skinP=(a0,a1,y0,y1,d,m,n=40)=>{const v=[],ix=[];for(let j=0;j<=n;j++){const t=mix(a0,a1,j/n)*rad,c=Math.cos(t),e=Math.sin(t),x=-9.3+pw(c,E0)*(23.2+d),z=pw(e,E0)*(W+d);v.push(x,y1(x),z,x,y0(x),z);if(j){const q=j*2;ix.push(q-2,q-1,q,q-1,q+1,q)}}return surf(v,ix,m)};
 for(const [m,d,k2] of [[BLK,.12,.5],[RUB,.4,0]])g.add(skinP(122,238,()=>25-k2,()=>150,d,m));
 const F=78,sl=y=>x=>y-(Math.max(x,-3)+3)*.34;g.add(skinP(-F-3,F+3,sl(37.4),sl(132.4),.15,BLK));g.add(skinP(-F,F,sl(38.4),sl(131.4),.45,RUB));g.add(skinP(-F-3,F+3,sl(135.4),()=>147,.15,BLK));g.add(skinP(-F+2,F-2,sl(137),()=>144.8,.3,MID));
 for(let i=0;i<35;i++)g.add(skinP(-F+4,F-4,sl(126-i*2.47),sl(127.5-i*2.47),1,BLK,30));
 {const t=txt('RONIN',7.4);t.rotation.z=-Math.PI/2;Lz(g,-14.6,57,-W-.1).add(t)}
 part('grip',g,{zoom:15,n:[1,0,.5]});
 const b=Lz(g,3.4,15,-18.5);b.add(k.frame(5.4*S,5.4*S,1*S,.5*S,.5*S,MET2));const c=rb(4.4,4.4,.9,.7,MID,.2);b.add(c);part('gpower',b,{zoom:6,press:.015});
 const l=G(g,0,0,0);for(let i=0;i<4;i++)put(Lz(l,-1.7-i*2.5,15,-18.45),rb(1.2,4.4,.5,.3,WHITE,.05));l.children.forEach(c=>0);part('battled',l,{zoom:6,n:[0,0,-1]})}
/* ---------- control head ---------- */
const plan=(s,f=1)=>smooth([[28.3,0],[28,6],[25.4,14],[19.6,21.8],[12,27.6],[5,29.4],[-5,28.6],[-20,22.8],[-36,16.6],[-37.2,14.4],[-37.2,0]],3).map(([x,z])=>[x,s*z*f]);
{const g=G(root),PL=(f=1)=>{const a=plan(1,f);return [...a,...plan(-1,f).reverse().slice(1,-1)]};
 const slab=(y0,y1,m,d=0)=>{const P=PL();g.add(skin([y0,y1].map(y=>P.map(([x,z])=>[x*(1-d/33),y,z*(1-d/29)])),m))};
 slab(173.4,224.6,BODY);slab(224.5,225.3,BLK,.7);{const P=PL();g.add(skin([225.2,232,233.6].map((y,i)=>P.map(([x,z])=>[x*(i==2?.965:1),y+(x+37)/65*(i?1.6:0),z*(i==2?.96:1)])),BODY))}
 {const P=PL(),n=P.length;const R=[[172.6,1],[171.2,1.004],[169,.985]].map(([y,f])=>P.map(([x,z])=>[x*f,y,z*f]));for(let i=1;i<=10;i++){const t=i/10,y=mix(169,154.6,t),e=t<.5?2*t*t:1-2*(1-t)**2;R.push(P.map(([x,z],j)=>{const a=Math.atan2(z,x+4),q=[-9.2+pw(Math.cos(a),2.3)*23.4,pw(Math.sin(a),2.3)*17.6];return [mix(x*.985,q[0],mix(t,e,.4)),y,mix(z*.985,q[1],mix(t,e,.4))]}))}g.add(skin(R,BODY));g.add(solid([[149.6,-33,14.4,-17.9,17.9,2.3],[153,-33,14.4,-17.9,17.9,2.3],[155,-32.8,14.4,-17.7,17.7,2.3]],BODY,72));slab(172.4,173.6,BLK,.6)}
 for(const [x,z] of [[-30,13],[-30,-13],[17,17],[17,-17]]){const h=dirG(g,x,234.4+(x+37)/65*1.2-.9,z,[0,1,0]);h.add(ring(2.6,1.7,.6,DARK));h.add(cyl(1.7,.35,BLK))}
 /* rear: lights, joystick, buttons */
 const P=dirG(g,-37.2,0,0,[-1,0,0]);
 {const l=G(P,0,217.4,0);for(let i=0;i<3;i++){const e=G(l,(i-1)*8.4,0,0);e.add(ring(1.5,.95,.25,MET2));e.add(cyl(1,.2,WHITE));put(e,txt(String(i+1),2),0,3.6,.1)}part('leds',l,{zoom:6})}
 {const j=G(P,0,200.8,0);j.add(ring(10.6,9.4,1.3,DARK));j.add(lathe([[9.6,1.1],[8.6,.3],[5,.06],[0,.06]].map(p=>p.map(a=>a*S)),BLK));put(j,cyl(3.4,3,DARK));const h=G(j,0,0,2.6);h.add(cyl(4.3,4.2,MID));put(h,knurl(4.1,2.4,20,KN,{w:.6,d:.9,gap:.2}),0,0,4.2);put(h,cyl(3.6,.4,MID),0,0,6.6);part('joy',j,{zoom:7})}
 const bt=(id,x,f)=>{const b=G(P,x,181.6,0);b.add(ring(5.2,4.5,.5,DARK));const c=G(b);c.add(cyl(4.4,1.5,MID,{top:4.1}));f(c);part(id,c,{zoom:6,press:.02})};bt('mbtn',-8.2,c=>put(c,txt('M',3.4),0,0,1.6));bt('rec',8.2,c=>put(c,cyl(.9,.2,RED,{seg:20}),0,0,1.5));
 /* power button on the slanted right side */
 {const b=dirG(g,-28.2,209.8,19.95,[-.36,0,.93]);const o=rrect(8.8,13,4.35,8);b.add(pl(o,.7,MET2,.2));const c=G(b,0,0,.5);c.add(pl(rrect(6.8,11,3.35,8),.7,MID,.25));put(c,ring(1.7,1.35,.2,WHITE),0,0,.7);put(c,box(.4,1.6,.25,WHITE),0,.7,.8);part('power',b,{zoom:6,press:.015})}
 /* front: USB-C cover and trigger */
 {const u=dirG(g,28.1,205,0,[1,0,0]);u.add(rb(17,21.4,1.2,2.4,RUB,.4));put(u,rb(8,3,1,1,RUB,.3),0,-11.6);const e=G(u,0,0,1.25);put(e,box(5.4,.45,.12,WHITE));for(const s of [1,-1]){const b=box(2.6,.4,.12,WHITE);b.rotation.z=s*.6;put(e,b,s*.4,s*.75,0)}put(e,pl([[2.6,1],[4.2,0],[2.6,-1]],.12,WHITE,0));put(e,cyl(.75,.14,WHITE,{seg:12}),-2.7,0,0);part('usbc',u,{zoom:7})}
 {const q=G(g,0,0,-10.5);q.add(pl([[21,178],[26.8,178],[28,176.4],[27.6,171],[28.6,166.4],[27.4,165.6],[25,166.6],[21,170]],21,MID,.9));part('trig',q,{zoom:7,n:[1,0,0]})}
 /* grip lock on the left side at the front */
 {const l=Lz(g,10,171.6,-24.6);l.rotation.y=Math.PI-.36;l.add(rb(29,8.6,3,1,BLK,.2));const h=G(l,0,1.2,2.6);h.add(rb(20,4.4,1.8,1.4,MID,.4));put(h,rb(4.4,5.2,2.8,1,MID,.4),-8.4,0,0);const t=txt('LOCK',2.6);put(l,t,-2.4,6.1,1.75);put(l,pl([[1.6,1.1],[1.6,-1.1],[-1.6,-1.1]],.12,WHITE,0),4.6,6.1,1.7);part('griplock',l,{zoom:7})}
 /* 8-pin port with its cover, right side */
 {const c=G(g,-2,202,28.4);c.add(rb(21.4,30.4,2.6,2.4,MID,.4));put(c,rb(21.4,30.4,2.4,2.4,BODY,.6),0,0,2.7);for(const y of [10.2,-10.2]){put(c,ring(4.2,3.1,.4,DARK),0,y,5);put(c,cyl(3.1,.3,MET2),0,y,5);put(c,cyl(1.5,.4,BLK,{seg:6}),0,y,5)}part('port8',c,{zoom:7})}
 part('head',g,{zoom:12,n:[-.9,.2,.7]})}
/* ---------- focus wheel, on the left side ---------- */
{const W=G(root),g=Lz(W,-2,201.6,-28.6);put(g,rb(21.4,30.4,2.6,2.4,MID,.3),0,0,-.4);const cx=-24,B=[[5.6,-14.7],[7.4,-13],[7.4,13],[5.6,14.7],...arc(cx,0,14.7,90,270,20)];put(g,pl(B,13.4,BODY,.8),0,0,2.4);
 base=W;const w=G(g,cx,0,15.6);w.add(cyl(14.3,7.4,BODY,{seg:80}));const f=G(w,0,0,7.2);f.add(cyl(16.2,15.6,KN,{seg:96}));for(let j=0;j<7;j++)put(f,knurl(16.1,1.9,84,KN,{w:.6,d:1,gap:.5}),0,0,1+j*1.95);put(f,cyl(15.8,1,MID,{top:13.8,seg:80}),0,0,15.4);put(f,ring(12.4,12,.2,BLK),0,0,16.3);{const t=txt('FOCUS',3.6);t.rotation.z=Math.PI/2;put(f,t,3,0,16.45)}part('fwheel',f,{zoom:9,n:[.35,.1,1]});
 for(const y of [10,-10]){const s=G(g,1.6,y,15.7);s.add(ring(4,3,.5,DARK));s.add(cyl(3,.3,MET2));put(s,cyl(1.6,.4,BLK,{seg:6}))}
 const m=G(g,1.6,0,15.8);m.add(rb(4.8,8.6,.5,2.3,DARK,.2));const mb=rb(3.4,7,1.2,1.65,MID,.3);m.add(mb);part('fmulti',m,{zoom:6});const l=G(g,-4,0,15.8);l.add(rb(2,4.6,.4,.95,DARK,.1));l.add(rb(1.2,3.6,.55,.55,GRN,.1));part('fled',l,{zoom:6});
 const s=dirG(g,-14,-14.7,8.4,[0,-1,0],[0,0,1]);s.add(rb(8.4,4.4,.5,2.1,DARK,.1));for(let i=0;i<4;i++)put(s,box(.5,3.4,.9,MET2),1.6-i*1,0,.6);put(s,txt('S-BUS',1.9),6.4,-4,.1);put(s,txt('CAN',1.9),-5.6,-4,.1);part('fswitch',s,{zoom:7,n:[0,1,.45]});
 const c=dirG(g,-18,14.7,8.6,[0,1,0],[0,0,1]);c.add(rb(16,7,.6,1.6,RUB,.2));{const e=G(c,0,0,.65);put(e,box(5,.4,.12,WHITE));put(e,pl([[2.4,.9],[3.8,0],[2.4,-.9]],.12,WHITE,0));put(e,cyl(.7,.14,WHITE,{seg:12}),-2.6,0,0);put(e,box(1.8,.35,.12,WHITE),.6,.9,0);put(e,box(1.8,.35,.12,WHITE),.4,-.9,0)}part('fcan',c,{zoom:7,n:[0,1,.45]});
 put(dirG(g,7.4,0,8,[1,0,0]),txt('RONIN-S',2.6),0,0,.1);k.extra('nofw',W,true);base=root}
/* ---------- pan axis ---------- */
const DX=0,up=G(root,0,0,0);
{const m=dirG(root,0,235,0,[0,1,0]);m.add(cyl(26.4,3,DARK,{seg:96}));put(m,cyl(24.6,26.8,MOT,{seg:96}),0,0,2.8);put(m,cyl(24.2,.8,BLK,{seg:96}),0,0,29.4);for(const [x,z,w] of [[-19,16.5,5.4],[-19,-16.5,5.4],[12,22,7],[12,-22,7]]){const a=Math.atan2(z,x),q=dirG(root,Math.cos(a)*23.6,240.4,Math.sin(a)*23.6,[Math.cos(a),0,Math.sin(a)]);q.add(pl([[-w/2,-6],[w/2,-6],[w/2,6.6],[w/4,5.2],[-w/4,5.2],[-w/2,6.6]],3,BODY,.3));m.attach(q)}{const t=dirG(root,24.65,250,0,[1,0,0]);t.add(txt('RONIN-S',3.4));m.attach(t)}part('panm',m,{zoom:10,n:[1,-1.2,.4]});
 const c=G(up);{const r=dirG(c,0,265,0,[0,1,0]);r.add(cyl(24.3,10,BODY,{seg:96}))}const sec=x=>{const h=286.4-(1-(x/20.2)**2)*1.6;return h};
 {const top=Array.from({length:13},(_,i)=>{const x=20.2-i/12*40.4;return [x,sec(x)]});for(const s of [1,-1])put(c,pl([[-20.2,275],[20.2,275],...top],11.2,BODY,.7),0,0,s>0?13.4:-24.6);c.add(pl([[-20.2,284],[20.2,284],...top],28,BODY,.2));c.children.at(-1).position.z=-14*S;for(const x of [-13,13])for(const z of [-8,8]){const h=dirG(c,x,285.6,z,[0,1,0]);h.add(cyl(3,.3,BLK))}}part('panc',c,{zoom:9,n:[.6,.8,.5]});
 const l=G(up,-1.4,280,24.6);lever(l,Math.PI);part('panlev',l,{zoom:8,n:[.2,.3,1]});
 const a=G(up,DX,0,0),se=[[-13,-3.6],[-9.8,-7],[9.8,-7],[13,-3.6],[13,3.2],[9.8,6.8],[-9.8,6.8],[-13,3.2]],cy=276.6;const Pth=smooth([[36.5,cy],[-91.5,cy],[-113.8,309]],16);a.add(beam(Pth,se,BODY));{const e=dirG(a,36.4,cy,0,[1,0,0]);e.add(pl(se.map(([z,y])=>[z*.99,y*.97]),2.6,MID,1.2))}{const t=dirG(a,0,cy+6.85,0,[0,1,0],[1,0,0]);for(let i=0;i<=40;i++)put(t,box(i%5?1.6:2.8,.3,.1,WHITE),-8,-26-i*1.2,0)}part('panarm',a,{zoom:11,n:[0,0,-1]})}
/* ---------- roll axis: x forward along the axis, 0 = the rear cap ---------- */
const AN=35.1*rad,R=G(up,DX-131.5,311,0);R.rotation.z=AN;
{const m=dirG(R,0,0,0,[-1,0,0]);const rr=lathe([[0,.2],[13,.2],[13.4,-.1],[16,-.1],[16.3,.4],[21.8,.4],[23,-.4],[24.8,-6],[24.8,-20.4],[0,-20.4]].map(p=>p.map(a=>a*S)),MOT);m.add(rr);put(m,ring(24.95,24.4,.5,BLK),0,0,-6.6);put(m,ring(16.2,15.6,.3,BLK),0,0,.1);const f=G(m,0,0,.3);mscrew(f,20,[90,210,330]);put(dirG(m,0,0,-20.4,[0,0,-1]),cyl(24.3,.8,BLK,{seg:96}));part('rollm',m,{zoom:11});
 const n=dirG(R,6.4,-20,0,[0,-1,0],[0,0,1]);/* neck of the pan arm */
 const c=G(R);{const r=dirG(c,21,0,0,[1,0,0]);r.add(cyl(24.8,16.6,BODY,{seg:96}));put(r,cyl(24.8,1.2,BLK,{seg:96,top:24.2}),0,0,16.4);for(const a of [0,90,180,270]){const h=G(r);h.rotation.z=(a+45)*rad;const e=dirG(h,24.2,0,8,[1,0,0],[0,0,1]);e.add(pl([[-5.6,-7],[5.6,-7],[5.6,7],[2.6,5.4],[-2.6,5.4],[-5.6,7]],2.8,BODY,.4))}}
 for(const s of [1,-1])c.add((()=>{const q=pl([[37.6,s*12.7],[55.4,s*12.7],[54.6,s*20],[52,s*24.4],[37.6,s*24.6]],39,BODY,.8);q.position.z=-19.5*S;return q})());c.add((()=>{const q=dirG(R,37.6,0,0,[1,0,0]);q.add(pl(rrect(39,26,1),5,BODY,.2));R.remove(q);return q})());{const e=dirG(c,55.8,0,0,[1,0,0],[0,1,0]);for(const y of [18,-18])for(const x of [-13,13])put(e,cyl(2.6,.4,DARK),x,y,-1)}part('rollc',c,{zoom:9,n:[.9,.3,-.3]});
 const l=dirG(R,46.5,24.4,0,[0,1,0],[1,0,0]);lever(l,Math.PI*1.16,11,4,17);part('rolllev',l,{zoom:8,n:[0,-1,.6]});
 /* roll arm, seen from above it runs across behind the camera and then forward along the right side */
 const a=G(R,0,0,0),o=smooth([[43.4,-45],[43.4,61],[50,75],[79,98.5],[89,103.2],[176,103.2]],14),n1=smooth([[56,-45],[56,60],[60,66.5],[83,87],[92,91],[176,91]],10),W=12.5;
 {const P=[...o,...n1.reverse()],q=dirG(a,0,W,0,[0,1,0],[1,0,0]);/* local x = z, y = x */q.add(pl(P.map(([x,z])=>[z,x]),25,BODY,1.3));q.children[0].position.z=-25*S}
 {const e=dirG(a,43.35,0,0,[-1,0,0]);const Z=z=>z;put(e,cutout(rrect(100,21,4),[pill(-44,44,2.6)],.9,MID,.2),7,0,0);put(e,pl(pill(-44,44,2.6),.2,BLK,0),7,0,0);for(const z of [-28,43])for(const y of [5.6,-5.6])screw(e,z,y,1,2.5,MET2)}
 {const e=dirG(a,56,0,0,[1,0,0]);put(e,pl([[44.6,W-1],[41,W-1],[1,W-5],[1,-W+5],[41,-W+1],[44.6,-W+1]].map(([z,y])=>[z,y*.92]),.5,MID,.1));for(let i=0;i<=20;i++)for(const s of [-1,1])put(e,box(.35,i%5?1.4:2.4,.1,WHITE),42-i*2,s*5.4,.5);for(let i=0;i<5;i++)put(e,txt(String(i),2.6),42-i*10,0,.55)}
 {const e=dirG(a,103,0,103.25,[0,0,1],[0,1,0]);put(e,txt('RONIN',9.8),14,0,0)}
 for(const s of [-1,1])for(const [x,z,r] of [[132,91,-1]]){}
 {const q=G(a,174.6,0,0);put(q,cyl(24.9,12.2,BODY,{seg:96}),0,0,91);const P=[[-52,-W],[-26,-W],[-16,-20],[-10,-23],[-10,23],[-16,20],[-26,W],[-52,W]];put(q,pl(P,12.2,BODY,1),0,0,91)}part('rollarm',a,{zoom:13,n:[-.3,.1,1]})}
/* ---------- tilt axis ---------- */
const TT=G(R,174.6,0,0);TT.rotation.z=-AN; /* level again */
{const g=G(TT);put(g,cyl(24.4,10.2,MOT,{seg:96,top:23.6}),0,0,103.4);put(g,ring(24.7,24.2,.5,BLK),0,0,104.4);const f=G(g,0,0,113.6);f.add(ring(16.6,16.1,.3,BLK));f.add(ring(8.6,8.1,.3,BLK));f.add(cyl(8.1,.25,CAP));mscrew(f,20,[154,35,-85]);put(g,cyl(24.9,18,MOT,{seg:96}),0,0,73.2);for(const a of [45,135,225,315]){const h=G(g);h.rotation.z=a*rad;const e=dirG(h,24.2,0,82,[1,0,0],[0,0,-1]);e.add(pl([[-5.6,-7.6],[5.6,-7.6],[5.6,7.4],[2.6,5.6],[-2.6,5.6],[-5.6,7.4]],2.8,BODY,.4))}put(g,cyl(24.6,1.2,BLK,{seg:96}),0,0,72.2);part('tiltm',g,{zoom:11});
 const c=G(TT);put(c,cyl(24.6,4.4,BODY,{seg:96}),0,0,68.2);const A=[...arc(0,0,24.6,-54.5,54.5,16),...arc(0,0,24.6,125.5,234.5,16)];put(c,pl(A,2.4,BODY,.4),0,0,54);for(const s of [-1,1])put(c,pl([...arc(0,0,24.6,s>0?-54.5:125.5,s>0?54.5:234.5,16),...(s>0?[[14.4,20],[14.4,-20]]:[[-11.2,-20],[-11.2,20]])],12.6,BODY,.3),0,0,56);
 {const e=Lz(c,0,0,54);for(let i=0;i<9;i++)put(e,box(1.4,39.6,.9,DARK),-11.4+i*2.85,0,.05);for(const x of [-18.4,18.4])for(const y of [-11.6,11.6]){const h=G(e,x,y,0);h.add(ring(2.9,2.4,.35,BLK));h.add(cyl(2.4,.25,CAP))}}part('tiltc',c,{zoom:9,n:[-.2,.1,-1]});
 const l=dirG(TT,24.6,0,64.4,[1,0,0],[0,1,0]);lever(l,-Math.PI/2);part('tiltlev',l,{zoom:8,n:[-.6,.2,1]});
 const a=G(TT),X0=-10.3,q=dirG(a,X0,0,0,[1,0,0],[0,1,0]);/* local x = -z */
 const O=smooth([[69,59.5],[69,-32],[50,-64.5],[43,-71],[-86,-71]],8),N=smooth([[57.5,59.5],[57.5,-34],[45,-53.5],[38,-57.6],[-86,-57.6]],7);q.add(pl([...O,...N.reverse()].map(([z,y])=>[-z,y]),23.7,BODY,1.1));
 {const e=G(a,1.5,0,69);const s=G(e,0,23,0);s.add(cutout(rrect(14,36,2.4),[arc(0,0,2.2,0,360,20).map(([x,y])=>[x,y*4.4])],.8,MID,.2));for(const x of [-5.4,5.4])screw(s,x,-2,.8,2.3,MET2);const h=G(e,0,50,0);h.add(ring(3.6,2.7,.4,DARK));h.add(cyl(2.7,.2,BLK));const s2=G(e,0,-14,0);s2.add(cutout(rrect(14,32,2.4),[arc(0,0,2.2,0,360,20).map(([x,y])=>[x,y*4])],.8,MID,.2));for(const x of [-5.4,5.4])screw(s2,x,7,.8,2.3,MET2)}
 {const f=dirG(a,13.45,0,0,[1,0,0],[0,1,0]);for(let i=0;i<=40;i++)put(f,box(i%5?1.6:2.8,.3,.1,WHITE),-57.6-1.6,49-i*2,0);for(let i=0;i<=5;i++)put(f,txt(String(7-i),2.6),-57.6-5.4,49-i*10,.05);for(let i=0;i<=45;i++)put(f,box(.3,i%5?1.6:2.8,.1,WHITE),61.6-i*2,-59.2,0);for(let i=0;i<=9;i++)put(f,txt(String(i),2.6),61.6-i*10,-63.4,.05)}part('tiltarm',a,{zoom:12,n:[-.5,.2,1]});
 const s=dirG(TT,1.5,-64.4,-86,[0,0,-1],[0,1,0]);s.add(rb(23,13,3.4,1.4,MID,.4));put(s,txt('RSS',2.8),0,0,3.5);{const d=dirG(s,0,-6.2,-2,[0,-1,0],[0,0,1]);}part('rss',s,{zoom:7});
 /* camera mounting base */
 const p=G(TT),z0=-66,z1=-12.6,mz=(z0+z1)/2;/* walls around the arm */
 put(p,rb(52.4,8.8,z1-z0,1,BODY,.7),4.4,-53,z0);put(p,rb(52.4,3.2,z1-z0,1,BODY,.7),4.4,-72.6,z0);for(const [x,w] of [[24.3,12.6],[-16.4,10.6]])put(p,rb(w,18,z1-z0,1,BODY,.6),x,-64.6,z0);{const e=dirG(p,30.65,-60.6,mz,[1,0,0]);put(e,box(53.2,.4,.2,BLK))}
 {const q=dirG(p,-14,0,0,[1,0,0],[0,1,0]);q.add(pl([[-z1-1,-74],[-z0-1,-74],[-z0-9,-82],[-z1+9,-82]].map(([x,y])=>[x,y]),36,BODY,.8))}
 for(const s of [1,-1]){const w=G(p,4.4,-44.6,mz+s*(s>0?22.4:23));w.add(rb(52.4,11.4,4.4,.8,BODY,.6));w.children[0].position.z=-2.2*S}
 {const e=Lz(p,4.4,-44,z0-.7);const t1=txt('LOCK',2),t2=txt('UNLOCK',2);put(e,t1,-13,0,.1);put(e,t2,8.6,0,.1);put(e,pl([[-18.4,0],[-16.8,.9],[-16.8,-.9]],.12,WHITE,0),0,0,.05);put(e,pl([[17.6,0],[16,.9],[16,-.9]],.12,WHITE,0),0,0,.05)}
 {const e=dirG(p,30.7,-66.4,mz+3,[1,0,0]);put(e,txt('12V/2A',1.9),0,1.6,.1);put(e,box(5,.3,.12,WHITE),-8.4,1.6,.1);put(e,box(5,.3,.12,WHITE),8.4,1.6,.1);for(const s of [-1,1]){put(e,box(.3,4,.12,WHITE),s*10.8,-.2,.1);put(e,pl([[-1.2,0],[1.2,0],[0,-1.8]],.12,WHITE,0),s*10.8,-2.2,.1)}}
 part('base',p,{zoom:11,n:[.7,.3,-.8]});
 const v=dirG(TT,23.6,-78.6,mz+3,[.72,-.69,0]);for(const s of [-1,1]){const u=G(v,s*9.4,.6,0);u.add(rb(13.6,6,1.6,1,MID,.2));put(u,rb(11.6,4.2,.3,.6,BLK,0),0,0,1.6);for(let i=0;i<4;i++)put(u,cyl(.7,.3,GOLD,{seg:16}),-3.6+i*2.4,0,1.85)}part('acc12',v,{zoom:7,n:[.1,.4,1]});
 const l2=dirG(TT,-21.8,-66,mz+1,[-1,0,0],[0,1,0]);lever(l2,-Math.PI*.24,10,3,17);part('baselev',l2,{zoom:8});
 const pv=G(TT,-14.6,-53.4,z0-1);{const h=rb(13.4,5.6,9,1.4,LEVM,.6);put(pv,h,0,0,-9);const b=pl([[-6.6,-2.6],[-24,-2],[-27,0],[-26.4,2.4],[-23,2.8],[-6.6,2.6]],5.6,LEVM,.8);put(pv,b,0,0,-8)}part('platelev',pv,{zoom:8,n:[-.3,.2,-1]});
 /* camera mounting plate */
 const pt=G(TT,-.7,0,mz-.6);{const D=[[-22.8,-48],[22.8,-48],[20.6,-40.4],[20.6,-37.2],[-20.6,-37.2],[-20.6,-40.4]],q=dirG(pt,-59.6,0,0,[1,0,0],[0,1,0]);q.add(cutout(D,[],119.2,MID,.6));const t=dirG(pt,0,-36.9,0,[0,1,0],[1,0,0]);t.add(cutout(rrect(39.4,116,2),[rrect(8,74,3.9)],1,RUB,.2));put(t,pl(rrect(8,74,3.9),.3,BLK,0),0,0,-.1);const sc=G(t,0,-6,.2);sc.add(cyl(3.1,6.4,SIL));for(let i=0;i<5;i++)put(sc,cyl(3.3,.4,MET),0,0,1.2+i*1.1);
  for(const s of [1,-1]){const e=dirG(pt,0,-44.4,s*21.9,[0,-.28,s],[0,1,0]);for(let i=0;i<=90;i++)put(e,box(.28,i%10?1.2:2.2,.1,WHITE),s*(45-i),2.2,.05);for(let i=0;i<=9;i++)put(e,txt(String(i),2.4),s*(45-i*10),-1.2,.1)}}part('camplate',pt,{zoom:11,n:[.3,.9,-.8]})}
/* ---------- extended grip / tripod ---------- */
{const g=G(root),h=dirG(g,-.6,0,0,[0,-1,0]);h.add(cyl(17.6,10.4,BODY,{seg:64}));put(h,cyl(16.4,10,DARK,{seg:64,top:14}),0,0,10);{const t=dirG(g,17.1,-5,0,[1,0,0]);t.add(txt('RONIN-S',2.6))}
 for(let i=0;i<3;i++){const a=(i*120+99)*rad,sx=Math.sin(a),cz=Math.cos(a),dn=.415,l=dirG(g,-.6+sx*12,-13.6,cz*12,[sx,-dn,cz],[0,1,0]),LL=139;l.add(skin([[0,-10,10,-6,5.4],[10,-12,12,-6.4,6],[60,-12.4,12.4,-6.4,6],[LL-12,-12.4,12.4,-6,6],[LL-4,-12,12,-7.4,4.6],[LL,-9,9,-7.4,.6]].map(([w,x0,x1,y0,y1])=>Array.from({length:28},(_,j)=>{const t=j/28*2*Math.PI;return [(x0+x1)/2+pw(Math.cos(t),4)*(x1-x0)/2,(y0+y1)/2+pw(Math.sin(t),4)*(y1-y0)/2,w]})),BODY));const tp=dirG(l,0,5.9,LL/2+1,[0,1,0],[0,0,-1]);tp.add(rb(17,LL-28,.6,4,RUB,.2));put(l,rb(19,3,15,1.2,RUB,.5),0,-7.4,LL-18)}
 for(let i=0;i<3;i++){const a=(i*120+99+60)*rad,q=dirG(g,-.6+Math.sin(a)*16.4,-16,Math.cos(a)*16.4,[Math.sin(a),0,Math.cos(a)]);q.add(rb(15,13,1.6,2,BODY,.4))}part('tripod',g,{zoom:14,n:[1,0,.3]});k.extra('notripod',g,true)}
return {root}};
