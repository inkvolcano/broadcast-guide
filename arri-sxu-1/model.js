/* ARRI SXU-1 3D model. mm, x to the right, y up from the knob axis, z to the viewer; x = 0 is the right face of the housing. Sizes: manual p. 36 (front view) and a camera fit of the two pictures on p. 8. */
const SXU1=(()=>{
const WH='#eceeed',GOLD='#c9a95a';
function tools(k,s){const T=k.T,root=k.group(null,0,0,0);root.scale.setScalar(s);
 const metal=k.mat('#b9bfc1',{metalness:.8,roughness:.32}),dark=k.mat('#3a3f42',{metalness:.6,roughness:.4}),gold=k.mat('#9a9fa1',{metalness:.5,roughness:.45}),brass=k.mat(GOLD,{metalness:.8,roughness:.3})/* sockets inside: plain gray where no color photo shows them */;
 const at=(p,o,x=0,y=0,z=0)=>k.put(p,o,x,y,z),grp=(p,x=0,y=0,z=0)=>k.group(p,x,y,z);
 /* smooth body from cross-sections along x: rings[i]=[[x,y,z],...], all of the same length. Normals are averaged only where faces bend less than 35 degrees. */
 const skin=(R,m)=>{const v=[],n=R[0].length,tri=(a,b,c)=>v.push(a,b,c);for(let r=0;r<R.length-1;r++)for(let i=0;i<n;i++){const j=(i+1)%n,a=R[r][i],b=R[r][j],c=R[r+1][i],d=R[r+1][j];tri(a,c,b);tri(b,c,d)}
  for(const [r,f] of [[R[0],1],[R.at(-1),0]]){const q=r.map(p=>new T.Vector2(p[2],p[1])),t=T.ShapeUtils.triangulateShape(q,[]);for(const [a,b,c] of t)f?tri(r[a],r[b],r[c]):tri(r[a],r[c],r[b])}
  const V=v.map(p=>new T.Vector3(...p)),FN=[],key=p=>p.map(q=>q.toFixed(2)).join(),M=new Map;for(let i=0;i<v.length;i+=3){const f=V[i+1].clone().sub(V[i]).cross(V[i+2].clone().sub(V[i]));FN.push(f);for(let j=0;j<3;j++){const K=key(v[i+j]);(M.get(K)||M.set(K,[]).get(K)).push(f)}}
  const N=[];v.forEach((p,i)=>{const f=FN[i/3|0],L=f.length()||1,o=new T.Vector3;for(const g of M.get(key(p)))if(g.lengthSq()>1e-9&&g.dot(f)/(g.length()*L)>.82)o.add(g);o.normalize();N.push(o.x,o.y,o.z)});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const o=k.mesh(g,m);o.material=o.material.clone();o.material.side=T.DoubleSide;o.material.shadowSide=T.BackSide;return o};
 const shape=(pts,holes=[])=>{const q=k.shape(pts);for(const h of holes){const c=new T.Path;h.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();q.holes.push(c)}return q};
 const rr=(w,h,r,cx=0,cy=0,n=6)=>{const o=[];for(const [sx,sy,a] of [[1,-1,-90],[1,1,0],[-1,1,90],[-1,-1,180]])for(let i=0;i<=n;i++){const t=(a+i*90/n)*Math.PI/180;o.push([cx+sx*(w/2-r)+Math.cos(t)*r,cy+sy*(h/2-r)+Math.sin(t)*r])}return o};
 const plate=(pts,d,m,holes,b=.25)=>k.ext(shape(pts,holes),d,m,b),line=(pts,w,m='#0a0b0c')=>{const g=grp(null);k.scene.remove(g);pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.01)return;const b=k.box(L+w,w,.12,m);b.castShadow=false;b.position.set((p[0]+q[0])/2,(p[1]+q[1])/2,.04);b.rotation.z=Math.atan2(q[1]-p[1],q[0]-p[0]);g.add(b)});return g};
 const torx=(r=1.9)=>{const g=new T.Group;g.add(k.cyl(r,.7,metal));at(g,k.cyl(r*.5,.75,'#0c0d0e',{seg:6}));return g};
 /* round multi-pin sockets: r = outer radius, pins = [[x,y],...] as fractions, seen by the user */
 const lemo=(r,pins,o={})=>{const g=new T.Group;g.add(k.cyl(r,o.f||1.2,dark));g.add(k.tube(r*.86,r*.82,r*.62,o.h||3.4,metal));at(g,k.cyl(r*.62,o.in||1.6,o.ins||'#4c4f51'));if(o.key!==0)at(g,k.box(r*.2,r*.12,o.h||3.4,metal),Math.cos(o.key??2.3)*r*.58,Math.sin(o.key??2.3)*r*.58,(o.h||3.4)/2).rotation.z=o.key??2.3;for(const [x,y] of pins)at(g,k.cyl(r*(o.pr||.065),.5,o.pin||gold,{seg:12}),x*r*.5,y*r*.5,o.in||1.6);return g};
 const sma=(h=9.4)=>{const g=new T.Group;g.add(k.cyl(4.5,1.6,metal,{seg:6}));at(g,k.tube(2.9,2.9,1.9,h-1.6,k.mat('#c9a95a',{metalness:.8,roughness:.35})),0,0,1.6);at(g,k.cyl(1.9,h-3,'#17191b'),0,0,1);at(g,k.cyl(.5,.4,gold),0,0,h-2);return g};
 const bnc=(L=12.5)=>{const g=new T.Group;g.add(k.cyl(7,1.3,dark));g.add(k.tube(5,5,3.9,L,metal));at(g,k.cyl(3.9,L-3.5,'#7c8082'));at(g,k.cyl(.9,L-1.5,gold));for(const y of [-1,1])at(g,k.box(1.6,1.6,1.6,metal),y*5.4,0,L-2.9);return g};
 const btn=(w,h,s,o={})=>{const g=new T.Group;at(g,plate(rr(w+1.6,h+1.6,(h+1.6)/2.6),.35,'#0b0c0d',[],.05));at(g,plate(rr(w,h,h/2.6),1,'#2d3133',[],.3),0,0,.2);if(o.led!=null)at(g,k.cyl(.75,.2,'#dfe5e6'),o.led,0,1.15);at(g,k.text(s,{h:o.h||4,color:WH}),o.tx||0,0,1.3);return g};
 const wifi=(h=4,c=WH)=>{const g=new T.Group,m=()=>new T.MeshBasicMaterial({color:c});at(g,new T.Mesh(new T.CircleGeometry(h*.12,16),m()));for(const r of [.38,.66,.94])at(g,new T.Mesh(new T.RingGeometry(h*(r-.08),h*(r+.05),24,1,Math.PI*.25,Math.PI*.5),m()));g.traverse(q=>q.userData.ink=1);return g};
 return {T,root,metal,dark,gold,brass,at,grp,skin,shape,rr,plate,line,torx,lemo,sma,bnc,btn,wifi}}
const ringPins=(n,a0=2.2,r=1,dir=1)=>Array.from({length:n},(_,i)=>{const a=a0+dir*i/n*Math.PI*2;return [Math.cos(a)*r,Math.sin(a)*r]});
const fluted=(k,T,m,o)=>{/* knob with shallow grooves: o={h,r0,r1,n,z0,z1,w,d} */const N=o.n*14,M=26,v=[],ix=[];for(let j=0;j<=M;j++){const z=j/M*o.h,edge=Math.min(z,o.h-z),R=o.r0+(o.r1-o.r0)*j/M-(edge<1.6?(1.6-edge)**2*.35:0);for(let i=0;i<=N;i++){const a=i/N*2*Math.PI,q=((a*o.n/(2*Math.PI))%1-.5)*2*Math.PI/o.n*R/(o.w/2),t=(z-(o.z0+o.z1)/2)/((o.z1-o.z0)/2),s=1-q*q-t*t,r=R-(s>0?o.d*Math.sqrt(s):0);v.push(Math.cos(a)*r,Math.sin(a)*r,z);if(i<N&&j<M){const p=j*(N+1)+i;ix.push(p,p+1,p+N+1,p+1,p+N+2,p+N+1)}}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};

function build(k){
 const Q=tools(k,1/13),{T,root,metal,dark,at,grp,skin,rr,plate,torx,lemo,shape}=Q,blk=k.mat('#0a0b0d',{metalness:.25,roughness:.5}),rub=k.mat('#070808',{roughness:.9}),pan=k.mat('#08090a',{roughness:.45}),slot=k.mat('#030404',{roughness:.9}),white=k.mat('#c9cac5',{roughness:.55}),alu=k.mat('#8f9496',{metalness:.35,roughness:.42}),chr=k.mat('#b9bfc1',{metalness:.8,roughness:.3});
 const part=k.part,F=z=>k.face(root,'left',0,0,z),R=x=>k.face(root,'rear',x,0,0),H=56.3,CZ=7.3,FZ=40;
 /* ---- housing: flat front, half-round back, cut by the slanted back plate ---- */
 const PU=64.9,zc=x=>8-57*Math.max(0,(x+50)/31),dip=x=>x>-45.8&&x<-38;
 const ring=(x,e)=>{const h=H-e,o=[[x,h-.8,FZ-3.6],[x,h,FZ-4.4],[x,h,CZ+6]],c=x<-19?zc(x):CZ-h,t=c>=CZ?0:Math.asin(Math.min(1,(CZ-c)/h)),A=[];/* arc down to the cut, straight across, arc up again */
  for(let i=0;i<=26;i++){const a=t*i/26;A.push([h*Math.cos(a),c>=CZ?c:CZ-h*Math.sin(a)])}const Y=A.at(-1)[0],B=[];for(const q of [.985,.86,.8,.79,.5,0,-.5,-.79,-.8,-.86,-.985])B.push([Y*q,c+(dip(x)&&Math.abs(Y*q)<45?9:0)]);
  for(const [y,z] of [...A,...B,...A.map(([y,z])=>[-y,z]).reverse()])o.push([x,y,z]);o.push([x,-h,CZ+6],[x,-h,FZ-4.4],[x,-h+.8,FZ-3.6]);return o};
 {const xs=[];xs.push(-49.6,-48,-46.6,-45.7,-44,-41.5,-39,-38.1,-37.2);for(let x=-36.2;x<-19.4;x+=1.2)xs.push(x);xs.push(-19.01,-18.9,-10,-1.2,-.4,0);root.add(skin(xs.map(x=>ring(x,x>-.1?1.1:x>-.6?.35:0)),blk))}
 /* front plate with keys */
 {const p=rr(49.4,H*2,1.6,-24.8,0),kf=[[25.05,22.85,26.5],[25.05,-23.35,26.1]];at(F(FZ-3.6),plate(p,3.6,blk,[rr(28.3,17.4,.8,-25.05,-.3)],.5));at(F(FZ-3.2),plate(rr(29,18,.8),.4,slot),-25.05,-.3);
 for(const [x,y,h] of kf){at(F(FZ-.02),plate(rr(28.7,h+.4,1.6),.12,slot,[],.02),-x,y);at(F(FZ),plate(rr(28.1,h-.2,1.4),.3,pan,[],.08),-x,y)}
 for(const x of [-42.3,-8.1])for(const y of [47.9,-47.9])at(F(FZ-.1),torx(2.2),x,y)}
 {const g=new T.Group;g.add(k.cyl(3.7,.9,k.mat('#8c0d17',{roughness:.35}),{top:3.4}));at(g,k.text('REC',{h:2,color:'#f3dcdc'}),0,0,1);part('rec',at(F(FZ+.3),g,-32,29.2),{press:.4,zoom:3.6})}
 {const m=k.mat('#1faf55',{emissive:'#1c8f45',roughness:.3});part('led',at(F(FZ+.3),k.cyl(1.5,.4,m),-25.5,27.7),{zoom:3})}
 {const g=new T.Group;g.add(k.cyl(3.4,.7,'#0d0e0f',{top:3.1}));const r=new T.Mesh(new T.RingGeometry(1.15,1.5,28,1,Math.PI*.68,Math.PI*1.64),new T.MeshBasicMaterial({color:WH}));r.userData.ink=1;at(g,r,0,0,.8);const l=new T.Mesh(new T.PlaneGeometry(.34,1.6),new T.MeshBasicMaterial({color:WH}));l.userData.ink=1;at(g,l,0,.85,.81);part('power',at(F(FZ+.3),g,-18,29.2),{press:.3,zoom:3.6})}
 const nav=y=>{const g=new T.Group;for(const x of [-7,7]){const b=new T.Group;b.add(k.cyl(3.1,.4,'#121314'));for(const [a,c] of [[3.05,2.75],[1.05,0]]){const m=new T.Mesh(new T.RingGeometry(c,a,32),new T.MeshBasicMaterial({color:WH}));m.userData.ink=1;at(b,m,0,0,.46)}at(g,b,x,0)}return at(F(FZ+.3),g,-25,y)};
 part('nup',nav(17.1),{press:.3,zoom:4});part('ndn',nav(-17.1),{press:.3,zoom:4});
 {const g=new T.Group;at(g,k.screen(28,17,528,(c,w,h,s)=>SXLCD.draw(c,w,h,s?.lcd||SXLCD.home)),0,0,.1);part('lcd',at(F(FZ-2.7),g,-25.05,-.3),{zoom:4})}
 at(F(FZ+.42),k.text('SXU-1',{h:6.5,color:WH,w:400}),-25,-28.9);
 {const g=new T.Group;g.add(k.ring(1.9,1.35,.3,'#141617'));g.add(k.cyl(1.35,.2,'#3a3f42'));part('sensor',at(F(FZ),g,-8.1,-39.5),{zoom:3})}
 /* right face: two screws, two small holes */
 for(const [y,z] of [[50.7,28],[-52,28]])at(R(0),torx(2.6),-z,y);for(const [y,z] of [[37.4,14],[-41,14]])at(R(0),k.cyl(1,.15,slot),-z,y);
 /* ---- slanted aluminium back plate ---- */
 {const B=new T.Group,ang=Math.atan2(57,31);root.add(B);B.position.set(-50,0,8);B.rotation.y=Math.PI-(-0);/* local x runs from the grip to the back edge, local z points out */
  const ex=new T.Vector3(31/PU,0,-57/PU),ez=new T.Vector3(-57/PU,0,-31/PU),ey=new T.Vector3(0,1,0);/* mirrored set: use y down to keep it right-handed */
  const M=new T.Matrix4().makeBasis(ex,ey.clone().negate(),ez);B.quaternion.setFromRotationMatrix(M);
  const ch=u=>{const z=8-57*u/PU;return z>=CZ?H:Math.sqrt(Math.max(0,H*H-(CZ-z)**2))},pts=[];for(let i=0;i<=40;i++){const u=PU*Math.sin(i/40*Math.PI/2);pts.push([u*.992+.1,-(ch(u)-.5)])}for(let i=40;i>=0;i--){const u=PU*Math.sin(i/40*Math.PI/2);pts.push([u*.992+.1,ch(u)-.5])}
  const gr=[];for(let i=0;i<=12;i++){const a=Math.PI+i/12*Math.PI;gr.push([17+6.6*Math.cos(a),-37+6.6*Math.sin(a)])}for(let i=0;i<=12;i++){const a=i/12*Math.PI;gr.push([17+6.6*Math.cos(a),37+6.6*Math.sin(a)])}
  at(B,plate(pts,.9,alu,[gr],.25),0,0,.1);
  /* finger groove: hollow half pipe with round ends */
  const N=20,L=74,v=[],ix=[],W=6.7,D=.6;for(let j=0;j<=60;j++){const y=-L/2-W+j/60*(L+2*W),o=Math.max(0,Math.abs(y)-L/2),r=Math.sqrt(Math.max(0,W*W-o*o));for(let i=0;i<=N;i++){const a=Math.PI*i/N;v.push(17-r*Math.cos(a),y,1-r*D*Math.sin(a));if(i<N&&j<60){const p=j*(N+1)+i;ix.push(p,p+1,p+N+1,p+1,p+N+2,p+N+1)}}}
  const gg=new T.BufferGeometry;gg.setAttribute('position',new T.Float32BufferAttribute(v,3));gg.setIndex(ix);gg.computeVertexNormals();const gm=alu.clone();gm.side=T.DoubleSide;const G=new T.Group;const gv=k.mesh(gg,gm);G.add(gv);
  /* the pipe would sit in the housing: dark cut below it is hidden by the pipe, so lift the whole plate edge instead */
  const f=k.box(1.9,70,5.2,alu);at(G,f,27.4,1,2.6);at(G,k.cyl(.95,5.2,alu),27.4,-34,0);at(G,k.cyl(.95,5.2,alu),27.4,36,0);const base=plate(rr(4.4,73,2),1.2,alu,[],.5);at(G,base,28,1,.9);B.add(G);part('rest',G,{zoom:6.5});
  const Lb=new T.Group,lab=(w,h,x,y,rows)=>{const g=new T.Group;g.add(plate(rr(w,h,1.6),.35,'#8f9597',[],.1));for(const [t,s,ty] of rows){const q=k.text(t,{h:s,color:'#15181a'});q.rotation.z=Math.PI/2;at(g,q,ty,0,.45)}at(Lb,g,x,y,.95)};
  lab(9.8,50,40.4,1,[]);lab(8.6,30,52.4,3,[]);for(let i=0,y=-22;i<27;i++){const w=.25+((i*7)%4)*.16;at(Lb,k.box(4.6,w,.1,'#22272a'),41.8,y,1.42);y+=w+.42}for(const [x,y,w] of [[37.4,-10,20],[38.9,-14,12],[41.8,10,7],[41.8,18,8],[37.4,14,14],[50,2,22],[51.6,4,17],[53.2,2,22],[54.8,8,10]])at(Lb,k.box(.6,w,.1,'#4a5053'),x,y,1.42);B.add(Lb);part('labels',Lb,{zoom:5});
  for(const [u,y] of [[42,-40.5],[60.3,7],[42,40.5]]){at(B,k.cyl(2.6,.1,slot),u,y,1);at(B,torx(2),u,y,.7)}}
 /* ---- wooden grip ---- */
 {const cv=(d)=>{const c=document.createElement('canvas');c.width=512;c.height=1024;const q=c.getContext('2d');q.fillStyle=d?'#777':'#4b2a1a';q.fillRect(0,0,512,1024);let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;
   for(let i=0;i<150;i++){const x0=i*3.5+rnd()*4,o=(x0-256)/256;q.strokeStyle=d?(rnd()>.5?'#666':'#8a8a8a'):`rgba(${rnd()>.55?'22,10,6':'116,70,42'},${.18+rnd()*.34})`;q.lineWidth=.8+rnd()*3;q.beginPath();for(let y=0;y<=1024;y+=16){const b=Math.exp(-(((y-560)/330)**2))*70*Math.exp(-Math.abs(o)*2.2)*Math.sign(o||1),x=x0+b+Math.sin(y/90+i*.13)*3;y?q.lineTo(x,y):q.moveTo(x,y)}q.stroke()}
   for(let i=0;i<1500;i++){q.fillStyle=d?'#555':`rgba(20,9,5,${.25+rnd()*.35})`;q.fillRect(rnd()*512,rnd()*1024,1,5+rnd()*18)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t};
  const wood=new T.MeshStandardMaterial({color:'#33281f',map:cv(0),bumpMap:cv(1),bumpScale:.015,roughness:.55,metalness:0}),hole=[];
  /* outline from above: flat against the housing, round outside. local x = world x, local y = world z */
  const out=(s=1)=>{const o=[];const cx=-71.8,cz=20,a=21.8*s,b=19.8*s,n=72;for(let i=0;i<n;i++){const t=i/n*2*Math.PI,c=Math.cos(t),q=Math.sin(t),e=c>0?.42:.86;o.push([cx+(Math.sign(c)*Math.abs(c)**e)*a,cz+Math.sign(q)*Math.abs(q)**(c>0?.7:.92)*b])}return o};
  for(let i=0;i<48;i++){const t=i/48*2*Math.PI;hole.push([-71.8+9*Math.sign(Math.cos(t))*Math.abs(Math.cos(t))**.8,20+12.4*Math.sign(Math.sin(t))*Math.abs(Math.sin(t))**.8])}
  const O=out(),n=O.length,v=[],uv=[],ix=[],K=[[-H,.965],[-H+.8,.985],[-30,1],[0,1],[30,1],[H-.8,.99],[H,.97]];K.forEach(([y,s],j)=>{const P=out(s);for(let i=0;i<=n;i++){const p=P[i%n];v.push(Math.min(-50,p[0]),y,p[1]);uv.push(i/n*2,(y+H)/(2*H));if(i<n&&j<K.length-1){const a=j*(n+1)+i;ix.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}}});
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();wood.side=T.DoubleSide;const G=new T.Group;G.add(k.mesh(g,wood));
  for(const s of [1,-1]){const sh=shape(out(.968).map(([x,z])=>[Math.min(-50,x),z]),[hole]),q=new T.ShapeGeometry(sh);const p=q.attributes.position,u=q.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/60,p.getY(i)/90);const m=k.mesh(q,wood.clone());m.material.side=T.DoubleSide;m.rotation.x=Math.PI/2;m.position.y=s*(H-.02);G.add(m)}
  {const w2=[],i2=[],m=hole.length;for(const y of [-H,H])for(let i=0;i<=m;i++){const p=hole[i%m];w2.push(p[0],y,p[1])}for(let i=0;i<m;i++)i2.push(i,i+1,i+m+1,i+1,i+m+2,i+m+1);const q=new T.BufferGeometry;q.setAttribute('position',new T.Float32BufferAttribute(w2,3));q.setIndex(i2);q.computeVertexNormals();const im=k.mat('#1d110b',{roughness:.8});im.side=T.DoubleSide;G.add(k.mesh(q,im))}
  root.add(G);part('grip',G,{zoom:8});
  /* two holes for the grip screws, on the back */
  for(const y of [27,-27]){const f=k.face(root,'right',-72,y,2);at(f,k.cyl(4.6,1.9,'#120906'))}
  /* eyelet: metal rod across the opening in the bottom */
  const r=k.cyl(1.7,24.8,chr);r.position.set(-71.8,-H+9,7.6);const e=grp(root);e.add(r);part('eye',e,{zoom:4,az:0,el:-.9})}
 /* ---- top: antenna, LCS socket, white radio marker ---- */
 {const g=grp(root),S=[[0,-47.9,-4.4,33.5,9],[13,-46.6,-6,31.5,9.6],[21,-44.4,-8.2,29.6,11.4],[25.2,-42.8,-9.9,28.4,13.4],[25.8,-42.2,-10.6,27.6,14.4]],at2=y=>{for(let i=1;i<S.length;i++)if(y<=S[i][0]+1e-6){const a=S[i-1],b=S[i],t=(y-a[0])/(b[0]-a[0]);return a.map((q,j)=>q+(b[j]-q)*t)}return S.at(-1)};
  const hs=[0,4,8,12,16,20,23,25.2,25.8],rg=(f,V)=>{const o=[],X=s=>s[1]+(s[2]-s[1])*f;for(const h of hs){const s=at2(h);o.push([X(s),H+h,s[3]])}const m=at2(25.8),mz=22.4;/* V-shaped notch in both ends */o.push([X(m),H+25.8,mz+2.6],[X(at2(25.8-15*V)),H+25.8-15*V,mz+.7],[X(at2(25.8-15*V)),H+25.8-15*V,mz-.7],[X(m),H+25.8,mz-2.6]);for(const h of [...hs].reverse()){const s=at2(h);o.push([X(s),H+h,s[4]])}return o};
  const m=k.mat('#0a0b0d',{roughness:.42,metalness:.2});g.add(skin([rg(0,1),rg(.09,1),rg(.092,0),rg(.908,0),rg(.91,1),rg(1,1)].map(q=>q.reverse()),m));part('ant',g,{zoom:6})}
 {const y=H-1.2,g=grp(root,-24,y,2.2);g.rotation.x=-Math.PI/2-.16;g.add(k.cyl(7.6,1.6,blk));at(g,k.cyl(6.6,1.4,metal,{seg:6}),0,0,1.4);at(g,lemo(5.8,ringPins(5),{h:4.4,in:2.4}),0,0,2.4);part('lcs',g,{zoom:5,az:Math.PI,el:.5})}
 part('white',(()=>{const f=k.face(root,'top',0,H,0),g=new T.Group;g.add(k.cyl(3.9,.4,white));return at(f,g,-39.6,-3.6)})(),{zoom:4.6});
 /* ---- bottom: battery bay and release latch ---- */
 {const f=k.face(root,'bottom',0,-H,0),g=new T.Group;g.add(plate(rr(43.4,25.4,2),.15,slot,[],.02));const b=new T.Group;at(b,plate([[-19,-10.2],[19,-10.2],[19,3],[15,8.6],[9,10.2],[-9,10.2],[-15,8.6],[-19,3]],.7,'#1b1d1f',[],.4),0,0,.05);at(b,plate(rr(9,1.4,.5),.3,'#0c0d0e',[],.1),0,-5.6,.6);g.add(b);at(g,plate(rr(44.6,26.6,2.4),.6,blk,[rr(42.4,24.4,1.8)],.15));part('batt',at(f,g,-24.6,18.4),{zoom:5});
  const a=.5,l=grp(root,-9.6,-Math.cos(a)*H,CZ-Math.sin(a)*H);l.rotation.x=Math.PI/2+a;l.add(plate(rr(13,17,1),1.6,blk,[],.4));for(let i=0;i<6;i++)at(l,k.box(10.6,.9,1,rub),0,-6.6+i*1.75,1.9);at(l,k.cyl(.8,.15,slot),0,6,1.62);part('latch',l,{zoom:5,az:Math.PI-.3,el:-.5})}
 /* ---- knob side ---- */
 at(R(0),k.cyl(40.6,5,blk));
 {const g=new T.Group;at(g,k.box(4.6,15,9.4,blk),2.6,-1,38.2);const w=k.box(4.8,.7,.3,'#f1f3f1');at(g,w,2.6,0,43);root.add(g);part('check',g,{zoom:4})}
 at(R(5),k.cyl(38,6.2,chr));{const f=F(37.6);const n=at(f,(()=>{const g=new T.Group;g.add(k.cyl(1.7,1.8,metal));at(g,k.cyl(.95,1.85,'#0c0d0e',{seg:6}));return g})(),8.4,5);part('nut',n,{zoom:3})}
 {const g=grp(root),f=k.face(g,'rear',10.9,0,0);at(f,k.tube(40.6,40.6,37,20.2,white));at(f,k.tube(42.9,42.9,36,2.2,white),0,0,20.2);const nz=Math.sqrt(40.6**2-25),q=grp(g,12.6,5,nz-.05);q.rotation.x=-Math.asin(5/40.6);q.add(plate(rr(6.6,3.8,1.8),.12,'#5e6263',[],.02));part('ring',g,{zoom:7})}
 {const kb=k.mat('#0b0c0d',{roughness:.6,metalness:.15}),g=new T.Group;at(g,k.cyl(36.9,1.6,blk));at(g,fluted(k,T,kb,{h:20.2,r0:36.7,r1:35.7,n:20,z0:2.2,z1:17.6,w:5.4,d:1.1}),0,0,.9);at(g,k.cyl(35.2,.4,kb,{top:34.8}),0,0,20.9);at(g,k.text('ARRI',{h:7.4,color:'#6f7678'}),-1.4,0,21.4);at(g,k.cyl(1.7,.12,'#8f9698'),12.4,2.6,21.32);part('knob',at(R(33.3),g),{zoom:7})}
}
return {build}})();
