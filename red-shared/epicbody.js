/* RED EPIC and SCARLET (DSMC): 3D body.
   Housing: measures from the dimensioned drawings in the guide 955-0020 v6.3 (p. 207-216). The side SSD module and the +1 Adaptor Module have no drawing there: measured in the photos on p. 16, 20, 21, 36, 39 and 46, with the known size of the housing as scale.
   Use: build: EPIC_BUILD({scarlet: 1 for the smooth housing}). Models: dragon, mx = sensor.
   Scale: S = 0.07 units per mm. X = to the right seen from the front (lens axis = 0), Y = up (lens axis = 0), u = distance behind the front plate. PWR/REC is on the side with X < 0. */
window.EPIC_BUILD=V=>(k,model)=>{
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
const solid=(rs,m,crease=.86,open)=>{const v=[],n=rs[0].length,t=(a,b,c)=>v.push(a,b,c);for(let r=0;r<rs.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n;t(rs[r][i],rs[r][j],rs[r+1][j]);t(rs[r][i],rs[r+1][j],rs[r+1][i])}
 const cw=T.ShapeUtils.area(rs[0].map(p=>new T.Vector2(p[0],p[1])))<0?1:0;for(const [q,f] of open?[]:[[rs[0],1-cw],[rs.at(-1),cw]])for(const [a,b,c] of T.ShapeUtils.triangulateShape(q.map(p=>new T.Vector2(p[0],p[1])),[]))f?t(q[a],q[c],q[b]):t(q[a],q[b],q[c]);
 let V=0;const P=v.map(p=>new T.Vector3(...p).multiplyScalar(S));for(let i=0;i<P.length;i+=3)V+=P[i].dot(P[i+1].clone().cross(P[i+2]));if(V<0)for(let i=0;i<P.length;i+=3)[P[i+1],P[i+2]]=[P[i+2],P[i+1]];
 const N=[],M=new Map,K=p=>[p.x,p.y,p.z].map(q=>Math.round(q*2e3)).join();for(let i=0;i<P.length;i+=3){const f=P[i+1].clone().sub(P[i]).cross(P[i+2].clone().sub(P[i]));N.push(f);for(let j=0;j<3;j++){const q=K(P[i+j]);M.has(q)||M.set(q,[]);M.get(q).push(f)}}
 const a=[],b=[];P.forEach((p,i)=>{const u=N[i/3|0].clone().normalize(),s=new T.Vector3;for(const q of M.get(K(p)))if(q.lengthSq()>1e-14&&u.dot(q.clone().normalize())>crease)s.add(q);s.normalize();a.push(p.x,p.y,p.z);b.push(s.x,s.y,s.z)});const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setAttribute('normal',new T.Float32BufferAttribute(b,3));return k.mesh(g,m)};
/* rounded outline from x0 to x1 and y0 to y1 */
const rr=(x0,x1,y0,y1,r,u,n=6)=>{const o=[];[[x1-r,y1-r,0],[x0+r,y1-r,1],[x0+r,y0+r,2],[x1-r,y0+r,3]].forEach(([x,y,q])=>{for(let i=0;i<=n;i++){const a=(q+i/n)*PI/2;o.push([x+r*Math.cos(a),y+r*Math.sin(a),-u])}});return o};
const cam=G(k.scene,0,16,84),D=k.led={};
/* faces. Local axes: Lf x = u (side with the LCD), R x = -u ... see F */
const FR=F(cam,0,0,0,[1,0,0],[0,1,0]),BK=F(cam,0,0,-112,[-1,0,0],[0,1,0]);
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

const lamp=(p,m,o)=>{if(p)p.traverse(e=>{if(e.isMesh&&!e.userData.ink&&e.material.color){e.material.color.set(m?'#050505':o);e.material.roughness=1;e.material.emissive&&e.material.emissive.set(m||'#000').convertSRGBToLinear()}})};
const jack=(p,id,x,y)=>{const g=G(p,x,y,0);g.add(ring(4.2,3.6,.35,wht));put(g,ring(3.3,1.8,1.1,nik),0,0,0);put(g,cyl(1.8,.12,dk),0,0,.02);pt(id,g);return g};
const hdmi=(p,id,x,y,v)=>{const g=G(p,x,y,0);if(v)g.rotation.z=v;g.add(plate([[-8.4,3.2],[8.4,3.2],[8.4,-.8],[6,-3.4],[-6,-3.4],[-8.4,-.8]],.5,nik,.1));put(g,plate([[-7.5,2.4],[7.5,2.4],[7.5,-.6],[5.5,-2.6],[-5.5,-2.6],[-7.5,-.6]],.1,dk,.02),0,0,.5);put(g,rb(11.6,1.3,.35,.2,bd,.05),0,.2,.6);for(let i=0;i<10;i++)put(g,box(.45,.16,.4,gold),-4.9+i*1.09,-.42,.6);pt(id,g);return g};
const phI=(p,x,y,z=.1,s=1)=>{const g=G(p,x,y,z),q=[];for(let i=0;i<=12;i++)q.push([1.6*s*Math.cos(i/12*PI),1.6*s*Math.sin(i/12*PI)]);line(g,q,.3*s,0);for(const t of [-1,1])line(g,[[t*1.5*s,.1*s],[t*1.5*s,-1.4*s]],.7*s,0)};

const wire=(p,pts,w=.32,z=.1)=>line(p,pts,w,z),SC=!!V.scarlet,MX=model=='mx',lab2=(p,t,h,x,y,w,o={})=>fit(p,t,h,x,y,w,{w:700,...o});
/* half circle, circle with a line = focal plane mark */
const focal=(p,x,y,v,z=.1)=>{const c=[];for(let i=0;i<=24;i++)c.push([x+1.7*Math.cos(i/12*PI),y+1.7*Math.sin(i/12*PI)]);line(p,c,.32,z);line(p,v?[[x,y-3.4],[x,y+3.4]]:[[x-3.4,y],[x+3.4,y]],.32,z)};
/* outline in the plane of the front, from u0 to u1 */
const prof=(p,q,u0,u1,m=blk,b=.4)=>slab(p,q,-u1,-u0,{m,b});
const tx=(p,x,y,z=0,r=2.4)=>{const g=G(p,x,y,z);g.add(ring(r+.5,r-.5,.3,bd));g.add(cyl(r-.4,.25,steel));const q=[];for(let i=0;i<12;i++){const a=i/12*PI*2,s=i%2?r*.42:r*.62;q.push([s*Math.cos(a),s*Math.sin(a)])}put(g,plate(q,.06,dk,.01),0,0,.24);return g};
/* the RED name in block letters, as in the drawing of the side */
const RED3=(p,cx,cy,h)=>{const f=h/256,W=1074,g=G(p,cx,cy,.02),m=k.mat('#d3d6d5',{roughness:.55}),L=(o,holes=[])=>{const q=o=>o.map(([x,y])=>[(x-418-W/2)*f*S,(128-y)*f*S]),s=k.shape(q(o));for(const h of holes)s.holes.push(new T.Path(q(h).map(([x,y])=>new T.Vector2(x,y))));g.add(k.ext(s,.3*S,m,.04*S))};
 L([[418,0],[664,0],[758,38],[758,102],[686,127],[758,152],[758,256],[622,256],[622,152],[560,152],[560,256],[418,256]],[[[560,48],[622,48],[622,104],[560,104]]]);L([[823,0],[1086,0],[1086,49],[965,49],[965,96],[1066,96],[1066,146],[965,146],[965,206],[1090,206],[1090,256],[823,256]]);L([[1135,0],[1392,0],[1492,38],[1492,218],[1392,256],[1135,256]],[[[1287,59],[1351,59],[1351,197],[1287,197]]]);return g};
const X1=SC?44.85:45,YT=41.1,YB=-95.9;

/* ================= housing ================= */
side([[.3,YT],[112,YT],[112,-68.1],[89.9,-68.1],[89.9,YB],[.3,YB]],-39.3,39.3,blk,.4);
/* side with PWR/REC */
const WL=G(cam),WR=G(cam);
{const q=[[0,YT-.1],[111.6,YT-.1],[111.6,-68.2],[90,-68.2],[90,YB],[0,YB]];
 WL.add(side(q,-X1,-39.8,blk,.9));
 /* the other side: panel behind the SSD module */
 WR.add(side(q,39.8,X1,blk,.9))}
const RIBS=[[10,23],[33,45.6],[55,68],[78,90.6],[100,112]],LOW=[-68,-68,-68,-36,-36];
const ribP=(s,a,b,kind,lo)=>kind=='t'?[[44,YT],[47.7,YT],[49,39.8],[49,21],[45,9.8],[44,9.8]]:[[44,lo],[45,lo],[49,lo-11.6],[49,(b>95?-68.2:YB)+1.4],[47.7,b>95?-68.2:YB],[44,b>95?-68.2:YB]];
if(!SC)RIBS.forEach(([a,b],i)=>{for(const s of [-1,1]){if(s>0&&i<4)continue;for(const kd of ['t','b'])prof(s<0?WL:WR,ribP(s,a,b,kd,LOW[i]).map(([x,y])=>[s*x,y]),a,b,blk,.7)}});
const L0=LS(-X1-.02),out=SC?0:4;/* local x = -u */
for(const [u,y] of [[16.7,34.1],[61.5,34.1],[106.5,34.1],[16.7,-89],[61.5,-89],[106.5,-61]]){if(SC){const g=G(L0,-u,y,0);g.add(ring(4.1,3.1,.1,bd));g.add(cyl(3.1,1.8,steel,{top:2.4}));put(g,cyl(1.3,.06,dk,{seg:6}),0,0,1.8)}else tx(L0,-u,y,out,2.8)}
if(SC){const f=RS(X1+.02);for(const [u,y] of [[106.5,34.1],[106.5,-61]]){const g=G(f,u,y,0);g.add(ring(4.1,3.1,.1,bd));g.add(cyl(3.1,1.8,steel,{top:2.4}));put(g,cyl(1.3,.06,dk,{seg:6}),0,0,1.8)}}else{const f=RS(49);for(const [u,y] of [[106.5,34.1],[106.5,-61]])tx(f,u,y,0,2.8)}
/* removable side plate with the focal plane mark */
{const g=G(L0);const p=slab(g,box4(-45,-8.7,YB+.3,26,1),-.8,.25,{b:.15});for(const [a,b] of [[[-45.2,26.3],[-8.5,26.3]],[[-45.2,26.3],[-45.2,YB]],[[-8.5,26.3],[-8.5,YB]]])line(g,[a,b],.5,.3,'#000');
 if(!SC)for(const [a,b] of [[10,23],[33,45.6]])for(const [y0,y1] of [[26.3,20.6]])line(g,[[-a,y0],[-b,y0]],.5,4.06,'#000');
 focal(g,-26,-27.4,1,.32);pt('sideplate',g,{at:[-26*S,-4*S,.3*S],n:[0,0,1]})}
/* name, lights and button */
{RED3(L0,-78.8,-19.8,10.8);
 lab2(L0,'PWR',2.9,-72.1,-39,7.4);lab2(L0,'REC',2.9,-71.8,-61,6.6);
 const lt=(id,y,key)=>{const g=G(L0,-65.7,y,0);g.add(ring(2,1.5,.35,bd));D[key]=put(g,cyl(1.5,.4,'#1c2a1e'),0,0,0);pt(id,g)};lt('pled',-39,'pwr');lt('rled',-61,'rec');
 const b=G(L0,-65.7,-50,0);b.add(ring(8.3,6.5,.8,blk));const c=G(b);c.add(cyl(6,1.9,red,{top:5.7}));put(c,ring(6.1,5.6,1.7,red),0,0,.2);pt('pwrrec',b,{press:c})}

/* ================= top ================= */
{const Z=F(cam,0,YT+.02,0,[-1,0,0],[0,0,1]);/* local x = -X, y = -u: reads from behind the camera */
 for(let i=-2;i<=2;i++)pt('t14',hole(Z,i*9,-10,3.2,nik),{n:[0,0,1]});
 lab2(Z,'1/4-20',2.7,-29.4,-9.8,9.4);line(Z,[[-21,-5.4],[-29.6,-5.4],[-29.6,-7.6]],.32);line(Z,[[-21,-14.4],[-29.6,-14.4],[-29.6,-12.2]],.32);
 {const g=G(Z,35.4,-8.6,0);dot(g,0,0,3.3,.05);for(let i=0;i<20;i++){const a=i/20*PI*2;line(g,[[.6*Math.cos(a),.6*Math.sin(a)],[3.1*Math.cos(a),3.1*Math.sin(a)]],.16,.08,'#151617')}const t=G(Z,30.6,-8.6,0);line(t,[[1.2,1.3],[-1.2,0],[1.2,-1.3],[.5,0],[1.2,1.3]],.26,.08);const h=G(Z,25.6,-8.6,0);h.add(ring(3,1.4,.2,bd));h.add(cyl(1.4,.1,dk));pt('topmark',g)}
 /* name plate */
 {const g=G(Z);const q=[[-38.8,-48.8],[38.8,-48.8],[38.8,-23.4],[36.2,-20.8],[-36.2,-20.8],[-38.8,-23.4]];g.add(plate(q,.7,k.mat('#1b1d1e',{roughness:.6}),.2));
  put(g,outline(SC?'SCARLET-X':'EPIC-S35',72,7.4,6),0,-35.6,.95);put(g,outline('RED DIGITAL CINEMA',72,3.6,5),0,-44.6,.95);
  lab2(g,'RED LINK',2.4,0,-26,13,{z:.95});for(const s of [-1,1]){line(g,[[s*8,-26],[s*27.5,-26]],.3,.95);focal(g,s*33.6,-26,0,.95)}pt('nameplate',g,{n:[0,0,1]})}
 /* hood scoop over the top fan: six slots, cooling fins under it */
 {const g=G(Z),H=SC?3:10,h=u=>SC?3:10-(112-u)*3.7/46,wt=SC?33:23,wb=36,O=F(g,0,0,0,[1,0,0],[0,0,1]);/* O: x = -X, y = height, z = u */
  g.add(plate([[-39.2,-111.6],[39.2,-111.6],[39.2,-49.4],[-39.2,-49.4]],.4,bd,.1));
  for(let i=0;i<48;i++)put(g,box(.45,44,SC?1.4:3.4,k.mat('#2a2d2f',{metalness:.6,roughness:.5})),-28.2+i*1.2,-84,.3);
  put(g,box(58,46,.2,dk),0,-84,.4);
  {const c=G(g,0,-86,.5);c.add(ring(20,18.6,SC?1.2:2.4,bd));}
  /* cross bars */
  const bar=(u0,u1)=>{const m=(u0+u1)/2,y=h(m),q=[[-wb,.2],[-wb+1,.2],[-wt-1.2,y-.4],[-wt,y],[wt,y],[wt+1.2,y-.4],[wb-1,.2],[wb,.2]],n=[[wb-3.4,.2],[wt-.8,y-1.7],[-wt+.8,y-1.7],[-wb+3.4,.2]];slab(O,[...q.slice(1,7),...n],u0,u1,{b:.22})};
    for(const [a,b] of [[106.4,111.8],[98,102],[90,94],[82,86],[74,78],[66,70]])bar(a,b);
  /* ramp at the front of the hood */
  {const y=h(64);slab(O,[[-31,.2],[31,.2],[wt+1,y],[-wt-1,y]],60.4,62,{b:.2});const r=(u,yy,w)=>[[-w-2,.2,u],[w+2,.2,u],[w,yy,u],[-w,yy,u]];O.add(solid([r(62,y,wt+1),r(SC?60:58,y*.72,wt),r(SC?57.6:54.6,y*.24,wt),r(SC?56:52,.3,wt)],blk,.8))}
  /* side rails */
  for(const s of [-1,1]){const q=[];slab(O,[[s*36,0],[s*39,0],[s*39,1.2],[s*36,1.2]],66,111.8,{b:.2});
   for(const u of [106.5,72])pt('hoodscrew',tx(g,s*35.5,-u,1.25,2.2));
   const e=G(g,s*35.4,-61.6,0);e.add(cyl(5.6,2,blk));put(e,ring(3.2,1.9,.3,bd),0,0,2);put(e,cyl(1.9,.1,dk),0,0,2.02);pt('ear',e)}
  /* text */
  const wy=SC?-52.8:-109,wz=SC?.42:10.15,W=G(g,0,wy,wz);lab2(W,'WARNING',2.6,0,0,17,{z:.12});for(const s of [-1,1]){line(W,[[s*15-2,1.5],[s*15+2,1.5],[s*15,-1.9],[s*15-2,1.5]].map(([a,b])=>[a,-b]),.3,.12);lab2(W,'!',2,s*15,-.3,0,{z:.13})}
  pt('hood',g,{at:[0,-86*S,h(86)*S],n:[0,0,1]})}
}

/* ================= bottom ================= */
{const B=F(cam,0,YB-.02,0,[1,0,0],[0,0,1]);/* local x = X, y = -u */
 const big=(u,r,id)=>pt(id,hole(B,0,-u,r,nik),{n:[0,0,1]});big(56.5,4.6,'t38');big(31.5,4.6,'t38');big(19,3.2,'t14b');
 for(const [u,t] of [[56.5,'3/8-16'],[31.5,'3/8-16'],[19,'1/4-20']]){lab2(B,t,2.5,13.2,-u,8.6);const h=t[0]=='3'?5.4:4;for(const s of [-1,1])line(B,[[4.4,-u+s*h],[13.4,-u+s*h],[13.4,-u+s*2.2]],.3)}
 line(B,[[-5.8,-56.5],[-13.4,-56.5],[-13.4,-46.4]],.3);line(B,[[-13.4,-41.6],[-13.4,-27.8]],.3);line(B,[[-5.8,-31.5],[-13.4,-31.5]],.3);line(B,[[-13.4,-23.2],[-13.4,-19],[-4.4,-19]],.3);lab2(B,'25.0 mm',2.3,-11.8,-44,10);lab2(B,'12.5 mm',2.3,-11.8,-25.5,10);
 {const g=G(B,0,-72.8,0);g.add(rb(28.8,15,.25,1.4,bd,.1));pt('serial',g)}
 const U=F(cam,0,-68.12,0,[1,0,0],[0,0,1]),v=G(U,-5,-102.4,0);v.add(cyl(4.6,.05,bd));for(let i=0;i<8;i++)put(v,cyl(.8,.08,dk),3.5*Math.cos((i+.4)*PI/4),3.5*Math.sin((i+.4)*PI/4),.04);put(v,cyl(.8,.08,dk),0,0,.04);pt('speaker',v)}

/* ================= front ================= */
{const f=.02;line(FR,[[-39,YT-4.6],[39,YT-4.6]],.3,f,'#000');
 if(!SC)lab2(FR,'EPIC-X',2.9,0,38.6,11);
 const g=G(FR,0,0,0);g.add(rb(77.4,71.2,.5,1,bd,.15));pt('front',g,{at:[-28*S,14*S,.5*S]});
 for(const s of [-1,1])for(const t of [-1,1]){const q=G(g,s*33.6,t*29.8,.5);q.add(ring(4.4,2.3,.3,nik));q.add(ring(2.3,1.8,.25,nik));put(q,cyl(1.8,.1,dk),0,0,.02);pt('mthread',q)}
 for(const [x,y] of [[24.5,30.4],[-24,-30.2]])pt('locpin',put(g,cyl(1.9,2.4,nik),x,y,.5));
 /* filter in front of the sensor */
 {const lp=G(g,0,0,.5),q=k.shape(rr(-22,22,-22,22,5.6,0).map(([x,y])=>[x*S,y*S])),c=[];for(let i=0;i<=72;i++){const a=i/72*PI*2;let x=15.4*Math.cos(a),y=15.4*Math.sin(a);if(Math.abs(y)<11.4)x=Math.sign(x)*17.6;c.push(new T.Vector2(x*S,y*S))}const h=new T.Path(c);q.holes.push(h);lp.add(k.ext(q,1*S,bd,.2*S));for(const s of [-1,1])for(const t of [-1,1])tx(lp,s*11.4,t*17.4,1,1.5);put(lp,frame(44,44,.2,.4,5.6,key),0,0,1);pt('olpf',lp,{at:[-19.4*S,-15*S,1.1*S]});
  const w=MX?27.7:30.7,H=MX?14.6:15.8,se=G(g,0,0,.52);se.add(cyl(17.4,.1,'#040405'));se.add(box(35,23,.1,'#040405'));put(se,box(w,H,.08,k.mat('#2a1020',{metalness:.5,roughness:.2})),0,0,.08);pt('sensor',se)}
 {const c=G(g,.8,-31.8,.5);c.add(rb(32,3.6,.3,1.6,bd,.1));for(let i=0;i<13;i++)for(const s of [-1,1])put(c,cyl(.6,.4,gold,{seg:10}),-14.4+i*2.4+(s>0?.6:-.6),s*.7,.25);pt('mpins',c)}
 /* lower front: fan behind a grille, microphone sockets */
 {const p=G(FR,0,0,0);p.add(rb(77.6,45.6,.3,1,dk,.1).translateY?put(G(p),rb(77.6,45.6,.3,1,dk,.1),0,-62,0):0);
  const fan=G(p,0,-62,.3);fan.add(ring(20,18.6,.6,bd));for(let i=0;i<40;i++)put(fan,box(.3,24,.2,k.mat('#3a3d3f',{metalness:.6,roughness:.5})),-17+i*.87,0,0);for(let i=0;i<7;i++){const a=i/7*PI*2,b=rot(box(12.4,3.4,.4,blk),a+.35);put(fan,b,12.4*Math.cos(a),12.4*Math.sin(a),.3)}
  for(const s of [-1,1]){/* block with the socket */
   slab(p,s>0?[[22,-40],[38.8,-40],[38.8,-84.6],[22,-84.6]]:[[-38.8,-40],[-22,-40],[-22,-84.6],[-38.8,-84.6]],.2,1.7,{b:.5});
   slab(p,box4(s>0?22.6:-38,s>0?38:-22.6,-52.6,-41,1),1.7,3,{b:.5});slab(p,box4(s>0?22.6:-38,s>0?38:-22.6,-84,-70.6,1),1.7,3,{b:.5});
   const m=G(p,s*29,-62,1.8);m.add(ring(3.2,2.7,.3,wht));put(m,ring(2.7,1.7,.8,nik),0,0,0);put(m,cyl(1.7,.1,dk),0,0,.03);lab2(m,s<0?'MIC-1':'MIC-2',2,0,-5.6,6.8,{z:.12});pt(s<0?'mic1':'mic2',m);tx(p,s*29,-80.4,3.05,2.6)}
  const gr2=G(p);for(const x of [-20.8,-10.5,0,10.5,20.8])put(gr2,rb(2.7,44,x&&Math.abs(x)<20?4.6:3.6,.7,blk,.4),x,-62,.3);for(const y of [-41,-83.6])put(gr2,rb(44,2.4,3.4,.6,blk,.3),0,y,.3);pt('fan',gr2,{at:[10.5*S,-46*S,4.6*S]});
  const b=G(p,0,-62,4.2);b.add(cyl(12.2,1.6,blk));put(b,cyl(11.4,.5,wht),0,0,1.5);put(b,ring(8.6,8.3,.08,bd),0,0,2);for(let i=0;i<14;i++){const a=i/14*PI*2;line(b,[[6.4*Math.cos(a),6.4*Math.sin(a)],[8.4*Math.cos(a+.6),8.4*Math.sin(a+.6)]],.28,2.06,'#1c1d1e')}put(b,cyl(6.2,1,red,{top:5.2}),0,0,1.95);
  arc(b,'RED DIGITAL CINEMA',1.9,9.9,90,186,0,2.12,'#0b0c0d');const bn=SC?(MX?'SCARLET':''):MX?'EPIC':'DRAGON';if(bn)arc(b,bn,2.2,9.9,270,bn.length*14,1,2.12,'#0b0c0d');pt('badge',b)}
 if(!SC)lab2(FR,MX?'MYSTERIUM - X':'DRAGON 6K',4,0,-90.6,MX?36.5:27,{w:600,z:.06})}
/* DSMC PL mount, as in the drawings */
{const M=G(FR);M.add(ring(34.6,20.4,8,blk));const lobes=(r,d)=>{const o=[];for(let i=0;i<160;i++){const a=i/160*PI*2,t=((a*10/(PI*2)-.1)%1+1)%1,x=Math.min(t,1-t)*2;/* x = 0 in the middle of a land */const s=x<.56?0:Math.sin((x-.56)/.44*PI/2);o.push([(r-d*s)*Math.cos(a),(r-d*s)*Math.sin(a),0])}return o},at=(q,z)=>q.map(([x,y])=>[x,y,z]);
 const g=G(M);const z=[[35.8,0,7.4],[36.6,0,7.4],[38.9,.4,9.2],[40.4,2.6,13.4],[40.5,3.2,18],[40.5,3.2,31],[39.6,2.6,32],[35.8,0,32],[35.8,0,7.4]];g.add(solid(z.map(([r,d,h])=>at(lobes(r,d),h)),blk,.8,1));
 /* knurled lands */
 {const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#1a1c1d';x.fillRect(0,0,256,256);x.strokeStyle='#4a4f51';x.lineWidth=5;for(let i=-256;i<512;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+256,256);x.moveTo(i+256,0);x.lineTo(i,256);x.stroke()}const t=new T.CanvasTexture(c);t.anisotropy=8;const m=new T.MeshStandardMaterial({map:t,color:'#4c4f50',roughness:.6,metalness:.3});for(let i=0;i<10;i++){const a=(i+.1)*PI/5,w=.34,e=new T.Mesh(new T.CylinderGeometry(40.62*S,40.62*S,18.2*S,12,1,true,PI/2-a*-1-w/2-PI/2+PI/2,w),m);const h=G(g,0,0,22.4);e.rotation.x=PI/2;h.add(e)}}
 pt('mring',g,{at:[-38*S,8*S,30*S]});
 const c=G(M,0,0,32);c.add(ring(38.6,35.6,.15,bd));c.add(ring(35.6,28,.9,steel));c.add(ring(34.2,33.9,1,nik));for(let i=0;i<8;i++){const a=(i+.5)*PI/4;tx(c,31.7*Math.cos(a),31.7*Math.sin(a),.9,2)}
 put(c,rb(11.6,2.8,.05,1.3,dk,.01),0,29.5,.92);put(c,ring(1.8,1.5,.3,nik),23,23,.9);
 const cone=[[28,.9],[26.6,.4],[24.6,-1.6],[23,-4],[21.8,-8],[20.6,-16],[19.6,-26]].map(([r,h])=>new T.Vector2(r*S,h*S));const lt=new T.Mesh(new T.LatheGeometry(cone,64),new T.MeshStandardMaterial({color:'#090a0b',roughness:.75,metalness:.1,side:T.DoubleSide}));lt.rotation.x=PI/2;c.add(lt);for(const [r,h] of [[24.7,-1.4],[23.1,-3.8],[21.9,-7.8]])put(c,ring(r,r-.4,.3,steel),0,0,h);
 pt('mount0',c,{at:[0,33*S,S]});
 for(const s of [-1,1])for(const t of [-1,1])tx(M,s*33.6,t*29.8,1.2,3.1);
 k.extra('mount',M);pt('mount',M,{at:[-34*S,-14*S,4*S]})}

/* ================= side with the SSD module ================= */
{const M=G(cam),E=66.6;/* follows the photos on p. 16, 36, 39 and 46 */
 const sec=[[45,YT],[46.6,YT],[48.4,36],[55.6,17],[60,12.6],[E-.8,11.4],[E,10],[E,-65],[E-1,-66],[49.6,-66],[48,-68],[48,YB+1],[47,YB],[45,YB]];
 prof(M,sec,2,98.6,blk,.7);
 /* round hump behind the EVF/LCD connector */
 {const r=(cx,cy,q,z)=>Array.from({length:28},(_,i)=>{const a=i/28*PI*2;return [Math.max(45,cx+q*Math.cos(a)),cy+q*Math.sin(a),-z]});M.add(solid([r(54.6,15.9,11.4,2.4),r(54.6,15.9,12,3.2),r(54.6,15.9,12,34),r(54,14.6,11,48),r(52.6,11,8.6,60),r(51.6,8,5,68)],blk,.75))}
 /* ribs of the slope and of the lower flange */
 for(const [a,b] of [[14,23],[36,45],[58,67],[78,88]]){prof(M,[[45,YT],[49.4,YT],[52.8,32],[60.4,12.4],[58,10],[45,10]],a,b,blk,.8)}
 for(const [a,b] of [[10,23],[33,45.6],[55,68],[78,89.5]])prof(M,[[45,-66],[56,-66],[51,-70.4],[50.4,-72],[50.4,YB+1],[49.6,YB],[45,YB]],a,b,blk,.8);
 {const f=F(M,50.45,0,0,[0,0,-1],[0,1,0]);for(const u of [16.5,61.5]){const h=G(f,u,-85,0);h.add(ring(2.6,2,.12,bd));h.add(cyl(2,.1,dk));pt('modhole',h)}}
 for(const u of [18.5,62.5]){const f=F(M,49.8,37,-u,[0,0,-1],[-.45,.9,0]);const h=G(f);h.add(ring(2.7,2.1,.3,bd));h.add(cyl(2.1,.2,dk));pt('modhole',h)}
 {const D0=F(M,0,-66.1,0,[1,0,0],[0,0,1]);for(const u of [20,62]){const h=G(D0,59,-u,0);h.add(cyl(2.3,3,bd));put(h,cyl(1.1,.08,dk,{seg:6}),0,0,3)}}
 pt('ssdmod',M,{at:[(E)*S,-58*S,-60*S],n:[1,0,0]});
 /* large face */
 {const f=RS(E+.02);RED3(f,50,MX?-28:-22,16);if(!MX){const u=outline('DRAGON',62,11,5);u.renderOrder=2;put(f,u,50,-43,.14)}focal(f,26,2,1,.12)}
 /* front edge */
 {const f=F(M,0,0,-1.95,[1,0,0],[0,1,0]),dl='#2c2f31';line(f,[[45.6,30],[47,26],[45.4,17],[46,10],[49,5],[52.6,3.4],[53.4,1],[51.4,-4],[51,-12],[51,-26],[49.6,-30.4],[46.4,-34],[45.6,-40],[47,-46],[49.4,-49],[50,-54],[49.4,-58],[46,-64]],.4,.02,dl);
  const g=G(f,54.6,15.9,0);g.add(ring(8.6,6.6,2.2,nik));g.add(ring(6.6,5.2,1.6,nik));g.add(cyl(5.2,.3,dk));put(g,cyl(3.7,1.2,'#8a7440'),0,0,0);for(const [r,n] of [[2.9,10],[1.5,5],[0,1]])for(let i=0;i<n;i++)put(g,cyl(.32,.3,gold,{seg:8}),r*Math.cos(i/n*PI*2),r*Math.sin(i/n*PI*2),1.2);for(const a of [0,PI/2,PI,-PI/2])put(g,rot(box(1.2,2.2,2.25,bd),a+PI/2),7.9*Math.cos(a),7.9*Math.sin(a),0);put(g,cyl(.6,.2,red),2.6,-5.4,1.6);pt('evf',g);
  line(f,[[60.6,-5.6],[60.6,2.6]],.4,.08);line(f,[[59.5,.6],[60.6,3.2],[61.7,.6]],.4,.08);line(f,[[60.6,-5.6],[65.4,-5.6]],.4,.08);lab2(f,'EVF',2.5,63.4,-3.9,4.4);lab2(f,'LCD',2.5,63.2,-7.4,4.6);
  f.add(put(G(f),rb(8.6,18,.5,4,blk,.3),57.6,-18,0));
  for(const [i,y] of [[1,-13.3],[2,-22.8]]){const b=G(f,57.6,y,.4),c=G(b);c.add(cyl(3.3,1.3,key,{top:2.9}));lab2(c,''+i,2.8,0,0,0,{z:1.36,w:800});b.add(ring(3.7,3.3,.3,bd));pt('ub'+i,b,{press:c})}
  {const t=txt('USER',2.4,{w:700});t.rotation.z=PI/2;put(f,t,63.8,-18,.1);for(const s of [-1,1])line(f,[[63.8,-18+s*4.6],[63.8,-18+s*7],[62.6,-18+s*7]],.32,.08)}
  const b=G(f,53.4,-40,0);b.add(ring(8,6.2,.8,blk));const c=G(b);c.add(cyl(5.9,2.1,red,{top:5.4}));pt('recfront',b,{press:c});D.front=c;lab2(f,'REC',3.2,61.6,-54,7)}
 /* rear edge with the slot */
 {const f=F(M,0,0,-98.7,[-1,0,0],[0,1,0]);put(f,rb(10.4,56,.12,1,dk,.02),-58.7,-26.6,0);put(f,frame(11.4,57,.35,.5,1.2,bd),-58.7,-26.6,0);tx(f,-49.6,0,.05,1.9);const t=txt('INSERT SSD MAG',2.5,{w:700});t.rotation.z=PI/2;put(f,t,-50.4,-27,.1);for(const s of [-1,1]){const y=-27+s*17;line(f,[[-49.4,y-1],[-50.4,y+1.2],[-51.4,y-1]],.3,.08)}pt('slot',F(M,-0,0,0,[1,0,0],[0,1,0]));
  const h=G(f,-58.7,-26.6,.1);h.add(put(G(h),rb(10.8,56.4,.06,1,dk,.01),0,0,0));pt('slot',h);
  const m=G(f,-58.7,-26.6,0);m.add(rb(8.8,54,1.6,.8,bd,.3));put(m,rb(3.4,34,.12,.3,'#cfd2d1',.02),-1.4,4,1.62);const q=txt('RED SSD',2.4,{w:900});q.rotation.z=-PI/2;put(m,q,2.5,2,1.72);for(let i=0;i<4;i++)line(m,[[-3,-6+i*7],[.2,-6+i*7]],.2,1.78,'#444');k.extra('ssd',m);pt('ssd',m)}}

/* ================= rear ================= */
const wedge=(p,id,t=3.85)=>{const q=[[785,655],[905,655],[938,718],[922,722],[945,774],[966,774],[1048,950],[1050,980],[1040,990],[648,990],[638,980],[640,950],[722,774],[743,774],[766,722],[750,718]].map(([x,y])=>[(x-844)/8.85,(1679-y)/8.85-95.9]),g=G(p);g.add(plate(q,t,blk,.35));put(g,cyl(.9,.1,dk),0,19.2,t);pt(id,g,{at:[0,-4*S,t*S]});return g};
const pogo=(p,id)=>{const g=G(p,0,-37.2,0);g.add(rb(35,7.8,.7,3.8,bd,.2));for(const s of [-1,1])tx(g,s*13.8,0,.7,1.8);for(let i=0;i<8;i++)put(g,rb(1.1,2.4,.8,.4,gold,.1),-8.9+i*2.54,0,.6);pt(id,g)};
const searay=(p,id)=>{const g=G(p,0,-47,0);g.add(rb(45.4,8.7,1.6,.5,bd,.2));put(g,box(41.4,6.2,.1,dk),0,0,1.6);for(let r=0;r<4;r++)for(let c=0;c<40;c++)put(g,box(.34,.5,.24,gold),-19.5+c,-2.2+r*1.47,1.66);put(g,rb(2.8,4.6,1.9,.3,bd,.1),21.4,0,.1);pt(id,g)};
{const Z=BK;for(const [x,y] of [[-32.1,32],[31.9,32],[-33.1,-35.8],[33,-35.8]])tx(Z,x,y,0,2.4);
 for(const s of [-1,1])for(const y of [26.1,-46.9])pt('m4',hole(Z,s*28.5,y,2.1,bd),{n:[0,0,1]});
 lab2(Z,'ADAPTOR MODULE CONNECTION POINTS',2.3,0,32.9,49.6);for(const s of [-1,1]){line(Z,[[s*25.4,32.9],[s*28.5,32.9],[s*28.5,30.4]],.32);line(Z,[[s*28.5-1,31.2],[s*28.5,29.5],[s*28.5+1,31.2]],.3)}
 line(Z,[[34.6,32.9],[35.6,32.9],[35.6,-7.4]],.32);line(Z,[[35.6,-15.6],[35.6,-55.6],[-28.5,-55.6],[-28.5,-51.4]],.32);line(Z,[[28.5,-55.6],[28.5,-51.4]],.32);for(const s of [-1,1])line(Z,[[s*28.5-1,-52],[s*28.5,-50.4],[s*28.5+1,-52]],.3);{const t=txt('M4',2.7,{w:700});t.rotation.z=PI/2;put(Z,t,35.6,-11.4,.1)}
 lab2(Z,'ATTACH REDMOTE',3.2,0,23.4,35);for(const s of [-1,1]){const x=s*16.9;line(Z,[[x-2.7,17.4],[x,12.6],[x+2.7,17.4],[x,15.4],[x-2.7,17.4]],.35)}
 [['U.S. PATENT NOS.',21,-21.6],['7,544,919  7,830,967  8,525,924',38,-24.2],['8,525,925  8,611,652  8,625,013',38,-26.9],['MADE IN U.S.A.',17.6,-29.5]].forEach(([t,w,y])=>lab2(Z,t,2,0,y,w));
 wedge(Z,'vwedge');pogo(Z,'pogo');searay(Z,'searay');
 /* lower panel with the connectors */
 const C=F(cam,0,YB,-89.95,[-1,0,0],[0,1,0]);const pn=G(C,0,14.6,0);pn.add(frame(76,26,.4,.5,1.8,bd));const br=(x0,x1,y0,y1,t,d=1)=>{line(C,[[x0,y1-d*0],[x0,y0],[(x0+x1)/2-t,y0]],.32);line(C,[[x1,y1],[x1,y0],[(x0+x1)/2+t,y0]],.32)};
 bnc(C,'sdi',-28,15.6);{const g=G(C,-28,15.6,0);g.add(ring(8.4,7.4,.4,bd))}lab2(C,'HD-SDI',2.2,-27.5,26,8.6);br(-36.2,-19.6,26,20.4,4.9);
 hdmi(C,'hdmi',-8.9,20.9);lab2(C,'HDMI',2.2,-8.6,26,6.6);br(-18.2,1.4,26,22.6,3.9);
 jack(C,'phones',-14.7,9.8);phI(C,-14.7,4.6,.1,1.1);br(-18.4,-11.1,4.4,7.8,2.4);
 lem(C,'sync',-5.7,10.8,4,4);lab2(C,'SYNC',2,-5.6,4.4,4.9);br(-10.2,-1.2,4.4,8.4,2.9);
 lem(C,'ctrl',4,10.8,4,4);lab2(C,'CTRL',2,4,4.4,4.7);br(-.4,8.6,4.4,8.4,2.8);
 lem(C,'gige',14.6,9,4.7,9);lab2(C,'GIG-E',2,14.6,16.4,6.2);br(9.4,19.4,16.4,12.8,3.6);
 lem(C,'dcin',28.4,11.8,7.9,6,3.4);lab2(C,'DC IN',2.2,28.3,22.1,7.4);br(21.2,35.6,22.1,17.8,4.2)}

/* ================= +1 Adaptor Module (photos on p. 20 and 21) ================= */
{const t=28,M=F(cam,0,0,-112-t,[-1,0,0],[0,1,0]);const z0=4;slab(M,box4(-39.2,39.2,-68,YT-.2,1),-(t-z0),0,{b:.6});slab(M,box4(-37.6,37.6,-66,YT-1.6,1),-t+.1,-(t-z0),{b:.1,m:bd});
 slab(M,[[-39,YT],[39,YT],[39,38.6],[28,38.6],[26.4,37],[-26.4,37],[-28,38.6],[-39,38.6]],0,.5,{b:.1});put(M,rb(34,4.4,.1,.6,dk,.02),0,34.4,0);
 for(const [x,y] of [[-28.5,26.1],[28.5,26.1],[-28.5,-46.9],[28.5,-46.9]])pt('p1screw',tx(M,x,y,.05,3));
 for(const s of [-1,1]){put(M,rb(2.8,40,.1,1.3,dk,.02),s*33.6,-2,0);const h=G(M,s*17,-60,0);h.add(ring(3.4,2.8,.2,bd));h.add(cyl(2.8,.1,dk));pt('p1hole',h)}
 put(M,rb(26,2.8,.1,1.3,dk,.02),0,-29.8,0);wedge(M,'p1wedge');pogo(M,'p1pogo');searay(M,'p1searay');
 {const f=F(M,39.25,0,-13,[0,0,-1],[0,1,0]),g=G(f,0,3.4,0);g.add(ring(8.2,6.4,1.4,nik));g.add(ring(6.4,5,1,nik));g.add(cyl(5,.2,dk));put(g,cyl(3.6,.8,'#8a7440'),0,0,0);for(const [r,n] of [[2.8,10],[1.4,5],[0,1]])for(let i=0;i<n;i++)put(g,cyl(.32,.3,gold,{seg:8}),r*Math.cos(i/n*PI*2),r*Math.sin(i/n*PI*2),.8);pt('p1evf',g);lem(f,'p1pwr',0,-23.6,5,4,1.4);
  lab2(f,'EVF / LCD',2.8,0,18.6,14);for(const s of [-1,1]){line(f,[[s*8.2,18.6],[s*9.4,18.6],[s*9.4,9.4]],.34);line(f,[[s*4.8,-34.4],[s*6.2,-34.4],[s*6.2,-28]],.34)}lab2(f,'PWR',2.8,0,-34.6,7.4)}
 {const u=F(M,0,YT-.15,-13,[1,0,0],[0,0,-1]);for(let i=-2;i<=2;i++)pt('p1t14',hole(u,i*9,0,3.1,bd),{n:[0,0,1]});lab2(u,'+1 MONITOR ADAPTOR',2.6,0,-9,38)}
 /* fixed HDMI plug below the module */
 {const p=G(M,-8.9,-68,-6);p.add(put(G(p),box(17,9,12,blk),0,-3.5,-12+6));put(p,rb(15,12,18,1.6,blk,.5),0,-7,-18);pt('p1hdmi',p,{at:[0,-10*S,0]})}
 k.extra('plus1',M);pt('plus1',M,{at:[-20*S,-10*S,.1*S]})}
/* a hidden screen inside the body carries the state of the menu copy to the lights */
{const s=k.screen(S,S,8,(c,w,h,st)=>{const z=st||{},on=z.pwr!==0,G1='#17a02c',R1='#e01b10',A1='#e08a10';lamp(D.pwr,on?z.boot?A1:G1:R1,'#1c2a1e');lamp(D.rec,!on||z.med===0?0:z.rec?R1:z.fin?A1:G1,'#2a2c2e')});put(cam,s,0,-20,-50)}
};
