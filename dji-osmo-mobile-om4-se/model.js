/* DJI OM 4 and DJI OM 4 SE, 3D model. Scale: 0.04 units per mm. Overall size from the specifications (unfolded 276 x 119.6 x 103.6 mm).
 The manuals draw both with the same body. Measured from the line drawings, read as vectors: front and right side, OM 4 manual p. 4; the left side and the folded side view, OM 4 SE quick start guide p. 3.
 World frame in mm: x to the right, y up from the bottom of the handle, +z the button side, pan motor axis at x = z = 0.
 Gimbal frame: d from the pan axis to the hinge, y up, m across the arms. Turning it 19 degrees and opening the arm 120.6 degrees gives the front and side view of p. 4.
 se: true for the OM 4 SE. The two differ in what is printed on the clamp, and the ring holder comes only with the OM 4 */
const MOBILE4=(k,se)=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),LEAN=15.2*rad;
/* neutral greys: no official photo could be read, so the colors are not DJI's */
const env=.4,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#898988',.65),ARM=q3('#848483',.6),CAPS=q3('#8b8a88',.45),STICK=q3('#7d7c7b',.7),LINE=q3('#4a4a49',.9,{envMapIntensity:.2}),DARK=q3('#3a3a3a',.7),HOLE=q3('#050505',1,{envMapIntensity:.1}),METAL=k.mat('#a9afb2',{metalness:.8,roughness:.32}),PAD=q3('#6d6d6c',.95),FACE=new T.MeshBasicMaterial({color:new T.Color('#0b0c0d').convertSRGBToLinear(),toneMapped:false}),INK=q3('#5b5b5a',.8),DOT=q3('#e07a00',.7,{envMapIntensity:.2}),GRIP=q3('#5e5e5d',.95);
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
const HR=[[0,46,0,24,15.1,2.3],[1.5,54.5,1.2,23.3,15.4,2.3],[4.5,61,3,22.4,15.7,2.35],[8,64.9,5.5,21.2,16,2.4],[12,65.3,8,20,16.2,2.4],[18,64.4,13,18.2,16.7,2.4],[32,62.2,25,14.6,17.3,2.4],[45,59.2,40,10.7,17.6,2.4],[58,55,52,7.8,17.4,2.4],[70,51,63,5.2,16.7,2.4],[79,47.2,73,2.9,16.3,2.4],[86,45.2,80,1.4,16.6,2.4],[91,45,84.5,.3,17.6,2.45],[95,46,87.2,-3.2,18.8,2.5],[99,48.1,89,-8.6,19.9,2.55],[103.2,49.2,97,-13.5,21,2.6],[108,46.3,107.5,-19.7,22.6,2.6],[115,40.8,115,-21.3,23.8,2.6],[122,35.3,121.5,-22.5,24.2,2.55],[128,30.8,128,-23,23.2,2.5],[131,27.5,131,-23,22.3,2.45],[131.9,24,132.4,-23,22,2.4],[134.5,21.5,134.5,-23,21.3,2.3]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),N=HR.length-1,at=q=>{const i=Math.min(N-1,Math.max(0,Math.floor(q))),t=q-i;return HR[i].map((v,j)=>mix(v,HR[i+1][j],t))};
const pt=(r,t,o=0)=>{const [yf,zf,yb,zb,w,e]=r,c=pw(Math.cos(t),e),u=(c+1)/2;return [pw(Math.sin(t),e)*(w+o),mix(yb,yf,u),mix(zb-o,zf+o,u)]};
const sec=(r,o=0,n=72)=>Array.from({length:n},(_,i)=>pt(r,i/n*2*Math.PI,o));
const ringAt=(y,z)=>{let a=0,b=N;for(let i=0;i<40;i++){const m=(a+b)/2,r=at(m);mix(r[2],r[0],(z-r[3])/(r[1]-r[3]))<y?a=m:b=m}return at((a+b)/2)};
const sx=(y,z)=>{const [,zf,,zb,w,e]=ringAt(y,z),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)};
const side=(y,z,s,o=0)=>{const x=sx(y,z)+o,dz=(sx(y,z+.4)-sx(y,z-.4))/.8,dy=(sx(y+.4,z)-sx(y-.4,z))/.8;return {p:[s*x,y,z],n:V(s,-dy,-dz).normalize()}};
const onSide=(p,y,z,s,o,turn=0)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y)+turn);return g};
{const R=[];for(let q=0;q<N;q+=.25)R.push(sec(at(q)));R.push(sec(HR[N]));handle.add(skin(R,BODY))}
/* seam between the front and the rear shell, side view */
for(const s of [-1,1])handle.add(wire([[.7,134.3],[.7,123],[1.3,117.5],[2.8,113.4],[5.3,110],[9,105.5],[15.5,97.4],[20.6,90.6]].map(([z,y])=>side(y,z,s,.03).p),.15,LINE));
/* front seam of the bottom part */
for(const s of [-1,1])handle.add(wire([[.3,46.8],[3.5,46],[6.8,45]].map(([y,z])=>side(y,z,s,.03).p),.13,LINE));
/* rubber on the front of the handle */
{const g=G(handle),E=[[7.6,45],[8,42.6],[9,40.6],[10.5,39.4],[12.5,38.6],[83,19.7],[86,19.2],[88.5,19.9],[90.3,21.2],[92,23.7],[103,41],[104.3,43],[104.6,46]],lo=[[42,7.9],[45,7.5],[49,7.9],[53,9],[57,10.7],[60.5,12.6],[64.7,15]],O=.22,ze=y=>lin(E,y);
 const zcut=r=>{const f=z=>z-ze(mix(r[2],r[0],(z-r[3])/(r[1]-r[3])));let a=r[3],b=r[1];if(f(b)<0)return b;for(let i=0;i<40;i++){const m=(a+b)/2;f(m)<0?a=m:b=m}return (a+b)/2},tcut=q=>{const r=at(q),e=r[5],c=Math.max(-1,Math.min(1,(2*zcut(r)-r[1]-r[3])/(r[1]-r[3])));return Math.acos(Math.sign(c)*Math.abs(c)**(e/2))};
 const P=(q,f)=>pt(at(q),f*tcut(q),O),qlo=f=>{let a=1.2,b=7;for(let i=0;i<40;i++){const m=(a+b)/2,p=P(m,f);p[1]<lin(lo,p[2])?a=m:b=m}return (a+b)/2},n=26,M=110,top=14.7;
 const v=[],ix=[];for(let j=-n;j<=n;j++){const f=Math.abs(j)/n,q0=qlo(f);for(let i=0;i<=M;i++){const [x,y,z]=P(mix(q0,top,i/M),f);v.push(Math.sign(j)*Math.abs(x),y,z)}}
 for(let j=0;j<2*n;j++)for(let i=0;i<M;i++){const a=j*(M+1)+i;ix.push(a,a+1,a+M+1,a+1,a+M+2,a+M+1)}g.add(surfMesh(v,ix,GRIP));
 for(const s of [-1,1]){const ed=[],bt=[];for(let i=0;i<=M;i+=2)ed.push(P(mix(qlo(1),top,i/M),1));for(let j=0;j<=n;j++)bt.push(P(qlo(j/n),j/n));for(const c of [ed,bt])g.add(wire(c.map(p=>[s*Math.abs(p[0]),p[1],p[2]]),.17,LINE))}
 k.part('grip',g,{zoom:12,n:[.5,0,1]})}
/* lanyard hole, near the bottom at the back, on both sides */
for(const s of [-1,1]){const g=onSide(handle,4.7,22.9+.6,s,.02,s*LEAN);g.add(rbox(3.7,4.4,.12,.8,LINE,0));g.add(rbox(2.9,3.6,.16,.6,HOLE,0));k.part('lanyard',g,{zoom:7,n:[1,0,-.2]})}
/* bottom: a flat part with the thread, and a ribbed part that curves up to the front */
{const g=G(handle,0,-.02,37);g.rotation.x=Math.PI/2;g.add(ring(5.6,5.35,.12,LINE));g.add(ring(4.1,3.2,.25,METAL));g.add(cyl(3.2,.12,HOLE));for(const r of [3.1,2.8])g.add(ring(r,r-.12,.2,METAL));handle.add(wire([[-14.6,-.03,46.4],[0,-.03,46.4],[14.6,-.03,46.4]],.12,LINE));
 for(let i=-9;i<=9;i++){const p=[];for(let j=0;j<=16;j++){const u=j/16,x=i*2.8+(u-.5)*9,z=mix(47.5,61.5,u);if(((z-45)/17.5)**2+(x/14)**2<1)p.push([x,z])}
  if(p.length>2)handle.add(wire(p.map(([x,z])=>{let a=0,b=5,y=0;for(let s=0;s<30;s++){const m=(a+b)/2,r=at(m),c=(2*z-r[1]-r[3])/(r[1]-r[3]),w=Math.abs(c)<1?r[4]*(1-Math.abs(c)**r[5])**(1/r[5]):0;y=mix(r[2],r[0],Math.min(1,Math.max(0,(z-r[3])/(r[1]-r[3]))));w>0&&w>=Math.abs(x)?b=m:a=m}return [x,y-.05,z]}),.2,CAPS))}
 k.part('port14',g,{zoom:8,n:[0,-1,.3]})}
/* ---------- panel with the buttons ---------- its face runs through (z 49.8, y 105.4) and (31, 129.3) */
const FA=38.2*rad,FY=117.5,F=G(handle,0,FY,40.3);F.rotation.x=-FA;const fy=y=>(y-FY)/Math.cos(FA);
{const h=[[0,131.6],[8,131.5],[13.5,130.9],[17,128.6],[18.9,125],[19.8,119],[19.6,112.5],[18.3,107.5],[15.6,103],[11.5,100.3],[6,99.1]],o=smooth([...h,[0,98.8],...h.slice(1).reverse().map(([x,y])=>[-x,y])],5).map(([x,y])=>[x,fy(y)]).reverse(),c=fy(115),R=(z,g,l)=>o.map(([x,y])=>{const v=c+(y-c)*g,m=fy(l);return [x*g,v<m?m+(v-m)*.2:v,z]});F.add(skin([R(-4,1,101.5),R(-1.6,1,102.8),R(-.5,.988,103.6),R(0,.962,104.4)],BODY));
 const q=[];for(let i=0;i<64;i++){const a=i/64*2*Math.PI,s=Math.sin(a),C=Math.cos(a);q.push([Math.sign(s)*Math.abs(s)**.62*15.1,fy(118.3)+Math.sign(C)*Math.abs(C)**.66*(C>0?14.6:18),.02])}F.add(wire([...q,q[0]],.14,LINE))}
/* lights: system status on the left, three battery lights next to it */
{const g=G(F,-13.6,fy(127.4),0);g.add(rbox(2.6,1.6,.1,.78,LINE,0));put(g,k.screen(2.1*S,1.1*S,80,(c,w,h,s)=>OM4_UI.led(c,w,h,s)),0,0,.12);k.part('status',g,{zoom:5,n:[-.1,.6,1]});
 [-9.2,-4.9,-.8].forEach((x,i)=>{const g=G(F,x,fy(127.4),0);g.add(cyl(.85,.1,LINE,{seg:32}));put(g,k.screen(1.25*S,1.25*S,40,(c,w,h,s)=>OM4_UI.bat(c,w,h,s,i)),0,0,.12);k.part('battery',g,{zoom:5,n:[.05,.6,1]})})}
const btn=(id,x,y,ro,r)=>{const g=G(F,x,fy(y),0);g.add(ring(ro,r+.15,.7,BODY));g.add(ring(r+.2,r-.05,.45,LINE));const b=G(g,0,0,.1);b.add(cyl(r,1,ARM,{top:r-.25}));k.part(id,g,{zoom:6,press:1,n:[0,.6,1]});return b};
{const b=btn('shutter',10.5,123.7,4.4,3.4);put(b,ring(1.05,.85,.1,INK),0,0,1);
 const i=G(F,10.5,fy(123.7)+5.6,.02);i.add(k.frame(1.9*S,1.4*S,.08*S,.18*S,.25*S,INK));i.add(ring(.42,.26,.08,INK));put(i,box(.6,.25,.08,INK),0,.75,0);k.part('shutter',i,{zoom:6,n:[0,.6,1]})}
{const b=btn('m',7.6,111.6,4.4,3.5);put(b,k.text('M',{h:2.2*S,color:'#3a3b3b'}),0,0,1.02);const q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*.85+3.6,Math.sin(t)*.85+5,.03])}F.add(k.part('m',(()=>{const g=G(F,7.6,fy(111.6),0);g.add(wire(q,.13,INK));g.add(wire([[3.6,5.2,.03],[3.6,5.7,.03],[3.6,6.05,.03]],.13,INK));return g})(),{zoom:6,n:[0,.6,1]})||new T.Group)}
/* joystick with ridges in circles */
{const g=G(F,-5.6,fy(118.5),0);g.add(ring(9.6,8.3,.5,BODY));g.add(cyl(8.35,.1,DARK));const st=G(g,0,0,0);st.add(cyl(4.4,2,STICK));put(st,cyl(7.4,1.9,STICK,{top:7.1}),0,0,.7);[[6.9,2.6],[5.8,2.95],[4.7,3.25],[3.6,3.5],[2.5,3.65],[1.4,3.75]].forEach(([r,z],i)=>{put(st,cyl(r,z-(i?2.4:2.3),PAD,{top:r-.25}),0,0,i?2.4:2.3);put(st,ring(r-.25,r-.6,.08,CAPS),0,0,z)});k.part('joystick',g,{zoom:7,n:[0,.6,1]})}
/* zoom slider on the left, with T and W next to it */
{const g=onSide(handle,112.4,25.6,-1,-.3,38*rad);g.add(k.frame(10.4*S,23*S,.75*S,1.1*S,5.2*S,BODY));put(g,rbox(8.4,20.6,.12,4.2,LINE,0),0,0,.05);put(g,rbox(7.6,19.8,.3,3.8,CAPS,.05),0,0,.1);
 const b=G(g,0,0,.4);b.add(rbox(6,14.6,1.5,2.9,ARM,.4));for(const s of [-1,1])for(let i=0;i<4;i++)put(b,rbox(4.6,.4,.35,.2,CAPS,.05),0,s*(4.2+i*.75),1.5);
 k.part('slider',g,{zoom:7,n:[-1,0,0]})}
for(const [t,y,z] of [['T',123.5,28.6],['W',113.4,36.4]]){const g=onSide(handle,y,z,-1,.1,38*rad);g.add(k.text(t,{h:2.2*S,color:'#5b5b5a'}));k.part('slider',g,{zoom:7,n:[-1,0,0]})}
/* right side: USB-C port, and the USB-A port behind its cover */
{const g=onSide(handle,110.5,34.2,1,0,-38*rad);g.add(k.frame(5.4*S,11.2*S,.35*S,.75*S,2.6*S,BODY));put(g,k.frame(3.7*S,9.5*S,.3*S,.35*S,1.8*S,METAL),0,0,.05);put(g,rbox(3,8.8,.1,1.45,HOLE,0),0,0,.05);put(g,box(.7,6.2,.3,METAL),0,0,.1);k.part('usb',g,{zoom:7,n:[1,0,.2]})}
{const c=(o,m,h,w)=>{const v=[],ix=[],n=20,q=8;for(let i=0;i<=n;i++)for(let j=0;j<=q;j++){let z=1.3+(i/n-.5)*w,y=127.7+(j/q-.5)*h;const p=side(y,z,1,o).p;v.push(...p)}for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*(q+1)+j;ix.push(a,a+q+1,a+1,a+1,a+q+1,a+q+2)}return surfMesh(v,ix,m)};const g=G(handle);g.add(c(.03,LINE,9.6,22.6));g.add(c(.25,ARM,8.9,21.9));
 const u=onSide(handle,127.7,1.3,1,.3);u.rotateZ(Math.PI/2);u.add(wire([[0,-3,0],[0,2.3,0]],.17,INK));u.add(cyl(.62,.1,INK,{seg:20}));u.children[1].position.y=-3*S;const tri=plate([[-.6,0],[.6,0],[0,1.1]],.08,INK,0);tri.position.y=2.2*S;u.add(tri);u.add(wire([[0,-1.6,0],[1.3,-.5,0],[1.3,.5,0]],.15,INK));put(u,box(.8,.8,.1,INK),1.3,.8,0);u.add(wire([[0,-.8,0],[-1.3,.3,0],[-1.3,1.1,0]],.15,INK));put(u,cyl(.45,.1,INK,{seg:16}),-1.3,1.3,0);k.part('usba',g,{zoom:7,n:[1,0,0],at:[24*S,127.7*S,1.3*S]});k.part('usba',u,{zoom:7,n:[1,0,0]})}
/* small oval mark under the pan motor, on both sides */
for(const s of [-1,1]){const g=onSide(handle,131.2,-2.7,s,.02);g.add(rbox(2.1,3.1,.08,1,LINE,0));g.add(rbox(1.8,2.8,.12,.88,BODY,0));k.part('hinge',g,{zoom:9,n:[-1,0,0]})}
/* trigger on the back */
{const pz=x=>x,g=G(handle),OUT=[[90,-14.2],[93,-14.5],[97,-15.7],[101,-17.7],[104,-19.3],[106,-20.4]],INN=[[89,-9],[95,-11.5],[101,-15],[106.5,-18.5]];
 /* cushion: outer curve of the side view, corners rounded with radius r below and q above */
 const pad=(w,y0,y1,r,q,o,m)=>{const R=[];for(let i=0;i<=24;i++){const x=-w+2*w*i/24,a=Math.max(0,Math.abs(x)-(w-r)),b=Math.max(0,Math.abs(x)-(w-q)),lo=y0+r-Math.sqrt(Math.max(.01,r*r-a*a)),hi=y1-q+Math.sqrt(Math.max(.01,q*q-b*b)),p=[];for(let j=0;j<=12;j++){const y=mix(lo,hi,j/12);p.push([x,y,pz(lin(OUT,y)-o)])}for(let j=12;j>=0;j--){const y=mix(lo,hi,j/12);p.push([x,y,pz(lin(INN,y))])}R.push(p)}return skin(R,m)};
 g.add(pad(8,89.4,106.7,5,3,-1.2,LINE));g.add(pad(7.3,90.2,105.6,4.6,2.4,-.5,STICK));
 const c=[[0,92],[0,95],[0,98.5],[0,102]];for(let i=0;i<=10;i++){const y=92+i*.93;put(g,box(i?12:9.5,.45,.5,CAPS),0,y,pz(lin(OUT,y)-.1))}for(let i=-6;i<=6;i++)g.add(wire(c.slice(Math.abs(i)>4?1:0).map(([x,y])=>[i*.95,y,pz(lin(OUT,y)-.2)]),.14,CAPS));k.part('trigger',g,{zoom:7,n:[0,0,-1],press:1})}
/* ---------- gimbal ---------- d and y as in the folded side view */
const HX=33.5,HY=151.8,OPEN=120.6*rad,PHI=19*rad,NP=V(-.853,-.522,0).normalize(),TP=V(-.522,.853,0).normalize(),FC=V(-25,57.7,0),TL=13.5*rad,AX=V(-49.9,145.3,0),AP=V(Math.sin(TL),-Math.cos(TL),0);
const dd=p=>p;
/* side profile, from m = z0, w wide */
const slab=(p,w,z0,m,b=.4)=>{const o=dd(p),a=o.reduce((s,q,i)=>{const n=o[(i+1)%o.length];return s+q[0]*n[1]-n[0]*q[1]},0),g=plate(a<0?o.reverse():o,w,m,b);g.position.z=z0*S;const h=new T.Group;h.add(g);return h};
/* disc with a tongue: radius r, half width h of the tongue, length l towards +x, soft corners */
const tongue=(r,h,l,f=5)=>{const xf=Math.sqrt((r+f)**2-(h+f)**2),a=Math.atan2(h+f,xf),o=[];for(let i=0;i<=48;i++){const t=a+(2*Math.PI-2*a)*i/48;o.push([Math.cos(t)*r,Math.sin(t)*r])}const c=[];for(let i=1;i<=8;i++){const t=Math.PI-a+(a-Math.PI/2)*i/8;c.push([xf+Math.cos(t)*f,-(h+f)+Math.sin(t)*f])}o.push(...c,[l,-h],[l,h],...c.map(([x,y])=>[x,-y]).reverse());return o};
/* frame with y along the tilt axis upwards and x along the arm to the hinge */
const tiltFrame=p=>{const g=G(p,AX.x,AX.y,0);g.rotation.z=TL;return g},flat=(p,o,h,y,m,b)=>{const q=plate(o,h,m,b);q.rotation.x=-Math.PI/2;q.position.y=y*S;p.add(q);return q};
/* magnetic phone clamp: round disc with two bars and two hooked jaws. The ring holder: a flat disc with a tab at the top */
const clampPart=h=>{const c=G(h,0,0,.3),g=G(c);g.rotation.z=-Math.PI/2;
 g.add(cyl(18.9,1.2,ARM,{top:19.3}));put(g,cyl(19.9,2.4,ARM),0,0,1.1);put(g,cyl(19.9,.7,ARM,{top:19}),0,0,3.5);put(g,ring(19,18.7,.1,LINE),0,0,4.15);
 for(const s of [-1,1]){put(g,rbox(14.4,17.4,2.3,.4,ARM,.2),0,s*20.8,1.2);for(const x of [-6.4,6.4])put(g,box(.15,10,.1,LINE),x,s*24.5,3.5);
  const cz=8.5,cy=28,O=[],I=[];for(let i=0;i<=22;i++){const t=(166-i*7)*rad;O.push([cz+Math.cos(t)*7.3,cy+Math.sin(t)*7.3]);I.unshift([cz+Math.cos(t)*5,cy+Math.sin(t)*5])}
  const p=[...O,...I].map(([z,y])=>[z,s*y]);if(s>0)p.reverse();const q=plate(p,36,ARM,.5),w=new T.Group;q.rotation.y=-Math.PI/2;q.position.x=18*S;w.add(q);g.add(w);
  const J=[];for(let i=0;i<=16;i++){const t=(160-i*8)*rad;J.push([cz+Math.cos(t)*4.95,cy+Math.sin(t)*4.95])}const K=J.map(([z,y])=>[cz+(z-cz)*.9,cy+(y-cy)*.9]).reverse(),pd=[...J,...K].map(([z,y])=>[z,s*y]);if(s>0)pd.reverse();const q2=plate(pd,32,PAD,.1);q2.rotation.y=-Math.PI/2;q2.position.x=16*S;g.add(q2)}
 if(se){const t=k.text('OM',{h:5.4*S,color:'#6a6b6b'});t.rotation.z=Math.PI/2;put(g,t,0,0,4.22)}
 k.part('clamp',g,{zoom:14});k.extra('clamp',c);
 if(!se){const r=G(h,0,0,.3),q=G(r);q.add(cyl(22,.5,ARM,{top:22.4}));put(q,cyl(22.4,1.9,ARM),0,0,.4);put(q,ring(22.4,20.6,.35,CAPS),0,0,2.3);put(q,ring(20.4,18.6,.45,ARM),0,0,2.3);put(q,cyl(18.4,.3,BODY),0,0,2.3);put(q,ring(18.6,18.35,.35,LINE),0,0,2.3);const t=plate([[-7.8,17],[7.8,17],[7.6,20.6],[7,22.4],[5.6,22.9],[-5.6,22.9],[-7,22.4],[-7.6,20.6]],.8,ARM,.2);put(q,t,0,0,2.4);put(q,ring(1.9,1.2,.1,LINE),0,19.9,3.25);put(q,cyl(1.2,.06,HOLE),0,19.9,3.25);k.part('ring',q,{zoom:12});k.extra('ring',r)}
};
const gimbal=(p,fold)=>{const g=G(p);g.rotation.y=fold?-Math.PI/2:PHI;const open=fold?0:-OPEN,WH=17.5,WA=11.5,WU=12.5;
 /* pan motor housing. Its free end is round and leans outwards */
 {const m=G(g);put(m,up(20.4,.7,LINE),0,134.4,0);
  const ring=(y,e)=>{const o=[];for(let i=0;i<=28;i++){const t=(90+i*180/28)*rad;o.push([-10.6+Math.cos(t)*(e-10.6),y,-Math.sin(t)*WH])}for(const z of [1,.5,0,-.5,-1])o.push([20.8,y,z*WH]);return o},ed=(r,q)=>r.map(([x,y,z])=>[x+(x<0?q:-0),y,z-Math.sign(z)*q]);
  m.add(skinFlat([ed(ring(135.1,25.8),.7),ring(135.8,26),ring(149.4,29),ed(ring(150.1,29.2),.7)],BODY));
  /* floor and the two cheeks that hold the arm */
  m.add(slab([[20,150],[20,135.2],[22,135.2],[26,135.9],[30.6,137.5],[37,141.7],[33,145],[26,148]],2*WU+1,-WU-.5,ARM,.1));
  for(const s of [-1,1])m.add(slab([[8,150.1],[14.2,150.1],[15.5,150.6],[28.6,159.2],[30.2,160.1],[31.7,160.6],[33.5,160.8],[35.4,160.7],[38.4,159.7],[40.4,158.4],[42,156.6],[43.2,154.3],[43.8,151.7],[43.8,150.4],[43.2,147.6],[41.6,144.9],[39.4,142.8],[30.8,137.4],[27.5,135.9],[24,135.1],[8,135.1]],WH-WU-.2,s>0?WU+.2:-WH,BODY,.5));
  for(const s of [-1,1]){const q=G(m,-2.6,138.3,s*WH);if(s<0)q.rotation.y=Math.PI;q.add(rbox(2.1,3.1,.08,1,LINE,0));q.add(rbox(1.8,2.8,.12,.88,BODY,0))}
  k.part('pan',m,{zoom:12})}
 /* oval covers of the hinge */
 {const h=G(g);const O=[[29.4,158.1],[32.4,159.2],[35.6,159.2],[38.6,158],[40.9,155.7],[42.1,152.7],[42.1,149.4],[40.8,146.5],[38.5,144.2],[33.2,140.7],[30.2,139.5],[27,139.6],[24,140.8],[21.8,143.1],[20.5,146.1],[20.6,149.3],[21.8,152.3],[24.1,154.6]],C=[31.3,149.4],sc=f=>O.map(([x,y])=>[C[0]+(x-C[0])*f,C[1]+(y-C[1])*f]);
  for(const s of [-1,1]){h.add(slab(sc(1.03),.16,s>0?WH-.08:-WH-.08,LINE,0));h.add(slab(O,.5,s>0?WH-.1:-WH-.4,ARM,.15))}{for(const s of [-1,1]){const q=G(h,31.3,149.3,s*(WH+.4));if(s<0)q.rotation.y=Math.PI;q.rotation.z=(s>0?1:-1)*32*rad;q.add(k.frame(11.6*S,5.8*S,.06*S,.22*S,2.9*S,LINE))}}k.part('hinge',h,{zoom:9})}
 /* upper arm with the outer half of the tilt motor. Folded it lies on top */
 const A=G(g,HX,HY,0);A.rotation.z=open;const B=G(A,-HX,-HY,0);
 B.add(slab([[36.7,159.4],[37.8,156.4],[38.4,152.4],[37.4,148.8],[34.8,146.6],[31.4,146.3],[27.8,148.2],[21.8,149.6],[14.8,150.6],[-28.4,151],[-33.1,150.4],[-42,148.3],[-42,161.6],[-38,162.8],[-31,163.7],[13,163.8],[28.9,163.3],[33.5,161.5]],2*WU,-WU,ARM,.6));
 B.add(slab([[29,162.9],[24,164.2],[14.9,164.7],[-30.6,164.7],[-35.8,164.4],[-41.4,163.6],[-43,163.2],[-43,161],[29,161.5]],2*WA,-WA,BODY,.25));
 {const t=tiltFrame(B),m=G(t);flat(m,tongue(19.7,WU,14),12.6,.35,ARM,.6);flat(m,tongue(18.2,WA,14),.9,12.6,BODY,.4);put(m,up(18,.8,BODY,{top:14.5}),0,13.4,0);put(m,up(14.5,.6,BODY,{top:8}),0,14.2,0);put(m,up(8,.25,BODY,{top:.5}),0,14.8,0);k.part('tilt',m,{zoom:12});
  /* marker on the arm. Folded it goes into the hole in the pan motor */
  B.add(slab([[-19,151.4],[-22.2,151.4],[-21.6,148.3],[-20,147.7]],3,-1.5,ARM,.1))}
 /* roll arm: turns on the tilt motor */
 const E=G(B);if(!fold){const inv=new T.Quaternion().setFromEuler(new T.Euler(0,PHI,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).invert(),t=V(0,0,1).applyQuaternion(inv),fl=v=>v.clone().sub(AP.clone().multiplyScalar(v.dot(AP))).normalize(),u=fl(NP),w=fl(t),q=new T.Quaternion().setFromAxisAngle(AP,Math.atan2(u.clone().cross(w).dot(AP),u.dot(w)));
  E.quaternion.copy(q);const c=AX.clone().sub(AX.clone().applyQuaternion(q));E.position.set(c.x*S,c.y*S,c.z*S)}
 {const t=tiltFrame(E);put(t,up(18.9,.9,LINE),0,-.7,0);put(t,up(19.7,14.4,ARM),0,-15,0);put(t,up(19.1,.6,ARM,{top:19.7}),0,-15.6,0);k.part('tilt',t,{zoom:12});
  E.add(slab([[-39.4,132],[-38.8,129.8],[-33.2,103.1],[-31.9,99.1],[-29.4,93],[-24.3,84.4],[-24.6,82.5],[-15,58],[1,51.6],[2,52.5],[-9.6,71],[-11.1,73.4],[-12.2,77.5],[-13.3,83.8],[-18.2,92.7],[-22.3,100.3],[-23.9,105.2],[-27,119.6],[-29.4,132.5]],2*WA,-WA,ARM,.6));E.add(slab([[-27.4,148.6],[-30.4,148],[-31,150.6],[-27.8,151.2]],4,-2,ARM,.1));
  /* recessed panel on the outer side of the arm */
  E.add(slab([[-19.2,97.8],[-18.2,96.2],[-12.3,86],[-3.4,71.4],[-.6,66.8],[.9,62.5],[1.8,57],[1.9,54.4],[-9,71.8],[-10.7,75],[-12,81],[-13.8,86.4]],2*WA-2,-WA+1,BODY,.2))}
 /* roll motor. Its own frame: z along the roll axis to the phone, x along the arm */
 {const R=G(E,FC.x,FC.y,0);R.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(TP,NP.clone().cross(TP),NP));
  put(R,plate(tongue(19.6,WA,20),9,ARM,.6),0,0,-19.6);put(R,cyl(19.6,.5,LINE),0,0,-10.9);k.part('roll',R,{zoom:11,n:[.75,.35,.5]})}
 const H=G(E,FC.x,FC.y,0);if(fold)H.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(TP.clone().cross(NP),TP,NP));else H.quaternion.copy(new T.Quaternion().setFromEuler(new T.Euler(0,PHI,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).multiply(E.quaternion).invert());
 {const r=G(H);put(r,cyl(20.4,9,ARM,{top:20.9}),0,0,-10.6);put(r,cyl(20.9,.4,ARM,{top:20.4}),0,0,-1.6);k.part('roll',r,{zoom:11,n:[.75,.35,.5]})}
 {const f=G(H);put(f,cyl(16.9,1.2,ARM,{top:16.5}),0,0,-1.2);put(f,ring(17.9,17.75,.1,LINE),0,0,-1.2);
  /* plate that lines up the clamp, open to the top */
  const o=[];for(let i=0;i<=40;i++){const t=(119+i*302/40)*rad;o.push([Math.cos(t)*14.3,Math.sin(t)*14.3])}o.push([6.4,14.4],[5.6,16.2],[-5.6,16.2],[-6.4,14.4]);const sc=q=>o.map(([x,y])=>[x*q,y*q]);put(f,plate(sc(1.02),.06,LINE,0),0,0,0);put(f,plate(o,.5,BODY,.12),0,0,-.1);
  for(const a of [90,210,330]){const s=G(f,Math.cos(a*rad)*17.6,Math.sin(a*rad)*17.6,-1.2);s.add(cyl(1.5,.25,LINE,{seg:24}));s.add(cyl(1.3,.3,METAL,{seg:24}));s.add(put(s,cyl(.6,.05,DARK,{seg:6}),0,0,.3))}k.part('mount',f,{zoom:10})}
 {const w=G(H,0,-20.4,-6);w.rotation.x=Math.PI/2;w.add(cyl(3.7,1.6,ARM,{top:3.4}));put(w,ring(2.4,1.5,.15,METAL),0,0,1.6);put(w,cyl(1.5,.08,HOLE),0,0,1.6);k.part('counter',w,{zoom:7,n:[0,-1,.4]})}
 if(!fold)clampPart(H);return g};
{const u=G(root);gimbal(u,false);k.extra('folded',u,true);const f=G(root);gimbal(f,true);k.extra('folded',f)}
};
