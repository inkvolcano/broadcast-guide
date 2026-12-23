/* DJI Osmo Mobile 2, 3D model.
 Measured from the line drawings in the manual, read as vectors: front view p. 6, side view of the gimbal p. 7 step 2, closed holder p. 7 step 1. Depth of the handle and of the arms: calculated from the two angled drawings on p. 4, which are parallel views at 45 degrees and 29 degrees from above.
 Unit: 1.65 mm per point of p. 6, times 1.015. That gives 294 mm high and 113 mm from the roll motor to the tilt motor, as on p. 18 (295 x 113 x 72 mm).
 Frame: x to the right, y up from the joint between the handle and the pan motor, +z the button side, pan axis at x = z = 0 */
const MOBILE2=k=>{
const T=k.T,S=.04*1.015,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z);
/* neutral greys: no official photo could be read, so the colors are not DJI's */
const env=.4,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#898988',.65),ARM=q3('#848483',.6),CAPS=q3('#8b8a88',.45),STICK=q3('#7d7c7b',.7),LINE=q3('#4a4a49',.9,{envMapIntensity:.2}),DARK=q3('#3a3a3a',.7),HOLE=q3('#050505',1,{envMapIntensity:.1}),METAL=k.mat('#a9afb2',{metalness:.8,roughness:.32}),PAD=q3('#6d6d6c',.95),FACE=new T.MeshBasicMaterial({color:new T.Color('#0b0c0d').convertSRGBToLinear(),toneMapped:false}),INK=q3('#5b5b5a',.8),DOT=q3('#e07a00',.7,{envMapIntensity:.2}),GRIP=q3('#5e5e5d',.95);
const PHONE=q3('#5a5b5c',.5);
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g},put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.25)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.3)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),wire=(p,r,m)=>k.cable(p.map(q=>[q[0]*S,q[1]*S,q[2]*S]),r*S,m);
const mix=(a,b,t)=>a+(b-a)*t,lin=(tb,y)=>{if(y<=tb[0][0])return tb[0][1];for(let i=1;i<tb.length;i++)if(y<=tb[i][0])return mix(tb[i-1][1],tb[i][1],(y-tb[i-1][0])/(tb[i][0]-tb[i-1][0]));return tb.at(-1)[1]};
const smooth=(p,n=6,closed=true)=>new T.CatmullRomCurve3(p.map(q=>V(q[0],q[1],q[2]||0)),closed,'centripetal').getPoints(p.length*n).slice(0,closed?-1:undefined).map(v=>[v.x,v.y,v.z]);
/* a cylinder that stands up along y */
const up=(r,h,m,o)=>{const g=new T.Group,c=cyl(r,h,m,o);c.rotation.x=-Math.PI/2;g.add(c);return g},upRing=(a,b,h,m)=>{const g=new T.Group,c=ring(a,b,h,m);c.rotation.x=-Math.PI/2;g.add(c);return g};
const surfMesh=(v,ix,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(q=>q*S),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
const skin=(R,m,caps=true)=>{const v=[],ix=[],n=R[0].length;R.forEach(r=>r.forEach(p=>v.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}
 if(caps)for(const r of [0,R.length-1]){const o=v.length/3,c=[0,0,0];R[r].forEach(p=>{p.forEach((q,i)=>c[i]+=q/n);v.push(...p)});v.push(...c);for(let i=0;i<n;i++)ix.push(o+n,o+i,o+(i+1)%n)}return surfMesh(v,ix,m)};

/* the same with hard edges */
const skinFlat=(R,m)=>{const o=skin(R,m),g=o.geometry.toNonIndexed();g.computeVertexNormals();o.geometry=g;return o};
const root=G(k.scene,0,0,0),handle=G(root);
/* ---------- handle ---------- height, front z, rear z, half width, roundness */
const HR=[[-149.4,32.8,-10.8,15.1,2.3],[-149,33.4,-11.4,15.6,2.35],[-146.6,34,-11.4,16,2.4],[-139,34.6,-11.2,16.4,2.4],[-125,35,-11.6,17.1,2.4],[-105,35.4,-12.2,17.5,2.4],[-85,34.4,-11.9,17.2,2.4],[-70,33,-10.9,16.5,2.4],[-60,32.2,-10.3,16.2,2.4],[-54,32.2,-10.2,16.5,2.4],[-47,32.6,-11,17.5,2.4],[-40,32.6,-13.6,19.4,2.4],[-30,30.6,-18.6,22.1,2.5],[-23,28.3,-22.4,24.1,2.6],[-17.5,26.2,-24.6,25.3,2.6],[-15,25,-24.8,25.1,2.6],[-10,23.8,-23.9,24.3,3],[-7.4,23.2,-22.8,23.7,3.1],[-5.6,22,-21.6,22.4,2.8],[-4.6,20.1,-20.1,20.3,2],[-.6,20,-20,20,2]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),N=HR.length-1,at=y=>{let i=0;while(i<N-1&&HR[i+1][0]<y)i++;const t=Math.min(1,Math.max(0,(y-HR[i][0])/(HR[i+1][0]-HR[i][0])));return HR[i].map((v,j)=>mix(v,HR[i+1][j],t))};
const pt=(r,t,o=0)=>{const [y,zf,zb,w,e]=r,c=pw(Math.cos(t),e);return [pw(Math.sin(t),e)*(w+o),y,mix(zb-o,zf+o,(c+1)/2)]};
const sx=(y,z)=>{const [,zf,zb,w,e]=at(y),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)};
const side=(y,z,s,o=0)=>{const x=sx(y,z)+o,dz=(sx(y,z+.4)-sx(y,z-.4))/.8,dy=(sx(y+.4,z)-sx(y-.4,z))/.8;return {p:[s*x,y,z],n:V(s,-dy,-dz).normalize()}};
const onSide=(p,y,z,s,o,turn=0)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y)+turn);return g};
{const ys=[];for(let i=0;i<N;i++)for(let j=0;j<4;j++)ys.push(mix(HR[i][0],HR[i+1][0],j/4));ys.push(HR[N][0]);handle.add(skin(ys.map(y=>{const r=at(y);return Array.from({length:80},(_,i)=>pt(r,i/80*2*Math.PI))}),BODY))}
/* grip: the front shell between the panel and the bottom. Its seam runs over both sides */
const GE=[[-131.5,9],[-129,6],[-124,5],[-110,6.2],[-90,6.4],[-70,4.6],[-56,2.6],[-52.5,3.4],[-51,5.5]],GT=[[5.5,-51],[19,-44.5],[34,-40]],GB=[[9,-131.5],[14,-132.8],[25,-134.6],[31,-136],[35,-137.3]];
{const g=G(handle),O=.2,zcut=y=>lin(GE,y),n=24,ylo=z=>lin(GB,z),yhi=z=>lin(GT,z),v=[],ix=[],M=80;
 const P=(q,f)=>{/* q 0..1 upwards, f -1..1 around */const s=Math.sign(f)||1;let y=mix(-137.3,-40,q);let r=at(y);const T0=y=>{const r=at(y),c=Math.max(-1,Math.min(1,(2*zcut(y)-r[1]-r[2])/(r[1]-r[2])));return Math.acos(Math.sign(c)*Math.abs(c)**(r[4]/2))};
  let p;for(let i=0;i<4;i++){r=at(y);p=pt(r,Math.abs(f)*T0(Math.max(-131.5,Math.min(-51,y))),O);y=mix(ylo(p[2]),yhi(p[2]),q)}p=pt(at(y),Math.abs(f)*T0(Math.max(-131.5,Math.min(-51,y))),O);return [s*Math.abs(p[0]),p[1],p[2]]};
 for(let j=-n;j<=n;j++)for(let i=0;i<=M;i++)v.push(...P(i/M,j/n));for(let j=0;j<2*n;j++)for(let i=0;i<M;i++){const a=j*(M+1)+i;ix.push(a,a+1,a+M+1,a+1,a+M+2,a+M+1)}g.add(surfMesh(v,ix,GRIP));
 for(const s of [-1,1])g.add(wire(Array.from({length:41},(_,i)=>P(i/40,s)),.16,LINE));g.add(wire(Array.from({length:49},(_,j)=>P(0,j/24-1)),.16,LINE));
 k.part('grip',g,{zoom:13,n:[0,0,1]})}
/* seam between the front and the rear shell, on both sides */
for(const s of [-1,1])for(const Q of [[[-148.4,12],[-131.8,12]],[[-50.5,8.4],[-42,4.6],[-32,.6],[-24,-2],[-18,-3],[-12,-1.6],[-6,-.6]]])handle.add(wire(Q.map(([y,z])=>side(y,z,s,.02).p),.14,LINE));
/* groove around the back and the sides */
{const q=[];for(let i=0;i<=60;i++){const t=(52+i*4.27)*rad;q.push(pt(at(-18),t,.02))}handle.add(wire(q,.16,LINE));handle.add(wire([[-18,16.4],[-19.6,19],[-22,21],[-25.4,23]].map(([y,z])=>side(y,z,1,.02).p),.16,LINE))}
{const q=[];for(let i=0;i<=80;i++)q.push(pt(at(-146.6),i/80*2*Math.PI,.02));handle.add(wire(q,.13,LINE))}
/* bottom with the 1/4"-20 thread */
{const g=G(handle,0,-149.4,11);g.rotation.x=Math.PI/2;g.add(ring(5,3.2,.25,METAL));g.add(cyl(3.2,.12,HOLE));for(const r of [3.1,2.8])g.add(ring(r,r-.12,.2,METAL));k.part('port14',g,{zoom:8,n:[0,-1,.25]})}
/* ---------- panel ---------- its face runs through (y -13.2, z 24.4) and (-36, 33.9) */
const FA=22.6*rad,FY=-27,F=G(handle,0,FY,30.2);F.rotation.x=-FA;const fy=y=>(y-FY)/Math.cos(FA);
{const h=[[0,-10.4],[6,-9.8],[12,-7.9],[17,-7.2],[20.6,-7.6],[21.5,-9.6],[20.6,-15],[18.4,-24],[16,-32],[14,-36.6],[10.6,-41],[6,-44],[2.5,-45.2]],o=smooth([...h,[0,-45.4],...h.slice(1).reverse().map(([x,y])=>[-x,y])],5).map(([x,y])=>[x,fy(y)]).reverse(),c=fy(-24),R=(z,g)=>o.map(([x,y])=>[x*g,c+(y-c)*g,z]);
 F.add(skin([R(-8,.99),R(-5,1.055),R(-2.4,1.075),R(-.9,1.035),R(-.35,1.012)],BODY));F.add(skin([R(-1.2,.985),R(0,.985)],BODY));F.add(wire([...R(-.12,1),R(-.12,1)[0]],.16,LINE))}
/* lights: three battery lights, then the system status light */
{const g=G(F,16.8,fy(-13.2),0);g.add(rbox(2.7,1.9,.1,.9,LINE,0));put(g,k.screen(2.2*S,1.4*S,80,(c,w,h,s)=>OM2_UI.led(c,w,h,s)),0,0,.12);k.part('status',g,{zoom:5,n:[.1,.3,1]});
 [4.2,8,11.9].forEach((x,i)=>{const g=G(F,x,fy(-13.2),0);g.add(cyl(.95,.1,LINE,{seg:32}));put(g,k.screen(1.4*S,1.4*S,40,(c,w,h,s)=>OM2_UI.bat(c,w,h,s,i)),0,0,.12);k.part('battery',g,{zoom:5,n:[0,.3,1]})})}
{const g=G(F,10.3,fy(-23.4),0);g.add(ring(4.2,3.6,.5,BODY));g.add(cyl(3.6,.1,LINE));const b=G(g,0,0,.1);b.add(cyl(3.4,1.1,ARM,{top:3.1}));put(b,ring(1.1,.85,.1,INK),0,0,1.1);k.part('shutter',g,{zoom:6,press:1,n:[0,.3,1]});
 const i=G(F,10.1,fy(-17.7),.02);i.add(k.frame(2.1*S,1.6*S,.08*S,.18*S,.25*S,INK));i.add(ring(.45,.28,.08,INK));put(i,box(.7,.25,.08,INK),0,.85,0);k.part('shutter',i,{zoom:6,n:[0,.3,1]})}
{const g=G(F,0,fy(-35.8),0);g.add(ring(6.2,5,.6,BODY));g.add(cyl(5,.1,LINE));const b=G(g,0,0,.1);b.add(cyl(4.75,1.1,ARM,{top:4.4}));put(b,k.text('M',{h:2.9*S,color:'#3a3b3b'}),0,0,1.12);k.part('mode',g,{zoom:6,press:1,n:[0,.3,1]});
 const q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*.95,Math.sin(t)*.95,.03])}const p=G(F,-8.6,fy(-35.8),0);p.add(wire(q,.13,INK));p.add(wire([[0,.3,.03],[0,.8,.03],[0,1.2,.03]],.13,INK));k.part('mode',p,{zoom:6,n:[0,.3,1]})}
/* joystick with a grid of ridges */
{const g=G(F,-6,fy(-20.8),0);g.add(ring(8.2,7.5,.4,BODY));g.add(cyl(7.5,.1,DARK));const b=G(g);b.add(cyl(3.6,1.6,STICK));put(b,cyl(7,1.5,PAD,{top:6.4}),0,0,.8);for(let i=-7;i<=7;i++){const l=2*Math.sqrt(Math.max(0,40-(i*.85)**2));put(b,box(l,.32,.25,CAPS),0,i*.85,2.3);put(b,box(.32,l,.25,CAPS),i*.85,0,2.3)}k.part('joystick',g,{zoom:7,n:[0,.3,1]})}
/* zoom slider on the left, with W and T next to it */
{const g=onSide(handle,-32.4,20.6,-1,-.2,19*rad);g.add(k.frame(9.4*S,21*S,.7*S,1*S,3*S,BODY));put(g,rbox(7.4,19,.12,2.2,HOLE,0),0,0,.05);const b=G(g,0,0,.1);b.add(rbox(6.2,14.6,1.2,1.6,ARM,.35));for(let i=-2;i<=2;i++)put(b,rbox(5.2,1,.5,.3,CAPS,.1),0,i*2.9,1.2);k.part('slider',g,{zoom:7,n:[-1,0,0]});
 for(const [t,x,y,a] of [['W',20.15,-24.2,16],['T',15.9,-35.4,20]]){const q=G(F,-x,fy(y),-3.9),n=V(-Math.cos(a*rad),-Math.sin(a*rad),0),u=V(-Math.sin(a*rad),Math.cos(a*rad),0);q.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(u.clone().cross(n),u,n));q.add(k.text(t,{h:2.2*S,color:'#5b5b5a'}));k.part('slider',q,{zoom:7,n:[-1,0,0]})}}
/* Micro USB charging port on the right */
{const g=onSide(handle,-33.4,24.6,1,0,-22*rad);g.add(k.frame(3.5*S,9*S,.35*S,.5*S,1.7*S,BODY));put(g,rbox(2.6,8.1,.12,1.25,HOLE,0),0,0,.04);put(g,box(.7,5.2,.25,METAL),0,0,.1);k.part('usb',g,{zoom:7,n:[1,0,.3]})}
/* USB port behind its cover, at the back under the arm */
{const c=(o,m,h,w)=>{const v=[],ix=[],n=20,q=8;for(let i=0;i<=n;i++)for(let j=0;j<=q;j++){const x=(i/n-.5)*w,y=-12+(j/q-.5)*h,r=at(y),X=Math.abs(x)/r[3],z=mix(r[2],r[1],.5)-(r[1]-r[2])/2*(1-X**r[4])**(1/r[4])-o;v.push(x,y,z)}for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*(q+1)+j;ix.push(a,a+1,a+q+1,a+1,a+q+2,a+q+1)}return surfMesh(v,ix,m)},g=G(handle);g.add(c(.03,LINE,10.2,20.4));g.add(c(.28,ARM,9.4,19.6));
 const u=G(handle,3,-12.2,-25.25);u.rotation.y=Math.PI;u.rotateZ(Math.PI/2);u.add(wire([[0,-3,0],[0,2.3,0]],.17,INK));const d=cyl(.62,.1,INK,{seg:20});d.position.y=-3*S;u.add(d);const tri=plate([[-.6,0],[.6,0],[0,1.1]],.08,INK,0);tri.position.y=2.2*S;u.add(tri);u.add(wire([[0,-1.6,0],[1.3,-.5,0],[1.3,.5,0]],.15,INK));put(u,box(.8,.8,.1,INK),1.3,.8,0);u.add(wire([[0,-.8,0],[-1.3,.3,0],[-1.3,1.1,0]],.15,INK));put(u,cyl(.45,.1,INK,{seg:16}),-1.3,1.3,0);k.part('usba',g,{zoom:7,n:[0,0,-1],at:[0,-12*S,-25*S]});k.part('usba',u,{zoom:7,n:[0,0,-1]})}
/* stop of the pan motor in its slot at the front, and the one at the back */
{const g=G(handle);put(g,k.frame(7.2*S,9.6*S,1.4*S,2.6*S,2.6*S,BODY),0,-3.6,19.6);put(g,box(4.6,6.6,.3,LINE),0,-3.4,19.8);put(g,rbox(3.4,6.4,2,.5,ARM,.2),0,-3.2,19.6);put(g,rbox(4.6,6,2,.5,ARM,.2),0,-3.2,-21.8);k.part('pan',g,{zoom:12,n:[0,0,1]})}
/* ---------- gimbal ---------- */
/* motor face with a ring, at the end of a cylinder */
const face=(p,z,r)=>{put(p,cyl(r,.35,ARM),0,0,z);put(p,ring(r*.765,r*.66,.1,LINE),0,0,z+.35);put(p,cyl(r*.655,.25,ARM),0,0,z+.35)};
/* pan motor and pan arm */
{const m=G(root);put(m,up(18.8,.8,LINE),0,-.4,0);put(m,up(19.3,14,BODY),0,.4,0);put(m,up(18.9,.8,BODY,{top:17}),0,14.4,0);put(m,upRing(11.2,9.4,.08,LINE),0,15.2,0);k.part('pan',m,{zoom:12,n:[0,.6,1]});
 /* side view of the arm (height, z), converted from p. 7 */
 const c=([a,b])=>[(a+8)*.915,-(b+81)*.915],outl=[[-6.4,-62],[-6,-59],[-3.6,-49],[-1.4,-44.5],[8,-30.6],[17.4,-17.6],[22,-13.4],[27,-11],[33,-10],[52,-8.4],[66,-7],[76,-4.6],[85,-2],[90,-1],[106,-1],[106,-17.4],[86,-17.4],[60,-19.4],[37,-21.2],[32,-21.8],[27.6,-24.6],[23,-31],[12.4,-46.6],[9.4,-50.8],[8.2,-54.6],[8,-62]].map(c),A=G(root);
 /* half width: 11.4 at the bottom, 9.7 above */
 {const half=y=>lin([[14,11.4],[36,9.8],[62,9.7],[78,11],[86,14]],y),v=[],ix=[],M=60,b0=outl.slice(0,14),b1=outl.slice(15).reverse(),sm=p=>smooth(p.map(q=>[q[0],q[1],0]),8,false),len=p=>{const l=[0];for(let i=1;i<p.length;i++)l.push(l[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return l},on=(p,t)=>{const l=len(p),d=t*l.at(-1);let i=0;while(i<p.length-2&&l[i+1]<d)i++;const f=(d-l[i])/(l[i+1]-l[i]);return [mix(p[i][0],p[i+1][0],f),mix(p[i][1],p[i+1][1],f)]},R=[],B0=sm(b0),B1=sm(b1);
  for(let i=0;i<=M;i++){const a=on(B0,i/M),b=on(B1,i/M),w=half((a[0]+b[0])/2),e=1.7;R.push([[-w+e,a],[w-e,a],[w,a,e],[w,b],[-w,b],[-w,a,e]].map(([x,p,q])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),f=q?q/l:0;return [x,mix(p[0],b[0],f),mix(p[1],b[1],f)]}))}
  A.add(skinFlat(R,BODY));for(const s of [-1,1])A.add(wire(R.slice(6,56).map(r=>{const p=r[s>0?1:0];return [p[0],p[1],p[2]-.02]}),.13,LINE))}
 /* foot of the arm, against the pan motor */
 {const o=[[-10.8,-10],[-10.8,-20.6],[10.8,-20.6],[10.8,-10]],q=plate(o.map(([x,z])=>[x,-z]).reverse(),12.8,BODY,.4);q.rotation.x=-Math.PI/2;q.position.y=1.6*S;A.add(q)}
 k.part('panarm',A,{zoom:14,n:[.5,0,-1]});}
/* roll motor: axis along z at y 102 */
const RY=102.5;
{const R=G(root,0,RY,0);const o=G(R,0,0,-58.2);o.rotation.y=Math.PI;o.add(cyl(20.5,13.4,BODY));put(o,cyl(20.5,1.4,BODY,{top:19}),0,0,13.4);face(o,14.5,18.8);put(R,cyl(19.6,.6,LINE),0,0,-58.4);
 /* small stop next to the arm */
 put(R,rbox(4,4.6,4.4,.6,ARM,.2),0,-20.8,-57.8);k.part('roll',R,{zoom:13,n:[-.5,.2,-1]});
 const i=G(root,0,RY,0);put(i,cyl(20.7,20,ARM),0,0,-57.8);put(i,cyl(20.7,.9,ARM,{top:19.8}),0,0,-37.8);put(i,ring(10.8,9.6,.1,LINE),0,0,-36.9);
 /* raised strip with a stop on the side */
 {const t=G(i,-20.4,0,-47.6);t.rotation.y=-Math.PI/2;t.add(rbox(19,5.4,.45,.6,ARM,.15));put(t,rbox(2.6,3.6,1.3,.4,ARM,.2),-9.6,0,0);put(t,rbox(5.4,4.6,.9,.6,ARM,.2),6.6,0,0)}
 k.part('roll',i,{zoom:13,n:[-.5,.2,1]})}
/* sleeve on the roll motor, in which the adjustable arm slides */
{const g=G(root),b=(x0,x1,y0,y1,z0,z1,m,q=.5)=>put(g,k.box((x1-x0)*S,(y1-y0)*S,(z1-z0)*S,m),(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
 b(12,49.6,111.2,113.2,-50.6,-37.6,ARM);b(12,49.6,92,93.9,-50.6,-37.6,ARM);b(12,49.6,92,113.2,-50.6,-48.6,ARM);put(g,rbox(5,7.4,.12,2.4,LINE,0),43,102.6,-50.72);put(g,rbox(4.7,7.1,.16,2.25,ARM,0),43,102.6,-50.76);k.part('arm',g,{zoom:12,n:[.5,.3,1]});
 /* adjustable arm: seen from above, 17 mm high */
 const o=[[14,-48.4],[51,-48.4],[54.5,-47.6],[58.6,-44],[66,-34],[72.4,-25.2],[74,-20],[75,-10],[75,2],[69.4,4],[68.9,-12],[68.4,-17],[66.2,-21.4],[58,-32.6],[54.4,-37],[51.6,-39],[14,-39]],q=plate(o.map(([x,z])=>[x,-z]).reverse(),17,BODY,.5),a=G(root);q.rotation.x=-Math.PI/2;q.position.y=94*S;a.add(q);
 k.part('arm',a,{zoom:12,n:[1,.3,.4]});
 const n=G(root,37.6,RY,-39);n.add(cyl(10.9,1,ARM,{top:10.9}));put(n,cyl(10.6,7,STICK),0,0,1);for(let i=0;i<40;i++){const t=i*9*rad;for(const s of [-1,1]){const h=wire([[Math.cos(t)*10.62,Math.sin(t)*10.62,1.3],[Math.cos(t+s*.16)*10.62,Math.sin(t+s*.16)*10.62,4.4],[Math.cos(t+s*.32)*10.62,Math.sin(t+s*.32)*10.62,7.6]],.12,CAPS);n.add(h)}}put(n,cyl(10.2,1.6,ARM,{top:9.2}),0,0,8);put(n,ring(9,8.7,.06,LINE),0,0,9.6);k.part('balance',n,{zoom:8,n:[.3,.3,1]})}
/* tilt motor: axis along x at y 102, z 16 */
const TZ=16;
{const t=G(root,58.2,RY,TZ);t.rotation.y=Math.PI/2;put(t,cyl(20,16,BODY),0,0,.5);put(t,cyl(20,1.8,BODY,{top:17.8}),0,0,16.5);face(t,18.1,17.5);put(t,cyl(19.6,.6,LINE),0,0,0);
 /* stop at the back, that limits the turn */
 put(t,rbox(5,8.6,12,.8,ARM,.3),21.6,0,-1.6);k.part('tilt',t,{zoom:12,n:[1,.2,.5]});
 const i=G(root,58.2,RY,TZ);i.rotation.y=-Math.PI/2;put(i,cyl(20,12.6,ARM),0,0,0);put(i,cyl(20,2.8,ARM,{top:18.9}),0,0,12.6);
 {const s=G(i,20,0,5.6);s.rotation.y=Math.PI/2;s.add(rbox(11.4,5.4,.5,1.6,LINE,.1));put(s,rbox(10.2,4.2,1.3,1,ARM,.2),0,0,0)}k.part('tilt',i,{zoom:12,n:[1,.2,.7]})}
/* bar behind the phone, from the tilt motor to the holder lock knob */
const HX=-13;
{const g=G(root),sec=[[-15.5,-3],[-13.4,-7.4],[13.4,-7.4],[15.5,-3],[15.5,3.8],[-15.5,3.8]],R=[];for(const x of [HX+6,20,40,47,50.5])R.push(sec.map(([y,z])=>[x,RY+y,z]));g.add(skinFlat(R,ARM));
 put(g,box(8,18,14,ARM),42,RY,9);/* joins the bar to the tilt motor */
 const h=G(g,HX,RY,5);h.rotation.y=Math.PI;h.add(cyl(19.4,11.4,ARM,{top:18.6}));put(h,cyl(18.4,1.8,ARM,{top:14.6}),0,0,11.4);put(h,cyl(19.2,1.2,LINE),0,0,-1);
 const t=k.text('OSMO',{h:3.4*S,color:'#5b5b5a'});t.rotation.y=Math.PI;put(g,t,36.6,RY+10.6,-7.46);k.part('bar',g,{zoom:12,n:[0,.3,-1]});
 const n=G(root,HX,RY,-8.2);n.rotation.y=Math.PI;n.add(cyl(14.2,9.4,STICK));for(let i=0;i<48;i++){const a=i*7.5*rad;for(const s of [-1,1])n.add(wire([[Math.cos(a)*14.22,Math.sin(a)*14.22,.3],[Math.cos(a+s*.14)*14.22,Math.sin(a+s*.14)*14.22,4.8],[Math.cos(a+s*.28)*14.22,Math.sin(a+s*.28)*14.22,9.3]],.13,CAPS))}put(n,cyl(13.6,1.8,ARM,{top:12.2}),0,0,9.4);put(n,ring(11.7,11.3,.06,LINE),0,0,11.2);k.part('lock',n,{zoom:8,n:[-.3,.3,-1]});}
/* ---------- phone holder ---------- x along the jaws, y to the jaws, z to the phone. gap: 73 closed, 81.4 in the drawing with a phone */
const holder=(p,H,turn)=>{const g=G(p,HX,RY,0);g.rotation.z=turn?Math.PI/2:0;const h=H/2;
 /* body, and the moving end with its joint */
 {const q=plate([[-26.6,-h+1.5],[26.6,-h+1.5],[26.6,h-9.6],[-26.6,h-9.6]],7.8,ARM,.8);q.position.z=6*S;g.add(q)}
 if(H>74)put(g,box(48,8,4.4,DARK),0,h-11,10);
 put(g,rbox(51.6,H-20,2.2,.8,PAD,.4),0,-1.4,13.8);put(g,rbox(49.4,H-22.4,.5,.6,GRIP,.1),0,-1.4,16);
 /* jaw, seen from the side (z, distance from the outside) */
 const J=[[6,-9.4],[6,-3],[6.9,-.9],[9,0],[26.6,0],[29,-.7],[30.3,-2.6],[30.8,-7.2],[30.4,-8.9],[29.2,-9.4],[28,-8.6],[27.5,-5.6],[26,-3.8],[22.4,-3.1],[18.4,-3.4],[15,-5.4],[13.8,-9.4]];
 for(const s of [-1,1]){const R=[];for(let i=0;i<=24;i++){const x=-26.9+53.8*i/24,e=Math.max(0,Math.abs(x)-24.6),d=2.3-Math.sqrt(Math.max(0,2.3**2-e*e));R.push(J.map(([z,y])=>[x,s*(h+y-(y>-7?d*.8:0)),z]))}if(s<0)R.reverse();g.add(skinFlat(R,ARM));
  put(g,rbox(46,3,.6,1,PAD,.1),0,s*(h-7),27.3);put(g,rbox(47,.7,8.6,.3,PAD,.1),0,s*(h-3.6),17.2)}
 return g};
{const c=G(root);const a=holder(c,73);k.part('holder',a,{zoom:13,n:[.4,.2,1]});k.extra('phone',c,true);k.extra('portrait',c,true);
 for(const id of ['phone','portrait']){const g=G(root),turn=id=='portrait',a=holder(g,81.4,turn);k.part('holder',a,{zoom:13,n:[.4,.2,1]});
  /* plain phone with the size of the one in the drawings */
  const f=G(a,turn?0:-16.2,0,16.8);if(turn)f.rotation.z=-Math.PI/2;const Lx=turn?68:139,Ly=turn?139:68;f.add(rbox(Lx,Ly,7.2,9.5,PHONE,1.6));put(f,box(turn?59:104,turn?104:59,.1,FACE),0,0,7.2);const b=G(f,turn?0:60.6,turn?-60.6:0,7.2);b.add(ring(5.4,4.9,.12,LINE));k.extra(id,g)}}
};
