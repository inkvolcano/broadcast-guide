/* DJI OM 5, 3D model. Scale: 0.04 units per mm. Overall size from the specifications (unfolded 264.5 x 111.1 x 92.3 mm).
 Measured from the line drawings, read as vectors: front and both sides, manual p. 4; front with the buttons, quick start guide p. 1; folded view, manual p. 5 and 17.
 World frame in mm: x to the right, y up from the lowest point of the handle, +z the button side. The handle leans 14.8 degrees, as in the side view.
 Gimbal frame: d along the arms, y up along the pan motor axis, m across the arms. Turning it 22.2 degrees and opening the arm gives the front and side view of p. 4. */
const MOBILE5=k=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),LEAN=14.8*rad;
/* neutral greys: no official photo could be read, so the colors are not DJI's */
const env=.4,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#a3a19d',.65),ARM=q3('#9d9b97',.6),CAPS=q3('#8b8a88',.45),STICK=q3('#7d7c7b',.7),LINE=q3('#4a4a49',.9,{envMapIntensity:.2}),DARK=q3('#3a3a3a',.7),HOLE=q3('#050505',1,{envMapIntensity:.1}),METAL=k.mat('#a9afb2',{metalness:.8,roughness:.32}),ROD=q3('#a5a6a6',.4),PAD=q3('#6d6d6c',.95),FACE=q3('#7f7e7c',.55),INK=q3('#5b5b5a',.8),RED=q3('#c8330a',.7,{envMapIntensity:.2}),GRIP=q3('#918f8b',.95);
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
const root=G(k.scene,0,-132,0),handle=G(root);
/* ---------- handle ---------- rings: height and z of the front point, height and z of the rear point, half width, roundness */
const HR=[[4,35.5,.2,20,10.5,2.1],[5.2,38.5,.3,16.5,13,2.2],[7.5,41.3,1.5,13.6,14.7,2.3],[12,43.3,4.5,11.8,16.6,2.4],[20,42.4,10.5,8.9,17.9,2.45],[30,40.3,20,5.7,18.3,2.5],[42,37.2,32,1.9,18.4,2.5],[54,34.1,44,-1.6,18.4,2.5],[66,31,55,-4.5,18.4,2.5],[74,29,63,-5.7,18.4,2.5],[80,27.3,68,-4.9,18.4,2.55],[85,25.8,74,-2.9,18.4,2.6],[88.5,24.8,78.5,-1.5,18.4,2.7],[91.5,23.9,81.5,-2.4,18.4,2.8],[94,23.2,84.5,-6,18.4,2.9],[96.5,22.4,87.5,-11,18.4,3],[99.5,21.6,91,-14,18.4,3],[103,20.8,96,-15,18.4,3],[107,20,102,-15.2,18.4,3],[111,19.3,109,-16.4,18.4,2.95],[115,18.8,114,-17.5,18.4,2.8],[118.5,18.45,118.5,-18.2,18.4,2.5],[121.3,18.4,121.3,-18.4,18.4,2.1],[122.8,18.4,122.8,-18.4,18.4,2]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),N=HR.length-1,at=q=>{const i=Math.min(N-1,Math.max(0,Math.floor(q))),t=q-i;const a=HR[Math.max(0,i-1)],b=HR[i],c=HR[i+1],d=HR[Math.min(N,i+2)];return b.map((v,j)=>i>3?mix(v,c[j],t):v+.5*t*(c[j]-a[j]+t*(2*a[j]-5*v+4*c[j]-d[j]+t*(3*(v-c[j])+d[j]-a[j]))))};
const pt=(r,t,o=0)=>{const [yf,zf,yb,zb,w,e]=r,c=pw(Math.cos(t),e),u=(c+1)/2;return [pw(Math.sin(t),e)*(w+o),mix(yb,yf,u),mix(zb-o,zf+o,u)]};
const sec=(r,o=0,n=72)=>Array.from({length:n},(_,i)=>pt(r,i/n*2*Math.PI,o));
/* the ring through a point of the side view, and the point and outward normal there */
const ringAt=(y,z)=>{let a=0,b=N;for(let i=0;i<40;i++){const m=(a+b)/2,r=at(m);mix(r[2],r[0],(z-r[3])/(r[1]-r[3]))<y?a=m:b=m}return at((a+b)/2)};
const sx=(y,z)=>{const [,zf,,zb,w,e]=ringAt(y,z),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)};
const side=(y,z,s,o=0)=>{const x=sx(y,z)+o,dz=(sx(y,z+.4)-sx(y,z-.4))/.8,dy=(sx(y+.4,z)-sx(y-.4,z))/.8;return {p:[s*x,y,z],n:V(s,-dy,-dz).normalize()}};
const onSide=(p,y,z,s,o,turn=0)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y)+turn);return g};

{const R=[];for(let q=0;q<N;q+=.25)R.push(sec(at(q)));R.push(sec(HR[N]));handle.add(skin(R,BODY))}
/* seam between the front and rear shell */
for(const s of [-1,1])handle.add(wire([[2.6,28.2],[20,23],[40,17.6],[60,12.1],[85,5.6],[96,2.6],[105,.7],[113,-.1],[122.6,-.2]].map(([y,z])=>side(y,z,s,.03).p),.15,LINE));
/* a part of the skin inside a boundary, raised by o. zcut finds the edge on each ring */
const patch=(g,q0,q1,cut,front,o,m)=>{for(const s of [-1,1]){const v=[],ix=[],n=24,Q=[];for(let q=q0;q<=q1+1e-6;q+=.1){const z=cut(at(q));if(z!=null)Q.push([q,z])}
 Q.forEach(([q,z])=>{const r=at(q),e=r[5],c=Math.max(-1,Math.min(1,(2*z-r[1]-r[3])/(r[1]-r[3]))),ta=Math.acos(Math.sign(c)*Math.abs(c)**(e/2));for(let i=0;i<=n;i++){const [x,y,zz]=pt(r,front?mix(0,ta,i/n):mix(ta,Math.PI,i/n),o);v.push(s*Math.abs(x),y,zz)}});
 for(let r=0;r<Q.length-1;r++)for(let i=0;i<n;i++){const a=r*(n+1)+i;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}g.add(surfMesh(v,ix,m))}};
const yOn=(r,z)=>mix(r[2],r[0],(z-r[3])/(r[1]-r[3]));
/* rubber insert that wraps around the back */
{const g=G(handle),E=[[8.7,8.9],[9,10],[10,12.7],[12,15.6],[15,18],[20,19.7],[25,19.6],[32,17.9],[40,15.9],[50,13.2],[60,10.5],[70,7.8],[75,6.3],[80,4.4],[84,1.4],[87,-2.5],[90,-7.7],[92,-11.7],[93.5,-15]];
 patch(g,3.4,17.4,r=>{const f=z=>z-lin(E,yOn(r,z));let a=r[3],b=r[1];if(yOn(r,a)<8.7||yOn(r,a)>93.5||f(a)>0)return null;for(let i=0;i<40;i++){const m=(a+b)/2;f(m)<0?a=m:b=m}return (a+b)/2},false,.25,GRIP);
 for(const s of [-1,1])g.add(wire(E.map(([y,z])=>side(y,z,s,.2).p),.2,LINE));k.part('grip',g,{zoom:12,n:[.7,0,-1]})}
/* lanyard hole, through the handle near the bottom */
for(const s of [-1,1]){const g=onSide(handle,4.9,14.2,s,-.1);g.add(ring(2.35,1.75,.35,LINE));g.add(cyl(1.75,.25,HOLE));k.part('lanyard',g,{zoom:7,n:[1,0,-.2]})}
/* thread in the bottom */
{const g=G(handle,0,2.1,28);g.rotation.x=Math.PI/2-LEAN;g.add(ring(10,9.6,.35,LINE));g.add(ring(4.1,3.2,.4,METAL));g.add(cyl(3.2,.3,HOLE));for(const r of [3.1,2.8])g.add(ring(r,r-.12,.35,METAL));k.part('port14',g,{zoom:8,n:[0,-1,.3]})}
/* ---------- panel with the joystick and buttons ---------- */
const PB=[[90.5,24.4],[90.8,19.5],[91.6,16.8],[93,15],[95,13.3],[97.5,11.2],[100,9.5],[105,7.9],[110,7.6],[114,8.4],[116.5,9.9],[118.5,12.4],[120,15.4],[121,18.4]];
{const g=G(handle);patch(g,11,22,r=>{if(r[0]<90.6||r[0]>120.8)return null;const f=z=>z-lin(PB,yOn(r,z));let a=(r[1]+r[3])/2,b=r[1];if(f(b)<0)return null;if(f(a)>0)return a;for(let i=0;i<40;i++){const m=(a+b)/2;f(m)<0?a=m:b=m}return (a+b)/2},true,.2,FACE);
 for(const s of [-1,1])g.add(wire(PB.slice(1,-1).map(([y,z])=>side(y,z,s,.16).p),.16,LINE))}
/* point and direction on the front, from the position in the front view */
const onFront=(x,y,o=0)=>{let a=2,b=60;const top=z=>sx(y,z);for(let i=0;i<50;i++){const m=(a+b)/2;const r=ringAt(y,m);(m<r[1]&&top(m)>Math.abs(x))?a=m:b=m}return onSide(handle,y,a,Math.sign(x)||1,o)};
/* the lights lie nearly flat on the middle of the panel */
const onLed=x=>{const z=onFront(x,94.6).position.z/S,g=G(handle,x,94.6,z+.12);g.rotation.x=-14*rad;g.rotation.y=x*.6*rad;return g};
const btn=(id,x,y,ro,r)=>{const g=onFront(x,y,.1);g.add(ring(ro,r+.25,.7,BODY));g.add(ring(r+.3,r-.1,.5,LINE));const b=G(g,0,0,.15);b.add(cyl(r,.95,ARM,{top:r-.2}));k.part(id,g,{zoom:6,press:1,n:[.33,.2,1]});return b};
{const b=btn('shutter',10.5,113.8,4,2.6);put(b,cyl(1,.08,INK),0,0,.95)}
{const b=btn('switch',10.3,102.3,4,2.6);for(const a of [0,Math.PI]){const q=[];for(let i=0;i<=8;i++){const t=a+(25+i*16)*rad;q.push([Math.cos(t)*1.65,Math.sin(t)*1.65,.98])}b.add(wire(q,.16,INK));const h=plate([[-.55,0],[.55,0],[0,-.85]],.08,INK,.01);h.rotation.z=a+Math.PI;put(b,h,Math.cos(a+25*rad)*1.65,Math.sin(a+25*rad)*1.65,.96)}}
/* joystick: its base stands square to the panel, it doesn't follow the curve of the sides */
{const g=G(handle,-6.8,108.7,20.1);g.rotation.x=-11.5*rad;put(g,cyl(8.5,5.2,BODY,{top:8.2}),0,0,-4.6);put(g,ring(8,6.9,.25,LINE),0,0,.5);const st=G(g,0,0,.6);st.add(cyl(4.4,1.5,STICK));put(st,cyl(6.9,2.2,STICK,{top:7.2}),0,0,.7);for(let i=0;i<72;i++){const a=i*5*rad,b=box(.34,.4,1.9,CAPS);b.rotation.z=a;put(st,b,Math.cos(a)*7.15,Math.sin(a)*7.15,1.85)}put(st,ring(7.1,5.7,.35,CAPS),0,0,2.8);put(st,cyl(5.7,.2,PAD),0,0,2.75);put(st,ring(5.75,5.55,.25,LINE),0,0,2.8);k.part('joystick',g,{zoom:7})}
/* lights: system status on the left, three battery lights next to it */
{
 const s=onLed(-3.8);s.add(rbox(2.8,1.6,.1,.78,LINE,0));put(s,k.screen(2.2*S,1.1*S,80,(c,w,h,st)=>OM5_UI.led(c,w,h,st)),0,0,.12);k.part('status',s,{zoom:5,n:[-.1,.2,1]});
 [-.35,2,4.4].forEach((x,i)=>{const g=onLed(x);g.add(cyl(.8,.1,LINE,{seg:32}));put(g,k.screen(1.2*S,1.2*S,40,(c,w,h,st)=>OM5_UI.bat(c,w,h,st,i)),0,0,.12);k.part('battery',g,{zoom:5,n:[.05,.2,1]})})}
/* ---------- left side: M button and zoom slider ---------- */
{const g=onSide(handle,108,2.7,-1,.05);g.add(ring(3.9,3.05,.6,BODY));g.add(ring(3.1,2.85,.45,LINE));const b=G(g,0,0,.1);b.add(cyl(2.85,.75,ARM,{top:2.7}));put(b,k.text('M',{h:2.4*S,color:'#3a3b3b'}),0,0,.78);
 const q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*1,Math.sin(t)*1+5.9,.05])}g.add(wire(q,.13,INK));g.add(wire([[0,6.1,.05],[0,6.8,.05],[0,7.2,.05]],.13,INK));k.part('m',g,{zoom:6,press:1,n:[-1,0,.05]})}
{const g=onSide(handle,95,6.15,-1,.05,LEAN);g.add(k.frame(5.9*S,16.6*S,.9*S,.55*S,2.9*S,BODY));g.add(rbox(4.9,15.6,.25,2.4,LINE,0));const b=G(g,0,0,.2);b.add(rbox(4.6,13.4,1.1,2.25,ARM,.3));for(const y of [-1.2,0,1.2])put(b,box(3.6,.35,.35,CAPS),0,y,1.2);put(b,box(1.7,.3,.08,INK),0,4.2,1.15);put(b,box(.3,1.7,.08,INK),0,4.2,1.15);put(b,box(1.7,.3,.08,INK),0,-4.2,1.15);k.part('zoom',g,{zoom:7,n:[-1,0,.1]})}
/* charging port on the right */
{const g=onSide(handle,107.8,-7.7,1,.02,-7*rad);put(g,k.frame(10.6*S,18.2*S,.25*S,.14*S,5.2*S,LINE),0,-1.2,0);g.add(k.frame(6.8*S,12.8*S,.4*S,.9*S,3.3*S,BODY));put(g,k.frame(3.9*S,9.9*S,.3*S,.35*S,1.9*S,METAL),0,0,.05);put(g,rbox(3.2,9.2,.1,1.55,HOLE,0),0,0,.05);put(g,box(.7,6.4,.3,METAL),0,0,.1);k.part('usb',g,{zoom:7,n:[1,0,-.3]})}
/* trigger on the back */
{const g=G(handle,0,106.6,-15.9);g.rotation.y=Math.PI;g.rotation.x=5*rad;g.add(rbox(14.6,18.6,.7,3.4,LINE,.1));put(g,rbox(13.6,17.6,1.2,3,BODY,.3),0,0,.2);const p=G(g,0,-1.6,1.3);p.add(rbox(12,11.6,.6,2.4,STICK,.2));for(let i=-5;i<=5;i++)put(p,box(10.4,.5,.4,STICK),0,i*.95,.7);k.part('trigger',g,{zoom:7,n:[0,0,-1],press:1})}
/* ---------- gimbal ---------- */
const HX=45,HY=169.2,DY=-10.7,HB=HY+DY,W=18,MO=9,PSI=119.9*rad,aP=V(0,-1,0),nP=V(.945,-.327,0).normalize(),FC=V(-7.5,74.5,0);
const slab=(o,w,m,b,z0)=>{const g=plate(o,w,m,b);g.position.z=z0*S;const q=new T.Group;q.add(g);return q};
/* flat shape in the (d, m) plane with its lower side at height y */
const lay=(p,o,h,y,m,b)=>{const q=plate(o.map(([d,z])=>[d,-z]).reverse(),h,m,b);q.rotation.x=-Math.PI/2;q.position.y=y*S;p.add(q);return q};
/* magnetic phone clamp: round disc with two bars and two hooked jaws, drawn as on p. 4 (phone lying) */
const clampPart=h=>{const c=G(h,0,0,.3),g=G(c);
 g.add(cyl(18.6,1.2,ARM,{top:19}));put(g,cyl(19.5,2.4,ARM),0,0,1.1);put(g,cyl(19.5,.7,ARM,{top:18.5}),0,0,3.5);put(g,ring(18.5,18.2,.1,LINE),0,0,4.15);
 for(const s of [-1,1]){g.add(wire([[-7.5,17],[-9,14],[-12.5,10.5],[-15.4,5],[-16.2,0],[-15.6,-5],[-12.8,-10],[-9,-13.5],[-7.5,-17]].map(([x,y])=>[s*x,y,4.2]),.22,LINE));
  put(g,rbox(14.4,17.4,2.3,.4,ARM,.2),0,s*20.8,1.2);for(const x of [-6.4,6.4])put(g,box(.15,10,.1,LINE),x,s*24.5,3.5);
  const a=[],b=[],cz=8.5,cy=28,O=[],I=[];for(let i=0;i<=22;i++){const t=(180-i*7)*rad;O.push([cz+Math.cos(t)*7.3,cy+Math.sin(t)*7.3]);I.unshift([cz+Math.cos(t)*5,cy+Math.sin(t)*5])}
  const p=[...a,...O,...I,...b].map(([z,y])=>[z,s*y]);if(s>0)p.reverse();const q=plate(p,33.2,ARM,.5),w=new T.Group;q.rotation.y=-Math.PI/2;q.position.x=16.6*S;w.add(q);g.add(w);
  const J=[];for(let i=0;i<=16;i++){const t=(172-i*8)*rad;J.push([cz+Math.cos(t)*4.95,cy+Math.sin(t)*4.95])}const K=J.map(([z,y])=>[cz+(z-cz)*.9,cy+(y-cy)*.9]).reverse(),pd=[...J,...K].map(([z,y])=>[z,s*y]);if(s>0)pd.reverse();const q2=plate(pd,30,PAD,.1);q2.rotation.y=-Math.PI/2;q2.position.x=15*S;g.add(q2)}
 put(g,rbox(3,6.6,2.6,.5,CAPS,.2),18.6,0,.9);
 {const t=k.text('OM',{h:6.6*S,color:'#6a6b6b'});t.rotation.z=Math.PI/2;put(g,t,0,0,4.22)}
 k.part('clamp',g,{zoom:14});k.extra('clamp',c)};
const gimbal=(p,pose)=>{const fold=pose=='folded',phi=fold?90*rad:22.2*rad,open=fold?0:-PSI,g=G(p,0,0,.5);g.rotation.y=phi;
 /* pan motor and lower arm */
 {const m=G(g);put(m,up(17.6,.6,LINE),0,122.8,0);put(m,up(18.4,.9,BODY),0,123.3,0);put(m,up(15.6,1.2,LINE,{top:17.8}),0,124,0);put(m,up(18.4,14.9,BODY),0,125.2,0);put(m,upRing(18.46,18.3,.18,LINE),0,126,0);put(m,up(18.4,1.4,BODY,{top:17.3}),0,140.1,0);k.part('pan',m,{zoom:12});
  const o=[[0,129],[14.3,129],[19.7,130.2],[25,131.6],[30.5,133.8],[35.9,137.1],[41.3,141.8],[46.7,149.4],[50.4,156.4]];for(let i=0;i<=10;i++){const a=(-8-i*16)*rad;o.push([HX+Math.cos(a)*5.5,HB+Math.sin(a)*5.5])}o.push([38.6,155],[35.6,151.2],[31.5,147.8],[27,145],[23,143.2],[18.5,142],[14,141.5],[0,141.5]);g.add(slab(o,W,BODY,.8,0));
  /* long shallow recess on the upper side of the bend, seen from the front */
  {const c=[[26,144.5],[31,147.5],[34.8,150.7],[37.6,154]],w=[...c.map(([x,y])=>[x+.1,y+.12]),...c.map(([x,y])=>[x+.6,y-.6]).reverse()];g.add(slab(w.reverse(),W-7,ARM,.05,3.5))}}
 {const h=G(g,HX,HB,MO);put(h,cyl(5.35,W+.4,CAPS),0,0,-W/2-.2);for(const s of [-1,1]){const q=G(h,0,0,s*(W/2+.2));if(s<0)q.rotation.y=Math.PI;q.add(cyl(5.35,.5,CAPS,{top:5}));q.add(put(q,ring(4.95,4.7,.1,LINE),0,0,.5));q.add(put(q,cyl(4.7,.15,ARM),0,0,.5))}k.part('hinge',h,{zoom:9})}
 /* upper arm with the outer half of the tilt motor */
 const A=G(g,HX,HB,0);A.rotation.z=open;const B=G(A,-HX,-HY,0);
 {const arc=[];for(let i=0;i<=40;i++){const t=(90+i*235/40)*rad;arc.push([Math.cos(t)*18.4,Math.sin(t)*18.4])}const o=[[41,18.2],[10,18.2],...arc,[17.6,-7],[20.5,-3.2],[24.5,-.8],[29,-.1],[41,0]];lay(B,o,11.6,165.2,ARM,.9);const t=o.map(([d,m])=>d>40?[38.4,m>9?15.8:2.4]:d>16?[d+(d>28?0:2.2),m>9?15.8:m+2.4]:[d*.87,Math.min(15.8,m*.87)]);lay(B,t,.35,176.75,BODY,.1);
  put(B,up(18.1,.5,LINE),0,164.7,0);const e=G(B);put(e,up(18.35,1.2,ARM),0,165.2,0);k.part('tilt',e,{zoom:12})}
 /* lock mark, and the ring that it lines up with when folded, p. 17 */
 {const q=G(B,0,168.1,18.4);put(q,rbox(2.2,1.9,.12,.2,INK,0),0,-.5,0);const a=[];for(let i=0;i<=10;i++){const t=i*18*rad;a.push([Math.cos(t)*.75,.6+Math.sin(t)*.95,.08])}q.add(wire(a,.16,INK))}
 /* roll arm: turns on the tilt motor. Folded it hangs behind the handle */
 const E=G(B);const tl=V(0,0,1);
 if(fold)E.rotation.y=Math.PI;else{const inv=new T.Quaternion().setFromEuler(new T.Euler(0,phi,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).invert(),t=tl.clone().applyQuaternion(inv),fl=v=>v.clone().sub(aP.clone().multiplyScalar(v.dot(aP))).normalize(),u=fl(nP),w=fl(t);E.quaternion.setFromAxisAngle(aP,Math.atan2(u.clone().cross(w).dot(aP),u.dot(w)))}
 {const m=G(E);put(m,up(18.3,11,ARM),0,153.6,0);put(m,up(17.5,.8,ARM,{top:18.3}),0,152.9,0);const f=G(m,0,152.95,0);f.rotation.x=Math.PI/2;f.add(ring(14.9,14.6,.14,LINE));f.add(cyl(14.6,.1,BODY));k.part('tilt',m,{zoom:12});
  /* sections of the arm: outer point, inner point. Past the roll axis its edge follows the round of the motor */
  const Q=[[0,164.3,0,152.9],[-15,164.3,-15,152.9],[-21.4,163.7,-17.2,152.9],[-24.7,161.5,-18.2,152],[-27.2,159,-18.7,151],[-28.7,156.8,-18.95,149.8],[-29.6,154.3,-19.1,148.4],[-30.3,150,-19.2,146],[-30.5,147.2,-19.2,144],[-30.5,110.5,-18.9,107.5],[-30.9,101.3,-18.6,101],[-31.4,97,-17.6,97],[-32.1,93,-17.4,93],[-34.6,83.9,-20.5,84],[-36,78.5,-22.3,78.7],[-37.1,74.6,-23.7,74.7],[-37.2,73,-24.3,73],[-37,71.8,-24.7,71.8],[-36.4,69.8,-25.4,69.8],[-35.6,68.3,-25.9,68.3],[-34.4,67.1,-26.3,67.2]];
  const R=Q.map(([a,b,c,e])=>{const t=((a+c)/2-FC.x)*.327+((b+e)/2-FC.y)*.945,hi=t>0?18.2:Math.sqrt(Math.max(1,17.4*17.4-t*t))+.8*(1+t/17.4),lo=.2,q=.9,l=Math.hypot(a-c,b-e),ux=(c-a)/l,uy=(e-b)/l;const Q1=q+7*Math.min(1,Math.max(0,(9-t)/14));return [[a,b,lo+q],[a,b,hi-Q1],[a+ux*Q1,b+uy*Q1,hi],[c-ux*q,e-uy*q,hi],[c,e,hi-q],[c,e,lo+q],[c-ux*q,e-uy*q,lo],[a+ux*q,b+uy*q,lo]]});E.add(skinFlat(R,ARM));
  /* shallow recesses on the inner and outer side */
  E.add(slab([[-17.7,98],[-18.65,101.3],[-18.98,110],[-19.3,146],[-19.12,146],[-18.8,110],[-18.45,101.3],[-17.5,98]],W-5,BODY,.05,2.7));E.add(slab([[-31,104],[-31.05,101],[-32.25,92.8],[-34.75,83.7],[-34.5,83.7],[-32,92.8],[-30.8,101],[-30.75,104]],W-5,BODY,.05,2.7));
}
 {const q=G(E,0,161.3,-18.35);q.rotation.y=Math.PI;q.add(ring(1.15,.85,.14,INK))}
 const Hq=X=>{const Z=nP.clone(),Y=Z.clone().cross(X).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Y.clone().cross(Z),Y,Z))};
 const H=G(E,FC.x,FC.y,0);if(fold)H.quaternion.copy(Hq(V(.327,.945,0)));else H.quaternion.copy(new T.Quaternion().setFromEuler(new T.Euler(0,phi,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).multiply(E.quaternion).invert());
 /* roll motor: rear half belongs to the arm, front half turns with the phone */
 {const R=G(E,FC.x,FC.y,0);R.quaternion.copy(Hq(V(0,0,1)));put(R,cyl(17,.6,LINE),0,0,-16.2);put(R,cyl(12.6,3,ARM,{top:16.2}),0,0,-25.2);put(R,cyl(16.2,6,ARM,{top:16.8}),0,0,-22.2);k.part('roll',R,{zoom:11,n:[0,0,-1]})}
 {const f=G(H);put(f,cyl(17.1,13.1,ARM,{top:16.9}),0,0,-15.6);put(f,cyl(16.2,.4,LINE),0,0,-2.6);put(f,cyl(17.2,1.6,ARM),0,0,-2.4);put(f,cyl(17.2,.8,ARM,{top:16.4}),0,0,-.8);put(f,ring(14.4,14.1,.12,LINE),0,0,0);put(f,cyl(14.1,.08,BODY),0,0,0);put(f,ring(1,.7,.1,LINE),0,15.4,0);put(f,cyl(.7,.08,DARK,{seg:20}),0,15.4,0);k.part('mount',f,{zoom:10});
  /* round knob below: M3 screw hole, side view p. 5 */const w=G(H,17,0,-9);w.rotation.y=Math.PI/2;w.add(ring(3.6,2.7,.35,LINE));w.add(cyl(2.7,.3,METAL));w.add(put(w,cyl(1.5,.1,HOLE),0,0,.3));k.part('counter',w,{zoom:7,n:[1,0,.3]});
  /* small round mark on the other side, side view p. 4 */const n=G(H,-16.95,0,-6.2);n.rotation.y=-Math.PI/2;n.add(ring(1.15,.9,.12,LINE))}
 if(!fold)clampPart(H);return g};
{const u=G(root);gimbal(u,'open');k.extra('folded',u,true);k.extra('rod',u,true);const f=G(root);gimbal(f,'folded');k.extra('folded',f);
 /* rod: 215 mm in the direction of the handle, the gimbal stays level. Widths of the tubes from the front view p. 4 */
 const L=215,r=G(root),q=G(r,0,L*Math.cos(LEAN),-L*Math.sin(LEAN));gimbal(q,'rod');const st=G(r,0,120.6,.6);st.rotation.x=-LEAN;put(G(r,0,122.9,0),upRing(18.2,11,.5,BODY),0,0,0);put(G(r,0,122.8,0),up(11.2,.1,HOLE),0,0,0);
 const seg=[[16.4,30],[14.6,34],[12.8,34],[11,34],[8.2,34]];let y=0;const f1=(L-6)/seg.reduce((a,b)=>a+b[1],0);for(const [d,l] of seg){const h=l*f1;put(st,up(d/2,h,ROD),0,y,0);put(st,up(d/2+.12,1.3,ARM),0,y+h-1.3,0);y+=h}
 const jt=G(r,0,L*Math.cos(LEAN)+120.8,-L*Math.sin(LEAN)+.6);put(jt,rbox(12.8,8,8,1.5,ARM),0,-2.4,-4);const pin=cyl(2.4,13.6,METAL,{seg:32});pin.rotation.y=Math.PI/2;put(jt,pin,-6.8,-2.6,0);put(jt,up(14.6,2,ARM,{top:17.8}),0,.2,0);k.part('rod',st,{zoom:30});k.extra('rod',r)}
};
