/* DJI Osmo Mobile 6, 3D model. Scale: 0.04 units per mm. Overall size from the specifications in the manual (p. 21): unfolded 276 x 111.5 x 99 mm.
 Measured from the line drawings of the manual, read as vectors: front and right side p. 5, folding side views p. 6 and 20, rod p. 8, clamp p. 5 and 7, buttons p. 10 and 11.
 World frame in mm: x to the right, y up from the lowest point of the handle, +z the button side. The handle leans 14.9 degrees, as in the side view.
 Gimbal frame: d along the arms, y up along the pan motor axis, m across the arms. Turning it 22.2 degrees and opening the arm 119.9 degrees gives the front and side view of p. 5. */
const MOBILE6=k=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),LEAN=14.9*rad;
/* colors read from DJI's own product photo (see sources), a little darker because the stage adds light */
const env=.4,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#a3a19d',.65),ARM=q3('#9d9b97',.6),CAPS=q3('#8b8a88',.45),STICK=q3('#7d7c7b',.7),LINE=q3('#4a4a49',.9,{envMapIntensity:.2}),DARK=q3('#3a3a3a',.7),HOLE=q3('#050505',1,{envMapIntensity:.1}),METAL=k.mat('#a9afb2',{metalness:.8,roughness:.32}),ROD=q3('#a5a6a6',.4),PAD=q3('#6d6d6c',.95),FACE=new T.MeshBasicMaterial({color:new T.Color('#0b0c0d').convertSRGBToLinear(),toneMapped:false}),INK=q3('#5b5b5a',.8),RED=q3('#c8330a',.7,{envMapIntensity:.2}),GRIP=q3('#918f8b',.95);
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
const root=G(k.scene,0,-138,0),handle=G(root);
/* ---------- handle ---------- rings: height and z of the front point, height and z of the rear point, half width, roundness */
const HR=[[7.9,49,.7,22.6,14.2,2.2],[8.5,49.6,1.3,21.6,14.9,2.25],[10,50.1,2.3,20.3,15.6,2.3],[12.2,50.3,3.7,19.2,16.1,2.3],[20.3,49.6,11.2,15.6,16.9,2.35],[28.4,48.4,18.9,12.8,17.3,2.4],[39.9,46.2,30,9.3,17.5,2.4],[54.3,42.6,44.3,5.3,17.5,2.4],[68.6,38.5,58.8,1.6,17.5,2.4],[78.6,35.4,69,-.6,17.5,2.4],[85,34.5,75.3,-1.4,17.5,2.4],[90.6,35.4,80.7,-1.4,17.6,2.5],[95.5,36.6,85.8,-1.3,17.8,2.6],[101,34.4,90.8,-1.5,18,2.7],[106,32.5,94.1,-3.7,18.3,2.7],[111,30.6,100.2,-11.3,18.6,2.7],[114,29.4,102.6,-13.9,18.75,2.7],[118,27.9,106,-14.4,18.8,2.6],[123,25.9,114,-15.2,18.8,2.5],[128,24,122,-15.9,18.7,2.4],[131.5,22.6,128,-17,18.5,2.25],[133.3,21,132,-17.7,18.4,2.15],[134.2,18.3,134.2,-17.8,18.3,2]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),N=HR.length-1,at=q=>{const i=Math.min(N-1,Math.max(0,Math.floor(q))),t=q-i;return HR[i].map((v,j)=>mix(v,HR[i+1][j],t))};
const pt=(r,t,o=0)=>{const [yf,zf,yb,zb,w,e]=r,c=pw(Math.cos(t),e),u=(c+1)/2;return [pw(Math.sin(t),e)*(w+o),mix(yb,yf,u),mix(zb-o,zf+o,u)]};
const sec=(r,o=0,n=72)=>Array.from({length:n},(_,i)=>pt(r,i/n*2*Math.PI,o));
/* the ring through a point of the side view, and the point and outward normal there */
const ringAt=(y,z)=>{let a=0,b=N;for(let i=0;i<40;i++){const m=(a+b)/2,r=at(m);mix(r[2],r[0],(z-r[3])/(r[1]-r[3]))<y?a=m:b=m}return at((a+b)/2)};
const sx=(y,z)=>{const [,zf,,zb,w,e]=ringAt(y,z),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)};
const side=(y,z,s,o=0)=>{const x=sx(y,z)+o,dz=(sx(y,z+.4)-sx(y,z-.4))/.8,dy=(sx(y+.4,z)-sx(y-.4,z))/.8;return {p:[s*x,y,z],n:V(s,-dy,-dz).normalize()}};
const onSide=(p,y,z,s,o,turn=0)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y)+turn);return g};
{const R=[];for(let q=0;q<N;q+=.25)R.push(sec(at(q)));R.push(sec(HR[N]));handle.add(skin(R,BODY))}
/* seam above the bottom cap, and the seam between the front and rear shell */
{const p=sec(at(3),.03,72);handle.add(wire([...p,p[0]],.17,LINE))}
for(const s of [-1,1])handle.add(wire([[12.5,33.2],[34,27.4],[60,20.5],[86.3,13.4],[96,10.2],[106,6.4],[114,3.5],[122,1.3],[128,.4],[133.6,.1]].map(([y,z])=>side(y,z,s,.03).p),.13,LINE));
/* rubber insert that wraps around the back */
{const g=G(handle),E=[[12,17.7],[12.6,20.2],[13.3,22.7],[14.1,24.6],[15.8,26.6],[17.9,27.8],[20,28],[22.1,27.8],[34.1,24.6],[48,20.9],[62.9,16.9],[75,13.7],[86.3,10.6],[89.6,9.5],[93.9,7],[97.8,3.1],[99.6,.5],[103.1,-6.2],[104.6,-9.4],[105.3,-12],[105.4,-13.4]],O=.25,ze=y=>lin(E,y);
 const zcut=r=>{const f=z=>z-ze(mix(r[2],r[0],(z-r[3])/(r[1]-r[3])));let a=r[3],b=r[1];if(f(a)>0)return a;for(let i=0;i<40;i++){const m=(a+b)/2;f(m)<0?a=m:b=m}return (a+b)/2};
 for(const s of [-1,1]){const v=[],ix=[],n=22,Q=[];for(let q=4;q<=16.9;q+=.1)Q.push(q);
  Q.forEach(q=>{const r=at(q),e=r[5],c=Math.max(-1,Math.min(1,(2*zcut(r)-r[1]-r[3])/(r[1]-r[3]))),ta=Math.acos(Math.sign(c)*Math.abs(c)**(e/2));for(let i=0;i<=n;i++){const [x,y,z]=pt(r,mix(ta,Math.PI,i/n),O);v.push(s*Math.abs(x),y,z)}});
  for(let r=0;r<Q.length-1;r++)for(let i=0;i<n;i++){const a=r*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}g.add(surfMesh(v,ix,GRIP));g.add(wire(E.map(([y,z])=>side(y,z,s,.2).p),.18,LINE))}
 k.part('grip',g,{zoom:12,n:[.7,0,-1]})}
/* small opening at the bottom of the rubber part, on the right side */
{const g=onSide(handle,7.6,19.6,1,.02,LEAN);g.add(rbox(4.6,4,.12,1.8,LINE,0));g.add(rbox(3.9,3.3,.16,1.5,HOLE,0))}
/* thread in the bottom */
{const g=G(handle,0,4.35,35.8);g.rotation.x=Math.PI/2-LEAN;g.add(ring(6.3,6.05,.12,LINE));g.add(ring(4.1,3.2,.25,METAL));g.add(cyl(3.2,.12,HOLE));for(const r of [3.1,2.8])g.add(ring(r,r-.12,.2,METAL));k.part('port14',g,{zoom:8,n:[0,-1,.3]})}
/* ---------- front plate with the buttons ---------- */
const FA=21.1*rad,F=G(handle,0,115,30.15);F.rotation.x=-FA;const fy=y=>(y-115)/Math.cos(FA);
{const o=smooth([[0,133.7],[7.5,133.5],[11.4,132.7],[14.2,130.2],[15.7,127],[16.3,121],[16.9,116],[16.3,111.5],[15.4,107],[12.4,101],[9.8,98.4],[5.5,96.7],[0,96.2],[-5,96.3],[-8.8,97.2],[-11.8,100],[-14.2,103.4],[-15.8,106.4],[-16.7,110.3],[-16.9,116],[-16.7,121],[-16.3,127],[-15.3,130.2],[-12.8,132.6],[-7.8,133.5]],5).map(([x,y])=>[x,fy(y)]).reverse(),c=fy(115),R=(z,g)=>o.map(([x,y])=>[x*g,c+(y-c)*g,z]);F.add(skin([R(-2.5,1),R(0,1),R(.5,.99),R(.75,.965)],BODY))}
{const g=G(F,0,fy(128),.75);g.add(rbox(28.7,9.05,.35,4.4,FACE,.12));put(g,k.screen(13.6*S,7*S,600,(c,w,h,s)=>OM6_UI.panel(c,w,h,s)),-6.2,0,.37);k.part('panel',g,{zoom:7})}
{const g=G(F,10,fy(127.9),1.1);g.add(cyl(3.05,.3,DARK));g.add(ring(3.15,2.95,.32,STICK));put(g,k.text('M',{h:2.1*S,color:'#d8dbda'}),0,0,.33);k.part('m',g,{zoom:6,press:1})}
const btn=(id,x,y,ro,r)=>{const g=G(F,x,fy(y),.7);g.add(ring(ro,r+.15,.9,BODY));g.add(ring(r+.2,r-.05,.6,LINE));const b=G(g,0,0,.2);b.add(cyl(r,1,ARM,{top:r-.2}));k.part(id,g,{zoom:6,press:1});return b};
{const b=btn('shutter',12.2,117.4,4.5,3.3);put(b,cyl(1.15,.08,RED),0,0,1);put(b,ring(1.3,1.15,.1,LINE),0,0,1)}
{const b=btn('switch',11,105.1,4.4,3.5);for(const a of [0,Math.PI]){const q=[];for(let i=0;i<=8;i++){const t=a+(25+i*16)*rad;q.push([Math.cos(t)*1.95,Math.sin(t)*1.95,1.03])}b.add(wire(q,.17,INK));const h=plate([[-.6,0],[.6,0],[0,-.95]],.08,INK,.01);h.rotation.z=a+Math.PI;put(b,h,Math.cos(a+25*rad)*1.95,Math.sin(a+25*rad)*1.95,1)}}
{const g=G(F,-4.7,fy(112.8),.7);g.add(ring(10.1,8.9,1,BODY));g.add(ring(8.95,7.3,.7,BODY));g.add(cyl(7.35,.15,DARK));const st=G(g,0,0,.1);st.add(cyl(3.6,4,STICK));put(st,cyl(5.4,2.6,STICK,{top:5.25}),0,0,3.4);put(st,cyl(3.5,.35,PAD),0,0,5.95);for(let i=-4;i<=4;i++){const l=2*Math.sqrt(Math.max(.1,11.5-i*i*.56));put(st,box(l,.18,.2,STICK),0,i*.75,6.28);put(st,box(.18,l,.2,STICK),i*.75,0,6.28)}
 for(let i=0;i<4;i++){const a=i*90*rad,q=[];for(let j=-4;j<=4;j++)q.push([Math.cos(a+j*5.5*rad)*4.45,Math.sin(a+j*5.5*rad)*4.45,6.05]);st.add(wire(q,.32,CAPS));put(st,cyl(.55,.18,CAPS,{seg:20}),Math.cos(a+45*rad)*4.45,Math.sin(a+45*rad)*4.45,6)}k.part('joystick',g,{zoom:7})}
/* side wheel on the left. The drawings show its height and how far it sticks out, not how far forward it sits */
{const g=G(handle,-18.4,113.9,13);g.rotation.y=-Math.PI/2;put(g,cyl(6.8,1.8,BODY,{top:6.3}));put(g,cyl(6,1.6,BODY),0,0,1.7);put(g,cyl(6.05,.8,RED),0,0,2.4);put(g,cyl(5.8,3.4,CAPS),0,0,3.2);for(let i=0;i<48;i++){const a=i*7.5*rad;for(const z of [4.2,5.7]){const b=box(.5,.5,1.35,CAPS);b.rotation.z=a;put(g,b,Math.cos(a)*5.95,Math.sin(a)*5.95,z)}}put(g,cyl(5.9,.5,CAPS,{top:5.4}),0,0,6.5);k.part('wheel',g,{zoom:8,n:[-1,0,0],az:.5})}
/* charging port and power mark on the right */
{const g=onSide(handle,119.6,-6.5,1,0,LEAN);g.add(k.frame(5.4*S,11.6*S,.35*S,.75*S,2.6*S,BODY));put(g,k.frame(3.7*S,9.7*S,.3*S,.35*S,1.8*S,METAL),0,0,.05);put(g,rbox(3,9,.1,1.45,HOLE,0),0,0,.05);put(g,box(.7,6.4,.3,METAL),0,0,.1);k.part('usb',g,{zoom:7,n:[1,0,-.3]})}
{const g=onSide(handle,125.9,20.6,1,.05,LEAN),q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*1.35,Math.sin(t)*1.35,.05])}g.add(wire(q,.17,INK));g.add(wire([[0,.3,.05],[0,1,.05],[0,1.7,.05]],.17,INK));k.part('m',g,{zoom:6})}
/* trigger on the back */
{const g=G(handle,0,116.6,-15.75);g.rotation.y=Math.PI;g.rotation.x=5.5*rad;g.add(rbox(14.6,20.6,.5,3.4,LINE,.1));put(g,rbox(13.4,19.4,1.2,3,BODY,.3),0,0,.1);const p=G(g,0,-4.6,1.1);p.add(rbox(12,9.2,.6,2.4,STICK,.2));for(let i=-4;i<=4;i++)put(p,box(10.4,.5,.4,STICK),0,i*.95,.7);for(let i=-5;i<=5;i++)put(p,box(.25,7.8,.45,STICK),i*.95,0,.7);k.part('trigger',g,{zoom:7,n:[0,0,-1],press:1})}
/* ---------- gimbal ---------- */
const HX=45,HY=169.2,W=18,MO=9,PSI=119.9*rad,aP=V(0,-1,0),nP=V(.945,-.327,0).normalize(),FC=V(-7.5,74.5,0);
const slab=(o,w,m,b,z0)=>{const g=plate(o,w,m,b);g.position.z=z0*S;const q=new T.Group;q.add(g);return q};
/* flat shape in the (d, m) plane with its lower side at height y */
const lay=(p,o,h,y,m,b)=>{const q=plate(o.map(([d,z])=>[d,-z]).reverse(),h,m,b);q.rotation.x=-Math.PI/2;q.position.y=y*S;p.add(q);return q};
const clampPart=h=>{const c=G(h,0,0,.4);const g=G(c);
 g.add(cyl(18.2,1.6,ARM,{top:18.4}));put(g,cyl(18.4,3.4,ARM),0,0,1.6);put(g,cyl(18.4,.9,ARM,{top:17.6}),0,0,5);put(g,ring(17.6,17.3,.1,LINE),0,0,5.9);
 for(const s of [-1,1]){const e=(p,hh,m,b)=>{const q=plate((s<0?p.map(([x,z])=>[-x,z]).reverse():p),hh,m,b),w=new T.Group;q.rotation.x=Math.PI/2;q.position.y=hh/2*S;w.add(q);return w};
  /* arm: flat bar that bends round the edge of the phone, wide jaw with round ends and a lip */
  g.add(e([[12,.6],[34,.6],[37.6,1.5],[39.4,3.6],[39.8,7],[39.8,11],[37,11],[36.9,7.4],[36.4,5.3],[34.8,4.2],[33,3.8],[12,3.8]],11.6,ARM,.3));put(g,box(.12,9.6,.12,LINE),s*24,0,3.85);
  const j=[[35.8,17.8],[38.4,17.8],[40,16.4],[40.6,11],[40.8,6.4],[41.6,5.4],[41.6,-5.4],[40.8,-6.4],[40.6,-11],[40,-16.4],[38.4,-17.8],[35.8,-17.8]];put(g,plate((s<0?j.map(([x,y])=>[-x,y]).reverse():j).slice().reverse(),7.6,ARM,.5),0,0,8.2);
  g.add(e([[35.9,6.6],[35.9,13.2],[36.8,13.2],[36.8,6.6]],31,PAD,.2));put(g,rbox(5,10,1.2,.8,PAD,.2),s*30.5,0,3.7)}
 {const q=G(g,38.4,13.2,15.85);const t=plate([[-.9,-.7],[.9,-.7],[0,.9]],.06,LINE,0);put(q,t,0,.9,0);put(q,rbox(1.8,1.3,.06,.3,LINE,0),0,-1.2,0)}
 k.part('clamp',g,{zoom:14});k.extra('clamp',c)};
const RS=1;
const gimbal=(p,pose)=>{const fold=pose=='folded',phi=fold?90*rad:22.2*rad,open=fold?0:-PSI,g=G(p,0,0,.5);g.rotation.y=phi;
 /* pan motor and lower arm */
 {const m=G(g);put(m,up(17.6,1.1,LINE),0,134.2,0);put(m,up(18.3,1.4,BODY,{top:18.3}),0,135,0);put(m,up(17.7,.7,LINE),0,136.3,0);put(m,up(18.4,14.3,BODY),0,136.9,0);put(m,up(18.4,1.1,BODY,{top:17.6}),0,151.2,0);put(m,up(14.6,.12,ARM),0,152.25,0);put(m,upRing(14.9,14.6,.16,LINE),0,152.25,0);k.part('pan',m,{zoom:12});
  const o=[[0,141.2],[16.6,141.2],[21.4,141.1],[26.3,141.4],[31.7,142.6],[37.1,145],[41.7,149],[45.2,153.8],[52.8,167.2],[50.7,168.4]];for(let i=0;i<=10;i++){const a=(-8-i*16)*rad;o.push([HX+Math.cos(a)*5.7,HY+Math.sin(a)*5.7])}o.push([37.7,164.6],[34.9,159.3],[32.9,156.8],[30.3,154.6],[27,153],[22.8,152.2],[0,152.2]);g.add(slab(o,W,BODY,.8,0));
  /* long shallow recess on the upper side of the bend, seen from the front */
  {const c=[[26.5,152.75],[30.6,154.5],[33.4,157],[35.4,160.2],[37,163.2]].map(([x,y])=>[x,y]);const w=[...c.map(([x,y])=>[x+.1,y+.12]),...c.map(([x,y])=>[x+.6,y-.6]).reverse()];g.add(slab(w.reverse(),W-8,ARM,.05,4))}}
 {const h=G(g,HX,HY,MO);put(h,cyl(5.35,W+.4,CAPS),0,0,-W/2-.2);for(const s of [-1,1]){const q=G(h,0,0,s*(W/2+.2));if(s<0)q.rotation.y=Math.PI;q.add(cyl(5.35,.5,CAPS,{top:5}));q.add(put(q,ring(4.4,4.1,.1,LINE),0,0,.5));q.add(put(q,cyl(4.1,.15,ARM),0,0,.5))}k.part('hinge',h,{zoom:9})}
 /* upper arm with the outer half of the tilt motor */
 const A=G(g,HX,HY,0);A.rotation.z=open;const B=G(A,-HX,-HY,0);
 {const arc=[];for(let i=0;i<=40;i++){const t=(90+i*235/40)*rad;arc.push([Math.cos(t)*18.4,Math.sin(t)*18.4])}const o=[[41,18.2],[10,18.2],...arc,[17.6,-7],[20.5,-3.2],[24.5,-.8],[29,-.1],[41,0]];lay(B,o,11.6,165.2,ARM,.9);const t=o.map(([d,m])=>d>40?[38.4,m>9?15.8:2.4]:d>16?[d+(d>28?0:2.2),m>9?15.8:m+2.4]:[d*.87,Math.min(15.8,m*.87)]);lay(B,t,.35,176.75,BODY,.1);
  put(B,up(18.1,.5,LINE),0,164.7,0);const e=G(B);put(e,up(18.35,1.2,ARM),0,165.2,0);k.part('tilt',e,{zoom:12})}
 /* roll arm: turns on the tilt motor. Folded it hangs behind the handle */
 const E=G(B);const tl=V(0,0,1);
 if(fold)E.rotation.y=Math.PI;else{const inv=new T.Quaternion().setFromEuler(new T.Euler(0,phi,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).invert(),t=tl.clone().applyQuaternion(inv),fl=v=>v.clone().sub(aP.clone().multiplyScalar(v.dot(aP))).normalize(),u=fl(nP),w=fl(t);E.quaternion.setFromAxisAngle(aP,Math.atan2(u.clone().cross(w).dot(aP),u.dot(w)))}
 {const m=G(E);put(m,up(18.3,11,ARM),0,153.6,0);put(m,up(17.5,.8,ARM,{top:18.3}),0,152.9,0);const f=G(m,0,152.95,0);f.rotation.x=Math.PI/2;f.add(ring(14.9,14.6,.14,LINE));f.add(cyl(14.6,.1,BODY));k.part('tilt',m,{zoom:12});
  /* sections of the arm: outer point, inner point. Past the roll axis its edge follows the round of the motor */
  const Q=[[0,164.3,0,152.9],[-15,164.3,-15,152.9],[-21.4,163.7,-17.2,152.9],[-24.7,161.5,-18.2,152],[-27.2,159,-18.7,151],[-28.7,156.8,-18.95,149.8],[-29.6,154.3,-19.1,148.4],[-30.3,150,-19.2,146],[-30.5,147.2,-19.2,144],[-30.5,110.5,-18.9,107.5],[-30.9,101.3,-18.6,101],[-31.4,97,-17.6,97],[-32.1,93,-17.4,93],[-34.6,83.9,-20.5,84],[-36,78.5,-22.3,78.7],[-37.1,74.6,-23.7,74.7],[-37.2,73,-24.3,73],[-37,71.8,-24.7,71.8],[-36.4,69.8,-25.4,69.8],[-35.6,68.3,-25.9,68.3],[-34.4,67.1,-26.3,67.2]];
  const R=Q.map(([a,b,c,e])=>{const t=((a+c)/2-FC.x)*.327+((b+e)/2-FC.y)*.945,hi=t>0?18.2:Math.sqrt(Math.max(1,17.4*17.4-t*t))+.8*(1+t/17.4),lo=.2,q=.9,l=Math.hypot(a-c,b-e),ux=(c-a)/l,uy=(e-b)/l;return [[a,b,lo+q],[a,b,hi-q],[a+ux*q,b+uy*q,hi],[c-ux*q,e-uy*q,hi],[c,e,hi-q],[c,e,lo+q],[c-ux*q,e-uy*q,lo],[a+ux*q,b+uy*q,lo]]});E.add(skinFlat(R,ARM));
  /* shallow recesses on the inner and outer side */
  E.add(slab([[-17.7,98],[-18.65,101.3],[-18.98,110],[-19.3,146],[-19.12,146],[-18.8,110],[-18.45,101.3],[-17.5,98]],W-5,BODY,.05,2.7));E.add(slab([[-31,104],[-31.05,101],[-32.25,92.8],[-34.75,83.7],[-34.5,83.7],[-32,92.8],[-30.8,101],[-30.75,104]],W-5,BODY,.05,2.7));
  /* small catch on the inner side of the arm */{const c=slab([[-19.4,132.5],[-19.4,126.1],[-16.6,127.1],[-16.2,128.9]],3.2,CAPS,.2,1.4);E.add(c)}}
 const Hq=X=>{const Z=nP.clone(),Y=Z.clone().cross(X).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z))};
 const H=G(E,FC.x,FC.y,0);if(fold)H.quaternion.copy(Hq(V(0,0,RS)));else H.quaternion.copy(new T.Quaternion().setFromEuler(new T.Euler(0,phi,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).multiply(E.quaternion).invert());
 /* roll motor: rear half belongs to the arm, front half turns with the phone */
 {const R=G(E,FC.x,FC.y,0);R.quaternion.copy(Hq(V(0,0,1)));put(R,cyl(17,.6,LINE),0,0,-16.2);put(R,cyl(16.6,9,ARM,{top:17}),0,0,-25.2);k.part('roll',R,{zoom:11,n:[0,0,-1]})}
 {const f=G(H);put(f,cyl(17.1,13.1,ARM,{top:16.9}),0,0,-15.6);put(f,cyl(16.2,.4,LINE),0,0,-2.6);put(f,cyl(17.2,1.6,ARM),0,0,-2.4);put(f,cyl(17.2,.8,ARM,{top:16.4}),0,0,-.8);put(f,ring(14.4,14.1,.12,LINE),0,0,0);put(f,cyl(14.1,.08,BODY),0,0,0);put(f,ring(1,.7,.1,LINE),0,15.4,0);put(f,cyl(.7,.08,DARK,{seg:20}),0,15.4,0);k.part('mount',f,{zoom:10});
  /* round knob below: M3 screw hole, side view p. 5 */const w=G(H,17,0,-9);w.rotation.y=Math.PI/2;w.add(ring(3.6,2.7,.35,LINE));w.add(cyl(2.7,.3,METAL));w.add(put(w,cyl(1.5,.1,HOLE),0,0,.3));k.part('counter',w,{zoom:7,n:[1,0,.3]});
  const n=G(H,-.3,-15.3,-8.8);n.rotation.x=Math.PI/2;n.add(rbox(6.8,5.4,1.7,1.2,ARM,.3));}
 if(!fold)clampPart(H);return g};
{const u=G(root);gimbal(u,'open');k.extra('folded',u,true);k.extra('rod',u,true);const f=G(root);gimbal(f,'folded');k.extra('folded',f);
 /* rod: 215 mm in the direction of the handle, the gimbal stays level */
 const L=215,r=G(root),q=G(r,0,L*Math.cos(LEAN),-L*Math.sin(LEAN));gimbal(q,'rod');const st=G(r,0,132,1.1);st.rotation.x=-LEAN;put(G(r,0,134.3,.5),upRing(18.2,11,.5,BODY),0,0,0);put(G(r,0,134.2,.5),up(11.2,.1,HOLE),0,0,0);
 const seg=[[16.5,27],[14.5,35],[13.9,33],[11.9,30],[10.6,31],[9.2,8]];let y=0;const f1=(L-6)/seg.reduce((a,b)=>a+b[1],0);for(const [d,l] of seg){const h=l*f1;put(st,up(d/2,h,ROD),0,y,0);put(st,up(d/2+.15,1.2,ARM),0,y+h-1.2,0);y+=h}
 const jt=G(r,0,L*Math.cos(LEAN)+132.2,-L*Math.sin(LEAN)+.6);put(jt,rbox(9.4,7,8,1.5,ARM),0,-2.4,-4);const pin=cyl(2.4,11.4,METAL,{seg:32});pin.rotation.y=Math.PI/2;put(jt,pin,-5.7,-2.6,0);put(jt,up(17.2,1.2,ARM,{top:18.2}),0,1,0);k.part('rod',st,{zoom:30});k.extra('rod',r)}
};
