/* ARRI WCU-4 hand unit. All sizes in millimetres, measured from the drawing on page 90 of the WCU-4 manual (SUP 3.2).
   x = to the right as seen from the front (towards the focus knob), y = up, z = towards the person who holds it. Origin: middle of the length, height of the knob axis. */
const WCU4=(()=>{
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
const fluted=(k,T,m,o)=>{/* knob with shallow grooves: o={h,r0,r1,n,z0,z1,w,d} */const N=o.n*14,M=26,v=[],ix=[];for(let j=0;j<=M;j++){const z=j/M*o.h,edge=Math.min(z,o.h-z),R=o.r0+(o.r1-o.r0)*j/M-(edge<1.6?(1.6-edge)**2*.35:0);for(let i=0;i<=N;i++){const a=i/N*2*Math.PI,q=((a*o.n/(2*Math.PI))%1-.5)*2*Math.PI/o.n*R/(o.w/2),t=(z-(o.z0+o.z1)/2)/((o.z1-o.z0)/2),s=1-q*q-t*t*t*t,r=R-(s>0?o.d*Math.sqrt(s):0);v.push(Math.cos(a)*r,Math.sin(a)*r,z);if(i<N&&j<M){const p=j*(N+1)+i;ix.push(p,p+1,p+N+1,p+1,p+N+2,p+N+1)}}}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,m)};

function build(k){
 const Q=tools(k,1/13),{T,root,metal,dark,at,grp,skin,rr,plate,torx,lemo}=Q,blk=k.mat('#0d0e0f',{metalness:.25,roughness:.5}),rub=k.mat('#121314',{roughness:.9}),pan=k.mat('#0c0d0e',{roughness:.45}),slot=k.mat('#050606',{roughness:.9}),white=k.mat('#e6e8e2',{roughness:.6});
 const X=p=>(p-466.5)/2.399,Y=p=>(488.5-p)/2.399,ZB=p=>(172.5-p)/2.399,ZT=p=>(p-788)/2.399,part=k.part,F=z=>k.face(root,'left',0,0,z),R=x=>k.face(root,'rear',x,0,0);
 const ribs=(w,h,n,z,m=rub,b)=>{const g=new T.Group;for(let i=0;i<n;i++)at(g,k.box(w,h/n*.52,1,m),0,-h/2+(i+.5)*h/n,z(( -h/2+(i+.5)*h/n)/(h/2)));return g};
 /* ---- body: flat front, round back, hollow for the fingers ---- */
 const D=y=>44-Math.sqrt(81.8**2-y*y),zc=p=>{const u=p-393;return u<=0?ZB(128):u>=121.5?-99:ZB(250-Math.sqrt(122*122-u*u))},xs=[382,393,405,418,431,444,457,469,480,489,497,503,508,511.5,513.4,514.5,526,538.5,540],Rg=xs.map((p,i)=>{const e=i==xs.length-1?.7:0,o=[];o.push([X(p),66-e-.8,37-e],[X(p),66-e,36.2-e],[X(p),66-e,18],[X(p),66-e,8]);for(let y=66;y>=-66.01;y-=1.5)o.push([X(p),y*(66-e)/66,Math.max(D(y)+e,zc(p))]);o.push([X(p),-66+e,8],[X(p),-66+e,18],[X(p),-66+e,36.2-e],[X(p),-66+e+.8,37-e]);return o.reverse()});
 root.add(skin(Rg,blk));
 {const L=[];for(let i=0;i<=12;i++){const y=-33+i*5.5;L.push([-(37-Math.sqrt(81**2-y*y)),y])}for(let i=12;i>=0;i--){const y=-33+i*5.5;L.push([-(D(y)+.6),y])}const g=plate(L,10.4,rub,[],.6);at(R(X(513)),g)}
 /* ---- front plate ---- */
 {const c=[];const add=(cx,cy,r,a0)=>{for(let i=0;i<=8;i++){const a=(a0+i*11.25)*Math.PI/180;c.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}};add(29.6,-65,1,-90);add(29.6,65,1,0);add(X(385),59.5,6.5,90);add(X(385),-59.5,6.5,180);
 const g=grp(root);at(F(36.9),plate(c,3.7,blk,[rr(11.4,97.6,.8,X(390),.1)],.5));at(F(37),plate(rr(12.4,98.4,1),.3,slot),X(390),.1);
 for(const [x,y] of [[389,340],[528,340],[389,636],[528,636]])at(F(40.4),torx(3),X(x),Y(y))}
 const P=(h,y)=>at(F(40.5),plate(rr(39.6,h,1.2),.3,pan,[],.08),X(468),y);P(13.8,Y(352.5));P(13.8,Y(388.5));P(13.8,Y(586.5));
 {const g=new T.Group;g.add(k.cyl(5,.9,k.mat('#8f1519',{roughness:.35}),{top:4.6}));at(g,k.ring(5.2,4.9,.35,'#1c1d1e'));at(g,k.text('REC',{h:2.6,color:'#f3dcdc'}),0,0,1);part('rec',at(F(40.8),g,X(437.5),Y(352)),{press:.4,zoom:4})}
 part('led',at(F(40.8),k.cyl(1.5,.5,k.mat('#1faf55',{emissive:'#1c8f45',roughness:.3})),X(456),Y(355.5)),{zoom:3.4});
 {const g=new T.Group;g.add(k.cyl(3.4,.2,pan));const r=new T.Mesh(new T.RingGeometry(1.25,1.6,28,1,Math.PI*.68,Math.PI*1.64),new T.MeshBasicMaterial({color:WH}));r.userData.ink=1;at(g,r,0,0,.3);const l=new T.Mesh(new T.PlaneGeometry(.36,1.7),new T.MeshBasicMaterial({color:WH}));l.userData.ink=1;at(g,l,0,.9,.31);part('power',at(F(40.8),g,X(498),Y(351.5)),{press:.2,zoom:4})}
 const soft=y=>{const g=new T.Group;for(const p of [437.5,467.5,497.5]){const b=new T.Group;b.add(k.cyl(3.7,.5,'#1a1c1d'));for(const [a,c] of [[3.45,3.05],[1.5,0]]){const m=new T.Mesh(new T.RingGeometry(c,a,32),new T.MeshBasicMaterial({color:WH}));m.userData.ink=1;at(b,m,0,0,.56)}at(g,b,X(p),0)}return at(F(40.8),g,0,y)};
 part('usoft',soft(Y(388.5)),{press:.3,zoom:4.6});part('lsoft',soft(Y(587)),{press:.3,zoom:4.6});
 {const g=new T.Group;g.add(plate(rr(39.6,66.6,.8),.3,'#07080a',[],.05));at(g,k.screen(38.6,64.3,480,home),0,0,.42);part('lcd',at(F(40.5),g,X(468),Y(487.5)),{zoom:5})}
 at(F(40.75),k.text('WCU-4',{h:7.6,color:WH,w:400}),X(450),Y(623));
 {const g=new T.Group;g.add(k.ring(1.9,1.25,.35,'#26292b'));g.add(k.cyl(1.25,.2,'#3b302a'));part('sensor',at(F(40.6),g,X(522.5),Y(356)),{zoom:3.4})}
 part('index',(()=>{const g=new T.Group;for(const s of [-1,1])at(g,k.box(8.2,1,.35,'#f1f3f1'),0,s*.85,.15);return at(F(40.6),g,X(530.5),0)})(),{zoom:4});
 for(const a of [60,-60]){const b=k.box(1.1,1.5,10,'#0b0c0d'),t=a*Math.PI/180,g=grp(root,30.9,Math.sin(t)*47.5,Math.cos(t)*47.5);g.rotation.x=-t;g.add(b);part('tind',g,{zoom:5})}part('tind',at(root,k.box(1.6,2.2,3.4,'#0b0c0d'),31,0,39),{zoom:5});
 /* ---- iris slider ---- */
 {const g=new T.Group,z=v=>1.7+(Math.abs(v)<.34?1.5:Math.abs(v)<.42?.4:.9+.5*Math.abs(v));at(g,plate(rr(13.6,48.4,1),2.2,blk,[],.4),0,0,-.6);for(const [y,h,w] of [[16,15.6,1.3],[0,14.6,2.3],[-16,15.6,1.3]]){at(g,plate(rr(13.6,h,1.2),w,blk,[],.5),0,y,1.2);for(let i=-3;i<4;i++)at(g,k.box(12.6,.75,.5,rub),0,y+i*h/7.6,1.35+w)}for(const s of [-1,1])at(g,torx(2.1),0,s*15.7,2.8);
 const p=new T.Group;p.add(plate([[0,4.6],[7.2,0],[0,-4.6]],1.1,blk,[[[.6,2.9],[5,0],[.6,-2.9]]],.2));at(g,p,6.4,0,-.2);part('slider',at(F(41.2),g,X(390.5),0),{zoom:5})}
 /* ---- grip ---- */
 const gx=-54.8,gz=20.2,V=grp(root,gx,0,gz);V.rotation.x=-Math.PI/2;/* local z = up */
 {const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.fillStyle='#777';q.fillRect(0,0,256,256);let s=7;const rnd=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<2600;i++){q.fillStyle=rnd()>.5?'#c9c9c9':'#222';q.beginPath();q.ellipse(rnd()*256,rnd()*256,1+rnd()*2.4,1+rnd()*1.5,rnd()*3,0,7);q.fill()}const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(5,4);const m=new T.MeshStandardMaterial({color:'#0f1011',roughness:.92,bumpMap:tx,bumpScale:.05});m.color.convertSRGBToLinear?.();
 const pr=[];for(let i=0;i<=24;i++){const h=-59.2+i*118.4/24;pr.push(new T.Vector2(23.9+1.4*Math.cos(h/59.2*1.35),h))}const g=new T.LatheGeometry(pr,64);g.rotateX(Math.PI/2);const o=k.mesh(g,m);V.add(o)}
 for(const s of [-1,1]){at(V,k.cyl(24.2,6.8,blk),0,0,s>0?59.2:-66);at(V,k.cyl(24.35,.35,slot),0,0,s*59.2)}
 /* zoom stick */
 {const g=new T.Group;at(g,plate(rr(20.6,29,2.4),1.6,blk,[rr(16.6,25,1.4)],.4));at(g,plate(rr(17,25.4,1.2),.5,slot),0,0,-.6);const z=y=>1+1.9*Math.exp(-(((y-0)/3.2)**2));const pts=[];for(let i=0;i<=20;i++){const y=-12.2+i*1.22;pts.push([y,.6+2.6*Math.exp(-((y/3.4)**2))+Math.abs(y)*.05])}const sh=[[-12.2,-2],...pts,[12.2,-2]];const e=plate(sh,16.2,blk,[],.3);e.rotation.set(Math.PI/2,Math.PI/2,0);const w=new T.Group;w.add(e);e.position.set(-8.1,0,0);g.add(w);for(let i=-7;i<=7;i++)if(Math.abs(i)!=2){const y=i*1.6;at(g,k.box(15.4,.6,.5,rub),0,y,.75+2.6*Math.exp(-((y/3.4)**2))+Math.abs(y)*.05)}part('stick',at(F(44.1),g,-54.4,Y(376.5)),{zoom:5})}
 /* strap lugs */
 for(const s of [1,-1]){const g=k.face(root,'front',-72.6,s*66,19.8),q=at(g,plate(rr(18.4,13,3.6),2,metal,[rr(13.6,7.4,2.6,0,1.2)],.5),0,s*3.2,0);if(s<0)q.rotation.z=Math.PI;part('lug',q,{zoom:4.6});const f=k.face(root,s>0?'top':'bottom',-68.6,s*66,19.8);at(f,plate(rr(5.6,18.4,1),1,metal,[],.3));for(const v of [-6.4,6.4])at(f,torx(1.3),0,v,.8)}
 /* top cap: user button and opening */
 {const f=k.face(root,'top',0,66,0);const g=new T.Group;g.add(k.ring(5,3.9,.5,blk));g.add(k.cyl(3.9,.2,slot));at(g,k.cyl(3.3,1.1,k.mat('#8f1519',{roughness:.4}),{top:3}),0,0,.1);part('user',at(f,g,X(335),-ZT(797)),{press:.5,zoom:4.4});at(f,plate(rr(15.6,8.4,3.6),.15,slot,[],.02),X(336),-ZT(866))}
 /* bottom cap: battery */
 {const f=k.face(root,'bottom',0,-66,0);const g=new T.Group;g.add(plate([[-9.5,19],[6,19],[8.4,16],[8.4,-15],[5,-19],[-6,-19],[-13.6,-9],[-13.6,9]],1,blk,[],.4));at(g,plate([[-7.4,16],[4.6,16],[6.2,14],[6.2,-13.6],[3.8,-16.4],[-4.8,-16.4],[-11.2,-7.8],[-11.2,7.8]],.3,rub,[],.1),0,0,.9);part('batt',at(f,g,gx,gz),{zoom:6});
 const r=new T.Group;r.add(plate(rr(18,11,1.4),2.2,blk,[],.5));for(let i=0;i<5;i++)at(r,k.box(1,9.4,.9,rub),1.6+i*1.7,0,2.4);part('brel',at(f,r,X(366.5),ZB(123)),{zoom:5});
 /* card slot, lanyard, mounting points */
 const c=new T.Group;c.add(plate(rr(28.4,15.4,3),1.1,rub,[],.4));at(c,k.text('SD-CARD',{h:2.4,color:'#5c6265'}),0,2.4,1.15);at(c,plate(rr(10,3.4,1.6),.5,rub,[],.2),0,-5,1);part('sd',at(f,c,X(465.5),ZB(116)),{zoom:4.6});
 const l=new T.Group;l.add(k.tube(4,4,3,1.2,metal));l.add(k.cyl(3,.3,slot));l.rotation.x=.2;part('lany',at(f,l,X(481),ZB(149),0),{zoom:4});l.position.z=.1;
 for(const [ff,zz] of [[f,z=>z],[k.face(root,'top',0,66,0),z=>-z]])for(const p of [410,520]){const h=new T.Group;h.add(k.ring(2.6,1.9,.3,metal));h.add(k.cyl(1.9,.12,slot));part('m4',at(ff,h,X(p),zz(ZB(111.5))),{zoom:4});at(ff,k.cyl(1,.15,slot),X(p),zz(ZB(96)))}}
 /* ---- antenna ---- */
 {const g=grp(root,X(465.5),66,21);g.rotation.z=Math.PI/2;const Rn=[[0,35.4,14.4,3],[2,35.4,14.4,3],[12,33.4,12.6,3],[21,30.4,10.4,3],[23.4,28.8,9.4,3],[24.2,26.4,7.6,3]].map(([h,w,d,r])=>rr(w,d,r).map(([a,b])=>[h,a,b]).reverse());const m=k.mat('#0a0b0b',{roughness:.38,metalness:.1});g.add(skin(Rn,m));part('ant',g,{zoom:6});const f=k.face(root,'top',0,66,0);for(const p of [428,502])at(f,torx(1.7),X(p)*1.0+(p<450?-1.6:1.6),-ZT(833))}
 /* ---- cable socket ---- */
 {const g=grp(root,X(503.5),64.2,ZT(792)-3.2);g.rotation.x=-Math.PI/2-.42;g.add(k.cyl(8.8,2.4,blk));at(g,k.cyl(7.9,1.6,metal,{seg:6}),0,0,2.4);at(g,lemo(6.6,ringPins(5),{h:5.4,in:3}),0,0,3.6);part('lcs',g,{zoom:5,az:0,el:.4})}
 /* ---- focus ring and knob ---- */
 const KN=R(X(540));at(KN,k.cyl(38,2,blk));
 {const g=grp(root);const f=k.face(g,'rear',X(540)+.7,0,0);at(f,k.tube(41,41,30,20.2,white));at(f,k.tube(42.4,42.4,30,2.9,white),0,0,20.2);
 const S=[[255,'30\''],[280,'10\''],[331,'6\''],[421,'4\''],[464,'3\'6'],[520,'3\''],[553,'2\'9'],[589,'2\'6'],[624,'2\'3'],[652,'2\'']],an=p=>Math.asin(Math.max(-1,Math.min(1,(464-p)/210)));
 const put=(a,o,x)=>{const q=grp(g,x,Math.sin(a)*41.1,Math.cos(a)*41.1);q.rotation.x=-a;q.add(o)};
 for(const [p,s] of S){put(an(p),k.box(6,.45,.16,'#101213'),X(540)+4.6);put(an(p),k.text(s,{h:3.4,color:'#101213'}),X(540)+11.4)}for(const p of [262,268,274,289,298,310,365,388,405,441,490,572,607,638])put(an(p),k.box(3.6,.35,.16,'#101213'),X(540)+3.4);
 part('ring',g,{zoom:7,turn:0})}
 {const kb=k.mat('#101112',{roughness:.62,metalness:.1}),g=new T.Group;g.add(fluted(k,T,kb,{h:25.8,r0:38,r1:35.6,n:18,z0:2.4,z1:23.4,w:6.4,d:1.7}));at(g,k.cyl(35.4,.6,kb,{top:35}),0,0,25.3);part('knob',at(R(X(540)+23.8),g),{zoom:7});
 const c=new T.Group;c.add(k.ring(15.4,14.8,.3,'#0a0b0c'));c.add(k.cyl(14.8,.7,kb));at(c,k.text('ARRI',{h:6.4,color:WH}),0,3,.75);for(let i=0;i<10;i++){const a=Math.PI*(1.2+i*.066),L=2.4+i*.12,b=new T.Mesh(new T.PlaneGeometry(L,1),new T.MeshBasicMaterial({color:i>5?'#cfd2d2':'#6d7274'}));b.userData.ink=1;at(c,b,Math.cos(a)*9.6,Math.sin(a)*9.6+1,.76);b.rotation.z=a}part('friction',at(R(X(540)+49.7),c),{press:.6,zoom:5})}
}
/* display: the Home screen of page 25 */
function home(g,w,h,s){const u=w/240,F='"Barlow Semi Condensed",Barlow,Arial',Yl='#fbee50',GR='#3f3f3f',tx=(t,x,y,z,c='#fff',al='left',b=500)=>{g.font=`${b} ${z*u}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x*u,y*u)},bx=(x,y,W,H,c)=>{g.fillStyle=c;g.fillRect(x*u,y*u,W*u,H*u)},tri=(p,c,l)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x*u,y*u):g.moveTo(x*u,y*u));g.closePath();if(l){g.strokeStyle=c;g.lineWidth=u;g.stroke()}else{g.fillStyle=c;g.fill()}},rec=s?.rec;
 bx(0,0,240,400,'#000');for(const y of [0,378])[['CAL','CAM','MENU'],['IRIS','ZOOM','FOCUS']][+!!y].forEach((t,i)=>{bx([0,81,162][i],y,78,21,GR);tx(t,[y?25:39,120,201][i],y+11,17,'#fff','center')});{const p=(X,on)=>{if(!on)return;bx(X,378,17,21,'#2a5cff');bx(X+4,387,9,8,'#000');g.strokeStyle='#000';g.lineWidth=1.8*u;g.beginPath();g.arc((X+8.5)*u,386*u,3*u,Math.PI,0);g.stroke()};const L=s?.lk||{i:1};p(61,L.i);p(142,L.z);p(222,L.f)}
 bx(0,22,14,354,GR);[['2.2',44],['2.8',76],['4',123],['5.6',168],['8',214],['11',255],['16',304],['22',355]].forEach(([t,y])=>{bx(14,y-1,8,3,Yl);tx(t,24,y,18,Yl)});{const y=44+(s?.i??.156)*311;tri([[0,y-5],[9,y],[0,y+5]],Yl)};
 bx(68,22,102,25,GR);for(let i=0;i<4;i++)bx(76+i*5,40-i*4-3,3,3+i*4,'#fff');tx(String(s?.ch??4),119,36,23,'#fff','center',600);bx(138,28,25,13,'#fff');bx(68,49,102,97,GR);g.fillStyle=rec?'#ff2020':'#00e000';g.beginPath();g.arc(80*u,64*u,6*u,0,7);g.fill();tx(rec?'REC':'STBY',92,64,20,rec?'#ff2020':'#00e000');tx('06:00  22.2V',119,90,15.5,'#fff','center');tx('fps  24.000',119,112,16,'#fff','center');tx('∡172.8',119,135,16,'#fff','center');
 bx(68,148,102,90,GR);tx(s?.f||'5.34',167,192,37,Yl,'right',600);if(s?.ring!='Blank'){g.strokeStyle='#808080';g.lineWidth=u;g.strokeRect(72*u,213*u,52*u,19*u);tx(s?.ring||'0.5 m',98,223,17,'#808080','center')}bx(68,240,102,136,GR);bx(83,246,83,124,'#000');bx(97,285,73,45,GR);tx('80',93,255,17,Yl);bx(84,254,7,3,Yl);tx('17',93,362,17,Yl);bx(84,361,7,3,Yl);{const v=s?.zv||'42.9',y=256+(s?.z??.305)*106;tx(v.slice(0,-1),150,309,28,Yl,'right',600);tx(v.slice(-1),150,312,20,Yl,'left',600);tri([[72,y-4],[80,y],[72,y+4]],Yl)}
 {const q=196-(s?.fp??131),M=s?.marks||[77,119,186];for(const [t,p] of [['∞',0],['8',86],['4.5',155],['2.7',280],['1.9',415]]){const y=q+p;if(y>32&&y<368){tx(t,211,y,18,Yl,'right');bx(213,y-1,9,3,Yl)}}bx(222,22,18,354,GR);bx(222,169,18,54,Yl);M.forEach((m,i)=>{const y=q+m;if(y>24&&y<373)bx(222,y-1,18,3,['#f00','#00d000','#00f','#f0f','#0ff','#fa0','#fff','#a5f'][i])})}tri([[222,196],[239,187],[239,205]],'#111',1)}
return {build}})();
