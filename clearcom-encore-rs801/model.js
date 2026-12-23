/* Encore RS-801-IM and RS-802-IM industrial beltpacks, 3D model. All sizes in mm, 1 unit = 12 mm.
   114 wide and 43 deep (datasheet). The height, 106.7, comes from Clear-Com's line drawing and photos: the datasheet says 86, which is the height of the RS-701.
   Front lines (ribs, belt, wheel openings) are measured from the line drawing, the back, top and bottom from the photos.
   x right as seen from the front (the badge side), so channel A is at +x. y up from the bottom, z towards the front. */
function buildR8(k,id){
 const T=k.T,U=1/12,m=v=>v*U,Y0=53.35,DY=11.4,V=(x,y,z)=>new T.Vector3(x*U,(y-Y0)*U,z*U),one=id=='rs801',two=!one;
 const C={rub:'#1f2123',blue:'#4a5f74',hi:'#5d7894',plate:'#111316',ink:'#f0f3f4',badge:'#2f3b4a'};
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.72:.4),envMapIntensity:o.metalness>.5?.8:.16,roughness:.68,metalness:.05,side:T.DoubleSide,...o});
 const nick=()=>mat('#c6bfb4',{metalness:.85,roughness:.3}),steel=()=>mat('#8b9092',{metalness:.8,roughness:.38}),blk=()=>mat('#0c0e10');
 const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,t)=>{t=cl((t-a)/(b-a),0,1);return t*t*(3-2*t)};
 const add=o=>{k.scene.add(o);return o};
 /* drawing pixels to mm: front view, top view, bottom view, back picture */
 const FX=p=>(p-1011)*.11036,TX=p=>(p-1000.5)*.10785,TZ=p=>(1258.5-p)*.10118,BX=p=>(p-509.5)*.1196,BZ=p=>(1025.5-p)*.1123,KB=p=>(p-489.5)*.3257,KY=p=>(347-p)*.3209+DY;

 /* ---- outline from the top view, starting at the back centre and going round by x < 0 ---- */
 const H=[],q4=(a,c,b,n=9)=>{for(let i=0;i<=n;i++){const t=i/n*Math.PI/2,u=1-Math.sin(t),v=1-Math.cos(t);H.push([c[0]+(a[0]-c[0])*u+(b[0]-c[0])*v,c[1]+(a[1]-c[1])*u+(b[1]-c[1])*v])}};
 for(let i=0;i<8;i++){const t=i/8;H.push([t*433,1452+19*t*t])}
 q4([433,1471],[532,1480],[528.5,1375]);H.push([523.5,1278]);q4([518.5,1180],[513,1080],[412.5,1069.5]);for(let i=7;i>0;i--){const t=i/8;H.push([t*412.5,1046+23.5*t*t])}H.push([0,1046]);
 const Q0=[...H.map(([x,y])=>[-x*.10785,TZ(y)]),...H.slice(1,-1).reverse().map(([x,y])=>[x*.10785,TZ(y)])].filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.4);
 const crv=new T.CatmullRomCurve3(Q0.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal');crv.arcLengthDivisions=2400;
 const L=crv.getLength(),N=1200,O=[];for(let i=0;i<=N;i++){const u=(i%N)/N,p=crv.getPointAt(u),t=crv.getTangentAt(u);O.push({s:i/N*L,x:p.x,z:p.z,nx:-t.z,nz:t.x})}
 const at=s=>{s=((s%L)+L)%L;const f=s/L*N,i=Math.min(N-1,Math.floor(f)),t=f-i,a=O[i],b=O[i+1];return {x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),nx:lerp(a.nx,b.nx,t),nz:lerp(a.nz,b.nz,t)}};
 const scan=(ok,f)=>{let best=0,bd=1e9;for(const o of O){if(!ok(o))continue;const d=Math.abs(f(o));if(d<bd){bd=d;best=o.s}}return best};
 const sF=x=>scan(o=>o.nz>.05,o=>o.x-x),sB=x=>x<=0?scan(o=>o.nz<-.05&&o.s<L*.4,o=>o.x-x):scan(o=>o.nz<-.05&&o.s>L*.6,o=>o.x-x)-L,sS=(q,z)=>scan(o=>q*o.x>40&&Math.abs(o.nx)>.6,o=>o.z-z);
 const off={},ring=i=>off[i]??=O.map(o=>[o.x-o.nx*i,o.z-o.nz*i]),zm=new Map,zAt=(x,i,f)=>{const key=i+(f?'f':'b')+x.toFixed(3);let b=zm.get(key);if(b!=null)return b;const r=ring(i);b=f?-1e9:1e9;for(let n=0;n<N;n++){const x0=r[n][0],x1=r[n+1][0];if((x0-x)*(x1-x)<=0){const z=x1==x0?r[n][1]:lerp(r[n][1],r[n+1][1],(x-x0)/(x1-x0));b=f?Math.max(b,z):Math.min(b,z)}}if(Math.abs(b)>1e8)b=0;zm.set(key,b);return b};
 const xMax=i=>Math.max(...ring(i).map(p=>p[0]));

 /* ---- mesh helpers ---- */
 const grid=(nu,nv,f,mt,uv,skip)=>{const p=[],q=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const r=f(i/nu,j/nv,i,j);p.push(r[0]*U,(r[1]-Y0)*U,r[2]*U);if(uv)q.push(...uv(r))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){if(skip?.(i,j))continue;const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(q,2));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mt)};
 const weld=(o,nu,rows)=>{const n=o.geometry.attributes.normal,a=new T.Vector3,b=new T.Vector3;for(let j=0;j<rows;j++){const p=j*(nu+1),q=p+nu;a.fromBufferAttribute(n,p).add(b.fromBufferAttribute(n,q)).normalize();n.setXYZ(p,a.x,a.y,a.z);n.setXYZ(q,a.x,a.y,a.z)}return o};
 const fill=(i,y,mt,uv)=>{const X=xMax(i)-.05;return grid(140,30,(u,v)=>{const x=-X*Math.cos(u*Math.PI),z=lerp(zAt(x,i,false),zAt(x,i,true),v);return [x,y(x,z),z]},mt,uv)};
 const lathe=(pts,mt,seg=48)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const spot=(s,y,o=0)=>{const a=at(s),g=new T.Group;g.position.copy(V(a.x+a.nx*o,y,a.z+a.nz*o));g.rotation.y=Math.atan2(a.nx,a.nz);k.scene.add(g);return g},back=(xb,y,o)=>spot(sB(-xb),y,o);
 const txt=(g,s,h,x=0,y=0,z=.05,c=C.ink,o={})=>k.put(g,k.text(s,{h:m(h),color:c,...o}),m(x),m(y),m(z));
 const plate=(pts,d,mt,bv=.25)=>k.plate(pts.map(p=>p.map(m)),m(d),mt,m(bv));
 const tex=(c,s)=>{const t=new T.CanvasTexture(c.canvas||c);if(s)t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;

 /* ---- side skin: colour and depth painted on one unrolled sheet. Depth: 255 = outermost rib, 100 = 1 mm in ---- */
 const Q=8,HT=106.7,W=Math.round(L*Q),HH=HT*Q,cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=HH;return c.getContext('2d',{willReadFrequently:true})},cc=cv(),ch=cv(),cb=cv();
 const X=s=>s*Q,Y=y=>(HT-y)*Q,g8=v=>`rgb(${v},${v},${v})`,wrap=(g,f)=>{for(const o of [-W,0,W]){g.save();g.translate(o,0);f(g);g.restore()}},path=(g,p)=>{g.beginPath();p.forEach(([s,y],i)=>i?g.lineTo(X(s),Y(y)):g.moveTo(X(s),Y(y)));g.closePath()};
 const RIB=255,GRV=182,MID=126,BLU=72,REC=44;
 const paint=(p,c,h,ed)=>{wrap(cc,g=>{path(g,p);g.fillStyle=c;g.fill()});wrap(ch,g=>{path(g,p);if(ed){g.strokeStyle=g8(ed[0]);g.lineWidth=ed[1]*Q;g.lineJoin='round';g.stroke()}g.fillStyle=g8(h);g.fill()})};
 /* curves drawn as smooth lines through points */
 const smooth=(p,n=6)=>new T.CatmullRomCurve3(p.map(([x,y])=>new T.Vector3(x,y,0)),false,'centripetal').getPoints(p.length*n).map(v=>[v.x,v.y]);
 cc.fillStyle=C.rub;cc.fillRect(0,0,W,HH);ch.fillStyle=g8(GRV);ch.fillRect(0,0,W,HH);
 for(const [a,b] of [[107,98.8],[96.4,93.1],[91.4,88.1],[86.6,83.3],[82,78.8],[77.2,74.6],[72.4,69.9],[37.5,34.9],[32.8,30.2],[28,25.3],[23.8,20.4],[19.4,16.1],[15,11.7],[10.7,7.4],[6.4,0]]){ch.fillStyle=g8(RIB);ch.fillRect(0,Y(a),W,(a-b)*Q)}
 const Fm=p=>p.map(([x,y])=>[sF(x),y]),Bm=p=>p.map(([x,y])=>[sB(-x),y]),mir=p=>[...p,...p.slice().reverse().map(([x,y])=>[-x,y])];
 /* smooth bands around the blue part, front (line drawing) */
 paint(Fm(mir([[-36,64],[-36,69.9],[-32,70.4],[-30,71],[-28,72.1],[-27.4,72.4],[-25.5,74.6],[-23.2,77.2],[-22.5,78.8],[-20,79.5],[-17.5,80.1]])),C.rub,GRV);
 paint(Fm(mir([[-38,41],[-38,37.5],[-36,37.1],[-32,35.7],[-30.2,34.9],[-28,32.8],[-25.5,30.2],[-24.2,28],[-22,27.5],[-20,26.8],[-18.3,26.7]])),C.rub,GRV);
 /* back (photos) */
 paint(Bm(mir([[-39,64],[-39,69],[-34,69.2],[-31,70.8],[-28.5,75],[-27,79],[-25.5,84],[-22,86]])),C.rub,GRV);paint(Bm(mir([[-40,41],[-40,37.5],[-34,36],[-29.5,31.5],[-26,27],[-22,24.3],[-17,23.4]])),C.rub,GRV);
 /* blue: a belt all round, wider at the front and the back */
 const bev=[MID,1.7];
 paint([[-2,64.6],[L+2,64.6],[L+2,40.4],[-2,40.4]],C.blue,BLU,bev);
 paint(Fm(mir([[-35,55],...smooth([[-35,64.6],[-32,64.7],[-30,65],[-28,65.7],[-26,66.8],[-24,68.3],[-22,70.4],[-20,72.6],[-18,73.8],[-15,74.3]])])),C.blue,BLU,bev);
 paint(Fm(mir([[-35,50],...smooth([[-35,40.4],[-32,40.3],[-30,40],[-28,39.3],[-26,38.2],[-24,36.6],[-22,34.4],[-20,32.4],[-18,31.2],[-15,30.8]])])),C.blue,BLU,bev);
 paint(Bm(mir([[-38,55],...smooth([[-38,64.6],[-34,65.2],[-29,68.9],[-26,73],[-24.5,76.3],[-22.5,79.5],[-20,81.5]])])),C.blue,BLU,bev);
 paint(Bm(mir([[-39,50],...smooth([[-39,40.6],[-33.3,40.2],[-28.5,36.8],[-25.5,32.4],[-21.8,27.7],[-17,26.3]])])),C.blue,BLU,bev);
 /* cover the inner edges the bevel lines left inside the blue */
 for(const p of [[[-2,64.55],[L+2,64.55],[L+2,40.45],[-2,40.45]],Fm([[-18,72.8],[18,72.8],[18,32.3],[-18,32.3]]),Fm([[-23,67.6],[23,67.6],[23,37.3],[-23,37.3]]),Bm([[-19.5,80.2],[19.5,80.2],[19.5,27.8],[-19.5,27.8]]),Bm([[-25,71],[25,71],[25,34],[-25,34]])])paint(p,C.blue,BLU);
 /* fine lines on the blue part, as in the photos */
 {const d=cc.getImageData(0,0,W,HH),b=lin(C.blue),bl=[...C.blue.slice(1).match(/../g)].map(h=>parseInt(h,16));for(let y=0;y<HH;y++){if(y%8>1)continue;for(let x=0;x<W;x++){const i=(y*W+x)*4;if(Math.abs(d.data[i]-bl[0])<4&&Math.abs(d.data[i+2]-bl[2])<4)for(let c=0;c<3;c++)d.data[i+c]=bl[c]*(y%8?.88:1.13)}}cc.putImageData(d,0,0)}
 /* front badge (the maker's logo is left out) and the back recess */
 const rr=(x0,x1,y0,y1,r)=>{const p=[];for(const [cx,cy,a] of [[x1-r,y1-r,0],[x0+r,y1-r,90],[x0+r,y0+r,180],[x1-r,y0+r,270]])for(let i=0;i<=5;i++){const t=(a+i*18)*Math.PI/180;p.push([cx+r*Math.cos(t),cy+r*Math.sin(t)])}return p},dense=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/2);return [...Array(n)].map((_,j)=>[lerp(a[0],b[0],j/n),lerp(a[1],b[1],j/n)])});
 paint(dense(rr(-19.6,19.6,35.4,69.9,2.2)).map(([x,y])=>[sF(x),y]),C.badge,BLU-8,[BLU-34,.7]);
 paint(dense(rr(-21.9,21.9,30.6,79.8,2)).map(([b,y])=>[sB(-b),y]),'#43566a',REC,[REC-14,.6]);
 const hd=ch.getImageData(0,0,W,HH).data,in1=(s,y)=>{const x=((Math.round(X(s))%W)+W)%W,v=cl(Math.round(Y(y)),0,HH-1);return (255-hd[(v*W+x)*4])/100},inset=(s,y)=>(in1(s,y)*2+in1(s-.25,y)+in1(s+.25,y)+in1(s,y-.2)+in1(s,y+.2))/6;
 cb.fillStyle='#808080';cb.fillRect(0,0,W,HH);for(let i=0;i<30000;i++){cb.fillStyle=rnd()<.5?'#747474':'#8c8c8c';cb.fillRect(rnd()*W,rnd()*HH,2,2)}
 const skin=mat('#ffffff',{map:tex(cc,1),bumpMap:tex(cb),bumpScale:.006});skin.color.setScalar(.42);
 const gc=document.createElement('canvas');gc.width=gc.height=256;{const g=gc.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){g.fillStyle=rnd()<.5?'#707070':'#909090';g.fillRect(rnd()*256,rnd()*256,2,2)}}
 const gt=tex(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;const rub=(o={})=>mat('#1d1f21',{bumpMap:gt,bumpScale:.006,roughness:.62,...o});

 /* ---- top edge: high at the ends, lower in the middle ---- */
 const sag=x=>{x=Math.abs(x);return x<46?2.9*(.5+.5*Math.cos(Math.PI*x/46)):.6*ss(47,57,x)},rim=x=>HT-sag(x);
 /* openings: the volume wheels and the switch pocket */
 const nu=Math.round(L/.38),dy=.34,y0=3.4,y1=100.3,nv=Math.round((y1-y0)/dy),us=s=>Math.round((((s%L)+L)%L)/L*nu),vj=y=>Math.round((y-y0)/dy),holes=[],WY=[77.2,95];
 const wh=q=>{const a=sF(q*34.2),b=sS(q,2.6);return [Math.min(a,b),Math.max(a,b)]};for(const q of two?[1,-1]:[1]){const [a,b]=wh(q);holes.push([us(a),us(b),vj(WY[0]),vj(WY[1])])}
 const PK=one?{x:-9.2,w:20.4,h:15.2,n:6}:{x:-.7,w:32.7,h:17.3,n:10},PY=46.7,PH=PK.h/2-1.3;{const b=us(sB(-(PK.x+PK.w/2-1.2))),a=us(sB(-(PK.x-PK.w/2+1.2)));holes.push(a<b?[a,b,vj(PY-PH),vj(PY+PH)]:null);if(a>b){holes.pop();holes.push([a,nu,vj(PY-PH),vj(PY+PH)],[0,b,vj(PY-PH),vj(PY+PH)])}}
 add(weld(grid(nu,nv,(u,v)=>{const s=u*L,a=at(s),y=lerp(y0,y1,v),n=inset(s,y);return [a.x-a.nx*n,y,a.z-a.nz*n,s]},skin,r=>[r[3]/L,cl(r[1]/HT,.002,.998)],(i,j)=>holes.some(h=>i>=h[0]&&i<h[1]&&j>=h[2]&&j<h[3])),nu,nv+1));
 /* ---- rubber rim at the top, blue panel inside ---- */
 {const pr=[[0,0,100.1],[0,1,-2.2],[.35,1,-1],[1.1,1,-.25],[2,1,0],[3.2,1,0],[3.9,1,-.3],[4.3,1,-.9],[4.4,1,-2.4]],n2=460;
  add(weld(grid(n2,pr.length-1,(u,v,i,j)=>{const s=u*L,a=at(s),[n,w,h]=pr[j],x=a.x-a.nx*n;return [x,w?rim(a.x)+h:h,a.z-a.nz*n,s,j]},rub(),r=>[r[3]/14,r[4]/7]),n2,pr.length));
  /* rim at the bottom */
  const pb=[[0,3.4],[.25,2],[1,.8],[2.2,.15],[3.4,0],[4,.2],[4.35,.8],[4.4,2.6]];add(weld(grid(n2,pb.length-1,(u,v,i,j)=>{const s=u*L,a=at(s),[n,h]=pb[j];return [a.x-a.nx*n,h,a.z-a.nz*n,s,j]},rub(),r=>[r[3]/14,r[4]/7]),n2,pb.length));
  const lp=[[4.3,1.4],[4.9,1.3],[5,2]];add(weld(grid(n2,2,(u,v,i,j)=>{const a=at(u*L),[n,h]=lp[j];return [a.x-a.nx*n,h,a.z-a.nz*n]},mat(C.blue)),n2,3))}
 const tp=x=>rim(x)-2.1;add(fill(4.3,tp,mat(C.plate,{roughness:.22})));
 /* the top panel reads with the front up: local x points to -x, local y to the front */
 const top=(px,py,o=0)=>{const x=-TX(px),z=TZ(py),e=.2,n=new T.Vector3(-(tp(x+e)-tp(x-e))/(2*e),1,0).normalize(),r=new T.Vector3(-n.y,n.x,0),f=new T.Vector3(0,0,1),g=new T.Group;g.position.copy(V(x,tp(x),z)).addScaledVector(n,o*U);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r,f,n));k.scene.add(g);return g},TN=[0,-.38,.92];
 const ttx=(px,py,s,h,W)=>{const g=top(px,py,.06),x0=-TX(px),e=.2,sl=(tp(x0+e)-tp(x0-e))/(2*e),w=k.text(s,{h:m(h),color:C.ink,...(W?{w:W}:{})}),q=w.geometry.parameters,n=new T.PlaneGeometry(q.width,q.height,24,1),p=n.attributes.position;for(let i=0;i<p.count;i++){const X=x0-p.getX(i)/U;p.setZ(i,m(tp(X)-tp(x0)-sl*(X-x0)))}w.geometry=n;g.add(w)};
 const lit=(id,px,py,r,on,st)=>{const mt=mat('#e9ecec',{roughness:.35}),d=lathe([[r,0],[r*.96,.12],[0,.16]],mt,30);const g=top(px,py,.02),q=new T.Group;q.add(d);g.add(q);k.part(id,q,{n:TN,zoom:6});const mm=d.material;k.screens.push(s=>{const v=st(s);mm.color.copy(lin(v?on:'#e9ecec')).multiplyScalar(v?.75:.62);mm.emissive.copy(lin(v?on:'#000000'));mm.emissiveIntensity=v?.8:0})};
 const key=(id,px,py,pts,h,t,th,rot)=>{const g=top(px,py),b=new T.Group,big=1.06;g.add(plate(pts.map(p=>p.map(v=>v*big)),.12,mat('#050607'),0));const c=plate(pts,h,rub({color:lin('#2b2d31').multiplyScalar(.5),envMapIntensity:.1,roughness:.75}),.75);b.add(c);const w=txt(b,t,th,0,0,h+.04);w.rotation.z=rot;g.add(b);k.part(id,b,{press:1,n:TN,zoom:6.5})};
 const rrect=(w,h,r,a)=>rr(-w/2,w/2,-h/2,h/2,r).map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]),circ=r=>[...Array(48)].map((_,i)=>[r*Math.cos(i/24*Math.PI),r*Math.sin(i/24*Math.PI)]);
 const on=(s,c)=>s.dip?.[3]!==0&&c,G='#3ee05a',A='#ff9d1c';
 for(const c of two?['A','B']:['A']){const a=c=='A',mx=p=>a?p:2000-p,l=two?' '+c:'';
  key('talk'+c,a?641:1350,a?1196.5:1196.5,rrect(15.1,10.9,1.9,a?.075:-.12),2.3,'TALK'+l,two?2.3:2.6,a?.075:-.12);key('call'+c,a?854:1149,1305,circ(6.5),2.3,'CALL'+l,two?1.85:2.1,0);
  lit('talkled'+c,a?652:1347,1278.5,2.2,G,s=>on(s,s.talk?.[c]));lit('callled'+c,a?768:1235,1336,2.2,A,s=>on(s,s.call?.[c]));
  for(const [x,y,r] of a?[[538,1211,3.5],[543,1184,4.5],[556,1157,6],[580,1136,7],[614,1129,8.5]]:[[1385,1128,3.5],[1411,1136,4.5],[1436,1152,6],[1454,1178,7.5],[1457,1213,8.5]])top(x,y,.02).add(k.cyl(m(r*.1078),m(.04),mat('#eef1f2')));
  [...'VOL'].forEach((q,i)=>txt(top(a?538:1455,1240+i*20.5,.02),q,1.55))}
 lit('power',1000,1335,.7,G,s=>on(s,s.power));txt(top(1003,1368,.02),'Power',2.3);
 /* the maker's logo above these lines is left out */
 if(two){ttx(1008,1199,'Encore',3.9,'400');ttx(992,1247,'RS-802-IM',2.5,'italic 400')}else{ttx(1273,1246,'Encore',3.9,'400');ttx(1259,1293,'RS-801-IM',2.5,'italic 400')}

 /* ---- volume wheels, lying flat in the corners ---- */
 for(const [c,q] of two?[['A',1],['B',-1]]:[['A',1]]){const cx=q*44.2,cz=7.9,R=10.7,g=new T.Group;g.position.copy(V(cx,81.4,cz));g.rotation.x=-Math.PI/2;g.scale.z=9.1/7.7;k.scene.add(g);const o=new T.Group;g.add(o);
  const n=30,v=[],ix=[],pr=[[0,0],[R-1.1,0],[R-.4,.35],[R-.1,1],[R-.1,1.6],[R-.1,6.1],[R-.1,6.7],[R-.4,7.35],[R-1.1,7.7],[0,7.7]],nn=n*8;
  pr.forEach(([r,z],j)=>{for(let i=0;i<=nn;i++){const f=(i%8)/8,big=(Math.floor(i/8)%2)==0,d=j>=2&&j<=7?.75*(f<.55?0:1)-(big&&f<.55&&j>=4&&j<=5?.25:0):0,a=i/nn*Math.PI*2;v.push(Math.cos(a)*(r-d)*U,Math.sin(a)*(r-d)*U,z*U)}});
  for(let j=0;j<pr.length-1;j++)for(let i=0;i<nn;i++){const a=j*(nn+1)+i;ix.push(a,a+1,a+nn+1,a+1,a+nn+2,a+nn+1)}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();o.add(k.mesh(ge,mat('#1b1d20',{roughness:.5})));k.part('vol'+c,o,{turn:1,n:[q*.7,-.7,.1],zoom:7});
  /* the dark room behind the opening */
  const [a0,a1]=wh(q),dk=()=>new T.MeshBasicMaterial({color:lin('#0a0b0d'),side:T.DoubleSide}),e=(s,w,n=.5)=>{const a=at(s);return [lerp(a.x-a.nx*n,cx*.8,w),lerp(a.z-a.nz*n,cz*.5,w)]};
  /* sloping blue sides first, then the dark room */
  const IY=[79.9,91.4],b0=a0+1.1,b1=a1-1.1,D=3.4,blu=()=>mat(C.blue,{roughness:.55}),sk=(s,n)=>{const a=at(s);return [a.x-a.nx*n,a.z-a.nz*n]};
  for(const i of [0,1])add(grid(40,3,(u,w)=>{const [x,z]=sk(lerp(lerp(a0,b0,w),lerp(a1,b1,w),u),lerp(.15,D,w));return [x,lerp(WY[i],IY[i],w),z]},blu()));
  for(const [a,b] of [[a0,b0],[a1,b1]])add(grid(3,3,(u,w)=>{const [x,z]=sk(lerp(a,b,u),lerp(.15,D,u));return [x,lerp(lerp(WY[0],IY[0],u),lerp(WY[1],IY[1],u),w),z]},blu()));
  for(const y of IY)add(grid(50,1,(u,w)=>{const [x,z]=e(lerp(b0,b1,u),w,D);return [x,y,z]},dk()));for(const s of [b0,b1])add(grid(1,1,(u,w)=>{const [x,z]=e(s,u,D);return [x,lerp(IY[0],IY[1],w),z]},dk()))}

 /* ---- back: switches, sidetone, screws, clip ---- */
 for(const [x,y,o] of [[-23.9,81.8,.1],[23.5,81.8,.1],[-47.5,43.2,-.35],[47.2,45.8,-.35],[21.7,22.4,.3],[-20.3,13.9,.3]]){const g=back(x,y,o);g.add(lathe([[2.9,.0],[2.9,1.15],[2.2,1.15],[2.1,-.6]],rub()));k.put(g,k.cyl(m(2.05),m(.5),steel()),0,0,-m(.7));k.put(g,k.plate([...Array(12)].map((_,i)=>{const a=i/6*Math.PI,q=i%2?.78:1.2;return [m(q*Math.cos(a)),m(q*Math.sin(a))]}),m(.05),mat('#0a0b0c'),0),0,0,-m(.19))}
 const BN=[0,0,1];
 {const g=back(PK.x,PY,-2),d=new T.Group,D=6.4;g.add(d);const fr=k.frame(m(PK.w),m(PK.h),m(1.1),m(1.35),m(1.6),mat('#4d6885'));fr.position.z=-m(.5);d.add(fr);
  const iw=PK.w-2.6,ih=PK.h-2.6;for(const [w,h,x,y] of [[.2,ih,-iw/2,0],[.2,ih,iw/2,0],[iw,.2,0,ih/2],[iw,.2,0,-ih/2]])k.put(d,k.box(m(w),m(h),m(D),mat('#26384c')),m(x),m(y),-m(D/2));k.put(d,k.box(m(iw),m(ih),m(.2),blk()),0,0,-m(D));
  const bw=PK.n*2.54+1.3;k.put(d,k.box(m(bw),m(8.6),m(3),mat('#0d0f11',{roughness:.5})),0,-m(1.1),-m(D-1.5));txt(d,'ON',1.4,-bw/2+3.3,2.15,-D+3.08);
  for(let i=0;i<PK.n;i++){const x=(i-(PK.n-1)/2)*2.54;k.put(d,k.box(m(1.35),m(3.2),m(.05),mat('#030404')),m(x),-m(.6),-m(D-3.03));txt(d,String(i+1),1.25,x,-3.6,-D+3.08);const nb=k.rbox(m(1.2),m(1.4),m(1),m(.15),mat('#efeade'),m(.1));k.put(d,nb,m(x),0,-m(D-3));k.screens.push(s=>{nb.position.y=m((s.dip?.[i]??(one?[1,0,1,1,0,1][i]:0))?.2:-1.4)})}
  k.part('dip',d,{n:BN,zoom:6.5})}
 (one?[['A',7.7,64.2+DY]]:[]).forEach(([c,x,y])=>{const g=back(x,y,-2.05),d=new T.Group;g.add(d);d.add(lathe([[2.1,.1],[1.9,.1],[1.8,-2]],mat('#2b3e53')));k.put(d,k.cyl(m(1.8),m(.3),mat('#a9adb0',{metalness:.7,roughness:.35})),0,0,-m(2));k.put(d,k.box(m(3),m(.55),m(.05),'#101214'),0,0,-m(1.68)).rotation.z=.5;k.part('side'+c,d,{n:BN,zoom:6})});
 /* labels; the serial number is left out */
 {const g=back(-36.9,55.9,-.75);k.put(g,k.rbox(m(25.1),m(12.8),m(.12),m(1),mat('#eef3f5',{roughness:.5}),0),0,0,0);const N=one?'RS-801-IM':'RS-802-IM',L=(q,x,y,h)=>txt(g,q,h,x,y,.16,'#15181a',{w:'700'});L(N+'  REV: A',1,4.6,1.45);L('Model: '+N.slice(0,2)+N.slice(3,6),3.6,2.2,1.45);k.put(g,k.box(m(21.6),m(.2),m(.02),mat('#15181a')),0,m(3.4),m(.14));
  const h=back(26.3,52.7,-.75);k.put(h,k.rbox(m(6.3),m(22.9),m(.12),m(1),mat('#eef3f5',{roughness:.5}),0),0,0,0)}
 {const y=KY(198),s=back(0,y,-2);s.add(lathe([[3.4,0],[3.4,1.2],[2.9,1.7],[0,1.8]],steel()));k.put(s,k.box(m(6),m(.9),m(.1),'#15181a'),0,0,m(1.8));
  const c=new T.Group;k.scene.add(c);const z0=at(0).z,hw=20.7,rc=q=>{const a=[...Array(9)].map((_,i)=>{const t=.14-i/8*(Math.PI/2+.14);return [q*(11.1+4.6*Math.cos(t)),10.1+4.6*Math.sin(t)]});return q>0?a:a.reverse()},sh=k.shape([[-hw,75.6],[hw,75.6],[hw,45.6],[18.2,24],...rc(1),...rc(-1),[-18.2,24],[-hw,45.6]].map(([a,b])=>[m(a),m(b+DY-Y0)]));
  for(const [a,b,t] of [[KB(447),KY(155),KY(132)],[KB(530),KY(155),KY(132)],[0,y,KY(175)]]){const h=new T.Path,cx=m(a),cy=m(b-Y0),R=m(4),r=m(2.1),q=Math.acos(r/R),ty=m(t-Y0)-r;h.moveTo(cx+r,ty);h.absarc(cx,ty,r,0,Math.PI,false);h.lineTo(cx-r,cy+Math.sin(q)*R);h.absarc(cx,cy,R,Math.PI-q,Math.PI*2+q,false);h.closePath();sh.holes.push(h)}
  const g=new T.ExtrudeGeometry(sh,{depth:m(1),bevelEnabled:false,curveSegments:20}),p=g.attributes.position,outw=y=>.9+(y-DY-6.5)*.087;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+m(outw(p.getY(i)/U+Y0)));g.computeVertexNormals();const pl=k.mesh(g,steel());pl.rotation.y=Math.PI;pl.position.z=m(z0);c.add(pl);
  /* fold at the top, back to the body */
  const r=3.9,n=16;c.add(grid(1,n,(u,v,i,j)=>{const x=lerp(-hw,hw,u);const a=j/n*Math.PI;return [x,75.6+DY+3.4*Math.sin(a),z0-r+.3-(r+.6)*Math.cos(a)]},steel()));
  c.add(grid(1,n,(u,v,i,j)=>{const x=lerp(-hw,hw,u);const a=j/n*Math.PI;return [x,75.6+DY+2.5*Math.sin(a),z0-r+.2-(r-.4)*Math.cos(a)]},steel()));
  k.part('clip',c,{n:[0,0,-1],zoom:11,at:[0,m(38+DY-Y0),m(z0-5)]});k.extra('clip',c)}

 /* ---- bottom: silver plate and connectors ---- */
 const BY=1.5;const XL=[['in',198.5,1043],['thru',426,1016],['headset',826.5,1042]].map(([i,x,y])=>[i,BX(x),BZ(y)]);
 {/* black brushed metal: each stroke is drawn twice, so the tiles have no seam */const bc=document.createElement('canvas');bc.width=bc.height=256;{const c=bc.getContext('2d');c.fillStyle='#c8c8c8';c.fillRect(0,0,256,256);for(let i=0;i<1500;i++){const x=rnd()*256,y=Math.floor(rnd()*256),w=30+rnd()*150;c.fillStyle=rnd()<.5?'rgba(255,255,255,.2)':'rgba(60,60,60,.16)';c.fillRect(x,y,w,1);c.fillRect(x-256,y,w,1)}}
  const bt=tex(bc,1);bt.wrapS=bt.wrapT=T.RepeatWrapping;const o=fill(4.7,()=>BY,mat('#24272a',{metalness:.3,roughness:.5,map:bt}),r=>[r[0]/40,r[2]/26]),g=o.geometry,p=g.attributes.position,q=g.index.array,ix=[];const hl=[...XL.map(([,x,z])=>[x,z,8.6])];for(let i=0;i<q.length;i+=3){let ok=1;for(const [hx,hz,r] of hl)if(Math.min(...[0,1,2].map(j=>Math.hypot(p.getX(q[i+j])/U-hx,p.getZ(q[i+j])/U-hz)))<=r)ok=0;if(ok)ix.push(q[i],q[i+1],q[i+2])}g.setIndex(ix);add(o)}
 const bot=(x,z,o=.05)=>{const g=new T.Group;g.position.copy(V(x,BY-o,z));g.quaternion.setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2);k.scene.add(g);return g},DN=[0,.4,.92],ink='#f0f3f4';
 const flange=d=>d.add(lathe([[8.3,-12],[8.3,-.3],[8.6,.6],[9.2,1],[10.9,1],[11.4,.5],[11.4,-.4]],nick()));
 const P3=[[-2.7,-.4],[2.7,-.4],[0,-3.4]],P6=[[-4,1],[4,1],[0,-.2],[-3,-2.4],[3,-2.4],[0,-4.2]];
 for(const [i,x,z] of XL){const g=bot(x,z),d=new T.Group;g.add(d);flange(d);const fl=k.cyl(m(8.3),m(.4),i=='thru'&&two?mat('#d5d2c4'):blk());fl.position.z=-m(11);d.add(fl);
  if(i=='in'){d.add(lathe([[7.1,-10.5],[7.1,-.7],[6.8,-.2],[6.3,-.2],[6.2,-.8]],nick()));const w=two,f=k.cyl(m(6.25),m(.5),w?mat('#dfe1de'):mat('#1d2022'));f.position.z=-m(1.1);d.add(f);for(const [a,b] of w?P6:P3){const h=k.cyl(m(w?.62:1.25),m(.06),mat('#010101'));h.position.set(m(a),m(b),-m(.58));d.add(h)}
   const kk=k.box(m(4.6),m(3.4),m(1.4),nick());kk.position.set(0,m(4.4),-m(.8));d.add(kk);const t=new T.Group;t.add(k.rbox(m(9.8),m(5.4),m(1.3),m(1.9),nick(),m(.35)));k.put(t,k.rbox(m(5),m(3.2),m(.8),m(.5),nick(),m(.2)),0,-m(3.4),0);txt(t,'PUSH',1.9,0,-.4,1.35,'#5b5f62');k.put(d,t,0,m(12.7),m(.3))}
  else{const pins=i=='headset'?[[-4.3,.2],[4.3,.2],[-2.3,-3.6],[2.3,-3.6]]:two?P6:P3.map(([a,b])=>[a*1.05,b*.9]);for(const [a,b] of pins){const q=lathe([[.95,0],[.95,7],[.6,7.8],[0,8]],nick(),18);q.position.set(m(a),m(b),-m(10.6));d.add(q)}const t=k.box(m(2),m(4),m(8),nick());t.position.set(0,m(6.2),-m(5));d.add(t)}
  k.part(i,d,{n:DN,zoom:6.5})}
 const line=(x1,y1,x2,y2,c=ink)=>{const g=bot((BX(x1)+BX(x2))/2,(BZ(y1)+BZ(y2))/2,.03);g.add(k.box(m(Math.abs(BX(x2)-BX(x1))+.28),m(Math.abs(BZ(y2)-BZ(y1))+.28),m(.02),mat(c)))};
 const lab=(s,x,y,h=2.2)=>txt(bot(BX(x),BZ(y),.05),s,h,0,0,.02,ink);
 lab('INTERCOM',311.5,907);line(198.5,906,246,906);line(198.5,906,198.5,911);line(377,906,425,906);line(425,906,425,917);lab('HEADSET',823,911);line(823,924,823,931);
}
