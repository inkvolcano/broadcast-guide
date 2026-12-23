/* DJI Osmo Mobile 8, 3D model. Scale: 0.04 units per mm.
 Overall size from the DJI specs page: folded 190 x 95 x 46 mm, unfolded 288 x 107 x 96 mm.
 Handle, joints and arms are measured from the square-on side view on p. 8 and the front view on p. 6 of the manual, the rear from p. 15,
 the rod from p. 9, the clamp from p. 6 and 8, the module from p. 7, 8 and 22, the tripod from p. 6 and 8.
 Handle: x = 0 its middle, y = 0 its underside, +z the button side. All numbers are mm.
 Gimbal frame P: y along the pan motor axis (leans 14.8 degrees to the front), x along the lower arm, folded pose as in the side view. */
const MOBILE8=k=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),TILT=14.8*rad;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#252627',.55),ARM=q3('#252627',.55),DARK=q3('#141414',.7),GRIP=q3('#232425',.9),PLATE=q3('#252627',.55),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a9afb2',{metalness:.8,roughness:.32}),LINE=q3('#0c0c0d',.9,{envMapIntensity:.2}),ROD=k.mat('#8d9396',{metalness:.55,roughness:.4}),PAD=q3('#1c1d1e',.95),GLASS=q3('#060707',.12,{metalness:.2}),FACE=new T.MeshBasicMaterial({color:new T.Color('#101214').convertSRGBToLinear(),toneMapped:false}),INK=k.mat('#c9cfd0',{roughness:.7}),LENS=k.mat('#e4e4e4',{roughness:.5}),GOLD=METAL,LED=k.mat('#7d8488',{roughness:.4}),CAP=k.mat('#8b837e',{metalness:.6,roughness:.35}),COPPER=k.mat('#b8622f',{metalness:.6,roughness:.35}),RED=q3('#c00612',.8,{envMapIntensity:.2});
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
const HR=[[6.6,17,6.6,-16.8,16.8,2.6],[15,18.2,15,-17.5,17,2.6],[25,18.9,25,-18.2,17.3,2.6],[35,19.5,35,-18.8,17.5,2.6],[45,19.9,45,-19.1,17.7,2.6],[55,20,55,-19.2,17.8,2.6],[65,20,65,-19.1,17.9,2.6],[75,19.6,75,-19,17.9,2.6],[82,19.3,82,-18.5,17.9,2.6],[88,20,88,-17.4,18,2.7],[93,21.4,93,-16.5,18.1,2.8],[98,21.9,98,-16,18.3,2.9],[103,21.9,103,-16.7,18.5,3],[107,21.9,107,-18.4,18.7,3],[110,21.9,110,-21,18.9,3],[112.6,21.8,112.6,-23.3,19,3],[118,21.6,118,-23.1,19.15,3],[125,20.9,126,-22.7,19.2,3],[132,20.2,135,-22.1,18.9,2.9],[137.5,19.4,142,-21.2,18.4,2.7],[140.5,17.4,147,-20.2,17.9,2.4],[142,14.7,150.8,-19.4,17.5,2.05]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),hv=y=>{let i=1;while(i<HR.length-1&&y>(HR[i][0]+HR[i][2])/2)i++;const a=HR[i-1],b=HR[i],ya=(a[0]+a[2])/2,yb=(b[0]+b[2])/2,t=Math.max(0,Math.min(1,(y-ya)/(yb-ya)));return a.map((q,j)=>mix(q,b[j],t))};
const sec=(r,o=0,n=72)=>{const [yf,zf,yb,zb,w,e]=r,p=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI,x=pw(Math.sin(t),e)*(w+o),c=pw(Math.cos(t),e),u=(c+1)/2;p.push([x,mix(yb,yf,u),mix(zb-o,zf+o,u)])}return p};
/* point and outward normal on the side of the handle */
const side=(y,z,s,o=0)=>{const f=z=>{const [,zf,,zb,w,e]=hv(y),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)},x=f(z)+o,d=(f(z+.3)-f(z-.3))/.6;return {p:[s*x,y,z],n:V(s,0,-d).normalize()}};
const onSide=(p,y,z,s,o)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y));return g};
const handle=G(root);
{const R=[];for(let y=6.6;y<146;y+=1.4)R.push(sec(hv(y)));R.push(sec(HR.at(-1)));handle.add(skin(R,BODY))}
/* seam between the front and rear shell, both sides */
for(const s of [-1,1])handle.add(wire([[7.6,0],[40,0],[85,0],[95,-.5],[110,-2.2],[120,-3.7],[126,-4.2],[133,-4],[140,-3]].map(([y,z])=>side(y,z,s,.03).p),.13,LINE));
/* rubber insert that wraps around the back */
{const g=G(handle),zt=[[13.6,-14],[14,-8],[14.6,-5],[16,-3.6],[18.5,-3],[85,-3],[95,-3.9],[105,-5],[108,-5.8],[110.5,-7],[112.5,-9],[113.6,-12],[114.6,-16],[115.4,-19.6]],O=.28;
 for(const s of [-1,1]){const v=[],ix=[],n=22,ys=[13.6,14,14.6,15.2,16,17,18.5];for(let y=22;y<104;y+=3)ys.push(y);for(let y=104;y<=110.4;y+=.8)ys.push(y);
  const row=y=>{const r=hv(y),e=r[5],c=Math.max(-1,Math.min(1,(2*lin(zt,y)-r[1]-r[3])/(r[1]-r[3]))),ta=Math.acos(Math.sign(c)*Math.abs(c)**(e/2)),[,zf,,zb,w]=r;for(let i=0;i<=n;i++){const t=mix(ta,Math.PI,i/n),x=pw(Math.max(0,Math.sin(t)),e)*(w+O),q=pw(Math.cos(t),e);v.push(s*x,y,mix(zb-O,zf,(q+1)/2))}};ys.forEach(row);
  for(let r=0;r<ys.length-1;r++)for(let i=0;i<n;i++){const a=r*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}g.add(surfMesh(v,ix,GRIP));
  const v2=[],i2=[],y2=[110.4,111.4,112.4,113.4,114.4,115.3];y2.forEach(y=>{for(let i=0;i<=8;i++)v2.push(...side(y,mix(lin(zt,y),-20.2,i/8),s,O).p)});for(let r=0;r<y2.length-1;r++)for(let i=0;i<8;i++){const a=r*9+i;i2.push(a,a+1,a+9,a+1,a+10,a+9)}g.add(surfMesh(v2,i2,GRIP));
  g.add(wire(zt.map(([y,z])=>side(y,z,s,.25).p),.2,LINE))}
 k.part('grip',g,{zoom:12,n:[-.7,0,-1]})}
/* ---------- front plate with the buttons ---------- */
const F=G(handle,0,95.6,26.9);F.rotation.x=-7.3*rad;const fy=y=>(y-95.6)/Math.cos(7.3*rad);
{const o=smooth([[-9.5,136.2],[0,136.2],[9.5,136.2],[14,133.8],[15.5,129],[15.8,121],[17,116.5],[17.8,113],[17.3,106],[16.7,98.5],[15.2,93.8],[11.5,91.1],[5,90.4],[-1,90.1],[-8.8,91.3],[-13.5,95],[-16.4,100.5],[-16.9,105],[-15.9,113],[-15.5,121],[-15.4,129],[-14,133.8]],5).map(([x,y])=>[x,fy(y)]);const up2=y=>y<fy(103)?mix(fy(93.4),fy(103),(y-fy(90.1))/(fy(103)-fy(90.1))):y,R=(z,g,f)=>o.map(([x,y])=>[x*g,f(y),z]).reverse();F.add(skin([R(-7,1,y=>y),R(-5.2,1,y=>y),R(-1,.995,up2),R(-.4,.985,up2),R(0,.965,y=>mix(fy(114),up2(y),.985))],PLATE))}
{const g=G(F,.05,fy(128.25),.3);g.add(rbox(28.5,13.1,.35,5.6,FACE,.12));const sc=k.screen(19.6*S,9.4*S,700,(c,w,h,s)=>{const q=document.createElement('canvas');q.width=w*28.5/19.6;q.height=Math.round(q.width*13.1/28.5);OM8_UI.panel(q.getContext('2d'),q.width,q.height,s);c.fillStyle='#101214';c.fillRect(0,0,w,h);const u=q.width/28.5;c.drawImage(q,1.55*u,1.85*u,19.6*u,9.4*u,0,0,w,h)});put(g,sc,-2.9,0,.36);k.part('panel',g,{zoom:7})}
{const g=G(F,8.5,fy(128.2),.65);g.add(cyl(3.7,.35,DARK));g.add(ring(3.75,3.45,.4,LED));put(g,k.text('M',{h:2.6*S,color:'#e9eceb'}),0,0,.37);k.part('m',g,{zoom:6,press:1})}
{const g=G(F,11.6,fy(114.5),0);g.add(ring(5.3,3.75,.5,PLATE));const b=G(g);b.add(cyl(3.6,1.3,DARK,{top:3.45}));put(b,cyl(1.45,.1,RED),0,0,1.28);k.part('shutter',g,{zoom:6,press:1})}
{const g=G(F,9.2,fy(99.5),0);g.add(ring(5.3,4.2,.5,PLATE));g.add(cyl(4.05,1.3,DARK,{top:3.9}));for(const a of [0,Math.PI]){const q=[];for(let i=0;i<=8;i++){const t=a+(20+i*17)*rad;q.push([Math.cos(t)*2.3,Math.sin(t)*2.3,1.34])}g.add(wire(q,.2,INK));const h=plate([[-.7,0],[.7,0],[0,-1.1]],.1,INK,.01);h.rotation.z=a+Math.PI;put(g,h,Math.cos(a+20*rad)*2.3,Math.sin(a+20*rad)*2.3,1.3)}k.part('switch',g,{zoom:6,press:1})}
{const g=G(F,-5.9,fy(108.4),0);g.add(ring(9.1,7.6,.5,PLATE));g.add(cyl(7.6,.25,LINE));const st=G(g,0,.4,.2);st.add(cyl(3.2,2,DARK));put(st,cyl(5.65,2.6,DARK,{top:5.4}),0,0,1.7);put(st,cyl(3.95,.5,PAD),0,0,4.2);for(let i=-3;i<=3;i++){const l=2*Math.sqrt(Math.max(.1,15-i*i*1.2));put(st,box(l,.25,.25,LINE),0,i*1.08,4.65);put(st,box(.25,l,.25,LINE),i*1.08,0,4.65)}
 for(let i=0;i<4;i++){const a=i*90*rad;const q=[];for(let j=-4;j<=4;j++)q.push([Math.cos(a+j*5.5*rad)*4.75,Math.sin(a+j*5.5*rad)*4.75,4.36]);st.add(wire(q,.28,METAL));put(st,cyl(.55,.12,METAL,{seg:20}),Math.cos(a+45*rad)*4.75,Math.sin(a+45*rad)*4.75,4.3)}k.part('joystick',g,{zoom:7})}
/* side wheel on the left */
{const g=G(handle,-17,114,10.8);g.rotation.y=-Math.PI/2;put(g,cyl(10.2,2,BODY,{top:7.6}),0,0,.2);put(g,cyl(6.4,2.2,DARK),0,0,1.8);put(g,cyl(6.4,2.1,COPPER),0,0,3.9);put(g,cyl(6.1,3,CAP),0,0,5.9);for(let i=0;i<48;i++){const a=i*7.5*rad,b=box(.42,.42,3,CAP);b.rotation.z=a;put(g,b,Math.cos(a)*6.35,Math.sin(a)*6.35,7.4)}put(g,ring(6.5,5,.35,METAL),0,0,8.85);put(g,cyl(5,.25,DARK),0,0,8.9);k.part('wheel',g,{zoom:8,n:[-1,0,0],az:.5})}
/* charging port, left */
{const g=onSide(handle,128.2,-12.2,-1,-.1);g.add(rbox(11,16.6,.6,3.2,DARK,.2));put(g,k.frame(6*S,12*S,.5*S,.8*S,2.9*S,PLATE),0,0,.55);const u=k.frame(3.5*S,9.2*S,.45*S,.3*S,1.7*S,METAL);put(g,u,0,0,.6);put(g,rbox(2.8,8.5,.1,1.35,HOLE,0),0,0,.65);put(g,box(.7,6.4,.35,METAL),0,0,.7);k.part('usb',g,{zoom:7,n:[-1,0,-.4]})}
/* small marks next to the motor and the power mark on the right */
put(onSide(handle,140.4,-.4,-1,.02),rbox(1.7,2.6,.12,.8,LINE,0));
{const g=onSide(handle,129.5,16.6,1,.05);const q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*1.3,Math.sin(t)*1.3,.05])}g.add(wire(q,.2,INK));g.add(wire([[0,.2,.05],[0,.9,.05],[0,1.7,.05]],.2,INK));k.part('m',g,{zoom:6})}
/* NFC area, right side */
{const g=G(handle);const pts=[];const L=[[90.5,.5],[90.5,17],[123.5,17],[123.5,.5]];for(let e=0;e<4;e++){const a=L[e],b=L[(e+1)%4],n=e%2?12:6;for(let i=0;i<n;i++){const f=t=>side(mix(a[0],b[0],t),mix(a[1],b[1],t),1,.12).p;g.add(wire([f(i/n),f((i+.3)/n),f((i+.6)/n)],.16,INK))}}
 put(onSide(g,107,8.7,1,.1),k.text('NFC',{h:3*S,color:'#c9cfd0'}));k.part('nfc',g,{zoom:10,n:[1,0,0]})}
/* trigger and catch on the back */
{const bz=y=>{let i=1;while(i<HR.length-1&&y>HR[i][2])i++;const a=HR[i-1],b=HR[i];return mix(a[3],b[3],(y-a[2])/(b[2]-a[2]))};const g=G(handle,0,124.2,bz(124.2)+.2);g.rotation.y=Math.PI;const t=G(g);t.rotation.x=-2.7*rad;t.add(rbox(14,20.5,.5,3.6,DARK,.15));put(t,rbox(12,18.6,.5,2.4,BODY,.15),0,0,.2);const p=G(t,0,-3.2,.5);p.add(rbox(11.6,9.1,1.3,2.4,PAD,.35));for(let i=-4;i<=4;i++)put(p,rbox(9.8,.45,.4,.2,PAD,.1),0,i*.95,1.15);k.part('trigger',g,{zoom:7,n:[0,0,-1],press:1});
 const c=G(handle,0,140.6,bz(140.6)+.15);c.rotation.y=Math.PI;c.rotation.x=Math.atan2(bz(143.5)-bz(137.7),5.8);c.add(rbox(3.3,6.6,.5,.7,LINE,.1));put(c,box(2.2,5.8,.1,HOLE),0,0,.5)}
/* ---------- base: closed tripod or opened legs ---------- */
{const g=G(handle);const R=[];for(const [y,o] of [[0,-3],[.25,-2.5],[.8,-2],[1.6,-1.5],[2.6,-1],[3.8,-.5],[5,-.15],[5.9,0]])R.push(sec([y,17+o,y,-16.8+o*-1,16.8+o,2.7]));const c=G(g);c.add(skin(R,BODY));const cs=(y,o)=>sec([y,17+o,y,-16.8-o,16.8+o,2.7],.04),ln=(f,w)=>{const q=cs(5.4,-.08).filter(f);return q.length>2&&c.add(wire(q,w,LINE))};ln(p=>p[2]>0&&Math.abs(p[0])<7.4,.42);for(const s of [-1,1]){ln(p=>s*p[0]>0&&p[2]<-.2&&p[2]>-13,.42);put(c,box(.8,1.2,2,DARK),s*17,5.3,0);const a=s>0?8:64;c.add(wire([[5.9,0],[5,-.15],[3.8,-.5],[2.6,-1],[1.6,-1.5],[.8,-2],[.25,-2.5]].map(([y,o])=>cs(y,o)[a]),.13,LINE))}
 k.part('tripod',c,{zoom:12});const q=G(g,0,-.02,0);q.rotation.x=Math.PI/2;q.add(ring(4.4,3.2,.25,METAL));q.add(cyl(3.2,.12,HOLE));for(const r of [3.1,2.8])put(q,ring(r,r-.12,.2,METAL),0,0,0);k.part('port14',q,{zoom:8,n:[0,-1,0]});k.extra('tripod',g,true)}
put(handle,up(16.6,.8,LINE),0,5.9,0);
{const g=G(handle,0,6.4,0);k.extra('tripod',g);const hub=up(9.5,6,DARK);put(g,hub,0,-6.2,0);
 for(const a of [0,120,240]){const L=G(g);L.rotation.y=a*rad;put(L,rbox(7,4.4,5.4,1.6,DARK),0,-2,8.4);const pin=cyl(1.1,9,METAL,{seg:24});pin.rotation.y=Math.PI/2;put(L,pin,-4.5,-1.6,12.4);
  const s=G(L,0,-1,14.2);s.rotation.x=9.8*rad;const bar=plate([[-9.5,-5.6],[9.5,-5.6],[9.5,-2.6],[7.4,-.6],[3.8,.35],[0,.6],[-3.8,.35],[-7.4,-.6],[-9.5,-2.6]],56,DARK,.5);s.add(bar);for(let i=0;i<5;i++)put(s,box(14,1.3,9,PAD),0,-6,6+i*10.4);
  const f=plate(smooth([[-13.3,-13.6],[-9.4,-9.3],[-5.4,-6.3],[0,-5.4],[5.4,-6.3],[9.4,-9.3],[13.3,-13.6],[11.4,-16.4],[8.5,-17.7],[3.8,-17.9],[2.2,-17.2],[0,-16.9],[-2.2,-17.2],[-3.8,-17.9],[-8.5,-17.7],[-11.4,-16.4]],4),6,DARK,.8);bend(f);put(L,f,0,-.6,69);const pad=rbox(17,1.4,4.4,.6,PAD);bend(pad);put(L,pad,0,-17.9,69.8)}
 k.part('tripod',g,{zoom:15})}
/* ---------- gimbal ---------- */
const W=19.5,EX=-37.4,NA=16.7*rad,aP=V(0,-1,0),nP=V(-Math.cos(NA),-Math.sin(NA),0),xP=V(Math.sin(NA),-Math.cos(NA),0),FC=V(-31.6,-68,0),HX=31.8,HY=20.5;
const rot=(v,t)=>V(v.x*Math.cos(t)-v.y*Math.sin(t),v.x*Math.sin(t)+v.y*Math.cos(t),v.z);
const mid=(o,d,m,b)=>{const g=plate(o,d,m,b);g.position.z=-d/2*S;const q=new T.Group;q.add(g);return q};
const clamp=(h,mod)=>{const c=G(h);const g=G(c,0,0,3.3);
 {const o=[];const arc=(r,a,b)=>{for(let i=0;i<=14;i++){const t=mix(a,b,i/14)*rad;o.push([Math.cos(t)*r,Math.sin(t)*r])}};arc(15.8,38,142);o.push([-15,7.9],[-19,7.9],[-20.4,6.6],[-21.1,3],[-21.3,0],[-21.1,-3],[-20.4,-6.6],[-19,-7.9],[-15,-7.9]);arc(15.8,218,322);o.push([15,-7.9],[19,-7.9],[20.4,-6.6],[21.1,-3],[21.3,0],[21.1,3],[20.4,6.6],[19,7.9],[15,7.9]);put(g,plate(o,4.4,ARM,.6),0,0,-1.4);put(g,plate(o.map(([x,y])=>[x*.92,y*.9]),.4,PLATE,.1),0,0,2.9)}
 put(g,cyl(14.6,2,PLATE),0,0,-3.25);put(g,rbox(5,5,.3,1,DARK,.05),0,11.4,-3.4);for(const x of [-1.2,1.2])for(const y of [-1.2,1.2]){const q=cyl(.6,1,GOLD,{seg:18});put(g,q,x,11.4+y,-4)}
 for(const s of [-1,1]){const bar=[[14,-.7],[32,-.7],[36,-.2],[39.4,1.6],[41.6,4.4],[42.4,7],[42.4,10.4],[39,10.4],[39,8],[38.4,5.6],[36.6,3.6],[34,2.7],[31,2.6],[14,2.6]],pad=[[36.6,10],[36.6,19],[34,18.4],[31.4,17],[31.2,16],[34.4,10.9]];
  const J=(o,m,b)=>{const t=o.map(([x,y])=>[s*x,y]),q=plate(s<0?t.reverse():t,10.6,m,b);put(g,q,0,0,10)},rj=[];for(let i=0;i<=8;i++){const t=i/8*90*rad;rj.push([42.6-5.4*Math.sin(t),13.7+4.4*Math.cos(t)])};const e=(p,h,m,b,y=0)=>{const q=plate(p.map(([x,z])=>[s*x,z]),h,m,b),w=new T.Group;q.rotation.x=Math.PI/2;q.position.y=(h/2+y)*S;w.add(q);return w};g.add(e(bar,12.8,ARM,.4,-.5));J([...rj,...rj.map(([x,y])=>[x,-y]).reverse()],ARM,.25);J([[42.6,-18.6],[44.2,-18.3],[44.4,-17.8],[44.4,17.8],[44.2,18.3],[42.6,18.6]],ARM,.15);g.add(e(pad,34,PAD,.6))}
 k.part('clamp',g,{zoom:14});if(mod)module(c);return c};
const module=c=>{const m=G(c,-52.6,0,3.8);const bx=G(m);bx.add(rbox(17.2,41.5,27,5,BODY,1.6));put(bx,box(2,16,14,PAD),8.4,0,6);k.part('module',bx,{zoom:12});
 const f=G(m,0,0,27);{const g=G(f,0,-11.5,0);g.add(ring(6.3,5,.8,DARK));g.add(cyl(5,.4,GLASS));k.part('trackcam',g,{zoom:7})}{const g=G(f,0,-3.8,0);g.add(rbox(3,1.5,.15,.7,LED,0));k.part('camled',g,{zoom:6})}{const g=G(f,0,8,0);g.add(rbox(11.4,20.6,.7,2.6,LENS,.12));k.part('light',g,{zoom:7})}
 const t=G(m,0,20.75,0);t.rotation.x=-Math.PI/2;{const g=G(t,0,-17.4,0);g.add(ring(2.8,1.7,.35,DARK));g.add(cyl(1.7,.45,PLATE));const q=[];for(let i=0;i<=12;i++){const a=(130+i*23.3)*rad;q.push([Math.cos(a)*.95,Math.sin(a)*.95,.48])}g.add(wire(q,.13,INK));put(g,box(.25,.9,.06,INK),0,.55,.46);k.part('bright',g,{zoom:6,press:1})}
 {const g=G(t,0,-8.9,0);g.add(ring(2.8,1.7,.35,DARK));g.add(cyl(1.7,.45,PLATE));put(g,ring(.75,.55,.08,INK),0,0,.45);for(let i=0;i<8;i++){const a=i*45*rad,b=cyl(.16,.08,INK,{seg:10});put(g,b,Math.cos(a)*1.1,Math.sin(a)*1.1,.45)}for(const s of [-1,1])put(g,k.frame(1.5*S,.8*S,.08*S,.2*S,.38*S,INK),4.9,s*.55,0),g.children.at(-1).rotation.z=Math.PI/2;k.part('ctemp',g,{zoom:6,press:1})}
 const r=G(m,0,0,0);r.rotation.y=Math.PI;{const g=G(r,0,9,0);g.add(k.frame(5*S,10.4*S,.4*S,.8*S,2.4*S,PLATE));put(g,rbox(3.5,8.9,.1,1.7,HOLE,0),0,0,.05);put(g,box(.7,6.4,.25,METAL),.2,0,.1);k.part('modport',g,{zoom:6})}{const g=G(r,0,0,0);g.add(rbox(7.3,6.4,1.4,1.4,PLATE,.3));put(g,box(1.4,1.4,.08,INK),.7,-.3,1.4);g.add(wire([[.1,1.1,1.45],[-.6,1.1,1.45],[-1,.75,1.45],[-.6,.3,1.45],[.2,.3,1.45]],.14,INK));k.part('release',g,{zoom:6,press:1})}{const g=G(r,0,-8,0);g.add(rbox(1.5,3,.15,.7,LED,0));k.part('camled',g,{zoom:6})}
 {const g=G(m,-8.6,-20.75,0);[[11.5,'1'],[7.6,'2']].forEach(([z,n])=>{const q=[];for(let i=0;i<=8;i++){const a=(180+i*11.25)*rad,R=4.4;q.push([4.6+Math.cos(a)*4.75,4.6+Math.sin(a)*4.75,z])}g.add(wire([[-.12,7,z],...q,[7,-.12,z]],.5,LED))});k.part('micled',g,{zoom:7,n:[-1,-.7,.4]})}};
const gimbal=(p,pose)=>{const fold=pose=='folded',tilt=pose=='rod'?0:TILT,g=G(p,0,147.4,-2.15);g.rotation.order='XYZ';
 /* unfolded: the arm swings open on the hinge, and pan and tilt motors turn until the phone side faces straight ahead */
 const open=fold?0:-119.8*rad,a=rot(aP,open),n0=rot(nP,open),na=n0.dot(a);let phi=fold?-Math.PI/2:0;
 if(!fold){const f=q=>a.clone().applyEuler(new T.Euler(0,q,0)).applyEuler(new T.Euler(tilt,0,0)).z-na;let lo=-.6,hi=1;for(let i=0;i<50;i++){const m=(lo+hi)/2;f(m)*f(lo)<=0?hi=m:lo=m}phi=(lo+hi)/2}
 g.quaternion.setFromEuler(new T.Euler(tilt,0,0)).multiply(new T.Quaternion().setFromEuler(new T.Euler(0,phi,0)));
 /* pan motor and lower arm */
 {const m=G(g);m.add(put(m,up(17.5,1.7,DARK),0,-.9,0));put(m,up(17,15,BODY),0,1.1,0);put(m,up(17,.5,BODY,{top:16.3}),0,16.1,0);put(m,up(12.4,.25,PLATE),0,16.45,0);put(m,upRing(15.9,12.5,.12,DARK),0,16.5,0);
  const at=(x,z)=>{const q=Math.atan2(x,z)-(fold?0:phi),r=Math.hypot(x,z);return [Math.sin(q)*r,Math.cos(q)*r,q]};{const [x,z,q]=at(8.6,14.6),b=G(m,Math.sin(q)*17,3.4,Math.cos(q)*17);b.rotation.y=q;b.add(rbox(1.5,2.6,.12,.7,LINE,0))}{const [x,z,q]=at(-12.5,5.2),b=box(3.4,.2,2.4,HOLE);b.rotation.y=q;put(m,b,x,16.6,z)}
  k.part('pan',m,{zoom:12});const [x,z,q]=at(4.5,13.4),l=G(m,x,16.6,z);l.rotation.y=q;l.rotation.x=0;const b=rbox(4,1.5,.2,.7,LED,0);b.rotation.x=-Math.PI/2;l.add(b);k.part('funcled',l,{zoom:8,el:.6});
  const lo=[[0,1.3],[17.6,1.3],[18.2,3.4],[19.8,4.6],[24,4.7],[30,4.9],[34,6.1],[37,8.6],[39.6,12.2],[42.3,16.6],[41.6,17.9],[40.2,18.6],[37,14],[31.8,12],[26.5,14.2],[23.4,16.4],[0,16.4]];g.add(mid(lo,W,BODY,.6))}
 {const h=G(g,HX,HY,0),c=(r,l,z,m)=>put(h,cyl(r,l,m),0,0,z);c(8.5,W+.6,-W/2-.3,ARM);for(const s of [-1,1]){const q=G(h,0,0,s*(W/2+.3));if(s<0)q.rotation.y=Math.PI;q.add(ring(7.5,6.2,.7,DARK));q.add(cyl(6.2,.55,s>0?CAP:PLATE))}k.part('hinge',h,{zoom:10})}
 /* upper arm with the outer half of the tilt motor */
 const A=G(g,HX,HY,0);A.rotation.z=open;const B=G(A,-HX,-HY,0);
 {const o=[[27,W/2],[-14,W/2],[-19,10.2],[-23,11.7],[-26.5,13]];for(let i=0;i<=60;i++){const t=(50+i*260/60)*rad;o.push([EX+Math.cos(t)*16.2,Math.sin(t)*16.2])}o.push([-26.5,-13],[-23,-11.7],[-19,-10.2],[-14,-W/2],[27,-W/2]);const lay=(o,h,m,b,y)=>{const q=plate(o,h,m,b);q.rotation.x=-Math.PI/2;q.position.y=y*S;B.add(q);return q};const pr=o.map(([x,y])=>[x,-y]).reverse();lay(pr,12.3,ARM,1,18);lay(pr.map(([x,z])=>[(x-EX)*(x>0?.92:.9)+EX,z*.84]),1.4,PLATE,.4,30.1);put(B,box(3.4,1,4,LINE),-14,17.8,-1);
  const e=G(B,0,0,0);put(e,up(16.3,.5,LINE),EX,17.6,0);put(e,up(16.2,10.2,ARM),EX,7.5,0);k.part('tilt',e,{zoom:12})}
 /* arm to the phone: turned 90 degrees on the tilt motor when open */
 const E=G(B,EX,0,0),C=G(E,-EX,0,0);
 if(!fold){const inv=g.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).invert(),t=V(0,0,1).applyQuaternion(inv),fl=v=>v.clone().sub(aP.clone().multiplyScalar(v.dot(aP))).normalize(),u=fl(nP),w=fl(t);E.quaternion.setFromAxisAngle(aP,Math.atan2(u.clone().cross(w).dot(aP),u.dot(w)))}
 {const o=smooth([[-19.8,17],[-19.8,0],[-19.8,-20],[-19.7,-29],[-18.2,-34],[-14.2,-39],[-11.5,-43.5]],5,false).map(q=>[q[0],q[1]]),i=smooth([[-20,-48],[-23.4,-46],[-28,-41],[-30.2,-35.5],[-30.4,-30],[-30.4,-15],[-30.4,3],[-31.2,5.6],[-33,7.5]],5,false).map(q=>[q[0],q[1]]);C.add(mid([...o,...i,[-33,17]],W,ARM,.6));const s=smooth([[-19.8,14],[-19.8,-29],[-18.2,-34],[-14.2,-39],[-11.5,-43.5]],5,false);C.add(mid([...s.map(q=>[q[0]+.9,q[1]]),...s.map(q=>[q[0],q[1]]).reverse()],W-6,PLATE,.2));put(C,box(1,5.4,3,LINE),-18.7,-15,0)}
 const Hq=(X)=>{const Z=nP.clone(),Y=Z.clone().cross(X).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X.clone().normalize(),Y,Z))};
 const R=G(C,FC.x,FC.y,0);R.quaternion.copy(Hq(xP));
 /* roll motor: the housing belongs to the arm, the front half turns with the phone */
 {const m=G(R);const o=[];for(let i=0;i<=30;i++){const t=(-125+i*250/30)*rad;o.push([Math.cos(t)*17.1,Math.sin(t)*17.1])}o.push([-15.5,9.75],[-21,9.75],[-21,-9.75],[-15.5,-9.75]);put(m,plate(o,10.6,ARM,.8),0,0,-23.9);const c=[];for(let i=0;i<=30;i++){const t=(-130+i*260/30)*rad;c.push([Math.cos(t)*15.2,Math.sin(t)*15.2])}c.push([-14,7.5],[-19,7],[-19,-7],[-14,-7.5]);put(m,plate(c,3.4,PLATE,1.2),0,0,-27.1);put(m,cyl(17,.4,LINE),0,0,-13.6);k.part('roll',m,{zoom:11,n:[0,0,-1]});
  const l=G(m,-8.3,1.8,-27.1);l.rotation.y=Math.PI;l.add(rbox(4.6,2.8,.15,1.4,LINE,0));l.add(rbox(3.6,1.8,.25,.9,LED,0));k.part('funcled',l,{zoom:8,n:[0,0,-1]})}
 let X=xP;if(!fold){R.updateWorldMatrix(true,false);X=null}
 const H=G(C,FC.x,FC.y,0);if(X)H.quaternion.copy(Hq(X));else{const q=g.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).multiply(E.quaternion).invert();H.quaternion.copy(q)}
 {const f=G(H);put(f,cyl(17.1,10.9,ARM),0,0,-13.2);put(f,cyl(17.1,2.2,ARM,{top:16.4}),0,0,-2.3);put(f,ring(14.4,13.8,.12,LINE),0,0,-.1);put(f,cyl(13.8,.1,PLATE),0,0,-.1);put(f,box(11.4,5.4,.14,PLATE),0,13.5,-.1);put(f,rbox(5,5,.25,1,DARK,.05),0,13.6,0);for(const x of [-1.2,1.2])for(const y of [-1.2,1.2])put(f,cyl(.75,.15,GOLD,{seg:18}),x,13.6+y,.2);k.part('mount',f,{zoom:10});
  const w=G(H,0,-16.9,-5.8);w.rotation.x=Math.PI/2;w.add(ring(3,1.9,.5,METAL));w.add(cyl(1.9,.35,HOLE));put(w,ring(1.9,1.4,.4,METAL),0,0,0);k.part('counter',w,{zoom:7,n:[0,-.8,.6]});
  const u=G(H,-17,.2,-7);u.rotation.y=-Math.PI/2;put(u,plate(smooth([[-4.8,-9.3],[4.2,-9.3],[4.8,-8.6],[4.8,8.6],[4.2,9.3],[-4.8,9.3],[-5.2,8.6],[-5.2,-8.6]],3),5.1,ARM,1.1),0,0,-2.4);put(u,k.frame(4.6*S,10.4*S,.4*S,.5*S,2.2*S,DARK),1,0,2.55);put(u,rbox(3.4,9.2,.2,1.6,HOLE,0),1,0,2.6);put(u,box(.7,6.4,.35,METAL),1,0,2.7);k.part('out',u,{zoom:7,n:[-1,0,.3]})}
 if(!fold){k.extra('clamp',clamp(H,false));k.extra('module',clamp(H,true))}
 return g};
{const u=G(root);gimbal(u,'open');k.extra('folded',u,true);k.extra('rod',u,true);const f=G(root);gimbal(f,'folded');k.extra('folded',f);
 const r=G(root),L=215,q=G(r,0,L,0);gimbal(q,'rod');{const c=G(r,0,147.4,-2.15);c.rotation.x=TILT;put(c,upRing(17.3,14.5,.9,DARK),0,-.9,0);put(c,up(14.6,.2,HOLE),0,-.8,0)}
 const st=G(r,0,0,-2.15);const seg=[[20,36],[17.6,33],[16,34],[14.3,34],[12.6,33],[10.9,39]];let y=145,f1=(L+1.4)/seg.reduce((a,b)=>a+b[1],0);for(const [d,l] of seg){const h=l*f1;put(st,up(d/2,h,ROD),0,y,0);if(d<20)put(st,up(d/2+1.1,1.9,DARK),0,y-1.9,0);y+=h}put(st,up(6.6,6.4,DARK,{seg:8}),0,y-6.4,0);put(st,up(13.5,1.2,DARK,{top:17.2}),0,y-1.1,0);k.part('rod',st,{zoom:30});k.extra('rod',r)}
};
