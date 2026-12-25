/* RED RANGER MONSTRO: 3D body. Measures from the dimensioned drawings of the guide 955-0184 (PDF p. 164-175), colours and texts from the photos on p. 14-22.
   Use: build: RANGER_BUILD({menu: RNG, name:'MONSTRO 8K', nameW:68.6, sensor:[40.96,21.6]})     menu = the menu tree for the side LCD, nameW = width of the name on the front in mm. Model "gold" = Gold Mount, else V-Lock.
   Scale: S = 0.07 units per mm. X = to the right seen from the front (lens axis = 0), Y = up (lens axis = 0), u = distance behind the front plate.
   Front is +z, the side with the LCD is at -x. */
window.RANGER_BUILD=V=>(k,model)=>{
const T=k.T,S=.07,PI=Math.PI;
const blk=k.mat('#121314',{roughness:.62,metalness:.15}),bd=k.mat('#0d0e0f',{roughness:.7,metalness:.1}),dk=k.mat('#030303',{roughness:.9}),key=k.mat('#17191a',{roughness:.55}),nik=k.mat('#7d8385',{metalness:.85,roughness:.3}),gold=k.mat('#9c7628',{metalness:.85,roughness:.3}),steel=k.mat('#2a2c2e',{metalness:.7,roughness:.4}),red=k.mat('#8c0704',{roughness:.45}),yel=k.mat('#8a6700',{roughness:.45}),INK='#e6e8e8';
const G=(p,x=0,y=0,z=0)=>k.group(p,x*S,y*S,z*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S),box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.3)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,o={})=>k.cyl(r*S,h*S,m,{...o,...(o.top!=null?{top:o.top*S}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),frame=(w,h,d,t,r,m)=>k.frame(w*S,h*S,d*S,t*S,r*S,m),plate=(q,d,m,b=.3)=>k.plate(q.map(([x,y])=>[x*S,y*S]),d*S,m,b*S);
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*1.15*S,color:INK,...o});t.scale.x*=o.sx||.86;return t},flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false,side:T.DoubleSide});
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
const cam=G(k.scene,0,16,84),gm=model=='gold',D=k.led={};
/* faces. Local axes: Lf x = u (side with the LCD), R x = -u ... see F */
const FR=F(cam,0,0,0,[1,0,0],[0,1,0]),BK=F(cam,0,0,-196.6,[-1,0,0],[0,1,0]);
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
/* 3/8-16 threads in the four corners of the camera */
const eye=(p,x,y)=>{const g=G(p,x,y,0);g.add(cyl(10.6,1.6,bd));put(g,ring(10.6,9.7,.4,key),0,0,1.6);put(g,ring(6,4.7,.4,key),0,0,1.5);put(g,cyl(4.7,.12,dk),0,0,1.6);for(let i=0;i<4;i++)put(g,cyl(1.5,.12,dk),Math.cos(i*PI/2)*7.6,Math.sin(i*PI/2)*7.6,1.6);pt('eye',g)};

/* ================= body ================= */
const slot0=[[57.5,44.4],[72.5,56.6],[149,56.6],[151,54.6],[151,44.4]],slotL=[[69,51],[66,54],[66,56.4],[148,56.4],[149,54.4],[146,51]];
const cov=i=>[[2+i,48-i],[17,48-i],[25+i*.4,54],[31+i*.4,64.7-i],[180.7-i*.4,64.7-i],[196.6-i,55-i*.6],[196.6-i,-68+i],[97.4,-68+i],[57.2,-95.6+i],[2+i,-95.6+i]];
side([[0,48],[26,48],[26,43],[182,43],[182,52.3],[196.6,52.3],[196.6,-68],[139,-68],[98,-95.9],[1,-95.9]],-45.1,45.1,blk,.5);
cam.add(put(cam,box(90.2,143.6,.4,blk),0,-23.9,.05));
/* cap over the front, with the camera name */
cam.add(solid([rr(-45,45,43,64.7,2,26),rr(-45,45,43,64.7,2,52)],blk));
for(const s of [-1,1]){const h=side(cov(0),s<0?-49:45.1,s<0?-45.1:49,blk,.3,[s<0?slotL:slot0]);const h2=side(cov(2),s<0?-52:48.9,s<0?-48.9:52,blk,.8,[s<0?slotL:slot0])}
/* ridge in the middle of the underside */
cam.add(solid([[98,-90],[56,-90],[56.1,-96.4]].slice(0,0).concat([rr(-21,21,-80,-95.4,-.1,57),rr(-21,21,-80,-96.2,-.1,62),rr(-21,21,-80,-96.2,-.1,99),rr(-18,18,-60,-68.4,-.1,146)]),blk,.9));

/* ================= top ================= */
{/* cage plate with its threads and windows */
 const g=F(cam,0,59.2,0,[0,0,1],[1,0,0]),q=k.shape([[-181,-45],[-181,45],[-50,45],[-50,-45]].map(([a,b])=>[a*S,b*S])),r3=[],r1=[];
 const circ=(u,x,r)=>{const c=new T.Path;c.absarc(-u*S,x*S,r*S,0,PI*2,true);q.holes.push(c)};
 for(const x of [36,27,18,-18,-27,-36])r1.push([35,x,1]);for(const x of [18,9,0,-9,-18])r1.push([44,x,1]);
 for(const u of [53,161])for(let i=-3;i<=3;i++)r1.push([u,i*9]);for(const u of [89,125])for(let i=-4;i<=4;i++)r1.push([u,i*9]);for(const u of [62,80,98,116,134,152])for(const s of [-1,1])r1.push([u,s*36]);
 for(const u of [71,107,143])for(const x of [-29.2,0,29.2])r3.push([u,x]);
 for(const [u,x,f] of r1)if(!f)circ(u,x,3.1);for(const [u,x] of r3)circ(u,x,4.6);
 for(const c of [71,107,143])for(const s of [-1,1])for(const t of [-1,1]){const e=s>0?14:13.8;const w=[[1.4,10.8],[7.6,7.7],[10.2,3.5],[e,3.5],[e,29.6],[10.4,29.6],[7.6,21.4],[1.4,18.4]].map(([a,b])=>new T.Vector2(-(c+s*a)*S,t*b*S));q.holes.push(new T.Path(w))}
 const pl=k.ext(q,5.5*S,blk,.25*S);g.add(pl);
 const Z=UP(64.75);
 for(const [u,x] of r1)pt('t14',put(Z,ring(3.9,3.1,.25,bd),X(u),x,0),{n:[0,0,1]});for(const [u,x,f] of r1)if(f)put(Z,cyl(3.1,.1,dk),X(u),x,0);
 for(const [u,x] of r3){const h=G(Z,X(u),x,0);h.add(ring(9.4,8.7,.3,key));h.add(ring(5.6,4.6,.35,bd));for(let i=0;i<4;i++)put(h,cyl(1.5,.1,dk),Math.cos(i*PI/2)*7.2,Math.sin(i*PI/2)*7.2,0);pt('t38',h,{n:[0,0,1]})}
 put(Z,frame(118,81,.35,.8,3,bd),X(107),0,0);for(const u of [53,161])for(const s of [-1,1]){scr(Z,X(u),s*36,0,2.6);tri(Z,X(u),s*42.6,1.3,s*PI/2-PI/2+PI);tri(Z,X(u)+(u<60?7:-7),s*36,1.3,u<60?PI:0)}
 for(const s of [-1,1])scr(Z,X(44),s*27,0,2);
 /* what lies below it: the fan intake */
 {const I=UP(43.1);I.add(put(I,box(122,86,.1,dk),X(107),0,0));const f=G(I);for(let i=-9;i<9;i++){const o=box(46,1.1,1.6,'#5a0f0b');o.rotation.z=-.62;const c=X(84)+i*1.2;put(f,o,c,i*4.4,.2)}put(f,frame(56,74,2,1.4,4,'#5a0f0b'),X(81),0,0);const t=txt('INTAKE',12,{w:900,sx:.9});t.rotation.z=-PI/2;put(f,t,X(120),0,.3);lab(f,5,78,X(110),0,.3);pt('fanin',f,{n:[0,0,1],at:[X(84)*S,0,16*S]})}
 /* port of the top handle */
 {const h=G(Z);lab(h,13.4,27.6,X(37.4),0,.06,{cut:(g,P,at)=>{for(const x of [9,0,-9])gap(g,P,at,X(44),x,4);gapR(g,P,at,X(35),0,7,13)}});const c=G(h,X(35),0,.05);c.add(rb(5.4,11.6,1,2.6,bd,.2));for(const y of [-3.4,0,3.4])put(c,cyl(1.1,.5,gold),0,y,.9);pt('hport',c);for(const s of [-1,1])put(h,cyl(1.7,.12,dk),X(38.6),s*8,.08)}
 /* rear part */
 {const r=solid([rr(-45,45,59.2,64.7,1.6,166.5),rr(-45,45,59.2,64.7,1.6,180.7),rr(-45,45,51,55.4,1.6,196.4)],blk);cam.add(r);put(Z,frame(1,84,.3,.5,.4,bd),X(168.4),0,0);
  for(const x of [-31.6,-13.6,13.4,31.6])scr(Z,X(175.6),x,0,2.3);
  const e=Math.atan2(9.3,15.7),W=F(cam,0,60.05,-188.55,[0,Math.sin(e),Math.cos(e)],[1,0,0]);const w=G(W,0,0,.1);
  {const h=G(w,0,-11,0);h.add(rb(12.4,53,.5,2,bd,.15));lab(h,6.4,36,2,8.5,.6,{cut:(g,P,at)=>gap(g,P,at,2,11,2.6)});const t=txt('POWER TAP 3.0A MAX',2.2,{w:700});t.rotation.z=PI/2;put(h,t,-3.6,7,.6);
   const c=G(h,0,-17.6,.4);c.add(plate([[-4.6,-7.4],[4.6,-7.4],[4.6,7.4],[-3,7.4],[-4.6,5.8]],1,bd,.3));for(const y of [-3.6,3.6]){put(c,cyl(1.7,.3,gold,{seg:14}),0,y,.95);put(c,cyl(1.05,.1,dk),0,y,1.2)}pt('ptap',c)}
  scr(w,0,0,.5,2);scr(w,0,27,0,2.2)}}
/* front ledge with the monitor port */
{const Z=UP(48.05),h=G(Z);lab(h,8.2,75,X(14),0,.05,{cut:(g,P,at)=>{gapR(g,P,at,X(14),0,8.2,25);for(const s of [-1,1])gap(g,P,at,X(14),s*32,3.4)}});for(const s of [-1,1]){ph(h,X(14),s*32,2.1,nik,'m4');for(const [a,b,c] of [[-5.4,0,0],[5.4,0,PI],[0,s*5.4,s*PI/2+PI]])tri(h,X(14)+a,s*32+b,1.1,c);scr(Z,X(9.6),s*39,0,2.2)}
 for(const [s,t] of [[1,'ATTACH'],[-1,'MONITOR']]){}
 const c=G(h,X(14),0,.05);c.add(rb(7.6,23.6,1.5,1.6,bd,.4));put(c,rb(5.6,20.4,.1,.8,dk,.02),0,0,1.5);for(let i=0;i<14;i++)for(const x of [-1.4,1.4])put(c,cyl(.52,.4,gold,{seg:10}),x,-9.1+i*1.4,1.5);pt('port1',c);
 const t=txt('MONITOR',1.9,{w:700});t.rotation.z=-PI/2;const b=ink(new T.PlaneGeometry(2.6*S,10*S),'#0b0c0d');put(h,b,X(14),18,.09);put(h,t,X(14),18,.13);const t2=txt('ATTACH',1.9,{w:700}),b2=ink(new T.PlaneGeometry(2.6*S,9*S),'#0b0c0d');t2.rotation.z=-PI/2;put(h,b2,X(14),-18,.09);put(h,t2,X(14),-18,.13)}

/* ================= front ================= */
{const f=.35;/* names */
 {const g=F(cam,0,0,-26,[1,0,0],[0,1,0]);put(g,outline('RANGER',70.4,9.6,8),0,53.8,.12)}put(FR,outline(V.name,V.nameW,5.2,3.4),0,41.8,.45+f);
 for(const s of [-1,1])for(const y of [30,-30])arrow(FR,s*42,y,s>0?PI:0,.9,.5+f);for(const s of [-1,1])arrow(FR,s*33.7,-38.6,PI/2,.9,.5+f);
 /* bay of the lens mount */
 const g=G(FR,0,0,f);g.add(put(g,rb(80,72.6,.5,1,wht,.1),0,0,0));lab(g,76,70,0,0,.55,{cut:(c,P,at)=>{c.fillStyle='#d9dcdb';for(const s of [-1,1]){const [a,b]=at(s*36-2.6,27);c.fillRect(a,b,5.2*P,54*P);for(const t of [-1,1]){const [m,n]=at(s*33.7,t*30);c.beginPath();c.arc(m,n,5.2*P,0,7);c.fill()}}}});
 for(const s of [-1,1]){fit(g,'SHIMMED MOUNT REQUIRED',2.9,s*36.4,0,48,{w:600,z:.6,a:s>0?PI/2:-PI/2,color:'#0b0c0d'})}
 pt('mount0',g,{at:[-36*S,20*S,0]});
 const o=G(g);put(o,rb(66,54,.5,13,bd,.1),0,0,.4);put(o,rb(60,49,.3,11,dk,.05),0,0,.7);put(o,frame(56,44,.8,4,9,key),0,0,.9);
 const lp=G(g,0,0,.9);lp.add(frame(53.6,35,1.2,3.2,3,bd));for(const [x,y] of [[-22.6,18.6],[22.6,18.6],[-22.6,-18.6],[22.6,-18.6]])put(lp,rb(3.6,2.4,.5,.6,key,.1),x,y,0);put(lp,rb(17,3.6,1.3,1.4,key,.2),0,18.8,0);put(lp,rb(34,3.4,1,1,key,.2),0,-20,0);pt('olpf',lp);
 const se=G(g,0,0,1);se.add(box(48.6,28.6,.1,'#050506'));put(se,box(V.sensor[0],V.sensor[1],.08,k.mat('#14121f',{metalness:.5,roughness:.22})),0,0,.08);pt('sensor',se);
 {const c=G(g,0,31.6,.5);c.add(cyl(4.4,.8,bd));put(c,cyl(1.7,.1,dk,{seg:6}),0,-.4,.8);const t=txt('OLPF',1.5,{w:700});put(c,t,0,2.6,.86);line(c,[[2.6,-.3],[4,-.3]],.35,.86);pt('olpflock',c);for(const s of [-1,1]){const l=G(g,s*7.2,33.6,.62);line(l,[[-1,-1],[1,-1],[1,.4],[-1,.4],[-1,-1]],.35,0,'#0b0c0d');line(l,s<0?[[-1,.4],[-1,1.6],[-2.2,1.6],[-2.2,.8]]:[[-.7,.4],[-.7,1.5],[.7,1.5],[.7,.4]],.35,0,'#0b0c0d')}}
 {const c=G(g,0,-32.4,.5);c.add(rb(32,5,1,2.4,bd,.3));for(let i=0;i<12;i++)put(c,cyl(.85,.5,gold,{seg:12}),-14+i*2.545,0,.9);pt('mpins',c)}
 for(const s of [-1,1])for(const t of [-1,1]){const q=G(g,s*33.7,t*30,.5);q.add(ring(4.2,2.4,.3,wht));q.add(ring(2.4,1.9,.2,nik));put(q,cyl(1.9,.1,dk),0,0,0);pt('mthread',q)}for(const [x,y] of [[25.8,31.6],[-24,-32.6]])put(g,cyl(1.9,.4,nik),x,y,.5);
 /* lower panel */
 {const p=G(FR,0,0,f);p.add(plate([[-40.3,-49],[-36,-40.4],[36,-40.4],[40.3,-49],[40.3,-88],[36,-92],[-36,-92],[-40.3,-88]],1.5,blk,.9));const z=1.55;put(p,rb(17,5.4,.4,1.6,bd,.15),0,-45.1,z);for(let i=-3;i<=3;i++)put(p,cyl(.75,.1,dk),i*2.05,-45.1,z+.4);
  for(const [s,id] of [[-1,'mic1'],[1,'mic2']]){const m=G(p,s*30.6,-54.2,z);m.add(rb(18,11,.4,.8,bd,.15));for(let r=0;r<5;r++)for(let c=0;c<8;c++)put(m,cyl(.62,.1,dk,{seg:10}),-7.4+c*2.1+(r%2?.5:0),-3.8+r*1.9,.4);pt(id,m)}
  const b=G(p,0,-66,z);b.add(cyl(17.3,1.2,wht));put(b,ring(17.4,16.8,.3,bd),0,0,1.1);put(b,ring(13.2,12.9,.1,bd),0,0,1.18);for(let i=0;i<14;i++){const a=i/14*PI*2;line(b,[[10*Math.cos(a),10*Math.sin(a)],[13*Math.cos(a+.55),13*Math.sin(a+.55)]],.35,1.26,'#1c1d1e')}put(b,k.dome?cyl(10,1.4,red):cyl(10,1.4,red,{top:9.2}),0,0,1.1);
  arc(b,'RED DIGITAL CINEMA',2.7,15,90,170,0,1.3,'#0b0c0d');arc(b,'RANGER',3.9,15,270,96,1,1.3,'#0b0c0d');scr(p,-7.5,-86.8,z,2.6)}
 /* PL mount and its cap: size from the photo on p. 22 and 17 */
 {const M=G(FR,0,0,f+.5);{const q=k.shape(rr(-39.6,39.6,-36,36,2,0).map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27*S,0,PI*2,true);q.holes.push(c);M.add(k.ext(q,1.6*S,gr,.2*S))}
  const sil=put(M,ring(38,27,6,gr),0,0,1);for(const s of [-1,1])for(const t of [-1,1]){const w=G(M,s*33.7,t*30,1.6);w.add(cyl(3.6,1.4,nik));put(w,cyl(1.7,.1,dk,{seg:6}),0,0,1.4)}k.extra('pl',M);pt('pl',M,{at:[-34*S,-20*S,6*S]});
  const l=G(M);put(l,ring(40.9,31,24.5,key),0,0,6.4);for(let j=0;j<4;j++)for(let i=0;i<72;i++){const a=(i+(j%2)/2)/72*PI*2;if(Math.abs(((a+PI/4)%(PI/2))-PI/4)<.24&&0)continue;const o=box(1,2,4.4,bd);o.rotation.z=a;put(l,o,40.9*Math.cos(a),40.9*Math.sin(a),10.5+j*5.4)}put(l,ring(40.6,33,.6,bd),0,0,30.8);
  for(const d of [57,143,233,322]){const q=G(l);q.rotation.z=(d-90)*PI/180;put(q,plate([[-5.6,38],[5.6,38],[4.6,45],[3.2,46.6],[-3.2,46.6],[-4.6,45]],7,key,.8),0,0,22)}pt('pllock',l,{at:[Math.cos(57*PI/180)*42*S,Math.sin(57*PI/180)*42*S,27*S]});
  {const s=F(l,0,41.2,14,[1,0,0],[0,0,-1]);put(s,rb(20,12,.3,1,bd,.05),0,0,0);rect(s,0,0,15,8.6,.45);fit(s,'SHIMMED',2.6,0,1.9,12.4,{z:.45});fit(s,'MOUNT',2.6,0,-1.8,9.4,{z:.45})}
  const c=G(M);put(c,cyl(31,2,bd,{seg:72}),0,0,26);put(c,cyl(30,5,bd,{top:27,seg:72}),0,0,28);put(c,cyl(26,5.4,bd,{top:27.5,seg:72}),0,0,32.6);put(c,ring(20.4,20,.2,key),0,0,38);put(c,ring(17.8,17.4,.2,key),0,0,38);
  arc(c,'RED DIGITAL CINEMA',3.2,14.4,90,184,0,38.25);arc(c,'PROFESSIONAL',3.2,14.4,270,132,1,38.25);pt('plcap',c,{at:[0,0,38*S]})}}

/* ================= side with the LCD ================= */
{/* housings, seen from above: [x, u] */
 const top=30.4;
 plan([[-51,3],[-62,3],[-66.6,7],[-68.2,12],[-68.4,55],[-69.2,86],[-66,92],[-51,96]],top,30.4+6,blk,1.2);
 plan([[-51,88],[-69.2,88],[-83.1,121],[-81.9,122.6],[-73.6,126.8],[-60,133],[-51,133]],-5,27,blk,1.2);
 plan([[-51,60],[-62,60],[-68.6,88],[-77.4,121.2],[-75.8,124],[-64,130.6],[-51,133]],51,57,blk,1);
 cam.add(solid([[[-51,24],[-62,24],[-68.4,20],[-68.4,-25],[-63,-37],[-51,-37]].map(([x,y])=>[x,y,-2.6]),[[-51,28],[-63,28],[-69.4,22],[-69.4,-25],[-65,-37],[-51,-37]].map(([x,y])=>[x,y,-6]),[[-51,28],[-63,28],[-69.6,22],[-69.6,-25],[-65,-37],[-51,-37]].map(([x,y])=>[x,y,-88]),[[-51,28],[-61,28],[-63,22],[-63,-25],[-62,-37],[-51,-37]].map(([x,y])=>[x,y,-96])],blk,.9));
 cam.add(solid([[[-51,-30],[-61,-30],[-63.4,-36],[-63.4,-78],[-60,-81.6],[-51,-81.6]].map(([x,y])=>[x,y,-3]),[[-51,-30],[-62,-30],[-67,-36],[-67,-80],[-64,-82.4],[-51,-82.4]].map(([x,y])=>[x,y,-7]),[[-51,-30],[-62,-30],[-67,-36],[-67,-80],[-64,-82.4],[-51,-82.4]].map(([x,y])=>[x,y,-41]),[[-51,-30],[-60,-30],[-62,-36],[-61.4,-64],[-58,-66],[-51,-66]].map(([x,y])=>[x,y,-52]),[[-51,-30],[-60,-30],[-62,-36],[-61.4,-64],[-58,-66],[-51,-66]].map(([x,y])=>[x,y,-106]),[[-51,-30],[-55,-30],[-57,-36],[-57,-62],[-55,-64],[-51,-64]].map(([x,y])=>[x,y,-122])],blk,.9));
 cam.add(solid([[[-46,-80],[-60,-80],[-46.5,-95.4],[-46,-95.4]].map(([x,y])=>[x,y,-3]),[[-46,-80],[-64,-80],[-47,-95.4],[-46,-95.4]].map(([x,y])=>[x,y,-7]),[[-46,-80],[-64,-80],[-47,-95.4],[-46,-95.4]].map(([x,y])=>[x,y,-41]),[[-46,-80],[-54,-80],[-47,-95.4],[-46,-95.4]].map(([x,y])=>[x,y,-50])],blk,.9));
 /* rear column of connectors */
 cam.add(solid([[52,50],[46,56],[-62,-66],[-66.4,-60]].slice(0,0).concat([51.4,46,-61,-67.4].map((y,i)=>{const e=i==0||i==3?4:0;return [[-50,164+e*2],[-56,167+e*1.5],[-67.4+e,176.6],[-67.6+e,178.2],[-66.4+e,179.4],[-50.4,193.6-e*.6],[-50,193.6-e*.6]].map(([x,u])=>[x,-u,y])})),blk,.9).rotateX?new T.Group:new T.Group);
 {const pts=(e)=>[[-50,164],[-56,167],[-67.4+e,176.6],[-67.6+e,178.2],[-66.4+e,179.4],[-50.4,193.8-e*.4],[-50,194]];const lay=(y0,h,e)=>plan(pts(e),y0,h,blk,.8);lay(50.6,118,0);lay(-67,1,3)}
 const side0=LS(-52);/* base cover */
 /* grille over the intake behind the intake housing */
 {const g=LS(-52.05);const n=(u,y)=>u>129.4&&u<160&&y<46&&y>-18.6&&!(Math.hypot(u-160.56,y-50.2)<12)&&u-129<33;const go=new T.CircleGeometry(.95*S,10),pos=[];for(let r=0;r<44;r++)for(let c=0;c<11;c++){const u=131.4+c*2.95+(r%2?1.47:0),y=45-r*1.5;if(n(u,y))pos.push([X(u),y])}const im=new T.InstancedMesh(go,dk,pos.length),m=new T.Matrix4;pos.forEach(([x,y],i)=>im.setMatrixAt(i,m.makeTranslation(x*S,y*S,.06*S)));g.add(im);pt('intakel',im,{n:[0,0,1]})}
 const Z=LS(-69.7),ey=LS(-52);eye(ey,X(45.72),50.2);eye(ey,X(160.56),50.2);
 for(const [u,y] of [[179.6,60.8],[148.2,60.8],[117.6,60.8],[87.2,60.8],[56.6,60.8],[86,-70.8+0],[152,-62.8],[119,-62.8],[25.6,-88.4+0]])scr(ey,X(u),y,0);for(const [u,y] of [[40.5,-78.7],[7.2,-78.7]])scr(LS(-67.05),X(u),y,0,2);scr(Z,X(7.2),24.6,-.4,2);scr(ey,X(27),44,0);
 /* side LCD, keys, wheel */
 {const g=G(Z,X(61.2),-.2,0);g.add(rb(38,31.4,.7,1.6,bd,.2));g.add(put(g,rb(35.4,28.4,.1,.8,'#000000',.02),0,0,.7));k.lcdL=RedDSMC(V.menu);k.lcd0=k.lcdL.start({});const s=k.screen(35*S,28*S,890,(c,w,h,st)=>{let q=k.lcd0;if(st&&st.lcd)try{q=JSON.parse(st.lcd)}catch(e){}k.lcdL.side(c,w,h,q);const f=(p,m,o)=>{if(p)p.traverse(e=>{if(e.isMesh&&!e.userData.ink&&e.material.color){e.material.color.set(m?'#050505':o);e.material.roughness=1;e.material.emissive&&e.material.emissive.set(m||'#000').convertSRGBToLinear()}})},z=st||{},on=z.pwr!==0,G1='#17a02c',R1='#e01b10',A1='#e08a10';f(D.pwr,on?z.boot?A1:G1:0,'#1c2a1e');f(D.rec,!on||z.med===0?0:z.rec?R1:z.fin?A1:G1,'#2a2c2e');f(D.med,!on||z.med===0?0:z.rec?R1:z.fin?A1:G1,'#2a2c2e');f(D.front,on&&z.rec&&z.med!==0&&z.evt!==0?R1:0,'#2a0605')});put(g,s,0,0,.85);pt('lcd',g,{zoom:6,az:0});
  line(Z,[[X(80.2),-15.6],[X(80.2),-20.1],[X(76),-20.1]],.35,.1);line(Z,[[X(42.2),-15.6],[X(42.2),-20.1],[X(46.6),-20.1]],.35,.1);['a','b','c','d'].forEach((q,i)=>{const u=73.2-i*7.98,b=G(Z,X(u),-20.1,0);b.add(ring(2.9,2.45,.3,bd));const m=put(b,cyl(2.4,.8,key),0,0,0);const t=txt(q.toUpperCase(),2.3,{w:700});put(b,t,0,0,.86);pt('k'+q,b,{press:.03,zoom:5});if(i<3)line(Z,[[X(u-3),-20.1],[X(u-5),-20.1]],.35,.1)})}
 {const g=G(Z,X(23.8),0,0);g.add(cyl(16.6,.5,bd));const w=G(g,0,0,.4);w.add(ring(13.6,8.4,3,bd));for(let i=0;i<48;i++){const a=i/48*PI*2,o=box(2.4,.9,.5,key);o.rotation.z=a;put(w,o,12.4*Math.cos(a),12.4*Math.sin(a),3)}pt('wheel',w,{at:[-11*S,0,3*S]});g.add(put(g,cyl(8.2,1.2,key),0,0,.4));for(const [q,a] of [['up',PI/2],['down',-PI/2],['left',PI],['right',0]]){const b=G(g,5.8*Math.cos(a),5.8*Math.sin(a),1.6);b.add(cyl(1.7,.25,key));const e=G(b,0,0,.3);e.rotation.z=a;line(e,[[-.6,.9],[.5,0],[-.6,-.9]],.4,.05);pt('k'+q,b,{press:.02,zoom:4.6})}pt('kenter',put(g,cyl(2.9,1.6,nik,{top:2.5}),0,0,1.5),{press:.03,zoom:4.6});
  const a0=[];for(let i=0;i<=16;i++){const a=PI*.78+i/16*PI*.44;a0.push([X(23.8)+17.6*Math.cos(a),17.6*Math.sin(a)])}line(Z,a0,.4,.3);for(const [i,a] of [[0,.86],[16,-2.4-0]]){const [x,y]=a0[i];tri(Z,x,y,1.3,i?-PI*.28:PI*.28,.3)}}
 for(const [id,u,s] of [['kmenu',35.5,'MENU'],['kmode',20.1,'MODE']]){const b=G(Z,X(u),-27.6+2.4,-.6);b.add(ring(5,4.5,.8,bd));b.add(put(b,cyl(4.4,1.2,key),0,0,0));fit(b,s,2,0,0,6.4,{w:700,z:1.26});pt(id,b,{press:.03,zoom:5})}
 fit(Z,'RED DIGITAL CINEMA',4,X(48.4),25.6,75,{z:-1.2+.9});
 /* focal plane mark */
 {const g=G(LS(-67.1),X(26.2),-38.5,0);const c=[];for(let i=0;i<=20;i++)c.push([1.3*Math.cos(i/10*PI),1.9*Math.sin(i/10*PI)]);line(g,c,.35);line(g,[[0,-3],[0,3]],.35);pt('focal',g,{n:[0,0,1]})}
 /* PWR/REC */
 {const p=LS(-62.1);const g=G(p,X(65.6),-49.5,0);lab(g,20,27.6,-1.4,0,.12,{shape:[[-10,5],[-7,9],[-3.6,10],[-3.4,13.6],[8.4,13.6],[8.4,-13.6],[-3.4,-13.6],[-3.6,-10],[-7,-9],[-10,-5]],cut:(c,P,at)=>{gap(c,P,at,0,0,7.6);c.fillStyle='#0b0c0d';for(const y of [10.6,-10.6]){const [a,b]=at(-3,y+2.4);c.fillRect(a,b,10.4*P,4.8*P)}}});const b=G(g,0,0,.1);b.add(ring(7.2,6.3,1.2,bd));b.add(put(b,cyl(6.2,2.4,k.mat('#b3130c',{roughness:.3}),{top:5.2}),0,0,.2));pt('pwrrec',b,{press:.05,zoom:7});D.pwr=pt('pled',put(g,cyl(1.3,.5,'#1c2a1e'),0,10.6,.15));D.rec=pt('rled',put(g,cyl(1.3,.5,'#2a2c2e'),0,-11.1,.15));fit(g,'PWR',2.6,4.5,10.6,5.6,{w:600,z:.22});fit(g,'REC',2.6,4.5,-11,5.6,{w:600,z:.22})}
 /* rosette */
 {const h=3.4,g=G(LS(-67),X(23.58),-65.12,0);g.add(cyl(16.4,2.6,bd));for(let i=0;i<96;i++){const a=i/96*PI*2,o=box(6.6,.42,.8,key);o.rotation.z=a;put(g,o,12.8*Math.cos(a),12.8*Math.sin(a),2.5)}put(g,cyl(9.4,.5,bd),0,0,2.6);for(let i=0;i<4;i++){const a=i*PI/2;scr(g,10.6*Math.cos(a),10.6*Math.sin(a),h-.3,1.6);const t=txt('RED',2.4,{w:900,sx:1.1});t.rotation.z=a+PI/4-PI/2+(i>1?PI:0);put(g,t,6.8*Math.cos(a+PI/4),6.8*Math.sin(a+PI/4),h+.02)}const q=G(g,0,0,h-.3);q.add(ring(4,3,.4,nik));put(q,cyl(3,.1,dk));pt('rosette',g)}
 /* antenna */
 {const u=UP(30.5);lab(u,45,6.9,X(31.6),-58,.06,{s:2,cut:(c,P,at)=>{gap(c,P,at,X(23.2),-58,4.4);gapR(c,P,at,X(44),-58,18,4)}});const t=txt('ANTENNA',2.5,{w:700});t.rotation.z=PI;put(u,t,X(44),-58,.12);const g=G(u,X(23.2),-58,0);g.add(cyl(4.2,1.2,nik));put(g,cyl(4.6,7.4,gold,{seg:6}),0,0,1.2);put(g,cyl(3.4,1.6,gold),0,0,8.4);put(g,cyl(3.6,19,bd,{top:3.2}),0,0,10);pt('antenna',g)}
 /* AUX PWR 1.5 A on the slanted face */
 {const n=Math.atan2(13.9,33),f=F(cam,-69.2,0,-88,[-Math.sin(n)*-1,0,Math.cos(n)],[0,1,0]);const f2=LS(-69.35,86.4,37);lem(f2,'aux15',0,0,4.6,2);const q=LS(-61);fit(q,'AUX PWR',2.5,X(72),38.8,0,{w:600,z:.2});fit(q,'1.5A MAX',2.5,X(71.6),35.2,0,{w:600,z:.2});arrow(q,X(81.6),35.2,PI,.5,.2);line(q,[[X(81.4),35.2],[X(78.6),35.2]],.35,.2)}
 /* slanted housing: rear face with timecode, genlock, USB, audio */
 {const a=26.6*PI/180,A=F(cam,-73.8,0,-126,[-Math.cos(a),0,Math.sin(a)*1],[0,1,0]);
  const hs=G(F(cam,-73.2,0,-125.6,[-Math.cos(a),0,Math.sin(a)],[0,1,0]),0,0,1.5);A.parent.remove(A);
  lab(hs,8.6,43,-1.2,24,.05);const c1=G(hs,-1.2,0,.1);lem(c1,'timecode',0,41.4,4.9,5,3);bnc(c1,'genlock',0,25.5);{const u=G(c1,0,9.3,0);u.add(rb(6.4,8.8,.5,.8,bd,.1));put(u,box(4.6,7,.1,dk),0,0,.5);put(u,box(1.6,5.6,.3,wht),-.9,0,.5);for(let i=-1.5;i<2;i++)put(u,box(.3,.9,.1,gold),0,i*1.4,.6);pt('usb',u)}
  {const x=G(hs,-2.6,-15.6,0);x.add(cyl(11,.8,bd));put(x,cyl(9.6,.3,dk),0,0,.8);put(x,cyl(8.4,.9,bd),0,0,.8);for(let i=0;i<5;i++){const q=(-90+(i-2)*52)*PI/180;put(x,cyl(.95,.2,dk),5*Math.cos(q),5*Math.sin(q),1.65)}put(x,rb(8,4.6,1.4,2.2,nik,.3),0,12.4,.2);fit(x,'PUSH',1.7,0,12.4,0,{w:800,color:'#111',z:1.7});scr(x,8.4,-10.4,.6,1.7);pt('audio',x)}
  /* labels on the front face of the housing */
  const n=Math.atan2(13.9,33),f=F(cam,-76.2,0,-104.6,[Math.sin(n)*-1*-1*0+0,0,1],[0,1,0]);cam.remove(f);const fz=(y,h)=>{};
  const q=F(cam,-76.25,0,-104.6,[.388,0,.922],[0,1,0]),z=1.35;q.position.x-=0;
  fit(q,'TIMECODE',2.9,-1.6,46.8,0,{w:600,z:-1.2});arrow(q,-14,46.8,PI,.5,-1.2);line(q,[[-14,46.8],[-10,46.8]],.35,-1.2);fit(q,'GENLOCK',2.9,-1.6,31.2-0,0,{w:600,z:-1.2});arrow(q,-14,31.2,PI,.5,-1.2);line(q,[[-14,31.2],[-10,31.2]],.35,-1.2);
  {const t=UP(51.05);const w=txt('INTAKE',5.4,{w:900,sx:1.1});w.rotation.z=PI-.36;put(t,w,X(106),-59.4,.1);const o=txt('DO NOT OBSTRUCT',2.6,{w:600});o.rotation.z=PI-.36;put(t,o,X(105),-55,.1)}
  {const g=G(q,-4.6,9.6,-1.2);rect(g,0,0,11.6,7.4,.05);fit(g,'USB',2.8,.6,1.7,0,{w:600});fit(g,'PWR',2.8,.6,-1.7,0,{w:600});tri(g,-4.2,0,1,PI,.1)}
  {const g=G(q,1.4,-15.6,z);line(g,[[-15,5],[17,5],[19,3],[19,-3],[17,-5],[-15,-5]],.35,.1);fit(g,'AUDIO',4,-3.6,0,0,{w:600});tri(g,-12.4,0,1.2,PI,.1);line(g,[[3.6,0],[7,0]],.35,.1);line(g,[[7,4.4],[7,-4.4]],.35,.1);for(const [s,y] of [['LINE',2.8],['MIC',0],['+48V',-2.8]])fit(g,s,1.7,10.2,y,0,{w:600});const w=G(g,15.4,0,.05);w.add(rb(4.2,8.6,.4,.7,bd,.1));put(w,rb(2.6,3.4,1.5,.5,key,.2),0,2.2,.4);for(const y of [0,-2.6])put(w,box(2.4,.3,.1,key),0,y,.4);pt('audiosw',w)}}
 /* headphones */
 {const p=F(cam,-58.6,-44,-114.6,[-.94,0,.34],[0,1,0]);put(p,rb(9,14.6,1.4,1.4,blk,.4),0,0,-.4);lab(p,7.6,13.4,0,0,1.06);const g=G(p,0,0,1.1);g.add(cyl(3,.5,nik));put(g,cyl(1.75,.1,dk),0,0,.46);pt('phones',g);const q=LS(-62.05,102.4,-43.8);put(q,ink(new T.RingGeometry(2.7*S,3.1*S,24,1,0,PI)),0,0,.1);for(const s of [-1,1]){put(q,ink(new T.PlaneGeometry(1.5*S,3.2*S)),s*2.7,-1.3,.1)}tri(q,-5.4,-.4,1.1,PI,.1)}
 /* badge with a skull */
 {const g=G(LS(-52),X(148.6),-42.3,0);g.add(cyl(14.2,1,blk));put(g,ring(14.2,13.4,.4,bd),0,0,1);const e=G(g,0,-.4,1.1),c=INK;for(const s of [-1,1]){for(const w of [[[.4,11.4],[4.8,11],[1.6,1.8],[.4,1.4]],[[5.4,10.8],[8,9],[4.2,2.4],[2.4,2]],[[8.6,8.4],[10.4,4.6],[10,3],[5,2.8]],[[10.4,1.8],[8.6,1.8],[9.6,-4],[11,-3]],[[1.6,.4],[8,1.4],[8.2,.4],[2.6,-1.2]],[[8.4,-3.6],[7.6,-1.6],[4,-4.2],[1.6,-7.6],[3,-8.4],[6.4,-6.4]],[[.3,-8.4],[2.4,-9],[2.2,-12],[.3,-12.4]],[[2.8,-9.2],[5,-7.8],[4,-11.4],[2.6,-12]]]){const h=w.map(([x,y])=>[s*x*S,y*S]);put(e,ink(new T.ShapeGeometry(k.shape(h)),c),0,0,0)}}}
 /* connector column */
 {const P=F(cam,-59,0,-186.4,[-.79,0,.613],[0,1,0]);const c=G(P,0,0,1.0);lem(c,'ctrl',0,43.7,3.9,4);lem(c,'aux3',0,30.8,4.9,2);bnc(c,'sdi1',0,15.8);bnc(c,'sdi2',0,-2.3);bnc(c,'mon1',0,-20.4);lem(c,'gige',0,-36.4,5.4,9);{const l=put(c,cyl(1.7,.8,'#123c1c'),7.4,-43.8,0);put(c,ring(2.6,1.7,1,bd),7.4,-43.8,0);pt('greenled',l)}lem(c,'dcin',0,-56,7.8,4,3.6);
  const q=LS(-52.05),w=(s,u,y)=>{const t=txt(s,2.8,{w:600}),l=t.geometry.parameters.width*t.scale.x/S;put(q,t,X(u)+l/2,y,.12)};const N=[['CTRL',175,40],['AUX PWR',174.6,30.4],['SDI-1',174.6,15.8],['SDI-2',174.6,-2.3],['MON-1',174.6,-20.4]];
  /* the names stand on the flank of the column */
  const fl=F(cam,-61.7,0,-171.8,[.64,0,.77],[0,1,0]),W=(s,y,h=2.7,n=1)=>{const t=txt(s,h,{w:600}),l=t.geometry.parameters.width*t.scale.x/S,m=Math.min(1,11/l);t.scale.x*=m;t.scale.y*=Math.max(m,.8);put(fl,t,-3.6+l*m/2,y,1.05);for(let i=0;i<n;i++)tri(fl,-5-i*1.4,y,.8,PI,1.05)};W('CTRL',42.6);W('AUX PWR',31.2);W('3.0A MAX',27.8,2.2,0);W('SDI-1',15.8);W('SDI-2',-2.3);W('MON-1',-20.4);W('GIG-E',-36.4);W('DC-IN',-55.9,2.7,2)}
 for(const [u,y] of [[191.6,52.4],[191.6,22],[191.6,-32.6],[191.6,-63]])scr(ey,X(u),y,0,1.8);
 /* 24 V run/stop ports at the front */
 {const p=F(cam,-55,0,-2.4,[1,0,0],[0,1,0]);cam.add(solid([rr(-63,-47,-31.4,23,2,2.2),rr(-65,-47,-33,24,2.4,4),rr(-65,-47,-33,24,2.4,9)],blk));lab(p,15.6,53,.0,-4.4,.35,{cut:(c,P,at)=>{for(const y of [12.6,-12])gap(c,P,at,.2,y,7.2);c.fillStyle='#d9dcdb';const [a,b]=at(-7.8,-22.2);c.fillRect(a,b,15.6*P,8.4*P)}});fit(p,'24V RS',2.7,0,-24.4,9.4,{w:600,z:.45,color:'#0b0c0d'});fit(p,'2.5A MAX',2.7,0,-28,13,{w:600,z:.45,color:'#0b0c0d'});const c=G(p,.2,0,.4);lem(c,'rs1',0,12.6,5.6,3,2.8);lem(c,'rs2',0,-12,5.6,3,2.8)}}

/* ================= side with the media bay ================= */
{const Q=RS(52.05);eye(Q,45.72,50.2);eye(Q,163.16,50.2);eye(Q,45.72,-79.1);for(const [u,y] of [[56.4,61],[87,61],[117.4,61],[148,61],[179.4,61],[26.6,45],[191.6,12],[191.6,-33.2],[191.6,-63],[152,-63],[119,-63],[92,-59.6],[86,-70.8],[67,-70.8],[27,-73.6],[26,-88.6]])scr(Q,u,y,0,2.2);ph(Q,191.6,52.4,1.5,bd);
 {const g=G(Q);lab(g,95,5.6,104,40.6,.06,{cut:(c,P,at)=>gapR(c,P,at,104,40.6,62,4.4)});fit(g,'INTAKE: DO NOT OBSTRUCT',3.1,104,40.6,58,{z:.1});pt('intaker',g,{n:[0,0,1]})}
 /* secondary monitor port */
 {const g=G(Q);put(g,rb(77.4,12.8,.6,2,bd,.2),50.8,27.1,-.1);lab(g,71,7.4,50.8,27.1,.55,{s:2,cut:(c,P,at)=>{gapR(c,P,at,51.2,27.1,24.6,7.4);for(const u of [19,28,74,83])gap(c,P,at,u,27.1,3.2)}});for(const u of [19,28,74,83]){ph(put(g,G(g),0,0,.55),u,27.1,2,nik,'m4');for(const s of [-1,1])tri(g,u,27.1+s*5,.9,-s*PI/2,.56)}const c=G(g,51.2,27.1,.5);c.add(rb(23,8.4,1.2,1.6,bd,.4));put(c,rb(20.4,5.6,.1,.8,dk,.02),0,0,1.2);for(let i=0;i<14;i++)for(const y of [-1.4,1.4])put(c,cyl(.52,.4,gold,{seg:10}),-9.1+i*1.4,y,1.2);pt('port2',c)}
 {const g=put(Q,rb(68.4,26.6,.7,1.6,fuzz,.2),129.2,18.6,0);pt('velcro',g)}
 {const oct=(u,y)=>{const a=Math.abs(u-140.6)/54.4,b=Math.abs(y+27.6)/29.8;return a<1&&b<1&&a*.62+b*.62<1.02};Q.add(plate([[86.3,-8],[107,2.6],[172,2.6],[194.6,-7],[194.6,-49],[170,-58],[110,-58],[86.3,-49]],.4,bd,.2));const pos=[];for(let r=0;r<40;r++)for(let c=0;c<37;c++){const u=88+c*2.95+(r%2?1.47:0),y=.8-r*1.5;if(oct(u,y)&&Math.hypot(u-191.6,y+33.2)>4)pos.push([u,y])}const im=new T.InstancedMesh(new T.CircleGeometry(.95*S,8),dk,pos.length),m=new T.Matrix4;pos.forEach(([x,y],i)=>im.setMatrixAt(i,m.makeTranslation(x*S,y*S,.45*S)));Q.add(im)}
 lab(Q,26,36,182,18.4,.07,{shape:gm?[[169.6,35],[176,35],[176,20],[194.6,20],[194.6,-1],[169.6,6]]:[[169.4,35],[175.6,35],[175.6,9.4],[194.8,4.4],[194.8,-2],[169.4,5.4]]});
 /* media bay */
 cam.add(solid([rr(53,66,-66,12,4,5.3),rr(52,67.4,-67.4,13.2,4,8),rr(52,68.6,-67.4,13.2,4,77),rr(53,67.6,-66,12,4,79.6)].map(r=>r.map(([x,y,z])=>[x>64&&(y>9||y<-63)?x-1.6:x,y,z])),blk,.9));
 {const Y=RS(68.65),g=G(Y);for(const u of [13.4,72])for(const y of [5.7,-59.7])scr(g,u,y,0,2.2);put(g,outline('RED',59,14.4,8),42.6,-23,.12);line(g,[[26.1,13],[26.1,9]],.4);line(g,[[26.1,1.6],[26.1,-4]],.4);
  const h=G(g,26.1,5.7,.02);h.add(ring(2.6,1.6,.3,key));h.add(cyl(1.6,.1,dk));fit(h,'M3',1.4,0,3.2,0,{w:600,z:.05});pt('hookpt',h);const f=G(g,26.1,-8,0),c=[];for(let i=0;i<=20;i++)c.push([1.3*Math.cos(i/10*PI),1.7*Math.sin(i/10*PI)]);line(f,c,.35);line(f,[[0,-2.8],[0,2.8]],.35);pt('focalr',f,{n:[0,0,1]});pt('bay',g,{at:[42*S,-40*S,0]});
  const b=DN(-67.45),s=G(b,51,59,0);s.add(cyl(4.4,.7,bd));put(s,box(1.1,7.4,.12,dk),0,0,.7);pt('hookstore',s)}
 /* keys at the front of the bay */
 cam.add(solid([rr(46.4,65,-51.6,-2.4,3,-.6),rr(45,67,-52.6,-1.6,3,1.2),rr(45,67,-52.6,-1.6,3,9)],blk));
 {const f=F(cam,0,0,.6,[1,0,0],[0,1,0]);for(const [i,y] of [[1,-8.9],[2,-45.1]]){const b=G(f,56,y,0);b.add(ring(3.6,3,.3,bd));b.add(put(b,cyl(2.9,.9,key,{top:2.6}),0,0,0));fit(b,''+i,2.8,0,0,0,{w:800,z:.95});pt('ub'+i,b,{press:.04,zoom:6})}const b=G(f,56,-27.1,0);b.add(ring(7.2,6.2,.8,bd));b.add(put(b,cyl(6.1,2.2,k.mat('#b3130c',{roughness:.3}),{top:4.8}),0,0,0));pt('recfront',b,{press:.05,zoom:7});
  const q=F(cam,59.4,-54.9,-5.25,[1,0,0],[0,1,0]);q.add(put(q,rb(7.4,2.6,.4,1.2,bd,.1),0,0,0));D.front=pt('ledfront',put(q,rb(5.8,1.3,.4,.6,'#2a0605',.1),0,0,.3))}
 /* rear of the bay */
 {const g=F(cam,0,0,-79.7,[-1,0,0],[0,1,0]);const s=G(g,-59.8,-27.4,0);s.add(rb(10.4,48,.5,1.4,bd,.15));put(s,rb(7.4,33,.3,1,dk,.05),-.6,0,.5);put(s,rb(3.4,31,.8,.4,key,.1),-.2,0,.5);for(const t of [-1,1])put(s,cyl(1.1,.3,gold),-.2,t*13,1.3);pt('slot',s,{zoom:7});const t=txt('INSERT MEDIA',2.4,{w:700});t.rotation.z=PI/2;put(g,t,-66.4,-27.4,.12);line(g,[[-66.4,-15],[-66.4,-5.4],[-65,-5.4]],.3);line(g,[[-66.4,-39.6],[-66.4,-49.4],[-65,-49.4]],.3);D.med=pt('ledmed',put(g,rb(6.4,1.8,.5,.9,'#2a2c2e',.15),-59.5,-.3,0));
  const c=G(s,-.2,0,1.2);c.add(rb(5,36,42,.8,k.mat('#1b1d1f',{roughness:.5}),.3));const l=RS(2.6,0,0);c.add(l);cam.remove(l);const w=F(c,-2.55,0,21,[0,0,-1],[0,1,0]);cam.remove(w);c.add(w);w.position.set(-2.55*S,0,21*S);w.rotation.set(0,-PI/2,0);const m=txt('RED MINI-MAG',4.4,{w:900});put(w,m,0,0,.1);pt('card',c,{zoom:8});k.extra('card',c)}
 /* release of the battery */
 if(!gm){const g=G(Q,186.6,30.4,0);g.add(rb(15.4,21.6,1.2,2,bd,.4));const b=G(g,0,0,.9);b.add(rb(12.4,18.6,2,1.6,red,.5));lab(b,5.4,17,0,0,2.06,{cut:(c,P,at)=>gapR(c,P,at,0,0,5.4,10.6)});const t=txt('EJECT',3.2,{w:800});t.rotation.z=PI/2;put(b,t,0,0,2.1);pt('eject',b,{press:.05})}
 else{const g=G(cam,48.6,41,-187);const b=G(g);b.add(solid([[[0,-11],[4.6,-11],[4.6,8],[2,11.4],[0,11.4]].map(([x,y])=>[x,y,4]),[[0,-11],[5.4,-11],[5.4,8],[2.4,12],[0,12]].map(([x,y])=>[x,y,-9.4])],k.mat('#a81009',{roughness:.45}),.9));for(let i=0;i<9;i++)put(b,box(.5,1,11.6,'#6d0503'),5.2,-8+i*1.9,-8);pt('eject',b,{press:.05})}}

/* ================= rear ================= */
{const Z=G(BK,0,0,.05);
 /* opening under the cage plate */
 {const g=F(cam,0,0,-196.6,[-1,0,0],[0,1,0]);put(g,rb(82,5.6,.25,1.4,dk,.02),0,56.6-3.4+0,-0.2)}
 for(const x of [-30,0,30]){const g=G(Z,x,-65.6,0);g.add(rb(6.6,3.2,.3,.4,bd,.1))}
 if(!gm){const sl=[];for(const s of [-1,1]){lab(Z,18,112,s*34.6,-5.2,.1,{shape:[[43.4,50.9],[35.4,50.9],[35.4,3],[41.4,1.4],[41.4,-27],[35.4,-28.6],[35.4,-43.8],[26.4,-43.8],[26.4,-46.6],[31,-49.6],[31,-54.6],[27.6,-58],[27.6,-61.2],[43.4,-61.2]].map(([a,b])=>[s*a,b])});put(Z,rb(4,27,.5,1.2,bd,.1),s*37.6,-12.8,0);for(let i=0;i<7;i++)chev(Z,s*28,43.4-i*13.2,-PI/2,1.7,.15);}
  lab(Z,41.4,12.8,0,44.4,.1);lab(Z,41.6,37,0,-21,.1);
  const g=G(Z);g.add(plate([[-20.4,36.2],[20.4,36.2],[20.4,2.6],[17,-.6],[16,-6.6],[14,-8.9],[-14,-8.9],[-16,-6.6],[-17,-.6],[-20.4,2.6]],5.2,blk,.5));put(g,plate([[-13.3,35.8],[13.3,35.8],[4.6,-.4],[4.6,-3.4],[-4.6,-3.4],[-4.6,-.4]],.3,dk,.05),0,0,5.1);put(g,plate([[-10.8,35.6],[10.8,35.6],[3.2,-.2],[-3.2,-.2]],.25,bd,.05),0,0,5.3);put(g,rb(7,6.4,.4,2.6,blk,.1),0,32.6,5.2);for(const [x,y] of [[0,32.2],[-16,4.2],[16,4.2]])scr(g,x,y,5.25,1.9);put(g,cyl(3.6,.3,key),7,18,5.2);pt('vlock',g);
  const q=G(Z,0,-52.3,0);q.add(rb(43,17,5,1,blk,.4));for(const s of [-1,1]){put(q,cyl(4.4,3,blk),s*17.2,13.4,0);scr(q,s*17.2,13.4,3,1.9);put(q,cyl(4,3,blk),s*24.2,0,0);scr(q,s*24.2,0,3,1.7)}put(q,rb(41,14.6,9.7,.8,bd,.4),0,-.6,0);put(q,box(38.4,6.2,.12,dk),0,3.4,9.75);for(let i=-2;i<=2;i++)put(q,box(1.2,4.4,.2,gold),i*6,3.4,9.8);pt('bcont',q)}
 else{lab(Z,82,5.6,2,47.4,.1);lab(Z,75,2.9,5.4,-60,.1);const g=G(Z);lab(g,81.6,74.4,2,-7.4,.1,{shape:[[-38.6,29.7],[42.7,29.7],[42.7,-.6],[25,-.6],[23,1.6],[14,1.6],[8,-1.6],[5.4,-7.4],[8,-13.2],[14,-16.4],[23,-16.4],[25,-14.2],[42.7,-14.2],[42.7,-44.6],[-44,-44.6],[-44,-38],[-22,-38],[-22,-29],[-10.5,-29],[-10.5,13],[-22,13],[-22,19.6],[-38.6,19.6]]});
  for(const y of [37.2,-51.7])for(let i=0;i<5;i++)chev(Z,-15.2+13.2*i,y,0,1.75,.15);chev(Z,37.6,-7.4,0,1.75,.15);
  const kh=(x,y,e)=>{const q=G(g,x,y,.12);q.add(cyl(8.6,.15,bd));put(q,rb(e,8,.15,3.6,bd,.03),e/2,0,0);put(q,cyl(6.8,.1,dk),0,0,.15);put(q,rb(e-1,6,.1,2.8,dk,.02),e/2-.6,0,.15);star(q,0,0,3.4,.3);return q};kh(13.4,-7.4,17);kh(-37.4,-51.7,14);{const q=kh(-37,37.2,14);const c=k.mat('#a81009',{roughness:.45});put(q,plate([[-11.6,-5],[-5.6,12.6],[-1.6,8.6],[1.4,4.2],[10.6,4.2],[13,2.4],[13,-2.4],[10.6,-4.2],[1.4,-4.2],[.4,-7.4]],.3,c,.05),0,0,.24);star(q,-5.4,-1,2.8,.65);for(let i=0;i<4;i++)arrow(q,-2.6+i*1.1,6.6-i*3.4,-.4,.6,.62);for(let i=0;i<8;i++){const o=box(1.6,.7,.5,'#6d0503');o.rotation.z=.35;put(q,o,-10.9+i*.72,-3.4+i*2.1,.6)}}
  pt('gmount',g,{at:[24*S,12*S,0]});
  {const q=G(Z);put(q,rb(33,47,.5,1.6,blk,.15),-27.6,-8,0);lab(q,21.6,4.2,-33.6,11.4,.6);lab(q,14,22,-37.4,-8,.6);lab(q,21.6,4.2,-33.6,-26,.6);put(q,rb(11,38,3.4,1,bd,.4),-16,-8,.3);for(const y of [5.8,-22]){for(const x of [-39,-34])chev(q,x,y,0,.9,.62);const p=G(q,-19,y,2.4);p.rotation.y=-PI/2;p.add(cyl(1.7,2,gold));put(p,cyl(1.2,8,gold,{top:.6}),0,0,2)}fit(q,'FOR REMOTE OPERATION',1.9,-26.4,-8,30,{w:600,a:PI/2,z:.62});fit(q,'ATTACH BATTERY',1.9,-23.4,-8,22,{w:600,a:PI/2,z:.62});pt('bcont',q,{at:[-16*S,-8*S,3*S]})}}
 /* exhaust, seen from the rear and from below */
 const low=(x,u)=>{const a=Math.abs(x),m=u<98?-95.9:-95.9+(u-98)*27.9/41;return Math.min(m,-68)},slot=(p,x0,u0,x1,u1,w)=>{const a=new T.Vector3(x0,low(x0,u0),-u0),b=new T.Vector3(x1,low(x1,u1),-u1),d=b.clone().sub(a),mu=(u0+u1)/2,sl=(low(0,mu+.3)-low(0,mu-.3))/.6,n=new T.Vector3(0,-1,-sl).normalize(),c=new T.Vector3().crossVectors(n,d);if(d.x<0){d.negate();c.negate()}const g=F(cam,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,d.toArray(),c.toArray());cam.remove(g);g.add(put(g,rb(d.length(),w,.35,.9,dk,.05),0,0,-.05));p.add(g)};
 for(const s of [-1,1]){const g=G(cam);for(let i=0;i<8;i++){const u=63.6+i*6;slot(g,s*22.6,u,s*(i<3?30:36),u,3.8)}for(let i=0;i<10;i++){const u=63.6+i*6;if(i<8)slot(g,s*21.2,u,s*27*0+s*21.6,u,.1);}pt('exhaust',g,{n:[0,-1,0],at:[s*30*S,-94*S,-90*S]});
  const c=G(cam);for(let i=0;i<9;i++){const u=66+i*6,m=-96.2+(Math.max(0,u-99)*28/47),o=G(c,s*21.05,m+6,-u);o.add(box(.3,8.6,3.4,dk));const b=box(9.4,.3,3.4,dk);if(u<99)put(c,b,s*16,-96.35,-u)}pt('exhaust',c)}
 {const a=Math.atan2(27.9,41),W=F(cam,0,-96.1+17*.596+.0,-116-.0,[0,Math.sin(a+.0),-Math.cos(a+.0)],[1,0,0]);const g=G(W,0,0,-.2);ph(g,0,0,3,bd,'bhole')}
 for(const s of [-1,1]){const a=Math.atan2(27.9,41),W=F(cam,0,-95.9+25*.68,-123,[0,Math.sin(a),-Math.cos(a)],[1,0,0]);lab(W,26,12.6,0,s*29.4,.12,{cut:(c,P,at)=>gapR(c,P,at,0,s*29.4-s*2.8,25,6.4)});fit(W,'EXHAUST',2.7,0,s*26.6+1.5,0,{w:900,z:.16,a:s>0?PI:0});fit(W,'DO NOT OBSTRUCT',2.3,0,s*26.6-1.5,0,{w:600,z:.16,a:s>0?PI:0})}}

/* ================= underside ================= */
{const B=DN(-96.0),h=G(B,0,0,.3);lab(h,74.4,14,50.6,0,.02,{r:7,s:2,cut:(c,P,at)=>{for(const [u,r] of [[19,3.9],[31.5,5.6],[44,3.9],[56.5,5.6],[69,3.9],[81.5,5.6]])gap(c,P,at,u,0,r)}});
 for(const u of [19,44,69])ph(h,u,0,3.1,nik,'b14');for(const u of [31.5,56.5,81.5])ph(h,u,0,4.6,nik,'b38');
 fit(h,'1/4-20',2.7,19,16.4,0,{w:600,a:PI/2});fit(h,'3/8-16',2.7,31.5,16.4,0,{w:600,a:PI/2});for(const u of [19,31.5])line(h,[[u-4,8.6],[u-4,12],[u+4,12],[u+4,8.6]].map(([a,b])=>[a,b]),.3);fit(h,'12.5mm',2,25.2,-15.6,0,{w:600,a:PI});line(h,[[19,-8.6],[19,-15.6],[20.6,-15.6]],.3);line(h,[[31.5,-8.6],[31.5,-15.6],[29.8,-15.6]],.3);
 for(const s of [-1,1])for(const u of [11,17])scr(h,u,s*35,-.2,2);scr(h,6,3,-.2,2);put(h,frame(14.6,28.8,.15,.4,2,key),45.4,-26.6,-.2);
 const C=DN(-68.05);for(let i=-4;i<=4;i++)ph(C,171.21,i*9,3.1,nik,'b14r');line(C,[[175,36.4],[178.4,36.4],[178.4,7]],.3);line(C,[[175,-36.4],[178.4,-36.4],[178.4,-7]],.3);fit(C,'1/4-20',2.8,178.4,0,0,{w:600,a:PI/2});for(const x of [-30,0,30]){put(C,rb(10,6,.3,1.6,bd,.1),192.4,x,-.2);scr(C,188.4,x,.05,1.8)}}
};
