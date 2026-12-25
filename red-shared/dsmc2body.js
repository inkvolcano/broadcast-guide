/* RED DSMC2 brain with its connector modules: 3D body.
   Brain: measures from the dimensioned drawings of the guide 955-0177 (PDF p. 191-194), the top and the bottom from the drawing in the guide 955-0167 of the MONSTRO (PDF p. 196).
   Modules: measures taken from the photos on p. 19-28 and 196-201 with the camera position worked out from the known size of the plates.
   Use: build: DSMC2_BUILD({menu: DRG, name:'DRAGON 6K', side:'DRAGON' or none, small:'8K VV' or none, badge:'WEAPON', sensor:[30.7,15.8], olpf:[38.7,22] = opening in the filter, cap: cover on the lens mount, bottom: threads below, raven: 1 = body of the RED RAVEN: ribs, built-in Canon mount, front plate 1.2 mm further forward; drawings in the guide 955-0127 v7.1, p. 193-198})
   Models: base, vlock, redvolt, jetpack, jetsdi, prod = the module at the back; brain = no module.
   Scale: S = 0.07 units per mm. X = to the right seen from the front (lens axis = 0), Y = up (lens axis = 0), u = distance behind the front plate.
   In a module: a = to the right seen from the back (= -X), y = up (lens axis = 0), z = towards you, 0 = its rear face. */
window.DSMC2_BUILD=V=>(k,model)=>{
const T=k.T,S=.07,PI=Math.PI;
const blk=k.mat('#121314',{roughness:.62,metalness:.15}),bd=k.mat('#0d0e0f',{roughness:.7,metalness:.1}),dk=k.mat('#030303',{roughness:.9}),key=k.mat('#17191a',{roughness:.55}),nik=k.mat('#7d8385',{metalness:.85,roughness:.3}),gold=k.mat('#9c7628',{metalness:.85,roughness:.3}),steel=k.mat('#2a2c2e',{metalness:.7,roughness:.4}),red=k.mat('#8c0704',{roughness:.45}),yel=k.mat('#8a6700',{roughness:.45}),INK='#e6e8e8';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top!=null?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.3)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S);
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.15*S,color:INK,...o});t.scale.x*=o.sx||.86;t.renderOrder=2;return t},flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false,side:T.DoubleSide});
const ink=(g,c=INK)=>{const o=new T.Mesh(g,flat(c));o.userData.ink=1;return o},line=(p,pts,w=.35,z=.08,c=INK)=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=ink(new T.PlaneGeometry(l*S,w*S),c);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}},dot=(p,x,y,r=.3,z=.08,c=INK)=>put(p,ink(new T.CircleGeometry(r*S,14),c),x,y,z),rect=(p,x,y,w,h,z=.08,c=INK,lw=.35)=>line(p,[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2],[x-w/2,y-h/2]],lw,z,c),tri=(p,x,y,r,a,z=.08,c=INK)=>{const o=ink(new T.CircleGeometry(r*S,3),c);o.rotation.z=a;return put(p,o,x,y,z)};
/* letters drawn as an outline, for the engraved name */
const outline=(s,w,h,lw=5)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const g=c.getContext('2d');g.font=`900 ${c.height*1.02}px "Arial Black","Barlow Semi Condensed",Arial,sans-serif`;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle='#b9bdbd';const m=g.measureText(s).width;g.setTransform((c.width-20)/m,0,0,1,10,0);g.strokeText(s,0,c.height*.54);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;return o};
const F=(p,x,y,z,X,Y)=>{const g=G(p,x,y,z),a=new T.Vector3(...X).normalize(),b=new T.Vector3(...Y).normalize(),c=new T.Vector3().crossVectors(a,b).normalize();b.crossVectors(c,a);g.setRotationFromMatrix(new T.Matrix4().makeBasis(a,b,c));return g};
const glow=d=>d.traverse(o=>{if(o.isMesh){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive.set('#17a02c').convertSRGBToLinear()}});
const rot=(o,a)=>{o.rotation.z=a;return o};
/* solid through rings of points [x,y,z] */
const solid=(rs,m,crease=.86)=>{const v=[],n=rs[0].length,t=(a,b,c)=>v.push(a,b,c);for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;t(rs[r][i],rs[r][j],rs[r+1][j]);t(rs[r][i],rs[r+1][j],rs[r+1][i])}
 const cw=T.ShapeUtils.area(rs[0].map(p=>new T.Vector2(p[0],p[1])))<0?1:0;for(const [q,f] of [[rs[0],1-cw],[rs.at(-1),cw]])for(const [a,b,c] of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[0],p[1])),[]))f?t(q[a],q[c],q[b]):t(q[a],q[b],q[c]);
 let V=0;const P=v.map(p=>new T.Vector3(...p).multiplyScalar(S));for(let i=0;i<P.length;i+=3)V+=P[i].dot(P[i+1].clone().cross(P[i+2]));if(V<0)for(let i=0;i<P.length;i+=3)[P[i+1],P[i+2]]=[P[i+2],P[i+1]];
 const N=[],M=new Map,K=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();for(let i=0;i<P.length;i+=3){const f=P[i+1].clone().sub(P[i]).cross(P[i+2].clone().sub(P[i]));N.push(f);for(let j=0;j<3;j++){const q=K(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const a=[],b=[];P.forEach((p,i)=>{const u=N[i/3|0].clone().normalize(),s=new T.Vector3;for(const q of M.get(K(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>crease)s.add(q);s.normalize();a.push(p.x,p.y,p.z);b.push(s.x,s.y,s.z)});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('normal',new T.Float32BufferAttribute(b,3));return k.mesh(g,m)};
/* rounded outline from x0 to x1 and y0 to y1 */
const rr=(x0,x1,y0,y1,r,u,n=6)=>{const o=[];[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]].forEach(([x,y,q])=>{for(let i=0;i<=n;i++){const a=(q+i/n)*PI/2;o.push([x+r*Math.cos(a),y+r*Math.sin(a),-u])}});return o};
const cam=G(k.scene,0,16,84),D=k.led={};
/* faces. Local axes: Lf x = u (side with the LCD), R x = -u ... see F */
const FR=F(cam,0,0,0,[1,0,0],[0,1,0]),BK=F(cam,0,0,-102,[-1,0,0],[0,1,0]);
const LS=(x,u=0,y=0)=>F(cam,x,y,-u,[0,0,1],[0,1,0]);/* LCD side, looking at -x: local x = -u */
const RS=(x,u=0,y=0)=>F(cam,x,y,-u,[0,0,-1],[0,1,0]);/* media side: local x = u */
const UP=y=>F(cam,0,y,0,[0,0,1],[1,0,0]),DN=y=>F(cam,0,y,0,[0,0,-1],[1,0,0]);
const X=u=>-u,pt=(id,o,x)=>k.part(id,o,x);
const hole=(p,x,y,r=3.2,c=nik)=>{const g=G(p,x,y,0);g.add(ring(r+1,r,.35,c));put(g,cyl(r,.12,dk),0,0,0);for(const q of [r*.9,r*.8])put(g,ring(q,q-.12,.16,'#3b3e40'),0,0,.05);return g},scr=(p,x,y,z=0,r=2.2)=>{const g=G(p,x,y,z);g.add(ring(r+.8,r,.16,bd));g.add(cyl(r,.35,steel));put(g,cyl(r*.5,.08,dk,{seg:6}),0,0,.33);return g};
const fit=(p,s,h,x,y,w,o={})=>{const t=txt(s,h,{w:900,...o});if(w)t.scale.x*=w/(t.geometry.parameters.width*t.scale.x/S);if(o.a)t.rotation.z=o.a;put(p,t,x,y,o.z??.1);return t};
/* flat body: outline [X,u], from y0 down over h */
const plan=(q,y0,h,m=blk,b=.5)=>{const g=F(cam,0,y0,0,[1,0,0],[0,0,1]);g.add(plate(q.map(([a,u])=>[a,-u]),h,m,b));return g};
const arrow=(p,x,y,a,s=1,z=.1,c=INK)=>{const o=ink(new T.ShapeGeometry(k.shape([[-1.5,1.7],[2,0],[-1.5,-1.7],[-.5,0]].map(([m,n])=>[m*S*s,n*S*s]))),c);o.rotation.z=a;return put(p,o,x,y,z)};
/* diagonal stripes, w x h, with room for holes and texts */
const hatch=(w,h,cut)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const g=c.getContext('2d'),p=768/w;g.strokeStyle='#dfe3e2';g.lineWidth=1.5*p;for(let x=-c.height;x<768+c.height;x+=3.6*p){g.beginPath();g.moveTo(x,0);g.lineTo(x+c.height,c.height);g.stroke()}g.globalCompositeOperation='destination-out';cut&&cut(g,p,c);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;return o};


const gr=k.mat('#7f8385',{metalness:.7,roughness:.42}),wht=k.mat('#c9cccb',{roughness:.6}),fuzz=k.mat('#050505',{roughness:1});
/* body slab seen from the side: outline [u,y], from x0 to x1 */
const side=(q,x0,x1,m=blk,b=.4,holes)=>{const s=k.shape(q.map(([u,y])=>[u*S,y*S]));for(const h of holes||[])s.holes.push(new T.Path(h.map(([u,y])=>new T.Vector2(u*S,y*S))));const g=F(cam,x0,0,0,[0,0,-1],[0,1,0]);g.add(k.ext(s,(x1-x0)*S,m,b*S));return g};
/* striped label with rounded corners */
const lab=(p,w,h,x,y,z,o={})=>{const c=document.createElement('canvas'),P=Math.min(16,900/Math.max(w,h));c.width=w*P;c.height=h*P;const g=c.getContext('2d'),r=(o.r??1.6)*P;const path=()=>{g.beginPath();g.moveTo(r,0);g.arcTo(c.width,0,c.width,c.height,r);g.arcTo(c.width,c.height,0,c.height,r);g.arcTo(0,c.height,0,0,r);g.arcTo(0,0,c.width,0,r);g.closePath()};g.fillStyle='#d9dcdb';g.save();if(o.shape){g.beginPath();o.shape.forEach(([a,b],i)=>g[i?'lineTo':'moveTo']((a-x+w/2)*P,(h/2-(b-y))*P));g.closePath()}else path();g.clip();g.fillRect(0,0,c.width,c.height);g.strokeStyle='#0b0c0d';const s=(o.s||2.4)*P;g.lineWidth=s;const m=o.m||1;for(let q=-c.height*2;q<c.width+c.height*2;q+=s*2.83){g.beginPath();g.moveTo(q,m>0?c.height:0);g.lineTo(q+c.height,m>0?0:c.height);g.stroke()}g.strokeStyle='#d9dcdb';g.lineWidth=.9*P;if(o.shape){g.beginPath();o.shape.forEach(([a,b],i)=>g[i?'lineTo':'moveTo']((a-x+w/2)*P,(h/2-(b-y))*P));g.closePath()}else path();g.stroke();g.restore();o.cut&&o.cut(g,P,(a,b)=>[(a-x+w/2)*P,(h/2-(b-y))*P]);const t=new T.CanvasTexture(c);t.anisotropy=8;const e=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,color:'#c8c8c8'}));e.userData.ink=1;put(p,e,x,y,z);return e};
const gap=(g,P,at,x,y,r)=>{g.fillStyle='#0b0c0d';const [a,b]=at(x,y);g.beginPath();g.arc(a,b,r*P,0,7);g.fill()},gapR=(g,P,at,x,y,w,h)=>{g.fillStyle='#0b0c0d';const [a,b]=at(x-w/2,y+h/2);g.fillRect(a,b,w*P,h*P)};
const star=(p,x,y,r,z,c=INK)=>{const s=[];for(let n=0;n<=10;n++){const a=PI/2+n*PI/5,q=n%2?r*.42:r;s.push([x+q*Math.cos(a),y+q*Math.sin(a)])}line(p,s,.42,z,c)};
const chev=(p,x,y,a,s,z)=>{const c=Math.cos(a),d=Math.sin(a);line(p,[[-1.9,2],[2.2,0],[-1.9,-2],[-.5,0],[-1.9,2]].map(([m,n])=>[x+s*(m*c-n*d),y+s*(m*d+n*c)]),.55,z)};
const ph=(p,x,y,r,c,id)=>{const g=hole(p,x,y,r,c);id&&pt(id,g,{n:[0,0,1]});return g};
/* text along a circle: a0 = middle, sp = total angle */
const arc=(p,s,h,r,a0,sp,dn,z,color=INK)=>{const g=[...s].map(q=>q==' '?null:txt(q,h,{w:900,sx:1.05,color})),w=g.map(t=>t?t.geometry.parameters.width*t.scale.x/S+.35:h*.55),W=w.reduce((a,b)=>a+b);let c=0;g.forEach((t,i)=>{const e=(a0+(dn?1:-1)*((c+w[i]/2)/W-.5)*sp)*PI/180;c+=w[i];if(!t)return;t.rotation.z=e+(dn?PI/2:-PI/2);put(p,t,r*Math.cos(e),r*Math.sin(e),z)})};
/* connectors */
const bnc=(p,id,x,y)=>{const g=G(p,x,y,0);g.add(ring(7.2,5.4,.7,bd));g.add(cyl(5.4,2.6,nik,{seg:28}));put(g,ring(4.85,3.6,13.4,nik),0,0,0);put(g,cyl(3.6,9.6,'#b9913c'),0,0,0);put(g,ring(2.2,1.7,3,gold),0,0,9.4);put(g,cyl(.6,3.2,gold),0,0,9.4);for(const s of [-1,1]){const l=cyl(1,1.6,nik);l.rotation.x=s*-PI/2;put(g,l,0,s*4.6,10.6)}pt(id,g);return g};
const lem=(p,id,x,y,r,n,o=2.4,key=1)=>{const g=G(p,x,y,0);g.add(ring(r+1.3,r,.5,bd));g.add(ring(r,r*.72,o,nik));g.add(cyl(r*.72,.3,dk));put(g,cyl(r*.56,o*.75,'#8a7440'),0,0,0);for(let i=0;i<n;i++){const z=n>6&&i==n-1,q=(n==2?i*PI:n==4?PI/4+i*PI/2:i/(n>6?n-1:n)*PI*2+PI/2);put(g,cyl(r*.085,.4,gold,{seg:10}),z?0:Math.cos(q)*r*.33,z?0:Math.sin(q)*r*.33,o*.75)}for(let i=0;i<4;i++)put(g,rot(box(r*.16,r*.16,o+.12,bd),i*PI/2),Math.cos(i*PI/2)*r*.9,Math.sin(i*PI/2)*r*.9,0);pt(id,g);return g};
const scr2=(p,x,y,z=0,r=2.2)=>scr(p,x,y,z,r);
/* the RED skull as white outlines, 24 mm high at scale 1 */
const skull=(p,x,y,s,z=.1,w=.4)=>{const e=G(p,x,y,z),q=(P,m)=>P.map(([a,b])=>[m*(a-858)/40.2*s,(537-b)/40.2*s]);for(const m of [-1,1]){for(const P of [[[640,115],[718,85],[686,420]],[[615,140],[672,543],[632,545],[578,577],[600,755],[625,777],[718,777],[757,742],[727,805],[612,872],[545,552],[620,512],[535,518],[487,272],[540,195]],[[457,295],[457,425],[508,518],[480,400]],[[484,635],[440,750],[548,890],[580,890],[530,605],[524,735],[508,735]],[[722,830],[650,890],[672,930],[680,1020]]])line(e,q([...P,P[0]],m),w,0);for(const P of [[[858,57],[750,70],[705,535],[790,600],[858,380]],[[858,470],[820,620],[825,685],[792,705],[708,1020],[858,1020]],[[858,710],[788,800],[788,885],[805,900],[858,860]]])line(e,q(P,m),w,0)}return e};
const mir=q=>q.map(([a,b])=>[-a,b]);
/* outline with holes, from z0 to z1 */
const slab=(p,q,z0,z1,o={})=>{const s=k.shape(q.map(([x,y])=>[x*S,y*S]));for(const [x,y,r] of o.holes||[]){const c=new T.Path;c.absarc(x*S,y*S,r*S,0,PI*2,true);s.holes.push(c)}return put(p,k.ext(s,(z1-z0)*S,o.m||blk,(o.b??.5)*S),0,0,z0)};
const box4=(x0,x1,y0,y1,r=2)=>rr(x0,x1,y0,y1,r,0,4).map(([x,y])=>[x,y]);

/* many boxes in one mesh: [w,h,d,x,y,z,turn] */
const many=(p,l,m)=>{const a=[],b=[],e=new T.Euler,M=new T.Matrix4,q=new T.Quaternion,v=new T.Vector3;for(const [w,h,d,x,y,z,t=0] of l){const g=new T.BoxGeometry(w*S,h*S,d*S).toNonIndexed();M.compose(v.set(x*S,y*S,z*S),q.setFromEuler(e.set(0,0,t)),new T.Vector3(1,1,1));g.applyMatrix4(M);a.push(...g.attributes.position.array);b.push(...g.attributes.normal.array);g.dispose()}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('normal',new T.Float32BufferAttribute(b,3));return put(p,k.mesh(g,m))};
/* RAVEN: ribs, 2 mm apart. cut = circles [x,y,r] and rectangles [x0,x1,y0,y1] that stay free; across = 1 for ribs along x */
const spans=(x,y0,y1,cut)=>{let l=[[y0,y1]];for(const c of cut||[]){let a,b;if(c.length==3){const d=c[2]**2-(x-c[0])**2;if(d<=0)continue;a=c[1]-Math.sqrt(d);b=c[1]+Math.sqrt(d)}else{if(x<c[0]||x>c[1])continue;a=c[2];b=c[3]}l=l.flatMap(([m,n])=>b<=m||a>=n?[[m,n]]:[[m,a],[b,n]].filter(([i,j])=>j-i>.6))}return l};
const ribs=(p,x0,x1,y0,y1,o={})=>{const l=[],n=Math.floor((x1-x0)/2),q=(x0+x1)/2-(n-1);for(let i=0;i<n;i++)for(const [a,b] of spans(q+i*2,y0,y1,o.cut))l.push([1.1,b-a,.45,q+i*2,(a+b)/2,.2]);return many(p,l,blk)};
const groove=(p,x0,x1,y0,y1,o={})=>{const l=[],d=[],n=Math.floor((x1-x0)/2),q=(x0+x1)/2-(n-1);for(let i=0;i<n;i++)for(const [a,b] of spans(q+i*2,y0,y1,o.cut)){const x=q+i*2,y=(a+b)/2;o.across?l.push([b-a,.9,.02,y,x,.01]):l.push([.9,b-a,.02,x,y,.01])}return many(p,l,fuzz)};

/* ================= brain: body ================= */
side([[2.5,47.4],[102,47.4],[102,-68],[80,-68],[80,-95.6],[2.5,-95.6]],-45,45,blk,.5);
cam.add(solid([rr(-44.4,44.4,-95.3,47.35,2,0),rr(-45,45,-95.9,47.95,2.4,.6),rr(-45,45,-95.9,47.95,2.4,3)],blk,.9));
cam.add(solid([rr(-45,45,38,47.95,1.4,3),rr(-45,45,38,47.95,1.4,101.4),rr(-44.4,44.4,38.6,47.35,1.2,102)],blk,.9));
/* side panels */
{const q=[[3,40.6],[101,40.6],[101.6,40],[101.6,-67],[80,-67],[80,-95],[3,-95]];side(q,45,51.8,blk,1.1);
 side([[3,38.4],[80,38.4],[80,-95],[3,-95]],-52.3,-45,blk,1.1);
 for(const s of [-1,1]){for(const y of [36.7,-91.7])scr(F(cam,s*48.6,0,-2.9,[1,0,0],[0,1,0]),0,y,0,1.7);const g=F(cam,s*48.6,0,s>0?-101.7:-80.1,[-1,0,0],[0,1,0]);if(s>0){for(const y of [36.8,-63.5])scr(g,0,y,0,1.7);scr(F(cam,48.6,0,-80.1,[-1,0,0],[0,1,0]),0,-91.6,0,1.7)}else for(const y of [35,-91.6])scr(g,0,y,0,1.7)}}

/* ================= brain: top (drawing of the top view, MONSTRO guide PDF p. 196) ================= */
{const Z=UP(48.02),up=t=>rot(t,-PI/2),say=(p,t,h,u,x,w,z,color)=>{const g=G(p,X(u),x,0);g.rotation.z=-PI/2;fit(g,t,h,0,0,w,{w:900,z,...(color?{color}:{})})};
 /* first monitor port */
 {const h=G(Z);lab(h,7.7,72,X(14),0,.05,{cut:(g,P,at)=>{gapR(g,P,at,X(14),0,7.7,25);for(const s of [-1,1]){gap(g,P,at,X(14),s*32,3.4);gapR(g,P,at,X(14),s*17.5,3.2,11)}}});say(h,'ATTACH',2,14,17.5,9.4,.1);say(h,'MONITOR',2,14,-17.5,9.8,.1);for(const s of [-1,1]){ph(h,X(14),s*32,2.1,nik,'m4');for(const [a,b,c] of [[-4.9,0,0],[4.9,0,PI],[0,s*5.2,s*PI/2+PI]])tri(h,X(14)+a,s*32+b,1,c)}
  const c=G(h,X(14),0,.05);c.add(rb(8,23.6,1.2,1.6,bd,.4));put(c,rb(5.6,20.4,.1,.8,dk,.02),0,0,1.2);for(let i=0;i<14;i++)for(const x of [-1.4,1.4])put(c,cyl(.52,.4,gold,{seg:10}),x,-9.1+i*1.4,1.2);pt('port1',c)}
 for(const s of [-1,1])for(const u of [9.8,96.7])scr(Z,X(u),s*39,0,2.3);
 /* threads: 9 mm apart */
 for(const [u,q] of V.raven?[[25,[-18,18]],[35,[-27,27]]]:[[25,[-36,-27,-18,-9,0,9,18,27,36]],[35,[-36,-27,-18,18,27,36]]])for(const x of q)pt('t14',hole(Z,X(u),x,3.1,bd),{n:[0,0,1]});
 for(const s of [-1,1])pt(V.raven?'t14':'t38',hole(Z,X(95),s*27,3.1,bd),{n:[0,0,1]});
 say(Z,'1/4-20',2.6,99.3,0,10.6,.08);for(const s of [-1,1])line(Z,[[X(99.3),s*6.4],[X(99.3),s*20.6],[X(96),s*22.8]],.4);
 /* focal plane marks */
 for(const s of [-1,1]){const c=[];for(let i=0;i<=20;i++)c.push([X(20.8)+1.3*Math.cos(i/10*PI),s*41.4+1.2*Math.sin(i/10*PI)]);line(Z,c,.35);line(Z,[[X(18.8),s*41.4],[X(22.8),s*41.4]],.35);line(Z,[[X(26.1),s*40.2],[X(26.1),s*43.2]],.5)}
 if(V.raven)line(Z,[[X(25),-43.6],[X(25),43.6]],.3,.04);
 /* port of the top handle */
 {const h=G(Z);lab(h,8.3,21.6,X(35.2),0,.05,{cut:(g,P,at)=>{gapR(g,P,at,X(35),0,6.4,12.4);for(const s of [-1,1])gap(g,P,at,X(38.7),s*8,2.6)}});for(const s of [-1,1])put(h,cyl(2.1,.1,dk),X(38.7),s*8,.05);const c=G(h,X(35),0,.05);c.add(rb(5.6,11.4,.9,2.6,bd,.2));for(const y of [-3.1,0,3.1])put(c,cyl(1.2,.5,gold),0,y,.8);pt('hport',c)}
 /* two fans under a grille */
 {const f=G(Z,X(67.5),0,0),U=u=>X(u)+67.5,out=(d)=>[[U(41.6+d),-38+d],[U(41.6+d),38-d],[U(45.6),42-d],[U(84.7),42-d],[U(88.7-d),38-d],[U(88.7-d),25-d],[U(96.4-d),18.5-d],[U(96.4-d),-18.5+d],[U(88.7-d),-25+d],[U(88.7-d),-38+d],[U(84.7),-42+d],[U(45.6),-42+d]];
  const q=k.shape(out(0).map(([a,b])=>[a*S,b*S]));for(const s of [-1,1]){const c=new T.Path;c.absarc(0,s*20.5*S,20*S,0,PI*2,true);q.holes.push(c)}
  for(const s of [-1,1])put(f,cyl(20.2,.05,dk),0,s*20.5,.02);f.add(k.ext(q,.9*S,blk,.2*S));
  line(f,[...out(.8),out(.8)[0]],.25,.96,'#3a3d3f');
  lab(f,49.6,78.4,U(69.2),0,1,{s:1.7,shape:[[U(44.4),-39.2],[U(44.4),39.2],[U(56),39.2],[U(59),0],[U(70),16],[U(88),21],[U(94),17],[U(94),-17],[U(88),-21],[U(70),-16],[U(59),0],[U(56),-39.2]].filter((_,i)=>i!=10),cut:(g,P,at)=>{gapR(g,P,at,U(47.9),0,3,20);gapR(g,P,at,U(90),0,3,26);for(const s of [-1,1]){g.save();g.globalCompositeOperation='destination-out';const [x,y]=at(0,s*20.5);g.beginPath();g.arc(x,y,20.4*P,0,7);g.fill();g.restore()}}});
  say(f,'INTAKE FANS',2,U(47.9)*-1,0,18.6,1.06);say(f,'DO NOT OBSTRUCT!',2,-U(90),0,24.4,1.12);
  {const t=G(f,U(82.8),0,1.04);t.rotation.z=-PI/2;const o=ink(new T.ShapeGeometry(k.shape([[-3.2,-2.4],[3.2,-2.4],[0,3]].map(([a,b])=>[a*S,b*S]))),'#0b0c0d');put(t,o,0,0,0);line(t,[[-3,-2.3],[3,-2.3],[0,2.8],[-3,-2.3]],.5,.02);fit(t,'!',3,0,-.5,0,{w:800,z:.03})}
  for(const s of [-1,1]){const g=G(f,0,s*20.5,0);g.add(ring(20,19,1.2,blk));g.add(ring(13.4,12.8,.7,bd));g.add(cyl(9.5,.8,bd));for(let i=0;i<8;i++){const a=(i+.5)/8*PI*2;put(g,rot(rb(2.4,2.8,.1,.7,dk,.02),a),6.8*Math.cos(a),6.8*Math.sin(a),.8)}put(g,ring(1.8,1.3,.3,key),0,0,.8);
   for(let i=0;i<9;i++){const a=i/9*PI*2,P=[];for(let j=0;j<=6;j++){const r=9.4+j*1.65,t=a+j*.13*s;P.push([r*Math.cos(t),r*Math.sin(t)])}for(let j=0;j<6;j++){const [m,n]=[P[j],P[j+1]],o=box(Math.hypot(n[0]-m[0],n[1]-m[1])+.5,1,1,blk);o.rotation.z=Math.atan2(n[1]-m[1],n[0]-m[0]);put(g,o,(m[0]+n[0])/2,(m[1]+n[1])/2,.1)}}}
  pt('fanin',f,{n:[0,0,1]})}}

/* ================= brain: bottom (drawing of the bottom view, MONSTRO guide PDF p. 196) ================= */
if(V.bottom){const B=DN(-95.95),say=(t,h,u,x,w,a=PI/2)=>{const g=G(B,u,x,0);g.rotation.z=a;fit(g,t,h,0,0,w,{w:900})};
 lab(B,50,14.4,38.5,0,.04,{s:2,shape:[[13.8,-2.4],[15.8,-4.6],[18.6,-5.3],[26,-5.3],[28.4,-7],[56.6,-7],[61.4,-5],[63.4,-1.6],[63.4,1.6],[61.4,5],[56.6,7],[28.4,7],[26,5.3],[18.6,5.3],[15.8,4.6],[13.8,2.4]],cut:(g,P,at)=>{gap(g,P,at,19,0,4.3);gap(g,P,at,31.5,0,6);gap(g,P,at,56.5,0,6)}});
 pt('tri14',hole(B,19,0,3.1),{n:[0,0,1]});[31.5,56.5].forEach((u,i)=>pt('tri38'+(i+1),hole(B,u,0,4.7),{n:[0,0,1]}));
 for(const [u,t,h] of [[19,'1/4-20',3.4],[31.5,'3/8-16',5],[56.5,'3/8-16',5]]){say(t,2.8,u,16,10.4);for(const s of [-1,1])line(B,[[u+s*h,h>4?7.6:6],[u+s*h,15.6],[u+s*2.2,15.6]],.35)}
 line(B,[[19,-6],[19,-15.8],[21,-15.8]],.35);line(B,[[29.6,-15.8],[31.5,-15.8],[31.5,-7.6]],.35);line(B,[[31.5,-15.8],[40,-15.8]],.35);line(B,[[48,-15.8],[56.5,-15.8],[56.5,-7.6]],.35);say('12.5mm',1.7,25.3,-15.8,7.6,0);say('25mm',1.7,44,-15.8,6.4,0);
 scr(B,5.9,2.9,0,2.4);for(const s of [-1,1]){for(const u of [11,17])scr(B,u,s*35,0,2.4);scr(B,68.7,s*39,0,2.4)}
 rect(B,67.6,-20.5,14.9,28.9,.05,'#34383a',.3)}
/* sloping edge above the control side, with the size of the sensor on some cameras */
cam.add(solid([4,79].map(u=>[[-53.5,36.9],[-45,36.9],[-45,40.8],[-49.6,40.8]].map(([x,y])=>[x,y,-u])),blk,.9));
if(V.small){const c=Math.SQRT1_2,g=F(cam,-51.6,38.9,-(V.smallU||13.7),[0,0,1],[c,c,0]);put(g,outline(V.small,V.smallW||19,2.9,5),0,0,.06)}

/* ================= RAVEN: front with the built-in Canon mount (drawings p. 193, 195, 197) ================= */
if(V.raven){
 cam.add(solid([rr(-44,44,-95.3,47.35,1.6,-1.2),rr(-45,45,-95.9,47.95,2.4,-.2),rr(-45,45,-95.9,47.95,2.4,1)],blk,.9));
 const g=G(FR,0,0,1.2),TB=[34,46,-9,9];const RC={cut:[[0,0,41],TB,[0,-67.1,19.6],[-29,-23,-57.6,-49.8],[23,29,-57.6,-49.8],[-5.6,5.6,-47.4,-42.8]]};ribs(g,-43.4,43.4,-94.6,46.6,RC);groove(g,-42.4,42.4,-94.6,46.6,RC);
 const slots=(x,y,n,h,id)=>{const m=G(g,x,y,0);m.add(rb((n-1)*2+2.4,h+1.2,.3,.6,blk,.1));for(let i=0;i<n;i++)for(let j=0;j<(h>5?3:2);j++){const q=h>5?3:2;put(m,rb(.8,h/q-.5,.1,.35,dk,.02),(i-(n-1)/2)*2,(j-(q-1)/2)*h/q,.3)}id&&pt(id,m)};slots(26,-53.7,3,7,'mic1');slots(-26,-53.7,3,7,'mic2');slots(0,-45.1,5,3.8);
 /* collar, sensor and filter */
 const mt=G(g);mt.add(ring(39,28,5.4,blk));put(mt,ring(38,28,1.2,bd),0,0,5.3);
 {const c=k.shape([[30,-9],[43.6,-9],[44.9,-7.6],[44.9,7.6],[43.6,9],[30,9]].map(([x,y])=>[x*S,y*S]));put(mt,k.ext(c,5.2*S,blk,.4*S))}
 put(mt,cyl(28,.2,bd),0,0,0);
 {const l=G(mt,0,0,.2),q=k.shape(rr(-22.6,22.6,-15.3,16.4,5,0).map(([x,y])=>[x*S,y*S]));q.holes.push(k.shape(rr(-16.2,16.2,-10,10,1,0).map(([x,y])=>[x*S,y*S])));l.add(k.ext(q,2*S,bd,.3*S));put(l,frame(24.6,12.4,.4,.7,.8,key),0,0,.4);pt('olpf',l,{at:[-19*S,0,2*S]});const se=G(l,0,0,.05);se.add(box(32.4,20,.1,'#050506'));put(se,box(V.sensor[0],V.sensor[1],.08,k.mat('#14121f',{metalness:.5,roughness:.22})),0,0,.08);pt('sensor',se)}
 /* bayonet */
 const by=G(mt);by.add(ring(34.2,27.3,17.6,steel));put(by,ring(34.1,32.6,.25,nik),0,0,17.5);put(by,ring(32.4,27.4,.2,nik),0,0,17.5);
 const lug=(a0,a1)=>{const q=[];for(let i=0;i<=16;i++){const t=(a0+(a1-a0)*i/16)*PI/180;q.push([27.6*Math.cos(t)*S,27.6*Math.sin(t)*S])}for(let i=16;i>=0;i--){const t=(a0+(a1-a0)*i/16)*PI/180;q.push([26*Math.cos(t)*S,26*Math.sin(t)*S])}put(by,k.ext(k.shape(q),1.6*S,nik,.1*S),0,0,15.4)};lug(39.4,101.5);lug(159.3,215);lug(272,333.7);
 {const o=ink(new T.CircleGeometry(.95*S,18),'#c4201a');put(by,o,0,29.8,17.78);const w=ink(new T.PlaneGeometry(1.7*S,1.7*S));w.rotation.z=-22.4*PI/180;put(by,w,11.4,27.5+.05,17.78)}
 pt('mount0',by,{at:[-30*S,8*S,17.6*S]});pt('lpin',put(by,cyl(1.15,1.2,nik),29.7,0,17.6));
 {const q=[],n=12;for(let i=0;i<=n;i++){const t=(-90-25+50*i/n)*PI/180;q.push([25.9*Math.cos(t),25.9*Math.sin(t)])}for(const [x,y] of [[9.4,-19.2],[8.4,-18.6],[4,-19.9],[0,-20.3],[-4,-19.9],[-8.4,-18.6],[-9.4,-19.2]])q.push([x,y]);const c=G(mt);c.add(plate(q,13,bd,.3));for(const x of [-8.1,-6,-3.9,-.3,1.9,4.2,6.4,8.5])put(c,cyl(.6,.5,gold,{seg:12}),x,-22.4+x*x*.02,13);pt('mpins',c)}
 /* locking ring with its knurling, and the button that lets the lens go */
 {const l=G(mt,0,0,6.5);l.add(ring(38.7,34.4,9.4,bd));const t=[];for(let i=0;i<116;i++){const a=i/116*PI*2;for(let j=0;j<5;j++)t.push([1.1,1.25,1.45,38.8*Math.cos(a),38.8*Math.sin(a),1.05+j*1.82,a])}many(l,t,blk);line(l,[[-3.1,35],[-2.9,37.2]],.6,9.46);pt('lockring',l,{at:[-27.6*S,27.6*S,9.4*S]})}
 {const b=G(g,42,0,5.2);b.add(rb(3.2,3.4,4,.6,bd,.2));const t=[],c=put(b,rb(4.6,13.2,4.4,1.2,bd,.4),.6,0,2.4);for(let i=0;i<6;i++)for(let j=0;j<3;j++)t.push([1,1.1,.4,-1.4+j*1.4,-4.6+i*1.85,4.6,PI/4]);many(c,t,key);pt('lensrel',b,{press:.04,zoom:8,at:[1*S,0,7*S]})}
 {const b=G(g,0,-67.1,0);b.add(cyl(17,1.2,wht));put(b,ring(17.4,16.8,.5,bd),0,0,.9);put(b,ring(11.3,11,.1,bd),0,0,1.18);for(let i=0;i<14;i++){const a=i/14*PI*2;line(b,[[8.6*Math.cos(a),8.6*Math.sin(a)],[11.1*Math.cos(a+.5),11.1*Math.sin(a+.5)]],.35,1.26,'#1c1d1e')}put(b,cyl(8.6,1.4,red,{top:7.8}),0,0,1.1);arc(b,'RED DIGITAL CINEMA',2.9,14.1,90,176,0,1.3,'#0b0c0d');arc(b,V.badge,3.7,14.1,270,74,1,1.3,'#0b0c0d')}
 /* grooves of the other sides */
 groove(UP(48),-42,42,-101,-1.5,{across:1});
 {const q=RS(51.8),h=[14,88,20.5,33.8];groove(q,4,80,-94,38,{cut:[h,[26,33,-100,-70]]});groove(q,81,101,-66,38,{cut:[h]});groove(F(cam,67.3,0,0,[1.2/69,0,-1],[0,1,0]),10.5,75,-62,7.6,{cut:[[13.4,5.7,3.4],[72,5.7,3.4],[13.4,-59.7,3.4],[72,-59.7,3.4],[24.6,27.6,-12,20]]})}
 groove(LS(-45.05),-101,-81.5,-66,37.5);groove(LS(-52.32),-79,-4,31,36);groove(LS(-52.32),-79,-48,-94,-36,{cut:[[-66,-50,11]]});groove(LS(-52.32),-47,-4,-94,-86);
 if(model=='brain')groove(BK,-43,43,-66,46);
}else
/* ================= brain: front ================= */
{const f=.05;put(FR,outline(V.name,60.8,5.4,4),0,42.1,.14);
 for(const s of [-1,1])for(const y of [30,-30])arrow(FR,s*42,y,s>0?PI:0,.9,.12);for(const s of [-1,1]){arrow(FR,s*33.7,38.2,-PI/2,.9,.12);arrow(FR,s*33.7,-38.4,PI/2,.9,.12)}
 const g=G(FR,0,0,f);g.add(rb(80,72,.4,1,bd,.1));pt('mount0',g,{at:[-36*S,14*S,.4*S]});
 put(g,rb(68.4,53,.5,13,blk,.1),0,.3,.4);put(g,frame(66,50.6,.4,1,12,key),0,.3,.8);
 const [ow,oh]=V.olpf||[38.7,22],lp=G(g,0,0,.8);{const q=k.shape(rr(-Math.max(25,ow/2+3),Math.max(25,ow/2+3),-18.6,18.2,4,0).map(([x,y])=>[x*S,y*S])),h=k.shape(rr(-ow/2,ow/2,-oh/2,oh/2,1.6,0).map(([x,y])=>[x*S,y*S]));q.holes.push(h);lp.add(k.ext(q,1.1*S,bd,.2*S))}put(lp,frame(ow+2,oh+2,.3,.7,2,key),0,0,1.05);pt('olpf',lp,{at:[-(ow/2+3.4)*S,0,S]});
 const se=G(g,0,0,.9);se.add(box(Math.max(ow,V.sensor[0])+.4,Math.max(oh,V.sensor[1])+.4,.1,'#050506'));put(se,box(V.sensor[0],V.sensor[1],.08,k.mat('#14121f',{metalness:.5,roughness:.22})),0,0,.08);pt('sensor',se);
 {const c=G(g,0,31.5,.4);c.add(cyl(4.4,.8,bd));put(c,cyl(1.7,.1,dk,{seg:6}),0,-.4,.8);const t=txt('OLPF',1.5,{w:700});put(c,t,0,2.6,.86);line(c,[[2.6,-.3],[4,-.3]],.35,.86);pt('olpflock',c);for(const s of [-1,1]){const l=G(g,s*6.6,33.2,.5);line(l,[[-1,-1],[1,-1],[1,.4],[-1,.4],[-1,-1]],.3,0);line(l,s<0?[[-1,.4],[-1,1.6],[-2.2,1.6],[-2.2,.8]]:[[-.7,.4],[-.7,1.5],[.7,1.5],[.7,.4]],.3,0)}}
 {const c=G(g,0,-32.5,.4);c.add(rb(32,4.6,.8,2.2,bd,.3));for(let i=0;i<12;i++)put(c,cyl(.85,.5,gold,{seg:12}),-14+i*2.545,0,.7);pt('mpins',c)}
 for(const s of [-1,1])for(const t of [-1,1]){const q=G(g,s*33.65,t*29.9,.4);q.add(ring(4,2.4,.3,key));q.add(ring(2.4,1.9,.3,nik));put(q,cyl(1.9,.1,dk),0,0,.02);pt('mthread',q)}for(const [x,y] of [[26,31.5],[-24,-32.5]])pt('locpin',put(g,cyl(2,2,nik),x,y,.4));
 /* lower panel */
 {const p=G(FR,0,0,f);p.add(plate([[-40.3,-49],[-36,-40.4],[36,-40.4],[40.3,-49],[40.3,-86],[36,-91.6],[-36,-91.6],[-40.3,-86]],2.6,blk,1));const z=2.65;put(p,rb(17,5.4,.4,1.6,bd,.15),0,-45.1,z);for(let i=-3;i<=3;i++)put(p,cyl(.75,.1,dk),i*2.05,-45.1,z+.4);
  for(const [s,id] of [[1,'mic1'],[-1,'mic2']]){const m=G(p,s*30.6,-54.2,z);m.add(rb(18,11,.4,.8,bd,.15));for(let r=0;r<5;r++)for(let c=0;c<8;c++)put(m,cyl(.62,.1,dk,{seg:10}),-7.4+c*2.1+(r%2?.5:0),-3.8+r*1.9,.4);pt(id,m)}
  const b=G(p,0,-66,z);b.add(cyl(17.3,1.2,wht));put(b,ring(17.4,16.8,.3,bd),0,0,1.1);put(b,ring(13.2,12.9,.1,bd),0,0,1.18);for(let i=0;i<14;i++){const a=i/14*PI*2;line(b,[[10*Math.cos(a),10*Math.sin(a)],[13*Math.cos(a+.55),13*Math.sin(a+.55)]],.35,1.26,'#1c1d1e')}put(b,k.dome?cyl(10,1.4,red):cyl(10,1.4,red,{top:9.2}),0,0,1.1);
  arc(b,'RED DIGITAL CINEMA',2.7,15,90,170,0,1.3,'#0b0c0d');arc(b,V.badge,3.9,15,270,96,1,1.3,'#0b0c0d');pt('backfocus',scr(p,-7.5,-86.7,z,2.6))}
 /* cover for the lens mount, from the photo on p. 15 */
 if(V.cap!==false){const c=G(FR,0,0,.6);c.add(rb(80,72,4.6,1.6,blk,.8));put(c,rb(48,70,2.2,1,blk,.7),0,0,4.6);put(c,plate([[-40,14],[36,14],[40,10],[40,-10],[36,-14],[-40,-14]],3.4,blk,.8),0,2,5.6);for(const [q,x] of [['RED',0]]){const t=k.text(q,{h:20*S,color:'#0d0e0f',w:900});t.scale.x*=1.25;put(c,t,x,1.6,9.06);put(c,outline(q,54,17,5),x,2,9.1).material.opacity=.35}
  for(const s of [-1,1])for(const t of [-1,1])scr(c,s*33.65,t*29.9,4.6,3);k.extra('cap',c);pt('mcap',c,{at:[0,14*S,8*S]})}}

/* ================= brain: side with the cover or the SIDEKICK ================= */
const lamp=(p,m,o)=>{if(p)p.traverse(e=>{if(e.isMesh&&!e.userData.ink&&e.material.color){e.material.color.set(m?'#050505':o);e.material.roughness=1;e.material.emissive&&e.material.emissive.set(m||'#000').convertSRGBToLinear()}})};
k.lcdL=RedDSMC(V.menu);k.lcd0=k.lcdL.start({});
/* a hidden screen inside the body carries the state of the menu copy to the lamps */
{const s=k.screen(S,S,8,(c,w,h,st)=>{const z=st||{},on=z.pwr!==0,G1='#17a02c',R1='#e01b10',A1='#e08a10';lamp(D.pwr,on?z.boot?A1:G1:0,'#1c2a1e');lamp(D.rec,!on||z.med===0?0:z.rec?R1:z.fin?A1:G1,'#2a2c2e');lamp(D.med,!on||z.med===0?0:z.rec?R1:z.fin?A1:G1,'#2a2c2e');lamp(D.front,on&&z.rec&&z.med!==0&&z.evt!==0?R1:0,'#2a0605')});put(cam,s,0,-20,-50)}
{/* L-shaped cover plate */
 const L=(p,x0,x1)=>{const pin=(d,n)=>[[80-d,29.5-d],[80-d,(n?-27.4:-34.9)],[n?38:46,(n?-27.4:-34.9)],[n?38:46,-84.7+d],[2+d,-84.7+d],[2+d,29.5-d]];const ring3=(x,d,n)=>pin(d,n).map(([u,y])=>[x,y,-u]);const m=[ring3(x0,0,0),ring3(x0-.9,0,0),ring3(x1+.6,.4,1),ring3(x1,1.1,1)];
  /* solid() expects x, y in the first two places: build it in a turned group */
  const g=F(p,0,0,0,[0,0,1],[0,1,0]);g.add(solid(m.map(r=>r.map(([x,y,z])=>[z,y,-x])),blk,.9));return g};
 const cv=G(cam);L(cv,-52.3,-57.1);{const g=F(cv,-57.15,0,0,[0,0,1],[0,1,0]);for(const [u,y] of [[10,24],[75,24],[41,-79],[10,-79]])scr(g,X(u),y,0,2.4);skull(g,X(41),-2.4,1.74,.08,.45);put(g,outline('RED',26.6,6.8,9),X(20.4),-67,.1);const q=[];for(let i=0;i<=20;i++)q.push([X(26)+1.3*Math.cos(i/10*PI),25.4+1.7*Math.sin(i/10*PI)]);line(g,q,.35);line(g,[[X(26),22.6],[X(26),28.2]],.35);pt('cover',cv,{at:[-57.3*S,-30*S,-24*S],n:[-1,0,0]})}k.extra('sk',cv,true);
 /* DSMC2 SIDEKICK: sizes from the photo on p. 35, worked out with its four screws, which sit where those of the cover are */
 const sk=G(cam);L(sk,-52.3,-59.4);{const Z=F(sk,-59.45,0,0,[0,0,1],[0,1,0]);for(const [u,y] of [[10,24],[75,24],[41,-79],[10,-79]])scr(Z,X(u),y,0,2.3);
  {const g=G(Z,X(58.6),-2,0);g.add(rb(36.4,30,.4,1.4,bd,.15));g.add(put(g,rb(34.6,28.4,.1,.8,'#000',.02),0,0,.4));const s=k.screen(34.2*S,27.4*S,890,(c,w,h,st)=>{let q=k.lcd0;if(st&&st.lcd)try{q=JSON.parse(st.lcd)}catch(e){}k.lcdL.side(c,w,h,q)});put(g,s,0,0,.55);pt('lcd',g,{zoom:6,az:0})}
  {line(Z,[[X(76.4),-17.6],[X(76.4),-22],[X(73.6),-22]],.35,.1);line(Z,[[X(41.4),-17.6],[X(41.4),-22],[X(44.4),-22]],.35,.1);['a','b','c','d'].forEach((q,i)=>{const u=[70.8,63.2,55.3,47.1][i],b=G(Z,X(u),-22,0);b.add(ring(2.9,2.45,.3,bd));put(b,cyl(2.4,.8,key),0,0,0);put(b,txt(q.toUpperCase(),2.3,{w:700}),0,0,.86);pt('k'+q,b,{press:.03,zoom:5});if(i<3)line(Z,[[X(u-3),-22],[X(u-5),-22]],.35,.1)})}
  {const g=G(Z,X(24.8),-3,0);g.add(cyl(16,1.2,blk));const w=G(g,0,0,1.1);w.add(ring(13,8.4,2.4,bd));for(let i=0;i<40;i++){const a=i/40*PI*2,o=box(2.6,1,.5,key);o.rotation.z=a;put(w,o,11.8*Math.cos(a),11.8*Math.sin(a),2.4)}pt('wheel',w,{at:[-11*S,0,3*S]});g.add(put(g,cyl(8.2,1.2,key),0,0,1.1));for(const [q,a] of [['up',PI/2],['down',-PI/2],['left',PI],['right',0]]){const b=G(g,5.8*Math.cos(a),5.8*Math.sin(a),2.3);b.add(cyl(1.7,.25,key));const e=G(b,0,0,.3);e.rotation.z=a;line(e,[[-.6,.9],[.5,0],[-.6,-.9]],.4,.05);pt('k'+q,b,{press:.02,zoom:4.6})}pt('kenter',put(g,cyl(2.9,1.6,nik,{top:2.5}),0,0,2.2),{press:.03,zoom:4.6});
   for(const s of [0,PI]){const a0=[];for(let i=0;i<=12;i++){const a=s-.42+i/12*.84;a0.push([14.6*Math.cos(a),14.6*Math.sin(a)])}line(g,a0,.4,1.3);for(const [i,o] of [[0,-PI/2],[12,PI/2]])tri(g,a0[i][0],a0[i][1],1,s+o+(i?.4:-.4),1.3)}}
  for(const [id,u,s] of [['kmenu',34.7,'MENU'],['kmode',19.1,'MODE']]){const b=G(Z,X(u),-30.4,0);b.add(ring(4.4,3.9,.4,bd));b.add(put(b,cyl(3.8,1,key),0,0,0));fit(b,s,1.8,0,0,5.8,{w:700,z:1.06});pt(id,b,{press:.03,zoom:5})}
  skull(Z,X(26),-50,1.1,.08,.35);put(Z,outline('RED',26,6.6,9),X(26),-68.4,.1);{const q=[];for(let i=0;i<=20;i++)q.push([X(27)+1.3*Math.cos(i/10*PI),25.4+1.7*Math.sin(i/10*PI)]);line(Z,q,.35);line(Z,[[X(27),22.6],[X(27),28.2]],.35)}}
 pt('sidekick',sk,{at:[-59.6*S,-70*S,-8*S],n:[-1,0,0]});k.extra('sk',sk);
 /* PWR/REC */
 {const g=G(LS(-52.35),X(66),-50,0);put(g,ring(11,10.7,.15,key),0,0,0);const b=G(g,0,0,.1);b.add(ring(7.4,6.4,1.2,bd));b.add(put(b,cyl(6.3,2.4,k.mat('#b3130c',{roughness:.3}),{top:5.2}),0,0,.2));pt('pwrrec',b,{press:.05,zoom:7});D.pwr=pt('pled',put(g,cyl(1.4,.5,'#1c2a1e'),0,11,.05));D.rec=pt('rled',put(g,cyl(1.4,.5,'#2a2c2e'),0,-11,.05));fit(g,'PWR',2.9,7.6,11,8.6,{w:600,z:.1});fit(g,'REC',2.9,7.2,-11,7.6,{w:600,z:.1})}}

/* ================= brain: side with the media bay ================= */
{const Q=RS(51.85);
 {const g=G(Q);put(g,rb(77.4,12.8,.6,2,bd,.2),50.8,27.1,-.1);lab(g,71,7.4,50.8,27.1,.55,{s:2,cut:(c,P,at)=>{gapR(c,P,at,51.2,27.1,24.6,7.4);for(const u of [19,28,74,83])gap(c,P,at,u,27.1,3.2)}});for(const u of [19,28,74,83]){ph(put(g,G(g),0,0,.55),u,27.1,2,nik,'m4');for(const s of [-1,1])tri(g,u,27.1+s*5,.9,-s*PI/2,.56)}const c=G(g,51.2,27.1,.5);c.add(rb(23,8.4,1.2,1.6,bd,.4));put(c,rb(20.4,5.6,.1,.8,dk,.02),0,0,1.2);for(let i=0;i<14;i++)for(const y of [-1.4,1.4])put(c,cyl(.52,.4,gold,{seg:10}),-9.1+i*1.4,y,1.2);pt('port2',c)}
 /* strip next to the media */
 if(V.raven){const g=G(Q);lab(g,5.6,49,80.3,-22.7,.06,{m:1,s:1.7,r:.4});for(const y of [2.4,-47.7])line(g,[[77.4,y],[101.4,y]],.4,.06);for(const y of [-1.9,-43.2])chev(g,87,y,PI,1,.08);put(g,plate([[101.7,-3.6],[93,-10.6],[93,-35.2],[101.7,-41.9]],.05,fuzz,.01),0,0,.02);pt('ssdlab',g,{at:[87*S,-22*S,0],n:[0,0,1]})}
 else{const g=G(Q);for(const y of [-3.8,-50])lab(g,21,6,90.8,y,.06,{m:-1});if(!V.raven){const t=txt('SSD',6.4,{w:900});t.rotation.z=PI/2;put(g,t,86.8,-27,.08)}for(const s of [-1,1])chev(g,87,-27-s*15.2,s*PI/2,1.2,.08);pt('ssdlab',g,{at:[87*S,-27*S,0],n:[0,0,1]})}
 /* M3 threads */
 {const g=G(Q);lab(g,24,12.4,29.3,-81.2,.05,{cut:(c,P,at)=>{for(const u of [19.31,39.31])gapR(c,P,at,u,-81.2,10,9)}});for(const [u,e] of [[19.31,-1],[39.31,1]]){put(g,rb(9.6,8.4,.3,.6,bd,.1),u,-81.2,0);const h=G(g,u,-81.2,.3);h.add(ring(2,1.45,.3,nik));put(h,cyl(1.45,.1,dk),0,0,.02);pt('m3',h,{n:[0,0,1]});for(const t of [-1,1])line(g,[[u-e*2,-81.2+t*6.2],[u+e*11.4,-81.2+t*6.2],[u+e*11.4,-81.2+t*2.2]],.3,.06);fit(g,'M3',2.4,u+e*11.4,-81.2,0,{w:600})}}
 /* media bay */
 cam.add(solid([rr(53,66,-66,12,4,5.3),rr(51.4,67.4,-67.4,13.2,4,8),rr(51.4,68.6,-67.4,13.2,4,77),rr(52.4,67.6,-66,12,4,79.6)].map(r=>r.map(([x,y,z])=>[x>64&&(y>9||y<-63)?x-1.6:x,y,z])),blk,.9));
 {const Y=F(cam,67.33,0,0,[1.2/69,0,-1],[0,1,0]),g=G(Y);for(const u of [13.4,72])for(const y of [5.7,-59.7])scr(g,u,y,0,2.2);put(g,outline('RED',59,14.4,8),42.6,-23,.12);if(V.side)put(g,outline(V.side,V.raven?50.5:58,V.raven?7.6:6.4,V.raven?9:4),42.6,V.raven?-37.7:-36.8,.12);line(g,[[26.1,13],[26.1,9]],.4);line(g,[[26.1,1.6],[26.1,-4]],.4);
  const h=G(g,26.1,5.7,.02);h.add(ring(2.6,1.6,.3,key));h.add(cyl(1.6,.1,dk));fit(h,'M3',1.4,0,3.2,0,{w:600,z:.05});pt('hookpt',h);const f=G(g,26.1,-8,0),c=[];for(let i=0;i<=20;i++)c.push([1.3*Math.cos(i/10*PI),1.7*Math.sin(i/10*PI)]);line(f,c,.35);line(f,[[0,-2.8],[0,2.8]],.35);pt('focalr',f,{n:[0,0,1]});pt('bay',g,{at:[42*S,-50*S,0]});
  const b=DN(-67.45),s=G(b,51,59,0);s.add(cyl(4.4,.7,bd));put(s,box(1.1,7.4,.12,dk),0,0,.7);pt('hookstore',s)}
 cam.add(solid([rr(46.4,65,-51.6,-2.4,3,-.6),rr(45,67,-52.6,-1.6,3,1.2),rr(45,67,-52.6,-1.6,3,9)],blk));
 {const f=F(cam,0,0,.6,[1,0,0],[0,1,0]);for(const [i,y] of [[1,-8.9],[2,-45.1]]){const b=G(f,56,y,0);b.add(ring(3.6,3,.3,bd));b.add(put(b,cyl(2.9,.9,key,{top:2.6}),0,0,0));fit(b,''+i,2.8,0,0,0,{w:800,z:.95});pt('ub'+i,b,{press:.04,zoom:6})}const b=G(f,56,-27.1,0);b.add(ring(7.2,6.2,.8,bd));b.add(put(b,cyl(6.1,2.2,k.mat('#b3130c',{roughness:.3}),{top:4.8}),0,0,0));pt('recfront',b,{press:.05,zoom:7});
  const q=F(cam,59.4,-54.9,-5.25,[1,0,0],[0,1,0]);q.add(put(q,rb(7.4,2.6,.4,1.2,bd,.1),0,0,0));D.front=pt('ledfront',put(q,rb(5.8,1.3,.4,.6,'#2a0605',.1),0,0,.3))}
 {const g=F(cam,0,0,-79.7,[-1,0,0],[0,1,0]);const s=G(g,-59.8,-27.4,0);s.add(rb(10.4,48,.5,1.4,bd,.15));put(s,rb(7.4,33,.3,1,dk,.05),-.6,0,.5);put(s,rb(3.4,31,.8,.4,key,.1),-.2,0,.5);for(const t of [-1,1])put(s,cyl(1.1,.3,gold),-.2,t*13,1.3);pt('slot',s,{zoom:7});const t=txt('INSERT MEDIA',2.4,{w:700});t.rotation.z=PI/2;put(g,t,-66.4,-27.4,.12);line(g,[[-66.4,-15],[-66.4,-5.4],[-65,-5.4]],.3);line(g,[[-66.4,-39.6],[-66.4,-49.4],[-65,-49.4]],.3);D.med=pt('ledmed',put(g,rb(6.4,1.8,.5,.9,'#2a2c2e',.15),-59.5,-.3,0));
  const c=G(s,-.2,0,1.2);c.add(rb(5,36,42,.8,k.mat('#1b1d1f',{roughness:.5}),.3));const w=F(c,-2.55,0,21,[0,0,-1],[0,1,0]);const m=txt('RED MINI-MAG',4.4,{w:900});put(w,m,0,0,.1);pt('card',c,{zoom:8});k.extra('card',c)}}

/* the pattern at the back of the brain, the Base Expander and the REDVOLT Expander */
const back=(Z,o={})=>{for(const s of [-1,1]){const g=G(Z,s*19,41.6,0);g.add(rb(8.6,4.4,.3,.6,bd,.1));put(g,box(6.4,2.6,.08,dk),0,0,.3);for(const t of [-1,1])chev(g,t*8.4,0,t>0?PI:0,.6,.08)}{const g=G(Z,0,-63.2,0);g.add(rb(8.6,4.4,.3,.6,bd,.1));put(g,box(6.4,2.6,.08,dk),0,0,.3);for(const t of [-1,1])chev(g,t*8.4,0,t>0?PI:0,.6,.08)}
 for(const s of [-1,1]){for(const [y,n] of [[22.9,o.scr],[15.1,0],[-46.6,0],[-54.6,o.scr]]){if(n)scr(Z,s*34,y,0,2.8);else pt(o.id||'mm4',hole(Z,s*34,y,2,nik),{n:[0,0,1]})}}
 line(Z,[[-34,27.6],[-34,34.6],[-3.4,34.6]],.35);line(Z,[[34,27.6],[34,34.6],[3.4,34.6]],.35);fit(Z,'M4',2.8,0,34.6,0,{w:600});for(const s of [-1,1]){arrow(Z,s*34,27.8,-PI/2,.62);arrow(Z,s*38.2,17.8,s>0?PI*.8:PI*.2,.62);arrow(Z,s*38.2,-49.6,s>0?-PI*.8:-PI*.2,.62);line(Z,[[s*38.6,17.4],[s*40.4,15.4],[s*40.4,-12.6]],.35);line(Z,[[s*38.6,-49.2],[s*40.4,-47.2],[s*40.4,-18.6]],.35);fit(Z,'M4',2.6,s*40.4,-15.6,0,{w:600,z:.1})}
 if(o.low){for(const s of [-1,1]){line(Z,[[s*28,-54.6],[s*4,-54.6]],.35);arrow(Z,s*28.6,-54.6,s>0?0:PI,.62)}fit(Z,'M4',2.8,0,-54.6,0,{w:600})}
 skull(Z,0,o.sy??5,o.ss??1.98,.1,.5);put(Z,outline('RED',38,9.6,8),0,o.ry??-30.4,.1);
 {const g=G(Z,0,-44.9,0);g.add(rb(43,8.8,.4,1.6,bd,.15));for(let i=0;i<13;i++)put(g,rb(2.2,6.6,.2,.9,o.pins||gold,.04),(i-6)*3.05,0,.4);pt(o.cid||'bpins',g)}};
if(model=='brain'){back(BK)}else for(const s of [-1,1])for(const y of [22.9,-54.6]){}
/* exhaust under the rear part */
{const Z=F(cam,0,0,-80.1,[-1,0,0],[0,1,0]);const g=G(Z);for(const x of [-24,0,24]){put(g,rb(21.6,22.8,.3,1.4,bd,.1),x,-79.7,0);for(let i=0;i<5;i++)put(g,rb(20,2.7,.1,.9,dk,.03),x,-70.6-i*4.5,.3)}pt('exhaust',g,{at:[24*S,-79*S,0]});
 for(const s of [-1,1]){lab(Z,8.6,16.4,s*39.6,-77.6,.08,{m:s,s:1.8});const t=G(Z,s*39.6,-90.6,.1);line(t,[[-3,-2.4],[3,-2.4],[0,3],[-3,-2.4]],.5,0);fit(t,'!',3.4,0,-.4,0,{w:800,z:0})}fit(Z,'DO NOT OBSTRUCT',2.7,0,-93.6,42,{w:700,z:.08})}

/* ================= connectors of the modules ================= */
const label=(p,s,h,x,y,z=.1,w)=>{const t=txt(s,h,{w:600}),l=t.geometry.parameters.width*t.scale.x/S;if(w&&l>w)t.scale.x*=w/l;put(p,t,x,y,z);return t};
/* text on the flank, seen from the left of the camera */
const flank=(p,s,a,y,z,h=2.8,w)=>{const f=F(p,a,y,z,[0,0,-1],[0,1,0]);label(f,s,h,0,0,.12,w);return f};
const jack=(p,id,x,y)=>{const g=G(p,x,y,0);g.add(ring(4.2,3.6,.35,wht));put(g,ring(3.3,1.8,1.1,nik),0,0,0);put(g,cyl(1.8,.12,dk),0,0,.02);pt(id,g);return g};
const hdmi=(p,id,x,y,v)=>{const g=G(p,x,y,0);if(v)g.rotation.z=v;g.add(plate([[-8.4,3.2],[8.4,3.2],[8.4,-.8],[6,-3.4],[-6,-3.4],[-8.4,-.8]],.5,nik,.1));put(g,plate([[-7.5,2.4],[7.5,2.4],[7.5,-.6],[5.5,-2.6],[-5.5,-2.6],[-7.5,-.6]],.1,dk,.02),0,0,.5);put(g,rb(11.6,1.3,.35,.2,bd,.05),0,.2,.6);for(let i=0;i<10;i++)put(g,box(.45,.16,.4,gold),-4.9+i*1.09,-.42,.6);pt(id,g);return g};
const usb=(p,id,x,y,v)=>{const g=G(p,x,y,0);if(v)g.rotation.z=v;g.add(rb(15,7.4,.5,.8,nik,.1));put(g,box(13.2,5.6,.1,dk),0,0,.5);put(g,box(11.8,2,.35,bd),0,.8,.55);for(let i=0;i<4;i++)put(g,box(1.1,.2,.4,gold),-4+i*2.6,-.3,.55);pt(id,g);return g};
const xlr=(p,id,x,y,n,push)=>{const g=G(p,x,y,0);g.add(cyl(11.6,.6,bd));put(g,cyl(9.8,.2,dk),0,0,.6);put(g,cyl(8.6,1.1,bd),0,0,.6);const o=push=='top'?-PI/2:PI/2+PI/2;for(let i=0;i<3;i++){const q=o+(i-1)*PI/2;put(g,cyl(1.25,.2,dk),4.6*Math.cos(q),4.6*Math.sin(q),1.65)}const b=G(g,push=='top'?0:11,push=='top'?11:-1,.3);b.add(push=='top'?rb(9.4,4.8,1.5,2.2,nik,.3):rb(5,9.4,1.5,2.2,nik,.3));{const t=txt('PUSH',1.6,{w:800,color:'#111'});if(push!='top')t.rotation.z=PI/2;put(b,t,0,0,1.56)}label(g,''+n,3.2,push=='top'?-10:10,push=='top'?-10:-10,.5);for(const s of [-1,1])scr(g,s*(push=='top'?-10:-10),s*10*(push=='top'?1:-1)*1,.1,1.5);pt(id,g);return g};
const led=(p,x,y)=>{const g=G(p,x,y,0);g.add(ring(2,1.3,.4,bd));put(g,cyl(1.3,.45,'#123c1c'),0,0,0);pt('greenled',g)};
const micI=(p,x,y,z=.1)=>{const g=G(p,x,y,z);line(g,[[0,-.4],[0,1.6]],1.3,0);line(g,[[-1.2,0],[-.9,-1.2],[0,-1.5],[.9,-1.2],[1.2,0]],.28,0);line(g,[[0,-1.5],[0,-2.5]],.28,0)};
const phI=(p,x,y,z=.1,s=1)=>{const g=G(p,x,y,z),q=[];for(let i=0;i<=12;i++)q.push([1.6*s*Math.cos(i/12*PI),1.6*s*Math.sin(i/12*PI)]);line(g,q,.3*s,0);for(const t of [-1,1])line(g,[[t*1.5*s,.1*s],[t*1.5*s,-1.4*s]],.7*s,0)};
/* switch that lets the camera start when it gets power */
const boot=(p,x,y)=>{const g=G(p,x,y,0);g.add(rb(9,4.4,.3,.6,bd,.1));put(g,box(7,2.6,.05,dk),0,0,.3);put(g,rb(3,2.2,.8,.3,key,.1),-1.6,0,.3);rect(g,0,0,17,7.4,.04);pt('boot',g)};
const ptap=(p,x,y)=>{const g=G(p,x,y,0);g.add(rb(17,9.4,.3,1,bd,.1));put(g,plate([[-7.4,-3.4],[7.4,-3.4],[7.4,2.4],[6,3.6],[-6,3.6],[-7.4,2.4]],.9,dk,.2),0,0,.3);for(const s of [-1,1]){put(g,cyl(1.7,.3,gold,{seg:14}),s*3.6,0,1.2);put(g,cyl(1.05,.1,dk),s*3.6,0,1.5);const c=G(g,s*11.4,0,0);line(c,Array.from({length:17},(_,i)=>[1.5*Math.cos(i/8*PI),1.5*Math.sin(i/8*PI)]),.28,.1);line(c,[[-.8,0],[.8,0]],.28,.1);if(s<0)line(c,[[0,-.8],[0,.8]],.28,.1)}pt('ptap',g)};
/* V-Lock wedge, its contacts and the two guides */
const vwedge=(Z,dx,dy,cx,cy)=>{const g=G(Z,dx,dy,0);g.add(plate([[-20.4,36.2],[20.4,36.2],[20.4,2.6],[17,-.6],[16,-6.6],[14,-8.9],[-14,-8.9],[-16,-6.6],[-17,-.6],[-20.4,2.6]],5.2,blk,.5));put(g,plate([[-13.3,35.8],[13.3,35.8],[4.6,-.4],[4.6,-3.4],[-4.6,-3.4],[-4.6,-.4]],.3,dk,.05),0,0,5.1);put(g,plate([[-10.8,35.6],[10.8,35.6],[3.2,-.2],[-3.2,-.2]],.25,bd,.05),0,0,5.3);
 for(const s of [-1,1])g.add(solid([[[s*20.4,36],[s*13,36],[s*5,-3],[s*9,-7]],[[s*20.4,36],[s*14.6,36],[s*7,-2],[s*9,-5]]].map((r,i)=>r.map(([x,y])=>[x,y,i?11:5])),blk,.9));
 scr(g,0,32.2,5.25,1.9);for(const s of [-1,1])scr(g,s*16,4.2,5.25,1.9);pt('vlock',g);
 const q=G(Z,cx,cy,0);q.add(rb(53,15,5,1,blk,.4));for(const s of [-1,1]){put(q,cyl(4.2,3,blk),s*15,10,0);scr(q,s*15,10,3,1.9)}put(q,rb(50,13,16,.8,bd,.5),0,-1,0);{const u=F(q,0,5.55,9,[1,0,0],[0,0,-1]);put(u,box(46,10,.12,dk),0,0,0);for(let i=0;i<5;i++)put(u,rb(1.6,5,.3,.3,gold,.05),-16+i*8,0,.1)}pt('bcont',q)};
const rib=(Z,x,y,h)=>{Z.add(put(Z,F(Z,0,0,0,[1,0,0],[0,1,0]),0,0,0));const g=F(Z,x-2,0,0,[0,0,1],[0,1,0]);g.add(plate([[0,y+h/2],[8,y+h/2-2],[8,y-h/2+10],[0,y-h/2]],4,blk,.5));g.position.x=(x-2)*S;return g};
const veeArrows=(Z,xs,y)=>{for(const x of xs)line(Z,[[-3.6,4.4],[0,-4.6],[3.6,4.4],[0,1.4],[-3.6,4.4]].map(([a,b])=>[x+a,y+b]),.45,.1)};
const MOD=t=>{const g=G(F(cam,0,0,-102-t,[-1,0,0],[0,1,0]));return g};

/* ================= Base Expander ================= */
if(model=='base'){const M=MOD(10);slab(M,box4(-45,45,-68,47.95),-10,0,{b:.7});back(M,{scr:1,low:1,sy:4,cid:'mpin2',id:'mm4b',pins:k.mat('#c9b45e',{metalness:.4,roughness:.4})});
 {const u=F(M,0,48,-5,[1,0,0],[0,0,-1]);label(u,'BASE EXPANDER',3.4,0,0,.05).scale.x*=1.15}
 const E=[[44,37],[69.6,37],[75.6,31],[75.6,26.6],[72.4,22.4],[70.8,20.6],[72.4,17],[72.4,13.4],[70.6,9.4],[72,5.6],[72,1.4],[66,-4.6],[61.6,-7],[61.6,-25],[65,-29.4],[66,-34],[65,-42],[62,-46.4],[65,-50],[66,-54],[65,-60],[60,-67],[56,-68.4],[44,-68.4]];
 slab(M,E,-32,-9,{b:.8});slab(M,E,-9.4,0,{b:.8,holes:[[56,-35.5,8.6]]});
 slab(M,[[47,33.6],[70,33.6],[73.8,30],[71,24.4],[47,21.6]],0,.3,{m:bd,b:.1});jack(M,'micin',56.6,28);jack(M,'phones',69.4-.8,29.4);micI(M,50.2,30.4,.4);phI(M,62.6,31,.4,.8);
 lem(M,'sync',65.7,15,4.4,4);lem(M,'ctrl',65.5,3.4,4.4,4);label(M,'SYNC',3,53.6,15);label(M,'CTRL',3,53.6,3.4);for(const y of [15,3.4]){line(M,[[60,y+4.6],[49.4,y+4.6],[49.4,y+2.4]],.3);line(M,[[60,y-4.6],[49.4,y-4.6],[49.4,y-2.4]],.3)}
 hdmi(M,'hdmi',55.6,-12.6,PI/2);{const t=label(M,'HDMI',2.9,48.6,-12.6);t.rotation.z=-PI/2;line(M,[[52,-3.2],[48.6,-3.2],[48.6,-6]],.3);line(M,[[52,-22],[48.6,-22],[48.6,-19.2]],.3)}
 {const r=G(M,56,-35.5,-9);r.add(cyl(8.5,.15,dk));bnc(r,'sdi1',0,0)}led(M,46.9,-46);lem(M,'dcin',55.6,-55,8,6,3);
 for(const [s,a,y] of [['AUDIO',75.7,28.6],['SYNC',72.5,15.2],['CTRL',72.1,3.4],['HDMI',61.7,-15],['HD-SDI',66,-35],['DC-IN',66,-54]])flank(M,s,a,y,-11,2.6,12);pt('mod_'+model,M,{at:[-34*S,-5*S,0]})}

/* ================= V-Lock I/O Expander ================= */
if(model=='vlock'){const M=MOD(26);slab(M,box4(-45,45,-68,47.95),-26,0,{b:.9});slab(M,box4(-41,25,-73.6,-60,2),-14,-.6,{b:.8});
 for(const s of [-1,1])for(const y of [22.9,-46.6])hole(M,s*34,y,3.4,bd);vwedge(M,-2.5,-8,-4.5,-61.5);rib(M,-40,-7,22);rib(M,37,-7,24);veeArrows(M,[-24,0,24],40);put(M,outline('RED',50,12,6),-2,-28,.12);
 {const u=F(M,0,48,0,[1,0,0],[0,0,-1]);boot(u,-28,20);ptap(u,27,9);label(u,'POWER TAP',2,27,16.6);label(u,'3.0A - MAX',2,27,14.2+0)}
 const E=[[44,45],[66,45],[74,41],[76.4,37],[74.6,30],[71.6,28],[72.6,24],[72.6,12],[71.4,9.4],[73.4,6],[73.4,1],[72,-2.4],[73.4,-6],[73.4,-12],[68,-17],[64,-20],[64,-28],[67.4,-33],[67.4,-46],[64.4,-50],[67.4,-54],[67.4,-66],[61,-73],[44,-73]];
 slab(M,E,-40,-9,{b:.9});slab(M,E,-9.4,0,{b:.9,holes:[[57,-40,8.8]]});slab(M,[[52,48],[59,46],[62,40],[62,-64],[58,-70],[52,-70]],-46,-30,{b:.8});
 slab(M,[[49,42],[70,42],[75,38],[72,32],[49,30]],0,.3,{m:bd,b:.1});jack(M,'micin',58,36.4);jack(M,'phones',69.6,37.4);micI(M,51.8,38.4,.4);phI(M,63.8,39.6,.4,.8);usb(M,'usb',62,18.4);lem(M,'sync',68,3.7,4.4,4);lem(M,'ctrl',68,-8.4,4.4,4);
 hdmi(M,'hdmi',49.6,-15.5,PI/2);{const t=label(M,'HDMI',2.7,57.6,-15.5);t.rotation.z=-PI/2;line(M,[[54,-6.4],[57.6,-6.4],[57.6,-9]],.3);line(M,[[54,-24.6],[57.6,-24.6],[57.6,-22]],.3)}
 {const r=G(M,57,-40,-9);r.add(cyl(8.7,.15,dk));bnc(r,'sdi1',0,0)}led(M,47,-51);lem(M,'dcin',57.4,-60.6,8,6,3);
 for(const [s,a,y] of [['AUDIO',75.4,36],['USB',72.7,18],['SYNC',73.5,3.6],['CTRL',73.5,-9],['HDMI',64.1,-24],['HD-SDI',67.5,-40],['DC-IN',67.5,-60]])flank(M,s,a,y,-9,2.6,12);pt('mod_'+model,M,{at:[-34*S,8*S,0]})}

/* the housing with timecode, genlock, USB and audio */
const audioSw=(p,id,x,y,n,o={})=>{const g=G(p,x,y,.05);label(g,'AUDIO-'+n,2.8,-9.6,o.up?1.6:-1.6,.06,14);[['LINE',3.6],['MIC',.4],['+48V',-2.8]].forEach(([s,q])=>label(g,s,1.9,4.6,q,.06));put(g,rb(3.6,9,.3,.6,bd,.1),11.6,.4,0);put(g,rb(2.6,3.4,1.3,.4,key,.2),11.6,2.4,.3);for(const q of [3.6,.4,-2.8])line(g,[[8,q],[9.4,q]],.28,.06);line(g,[[1,3.6],[1,-2.8]],.28,.06);line(g,[[1,.4],[-3,.4]],.28,.06);pt(id,g)};

/* ================= REDVOLT Expander ================= */
if(model=='redvolt'){const M=MOD(93);slab(M,box4(-45,45,-68,47.95),-93,0,{b:.7});back(M,{scr:0,low:1,sy:3,cid:'mpin2',id:'mm4b',pins:k.mat('#c9b45e',{metalness:.4,roughness:.4})});for(const s of [-1,1])scr(M,s*41,42,0,2);
 {const u=F(M,0,48,0,[1,0,0],[0,0,-1]);for(const z of [15,74])for(let i=0;i<9;i++)pt('t14m',hole(u,(i-4)*9.2,z,3.1,bd),{n:[0,0,1]});boot(u,0,7);label(u,'REDVOLT EXPANDER',4.4,0,86,.05).scale.x*=1.1}
 const E=[[44,46],[66,46],[69,43],[70,36],[68.6,31.6],[74,28],[74.4,22],[70.6,17],[72,12.6],[75,8],[74.6,2],[71,-2.6],[75.4,-5],[75.4,-11],[70.4,-16],[69.4,-20],[70.6,-24],[69,-29],[69,-33],[72,-37],[72,-42],[69,-47],[72,-52],[71.6,-60],[66,-66.6],[44,-68]];
 slab(M,E,-46,0,{b:.9});lem(M,'aux4',60.6,38.2,5.2,4);bnc(M,'sdi2',64.6,24.6);bnc(M,'sdi1',65,6.7);hdmi(M,'hdmi',65,-8,0);lem(M,'ctrl',62.4,-24,4.2,4);lem(M,'gige',61.6,-39,5.4,9);led(M,53.6,-47);lem(M,'dcin',61.6,-57,8,6,3);
 for(const [s,a,y] of [['AUX PWR',70.1,37],['SDI-2',74.4,24.6],['SDI-1',75,6.4],['HDMI',75.5,-8],['CTRL',70.6,-24],['GIG-E',72.1,-39.6],['DC-IN',72,-56]])flank(M,s,a,y,-11,2.6,13);
 const K=[[44,47],[74,47],[79.4,43],[79.4,36],[76.6,32],[79.4,28],[79.4,20],[76.6,15],[79,11],[79,-1],[76,-5],[44,-5]];slab(M,K,-84,-43,{b:.9});slab(M,[[44,-6],[80,-6],[87,-11],[87,-58],[80,-64],[44,-66]],-88,-41.4,{b:.9});
 const H=G(M,0,0,-43);lem(H,'timecode',70.4,38,5,5);bnc(H,'genlock',70.6,23.6);usb(H,'usb',69.6,6.4);for(const [s,a,y] of [['TIMECODE',79.5,39],['GENLOCK',79.5,24],['USB',79.1,6]])flank(H,s,a,y,-12,2.6,14);
 const A=G(M,0,0,-41.4);slab(A,[[59.6,-7.4],[79,-7.4],[85.6,-12],[85.6,-57],[79,-62.6],[59.6,-62.6]],0,.3,{m:bd,b:.1});for(const [n,y] of [[1,-20.4],[2,-47]]){const x=G(A,0,0,.3);xlr(x,'audio',71.6,y,n,'top')}
 {const f=F(M,87.05,0,-66,[0,0,-1],[0,1,0]);audioSw(f,'audiosw',1,-21,1,{up:1});audioSw(f,'audiosw',1,-47,2)}
 slab(M,[[44,47.6],[58,47.6],[62,44],[62,8],[70,0],[74,-10],[74,-52],[66,-60],[44,-62]],-111,-84,{b:.8});
 {const f=F(M,0,0,-84.1,[-1,0,0],[0,1,0]);lem(f,'aux3',-70,41,5,2);lem(f,'serial',-70,21,5,7);for(const [s,y] of [['AUX PWR',40.6],['SERIAL',21]]){const q=F(M,79.5,y,-73,[0,0,-1],[0,1,0]);label(q,s,2.8,0,0,.12,14)}}
 {const f=F(M,74.05,-46,-99,[0,0,-1],[0,1,0]);phI(f,0,3,.1,1.7);const j=F(M,67,-56.2,-99,[1,0,0],[0,0,1]);jack(j,'phones',-3,0)}
 pt('mod_'+model,M,{at:[-34*S,-5*S,0]})}

/* ================= Production Module ================= */
if(model=='prod'){const M=MOD(75);slab(M,box4(-45,45,-68,47.95),-75,0,{b:.7});vwedge(M,-2.5,-8,-4.5,-61.5);rib(M,-40,-7,24);rib(M,37,-7,26);veeArrows(M,[-24,0,24],40);put(M,outline('RED',50,12,6),-2,-28,.12);for(const s of [-1,1])scr(M,s*41.6,42,0,1.9);
 {const u=F(M,0,48,0,[1,0,0],[0,0,-1]);boot(u,-26,10);ptap(u,20,11);label(u,'POWER TAP 3.0A MAX',1.9,20,18.4);put(u,outline('PRODUCTION',46,6.4,4),4,52,.1);put(u,outline('MODULE',31,6.4,4),-3.6,43,.1)}
 const E=[[44,47],[64,47],[71,42],[71,33],[67.4,29],[70.4,24],[70.4,13],[67.4,9],[70.4,4],[70.4,-7],[66,-12],[64.6,-17],[67.4,-21],[67.4,-28],[64.6,-33],[67.4,-37],[67.4,-43],[64,-48],[69,-53],[69,-63],[62,-70],[44,-70]];
 slab(M,E,-48,-12,{b:.9});const C=G(M,0,0,-12);bnc(C,'sdi1',61.4,38);bnc(C,'sdi2',61.4,18);bnc(C,'mon1',61.4,-2);lem(C,'gige',58.6,-24,5.4,9);lem(C,'ctrl',59.6,-40,4.2,4);led(C,51,-48.4);lem(C,'dcin',58,-59,8,6,3);for(const y of [8,-30])scr(C,49,y,0,1.9);
 for(const [s,a,y] of [['SDI 1',71,38],['SDI 2',70.5,18],['MON-1',70.5,-2],['GIG-E',67.5,-24.4],['CTRL',67.5,-40],['DC-IN',69,-58]])flank(C,s,a,y,-9,2.7,13);
 const K=[[44,47],[74,47],[80,43],[80,33],[77,28.6],[79,24],[79,15],[76.6,11],[44,11]];slab(M,K,-83,-38,{b:.9});slab(M,[[44,11.4],[84,11.4],[84,.6],[80,-3],[44,-3]],-83,-38,{b:.9});slab(M,[[44,-3],[82,-3],[90,-10],[90,-60],[82,-66],[44,-68]],-86,-40,{b:.9});
 const H=G(M,0,0,-38);lem(H,'timecode',69,37,5.2,5);bnc(H,'genlock',68,20.6);usb(H,'usb',74,5.4);for(const [s,a,y] of [['TIME CODE',80.1,38],['GENLOCK',79.1,20],['USB',84.1,6]])flank(H,s,a,y,-13,2.8,15);
 const A=G(M,0,0,-40);xlr(A,'audio',75,-19,1,'r');xlr(A,'audio',75,-47,2,'r');
 {const f=F(M,90.05,0,-64,[0,0,-1],[0,1,0]);audioSw(f,'audiosw',1,-21,1,{up:1});audioSw(f,'audiosw',1,-47,2)}
 slab(M,[[44,47.6],[56,47.6],[62,43],[62,6],[70,0],[76,-8],[76,-50],[68,-58],[44,-60]],-104,-83,{b:.8});
 {const f=F(M,0,0,-83.1,[-1,0,0],[0,1,0]);lem(f,'aux3',-72,39.6,5,2);lem(f,'rs1',-72,23.6,5,3);lem(f,'rs2',-72,5,5,3);const q=F(M,80.1,0,-72,[0,0,-1],[0,1,0]);label(q,'12V',2.6,0,41.2,.12);label(q,'AUX',2.6,0,37.8,.12);label(q,'24V',2.6,-1,25,.12);label(q,'RS',2.6,-1,21.6,.12);const q2=F(M,84.1,0,-76,[0,0,-1],[0,1,0]);label(q2,'24V',2.4,0,7.4,.12);label(q2,'RS',2.4,0,4.2,.12)}
 {const f=F(M,76.05,-46,-94,[0,0,-1],[0,1,0]);phI(f,0,3,.1,1.7);const j=F(M,68,-54.2,-94,[1,0,0],[0,0,1]);jack(j,'phones',-2,0)}
 pt('mod_'+model,M,{at:[-34*S,8*S,0]})}

/* ================= Jetpack and Jetpack-SDI ================= */
if(model=='jetpack'||model=='jetsdi'){const sdi=model=='jetsdi',t0=14,M=MOD(32),B=G(M,0,0,-18);/* B: rear face of the thin part */
 slab(M,box4(-45,45,-68,47.95),-32,-26,{b:.6});
 for(const s of [-1,1]){const q=[[s*45,12],[s*28,12],[s*28,-32],[s*23,-40],[s*23,-68],[s*45,-68]];slab(B,s>0?q:q.slice().reverse(),-9,0,{b:.7});scr(B,s*34,-54.6,0,2.9);
  /* block with the round connector that points down */
  slab(B,box4(s>0?28:-45,s>0?45:-28,-13,13,.8),-6,11,{b:.6})}
 slab(B,[[-24,12],[24,12],[24,-68],[-24,-68]],-9,-1.4,{b:.4});
 /* upper block, 32 mm deep, with a slanted face */
 {const g=F(M,-45,0,0,[0,0,-1],[0,1,0]);const q=[[0,34],[0,14],[2,12],[31,12],[31,47.9],[8,47.9]];const e=slab(g,q,0,0,{b:0});g.remove(e);const s=k.shape(q.map(([u,y])=>[u*S,y*S]));const o=k.ext(s,90*S,blk,.8*S);const h=F(M,45,0,0,[0,0,-1],[0,1,0]);h.add(put(h,o,0,0,-90))}
 const n=Math.atan2(8,13.9),W=F(M,0,40.95,-4,[1,0,0],[0,Math.cos(n),-Math.sin(n)]);/* slanted face */
 put(W,outline(sdi?'JETPACK-SDI':'JETPACK',sdi?42:44,6.2,4),sdi?-11.5:0,0,.95);
 const V4=G(M,0,0,.9);
 if(!sdi){for(const s of [-1,1]){hole(W,s*35,0,3.2,bd);const h=hole(V4,s*35,21.6,3.2,bd);pt('jm4',h)}line(V4,[[29,27],[21.6,27],[21.6,24]],.32);line(V4,[[29,16.2],[21.6,16.2],[21.6,19.2]],.32);label(V4,'M4',2.7,21.6,21.6)}
 else{for(const s of [-1,1]){pt('jm4',hole(V4,s*35,21.6,3.2,bd));label(V4,'M4',2.6,s*35,30.4);for(const t of [-1,1])line(V4,[[s*35+t*5,24.4],[s*35+t*5,30.4],[s*35+t*3,30.4]],.3)}
  const g=G(W,21,-1.4,.6);g.add(ring(8.6,7.8,.4,bd));put(g,cyl(7.8,.1,dk),0,0,.1);lem(g,'gige',0,0,5.4,9,1.6);label(V4,'GIG-E',2.6,21,26.4);for(const t of [-1,1])line(V4,[[21+t*7,31],[21+t*7,26.4],[21+t*5.6,26.4]],.3)}
 /* middle hump over the power connector */
 slab(M,[[sdi?-6:-8,12],[sdi?14:7,12],[sdi?14:7,25],[sdi?10:4,30],[sdi?-2:-5,30],[sdi?-6:-8,25]],0,3.4,{b:.8});
 const D0=(x,y,z)=>F(M,x,y,z,[1,0,0],[0,0,1]);/* faces down */
 lem(D0(sdi?3:-1,11.2,-6.6),'dcin',0,0,8,6,3);lem(D0(-37,-13.7,-14),'ctrl',0,0,4.6,4,2.6);lem(D0(37,-13.7,-14),'sync',0,0,4.6,4,2.6);
 {const w=F(B,0,0,11.7,[0,1,0],[-1,0,0]);for(const [s,x] of [['CTRL',-31.6],['SYNC',31.6]]){const r=G(B,x,3,11.75);const t=label(r,s,2.7,0,3,0);t.rotation.z=-PI/2;for(let i=0;i<3;i++)chev(r,0,-4-i*2.6,-PI/2,.5,0)}B.remove(w)}
 const gz=-1.35,groove=(a,b,s)=>{const m=(a+b)/2;for(const x of [a,b]){line(B,[[x,8],[x,-64]],.3,gz);for(let i=0;i<3;i++)chev(B,x,9.4-i*2.4,PI/2,.42,gz)}line(B,[[a,-64],[a+2,-64]],.3,gz);line(B,[[b,-64],[b-2,-64]],.3,gz);label(B,s,2.5,m,-64,gz)};
 if(!sdi){groove(-6,6,'DC-IN');groove(12,23,'USB');slab(B,[[-24,12],[-9.6,12],[-9.6,-68],[-24,-68]],-1.6,-.9,{b:.1});{const g=G(B,-16.4,0,-.7);chev(g,2,1,PI/2,1.2,.1);const t=txt('HDMI',5.4,{w:900});t.rotation.z=-PI/2;put(g,t,2,-12,.1);const p=G(g,1,-43,0);p.add(rb(11,44,.4,1.4,bd,.1));label(p,'PULL',3.2,0,-7,.45);for(const x of [-3,0,3]){line(p,[[x,-10],[x,-20]],.32,.45);arrow(p,x,-20.4,-PI/2,.5,.45)}pt('hpull',p)}hdmi(D0(-16.4,11.3,-9),'hdmi',0,0,0);usb(D0(17.6,11.3,-9),'usb',0,0,0)}
 else{groove(-23,-12.4,'AUX');groove(-5,7,'DC-IN');groove(12.4,23.6,'SDI');lem(D0(-17,11.2,-8),'aux2',0,0,4.9,2,2.6);bnc(D0(18,11.2,-10),'sdi1',0,0);{const f=F(M,-45.9,0,-15,[0,0,1],[0,1,0]);skull(f,0,20,.95,.06,.35)}}
 {const u=F(M,0,48.7,-14,[1,0,0],[0,0,-1]);boot(u,sdi?-24:22,0);put(u,rb(5,2.2,.2,.4,dk,.05),0,1,0)}
 pt('mod_'+model,M,{at:[-38*S,-60*S,-17*S]})}
};
