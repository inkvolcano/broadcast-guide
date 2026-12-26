/* DJI Osmo Mobile 9, 3D model. Scale: 0.04 units per mm.
 Overall size from the DJI specs page: folded 178 x 107 x 38 mm, unfolded 280 x 100 x 114 mm.
 Handle side, joints and arms are measured from the square-on side view on p. 6 of the manual (2.025 mm per point), front, rear, tripod, clamp and
 module from p. 5 (1.855 mm per point), the button plate from p. 16, the module also from p. 19, the rod from p. 7.
 Handle: x = 0 its middle, y = 0 its underside, +z the button side. All numbers are mm.
 Gimbal frame P: y along the pan motor axis (leans 9.8 degrees to the front), x along the lower arm, folded pose as in the side view. */
const MOBILE9=k=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),TILT=9.8*rad;
/* colors read from DJI's own product photo (see sources). env keeps the stage light from washing them out */
const env=.45,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#7a7772',.6),ARM=q3('#7a7772',.6),DARK=q3('#5b5956',.7),PLATE=q3('#85827d',.55),BLACK=q3('#141414',.7),HOLE=q3('#030303',1,{envMapIntensity:.1}),METAL=k.mat('#a9afb2',{metalness:.8,roughness:.32}),LINE=q3('#5a5856',.9,{envMapIntensity:.2}),ROD=k.mat('#8d9396',{metalness:.55,roughness:.4}),PAD=q3('#6f6c69',.95),GLASS=q3('#060707',.12,{metalness:.2}),INK=q3('#4f4d4b',.7),LENS=k.mat('#cfccc7',{roughness:.5}),LED=k.mat('#e6e4df',{roughness:.4}),ORANGE=q3('#d9560a',.6),BTN=q3('#9b9893',.5),STICK=q3('#55534f',.7);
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
const HR=[[8.2,22,8.2,-22.3,17,2.7],[20,22.6,20,-22.5,17,2.7],[50,22.9,50,-22.6,17,2.7],[75,23,75,-22.7,16.9,2.7],[84,23.3,84,-22.8,17.2,2.7],[88,25,88,-22.9,17.5,2.8],[91,25.6,91,-23.2,17.7,2.9],[94,24.5,94,-24,17.9,3],[97,23.2,97,-26.2,18,3],[99.5,22.2,99.5,-28,18.1,3],[103,20.8,103,-29,18.2,3],[112,17.4,112,-29.3,18.3,3],[120,14.4,120,-29.8,18.3,3],[126,12.2,126,-30.4,18.2,2.9],[129,11,131,-30.4,18.1,2.7],[131,8.9,136,-29.6,18,2.4],[132.6,7.3,138.5,-29.1,17.9,2.2],[134.2,6.7,140.3,-28.7,17.8,2.05]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),hv=y=>{let i=1;while(i<HR.length-1&&y>(HR[i][0]+HR[i][2])/2)i++;const a=HR[i-1],b=HR[i],ya=(a[0]+a[2])/2,yb=(b[0]+b[2])/2,t=Math.max(0,Math.min(1,(y-ya)/(yb-ya)));return a.map((q,j)=>mix(q,b[j],t))};
const sec=(r,o=0,n=72)=>{const [yf,zf,yb,zb,w,e]=r,p=[];for(let i=0;i<n;i++){const t=i/n*2*Math.PI,x=pw(Math.sin(t),e)*(w+o),c=pw(Math.cos(t),e),u=(c+1)/2;p.push([x,mix(yb,yf,u),mix(zb-o,zf+o,u)])}return p};
/* point and outward normal on the side of the handle */
const side=(y,z,s,o=0)=>{const f=z=>{const [,zf,,zb,w,e]=hv(y),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)},x=f(z)+o,d=(f(z+.3)-f(z-.3))/.6;return {p:[s*x,y,z],n:V(s,0,-d).normalize()}};
const onSide=(p,y,z,s,o)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y));return g};
const handle=G(root);
{const h=G(handle),ys=HR.flatMap((r,i)=>i?[.25,.5,.75,1].map(t=>r.map((q,j)=>mix(HR[i-1][j],q,t))):[r]);h.add(skin(ys.map(r=>sec(r)),BODY));
/* seam between the front and rear shell, both sides */
for(const s of [-1,1])h.add(wire([[8.6,-.2],[50,-.2],[92,-.2],[100,-.9],[105,-2],[110,-4],[120,-7.5],[130,-11],[134,-11.6],[137,-11.1]].map(([y,z])=>side(y,z,s,.03).p),.13,LINE));
h.add(wire([...sec(HR[0],.05),sec(HR[0],.05)[0]].map(p=>[p[0],8.2,p[2]]),.16,LINE));k.part('grip',h,{zoom:14,n:[-.5,0,1]})}
/* ---------- front plate with the buttons ---------- plate coordinates: x, height on the handle */
const PA=20.4*rad,F=G(handle,0,111.5,18.35);F.rotation.x=-PA;const fy=y=>(y-111.5)/Math.cos(PA);
{const o=smooth([[-9,129.6],[0,130.2],[9,129.6],[13.6,126.8],[15.3,122],[15.9,112],[15.3,102],[12.6,96.4],[7.5,93.7],[0,92.9],[-7.5,93.7],[-12.6,96.4],[-15.3,102],[-15.9,112],[-15.3,122],[-13.6,126.8]],6).map(([x,y])=>[x,fy(y)]),R=(z,g)=>o.map(([x,y])=>[x*g,y*g,z]).reverse(),q=G(F);q.add(skin([R(-9,1),R(-.5,1),R(-.12,.99),R(0,.972)],PLATE));q.add(wire([...R(-.45,1.003),R(-.45,1.003)[0]],.13,LINE));k.part('grip',q,{zoom:9})}
{const g=G(F,-4.3,fy(121),.02);const sc=k.screen(17*S,9.6*S,900,(c,w,h,s)=>OM9_UI.panel(c,w,h,s));sc.material.transparent=true;put(g,sc,0,0,.12);g.add(rbox(17.4,10,.08,2,PLATE,0));k.part('panel',g,{zoom:6})}
const btn=(id,x,y,r,f)=>{const g=G(F,x,fy(y),0);g.add(ring(r+.35,r,.12,LINE));g.add(cyl(r-.12,1,BTN,{top:r-.35}));f(g);k.part(id,g,{zoom:6,press:1})};
btn('m',8.5,122.5,3.6,g=>put(g,k.text('M',{h:2.6*S,color:'#4f4d4b'}),0,0,1.03));
{const g=G(F,11.4,fy(117.6),.05),q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*1.2,Math.sin(t)*1.2,0])}g.add(wire(q,.17,INK));g.add(wire([[0,.3,0],[0,.9,0],[0,1.6,0]],.17,INK));k.part('m',g,{zoom:6})}
btn('shutter',9.2,111.1,3.75,g=>put(g,cyl(1.4,.1,ORANGE),0,0,1));
btn('switch',7.9,101.4,3.75,g=>{for(const a of [0,Math.PI]){const q=[];for(let i=0;i<=8;i++){const t=a+(20+i*17)*rad;q.push([Math.cos(t)*2,Math.sin(t)*2,1.02])}g.add(wire(q,.2,INK));const h=plate([[-.7,0],[.7,0],[0,-1.1]],.1,INK,.01);h.rotation.z=a+Math.PI;put(g,h,Math.cos(a+20*rad)*2,Math.sin(a+20*rad)*2,.98)}});
{const g=G(F,-5.9,fy(106),0);g.add(ring(7.5,6.9,.35,PLATE));g.add(cyl(6.9,.1,DARK));put(g,cyl(3.4,1.2,STICK),0,0,0);put(g,cyl(5.05,1.7,STICK,{top:4.9}),0,0,.8);put(g,cyl(4.5,.3,STICK),0,0,2.4);for(let i=-3;i<=3;i++){const l=2*Math.sqrt(Math.max(.1,19-i*i*1.7));for(const q of [45,-45]){const m=G(g,0,0,2.72);m.rotation.z=q*rad;put(m,box(l,.24,.2,DARK),0,i*1.28,0)}}k.part('joystick',g,{zoom:7})}
/* zoom slider on the left edge, next to the plate */
{const g=onSide(handle,109.3,11.3,-1,-.25);g.rotateZ(-PA);g.add(rbox(5.4,18.4,.4,2.6,LINE,.1));put(g,rbox(4.4,16.8,.45,2.1,PLATE,.15),0,0,.15);const q=[[-7.4,.4],[-4.6,.5],[-2.6,1.2],[-1.4,2.2],[-.6,2.2],[0,1.5],[.6,2.2],[1.4,2.2],[2.6,1.2],[4.6,.5],[7.4,.4],[7.4,0],[-7.4,0]].map(([y,z])=>[z,y]),b=plate(q.reverse(),4,STICK,.25);b.rotation.y=-Math.PI/2;put(g,b,2,0,.4);k.part('zoom',g,{zoom:7,n:[-1,0,.5]})}
/* charging port, right */
{const g=onSide(handle,121.3,-19.2,1,-.12);g.add(k.frame(4*S,9.8*S,.45*S,.7*S,2*S,PLATE));put(g,rbox(2.9,8.7,.1,1.4,HOLE,0),0,0,.15);put(g,box(.7,6.4,.3,METAL),0,0,.2);put(g,k.text('IN',{h:1.9*S,color:'#4f4d4b'}),4.4,0,.35);k.part('usb',g,{zoom:7,n:[1,0,-.5]})}
/* NFC mark, right */
{const g=onSide(handle,109.7,6.7,1,.04);g.rotateZ(-20*rad);const o=smooth([[-1.7,-2.6],[-1.7,2.6],[-.9,3.5],[.9,3.5],[1.7,2.6],[1.7,-2.6],[.9,-3.5],[-.9,-3.5]],4);g.add(wire([...o,o[0]].map(p=>[p[0],p[1],0]),.13,INK));const t=k.text('NFC',{h:2.1*S,color:'#4f4d4b'});t.rotation.z=Math.PI/2;put(g,t,0,0,.1);k.part('nfc',g,{zoom:7,n:[1,0,.3]})}
/* trigger and catch on the back */
{const g=G(handle,0,110.4,-28.6);g.rotation.y=Math.PI;const t=G(g);t.add(rbox(14.4,20.8,.7,3.6,LINE,.15));put(t,rbox(13.4,19.8,.6,3.1,DARK,.15),0,0,.25);
 /* curved blade: hollow at the back, with a lip at the bottom */
 {const v=[],ix=[],pr=[[9,.7],[6,1],[3,1.2],[0,1.5],[-3,2.1],[-5.4,3],[-6.9,3.6],[-7.6,3.2],[-9.2,.7]],n=10;for(const [y,z] of pr)for(let i=0;i<=n;i++){const u=i/n*2-1,e=Math.abs(u)>.99?0:1;v.push(u*6.1,y,e?z:.4)}for(let r=0;r<pr.length-1;r++)for(let i=0;i<n;i++){const a=r*(n+1)+i;ix.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}t.add(surfMesh(v,ix,STICK));t.add(wire([[-4.8,1.1,1.4],[0,1.1,1.4],[4.8,1.1,1.4]],.16,LINE))}k.part('trigger',g,{zoom:7,n:[0,0,-1],press:1});
 const c=G(handle,0,135.2,-29.75);c.rotation.y=Math.PI;c.rotation.x=.12;c.add(rbox(3.6,10,.5,.6,LINE,.1));put(c,box(2.2,9.2,.1,HOLE),0,0,.5)}
/* ---------- base: closed tripod or opened legs ---------- */
const bs=(y,o)=>[y,22+o,y,-22.3-o,17+o,2.7];
{const base=(g,open)=>{const R=[];for(const [y,o] of [[.5,-3],[.75,-2.4],[1.3,-1.8],[2.2,-1.2],[3.4,-.7],[5,-.35],[6.6,-.1],[8,0]])R.push(sec(bs(y,o)));g.add(skin(R,BODY));
 /* the three feet show as arches in the base */
 const wr=(a,y)=>{const o=y<2.6?-1.6:-.5,q=sec(bs(y,o),.12,360);return q[((Math.round(a)%360)+360)%360]};for(const [a,w] of [[0,20],[122,17],[-122,17]]){const q=[];for(let i=0;i<=24;i++){const t=i/24*Math.PI,u=-Math.cos(t);q.push(wr(a+pw(u,3)*w,.95+4.45*pw(Math.sin(t),3)))}g.add(wire(q,open?.7:.28,LINE))}
 for(const s of [-1,1]){const o=k.frame(4.6*S,3.4*S,.3*S,.4*S,1.2*S,LINE);o.rotation.y=Math.PI;put(g,o,s*3.7,4.7,-21.9)}};
 const g=G(handle),c=G(g);base(c);k.part('tripod',c,{zoom:12});k.extra('tripod',g,true);
 const o=G(handle),d=G(o);base(d,1);k.extra('tripod',o);
 for(const a of [0,120,240]){const L=G(o);L.rotation.y=a*rad;const r=a?17:19,s=G(L,0,2.8,r);s.rotation.x=10.9*rad;put(s,rbox(11,3.6,78,1.2,BODY,.4),0,-.6,0);put(s,box(7.4,.4,70,LINE),0,1.1,38);put(s,rbox(11.6,5.2,8,1.6,BODY,.6),0,-.6,74);put(s,rbox(9.6,1,6.4,.5,PAD,.2),0,-3.3,74.8);put(L,rbox(11,4.4,7,1.4,DARK),0,2.8,r-6)}
 k.part('tripod',o,{zoom:15});
 const q=G(handle,0,.45,0);q.rotation.x=Math.PI/2;q.add(ring(4.4,3.2,.25,METAL));q.add(cyl(3.2,.12,HOLE));for(const r of [3.1,2.8])put(q,ring(r,r-.12,.2,METAL),0,0,0);k.part('port14',q,{zoom:8,n:[0,-1,0]})}
/* ---------- gimbal ---------- */
const W=19.5,EX=-42.3,NA=16.2*rad,aP=V(0,-1,0),nP=V(-Math.cos(NA),-Math.sin(NA),0),xP=V(Math.sin(NA),-Math.cos(NA),0),FC=V(-36.5,-63.4,0),HX=38,HY=18;
const rot=(v,t)=>V(v.x*Math.cos(t)-v.y*Math.sin(t),v.x*Math.sin(t)+v.y*Math.cos(t),v.z);
const mid=(o,d,m,b)=>{const g=plate(o,d,m,b);g.position.z=-d/2*S;const q=new T.Group;q.add(g);return q};
const nx=x=>x>30?x-2.8:x,clamp=(h,mod)=>{const c=G(h);const g=G(c,0,0,3.3);g.scale.y=1.09;
 {const o=[];const arc=(r,a,b)=>{for(let i=0;i<=14;i++){const t=mix(a,b,i/14)*rad;o.push([Math.cos(t)*r,Math.sin(t)*r])}};arc(16.2,38,142);o.push([-15,7.9],[-19,7.9],[-20.4,6.6],[-21.1,3],[-21.3,0],[-21.1,-3],[-20.4,-6.6],[-19,-7.9],[-15,-7.9]);arc(16.2,218,322);o.push([15,-7.9],[19,-7.9],[20.4,-6.6],[21.1,-3],[21.3,0],[21.1,3],[20.4,6.6],[19,7.9],[15,7.9]);put(g,plate(o,4.4,ARM,.6),0,0,-1.4);put(g,plate(o.map(([x,y])=>[x*.92,y*.9]),.4,PLATE,.1),0,0,2.9)}
 put(g,cyl(14.6,2,PLATE),0,0,-3.25);put(g,rbox(10.6,3.4,.9,.8,PLATE,.1),0,14.2,-2.3);{const cm=G(g,16.6,-1,3.32);cm.rotation.z=-Math.PI/2;cm.add(wire([[-1.4,1.4,0],[0,2.7,0],[1.4,1.4,0]],.22,INK));put(cm,rbox(3,2,.1,.4,INK,0),0,-.6,0);put(cm,cyl(.6,.14,PLATE,{seg:20}),0,-.6,0)}
 for(const s of [-1,1]){const bar=[[14,-.7],[32,-.7],[36,-.2],[39.4,1.6],[41.6,4.4],[42.4,7],[42.4,10.4],[39,10.4],[39,8],[38.4,5.6],[36.6,3.6],[34,2.7],[31,2.6],[14,2.6]],pad=[[36.6,10],[36.6,19],[34,18.4],[31.4,17],[31.2,16],[34.4,10.9]];
  const J=(o,m,b)=>{const t=o.map(([x,y])=>[s*nx(x),y]),q=plate(s<0?t.reverse():t,10.6,m,b);put(g,q,0,0,10)},rj=[];for(let i=0;i<=8;i++){const t=i/8*90*rad;rj.push([42.6-5.4*Math.sin(t),13.7+4.4*Math.cos(t)])};const e=(p,h,m,b,y=0)=>{const q=plate(p.map(([x,z])=>[s*nx(x),z]),h,m,b),w=new T.Group;q.rotation.x=Math.PI/2;q.position.y=(h/2+y)*S;w.add(q);return w};g.add(e(bar,12.8,ARM,.4,-.5));J([...rj,...rj.map(([x,y])=>[x,-y]).reverse()],ARM,.25);J([[42.6,-18.6],[44.2,-18.3],[44.4,-17.8],[44.4,17.8],[44.2,18.3],[42.6,18.6]],ARM,.15);g.add(e(pad,34,PAD,.6))}
 k.part('clamp',g,{zoom:14});return c};
/* Multifunctional Module 2: plugs into the output port of the roll motor. Seen from the camera side the head is 39.5 x 15.3 mm */
const module=h=>{const m=G(h,-20.6,0,-6.4),t=G(m);put(t,rbox(33.4,18.6,7,1.6,BODY,.5),-16.6,0,-3.5);for(const s of [-1,1]){const b=rbox(6,1.6,4.4,.6,PLATE,.3);put(t,b,-5.6,s*9.6,-2.2);put(t,rbox(3.2,2,5,.7,PLATE,.3),1.2,s*8.2,-2.5)}put(t,rbox(5,8.6,2.8,1.2,METAL,.2),2,0,-1.4);
 const b=G(m,-40.7,0,0);b.add(rbox(15.3,39.5,11.5,5.6,BODY,.6));b.children[0].position.z=-4*S;put(b,rbox(11.5,30,4,4,PLATE,1),0,0,-7);k.part('module',t,{zoom:14});k.part('module',b,{zoom:14});
 const f=G(b,0,0,7.5);{const g=G(f,0,-10.6,0);g.add(ring(5.3,4.4,.7,BLACK));g.add(cyl(4.4,.35,GLASS));put(g,ring(2.4,1.7,.1,DARK),0,0,.34);k.part('trackcam',g,{zoom:7})}{const g=G(f,0,7.6,0);g.add(rbox(11,21.4,.5,3,LENS,.12));k.part('light',g,{zoom:7})}
 for(const s of [-1,1]){const g=G(m,-5.6,s*10.4,0);g.rotation.x=-s*Math.PI/2;g.add(rbox(5,3.4,.5,.9,DARK,.15));k.part('release',g,{zoom:7,n:[0,s,.3],press:1})}
 for(const s of [-1,1]){put(t,ring(1.75,1.35,.14,LINE),-5.3,s*6.9,0);put(t,cyl(1,.12,DARK,{seg:24}),-5.3,s*6.9,0)}return m};
const gimbal=(p,pose)=>{const fold=pose=='folded',tilt=pose=='rod'?0:TILT,g=G(p,0,137.3,-11.1);g.rotation.order='XYZ';
 /* unfolded: the arm swings open on the hinge, and pan and tilt motors turn until the phone side faces straight ahead */
 const open=fold?0:-111.3*rad,a=rot(aP,open),n0=rot(nP,open),na=n0.dot(a);let phi=fold?-Math.PI/2:0;
 if(!fold){const f=q=>a.clone().applyEuler(new T.Euler(0,q,0)).applyEuler(new T.Euler(tilt,0,0)).z-na;let lo=-.6,hi=1;for(let i=0;i<50;i++){const m=(lo+hi)/2;f(m)*f(lo)<=0?hi=m:lo=m}phi=(lo+hi)/2}
 g.quaternion.setFromEuler(new T.Euler(tilt,0,0)).multiply(new T.Quaternion().setFromEuler(new T.Euler(0,phi,0)));
 /* pan motor and lower arm */
 {const m=G(g);put(m,up(17.5,.9,LINE),0,-.7,0);put(m,up(17.8,15.6,BODY),0,.2,0);put(m,up(17.8,2.4,BODY,{top:16.6}),0,15.8,0);put(m,up(13.7,.15,PLATE),0,18.15,0);put(m,upRing(13.9,13.6,.12,LINE),0,18.2,0);
  const at=(x,z)=>{const q=Math.atan2(x,z)-(fold?0:phi),r=Math.hypot(x,z);return [Math.sin(q)*r,Math.cos(q)*r,q]};{const [x,z,q]=at(8.6,14.6),b=G(m,Math.sin(q)*17.8,3.4,Math.cos(q)*17.8);b.rotation.y=q;b.add(rbox(1.5,2.6,.12,.7,LINE,0))}{const [x,z,q]=at(-10.6,3.4),b=box(3.2,.2,2.2,LINE);b.rotation.y=q;put(m,b,x,18.3,z)}
  k.part('pan',m,{zoom:12});const [x,z,q]=at(2.2,10.9),l=G(m,x,18.3,z);l.rotation.y=q;const b=rbox(3.8,1.6,.2,.75,LED,0);b.rotation.x=-Math.PI/2;l.add(b);const e=k.frame(4.4*S,2.2*S,.1*S,.25*S,1.05*S,LINE);e.rotation.x=-Math.PI/2;l.add(e);k.part('funcled',l,{zoom:8,el:.6});
  const lo=[[0,.3],[15.6,.3],[17.3,1.2],[18.9,3.3],[20.7,4.1],[27,4.2],[33.3,4.4],[37.3,4.8],[42,7],[46.1,10],[49.2,13.4],[46.8,14.6],[42,12],[38,9.4],[33,10.6],[29.6,13.2],[28.7,18.1],[0,18.1]];g.add(mid(lo,W,BODY,.6))}
 {const h=G(g,HX,HY,0),c=(r,l,z,m)=>put(h,cyl(r,l,m),0,0,z);c(9,W+.6,-W/2-.3,ARM);for(const s of [-1,1]){const q=G(h,0,0,s*(W/2+.3));if(s<0)q.rotation.y=Math.PI;q.add(ring(7.2,6.7,.6,LINE));q.add(cyl(6.7,.55,PLATE))}k.part('hinge',h,{zoom:10})}
 /* upper arm with the outer half of the tilt motor */
 const A=G(g,HX,HY,0);A.rotation.z=open;const B=G(A,-HX,-HY,0);
 {const o=[[39.5,W/2],[-19,W/2],[-24,10.2],[-28,11.7],[-31.6,13]];for(let i=0;i<=60;i++){const t=(50+i*260/60)*rad;o.push([EX+Math.cos(t)*15.8,Math.sin(t)*15.8])}o.push([-31.6,-13],[-28,-11.7],[-24,-10.2],[-19,-W/2],[39.5,-W/2]);const lay=(o,h,m,b,y)=>{const q=plate(o,h,m,b);q.rotation.x=-Math.PI/2;q.position.y=y*S;B.add(q);return q};const pr=o.map(([x,y])=>[x,-y]).reverse();lay(pr,11,ARM,1,18.6);lay(pr.map(([x,z])=>[(x-EX)*(x>0?.92:.9)+EX,z*.84]),2.9,ARM,.8,29.2);put(B,box(1.6,1,3,LINE),-9.5,18.4,-1);put(B,box(10,.6,3.4,LINE),25,18.4,0)
  const e=G(B,0,0,0);put(e,up(15.6,.5,LINE),EX,18.2,0);put(e,up(15.8,11.8,ARM),EX,6.4,0);k.part('tilt',e,{zoom:12})}
 /* arm to the phone: turned 90 degrees on the tilt motor when open */
 const E=G(B,EX,0,0),C=G(E,-EX,0,0);
 if(!fold){const inv=g.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).invert(),t=V(0,0,1).applyQuaternion(inv),fl=v=>v.clone().sub(aP.clone().multiplyScalar(v.dot(aP))).normalize(),u=fl(nP),w=fl(t);E.quaternion.setFromAxisAngle(aP,Math.atan2(u.clone().cross(w).dot(aP),u.dot(w)))}
 {const o=smooth([[-19.5,16.4],[-19.6,0],[-19.7,-27],[-19,-31.5],[-17.2,-37.2],[-15.8,-40.4],[-13,-45.1]],5,false).map(q=>[q[0],q[1]]),i=smooth([[-23,-48.5],[-27.2,-44.6],[-28.1,-38.7],[-30.8,-28.3],[-31.2,-15],[-31.7,3],[-32.6,5.6],[-34.5,7.5]],5,false).map(q=>[q[0],q[1]]);C.add(mid([...o,...i,[-34.5,15.6]],W,ARM,.6));put(C,box(.5,8.4,2.6,LINE),-20.2,-16,0);C.add(mid([[-33,6.9],[-41,6.4],[-39.4,2.5],[-31.5,3.2]],6,ARM,.3))}
 const Hq=(X)=>{const Z=nP.clone(),Y=Z.clone().cross(X).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(X.clone().normalize(),Y,Z))};
 const R=G(C,FC.x,FC.y,0);R.quaternion.copy(Hq(xP));
 /* roll motor: the housing belongs to the arm, the front half turns with the phone */
 {const m=G(R);const o=[];for(let i=0;i<=30;i++){const t=(-125+i*250/30)*rad;o.push([Math.cos(t)*17.1,Math.sin(t)*17.1])}o.push([-15.5,9.75],[-21,9.75],[-21,-9.75],[-15.5,-9.75]);put(m,plate(o,10.6,ARM,.8),0,0,-23.9);const c=[];for(let i=0;i<=30;i++){const t=(-130+i*260/30)*rad;c.push([Math.cos(t)*15.2,Math.sin(t)*15.2])}c.push([-14,7.5],[-19,7],[-19,-7],[-14,-7.5]);put(m,plate(c,3.4,PLATE,1.2),0,0,-27.1);put(m,cyl(17,.4,LINE),0,0,-13.6);k.part('roll',m,{zoom:11,n:[0,0,-1]});const l=G(m,-8.8,-1.7,-27.2);l.rotation.y=Math.PI;l.add(rbox(5,3.2,.12,1.5,LINE,0));l.add(rbox(3.6,1.8,.25,.9,LED,0));k.part('funcled',l,{zoom:8,n:[0,0,-1]})}
 let X=xP;if(!fold){R.updateWorldMatrix(true,false);X=null}
 const H=G(C,FC.x,FC.y,0);if(X)H.quaternion.copy(Hq(X));else{const q=g.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).multiply(E.quaternion).invert();H.quaternion.copy(q)}
 {const f=G(H);put(f,cyl(17.1,10.9,ARM),0,0,-13.2);put(f,cyl(17.1,2.2,ARM,{top:16.4}),0,0,-2.3);put(f,ring(14.4,13.8,.12,LINE),0,0,-.1);put(f,cyl(13.8,.1,PLATE),0,0,-.1);{const q=[];for(let i=0;i<=32;i++){const t=(112+i*316/32)*rad;q.push([Math.cos(t)*14.6,Math.sin(t)*14.6,.25])}q.unshift([-5.3,15.4,.2]);q.push([5.3,15.4,.2]);f.add(wire(q,.45,ARM));put(f,box(10,2.2,.3,PLATE),0,14.7,-.1)}k.part('mount',f,{zoom:10});
  const w=G(H,0,-16.9,-5.8);w.rotation.x=Math.PI/2;w.add(ring(3,1.9,.5,METAL));w.add(cyl(1.9,.35,HOLE));put(w,ring(1.9,1.4,.4,METAL),0,0,0);k.part('counter',w,{zoom:7,n:[0,-.8,.6]});
  const u=G(H,-17,.2,-7);u.rotation.y=-Math.PI/2;put(u,plate(smooth([[-4.8,-9.3],[4.2,-9.3],[4.8,-8.6],[4.8,8.6],[4.2,9.3],[-4.8,9.3],[-5.2,8.6],[-5.2,-8.6]],3),5.1,ARM,1.1),0,0,-2.4);put(u,k.frame(4.6*S,10.4*S,.4*S,.5*S,2.2*S,DARK),1,0,2.55);put(u,rbox(3.4,9.2,.2,1.6,HOLE,0),1,0,2.6);put(u,box(.7,6.4,.35,METAL),1,0,2.7);k.part('out',u,{zoom:7,n:[-1,0,.3]})}
 if(!fold){k.extra('clamp',clamp(H,false));k.extra('module',module(H))}
 return g};
{const u=G(root);gimbal(u,'open');k.extra('folded',u,true);k.extra('rod',u,true);const f=G(root);gimbal(f,'folded');k.extra('folded',f);
 const r=G(root),L=227,q=G(r,0,L,0);gimbal(q,'rod');{const c=G(r,0,137.3,-11.1);c.rotation.x=TILT;put(c,upRing(17.3,14.5,.9,DARK),0,-.9,0);put(c,up(14.6,.2,HOLE),0,-.8,0)}
 const st=G(r,0,0,-11.1);let y=135;for(const [d,l] of [[15.4,68],[13.4,75],[11,86.5]]){put(st,up(d/2,l,ROD),0,y,0);for(const a of [45,135,225,315])put(st,box(.5,l-1.5,.5,LINE),Math.cos(a*rad)*d/2,y+l/2,Math.sin(a*rad)*d/2);if(d<15)put(st,up(d/2+.9,1.2,DARK),0,y-1.2,0);y+=l}put(st,up(4.6,7,DARK,{seg:8}),0,y-7,0);k.part('rod',st,{zoom:30});k.extra('rod',r)}
};
