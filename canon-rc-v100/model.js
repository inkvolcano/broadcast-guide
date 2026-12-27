/* Canon RC-V100: 3D model in mm from the drawings on pages 10, 18 and 21 of the manual; colours from a product photo. 1 unit = 25 mm. x right, +z = the user's side, y up, d = mm from the rear edge. */
window.RCV_BUILD=k=>{
const T=k.T,S=.04,PI=Math.PI,L=window.RCV,q=L.PX,root=k.group(k.scene,0,-1.3,0);
const Z=d=>(d-112)*S,X=x=>(x-545)/q,D=y=>(y-L.TOP)/q;
const blk=k.mat('#0c0d0e',{roughness:.7,metalness:.2}),dk=k.mat('#0b0c0d',{roughness:.85}),rub=k.mat('#101112',{roughness:.95}),kn=k.mat('#0a0b0c',{roughness:.78}),cap=k.mat('#d9dddd',{roughness:.45}),met=k.mat('#b7bcbd',{metalness:.85,roughness:.32}),pan=k.mat('#090a0b',{roughness:.78,metalness:.15}),ink='#eceeee';
const box=(w,h,d,m)=>k.box(w*S,h*S,d*S,m),rb=(w,h,d,r,m,b=.25)=>k.rbox(w*S,h*S,d*S,r*S,m,b*S),cyl=(r,h,m,t,seg)=>k.cyl(r*S,h*S,m,{...(t?{top:t*S}:{}),...(seg?{seg}:{})}),ring=(a,b,h,m)=>k.ring(a*S,b*S,h*S,m),plate=(p,d,m,b=.2)=>k.plate(p.map(([x,y])=>[x*S,y*S]),d*S,m,b*S),put=(p,o,x=0,y=0,z=0)=>k.put(p,o,x*S,y*S,z*S);
const flat=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
const line=(p,pts,w,z=.17,c=ink)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])+w,o=new T.Mesh(new T.PlaneGeometry(l*S,w*S),flat(c));o.userData.ink=1;o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);put(p,o,(a[0]+b[0])/2,(a[1]+b[1])/2,z)}};
const txt=(s,h,o={})=>{const t=k.text(s,{h:h*S,color:ink,c:ink,...o});t.scale.x*=.86;return t};
/* label width as in the drawing: about 13.2 px a letter */
const fit=(t,s)=>{t.scale.x=Math.min(1,13.2*s.length/q*S/t.geometry.parameters.width);return t};
const screw=(r=3.2)=>{const g=new T.Group;g.add(cyl(r,.8,met));for(const a of [0,PI/2]){const b=box(r*1.05,.7,.1,dk);b.rotation.z=a;put(g,b,0,0,.8)}return g};
/* ---- body: side outline [d,h], swept across the width ---- */
const W=85.8,sweep=(pts,w,m,b=.8)=>{const o=k.plate(pts.map(([d,h])=>[d*S,h*S]),w*S,m,b*S);const g=new T.Group;o.position.z=-w*S/2;g.add(o);g.rotation.y=-PI/2;return g};
/* after the turn the outline's x runs along +z */
const arc=(cx,cy,r,a,b,n=6)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return[cx+r*Math.cos(t),cy+r*Math.sin(t)]});
const low=sweep([[220.2,23.5],[220.2,35.4],[0,35.4],[0,29.5],...arc(6,29.5,6,180,270).slice(1)],W,blk);
low.position.z=Z(0);root.add(low);k.part('body',low,{zoom:15});
/* deep part: the lower long edges are rounded (rear view on page 18) */
{const e=Array.from({length:9},(_,i)=>{const t=i/8*PI/2;return[36.9+6*Math.cos(t),14.2-13*Math.sin(t)]}),o=plate([[-42.9,23.8],...e.map(([x,y])=>[-x,y]),...e.slice().reverse(),[42.9,23.8]],153.2,blk,.5);put(root,o,0,0,-45);k.part('body',o,{zoom:15})}
const up=sweep([[0,35.9],[220.2,35.9],[220.2,48],[0,48]],W,blk);up.position.z=Z(0);root.add(up);k.part('body',up,{zoom:15});
{const s=box(W-1,.6,219,dk);put(root,s,0,35.65,-1.9);k.part('body',s)}
for(const s of [-1,1])for(const d of [40,180.5]){const f=k.face(root,s<0?'front':'rear',s*W/2*S,39.5*S,Z(d)),g=new T.Group;g.add(cyl(3,1.6,kn));g.add(put(g,cyl(2.1,.1,dk),0,0,1.6));g.add(put(g,cyl(1.1,.1,met,0,6),0,0,1.7));f.add(g);k.part('bolts',g,{zoom:9})}
/* legs */
for(const s of [-1,1]){const g=sweep([[7,23.6],[41,23.6],[31.4,2.5],[29,.7],[26.5,0],[14,0],[11.8,.7],[10.8,2.5]],11.5,blk,1.2);g.position.set(s*33.3*S,0,Z(0));root.add(g);k.part('legs',g,{zoom:9});
 const f=k.face(root,'bottom',s*33*S,1.2*S,Z(205));f.add(rb(9,23.6,1.2,1.5,rub));k.part('legs',f,{zoom:9})}
/* ---- top panel ---- */
const g=k.face(root,'top',0,48*S,Z(0)),P=(x,y)=>[X(x),-D(y)],on=(o,x,y,z=0)=>put(g,o,...P(x,y),z);
{const o=rb((895-192)/q,(2090-140)/q,.12,3,pan,0);on(o,543.5,1115);k.part('body',o,{zoom:15})}
for(const [t,x,y,al] of L.txt)on(fit(txt(t,2.75,al?{align:al}:{}),t),x,y,.16);
for(const l of L.lin)line(g,l.map(p=>P(...p)),.22,.15,'#b9bebf');
/* lamp overlay on a button: colour from the practice panel */
const glow=(id,geo,z)=>{const m=new T.MeshBasicMaterial({color:'#ff9a2e',toneMapped:false,transparent:true,opacity:.92}),o=new T.Mesh(geo,m);o.userData.ink=1;o.position.z=z*S;o.visible=false;k.screens.push(s=>{const c=s&&s.lamp&&s.lamp[id];o.visible=!!c;if(c){m.color.set(c);m.opacity=s.dim?.5:.92}});return o};
const shp=(w,h,r)=>{const s=new T.Shape,a=w/2*S,b=h/2*S,R=Math.min(r*S,a,b);s.moveTo(-a+R,-b);s.lineTo(a-R,-b);s.absarc(a-R,-b+R,R,-PI/2,0);s.lineTo(a,b-R);s.absarc(a-R,b-R,R,0,PI/2);s.lineTo(-a+R,b);s.absarc(-a+R,b-R,R,PI/2,PI);s.lineTo(-a,-b+R);s.absarc(-a+R,-b+R,R,PI,1.5*PI);return s},sg=(w,h,r)=>new T.ShapeGeometry(shp(w,h,r),10);
const PZ={zoom:4.5,n:[0,1,.6]};
for(const [id,[x,y,t]] of Object.entries(L.pill)){const G=new T.Group;G.add(rb(10,6,.3,2.8,dk,0));G.add(rb(9.4,5.4,1.6,2.45,cap,.4));G.add(glow(id,sg(8.6,4.6,2.1),1.63));if(id=='set')put(G,txt('SET',2.7,{color:'#151617',c:'#151617'}),0,0,1.68);on(G,x,y,.05);k.part(id,G,PZ);if(t)on(fit(txt(t,2.75),t),x,y+42,.16)}
/* review and white balance symbols */
{const [x,y]=[697,452],c=(a,b)=>P(x+a,y+b);line(g,[c(-14,-13),c(14,-13),c(17,-10),c(17,10),c(14,13),c(-14,13),c(-17,10),c(-17,-10),c(-14,-13)],.2);line(g,[c(12,-5),c(-7,-5),c(-10,-2),c(-10,2),c(-7,5),c(6,5)],.22);const o=plate([c(5,1),c(13,5),c(5,9)].reverse(),.04,flat(ink),0);o.position.z=.13*S;o.traverse(m=>m.userData.ink=1);g.add(o)}
{const [x,y]=[522,1000],c=(a,b)=>P(x+a,y+b);line(g,[c(-20,-9),c(-20,8),c(-4,8),c(-20,-9)],.22);line(g,[c(20,-9),c(20,8),c(4,8),c(20,-9)],.22);const o=rb(1.8,1.1,.05,.5,flat(ink),0);o.userData.ink=1;on(o,x,y-6,.13)}
for(const [id,[x,y,col]] of Object.entries(L.grd)){const G=new T.Group,h=[[-7,-4],[-7,2.4],[-5.4,4],[5.4,4],[7,2.4],[7,-4],[4.6,-4],[4.6,1.6],[-4.6,1.6],[-4.6,-4]];G.add(put(G,plate(h,2.3,kn,.3),0,-.1,0));G.add(put(G,rb(8.4,5.3,1.6,1.3,k.mat(col,{roughness:.45}),.4),0,-1.3,0));G.add(glow(id,sg(7.6,4.5,1),1.63)).children.at(-1).position.y=-1.3*S;on(G,x,y-12,.05);k.part(id,G,PZ)}
const NAV={up:'nav',left:'nav',right:'nav',down:'nav',shup:'shud',shdn:'shud',isoup:'isoud',isodn:'isoud'};
for(const [id,[x,y,a]] of Object.entries(L.tri)){const s=new T.Shape,pt=[[0,4],[3.8,-4],[-3.8,-4]],R=1.1,n=pt.length;for(let i=0;i<n;i++){const p=pt[i],u=pt[(i+n-1)%n],v=pt[(i+1)%n],f=(w)=>{const l=Math.hypot(w[0]-p[0],w[1]-p[1]);return[p[0]+(w[0]-p[0])/l*R*1.5,p[1]+(w[1]-p[1])/l*R*1.5]},c=f(u),e=f(v);i?s.lineTo(c[0]*S,c[1]*S):s.moveTo(c[0]*S,c[1]*S);s.quadraticCurveTo(p[0]*S,p[1]*S,e[0]*S,e[1]*S)}s.closePath();
 const G=new T.Group;G.add(k.ext(s,1.6*S,cap,.35*S));const gl=glow(id,new T.ShapeGeometry(s,8),1.63);gl.scale.set(.86,.86,1);G.add(gl);G.rotation.z=a*PI/180;on(G,x,y,.05);k.part(NAV[id],G,PZ)}
for(const [id,[x,y,t]] of Object.entries(L.rnd)){const G=new T.Group;G.add(cyl(4.4,.3,dk));G.add(cyl(4.1,1.6,cap,3.9));G.add(glow(id,new T.CircleGeometry(3.7*S,36),1.63));put(G,txt(t,3.6,{color:'#151617',c:'#151617'}),0,0,1.68);on(G,x,y,.05);k.part(id,G,PZ)}
for(const [id,[x,y,w,h]] of Object.entries(L.ind)){const G=new T.Group,a=w/q,b=h/q;G.add(rb(a+.3,b+.3,.12,Math.min(a,b)/2,dk,0));G.add(rb(a,b,.35,Math.min(a,b)*(id<'nd'||id>'ne'?.5:.35),k.mat('#2a2220',{roughness:.3}),0));G.add(glow(id,sg(a-.3,b-.3,Math.min(a,b)*.4),.38));on(G,x,y,.1);k.part(/^nd/.test(id)?'ndi':id,G,PZ)}
/* dials: flange, ribbed body, cap */
const ZT={59:[12,6,5.6],90:[14,9.1,8.5],144:[17,14.6,14]};
const dial=(R,mark)=>{const [H,r0,r1]=ZT[R],G=new T.Group,n=R==59?20:R==90?28:36,V=[],F=[],N=n*6,prof=[[2.4,r0,1],[H-1.8,r1,1],[H-.9,r1-.35,.7],[H-.5,r1*.86,.1]];G.add(cyl(R/q,1.1,kn));G.add(put(G,cyl(R/q,1.3,kn,r0),0,0,1.1));
 for(const [z,r,f] of prof)for(let i=0;i<N;i++){const t=i%6,rr=r-(t>=4?f*.55*(R>100?1.4:1):t==0||t==3?f*.12:0),a=i/N*2*PI;V.push(rr*Math.cos(a)*S,rr*Math.sin(a)*S,z*S)}
 for(let j=0;j<prof.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;F.push(a,b,a+N,b,b+N,a+N)}
 const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(V,3));ge.setIndex(F);const ng=ge.toNonIndexed();ng.computeVertexNormals();G.add(k.mesh(ng,kn));
 G.add(put(G,cyl(r1*.86,.5,kn,r1*.8),0,0,H-.5));
 if(mark){const w=R==59?.75:1.1,l=r1*.52,o=rb(w,l,.1,w/2,flat('#ffffff'),0);o.userData.ink=1;put(G,o,0,r1*.8-l/2-.2,H+.02);const e=box(w,.12,H*.6,flat('#ffffff'));e.userData.ink=1;put(G,e,0,r1*1.0,H*.55)}return G};
for(const [id,[x,y,R,mark,col]] of Object.entries(L.dial)){const o=dial(R,mark);on(o,x,y,.1);k.part(id,o,{zoom:R>100?6:4.8,n:[0,1,.7]});k.screens.push(s=>{o.rotation.z=-(s&&s.ang&&s.ang[id]||0)*PI/180});
 if(mark){const rr=(R==59?76:107)/q;for(const a of [90,-60,-120]){const t=rb(.85,1.9,.05,.4,flat('#ffffff'),0);t.userData.ink=1;const [cx,cy]=P(x,y);t.rotation.z=(a-90)*PI/180;put(g,t,cx+rr*Math.cos(a*PI/180),cy+rr*Math.sin(a*PI/180),.14)}}
 if(col){const [cx,cy]=P(x,y);for(const [a0,a1] of [[-51,81],[99,231],[249,291]]){const m=new T.Mesh(new T.RingGeometry(71/q*S,82/q*S,40,1,a0*PI/180,(a1-a0)*PI/180),flat(col));m.userData.ink=1;put(g,m,cx,cy,.13)}}}
/* ---- rear terminals: face at d = 67, looking from behind ---- */
const r=k.face(root,'right',0,0,Z(67)),RX=x=>(x-715.5)/6.42,RY=y=>(372-y)/6.42,ro=(o,x,y,z=0)=>put(r,o,RX(x),RY(y),z);
{const G=new T.Group;G.add(ring(3.2,1.75,.9,met));G.add(cyl(1.75,.1,k.mat('#000000')));ro(G,580,268);k.part('remA',G,{zoom:4});
 const H=new T.Group;H.add(rb(6.2,4.4,.15,.3,k.mat('#000000'),0));const sl=rb(3.4,3.6,1.8,.3,k.mat('#2b2d2f',{roughness:.6}));put(H,sl,-1.2,0,.1);ro(H,689,274);k.part('term',H,{zoom:4});k.screens.push(s=>{sl.position.x=(s&&s.sw=='B'?1.2:-1.2)*S});
 for(const s of [-1,1]){const x0=s<0?632:748,x1=s<0?657:722;line(r,[[x0,274],[x1,262],[x1,287],[x0,274]].map(([a,b])=>[RX(a),RY(b)]),.28)}
 const B=new T.Group;B.add(cyl(7,1.6,met));B.add(put(B,cyl(5.9,1,met),0,0,1.6));B.add(put(B,ring(5.3,4.3,6.4,met),0,0,2.6));B.add(put(B,cyl(4.3,.2,dk),0,0,2.6));B.add(put(B,box(.9,1,5,met),0,4,5.2));for(let i=0;i<7;i++){const a=(i+.5)/7*2*PI+PI/2;put(B,cyl(.36,3,k.mat('#d9b45a',{metalness:.8,roughness:.3})),2*Math.cos(a),2*Math.sin(a),2.7)}put(B,cyl(.36,3,k.mat('#d9b45a',{metalness:.8,roughness:.3})),0,0,2.7);ro(B,818,294);k.part('remB',B,{zoom:4})}
/* ---- underside: s.png, 5.44 px per mm; x from the centre line, d from the rear ---- */
const u=(h)=>k.face(root,'bottom',0,h*S,0),u1=u(1.2),u2=u(23.5),UX=y=>(1063-y)/5.44,UD=x=>(1839-x)/5.44,UP=(x,y)=>[UX(y),UD(x)-112],uo=(p,o,x,y,z=0)=>put(p,o,...UP(x,y),z);
for(const [a,b] of [[-19,176],[19,176],[0,76]]){const G=new T.Group;G.add(cyl(5,1.1,rub,4.4));G.add(put(G,cyl(1.5,.06,k.mat('#000000')),0,0,1.1));G.add(put(G,ring(1.9,1.45,.1,met),0,0,1.1));put(u1,G,a,b+6-112+0);k.part('mount',G,{zoom:6})}
for(const [x,y,p] of [[746,1063,u1],[1283,957,u1],[1229,1167,u1],[1514,1070,u2],[1757,1167,u2]]){const o=screw();uo(p,o,x,y);k.part('body',o)}
{const m=k.mat('#1f2123',{roughness:.6}),A=[[1805,937],[1777,937],[1777,965],[1722,965],[1705,975],[1699,989],[1705,1004],[1722,1014],[1805,1014]],B=[[1661,1037],[1782,1037],[1790,1062],[1782,1086],[1782,1115],[1755,1115],[1755,1087],[1689,1087],[1689,1115],[1661,1115]];
 for(const pts of [A,B]){const c=pts.map(p=>UP(...p)),ar=c.reduce((s,p,i)=>{const n=c[(i+1)%c.length];return s+p[0]*n[1]-n[0]*p[1]},0),o=plate(ar<0?c.reverse():c,1.2,m);o.position.z=4*S;const G=new T.Group;G.add(o);u2.add(G);k.part('clamps',G,{zoom:5})}
 for(const [x,y] of [[1757,989],[1715,1062]]){const G=new T.Group;G.add(cyl(3,4,blk));G.add(put(G,screw(3.1),0,0,5.2));uo(u2,G,x,y);k.part('clamps',G,{zoom:5})}
 const w=rb(5.5*3.4,5.6,1.6,.6,blk);w.rotation.z=0;uo(u2,w,1722,1062);k.part('clamps',w,{zoom:5});
 for(const [t,x,y] of [['REMOTE A',1519,949],['REMOTE B',1519,1149]]){const o=txt(t,2.6);o.rotation.z=PI;uo(u2,o,x,y,.05)}}
/* ---- front end with the SET UP cover ---- */
const f=k.face(root,'left',0,0,Z(220.2)),FX=x=>(x-1458)/6.46,FY=y=>(1566-y)/6.25;
{const w=rb((1714-1200)/6.46,(1459-1358)/6.25,.15,4.5,k.mat('#0d0e0f',{roughness:.8}),0);put(f,w,FX(1457),FY(1408.5),0);k.part('setup',w,{zoom:6});
 const G=new T.Group,fr=rb((1562-1254)/6.46,(1428-1379)/6.25,.4,.4,k.mat('#2b2e30'),0);G.add(fr);put(f,G,FX(1408),FY(1403.5),.12);const S0=(x,y)=>[FX(x)-FX(1408),FY(y)-FY(1403.5)];
 for(const [gx,L0] of [[1273,'A'],[1421,'B']]){const b=rb(123/6.46,24/6.25,.5,.2,k.mat('#20407a',{roughness:.6}),0);put(G,b,...S0(gx+61.5,1404),.2);for(let i=0;i<8;i++){const x=gx+8+i*15.3,sl=rb(1.3,3,.08,.1,k.mat('#0a1020'),0);put(G,sl,...S0(x,1404),.7);const n=rb(1.1,1.2,.8,.1,k.mat('#f0f2f2'),.1);const [a,c]=S0(x,1404);put(G,n,a,c-.85,.72);k.screens.push(s=>{n.position.y=(c+(s&&s.dip&&s.dip[L0+(i+1)]?.85:-.85))*S});put(G,txt(String(i+1),1.7),...S0(x,1421),.5)}
  put(G,txt('↑ON',1.5),...S0(gx-8,1404),.5).rotation.z=PI/2;put(f,txt(L0,2.4),FX(gx+61.5),FY(1444),.2)}
 k.part('setup',G,{zoom:6});
 const U=new T.Group;U.add(k.frame(84/6.46*S,.001+62/6.25*S,.03,.02,.04,'#3a3e40'));U.add(rb(54/6.46,30/6.25,.3,.8,met,0));U.add(put(U,rb(50/6.46,26/6.25,.1,.7,k.mat('#000000'),0),0,0,.3));put(f,U,FX(1619),FY(1429),.1);k.part('usb',U,{zoom:5});put(f,txt('USB',2.4),FX(1619),FY(1384),.2);
 const C=new T.Group;C.add(rb(82,20.3,3.6,2,blk,.8));C.add(put(C,rb(26,1.4,.3,.6,dk,0),0,8.6,3.5));put(f,C,0,25.2,.1);k.part('cover',C,{zoom:7});k.extra('open',C,true);
 const O=new T.Group,o=rb(86,20.3,1.6,2,blk,.5);O.add(put(O,o,0,10.1,0));O.add(put(O,k.frame(84*S,18.5*S,1.4*S,1.2*S,1.6*S,dk),0,10.1,1.6));O.add(put(O,rb(24,1.5,.5,.6,dk,0),0,18.6,3));put(f,O,0,15,3.4);O.rotation.x=PI/2+.42;k.part('cover',O,{zoom:7});k.extra('open',O)}
};
