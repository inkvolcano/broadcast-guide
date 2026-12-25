/* RED V-RAPTOR XL: 3D body. Measures from the dimensioned drawings of the guide 955-0202 (PDF p. 275-281), colours and texts from the photos on p. 14-20.
   Use: build: XL_BUILD({menu: VXL, name: '8K-VV'})     menu = the menu tree for the LCD, name = text on the front plate, x: true = the [X] with its X marks (guide 955-0226 p. 14, 17). Model "gold" = Gold Mount, else V-Lock.
   Scale: S = 0.07 units per mm. X = to the right seen from the front (lens axis = 0), Y = up (lens axis = 0), u = distance behind the front bars.
   Front is +z, the side with the LCD is at -x. */
window.XL_BUILD=V=>(k,model)=>{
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
const cam=G(k.scene,0,14,96),gm=model=='gold';
/* faces. Local axes: L x = u; R x = -u; U x = -u, y = X; B x = u, y = X; E x = -X */
const FR=F(cam,0,0,-9,[1,0,0],[0,1,0]),L=F(cam,56,0,0,[0,0,-1],[0,1,0]),LF=F(cam,63,0,0,[0,0,-1],[0,1,0]),R=F(cam,-62,0,0,[0,0,1],[0,1,0]),U=F(cam,0,65,0,[0,0,1],[1,0,0]),B=F(cam,0,-95.9,0,[0,0,-1],[1,0,0]),E=F(cam,0,0,-191.1,[-1,0,0],[0,1,0]);
const X=u=>-u,pt=(id,o,x)=>k.part(id,o,x);
const hole=(p,x,y,r=3.2,c=nik)=>{const g=G(p,x,y,0);g.add(ring(r+1,r,.35,c));put(g,cyl(r,.12,dk),0,0,0);for(const q of [r*.9,r*.8])put(g,ring(q,q-.12,.16,'#3b3e40'),0,0,.05);return g},scr=(p,x,y,z=0,r=2.2)=>{const g=G(p,x,y,z);g.add(ring(r+.8,r,.16,bd));g.add(cyl(r,.35,steel));put(g,cyl(r*.5,.08,dk,{seg:6}),0,0,.33);return g};
const fit=(p,s,h,x,y,w,o={})=>{const t=txt(s,h,{w:900,...o});if(w)t.scale.x*=w/(t.geometry.parameters.width*t.scale.x/S);if(o.a)t.rotation.z=o.a;put(p,t,x,y,o.z??.1);return t};
/* flat body: outline [X,u], from y0 down over h */
const plan=(q,y0,h,m=blk,b=.5)=>{const g=F(cam,0,y0,0,[1,0,0],[0,0,1]);g.add(plate(q.map(([a,u])=>[a,-u]),h,m,b));return g};
const arrow=(p,x,y,a,s=1,z=.1,c=INK)=>{const o=ink(new T.ShapeGeometry(k.shape([[-1.5,1.7],[2,0],[-1.5,-1.7],[-.5,0]].map(([m,n])=>[m*S*s,n*S*s]))),c);o.rotation.z=a;return put(p,o,x,y,z)};
/* diagonal stripes, w x h, with room for holes and texts */
const hatch=(w,h,cut)=>{const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*h/w);const g=c.getContext('2d'),p=768/w;g.strokeStyle='#dfe3e2';g.lineWidth=1.5*p;for(let x=-c.height;x<768+c.height;x+=3.6*p){g.beginPath();g.moveTo(x,0);g.lineTo(x+c.height,c.height);g.stroke()}g.globalCompositeOperation='destination-out';cut&&cut(g,p,c);const t=new T.CanvasTexture(c);t.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(w*S,h*S),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));o.userData.ink=1;return o};

/* ================= body ================= */
/* section of the body: l and m = distance of the LCD side and the media side from the lens axis */
const sec=(l,m,u,t=65,b=-88.3,s=54,h=s)=>[[h-4,t],[h,t-4],[h,53],[m,45],[m,Math.max(-77,b+9)],[s,b+3.3],[s-4,b],[-s+4,b],[-s,b+3.3],[-l,Math.max(-77,b+9)],[-l,45],[-h,53],[-h,t-4],[-h+4,t]].map(([x,y])=>[x,y,-u]);
const bored=(q,u0,u1)=>{const h=k.shape(q.map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27.5*S,0,PI*2,true);h.holes.push(c);return put(cam,k.ext(h,(u1-u0)*S,blk,.25*S),0,0,-u1)};
bored([[-49.5,53],[49.5,53],[49.5,-85],[-49.5,-85]],9,16.4);bored(sec(58,59,0),15.4,18.6);bored(sec(62,63,0),18.4,38);
cam.add(solid([sec(62,63,37.9),sec(62,63,49),sec(62,56,56),sec(62,56,163.5),sec(62,56,168,65,-88.3,54,40),sec(60,55,186,65,-76,54,38),sec(50,49,191.1,61,-73,49,35)],blk));
/* lower step under the front part */
cam.add(solid([[[50,-87],[50,-93],[47,-95.9],[-47,-95.9],[-50,-93],[-50,-87]].map(([x,y])=>[x,y,-9]),[[50,-87],[50,-93],[47,-95.9],[-47,-95.9],[-50,-93],[-50,-87]].map(([x,y])=>[x,y,-52]),...[[40,-87,38.5,-88.6,23,-95.9,63],[40,-87,38.5,-88.6,23,-95.9,139],[40,-87,38.5,-88.2,23,-88.4,150]].map(([a,b,c,d,e,f,u])=>[[a,b],[c,d],[e,f],[-e,f],[-c,d],[-a,b]].map(([x,y])=>[x,y,-u]))],blk,.95));
/* bars across the top and the bottom of the front */
for(const [s,t,y0,y1] of [[1,65,53.4,49],[-1,95.9,83.6,78]]){const lip=(x,y,tp,u)=>[[-x,y*s,-u],[-x,(tp-5)*s,-u],[-x+5,tp*s,-u],[x-5,tp*s,-u],[x,(tp-5)*s,-u],[x,y*s,-u]];cam.add(solid([lip(52.6,y0,t-1,0),lip(54,y0-.6,t,1.4),lip(54,y1,t,9),lip(54,y1-4,t,16)],blk,.93));
 for(let i=-4;i<4;i++)put(cam,rb(5,8.4,.6,.8,bd,.2),i*10+5,s*(y1-3.2),-8.9)}

/* ================= front ================= */
{for(let i=-4;i<=4;i++)for(const y of [58.76,-89.66])pt('fhole',put(cam,hole(cam,i*10,y),i*10,y,-.05),{n:[0,0,1]});
 for(const s of [-1,1]){/* ribs beside the lens */const x=s*46.6;for(const [a,b] of [[38,8],[6,-34],[-46,-60],[-63,-79]])put(FR,frame(5,a-b,.7,.8,1,blk),x,(a+b)/2,0)}
 for(const s of [-1,1]){const m=s>0;pt('mic',put(FR,cyl(.9,.75,dk),s*23,49.4,0));fit(FR,m?'MIC-1':'MIC-2',2.5,s*30,42.8,0,{w:600,z:.7});line(FR,[[s*26,42.8],[s*23,42.8],[s*23,46.6]],.35,.7)}
 /* name plate */
 {const g=G(FR,0,-57.5,0);g.add(rb(69.4,27,1.6,2.4,bd,.4));put(g,frame(69.4,27,.4,.7,2.4,key),0,0,1.5);fit(g,'RED DIGITAL CINEMA',3.7,0,7.2,59,{z:1.7});fit(g,V.name||'8K-VV',11.4,0,-3.6,56,{z:1.7});pt('label',g);if(V.x)fit(cam,'X',4.6,56,-63,6.4,{z:-14.4})}
 /* wing with the viewfinder ports */
 {cam.add(solid([rr(47,66.6,14.6,59,5,14),rr(46,67.6,14,60,5.6,15.6),rr(46,67.6,14,60,5.6,30),rr(50,63,18,56,5,36)],blk));const w=F(cam,0,0,-14,[1,0,0],[0,1,0]);
  {const g=G(w,55,41.6,0);g.add(ring(7,5,.8,bd));g.add(cyl(5.6,1.2,nik));put(g,ring(4.85,3.9,6.6,nik),0,0,0);put(g,cyl(3.9,4.6,'#d8d2c0'),0,0,0);put(g,ring(2.1,1.6,5.8,nik));put(g,cyl(.6,6,gold));for(const s of [-1,1]){const l=cyl(1,1.4,nik);l.rotation.x=s*-PI/2;put(g,l,0,s*4.6,4.6)}pt('evf',g)}
  const lemo=(p,x,y,r,n,id,o=2.2)=>{const g=G(p,x,y,0);g.add(ring(r+1.6,r,.5,bd));g.add(ring(r,r*.74,o,nik));g.add(cyl(r*.74,.4,dk));put(g,cyl(r*.52,o*.7,'#6a5a33'),0,0,0);for(let i=0;i<n;i++){const q=i/n*PI*2+(n==2?0:PI/2);put(g,cyl(r*.1,.4,gold,{seg:10}),Math.cos(q)*r*.27,Math.sin(q)*r*.27,o*.7)}put(g,box(r*.14,r*.2,o,nik),0,r*.68,0);dot(g,-r-2.4,0,.3,.1,'#c33');pt(id,g);return g};
  lemo(w,55,25.6,5.4,2,'aux3');
  /* 24 V ports */
  cam.add(solid([rr(-69,-51,-51,-17,7,13.4),rr(-70,-50,-52,-16,8,15),rr(-70,-50,-52,-16,8,24)],blk));const v=F(cam,0,0,-13.4,[1,0,0],[0,1,0]);lemo(v,-59.9,-26,5.6,3,'rs1');lemo(v,-59.9,-42,5.6,3,'rs2');for(const [s,y] of [['1',-28.5],['2',-39.6]])fit(v,s,2.6,-67,y,0,{w:600});line(v,[[-67,-30.6],[-67,-32.4],[-59.9,-32.4]],.3);line(v,[[-67,-37.6],[-67,-35.6],[-59.9,-35.6]],.3);}
 {const g=F(cam,0,0,-15.4,[1,0,0],[0,1,0]);put(g,frame(6.4,14,.6,.8,1,blk),56,-6.5,0);put(g,frame(6.4,30,.6,.8,1,blk),56,-30,0);put(g,frame(6.4,24,.6,.8,1,blk),56,-59,0);put(g,frame(6.4,30,.6,.8,1,blk),-55,28,0);put(g,frame(6.4,18,.6,.8,1,blk),-55,2,0);const t=pt('tally',put(g,cyl(1.5,.6,'#3a0605'),56.6,3.4,.05));k.led={...(k.led||{}),tally:t};fit(g,'TALLY',1.9,55,.4,0,{w:600});line(g,[[54,3.4],[51.6,3.4],[51.6,.4]],.3)}
 /* ---- lens mount: mounting plate, PL mount with locking ring, cap ---- */
 {const M=G(cam),open=(w,h,r,d,m)=>{const q=k.shape(rr(-w/2,w/2,-h/2,h/2,r,0).map(([x,y])=>[x*S,y*S])),c=new T.Path;c.absarc(0,0,27.4*S,0,PI*2,true);q.holes.push(c);return k.ext(q,d*S,m,.3*S)};const gr=k.mat('#5a5d5f',{metalness:.55,roughness:.5}),g=G(M);
  put(g,open(82,76,5,1.4,bd),0,0,-9);put(g,open(77,70,3.4,5,gr),0,0,-8);for(const s of [-1,1])for(const t of [-1,1]){const q=G(g,s*33.65,t*29.9,-3);q.add(ring(3.6,2.7,.3,steel));q.add(cyl(2.7,.3,nik));put(q,cyl(1.3,.1,dk,{seg:6}),0,0,.28);pt('mountscr',q)}
  put(g,ring(27.4,26.6,36,dk),0,0,-24);put(g,ring(40,27.2,12.5,bd),0,0,-3);const fl=put(g,ring(34.5,27,2.6,nik),0,0,12.3);pt('mount',g,{at:[0,34*S,0]});
  const l=G(M);l.add(put(l,ring(40.8,35,17.5,key),0,0,2.4));for(let i=0;i<96;i++){const a=i/96*PI*2,o=box(.9,.7,16.6,bd);o.rotation.z=a;put(l,o,41*Math.cos(a),41*Math.sin(a),11.2)}put(l,ring(40.6,34,.7,bd),0,0,19.7);
  for(const d of [57,143,233,322]){const q=G(l);q.rotation.z=(d-90)*PI/180;put(q,plate([[-6,38],[6,38],[4.8,46],[3.2,47.4],[-3.2,47.4],[-4.8,46]],5.6,key,.6),0,0,13);put(q,cyl(1.1,.2,dk),0,43,18.6)}
  for(let i=0;i<4;i++){const s=new T.Shape,a0=PI/4+i*PI/2+.4;s.absarc(0,0,34.5*S,a0,a0+.8);s.absarc(0,0,29.6*S,a0+.8,a0,true);put(l,k.mesh(new T.ExtrudeGeometry(s,{depth:1.6*S,bevelEnabled:false,curveSegments:14}),bd),0,0,18)}
  pt('lock',l,{at:[Math.cos(57*PI/180)*43*S,Math.sin(57*PI/180)*43*S,18*S]});
  const c=G(M);c.add(put(c,cyl(26.6,10,bd),0,0,9));put(c,cyl(33.6,4,bd),0,0,15.4);put(c,cyl(30,6.4,bd,{top:24.4}),0,0,19.4);put(c,ring(24.4,23.4,.5,key),0,0,25.7);put(c,ring(17.6,17,.2,key),0,0,25.8);put(c,ring(12,11.4,.2,key),0,0,25.8);
  const arc=(s,h,r,a0,d,dn)=>[...s].forEach((q,i)=>{const b=(a0+(dn?1:-1)*(i-(s.length-1)/2)*d)*PI/180;const t=txt(q,h,{w:900,sx:1.05});t.rotation.z=b+(dn?PI/2:-PI/2);put(c,t,r*Math.cos(b),r*Math.sin(b),26.1)});arc('RED DIGITAL CINEMA',3,14.5,90,10.6);arc('PROFESSIONAL',3,14.5,270,10.6,1);arrow(c,20.6,20.6,-3*PI/4,1,19.6);pt('cap',c,{at:[0,0,26*S]});k.extra('cap',c)}
 /* sensor at the focus plane, behind its seal */
 {const s=G(cam,0,0,-36.9);s.add(cyl(27,.2,dk));put(s,box(44.5,25.8,.3,'#0b0c0d'),0,0,.2);put(s,box(...(V.sensor||[40.96,21.6]),.12,k.mat('#1b1730',{metalness:.5,roughness:.22})),0,0,.5);put(s,frame(49.3,30.3,3,1.2,2,bd),0,0,8);pt('sensor',s)}}

/* ================= side with the LCD ================= */
{for(const u of [17,53])scr(F(cam,-54,0,0,[0,0,1],[0,1,0]),X(u),59.4);for(const [u,y] of [[17,-56],[17,-12],[54,-81],[17,-82],[82,-81],[110,-81],[147,-81]])scr(R,X(u),y,0);
 /* strips with the names along the top */
 {const g=F(cam,-54,59.2,0,[0,0,1],[0,1,0]);g.add(put(g,rb(44,9.6,2.4,1.6,blk,.8),X(133),.2,-1.6));fit(g,'RED',5.4,X(133),.2,20.6,{z:1});for(const s of [-1,1])scr(g,X(133)+s*16,.2,.75);g.add(put(g,plate([[X(116),5],[X(109),-3],[X(102),-6.4],[X(70),-6.4],[X(63),-3],[X(56),5]],2.6,blk,.8),0,0,-1.4));fit(g,'V-RAPTOR-XL',2.9,X(86),1.6,27.6,{z:1.3})}
 /* panel with the LCD */
 const pz=2.4;R.add(plate([[X(11),-13],[X(11),51],[X(13),53],[X(80),53],[X(82),51],[X(82),-11],[X(80),-13]],pz,blk,.7));const T0=G(R,0,0,pz);
 {const g=G(T0,X(53.9),19.6,0);g.add(frame(52,40.6,1.1,1.8,2,key));g.add(rb(49,37.4,.15,.6,'#000000',.02));const s=k.screen(48*S,36*S,960,(c,w,h,st)=>{if(!k.lcdL){k.lcdL=RedLCD(V.menu);k.lcd0=k.lcdL.start({})}let q=k.lcd0;if(st&&st.lcd)try{q=JSON.parse(st.lcd)}catch(e){}k.lcdL.draw(c,w,h,q);const f=(p,m,c1)=>{if(p)p.traverse(o=>{if(o.isMesh&&!o.userData.ink&&o.material.color){o.material.color.set('#050505');o.material.roughness=1;o.material.emissive&&o.material.emissive.set(m=='#000'?c1:m).convertSRGBToLinear()}})};const D=k.led,z=st||{},rc=z.rec?'#e01b10':z.fin?'#e08a10':z.med===0?'#000':'#17a02c';f(D.tally,z.rec&&z.tally!=0?'#e01b10':'#000','#2a0605');f(D.rec,rc,'#2a2c2e');f(D.recm,rc,'#2a2c2e');f(D.cf,z.med===0?'#000':z.rec?'#e01b10':z.fin?'#e08a10':'#17a02c','#2a2c2e');f(D.ph,z.ph?'#2f62e8':'#000',z.ph?'#335':'#223')});put(g,s,0,0,.18);pt('lcd',g,{zoom:6.4,az:0})}
 const kb=(id,u,y,w,h,s,o={})=>{const g=G(T0,X(u),y,0);g.add(rb(w+3.8,h+4,1,1.6,blk,.4));put(g,rb(w+1.2,h+1.2,.2,.6,dk,.02),0,0,.95);const b=G(g,0,0,.9);b.add(rb(w,h,1,.8,key,.25));if(s=='u'||s=='d')put(b,ink(new T.ShapeGeometry(k.shape([[-1.9,-1.4],[0,1.7],[1.9,-1.4],[0,-.4]].map(([x,q])=>[x*S,q*S*(s=='u'?1:-1)]))),o.v?INK:'#7e8485'),0,0,1.06);else put(b,txt(s,2.4,{w:700}),0,0,1.06);pt(id,b,{press:.045,zoom:5.6});return g};
 [72,60,48.2,36.2].forEach((u,i)=>{kb('kt'+(i+1),u,46,5.6,5.6,'d');kb('kb'+(i+1),u,-5.7,5.6,5.6,'u')});
 kb('kmenu',20,38.1,8.4,5.6,'MENU');kb('kup',20,26,8.4,5.6,'u',{v:1});kb('kdown',20,14,8.4,5.6,'d',{v:1});kb('ksel',20,2.1,8.4,5.6,'SEL');pt('klock',put(T0,txt('LOCK',1.7,{w:600}),X(20),20.1,.12),{zoom:4.6});
 /* loudspeaker, power, REC */
 {const g=G(R,X(95.6),43.1,.05);g.add(rb(13.4,9,.2,1,bd,.05));for(let i=-3;i<=3;i++){const o=rb(.95,8.4,.14,.45,dk,.02);o.rotation.z=-.62;put(g,o,i*1.9,0,.14)}pt('speaker',g);const s=G(R,X(107.2),41.8,.1),sp=ink(new T.ShapeGeometry(k.shape([[-2.6,.8],[-1.4,.8],[.2,2.2],[.2,-2.2],[-1.4,-.8],[-2.6,-.8]].map(([x,y])=>[x*S,y*S]))));put(s,sp,0,0,0);for(const r of [1.5,2.5,3.5])put(s,ink(new T.RingGeometry(r*S,(r+.35)*S,12,1,-.7,1.4)),0,0,0)}
 {const g=G(R,X(110.1),28.1,0);R.add(put(R,rb(24,17.6,.5,1.6,blk,.3),X(103.6),27.8,0));put(R,frame(17.4,14.6,.12,.4,1.6,INK),X(100.4),27.4,.42);g.add(put(g,rb(9.4,15.4,1.3,4.7,bd,.4),0,0,.3));put(g,rb(6,11.4,.2,3,dk,.05),0,0,1.6);const n=G(g,0,1.8,1.7);n.add(cyl(2.8,1.5,key));put(n,ink(new T.RingGeometry(1*S,1.35*S,20,1,PI*.62,PI*1.76)),0,0,1.56);line(n,[[0,.4],[0,1.6]],.35,1.56);pt('power',g);const l=G(R,0,0,.5);fit(l,'ON',2.4,X(96.6),32.7,0,{w:700});fit(l,'OFF',2.4,X(96),21.6,0,{w:700});arrow(l,X(100.6),28.6,PI/2,.9);arrow(l,X(100.6),25.2,-PI/2,.9);const d=pt('pled',put(R,cyl(1.6,.5,'#0b5a18'),X(102),33.1,.4));k.led.power=d;glow(d)}
 {const g=G(R,X(103.2),-1.9,0);g.add(ring(10,6.4,2.2,blk));g.add(cyl(6.4,.3,dk));pt('rec',put(g,cyl(5.6,2.5,red,{top:5.3}),0,0,.3),{press:.05});k.led.rec=pt('recled',put(R,cyl(1.5,.5,'#555'),X(91),-1.9,.05));fit(R,'REC',2.9,X(85.4),-1.9,0,{w:600})}
 /* labels of the front ports */
 {const g=G(R,X(25),-33.6,0);g.add(rb(12.4,17,1.2,2.6,blk,.5));fit(g,'24V RS',2.5,0,4,0,{w:600,z:1.25});fit(g,'3A',2.5,0,0,0,{w:600,z:1.25});fit(g,'MAX',2.5,0,-4,0,{w:600,z:1.25})}}
/* air intakes on the sides: ribs over a dark opening with the fan behind it */
const grille=(p,sg,u0,u1,y1,y0,n,id)=>{const g=G(p,sg*(u0+u1)/2,(y0+y1)/2,0),w=u1-u0,h=y1-y0;g.add(rb(w,h,.2,2,dk,.05));for(const y of [-.36,-.12,.12,.36])put(g,box(w-1,.9,.2,bd),0,h*y,.15);for(let i=0;i<=n;i++)put(g,rb(1.7,h+1,1.5,.8,blk,.3),-w/2+i*w/n,0,.1);pt(id,g);return g};
const under=(p,x,y,w,s,h)=>{const t=txt(s,h,{w:600}),l=t.geometry.parameters.width*t.scale.x/S/2+1.4;put(p,t,x,y,.1);for(const q of [-1,1])line(p,[[x+q*l,y],[x+q*w/2,y],[x+q*w/2,y+2.6]],.35,.1)};
grille(R,-1,51.5,104.6,-15.4,-74.4,14,'intaker');under(R,X(78),-77.4,53,'INTAKE: DO NOT OBSTRUCT',2.2);
grille(L,1,57,89.4,-14.6,-74.2,8,'intakel');under(L,73.2,-77.5,33,'INTAKE',2.4);
/* rosettes, M6 */
for(const [p,x,h] of [[R,X(29.11),14],[LF,29.11,3.8]]){const g=G(p,x,-74.9,0);g.add(cyl(18.4,h-3,blk,{top:17.2}));put(g,cyl(16.4,2.4,steel),0,0,h-3);for(let i=0;i<60;i++){const a=i/60*PI*2,o=box(5.2,.55,.6,key);o.rotation.z=a;put(g,o,13.5*Math.cos(a),13.5*Math.sin(a),h-.7)}put(g,cyl(10.8,.5,bd),0,0,h-.6);for(let i=0;i<4;i++){const a=i*PI/2;scr(g,8.2*Math.cos(a),8.2*Math.sin(a),h-.1,1.5);const t=txt('RED',2.2,{w:900,sx:1.2});t.rotation.z=a+PI/4-PI/2;put(g,t,6.9*Math.cos(a+PI/4),6.9*Math.sin(a+PI/4),h+.02)}const q=G(g,0,0,h-.1);q.add(ring(3.7,3,.3,nik));put(q,cyl(3,.1,dk));pt('rosette',g)}

/* ================= connector housings on the LCD side ================= */
{const H=53.4;
 plan([[-55,103],[-58,103],[-64.1,108.2],[-68.3,110.7],[-72.1,114.9],[-80.6,128.8],[-81.2,129.8],[-81.1,130.8],[-59.4,144],[-59.4,147.6],[-61,149.4],[-77.6,161.4],[-78.8,163],[-78.8,165],[-77.6,167],[-57,179.8],[-55,182.5],[-50,182.5]],H,H+85,blk,1.2);
 /* rear faces: normal 30 degrees out of the rear */
 const P=(x,u)=>F(cam,x,0,-u,[-.866,0,.5],[0,1,0]),C1=P(-68.4,173.3),C2=P(-71.9,136.3),yy=h=>h-95.9;
 /* scalloped collars around the connectors */
 const col=(c,w,r,hs,y1,y0)=>{const f=y=>{let m=w;for(const h of hs){const d=Math.abs(y-yy(h));if(d<r)m=Math.max(m,Math.sqrt(r*r-d*d))}return m},a=[],b=[];for(let y=y1;y>=y0;y-=1.2){a.push([f(y),y]);b.unshift([-f(y),y])}c.add(plate([...a,...b],1,bd,.4))};
 col(C1,8,10,[115.9,95.9,75.9,55.9],50.4,-80);col(C2,7.4,8.8,[136.9,120.9,102.9,84.9,66.9,48.9,29.9],50.4,-78);
 const c1=G(C1,0,0,1),c2=G(C2,0,0,1);
 {const g=G(c1,0,yy(135.9),0);g.add(rb(5.2,11,.3,2.4,key,.1));const u=G(g,0,0,.2);u.add(k.usbc());u.rotation.z=PI/2;u.scale.setScalar(8.9*S/.36);pt('usbc',g);const m=G(c1,6.8,yy(135.9),0);m.add(ring(1.5,1,.2,nik));put(m,cyl(1,.1,dk));pt('usbhole',m)}
 for(const [id,h] of [['sdi1',115.9],['sdi2',95.9],['sdi3',75.9],['genlock',55.9]]){const g=G(c1,0,yy(h),0);g.add(ring(7.6,5.4,1,key));g.add(cyl(6,2.2,nik,{seg:6}));put(g,cyl(5.4,3,nik));put(g,ring(4.85,3.6,14.6,nik),0,0,0);put(g,cyl(3.6,10.4,'#d8d2c0'),0,0,0);put(g,ring(2.2,1.7,3,nik),0,0,10.4);put(g,cyl(.6,3.2,gold),0,0,10.4);for(const s of [-1,1]){const l=cyl(1,1.6,nik);l.rotation.x=s*-PI/2;put(g,l,0,s*4.6,11.4)}pt(id,g)}
 const odu=(c,id,h,r,n,o=2.2)=>{const g=G(c,0,yy(h),0);g.add(ring(r+1.4,r,.5,key));g.add(ring(r,r*.74,o,nik));g.add(cyl(r*.74,.3,dk));put(g,cyl(r*.55,o*.7,'#6a5a33'),0,0,0);for(let i=0;i<n;i++){const z=n>6&&i==n-1,q=(n==2?i*PI:n==4?PI/4+i*PI/2:i/(n>6?n-1:n)*PI*2+PI/2);put(g,cyl(r*.08,.4,gold,{seg:10}),z?0:Math.cos(q)*r*.34,z?0:Math.sin(q)*r*.34,o*.7)}put(g,box(r*.14,r*.2,o,nik),0,r*.68,0);dot(g,-r-2.4,0,.35,.2,'#c33');pt(id,g);return g};
 odu(c1,'dcin',29.9,8.2,4,3.4);{const g=G(c1,0,yy(39.8),.05);line(g,[[-6.8,-1.6],[-6.8,1.7],[6.8,1.7],[6.8,-1.6]],.3);fit(g,'19.5 - 34 V',2,0,0,0,{w:600})}const d=pt('dcled',put(c1,cyl(1.4,.5,'#0b5a18'),0,yy(44.17),.05));glow(d);
 odu(c2,'aux1',136.9,5.4,2);odu(c2,'aux2',120.9,5.4,2);odu(c2,'ctrl',102.9,4.4,4);odu(c2,'timecode',84.9,5.6,5);odu(c2,'gige',66.9,5.6,9);odu(c2,'audio',48.9,4.4,5);
 k.led.ph=pt('phled',put(c2,cyl(1.3,.5,'#223'),1.5,yy(37.42),.05));{const g=G(c2,0,yy(29.9),0);g.add(cyl(3.4,.6,key));put(g,cyl(1.75,.1,dk),0,0,.58);pt('phones',g)}
 /* names on the front flanks */
 const A=F(cam,-68.4,0,-157.9,[.691,0,.723],[0,1,0]),D=F(cam,-76,0,-121.7,[.638,0,.77],[0,1,0]);
 for(const [s,h] of [['USB',135.9],['SDI-1',115.9],['SDI-2',95.9],['SDI-3',75.9],['GENLOCK',55.9],['DC-IN',29.9]])fit(A,s,2.5,1,yy(h),0,{w:600,z:1.4});
 for(const [s,h,s2] of [['AUX-1',137.6,'3A MAX'],['AUX-2',121.6,'1.5A MAX'],['CTRL',102.9],['TIME',86.2,'CODE'],['GIG-E',66.9],['AUDIO',48.9]]){fit(D,s,2.2,0,yy(h),0,{w:600,z:1.4});if(s2)fit(D,s2,s2=='CODE'?2.2:1.3,0,yy(h)-2.4,0,{w:600,z:1.4})}
 {const g=G(D,0,yy(29.9),1.4);put(g,ink(new T.RingGeometry(1.7*S,2.1*S,18,1,0,PI)),0,0,0);for(const s of [-1,1])put(g,ink(new T.PlaneGeometry(1*S,2*S)),s*1.8,-.8,0)}}

/* ================= side with the media door ================= */
{/* focus screw */
 {const g=F(cam,60.6,54.32,-37.11,[0,0,-1],[0,1,0]);g.add(put(g,cyl(4.2,14,blk),0,0,-9));put(g,cyl(1.7,7.4,steel),0,0,5);put(g,cyl(3.6,3.2,steel,{top:3}),0,0,12.2);put(g,cyl(2.6,2,steel,{top:3.4}),0,0,10.4);put(g,box(6,.7,.3,dk),0,0,15.3);pt('focus',g)}
 for(const u of [17,54])scr(F(cam,54,0,0,[0,0,-1],[0,1,0]),u,59.4);for(const [u,y] of [[17,-17.6],[17,-60],[17,-89.4+1]])scr(LF,u,y<-77?-76:y,.02);for(const [u,y] of [[101,47-3],[137,44],[173.6,43],[185-3,-2.6],[182,-36.6],[182,-69],[82,-80],[110,-80],[147,-80]])scr(L,u,Math.max(y,-76.4),.02);
 {const g=F(cam,54,59.4,0,[0,0,-1],[0,1,0]);g.add(put(g,plate([[63,5.4],[72,-1],[80,-5.6],[162.4,-5.6],[163,-1],[163,5.4]],3,blk,.9),0,0,-1.2));fit(g,'RED DIGITAL CINEMA',4.2,120,.6,88,{z:1.9})}
 fit(LF,'EVF',2.9,22.6,42.2,0,{w:600});fit(LF,'12V AUX-3',2.6,28.6,30.6,0,{w:600});fit(LF,'1A MAX',2.6,26,27,0,{w:600});
 {const g=G(LF,28.9,9.1,0);g.add(rb(23,12.6,1.2,2,bd,.4));for(const [i,u] of [[1,-6.2],[2,5.8]]){const b=G(g,u,-1.8,1.1);b.add(rb(5.4,5.4,1.2,.7,key,.25));put(g,rb(6.6,6.6,.15,.9,dk,.02),u,-1.8,1.12);pt('ub'+i,b,{press:.045});fit(g,''+i,2.6,u,3.6,0,{w:600,z:1.25})}}
 {const g=G(LF,28.8,-7,0);const kn=cyl(8.4,3.4,bd);g.add(ring(8.7,6.3,3,bd));for(let i=0;i<24;i++){const a=i/24*PI*2;put(g,cyl(.95,3,key,{seg:10}),8.5*Math.cos(a),8.5*Math.sin(a),0)}g.add(cyl(6.3,.4,dk));pt('recm',put(g,cyl(5.5,3.4,red,{top:5.2}),0,0,.3),{press:.05});k.led.recm=pt('recmled',put(LF,cyl(1.5,.5,'#555'),17.3,-6.8,.05));fit(LF,'REC',2.9,41.6,-7,0,{w:600})}
 for(const [id,s,y] of [['ndclr','ND/CLR',-22.7],['ndup','UP',-34.9],['nddown','DOWN',-46.9]]){const g=G(LF,34.4,y,0);g.add(rb(22.4,10.4,1,1.8,bd,.35));put(g,rb(6.6,6.6,.15,.9,dk,.02),-5.8,0,.95);const b=G(g,-5.8,0,.9);b.add(rb(5.4,5.4,1.2,.7,key,.25));pt(id,b,{press:.045});const t=txt(s,2.6,{w:600});put(g,t,-1.6+t.geometry.parameters.width*t.scale.x/S/2,0,1.06)}
 put(L,outline('RED',68,17.8,7),127,34.8,.1);
 /* inset cover */
 {const q=[[90.4,24.2],[90.4,6],[92.4,3.4],[106.8,3.4],[108.4,1.4],[108.4,-11.4],[111,-14.4],[122.6,-14.4],[124.4,-16.2],[124.4,-65.4],[122.6,-67.6],[94,-67.6],[94,-74.6],[97,-77.4],[164.8,-77.4],[167.6,-74.6],[167.6,21.6],[165,24.4]];const f=plate(q,.9,blk,.35);L.add(f);line(L,[...q,q[0]],.5,1.3,'#1f2224');for(const [u,y] of [[94.6,20.4],[128.7,20.4],[94.6,7.8],[162.4,3],[113,-9.2],[128.7,-32],[162.4,-32],[97.6,-72],[128.7,-73],[155,-73]])scr(L,u,y,.9,1.4);const o=outline('V-RAPTOR-XL',62,6.2,7);put(L,o,128.9,14,1.2);put(L,ring(4.3,2.7,.5,bd),116.7,3.3,.9);k.led.cf=pt('cfled',put(L,cyl(1.9,1.1,'#555'),116.7,3.3,.5));
  /* emblem: a skull with a cap */
  const e=V.x?G(L,151.4,-57.7,1.2):G(L,145.5,-52.5,1.2),c='#aeb3b3';if(V.x){e.scale.setScalar(.43);fit(L,'X',11,132.6,-57.7,16,{z:1.3});line(L,[[143.7,-63.6],[143.7,-51.8]],.3,1.3,c)}line(e,[[-9.5,3.5],[-11,7],[-9,11],[-3,13.6],[4,13.4],[9.6,10.6],[11.4,6],[9.6,3.4]],.6,0,c);line(e,[[-11,6.4],[0,5.4],[7,8],[10,12]],.6,0,c);line(e,[[-9.5,3.5],[-9.8,-1],[-11,-4],[-8.4,-6],[-6.4,-10.4],[-5,-7],[-3.4,-13.6],[3.4,-13.6],[5,-7],[6.4,-10.4],[8.4,-6],[11,-4],[9.8,-1],[9.6,3.4]],.6,0,c);for(const s of [-1,1])line(e,[[s*2,1.6],[s*7,2.4],[s*7.4,-1.8],[s*4,-2.6],[s*2,1.6]],.6,0,c);line(e,[[0,-2.4],[-1.8,-6],[0,-5],[1.8,-6],[0,-2.4]],.6,0,c);for(const x of [-1.8,0,1.8])line(e,[[x,-8.4],[x,-13]],.5,0,c)}
 /* latch and door */
 {const g=G(L,97.8,-6.2,0);g.add(rb(17.6,12.8,1.3,2.2,bd,.5));fit(g,'MEDIA',2.6,0,4,0,{w:600,z:1.35});const b=G(g,0,-1.8,1.2);b.add(rb(10.6,5.4,1.2,.7,red,.25));for(const x of [-3,0,3])arrow(b,x,-1,-PI/2,.7,1.26,'#5a0302');for(let i=0;i<3;i++)put(b,box(9.4,.3,.12,'#5a0302'),0,2.1-i*.8,1.2);pt('latch',b,{press:.03});}
 {const w=21.6,h=47.6,x=106.4,y=-41,g=G(L,x,y,0);g.add(frame(w+3,h+3,1.2,1.6,2.4,bd));const d=G(g,0,0,.1);d.add(rb(w,h,1.3,2,blk,.4));put(d,frame(w-1.4,h-1.6,.25,.4,1.6,key),0,0,1.25);for(const s of [1,-1])put(d,rb(6.6,5,.9,1,bd,.3),6.6,s*18.8,1.2);const tt=outline('WARNING',28,5.6,9);tt.rotation.z=PI/2;put(d,tt,-6.6,0,1.45);for(const s of [1,-1]){const o=ink(new T.RingGeometry(1.4*S,2*S,3,1));o.rotation.z=PI;put(d,o,-6.6,s*17.4,1.4)}put(d,rot(txt('UNMOUNT MEDIA BEFORE REMOVAL',1.8,{w:600}),PI/2),-1.8,0,1.4);pt('door',d);k.extra('open',d,true);
  const o=G(g,0,0,.02);o.add(rb(w,h,.2,1.8,dk,.05));put(o,rb(5.6,34,.6,1,bd,.15),1,0,.15);put(o,rb(3.8,30,.2,.5,'#000000',.02),1,0,.7);pt('slot',o,{zoom:7});k.extra('open',o);pt('card',put(o,rb(3.3,28,1.5,.4,'#d9dcdc',.15),1,0,.1),{zoom:7})}}

/* ================= rear ================= */
{const chip=(q,z=1)=>put(E,plate(q,z,blk,.4),0,0,-.1),sq=(x0,x1,y0,y1,z)=>put(E,rb(x1-x0,y1-y0,z||1,1.6,blk,.4),(x0+x1)/2,(y0+y1)/2,-.1);
 const base=put(E,rb(100,116,1.4,3,blk,.5),0,-15,-.4);const Z=G(E,0,0,.9);
 if(!gm){const g=G(Z);
  sq(-21.8,21.8,39,60,4.6);const t=G(E,0,0,4.6);fit(t,'BATTERY',3.4,0,53,0,{w:600});for(const s of [-1,1])arrow(t,s*12,44,-PI/2+s*.0,2.2);
  /* wedge */
  g.add(plate([[-20.4,37],[20.4,37],[20.4,8],[16,1.6],[8.4,1.6],[7,-6],[-7,-6],[-8.4,1.6],[-16,1.6],[-20.4,8]],4.4,blk,.5));put(g,plate([[-17,36.4],[17,36.4],[5.8,-2],[-5.8,-2]],.3,dk,.05),0,0,4.3);put(g,plate([[-13.4,36.4],[13.4,36.4],[4.4,-1.4],[-4.4,-1.4]],.3,bd,.05),0,0,4.5);for(const [x,y] of [[0,32.6],[-15.6,4.6],[15.6,4.6]])scr(g,x,y,4.45);pt('vlock',g);
  /* rails with arrows */
  for(const s of [-1,1]){put(Z,rb(26,34,3.2,1.8,blk,.5),s*36.4,16.6,0);put(Z,rb(26,56,3.2,1.8,blk,.5),s*36.4,-29.4,0);const q=G(Z,s*38,0,3.2);for(const y of [28,20.8,13.4,6.2])arrow(q,0,y,-PI/2,1.3);for(const y of [-39.6,-47.2])arrow(q,0,y,-PI/2,1.3);put(q,plate([[-2,1],[2,1],[2,-26],[0,-34],[-2,-26]],.3,bd,.1),0,0,-.1)}
  put(Z,rb(51.6,16,3.4,1.6,blk,.4),0,-21,0);put(Z,outline('RED',46,11.6,8),0,-21,3.5);
  /* contacts, up to 200.8 mm behind the front */
  {const q=G(Z,0,-51.6,0);q.add(rb(46,13.6,3,1.4,blk,.4));put(q,rb(43.4,9.6,8.8,1,bd,.5),0,-.6,0);put(q,box(39,3,.12,dk),0,1.6,8.82);for(let i=-2;i<=2;i++)put(q,box(1.1,3.6,.12,gold),i*5,-2.6,8.82);for(const [s,m] of [['+',-16.4],['−',16.4]])fit(q,s,3.2,m,-1.6,0,{w:600,z:8.95});for(const s of [-1,1]){scr(q,s*17.6,12,.1);scr(q,s*24,0,.1)}pt('bcont',q)}
  put(E,rb(100,17,3.6,2,blk,.5),0,-67.6,.4);under(G(E,0,0,4),0,-68.4,76,'INTAKE: DO NOT OBSTRUCT',3.2);for(const s of [-1,1])scr(E,s*38.8,-73.4,4);}
 else{const g=G(Z);put(E,rb(54,18,4.4,2,blk,.6),0,52,0);fit(E,'RED',8.6,0,51.6,38,{z:4.5});
  /* cover with the bands of arrows */
  g.add(plate([[-50,40],[50,40],[50,-60],[-50,-60],[-50,-35],[-22,-35],[-22,12],[-50,12]],3,blk,.6));const f=G(g,0,0,3);
  for(const [x0,x1,y0,y1] of [[-18,19,25,41],[21,48,1,34],[21,48,-56,-28],[-18,19,-62,-47]])put(f,rb(x1-x0,y1-y0,.6,1.6,blk,.3),(x0+x1)/2,(y0+y1)/2,-.1);
  for(const y of [18.8,-41.7])for(let i=0;i<6;i++)arrow(f,-43.7+13.9*i,y,0,1.6,i>4?.72:.2);
  const key3=(x,y,i)=>{const q=G(f,x,y,0);q.add(put(q,rb(40,18,.5,9,blk,.2),8,0,0));put(q,cyl(7,.12,red),0,0,.5);put(q,rb(20,6.6,.12,3.2,dk,.02),13,0,.5);put(q,cyl(7,.1,i?red:'#a51512'),0,0,.52);const st=[];for(let n=0;n<=10;n++){const a=PI/2+n*PI/5,r=n%2?2:5;st.push([r*Math.cos(a),r*Math.sin(a)])}line(q,st,.6,.7,'#c9a86a');return q};for(const [x,y] of [[-41.6,33],[12.2,-11.5],[-41.6,-55.7]])pt('gkey',key3(x,y,1));
  {const q=G(Z,-16.6,-11.6,2.6);q.add(rb(10,36.8,3,1,bd,.4));put(q,rb(7.6,34,.3,.8,key,.1),.6,0,2.9);const pin=(y,l,r)=>{const c=cyl(r,l,gold,{seg:14,top:r*.55});c.rotation.y=-PI/2;put(q,c,-5,y,-.6+.4);const d=cyl(r*1.35,1.6,gold,{seg:14});d.rotation.y=-PI/2;put(q,d,-5-l*.35,y,-.2)};pin(14.3,11,1.25);pin(-13.4,11,1.25);for(const y of [8.6,5,0,-5,-9])pin(y,3.6,1);pt('bcont',q)}
  put(E,rb(100,14,3.8,2,blk,.5),0,-69,.4);under(G(E,0,0,4.2),0,-67.8,76,'INTAKE: DO NOT OBSTRUCT',3.2);for(const s of [-1,1])scr(E,s*39.5,-72.8,4.2);g.userData.x=1;pt('gmount',g)}
 /* release */
 if(!gm){const g=F(cam,55.4,0,-181.3,[0,0,-1],[0,1,0]);g.add(put(g,rb(15.4,26,3.4,3,bd,.6),0,18,-1));const b=G(g,0,18,2.4);b.add(rb(11.6,21.4,3.4,2,red,.7));const h=put(b,hatch(5.6,18,(c,p,q)=>{c.fillRect(0,q.height*.2,q.width,q.height*.6)}),0,0,3.45);h.scale.x=1;put(b,rot(txt('EJECT',3.2,{w:700}),PI/2),0,0,3.5);pt('eject',b,{press:.05})}
 else{const g=G(cam,57,0,-183);g.add(put(g,rb(10,24,14,2,bd,.6),-1,40,-7));const b=G(g,3,0,0);const q=plate([[0,51],[2.4,51],[5.6,46],[9.4,36],[9.4,33],[0,33]],9,red,.6);put(b,q,0,0,-5);for(let i=0;i<8;i++)put(b,box(.6,.7,9.2,'#6d0503'),3+i*.85,49.4-i*2,-.5);const v=F(b,4.4,0,-5.2,[-1,0,0],[0,1,0]);for(let i=0;i<4;i++)arrow(v,.6,45.6-i*2.2,PI/2,.6,.15);const st=[];for(let n=0;n<=10;n++){const a=PI/2+n*PI/5,r=n%2?.9:2.2;st.push([-1.4+r*Math.cos(a),35.6+r*Math.sin(a)])}line(v,st,.4,.15);pt('eject',b,{press:.05})}
 /* antennas */
 for(const [id,x] of [['wifiant',-30],['acn',30]]){const g=F(cam,x,65,-175.81,[1,0,0],[0,0,-1]);g.add(cyl(8.6,1.4,blk));g.add(cyl(6.9,.4,nik));put(g,cyl(5.15,19.6,bd),0,0,.6);put(g,cyl(5.15,1,bd,{top:4.7}),0,0,20.2);put(g,cyl(4.7,.8,bd,{top:3.2}),0,0,21.2);pt(id,g)}}

/* ================= top ================= */
{fit(U,'V-RAPTOR-XL',7,X(7.2),0,92,{a:-PI/2});
 for(const s of [-1,1]){pt('tholef',hole(U,X(22.61),s*35),{n:[0,0,1]});pt('tholef',hole(U,X(28.11),s*25),{n:[0,0,1]});scr(U,X(22.4),s*44.6)}
 line(U,[[X(22.6),30],[X(19.6),27],[X(19.6),8]],.3);line(U,[[X(22.6),-30],[X(19.6),-27],[X(19.6),-8]],.3);fit(U,'1/4-20',2.8,X(19.6),0,0,{w:600,a:-PI/2});
 {const g=G(U,X(28.11),0,0);g.add(plate([[-4.1,-9],[0,-11.8],[4.1,-9],[4.1,9],[0,11.8],[-4.1,9]],.35,k.mat('#8b6f35',{metalness:.6,roughness:.4}),.1));g.add(plate([[-3.6,-8.7],[0,-11.2],[3.6,-8.7],[3.6,8.7],[0,11.2],[-3.6,8.7]],.45,dk,.05));for(let i=0;i<14;i++)for(const x of [-2.8,0,2.8])put(g,cyl(.42,.2,gold,{seg:10}),x,-8.45+i*1.3,.42);for(const s of [-1,1])put(g,cyl(.9,.2,gold,{seg:14}),0,s*10.2,.4);pt('topport',g);put(U,cyl(1.25,.15,dk),X(28.11),-16,.02);put(U,cyl(1.5,.15,dk),X(28.11),16,.02)}
 {const g=G(U,X(37.11),0,0);for(let i=-37;i<=37;i++)dot(g,0,i*1.25,.2);for(const s of [-1,1]){put(g,ink(new T.RingGeometry(1.05*S,1.4*S,24)),0,s*48,.08);line(g,[[-2,s*48],[2,s*48]],.3)}put(g,box(3,96,.02,bd),0,0,-.02);pt('focal',g)}
 /* fan */
 {const g=G(U,X(80.1),0,0);g.add(rb(64,75,.7,4,blk,.3));const O=[[-11.2,35.8],[11.2,35.8],[30.4,13.4],[30.4,-13.4],[11.2,-35.8],[-11.2,-35.8],[-30,-17],[-30,17]];
  /* what is seen between the louvres: a red band with a white line, checks at both ends, the fan */
  {const c=document.createElement('canvas');c.width=640;c.height=750;const q=c.getContext('2d'),X0=x=>(x+32)*10,Y0=y=>(37.5-y)*10,poly=(a,f,s)=>{q.beginPath();a.forEach(([x,y],i)=>i?q.lineTo(X0(x),Y0(y)):q.moveTo(X0(x),Y0(y)));q.closePath();q.fillStyle=f;q.fill();if(s){q.strokeStyle=s;q.lineWidth=4;q.stroke()}};
   poly(O,'#a01511');q.save();q.clip();for(const s of [-1,1])for(let j=0;j<2;j++)for(let i=-6;i<7;i++)if((i+j)&1){q.fillStyle='#c9c5bd';q.fillRect(X0(i*3.1),Y0(s*(32.6+j*3.1))-15.5,31,31)}q.restore();
   poly([[-14,29.6],[14.6,29.6],[28.6,14],[29.2,10],[29.2,-10],[28.6,-14],[14.6,-29.6],[-14,-29.6],[-27.6,-15],[-28,-10],[-28,10],[-27.6,15]],'#060607','#cfcac2');q.strokeStyle='#1c1d1f';q.lineWidth=5;q.beginPath();q.arc(X0(0),Y0(0),140,0,7);q.stroke();
   const m=new T.CanvasTexture(c);m.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(64*S,75*S),new T.MeshBasicMaterial({map:m,transparent:true,toneMapped:false,color:'#b0b0b0'}));o.userData.ink=1;put(g,o,0,0,.75)}
  /* louvres: slots cut in the cover, their angle and distance from the photo */
  {const clip=(P,a,b,c)=>{const o=[];P.forEach((p,i)=>{const n=P[(i+1)%P.length],d=a*p[0]+b*p[1]-c,e=a*n[0]+b*n[1]-c;if(d>=0)o.push(p);if(d*e<0){const t=d/(d-e);o.push([p[0]+(n[0]-p[0])*t,p[1]+(n[1]-p[1])*t])}});return o},cut=P=>{const o=[];P.forEach((p,i)=>{const n=P[(i+1)%P.length];for(let j=0;j<4;j++)o.push([p[0]+(n[0]-p[0])*j/4,p[1]+(n[1]-p[1])*j/4])});return o};
   const B0=O.map(([x,y])=>[x*1.045,y*1.04]),sh=k.shape(cut(B0).map(([x,y])=>[x*S,y*S])),nx=.755,ny=.656;
   for(const s of [-1,1])for(let i=-9;i<8;i++){const c=16.3+4.85*i;let P=O.map(p=>[p[0]*.985,p[1]*.985]);P=clip(P,nx,ny*s,c-1.75);P=clip(P,-nx,-ny*s,-c-1.75);P=clip(P,0,s,1.3);if(P.length<3)continue;let A=0;P.forEach((p,j)=>{const n=P[(j+1)%P.length];A+=p[0]*n[1]-n[0]*p[1]});if(Math.abs(A)<9)continue;sh.holes.push(new T.Path(cut(A>0?P.reverse():P).map(([x,y])=>new T.Vector2(x*S,y*S))))}
   const ge=new T.ExtrudeGeometry(sh,{depth:1.1*S,bevelEnabled:false}),v=ge.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i)/S,y=v.getY(i)/S;let d=99;B0.forEach((p,j)=>{const n=B0[(j+1)%8],l=Math.hypot(n[0]-p[0],n[1]-p[1]);d=Math.min(d,Math.abs((n[0]-p[0])*(p[1]-y)-(p[0]-x)*(n[1]-p[1]))/l)});v.setZ(i,v.getZ(i)+3.6*Math.min(1,d/8)*S)}ge.computeVertexNormals();put(g,k.mesh(ge,blk),0,0,.7)}
  for(const x of [-1,1])for(const y of [-1,1])scr(g,x*25,y*25,1.4,1.7);pt('exhaust',g,{n:[0,0,1]})}
 for(const u of [45.2,115])for(const s of [1]){const g=G(U,X(u),0,.1);g.add(rot(txt('EXHAUST: DO NOT OBSTRUCT',2.5,{w:600}),-PI/2));for(const q of [-1,1])arrow(g,0,q*27.6,u<80?PI:0,.9,0)}
 for(const u of [120.11,130.11])for(let i=0;i<6;i++)pt('tholes',hole(U,X(u),-13.5+10*i),{n:[0,0,1]});fit(U,'1/4-20',2.6,X(139),36.5,0,{w:600,a:PI});fit(U,'10mm',1.9,X(125.1),-18.6,0,{w:600});line(U,[[X(120.11),-18],[X(120.11),-20.2],[X(130.11),-20.2],[X(130.11),-18]],.25);
 {const g=G(U,X(149),7.4,0);g.add(rb(25,49,1,3,bd,.4));put(g,rb(20,44,.2,2,dk,.02),0,0,1);for(let i=-5;i<=5;i++)put(g,rb(18.4,1.7,.9,.7,blk,.2),0,i*4,.9);pt('ioexhaust',g);const t=G(U,X(135),7.4,.1);t.add(rot(txt('EXHAUST: DO NOT OBSTRUCT',2.1,{w:600}),-PI/2));for(const q of [-1,1])arrow(t,0,q*23.4,0,.7,0)}
 {const g=G(U,X(135.3),-34.4,0);g.add(rb(35,17.4,1,2.4,bd,.4));const c=G(g);c.add(put(c,rb(32,14.4,1.2,2,blk,.4),0,0,.7));put(c,rb(4,9,.6,1,bd,.2),-13,0,1.8);pt('ptapcover',c);k.extra('ptap',c,true);const o=G(g,0,0,.9);o.add(rb(32,14.4,.15,2,dk,.02));for(const s of [-1,1]){const q=G(o,s*8,0,.1);q.add(plate([[-6.4,-4.4],[6.4,-4.4],[6.4,2.4],[4.4,4.4],[-4.4,4.4],[-6.4,2.4]],.9,bd,.2));for(const m of [-3,3]){put(q,cyl(1.5,.2,gold,{seg:14}),m,0,.85);put(q,cyl(1,.1,dk),m,0,1.04)}pt('ptap',q)}k.extra('ptap',o);fit(U,'12V 3AMP MAX',2.6,X(135.3),-45.6,0,{w:600});line(U,[[X(135.3)-17,-43.4],[X(135.3)-17,-45.6],[X(135.3)-12,-45.6]],.3);line(U,[[X(135.3)+17,-43.4],[X(135.3)+17,-45.6],[X(135.3)+12,-45.6]],.3)}
 fit(U,'<< ACN',3,X(170.6),15.4,0,{w:600,a:-PI/2});fit(U,'WIFI >>',3,X(170.6),-12.4,0,{w:600,a:-PI/2});for(const [u,y] of [[160,33-65],[160,37.4]])scr(U,X(u),y)}

/* ================= underside ================= */
{const h=put(B,hatch(76,14.6,(g,p,c)=>{for(const [u,r] of [[47.11,5.2],[59.61,6.8],[72.11,5.2],[84.61,6.8],[97.11,5.2],[109.61,6.8]]){g.beginPath();g.arc((u-40.6)*p,c.height/2,r*p,0,7);g.fill()}g.globalCompositeOperation='destination-in';const m=c.height/2;g.beginPath();g.arc(m,m,m,PI/2,PI*1.5);g.arc(c.width-m,m,m,-PI/2,PI/2);g.fill()}),78.6,0,.2);B.add(put(B,rb(77,15,.12,7,bd,.02),78.6,0,0));
 for(const u of [47.11,72.11,97.11])pt('b14',put(B,hole(B,u,0),u,0,.12),{n:[0,0,1]});for(const u of [59.61,84.61,109.61])pt('b38',put(B,hole(B,u,0,4.6),u,0,.12),{n:[0,0,1]});
 fit(B,'12.5mm',2.2,53.4,-14,0,{w:600,a:PI});line(B,[[47.11,-9],[47.11,-14],[48.4,-14]],.3);line(B,[[59.61,-9],[59.61,-14],[58.4,-14]],.3);fit(B,'1/4-20',2.8,72.11,17.6,0,{w:600,a:PI/2});fit(B,'3/8-16',2.8,59.61,17.6,0,{w:600,a:PI/2});for(const u of [72.11,59.61])line(B,[[u-4,8.6],[u-4,10.6],[u+4,10.6],[u+4,8.6]],.3);
 for(const y of [-45,0,45])scr(B,22,y,.02,2.6);
 const slits=[],C=F(cam,0,-88.3,0,[0,0,-1],[1,0,0]);for(const s of [-1,1]){slits.push([s,1]);
  /* warning strip: text on the outer half at the rear end, stripes for the rest */
  const c=document.createElement('canvas');c.width=1420;c.height=102;const q=c.getContext('2d'),p=15;q.fillStyle='#dfe3e2';q.beginPath();const r=22;q.moveTo(r,0);q.arcTo(1420,0,1420,102,r);q.arcTo(1420,102,0,102,r);q.arcTo(0,102,0,0,r);q.arcTo(0,0,1420,0,r);q.fill();q.save();q.clip();q.fillStyle='#0b0c0d';for(let x=-40;x<1420;x+=88){q.beginPath();q.moveTo(x,6);q.lineTo(x+44,6);q.lineTo(x+44+76,96);q.lineTo(x+76,96);q.fill()}q.restore();const y0=s>0?44:6;q.fillStyle='#dfe3e2';q.fillRect(6,y0-4,564,60);q.fillStyle='#0b0c0d';q.fillRect(10,y0,554,52);q.save();q.translate(287,y0+27);if(s<0)q.rotate(PI);q.fillStyle='#dfe3e2';q.font='600 44px "Barlow Semi Condensed",Arial,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('INTAKE: DO NOT OBSTRUCT',0,2,520);q.restore();
  const m=new T.CanvasTexture(c);m.anisotropy=8;const o=new T.Mesh(new T.PlaneGeometry(94.6*S,6.8*S),new T.MeshBasicMaterial({map:m,transparent:true,toneMapped:false}));o.userData.ink=1;o.rotation.z=PI;put(C,o,117.7,s*45.4,.1)}
 put(C,frame(21,40.6,.12,.3,2,key),37.6,27.6,-.02);
 /* air slots that follow the shape of the underside */
 const low=(x,u)=>{const a=Math.abs(x);let y=-88.3;if(u>54&&u<150){const s=a<23?-95.9:a<38.5?-95.9+(a-23)*.471:-88.4;y=Math.min(y,u<139?s:s+(-88.4-s)*(u-139)/11)}return u>168?-88.3+(u-168)*.683:y},slot=(p,x0,u0,x1,u1,w)=>{const a=new T.Vector3(x0,low(x0,u0),-u0),b=new T.Vector3(x1,low(x1,u1),-u1),d=b.clone().sub(a),mx=(x0+x1)/2,mu=(u0+u1)/2,n=new T.Vector3((low(mx+.5,mu)-low(mx-.5,mu)),-1,-(low(mx,mu+.5)-low(mx,mu-.5))).normalize(),g=F(cam,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,d.toArray(),new T.Vector3().crossVectors(n,d).toArray());cam.remove(g);g.add(put(g,box(d.length()+.3,w,.3,dk),0,0,-.05));p.add(g)};
 for(const [s] of slits){const g=G(cam);for(let i=-3;i<=3;i++){const u=86.6+i*4.07;slot(g,s*27,u,s*38.4,u,2);slot(g,s*38.6,u,s*41,u,2)}pt('intakeb',g,{n:[0,-1,0],at:[s*34*S,-92*S,-86.6*S]})}
 {const g=G(cam);for(let i=-10;i<=10;i++){const x=i*4,e=Math.abs(i)==10?171:Math.abs(i)==9?176:182;for(const [a,b] of [[129,138.9],[139.1,149.9],[150.1,167.9],[168.1,e]])if(b>a)slot(g,x,a,x,b,1.9)}pt('intakeb',g,{n:[0,-1,0],at:[0,-88*S,-158*S]})}}
};
