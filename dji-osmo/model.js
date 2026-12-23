/* DJI Osmo (2015) and Osmo+ (2016), 3D models. The same file serves both guides. Scale: 0.04 units per mm.
 Handle: the one of the first Osmo Mobile, measured from its front view and the back view on p. 14 of the Osmo+ manual.
 X3 gimbal and camera: front view on p. 15 of the Osmo+ manual (drawn with the X3), 1.812 mm per point; side view: transport drawing on p. 22 of the Osmo manual v1.2; angled drawings on p. 4.
 X3 Zoom gimbal and camera: transport drawing on p. 22 of the Osmo+ manual, 2.048 mm per point; angled drawings on p. 4.
 Mobile device holder: folded side view on p. 22, front on p. 15 and back on p. 4 of the Osmo+ manual. Colors and names: DJI product photos.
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
const MOSMO=(k,plus)=>{
const T=k.T,S=.04,rad=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z);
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
/* colors from DJI's product photos of the Osmo and Osmo+ */
const env=.5,q3=(c,r,o={})=>k.mat(c,{roughness:r,envMapIntensity:env,...o}),BODY=q3('#2c2d2f',.62),ARM=q3('#242527',.5),CAPS=q3('#37383a',.5),STICK=q3('#1d1e20',.7),LINE=q3('#08090a',.9,{envMapIntensity:.2}),DARK=q3('#121314',.8),HOLE=q3('#020202',1,{envMapIntensity:.1}),METAL=k.mat('#8d9194',{metalness:.8,roughness:.34}),PAD=q3('#1b1c1d',.95),INK=q3('#9b9d9f',.8),GRIP=q3('#1a1b1c',.95),SHELL=q3('#1b1c1e',.34),ALU=k.mat(plus?'#77797c':'#515356',{metalness:.55,roughness:.42}),ALU2=k.mat(plus?'#5b5d60':'#424447',{metalness:.5,roughness:.5}),SILVER=k.mat('#c3c6c8',{metalness:.85,roughness:.28}),RED=q3('#b0202c',.5),PHONE=q3('#4a4c4f',.45),FACE=new T.MeshBasicMaterial({color:new T.Color('#0b0c0d').convertSRGBToLinear(),toneMapped:false}),GLASS=q3('#0a0b0d',.08,{envMapIntensity:.9});
const root=G(k.scene,0,8,0);
const TL={S,G,put,rbox,box,cyl,ring,wire,plate,skin,skinFlat,surfMesh,up,upRing,smooth,mix,lin,V,rad,T,led:(c,w,h,s,f)=>OSMO_UI.led(c,w,h,s,f),name:'#e9ebeb',m:{BODY,GRIP,LINE,DARK,ARM,CAPS,STICK,PAD,HOLE,METAL,INK}};
const hd=handleOsmo(k,root,TL);
/* opening of the built-in microphone at the back */
{const g=G(hd.h,-8.7,-5.6,hd.back(-8.7,-5.6)-.03);g.rotation.y=Math.PI+22*rad;g.add(rbox(1.5,2.6,.12,.7,LINE,0));g.add(rbox(.9,2,.16,.4,HOLE,0));k.part('mic',g,{zoom:5,n:[-.35,.1,-1]})}
/* gimbal securing ring */
{const c=G(root);put(c,up(17,1.4,LINE),0,-.2,0);put(c,up(19.4,1,ARM,{top:20.3}),0,1.1,0);put(c,up(20.3,1.4,ARM),0,2.1,0);put(c,up(19.9,9.8,DARK),0,3.4,0);for(let i=0;i<72;i++){const q=G(c);q.rotation.y=i*5*rad;for(let j=0;j<5;j++)put(q,box(1.42,1.55,.7,ARM),0,4.4+j*1.95,20.15)}put(c,up(20,.4,ARM,{top:19}),0,13.1,0);
 k.part('ring',c,{zoom:9,n:[.2,.2,1]})}
/* ---------- gimbal and camera ---------- plus: the X3 Zoom of the Osmo+, held on both sides. Else the X3 of the Osmo, held on one side.
 pan, roll, tilt: angles. 0 = level, lens away from the buttons */
const gimbal=(par,plus,pan,roll,tilt)=>{
const P=G(par),YR=plus?85:81.2;P.rotation.y=pan*rad;
const lz=(p,z0,z1,r,m,o)=>put(p,cyl(r,z1-z0,m,o),0,0,z0);
/* along x: from x0 outward to x1 */
const lx=(p,x0,x1,z,r,m,o)=>{const s=x1>x0?1:-1,g=G(p,x0,0,z);g.rotation.y=s*Math.PI/2;g.add(cyl(r,Math.abs(x1-x0),m,o));return g};
/* a cross-head screw */
const screw=(p,r=1.5)=>{p.add(cyl(r,.35,CAPS));put(p,box(r*1.2,.35,.1,HOLE),0,0,.36);put(p,box(.35,r*1.2,.1,HOLE),0,0,.36);return p};
/* pan motor */
{const m=G(P);put(m,up(16.1,3.6,ARM),0,13.2,0);put(m,up(16.2,1.2,BODY,{top:17.8}),0,16.6,0);put(m,up(17.8,15.2,BODY),0,17.8,0);put(m,up(17.6,.35,LINE),0,33,0);put(m,up(17.8,6.7,BODY),0,33.3,0);put(m,up(17.8,1.4,BODY,{top:16.4}),0,40,0);
 put(m,box(3,.1,.7,HOLE),0,41.42,0);
 /* name around the back, letter by letter */
 const s=plus?'ZENMUSE X3 ZOOM':'ZENMUSE X3',w=c=>({Z:1.6,E:1.55,N:1.85,M:2.2,U:1.8,S:1.6,X:1.65,O:1.9})[c]||(c==' '?.8:1.55);let a=0;for(const c of s){const l=w(c);a+=l/2;if(c!=' '){const q=G(m,0,36.8,0);q.rotation.y=Math.PI+(a+.4)/18*1;const t=k.text(c,{h:2.5*S,color:'#f4f6f6'});put(q,t,0,0,17.86);}a+=l/2}
 k.part('pan',m,{zoom:11,n:[0,.3,-1]});
 /* housing with the pan axis lock */
 const h=G(P);for(const [x,y,z,ww,hh,dd] of [[0,23.4,21.3,11.4,19.8,12.4]])put(h,k.box(ww*S,hh*S,dd*S,BODY),x,y,z);put(h,box(25,11.7,10.8,BODY),0,34.2,18);put(h,box(11.8,.3,12.5,LINE),0,33.2,21.3);
 for(const s of [-1,1])for(const y of [26.1,16.2]){const q=G(h,s*5.7,y,21.7);q.rotation.y=s*Math.PI/2;screw(q)}k.part('pan',h,{zoom:11,n:[.4,.2,1]});
 const l=G(P,0,0,27.45);put(l,rbox(7,16.6,.12,1.6,LINE,0),0,23.9,0);put(l,rbox(6.2,15.8,.12,1.4,DARK,0),0,23.9,.06);put(l,rbox(6.1,11,1.6,1.2,CAPS,.35),0,25,.1);for(let i=-4;i<=4;i++)put(l,box(5.4,.24,.12,LINE),0,25+i*1.13,1.7);for(let i=-2;i<=2;i++)put(l,box(.24,10,.12,LINE),i*1.05,25,1.7);
 k.part('panlock',l,{zoom:6,n:[0,.1,1]})}
/* pan arm: lower and upper contour as height and depth */
const ZI=plus?49.5:39.5,ZO=plus?56.3:47.5;
{const A=G(P),sm=p=>smooth(p.map(q=>[q[0],q[1],0]),8,false),B0=sm(plus?[[33.3,18],[33.3,24],[34,28.5],[37,33.9],[43.5,40.2],[50,46.8],[55.5,52.7],[60,55.4],[64.5,56.3],[71,56.3],[78,56.3]]:[[33.6,18],[33.9,22.5],[35.6,28],[38.6,32.6],[43.5,37.6],[48.5,42.6],[52.6,45.8],[57,47.2],[62,47.5],[68,47.5],[74,47.5]]),B1=sm(plus?[[40,18],[40.1,25],[42.1,29],[46.5,33.6],[52,39.2],[57,44.2],[61.1,48.3],[64.5,49.5],[68,49.5],[73,49.5],[78,49.5]]:[[40,18],[40.6,22],[43,26],[47,30],[51,33.7],[55,37.4],[58,39.1],[61,39.5],[65,39.5],[69,39.5],[74,39.5]]);
 const d=YR-81.2,half=y=>lin([[34,7.9],[60+d,7.9],[65+d,8.9],[69+d,11.2],[74+d,14.2]],y),M=64,len=p=>{const l=[0];for(let i=1;i<p.length;i++)l.push(l[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return l},on=(p,t)=>{const l=len(p),d=t*l.at(-1);let i=0;while(i<p.length-2&&l[i+1]<d)i++;const f=(d-l[i])/(l[i+1]-l[i]);return [mix(p[i][0],p[i+1][0],f),mix(p[i][1],p[i+1][1],f)]},R=[];
 for(let i=0;i<=M;i++){const a=on(B0,i/M),b=on(B1,i/M),w=half((a[0]+b[0])/2),l=Math.hypot(b[0]-a[0],b[1]-a[1]),e=.9;R.push([[-w+e,0],[w-e,0],[w,e/l],[w,1-e/l],[w-e,1],[-w+e,1],[-w,1-e/l],[-w,e/l]].map(([x,f])=>[x,mix(a[0],b[0],f),mix(a[1],b[1],f)]))}
 A.add(skinFlat(R,ARM));
 for(const s of [-1,1]){A.add(wire(Array.from({length:40},(_,i)=>{const q=on(B0,i/39*.86);return [s*6.4,q[0],q[1]+.02]}),.13,LINE));const q=G(A,s*5.5,YR-15.5,ZO);screw(q)}
 put(A,box(12.4,.25,.1,LINE),0,YR-21,ZO);
 k.part('panarm',A,{zoom:13,n:[.6,.2,1]})}
/* roll motor */
{const g=G(P,0,YR,0);
 if(plus){lz(g,36.5,37.8,14.2,BODY,{top:15.6});lz(g,37.8,49.2,15.6,BODY);lz(g,49.2,49.6,15.4,LINE);lz(g,49.6,56.3,15.6,ARM);lz(g,56.3,58.8,14.1,ARM,{top:12.2});put(g,ring(12.4,12.1,.05,LINE),0,0,58.78)}
 else{lz(g,28.5,30,14.4,BODY,{top:15.8});lz(g,30,39.3,15.8,BODY);lz(g,39.3,39.7,15.6,LINE);lz(g,39.7,47.5,15.8,ARM);lz(g,47.5,50.6,14.6,ARM,{top:12.6});put(g,ring(12.8,12.5,.05,LINE),0,0,50.58)}
 k.part('roll',g,{zoom:12,n:[.4,.2,1]})}
const Q=G(P,0,YR,0);Q.rotation.z=roll*rad;
const arm=(o,th)=>{const q=plate(o.map(([x,z])=>[x,-z]).reverse(),th,ARM,.7),g=G(Q);q.rotation.x=-Math.PI/2;q.position.y=-th/2*S;g.add(q);return g};
if(plus){
 /* fork */
 const half=[[36.9,-12.9],[36.9,3],[36.6,6.5],[35.6,10],[34,13.2],[24.8,29],[22.6,32],[19.6,34.2],[16,35]],inn=[[14.6,29.6],[17.4,28.8],[19.6,26.8],[29.6,9.6],[30.8,6.6],[31,3],[31,-12.9]],mir=p=>p.slice().reverse().map(([x,z])=>[-4.2-x,z]);
 const g=arm([...half,...mir(half),...mir(inn),...inn],13.6);
 lz(g,24.5,26.4,12.2,ARM,{top:13.6});lz(g,26.4,35,13.6,ARM);lz(g,34.9,36.6,11.4,LINE);
 for(const [x,s,r] of [[31,1,14.3],[-35.2,-1,12.7]]){lx(g,x,x+s*5.9,-12.9,r,ARM);for(const y of [-3.6,3.6]){const q=G(g,x+s*5.9,y,2.6-(s<0?1.4:0));q.rotation.y=s*Math.PI/2;screw(q,1.3)}
  g.add(wire([[x+s*5.92,5,5],[x+s*5.6,5,8],[x+s*3.4,5,13.2],[x+s*(-5.9),5,29.2]],.12,LINE));g.add(wire([[x+s*5.92,-5,5],[x+s*5.6,-5,8],[x+s*3.4,-5,13.2],[x+s*(-5.9),-5,29.2]],.12,LINE))}
 k.part('fork',g,{zoom:14,n:[1,.2,.9]});
 const a=G(Q);lx(a,36.9,37.4,-12.9,12.9,LINE);lx(a,37.3,39.5,-12.9,12.9,ARM,{top:10.9});lx(a,28.5,30.7,-12.9,13.8,BODY);lx(a,30.6,31,-12.9,13.4,LINE);lx(a,26.6,28.5,-12.9,11.4,BODY,{top:13.8});k.part('tilt',a,{zoom:10,n:[1,.2,.2]});
 const b=G(Q);lx(b,-41.1,-41.5,-12.9,11.6,LINE);lx(b,-41.4,-43.5,-12.9,11.6,ARM,{top:9.6});lx(b,-31.6,-34.8,-12.9,12.3,BODY);lx(b,-34.7,-35.2,-12.9,12,LINE);lx(b,-30.4,-31.6,-12.9,11.3,BODY,{top:12.3});k.part('fork',b,{zoom:10,n:[-1,.2,.2]})
}else{
 const g=arm([[35.6,-15],[35.6,2],[35.4,7],[34.2,12],[31.6,15.6],[27,20],[21,25],[16.6,26.6],[11,27],[-7,27],[-7,18],[11,18],[17,17.8],[20,16.2],[25,10.6],[27.6,6.6],[28.3,2],[28.3,-15]],13.8);
 lz(g,14.5,16,10.8,ARM,{top:12.4});lz(g,16,26.1,12.4,ARM);lz(g,26,28.6,11.5,LINE);lx(g,28.3,35.6,-15,15.8,ARM);
 for(const y of [-4.6,4.6]){const q=G(g,35.6,y,2.2);q.rotation.y=Math.PI/2;screw(q,1.4)}for(const y of [-5.4,5.4])g.add(wire([[35.62,y,4.5],[35.3,y,8],[34.2,y,12],[31.6,y,15.6],[27,y,20],[21.4,y,24.7]],.12,LINE));
 k.part('fork',g,{zoom:13,n:[1,.2,.9]});
 const a=G(Q);lx(a,35.6,38.2,-15,14.4,ARM,{top:12.5});lx(a,28.1,28.35,-15,15.6,LINE);lx(a,19.6,28.1,-15,15.8,BODY);lx(a,17.4,19.6,-15,13.4,BODY,{top:15.8});k.part('tilt',a,{zoom:11,n:[1,.2,-.3]})}
/* camera. Rings along the lens axis: distance to the tilt axis, radius */
const C=G(Q,plus?-2.6:-10.6,0,plus?-12.9:-15);C.rotation.x=tilt*rad;
const B=plus?[[-33,22.2],[-31,23.6],[-27,25],[-21,26.6],[-15,27.4],[-9,27.6],[-2,27.4],[6,26.8],[13,25.6],[20,24.2],[27,22.6]]:[[-28,21],[-26,22.2],[-22,23.8],[-17,25.1],[-10,25.9],[-3,26.1],[4,25.7],[9,24.4],[13,22.6],[15.9,20.7]],ZB=B.at(-1)[0],rf=z=>lin(B,z);
/* the back of the X3 Zoom sits a little lower than the middle */
const cy=z=>plus?lin([[5,0],[27,-2.6]],z):0,at=(a,z,o=0)=>[Math.sin(a*rad)*(rf(z)+o),Math.cos(a*rad)*(rf(z)+o)+cy(z),z];
{const g=G(C),R=[];for(let i=0;i<=44;i++){const z=mix(B[0][0],ZB,i/44);R.push(Array.from({length:96},(_,j)=>at(-j*3.75,z)))}const s=skin(R,SHELL);g.add(s);
 for(const x of [-1,1]){if(!plus&&x<0)continue;const N=plus?[[31.6,11.3],[27.6,11.3],[24.5,13],[21,16.6],[17.5,20],[13,22.6]]:[[28.2,13.2],[26.4,13.2],[26.3,12.4],[24.6,12.4],[24.5,13],[22.6,16],[21.4,16.4],[18,16.6]];const L=N.map(([d,r])=>Array.from({length:64},(_,j)=>{const a=j/64*2*Math.PI*-x;return [x*d,Math.cos(a)*r,Math.sin(a)*r]}));g.add(plus?skin(L.reverse(),SHELL,false):skinFlat(L.reverse(),SHELL))}
 for(const a of [-97,97])g.add(wire(Array.from({length:30},(_,i)=>at(a,mix(B[0][0]+.6,ZB-1,i/29),.02)),.1,LINE));
 /* back cover */
 if(plus){const b=G(g,0,-2.6,27);b.add(cyl(22.4,.8,BODY,{top:21.8}));put(b,cyl(13.8,.5,LINE),0,2.6,.7);put(b,cyl(13.5,1.6,BODY,{top:13.1}),0,2.6,.7);put(b,cyl(8.3,.25,LINE),0,2.6,2.2);put(b,cyl(7.9,.3,DARK),0,2.6,2.25);
  for(let i=0;i<3;i++){const q=G(b,0,2.6,2.5);q.rotation.z=(90+i*120)*rad;put(q,box(3.4,7.6,.4,BODY),0,4.2,.1)}put(b,cyl(4.4,.5,BODY),0,2.6,2.5);put(b,cyl(2.1,.3,CAPS),0,2.6,3);put(b,cyl(1.1,.2,HOLE),0,2.6,3.2);
  for(const s of [-1,1]){const q=G(b,s*14.7,10.4,.7);q.add(cyl(2.1,.6,CAPS));put(q,cyl(1.1,.2,HOLE,{seg:6}),0,0,.6)}
  /* slot above the back cover, in two halves */
  for(const s of [-1,1]){const p=[];for(let i=0;i<=16;i++){const a=(2.5+i*1.7)*rad;p.push([Math.sin(a)*19.8*s,Math.cos(a)*19.8,0])}for(let i=16;i>=0;i--){const a=(2.5+i*1.7)*rad;p.push([Math.sin(a)*15.8*s,Math.cos(a)*15.8,0])}put(b,plate((s>0?p.slice().reverse():p).map(q=>[q[0],q[1]]),.25,LINE,0),0,2.6,.75)}
 }else{const b=G(g,0,0,ZB);b.add(cyl(20.4,.5,LINE));put(b,cyl(20.2,1.9,SHELL,{top:15.8}),0,0,.4);put(b,cyl(15.5,1.6,BODY),0,0,2.2);put(b,ring(15.6,15.1,.1,LINE),0,0,3.8);put(b,cyl(12.9,.9,BODY),0,0,3.8);put(b,ring(13,12.7,.1,LINE),0,0,4.7);
  for(let i=0;i<3;i++){const p=[],a0=i*120+24,q=G(b,0,0,4.7);for(let j=0;j<=16;j++){const a=(a0+j*4.4)*rad;p.push([Math.cos(a)*7.8,Math.sin(a)*7.8])}for(let j=16;j>=0;j--){const a=(a0+j*4.4)*rad;p.push([Math.cos(a)*6,Math.sin(a)*6])}q.add(plate(p,.15,LINE,0));const c=G(b,Math.cos((i*120-10)*rad)*6.8,Math.sin((i*120-10)*rad)*6.8,4.7);c.rotation.z=(i*120-10)*rad;c.add(rbox(2,3,.15,.5,LINE,0));c.add(rbox(1.3,2.3,.2,.4,BODY,0))}
  put(b,cyl(2.1,.5,CAPS),0,0,4.7);put(b,cyl(1.4,.2,HOLE),0,0,5.2)}
 k.part('camera',g,{zoom:11,n:[-.6,.4,.7]})}
/* air vent across the top: dark opening with fins */
{const g=G(C),ZC=plus?-13:-10,HW=42,HH=plus?5:4.4,v=[],ix=[],n=40,m=10,ed=a=>HH*Math.sqrt(Math.max(0,1-Math.abs(a/HW)**2.6));for(const [o,f,mt] of [[.05,1.12,LINE],[.12,1,HOLE]]){const v=[],ix=[];for(let i=0;i<=n;i++){const a=(i/n*2-1)*HW*f;for(let j=0;j<=m;j++)v.push(...at(a,ZC+(j/m*2-1)*ed(a/f)*f,o))}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=i*(m+1)+j;ix.push(q,q+1,q+m+1,q+1,q+m+2,q+m+1)}g.add(surfMesh(v,ix,mt))}
 for(let a=-38;a<=38;a+=4){const e=ed(a);g.add(wire(Array.from({length:8},(_,i)=>{const t=i/7*2-1;return at(a+t*2.2,ZC+t*e*.96,.12)}),.3,CAPS))}
 k.part('airvent',g,{zoom:8,n:[0,1,-.3],at:[0,rf(ZC)*S,ZC*S]})}
/* a frame on the skin of the camera: z out, y towards the back */
const on=(a,z,o=0)=>{const g=G(C,...at(a,z,o)),e=.5,sl=(rf(z+e)-rf(z-e))/(2*e),nn=V(Math.sin(a*rad),Math.cos(a*rad),-sl).normalize();g.quaternion.setFromUnitVectors(V(0,0,1),nn);const u=V(0,0,1).applyQuaternion(g.quaternion.clone().invert());g.rotateZ(Math.atan2(-u.x,u.y));return g};
/* micro SD slot */
{const A=plus?128:210,Z=plus?-1:-3.5,g=on(A,Z,-.6);if(plus){put(g,rbox(9.6,14,1.2,2,LINE,.2),0,0,0);put(g,rbox(8.8,13.2,1.3,1.8,SHELL,.3),0,0,.05);put(g,box(3,11.6,.1,HOLE),0,0,1.36)}else{g.scale.y=1.15;put(g,cyl(5.4,.9,LINE,{top:5.3}),0,0,0);put(g,cyl(5,.95,SHELL),0,0,0);put(g,box(1.9,8,.2,HOLE),0,0,.85);put(g,box(1.1,7,.2,CAPS),0,0,.95)}
 k.part('sdslot',g,{zoom:6,n:plus?[.5,-.25,-1]:[-1,-.3,-.5]});
 if(!plus){const t=on(232,-3.5,.1),w=k.text('MICRO SD',{h:1.7*S,color:'#a9abad'});w.rotation.z=Math.PI/2;t.add(w);k.part('sdslot',t,{zoom:6,n:[-1,-.3,-.5]});for(const a of [124,236]){const q=on(a,-21.5,-.5);q.scale.x=.55;q.add(cyl(3.4,.75,LINE));q.add(cyl(3,.8,DARK))}}}
/* micro USB port at the bottom of the back */
{const g=G(C,0,plus?-17:-15.6,plus?27.4:17.6);put(g,rbox(plus?12.8:11.4,plus?9.4:8.4,plus?2.6:4.2,1.8,LINE,.5),0,0,0);put(g,rbox(plus?11.4:10,plus?6.6:6,plus?2.8:4.4,1.4,DARK,.3),0,-.6,0);put(g,rbox(8.2,3.2,.3,.8,METAL,0),0,-.8,plus?2.8:4.4);put(g,rbox(7,2.1,.35,.5,HOLE,0),0,-.8,plus?2.8:4.4);put(g,box(4.4,.6,.4,DARK),0,-.6,plus?2.85:4.45);k.part('usb',g,{zoom:6,n:[0,-.4,1]})}
/* lens, looking along -z */
{const L=G(C,0,0,B[0][0]);L.rotation.y=Math.PI;const f=G(L),r=plus?21.3:20.3,w=3.6;put(f,cyl(r+.3,.5,RED),0,0,-.1);put(f,ring(r,r-2.2,w,BODY),0,0,.3);for(let i=0;i<96;i++){const q=G(f);q.rotation.z=i*3.75*rad;put(q,box(1.6,.6,.3,CAPS),r-1.1,0,w+.25);put(q,box(.35,.6,w-.6,CAPS),r+.05,0,.5)}
 if(!plus){put(f,cyl(r-2.2,.4,GLASS),0,0,w-.6)}k.part(plus?'lens':'uv',f,{zoom:8,n:[0,0,1]});
 const g=G(L),z=w-(plus?.7:.1);
 if(plus){put(g,cyl(19.1,.3,LINE),0,0,.2);put(g,ring(19,13.6,.4,ALU2),0,0,z);put(g,cyl(13.6,.3,DARK),0,0,z-.2);put(g,rbox(17.6,14,.2,.6,HOLE,0),0,0,z+.05);put(g,ring(7.4,5.6,.5,CAPS),0,0,z+.1);put(g,cyl(5.6,.5,GLASS,{top:5}),0,0,z+.1);put(g,cyl(2.2,.2,HOLE),0,0,z+.55)}
 else{put(g,ring(9.3,6.4,.25,CAPS),0,0,z);put(g,cyl(6.4,.3,GLASS,{top:5.6}),0,0,z);put(g,cyl(2.6,.15,HOLE),0,0,z+.3)}
 k.part('lens',g,{zoom:8,n:[0,0,1]})}
};

{const u=G(root);gimbal(u,plus,0,0,0);k.extra('transport',u,true);const t=G(root);plus?gimbal(t,true,90,-90,90):gimbal(t,false,90,90,-90);k.extra('transport',t)}
/* ---------- mobile device holder ---------- on the rosette mount, with a phone. Sizes from the folded view on p. 22 */
{const E=G(root),YH=-23.6,ZH=4,g=G(E,0,YH,0),lx=(x0,x1,r,m,o)=>{const q=G(g,x0,0,ZH);q.rotation.y=-Math.PI/2;q.add(cyl(r,Math.abs(x1-x0),m,o));return q};
 lx(-20.4,-23.4,9.9,ALU);for(let i=0;i<36;i++){const q=G(g,-20.2,0,ZH);q.rotation.x=i*10*rad;put(q,box(1.3,.8,2.4,ALU),0,9,0)}lx(-23.4,-30.4,9.9,ALU);
 /* block, open in the middle for the knob */
 for(const s of [-1,1])put(g,k.box(21*S,6.2*S,13.4*S,ALU),-41,s*13.4,4.7);put(g,k.box(3.4*S,33*S,13.4*S,ALU),-32.2,0,4.7);put(g,k.box(5.4*S,33*S,13.4*S,ALU),-48.8,0,4.7);
 {const q=lx(-34,-45.8,9.6,ALU2);for(let i=0;i<48;i++){const w=G(q);w.rotation.z=i*7.5*rad;put(w,box(.5,.75,8.4,CAPS),9.65,0,3)}for(const z of [1.6,2.6,5.6,8.4])put(q,ring(9.95,9.5,.3,LINE),0,0,z);k.part('knob',q,{zoom:7,n:[0,0,-1]})}
 /* lip in front of the end of the phone */
 {const o=[[-30.5,11.4],[-30.5,20],[-31,24.5],[-32.6,28.8],[-37,28.8],[-35.6,24],[-35.2,14.5],[-36,11.4]],q=plate(o.map(([x,z])=>[x,-z]),30,ALU,.6);q.rotation.x=-Math.PI/2;q.position.y=-15*S;g.add(q)}
 /* hinge */
 {const q=G(g,-51.6,0,5.9);const c=up(5.2,33,ALU);c.position.y=-16.5*S;q.add(c);for(const s of [-1,1]){const w=G(q,0,s*16.5,0);w.rotation.x=-s*Math.PI/2;w.add(cyl(4.4,.5,SILVER));put(w,box(5.6,1,.12,LINE),0,0,.5)}}
 put(g,k.box(12*S,33*S,7.4*S,ALU),-57.6,0,1.7);put(g,box(32,15.6,5,ALU2),-79,0,3);
 {const q=G(g,-111,0,-2);q.add(rbox(62,29,7.4,3,ALU,.8));put(q,rbox(60,27,6,3,ALU2,.4),0,0,7.2);put(q,box(4,20,3.4,PAD),20,0,10.2)}
 /* two arms with corner clamps */
 for(const s of [-1,1]){const q=G(g,-138,s*7,5.8);const b=box(30,7.4,4,ALU2);const w=G(q);w.rotation.z=-s*42*rad;put(w,b,-12.6,0,0);
  const c=G(g,-159,s*26,5.6);c.rotation.z=-s*42*rad;c.add(k.box(15*S,15*S,5*S,ALU));put(c,box(4,25,5,ALU),-8.6,0,0);for(const y of [-10.6,10.6])put(c,box(3.6,3.8,21,ALU),-8.8,y,10.4);put(c,k.box(7*S,25*S,3*S,ALU),-7.2,0,21.4);put(c,box(1.2,18,14,PAD),-6.2,0,11);
  const n=G(c,0,0,-2.5);n.rotation.y=Math.PI;n.add(cyl(4.6,1.2,ALU2,{seg:6}));put(n,cyl(2.1,.3,CAPS),0,0,1.2);put(n,cyl(1,.1,HOLE),0,0,1.5)}
 k.part('holder',g,{zoom:16,n:[-.3,.3,-1],at:[-100*S,0,0]});
 const f=G(E,-97.7,YH+1.2,11.6);f.add(rbox(132,62.9,7.1,7.6,PHONE,1.6));put(f,box(99.6,55.6,.1,FACE),4.8-.0,0,7.1);{const c=G(f,55.9,0,7.1);c.add(ring(4.9,4.4,.12,LINE));put(f,rbox(1.3,9.3,.1,.6,LINE,0),-57.8,0,7.1)}
 k.part('phone',f,{zoom:16,n:[0,.1,1]});k.extra('holder',E)}
/* Flexi Microphone in the socket, drawn straight */
{const g=G(root,0,-9.3,hd.back(0,-9.3)-1.2);g.rotation.y=Math.PI;put(g,cyl(1.75,3,SILVER),0,0,-2);put(g,cyl(3,12,BODY),0,0,.6);put(g,cyl(2.7,7,DARK,{top:2}),0,0,12.6);for(let i=0;i<4;i++)put(g,ring(2.9-.15*i,2.2,.8,BODY),0,0,13.2+i*1.7);put(g,cyl(1.7,17,CAPS),0,0,19);put(g,cyl(1.9,6,CAPS,{top:5.6}),0,0,36);
 const R=[[41,6],[42,9],[44,11.4],[50,13],[56,13.5],[62,12.9],[67,10.8],[70.4,7.6],[72,3.6],[72.6,.4]].map(([z,r])=>Array.from({length:48},(_,i)=>[Math.cos(i/48*2*Math.PI)*r,Math.sin(i/48*2*Math.PI)*r,z]));g.add(skin(R,PAD));k.part('flexi',g,{zoom:10,n:[.7,.2,1],at:[0,0,50*S]});k.extra('flexi',g)}
};
