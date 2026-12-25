/* RS-601 beltpack, 3D model. Sizes in mm, 1 unit = 10 mm. 116 high, 95 wide, 34 deep (manual, page 33).
   Outline, seams, ribs, badge, clip, screws: measured on the line drawings on pages 6, 9, 11 and 13 of the manual. The sloping top: drawings and
   the photo of the top. Connectors: page 13 and the photo of the bottom. Colours: the two photos.
   x to the right as seen from the front (badge side), y up from the bottom, z towards the front. */
function buildRS601(k){
 const S=.1,YC=55,L=TL(k,S),{T,m,mat,flat,at,turn,rr,shp,circ,cs}=L,root=k.group(null,0,m(-YC),0),HP=Math.PI/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
 const steel=(c='#a6a49d')=>mat(c,{metalness:.8,roughness:.36,envMapIntensity:.62}),NV='#1a233b',BU='#23328a',case_=(o={})=>mat(NV,{roughness:.72,envMapIntensity:.42,...o}),dark=()=>mat('#0b0d12',{roughness:.6}),blue=()=>mat(BU,{roughness:.36,envMapIntensity:.3}),W='#eef1f4';
 /* ---- outline seen from above, one half; the other half is the mirror ---- */
 const H=[[0,17],[12,15.8],[24,12.3],[33,7.8],[40,3],[45,-1.8],[47.4,-6.6],[46.4,-11.6],[42.4,-15.4],[36,-17],[24,-15.6],[12,-13.4],[0,-12.7]],crv=new T.CatmullRomCurve3([...H,...H.slice(1,-1).reverse().map(([x,z])=>[-x,z])].map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal');crv.arcLengthDivisions=1600;
 const N=360,O=[];for(let i=0;i<N;i++){const p=crv.getPointAt(i/N),t=crv.getTangentAt(i/N);O.push({x:p.x,z:p.z,nx:-t.z,nz:t.x})}{const o=O[0];if(o.nz<0)O.forEach(q=>{q.nx*=-1;q.nz*=-1})}
 const ring=O.concat(O[0]),zAt=(x,front)=>{let b=null;for(let i=0;i<N;i++){const a=ring[i],c=ring[i+1];if((a.x-x)*(c.x-x)<=0&&a.x!=c.x){const z=a.z+(c.z-a.z)*(x-a.x)/(c.x-a.x);b=b==null?z:front?Math.max(b,z):Math.min(b,z)}}return b??-6.6};
 const nAt=(x,front)=>{let b=O[0],d=1e9;for(const o of O){if((o.nz>0)!=front)continue;const e=Math.abs(o.x-x);if(e<d){d=e;b=o}}return b};
 /* the sloping top */
 const TY=(x,z)=>110.5-.76*(z+12.7)-7.6*cl((Math.abs(x)-31)/16.4,0,1)**2;
 const geo=(pos,idx)=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos.map(m),3));g.setIndex(idx);g.computeVertexNormals();return g};
 const skin=(rows,f,mt)=>{const pos=[],idx=[];for(let r=0;r<rows;r++)for(let i=0;i<N;i++)pos.push(...f(O[i],r));for(let r=0;r+1<rows;r++)for(let i=0;i<N;i++){const j=(i+1)%N,a=r*N+i,b=r*N+j,c=a+N,d=b+N;idx.push(a,c,b,b,c,d)}const o=k.mesh(geo(pos,idx),mt);o.material.side=T.DoubleSide;return o};
 /* ribs: from y 19 to 81 at the sides. The edge on the front is a curve */
 const RB=[[19,26.4],[24,24],[32,21.2],[42,19.6],[50,19.4],[60,20.6],[70,23.6],[76,26],[81,28.8]],ip=(t,x)=>{for(let i=1;i<t.length;i++)if(x<=t[i][0]){const [a,b]=t[i-1],[c,d]=t[i];return b+(d-b)*(x-a)/(c-a)}return t[t.length-1][1]},P0=62/27;
 const ys=[.0,.5,1.2,2.4,8,14,14.3,14.7,15,15.3,18.9];for(let i=0;i<27;i++)for(const f of [0,.16,.5,.66])ys.push(19+(i+f)*P0);ys.push(81.05,82.2,82.5,82.9,83.2);
 const ins=y=>y<2.4?[.7,.35,.1,0][[.0,.5,1.2,2.4].indexOf(y)]??0:0;
 root.add(skin(ys.length+14,(o,r)=>{let d=0,y;if(r<ys.length){y=ys[r];d=ins(y);if((y>14.2&&y<14.8)||(y>82.4&&y<83))d=.5;
   if(y>=19&&y<81.04){const f=((y-19)/P0)%1,in_=o.nz>.02?Math.abs(o.x)>ip(RB,y):Math.abs(o.x)>30.5;if(in_&&f>.1&&f<.58)d=.75}}
  else{const q=r-ys.length,t=TY(o.x,o.z);if(q<8)y=83.4+(t-2.6-83.4)*q/7;else{const a=(q-7)/6*HP;d=2.6*(1-Math.cos(a));return [o.x-o.nx*d,TY(o.x-o.nx*d,o.z-o.nz*d)-2.6*(1-Math.sin(a)),o.z-o.nz*d]}}
  return [o.x-o.nx*d,y,o.z-o.nz*d]},case_()));
 /* top face with the hollow for the knob and the shallow field with the buttons */
 const PX=(x,y)=>[-(x-1502)*.0974,17-(y-415)*.1015],[KX,KZ]=PX(1137,618);
 const dip=(x,z)=>{const r=Math.hypot(x-KX,(z-KZ)*1.2);return -3.6*(1-ss(9.8,11.2,r))};
 const xm=44.6,edge=(x,f)=>{const o=nAt(x,f);return zAt(x,f)-o.nz*2.6};
 {const nx=230,nz=80,pos=[],idx=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=-xm*Math.cos(i/nx*Math.PI),a=edge(x,false),b=edge(x,true),z=a+(b-a)*j/nz,lo=Math.min(1,j/3,(nz-j)/3);pos.push(x,TY(x,z)+dip(x,z)*lo-.02,z)}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;idx.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}const o=k.mesh(geo(pos,idx),case_());o.material.side=T.DoubleSide;root.add(o)}
 /* bottom face */
 const bh=[[-33.8,-6,9.7],[-14.6,4.4,8.7],[14,-4,3.6],[34.2,-5.8,8.7]];
 {const p=O.filter((_,i)=>i%3==0).map(o=>[o.x-o.nx*.7,o.z-o.nz*.7]);const f=k.group(root,0,0,0);f.rotation.x=HP;const s=k.ext(shp(p,bh.map(([x,z,r])=>circ(x,z,r))),m(.6),case_(),0);s.position.z=m(-.6);f.add(s)}
 /* ---- helpers to put things on the case ---- */
 const face=(x,y,front,o=0)=>{const n=nAt(x,front),z=zAt(x,front),g=k.group(root,m(x+n.nx*o),m(y),m(z+n.nz*o));g.rotation.y=Math.atan2(n.nx,n.nz);return g};
 const bend=(g,t,h,y,front,c,o={})=>{const w=k.text(t,{h:m(h*1.27),color:c,w:700,...o}),q=w.geometry.parameters,G2=new T.PlaneGeometry(q.width,q.height,24,1),p=G2.attributes.position;if(o.it)G2.applyMatrix4(new T.Matrix4().set(1,.18,0,0,0,1,0,0,0,0,1,0,0,0,0,1));for(let i=0;i<p.count;i++)p.setZ(i,m(zAt(p.getX(i)/S*(front?1:-1),front)*(front?1:-1)+.08));w.geometry=G2;w.position.set(0,m(y),0);if(!front)w.rotation.y=Math.PI;g.add(w)};
 bend(root,'Clear-Com',5.6,25.5,true,W,{it:1});bend(root,'RS-601',4.6,8.6,true,W,{it:1});
 /* badge without the maker's mark */
 {const g=face(0,43.4,true,-.3);g.add(turn([[11,0],[11,.5],[10.4,.8],[10.2,.6]],dark(),60));g.add(turn([[10.2,.5],[9.8,1.1],[6,1.7],[0,1.95]],mat('#1c2a68',{roughness:.28,envMapIntensity:.35}),60))}
 /* top: local x points to -x, local y to the front, as in the photo */
 const top=(X,z,o=0)=>{const e=.2,dx=(TY(X+e,z)-TY(X-e,z))/(2*e),n=new T.Vector3(-dx,1,.76).normalize(),f=new T.Vector3(0,-.76,1).normalize(),r=new T.Vector3().crossVectors(f,n).normalize(),g=k.group(root,m(X),m(TY(X,z)),m(z));g.position.addScaledVector(n,m(o));g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(r,f,n));return g},
  loc=(p,cx,cy)=>p.map(([x,y])=>[(x-cx)*.0974,-(y-cy)*.1015*1.256]),soft=(p,n=5)=>new T.CatmullRomCurve3(p.flatMap((a,i)=>{const b=p[(i+1)%p.length],l=(t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];return [l(.07),l(.5),l(.93)]}).map(([x,y])=>new T.Vector3(x,y,0)),true,'centripetal').getPoints(p.length*3*n).slice(0,-1).map(v=>[v.x,v.y]),T0=(x,y,o)=>top(...PX(x,y),o),up=[0,1,-.65];
 const grow=(p,s)=>{const c=[0,1].map(i=>p.reduce((a,q)=>a+q[i],0)/p.length);return p.map(q=>[0,1].map(i=>c[i]+(q[i]-c[i])*s))};
 /* talk: over the front edge. The front lip follows the case */
 {const g=T0(1392,462),q=new T.Group,p=soft(loc([[1265,455],[1476,421],[1512,488],[1300,522]],1392,462));g.add(k.ext(shp(grow(p,1.07)),m(.12),dark(),0));q.add(k.ext(shp(p),m(1.5),blue(),m(.5)));L.txt(q,'TALK',0,-1.2,3,{color:W,w:600,z:2.05});g.add(q);
  const lip=[],ix=[],a=1.6,b=19.2,n=16;for(let j=0;j<=7;j++)for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,t=j/7,z0=zAt(x,true),y=TY(x,z0-3)-2.2,zz=[z0-4.4,z0-2.6,z0-.9,z0+.35,z0+.95,z0+1.1,z0+1.1,z0-.4][j],yy=[TY(x,z0-4.4)+1.9,TY(x,z0-2.6)+1.75,TY(x,z0-.9)+1.1,TY(x,z0)-.6,TY(x,z0)-2.4,TY(x,z0)-4.6,TY(x,z0)-6.4,TY(x,z0)-6.9][j];lip.push(x,yy,zz)}
  for(let j=0;j<7;j++)for(let i=0;i<n;i++){const c=j*(n+1)+i;ix.push(c,c+n+1,c+1,c+1,c+n+1,c+n+2)}const l=k.mesh(geo(lip,ix),blue());l.material.side=T.DoubleSide;const h=new T.Group;root.add(h);h.add(l);const all=new T.Group;root.add(all);all.attach?.(g);all.add(h);k.part('talk',all,{n:[0,1,-.65],zoom:5,press:.04})}
 {const g=T0(1422,540);g.add(k.ext(shp(soft(loc([[1308,540],[1400,519],[1530,514],[1538,538],[1420,552],[1312,564]],1422,540))),m(1.1),case_({roughness:.5}),m(.4)))}
 {const g=T0(1432,625),q=new T.Group,p=soft(loc([[1318,592],[1538,566],[1544,668],[1326,680]],1432,625));g.add(k.ext(shp(grow(p,1.07)),m(.12),dark(),0));q.add(k.ext(shp(p),m(1.5),blue(),m(.5)));L.txt(q,'CALL',0,.2,3,{color:W,w:600,z:2.05});g.add(q);k.part('call',g,{n:up,zoom:5,press:.04})}
 /* fine lines at both sides of the button field */
 for(const p of [[[1262,440],[1292,520],[1312,600],[1318,700]],[[1520,420],[1555,490],[1572,580],[1566,690]]]){const c=new T.CatmullRomCurve3(p.map(([x,y])=>{const [X,z]=PX(x,y);return new T.Vector3(m(X),m(TY(X,z)+.02),m(z))})),o=k.mesh(new T.TubeGeometry(c,40,m(.22),6),flat('#0a0c12'));o.castShadow=false;root.add(o)}
 const lens=(g,p,h,off,on,f,id,x={})=>{const o=k.ext(shp(p),m(h),mat(off,{roughness:.3}),m(.12));g.add(o);const q=s=>L.glow(o.material,s.pwr!==0&&f(s)?on:null,off,.5);q({});k.screens.push(q);if(id)k.part(id,g,{n:up,zoom:4,...x})};
 {const g=T0(1226,508);g.add(k.ext(shp(grow(soft(loc([[1194,490],[1238,478],[1256,530],[1232,536]],1226,508)),1.1)),m(.08),dark(),0));lens(g,soft(loc([[1194,490],[1238,478],[1256,530],[1232,536]],1226,508)),.4,'#7b7c6e','#2fd84a',s=>s.tl,'talkl')}
 {const g=T0(1697,668),e=Array.from({length:40},(_,i)=>[4.6*Math.cos(i/20*Math.PI),1.7*Math.sin(i/20*Math.PI)]);g.add(k.ext(shp(grow(e,1.1)),m(.08),dark(),0));lens(g,e,.35,'#7b7a6c','#f2f1e4',s=>1,'pwr');const t=T0(1786,671,.06);L.txt(t,'PWR',0,0,2.2,{color:'#8b92a8',w:600})}
 /* display: one character with seven segments */
 {const g=T0(1684,543),p=loc([[1622,466],[1722,486],[1746,614],[1650,606]],1684,543);g.add(k.ext(shp(grow(p,1.1)),m(.25),mat('#151a28',{roughness:.6}),m(.1)));g.add(k.ext(shp(p),m(.1),flat('#0a0b0d'),0));g.children[1].position.z=m(.34);
  const w=6,h=10.4,sc=k.screen(m(w),m(h),240,(c,a,b,s)=>{c.fillStyle='#0a0b0d';c.fillRect(0,0,a,b);seg7(c,a*.16,b*.1,a*.68,b*.8,s.pwr===0?'':s.d||'','#efece0','#26272a')});at(g,sc,.1,-.2,.5);k.part('win',g,{n:up,zoom:4})}
 /* call light: a lens over the rear edge, hanging down in a point */
 {const g=new T.Group;root.add(g);const nx=20,ny=22,pos=[],idx=[],c0=6.6,hw=8.2;for(let j=0;j<=ny;j++){for(let i=0;i<=nx;i++){const u=i/nx*2-1;let y,z,x;if(j<=5){const t=j/5;x=c0+u*hw;const zb=zAt(x,false);z=zb+3.4-3.0*t;y=TY(x,zb+2.2)+.55-(t>.6?(t-.6)*2.6:0)+(.76*(2.2-(3.4-3.0*t)))*.9}else{const t=(j-5)/(ny-5),wd=hw*Math.sqrt(Math.max(0,1-t**2.6));x=c0+u*wd;const zb=zAt(x,false);z=zb-.75+(Math.abs(u)>.9?.7:0);y=TY(c0,zAt(c0,false))-.6-15*t}pos.push(x,y,z)}}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;idx.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}const o=k.mesh(geo(pos,idx),mat('#b4b5af',{roughness:.35,side:T.DoubleSide}));g.add(o);const f=s=>L.glow(o.material,s.pwr!==0&&s.cl?'#ff2a1e':null,'#b4b5af',.55);f({});k.screens.push(f);k.part('calll',g,{n:[0,.7,-.7],zoom:5})}
 /* volume knob: the same fluted knob as on the CellCom beltpack (one part number for both) */
 {const g=top(KX,KZ,-3.5),q=new T.Group,p=Array.from({length:180},(_,i)=>{const a=i/180*6.28318,d=Math.max(0,Math.cos(a*18))**6;return [(9-.42*d)*Math.cos(a),(9-.42*d)*Math.sin(a)]}),km=()=>mat('#111112',{roughness:.62,envMapIntensity:.2});g.add(q);q.add(k.put(q,k.ext(shp(p),m(12.2),km(),m(.25)),0,0,m(.6)));at(q,turn([[8.7,0],[8.3,.6],[7.6,.85],[0,1]],km(),56),0,0,12.7);at(q,k.rbox(m(1.5),m(6.2),m(.7),m(.6),mat('#121110'),m(.2)),0,4.2,13.3);k.screens.push(s=>{q.rotation.z=-((s.vol??5)-5)*.28});k.part('vol',g,{n:up,zoom:5,turn:1})}
 /* ---- side: setup button and computer jack ---- */
 const side=y=>{const g=k.group(root,m(47.2),m(y),m(-6.6));g.rotation.y=HP;return g};
 {const g=side(76.4);g.add(turn([[3.6,-.6],[3.6,.35],[2.9,.45],[2.8,-.4]],case_({roughness:.5}),36));g.add(turn([[2.6,-.6],[2.6,.5],[2.2,.9],[0,1]],blue(),32));k.part('setup',g,{n:[1,.1,0],zoom:4,press:.03})}
 {const g=side(57);g.add(turn([[4.6,-.6],[4.6,.4],[4,.5],[3.2,.5],[3.1,-.5]],case_({roughness:.5}),40));g.add(turn([[3,-.6],[3,.3],[2,.3],[1.8,0],[1.8,-3]],steel(),36));at(g,k.cyl(m(1.85),m(.05),flat('#000')),0,0,-.4);k.part('data',g,{n:[1,.1,0],zoom:4})}
 /* ---- bottom ---- */
 const bt=k.group(root,0,0,0);bt.rotation.x=HP;/* local y = towards the front, local z = down */
 const dn=[0,-1,.35],cup=(g,r,d)=>{g.add(turn([[r+.35,-.05],[r+.2,.2],[r,.1],[r-.2,-d],[0,-d]],mat('#0d1018',{roughness:.7}),56))};
 {const [x,z]=bh[0],g=k.group(bt,m(x),m(z),0);cup(g,9.7,7);g.add(turn([[9.1,-6],[9.1,-.5],[8.8,0],[8.1,0],[7.9,-.6]],steel('#c2bdb2'),56));const f=k.cyl(m(8),m(4),mat('#3f8f74',{roughness:.6}));f.position.z=m(-4.8);g.add(f);for(const [a,b] of [[-3.4,1.2],[1.9,3.4],[-.6,-3.6]])at(g,k.cyl(m(1.35),m(.05),flat('#000')),a,b,-.78);at(g,k.box(m(2.4),m(9),m(.3),steel('#c2bdb2')),6.6,.4,-.75);k.part('in',g,{n:dn,zoom:5})}
 {const g=k.group(bt,m(-20.6),m(-9.4),0);g.add(turn([[4.1,-.1],[4.1,.3],[3.8,.3]],dark(),40));g.add(turn([[3.7,-1],[3.7,2.2],[3.3,2.7],[0,2.9]],blue(),40));k.part('rel',g,{n:dn,zoom:4,press:.04})}
 for(const [i,b,pins] of [['thru',1,[[-4.2,1.4],[4.2,1.4],[0,-3]]],['headset',3,[[-4.4,2.4],[4.4,2.4],[-2.2,-2.6],[2.4,-2.6]]]]){const [x,z]=bh[b],g=k.group(bt,m(x),m(z),0);cup(g,8.7,11);for(const [a,c] of pins)at(g,turn([[1.05,0],[1.05,7.6],[.6,8.6],[0,8.7]],steel('#c9c2b0'),18),a,c,-10.8);const t=k.box(m(1.8),m(2.6),m(9),dark());at(g,t,i=='thru'?4.2:4.6,7.2,-6);k.part(i,g,{n:dn,zoom:5})}
 {const [x,z]=bh[2],g=k.group(bt,m(x),m(z),0);g.add(turn([[4.6,-.05],[4.4,.25],[3.5,.1],[3.4,-3],[0,-3]],mat('#0d1018',{roughness:.7}),44));g.add(turn([[2.6,-3],[2.6,-.3],[2.2,0],[1.5,0],[1.35,-.4],[1.3,-3]],steel(),36));at(g,k.cyl(m(1.3),m(.05),flat('#000')),0,0,-.9);k.part('aux',g,{n:dn,zoom:4})}
 /* ---- rear ---- */
 const re=(xb,y,o)=>face(-xb,y,false,o);
 for(const x of [-34.3,34.3]){const g=re(x,63.5,.1);g.add(turn([[3.3,0],[3.2,.25],[2.7,.1],[2.6,-.6]],dark(),32));cs(g,0,0,-.9,2.1,steel('#8b8a86'))}
 {const g=re(34.3,52.2,.05);g.add(turn([[1.7,0],[1.6,.2],[1.2,.1],[1.1,-1],[0,-1]],flat('#040508'),28));const z=k.box(m(1.7),m(.4),m(.1),mat('#777a80'));at(g,z,0,0,.06);k.part('side',g,{n:[0,0,-1],zoom:3.6})}
 /* belt clip: shape from the drawing. The photos do not show it, so it has a neutral grey */
 {const g=k.group(root,0,0,m(-12.7));g.rotation.y=Math.PI;const gm=()=>mat('#6d7073',{roughness:.6}),y0=33,y1=95;at(g,k.box(m(41),m(7),m(4.6),gm()),0,30.4,2.4);for(const x of [-17.8,12.3])cs(g,x,30.2,4,2.6,steel());{const G2=new T.PlaneGeometry(m(41.6),m(6.2),24,1),p=G2.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,m(-zAt(-p.getX(i)/S,false)+.1));const w=k.mesh(G2,mat('#8a8d8f'));w.position.set(0,m(23.4),0);w.rotation.y=Math.PI;root.add(w)}
  const p=[...rr(0,(y0+y1)/2,41,y1-y0,5)];at(g,k.ext(shp(p,[]),m(1.6),gm(),m(.4)),0,0,6.2);at(g,k.box(m(41),m(6),m(4.6),gm()),0,33.6,4.6);at(g,k.ext(shp(rr(0,(74+42.6)/2,30.8,31.4,2)),m(.12),mat('#8a8d8f'),0),0,0,8.3);for(let i=0;i<5;i++)at(g,k.rbox(m(30.8),m(1.1),m(.8),m(.4),gm(),m(.2)),0,80.6+i*2.7,8.1);at(g,k.box(m(41),m(1.2),m(.5),gm()),0,77.6,8.3);
  k.part('clip',g,{n:[0,0,-1],zoom:8,at:[0,m(60),m(4)]})}
}
