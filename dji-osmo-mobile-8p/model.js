/* DJI Osmo Mobile 8P, 3D model. Scale: 0.04 units per mm.
 Overall size from the DJI specs page: folded 196 x 105 x 38 mm, unfolded 291 x 110 x 101 mm. Osmo FrameTap 53 x 37 x 19 mm with its buttons.
 Handle, joints and arms are measured from the square-on side view on p. 7 of the manual (2.2 mm per point), the front, rear, dock, clamp and
 module from p. 6, the front of the FrameTap from p. 15, the rod from p. 9, the module also from p. 26 and 27, the tripod from p. 6 and 7.
 Handle: x = 0 its middle, y = 0 its underside, +z the button side. All numbers are mm.
 Gimbal frame P: y along the pan motor axis (leans 15.1 degrees to the front), x along the lower arm, folded pose as in the side view. */
const MOBILE8P=k=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),TILT=15.1*rad;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#3f4144',.55),ARM=q3('#3f4144',.55),DARK=q3('#141414',.7),GRIP=q3('#303234',.9),PLATE=q3('#393b3e',.55),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a9afb2',{metalness:.8,roughness:.32}),LINE=q3('#0c0c0d',.9,{envMapIntensity:.2}),ROD=k.mat('#8d9396',{metalness:.55,roughness:.4}),PAD=q3('#1c1d1e',.95),GLASS=q3('#060707',.12,{metalness:.2}),FACE=new T.MeshBasicMaterial({color:new T.Color('#101214').convertSRGBToLinear(),toneMapped:false}),INK=k.mat('#c9cfd0',{roughness:.7}),LENS=k.mat('#e4e4e4',{roughness:.5}),GOLD=METAL,LED=k.mat('#7d8488',{roughness:.4}),CAP=k.mat('#8b837e',{metalness:.6,roughness:.35}),COPPER=k.mat('#b8622f',{metalness:.6,roughness:.35}),RED=q3('#c81420',.7,{envMapIntensity:.2}),SILVER=k.mat('#a39f98',{metalness:.5,roughness:.4}),BTN=q3('#6a6c6e',.5),STICK=q3('#1b1c1e',.7);
const G=(p,x=0,y=0,z=0)=>{const g=new T.Group;g.position.set(x*S,y*S,z*S);p.add(g);return g},put=(p,o,x=0,y=0,z=0)=>{o.position.set(x*S,y*S,z*S);p.add(o);return o};
const rbox=(w,h,d,r,m,b=.25)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,top:o.top!=null?o.top*S:undefined,seg:o.seg||64}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.3)=>k.plate(p.map(q=>[q[0]*S,q[1]*S]),d*S,m,b*S),wire=(p,r,m)=>k.cable(p.map(q=>[q[0]*S,q[1]*S,q[2]*S]),r*S,m);
const mix=(a,b,t)=>a+(b-a)*t,lin=(tb,y)=>{if(y<=tb[0][0])return tb[0][1];for(let i=1;i<tb.length;i++)if(y<=tb[i][0])return mix(tb[i-1][1],tb[i][1],(y-tb[i-1][0])/(tb[i][0]-tb[i-1][0]));return tb.at(-1)[1]};
const smooth=(p,n=6,closed=true)=>new T.CatmullRomCurve3(p.map(q=>V(q[0],q[1],q[2]||0)),closed,'centripetal').getPoints(p.length*n).slice(0,closed?-1:undefined).map(v=>[v.x,v.y,v.z]);
/* the feet follow the round of the handle */
const bend=o=>o.traverse(m=>{if(!m.geometry)return;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)/S;p.setZ(i,p.getZ(i)-(17-Math.sqrt(Math.max(0,289-x*x)))*S)}m.geometry.computeVertexNormals()});
/* a cylinder that stands up along y */
const up=(r,h,m,o)=>{const g=new T.Group,c=cyl(r,h,m,o);c.rotation.x=-Math.PI/2;g.add(c);return g},upRing=(a,b,h,m)=>{const g=new T.Group,c=ring(a,b,h,m);c.rotation.x=-Math.PI/2;g.add(c);return g};
const surfMesh=(v,ix,m)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.map(q=>q*S),3));g.setIndex(ix);g.computeVertexNormals();const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.FrontSide;return o};
const skin=(R,m,caps=true)=>{const v=[],ix=[],n=R[0].length;R.forEach(r=>r.forEach(p=>v.push(...p)));for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}
 if(caps)for(const r of [0,R.length-1]){const o=v.length/3,c=[0,0,0];R[r].forEach(p=>{p.forEach((q,i)=>c[i]+=q/n);v.push(...p)});v.push(...c);for(let i=0;i<n;i++)ix.push(o+n,o+i,o+(i+1)%n)}return surfMesh(v,ix,m)};
const root=G(k.scene,0,-144,0);
/* ---------- handle ---------- rings: height front, z front, height back, z back, half width, roundness */
const HR=[[9.25,17.4,9.25,-18.3,17.6,2.7],[18,18,18,-18.8,17.7,2.7],[26.8,18.5,26.8,-19.3,17.8,2.7],[36,18.8,36,-19.8,17.9,2.7],[45.7,19,45.7,-20.1,17.9,2.7],[60.5,18.6,60.5,-20.4,18,2.7],[70,18,70,-20.4,18,2.7],[74,18.1,74,-20.4,18,2.7],[77,18.8,77,-20.2,18.1,2.7],[80,20.3,80,-19.8,18.1,2.8],[83,22.3,83,-19.1,18.2,3],[86,24.3,86,-18.2,18.3,3.5],[87.6,24.8,87.6,-17.6,18.35,3.8],[88.4,24.5,88.4,-17.4,18.4,4],[88.7,15,88.7,-17.3,18.4,5],[95,15,95,-17,18.5,5],[99,15,99,-17,18.55,5],[102,15,102,-17.8,18.6,5],[105,15,105,-19.4,18.65,5],[108,15,108,-21.2,18.7,5],[110.7,15,110.7,-22.2,18.7,5],[118,15,118,-22.4,18.7,5],[126,15,126,-22.8,18.7,5],[135,15,135,-23.2,18.6,5],[140.7,15,141,-23.2,18.5,5],[141,21.6,141.6,-23.2,18.5,3.8],[142.6,21.6,144.6,-22.6,18.4,3.4],[144.8,18.8,149,-21.2,18.1,2.6],[146.6,15.1,155.4,-19.4,17.7,2.05]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),hv=y=>{let i=1;while(i<HR.length-1&&y>(HR[i][0]+HR[i][2])/2)i++;const a=HR[i-1],b=HR[i],ya=(a[0]+a[2])/2,yb=(b[0]+b[2])/2,t=Math.max(0,Math.min(1,(y-ya)/(yb-ya)));return a.map((q,j)=>mix(q,b[j],t))};
const sec=(r,o=0,n=72)=>{const [yf,zf,yb,zb,w,e]=r,p=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI,x=pw(Math.sin(t),e)*(w+o),c=pw(Math.cos(t),e),u=(c+1)/2;p.push([x,mix(yb,yf,u),mix(zb-o,zf+o,u)])}return p};
/* point and outward normal on the side of the handle */
const side=(y,z,s,o=0)=>{const f=z=>{const [,zf,,zb,w,e]=hv(y),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)},x=f(z)+o,d=(f(z+.3)-f(z-.3))/.6;return {p:[s*x,y,z],n:V(s,0,-d).normalize()}};
const onSide=(p,y,z,s,o)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y));return g};
const handle=G(root);
{const R=[];const ys=HR.flatMap((r,i)=>i?[.25,.5,.75,1].map(t=>r.map((q,j)=>mix(HR[i-1][j],q,t))):[r]);ys.forEach(r=>R.push(sec(r)));handle.add(skin(R,BODY))}
/* seam between the front and rear shell, both sides */
for(const s of [-1,1]){handle.add(wire([[133.8,-3],[139,-2.5],[144,-2],[148.6,-1.5]].map(([y,z])=>side(y,z,s,.03).p),.13,LINE));handle.add(wire([[9.6,-.9],[12.6,-.9]].map(([y,z])=>side(y,z,s,.03).p),.13,LINE))}
/* rubber insert that wraps around the back */
{const g=G(handle),zt=[[11.7,-18],[12,-13],[12.4,-6],[13,-2.6],[14.4,.4],[16.5,2.4],[19.5,3.5],[23,3.7],[121,3.7],[124,3.4],[127,2.2],[130,0],[133.8,-3.3],[137,-9],[140,-14.3],[142.5,-18.6],[144.2,-21.9]],O=.28,yt=y=>{let i=1;while(i<HR.length-1&&y>HR[i][2])i++;const a=HR[i-1],b=HR[i],t=Math.max(0,Math.min(1,(y-a[2])/(b[2]-a[2])));return a.map((q,j)=>mix(q,b[j],t))};
 const ys=[11.7,12,12.4,13,14.4,16.5,19.5];for(let y=23;y<121;y+=3)ys.push(y);for(let y=121;y<=144.2;y+=.8)ys.push(y);
 for(const s of [-1,1]){const v=[],ix=[],n=26,ed=[];
  const row=y=>{const r=yt(y),e=r[5],c=Math.max(-1,Math.min(1,(2*lin(zt,y)-r[1]-r[3])/(r[1]-r[3]))),ta=Math.acos(Math.sign(c)*Math.abs(c)**(e/2)),[,zf,,zb,w]=r;for(let i=0;i<=n;i++){const t=mix(ta,Math.PI,i/n),x=pw(Math.max(0,Math.sin(t)),e)*(w+O),q=pw(Math.cos(t),e);if(!i)ed.push([s*x,y,mix(zb-O,zf,(q+1)/2)]);v.push(s*x,y,mix(zb-O,zf,(q+1)/2))}};ys.forEach(row);
  for(let r=0;r<ys.length-1;r++)for(let i=0;i<n;i++){const a=r*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}g.add(surfMesh(v,ix,GRIP));g.add(wire(ed,.2,LINE))}
 k.part('grip',g,{zoom:12,n:[-.7,0,-1]})}
/* ---------- dock for the FrameTap ---------- */
const dockY=115.05;
{const g=G(handle,0,dockY,15);put(g,rbox(36,52.4,8,6,BODY,.1),0,0,-8.05);put(g,k.frame(36.2*S,52.6*S,2.6*S,1*S,6*S,BODY),0,0,-.1);put(g,rbox(34,50.4,.2,5.2,DARK,.05),0,0,-.02);
 for(const s of [-1,1])put(g,rbox(.7,s<0?7:9.5,1.6,.3,LINE,.1),s*17,s<0?14.5:15.5,.6);
 const c=G(g,0,-14,.15);c.add(rbox(6.2,6.2,.35,1.2,PLATE,.08));for(const x of [-1.9,0,1.9])for(const y of [-1.25,1.25])put(c,cyl(.62,.2,GOLD,{seg:18}),x,y,.33);k.part('contacts',c,{zoom:7});
 const l=G(g,-6.2,-14,.15);l.add(rbox(1.5,4.2,.3,.7,LED,.05));k.part('sysled',l,{zoom:7});
 const h=G(g,0,-24.6,.1);h.add(rbox(7,2.2,2.6,.6,PLATE,.2));k.part('dock',g,{zoom:12})}
/* ---------- Osmo FrameTap: 34.3 x 51.9 mm body, 13.7 mm deep ---------- */
{const r=G(handle,0,dockY,14.9);{const b=G(r);b.add(rbox(34.3,51.9,13.7,4.2,BODY,1));put(b,rbox(32,35.9,.5,2.6,GLASS,.12),0,6.96,13.45);
  for(const [x,y,z] of [[17.1,-20,8.3]]){const o=rbox(2.6,3.4,.3,1.25,HOLE,0);o.rotation.y=Math.PI/2;put(b,o,x-.1,y,z)}{const o=rbox(4.2,2.2,.3,1,HOLE,0);o.rotation.set(Math.PI/2,0,0);put(b,o,13.5,-25.8,8.3)}k.part('frametap',b,{zoom:12})}
 {const g=G(r,-.1,5.57,14.02);g.add(k.screen(25.1*S,25.1*S,700,(c,w,h,s)=>OM8P_UI.draw(c,w,h,s)));k.part('screen',g,{zoom:8})}
 {const g=G(r,-8.8,-18.3,13.7);g.add(ring(6.7,5.7,.5,PLATE));g.add(cyl(5.7,.12,LINE));put(g,cyl(3,2.4,STICK),0,0,0);put(g,cyl(4.9,2.2,STICK,{top:4.7}),0,0,2.2);put(g,cyl(4.3,.35,PAD),0,0,4.35);for(let i=-3;i<=3;i++){const l=2*Math.sqrt(Math.max(.1,17-i*i*1.55));for(const q of [45,-45]){const m=G(g,0,0,4.72);m.rotation.z=q*rad;put(m,box(l,.22,.22,DARK),0,i*1.22,0)}}k.part('joystick',g,{zoom:7})}
 {const g=G(r,8.8,-18.3,13.7);g.add(ring(6.2,5,.5,PLATE));g.add(cyl(4.85,1,BTN,{top:4.7}));put(g,ring(3.35,2.75,.12,RED),0,0,.98);k.part('shutter',g,{zoom:6,press:1})}
 {const g=G(r,-17.1,-8.2,6.2);g.rotation.y=-Math.PI/2;g.add(rbox(4.2,10.4,.35,2,LINE,.05));put(g,rbox(3.5,9.6,1.1,1.7,PLATE,.3),0,0,.1);k.part('func',g,{zoom:7,n:[-1,0,.3],press:1})}
 k.extra('dockopen',r,true)}
/* charging port, left */
{const g=onSide(handle,120.5,8.6,-1,-.12);g.add(k.frame(5*S,10.8*S,.5*S,.6*S,2.4*S,PLATE));put(g,rbox(3.8,9.6,.1,1.8,HOLE,0),0,0,.2);put(g,box(.7,6.4,.35,METAL),0,0,.25);put(g,k.text('IN',{h:1.9*S,color:'#c9cfd0'}),0,7.6,.2);k.part('usb',g,{zoom:7,n:[-1,0,.4]})}
put(onSide(handle,142.6,1.8,-1,.02),rbox(1.7,2.6,.12,.8,LINE,0));
/* power button, right */
{const g=onSide(handle,129.5,8.5,1,-.1);g.add(ring(3.7,3.15,.4,LINE));g.add(cyl(3.1,1,PLATE,{top:3}));const q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*1.5,Math.sin(t)*1.5,1.02])}g.add(wire(q,.2,INK));g.add(wire([[0,.3,1.02],[0,1,1.02],[0,1.9,1.02]],.2,INK));k.part('m',g,{zoom:6,n:[1,0,.4],press:1})}
/* trigger and catch on the back */
{const bz=y=>{let i=1;while(i<HR.length-1&&y>HR[i][2])i++;const a=HR[i-1],b=HR[i];return mix(a[3],b[3],(y-a[2])/(b[2]-a[2]))};const g=G(handle,0,122.9,bz(122.9)-.1);g.rotation.y=Math.PI;const t=G(g);t.rotation.x=-1*rad;t.add(rbox(17.2,24.4,.5,4.8,DARK,.15));put(t,rbox(13.9,20.4,.5,3.2,BODY,.15),0,0,.2);const p=G(t,0,-3.4,.5);p.add(rbox(11.6,8,1.9,2.4,PAD,.35));for(let i=-2;i<=2;i++){put(p,rbox(10,.35,.35,.15,DARK,.08),0,i*1.55,1.8);put(p,rbox(.35,6.6,.35,.15,DARK,.08),i*2,0,1.8)}k.part('trigger',g,{zoom:7,n:[0,0,-1],press:1});
 const c=G(handle,0,149.2,-21.05);c.rotation.y=Math.PI;c.rotation.x=.24;c.add(rbox(3.4,9.4,.5,.7,LINE,.1));put(c,box(2.1,8.6,.1,HOLE),0,0,.5)}
/* ---------- base: closed tripod or opened legs ---------- */
{const g=G(handle);const R=[];for(const [y,o] of [[.9,-3],[1.2,-2.4],[1.8,-1.8],[2.8,-1.2],[4,-.7],[5.6,-.35],[7.2,-.1],[9,0]])R.push(sec([y,17.4+o,y,-18.3-o,17.6+o,2.7]));const c=G(g);c.add(skin(R,BODY));
 /* the three feet show as arches in the base */
 const wr=(a,y)=>{const o=y<2.8?-1.7:-.55,q=sec([y,17.4+o,y,-18.3-o,17.6+o,2.7],.12,360);return q[((Math.round(a)%360)+360)%360]};for(const a of [0,118,-118]){const q=[];for(let i=0;i<=24;i++){const t=i/24*Math.PI,u=-Math.cos(t);q.push(wr(a+pw(u,3)*17,1+4.5*pw(Math.sin(t),3)))}c.add(wire(q,.28,LINE))}
 k.part('tripod',c,{zoom:12});const q=G(g,0,.85,0);q.rotation.x=Math.PI/2;q.add(ring(4.4,3.2,.25,METAL));q.add(cyl(3.2,.12,HOLE));for(const r of [3.1,2.8])put(q,ring(r,r-.12,.2,METAL),0,0,0);k.part('port14',q,{zoom:8,n:[0,-1,0]});k.extra('tripod',g,true)}

{const g=G(handle,0,6,0);k.extra('tripod',g);const R=[];for(const [y,o] of [[-8.4,-1.4],[-8,-.8],[-6,-.3],[-.4,0]])R.push(sec([y,17.4+o,y,-18.3-o,17.6+o,2.7]));g.add(skin(R,BODY));put(g,up(15.6,4,DARK),0,-1,0);
 for(const s of [-1,1]){const o=k.frame(4.4*S,3.2*S,.3*S,.5*S,.8*S,LINE);o.rotation.y=Math.PI;put(g,o,s*3.3,-3.9,-18.2)}
 const q=G(g,0,-8.5,0);q.rotation.x=Math.PI/2;q.add(ring(4.4,3.2,.25,METAL));q.add(cyl(3.2,.12,HOLE));k.part('port14',q,{zoom:8,n:[0,-1,0]});
 for(const a of [0,120,240]){const L=G(g);L.rotation.y=a*rad;put(L,rbox(12,5,4,1.4,DARK),0,-5.4,14.6);const s=G(L,0,-4.4,15);s.rotation.x=14.8*rad;put(s,rbox(11,3.4,67,1.2,DARK,.4),0,0,0);put(s,box(7.4,.5,60,LINE),0,1.75,3);put(s,rbox(11.6,6.4,8.6,1.6,DARK,.6),0,-.6,65.5);put(s,rbox(9.6,1.2,7,.5,PAD,.2),0,-3.9,66.2)}
 k.part('tripod',g,{zoom:15})}
/* ---------- gimbal ---------- */
const W=19.5,EX=-41.6,NA=17.4*rad,aP=V(0,-1,0),nP=V(-Math.cos(NA),-Math.sin(NA),0),xP=V(Math.sin(NA),-Math.cos(NA),0),FC=V(-35.75,-64.5,0),HX=38,HY=17.6;
const rot=(v,t)=>V(v.x*Math.cos(t)-v.y*Math.sin(t),v.x*Math.sin(t)+v.y*Math.cos(t),v.z);
const mid=(o,d,m,b)=>{const g=plate(o,d,m,b);g.position.z=-d/2*S;const q=new T.Group;q.add(g);return q};
const clamp=(h,mod)=>{const c=G(h);const g=G(c,0,0,3.3);g.scale.y=1.09;
 {const o=[];const arc=(r,a,b)=>{for(let i=0;i<=14;i++){const t=mix(a,b,i/14)*rad;o.push([Math.cos(t)*r,Math.sin(t)*r])}};arc(16.2,38,142);o.push([-15,7.9],[-19,7.9],[-20.4,6.6],[-21.1,3],[-21.3,0],[-21.1,-3],[-20.4,-6.6],[-19,-7.9],[-15,-7.9]);arc(16.2,218,322);o.push([15,-7.9],[19,-7.9],[20.4,-6.6],[21.1,-3],[21.3,0],[21.1,3],[20.4,6.6],[19,7.9],[15,7.9]);put(g,plate(o,4.4,ARM,.6),0,0,-1.4);put(g,plate(o.map(([x,y])=>[x*.92,y*.9]),.4,PLATE,.1),0,0,2.9)}
 put(g,cyl(14.6,2,PLATE),0,0,-3.25);put(g,rbox(7.5,2.6,.4,.6,DARK,.05),0,14.6,-1.85);
 for(const s of [-1,1]){const bar=[[14,-.7],[32,-.7],[36,-.2],[39.4,1.6],[41.6,4.4],[42.4,7],[42.4,10.4],[39,10.4],[39,8],[38.4,5.6],[36.6,3.6],[34,2.7],[31,2.6],[14,2.6]],pad=[[36.6,10],[36.6,19],[34,18.4],[31.4,17],[31.2,16],[34.4,10.9]];
  const J=(o,m,b)=>{const t=o.map(([x,y])=>[s*x,y]),q=plate(s<0?t.reverse():t,10.6,m,b);put(g,q,0,0,10)},rj=[];for(let i=0;i<=8;i++){const t=i/8*90*rad;rj.push([42.6-5.4*Math.sin(t),13.7+4.4*Math.cos(t)])};const e=(p,h,m,b,y=0)=>{const q=plate(p.map(([x,z])=>[s*x,z]),h,m,b),w=new T.Group;q.rotation.x=Math.PI/2;q.position.y=(h/2+y)*S;w.add(q);return w};g.add(e(bar,12.8,ARM,.4,-.5));J([...rj,...rj.map(([x,y])=>[x,-y]).reverse()],ARM,.25);J([[42.6,-18.6],[44.2,-18.3],[44.4,-17.8],[44.4,17.8],[44.2,18.3],[42.6,18.6]],ARM,.15);g.add(e(pad,34,PAD,.6))}
 k.part('clamp',g,{zoom:14});return c};
/* Multifunctional Module 2: plugs into the output port of the roll motor. Seen from the camera side the head is 39.5 x 15.3 mm */
const module=h=>{const m=G(h,-20.6,0,-6.4),t=G(m);put(t,rbox(33.4,18.6,7,1.6,BODY,.5),-16.6,0,-3.5);for(const s of [-1,1]){const b=rbox(6,1.6,4.4,.6,PLATE,.3);put(t,b,-5.6,s*9.6,-2.2);put(t,rbox(3.2,2,5,.7,PLATE,.3),1.2,s*8.2,-2.5)}put(t,rbox(5,8.6,2.8,1.2,METAL,.2),2,0,-1.4);
 const b=G(m,-40.7,0,0);b.add(rbox(15.3,39.5,11.5,5.6,BODY,.6));b.children[0].position.z=-4*S;put(b,rbox(11.5,30,4,4,PLATE,1),0,0,-7);k.part('module',t,{zoom:14});k.part('module',b,{zoom:14});
 const f=G(b,0,0,7.5);{const g=G(f,0,-11.1,0);g.add(ring(6,4.9,.7,DARK));g.add(cyl(4.9,.35,GLASS));put(g,ring(2.4,1.7,.1,PLATE),0,0,.34);k.part('trackcam',g,{zoom:7})}{const g=G(f,0,6.9,0);g.add(rbox(11,21.4,.5,3,LENS,.12));k.part('light',g,{zoom:7})}
 for(const s of [-1,1]){const g=G(m,-5.6,s*10.4,0);g.rotation.x=-s*Math.PI/2;g.add(rbox(5,3.4,.5,.9,DARK,.15));k.part('release',g,{zoom:7,n:[0,s,.3],press:1})}
 {const g=G(m,-17.5,-9.3,0);g.rotation.x=Math.PI/2;g.add(k.frame(10.2*S,4*S,.4*S,.5*S,1.9*S,PLATE));put(g,rbox(8.9,2.9,.1,1.4,HOLE,0),0,0,.05);put(g,box(6.4,.6,.25,METAL),0,0,.08);k.part('modport',g,{zoom:6,n:[0,-1,.3]})}return m};
const gimbal=(p,pose)=>{const fold=pose=='folded',tilt=pose=='rod'?0:TILT,g=G(p,0,151.9,-1.8);g.rotation.order='XYZ';
 /* unfolded: the arm swings open on the hinge, and pan and tilt motors turn until the phone side faces straight ahead */
 const open=fold?0:-119.8*rad,a=rot(aP,open),n0=rot(nP,open),na=n0.dot(a);let phi=fold?-Math.PI/2:0;
 if(!fold){const f=q=>a.clone().applyEuler(new T.Euler(0,q,0)).applyEuler(new T.Euler(tilt,0,0)).z-na;let lo=-.6,hi=1;for(let i=0;i<50;i++){const m=(lo+hi)/2;f(m)*f(lo)<=0?hi=m:lo=m}phi=(lo+hi)/2}
 g.quaternion.setFromEuler(new T.Euler(tilt,0,0)).multiply(new T.Quaternion().setFromEuler(new T.Euler(0,phi,0)));
 /* pan motor and lower arm */
 {const m=G(g);put(m,up(17.6,1,DARK),0,-.8,0);put(m,up(17.8,14.1,BODY),0,.2,0);put(m,up(17.4,.5,LINE),0,14.2,0);put(m,up(17.8,2.4,BODY,{top:17}),0,15.7,0);put(m,up(12.4,.25,PLATE),0,18.05,0);put(m,upRing(15.6,15.2,.12,LINE),0,18.05,0);
  const at=(x,z)=>{const q=Math.atan2(x,z)-(fold?0:phi),r=Math.hypot(x,z);return [Math.sin(q)*r,Math.cos(q)*r,q]};{const [x,z,q]=at(8.6,14.6),b=G(m,Math.sin(q)*17,3.4,Math.cos(q)*17);b.rotation.y=q;b.add(rbox(1.5,2.6,.12,.7,LINE,0))}{const [x,z,q]=at(-12.5,5.2),b=box(3.4,.2,2.4,HOLE);b.rotation.y=q;put(m,b,x,16.6,z)}
  k.part('pan',m,{zoom:12});
  /* tracking status indicator: a band around the motor, open at the side of the arm */
  {const q=[];for(let i=0;i<=64;i++){const t=mix(43,-203,i/64)*rad-(fold?0:phi);q.push([Math.sin(t)*17.75,14.95,Math.cos(t)*17.75])}const l=G(m);l.add(wire(q,.55,LED));k.part('funcled',l,{zoom:12})}
  /* NFC area on top, with its own light */
  {const n=G(m,0,18.3,0);n.rotation.x=-Math.PI/2;n.rotation.z=(fold?0:-phi)+Math.PI/2*0;put(n,cyl(12.3,.06,PLATE),0,0,0);put(n,k.text('NFC',{h:2.6*S,color:'#c9cfd0'}),0,0,.1);k.part('nfc',n,{zoom:10,el:.8})}
  {const [x,z,q]=at(15.6,5.5),l=G(m,x*.86,18.15,z*.86);l.rotation.y=q;const b=rbox(3,1.3,.2,.6,LED,0);b.rotation.x=-Math.PI/2;l.add(b);k.part('nfcled',l,{zoom:8,el:.8})}
  const lo=[[0,.3],[18,.3],[20.5,3.9],[22.4,4.1],[29.8,4.1],[36.3,4.3],[41,6],[45.3,8.5],[48.2,11.6],[48.6,14],[46.5,15.4],[42,12],[38,9.4],[33,10.6],[29.6,13.2],[28.7,18.1],[0,18.1]];g.add(mid(lo,W,BODY,.6))}
 {const h=G(g,HX,HY,0),c=(r,l,z,m)=>put(h,cyl(r,l,m),0,0,z);c(9,W+.6,-W/2-.3,ARM);for(const s of [-1,1]){const q=G(h,0,0,s*(W/2+.3));if(s<0)q.rotation.y=Math.PI;q.add(ring(7.6,6.3,.7,DARK));q.add(cyl(6.2,.55,s>0?SILVER:PLATE))}k.part('hinge',h,{zoom:10})}
 /* upper arm with the outer half of the tilt motor */
 const A=G(g,HX,HY,0);A.rotation.z=open;const B=G(A,-HX,-HY,0);
 {const o=[[39.5,W/2],[-19,W/2],[-24,10.2],[-28,11.7],[-31.6,13]];for(let i=0;i<=60;i++){const t=(50+i*260/60)*rad;o.push([EX+Math.cos(t)*15.8,Math.sin(t)*15.8])}o.push([-31.6,-13],[-28,-11.7],[-24,-10.2],[-19,-W/2],[39.5,-W/2]);const lay=(o,h,m,b,y)=>{const q=plate(o,h,m,b);q.rotation.x=-Math.PI/2;q.position.y=y*S;B.add(q);return q};const pr=o.map(([x,y])=>[x,-y]).reverse();lay(pr,9.6,ARM,1,18.6);lay(pr.map(([x,z])=>[(x-EX)*(x>0?.92:.9)+EX,z*.84]),3.6,ARM,1,28.1);put(B,box(1.4,1,4.4,LINE),4,18.3,-1);{const p=rbox(17,12.6,1.6,2.4,BODY,.4);p.rotation.x=Math.PI/2;put(B,p,21,18.7,0)}
  const e=G(B,0,0,0);put(e,up(15.6,.5,LINE),EX,18.2,0);put(e,up(15.8,11.8,ARM),EX,6.4,0);k.part('tilt',e,{zoom:12})}
 /* arm to the phone: turned 90 degrees on the tilt motor when open */
 const E=G(B,EX,0,0),C=G(E,-EX,0,0);
 if(!fold){const inv=g.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).invert(),t=V(0,0,1).applyQuaternion(inv),fl=v=>v.clone().sub(aP.clone().multiplyScalar(v.dot(aP))).normalize(),u=fl(nP),w=fl(t);E.quaternion.setFromAxisAngle(aP,Math.atan2(u.clone().cross(w).dot(aP),u.dot(w)))}
 {const o=smooth([[-20.3,15.6],[-20.3,0],[-20.3,-25.6],[-19.8,-30.9],[-17.9,-37.2],[-16.5,-40.4],[-13.7,-45.1]],5,false).map(q=>[q[0],q[1]]),i=smooth([[-23,-48.5],[-27.2,-44.6],[-28.1,-38.7],[-30.8,-28.3],[-31.2,-15],[-31.7,3],[-32.6,5.6],[-34.5,7.5]],5,false).map(q=>[q[0],q[1]]);C.add(mid([...o,...i,[-34.5,15.6]],W,ARM,.6));put(C,box(.5,5.4,3,LINE),-20.2,-15,0)}
 const Hq=(X)=>{const Z=nP.clone(),Y=Z.clone().cross(X).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X.clone().normalize(),Y,Z))};
 const R=G(C,FC.x,FC.y,0);R.quaternion.copy(Hq(xP));
 /* roll motor: the housing belongs to the arm, the front half turns with the phone */
 {const m=G(R);const o=[];for(let i=0;i<=30;i++){const t=(-125+i*250/30)*rad;o.push([Math.cos(t)*17.1,Math.sin(t)*17.1])}o.push([-15.5,9.75],[-21,9.75],[-21,-9.75],[-15.5,-9.75]);put(m,plate(o,10.6,ARM,.8),0,0,-23.9);const c=[];for(let i=0;i<=30;i++){const t=(-130+i*260/30)*rad;c.push([Math.cos(t)*15.2,Math.sin(t)*15.2])}c.push([-14,7.5],[-19,7],[-19,-7],[-14,-7.5]);put(m,plate(c,3.4,PLATE,1.2),0,0,-27.1);put(m,cyl(17,.4,LINE),0,0,-13.6);k.part('roll',m,{zoom:11,n:[0,0,-1]})}
 let X=xP;if(!fold){R.updateWorldMatrix(true,false);X=null}
 const H=G(C,FC.x,FC.y,0);if(X)H.quaternion.copy(Hq(X));else{const q=g.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).multiply(E.quaternion).invert();H.quaternion.copy(q)}
 {const f=G(H);put(f,cyl(17.1,10.9,ARM),0,0,-13.2);put(f,cyl(17.1,2.2,ARM,{top:16.4}),0,0,-2.3);put(f,ring(14.4,13.8,.12,LINE),0,0,-.1);put(f,cyl(13.8,.1,PLATE),0,0,-.1);put(f,box(11.4,5.4,.14,PLATE),0,13.5,-.1);put(f,rbox(5,5,.25,1,DARK,.05),0,13.6,0);for(const x of [-1.2,1.2])for(const y of [-1.2,1.2])put(f,cyl(.75,.15,GOLD,{seg:18}),x,13.6+y,.2);k.part('mount',f,{zoom:10});
  const w=G(H,0,-16.9,-5.8);w.rotation.x=Math.PI/2;w.add(ring(3,1.9,.5,METAL));w.add(cyl(1.9,.35,HOLE));put(w,ring(1.9,1.4,.4,METAL),0,0,0);k.part('counter',w,{zoom:7,n:[0,-.8,.6]});
  const u=G(H,-17,.2,-7);u.rotation.y=-Math.PI/2;put(u,plate(smooth([[-4.8,-9.3],[4.2,-9.3],[4.8,-8.6],[4.8,8.6],[4.2,9.3],[-4.8,9.3],[-5.2,8.6],[-5.2,-8.6]],3),5.1,ARM,1.1),0,0,-2.4);put(u,k.frame(4.6*S,10.4*S,.4*S,.5*S,2.2*S,DARK),1,0,2.55);put(u,rbox(3.4,9.2,.2,1.6,HOLE,0),1,0,2.6);put(u,box(.7,6.4,.35,METAL),1,0,2.7);k.part('out',u,{zoom:7,n:[-1,0,.3]})}
 if(!fold){k.extra('clamp',clamp(H,false));k.extra('module',module(H))}
 return g};
{const u=G(root);gimbal(u,'open');k.extra('folded',u,true);k.extra('rod',u,true);const f=G(root);gimbal(f,'folded');k.extra('folded',f);
 const r=G(root),L=215,q=G(r,0,L,0);gimbal(q,'rod');{const c=G(r,0,151.9,-1.8);c.rotation.x=TILT;put(c,upRing(17.3,14.5,.9,DARK),0,-.9,0);put(c,up(14.6,.2,HOLE),0,-.8,0)}
 const st=G(r,0,0,-1.8);const seg=[[20,36],[17.6,33],[16,34],[14.3,34],[12.6,33],[10.9,39]];let y=149.5,f1=(L+1.4)/seg.reduce((a,b)=>a+b[1],0);for(const [d,l] of seg){const h=l*f1;put(st,up(d/2,h,ROD),0,y,0);if(d<20)put(st,up(d/2+1.1,1.9,DARK),0,y-1.9,0);y+=h}put(st,up(6.6,6.4,DARK,{seg:8}),0,y-6.4,0);put(st,up(13.5,1.2,DARK,{top:17.2}),0,y-1.1,0);k.part('rod',st,{zoom:30});k.extra('rod',r)}
};
