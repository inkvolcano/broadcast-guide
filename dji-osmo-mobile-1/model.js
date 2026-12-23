/* DJI Osmo Mobile (2016), 3D model. Scale: 0.04 units per mm.
 Measured from line drawings read as vectors: front view on p. 7 of the manual, 1.97 mm per point; back of the handle on p. 14 of the Osmo+ manual, which has the same handle. Depth: calculated from the two angled drawings on p. 4, which are isometric (45 degrees to the side, 35.3 degrees from above), 0.6585 points per mm.
 This gives a handle of 161 x 48 x 61 mm. The manual says 161.5 x 48.2 x 61.8 mm (p. 20).
 Frame: x to the right, y up from the top of the button panel, +z the button side, pan axis at x = z = 0 */
/* ---------- the Osmo handle ---------- C: colors. Used for the Osmo Mobile and the Osmo */
const handleOsmo=(k,root,C)=>{const {S,G,put,rbox,box,cyl,ring,wire,plate,skin,skinFlat,surfMesh,up,upRing,smooth,mix,lin,V,rad,T}=C,{BODY,GRIP,LINE,DARK,ARM,CAPS,STICK,PAD,HOLE,METAL,INK}=C.m,h=G(root);
/* height, front z, back z, half width, roundness */
const HR=[[-148.2,29.4,-9.4,15.5,2.4],[-147.8,30,-9.9,15.9,2.45],[-146,30.4,-10,16.1,2.5],[-136,31.2,-9.4,17,2.5],[-120,32.6,-10.4,17.7,2.5],[-97,33.6,-10.6,18,2.5],[-78,32.2,-9.2,17.8,2.5],[-60,29.6,-8.6,16.8,2.5],[-50,28.6,-8.7,16.2,2.5],[-43,29,-9.6,16.1,2.5],[-36,30,-11.4,16.8,2.5],[-28,30,-14.8,18.9,2.6],[-20,28.6,-18.6,21.2,2.7],[-14,27,-21.2,22.7,2.8],[-8.5,25.4,-23,24,2.9],[-3.4,22.8,-22.4,22.6,2.8],[-.6,21.6,-21.6,21.7,2.7],[0,21.2,-21,21.1,2.7]];
const pw=(c,n)=>Math.sign(c)*Math.abs(c)**(2/n),N=HR.length-1,at=y=>{let i=0;while(i<N-1&&HR[i+1][0]<y)i++;const t=Math.min(1,Math.max(0,(y-HR[i][0])/(HR[i+1][0]-HR[i][0])));return HR[i].map((v,j)=>mix(v,HR[i+1][j],t))};
const pt=(r,t,o=0)=>{const [y,zf,zb,w,e]=r,c=pw(Math.cos(t),e);return [pw(Math.sin(t),e)*(w+o),y,mix(zb-o,zf+o,(c+1)/2)]};
const sx=(y,z)=>{const [,zf,zb,w,e]=at(y),c=Math.max(-1,Math.min(1,(2*z-zf-zb)/(zf-zb)));return w*Math.max(0,1-Math.abs(c)**e)**(1/e)};
const back=(x,y,o=0)=>{const r=at(y);return mix(r[2],r[1],.5)-(r[1]-r[2])/2*Math.max(0,1-(Math.abs(x)/r[3])**r[4])**(1/r[4])-o};
const side=(y,z,s,o=0)=>{const x=sx(y,z)+o,dz=(sx(y,z+.4)-sx(y,z-.4))/.8,dy=(sx(y+.4,z)-sx(y-.4,z))/.8;return {p:[s*x,y,z],n:V(s,-dy,-dz).normalize()}};
const onSide=(p,y,z,s,o,turn=0)=>{const q=side(y,z,s,o),g=G(p,...q.p);g.quaternion.setFromUnitVectors(V(0,0,1),q.n);const u=V(0,1,0).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y)+turn);return g};
/* hollow for the rosette mount on the left side */
const dent=p=>{const d=Math.hypot(p[1]+23,p[2]-4);if(p[0]>0||d>12.9)return p;return [Math.max(p[0],-16.8-Math.max(0,d-11.9)*8),p[1],p[2]]};
{const ys=[];for(let y=-148.2;y<0;y+=y>-37&&y<-9.4?.5:1.5)ys.push(y);ys.push(0);h.add(skin(ys.map(y=>{const r=at(y);return Array.from({length:240},(_,i)=>dent(pt(r,i/240*2*Math.PI)))}),BODY))}
/* patch on the back: rows from y0 to y1, x from f(y)[0] to f(y)[1], o mm above the surface */
const patch=(y0,y1,f,o,m)=>{const v=[],ix=[],n=16,q=14;for(let i=0;i<=n;i++){const y=mix(y0,y1,i/n),[a,b]=f(y,i/n);for(let j=0;j<=q;j++){const x=mix(a,b,j/q);v.push(x,y,back(x,y,o))}}for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*(q+1)+j;ix.push(a,a+1,a+q+1,a+1,a+q+2,a+q+1)}return surfMesh(v,ix,m)};
/* grip on the front. Its seam runs down both sides */
{const g=G(h),O=.25,GE=[[-134.6,5],[-131,1.6],[-119,-.4],[-90,2.2],[-61,5.2],[-48,8.6],[-44,11.4]],GT=[[8,-46],[11.5,-43],[20,-37],[28,-31]],GB=[[5,-134.6],[11,-136.8],[31,-138]],n=26,M=80,v=[],ix=[];
 const T0=y=>{const r=at(y),c=Math.max(-1,Math.min(1,(2*lin(GE,y)-r[1]-r[2])/(r[1]-r[2])));return Math.acos(Math.sign(c)*Math.abs(c)**(r[4]/2))};
 const P=(q,f)=>{const s=Math.sign(f)||1;let y=mix(-138,-31,q),p;for(let i=0;i<5;i++){p=pt(at(y),Math.abs(f)*T0(Math.max(-134.6,Math.min(-44,y))),O);y=mix(lin(GB,p[2]),lin(GT,p[2]),q)}p=pt(at(y),Math.abs(f)*T0(Math.max(-134.6,Math.min(-44,y))),O);return [s*Math.abs(p[0]),p[1],p[2]]};
 for(let j=-n;j<=n;j++)for(let i=0;i<=M;i++)v.push(...P(i/M,j/n));for(let j=0;j<2*n;j++)for(let i=0;i<M;i++){const a=j*(M+1)+i;ix.push(a,a+1,a+M+1,a+1,a+M+2,a+M+1)}g.add(surfMesh(v,ix,GRIP));
 for(const s of [-1,1])g.add(wire(Array.from({length:41},(_,i)=>P(i/40,s)),.17,LINE));g.add(wire(Array.from({length:49},(_,j)=>P(0,j/24-1)),.17,LINE));k.part('grip',g,{zoom:13,n:[0,0,1]})}
/* band around the top: two grooves at the back that become one on the sides */
for(const [y0,a] of [[-8.7,70],[-11.2,70]]){const q=[];for(let i=0;i<=60;i++){const t=(a+i*(360-2*a)/60)*rad;q.push(pt(at(y0),t,.02))}h.add(wire(q,.17,LINE))}
for(const s of [-1,1])h.add(wire([[-10,3],[-10.2,12],[-11.4,17],[-14.6,20.4],[-24,24.6]].map(([y,z])=>side(y,z,s,.02).p),.17,LINE));
/* name on the right side of the band */
{const g=onSide(h,-4.9,8.6,1,.05);g.add(k.text('OSMO',{h:3.3*S,color:C.name||'#5b5b5a'}));k.part('grip',g,{zoom:13,n:[0,0,1]})}
/* ---------- panel ---------- its face runs through (y -12.3, z 27.3) and (-27.4, 33.1) */
const FA=21*rad,FY=-19,F=G(h,0,FY,29.9);F.rotation.x=-FA;const fy=y=>(y-FY)/Math.cos(FA);
{const half=[[21,-.4],[20.6,-3],[19.4,-7.5],[17.6,-14],[15.4,-21],[13,-27.4],[10,-31.6],[6,-34.6],[2.5,-35.9]],q=[[0,-.2],[8,-.2],[16,-.2],...half,[0,-36.1],...half.slice().reverse().map(([x,y])=>[-x,y]),[-16,-.2],[-8,-.2]],o=smooth(q,5).map(([x,y])=>[x,fy(y)]).reverse(),c=fy(-15),R=(z,g,d=0)=>o.map(([x,y])=>[x*g,y>fy(-2)?y:c+(y-c)*g-d*Math.max(0,(fy(-20)-y)/16),z]);
 F.add(skin([R(-8.5,1.02,5.4),R(-5.4,1.06,5),R(-3,1.08,2.6),R(-1.1,1.05,.6),R(-.35,1.015)],BODY));F.add(skin([R(-1.4,.985),R(0,.985)],BODY));F.add(wire([...R(-.12,1),R(-.12,1)[0]],.17,LINE));
 const inner=R(.02,.91);F.add(wire([...inner,inner[0]],.1,LINE))}
/* two status lights in the edge of the panel */
for(const [id,s,f] of [['camled',-1,'cam'],['status',1,'sys']]){const g=G(F,s*17.3,fy(-5.8),0);g.rotation.z=s*-15*rad;g.add(rbox(2.5,4,.14,1,LINE,0));put(g,k.screen(1.9*S,3.3*S,70,(c,w,hh,st)=>C.led(c,w,hh,st,f)),0,0,.17);k.part(id,g,{zoom:5,n:[s*.1,.2,1]})}
/* joystick with a grid of ridges */
{const g=G(F,-4.3,fy(-12.3),0);g.add(ring(7.7,7.2,.3,LINE));g.add(cyl(7.2,.1,DARK));const b=G(g);b.add(cyl(3.6,1.5,STICK));put(b,cyl(7,1.5,PAD,{top:6.5}),0,0,.7);for(let i=-3;i<=3;i++){const l=2*Math.sqrt(Math.max(0,42-(i*1.75)**2));put(b,box(l,.22,.12,LINE),0,i*1.75,2.15);put(b,box(.22,l,.12,LINE),i*1.75,0,2.15)}k.part('joystick',g,{zoom:7,n:[0,.2,1]})}
{const g=G(F,0,fy(-27.4),0);g.add(ring(5.1,4.6,.35,BODY));g.add(cyl(4.6,.1,LINE));put(g,cyl(4.4,1,ARM,{top:4.1}),0,0,.1);k.part('shutter',g,{zoom:6,press:1,n:[0,.2,1]})}
{const g=G(F,8.9,fy(-18.9),0);g.add(ring(3.5,3,.5,BODY));g.add(cyl(3,.1,LINE));put(g,cyl(2.85,1.1,ARM,{top:2.6}),0,0,.1);put(g,cyl(.85,.25,C.m.REC||INK),0,0,1.2);k.part('record',g,{zoom:6,press:1,n:[0,.2,1]})}
/* power switch on the right side, with an arrow for pulling it down */
{const g=onSide(h,-21.4,20.2,1,-.1,-19*rad);g.add(k.frame(6.4*S,17*S,.7*S,.8*S,2.7*S,BODY));put(g,rbox(4.8,15.4,.12,2.1,HOLE,0),0,0,.05);const b=G(g,0,2,.1);b.add(rbox(4.2,9.4,1.2,1.4,ARM,.35));put(b,rbox(4,2.6,1.1,.6,ARM,.35),0,0,1.1);for(const y of [-3.4,3.4])put(b,box(3,.25,.1,LINE),0,y,1.2);k.part('power',g,{zoom:7,n:[1,0,.2]});
 const a=onSide(h,-15.6,25.4,1,.12,-19*rad);a.add(wire([[0,1.4,0],[0,-3.4,0]],.14,INK));a.add(wire([[-.9,-2.2,0],[0,-3.5,0],[.9,-2.2,0]],.14,INK));put(a,cyl(.6,.08,INK),0,3,0);k.part('power',a,{zoom:7,n:[1,0,.2]})}
/* rosette mount on the left side */
{const g=G(h,-15.4,-23,4);g.rotation.y=-Math.PI/2;g.add(cyl(13.6,2.2,BODY,{top:12.2}));put(g,cyl(11.9,2.2,BODY,{top:11.4}),0,0,2.2);put(g,cyl(10.6,.6,LINE),0,0,4.3);put(g,ring(10.4,7.8,.7,METAL),0,0,4.5);
 for(let i=0;i<36;i++){const t=i*10*rad,q=G(g,0,0,5.15);q.rotation.z=t;put(q,box(2.5,.75,.65,METAL),9.1,0,0)}put(g,cyl(7.6,.5,METAL),0,0,4.5);put(g,ring(3.4,2.5,.35,METAL),0,0,4.9);put(g,cyl(2.5,.12,HOLE),0,0,4.95);k.part('rosette',g,{zoom:8,n:[-1,0,-.1]})}
/* socket at the back, with a rim above it */
{const g=G(h,0,-9.3,back(0,-9.3)+.2);g.rotation.y=Math.PI;put(g,cyl(3.7,1,BODY,{top:3.5}),0,0,-.2);put(g,ring(2.7,1.95,1.2,ARM),0,0,-.2);put(g,cyl(1.95,.1,HOLE),0,0,.85);k.part('port35',g,{zoom:6,n:[0,0,-1]})}
/* air slots left and right of the trigger */
for(const s of [-1,1]){const g=G(h),f=e=>y=>[9.5+e+(y<-15?(-15-y)*.8:0),lin([[-16,17.4],[-15,18.9],[-13.9,19.7],[-12.9,20]],y)-e].map(x=>s*x);g.add(patch(-12.9,-16,f(0),.05,LINE));g.add(patch(-13.3,-15.6,f(.5),.1,HOLE));k.part('vent',g,{zoom:7,n:[0,0,-1],at:[s*14*S,-14.4*S,back(14,-14.4)*S]})}
/* trigger in a hollow. Outlines from the back view, half width by height */
{const g=G(h),shape=(o,m,f)=>{const v=[],ix=[],n=30,q=12;for(let i=0;i<=n;i++){const y=mix(o[0][0],o.at(-1)[0],i/n),w=lin(o.map(([a,b])=>[-a,b]),-y);for(let j=0;j<=q;j++){const x=(j/q*2-1)*w;v.push(x,y,f(x,y,Math.abs(j/q*2-1)))}}for(let i=0;i<n;i++)for(let j=0;j<q;j++){const a=i*(q+1)+j;ix.push(a,a+1,a+q+1,a+1,a+q+2,a+q+1)}return surfMesh(v,ix,m)};
 const zt=y=>lin([[-36,-18.6],[-30,-19.6],[-24,-20.9],[-13,-22.4]],y);
 g.add(shape([[-11.4,8.2],[-19,8.9],[-27,9.9],[-31,9.2],[-34,7],[-36,4],[-37,.4]],LINE,(x,y)=>back(x,y,.08)));
 const box2=(o,m,z,d)=>{const L=o.map(([y,w])=>[w,y]),q=[...L,...L.slice().reverse().map(([x,y])=>[-x,y])],R=(f,e)=>q.map(([x,y])=>[x*f,-23+(y+23)*f,zt(y)+e]);const s=skin([R(1,d),R(1,z+.9),R(.965,z+.25),R(.93,z)].map(r=>r.slice().reverse()),m,false);g.add(s);const v=[],ix=[],Q=R(.93,z),c=[0,-23,zt(-23)+z-.35];v.push(...c);Q.forEach(p=>v.push(...p));for(let i=1;i<=Q.length;i++)ix.push(0,i%Q.length+1,i);g.add(surfMesh(v,ix,m))};
 box2([[-12.9,5.6],[-13.4,7],[-15,7.3],[-24,7.9],[-28,7.4],[-31,5.4],[-33.2,2],[-33.5,0]],ARM,0,10);
 for(let i=0;i<11;i++){const y=-19.6-i*1.05,w=lin([[-31,1.6],[-28,4.6],[-24,5.7],[-19,5.8]],y);put(g,box(2*w,.5,.5,CAPS),0,y,zt(y)-.45)}
 k.part('trigger',g,{zoom:7,press:1,n:[0,-.1,-1],at:[0,-24*S,-22*S]})}
/* lanyard hole: two windows in the bottom cap, at the back */
for(const s of [-1,1]){const g=G(h),A=(w,hh,o,m)=>g.add(patch(-137.6+hh,-137.6-hh,(y,t)=>{const u=w*Math.max(.05,1-Math.abs(2*t-1)**6)**(1/4);return [s*6-u,s*6+u]},o,m));A(4.3,4.3,.05,LINE);A(3.8,3.8,.1,HOLE);k.part('lanyard',g,{zoom:7,n:[0,0,-1],at:[s*6*S,-137.6*S,-10*S]})}
/* battery cover */
{const g=G(h),q=[];for(let i=0;i<=90;i++)q.push(pt(at(-146),i/90*2*Math.PI,.02));g.add(wire(q,.15,LINE));const b=G(g,0,-148.2,10.2);b.rotation.x=Math.PI/2;const o=[];for(let i=0;i<60;i++){const t=i/60*2*Math.PI,c=Math.cos(t),d=Math.sin(t);o.push([Math.sign(c)*Math.abs(c)**.84*13.2,Math.sign(d)*Math.abs(d)**.84*17.2])}b.add(plate(o,.5,BODY,.2));
 for(const [x,z] of [[-9.2,-12],[9.2,-12],[-9.2,12],[9.2,12]])put(b,cyl(1.1,.9,PAD),x,z,.3);
 k.part('battery',g,{zoom:8,n:[0,-1,.2],at:[0,-148.6*S,10*S]})}
return {h,F,onSide,back,fy,at,pt,side}};
const MOBILE1=k=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z);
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
const root=G(k.scene,0,8,0);
handleOsmo(k,root,{S,G,put,rbox,box,cyl,ring,wire,plate,skin,skinFlat,surfMesh,up,upRing,smooth,mix,lin,V,rad,T,led:(c,w,h,s,f)=>OM1_UI.led(c,w,h,s,f),m:{BODY,GRIP,LINE,DARK,ARM,CAPS,STICK,PAD,HOLE,METAL,INK}});
/* ---------- gimbal ---------- */
const RY=91.4;
/* ring under the pan motor */
{const c=G(root);put(c,up(17.6,1.2,LINE),0,-.2,0);put(c,up(20.3,1.6,BODY,{top:20.3}),0,.8,0);put(c,upRing(20.35,19,.15,LINE),0,2.4,0);put(c,up(20.3,9.6,BODY),0,2.5,0);put(c,up(20.3,1,BODY,{top:19.4}),0,12.1,0);k.part('pan',c,{zoom:12,n:[0,.3,1]});
 const m=G(root);put(m,up(17.6,2.6,BODY),0,13.1,0);put(m,up(17.2,.5,LINE),0,15.6,0);put(m,up(17.8,12.8,BODY),0,16,0);put(m,up(17.6,.3,LINE),0,28.8,0);put(m,up(17.8,1.4,BODY),0,29.1,0);put(m,up(17.8,.6,BODY,{top:17}),0,30.5,0);k.part('pan',m,{zoom:12,n:[0,.3,1]})}
/* pan arm: outer and inner contour as height and depth, half width by height */
{const A=G(root),sm=p=>smooth(p.map(q=>[q[0],q[1],0]),8,false),B0=sm([[16.6,-10],[18.4,-19],[23,-32],[29,-45],[34,-52.6],[41,-57.6],[52,-59.8],[64,-61.4],[76,-62.8],[88,-63.4]]),B1=sm([[30.4,-10],[31.6,-20],[34.4,-32],[38.4,-42],[43,-48.4],[50,-51.6],[60,-53],[70,-54.2],[80,-55],[88,-55]]);
 const half=y=>lin([[21,12.4],[23.6,9.4],[26,8.7],[36,7.8],[48,7.5],[60,7.7],[68,9.6],[74,13]],y),M=64,len=p=>{const l=[0];for(let i=1;i<p.length;i++)l.push(l[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return l},on=(p,t)=>{const l=len(p),d=t*l.at(-1);let i=0;while(i<p.length-2&&l[i+1]<d)i++;const f=(d-l[i])/(l[i+1]-l[i]);return [mix(p[i][0],p[i+1][0],f),mix(p[i][1],p[i+1][1],f)]},R=[];
 for(let i=0;i<=M;i++){const a=on(B0,i/M),b=on(B1,i/M),w=half((a[0]+b[0])/2),e=1.4,l=Math.hypot(b[0]-a[0],b[1]-a[1]);R.push([[-w+e,0],[w-e,0],[w,e/l],[w,1-.8/l],[w-.8,1],[-w+.8,1],[-w,1-.8/l],[-w,e/l]].map(([x,f])=>[x,mix(a[0],b[0],f),mix(a[1],b[1],f)]))}
 A.add(skinFlat(R,BODY));
 /* panel line below the motor */
 for(const y of [54,66])A.add(wire([-7,-3,0,3,7].map(x=>[x*(y>60?1.2:1),y+(y>60?0:Math.abs(x)*.12),y>60?-61.7:-60.25]),.15,LINE));
 k.part('panarm',A,{zoom:14,n:[.4,0,-1]})}
/* roll motor: axis along z */
{const o=G(root,0,RY,-50);o.rotation.y=Math.PI;o.add(cyl(18,11.6,BODY));put(o,cyl(18,2.2,BODY,{top:16}),0,0,11.6);put(o,ring(12,11.6,.06,LINE),0,0,13.8);put(o,cyl(11.5,.35,ARM,{top:11}),0,0,13.75);k.part('roll',o,{zoom:13,n:[-.5,.2,-1]});
 const i=G(root,0,RY,0);put(i,cyl(17.7,.6,LINE),0,0,-50.5);put(i,cyl(18,12.8,ARM),0,0,-50);put(i,cyl(18,1.5,ARM,{top:17}),0,0,-37.2);put(i,ring(15.4,15,.06,LINE),0,0,-35.7);k.part('roll',i,{zoom:13,n:[-.5,.2,-1]})}
/* sleeve on the roll motor, and the adjustable arm that slides in it. Seen from above */
{const g=G(root),b=(x0,x1,y0,y1,z0,z1,m)=>put(g,k.box((x1-x0)*S,(y1-y0)*S,(z1-z0)*S,m),(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
 b(11.6,33.6,99.4,102,-47.6,-39.6,ARM);b(11.6,33.6,80.8,83.4,-47.6,-39.6,ARM);b(11.6,33.6,80.8,102,-47.6,-45.4,ARM);b(11.6,16,80.8,102,-47.6,-39.6,ARM);k.part('arm',g,{zoom:12,n:[.5,.3,1]});
 const arc=(cx,cz,r,a0,a1,n=10)=>Array.from({length:n+1},(_,i)=>{const t=(a0+(a1-a0)*i/n)*rad;return [cx+Math.cos(t)*r,cz+Math.sin(t)*r]});
 const o=[[16.4,-45],[50,-46.6],...arc(53,-35,12.4,-88,-8),[67,-24],[68.6,-14],[70,-4],[70.2,6],[61.4,6],[60.2,-6],[59.4,-18],[58.8,-30],...arc(53,-33,5.6,0,-90,8),[16.4,-39.8]],q=plate(o.map(([x,z])=>[x,-z]).reverse(),18.6,BODY,1.2),a=G(root);q.rotation.x=-Math.PI/2;q.position.y=82.1*S;a.add(q);
 /* plate with the name, on the outside */
 {const n=G(a,68.3,RY,-17.4);n.rotation.y=81*rad;n.add(rbox(6.4,18.4,.35,.4,ARM,.1));const t=k.text('OSMO',{h:3*S,color:'#5b5b5a'});t.rotation.z=-Math.PI/2;put(n,t,0,0,.4)}
 k.part('arm',a,{zoom:12,n:[1,.3,.4]});
 const n=G(root,38.6,RY,-41);n.add(cyl(8.9,1,STICK));put(n,cyl(8.9,5.2,STICK),0,0,.6);for(let i=0;i<28;i++){const t=i/28*2*Math.PI,q=G(n,0,0,0);q.rotation.z=t;put(q,box(.4,1.4,4.6,CAPS),8.95,0,.9)}for(const z of [2.4,3.9])put(n,ring(9.2,8.9,.25,DARK),0,0,z);put(n,cyl(8.7,.9,ARM,{top:7.9}),0,0,5.8);put(n,ring(2.2,1.6,.1,LINE),0,0,6.7);put(n,cyl(1.5,.08,HOLE,{seg:6}),0,0,6.7);k.part('balance',n,{zoom:8,n:[.4,.3,1]})}
/* tilt motor: axis along x */
const TZ=12.8;
{const t=G(root,61.2,RY,TZ);t.rotation.y=Math.PI/2;t.add(cyl(18,8.8,BODY));put(t,cyl(18,2.3,BODY,{top:12.6}),0,0,8.8);put(t,ring(12,11.5,.1,LINE),0,0,11.05);put(t,cyl(11.4,.3,ARM,{top:11}),0,0,11.05);k.part('tilt',t,{zoom:12,n:[1,.2,.4]});
 const i=G(root,60.6,RY,TZ);i.rotation.y=-Math.PI/2;put(i,cyl(17.6,.7,LINE),0,0,-.6);i.add(cyl(18,11.6,ARM));put(i,cyl(18,1,ARM,{top:17.2}),0,0,11.6);put(i,cyl(9,3.4,ARM),0,0,12.4);k.part('tilt',i,{zoom:12,n:[1,.2,.7]})}
/* bar behind the phone: joins the tilt motor, runs to the holder lock knob */
const HX=-10;
{const g=G(root),q=[[HX,75.8],[54,75.8],[58.6,77.4],[60.4,80.5],[60.4,102.6],[58.6,105.8],[54,107.4],[22,107.4],[HX,107.4]],p=plate(q,7.4,ARM,1.1);p.position.z=-6.2*S;g.add(p);
 /* arm from the bar to the inside of the tilt motor */
 {const o=[[43.8,1],[43.8,20],[45.4,22],[48.6,22],[48.6,1]],s=plate(o.map(([x,z])=>[x,-z]).reverse(),17,ARM,.6);s.rotation.x=-Math.PI/2;s.position.y=(RY-8.5)*S;g.add(s)}
 const h=G(g,HX,RY,5.4);h.rotation.y=Math.PI;h.add(cyl(18,10.6,ARM,{top:17.6}));put(h,cyl(17.4,1,ARM,{top:15}),0,0,10.6);
 const t=k.text('OSMO',{h:2.7*S,color:'#5b5b5a'});t.rotation.y=Math.PI;put(g,t,43.6,102.2,-6.3);k.part('bar',g,{zoom:12,n:[0,.3,-1]});
 /* phone detection sensor in the front of the bar */
 const d=G(root,28,100,1.2);d.add(rbox(7.2,5.6,.12,.8,LINE,0));d.add(rbox(6.7,5.1,.2,.7,DARK,0));k.part('sensor',d,{zoom:7,n:[.4,.3,1]});
 const n=G(root,HX,RY,-6.6);n.rotation.y=Math.PI;n.add(cyl(12.3,10,STICK));for(let i=0;i<36;i++){const w=G(n);w.rotation.z=i*10*rad;put(w,box(.4,1.5,8.4,CAPS),12.35,0,.8)}for(const z of [2.6,4.4,6.2,8])put(n,ring(12.6,12.3,.25,DARK),0,0,z);put(n,cyl(12.1,1.8,ARM,{top:10.4}),0,0,10);put(n,ring(10,9.6,.06,LINE),0,0,11.8);k.part('lock',n,{zoom:8,n:[-.3,.3,-1]})}
/* phone holder: body with a jaw at both ends. y0 and y1: the outside of the jaws */
{const g=G(root,HX,RY-.8,0),h=40.1;put(g,k.box(52*S,62*S,8.6*S,ARM),0,0,9.9);for(const s of [-1,1])put(g,box(46,7,5,DARK),0,s*33,9.6);
 put(g,rbox(50.6,59.6,1.4,.8,PAD,.4),0,0,14.1);put(g,rbox(49.4,58,.35,.6,GRIP,.1),0,0,15.5);
 const J=[[5.5,-8.6],[5.5,-1],[6.5,0],[10,0],[15,-1.2],[20.4,-3.3],[24.8,-5],[26.9,-6.4],[27.4,-8.2],[27,-9.7],[26,-9.9],[25.3,-9],[23.8,-7.4],[20.4,-6],[16.4,-5.6],[14.6,-6.6],[14,-8.6]];
 for(const s of [-1,1]){const R=[];for(let i=0;i<=24;i++){const x=-26.5+53*i/24,e=Math.max(0,Math.abs(x)-24.9),d=1.6-Math.sqrt(Math.max(0,1.6**2-e*e));R.push(J.map(([z,y],j)=>[x,s*(h+y-(j<9?d*.8:0)),z]))}if(s<0)R.reverse();g.add(skinFlat(R,ARM));put(g,rbox(48,.8,9,.3,PAD,.1),0,s*(h-6.6),19)}
 k.part('holder',g,{zoom:13,n:[.4,.2,1]});
 const f=G(root,-23.9,RY-.4,16);f.add(rbox(138.3,66.4,7.2,8.4,PHONE,1.6));put(f,box(104,59,.1,FACE),0,0,7.2);const c=G(f,60.4,0,7.2);c.add(ring(5.4,4.9,.12,LINE));k.extra('phone',f)}
};
