/* 3D model of the JVC RM-LP55. Scale: 1 unit = 25 mm. Sizes from the dimension drawing on page 21: 95 x 195 mm, 34.5 mm deep with knobs and pads.
   x and y are points of that drawing (see panel.js), z is in millimetres from the front of the lower part. */
const U=1/25;
function buildLp(k){
 const T=k.T,PI=Math.PI,M=(c,r=.5,e=.5,m=0)=>k.mat(c,{roughness:r,envMapIntensity:e,metalness:m}),two=m=>(m.side=T.DoubleSide,m);
 const cream=two(M('#bdb294',.6,.3)),creamL=two(M('#c2b89b',.6,.3)),coll=M('#cfc6aa',.55,.35),btn=M('#2a2725',.6,.35),blk=two(M('#0a0a0b',.6,.3)),dark=M('#26272a',.45,.55),cab=M('#101112',.6,.4);
 const S=LP.S,mx=x=>(x-LP.CX)/S,my=y=>(LP.CY-y)/S,root=k.group(null,0,0,0);
 const put=(p,o,x,y,z)=>k.put(p,o,x*U,y*U,z*U),at=(o,x,y,z)=>put(root,o,mx(x),my(y),z),P=(i,o,x)=>k.part(i,o,x);
 const box=(w,h,d,m)=>k.box(w*U,h*U,d*U,m),rbox=(w,h,d,r,m,b=.3)=>k.rbox(w*U,h*U,d*U,r*U,m,b*U),cyl=(r,h,m,o={})=>k.cyl(r*U,h*U,m,{...o,...(o.top!=null?{top:o.top*U}:{})}),ring=(a,b,h,m)=>k.ring(a*U,b*U,h*U,m);
 const V=(x,y,z)=>[x*U,y*U,z*U];
 /* closed outline with rounded corners: [x, y, radius] in drawing points, result in mm */
 const outline=(pts,n=9)=>{const o=[],N=pts.length;for(let i=0;i<N;i++){const [x,y,r]=pts[i],a=pts[(i+N-1)%N],b=pts[(i+1)%N];const u=[a[0]-x,a[1]-y],v=[b[0]-x,b[1]-y],lu=Math.hypot(...u),lv=Math.hypot(...v),q=Math.min(r,lu*.49,lv*.49);for(let j=0;j<=n;j++){const t=j/n,A=[x+u[0]/lu*q,y+u[1]/lu*q],B=[x+v[0]/lv*q,y+v[1]/lv*q];o.push([mx((1-t)**2*A[0]+2*t*(1-t)*x+t*t*B[0]),my((1-t)**2*A[1]+2*t*(1-t)*y+t*t*B[1])])}}return o};
 const geo=(pos,idx)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
 const band=(A,B,m)=>{const n=A.length,p=[],x=[];for(let i=0;i<=n;i++){p.push(...V(...A[i%n]),...V(...B[i%n]))}for(let i=0;i<n;i++){const a=2*i;x.push(a,a+1,a+2,a+1,a+3,a+2)}return k.mesh(geo(p,x),m)};
 const cap=(A,m)=>{const s=new T.Shape(A.map(([x,y])=>new T.Vector2(x*U,y*U)));const g=k.mesh(new T.ShapeGeometry(s),m);return g};
 /* inwards by d along the normal */
 const inset=(A,d)=>A.map((p,i)=>{const n=A.length;let a=A[(i+n-1)%n],b=A[(i+1)%n],j=1;while(Math.hypot(b[0]-a[0],b[1]-a[1])<.02&&j<9){j++;a=A[(i+n-j)%n];b=A[(i+j)%n]}const l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,ny=-(b[0]-a[0])/l;return [p[0]+nx*d*sg,p[1]+ny*d*sg]});let sg=1;
 const Z=(A,z)=>A.map(([x,y])=>[x,y,z]);

 /* ---------- body with the grip ---------- */
 {const g=new T.Group;const O=outline([[31,525,40],[733,525,40],[733,924,48],[640,1026,44],[640,1941,62],[124,1941,62],[124,1026,44],[31,924,48]]);
  {const t=inset(O,1);if(Math.max(...t.map(p=>p[0]))>Math.max(...O.map(p=>p[0])))sg=-1}
  for(const [i0,z0,i1,z1] of [[2.3,0,1.3,-.35],[1.3,-.35,.4,-1.25],[.4,-1.25,0,-2.4],[0,-2.4,0,-19.6]])g.add(band(Z(inset(O,i0),z0),Z(i1?inset(O,i1):O,z1),cream));
  const y0=my(1941),y1=my(525),b0=my(1795),b1=my(623),back=O.map(([x,y])=>[x*33/47.5,b0+(y-y0)/(y1-y0)*(b1-b0)]);g.add(band(Z(O,-19.6),Z(back,-25),cream));
  const c=cap(back,cream);put(g,c,0,0,-25);const f=cap(inset(O,2.3),cream);g.add(f);
  const s=inset(O,-.03);g.add(band(Z(s,-10.85),Z(s,-11.35),M('#6f6a5a',.8,.2)).translateZ(0));root.add(g);g.children.at(-1).material.side=T.DoubleSide;P('case',g,{at:V(mx(660),my(1100),-6),n:[1,0,.4],zoom:9})}

 /* ---------- raised housing of the display ---------- */
 {const g=new T.Group,zf=y=>y>=559&&y<=858?5.8:y>858?5.8-(y-858)/85*4.45:[5.8,4.9,2.6,-3][0]-8.8*Math.pow((559-y)/59,2.2),hw=y=>y<521?315-(21-Math.sqrt(Math.max(0,21**2-(521-y)**2))):y<842?315:y<935?315-(y-842)/93*85:230-(1-Math.sqrt(Math.max(0,1-((y-935)/10)**2)))*13;
  const ys=[];for(let i=0;i<=10;i++)ys.push(500+21*(1-Math.cos(i/10*PI/2)));for(let y=525;y<559;y+=4)ys.push(y);ys.push(559);for(let y=580;y<842;y+=24)ys.push(y);ys.push(842,858);for(let y=866;y<935;y+=8)ys.push(y);ys.push(935,938,941,943,945);
  const face=(d,dz)=>{const p=[],x=[];ys.forEach(y=>{const Y=Math.max(500+d*S,Math.min(945-d*S,y)),w=hw(y)/S-d;for(const s of [-1,1])p.push(...V(s*w,my(Y),zf(Y)+dz))});for(let i=0;i<ys.length-1;i++){const a=2*i;x.push(a,a+2,a+1,a+1,a+2,a+3)}return [p,x]};
  const ringOf=(d,dz,zb)=>{const L=[],R=[];ys.forEach(y=>{const Y=Math.max(500+d*S,Math.min(945-d*S,y)),w=hw(y)/S-d,z=zb!=null?zb:zf(Y)+dz;L.push([-w,my(Y),z]);R.push([w,my(Y),z])});return [...L,...R.reverse()]};
  const [p,x]=face(1.2,0);g.add(k.mesh(geo(p,x),creamL));g.add(band(ringOf(1.2,0),ringOf(.35,-.4),creamL));g.add(band(ringOf(.35,-.4),ringOf(0,-1.3),creamL));g.add(band(ringOf(0,-1.3),ringOf(-.35,0,-19.2),creamL));
  {const w=(630)/S,b=box(w,5,8,creamL);put(g,b,0,my(530),-14.5)}put(g,box(612/S,1,2,creamL),0,my(509)-.62,-1.45);g.traverse(o=>{if(o.isMesh)o.receiveShadow=false});root.add(g);P('case',g)}

 /* pictures of the printed plates */
 const plane=([x0,y0,x1,y1],f,q=3)=>{const c=document.createElement('canvas');c.width=(x1-x0)*q;c.height=(y1-y0)*q;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=16;const d=()=>{const g=c.getContext('2d');g.setTransform(q,0,0,q,-x0*q,-y0*q);f(g);t.needsUpdate=true};d();document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(d);return k.mesh(new T.PlaneGeometry((x1-x0)/S*U,(y1-y0)/S*U),k.mat('#a3a3a3',{map:t,roughness:.65,envMapIntensity:.25}))};
 const mid=([a,b,c,d])=>[(a+c)/2,(b+d)/2],frame=(w,h,d,t,r,m)=>k.frame(w*U,h*U,d*U,t*U,r*U,m);
 const line=M('#6e6a60',.7,.3);
 {const g=plane(LP.plate,lpPlate),[x,y]=mid(LP.plate);at(g,x,y,.12);P('front',g,{at:V(-20,-60,1),n:[0,0,1],zoom:9});const f=frame(444/S+.5,932/S+.5,.32,.35,1.2,line);at(f,x,y,0);P('front',f)}
 {const g=plane(LP.disp,lpDisp),[x,y]=mid(LP.disp);at(g,x,y,5.9);P('lcd',g);const f=frame(572/S+.4,266/S+.4,.3,.3,1.6,line);at(f,x,y,5.75);P('lcd',f)}
 /* ---------- LCD ---------- */
 {const [x,y]=mid(LP.lcd),g=new T.Group,w=415/S,h=87/S;at(g,x,y,5.9);g.add(frame(454/S,112/S,.7,2.2,.8,M('#2d3034',.5,.4)));put(g,box(440/S,100/S,.2,blk),0,0,.1);put(g,k.screen(w*U,h*U,1000,(q,a,b,s)=>lpLcd(q,0,0,a,b,s.lp||lpStart())),0,0,.32);P('lcd',g,{zoom:4.6,at:V(0,4,1),n:[0,0,1]})}
 /* ---------- lights, on the slope under the display ---------- */
 const lits=[],shine=(m,c,e,f)=>{m.color.set(c).convertSRGBToLinear();m.emissive.set(e).convertSRGBToLinear();m.emissiveIntensity=f};
 {const a=Math.atan2(4.45,85/S),y0=897.5,g=new T.Group;at(g,382,y0,5.8-(y0-858)/85*4.45);g.rotation.x=a;put(g,plane(LP.strip,lpStrip),0,0,.1);g.add(frame(438/S+.4,61/S+.4,.3,.3,1.2,line));P('leds',g,{zoom:4.6,at:V(0,0,1),n:[0,.2,1]});
  for(const n in LP.led){const q=k.rbox(36/S*U,16/S*U,.5*U,1*U,k.mat('#6d6857',{roughness:.45,envMapIntensity:.4,emissive:'#000000'}),.1*U),h=new T.Group;h.add(q);{const e=k.rbox(41/S*U,21/S*U,.12*U,1.3*U,M('#4d4a40',.7,.2),.04*U);h.add(e)}put(g,h,mx(LP.led[n]),(y0-LP.ledY)/S/Math.cos(a),.12);lits.push(s=>{const m=q.material;led(s,n)?n=='op'?shine(m,'#3ce866','#17d040',.9):shine(m,'#ffab33','#ff8a00',.9):shine(m,'#85806f','#000000',0)});P('leds',h)}}
 /* ---------- buttons ---------- */
 const poly=(p,m,d,r)=>{const o=outline(p.map(([a,b])=>[a+LP.CX,b+LP.CY,r]),5);return k.ext(new T.Shape(o.map(([x,y])=>new T.Vector2(x*U,y*U))),d*U,m,.12*U)},house=(u,f)=>[[0,-20*f],[19*f,-5*f],[19*f,18*f],[-19*f,18*f],[-19*f,-5*f]].map(([a,b])=>[a,b*u]);
 const AID={menu:'menu',f1:'func1',f2:'func2'};
 for(const n in LP.arrow){const [x,y,u]=LP.arrow[n],g=new T.Group;g.add(poly(house(u,1.45),coll,.25,9));const q=new T.Group;q.add(poly(house(u,1),btn,.75,5));for(const [dy,w] of [[-2,18],[8,25]])put(q,rbox(w/S,5/S,.12,.3,dark,.04),0,-dy*u/S,.9);g.add(q);at(g,x,y,.12);P(AID[n.slice(0,-1)],g,{press:1,zoom:4,at:V(0,0,1),n:[0,0,1]})}
 const SID={'focus-':'focus','focus+':'focus','zoom-':'zoom','zoom+':'zoom'};
 for(const n in LP.sq){const [x,y,w,h]=LP.sq[n],g=new T.Group;g.add(rbox((w+18)/S,(h+18)/S,.3,1.4,coll,.1));put(g,rbox(w/S,h/S,.6,.9,btn,.2),0,0,.2);at(g,x,y,.12);P(SID[n]||n,g,{press:1,zoom:4,at:V(0,0,1),n:[0,0,1]})}
 /* ---------- knobs ---------- */
 const KID={fs:'focus',zs:'zoom',kR:'wpaint',kB:'wpaint',mb:'mblack',ir:'iris'};
 for(const n in LP.kn){const [x,y]=LP.kn[n],g=new T.Group,q=new T.Group;g.add(ring(5.2,4.4,.35,coll));g.add(q);put(q,cyl(4.2,6.7,dark,{top:3.75}),0,0,.2);put(q,cyl(3.75,1,dark,{top:3.1}),0,0,6.9);for(let i=0;i<14;i++){const t=(i+.5)/14*2*PI,a=new T.Group,b=box(.7,.55,6.4,dark);b.rotation.x=.065;put(a,b,0,3.95,3.6);a.rotation.z=t;q.add(a)}
  const pm=M(n=='kR'?'#d63a30':n=='kB'?'#3c55bd':'#eeeeea',.5,.4);put(q,box(.62,3.1,.12,pm),0,1.55,7.9);{const e=box(.62,.12,3.6,pm);put(q,e,0,4.2,5)}at(g,x,y,.12);P(KID[n],g,{turn:1,zoom:4,at:V(0,0,8.4),n:[0,.1,1]});lits.push(s=>{q.rotation.z=-(s.rot[n]||0)*.5})}

 /* ---------- right side: CONTRAST and OPERATE ---------- */
 {const side=new T.Group;put(root,side,47.5,0,0);side.rotation.y=PI/2;       /* local x = -z, local y = y */
  const on=(o,X,Y,z)=>put(side,o,(X-818)/S,my(Y+210.9),z);
  {const g=new T.Group;g.add(ring(3.25,2.15,.16,cream));put(g,cyl(2.1,.3,creamL,{top:1.95}),0,0,0);on(g,900,442,0);P('contrast',g,{zoom:4,at:V(0,0,.5),n:[0,0,1]})}
  {const g=new T.Group;g.add(frame(63/S,73/S,.25,.35,1.3,creamL));put(g,box(58/S,68/S,.06,M('#bdb6a2',.7,.3)),0,0,.04);put(g,box(24/S,41/S,.1,blk),0,0,.07);const q=rbox(18/S,18/S,1,.2,dark,.15);const h=new T.Group;h.add(q);put(h,box(16/S,3/S,.1,M('#e8e6de',.6,.3)),0,0,1.15);put(g,h,0,0,.1);on(g,906,527.5,0);P('power',g,{zoom:4,at:V(0,0,1),n:[0,0,1]});lits.push(s=>{h.position.y=(s.pw?1:-1)*1.4*U})}
  const tag=(s,X,Y,len,h)=>{const c=document.createElement('canvas');c.width=len*6;c.height=h*1.7*6;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const d=()=>{const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(6,0,0,6,0,0);lpTxt(g,s,len/2,h*.85,h,len-1);t.needsUpdate=true};d();document.fonts?.load?.('600 34px "Barlow Semi Condensed"').then(d);const m=k.mesh(new T.PlaneGeometry(len/S*U,h*1.7/S*U),new T.MeshBasicMaterial({map:t,transparent:true}));m.userData.ink=1;m.rotation.z=PI/2;on(m,X,Y,.06)};
  tag('CONTRAST',864,443,70,13);tag('OPERATE',864,527,60,13);tag('ON',885,476,19,12);tag('OFF',885,583,26,12)}

 /* ---------- back: screw holes in the slope and pads ---------- */
 for(const s of [-1,1]){const g=new T.Group;g.add(cyl(1.3,.12,M('#77715f',.8,.2)));put(g,cyl(.85,.1,blk),0,0,.08);const n=new T.Vector3(0,16.2,-5.4),a=Math.atan2(5.4,16.2);g.rotation.x=-(PI/2+Math.atan2(16.2,5.4)-PI/2);g.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(0,5.4,-16.2).normalize());put(root,g,s*27.7,my(561),-21.92);P('back',g)}
 for(const [x,y] of [[185,765],[579,765],[268,1713],[495,1713]]){const g=new T.Group;g.rotation.y=PI;g.add(rbox(8,8,.9,.6,creamL,.1));put(g,rbox(6.6,7,.9,1,M('#4a4a4a',.8,.25),.15),0,0,.85);at(g,x,y,-25);P('back',g,{zoom:7,at:V(0,0,2),n:[0,0,1]})}

 /* ---------- cable ---------- */
 {const g=new T.Group,q=new T.Group;q.rotation.x=-PI/2;q.add(rbox(8.4,8.2,3,1,creamL,.2));put(g,q,0,my(501),-10.7);root.add(g);
  const y=my(480),pts=[[0,y-2,-10.7],[0,y+14,-11],[4,y+20,-20],[24,y+16,-36],[52,y-6,-46],[62,20,-48],[62,-50,-48],[62,-88,-46],[68,-93.5,-30],[74,-93.5,-2],[62,-93.5,26],[38,-93.5,40]];
  g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...V(...p)))),160,3.1*U,18,false),cab));
  const e=new T.Group;const a=new T.Vector3(...V(62,-93.5,26)),b=new T.Vector3(...V(38,-93.5,40)),d=b.clone().sub(a).normalize();e.position.copy(b);e.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),d);e.add(cyl(3.6,9,cab,{top:5}));put(e,cyl(6,15,dark),0,0,9);put(e,ring(5.4,4.2,5,M('#a9adb0',.35,.9,.7)),0,0,24);put(e,cyl(4.2,1,blk),0,0,24);root.add(e);P('cable',g,{zoom:9,at:V(0,my(470),-7),n:[0,.3,1]});P('cable',e,{zoom:7,at:V(0,0,0)})}

 k.screens.push(q=>q&&q.lp&&lits.forEach(f=>f(q.lp)));{const s=lpStart();lits.forEach(f=>f(s))}
}
