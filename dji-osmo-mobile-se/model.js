/* DJI Osmo Mobile SE, 3D model. Scale: 0.04 units per mm. Overall size from the specifications in the manual (p. 17): unfolded 262.5 x 119.5 x 104 mm.
 Measured from the line drawings of the manual, read as vectors: front and right side p. 4 (the front drawing scales to exactly 262.5 x 119.5 mm), folded side view p. 5, left side p. 16, buttons p. 8.
 World frame in mm: x to the right, y up from the bottom of the handle, +z the button side, pan motor axis at x = z = 0.
 Gimbal frame: d from the pan axis to the hinge, y up, m across the arms. Turning it 21.8 degrees and opening the arm 121.5 degrees gives the front and side view of p. 4. */
const MOBILESE=k=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),LEAN=15.2*rad;
/* colors read from DJI's own product photo (see sources), a little darker because the stage adds light */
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
const root=G(k.scene,0,-131,0),handle=G(root),pz=x=>16.4-x;
/* ---------- handle ---------- rings: height and z of the front point, height and z of the rear point, half width, roundness */
const HR=[[0,43,0,21,13.6,2.3],[1.2,50,.6,20.4,14.4,2.3],[3.3,55.6,2,19.4,15,2.35],[5.6,59.6,4,18.4,15.5,2.4],[7.4,60.8,6,17.8,15.8,2.4],[14.1,60.3,8.3,17.2,16.1,2.4],[27.9,57.9,20.1,13.3,16.7,2.4],[37.6,55.9,30.4,10.2,16.95,2.4],[47.2,53.5,41.6,7.2,16.95,2.4],[59.7,49.8,52.8,4.6,16.6,2.4],[69,46.4,62,2.5,16,2.4],[76.4,43.2,73.8,0,15.9,2.4],[80.5,42.2,79.5,-1.1,16.4,2.4],[85.9,42.8,83,-4.9,17.6,2.45],[89.3,44.1,84.3,-9.4,18.6,2.5],[92.4,45.9,88,-10.6,19.6,2.55],[96,47.4,95,-15,21.3,2.6],[101.3,42.7,101.8,-19.6,22.5,2.6],[109.2,36,110,-21.4,23.1,2.6],[116.4,30.6,118,-23.2,23,2.55],[122.2,26.2,123,-23.2,21.7,2.5],[127,22.4,127.9,-23.2,20.3,2.45],[128,20.4,128.2,-22.6,19.8,2.4]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),N=HR.length-1,at=q=>{const i=Math.min(N-1,Math.max(0,Math.floor(q))),t=q-i;return HR[i].map((v,j)=>mix(v,HR[i+1][j],t))};
const pt=(r,t,o=0)=>{const [yf,zf,yb,zb,w,e]=r,c=pw(Math.cos(t),e),u=(c+1)/2;return [pw(Math.sin(t),e)*(w+o),mix(yb,yf,u),mix(zb-o,zf+o,u)]};
const sec=(r,o=0,n=72)=>Array.from({length:n},(_,i)=>pt(r,i/n*2*Math.PI,o));
const ringAt=(y,z)=>{let a=0,b=N;for(let i=0;i<40;i++){const m=(a+b)/2,r=at(m);mix(r[2],r[0],(z-r[3])/(r[1]-r[3]))<y?a=m:b=m}return at((a+b)/2)};
const sx=(y,z)=>{const [,zf,,zb,w,e]=ringAt(y,z),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)};
const side=(y,z,s,o=0)=>{const x=sx(y,z)+o,dz=(sx(y,z+.4)-sx(y,z-.4))/.8,dy=(sx(y+.4,z)-sx(y-.4,z))/.8;return {p:[s*x,y,z],n:V(s,-dy,-dz).normalize()}};
const onSide=(p,y,z,s,o,turn=0)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y)+turn);return g};
{const R=[];for(let q=0;q<N;q+=.25)R.push(sec(at(q)));R.push(sec(HR[N]));handle.add(skin(R,BODY))}
/* seam between the front and the rear shell, side view */
for(const s of [-1,1])handle.add(wire([[16.7,127.7],[16.7,117],[16.5,113.2],[15.6,109.9],[14,106.7],[11.9,104],[3.1,93.3],[-2.3,86.4]].map(([x,y])=>side(y,pz(x),s,.03).p),.15,LINE));
/* front seam of the bottom part */
for(const s of [-1,1])handle.add(wire([[.2,42.8],[3,42.2],[6.6,41]].map(([y,z])=>side(y,z,s,.03).p),.13,LINE));
/* rubber on the front of the handle */
{const g=G(handle),E=[[6.7,39.5],[7.2,38.2],[7.9,37],[8.8,36],[10,35.3],[11.3,34.8],[57.3,23],[78.4,16.6],[79.8,16.4],[82.5,16.6],[85,17.6],[86.2,18.5],[87.7,21.2],[91.8,27.4],[99,38.5]],lo=[[36,8.8],[39.5,6.7],[43.4,7.2],[46.7,7.7],[50.9,8.8],[53.1,9.8],[55.4,11.1],[57,12.2],[59.2,14.1],[62,14.6]],O=.22,ze=y=>lin(E,y);
 const zcut=r=>{const f=z=>z-ze(mix(r[2],r[0],(z-r[3])/(r[1]-r[3])));let a=r[3],b=r[1];if(f(b)<0)return b;for(let i=0;i<40;i++){const m=(a+b)/2;f(m)<0?a=m:b=m}return (a+b)/2},tcut=q=>{const r=at(q),e=r[5],c=Math.max(-1,Math.min(1,(2*zcut(r)-r[1]-r[3])/(r[1]-r[3])));return Math.acos(Math.sign(c)*Math.abs(c)**(e/2))};
 const P=(q,f)=>pt(at(q),f*tcut(q),O),qlo=f=>{let a=1.5,b=7;for(let i=0;i<40;i++){const m=(a+b)/2,p=P(m,f);p[1]<lin(lo,p[2])?a=m:b=m}return (a+b)/2},n=26,M=110,top=15.95;
 const v=[],ix=[];for(let j=-n;j<=n;j++){const f=Math.abs(j)/n,q0=qlo(f);for(let i=0;i<=M;i++){const [x,y,z]=P(mix(q0,top,i/M),f);v.push(Math.sign(j)*Math.abs(x),y,z)}}
 for(let j=0;j<2*n;j++)for(let i=0;i<M;i++){const a=j*(M+1)+i;ix.push(a,a+1,a+M+1,a+1,a+M+2,a+M+1)}g.add(surfMesh(v,ix,GRIP));
 for(const s of [-1,1]){const ed=[],bt=[];for(let i=0;i<=M;i+=2)ed.push(P(mix(qlo(1),top,i/M),1));for(let j=0;j<=n;j++)bt.push(P(qlo(j/n),j/n));for(const c of [ed,bt])g.add(wire(c.map(p=>[s*Math.abs(p[0]),p[1],p[2]]),.17,LINE))}
 k.part('grip',g,{zoom:12,n:[.5,0,1]})}
/* small opening at the back of the bottom, on the right side */
{const g=onSide(handle,3.8,pz(-5),1,.02,LEAN);g.add(rbox(3,3.9,.12,.7,LINE,0));g.add(rbox(2.4,3.3,.16,.6,HOLE,0))}
/* bottom: ribs and thread */
{const g=G(handle,0,-.02,33);g.rotation.x=Math.PI/2;g.add(ring(6,5.75,.12,LINE));g.add(ring(4.1,3.2,.25,METAL));g.add(cyl(3.2,.12,HOLE));for(const r of [3.1,2.8])g.add(ring(r,r-.12,.2,METAL));
 for(let i=-9;i<=9;i++){const p=[];for(let j=0;j<=16;j++){const u=j/16,x=i*2.8+(u-.5)*13,z=mix(23.5,57.5,u);const q=z-33,out=Math.abs(x)<12.6&&((z-41)/16)**2+(x/12.6)**2<1&&Math.hypot(x,q)>6.6;if(out)p.push([x,z])}
  if(p.length>2&&!p.some((a,j)=>j&&a[1]-p[j-1][1]>3))handle.add(wire(p.map(([x,z])=>{let a=0,b=5,y=0;for(let s=0;s<30;s++){const m=(a+b)/2,r=at(m),c=(2*z-r[1]-r[3])/(r[1]-r[3]),w=Math.abs(c)<1?r[4]*(1-Math.abs(c)**r[5])**(1/r[5]):0;y=mix(r[2],r[0],Math.min(1,Math.max(0,(z-r[3])/(r[1]-r[3]))));w>=Math.abs(x)?b=m:a=m}return [x,Math.min(y,z<43?0:y)-.05,z]}),.22,CAPS))}
 k.part('port14',g,{zoom:8,n:[0,-1,.3]})}
/* ---------- front plate with the buttons ---------- its face runs through (z 46.6, y 100.4) and (34.1, 116.4) */
const FA=38*rad,F=G(handle,0,116.4,34.1);F.rotation.x=-FA;const fy=y=>(y-116.4)/Math.cos(FA);
{const o=smooth([[0,127.1],[6,127],[11,126.7],[14.5,125.5],[16.5,122.5],[17.2,119],[17.4,113],[17.5,110.5],[16.8,107.8],[15,102.5],[14,100.6],[11,97.9],[7,96.2],[0,95.6],[-5,96.1],[-9,97.6],[-13.7,101.2],[-16.2,104.7],[-17.1,109],[-17.3,114],[-17,119.5],[-16,123],[-13.7,125.7],[-10.5,126.8],[-6,127]],5).map(([x,y])=>[x,fy(y)]).reverse(),c=fy(112),R=(z,g)=>o.map(([x,y])=>[x*g,c+(y-c)*g,z]);F.add(skin([R(-3.2,1),R(-.7,1),R(-.2,.988),R(0,.962)],BODY))}
{const g=G(F,0,fy(121.9),0);g.add(rbox(30.8,10.2,.35,5,BODY,.15));put(g,rbox(29,8.25,.3,4.05,FACE,.1),0,0,.1);put(g,k.screen(13.6*S,7*S,600,(c,w,h,s)=>OMSE_UI.panel(c,w,h,s)),-6.4,0,.42);k.part('panel',g,{zoom:7})}
{const g=G(F,10.45,fy(122.2),.35);g.add(cyl(3.3,.25,DARK));g.add(cyl(2.65,.7,DARK));g.add(ring(2.75,2.5,.75,STICK));put(g,k.text('M',{h:2*S,color:'#d8dbda'}),0,0,.75);k.part('m',g,{zoom:6,press:1})}
const btn=(id,x,y,ro,r)=>{const g=G(F,x,fy(y),0);g.add(ring(ro,r+.15,.8,BODY));g.add(ring(r+.2,r-.05,.5,LINE));const b=G(g,0,0,.1);b.add(cyl(r,1,ARM,{top:r-.25}));k.part(id,g,{zoom:6,press:1});return b};
{const b=btn('shutter',12.95,113.2,3.85,3.05);put(b,cyl(1.3,.08,DOT),0,0,1);put(b,ring(1.45,1.3,.1,LINE),0,0,1)}
{const b=btn('switch',9.9,102.8,4.6,3.85);for(const a of [0,Math.PI]){const q=[];for(let i=0;i<=8;i++){const t=a+(25+i*16)*rad;q.push([Math.cos(t)*2.1,Math.sin(t)*2.1,1.03])}b.add(wire(q,.17,INK));const h=plate([[-.6,0],[.6,0],[0,-.95]],.08,INK,.01);h.rotation.z=a+Math.PI;put(b,h,Math.cos(a+25*rad)*2.1,Math.sin(a+25*rad)*2.1,1)}}
{const g=G(F,-6.1,fy(108.6),0);g.add(ring(10.5,9.65,.9,BODY));g.add(ring(9.7,7.4,.55,BODY));g.add(cyl(7.45,.1,DARK));const st=G(g,0,0,0);st.add(cyl(3.6,3.4,STICK));put(st,cyl(5.6,2.4,STICK,{top:5.45}),0,0,2.2);put(st,cyl(3.5,.35,PAD),0,0,4.55);for(let i=-4;i<=4;i++){const l=2*Math.sqrt(Math.max(.1,11.5-i*i*.56));put(st,box(l,.18,.2,STICK),0,i*.75,4.88);put(st,box(.18,l,.2,STICK),i*.75,0,4.88)}
 for(let i=0;i<4;i++){const a=i*90*rad,q=[];for(let j=-4;j<=4;j++)q.push([Math.cos(a+j*5.5*rad)*4.5,Math.sin(a+j*5.5*rad)*4.5,4.65]);st.add(wire(q,.32,CAPS));put(st,cyl(.55,.18,CAPS,{seg:20}),Math.cos(a+45*rad)*4.5,Math.sin(a+45*rad)*4.5,4.6)}k.part('joystick',g,{zoom:7})}
/* zoom slider on the left, p. 16 and 8 */
{const g=onSide(handle,105.3,22.5,-1,-.35,42*rad);g.add(k.frame(9.2*S,22*S,.7*S,1*S,4.6*S,BODY));put(g,rbox(7.4,20.2,.12,3.7,LINE,0),0,0,.05);put(g,rbox(6.8,19.6,.3,3.4,CAPS,.05),0,0,.1);
 const b=G(g,0,0,.4);b.add(rbox(5.6,8.4,1.5,1.4,ARM,.4));for(let i=-1;i<=1;i++)put(b,rbox(4.2,.5,.35,.2,CAPS,.05),0,i*1.6,1.5);
 for(const s of [-1,1])put(g,box(1.9,.35,.06,DARK),0,s*7.1,.42);put(g,box(.35,1.9,.06,DARK),0,7.1,.42);k.part('slider',g,{zoom:7,n:[-1,0,0]})}
/* charging port and power mark on the right */
{const g=onSide(handle,101,pz(-8.4),1,0,-38*rad);g.add(k.frame(5.4*S,11.2*S,.35*S,.75*S,2.6*S,BODY));put(g,k.frame(3.7*S,9.5*S,.3*S,.35*S,1.8*S,METAL),0,0,.05);put(g,rbox(3,8.8,.1,1.45,HOLE,0),0,0,.05);put(g,box(.7,6.2,.3,METAL),0,0,.1);k.part('usb',g,{zoom:7,n:[1,0,.2]})}
{const g=onSide(handle,119.3,pz(-8.3),1,.05,-38*rad),q=[];for(let i=0;i<=16;i++){const t=(125+i*18.1)*rad;q.push([Math.cos(t)*1.35,Math.sin(t)*1.35,.05])}g.add(wire(q,.17,INK));g.add(wire([[0,.3,.05],[0,1,.05],[0,1.7,.05]],.17,INK));k.part('m',g,{zoom:6})}
/* trigger on the back */
{const g=G(handle),OUT=[[85.7,30.2],[89.2,30.6],[92.6,31.9],[97,34],[101.3,36.4],[103,37.4]],INN=[[84.5,24.5],[90,26],[97,30],[103,35]];
 /* cushion: outer curve of the side view, corners rounded with radius r below and q above */
 const pad=(w,y0,y1,r,q,o,m)=>{const R=[];for(let i=0;i<=24;i++){const x=-w+2*w*i/24,a=Math.max(0,Math.abs(x)-(w-r)),b=Math.max(0,Math.abs(x)-(w-q)),lo=y0+r-Math.sqrt(Math.max(.01,r*r-a*a)),hi=y1-q+Math.sqrt(Math.max(.01,q*q-b*b)),p=[];for(let j=0;j<=12;j++){const y=mix(lo,hi,j/12);p.push([x,y,pz(lin(OUT,y)+o)])}for(let j=12;j>=0;j--){const y=mix(lo,hi,j/12);p.push([x,y,pz(lin(INN,y))])}R.push(p)}return skin(R,m)};
 g.add(pad(8,84.9,102.9,5,3,-1.2,LINE));g.add(pad(7.3,85.7,101.6,4.6,2.4,0,STICK));
 const c=[[30.4,87.4],[30.7,89.2],[32,92.6],[34.2,97]];for(let i=0;i<=10;i++){const y=87.6+i*.93;put(g,box(i?12:9.5,.45,.5,CAPS),0,y,pz(lin(OUT,y)+.1))}for(let i=-6;i<=6;i++)g.add(wire(c.slice(Math.abs(i)>4?1:0).map(([x,y])=>[i*.95,y,pz(lin(OUT,y)+.2)]),.14,CAPS));k.part('trigger',g,{zoom:7,n:[0,0,-1],press:1})}
/* ---------- gimbal ---------- d = 16.4 - x of the folded side view on p. 5 */
const HX=31.1,HY=145.4,OPEN=121.5*rad,PHI=21.8*rad,NP=V(-.853,-.522,0).normalize(),TP=V(-.522,.853,0).normalize(),FC=V(-26,53.9,0),TL=12.7*rad,AX=V(-47.6,139.3,0),AP=V(Math.sin(TL),-Math.cos(TL),0);
const dd=p=>p.map(([x,y])=>[16.4-x,y]).reverse();
/* side profile, from m = z0, w wide */
const slab=(p,w,z0,m,b=.4)=>{const o=dd(p),a=o.reduce((s,q,i)=>{const n=o[(i+1)%o.length];return s+q[0]*n[1]-n[0]*q[1]},0),g=plate(a<0?o.reverse():o,w,m,b);g.position.z=z0*S;const h=new T.Group;h.add(g);return h};
/* disc with a tongue: radius r, half width h of the tongue, length l towards +x, soft corners */
const tongue=(r,h,l,f=5)=>{const xf=Math.sqrt((r+f)**2-(h+f)**2),a=Math.atan2(h+f,xf),o=[];for(let i=0;i<=48;i++){const t=a+(2*Math.PI-2*a)*i/48;o.push([Math.cos(t)*r,Math.sin(t)*r])}const c=[];for(let i=1;i<=8;i++){const t=Math.PI-a+(a-Math.PI/2)*i/8;c.push([xf+Math.cos(t)*f,-(h+f)+Math.sin(t)*f])}o.push(...c,[l,-h],[l,h],...c.map(([x,y])=>[x,-y]).reverse());return o};
/* frame with y along the tilt axis upwards and x along the arm to the hinge */
const tiltFrame=p=>{const g=G(p,AX.x,AX.y,0);g.rotation.z=TL;return g},flat=(p,o,h,y,m,b)=>{const q=plate(o,h,m,b);q.rotation.x=-Math.PI/2;q.position.y=y*S;p.add(q);return q};
const clampPart=h=>{const c=G(h,0,0,.4);const g=G(c);
 g.add(cyl(18.2,1.6,ARM,{top:18.4}));put(g,cyl(18.4,3.4,ARM),0,0,1.6);put(g,cyl(18.4,.9,ARM,{top:17.6}),0,0,5);put(g,ring(17.6,17.3,.1,LINE),0,0,5.9);
 for(const s of [-1,1]){const e=(p,hh,m,b)=>{const q=plate((s<0?p.map(([x,z])=>[-x,z]).reverse():p),hh,m,b),w=new T.Group;q.rotation.x=Math.PI/2;q.position.y=hh/2*S;w.add(q);return w};
  /* arm: flat bar that bends round the edge of the phone, wide jaw with round ends and a lip */
  g.add(e([[12,.6],[34,.6],[37.6,1.5],[39.4,3.6],[39.8,7],[39.8,11],[37,11],[36.9,7.4],[36.4,5.3],[34.8,4.2],[33,3.8],[12,3.8]],11.6,ARM,.3));put(g,box(.12,9.6,.12,LINE),s*24,0,3.85);
  const j=[[35.8,17.8],[38.4,17.8],[40,16.4],[40.6,11],[40.8,6.4],[41.6,5.4],[41.6,-5.4],[40.8,-6.4],[40.6,-11],[40,-16.4],[38.4,-17.8],[35.8,-17.8]];put(g,plate((s<0?j.map(([x,y])=>[-x,y]).reverse():j).slice().reverse(),7.6,ARM,.5),0,0,8.2);
  g.add(e([[35.9,6.6],[35.9,13.2],[36.8,13.2],[36.8,6.6]],31,PAD,.2));put(g,rbox(5,10,1.2,.8,PAD,.2),s*30.5,0,3.7)}
 {const q=G(g,38.4,13.2,15.85);const t=plate([[-.9,-.7],[.9,-.7],[0,.9]],.06,LINE,0);put(q,t,0,.9,0);put(q,rbox(1.8,1.3,.06,.3,LINE,0),0,-1.2,0)}
 k.part('clamp',g,{zoom:14});k.extra('clamp',c)};
const gimbal=(p,fold)=>{const g=G(p);g.rotation.y=fold?-Math.PI/2:PHI;const open=fold?0:-OPEN,WH=17,WA=11.5,WU=12.5;
 /* pan motor housing. Its free end is round and leans outwards */
 {const m=G(g);put(m,up(19.6,.7,LINE),0,128.1,0);
  const ring=(y,e)=>{const o=[];for(let i=0;i<=28;i++){const t=(90+i*180/28)*rad;o.push([-10.6+Math.cos(t)*(e-10.6),y,-Math.sin(t)*WH])}for(const z of [1,.5,0,-.5,-1])o.push([20.8,y,z*WH]);return o},ed=(r,q)=>r.map(([x,y,z])=>[x+(x<0?q:-0),y,z-Math.sign(z)*q]);
  m.add(skinFlat([ed(ring(128.8,24.7),.7),ring(129.5,24.85),ring(142.8,27.7),ed(ring(143.5,27.9),.7)],BODY));
  /* floor and the two cheeks that hold the arm */
  m.add(slab([[-4,143.4],[-4,128.8],[-5.4,128.8],[-8.8,129.3],[-12,130.8],[-18,134.7],[-14,138],[-7,141]],2*WU+1,-WU-.5,ARM,.1));
  for(const s of [-1,1])m.add(slab([[8,143.5],[4.1,143.5],[2.7,143.9],[-9.7,152.1],[-11.1,152.9],[-12.7,153.4],[-14.3,153.6],[-16,153.6],[-17.6,153.2],[-19.1,152.6],[-20.6,151.7],[-21.8,150.6],[-22.8,149.3],[-23.6,147.9],[-24.1,146.3],[-24.4,144.7],[-24.4,143.5],[-24.2,142],[-23.1,139.3],[-21.3,137],[-20.1,136.1],[-12,130.8],[-8.8,129.3],[-5.4,128.8],[8,128.8]],WH-WU-.2,s>0?WU+.2:-WH,BODY,.5));
  /* small oval mark on both sides */
  for(const s of [-1,1]){const q=G(m,-3.2,131.6,s*WH);if(s<0)q.rotation.y=Math.PI;q.add(rbox(2.1,3,.08,1,LINE,0));q.add(rbox(1.8,2.7,.12,.88,BODY,0))}
  k.part('pan',m,{zoom:12})}
 /* oval covers of the hinge */
 {const h=G(g);const O=[[-14.1,134.4],[-12.7,133.7],[-11.3,133.2],[-9.8,133.1],[-8.3,133.3],[-6.8,133.7],[-5.5,134.4],[-4.3,135.4],[-3.4,136.6],[-2.7,137.9],[-2.3,139.4],[-2.1,140.9],[-2.3,142.4],[-2.8,143.8],[-3.5,145.2],[-4.5,146.3],[-5.6,147.3],[-10.7,150.5],[-12,151.2],[-13.5,151.7],[-15,151.8],[-16.4,151.6],[-17.9,151.2],[-19.2,150.5],[-20.4,149.5],[-21.3,148.3],[-22,147],[-22.4,145.5],[-22.6,144],[-22.4,142.5],[-22,141.1],[-21.3,139.8],[-20.3,138.6],[-19.1,137.7]],C=[-12.4,142.4],sc=f=>O.map(([x,y])=>[C[0]+(x-C[0])*f,C[1]+(y-C[1])*f]);
  for(const s of [-1,1]){h.add(slab(sc(1.03),.16,s>0?WH-.08:-WH-.08,LINE,0));h.add(slab(O,.5,s>0?WH-.1:-WH-.4,ARM,.15))}k.part('hinge',h,{zoom:9})}
 /* upper arm with the outer half of the tilt motor. Folded it lies on top */
 const A=G(g,HX,HY,0);A.rotation.z=open;const B=G(A,-HX,-HY,0);
 B.add(slab([[-17.9,153],[-19,150],[-19.6,146],[-18.6,142.4],[-16,140.2],[-12.6,139.9],[-9,141.8],[-3,143],[4,144],[44.5,144],[49.2,143.5],[57,141.6],[57,154.7],[52.5,155.7],[47.4,156],[-10.1,155.7],[-14.7,154.6]],2*WU,-WU,ARM,.6));
 B.add(slab([[-9,155.6],[-6.1,156.7],[.8,157],[46.6,157.1],[54.1,156.5],[58,155.8],[58,154],[-9,154]],2*WA,-WA,BODY,.25));
 {const t=tiltFrame(B),m=G(t);flat(m,tongue(19.7,WU,20),12.3,.35,ARM,.6);flat(m,tongue(16.6,WA,20),1.2,12.6,BODY,.4);k.part('tilt',m,{zoom:12});
  /* two small tabs on the inner side */
  for(const [x,a] of [[37.6,3.6],[49,3]])B.add(slab([[x-a/2,144.4],[x+a/2,144.4],[x+a/2-.4,142.6],[x-a/2+1,142.2]],3,-1.5,ARM,.1))}
 /* roll arm: turns on the tilt motor */
 const E=G(B);if(!fold){const inv=new T.Quaternion().setFromEuler(new T.Euler(0,PHI,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).invert(),t=V(0,0,1).applyQuaternion(inv),fl=v=>v.clone().sub(AP.clone().multiplyScalar(v.dot(AP))).normalize(),u=fl(NP),w=fl(t),q=new T.Quaternion().setFromAxisAngle(AP,Math.atan2(u.clone().cross(w).dot(AP),u.dot(w)));
  E.quaternion.copy(q);const c=AX.clone().sub(AX.clone().applyQuaternion(q));E.position.set(c.x*S,c.y*S,c.z*S)}
 {const t=tiltFrame(E);put(t,up(18.9,.9,LINE),0,-.7,0);put(t,up(19.7,14,ARM),0,-14.6,0);put(t,up(19.1,.6,ARM,{top:19.7}),0,-15.2,0);k.part('tilt',t,{zoom:12});
  E.add(slab([[49,131],[46.2,128],[45.2,126.1],[39.9,100.6],[39.2,98.1],[37.9,94.8],[36.7,92.5],[34.4,88.8],[26,74.8],[31,66],[37.3,75],[38.9,77.5],[45.4,88.8],[47.1,92.1],[48.5,95.8],[49.1,98.4],[54.5,123.9],[56,130]],2*WA,-WA,ARM,.6));
  /* recessed panel on the outer side of the arm */
  E.add(slab([[54.4,122],[49.2,98.4],[48.6,95.8],[47.2,92.1],[45.5,88.8],[45.1,89],[46.8,92.3],[48.1,95.9],[48.8,98.5],[54,122]],2*WA-4,-WA+2,BODY,.05))}
 /* roll motor. Its own frame: z along the roll axis to the phone, x along the arm */
 {const R=G(E,FC.x,FC.y,0);R.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(TP,NP.clone().cross(TP),NP));
  put(R,plate(tongue(18.5,WA,20),8.2,ARM,.6),0,0,-20.5);put(R,cyl(19.1,.5,LINE),0,0,-12.5);k.part('roll',R,{zoom:11})}
 const H=G(E,FC.x,FC.y,0);if(fold)H.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(TP.clone().cross(NP),TP,NP));else H.quaternion.copy(new T.Quaternion().setFromEuler(new T.Euler(0,PHI,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),open)).multiply(E.quaternion).invert());
 {const r=G(H);put(r,cyl(19.95,9.5,ARM),0,0,-12.2);put(r,cyl(19.6,.3,LINE),0,0,-2.8);put(r,cyl(19.95,1,ARM),0,0,-2.6);put(r,cyl(19.95,.4,ARM,{top:19.5}),0,0,-1.6);k.part('roll',r,{zoom:11})}
 {const f=G(H);put(f,cyl(16.9,1.2,ARM,{top:16.5}),0,0,-1.2);put(f,ring(17.9,17.75,.1,LINE),0,0,-1.2);
  /* plate that lines up the clamp, open to the top */
  const o=[];for(let i=0;i<=40;i++){const t=(119+i*302/40)*rad;o.push([Math.cos(t)*14.3,Math.sin(t)*14.3])}o.push([6.4,14.4],[5.6,16.2],[-5.6,16.2],[-6.4,14.4]);const sc=q=>o.map(([x,y])=>[x*q,y*q]);put(f,plate(sc(1.02),.06,LINE,0),0,0,0);put(f,plate(o,.5,BODY,.12),0,0,-.1);
  for(const a of [90,210,330]){const s=G(f,Math.cos(a*rad)*17.6,Math.sin(a*rad)*17.6,-1.2);s.add(cyl(1.5,.25,LINE,{seg:24}));s.add(cyl(1.3,.3,METAL,{seg:24}));s.add(put(s,cyl(.6,.05,DARK,{seg:6}),0,0,.3))}k.part('mount',f,{zoom:10})}
 {const w=G(H,0,-19.6,-7.4);w.rotation.x=Math.PI/2;w.add(rbox(6.8,5.6,1.8,1.4,ARM,.3));put(w,ring(2.1,1.5,.1,LINE),0,0,1.8);put(w,cyl(1.5,.08,HOLE),0,0,1.8);k.part('counter',w,{zoom:7,n:[0,-1,.4]})}
 if(!fold)clampPart(H);return g};
{const u=G(root);gimbal(u,false);k.extra('folded',u,true);const f=G(root);gimbal(f,true);k.extra('folded',f)}
};
