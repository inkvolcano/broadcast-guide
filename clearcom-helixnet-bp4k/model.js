/* HelixNet HXII-BP-4K beltpack, 3D model. All sizes in mm, 1 unit = 12 mm. 135 wide, 99 high, 43 deep (datasheet).
   Outlines come from the datasheet drawing (shapes.js), the rest is measured from Clear-Com's square-on pictures.
   x right, y up from the lowest point, z towards you (front, the side with MENU and OPT). */
function buildHelixBP4K(k){
 const T=k.T,U=1/12,m=v=>v*U,Y0=49.5,V=(x,y,z)=>new T.Vector3(x*U,(y-Y0)*U,z*U);
 const C={rub:'#212427',blue:'#3b4657',hi:'#566276',lo:'#323b4a',plate:'#3e495b',ink:'#e8edf0'};
 const lin=c=>new T.Color(c).convertSRGBToLinear(),mat=(c,o={})=>new T.MeshStandardMaterial({color:lin(c).multiplyScalar(o.metalness>.5?.8:.46),envMapIntensity:o.metalness>.5?.9:.55,roughness:.62,metalness:.05,side:T.DoubleSide,...o});
 const steel=()=>mat('#c3c5c2',{metalness:.85,roughness:.33}),nick=()=>mat('#cbc7bd',{metalness:.85,roughness:.3}),blk=()=>mat('#0e1012');
 const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,t)=>{t=cl((t-a)/(b-a),0,1);return t*t*(3-2*t)};

 /* ---- outline, starting at the back centre and going round by x < 0 ---- */
 const P=[...HXS.out].reverse(),st=P.reduce((b,p,i)=>p[1]<0&&Math.abs(p[0])<Math.abs(P[b][0])?i:b,0),Q0=[...P.slice(st),...P.slice(0,st)].map((p,i)=>i?p:[0,p[1]]).filter((p,i,a)=>!i||Math.hypot(p[0]-a[i-1][0],p[1]-a[i-1][1])>.6);
 const crv=new T.CatmullRomCurve3(Q0.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal');crv.arcLengthDivisions=2400;
 const L=crv.getLength(),N=1200,O=[];for(let i=0;i<=N;i++){const u=(i%N)/N,p=crv.getPointAt(u),t=crv.getTangentAt(u);O.push({s:i/N*L,x:p.x,z:p.z,nx:-t.z,nz:t.x})}
 const at=s=>{s=((s%L)+L)%L;const f=s/L*N,i=Math.min(N-1,Math.floor(f)),t=f-i,a=O[i],b=O[i+1];return {x:lerp(a.x,b.x,t),z:lerp(a.z,b.z,t),nx:lerp(a.nx,b.nx,t),nz:lerp(a.nz,b.nz,t)}};
 const scan=(ok,v)=>{let best=0,bd=1e9;for(const o of O){if(!ok(o))continue;const d=Math.abs(o.x-v);if(d<bd){bd=d;best=o.s}}return best};
 /* arc length of a point on the front, or on the back (negative past the back centre) */
 const sF=x=>scan(o=>o.nz>.05,x),sB=x=>x<=0?scan(o=>o.nz<-.05&&o.s<L*.4,x):scan(o=>o.nz<-.05&&o.s>L*.6,x)-L;
 const off={},ring=i=>off[i]??=O.map(o=>[o.x-o.nx*i,o.z-o.nz*i]);
 const zm=new Map,zAt=(x,i,f)=>{const key=i+(f?'f':'b')+x.toFixed(3);let b=zm.get(key);if(b!=null)return b;const r=ring(i);b=f?-1e9:1e9;for(let n=0;n<N;n++){const x0=r[n][0],x1=r[n+1][0];if((x0-x)*(x1-x)<=0){const z=x1==x0?r[n][1]:lerp(r[n][1],r[n+1][1],(x-x0)/(x1-x0));b=f?Math.max(b,z):Math.min(b,z)}}if(Math.abs(b)>1e8)b=0;zm.set(key,b);return b};
 const xMax=i=>Math.max(...ring(i).map(p=>p[0]));

 /* ---- mesh helpers ---- */
 const grid=(nu,nv,f,mt,uv)=>{const p=[],q=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const r=f(i/nu,j/nv,i,j);p.push(r[0]*U,(r[1]-Y0)*U,r[2]*U);if(uv)q.push(...uv(r))}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(q,2));g.setIndex(ix);g.computeVertexNormals();return k.mesh(g,mt)};
 const weld=(o,nu,rows)=>{const n=o.geometry.attributes.normal,a=new T.Vector3,b=new T.Vector3;for(let j=0;j<rows;j++){const p=j*(nu+1),q=p+nu;a.fromBufferAttribute(n,p).add(b.fromBufferAttribute(n,q)).normalize();n.setXYZ(p,a.x,a.y,a.z);n.setXYZ(q,a.x,a.y,a.z)}return o};
 const add=o=>{k.scene.add(o);return o};
 const fill=(i,y,mt)=>{const X=xMax(i)-.05;return grid(140,30,(u,v)=>{const x=-X*Math.cos(u*Math.PI),z=lerp(zAt(x,i,false),zAt(x,i,true),v);return [x,y(x,z),z]},mt)};
 const lathe=(pts,mt,seg=48)=>{const g=new T.LatheGeometry(pts.map(([r,z])=>new T.Vector2(m(r),m(z))),seg);g.rotateX(Math.PI/2);return k.mesh(g,mt)};
 const spot=(s,y,o=0)=>{const a=at(s),g=new T.Group;g.position.copy(V(a.x+a.nx*o,y,a.z+a.nz*o));g.rotation.y=Math.atan2(a.nx,a.nz);k.scene.add(g);return g};
 const front=(x,y,o)=>spot(sF(x),y,o),back=(xb,y,o)=>spot(sB(-xb),y,o);
 const txt=(g,s,h,x=0,y=0,z=.35,c=C.ink,o={})=>k.put(g,k.text(s,{h:m(h),color:c,...o}),m(x),m(y),m(z));
 const fit=(w,mm)=>{const q=w.geometry.parameters?.width;if(q)w.scale.x=m(mm)/q;return w};
 const plate=(pts,d,mt,bv=.25)=>k.plate(pts.map(p=>p.map(m)),m(d),mt,m(bv));
 /* pictures: pixel positions to mm (back picture) */
 const Bx=p=>(p-756)*.1042,By=p=>(1135-p)*.0993;

 /* ---- painted skin: colour, relief and grain on one unrolled sheet ---- */
 const Q=8,HT=96,LO=2,W=Math.round(L*Q),H=(HT+LO)*Q,cv=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d',{willReadFrequently:true})};
 const cc=cv(),ch=cv(),cb=cv(),X=s=>s*Q,Y=y=>(HT-y)*Q;
 const wrap=(g,f)=>{for(const o of [-W,0,W]){g.save();g.translate(o,0);f(g);g.restore()}};
 const path=(g,pts)=>{g.beginPath();pts.forEach(([s,y],i)=>i?g.lineTo(X(s),Y(y)):g.moveTo(X(s),Y(y)));g.closePath()};
 const paint=(pts,c,h,line,lw=3,hl)=>{wrap(cc,g=>{path(g,pts);if(c){g.fillStyle=c;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=lw;g.stroke()}});wrap(ch,g=>{path(g,pts);if(h){g.fillStyle=h;g.fill()}if(hl){g.strokeStyle=hl;g.lineWidth=lw+2;g.stroke()}})};
 const band=(s,y0,y1,w,c,h)=>{wrap(cc,g=>{g.fillStyle=c;g.fillRect(X(s-w/2),Y(y1),w*Q,(y1-y0)*Q);g.fillStyle=C.hi;for(const d of [-w/2,w/2])g.fillRect(X(s+d)-1.5,Y(y1),3,(y1-y0)*Q)});wrap(ch,g=>{g.fillStyle=h;g.fillRect(X(s-w/2),Y(y1),w*Q,(y1-y0)*Q)})};
 cc.fillStyle=C.blue;cc.fillRect(0,0,W,H);ch.fillStyle='rgb(128,128,128)';ch.fillRect(0,0,W,H);
 const Fs=pts=>pts.map(([x,y])=>[sF(x),y]);
 /* ribbed fields: front edge from the drawing, back edge from the picture of the back */
 const edge=HXS.field.filter(([x,y])=>x>-60.5&&y<64.5),bk=[[37.9,63.4],[35,62.8],[31.7,61],[28.6,58.6],[26.5,55.6],[24.4,51],[22.4,44],[19.7,36],[16.6,23.8],[48.8,23.8],[48.8,6.3]];
 const fL=[...bk.map(([b,y])=>[sB(-b),y]),...edge.map(([x,y])=>[sF(x),y]).sort((a,b)=>0)],eF=edge.map(([x,y])=>[sF(x),y]);
 const top=y=>y>60;const iTop=eF.findIndex(p=>p[1]>63.9);
 const poly1=[...bk.slice().reverse().map(([b,y])=>[sB(-b),y]),[sF(-60),64.2],...eF.filter(p=>p[1]>6.4),[sF(-13.6),6.3]];
 const poly2=poly1.map(([s,y])=>[L-s,y]);
 for(const p of [poly1,poly2]){paint(p,C.lo,'rgb(100,100,100)',C.hi,3);
  for(const g of [cc,ch]){g.save();wrap(g,()=>{});path(g,p);g.clip()}
  const sgn=p==poly1?-1:1;for(const x of [20.9,31.7,40.9,48.4,54.7,59.6,63.4])band(sF(sgn*x),5,66,1.9,C.blue,'rgb(130,130,130)');
  for(const b of [20.2,33.2,42,50.4,55.6,60.3,63.8]){const s=sB(sgn*b);band(s<0?s+L:s,5,66,1.9,C.blue,'rgb(130,130,130)')}
  for(const g of [cc,ch])g.restore()}
 /* front: raised yoke line and the smooth T-shaped panel */
 const cut=q=>q.map(([x,y])=>[x,Math.min(y,93)]);
 paint(Fs(cut(HXS.yoke)),null,null,C.hi,3,'rgb(142,142,142)');paint(Fs(HXS.panel),C.plate,'rgb(126,126,126)','#161b22',3,'rgb(108,108,108)');
 /* back: recess for the rings, label plate, two holes */
 const rec=[[-35,88.6],[-35,65],[-30,63.8]];for(let i=0;i<=10;i++){const a=Math.PI*(1.05+.9*i/10);rec.push([-22.6+Math.cos(a)*7.4,64+Math.sin(a)*6])}rec.push([-15,66],[15,66]);for(let i=0;i<=10;i++){const a=Math.PI*(1.05+.9*i/10);rec.push([22.6+Math.cos(a)*7.4,64+Math.sin(a)*6])}rec.push([30,63.8],[35,65],[35,88.6]);
 paint(rec.map(([b,y])=>[sB(-b),y]),C.lo,'rgb(74,74,74)',C.hi,2);
 {const r=[[-47.2,21],[-46,21.8],[46.6,21.8],[48.1,21],[48.1,7.3],[46.6,6.5],[-46,6.5],[-47.2,7.3]];const d=[];r.forEach((p,i)=>{const q=r[(i+1)%r.length];for(let t=0;t<1;t+=.1)d.push([lerp(p[0],q[0],t),lerp(p[1],q[1],t)])});paint(d.map(([b,y])=>[sB(-b),y]),'#1b1e2a','rgb(134,134,134)','#0d0f14',2)}
 for(const b of [-34,34.3]){const s=sB(-b);wrap(cc,g=>{g.beginPath();g.arc(X(s),Y(34.3),4.3*Q,0,7);g.fillStyle=C.blue;g.fill();g.beginPath();g.arc(X(s),Y(34.3),3.3*Q,0,7);g.fillStyle='#050607';g.fill()});wrap(ch,g=>{g.beginPath();g.arc(X(s),Y(34.3),4.4*Q,0,7);g.fillStyle='rgb(128,128,128)';g.fill()});const h=back(b,34.3,-.35);h.add(lathe([[4.3,0],[4.2,.35],[3.4,.35],[3.3,-.1]],mat(C.blue)));h.add(k.cyl(m(3.35),m(.12),mat('#040506')))}
 /* fine grain: cast texture on the housing, coarser on the rubber */
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const worms=(g,w,h,n,l0,lo,hi)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);g.lineCap='round';for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h,a=rnd()*6.3,l=l0+rnd()*l0*2;g.strokeStyle=rnd()<.5?lo:hi;g.lineWidth=2+rnd()*2;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l,y+Math.sin(a)*l,x+Math.cos(a+.9)*l*1.6,y+Math.sin(a+.9)*l*1.6);g.stroke()}};
 worms(cb,W,H,26000,2,'#6a6a6a','#969696');{const g=cb;g.fillStyle='#808080';path(g,Fs(HXS.panel));g.fill()}
 const tex=(c,s)=>{const t=new T.CanvasTexture(c.canvas||c);if(s)t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
 const skin=mat('#ffffff',{map:tex(cc,1),bumpMap:tex(cb),bumpScale:.01,roughness:.62});
 const gc=document.createElement('canvas');gc.width=gc.height=512;worms(gc.getContext('2d'),512,512,3600,4,'#3c3c3c','#d0d0d0');
 const gt=tex(gc);gt.wrapS=gt.wrapT=T.RepeatWrapping;const rub=()=>mat(C.rub,{bumpMap:gt,bumpScale:.016,roughness:.7});
 const hd=ch.getImageData(0,0,W,H).data,rel=(s,y)=>{const x=((Math.round(X(s))%W)+W)%W,v=cl(Math.round(Y(y)),0,H-1);return (hd[(v*W+x)*4]-128)*.022};
 const uv=r=>[r[3]/L,cl((r[1]+LO)/(HT+LO),.002,.998)];

 /* ---- housing below the knobs ---- */
 const INS=.4,corner=a=>Math.abs(a.x)>(a.nz>0&&Math.abs(a.nz)>.3?43.4:a.nz<-.3?61.4:0)?1:0;
 {const rows=[];for(let y=3.2;y<78.25;y+=.75)rows.push(Math.min(y,78.2));rows.push(78.2);const nu=Math.round(L/.5);
  add(weld(grid(nu,rows.length-1,(u,v,i,j)=>{const s=u*L,a=at(s),y=rows[j],n=INS+2.1*ss(72.4,78.6,y)*corner(a)-rel(s,y);return [a.x-a.nx*n,y,a.z-a.nz*n,s]},skin,uv),nu,rows.length));
  add(fill(INS+1.9,()=>78.1,mat(C.blue)))}
 /* neck between the two knob openings: front and back flush with the housing, round openings at the corners */
 const KX=50.4,KZ=.8,Xf=42.85,Xr=61,KR=16,yv=v=>lerp(78,94.2,v),nk=mat(C.blue,{bumpMap:gt,bumpScale:.005});
 {const s0=sF(-Xf),s1=sF(Xf),ny=22;add(grid(180,ny,(u,v)=>{const s=lerp(s0,s1,u),a=at(s),y=yv(v),n=INS-rel(s,y);return [a.x-a.nx*n,y,a.z-a.nz*n,s]},skin,uv));
  const b0=sB(Xr),b1=sB(-Xr);add(grid(230,ny,(u,v)=>{const s=lerp(b0,b1,u),a=at(s),y=yv(v),n=INS-rel(s,y);return [a.x-a.nx*n,y,a.z-a.nz*n,s<0?s+L:s]},skin,r=>uv(r)).translateX(0));}
 for(const q of [-1,1])add(grid(31,2,(u,v,i)=>{const y=yv(v),a0=Math.acos(cl((Xf-KX)/KR,-1,1)),cp=a=>[KX+KR*Math.cos(a),KZ+KR*Math.sin(a)],p0=[Xf,zAt(Xf,INS,true)],p4=[Xr,zAt(Xr,INS,false)];
  let p;if(i<6){const c=cp(a0);p=[lerp(p0[0],c[0],i/5),lerp(p0[1],c[1],i/5)]}else if(i<26)p=cp(lerp(a0,Math.PI*1.5,(i-5)/20));else{const c=cp(Math.PI*1.5);p=[lerp(c[0],p4[0],(i-25)/6),lerp(c[1],p4[1],(i-25)/6)]}return [q*p[0],y,p[1]]},nk));

 /* ---- rubber top cap: the middle dips, the panel sits just below the rim ---- */
 const sag=x=>1-Math.min(1,(x/57)**2),tp0=(x,z)=>99-2.3*sag(x)-.8*(z+21)/42,yb=x=>93.6-.4*sag(x),nu=420;
 {const pr=[[1.3,'b',.1],[.4,'b',.1],[0,'b',.9],[0,'t',-1.8],[.45,'t',-.65],[1.4,'t',-.05],[2.8,'t',-.05],[3.6,'t',-.5],[3.9,'t',-1.4]];
  add(weld(grid(nu,pr.length-1,(u,v,i,j)=>{const s=u*L,a=at(s),[n,w,h]=pr[j],x=a.x-a.nx*n,z=a.z-a.nz*n;return [x,(w=='b'?yb(x):tp0(x,z))+h,z,s,j]},rub(),r=>[r[3]/22,(r[4]*2)/22]),nu,pr.length));
  /* the blue lip under it, seen above the knobs */
  const lp=[[1.1,94],[1.2,92.2],[1.5,91.4],[3.1,89.9]];add(weld(grid(nu,3,(u,v,i,j)=>{const a=at(u*L),[n,y]=lp[j];return [a.x-a.nx*n,y,a.z-a.nz*n]},mat(C.blue)),nu,4));add(fill(3,()=>89.9,mat(C.lo)))}
 const tp=(x,z)=>tp0(x,z)-1.1;add(fill(3.8,tp,mat(C.plate,{roughness:.5})));
 /* the top panel reads for the wearer: local x points to -x, local y to the front */
 const topAt=(lx,z,o=0)=>{const x=-lx,e=.1,n=new T.Vector3(-(tp(x+e,z)-tp(x-e,z))/(2*e),1,.8/42).normalize(),r=new T.Vector3(-1,0,0);r.addScaledVector(n,-r.dot(n)).normalize();const f=new T.Vector3().crossVectors(n,r),g=new T.Group;g.position.copy(V(x,tp(x,z),z)).addScaledVector(n,o*U);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r,f,n));k.scene.add(g);return g};
 const TN=[0,-.5,.86];
 const key=(id,sh,h,t,tilt,on,dim,st)=>{const q=HXS[sh],cx=(Math.min(...q.map(p=>p[0]))+Math.max(...q.map(p=>p[0])))/2,cy=(Math.min(...q.map(p=>p[1]))+Math.max(...q.map(p=>p[1])))/2,g=topAt(cx,cy),pts=q.map(([x,y])=>[x-cx,y-cy]),big=pts.map(([x,y])=>{const l=Math.hypot(x,y);return [x*(1+.45/l),y*(1+.45/l)]});
  const well=plate(big,.15,mat('#14171b'),0);g.add(well);const b=new T.Group,mt=mat(dim,{roughness:.45}),cap=plate(pts,1.5,mt,.45);cap.position.z=m(.1);b.add(cap);const w=fit(k.text(t,{h:m(h*1.25),w:700,color:'#1a1614'}),t=='TALK'?(h>2.5?11.4:8.4):(h>2.5?9.6:7.3));w.rotation.z=tilt;const tx=t=='TALK'?(cx<0?1.6:-1.6):(cx<0?-.2:.2);b.add(k.put(new T.Group,w,m(tx),m(t=='TALK'?.9:0),m(2.12)));g.add(b);k.part(id,b,{press:1,n:TN,zoom:7});
  k.screens.push(s=>{const v=st(s),mt=cap.material;mt.color.copy(lin(v?on:dim)).multiplyScalar(v?.62:.5);mt.emissive.copy(lin(v?on:'#000000'));mt.emissiveIntensity=v?.55:0})};
 [1,2,3,4].forEach(n=>{const l=n%2?1:-1,s=n>2;key('talk'+n,'talk'+n,s?2.2:2.7,'TALK',l*(s?.09:.07),'#ff2a22','#a8432f',q=>q.talk?.[n]);key('call'+n,'call'+n,s?2.1:2.7,'CALL',l*.06,'#ffd21c','#a3873a',q=>q.call==n)});
 for(const [s,x,y] of [['1',-59.4,-2.9],['2',59.4,-2.9],['3',-53.5,-12.7],['4',53.2,-12.7]])txt(topAt(x,y,.05),s,1.7,0,0,.05);
 txt(topAt(9.3,-9.2,.05),'HX II-BP-4K',2.4,0,0,.05);
 {const g=topAt(0,4.48,.02),d=new T.Group;d.add(k.rbox(m(36),m(21.1),m(.35),m(1.9),mat('#090a0d',{roughness:.22}),0));k.put(d,k.screen(m(31),m(15.5),620,hxLcd),0,m(.6),m(.45));g.add(d);k.part('lcd',d,{n:TN,zoom:6})}

 /* ---- front keys, on the T-shaped panel ---- */
 const white=()=>mat('#e4e6e3',{roughness:.4});
 const sq=(id,x,s,hh)=>{const g=front(x,80.3,-.35),b=new T.Group;g.add(k.rbox(m(13.4),m(11.6),m(.1),m(1.9),mat('#6b7480'),0));b.add(k.rbox(m(12.3),m(10.5),m(1.1),m(1.5),white(),m(.4)));const w=fit(k.text(s,{h:m(hh),color:'#2e3236',w:500}),id=='menu'?9.5:6.5);b.add(k.put(new T.Group,w,0,0,m(1.18)));g.add(b);k.part(id,b,{press:1,zoom:7})};
 sq('menu',-18.2,'MENU',4.6);sq('opt',18.6,'OPT',4.6);
 {const gr=new T.Group,g=front(.17,75,-.35);g.add(gr);for(const n of ['up','down']){const t=plate(HXS[n].map(([x,y])=>[x-.17,y-75]),1.1,white(),.4),q=new T.Group;q.add(t);g.add(q);k.part('pgm',q,{press:1,zoom:7})}}
 {const g=front(0,41.7,-.1),w=k.text('HelixNet',{h:m(5.2),color:C.ink,w:700});w.rotation.z=-Math.PI/2;k.put(g,w,0,0,m(.16))}

 /* ---- side knobs: narrow grooves on one, wide grooves on the other ---- */
 const knob=(id,q,n)=>{const p=new T.Group;p.position.copy(V(q*KX,78.9,KZ));p.rotation.x=-Math.PI/2;k.scene.add(p);const R=14.5,pr=[[0,0],[R-1,0],[R-.2,.5],[R,1.2],[R,2],[R,8],[R,8.9],[R-.3,9.7],[R-1.1,10.05],[0,10.1]],nu=n*10,v=[],ix=[];
  pr.forEach(([r,z],j)=>{for(let i=0;i<=nu;i++){const f=(i%10)/10,in_=j>=3&&j<=6,w=n>20?.22:.15,d=in_?.9*(1-ss(w*.6,w,Math.abs(f-.5))):0,a=i/nu*Math.PI*2;v.push(Math.cos(a)*(r-d)*U,Math.sin(a)*(r-d)*U,z*U)}});
  for(let j=0;j<pr.length-1;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Group;o.add(k.mesh(g,mat('#1a1d20',{roughness:.5})));p.add(o);const sh=k.cyl(m(3),m(1),nick());sh.position.z=-m(.8);p.add(sh);k.part(id,o,{turn:1,n:[q*.62,-.77,.12],zoom:9})};
 knob('right',-1,24);knob('left',1,14);

 /* ---- belt clip and belt loops ---- */
 {const CS=back(0,0,0);CS.position.y=0;const pl=(pts,holes=[])=>{const s=k.shape(pts.map(([a,b])=>[m(Bx(a)),m(By(b)-Y0)]));for(const [a,b,t] of holes){const h=new T.Path,cx=m(Bx(a)),cy=m(By(b)-Y0),R=m(4.15),r=m(2.2),q=Math.acos(r/R),ty=m(By(t)-Y0)-r;h.moveTo(cx+r,ty);h.absarc(cx,ty,r,0,Math.PI,false);h.lineTo(cx-r,cy+Math.sin(q)*R);h.absarc(cx,cy,R,Math.PI-q,Math.PI*2+q,false);h.closePath();s.holes.push(h)}return new T.ExtrudeGeometry(s,{depth:m(.9),bevelEnabled:false,curveSegments:20})};
  const out=y=>1.7+(89-y)*.022,tilt=(g,f)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+m(f(p.getY(i)/U+Y0)));g.computeVertexNormals();return g},c=new T.Group;CS.add(c);
  const e=[[587,238],[932,238],[932,330],[929,430],[923,540],[912,660],[900,770],[893,815],[880,846],[858,868],[828,880],[800,882],[720,882],[692,880],[662,868],[640,846],[627,815],[620,770],[608,660],[597,540],[591,430],[588,330]];
  c.add(k.mesh(tilt(pl(e,[[653,377,297],[866,377,297],[760,465,387]]),out),steel()));
  const z0=at(0).z;add(grid(1,14,(u,v)=>{const x=lerp(Bx(587),Bx(932),u),a=v*Math.PI;return [-x,By(238)+1.2*Math.sin(a),z0-1.5-1.1*Math.cos(a)]},steel()));
  k.part('clip',c,{zoom:13});
  const s=back(0,By(455),.2);s.add(k.cyl(m(3),m(1.3),mat('#15171a')));k.put(s,k.cyl(m(1.4),m(.05),'#4c5254',{seg:6}),0,0,m(1.3))
  for(const q of [-1,1]){const g=back(q*25.5,76.9,.6),d=new T.Group,h=[[-6.7,-10],[-5,-11.3],[4.6,-11.3],[6.4,-9.6],[6.4,5.4],[5.6,8.4],[3.4,10.8],[0,11.8],[-3.4,10.9],[-5.8,8.6],[-6.6,5.6],[-6,2.8],[-4.7,1.3],[-4.9,-.6],[-6.6,-2.2]].map(([x,y])=>new T.Vector3(m(-x*q),m(y),m(1.6)));
   d.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(h,true,'catmullrom',.35),120,m(.85),10,true),nick()));
   const p=k.box(m(12.6),m(9.7),m(.5),steel());p.position.set(m(-q*.4),-m(4.4),m(.35));d.add(p);const r=k.cyl(m(1.75),m(9.7),steel());r.rotation.x=-Math.PI/2;r.position.set(m(q*6.4),-m(9.25),m(1.6));d.add(r);g.add(d);k.part('loops',d,{zoom:10});
   const o=back(q*25.3,By(300),-1.4);o.add(k.cyl(m(3.7),m(1.6),mat(C.blue)));const hl=back(q*27.6,By(338),-1.2);hl.add(k.cyl(m(2.2),m(.2),mat('#06080a')))}}

 /* ---- rubber bottom cap and the connector panel ---- */
 const arch=x=>1.9*sag(x),yct=x=>6.8-1.9*sag(x);
 {const pr=[[.9,'c',0],[.2,'c',-.1],[0,'c',-.8],[0,'b',1.7],[.45,'b',.6],[1.4,'b',0],[2.9,'b',0],[3.6,'b',.4],[3.9,'b',1.5]];
  add(weld(grid(nu,pr.length-1,(u,v,i,j)=>{const s=u*L,a=at(s),[n,w,h]=pr[j],x=a.x-a.nx*n,z=a.z-a.nz*n;return [x,(w=='c'?yct(x):arch(x))+h,z,s,j]},rub(),r=>[r[3]/22,(r[4]*2)/22]),nu,pr.length));
  const rm=[[3.8,1.4],[3.9,.7],[4.6,.6],[4.8,1.6]];add(weld(grid(nu,3,(u,v,i,j)=>{const a=at(u*L),[n,h]=rm[j],x=a.x-a.nx*n;return [x,arch(x)+h,a.z-a.nz*n]},mat(C.hi)),nu,4))}
 const by=x=>arch(x)+1.5,HO=[[-46.6,-2.1,10.1],[-19.6,.4,10.1],[45.8,-.8,9.6]];
 {const o=fill(4.7,x=>by(x),nk),g=o.geometry,p=g.attributes.position,q=g.index.array,ix=[];for(let i=0;i<q.length;i+=3){let ok=1;for(const [hx,hz,r] of HO){const c=[0,1,2].map(j=>Math.hypot(p.getX(q[i+j])/U-hx,p.getZ(q[i+j])/U-hz));if(Math.min(...c)<=r-.5)ok=0}if(ok)ix.push(q[i],q[i+1],q[i+2])}g.setIndex(ix);add(o)}
 const bot=(x,z,o=.1)=>{const g=new T.Group;g.position.copy(V(x,by(x)-o,z));g.quaternion.setFromAxisAngle(new T.Vector3(0,0,1),Math.atan(Math.abs(x)>57?0:-2*1.9*x/3249)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),Math.PI/2));k.scene.add(g);return g},BN=[0,.45,.89];
 for(const r of [HXS.r1,HXS.r2,HXS.r3]){const c=new T.CatmullRomCurve3(r.map(([x,z])=>V(x,by(x)-.05,cl(z,zAt(x,4.8,false),zAt(x,4.8,true)))));add(k.mesh(new T.TubeGeometry(c,80,m(.4),8,false),mat(C.hi)))}
 const latch=(d,x,y)=>{const t=new T.Group,q=k.rbox(m(9.6),m(5.2),m(1.3),m(2.1),steel(),m(.35));t.add(q);const n=k.rbox(m(5),m(3.4),m(.8),m(.6),steel(),m(.2));n.position.set(0,-m(3.3),0);t.add(n);txt(t,'PUSH',1.9,0,-.7,1.4,'#6d7478');k.put(d,t,m(x),m(y),m(.3))};
 {/* powerline in: 3-pin female */
  const g=bot(-46.6,-2.1),d=new T.Group;g.add(d);d.add(lathe([[9.6,-11],[9.6,.2],[9.9,.8],[10.9,.8],[11.4,.3],[11.4,-.6]],nick()));const fl=k.cyl(m(9.6),m(.3),mat('#5c5a50',{metalness:.6}));fl.position.z=-m(10);d.add(fl);
  d.add(lathe([[7.2,-10],[7.2,-.6],[6.9,-.2],[6.3,-.2],[6.2,-.7],[0,-.7]],nick()));const f=k.cyl(m(6.25),m(.5),blk());f.position.z=-m(1);d.add(f);
  for(const [x,y] of [[-3.7,-.3],[3.7,-.3],[0,-3.9]]){const r=k.ring(m(1.65),m(1.2),m(.12),mat('#25282b'));r.position.set(m(x),m(y),-m(.48));d.add(r);const h=k.cyl(m(1.2),m(.06),mat('#010101'));h.position.set(m(x),m(y),-m(.48));d.add(h)}
  const kk=k.box(m(4.1),m(4.2),m(1.4),nick());kk.position.set(0,m(3.9),-m(.9));d.add(kk);latch(d,-.5,13.2);k.part('powerline',d,{n:BN,zoom:7})}
 {/* network: RJ45 in a round lock */
  const g=bot(-19.6,.4),d=new T.Group;g.add(d);d.add(lathe([[9.6,-6],[9.6,.2],[9.9,.8],[10.9,.8],[11.4,.3],[11.4,-.6]],nick()));const f=k.cyl(m(9.65),m(.4),blk());f.position.z=-m(5.4);d.add(f);
  const b=k.cyl(m(8.1),m(3.6),mat('#1a1d20'));b.position.z=-m(5);d.add(b);const o=(w,h,x,y)=>{const q=k.box(m(w),m(h),m(.2),'#020303');q.position.set(m(x),m(y),-m(1.35));d.add(q)};o(11.6,6.6,0,-.4);o(6.4,1.6,0,-4.4);o(3.6,1.2,0,-5.7);
  for(let i=0;i<8;i++){const c=k.box(m(.45),m(2.9),m(.12),mat('#c79a3c',{metalness:.8,roughness:.35}));c.position.set(m(-3.5+i),m(1.3),-m(1.15));d.add(c)}for(const x of [-6.4,6.4]){const c=k.box(m(1.1),m(3.4),m(.9),nick());c.position.set(m(x),-m(.3),-m(1.1));d.add(c)}
  latch(d,-.5,14);k.part('lan',d,{n:BN,zoom:7})}
 {/* headset: 4-pin male */
  const g=bot(45.8,-.8),d=new T.Group;g.add(d);d.add(lathe([[7.8,-12],[7.8,-.3],[8.3,.5],[8.9,.8],[10.9,.8],[11.4,.4],[11.4,-.6]],nick()));const fl=k.cyl(m(7.8),m(.4),blk());fl.position.z=-m(9.6);d.add(fl);
  for(const [x,y,n] of [[-4.2,.1,1],[-2.1,-3.5,2],[1.9,-2.9,3],[3.9,.8,4]]){const q=lathe([[1.05,0],[1.05,7],[.7,7.8],[0,8]],nick(),20);q.position.set(m(x),m(y),-m(9.2));d.add(q);txt(d,String(n),1.4,x*1.1,y+2,-9.1,'#8d9698')}
  const t=k.box(m(2),m(3.4),m(8),nick());t.position.set(0,m(6.1),-m(4.6));d.add(t);k.part('headset',d,{n:BN,zoom:7})}
 const arc=(s,cx,cz,r,a0,a1)=>{const n=s.length;s.split('').forEach((c,i)=>{const a=lerp(a0,a1,n>1?i/(n-1):0)*Math.PI/180,t=bot(cx+Math.cos(a)*r,cz+Math.sin(a)*r,.12),w=new T.Group;w.rotation.z=a-Math.PI/2;t.add(w);txt(w,c,2.3,0,0,.05)})};
 arc('INTERCOM',-46.6,-2.1,13.6,193,121);arc('LAN/POE',-19.6,.4,14.6,42,-10);arc('HEADSET',45.8,-.8,14,60,-4);
 {const g=bot(3.6,-8.6,.06);g.add(k.rbox(m(22.4),m(6.6),m(.12),m(1),mat('#e9ecec'),0))}
 {/* Micro USB, with its rubber cover */
  const g=bot(27.3,7.9,-.2),d=new T.Group;g.add(k.rbox(m(11.9),m(9.3),m(.2),m(2),mat(C.lo),0));d.add(k.frame(m(8.8),m(4.6),m(.7),m(.8),m(.8),steel()));const h=k.box(m(7.2),m(3),m(.1),'#040505');h.position.z=m(.25);d.add(h);const t=k.box(m(4.6),m(.7),m(.25),'#3a3f42');t.position.set(0,-m(.1),m(.4));d.add(t);k.put(g,d,0,m(.4),m(.2));k.part('usb',d,{n:BN,zoom:6});
  const Gx=p=>(p-807)*.0877,Gz=p=>(654-p)*.0877,c=bot(0,0,0);c.position.y=m(by(27)-Y0);c.add(plate([[998,508],[1010,498],[1198,498],[1211,510],[1212,560],[1200,602],[1173,650],[1168,734],[1160,742],[1040,742],[1032,734],[1028,650],[1006,608],[995,560]].map(([a,b])=>[Gx(a),Gz(b)]),1.2,mat('#24272a'),.35));k.extra('cover',c)}
}
